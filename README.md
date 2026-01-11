# Draft Planner

Draft Planner is an Angular and TypeScript-based application designed for Fantasy Football enthusiasts to efficiently plan and organize their drafts. The app provides a user-friendly interface to manage players and draft selections in a structured way.

# Current Features

Players Library: Browse and view available players.

Drag-and-Drop Draft Area: Easily organize draft picks with a drag-and-drop interface.

Backup Area: Save and restore draft picks to prevent data loss.

Component-Based Architecture: Designed for reusability and efficient management of UI components.

# How Player Data Works

### Data Source
DraftPlanner uses the **Sleeper API** to fetch real-time NFL player data and ADP (Average Draft Position) rankings. 

### Data Update
- **On App Load**: All player data is fetched and cached when you open the app
- **Manual Refresh**: Click the **Refresh** button to get the latest ADP rankings and stats during your draft
- **No Limits**: Refresh as many times as you want—Sleeper's free API has no rate limits

### Data Caching
When app is opened, all players are loaded from the API once and stored in the component's memory.

### Performance Improvements
- **Virtual Scrolling** - Only 8-10 visible player cards are rendered at a time
- **Change Detection** - Only updates the screen when data actually changes 
- **Card Reuse** - Reuses existing player cards instead of recreating them
- **Server/Client Separation** - API calls happen in the browser, not on the server

### If the API is not available
The app automatically falls back to local **CSV data** (2024 season stats)

# Future Plans
Player Trading: Enable in-season player trading functionality.

# Technologies Used

TypeScript

Angular

HTML, CSS, and modern frontend practices
<img width="1470" height="836" alt="01112026" src="https://github.com/user-attachments/assets/0303e9df-4b12-4907-ad21-4c2cfb2534c6" />
