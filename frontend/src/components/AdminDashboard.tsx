import { useEffect, useState } from 'react';
import { Pencil, Plus, PlusCircle, Trash2, X } from 'lucide-react';
import { api } from '../api/client';
import type { EventItem } from '../types';

interface AdminDashboardProps {
  token: string;
}

const emptyForm = {
  eventCode: '',
  name: '',
  venue: '',
  category: 'concert',
  dateTime: '',
  ticketPrice: '',
  seatsAvailable: ''
};

export function AdminDashboard({ token }: AdminDashboardProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [seatTarget, setSeatTarget] = useState<EventItem | null>(null);
  const [seatsToAdd, setSeatsToAdd] = useState(20);

  const loadAllEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getEvents(token, true);
      setEvents(res.events);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllEvents();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');
    try {
      const payload = {
        eventCode: form.eventCode,
        name: form.name,
        venue: form.venue,
        category: form.category,
        dateTime: new Date(form.dateTime).toISOString(),
        ticketPrice: Number(form.ticketPrice),
        seatsAvailable: Number(form.seatsAvailable)
      };

      if (editingId !== null) {
        await api.updateEvent(token, editingId, payload);
        setNotice('Event updated successfully.');
      } else {
        await api.createEvent(token, payload);
        setNotice('New event created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadAllEvents();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save event');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (ev: EventItem) => {
    const localDate = new Date(ev.dateTime);
    const offsetMs = localDate.getTimezoneOffset() * 60000;
    const localIso = new Date(localDate.getTime() - offsetMs)
      .toISOString()
      .slice(0, 16);

    setEditingId(ev.id);
    setForm({
      eventCode: ev.eventCode,
      name: ev.name,
      venue: ev.venue,
      category: ev.category,
      dateTime: localIso,
      ticketPrice: String(ev.ticketPrice),
      seatsAvailable: String(ev.seatsAvailable)
    });
    setError('');
    setNotice('');
  };

  const handleDelete = async (id: number) => {
    setError('');
    setNotice('');
    try {
      await api.deleteEvent(token, id);
      setNotice('Event deleted.');
      await loadAllEvents();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete event');
    }
  };

  const handleAddSeats = async () => {
    if (!seatTarget) return;
    setError('');
    setNotice('');
    try {
      await api.addSeats(token, seatTarget.id, seatsToAdd);
      setNotice(`Added ${seatsToAdd} seats to "${seatTarget.name}".`);
      setSeatTarget(null);
      await loadAllEvents();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add seats');
    }
  };

  const totalSeats = events.reduce((s, e) => s + e.seatsAvailable, 0);
  const upcomingCount = events.filter(
    (e) => new Date(e.dateTime).getTime() > Date.now()
  ).length;
  const avgPrice =
    events.length > 0
      ? events.reduce((s, e) => s + e.ticketPrice, 0) / events.length
      : 0;

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
          Admin Studio
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Create, update, delete events, and manage seat inventory.
        </p>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Events
            </p>
            <span className="h-2 w-2 rounded-full bg-[#111827]" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold tabular-nums text-[#111827] sm:text-3xl">
            {events.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Upcoming
            </p>
            <span className="h-2 w-2 rounded-full bg-[#374151]" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold tabular-nums text-[#111827] sm:text-3xl">
            {upcomingCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Available Seats
            </p>
            <span className="h-2 w-2 rounded-full bg-[#6B7280]" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold tabular-nums text-[#111827] sm:text-3xl">
            {totalSeats}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Avg Ticket Price
            </p>
            <span className="h-2 w-2 rounded-full bg-[#111827]" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold tabular-nums text-[#111827] sm:text-3xl">
            ${avgPrice.toFixed(2)}
          </p>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-[#111827]/15 bg-white px-4 py-3 text-sm font-medium text-[#111827] shadow-sm">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm font-medium text-[#111827]">
          {error}
        </div>
      )}

      {/* Create / Edit Event Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
      >
        <div className="mb-5 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
          <h2 className="font-display text-base font-bold text-[#111827]">
            {editingId !== null ? 'Edit Event' : 'Create New Event'}
          </h2>
          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-xs font-semibold text-[#6B7280] hover:text-[#111827]"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
              Event Code
            </label>
            <input
              type="text"
              required
              value={form.eventCode}
              onChange={(e) => setForm({ ...form, eventCode: e.target.value })}
              placeholder="EVT-501"
              className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
              Event Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Summer Jazz Festival"
              className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
              Venue
            </label>
            <input
              type="text"
              required
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              placeholder="Grand Concert Hall"
              className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            >
              <option value="concert">Concert</option>
              <option value="conference">Conference</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
              Date &amp; Time
            </label>
            <input
              type="datetime-local"
              required
              value={form.dateTime}
              onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
              className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                Price ($)
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={form.ticketPrice}
                onChange={(e) =>
                  setForm({ ...form, ticketPrice: e.target.value })
                }
                placeholder="75"
                className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                Seats
              </label>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={form.seatsAvailable}
                onChange={(e) =>
                  setForm({ ...form, seatsAvailable: e.target.value })
                }
                placeholder="100"
                className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#374151] disabled:bg-[#D1D5DB]"
          >
            <Plus className="h-4 w-4" />
            <span>
              {submitting
                ? 'Saving...'
                : editingId !== null
                ? 'Update Event'
                : 'Create Event'}
            </span>
          </button>
        </div>
      </form>

      {/* Events Inventory Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="border-b border-[#E5E7EB] px-6 py-4">
          <h2 className="font-display text-base font-bold text-[#111827]">
            All Events ({events.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-[#6B7280]">Loading...</div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="divide-y divide-[#E5E7EB] md:hidden">
              {events.map((ev) => (
                <div key={ev.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-[#6B7280]">
                        {ev.eventCode}
                      </span>
                      <p className="font-display text-base font-bold text-[#111827]">
                        {ev.name}
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        {ev.venue} · <span className="capitalize">{ev.category}</span>
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#374151]">
                      {ev.seatsAvailable} seats
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#374151]">
                    <span>{new Date(ev.dateTime).toLocaleDateString()}</span>
                    <span className="font-display text-sm font-bold tabular-nums text-[#111827]">
                      ${ev.ticketPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSeatTarget(ev);
                        setSeatsToAdd(20);
                      }}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#D1D5DB] bg-white py-2 text-xs font-semibold text-[#374151]"
                    >
                      <PlusCircle className="h-3.5 w-3.5" />
                      Seats
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        startEdit(ev);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#D1D5DB] bg-white py-2 text-xs font-semibold text-[#374151]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ev.id)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#D1D5DB] bg-white py-2 text-xs font-semibold text-[#374151] hover:bg-[#111827] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Data Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  <tr>
                    <th className="px-6 py-3.5">Code</th>
                    <th className="px-6 py-3.5">Event</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Price</th>
                    <th className="px-6 py-3.5">Seats</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {events.map((ev) => (
                    <tr key={ev.id} className="transition-colors hover:bg-[#F9FAFB]">
                      <td className="px-6 py-4 font-mono text-xs text-[#6B7280]">
                        {ev.eventCode}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#111827]">{ev.name}</p>
                        <p className="text-xs text-[#6B7280]">
                          {ev.venue} · <span className="capitalize">{ev.category}</span>
                        </p>
                      </td>
                      <td className="px-6 py-4 tabular-nums text-[#374151]">
                        {new Date(ev.dateTime).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-semibold tabular-nums text-[#111827]">
                        ${ev.ticketPrice.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#374151]">
                          {ev.seatsAvailable}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSeatTarget(ev);
                              setSeatsToAdd(20);
                            }}
                            title="Add seats"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#374151] transition-colors hover:border-[#111827] hover:text-[#111827]"
                          >
                            <PlusCircle className="h-3.5 w-3.5" />
                            Seats
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              startEdit(ev);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            title="Edit event"
                            className="rounded-lg border border-[#D1D5DB] bg-white p-1.5 text-[#374151] transition-colors hover:border-[#111827] hover:text-[#111827]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(ev.id)}
                            title="Delete event"
                            className="rounded-lg border border-[#D1D5DB] bg-white p-1.5 text-[#374151] transition-colors hover:border-[#111827] hover:bg-[#111827] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Add Seats Modal */}
      {seatTarget && (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-[#111827]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Add Seats
              </h3>
              <button
                type="button"
                onClick={() => setSeatTarget(null)}
                className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-sm text-[#6B7280]">{seatTarget.name}</p>
            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374151]">
                Seats to Add
              </label>
              <input
                type="number"
                min={1}
                value={seatsToAdd}
                onChange={(e) =>
                  setSeatsToAdd(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 text-sm font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSeatTarget(null)}
                className="flex-1 rounded-xl border border-[#D1D5DB] bg-white py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#F9FAFB]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddSeats}
                className="flex-1 rounded-xl bg-[#111827] py-2.5 text-sm font-semibold text-white hover:bg-[#374151]"
              >
                Add Seats
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
