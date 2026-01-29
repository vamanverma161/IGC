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

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const [certificates, total] = await Promise.all([
      db.certificate.findMany({
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.certificate.count(),
    ]);

    return NextResponse.json({
      certificates,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get certificates error:', error);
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
    const { certificateNumber, imageUrl } = body;

    if (!certificateNumber || !imageUrl) {
      return NextResponse.json(
        { error: 'Certificate number and image are required' },
        { status: 400 }
      );
    }

    if (!/^\d{5}$/.test(certificateNumber)) {
      return NextResponse.json(
        { error: 'Certificate number must be exactly 5 digits' },
        { status: 400 }
      );
    }

    const existingCertificate = await db.certificate.findUnique({
      where: { certificateNumber },
    });

    if (existingCertificate) {
      return NextResponse.json(
        { error: 'Certificate with this number already exists' },
        { status: 400 }
      );
    }

    const certificate = await db.certificate.create({
      data: {
        certificateNumber,
        imageUrl,
      },
    });

    return NextResponse.json(
      { message: 'Certificate created successfully', certificate },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create certificate error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
