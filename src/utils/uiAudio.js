/**
 * UI Audio Utility
 * Provides click sounds for UI interactions
 * Uses Web Audio API for low-latency sound playback
 */

class UIAudioManager {
  constructor() {
    this.audioContext = null;
    this.initialized = false;
    this.enabled = true;
  }

  /**
   * Initialize the audio context (must be called after user interaction)
   */
  init() {
    if (this.initialized) return;

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
      this.enabled = false;
    }
  }

  /**
   * Play a UI click sound
   * @param {string} type - Type of click: 'light', 'medium', 'heavy'
   */
  playClick(type = 'light') {
    if (!this.enabled || !this.initialized) return;

    const now = this.audioContext.currentTime;
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // Configure sound based on type
    switch (type) {
      case 'light':
        // Light click for regular buttons
        oscillator.frequency.setValueAtTime(800, now);
        oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.05);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        oscillator.start(now);
        oscillator.stop(now + 0.05);
        break;

      case 'medium':
        // Medium click for important actions
        oscillator.frequency.setValueAtTime(600, now);
        oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.08);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        oscillator.start(now);
        oscillator.stop(now + 0.08);
        break;

      case 'heavy':
        // Heavy click for major actions (start game, etc.)
        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.1);
        gainNode.gain.setValueAtTime(0.25, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        oscillator.start(now);
        oscillator.stop(now + 0.1);
        break;

      case 'success':
        // Success sound
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(523.25, now); // C5
        oscillator.frequency.setValueAtTime(659.25, now + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, now + 0.2); // G5
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.linearRampToValueAtTime(0.2, now + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        oscillator.start(now);
        oscillator.stop(now + 0.3);
        break;

      case 'error':
        // Error sound
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.linearRampToValueAtTime(150, now + 0.15);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        oscillator.start(now);
        oscillator.stop(now + 0.15);
        break;

      default:
        this.playClick('light');
    }
  }

  /**
   * Enable/disable audio
   */
  setEnabled(enabled) {
    this.enabled = enabled;
  }

  /**
   * Check if audio is enabled
   */
  isEnabled() {
    return this.enabled && this.initialized;
  }
}

// Singleton instance
const uiAudioManager = new UIAudioManager();

/**
 * Initialize UI audio system
 */
export function initUIAudio() {
  uiAudioManager.init();
}

/**
 * Play a UI click sound
 * @param {string} type - Type of click: 'light', 'medium', 'heavy', 'success', 'error'
 */
export function playUIClick(type = 'light') {
  uiAudioManager.playClick(type);
}

/**
 * Enable/disable UI audio
 */
export function setUIAudioEnabled(enabled) {
  uiAudioManager.setEnabled(enabled);
}

/**
 * Check if UI audio is enabled
 */
export function isUIAudioEnabled() {
  return uiAudioManager.isEnabled();
}

/**
 * React hook for UI audio on buttons
 */
export function useUIAudio() {
  const handleClick = (callback, type = 'light') => {
    return (event) => {
      playUIClick(type);
      if (callback) {
        callback(event);
      }
    };
  };

  return { handleClick };
}
