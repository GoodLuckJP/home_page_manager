import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["japaneast1-mediap.svc.ms"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "japaneast1-mediap.svc.ms",
      },
    ],
  },
};

export default nextConfig;
