import { cp, mkdir, writeFile } from 'node:fs/promises';

const source = new URL('../dist/', import.meta.url);
const output = new URL('../build/', import.meta.url);
const url = (process.env.SUPABASE_URL || '').trim();
const publishableKey = (process.env.SUPABASE_PUBLISHABLE_KEY || '').trim();

if (Boolean(url) !== Boolean(publishableKey)) {
  throw new Error('Set both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY, or leave both empty for guest-only mode.');
}
if (url && !/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url)) {
  throw new Error('SUPABASE_URL must be the hosted project URL, such as https://your-project-ref.supabase.co.');
}
if (publishableKey && !/^sb_publishable_[a-zA-Z0-9_-]+$/.test(publishableKey)) {
  throw new Error('Use a Supabase publishable key beginning with sb_publishable_.');
}

const origin = url ? new URL(url).origin : '';
await mkdir(output, { recursive:true });
await cp(source, output, { recursive:true });
await writeFile(new URL('account-config.js', output),
  "'use strict';\nconst accountConfig = Object.freeze(" + JSON.stringify({url:origin,publishableKey}) + ");\n");

const connect = origin ? "connect-src 'self' " + origin : "connect-src 'self'";
const csp = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", connect, "object-src 'none'", "base-uri 'self'",
  "frame-ancestors 'none'", "form-action 'self'"
].join('; ');
await writeFile(new URL('_headers', output), [
  '/*',
  '  Content-Security-Policy: ' + csp,
  '  Referrer-Policy: no-referrer',
  '  X-Content-Type-Options: nosniff',
  '/account-config.js',
  '  Cache-Control: no-store'
].join('\n') + '\n');
console.log(origin ? 'Built Vindelton with Supabase accounts enabled.' : 'Built Vindelton in guest-only mode.');
