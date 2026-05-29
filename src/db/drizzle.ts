import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import * as blogSchema from '../modules/blog/db/schema';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined');
}

const sql = neon(process.env.DATABASE_URL);

/**
 * Global Drizzle instance for the application.
 * Includes both core and modular blog schemas.
 */
export const db = drizzle(sql, { 
  schema: { 
    ...schema, 
    ...blogSchema 
  } 
});
