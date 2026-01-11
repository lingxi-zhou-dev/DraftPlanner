# DraftPlanner

This project uses Angular CLI

## How Player Data Works

### Data Source
DraftPlanner uses the **Sleeper API** to fetch real-time NFL player data and ADP (Average Draft Position) rankings. You get access to ~1,200 current NFL players with up-to-date 2024 statistics.

### When Does It Update?
- **On App Load**: All player data is fetched and cached when you open the app
- **Manual Refresh**: Click the **Refresh** button to get the latest ADP rankings and stats during your draft
- **No Limits**: Refresh as many times as you want—Sleeper's free API has no rate limits

### If the API is not available
The app automatically falls back to local **CSV data** (2024 season stats) so you can still draft. Click Refresh when the API is back online to sync fresh rankings.

