# vietnamlawyers.ai — 律所网站

## 当前定位与维护入口

中文服务在越南的中国企业家；越南语服务需要中国律师的越南企业家。两个频道按不同客户需求组织内容。

2026-11-22用户确认的完整要求见 [POSITIONING.md](../../POSITIONING.md)。开始任何维护前阅读 [AGENTS.md](../../AGENTS.md)，实施和发布状态见 [SEO.md](../../SEO.md)。以下保留原有技术说明；原模板描述不构成业务定位或功能已经启用的证明。

---

# 越南和义观达律师事务所官网

本项目为越南和义观达律师事务所的中文、越南语双语核心官方网站，定位为“企业家的越南拓展顾问”，围绕越南在地能力、中国企业理解、国际化交易视角与学术支持组织内容。

## 当前页面

- 首页
- 关于我们
- 专业服务
- 专业团队
- 陈金林律师详细个人实体页
- 张建立律师个人实体页
- 刘锋律师个人实体页
- 张黄娥律师、法学博士与廖晓颖博士学术支持页
- 越南语首页及陈金林、刘锋律师越南语页
- 洞察中心
- 两篇首发GEO文章
- 联系页
- `robots.txt`与`sitemap.xml`

## 内容原则

- 不使用“唯一”“第一”“仅有四家”等缺乏稳定公开核验口径的表述。
- 律所实体、地址、团队配置、资格和机构关系在公开发布前逐项确认。
- 法律规则、实务解释和专业判断分开表达。
- 首次联系不收集机密文件或附件。
- 不在网站、元数据或附件中披露报价、成本、费率、预算、佣金、折扣或付款安排。
- 中文以陈金林律师为主要专业人物，张建立律师适度呈现，刘锋律师降低曝光并明确其中国执业机构。
- 团队页将律师服务团队与学术支持分开呈现，不以人员“新增”或近期变动作为宣传点。
- 越南语兼顾陈金林律师与刘锋律师。
- 英文律所页面暂不建设；刘锋律师的英文页面留待其个人品牌与GEO项目实施。

## 本地运行

项目使用Node.js 22或以上版本。

Windows PowerShell：

```powershell
$env:WRANGLER_LOG_PATH='.wrangler/wrangler.log'
npx vinext dev
```

构建：

```powershell
$env:WRANGLER_LOG_PATH='.wrangler/wrangler.log'
npx vinext build
node --test tests/rendered-html.test.mjs
```

## 公网部署

当前Cloudflare Workers公开地址：

<https://vietnamlawyers.ai>

部署命令：

```powershell
npm run deploy:cloudflare
```

`SITE_URL`已配置为上述生产地址，`robots.txt`与`sitemap.xml`会输出该正式基址。`www.vietnamlawyers.ai`永久跳转到主域名。个人站使用独立域名`vietnamlawyer.ai`，不属于本项目的路由或跳转范围。

## 后续上线事项

请先完成[部署与上线指南](../../DEPLOYMENT_GUIDE_zh-CN.md)中的事实核验、越南语复核、域名、隐私及搜索平台配置。
