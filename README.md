# koizumiiiii.github.io

フロントエンドエンジニア koizumiiiii のポートフォリオです。

https://koizumiiiii.github.io

## 構成

- Next.js（App Router）の静的書き出し（`output: "export"`）
- React / TypeScript / Tailwind CSS
- mainへのpushで、GitHub ActionsがビルドしてGitHub Pagesに公開する

## 開発

```bash
npm ci
npm run dev    # http://localhost:3000
npm run build    # out/ に書き出す
npm run preview  # 書き出した out/ を確認する
```

文面と成果物のデータは `src/content.ts` にまとめています。
