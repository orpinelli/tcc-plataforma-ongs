import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Desativado nos dois MVPs para manter a comparação focada na estrutura do código.
  cacheComponents: false,
  // Fotos da galeria (até 3 MB) passam pela Server Action.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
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
