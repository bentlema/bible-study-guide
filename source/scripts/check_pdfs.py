#!/usr/bin/env python3
"""Inspect every configured PDF and prepare a bounded visual-review sample.

This verifies PDF structure, extracted text, fonts, destinations and page bounds.
It does not certify typography, semantic tagging, artwork or visual correctness.
Run after render_pdf.py --all, then inspect the generated sample PNGs separately.
"""
from __future__ import annotations

import argparse
import hashlib
from html.parser import HTMLParser
import importlib.metadata
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata
from urllib.parse import unquote, urlparse

import fitz
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[2]
LIMITATIONS = [
    "Machine checks do not establish visual correctness; inspect sample PNGs separately.",
    "Heading presence is an extracted-text check, not an independent full-content editorial audit.",
    "Physical text bounds can expose clipping but do not detect every overlap or hidden element.",
    "Embedded fonts and absence of replacement characters do not prove every painted glyph is correct.",
    "External source links are recorded but never fetched; accessibility tags are not certified.",
    "Selected samples do not constitute visual inspection of every page.",
]
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


def normalized(text: str) -> str:
    """Ignore wrapping, punctuation and Unicode ligature encoding in comparisons."""
    return "".join(c for c in unicodedata.normalize("NFKC", text).casefold() if c.isalnum())


