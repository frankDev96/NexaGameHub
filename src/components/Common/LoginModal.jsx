import { useState } from 'react';
import { X } from 'lucide-react';
import { AVATARS, createUser } from '../../utils/userProfile';
import { playUIClick, initUIAudio } from '../../utils/uiAudio';

const handleInteraction = () => {
  initUIAudio();
  playUIClick('light');
};

export default function LoginModal({ onLogin }) {
  const [step, setStep] = useState(1);
  const [playerName, setPlayerName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [error, setError] = useState('');

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim().length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleAvatarSelect = (avatarId) => {
    handleInteraction();
    setSelectedAvatar(avatarId);
  };

  const handleComplete = () => {
    if (!selectedAvatar) {
      setError('Please select an avatar');
      return;
    }
    
    handleInteraction();
    const user = createUser(playerName.trim(), selectedAvatar);
    if (user) {
      onLogin(user);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#0A0D18] border border-[#27304a] rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="relative z-10 px-6 py-4 border-b border-[#27304a]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Welcome to NexaGameHub</h2>
              <p className="text-xs text-[#B3BCCF] mt-1">Create your profile to get started</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 ? (
            /* Step 1: Enter Name */
            <form onSubmit={handleNameSubmit} className="space-y-4">
              <div>
                <label htmlFor="playerName" className="block text-sm font-medium text-[#B3BCCF] mb-2">
                  What should we call you?
                </label>
                <input
                  type="text"
                  id="playerName"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#0d1326] border border-[#1f2944] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6A7BFE] focus:border-transparent"
                  maxLength={20}
                  autoFocus
                />
                {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] transition-all"
                onClick={handleInteraction}
              >
                Continue
              </button>
            </form>
          ) : (
            /* Step 2: Choose Avatar */
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-[#B3BCCF] mb-3">Choose your avatar</p>
                <div className="grid grid-cols-5 gap-2">
                  {AVATARS.map((avatar) => (
                    <button
                      key={avatar.id}
                      onClick={() => handleAvatarSelect(avatar.id)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedAvatar === avatar.id
                          ? 'border-[#6AEFFE] shadow-[0_0_20px_rgba(106,239,254,0.5)] scale-105'
                          : 'border-[#27304a] hover:border-[#6A7BFE]/50'
                      }`}
                    >
                      <img
                        src={avatar.url}
                        alt={avatar.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
                {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleInteraction();
                    setStep(1);
                    setError('');
                  }}
                  className="flex-1 py-3 bg-[#0d1326] border border-[#1f2944] hover:bg-white/5 text-white font-medium rounded-xl transition-all"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleComplete}
                  className="flex-1 py-3 bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] transition-all"
                >
                  Let's Play!
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="px-6 pb-4">
          <div className="flex gap-2">
            <div className={`h-1 flex-1 rounded-full transition-all ${step >= 1 ? 'bg-[#6A7BFE]' : 'bg-[#27304a]'}`} />
            <div className={`h-1 flex-1 rounded-full transition-all ${step >= 2 ? 'bg-[#6A7BFE]' : 'bg-[#27304a]'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
