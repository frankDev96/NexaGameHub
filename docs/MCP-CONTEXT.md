# MCP (Model Context Protocol) Configuration for Nexa Game Hub

This document provides context for AI assistants working on the Nexa Game Hub project.

## Project Overview

**Name:** Nexa Game Hub  
**Type:** React + Vite Arcade Game Portal  
**Version:** 0.0.0  
**Package Manager:** npm 10.9.4+  
**Node Version:** 22.12.0+

## Tech Stack

### Core Framework
- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **React Router DOM** - Client-side routing

### Styling
- **Tailwind CSS 4** - Utility-first CSS
- **Lucide React** - Icon library

### Game Development
- **Pixi.js 8** - 2D rendering engine
- **@pixi/react** - React bindings for Pixi.js

### Audio
- **Web Audio API** - Procedural audio generation
- Custom audio utilities for game SFX and UI sounds

## Project Structure

```
src/
├── components/
│   ├── Common/           # Reusable UI components
│   │   ├── Button.jsx    # Button with click sounds
│   │   └── GameCard.jsx  # Game card component
│   ├── Dashboard/        # Dashboard-specific components
│   │   ├── FeaturedGame.jsx
│   │   └── RightPanes.jsx
│   ├── Games/            # Game-specific components
│   │   └── Snake/        # Snake game implementation
│   │       ├── SnakeContainer.jsx
│   │       ├── SnakeEngine.jsx
│   │       ├── SnakePixi.jsx
│   │       ├── useSnakeLogic.js
│   │       └── useSnakeAudio.js
│   └── Layout/           # Layout components
│       ├── AppLayout.jsx
│       ├── Header.jsx
│       └── Sidebar.jsx
├── pages/
│   ├── Dashboard.jsx     # Main game listing page
│   └── GameDetails.jsx   # Individual game detail page
├── utils/
│   ├── scoreStorage.js   # localStorage score persistence
│   └── uiAudio.js        # UI click sound utilities
├── App.jsx               # Root component with routing
└── main.jsx              # Entry point
```

## Key Features

### 1. Score Persistence
- All game scores are stored in localStorage
- Real-time score updates during gameplay
- High scores persist across sessions
- Score data includes: highScore, lastScore, gamesPlayed, lastPlayed

### 2. Audio System
- **Game Audio:** Procedural SFX for each game (Snake has eat, turn, game-over sounds)
- **UI Audio:** Click sounds on all interactive elements
- **Audio Types:** light, medium, heavy, success, error

### 3. Navigation
- Home/Dashboard: Game listing grid
- Game Details: Full-page game view with back navigation
- Simplified menu structure (removed Library, Store, Friends)

### 4. Games Catalog
- Snake Retro (fully implemented)
- 2048: Cyber (placeholder)
- Void Runner 2D (placeholder)
- Apex Legends (placeholder)

## Development Guidelines

### Adding a New Game

1. **Add game metadata** to `src/pages/Dashboard.jsx`
2. **Create route handling** in `src/pages/GameDetails.jsx`
3. **Create game module** under `src/components/Games/<GameName>/`
4. **Implement components:**
   - GameContainer.jsx - Main orchestration
   - GameEngine.jsx - Rendering logic
   - useGameLogic.js - Game state machine
   - useGameAudio.js - Audio hooks
5. **Update documentation** in `docs/games/`

### Score Integration

```javascript
import { updateCurrentScore, getHighScore } from '../utils/scoreStorage';

// Save score in real-time
updateCurrentScore('game-id', currentScore);

// Get high score on mount
const highScore = getHighScore('game-id');
```

### UI Audio Integration

```javascript
import { playUIClick, initUIAudio } from '../utils/uiAudio';

// On button/component
const handleInteraction = () => {
  initUIAudio();
  playUIClick('light'); // or 'medium', 'heavy', 'success', 'error'
};
```

## Architecture Patterns

### Game Logic Hook Pattern
```javascript
export function useGameLogic() {
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('idle');
  
  // Save score on change
  useEffect(() => {
    if (score > 0 || status === 'game-over') {
      updateCurrentScore(GAME_ID, score);
    }
  }, [score, status]);
  
  return { score, status, /* ... */ };
}
```

### Component Audio Pattern
```javascript
const handleInteraction = () => {
  initUIAudio();
  playUIClick('medium');
};

<Link onClick={handleInteraction} onMouseEnter={handleInteraction}>
  Content
</Link>
```

## Removed Features (Documented for Future)

See `docs/removed-features.md` for:
- Daily Challenge system
- Friends Online panel
- Library menu
- Store menu
- Friends menu
- Weekly League Tournament

## Performance Considerations

1. **localStorage writes** are throttled to score changes only
2. **Audio context** initialized on first user interaction
3. **Pixi.js rendering** uses requestAnimationFrame for smooth 60fps
4. **Component lazy loading** can be added for future games

## Common Tasks

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Lint Code
```bash
npm run lint
```

### Preview Production Build
```bash
npm run preview
```

## Testing Guidelines

When implementing features:
1. Test score persistence across page reload
2. Verify audio plays on user interaction
3. Check navigation flow (Home → Game → Home)
4. Ensure responsive design on mobile/tablet

## Code Style

- **Components:** Functional components with hooks
- **Naming:** PascalCase for components, camelCase for utilities
- **Files:** Named exports for utilities, default for components
- **Imports:** Group by type (React, libraries, local)

## Future Enhancements

1. **Backend Integration:** User accounts, leaderboards
2. **More Games:** 2048, Void Runner implementations
3. **Social Features:** Friend system, achievements
4. **Progressive Web App:** Offline support, install prompt
5. **Analytics:** Playtime tracking, popular games metrics

---

**Last Updated:** March 14, 2026  
**Maintained By:** Development Team
