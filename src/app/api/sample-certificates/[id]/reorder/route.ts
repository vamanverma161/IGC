import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// PATCH - Reorder sample certificate
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { newOrder } = body;

    if (newOrder === undefined) {
      return NextResponse.json(
        { error: 'newOrder is required' },
        { status: 400 }
      );
    }

    await db.sampleCertificate.update({
      where: { id },
      data: { order: newOrder },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering sample certificate:', error);
    return NextResponse.json(
      { error: 'Failed to reorder sample certificate' },
      { status: 500 }
    );
  }
}
