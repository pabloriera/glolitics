import json
import unittest

from export_atlas import REFERENCE, extract
from export_network import capital_override, reviewed_series, seat_timeline


class BotswanaGeographyTest(unittest.TestCase):
    def test_protectorate_join_and_seat_follow_governing_dates(self):
        joins = json.loads((REFERENCE / "network-series-joins.json").read_bytes())
        series = reviewed_series(joins, extract("network-features"))
        timeline = json.loads((REFERENCE / "network-seat-timeline.json").read_bytes())
        seats = seat_timeline(timeline)

        for year in (1886, 1895, 1900, 1964):
            self.assertEqual(series[year]["571"]["unit"], "BWA")
            self.assertNotIn("5612", series[year])
            label, seat, point, evidence = capital_override(seats, "BWA", year, "", None, [], "cshapes")
            self.assertEqual(label, "Bechuanaland Protectorate")
            self.assertEqual(seat, "Mafeking (outside the Protectorate)")
            self.assertLess(point[1], -25)
            self.assertIn("Mahikeng", evidence["url"])

        self.assertEqual(series[1965]["571"]["label"], "Self-governing Bechuanaland Protectorate")
        self.assertEqual(capital_override(seats, "BWA", 1965, "", None, [], "cshapes")[1],
                         "Gaberones (Gaborone)")
        self.assertNotIn("571", series.get(1966, {}))
        self.assertEqual(capital_override(seats, "BWA", 1966, "Botswana", "Gaborone", [], "cshapes")[:2],
                         ("Botswana", "Gaborone"))


if __name__ == "__main__":
    unittest.main()
