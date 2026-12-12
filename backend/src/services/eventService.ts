import type { EventItem } from '../types';
import {
  EventRepository,
  type CreateEventInput,
  type SearchEventFilters,
  type UpdateEventInput
} from '../repositories/eventRepository';
import { BadRequestError, ConflictError, NotFoundError } from '../utils/errors';

/**
 * Business logic for event management and discovery.
 */
export class EventService {
  constructor(private readonly eventRepo: EventRepository) {}

  listUpcoming(includePast = false): EventItem[] {
    return this.eventRepo.findAll(includePast);
  }

  searchEvents(filters: SearchEventFilters): EventItem[] {
    return this.eventRepo.search(filters);
  }

  createEvent(input: Partial<CreateEventInput>): EventItem {
    const eventCode = input.eventCode?.trim() ?? '';
    const name = input.name?.trim() ?? '';
    const venue = input.venue?.trim() ?? '';
    const category = input.category?.trim() ?? '';
    const dateTime = input.dateTime ?? '';
    const ticketPrice = Number(input.ticketPrice);
    const seatsAvailable = Number(input.seatsAvailable);

    if (!eventCode || !name || !venue || !category || !dateTime) {
      throw new BadRequestError(
        'eventCode, name, venue, category, and dateTime are required'
      );
    }
    if (Number.isNaN(Date.parse(dateTime))) {
      throw new BadRequestError('dateTime must be a valid ISO date string');
    }
    if (Number.isNaN(ticketPrice) || ticketPrice < 0) {
      throw new BadRequestError('ticketPrice must be a non-negative number');
    }
    if (!Number.isInteger(seatsAvailable) || seatsAvailable < 0) {
      throw new BadRequestError('seatsAvailable must be a non-negative whole number');
    }

    const existing = this.eventRepo.findByCode(eventCode);
    if (existing) {
      throw new ConflictError(`An event with event code "${eventCode}" already exists`);
    }

    return this.eventRepo.create({
      eventCode,
      name,
      venue,
      category,
      dateTime: new Date(dateTime).toISOString(),
      ticketPrice,
      seatsAvailable
    });
  }

  updateEvent(id: number, input: Partial<UpdateEventInput>): EventItem {
    const existing = this.eventRepo.findById(id);
    if (!existing) {
      throw new NotFoundError('Event not found');
    }

    if (input.eventCode !== undefined) {
      const trimmedCode = input.eventCode.trim();
      if (!trimmedCode) {
        throw new BadRequestError('eventCode cannot be empty');
      }
      const conflict = this.eventRepo.findByCode(trimmedCode);
      if (conflict && conflict.id !== id) {
        throw new ConflictError(`An event with event code "${trimmedCode}" already exists`);
      }
    }

    if (input.dateTime !== undefined && Number.isNaN(Date.parse(input.dateTime))) {
      throw new BadRequestError('dateTime must be a valid ISO date string');
    }
    if (input.ticketPrice !== undefined && (Number.isNaN(Number(input.ticketPrice)) || Number(input.ticketPrice) < 0)) {
      throw new BadRequestError('ticketPrice must be a non-negative number');
    }
    if (
      input.seatsAvailable !== undefined &&
      (!Number.isInteger(Number(input.seatsAvailable)) || Number(input.seatsAvailable) < 0)
    ) {
      throw new BadRequestError('seatsAvailable must be a non-negative whole number');
    }

    const updated = this.eventRepo.update(id, {
      ...input,
      dateTime: input.dateTime ? new Date(input.dateTime).toISOString() : undefined,
      ticketPrice: input.ticketPrice !== undefined ? Number(input.ticketPrice) : undefined,
      seatsAvailable: input.seatsAvailable !== undefined ? Number(input.seatsAvailable) : undefined
    });

    if (!updated) {
      throw new NotFoundError('Event not found');
    }
    return updated;
  }

  deleteEvent(id: number): void {
    const deleted = this.eventRepo.delete(id);
    if (!deleted) {
      throw new NotFoundError('Event not found');
    }
  }
}
