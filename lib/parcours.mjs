export const BRAND = "DS Studio Web";
export const CURRENT_ORIGIN = "https://devstephspace.vercel.app";
export const CURRENT_DEMO_ORIGIN = "https://portfolioartist-eosin.vercel.app";
export const REFERENCE_EMAIL = "contact@dsstudioweb.fr";

export function normalizeOrigin(value, { local = false } = {}) {
  if (typeof value !== "string" || value.trim() !== value || !/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(value))
    throw new TypeError("Configuration : une origine HTTP(S) seule est attendue.");
  const url = new URL(value);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (loopback ? !local : url.protocol !== "https:" || url.port !== "")
    throw new TypeError("Configuration : HTTPS sans port est requis ; HTTP est réservé au développement local.");
  return url.origin;
}
export const needs = Object.freeze({
  ensemble: "À préciser ensemble",
  site: "Site internet",
  application: "Application sur mesure",
  solutions: "Solution du studio",
  relation: "Application de mise en relation",
});
function pricedOffer(name, amount, startingAt = false) {
  return Object.freeze({
    label: name + " — " + (startingAt ? "à partir de " : "") + amount + " €",
    amount,
    startingAt,
  });
}
export const offers = Object.freeze({
  indefini: { label: "À définir", amount: null, startingAt: false },
  presentation: pricedOffer("Présentation", 300),
  portfolio: pricedOffer("Portfolio", 790, true),
});
export function normalizeNeed(value) {
  if (typeof value !== "string") return "ensemble";
  return Object.hasOwn(needs, value) ? value : Object.keys(needs).find((key) => needs[key] === value) || "ensemble";
}
export function normalizeOffer(value) {
  return typeof value === "string" && Object.hasOwn(offers, value) ? value : "indefini";
}
function fromQuery(query, key, normalize, fallback) {
  const values = new URLSearchParams(query).getAll(key);
  return values.length === 1 ? normalize(values[0]) : fallback;
}
export const needFromQuery = (query) => fromQuery(query, "besoin", normalizeNeed, "ensemble");
export const offerFromQuery = (query) => fromQuery(query, "offre", normalizeOffer, "indefini");
export function choiceLabel(context, value) {
  return context === "portfolio" ? offers[normalizeOffer(value)].label : needs[normalizeNeed(value)];
}
export function draftMessage(data) {
  return `${BRAND} — Demande de projet\nNom : ${data.name}\nE-mail : ${data.email}\nTéléphone : ${data.phone || "Non renseigné"}\n${data.context === "portfolio" ? "Formule" : "Besoin"} : ${choiceLabel(data.context, data.choice)}\n\n${data.body}`;
}

export function verifiedAddress(value) {
  if (!value) return "";
  if (!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value))
    throw new Error("NEXT_PUBLIC_CONTACT_EMAIL : adresse publique invalide.");
  return value;
}

export function prepareMailto(address, data) {
  if (!verifiedAddress(address)) return "";
  const subject = BRAND + " — " + choiceLabel(data.context, data.choice);
  return (
    "mailto:" +
    address +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(draftMessage(data))
  );
}
