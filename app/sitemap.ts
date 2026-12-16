import type { MetadataRoute } from "next";
import { publicConfig } from "./config/public";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio-artiste", "/mise-en-relation", "/mentions-legales"].map((route) => ({
    url: publicConfig.studioOrigin + route,
  }));
}
