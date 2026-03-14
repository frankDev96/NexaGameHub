import AppLayout from '../components/Layout/AppLayout';
import FeaturedGame from '../components/Dashboard/FeaturedGame';
import RightPanes from '../components/Dashboard/RightPanes';
import GameCard from '../components/Common/GameCard';

const trendingGames = [
  {
    title: 'Snake Retro',
    subtitle: 'Classic arcade action reborn',
    iconColor: 'from-green-500 to-emerald-700',
    iconEmoji: '🐍',
    trending: true,
    tag: 'Arcade',
    highScore: '12,450',
  },
  {
    title: '2048: Cyber',
    subtitle: 'Puzzle solving in 2077',
    iconColor: 'from-purple-500 to-pink-700',
    iconEmoji: '🧩',
    trending: false,
    tag: 'Puzzle',
    highScore: '65,536',
  },
  {
    title: 'Void Runner 2D',
    subtitle: 'Escape the endless loop',
    iconColor: 'from-blue-500 to-indigo-700',
    iconEmoji: '🏃',
    trending: true,
    tag: 'Platformer',
    highScore: '4.20M',
  },
  {
    title: 'Apex Legends',
    subtitle: 'Battle Royale',
    iconColor: 'from-red-500 to-orange-700',
    iconEmoji: '🎯',
    trending: false,
    tag: 'Shooter',
    highScore: '228,700',
  }
];

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 w-full max-w-[1600px] mx-auto flex flex-col xl:flex-row gap-4 sm:gap-6 md:gap-8">
        <div className="flex-1 min-w-0">
          <FeaturedGame />

          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">Popular Games</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {trendingGames.map((game) => (
              <GameCard key={game.title} {...game} />
            ))}

            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#27304a] bg-[#10172b] min-h-[240px] sm:min-h-[260px] opacity-70"
              >
                <div className="h-[130px] sm:h-[150px] bg-gradient-to-br from-[#1b2442] to-[#10172b] border-b border-[#27304a]" />
                <div className="p-3 sm:p-4 space-y-2">
                  <div className="h-2.5 sm:h-3 rounded bg-[#202a4a] w-3/4" />
                  <div className="h-2 sm:h-2.5 rounded bg-[#1b2340] w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hidden on mobile/tablet, visible on large screens */}
        <div className="hidden lg:block xl:w-80 shrink-0">
          <RightPanes />
        </div>
      </div>
    </AppLayout>
  );
}
