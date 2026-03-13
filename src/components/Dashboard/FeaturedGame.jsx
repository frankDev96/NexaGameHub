import { Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedGame() {
  return (
    <div className="relative w-full min-h-[390px] mb-8 overflow-hidden rounded-3xl border border-[#27304a] isolate group shadow-lg shadow-black/50 animate-fade-up">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D18] via-[#0A0D18]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D18] via-[#0A0D18]/50 to-transparent z-10" />
        <div className="w-full h-full bg-[#0f1b3a] group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-45" />
          <div className="absolute bottom-0 w-[900px] h-[250px] bg-gradient-to-t from-cyan-500/20 to-indigo-700/10 blur-[90px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35" />
        </div>
      </div>

      <div className="relative z-20 h-full flex flex-col justify-end p-8 w-full md:w-2/3">
        <div className="flex items-center gap-2 mb-3 w-fit px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
          <span className="w-2 h-2 rounded-full bg-[#6AEFFE] animate-pulse" />
          <span className="text-[10px] font-bold tracking-wider text-white uppercase">Trending Now</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400 mb-4 drop-shadow-[0_0_15px_rgba(106,239,254,0.5)]">
          NEON DRIFTER <span className="text-[#6AEFFE]">2077</span>
        </h1>

        <p className="text-[#B3BCCF] text-sm md:text-base leading-relaxed mb-8 max-w-xl">
          The neon-soaked streets of Neo-Tokyo await. Master the art of high-speed survival in this adrenaline-pumping synthwave racer.
        </p>

        <div className="flex items-center gap-4">
          <Link to="/game/neon-drifter-2077" className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] hover:-translate-y-0.5 transition-all">
            <Play className="w-5 h-5 fill-white" />
            Play Now
          </Link>

          <button className="p-3.5 bg-[#0A0D18]/50 hover:bg-white/10 backdrop-blur-md border border-gray-700 hover:border-white/30 text-white rounded-xl transition-all hover:-translate-y-0.5 group">
            <Plus className="w-5 h-5 group-hover:text-[#6AEFFE] transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
}
