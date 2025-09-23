import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth-config';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: { code: 401, message: 'Not authenticated' } }, { status: 401 });
  }
  return NextResponse.json({ user: session.user });
}
