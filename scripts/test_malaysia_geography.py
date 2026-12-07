import unittest

from export_atlas import extract, scope_malaysia_reference
from export_network import replacement_reference_units


class MalaysiaGeographyTest(unittest.TestCase):
    def test_natural_earth_components_are_preserved_with_a_borneo_scope_date(self):
        reference = extract("compass-geographic-reference")
        original = next(feature for feature in reference["features"] if feature["properties"]["code"] == "MYS")
        components = original["geometry"]["coordinates"]
        scope_malaysia_reference(reference)
        peninsula, borneo = [feature for feature in reference["features"] if feature["properties"]["code"] == "MYS"]
        self.assertEqual(peninsula["properties"]["label"], "Peninsular Malaysia")
        self.assertNotIn("referenceFrom", peninsula["properties"])
        self.assertEqual(borneo["properties"]["referenceFrom"], 1964)
        self.assertEqual(peninsula["properties"]["id"], borneo["properties"]["id"])
        self.assertCountEqual([repr(part) for part in components],
                              [repr(part) for feature in (peninsula, borneo) for part in feature["geometry"]["coordinates"]])
        self.assertTrue(all(point[0] < 107 for polygon in peninsula["geometry"]["coordinates"] for point in polygon[0]))
        self.assertTrue(all(point[0] > 107 for polygon in borneo["geometry"]["coordinates"] for point in polygon[0]))

    def test_both_feature_references_replace_the_combined_extent_for_two_years(self):
        for year in range(1962, 1966):
            self.assertEqual(replacement_reference_units("820", year), ("MYS", "SGP") if year in (1963, 1964) else ())
            self.assertEqual(replacement_reference_units("830", year), ())


if __name__ == "__main__":
    unittest.main()
