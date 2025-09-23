import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, tripCreateSchema } from '@/lib/validation';
import { z } from 'zod';
import { getToken } from 'next-auth/jwt';
import { rateLimit } from '@/lib/rateLimit';

const querySchema = paginationSchema.extend({
  status: z.enum(['scheduled', 'in_progress', 'completed', 'cancelled']).optional(),
  driverId: z.string().uuid().optional(),
  vehicleId: z.string().uuid().optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
});

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Invalid query', details: parsed.error.flatten() } }, { status: 400 });
  }
  const { page, pageSize, status, driverId, vehicleId, dateFrom, dateTo, sortBy, sortOrder } = parsed.data;
  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (driverId) where.driverId = driverId;
  if (vehicleId) where.vehicleId = vehicleId;
  if (dateFrom || dateTo) where.scheduledAt = { gte: dateFrom, lte: dateTo };
  const total = await prisma.trip.count({ where });
  const trips = await prisma.trip.findMany({
    where,
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: sortBy ? { [sortBy]: sortOrder || 'asc' } : { scheduledAt: 'desc' },
    include: { driver: { select: { id: true, name: true } }, vehicle: { select: { id: true, plateNumber: true } } },
  });
  return NextResponse.json({ data: trips, page, pageSize, total });
}


export async function POST(req: NextRequest) {
  // Rate limit: 30 trip creations per hour per user IP
  const limiter = rateLimit({ windowMs: 60 * 60_000, max: 30 });
  const { allowed, remaining } = limiter(req);
  if (!allowed) {
    return NextResponse.json({ error: { code: 429, message: 'Too many trip creation attempts. Please try again later.' } }, { status: 429 });
  }
  const token = await getToken({ req, secret: process.env.JWT_SIGNING_KEY });
  if (!token) {
    return NextResponse.json({ error: { code: 401, message: 'Authentication required.' } }, { status: 401 });
  }
  const body = await req.json();
  const parsed = tripCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Validation failed', details: parsed.error.flatten() } }, { status: 400 });
  }
  const { driverId, vehicleId } = parsed.data;
  // Transactional guard: prevent double-booking
  const activeTrip = await prisma.trip.findFirst({
    where: {
      OR: [
        { driverId, status: 'in_progress' },
        { vehicleId, status: 'in_progress' },
      ],
    },
  });
  if (activeTrip) {
    return NextResponse.json({ error: { code: 409, message: 'Driver or vehicle has an in-progress trip.' } }, { status: 409 });
  }
  try {
    const trip = await prisma.trip.create({ data: { ...parsed.data, status: 'scheduled' } });
    await prisma.activityLog.create({
      data: {
        userId: token.userId as string,
        action: 'CREATE_TRIP',
        entityType: 'trip',
        entityId: trip.id,
        metadata: parsed.data,
      },
    });
    return NextResponse.json({ data: trip, rateLimitRemaining: remaining });
  } catch {
    return NextResponse.json({ error: { code: 500, message: 'Trip creation failed' } }, { status: 500 });
  }
}
