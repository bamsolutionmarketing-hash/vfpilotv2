// Supabase Server Client
// For server-side operations and service role

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

// Server-side Supabase client with service role
export const supabaseServer = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

// Local server operations stub
export const localServer = {
  async query(sql: string, params?: unknown[]) {
    // TODO: Implement with local SQLite
    console.log('Local query:', sql, params)
    return { data: [], error: null }
  },
  
  async insert(table: string, data: Record<string, unknown>) {
    // TODO: Implement with local SQLite
    console.log('Local insert:', table, data)
    return { data: null, error: null }
  }
}

export const serverDb = supabaseUrl ? supabaseServer : localServer
