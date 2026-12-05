#!/usr/bin/env node
// Machine-readable release contract. Python render/package tools consume this
// CLI rather than maintaining a second interpretation of edition-config.json.
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {
  EDITION, EDITION_DATE, KJV_SHA256, EXPANDED_BOOKS, SUPPLEMENTAL_VOLUMES,
  REQUIRED_HTML, REQUIRED_PDFS,
} from './edition-config.mjs';

export const releaseInventory = {
  edition: EDITION,
  date: EDITION_DATE,
  kjv_sha256: KJV_SHA256,
  volumes: [
    {label: 'Bible Study Guide', html: 'index.html', pdf: 'Bible-Study-Guide.pdf'},
    ...EXPANDED_BOOKS.map(book => ({label: `${book.book} study`, html: book.html, pdf: book.pdf})),
    ...SUPPLEMENTAL_VOLUMES.map(({label, html, pdf}) => ({label, html, pdf})),
  ],
  required_html: REQUIRED_HTML,
  required_pdfs: REQUIRED_PDFS,
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(releaseInventory, null, 2) + '\n');
}
