import content from "./studio-content.json";
import { publicConfig } from './public';

// Valeurs de travail centralisées, à modifier ici ou dans studio-content.json.
export const studio = {
  ...content,
  brand: { ...content.brand, name: publicConfig.brand, logo: "/logoDSteph.png" },
  contact: { ...content.contact, email: publicConfig.contactEmail, referenceEmail: publicConfig.referenceEmail },
  portfolio: {
    url: `${publicConfig.demoOrigin}/`,
    verifiedOn: "2026-12-13",
    image: "/studio/images/portfolio-prototype.webp",
  },
};
