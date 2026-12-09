#!/usr/bin/env python3
"""Static lxml inspection only. No runtime/layout claims and no checkout writes."""
import sys,json,re,hashlib,copy
from pathlib import Path
from urllib.parse import urlparse,unquote
import lxml, lxml.html

root=Path(sys.argv[1]).resolve();data=json.load(sys.stdin)
sha=lambda b:hashlib.sha256(b if isinstance(b,bytes) else b.encode()).hexdigest()
def has_class(name):return "contains(concat(' ',normalize-space(@class),' '),' "+name+" ')"
blocks=set('body article h1 h2 h3 h4 h5 h6 p li ul ol table thead tbody tr td th blockquote pre div section'.split())
def node_text(n):
 if not isinstance(n.tag,str):return ''
 if n.tag=='br':return ' '
 value=(n.text or '')+''.join(node_text(child)+(child.tail or '') for child in n)
 return ' '+value+' ' if n.tag in blocks else value
def norm(n):return re.sub(r'\s+',' ',node_text(n)).strip()
doc=lxml.html.document_fromstring((root/'index.html').read_bytes())
articles=doc.xpath('//article['+has_class('chapter-study')+']');byid={}
for a in articles:byid.setdefault(a.get('id'),[]).append(a)
report={'parser':'lxml '+lxml.__version__,'actual_chapter_studies':len(articles),'errors':[],'chapters':[],'documents':[]}
def check(ok,msg):
 if not ok:report['errors'].append(msg)
for entry in data['expected']:
 matches=byid.get(entry['id'],[])
 if len(matches)!=1:
  report['errors'].append('Expected unique article '+entry['id']);continue
 article=copy.deepcopy(matches[0])
 remove=article.xpath('.//*['+' or '.join(has_class(c) for c in ['chapter-kicker','opening-art','chapter-read-link','chapter-navigation','chapter-related'])+'] | .//figure['+has_class('diagram')+']')
 for n in remove:
  if n.getparent() is not None:n.drop_tree()
 source=lxml.html.fragment_fromstring(entry['html'],create_parent='div');expected=norm(source);actual=norm(article)
 equal=expected==actual
 row={k:entry[k] for k in ['book','chapter','source','id']};row.update({'result':'PASS_STATIC_ONLY' if equal else 'FAIL','source_text_sha256':sha(expected),'rendered_text_sha256':sha(actual),'characters':len(expected)})
 if not equal:
  at=0
  while at<min(len(expected),len(actual)) and expected[at]==actual[at]:at+=1
  row['first_difference']={'character':at,'expected':expected[max(0,at-90):at+160],'actual':actual[max(0,at-90):at+160]};report['errors'].append('Source text mismatch '+entry['id'])
 report['chapters'].append(row)
report['matched_chapter_studies']=sum(r['result']=='PASS_STATIC_ONLY' for r in report['chapters'])
check(not(set(byid)-{r['id'] for r in data['expected']}),'Unexpected study article')
selected=list(range(1,13));index=doc.get_element_by_id('2-samuel-chapter-index')
targets=index.xpath('.//*['+has_class('chapter-toc')+']//a/@href')
check(targets==[f'#2-samuel-chapter-{n}' for n in selected],'HTML chapter index selection mismatch')
check('Choose a chapter to read its study, open the KJV passages, and work through the questions.' in norm(index),'HTML chapter index introduction')
check('12 of 24 chapter studies are available' in norm(index),'Accurate partial-book index count')
check(bool(doc.xpath('//*[@id="contents"]//a[@href="#2-samuel"]')),'Contents link to 2 Samuel')
check(bool(doc.xpath('//*[@id="2-samuel"]//a[@href="#2-samuel-chapter-index" and normalize-space(.)="Browse 12 chapter studies"]')),'Book overview index link')
scope=doc.xpath('//*['+has_class('welcome')+']//*['+has_class('scope-note')+']')
check(len(scope)==1 and norm(scope[0]).startswith('Read 279 chapter studies across '),'Visible root count note')
navigation=[]
for chapter in selected:
 study=doc.get_element_by_id(f'2-samuel-chapter-{chapter}')
 links=study.xpath('.//*['+has_class('chapter-navigation')+']/a/@href')
 expected=([f'#2-samuel-chapter-{chapter-1}'] if chapter>1 else ['#1-samuel-chapter-31'])+['#2-samuel-chapter-index']+([f'#2-samuel-chapter-{chapter+1}'] if chapter<12 else [])
 check(links==expected,f'Study navigation {chapter}')
 reading=study.xpath('.//*['+has_class('chapter-read-link')+']/a/@data-ref')
 check(reading==[f'2 Samuel {chapter}'],f'Full chapter KJV reference {chapter}')
 headings=study.xpath('.//*[self::h2 or self::h3 or self::h4][normalize-space(.)="Study questions"]')
 qcount=len(headings[0].getnext().xpath('./li')) if len(headings)==1 else None
 check(qcount==8,f'Eight questions in chapter {chapter}')
 navigation.append({'chapter':chapter,'targets':links,'kjv_reference':reading,'questions':qcount})
