import { useEffect, useState } from 'react';
import { Calendar, MapPin, Search, SlidersHorizontal, Ticket, X } from 'lucide-react';
import { api } from '../api/client';
import type { EventItem, EventSearchParams } from '../types';

interface EventsDashboardProps {
  token: string;
  onBooked: () => void;
}

const CATEGORIES = ['all', 'concert', 'conference', 'sports', 'theatre'];

export function EventsDashboard({ token, onBooked }: EventsDashboardProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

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

  const loadEvents = async (useSearch = false) => {
    setLoading(true);
    setError('');
    try {
      if (!useSearch) {
        const res = await api.getEvents(token);
        setEvents(res.events);
      } else {
        const params: EventSearchParams = {
          name: nameQuery || undefined,
          venue: venueQuery || undefined,
          category: category !== 'all' ? category : undefined,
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

  const handleReset = () => {
    setNameQuery('');
    setVenueQuery('');
    setCategory('all');
    setStartDate('');
    setEndDate('');
    setMinPrice('');
    setMaxPrice('');
    loadEvents(false);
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

  const formatDateTime = (iso: string) => {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
            Upcoming Events
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Discover concerts, conferences, sports, and theatre performances.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#374151]">
          <SlidersHorizontal className="h-4 w-4 text-[#6B7280]" />
          <span>{events.length} event(s) shown</span>
        </div>
      </div>

      {successMsg && (
        <div className="flex items-center justify-between rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827] shadow-sm">
          <span className="font-medium">{successMsg}</span>
          <button
            type="button"
            onClick={() => setSuccessMsg('')}
            className="text-[#6B7280] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827]">
          {error}
        </div>
      )}

      {/* Search & Filter Panel */}
      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-[#6B7280]">
              Event Name
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder="Search by name..."
                className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] py-2 pl-9 pr-3 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#6B7280]">
              Venue
            </label>
            <input
              type="text"
              value={venueQuery}
              onChange={(e) => setVenueQuery(e.target.value)}
              placeholder="City, arena, hall..."
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#6B7280]">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm capitalize text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#6B7280]">
                Min Price ($)
              </label>
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-2.5 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#6B7280]">
                Max Price ($)
              </label>
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="500"
                className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-2.5 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#6B7280]">
              From Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#6B7280]">
              To Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-end gap-2 sm:col-span-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-[#111827] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#374151]"
            >
              Apply Filters
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB]"
            >
              Reset
            </button>
          </div>
        </div>
      </form>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-56 animate-pulse rounded-2xl border border-[#E5E7EB] bg-white p-6"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#111827]">No upcoming events found</p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Try adjusting your search criteria or resetting filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const isPast = new Date(ev.dateTime).getTime() <= Date.now();
            const isSoldOut = ev.seatsAvailable <= 0;
            const disabled = isPast || isSoldOut;

            return (
              <div
                key={ev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#E5E7EB] px-2.5 py-0.5 text-xs font-medium capitalize text-[#374151]">
                      {ev.category}
                    </span>
                    <span className="font-mono text-xs text-[#6B7280]">
                      {ev.eventCode}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-[#111827]">
                    {ev.name}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-sm text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span className="truncate">{ev.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>{formatDateTime(ev.dateTime)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4">
                  <div>
                    <p className="text-lg font-bold text-[#111827]">
                      ${ev.ticketPrice.toFixed(2)}
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      {isSoldOut ? 'Sold out' : `${ev.seatsAvailable} seats left`}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => openBookingModal(ev)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#374151] disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#6B7280]"
                  >
                    <Ticket className="h-4 w-4" />
                    <span>{isPast ? 'Started' : isSoldOut ? 'Sold Out' : 'Book'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs text-[#6B7280]">
                  {selectedEvent.eventCode}
                </span>
                <h2 className="text-lg font-bold text-[#111827]">
                  {selectedEvent.name}
                </h2>
                <p className="text-sm text-[#6B7280]">{selectedEvent.venue}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                  Number of Tickets (Max {selectedEvent.seatsAvailable})
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedEvent.seatsAvailable}
                  value={ticketCount}
                  onChange={(e) =>
                    setTicketCount(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                <div className="flex justify-between text-sm text-[#6B7280]">
                  <span>Price per ticket</span>
                  <span>${selectedEvent.ticketPrice.toFixed(2)}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#E5E7EB] pt-2 text-base font-bold text-[#111827]">
                  <span>Total</span>
                  <span>
                    ${(selectedEvent.ticketPrice * ticketCount).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 rounded-lg border border-[#D1D5DB] bg-white py-2.5 text-sm font-medium text-[#374151] hover:bg-[#F9FAFB]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={bookingLoading}
                  onClick={handleConfirmBooking}
                  className="flex-1 rounded-lg bg-[#111827] py-2.5 text-sm font-semibold text-white hover:bg-[#374151] disabled:bg-[#D1D5DB]"
                >
                  {bookingLoading ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
