import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - List all sample certificates
export async function GET(request: NextRequest) {
  try {
    console.log('DB keys:', Object.keys(db).filter(k => k.includes('sample')));
    
    const searchParams = request.nextUrl.searchParams;
    const active = searchParams.get('active');

    const where = active === 'true' ? { active: true } : {};

    const certificates = await db.sampleCertificate.findMany({
      where,
      orderBy: {
        order: 'asc',
      },
    });

    return NextResponse.json(certificates);
  } catch (error) {
    console.error('Error fetching sample certificates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sample certificates' },
      { status: 500 }
    );
  }
}

// POST - Create new sample certificate
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, imageUrl, order, active } = body;

    if (!title || !imageUrl) {
      return NextResponse.json(
        { error: 'Title and imageUrl are required' },
        { status: 400 }
      );
    }

    const maxOrder = await db.sampleCertificate.findFirst({
      orderBy: { order: 'desc' },
      select: { order: true },
    });

    const certificate = await db.sampleCertificate.create({
      data: {
        title,
        description: description || '',
        imageUrl,
        order: order ?? (maxOrder ? maxOrder.order + 1 : 0),
        active: active ?? true,
      },
    });

    return NextResponse.json(certificate, { status: 201 });
  } catch (error) {
    console.error('Error creating sample certificate:', error);
    return NextResponse.json(
      { error: 'Failed to create sample certificate' },
      { status: 500 }
    );
  }
}
