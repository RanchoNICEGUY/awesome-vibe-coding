import test from 'node:test';
import assert from 'node:assert/strict';
import { report, review } from '../tools/review.mjs';

const base = { repo: 'org/example', priority: 'start', level: 'readme',
  checked: '2024-02-01', updated: '2024-01-30' };
const fixture = (...rows) => ({ items: rows.map(row => ({ ...base, ...row })) });
const check = (date, row) => review(fixture(row), date).queue;

test('starter cycle includes leap day and triggers exactly on day 30', () => {
  assert.deepEqual(check('2024-03-01', {}), []);
  const [due] = check('2024-03-02', {});
  assert.equal(due.rank, 'P2');
  assert.equal(due.overdueDays, 0);
});

test('a tested extension still needs rechecking at day 90', () => {
  const item = { priority: 'extend', level: 'tried' };
  assert.equal(check('2024-04-30', item).length, 0);
  assert.equal(check('2024-05-01', item)[0].rank, 'P2');
});

test('quiet branches are flagged independently at 730 days', () => {
  assert.deepEqual(check('2024-02-01', { updated: '2022-02-02' }), []);
  const [row] = check('2024-02-01', { updated: '2022-02-01' });
  assert.equal(row.rank, 'P3');
  assert.match(row.reasons[0], /compatibility.*730/);
});

test('a license hold wins and retains both other reasons', () => {
  const [row] = check('2024-06-01', { level: 'review', priority: 'hold', updated: '2010-05-01' });
  assert.equal(row.rank, 'P1');
  assert.equal(row.reasons.length, 3);
  assert.match(row.reasons[0], /license/);
});

test('orders by rank, days past deadline, oldest commit and slug', () => {
  const input = fixture({ repo: 'o/d', priority: 'extend' }, { repo: 'o/c' },
    { repo: 'o/b' }, { repo: 'o/a', priority: 'hold' }, { repo: 'o/e', updated: '2024-01-01' });
  const { queue } = review(input, '2024-05-02');
  assert.deepEqual(queue.map(x => x.repo), ['o/a', 'o/e', 'o/b', 'o/c', 'o/d']);
});

test('an earlier date reports later records as skipped, never as reviewed', () => {
  const result = review(fixture({ level: 'review' }), '2024-01-01');
  assert.equal(result.skipped, 1);
  assert.deepEqual(result.queue, []);
});

test('rejects malformed dates, options and classes', () => {
  for (const date of ['2025-02-29', '2024-04-31', '24-03-01', '2024-02-01Z'])
    assert.throws(() => check(date, {}));
  assert.throws(() => check('2024-02-02', { priority: 'typo' }));
  assert.throws(() => report(['--not-an-option'], fixture));
});

test('CLI reports valid JSON, text and self-contained usage', () => {
  const args = ['--as-of', '2024-02-01'];
  const load = () => fixture({});
  assert.deepEqual(JSON.parse(report([...args, '--json'], load)), review(load(), args[1]));
  assert.match(report(args, load), /0 to review/);
  assert.match(report(['--help']), /30 days.*90 days/);
});
