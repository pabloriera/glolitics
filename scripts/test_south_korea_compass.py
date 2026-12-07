import unittest
from datetime import date

from export_atlas import extract
from export_compass import coordinates


class SouthKoreanLeadershipCrosswalkTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sources = {
            name: extract(f"compass-{name}")
            for name in ("crosswalk", "leaders", "institutions", "cabinets")
        }

    def readings(self, year, sources):
        frame, _ = coordinates(year, sources, {}, {"years": {}}, date(2026, 12, 6), {}, {})
        return frame["units"]

    def test_joins_the_first_republic_at_its_1948_proclamation(self):
        expected = [0.75, "gli", "Rhee", "Jayu-dang", "leader", "732"]
        self.assertNotIn("x", self.readings(1947, self.sources)["KOR"])
        self.assertEqual(self.readings(1948, self.sources)["KOR"]["x"], expected)
        self.assertEqual(self.readings(1949, self.sources)["KOR"]["x"], expected)

    def test_requires_both_identifiers(self):
        for rows in (
            [["KOR", "", "732", "41"], ["OTHER", "", "", "42"]],
            [["KOR", "", "", "42"], ["OTHER", "", "732", "41"]],
        ):
            with self.subTest(rows=rows):
                crosswalk = {**self.sources["crosswalk"], "1948": rows}
                units = self.readings(1948, {**self.sources, "crosswalk": crosswalk})
                self.assertTrue(all("x" not in value for value in units.values()))


if __name__ == "__main__":
    unittest.main()
