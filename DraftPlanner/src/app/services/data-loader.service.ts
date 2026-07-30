import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { DraftOptionsInterface } from '../draft-options.interface';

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
  private readonly generatedDataPath = 'assets/data/players-live.json';

  constructor(private http: HttpClient) {}

  /**
   * Load generated live dataset first, then fall back to local CSV files.
   */
  loadAllPlayerData(): Observable<DraftOptionsInterface[]> {
    return this.loadGeneratedData().pipe(
      catchError(error => {
        console.warn('Generated live dataset was not available, using local CSV fallback.', error);
        return this.loadAllPlayerDataFromCsv();
      })
    );
  }

  private loadGeneratedData(): Observable<DraftOptionsInterface[]> {
    return this.http.get<DraftOptionsInterface[]>(this.generatedDataPath).pipe(
      map(data => Array.isArray(data) ? data : []),
      map(data => data.filter(player => !!player?.player_name && !!player?.position))
    );
  }

  private loadAllPlayerDataFromCsv(): Observable<DraftOptionsInterface[]> {
    const requests = this.csvFiles.map(file => this.loadCSV(file.path, file.position));
    return forkJoin(requests).pipe(map(results => results.flat()));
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
    const headers = this.parseCsvLine(headerLine).map(h => h.trim());
    
    const players: DraftOptionsInterface[] = [];
    let playerId = 1;

    // Parse data rows
    for (let i = dataStartIndex; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values = this.parseCsvLine(line).map(v => v.trim());
      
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

  private parseCsvLine(line: string): string[] {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        inQuotes = !inQuotes;
        continue;
      }

      if (char === ',' && !inQuotes) {
        values.push(current);
        current = '';
        continue;
      }

      current += char;
    }

    values.push(current);
    return values;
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
