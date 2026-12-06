# Bible Study Guide Painted Atlas v1

**Style identifier:** `painted-atlas-v1`
**Reference map:** *The World of Exodus — Egypt, Sinai & the southern Levant*
**Approved:** 5 December 2026, by Mark, who requested that future Bible maps retain this sample's look.
**Production status:** Style and reference preserved. Await Mark's list of additional maps before selecting or generating the next maps.

Repository references:

- [Accepted offline sample](../../source/maps/painted-atlas-v1/output/exodus-map-sample.html)
- [Accepted image](../../source/maps/painted-atlas-v1/output/exodus-map-sample.png)
- [Map builder](../../source/maps/painted-atlas-v1/generator/build_map.py) and [HTML builder](../../source/maps/painted-atlas-v1/generator/build_html.py)
- [Source package README](../../source/maps/painted-atlas-v1/README.md), [documentary recipe](../../source/maps/painted-atlas-v1/style-reference.json), and [reference manifest](../../source/maps/painted-atlas-v1/reference-manifest.json)
- [Map handoff](../handoffs/maps.md)

Mark's acceptance establishes the sample's visual appearance as the default for future Bible maps. It does not select an Exodus route, settle a disputed site identification, or approve an unrequested map-production backlog.

## 1. Visual intent

A quiet, warm, painted atlas appearance: pale parchment, ochre and sand terrain, softly emphasized real relief, muted blue water, dark brown serif lettering, small precise site symbols, and generous space around the map. Use clear geographic hierarchy and readable labels. The map should belong beside the Bible Study Guide paintings while retaining measurable geography.

The reference uses deterministic cartography. Geographic shapes, terrain and coordinates come from data; color, shading and fine paper grain provide the artistic treatment. No image-generation prompt produced this map. The source scripts and accepted output files are the reproducible visual reference.

Preserve the accepted reference files. A later style revision should have its own identifier and reference output; ordinary new maps should continue using `painted-atlas-v1`.

## 2. What remains consistent, and what varies

| Keep consistent across the series | Adapt to the individual map |
| --- | --- |
| Parchment, ink, muted text and water palette | Geographic extent, orientation and page aspect ratio |
| Warm ochre relief treatment and restrained grain | Projection, standard parallels and central meridian |
| DejaVu Serif map lettering and its hierarchy | Site labels, their offsets, and label rotations |
| Open/filled symbol meanings, halos and leader-line treatment | Terrain and coastline dataset resolution suitable for the map |
| Quiet coordinate grid, map frame and scale-bar design | Grid interval and scale-bar distances |
| Clear title, subtitle, geographic/historical caption and source footer | Biblical period, passage coverage, routes and boundary evidence |
| Sources, provenance and explicit historical uncertainty | Additional symbols needed by a particular subject, explained in its key |
| Equal horizontal/vertical geographic scale and proportional exports | Terrain elevation normalization where the region extends beyond the sample's range |
| Offline reading with bundled/embedded required assets | Optional inset maps or illustrations when a requested map benefits from them |

The Exodus sample's projection, clipping bounds and `< 0.14%` distortion result are specific to that map. Copying them indiscriminately to maps of other regions would not preserve accuracy.

## 3. Palette

### Map colors

| Role | Exact value | Usage in the reference |
| --- | --- | --- |
| Paper | `#f1e6ce` | Page, label halos, open symbols and light scale-bar segments |
| Ink | `#392f27` | Main title, ordinary site labels and symbols, north arrow, scale bars |
| Muted text | `#73624d` | Subtitle, credits, grid labels and secondary text |
| Lake fill | `#93b3b8` | Lake polygons |
| Map frame | `#a88b60` | One-point border |
| Coast outline | `#61736c` | 0.60 pt, opacity 0.85 |
| Lake outline | `#607e7b` | 0.60 pt |
| Rivers | `#5e8990` | Opacity 0.95 |
| Sea/gulf lettering | `#35545d` | Italic serif |
| River/lake lettering | `#3e626a` | Italic serif |
| Water-label leader lines | `#577b80` | 0.50 pt |
| Region lettering | `#806848` | Spaced capitals |
| Nile Delta label | `#526d50` | Muted green italic; optional local feature accent |
| Proposed/traditional identification | `#925b35` | Open triangle, its label and leader |
| Coordinate grid | `#4c615c` | 0.40 pt, opacity 0.18 |

### Terrain ramp

The sample constructs a Matplotlib `LinearSegmentedColormap` with the following stops, using its default 256-level lookup table:

| Normalized position | Color |
| ---: | --- |
| 0.00 | `#d6cba9` |
| 0.12 | `#e7d7b3` |
| 0.32 | `#d8bd90` |
| 0.55 | `#c29e77` |
| 0.80 | `#ae8b73` |
| 1.00 | `#d3c0a9` |

