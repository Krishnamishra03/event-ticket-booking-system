import express from 'express';
import cors from 'cors';
import type Database from 'better-sqlite3';
import { UserRepository } from './repositories/userRepository';
import { EventRepository } from './repositories/eventRepository';
import { AuthService } from './services/authService';
import { EventService } from './services/eventService';
import { AuthController } from './controllers/authController';
import { EventController } from './controllers/eventController';
import { createAuthRouter } from './routes/authRoutes';
import { createEventRouter } from './routes/eventRoutes';
import { errorHandler } from './middleware/errorHandler';

/**
 * Builds and configures the Express application with injected database dependency.
 */
export function createApp(db: Database.Database): express.Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  const userRepo = new UserRepository(db);
  const eventRepo = new EventRepository(db);

  const authService = new AuthService(userRepo);
  const eventService = new EventService(eventRepo);

  const authController = new AuthController(authService);
  const eventController = new EventController(eventService);

  app.use('/api/auth', createAuthRouter(authController));
  app.use('/api/events', createEventRouter(eventController));

  app.use(errorHandler);

  return app;
}
