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

### Follow-up deployment diagnosis

- Re-read PROJECT_CONTEXT.md, STATUS.md, PROGRESS.md and the production configuration. Confirmed Worker `hnqd-vietnam-law-firm` targets `vietnamlawyers.ai` and `www.vietnamlawyers.ai`; the source working tree was clean at the start of the follow-up.
- Direct HTTPS checks outside the sandbox timed out for the Cloudflare dashboard and API. An IPv4-only check also timed out; website DNS resolution timed out. Windows system proxy is disabled and no HTTP_PROXY/HTTPS_PROXY/ALL_PROXY environment settings were found.
- Browser inventory still failed with `nodeRepl.fetch request failed`. External read-only retrieval could not establish the former pages' HTTP status either.
- Deployment remains incomplete. Resume with `npm.cmd run deploy:cloudflare` from the website repository when the workstation can reach Cloudflare; then verify all four profile URLs return 404 and the two team pages and sitemap contain no profile entries. Existing user authorization covers this deployment; no further authorization is required for the same scope.