For the reference, normalization is `clip((elevation_m + 400) / 3400, 0, 1)`, giving a nominal -400 to 3000 m range. A map with materially different elevation coverage may need a different normalization; retain the palette and record that map's range. Colors here are an artistic terrain treatment, not a declared elevation classification or reconstructed ancient vegetation cover.

### Sea wash

The sea uses a gentle depth-based blend. In exact 0–1 RGB units:

- Shallow: `[0.70, 0.80, 0.80]`.
- Deep: `[0.49, 0.65, 0.69]`.
- Blend factor: `clip(-elevation_m / 2500, 0, 1)`.
- Result: `shallow * (1 - factor) + deep * factor`.

Water/land geometry is supplied by polygons. Do not classify every negative elevation as ocean: this region contains below-sea-level land.

## 4. Terrain rendering and texture

Apply the following in this order to reproduce the reference:

1. Inverse-project the center of each destination pixel to geographic WGS84 coordinates.
2. Bilinearly sample the source elevation grid (`map_coordinates`, `order=1`, `mode='nearest'`). The sample's destination grid spacing is 500 m.
3. Smooth elevation for illumination with a Gaussian sigma of `0.60` destination pixels.
4. Compute hillshade with `LightSource(azdeg=315, altdeg=42)`, `vert_exag=3.0`, and matching x/y ground spacing.
5. Obtain terrain RGB from the ochre elevation ramp using the unsmoothed sampled elevations.
6. Multiply terrain RGB by `0.68 + 0.43 * hillshade`.
7. Composite terrain and sea wash using the polygon land mask.
8. Add neutral paper grain: `numpy.random.default_rng(37)`, standard-normal noise of output-grid size, Gaussian sigma `0.6`, normalized by `max(std, 0.001)`, then multiplied by `0.0045` and added equally to all RGB channels.
9. Clip RGB to `[0, 1]` and render with `origin='upper'` and `interpolation='lanczos'`.

The seed makes the grain repeatable for the same grid and implementation. It is decorative color variation, not invented terrain. The vertical exaggeration is an illumination parameter; describe the relief as enhanced for readability. It does not alter horizontal geographic scale.

The sample terrain was requested at approximately 1 km source spacing. Rendering at 500 m spacing does not create additional source detail.

## 5. Typography, labels and symbols

### Map lettering

Use **DejaVu Serif**, default 11 pt, with SVG text converted to paths (`svg.fonttype='path'`) so the finished map does not depend on installed fonts. The underlying source remains editable. The sample uses `svg.hashsalt='BibleMaps-Exodus-v1'` to stabilize generated SVG identifiers.

| Element | Reference setting |
| --- | --- |
| Series eyebrow | 9 pt, muted, spaced capitals |
| Main title | 34 pt, regular weight, ink |
| Subtitle | 14 pt italic, muted |
| Large geographic regions | 12–20 pt, regular weight, spaced capitals, region color |
| Secondary region text | 10–12 pt |
| Large seas | 17–18 pt italic, spaced capitals |
| Ordinary water labels | 9–13 pt italic; rotation follows the feature when helpful |
| Archaeological/city/modern site labels | 10.5 pt |
| Proposed/traditional identification labels | 10 pt, brown accent |
| Grid labels | 8 pt, muted |
| Scale-bar labels | 8.5 pt, ink |
| Key heading | 9 pt bold, muted |
| Key entries | 8.4 pt, ink |
| Geographic/passage caption | 10 pt bold, ink |
| Historical/base notes | 9.1 pt, muted |
| Technical and attribution footer | 8.2–8.4 pt, muted |

Map labels use line spacing `1.3`. General geographic lettering has a paper halo of 2.5 pt at opacity 0.65. Site labels have a stronger paper halo of 3.2 pt at opacity 0.95.

Keep markers at their coordinates. Place text using an offset measured in points, with a thin plain leader where needed: 0.65 pt, same color as the label, `shrinkA=2`, `shrinkB=4`. Resolve collisions by adjusting labels, not moving the physical location. The sample's final Jebel Musa label is centered 27 pt below the marker, avoiding the Gulf of Suez lettering.

### Symbol meanings

| Meaning | Reference symbol |
| --- | --- |
| Archaeological or city reference | Filled ink circle, 4.8 pt marker, 1.25 pt edge |
| Modern reference place | Paper-filled/open ink circle, 4.8 pt marker, 1.25 pt edge |
| Physical location associated with a traditional/proposed Sinai identification | Paper-filled/open brown triangle, 7 pt marker, 1.25 pt edge |

The triangles describe uncertainty in the **biblical identification**, not uncertainty about the existence of the physical mountain. The reference key uses 6 pt symbols and 1.1 pt edges for readability. New subjects can add symbols, but the key must explain them and should retain these meanings where applicable.

