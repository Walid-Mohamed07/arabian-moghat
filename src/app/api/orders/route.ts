import { NextRequest, NextResponse } from 'next/server';
import { OrderService } from '@/lib/db';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    orders: OrderService.findAll(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const idempotencyKey =
      req.headers.get('Idempotency-Key') || body.idempotencyKey;

    if (!idempotencyKey) {
      return NextResponse.json(
        { error: 'Missing Idempotency-Key for atomic order creation' },
        { status: 400 }
      );
    }

    const result = OrderService.createAtomicOrder({
      ...body,
      idempotencyKey,
    });

    if (result.error === 'DUPLICATE_IDEMPOTENCY') {
      return NextResponse.json(
        {
          error: 'DUPLICATE_IDEMPOTENCY',
          message: 'Order already processed under this Idempotency-Key.',
          order: result.order,
        },
        { status: 409 }
      );
    }

    if (result.error === 'OUT_OF_STOCK_RACE') {
      return NextResponse.json(
        {
          error: 'OUT_OF_STOCK_RACE',
          message:
            'Concurrent stock race condition prevented: insufficient inventory.',
          productId: result.productId,
          availableStock: result.availableStock,
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        status: 'committed',
        order: result.order,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid order transaction payload' },
      { status: 400 }
    );
  }
}
