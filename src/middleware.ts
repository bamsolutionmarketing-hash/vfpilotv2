import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Auth routes - allow access
  if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
    return NextResponse.next()
  }
  
  // Public routes - allow access
  if (pathname === '/' || pathname.startsWith('/about')) {
    return NextResponse.next()
  }
  
  // API routes - allow access
  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }
  
  // Static files - allow access
  if (pathname.startsWith('/_next') || pathname.startsWith('/favicon')) {
    return NextResponse.next()
  }
  
  // TODO: Enable auth when Phase 5 is complete
  // For now, allow all routes in local development
  // const authToken = request.cookies.get('auth-token')?.value
  //
  // Protected app routes - redirect to login if not authenticated
  // if (pathname.startsWith('/home') || 
  //     pathname.startsWith('/journal') || 
  //     pathname.startsWith('/arcade') ||
  //     pathname.startsWith('/settings')) {
  //   if (!authToken) {
  //     return NextResponse.redirect(new URL('/login', request.url))
  //   }
  // }
  //
  // Admin routes - check admin role
  // if (pathname.startsWith('/admin')) {
  //   const userRole = request.cookies.get('user-role')?.value
  //   if (userRole !== 'admin') {
  //     return NextResponse.redirect(new URL('/home', request.url))
  //   }
  // }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
