import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Get single sample certificate
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const certificate = await db.sampleCertificate.findUnique({
      where: { id },
    });

    if (!certificate) {
      return NextResponse.json(
        { error: 'Sample certificate not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(certificate);
  } catch (error) {
    console.error('Error fetching sample certificate:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sample certificate' },
      { status: 500 }
    );
  }
}

// PUT - Update sample certificate
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, imageUrl, order, active } = body;

    const certificate = await db.sampleCertificate.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(order !== undefined && { order }),
        ...(active !== undefined && { active }),
      },
    });

    return NextResponse.json(certificate);
  } catch (error) {
    console.error('Error updating sample certificate:', error);
    return NextResponse.json(
      { error: 'Failed to update sample certificate' },
      { status: 500 }
    );
  }
}

// DELETE - Delete sample certificate
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.sampleCertificate.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting sample certificate:', error);
    return NextResponse.json(
      { error: 'Failed to delete sample certificate' },
      { status: 500 }
    );
  }
}
