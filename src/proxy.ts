// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — NEXT.JS 16 SERVER PROXY GUARD (src/proxy.ts)
// Silently redirects any unauthorized visitor or non-admin user away from
// /admin/* directly to the homepage (/) without ever showing a Forbidden page.
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/auth';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = verifySessionToken(token);

    if (!session || (session.role !== 'admin' && session.role !== 'manager')) {
      // Silent redirect to homepage — never reveal that /admin exists
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
