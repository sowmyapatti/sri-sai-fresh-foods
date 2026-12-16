import { Pool } from 'pg';
import { env } from './env';

if (!env.databaseUrl) {
  console.warn('Warning: DATABASE_URL is not set in backend/.env');
}

export const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: env.databaseUrl ? { rejectUnauthorized: false } : false,
});
