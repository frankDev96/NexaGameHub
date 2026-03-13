import { Clock, Trophy, Target, Play, BookmarkPlus, Share2 } from 'lucide-react';
import AppLayout from '../components/Layout/AppLayout';
import GameCard from '../components/Common/GameCard';

export default function GameDetails() {
   return (
      <AppLayout>
         <div className="relative w-full h-[500px] border-b border-[#1f2944] animate-fade-up">
            <div className="absolute inset-0 bg-[#0A0D18]">
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D18] via-[#0A0D18]/80 to-transparent z-10" />
               <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D18] via-[#0A0D18]/40 to-transparent z-10" />

               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-35" />
               <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-20 h-full flex flex-col justify-end px-6 sm:px-12 pb-12 w-full max-w-[1600px] mx-auto">
               <span className="mb-4 inline-flex items-center rounded-full border border-[#334272] bg-[#111b35]/80 px-3 py-1 text-[10px] tracking-[0.2em] text-[#8ea4ff] w-fit">
                  TRENDING ACTION RPG
               </span>
               <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6 drop-shadow-[0_0_20px_rgba(106,239,254,0.3)]">
                  NEON DRIFTER <span className="text-[#6AEFFE]">2077</span>
               </h1>

               <p className="max-w-3xl text-lg text-[#bdc9e8] mb-6">Navigate the chrome-plated sprawl of Neo-Tokyo. As a rogue drifter, rewrite the digital DNA of a city consumed by corporate greed and cyber-anarchy.</p>

               <div className="flex flex-wrap items-center gap-4 mb-4">
                  <button className="flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] hover:-translate-y-0.5 transition-all text-lg">
                     <Play className="w-6 h-6 fill-white" />
                     Play Now
                  </button>
                  <button className="flex items-center gap-2 px-6 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-gray-700 text-white font-bold rounded-xl transition-all">
                     <BookmarkPlus className="w-5 h-5" />
                     Add to Library
                  </button>
                  <button className="p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-gray-700 text-white rounded-xl transition-all">
                     <Share2 className="w-5 h-5" />
                  </button>
               </div>
            </div>
         </div>

         <div className="px-6 sm:px-12 py-10 w-full max-w-[1600px] mx-auto flex flex-col xl:flex-row gap-10">

            <div className="flex-1 min-w-0">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-[#121629] border border-[#27304a] rounded-2xl p-6 relative overflow-hidden animate-fade-up">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
                     <Clock className="w-8 h-8 text-blue-400 mb-4" />
                     <p className="text-[#B3BCCF] font-medium text-sm uppercase tracking-wider">Total Playtime</p>
                     <h3 className="text-white font-bold text-3xl">124 hrs</h3>
                     <p className="text-[11px] text-[#49f5b8] mt-1">+12h this week</p>
                  </div>

                  <div className="bg-[#121629] border border-[#27304a] rounded-2xl p-6 relative overflow-hidden animate-fade-up" style={{ animationDelay: '0.07s' }}>
                     <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-xl" />
                     <Trophy className="w-8 h-8 text-yellow-400 mb-4" />
                     <p className="text-[#B3BCCF] font-medium text-sm mb-1 uppercase tracking-wider">Achievements</p>
                     <div className="flex justify-between items-baseline mb-2">
                        <h3 className="text-white font-bold text-3xl">42<span className="text-lg text-gray-500">/50</span></h3>
                        <span className="text-gray-400 text-sm font-semibold">84%</span>
                     </div>
                     <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 w-[84%]" />
                     </div>
                  </div>

                  <div className="bg-[#121629] border border-[#27304a] rounded-2xl p-6 relative overflow-hidden animate-fade-up" style={{ animationDelay: '0.14s' }}>
                     <div className="absolute top-0 right-0 w-24 h-24 bg-[#6AEFFE]/10 rounded-full blur-xl" />
                     <Target className="w-8 h-8 text-[#6AEFFE] mb-4" />
                     <p className="text-[#B3BCCF] font-medium text-sm uppercase tracking-wider">Current Level</p>
                     <h3 className="text-white font-bold text-3xl">Lvl 78</h3>
                     <p className="text-[11px] text-[#8ea4ff] mt-1">Legendary Rank</p>
                  </div>
               </div>

               <h2 className="text-2xl font-bold tracking-tight mb-6">Recent Updates</h2>
               <div className="bg-[#121629] border border-[#27304a] rounded-2xl overflow-hidden mb-12">
                  <div className="p-6 border-b border-gray-800 hover:bg-white/5 transition-colors cursor-pointer">
                     <div className="flex justify-between mb-2">
                        <h3 className="text-[#6AEFFE] font-bold text-lg">Patch 2.0.4: Cyber-Heist Expansion</h3>
                        <span className="text-[#B3BCCF] text-sm">2 days ago</span>
                     </div>
                     <p className="text-gray-400 text-sm line-clamp-2">Added 3 new mission chains in the Sub-Level 7 district, fixed lighting artifacts on RTX cards, and rebalanced the Plasma Ripper damage scaling.</p>
                  </div>
                  <div className="p-6 hover:bg-white/5 transition-colors cursor-pointer">
                     <div className="flex justify-between mb-2">
                        <h3 className="text-white font-bold text-lg">Performance Stability Hotfix</h3>
                        <span className="text-[#B3BCCF] text-sm">1 week ago</span>
                     </div>
                     <p className="text-gray-400 text-sm line-clamp-2">Addressed memory leaks occurring during prolonged sessions in the Neon District and improved DLSS 3.5 implementation.</p>
                  </div>
               </div>

               <h2 className="text-2xl font-bold tracking-tight mb-6 uppercase italic">Similar Games</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <GameCard
                     title="Shadow Mantle: Origins"
                     subtitle="RPG / Fantasy"
                     iconColor="from-gray-700 to-gray-900"
                     tag="RPG"
                     highScore="$49.99"
                  />
                  <GameCard
                     title="Velocity Core X"
                     subtitle="Racing / Sci-Fi"
                     iconColor="from-[#6AEFFE] to-blue-700"
                     trending={true}
                     tag="Racing"
                     highScore="$29.99"
                  />
                  <GameCard
                     title="Unit-7 Protocol"
                     subtitle="Strategy / Stealth"
                     iconColor="from-cyan-500 to-slate-800"
                     tag="Strategy"
                     highScore="$34.99"
                  />
                  <GameCard
                     title="Void Horizon"
                     subtitle="Exploration / Space"
                     iconColor="from-yellow-500 to-orange-700"
                     tag="Exploration"
                     highScore="$19.99"
                  />
               </div>
            </div>

            <div className="w-full xl:w-80 shrink-0">
               <div className="bg-[#121629] border border-[#27304a] rounded-2xl p-6 sticky top-24">
                  <h3 className="text-sm font-bold mb-6 text-[#8ea4ff] tracking-[0.2em] uppercase">Game Metadata</h3>

                  <div className="space-y-4">
                     <div>
                        <span className="text-[#B3BCCF] text-[11px] block mb-1 uppercase tracking-widest">Publisher</span>
                        <span className="text-white font-semibold">Nexa Interactive Studios</span>
                     </div>
                     <div>
                        <span className="text-[#B3BCCF] text-[11px] block mb-1 uppercase tracking-widest">Developer</span>
                        <span className="text-white font-semibold">Obsidian Cyberworks</span>
                     </div>
                     <div>
                        <span className="text-[#B3BCCF] text-[11px] block mb-1 uppercase tracking-widest">Release Date</span>
                        <span className="text-white font-semibold">Nov 14, 2023</span>
                     </div>

                     <div className="pt-4 mt-4 border-t border-gray-800">
                        <span className="text-[#B3BCCF] text-[11px] block mb-3 uppercase tracking-widest">Tags</span>
                        <div className="flex flex-wrap gap-2">
                           {['Cyberpunk', 'Open World', 'RPG', 'Action'].map(t => (
                              <span key={t} className="px-3 py-1 bg-[#0A0D18] border border-gray-700 rounded-lg text-xs font-semibold text-gray-300 hover:text-white hover:border-[#6AEFFE] transition-colors cursor-pointer">
                                 {t}
                              </span>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </AppLayout>
   );
}
