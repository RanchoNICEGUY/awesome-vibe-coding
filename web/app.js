'use strict';
const $ = id => document.getElementById(id);
const {items, routes, categories, priorities, levels} = JSON.parse($('records').textContent);
const labels = {
  ...priorities, ...levels, ...categories,
  library: ['资源库','Field guide'], skip: ['跳至搜索','Skip to search'],
  subtitle: ['修一个搜索框，检查键盘操作，或把小表格做成离线报告。选一条路线开始。',
    'Fix a search box, test keyboard controls or turn a small table into an offline report. Pick a route to begin.'],
  search: ['搜索工具或任务','Search tools or tasks'], track: ['实践路线','Practice routes'],
  shortlist: ['已选','Saved'], export: ['导出清单','Export list'], browse: ['按任务浏览','Browse by task'],
  category: ['全部类别','All categories'], priority: ['全部优先级','All priorities'], level: ['全部核验状态','All checks'],
  sort: ['排序方式','Sort by'], recommended: ['入门优先','Starters first'], alpha: ['按名称','By name'],
  recent: ['近期提交优先','Recent commits'], reset: ['清除筛选','Reset filters'],
  about: ['如何核验','About checks'],
  explain: ['局部实测仅覆盖列出的版本与操作。核对说明表示只查阅了上游资料。许可待核的项目仅供查阅。最后提交取自核验时的默认分支。点击许可可查看当时的原文。',
    'Smoke tests cover only the recorded version and task. README checks cover documentation only. License review means reference only. Dates refer to the default branch we checked. Follow a license link to its source.'],
  empty: ['没有匹配的条目','No matches'], hint: ['换个关键词或清除筛选。','Try another term or reset filters.'],
  emptyList: ['点击书签加入清单。选择保存在当前网址中，可导出为 Markdown。','Use the bookmarks to save tools. Picks stay in the current URL and can be exported as Markdown.'],
  browseAll: ['浏览全部','Browse all'], top: ['回到顶部 ↑','Back to top ↑'],
  disclaimer: ['代码、素材和服务遵循各自条款。','Code, assets and services each have their own terms.'],
  add: ['加入清单','Save'], remove: ['移出清单','Remove'], source: ['核验依据','View evidence'],
  updated: ['最后提交','Last commit'], checked: ['核验于','Checked'], done: ['验收','Outcome'],
  savedNotice: ['已选内容保存在当前网址中。','Picks are stored in the current URL.'],
  download: ['已生成 Markdown 清单','Markdown list created'], results: ['资源列表','Resources'],
  navigation: ['主导航','Navigation'], count: ['条','items'], total: ['项资源','resources'],
  step: ['第','Step '], license: ['许可','License'], stepEnd: [' 步','']
};
// Short option labels keep the selected value visible in a 320px viewport.
// Full route titles and verification levels remain in the results.
const concise = {
  'first-change':['修复搜索','Fix search'],
  'keyboard-form':['键盘表单','Keyboard form'],
  'reduced-motion':['减弱动态','Reduced motion'],
  'local-report':['离线报告','Offline report'],
  'read-only-tools':['只读工具','Read-only tools'],
  'local-handoff':['静态站交付','Site handoff'],
  level:['核验状态','All checks'], readme:['核对说明','README only'],
  tried:['局部实测','Tested'], review:['许可待核','Review'],
  priority:['优先级','All priorities'], hold:['仅供查阅','Reference'],
  recent:['近期提交','Recent'], recommended:['入门优先','Starters first']
};
function brief(key,fallback) {
  return concise[key]?.[lang==='zh'?0:1] ?? fallback;
}

const all = new Map(items.map(item=>[item.repo,item]));
const index = new Map(items.map(item=>[item.repo, [
  item.repo, item.name, item.license, ...Object.values(item.description), ...Object.values(item.tip),
  ...categories[item.category], ...Object.values(item.test?.scope ?? {})
].join(' ').normalize('NFKC').toLowerCase()]));
const filters = ['category','level','priority','sort','route'];
const search = $('search');
const totals = Object.fromEntries(Object.keys(levels).map(level => [
  level, items.filter(item => item.level === level).length
]));
const picked = new Set();
const expanded = new Set();
let lang = 'zh', onlySaved = false;
let collection = [];
const t = key => labels[key][lang==='zh'?0:1];

function make(tag, value, cls) {
  const el = document.createElement(tag);
  if (value !== null) el.textContent = value;
  if (cls) el.className = cls;
  return el;
}

function link(url, value, cls) {
  const a=make('a',value,cls);
  a.href=url;
  a.rel='noreferrer';
  return a;
}

function options(id, entries) {
  const el=$(id);
  const previous=el.value;
  el.setAttribute('aria-label', t(id==='route'?'track':id));
  el.replaceChildren(...entries.map(([v,title])=>new Option(brief(v||id,title),v)));
  if (entries.some(([value])=>value===previous)) el.value=previous;
}

