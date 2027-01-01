# 📝 Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the Aurora Sauce Language site; this file is a summary following Keep a Changelog and Semantic Versioning. Site changelog versions are independent of the core project's releases. The site continues to show only published core (`aurora-sauce/aurorasauce`) versions and features; this site-only update does not change the core version or its download links.

## 📊 Version Summary

| Version | Date | Highlights |
| --- | --- | --- |
| `2.71.1` | 2027-01-01 | Site-only patch: sync playground sample selection and reset output (core remains `v2.71.0`) |
| `[Unreleased]` | — | Sync core to published `v2.71.3` (installers, `asl self-update`, binary sizes, history) and VS Code extension to `v0.1.4` |
| `2.71.0` | 2026-12-31 | Tracked core `v2.71.0` (`asl-go` / `asl-rust`), Japanese-canonical docs, images, CI, link checker |
| `2.70.0` | 2026-12-29 | Initial standalone repository split from the core repository |

## [Unreleased]

### Changed
- Updated core (`aurora-sauce/aurorasauce`) labels and links to published `v2.71.3` (PyPI `2.71.3`), adding exact binary sizes (decimal MB), one-line installers (`install.sh` / `install.ps1`), `asl self-update`, Homebrew/Scoop manifest attachment notes (external tap/bucket unpublished), and `v2.71.3` history (`#208`–`#213`) across `index.html`, `playground.html`, `README(.en).md`, and `docs/release-draft(.en).md`.
- Updated the VS Code extension (`aurora-sauce/vscode-aurorasauce`) label and release links to published `v0.1.4` (`i-mabu.aurorasauce` / VSIX) in `index.html`, `README.md`, and `README.en.md`.
- Docs/version-label sync only; no site version bump from `2.71.1`.

## [2.71.1] - 2027-01-01

### Fixed
- Make sample selection from the list run the selected code, matching the sample chips, so the visible code and output stay in sync.
- Re-run the restored sample when pressing Reset instead of leaving output from the previously edited code.

### Changed
- Redesigned `index.html` with a single-row header, two-column hero, existing `assets/` artwork, tabbed install guide, CLI/syntax/sample/troubleshooting/ecosystem/history tables, and a multi-column footer.
- Redesigned `playground.html` into a two-column workspace with shared theming, 6 runnable samples, `Ctrl+Enter` / `⌘+Enter` run shortcut, status badges, copy support, and a built-in reference table.
- Extracted shared styling (`styles.css`) and UI behavior (`site.js`).
- Reorganized `README`, `CONTRIBUTING`, `SECURITY`, `CHANGELOG`, and `docs/release-draft` (Japanese and `.en.md`) into scannable tables.
- Aligned published facts (`v2.71.0`, VS Code extension `v0.1.3`, 29 playground built-ins, `asl format` / `asl lsp`).
- Expanded `test/playground.test.js` and updated required file checks in `.github/workflows/ci.yml`.
- See the Japanese [CHANGELOG.md](CHANGELOG.md) for the complete history.
