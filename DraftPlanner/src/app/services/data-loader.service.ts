import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import Papa from 'papaparse';
import { DraftOptionsInterface } from '../draft-options.interface';

interface RawPlayerRow {
  [key: string]: string | number;
}

interface APIPlayerResponse {
  playerName?: string;
  nflTeam?: string;
  position?: string;
  nflID?: string;
  stats?: Record<string, any>;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class DataLoaderService {
  private csvFiles = [
    { path: 'assets/data/2024 Season QB Dataset.csv', position: 'QB' },
    { path: 'assets/data/2024 Season RB Dataset.csv', position: 'RB' },
    { path: 'assets/data/2024 Season WR Dataset.csv', position: 'WR' },
    { path: 'assets/data/2024 Season TE Dataset.csv', position: 'TE' },
    { path: 'assets/data/2024 Season K Dataset.csv', position: 'K' },
    { path: 'assets/data/2024 Season Def Dataset.csv', position: 'DEF' }
  ];

  // RapidAPI credentials for Tank01 NFL API
  private readonly RAPID_API_HOST = 'tank01-nfl-live-in-game-real-time-statistics-nfl.p.rapidapi.com';
  private readonly RAPID_API_KEY = '03c336fb86mshb3a9deed197b860p1e12a4jsn90e8b418d564';
  private readonly RAPID_API_BASE_URL = `https://${this.RAPID_API_HOST}`;

  // Sleeper API endpoints (free, no auth required)
  private readonly SLEEPER_API_BASE_URL = 'https://api.sleeper.app/v1';

  constructor(private http: HttpClient) {}

  /**
   * Load player data from static CSV files (Local/Offline option)
   * Uncomment in search.component.ts loadPlayerData() to use this instead of Sleeper API
   * Data is stale (2024 season) but works offline
   */
  loadAllPlayerData(): Observable<DraftOptionsInterface[]> {
    const requests = this.csvFiles.map(file => 
      this.loadCSV(file.path, file.position)
    );
    
    return forkJoin(requests).pipe(
      map(results => results.flat())
    );
  }

  /**
   * Load player data from RapidAPI Tank01 NFL Live Statistics
   * This provides real-time, up-to-date player information
   */
  loadAllPlayerDataFromAPI(): Observable<DraftOptionsInterface[]> {
    // For now, we'll load a sample of players. In production, you'd paginate through all players
    const positions = ['QB', 'RB', 'WR', 'TE', 'K', 'DEF'];
    const playerSearches = [
      'Patrick Mahomes',
      'Josh Allen',
      'Christian McCaffrey',
      'Derrick Henry',
      'Travis Kelce',
      'Tyreek Hill',
      'Jalen Hurts',
      'Justin Herbert'
    ];

    // Make requests for multiple players
    const requests = playerSearches.map(playerName =>
      this.getPlayerInfoFromAPI(playerName)
    );

    return forkJoin(requests).pipe(
      map(results => {
        // Filter out nulls and flatten results
        return results.filter(p => p !== null).flat();
      }),
      catchError(error => {
        console.error('Error loading from RapidAPI:', error);
        // Fallback to CSV if API fails
        return this.loadAllPlayerData();
      })
    );
  }

  /**
   * Load player data from Sleeper API
   * Free tier, no rate limits, returns all ~1,200 NFL players in a single call
   * Best option for draft day and season updates
   */
  loadAllPlayerDataFromSleeper(): Observable<DraftOptionsInterface[]> {
    const playersUrl = `${this.SLEEPER_API_BASE_URL}/players/nfl`;
    const adpUrl = `${this.SLEEPER_API_BASE_URL}/adp/ppr`; // Fixed: removed /nfl

    console.time('⏱️ Sleeper API Load Time');
    
    // Fetch both players and ADP data in parallel
    return forkJoin({
      players: this.http.get<Record<string, any>>(playersUrl).pipe(
        catchError(error => {
          console.error('Error fetching Sleeper players:', error);
          return of({});
        })
      ),
      adp: this.http.get<Record<string, number>>(adpUrl).pipe(
        catchError(error => {
          console.warn('Could not fetch Sleeper ADP data, using default', error);
          return of({});
        })
      )
    }).pipe(
      map(({ players, adp }) => {
        console.timeEnd('⏱️ Sleeper API Load Time');
        console.time('⏱️ Transform Players');
        const result = this.transformSleeperPlayersToLocal(players as Record<string, any>, adp as Record<string, number>);
        console.timeEnd('⏱️ Transform Players');
        console.log(`✅ Loaded ${result.length} players`);
        return result;
      }),
      catchError(error => {
        console.error('Error loading from Sleeper API, falling back to CSV:', error);
        console.timeEnd('⏱️ Sleeper API Load Time');
        // Fallback to CSV if Sleeper fails
        return this.loadAllPlayerData();
      })
    );
  }

  /**
   * Transform Sleeper API response to DraftOptionsInterface
   */
  private transformSleeperPlayersToLocal(
    sleeperPlayers: Record<string, any>,
    adpData: Record<string, number>
  ): DraftOptionsInterface[] {
    const players: DraftOptionsInterface[] = [];
    let playerIdCounter = 1;

    Object.values(sleeperPlayers).forEach((sleeperPlayer: any) => {
      // Skip if missing critical data
      if (!sleeperPlayer.first_name || !sleeperPlayer.last_name || !sleeperPlayer.position) {
        return;
      }

      const playerName = `${sleeperPlayer.first_name} ${sleeperPlayer.last_name}`;
      const position = sleeperPlayer.position || 'UNKNOWN';
      const team = sleeperPlayer.team || 'N/A';
      
      // Get ADP if available, otherwise default to 0
      const adpValue = adpData[sleeperPlayer.player_id] || 0;
      
      // Extract basic stats from Sleeper response (2024 stats if available)
      const stats = sleeperPlayer.stats || {};

      players.push({
        player_name: playerName,
        player_id: playerIdCounter++,
        position: position,
        fantasy_stats_PPR: {
          ADP: adpValue,
          position_rank: sleeperPlayer.rank || 0,
          Average_FPTS: (stats['fpts_ppr'] || 0) / ((stats['gp'] || 17) || 1), // Per game average
          Total_FPTS: stats['fpts_ppr'] || 0
        },
        fantasy_stats_half_ppr: {
          ADP: adpValue,
          position_rank: sleeperPlayer.rank_half_ppr || sleeperPlayer.rank || 0,
          Average_FPTS: (stats['fpts_half_ppr'] || 0) / ((stats['gp'] || 17) || 1),
          Total_FPTS: stats['fpts_half_ppr'] || 0
        },
        fantasy_stats_standard: {
          ADP: adpValue,
          position_rank: sleeperPlayer.rank_std || sleeperPlayer.rank || 0,
          Average_FPTS: (stats['fpts'] || 0) / ((stats['gp'] || 17) || 1),
          Total_FPTS: stats['fpts'] || 0
        },
        fantasy_stats_dynasty: {
          ADP: adpValue,
          position_rank: sleeperPlayer.rank_dynasty || sleeperPlayer.rank || 0,
          Average_FPTS: (stats['fpts_dynasty'] || stats['fpts_ppr'] || 0) / ((stats['gp'] || 17) || 1),
          Total_FPTS: stats['fpts_dynasty'] || stats['fpts_ppr'] || 0
        },
        football_stats_2024: {
          current_team: team,
          age: sleeperPlayer.age || 0,
          Passing_stats: {
            Total_Completions: stats['pass_cmp'] || 0,
            Total_Attempts: stats['pass_att'] || 0,
            Total_Pass_Yards: stats['pass_yd'] || 0,
            Total_Pass_TD: stats['pass_td'] || 0,
            Total_Int: stats['pass_int'] || 0,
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
            Total_Targets: stats['rec_tar'] || 0,
            Total_receptions: stats['rec'] || 0,
            Total_yards: stats['rec_yd'] || 0,
            Total_tds: stats['rec_td'] || 0,
            Average_YPT: stats['rec_tar'] ? (stats['rec_yd'] || 0) / stats['rec_tar'] : 0,
            Average_YPC: stats['rec'] ? (stats['rec_yd'] || 0) / stats['rec'] : 0,
            Average_Targets: 0,
            Average_receptions: 0,
            Average_yards: 0,
            Average_tds: 0
          },
          Rushing_stats: {
            Total_Attempts: stats['rush_att'] || 0,
            Total_Yards: stats['rush_yd'] || 0,
            Total_Rush_TD: stats['rush_td'] || 0,
            Average_Attempts: 0,
            Average_Yards: 0,
            Average_YPC: stats['rush_att'] ? (stats['rush_yd'] || 0) / stats['rush_att'] : 0,
            Average_Rush_TD: 0
          },
          Defense_stats: {
            Total_points_allowed: 0,
            Total_sacks: stats['sack'] || 0,
            Total_fumble_recovery: stats['fum_rec'] || 0,
            Total_forced_fumbles: stats['fum_force'] || 0,
            Total_int: stats['int'] || 0,
            Total_td: stats['def_td'] || 0,
            Total_saftey: stats['sft'] || 0,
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
            Total_FG_made: stats['fg'] || 0,
            Total_FG_attempt: stats['fga'] || 0,
            'Total_FG_30-39': 0,
            'Total_FG_40-49': 0,
            'Total_FG_50+': 0,
            Total_XP_made: stats['xp'] || 0,
            Total_XP_attempt: stats['xpa'] || 0
          },
          Other_stats: {
            Total_fumbles: stats['fum'] || 0,
            Average_fumbles: 0,
            Total_fum_lost: (stats['fum'] || 0) - (stats['fum_rec'] || 0),
            Average_fum_lost: 0
          }
        }
      });
    });

    return players;
  }

  /**
   * Get individual player info from Tank01 NFL API
   */
  private getPlayerInfoFromAPI(playerName: string): Observable<DraftOptionsInterface | null> {
    const headers = new HttpHeaders({
      'x-rapidapi-host': this.RAPID_API_HOST,
      'x-rapidapi-key': this.RAPID_API_KEY
    });

    const url = `${this.RAPID_API_BASE_URL}/getNFLPlayerInfo`;
    const params = {
      playerName: playerName.toLowerCase().replace(/\s+/g, '_'),
      getStats: 'true'
    };

    return this.http.get<APIPlayerResponse>(url, { 
      headers,
      params
    }).pipe(
      map(response => {
        if (!response || !response.playerName) return null;
        return this.transformAPIResponseToPlayer(response);
      }),
      catchError(error => {
        console.warn(`Could not fetch data for ${playerName}:`, error);
        return of(null); // Continue on error, return null for this player
      })
    );
  }

  /**
   * Transform API response to DraftOptionsInterface
   */
  private transformAPIResponseToPlayer(apiData: APIPlayerResponse): DraftOptionsInterface {
    const position = this.mapAPIPositionToLocal(apiData.position || 'UNKNOWN');
    
    // Extract stats from API response
    const stats = apiData.stats || {};

    return {
      player_name: apiData.playerName || 'Unknown',
      player_id: apiData.nflID ? parseInt(apiData.nflID) : Math.random() * 10000,
      position: position,
      fantasy_stats_PPR: {
        ADP: stats['adp'] || 0,
        position_rank: stats['positionRank'] || 0,
        Average_FPTS: stats['avgFPTS'] || 0,
        Total_FPTS: stats['totalFPTS'] || 0
      },
      fantasy_stats_half_ppr: {
        ADP: stats['adp'] || 0,
        position_rank: stats['positionRank'] || 0,
        Average_FPTS: (stats['avgFPTS'] || 0) * 0.8, // Rough conversion
        Total_FPTS: stats['totalFPTS'] || 0
      },
      fantasy_stats_standard: {
        ADP: stats['adp'] || 0,
        position_rank: stats['positionRank'] || 0,
        Average_FPTS: (stats['avgFPTS'] || 0) * 0.7, // Rough conversion
        Total_FPTS: stats['totalFPTS'] || 0
      },
      fantasy_stats_dynasty: {
        ADP: stats['adp'] || 0,
        position_rank: stats['positionRank'] || 0,
        Average_FPTS: stats['avgFPTS'] || 0,
        Total_FPTS: stats['totalFPTS'] || 0
      },
      football_stats_2024: {
        current_team: apiData.nflTeam || 'Unknown',
        age: stats['age'] || 0,
        Passing_stats: {
          Total_Completions: stats['completions'] || 0,
          Total_Attempts: stats['attempts'] || 0,
          Total_Pass_Yards: stats['passingYards'] || 0,
          Total_Pass_TD: stats['passingTD'] || 0,
          Total_Int: stats['interceptions'] || 0,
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
          Total_Targets: stats['targets'] || 0,
          Total_receptions: stats['receptions'] || 0,
          Total_yards: stats['receivingYards'] || 0,
          Total_tds: stats['receivingTD'] || 0,
          Average_YPT: stats['yardPerTarget'] || 0,
          Average_YPC: stats['yardsPerCatch'] || 0,
          Average_Targets: 0,
          Average_receptions: 0,
          Average_yards: 0,
          Average_tds: 0
        },
        Rushing_stats: {
          Total_Attempts: stats['rushingAttempts'] || 0,
          Total_Yards: stats['rushingYards'] || 0,
          Total_Rush_TD: stats['rushingTD'] || 0,
          Average_Attempts: 0,
          Average_Yards: 0,
          Average_YPC: stats['yardsPerCarry'] || 0,
          Average_Rush_TD: 0
        },
        Defense_stats: {
          Total_points_allowed: stats['pointsAllowed'] || 0,
          Total_sacks: stats['sacks'] || 0,
          Total_fumble_recovery: stats['fumbleRecoveries'] || 0,
          Total_forced_fumbles: stats['forcedFumbles'] || 0,
          Total_int: stats['interceptions'] || 0,
          Total_td: stats['defensiveTD'] || 0,
          Total_saftey: stats['safeties'] || 0,
          Total_blocked_kicks: stats['blockedKicks'] || 0,
          Total_yards_allowed: stats['yardsAllowed'] || 0,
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
          Total_FG_made: stats['fieldGoalsMade'] || 0,
          Total_FG_attempt: stats['fieldGoalsAttempted'] || 0,
          'Total_FG_30-39': 0,
          'Total_FG_40-49': 0,
          'Total_FG_50+': 0,
          Total_XP_made: stats['extraPointsMade'] || 0,
          Total_XP_attempt: stats['extraPointsAttempted'] || 0
        },
        Other_stats: {
          Total_fumbles: stats['fumbles'] || 0,
          Average_fumbles: 0,
          Total_fum_lost: stats['fumblesLost'] || 0,
          Average_fum_lost: 0
        }
      }
    };
  }

  /**
   * Map API position codes to local format
   */
  private mapAPIPositionToLocal(apiPosition: string): string {
    const positionMap: { [key: string]: string } = {
      'QB': 'QB',
      'RB': 'RB',
      'WR': 'WR',
      'TE': 'TE',
      'K': 'K',
      'DEF': 'DEF',
      'D/ST': 'DEF'
    };
    return positionMap[apiPosition.toUpperCase()] || 'UNKNOWN';
  }

  private loadCSV(path: string, position: string): Observable<DraftOptionsInterface[]> {
    return this.http.get(path, { responseType: 'text' }).pipe(
      map(data => this.parseCSV(data, position))
    );
  }

  private parseCSV(csvData: string, position: string): DraftOptionsInterface[] {
    const lines = csvData.split('\n').filter(line => line.trim());
    
    // Skip header rows (first 2 rows contain category headers and column names)
    const headerRowIndex = 1; // Row with actual column names
    const dataStartIndex = 2; // Data starts here
    
    if (lines.length < 3) return [];
    
    // Parse header manually to avoid duplicate column issues
    const headerLine = lines[headerRowIndex];
    const headers = headerLine.split(',').map(h => h.trim());
    
    const players: DraftOptionsInterface[] = [];
    let playerId = 1;

    // Parse data rows
    for (let i = dataStartIndex; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values = line.split(',').map(v => v.trim());
      
      if (!values[0] || !values[1]) continue; // Skip if no Rank or Player name
      
      const rowData: { [key: string]: string } = {};
      headers.forEach((header, index) => {
        rowData[header] = values[index] || '';
      });

      const playerName = this.extractPlayerName(rowData['Player'] || '');
      const adr = parseFloat(rowData['ADP']) || 0;
      const fpts = parseFloat(rowData['FPTS']) || 0;
      const fptsg = parseFloat(rowData['FPTS/G']) || 0;

      players.push({
        player_name: playerName,
        player_id: playerId++,
        position: position,
        fantasy_stats_PPR: {
          ADP: adr,
          position_rank: parseInt(rowData['Rank']) || 0,
          Average_FPTS: fptsg,
          Total_FPTS: fpts
        },
        fantasy_stats_half_ppr: {
          ADP: adr,
          position_rank: parseInt(rowData['Rank']) || 0,
          Average_FPTS: fptsg,
          Total_FPTS: fpts
        },
        fantasy_stats_standard: {
          ADP: adr,
          position_rank: parseInt(rowData['Rank']) || 0,
          Average_FPTS: fptsg,
          Total_FPTS: fpts
        },
        fantasy_stats_dynasty: {
          ADP: adr,
          position_rank: parseInt(rowData['Rank']) || 0,
          Average_FPTS: fptsg,
          Total_FPTS: fpts
        },
        football_stats_2024: {
          current_team: this.extractTeam(rowData['Player'] || ''),
          age: 0,
          Passing_stats: {
            Total_Completions: parseInt(rowData['CMP']) || 0,
            Total_Attempts: parseInt(rowData['ATT']) || 0,
            Total_Pass_Yards: parseInt(rowData['YDS']) || 0,
            Total_Pass_TD: parseInt(rowData['TD']) || 0,
            Total_Int: parseInt(rowData['INT']) || 0,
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
            Total_Targets: parseInt(rowData['TGT']) || 0,
            Total_receptions: parseInt(rowData['REC']) || 0,
            Total_yards: parseInt(rowData['YDS']) || 0,
            Total_tds: parseInt(rowData['TD']) || 0,
            Average_YPT: 0,
            Average_YPC: 0,
            Average_Targets: 0,
            Average_receptions: 0,
            Average_yards: 0,
            Average_tds: 0
          },
          Rushing_stats: {
            Total_Attempts: parseInt(rowData['ATT']) || 0,
            Total_Yards: parseInt(rowData['YDS']) || 0,
            Total_Rush_TD: parseInt(rowData['TD']) || 0,
            Average_Attempts: 0,
            Average_Yards: 0,
            Average_YPC: 0,
            Average_Rush_TD: 0
          },
          Defense_stats: {
            Total_points_allowed: 0,
            Total_sacks: parseInt(rowData['SACKS']) || 0,
            Total_fumble_recovery: 0,
            Total_forced_fumbles: 0,
            Total_int: parseInt(rowData['INT']) || 0,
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
            Total_FG_made: parseInt(rowData['FG']) || 0,
            Total_FG_attempt: 0,
            'Total_FG_30-39': 0,
            'Total_FG_40-49': 0,
            'Total_FG_50+': 0,
            Total_XP_made: parseInt(rowData['XP']) || 0,
            Total_XP_attempt: 0
          },
          Other_stats: {
            Total_fumbles: 0,
            Average_fumbles: 0,
            Total_fum_lost: 0,
            Average_fum_lost: 0
          }
        }
      });
    }

    return players;
  }

  private extractPlayerName(playerString: string): string {
    // Remove team abbreviation in parentheses
    let name = playerString.replace(/\s*\([^)]*\)\s*/g, '').trim();
    
    // Remove special Unicode characters and question marks
    name = name.replace(/[^\x00-\x7F]/g, '').trim();
    
    return name;
  }

  private extractTeam(playerString: string): string {
    // Extract team abbreviation from parentheses
    const match = playerString.match(/\(([^)]*)\)/);
    return match ? match[1] : 'N/A';
  }
}
