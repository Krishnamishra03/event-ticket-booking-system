import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Drama,
  Lock,
  MapPin,
  Mic2,
  Music,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  Zap
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

const FEATURED_PASSES = [
  {
    code: 'CON-2026',
    category: 'Concert',
    title: 'Midnight Symphony Orchestra',
    venue: 'Grand Philharmonic Hall, Mumbai',
    date: 'DEC 19 · 11:30 AM',
    price: '$75.00',
    seats: '118 seats left',
    icon: Music
  },
  {
    code: 'TECH-404',
    category: 'Conference',
    title: 'Cloud & AI Architecture Summit',
    venue: 'Bengaluru Convention Centre',
    date: 'DEC 26 · 10:00 AM',
    price: '$149.00',
    seats: '250 seats left',
    icon: Mic2
  },
  {
    code: 'THT-310',
    category: 'Theatre',
    title: 'The Glass Menagerie: Revival',
    venue: 'Prithvi Royal Theatre',
    date: 'DEC 22 · 07:00 PM',
    price: '$45.00',
    seats: '80 seats left',
    icon: Drama
  }
];

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111827] text-white shadow-sm">
              <Ticket className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-[#111827]">
                EventBook
              </span>
              <p className="hidden text-[10px] font-semibold uppercase tracking-widest text-[#6B7280] sm:block">
                Curated Live Access
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#6B7280] md:flex">
            <a href="#featured" className="transition-colors hover:text-[#111827]">
              Events
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-[#111827]">
              How It Works
            </a>
            <a href="#features" className="transition-colors hover:text-[#111827]">
              Platform
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="whitespace-nowrap rounded-xl border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-semibold text-[#374151] transition-all hover:border-[#111827] hover:text-[#111827] sm:px-4 sm:text-sm"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#111827] px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#374151] sm:px-4 sm:text-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(17,24,39,0.05),transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="relative z-10 space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-1.5 text-xs font-semibold text-[#374151]">
              <Sparkles className="h-3.5 w-3.5 text-[#111827]" />
              <span>Live Experiences · Instant Confirmation</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
              Unforgettable live nights,{' '}
              <span className="text-[#6B7280]">reserved in seconds.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
              From candlelit symphonies to front-row theatre, stadium finals, and
              global summits—discover handpicked events and lock your seats
              effortlessly.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#374151]"
              >
                <span>Explore Upcoming Events</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D1D5DB] bg-white px-6 py-3.5 text-sm font-semibold text-[#374151] transition-all hover:border-[#111827] hover:bg-[#F9FAFB] hover:text-[#111827]"
              >
                <span>Sign In</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#111827]" />
                Guaranteed seat lock
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#111827]" />
                Instant digital passes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#111827]" />
                Cancel anytime before doors open
              </span>
            </div>
          </div>

          {/* Right Architectural VIP Ticket Showcase */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#111827] text-white shadow-2xl">
              <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_55%)]" />

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white">
                    <Music className="h-3.5 w-3.5" />
                    Featured Pass
                  </span>
                  <span className="font-mono text-xs text-[#D1D5DB]">
                    CON-2026
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold leading-snug">
                  Midnight Symphony Orchestra
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs text-[#D1D5DB]">
                  <MapPin className="h-3.5 w-3.5" />
                  Grand Philharmonic Hall, Mumbai
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#D1D5DB]">
                      Date &amp; Time
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      Dec 19 · 11:30 AM
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#D1D5DB]">
                      Availability
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      118 Seats Left
                    </p>
                  </div>
                </div>
              </div>

              {/* Perforation */}
              <div className="relative flex items-center">
                <div className="absolute -left-2.5 h-5 w-5 rounded-full bg-white" />
                <div className="w-full border-t border-dashed border-white/20" />
                <div className="absolute -right-2.5 h-5 w-5 rounded-full bg-white" />
              </div>

              <div className="relative z-10 flex items-center justify-between bg-black/25 px-6 py-5 sm:px-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D1D5DB]">
                    Starting From
                  </p>
                  <p className="font-display text-2xl font-extrabold tabular-nums">
                    $75.00
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                >
                  Reserve Seat →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {[
            { name: 'Concerts', desc: 'Symphonies, indie & live tours', icon: Music },
            { name: 'Conferences', desc: 'Tech summits & keynotes', icon: Mic2 },
            { name: 'Sports', desc: 'Derby finals & stadium nights', icon: Trophy },
            { name: 'Theatre', desc: 'Revivals & stage premieres', icon: Drama }
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-[#111827]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3.5 text-base font-bold text-[#111827]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-[#6B7280]">{cat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Events Preview */}
      <section id="featured" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
              Live Box Office
            </p>
            <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Upcoming Highlights
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#374151]"
          >
            <span>Sign in to book</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_PASSES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-28 bg-gradient-to-br from-[#111827] to-[#374151] p-5 text-white">
                  <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-40" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold">
                      <Icon className="h-3 w-3" />
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#D1D5DB]">
                      {item.code}
                    </span>
                  </div>
                </div>

                <div className="flex-1 p-5 space-y-3">
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <div className="space-y-1.5 text-xs text-[#6B7280]">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#374151]" />
                      {item.venue}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#374151]" />
                      {item.date}
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center">
                  <div className="absolute -left-2.5 h-5 w-5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB]" />
                  <div className="w-full border-t border-dashed border-[#D1D5DB]" />
                  <div className="absolute -right-2.5 h-5 w-5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB]" />
                </div>

                <div className="flex items-center justify-between bg-[#F9FAFB]/80 px-5 py-4">
                  <div>
                    <p className="font-display text-lg font-extrabold tabular-nums text-[#111827]">
                      {item.price}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">{item.seats}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="rounded-xl bg-[#111827] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#374151]"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
            Simple Workflow
          </p>
          <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            From discovery to entry pass in three steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Search & Filter',
              desc: 'Filter upcoming events by category, venue, date range, and ticket budget.'
            },
            {
              step: '02',
              title: 'Lock Your Seats',
              desc: 'Choose your ticket quantity with live price calculation and atomic seat locking.'
            },
            {
              step: '03',
              title: 'Manage Passes',
              desc: 'Access digital passes in My Bookings and cancel anytime before the event starts.'
            }
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
            >
              <span className="font-mono text-xs font-bold text-[#6B7280]">
                STEP {item.step}
              </span>
              <h3 className="font-display mt-2 text-lg font-bold text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Highlights Bento */}
      <section id="features" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="relative overflow-hidden rounded-3xl bg-[#111827] p-7 text-white shadow-md md:col-span-2">
            <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35" />
            <div className="relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold">
                Guaranteed Seat Lock, Every Time
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#D1D5DB]">
                Live seat counts update the moment you confirm. Every ticket you
                book is instantly reserved in your name—no double bookings, no
                last-minute surprises at the venue.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827]">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-5 text-lg font-bold text-[#111827]">
              Flexible Cancellations
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
              Plans changed? Cancel any confirmed booking in one tap anytime
              before the event begins—your seats are released automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#111827] px-6 py-12 text-center text-white shadow-lg sm:px-12">
          <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
              <CalendarDays className="h-5 w-5 text-white" />
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              Your next front-row moment awaits.
            </h2>
            <p className="mt-3 text-sm text-[#D1D5DB] sm:text-base">
              Join attendees discovering live concerts, theatre premieres,
              stadium sports, and flagship conferences—all in one place.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#111827] transition-colors hover:bg-[#E5E7EB]"
              >
                Create Free Account
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6B7280] sm:flex-row sm:px-6 lg:px-8">
          <span>EventBook · Curated Live Experiences</span>
          <span>Concerts · Conferences · Sports · Theatre</span>
        </div>
      </footer>
    </div>
  );
}
