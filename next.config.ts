import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "@sentry/node"],
  outputFileTracingIncludes: {
    "/**": [
      "./config/pd_taxonomy.yaml",
      "./fixtures/items.json",
      "./fixtures/nip-mopng-projects.json",
      "./fixtures/demo-state.json",
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" }],
      },
    ];
  },
};

export default nextConfig;
