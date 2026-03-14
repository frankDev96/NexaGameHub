import { useState } from 'react';
import { Bell, Search, Rocket, Moon, Sun, Monitor, Menu, X } from 'lucide-react';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';
import { getCurrentUser } from '../../utils/userProfile';

const handleInteraction = () => {
  initUIAudio();
  playUIClick('light');
};

export default function Header({ mobileMenuOpen, onMenuToggle, themePreference, effectiveTheme, onThemeToggle }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const currentUser = getCurrentUser();

  const themeLabel = themePreference === 'system'
    ? `System (${effectiveTheme})`
    : themePreference;
  const nextThemeLabel = themePreference === 'dark'
    ? 'light'
    : themePreference === 'light'
      ? 'system'
      : 'dark';

  return (
    <header className="h-16 border-b border-[#1f2944] bg-[#0A0D18]/80 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-5 w-full">
      {/* Logo Section */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
          onClick={() => {
            handleInteraction();
            onMenuToggle();
          }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6A7BFE] to-[#6AEFFE] flex items-center justify-center animate-soft-pulse flex-shrink-0">
          <Rocket className="w-4 h-4 text-white" />
        </div>
        <span className="text-base sm:text-lg font-bold tracking-wide truncate hidden sm:block">
          NEXA<span className="text-[#6AEFFE]">GAMEHUB</span>
        </span>
      </div>

      {/* Desktop Search */}
      <div className="hidden lg:block flex-1 max-w-lg mx-2">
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

      {/* Right Actions */}
      <div className="flex items-center gap-1 sm:gap-2 min-w-0">
        {/* Mobile Search Toggle */}
        <button
          className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => {
            handleInteraction();
            setSearchOpen(!searchOpen);
          }}
          aria-label="Toggle search"
        >
          <Search className="w-5 h-5" />
        </button>

        <button
          className="flex p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => {
            handleInteraction();
            onThemeToggle?.();
          }}
          onMouseEnter={handleInteraction}
          aria-label="Toggle theme"
          title={`Theme: ${themeLabel}. Switch to ${nextThemeLabel}`}
        >
          {themePreference === 'dark' && <Moon className="w-5 h-5" />}
          {themePreference === 'light' && <Sun className="w-5 h-5" />}
          {themePreference === 'system' && <Monitor className="w-5 h-5" />}
        </button>

        <button
          className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative"
          onClick={handleInteraction}
          onMouseEnter={handleInteraction}
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff4d73] rounded-full"></span>
        </button>

        {/* User Profile - Collapsed on Mobile */}
        <div
          className="flex items-center gap-1 sm:gap-2 pl-2 sm:pl-3 border-l border-[#1f2944] cursor-pointer group"
          onClick={handleInteraction}
          onMouseEnter={handleInteraction}
        >
          <div className="hidden sm:flex flex-col items-end leading-tight">
            <span className="text-xs sm:text-sm font-medium text-white group-hover:text-[#6AEFFE] transition-colors">
              {currentUser?.name || 'Player'}
            </span>
          </div>
          <img
            className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-[#2f3f66] group-hover:border-[#6AEFFE] transition-colors flex-shrink-0"
            src={currentUser?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Player'}
            alt={currentUser?.name || 'Player avatar'}
          />
        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0A0D18]/95 backdrop-blur-md border-b border-[#1f2944] p-4 z-50 animate-fade-up">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-[#1f2944] rounded-lg bg-[#0d1326] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#6AEFFE] focus:border-[#6AEFFE] text-sm transition-all"
              placeholder="Search games..."
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
