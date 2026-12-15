# Progress

## 2026-12-15 — Bilingual reflections

Based on ea9413f. Added bilingual navigation, separate collection and essay pages, article-level language switching, social images, sitemap entries and regression checks. Released and verified hearing first (241673b), then dirty-work (6a664f0). Matched both Chinese texts to their source Markdown and kept the two translations aligned by section. Switched Vietnamese prose to Times New Roman after mobile review of diacritics.

## 当前交付状态 — 2026-11-27

律所最后发布源码为28ddbb6，Cloudflare版本a28a83a6-9a12-4273-8a33-4cbcbc1be8f5（2026-11-25）；77篇中文连载标题／目录、27篇越南语指南分流、4个服务页交付边界已上线，46项回归、157页SEO及11页×4宽度验收见[SEO.md](SEO.md)。2026-11-26更新的是个人站发布基线和两站定位文档；2026-11-27补齐律所仓库文档、历史验证脚本与内容输入，不重新部署律所网站。

当前规则以[AGENTS.md](AGENTS.md)与[POSITIONING.md](POSITIONING.md)为准。GitHub为maplelaja/HNQD-website，Gitee为SynergyConsulting/hnqd-website。以下记录按历史批次保留，旧的页面数、个人站定位或同步失败提示不代表本次最终状态；GitHub与Gitee main已核对均为完整交付提交54e169894e96cb601907538d4aa1af815b2a80fa（本条为后续文档记录）。


## 2026-11-15 — Vietnamese contact and China network

- Added centralized Vietnamese contact settings, contact/profile QR panels and localized footer email/telephone. Normalized international dialling by dropping the domestic leading zero; retained local number for clarity. Chinese contact unchanged.
- Copied the authorized QR image without image generation, editing or recompression; provided full-resolution link. No claim that the Zalo account or QR scan was tested.
- Official Yinghe page corroborates nearly 500 domestic cooperating firms; copy avoids implying owned branches and explains local coordination for Vietnamese clients. Source: https://www.yinghelawyer.com/institution/277.html.
- All 11 regression tests passed. Live verification and publishing outcome follow in STATUS.md.

## 2026-11-13 — Vietnamese restoration and replacement photo

- Cloudflare production version `6ca1361d-73d4-4ce1-a3a0-a477920ab09f` deployed successfully. Five live pages and replacement-photo SHA-256 verified with `scripts/verify-live-vietnamese.mjs`.

- Restored Franc Liu photograph on all three Vietnamese entry points and expanded the Vietnamese biography using approved experience, education, qualifications and publication information. Chinese profile unchanged.
- Added user-authorized WinGlobal Law Firm Alliance membership copy to Vietnamese home/about and corresponding structured data. No extra alliance size, accreditation or ranking claims.
- Replaced public group-photo bytes with `bank/谭总2.jpg`, retaining source originals. All 10 regression tests pass; targeted live verification includes image-hash comparison.

## 2026-11-13 — Team-page follow-up

- Published Cloudflare version `4ddf12ea-6c4d-476c-99d0-1e5b1edda58f`; live team-page response and all 8 targeted checks passed. Browser visual recheck timed out.

- Applied the exact requested headline wording and added a full Tan Haidong professional card with photograph, expert/adviser role, experience, international-guarantee scope and detail link. Retained the independent-issuer qualification; no client cases or commercial amounts added.
- All 9 regression tests pass, with new assertions for the exact headline, Tan's card, image, business introduction and detail link.

## 2026-11-13 — Bank business, Liu Feng and global GEO

- Read all bank DOCX text and inspected both supplied photos. Created a client-facing international-guarantees service under the existing financing module; excluded client cases, totals, institutional endorsement and outcome promises.
- Corrected old tests that required superseded Shanghai/photograph content; replacement assertions now require the current approved profile and forbid those old details. All original route, article and hidden-profile checks remain.
- Added canonical coverage, normalized production entity identifiers, language-aware navigation and a public `llms.txt` directory. This improves machine readability; no ranking, indexing or AI-citation guarantee is made.
- Local development preview failed on a bundled runtime date mismatch; built-output preview succeeded with assets and was visually checked. All 9 tests passed again after the final layout adjustment.
- Production deployment succeeded: `4f2314e1-fe98-4b7b-94ee-5478cbe9e12d`. All 184 live checks passed. Retained `scripts/preview-built.mjs` as a reproducible local preview alternative.

