import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

const ADMIN_PATHS = [/^\/api\/(drivers|vehicles|logs)/, /^\/drivers/, /^\/vehicles/, /^\/logs/];
const DRIVER_PATHS = [/^\/api\/profile/, /^\/profile/];
const SHARED_PATHS = [/^\/api\/trips/, /^\/dashboard/, /^\/trips/];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/_next') || pathname.startsWith('/public')) return NextResponse.next();
  if (pathname === '/' || pathname === '/login') return NextResponse.next();

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isApi = pathname.startsWith('/api/');
  // Helper: check if path matches any regex in list
  const matches = (patterns: RegExp[]) => patterns.some((re) => re.test(pathname));

  // RBAC logic
  if (matches(ADMIN_PATHS)) {
    if (!token || token.role !== 'admin') {
      return isApi
        ? NextResponse.json({ error: { code: 401, message: 'Admin access required.' } }, { status: 401 })
        : NextResponse.redirect(new URL('/login', req.url));
    }
  } else if (matches(DRIVER_PATHS)) {
    if (!token || token.role !== 'driver') {
      return isApi
        ? NextResponse.json({ error: { code: 401, message: 'Driver access required.' } }, { status: 401 })
        : NextResponse.redirect(new URL('/login', req.url));
    }
  } else if (matches(SHARED_PATHS)) {
    if (!token) {
      return isApi
        ? NextResponse.json({ error: { code: 401, message: 'Authentication required.' } }, { status: 401 })
        : NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Default: allow
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*',
    '/drivers/:path*',
    '/vehicles/:path*',
    '/logs/:path*',
    '/profile/:path*',
    '/dashboard/:path*',
    '/trips/:path*',
  ],
};
