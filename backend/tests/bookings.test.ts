import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app';
import { initializeDatabase } from '../src/db/database';
import { UserRepository } from '../src/repositories/userRepository';
import type Database from 'better-sqlite3';

function futureIso(daysFromNow: number): string {
  return new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000).toISOString();
}

function pastIso(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
}

describe('Bookings & Seats API', () => {
  let db: Database.Database;
  let dbPath: string;
  let app: ReturnType<typeof createApp>;
  let adminToken: string;
  let userToken: string;
  let otherUserToken: string;
  let upcomingEventId: number;
  let pastEventId: number;

  beforeEach(async () => {
    dbPath = path.join(__dirname, `test-bookings-${Date.now()}-${Math.random()}.db`);
    db = initializeDatabase(dbPath);
    app = createApp(db);

    const userRepo = new UserRepository(db);
    const passwordHash = await bcrypt.hash('AdminPass123!', 10);
    userRepo.create({
      name: 'Admin User',
      email: 'admin@eventbook.com',
      passwordHash,
      role: 'admin'
    });

    const adminLogin = await request(app).post('/api/auth/login').send({
      email: 'admin@eventbook.com',
      password: 'AdminPass123!'
    });
    adminToken = adminLogin.body.token;

    const user1 = await request(app).post('/api/auth/register').send({
      name: 'Alice',
      email: 'alice@example.com',
      password: 'Password123!'
    });
    userToken = user1.body.token;

    const user2 = await request(app).post('/api/auth/register').send({
      name: 'Bob',
      email: 'bob@example.com',
      password: 'Password123!'
    });
    otherUserToken = user2.body.token;

    const upcomingRes = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: 'BOOK-101',
        name: 'Future Concert',
        venue: 'City Arena',
        category: 'concert',
        dateTime: futureIso(5),
        ticketPrice: 50,
        seatsAvailable: 10
      });
    upcomingEventId = upcomingRes.body.event.id;

    const pastRes = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: 'PAST-101',
        name: 'Past Concert',
        venue: 'Old Hall',
        category: 'concert',
        dateTime: pastIso(2),
        ticketPrice: 30,
        seatsAvailable: 10
      });
    pastEventId = pastRes.body.event.id;
  });

  afterEach(() => {
    db.close();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  describe('POST /api/events/:id/book', () => {
    it('books tickets, calculates totalPrice, and decreases seatsAvailable', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEventId}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 3 });

      expect(res.status).toBe(201);
      expect(res.body.booking).toMatchObject({
        eventId: upcomingEventId,
        tickets: 3,
        totalPrice: 150,
        status: 'confirmed'
      });

      const eventsRes = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      const updated = eventsRes.body.events.find((e: { id: number }) => e.id === upcomingEventId);
      expect(updated.seatsAvailable).toBe(7);
    });

    it('rejects invalid ticket counts (0, negative, decimal, exceeding seats) without changing seats', async () => {
      for (const invalid of [0, -2, 1.5, 11]) {
        const res = await request(app)
          .post(`/api/events/${upcomingEventId}/book`)
          .set('Authorization', `Bearer ${userToken}`)
          .send({ tickets: invalid });
        expect(res.status).toBe(400);
      }

      const eventsRes = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      const event = eventsRes.body.events.find((e: { id: number }) => e.id === upcomingEventId);
      expect(event.seatsAvailable).toBe(10);
    });

    it('rejects booking for a past event with 400', async () => {
      const res = await request(app)
        .post(`/api/events/${pastEventId}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 1 });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/past|started/i);
    });
  });

  describe('POST /api/events/:id/add-seats', () => {
    it('allows admin to add seats to an event', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEventId}/add-seats`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ seats: 25 });

      expect(res.status).toBe(200);
      expect(res.body.event.seatsAvailable).toBe(35);
    });

    it('forbids non-admin users from adding seats with 403', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEventId}/add-seats`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ seats: 10 });

      expect(res.status).toBe(403);
    });
  });

  describe('GET /api/bookings/me and POST /api/bookings/:id/cancel', () => {
    let bookingId: number;

    beforeEach(async () => {
      const bookRes = await request(app)
        .post(`/api/events/${upcomingEventId}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 4 });
      bookingId = bookRes.body.booking.id;
    });

    it('returns only the logged-in user bookings on GET /api/bookings/me', async () => {
      const aliceBookings = await request(app)
        .get('/api/bookings/me')
        .set('Authorization', `Bearer ${userToken}`);
      expect(aliceBookings.status).toBe(200);
      expect(aliceBookings.body.bookings).toHaveLength(1);
      expect(aliceBookings.body.bookings[0].eventCode).toBe('BOOK-101');

      const bobBookings = await request(app)
        .get('/api/bookings/me')
        .set('Authorization', `Bearer ${otherUserToken}`);
      expect(bobBookings.status).toBe(200);
      expect(bobBookings.body.bookings).toHaveLength(0);
    });

    it('prevents another user from cancelling someone else booking with 403', async () => {
      const res = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${otherUserToken}`);

      expect(res.status).toBe(403);
    });

    it('cancels booking, returns seats, and rejects cancelling twice', async () => {
      const cancelRes = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(cancelRes.status).toBe(200);
      expect(cancelRes.body.booking.status).toBe('cancelled');

      const eventsRes = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      const event = eventsRes.body.events.find((e: { id: number }) => e.id === upcomingEventId);
      expect(event.seatsAvailable).toBe(10);

      const secondCancel = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(secondCancel.status).toBe(400);
      expect(secondCancel.body.error).toMatch(/already.*cancelled/i);
    });
  });
});
