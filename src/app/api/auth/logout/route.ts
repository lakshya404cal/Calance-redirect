import { NextRequest, NextResponse } from 'next/server';
import { buildClearCookieHeader } from '@/lib/auth';

export async function GET(request: NextRequest) {
  // Redirect to login page and clear the session cookie
  const response = NextResponse.redirect(new URL('/login', request.url));
  response.headers.set('Set-Cookie', buildClearCookieHeader());
  return response;
}
