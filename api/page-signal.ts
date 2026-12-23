/**
 * /api/page-signal — receives the page-signal beacon (src/components/PageSignal.astro)
 * and forwards it to the same Keboola Data Stream as the request log
 * (api/log-ingest.ts), as records of kind `signal`.
 *
 * Why: the request log tells most agents apart by what they fetch, but not a
 * browser driven by a script. The beacon carries a per-page summary of how the
 * page was used (see src/lib/page-signals.ts) and a verdict: automation,
 * no_input, low_input, bot_like or human_like. Pages that never send one did not run
 * JavaScript, or closed before it could send.
 *
 * Joining: a signal record has the same `ip_hash` (HMAC of the client IP under
 * the month's key, the same function and salt as log-ingest) and the page
 * `path`, so in Keboola it is matched to the page request of the same visitor
 * and path a few seconds to minutes earlier. `signal.pv` is a random id per
 * page view: the beacon may send a page twice (a partial summary after 15 s,
 * the final one when the tab is hidden), so keep the last record per pv.
 *
 * Cost: one invocation per beacon, about two per visit, and only from browsers
 * that run JavaScript.
 *
 * What is kept: only what sanitize() lets through, numbers clamped, nothing
 * free-form but the path (query stripped) and the user agent (capped). Requests
 * from another origin (previews, other sites) are dropped without an error, so
 * test traffic never reaches the stream. The Origin header stops browsers, not
 * curl, so there is a per-IP limit too; it lives in one function instance and is
 * a backstop, and a Vercel Firewall rule on /api/page-signal is what would hold
 * across instances.
 *
 * Env: PUBLIC_PAGE_SIGNAL=1 switches the beacon on, here and in the page
 * (src/components/Head.astro). Without it the script is not shipped and this
 * endpoint drops everything with 204, so the code can be deployed before the
 * consent decision and the Firewall rule are in place. LOG_INGEST_URL and
 * LOG_INGEST_IP_SALT (required, shared with log-ingest), LOG_INGEST_TOKEN
 * (optional). Without the required ones: 503.
 *
 * Request:  POST, JSON text `{ v: 1, pages: [{ pv, path, partial, ...signals }] }`
 * Response: 204 stored or dropped; 400 not a valid payload; 405 another
 *           method; 413 too large; 429 too many from one IP; 502 the stream
 *           refused it.
 */

import { createHmac, randomUUID } from 'node:crypto';

export const config = { runtime: 'nodejs' };

const ENABLED = (process.env.PUBLIC_PAGE_SIGNAL || '').trim() === '1';
const INGEST_URL = (process.env.LOG_INGEST_URL || '').trim();
const INGEST_TOKEN = (process.env.LOG_INGEST_TOKEN || '').trim();
const IP_SALT = (process.env.LOG_INGEST_IP_SALT || '').trim();

