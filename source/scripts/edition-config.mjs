// One edition contract for assembly, validation, and release inventories.
// Register a book only when its complete chapter sources and audit are ready
// for integration; in-progress worker branches are not completed editions.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const file=fileURLToPath(new URL('../data/edition-config.json',import.meta.url));
const data=JSON.parse(fs.readFileSync(file,'utf8'));
const assert=(condition,message)=>{if(!condition)throw Error('edition-config.json: '+message);};
const nonempty=value=>typeof value==='string'&&value.trim().length>0;
const localPath=value=>nonempty(value)&&!path.isAbsolute(value)&&!value.includes('\\')&&!value.split('/').some(part=>part==='..'||part==='.'||part==='');
assert(/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(data.edition),'edition must be a semantic version.');
assert(/^\d{4}-\d{2}-\d{2}$/.test(data.date),'date must use YYYY-MM-DD.');
assert(/^[a-f0-9]{64}$/.test(data.kjv_sha256),'kjv_sha256 must be a SHA-256 digest.');
for(const name of ['expanded_books','artwork_reviews','supplemental_volumes'])assert(Array.isArray(data[name]),name+' must be an array.');

export const EDITION=data.edition;
export const EDITION_DATE=data.date;
export const KJV_SHA256=data.kjv_sha256;
export const EDITORIAL_NOTES=data.editorial_notes||{};
export const EXPANDED_BOOKS=data.expanded_books.map(item=>{
  for(const field of ['book','slug','subtitle','heading'])assert(nonempty(item[field]),'expanded book lacks '+field+'.');
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug),'invalid book slug '+item.slug+'.');
  assert(Number.isInteger(item.count)&&item.count>0,'invalid chapter count for '+item.book+'.');
  assert(Number.isInteger(item.number)&&item.number>=1&&item.number<=66,'invalid canonical number for '+item.book+'.');
  const chapter_digits=item.chapter_digits??Math.max(2,String(item.count).length);
  assert(Number.isInteger(chapter_digits)&&chapter_digits>=2&&chapter_digits>=String(item.count).length,
    'chapter_digits must accommodate every chapter of '+item.book+'.');
  const source_reviews=item.source_reviews||[],chapter_figures=item.chapter_figures||[],related_reading=item.related_reading||[];
  for(const [name,rows] of Object.entries({source_reviews,chapter_figures,related_reading}))assert(Array.isArray(rows),item.book+' '+name+' must be an array.');
  for(const review of source_reviews){
    assert(localPath(review.file)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(review.id)&&nonempty(review.label),item.book+' has an invalid source review.');
  }
  const isChapter=chapter=>Number.isInteger(chapter)&&chapter>=1&&chapter<=item.count;
  for(const figure of chapter_figures)assert(isChapter(figure.chapter)&&localPath(figure.filename)&&path.basename(figure.filename)===figure.filename&&nonempty(figure.caption),item.book+' has an invalid chapter figure.');
  for(const link of related_reading)assert(isChapter(link.chapter)&&typeof link.href==='string'&&/^#[a-z0-9-]+$/.test(link.href)&&nonempty(link.text),item.book+' has invalid related reading.');
  if(item.visuals){
    assert(localPath(item.visuals.file)&&item.visuals.primary_placements&&typeof item.visuals.primary_placements==='object',item.book+' has an invalid visual ledger.');
    for(const [filename,chapter] of Object.entries(item.visuals.primary_placements))assert(localPath(filename)&&path.basename(filename)===filename&&isChapter(chapter),item.book+' has an invalid visual placement.');
  }
  if(item.overview_outline!==undefined)assert(localPath(item.overview_outline)&&path.basename(item.overview_outline)===item.overview_outline&&item.overview_outline.endsWith('.svg'),item.book+' has an invalid overview outline.');
  const html=item.html||item.book+'-Study.html',pdf=item.pdf||item.book+'-Study.pdf';
  for(const [extension,name] of Object.entries({html,pdf}))assert(localPath(name)&&path.basename(name)===name&&name.endsWith('.'+extension),'volume names must be root '+extension+' filenames: '+name+'.');
  return {...item,chapter_digits,source_reviews,chapter_figures,related_reading,html,pdf,
    source_dir:'source/'+item.slug+'-chapters',chapters_data:'source/data/'+item.slug+'-chapters.json'};
});
for(const field of ['book','slug','number'])assert(new Set(EXPANDED_BOOKS.map(item=>item[field])).size===EXPANDED_BOOKS.length,'duplicate expanded-book '+field+'.');
assert(EXPANDED_BOOKS.every((book,index)=>index===0||book.number>EXPANDED_BOOKS[index-1].number),'expanded_books must follow canonical order.');

