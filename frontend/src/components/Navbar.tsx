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
  const navBtn = (tab: ActiveTab, label: string, icon: React.ReactNode) => {
    const active = activeTab === tab;
    return (
      <button
        type="button"
        onClick={() => onTabChange(tab)}
        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
          active
            ? 'bg-[#111827] text-white'
            : 'text-[#374151] hover:bg-[#E5E7EB] hover:text-[#111827]'
        }`}
      >
        {icon}
        <span>{label}</span>
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111827] text-white">
            <Ticket className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#111827]">
              EventBook
            </span>
            <p className="text-xs text-[#6B7280]">Ticket Booking Platform</p>
          </div>
        </div>

        <nav className="flex items-center gap-1.5">
          {navBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
          {navBtn('bookings', 'My Bookings', <Ticket className="h-4 w-4" />)}
          {user.role === 'admin' &&
            navBtn('admin', 'Admin Studio', <ShieldCheck className="h-4 w-4" />)}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-[#111827]">{user.name}</p>
            <p className="text-xs capitalize text-[#6B7280]">{user.role} account</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB] hover:text-[#111827]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
