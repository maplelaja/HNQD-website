# Status

## Legal series — 2026-11-10

- Ready for publication: 43 securities/capital-markets articles and 34 tax articles in two new Chinese-language Insights columns.
- Securities chapters 02 and 09 held for the pre-finalization checks explicitly requested in those source files. Four internal outline/editing/index files excluded.
- Local build and 8 regression tests pass. Production publication pending at this checkpoint; older September connectivity records below are historical.

## Current public-profile availability

| Profile | Chinese route | Vietnamese route | Public status |
| --- | --- | --- | --- |
| Dr. Liao Xiaoying | `/professionals/liao-xiaoying` | `/vi/chuyen-gia/liao-xiaoying` | Temporarily hidden; must return 404 |
| Vietnamese Dr. Truong (repository route: Zhang Huang'e) | `/professionals/zhang-huange` | `/vi/chuyen-gia/zhang-huange` | Temporarily hidden; must return 404 |

The profiles are also excluded from team listings and the sitemap. Do not restore public access without explicit user authorization.

## Deployment and repository state — 2026-09-28

| Item | Status |
| --- | --- |
| Local source | Page removal complete in commit `4f19a15`; deployment records updated in `32e8c7b` and subsequent documentation changes |
| Regression verification | Passed: build plus 7 tests, including the four hidden-profile routes returning 404 |
| Gitee mirror | Last confirmed synchronized commit: `4f19a15`; subsequent documentation push failed |
| GitHub mirror | Pending: connection to `github.com:443` failed during push |
| Cloudflare production | Pending: local build succeeds, but the Wrangler authentication request times out and the browser-control channel cannot reliably read the logged-in dashboard |

Do not state that the public site has been updated until the Cloudflare deployment succeeds and the four former profile URLs are verified as HTTP 404 in production.

Latest follow-up on 2026-09-28: direct HTTPS checks outside the sandbox timed out for both `dash.cloudflare.com` and `api.cloudflare.com`, including an IPv4-only dashboard check. Resolving `vietnamlawyers.ai` also timed out. The browser connection still reports `nodeRepl.fetch request failed`. These checks do not establish any production page's HTTP status. No deployment was performed in this follow-up.
