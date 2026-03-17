import { NextRequest, NextResponse } from 'next/server';
import { buildSessionCookieHeader, SessionUser, SESSION_COOKIE, encodeSession } from '@/lib/auth';

const CALANCE_AUTH_ISSUER = process.env.CALANCE_AUTH_ISSUER!;
const CALANCE_CLIENT_ID = process.env.CALANCE_CLIENT_ID!;
const CALANCE_CLIENT_SECRET = process.env.CALANCE_CLIENT_SECRET!;
const CALANCE_REDIRECT_URI = process.env.CALANCE_REDIRECT_URI!;

// console.log(CALANCE_CLIENT_SECRET)

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // Handle errors from Calance Auth
  if (error) {
    return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(error)}`, request.url));
  }

  if (!code || !state) {
    return NextResponse.redirect(new URL('/login?error=missing_params', request.url));
  }

  // Validate CSRF state
  const storedState = request.cookies.get('calance_oauth_state')?.value;
  if (!storedState || storedState !== state) {
    return NextResponse.redirect(new URL('/login?error=state_mismatch', request.url));
  }

  // Exchange authorization code for tokens (server-side — client_secret stays here)
  const tokenRes = await fetch(`${CALANCE_AUTH_ISSUER}/api/v2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${CALANCE_CLIENT_ID}:${CALANCE_CLIENT_SECRET}`).toString('base64')}`,
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: CALANCE_REDIRECT_URI,
    }),
  });

  if (!tokenRes.ok) {
    const body = await tokenRes.text();
    console.error('Token exchange failed:', body);
    return NextResponse.redirect(new URL('/login?error=token_exchange_failed', request.url));
  }

  const tokens = await tokenRes.json();

  if (tokens.error) {
    return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(tokens.error)}`, request.url));
  }

  // Decode the id_token (JWT) — we trust our own auth server, so we just base64-decode claims
  const idToken: string = tokens.id_token;
  if (!idToken) {
    return NextResponse.redirect(new URL('/login?error=no_id_token', request.url));
  }

  let claims: Record<string, unknown>;
  try {
    const payloadB64 = idToken.split('.')[1];
    claims = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return NextResponse.redirect(new URL('/login?error=invalid_id_token', request.url));
  }

  const user: SessionUser = {
    sub: claims.sub as string,
    email: (claims.email ?? claims.preferred_username) as string,
    name: claims.name as string | undefined,
    email_verified: claims.email_verified as boolean | undefined,
  };

  // Build the response: redirect to home
  const response = NextResponse.redirect(new URL('/', request.url));
  
  // Set session cookie using response.cookies.set to avoid header conflicts
  response.cookies.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 10, // 10 days
    sameSite: 'lax',
  });

  // Clear the temporary state cookie
  response.cookies.set('calance_oauth_state', '', { maxAge: 0, path: '/' });

  return response;
}
