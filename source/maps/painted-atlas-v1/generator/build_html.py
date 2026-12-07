from pathlib import Path
import json, re, html

ROOT=Path(__file__).resolve().parent
OUT=ROOT.parent/'output'
sites=json.loads((OUT/'exodus-map-sites.json').read_text())
audit=json.loads((OUT/'exodus-map-verification.json').read_text())
raw=(OUT/'exodus-map-sample.svg').read_text()
svg=raw[raw.index('<svg'):]
svg=svg.replace('<svg ', '<svg id="atlas-map" role="img" aria-labelledby="map-title map-desc" ',1)
svg=svg.replace('xmlns:xlink=', 'preserveAspectRatio="xMidYMid meet" xmlns:xlink=',1)
pos=svg.index('>')+1
svg=svg[:pos]+'<title id="map-title">The World of Exodus: Egypt, Sinai and the southern Levant</title><desc id="map-desc">A regional geographic reference map with real terrain relief, eight sourced locations, miles and kilometres, and explicitly traditional or proposed Sinai identifications. No Exodus route is asserted.</desc>'+svg[pos:]
for s in sites:
    for prefix in ['site-','candidate-','site-label-','candidate-label-']:
        gid=prefix+s['id']
        svg=svg.replace(f'<g id="{gid}">',f'<g id="{gid}"><title>{html.escape(s["name"]+": "+s["detail"])}</title>')
rows=[]
for s in sites:
    rows.append('<tr><th scope="row">'+html.escape(s['name'])+'</th><td>'+f'{s["lat"]:.5f}° N<br>{s["lon"]:.5f}° E'+'</td><td>'+html.escape(s['detail'])+'</td><td><a href="'+html.escape(s['source'],quote=True)+'" target="_blank" rel="noopener noreferrer">Source ↗</a></td></tr>')

