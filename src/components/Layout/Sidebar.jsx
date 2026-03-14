import { Home, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';

const mainNav = [
  { name: 'Home', icon: Home, path: '/dashboard' },
  { name: 'Settings', icon: Settings, path: '/dashboard' },
];

const handleInteraction = () => {
  initUIAudio();
  playUIClick('light');
};

export default function Sidebar() {
  const location = useLocation();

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
          {mainNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={handleInteraction}
                onMouseEnter={handleInteraction}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${isActive
                  ? 'bg-gradient-to-r from-[#3b4bcf66] to-[#6A7BFE33] text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-[#8ea4ff]' : ''}`} />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6">
          <div className="h-px bg-[#1f2944]" />
          <p className="text-[11px] text-gray-600 mt-3 text-center">© 2026 NexaGameHub</p>
        </div>
      </div>
    </aside>
  );
}
