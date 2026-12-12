import type { NextFunction, Response } from 'express';
import type { AuthenticatedRequest } from '../types';
import { BookingService } from '../services/bookingService';
import { BadRequestError, UnauthorizedError } from '../utils/errors';

function parseId(raw: string | string[] | undefined, label: string): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestError(`Invalid ${label} ID`);
  }
  return id;
}

export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  book = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }
      const eventId = parseId(req.params.id, 'event');
      const booking = this.bookingService.bookTickets(
        req.user.userId,
        eventId,
        req.body?.tickets
      );
      res.status(201).json({ booking });
    } catch (err) {
      next(err);
    }
  };

  addSeats = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const eventId = parseId(req.params.id, 'event');
      const event = this.bookingService.addSeats(eventId, req.body?.seats);
      res.status(200).json({ event });
    } catch (err) {
      next(err);
    }
  };

  myBookings = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }
      const bookings = this.bookingService.getUserBookings(req.user.userId);
      res.status(200).json({ bookings });
    } catch (err) {
      next(err);
    }
  };

  cancel = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }
      const bookingId = parseId(req.params.id, 'booking');
      const booking = this.bookingService.cancelBooking(req.user.userId, bookingId);
      res.status(200).json({ booking });
    } catch (err) {
      next(err);
    }
  };
}
