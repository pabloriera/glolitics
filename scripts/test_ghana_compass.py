import unittest
from datetime import date

from export_atlas import extract
from export_compass import coordinates


class GoldCoastLeadershipCrosswalkTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sources = {
            name: extract(filename) for name, filename in (
                ("crosswalk", "compass-crosswalk"),
                ("leaders", "compass-leaders"),
                ("institutions", "compass-institutions"),
                ("cabinets", "compass-cabinets"),
            )
        }

    def readings(self, year, sources):
        frame, _ = coordinates(year, sources, {}, {"years": {}}, date(2026, 12, 6), {}, {})
        return frame["units"]

    def test_matches_gold_coast_office_and_independent_ghana(self):
        self.assertNotIn("x", self.readings(1951, self.sources)["GHA"])
        for year in (1952, 1956, 1957):
            with self.subTest(year=year):
                units = self.readings(year, self.sources)
                self.assertEqual(units["GHA"]["x"], [
                    -0.75, "gli", "Nkrumah", "Convention People's Party", "leader", "452",
                ])
                self.assertTrue(all(
                    unit == "GHA" for unit, values in units.items() if values.get("x", [None])[-1] == "452"
                ))

    def test_requires_independent_ghana_vdem_identity(self):
        for rows in (
            [["GHA", "", "", ""], ["OTHER", "", "", "7"]],
            [["GHA", "", "", "7"], ["OTHER", "", "", "7"]],
        ):
            with self.subTest(rows=rows):
                sources = {**self.sources, "crosswalk": {**self.sources["crosswalk"], "1956": rows}}
                units = self.readings(1956, sources)
                self.assertTrue(all("x" not in values for values in units.values()))


if __name__ == "__main__":
    unittest.main()
