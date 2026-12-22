/**
 * /api/chat — proxies the Ask Kai widget to the Keboola AI Service.
 *
 * Calls the AI Service `POST /docs/question` endpoint directly (one request),
 * streams its answer to the browser, then emits a `sources` event with the
 * docs URLs so the drawer can render them as chips.
 *
 * This replaces the previous Keboola docs MCP integration: the MCP required a
 * 3-step initialize/notify/tools-call handshake against a data app that cold-
 * starts and turns off — a plain API call is faster, cheaper, and more reliable.
 *
 * Required env (set in the Vercel project):
 *   AI_SERVICE_URL          base URL of the Keboola AI Service
 *   KBC_STORAGE_API_TOKEN   Storage API token (sent as X-StorageApi-Token)
 *
 * Request:  POST { message: string, sessionId?: string }
 * Response: text/event-stream
 *   data: {"type":"session","sessionId":"..."}
 *   data: {"type":"progress","label":"…"}
 *   data: {"type":"text-delta","text":"…"}
 *   data: {"type":"sources","items":[{ "url":"…", "label":"…" }]}
 *   data: {"type":"done"}
 *
 * Cold-start of the AI Service is handled with retries within a 30s budget —
 * the function emits "waking up…" progress events between attempts.
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = { runtime: 'nodejs' };

interface ChatRequest {
  message: string;
  sessionId?: string;
}

// AI Service: POST {AI_SERVICE_URL}/docs/question  (auth: X-StorageApi-Token)
const AI_SERVICE_URL = (process.env.AI_SERVICE_URL || '').replace(/\/$/, '');
const KBC_TOKEN = process.env.KBC_STORAGE_API_TOKEN || '';

// ─── HTTP / SSE plumbing ─────────────────────────────────────────────────

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  // Vercel has already parsed a JSON body, including `null` or a bare number;
  // the caller decides what is a valid request.
  if (req.body !== undefined && typeof req.body !== 'string') return req.body;
  if (typeof req.body === 'string' && req.body) return JSON.parse(req.body);
  const chunks: Buffer[] = [];
  for await (const chunk of req as any) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : { message: '' };
}

// Longest question the widget will forward upstream — the proxy runs on a
// shared Storage token, so don't let arbitrary payload sizes burn AI quota.
// Keep in sync with the textarea's maxlength in src/components/AskKaiDrawer.astro
// (scripts/chat-handler.test.ts checks it).
export const MAX_MESSAGE_CHARS = 2_000;

/**
 * Origins allowed to call this proxy from a browser: the same allowlist as
 * api/feedback.ts.
 *
 * Production and preview builds call `/api/chat` same-origin (AskKaiDrawer's
 * apiBase is empty), and same-origin requests need no CORS header at all. The
 * only cross-origin caller is `astro dev` on localhost, which points apiBase at
 * a deployed function. No *.vercel.app pattern belongs here: anyone can deploy
 * a page there, and it would get to script this shared-token proxy.
 */
const ALLOWED_ORIGIN = /^https:\/\/help\.keboola\.com$|^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/;

function corsOrigin(req: VercelRequest): string | null {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  return origin && ALLOWED_ORIGIN.test(origin) ? origin : null;
}

function setCors(req: VercelRequest, res: VercelResponse) {
  const origin = corsOrigin(req);
  if (!origin) return;
  res.setHeader('access-control-allow-origin', origin);
  res.setHeader('vary', 'origin');
  res.setHeader('access-control-allow-headers', 'content-type');
  res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
}

/**
 * Per-IP question limit. CORS is a browser control and stops nothing from curl,
 * and every question spends AI quota on the shared Storage token.
 *
 * The counters live in one function instance, so they are a backstop, not the
 * limit: a Vercel Firewall rule on /api/chat is what holds across instances.
 * What this guarantees is that one warm instance can't be looped for free.
 * Same pattern as api/feedback.ts (clientIp / allowIssue).
 */
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX_QUESTIONS = 20;
const ipHits = new Map<string, number[]>();

function clientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const first = (Array.isArray(fwd) ? fwd[0] : fwd || '').split(',')[0].trim();
  return first || 'unknown';
}

export function allowQuestion(ip: string, now = Date.now()): boolean {
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);
  if (recent.length >= IP_MAX_QUESTIONS) {
    ipHits.set(ip, recent);
    return false;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  // Keep the map from growing without bound on a long-lived instance.
  if (ipHits.size > 10_000) {
    for (const [k, v] of ipHits) if (!v.some((t) => now - t < IP_WINDOW_MS)) ipHits.delete(k);
  }
  return true;
}

function writeSse(res: VercelResponse, data: unknown) {
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}

function setupSse(req: VercelRequest, res: VercelResponse) {
  res.statusCode = 200;
  res.setHeader('content-type', 'text/event-stream; charset=utf-8');
  res.setHeader('cache-control', 'no-cache, no-transform');
  res.setHeader('connection', 'keep-alive');
  res.setHeader('x-accel-buffering', 'no');
  setCors(req, res);
}

// ─── AI Service client ───────────────────────────────────────────────────

interface DocsAnswer {
  text: string;
  source_urls: string[];
}

/** Call POST {AI_SERVICE_URL}/docs/question and normalize the response. */
async function askDocsQuestion(
  query: string,
  signal?: AbortSignal,
): Promise<DocsAnswer> {
  const res = await fetch(`${AI_SERVICE_URL}/docs/question`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json',
      'X-StorageApi-Token': KBC_TOKEN,
    },
    body: JSON.stringify({ query }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`AI Service /docs/question failed: HTTP ${res.status}`);
  }

  // DocsResponse: { text: string, sourceUrls: string[] }.
  // (An earlier build expected { response, metadata.sources }; the live AI
  //  Service returns { text, sourceUrls } — read those, but tolerate the old
  //  shape too so a future revert on either side doesn't silently blank Kai.)
  const data = (await res.json()) as {
    text?: string;
    sourceUrls?: string[];
    response?: string;
    metadata?: { sources?: string[] };
  };

  const sources = data.sourceUrls ?? data.metadata?.sources;
  return {
    text: data.text ?? data.response ?? '',
    source_urls: Array.isArray(sources) ? sources : [],
  };
}

// ─── Source URL normalization ────────────────────────────────────────────

/**
 * The AI Service indexes docs by their GitHub repo file paths, so it returns
 * source URLs like
 *   https://help.keboola.com/connection-docs/src/content/docs/storage
 * instead of the published page URL
 *   https://help.keboola.com/storage/
 * which 404s. Strip the repo-path prefix and normalize to the published form.
 *
 * The index also holds repo files that are not pages (notes/, _data/, the
 * README), served as https://help.keboola.com/connection-docs/<file>, which
 * 404 too. The generated CLI reference maps to the page that renders it; the
 * rest return null and are dropped from the source chips.
 *
 * A file path that differs from the page slug (ms-sql/ for microsoft-sql/)
 * is left as is: the build redirects it (src/integrations/redirect-from.mjs).
 *
 * Idempotent: URLs that don't carry the prefix (or live on another host such as
 * developers.keboola.com / components.keboola.com) are returned unchanged, so
 * this becomes a no-op once the upstream index is fixed.
 */
