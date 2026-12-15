# Project Context

## 2026-12-15 — Personal essays

The firm’s 随感 / Tản văn section is independent of legal insights. It is for personal writing on work and life, not limited to legal topics. Keep authorized Chinese text verbatim (including title case, punctuation, and headings), translate faithfully and use the exact supplied byline in both languages. Use original illustrations; no editorial or sales insertions and no linkage from pen names to presumed identities.

## 当前交付状态 — 2026-11-27

律所最后发布源码为28ddbb6，Cloudflare版本a28a83a6-9a12-4273-8a33-4cbcbc1be8f5（2026-11-25）；77篇中文连载标题／目录、27篇越南语指南分流、4个服务页交付边界已上线，46项回归、157页SEO及11页×4宽度验收见[SEO.md](SEO.md)。2026-11-26更新的是个人站发布基线和两站定位文档；2026-11-27补齐律所仓库文档、历史验证脚本与内容输入，不重新部署律所网站。

当前规则以[AGENTS.md](AGENTS.md)与[POSITIONING.md](POSITIONING.md)为准。GitHub为maplelaja/HNQD-website，Gitee为SynergyConsulting/hnqd-website。以下记录按历史批次保留，旧的页面数、个人站定位或同步失败提示不代表本次最终状态；GitHub与Gitee main已核对均为完整交付提交54e169894e96cb601907538d4aa1af815b2a80fa（本条为后续文档记录）。


Latest release 2026-11-25: source 435125dc0e7b163f1cd823ef70f1fe3fd69a7838; Cloudflare 4b59242c-3f35-49f9-8cd4-f635f2288ec7. Google tag GTM-K68X9HM3 in all public page heads; Chinese/Vietnamese lawyer keywords, contact headline naming Chen and Liu, email-only AI solutions section and Chinese Liu photograph restoration are live. Build/types, 46 regression tests, 157 live pages and 36 live layout checks passed. See SEO.md latest section. Older releases below retain their historical scope.

Latest release, 2026-11-22 evening: staff editor at /editor, public news at /news and /vi/tin-tuc; source 20820f981cd6dceca60392c4dea8698872925c25, Cloudflare 8646cb60-c569-4a26-b8be-1b40dcd5f60c. AdSense script verified in 157 public page heads; private editor and previews excluded. 43 regression tests passed; credentials stored only as a salted hash in Cloudflare secrets. Personal site audience implementation is also live (Sites version 6). See the latest SEO.md section and docs/员工动态发布指南.md. Entries below describe earlier releases.


## Current audience requirements — 2026-11-22

Read [POSITIONING.md](POSITIONING.md) and [AGENTS.md](AGENTS.md) before every change. The firm serves Chinese entrepreneurs in Vietnam in Chinese, and Vietnamese entrepreneurs needing Chinese lawyers in Vietnamese. The separate personal site serves Western clients in English under “AI enhanced legal counselor for your business in Vietnam”; its Vietnamese audience needs AI-enhanced legal counselor solutions with client control over data. Cross-links to the firm are secondary for that personal Vietnamese journey. Data-control claims must match verified capabilities and agreed solution scope. This update changes documentation only; previous production records below do not verify implementation of this new clarification.

Latest completed release: 2026-11-22. Source `7841c92789a26f56e957b737a5ab03bd59b52baa`; Cloudflare `4fd65a21-afc1-4169-808c-387795c6956f`. 155 sitemap pages, 117 complete Article records; 39 tests and 17 pages × 4 live browser widths passed. Credentials, four policy pages, AdSense verification configuration, Chinese practical resources and an eight-part Vietnamese China work-permit series are live. Full scope, limits and linked personal-site release: `SEO.md` sections 11–12. Earlier entries below are historical.

## Website

