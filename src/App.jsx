import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import GameDetails from './pages/GameDetails';
import LoginModal from './components/Common/LoginModal';
import { hasCompletedOnboarding, setCurrentUser, getAllUsers } from './utils/userProfile';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const hasOnboarded = hasCompletedOnboarding();

    // Small delay for smooth loading
    setTimeout(() => {
      setIsLoaded(true);
      if (!hasOnboarded) {
        setShowLogin(true);
      }
    }, 100);
  }, []);

  const handleLogin = (user) => {
    setShowLogin(false);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#0A0D18] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6A7BFE] to-[#6AEFFE] flex items-center justify-center animate-soft-pulse mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-[#6AEFFE] font-bold tracking-wider">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      {showLogin && <LoginModal onLogin={handleLogin} />}
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/game/:id" element={<GameDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
