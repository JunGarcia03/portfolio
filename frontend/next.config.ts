import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // devIndicators: false, // Disable the "Fast Refresh" indicator in development mode
  output: "export",  // Required for static export to GitHub Pages
  images: {
    unoptimized: true, // Required for Next.js Image component on GitHub Pages
  },
};

export default nextConfig;
