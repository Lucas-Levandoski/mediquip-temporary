import type { NextConfig } from "next";

// Build estático para o GitHub Pages: o workflow define NEXT_STATIC_EXPORT=true
// e NEXT_BASE_PATH com o subcaminho do repositório (ex.: /mediquip-temporary).
// Fora do CI (next dev / next build local) nada disso se aplica.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";
const basePath = process.env.NEXT_BASE_PATH || "";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Cache Components e Partial Prefetching ainda não funcionam com output: "export".
  cacheComponents: !isStaticExport,
  partialPrefetching: !isStaticExport,
  ...(isStaticExport && {
    output: "export",
    basePath,
    images: { unoptimized: true },
  }),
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
