# Snake Retro

Route: `/game/snake-retro`  
Status: ✅ Implemented and playable  
Engine: PixiJS + React orchestration hooks

This document is the **single canonical documentation** for Snake Retro. It consolidates previous Snake docs from `docs/` root into one place.

---

## Overview

Snake Retro is a neon-styled arcade snake game built for desktop and mobile with:

- PixiJS-based GPU rendering
- Keyboard and touch controls
- Progressive level system
- Combo and power-food mechanics
- Procedural audio + SFX
- Responsive HUD and overlays

---

## Source Files

- `src/components/Games/Snake/SnakePixi.jsx`
- `src/components/Games/Snake/SnakeContainer.jsx`
- `src/components/Games/Snake/SnakeEngine.jsx`
- `src/components/Games/Snake/useSnakeLogic.js`
- `src/components/Games/Snake/useSnakeAudio.js`

---

## UI Architecture

### `SnakeContainer.jsx`

Main orchestration component for game UI and interactions:

- Header HUD (level, score, best, combo, power-up state)
- Game stage and overlays (idle, level-complete, game-over)
- Fullscreen toggle
- Audio mute/unmute
- Keyboard + swipe input routing

State sources:

- `useSnakeLogic()` for gameplay state
- `useSnakeAudio()` for music/SFX state

Layering:

- Fullscreen control above HUD and game stage
- Overlays above canvas
- Grid effect under gameplay graphics

### `SnakeEngine.jsx`

Pixi renderer responsible for:

- Neon grid draw
- Snake body/head rendering
- Food rendering and pulse animation
- Center game-over text (`SIGNAL LOST`)

### `useSnakeLogic.js`

Core game state machine and physics:

- States: `idle`, `active`, `level-complete`, `game-over`
- Direction queue and opposite-direction safety
- Tick-based movement and speed ramp
- Score/combo progression
- Level progression and obstacle config
- localStorage high score persistence

### `useSnakeAudio.js`

Web Audio based system:

- Lazy audio context init and resume
- Gameplay SFX (start/turn/eat/game-over/level-up)
- Procedural background loop during active gameplay
- Global mute toggle

---

## Gameplay Systems

### Controls

- Keyboard: Arrow keys / WASD
- Touch: swipe-based steering

### Levels

- 5 progressive levels with increasing difficulty
- Grid size and challenge elements scale by level
- Level completion based on target snake length

### Combo + Power Food

- Combo multiplier can scale up to `3x`
- Power foods include effects like shield, speed, ghost, mega score

### Speed Ramp

- Tick speed decreases as food is collected
- Minimum tick cap prevents unplayable speed

---

## Rendering and Visual Design

### Snake Visual Direction

Recent visual pass emphasizes:

- Cleaner segmented body readability
- Distinct head shape and direction cues
- Enhanced eye rendering and arcade-neon styling
- Better contrast against neon grid

### Food Visual Direction

- Crisp food rendering (no blur-heavy look)
- Pulse animation tuned for clear gameplay readability
- Distinct visual identity per food type

---

## Responsive Behavior

Snake UI is mobile-first and supports 320px through large desktop layouts:

- Compact HUD and controls on small phones
- Scaled spacing and typography at `sm`, `lg`, `xl`
- Touch-friendly targets
- Fullscreen mode with responsive control sizing

Game container scaling:

- Small mobile baseline: tighter paddings and compact HUD
- Tablet/laptop: increased play area and readability
- Desktop: larger board and spacious overlays

---

## Fullscreen Mode

Fullscreen implementation in `SnakeContainer.jsx` includes:

- Toggle button (`Maximize2` / `Minimize2`)
- Fullscreen API integration with graceful fallback behavior
- State sync via `fullscreenchange`
- Preserved game state while toggling fullscreen
- Centered start overlay remains intact in both modes

Accessibility:

- Clear `aria-label` for enter/exit fullscreen
- Keyboard/browser-native escape behavior

---

## HUD and Overlay Output

### Header HUD

- Level
- Score
- High score
- Combo multiplier (when active)
- Power-up state (when active)

### Footer

- Current tick speed (`tickMs`)
- Speed progression hint

### Overlays

- Idle start overlay
- Level complete overlay with next-level action
- Game-over overlay with restart action and score summary

---

## Performance Notes

- Pixi rendering loop optimized for smooth frame pacing
- Lightweight visual effects over expensive filters
- Minimal unnecessary React re-renders
- Responsive layout built to avoid overflow on small viewports

---

## Testing Checklist

- Gameplay loop and controls (keyboard + swipe)
- Score/high-score updates and persistence
- Audio and mute behavior
- Overlay transitions and actions
- Fullscreen enter/exit behavior
- Responsive checks at common widths: `375`, `390`, `414`, `768`, `1024`, `1440`

---

## Future Extensions

- Leaderboards and online profile sync
- Snake skins and visual themes
- Replay system
- Additional challenge/season modes
- Expanded obstacle and modifier sets

---

Last consolidated: **March 14, 2026**
