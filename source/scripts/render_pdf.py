#!/usr/bin/env python3
"""Render configured local HTML with the locked WeasyPrint installation.

Use --all for every configured volume, or the existing HTML/PDF positional pair.
Network resources and missing local resources fail the build. Existing completed
PDFs are replaced only after a successful render. No artwork is regenerated.
"""
import argparse
import gc
import hashlib
import json
import logging
from pathlib import Path
import subprocess
import tempfile
from urllib.parse import quote, unquote, urlsplit, urlunsplit

from weasyprint import CSS, HTML
from weasyprint.text.fonts import FontConfiguration
from weasyprint.urls import URLFetcher

ROOT = Path(__file__).resolve().parents[2]


class ResourceErrors(logging.Handler):
    def __init__(self):
        super().__init__(logging.ERROR)
        self.messages = []

    def emit(self, record):
        self.messages.append(record.getMessage())


class LocalFetcher(URLFetcher):
    """Do not permit a document to acquire a network dependency while printing."""
    def __init__(self):
        super().__init__(allowed_protocols={'file', 'data'}, fail_on_errors=True)

    def fetch(self, url, headers=None):
        parts = urlsplit(url)
        if parts.scheme == 'file':
            filename = Path(unquote(parts.path)).resolve()
            if parts.netloc not in ('', 'localhost') or not filename.is_relative_to(ROOT) or not filename.is_file():
                raise ValueError(f'Missing or out-of-tree PDF resource: {url}')
        return super().fetch(url, headers)


def prepare_pdf_links(doc):
    """Keep printed text; remove only the unavailable browser lookup action.

    The #scripture reader is deliberately screen-only. Other internal targets
    must exist in print. Cross-file links must remain portable after unzipping.
    """
    anchors = {anchor for page in doc.pages for anchor in page.anchors}
    omitted, portable = 0, 0
    for page in doc.pages:
        links = []
        for kind, target, rectangle, box in page.links:
            if kind == 'internal' and target not in anchors:
                if target == 'scripture':
                    omitted += 1
                    continue
                raise ValueError(f'Missing printed PDF anchor: #{target}')
            if kind == 'external':
                parts = urlsplit(target)
                if parts.scheme == 'file':
                    filename = Path(unquote(parts.path)).resolve()
                    if parts.netloc not in ('', 'localhost') or not filename.is_relative_to(ROOT) or not filename.is_file():
                        raise ValueError(f'Missing or out-of-tree PDF link: {target}')
                    target = urlunsplit(('', '', quote(filename.relative_to(ROOT).as_posix()),
                                         parts.query, parts.fragment))
                    portable += 1
            links.append((kind, target, rectangle, box))
        page.links = links
    return {'omitted_screen_lookup_links': omitted, 'portable_file_links': portable}


def render_volume(volume, edition, output_dir):
    errors = ResourceErrors()
    logger = logging.getLogger('weasyprint')
    logger.addHandler(errors)
    # Unsupported screen-only CSS warnings are not resource errors.
    logger.setLevel(logging.ERROR)
    fonts = FontConfiguration()
    local_fetcher = LocalFetcher()
    extra = CSS(string=f'''
@page {{
 @bottom-left {{ content: "Bible Study Guide · KJV · Edition {edition}"; font-family: GuideSans; font-size: 7pt; color: #60707a; }}
 @bottom-right {{ content: counter(page) " / " counter(pages); font-family: GuideSans; font-size: 7pt; color: #60707a; }}
}}
@page:first {{ @bottom-left {{content: none;}} @bottom-right {{content: none;}} }}
''', base_url=ROOT.as_uri() + '/', url_fetcher=local_fetcher, font_config=fonts)
    target = output_dir / volume['pdf']
    print(f'Rendering {volume["html"]} -> {target.name}', flush=True)
    temporary = None
    try:
        doc = HTML(filename=str(ROOT / volume['html']),
                   base_url=ROOT.as_uri() + '/', url_fetcher=local_fetcher).render(
                       stylesheets=[extra], font_config=fonts)
        if errors.messages:
            raise RuntimeError('PDF resource/render errors:\n' + '\n'.join(sorted(set(errors.messages))))
        links = prepare_pdf_links(doc)
        print(f'Laid out {len(doc.pages)} pages; writing tagged PDF ({links})', flush=True)
        with tempfile.NamedTemporaryFile(dir=output_dir, suffix='.pdf', delete=False) as f:
            temporary = Path(f.name)
        doc.write_pdf(str(temporary), pdf_tags=True)
        if errors.messages:
            raise RuntimeError('PDF write errors:\n' + '\n'.join(sorted(set(errors.messages))))
        digest = hashlib.sha256(temporary.read_bytes()).hexdigest()
        pages, size = len(doc.pages), temporary.stat().st_size
        temporary.replace(target)
        temporary = None
        print(f'Rendered {pages} pages; {size:,} bytes; SHA-256 {digest}: {target.name}', flush=True)
        return {'html': volume['html'], 'pdf': target.name, 'pages': pages,
                'bytes': size, 'sha256': digest, **links}
    finally:
        logger.removeHandler(errors)
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', nargs='?')
    parser.add_argument('pdf', nargs='?')
    parser.add_argument('--all', action='store_true', help='Render the shared edition inventory')
    parser.add_argument('--output-dir', type=Path, default=ROOT)
    parser.add_argument('--report', type=Path, help='Write render counts/checksums as JSON')
    args = parser.parse_args()
    if args.all and (args.html or args.pdf):
        parser.error('--all cannot be combined with an HTML/PDF pair')
    if bool(args.html) != bool(args.pdf):
        parser.error('Supply both HTML and PDF, or neither')
    inventory = json.loads(subprocess.check_output(
        ['node', str(ROOT / 'source/scripts/release-inventory.mjs')], text=True))
    if args.all:
        volumes = inventory['volumes']
    else:
        requested = (args.html or 'index.html', args.pdf or 'Bible-Study-Guide.pdf')
        volumes = [v for v in inventory['volumes'] if (v['html'], v['pdf']) == requested]
        if not volumes:
            parser.error('HTML/PDF pair is not in the shared edition inventory')
    args.output_dir.mkdir(parents=True, exist_ok=True)
    results = []
    for volume in volumes:
        results.append(render_volume(volume, inventory['edition'], args.output_dir))
        gc.collect()
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps({'edition': inventory['edition'], 'renderer': 'WeasyPrint',
                                          'volumes': results}, indent=2) + '\n')


if __name__ == '__main__':
    main()
