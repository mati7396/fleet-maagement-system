import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest, hasRole } from '@/lib/session';


const ACCESS_RULES = [
  { paths: [/^\/api\/(drivers|vehicles|logs)/, /^\/drivers/, /^\/vehicles/, /^\/logs/], roles: ['admin'] },
  { paths: [/^\/api\/profile/, /^\/profile/], roles: ['driver'] },
  { paths: [/^\/api\/trips/, /^\/dashboard/, /^\/trips/], roles: ['admin', 'driver'] },
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/_next') || pathname.startsWith('/public')) return NextResponse.next();
  if (pathname === '/' || pathname === '/login') return NextResponse.next();

  const session = await getSessionFromRequest(req);
  const isApi = pathname.startsWith('/api/');

  for (const rule of ACCESS_RULES) {
    if (rule.paths.some((re) => re.test(pathname))) {
      if (!hasRole(session, rule.roles)) {
        const message = rule.roles.length === 1
          ? `${rule.roles[0][0].toUpperCase() + rule.roles[0].slice(1)} access required.`
          : 'Authentication required.';
        return isApi
          ? NextResponse.json({ error: { code: 401, message } }, { status: 401 })
          : NextResponse.redirect(new URL('/login', req.url));
      }
      break;
    }
  }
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
