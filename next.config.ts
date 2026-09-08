import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: process.env.SUPABASE_URL
      ? [new URL(`${process.env.SUPABASE_URL}/storage/v1/object/public/**`)]
      : [],
  },
};

export default nextConfig;
