// Reviewed manuscripts available in the working HTML reader before illustrated release.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

export function loadReviewMaterial(root, slug) {
  const data = path.join(root, 'source/data');
  const files = fs.readdirSync(data).sort();
  const records = new Map();
  const paintings = [];
  const diagrams = [];
  function ranges(prefix) {
    return files.filter(name => new RegExp('^' + prefix + '-' + slug + '-\\d+-\\d+\\.json$').test(name));
  }
  function read(file) {
    return JSON.parse(fs.readFileSync(path.join(data, file), 'utf8'));
  }
  function verify(asset, digest) {
    const actual = createHash('sha256').update(fs.readFileSync(path.join(root, asset))).digest('hex');
    if (actual !== digest) throw Error('Reviewed asset differs from its recorded hash: ' + asset);
  }
  for (const file of ranges('research')) {
    for (const source of read(file)) {
      if (records.has(source.id) || !source.title) throw Error('Invalid source record in ' + file);
      records.set(source.id, {title: source.title, href: 'source/data/' + file});
    }
  }
  for (const file of ranges('artwork-plan')) {
    for (const painting of read(file).artworks.filter(item => item.status === 'reviewed')) {
      const asset = painting.planned_reader_path || painting.eventual_reader_asset;
      verify(asset, painting.asset_sha256);
      paintings.push({...painting, asset});
    }
  }
  for (const file of ranges('visuals')) {
    for (const diagram of read(file).visuals.filter(item => item.status === 'reviewed')) {
      verify('assets/' + diagram.filename, diagram.sha256);
      diagrams.push(diagram);
    }
  }
  return {records, paintings, diagrams};
}

export function renderReviewNotes(html, records, sourceDir, escape) {
  // Manuscripts use paths relative to their book directory. The HTML lives at root.
  const rebased = html.replace(/href="((?:\.\.\/)+[^"]+)"/g, (_, href) =>
    'href="' + path.posix.normalize(path.posix.join(sourceDir, href)) + '"');
  return rebased.replace(/\[source:([\w-]+)\]/g, (_, id) => {
    const source = records.get(id);
    if (!source) throw Error('Unknown chapter source: ' + id);
    return '<a href="' + escape(source.href) + '" title="' + escape(id) + '">' + escape(source.title) + '</a>';
  });
}
