import { Bell, Search, Rocket, MessageSquare, SunMoon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = ['Discover', 'Categories', 'News'];

export default function Header() {
  return (
    <header className="h-16 border-b border-[#1f2944] bg-[#0A0D18]/80 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between gap-5">
      <div className="flex items-center gap-4 min-w-max">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6A7BFE] to-[#6AEFFE] flex items-center justify-center animate-soft-pulse">
          <Rocket className="w-4 h-4 text-white" />
        </div>
        <span className="text-lg font-bold tracking-wide">
          NEXA<span className="text-[#6AEFFE]">GAMEHUB</span>
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-5 text-sm text-gray-400 min-w-max">
        {navItems.map((item) => (
          <NavLink
            key={item}
            to="/dashboard"
            className="hover:text-white transition-colors"
          >
            {item}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1 max-w-lg mx-2">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-[#6AEFFE] transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-[#1f2944] rounded-lg bg-[#0d1326] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#6AEFFE] focus:border-[#6AEFFE] sm:text-sm transition-all"
            placeholder="Search games..."
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 min-w-max">
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
          <SunMoon className="w-4 h-4" />
        </button>
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff4d73] rounded-full"></span>
        </button>
        <button className="hidden sm:block p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
          <MessageSquare className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-[#1f2944] cursor-pointer group">
          <div className="flex flex-col items-end leading-tight">
            <span className="text-sm font-medium text-white group-hover:text-[#6AEFFE] transition-colors">NeonViper</span>
            <span className="text-[11px] text-[#8ea4ff]">Pro Account</span>
          </div>
          <img
            className="h-8 w-8 rounded-full border border-[#2f3f66] group-hover:border-[#6AEFFE] transition-colors"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=NeonViper&backgroundColor=c0aede,b6e3f4"
            alt="NeonViper avatar"
          />
        </div>
      </div>
    </header>
  );
}
