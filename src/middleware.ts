import { NextResponse } from 'next/server';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

export function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Protect all admin routes (except login/register)
  if (pathname.startsWith('/admin') && pathname !== '/admin/login' && pathname !== '/admin/register') {
    const token = getTokenFromRequest(request);
    
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    
    try {
      const decoded = verifyToken(token);
      
      // Token exists, allow access
      if (decoded) {
        return NextResponse.next();
      }
    } catch (error) {
      // Invalid token, redirect to login
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }
  
  // Allow all other routes (public)
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
