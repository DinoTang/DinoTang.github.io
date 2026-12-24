import type { NextConfig } from "next";

/** GitHub Pages serves plain files, so that build is exported. Vercel uses the normal build. */
const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(staticExport && { output: "export" }),
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"], unoptimized: staticExport },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
