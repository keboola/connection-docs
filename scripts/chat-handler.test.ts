// Handler tests for api/chat.ts. Run: npm test
// (Node 22.18+ strips the types itself; no build step, no new dependency.)
//
// The handler reads its env at module load, so each configuration imports a
// fresh copy of the module via a distinct query string.

import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';

const realConsole = { log: console.log, warn: console.warn, error: console.error };
const realFetch = globalThis.fetch;
beforeEach(() => {
  console.log = console.warn = console.error = () => {};
});
afterEach(() => {
  Object.assign(console, realConsole);
  globalThis.fetch = realFetch;
});

const LIVE = { AI_SERVICE_URL: 'https://ai.example.test', KBC_STORAGE_API_TOKEN: 'test-token' };

async function load(env: Record<string, string>, tag: string) {
  delete process.env.AI_SERVICE_URL;
  delete process.env.KBC_STORAGE_API_TOKEN;
  Object.assign(process.env, env);
  return import(`../api/chat.ts?${tag}`);
}

function req(method: string, body?: unknown, headers: Record<string, string> = {}) {
  return { method, body, headers: { 'x-forwarded-for': '203.0.113.7', ...headers } } as any;
}

/** A VercelResponse stand-in that records status, headers and SSE writes. */
function res() {
  const r: any = new EventEmitter();
  Object.assign(r, { statusCode: 0, headers: {}, body: '', headersSent: false, writableFinished: false });
  r.setHeader = (k: string, v: string) => (r.headers[k.toLowerCase()] = v);
  r.write = (chunk: string) => {
    r.headersSent = true;
    r.body += chunk;
    return true;
  };
  r.end = (b?: string) => {
    r.headersSent = true;
    r.body += b ?? '';
    r.writableFinished = true;
    r.emit('close');
  };
  return r;
}

/** The SSE events a response carried, parsed. */
function events(r: any): any[] {
  return String(r.body)
    .split('\n\n')
    .filter((l) => l.startsWith('data: '))
    .map((l) => JSON.parse(l.slice(6)));
}

