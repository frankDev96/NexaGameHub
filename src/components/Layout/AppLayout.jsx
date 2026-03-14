import { useEffect, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themePreference, setThemePreference] = useState(() => {
    const saved = localStorage.getItem('nexagamehub_theme_preference') || localStorage.getItem('nexagamehub_theme') || 'dark';
    if (saved === 'night') return 'dark';
    if (saved === 'light' || saved === 'system' || saved === 'dark') return saved;
    return 'dark';
  });
  const [systemTheme, setSystemTheme] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const effectiveTheme = themePreference === 'system' ? systemTheme : themePreference;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', effectiveTheme);
  }, [effectiveTheme]);

  useEffect(() => {
    localStorage.setItem('nexagamehub_theme_preference', themePreference);
  }, [themePreference]);

  const toggleTheme = () => {
    setThemePreference((prev) => {
      if (prev === 'dark') return 'light';
      if (prev === 'light') return 'system';
      return 'dark';
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-nexa-bg)] text-white flex flex-col font-sans overflow-x-hidden">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onMenuToggle={() => setMobileMenuOpen((prev) => !prev)}
        themePreference={themePreference}
        effectiveTheme={effectiveTheme}
        onThemeToggle={toggleTheme}
      />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
        />
        <main className="flex-1 min-w-0 overflow-y-auto w-full bg-gradient-to-b from-[#0f1530]/35 to-transparent animate-fade-up">
          {children}
        </main>
      </div>
    </div>
  );
}
