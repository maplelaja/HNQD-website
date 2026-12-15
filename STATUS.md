# Status

## 2026-12-15 — Bilingual reflections

Cloudflare Worker hnqd-vietnam-law-firm: initial 8303a6b0-d4c4-419f-90d7-a8ee7b488631, first release 5cf58335-c737-4d66-bab7-60259158ff7e, second release cef7b81d-9f17-4062-91ab-fe195db7c532. See SEO.md for production checks. No editor or database changes.

## 当前交付状态 — 2026-11-27

律所最后发布源码为28ddbb6，Cloudflare版本a28a83a6-9a12-4273-8a33-4cbcbc1be8f5（2026-11-25）；77篇中文连载标题／目录、27篇越南语指南分流、4个服务页交付边界已上线，46项回归、157页SEO及11页×4宽度验收见[SEO.md](SEO.md)。2026-11-26更新的是个人站发布基线和两站定位文档；2026-11-27补齐律所仓库文档、历史验证脚本与内容输入，不重新部署律所网站。

当前规则以[AGENTS.md](AGENTS.md)与[POSITIONING.md](POSITIONING.md)为准。GitHub为maplelaja/HNQD-website，Gitee为SynergyConsulting/hnqd-website。以下记录按历史批次保留，旧的页面数、个人站定位或同步失败提示不代表本次最终状态；GitHub与Gitee main已核对均为完整交付提交54e169894e96cb601907538d4aa1af815b2a80fa（本条为后续文档记录）。


Latest release: 2026-11-25, source 435125dc0e7b163f1cd823ef70f1fe3fd69a7838; Cloudflare 4b59242c-3f35-49f9-8cd4-f635f2288ec7. GTM, language keywords, contact changes and Liu photograph restoration verified live. 46 tests, 157 pages, 36 layout checks passed. GA4 account/report verification remains pending. Earlier entries are historical.

Latest release, 2026-11-22 evening: staff editor at /editor, public news at /news and /vi/tin-tuc; source 20820f981cd6dceca60392c4dea8698872925c25, Cloudflare 8646cb60-c569-4a26-b8be-1b40dcd5f60c. AdSense script verified in 157 public page heads; private editor and previews excluded. 43 regression tests passed; credentials stored only as a salted hash in Cloudflare secrets. Personal site audience implementation is also live (Sites version 6). See the latest SEO.md section and docs/员工动态发布指南.md. Entries below describe earlier releases.


Latest completed release: 2026-11-22. Source `7841c92789a26f56e957b737a5ab03bd59b52baa`; Cloudflare `4fd65a21-afc1-4169-808c-387795c6956f`. 155 sitemap pages, 117 complete Article records; 39 tests and 17 pages × 4 live browser widths passed. Credentials, four policy pages, AdSense verification configuration, Chinese practical resources and an eight-part Vietnamese China work-permit series are live. Full scope, limits and linked personal-site release: `SEO.md` sections 11–12. Earlier entries below are historical.

## Chinese and Vietnamese P1 SEO release — 2026-11-21

- Published and verified eight P1 items from the 2026-11-20 audit; S-03 remains pending because GSC/GA4 data and a completed Windsor connection are unavailable. User-confirmed authors are reflected in visible content and Article metadata. See `SEO.md` for the complete historical action log and execution evidence.
- Implementation `4293e0d5c66b86b04addc3ea40a9fe1e7f6b0251` is on GitHub main. Production Cloudflare version `1dd87b49-f44b-4c9f-be94-46be1f3c7d5c`, deployed 2026-11-21 13:11:27 Asia/Saigon; previous version `1ef3c241-b52a-47bd-a6a2-a23e45119fe8` retained as rollback reference.
- Build, TypeScript and 36 regression tests passed. Formal-domain verification: 137 unique pages (97 Chinese, 40 Vietnamese), 109 Article objects with no missing authors/images, original bodies preserved across all 77 series articles, confirmed attribution/dates across 27 Vietnamese guides, 184 series/resource/hidden-route checks. Preview and production each passed 19 pages × 4 viewport widths, automatic accessibility checks, mobile navigation and four no-JavaScript journeys. Both contact telephone actions fit within 320×568 first screens.
- These checks establish publication and functionality, not search rankings, Google indexing, legal re-review or consultation growth. P2/P3 work is not marked complete.

## Vietnamese contact and China network — 2026-11-15

- Live verification passed for six pages and Zalo image SHA-256 (`scripts/verify-live-contact.mjs`). Vietnamese contacts now use Luật sư Phong, Franc.f.LIU@gmail.com and +84396317185; Chinese contacts unchanged. QR matches the user original; no Zalo account/scan test performed.
- Vietnamese home/about describe nearly 500 cooperating firms in China and cross-China service coordination, supported by https://www.yinghelawyer.com/institution/277.html. No implication of 500 owned branches.
- All 11 regression tests passed. Cloudflare deployment completed, version `8ee98238-3105-4651-83cf-41ecf1360ef2`, and formal-domain content verified live. GitHub and Gitee both received release `bb1a463`; the earlier GitHub connectivity backlog is resolved.

## Vietnamese restoration and image replacement — 2026-11-13

- Release source `647881b` synchronized to Gitee. GitHub push failed twice with connection reset; GitHub synchronization remains pending and must not be reported as complete.