## 2026-11-10 — Securities and tax legal series

- Repository delivery completed: release-and-verification commit `64a3b9a` pushed successfully to both GitHub and Gitee `main`; Gitee remote HEAD independently matched. Ningbo IT can pull the Gitee mirror.

- Production completed: Wrangler OAuth renewal succeeded and the existing Cloudflare Worker `hnqd-vietnam-law-firm` was deployed to `vietnamlawyers.ai` and `www.vietnamlawyers.ai`, version `d741bfc4-9aca-4a0f-b087-414d73ac07bc`. Live verification on `https://vietnamlawyers.ai` passed all 176 checks: 77 articles, 2 columns, 92 images, sitemap and the 4 hidden-profile URLs (404).
- Earlier publishing checkpoint (resolved): Sites version 4 succeeded, but the formal domain still served the old Worker. Direct deployment above resolved that discrepancy; the stale localhost OAuth error page can be closed.

- Added `/insights/vietnam-securities` (43 articles) and `/insights/vietnam-tax` (34 articles), linked from Insights, with full Markdown-derived text, tables, original references, local images, article metadata, previous/next navigation and sitemap coverage.
- Excluded four internal editing/outline/publication-index files. Held securities chapters 02 and 09 because their sources explicitly require pre-finalization legal verification.
- Original imported Markdown is retained in `content/legal-series/`; source hashes and selection decisions are in `docs/legal-series-import-report.json`. Sources were reproduced, not independently re-certified as current legal advice.
- Build and all 8 regression tests passed, including every new article route, local image existence, sitemap inclusion, unknown-route 404 and continued removal of the two academic profiles. Live checks are reproducible with `node scripts/verify-live-series.mjs`. These are availability/content checks, not a new legal review or visual-layout sign-off.

## 2026-09-28 — Temporarily hide two academic profiles (historical; production completed above)

- Removed public team-listing entries and sitemap entries for Dr. Liao Xiaoying and the Vietnamese Dr. Truong profile (repository route: `zhang-huange`).
- Removed their Chinese and Vietnamese route source files so the four former profile URLs return HTTP 404.
- Added regression coverage for the 404 requirement and the absence of the profiles from the team page and sitemap.
- Re-ran the complete build and regression suite on 2026-09-28: all 7 tests passed, including the four hidden profile-route 404 checks.
- Committed the completed source change as `4f19a15` and synchronized the Gitee mirror.
- GitHub synchronization remains pending because the push could not connect to `github.com:443`.
- Cloudflare production deployment remains pending: the source build completed, but Wrangler could not retrieve an authentication token because its Cloudflare request timed out; browser-control attempts to use the logged-in dashboard also timed out before any production change.
- Restoration requires explicit user authorization and must restore the source pages, appropriate team entries, sitemap routes, and route tests together.

### Follow-up deployment diagnosis

- Re-read PROJECT_CONTEXT.md, STATUS.md, PROGRESS.md and the production configuration. Confirmed Worker `hnqd-vietnam-law-firm` targets `vietnamlawyers.ai` and `www.vietnamlawyers.ai`; the source working tree was clean at the start of the follow-up.
- Direct HTTPS checks outside the sandbox timed out for the Cloudflare dashboard and API. An IPv4-only check also timed out; website DNS resolution timed out. Windows system proxy is disabled and no HTTP_PROXY/HTTPS_PROXY/ALL_PROXY environment settings were found.
- Browser inventory still failed with `nodeRepl.fetch request failed`. External read-only retrieval could not establish the former pages' HTTP status either.
- Deployment remains incomplete. Resume with `npm.cmd run deploy:cloudflare` from the website repository when the workstation can reach Cloudflare; then verify all four profile URLs return 404 and the two team pages and sitemap contain no profile entries. Existing user authorization covers this deployment; no further authorization is required for the same scope.
