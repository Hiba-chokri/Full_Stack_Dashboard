import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Hide the bottom-left route / Turbopack dev badge; errors still use the overlay. */
  devIndicators: false,
};

export default nextConfig;
