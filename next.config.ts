import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://petersuz-001-site1.ltempurl.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;