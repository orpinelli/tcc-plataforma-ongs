import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Desativado nos dois MVPs para manter a comparação focada na estrutura do código.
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
