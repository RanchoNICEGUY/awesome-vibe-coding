// Node 22+. Evaluate one snapshot without network access or writes.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';

const DAY = 86_400_000;
const CYCLE = { start: 30, extend: 90, hold: 30 };
const QUIET = 730;
const usage = `node tools/review.mjs [--as-of YYYY-MM-DD] [--json]
P1  Verify license scope before reuse.
P2  Recheck after 30 days for starters or 90 days for extensions.
P3  Check compatibility after 730 days without a default-branch commit.
Low activity alone says nothing about abandonment. Dates use UTC.
An earlier date skips entries checked later. It does not reconstruct history.`;

function day(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) throw Error('Expected YYYY-MM-DD');
  const stamp = Date.parse(value);
  if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== value)
    throw Error('Invalid calendar date');
  return stamp / DAY;
}

export function review({ items }, asOf = new Date().toISOString().slice(0, 10)) {
  const today = day(asOf);
  const queue = [];
  let skipped = 0;
  for (const { repo, priority, level, checked, updated } of items) {
    const age = today - day(checked);
    const idle = today - day(updated);
    if (!Object.hasOwn(CYCLE, priority) || !['readme', 'tried', 'review'].includes(level))
      throw Error('Unknown catalog classification');
    if (age < 0) {
      skipped++;
      continue;
    }
    const reasons = [];
    const hold = level === 'review' || priority === 'hold';
    const overdue = age - CYCLE[priority];
    if (hold) reasons.push('Verify license scope');
    if (overdue >= 0) reasons.push(`Recheck due (${age} days since check, ${CYCLE[priority]}-day cycle)`);
    if (idle >= QUIET) reasons.push(`Check compatibility (${idle} days since default-branch commit)`);
    if (reasons.length) queue.push({
      repo, rank: hold ? 'P1' : overdue >= 0 ? 'P2' : 'P3', reasons,
      checked, updated, overdueDays: Math.max(0, overdue)
    });
  }
  queue.sort((a, b) => a.rank.localeCompare(b.rank) || b.overdueDays - a.overdueDays ||
    a.updated.localeCompare(b.updated) || a.repo.localeCompare(b.repo, 'en'));
  return { asOf, total: items.length, skipped, queue };
}

export function report(args, load = () => JSON.parse(
  readFileSync(new URL('../data/resources.json', import.meta.url), 'utf8')
)) {
  const { values } = parseArgs({ args, options: {
    'as-of': { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean' }
  } });
  if (values.help) return usage;
  const result = review(load(), values['as-of']);
  if (values.json) return JSON.stringify(result, null, 2);
  const { asOf, total, skipped, queue } = result;
  return [
    `${asOf} UTC · ${queue.length} to review · ${total - skipped} eligible · ${skipped} later records skipped`,
    ...queue.map(r => `${r.rank}  ${r.repo}  —  ${r.reasons.join(' · ')}`)
  ].join('\n');
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  try {
    console.log(report(process.argv.slice(2)));
  } catch {
    console.error('Check the date, arguments and catalog fields.\n' + usage);
    process.exitCode = 2;
  }
}
