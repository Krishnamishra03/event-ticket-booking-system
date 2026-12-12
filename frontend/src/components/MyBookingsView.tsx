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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
          My Bookings
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Review your confirmed tickets or cancel before an event begins.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl border border-[#E5E7EB] bg-white"
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
          <Ticket className="mx-auto h-8 w-8 text-[#6B7280]" />
          <p className="mt-3 text-base font-medium text-[#111827]">
            No bookings yet
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Head over to Upcoming Events to reserve your first ticket.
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
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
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
                      Booked {new Date(b.bookedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#111827]">
                    {b.eventName}
                  </h3>

                  <div className="flex flex-wrap gap-4 text-sm text-[#6B7280]">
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

                <div className="flex items-center justify-between gap-6 border-t border-[#E5E7EB] pt-4 sm:border-t-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-[#6B7280]">
                      {b.tickets} ticket{b.tickets > 1 ? 's' : ''}
                    </p>
                    <p className="text-lg font-bold text-[#111827]">
                      ${b.totalPrice.toFixed(2)}
                    </p>
                  </div>

                  {canCancel && (
                    <button
                      type="button"
                      disabled={cancellingId === b.id}
                      onClick={() => handleCancel(b.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB] hover:text-[#111827] disabled:opacity-50"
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
