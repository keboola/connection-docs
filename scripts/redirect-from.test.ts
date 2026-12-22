// Tests for src/integrations/redirect-from.mjs: what a browser and a markdown
// client find at a path listed in `redirect_from`, and at a page's file path when
// it differs from the slug (Kai's index knows pages by file path). middleware.ts
// sends the markdown client to twinPath(), so that is the file looked up here.
// Run: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { filePathUrl, writeRedirects } from '../src/integrations/redirect-from.mjs';
import { twinPath } from '../src/lib/markdown-negotiation.mjs';

const logger = { info() {}, warn() {} };

/** Lay out a content dir and a built site, write the redirects, and hand over a reader of the site. */
function build(t, { content, site }) {
  const root = mkdtempSync(join(tmpdir(), 'redirect-from-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const contentDir = join(root, 'content');
  const outDir = join(root, 'dist');
  for (const [dir, files] of [[contentDir, content], [outDir, site]]) {
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, name)), { recursive: true });
      writeFileSync(join(dir, name), text);
    }
  }
  writeRedirects({ contentDir, outDir, logger });
  const read = (path) => (existsSync(join(outDir, path)) ? readFileSync(join(outDir, path), 'utf-8') : null);
  return { html: (path) => read(`${path}index.html`), markdown: (path) => read(twinPath(path)) };
}

const FLOWS = {
  content: { 'flows/index.mdx': "---\ntitle: Flows\nslug: 'flows'\nredirect_from:\n  - /flows/conditional-flows/\n  - /orchestrator\n---\nText\n" },
  site: { 'flows/index.html': '<h1>Flows</h1>', 'flows/index.md': '# Flows\n\nText\n' },
};

test('a redirected path gives a markdown client the target page, not a pointer to follow', (t) => {
  const site = build(t, FLOWS);
  assert.equal(site.markdown('/flows/conditional-flows/'), '# Flows\n\nText\n');
  assert.equal(site.markdown('/flows/conditional-flows'), '# Flows\n\nText\n');
  assert.equal(site.markdown('/orchestrator/'), '# Flows\n\nText\n');
});

test('a redirected path still gives a browser the redirect page', (t) => {
  const site = build(t, FLOWS);
  assert.match(site.html('/flows/conditional-flows/'), /http-equiv="refresh" content="0;url=\/flows\/"/);
});

test('a normal page keeps its own HTML and markdown', (t) => {
  const site = build(t, FLOWS);
  assert.equal(site.html('/flows/'), '<h1>Flows</h1>');
  assert.equal(site.markdown('/flows/'), '# Flows\n\nText\n');
});

test('an unknown path has neither HTML nor markdown, so it stays a 404', (t) => {
  const site = build(t, FLOWS);
  assert.equal(site.html('/flows/no-such-page/'), null);
  assert.equal(site.markdown('/flows/no-such-page/'), null);
});

test('a page that exists at the old path is left alone', (t) => {
  const site = build(t, {
    content: FLOWS.content,
    site: { ...FLOWS.site, 'orchestrator/index.html': '<h1>Own</h1>', 'orchestrator/index.md': '# Own\n' },
  });
  assert.equal(site.html('/orchestrator/'), '<h1>Own</h1>');
  assert.equal(site.markdown('/orchestrator/'), '# Own\n');
});

test('a target with no markdown twin fails the build instead of leaving a 404', (t) => {
  assert.throws(
    () => build(t, { content: FLOWS.content, site: { 'flows/index.html': '<h1>Flows</h1>' } }),
    /no markdown twin.*\/flows\//s,
  );
});

test('a file path that differs from the slug redirects both clients to the page', (t) => {
  const site = build(t, {
    content: { 'database/ms-sql/index.md': "---\ntitle: MS SQL\nslug: 'database/microsoft-sql'\n---\nText\n" },
    site: { 'database/microsoft-sql/index.html': '<h1>MS SQL</h1>', 'database/microsoft-sql/index.md': '# MS SQL\n' },
  });
  assert.match(site.html('/database/ms-sql/'), /content="0;url=\/database\/microsoft-sql\/"/);
  assert.equal(site.markdown('/database/ms-sql/'), '# MS SQL\n');
});

const root = join('/repo', 'src', 'content', 'docs');

test('index files map to their folder', () => {
  assert.equal(filePathUrl(root, join(root, 'components/extractors/database/ms-sql/index.md')), '/components/extractors/database/ms-sql/');
  assert.equal(filePathUrl(root, join(root, 'storage/index.mdx')), '/storage/');
});

test('other files keep their name without the extension', () => {
  assert.equal(filePathUrl(root, join(root, 'management/pay-as-you-go.md')), '/management/pay-as-you-go/');
  assert.equal(filePathUrl(root, join(root, 'transformations/dbt/cli/cli.md')), '/transformations/dbt/cli/cli/');
});

test('the root index maps to the site root', () => {
  assert.equal(filePathUrl(root, join(root, 'index.md')), '/');
});
