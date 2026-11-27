const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'..'),firm=path.join(root,'vietnamlawyers-site/.sites-checkout'),personal=path.join(root,'vietnamlawyer-site/.sites-checkout');const read=p=>JSON.parse(fs.readFileSync(path.join(__dirname,p),'utf8'));
const validation={date:'2026-11-22',firm:{source:'20820f981cd6dceca60392c4dea8698872925c25',cloudflareVersion:'8646cb60-c569-4a26-b8be-1b40dcd5f60c',previousVersion:'8a5af955-d9a5-4b3f-b946-b70f880c1224',tests:43,crawl:read('live/plural-crawl.json'),publicChecks:read('final-public-check.json'),editorIntegration:read('editor-integration.json'),editorBrowser:read('editor-browser.json'),productionLogin:read('editor-production-check.json')},personal:{source:'96603b054782680466eb9d7c166c96afea8690e3',siteVersion:6,deploymentId:'appgdep_6b02e239b14481918ac17ffda4c54e73',tests:9,crawl:read('live/singular-crawl.json')},limitations:['AdSense installation does not establish account approval or regional consent configuration.','No GSC/GA4 performance data.','SEO button generates editable suggestions from source text; it does not use an external AI model or verify facts.','Local test articles were never published to production.']};
fs.writeFileSync(path.join(firm,'docs/seo-validation-2026-11-22-editor.json'),JSON.stringify(validation,null,2));fs.writeFileSync(path.join(personal,'docs/seo-validation-2026-11-22-audience.json'),JSON.stringify(validation.personal,null,2));
const shared=`

## 2026-11-22晚间：客户定位实际落地、AdSense与员工发布入口

**状态：已测试、已发布，并在正式域名复验。** 本节取代此前“定位仅写入文档、实际页面待实施”的当前状态；较早批次保留作历史记录。

### 两站四类受众

- 律所中文继续服务在越南的中国企业家；根描述进一步明确目标客户。律所越南语继续服务需要中国律师的越南企业家，活动稿件按实际语言进入对应栏目。
- 个人英文保持“AI enhanced legal counselor for your business in Vietnam”，首屏明确面向欧洲和北美企业客户。
- 个人越南语首页以AI增强法律顾问方案和客户自主控制数据为中心，主要入口为AI法律方案、数据控制与团队培训；律所和中国签证资料移为辅助资源。Legal FDE、AI方案、数据治理、培训和联系页补充资料范围、访问权限、处理地点、保留、导出及删除要求。具体交付按项目评估，不虚构现成本地部署或零留存能力。
- 这些个性化服务页不再与英文页互标为等价译本；保留独立canonical、语言入口和对应元数据。个人越南语首页搜索标题与摘要同步更新。

### AdSense

- 律所公开页面head加入指定异步脚本，client为ca-pub-6597747524430001，crossorigin为anonymous；157页逐页验证为单次加载。既有ads.txt与所有权meta保留。员工编辑器、私有预览及未发布稿件不加载广告。
- 中文及越南语隐私说明已反映实际加载AdSense、可能涉及Cookie及广告数据处理；员工登录Cookie、上传资料和数据库存储亦已说明。个人网站本批次未加入广告脚本。
- 依据：[Google官方代码位置说明](https://support.google.com/adsense/answer/9274516?hl=en)。代码上线不代表Google已批准网站或一定展示广告；AdSense后台审核、地区投放及适用的认证CMP配置仍需账号管理员确认。GSC、GA4与Windsor状态未改变。

### 员工发布入口

- 律所编辑器位于https://vietnamlawyers.ai/editor，账号editor，密码由负责人提供；代码、文档和GitHub不保存明文密码。云端密钥存储随机盐PBKDF2哈希；登录采用HttpOnly、Secure、SameSite Cookie、8小时会话、登录限流、来源与CSRF校验、服务端退出失效。入口及私有API禁止索引和缓存。
- 支持DOCX／TXT／MD正文导入、粘贴编辑、JPG／PNG／WebP活动照片上传与浏览器压缩。中文自动进入/news，越南语自动进入/vi/tin-tuc；不确定时要求选择。无自动翻译或自动编造事实。
- 保存草稿、预览、SEO优化、发布、撤下均可用。SEO按钮生成可编辑标题、摘要和图片说明；它基于稿件规则处理，不调用外部AI、不核实法律事实、不承诺排名。已发布稿件可再次优化和发布；草稿修改不影响公开快照。
- 新闻页服务端输出正文、自身canonical、社交元数据及NewsArticle。发布与撤下会更新语言目录、公开照片访问和sitemap；多个窗口编辑同稿时拒绝覆盖旧版本。
- Cloudflare R2尚未启用，因此用D1持久保存稿件及压缩照片，不依赖浏览器存储。上传大小、格式、每篇照片数有限制；私有照片需要有效编辑会话，只有公开稿件引用的照片才可匿名读取。没有把客户保密资料上传至外部AI服务。

### 验证与发布证据

- 两站构建和类型检查通过；律所43项、个人9项回归共52项通过。正式公开页面合计187页（律所157、个人30）SEO与内链检查通过。
- 页面定位批次：律所17页×4宽度、个人6页×4宽度正式浏览器检查通过。编辑器补充：本地上传／SEO／带照片预览及4宽度检查通过；正式编辑登录页和两个动态栏目共12组布局及自动可访问性检查通过。自动检查不等于完整无障碍认证。
- 本地真实数据库验证：登录、来源与CSRF保护、未发布稿件和照片不可匿名访问、中文及越南语归类、预览、发布、元数据与站点地图、公开快照隔离、版本冲突、撤下、退出失效均通过。现有越南语DOCX导入得到36111字符，仅用于本地核对。
- 正式账号登录、编辑器访问、广告排除和退出失效验证通过，生产没有测试文章。
- 律所实现：20820f981cd6dceca60392c4dea8698872925c25；Cloudflare版本8646cb60-c569-4a26-b8be-1b40dcd5f60c。此前单独AdSense发布为89d566c、版本8a5af955-d9a5-4b3f-b946-b70f880c1224。
- 个人实现：96603b054782680466eb9d7c166c96afea8690e3；Sites第6版；部署appgdep_6b02e239b14481918ac17ffda4c54e73。两个实现提交均已推送各自GitHub main。

### 后续技能经验

1. 定位文件更新后，要逐项落实首屏、CTA、内容、元数据和跨站分流，不能把“已写文档”当“页面已上线”。
2. 广告从所有权验证升级为真实脚本时，复核head位置、单次加载、隐私事实及私有页面排除；与账号审核／同意平台设置分开记录。
3. 内容管理器必须测试匿名读取、草稿／公开快照隔离、图片权限、并发覆盖、发布及撤下后的sitemap，而不仅看编辑表单能否打开。
4. SEO按钮区分确定性的技术整理、生成式AI、事实核验和人工发布；对图片说明的自动建议保留编辑入口。
5. 托管源码、数据库内容、密码密钥、GitHub以及正式域名属于不同状态。代码回滚不能假定会回滚稿件数据库；密码和会话令牌不得进入SEO记录或测试输出。
6. 本批次预览曾因Cloudflare域名路由产生本地循环、因预览进程锁住构建目录而失败；隔离预览路由并停止持有构建目录的进程后验证。没有把这些本地配置问题写成线上故障。
`;
fs.appendFileSync(path.join(firm,'SEO.md'),shared+'\n员工操作详见[员工动态发布指南](docs/员工动态发布指南.md)；本批次证据见[验收摘要](docs/seo-validation-2026-11-22-editor.json)。\n');
fs.appendFileSync(path.join(personal,'SEO.md'),shared+'\n本仓库证据：[个人定位验收](docs/seo-validation-2026-11-22-audience.json)。员工入口属于[律所仓库](https://github.com/maplelaja/HNQD-website)，使用说明见该仓库docs/员工动态发布指南.md。\n');
for(const repo of [firm,personal]){const p=path.join(repo,'POSITIONING.md');let s=fs.readFileSync(p,'utf8');s=s.replace('本次为定位与维护文档更新，不改页面代码、不重新部署，也不把文档变更记为线上内容已完成调整。此前发布及测试记录继续作为历史证据；个人越南语首屏、主要CTA、栏目排序和数据控制说明按本次新定位逐项复核，仍属于后续页面实施与验收事项。','2026-11-22晚间已将四类客户定位落实到实际页面并完成测试和正式发布。个人越南语首屏、主要CTA、AI方案、数据治理、培训和联系说明已更新；律所链接为辅助分流。后续修改继续遵循本定位，具体证据及仍待后台确认的事项见SEO.md最新批次。');fs.writeFileSync(p,s)}
for(const name of ['PROJECT_CONTEXT.md','STATUS.md']){const p=path.join(firm,name);let s=fs.readFileSync(p,'utf8');const first=s.indexOf('\n');s=s.slice(0,first)+`\n\nLatest release, 2026-11-22 evening: staff editor at /editor, public news at /news and /vi/tin-tuc; source 20820f981cd6dceca60392c4dea8698872925c25, Cloudflare 8646cb60-c569-4a26-b8be-1b40dcd5f60c. AdSense script verified in 157 public page heads; private editor and previews excluded. 43 regression tests passed; credentials stored only as a salted hash in Cloudflare secrets. Personal site audience implementation is also live (Sites version 6). See the latest SEO.md section and docs/员工动态发布指南.md. Entries below describe earlier releases.\n`+s.slice(first);fs.writeFileSync(p,s)}
console.log('Updated SEO records, positioning status, staff guide links and validation evidence.');
