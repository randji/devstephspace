import type { NextConfig } from "next";

const standalone = Boolean(process.env.DS_DEPLOYMENT);
const preview = process.env.DS_DEPLOYMENT === "preview" || process.env.VERCEL_ENV === "preview";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  ...(standalone && {
    output: "standalone",
    poweredByHeader: false,
    experimental: { cpus: 2 },
  }),
  async headers() {
    const rules = [];
    if (preview) {
      rules.push({ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
    }
    if (standalone) {
      // Les noms des médias sont stables mais leur contenu peut évoluer.
      for (const source of ["/studio/:path*", "/ds-relation/:path*", "/ds-stephane/:path*", "/logoDSteph.png"]) {
        rules.push({ source, headers: [{ key: "Cache-Control", value: "public, max-age=3600" }] });
      }
    }
    return rules;
  },
};

export default nextConfig;
