import { TrendingUp } from 'lucide-react';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';

const handleInteraction = () => {
  initUIAudio();
  playUIClick('light');
};

const topGames = [
  { name: 'Snake Retro', players: '12.4K', trend: '+15%' },
  { name: 'Void Runner', players: '8.2K', trend: '+8%' },
  { name: '2048 Cyber', players: '5.1K', trend: '+3%' },
];

export default function RightPanes() {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 w-full xl:w-80 shrink-0">
      <div className="glass-surface rounded-2xl p-4 sm:p-6 shadow-xl relative overflow-hidden group animate-fade-up">
        <div className="absolute -top-12 -right-12 w-24 h-24 sm:w-32 sm:h-32 bg-[#6A7BFE]/10 rounded-full blur-2xl group-hover:bg-[#6A7BFE]/20 transition-colors" />

        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
          <div className="p-2 sm:p-2.5 bg-gradient-to-br from-[#6A7BFE]/20 to-[#6AEFFE]/10 rounded-xl">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#6A7BFE]" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold leading-none">Trending Games</h3>
            <span className="text-[10px] sm:text-xs text-[#B3BCCF]">Most played this week</span>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {topGames.map((game, index) => (
            <div
              key={game.name}
              className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-gray-900/50 border border-[#293557] hover:border-[#6A7BFE]/30 transition-colors cursor-pointer"
              onClick={handleInteraction}
              onMouseEnter={handleInteraction}
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="text-base sm:text-lg font-bold text-[#8ea4ff] w-4 sm:w-5">{index + 1}</span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">{game.name}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400">{game.players} players</p>
                </div>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-green-400 flex-shrink-0">{game.trend}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
