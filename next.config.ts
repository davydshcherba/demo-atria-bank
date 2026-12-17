import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Dither sources come from Unsplash. They are fetched through the Next image
    // optimizer, so the browser sees them as same-origin and the canvas is never
    // tainted (no CORS dance), and they arrive already resized.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Dots are sampled on a ~6px grid, so low quality loses nothing visible.
    qualities: [50, 75],
    deviceSizes: [640, 828, 1200, 1920, 2048],
    imageSizes: [256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    formats: ["image/avif", "image/webp"],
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