function answer(text = 'Use a flow.', sourceUrls: string[] = []) {
  return new Response(JSON.stringify({ text, sourceUrls }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
}

// ─── CORS ────────────────────────────────────────────────────────────────

test('CORS: prod and local dev origins are echoed', async () => {
  const mod = await load({}, 'cors-ok');
  for (const origin of ['https://help.keboola.com', 'http://localhost:4321', 'http://127.0.0.1:4321']) {
    const r = res();
    await mod.default(req('OPTIONS', undefined, { origin }), r);
    assert.equal(r.statusCode, 204);
    assert.equal(r.headers['access-control-allow-origin'], origin, origin);
    assert.equal(r.headers['vary'], 'origin');
  }
});

test('CORS: vercel.app and look-alike origins get no allow header', async () => {
  const mod = await load({}, 'cors-deny');
  for (const origin of [
    'https://connection-docs-evil.vercel.app',
    'https://keboola-docs-beacon.vercel.app',
    'https://help.keboola.com.evil.test',
    'http://help.keboola.com',
    'https://localhost.evil.test',
    'null',
  ]) {
    const r = res();
    await mod.default(req('GET', undefined, { origin }), r);
    assert.equal(r.headers['access-control-allow-origin'], undefined, origin);
  }
});

test('CORS: a 400 or 405 for an allowed origin carries the header, so the drawer can read it', async () => {
  const mod = await load({}, 'cors-errors');
  const origin = 'http://localhost:4321';
  const long = res();
  await mod.default(req('POST', { message: 'x'.repeat(2001) }, { origin }), long);
  assert.equal(long.statusCode, 400);
  assert.equal(long.headers['access-control-allow-origin'], origin);
  const put = res();
  await mod.default(req('PUT', undefined, { origin }), put);
  assert.equal(put.statusCode, 405);
  assert.equal(put.headers['access-control-allow-origin'], origin);
});

// ─── Request validation ──────────────────────────────────────────────────

test('a missing, empty or non-string message is a 400, not a 500', async () => {
  const mod = await load({}, 'validate');
  for (const body of [{}, { message: '   ' }, { message: 42 }, { message: ['a'] }, { message: { x: 1 } }, null, 'null', '7']) {
    const r = res();
    await mod.default(req('POST', body), r);
    assert.equal(r.statusCode, 400, JSON.stringify(body));
    assert.equal(JSON.parse(r.body).error, 'message is required');
  }
});

test('a body that is not JSON is a 400', async () => {
  const mod = await load({}, 'badjson');
  const r = res();
  await mod.default(req('POST', '{not json'), r);
  assert.equal(r.statusCode, 400);
  assert.equal(JSON.parse(r.body).error, 'Invalid JSON body');
});

// ─── Rate limit ──────────────────────────────────────────────────────────

test('per-IP limit: the 21st question in 10 minutes gets 429, other IPs pass', async () => {
  const mod = await load({}, 'ratelimit');
  const now = Date.UTC(2026, 9, 27, 12);
  for (let i = 0; i < 20; i++) assert.equal(mod.allowQuestion('198.51.100.1', now + i), true, `question ${i + 1}`);
  assert.equal(mod.allowQuestion('198.51.100.1', now + 20), false);
  assert.equal(mod.allowQuestion('198.51.100.2', now + 20), true, 'another IP has its own window');
  assert.equal(mod.allowQuestion('198.51.100.1', now + 10 * 60 * 1000 + 1), true, 'the window slides');
});

test('per-IP limit: the handler answers 429 with JSON and never calls upstream', async () => {
  const mod = await load(LIVE, 'ratelimit-handler');
  let calls = 0;
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('[]');
    calls++;
    return answer();
  }) as any;
  for (let i = 0; i < 20; i++) mod.allowQuestion('203.0.113.7');
  const r = res();
  await mod.default(req('POST', { message: 'How do flows work?' }), r);
  assert.equal(r.statusCode, 429);
  assert.match(JSON.parse(r.body).error, /Too many questions/);
  assert.equal(calls, 0);
});

// ─── Upstream retries ────────────────────────────────────────────────────

test('a 5xx is retried with a waking-up event, then the answer streams', async () => {
  const mod = await load(LIVE, 'retry-5xx');
  let calls = 0;
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('[]'); // the link guard's list
    return ++calls === 1 ? new Response('', { status: 503 }) : answer('Hi.');
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'Hello' }), r);
  const ev = events(r);
  assert.equal(calls, 2);
  assert.ok(ev.some((e) => e.type === 'progress' && /waking up/.test(e.label)));
  assert.deepEqual(ev.find((e) => e.type === 'text-delta'), { type: 'text-delta', text: 'Hi.' });
  assert.equal(ev.at(-1).type, 'done');
});

test('a timeout ends the request without a retry it has no budget for', async () => {
  const mod = await load(LIVE, 'retry-timeout');
  let calls = 0;
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('[]');
    calls++;
    throw new DOMException('The operation was aborted due to timeout', 'TimeoutError');
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'Hello' }), r);
  const ev = events(r);
  assert.equal(calls, 1);
  assert.ok(!ev.some((e) => e.type === 'progress' && /retrying/.test(e.label)), 'no dead retry');
  assert.ok(ev.some((e) => e.type === 'error'));
  assert.equal(ev.at(-1).type, 'done');
});

test('a 4xx from upstream is not retried', async () => {
  const mod = await load(LIVE, 'retry-4xx');
  let calls = 0;
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('[]');
    calls++;
    return new Response('', { status: 401 });
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'Hello' }), r);
  assert.equal(calls, 1);
  assert.ok(events(r).some((e) => e.type === 'error'));
});

// ─── Client disconnect ───────────────────────────────────────────────────

