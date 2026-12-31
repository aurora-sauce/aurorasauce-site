# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

Aurora Sauce Language公式サイトの主な変更を記録します。形式は
Keep a Changelog、版は本体（aurora-sauce/aurorasauce）の
リリース版に追随します。日本語版が正本です。

## [Unreleased]

## [2.71.0] - 2026-12-31

- docs・CONTRIBUTING・SECURITY等へ説明画像と流れ図を追加しました。
- READMEへ生成バナー画像を追加しました。

### 追加

- `robots.txt` と `sitemap.xml`（トップとプレイグラウンド）を追加し、CIで確認するようにした
- 相対リンク切れ検査（`scripts/check_links.py`）、CONTRIBUTING・SECURITY（日本語正本・英語版）、リリース準備の下書き（`docs/release-draft.md`）を追加した
- `og:image` / `twitter:image` を追加した

### 変更

- READMEを日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）
- 表示版を本体v2.71.0へ追随させ、単体バイナリ（asl-go / asl-rust）の導入案内と更新履歴を追加した（前版では表示版を本体v2.70.1へ追随させ、導入手順をPyPI形式へ切り替えた）
- ローカルプレビュー、テスト、デプロイ、報告先をREADMEへ明記した
- CIをNode.js 24・Python 3.13へ更新し、手動実行と同時実行の打ち切り、相対リンク検査を追加した

### 修正

- プレイグラウンドのcanonical / `og:url` を、Vercelが配信するクリーンURL（`/playground`）へ修正した

## [2.70.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
