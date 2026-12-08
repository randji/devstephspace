import content from "./studio-content.json";
import { siteConfig } from "./site";

// Valeurs de travail centralisées, à modifier ici ou dans studio-content.json.
export const studio = {
  ...content,
  brand: { ...content.brand, logo: "/logoDSteph.png" },
  contact: { ...content.contact, email: siteConfig.email },
  portfolio: {
    url: content.projects.items[0].candidateDemoUrl!,
    verifiedOn: "2026-12-08",
    image: "/studio/images/portfolio-prototype.webp",
  },
};
