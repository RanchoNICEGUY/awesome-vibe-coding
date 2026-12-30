import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const root = new URL('../', import.meta.url);

export function read(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

export function output(name, text) {
  const result = text.trimEnd() + '\n';
  if (process.argv.includes('--check')) {
    if (result !== read(name)) throw Error(`Stale ${name}. Run node tools/build.mjs`);
  } else {
    writeFileSync(new URL(name, root), result);
  }
}

export function page(data) {
  // Keep the single source of truth in JSON while supporting file:// without fetch.
  const json = JSON.stringify(data).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e');
  const shell = read('web/page.html');
  assert.equal(shell.split('@@DATA@@').length, 2);
  return shell.replace('@@DATA@@', () => json);
}

export function plain(text, length = 240) {
  assert.equal(typeof text, 'string');
  assert(text.trim() === text && text.length > 0 && text.length <= length, 'Check text length and spaces');
  assert(!/[\p{Cc}\p{Cf}<>\[\]|\x60]|https?:\/\/|www\./iu.test(text), 'Use plain text only');
}

export function localized(obj) {
  assert.deepEqual(Object.keys(obj).sort(), ['en', 'zh']);
  plain(obj.zh);
  plain(obj.en);
}

export function date(value) {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(value).toISOString().slice(0, 10), value);
  assert(value <= new Date().toISOString().slice(0, 10), 'A check cannot be in the future');
}

export function manifest(data) {
  assert.equal(data.version, 1);
  assert(Array.isArray(data.items) && data.items.length > 0);
  const seen = new Set();
  for (const item of data.items) {
    assert.match(item.repo, /^[\w-]+\/[A-Za-z0-9_.-]+$/);
    const id = item.repo.toLowerCase();
    assert(!id.endsWith('.git') && !['.', '..'].includes(id.split('/')[1]));
    assert(!seen.has(id), `Duplicate repo ${id}`);
    seen.add(id);
    assert.match(item.revision, /^[0-9a-f]{40}$/);
    date(item.checked);
    localized(item.description);
  }
}

export function md(text) {
  return text.replace(/([\\*_~])/g, '\\$1');
}
