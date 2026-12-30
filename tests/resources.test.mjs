import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../tools/kit.mjs';
import { validate, bundle } from '../tools/resources.mjs';
const data=JSON.parse(read('data/resources.json'));
const routes=JSON.parse(read('data/routes.json'));
function altered(patch, condition=()=>true) {
  const copy=structuredClone(data);
  Object.assign(copy.items.find(condition),patch);
  return copy;
}

test('current records and routes form a consistent graph',()=>{
  const current=bundle(data,routes);
  assert.equal(current.items.length,data.items.length);
  assert.equal(current.routes.length,routes.length);
});
test('catalog rejects visually equivalent tool titles',()=>{
  assert.throws(()=>validate(altered({name:data.items[1].name.toUpperCase()}),routes));
});
test('verification level needs an exact version and two test descriptions',()=>{
  for (const test of [null,{version:'1',scope:{zh:'中文'}},{version:'',scope:{zh:'中文',en:'English'}}])
    assert.throws(()=>validate(altered({level:'tried',test}),routes));
});
test('cannot promote a tool with unresolved license scope',()=>{
  assert.throws(()=>validate(altered({priority:'start'},i=>i.level==='review'),routes));
  assert.throws(()=>validate(altered({license:'Review required'}),routes));
});
test('prevents a README check from being presented as a run',()=>{
  assert.throws(()=>validate(altered({level:'readme'},i=>i.level==='tried'),routes));
});
test('requires a dated and pinned source for license and README',()=>{
  for (const patch of [{licensePath:null},{license:'NOASSERTION'},{revision:'master'},{readme:'../README.md'},{checked:'1999-12-31'}])
    assert.throws(()=>validate(altered(patch),routes));
});
test('each category has a small entry point',()=>{
  const copy=structuredClone(data);
  copy.items.filter(i=>i.category==='ui' && i.priority==='start').forEach(i=>i.priority='extend');
  assert.throws(()=>validate(copy,routes));
});
test('no route can point to a missing, duplicate or held resource',()=>{
  for (const repo of ['example/missing',routes[0].steps[0].repo,data.items.find(i=>i.level==='review').repo]){
    const copy=structuredClone(routes);
    copy[0].steps[1].repo=repo;
    assert.throws(()=>validate(data,copy));
  }
});
test('disallow duplicate route identifiers and empty outcomes',()=>{
  const copy=structuredClone(routes);
  assert.throws(()=>validate(data,[...routes,routes[0]]));
  copy[0].done.en='';
  assert.throws(()=>validate(data,copy));
});
