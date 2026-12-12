import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthView } from './components/AuthView';
import { Navbar, type ActiveTab } from './components/Navbar';
import { EventsDashboard } from './components/EventsDashboard';
import { MyBookingsView } from './components/MyBookingsView';
import { AdminDashboard } from './components/AdminDashboard';
import type { User } from './types';

const TOKEN_KEY = 'eventbook_token';
const USER_KEY = 'eventbook_user';

export function App() {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY)
  );
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('events');
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleAuthSuccess = (newToken: string, newUser: User) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    setShowAuth(false);
    setActiveTab('events');
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
    setShowAuth(false);
  };

  if (!token || !user) {
    if (!showAuth) {
      return (
        <LandingPage
          onOpenAuth={(mode) => {
            setAuthMode(mode);
            setShowAuth(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      );
    }
    return (
      <AuthView
        initialMode={authMode}
        onBack={() => setShowAuth(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF6ED] text-[#111110]">
      <Navbar
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-6 sm:px-6 md:pb-12 md:pt-8 lg:px-8">
        {activeTab === 'events' && (
          <EventsDashboard token={token} onBooked={() => {}} />
        )}
        {activeTab === 'bookings' && <MyBookingsView token={token} />}
        {activeTab === 'admin' && user.role === 'admin' && (
          <AdminDashboard token={token} />
        )}
      </main>

      <footer className="hidden border-t border-[#E7DED0] bg-[#FBF6ED] py-5 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-xs text-[#6F6A61] lg:px-8">
          <span>EventBook · Curated Live Access</span>
          <span>Concerts · Theatre · Sports · Conferences</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
