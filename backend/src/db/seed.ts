import bcrypt from 'bcryptjs';
import type Database from 'better-sqlite3';
import { UserRepository } from '../repositories/userRepository';
import { EventRepository } from '../repositories/eventRepository';

/**
 * Seeds a default admin account, a demo user account, and sample upcoming events
 * when the database is empty.
 */
export async function seedDatabase(db: Database.Database): Promise<void> {
  const userRepo = new UserRepository(db);
  const eventRepo = new EventRepository(db);

  const existingAdmin = userRepo.findByEmail('admin@eventbook.com');
  if (!existingAdmin) {
    const adminHash = await bcrypt.hash('Admin@123', 10);
    userRepo.create({
      name: 'EventBook Admin',
      email: 'admin@eventbook.com',
      passwordHash: adminHash,
      role: 'admin'
    });
  }

  const existingUser = userRepo.findByEmail('user@eventbook.com');
  if (!existingUser) {
    const userHash = await bcrypt.hash('User@123', 10);
    userRepo.create({
      name: 'Demo Attendee',
      email: 'user@eventbook.com',
      passwordHash: userHash,
      role: 'user'
    });
  }

  const existingEvents = eventRepo.findAll(true);
  if (existingEvents.length === 0) {
    const daysFromNow = (days: number): string =>
      new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

    const samples = [
      {
        eventCode: 'CON-2026',
        name: 'Midnight Symphony Orchestra',
        venue: 'Grand Philharmonic Hall, Mumbai',
        category: 'concert',
        dateTime: daysFromNow(7),
        ticketPrice: 75,
        seatsAvailable: 120
      },
      {
        eventCode: 'TECH-404',
        name: 'Cloud & AI Architecture Summit',
        venue: 'Bengaluru International Convention Centre',
        category: 'conference',
        dateTime: daysFromNow(14),
        ticketPrice: 149,
        seatsAvailable: 250
      },
      {
        eventCode: 'SPT-880',
        name: 'Premier City Derby Finals',
        venue: 'National Stadium Arena',
        category: 'sports',
        dateTime: daysFromNow(21),
        ticketPrice: 60,
        seatsAvailable: 500
      },
      {
        eventCode: 'THT-310',
        name: 'The Glass Menagerie: Revival',
        venue: 'Prithvi Royal Theatre',
        category: 'theatre',
        dateTime: daysFromNow(10),
        ticketPrice: 45,
        seatsAvailable: 80
      },
      {
        eventCode: 'CON-905',
        name: 'Indie Acoustic Sessions',
        venue: 'Skyline Amphitheatre',
        category: 'concert',
        dateTime: daysFromNow(30),
        ticketPrice: 35,
        seatsAvailable: 15
      }
    ];

    for (const item of samples) {
      eventRepo.create(item);
    }
  }
}
