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

  const navBtn = (tab: ActiveTab, label: string, icon: React.ReactNode) => {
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

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white shadow-sm ring-1 ring-[#111827]/10">
            <Ticket className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#111827]">
              EventBook
            </span>
            <p className="hidden text-[11px] font-medium uppercase tracking-wider text-[#6B7280] sm:block">
              Curated Live Access
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1">
          {navBtn('events', 'Events', <CalendarDays className="h-4 w-4" />)}
          {navBtn('bookings', 'My Bookings', <Ticket className="h-4 w-4" />)}
          {user.role === 'admin' &&
            navBtn('admin', 'Admin Studio', <ShieldCheck className="h-4 w-4" />)}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 md:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D1D5DB] bg-[#F9FAFB] text-xs font-semibold text-[#111827]">
              {initials}
            </div>
            <div className="text-left leading-tight">
              <p className="text-sm font-semibold text-[#111827]">{user.name}</p>
              <p className="text-[11px] font-medium capitalize text-[#6B7280]">
                {user.role}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2 text-sm font-medium text-[#374151] transition-all hover:border-[#111827] hover:bg-[#F9FAFB] hover:text-[#111827]"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
