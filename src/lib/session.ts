import { getToken } from 'next-auth/jwt';
import { NextRequest } from 'next/server';

/**
 * Get the session for the current request using NextAuth JWT.
 * Returns null if not authenticated.
 */
export async function getSessionFromRequest(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return null;
  return {
    id: token.userId as string,
    name: token.name as string,
    email: token.email as string,
    role: token.role as string,
  };
}

/**
 * Role-based access check utility.
 * Returns true if the user's role matches one of the allowed roles.
 */
export function hasRole(session: { role: string } | null, allowed: string | string[]): boolean {
  if (!session) return false;
  if (Array.isArray(allowed)) return allowed.includes(session.role);
  return session.role === allowed;
}
