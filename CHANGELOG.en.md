# 📝 Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the Aurora Sauce Language site; this file is a summary following Keep a Changelog and Semantic Versioning.

## 📊 Version Summary

| Version | Date | Highlights |
| --- | --- | --- |
| `[Unreleased]` | — | Full redesign of the official site and playground, shared CSS/JS, and table-based documentation |
| `2.71.0` | 2026-12-31 | Tracked core `v2.71.0` (`asl-go` / `asl-rust`), Japanese-canonical docs, images, CI, link checker |
| `2.70.0` | 2026-12-29 | Initial standalone repository split from the core repository |

## [Unreleased]

- Redesigned `index.html` with a single-row header, two-column hero, existing `assets/` artwork, tabbed install guide, CLI/syntax/sample/troubleshooting/ecosystem/history tables, and a multi-column footer.
- Redesigned `playground.html` into a two-column workspace with shared theming, 6 runnable samples, `Ctrl+Enter` / `⌘+Enter` run shortcut, status badges, copy support, and a built-in reference table.
- Extracted shared styling (`styles.css`) and UI behavior (`site.js`).
- Reorganized `README`, `CONTRIBUTING`, `SECURITY`, `CHANGELOG`, and `docs/release-draft` (Japanese and `.en.md`) into scannable tables.
- Aligned published facts (`v2.71.0`, VS Code extension `v0.1.3`, 29 playground built-ins, `asl format` / `asl lsp`).
- Expanded `test/playground.test.js` and updated required file checks in `.github/workflows/ci.yml`.
- See the Japanese [CHANGELOG.md](CHANGELOG.md) for the complete history.
