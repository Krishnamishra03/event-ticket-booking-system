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

describe('Events API (/api/events)', () => {
  let db: Database.Database;
  let dbPath: string;
  let app: ReturnType<typeof createApp>;
  let adminToken: string;
  let userToken: string;

  beforeEach(async () => {
    dbPath = path.join(__dirname, `test-events-${Date.now()}-${Math.random()}.db`);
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

    const userRegister = await request(app).post('/api/auth/register').send({
      name: 'Regular User',
      email: 'user@eventbook.com',
      password: 'UserPass123!'
    });
    userToken = userRegister.body.token;
  });

  afterEach(() => {
    db.close();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('rejects unauthenticated access to /api/events with 401', async () => {
    const res = await request(app).get('/api/events');
    expect(res.status).toBe(401);
  });

  describe('POST /api/events (Admin only)', () => {
    it('allows admin to create an event', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'EVT-001',
          name: 'Rock Night Live',
          venue: 'Grand Arena',
          category: 'concert',
          dateTime: futureIso(10),
          ticketPrice: 75,
          seatsAvailable: 200
        });

      expect(res.status).toBe(201);
      expect(res.body.event).toMatchObject({
        eventCode: 'EVT-001',
        name: 'Rock Night Live',
        venue: 'Grand Arena',
        category: 'concert',
        ticketPrice: 75,
        seatsAvailable: 200
      });
    });

    it('forbids non-admin users from creating an event with 403', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          eventCode: 'EVT-002',
          name: 'Tech Summit',
          venue: 'Convention Center',
          category: 'conference',
          dateTime: futureIso(5),
          ticketPrice: 120,
          seatsAvailable: 100
        });

      expect(res.status).toBe(403);
    });

    it('rejects duplicate eventCode with 409', async () => {
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'EVT-DUP',
          name: 'First Event',
          venue: 'Hall A',
          category: 'concert',
          dateTime: futureIso(5),
          ticketPrice: 50,
          seatsAvailable: 50
        });

      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'EVT-DUP',
          name: 'Second Event',
          venue: 'Hall B',
          category: 'theatre',
          dateTime: futureIso(8),
          ticketPrice: 60,
          seatsAvailable: 80
        });

      expect(res.status).toBe(409);
      expect(res.body.error).toMatch(/event code/i);
    });
  });

  describe('GET /api/events and GET /api/events/search', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'CON-101',
          name: 'Symphony Gala',
          venue: 'City Opera House',
          category: 'concert',
          dateTime: futureIso(3),
          ticketPrice: 90,
          seatsAvailable: 150
        });

      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'CONF-202',
          name: 'AI & Cloud Expo',
          venue: 'Tech Park',
          category: 'conference',
          dateTime: futureIso(15),
          ticketPrice: 250,
          seatsAvailable: 300
        });

      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'PAST-001',
          name: 'Old Jazz Show',
          venue: 'Blue Note',
          category: 'concert',
          dateTime: pastIso(2),
          ticketPrice: 40,
          seatsAvailable: 20
        });
    });

    it('returns only upcoming events on GET /api/events', async () => {
      const res = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body.events).toHaveLength(2);
      expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
        'CON-101',
        'CONF-202'
      ]);
    });

    it('filters events by name, venue, category, date range, and price range', async () => {
      const byCategory = await request(app)
        .get('/api/events/search?category=conference')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byCategory.status).toBe(200);
      expect(byCategory.body.events).toHaveLength(1);
      expect(byCategory.body.events[0].eventCode).toBe('CONF-202');

      const byPrice = await request(app)
        .get('/api/events/search?minPrice=50&maxPrice=100')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byPrice.status).toBe(200);
      expect(byPrice.body.events).toHaveLength(1);
      expect(byPrice.body.events[0].eventCode).toBe('CON-101');

      const byVenue = await request(app)
        .get('/api/events/search?venue=Opera')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byVenue.status).toBe(200);
      expect(byVenue.body.events).toHaveLength(1);
      expect(byVenue.body.events[0].eventCode).toBe('CON-101');

      const byDateRange = await request(app)
        .get(`/api/events/search?startDate=${futureIso(10)}&endDate=${futureIso(20)}`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(byDateRange.status).toBe(200);
      expect(byDateRange.body.events).toHaveLength(1);
      expect(byDateRange.body.events[0].eventCode).toBe('CONF-202');
    });
  });

  describe('PUT /api/events/:id and DELETE /api/events/:id', () => {
    let eventId: number;

    beforeEach(async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'UPD-100',
          name: 'Original Show',
          venue: 'Main Hall',
          category: 'theatre',
          dateTime: futureIso(7),
          ticketPrice: 65,
          seatsAvailable: 100
        });
      eventId = res.body.event.id;
    });

    it('allows admin to update an event', async () => {
      const res = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Updated Show', ticketPrice: 80 });

      expect(res.status).toBe(200);
      expect(res.body.event.name).toBe('Updated Show');
      expect(res.body.event.ticketPrice).toBe(80);
    });

    it('rejects updating eventCode to another existing eventCode with 409', async () => {
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'UPD-200',
          name: 'Other Show',
          venue: 'Side Hall',
          category: 'theatre',
          dateTime: futureIso(9),
          ticketPrice: 55,
          seatsAvailable: 60
        });

      const res = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ eventCode: 'UPD-200' });

      expect(res.status).toBe(409);
    });

    it('allows admin to delete an event', async () => {
      const res = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);

      const listRes = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      expect(listRes.body.events).toHaveLength(0);
    });
  });
});
