#!/usr/bin/env tsx
// Initialize local SQLite database

import { initDatabase, closeDb } from '../src/lib/db';

console.log('🔄 Initializing VFPilot database...');

try {
  initDatabase();
  console.log('✅ Database initialized successfully');
} catch (error) {
  console.error('❌ Database initialization failed:', error);
  process.exit(1);
} finally {
  closeDb();
}