test('a client disconnect aborts the upstream call and stops retries', async () => {
  const mod = await load(LIVE, 'disconnect');
  let calls = 0;
  let upstreamSignal: AbortSignal | undefined;
  const r = res();
  globalThis.fetch = ((_url: string, init: any) => {
    if (String(_url).endsWith('/valid-paths.json')) return Promise.resolve(new Response('[]'));
    calls++;
    upstreamSignal = init.signal;
    // The reader closes the drawer while the AI Service is still thinking.
    setTimeout(() => r.emit('close'), 5);
    return new Promise((_, reject) =>
      init.signal.addEventListener('abort', () => reject(init.signal.reason)),
    );
  }) as any;
  const started = Date.now();
  await mod.default(req('POST', { message: 'Hello' }), r);
  assert.equal(calls, 1, 'no retry after the client left');
  assert.equal(upstreamSignal?.aborted, true);
  assert.ok(Date.now() - started < 1000, 'did not wait for the 15s budget');
  const ev = events(r);
  assert.ok(!ev.some((e) => e.type === 'error' || e.type === 'text-delta'));
});

// ─── Length cap ──────────────────────────────────────────────────────────

test('a message over the cap is a 400 whose error the widget can show', async () => {
  const mod = await load(LIVE, 'toolong');
  let calls = 0;
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('[]');
    calls++;
    return answer();
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'x'.repeat(mod.MAX_MESSAGE_CHARS + 1) }), r);
  assert.equal(r.statusCode, 400);
  assert.match(JSON.parse(r.body).error, /too long \(max 2000 characters\)/);
  assert.equal(calls, 0);
});

test('the widget textarea maxlength matches MAX_MESSAGE_CHARS', async () => {
  const { readFile } = await import('node:fs/promises');
  const mod = await load({}, 'maxlength');
  const astro = await readFile(new URL('../src/components/AskKaiDrawer.astro', import.meta.url), 'utf-8');
  const m = astro.match(/id="ak-input"[\s\S]*?maxlength="(\d+)"[\s\S]*?<\/textarea>/);
  assert.ok(m, 'textarea #ak-input has a maxlength');
  assert.equal(Number(m[1]), mod.MAX_MESSAGE_CHARS);
});

test('source chips: repo files that are not pages are dropped, the CLI reference is mapped', async () => {
  const { normalizeSourceUrl } = await load(LIVE, 'normalize-sources');
  // Pages indexed by repo path become their published URL.
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/src/content/docs/storage/index.md'), 'https://help.keboola.com/storage/');
  // A file path that differs from the slug is kept; the build redirects it.
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/src/content/docs/components/extractors/database/ms-sql/index.md'), 'https://help.keboola.com/components/extractors/database/ms-sql/');
  // The generated kbagent reference, including the name the index mangles.
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/_data/cli/command-#reference.md'), 'https://help.keboola.com/cli/commands/');
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/_data/cli/command-reference.md'), 'https://help.keboola.com/cli/commands/');
  // Maintainer notes are not pages.
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/notes/getting-started/DECISIONS.md'), null);
  assert.equal(normalizeSourceUrl('https://help.keboola.com/connection-docs/notes/page-maps/kai-and-ai.md'), null);
  // Published URLs and other hosts pass through.
  assert.equal(normalizeSourceUrl('https://help.keboola.com/kai/pricing/'), 'https://help.keboola.com/kai/pricing/');
  assert.equal(normalizeSourceUrl('https://components.keboola.com/components/keboola.ex-db-mssql'), 'https://components.keboola.com/components/keboola.ex-db-mssql');
});

