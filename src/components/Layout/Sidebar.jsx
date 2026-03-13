import { Home, Library, Store, Users, Settings, Trophy } from 'lucide-react';

const mainNav = [
  { name: 'Home', icon: Home, active: false },
  { name: 'Library', icon: Library, active: false },
  { name: 'Store', icon: Store, active: true },
  { name: 'Friends', icon: Users, active: false },
  { name: 'Settings', icon: Settings, active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-[#1f2944] bg-[#0b1022] flex-col h-full overflow-y-auto shrink-0 relative custom-scrollbar hidden md:flex">
      <div className="px-4 py-5 border-b border-[#1f2944]">
        <div className="flex items-center gap-3">
          <img
            className="h-8 w-8 rounded-full border border-[#2f3f66]"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=NeonViper&backgroundColor=c0aede,b6e3f4"
            alt="NeonViper avatar"
          />
          <div>
            <p className="text-sm font-semibold">NexaGameHub</p>
            <p className="text-[11px] text-gray-400">Pro Account</p>
          </div>
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-6">
        <nav className="flex flex-col gap-1">
          {mainNav.map((item) => (
            <button
              key={item.name}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${item.active
                  ? 'bg-gradient-to-r from-[#3b4bcf66] to-[#6A7BFE33] text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <item.icon className={`w-4 h-4 ${item.active ? 'text-[#8ea4ff]' : ''}`} />
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#131b34] to-[#10162b] border border-[#26335a] animate-float">
          <p className="text-xs tracking-widest text-[#8ea4ff] uppercase mb-2">Weekly League</p>
          <p className="text-sm text-gray-300 mb-4">Compete and earn rare cyber skins in this week's tournament.</p>
          <button className="w-full py-2 rounded-lg bg-gradient-to-r from-[#6A7BFE] to-[#5369ff] hover:brightness-110 text-white text-sm font-semibold transition-all">
            <span className="inline-flex items-center gap-2">
              <Trophy className="w-4 h-4" /> Join Tournament
            </span>
          </button>
        </div>

        <div className="mt-auto pt-6">
          <button className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#6A7BFE] to-[#4f5be8] text-white text-sm font-semibold shadow-[0_0_24px_rgba(106,123,254,0.35)] hover:shadow-[0_0_30px_rgba(106,123,254,0.5)] transition-shadow">
            Join Tournament
          </button>
          <p className="text-[11px] text-gray-500 mt-2 text-center">Compete in 03h 26m</p>
          <div className="mt-3 h-px bg-[#1f2944]" />
          <p className="text-[11px] text-gray-600 mt-3 text-center">© 2026 NexaGameHub</p>
        </div>
      </div>
    </aside>
  );
}
