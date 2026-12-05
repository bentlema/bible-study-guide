// Shared chapter-study and standalone-volume assembly for expanded books.
import fs from 'node:fs';
import path from 'node:path';
export const EDITION='1.3.0';
export const EXPANDED_BOOKS=[
 {book:'Genesis',slug:'genesis',count:50,number:1,subtitle:'Beginnings, covenant,<br>and the promised seed',heading:'Beginnings, covenant, and promise'},
 {book:'Exodus',slug:'exodus',count:40,number:2,subtitle:'Redemption, covenant,<br>and the dwelling of God',heading:'Redemption, covenant, and the dwelling of God'},
 {book:'Leviticus',slug:'leviticus',count:27,number:3,subtitle:'Holiness, atonement,<br>and access to God',heading:'Holiness, atonement, and access to God'}
];
const config=book=>{const item=EXPANDED_BOOKS.find(x=>x.book===book);if(!item)throw Error('No expansion configuration for '+book);return item;};
export function loadArtwork(root){
 const plan=JSON.parse(fs.readFileSync(path.join(root,'source/data/artwork-plan.json'),'utf8'));
 return plan.artworks.map(a=>({...a,asset:'assets/paintings/'+a.filename.replace(/\.png$/,'.jpg')}));
}
export function artFigure(art,esc,kind='book'){
 if(!art)return '';
 return `<figure class="opening-art ${kind}-art"><img src="${esc(art.asset)}" alt="${esc(art.scene)}" loading="lazy"><figcaption><strong>${esc(art.title)}</strong> · ${esc(art.biblical_basis)}. Artistic illustration.</figcaption></figure>`;
}
export function loadBookAudit(root,book){
 const {slug}=config(book),dir=path.join(root,'source/data');
 return fs.readdirSync(dir).filter(f=>new RegExp('^'+slug+'-audit-\\d\\d-\\d\\d\\.json$').test(f)).sort().flatMap(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))).sort((a,b)=>a.chapter-b.chapter);
}
export function loadBookChapters(root,book,marked,esc,art,strict=true){
 const {slug,count}=config(book),dir=path.join(root,'source',slug+'-chapters');
 const visualFile=path.join(root,'source/data',slug+'-visuals.json');
 const visuals=fs.existsSync(visualFile)?JSON.parse(fs.readFileSync(visualFile,'utf8')).visuals:[];
 const primaryPlacements={'leviticus-five-offerings.svg':1,'leviticus-blood-and-portions.svg':4,'leviticus-ritual-roles.svg':6,'leviticus-holiness-and-cleanness.svg':11,'leviticus-priestly-service.svg':8,'leviticus-examination.svg':13,'leviticus-restoration.svg':14,'leviticus-day-of-atonement.svg':16,'leviticus-feast-calendar.svg':23,'leviticus-feasts-and-fulfillment.svg':23,'leviticus-sabbath-and-jubilee.svg':25,'leviticus-redemption.svg':27,'leviticus-covenant-outcomes.svg':26,'leviticus-and-hebrews.svg':17};
 const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/^\d\d\.md$/.test(f)).sort():[];
 if(strict&&(files.length!==count||files.some((f,i)=>f!==String(i+1).padStart(2,'0')+'.md')))throw Error(`Expected ${count} complete chapter sources for ${book}.`);
 const chapters=files.map(file=>{
  const chapter=Number(file.slice(0,2)),md=fs.readFileSync(path.join(dir,file),'utf8');
  const title=md.match(/^# (.+)$/m)?.[1];if(!title?.startsWith(book+' '+chapter+':'))throw Error('Chapter title mismatch '+book+' '+file);
  let html=marked.parse(md),heading=0;
  html=html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,text)=>`<h${Math.min(6,Number(level)+1)} id="${slug}-chapter-${chapter}-${++heading}">${text}</h${Math.min(6,Number(level)+1)}>`);
  const picture=art.find(a=>a.kind==='chapter'&&a.book===book&&a.chapter===chapter);
  html=html.replace(/(<h2[^>]*>[\s\S]*?<\/h2>)/,`$1${artFigure(picture,esc,'chapter')}<p class="screen-only chapter-read-link"><a href="#scripture" data-ref="${book} ${chapter}">Read the complete chapter in the KJV</a></p>`);
  if(book==='Exodus'&&[12,40].includes(chapter)){
   const diagram=chapter===12?'passover-christ.svg':'exodus-journey.svg';
   const caption=chapter===12?'Passover and Christ: explicit New Testament connections, with the supporting passages and limits distinguished.':'The literary movement of Exodus. This is a sequence of the text, not an asserted geographical route or dated timeline.';
   html+=`<figure class="diagram"><img src="assets/${diagram}" alt="${esc(caption)}" loading="lazy"><figcaption>${esc(caption)}</figcaption></figure>`;
  }
  const chapterVisuals=visuals.filter(v=>primaryPlacements[v.filename]===chapter);
  if(chapterVisuals.length){
   const figures=chapterVisuals.map(v=>`<figure class="diagram"><img src="assets/${esc(v.filename)}" alt="${esc(v.title+'. '+v.caption)}" loading="lazy"><figcaption><strong>${esc(v.title)}</strong> · ${esc(v.caption)} ${esc((v.limits||[]).join(' '))}</figcaption></figure>`).join('');
   const sourceAt=html.search(/<h3[^>]*>Source notes/);
   html=sourceAt>=0?html.slice(0,sourceAt)+figures+html.slice(sourceAt):html+figures;
  }
  const prev=chapter>1?`<a href="#${slug}-chapter-${chapter-1}">← Chapter ${chapter-1}</a>`:'';
  const next=chapter<count?`<a href="#${slug}-chapter-${chapter+1}">Chapter ${chapter+1} →</a>`:'';
  const related=book==='Genesis'&&chapter===49?'<p class="chapter-related">Read alongside the <a href="#genesis-49-tribal-study">expanded tribal study in the Genesis overview</a>.</p>':'';
  return {book,chapter,title,source:'source/'+slug+'-chapters/'+file,words:md.split(/\s+/).length,html:`<article class="chapter-study" id="${slug}-chapter-${chapter}" data-study-book="${book}" data-chapter="${chapter}"><div class="chapter-kicker">${book.toUpperCase()} · CHAPTER ${String(chapter).padStart(2,'0')}</div>${html}${related}<nav class="chapter-navigation screen-only" aria-label="Chapter navigation">${prev}<a href="#${slug}-chapter-index">Chapter index</a>${next}</nav></article>`};
 });
 const index=`<section id="${slug}-chapter-index" class="chapter-index"><p class="eyebrow">THE EXPANDED ${book.toUpperCase()} STUDY</p><h2>${book}, chapter by chapter</h2><p>Read the ${count} chapters in sequence or choose a chapter below. Each study accounts for the chapter's contents, explains its setting, and identifies prophetic and Messianic connections with their supporting passages. The initial chapter review is recorded in the coverage ledger. Comparison with accessible published teaching and full recorded-series comparison have separate review statuses.</p><p class="screen-only"><a href="${book}-Study.html">Open ${book} as a separate volume</a> · <a href="${book}-Study.pdf">Open the ${book} PDF</a></p><nav class="chapter-toc" aria-label="${book} chapters">${chapters.map(c=>`<a href="#${slug}-chapter-${c.chapter}"><span>${String(c.chapter).padStart(2,'0')}</span>${esc(c.title.replace(new RegExp('^'+book+' \\d+:\\s*'),''))}</a>`).join('')}</nav></section>`;
 return {book,chapters,html:index+chapters.map(c=>c.html).join('\n'),words:chapters.reduce((n,c)=>n+c.words,0)};
}
export function buildBookVolume(root,book,fullHTML,bookHTML,chapterIndex,esc){
 const {slug,count,number,subtitle,heading}=config(book);
 let h=fullHTML.replace(/<title>Bible Study Guide<\/title>/,`<title>${book} — Bible Study Guide</title>`);
 const region=/<!-- BOOK_STUDIES_START -->[\s\S]*?<!-- BOOK_STUDIES_END -->/;
 if(!region.test(h))throw Error('Full guide lacks the book-study region markers.');
 h=h.replace(region,()=>bookHTML);
 h=h.replace(new RegExp('<section class="register-group" data-register-book="(?!'+book+'")[\\s\\S]*?<\\/section>','g'),'');
 const entryCount=(h.match(/class="prophecy-entry"/g)||[]).length;
 h=h.replace(/<select id="register-book">[\s\S]*?<\/select>/,`<select id="register-book"><option value="">${book}</option></select>`);
 h=h.replace(/(<span id="register-count"[^>]*>)[\s\S]*?(<\/span>)/,`$1${entryCount} entries$2`);
 h=h.replace('THE SIXTY-SIX BOOKS',book.toUpperCase()+' CHAPTERS').replace('Find a book','Find a chapter').replace('Genesis, Daniel, Romans…',`${book} 1, 12, ${count}…`).replace(`href="${book}-Study.html">Open ${book} as a separate volume`,'href="index.html">Return to the complete guide');
 h=h.replace(/<nav id="book-nav"[\s\S]*?<\/nav>/,`<nav id="book-nav" aria-label="${book} navigation"><a href="#${slug}" data-name="${slug}">${book} overview</a>${chapterIndex.map(c=>`<a href="#${slug}-chapter-${c.chapter}" data-name="${esc(c.title.toLowerCase())}">Chapter ${c.chapter}</a>`).join('')}</nav>`);
 h=h.replace(/<section id="contents"[\s\S]*?<\/section>/,`<section id="contents" class="contents"><p class="eyebrow">${book.toUpperCase()} VOLUME</p><h1>${heading}</h1><p>This volume contains the complete ${book} overview and all ${count} chapter studies from Bible Study Guide ${EDITION}, followed by the ${book} passage register and shared study resources.</p><p><a href="#${slug}">${book} overview</a></p><p><a href="#${slug}-chapter-index">All ${count} chapter studies</a></p>${book==='Genesis'?'<p><a href="#genesis-review">Genesis source and teaching review</a></p>':''}<p><a href="#prophecy-register">${book} prophecy and Messianic register</a></p><p class="screen-only"><a href="index.html">Return to the complete 66-book guide</a></p></section>`);
 h=h.replace('<h1>Bible<br>Study Guide</h1>',`<h1>${book}</h1>`).replace('Creation, covenant, Christ,<br>and the coming kingdom',subtitle).replace('An illustrated survey of all sixty-six books',`Bible Study Guide · the expanded ${book} volume`);
 h=h.replace(/<section class="screen-only welcome">[\s\S]*?<\/section>/,'');
 h=h.replace(/<p>This register gathers \d+ passages[\s\S]*?<\/p>/,`<p>This register selects the ${book} entries from the complete guide. Direct predictions, covenant promises, types, and contextual connections are labeled. Each reference opens its exact KJV text in the offline reader.</p>`);
 h=h.replace('src="assets/cover-landscape.png"',`src="assets/paintings/book-${String(number).padStart(2,'0')}-${slug}.jpg"`);
 h=h.replace('alt="An artistic landscape of Judean hills, olive trees, an ancient path, and a parchment scroll."',`alt="An artistic opening landscape evoking the biblical themes of ${book}."`);
 h=h.replaceAll('href="Bible-Study-Guide.pdf"',`href="${book}-Study.pdf"`);
 fs.writeFileSync(path.join(root,book+'-Study.html'),h);
}
