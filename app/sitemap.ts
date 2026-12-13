import type { MetadataRoute } from "next";
import { publicConfig } from "./config/public";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio-artiste", "/mentions-legales"].map((route) => ({
    url: publicConfig.studioOrigin + route,
  }));
}
