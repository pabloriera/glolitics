import unittest

from export_feature_reviews import reviewed_estimates


class WithheldEconomicScopeTest(unittest.TestCase):
    def test_only_different_reviewed_neighbor_scopes_disable_local_estimates(self):
        for after_scope, intervening, expect_reference in (
            ("successor", False, True),
            ("predecessor", False, False),
            ("successor", True, False),
            (None, False, False),
        ):
            with self.subTest(after_scope=after_scope, intervening=intervening):
                before = [0.75, "gli"]
                withheld = [0.75, "gli", "Previous officeholder"]
                after = [-0.75, "gli"]
                frames = {
                    "1977": {"units": {"TST": {"x": before}}},
                    "1979": {"units": {"TST": {"economicAlternatives": [withheld]}}},
                    "1980": {"units": {"TST": {"x": after}}},
                }
                decisions = {
                    "earlier": self.review("earlier", 1977, "gli", "predecessor"),
                    "withheld": self.review("withheld", 1979, "withhold", "caretaker"),
                }
                if after_scope:
                    decisions["later"] = self.review("later", 1980, "gli", after_scope)
                if intervening:
                    frames["1978"] = {"units": {"TST": {"x": before}}}

                _, _, reference_only = reviewed_estimates(frames, decisions, {})

                self.assertEqual(reference_only, {(1979, "TST", "x")} if expect_reference else set())
                self.assertEqual(frames["1979"]["units"]["TST"], {"economicAlternatives": [withheld]})

    @staticmethod
    def review(identifier, year, method, scope):
        return {"id": identifier, "unit": "TST", "feature": "economic", "method": method,
                "from": year, "through": year, "scopeId": scope}


if __name__ == "__main__":
    unittest.main()
