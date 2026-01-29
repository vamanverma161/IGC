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
    const { title, message, imageUrl, active } = body;

    const popup = await db.popup.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(message && { message }),
        ...(imageUrl && { imageUrl }),
        ...(active !== undefined && { active }),
      },
    });

    return NextResponse.json({
      message: 'Popup updated successfully',
      popup,
    });
  } catch (error) {
    console.error('Update popup error:', error);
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

    await db.popup.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Popup deleted successfully' });
  } catch (error) {
    console.error('Delete popup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
