import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

console.log('DB URL at runtime:', connectionString);

if (!connectionString) {
  throw new Error('DATABASE_URL is missing at runtime');
}

const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool);