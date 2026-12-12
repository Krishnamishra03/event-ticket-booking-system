import { ArrowRight, ArrowUpRight, MapPin, Ticket } from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

const LINEUP = [
  {
    day: '19',
    month: 'DEC',
    code: 'CON-2026',
    title: 'Midnight Symphony Orchestra',
    venue: 'Grand Philharmonic Hall, Mumbai',
    category: 'Concert',
    time: '11:30 AM',
    seats: '118 left',
    price: '$75'
  },
  {
    day: '22',
    month: 'DEC',
    code: 'THT-310',
    title: 'The Glass Menagerie: Revival',
    venue: 'Prithvi Royal Theatre',
    category: 'Theatre',
    time: '07:00 PM',
    seats: '80 left',
    price: '$45'
  },
  {
    day: '26',
    month: 'DEC',
    code: 'TECH-404',
    title: 'Cloud & AI Architecture Summit',
    venue: 'Bengaluru International Convention Centre',
    category: 'Conference',
    time: '10:00 AM',
    seats: '250 left',
    price: '$149'
  },
  {
    day: '02',
    month: 'JAN',
    code: 'SPT-880',
    title: 'Premier City Derby Finals',
    venue: 'National Stadium Arena',
    category: 'Sports',
    time: '06:30 PM',
    seats: '500 left',
    price: '$60'
  }
];

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#F9FAFB]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111827] text-white">
              <Ticket className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#111827] sm:text-lg">
              EventBook
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#6B7280] md:flex">
            <a href="#lineup" className="transition-colors hover:text-[#111827]">
              Lineup
            </a>
            <a href="#categories" className="transition-colors hover:text-[#111827]">
              Categories
            </a>
            <a href="#about" className="transition-colors hover:text-[#111827]">
              How it works
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="whitespace-nowrap px-3 py-2 text-xs font-semibold text-[#374151] transition-colors hover:text-[#111827] sm:text-sm"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="whitespace-nowrap rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#374151] sm:px-4 sm:text-sm"
            >
              Get tickets
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#6B7280]">
              Box Office · Season 2026
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem]">
              Live shows, summits, and stadium nights. No queues.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#6B7280]">
              Browse upcoming concerts, theatre revivals, conferences, and
              matchdays. Pick your seats, pay the exact listed price, and keep
              every pass in one place.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#374151]"
              >
                <span>Browse upcoming events</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#374151] transition-colors hover:border-[#111827] hover:text-[#111827]"
              >
                Sign in to my passes
              </button>
            </div>
          </div>

          {/* Right: Tactile Stacked Physical Ticket Visual */}
          <div className="relative lg:col-span-5">
            {/* Back Ghost Ticket */}
            <div className="hidden rounded-2xl border border-[#D1D5DB] bg-[#E5E7EB]/70 p-6 sm:block sm:translate-x-3 sm:translate-y-3">
              <div className="h-52" />
            </div>

            {/* Foreground Main Ticket */}
            <div className="relative overflow-hidden rounded-2xl border border-[#111827] bg-[#111827] text-white shadow-xl sm:-mt-60">
              <div className="p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tracking-wider text-[#D1D5DB]">
                    ADMIT ONE · CON-2026
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white">
                    Concert
                  </span>
                </div>

                <div className="py-6">
                  <p className="text-xs font-medium text-[#D1D5DB]">
                    DEC 19 · 11:30 AM
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl font-bold leading-tight">
                    Midnight Symphony Orchestra
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#D1D5DB]">
                    <MapPin className="h-3.5 w-3.5" />
                    Grand Philharmonic Hall, Mumbai
                  </p>
                </div>
              </div>

              {/* Ticket Perforation */}
              <div className="relative flex items-center">
                <div className="absolute -left-2.5 h-5 w-5 rounded-full bg-[#F9FAFB]" />
                <div className="w-full border-t border-dashed border-white/25" />
                <div className="absolute -right-2.5 h-5 w-5 rounded-full bg-[#F9FAFB]" />
              </div>

              <div className="flex items-center justify-between bg-[#374151]/35 px-6 py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#D1D5DB]">
                    118 Seats Remaining
                  </p>
                  <p className="font-display text-xl font-bold tabular-nums">
                    $75.00
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                >
                  <span>Book</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Lineup Schedule (Resident Advisor / Editorial Style) */}
      <section id="lineup" className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                On sale now
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Upcoming dates with live seat availability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-[#111827] hover:text-[#374151]"
            >
              <span>View full calendar</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {LINEUP.map((ev) => (
              <div
                key={ev.code}
                className="group flex flex-col justify-between gap-4 py-5 transition-colors hover:bg-[#F9FAFB] sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <div className="w-12 shrink-0 text-left sm:text-center">
                    <p className="text-[10px] font-bold tracking-wider text-[#6B7280]">
                      {ev.month}
                    </p>
                    <p className="font-display text-xl font-extrabold tabular-nums text-[#111827]">
                      {ev.day}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-[#6B7280]">
                        {ev.category}
                      </span>
                      <span className="text-[#D1D5DB]">·</span>
                      <span className="font-mono text-[11px] text-[#6B7280]">
                        {ev.code}
                      </span>
                    </div>
                    <h3 className="font-display mt-0.5 text-base font-bold text-[#111827] sm:text-lg">
                      {ev.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B7280]">
                      {ev.venue} · {ev.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 pl-16 sm:pl-0">
                  <div className="text-left sm:text-right">
                    <p className="font-display text-base font-bold tabular-nums text-[#111827]">
                      {ev.price}
                    </p>
                    <p className="text-xs text-[#6B7280]">{ev.seats}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors group-hover:border-[#111827] group-hover:bg-[#111827] group-hover:text-white"
                  >
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { name: 'Concerts', count: 'Live music & symphonies' },
            { name: 'Conferences', count: 'Summits & workshops' },
            { name: 'Sports', count: 'Leagues & cup finals' },
            { name: 'Theatre', count: 'Plays & stage revivals' }
          ].map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => onOpenAuth('login')}
              className="group rounded-xl border border-[#E5E7EB] bg-white p-5 text-left transition-colors hover:border-[#111827]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-[#111827]">
                  {cat.name}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111827]" />
              </div>
              <p className="mt-1 text-xs text-[#6B7280]">{cat.count}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Clean Editorial 3-Column Principles (No icon boxes, no AI fluff) */}
      <section id="about" className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            <div>
              <p className="font-mono text-xs text-[#6B7280]">01</p>
              <h3 className="font-display mt-2 text-base font-bold text-[#111827]">
                Exact seat inventory
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Every seat count is updated live at checkout. Sold-out events
                close automatically so you never hit a dead end.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#6B7280]">02</p>
              <h3 className="font-display mt-2 text-base font-bold text-[#111827]">
                Straightforward pricing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Filter by venue, date, or ticket price up front. Your total is
                calculated clearly before you confirm.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#6B7280]">03</p>
              <h3 className="font-display mt-2 text-base font-bold text-[#111827]">
                Self-serve cancellations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Need to back out before the event starts? Cancel directly from
                your bookings list and your seats return immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Understated Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#F9FAFB] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#111827] text-white">
              <Ticket className="h-3.5 w-3.5" />
            </div>
            <span className="font-display text-sm font-bold text-[#111827]">
              EventBook
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#6B7280]">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hover:text-[#111827]"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="hover:text-[#111827]"
            >
              Create account
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
