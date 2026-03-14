/**
 * User Profile System
 * Manages user profiles, avatars, and per-user game data
 */

const USERS_KEY = 'nexagamehub_users';
const CURRENT_USER_KEY = 'nexagamehub_current_user';

// Avatar options
export const AVATARS = [
  { id: 1, name: 'Neon Viper', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NeonViper&backgroundColor=c0aede,b6e3f4' },
  { id: 2, name: 'Cyber Punk', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CyberPunk&backgroundColor=ffdfbf,f7d5c7' },
  { id: 3, name: 'Pixel Knight', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PixelKnight&backgroundColor=b6e3f4,c0aede' },
  { id: 4, name: 'Retro Wave', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RetroWave&backgroundColor=ffd5dc,bbf0f0' },
  { id: 5, name: 'Space Ranger', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SpaceRanger&backgroundColor=c0aede,d4c4fb' },
  { id: 6, name: 'Digital Ninja', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalNinja&backgroundColor=ffd5dc,f0f0bb' },
  { id: 7, name: 'Quantum', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quantum&backgroundColor=d4c4fb,c4fbf0' },
  { id: 8, name: 'Glitch', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Glitch&backgroundColor=f0f0bb,ffd5dc' },
  { id: 9, name: 'Synth', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Synth&backgroundColor=c4fbf0,ffd5dc' },
  { id: 10, name: 'Arcade', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arcade&backgroundColor=bbf0f0,c0aede' },
];

/**
 * Get all users
 */
export function getAllUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
}

/**
 * Get current user
 */
export function getCurrentUser() {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading current user:', error);
    return null;
  }
}

/**
 * Set current user
 */
export function setCurrentUser(user) {
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error setting current user:', error);
  }
}

/**
 * Create a new user
 */
export function createUser(name, avatarId) {
  try {
    const users = getAllUsers();
    const avatar = AVATARS.find(a => a.id === avatarId);

    const newUser = {
      id: `user_${Date.now()}`,
      name,
      avatarId,
      avatarUrl: avatar?.url || AVATARS[0].url,
      createdAt: new Date().toISOString(),
      lastPlayed: null,
      totalGamesPlayed: 0,
      totalScore: 0,
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    setCurrentUser(newUser);

    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}

/**
 * Update user profile
 */
export function updateUserProfile(updates) {
  try {
    const currentUser = getCurrentUser();
    if (!currentUser) return null;

    const updatedUser = { ...currentUser, ...updates };

    // Update in users list
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    setCurrentUser(updatedUser);
    return updatedUser;
  } catch (error) {
    console.error('Error updating user:', error);
    return null;
  }
}

/**
 * Get user's game data
 */
export function getUserGameData(userId) {
  try {
    const data = localStorage.getItem(`nexagamehub_scores_${userId}`);
    if (!data) return {};
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading user game data:', error);
    return {};
  }
}

/**
 * Save user game score
 */
export function saveUserScore(userId, gameId, score) {
  try {
    const gameData = getUserGameData(userId);
    const gameStats = gameData[gameId] || {
      highScore: 0,
      lastScore: 0,
      gamesPlayed: 0,
      lastPlayed: null,
      maxLevel: 0,
      maxCombo: 0,
    };

    gameStats.lastScore = score;
    gameStats.gamesPlayed += 1;
    gameStats.lastPlayed = new Date().toISOString();

    if (score > gameStats.highScore) {
      gameStats.highScore = score;
    }

    gameData[gameId] = gameStats;
    localStorage.setItem(`nexagamehub_scores_${userId}`, JSON.stringify(gameData));

    // Update user's last played
    updateUserProfile({
      lastPlayed: new Date().toISOString(),
      totalGamesPlayed: (getCurrentUser()?.totalGamesPlayed || 0) + 1,
      totalScore: (getCurrentUser()?.totalScore || 0) + score,
    });

    return gameStats;
  } catch (error) {
    console.error('Error saving user score:', error);
    return null;
  }
}

/**
 * Get user's last played game
 */
export function getUserLastPlayed(userId) {
  const gameData = getUserGameData(userId);
  let lastPlayed = null;
  let lastDate = null;

  Object.entries(gameData).forEach(([gameId, data]) => {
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

/**
 * Clear current user (logout)
 */
export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

/**
 * Check if user has completed onboarding
 */
export function hasCompletedOnboarding() {
  return getCurrentUser() !== null;
}

/**
 * Get session data (for guest users)
 */
export function getSessionData() {
  try {
    const data = sessionStorage.getItem('nexagamehub_session');
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading session data:', error);
    return null;
  }
}

/**
 * Save session data
 */
export function saveSessionData(data) {
  try {
    sessionStorage.setItem('nexagamehub_session', JSON.stringify(data));
  } catch (error) {
    console.error('Error saving session data:', error);
  }
}
