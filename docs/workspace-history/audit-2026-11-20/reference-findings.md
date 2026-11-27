# 飞书参考文档与本次审计口径

检查日期：2026-11-20（Asia/Saigon）。

## 1. 实际读取范围

已读取用户提供的[《SEO 公益培训（2025.03.22 视频号直播）》](https://my.feishu.cn/wiki/ZY4EwaclyigXNuk1KqicKTuxnhh)，页面显示最近修改为11月16日。Tavily 初次抽取只返回目录、速记卡及前3章开头；随后使用公开浏览器逐段滚动，成功读到第12章与文末。正文采用按需渲染，因此不能把初次抽取不全解释为飞书权限拒绝。

证据：[浏览器滚动文本快照](https://my.feishu.cn/wiki/ZY4EwaclyigXNuk1KqicKTuxnhh)、[最终页面HTML快照](https://my.feishu.cn/wiki/ZY4EwaclyigXNuk1KqicKTuxnhh)、[首次抽取文本](https://my.feishu.cn/wiki/ZY4EwaclyigXNuk1KqicKTuxnhh)。滚动文本含重叠片段，保留原始状态，未伪装成单次完整抓取。

## 2. 参考文档如何用于本次检查

| 飞书章节 | 采用的检查方向 | 对本网站的落实方式 |
| --- | --- | --- |
| 2、4.4、4.5 抓取与网站结构 | 先能发现和读取，再谈搜索表现 | 检查HTTP状态、正文HTML、robots、sitemap、规范网址、可抓取内链；实际收录须用Search Console验证 |
| 4.1 标题、摘要、层级 | 每页明确主题，让搜索者知道页面解决什么问题 | 分别检查中文及越南语的title、描述、H1、首段、服务对象与业务地点是否一致 |
| 4.2 内容说明、8.2/8.4 关键词树与落地页 | 从用户任务组织内容与服务 | 建立“语言—用户—需求—落地页”映射；首页、服务页、知识文章分工；同一搜索意图的近义词集中在一个好页面 |
| 4.6 多语言 | 各语言按当地用户问法创作 | 中文服务中国企业在越南经营；越南语服务越南企业对接中国法律事务；不强制两版逐字翻译或同样篇数 |
| 6 外链 | 建立相关、真实的外部认可 | 优先律师协会、商会、合作机构、活动报道与有原创价值的实务资料；先核对现有来源，不凭页面宣称“没有外链” |
| 7 用户体验 | 用户能完成实际任务 | 检查手机阅读、菜单、语言切换、联络方式、咨询准备材料、服务流程及预期管理 |
| 9 AI搜索、12 持续检查 | 信息清楚、可信、可复核 | 文章提供简明答案、适用条件、官方依据、作者/复核人与日期；以咨询质量衡量，不承诺被AI引用 |

## 3. 不宜直接照搬的规则

下表是对参考资料的适用性校正，不是本网站已存在的缺陷。

| 参考资料中的概括 | 本次采用的口径与官方依据 |
| --- | --- |
| 前端JavaScript正文或链接无法被搜索读取 | Google可以执行JavaScript，并在渲染后提取内容和链接。服务端直接提供正文仍有速度和兼容优势；应实测，而不能仅凭框架判定不可收录。[Google：JavaScript SEO基础](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| 固定关键词密度和最低字数 | 不以3%—5%密度或600词门槛验收。判断是否自然完整地解决用户问题；重复关键词可能构成堆砌，Google没有偏好的统一字数。[有帮助的内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)、[垃圾内容政策](https://developers.google.com/search/docs/essentials/spam-policies#keyword-stuffing) |
| 每个词各建一页，再复制多个网站 | 应按不同需求建页，近义查询不必各建薄页。Google可理解同页与多种相关查询的关系；大量相似入口页可能成为门页滥用。[SEO入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide#expect-search-terms)、[门页政策](https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse) |
| robots屏蔽叠加noindex是双保险 | 若屏蔽抓取，爬虫可能读不到noindex。需要排除索引的公开页应允许爬虫读取其noindex；后台隐私内容应以登录权限控制。[Google：禁止索引](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| 外链决定前十、用户体验决定具体名次 | 作为工作分类有启发，但不能当作已证实的排名公式或名次保证。Google使用多个系统；链接分析只是其中一部分。[Google：排名系统指南](https://developers.google.com/search/docs/appearance/ranking-systems-guide) |
| 买链、评论留链或批量渠道提交可直接复制 | 本次不建议以操纵排名为目的的购买、交换或自动化外链；有商业安排的链接应正确标注。律所应获得与业务和执业背景相关的真实引用。[Google：链接垃圾政策](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) |
| AI内容只要面向爬虫且结构清晰即可 | 内容应首先帮助用户，尤其法律内容要有人复核、来源和适用边界；大量低价值页面会触及规模化内容滥用政策。[有帮助的内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)、[规模化内容政策](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content) |
| 翻译或AI生成本身必然导致处罚 | 关键在内容价值、可靠性与生成目的，不能把技术手段本身当处罚结论。本站应保留两类客户不同需求的独立内容，补充当地表达和专业复核。[垃圾内容政策](https://developers.google.com/search/docs/essentials/spam-policies)、[有帮助的内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| 域名包含关键词就有稳定优势 | Google会考虑域名中的词，但也专门限制完全匹配域名获得过多权重；不建议为了关键词迁移现有品牌域名。[Google：完全匹配域名系统](https://developers.google.com/search/docs/appearance/ranking-systems-guide#exact-match-domain-system) |
| 等流量达到某门槛再做转化 | 这是工具/广告站经验，不能直接套到律所。高价值咨询量少也应从一开始保证联系人、委托边界与后续流程清楚。此项为针对法律服务商业模式的审计判断。 |

## 4. 双语言特别规则

1. 使用不同网址分别承载中文与越南语，并提供可操作的语言切换。Google建议避免自动语言重定向；本站若按既有需求仅对入口做自动识别，仍应确保各深层URL可直接访问、搜索抓取不依赖Cookie和浏览器语言。不能将已获用户要求的功能简单列为必须删除的缺陷。[Google：多地区与多语言网站](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
2. hreflang只应声明同一内容的语言/地区变体，不应把投资越南与追讨中国货款等不同任务硬配为翻译。真正对应的页面应自引用并双向互指，使用完整网址；无对应内容时保留普通语言导航即可。这是根据官方“同一内容本地化变体”定义对本站作的应用判断。[Google：本地化页面版本](https://developers.google.com/search/docs/specialty/international/localized-versions)
3. lang属性有助辅助技术及浏览器，不等于Google识别语言的全部依据。正文、导航、标题及摘要应保持当地语言一致，避免越南语正文配中文标题。[Google：多语言网站](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites#make-sure-the-page-language-is-obvious)
4. 法律信息的可信度优先于数量。作者和复核律师、执业背景、官方法源、更新时间与适用范围应方便读者核查；不以虚构案例或未核实资质增加可信度。[Google：以用户为中心的内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
5. GEO可围绕可抓取、可理解、有来源的内容开展；Google AI Overviews/AI Mode没有额外的特殊技术接入要求。结构化数据应与可见正文一致；不能保证引用或排名，也不能把Google原则自动推广成所有AI产品的规则。[Google：AI功能与网站](https://developers.google.com/search/docs/appearance/ai-features)

## 5. 报告证据界限建议

- 线上抓取可证明当时页面、链接及元数据的状态，不能代替Google实际索引或排名数据。
- 未连接Search Console、分析平台或外链工具时，流量、CTR、平均排名、询盘转化率、有效外链数量应列为待测，不填推测数值。
- 推荐使用“观察—影响—建议—优先级—验收”的格式；区分当前缺陷、进一步优化机会和需后台数据确认的事项。
- 参考文档主要围绕工具站和广告变现。最终目标应调整为两种语言各自的合格咨询和可信专业服务呈现，而非单纯增加页面和流量。