test('link guard: a docs link that does not exist becomes its nearest existing parent', async () => {
  const { fixAnswerLinks, fixDocsUrl, resolveDocsPath } = await load(LIVE, 'link-guard');
  const paths = new Set(['/', '/components/', '/components/extractors/', '/components/extractors/database/',
    '/components/extractors/database/mysql/', '/components/extractors/database/ms-sql/', '/storage/']);
  assert.equal(resolveDocsPath('/components/extractors/database/mysql/cdc/', paths), '/components/extractors/database/mysql/');
  assert.equal(resolveDocsPath('/storage', paths), '/storage/');
  assert.equal(resolveDocsPath('/nope/deeper/', paths), null);
  // A valid page keeps its anchor; a replaced one drops it.
  assert.equal(fixDocsUrl('https://help.keboola.com/storage/#buckets', paths), 'https://help.keboola.com/storage/#buckets');
  assert.equal(fixDocsUrl('https://help.keboola.com/components/extractors/database/mysql/cdc/#setup', paths), 'https://help.keboola.com/components/extractors/database/mysql/');
  // A malformed %-escape does not throw; the raw path is resolved like any other.
  assert.equal(fixDocsUrl('https://help.keboola.com/storage/%E0%A4%A/', paths), 'https://help.keboola.com/storage/');
  assert.equal(fixAnswerLinks('See [x](/storage/100%/).', paths), 'See [x](/storage/).');
  // Files, other hosts and the root pass through.
  assert.equal(fixDocsUrl('https://help.keboola.com/llms.txt', paths), 'https://help.keboola.com/llms.txt');
  assert.equal(fixDocsUrl('https://components.keboola.com/components/x', paths), 'https://components.keboola.com/components/x');

  const text = [
    'See [MySQL CDC](https://help.keboola.com/components/extractors/database/mysql/cdc/).',
    'Also https://help.keboola.com/components/extractors/database/postgresql/cdc/, and [Storage](/storage/).',
    'Gone: [old page](/nope/deeper/). API: `POST /v2/storage/branch/{id}/buckets`.',
  ].join('\n');
  assert.equal(fixAnswerLinks(text, paths), [
    'See [MySQL CDC](https://help.keboola.com/components/extractors/database/mysql/).',
    'Also https://help.keboola.com/components/extractors/database/, and [Storage](/storage/).',
    'Gone: old page. API: `POST /v2/storage/branch/{id}/buckets`.',
  ].join('\n'));
});

test('link guard: the answer text and chips are fixed before they are sent', async () => {
  const mod = await load(LIVE, 'link-guard-e2e');
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) {
      return Response.json(['/', '/kai/', '/storage/', ...Array.from({ length: 60 }, (_, i) => `/p${i}/`)]);
    }
    return Response.json({ text: 'Read [Kai](https://help.keboola.com/kai/setup/).', sourceUrls: ['https://help.keboola.com/storage/x/', 'https://help.keboola.com/zzz/'] });
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'Kai?' }, { 'x-forwarded-for': '203.0.113.99' }), r);
  const ev = events(r);
  assert.deepEqual(ev.find((e) => e.type === 'text-delta'), { type: 'text-delta', text: 'Read [Kai](https://help.keboola.com/kai/).' });
  assert.deepEqual(ev.find((e) => e.type === 'sources').items.map((i: any) => i.url), ['https://help.keboola.com/storage/']);
});

