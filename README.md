# 越南和义观达律师事务所官网

本项目为越南和义观达律师事务所的中文、越南语双语核心官方网站，围绕“越南在地能力、中国企业理解与国际化交易视角”组织内容。

## 当前页面

- 首页
- 关于我们
- 专业服务
- 专业团队
- 陈金林律师详细个人实体页
- 张建立律师个人实体页
- 刘锋律师个人实体页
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

<https://vietnamlawyer.ai>

部署命令：

```powershell
npm run deploy:cloudflare
```

`SITE_URL`已配置为上述生产地址，`robots.txt`与`sitemap.xml`会输出该正式基址。`www.vietnamlawyer.ai`、`vietnamlawyers.ai`及`www.vietnamlawyers.ai`均永久跳转到主域名。

## 后续上线事项

请先完成[部署与上线指南](./DEPLOYMENT_GUIDE_zh-CN.md)中的事实核验、越南语复核、域名、隐私及搜索平台配置。
