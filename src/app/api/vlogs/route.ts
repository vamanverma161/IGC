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
    const vlogs = await db.vlog.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(vlogs);
  } catch (error) {
    console.error('Get vlogs error:', error);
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
    const { title, description, thumbnail, videoUrl } = body;

    if (!title || !description || !videoUrl) {
      return NextResponse.json(
        { error: 'Title, description, and video URL are required' },
        { status: 400 }
      );
    }

    const vlog = await db.vlog.create({
      data: {
        title,
        description,
        thumbnail: thumbnail || '',
        videoUrl,
      },
    });

    return NextResponse.json(
      { message: 'Vlog created successfully', vlog },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create vlog error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
