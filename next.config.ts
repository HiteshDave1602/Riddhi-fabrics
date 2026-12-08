import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: this is a fully static site, and with it on,
  // unknown URLs stream a 200 "soft 404". Without it, `dynamicParams = false` on the
  // product routes returns a real 404 for any slug not in /data.
  cacheComponents: false,
  poweredByHeader: false,
  // Hide the "N" badge shown in `npm run dev` (never shown on the live site anyway).
  // Errors still pop up in development.
  devIndicators: false,
  images: {
    // Serve modern formats; next/image converts JPG/PNG sources automatically.
    formats: ["image/avif", "image/webp"],
    // 75 = default; 55 = hero background (sits under a dark overlay, so lower quality is invisible)
    qualities: [55, 75],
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
