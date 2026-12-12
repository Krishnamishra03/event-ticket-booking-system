import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Drama,
  MapPin,
  Mic2,
  Minus,
  Music,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  Trophy,
  X
} from 'lucide-react';
import { api } from '../api/client';
import type { EventItem, EventSearchParams } from '../types';

interface EventsDashboardProps {
  token: string;
  onBooked: () => void;
}

const CATEGORIES = ['all', 'concert', 'conference', 'sports', 'theatre'];

function getCategoryIcon(category: string, className = 'h-5 w-5') {
  switch (category.toLowerCase()) {
    case 'concert':
      return <Music className={className} />;
    case 'conference':
      return <Mic2 className={className} />;
    case 'sports':
      return <Trophy className={className} />;
    case 'theatre':
      return <Drama className={className} />;
    default:
      return <Ticket className={className} />;
  }
}

export function EventsDashboard({ token, onBooked }: EventsDashboardProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Search & Filter state
  const [nameQuery, setNameQuery] = useState('');
  const [venueQuery, setVenueQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Booking modal state
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);

  const loadEvents = async (useSearch = false, overrideCategory?: string) => {
    setLoading(true);
    setError('');
    const activeCat = overrideCategory ?? category;
    try {
      if (!useSearch && activeCat === 'all') {
        const res = await api.getEvents(token);
        setEvents(res.events);
      } else {
        const params: EventSearchParams = {
          name: nameQuery || undefined,
          venue: venueQuery || undefined,
          category: activeCat !== 'all' ? activeCat : undefined,
          startDate: startDate ? new Date(startDate).toISOString() : undefined,
          endDate: endDate ? new Date(`${endDate}T23:59:59`).toISOString() : undefined,
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined
        };
        const res = await api.searchEvents(token, params);
        setEvents(res.events);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents(false);
  }, [token]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadEvents(true);
  };

  const handleCategoryPill = (cat: string) => {
    setCategory(cat);
    loadEvents(true, cat);
  };

  const handleReset = () => {
    setNameQuery('');
    setVenueQuery('');
    setCategory('all');
    setStartDate('');
    setEndDate('');
    setMinPrice('');
    setMaxPrice('');
    loadEvents(false, 'all');
  };

  const openBookingModal = (ev: EventItem) => {
    setSelectedEvent(ev);
    setTicketCount(1);
    setError('');
  };

  const handleConfirmBooking = async () => {
    if (!selectedEvent) return;
    setBookingLoading(true);
    setError('');
    try {
      await api.bookTickets(token, selectedEvent.id, ticketCount);
      setSuccessMsg(
        `Booked ${ticketCount} ticket(s) for "${selectedEvent.name}"!`
      );
      setSelectedEvent(null);
      await loadEvents(false);
      onBooked();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const totalSeatsAcrossEvents = events.reduce(
    (sum, ev) => sum + ev.seatsAvailable,
    0
  );

  const getDateParts = (iso: string) => {
    const d = new Date(iso);
    return {
      month: d.toLocaleString(undefined, { month: 'short' }).toUpperCase(),
      day: d.getDate(),
      fullDate: d.toLocaleString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      }),
      time: d.toLocaleString(undefined, {
        hour: 'numeric',
        minute: '2-digit'
      })
    };
  };

  return (
    <div className="space-y-7">
      {/* Editorial Hero Header */}
      <section className="relative overflow-hidden rounded-3xl bg-[#111827] px-6 py-8 text-white shadow-md ring-1 ring-white/10 sm:px-9 sm:py-10">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.14),transparent_55%)]" />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-[#F9FAFB] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>Live Box Office</span>
            </div>
            <h1 className="font-display mt-3.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Discover Upcoming Events
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D1D5DB]">
              Browse curated concerts, conferences, sports, and theatre shows
              with instant seat confirmation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D1D5DB]">
                Events
              </p>
              <p className="font-display mt-0.5 text-xl font-bold tabular-nums sm:text-2xl">
                {events.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D1D5DB]">
                Seats Open
              </p>
              <p className="font-display mt-0.5 text-xl font-bold tabular-nums sm:text-2xl">
                {totalSeatsAcrossEvents}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D1D5DB]">
                Categories
              </p>
              <p className="font-display mt-0.5 text-xl font-bold tabular-nums sm:text-2xl">
                4
              </p>
            </div>
          </div>
        </div>
      </section>

      {successMsg && (
        <div className="flex items-center justify-between rounded-xl border border-[#111827]/15 bg-white px-4 py-3.5 text-sm text-[#111827] shadow-sm">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-[#111827]" />
            <span className="font-medium">{successMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMsg('')}
            className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm font-medium text-[#111827]">
          {error}
        </div>
      )}

      {/* Category Pills + Search & Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {CATEGORIES.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleCategoryPill(c)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
                    active
                      ? 'bg-[#111827] text-white shadow-sm'
                      : 'border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {c !== 'all' && getCategoryIcon(c, 'h-3.5 w-3.5')}
                  <span>{c === 'all' ? 'All Events' : c}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:w-auto ${
              showAdvanced
                ? 'border-[#111827] bg-[#111827] text-white'
                : 'border-[#D1D5DB] bg-white text-[#374151] hover:border-[#111827]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{showAdvanced ? 'Hide Filters' : 'Price & Date Filters'}</span>
          </button>
        </div>

        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder="Search by event name..."
                className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="relative flex-1">
              <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={venueQuery}
                onChange={(e) => setVenueQuery(e.target.value)}
                placeholder="Filter by venue or city..."
                className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#374151] sm:flex-none"
              >
                Search
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB]"
              >
                Reset
              </button>
            </div>
          </div>

          {showAdvanced && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E5E7EB] pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  From Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  To Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  Min Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  Max Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="500"
                  className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Events Grid — Luxury Ticket-Pass Cards */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-2xl border border-[#E5E7EB] bg-white"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-14 text-center shadow-sm">
          <Calendar className="mx-auto h-9 w-9 text-[#6B7280]" />
          <p className="font-display mt-3 text-lg font-bold text-[#111827]">
            No matching events found
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Try clearing your filters or searching another venue.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const isPast = new Date(ev.dateTime).getTime() <= Date.now();
            const isSoldOut = ev.seatsAvailable <= 0;
            const disabled = isPast || isSoldOut;
            const dateParts = getDateParts(ev.dateTime);
            const lowSeats = ev.seatsAvailable > 0 && ev.seatsAvailable <= 20;
            const seatFillPct = Math.min(100, Math.max(8, Math.round((ev.seatsAvailable / 200) * 100)));

            return (
              <article
                key={ev.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D1D5DB] hover:shadow-xl hover:ring-1 hover:ring-[#111827]/10"
              >
                {/* Architectural Dark Cover Strip */}
                <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#374151] p-5 text-white">
                  <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_60%)]" />
                  <div className="pointer-events-none absolute -bottom-5 -right-3 text-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    {getCategoryIcon(ev.category, 'h-28 w-28')}
                  </div>

                  <div className="relative z-10 flex items-start justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold capitalize text-white backdrop-blur-md">
                      {getCategoryIcon(ev.category, 'h-3 w-3')}
                      <span>{ev.category}</span>
                    </span>

                    <div className="flex flex-col items-center rounded-2xl bg-white px-3 py-1.5 text-center leading-tight shadow-md">
                      <span className="text-[10px] font-bold tracking-wider text-[#6B7280]">
                        {dateParts.month}
                      </span>
                      <span className="font-display text-lg font-extrabold tabular-nums text-[#111827]">
                        {dateParts.day}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 flex items-center gap-2">
                    <span className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#E5E7EB]">
                      {ev.eventCode}
                    </span>
                    {lowSeats && !isSoldOut && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        Selling Fast
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1 p-5 pb-4">
                  <h3 className="font-display line-clamp-2 text-lg font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#374151]">
                    {ev.name}
                  </h3>

                  <div className="mt-4 space-y-2.5 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB]/80 bg-[#F9FAFB] px-3 py-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#374151]" />
                      <span className="truncate font-medium text-[#374151]">
                        {ev.venue}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB]/80 bg-[#F9FAFB] px-3 py-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#374151]" />
                      <span className="font-medium text-[#374151]">
                        {dateParts.fullDate} · {dateParts.time}
                      </span>
                    </div>
                  </div>

                  {/* Seat Capacity Meter */}
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#6B7280]">Seat Capacity</span>
                      <span
                        className={`font-semibold tabular-nums ${
                          isSoldOut
                            ? 'text-[#6B7280]'
                            : lowSeats
                            ? 'text-[#111827]'
                            : 'text-[#374151]'
                        }`}
                      >
                        {isSoldOut ? 'Sold out' : `${ev.seatsAvailable} seats left`}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSoldOut ? 'bg-[#D1D5DB]' : 'bg-[#111827]'
                        }`}
                        style={{ width: isSoldOut ? '0%' : `${seatFillPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Ticket Perforation Divider with Semicircular Notches */}
                <div className="relative flex items-center">
                  <div className="absolute -left-2.5 h-5 w-5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB]" />
                  <div className="w-full border-t border-dashed border-[#D1D5DB]" />
                  <div className="absolute -right-2.5 h-5 w-5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB]" />
                </div>

                {/* Ticket Stub Footer */}
                <div className="flex items-center justify-between bg-[#F9FAFB]/80 px-5 py-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Ticket Price
                    </p>
                    <p className="font-display text-xl font-extrabold tabular-nums text-[#111827]">
                      ${ev.ticketPrice.toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => openBookingModal(ev)}
                    className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#374151] disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#6B7280] disabled:shadow-none"
                  >
                    <span>{isPast ? 'Started' : isSoldOut ? 'Sold Out' : 'Book Tickets'}</span>
                    {!disabled && (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Booking Modal with Stepper */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-[#111827]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 font-mono text-[11px] font-medium text-[#6B7280]">
                  {selectedEvent.eventCode}
                </span>
                <h2 className="font-display mt-2 text-xl font-bold text-[#111827]">
                  {selectedEvent.name}
                </h2>
                <p className="mt-0.5 text-sm text-[#6B7280]">
                  {selectedEvent.venue}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="rounded-xl p-1.5 text-[#6B7280] transition-colors hover:bg-[#F9FAFB] hover:text-[#111827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                <div>
                  <p className="text-sm font-semibold text-[#111827]">Tickets</p>
                  <p className="text-xs text-[#6B7280]">
                    Max {selectedEvent.seatsAvailable} available
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTicketCount((c) => Math.max(1, c - 1))}
                    disabled={ticketCount <= 1}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D1D5DB] bg-white text-[#111827] transition-colors hover:bg-[#E5E7EB] disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={selectedEvent.seatsAvailable}
                    value={ticketCount}
                    onChange={(e) =>
                      setTicketCount(
                        Math.min(
                          selectedEvent.seatsAvailable,
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      )
                    }
                    className="w-14 rounded-lg border border-[#D1D5DB] bg-white py-1.5 text-center text-sm font-bold tabular-nums text-[#111827] focus:border-[#111827] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setTicketCount((c) =>
                        Math.min(selectedEvent.seatsAvailable, c + 1)
                      )
                    }
                    disabled={ticketCount >= selectedEvent.seatsAvailable}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D1D5DB] bg-white text-[#111827] transition-colors hover:bg-[#E5E7EB] disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                <div className="flex justify-between text-sm text-[#6B7280]">
                  <span>
                    ${selectedEvent.ticketPrice.toFixed(2)} × {ticketCount}
                  </span>
                  <span className="tabular-nums">
                    ${(selectedEvent.ticketPrice * ticketCount).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E5E7EB] pt-2.5 text-base font-bold text-[#111827]">
                  <span>Total Due</span>
                  <span className="font-display text-lg tabular-nums">
                    ${(selectedEvent.ticketPrice * ticketCount).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 rounded-xl border border-[#D1D5DB] bg-white py-2.5 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#F9FAFB]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={bookingLoading}
                  onClick={handleConfirmBooking}
                  className="flex-1 rounded-xl bg-[#111827] py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#374151] disabled:bg-[#D1D5DB]"
                >
                  {bookingLoading ? 'Confirming...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
