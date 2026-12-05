"""Failure probes for the PDF release inspection boundary."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

import fitz


SCRIPT = Path(__file__).resolve().parents[1] / "check_pdfs.py"
SPEC = importlib.util.spec_from_file_location("check_pdfs", SCRIPT)
qa = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(qa)
FONT = Path(__file__).resolve().parents[3] / "assets/fonts/DejaVuSans.ttf"


class PdfReleaseInspectionTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.volume = {"label": "Fixture", "html": "Fixture.html", "pdf": "Fixture.pdf"}
        (self.root / "Fixture.html").write_text(
            '<h1>Fixture Study</h1><article class="chapter-study"><h2>Chapter One: A Promise</h2></article>'
            '<div class="screen-only"><h2>Hidden controls</h2></div><dialog><h2>Hidden dialog</h2></dialog>'
        )

    def tearDown(self):
        self.temp.cleanup()

    def make_pdf(self, *, width=612, height=792, embedded=True, heading=True, blank=False, overflow=False, link=None):
        document = fitz.open()
        page = document.new_page(width=width, height=height)
        fontname = "F1" if embedded else "helv"
        if embedded:
            page.insert_font(fontname=fontname, fontfile=str(FONT))
        if not blank:
            page.insert_text((48, 72), "Fixture Study", fontsize=18, fontname=fontname)
            if heading:
                page.insert_text((48, 115), "Chapter One: A Promise", fontsize=14, fontname=fontname)
            page.insert_text((48, 160), "This is the meaningful text of the fixture document.", fontname=fontname)
        if overflow:
            page.insert_text((600, 220), "Clipped text beyond the page", fontname=fontname)
        if link:
            page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(48, 150, 300, 170), "uri": link})
        document.save(self.root / "Fixture.pdf")
        document.close()

    def inspect(self):
        return qa.inspect_pdf(self.root, self.volume, None, 12)

    def test_valid_embedded_letter_pdf_and_printed_headings(self):
        self.make_pdf(link="https://example.org/source")
        result = self.inspect()
        self.assertTrue(result["machine_checks_passed"], result)
        self.assertEqual(result["source_heading_count"], 2)
        self.assertEqual(result["expanded_chapter_headings"], 1)
        self.assertEqual(result["links"]["external_web"], 1)
        self.assertGreater(result["fonts"][0]["embedded_bytes"], 0)

    def test_missing_or_corrupt_pdf_fails(self):
        self.assertIn("missing_pdf", self.inspect()["errors"])
        (self.root / "Fixture.pdf").write_bytes(b"%PDF-1.7\ntruncated")
        self.assertIn("pdf_inspection_error", self.inspect()["errors"])

    def test_wrong_paper_size_fails(self):
        self.make_pdf(width=595, height=842)
        self.assertIn("non_letter_page", self.inspect()["errors"])

    def test_unembedded_font_fails(self):
        self.make_pdf(embedded=False)
        self.assertIn("unembedded_font", self.inspect()["errors"])

    def test_missing_chapter_and_blank_page_fail(self):
        self.make_pdf(heading=False)
        self.assertIn("missing_source_heading", self.inspect()["errors"])
        self.make_pdf(blank=True)
        self.assertIn("blank_or_near_blank_page", self.inspect()["errors"])

    def test_contents_title_cannot_substitute_for_missing_chapter_destination(self):
        (self.root / "Fixture.html").write_text(
            '<h1>Fixture Study</h1><article class="chapter-study">'
            '<h2 id="chapter-one">Chapter One: A Promise</h2></article>'
        )
        self.make_pdf()
        result = self.inspect()
        self.assertEqual(result["source_headings_found"], 2)
        self.assertIn("missing_body_destination", result["errors"])

    def test_clipped_text_fails(self):
        self.make_pdf(overflow=True)
        self.assertIn("text_outside_page", self.inspect()["errors"])

    def test_absolute_build_path_link_fails(self):
        self.make_pdf(link="file:///temporary/build/Genesis-Study.html")
        self.assertIn("absolute_file_link", self.inspect()["errors"])

    def test_relative_link_requires_packaged_destination(self):
        self.make_pdf(link="Another-Study.html#chapter-1")
        self.assertIn("missing_relative_file_link", self.inspect()["errors"])
        (self.root / "Another-Study.html").write_text('<h1 id="chapter-1">Chapter 1</h1>')
        self.assertTrue(self.inspect()["machine_checks_passed"])


if __name__ == "__main__":
    unittest.main()