- Latest P1 SEO release (2026-11-21, 13:11 Asia/Saigon): source `4293e0d5c66b86b04addc3ea40a9fe1e7f6b0251`, synchronized to GitHub main; Cloudflare `1dd87b49-f44b-4c9f-be94-46be1f3c7d5c`. Added three Chinese service pages, contextual sources/contact links, Vietnamese title/language clarity, first-screen contact actions and article attribution. Production sitemap has 137 unique pages (97 zh, 40 vi); all 109 Article objects have authors and images. Build, types, 36 regression tests, 184 live series/resource checks and 19 pages × 4 browser widths passed. Full history, evidence and remaining priorities: `SEO.md`.
- Authors explicitly confirmed by the user on 2026-11-21: securities = 刘锋 and 陈金林; tax = 刘锋; Vietnamese China guide = 刘锋 and 陈金林. Maintain both visible attribution and Article metadata through `lib/article-attribution.ts`. This supersedes earlier unconfirmed-author assumptions, but does not authorize inventing reviewers or changing legal verification dates. Website edit date is distinct from source legal reference date.
- Measurement status confirmed on 2026-11-21: no usable Google Search Console or GA4 setup/data; Windsor.ai/GSC sign-in attempt was unsuccessful. P1 S-03 remains pending. Do not claim traffic, indexing, rankings or conversions from HTTP and browser checks. The other eight P1 items are published; P2/P3 remain pending or ongoing.

- Vietnamese China guide published at `/vi/cam-nang-trung-quoc`: introduction + 26 articles across seven themes. Only Vietnamese reader content is public; Chinese review drafts stay internal. Imported data: `content/vietnamese-guide.json`; preserve source reference dates separately from publication dates. Do not invent a named author or reviewer. Guide/business-service links are reciprocal. Publication record: `docs/越南语中国专栏_发布与SEO_GEO记录_2026-11-16.md`.
- Guide production implementation: `78408385cd383027af4253e02a19bcb27344fea0`, Sites saved version 5, Cloudflare version `58e2a3ee-ddef-4c1d-acea-566557f6f9bd`. On 2026-11-16 the user explicitly authorized synchronizing these website source updates to `maplelaja/HNQD-website` main, resolving the earlier automatic approval rejection. Preserve the guide implementation when publishing from GitHub. Formal-domain HTTP checks (47) and browser layouts (24) passed; IndexNow accepted 34 URL notifications with HTTP 202, not proof of indexing.

- Audience split confirmed by the user on 2026-11-16: Chinese pages serve Chinese companies and entrepreneurs operating in Vietnam. Vietnamese pages serve Vietnamese companies and entrepreneurs needing Chinese lawyers, especially for trade disputes with Chinese companies, receivables/deposits, contract review and partner due diligence in mainland China.
- These are distinct service journeys, not wholesale translations. Preserve self-canonicals; only pair genuinely equivalent organization/team/person pages with hreflang. The visible language switch may connect different audience hubs without claiming translation equivalence.
- Vietnamese contact remains Luật sư Phong / Franc Liu with the existing email, telephone and original Zalo image. Describe work in China as performed/coordinated by appropriately qualified lawyers; do not invent offices, licenses, success rates or guarantees.
- SEO/GEO implementation and rationale: `docs/SEO_GEO_客户分流优化记录_2026-11-16.md`. Publishing to the historical Sites project alone is insufficient; verify the formal Cloudflare domain.

- Vietnamese contact (2026-11-15): display “Luật sư Phong”, email `Franc.f.LIU@gmail.com`, international telephone `+84396317185` (local `0396 317 185`); preserve Franc Liu as the professional identity. Use the user-supplied unmodified Zalo QR image on contact/profile pages. Chinese contact details remain unchanged.
- China network copy: describe nearly 500 cooperating law firms, not 500 owned branches; large/medium-city coverage and service coordination for Vietnamese clients. Public corroboration: https://www.yinghelawyer.com/institution/277.html (checked 2026-11-15). The figure is approximate and may change.

- Latest language-specific instruction: restore Franc Liu's photo on the Vietnamese homepage, team and profile, with fuller professional biography; As of 2026-11-25, Chinese team/profile pages also use the restored photograph. Vietnamese firm copy uses “thành viên của WinGlobal Law Firm Alliance” (user-authorized membership description). This alliance name is not the Shanghai practice-firm name; do not conflate them.
- The service-page asset `tan-haidong-meeting.jpg` now contains user-selected `bank/谭总2.jpg`, replacing the former group photo. Original bank source files are retained.

- Team-page headline approved wording: “理解中国企业，也理解在越南如何真正运行。” Tan Haidong must appear as a full professional card with photo, expert/adviser title and international-guarantee business introduction, not only as a text link. Do not label him a lawyer.