export function normalizeSourceUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname !== 'help.keboola.com') return url;

    // The generated kbagent reference (the index has also mangled its name
    // into `command-#reference.md`, so match the folder) renders at /cli/commands/.
    if (/^\/(?:connection-docs\/)?_data\/cli\//.test(u.pathname)) {
      return 'https://help.keboola.com/cli/commands/';
    }
    // Any other repo file outside src/content/docs is not a page.
    if (/^\/connection-docs(?:\/|$)(?!src\/content\/docs(?:\/|$))/.test(u.pathname)) return null;
    if (/^\/(?:notes|_data)\//.test(u.pathname)) return null;

    // Match an optional leading `/connection-docs` then `/src/content/docs`.
    const prefix = /^\/(?:connection-docs\/)?src\/content\/docs(?:\/|$)/;
    if (!prefix.test(u.pathname)) return url;

    let path = u.pathname.replace(prefix, '');
    // Defensive: drop a trailing `/index` and any markdown extension.
    path = path.replace(/\.mdx?$/i, '').replace(/(^|\/)index$/i, '');
    // Exactly one leading + trailing slash.
    path = path.replace(/^\/+|\/+$/g, '');
    path = path ? `/${path}/` : '/';

    return `https://help.keboola.com${path}`;
  } catch {
    return url;
  }
}

// ─── Link guard ──────────────────────────────────────────────────────────

/**
 * Kai sometimes writes a docs link that does not exist (`…/mysql/cdc/`), or
 * cites one. The build publishes every page and redirect path in
 * /valid-paths.json; a link whose path is not on that list is replaced with
 * its nearest existing parent page (`…/mysql/`), or loses its link when no
 * parent below the site root exists. Code spans and fenced blocks are left
 * alone. Without the list (fetch failed), links pass through unchanged.
 *
 * The list always comes from production, so on a preview deployment a page
 * that is new in that PR is rewritten to its parent.
 */
const DOCS_ORIGIN = 'https://help.keboola.com';
const PATHS_TTL_MS = 10 * 60 * 1000;
const PATHS_RETRY_MS = 60 * 1000;
let pathsCache: { at: number; paths: Set<string> | null } | null = null;
let pathsInFlight: Promise<Set<string> | null> | null = null;

/** The cached list, or one shared fetch of it. Never rejects; a failure is remembered for a minute. */
function loadValidPaths(): Promise<Set<string> | null> {
  if (pathsCache && Date.now() - pathsCache.at < (pathsCache.paths ? PATHS_TTL_MS : PATHS_RETRY_MS)) {
    return Promise.resolve(pathsCache.paths);
  }
  pathsInFlight ??= (async () => {
    let paths: Set<string> | null = null;
    try {
      const r = await fetch(`${DOCS_ORIGIN}/valid-paths.json`, { signal: AbortSignal.timeout(2000) });
      const list = r.ok ? await r.json() : null;
      if (Array.isArray(list) && list.length >= 50) paths = new Set(list.filter((p) => typeof p === 'string'));
    } catch {
      // Timeout, network error or not JSON: keep the last good list.
    }
    // A failed refresh keeps serving the last good list for another minute.
    pathsCache = { at: Date.now(), paths: paths ?? pathsCache?.paths ?? null };
    if (!paths && pathsCache.paths) pathsCache.at = Date.now() - PATHS_TTL_MS + PATHS_RETRY_MS;
    return pathsCache.paths;
  })().finally(() => {
    pathsInFlight = null;
  });
  return pathsInFlight;
}

/** The path itself when it exists, else its nearest existing parent below the root, else null. */
export function resolveDocsPath(path: string, paths: Set<string>): string | null {
  let p = `/${path}/`.replace(/\/{2,}/g, '/');
  while (p !== '/') {
    if (paths.has(p)) return p;
    const parent = p.replace(/[^/]+\/$/, '');
    if (parent === p) return null; // cannot shorten: never loop
    p = parent;
  }
  return null;
}

