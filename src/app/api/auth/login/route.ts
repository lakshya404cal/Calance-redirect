import { NextResponse } from 'next/server';
import crypto from 'crypto';

const CALANCE_AUTH_ISSUER = process.env.CALANCE_AUTH_ISSUER?.trim() || '';
const CALANCE_CLIENT_ID = process.env.CALANCE_CLIENT_ID?.trim() || '';
const CALANCE_REDIRECT_URI = process.env.CALANCE_REDIRECT_URI?.trim() || '';

export async function GET() {
  // Generate a random state value for CSRF protection
  const state = crypto.randomBytes(16).toString('hex');

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: CALANCE_CLIENT_ID,
    redirect_uri: CALANCE_REDIRECT_URI,
    scope: 'openid email profile',
    state,
  });

  const authUrl = `${CALANCE_AUTH_ISSUER}/api/v2/authorize-main?${params.toString()}`;

  const response = NextResponse.redirect(authUrl);

  // Store state in a short-lived cookie for CSRF validation in /callback
  response.cookies.set('calance_oauth_state', state, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 5, // 5 minutes
    path: '/',
  });

  return response;
}
