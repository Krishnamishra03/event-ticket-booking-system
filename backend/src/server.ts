import 'dotenv/config';
import path from 'path';
import { initializeDatabase } from './db/database';
import { seedDatabase } from './db/seed';
import { createApp } from './app';

const PORT = Number(process.env.PORT) || 5000;
const DB_PATH =
  process.env.DB_PATH || path.join(__dirname, '..', 'data', 'eventbook.db');

async function start(): Promise<void> {
  const db = initializeDatabase(DB_PATH);
  await seedDatabase(db);

  const app = createApp(db);
  app.listen(PORT, () => {
    console.log(`EventBook API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
