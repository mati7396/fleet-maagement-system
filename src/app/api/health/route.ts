import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Check DB connection
    await prisma.$queryRaw`SELECT 1`;
    // Check migrations (simple check: count tables)
    const tables = await prisma.$queryRaw<{ table_name: string }[]>`SELECT table_name FROM information_schema.tables WHERE table_schema='public'`;
    return NextResponse.json({
      status: 'ok',
      db: 'connected',
      tables: Array.isArray(tables) ? tables.length : 0,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({
      status: 'error',
      error: { code: 'DB_ERROR', message: 'Database connectivity or migration issue.' },
    }, { status: 500 });
  }
}
