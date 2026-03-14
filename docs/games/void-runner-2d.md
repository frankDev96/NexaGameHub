# Void Runner 2D Architecture

Route target: `/game/void-runner-2d` (slug inferred from dashboard title)

Status: 🚧 Not yet implemented (catalog entry only)

## UI Composition

Current behavior:

- Listed in `src/pages/Dashboard.jsx` with:
  - title: `Void Runner 2D`
  - tag: `Platformer`
  - icon: `🏃`
- Route currently resolves to generic fallback details in `src/pages/GameDetails.jsx`

Planned dedicated composition:

1. Side-scrolling play viewport/canvas
2. HUD for score, distance, speed, lives/health
3. Pause/restart controls
4. Mobile jump/dash controls
5. Game-over and retry overlays

## Functionalities

Current:

- Catalog card only; no game engine yet

Planned functional contract:

- Character movement (run/jump/dash)
- Obstacle spawning and collision checks
- Distance progression and speed increase
- Collectible pickups and bonus states
- Pause/resume lifecycle

## Features

Current:

- Appears in dashboard game list and links into route shell

Planned:

- Neon/void aesthetic with parallax layers
- Progressive difficulty curve
- Session stats summary (distance, top speed, score)
- Keyboard and touch-first controls

## Score Management

Current state:

- **Not implemented in gameplay logic yet**
- Dashboard shows a static display value only

Planned score model:

- Score derived from distance + pickups + streak bonus
- Optional multiplier tied to sustained survival
- Best score/distance persisted locally
- Final run summary on game-over

## Implementation Hook Points

Suggested files once implementation starts:

- `src/components/Games/VoidRunner2D/VoidRunnerContainer.jsx`
- `src/components/Games/VoidRunner2D/useVoidRunnerLogic.js`
- `src/components/Games/VoidRunner2D/VoidRunnerRenderer.jsx`
- Route branch in `src/pages/GameDetails.jsx` for `/game/void-runner-2d`
