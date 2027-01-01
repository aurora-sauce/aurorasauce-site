![aurorasauce banner: a bowl of sauce with aurora-colored steam and tomatoes](assets/aurorasauce-banner.jpg)

[日本語](README.md) | [English](README.en.md)

# 🍅 Aurora Sauce Language Official Site

The official site and browser playground for [Aurora Sauce Language](https://github.com/aurora-sauce/aurorasauce).
Built with static HTML / CSS / JS (no build step). Language and download information tracks the latest published core release (**v2.71.3**). The site's changelog uses an independent SemVer (**2.71.1**); it does not change the core version.

> **Code it. Mix it. Taste it.**

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

## 📋 Overview

| Item | Details |
| --- | --- |
| Live URL | https://aurorasauce.vercel.app |
| Playground | https://aurorasauce.vercel.app/playground |
| Core release tracked | `v2.71.3` (published 2027-01-01) |
| Site changelog version | `2.71.1` (site-only; the core release remains `v2.71.3`) |
| Stack | Static HTML / CSS / JavaScript (no build step) |
| Hosting | Vercel (project `aurorasauce`, root `./`, clean URLs enabled) |
| License | Apache License 2.0 ([LICENSE](LICENSE)) |
| Canonical language | Japanese (`.en.md` files are English summaries) |

## 🗂️ Repository Layout

| Path | Role |
| --- | --- |
| `index.html` | Landing page (features, install tabs, CLI table, syntax, samples, troubleshooting, history) |
| `playground.html` | Browser playground (two-column workspace, 6 samples, built-in reference) |
| `styles.css` | Shared design system for both pages (dark / light themes) |
| `site.js` | Shared UI helpers (theme switcher, install tabs, copy buttons, scroll reveal) |
| `playground.js` | In-browser mini runtime (core syntax + 29 built-ins, no network transmission) |
| `test/playground.test.js` | Automated checks for the playground runtime and static asset references |
| `scripts/check_links.py` | Relative link checker for Markdown and HTML files |
| `assets/` | Banner, flow diagram, and documentation illustrations |
| `og-image.png` | Open Graph preview image |
| `robots.txt` / `sitemap.xml` | Crawler directives and sitemap |
| `vercel.json` | Vercel clean URL configuration |

## 🧭 Local Preview & Verification

| Purpose | Command |
| --- | --- |
| Local preview server | `python3 -m http.server 8000 --directory .` |
| JS syntax check | `for f in *.js; do node --check "$f"; done` |
| Playground tests | `node --test test/playground.test.js` |
| Relative link check | `python3 scripts/check_links.py` |

Open `http://localhost:8000/` and `http://localhost:8000/playground.html`, checking both desktop and mobile viewports. CI runs the same checks in the required `check` job on every push and pull request.

## 🚀 Deployment & Issue Reporting

| Category | Destination |
| --- | --- |
| Production deploy | Automatic Vercel deploy from `./` on merge to `main` |
| Site bugs / proposals | [aurora-sauce/aurorasauce-site Issues](https://github.com/aurora-sauce/aurorasauce-site/issues) |
| Language / runtime bugs | [aurora-sauce/aurorasauce Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| Security reports | GitHub private vulnerability reporting (see [SECURITY.en.md](SECURITY.en.md)) |

## 🌐 Related Repositories

| Repository | Role | Published / Latest |
| --- | --- | --- |
| [aurora-sauce/aurorasauce](https://github.com/aurora-sauce/aurorasauce) | Core runtimes (Go / Rust / Python), 179 examples, canonical docs | [v2.71.3](https://github.com/aurora-sauce/aurorasauce/releases/tag/v2.71.3) / [PyPI](https://pypi.org/project/aurora-sauce-language/2.71.3/) |
| [aurora-sauce/aurorasauce-site](https://github.com/aurora-sauce/aurorasauce-site) | Official site & playground (this repo) | [aurorasauce.vercel.app](https://aurorasauce.vercel.app/) |
| [aurora-sauce/vscode-aurorasauce](https://github.com/aurora-sauce/vscode-aurorasauce) | VS Code extension (highlight, completion, diagnostics, formatting) | [Marketplace](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) / [v0.1.4](https://github.com/aurora-sauce/vscode-aurorasauce/releases/tag/v0.1.4) |
| [aurora-sauce/.github](https://github.com/aurora-sauce/.github) | Organization profile | [github.com/aurora-sauce](https://github.com/aurora-sauce) |

## 📚 Documentation

| Japanese (canonical) | English | Description |
| --- | --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) | Contribution guide, conventions, and checks |
| [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) | Security policy and reporting |
| [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) | Site changelog |
| [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) | Release preparation draft and checklist |
