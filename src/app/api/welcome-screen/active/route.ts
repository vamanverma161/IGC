import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const welcomeScreen = await db.welcomeScreen.findFirst({
      where: { activeStatus: true },
      orderBy: { createdAt: 'desc' },
    });

    if (!welcomeScreen) {
      return NextResponse.json({ active: false });
    }

    return NextResponse.json({ ...welcomeScreen, active: true });
  } catch (error) {
    console.error('Get welcome screen error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