/** Fix one help.keboola.com URL (absolute or root-relative); null when nothing below the root fits. */
export function fixDocsUrl(url: string, paths: Set<string>): string | null {
  if (url.startsWith('//')) return url; // protocol-relative: another host
  const relative = url.startsWith('/');
  let u: URL;
  try {
    u = new URL(relative ? `${DOCS_ORIGIN}${url}` : url);
  } catch {
    return url;
  }
  // developers.keboola.com is the retired developer site; its pages now live
  // on help.keboola.com, almost always under the same path.
  const dev = u.hostname === 'developers.keboola.com';
  if (!dev && u.hostname !== 'help.keboola.com') return url;
  if (!dev) {
    // A repo path (…/src/content/docs/storage/index.md) is repaired as in the source chips.
    const page = normalizeSourceUrl(u.href);
    if (page === null) return null;
    if (page !== u.href) u = new URL(page);
  }
  if (/\.[a-z0-9]+$/i.test(u.pathname)) return url; // a file (llms.txt, .md twin)
  if (u.pathname === '/') return dev ? `${DOCS_ORIGIN}/` : url;
  let path = u.pathname;
  try {
    path = decodeURI(path);
  } catch {
    // A malformed %-escape in a model-written link: check the raw path instead of throwing mid-answer.
  }
  const fixed = resolveDocsPath(path, paths);
  if (!fixed) return null;
  // Keep the query and #anchor only when the page itself was right.
  const exact = fixed === `/${path}/`.replace(/\/{2,}/g, '/');
  const out = exact ? `${fixed}${u.search}${u.hash}` : fixed;
  return relative ? out : `${DOCS_ORIGIN}${out}`;
}

const DOCS_HOST = String.raw`(?:help|developers)\.keboola\.com`;

// A markdown link to a docs page (optional "title"), or a bare docs URL. One
// pass, so a link replaced by its label is not scanned again as a bare URL.
const DOCS_LINK = new RegExp(
  String.raw`\[([^\]]*)\]\(((?:https?:\/\/${DOCS_HOST})?\/(?!\/)[^)\s]*)(\s+(?:"[^"]*"|'[^']*'))?\)|(?<![\w/])https?:\/\/${DOCS_HOST}\/[^\s)\]"'<>\x60*]*`,
  'g',
);

function fixProse(text: string, paths: Set<string>): string {
  return text.replace(DOCS_LINK, (all, label?: string, url?: string, title = '') => {
    if (url !== undefined) {
      const fixed = fixDocsUrl(url, paths);
      if (fixed === url) return all;
      if (fixed !== null) return `[${label}](${fixed}${title})`;
      // No page fits: keep the words. A label that is itself a docs URL would be a broken link again.
      return new RegExp(String.raw`^https?:\/\/${DOCS_HOST}\/`).test(label ?? '') ? `${DOCS_ORIGIN}/` : label ?? '';
    }
    const trail = all.match(/[.,;:!?]+$/)?.[0] ?? '';
    const bare = trail ? all.slice(0, -trail.length) : all;
    return (fixDocsUrl(bare, paths) ?? `${DOCS_ORIGIN}/`) + trail;
  });
}

/** Fix the URL of a link whose label ended in a code span: the text after it starts `…](url)`. */
function fixLinkTail(text: string, paths: Set<string>): string {
  return text.replace(/^([^\[\]\n]*\]\()(\/(?!\/)[^)\s]*)/, (_all, head: string, url: string) =>
    head + (fixDocsUrl(url, paths) ?? '/'),
  );
}

/** Rewrite every docs link in an answer, outside code spans and fenced code blocks. */
export function fixAnswerLinks(text: string, paths: Set<string>): string {
  // Odd parts are code: ``` fences (to the end if unclosed) and `inline` spans.
  // Kai often writes a docs URL alone in backticks; that span is a link to the
  // reader, so it is fixed. Any other code is left as it is.
  // A link whose label holds code ([`kbagent`](/cli/)) is split at the code span,
  // so its URL is fixed first, on its own.
  return text
    .split(/(```[\s\S]*?(?:```|$)|`[^`\n]*`)/)
    .map((part, i, parts) => (i % 2 === 0 && i > 0 && !parts[i - 1].startsWith('```') ? fixLinkTail(part, paths) : part))
    .map((part, i) => {
      if (i % 2 === 0) return fixProse(part, paths);
      const url = part.match(new RegExp(String.raw`^\x60(https?:\/\/${DOCS_HOST}\/\S*)\x60$`))?.[1];
      return url ? `\`${fixDocsUrl(url, paths) ?? `${DOCS_ORIGIN}/`}\`` : part;
    })
    .join('');
}

