// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — SERVER AUTH, PASSKEY & SESSION SIGNING
// ============================================================================

import crypto from 'node:crypto';

export const SESSION_COOKIE_NAME = 'am_session';

export interface SessionPayload {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'vip' | 'customer';
  iat: number;
}

export function getJwtSecret(): string {
  return (
    process.env.JWT_SECRET || 'arabian-moghat-dev-testing-secret-key-2026'
  );
}

export function getAdminPasskey(): string {
  return (
    process.env.ADMIN_PASSKEY || 'ARABIAN-MOGHAT-ROYAL-ADMIN-2026'
  );
}

export function hashPassword(plain: string): string {
  return crypto
    .createHmac('sha256', 'arabian-moghat-pwd-salt')
    .update(plain)
    .digest('hex');
}

export function signSessionToken(payload: Omit<SessionPayload, 'iat'>): string {
  const fullPayload: SessionPayload = {
    ...payload,
    iat: Date.now(),
  };
  const dataB64 = Buffer.from(JSON.stringify(fullPayload), 'utf-8').toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(dataB64)
    .digest('base64url');
  return `${dataB64}.${signature}`;
}

export function verifySessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [dataB64, signature] = token.split('.');
  if (!dataB64 || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', getJwtSecret())
    .update(dataB64)
    .digest('base64url');

  if (signature !== expectedSig) return null;

  try {
    const json = Buffer.from(dataB64, 'base64url').toString('utf-8');
    return JSON.parse(json) as SessionPayload;
  } catch {
    return null;
  }
}
