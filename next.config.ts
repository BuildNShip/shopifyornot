import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blog/9-best-shopify-stores",
        destination: "/blog/shopify-detector-tools-compared",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