const SITE_HOST = 'help.keboola.com';
const UPSTREAM_TIMEOUT_MS = 3000;
export const MAX_BODY = 8192;
/** The browser sends at most 10 pages per beacon (PAGES_PER_BEACON). */
export const MAX_PAGES = 10;
const MAX_UA = 512;
const MAX_PATH = 512;
/** location.pathname is percent-encoded, so a real path has none of these. */
const PATH_OK = /^\/[^\s<>"'`\\\u0000-\u001f\u007f]*$/;

const VERDICTS = new Set(['automation', 'no_input', 'low_input', 'bot_like', 'human_like']);

/** The same HMAC as api/log-ingest.ts hashIp, so the two join. Kept in sync by a test. */
export function hashIp(ip: string, salt: string, when: Date): string {
  if (!ip || !salt) return '';
  const month = when.toISOString().slice(0, 7);
  return createHmac('sha256', `${salt}|${month}`).update(ip).digest('hex').slice(0, 16);
}

export interface CleanSignal {
  pv: string;
  path: string;
  partial: boolean;
  first_input_ms: number | null;
  moves: number;
  clicks: number;
  keys: number;
  touches: number;
  wheels: number;
  strokes: number;
  straightness_med: number | null;
  step_cv_med: number | null;
  interval_med_ms: number | null;
  teleport_clicks: number;
  scroll_jumps: number;
  wheel_momentum: number | null;
  visible_ms: number;
  webdriver: boolean;
  verdict: string;
}

const HOUR = 3_600_000;
const COUNTS = ['moves', 'clicks', 'keys', 'touches', 'wheels', 'strokes', 'teleport_clicks', 'scroll_jumps'] as const;
/** Nullable numbers and their caps. */
const RATIOS = {
  first_input_ms: 24 * HOUR,
  straightness_med: 1,
  step_cv_med: 100,
  interval_med_ms: 10_000,
  wheel_momentum: 1,
} as const;

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;

/** One page's summary with every field checked and clamped, or null if it isn't one. */
export function sanitizePage(p: any): CleanSignal | null {
  if (!p || typeof p !== 'object') return null;
  if (typeof p.pv !== 'string' || !/^[a-z0-9-]{8,40}$/i.test(p.pv)) return null;
  if (typeof p.path !== 'string') return null;
  const path = p.path.split(/[?#]/)[0].slice(0, MAX_PATH);
  if (!PATH_OK.test(path)) return null;
  if (typeof p.verdict !== 'string' || !VERDICTS.has(p.verdict)) return null;
  if (!isNum(p.visible_ms)) return null;

  const out: any = {
    pv: p.pv.toLowerCase(),
    path,
    partial: p.partial === true,
    visible_ms: Math.min(Math.round(p.visible_ms), 24 * HOUR),
    webdriver: p.webdriver === true,
    verdict: p.verdict,
  };
  for (const k of COUNTS) {
    if (!isNum(p[k])) return null;
    out[k] = Math.min(Math.round(p[k]), 100_000);
  }
  for (const [k, cap] of Object.entries(RATIOS)) {
    const v = p[k];
    if (v === null || v === undefined) out[k] = null;
    else if (isNum(v)) out[k] = Math.min(Number(v.toFixed(3)), cap);
    else return null;
  }
  return out as CleanSignal;
}

/** The pages of a beacon body, or null when the body isn't a beacon. */
export function sanitize(body: unknown): CleanSignal[] | null {
  const b = body as any;
  if (!b || b.v !== 1 || !Array.isArray(b.pages) || b.pages.length === 0) return null;
  const pages = b.pages.slice(0, MAX_PAGES).map(sanitizePage);
  if (pages.some((p: CleanSignal | null) => p === null)) return null;
  return pages as CleanSignal[];
}

function hostOf(url: string | null): string {
  if (!url) return '';
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
}

/** sendBeacon sends Origin on a POST; Referer is the fallback for old browsers. */
export function fromSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin) return hostOf(origin) === SITE_HOST;
  return hostOf(request.headers.get('referer')) === SITE_HOST;
}

function clientIp(request: Request): string {
  return (request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || '').trim();
}

/** Beacons per IP and window: a reader sends a few per visit, an office shares one IP. */
const IP_WINDOW_MS = 10 * 60 * 1000;
export const IP_MAX_BEACONS = 300;
const ipHits = new Map<string, { since: number; n: number }>();

export function allowBeacon(ip: string, now = Date.now()): boolean {
  // Keep the map from growing without bound on a long-lived instance.
  if (ipHits.size > 10_000) {
    for (const [k, v] of ipHits) if (now - v.since >= IP_WINDOW_MS) ipHits.delete(k);
  }
  const hit = ipHits.get(ip);
  if (!hit || now - hit.since >= IP_WINDOW_MS) {
    ipHits.set(ip, { since: now, n: 1 });
    return true;
  }
  hit.n += 1;
  return hit.n <= IP_MAX_BEACONS;
}

export async function handle(request: Request): Promise<Response> {
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
  if (!ENABLED) return new Response(null, { status: 204 });
  if (!INGEST_URL || !IP_SALT) return Response.json({ error: 'Page signals are not configured' }, { status: 503 });
  if (!fromSite(request)) return new Response(null, { status: 204 });
  const ip = clientIp(request);
  if (!allowBeacon(ip)) return Response.json({ error: 'Too many requests' }, { status: 429 });

  if (Number(request.headers.get('content-length')) > MAX_BODY) return Response.json({ error: 'Too large' }, { status: 413 });
  const text = await request.text();
  if (text.length > MAX_BODY) return Response.json({ error: 'Too large' }, { status: 413 });
  let pages: CleanSignal[] | null = null;
  try {
    pages = sanitize(JSON.parse(text));
  } catch {
    pages = null;
  }
  if (!pages) return Response.json({ error: 'Invalid page signal' }, { status: 400 });

  const now = new Date();
  const ua = (request.headers.get('user-agent') || '').slice(0, MAX_UA);
  const ipHash = hashIp(ip, IP_SALT, now);
  const records = pages.map(({ path, ...signal }) => ({
    id: randomUUID(),
    ts: now.toISOString(),
    kind: 'signal',
    path,
    method: 'POST',
    status: null,
    cache: '',
    region: '',
    user_agent: ua,
    referrer_host: '',
    ip_hash: ipHash,
    signal,
  }));

  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (INGEST_TOKEN) headers.authorization = `Bearer ${INGEST_TOKEN}`;
  try {
    const res = await fetch(INGEST_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({ received_at: now.toISOString(), records }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err: any) {
    console.error('[page-signal] sink error:', err?.message ?? String(err));
    return Response.json({ error: 'Ingest failed' }, { status: 502 });
  }
  return new Response(null, { status: 204 });
}

export default { fetch: handle };
