import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve local images without requiring a Cloudflare Images binding.
  images: { unoptimized: true },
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
