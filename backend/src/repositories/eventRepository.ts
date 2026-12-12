import type Database from 'better-sqlite3';
import type { EventItem } from '../types';

interface EventRow {
  id: number;
  event_code: string;
  name: string;
  venue: string;
  category: string;
  date_time: string;
  ticket_price: number;
  seats_available: number;
  created_at: string;
  updated_at: string;
}

export interface CreateEventInput {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
}

export interface UpdateEventInput {
  eventCode?: string;
  name?: string;
  venue?: string;
  category?: string;
  dateTime?: string;
  ticketPrice?: number;
  seatsAvailable?: number;
}

export interface SearchEventFilters {
  name?: string;
  venue?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  minPrice?: number;
  maxPrice?: number;
  includePast?: boolean;
}

function mapEventRow(row: EventRow): EventItem {
  return {
    id: row.id,
    eventCode: row.event_code,
    name: row.name,
    venue: row.venue,
    category: row.category,
    dateTime: row.date_time,
    ticketPrice: row.ticket_price,
    seatsAvailable: row.seats_available,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

/**
 * Data access layer for event records.
 */
export class EventRepository {
  constructor(private readonly db: Database.Database) {}

  findById(id: number): EventItem | undefined {
    const row = this.db
      .prepare('SELECT * FROM events WHERE id = ?')
      .get(id) as EventRow | undefined;
    return row ? mapEventRow(row) : undefined;
  }

  findByCode(eventCode: string): EventItem | undefined {
    const row = this.db
      .prepare('SELECT * FROM events WHERE UPPER(event_code) = UPPER(?)')
      .get(eventCode.trim()) as EventRow | undefined;
    return row ? mapEventRow(row) : undefined;
  }

  findAll(includePast = false): EventItem[] {
    if (includePast) {
      const rows = this.db
        .prepare('SELECT * FROM events ORDER BY date_time ASC')
        .all() as EventRow[];
      return rows.map(mapEventRow);
    }

    const now = new Date().toISOString();
    const rows = this.db
      .prepare('SELECT * FROM events WHERE date_time > ? ORDER BY date_time ASC')
      .all(now) as EventRow[];
    return rows.map(mapEventRow);
  }

  search(filters: SearchEventFilters): EventItem[] {
    const clauses: string[] = [];
    const params: unknown[] = [];

    if (!filters.includePast) {
      clauses.push('date_time > ?');
      params.push(new Date().toISOString());
    }
    if (filters.name) {
      clauses.push('LOWER(name) LIKE LOWER(?)');
      params.push(`%${filters.name.trim()}%`);
    }
    if (filters.venue) {
      clauses.push('LOWER(venue) LIKE LOWER(?)');
      params.push(`%${filters.venue.trim()}%`);
    }
    if (filters.category) {
      clauses.push('LOWER(category) = LOWER(?)');
      params.push(filters.category.trim());
    }
    if (filters.startDate) {
      clauses.push('date_time >= ?');
      params.push(filters.startDate);
    }
    if (filters.endDate) {
      clauses.push('date_time <= ?');
      params.push(filters.endDate);
    }
    if (filters.minPrice !== undefined) {
      clauses.push('ticket_price >= ?');
      params.push(filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      clauses.push('ticket_price <= ?');
      params.push(filters.maxPrice);
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const rows = this.db
      .prepare(`SELECT * FROM events ${where} ORDER BY date_time ASC`)
      .all(...params) as EventRow[];
    return rows.map(mapEventRow);
  }

  create(input: CreateEventInput): EventItem {
    const now = new Date().toISOString();
    const result = this.db
      .prepare(
        `INSERT INTO events (
          event_code, name, venue, category, date_time, ticket_price, seats_available, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        input.eventCode.trim(),
        input.name.trim(),
        input.venue.trim(),
        input.category.trim().toLowerCase(),
        input.dateTime,
        input.ticketPrice,
        input.seatsAvailable,
        now,
        now
      );

    return this.findById(Number(result.lastInsertRowid))!;
  }

  update(id: number, input: UpdateEventInput): EventItem | undefined {
    const existing = this.findById(id);
    if (!existing) return undefined;

    const now = new Date().toISOString();
    this.db
      .prepare(
        `UPDATE events
         SET event_code = ?, name = ?, venue = ?, category = ?, date_time = ?,
             ticket_price = ?, seats_available = ?, updated_at = ?
         WHERE id = ?`
      )
      .run(
        input.eventCode !== undefined ? input.eventCode.trim() : existing.eventCode,
        input.name !== undefined ? input.name.trim() : existing.name,
        input.venue !== undefined ? input.venue.trim() : existing.venue,
        input.category !== undefined ? input.category.trim().toLowerCase() : existing.category,
        input.dateTime !== undefined ? input.dateTime : existing.dateTime,
        input.ticketPrice !== undefined ? input.ticketPrice : existing.ticketPrice,
        input.seatsAvailable !== undefined ? input.seatsAvailable : existing.seatsAvailable,
        now,
        id
      );

    return this.findById(id);
  }

  adjustSeats(id: number, delta: number): EventItem | undefined {
    const now = new Date().toISOString();
    const result = this.db
      .prepare(
        `UPDATE events
         SET seats_available = seats_available + ?, updated_at = ?
         WHERE id = ? AND (seats_available + ?) >= 0`
      )
      .run(delta, now, id, delta);

    if (result.changes === 0) return undefined;
    return this.findById(id);
  }

  delete(id: number): boolean {
    const result = this.db.prepare('DELETE FROM events WHERE id = ?').run(id);
    return result.changes > 0;
  }
}
