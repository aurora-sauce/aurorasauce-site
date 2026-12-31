![aurorasauce バナー：オーロラ色の湯気が立つソースの器とトマト](assets/aurorasauce-banner.jpg)

[日本語](README.md) | [English](README.en.md)

# 📌 公式サイト

![aurorasauce の流れ図：材料、レシピ、味見、仕上げる](assets/aurorasauce-flow.jpg)

Aurora Sauce Language の公式サイトとプレイグラウンドです。
公開先は https://aurorasauce.vercel.app です。

ビルド不要の静的HTML/CSS/JSで、言語のドキュメントの正本は
[本体リポジトリ](https://github.com/aurora-sauce/aurorasauce) です。
このサイトは入口と要約で、表示する版は本体のリリース版に
追随します。

## 🖥️ ローカルプレビュー

```bash
python3 -m http.server 8000 --directory .
```

http://localhost:8000/ を開き、`index.html` と
`playground.html` の両方を、スマホ幅の表示も含めて確認して
ください。

## 🧪 テスト

```bash
for f in *.js; do node --check "$f"; done
node test/playground.test.js
```

CI でも push と PR のたびに同じ確認が走ります。

## 🚀 デプロイ

Vercel（プロジェクト `aurorasauce`、ルートディレクトリ `./`）へ
公開しています。`main` へのマージで本番デプロイが自動で走ります。

## 🐛 不具合の報告

サイトの問題はこのリポジトリへイシューを立ててください。
言語自体の不具合は
[本体リポジトリ](https://github.com/aurora-sauce/aurorasauce/issues)
へお願いします。

## 📚 ドキュメント

- [コントリビューション](CONTRIBUTING.md) / [セキュリティ](SECURITY.md)
- [更新履歴](CHANGELOG.md)
- [リリース準備の下書き](docs/release-draft.md)
