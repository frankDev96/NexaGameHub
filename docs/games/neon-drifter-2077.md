# Neon Drifter 2077 Fallback Page Architecture

Route behavior: current fallback for non-`snake-retro` `:id` values in `src/pages/GameDetails.jsx`

Status: ✅ Implemented as a generic details-page shell (not a dedicated playable game module)

## UI Composition

The fallback page includes:

1. Hero section:
   - city background image + layered gradients
   - game label and title
   - main action buttons (Play Now, Add to Library, Share)
2. Stat cards:
   - total playtime
   - achievements progress
   - current level
3. Update feed cards
4. Similar games grid (reusing `GameCard`)
5. Metadata sidebar (publisher, developer, release date, tags)

Layout wrapper:

- Uses `AppLayout`
- Responsive split: main content + right sidebar on larger screens

## Functionalities

Current supported functionality:

- Serves as route-safe fallback UI for unimplemented game IDs
- Provides discoverability and visual continuity
- Reuses card components for catalog consistency

Not currently supported:

- Real gameplay runtime inside this page
- Dynamic per-game content binding by ID

## Features

- Highly visual cyber-themed details experience
- Structured sections for marketing-style game presentation
- Reusable presentation blocks for future game pages
- Stable user experience while dedicated games are under development

## Score Management

Current state:

- **No runtime score system implemented for this fallback page**
- Displayed stats are static presentational values

Future direction:

- Replace fallback values with per-game dynamic data once each game is implemented
- Add optional global player profile score summary if needed

## Migration Path (Recommended)

As new games are implemented, convert fallback routing into explicit branches:

1. Add ID-specific branch in `GameDetails.jsx`
2. Mount dedicated game container component
3. Move static text/stats into game-owned config or data module
4. Keep fallback branch only for unknown IDs
