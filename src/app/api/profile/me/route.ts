import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { profileUpdateSchema } from '@/lib/validation';

export async function GET() {
  // In real use, get user from session/JWT
  // For demo, assume driver@fleetpro.com
  const user = await prisma.user.findUnique({
    where: { email: 'driver@fleetpro.com' },
    include: { driverProfile: true },
  });
  if (!user) {
    return NextResponse.json({ error: { code: 404, message: 'User not found' } }, { status: 404 });
  }
  return NextResponse.json({ data: user });
}

export async function PUT(req: NextRequest) {
  // In real use, get user from session/JWT
  // For demo, assume driver@fleetpro.com
  const user = await prisma.user.findUnique({
    where: { email: 'driver@fleetpro.com' },
    include: { driverProfile: true },
  });
  if (!user || !user.driverProfile) {
    return NextResponse.json({ error: { code: 404, message: 'User not found' } }, { status: 404 });
  }
  const body = await req.json();
  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Validation failed', details: parsed.error.flatten() } }, { status: 400 });
  }
  try {
    const updated = await prisma.driverProfile.update({
      where: { id: user.driverProfile.id },
      data: parsed.data,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: { code: 500, message: 'Profile update failed' } }, { status: 500 });
  }
}
