import type Database from 'better-sqlite3';
import type { Booking, BookingWithEvent } from '../types';

interface BookingRow {
  id: number;
  user_id: number;
  event_id: number;
  tickets: number;
  total_price: number;
  booked_at: string;
  status: 'confirmed' | 'cancelled';
}

interface BookingWithEventRow extends BookingRow {
  event_name: string;
  event_code: string;
  venue: string;
  category: string;
  event_date_time: string;
  ticket_price: number;
}

function mapBookingRow(row: BookingRow): Booking {
  return {
    id: row.id,
    userId: row.user_id,
    eventId: row.event_id,
    tickets: row.tickets,
    totalPrice: row.total_price,
    bookedAt: row.booked_at,
    status: row.status
  };
}

/**
 * Data access layer for booking records.
 */
export class BookingRepository {
  constructor(private readonly db: Database.Database) {}

  findById(id: number): Booking | undefined {
    const row = this.db
      .prepare('SELECT * FROM bookings WHERE id = ?')
      .get(id) as BookingRow | undefined;
    return row ? mapBookingRow(row) : undefined;
  }

  findByUserId(userId: number): BookingWithEvent[] {
    const rows = this.db
      .prepare(
        `SELECT b.*, e.name AS event_name, e.event_code, e.venue, e.category,
                e.date_time AS event_date_time, e.ticket_price
         FROM bookings b
         INNER JOIN events e ON e.id = b.event_id
         WHERE b.user_id = ?
         ORDER BY b.booked_at DESC`
      )
      .all(userId) as BookingWithEventRow[];

    return rows.map((row) => ({
      ...mapBookingRow(row),
      eventName: row.event_name,
      eventCode: row.event_code,
      venue: row.venue,
      category: row.category,
      eventDateTime: row.event_date_time,
      ticketPrice: row.ticket_price
    }));
  }

  create(params: {
    userId: number;
    eventId: number;
    tickets: number;
    totalPrice: number;
  }): Booking {
    const now = new Date().toISOString();
    const result = this.db
      .prepare(
        `INSERT INTO bookings (user_id, event_id, tickets, total_price, booked_at, status)
         VALUES (?, ?, ?, ?, ?, 'confirmed')`
      )
      .run(params.userId, params.eventId, params.tickets, params.totalPrice, now);

    return this.findById(Number(result.lastInsertRowid))!;
  }

  markCancelled(id: number): Booking | undefined {
    this.db.prepare(`UPDATE bookings SET status = 'cancelled' WHERE id = ?`).run(id);
    return this.findById(id);
  }
}
