
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { logQuerySchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const parsed = logQuerySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 400, message: 'Invalid query', details: parsed.error.flatten() } }, { status: 400 });
  }
  const { entityType, userId, dateFrom, dateTo, page, pageSize } = parsed.data;
  const where: Record<string, unknown> = {};
  if (entityType) where.entityType = entityType;
  if (userId) where.userId = userId;
  if (dateFrom || dateTo) where.createdAt = { gte: dateFrom, lte: dateTo };
  const total = await prisma.activityLog.count({ where });
  const logs = await prisma.activityLog.findMany({
    where,
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  return NextResponse.json({ data: logs, page, pageSize, total });
}
