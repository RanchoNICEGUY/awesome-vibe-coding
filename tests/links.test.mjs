import { test } from 'node:test';
import assert from 'node:assert/strict';
import { audit, collectLinks } from '../tools/links.mjs';

const repo = 'example/sample';
const root = 'https://github.com/' + repo;
const revision = 'f'.repeat(40);
const manifest = { items: [{repo}] };
const html = (status = 200, extra = {}) => new Response(null, {
  status, headers: {'content-type': 'text/html; charset=utf-8', ...extra},
});
async function simulate(responses, data = manifest, options = {}) {
  const calls = [];
  const sleeps = [];
  const rows = await audit(data, {
    ...options,
    sleep: async ms => { sleeps.push(ms); },
    request: async (url, init) => {
      calls.push({url, ...init});
      const answer = responses.shift();
      if (answer instanceof Error) throw answer;
      return answer;
    },
  });
  return {rows, calls, sleeps};
}

test('deduplicates links, including shared evidence at the pinned revision', () => {
  const item = {repo, revision, readme: 'README.md', licensePath: 'legal/LICENSE-APACHE'};
  const data = {items: [item, item]};
  assert.deepEqual(collectLinks(data), [root]);
  assert.deepEqual(collectLinks(data, {evidence: true}), [
    root, root + '/blob/' + revision + '/README.md', root + '/blob/' + revision + '/legal/LICENSE-APACHE',
  ]);
  assert.equal(collectLinks({items: [{...item, licensePath: null}]}, {evidence: true}).length, 2);
});

test('rejects unsafe slug, path and revision shapes before any request', async () => {
  let sent = false;
  const request = () => { sent = true; };
  for (const bad of [
    {repo: 'a/..'}, {repo: 'a/b.git'}, {repo: 'a/%2f'}, {repo: 'a/b#c'}, {repo: 'a@localhost/x'},
    {repo: ['a/b']}, {repo: '-a/b'}, {readme: '/etc'}, {readme: 'a/../b'},
    {revision: 'main'}, {revision: 'F'.repeat(40)}, {licensePath: 'a?b'}, {licensePath: 'a\\b'},
  ]) {
    const item = {repo, revision, readme: 'README.md'};
    await assert.rejects(audit({items: [item, {...item, ...bad}]}, {evidence:true, request}), /Invalid link/);
  }
  assert.equal(sent, false);
  assert.throws(() => collectLinks({items: []}), /Empty/);
});

test('only checks approved GitHub sources without credentials', async () => {
  assert.throws(() => collectLinks({ items: [{repo, action: {url: 'https://example.org'}}] }));
  const {calls, rows} = await simulate([html()]);
  assert.equal(rows[0].kind, 'ok');
  assert.equal(calls[0].credentials, 'omit');
  assert.equal(calls[0].redirect, 'manual');
  assert.equal('authorization' in calls[0].headers, false);
  assert.ok(calls[0].signal instanceof AbortSignal);
});

test('uses GET before declaring a HEAD-only 404 missing', async () => {
  const {calls, rows} = await simulate([html(404), html()]);
  assert.deepEqual(calls.map(c => c.method), ['HEAD', 'GET']);
  assert.equal(rows[0].kind, 'ok');
  assert.equal((await simulate([html(404), html(410)])).rows[0].kind, 'missing');
});

test('accepts only one logged 301 or 302 adding a trailing slash', async () => {
  for (const location of [root + '/', '/example/sample/']) {
    const {calls, rows} = await simulate([html(301, {location}), html()]);
    assert.deepEqual(calls.map(c => c.url), [root, root + '/']);
    assert.deepEqual(rows, [{url:root, kind:'ok', status:200, slash:true}]);
  }
  const twice = await simulate([html(302, {location:root + '/'}), html(302, {location:root + '//'})]);
  assert.equal(twice.rows[0].kind, 'redirect');
  assert.equal(twice.calls.length, 2);
});

test('never requests a redirected host, path rewrite or login', async () => {
  for (const location of ['//invalid.example/', 'https://github.com/login', '/example/other', root + '/?x', '/a/../example/sample/']) {
    const {calls, rows} = await simulate([html(302, {location})]);
    assert.equal(rows[0].kind, 'redirect');
    assert.equal(calls.length, 1);
  }
});

test('backs off on 5xx, rate limits and timeouts', async () => {
  const timedOut = new DOMException('timeout', 'TimeoutError');
  const {rows, sleeps} = await simulate([timedOut, html(503), html()]);
  assert.equal(rows[0].kind, 'ok');
  assert.deepEqual(sleeps, [1000, 2000]);
  const retry = await simulate([html(429, {'retry-after':'3'}), html()]);
  assert.equal(retry.rows[0].kind, 'ok');
  assert.deepEqual(retry.sleeps, [3000]);
});

test('distinguishes exhausted quota from missing pages and defers remaining origin', async () => {
  const data = {items: [{repo}, {repo:'example/next'}]};
  const {calls, rows} = await simulate([html(403, {'x-ratelimit-remaining':'0', 'retry-after':'120'})], data);
  assert.equal(calls.length, 1);
  assert.deepEqual(rows.map(r => r.kind), ['rate-limit', 'deferred']);
  const exhausted = await simulate([html(429), html(429), html(429)]);
  assert.equal(exhausted.rows[0].kind, 'rate-limit');
  assert.equal(exhausted.calls.length, 3);
});

test('rejects ambiguous 403, empty success and non-HTML responses', async () => {
  for (const [response, result] of [
    [html(403), 'unconfirmed'], [html(204), 'unconfirmed'],
    [html(200, {'content-type':'application/json'}), 'unexpected-content'],
  ]) assert.equal((await simulate([response])).rows[0].kind, result);
});

test('limits retry count and never exposes raw exceptions in reports', async () => {
  const {calls, rows} = await simulate(Array(3).fill(new Error('sensitive transport details')));
  assert.equal(calls.length, 3);
  assert.deepEqual(rows, [{url:root, kind:'network', status:0, slash:false}]);
});
