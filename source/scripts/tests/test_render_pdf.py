"""Checks for real failures found during the coordinator's first full render."""
import importlib.util
from pathlib import Path
from types import SimpleNamespace
import unittest

spec = importlib.util.spec_from_file_location('render_pdf', Path(__file__).parents[1] / 'render_pdf.py')
renderer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(renderer)


class PdfLinkTests(unittest.TestCase):
    def document(self, links, anchors=()):
        return SimpleNamespace(pages=[SimpleNamespace(links=links, anchors=dict.fromkeys(anchors))])

    def test_omits_only_unavailable_browser_lookup(self):
        doc = self.document([('internal', 'scripture', (1, 2, 3, 4), None),
                             ('internal', 'chapter', (1, 2, 3, 4), None)], ['chapter'])
        result = renderer.prepare_pdf_links(doc)
        self.assertEqual(result['omitted_screen_lookup_links'], 1)
        self.assertEqual(doc.pages[0].links[0][1], 'chapter')

    def test_keeps_lookup_when_it_is_a_real_printed_target(self):
        doc = self.document([('internal', 'scripture', (1, 2, 3, 4), None)], ['scripture'])
        self.assertEqual(renderer.prepare_pdf_links(doc)['omitted_screen_lookup_links'], 0)
        self.assertEqual(len(doc.pages[0].links), 1)

    def test_other_missing_anchor_fails(self):
        with self.assertRaisesRegex(ValueError, 'Missing printed PDF anchor'):
            renderer.prepare_pdf_links(self.document([('internal', 'lost-chapter', (), None)]))

    def test_cross_file_link_is_relative_and_retains_fragment(self):
        uri = (renderer.ROOT / 'Genesis-Study.html').as_uri() + '#genesis-1'
        doc = self.document([('external', uri, (), None)])
        self.assertEqual(renderer.prepare_pdf_links(doc)['portable_file_links'], 1)
        self.assertEqual(doc.pages[0].links[0][1], 'Genesis-Study.html#genesis-1')

    def test_out_of_tree_links_fail(self):
        with self.assertRaisesRegex(ValueError, 'out-of-tree'):
            renderer.prepare_pdf_links(self.document([('external', 'file:///etc/passwd', (), None)]))


if __name__ == '__main__':
    unittest.main()
