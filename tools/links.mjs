// Public page checks for Node.js 22+. No GitHub API, credentials or dependencies.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

function validRepo(value) {
  if (typeof value !== 'string' || !/^[a-z\d-]{1,39}\/[a-z\d_.-]{1,100}$/i.test(value)) return false;
  const [owner, name] = value.split('/');
  return !/^-|--|-$/.test(owner) && !/^\.\.?$|\.git$/i.test(name);
}

function validPath(value) {
  return typeof value === 'string' && value.length <= 300 && value.split('/').every(
    part => /^[a-z\d_.-]+$/i.test(part) && !['.', '..'].includes(part)
  );
}

// Validate the catalog before the first request. Only pinned files on GitHub are allowed.
export function collectLinks(manifest, { evidence = false } = {}) {
  if (!Array.isArray(manifest?.items) || !manifest.items.length) throw Error('Empty catalog');
  const links = new Set();
  for (const [i, item] of manifest.items.entries()) {
    const reject = () => { throw Error('Invalid link data at item ' + (i + 1)); };
    if (!validRepo(item?.repo)) reject();
    const { repo, action, revision, readme, licensePath } = item;
    const root = 'https://github.com/' + repo;
    links.add(root);
    if (action != null) reject();
    if (evidence) {
      if (typeof revision !== 'string' || !/^[0-9a-f]{40}$/.test(revision) || !validPath(readme)) reject();
      for (const path of [readme, licensePath]) {
        if (path == null) continue;
        if (!validPath(path)) reject();
        links.add(root + '/blob/' + revision + '/' + path);
      }
    }
  }
  return [...links];
}

function retryDelay(value, attempt) {
  const backoff = 1000 * 2 ** attempt;
  if (!value) return backoff;
  const ms = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  return Number.isNaN(ms) ? backoff : Math.max(backoff, ms);
}

async function probe(url, request, sleep) {
  let current = url;
  // Some application routes handle only GET. Cancel the body after receiving headers.
  let method = 'HEAD';
  let attempt = 0;
  const result = (kind, status) => ({ url, kind, status, slash: url !== current });
  for (;;) {
    let status = 0;
    let kind;
    let retry;
    try {
      const response = await request(current, {
        method, redirect: 'manual', credentials: 'omit', signal: AbortSignal.timeout(12000),
        headers: { 'user-agent': 'CatalogLinks/1.0 (public link check)', accept: 'text/html' },
      });
      await response.body?.cancel();
      status = response.status;
      const header = name => response.headers.get(name);
      if (status === 200) {
        const html = /^text\/html(?:\s*;|$)/i.test(header('content-type') ?? '');
        return result(html ? 'ok' : 'unexpected-content', status);
      }
      if (status >= 300 && status < 400) {
        // Allow exactly one 301/302 that adds a trailing slash on the same origin.
        const location = header('location');
        if (![301, 302].includes(status) || current !== url || url.endsWith('/') ||
            ![url + '/', new URL(url).pathname + '/'].includes(location)) return result('redirect', status);
        current = url + '/';
        await sleep(300);
        continue;
      }
      if ([404, 405, 410, 501].includes(status) && method === 'HEAD') {
        method = 'GET';
        await sleep(300);
        continue;
      }
      retry = header('retry-after');
      if (status === 429 || (status === 403 && (retry || header('x-ratelimit-remaining') === '0'))) {
        kind = 'rate-limit';
      } else if (status === 408 || status >= 500) {
        kind = 'temporary';
      } else {
        return result([404, 410].includes(status) ? 'missing' : 'unconfirmed', status);
      }
    } catch (error) {
      // Browser and transport errors can contain sensitive details. Report only the class.
      kind = error?.name === 'TimeoutError' ? 'timeout' : 'network';
    }
    const delay = retryDelay(retry, attempt++);
    if (attempt > 2 || delay > 30000) return result(kind, status);
    await sleep(delay);
  }
}

export async function audit(manifest, options = {}) {
  const { request = fetch, sleep = wait, report = () => {} } = options;
  const links = collectLinks(manifest, options);
  const results = [];
  const limited = new Set();
  for (const url of links) {
    const origin = new URL(url).origin;
    if (results.length && !limited.has(origin)) await sleep(300);
    const row = limited.has(origin)
      ? { url, kind: 'deferred', status: 0, slash: false }
      : await probe(url, request, sleep);
    if (row.kind === 'rate-limit') limited.add(origin);
    results.push(row);
    report(row);
  }
  return results;
}

async function main(args) {
  if (args.length && (args.length !== 1 || args[0] !== '--evidence')) {
    throw Error('Usage: node tools/links.mjs [--evidence]');
  }
  const file = new URL('../data/resources.json', import.meta.url);
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  const rows = await audit(manifest, {
    evidence: args.includes('--evidence'),
    report: ({ kind, status, url, slash }) =>
      console.log(kind, status || '-', url, slash ? '(trailing slash redirect)' : ''),
  });
  const passed = rows.filter(row => row.kind === 'ok').length;
  console.log(passed + '/' + rows.length + ' public HTML links reachable');
  if (passed !== rows.length) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  try {
    await main(process.argv.slice(2));
  } catch {
    console.error('Cannot check catalog. Verify catalog entries and evidence paths. Usage: node tools/links.mjs [--evidence]');
    process.exitCode = 2;
  }
}
