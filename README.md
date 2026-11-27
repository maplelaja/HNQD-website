# vietnamlawyers.ai — 越南和义观达律师事务所网站

中文服务在越南的中国企业家；越南语服务需要中国律师的越南企业家。两个频道按不同客户需求组织，不是全站互译。

- 正式网站：[vietnamlawyers.ai](https://vietnamlawyers.ai)
- GitHub：[maplelaja/HNQD-website](https://github.com/maplelaja/HNQD-website)
- Gitee：[SynergyConsulting/hnqd-website](https://gitee.com/SynergyConsulting/hnqd-website)
- 开始维护先读：[AGENTS.md](AGENTS.md)、[POSITIONING.md](POSITIONING.md)、[SEO.md](SEO.md)。最新定位以2026-11-26确认内容为准。

## 构建与检查

Node.js >=22.13.0；使用package-lock.json锁定依赖。从仓库根目录执行：

~~~sh
npm ci
npm run build
node node_modules/typescript/bin/tsc --noEmit
node --test tests/*.test.mjs
~~~

日常开发用npm run dev。部署到Cloudflare的步骤、数据库与密钥要求见[部署与上线指南](DEPLOYMENT_GUIDE_zh-CN.md)。源码包含可直接构建的导入内容，构建不依赖原电脑上的Word、外部稿件目录或工作区脚本。

## 项目内容

| 目录／文档 | 用途 |
| --- | --- |
| app、components、lib | 中文／越南语页面、SEO、导航与共享逻辑 |
| content、public | 已导入的连载、指南、图片和公开静态文件；含ads.txt |
| worker、migrations | 正式域名路由、员工编辑器、公开动态与D1结构迁移 |
| tests、scripts、build | 回归测试、内容导入、图片优化及构建支持 |
| docs | 发布、验收、员工操作、AdSense及SEO记录 |
| [工作区归档](docs/workspace-history/README.md) | 补充审计报告、历史实施／验证脚本、JSON证据与截图；保留原始运行环境说明 |
| [内容来源](docs/content-sources/README.md) | 已发布越南语指南的输入稿件；当前构建使用content中的审定导入结果 |

最后一次律所网站发布为2026-11-25 P2批次，运行源码28ddbb6，Cloudflare版本a28a83a6-9a12-4273-8a33-4cbcbc1be8f5；详细检查范围见[验收记录](docs/seo-validation-2026-11-25-p2.json)。2026-11-27本次工作只整理仓库和文档，不重新部署网站。

员工入口为/editor，说明见[员工动态发布指南](docs/员工动态发布指南.md)。员工稿件、照片和会话在D1数据库中，Git仓库不是数据库备份。密钥与本地.dev.vars、依赖缓存和构建产物不纳入同步。

个人网站vietnamlawyer.ai独立维护于[franc-liu-website](https://github.com/maplelaja/franc-liu-website)。本仓库的旧说明保存在[历史README](docs/history/2026-11-27-before-README.md)，其中人员、页面数量或旧定位不得覆盖最新维护要求。
