import { Play, Trophy, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';
import {
  getLastPlayedGame,
  formatLastPlayedTime,
  formatTotalPlayedTime,
} from '../../utils/scoreStorage';

const handleInteraction = () => {
  initUIAudio();
  playUIClick('medium');
};

export default function FeaturedGame() {
  // Game metadata
  const gameMetadata = {
    'snake-retro': {
      title: 'Snake Retro',
      subtitle: 'Classic arcade action reborn',
      iconEmoji: '🐍',
      gradient: 'from-green-500 to-emerald-700'
    },
    '2048-cyber': {
      title: '2048: Cyber',
      subtitle: 'Puzzle solving in 2077',
      iconEmoji: '🧩',
      gradient: 'from-purple-500 to-pink-700'
    },
    'void-runner-2d': {
      title: 'Void Runner 2D',
      subtitle: 'Escape the endless loop',
      iconEmoji: '🏃',
      gradient: 'from-blue-500 to-indigo-700'
    },
    'apex-legends': {
      title: 'Apex Legends',
      subtitle: 'Battle Royale',
      iconEmoji: '🎯',
      gradient: 'from-red-500 to-orange-700'
    }
  };

  const lastPlayedEntry = getLastPlayedGame();
  const lastPlayed = lastPlayedEntry
    ? { gameId: lastPlayedEntry.gameId, ...lastPlayedEntry.data }
    : null;

  // No games played yet
  if (!lastPlayed) {
    return (
      <div className="relative w-full min-h-[280px] sm:min-h-[340px] md:min-h-[390px] mb-6 sm:mb-8 overflow-hidden rounded-2xl sm:rounded-3xl border border-[#27304a] isolate group shadow-lg shadow-black/50 animate-fade-up">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D18] via-[#0A0D18]/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D18] via-[#0A0D18]/50 to-transparent z-10" />
          <div className="w-full h-full bg-[#0f1b3a] group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-45" />
            <div className="absolute bottom-0 w-[900px] h-[250px] bg-gradient-to-t from-cyan-500/20 to-indigo-700/10 blur-[90px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35" />
          </div>
        </div>

        <div className="relative z-20 h-full flex flex-col justify-end p-4 sm:p-6 md:p-8 w-full">
          <div className="flex items-center gap-2 mb-3 w-fit px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <span className="w-2 h-2 rounded-full bg-[#6AEFFE] animate-pulse" />
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-white uppercase">Let's Play</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400 mb-3 sm:mb-4 drop-shadow-[0_0_15px_rgba(106,239,254,0.5)]">
            Choose Your Game
          </h1>

          <p className="text-[#B3BCCF] text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 md:mb-8 max-w-sm sm:max-w-xl">
            Pick a game from the list below and start playing! Your progress will be saved automatically.
          </p>

          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] hover:-translate-y-0.5 transition-all text-sm sm:text-base"
              onClick={handleInteraction}
              onMouseEnter={handleInteraction}
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
              Browse Games
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get game metadata or use defaults
  const gameInfo = gameMetadata[lastPlayed.gameId] || {
    title: lastPlayed.gameId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    subtitle: 'Arcade Classic',
    iconEmoji: '🎮',
    gradient: 'from-cyan-500 to-blue-700'
  };

  return (
    <div className="relative w-full min-h-[280px] sm:min-h-[340px] md:min-h-[390px] mb-6 sm:mb-8 overflow-hidden rounded-2xl sm:rounded-3xl border border-[#27304a] isolate group shadow-lg shadow-black/50 animate-fade-up">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D18] via-[#0A0D18]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D18] via-[#0A0D18]/50 to-transparent z-10" />
        <div className="w-full h-full bg-[#0f1b3a] group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-45" />
          <div className="absolute bottom-0 w-[900px] h-[250px] bg-gradient-to-t from-cyan-500/20 to-indigo-700/10 blur-[90px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35" />
        </div>
      </div>

      <div className="relative z-20 h-full flex flex-col justify-end p-4 sm:p-6 md:p-8 w-full">
        {/* Last Played Badge */}
        <div className="flex items-center gap-2 mb-3 w-fit px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
          <Clock className="w-3 h-3 text-[#6AEFFE]" />
          <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-white uppercase">
            Last Played {formatLastPlayedTime(lastPlayed.lastPlayed)}
          </span>
        </div>

        {/* Game Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400 mb-3 sm:mb-4 drop-shadow-[0_0_15px_rgba(106,239,254,0.5)]">
          {gameInfo.title} <span className="text-[#6AEFFE]">{gameInfo.iconEmoji}</span>
        </h1>

        {/* Score Stats */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            <div>
              <p className="text-[9px] sm:text-[10px] text-[#B3BCCF] uppercase tracking-wider">High Score</p>
              <p className="text-lg sm:text-xl font-bold text-white">{lastPlayed.highScore.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Play className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
            <div>
              <p className="text-[9px] sm:text-[10px] text-[#B3BCCF] uppercase tracking-wider">Total Played</p>
              <p className="text-lg sm:text-xl font-bold text-white">{formatTotalPlayedTime(lastPlayed.totalPlayedSeconds || 0)}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <Link
            to={`/game/${lastPlayed.gameId}`}
            className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] hover:-translate-y-0.5 transition-all text-sm sm:text-base"
            onClick={handleInteraction}
            onMouseEnter={handleInteraction}
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            Continue Playing
          </Link>
        </div>
      </div>
    </div>
  );
}
