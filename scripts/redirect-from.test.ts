// Tests for src/integrations/redirect-from.mjs: a page whose file path differs
// from its slug gets a redirect from the file path, because Kai's index knows
// pages by file path. Run: npm test

import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { filePathUrl } from '../src/integrations/redirect-from.mjs';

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
