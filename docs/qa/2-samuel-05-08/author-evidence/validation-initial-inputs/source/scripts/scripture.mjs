// Node adapter for the offline reader's single authoritative reference parser.
// Read the current app.js each time so browser and build-time parsing cannot drift.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const appPath = fileURLToPath(new URL('../../assets/app.js', import.meta.url));

export function createResolver(D) {
  if (!D || !Array.isArray(D.books) || !D.verses) {
    throw new TypeError('createResolver requires the complete KJV_DATA object.');
  }
  const source = fs.readFileSync(appPath, 'utf8');
  const start = source.indexOf('const names=');
  const end = source.indexOf('function renderVerses', start);
  if (start < 0 || end <= start) {
    throw new Error('Could not locate the authoritative resolver in assets/app.js.');
  }
  const parserSource = source.slice(start, end);
  if (!parserSource.includes('function resolve(reference)')) {
    throw new Error('The offline reader resolver signature has changed.');
  }
  // This is trusted, bundled application source, not Scripture or user input.
  return new Function('D', parserSource + '\nreturn resolve;')(D);
}