template='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; object-src 'none'">
<title>The World of Exodus | Bible Study Guide Maps</title>
<style>
:root{color-scheme:light;--ink:#392f27;--paper:#f1e6ce;--muted:#73624d;--line:#d4c3a5;--accent:#6b4b2c}
*{box-sizing:border-box}body{margin:0;background:#e5dccb;color:var(--ink);font:17px/1.6 Georgia,'Times New Roman',serif}
header,main,footer{width:min(1120px,94vw);margin:auto}header{padding:28px 0 18px}header p{margin:0}.eyebrow{font:700 11px/1.5 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
h1{font-size:clamp(28px,5vw,43px);line-height:1.15;margin:8px 0 12px;font-weight:normal}h2{font-size:25px;font-weight:normal;margin:0 0 12px}h3{font-size:18px;margin:0 0 6px}p{margin:0 0 14px}a{color:#60401d;text-underline-offset:3px}
.lead{max-width:850px;font-size:18px}.toolbar{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;padding:14px 16px;background:#fbf7ee;border:1px solid var(--line);font:14px/1.5 system-ui,sans-serif;border-radius:8px 8px 0 0}
.toolbar label{display:inline-flex;align-items:center;gap:7px;cursor:pointer}.toolbar input[type=checkbox]{accent-color:var(--accent);width:17px;height:17px}.toolbar input[type=range]{width:115px;accent-color:var(--accent)}button{font:inherit;background:#f1e6ce;border:1px solid #b9a486;border-radius:5px;padding:7px 11px;color:var(--ink);cursor:pointer}button:hover{background:#e5d2af}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #8c5a2a;outline-offset:3px}
.viewport{overflow:auto;border:1px solid var(--line);border-top:0;background:var(--paper);border-radius:0 0 8px 8px;max-height:88vh;overscroll-behavior:contain}.sheet{width:100%;min-width:100%;line-height:0}#atlas-map{display:block;width:100%;height:auto}.hide-grid [id^="grid-"]{display:none}.hide-sites [id^="site-"]{display:none}.hide-candidates [id^="candidate-"]{display:none}
.hint{font:13px/1.6 system-ui,sans-serif;color:var(--muted);margin:10px 2px 28px}.cards{display:grid;grid-template-columns:1fr 1fr;gap:16px}.card,details{background:#fbf7ee;border:1px solid var(--line);border-radius:8px;padding:23px;margin:0 0 20px}.card p:last-child,details p:last-child{margin-bottom:0}summary{font-size:21px;cursor:pointer}details[open] summary{margin-bottom:20px}.metric{font-size:35px;line-height:1.2;color:var(--accent);margin:8px 0}.small{font-size:14px;color:var(--muted)}.table-wrap{overflow:auto}table{border-collapse:collapse;width:100%;font:14px/1.5 system-ui,sans-serif;min-width:660px}th,td{padding:12px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}thead{background:#eee3cd}th{font-weight:600}td:nth-child(2){white-space:nowrap}ul{padding-left:23px}li{margin:0 0 9px}code{font-size:12px;overflow-wrap:anywhere}footer{font:13px/1.6 system-ui,sans-serif;padding:8px 0 32px;color:var(--muted)}
@media(max-width:700px){.cards{grid-template-columns:1fr}.card,details{padding:17px}.toolbar{gap:10px 16px}.lead{font-size:16px}.viewport{max-height:75vh}}
@media print{@page{size:auto;margin:8mm}body{background:white}header,.toolbar,.hint,.cards,details,footer{display:none}main{width:100%;margin:0}.viewport{border:0;border-radius:0;overflow:visible;max-height:none}.sheet{width:100%!important;min-width:0}#atlas-map{width:100%;height:auto;max-height:96vh} }
</style></head><body>
<header><p class="eyebrow">Bible Study Guide · Maps</p><h1>The World of Exodus</h1><p class="lead">A first map study: measured geography, warm terrain shading, and clear distinctions between a place’s location and its proposed biblical identification.</p></header>
<main>
<div class="toolbar" aria-label="Map controls">
<label><input id="grid-toggle" type="checkbox" checked> Coordinate grid</label>
<label><input id="site-toggle" type="checkbox" checked> Reference places</label>
<label><input id="candidate-toggle" type="checkbox" checked> Sinai proposals</label>
<label>Zoom <input id="zoom" type="range" min="100" max="300" value="100" step="25" aria-label="Map zoom"><output id="zoom-output">100%</output></label>
<button id="reset" type="button">Reset</button><button id="print" type="button">Print map</button><button id="save-svg" type="button">Save SVG</button>
</div>
<div class="viewport" id="viewport" tabindex="0" aria-label="Scrollable regional map"><div class="sheet" id="sheet">__SVG__</div></div>
<p class="hint">Zoom enlarges the entire map and its scale bars together. Scroll to explore. Hover over a place for a short note. The map and controls work offline; source links open the original websites when connected.</p>
<div class="cards">
<section class="card"><h2>Geography you can measure</h2><p class="metric">&lt; 0.14%</p><p>Calculated local projection scale distortion across this map. Coastlines, points and terrain share one coordinate system; the horizontal and vertical scale is the same.</p><p class="small">This describes the map projection, not the positional accuracy of every source or the certainty of a biblical identification. Use the graphic scale when viewing or printing at different sizes.</p></section>
<section class="card"><h2>Read the historical labels</h2><p>Solid dots mark archaeological or city reference points. The open circle marks modern Nuweiba. Open triangles mark the physical locations associated with traditional or proposed Sinai identifications.</p><p>Jebel Musa and the Jabal al-Lawz region are included for comparison. This map does not select an Exodus route or claim an exact crossing location.</p></section>
</div>
<details><summary>Accuracy, scale &amp; design notes</summary>
<h3>What is controlled</h3><ul><li>WGS84 coordinates are projected with Lambert conformal conic, using 27°N and 33°N as standard parallels and 33°E as the central meridian.</li><li>The visible projected map frame spans 880 × 840 kilometres. Every export preserves equal horizontal and vertical map units.</li><li>Both graphic scales are calibrated with WGS84 geodesic distances at 27°N. A second calculation independently checked the projection across a 1,601 × 1,601 point grid.</li><li>The 100 km scale measures 100,000.105 projected metres; the 100 mile scale measures 160,934.840 projected metres. Small differences from ground distance are expected from the projection.</li><li>As a cross-check, the imported Jerusalem and Jericho reference points are 22.624 km apart by WGS84 geodesic distance and 22.605 km apart on the projected map.</li><li>Mountain shading comes from sampled elevation data. Relief illumination is enhanced with a factor of 3 and slight smoothing for readability; this does not alter horizontal scale. Warm colors and fine paper grain create the atlas appearance without moving the terrain or geographic points.</li></ul>
<h3>What this regional sample does not resolve</h3><ul><li>Natural Earth provides generalized reference water outlines. Its “1:10m” product name means a 1:10 million map scale, not 10 metre surveying precision.</li><li>The terrain grid was requested at approximately 1 km spacing. Rendering it at 500 m spacing smooths the image; it does not create additional source detail.</li><li>The base is a modern geographic reference, not a reconstruction of any particular ancient year. Nile channels, delta shores, lagoons and Dead Sea water levels have changed.</li><li>Site markers are reference coordinates, not ancient settlement boundaries. Their visible symbols are enlarged so they can be read at this scale.</li><li>The Jabal al-Lawz marker represents the named mountain/region in the gazetteer. It is not an exact Jabal al-Maqla summit or wilderness camp coordinate.</li><li>No Exodus route, ancient territorial boundary, crossing endpoint or historical travel distance is invented for this sample.</li></ul>
<p class="small">Projection: <code>__PROJ__</code></p>
</details>
<details><summary>Places &amp; coordinate sources</summary><p>The extra decimal places preserve the imported source points. They do not imply that the historical identification is precise to that many digits.</p><div class="table-wrap"><table><thead><tr><th>Place</th><th>Latitude / longitude</th><th>Meaning of marker</th><th>Evidence</th></tr></thead><tbody>__ROWS__</tbody></table></div></details>
<details><summary>Sources &amp; attribution</summary>
<ul><li><strong>Terrain:</strong> <a href="https://www.gmrt.org/" target="_blank" rel="noopener noreferrer">Global Multi-Resolution Topography Synthesis (GMRT)</a>, <a href="https://www.gmrt.org/about/terms_of_use.php" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Elevation was reprojected, shaded and colored. Ryan, W. B. F., et al. (2009), <em>Global Multi-Resolution Topography synthesis data set</em>, G-cubed 10, Q03014; <a href="https://doi.org/10.1029/2008GC002332" target="_blank" rel="noopener noreferrer">doi:10.1029/2008GC002332</a>. Data DOI: <a href="https://doi.org/10.1594/IEDA.100001" target="_blank" rel="noopener noreferrer">10.1594/IEDA.100001</a>.</li>
<li><strong>Land, lakes and rivers:</strong> <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>, 1:10 million physical vectors, <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer">public domain</a>. Modern Suez and Ismailiya canal lines are omitted.</li>
<li><strong>Reference locations:</strong> UNESCO World Heritage Centre (Jerusalem, Tell es-Sultan, Memphis and Tel Beer Sheba); Getty Thesaurus of Geographic Names (Pi-Ramesses/Qantir); <a href="https://www.geonames.org/about.html" target="_blank" rel="noopener noreferrer">GeoNames, CC BY 4.0</a> (Nuweiba, Jebel Musa and Jabal al-Lawz). Individual records are linked above.</li>
<li><strong>Historical uncertainty:</strong> Michael A. Grisanti and Todd Bolen, <a href="https://www.biblegateway.com/learn/topics-themes/commentaries/exodus-route-from-egypt/" target="_blank" rel="noopener noreferrer">“What Route Did the Israelites Take in the Exodus From Egypt?”</a> The authors explain the uncertain locations and alternative reconstructions.</li>
<li><strong>Arabian Sinai proposal:</strong> <a href="https://ancientexodus.com/" target="_blank" rel="noopener noreferrer">Glen A. Fritz, Ancient Exodus</a>, consulted as a primary statement of that proposal, not as independent verification of it.</li>
<li><strong>Projection:</strong> <a href="https://proj.org/en/stable/operations/projections/lcc.html" target="_blank" rel="noopener noreferrer">PROJ Lambert conformal conic documentation</a> and <a href="https://www.usgs.gov/faqs/how-are-different-map-projections-used" target="_blank" rel="noopener noreferrer">USGS map projection guidance</a>.</li></ul>
<p>This original map uses the supplied image as a topical reference only. Its artwork, labels and route were not traced or reused. All source-data files and checksums are included in the companion source package.</p>
</details>
</main><footer>Prepared for Mark’s Bible Study Guide · 5 December 2026 · Regional style and accuracy sample.</footer>
<script>
const sheet=document.getElementById('sheet'),viewport=document.getElementById('viewport');
[['grid-toggle','hide-grid'],['site-toggle','hide-sites'],['candidate-toggle','hide-candidates']].forEach(([id,cls])=>{document.getElementById(id).addEventListener('change',e=>sheet.classList.toggle(cls,!e.target.checked));});
const zoom=document.getElementById('zoom'),out=document.getElementById('zoom-output');
function setZoom(){sheet.style.width=zoom.value+'%';out.value=zoom.value+'%';out.textContent=zoom.value+'%';}zoom.addEventListener('input',setZoom);
document.getElementById('reset').addEventListener('click',()=>{zoom.value=100;setZoom();['grid-toggle','site-toggle','candidate-toggle'].forEach(id=>document.getElementById(id).checked=true);sheet.classList.remove('hide-grid','hide-sites','hide-candidates');viewport.scrollTo(0,0);});
document.getElementById('print').addEventListener('click',()=>window.print());
document.getElementById('save-svg').addEventListener('click',()=>{const copy=document.getElementById('atlas-map').cloneNode(true);copy.removeAttribute('id');[['hide-grid','[id^="grid-"]'],['hide-sites','[id^="site-"]'],['hide-candidates','[id^="candidate-"]']].forEach(([cls,selector])=>{if(sheet.classList.contains(cls))copy.querySelectorAll(selector).forEach(el=>el.remove());});const xml=new XMLSerializer().serializeToString(copy);const blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='exodus-map.svg';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
</script></body></html>'''
text=template.replace('__SVG__',svg).replace('__PROJ__',html.escape(audit['projection'])).replace('__ROWS__',''.join(rows))
(OUT/'exodus-map-sample.html').write_text(text)
print('Built standalone HTML:',len(text.encode()),'bytes')
