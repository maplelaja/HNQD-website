const fs=require('fs'),path=require('path'),assert=require('assert/strict');const repo=path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout'),read=name=>JSON.parse(fs.readFileSync(path.join(__dirname,name),'utf8'));
const coverage=read('gtm-coverage-2026-11-25.json'),browser=read('gtm-browser-live-2026-11-25.json'),crawl=read('live/plural-crawl.json');assert.ok(coverage.passed&&browser.passed&&crawl.passed);
const evidence={date:'2026-11-25',source:'435125dc0e7b163f1cd823ef70f1fe3fd69a7838',cloudflareVersion:'4b59242c-3f35-49f9-8cd4-f635f2288ec7',tests:46,coverage,browser,crawl,limitations:['GA4 browser requests are observable, but property ownership, report attribution and conversions have not been verified in the account.','No ranking, indexing or lead-growth claim.','Private editor and previews remain outside tracking.']};fs.writeFileSync(path.join(repo,'docs/seo-validation-2026-11-25.json'),JSON.stringify(evidence,null,2));
const section=`

## 2026-11-25：Google标签、语言关键词、联系栏目与刘锋照片

**已发布并验收。** 恢复11月23日中断的实现，并纳入11月25日用户再次确认的联系栏目与恢复照片要求。实现源码435125dc0e7b163f1cd823ef70f1fe3fd69a7838已推送GitHub main；Cloudflare生产版本4b59242c-3f35-49f9-8cd4-f635f2288ec7。[验收证据](docs/seo-validation-2026-11-25.json)。

### Google标签与测量状态

- 按用户提供的Google代码加入GTM-K68X9HM3，保留异步gtm.js、dataLayer、gtag函数和初始化调用。通过Worker流式处理，将代码放入公开HTML页面head的最前部；覆盖既有文章及员工发布的动态模板。没有另外猜测或添加G-开头的资源ID，也没有重复插入Google代码。
- 官方现行默认Google标签示例使用gtm.js；不沿用旧知识强行补入已不在默认代码中的config调用。目标产品、目的地与容器标签由Google后台配置。依据：[Google标签安装](https://developers.google.com/tag-platform/gtagjs)、[dataLayer](https://developers.google.com/tag-platform/devguides/datalayer)。
- 157个正式公开页面均核验：head前部、单次加载、正确ID。9个重点页面（含编辑登录页）×4种宽度通过布局与自动可访问性检查。8个公开样本的GTM请求均为200；浏览器观察到Google Analytics请求返回204，编辑器没有加载GTM。
- 私有编辑器、私有预览、接口、非HTML和错误页面不加入追踪。没有读取或提交登录密码、草稿、照片或客户资料给dataLayer；未添加自动咨询转化事件。
- 中文、越南语隐私说明已更新至2026-11-25，反映Google Tag Manager接入及统计标签可能处理的信息。**当前已不再是“网站完全没有Google统计标签”；但未登录GA4后台核验资源归属、报表入账、有效咨询事件与归因，也没有确认GSC或Windsor接入。S-03属于部分推进，仍不能关闭。** 测试访问不算真实客户咨询。

### 关键词与域名定位

| 频道 | 关键词 | 使用方式 |
| --- | --- | --- |
| 中文 | 越南律师 | 为在越南的中国企业家寻找当地法律支持提供清晰入口；用于首页、服务／联系页相关标题摘要、页脚及元数据 |
| 越南语 | luật sư Trung Quốc | 中国律师；针对需要中国律师的越南企业家 |
| 越南语 | bảo vệ quyền lợi tại Trung Quốc | 在中国维护权益／中国维权；用于首页、服务语境、页脚及元数据 |
| 越南语扩展表达 | bảo vệ quyền và lợi ích hợp pháp tại Trung Quốc | 在中国维护合法权益；用于完整解释，不作结果保证 |

- 保留每篇文章的实际主题，不给所有标题机械追加同一关键词。全站语言元数据及动态页模板带对应词组，首页、服务页、联系页和页脚采用自然表述。
- 域名vietnamlawyers.ai体现“在越南的律师”与“越南客户寻找律师”的业务入口含义，但域名与meta keywords本身不等于排名收益。Google不使用meta keywords参与排名，因此本次也修改可见正文和有实际搜索意图的标题／摘要。依据：[Google支持的元标签](https://developers.google.com/search/docs/crawling-indexing/special-tags)、[SEO入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)。
- 不改变四类客户定位；不把中文“越南律师”误写成所有外国律师均能办理越南法业务，也不把越南语频道改成服务中国企业赴越投资。

### 联系栏目与照片

- [中文联系页](https://vietnamlawyers.ai/contact)标题为“与陈金林、刘锋律师讨论您的越南事务”。原有事务接洽电话与邮箱保留。
- 紧接下方新增“与刘锋律师讨论您的AI法律解决方案”，该栏目只有一个“发送邮件”联系按钮，地址严格为Franc.f.LIU@Gmail.com；不加入电话、Zalo或WhatsApp。正文说明法律研究、文档复核、知识管理与客户自主控制数据，具体交付以项目评估和约定为准。
- 恢复[中文团队页](https://vietnamlawyers.ai/team)和[刘锋中文个人页](https://vietnamlawyers.ai/professionals/feng-liu)的既有授权照片，替换“刘”字占位图。沿用越南语已使用的franc-liu-speaking.webp及其优化图片，不生成或修改人物身份；补齐中文Person图片属性。越南语照片继续正常展示。
- 本次明确覆盖历史上的“中文只使用姓氏标记”规则；保留历史发布记录，但未来维护不得据旧规则重新隐藏照片。相应回归断言已更新，其余人物隐藏、专业资格及联系方式检查继续保留。

### 验证与后续经验

- 构建、TypeScript及46项回归全部通过；157个正式页面SEO／内链检查通过，原117个Article标记保持完整。预览和正式各9页×4宽度检查通过，联系按钮和照片加载核对通过。
- 原始HTML验证脚本位置，不能把Google脚本运行后自行插入节点导致的DOM排序变化误判为安装错误。安装成功、请求成功、后台报表正确以及搜索／咨询收益是四种不同结论，分别保存证据。
- 本次只变更律所网站；个人网站的AI法律顾问定位与客户数据控制表述不变。数据库稿件、员工账号及已发布动态未重置。
`;
let seo=fs.readFileSync(path.join(repo,'SEO.md'),'utf8');seo=seo.replace('更新日期：2026-11-22（Asia/Saigon）','更新日期：2026-11-25（Asia/Saigon）').replace('中文以陈金林律师作为主要专业与接洽入口','中文越南事务联系标题并列陈金林、刘锋律师，原有办公室电话／邮箱用于接洽；AI法律解决方案另设刘锋律师专属邮件入口');fs.writeFileSync(path.join(repo,'SEO.md'),seo+section);
const context=path.join(repo,'PROJECT_CONTEXT.md');let ctx=fs.readFileSync(context,'utf8').replaceAll('Chinese pages retain the surname mark.','As of 2026-11-25, Chinese team/profile pages also use the restored photograph.').replaceAll('Chinese pages use the surname mark; Vietnamese pages use his restored photograph.','Chinese and Vietnamese pages use his restored photograph, per the 2026-11-25 owner instruction.');ctx=ctx.replace('# Project Context','# Project Context\n\nLatest release 2026-11-25: source 435125dc0e7b163f1cd823ef70f1fe3fd69a7838; Cloudflare 4b59242c-3f35-49f9-8cd4-f635f2288ec7. Google tag GTM-K68X9HM3 in all public page heads; Chinese/Vietnamese lawyer keywords, contact headline naming Chen and Liu, email-only AI solutions section and Chinese Liu photograph restoration are live. Build/types, 46 regression tests, 157 live pages and 36 live layout checks passed. See SEO.md latest section. Older releases below retain their historical scope.');fs.writeFileSync(context,ctx);
fs.appendFileSync(path.join(repo,'AGENTS.md'),'\n- 2026-11-25最新确认：刘锋照片在中文团队页及个人页恢复，越南语继续展示原照片；不再执行旧的中文姓氏占位规则。中文联系标题并列陈金林、刘锋；AI法律解决方案栏目仅以邮件联系刘锋（Franc.f.LIU@Gmail.com）。\n');
const status=path.join(repo,'STATUS.md');let st=fs.readFileSync(status,'utf8').replace('# Status','# Status\n\nLatest release: 2026-11-25, source 435125dc0e7b163f1cd823ef70f1fe3fd69a7838; Cloudflare 4b59242c-3f35-49f9-8cd4-f635f2288ec7. GTM, language keywords, contact changes and Liu photograph restoration verified live. 46 tests, 157 pages, 36 layout checks passed. GA4 account/report verification remains pending. Earlier entries are historical.');fs.writeFileSync(status,st);
console.log('Updated current rules, SEO ledger and verified production evidence.');
