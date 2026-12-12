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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
          Admin Studio
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Create, update, delete events, and manage seat inventory.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm font-medium text-[#111827]">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827]">
          {error}
        </div>
      )}

      {/* Create / Edit Event Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#111827]">
            {editingId !== null ? 'Edit Event' : 'Create New Event'}
          </h2>
          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-xs font-medium text-[#6B7280] hover:text-[#111827]"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-[#374151]">
              Event Code
            </label>
            <input
              type="text"
              required
              value={form.eventCode}
              onChange={(e) => setForm({ ...form, eventCode: e.target.value })}
              placeholder="EVT-501"
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#374151]">
              Event Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Summer Jazz Festival"
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#374151]">
              Venue
            </label>
            <input
              type="text"
              required
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              placeholder="Grand Concert Hall"
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#374151]">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            >
              <option value="concert">Concert</option>
              <option value="conference">Conference</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#374151]">
              Date & Time
            </label>
            <input
              type="datetime-local"
              required
              value={form.dateTime}
              onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#374151]">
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
                className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#374151]">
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
                className="w-full rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#374151] disabled:bg-[#D1D5DB]"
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
          <h2 className="text-base font-semibold text-[#111827]">
            All Events ({events.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-[#6B7280]">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs uppercase text-[#6B7280]">
                <tr>
                  <th className="px-6 py-3 font-medium">Code</th>
                  <th className="px-6 py-3 font-medium">Event</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium">Seats</th>
                  <th className="px-6 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {events.map((ev) => (
                  <tr key={ev.id} className="hover:bg-[#F9FAFB]">
                    <td className="px-6 py-3.5 font-mono text-xs text-[#6B7280]">
                      {ev.eventCode}
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-[#111827]">{ev.name}</p>
                      <p className="text-xs text-[#6B7280]">
                        {ev.venue} · <span className="capitalize">{ev.category}</span>
                      </p>
                    </td>
                    <td className="px-6 py-3.5 text-[#374151]">
                      {new Date(ev.dateTime).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-3.5 font-medium text-[#111827]">
                      ${ev.ticketPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-3.5 text-[#374151]">
                      {ev.seatsAvailable}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSeatTarget(ev);
                            setSeatsToAdd(20);
                          }}
                          title="Add seats"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#374151] hover:bg-[#F9FAFB] hover:text-[#111827]"
                        >
                          <PlusCircle className="h-3.5 w-3.5" />
                          Seats
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(ev)}
                          title="Edit event"
                          className="rounded-lg border border-[#D1D5DB] bg-white p-1.5 text-[#374151] hover:bg-[#F9FAFB] hover:text-[#111827]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(ev.id)}
                          title="Delete event"
                          className="rounded-lg border border-[#D1D5DB] bg-white p-1.5 text-[#374151] hover:bg-[#111827] hover:text-white"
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
        )}
      </div>

      {/* Add Seats Modal */}
      {seatTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111827]">Add Seats</h3>
              <button
                type="button"
                onClick={() => setSeatTarget(null)}
                className="text-[#6B7280] hover:text-[#111827]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-sm text-[#6B7280]">{seatTarget.name}</p>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                Seats to Add
              </label>
              <input
                type="number"
                min={1}
                value={seatsToAdd}
                onChange={(e) =>
                  setSeatsToAdd(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#111827] focus:outline-none"
              />
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSeatTarget(null)}
                className="flex-1 rounded-lg border border-[#D1D5DB] bg-white py-2 text-sm font-medium text-[#374151]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddSeats}
                className="flex-1 rounded-lg bg-[#111827] py-2 text-sm font-semibold text-white hover:bg-[#374151]"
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
