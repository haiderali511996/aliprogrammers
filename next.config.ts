import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // admin image uploads go through a server action
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
