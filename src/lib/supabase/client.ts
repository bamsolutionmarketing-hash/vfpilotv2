// Supabase Client for Browser
// Ready for Supabase migration - currently uses local SQLite

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'public-anon-key'


// Create Supabase client (will work when env vars are set)
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
})

// Local auth stub for development
export const localAuth = {
  async signIn(email: string, password: string) {
    // TODO: Implement local auth with SQLite
    console.log('Local sign in:', email)
    return { data: null, error: null }
  },
  
  async signUp(email: string, password: string, metadata: { display_name: string }) {
    // TODO: Implement local auth with SQLite
    console.log('Local sign up:', email, metadata)
    return { data: null, error: null }
  },
  
  async signOut() {
    // TODO: Clear local session
    return { error: null }
  },
  
  async getSession() {
    // TODO: Get local session from cookies/storage
    return { data: { session: null }, error: null }
  }
}

// Use local auth when Supabase is not configured
export const auth = supabaseUrl ? supabase.auth : localAuth
