import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getToken } from 'next-auth/jwt';
import { z } from 'zod';

const prisma = new PrismaClient();

const ProfileSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  address: z.string().min(3),
  avatarUrl: z.string().url().optional(),
});

export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.JWT_SIGNING_KEY });
  if (!token || token.role !== 'driver') {
    return NextResponse.json({ error: { code: 403, message: 'Forbidden' } }, { status: 403 });
  }
  const user = await prisma.user.findUnique({
  where: { id: token.userId as string },
    include: { driverProfile: true },
  });
  return NextResponse.json({ data: user });
}

export async function PUT(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.JWT_SIGNING_KEY });
  if (!token || token.role !== 'driver') {
    return NextResponse.json({ error: { code: 403, message: 'Forbidden' } }, { status: 403 });
  }
  const body = await req.json();
  const parsed = ProfileSchema.safeParse(body);
  if (!parsed.success) {
  return NextResponse.json({ error: { code: 400, message: 'Validation failed', details: parsed.error.issues } }, { status: 400 });
  }
  const { name, phone, address, avatarUrl } = parsed.data;
  try {
    const user = await prisma.user.update({
  where: { id: token.userId as string },
      data: {
        name,
        driverProfile: {
          update: { phone, address, avatarUrl },
        },
      },
      include: { driverProfile: true },
    });
    if (user.driverProfile) {
      await prisma.activityLog.create({
        data: {
          userId: token.userId as string,
          action: 'UPDATE_PROFILE',
          entityType: 'driverProfile',
          entityId: user.driverProfile.id,
          metadata: { name, phone, address },
        },
      });
    }
    return NextResponse.json({ data: user });
  } catch (e: unknown) {
    return NextResponse.json({ error: { code: 500, message: e instanceof Error ? e.message : String(e) } }, { status: 500 });
  }
}
