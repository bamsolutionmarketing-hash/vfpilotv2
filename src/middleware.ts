import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()
  const { pathname } = request.nextUrl

  // Protected admin routes - redirect to login if not authenticated
  if (pathname.startsWith('/admin')) {
    // Check for dev mode bypass
    const isDevMode = process.env.NEXT_PUBLIC_DEV_MODE === 'true' || 
                     process.env.NODE_ENV === 'development' ||
                     request.nextUrl.hostname === 'localhost'
    
    if (!user && !isDevMode) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }
  
  // Protected app routes
  if (pathname.startsWith('/home') || 
      pathname.startsWith('/journal') || 
      pathname.startsWith('/arcade') ||
      pathname.startsWith('/settings')) {
    const isDevMode = process.env.NEXT_PUBLIC_DEV_MODE === 'true' || 
                     process.env.NODE_ENV === 'development' ||
                     request.nextUrl.hostname === 'localhost'

    if (!user && !isDevMode) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
