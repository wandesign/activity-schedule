# Activity Schedule

A responsive activity schedule interface built with React + Vite.

## Requirements

- Node.js 18+
- npm 9+

## Setup

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Notes

- Data is loaded from `src/data/schedule.json` — no API calls, no hardcoded content
- Day navigation resets filters on tab change
- Fully booked sessions show a pink badge; booking links are disabled for those sessions
- Mobile-first responsive layout: 1 → 2 → 3 → 4 columns as viewport grows

## Components

### `App.jsx`
Root component. Holds all state

### `components/DayNav.jsx`
Horizontal scrollable day picker. Renders a sliding strip of day buttons with prev/next arrow controls.

### `components/Filters.jsx`
Two dropdown selects for filtering by activity type and location. 

### `components/ActivityGrid.jsx`
Renders the filtered list of activities as a responsive CSS grid. Shows an empty state message when no activities match the current filters.

### `components/ActivityCard.jsx`
Displays a single activity as a clickable card linking to its booking URL (opens in a new tab). Shows the time range, activity name, location, type, and a spaces/fully-booked badge.
