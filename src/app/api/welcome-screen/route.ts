import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

async function verifyAuth(request: NextRequest) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded;
}

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyAuth(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const welcomeScreens = await db.welcomeScreen.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(welcomeScreens);
  } catch (error) {
    console.error('Get welcome screens error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyAuth(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, bannerImage, activeStatus } = body;

    if (!title || !bannerImage) {
      return NextResponse.json(
        { error: 'Title and banner image are required' },
        { status: 400 }
      );
    }

    const welcomeScreen = await db.welcomeScreen.create({
      data: {
        title,
        bannerImage,
        activeStatus: activeStatus !== undefined ? activeStatus : true,
      },
    });

    return NextResponse.json(
      { message: 'Welcome screen created successfully', welcomeScreen },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create welcome screen error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
