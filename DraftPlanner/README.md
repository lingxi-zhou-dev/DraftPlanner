# DraftPlanner

This project uses Angular CLI

## Real Data Workflow

### Primary Source
DraftPlanner now uses a generated JSON dataset at public/assets/data/players-live.json.
The dataset is produced by a Python script that pulls real NFL data from nfl_data_py.

### Regenerate Player Data
- First time only, set up the local Python environment:
  npm run data:setup
- Every time you want fresh data, run:
  npm run data:refresh

The refresh command will also bootstrap the local Python environment if it has not been set up yet.

This writes fresh player data that the Angular app loads on startup.

### Runtime Fallback
If players-live.json is missing or fails to load, the app automatically falls back to the local CSV snapshots in public/assets/data.