// ─── Source label helpers ────────────────────────────────────────────────

/**
 * Turn the last path segment of a docs URL into a Title Case label.
 * Examples:
 *   https://help.keboola.com/storage/           → "Storage"
 *   https://help.keboola.com/flows/conditional/ → "Conditional"
 *   https://components.keboola.com/components/keboola.flow → "Keboola.flow"
 *   https://help.keboola.com/                   → "Help"
 */
function labelForUrl(url: string): string {
  try {
    const u = new URL(url);
    const segments = u.pathname.split('/').filter(Boolean);
    const slug = segments[segments.length - 1] || u.hostname.split('.')[0];
    return slug
      .replace(/[-_]+/g, ' ')
      .split(' ')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  } catch {
    return url;
  }
}

// ─── Docs-question handler ───────────────────────────────────────────────

async function handleDocsQuestion(
  req: VercelRequest,
  message: string,
  res: VercelResponse,
) {
  setupSse(req, res);
  writeSse(res, { type: 'session', sessionId: `ai-${Date.now()}` });
  writeSse(res, {
    type: 'progress',
    label: `Searching docs for "${message.slice(0, 60)}"…`,
  });

  // Fetched while the AI Service works, so the link guard adds no wait.
  const pathsPromise = loadValidPaths();
  const startedAt = Date.now();
  // Real answers take 3–15 s; at 15 s about one question in eight timed out
  // (440-question run, 2026-12-17). vercel.json gives the function 60 s.
  const budgetMs = 30_000;
  const maxAttempts = 4;

  let answer: DocsAnswer | null = null;

  // The reader closed the drawer, sent a new question, or left the page: stop
  // spending the shared token on an answer nobody will read.
  const clientGone = new AbortController();
  res.on('close', () => {
    if (!res.writableFinished) clientGone.abort();
  });

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (clientGone.signal.aborted) break;
    const remainingBudget = budgetMs - (Date.now() - startedAt);
    if (remainingBudget <= 0) break;
    try {
      // Abort the in-flight fetch when the remaining budget runs out — without
      // this, one hung upstream connection blows straight past the budget.
      answer = await askDocsQuestion(
        message,
        AbortSignal.any([clientGone.signal, AbortSignal.timeout(remainingBudget)]),
      );
      break;
    } catch (e: any) {
      const msg = String(e?.message || e?.name || '');
      // The per-attempt timeout is the whole remaining budget, so a timeout
      // or abort means there is no time left to retry in: stop instead of
      // announcing a retry that can't happen.
      if (e?.name === 'TimeoutError' || e?.name === 'AbortError') break;
      // Retry only on transient cold-start / upstream errors.
      const isTransient =
        /HTTP 5\d\d/.test(msg) || /fetch failed|ECONN|ETIMEDOUT/i.test(msg);
      if (!isTransient || attempt >= maxAttempts) break;
      writeSse(res, {
        type: 'progress',
        label: 'Docs service is waking up, retrying…',
      });
      const remaining = budgetMs - (Date.now() - startedAt);
      if (remaining <= 0) break;
      await new Promise((r) =>
        setTimeout(r, Math.min(2000, Math.max(500, remaining / 4))),
      );
    }
  }

  if (clientGone.signal.aborted) {
    res.end();
    return;
  }

  if (!answer) {
    writeSse(res, {
      type: 'error',
      message:
        'The docs service didn’t respond in time. Try again in a few seconds — it may just be waking up.',
    });
    writeSse(res, { type: 'done' });
    res.end();
    return;
  }

  writeSse(res, { type: 'progress', label: 'Writing answer…' });
  const paths = await pathsPromise;
  // The guard must never cost the reader the answer: on any error, send it unchanged.
  const guard = (fn: () => string | null, fallback: string | null) => {
    try {
      return paths ? fn() : fallback;
    } catch (e) {
      console.warn('[chat] link guard failed', e);
      return fallback;
    }
  };
  const raw = answer.text.trim();
  writeSse(res, { type: 'text-delta', text: guard(() => fixAnswerLinks(raw, paths!), raw) });

  const urls: string[] = [];
  for (const source of answer.source_urls) {
    let url = normalizeSourceUrl(source);
    if (url) url = guard(() => fixDocsUrl(url!, paths!), url);
    if (url && !urls.includes(url)) urls.push(url);
    if (urls.length === 6) break;
  }
  if (urls.length) writeSse(res, { type: 'sources', items: urls.map((url) => ({ url, label: labelForUrl(url) })) });

  writeSse(res, { type: 'done' });
  res.end();
}

