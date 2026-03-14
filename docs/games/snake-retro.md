# Snake Retro Architecture

Route: `/game/snake-retro`

Status: ✅ Implemented and playable

## UI Composition

Primary files:

- `src/components/Games/Snake/SnakePixi.jsx`
- `src/components/Games/Snake/SnakeContainer.jsx`
- `src/components/Games/Snake/SnakeEngine.jsx`
- `src/components/Games/Snake/useSnakeLogic.js`
- `src/components/Games/Snake/useSnakeAudio.js`

Screen-level composition in `GameDetails.jsx`:

- Game heading and tag (`ARCADE CLASSIC`)
- Snake game module mounted in content area
- Mobile-safe spacing via `snake-safe-area`

Container (`SnakeContainer.jsx`) UI sections:

1. HUD header:
   - Game protocol label
   - Current food type + points
   - Current score display
   - Mute/unmute audio button
2. Game stage:
   - Pixi-rendered board via `SnakeEngine`
   - Idle start overlay
   - Game-over overlay with restart action
3. Footer stats:
   - Current tick speed (`tickMs`)
   - Ramp description
4. Mobile helper text:
   - Swipe steering hint

## Functionalities

### Input handling

- Keyboard controls: Arrow keys + WASD
- Touch controls: swipe detection with threshold (`SWIPE_THRESHOLD = 24`)
- Opposite-direction turns blocked in logic layer

### State machine

Defined in `useSnakeLogic.js`:

- `idle` → waiting for start
- `active` → game loop processing
- `game-over` → collision terminal state

Core loop behavior:

- Fixed-step game movement from variable frame deltas (`accumulatorRef`)
- Direction queue system (`queuedDirectionRef`)
- Edge wrap-around movement
- Self-collision detection

### Rendering

`SnakeEngine.jsx` uses Pixi:

- Board resolution: `600 x 600`
- Dynamic grid pulse effect
- Segmented snake rendering with contour/highlight/eye direction cues
- Food rendering by shape (`apple`, `berry`, `crystal`, fallback core)
- Food glow via blur filter
- Center text overlay on game-over (`SIGNAL LOST`)

### Audio behavior

`useSnakeAudio.js`:

- Web Audio context created lazily
- Unlock/resume on user interaction
- SFX events: start, restart, turn, eat, game over
- Background music step-sequence while active
- Global mute toggle and cleanup on unmount

## Features

- Mobile-first interaction support
- Responsive game frame and overlays
- Neon visual language + animated UI states
- Dynamic food variety with visual and score identity
- Tick-speed progression for difficulty ramp
- Accessible control labeling (mute button `aria-label`)

## Score Management

### Scoring model

Food types in `FOOD_TYPES`:

- Neon Apple: `10`
- Pulse Berry: `15`
- Cyber Crystal: `20`
- Energy Core: `25`

When head collides with food:

1. `score += food.points`
2. New food spawn in non-snake cell
3. Tick speed reduced by `SPEED_STEP_MS` (2ms)
4. Speed floor enforced at `MIN_TICK_MS` (60ms)

### Initial and progression values

- Initial score: `0`
- Initial tick: `150ms`
- Minimum tick: `60ms`

### HUD output

- Live score shown in container header
- Last score shown in game-over overlay as final score

## Extension Notes

To add mechanics (obstacles, powerups, timer modes):

- Extend state contract in `useSnakeLogic.js`
- Add render layer(s) in `SnakeEngine.jsx`
- Add HUD/feedback elements in `SnakeContainer.jsx`
- Keep scoring changes centralized in logic hook
