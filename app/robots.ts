import type { MetadataRoute } from "next";
import { publicConfig } from "./config/public";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...((process.env.DS_DEPLOYMENT === "preview" || process.env.VERCEL_ENV === "preview") ? { disallow: "/" } : { allow: "/", disallow: "/api/" }),
    },
    sitemap: publicConfig.studioOrigin + "/sitemap.xml",
  };
}
