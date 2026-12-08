import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small) CSS into the HTML so it is not a render-blocking request.
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: "/contact",
        destination: "/support",
        permanent: true,
      },
      // Legacy pre-rewrite URLs (e.g. /project/detail/3) still indexed by
      // Google — no reliable mapping from old numeric IDs to current
      // products exists, so send them all to the flagship product page
      // instead of 404.
      {
        source: "/project/:path*",
        destination: "/software/mabi",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
