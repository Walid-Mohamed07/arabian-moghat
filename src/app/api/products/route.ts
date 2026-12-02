import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') || undefined;
  const query = searchParams.get('q') || undefined;

  const products = ProductService.findAll(category, query);
  return NextResponse.json({
    status: 'ok',
    count: products.length,
    products,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = ProductService.create(body, body.actorEmail);
    return NextResponse.json({ status: 'created', product: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid product payload' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, updates, expectedVersion, actorEmail } = body;

    if (!id) {
      return NextResponse.json({ error: 'Product id is required' }, { status: 400 });
    }

    const result = ProductService.updateWithOCC(
      id,
      updates || {},
      expectedVersion,
      actorEmail
    );

    if (result.error === 'NOT_FOUND') {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (result.error === 'OCC_VERSION_CONFLICT') {
      return NextResponse.json(
        {
          error: 'OCC_VERSION_CONFLICT',
          message:
            'Optimistic Concurrency Control rejected stale update. Reload latest version.',
          currentVersion: result.currentVersion,
          expectedVersion: result.expectedVersion,
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      status: 'updated',
      product: result.product,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid update payload' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  }
  const removed = ProductService.remove(id);
  return NextResponse.json({ status: removed ? 'deleted' : 'not_found' });
}
