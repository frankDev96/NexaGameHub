import { Target, MessageSquare, Joystick, UserPlus } from 'lucide-react';

const friends = [
  { name: 'Alex', status: 'In Lobby', statusColor: 'bg-green-500' },
  { name: 'Sarah', status: 'Offline', statusColor: 'bg-gray-600' },
  { name: 'Jordan', status: 'Playing Void Runner', statusColor: 'bg-[#6AEFFE]' },
];

export default function RightPanes() {
  return (
    <div className="flex flex-col gap-6 w-80 shrink-0">
      <div className="glass-surface rounded-2xl p-6 shadow-xl relative overflow-hidden group animate-fade-up">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#6A7BFE]/10 rounded-full blur-2xl group-hover:bg-[#6A7BFE]/20 transition-colors" />

        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 bg-gradient-to-br from-orange-500/20 to-red-500/10 rounded-xl">
            <Target className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <h3 className="text-white font-bold leading-none">Daily Challenge</h3>
            <span className="text-xs text-[#B3BCCF]">Resets in 11h 24m</span>
          </div>
        </div>

        <div className="bg-gray-900/50 border border-[#293557] rounded-xl p-4 relative overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
          <h4 className="text-white font-semibold text-lg mb-1">Top Sniper</h4>
          <p className="text-sm text-gray-400 mb-3">Get 50 headshots in Ranked Matchmaking.</p>
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-[#6AEFFE]">XP +500</span>
            <span className="text-gray-400">12 / 50</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-gray-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full w-1/4" />
          </div>
        </div>
      </div>

      <div className="glass-surface rounded-2xl p-6 shadow-xl flex-1 animate-fade-up" style={{ animationDelay: '0.08s' }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-bold text-lg">Friends Online</h3>
          <span className="bg-gray-900 text-gray-400 px-2 py-0.5 rounded text-xs font-semibold">12</span>
        </div>

        <div className="flex flex-col gap-4">
          {friends.map((friend) => (
            <div key={friend.name} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${friend.name}&backgroundColor=c0aede`}
                    className="w-10 h-10 rounded-full border border-gray-800"
                    alt={friend.name}
                  />
                  <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-2 border-[#0A0D18] rounded-full ${friend.statusColor}`} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm group-hover:text-[#6AEFFE] transition-colors">{friend.name}</p>
                  <p className="text-[#B3BCCF] text-xs">{friend.status}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors">
                  <Joystick className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-2.5 border border-[#2a355a] hover:bg-white/5 rounded-xl text-xs font-bold text-gray-300 hover:text-white transition-colors flex items-center justify-center gap-2">
          <UserPlus className="w-3.5 h-3.5" /> Invite Friends
        </button>
      </div>
    </div>
  );
}
