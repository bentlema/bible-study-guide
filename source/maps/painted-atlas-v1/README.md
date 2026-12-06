# Painted Atlas v1 — approved map reference

Mark approved the appearance of the Exodus map on **5 December 2026
(America/Boise)** and requested that future Bible maps match this style.
The next map list is pending his return. This package preserves the accepted
sample and the exact recipe; it does not begin a new map series.

Read the [style guide](../../../docs/maps/STYLE-GUIDE.md) and
[map handoff](../../../docs/handoffs/maps.md) before producing another map.

## Contents

| Path | Purpose |
|---|---|
| `output/exodus-map-sample.html` | Approved standalone offline map, with local zoom and layer controls and detailed source notes |
| `output/exodus-map-sample.png` | Approved 2640 × 3113 pixel visual reference |
| `output/exodus-map-sample.svg` | Approved vector linework and outlined lettering, with embedded terrain raster |
| `output/exodus-map-sites.json` | Eight source coordinates, labels and identification qualifications |
| `output/exodus-map-verification.json` | Original projection/scale/registration evidence |
| `generator/build_map.py` | Exact map generator used for the approved sample |
| `generator/build_html.py` | Exact HTML wrapper generator used for the approved sample |
| `generator/data/` | Complete public terrain and vector inputs, original notices and download receipts |
| `fonts/` | Exact reference font files, with their original license |
| `style-reference.json` | Structured record of the visual recipe; documentation, not a configuration file consumed by the reference scripts |
| `reference-manifest.json` | SHA-256 and byte sizes of the package's source, inputs, fonts and approved outputs |
| `requirements.txt` | Exact Python package versions used for the sample |

The sample scripts are intentionally preserved as their original bytes.
They are a reference implementation for this particular region. New map
subjects will need their own geographic extent, coordinates, sources and
appropriate projection; the scripts are not yet a general batch map engine.

## View the accepted sample

Open `output/exodus-map-sample.html` directly in a browser. The complete map,
typography, terrain and controls are embedded in the HTML. Source links need
internet only when followed. A browser server or Python environment is not
needed for reading. The SVG and PNG are also directly usable.

## Rebuild without overwriting the reference

The following optional commands are for a maintainer rebuilding the reference.
They create a disposable copy under the repository's ignored `tmp/` directory.
The approved outputs above remain the authoritative visual reference.

From the repository root:

```bash
python3 -m venv tmp/map-style-venv
tmp/map-style-venv/bin/python -m pip install -r source/maps/painted-atlas-v1/requirements.txt
mkdir -p tmp/painted-atlas-v1
cp -R source/maps/painted-atlas-v1/generator tmp/painted-atlas-v1/generator
tmp/map-style-venv/bin/python tmp/painted-atlas-v1/generator/build_map.py
tmp/map-style-venv/bin/python tmp/painted-atlas-v1/generator/build_html.py
```

Python 3.12 was used for the sample. Dependency installation can need a network
connection; the two build scripts make no network requests and all geographic
inputs are tracked here. Outputs appear in `tmp/painted-atlas-v1/output/`.
The reference renderer resolves Matplotlib's bundled DejaVu Serif family.
Exact copies of those fonts and their license are retained in `fonts/` for
future implementations. Check the font identity if using a different environment.

The random texture seed and SVG ID salt are fixed. SVG metadata contains a
creation date, so a fresh SVG/HTML build need not be byte-identical even when
the visual result matches. Font rasterization and library/platform changes
can also affect output. Use the approved PNG and reference hashes to identify
the original; do not promise identical file bytes on an untested environment.

## Geographic and historical meaning

This is a regional modern geographic reference, with sourced archaeological
and biblical place labels. It does not reconstruct a specific ancient year or
assert an Exodus route. It marks Nuweiba as a modern town reference, Jebel Musa
as traditional Sinai and Jabal al-Lawz as a proposed Sinai region. The latter
is not an exact Jabal al-Maqla summit or wilderness-camp coordinate.

