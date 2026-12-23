// Handler tests for api/page-signal.ts. Run: npm test
//
// Like log-ingest.test.ts, the handler reads its env at module load, so each
// configuration imports a fresh copy via a distinct query string.

import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

const realConsole = { log: console.log, warn: console.warn, error: console.error };
beforeEach(() => {
  console.log = console.warn = console.error = () => {};
});
afterEach(() => {
  Object.assign(console, realConsole);
});

const ENV = { LOG_INGEST_URL: 'https://stream.example/ingest', LOG_INGEST_IP_SALT: 'salt', PUBLIC_PAGE_SIGNAL: '1' };

async function load(env: Record<string, string>, tag: string) {
  for (const k of Object.keys(process.env)) if (k.startsWith('LOG_INGEST_') || k === 'PUBLIC_PAGE_SIGNAL') delete process.env[k];
  Object.assign(process.env, env);
  return import(`../api/page-signal.ts?${tag}`);
}

function mockFetch(status = 200) {
  const calls: { url: string; init: any }[] = [];
  globalThis.fetch = (async (url: string, init: any) => {
    calls.push({ url: String(url), init });
    return new Response('', { status });
  }) as any;
  return calls;
}

const page = (over: Record<string, unknown> = {}) => ({
  pv: '3f2a9c1e-77aa', path: '/storage/?q=secret#x', partial: false,
  first_input_ms: 820, moves: 143, clicks: 2, keys: 0, touches: 0, wheels: 12,
  strokes: 6, straightness_med: 0.91, step_cv_med: 0.74, interval_med_ms: 16.6,
  teleport_clicks: 0, scroll_jumps: 0, wheel_momentum: 0.5, visible_ms: 42000,
  webdriver: false, verdict: 'human_like', ...over,
});

function req(body: unknown, headers: Record<string, string> = { origin: 'https://help.keboola.com' }, method = 'POST') {
  const init: any = { method, headers: { 'content-type': 'text/plain;charset=UTF-8', 'x-real-ip': '203.0.113.7', 'user-agent': 'Mozilla/5.0 test', ...headers } };
  if (method !== 'GET') init.body = typeof body === 'string' ? body : JSON.stringify(body);
  return new Request('https://help.keboola.com/api/page-signal', init);
}

test('a beacon from the site is cleaned, hashed like log-ingest and forwarded', async () => {
  const mod = await load(ENV, 'ok');
  const ingest = await import('../api/log-ingest.ts?hash');
  const calls = mockFetch();
  const res = await mod.handle(req({ v: 1, pages: [page(), page({ pv: 'abcdef12', path: '/flows/', partial: true })] }));
  assert.equal(res.status, 204);
  assert.equal(calls.length, 1);
  const sent = JSON.parse(calls[0].init.body);
  assert.equal(sent.records.length, 2);
  const [r] = sent.records;
  assert.equal(r.kind, 'signal');
  assert.equal(r.path, '/storage/', 'query and hash stripped');
  assert.equal(r.user_agent, 'Mozilla/5.0 test');
  assert.equal(r.signal.verdict, 'human_like');
  assert.equal(r.signal.pv, '3f2a9c1e-77aa');
  assert.equal(r.signal.path, undefined, 'path lives on the record, not in signal');
  assert.ok(!JSON.stringify(sent).includes('203.0.113.7'), 'raw IP never leaves');
  const when = new Date(r.ts);
  assert.equal(r.ip_hash, ingest.hashIp('203.0.113.7', 'salt', when), 'joins with the request log');
  assert.equal(r.ip_hash, mod.hashIp('203.0.113.7', 'salt', when));
});

test('another origin (preview, other site) is dropped quietly', async () => {
  const mod = await load(ENV, 'origin');
  const calls = mockFetch();
  for (const headers of [{ origin: 'https://connection-docs-git-x.vercel.app' }, { referer: 'https://evil.example/' }, {} as Record<string, string>]) {
    const res = await mod.handle(req({ v: 1, pages: [page()] }, headers));
    assert.equal(res.status, 204);
  }
  assert.equal(calls.length, 0);
  const ok = await mod.handle(req({ v: 1, pages: [page()] }, { referer: 'https://help.keboola.com/storage/' }));
  assert.equal(ok.status, 204);
  assert.equal(calls.length, 1, 'Referer works without Origin');
});

