import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mesmo modelo de cache dos MVPs.
  cacheComponents: false,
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
