import type { NextConfig } from "next";

// GitHub Pagesで配信するため、静的なファイルとして書き出す。
// Cache ComponentsとPartial Prefetchingは静的書き出しに未対応のため使わない。
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
