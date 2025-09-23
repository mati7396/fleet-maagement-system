# Fleet Management System API Documentation

## Overview

This backend provides a secure, role-based API for managing drivers, vehicles, trips, and logs for a fleet management system. All endpoints require authentication and enforce strict RBAC (admin/driver) via edge middleware.

---

## Authentication

- **POST /api/auth/login**: Login with email and password. Rate limited (5/min/IP).
- **POST /api/auth/[...nextauth]**: NextAuth.js credentials provider (internal).
- **GET /api/auth/session**: Get current session info.

## Drivers

- **GET /api/drivers**: List drivers (admin only, paginated, filterable).
- **POST /api/drivers**: Create driver (admin only, rate limited 20/hr/IP).

## Vehicles

- **GET /api/vehicles**: List vehicles (admin only, paginated, filterable).
- **POST /api/vehicles**: Create vehicle (admin only, rate limited 20/hr/IP).

## Trips

- **GET /api/trips**: List trips (admin/driver, paginated, filterable).
- **POST /api/trips**: Create trip (admin/driver, rate limited 30/hr/IP, prevents double-booking).

## Logs

- **GET /api/logs**: List activity logs (admin only, paginated, filterable).

## Profile

- **GET /api/profile/me**: Get current user's profile (driver only).
- **PUT /api/profile/me**: Update current user's profile (driver only).

## Health

- **GET /api/health**: Health check (db connectivity, migration state).

---

## Security & Rate Limiting

- All endpoints require JWT authentication via NextAuth.js.
- Admin/driver RBAC enforced via edge middleware.
- Sensitive endpoints (login, create) are rate limited by IP.
- All mutations are logged in the ActivityLog table.

## Error Handling

- All endpoints return consistent error objects: `{ error: { code, message, details? } }`.
- 401: Not authenticated, 403: Forbidden, 429: Rate limit, 400: Validation, 409: Conflict, 500: Server error.

## Environment

- Next.js 15+, TypeScript, Prisma ORM, Neon.tech PostgreSQL, NextAuth.js, Zod, bcryptjs.

---

## Deployment

- Set `DATABASE_URL`, `NEXTAUTH_SECRET`, and `JWT_SIGNING_KEY` in environment.
- Run `prisma migrate deploy` and `prisma generate` before first start.
- Start with `npm run dev` or `npm run build && npm start`.

---

## Contact

For support, contact the system administrator.
