import { createHash } from "node:crypto";
import {
  BRAND,
  normalizeOrigin,
  verifiedAddress,
  CURRENT_ORIGIN,
  choiceLabel,
  draftMessage,
  needs,
  offers,
} from "../parcours.mjs";
const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
function contactSettings(env) {
  const mode = env.CONTACT_MODE || "disabled";
  if (!["disabled", "test", "live"].includes(mode))
    throw new Error("CONTACT_MODE : disabled, test ou live attendu.");
  if (mode === "test" && (env.NODE_ENV === "production" || env.VERCEL))
    throw new Error("CONTACT_MODE=test est interdit en production.");
  const origin = normalizeOrigin(env.NEXT_PUBLIC_STUDIO_ORIGIN || env.NEXT_PUBLIC_SITE_URL || CURRENT_ORIGIN, {
    local: env.NODE_ENV !== "production",
  });
  if (mode === "live" && (env.NODE_ENV !== "production" || env.VERCEL_ENV === "preview" || env.DS_DEPLOYMENT === "preview"))
    throw new Error("Envoi réel interdit en développement et en prévisualisation.");
  return { mode, origin, publicEmail: verifiedAddress(env.NEXT_PUBLIC_CONTACT_EMAIL) };
}
export function contactConfiguration(env = process.env) {
  const settings = contactSettings(env);
  if (
    settings.mode === "live" &&
    (!emailPattern.test(env.CONTACT_FROM || "") ||
      !emailPattern.test(env.CONTACT_TO || "") ||
      !env.CONTACT_PROVIDER_KEY)
  )
    throw new Error("CONTACT_FROM, CONTACT_TO et CONTACT_PROVIDER_KEY sont requis pour live.");
  return {
    ...settings,
    from: env.CONTACT_FROM || "",
    to: env.CONTACT_TO || "",
    key: env.CONTACT_PROVIDER_KEY || "",
    testScenario: env.CONTACT_TEST_SCENARIO || "success",
  };
}
export function publicContactConfiguration(env = process.env) {
  // Le rendu statique du conteneur ne reçoit jamais les identifiants Resend.
  // La configuration complète reste obligatoire au démarrage et dans la route.
  const c = env.DS_DEPLOYMENT ? contactSettings(env) : contactConfiguration(env);
  return { mode: c.mode, email: c.publicEmail };
}
export function validateContact(raw) {
  const data = {
    context: raw?.context,
    choice: raw?.choice,
    name: typeof raw?.name === "string" ? raw.name.trim() : "",
    email: typeof raw?.email === "string" ? raw.email.trim() : "",
    phone: typeof raw?.phone === "string" ? raw.phone.trim() : "",
    body: typeof raw?.body === "string" ? raw.body.trim() : "",
  };
  const errors = {};
  if (!["home", "portfolio"].includes(data.context)) errors.context = "Contexte invalide.";
  if (data.name.length < 1 || data.name.length > 120 || /[\r\n]/.test(data.name))
    errors.name = "Indiquez un nom de 1 à 120 caractères.";
  if (data.email.length > 254 || !emailPattern.test(data.email))
    errors.email = "Indiquez une adresse e-mail valide.";
  if (
    (raw?.phone != null && typeof raw.phone !== "string") ||
    data.phone.length > 50 ||
    (data.phone && !/^[+\d ().-]+$/.test(data.phone))
  )
    errors.phone = "Vérifiez votre numéro de téléphone.";
  if (data.body.length < 1 || data.body.length > 3000) errors.body = "Indiquez un message de 1 à 3 000 caractères.";
  if (typeof data.choice !== "string" || !Object.hasOwn(data.context === "portfolio" ? offers : needs, data.choice))
    errors.choice = "Choisissez une option de la liste.";
  return { data, errors };
}
export function testTransport(scenario = "success", delay = 40) {
  return async () => {
    await new Promise((r) => setTimeout(r, delay));
    if (scenario === "delay") throw Object.assign(new Error("timeout"), { uncertain: true });
    if (scenario === "unavailable") throw Object.assign(new Error("unavailable"), { uncertain: false });
    if (scenario === "refused") return { accepted: false };
    return { accepted: true, simulated: true };
  };
}
export function resendTransport(config, fetcher = fetch) {
  return async (data, requestId) => {
    let response;
    try {
      response = await fetcher("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.key}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `ds-studio/${requestId}`,
        },
        body: JSON.stringify({
          from: config.from,
          to: [config.to],
          reply_to: data.email,
          subject: `${BRAND} — ${choiceLabel(data.context, data.choice)}`,
          text: draftMessage(data),
        }),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      throw Object.assign(new Error("provider-status-unknown"), { uncertain: true });
    }
    if (response.status >= 500 || [408, 409].includes(response.status))
      throw Object.assign(new Error("provider-status-unknown"), { uncertain: true });
    if (!response.ok) return { accepted: false };
    const result = await response.json().catch(() => null);
    if (typeof result?.id !== "string" || !result.id)
      throw Object.assign(new Error("provider-status-unknown"), { uncertain: true });
    return { accepted: true, simulated: false };
  };
}
export function createContactService({
  config,
  transport = undefined,
  now = () => Date.now(),
  limit = 5,
  windowMs = 900000,
}) {
  const requests = new Map(),
    rates = new Map(),
    send = transport || (config.mode === "test" ? testTransport(config.testScenario) : resendTransport(config));
  return async function handle({ raw, origin, ip = "unknown", bytes = 0 }) {
    const response = (status, body) => ({ status, body });
    if (config.mode === "disabled")
      return response(503, {
        code: "disabled",
        message: "L’envoi en ligne n’est pas activé. Préparez et copiez votre demande.",
      });
    if (config.mode === "test" && process.env.NODE_ENV === "production")
      return response(503, { code: "disabled", message: "Transport de test indisponible en production." });
    if (origin !== config.origin)
      return response(403, { code: "origin", message: "Origine de la demande non autorisée." });
    if (bytes > 16384) return response(413, { code: "size", message: "La demande est trop volumineuse." });
    if (raw?.website) return response(400, { code: "refused", message: "La demande n’a pas été acceptée." });
    const { data, errors } = validateContact(raw);
    if (Object.keys(errors).length)
      return response(422, { code: "validation", errors, message: "Vérifiez les champs signalés." });
    const requestId = raw?.requestId;
    if (typeof requestId !== "string" || !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(requestId))
      return response(422, { code: "reference", message: "Référence de demande invalide." });
    const timestamp = now();
    for (const [key, value] of requests) if (timestamp - value.time > 86400000) requests.delete(key);
    for (const [key, value] of rates) if (timestamp - value.time > windowMs) rates.delete(key);
    const fingerprint = createHash("sha256").update(JSON.stringify(data)).digest("hex"),
      previous = requests.get(requestId);
    if (previous) {
      if (previous.hash !== fingerprint)
        return response(409, { code: "changed", message: "Cette référence correspond à une autre demande." });
      if (previous.result) return previous.result;
      return response(409, {
        code: previous.uncertain ? "uncertain" : "pending",
        uncertain: Boolean(previous.uncertain),
        message: previous.uncertain
          ? "Statut incertain : ne renvoyez pas la demande. Utilisez l’alternative de contact."
          : "Cette demande est déjà en cours.",
      });
    }
    const address = createHash("sha256").update(ip).digest("hex"),
      rate = rates.get(address) || { time: timestamp, count: 0 };
    if (rate.count >= limit)
      return response(429, { code: "rate", message: "Trop de demandes. Patientez avant de réessayer." });
    rate.count++;
    rates.set(address, rate);
    // Ne retenir ni coordonnées ni message : uniquement empreinte, état et réponse sans PII.
    const entry = { time: timestamp, hash: fingerprint };
    requests.set(requestId, entry);
    try {
      const result = await send(data, requestId);
      if (!result.accepted) {
        requests.delete(requestId);
        return response(502, {
          code: "refused",
          message: "Le service a refusé la demande. Vos champs sont conservés.",
        });
      }
      const resultResponse = response(200, {
        ok: true,
        simulated: Boolean(result.simulated),
        message: result.simulated
          ? "Test local réussi : aucun e-mail n’a été envoyé."
          : "Merci, votre demande a été transmise.",
      });
      entry.result = resultResponse;
      return resultResponse;
    } catch (error) {
      if (error.uncertain) {
        entry.uncertain = true;
        return response(504, {
          code: "uncertain",
          uncertain: true,
          message: "Le statut de la demande est incertain. Ne la renvoyez pas ; utilisez l’alternative de contact.",
        });
      }
      requests.delete(requestId);
      return response(503, { code: "unavailable", message: "Service indisponible. Vos champs sont conservés." });
    }
  };
}
