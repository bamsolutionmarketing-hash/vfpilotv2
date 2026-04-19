// Local Authentication with SQLite
// Handles user registration, login, session management

import bcrypt from 'bcryptjs'
import { getDb, run, queryOne, withTransaction } from './db'
import { UserProfile, GamificationState } from '@/types/database'

const SALT_ROUNDS = 10

export interface AuthUser {
  id: string
  email: string
  display_name: string
  avatar_url?: string
}

export interface AuthSession {
  user: AuthUser
  access_token: string
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

// Verify password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// Generate simple token (for local dev - replace with JWT for production)
function generateToken(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2)}-${Math.random().toString(36).substring(2)}`
}

// Register new user
export async function registerUser(
  email: string,
  password: string,
  displayName: string
): Promise<{ data: AuthSession | null; error: string | null }> {
  try {
    // Check if user exists
    const existing = queryOne<{ id: string }>(
      'SELECT id FROM auth_users WHERE email = ?',
      [email.toLowerCase()]
    )
    
    if (existing) {
      return { data: null, error: 'Email đã được sử dụng' }
    }
    
    const hashedPassword = await hashPassword(password)
    const userId = crypto.randomUUID()
    const now = new Date().toISOString()
    const token = generateToken()
    
    withTransaction(() => {
      // Create auth user
      run(
        `INSERT INTO auth_users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, email.toLowerCase(), hashedPassword, now, now, now, JSON.stringify({ provider: 'email' })]
      )
      
      // Create user profile
      run(
        `INSERT INTO user_profiles (id, email, display_name, onboarding_step, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, email.toLowerCase(), displayName, 'done', now, now]
      )
      
      // Create gamification state (level 1)
      run(
        `INSERT INTO gamification_state (user_id, level, xp, daily_streak, last_entry_date, created_at, updated_at)
         VALUES (?, 1, 0, 0, NULL, ?, ?)`,
        [userId, now, now]
      )
      
      // Create empty stats
      run(
        `INSERT INTO user_stats (user_id, total_entries, win_rate, avg_rr, plan_adherence, created_at, updated_at)
         VALUES (?, 0, 0, 0, 0, ?, ?)`,
        [userId, now, now]
      )
      
      // Create session
      run(
        `INSERT INTO user_sessions (id, user_id, token, expires_at, created_at)
         VALUES (?, ?, ?, ?, ?)`,
        [crypto.randomUUID(), userId, token, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), now]
      )
    })
    
    return {
      data: {
        user: {
          id: userId,
          email: email.toLowerCase(),
          display_name: displayName,
        },
        access_token: token,
      },
      error: null,
    }
  } catch (error) {
    console.error('Registration error:', error)
    return { data: null, error: 'Đăng ký thất bại, vui lòng thử lại' }
  }
}

// Login user
export async function loginUser(
  email: string,
  password: string
): Promise<{ data: AuthSession | null; error: string | null }> {
  try {
    const user = queryOne<{
      id: string
      email: string
      encrypted_password: string
    }>(
      'SELECT id, email, encrypted_password FROM auth_users WHERE email = ?',
      [email.toLowerCase()]
    )
    
    if (!user) {
      return { data: null, error: 'Email hoặc mật khẩu không đúng' }
    }
    
    const valid = await verifyPassword(password, user.encrypted_password)
    
    if (!valid) {
      return { data: null, error: 'Email hoặc mật khẩu không đúng' }
    }
    
    // Get profile
    const profile = queryOne<{ display_name: string; avatar_url?: string }>(
      'SELECT display_name, avatar_url FROM user_profiles WHERE id = ?',
      [user.id]
    )
    
    const token = generateToken()
    const now = new Date().toISOString()
    
    // Create session
    run(
      `INSERT INTO user_sessions (id, user_id, token, expires_at, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      [crypto.randomUUID(), user.id, token, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), now]
    )
    
    return {
      data: {
        user: {
          id: user.id,
          email: user.email,
          display_name: profile?.display_name || 'User',
          avatar_url: profile?.avatar_url,
        },
        access_token: token,
      },
      error: null,
    }
  } catch (error) {
    console.error('Login error:', error)
    return { data: null, error: 'Đăng nhập thất bại, vui lòng thử lại' }
  }
}

// Verify session token
export function verifySession(token: string): AuthUser | null {
  const session = queryOne<{
    user_id: string
    expires_at: string
  }>(
    `SELECT user_id, expires_at FROM user_sessions 
     WHERE token = ? AND expires_at > ?`,
    [token, new Date().toISOString()]
  )
  
  if (!session) return null
  
  const profile = queryOne<{
    email: string
    display_name: string
    avatar_url?: string
  }>(
    'SELECT email, display_name, avatar_url FROM user_profiles WHERE id = ?',
    [session.user_id]
  )
  
  if (!profile) return null
  
  return {
    id: session.user_id,
    email: profile.email,
    display_name: profile.display_name,
    avatar_url: profile.avatar_url,
  }
}

// Logout - delete session
export function logoutUser(token: string): void {
  run('DELETE FROM user_sessions WHERE token = ?', [token])
}

// Get user by ID
export function getUserById(userId: string): AuthUser | null {
  const profile = queryOne<{
    id: string
    email: string
    display_name: string
    avatar_url?: string
  }>(
    'SELECT id, email, display_name, avatar_url FROM user_profiles WHERE id = ?',
    [userId]
  )
  
  if (!profile) return null
  
  return {
    id: profile.id,
    email: profile.email,
    display_name: profile.display_name,
    avatar_url: profile.avatar_url,
  }
}
