import type { BookingWithEvent, EventItem, EventSearchParams, User } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {})
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export const api = {
  register(body: { name: string; email: string; password: string }) {
    return request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },

  login(body: { email: string; password: string }) {
    return request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },

  getEvents(token: string, includePast = false) {
    const query = includePast ? '?includePast=true' : '';
    return request<{ events: EventItem[] }>(`/events${query}`, {}, token);
  },

  searchEvents(token: string, params: EventSearchParams) {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== '') {
        qs.set(key, val);
      }
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request<{ events: EventItem[] }>(`/events/search${suffix}`, {}, token);
  },

  createEvent(
    token: string,
    body: {
      eventCode: string;
      name: string;
      venue: string;
      category: string;
      dateTime: string;
      ticketPrice: number;
      seatsAvailable: number;
    }
  ) {
    return request<{ event: EventItem }>(
      '/events',
      { method: 'POST', body: JSON.stringify(body) },
      token
    );
  },

  updateEvent(
    token: string,
    id: number,
    body: Partial<{
      eventCode: string;
      name: string;
      venue: string;
      category: string;
      dateTime: string;
      ticketPrice: number;
      seatsAvailable: number;
    }>
  ) {
    return request<{ event: EventItem }>(
      `/events/${id}`,
      { method: 'PUT', body: JSON.stringify(body) },
      token
    );
  },

  deleteEvent(token: string, id: number) {
    return request<{ message: string }>(
      `/events/${id}`,
      { method: 'DELETE' },
      token
    );
  },

  bookTickets(token: string, eventId: number, tickets: number) {
    return request<{ booking: unknown }>(
      `/events/${eventId}/book`,
      { method: 'POST', body: JSON.stringify({ tickets }) },
      token
    );
  },

  addSeats(token: string, eventId: number, seats: number) {
    return request<{ event: EventItem }>(
      `/events/${eventId}/add-seats`,
      { method: 'POST', body: JSON.stringify({ seats }) },
      token
    );
  },

  getMyBookings(token: string) {
    return request<{ bookings: BookingWithEvent[] }>('/bookings/me', {}, token);
  },

  cancelBooking(token: string, bookingId: number) {
    return request<{ booking: unknown }>(
      `/bookings/${bookingId}/cancel`,
      { method: 'POST' },
      token
    );
  }
};
