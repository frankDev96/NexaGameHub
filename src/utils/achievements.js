/**
 * Achievement System
 * Tracks and manages player achievements across all games
 */

const ACHIEVEMENTS_KEY = 'nexagamehub_achievements';

// Achievement definitions
export const ACHIEVEMENTS = {
  // Snake Retro Achievements
  SNAKE_FIRST_BLOOD: {
    id: 'snake_first_blood',
    title: 'First Steps',
    description: 'Play your first game of Snake Retro',
    icon: '🐍',
    category: 'snake',
    condition: (stats) => stats.gamesPlayed >= 1
  },
  SNAKE_SCORE_100: {
    id: 'snake_score_100',
    title: 'Century',
    description: 'Score 100 points in Snake Retro',
    icon: '💯',
    category: 'snake',
    condition: (stats) => stats.highScore >= 100
  },
  SNAKE_SCORE_500: {
    id: 'snake_score_500',
    title: 'Snake Master',
    description: 'Score 500 points in Snake Retro',
    icon: '👑',
    category: 'snake',
    condition: (stats) => stats.highScore >= 500
  },
  SNAKE_LEVEL_3: {
    id: 'snake_level_3',
    title: 'Level Master',
    description: 'Reach Level 3 in Snake Retro',
    icon: '🎯',
    category: 'snake',
    condition: (stats) => stats.maxLevel >= 3
  },
  SNAKE_LEVEL_5: {
    id: 'snake_level_5',
    title: 'Legend',
    description: 'Reach Level 5 in Snake Retro',
    icon: '🏆',
    category: 'snake',
    condition: (stats) => stats.maxLevel >= 5
  },
  SNAKE_COMBO_10: {
    id: 'snake_combo_10',
    title: 'Combo King',
    description: 'Achieve a 10x combo in Snake Retro',
    icon: '🔥',
    category: 'snake',
    condition: (stats) => stats.maxCombo >= 10
  },
  
  // General Achievements
  FIRST_GAME: {
    id: 'first_game',
    title: 'Getting Started',
    description: 'Play your first game',
    icon: '🎮',
    category: 'general',
    condition: (stats) => stats.totalGamesPlayed >= 1
  },
  DEDICATED_PLAYER: {
    id: 'dedicated_player',
    title: 'Dedicated',
    description: 'Play 10 games total',
    icon: '⭐',
    category: 'general',
    condition: (stats) => stats.totalGamesPlayed >= 10
  },
  HIGH_SCORER: {
    id: 'high_scorer',
    title: 'High Scorer',
    description: 'Reach a combined score of 1000 across all games',
    icon: '🎯',
    category: 'general',
    condition: (stats) => stats.totalScore >= 1000
  },
};

/**
 * Get all achievements
 */
export function getAllAchievements() {
  return Object.values(ACHIEVEMENTS);
}

/**
 * Get user's unlocked achievements
 * @returns {Array} Array of unlocked achievement IDs
 */
export function getUnlockedAchievements() {
  try {
    const data = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading achievements:', error);
    return [];
  }
}

/**
 * Unlock an achievement
 * @param {string} achievementId - The achievement ID to unlock
 * @returns {Object|null} The unlocked achievement or null if already unlocked
 */
export function unlockAchievement(achievementId) {
  try {
    const unlocked = getUnlockedAchievements();
    
    if (!unlocked.includes(achievementId)) {
      unlocked.push(achievementId);
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlocked));
      return ACHIEVEMENTS[achievementId.toUpperCase().replace(/_/g, '_')] || 
             Object.values(ACHIEVEMENTS).find(a => a.id === achievementId);
    }
    return null;
  } catch (error) {
    console.error('Error unlocking achievement:', error);
    return null;
  }
}

/**
 * Check and unlock achievements based on game stats
 * @param {string} gameId - The game ID
 * @param {Object} gameStats - Game statistics
 * @returns {Array} Array of newly unlocked achievements
 */
export function checkAchievements(gameId, gameStats) {
  const newlyUnlocked = [];
  const allScores = getAllScores();
  
  // Calculate total stats
  const totalGamesPlayed = Object.values(allScores).reduce((sum, game) => sum + (game.gamesPlayed || 0), 0);
  const totalScore = Object.values(allScores).reduce((sum, game) => sum + (game.highScore || 0), 0);
  
  // Check each achievement
  Object.values(ACHIEVEMENTS).forEach(achievement => {
    const unlocked = getUnlockedAchievements();
    if (unlocked.includes(achievement.id)) return;
    
    let shouldUnlock = false;
    
    // Game-specific achievements
    if (achievement.category === gameId) {
      shouldUnlock = achievement.condition(gameStats);
    }
    
    // General achievements
    if (achievement.category === 'general') {
      const generalStats = {
        totalGamesPlayed,
        totalScore,
      };
      shouldUnlock = achievement.condition(generalStats);
    }
    
    if (shouldUnlock) {
      const unlocked = unlockAchievement(achievement.id);
      if (unlocked) {
        newlyUnlocked.push(unlocked);
      }
    }
  });
  
  return newlyUnlocked;
}

/**
 * Get achievement progress for a game
 * @param {string} gameId - The game ID
 * @param {Object} gameStats - Game statistics
 * @returns {Object} Progress data
 */
export function getAchievementProgress(gameId, gameStats) {
  const unlocked = getUnlockedAchievements();
  const gameAchievements = Object.values(ACHIEVEMENTS).filter(a => a.category === gameId);
  
  const unlockedCount = gameAchievements.filter(a => unlocked.includes(a.id)).length;
  
  return {
    total: gameAchievements.length,
    unlocked: unlockedCount,
    percentage: Math.round((unlockedCount / gameAchievements.length) * 100),
    nextAchievement: gameAchievements.find(a => !unlocked.includes(a.id))
  };
}

/**
 * Get recently unlocked achievements
 * @param {number} limit - Number of achievements to return
 * @returns {Array} Recently unlocked achievements
 */
export function getRecentAchievements(limit = 3) {
  const unlocked = getUnlockedAchievements();
  return Object.values(ACHIEVEMENTS)
    .filter(a => unlocked.includes(a.id))
    .slice(-limit);
}

/**
 * Get last played game with score details
 * @returns {Object|null} Last played game data or null if no games played
 */
export function getLastPlayedGame() {
  const scores = getAllScores();
  let lastPlayed = null;
  let lastDate = null;
  
  Object.entries(scores).forEach(([gameId, data]) => {
    if (data.lastPlayed) {
      const playDate = new Date(data.lastPlayed);
      if (!lastDate || playDate > lastDate) {
        lastDate = playDate;
        lastPlayed = {
          gameId,
          ...data,
          lastPlayedDate: playDate
        };
      }
    }
  });
  
  return lastPlayed;
}

/**
 * Get formatted time since last played
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted time string
 */
export function getTimeSinceLastPlayed(dateString) {
  if (!dateString) return 'Never';
  
  const lastPlayed = new Date(dateString);
  const now = new Date();
  const diffMs = now - lastPlayed;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return lastPlayed.toLocaleDateString();
}
