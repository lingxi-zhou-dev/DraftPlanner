# Draft Planner

Draft Planner is a fantasy football draft planning app built with Angular and TypeScript. It helps users organize player pools, manage draft picks, and compare available options through a simple drag-and-drop experience.

## What the app does

- Browse and search fantasy football players
- Build and rearrange draft picks visually
- Save draft state in a backup area
- Load player data from local datasets and refresh it with the included Python export workflow

## Project structure

The Angular application lives in the DraftPlanner subdirectory:

- DraftPlanner/src/app - Angular components, routes, and services
- DraftPlanner/public/assets/data - local player datasets in CSV and JSON format
- DraftPlanner/scripts - Python scripts for preparing and exporting NFL data

## Getting started

### 1. Install dependencies

From the project root, install the Angular app dependencies:

```bash
cd DraftPlanner
npm install
```

### 2. Set up the data environment

The project includes a Python workflow for refreshing datasets:

```bash
cd DraftPlanner
npm run data:setup
```

### 3. Run the app locally

```bash
cd DraftPlanner
npm start
```

Then open the local Angular dev server in your browser.

## Useful scripts

- npm start - start the Angular development server
- npm run build - build the app for production
- npm run test - run the Angular test suite
- npm run data:refresh - create or refresh the Python environment and export the latest dataset

## Data workflow

Player data is stored locally in the public assets folder and can be refreshed using the Python export script. This makes it easy to work offline or test with packaged datasets.

## Tech stack

- Angular 19
- TypeScript
- SCSS
- Python for data export and preparation

