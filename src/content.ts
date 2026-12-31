// ページの文面と成果物のデータ。文面を直すときはこのファイルだけを編集する。

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  points: { title: string; body: string }[];
  stack: string[];
  image: { src: string; alt: string; caption: string; width: number; height: number };
  links: Link[];
  note?: string;
};

export const intro = {
  name: "koizumiiiii",
  role: "フロントエンドエンジニア",
  paragraphs: [
    "Web制作・フロントエンドに約14年携わり、デザインをもとにした実装と、運用中のサービスの改修を続けてきました。要件定義・ワイヤーフレーム作成・A/Bテストの設計と効果検証、デザイナーやマーケティング担当との調整も経験しています。",
    "実務ではHTML・CSS・Sass・JavaScriptを中心に使ってきました。React・Next.jsは個人開発で使い、Webサイトの設計から公開・運用まで一人で行っています（業務での使用はまだありません）。",
  ],
};

export const projects: Project[] = [
  {
    id: "marumiesteam",
    name: "marumieSteam",
    tagline: "Steamのゲームを買う前に、知りたい情報をまとめて確認できるWebサイト",
    summary:
      "ゲームの評判・プレイ時間・価格・必要スペックを1画面にまとめた、約17万ページの日本語サイトです。企画、設計、実装、テスト、公開、運用を一人で担当しています。",
    points: [
      {
        title: "画面とデータ取得",
        body: "React・Next.js App Routerで実装。外部APIやRSSから集めた情報を、データごとに更新間隔を分けて表示しています。",
      },
      {
        title: "テストと公開",
        body: "Vitest・Playwrightで動作を確認し、GitHub ActionsからCloudflare Workersへ自動でデプロイしています。",
      },
      {
        title: "運用での改善",
        body: "ボットのアクセスが増えた際に、キャッシュとデータベースの構成を見直し、データベースの呼び出しを1日約4.4万回から100〜500回程度に減らしました。また、検索エンジン以外のボットを止め、Cloudflareの月の請求を約250ドルから5ドル以下に戻しました。",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers・D1・R2", "Python"],
    image: {
      src: "/images/marumiesteam.webp",
      alt: "marumieSteamのゲーム詳細ページ。ゲームの画像の横に、評判の割合、価格、プレイ時間の中央値が並んでいる",
      caption: "ゲームの評判や価格など、購入前に確認したい情報をまとめた詳細ページ",
      width: 1280,
      height: 740,
    },
    links: [{ label: "サイトを見る", href: "https://marumiesteam.com" }],
  },
  {
    id: "baketa",
    name: "Baketa",
    tagline: "ゲーム画面の文字を読み取り、翻訳を重ねて表示するWindowsアプリ",
    summary:
      "画面の文字の読み取りと翻訳、透過オーバーレイでの表示を組み合わせたアプリです。画面の変化した部分だけを読み取る処理や、ローカルの翻訳モデルと外部の翻訳APIの切り替えを実装しました。",
    points: [],
    stack: ["C#", "Avalonia", "C++/WinRT", "Python", "ONNX Runtime"],
    image: {
      src: "/images/baketa.webp",
      alt: "Baketaの利用画面。上が英語のままのゲーム画面、下が同じ場面に日本語訳が重ねて表示された画面",
      caption: "ゲーム画面の文字を読み取り、翻訳を透過オーバーレイで表示",
      width: 1920,
      height: 1080,
    },
    links: [
      { label: "紹介サイトを見る", href: "https://baketa.app" },
      { label: "ソースコードを見る", href: "https://github.com/koizumiiiii/Baketa" },
    ],
    note: "2026年11月にv1.0.0を最終版として公開し、ソースコードも公開しています。",
  },
];

export const articles: (Link & { about: string })[] = [
  {
    label: "marumieSteamの技術構成と、React・Next.jsでの実装と運用",
    about: "React・Next.jsの実装例、キャッシュ、テスト",
    href: "https://zenn.dev/koizumiiiii/articles/55f40a73564f1e",
  },
  {
    label: "個人開発のmarumieSteamで、Claude CodeとCodexをどう使っているか",
    about: "AIとの役割分担、本番操作の制限",
    href: "https://zenn.dev/koizumiiiii/articles/bd51dff1b7d069",
  },
  {
    label: "AIがコードを書く時代に、フロントエンドエンジニアの価値はどこにあるのか",
    about: "AIを使う開発での、デザインとの付き合い方",
    href: "https://zenn.dev/koizumiiiii/articles/6d42d289a2f81e",
  },
];

export const aiNote =
  "どちらもClaude Code・Codexを使って開発しています。AIに実装・テスト・レビューを任せ、提案を採用するかどうかと本番への反映は自分で判断しています。";

export const experience: { title: string; paragraphs: string[] }[] = [
  {
    title: "Webサイトの制作・更新",
    paragraphs: [
      "マーケティング支援SaaS企業で、LP・キャンペーンページ・自社サイトの実装、表示の確認、公開後の修正を担当しています。これまでに旅行情報サイトや化粧品ブランドのWebサイトなど、制作・運用に携わってきました。",
    ],
  },
  {
    title: "運用中サービスの改修",
    paragraphs: [
      "オークションサービスのフロントエンドの開発・保守・運用を担当しました。画像アップロード機能の改修では、要件定義・ワイヤーフレーム作成から実装まで行っています。約4年間、1週間スプリントのスクラム開発に参加しました。",
    ],
  },
  {
    title: "要件の整理・効果検証・関係者との調整",
    paragraphs: [
      "実装に加えて、要件定義・ワイヤーフレーム作成・A/Bテストの設計と効果検証を担当してきました。最大15名規模のプロジェクトで、デザイナー・エンジニア・マーケティング担当との調整も行っています。",
    ],
  },
];

export const skills: { scene: string; items: string }[] = [
  { scene: "実務：フロントエンド", items: "HTML / CSS / Sass / Pug / JavaScript / jQuery / WordPress" },
  { scene: "実務：デザイン・分析", items: "Figma / Photoshop / Illustrator / SQL / BigQuery / Adobe Analytics" },
  { scene: "個人開発：Web", items: "TypeScript / React / Next.js / Tailwind CSS / Cloudflare Workers・D1・R2" },
  { scene: "個人開発：テスト・自動化", items: "Vitest / Playwright / GitHub Actions / Python" },
  { scene: "生成AI", items: "実務：Cursor ／ 個人開発：Claude Code・Codex" },
];

export const profileLinks: Link[] = [
  { label: "GitHub", href: "https://github.com/koizumiiiii" },
  { label: "Zenn", href: "https://zenn.dev/koizumiiiii" },
];

export const contactNote = "お仕事のご相談は、ご紹介元のエージェントを通じてお願いいたします。";

export const sourceUrl = "https://github.com/koizumiiiii/koizumiiiii.github.io";
