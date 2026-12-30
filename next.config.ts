import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages && !process.env.PAGES_CUSTOM_DOMAIN ? "/Personal-Portfolio" : "";

const nextConfig: NextConfig = {
  output: pages ? "export" : "standalone",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Only UI routes are exported. The legacy API handlers require a server.
  ...(pages ? { pageExtensions: ["tsx", "jsx"], images: { unoptimized: true } } : {}),
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