class PrintedHeadings(HTMLParser):
    """Collect source headings outside the edition's explicitly hidden controls."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.current = None
        self.headings = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = set(attrs.get("class", "").split())
        hidden = tag in {"dialog", "script", "style"} or "screen-only" in classes or any(e[2] for e in self.stack)
        parent = self.stack[-1] if self.stack else None
        if tag in {"h1", "h2", "h3", "h4"} and not hidden:
            parent_classes = set(parent[1].get("class", "").split()) if parent else set()
            kind = "heading"
            if tag == "h2" and "chapter-study" in parent_classes:
                kind = "expanded_chapter"
            elif tag == "h2" and "atlas-sheet" in parent_classes:
                kind = "atlas_chart"
            elif tag == "h2" and "companion-chapter" in parent_classes:
                kind = "scripture_chapter"
            elif tag == "h1":
                kind = "major_heading"
            anchor = attrs.get("id", "")
            if not anchor and kind in {"expanded_chapter", "atlas_chart", "scripture_chapter"} and parent:
                anchor = parent[1].get("id", "")
            self.current = {"tag": tag, "id": anchor, "kind": kind, "parts": []}
        elif tag == "br" and self.current:
            self.current["parts"].append(" ")
        if tag not in VOID_TAGS:
            self.stack.append((tag, attrs, hidden))

    def handle_endtag(self, tag):
        if self.current and tag == self.current["tag"]:
            text = " ".join("".join(self.current.pop("parts")).split())
            if text:
                self.headings.append({**self.current, "text": text})
            self.current = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                self.stack = self.stack[:i]
                break

    def handle_data(self, data):
        if self.current:
            self.current["parts"].append(data)


def headings_from_html(path: Path) -> list[dict]:
    parser = PrintedHeadings()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser.headings


def load_inventory(root: Path) -> dict:
    result = subprocess.run(
        ["node", str(root / "source/scripts/release-inventory.mjs")],
        check=True, text=True, capture_output=True, cwd=root,
    )
    inventory = json.loads(result.stdout)
    if not inventory.get("volumes") or not inventory.get("required_pdfs"):
        raise ValueError("Shared release inventory has no required PDF volumes")
    return inventory


def add_issue(issues: dict, key: str, example) -> None:
    item = issues.setdefault(key, {"count": 0, "examples": []})
    item["count"] += 1
    if len(item["examples"]) < 30:
        item["examples"].append(example)


def check_relative_file(root: Path, target: str, page: int, errors: dict) -> None:
    filename = unquote(urlparse(target).path)
    if not filename:
        add_issue(errors, "empty_file_link", {"page": page, "file": target})
        return
    resolved = (root / filename).resolve()
    if not resolved.is_relative_to(root) or not resolved.is_file():
        add_issue(errors, "missing_relative_file_link", {"page": page, "file": target})


def choose_samples(page_count: int, heading_pages: list[dict], metrics: list[dict], limit: int) -> list[dict]:
    reasons: dict[int, set[str]] = {}

    def add(page, reason):
        if 1 <= page <= page_count:
            reasons.setdefault(page, set()).add(reason)

    add(1, "opening")
    add(2, "opening transition")
    add(page_count, "final page")
    special = [h for h in heading_pages if h["kind"] in {"expanded_chapter", "atlas_chart", "scripture_chapter"}]
    if special:
        for index in sorted({0, len(special) // 2, len(special) - 1}):
            row = special[index]
            add(row["page"], row["kind"] + ": " + row["text"])
        first = special[0]["page"]
        add(first + 1, "chapter or chart continuation")
    else:
        add((page_count + 1) // 2, "middle page")
    for key, reason in [("drawing_count", "dense vector/table geometry"), ("word_count", "dense text"), ("image_count", "image placement")]:
        if metrics:
            row = max(metrics, key=lambda item: item[key])
            add(row["page"], reason)
    for row in metrics:
        if row["bounds_candidates"]:
            add(row["page"], "text near or outside content margins")
            break
    if len(reasons) > limit:
        # Keep first/final and content landmarks before the diagnostic rankings.
        reasons = dict(list(reasons.items())[:limit])
    return [{"page": page, "reasons": sorted(why)} for page, why in sorted(reasons.items())]


def inspect_pdf(root: Path, volume: dict, samples_dir: Path | None, sample_limit: int) -> dict:
    pdf_path = root / volume["pdf"]
    html_path = root / volume["html"]
    report = {"pdf": volume["pdf"], "html": volume["html"], "label": volume["label"], "errors": {}, "warnings": {}}
    if not pdf_path.is_file():
        add_issue(report["errors"], "missing_pdf", volume["pdf"])
        report["machine_checks_passed"] = False
        return report
    report["bytes"] = pdf_path.stat().st_size
    report["sha256"] = hashlib.sha256(pdf_path.read_bytes()).hexdigest()
    if not html_path.is_file():
        add_issue(report["errors"], "missing_source_html", volume["html"])
        report["machine_checks_passed"] = False
        return report
    source_headings = headings_from_html(html_path)
    try:
        document = fitz.open(pdf_path)
        reader = PdfReader(str(pdf_path), strict=True)
        if document.is_encrypted or reader.is_encrypted:
            raise ValueError("Encrypted output cannot be inspected")
        if len(reader.pages) != len(document):
            add_issue(report["errors"], "parser_page_count_mismatch", [len(reader.pages), len(document)])
        report["pages"] = len(document)
        if not len(document):
            raise ValueError("PDF has no pages")
        catalog = reader.trailer["/Root"]
        report["tag_tree_present"] = "/StructTreeRoot" in catalog
        outlines = document.get_toc()
        destinations = document.resolve_names()
        outline_pages = {}
        for _, title, page_number in outlines:
            outline_pages.setdefault(normalized(title), page_number)
        report["outline_entries"] = len(outlines)
        report["named_destinations"] = len(destinations)
        page_text, metrics, font_records = [], [], {}
        link_counts = {"internal": 0, "external_web": 0, "relative_file": 0, "other": 0}
        for index, page in enumerate(document):
            number = index + 1
            width, height = page.rect.width, page.rect.height
            if abs(width - 612) > 0.1 or abs(height - 792) > 0.1:
                add_issue(report["errors"], "non_letter_page", {"page": number, "size_points": [width, height]})
            text = page.get_text("text", clip=fitz.INFINITE_RECT())
            page_text.append(normalized(text))
            body_text = re.sub(r"Bible Study Guide[^\n]*", "", text)
            if len(re.sub(r"[^A-Za-z]", "", body_text)) < 10:
                add_issue(report["errors"], "blank_or_near_blank_page", {"page": number, "text": text[:160]})
            if "\ufffd" in text or "\x00" in text:
                add_issue(report["errors"], "replacement_or_null_glyph", {"page": number})
            bounds_candidates = 0
            words = page.get_text("words", clip=fitz.INFINITE_RECT())
            for x0, y0, x1, y1, word, *_ in words:
                box = [round(x, 2) for x in (x0, y0, x1, y1)]
                if x0 < -1 or y0 < -1 or x1 > width + 1 or y1 > height + 1:
                    add_issue(report["errors"], "text_outside_page", {"page": number, "text": word[:70], "box": box})
                elif (x0 < 44 or x1 > width - 44 or y0 < 43) and y1 < 745:
                    bounds_candidates += 1
            if bounds_candidates:
                add_issue(report["warnings"], "content_margin_candidates", {"page": number, "words": bounds_candidates})
            for font in page.get_fonts(full=True):
                xref, extension, font_type, base_name = font[:4]
                if xref in font_records:
                    continue
                try:
                    embedded_bytes = len(document.extract_font(xref)[3]) if xref else 0
                except (ValueError, RuntimeError):
                    embedded_bytes = 0
                font_records[xref] = {"name": base_name, "type": font_type, "format": extension, "embedded_bytes": embedded_bytes}
                if not embedded_bytes:
                    add_issue(report["errors"], "unembedded_font", {"page": number, "name": base_name, "xref": xref})
            for link in page.get_links():
                kind = link.get("kind")
                if kind == fitz.LINK_GOTO or (kind == fitz.LINK_NAMED and "nameddest" in link):
                    link_counts["internal"] += 1
                    destination = link.get("page", -1)
                    if not 0 <= destination < len(document):
                        add_issue(report["errors"], "invalid_internal_link", {"page": number, "destination": destination})
                elif kind == fitz.LINK_URI:
                    uri = link.get("uri", "")
                    parsed = urlparse(uri)
                    if parsed.scheme in {"http", "https", "mailto"}:
                        link_counts["external_web"] += 1
                    elif parsed.scheme == "file":
                        add_issue(report["errors"], "absolute_file_link", {"page": number, "uri": uri})
                    elif not parsed.scheme and uri:
                        link_counts["relative_file"] += 1
                        check_relative_file(root, uri, number, report["errors"])
                    else:
                        link_counts["other"] += 1
                elif kind in {fitz.LINK_LAUNCH, fitz.LINK_GOTOR}:
                    target = unquote(link.get("file", ""))
                    if Path(target).is_absolute() or re.match(r"^[A-Za-z]:[\\/]", target):
                        add_issue(report["errors"], "absolute_file_link", {"page": number, "file": target})
                    elif not target:
                        add_issue(report["errors"], "empty_file_link", {"page": number})
                    else:
                        link_counts["relative_file"] += 1
                        check_relative_file(root, target, number, report["errors"])
                else:
                    link_counts["other"] += 1
            metrics.append({"page": number, "word_count": len(words), "drawing_count": len(page.get_drawings()), "image_count": len(page.get_image_info()), "bounds_candidates": bounds_candidates})
        # Join pages so a heading spanning two pages can still be recognized.
        all_text = "".join(page_text)
        heading_pages = []
        for heading in source_headings:
            needle = normalized(heading["text"])
            if needle not in all_text:
                add_issue(report["errors"], "missing_source_heading", {key: value for key, value in heading.items() if key != "tag"})
            elif heading["kind"] != "heading":
                # Prefer the real body anchor/bookmark, since a contents page may
                # repeat a chapter or chart title before the actual section.
                destination = destinations.get(heading["id"])
                selected_page = destination.get("page", -1) + 1 if destination else outline_pages.get(needle)
                if selected_page and 1 <= selected_page <= len(document):
                    heading_pages.append({**heading, "page": selected_page})
                else:
                    for index, text in enumerate(page_text):
                        if needle in text:
                            heading_pages.append({**heading, "page": index + 1})
                            break
                if heading["kind"] in {"expanded_chapter", "atlas_chart", "scripture_chapter"} and heading["id"] and not destination:
                    add_issue(report["errors"], "missing_body_destination", {"id": heading["id"], "text": heading["text"]})
        report["source_heading_count"] = len(source_headings)
        report["source_headings_found"] = len(source_headings) - report["errors"].get("missing_source_heading", {}).get("count", 0)
        report["expanded_chapter_headings"] = sum(h["kind"] == "expanded_chapter" for h in source_headings)
        report["atlas_chart_headings"] = sum(h["kind"] == "atlas_chart" for h in source_headings)
        report["scripture_chapter_headings"] = sum(h["kind"] == "scripture_chapter" for h in source_headings)
        report["fonts"] = list(font_records.values())
        report["links"] = link_counts
        report["samples"] = choose_samples(len(document), heading_pages, metrics, sample_limit)
        if samples_dir:
            volume_dir = samples_dir / pdf_path.stem
            volume_dir.mkdir(parents=True, exist_ok=True)
            for sample in report["samples"]:
                image_path = volume_dir / f"page-{sample['page']:04d}.png"
                document[sample["page"] - 1].get_pixmap(matrix=fitz.Matrix(1.2, 1.2), alpha=False).save(image_path)
                sample["png"] = str(image_path)
        document.close()
    except Exception as exc:
        add_issue(report["errors"], "pdf_inspection_error", str(exc))
    report["machine_checks_passed"] = not report["errors"]
    return report


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help="Release root containing HTML/PDF/source inventory")
    parser.add_argument("--only", action="append", default=[], metavar="PDF", help="Inspect selected configured PDF (repeatable)")
    parser.add_argument("--report", type=Path, help="JSON report path; default ROOT/tmp/pdf-qa/report.json")
    parser.add_argument("--samples", type=Path, help="Optionally render selected PNG pages under this directory")
    parser.add_argument("--sample-limit", type=int, default=12, help="Maximum representative pages per volume (default 12)")
    args = parser.parse_args(argv)
    root = args.root.resolve()
    if args.sample_limit < 3 or args.sample_limit > 30:
        parser.error("--sample-limit must be between 3 and 30")
    inventory = load_inventory(root)
    unknown = set(args.only) - set(inventory["required_pdfs"])
    if unknown:
        parser.error("PDF is not in the shared inventory: " + ", ".join(sorted(unknown)))
    volumes = [v for v in inventory["volumes"] if not args.only or v["pdf"] in args.only]
    report = {
        "schema_version": 1,
        "edition": inventory["edition"],
        "scope": "all configured PDFs" if not args.only else "selected configured PDFs",
        "environment": {name: importlib.metadata.version(name) for name in ["PyMuPDF", "pypdf"]},
        "limitations": LIMITATIONS,
        "visual_review": "pending; inspect selected PNGs separately",
        "volumes": [],
    }
    for volume in volumes:
        result = inspect_pdf(root, volume, args.samples.resolve() if args.samples else None, args.sample_limit)
        report["volumes"].append(result)
        print(f"{volume['pdf']}: {'PASS' if result['machine_checks_passed'] else 'FAIL'}; {result.get('pages', 0)} pages; {sum(i['count'] for i in result['errors'].values())} errors", flush=True)
    report["machine_checks_passed"] = all(v["machine_checks_passed"] for v in report["volumes"])
    output = (args.report or root / "tmp/pdf-qa/report.json").resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Report: {output}")
    return 0 if report["machine_checks_passed"] else 1


if __name__ == "__main__":
    sys.exit(main())