function controls() {
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  document.querySelector('nav').setAttribute('aria-label', t('navigation'));
  document.querySelector('.results').setAttribute('aria-label', t('results'));
  document.querySelectorAll('[data-label]').forEach(el=>el.textContent=t(el.dataset.label));
  $('language').textContent=lang==='zh'?'English':'中文';
  $('language').lang=lang==='zh'?'en':'zh-CN';
  search.placeholder=t('search');
  search.setAttribute('aria-label', t('search'));
  const stamp=items.map(item=>item.checked).sort()[0];
  $('stamp').textContent=`${items.length} ${t('total')} · ${Object.keys(categories).length} ${lang==='zh'?'类':'topics'}\n${t('checked')} ${stamp}`;
  const cats=[['', t('category')], ...Object.keys(categories).map(key=>[key,t(key)])];
  options('category',cats);
  options('priority',[['',t('priority')],...Object.keys(priorities).map(key=>[key,t(key)])]);
  options('level',[['',t('level')],...Object.keys(levels).map(key=>[key,t(key)])]);
  options('sort',[['',t('recommended')], ['alpha',t('alpha')], ['recent',t('recent')]]);
  options('route',[['',t('track')+' · '+routes.length],...routes.map(r=>[r.id,r.title[lang]])]);
  $('navigation').replaceChildren(...cats.map(([value,name])=>{
    const btn=make('button',name);
    btn.dataset.key=value;
    btn.append(make('small',String(items.filter(i=>!value || i.category===value).length)));
    btn.onclick=()=>{$('category').value=value; applyFilter('category');};
    return btn;
  }));
}

function syncHash() {
  const state=new URLSearchParams();
  if (lang==='en') state.set('lang','en');
  if (search.value.trim()) state.set('q',search.value.trim());
  for (const key of filters) if ($(key).value) state.set(key,$(key).value);
  if (picked.size) state.set('pick',[...picked].join(','));
  if (onlySaved) state.set('saved','1');
  try { history.replaceState(null,'','#'+state.toString()); } catch {}
}

function restore() {
  const state=new URLSearchParams(location.hash.slice(1));
  lang=state.get('lang')==='en'?'en':'zh';
  controls();
  picked.clear();
  (state.get('pick')||'').split(',').filter(repo=>all.has(repo)).forEach(repo=>picked.add(repo));
  onlySaved=state.get('saved')==='1';
  search.value=(state.get('q')||'').slice(0,160);
  for (const key of filters) {
    $(key).value=state.get(key)||'';
    if ($(key).selectedIndex<0) $(key).selectedIndex=0;
  }
  if ($('route').value) {
    for (const key of filters) if (key!=='route') $(key).value='';
    onlySaved=false;
  }
  render();
}

function updateBookmark(button,item) {
  const saved=picked.has(item.repo);
  button.setAttribute('aria-pressed',String(saved));
  button.setAttribute('aria-label',t(saved?'remove':'add')+' · '+item.name);
  button.title=t(saved?'remove':'add');
}

function savedState() {
  $('saved').setAttribute('aria-pressed',String(onlySaved));
  $('size').textContent=String(picked.size);
  $('export').disabled=picked.size===0;
  $('export').title=t('savedNotice');
}

function row(item,place,step) {
  const article=make('article',null);
  article.dataset.state=item.level;
  const body=make('div',null);
  const base='https://github.com/'+item.repo;
  const pinned=base+'/blob/'+item.revision+'/';
  const header=make('div',null,'row-top');
  const title=make('h3',null);
  title.id='name-'+place;
  article.setAttribute('aria-labelledby',title.id);
  title.append(link(base,item.name));
  const button=make('button',null,'pin');
  button.dataset.repo=item.repo;
  button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/></svg>';
  updateBookmark(button,item);
  header.append(title,button);
  body.append(header);
  if (step) body.append(make('p',t('step')+step.n+t('stepEnd')+' · '+step.task[lang],'step'));
  body.append(make('p',item.description[lang],'desc'),make('p',item.tip[lang],'tip'));
  const tags=make('div',null,'meta');
  tags.append(make('span',t(item.category)));
  if (item.priority==='start') tags.append(make('span',t('start'),'priority'));
  tags.append(make('span',t(item.level),'badge'));
  tags.append(link(pinned+item.licensePath,item.license,'license'));
  const details=make('details',null,'evidence');
  details.open=expanded.has(item.repo);
  const audit=make('div',null);
  audit.append(link(pinned+item.readme,item.repo+' · README ↗'));
  audit.append(make('span',t('updated')+' '+item.updated),make('span',t('checked')+' '+item.checked));
  if (item.test) audit.append(make('p', item.test.version+' · '+item.test.scope[lang]));
  if (item.level==='review') audit.append(make('p',t('hold')));
  details.append(make('summary',t('source')),audit);
  details.addEventListener('toggle',()=>{
    if (details.isConnected) details.open?expanded.add(item.repo):expanded.delete(item.repo);
  });
  body.append(tags,details);
  const order=make('span',String(place+1).padStart(2,'0'),'ordinal');
  order.setAttribute('aria-hidden','true');
  article.append(order,body);
  return article;
}

