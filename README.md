# mypage

個人ホームページ（Vite + React + Tailwind CSS の静的サイト）。

## 開発

```bash
npm install
npm run dev     # http://localhost:5175
npm run check   # lint / format / build
```

アプリへのリンクは `src/links.ts` で管理する。

## デプロイ

`main` への push で GitHub Actions が GHCR にイメージを push し、VPS の `~/mypage` で
`docker-compose.production.yml` を起動する。コンテナ `mypage-frontend` は外部 `edge`
network に参加し、ホストポートは公開しない。前段の edge-proxy から `avantgardechan.com` を
`mypage-frontend:80` に振り分ける設定が別途必要。

必要な Secrets: `VPS_HOST` / `VPS_USER` / `SSH_PRIVATE_KEY`
