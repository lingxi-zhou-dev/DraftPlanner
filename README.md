# Draft Planner

Draft Planner is an Angular and TypeScript-based application designed for Fantasy Football enthusiasts to efficiently plan and organize their drafts. The app provides a user-friendly interface to manage players and draft selections in a structured way.

# Current Features

Players Library: Browse and view available players.

Drag-and-Drop Draft Area: Easily organize draft picks with a drag-and-drop interface.

Backup Area: Save and restore draft picks to prevent data loss.

Component-Based Architecture: Designed for reusability and efficient management of UI components.

# How Player Data Works

### Data Source
DraftPlanner uses the **Sleeper API** to fetch real-time NFL player data and ADP (Average Draft Position) rankings. You get access to ~1,200 current NFL players with up-to-date 2024 statistics.

### When Does It Update?
- **On App Load**: All player data is fetched and cached when you open the app
- **Manual Refresh**: Click the **Refresh** button to get the latest ADP rankings and stats during your draft
- **No Limits**: Refresh as many times as you want—Sleeper's free API has no rate limits

### Data Caching (How It Works Behind the Scenes)
When you open the app, all players are loaded from the API **once** and stored in the component's memory. Here's why this is fast:
- **Search instantly** - Type a player name to filter the cached list (no API call needed)
- **No duplicate loads** - The same 11K+ players stay in memory until you click Refresh
- **Click Refresh anytime** - Reload from the API to get updated ADP rankings without leaving the app
- **Offline capable** - If the API goes down, your cached data is still there until you refresh

### Performance Improvements (Why It's Smooth)
The app uses several tricks to stay fast and responsive:
- **Virtual Scrolling** - Only ~8-10 visible player cards are rendered in the DOM at a time (even though 11K+ exist)
- **Smart Change Detection** - Angular only updates the screen when data actually changes (not on every event)
- **Card Reuse** - When you filter/search, Angular reuses existing player cards instead of recreating them
- **Server/Client Separation** - API calls happen in the browser, not on the server (prevents hydration issues)

### If the API is not available
The app automatically falls back to local **CSV data** (2024 season stats) so you can still draft. Click Refresh when the API is back online to sync fresh rankings.

# Future Plans
Player Trading: Enable in-season player trading functionality.

# Technologies Used

TypeScript

Angular

HTML, CSS, and modern frontend practices
