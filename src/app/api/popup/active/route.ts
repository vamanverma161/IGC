import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const popup = await db.popup.findFirst({
      where: { active: true },
      orderBy: { createdAt: 'desc' },
    });

    if (!popup) {
      return NextResponse.json({ active: false });
    }

    return NextResponse.json(popup);
  } catch (error) {
    console.error('Get popup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
