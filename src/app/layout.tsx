import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl = "https://koizumiiiii.github.io";
const title = "koizumiiiii | フロントエンドエンジニアのポートフォリオ";
const description =
  "Web制作・フロントエンド約14年のkoizumiiiiiのポートフォリオ。React・Next.jsで開発・運用しているmarumieSteam、WindowsアプリのBaketa、実装と開発の進め方を書いた記事を紹介します。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "koizumiiiii",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/images/marumiesteam.webp", width: 1280, height: 740 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${notoSansJp.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