### Layer order

Terrain/sea raster → quiet grid → coastline → lake polygons → rivers → water-label leaders → geographic labels → north arrow → site symbols → site labels → scale bars. Keep labels legible and important geographic features visible.

## 6. Page composition

The reference sheet is 12 × 14.15 inches. Its map frame uses normalized figure coordinates:

```text
left = 0.055
bottom = 0.160
width = 0.89
height = width * 12 / 14.15 * 840 / 880
```

The height is derived from the projected geographic aspect ratio; it is not an independent stretch. Always retain equal map-unit aspect.

Text is left-aligned with the map at `x=0.055`. Reference vertical positions are `0.962` (series eyebrow), `0.922` (title), `0.895` (subtitle), `0.129` (caption), `0.108` and `0.090` (base/interpretation notes), and `0.067`, `0.049`, `0.032` (technical/attribution footer).

Keep the title and source notes outside the map frame. Put the key, north arrow and scales in quiet geographic areas. The north arrow must follow true north at its displayed location; map-grid vertical is not universally true north. The reference arrow uses a 1.3 pt line, `-|>` head, mutation scale 18 and 13 pt “N”.

Use the two-segment alternating ink/paper graphic scale style with a 0.8 pt outline. Include both kilometres and miles, with 8.5 pt labels. Choose useful distances for each map and compute their projected length from ground distance. Do not print a numeric `1:N` ratio unless its intended physical print size is specified.

## 7. Geography and historical evidence

Every map should keep four distinct records: physical coordinates; the name used on the map; the evidence for the biblical identification; and the source/period of any route or boundary.

- Retain WGS84 geographic source coordinates and use one suitable projected coordinate system for the mapped layers.
- Choose the projection for the new region. Record its parameters, visible projected extent and calculated distortion over that actual extent.
- Keep terrain, coastlines, rivers, lakes and markers aligned in the same projection.
- Preserve equal x/y ground units and proportional resizing in PNG, SVG, HTML and print outputs.
- State the source resolution and intended overview/detail level. Do not equate a product's map-scale name with metre accuracy.
- Explain whether the base represents modern reference geography or a researched ancient reconstruction.
- Mark traditional, proposed, approximate or disputed identifications in the visible map, with supporting notes.
- Give routes and political/tribal boundaries a period and source. A map can depict a named proposal without presenting it as a surveyed biblical itinerary.
- Preserve each source's identity, retrieval record, relevant reuse terms and checksum where practical. Cite coordinate sources individually.
- Extra coordinate digits preserve imported reference points; they do not establish corresponding historical certainty.

### Exodus reference settings and results

```text
+proj=lcc +lat_0=30 +lon_0=33 +lat_1=27 +lat_2=33
+datum=WGS84 +units=m +no_defs

x extent: -440000 to 440000 m
y extent: -420000 to 420000 m
map frame: 880 by 840 km
terrain render grid: 1760 by 1680 samples, 500 m spacing
geographic clipping box: west 27, east 39, south 25, north 35 degrees
```

The actual viewport reaches approximately 28.2556–37.7444°E and 26.1315–33.7901°N. Its local scale factors range from 0.9986362791 to 1.0008938481; maximum absolute local linear distortion is 0.1363721%. This result belongs to the Exodus frame.

The graphic scales were calibrated at 27°N with WGS84 geodesic endpoints: 100 km occupies 100,000.105470 projected metres; 100 miles occupies 160,934.839844 projected metres. An independent 1601 × 1601 grid agreed with the builder's 301 × 301 distortion sample.

The GMRT source grid uses ESRI ASCII cell-corner registration; sample centers require the half-cell offset. Rows run north to south. Keep this explicit when adapting to another raster format.

## 8. Data and sources used for the reference

| Component | Source / treatment |
| --- | --- |
| Elevation | GMRT geographic ESRI ASCII grid, approximately 1 km requested spacing; returned 0.0087890625° cells; reprojected, colored and shaded |
| Land, lakes, rivers | Natural Earth `ne_10m_land`, `ne_10m_lakes`, `ne_10m_rivers_lake_centerlines`; 1:10 million physical vectors |
| River selection | Nile, Jordan, Rosetta Branch and Damietta Branch; modern Suez and Ismailiya canal lines omitted |
| Jerusalem, Jericho/Tell es-Sultan, Memphis and Tel Beer Sheba | UNESCO World Heritage Centre reference coordinates |
| Pi-Ramesses/Qantir | Getty TGN record 7033028 |
| Nuweiba, Jebel Musa, Jabal al-Lawz | GeoNames records 350893, 351820 and 104720 |
| Route uncertainty | Michael A. Grisanti and Todd Bolen's discussion of Exodus route alternatives |
| Arabian Sinai proposal | Glen A. Fritz's own research website, used as a statement of the proposal |

