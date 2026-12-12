import express from 'express';
import cors from 'cors';
import type Database from 'better-sqlite3';
import { UserRepository } from './repositories/userRepository';
import { AuthService } from './services/authService';
import { AuthController } from './controllers/authController';
import { createAuthRouter } from './routes/authRoutes';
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
  const authService = new AuthService(userRepo);
  const authController = new AuthController(authService);

  app.use('/api/auth', createAuthRouter(authController));

  app.use(errorHandler);

  return app;
}
