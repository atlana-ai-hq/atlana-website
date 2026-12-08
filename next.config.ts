import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/atlana", destination: "/station", permanent: true },
      { source: "/changelog/atlana", destination: "/changelog/station", permanent: true },
    ];
  },
};

export default nextConfig;
