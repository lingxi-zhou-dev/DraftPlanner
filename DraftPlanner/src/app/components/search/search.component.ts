import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../../draft-options/draft-options.component';
import { DraftOptions } from '../../draft-options';

@Component({
  selector: 'app-search',
  imports: [CommonModule, DraftOptionsComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})



// add the data here
export class SearchComponent {

  // Can copy the data in the [ ], based on the data specified in the draft-options.ts file
  draftOptionList: DraftOptions[]=[
    {
      "player_name": "Player 1",
      "player_id": 1,
      "position": "QB",
      "fantasy_stats_PPR": {
        "ADP": 42.88,
        "position_rank": 11,
        "Average_FPTS": 30.09,
        "Total_FPTS": 74.81
      },
      "fantasy_stats_half_ppr": {
        "ADP": 42.88,
        "position_rank": 11,
        "Average_FPTS": 30.09,
        "Total_FPTS": 74.81
      },
      "fantasy_stats_standard": {
        "ADP": 42.88,
        "position_rank": 11,
        "Average_FPTS": 30.09,
        "Total_FPTS": 74.81
      },
      "fantasy_stats_dynasty": {
        "ADP": 42.88,
        "position_rank": 11,
        "Average_FPTS": 30.09,
        "Total_FPTS": 74.81
      },
      "football_stats_2024": {
        "current_team": "49ers",
        "age": 25,
        "Passing_stats": {
          "Total_Completions": 87,
          "Total_Attempts": 24,
          "Total_Pass_Yards": 2198,
          "Total_Pass_TD": 28,
          "Total_Int": 7,
          "Average_Completions": 95.26,
          "Average_Attempts": 53.17,
          "Average_Pass_Yards": 40.32,
          "Average_Pass_TD": 72.99,
          "Average_Int": 18.57,
          "total_sacks": 94,
          "total_sack_yards": 100,
          "average_sacks": 28.1,
          "average_sack_yards": 93.35
        },
        "Receiving_stats": {
          "Total_Targets": 4,
          "Total_receptions": 44,
          "Total_yards": 90,
          "Total_tds": 61,
          "Average_YPT": 65.63,
          "Average_YPC": 98.11,
          "Average_Targets": 50.56,
          "Average_receptions": 59.06,
          "Average_yards": 57.83,
          "Average_tds": 13.16
        },
        "Rushing_stats": {
          "Total_Attempts": 40,
          "Total_Yards": 79,
          "Total_Rush_TD": 51,
          "Average_Attempts": 12.95,
          "Average_Yards": 17.03,
          "Average_YPC": 36.64,
          "Average_Rush_TD": 89.87
        },
        "Defense_stats": {
          "Total_points_allowed": 17,
          "Total_sacks": 16,
          "Total_fumble_recovery": 100,
          "Total_forced_fumbles": 43,
          "Total_int": 47,
          "Total_td": 54,
          "Total_saftey": 95,
          "Total_blocked_kicks": 49,
          "Total_yards_allowed": 6,
          "Average_points_allowed": 98.79,
          "Average_sacks": 83.74,
          "Average_fumble_recovery": 49.64,
          "Average_forced_fumbles": 69.54,
          "Average_int": 27.38,
          "Average_td": 26.19,
          "Average_saftey": 26.0,
          "Average_blocked_kicks": 91.94,
          "Average_yards_allowed": 67.96
        },
        "Kicking_stats": {
          "Total_FG_made": 42,
          "Total_FG_attempt": 44,
          "Total_FG_30-39": 49,
          "Total_FG_40-49": 12,
          "Total_FG_50+": 97,
          "Total_XP_made": 45,
          "Total_XP_attempt": 49
        },
        "Other_stats": {
          "Total_fumbles": 94,
          "Average_fumbles": 96.05,
          "Total_fum_lost": 66,
          "Average_fum_lost": 71.47
        }
      }
    },
    {
      "player_name": "Player 2",
      "player_id": 2,
      "position": "TE",
      "fantasy_stats_PPR": {
        "ADP": 89.91,
        "position_rank": 21,
        "Average_FPTS": 1.68,
        "Total_FPTS": 46.34
      },
      "fantasy_stats_half_ppr": {
        "ADP": 89.91,
        "position_rank": 21,
        "Average_FPTS": 1.68,
        "Total_FPTS": 46.34
      },
      "fantasy_stats_standard": {
        "ADP": 89.91,
        "position_rank": 21,
        "Average_FPTS": 1.68,
        "Total_FPTS": 46.34
      },
      "fantasy_stats_dynasty": {
        "ADP": 89.91,
        "position_rank": 21,
        "Average_FPTS": 1.68,
        "Total_FPTS": 46.34
      },
      "football_stats_2024": {
        "current_team": "Bengals",
        "age": 25,
        "Passing_stats": {
          "Total_Completions": 52,
          "Total_Attempts": 82,
          "Total_Pass_Yards": 3914,
          "Total_Pass_TD": 25,
          "Total_Int": 5,
          "Average_Completions": 37.33,
          "Average_Attempts": 49.13,
          "Average_Pass_Yards": 5.87,
          "Average_Pass_TD": 2.42,
          "Average_Int": 44.8,
          "total_sacks": 6,
          "total_sack_yards": 92,
          "average_sacks": 92.81,
          "average_sack_yards": 20.77
        },
        "Receiving_stats": {
          "Total_Targets": 30,
          "Total_receptions": 11,
          "Total_yards": 31,
          "Total_tds": 26,
          "Average_YPT": 55.74,
          "Average_YPC": 78.97,
          "Average_Targets": 73.78,
          "Average_receptions": 99.75,
          "Average_yards": 40.2,
          "Average_tds": 72.42
        },
        "Rushing_stats": {
          "Total_Attempts": 53,
          "Total_Yards": 50,
          "Total_Rush_TD": 82,
          "Average_Attempts": 24.91,
          "Average_Yards": 39.4,
          "Average_YPC": 3.12,
          "Average_Rush_TD": 58.8
        },
        "Defense_stats": {
          "Total_points_allowed": 31,
          "Total_sacks": 4,
          "Total_fumble_recovery": 56,
          "Total_forced_fumbles": 14,
          "Total_int": 61,
          "Total_td": 18,
          "Total_saftey": 4,
          "Total_blocked_kicks": 55,
          "Total_yards_allowed": 2,
          "Average_points_allowed": 70.58,
          "Average_sacks": 24.48,
          "Average_fumble_recovery": 86.7,
          "Average_forced_fumbles": 74.17,
          "Average_int": 48.26,
          "Average_td": 21.22,
          "Average_saftey": 49.32,
          "Average_blocked_kicks": 19.15,
          "Average_yards_allowed": 41.27
        },
        "Kicking_stats": {
          "Total_FG_made": 9,
          "Total_FG_attempt": 78,
          "Total_FG_30-39": 74,
          "Total_FG_40-49": 95,
          "Total_FG_50+": 93,
          "Total_XP_made": 56,
          "Total_XP_attempt": 35
        },
        "Other_stats": {
          "Total_fumbles": 68,
          "Average_fumbles": 36.46,
          "Total_fum_lost": 97,
          "Average_fum_lost": 56.54
        }
      }
    },
    {
      "player_name": "Player 3",
      "player_id": 3,
      "position": "TE",
      "fantasy_stats_PPR": {
        "ADP": 38.09,
        "position_rank": 16,
        "Average_FPTS": 99.47,
        "Total_FPTS": 27.49
      },
      "fantasy_stats_half_ppr": {
        "ADP": 38.09,
        "position_rank": 16,
        "Average_FPTS": 99.47,
        "Total_FPTS": 27.49
      },
      "fantasy_stats_standard": {
        "ADP": 38.09,
        "position_rank": 16,
        "Average_FPTS": 99.47,
        "Total_FPTS": 27.49
      },
      "fantasy_stats_dynasty": {
        "ADP": 38.09,
        "position_rank": 16,
        "Average_FPTS": 99.47,
        "Total_FPTS": 27.49
      },
      "football_stats_2024": {
        "current_team": "Dolphins",
        "age": 23,
        "Passing_stats": {
          "Total_Completions": 4,
          "Total_Attempts": 85,
          "Total_Pass_Yards": 3714,
          "Total_Pass_TD": 20,
          "Total_Int": 15,
          "Average_Completions": 45.26,
          "Average_Attempts": 67.59,
          "Average_Pass_Yards": 8.88,
          "Average_Pass_TD": 70.98,
          "Average_Int": 58.67,
          "total_sacks": 21,
          "total_sack_yards": 34,
          "average_sacks": 42.98,
          "average_sack_yards": 45.25
        },
        "Receiving_stats": {
          "Total_Targets": 6,
          "Total_receptions": 47,
          "Total_yards": 8,
          "Total_tds": 66,
          "Average_YPT": 17.56,
          "Average_YPC": 37.02,
          "Average_Targets": 93.35,
          "Average_receptions": 27.38,
          "Average_yards": 51.38,
          "Average_tds": 57.5
        },
        "Rushing_stats": {
          "Total_Attempts": 23,
          "Total_Yards": 93,
          "Total_Rush_TD": 14,
          "Average_Attempts": 90.88,
          "Average_Yards": 38.31,
          "Average_YPC": 50.6,
          "Average_Rush_TD": 26.41
        },
        "Defense_stats": {
          "Total_points_allowed": 7,
          "Total_sacks": 82,
          "Total_fumble_recovery": 86,
          "Total_forced_fumbles": 56,
          "Total_int": 94,
          "Total_td": 87,
          "Total_saftey": 43,
          "Total_blocked_kicks": 37,
          "Total_yards_allowed": 48,
          "Average_points_allowed": 57.77,
          "Average_sacks": 57.31,
          "Average_fumble_recovery": 55.76,
          "Average_forced_fumbles": 54.2,
          "Average_int": 50.53,
          "Average_td": 13.15,
          "Average_saftey": 13.49,
          "Average_blocked_kicks": 30.51,
          "Average_yards_allowed": 85.15
        },
        "Kicking_stats": {
          "Total_FG_made": 39,
          "Total_FG_attempt": 62,
          "Total_FG_30-39": 47,
          "Total_FG_40-49": 52,
          "Total_FG_50+": 31,
          "Total_XP_made": 30,
          "Total_XP_attempt": 42
        },
        "Other_stats": {
          "Total_fumbles": 42,
          "Average_fumbles": 48.15,
          "Total_fum_lost": 20,
          "Average_fum_lost": 96.26
        }
      }
    },
    {
      "player_name": "Player 4",
      "player_id": 4,
      "position": "RB",
      "fantasy_stats_PPR": {
        "ADP": 51.96,
        "position_rank": 20,
        "Average_FPTS": 96.68,
        "Total_FPTS": 92.33
      },
      "fantasy_stats_half_ppr": {
        "ADP": 51.96,
        "position_rank": 20,
        "Average_FPTS": 96.68,
        "Total_FPTS": 92.33
      },
      "fantasy_stats_standard": {
        "ADP": 51.96,
        "position_rank": 20,
        "Average_FPTS": 96.68,
        "Total_FPTS": 92.33
      },
      "fantasy_stats_dynasty": {
        "ADP": 51.96,
        "position_rank": 20,
        "Average_FPTS": 96.68,
        "Total_FPTS": 92.33
      },
      "football_stats_2024": {
        "current_team": "Bills",
        "age": 21,
        "Passing_stats": {
          "Total_Completions": 41,
          "Total_Attempts": 52,
          "Total_Pass_Yards": 2764,
          "Total_Pass_TD": 23,
          "Total_Int": 4,
          "Average_Completions": 50.46,
          "Average_Attempts": 64.24,
          "Average_Pass_Yards": 85.76,
          "Average_Pass_TD": 77.22,
          "Average_Int": 88.9,
          "total_sacks": 35,
          "total_sack_yards": 40,
          "average_sacks": 93.82,
          "average_sack_yards": 83.3
        },
        "Receiving_stats": {
          "Total_Targets": 24,
          "Total_receptions": 58,
          "Total_yards": 29,
          "Total_tds": 53,
          "Average_YPT": 11.64,
          "Average_YPC": 99.52,
          "Average_Targets": 60.52,
          "Average_receptions": 39.13,
          "Average_yards": 4.91,
          "Average_tds": 96.89
        },
        "Rushing_stats": {
          "Total_Attempts": 88,
          "Total_Yards": 91,
          "Total_Rush_TD": 27,
          "Average_Attempts": 11.66,
          "Average_Yards": 54.21,
          "Average_YPC": 86.25,
          "Average_Rush_TD": 78.32
        },
        "Defense_stats": {
          "Total_points_allowed": 2,
          "Total_sacks": 11,
          "Total_fumble_recovery": 83,
          "Total_forced_fumbles": 1,
          "Total_int": 0,
          "Total_td": 43,
          "Total_saftey": 8,
          "Total_blocked_kicks": 61,
          "Total_yards_allowed": 89,
          "Average_points_allowed": 61.35,
          "Average_sacks": 36.02,
          "Average_fumble_recovery": 53.3,
          "Average_forced_fumbles": 39.97,
          "Average_int": 58.21,
          "Average_td": 11.03,
          "Average_saftey": 85.93,
          "Average_blocked_kicks": 17.53,
          "Average_yards_allowed": 85.86
        },
        "Kicking_stats": {
          "Total_FG_made": 13,
          "Total_FG_attempt": 92,
          "Total_FG_30-39": 76,
          "Total_FG_40-49": 25,
          "Total_FG_50+": 70,
          "Total_XP_made": 71,
          "Total_XP_attempt": 42
        },
        "Other_stats": {
          "Total_fumbles": 5,
          "Average_fumbles": 19.2,
          "Total_fum_lost": 38,
          "Average_fum_lost": 89.41
        }
      }
    },
    {
      "player_name": "Player 5",
      "player_id": 5,
      "position": "TE",
      "fantasy_stats_PPR": {
        "ADP": 27.47,
        "position_rank": 23,
        "Average_FPTS": 78.87,
        "Total_FPTS": 66.95
      },
      "fantasy_stats_half_ppr": {
        "ADP": 27.47,
        "position_rank": 23,
        "Average_FPTS": 78.87,
        "Total_FPTS": 66.95
      },
      "fantasy_stats_standard": {
        "ADP": 27.47,
        "position_rank": 23,
        "Average_FPTS": 78.87,
        "Total_FPTS": 66.95
      },
      "fantasy_stats_dynasty": {
        "ADP": 27.47,
        "position_rank": 23,
        "Average_FPTS": 78.87,
        "Total_FPTS": 66.95
      },
      "football_stats_2024": {
        "current_team": "Cowboys",
        "age": 24,
        "Passing_stats": {
          "Total_Completions": 63,
          "Total_Attempts": 82,
          "Total_Pass_Yards": 3794,
          "Total_Pass_TD": 40,
          "Total_Int": 9,
          "Average_Completions": 72.31,
          "Average_Attempts": 82.26,
          "Average_Pass_Yards": 5.86,
          "Average_Pass_TD": 5.74,
          "Average_Int": 36.59,
          "total_sacks": 76,
          "total_sack_yards": 33,
          "average_sacks": 2.5,
          "average_sack_yards": 10.76
        },
        "Receiving_stats": {
          "Total_Targets": 89,
          "Total_receptions": 29,
          "Total_yards": 64,
          "Total_tds": 40,
          "Average_YPT": 2.96,
          "Average_YPC": 91.66,
          "Average_Targets": 40.07,
          "Average_receptions": 80.07,
          "Average_yards": 11.05,
          "Average_tds": 18.86
        },
        "Rushing_stats": {
          "Total_Attempts": 46,
          "Total_Yards": 99,
          "Total_Rush_TD": 61,
          "Average_Attempts": 11.75,
          "Average_Yards": 23.85,
          "Average_YPC": 5.27,
          "Average_Rush_TD": 47.2
        },
        "Defense_stats": {
          "Total_points_allowed": 15,
          "Total_sacks": 37,
          "Total_fumble_recovery": 91,
          "Total_forced_fumbles": 46,
          "Total_int": 30,
          "Total_td": 21,
          "Total_saftey": 17,
          "Total_blocked_kicks": 20,
          "Total_yards_allowed": 31,
          "Average_points_allowed": 68.45,
          "Average_sacks": 89.24,
          "Average_fumble_recovery": 43.31,
          "Average_forced_fumbles": 67.35,
          "Average_int": 30.75,
          "Average_td": 73.82,
          "Average_saftey": 4.25,
          "Average_blocked_kicks": 81.34,
          "Average_yards_allowed": 31.59
        },
        "Kicking_stats": {
          "Total_FG_made": 50,
          "Total_FG_attempt": 29,
          "Total_FG_30-39": 22,
          "Total_FG_40-49": 53,
          "Total_FG_50+": 86,
          "Total_XP_made": 42,
          "Total_XP_attempt": 33
        },
        "Other_stats": {
          "Total_fumbles": 96,
          "Average_fumbles": 26.03,
          "Total_fum_lost": 32,
          "Average_fum_lost": 19.5
        }
      }
    },
    {
      "player_name": "Player 6",
      "player_id": 6,
      "position": "WR",
      "fantasy_stats_PPR": {
        "ADP": 32.23,
        "position_rank": 2,
        "Average_FPTS": 70.16,
        "Total_FPTS": 75.73
      },
      "fantasy_stats_half_ppr": {
        "ADP": 32.23,
        "position_rank": 2,
        "Average_FPTS": 70.16,
        "Total_FPTS": 75.73
      },
      "fantasy_stats_standard": {
        "ADP": 32.23,
        "position_rank": 2,
        "Average_FPTS": 70.16,
        "Total_FPTS": 75.73
      },
      "fantasy_stats_dynasty": {
        "ADP": 32.23,
        "position_rank": 2,
        "Average_FPTS": 70.16,
        "Total_FPTS": 75.73
      },
      "football_stats_2024": {
        "current_team": "Ravens",
        "age": 22,
        "Passing_stats": {
          "Total_Completions": 75,
          "Total_Attempts": 93,
          "Total_Pass_Yards": 2405,
          "Total_Pass_TD": 14,
          "Total_Int": 5,
          "Average_Completions": 85.84,
          "Average_Attempts": 45.42,
          "Average_Pass_Yards": 13.3,
          "Average_Pass_TD": 10.47,
          "Average_Int": 90.26,
          "total_sacks": 38,
          "total_sack_yards": 80,
          "average_sacks": 92.61,
          "average_sack_yards": 84.32
        },
        "Receiving_stats": {
          "Total_Targets": 63,
          "Total_receptions": 59,
          "Total_yards": 83,
          "Total_tds": 72,
          "Average_YPT": 9.44,
          "Average_YPC": 98.92,
          "Average_Targets": 18.89,
          "Average_receptions": 33.09,
          "Average_yards": 26.0,
          "Average_tds": 13.58
        },
        "Rushing_stats": {
          "Total_Attempts": 67,
          "Total_Yards": 43,
          "Total_Rush_TD": 2,
          "Average_Attempts": 97.74,
          "Average_Yards": 34.61,
          "Average_YPC": 30.77,
          "Average_Rush_TD": 47.56
        },
        "Defense_stats": {
          "Total_points_allowed": 81,
          "Total_sacks": 3,
          "Total_fumble_recovery": 14,
          "Total_forced_fumbles": 17,
          "Total_int": 74,
          "Total_td": 77,
          "Total_saftey": 31,
          "Total_blocked_kicks": 0,
          "Total_yards_allowed": 68,
          "Average_points_allowed": 87.94,
          "Average_sacks": 23.45,
          "Average_fumble_recovery": 58.34,
          "Average_forced_fumbles": 48.46,
          "Average_int": 55.93,
          "Average_td": 20.95,
          "Average_saftey": 9.95,
          "Average_blocked_kicks": 53.28,
          "Average_yards_allowed": 10.98
        },
        "Kicking_stats": {
          "Total_FG_made": 26,
          "Total_FG_attempt": 100,
          "Total_FG_30-39": 12,
          "Total_FG_40-49": 57,
          "Total_FG_50+": 56,
          "Total_XP_made": 76,
          "Total_XP_attempt": 89
        },
        "Other_stats": {
          "Total_fumbles": 87,
          "Average_fumbles": 45.64,
          "Total_fum_lost": 17,
          "Average_fum_lost": 36.06
        }
      }
    },
    {
      "player_name": "Player 7",
      "player_id": 7,
      "position": "RB",
      "fantasy_stats_PPR": {
        "ADP": 96.53,
        "position_rank": 25,
        "Average_FPTS": 66.92,
        "Total_FPTS": 18.55
      },
      "fantasy_stats_half_ppr": {
        "ADP": 96.53,
        "position_rank": 25,
        "Average_FPTS": 66.92,
        "Total_FPTS": 18.55
      },
      "fantasy_stats_standard": {
        "ADP": 96.53,
        "position_rank": 25,
        "Average_FPTS": 66.92,
        "Total_FPTS": 18.55
      },
      "fantasy_stats_dynasty": {
        "ADP": 96.53,
        "position_rank": 25,
        "Average_FPTS": 66.92,
        "Total_FPTS": 18.55
      },
      "football_stats_2024": {
        "current_team": "Dolphins",
        "age": 26,
        "Passing_stats": {
          "Total_Completions": 0,
          "Total_Attempts": 7,
          "Total_Pass_Yards": 3911,
          "Total_Pass_TD": 22,
          "Total_Int": 13,
          "Average_Completions": 94.87,
          "Average_Attempts": 5.05,
          "Average_Pass_Yards": 72.93,
          "Average_Pass_TD": 70.79,
          "Average_Int": 84.58,
          "total_sacks": 55,
          "total_sack_yards": 33,
          "average_sacks": 25.45,
          "average_sack_yards": 33.55
        },
        "Receiving_stats": {
          "Total_Targets": 87,
          "Total_receptions": 53,
          "Total_yards": 67,
          "Total_tds": 80,
          "Average_YPT": 14.6,
          "Average_YPC": 50.38,
          "Average_Targets": 59.15,
          "Average_receptions": 78.1,
          "Average_yards": 18.51,
          "Average_tds": 98.14
        },
        "Rushing_stats": {
          "Total_Attempts": 94,
          "Total_Yards": 9,
          "Total_Rush_TD": 35,
          "Average_Attempts": 26.13,
          "Average_Yards": 77.34,
          "Average_YPC": 78.85,
          "Average_Rush_TD": 47.16
        },
        "Defense_stats": {
          "Total_points_allowed": 89,
          "Total_sacks": 32,
          "Total_fumble_recovery": 88,
          "Total_forced_fumbles": 59,
          "Total_int": 82,
          "Total_td": 79,
          "Total_saftey": 37,
          "Total_blocked_kicks": 71,
          "Total_yards_allowed": 17,
          "Average_points_allowed": 66.96,
          "Average_sacks": 93.07,
          "Average_fumble_recovery": 18.92,
          "Average_forced_fumbles": 34.05,
          "Average_int": 29.38,
          "Average_td": 51.4,
          "Average_saftey": 76.88,
          "Average_blocked_kicks": 69.53,
          "Average_yards_allowed": 72.79
        },
        "Kicking_stats": {
          "Total_FG_made": 82,
          "Total_FG_attempt": 94,
          "Total_FG_30-39": 22,
          "Total_FG_40-49": 25,
          "Total_FG_50+": 0,
          "Total_XP_made": 57,
          "Total_XP_attempt": 85
        },
        "Other_stats": {
          "Total_fumbles": 78,
          "Average_fumbles": 22.99,
          "Total_fum_lost": 85,
          "Average_fum_lost": 56.94
        }
      }
    },
    {
      "player_name": "Player 8",
      "player_id": 8,
      "position": "QB",
      "fantasy_stats_PPR": {
        "ADP": 66.55,
        "position_rank": 49,
        "Average_FPTS": 35.07,
        "Total_FPTS": 34.25
      },
      "fantasy_stats_half_ppr": {
        "ADP": 66.55,
        "position_rank": 49,
        "Average_FPTS": 35.07,
        "Total_FPTS": 34.25
      },
      "fantasy_stats_standard": {
        "ADP": 66.55,
        "position_rank": 49,
        "Average_FPTS": 35.07,
        "Total_FPTS": 34.25
      },
      "fantasy_stats_dynasty": {
        "ADP": 66.55,
        "position_rank": 49,
        "Average_FPTS": 35.07,
        "Total_FPTS": 34.25
      },
      "football_stats_2024": {
        "current_team": "49ers",
        "age": 26,
        "Passing_stats": {
          "Total_Completions": 40,
          "Total_Attempts": 43,
          "Total_Pass_Yards": 1091,
          "Total_Pass_TD": 14,
          "Total_Int": 2,
          "Average_Completions": 87.47,
          "Average_Attempts": 39.3,
          "Average_Pass_Yards": 19.5,
          "Average_Pass_TD": 55.36,
          "Average_Int": 17.0,
          "total_sacks": 45,
          "total_sack_yards": 21,
          "average_sacks": 83.74,
          "average_sack_yards": 17.12
        },
        "Receiving_stats": {
          "Total_Targets": 32,
          "Total_receptions": 5,
          "Total_yards": 19,
          "Total_tds": 14,
          "Average_YPT": 35.79,
          "Average_YPC": 8.88,
          "Average_Targets": 93.8,
          "Average_receptions": 42.07,
          "Average_yards": 43.11,
          "Average_tds": 31.02
        },
        "Rushing_stats": {
          "Total_Attempts": 100,
          "Total_Yards": 62,
          "Total_Rush_TD": 93,
          "Average_Attempts": 68.9,
          "Average_Yards": 65.88,
          "Average_YPC": 86.33,
          "Average_Rush_TD": 2.1
        },
        "Defense_stats": {
          "Total_points_allowed": 0,
          "Total_sacks": 24,
          "Total_fumble_recovery": 20,
          "Total_forced_fumbles": 8,
          "Total_int": 69,
          "Total_td": 33,
          "Total_saftey": 75,
          "Total_blocked_kicks": 82,
          "Total_yards_allowed": 21,
          "Average_points_allowed": 86.32,
          "Average_sacks": 81.08,
          "Average_fumble_recovery": 13.11,
          "Average_forced_fumbles": 92.81,
          "Average_int": 85.98,
          "Average_td": 95.61,
          "Average_saftey": 93.38,
          "Average_blocked_kicks": 61.46,
          "Average_yards_allowed": 89.98
        },
        "Kicking_stats": {
          "Total_FG_made": 90,
          "Total_FG_attempt": 16,
          "Total_FG_30-39": 33,
          "Total_FG_40-49": 79,
          "Total_FG_50+": 2,
          "Total_XP_made": 65,
          "Total_XP_attempt": 76
        },
        "Other_stats": {
          "Total_fumbles": 52,
          "Average_fumbles": 29.26,
          "Total_fum_lost": 6,
          "Average_fum_lost": 13.66
        }
      }
    },
    {
      "player_name": "Player 9",
      "player_id": 9,
      "position": "K",
      "fantasy_stats_PPR": {
        "ADP": 23.86,
        "position_rank": 3,
        "Average_FPTS": 74.75,
        "Total_FPTS": 99.97
      },
      "fantasy_stats_half_ppr": {
        "ADP": 23.86,
        "position_rank": 3,
        "Average_FPTS": 74.75,
        "Total_FPTS": 99.97
      },
      "fantasy_stats_standard": {
        "ADP": 23.86,
        "position_rank": 3,
        "Average_FPTS": 74.75,
        "Total_FPTS": 99.97
      },
      "fantasy_stats_dynasty": {
        "ADP": 23.86,
        "position_rank": 3,
        "Average_FPTS": 74.75,
        "Total_FPTS": 99.97
      },
      "football_stats_2024": {
        "current_team": "Ravens",
        "age": 28,
        "Passing_stats": {
          "Total_Completions": 52,
          "Total_Attempts": 60,
          "Total_Pass_Yards": 3218,
          "Total_Pass_TD": 22,
          "Total_Int": 11,
          "Average_Completions": 60.19,
          "Average_Attempts": 55.66,
          "Average_Pass_Yards": 31.34,
          "Average_Pass_TD": 39.65,
          "Average_Int": 75.14,
          "total_sacks": 4,
          "total_sack_yards": 66,
          "average_sacks": 66.88,
          "average_sack_yards": 32.63
        },
        "Receiving_stats": {
          "Total_Targets": 23,
          "Total_receptions": 39,
          "Total_yards": 35,
          "Total_tds": 71,
          "Average_YPT": 62.6,
          "Average_YPC": 83.35,
          "Average_Targets": 32.0,
          "Average_receptions": 16.21,
          "Average_yards": 25.7,
          "Average_tds": 47.21
        },
        "Rushing_stats": {
          "Total_Attempts": 49,
          "Total_Yards": 85,
          "Total_Rush_TD": 62,
          "Average_Attempts": 44.36,
          "Average_Yards": 91.44,
          "Average_YPC": 61.79,
          "Average_Rush_TD": 23.68
        },
        "Defense_stats": {
          "Total_points_allowed": 90,
          "Total_sacks": 8,
          "Total_fumble_recovery": 33,
          "Total_forced_fumbles": 73,
          "Total_int": 98,
          "Total_td": 22,
          "Total_saftey": 27,
          "Total_blocked_kicks": 46,
          "Total_yards_allowed": 73,
          "Average_points_allowed": 55.2,
          "Average_sacks": 71.16,
          "Average_fumble_recovery": 60.82,
          "Average_forced_fumbles": 78.19,
          "Average_int": 65.21,
          "Average_td": 4.51,
          "Average_saftey": 1.82,
          "Average_blocked_kicks": 1.06,
          "Average_yards_allowed": 46.67
        },
        "Kicking_stats": {
          "Total_FG_made": 24,
          "Total_FG_attempt": 47,
          "Total_FG_30-39": 46,
          "Total_FG_40-49": 23,
          "Total_FG_50+": 17,
          "Total_XP_made": 83,
          "Total_XP_attempt": 98
        },
        "Other_stats": {
          "Total_fumbles": 88,
          "Average_fumbles": 12.39,
          "Total_fum_lost": 99,
          "Average_fum_lost": 24.62
        }
      }
    },
    {
      "player_name": "Player 10",
      "player_id": 10,
      "position": "K",
      "fantasy_stats_PPR": {
        "ADP": 56.62,
        "position_rank": 21,
        "Average_FPTS": 4.02,
        "Total_FPTS": 47.1
      },
      "fantasy_stats_half_ppr": {
        "ADP": 56.62,
        "position_rank": 21,
        "Average_FPTS": 4.02,
        "Total_FPTS": 47.1
      },
      "fantasy_stats_standard": {
        "ADP": 56.62,
        "position_rank": 21,
        "Average_FPTS": 4.02,
        "Total_FPTS": 47.1
      },
      "fantasy_stats_dynasty": {
        "ADP": 56.62,
        "position_rank": 21,
        "Average_FPTS": 4.02,
        "Total_FPTS": 47.1
      },
      "football_stats_2024": {
        "current_team": "Chiefs",
        "age": 34,
        "Passing_stats": {
          "Total_Completions": 27,
          "Total_Attempts": 60,
          "Total_Pass_Yards": 4020,
          "Total_Pass_TD": 12,
          "Total_Int": 20,
          "Average_Completions": 64.92,
          "Average_Attempts": 10.87,
          "Average_Pass_Yards": 21.84,
          "Average_Pass_TD": 88.4,
          "Average_Int": 84.7,
          "total_sacks": 69,
          "total_sack_yards": 87,
          "average_sacks": 60.32,
          "average_sack_yards": 38.14
        },
        "Receiving_stats": {
          "Total_Targets": 58,
          "Total_receptions": 99,
          "Total_yards": 64,
          "Total_tds": 61,
          "Average_YPT": 86.14,
          "Average_YPC": 44.72,
          "Average_Targets": 55.46,
          "Average_receptions": 38.97,
          "Average_yards": 46.98,
          "Average_tds": 41.33
        },
        "Rushing_stats": {
          "Total_Attempts": 70,
          "Total_Yards": 44,
          "Total_Rush_TD": 3,
          "Average_Attempts": 39.23,
          "Average_Yards": 89.54,
          "Average_YPC": 93.89,
          "Average_Rush_TD": 45.05
        },
        "Defense_stats": {
          "Total_points_allowed": 18,
          "Total_sacks": 27,
          "Total_fumble_recovery": 53,
          "Total_forced_fumbles": 37,
          "Total_int": 4,
          "Total_td": 45,
          "Total_saftey": 43,
          "Total_blocked_kicks": 41,
          "Total_yards_allowed": 15,
          "Average_points_allowed": 50.59,
          "Average_sacks": 1.95,
          "Average_fumble_recovery": 50.03,
          "Average_forced_fumbles": 34.73,
          "Average_int": 80.34,
          "Average_td": 99.93,
          "Average_saftey": 94.6,
          "Average_blocked_kicks": 38.23,
          "Average_yards_allowed": 58.37
        },
        "Kicking_stats": {
          "Total_FG_made": 14,
          "Total_FG_attempt": 15,
          "Total_FG_30-39": 90,
          "Total_FG_40-49": 87,
          "Total_FG_50+": 71,
          "Total_XP_made": 72,
          "Total_XP_attempt": 73
        },
        "Other_stats": {
          "Total_fumbles": 87,
          "Average_fumbles": 86.57,
          "Total_fum_lost": 7,
          "Average_fum_lost": 10.12
        }
      }
    }
  ]
   // Filtered list to be used in the view
   filteredDraftOptions: DraftOptions[] = [];


   //It's a special method automatically called when the class is instantiated. 
   constructor() {
     // Initially show no player
   }

 
   filterByName(name: string): void {
    console.log('Filtering by:', name);  // Debug line
    const search = name.trim().toLowerCase();
    if (!search) {
      this.filteredDraftOptions = this.draftOptionList;
    } else {
      this.filteredDraftOptions = this.draftOptionList.filter(option =>
        option.player_name.toLowerCase().includes(search)
      );
    }
  }
  
}