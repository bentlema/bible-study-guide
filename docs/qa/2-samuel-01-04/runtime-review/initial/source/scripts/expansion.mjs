// Shared chapter-study and standalone-volume assembly for expanded books.
import fs from 'node:fs';
import path from 'node:path';
import {chartFigure} from './chart-figure.mjs';
import {renderReviewNotes} from './html-review.mjs';
import {EDITION,getBookConfig,chapterFilename} from './edition-config.mjs';
export {EDITION,EXPANDED_BOOKS} from './edition-config.mjs';
export function loadArtwork(root){
 const plan=JSON.parse(fs.readFileSync(path.join(root,'source/data/artwork-plan.json'),'utf8'));
 return plan.artworks.map(a=>({...a,asset:'assets/paintings/'+a.filename.replace(/\.png$/,'.jpg')}));
}
export function artFigure(art,esc,kind='book'){
 if(!art)return '';
 if(art.caption&&art.alt_text)return `<figure class="opening-art ${kind}-art"><img src="${esc(art.asset)}" alt="${esc(art.alt_text)}" loading="lazy"><figcaption>${esc(art.caption)}</figcaption></figure>`;
 return `<figure class="opening-art ${kind}-art"><img src="${esc(art.asset)}" alt="${esc(art.scene)}" loading="lazy"><figcaption><strong>${esc(art.title)}</strong> · ${esc(art.biblical_basis)}. Artistic illustration.</figcaption></figure>`;
}
export function loadBookAudit(root,book){
 const {slug}=getBookConfig(book),dir=path.join(root,'source/data');
 return fs.readdirSync(dir).filter(f=>new RegExp('^'+slug+'-audit-\\d+-\\d+\\.json$').test(f)).sort().flatMap(f=>{
  const rows=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
  if(!Array.isArray(rows))throw Error('Chapter audit must contain an array: '+f);
  return rows;
 }).sort((a,b)=>a.chapter-b.chapter);
}
export function loadBookChapters(root,book,marked,esc,art,strict=true,review=null){
 const config=review?.config||getBookConfig(book),{slug,count,source_dir,html:volumeHTML,pdf:volumePDF}=config,dir=path.join(root,source_dir);
 const visuals=config.visuals?JSON.parse(fs.readFileSync(path.join(root,config.visuals.file),'utf8')).visuals:[];
 if(!Array.isArray(visuals))throw Error('Visual ledger must contain an array for '+book);
 const primaryPlacements=config.visuals?.primary_placements||{};
 for(const filename of Object.keys(primaryPlacements))if(!visuals.some(visual=>visual.filename===filename))throw Error('Missing configured visual '+filename+' for '+book);
 const available=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/^\d+\.md$/.test(f)).sort((a,b)=>Number.parseInt(a)-Number.parseInt(b)):[];
 const selected=review?config.chapters:Array.from({length:count},(_,index)=>index+1);
 if(!Array.isArray(selected)||!selected.length||selected.some((chapter,index)=>!Number.isInteger(chapter)||chapter<1||chapter>count||(index>0&&chapter<=selected[index-1])))throw Error('Invalid selected chapters for '+book+'.');
 const expected=selected.map(chapter=>chapterFilename(config,chapter));
 const files=review?expected.filter(file=>available.includes(file)):available;
 if(strict&&(files.length!==expected.length||files.some((file,index)=>file!==expected[index])))throw Error(`Expected ${expected.length} ${review?'reviewed':'complete'} chapter sources for ${book}.`);
 const chapters=files.map((file,index)=>{
  const chapter=Number(path.basename(file,'.md')),md=fs.readFileSync(path.join(dir,file),'utf8');
  if(chapter<1||chapter>count||file!==chapterFilename(config,chapter))throw Error('Invalid chapter filename '+book+' '+file);
  const title=md.match(/^# (.+)$/m)?.[1];if(!title?.startsWith(book+' '+chapter+':'))throw Error('Chapter title mismatch '+book+' '+file);
  let html=marked.parse(md),heading=0;
  html=html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,text)=>`<h${Math.min(6,Number(level)+1)} id="${slug}-chapter-${chapter}-${++heading}">${text}</h${Math.min(6,Number(level)+1)}>`);
  if(review)html=renderReviewNotes(html,review.records,source_dir,esc);
  const picture=art.find(a=>a.kind==='chapter'&&a.book===book&&a.chapter===chapter);
  if(strict&&!review&&!picture)throw Error('Missing opening artwork for '+book+' '+chapter);
  html=html.replace(/(<h2[^>]*>[\s\S]*?<\/h2>)/,`$1${artFigure(picture,esc,'chapter')}<p class="screen-only chapter-read-link"><a href="#scripture" data-ref="${book} ${chapter}">Read the complete chapter in the KJV</a></p>`);
  for(const {filename:diagram,caption} of config.chapter_figures.filter(figure=>figure.chapter===chapter)){
   html+=chartFigure(diagram,caption,esc(caption),esc);
  }
  const chapterVisuals=review?review.diagrams.filter(v=>v.chapter_placements.includes(chapter)):visuals.filter(v=>primaryPlacements[v.filename]===chapter);
  if(chapterVisuals.length){
   const figures=chapterVisuals.map(v=>{
    const caption=`<strong>${esc(v.title)}</strong> · ${esc(v.caption)} ${esc((v.limits||[]).join(' '))}`;
    return chartFigure(v.filename,v.title+'. '+v.caption,caption,esc);
   }).join('');
   const sourceAt=html.search(/<h3[^>]*>Source notes/);
   html=sourceAt>=0?html.slice(0,sourceAt)+figures+html.slice(sourceAt):html+figures;
  }
  const previous=index>0?Number.parseInt(files[index-1]):null;
  const following=index<files.length-1?Number.parseInt(files[index+1]):null;
  const prev=previous?`<a href="#${slug}-chapter-${previous}">← Chapter ${previous}</a>`:'';
  const next=following?`<a href="#${slug}-chapter-${following}">Chapter ${following} →</a>`:'';
  const related=config.related_reading.filter(link=>link.chapter===chapter).map(link=>`<p class="chapter-related">${esc(link.prefix||'')}<a href="${esc(link.href)}">${esc(link.text)}</a>${esc(link.suffix||'')}</p>`).join('');
  return {book,chapter,title,source:source_dir+'/'+file,words:md.split(/\s+/).length,html:`<article class="chapter-study" id="${slug}-chapter-${chapter}" data-study-book="${book}" data-chapter="${chapter}"><div class="chapter-kicker">${book.toUpperCase()} · CHAPTER ${String(chapter).padStart(2,'0')}</div>${html}${related}<nav class="chapter-navigation screen-only" aria-label="Chapter navigation">${prev}<a href="#${slug}-chapter-index">Chapter index</a>${next}</nav></article>`};
 });
 const indexIntro=review
  ? `<p>Choose a chapter to read its study, open the KJV passages, and work through the questions.</p>${chapters.length<count?`<p>${chapters.length} of ${count} chapter studies are available. Read all ${count} KJV chapters in the <a href="#scripture">Scripture reader</a>.</p>`:''}`
  : `<p>Read the ${count} chapters in sequence or choose a chapter below. Each study accounts for the chapter's contents, explains its setting, and identifies prophetic and Messianic connections with their supporting passages. The initial chapter review is recorded in the coverage ledger. Comparison with accessible published teaching and full recorded-series comparison have separate review statuses.</p><p class="screen-only"><a href="${volumeHTML}">Open ${book} as a separate volume</a> · <a href="${volumePDF}">Open the ${book} PDF</a></p>`;
 const index=`<section id="${slug}-chapter-index" class="chapter-index"><p class="eyebrow">${review?"CHAPTER STUDIES":"THE EXPANDED "+book.toUpperCase()+" STUDY"}</p><h2>${book}, chapter by chapter</h2>${indexIntro}<nav class="chapter-toc" aria-label="${book} chapters">${chapters.map(c=>`<a href="#${slug}-chapter-${c.chapter}"><span>${String(c.chapter).padStart(2,'0')}</span>${esc(c.title.replace(new RegExp('^'+book+' \\d+:\\s*'),''))}</a>`).join('')}</nav></section>`;
 return {book,chapters,html:index+chapters.map(c=>c.html).join('\n'),words:chapters.reduce((n,c)=>n+c.words,0)};
}
// Connect an explicitly selected book boundary in the working guide only.
// Callers provide already rendered studies; no manuscript or chapter selection changes.
export function connectStudyBoundary(before,after,esc){
 if(!before||!after)return;
 const last=before.chapters.at(-1),first=after.chapters[0];
 if(!last||!first)throw Error('Cannot connect an empty study boundary.');
 function connect(collection,chapter,link,prepend){
  const original=chapter.html;
  const pattern=/(<nav class="chapter-navigation screen-only" aria-label="Chapter navigation">)([\s\S]*?)(<\/nav>)/;
  if(!pattern.test(original))throw Error('Missing navigation at study boundary: '+chapter.title);
  chapter.html=original.replace(pattern,(_,open,body,close)=>open+(prepend?link+body:body+link)+close);
  if(!collection.html.includes(original))throw Error('Study boundary differs from its collection.');
  collection.html=collection.html.replace(original,()=>chapter.html);
 }
 const fromId=last.html.match(/<article[^>]* id="([^"]+)"/)?.[1];
 const toId=first.html.match(/<article[^>]* id="([^"]+)"/)?.[1];
 if(!fromId||!toId)throw Error('Study boundary lacks article identifiers.');
 connect(before,last,`<a href="#${esc(toId)}">${esc(after.book)} ${first.chapter} →</a>`,false);
 connect(after,first,`<a href="#${esc(fromId)}">← ${esc(before.book)} ${last.chapter}</a>`,true);
}
export function buildBookVolume(root,book,fullHTML,bookHTML,chapterIndex,esc){
 const {slug,count,number,subtitle,heading,source_reviews,html:volumeHTML,pdf:volumePDF}=getBookConfig(book);
 let h=fullHTML.replace(/<title>Bible Study Guide<\/title>/,`<title>${book} — Bible Study Guide</title>`);
 const region=/<!-- BOOK_STUDIES_START -->[\s\S]*?<!-- BOOK_STUDIES_END -->/;
 if(!region.test(h))throw Error('Full guide lacks the book-study region markers.');
 h=h.replace(region,()=>bookHTML);
 h=h.replace(new RegExp('<section class="register-group" data-register-book="(?!'+book+'")[\\s\\S]*?<\\/section>','g'),'');
 const entryCount=(h.match(/class="prophecy-entry"/g)||[]).length;
 h=h.replace(/<select id="register-book">[\s\S]*?<\/select>/,`<select id="register-book"><option value="">${book}</option></select>`);
 h=h.replace(/(<span id="register-count"[^>]*>)[\s\S]*?(<\/span>)/,`$1${entryCount} entries$2`);
 h=h.replace('THE SIXTY-SIX BOOKS',book.toUpperCase()+' CHAPTERS').replace('Find a book','Find a chapter').replace('Genesis, Daniel, Romans…',`${book} 1, 12, ${count}…`).replace(`href="${volumeHTML}">Open ${book} as a separate volume`,'href="index.html">Return to the complete guide');
 h=h.replace(/<nav id="book-nav"[\s\S]*?<\/nav>/,`<nav id="book-nav" aria-label="${book} navigation"><a href="#${slug}" data-name="${slug}">${book} overview</a>${chapterIndex.map(c=>`<a href="#${slug}-chapter-${c.chapter}" data-name="${esc(c.title.toLowerCase())}">Chapter ${c.chapter}</a>`).join('')}</nav>`);
 h=h.replace(/<section id="contents"[\s\S]*?<\/section>/,`<section id="contents" class="contents"><p class="eyebrow">${book.toUpperCase()} VOLUME</p><h1>${heading}</h1><p>This volume contains the complete ${book} overview and all ${count} chapter studies from Bible Study Guide ${EDITION}, followed by the ${book} passage register and shared study resources.</p><p><a href="#${slug}">${book} overview</a></p><p><a href="#${slug}-chapter-index">All ${count} chapter studies</a></p>${source_reviews.filter(review=>review.contents_link).map(review=>`<p><a href="#${esc(review.id)}">${esc(review.label)}</a></p>`).join('')}<p><a href="#prophecy-register">${book} prophecy and Messianic register</a></p><p class="screen-only"><a href="index.html">Return to the complete 66-book guide</a></p></section>`);
 h=h.replace('<h1>Bible<br>Study Guide</h1>',`<h1>${book}</h1>`).replace('Creation, covenant, Christ,<br>and the coming kingdom',subtitle).replace('An illustrated survey of all sixty-six books',`Bible Study Guide · the expanded ${book} volume`);
 h=h.replace(/<section class="screen-only welcome">[\s\S]*?<\/section>/,'');
 h=h.replace(/<p>This register gathers \d+ passages[\s\S]*?<\/p>/,`<p>This register selects the ${book} entries from the complete guide. Direct predictions, covenant promises, types, and contextual connections are labeled. Each reference opens its exact KJV text in the offline reader.</p>`);
 h=h.replace('src="assets/cover-landscape.png"',`src="assets/paintings/book-${String(number).padStart(2,'0')}-${slug}.jpg"`);
 h=h.replace('alt="An artistic landscape of Judean hills, olive trees, an ancient path, and a parchment scroll."',`alt="An artistic opening landscape evoking the biblical themes of ${book}."`);
 h=h.replaceAll('href="Bible-Study-Guide.pdf"',`href="${volumePDF}"`);
 fs.writeFileSync(path.join(root,volumeHTML),h);
}
