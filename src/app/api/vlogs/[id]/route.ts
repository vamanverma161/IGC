import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

async function verifyAuth(request: NextRequest) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAuth(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, description, thumbnail, videoUrl } = body;

    const vlog = await db.vlog.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(thumbnail && { thumbnail }),
        ...(videoUrl && { videoUrl }),
      },
    });

    return NextResponse.json({
      message: 'Vlog updated successfully',
      vlog,
    });
  } catch (error) {
    console.error('Update vlog error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAuth(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    await db.vlog.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Vlog deleted successfully' });
  } catch (error) {
    console.error('Delete vlog error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