The WGS84 Lambert conformal conic reference projection uses standard parallels
27°N and 33°N, central meridian 33°E and latitude of origin 30°N. The map frame
is 880 × 840 km, with equal horizontal and vertical map units. Its maximum
calculated local linear projection distortion is **0.1363721%**, independently
checked. That is a projection result, not source positional accuracy or
historical certainty. Future maps need their own scale calculations.

GMRT terrain was requested at approximately 1 km spacing; the returned grid
uses 0.0087890625° cells. Rendering at 500 m does not add source detail.
Relief lighting uses a vertical exaggeration factor of 3 and slight smoothing
for readability; horizontal coordinates remain unchanged. Water masks use
geographic polygons, not elevation below zero. Below-sea-level land is retained.
Natural Earth's `10m` means 1:10 million map scale, not ten-metre accuracy.

## Sources and attribution

**Terrain:** [Global Multi-Resolution Topography Synthesis (GMRT)](https://www.gmrt.org/),
[CC BY 4.0](https://www.gmrt.org/about/terms_of_use.php). Elevation was reprojected,
shaded and colored. Ryan, W. B. F., et al. (2009), *Global Multi-Resolution
Topography synthesis data set*, Geochemistry, Geophysics, Geosystems 10, Q03014,
[doi:10.1029/2008GC002332](https://doi.org/10.1029/2008GC002332).
Data DOI: [10.1594/IEDA.100001](https://doi.org/10.1594/IEDA.100001).
[Grid service documentation](https://www.gmrt.org/services/gridserverinfo.php).
The exact download request, retrieval timestamp, grid registration and SHA-256
are in `generator/data/gmrt-exodus-source.json`. An exact GMRT release version
is intentionally unasserted because public pages differed at retrieval.

**Land, lakes and rivers:** Made with [Natural Earth](https://www.naturalearthdata.com/),
[public domain](https://www.naturalearthdata.com/about/terms-of-use/).
Datasets: `ne_10m_land`, `ne_10m_lakes`, `ne_10m_rivers_lake_centerlines`.
The original extracted dataset files, README notices and version files are
included. The downloaded ZIP files are omitted to avoid duplication; their
URLs/hashes remain in `generator/data/naturalearth-downloads.json`, and all
extracted inputs required for an offline rebuild are tracked.

**Places:** UNESCO World Heritage Centre (Jerusalem, Tell es-Sultan, Memphis
and Tel Beer Sheba); Getty Thesaurus of Geographic Names (Pi-Ramesses/Qantir,
record 7033028); [GeoNames](https://www.geonames.org/about.html), CC BY 4.0
(Nuweiba 350893, Jebel Musa 351820, Jabal al-Lawz 104720).
Exact source URLs, imported coordinates and point meanings are in the site JSON
and HTML source table. Decimal precision preserves the imported reference point;
it is not a claim about the certainty of an ancient identification.

**Interpretive sources:** Michael A. Grisanti and Todd Bolen,
[“What Route Did the Israelites Take in the Exodus From Egypt?”](https://www.biblegateway.com/learn/topics-themes/commentaries/exodus-route-from-egypt/),
for itinerary uncertainty; [Glen A. Fritz, Ancient Exodus](https://ancientexodus.com/),
as a primary statement of the Arabian proposal, not independent verification.

**Cartography:** [PROJ LCC documentation](https://proj.org/en/stable/operations/projections/lcc.html)
and [USGS projection guidance](https://www.usgs.gov/faqs/how-are-different-map-projections-used).

**Fonts:** DejaVu Serif regular, italic, bold and bold italic, copied without
modification from the reference Matplotlib distribution; original
`fonts/LICENSE_DEJAVU` retained. Font files and all other inputs have hashes
in `reference-manifest.json`.

The user's attached example was a topical reference. Its image, route artwork
and labels were not traced or redistributed. No private research files,
uploaded reference image, credentials, installed environment or publication
ZIP is included in this package.

## Verification scope

The approved PNG was visually reviewed and its label collisions corrected.
The projection, data registration, equal aspect and scale calculations received
independent review. The original HTML was checked for embedded resources and
JavaScript syntax. No browser execution or mobile interaction test is claimed.
The repo-recording milestone preserves the approved outputs rather than
changing their appearance. See the map handoff for the exact publication and
verification scope of this addition.
