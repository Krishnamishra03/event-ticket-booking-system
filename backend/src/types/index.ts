import type { Request } from 'express';

export type UserRole = 'user' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}

export interface SafeUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export type EventCategory = 'concert' | 'conference' | 'sports' | 'theatre' | string;

export interface EventItem {
  id: number;
  eventCode: string;
  name: string;
  venue: string;
  category: EventCategory;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface Booking {
  id: number;
  userId: number;
  eventId: number;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
}

export interface BookingWithEvent extends Booking {
  eventName: string;
  eventCode: string;
  venue: string;
  category: string;
  eventDateTime: string;
  ticketPrice: number;
}

export interface JwtPayload {
  userId: number;
  email: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}
