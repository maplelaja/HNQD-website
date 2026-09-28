# Progress

## 2026-09-28 — Temporarily hide two academic profiles

- Removed public team-listing entries and sitemap entries for Dr. Liao Xiaoying and the Vietnamese Dr. Truong profile (repository route: `zhang-huange`).
- Removed their Chinese and Vietnamese route source files so the four former profile URLs return HTTP 404.
- Added regression coverage for the 404 requirement and the absence of the profiles from the team page and sitemap.
- Re-ran the complete build and regression suite on 2026-09-28: all 7 tests passed, including the four hidden profile-route 404 checks.
- Committed the completed source change as `4f19a15` and synchronized the Gitee mirror.
- GitHub synchronization remains pending because the push could not connect to `github.com:443`.
- Cloudflare production deployment remains pending: the source build completed, but Wrangler could not retrieve an authentication token because its Cloudflare request timed out; browser-control attempts to use the logged-in dashboard also timed out before any production change.
- Restoration requires explicit user authorization and must restore the source pages, appropriate team entries, sitemap routes, and route tests together.