function syncTested() {
  const active = $('level').value==='tried';
  $('tested').setAttribute('aria-pressed', String(active));
  const action=active ? (lang==='zh'?'显示全部资源':'Show all resources')
    : (lang==='zh'?'从已实测开始':'Start with tested tools');
  $('quickName').textContent=action+' · '+(active ? items.length : totals.tried);
  $('breakdown').textContent=lang==='zh'
    ? totals.readme+' 项仅核对说明 · '+totals.review+' 项许可待核'
    : totals.readme+' README only · '+totals.review+' licenses pending review';
}

function render() {
  syncTested();
  const words=search.value.normalize('NFKC').toLowerCase().trim().split(/\s+/);
  const path=routes.find(r=>r.id===$('route').value);
  const stepByRepo=new Map((path?.steps||[]).map((step,i)=>[step.repo,{...step,n:i+1}]));
  $('guide').hidden=!path;
  if (path) $('guide').replaceChildren(make('h2',path.title[lang]),make('p',path.goal[lang]),make('p',t('done')+' · '+path.done[lang]));
  const candidates=path?path.steps.map(s=>all.get(s.repo)):items;
  collection=candidates.filter(i=>
    (!onlySaved||picked.has(i.repo)) &&
    ['category','priority','level'].every(k=>!$(k).value||i[k]===$(k).value) &&
    words.every(word=>index.get(i.repo).includes(word)));
  if (!path) {
    const rank={start:0,extend:1,hold:2};
    const sort=$('sort').value;
    collection.sort((a,b)=>sort==='alpha'?a.name.localeCompare(b.name,'en'):
      sort==='recent'?b.updated.localeCompare(a.updated):rank[a.priority]-rank[b.priority]);
  }
  for (const btn of $('navigation').children) btn.setAttribute('aria-pressed',String(btn.dataset.key===$('category').value && !path));
  $('items').replaceChildren(...collection.map((entry,n)=>row(entry,n,stepByRepo.get(entry.repo))));
  $('count').textContent=`${collection.length} / ${path?path.steps.length:items.length} ${t('count')}`;
  $('empty').hidden=collection.length!==0;
  $('hint').textContent=t(onlySaved && !picked.size?'emptyList':'hint');
  $('reset').hidden=!(search.value || onlySaved || filters.some(k=>$(k).value));
  savedState();
  syncHash();
}

function applyFilter(key) {
  if (key==='route' && $('route').value) {
    filters.filter(id=>id!=='route').forEach(id=>$(id).value='');
    search.value='';
    onlySaved=false;
  } else if (key!=='route') $('route').value='';
  render();
}

function reset() {
  search.value='';
  filters.forEach(id=>$(id).value='');
  onlySaved=false;
  render();
  search.focus();
}

function download() {
  if (!picked.size) return;
  const lines=['# Awesome Vibe Coding','', t('disclaimer'),''];
  for (const repo of picked) {
    const i=all.get(repo);
    const link='https://github.com/'+repo;
    const license=link+'/blob/'+i.revision+'/'+i.licensePath;
    lines.push(`## [${i.name}](${link})`,'',i.description[lang], '', i.tip[lang], '',
      `${t(i.level)} · ${i.checked} · [${i.license}](${license})`,'');
    if (i.test) lines.push(i.test.version+' · '+i.test.scope[lang],'');
  }
  const anchor=document.createElement('a');
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}));
  anchor.href=url;
  anchor.download='vibe-coding-'+lang+'.md';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('feedback').textContent=t('download')+' · '+picked.size;
}

$('items').addEventListener('click',e=>{
  const btn=e.target.closest('button.pin');
  if (!btn) return;
  const repo=btn.dataset.repo;
  const old=collection.findIndex(i=>i.repo===repo);
  picked.has(repo)?picked.delete(repo):picked.add(repo);
  $('feedback').textContent=t('shortlist')+' '+picked.size+' · '+t('savedNotice');
  if (onlySaved) {
    render();
    const pins=$('items').querySelectorAll('.pin');
    (pins[Math.min(old,pins.length-1)]||$('saved')).focus();
  } else {
    updateBookmark(btn,all.get(repo));
    savedState();
    syncHash();
  }
});
$('language').onclick=()=>{lang=lang==='zh'?'en':'zh'; controls(); render();};
$('saved').onclick=()=>{onlySaved=!onlySaved; search.value=''; filters.forEach(id=>$(id).value=''); render();};
$('export').onclick=download;
$('reset').onclick=$('again').onclick=reset;
$('tested').onclick=()=>{
  const showAll=$('level').value==='tried';
  search.value='';
  onlySaved=false;
  for (const id of filters) $(id).value='';
  if (!showAll) $('level').value='tried';
  render();
  // The button stays focused. The status region announces how many tools matched.
};
$('top').onclick=()=>{window.scrollTo(0,0);search.focus();search.scrollIntoView({block:'nearest'});};
document.querySelector('.skip').onclick=e=>{e.preventDefault();search.focus();};
search.oninput=render;
for (const key of filters) $(key).onchange=()=>applyFilter(key);
window.addEventListener('hashchange',restore);
window.addEventListener('keydown',e=>{
  if (e.key==='/' && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest('input,select,textarea')) {
    e.preventDefault();
    search.focus();
  }
});
restore();
