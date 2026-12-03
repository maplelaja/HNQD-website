# 律所网站构建、部署与维护

更新日期：2026-12-03（Asia/Saigon）。生产站为https://vietnamlawyers.ai，实际托管为Cloudflare Worker hnqd-vietnam-law-firm；.openai/hosting.json中的Sites项目仅为历史记录，不是正式域名发布目标。

## 一、干净环境构建

1. 拉取GitHub或Gitee的main。先阅读AGENTS.md、POSITIONING.md和SEO.md，确认目标是复数域名律所站。
2. 安装Node.js >=22.13.0，运行npm ci。不要随意重新生成package-lock.json。
3. 运行npm run build、node node_modules/typescript/bin/tsc --noEmit、node --test tests/*.test.mjs。回归依赖构建后的dist/server/index.js，应先构建。
4. npm run dev用于开发；scripts/preview-built.mjs用于已构建页面的本地预览。浏览器辅助检查的历史脚本另见docs/workspace-history，可能需调整机器路径和端口。

网站构建以content内的已导入JSON及public图片为输入。scripts/import-legal-series.mjs中的旧稿件路径属于历史导入环境，不是构建依赖；重新导入须先配置真实来源并复核作者、日期和全文保留。越南语指南输入见docs/content-sources，但不能未经复核用旧原稿覆盖后续编辑成果。

## 二、生产发布

确认Cloudflare授权属于目标账户，并检查wrangler.jsonc中的Worker名、域名、SITE_URL、D1绑定。构建和验收通过后：

~~~sh
node node_modules/wrangler/bin/wrangler.js deploy --config dist/server/wrangler.json
~~~

该配置由构建生成，包含服务端与静态资源。不能仅上传dist/client；动态新闻、SSR和编辑器需要Worker。发布后核对正式域名，不用历史Sites地址代替验收。记录源码提交、Cloudflare版本与验收日期。

## 三、数据库与员工账号

- 当前D1绑定为EDITOR_DB，数据库hnqd-editor；结构迁移在migrations。员工稿件、压缩照片、草稿及会话不是源码文件。
- 现有生产库不得重置。迁移前检查已应用状态，必要时按Cloudflare流程备份。2026-12-03的0002_editor_roles.sql只新增会话角色表，不修改文章或旧会话表。它兼容旧Worker，须先应用再部署新Worker；新代码保留没有角色记录的旧editor会话权限。当前迁移通过d1 execute --file执行，核对实际表结构，不假设d1_migrations记录完整。
- 密钥EDITOR_PASSWORD_HASH用于editor，VNWRITER_PASSWORD_HASH用于vnwriter。格式和算法见worker/editor.ts，使用随机盐PBKDF2。管理员可从仓库根目录执行node scripts/set-editor-password.cjs vnwriter，按隐藏输入提示设置；editor替换参数即修改原账号。不能将密码、密钥或生产哈希写入Git或命令行参数。
- 本地.dev.vars仅用于开发并被忽略。云端凭据、D1实际内容需要管理员单独移交；复制Git仓库不会复制员工密码或已发布动态。
- 员工使用方式见[员工动态发布指南](docs/员工动态发布指南.md)。
- 越南语入口/vi/editor，越南语指南见[Hướng dẫn biên tập](docs/huong-dan-bien-tap-tieng-viet.md)。后台单篇导出是当前草稿的HTML／Markdown／JSON，不替代D1完整备份。vnwriter权限覆盖所有动态栏目的越南语稿件，不是仅本人创建的稿件。

## 四、发布验收

- 中文及越南语首页、服务、团队、联系、连载／指南、动态目录返回正确内容；中文／越南语服务对象保持区别。
- 核对sitemap、robots、canonical、语言信息、标题／摘要、结构化数据、内部链接及手机导航。历史157页包含当时的公开页面，员工后续发布新闻后数量可变化。
- 联系标题并列陈金林和刘锋；AI解决方案栏目只提供用户指定邮件；刘锋授权照片正常显示。
- 广告代码仅公开页面加载；ads.txt返回正确纯文本。AdSense后台状态另行确认，不因部署成功认定获批。
- 编辑器、私有预览及未发布稿件保持访问控制和禁止索引；生产不发布测试文章。
- 更新SEO.md并使用原工作区seo-p1-2026-11-20/sync-seo-document.cjs同步工作区阅读副本，再提交两端仓库。

## 五、同步与交接

GitHub：https://github.com/maplelaja/HNQD-website；Gitee：https://gitee.com/SynergyConsulting/hnqd-website。两端以同一main提交为交付目标，先检查远端是否存在独立修改，再正常推送，不强制覆盖远端。

宁波官网集成另见[子目录集成说明](NINGBO_SUBDIRECTORY_INTEGRATION_zh-CN.md)。既有隐私／条款、证照与法源说明随页面维护；需要外部核验的事实继续见SEO待办，不在部署过程中自行补造。

初始2026年7月指南保存在[历史说明](docs/history/2026-11-27-before-DEPLOYMENT_GUIDE_zh-CN.md)，其中14页、广告未加载等描述仅对应当时版本。
