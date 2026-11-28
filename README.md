# mypage

個人ホームページ（Astro + Tailwind CSS の静的サイト）。デザイン方針は `DESIGN.md`。PC 版（`lg` 以上）とスマホ版は `src/components/pc` / `src/components/sp` に分けて実装している。

## 開発

```bash
nvm use        # Node 26
npm install
npm run dev    # http://localhost:5175
npm run check  # astro check / lint / format / build
```

## コンテンツ

- ポートフォリオ: `src/data/works.ts`（要点と、出典のある成果の数字まで。詳しい内容は各リポジトリの README に書き、`kind: 'readme'` でリンクする）
- 経歴・修了証: `src/data/profile.ts`
- アプリへのリンク: `src/data/links.ts`
- 日記: `content/diary/YYYY-MM-DD.md` を追加すると `/diary` に載る。`npm run diary:new` で、`~/web` 配下の各リポジトリにある今日の自分のコミットを並べた下書きを作れる

```markdown
---
title: タイトル
summary: 一覧に出す要約（省略時は本文の最初の段落）
---

本文（Markdown / GFM）
```

## 日記の公開

日記だけは PR を通さず `main` に直接 push してよい。それ以外の変更は作業ブランチから PR を作る。

```bash
git switch main && git pull --ff-only
npm run diary:new        # 今日の下書きを作る
npm run diary:publish    # content/diary の今日のファイルだけをコミットして main に push
```

`diary:publish` は、`main` 以外のブランチや、日記以外の変更が混ざっているときは何もせずに止まる。

## デプロイ

`main` への push で GitHub Actions が GHCR にイメージを push し、VPS の `~/mypage` で
`docker-compose.production.yml` を起動する。コンテナ `mypage-frontend` は外部 `edge`
network に参加し、ホストポートは公開しない。前段の edge-proxy から `avantgardechan.com` を
`mypage-frontend:80` に振り分ける設定が別途必要。

必要な Secrets: `VPS_HOST` / `VPS_USER` / `SSH_PRIVATE_KEY`
