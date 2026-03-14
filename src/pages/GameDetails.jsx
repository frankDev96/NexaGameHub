import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import AppLayout from '../components/Layout/AppLayout';
import SnakePixi from '../components/Games/Snake/SnakePixi';
import { playUIClick, initUIAudio } from '../utils/uiAudio';
import { startGameSession, endGameSession } from '../utils/scoreStorage';

const handleInteraction = () => {
   initUIAudio();
   playUIClick('medium');
};

export default function GameDetails() {
   const { id } = useParams();

   useEffect(() => {
      if (!id) return undefined;

      startGameSession(id);

      return () => {
         endGameSession(id);
      };
   }, [id]);

   if (id === 'snake-retro') {
      return (
         <AppLayout>
            <div className="snake-safe-area px-3 sm:px-4 md:px-6 lg:px-12 py-3 sm:py-4 md:py-6 lg:py-8 w-full max-w-[1600px] mx-auto flex flex-col gap-4 sm:gap-6">
               <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#8ea4ff] hover:text-[#6AEFFE] transition-colors w-fit"
                  onClick={handleInteraction}
                  onMouseEnter={handleInteraction}
               >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Back to Home
               </Link>

               <div className="flex flex-col gap-3 sm:gap-4 md:gap-6">
                  <div>
                     <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 sm:px-3 py-1 text-[9px] sm:text-[10px] tracking-[0.2em] text-emerald-300 w-fit">
                        ARCADE CLASSIC
                     </span>
                     <h1 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
                        Snake Retro <span className="text-[#6AEFFE]">🐍</span>
                     </h1>
                     <p className="mt-2 text-xs sm:text-sm md:text-base text-[#B3BCCF] max-w-2xl">
                        Neon-grid survival. Eat, grow, and keep your cool while the speed ramps up.
                     </p>
                  </div>

                  <div className="w-full flex justify-center">
                     <SnakePixi />
                  </div>
               </div>
            </div>
         </AppLayout>
      );
   }

   // Fallback for other games - simplified full-page view
   const gameTitle = id?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'Game';

   return (
      <AppLayout>
         <div className="px-3 sm:px-4 md:px-6 lg:px-12 py-3 sm:py-4 md:py-6 lg:py-8 w-full max-w-[1600px] mx-auto flex flex-col gap-4 sm:gap-6">
            <Link
               to="/dashboard"
               className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#8ea4ff] hover:text-[#6AEFFE] transition-colors w-fit"
               onClick={handleInteraction}
               onMouseEnter={handleInteraction}
            >
               <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
               Back to Home
            </Link>

            <div className="flex flex-col items-center justify-center min-h-[50vh] sm:min-h-[60vh] gap-4 sm:gap-6 px-4">
               <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-purple-500 to-pink-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center">
                  <span className="text-3xl sm:text-4xl md:text-5xl">🎮</span>
               </div>
               <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white text-center">
                  {gameTitle}
               </h1>
               <p className="text-sm sm:text-base md:text-lg text-[#B3BCCF] text-center max-w-md px-4">
                  Game coming soon! Check back later for updates.
               </p>
            </div>
         </div>
      </AppLayout>
   );
}
