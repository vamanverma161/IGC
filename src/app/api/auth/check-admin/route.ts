import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Check if any admin exists
    const adminCount = await db.admin.count();

    return NextResponse.json({
      exists: adminCount > 0,
      message: adminCount > 0
        ? 'Admin account exists'
        : 'No admin account exists yet',
    });
  } catch (error) {
    console.error('Check admin error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
