import { config } from "@repo/next-config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...config,
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/parallax.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
