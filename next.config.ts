import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  images: {
    // Static export to Hostinger — Next.js image optimisation is unavailable
    // at runtime; unoptimized serves images at their original resolution.
    // For WebP delivery, pre-optimise images before committing (e.g. use
    // sharp/squoosh to convert PNG/JPEG to WebP at ≤80% quality).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
