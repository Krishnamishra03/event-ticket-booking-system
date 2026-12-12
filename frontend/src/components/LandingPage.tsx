import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  Ticket,
  X
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

interface LineupEvent {
  code: string;
  day: string;
  month: string;
  isoDate: string;
  title: string;
  venue: string;
  city: string;
  category: 'Concerts' | 'Theatre' | 'Conferences' | 'Sports';
  time: string;
  seatsLeft: number;
  price: string;
  image: string;
}

const LINEUP: LineupEvent[] = [
  {
    code: 'CON-2026',
    day: '19',
    month: 'DEC',
    isoDate: '2026-12-19',
    title: 'Midnight Symphony Orchestra',
    venue: 'Grand Philharmonic Hall, Mumbai',
    city: 'Mumbai',
    category: 'Concerts',
    time: '11:30 AM',
    seatsLeft: 118,
    price: '$75',
    image: '/images/event-orchestra.jpg'
  },
  {
    code: 'THT-310',
    day: '22',
    month: 'DEC',
    isoDate: '2026-12-22',
    title: 'The Glass Menagerie: Revival',
    venue: 'Prithvi Royal Theatre',
    city: 'Mumbai',
    category: 'Theatre',
    time: '07:00 PM',
    seatsLeft: 80,
    price: '$45',
    image: '/images/event-theatre.jpg'
  },
  {
    code: 'TECH-404',
    day: '26',
    month: 'DEC',
    isoDate: '2026-12-26',
    title: 'Cloud & AI Architecture Summit',
    venue: 'Bengaluru International Convention Centre',
    city: 'Bengaluru',
    category: 'Conferences',
    time: '10:00 AM',
    seatsLeft: 250,
    price: '$149',
    image: '/images/event-conference.jpg'
  },
  {
    code: 'SPT-880',
    day: '02',
    month: 'JAN',
    isoDate: '2027-01-02',
    title: 'Premier City Derby Finals',
    venue: 'National Stadium Arena',
    city: 'National Arena',
    category: 'Sports',
    time: '06:30 PM',
    seatsLeft: 500,
    price: '$60',
    image: '/images/event-stadium.jpg'
  }
];

const CATEGORY_TABS = [
  'All events',
  'Concerts',
  'Theatre',
  'Conferences',
  'Sports'
] as const;

