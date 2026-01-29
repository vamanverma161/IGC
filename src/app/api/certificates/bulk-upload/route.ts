import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';
import * as XLSX from 'xlsx';

async function verifyAuth(request: NextRequest) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded;
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyAuth(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
      'application/csv',
    ];

    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv)$/i)) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload an Excel (.xlsx, .xls) or CSV file.' },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    // Parse the file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const workbook = XLSX.read(buffer, { type: 'buffer' });

    // Get the first sheet
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    if (!data || data.length < 2) {
      return NextResponse.json({ error: 'File is empty or has no data rows' }, { status: 400 });
    }

    // Parse certificates
    const certificates: { certificateNumber: string; imageUrl: string }[] = [];
    const errors: { certificateNumber: string; error: string }[] = [];

    // Skip header row, start from index 1
    for (let i = 1; i < data.length; i++) {
      const row = data[i] as any[];

      // Get certificate number from column A (index 0)
      const certificateNumber = String(row[0] || '').trim();
      // Get image URL from column B (index 1)
      const imageUrl = row[1] ? String(row[1]).trim() : '';

      if (!certificateNumber) {
        continue; // Skip empty rows
      }

      // Validate certificate number format
      if (!/^\d{5}$/.test(certificateNumber)) {
        errors.push({ certificateNumber, error: 'Certificate number must be exactly 5 digits' });
        continue;
      }

      certificates.push({ certificateNumber, imageUrl });
    }

    if (certificates.length === 0) {
      return NextResponse.json({ error: 'No valid certificates found in file' }, { status: 400 });
    }

    // Bulk insert into database
    const results: any[] = [];

    for (const cert of certificates) {
      try {
        const existing = await db.certificate.findUnique({
          where: { certificateNumber: cert.certificateNumber },
        });

        if (existing) {
          errors.push({
            certificateNumber: cert.certificateNumber,
            error: 'Certificate already exists',
          });
          continue;
        }

        const created = await db.certificate.create({
          data: {
            certificateNumber: cert.certificateNumber,
            imageUrl: cert.imageUrl,
          },
        });
        results.push(created);
      } catch (error) {
        errors.push({
          certificateNumber: cert.certificateNumber,
          error: 'Failed to create certificate',
        });
      }
    }

    return NextResponse.json({
      message: 'Bulk upload completed',
      success: results.length,
      failed: errors.length,
      results,
      errors,
    });
  } catch (error) {
    console.error('Bulk upload error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
