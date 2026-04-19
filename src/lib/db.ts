// Local SQLite Database Client for VFPilot v2
// Use this for local-first development, swap to Supabase later

import Database from 'better-sqlite3';
import { join } from 'path';
import { existsSync, readFileSync } from 'fs';

const DB_PATH = process.env.DATABASE_URL?.replace('file:', '') || 
  join(process.cwd(), 'data', 'vfpilot.db');

// Ensure data directory exists
import { mkdirSync } from 'fs';
const dataDir = join(process.cwd(), 'data');
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

// Singleton database instance
let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }
  return db;
}

export function closeDb(): void {
  if (db) {
    db.close();
    db = null;
  }
}

export function initDatabase(): void {
  const database = getDb();
  
  // Check if already initialized
  const tables = database.prepare(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='user_profiles'"
  ).get();
  
  if (tables) {
    console.log('Database already initialized');
    return;
  }
  
  // Run schema
  const schemaPath = join(process.cwd(), 'supabase', 'migrations', '001_schema.sql');
  const schema = readFileSync(schemaPath, 'utf-8');
  database.exec(schema);
  
  // Run seed data
  const seedPath = join(process.cwd(), 'supabase', 'migrations', '002_seed.sql');
  const seed = readFileSync(seedPath, 'utf-8');
  database.exec(seed);
  
  console.log('Database initialized successfully');
}

// Helper for queries
export function queryOne<T>(sql: string, params?: unknown[]): T | undefined {
  const stmt = getDb().prepare(sql);
  return stmt.get(...(params || [])) as T | undefined;
}

export function queryAll<T>(sql: string, params?: unknown[]): T[] {
  const stmt = getDb().prepare(sql);
  return stmt.all(...(params || [])) as T[];
}

export function run(sql: string, params?: unknown[]): Database.RunResult {
  const stmt = getDb().prepare(sql);
  return stmt.run(...(params || []));
}

// Transaction helper
export function withTransaction<T>(fn: () => T): T {
  const database = getDb();
  database.prepare('BEGIN').run();
  try {
    const result = fn();
    database.prepare('COMMIT').run();
    return result;
  } catch (error) {
    database.prepare('ROLLBACK').run();
    throw error;
  }
}
