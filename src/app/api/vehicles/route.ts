import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, vehicleCreateSchema } from '@/lib/validation';
import { z } from 'zod';
import { getToken } from 'next-auth/jwt';
import { rateLimit } from '@/lib/rateLimit';

const querySchema = paginationSchema.extend({
  status: z.enum(['available', 'in_service', 'assigned', 'inactive']).optional(),
});

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Invalid query', details: parsed.error.flatten() } }, { status: 400 });
  }
  const { page, pageSize, status, sortBy, sortOrder } = parsed.data;
  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  const total = await prisma.vehicle.count({ where });
  const vehicles = await prisma.vehicle.findMany({
    where,
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: sortBy ? { [sortBy]: sortOrder || 'asc' } : { createdAt: 'desc' },
  });
  return NextResponse.json({ data: vehicles, page, pageSize, total });
}


export async function POST(req: NextRequest) {
  // Rate limit: 20 vehicle creations per hour per admin IP
  const limiter = rateLimit({ windowMs: 60 * 60_000, max: 20 });
  const { allowed, remaining } = limiter(req);
  if (!allowed) {
    return NextResponse.json({ error: { code: 429, message: 'Too many vehicle creation attempts. Please try again later.' } }, { status: 429 });
  }
  const token = await getToken({ req, secret: process.env.JWT_SIGNING_KEY });
  if (!token || token.role !== 'admin') {
    return NextResponse.json({ error: { code: 403, message: 'Forbidden' } }, { status: 403 });
  }
  const body = await req.json();
  const parsed = vehicleCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Validation failed', details: parsed.error.flatten() } }, { status: 400 });
  }
  try {
    const vehicle = await prisma.vehicle.create({ data: parsed.data });
    await prisma.activityLog.create({
      data: {
        userId: token.userId as string,
        action: 'CREATE_VEHICLE',
        entityType: 'vehicle',
        entityId: vehicle.id,
        metadata: parsed.data,
      },
    });
    return NextResponse.json({ data: vehicle, rateLimitRemaining: remaining });
  } catch {
    return NextResponse.json({ error: { code: 500, message: 'Vehicle creation failed' } }, { status: 500 });
  }
}
