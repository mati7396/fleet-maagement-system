import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, driverProfileSchema } from '@/lib/validation';
import { z } from 'zod';
import { getToken } from 'next-auth/jwt';
import { rateLimit } from '@/lib/rateLimit';

const querySchema = paginationSchema.extend({
  name: z.string().optional(),
  licenseNumber: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Invalid query', details: parsed.error.flatten() } }, { status: 400 });
  }
  const { page, pageSize, name, licenseNumber, sortBy, sortOrder } = parsed.data;
  const where: Record<string, unknown> = {};
  if (name) where.user = { name: { contains: name, mode: 'insensitive' } };
  if (licenseNumber) where.licenseNumber = { contains: licenseNumber, mode: 'insensitive' };
  const total = await prisma.driverProfile.count({ where });
  const drivers = await prisma.driverProfile.findMany({
    where,
    include: { user: { select: { id: true, name: true, email: true, role: true } } },
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: sortBy ? { [sortBy]: sortOrder || 'asc' } : { createdAt: 'desc' },
  });
  return NextResponse.json({ data: drivers, page, pageSize, total });
}


export async function POST(req: NextRequest) {
  // Rate limit: 20 driver creations per hour per admin IP
  const limiter = rateLimit({ windowMs: 60 * 60_000, max: 20 });
  const { allowed, remaining } = limiter(req);
  if (!allowed) {
    return NextResponse.json({ error: { code: 429, message: 'Too many driver creation attempts. Please try again later.' } }, { status: 429 });
  }
  const token = await getToken({ req, secret: process.env.JWT_SIGNING_KEY });
  if (!token || token.role !== 'admin') {
    return NextResponse.json({ error: { code: 403, message: 'Forbidden' } }, { status: 403 });
  }
  const body = await req.json();
  // Require name and email in addition to driver profile fields
  const fullSchema = driverProfileSchema.extend({
    name: z.string().min(2).max(64),
    email: z.string().email(),
  });
  const parsed = fullSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Validation failed', details: parsed.error.issues } }, { status: 400 });
  }
  const { name, email, licenseNumber, phone, address, licenseExpiry, avatarUrl } = parsed.data;
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: '', // Set/reset by admin later
        role: 'driver',
        driverProfile: {
          create: { licenseNumber, phone, address, licenseExpiry: new Date(licenseExpiry), avatarUrl },
        },
      },
      include: { driverProfile: true },
    });
    if (user.driverProfile) {
      await prisma.activityLog.create({
        data: {
          userId: token.userId as string,
          action: 'CREATE_DRIVER',
          entityType: 'driverProfile',
          entityId: user.driverProfile.id,
          metadata: { name, email, licenseNumber },
        },
      });
    }
    return NextResponse.json({ data: user, rateLimitRemaining: remaining });
  } catch (e: unknown) {
    return NextResponse.json({ error: { code: 500, message: e instanceof Error ? e.message : String(e) } }, { status: 500 });
  }
}
