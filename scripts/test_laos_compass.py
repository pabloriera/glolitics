import unittest
from datetime import date

from export_atlas import extract
from export_compass import coordinates


class LaosLeadershipCrosswalkTest(unittest.TestCase):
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

    def test_preserves_souvanna_phouma_across_the_associated_state_interval(self):
        expected = [0.75, "gli", "Souvanna Phouma", "Phak Xat Kao Na", "leader", "812"]
        self.assertNotIn("x", self.readings(1950, self.sources)["LAO"])
        for year in (1951, 1952, 1953):
            with self.subTest(year=year):
                self.assertEqual(self.readings(year, self.sources)["LAO"]["x"], expected)

    def test_requires_the_exact_dated_vdem_laos_identity(self):
        other = ["OTHER", "", "", "123"]
        for year, rows in (
            (1951, [["LAO", "", "", ""], other]),
            (1952, [["LAO", "", "", "123"], other]),
            (1953, [["LAO", "", "", "123"]]),
        ):
            with self.subTest(year=year, rows=rows):
                crosswalk = {**self.sources["crosswalk"], str(year): rows}
                units = self.readings(year, {**self.sources, "crosswalk": crosswalk})
                self.assertTrue(all("x" not in row for row in units.values()))


if __name__ == "__main__":
    unittest.main()
