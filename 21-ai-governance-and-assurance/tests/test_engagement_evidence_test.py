import unittest
from run_engagement_evidence_test import run


class EngagementEvidenceTestTests(unittest.TestCase):
    def test_seeded_results_match_expected(self):
        result = run()
        self.assertTrue(result["all_fixture_expectations_match"])

    def test_expected_finding_distribution(self):
        result = run()
        self.assertEqual(result["counts"], {
            "pass": 2, "partial": 4, "fail": 4, "not_tested": 0
        })

    def test_all_ten_controls_are_assessed(self):
        result = run()
        self.assertEqual(len(result["controls"]), 10)

    def test_notice_identifies_engagement_records_and_operational_boundary(self):
        result = run()
        self.assertIn("client-engagement assessment records", result["notice"].lower())
        self.assertIn("not direct observations from a deployed system", result["notice"].lower())


if __name__ == "__main__":
    unittest.main()
