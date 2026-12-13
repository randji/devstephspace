import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  async headers() { return process.env.VERCEL_ENV==='preview' ? [{source:'/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}] : []; },
};

export default nextConfig;
