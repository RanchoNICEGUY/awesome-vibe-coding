import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plain, date, localized, manifest, page } from '../tools/kit.mjs';

const sample = { repo: 'owner/tool', revision: '2'.repeat(40), checked: '2025-01-02',
  description: { zh: '双语测试', en: 'Bilingual test' } };

test('refuses duplicate repositories even across case changes', () => {
  assert.throws(() => manifest({ version: 1, items: [sample, { ...sample, repo: 'Owner/TOOL' }] }));
});

test('accepts a public slug and validates the revision', () => {
  manifest({ version: 1, items: [sample] });
  for (const patch of [{ repo: '../..' }, { repo: 'owner/repo.git' }, { revision: 'main' }]) {
    assert.throws(() => manifest({ version: 1, items: [{ ...sample, ...patch }] }));
  }
});

test('rejects impossible dates, non-ISO dates and future checks', () => {
  for (const d of ['2025-02-29', '12/01', '9999-12-31']) assert.throws(() => date(d));
});

test('requires two nonempty plain-text translations', () => {
  assert.throws(() => localized({ zh: '中文' }));
  for (const t of ['', '  ', '<svg>', 'x\ny', 'a\u202eb', '|', 'https://example.invalid']) {
    assert.throws(() => plain(t));
  }
});

test('inline records cannot close a script element or interpolate replacement patterns', () => {
  const input = { name: '</script><svg>', amount: '$&' };
  const block = page(input).match(/<script id="records" type="application\/json">([\s\S]+?)<\/script>/)[1];
  assert(!block.includes('<'));
  assert.deepEqual(JSON.parse(block), input);
});
