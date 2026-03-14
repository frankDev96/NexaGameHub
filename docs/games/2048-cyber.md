# 2048: Cyber Architecture

Route target: `/game/2048-cyber` (slug inferred from dashboard title)

Status: 🚧 Not yet implemented (catalog entry only)

## UI Composition

Current behavior:

- Listed in `src/pages/Dashboard.jsx` as a game card with:
  - title: `2048: Cyber`
  - tag: `Puzzle`
  - icon: `🧩`
  - high score label shown in card metadata
- Route currently falls through to generic details layout in `src/pages/GameDetails.jsx`

Planned dedicated composition:

1. Puzzle board container (4x4 base grid)
2. Score + best-score HUD
3. New game / undo / restart actions
4. End-state modals (win/lose)
5. Keyboard + touch swipe support

## Functionalities

Current:

- Discovery/catalog visibility only
- No dedicated puzzle engine yet

Planned functional contract:

- Tile merge mechanics by directional moves
- Random tile spawn after valid move
- Move validity checks and no-op prevention
- Win condition (tile threshold) and lose condition (no valid moves)
- Persisted best score (local storage)

## Features

Current:

- Appears in popular games listing
- Accessible through existing dynamic route path

Planned:

- Cyber-themed tile visuals and transitions
- Responsive board scaling
- Input parity across desktop and mobile
- Optional animation speed setting

## Score Management

Current state:

- **Not implemented in gameplay logic yet**
- Card shows a static high-score value from dashboard data only

Planned score model:

- Runtime score accumulates from merge values
- Best score persisted locally
- HUD displays both current and best
- Score resets on new game, best persists

## Implementation Hook Points

Suggested files once implementation starts:

- `src/components/Games/Cyber2048/Cyber2048Container.jsx`
- `src/components/Games/Cyber2048/useCyber2048Logic.js`
- Optional animation layer component(s)
- Route branch in `src/pages/GameDetails.jsx` for `/game/2048-cyber`
