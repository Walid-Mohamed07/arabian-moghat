import { NextRequest, NextResponse } from 'next/server';
import { ContactCmsService } from '@/lib/db';

export async function GET() {
  const settings = ContactCmsService.getSettings();
  return NextResponse.json({
    status: 'ok',
    contactSettings: settings,
  });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = ContactCmsService.updateSettings(body);
    return NextResponse.json({
      status: 'updated',
      contactSettings: updated,
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid contact CMS payload' },
      { status: 400 }
    );
  }
}
