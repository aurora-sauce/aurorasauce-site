![aurorasauce バナー：オーロラ色の湯気が立つソースの器とトマト](assets/aurorasauce-banner.jpg)

[日本語](README.md) | [English](README.en.md)

# 🍅 Aurora Sauce Language 公式サイト

Aurora Sauce Language の公式サイトとブラウザ版プレイグラウンドです。
ビルド不要の静的 HTML / CSS / JS で構成され、サイト上の言語情報・ダウンロード案内は本体リポジトリの最新公開リリース（現在は **v2.71.3**）に追随します。サイト変更履歴の SemVer は本体と独立して管理します（現在のサイト版 **2.71.1**）。

> **Code it. Mix it. Taste it.**

![aurorasauce の流れ図：材料、レシピ、味見、仕上げる](assets/aurorasauce-flow.jpg)

## 📋 概要

| 項目 | 内容 |
| --- | --- |
| 公開先 | https://aurorasauce.vercel.app |
| プレイグラウンド | https://aurorasauce.vercel.app/playground |
| 追随する本体版 | `v2.71.3`（2027-01-01 公開） |
| サイト変更履歴版 | `2.71.1`（サイト独自の版。導入対象の本体版は `v2.71.3`） |
| 技術構成 | 静的 HTML / CSS / JavaScript（ビルド不要） |
| ホスティング | Vercel（プロジェクト `aurorasauce`、ルート `./`、クリーンURL有効） |
| ライセンス | Apache License 2.0（[LICENSE](LICENSE)） |
| 正本言語 | 日本語（英語版は `.en.md`） |

## 🗂️ ファイル構成

| パス | 役割 |
| --- | --- |
| `index.html` | 公式サイト本体（特徴・導入タブ・CLI表・構文・サンプル・つまずき・履歴） |
| `playground.html` | ブラウザ版プレイグラウンド（2カラムワークスペース・6サンプル・早見表） |
| `styles.css` | トップ・プレイグラウンド共通デザインシステム（ダーク / ライト両対応） |
| `site.js` | 共通UI制御（テーマ切替・導入タブ・コピーボタン・スクロール表示） |
| `playground.js` | ブラウザ内ミニ実行系（基本構文・組み込み29種、外部送信なし） |
| `test/playground.test.js` | プレイグラウンドおよび静的参照の自動テスト |
| `scripts/check_links.py` | Markdown / HTML の相対リンク切れ検査スクリプト |
| `assets/` | バナー画像・流れ図・説明イラスト |
| `og-image.png` | SNSシェア用 OGP 画像 |
| `robots.txt` / `sitemap.xml` | 検索クローラ・サイトマップ設定 |
| `vercel.json` | Vercel クリーンURL・末尾スラッシュ設定 |

## 🧭 導入・実行コマンド（ローカル確認）

| 目的 | コマンド |
| --- | --- |
| ローカルプレビュー起動 | `python3 -m http.server 8000 --directory .` |
| JS 構文チェック | `for f in *.js; do node --check "$f"; done` |
| プレイグラウンドテスト | `node --test test/playground.test.js` |
| 相対リンク切れ検査 | `python3 scripts/check_links.py` |

ローカルプレビュー起動後、`http://localhost:8000/` と `http://localhost:8000/playground.html` の両方を、PC幅とスマホ幅で確認してください。push および PR のたびに CI の必須ジョブ `check` で同じ検証が自動実行されます。

## 🚀 デプロイと報告先

| 区分 | 内容・宛先 |
| --- | --- |
| 本番デプロイ | `main` へのマージで Vercel が自動ビルド・配信（ルート `./`） |
| サイトの不具合・提案 | [aurora-sauce/aurorasauce-site Issues](https://github.com/aurora-sauce/aurorasauce-site/issues) |
| 言語本体の不具合・提案 | [aurora-sauce/aurorasauce Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| セキュリティ報告 | GitHub 非公開脆弱性報告（詳細は [SECURITY.md](SECURITY.md)） |

## 🌐 関連リポジトリ

| リポジトリ | 役割 | 公開先・最新版 |
| --- | --- | --- |
| [aurora-sauce/aurorasauce](https://github.com/aurora-sauce/aurorasauce) | 処理系（Go / Rust / Python）、サンプル179件、言語ドキュメント正本 | [v2.71.3](https://github.com/aurora-sauce/aurorasauce/releases/tag/v2.71.3) / [PyPI](https://pypi.org/project/aurora-sauce-language/2.71.3/) |
| [aurora-sauce/aurorasauce-site](https://github.com/aurora-sauce/aurorasauce-site) | 公式サイト・プレイグラウンド（本リポジトリ） | [aurorasauce.vercel.app](https://aurorasauce.vercel.app/) |
| [aurora-sauce/vscode-aurorasauce](https://github.com/aurora-sauce/vscode-aurorasauce) | VS Code 拡張（ハイライト・補完・診断・整形） | [Marketplace](https://marketplace.visualstudio.com/items?itemName=i-mabu.aurorasauce) / [v0.1.4](https://github.com/aurora-sauce/vscode-aurorasauce/releases/tag/v0.1.4) |
| [aurora-sauce/.github](https://github.com/aurora-sauce/.github) | 組織プロフィール | [github.com/aurora-sauce](https://github.com/aurora-sauce) |

## 📚 ドキュメント一覧

| 日本語（正本） | English | 内容 |
| --- | --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) | 貢献手順・規約・検証方法 |
| [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) | セキュリティポリシーと報告方法 |
| [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) | サイトの変更履歴 |
| [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) | リリース準備の下書きと公開前チェック |
