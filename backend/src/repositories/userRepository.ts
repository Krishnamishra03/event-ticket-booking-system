import type Database from 'better-sqlite3';
import type { User, UserRole } from '../types';

interface UserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  created_at: string;
}

function mapUserRow(row: UserRow): User {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    role: row.role,
    createdAt: row.created_at
  };
}

/**
 * Data access layer for user records.
 */
export class UserRepository {
  constructor(private readonly db: Database.Database) {}

  findByEmail(email: string): User | undefined {
    const row = this.db
      .prepare('SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = ?')
      .get(email.toLowerCase().trim()) as UserRow | undefined;
    return row ? mapUserRow(row) : undefined;
  }

  findById(id: number): User | undefined {
    const row = this.db
      .prepare('SELECT id, name, email, password_hash, role, created_at FROM users WHERE id = ?')
      .get(id) as UserRow | undefined;
    return row ? mapUserRow(row) : undefined;
  }

  create(params: { name: string; email: string; passwordHash: string; role?: UserRole }): User {
    const now = new Date().toISOString();
    const normalizedEmail = params.email.toLowerCase().trim();
    const role: UserRole = params.role ?? 'user';

    const result = this.db
      .prepare(
        'INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)'
      )
      .run(params.name.trim(), normalizedEmail, params.passwordHash, role, now);

    return {
      id: Number(result.lastInsertRowid),
      name: params.name.trim(),
      email: normalizedEmail,
      passwordHash: params.passwordHash,
      role,
      createdAt: now
    };
  }
}
