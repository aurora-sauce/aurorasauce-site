# 🔐 セキュリティポリシー

![aurorasauce 説明画像：オーロラ色の鍋と幾何学図形](assets/aurorasauce-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 📌 報告方法の概要

| 項目 | 方針 |
| --- | --- |
| 優先手段 | GitHub 非公開脆弱性報告（**Security** タブ → **Report a vulnerability**） |
| 代替手段 | 非公開の連絡方法だけを尋ねるイシューを、詳細を含めずに開く |
| 禁止事項 | 脆弱性の詳細を公開イシューへ書くこと、本物のトークン・秘密値を含めること |
| 対応目安 | 小さな個人プロジェクトのため時間がかかる場合があります。修正は可能な範囲で次回更新に含めます |

## 🛡️ 対象範囲

| 区分 | 例 |
| --- | --- |
| 対象（本リポジトリ） | 公式サイト・プレイグラウンドにおける秘密値漏洩、意図しない外部送信・外部接続、細工した入力によるクラッシュや任意コード実行 |
| 対象外（本体へ） | 処理系・CLI・単体バイナリ自体の脆弱性は [aurora-sauce/aurorasauce のセキュリティポリシー](https://github.com/aurora-sauce/aurorasauce/blob/main/SECURITY.md) を確認してください |
