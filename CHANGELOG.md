# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

Aurora Sauce Language 公式サイトの主な変更を記録します。形式は Keep a Changelog / Semantic Versioning です。サイトの変更履歴版は本体と独立して付けます。サイト上の言語・ダウンロード情報は本体（`aurora-sauce/aurorasauce`）の公開済みリリース版に追随し、未リリースの本体機能は含めません。日本語版が正本です。

## 📊 バージョン概要

| 版 | 日付 | 主なハイライト |
| --- | --- | --- |
| `2.71.1` | 2027-01-01 | サイト独自のパッチ版。プレイグラウンドのサンプル選択・リセット出力を同期（本体は引き続き v2.71.0） |
| `[Unreleased]` | — | 本体表記を `v2.71.3`（インストーラー・`asl self-update`・実測サイズ・更新履歴）、VS Code 拡張表記を `v0.1.4` へ同期 |
| `2.71.0` | 2026-12-31 | 本体 v2.71.0（`asl-go` / `asl-rust`）追随、日本語正本化、画像・CI・リンク検査の整備 |
| `2.70.0` | 2026-12-29 | 本体リポジトリから独立した公式サイトリポジトリとして初期公開 |

## [Unreleased]

### 変更

- 本体（`aurora-sauce/aurorasauce`）の案内版・リンクを、公開済みの `v2.71.3`（PyPI `2.71.3`）へ更新し、実測バイナリサイズ（decimal MB）、ワンラインインストーラー（`install.sh` / `install.ps1`）、`asl self-update` CLI、Homebrew / Scoop マニフェスト添付注記（外部 Tap / Bucket は未公開）、`v2.71.3` 更新履歴（`#208`〜`#213`）を反映（`index.html`・`playground.html`・`README.md`・`README.en.md`・`docs/release-draft.md`・`docs/release-draft.en.md`）
- VS Code 拡張（`aurora-sauce/vscode-aurorasauce`）の案内版とリリースリンクを、公開済みの `v0.1.4`（Marketplace `i-mabu.aurorasauce` / VSIX）へ更新（`index.html`・`README.md`・`README.en.md`）
- ドキュメント・静的サイト表記の同期のみのため、サイト独自版（`2.71.1`）の繰り上げは未実施

## [2.71.1] - 2027-01-01

### 修正

- プレイグラウンドの一覧選択とチップ選択の実行挙動を統一し、選択したコードと結果が一致するようにした
- 「元に戻す」後に前の出力が残る問題を修正し、選択中サンプルのコードと実行結果を同期した

### 変更

- 公式サイト（`index.html`）を全面再設計（1行ヘッダー、2カラムヒーロー、`assets/` 画像の活用、導入方法タブ、CLI一覧表、サンプル表、トラブルシューティング表、関連リポジトリ表、更新履歴表、3カラムフッター）
- プレイグラウンド（`playground.html`）を2カラムワークスペースへ再設計（共通テーマ切替、6サンプル、`Ctrl+Enter` / `⌘+Enter` 実行、ステータス表示、出力コピー、組み込み早見表）
- 共通デザインシステム `styles.css` と共通UI制御 `site.js` を分離
- `README.md` / `CONTRIBUTING.md` / `SECURITY.md` / `CHANGELOG.md` / `docs/release-draft.md` と各英語版（`.en.md`）を表形式で視覚的に整理
- 導入案内の組み込み件数表記（プレイグラウンド 29種）と公開済み情報（`v2.71.0`、VS Code 拡張 `v0.1.3`、`asl format` / `asl lsp`）を整合
- テスト（`test/playground.test.js`）と CI の必須ファイル検査（`.github/workflows/ci.yml`）を更新

## [2.71.0] - 2026-12-31

- docs・CONTRIBUTING・SECURITY 等へ説明画像と流れ図を追加しました。
- README へ生成バナー画像を追加しました。

### 追加

- `robots.txt` と `sitemap.xml`（トップとプレイグラウンド）を追加し、CI で確認するようにした
- 相対リンク切れ検査（`scripts/check_links.py`）、CONTRIBUTING・SECURITY（日本語正本・英語版）、リリース準備の下書き（`docs/release-draft.md`）を追加した
- `og:image` / `twitter:image` を追加した

### 変更

- README を日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）
- 表示版を本体 v2.71.0 へ追随させ、単体バイナリ（`asl-go` / `asl-rust`）の導入案内と更新履歴を追加した（前版では表示版を本体 v2.70.1 へ追随させ、導入手順を PyPI 形式へ切り替えた）
- ローカルプレビュー、テスト、デプロイ、報告先を README へ明記した
- CI を Node.js 24・Python 3.13 へ更新し、手動実行と同時実行の打ち切り、相対リンク検査を追加した

### 修正

- プレイグラウンドの canonical / `og:url` を、Vercel が配信するクリーンURL（`/playground`）へ修正した

## [2.70.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
