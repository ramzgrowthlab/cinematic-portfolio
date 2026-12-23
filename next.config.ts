import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a case study panel grow into its own page.
  experimental: { viewTransition: true },
  // Keeps the build inside this folder when a parent folder has its own lockfile.
  turbopack: { root: __dirname },
};

export default nextConfig;
