# 🤝 Contributing

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Thank you for your interest in `aurora-sauce/aurorasauce-site`. The Japanese version is canonical.

## 🐛 Where to Report

| Issue Type | Destination |
| --- | --- |
| Site or playground layout, docs, or behavior | [aurora-sauce/aurorasauce-site Issues](https://github.com/aurora-sauce/aurorasauce-site/issues) |
| Language syntax, runtimes, built-ins, or CLI | [aurora-sauce/aurorasauce Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| Security vulnerabilities (private) | See [SECURITY.en.md](SECURITY.en.md) — do not open a public issue |

Include the version, OS/browser, reproduction steps, and expected vs actual results. Never paste tokens or secrets.

## 🛠️ Workflow

1. Create a working branch from `main` (do not push directly to `main`).
2. Keep changes focused and add tests when behavior changes.
3. Run the verification commands below and check desktop and mobile layouts.
4. Open a pull request explaining what changed and why. Merging to `main` triggers a production Vercel deploy.

## ✅ Local Checks

| Check | Command |
| --- | --- |
| JS syntax check | `for f in *.js; do node --check "$f"; done` |
| Playground tests | `node --test test/playground.test.js` |
| Relative link check | `python3 scripts/check_links.py` |
| Local preview | `python3 -m http.server 8000 --directory .` |
