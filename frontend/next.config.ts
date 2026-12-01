import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Capacitor — generates static HTML/CSS/JS in the `out/` folder
  output: "export",

  // Disable image optimization (not supported in static export)
  images: {
    unoptimized: true,
  },

  devIndicators: false,

  // Trailing slash ensures proper routing in Capacitor's file:// protocol
  trailingSlash: true,
};

export default nextConfig;
