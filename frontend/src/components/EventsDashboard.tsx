import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { api } from '../api/client';
import type { EventItem, EventSearchParams } from '../types';

interface EventsDashboardProps {
  token: string;
  onBooked: () => void;
}

const CATEGORIES = ['all', 'concert', 'theatre', 'conference', 'sports'];

function getEventImage(category: string): string {
  switch (category.toLowerCase()) {
    case 'concert':
      return '/images/event-orchestra.jpg';
    case 'theatre':
      return '/images/event-theatre.jpg';
    case 'conference':
      return '/images/event-conference.jpg';
    case 'sports':
      return '/images/event-stadium.jpg';
    default:
      return '/images/hero-concert.jpg';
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
  const activeCategoriesCount = new Set(
    events.map((ev) => ev.category.toLowerCase())
  ).size;

  const getDateParts = (iso: string) => {
    const d = new Date(iso);
    return {
      month: d.toLocaleString(undefined, { month: 'short' }).toUpperCase(),
      day: d.getDate(),
      localDateTime: d.toLocaleString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      })
    };
  };

  return (
    <div className="space-y-6">
      {/* Compact Concert Photo Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#111110] text-white shadow-md">
        <img
          src="/images/hero-concert.jpg"
          alt="Concert stage with warm orange lighting"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/95 via-[#111110]/75 to-[#111110]/30" />

        <div className="relative z-10 flex flex-col justify-between gap-6 px-6 py-7 sm:px-8 sm:py-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h1 className="font-archivo text-2xl leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Discover upcoming events
            </h1>
            <p className="mt-2 text-sm text-[#F5EFE6] sm:text-base">
              Find concerts, theatre, sports and conferences.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
            <div className="rounded-2xl border border-white/15 bg-[#111110]/65 px-3.5 py-2.5 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E7DED0]">
                Events
              </p>
              <p className="font-archivo mt-0.5 text-xl tabular-nums text-white sm:text-2xl">
                {events.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#111110]/65 px-3.5 py-2.5 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E7DED0]">
                Seats open
              </p>
              <p className="font-archivo mt-0.5 text-xl tabular-nums text-white sm:text-2xl">
                {totalSeatsAcrossEvents}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#111110]/65 px-3.5 py-2.5 backdrop-blur-sm sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E7DED0]">
                Categories
              </p>
              <p className="font-archivo mt-0.5 text-xl tabular-nums text-white sm:text-2xl">
                {activeCategoriesCount}
              </p>
            </div>
          </div>
        </div>
      </section>

      {successMsg && (
        <div
          role="status"
          className="flex items-center justify-between rounded-2xl border border-[#E7DED0] bg-white px-4 py-3.5 text-sm text-[#111110] shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4D00]" />
            <span className="font-medium">{successMsg}</span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setSuccessMsg('')}
            className="rounded-lg p-1 text-[#6F6A61] hover:bg-[#FBF6ED] hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FF4D00]/40 bg-[#FCECE3] px-4 py-3 text-sm font-medium text-[#111110]"
        >
          {error}
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        <form
          onSubmit={handleSearch}
          aria-label="Search and filter upcoming events"
          className="rounded-2xl border border-[#E7DED0] bg-white p-3.5 shadow-sm sm:p-4"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <label htmlFor="events-search-name" className="sr-only">
                Search events
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
              <input
                id="events-search-name"
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder="Search events"
                className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 py-2.5 pl-10 pr-3.5 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="relative flex-1">
              <label htmlFor="events-search-venue" className="sr-only">
                Venue or city
              </label>
              <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6F6A61]" />
              <input
                id="events-search-venue"
                type="text"
                value={venueQuery}
                onChange={(e) => setVenueQuery(e.target.value)}
                placeholder="Venue or city"
                className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 py-2.5 pl-10 pr-3.5 text-sm text-[#111110] placeholder-[#6F6A61] transition-colors focus:border-[#FF4D00] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:flex-nowrap">
              <button
                type="button"
                aria-expanded={showAdvanced}
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:flex-none ${
                  showAdvanced
                    ? 'border-[#111110] bg-[#111110] text-white'
                    : 'border-[#DFD5C5] bg-white text-[#111110] hover:border-[#111110]'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Price &amp; date</span>
              </button>

              <button
                type="submit"
                className="flex-1 rounded-xl bg-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:flex-none"
              >
                Search
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C5] bg-white px-4 py-2.5 text-sm font-semibold text-[#4A4740] transition-colors hover:border-[#111110] hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] sm:flex-none"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {showAdvanced && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#EFE7DA] pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="events-start-date"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6F6A61]"
                >
                  From Date
                </label>
                <input
                  id="events-start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 px-3 py-2 text-sm text-[#111110] focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="events-end-date"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6F6A61]"
                >
                  To Date
                </label>
                <input
                  id="events-end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 px-3 py-2 text-sm text-[#111110] focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="events-min-price"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6F6A61]"
                >
                  Min Price ($)
                </label>
                <input
                  id="events-min-price"
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 px-3 py-2 text-sm text-[#111110] focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="events-max-price"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6F6A61]"
                >
                  Max Price ($)
                </label>
                <input
                  id="events-max-price"
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="500"
                  className="w-full rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/60 px-3 py-2 text-sm text-[#111110] focus:border-[#FF4D00] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}
        </form>

        {/* Category Chips + Matching Event Count */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleCategoryPill(c)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] ${
                    active
                      ? 'bg-[#111110] text-white'
                      : 'border border-[#DFD5C5] bg-white text-[#4A4740] hover:border-[#111110] hover:text-[#111110]'
                  }`}
                >
                  {c === 'all' ? 'All events' : c}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-[#6F6A61]">
            {events.length} {events.length === 1 ? 'event' : 'events'}
          </p>
        </div>
      </div>

      {/* Events Grid: 3 cols desktop, 2 tablet, 1 mobile */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-96 animate-pulse rounded-2xl border border-[#E7DED0] bg-white"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-[#E7DED0] bg-white p-14 text-center shadow-sm">
          <Calendar className="mx-auto h-9 w-9 text-[#FF4D00]" />
          <p className="font-archivo mt-3 text-lg text-[#111110]">
            No matching events found
          </p>
          <p className="mt-1 text-sm text-[#6F6A61]">
            Try clearing your filters or searching another venue.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const isPast = new Date(ev.dateTime).getTime() <= Date.now();
            const isSoldOut = ev.seatsAvailable <= 0;
            const disabled = isPast || isSoldOut;
            const dateParts = getDateParts(ev.dateTime);
            const lowSeats = ev.seatsAvailable > 0 && ev.seatsAvailable <= 20;

            return (
              <article
                key={ev.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DED0] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Photo Header with Date Badge & Category */}
                <div className="relative h-48 overflow-hidden bg-[#111110]">
                  <img
                    src={getEventImage(ev.category)}
                    alt={ev.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 rounded-xl bg-white/95 px-2.5 py-1 text-center leading-tight shadow-sm backdrop-blur-sm">
                    <span className="block text-[10px] font-bold tracking-wider text-[#FF4D00]">
                      {dateParts.month}
                    </span>
                    <span className="font-archivo text-base tabular-nums text-[#111110]">
                      {dateParts.day}
                    </span>
                  </div>

                  <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
                    {lowSeats && !isSoldOut && (
                      <span className="rounded-full bg-[#FF4D00] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                        Selling fast
                      </span>
                    )}
                    <span className="rounded-full bg-[#111110]/80 px-2.5 py-1 text-[11px] font-semibold capitalize text-white backdrop-blur-sm">
                      {ev.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-archivo text-lg leading-snug text-[#111110]">
                    {ev.name}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-[#6F6A61]">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4D00]" />
                      <span className="font-medium text-[#4A4740]">{ev.venue}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#6F6A61]" />
                      <span>{dateParts.localDateTime}</span>
                    </p>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#4A4740]">
                    {isSoldOut
                      ? 'Sold out'
                      : `${ev.seatsAvailable} seats left`}
                  </p>

                  {/* Aligned Card Footer */}
                  <div className="mt-auto flex items-center justify-between border-t border-[#EFE7DA] pt-4">
                    <div>
                      <p className="font-archivo text-xl tabular-nums text-[#111110]">
                        ${ev.ticketPrice.toFixed(2)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => openBookingModal(ev)}
                      className="rounded-xl bg-[#FF4D00] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#E04300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] disabled:cursor-not-allowed disabled:bg-[#DFD5C5] disabled:text-[#6F6A61] disabled:shadow-none"
                    >
                      {isPast ? 'Started' : isSoldOut ? 'Sold out' : 'Book tickets'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Booking Modal with Stepper */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-[#111110]/65 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E7DED0] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md border border-[#E7DED0] bg-[#FBF6ED] px-2 py-0.5 font-mono text-[11px] font-medium text-[#6F6A61]">
                  {selectedEvent.eventCode}
                </span>
                <h2
                  id="booking-modal-title"
                  className="font-archivo mt-2 text-xl text-[#111110]"
                >
                  {selectedEvent.name}
                </h2>
                <p className="mt-0.5 text-sm text-[#6F6A61]">
                  {selectedEvent.venue}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={() => setSelectedEvent(null)}
                className="rounded-xl p-1.5 text-[#6F6A61] transition-colors hover:bg-[#FBF6ED] hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-center justify-between rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/70 p-4">
                <div>
                  <p className="text-sm font-semibold text-[#111110]">Tickets</p>
                  <p className="text-xs text-[#6F6A61]">
                    Max {selectedEvent.seatsAvailable} available
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease ticket quantity"
                    onClick={() => setTicketCount((c) => Math.max(1, c - 1))}
                    disabled={ticketCount <= 1}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFD5C5] bg-white text-[#111110] transition-colors hover:border-[#111110] disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    aria-label="Number of tickets"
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
                    className="w-14 rounded-lg border border-[#DFD5C5] bg-white py-1.5 text-center text-sm font-bold tabular-nums text-[#111110] focus:border-[#FF4D00] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase ticket quantity"
                    onClick={() =>
                      setTicketCount((c) =>
                        Math.min(selectedEvent.seatsAvailable, c + 1)
                      )
                    }
                    disabled={ticketCount >= selectedEvent.seatsAvailable}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFD5C5] bg-white text-[#111110] transition-colors hover:border-[#111110] disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-[#E7DED0] bg-[#FBF6ED]/70 p-4">
                <div className="flex justify-between text-sm text-[#6F6A61]">
                  <span>
                    ${selectedEvent.ticketPrice.toFixed(2)} × {ticketCount}
                  </span>
                  <span className="tabular-nums">
                    ${(selectedEvent.ticketPrice * ticketCount).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E7DED0] pt-2.5 text-base font-bold text-[#111110]">
                  <span>Total Due</span>
                  <span className="font-archivo text-lg tabular-nums">
                    ${(selectedEvent.ticketPrice * ticketCount).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 rounded-xl border border-[#DFD5C5] bg-white py-2.5 text-sm font-semibold text-[#4A4740] transition-colors hover:border-[#111110] hover:text-[#111110]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={bookingLoading}
                  onClick={handleConfirmBooking}
                  className="flex-1 rounded-xl bg-[#FF4D00] py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#E04300] disabled:bg-[#DFD5C5] disabled:text-[#6F6A61]"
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