export const HTML_REVIEW_BOOKS=data.html_review_books;
assert(Array.isArray(HTML_REVIEW_BOOKS)&&new Set(HTML_REVIEW_BOOKS).size===HTML_REVIEW_BOOKS.length&&
  HTML_REVIEW_BOOKS.every(book=>nonempty(book)&&!EXPANDED_BOOKS.some(config=>config.book===book)),
  'html_review_books must list distinct books outside the illustrated edition.');

// An omitted selection means a complete book. Explicit selections describe only
// the working HTML studies; the canonical KJV and illustrated edition stay whole.
const reviewChapters=data.html_review_chapters??{};
assert(reviewChapters!==null&&typeof reviewChapters==='object'&&!Array.isArray(reviewChapters),
  'html_review_chapters must be an object keyed by HTML review book.');
for(const [book,chapters] of Object.entries(reviewChapters)){
  assert(HTML_REVIEW_BOOKS.includes(book),'chapter selection has no HTML review book: '+book+'.');
  assert(Array.isArray(chapters)&&chapters.length>0&&chapters.every((chapter,index)=>
    Number.isInteger(chapter)&&chapter>=1&&(index===0||chapter>chapters[index-1])),
    'HTML review chapters must be positive, distinct and ordered: '+book+'.');
}
export function getHTMLReviewChapters(book,canonicalCount){
  assert(HTML_REVIEW_BOOKS.includes(book),'unknown HTML review book: '+book+'.');
  assert(Number.isInteger(canonicalCount)&&canonicalCount>0,'invalid canonical chapter count for '+book+'.');
  const chapters=reviewChapters[book]??Array.from({length:canonicalCount},(_,index)=>index+1);
  assert(chapters.every(chapter=>chapter<=canonicalCount),'HTML review chapter exceeds the canonical book: '+book+'.');
  return [...chapters];
}

export const ARTWORK_REVIEWS=data.artwork_reviews.map(review=>{
  assert(localPath(review.file)&&Number.isInteger(review.count)&&review.count>0&&nonempty(review.label),'invalid artwork review.');
  return {...review};
});
assert(new Set(ARTWORK_REVIEWS.map(review=>review.file)).size===ARTWORK_REVIEWS.length,'duplicate artwork review files.');
export const SUPPLEMENTAL_VOLUMES=data.supplemental_volumes.map(volume=>{
  assert(nonempty(volume.label),'supplemental volume lacks a label.');
  for(const field of ['html','pdf'])assert(localPath(volume[field])&&path.basename(volume[field])===volume[field]&&volume[field].endsWith('.'+field),'invalid supplemental '+field+'.');
  return {...volume};
});
export const REQUIRED_HTML=['index.html',...EXPANDED_BOOKS.map(book=>book.html),...SUPPLEMENTAL_VOLUMES.map(volume=>volume.html),'README.html'];
export const REQUIRED_PDFS=['Bible-Study-Guide.pdf',...EXPANDED_BOOKS.map(book=>book.pdf),...SUPPLEMENTAL_VOLUMES.map(volume=>volume.pdf)];
for(const [label,names] of [['HTML',REQUIRED_HTML],['PDF',REQUIRED_PDFS]])assert(new Set(names).size===names.length,'duplicate '+label+' output filenames.');

export function getBookConfig(book){
  const config=EXPANDED_BOOKS.find(item=>item.book===book);
  if(!config)throw Error('No expansion configuration for '+book);
  return config;
}
export const chapterFilename=(config,chapter)=>String(chapter).padStart(config.chapter_digits,'0')+'.md';
