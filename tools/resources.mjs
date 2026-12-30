import assert from 'node:assert/strict';
import { date, localized, manifest, plain } from './kit.mjs';
import { collectLinks } from './links.mjs';

export const categories = {
  code: ['AI 编程','AI coding'],
  agents: ['代理编排与评估','Agents and evaluation'],
  mcp: ['MCP 与工具连接','MCP and tools'],
  skills: ['编程技能','Coding skills'],
  ui: ['界面组件','UI components'],
  design: ['设计系统与排版','Design systems and type'],
  motion: ['动效与图形','Motion and graphics'],
  cli: ['命令行与环境','CLI and environments'],
  test: ['测试与质量','Testing and quality'],
  security: ['安全与依赖','Security and dependencies'],
  ship: ['部署与可观测性','Shipping and observability'],
  data: ['数据与分析','Data and analytics'],
  content: ['文档与本地化','Docs and localization']
};

export const levels = {
  tried: ['局部实测','Smoke tested'],
  readme: ['核对说明','README checked'],
  review: ['许可待核','License review']
};
export const priorities = {
  start: ['入门','Start here'],
  extend: ['进阶','Explore'],
  hold: ['仅供查阅','Reference only']
};

export function validate(data, routes) {
  manifest(data);
  collectLinks(data,{ evidence:true });
  const entries = new Map();
  const names = new Set();
  for (const entry of data.items) {
    const {repo,name,tip,license,licensePath,category,level,priority,updated,checked,test} = entry;
    plain(name, 80);
    const key = name.normalize('NFKC').toLowerCase().replace(/[\s_-]+/g,'');
    assert(!names.has(key), `Duplicate title ${name}`);
    names.add(key);
    assert(Object.hasOwn(categories,category), repo);
    assert(Object.hasOwn(levels,level) && Object.hasOwn(priorities,priority), repo);
    localized(tip);
    plain(license,120);
    assert(licensePath && !['NOASSERTION','NONE','unknown'].includes(license), repo);
    date(updated);
    assert(updated<=checked, repo);
    assert.equal(priority==='hold',level==='review', repo);
    if (['Review required','Scope varies'].includes(license)) assert.equal(priority,'hold',repo);
    if (level==='tried') {
      assert(test,repo);
      plain(test.version,40);
      localized(test.scope);
    } else {
      assert.equal(test,null,repo);
    }
    entries.set(repo,entry);
  }
  for (const category of Object.keys(categories)) {
    const starts = data.items.filter(entry=>entry.category===category && entry.priority==='start');
    assert(starts.length>0 && starts.length<=3,`Keep one to three starters in ${category}`);
  }
  const ids = new Set();
  assert(Array.isArray(routes) && routes.length);
  for (const r of routes) {
    assert.match(r.id,/^[a-z][a-z0-9-]{1,50}$/);
    assert(!ids.has(r.id));
    ids.add(r.id);
    for (const label of [r.title,r.goal,r.done]) localized(label);
    assert(Array.isArray(r.steps) && r.steps.length>=2 && r.steps.length<=6);
    const seen = new Set();
    for (const step of r.steps) {
      assert(entries.has(step.repo) && entries.get(step.repo).priority!=='hold', `Check source for ${r.id}`);
      assert(!seen.has(step.repo));
      seen.add(step.repo);
      localized(step.task);
    }
  }
}

export function bundle(data,routes) {
  validate(data,routes);
  return {...data,routes,categories,levels,priorities};
}
