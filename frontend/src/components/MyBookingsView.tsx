import { useEffect, useState } from 'react';
import { Calendar, MapPin, Ticket, XCircle } from 'lucide-react';
import { api } from '../api/client';
import type { BookingWithEvent } from '../types';

interface MyBookingsViewProps {
  token: string;
}

export function MyBookingsView({ token }: MyBookingsViewProps) {
  const [bookings, setBookings] = useState<BookingWithEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getMyBookings(token);
      setBookings(res.bookings);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [token]);

  const handleCancel = async (bookingId: number) => {
    setCancellingId(bookingId);
    setError('');
    try {
      await api.cancelBooking(token, bookingId);
      await loadBookings();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Digital passes for your reserved events. Cancel anytime before doors open.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#374151] shadow-sm">
          <span>{confirmedCount} Active Pass{confirmedCount === 1 ? '' : 'es'}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm font-medium text-[#111827]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-32 animate-pulse rounded-2xl border border-[#E5E7EB] bg-white"
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-14 text-center shadow-sm">
          <Ticket className="mx-auto h-9 w-9 text-[#6B7280]" />
          <p className="font-display mt-3 text-lg font-bold text-[#111827]">
            No bookings yet
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Head over to Events to reserve your first ticket.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const eventStarted = new Date(b.eventDateTime).getTime() <= Date.now();
            const canCancel = b.status === 'confirmed' && !eventStarted;

            return (
              <div
                key={b.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-stretch"
              >
                <div className="flex-1 p-6 space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        b.status === 'confirmed'
                          ? 'bg-[#111827] text-white'
                          : 'bg-[#E5E7EB] text-[#6B7280]'
                      }`}
                    >
                      {b.status}
                    </span>
                    <span className="font-mono text-xs text-[#6B7280]">
                      {b.eventCode}
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      · Booked {new Date(b.bookedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    {b.eventName}
                  </h3>

                  <div className="flex flex-wrap gap-5 pt-1 text-sm text-[#6B7280]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {b.venue}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {new Date(b.eventDateTime).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </span>
                  </div>
                </div>

                {/* Perforated Ticket Stub Right Section */}
                <div className="flex items-center justify-between gap-6 border-t border-dashed border-[#D1D5DB] bg-[#F9FAFB]/70 px-6 py-5 sm:w-72 sm:border-l sm:border-t-0">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                      {b.tickets} Ticket{b.tickets > 1 ? 's' : ''}
                    </p>
                    <p className="font-display mt-0.5 text-xl font-extrabold tabular-nums text-[#111827]">
                      ${b.totalPrice.toFixed(2)}
                    </p>
                  </div>

                  {canCancel && (
                    <button
                      type="button"
                      disabled={cancellingId === b.id}
                      onClick={() => handleCancel(b.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#374151] transition-all hover:border-[#111827] hover:bg-[#111827] hover:text-white disabled:opacity-50"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>
                        {cancellingId === b.id ? 'Cancelling...' : 'Cancel'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
