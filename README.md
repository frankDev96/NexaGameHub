# Nexa Game Hub

Nexa Game Hub is a React + Vite arcade-style game portal with a streamlined dashboard-first UX and dynamic game routes.

## Recent Updates (March 2026)

### ✨ New Features

- **Score Persistence**: All game scores are now saved to localStorage automatically
  - Real-time score updates during gameplay
  - High scores persist across browser sessions
  - Never lose your progress even if tab closes suddenly
- **UI Audio System**: Click sounds on all interactive elements
  - Light, medium, heavy, success, and error sound types
  - Web Audio API for low-latency playback
  - Automatically initializes on first user interaction
- **Enhanced Game Detail Page**: Full-page game view with easy navigation back to home

### 🧹 UI Simplification

- Removed: Daily Challenge, Friends Online panel
- Removed: Library, Store, Friends, Weekly League menus
- Simplified navigation focused on game discovery and play

### 📚 Documentation

- Added comprehensive MCP context guide for AI assistants
- Documented removed features for future reference in `docs/removed-features.md`

---

The current implementation includes one fully playable game:

- **Snake Retro** (Pixi.js powered, keyboard + touch controls, audio, score/speed progression)

Other listed games are currently represented as catalog entries and route placeholders while their dedicated engines are in progress.

## Stack

- React 19
- Vite 7
- React Router
- Pixi.js + `@pixi/react`
- Tailwind CSS 4
- Lucide Icons

## Requirements

- Node.js `>=22.12.0`
- npm `>=10.9.4`

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`

## Routes

- `/` → redirects to `/dashboard`
- `/dashboard` → game catalog, featured panel, right side panes
- `/game/:id` → game-specific detail/play page

## Game Catalog Status

Defined in `src/pages/Dashboard.jsx`:

1. **Snake Retro** (`/game/snake-retro`) — ✅ fully implemented and playable
2. **2048: Cyber** — 🚧 catalog entry + generic details fallback
3. **Void Runner 2D** — 🚧 catalog entry + generic details fallback
4. **Apex Legends** — 🚧 catalog entry + generic details fallback

Fallback details content in `src/pages/GameDetails.jsx` currently renders a “Neon Drifter 2077” themed page for non-implemented game IDs.

## Snake Retro (Implemented)

### Controls

- Keyboard: `Arrow Keys` or `WASD`
- Touch: swipe in any direction (mobile/tablet)

### Gameplay

- Board: `20 x 20`
- Start state: idle overlay → active game loop
- Movement: direction queue with opposite-direction safety check
- Collision: self-collision triggers game-over state
- Wrap logic: snake wraps across board edges

### Food & Score Management

Food types and points:

- Neon Apple: `+10`
- Pulse Berry: `+15`
- Cyber Crystal: `+20`
- Energy Core: `+25`

Speed progression:

- Starts at `150ms` per tick
- Reduces by `2ms` per food eaten
- Minimum tick cap: `60ms`

### Audio

- Start, restart, turn, eat, and game-over SFX
- Procedural background music loop while active
- Mute/unmute toggle in HUD

## Architecture Overview

- `src/App.jsx` — router setup
- `src/pages/Dashboard.jsx` — game discovery grid
- `src/pages/GameDetails.jsx` — dynamic route handling and Snake special-case rendering
- `src/components/Games/Snake/` — Snake gameplay modules

Snake modules:

- `SnakePixi.jsx` — entry wrapper
- `SnakeContainer.jsx` — orchestration, input, overlays, HUD, audio lifecycle
- `SnakeEngine.jsx` — Pixi rendering (grid/snake/food)
- `useSnakeLogic.js` — game state machine, movement, collisions, scoring, speed ramp
- `useSnakeAudio.js` — Web Audio context + music/SFX hooks

## Documentation Index

Project docs first:

- [`docs/MCP-CONTEXT.md`](docs/MCP-CONTEXT.md)
- [`docs/RESPONSIVE-REFACTOR.md`](docs/RESPONSIVE-REFACTOR.md)
- [`docs/removed-features.md`](docs/removed-features.md)

Game docs:

- [`docs/games/snake-retro.md`](docs/games/snake-retro.md)
- [`docs/games/2048-cyber.md`](docs/games/2048-cyber.md)
- [`docs/games/apex-legends.md`](docs/games/apex-legends.md)
- [`docs/games/neon-drifter-2077.md`](docs/games/neon-drifter-2077.md)
- [`docs/games/void-runner-2d.md`](docs/games/void-runner-2d.md)
- [`docs/README.md`](docs/README.md) — ordered docs index

## How to Add a New Game (Quick Path)

1. Add metadata entry in `Dashboard.jsx` (`title`, `tag`, `iconEmoji`, etc.).
2. Add route handling branch in `GameDetails.jsx` for the game slug.
3. Create game module directory under `src/components/Games/<GameName>/`.
4. Implement UI container + logic + render engine.
5. Add/extend corresponding file in `docs/games/`.

---

If you are onboarding: start with `docs/MCP-CONTEXT.md`, then `docs/games/snake-retro.md` for the reference implementation pattern.
