import json
import unittest

from export_atlas import REFERENCE, extract, join_somaliland_series
from export_network import reviewed_series


class SomalilandSeriesTest(unittest.TestCase):
    def test_joins_only_separately_coded_scopes(self):
        crosswalk = extract("compass-crosswalk")
        features = extract("network-features")
        join_somaliland_series(crosswalk, features)

        for year in ("1887", "1899"):
            self.assertEqual(features["lied"][year]["SOL"], features["lied"][year]["lied-cow-521"])
            self.assertNotIn("SOL", features["vdem"].get(year, {}))

        for year in ("1900", "1959", "1991", "2025"):
            self.assertEqual(features["lied"][year]["SOL"], features["lied"][year]["vdem-139"])
            self.assertEqual(features["vdem"][year]["SOL"], features["vdem"][year]["vdem-139"])
            self.assertEqual([row for row in crosswalk[year] if row[3] == "139"], [["SOL", "", "", "139"]])

        for year in ("1886", *(str(y) for y in range(1960, 1991)), "2026"):
            for source in features.values():
                self.assertNotIn("SOL", source.get(year, {}))
            self.assertFalse(any(row[0] == "SOL" for row in crosswalk.get(year, [])))

        raw = extract("network-features")
        self.assertEqual(features["lied"]["1991"]["SOM"], raw["lied"]["1991"]["SOM"])
        self.assertEqual(features["vdem"]["2025"]["SOM"], raw["vdem"]["2025"]["SOM"])
        self.assertNotIn("SOL", raw["lied"]["2025"])

    def test_rejects_source_id_mismatch(self):
        crosswalk = extract("compass-crosswalk")
        features = extract("network-features")
        features["lied"]["1887"]["lied-cow-521"][1] = 520
        with self.assertRaisesRegex(ValueError, "Somaliland LIED identity in 1887"):
            join_somaliland_series(crosswalk, features)

    def test_dated_joins_stop_before_the_union(self):
        crosswalk = extract("compass-crosswalk")
        features = extract("network-features")
        join_somaliland_series(crosswalk, features)
        aliases = json.loads((REFERENCE / "network-series-joins.json").read_bytes())
        dated = reviewed_series(aliases, features)

        for year in range(1887, 1960):
            self.assertEqual(dated[year]["521"]["unit"], "SOL")
        self.assertIn("Italian occupation", dated[1940]["521"]["label"])
        self.assertNotIn("521", dated.get(1960, {}))
        self.assertNotIn("521", dated.get(1991, {}))


if __name__ == "__main__":
    unittest.main()
