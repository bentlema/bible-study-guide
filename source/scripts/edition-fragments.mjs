// Range fragments belong to an expanded book only after coordinator integration.
// Preserve broad survey segments and the historical registered-book inputs.
export function selectEditionFragments(filenames, kind, canonicalSlugs, expandedSlugs) {
  if (!['prophecy', 'research'].includes(kind)) throw new TypeError('Unknown fragment kind: '+kind);
  const canonical = new Set(canonicalSlugs);
  const expanded = new Set(expandedSlugs);
  const candidate = new RegExp('^'+kind+'-.*\\.json$');
  const range = new RegExp('^'+kind+'-([a-z0-9-]+)-(\\d+)-(\\d+)\\.json$');
  return filenames.filter(filename => {
    if (!candidate.test(filename) || filename === 'prophecy-register.json') return false;
    const match = filename.match(range);
    return !match || !canonical.has(match[1]) || expanded.has(match[1]);
  });
}
