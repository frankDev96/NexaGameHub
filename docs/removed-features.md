# Removed Features - Future Implementation Reference

This document tracks features that were removed from the Nexa Game Hub to simplify the UI/UX. These can be re-implemented in future iterations.

## Removed Dashboard Elements

### 1. Daily Challenge
**Location:** `src/components/Dashboard/RightPanes.jsx`

**Description:** Daily challenge system with XP rewards and progress tracking.

**Original Implementation:**
- Daily reset timer (11h 24m countdown)
- Challenge objectives (e.g., "Get 50 headshots")
- XP reward system (+500 XP)
- Progress bar visualization

**Re-implementation Notes:**
- Should integrate with user profile system
- Requires backend for daily reset logic
- Consider seasonal challenges

### 2. Friends Online
**Location:** `src/components/Dashboard/RightPanes.jsx`

**Description:** Social panel showing online friends with activity status.

**Original Implementation:**
- Friend list with avatars and status indicators
- Quick action buttons (message, join game)
- Online count badge
- "Invite Friends" CTA

**Re-implementation Notes:**
- Requires WebSocket for real-time status
- Needs friend system backend
- Consider integrating with authentication system

## Removed Navigation Items

### 3. Library Menu
**Location:** `src/components/Layout/Sidebar.jsx`

**Description:** User's game library/collection.

**Re-implementation Notes:**
- Should show purchased/owned games
- Consider integration with purchase history
- Add filtering and search capabilities

### 4. Store Menu
**Location:** `src/components/Layout/Sidebar.jsx`

**Description:** In-game store for purchasing games and items.

**Re-implementation Notes:**
- Requires payment gateway integration
- Shopping cart functionality
- Order history and receipts

### 5. Friends Menu
**Location:** `src/components/Layout/Sidebar.jsx`

**Description:** Dedicated friends management page.

**Re-implementation Notes:**
- Friend request system
- Block/unfriend functionality
- Friend activity feed

### 6. Weekly League Tournament
**Location:** `src/components/Layout/Sidebar.jsx`

**Description:** Weekly competitive tournament system.

**Original Implementation:**
- Tournament countdown timer
- "Join Tournament" CTA
- League ranking system

**Re-implementation Notes:**
- Requires matchmaking system
- Leaderboard infrastructure
- Prize/reward distribution logic
- Consider seasonal leagues

## Removed Game Detail Features

### 7. Full Game Metadata Panel
**Location:** `src/pages/GameDetails.jsx`

**Description:** Extended metadata section for non-Snake games.

**Removed Elements:**
- Playtime tracking
- Achievement system
- Level progression
- Patch notes / updates
- Similar games recommendations
- Publisher/developer info

**Re-implementation Notes:**
- Should be game-specific
- Requires analytics integration for playtime
- Achievement system needs backend support

## Header Navigation Removed

### 8. Discover, Categories, News Navigation
**Location:** `src/components/Layout/Header.jsx`

**Description:** Secondary navigation in header.

**Re-implementation Notes:**
- Consider for content-rich expansion
- News could integrate with blog CMS
- Categories useful for large game catalog

---

## Implementation Priority

When re-implementing these features, consider this priority order:

1. **High Priority:** Library (user value), Friends system (social engagement)
2. **Medium Priority:** Store (monetization), Weekly League (retention)
3. **Low Priority:** Daily Challenge (nice-to-have), Extended metadata (polish)

## Technical Debt

- All removed components remain in the codebase for reference
- Component files are preserved but not rendered
- Consider moving to `/archive` folder if not re-implementing within 3 months