Credit GMRT and GeoNames under their CC BY 4.0 terms. Natural Earth data are public domain. Retain the precise attribution and source links from the sample README and HTML, including GMRT publication DOI `10.1029/2008GC002332` and data DOI `10.1594/IEDA.100001`.

Reference source links:

- https://www.gmrt.org/about/terms_of_use.php
- https://www.gmrt.org/services/gridserverinfo.php
- https://www.naturalearthdata.com/about/terms-of-use/
- https://www.geonames.org/about.html
- https://www.biblegateway.com/learn/topics-themes/commentaries/exodus-route-from-egypt/
- https://ancientexodus.com/
- https://proj.org/en/stable/operations/projections/lcc.html

## 9. Output and offline reader

The accepted sample exports a 220 dpi PNG (2640 × 3113 pixels), an SVG with outlined lettering and embedded terrain, and a single-file HTML reader embedding that SVG. Keep reusable source, site records, provenance and verification beside the finished assets.

The HTML reader uses parchment tones around the map, Georgia/Times New Roman serif body text and system sans-serif controls. Its additional UI colors are: outer background `#e5dccb`; panels `#fbf7ee`; border `#d4c3a5`; accent `#6b4b2c`; links `#60401d`; button border `#b9a486`; button hover `#e5d2af`; focus outline `#8c5a2a`; table header `#eee3cd`.

Reference controls are coordinate grid, reference places and Sinai proposal visibility; zoom 100–300% in 25% steps; reset; print; and SVG download. New maps may rename topic-specific layers. Zoom the full SVG, including scale bars. The map remains visible with scripting disabled. Give it a meaningful title/description and provide readable source/coordinate notes outside the graphic.

The HTML contains no external resources required for display. Source links are ordinary links opened only on request. Its content security policy disables network connections (`connect-src 'none'`). Print styling hides controls and source panels and preserves the map's aspect ratio. Do not make the reader require a local server, live tile service, CDN, remote font or network fetch.

## 10. Reproduction and portability notes

The retained scripts use `generator/data/` beside `generator/build_map.py` and `output/` one directory above `generator/`. Their title, eight sites, extent, clipping box, selected rivers, graticule locations, dated captions and HTML wording are Exodus-specific. They provide a recorded recipe, not a finished generic map generator. The documentary `style-reference.json` is not an input read by these original scripts. Adapt map-specific values together when creating another map, preserving the accepted reference and original builders.

Dependencies recorded for the reference are numpy 2.3.5, scipy 1.17.0, matplotlib 3.10.8, Pillow 13.0.0, pyproj 3.8.0 and pyshp 3.1.11. Once dependencies and source files are present, the map and HTML builders make no network requests. The map's font is converted to paths in SVG, but a rebuild still needs the expected DejaVu Serif font available to Matplotlib. Reference font files and their license are retained in the source package's `fonts/` directory; the unchanged builder resolves `DejaVu Serif` through Matplotlib's font manager rather than explicitly loading that directory.

Stable grain and SVG hash salt do not by themselves guarantee byte-identical builds across environments. Font versions, rendering libraries and automatic SVG metadata dates can change bytes. Treat the accepted output files and their checksums as the reference; compare appearance and geographic checks when adapting or rebuilding.

Accepted output fingerprints:

| File | SHA-256 |
| --- | --- |
| `exodus-map-sample.png` | `5138b86c9fbf8b1efd2d647d83d8645b17dd09acc4c4434171cc25fee3e8696a` |
| `exodus-map-sample.svg` | `a174347e90b12757f4ec3e17182196c5d316405d98667fd0cf968924ad186cee` |
| `exodus-map-sample.html` | `98d26ed1740f1c21eab6ef2ac2d380fccedeb831c562c15a5117941be4254aca` |

No browser execution test was claimed for the accepted sample. Its PNG was visually inspected, geographic alignment and scale computations were independently reviewed, label collisions were corrected, SVG XML and HTML resource references were checked, and local JavaScript syntax was checked. Keep verification proportional to each new map's actual changes.

## 11. Checklist for the next requested map

1. Read Mark's requested map subject, passages, period and desired coverage; use `painted-atlas-v1` as the style default.
2. Choose appropriate geographic data and a regional projection; record the sources and actual map footprint.
3. Build a sourced place/route/boundary record with explicit identification confidence and historical period.
4. Apply the recorded palette, serif hierarchy, real relief treatment, grain, symbols and label rules.
5. Calculate graphic scales and projection distortion for this new map; retain equal aspect through every export.
6. Inspect labels, key, north arrow, geographic alignment, source attribution and historical qualifications at the intended reading size.
7. Export bundled offline assets and update the map's provenance, source records and project handoff.

The next content action is to receive Mark's map list. Preserve the style and reference now; do not infer additional subjects or a production schedule from this request.