test('bad payloads get 400 and nothing is sent', async () => {
  const mod = await load(ENV, 'bad');
  const calls = mockFetch();
  const bad = [
    'not json',
    { v: 2, pages: [page()] },
    { v: 1, pages: [] },
    { v: 1, pages: [page({ verdict: 'person' })] },
    { v: 1, pages: [page({ pv: 'x' })] },
    { v: 1, pages: [page({ path: 'storage' })] },
    { v: 1, pages: [page({ path: '/a b' })] },
    { v: 1, pages: [page({ path: '/\n<script>alert(1)</script>' })] },
    { v: 1, pages: [page({ path: '/x"y' })] },
    { v: 1, pages: [page({ moves: -1 })] },
    { v: 1, pages: [page({ moves: '5' })] },
    { v: 1, pages: [page({ straightness_med: 'high' })] },
    { v: 1, pages: [page({ visible_ms: undefined })] },
  ];
  for (const body of bad) assert.equal((await mod.handle(req(body))).status, 400, JSON.stringify(body));
  assert.equal(calls.length, 0);
});

test('values are clamped and missing optional numbers become null', async () => {
  const mod = await load(ENV, 'clamp');
  const clean = mod.sanitizePage(page({ moves: 1e9, straightness_med: 7, step_cv_med: undefined, extra: 'dropped' }));
  assert.equal(clean.moves, 100000);
  assert.equal(clean.straightness_med, 1);
  assert.equal(clean.step_cv_med, null);
  assert.equal(clean.extra, undefined);
  const many = mod.sanitize({ v: 1, pages: Array.from({ length: 50 }, (_, i) => page({ pv: `pageview${i}` })) });
  assert.equal(many.length, mod.MAX_PAGES);
});

test('too large: 413', async () => {
  const mod = await load(ENV, 'large');
  mockFetch();
  const res = await mod.handle(req('x'.repeat(mod.MAX_BODY + 1)));
  assert.equal(res.status, 413);
});

test('without URL or salt: 503; GET: 405; stream down: 502', async () => {
  const off = await load({ LOG_INGEST_URL: ENV.LOG_INGEST_URL, PUBLIC_PAGE_SIGNAL: '1' }, 'nosalt');
  assert.equal((await off.handle(req({ v: 1, pages: [page()] }))).status, 503);
  const mod = await load(ENV, 'misc');
  assert.equal((await mod.handle(req(null, undefined, 'GET'))).status, 405);
  mockFetch(500);
  assert.equal((await mod.handle(req({ v: 1, pages: [page()] }))).status, 502);
});

test('too many beacons from one IP: 429, others and the next window are fine', async () => {
  const mod = await load(ENV, 'limit');
  for (let i = 0; i < mod.IP_MAX_BEACONS; i++) assert.equal(mod.allowBeacon('203.0.113.7'), true);
  const calls = mockFetch();
  assert.equal((await mod.handle(req({ v: 1, pages: [page()] }))).status, 429);
  assert.equal(calls.length, 0);
  assert.equal((await mod.handle(req({ v: 1, pages: [page()] }, { origin: 'https://help.keboola.com', 'x-real-ip': '203.0.113.8' }))).status, 204);
  assert.equal(mod.allowBeacon('203.0.113.7', Date.now() + 11 * 60 * 1000), true);
});

test('switched off (no PUBLIC_PAGE_SIGNAL=1): beacons are dropped and nothing is sent', async () => {
  const { PUBLIC_PAGE_SIGNAL: _on, ...off } = ENV;
  for (const [env, tag] of [[off, 'off'], [{ ...off, PUBLIC_PAGE_SIGNAL: '0' }, 'off0']] as const) {
    const mod = await load(env, tag);
    const calls = mockFetch();
    const res = await mod.handle(req({ v: 1, pages: [page()] }));
    assert.equal(res.status, 204);
    assert.equal(calls.length, 0);
  }
});

test('a body announced as too large is refused before it is read', async () => {
  const mod = await load(ENV, 'length');
  const calls = mockFetch();
  const big = new Request('https://help.keboola.com/api/page-signal', {
    method: 'POST',
    headers: { origin: 'https://help.keboola.com', 'x-real-ip': '203.0.113.9', 'content-length': String(mod.MAX_BODY + 1) },
    body: 'x',
  });
  let read = false;
  big.text = async () => { read = true; return 'x'; };
  assert.equal((await mod.handle(big)).status, 413);
  assert.equal(read, false);
  assert.equal(calls.length, 0);
});

test('a beacon carries at most as many pages as the browser sends', async () => {
  const mod = await load(ENV, 'pages');
  assert.equal(mod.MAX_PAGES, 10);
});
