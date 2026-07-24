# 越南和义观达律师事务所官网

本项目为越南和义观达律师事务所的中文首版官方网站，围绕“越南在地能力、中国企业理解与国际化交易视角”组织内容。

## 当前页面

- 首页
- 关于我们
- 专业服务
- 专业团队
- 刘锋律师个人实体页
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

## 上线前

请先完成[部署与上线指南](./DEPLOYMENT_GUIDE_zh-CN.md)中的事实核验、越南语复核、域名、隐私及搜索平台配置。

