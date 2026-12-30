import { read, output, page, md } from './kit.mjs';
import { bundle } from './resources.mjs';

const catalog = bundle(JSON.parse(read('data/resources.json')), JSON.parse(read('data/routes.json')));
const {items, routes, categories, levels, priorities} = catalog;
const byRepo = new Map(items.map(item=>[item.repo,item]));
const address = item => 'https://github.com/'+item.repo;
const source = item => `[${md(item.name)}](${address(item)})`;
const archive = 'https://github.com/RanchoNICEGUY/awesome-vibe-coding/archive/refs/heads/main.zip';

function guide(lang) {
  const cn=lang==='zh';
  const tr=(zh,en)=>cn?zh:en;
  const title = pair => pair[cn?0:1];
  const lines=[];
  function section(name) { lines.push(`## ${name}`,''); }
  const tested=items.filter(i=>i.level==='tried');
  const count = level=>items.filter(i=>i.level===level).length;
  const starters=items.filter(i=>i.priority==='start').length;
  const dateRange=[...new Set(items.map(i=>i.checked))].sort();
  const checked=dateRange.length===1 ? dateRange[0] : dateRange[0]+' – '+dateRange.at(-1);
  const total = Object.keys(categories).length;
  lines.push('# Awesome Vibe Coding','',
    tr('[English](README.en.md)','[简体中文](README.md)')+
    tr(' · [下载离线目录]('+archive+') · [资源清单](data/resources.json) · [贡献](CONTRIBUTING.md)',
       ' · [Download offline index]('+archive+') · [Data](data/resources.json) · [Contribute](CONTRIBUTING.md)'),'',
    tr(`从改好一个搜索框，到检查部署前的文件。这份目录按 ${total} 个任务领域整理 ${items.length} 个公开仓库。可以先看 ${starters} 个入门选项，也可以跟着 ${routes.length} 条短练习选工具。`,
       `From fixing a search box to checking a build before it ships. Browse ${items.length} public repositories by ${total} topics, start with ${starters} picks or follow one of ${routes.length} short exercises.`),'',
    tr(`**核验于 ${checked}** · ${tested.length} 项做过局部实测，${count('readme')} 项核对了上游说明，${count('review')} 项许可范围待确认，仅供查阅。`,
       `**Checked ${checked}** · ${tested.length} scoped smoke tests, ${count('readme')} documentation reviews and ${count('review')} reference-only entries with unresolved license scope.`),'',
    tr('**[从已实测开始](#哪些功能实际跑过)** · 每个实测条目均列出版本与具体操作。离线页面也有同名筛选按钮。',
       '**[Start with tested tools](#what-we-ran)** · See the version and task behind each check, or use the matching filter in the offline index.'),'',
    tr('下载并解压后打开 ※index.html※。按 ※/※ 搜索，点击书签选择条目，导出 Markdown。筛选与选择只在当前网址的片段里保存。分享网址前请先检查你的搜索词。',
       'Download, extract and open ※index.html※. Press ※/※ to search, bookmark entries and export Markdown. Filters and picks live in the URL fragment. Check your search terms before sharing it.'),'',
    tr('![离线检索界面，含分类、实践路线和书签](web/preview.png)',
       '![Offline browser with categories, practice routes and bookmarks](web/preview.en.png)'),'');
  section(tr('先挑一个任务','Choose a task'));
  lines.push(tr('| 分类 | 条目 | 从这里开始 |','| Topic | Entries | Start here |'),'| --- | ---: | --- |');
  for (const [key,label] of Object.entries(categories)) {
    const group = items.filter(i=>i.category===key);
    const tag=title(label);
    const fragment=tag.toLowerCase().replaceAll(' ','-');
    lines.push(`| [${tag}](#${fragment}) | ${group.length} | ${group.filter(i=>i.priority==='start').map(source).join(' · ')} |`);
  }
  lines.push('',tr('每项只列一次主分类。入门项优先考虑用途清晰、可以小范围试验、便于观察结果的工具。进阶项服务于特定平台或工作流。请先核对许可与权限，再安装技能或接入外部服务。',
    'Each tool has one primary category. Starter picks address a clear task with a small, observable trial. Other entries serve more specific platforms and workflows. Check licensing and permissions before installing skills or connecting a service.'),'');
  section(tr('实践路线','Practice routes'));
  lines.push(tr('以下是练习建议，使用虚构数据和临时工作区。每条路线给出能自行核对的结果。工具组合未做端到端认证。',
    'Use synthetic data and a disposable workspace. Each exercise includes an observable outcome. The combinations have not been certified end to end.'),'');
  for (const route of routes) {
    lines.push('### '+md(route.title[lang]),'',md(route.goal[lang]),'');
    route.steps.forEach((s,k)=>lines.push(`${k+1}. ${source(byRepo.get(s.repo))} — ${md(s.task[lang])}`));
    lines.push('',`**${tr('验收','Check')}** · ${md(route.done[lang])}`,'');
  }
  section(tr('哪些功能实际跑过','What we ran'));
  lines.push(tr('| 工具 | 版本 | 已覆盖的操作 |','| Tool | Version | Scope |'),'| --- | --- | --- |');
  for (const i of tested) lines.push(`| ${source(i)} | ${md(i.test.version)} | ${md(i.test.scope[lang])} |`);
  lines.push('',tr('试验结果只对应表中版本和操作。版本可能早于当前默认分支。六项命令行试验可用 [离线脚本](tools/smoke.py) 复现。脚本不会安装缺失命令。',
    'Each result applies to its stated version and task. Versions can predate the default branch. The [offline script](tools/smoke.py) reproduces six CLI trials without installing missing commands.'),'',
    tr('下方名称链接到原仓，核验标签链接到取证时的 README，许可链接指向当时的文件。默认分支日期可在[数据清单](data/resources.json)与离线页面查看。授权依具体组件、素材及版本而定，详见[范围说明](NOTICE.md)。',
       'Names link to upstream repositories. Verification labels link to a pinned README. License links point to the relevant file at that revision. See the [manifest](data/resources.json) or offline page for default-branch dates. Terms depend on component, asset and version. Read the [scope notes](NOTICE.md).'),'');
  const priorityOrder=['start','extend','hold'];
  for (const [key,label] of Object.entries(categories)) {
    section(title(label));
    const group = items.filter(i=>i.category===key);
    group.sort((a,b)=>priorityOrder.indexOf(a.priority)-priorityOrder.indexOf(b.priority));
    for (const i of group) {
      const pin=`${address(i)}/blob/${i.revision}/`;
      const flag=i.priority==='extend'?'':' · '+title(priorities[i.priority]);
      const proof=`[${title(levels[i.level])}](${pin}${i.readme})`;
      const terms=`[${md(i.license)}](${pin}${i.licensePath})`;
      const date=dateRange.length>1?' · '+i.checked:'';
      lines.push(`- **${source(i)}**${flag} · ${proof} · ${terms}${date}`,
        '  '+md(i.description[lang])+(cn?'':' ')+md(i.tip[lang]),'');
    }
  }
  section(tr('维护与复核','Maintenance'));
  lines.push(tr('只改清单与模板。Node.js 22 或更高版本即可构建，无需安装依赖。先看待核许可，再看入门项 30 天、进阶项 90 天的复核队列。默认分支 730 天无提交时检查兼容性。',
    'Edit the manifests and templates. Node.js 22 or later is enough to build with no package installs. Review uncertain licenses first. Recheck starters every 30 days and other tools every 90 days. Check compatibility after 730 days without default-branch commits.'),'',
    '~~~sh','node tools/build.mjs','node tools/build.mjs --check','node --test','node tools/review.mjs','~~~','',
    tr('联网时运行 ※node tools/links.mjs※ 核对主页。加 ※--evidence※ 逐一检查固定提交里的 README 和许可链接。限流或超时需单独复查。请按[贡献指南](CONTRIBUTING.md)提报失效链接、迁移或描述错误。',
       'Online, use ※node tools/links.mjs※ to check homepages. Add ※--evidence※ for pinned README and license links. Recheck rate limits and timeouts separately. See [contributing](CONTRIBUTING.md) to report broken links, moves or incorrect summaries.'));
  return lines.join('\n').replaceAll('※',String.fromCharCode(96));
}

output('index.html', page(catalog));
output('README.md', guide('zh'));
output('README.en.md', guide('en'));
console.log(`${items.length} resources and ${routes.length} routes validated`);
