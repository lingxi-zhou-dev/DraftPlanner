// draft-options.ts is used for building the data interface for the draft options

export interface DraftOptions {
    "player":{
        "player_name": string,
        "player_id": number,
        "position": string,
        "fantasy_stats_PPR": {
            "ADP": number,
            "position_rank": number,
            "Average_FPTS": number,
            "Total_FPTS": number
        },
        "fantasy_stats_half_ppr": {
            "ADP": number,
            "position_rank": number,
            "Average_FPTS": number,
            "Total_FPTS": number
        },
        "fantasy_stats_standard": {
            "ADP": number,
            "position_rank": number,
            "Average_FPTS": number,
            "Total_FPTS": number
        },
        "fantasy_stats_dynasty": {
            "ADP": number,
            "position_rank": number,
            "Average_FPTS": number,
            "Total_FPTS": number
        },
        "football_stats_2024": {
            "current_team": string,
            "age": number,
            "Passing_stats":{
                "Total_Completions": number,
                "Total_Attempts": number,
                "Total_Pass_Yards": number,
                "Total_Pass_TD": number,
                "Total_Int": number,
                "Average_Completions": number,
                "Average_Attempts": number,
                "Average_Pass_Yards": number,
                "Average_Pass_TD": number,
                "Average_Int": number,
                "total_sacks": number,
                "total_sack_yards": number,
                "average_sacks": number,
                "average_sack_yards": number
            },
            "Receiving_stats": {
                "Total_Targets": number,
                "Total_receptions": number,
                "Total_yards": number,
                "Total_tds": number,
                "Average_YPT": number,
                "Average_YPC": number,
                "Average_Targets": number,
                "Average_receptions": number,
                "Average_yards": number,
                "Average_tds": number
            },
            "Rushing_stats": {
                "Total_Attempts": number,
                "Total_Yards": number,
                "Total_Rush_TD": number,
                "Average_Attempts": number,
                "Average_Yards": number,
                "Average_YPC": number,
                "Average_Rush_TD": number
            },
            "Defense_stats":{
                "Total_points_allowed": number,
                "Total_sacks": number,
                "Total_fumble_recovery": number,
                "Total_forced_fumbles": number,
                "Total_int": number,
                "Total_td": number,
                "Total_saftey": number,
                "Total_blocked_kicks": number,
                "Total_yards_allowed": number,
                "Average_points_allowed": number,
                "Average_sacks": number,
                "Average_fumble_recovery": number,
                "Average_forced_fumbles": number,
                "Average_int": number,
                "Average_td": number,
                "Average_saftey": number,
                "Average_blocked_kicks": number,
                "Average_yards_allowed": number
            },
            "Kicking_stats":{
                "Total_FG_made": number,
                "Total_FG_attempt": number,
                "Total_FG_30-39": number,
                "Total_FG_40-49": number,
                "Total_FG_50+": number,
                "Total_XP_made": number,
                "Total_XP_attempt": number
            },
            "Other_stats": {
                "Total_fumbles": number,
                "Average_fumbles": number,
                "Total_fum_lost": number,
                "Average_fum_lost": number           
            }        
        }
    }
    }
