// app/api/health/route.ts
import prisma from '@/prisma/prisma'; // Use your new location!
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Just a simple query to see if the DB responds
    const result = await prisma.$queryRaw`SELECT 1 as connected`;
    return NextResponse.json({ status: 'healthy', db: result });
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    );
  }
}
