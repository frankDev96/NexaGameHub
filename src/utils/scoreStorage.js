/**
 * Score Storage Utility
 * Handles persistent storage of game scores using localStorage
 * Ensures scores are saved immediately and restored on return
 */

const STORAGE_KEY = 'nexagamehub_scores';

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
  return scores[gameId] || { 
    highScore: 0, 
    lastScore: 0, 
    gamesPlayed: 0,
    lastPlayed: null 
  };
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
    const gameData = scores[gameId] || { 
      highScore: 0, 
      lastScore: 0, 
      gamesPlayed: 0,
      lastPlayed: null 
    };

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
    const gameData = scores[gameId] || { 
      highScore: 0, 
      lastScore: 0, 
      gamesPlayed: 0,
      lastPlayed: null 
    };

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
  } catch (error) {
    console.error('Error clearing all scores:', error);
  }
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
    lastPlayed: scoreData.lastPlayed 
      ? new Date(scoreData.lastPlayed).toLocaleDateString() 
      : 'Never'
  };
}
