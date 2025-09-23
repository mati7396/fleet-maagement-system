import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { getToken } from 'next-auth/jwt';

const maintenanceSchema = z.object({
  vehicleId: z.string().uuid(),
  description: z.string().min(5),
  date: z.string().min(4),
});

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== 'driver') {
      return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
    }
    const body = await req.json();
    const { vehicleId, description, date } = maintenanceSchema.parse(body);
    const userId = typeof token.userId === 'string' ? token.userId : '';
    if (!userId) {
      return NextResponse.json({ error: { message: 'Invalid user ID' } }, { status: 400 });
    }
    const maintenance = await prisma.maintenance.create({
      data: {
        vehicleId,
        description,
        date: new Date(date),
        reportedById: userId,
      },
    });
    return NextResponse.json({ id: maintenance.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to report maintenance';
    return NextResponse.json({ error: { message } }, { status: 400 });
  }
}
