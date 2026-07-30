import tempfile
import unittest
from pathlib import Path

from scripts.export_nfl_data import build_fallback_player_payload, parse_snapshot_csv


class ExportNflDataTests(unittest.TestCase):
    def test_parse_snapshot_csv_returns_kicker_rows(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            csv_path = Path(tmpdir) / "kickers.csv"
            csv_path.write_text(
                "Rank,Player,FG,FGA,FPTS,FPTS/G\n"
                "1,Josh Lambo (JAX),30,35,200,12.5\n",
                encoding="utf-8",
            )

            rows = parse_snapshot_csv(csv_path, "K")

            self.assertEqual(len(rows), 1)
            self.assertEqual(rows[0]["player_name"], "Josh Lambo")
            self.assertEqual(rows[0]["position"], "K")
            self.assertEqual(rows[0]["fantasy_stats_PPR"]["Total_FPTS"], 200.0)

    def test_build_fallback_player_payload_uses_position_specific_stats(self) -> None:
        payload = build_fallback_player_payload(
            {
                "player_name": "Test Kicker",
                "position": "K",
                "rank": 1,
                "team": "JAX",
                "fpts": 180,
                "fpts_per_game": 10.5,
                "fg": 27,
                "fga": 30,
                "xp": 99,
                "xpa": 100,
            }
        )

        self.assertEqual(payload["position"], "K")
        self.assertEqual(payload["football_stats_2024"]["Kicking_stats"]["Total_FG_made"], 27)
        self.assertEqual(payload["fantasy_stats_PPR"]["Total_FPTS"], 180.0)


if __name__ == "__main__":
    unittest.main()
