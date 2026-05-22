# SG正学館 採用サイト

千葉県市川・船橋・柏エリアで個別指導塾を展開する **株式会社エス・ジーエデュケーション（SG正学館）** の採用情報サイト試作版。

🌐 **デモサイト**: https://sg-recruit.vercel.app

---

## 構成

- **React 18**（CDN経由）+ **Babel Standalone** で JSX をブラウザ側で変換するノーバンドル構成
- **静的HTML/CSS** のみで動作、ビルド工程不要
- **Vercel** で本番ホスティング

## ディレクトリ

```
.
├── SGエデュケーション 採用サイト.html  # エントリポイント（index.html と同内容）
├── styles.css                         # 全UIスタイル
├── components/                        # JSX コンポーネント群
│   ├── Header.jsx                     # ヘッダー + ナビ + フローティングCTA
│   ├── Hero.jsx                       # ヒーロー（斜め線アニメ + Split Text）
│   ├── People.jsx                     # OUR MISSION（理念 + チーム写真）
│   ├── Work.jsx                       # WORK STYLE（職種紹介）
│   ├── Interview.jsx                  # PEOPLE（社員インタビュー）
│   ├── Recruit.jsx                    # 募集要項
│   ├── Stories.jsx                    # 関連記事（Wantedly連携）
│   ├── Faq.jsx                        # FAQ + Flow セクション
│   ├── EntryForm.jsx                  # 応募フォーム（reCAPTCHA対応）
│   ├── FooterBlocks.jsx               # Schools + Contact + Footer
│   ├── Tweaks.jsx                     # 微調整・パッチ
│   └── Icons.jsx                      # SVGアイコン集
└── assets/                            # 画像 (WebP / PNG / ICO)
    ├── articles/                      # 関連記事サムネ
    └── schools/                       # 校舎写真
```

## ローカル起動

```bash
# 任意のHTTPサーバーで起動
python3 -m http.server 8080
# → http://localhost:8080/SGエデュケーション 採用サイト.html
```

ビルド工程は不要。HTMLファイルを直接ブラウザで開いても動作します。

## 主要セクション

1. **Hero** — 斜め線アニメ + 流れるピル + Split Text アニメ
2. **OUR MISSION** — 企業理念 + チーム写真ストリップ
3. **WORK STYLE** — 職種紹介（教室運営/講師/採用広報）
4. **PEOPLE** — 社員インタビュー + 数字で見る正学館
5. **募集要項** — 勤務条件詳細
6. **STORIES** — Wantedly 関連記事連携
7. **FLOW** — 応募〜入社までの4ステップ
8. **校舎一覧** — 12校舎の住所・アクセス・電話番号
9. **FAQ** — よくあるご質問（アコーディオン）
10. **ENTRY** — 応募フォーム（TimeRex風日時ピッカー / reCAPTCHA対応）

## 本番デプロイ前のTODO

- `components/EntryForm.jsx` の `FORMSPREE_ENDPOINT` を本番Formspree IDに差替
- `components/EntryForm.jsx` の `RECAPTCHA_SITE_KEY` を本番sitekeyに差替
- `SGエデュケーション 採用サイト.html` 内 reCAPTCHA scriptタグのコメントアウト解除

## デプロイ

```bash
vercel deploy --prod --yes
```

---

© 2026 SG EDUCATION Co., Ltd.
