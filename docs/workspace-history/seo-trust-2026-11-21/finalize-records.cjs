const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const workspace=path.resolve(__dirname,'..'),plural=path.join(workspace,'vietnamlawyers-site/.sites-checkout'),singular=path.join(workspace,'vietnamlawyer-site/.sites-checkout');
function change(file,fn){fs.writeFileSync(file,fn(fs.readFileSync(file,'utf8')));}
const deployment={date:'2026-11-22',timezone:'Asia/Saigon',plural:{source:'7841c92789a26f56e957b737a5ab03bd59b52baa',cloudflareVersion:'4fd65a21-afc1-4169-808c-387795c6956f',previousVersion:'1dd87b49-f44b-4c9f-be94-46be1f3c7d5c',tests:39},singular:{source:'b7f0b8d00da15edee98bb28ea6c75b860cad55fe',siteVersion:5,deploymentId:'appgdep_6b028f40b9e8819180c5f9fb13cc2937',tests:9}};
for(const [id,repo]of [['plural',plural],['singular',singular]]){const crawl=JSON.parse(fs.readFileSync(path.join(__dirname,'live',id+'-crawl.json'),'utf8'));const browser=JSON.parse(fs.readFileSync(path.join(__dirname,'live','browser-'+id+'.json'),'utf8'));if(!crawl.passed||!browser.passed)throw Error('Live validation not passed: '+id);const report={...deployment[id],checkedAt:crawl.checkedAt,origin:crawl.base,pages:crawl.pages,articleCount:crawl.articleCount,crawlPassed:true,browserPassed:true,browserPages:browser.pages.length,viewportChecks:browser.pages.length*4,viewports:[1440,768,390,320],interactions:browser.interactions,limitations:['Automated accessibility checks are not a complete accessibility certification.','No GSC/GA4 performance measurement or ranking claim.']};fs.mkdirSync(path.join(repo,'docs'),{recursive:true});fs.writeFileSync(path.join(repo,'docs/seo-validation-2026-11-22.json'),JSON.stringify(report,null,2)+'\n');}
change(path.join(plural,'SEO.md'),s=>s.replace('执行状态：已实现并通过本地验证，正在发布及正式域名验收。','执行状态：**已发布并通过正式域名验收（2026-11-22）**。').replace('发布结果待回填。','正式域名复验同样通过：155页完整抓取、17页×4宽度的68组布局、筛选和无脚本阅读；未发现本次检查范围内的失败。')+`

### 11.1 发布、回退及验收证据

- 实施源码：[7841c92](https://github.com/maplelaja/HNQD-website/commit/7841c92789a26f56e957b737a5ab03bd59b52baa)，已同步GitHub主分支。
- Cloudflare正式版本：\`4fd65a21-afc1-4169-808c-387795c6956f\`。前一可回退版本：\`1dd87b49-f44b-4c9f-be94-46be1f3c7d5c\`；没有执行回退。
- [结构化验收摘要](docs/seo-validation-2026-11-22.json)。详细工作区证据：\`seo-trust-2026-11-21/live/plural-crawl.json\`、\`live/browser-plural.json\`、\`tests-plural.log\`、\`deploy-plural.log\`。目录名称沿用任务开始日，实际发布日为11月22日。
- 正式\`/ads.txt\`为200、text/plain，发布商编号一致。浏览器未发现Google广告／GA4请求；Cloudflare Web Analytics仍存在，政策已披露。
- 对原审查清单的进展：ZH-05核心证照补齐，其他任职名册仍待持续核对；ZH-07目录任务导航和筛选已完成，逐篇简明答案等仍待；VI-03企业入口与一般指南衔接已增强。未把全部P2/P3或S-03一并标记完成。

## 12. 2026-11-22：个人网站主题及跨站越南语入口

[vietnamlawyer.ai](https://vietnamlawyer.ai/)已统一为用户指定主题 **AI enhanced Legal counselor for your business in Vietnam**。首页、主要栏目、CTA、页眉页脚、搜索与社交元数据、新分享图片、结构化身份及托管显示名称同步调整。金融、运营与AI经验服务于法律顾问定位；已确认履历保留，内部测试软件不冒充已上市产品。

[个人网站越南语入口](https://vietnamlawyer.ai/vi)连接[律所越南语频道](https://vietnamlawyers.ai/vi)和[中国工作签证8篇连载](https://vietnamlawyers.ai/vi/thi-thuc-lao-dong-trung-quoc)。新增USC英越公开资源页，引用校方目录及注明2017原日期的历史报道；目前无需WhatsApp群链接，没有发布私人群聊或邀请地址。

- 对应GitHub：\`maplelaja/franc-liu-website\`，实施提交[ b7f0b8d](https://github.com/maplelaja/franc-liu-website/commit/b7f0b8d00da15edee98bb28ea6c75b860cad55fe)。同用途的\`vietnamlawyer-ai\`空仓库未被重复使用。
- Sites第5版发布成功，部署ID：\`appgdep_6b028f40b9e8819180c5f9fb13cc2937\`；正式自定义域名已复核显示新主题。
- 构建、类型与9/9回归测试通过；30页正式SEO／链接抓取通过；6页×4宽度的24组正式浏览器检查通过。两站合计48项回归测试、185页抓取、92组正式页面布局检查。
- [个人网站SEO记录及技能经验](https://github.com/maplelaja/franc-liu-website/blob/main/SEO.md)，工作区对应\`vietnamlawyer-site/.sites-checkout/SEO.md\`。

跨站可复用经验：先确定域名／受众／真实发布平台；定位修改同步可见内容与搜索信号；只有对等翻译设置hreflang；新DOCX按原结构保留表格并记录差异；公开证照遵循必要字段原则；普通链接和服务端正文确保关闭脚本仍可访问；最终记录必须区分代码、生产发布、账号审核和搜索效果。
`);
change(path.join(plural,'docs/SEO执行记录_2026-11-22.md'),s=>s.replace('状态：代码、构建、类型与39项回归测试通过；预览155页抓取通过，17个重点页面的4档宽度、无障碍和交互检查通过。正式发布与域名验收结果见 SEO.md 的本批次发布记录。','状态：已于2026-11-22上线并验收。构建、类型与39项回归测试通过；预览及正式155页抓取通过，17个重点页面的4档宽度、无障碍自动检查和交互验证通过。正式版本、源码及回退参考见 SEO.md 第11节。'));
change(path.join(plural,'docs/AdSense复检与站长自查_2026-11-21.md'),s=>{s=s.replace('复核日期：2026-11-21（Asia/Saigon）','复核日期：2026-11-21；执行状态更新：2026-11-22（Asia/Saigon）').replace('供律所设立PDF、刘锋越南律师执照PDF和中国律师证图片，已进入逐份核对流程','供6份律所及两位律师的证照材料，已完成必要专业字段的逐份核对').replace('用户提供的三份证照','用户提供的六份证照');const start=s.indexOf('## 4.'),end=s.indexOf('### 决定申请／启用AdSense时再执行',start);if(start>=0&&end>start)s=s.slice(0,start)+s.slice(start,end).replaceAll('- [ ]','- [x]')+s.slice(end);return s;});
for(const name of ['PROJECT_CONTEXT.md','STATUS.md'])change(path.join(plural,name),s=>s.replace(/^(# [^\n]*\n)/,'$1\nLatest completed release: 2026-11-22. Source `7841c92789a26f56e957b737a5ab03bd59b52baa`; Cloudflare `4fd65a21-afc1-4169-808c-387795c6956f`. 155 sitemap pages, 117 complete Article records; 39 tests and 17 pages × 4 live browser widths passed. Credentials, four policy pages, AdSense verification configuration, Chinese practical resources and an eight-part Vietnamese China work-permit series are live. Full scope, limits and linked personal-site release: `SEO.md` sections 11–12. Earlier entries below are historical.\n'));
change(path.join(singular,'SEO.md'),s=>s.replace('Sites正式版本与GitHub提交将在发布后回填。','正式域名复验同样通过。')+`

### 正式发布记录

- Sites第5版，2026-11-22发布成功；部署ID：\`appgdep_6b028f40b9e8819180c5f9fb13cc2937\`。
- 发布源码：[b7f0b8d](https://github.com/maplelaja/franc-liu-website/commit/b7f0b8d00da15edee98bb28ea6c75b860cad55fe)，已推送GitHub与Sites源码仓库。后续仅记录／格式提交不改变该生产实现版本。
- 正式域名[首页](https://vietnamlawyer.ai/)显示用户指定主题，[越南语入口](https://vietnamlawyer.ai/vi)及[USC资源页](https://vietnamlawyer.ai/usc-alumni-vietnam)均为200。
- [验收摘要](docs/seo-validation-2026-11-22.json)：30页抓取、9项自动测试、6页×4档宽度的24组正式布局及菜单／无脚本检查均通过；新分享图片返回200。
- 未改变网站公开访问范围。一次源码准备操作因可能覆盖未提交修改被自动审批拦截；先提交保存并同步GitHub，再显式指定现有源码和部署包，安全发布成功。

生产部署证据与文档更新分开记录；本批次未接入GSC或GA4，也没有可报告的排名或流量提升。
`);
const audit=path.join(workspace,'vietnamlawyers.ai_中越文SEO审查与改进清单_2026-11-20.md');change(audit,s=>s.replace('执行状态更新：2026年11月21日（越南时间；8项P1已上线并验收）','执行状态更新：2026年11月22日（越南时间；P1保持，补充证照、内容与双站优化）')+`

## 10. 2026-11-22补充执行状态

| 项目 | 本次状态 | 保留的边界 |
| --- | --- | --- |
| ZH-05 核心实体与执业资质 | 已上线中越证照页；六份资料逐项摘录核对，人物页和关于页互链 | 仲裁员／专业组织名册等其余资质仍需持续核对；证件摘录不等于实时监管查询 |
| ZH-07 阅读入口 | 证券43篇、税法34篇增加任务导航、标题摘要搜索和主题筛选；无脚本仍有完整目录 | 逐篇新增简明答案与章节内重构未整体完成 |
| VI-03 企业入口与指南衔接 | 越南语主页新增企业任务路径；新工作签证专题与原中国指南、服务和联系入口互链 | 不把生活类内容改成中国企业赴越内容，两版继续服务不同受众 |
| 新增可信度与AdSense配置 | 4个政策页、2个证照页、真实ads.txt及所有权meta已上线 | 后台账号验证、审核结果和适用广告同意配置仍待真实执行 |
| 越南语新连载 | 1个目录＋8篇，保留8张表格、来源日期及编辑差异 | 未确认的新稿个人作者不擅自署名；地方实务按具体受理机关确认 |
| S-03 | 仍待接入 | GSC／GA4／Windsor无已验证数据，不能报告搜索收益 |

律所网站当前155页，117个Article；构建、类型、39项回归、155页正式抓取和17页×4宽度正式浏览器检查通过。正式Cloudflare版本\`4fd65a21-afc1-4169-808c-387795c6956f\`，实现提交\`7841c92789a26f56e957b737a5ab03bd59b52baa\`。个人网站的新定位、越南语衔接及USC资源也已单独发布并验收；两站合计185页。

详见[SEO总记录](SEO.md)第11、12节；本表不覆盖原始11月20日观察，不把未实施的其他P2/P3项目标为完成。
`);
// Normalize only files belonging to the released plural change; no logical code edits.
const changed=execFileSync('git',['diff-tree','--no-commit-id','--name-only','-r','7841c92789a26f56e957b737a5ab03bd59b52baa','-z'],{cwd:plural}).toString().split('\0').filter(Boolean);
for(const file of changed){const full=path.join(plural,file);if(/\.(tsx?|css|json|md|mjs|txt)$/.test(file)&&fs.existsSync(full))change(full,s=>s.replaceAll('\r\n','\n'));}
fs.writeFileSync(path.join(__dirname,'release-summary.json'),JSON.stringify(deployment,null,2)+'\n');
console.log(JSON.stringify({recordsUpdated:true,pluralPages:155,singularPages:30,tests:48,liveViewportChecks:92}));
