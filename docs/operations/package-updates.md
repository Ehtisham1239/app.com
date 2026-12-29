---
title: Package and security updates
type: operation
created: 2026-12-25
updated: 2026-12-28
sources:
  - code: package.json
  - code: .github/workflows/oqc-quality-checks.yml
  - code: scripts/verify-build-assets.mjs
  - ext: https://nextjs.org/blog/december-2026-security-release
verified_at: 9e3defc
---

# Package and security updates

Hostinger's panel lists known vulnerabilities in the installed packages. Update them here, through a tested pull request.
Do not use the panel's "Auto-fix all": it changes package versions on the server without the tests in this repository.

1. `npm audit` shows the same findings and which package brings each one in.
2. Raise the version in `package.json` (`next` and `eslint-config-next` move together), or in the lockfile for packages only the tools use.
3. Build both ways: `npm run build` (Turbopack, used by CI) and `npm run build:hostinger` (webpack, used by the live server).
4. Start the result and compare it with the live site: sitemap addresses, redirects, `/admin`, pictures, Markdown copies.

> ⚠️ Set `NEXT_PUBLIC_SITE_URL=https://www.onlinequrancollege.com` for a local build. Without it the sitemap and canonical
> addresses say `localhost` and every Markdown copy answers 502, which looks like a broken update.

> ⚠️ One required check runs on Node 20. Newer functions such as `Map.groupBy` pass locally on Node 22 and fail there.

> ⚠️ From 16.5 Next.js also installs `@next/safe-image-optimization`. It is off by default (`experimental.imgOptSafeMode`)
> and cannot write AVIF, which this site serves first, so leave it off. See [[live-audit]] for the checks after a merge.

## Updates made

| Date | Change | Why |
|---|---|---|
| 2026-12-25 | Next.js 16.4.6 to 16.5.3, `ws` 8.23.4, `js-yaml` 4.3.3, `postcss-selector-parser` 7.1.8 | December 2026 Next.js security release (fixed from 16.5.2) and three packages used only by the tools |
| 2026-12-25 | `flatted` 3.6.1, `glob` 15.0.12 (override under `@sentry/bundler-plugins`, which Lighthouse brings in) | The last four findings in the Hostinger panel; both are used only by the checks |
| 2026-12-28 | `glob` 15.0.14 (the same override) | One low finding in the panel; used only by the checks |
