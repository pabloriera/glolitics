import unittest
from datetime import date

from export_atlas import extract
from export_compass import coordinates


def oman_sources():
    return {name: extract(filename) for name, filename in (
        ("crosswalk", "compass-crosswalk"),
        ("leaders", "compass-leaders"),
        ("institutions", "compass-institutions"),
        ("cabinets", "compass-cabinets"),
    )}


def readings(year, sources):
    frame, _ = coordinates(year, sources, {}, {"years": {}}, date(2026, 12, 6), {}, {})
    return frame["units"], frame["gw"]


class OmanLeadershipCrosswalkTest(unittest.TestCase):
    def test_matches_early_sultans_and_ordinary_cow_entry(self):
        sources = oman_sources()
        units, areas = readings(1944, sources)
        self.assertNotIn("x", units["OMN"])
        self.assertEqual(areas["698"], "OMN")
        for year, ruler in ((1945, "Sa`id ibn Taimur"), (1969, "Sa`id ibn Taimur"),
                            (1970, "Qabus Bin Said"), (1971, "Qabus Bin Said")):
            with self.subTest(year=year):
                units, areas = readings(year, sources)
                self.assertEqual(areas["698"], "OMN")
                self.assertEqual(units["OMN"]["x"], [.75, "gli", ruler, "none", "leader", "698"])
                self.assertTrue(all(unit == "OMN" for unit, values in units.items()
                                    if values.get("x", [None])[-1] == "698"))

    def test_rejects_mismatched_historical_identity_or_post_window_match(self):
        sources = oman_sources()
        for year, rows in ((1969, [["OMN", "", "698", ""], ["OTHER", "", "", "187"]]),
                           (1971, [["OMN", "", "698", "187"]])):
            with self.subTest(year=year):
                sources["crosswalk"][str(year)] = rows
                units, _ = readings(year, sources)
                self.assertTrue(all("x" not in values for values in units.values()))


if __name__ == "__main__":
    unittest.main()
