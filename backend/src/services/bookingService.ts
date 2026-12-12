import type Database from 'better-sqlite3';
import type { Booking, BookingWithEvent, EventItem } from '../types';
import { BookingRepository } from '../repositories/bookingRepository';
import { EventRepository } from '../repositories/eventRepository';
import { BadRequestError, ForbiddenError, NotFoundError } from '../utils/errors';

/**
 * Business logic for ticket bookings, seat additions, and cancellations.
 */
export class BookingService {
  constructor(
    private readonly db: Database.Database,
    private readonly bookingRepo: BookingRepository,
    private readonly eventRepo: EventRepository
  ) {}

  bookTickets(userId: number, eventId: number, rawTickets: unknown): Booking {
    const tickets = Number(rawTickets);
    if (!Number.isInteger(tickets) || tickets < 1) {
      throw new BadRequestError('Ticket count must be a whole number of at least 1');
    }

    const executeBooking = this.db.transaction(() => {
      const event = this.eventRepo.findById(eventId);
      if (!event) {
        throw new NotFoundError('Event not found');
      }

      if (new Date(event.dateTime).getTime() <= Date.now()) {
        throw new BadRequestError('Cannot book tickets for an event that has already started or passed');
      }

      if (tickets > event.seatsAvailable) {
        throw new BadRequestError(
          `Only ${event.seatsAvailable} seat(s) available for this event`
        );
      }

      const updatedEvent = this.eventRepo.adjustSeats(eventId, -tickets);
      if (!updatedEvent) {
        throw new BadRequestError('Insufficient seats available');
      }

      const totalPrice = Number((event.ticketPrice * tickets).toFixed(2));
      return this.bookingRepo.create({
        userId,
        eventId,
        tickets,
        totalPrice
      });
    });

    return executeBooking();
  }

  addSeats(eventId: number, rawSeats: unknown): EventItem {
    const seats = Number(rawSeats);
    if (!Number.isInteger(seats) || seats < 1) {
      throw new BadRequestError('Seats to add must be a whole number of at least 1');
    }

    const event = this.eventRepo.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    const updated = this.eventRepo.adjustSeats(eventId, seats);
    if (!updated) {
      throw new NotFoundError('Event not found');
    }
    return updated;
  }

  getUserBookings(userId: number): BookingWithEvent[] {
    return this.bookingRepo.findByUserId(userId);
  }

  cancelBooking(userId: number, bookingId: number): Booking {
    const executeCancel = this.db.transaction(() => {
      const booking = this.bookingRepo.findById(bookingId);
      if (!booking) {
        throw new NotFoundError('Booking not found');
      }

      if (booking.userId !== userId) {
        throw new ForbiddenError('You can only cancel your own bookings');
      }

      if (booking.status === 'cancelled') {
        throw new BadRequestError('This booking has already been cancelled');
      }

      const event = this.eventRepo.findById(booking.eventId);
      if (!event) {
        throw new NotFoundError('Associated event not found');
      }

      if (new Date(event.dateTime).getTime() <= Date.now()) {
        throw new BadRequestError('Cannot cancel a booking after the event has started');
      }

      this.eventRepo.adjustSeats(booking.eventId, booking.tickets);
      const cancelled = this.bookingRepo.markCancelled(bookingId);
      if (!cancelled) {
        throw new NotFoundError('Booking not found');
      }
      return cancelled;
    });

    return executeCancel();
  }
}
