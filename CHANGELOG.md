# Changelog

All notable changes to `ilian-portfolio` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Security
- Upgraded `next` and `eslint-config-next` from `16.2.0` to `16.5.3` and ran `npm audit fix` (without `--force`) to remediate critical and high advisories.
- Hardened `.github/workflows/checks.yml`: SHA-pinned `actions/checkout@v7.0.1` (`persist-credentials: false`) and `actions/setup-node@v7.2.0`, added `concurrency`, `npm audit --audit-level=high`, and a SHA-256-verified `gitleaks v8.30.1` full-history + working-tree secret scan job.

### Added
- Added `SECURITY.md`, `CHANGELOG.md`, and `.github/dependabot.yml` (weekly `npm` and `github-actions` updates).

## [2026-12-25]

### Changed
- Synced `TaskbarClear v1.4.2` (build provenance attestation) and `ZeroStrike v1.0.1` in `lib/projects.ts` (`#13`).
- Synced verified live releases and added SnapVault/VaultDesk WebP screenshots (`#12`).
- Synced public repositories, optimized media to WebP (`-91.7%`), hardened WCAG/SEO/contact flow, and published zero-PII CVs (`#9`).

## [2026-12-14]

### Changed
- Refreshed project visuals and optimized homepage SEO, UX, and GEO (`#8`).

## [2026-12-13]

### Changed
- Hardened the contact API, shrank `/projets` bundle size, removed dead code, and added property & invariant tests (`#7`).

## [2026-11-27]

### Changed
- Redesigned site in Editorial Swiss Tech style with SVG diagrams, performance optimizations, root 404 font alignment, and `AGENTS.md` (`#6`).
