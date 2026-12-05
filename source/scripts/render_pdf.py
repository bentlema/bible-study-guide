#!/usr/bin/env python3
"""Render the actual offline HTML to PDF using WeasyPrint.

Install source/requirements.txt. No internet is required during rendering.
The optional browser renderer is included separately in render_pdf.mjs.
"""
from pathlib import Path
import sys, logging
from weasyprint import HTML, CSS

ROOT = Path(__file__).resolve().parents[2]
logging.getLogger('weasyprint').setLevel(logging.ERROR)
name = sys.argv[1] if len(sys.argv)>1 else 'index.html'
target = sys.argv[2] if len(sys.argv)>2 else 'Bible-Study-Guide.pdf'
extra = CSS(string='''
@page {
 @bottom-left { content: "Bible Study Guide · KJV · Edition 1.3.0"; font-family: GuideSans; font-size: 7pt; color: #60707a; }
 @bottom-right { content: counter(page) " / " counter(pages); font-family: GuideSans; font-size: 7pt; color: #60707a; }
}
@page:first { @bottom-left {content: none;} @bottom-right {content: none;} }
''',base_url=str(ROOT))
doc=HTML(filename=str(ROOT/name),base_url=str(ROOT)).render(stylesheets=[extra])
doc.write_pdf(str(ROOT/target),pdf_tags=True)
print(f'Rendered {len(doc.pages)} pages: {ROOT/target}')
