import type { NextConfig } from "next";
import path from "node:path";

// PAGES=1 builds a static preview for GitHub Pages (scripts/deploy-pages.sh). No server there: no /api/lead.
const pages = process.env.PAGES === "1";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  ...(pages ? { output: "export" as const, basePath: base, trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
