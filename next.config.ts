import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /blog on its own is a natural guess for the blog index.
      { source: "/blog", destination: "/blogs", permanent: true },
      {
        source: "/blog/9-best-shopify-stores",
        destination: "/blog/shopify-detector-tools-compared",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      // Before page routes, so /blog/[slug] doesn't catch the .md path.
      beforeFiles: [
        // Markdown copy of each post for LLM readers (see app/blog-md).
        { source: "/blog/:slug.md", destination: "/blog-md/:slug" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
