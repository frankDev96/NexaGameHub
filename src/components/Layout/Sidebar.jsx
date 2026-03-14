import { Home, Settings, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';
import { getCurrentUser } from '../../utils/userProfile';

const mainNav = [
  { name: 'Home', icon: Home, path: '/dashboard' },
  { name: 'Settings', icon: Settings, path: '/dashboard' },
];

const handleInteraction = () => {
  initUIAudio();
  playUIClick('light');
};

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const location = useLocation();
  const currentUser = getCurrentUser();

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-fade-up"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          w-[86vw] max-w-72 sm:max-w-80 lg:w-64 border-r border-[#1f2944] bg-[#0b1022] flex-col h-full overflow-y-auto shrink-0 relative custom-scrollbar
          fixed lg:static top-0 left-0 z-50 lg:z-auto
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Mobile Close Button */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-[#1f2944]">
          <div className="flex items-center gap-3">
            <img
              className="h-8 w-8 rounded-full border border-[#2f3f66]"
              src={currentUser?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Player'}
              alt={currentUser?.name || 'Player avatar'}
            />
            <div>
              <p className="text-sm font-semibold">{currentUser?.name || 'Player'}</p>
            </div>
          </div>
          <button
            onClick={onMobileClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block px-4 py-5 border-b border-[#1f2944]">
          <div className="flex items-center gap-3">
            <img
              className="h-8 w-8 rounded-full border border-[#2f3f66]"
              src={currentUser?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Player'}
              alt={currentUser?.name || 'Player avatar'}
            />
            <div>
              <p className="text-sm font-semibold">{currentUser?.name || 'Player'}</p>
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
                  onClick={() => {
                    handleInteraction();
                    onMobileClose();
                  }}
                  onMouseEnter={handleInteraction}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                      ? 'bg-gradient-to-r from-[#3b4bcf66] to-[#6A7BFE33] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-[#8ea4ff]' : ''}`} />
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
    </>
  );
}