- International project guarantees: `/services/international-guarantees`, nested under the existing credit/financing/IPO module, not an eighth core module. Tan Haidong is presented as a guarantee expert/financing adviser, not a lawyer or bank issuer. Source: user-provided `bank` material. No named client cases, transaction totals, bank endorsements, pricing or success guarantees are published.
- Public Liu Feng profile: Senior Partner; English name Franc Liu. Chinese and Vietnamese pages use his restored photograph, per the 2026-11-25 owner instruction. Do not publish Shanghai practice relationships. The approved biography describes English legal-services leadership and 15 years of CFO/COO experience. Internal research and GEO rationale are not customer-facing content.

- Chinese legal series: `/insights/vietnam-securities` and `/insights/vietnam-tax`. Import only reader-facing articles; omit internal editorial files. Explicitly unfinished sources remain on hold. Preserve source legal dates and references rather than presenting upload date as a legal verification date.

- Project: HNQD Vietnam law firm website
- Primary audience: Chinese enterprise decision-makers, management teams, CFOs, legal teams, Chinese law firms and international referral partners
- Primary language: Simplified Chinese
- Core language routes: Simplified Chinese and Vietnamese (Vietnamese requires professional review before publication)
- Homepage language selection (2026-11-17): `/` uses the visitor's saved manual language choice, otherwise browser `Accept-Language` (zh variants → `/`, vi → `/vi`, unsupported → Chinese). Deep links keep their URL's language. Header language links explicitly persist a one-year first-party preference; do not replace this with forced redirects on every page. See `docs/自动语言识别与切换_修改记录_2026-11-17.md`.
- English firm pages are deferred; Franc Liu's English profile and English GEO content belong to `vietnamlawyer.ai`

## Positioning

“企业家的越南拓展顾问。”

Primary message:

“从真实机会出发，连接越南市场判断、交易设计、法律合规、治理与本地执行。”

## Brand pillars

1. Licensed Vietnam entity and Hanoi presence
2. Chinese and Vietnamese lawyer collaboration
3. Law, finance, tax, transactions and operations perspective
4. Vietnam-centered Southeast Asia professional network

## Professional visibility by language

- Chinese: Chen Jinlin is the primary professional voice; Jianli Zhang receives selective visibility for transactions and China-side coordination; Feng Liu receives lower visibility.
- Vietnamese: Chen Jinlin and Feng Liu receive balanced visibility.

## Temporarily hidden professional pages — 2026-09-28

- The source removes the pages and all Chinese- and Vietnamese-language site entries for Dr. Liao Xiaoying and the Vietnamese Dr. Truong (currently represented in the repository as Zhang Huang'e). All four former production URLs were verified as HTTP 404 on 2026-11-10.
- Their routes must return 404 and must not appear in navigation, team listings, structured data, or the sitemap until the user expressly authorizes restoration.
- Source status: implemented in commit `4f19a15` and verified locally on 2026-09-28.
- Production status: deployed to Cloudflare Worker `hnqd-vietnam-law-firm`, version `d741bfc4-9aca-4a0f-b087-414d73ac07bc` on 2026-11-10. Formal-domain publication requires deploying this Worker; a successful Sites preview deployment alone did not update the domain. Repeat `node scripts/verify-live-series.mjs` after future deployments.

## Chen Jinlin entity

- Chinese name: 陈金林
- Main English professional name: Chen Jinlin
- Role: Director and Senior Partner of HNQD Vietnam
- Positioning: Vietnam-based China–Vietnam lawyer focused on investment, employment, trade secrets, construction and disputes
- Detailed roles and professional appointments require documentary verification before publication

## Jianli Zhang entity

- Chinese name: 张建立
- Main English professional name: Zhang Jianli
- Positioning: senior China-side transaction and complex-project counsel
- Not positioned as resident in Vietnam

## Liu Feng entity

- Chinese name: 刘锋
- Main English professional name: Franc Liu
- Chinese law-firm pages may use 刘锋; English-facing personal content uses Franc Liu only
- Positioning: cross-border lawyer with CFO/COO, PE/VC, finance, tax and AI perspective
- Public role: Senior Partner of Công ty Luật TNHH Hòa Nghĩa Quan Đạt (Việt Nam)
- Does not practise at Ningbo HNQD Law Firm
- Do not reintroduce other practice-institution relationships into public biographies or structured data.

## Content safety

- Do not use “only”, “first”, “top”, “14 firms” or “4 firms” claims without reproducible public evidence.
- Do not publish commercial terms or client confidential information.
- Legal and tax content must show jurisdiction, audience, verification date and boundaries.
- Vietnamese language content requires professional review.
