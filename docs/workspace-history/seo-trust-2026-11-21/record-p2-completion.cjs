const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const firm = path.join(root, 'vietnamlawyers-site/.sites-checkout');
const personal = path.join(root, 'vietnamlawyer-site/.sites-checkout');
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const sites = [
  {repo: firm, site: 'firm', domain: 'https://vietnamlawyers.ai', source: '28ddbb630c29675bbe2309823f509f905352eb30', deployment: 'a28a83a6-9a12-4273-8a33-4cbcbc1be8f5', tests:46, crawl:read('live/plural-crawl.json'), browser:read('p2-browser-live-firm.json')},
  {repo: personal, site: 'personal', domain: 'https://vietnamlawyer.ai', source: '4b29148a86ce68ef20cf8146aae571711b976aa6', deployment: 'appgdep_6b069e45b3988191b8fdd5fef5047988', version:'appgprj_6a78beb162d8819199a491108252fe92~appgver_567f2db6e6748191827a19abd01fe3c5', tests:11, crawl:read('live/singular-crawl.json'), browser:read('p2-browser-live-personal.json')}
];
for(const {repo,...evidence} of sites){
  if(!evidence.crawl.passed || !evidence.browser.passed) throw Error('Live checks failed');
  fs.writeFileSync(path.join(repo,'docs/seo-validation-2026-11-25-p2.json'), JSON.stringify({...evidence, date:'2026-11-25', timezone:'Asia/Saigon', buildPassed:true, typecheckPassed:true, previewPassed:true, limitations:['Automated accessibility checks are not full accessibility certification.','No verified GSC/GA4 report or real-user Core Web Vitals baseline.','Editorial update date is not a fresh legal-source verification date.','AdSense account approval remains unresolved.']},null,2)+'\n');
}
const common = `
### 尚未完成的优先项与依赖

| 优先级／原编号 | 当前状态 | 下一步及所需证据 |
| --- | --- | --- |
| P1／S-03 搜索及有效咨询基线 | 部分完成 | 律所GTM已安装且此前观察到分析请求，但未核验GA4属性、报表及有效咨询事件；GSC／Windsor连接仍未成功确认。个人站未新增统计。需实际后台访问及正确属性信息，不能猜测ID或以请求成功代替数据验收 |
| P2／ZH-05 专业身份外部佐证 | 部分完成 | 已有真实律师／律所证照及双语说明；仲裁员、协会等外部名册须逐项找到可核验来源 |
| P2／VI-05、VI-06 接洽细节 | 部分完成 | 已有电话、邮箱及Zalo二维码；本人接待语言、责任分工、响应时间、准确办公室地图及Zalo直达链接仍需真实资料确认，不自行承诺或猜测链接 |
| P2／VI-07 内容持续复核 | 持续维护 | 团队信息已做对外整理；越南语法律表述及原始法源仍需专业复核，不将本轮页面整理记为全文法律审查 |
| P2／S-04 真实性能 | 实验室布局检查通过，真实用户指标待测 | 本轮不等于已取得第75百分位LCP／INP／CLS；没有真实用户数据，不宣称CWV达标 |
| P3／S-05、S-06 | 持续维护 | 真实外部引用、自然链接与索引监测；定期复查canonical和实际译本关系，维持两站越南语独立定位 |
| AdSense账户处理 | 等待具体字段／处理路径 | Feedback及社区帖均为用户确认已提交；无回复、受理回执或获批证据，不能用SEO上线替代账户修正 |

### 后续SEO技能可复用规则

1. 开始时读取AGENTS.md、POSITIONING.md和SEO.md；把域名、语言、目标读者、需求与主要咨询动作作为独立验收项。
2. 法律长文改标题时保留原稿、作者及法源口径；页面编辑日、法律核验日分别存储，不刷新旧法源日期制造时效性。
3. 先用已有h2生成原生可折叠目录，再验证唯一锚点、键盘访问、固定页头遮挡、手机布局及无JavaScript读取。修改导入HTML后，应检验除导航属性外正文仍完整。
4. 服务页明确拟交付内容、边界和费用影响因素；没有真实授权案例时只使用明确标注的假设情景。普法个人指南与企业业务咨询分流。
5. AI数据控制逐项区分客户要求、项目可选方案和已验证功能；导航、元数据及联系页必须使用同一定位。
6. 分别保存实现提交、构建测试、生产版本、正式域名验收与GitHub同步记录。自动检查通过不等于排名提升、账户获批或全面无障碍认证。
`;
const firmSection = `
## 2026-11-25：剩余SEO事项按优先级实施（P2批次）

**状态：已测试、已上线，并通过两站正式域名复验。** P1中需要后台数据的S-03继续标为部分完成；本轮先处理无需新增账户资料即可落地的内容、阅读及咨询路径优化。四类受众保持POSITIONING.md定义。

### 律所中文与越南语实际变更

- ZH-06：77篇中文连载搜索标题、H1与结构化数据同步明确越南地域及文章主题，保留原章节标题。税法第九章和证券第一章改为明确任务／主题标题；原作者和全文保留，不重新编造法律结论。
- ZH-07：77篇长文加入可折叠章节目录、唯一锚点、键盘焦点及页头滚动间距；在原有任务目录与搜索基础上改善阅读。连载页说明中文读者为在越南经营或准备投资的中国企业家。
- VI-03：27篇中国指南保留原文，17篇一般个人／生活指南补充普法与接洽范围提示，10篇企业相关指南继续链接中国律师企业业务。避免把每篇赴华个人指南都暗示为已承接的企业法律服务。
- VI-04：4个中国业务服务页分别增加拟交付成果、服务边界、明确标注的假设情景、分阶段协作及费用影响因素；不虚构成功案例、固定报价或结果保证。
- 更正连载目录的联系措辞为陈金林、刘锋；保持刘锋授权照片及既有AI邮件栏目。更新实际变更页面的sitemap日期，法律核验日期保持原口径。

### 个人网站同步优化

- 英文继续面向欧美客户的越南业务；越南语导航优先AI法律方案、客户数据控制及培训，律所转介仍作辅助资源。
- 英越联系页加入直接邮件入口；28个详情页补充语义化面包屑及BreadcrumbList，适用长页加入原生目录，咨询按钮按页面需求引导。
- 10个重点页面补充任务明确的搜索摘要，越南语联系页及Legal FDE标题更清楚地表达AI法律顾问方案与数据控制。所有数据控制表述仍以项目评估和约定为准。

### 验证与发布

- 两站构建及TypeScript通过；律所46项、个人11项回归通过。修改前线上基线、修改后预览及发布后正式检查分别执行。
- 正式域名157个律所页面及30个个人页面合计187页SEO／内链检查通过；律所117个Article标记保留。19个代表页面×1440／768／390／320宽度，共76组布局检查通过；自动可访问性与页面脚本检查未发现错误。两站各抽查一页禁用JavaScript，正文及目录仍可用。正式截图已人工查看。
- 律所实现提交28ddbb630c29675bbe2309823f509f905352eb30；Cloudflare生产版本a28a83a6-9a12-4273-8a33-4cbcbc1be8f5。
- 个人实现提交4b29148a86ce68ef20cf8146aae571711b976aa6；Sites第7版，部署appgdep_6b069e45b3988191b8fdd5fef5047988。两个实现提交已推送GitHub main；本节属于随后的文档记录，不能把文档提交写成新的运行版本。
- [本仓库验收证据](docs/seo-validation-2026-11-25-p2.json)。工作区保留p2-browser.cjs、crawl-both.cjs、构建日志及预览／正式截图，位于seo-trust-2026-11-21目录。
- GitHub：[律所HNQD-website](https://github.com/maplelaja/HNQD-website)、[个人franc-liu-website](https://github.com/maplelaja/franc-liu-website)。

### AdSense域名疑问专项澄清

用户询问vietnamlawyers.ai是否因“范围太大”而被认定dishonest。再次核对[Google Dishonest declarations政策](https://support.google.com/publisherpolicies/answer/11037245?hl=en)：该页要求发布商个人／付款资料、网站声明（包括ads.txt）及广告请求资料准确完整，没有列出“地域＋lawyers域名过宽即违规”的规则。结合用户截图中Check account information，目前没有证据将域名当作拒批原因，也没有据此改域名。具体错误字段仍待Google说明；公开的律所、律师身份及实际服务范围继续保持准确。
`;
const personalSection = `
## 2026-11-25：P2咨询路径、阅读与搜索摘要优化

**状态：已测试并上线，正式vietnamlawyer.ai复验通过。** 四类受众继续按POSITIONING.md维护，个人越南语主线为AI法律顾问方案及客户自主控制数据，律所转介为辅助。

- 越南语导航将AI法律方案、数据控制及培训排在前面；联系页和Legal FDE标题／搜索信息明确当前定位。5个英文、5个越南语重点页提供针对实际任务的独立描述。
- 英越联系页新增直接发送邮件给Franc Liu的入口，页脚提供相同联系渠道，保留LinkedIn辅助入口。提醒先描述需求，待约定接收方式后再提交敏感资料。
- 28个详情页新增可见面包屑与对应BreadcrumbList；有多个内容章节的页面提供可折叠目录、可聚焦锚点与滚动间距。详情页的后续按钮与当前咨询需求匹配。
- 数据控制仍按方案评估和约定表达，不宣称已有本地部署、零留存或未经验证的安全认证。本批次未新增广告或分析追踪。
- 构建、TypeScript及11项回归通过。30页正式SEO／内链检查通过；8个代表页面×4种宽度共32组布局、自动可访问性和脚本检查通过；另有一页禁用JavaScript检查通过。预览也已验收，正式截图人工查看。
- 实现提交4b29148a86ce68ef20cf8146aae571711b976aa6已同步Sites源码及[GitHub main](https://github.com/maplelaja/franc-liu-website)。Sites第7版：appgprj_6a78beb162d8819199a491108252fe92~appgver_567f2db6e6748191827a19abd01fe3c5；生产部署appgdep_6b069e45b3988191b8fdd5fef5047988。
- [本仓库验收证据](docs/seo-validation-2026-11-25-p2.json)。律所同期上线77篇标题／目录、27篇指南分流及4个服务页交付边界；详见[律所SEO记录](https://github.com/maplelaja/HNQD-website/blob/main/SEO.md)。
`;
for(const [repo,section] of [[firm,firmSection],[personal,personalSection]]) {
  const target=path.join(repo,'SEO.md');
  let text=fs.readFileSync(target,'utf8');
  if(text.includes(section.slice(1,45))) throw Error('Already recorded');
  text=text.replace('更新日期：2026-11-22（Asia/Saigon）','更新日期：2026-11-25（Asia/Saigon）');
  fs.writeFileSync(target,text+section+common);
}
const audit=path.join(root,'vietnamlawyers.ai_中越文SEO审查与改进清单_2026-11-20.md');
let text=fs.readFileSync(audit,'utf8');
text=text.replace('执行状态更新：2026年11月22日（越南时间；P1保持，补充证照、内容与双站优化）','执行状态更新：2026年11月25日（越南时间；P1保持，补充P2实际发布与剩余依赖）');
const update=`## 1.0 最新执行状态（2026-11-25，覆盖后文历史状态）

9项P1中8项已上线，S-03部分完成：律所GTM已安装，但GSC／GA4有效报表及咨询基线尚未核验。本轮两站部署并验收，律所46项、个人11项回归通过，正式187页SEO与内链、19页×4宽度布局通过。此前分日期记录继续保留，不能把旧待办当作当前页面状态。

| 原编号 | 当前执行状态 |
| --- | --- |
| ZH-05 | 律师与律所证照已补齐；协会／仲裁等外部名册佐证仍待核验 |
| ZH-06 | 已上线：77篇标题加入越南地域／主题，原稿标题和作者保留 |
| ZH-07 | 已上线：既有任务目录及搜索之外，77篇增加可折叠目录与键盘锚点；持续法律复核另行处理 |
| VI-03 | 已上线：27篇指南按一般普法或企业需求区分咨询范围，17篇个人类另加边界提示 |
| VI-04 | 已上线：4个中国业务服务页补充拟交付、边界、假设情景、阶段及费用因素 |
| VI-05、VI-06 | 部分完成：接待语言／响应承诺、准确地图和Zalo直达链接须进一步核实 |
| VI-07、S-04 | 持续复核：内容法律审查与真实用户性能证据尚不齐全 |
| S-05、S-06 | 持续维护真实引用、索引及语言关系；本轮canonical／内链检查通过 |

个人网站另完成AI与数据控制导航、直接邮件、28页面包屑、长页目录和10页任务摘要。完整变更、生产版本、测试边界和AdSense等待状态见[SEO执行记录](SEO.md)。

`;
text=text.replace('## 1.1 当前执行状态（2026-11-21）', update+'## 1.1 历史执行状态（2026-11-21）');
fs.writeFileSync(audit,text);
console.log('Recorded P2 deployment, evidence and prioritized remaining work.');
