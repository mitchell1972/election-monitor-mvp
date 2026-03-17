import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/election-monitor-mvp',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
