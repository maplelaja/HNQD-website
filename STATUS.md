# Status

## Current public-profile availability

| Profile | Chinese route | Vietnamese route | Public status |
| --- | --- | --- | --- |
| Dr. Liao Xiaoying | `/professionals/liao-xiaoying` | `/vi/chuyen-gia/liao-xiaoying` | Temporarily hidden; must return 404 |
| Vietnamese Dr. Truong (repository route: Zhang Huang'e) | `/professionals/zhang-huange` | `/vi/chuyen-gia/zhang-huange` | Temporarily hidden; must return 404 |

The profiles are also excluded from team listings and the sitemap. Do not restore public access without explicit user authorization.

## Deployment and repository state — 2026-09-28

| Item | Status |
| --- | --- |
| Local source | Complete in commit `4f19a15`; working tree clean |
| Regression verification | Passed: build plus 7 tests, including the four hidden-profile routes returning 404 |
| Gitee mirror | Synchronized with commit `4f19a15` |
| GitHub mirror | Pending: connection to `github.com:443` failed during push |
| Cloudflare production | Pending: local build succeeds, but the Wrangler authentication request times out and the browser-control channel cannot reliably read the logged-in dashboard |

Do not state that the public site has been updated until the Cloudflare deployment succeeds and the four former profile URLs are verified as HTTP 404 in production.
