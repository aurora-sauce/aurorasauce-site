# Changelog

All notable changes to Aurora Sauce Language site are documented here.
The format follows Keep a Changelog and Semantic Versioning.
The site version follows the core release version
([aurora-sauce/aurorasauce](https://github.com/aurora-sauce/aurorasauce)).

## [Unreleased]

- 本体リポジトリのドキュメント日本語正本化に合わせ、参照リンクを新ファイル名（日本語正本・英語版 `.en.md`）へ更新した

### Added
- 📌 READMEを日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）。

- `robots.txt` and `sitemap.xml` (top page and playground), checked in CI.

### Fixed

- Playground canonical / `og:url` now use the clean URL
  (`/playground`) served by Vercel instead of `/playground.html`.

### Added

- CI now also checks `og-image.png` and both READMEs.

### Added

- README (English/Japanese) now covers local preview, tests,
  deployment, and where to report problems.
- `og:image` / `twitter:image` for link previews.
- Dependabot for GitHub Actions (weekly).

### Changed

- Version shown on the site updated to v2.70.1, following the core.
- Install instructions switched to the PyPI form now that 2.70.1 is published.

## [2.70.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