const CITIES = ['All cities', 'Mumbai', 'Bengaluru', 'National Arena'];

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Local search & filter state
  const [keyword, setKeyword] = useState('');
  const [selectedCity, setSelectedCity] = useState('All cities');
  const [selectedDate, setSelectedDate] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORY_TABS)[number]>('All events');

  const filteredEvents = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return LINEUP.filter((ev) => {
      if (activeCategory !== 'All events' && ev.category !== activeCategory) {
        return false;
      }
      if (selectedCity !== 'All cities' && ev.city !== selectedCity) {
        return false;
      }
      if (selectedDate && ev.isoDate !== selectedDate) {
        return false;
      }
      if (q) {
        const matchesTitle = ev.title.toLowerCase().includes(q);
        const matchesVenue = ev.venue.toLowerCase().includes(q);
        const matchesCode = ev.code.toLowerCase().includes(q);
        if (!matchesTitle && !matchesVenue && !matchesCode) {
          return false;
        }
      }
      return true;
    });
  }, [keyword, selectedCity, selectedDate, activeCategory]);

  const hasActiveFilters =
    keyword.trim() !== '' ||
    selectedCity !== 'All cities' ||
    selectedDate !== '' ||
    activeCategory !== 'All events';

  const resetFilters = () => {
    setKeyword('');
    setSelectedCity('All cities');
    setSelectedDate('');
    setActiveCategory('All events');
  };

  const scrollToLineup = () => {
    const el = document.getElementById('lineup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToLineup();
  };

  return (
    <div className="min-h-screen bg-[#FBF6ED] text-[#111110]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7DED0] bg-[#FBF6ED]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF4D00] text-white shadow-sm">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="font-archivo text-lg tracking-tight text-[#111110]">
              EventBook
            </span>
          </a>

          {/* Centered Desktop Nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-sm font-medium text-[#4A4740] md:flex"
          >
            <a
              href="#lineup"
              className="rounded-md px-1 py-0.5 transition-colors hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              Lineup
            </a>
            <a
              href="#categories"
              className="rounded-md px-1 py-0.5 transition-colors hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              Categories
            </a>
            <a
              href="#about"
              className="rounded-md px-1 py-0.5 transition-colors hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              How it works
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-[#111110] transition-colors hover:text-[#FF4D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:inline-flex"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="whitespace-nowrap rounded-xl bg-[#111110] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2B2A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:text-sm"
            >
              Get tickets
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-landing-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD5C5] bg-white text-[#111110] transition-colors hover:border-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu moved to Slide-Over Sidebar below */}
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#111110]/55 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            id="mobile-landing-menu"
            className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col justify-between border-l border-[#E7DED0] bg-[#FBF6ED] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E7DED0] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF4D00] text-white">
                    <Ticket className="h-4 w-4" />
                  </span>
                  <span className="font-archivo text-base text-[#111110]">
                    EventBook
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD5C5] bg-white text-[#111110] hover:border-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="mt-6 flex flex-col space-y-1.5 text-sm font-semibold text-[#111110]"
              >
                <a
                  href="#lineup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors hover:bg-[#FCECE3]"
                >
                  <span>Lineup</span>
                  <ArrowRight className="h-4 w-4 text-[#6F6A61]" />
                </a>
                <a
                  href="#categories"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors hover:bg-[#FCECE3]"
                >
                  <span>Categories</span>
                  <ArrowRight className="h-4 w-4 text-[#6F6A61]" />
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors hover:bg-[#FCECE3]"
                >
                  <span>How it works</span>
                  <ArrowRight className="h-4 w-4 text-[#6F6A61]" />
                </a>
              </nav>
            </div>

            <div className="space-y-2.5 border-t border-[#E7DED0] pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full rounded-xl border border-[#DFD5C5] bg-white py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:border-[#111110]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('register');
                }}
                className="w-full rounded-xl bg-[#FF4D00] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04300]"
              >
                Get tickets
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Hero + Overlapping Search Panel */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#111110] shadow-md">
          <img
            src="/images/hero-concert.jpg"
            alt="Live concert performer illuminated by warm orange stage lighting"
            className="h-[420px] w-full object-cover object-right sm:h-[460px] lg:h-[500px]"
          />
          {/* Dark readability gradient behind left-aligned text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/95 via-[#111110]/70 to-[#111110]/15" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl px-6 pb-10 sm:px-12 sm:pb-14">
              <h1 className="font-archivo text-4xl leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find your next{' '}
                <span className="block italic text-[#FF4D00]">live show.</span>
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F5EFE6] sm:text-base">
                Concerts, theatre, sports and summits. All in one place.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={scrollToLineup}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF4D00] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111110]"
                >
                  <span>Explore events</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Light Search Panel across lower edge of Hero */}
        <form
          onSubmit={handleSearchSubmit}
          aria-label="Search upcoming events"
          className="relative z-20 mx-auto -mt-8 max-w-5xl rounded-2xl border border-[#E7DED0] bg-white p-3.5 shadow-lg sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
            <div className="relative md:col-span-5">
              <label htmlFor="landing-keyword" className="sr-only">
                Search by event name or venue
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
              <input
                id="landing-keyword"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search event, venue, or code..."
                className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 py-2.5 pl-10 pr-3.5 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="relative md:col-span-3">
              <label htmlFor="landing-city" className="sr-only">
                City
              </label>
              <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
              <select
                id="landing-city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 py-2.5 pl-10 pr-3 text-sm text-[#111110] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative md:col-span-2">
              <label htmlFor="landing-date" className="sr-only">
                Date
              </label>
              <Calendar className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6F6A61]" />
              <input
                id="landing-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 py-2.5 pl-9 pr-2.5 text-sm text-[#111110] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex gap-2 md:col-span-2">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#111110] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2B2A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
              >
                Search
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Event Lineup: On sale now */}
      <section
        id="lineup"
        className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8"
      >
        <div
          id="categories"
          className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="font-archivo text-2xl tracking-tight text-[#111110] sm:text-3xl">
              On sale now
            </h2>
            <p className="mt-1 text-sm text-[#6F6A61]">
              Pick a category or filter by city and date.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
                    active
                      ? 'bg-[#111110] text-white'
                      : 'border border-[#DFD5C5] bg-white text-[#4A4740] hover:border-[#111110] hover:text-[#111110]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-[#FF4D00]/40 bg-[#FCECE3] px-3.5 py-1.5 text-xs font-semibold text-[#C83D00] transition-colors hover:bg-[#FF4D00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-[#E7DED0] bg-white p-12 text-center shadow-sm">
            <p className="font-archivo text-lg text-[#111110]">
              No matching events found
            </p>
            <p className="mt-1.5 text-sm text-[#6F6A61]">
              Try clearing your search keyword, city, date, or category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredEvents.map((ev) => {
              const isSoldOut = ev.seatsLeft <= 0;
              return (
                <article
                  key={ev.code}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DED0] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative h-44 overflow-hidden bg-[#111110]">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 rounded-xl bg-white/95 px-2.5 py-1 text-center leading-tight shadow-sm backdrop-blur-sm">
                      <span className="block text-[10px] font-bold tracking-wider text-[#FF4D00]">
                        {ev.month}
                      </span>
                      <span className="font-archivo text-sm text-[#111110]">
                        {ev.day}
                      </span>
                    </div>
                    <span className="absolute right-3 top-3 rounded-full bg-[#111110]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {ev.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[11px] text-[#6F6A61]">
                      {ev.code} · {ev.time}
                    </p>
                    <h3 className="font-archivo mt-1.5 text-base leading-snug text-[#111110]">
                      {ev.title}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#6F6A61]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4D00]" />
                      <span>{ev.venue}</span>
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-[#EFE7DA] pt-4">
                      <div>
                        <p className="font-archivo text-lg tabular-nums text-[#111110]">
                          {ev.price}
                        </p>
                        <p className="text-[11px] font-medium text-[#6F6A61]">
                          {isSoldOut ? 'Sold out' : `${ev.seatsLeft} left`}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={() => onOpenAuth('login')}
                        className="rounded-xl bg-[#111110] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF4D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] disabled:cursor-not-allowed disabled:bg-[#DFD5C5] disabled:text-[#6F6A61]"
                      >
                        {isSoldOut ? 'Sold out' : 'Book'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Soft Peach Benefits Strip */}
      <section id="about" className="border-y border-[#F2D9CB] bg-[#FCECE3]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF4D00] shadow-xs">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-archivo text-base text-[#111110]">
                  Live seat availability
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4A4740]">
                  Seat counts update the moment tickets are booked or cancelled,
                  so you always see real inventory.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF4D00] shadow-xs">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-archivo text-base text-[#111110]">
                  Clear pricing
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4A4740]">
                  See the exact per-ticket price and calculated total before you
                  confirm your reservation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF4D00] shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-archivo text-base text-[#111110]">
                  Easy cancellations
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4A4740]">
                  Cancel confirmed bookings directly from My Bookings anytime
                  before the event starts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Footer */}
      <footer className="bg-[#FBF6ED] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF4D00] text-white">
              <Ticket className="h-4 w-4" />
            </span>
            <span className="font-archivo text-base text-[#111110]">
              EventBook
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#4A4740]"
          >
            <a href="#lineup" className="hover:text-[#111110]">
              Lineup
            </a>
            <a href="#categories" className="hover:text-[#111110]">
              Categories
            </a>
            <a href="#about" className="hover:text-[#111110]">
              How it works
            </a>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hover:text-[#111110]"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="font-semibold text-[#FF4D00] hover:text-[#E04300]"
            >
              Get tickets
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
