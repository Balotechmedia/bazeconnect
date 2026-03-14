import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Removed standalone output for better cloud deployment compatibility
  // output: "standalone",

  /* config options here */
  typescript: {
    ignoreBuildErrors: false, // Enable TypeScript error checking for deployment
  },
  reactStrictMode: false,
};

export default nextConfig;
