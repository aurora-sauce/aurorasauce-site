# 🤝 コントリビューション

![aurorasauce 説明画像：オーロラ色の鍋と幾何学図形](assets/aurorasauce-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Aurora Sauce Language 公式サイトへの関心をありがとうございます。ドキュメントは日本語版が正本です。

## 🐛 報告先の使い分け

| 問題の種類 | 報告先 |
| --- | --- |
| 公式サイト・プレイグラウンドの表示や動作 | [aurora-sauce/aurorasauce-site Issues](https://github.com/aurora-sauce/aurorasauce-site/issues) |
| 言語仕様・処理系・組み込み・CLI の不具合 | [aurora-sauce/aurorasauce Issues](https://github.com/aurora-sauce/aurorasauce/issues) |
| セキュリティ上の問題（非公開） | [SECURITY.md](SECURITY.md) を参照（公開イシューは開かない） |

報告時は「版・OS（またはブラウザ）・再現手順・期待した結果と実際の結果」を添えてください。トークンや個人情報などの秘密値は貼らないでください。

## 🛠️ 変更手順

1. `main` から作業ブランチを作成します（`main` へ直接 push しません）。
2. 変更は目的ごとに小さくまとめ、挙動が変わる場合はテストを追加します。
3. 下表のローカル確認をすべて実行し、PC幅・スマホ幅の表示を確認します。
4. 何をなぜ変えたかを記載して PR を作成します。`main` へのマージは本番反映につながるため、確認・承認後に行います。

## ✅ ローカル確認コマンド

| チェック内容 | コマンド |
| --- | --- |
| JS 構文チェック | `for f in *.js; do node --check "$f"; done` |
| プレイグラウンド自動テスト | `node --test test/playground.test.js` |
| 相対リンク切れ検査 | `python3 scripts/check_links.py` |
| ローカルプレビュー | `python3 -m http.server 8000 --directory .` |

## 📐 ドキュメント・コード規約

| 対象 | ルール |
| --- | --- |
| ドキュメント言語 | 日本語を正本とし、英語版要約は `.en.md` に置く |
| 表示する版・事実 | 本体リポジトリの公開済みリリースと一致させる（未リリース機能は既知事実として書かない） |
| スタイル・UI | `styles.css` / `site.js` を `index.html` と `playground.html` で共有する |
| コード内コメント | 絵文字付き1行形式で、本文は日本語にする |
