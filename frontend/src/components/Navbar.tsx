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
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
          active
            ? 'bg-[#111827] text-white shadow-sm'
            : 'text-[#6B7280] hover:bg-white hover:text-[#111827]'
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
        className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition-colors ${
          active ? 'text-[#111827]' : 'text-[#6B7280]'
        }`}
      >
        <div
          className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
            active ? 'bg-[#111827] text-white' : 'bg-transparent'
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
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white shadow-sm sm:h-10 sm:w-10">
              <Ticket className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-base font-bold tracking-tight text-[#111827] sm:text-lg">
                EventBook
              </span>
              <p className="hidden text-[11px] font-medium uppercase tracking-wider text-[#6B7280] sm:block">
                Curated Live Access
              </p>
            </div>
          </div>

          {/* Desktop Segmented Navigation */}
          <nav className="hidden items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1 md:flex">
            {desktopNavBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
            {desktopNavBtn('bookings', 'My Bookings', <Ticket className="h-4 w-4" />)}
            {user.role === 'admin' &&
              desktopNavBtn('admin', 'Admin Studio', <ShieldCheck className="h-4 w-4" />)}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D1D5DB] bg-[#F9FAFB] text-xs font-semibold text-[#111827]">
                {initials}
              </div>
              <div className="hidden text-left leading-tight lg:block">
                <p className="text-sm font-semibold text-[#111827]">{user.name}</p>
                <p className="text-[11px] font-medium capitalize text-[#6B7280]">
                  {user.role}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Sign out"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-semibold text-[#374151] transition-all hover:border-[#111827] hover:bg-[#F9FAFB] hover:text-[#111827] sm:px-3.5 sm:text-sm"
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
        className="fixed inset-x-0 bottom-0 z-40 flex items-center border-t border-[#E5E7EB] bg-white/95 px-2 pb-1 pt-0.5 backdrop-blur-md md:hidden"
      >
        {mobileTabBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
        {mobileTabBtn('bookings', 'Bookings', <Ticket className="h-4 w-4" />)}
        {user.role === 'admin' &&
          mobileTabBtn('admin', 'Admin', <ShieldCheck className="h-4 w-4" />)}
      </nav>
    </>
  );
}