// ─── Stub handler (used when the AI Service env isn't configured) ────────

async function handleStub(
  req: VercelRequest,
  message: string,
  res: VercelResponse,
) {
  setupSse(req, res);
  writeSse(res, { type: 'session', sessionId: 'stub' });
  const reply =
    `Ask Kai is wiring up. Once the AI Service env (AI_SERVICE_URL + ` +
    `KBC_STORAGE_API_TOKEN) is configured, this widget will run your question ` +
    `— "${message.slice(0, 80)}" — against the live documentation. Until then, ` +
    `please use the search at the top of the sidebar.`;
  for (const chunk of reply.match(/.{1,18}/g) ?? []) {
    writeSse(res, { type: 'text-delta', text: chunk });
    await new Promise((r) => setTimeout(r, 25));
  }
  writeSse(res, { type: 'done' });
  res.end();
}

// ─── Entry point ────────────────────────────────────────────────────────

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Every answer carries the CORS header, errors included: the dev drawer on localhost calls a
  // deployed function cross-origin and could not read a 400's text without it.
  setCors(req, res);
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('access-control-max-age', '86400');
    res.end();
    return;
  }
  // Lightweight config probe: lets the static frontend decide whether to show
  // the Ask Kai entry points (it can't see server env vars otherwise).
  if (req.method === 'GET') {
    res.statusCode = 200;
    res.setHeader('content-type', 'application/json');
    res.setHeader('cache-control', 'no-store');
    res.end(JSON.stringify({ enabled: Boolean(AI_SERVICE_URL && KBC_TOKEN) }));
    return;
  }
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid JSON body' }));
    return;
  }

  // A JSON body of `null`, a number, or a non-string `message` is a bad
  // request, not a crash: these lines run outside the try/catch below.
  const raw = body && typeof body === 'object' ? (body as ChatRequest).message : undefined;
  const message = typeof raw === 'string' ? raw.trim() : '';
  if (!message) {
    res.statusCode = 400;
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ error: 'message is required' }));
    return;
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    res.statusCode = 400;
    res.setHeader('content-type', 'application/json');
    res.end(
      JSON.stringify({
        error: `message is too long (max ${MAX_MESSAGE_CHARS} characters)`,
      }),
    );
    return;
  }

  if (!allowQuestion(clientIp(req))) {
    console.warn('[chat] per-IP rate limit hit');
    res.statusCode = 429;
    res.setHeader('content-type', 'application/json');
    res.setHeader('retry-after', String(IP_WINDOW_MS / 1000));
    res.end(
      JSON.stringify({
        error: 'Too many questions in a short time. Wait a few minutes and try again.',
      }),
    );
    return;
  }

  try {
    if (AI_SERVICE_URL && KBC_TOKEN) {
      await handleDocsQuestion(req, message, res);
    } else {
      await handleStub(req, message, res);
    }
  } catch (err: any) {
    // Log the real error server-side; never echo internals to the client.
    console.error('chat handler failed:', err);
    const generic = 'Something went wrong answering your question. Please try again.';
    if (res.headersSent) {
      writeSse(res, { type: 'error', message: generic });
      writeSse(res, { type: 'done' });
      res.end();
    } else {
      res.statusCode = 500;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ error: generic }));
    }
  }
}
