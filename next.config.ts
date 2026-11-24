import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
  // which can be served from GitHub Pages, Vercel or any static host.
  output: "export",
  images: {
    // No image server in a static export; photos are pre-sized by
    // scripts/optimize-images.mjs instead.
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
