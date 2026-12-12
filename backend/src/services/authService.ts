import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { SafeUser, User } from '../types';
import { UserRepository } from '../repositories/userRepository';
import { BadRequestError, ConflictError, UnauthorizedError } from '../utils/errors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export function getJwtSecret(): string {
  return process.env.JWT_SECRET || 'eventbook-dev-secret-key-change-in-prod';
}

function toSafeUser(user: User): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
}

/**
 * Handles user registration, login, and JWT token issuance.
 */
export class AuthService {
  constructor(private readonly userRepo: UserRepository) {}

  async register(input: {
    name?: string;
    email?: string;
    password?: string;
  }): Promise<{ token: string; user: SafeUser }> {
    const name = input.name?.trim() ?? '';
    const email = input.email?.trim() ?? '';
    const password = input.password ?? '';

    if (!name) {
      throw new BadRequestError('Name is required');
    }
    if (!EMAIL_REGEX.test(email)) {
      throw new BadRequestError('A valid email address is required');
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new BadRequestError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
    }

    const existing = this.userRepo.findByEmail(email);
    if (existing) {
      throw new ConflictError('An account with this email already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({ name, email, passwordHash, role: 'user' });
    const token = this.issueToken(user);

    return { token, user: toSafeUser(user) };
  }

  async login(input: {
    email?: string;
    password?: string;
  }): Promise<{ token: string; user: SafeUser }> {
    const email = input.email?.trim() ?? '';
    const password = input.password ?? '';

    if (!email || !password) {
      throw new BadRequestError('Email and password are required');
    }

    const user = this.userRepo.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = this.issueToken(user);
    return { token, user: toSafeUser(user) };
  }

  private issueToken(user: User): string {
    return jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      getJwtSecret(),
      { expiresIn: '24h' }
    );
  }
}
