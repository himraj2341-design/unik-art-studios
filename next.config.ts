import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are the product here, so every one is served near-lossless.
  images: { qualities: [90] },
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
