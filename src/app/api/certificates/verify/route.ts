import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const number = searchParams.get('number');

    if (!number || !/^\d{5}$/.test(number)) {
      return NextResponse.json(
        { error: 'Invalid certificate number' },
        { status: 400 }
      );
    }

    const certificate = await db.certificate.findUnique({
      where: { certificateNumber: number },
    });

    if (!certificate) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(certificate);
  } catch (error) {
    console.error('Verify certificate error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
