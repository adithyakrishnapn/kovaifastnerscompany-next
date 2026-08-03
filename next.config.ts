import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/og-image.jpg",
        destination: "/img/logo.jpg",
      },
    ];
  },
};

export default nextConfig;
