#!/usr/bin/env node
// Rebuild the offline HTML and structured indexes from the supplied source.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';
import {loadArtwork,artFigure,loadBookAudit,loadBookChapters,buildBookVolume,connectStudyBoundary} from './expansion.mjs';
import {EDITION,EDITION_DATE,KJV_SHA256,EXPANDED_BOOKS,HTML_REVIEW_BOOKS,getHTMLReviewChapters,EDITORIAL_NOTES,SUPPLEMENTAL_VOLUMES} from './edition-config.mjs';
import {chartFigure} from './chart-figure.mjs';
import {loadReviewMaterial} from './html-review.mjs';
import {selectEditionFragments} from './edition-fragments.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const SRC=path.join(ROOT,'source'), AS=path.join(ROOT,'assets');
marked.setOptions({gfm:true,breaks:false});
const BOOKS=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const codes=['Ge','Ex','Le','Nu','De','Jos','Jg','Ru','1Sa','2Sa','1Ki','2Ki','1Ch','2Ch','Ezr','Ne','Es','Job','Ps','Pr','Ec','Song','Isa','Jer','La','Eze','Da','Ho','Joe','Am','Ob','Jon','Mic','Na','Hab','Zep','Hag','Zec','Mal','Mt','Mr','Lu','Joh','Ac','Ro','1Co','2Co','Ga','Eph','Php','Col','1Th','2Th','1Ti','2Ti','Tit','Phm','Heb','Jas','1Pe','2Pe','1Jo','2Jo','3Jo','Jude','Re'];
const counts=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const key=['3:15','12:13','17:11','24:17','18:18','21:45','21:25','4:14','2:10','7:16','8:56','17:13','17:14','36:23','1:1','9:17','4:14','19:25','110:1','3:5','12:13','2:16','53:5','31:31','3:22','36:26','7:14','3:5','2:32','9:11','1:21','2:9','5:2','1:7','2:4','3:17','2:7','12:10','3:1','1:21','10:45','19:10','20:31','1:8','1:16','15:3-4','5:21','3:16','2:8-9','2:10-11','1:16','4:16-17','2:8','2:5','3:16','2:13','1:18','9:28','5:8','1:3','3:13','3:2','1:9','1:4','1:24','22:20'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const expansionConfig=new Map(EXPANDED_BOOKS.map(config=>[config.book,config]));
for(const config of EXPANDED_BOOKS){
 if(BOOKS[config.number-1]!==config.book||counts[config.number-1]!==config.count||slug(config.book)!==config.slug)throw Error('Expanded-book configuration disagrees with the canonical book list: '+config.book);
}
const original=fs.readFileSync(path.join(SRC,'data/TEXT-PCE.txt'));
const sha=crypto.createHash('sha256').update(original).digest('hex');
if(sha!==KJV_SHA256)throw Error('The original KJV PCE source checksum has changed.');
const BIBLE={};for(const b of BOOKS)BIBLE[b]={};let verseCount=0;
for(const line of new TextDecoder('windows-1252').decode(original).split(/\r?\n/)){
 if(!line.trim())continue;
 const m=line.match(/^(\S+) (\d+):(\d+) (.*)$/);if(!m)throw Error('Unrecognized Bible source line');
 const b=BOOKS[codes.indexOf(m[1])];if(!b)throw Error('Unknown book code '+m[1]);
 // The supplied file appends a closing document marker to its last line.
 // Preserve the source bytes, but keep that marker out of the verse text.
 const text=b==='Revelation'&&m[2]==='22'&&m[3]==='21'?m[4].replace(/\s*<<THE END\.>>$/,''):m[4];
 BIBLE[b][m[2]]??={};BIBLE[b][m[2]][m[3]]=text;verseCount++;
}
if(verseCount!==31102)throw Error('Expected 31,102 verses');
for(let i=0;i<66;i++)if(Object.keys(BIBLE[BOOKS[i]]).length!==counts[i])throw Error('Chapter count mismatch: '+BOOKS[i]);
fs.writeFileSync(path.join(AS,'kjv-data.js'),'window.KJV_DATA='+JSON.stringify({books:BOOKS,chapters:counts,verses:BIBLE,source_sha256:sha})+';\n');
fs.writeFileSync(path.join(SRC,'data/bible-metadata.json'),JSON.stringify({edition:'KJV Pure Cambridge Edition',origin:'User-supplied TEXT-PCE.txt',encoding:'Windows-1252',sha256:sha,books:66,chapters:1189,verses:verseCount,source_url:'https://www.bibleprotector.com/',original_bytes:original.length,rendering_notes:['The closing document marker <<THE END.>> is omitted from the derived Revelation 22:21 verse text. The supplied source bytes, Psalm headings, and epistle subscriptions are preserved.']},null,2));
const group=i=>i<5?'The Law':i<17?'Israel’s history':i<22?'Poetry and wisdom':i<27?'Major Prophets':i<39?'Minor Prophets':i<44?'Gospels and Acts':i<57?'Pauline Epistles':i<65?'General Epistles':'Apocalypse';
const files=fs.readdirSync(path.join(SRC,'books')).filter(n=>/^\d\d-.*\.md$/.test(n)).sort();
const strict=!process.argv.includes('--draft');
if(strict&&files.length!==66)throw Error('Expected 66 completed book sources; found '+files.length);
const figures={
 'Genesis':['map-patriarchs.svg','seed-line.svg','genesis49-lengths.svg','firstborn-privileges.svg','judah-joseph.svg'],
 'Exodus':['tabernacle.svg'],'Leviticus':[],'Joshua':['map-tribes.svg'],
 '2 Samuel':['covenants.svg'],'1 Kings':['judah-joseph.svg'],'Ezekiel':['judah-joseph.svg'],
 'Daniel':['daniel-weeks.svg','daniel-empires.svg'],'Matthew':['gospels.svg','map-gospels.svg'],
 'Acts':['map-acts.svg'],'1 Thessalonians':['prophetic-sequence.svg'],
 'Hebrews':['tabernacle.svg'],'Revelation':['revelation-pattern.svg','genesis-revelation.svg']};
const figCaptions={
 'map-patriarchs.svg':'The patriarchs: approximate locations and a schematic connection of places, not a reconstructed travel route. Genesis 11-13; Acts 7:2-4.',
 'map-tribes.svg':'Tribal regions, with approximate placements rather than boundary claims. Joshua 13-21; Judges 18.',
 'map-gospels.svg':'Selected Gospel locations. This schematic does not attempt a harmonized itinerary.',
 'map-acts.svg':'Selected centers of apostolic ministry in Acts 13-28; approximate coastlines and locations.',
 'seed-line.svg':'A thematic selection tracing the promised line; omitted generations are intentional.',
 'genesis49-lengths.svg':'Modern verse counts illustrate the prominence of Judah and Joseph. Verse 18 is a prayer, not part of the address to Dan.',
 'firstborn-privileges.svg':'Royal leadership and the birthright are distinguished in 1 Chronicles 5:1-2.',
 'judah-joseph.svg':'The two kingdoms and the prophetic joining of Judah and Joseph. Ezekiel 37:15-28.',
 'tabernacle.svg':'An orientation plan based on Exodus 25-30. Hebrews 9-10 explains its fulfillment in Christ. Not to scale.',
 'exodus-journey.svg':'The literary movement of Exodus from bondage to the LORD dwelling among His people. A reading sequence, not a reconstructed geographic itinerary.',
 'passover-christ.svg':'Passover and Christ: explicit New Testament identification, scriptural fulfillment, and related sacrificial and memorial connections. The cited texts define each relationship.',
 'leviticus-book-map.svg':'The movement of Leviticus: approach, priesthood, cleanness, atonement, holy living, appointed times, covenant, and dedication. Read the chapter studies for the full sequence.',
 'feasts.svg':'The feasts, explicit New Testament connections, and more tentative future patterns.',
 'covenants.svg':'A Scripture-based comparison of covenant promises and responsibilities.',
 'daniel-weeks.svg':'The future seventieth-week interpretation favored in this guide; not to scale or tied to a modern date.',
 'daniel-empires.svg':'The traditional dispensational reading of Daniel’s kingdom visions; see each identification’s cited basis.',
 'gospels.svg':'Complementary emphases within four accounts of Jesus Christ.',
 'prophetic-sequence.svg':'The preferred pretribulational and premillennial sequence. Placement of some events is interpretive.',
 'revelation-pattern.svg':'A guide to Revelation’s literary movement; some visions revisit events from another perspective.',
 'genesis-revelation.svg':'The beginning and completion of the Bible’s major themes, with explicit textual anchors.'};
function figure(filename,caption) {
 const description=caption||figCaptions[filename]||filename;
 return chartFigure(filename,description,esc(description),esc);
}
function headings(html,prefix){let n=0;return html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(m,l,t)=>`<h${l} id="${prefix}-${++n}">${t}</h${l}>`);}
function verseHTML(ref){const [book,spec]=ref;const m=spec.match(/^(\d+):(\d+)(?:-(\d+))?$/);if(!m)return'';let a=[];for(let v=+m[2];v<=+(m[3]||m[2]);v++){const t=BIBLE[book]?.[m[1]]?.[v];if(t)a.push(`<span class="verse-no">${v}</span> ${esc(t).replace(/\[([^\]]+)\]/g,'<em>$1</em>')}`);}return `<blockquote class="key-verse"><p>${a.join(' ')}</p><cite>${esc(book+' '+spec)} · KJV</cite></blockquote>`;}
const artwork=loadArtwork(ROOT);
const expansions=new Map(EXPANDED_BOOKS.map(c=>[c.book,loadBookChapters(ROOT,c.book,marked,esc,artwork,strict)]));
const htmlStudies = new Map(expansions);
let reviewPaintings = 0;
for (const book of HTML_REVIEW_BOOKS) {
 const index = BOOKS.indexOf(book);
 if (index < 0) throw Error('Unknown HTML review book: ' + book);
 const bookSlug = slug(book);
 const count = counts[index];
 const selected = getHTMLReviewChapters(book,count);
 const config = {book, slug:bookSlug, count, chapters:selected, chapter_digits:Math.max(2,String(count).length),
   source_dir:'source/'+bookSlug+'-chapters', chapter_figures:[], related_reading:[]};
 const material = loadReviewMaterial(ROOT, bookSlug);
 material.paintings = material.paintings.filter(painting=>selected.includes(painting.chapter));
 const chapters = loadBookChapters(ROOT,book,marked,esc,material.paintings,true,{config,...material});
 htmlStudies.set(book,chapters);
 reviewPaintings += material.paintings.length;
}
// The two Samuel books share an explicit reading boundary. Only connect it
// when the completed first book and the first study of the second are present.
if(htmlStudies.get('1 Samuel')?.chapters.at(-1)?.chapter===31 && htmlStudies.get('2 Samuel')?.chapters[0]?.chapter===1){
 connectStudyBoundary(htmlStudies.get('1 Samuel'),htmlStudies.get('2 Samuel'),esc);
}
const htmlChapterCount = [...htmlStudies.values()].reduce((total, study) => total + study.chapters.length, 0);
const audits=new Map(EXPANDED_BOOKS.map(c=>[c.book,loadBookAudit(ROOT,c.book)]));
const sourceReviews=new Map(EXPANDED_BOOKS.map(config=>[config.book,config.source_reviews.map(review=>{
 const file=path.join(ROOT,review.file),markdown=fs.existsSync(file)?fs.readFileSync(file,'utf8'):'';
 if(strict&&!markdown.trim())throw Error(config.book+' source review report is required: '+review.file);
 return {...review,markdown};
})]));
// These historical Genesis fields retain their established manifest contract;
// adding another expanded book does not imply that teacher series were reviewed.
const genesisTeacherReview=JSON.parse(fs.readFileSync(path.join(SRC,'data/genesis-teacher-review.json'),'utf8'));
let wordCount=[...htmlStudies.values()].reduce((n,c)=>n+c.words,0)+[...sourceReviews.values()].flat().reduce((n,review)=>n+review.markdown.split(/\s+/).length,0);const bookData=[],renderedBooks=new Map();
const booksHTML=files.map(f=>{
 const num=parseInt(f.slice(0,2)),i=num-1,b=BOOKS[i];let md=fs.readFileSync(path.join(SRC,'books',f),'utf8');
 const title=md.match(/^# (.+)$/m)?.[1].trim();if(title!==b)throw Error('Book title mismatch '+f+' = '+title);
 const wc=md.split(/\s+/).length;wordCount+=wc;
 let h=headings(marked.parse(md),'book-'+slug(b));
 const o=expansionConfig.get(b)?.overview_outline||'outline-'+f.replace(/\.md$/,'.svg');
 if(fs.existsSync(path.join(AS,o))){
  h=h.replace(/(<h2[^>]*>Structure<\/h2>)\s*<table>[\s\S]*?<\/table>/,`$1${figure(o,'Reading route through '+b+'. The ranges cover the whole book.')}`);
 }
 const extra=figures[b]||[];
 // Place each illustration close to the claim it explains.
 for(const image of extra){
  const fig=figure(image);let heading='';
  if(b==='Genesis'){
   heading=image==='map-patriarchs.svg'?'Abraham: land, descendants, and blessing to the nations':image==='seed-line.svg'?'Prophecy and Messianic passages':image==='genesis49-lengths.svg'?'Why Judah and Joseph receive more space':image==='firstborn-privileges.svg'?'The twelve sons in Jacob\'s words':'Joseph: blessing secured through suffering';
  }
  if(heading){const at=h.indexOf('>'+heading+'</h');if(at>=0){const end=h.indexOf('>',at+heading.length+3)+1;h=h.slice(0,end)+fig+h.slice(end);continue;}}
  const sourceAt=h.search(/<h2[^>]*>Source notes/);if(sourceAt>=0)h=h.slice(0,sourceAt)+fig+h.slice(sourceAt);else h+=fig;
 }
 const anchor=verseHTML([b,key[i]]);
 h=h.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/,`$1${artFigure(artwork.find(a=>a.kind==='book'&&a.book===b),esc)}${anchor}`);
 if(b==='Genesis')h=h.replace(/<h2[^>]*>Genesis 49: a father speaks about the tribes(?:&#39;|') future<\/h2>/,'<h2 id="genesis-49-tribal-study">Genesis 49: a father speaks about the tribes’ future</h2>');
 if(htmlStudies.has(b)){
  const availableCount=htmlStudies.get(b).chapters.length;
  const chapterLink=`<p class="screen-only chapter-read-link"><a href="#${slug(b)}-chapter-index">Browse ${availableCount===counts[i]?'all ':''}${availableCount} chapter studies</a></p>`;
  h=h.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/,(_,title)=>title+chapterLink);
  const study=htmlStudies.get(b).html;
  h+=expansions.has(b)?study:`<div class="screen-only">${study}</div>`;
 }
 for(const review of sourceReviews.get(b)||[])if(review.markdown)h+='<section id="'+esc(review.id)+'" class="chapter-index">'+headings(marked.parse(review.markdown),review.id)+'</section>';
 const availableStudies=htmlStudies.get(b)?.chapters.length||0;
 bookData.push({number:num,name:b,slug:slug(b),chapters:counts[i],group:group(i),source:'source/books/'+f,words:wc,expanded_words:htmlStudies.get(b)?.words||0,status:expansions.has(b)?`Overview and ${counts[i]} chapter studies complete; initial chapter review complete`:htmlStudies.has(b)?`Overview and ${availableStudies===counts[i]?availableStudies:availableStudies+' of '+counts[i]} reviewed chapter studies available in HTML`:'Overview complete; chapter expansion pending'});
 const section=`<section class="book" id="${slug(b)}" data-book="${esc(b)}"><div class="book-kicker">BOOK ${String(num).padStart(2,'0')} &nbsp; ${esc(group(i))}</div>${h}</section>`;
 renderedBooks.set(b,section);return section;
}).join('\n');
const dataDir=path.join(SRC,'data');
const editionFragments=kind=>selectEditionFragments(fs.readdirSync(dataDir),kind,BOOKS.map(slug),EXPANDED_BOOKS.map(config=>config.slug));
let entries=[];
for(const f of editionFragments('prophecy')){
 const a=JSON.parse(fs.readFileSync(path.join(dataDir,f),'utf8'));if(!Array.isArray(a))throw Error('Register segment must be an array '+f);entries.push(...a);
}
const auditPassages=[...audits.entries()].flatMap(([book,chapters])=>chapters.flatMap(c=>(c.passages||[]).map(p=>({...p,book}))));
const referenceKey=e=>e.book+'|'+e.reference.replace(/[–—]/g,'-');
const revisedRefs=new Set(auditPassages.map(referenceKey));
entries=entries.filter(e=>!revisedRefs.has(referenceKey(e)));
entries.push(...auditPassages);
entries=entries.map((e,i)=>({...e,id:'P'+String(i+1).padStart(4,'0')}));
entries.sort((a,b)=>BOOKS.indexOf(a.book)-BOOKS.indexOf(b.book));
entries=entries.map((e,i)=>({...e,id:'P'+String(i+1).padStart(4,'0')}));
for(const e of entries)if(!BOOKS.includes(e.book)||!e.reference||!e.explanation)throw Error('Incomplete prophecy record '+JSON.stringify(e));
fs.writeFileSync(path.join(dataDir,'prophecy-register.json'),JSON.stringify(entries,null,2));
const csvCell=s=>'"'+String(s??'').replaceAll('"','""')+'"';
const fields=['id','book','reference','kind','focus','explanation','cross_references','status','confidence'];
fs.writeFileSync(path.join(dataDir,'prophecy-register.csv'),[fields.map(csvCell).join(','),...entries.map(e=>fields.map(k=>csvCell(Array.isArray(e[k])?e[k].join('; '):e[k])).join(','))].join('\n'));
fs.writeFileSync(path.join(dataDir,'books.json'),JSON.stringify(bookData,null,2));
const plan=BOOKS.map((b,i)=>{
 const available=htmlStudies.get(b)?.chapters.length||0;
 return {number:i+1,book:b,chapters:counts[i],overview_complete:bookData.some(x=>x.name===b),
  expanded_commentary:expansions.has(b)?`All ${counts[i]} chapter studies complete`:available?`${available===counts[i]?'All '+available:available+' of '+counts[i]} reviewed chapter studies available in HTML`:'Pending',
  html_chapter_studies:available,all_chapters_audited:audits.get(b)?.length===counts[i],
  teacher_passage_review:expansionConfig.get(b)?.teacher_passage_review||'See each source record for reviewed teaching; full teacher-series comparison pending',exhaustive_prophecy_inventory:false,
  next_action:expansionConfig.get(b)?.next_action||(HTML_REVIEW_BOOKS.includes(b)?(available===counts[i]?'Complete outstanding illustrated-edition work.':'Continue the remaining chapter studies after owner review; illustrated-edition work remains separate.'):expansions.has(b)?'Continue independent passage review and full teacher-series comparison.':'Audit every chapter; expand prophecy commentary and check relevant Breaker/Missler teaching.')};
});
fs.writeFileSync(path.join(dataDir,'reading-plan.json'),JSON.stringify(plan,null,2));
fs.writeFileSync(path.join(AS,'guide-data.js'),'window.GUIDE_DATA='+JSON.stringify({books:bookData,entries,plan})+';\n');
let sources=[];for(const f of editionFragments('research')){const a=JSON.parse(fs.readFileSync(path.join(dataDir,f),'utf8'));if(Array.isArray(a))sources.push(...a);}
const seen=new Set();sources=sources.filter(s=>{if(!s.url||seen.has(s.url))return false;seen.add(s.url);return true;});
fs.writeFileSync(path.join(dataDir,'sources.json'),JSON.stringify(sources,null,2));
const preface=fs.readFileSync(path.join(SRC,'chapters/00-preface.md'),'utf8');wordCount+=preface.split(/\s+/).length;
const appendicesFile=path.join(SRC,'chapters/90-appendices.md');const appendices=fs.existsSync(appendicesFile)?fs.readFileSync(appendicesFile,'utf8'):'';wordCount+=appendices.split(/\s+/).length;
wordCount+=entries.reduce((n,e)=>n+String(e.explanation).split(/\s+/).length,0);
const toc=bookData.map(b=>`<a href="#${b.slug}"><span class="toc-number">${String(b.number).padStart(2,'0')}</span><span>${esc(b.name)}</span><small>${b.chapters} chapters</small></a>`).join('');
let reg='';for(const b of BOOKS){const list=entries.filter(e=>e.book===b);if(!list.length)continue;reg+=`<section class="register-group" data-register-book="${esc(b)}"><h2>${esc(b)}</h2>`;
 reg+=list.map(e=>`<article class="prophecy-entry" data-entry-id="${e.id}" data-search="${esc(Object.values(e).flat().join(' ').toLowerCase())}" data-kind="${esc(e.kind)}" data-book="${esc(e.book)}"><div class="entry-label">${esc(e.id)} &nbsp; ${esc(e.kind)}</div><h3><a href="#scripture" data-ref="${esc(e.reference)}">${esc(e.reference)}</a> <span>${esc(e.focus)}</span></h3><p>${esc(e.explanation)}</p><p class="entry-meta"><strong>Read alongside:</strong> ${esc((e.cross_references||[]).join('; '))||'See the book study.'}<br><strong>Horizon:</strong> ${esc(e.status)}. <strong>Assessment:</strong> ${esc(e.confidence)}.</p></article>`).join('');reg+='</section>';}
const sourceHtml=sources.map(s=>`<li><a href="${esc(s.url)}">${esc(s.title||s.url)}</a>${s.author?' — '+esc(s.author):''}. ${esc(s.used_for||'Checked interpretive source.')} <span class="muted">Accessed ${esc(s.accessed||EDITION_DATE)}.</span></li>`).join('');
const atlas=['map-patriarchs.svg','map-tribes.svg','map-gospels.svg','map-acts.svg','prophetic-sequence.svg','covenants.svg','seed-line.svg','daniel-weeks.svg','daniel-empires.svg','exodus-journey.svg','passover-christ.svg','tabernacle.svg','feasts.svg','gospels.svg','revelation-pattern.svg','genesis-revelation.svg'];
const figuresCount=reviewPaintings+fs.readdirSync(AS).filter(f=>f.endsWith('.svg')).length+1+artwork.filter(a=>fs.existsSync(path.join(ROOT,a.asset))).length;
const joinList=values=>values.length<3?values.join(' and '):values.slice(0,-1).join(', ')+', and '+values.at(-1);
function numberWords(value){
 const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
 if(value<20)return small[value];
 if(value<100)return ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(value/10)]+(value%10?'-'+small[value%10]:'');
 return value<1000?small[Math.floor(value/100)]+' hundred'+(value%100?' '+numberWords(value%100):''):String(value);
}
const expandedCounts=joinList(EXPANDED_BOOKS.map(config=>config.count+' '+config.book));
const expandedCountWords=joinList(EXPANDED_BOOKS.map(config=>numberWords(config.count)+' '+config.book));
const detailedStudyWords=EXPANDED_BOOKS.map(config=>numberWords(config.count)+' detailed '+config.book+' chapter studies').join(', ');
const nextBook=BOOKS.find((book,index)=>(htmlStudies.get(book)?.chapters.length||0)<counts[index]);
const editionMonth=new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(EDITION_DATE+'T00:00:00Z'));
const additionalVolumeLinks=SUPPLEMENTAL_VOLUMES.filter(volume=>volume.contents_link).map(volume=>`<a href="${esc(volume.html)}">${esc(volume.label)}</a>`).join('');
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="An illustrated KJV survey of all sixty-six books, with prophecy, Messianic passages, and a dispensational framework."><title>Bible Study Guide</title><link rel="stylesheet" href="assets/style.css"><script defer src="assets/kjv-data.js"></script><script defer src="assets/guide-data.js"></script><script defer src="assets/app.js"></script></head><body>
<a class="skip-link" href="#main">Skip to guide</a>
<aside class="sidebar screen-only"><a class="brand" href="#cover">BIBLE<br>STUDY GUIDE</a><p class="sidebar-edition">KJV • Edition ${EDITION}</p><label for="book-search">Find a book</label><input id="book-search" type="search" placeholder="Genesis, Daniel, Romans…"><nav aria-label="Guide navigation"><a href="#contents">Contents</a><a href="#introduction">How to use this guide</a><a href="#prophecy-register">Prophecy register</a><a href="#scripture">KJV reference reader</a><a href="KJV-Prophecy-Passages.html">Scripture companion</a><a href="#atlas">Visual atlas</a>${additionalVolumeLinks}<a href="#reading-plan">Reading and expansion plan</a><a href="#sources">Sources and edition notes</a></nav><div class="nav-label">THE SIXTY-SIX BOOKS</div><nav id="book-nav" aria-label="Bible books">${bookData.map(b=>`<a href="#${b.slug}" data-name="${b.name.toLowerCase()}"><span>${String(b.number).padStart(2,'0')}</span>${esc(b.name)}</a>`).join('')}</nav><p class="offline-note">Offline edition. Scripture, fonts, and images are included.</p></aside>
<main id="main">
<header id="cover" class="cover"><div class="cover-top">KING JAMES VERSION</div><h1>Bible<br>Study Guide</h1><p class="cover-subtitle">Creation, covenant, Christ,<br>and the coming kingdom</p><img class="cover-image" src="assets/cover-landscape.png" alt="An artistic landscape of Judean hills, olive trees, an ancient path, and a parchment scroll."><div class="cover-bottom"><strong>An illustrated survey of all sixty-six books</strong><p>Prophecy and Messianic passages<br>Pretribulational • Premillennial • Dispensational</p><p class="edition">Edition ${EDITION} · ${editionMonth}</p></div></header>
<section class="screen-only welcome"><p class="eyebrow">BUILT FOR STUDY</p><h2>Follow the promises through the whole Bible.</h2><p>Read a book study, open its Scripture references, and trace the connections from Genesis to Revelation. Everything needed for the guide and KJV lookup is included in this folder.</p><div class="stat-grid"><div><b>${bookData.length}</b><span>book studies</span></div><div><b>${entries.length}</b><span>indexed passages</span></div><div><b>${figuresCount}</b><span>illustrations and diagrams</span></div><div><b>31,102</b><span>KJV verses for lookup</span></div></div><p class="scope-note">Read ${htmlChapterCount} chapter studies across ${htmlStudies.size} books in this HTML guide. The illustrated PDF edition includes the ${expandedCounts} chapter studies.</p><div class="action-links"><a href="#genesis">Begin with Genesis</a>${[...htmlStudies.keys()].map(book=>`<a href="#${slug(book)}-chapter-index">${esc(book)} chapter studies</a>`).join('')}<a href="#prophecy-register">Explore prophecy</a><a href="Bible-Study-Guide.pdf">Open the full PDF</a><a href="KJV-Prophecy-Passages.html">Read the Scripture companion</a></div></section>
<section id="contents" class="contents"><div class="eyebrow">CONTENTS</div><h1>The books of the Bible</h1><p>Each title links to its study. The PDF also includes a heading outline for navigation.</p><div class="toc-grid">${toc}</div><div class="contents-appendices"><a href="#introduction">Reading the Bible as one unfolding revelation</a><a href="#prophecy-register">Prophecy and Messianic passage register</a><a href="#atlas">Visual atlas</a>${additionalVolumeLinks}<a href="#appendices">Study tools and glossary</a><a href="#reading-plan">Reading and expansion plan</a><a href="#sources">Sources and edition notes</a></div></section>
<section id="introduction" class="intro">${headings(marked.parse(preface),'intro')}${figure('prophetic-sequence.svg')}</section>
<!-- BOOK_STUDIES_START -->${booksHTML}<!-- BOOK_STUDIES_END -->
<section id="prophecy-register" class="appendix"><div class="eyebrow">PASSAGE REGISTER</div><h1>Prophecy and Messianic passages</h1><p>This register gathers ${entries.length} passages and interpretive connections discussed in the survey. Ranges can contain several predictions; an entry count is not a count of individual prophecies. Types and promises are included alongside predictions and are labeled accordingly. The chapter reviews also distinguish human promises, fears, prayers, and false predictions from divine revelation. Entries do not constitute an exhaustive verse-by-verse audit.</p><p class="screen-only">Select a reference to read its complete KJV text offline. Exportable source files: <a href="source/data/prophecy-register.csv">CSV</a> and <a href="source/data/prophecy-register.json">JSON</a>.</p><div class="register-controls screen-only"><label>Book<select id="register-book"><option value="">All books</option>${BOOKS.map(b=>`<option>${b}</option>`).join('')}</select></label><label>Search the register<input type="search" id="register-search" placeholder="Messiah, resurrection, covenant…"></label><button id="register-clear" type="button">Clear filters</button><span id="register-count" aria-live="polite">${entries.length} entries</span></div>${reg}</section>
<section id="scripture" class="screen-only reference-reader"><div class="eyebrow">LOCAL KJV TEXT</div><h1>Read the Scripture</h1><p>Enter a passage such as <b>Genesis 49</b>, <b>Isaiah 52:13-53:12</b>, or <b>1 Thessalonians 4:13-18</b>. The included text is the KJV Pure Cambridge Edition.</p><form id="reference-form"><input id="reference-input" aria-label="Scripture reference" placeholder="Genesis 49"><button type="submit">Read passage</button></form><div class="chapter-select"><label>Book<select id="bible-book">${BOOKS.map(b=>`<option>${b}</option>`).join('')}</select></label><label>Chapter<select id="bible-chapter"></select></label><button id="read-chapter" type="button">Read chapter</button></div><div id="reference-result" aria-live="polite"></div></section>
<section id="atlas" class="appendix atlas"><div class="eyebrow">VISUAL ATLAS</div><h1>Maps and thematic diagrams</h1><p>These original figures are included as editable SVG files. Maps provide orientation; coastlines, routes, and locations are simplified. Captions identify the biblical basis and the limits of each drawing. The cover illustration is an artistic evocation, not a dated archaeological reconstruction.</p>${atlas.map(f=>figure(f)).join('')}</section>
<section id="appendices" class="appendix">${headings(marked.parse(appendices),'appendix')}</section>
<section id="reading-plan" class="appendix"><div class="eyebrow">CONTINUING PROJECT</div><h1>Reading and expansion plan</h1><p>The survey covers all sixty-six books. All ${expandedCountWords} chapter studies, matching chapter paintings, and initial reviews of every chapter are included. ${EDITORIAL_NOTES.reading_plan_html||''} ${nextBook?'The next book for detailed expansion is '+esc(nextBook)+'.':'All biblical books have detailed expansions.'} A checked reading box records your reading, not an editorial certification. Exhaustive prophecy coverage and complete comparison with both teachers remain distinct review steps.</p><div class="screen-only progress-tools"><span id="progress-label">0 of 66 read</span><button id="export-progress" type="button">Export reading progress</button><label class="import-label">Import progress<input type="file" id="import-progress" accept="application/json,.json"></label></div><table class="plan-table"><thead><tr><th>Book</th><th>Survey</th><th>Deeper review</th><th class="screen-only">Read</th></tr></thead><tbody>${plan.map(p=>`<tr><td>${esc(p.book)}</td><td>${p.overview_complete?'Complete':'Pending'}</td><td>${expansions.has(p.book)?p.chapters+' chapter studies and initial review complete; '+(expansionConfig.get(p.book)?.teacher_summary||'full teacher-series comparison pending'):HTML_REVIEW_BOOKS.includes(p.book)?p.html_chapter_studies+(p.html_chapter_studies<p.chapters?' of '+p.chapters:'')+' reviewed chapter studies in the HTML guide':'Chapter audit and expansion pending'}</td><td class="screen-only"><input class="read-check" type="checkbox" data-book="${esc(p.book)}" aria-label="Mark ${esc(p.book)} read"></td></tr>`).join('')}</tbody></table><h2>Completion criteria for each expanded book</h2><ol><li>Read and account for every chapter, including smaller predictions, warnings, and covenant promises.</li><li>Verify exact KJV references and distinguish direct prediction, explicit fulfillment, type, and interpretive inference.</li><li>Compare relevant published teaching by Breaker and Missler; identify differences without inventing agreement.</li><li>Expand difficult passages, cross-references, and historical setting; include an opening painting for every chapter and explanatory maps or diagrams where useful.</li><li>Review source rights, map uncertainty, HTML behavior, and the full PDF layout before issuing a revised edition.</li></ol><p>This saved plan records the project goal. It does not imply a background schedule has been created. Future editions can use the included source files and coverage ledger.</p></section>
<section id="sources" class="appendix"><div class="eyebrow">SOURCES AND EDITION NOTES</div><h1>Text and research sources</h1><h2>Scripture</h2><p>The primary source is Mark’s supplied <code>TEXT-PCE.txt</code>, containing all 31,102 verses of the 66-book KJV Bible. Original encoding: Windows-1252. Brackets marking supplied words are rendered as italics in the lookup. The unmodified source is bundled, and the build checks its SHA-256 checksum.</p><p class="hash">${sha}</p><p><a href="https://www.bibleprotector.com/">Bible Protector</a> is the source edition’s distribution site and states that its downloadable Bible text is available for further publishing. The guide’s use of that text does not adopt every claim elsewhere on that website. Biblical references in the chapters identify the evidence for the original exposition.</p><h2>Checked teaching and research</h2><p>These links identify sources actually consulted. Publication years in ministry URLs may reflect republication of earlier teaching. Links require internet access; the guide itself does not. Commentary is original; linked articles, videos, and proprietary teaching charts are not reproduced in the bundle.</p><ul class="sources-list">${sourceHtml}</ul><h2>Editorial status</h2><p>Edition ${EDITION} contains a complete 66-book survey, ${detailedStudyWords}, and initial all-chapter reviews for all ${numberWords(EXPANDED_BOOKS.length)} books. ${esc(EDITORIAL_NOTES.status||'')} The working HTML guide also includes reviewed chapter studies for ${esc(joinList(HTML_REVIEW_BOOKS))}. The structured passage register and chapter ledger are designed for further review. The requested theological framework is explicit; teacher-specific claims are attributed only where checked. The project has no endorsement from the named ministries.</p><h2>Visual credits and reproducibility</h2><p>Original diagrams and schematic maps were created for this guide. Editable SVGs and the generator are included. The cover and the ${artwork.length} book and chapter paintings were generated with the built-in image-generation tool. Their prompts, Scripture anchors, and provenance are included in the source; these paintings are artistic interpretations of biblical settings and themes. Bundled DejaVu fonts retain their license. See <a href="README.html">README</a> for file organization and rebuild instructions.</p></section>
<footer class="endnote">Bible Study Guide · Edition ${EDITION} · KJV · ${editionMonth}</footer></main>
<dialog id="verse-dialog"><button type="button" class="dialog-close" aria-label="Close Scripture panel">×</button><h2 id="verse-dialog-title">Scripture</h2><div id="verse-dialog-body"></div><p class="dialog-credit">KJV Pure Cambridge Edition · included offline text</p></dialog>
</body></html>`;
fs.writeFileSync(path.join(ROOT,'index.html'),html);
for(const c of EXPANDED_BOOKS){
 buildBookVolume(ROOT,c.book,html,renderedBooks.get(c.book),expansions.get(c.book).chapters,esc);
 fs.writeFileSync(path.join(ROOT,c.chapters_data),JSON.stringify(expansions.get(c.book).chapters.map(({html,...chapter})=>chapter),null,2));
}
const readme=marked.parse(fs.readFileSync(path.join(ROOT,'README.md'),'utf8'));
fs.writeFileSync(path.join(ROOT,'README.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bible Study Guide — Read me</title><link rel="stylesheet" href="assets/style.css"></head><body><main style="margin:0 auto;max-width:960px;padding:3rem 2rem">'+readme+'</main></body></html>');
const manifest={title:'Bible Study Guide',edition:EDITION,date:EDITION_DATE,books:bookData.length,chapters:1189,scripture_verses:verseCount,prophecy_entries:entries.length,figures:figuresCount,approximate_study_words:wordCount,framework:['KJV','young-earth creationist','pretribulational','premillennial','dispensational'],html_chapter_studies:htmlChapterCount,expanded_chapter_studies:[...expansions.values()].reduce((n,c)=>n+c.chapters.length,0),expanded_chapter_counts:Object.fromEntries([...expansions].map(([b,c])=>[b,c.chapters.length])),initial_chapter_reviews:Object.fromEntries(EXPANDED_BOOKS.map(c=>[c.book,audits.get(c.book)?.length===c.count])),genesis_full_recorded_series_comparison:genesisTeacherReview.full_series_comparison_complete,genesis_breaker_transcripts_reviewed:genesisTeacherReview.counts.breaker_transcripts_fully_read,genesis_breaker_transcript_comparison_complete:genesisTeacherReview.breaker_transcript_comparison_complete,opening_illustrations:artwork.filter(a=>fs.existsSync(path.join(ROOT,a.asset))).length,scope:'Complete 66-book survey; detailed '+joinList(EXPANDED_BOOKS.map(config=>config.book))+' with initial verse reviews; '+(EDITORIAL_NOTES.manifest||'Further editorial review remains pending'),original_kjv_sha256:sha};
fs.writeFileSync(path.join(ROOT,'manifest.json'),JSON.stringify(manifest,null,2));
console.log(JSON.stringify(manifest,null,2));
