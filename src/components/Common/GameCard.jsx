import { ArrowUpRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';

export default function GameCard({ title, subtitle, iconColor, trending, tag, highScore, iconEmoji = '🎮' }) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const handleInteraction = () => {
    initUIAudio();
    playUIClick('medium');
  };

  return (
    <Link
      to={`/game/${slug}`}
      className="group relative bg-[#121629] rounded-2xl overflow-hidden border border-[#27304a] hover:border-[#6A7BFE]/60 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(106,123,254,0.15)] hover:-translate-y-1 cursor-pointer flex flex-col"
      onClick={handleInteraction}
      onMouseEnter={handleInteraction}
    >
      <div className="relative w-full aspect-[4/3] w-full bg-gradient-to-br from-gray-900 to-black overflow-hidden border-b border-gray-800/50">
        <div className={`absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-tr ${iconColor}`} />
        <div className={`w-16 h-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-gradient-to-b ${iconColor} shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6`}>
          <span className="text-3xl leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]" aria-hidden="true">{iconEmoji}</span>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          {trending ? (
            <div className="flex items-center gap-1 bg-orange-500/20 backdrop-blur min-w-max px-2 py-0.5 rounded text-[10px] font-bold text-orange-400 border border-orange-500/20">
              <Flame className="w-3 h-3" /> Hot
            </div>
          ) : <div />}
          <div className="bg-black/40 backdrop-blur px-2 py-0.5 rounded text-[10px] text-gray-300 font-medium">
            {tag}
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-white font-bold leading-tight group-hover:text-[#6AEFFE] transition-colors">{title}</h3>
            <p className="text-xs text-[#B3BCCF] mt-1 line-clamp-1">{subtitle}</p>
            {highScore && <p className="text-[11px] text-[#7f8ab2] mt-2">HS: {highScore}</p>}
          </div>
          <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0 text-[#6AEFFE]">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
