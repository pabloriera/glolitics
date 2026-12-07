import unittest
from unittest.mock import Mock

from export_compass import reviewed_programmes, reviewed_scores


def evidence(scope, iso, start, end, tenure):
    return [
        {
            "applies_from": start,
            "applies_through": end,
            "direction": -1,
            "domain": domain,
            "end_max_year": 2026,
            "end_status": "recorded",
            "holder": "Mamadi Doumbouya",
            "iso_alpha3": iso,
            "kind": "policy-implementation",
            "locator": "Implementation with dated scope",
            "observation_id": f"{tenure}-{domain}",
            "rationale": "Documented programme",
            "source_id": f"source-{domain}",
            "start_min_year": 2021,
            "statement_date": start,
            "summary": "Delivered policy",
            "tenure_id": tenure,
            "territory_id": scope,
            "title": f"Source for {domain}",
            "url": "https://example.org/",
        }
        for domain in ("ownership", "welfare-labor")
    ]


def programmes_from(evidence_rows):
    db = Mock()
    db.execute.side_effect = [
        Mock(fetchall=Mock(return_value=evidence_rows)),
        Mock(fetchone=Mock(return_value=(len(evidence_rows),))),
    ]
    return reviewed_programmes(db)


class GuineaProgrammeScopeTest(unittest.TestCase):
    def test_confirms_transition_and_new_constitutional_programmes(self):
        rows = evidence("hist-gn-cnrd-transition", None, "2025-11-05", "2026-01-16", "transition")
        rows += evidence("m49-324", "GIN", "2026-01-17", "2026-12-06", "presidency")
        programmes = programmes_from(rows)

        self.assertEqual(reviewed_scores(programmes, "2025-12-31")["GIN"],
                         [-0.75, "policy", "Mamadi Doumbouya", "transition", "2025-12-31"])
        self.assertEqual(reviewed_scores(programmes, "2026-01-17")["GIN"],
                         [-0.75, "policy", "Mamadi Doumbouya", "presidency", "2026-01-17"])
        self.assertEqual(reviewed_scores(programmes, "2026-12-06")["GIN"][3], "presidency")

    def test_rejects_unrelated_scope_and_review_outside_transition_dates(self):
        for scope, start, end in (
            ("hist-gn-futa-jallon", "2025-11-05", "2025-12-31"),
            ("hist-gn-cnrd-transition", "2021-09-05", "2021-09-27"),
            ("hist-gn-cnrd-transition", "2025-11-05", "2026-01-17"),
        ):
            with self.subTest(scope=scope, start=start, end=end):
                rows = evidence(scope, None, start, end, "transition")
                with self.assertRaisesRegex(ValueError, "Unusable compass policy evidence"):
                    programmes_from(rows)


if __name__ == "__main__":
    unittest.main()
