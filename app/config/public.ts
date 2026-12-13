import {
  BRAND,
  CURRENT_ORIGIN,
  CURRENT_DEMO_ORIGIN,
  REFERENCE_EMAIL,
  verifiedAddress,
  normalizeOrigin,
} from "@/lib/parcours.mjs";

const local = process.env.NODE_ENV !== "production";
// Accès statiques requis pour l'injection Next.js des seules valeurs publiques.
export const publicConfig = Object.freeze({
  brand: BRAND,
  studioOrigin: normalizeOrigin(
    process.env.NEXT_PUBLIC_STUDIO_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL || CURRENT_ORIGIN,
    { local },
  ),
  demoOrigin: normalizeOrigin(process.env.NEXT_PUBLIC_DEMO_ORIGIN || CURRENT_DEMO_ORIGIN, { local }),
  contactEmail: verifiedAddress(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  referenceEmail: REFERENCE_EMAIL,
});
