import type { NextConfig } from "next";
import { zoneRewrites } from "./src/lib/zones";

const nextConfig: NextConfig = {
  rewrites: async () => zoneRewrites(process.env),
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Each site is a standalone project, so pin the root here.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