check(not doc.xpath('//*[@id="2-samuel-chapter-13"] | //a[@href="#2-samuel-chapter-13"]'),'No study13 or study13 link')
check(len(doc.xpath('//*[@id="1-samuel-chapter-31"]//nav/a[@href="#2-samuel-chapter-1"]'))==1,'1 Samuel31 forward book boundary')
report['navigation']={'chapters':navigation,'boundary':'1 Samuel31/2 Samuel1 and2 Samuel8/9 links present both directions','stop':12,'method':'Static target/reference inspection only; no clicks','result':'PASS_STATIC_ONLY' if not report['errors'] else 'FAIL'}
resources={}
for filename in data['html_documents']:
 p=root/filename;d=lxml.html.document_fromstring(p.read_bytes());images=d.xpath('//img[@src]');svg=d.xpath('//img[substring(@src,string-length(@src)-3)=".svg"]');rows=[]
 for n in d.xpath('//img[@src] | //script[@src] | //link[@rel="stylesheet" and @href]'):
  url=n.get('src') or n.get('href');u=urlparse(url)
  check(not u.scheme and not u.netloc,'External load dependency: '+filename+' '+url)
  if u.scheme or u.netloc:continue
  target=(p.parent/unquote(u.path)).resolve();check(root in target.parents,'Out of checkout resource: '+url)
  exists=target.is_file();check(exists,'Missing local load resource: '+url)
  if exists:resources[str(target.relative_to(root))]={'bytes':target.stat().st_size,'sha256':sha(target.read_bytes())}
  rows.append({'url':url,'exists':exists})
 for n in svg:
  parent=n.getparent();check(parent is not None and 'chart-viewport' in (parent.get('class') or '').split(),'SVG missing shared chart viewport '+filename+' '+n.get('src'))
  check(parent.get('tabindex')=='0','Chart viewport not focusable '+filename+' '+n.get('src'))
 report['documents'].append({'file':filename,'sha256':sha(p.read_bytes()),'image_placements':len(images),'svg_placements':len(svg),'local_resources':rows})
css=(root/'assets/style.css').read_text()
for match in re.findall(r'url\([\'"]?([^\)\'\"]+)[\'"]?\)',css):
 u=urlparse(match);check(not u.scheme and not u.netloc,'External CSS resource '+match)
 if not u.scheme and not u.netloc:
  p=(root/'assets'/unquote(u.path)).resolve();check(p.is_file(),'Missing CSS resource '+match)
  if p.is_file():resources[str(p.relative_to(root))]={'bytes':p.stat().st_size,'sha256':sha(p.read_bytes())}
check('width: 130cqw' in css and 'overflow-x: auto' in css,'Retained 130 percent/panning CSS rule')
report['resource_identities']=resources
report['chart_scope']='Only unchanged CSS/helper bytes and static 130cqw/focusable viewport markup; no measured panning, screen or print verification.'
json.dump(report,sys.stdout,indent=2);sys.stdout.write('\n')
