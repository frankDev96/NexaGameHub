/**
 * Score Storage Utility
 * Handles persistent storage of game scores using localStorage
 * Ensures scores are saved immediately and restored on return
 */

const STORAGE_KEY = 'nexagamehub_scores';
const SESSION_KEY = 'nexagamehub_active_session';

function createDefaultGameData() {
  return {
    highScore: 0,
    lastScore: 0,
    gamesPlayed: 0,
    lastPlayed: null,
    totalPlayedSeconds: 0,
  };
}

/**
 * Get all stored scores
 * @returns {Object} Object containing all game scores
 */
export function getAllScores() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return {};
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading scores from localStorage:', error);
    return {};
  }
}

/**
 * Get score for a specific game
 * @param {string} gameId - The game identifier
 * @returns {Object} Score data for the game
 */
export function getScore(gameId) {
  const scores = getAllScores();
  return scores[gameId] || createDefaultGameData();
}

/**
 * Save or update a game score
 * @param {string} gameId - The game identifier
 * @param {number} score - The score to save
 * @returns {Object} Updated score data
 */
export function saveScore(gameId, score) {
  try {
    const scores = getAllScores();
    const gameData = scores[gameId] || createDefaultGameData();

    // Update score data
    gameData.lastScore = score;
    gameData.gamesPlayed += 1;
    gameData.lastPlayed = new Date().toISOString();

    // Update high score if new score is higher
    if (score > gameData.highScore) {
      gameData.highScore = score;
    }

    // Save to localStorage immediately
    scores[gameId] = gameData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));

    return gameData;
  } catch (error) {
    console.error('Error saving score to localStorage:', error);
    return null;
  }
}

/**
 * Update current score in real-time (for continuous saving during gameplay)
 * @param {string} gameId - The game identifier
 * @param {number} currentScore - The current score to save
 * @returns {Object} Updated score data
 */
export function updateCurrentScore(gameId, currentScore) {
  try {
    const scores = getAllScores();
    const gameData = scores[gameId] || createDefaultGameData();

    // Always update lastScore and highScore
    gameData.lastScore = currentScore;
    if (currentScore > gameData.highScore) {
      gameData.highScore = currentScore;
    }

    // Save immediately to prevent data loss
    scores[gameId] = gameData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));

    return gameData;
  } catch (error) {
    console.error('Error updating current score:', error);
    return null;
  }
}

/**
 * Get the high score for a specific game
 * @param {string} gameId - The game identifier
 * @returns {number} High score
 */
export function getHighScore(gameId) {
  const scoreData = getScore(gameId);
  return scoreData.highScore;
}

/**
 * Reset scores for a specific game
 * @param {string} gameId - The game identifier
 */
export function resetGameScores(gameId) {
  try {
    const scores = getAllScores();
    delete scores[gameId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch (error) {
    console.error('Error resetting game scores:', error);
  }
}

/**
 * Clear all scores
 */
export function clearAllScores() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Error clearing all scores:', error);
  }
}

/**
 * Start tracking an active game session
 * @param {string} gameId - The game identifier
 */
export function startGameSession(gameId) {
  try {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        gameId,
        startedAt: Date.now(),
      })
    );
  } catch (error) {
    console.error('Error starting game session:', error);
  }
}

/**
 * End active game session and accumulate played duration
 * @param {string} gameId - The game identifier
 * @returns {Object | null} Updated game score data
 */
export function endGameSession(gameId) {
  try {
    const rawSession = sessionStorage.getItem(SESSION_KEY);
    if (!rawSession) return null;

    const activeSession = JSON.parse(rawSession);
    sessionStorage.removeItem(SESSION_KEY);

    if (activeSession.gameId !== gameId || !activeSession.startedAt) {
      return null;
    }

    const elapsedSeconds = Math.max(
      0,
      Math.round((Date.now() - activeSession.startedAt) / 1000)
    );

    const scores = getAllScores();
    const gameData = scores[gameId] || createDefaultGameData();
    gameData.totalPlayedSeconds =
      (gameData.totalPlayedSeconds || 0) + elapsedSeconds;
    gameData.lastPlayed = new Date().toISOString();

    scores[gameId] = gameData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));

    return gameData;
  } catch (error) {
    console.error('Error ending game session:', error);
    return null;
  }
}

/**
 * Get the most recently played game
 * @returns {{gameId: string, data: Object} | null}
 */
export function getLastPlayedGame() {
  const scores = getAllScores();

  let latestGameId = null;
  let latestPlayedAt = 0;

  for (const [gameId, data] of Object.entries(scores)) {
    if (!data?.lastPlayed) continue;
    const playedAt = new Date(data.lastPlayed).getTime();

    if (playedAt > latestPlayedAt) {
      latestPlayedAt = playedAt;
      latestGameId = gameId;
    }
  }

  if (!latestGameId) return null;
  return { gameId: latestGameId, data: scores[latestGameId] };
}

/**
 * Format total played time in minutes/hours
 * @param {number} totalPlayedSeconds
 * @returns {string}
 */
export function formatTotalPlayedTime(totalPlayedSeconds = 0) {
  const totalMinutes = Math.max(0, Math.floor(totalPlayedSeconds / 60));

  if (totalMinutes < 60) {
    return `${totalMinutes}m`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

/**
 * Format last played timestamp into relative text
 * @param {string | null} lastPlayed
 * @returns {string}
 */
export function formatLastPlayedTime(lastPlayed) {
  if (!lastPlayed) return 'Never';

  const playedDate = new Date(lastPlayed);
  const now = Date.now();
  const diffMs = now - playedDate.getTime();

  if (Number.isNaN(diffMs) || diffMs < 0) return 'Just now';

  const minutes = Math.floor(diffMs / (1000 * 60));
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;

  return playedDate.toLocaleDateString();
}

/**
 * Get formatted score display
 * @param {string} gameId - The game identifier
 * @returns {Object} Formatted score strings
 */
export function getFormattedScores(gameId) {
  const scoreData = getScore(gameId);

  return {
    highScore: scoreData.highScore.toLocaleString(),
    lastScore: scoreData.lastScore.toLocaleString(),
    gamesPlayed: scoreData.gamesPlayed.toLocaleString(),
    lastPlayed: formatLastPlayedTime(scoreData.lastPlayed),
    totalPlayed: formatTotalPlayedTime(scoreData.totalPlayedSeconds || 0),
  };
}
