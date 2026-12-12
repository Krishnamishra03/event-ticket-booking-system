import { CalendarDays, LogOut, ShieldCheck, Ticket } from 'lucide-react';
import type { User } from '../types';

export type ActiveTab = 'events' | 'bookings' | 'admin';

interface NavbarProps {
  user: User;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onLogout: () => void;
}

export function Navbar({ user, activeTab, onTabChange, onLogout }: NavbarProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const desktopNavBtn = (tab: ActiveTab, label: string, icon: React.ReactNode) => {
    const active = activeTab === tab;
    return (
      <button
        type="button"
        onClick={() => onTabChange(tab)}
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
          active
            ? 'bg-[#111110] text-white shadow-xs'
            : 'text-[#4A4740] hover:bg-[#FBF6ED] hover:text-[#111110]'
        }`}
      >
        {icon}
        <span>{label}</span>
      </button>
    );
  };

  const mobileTabBtn = (tab: ActiveTab, label: string, icon: React.ReactNode) => {
    const active = activeTab === tab;
    return (
      <button
        type="button"
        onClick={() => onTabChange(tab)}
        className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
          active ? 'text-[#FF4D00]' : 'text-[#6F6A61]'
        }`}
      >
        <div
          className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
            active ? 'bg-[#FF4D00] text-white' : 'bg-transparent'
          }`}
        >
          {icon}
        </div>
        <span>{label}</span>
      </button>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E7DED0] bg-[#FBF6ED]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF4D00] text-white shadow-xs sm:h-10 sm:w-10">
              <Ticket className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="leading-tight">
              <span className="font-archivo text-base tracking-tight text-[#111110] sm:text-lg">
                EventBook
              </span>
            </div>
          </div>

          {/* Centered Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-xl border border-[#E7DED0] bg-white p-1 md:flex"
          >
            {desktopNavBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
            {desktopNavBtn('bookings', 'My Bookings', <Ticket className="h-4 w-4" />)}
            {user.role === 'admin' &&
              desktopNavBtn('admin', 'Admin Studio', <ShieldCheck className="h-4 w-4" />)}
          </nav>

          {/* Right User & Sign Out */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD5C5] bg-white text-xs font-bold text-[#111110]">
                {initials}
              </div>
              <div className="hidden text-left leading-tight lg:block">
                <p className="text-sm font-semibold text-[#111110]">{user.name}</p>
                <p className="text-[11px] font-medium capitalize text-[#6F6A61]">
                  {user.role}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Sign out"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DFD5C5] bg-white px-3 py-2 text-xs font-semibold text-[#111110] transition-colors hover:border-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:px-3.5 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom App Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center border-t border-[#E7DED0] bg-[#FBF6ED]/95 px-2 pb-1 pt-0.5 backdrop-blur-md md:hidden"
      >
        {mobileTabBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
        {mobileTabBtn('bookings', 'My Bookings', <Ticket className="h-4 w-4" />)}
        {user.role === 'admin' &&
          mobileTabBtn('admin', 'Admin', <ShieldCheck className="h-4 w-4" />)}
      </nav>
    </>
  );
}
