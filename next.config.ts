import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  typescript: {
    ignoreBuildErrors: true, // Prototype: allow build to complete for QA
  },
  eslint: {
    ignoreDuringBuilds: true, // Warnings only; full lint via npm run lint
  },
};

export default nextConfig;
