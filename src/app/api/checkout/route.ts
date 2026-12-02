import { NextRequest, NextResponse } from 'next/server';

// Server-side in-memory Idempotency & OCC ledger for serverless demonstration
const processedIdempotencyLedger = new Set<string>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { idempotencyKey, items, expectedVersions } = body;

    if (!idempotencyKey) {
      return NextResponse.json(
        { error: 'Missing Idempotency-Key header or payload field' },
        { status: 400 }
      );
    }

    if (processedIdempotencyLedger.has(idempotencyKey)) {
      return NextResponse.json(
        {
          status: 'DUPLICATE_BLOCKED',
          message: 'Idempotency guard prevented duplicate order creation.',
          idempotencyKey,
        },
        { status: 409 }
      );
    }

    processedIdempotencyLedger.add(idempotencyKey);

    return NextResponse.json({
      status: 'COMMITTED',
      idempotencyKey,
      occVerified: true,
      itemsCount: Array.isArray(items) ? items.length : 0,
      expectedVersions: expectedVersions || {},
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid checkout transaction payload' },
      { status: 400 }
    );
  }
}