test('link guard: edge cases from review', async () => {
  const { fixAnswerLinks, fixDocsUrl, resolveDocsPath } = await load(LIVE, 'link-guard-edges');
  const paths = new Set(['/a/', '/storage/', '/storage/buckets/']);
  // Empty segments and protocol-relative links terminate.
  assert.equal(resolveDocsPath('/a//b/', paths), '/a/');
  assert.equal(resolveDocsPath('//', paths), null);
  assert.equal(fixAnswerLinks('[x](/a//b/)', paths), '[x](/a/)');
  assert.equal(fixAnswerLinks('[x](//evil.com/s/)', paths), '[x](//evil.com/s/)');
  // Code is left alone, prose around it is fixed.
  const fenced = '```\ncurl https://help.keboola.com/storage/nope/x\n[a](/zzz/q/)\n```';
  assert.equal(fixAnswerLinks(fenced, paths), fenced);
  assert.equal(fixAnswerLinks('Run `curl https://help.keboola.com/zzz/y/` then see /x [S](/storage/nope/).', paths),
    'Run `curl https://help.keboola.com/zzz/y/` then see /x [S](/storage/).');
  // A docs URL alone in backticks reads as a link, so it is fixed.
  assert.equal(fixAnswerLinks('Docs: `https://help.keboola.com/storage/nope/`', paths), 'Docs: `https://help.keboola.com/storage/`');
  // [url](url) with no page left does not collapse into a bare URL scanned twice.
  assert.equal(fixAnswerLinks('[https://help.keboola.com/zzz/](https://help.keboola.com/zzz/)', paths), 'https://help.keboola.com/');
  // A URL in plain parentheses, and a link whose label holds code, are fixed too.
  assert.equal(fixAnswerLinks('Docs (https://help.keboola.com/storage/nope/).', paths), 'Docs (https://help.keboola.com/storage/).');
  assert.equal(fixAnswerLinks('[`cmd`](https://help.keboola.com/storage/nope/)', paths), '[`cmd`](https://help.keboola.com/storage/)');
  assert.equal(fixAnswerLinks('[the `cmd` page](/storage/nope/)', paths), '[the `cmd` page](/storage/)');
  assert.equal(fixAnswerLinks("[x](/storage/nope/ 'T')", paths), "[x](/storage/ 'T')");
  assert.equal(fixAnswerLinks('Run `cmd` (/storage/nope/) as is.', paths), 'Run `cmd` (/storage/nope/) as is.');
  // A repo path in the text is repaired like in the source chips; a repo file that is no page loses its link.
  assert.equal(fixAnswerLinks('[x](https://help.keboola.com/connection-docs/src/content/docs/storage/index.md)', paths), '[x](https://help.keboola.com/storage/)');
  assert.equal(fixAnswerLinks('[x](/src/content/docs/storage/buckets/)', paths), '[x](/storage/buckets/)');
  assert.equal(fixAnswerLinks('[x](https://help.keboola.com/connection-docs/notes/a.md)', paths), 'x');
  // A title survives; query and anchor survive on a valid page, encoded or not.
  assert.equal(fixAnswerLinks('[x](/storage/nope/ "Storage")', paths), '[x](/storage/ "Storage")');
  assert.equal(fixDocsUrl('/storage/buckets/?a=1#top', paths), '/storage/buckets/?a=1#top');
  assert.equal(fixDocsUrl('/%73torage/buckets/#top', paths), '/storage/buckets/#top');
});

test('link guard: when the path list fails to load, the answer is sent unchanged', async () => {
  const mod = await load(LIVE, 'link-guard-down');
  globalThis.fetch = (async (url: string) => {
    if (String(url).endsWith('/valid-paths.json')) return new Response('nope', { status: 500 });
    return Response.json({ text: 'Read [Kai](https://help.keboola.com/kai/setup/).', sourceUrls: [] });
  }) as any;
  const r = res();
  await mod.default(req('POST', { message: 'Kai?' }, { 'x-forwarded-for': '203.0.113.98' }), r);
  assert.deepEqual(events(r).find((e) => e.type === 'text-delta'), { type: 'text-delta', text: 'Read [Kai](https://help.keboola.com/kai/setup/).' });
});

test('link guard: links to the retired developers.keboola.com go to the same page on help', async () => {
  const { fixAnswerLinks, fixDocsUrl } = await load(LIVE, 'link-guard-dev');
  const paths = new Set(['/extend/', '/extend/component/', '/integrate/storage/api/import-export/']);
  assert.equal(fixDocsUrl('https://developers.keboola.com/integrate/storage/api/import-export/#manually-uploading-a-file', paths),
    'https://help.keboola.com/integrate/storage/api/import-export/#manually-uploading-a-file');
  assert.equal(fixDocsUrl('https://developers.keboola.com/extend/component/php/', paths), 'https://help.keboola.com/extend/component/');
  assert.equal(fixDocsUrl('https://developers.keboola.com/', paths), 'https://help.keboola.com/');
  assert.equal(
    fixAnswerLinks('See [Extend](https://developers.keboola.com/extend/), https://developers.keboola.com/nope/x/ and `https://developers.keboola.com/extend/`.', paths),
    'See [Extend](https://help.keboola.com/extend/), https://help.keboola.com/ and `https://help.keboola.com/extend/`.',
  );
});
