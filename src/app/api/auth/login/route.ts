// ...existing code...
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // This endpoint wraps NextAuth sign-in for credentials
  // Expects { email, password }
  const { email, password } = await request.json();
  if (!email || !password) {
    return NextResponse.json({ error: { code: 400, message: 'Email and password required.' } }, { status: 400 });
  }
  // NextAuth handles login via /api/auth/[...nextauth], so this is a helper
  // For real login, use signIn('credentials', ...)
  return NextResponse.json({ ok: true });
}
