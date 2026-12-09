import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow mobile testing over the local network during development.
  allowedDevOrigins: process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN] : [],
};

export default nextConfig;
