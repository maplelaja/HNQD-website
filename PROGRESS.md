# Progress

## 2026-09-28 — Temporarily hide two academic profiles

- Removed public team-listing entries and sitemap entries for Dr. Liao Xiaoying and the Vietnamese Dr. Truong profile (repository route: `zhang-huange`).
- Removed their Chinese and Vietnamese route source files so the four former profile URLs return HTTP 404.
- Added regression coverage for the 404 requirement and the absence of the profiles from the team page and sitemap.
- Restoration requires explicit user authorization and must restore the source pages, appropriate team entries, sitemap routes, and route tests together.
