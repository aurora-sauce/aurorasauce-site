![aurorasauce banner: a bowl of sauce with aurora-colored steam and tomatoes](assets/aurorasauce-banner.jpg)

# 🍅 Aurora Sauce Language official site

![aurorasauce illustration: aurora-colored pot with geometric shapes](assets/aurorasauce-docs.jpg)

[日本語](README.md) | [English](README.en.md)

The official site and playground for [Aurora Sauce Language](https://github.com/aurora-sauce/aurorasauce), published at https://aurorasauce.vercel.app.

Static HTML/CSS/JS with no build step. The language documentation in the
core repository is the source of truth; this site is the entrance and summary.
The version shown on the site follows the core release version.

## 🖥️ Local preview

```bash
python3 -m http.server 8000 --directory .
```

Then open http://localhost:8000/ and check both `index.html` and
`playground.html`, including a smartphone-width view.

## 🧪 Tests

```bash
for f in *.js; do node --check "$f"; done
node test/playground.test.js
```

CI runs the same checks on every push and pull request.

## 🚀 Deployment

Deployed on Vercel (project `aurorasauce`, root directory `./`).
Merging to `main` triggers a production deployment automatically.

## 🐛 Reporting problems

Open an issue in this repository for site problems. Language bugs
belong in the [core repository](https://github.com/aurora-sauce/aurorasauce/issues).

## 📚 Documentation

- [Contributing](CONTRIBUTING.en.md) / [Security](SECURITY.en.md)
- [Changelog](CHANGELOG.en.md)
- [Release preparation draft](docs/release-draft.en.md)
