#!/usr/bin/env python3
"""Export NFL player data to the Angular dataset shape used by DraftPlanner.

This script pulls real data with nfl_data_py and writes a normalized JSON file
that the Angular app can load at public/assets/data/players-live.json.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any
from urllib.error import HTTPError

import nfl_data_py as nfl
import pandas as pd

ROOT_DIR = Path(__file__).resolve().parent.parent
STATIC_DATA_DIR = ROOT_DIR / "public" / "assets" / "data"

VALID_POSITIONS = {"QB", "RB", "WR", "TE", "K", "DEF"}
POSITION_ALIASES = {
    "DST": "DEF",
    "D/ST": "DEF",
}


def normalize_position(raw_position: Any) -> str:
    if raw_position is None:
        return ""
    position = str(raw_position).strip().upper()
    return POSITION_ALIASES.get(position, position)


def safe_float(value: Any) -> float:
    if value is None:
        return 0.0
    try:
        if pd.isna(value):
            return 0.0
    except TypeError:
        pass
    try:
        return float(value)
    except (TypeError, ValueError):
        return 0.0


def safe_int(value: Any) -> int:
    return int(round(safe_float(value)))


def pick_value(row: pd.Series, columns: list[str]) -> Any:
    for column in columns:
        if column in row and not pd.isna(row[column]):
            return row[column]
    return 0


def build_fallback_player_payload(row: dict[str, Any]) -> dict[str, Any]:
    position = normalize_position(row.get("position", ""))
    player_name = str(row.get("player_name", "Unknown")).strip()
    team = str(row.get("team") or row.get("current_team") or "N/A").strip() or "N/A"
    rank = safe_int(row.get("rank", 0))
    total_fpts = safe_float(row.get("fpts", 0))
    average_fpts = safe_float(row.get("fpts_per_game", total_fpts / 1.0 if total_fpts else 0))

    fg_made = safe_int(row.get("fg", 0))
    fg_att = safe_int(row.get("fga", 0))
    xp_made = safe_int(row.get("xp", 0))
    xp_att = safe_int(row.get("xpa", 0))
    sacks = safe_int(row.get("sacks", 0))
    ints = safe_int(row.get("ints", 0))
    fumbles = safe_int(row.get("fum", 0))
    fumble_recoveries = safe_int(row.get("fr", 0))
    forced_fumbles = safe_int(row.get("ff", 0))
    defensive_tds = safe_int(row.get("def_td", 0))
    safeties = safe_int(row.get("sfty", 0))
    blocked_kicks = safe_int(row.get("spc_td", 0))
    games = safe_int(row.get("games", 17))

    return {
        "player_name": player_name,
        "player_id": safe_int(row.get("player_id", 0)) or rank,
        "position": position,
        "fantasy_stats_PPR": {
            "ADP": 0,
            "position_rank": rank,
            "Average_FPTS": round(average_fpts, 2),
            "Total_FPTS": round(total_fpts, 2),
        },
        "fantasy_stats_half_ppr": {
            "ADP": 0,
            "position_rank": rank,
            "Average_FPTS": round(average_fpts, 2),
            "Total_FPTS": round(total_fpts, 2),
        },
        "fantasy_stats_standard": {
            "ADP": 0,
            "position_rank": rank,
            "Average_FPTS": round(average_fpts, 2),
            "Total_FPTS": round(total_fpts, 2),
        },
        "fantasy_stats_dynasty": {
            "ADP": 0,
            "position_rank": rank,
            "Average_FPTS": round(average_fpts, 2),
            "Total_FPTS": round(total_fpts, 2),
        },
        "football_stats_2024": {
            "current_team": team,
            "age": safe_int(row.get("age", 0)),
            "Passing_stats": {
                "Total_Completions": 0,
                "Total_Attempts": 0,
                "Total_Pass_Yards": 0,
                "Total_Pass_TD": 0,
                "Total_Int": 0,
                "Average_Completions": 0,
                "Average_Attempts": 0,
                "Average_Pass_Yards": 0,
                "Average_Pass_TD": 0,
                "Average_Int": 0,
                "total_sacks": 0,
                "total_sack_yards": 0,
                "average_sacks": 0,
                "average_sack_yards": 0,
            },
            "Receiving_stats": {
                "Total_Targets": 0,
                "Total_receptions": 0,
                "Total_yards": 0,
                "Total_tds": 0,
                "Average_YPT": 0,
                "Average_YPC": 0,
                "Average_Targets": 0,
                "Average_receptions": 0,
                "Average_yards": 0,
                "Average_tds": 0,
            },
            "Rushing_stats": {
                "Total_Attempts": 0,
                "Total_Yards": 0,
                "Total_Rush_TD": 0,
                "Average_Attempts": 0,
                "Average_Yards": 0,
                "Average_YPC": 0,
                "Average_Rush_TD": 0,
            },
            "Defense_stats": {
                "Total_points_allowed": 0,
                "Total_sacks": sacks if position == "DEF" else 0,
                "Total_fumble_recovery": fumble_recoveries if position == "DEF" else 0,
                "Total_forced_fumbles": forced_fumbles if position == "DEF" else 0,
                "Total_int": ints if position == "DEF" else 0,
                "Total_td": defensive_tds if position == "DEF" else 0,
                "Total_saftey": safeties if position == "DEF" else 0,
                "Total_blocked_kicks": blocked_kicks if position == "DEF" else 0,
                "Total_yards_allowed": 0,
                "Average_points_allowed": 0,
                "Average_sacks": round(sacks / max(1, games), 2) if position == "DEF" else 0,
                "Average_fumble_recovery": round(fumble_recoveries / max(1, games), 2) if position == "DEF" else 0,
                "Average_forced_fumbles": round(forced_fumbles / max(1, games), 2) if position == "DEF" else 0,
                "Average_int": round(ints / max(1, games), 2) if position == "DEF" else 0,
                "Average_td": round(defensive_tds / max(1, games), 2) if position == "DEF" else 0,
                "Average_saftey": round(safeties / max(1, games), 2) if position == "DEF" else 0,
                "Average_blocked_kicks": round(blocked_kicks / max(1, games), 2) if position == "DEF" else 0,
                "Average_yards_allowed": 0,
            },
            "Kicking_stats": {
                "Total_FG_made": fg_made if position == "K" else 0,
                "Total_FG_attempt": fg_att if position == "K" else 0,
                "Total_FG_30-39": 0,
                "Total_FG_40-49": 0,
                "Total_FG_50+": 0,
                "Total_XP_made": xp_made if position == "K" else 0,
                "Total_XP_attempt": xp_att if position == "K" else 0,
            },
            "Other_stats": {
                "Total_fumbles": fumbles,
                "Average_fumbles": round(fumbles / max(1, games), 2),
                "Total_fum_lost": 0,
                "Average_fum_lost": 0,
            },
        },
    }


def build_player_payload(
    row: pd.Series,
    player_id: int,
    rank_by_player: dict[tuple[str, str], int],
) -> dict[str, Any]:
    position = normalize_position(row.get("position", ""))
    player_name = str(row.get("player_name", "Unknown")).strip()
    games = max(1, safe_int(pick_value(row, ["games", "gp"])))

    ppr_total = safe_float(pick_value(row, ["fantasy_points_ppr", "fantasy_points"]))
    std_total = safe_float(pick_value(row, ["fantasy_points", "fantasy_points_ppr"]))
    half_total = (ppr_total + std_total) / 2.0

    team = str(
        pick_value(
            row,
            [
                "team",
                "recent_team",
                "team_abbr",
            ],
        )
    ).strip() or "N/A"

    key = (position, player_name.lower())
    position_rank = rank_by_player.get(key, 0)

    pass_cmp = safe_int(pick_value(row, ["completions", "passing_completions", "pass_cmp"]))
    pass_att = safe_int(pick_value(row, ["attempts", "passing_attempts", "pass_att"]))
    pass_yds = safe_int(pick_value(row, ["passing_yards", "pass_yds", "pass_yd"]))
    pass_td = safe_int(pick_value(row, ["passing_tds", "pass_tds", "pass_td"]))
    pass_int = safe_int(pick_value(row, ["interceptions", "pass_int"]))

    rec_tgt = safe_int(pick_value(row, ["targets", "receiving_targets", "rec_tgt", "rec_tar"]))
    rec = safe_int(pick_value(row, ["receptions", "rec"]))
    rec_yds = safe_int(pick_value(row, ["receiving_yards", "rec_yds", "rec_yd"]))
    rec_td = safe_int(pick_value(row, ["receiving_tds", "rec_td"]))

    rush_att = safe_int(pick_value(row, ["carries", "rushing_attempts", "rush_att"]))
    rush_yds = safe_int(pick_value(row, ["rushing_yards", "rush_yds", "rush_yd"]))
    rush_td = safe_int(pick_value(row, ["rushing_tds", "rush_td"]))

    sacks = safe_int(pick_value(row, ["sacks", "sack"]))
    sack_yds = safe_int(pick_value(row, ["sack_yards", "sack_yds"]))
    fumbles = safe_int(pick_value(row, ["fumbles", "fum"]))
    fumbles_lost = safe_int(pick_value(row, ["fumbles_lost", "fum_lost"]))

    fg_made = safe_int(pick_value(row, ["field_goals_made", "fg_made", "fg"]))
    fg_att = safe_int(pick_value(row, ["field_goals_attempted", "fg_att", "fga"]))
    xp_made = safe_int(pick_value(row, ["extra_points_made", "xp_made", "xp"]))
    xp_att = safe_int(pick_value(row, ["extra_points_attempted", "xp_att", "xpa"]))

    return {
        "player_name": player_name,
        "player_id": player_id,
        "position": position,
        "fantasy_stats_PPR": {
            "ADP": 0,
            "position_rank": position_rank,
            "Average_FPTS": round(ppr_total / games, 2),
            "Total_FPTS": round(ppr_total, 2),
        },
        "fantasy_stats_half_ppr": {
            "ADP": 0,
            "position_rank": position_rank,
            "Average_FPTS": round(half_total / games, 2),
            "Total_FPTS": round(half_total, 2),
        },
        "fantasy_stats_standard": {
            "ADP": 0,
            "position_rank": position_rank,
            "Average_FPTS": round(std_total / games, 2),
            "Total_FPTS": round(std_total, 2),
        },
        "fantasy_stats_dynasty": {
            "ADP": 0,
            "position_rank": position_rank,
            "Average_FPTS": round(ppr_total / games, 2),
            "Total_FPTS": round(ppr_total, 2),
        },
        "football_stats_2024": {
            "current_team": team,
            "age": safe_int(row.get("age", 0)),
            "Passing_stats": {
                "Total_Completions": pass_cmp,
                "Total_Attempts": pass_att,
                "Total_Pass_Yards": pass_yds,
                "Total_Pass_TD": pass_td,
                "Total_Int": pass_int,
                "Average_Completions": round(pass_cmp / games, 2),
                "Average_Attempts": round(pass_att / games, 2),
                "Average_Pass_Yards": round(pass_yds / games, 2),
                "Average_Pass_TD": round(pass_td / games, 2),
                "Average_Int": round(pass_int / games, 2),
                "total_sacks": sacks,
                "total_sack_yards": sack_yds,
                "average_sacks": round(sacks / games, 2),
                "average_sack_yards": round(sack_yds / games, 2),
            },
            "Receiving_stats": {
                "Total_Targets": rec_tgt,
                "Total_receptions": rec,
                "Total_yards": rec_yds,
                "Total_tds": rec_td,
                "Average_YPT": round(rec_yds / rec_tgt, 2) if rec_tgt else 0,
                "Average_YPC": round(rec_yds / rec, 2) if rec else 0,
                "Average_Targets": round(rec_tgt / games, 2),
                "Average_receptions": round(rec / games, 2),
                "Average_yards": round(rec_yds / games, 2),
                "Average_tds": round(rec_td / games, 2),
            },
            "Rushing_stats": {
                "Total_Attempts": rush_att,
                "Total_Yards": rush_yds,
                "Total_Rush_TD": rush_td,
                "Average_Attempts": round(rush_att / games, 2),
                "Average_Yards": round(rush_yds / games, 2),
                "Average_YPC": round(rush_yds / rush_att, 2) if rush_att else 0,
                "Average_Rush_TD": round(rush_td / games, 2),
            },
            "Defense_stats": {
                "Total_points_allowed": 0,
                "Total_sacks": sacks if position == "DEF" else 0,
                "Total_fumble_recovery": 0,
                "Total_forced_fumbles": 0,
                "Total_int": 0,
                "Total_td": 0,
                "Total_saftey": 0,
                "Total_blocked_kicks": 0,
                "Total_yards_allowed": 0,
                "Average_points_allowed": 0,
                "Average_sacks": round(sacks / games, 2) if position == "DEF" else 0,
                "Average_fumble_recovery": 0,
                "Average_forced_fumbles": 0,
                "Average_int": 0,
                "Average_td": 0,
                "Average_saftey": 0,
                "Average_blocked_kicks": 0,
                "Average_yards_allowed": 0,
            },
            "Kicking_stats": {
                "Total_FG_made": fg_made,
                "Total_FG_attempt": fg_att,
                "Total_FG_30-39": 0,
                "Total_FG_40-49": 0,
                "Total_FG_50+": 0,
                "Total_XP_made": xp_made,
                "Total_XP_attempt": xp_att,
            },
            "Other_stats": {
                "Total_fumbles": fumbles,
                "Average_fumbles": round(fumbles / games, 2),
                "Total_fum_lost": fumbles_lost,
                "Average_fum_lost": round(fumbles_lost / games, 2),
            },
        },
    }


def parse_snapshot_csv(csv_path: Path, position: str) -> list[dict[str, Any]]:
    raw_text = csv_path.read_text(encoding="utf-8", errors="ignore")
    lines = [line for line in raw_text.splitlines() if line.strip()]
    if len(lines) < 2:
        return []

    rows: list[dict[str, Any]] = []
    for line in lines[2:]:
        if not line.strip() or line.startswith("Rank"):
            continue
        try:
            parts = [part.strip() for part in line.split(",")]
        except Exception:
            continue
        if len(parts) < 2:
            continue

        rank = parts[0].strip()
        player_text = parts[1].strip()
        if not rank or not player_text:
            continue

        player_name = player_text.split("(")[0].strip().replace("�", "")
        team = player_text.split("(")[-1].replace(")", "").strip() if "(" in player_text else "N/A"
        if position == "K":
            fg = safe_int(parts[2]) if len(parts) > 2 else 0
            fga = safe_int(parts[3]) if len(parts) > 3 else 0
            fpts = safe_float(parts[13]) if len(parts) > 13 else 0
            fpts_per_game = safe_float(parts[14]) if len(parts) > 14 else 0
            rows.append(
                {
                    "player_name": player_name,
                    "position": "K",
                    "team": team,
                    "rank": safe_int(rank),
                    "fpts": fpts,
                    "fpts_per_game": fpts_per_game,
                    "fg": fg,
                    "fga": fga,
                    "xp": safe_int(parts[11]) if len(parts) > 11 else 0,
                    "xpa": safe_int(parts[12]) if len(parts) > 12 else 0,
                }
            )
        elif position == "DEF":
            sacks = safe_int(parts[2]) if len(parts) > 2 else 0
            ints = safe_int(parts[3]) if len(parts) > 3 else 0
            fpts = safe_float(parts[10]) if len(parts) > 10 else 0
            fpts_per_game = safe_float(parts[11]) if len(parts) > 11 else 0
            rows.append(
                {
                    "player_name": player_name,
                    "position": "DEF",
                    "team": team,
                    "rank": safe_int(rank),
                    "fpts": fpts,
                    "fpts_per_game": fpts_per_game,
                    "sacks": sacks,
                    "ints": ints,
                }
            )

    return rows


def load_fallback_snapshot_data() -> list[dict[str, Any]]:
    snapshot_files = {
        "K": STATIC_DATA_DIR / "2024 Season K Dataset.csv",
        "DEF": STATIC_DATA_DIR / "2024 Season Def Dataset.csv",
    }
    players: list[dict[str, Any]] = []
    for position, path in snapshot_files.items():
        if path.exists():
            players.extend(parse_snapshot_csv(path, position))
    return players


def load_seasonal_data(season: int) -> tuple[pd.DataFrame, int]:
    seasonal: pd.DataFrame | None = None
    selected_season = season

    for candidate in range(season, season - 6, -1):
        try:
            try:
                seasonal = nfl.import_seasonal_data([candidate])
            except TypeError:
                seasonal = nfl.import_seasonal_data(years=[candidate])
        except HTTPError:
            continue

        if seasonal is not None and not seasonal.empty:
            selected_season = candidate
            break

    if seasonal is None or seasonal.empty:
        raise RuntimeError(f"No seasonal data returned for season {season} or recent fallback seasons")

    seasonal = seasonal.copy()
    if "season_type" in seasonal.columns:
        seasonal = seasonal[seasonal["season_type"] == "REG"]

    ids = nfl.import_ids().copy()
    ids = ids[["gsis_id", "name", "position", "team", "age"]]
    ids = ids.dropna(subset=["gsis_id"]).drop_duplicates(subset=["gsis_id"], keep="first")
    ids = ids.rename(columns={"gsis_id": "player_id", "name": "player_name"})

    data = seasonal.merge(ids, on="player_id", how="left")
    data["player_name"] = data["player_name"].fillna(data["player_id"])
    data["position"] = data["position"].apply(normalize_position)
    data = data[data["position"].isin(VALID_POSITIONS)]

    numeric_columns = [
        col
        for col in data.columns
        if pd.api.types.is_numeric_dtype(data[col]) and col not in {"season"}
    ]

    group_columns = ["player_name", "position", "team", "age"]
    aggregated = data.groupby(group_columns, as_index=False)[numeric_columns].sum()

    return aggregated, selected_season


def compute_position_ranks(data: pd.DataFrame) -> dict[tuple[str, str], int]:
    scores = data.copy()
    if "fantasy_points_ppr" not in scores.columns and "fantasy_points" in scores.columns:
        scores["fantasy_points_ppr"] = scores["fantasy_points"]

    rank_map: dict[tuple[str, str], int] = {}
    for position, pos_df in scores.groupby("position"):
        pos_sorted = pos_df.sort_values("fantasy_points_ppr", ascending=False, kind="stable")
        for idx, (_, row) in enumerate(pos_sorted.iterrows(), start=1):
            rank_map[(position, str(row.get("player_name", "")).lower())] = idx
    return rank_map


def export_data(season: int, output: Path) -> tuple[int, int]:
    seasonal, selected_season = load_seasonal_data(season)
    rank_by_player = compute_position_ranks(seasonal)

    players: list[dict[str, Any]] = []
    for idx, (_, row) in enumerate(
        seasonal.sort_values(["position", "player_name"], kind="stable").iterrows(),
        start=1,
    ):
        players.append(build_player_payload(row, idx, rank_by_player))

    fallback_players = [build_fallback_player_payload(row) for row in load_fallback_snapshot_data()]
    players.extend(fallback_players)

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(players, indent=2), encoding="utf-8")
    return len(players), selected_season


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Export nfl_data_py player data for DraftPlanner")
    parser.add_argument("--season", type=int, default=2025, help="NFL season to export")
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("public/assets/data/players-live.json"),
        help="Output JSON file path",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    count, used_season = export_data(args.season, args.output)
    print(f"Exported {count} players from season {used_season} to {args.output}")


if __name__ == "__main__":
    main()
