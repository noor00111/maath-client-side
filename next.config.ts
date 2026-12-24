import type { NextConfig } from "next";

const API_URL = process.env.API_URL || "http://localhost:5000";

if (process.env.VERCEL) {
  const missing = ["API_URL", "JWT_SECRET"].filter((key) => !process.env[key]);
  if (missing.length > 0) throw new Error(`Set ${missing.join(" and ")} in the Vercel project settings`);
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
