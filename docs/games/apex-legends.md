# Apex Legends Architecture (Hub Entry)

Route target: `/game/apex-legends` (slug inferred from dashboard title)

Status: 🚧 Not yet implemented (catalog entry only)

> Note: This document describes the current in-app hub entry and intended internal architecture pattern, not the external proprietary game implementation.

## UI Composition

Current behavior:

- Listed in `src/pages/Dashboard.jsx` with:
  - title: `Apex Legends`
  - tag: `Shooter`
  - icon: `🎯`
- Route currently resolves to generic fallback details page in `src/pages/GameDetails.jsx`

Planned dedicated composition (if/when in-hub mode is built):

1. Shooter-mode landing panel (mode select / matchmaking mock)
2. Profile and performance cards
3. Session start controls
4. Optional replay/summary views

## Functionalities

Current:

- Catalog and routing placeholder only

Planned functional contract (hub-side mini-mode pattern):

- Fast action-session loop
- Hit/target tracking events
- Combo/accuracy evaluation
- End-of-session performance grading

## Features

Current:

- Included in game catalog and nav route pattern

Planned:

- Shooter-themed UI module
- Lightweight local gameplay mode (if implemented)
- Match summary and stat snapshot
- Share/export-ready session summary card

## Score Management

Current state:

- **Not implemented in gameplay logic yet**
- Card value in dashboard is static metadata

Planned score model:

- Composite score from eliminations, accuracy, survival/time
- Optional bonus multipliers for streaks/objectives
- Best run metrics stored locally
- Per-session summary with historical best comparison

## Implementation Hook Points

Suggested files once implementation starts:

- `src/components/Games/ApexHub/ApexHubContainer.jsx`
- `src/components/Games/ApexHub/useApexHubLogic.js`
- Route branch in `src/pages/GameDetails.jsx` for `/game/apex-legends`
