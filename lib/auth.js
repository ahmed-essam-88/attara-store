import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'hmada12hoka@gmail.com').trim().toLowerCase();
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
export const DEMO_PASSWORD = 'attara-demo';
export const cookieName = 'attara_admin';

export const demoMode = () => !ADMIN_PASSWORD;

export const adminToken = () =>
  createHash('sha256').update(`${ADMIN_EMAIL}::${ADMIN_PASSWORD || DEMO_PASSWORD}::attara::v1`).digest('hex').slice(0, 40);

export function checkCredentials(email, password) {
  const e = String(email || '').trim().toLowerCase();
  const p = String(password || '');
  if (ADMIN_PASSWORD) return e === ADMIN_EMAIL && p === ADMIN_PASSWORD;
  return e === ADMIN_EMAIL && p === DEMO_PASSWORD;
}

export async function isAdmin() {
  const jar = await cookies();
  return jar.get(cookieName)?.value === adminToken();
}
