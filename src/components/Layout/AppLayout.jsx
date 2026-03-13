import Header from './Header';
import Sidebar from './Sidebar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--color-nexa-bg)] text-white flex flex-col font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto w-full bg-gradient-to-b from-[#0f1530]/35 to-transparent animate-fade-up">
          {children}
        </main>
      </div>
    </div>
  );
}
