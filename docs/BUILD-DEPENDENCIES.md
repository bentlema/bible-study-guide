# Reproducible build dependencies

The finished HTML/PDF edition needs no development installation. This document
describes the toolchain for rebuilding and verifying it from the tracked source.
Use the committed lockfiles; a routine rebuild does not resolve newer versions.

## Verified toolchain

The coordinator's 2026-12-04 installation used Debian 13, x86-64, Node.js
24.22.3, npm 11.19.1, Python 3.12.16, WeasyPrint 70.0, pydyf 0.13.0 and Pango
1.56.3. `.nvmrc` and `.python-version` record the tested language runtimes.
`source/package-lock.json` fixes the JavaScript dependency tree and package
integrities. `source/requirements.lock` fixes all 15 Python packages, with hashes
for their allowed distribution files; `requirements.txt` enables hash checking.
The direct Python pins are in `requirements.in`.

The full hashed Python install was tested in a newly cleared virtual environment,
followed by `pip check`. A clean `npm ci --ignore-scripts` installed the JavaScript
dependencies; Marked 17.0.5, Playwright 1.62.1 and Sharp 0.35.5 loaded successfully.
The build imports installed local packages and does not silently substitute the
host's Marked version. All seven HTML outputs reproduced the preceding source
checkpoint before documentation changes; all 18 source-validation probes passed.

Operating-system libraries affect font layout and are not installed by pip.
WeasyPrint 70.0 needs Pango and related font libraries. Its [versioned installation
instructions](https://doc.courtbouillon.org/weasyprint/v70.0/first_steps.html)
list the platform requirements. On Debian/Ubuntu the wheel-based installation
uses `libpango-1.0-0`, `libpangoft2-1.0-0` and `libharfbuzz-subset0` (with their
dependencies). On macOS install the native Pango libraries through Homebrew or
MacPorts before installing the pinned Python packages. Other operating systems
have not been tested in this coordinator checkpoint.

## Install and build

Run from the repository root using the recorded Node 24/Python 3.12 toolchain:

```bash
npm ci --prefix source --ignore-scripts
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --only-binary=:all: -r source/requirements.txt
python -m pip check
python -m weasyprint --info
npm run build --prefix source
node source/scripts/validate.mjs --source
node --test source/scripts/tests/validate-source.test.mjs
```

The normal build assembles the full guide, the three standalone books, the
Scripture companion, the atlas and the README. It consumes finished artwork,
diagrams and fonts. It does not regenerate or replace them. Intentional diagram
maintenance remains available through `npm run assets:diagrams --prefix source`;
the original generator now copies a host font/license only if the bundled file
is missing. Review any generated diagram differences before committing them.

## Browser installation for offline QA

The regular Playwright browser setup is:

```bash
cd source
npx --no-install playwright install chromium
cd ..
```

This environment returned HTTP 403 from the Playwright browser CDN. Its preexisting
Chromium launcher also lacked a browser binary. The coordinator therefore used a
separately pinned, optional Linux package with bundled browser bytes:

```bash
npm ci --prefix source/browser-fallback --ignore-scripts
node source/browser-fallback/executable.mjs
```

The second command prints the extracted executable path. Pass that observed path
as `CHROMIUM_PATH` to the offline checker. The fallback lockfile records
`@sparticuz/chromium` 158.0.0 and its dependency; no browser binary or installed
environment belongs in Git or a reading release. The upstream package documents
[Playwright usage](https://github.com/Sparticuz/chromium#usage-with-playwright).
This fallback is for Linux QA; macOS/Windows users should use their normal
Playwright browser installation. Record the actual browser version in QA results.

## Updating the locks deliberately

Use a separate temporary environment for the lock-generation tools. The Python
lock was generated with Python 3.12.16, pip 25.3 and pip-tools 7.5.2:

```bash
python3 -m venv /tmp/bible-lock-tools
/tmp/bible-lock-tools/bin/python -m pip install pip==25.3 pip-tools==7.5.2
/tmp/bible-lock-tools/bin/python -m piptools compile --generate-hashes \
  --strip-extras --output-file source/requirements.lock source/requirements.in
```

After an intentional package change, regenerate the relevant lock, test a fresh
installation, rebuild, and repeat the affected checks. Version pins establish
dependency reproducibility. They do not promise identical PDF bytes across
different operating systems, native font libraries or renderer versions. Keep
the actual runtime, rendered output hashes and visual-review scope with each
release checkpoint.