- Published Cloudflare version `6ca1361d-73d4-4ce1-a3a0-a477920ab09f`: Franc Liu photo restored across Vietnamese home/team/profile, fuller Vietnamese biography, and WinGlobal Law Firm Alliance membership on Vietnamese home/about. Chinese profile unchanged.
- Replaced the former Tan group photo with `bank/谭总2.jpg`. Local binary comparison and live SHA-256 comparison passed; original source files preserved.
- All 10 regression tests and targeted verification of five live pages passed. No fresh browser-layout sign-off in this update; prior browser connection timed out.

## Team-page follow-up — 2026-11-13

- Published the exact revised headline and Tan Haidong's full photo/biography/international-guarantee business card on `/team`.
- Cloudflare version `4ddf12ea-6c4d-476c-99d0-1e5b1edda58f`; all 9 regression tests passed and formal-domain HTTP 200 plus all 8 targeted content checks passed (`scripts/verify-live-team.mjs`). Browser visual recheck timed out; no visual sign-off is claimed for this follow-up.

## Bank services and GEO — 2026-11-13

- Implemented international guarantees service, Tan Haidong biography and two authorized photographs; linked from home, services and team. Omitted sensitive client/transaction details and unsubstantiated approval claims.
- Restored Liu Feng's Senior Partner presentation, approved Chinese biography and surname mark; removed Shanghai references and personal-photo references from both languages.
- GEO: production-domain metadata base, canonical URLs for all static pages, reciprocal core-language alternates, matching language-switch links, absolute entity IDs, safely escaped JSON-LD, service/person/FAQ/breadcrumb schema, sitemap and `llms.txt`.
- Build and all 9 regression tests pass. Representative new service and profile visually checked at the in-app viewport using the built-output preview. Mobile-specific viewport testing has not been performed.
- Production completed on 2026-11-13: Cloudflare version `4f2314e1-fe98-4b7b-94ee-5478cbe9e12d` on the existing Worker. All 184 live checks passed, including the new service, both Liu Feng profiles, team, new images, llms.txt, 77 articles and four hidden-profile 404s.
- Sites Git credential creation is blocked by client rollout; existing Cloudflare Worker is the formal production publishing path.

## Legal series — 2026-11-10

- Published on the formal domain: 43 securities/capital-markets articles and 34 tax articles in two new Chinese-language Insights columns, `/insights/vietnam-securities` and `/insights/vietnam-tax`.
- Securities chapters 02 and 09 held for the pre-finalization checks explicitly requested in those source files. Four internal outline/editing/index files excluded.
- Local build and 8 regression tests pass. Live production verification passed all 176 checks (77 articles, 2 columns, 92 images, sitemap and 4 hidden-profile 404s). Older September connectivity records below are historical.

### Publication checkpoint — 2026-11-10

- Source commit `6476cc7e6c35a2978ef907dedb17f88e469b703a` synchronized to the Sites source repository after splitting the 215 MB image upload into batches below its 64 MB push limit.
- Sites version 4 deployment `appgdep_6af2c981c740819189b3e5f60aff65a3` succeeded at `https://hnqd-vietnam-law-firm.kh-ng-gian-l-0084.chatgpt.site`.
- Formal-domain deployment completed after successful Wrangler OAuth renewal: Worker `hnqd-vietnam-law-firm`, version `d741bfc4-9aca-4a0f-b087-414d73ac07bc`, serving `vietnamlawyers.ai` and `www.vietnamlawyers.ai`. The earlier column 404 and stale OAuth callback error are resolved. Live checks were run against `https://vietnamlawyers.ai` with `scripts/verify-live-series.mjs`.

## Current public-profile availability

Repository synchronization on 2026-11-10: GitHub `origin/main` and Gitee `gitee/main` both received release-and-verification commit `64a3b9a032a788ce479f7b6e3a57469e31d41118`. Gitee remote HEAD was independently checked. The documentation-only follow-up records this successful synchronization.

| Profile | Chinese route | Vietnamese route | Public status |
| --- | --- | --- | --- |
| Dr. Liao Xiaoying | `/professionals/liao-xiaoying` | `/vi/chuyen-gia/liao-xiaoying` | Temporarily hidden; must return 404 |
| Vietnamese Dr. Truong (repository route: Zhang Huang'e) | `/professionals/zhang-huange` | `/vi/chuyen-gia/zhang-huange` | Temporarily hidden; must return 404 |

The profiles are also excluded from team listings and the sitemap. Do not restore public access without explicit user authorization.

## Deployment and repository state — 2026-09-28 (historical, superseded by the production result above)

| Item | Status |
| --- | --- |
| Local source | Page removal complete in commit `4f19a15`; deployment records updated in `32e8c7b` and subsequent documentation changes |
| Regression verification | Passed: build plus 7 tests, including the four hidden-profile routes returning 404 |
| Gitee mirror | Last confirmed synchronized commit: `4f19a15`; subsequent documentation push failed |
| GitHub mirror | Pending: connection to `github.com:443` failed during push |
| Cloudflare production | Pending: local build succeeds, but the Wrangler authentication request times out and the browser-control channel cannot reliably read the logged-in dashboard |

Do not state that the public site has been updated until the Cloudflare deployment succeeds and the four former profile URLs are verified as HTTP 404 in production.

Latest follow-up on 2026-09-28: direct HTTPS checks outside the sandbox timed out for both `dash.cloudflare.com` and `api.cloudflare.com`, including an IPv4-only dashboard check. Resolving `vietnamlawyers.ai` also timed out. The browser connection still reports `nodeRepl.fetch request failed`. These checks do not establish any production page's HTTP status. No deployment was performed in this follow-up.
