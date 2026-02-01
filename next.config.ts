import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/aaa-auto-lauderhill",
  assetPrefix: "/aaa-auto-lauderhill/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
