import unittest
from datetime import date

from export_atlas import extract
from export_compass import coordinates


class SyriaLeadershipCrosswalkTest(unittest.TestCase):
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

    def test_uses_the_documented_effective_leader_and_syrian_unit(self):
        self.assertNotIn("x", self.readings(1944, self.sources)["SYR"])
        for year, value, holder in (
            (1945, 0.75, "Kuwatli"), (1946, 0.75, "Kuwatli"),
            (1958, -0.75, "Nasser (president of UAR)"),
            (1959, -0.75, "Nasser (president of UAR)"),
            (1960, -0.75, "Nasser (president of UAR)"),
            (1961, 0.75, "El-Kudsi"),
        ):
            with self.subTest(year=year):
                units = self.readings(year, self.sources)
                self.assertEqual(units["SYR"]["x"][:3], [value, "gli", holder])
                self.assertTrue(all(
                    unit == "SYR" for unit, values in units.items() if values.get("x", [None])[-1] == "652"
                ))

    def test_requires_the_publisher_identity_and_uar_geographic_join(self):
        for year, rows in (
            (1945, [["SYR", "", "", ""], ["OTHER", "", "", "97"]]),
            (1945, [["SYR", "", "", "97"], ["OTHER", "", "", "97"]]),
            (1959, [["SYR", "", "", "97"], ["OTHER", "", "652", ""]]),
            (1960, [["SYR", "", "652", ""]]),
        ):
            with self.subTest(year=year, rows=rows):
                sources = {**self.sources, "crosswalk": {**self.sources["crosswalk"], str(year): rows}}
                units = self.readings(year, sources)
                self.assertTrue(all("x" not in values for values in units.values()))


if __name__ == "__main__":
    unittest.main()
