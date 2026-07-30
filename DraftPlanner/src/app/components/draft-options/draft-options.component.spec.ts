import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DraftOptionsComponent } from './draft-options.component';

describe('DraftOptionsComponent', () => {
  let component: DraftOptionsComponent;
  let fixture: ComponentFixture<DraftOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DraftOptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DraftOptionsComponent);
    component = fixture.componentInstance;
    component.draftOption = {
      player_name: 'Test Player',
      player_id: 1,
      position: 'QB',
      fantasy_stats_PPR: { ADP: 0, position_rank: 1, Average_FPTS: 0, Total_FPTS: 0 },
      fantasy_stats_half_ppr: { ADP: 0, position_rank: 1, Average_FPTS: 0, Total_FPTS: 0 },
      fantasy_stats_standard: { ADP: 0, position_rank: 1, Average_FPTS: 0, Total_FPTS: 0 },
      fantasy_stats_dynasty: { ADP: 0, position_rank: 1, Average_FPTS: 0, Total_FPTS: 0 },
      football_stats_2024: {
        current_team: 'N/A',
        age: 0,
        Passing_stats: {
          Total_Completions: 0,
          Total_Attempts: 0,
          Total_Pass_Yards: 0,
          Total_Pass_TD: 0,
          Total_Int: 0,
          Average_Completions: 0,
          Average_Attempts: 0,
          Average_Pass_Yards: 0,
          Average_Pass_TD: 0,
          Average_Int: 0,
          total_sacks: 0,
          total_sack_yards: 0,
          average_sacks: 0,
          average_sack_yards: 0
        },
        Receiving_stats: {
          Total_Targets: 0,
          Total_receptions: 0,
          Total_yards: 0,
          Total_tds: 0,
          Average_YPT: 0,
          Average_YPC: 0,
          Average_Targets: 0,
          Average_receptions: 0,
          Average_yards: 0,
          Average_tds: 0
        },
        Rushing_stats: {
          Total_Attempts: 0,
          Total_Yards: 0,
          Total_Rush_TD: 0,
          Average_Attempts: 0,
          Average_Yards: 0,
          Average_YPC: 0,
          Average_Rush_TD: 0
        },
        Defense_stats: {
          Total_points_allowed: 0,
          Total_sacks: 0,
          Total_fumble_recovery: 0,
          Total_forced_fumbles: 0,
          Total_int: 0,
          Total_td: 0,
          Total_saftey: 0,
          Total_blocked_kicks: 0,
          Total_yards_allowed: 0,
          Average_points_allowed: 0,
          Average_sacks: 0,
          Average_fumble_recovery: 0,
          Average_forced_fumbles: 0,
          Average_int: 0,
          Average_td: 0,
          Average_saftey: 0,
          Average_blocked_kicks: 0,
          Average_yards_allowed: 0
        },
        Kicking_stats: {
          Total_FG_made: 0,
          Total_FG_attempt: 0,
          'Total_FG_30-39': 0,
          'Total_FG_40-49': 0,
          'Total_FG_50+': 0,
          Total_XP_made: 0,
          Total_XP_attempt: 0
        },
        Other_stats: {
          Total_fumbles: 0,
          Average_fumbles: 0,
          Total_fum_lost: 0,
          Average_fum_lost: 0
        }
      }
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
