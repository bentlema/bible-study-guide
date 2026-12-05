#!/usr/bin/env node
// Render the complete text of primary register passages from the supplied KJV.
// Cross-references are excluded. Overlapping primary passages are deduplicated.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {createResolver} from './scripture.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const context = {window: {}};
vm.createContext(context);
for (const name of ['kjv-data.js', 'guide-data.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', name), 'utf8'), context, {filename: name});
}
const D = context.window.KJV_DATA;
const G = context.window.GUIDE_DATA;
if (!D || D.books?.length !== 66 || !Array.isArray(G?.entries) || !G.entries.length) {
  throw new Error('Run the HTML build first to create complete Bible data and the passage register.');
}
const resolve = createResolver(D);
const selected = new Map();
const errors = [];
for (const entry of G.entries) {
  try {
    for (const r of resolve(entry.reference)) {
      selected.set(`${r.book} ${r.c}:${r.v}`, r);
    }
  } catch (err) {
    errors.push(`${entry.id || entry.book}: ${entry.reference}: ${err.message}`);
  }
}
if (errors.length) throw new Error('Invalid primary register references:\n' + errors.join('\n'));

const bookOrder = new Map(D.books.map((b, i) => [b, i]));
const verses = [...selected.values()].sort((a, b) =>
  bookOrder.get(a.book) - bookOrder.get(b.book) || a.c - b.c || a.v - b.v);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const textHTML = s => esc(s).replace(/\[([^\]]+)\]/g, '<em>$1</em>');
const grouped = [];
for (const book of D.books) {
  const rows = verses.filter(r => r.book === book);
  if (!rows.length) continue;
  const chapters = [];
  for (const row of rows) {
    let chapter = chapters.at(-1);
    if (!chapter || chapter.chapter !== row.c) {
      chapter = {chapter: row.c, verses: []};
      chapters.push(chapter);
    }
    chapter.verses.push({verse: row.v, text: row.text});
  }
  grouped.push({book, chapters});
}
const keys = verses.map(r => `${r.book} ${r.c}:${r.v}`);
const manifest = {
  title: 'KJV Prophecy Passages',
  edition: 'Bible Study Guide 1.3.0',
  source_sha256: D.source_sha256,
  primary_entry_count: G.entries.length,
  unique_verse_count: verses.length,
  books_with_selected_passages: grouped.length,
  scope: 'Full exact KJV text of primary register references only; overlaps deduplicated; cross-references excluded.',
  keys,
  books: grouped
};
const body = grouped.map(b => `<section class="companion-book" id="${slug(b.book)}"><h1>${esc(b.book)}</h1>${b.chapters.map(c =>
  `<section class="companion-chapter" id="${slug(b.book)}-${c.chapter}"><h2>${esc(b.book)} ${c.chapter}</h2>${c.verses.map(v =>
    `<p class="scripture-verse" id="${slug(b.book)}-${c.chapter}-${v.verse}"><sup>${v.verse}</sup> ${textHTML(v.text)}</p>`).join('\n')}</section>`).join('\n')}</section>`).join('\n');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>KJV Prophecy Passages — Bible Study Guide</title>
<link rel="stylesheet" href="assets/style.css">
<style>
main{margin:0 auto;max-width:980px;padding:48px 55px}.companion-intro{margin-bottom:44px}.companion-intro h1{font-size:42px}.companion-book{border-top:1px solid #bdccd3;padding-top:32px;margin-top:48px}.companion-book h1{font-size:37px}.companion-chapter h2{font-size:23px}.scripture-verse{margin:0 0 9px;line-height:1.8}.scripture-verse sup{font:10px GuideSans,Arial,sans-serif;color:#ad7b37;margin-right:6px}.companion-toc{columns:3;font:13px/1.9 GuideSans,Arial,sans-serif}.companion-toc a{display:block;break-inside:avoid}.companion-note{font:13px/1.7 GuideSans,Arial,sans-serif;color:#60707a}
@media(max-width:700px){main{padding:25px 20px}.companion-toc{columns:2}.companion-intro h1{font-size:33px}}
@media print{main{margin:0;padding:0;max-width:none}.companion-intro h1{font-size:29pt}.companion-book{border:0;padding:0;margin:0;break-before:page}.companion-book h1{font-size:25pt}.companion-chapter h2{font-size:15pt;margin:19pt 0 9pt;break-after:avoid}.scripture-verse{font-size:10.2pt;line-height:1.58;margin:0 0 6pt;orphans:2;widows:2}.scripture-verse sup{font-size:7pt}.companion-toc{font-size:8.5pt;line-height:1.8;columns:3}.companion-note{font-size:8.5pt}.companion-intro{margin:0}}
</style></head><body><main>
<header class="companion-intro"><p class="eyebrow">BIBLE STUDY GUIDE · SCRIPTURE COMPANION</p><h1>KJV Prophecy Passages</h1>
<p>The complete King James Version text of the primary passages indexed in the study guide, arranged in biblical order.</p>
<p><strong>${G.entries.length.toLocaleString('en-US')} primary register entries</strong> select <strong>${verses.length.toLocaleString('en-US')} unique verses</strong> in ${grouped.length} books. Overlapping ranges appear once. Cross-references are excluded from this companion.</p>
<p class="companion-note">The register includes direct predictions, covenant promises, Messianic passages, typology, and contextual connections. Inclusion here does not classify every printed verse as a prediction. This is the full text of the selected primary passages, not an exhaustive inventory of every prophecy in the Bible. Gaps in verse numbers indicate verses outside those selections.</p>
<p class="companion-note">Text: Mark's supplied KJV Pure Cambridge Edition. Brackets in the original file mark supplied words and are displayed as italics. Scripture wording is otherwise retained. Commentary and assessments are in the main guide.</p>
<p class="screen-only"><a href="index.html#prophecy-register">Return to the passage register</a> · <a href="KJV-Prophecy-Passages.pdf">Open the companion PDF</a></p>
<nav class="companion-toc" aria-label="Scripture companion contents">${grouped.map(b => `<a href="#${slug(b.book)}">${esc(b.book)}</a>`).join('')}</nav>
</header>${body}
<footer class="endnote">Bible Study Guide · KJV Scripture Companion · Edition 1.3.0</footer>
</main></body></html>`;
fs.writeFileSync(path.join(ROOT, 'KJV-Prophecy-Passages.html'), html);
fs.writeFileSync(path.join(ROOT, 'source/data/registered-verse-keys.json'), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({primary_entry_count: manifest.primary_entry_count, unique_verse_count: manifest.unique_verse_count, books: grouped.length, html: path.join(ROOT, 'KJV-Prophecy-Passages.html')}, null, 2));
