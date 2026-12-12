import type { NextFunction, Request, Response } from 'express';
import { EventService } from '../services/eventService';
import { BadRequestError } from '../utils/errors';

function parseEventId(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestError('Invalid event ID');
  }
  return id;
}

export class EventController {
  constructor(private readonly eventService: EventService) {}

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const includePast = req.query.includePast === 'true';
      const events = this.eventService.listUpcoming(includePast);
      res.status(200).json({ events });
    } catch (err) {
      next(err);
    }
  };

  search = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { name, venue, category, startDate, endDate, minPrice, maxPrice, includePast } =
        req.query;
      const events = this.eventService.searchEvents({
        name: typeof name === 'string' ? name : undefined,
        venue: typeof venue === 'string' ? venue : undefined,
        category: typeof category === 'string' ? category : undefined,
        startDate: typeof startDate === 'string' ? startDate : undefined,
        endDate: typeof endDate === 'string' ? endDate : undefined,
        minPrice: typeof minPrice === 'string' && minPrice !== '' ? Number(minPrice) : undefined,
        maxPrice: typeof maxPrice === 'string' && maxPrice !== '' ? Number(maxPrice) : undefined,
        includePast: includePast === 'true'
      });
      res.status(200).json({ events });
    } catch (err) {
      next(err);
    }
  };

  create = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const event = this.eventService.createEvent(req.body ?? {});
      res.status(201).json({ event });
    } catch (err) {
      next(err);
    }
  };

  update = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const id = parseEventId(req.params.id);
      const event = this.eventService.updateEvent(id, req.body ?? {});
      res.status(200).json({ event });
    } catch (err) {
      next(err);
    }
  };

  remove = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const id = parseEventId(req.params.id);
      this.eventService.deleteEvent(id);
      res.status(200).json({ message: 'Event deleted successfully' });
    } catch (err) {
      next(err);
    }
  };
}
