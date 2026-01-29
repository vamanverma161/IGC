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
    const { title, bannerImage, activeStatus } = body;

    const welcomeScreen = await db.welcomeScreen.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(bannerImage && { bannerImage }),
        ...(activeStatus !== undefined && { activeStatus }),
      },
    });

    return NextResponse.json({
      message: 'Welcome screen updated successfully',
      welcomeScreen,
    });
  } catch (error) {
    console.error('Update welcome screen error:', error);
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

    await db.welcomeScreen.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Welcome screen deleted successfully' });
  } catch (error) {
    console.error('Delete welcome screen error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
