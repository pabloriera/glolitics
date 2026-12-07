import json
import unittest

from export_atlas import REFERENCE, extract
from export_network import export_network, replacement_reference_units


class CongoGeographyTest(unittest.TestCase):
    def test_feature_nodes_follow_the_historical_scope(self):
        units = {"COG", "COD"}
        codes = {"484", "490"}
        source = extract("network-geography")
        geography = {
            "dated": source["dated"],
            "references": {key: source["references"][key] for key in units},
            "referenceLinks": [pair for pair in source["referenceLinks"] if set(pair) <= units],
            "years": {},
        }
        for year, raw_frame in source["years"].items():
            eligible = {index for index in raw_frame["nodes"] if source["dated"][index][0] in codes}
            geography["years"][year] = {
                "nodes": [index for index in raw_frame["nodes"] if index in eligible],
                "links": [pair for pair in raw_frame["links"] if set(pair) <= eligible],
                "covered": list(units.intersection(raw_frame["covered"])),
            }
        aliases = [entry for entry in json.loads((REFERENCE / "network-series-joins.json").read_bytes())
                   if entry["code"] == "484"]
        features = extract("network-features")
        territories = [{"id": "m49-178", "iso": "COG"}, {"id": "m49-180", "iso": "COD"}]
        compass = {"1960": {"units": {}, "gw": {"484": "COG", "490": "COD"}}}
        prior = {"x": (0, .10, "reference"), "y": (0, .10, "reference")}
        frames = {}
        export_network(territories, 1960, compass, dict.fromkeys(range(1800, 1961), prior), geography,
                       features, [], aliases, {}, {}, frames.__setitem__)

        for year in range(1885, 1961):
            frame = frames[f"network/{year}"]
            nodes = {item["id"]: item for item in frame["nodes"]}
            if year < 1906:
                self.assertNotIn("gw:484", nodes)
                self.assertEqual(nodes["ref:COG"]["geography"], "reference")
                self.assertEqual(replacement_reference_units("484", year), () if year == 1885 else ("COG",))
            else:
                self.assertNotIn("ref:COG", nodes)
                self.assertEqual(nodes["gw:484"]["unit"], "COG")
                self.assertEqual(nodes["gw:484"]["vector"], frame["coveredReferences"]["COG"]["vector"])
                self.assertEqual(nodes["gw:484"]["evidence"]["vdem"]["record"], "112")
                if year < 1960:
                    label = "French Moyen-Congo" if year < 1958 else "Autonomous Republic of the Congo"
                    self.assertEqual(nodes["gw:484"]["label"], label)
            if "gw:490" in nodes:
                self.assertNotEqual(nodes["gw:490"]["unit"], "COG")
        self.assertEqual(nodes["gw:490"]["unit"], "COD")
        self.assertEqual(nodes["gw:490"]["evidence"]["vdem"]["record"], "111")


if __name__ == "__main__":
    unittest.main()
