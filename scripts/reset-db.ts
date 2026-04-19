#!/usr/bin/env tsx
// Reset local SQLite database (delete and reinitialize)

import { rmSync } from 'fs';
import { join } from 'path';
import { initDatabase, closeDb } from '../src/lib/db';

const DB_PATH = join(process.cwd(), 'data', 'vfpilot.db');

console.log('⚠️  Resetting database...');

try {
  // Delete existing database files
  const files = [
    DB_PATH,
    `${DB_PATH}-shm`,
    `${DB_PATH}-wal`
  ];
  
  for (const file of files) {
    try {
      rmSync(file);
      console.log(`🗑️  Deleted: ${file}`);
    } catch {
      // File doesn't exist, ignore
    }
  }
  
  // Reinitialize
  initDatabase();
  console.log('✅ Database reset complete');
} catch (error) {
  console.error('❌ Database reset failed:', error);
  process.exit(1);
} finally {
  closeDb();
}
