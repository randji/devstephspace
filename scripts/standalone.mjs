// Ne conserver dans l'image que les réglages publics utilisés par les pages statiques.
import { readFileSync, writeFileSync } from "node:fs";
import { contactConfiguration, publicContactConfiguration } from "../lib/contact/server.mjs";
import { normalizeOrigin } from "../lib/parcours.mjs";

const settingsFile = new URL("../studio-build.json", import.meta.url);
if (process.argv[2] === "prepare") {
  const {
    DS_DEPLOYMENT, DS_HOSTING_LABEL = "", NEXT_PUBLIC_STUDIO_ORIGIN,
    NEXT_PUBLIC_DEMO_ORIGIN, NEXT_PUBLIC_CONTACT_EMAIL = "", CONTACT_MODE = "disabled",
  } = process.env;
  if (!["production", "preview"].includes(DS_DEPLOYMENT))
    throw new Error("Choisir preview ou production pour DS_DEPLOYMENT.");
  if (DS_DEPLOYMENT === "production" && !DS_HOSTING_LABEL.trim())
    throw new Error("Renseigner DS_HOSTING_LABEL pour les mentions de l’hébergeur en production.");
  normalizeOrigin(NEXT_PUBLIC_STUDIO_ORIGIN);
  normalizeOrigin(NEXT_PUBLIC_DEMO_ORIGIN);
  publicContactConfiguration({ ...process.env, NODE_ENV: "production" });
  writeFileSync(settingsFile, JSON.stringify({
    DS_DEPLOYMENT, DS_HOSTING_LABEL, NEXT_PUBLIC_STUDIO_ORIGIN,
    NEXT_PUBLIC_DEMO_ORIGIN, NEXT_PUBLIC_CONTACT_EMAIL, CONTACT_MODE,
  }));
} else {
  const settings = JSON.parse(readFileSync(settingsFile, "utf8"));
  for (const [name, value] of Object.entries(settings)) {
    if (process.env[name] !== undefined && process.env[name] !== value)
      throw new Error(`${name} diffère de la version compilée. Reconstruire l’image.`);
    process.env[name] = value;
  }
  contactConfiguration();
  // Docker définit aussi HOSTNAME avec l'identifiant du conteneur.
  process.env.HOSTNAME = "0.0.0.0";
  await import("../server.js");
}
