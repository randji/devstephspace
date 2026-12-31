import { createHash, randomUUID } from "node:crypto";
import { BRAND, choiceLabel, draftMessage } from "../parcours.mjs";

const endpoint = "https://api.brevo.com/v3/smtp/email";
const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
);

// L’adresse du visiteur n’est pas vérifiée. Ne jamais y relayer son texte libre,
// ses liens, son téléphone ou le contenu de la notification interne.
export function receipt(data) {
  const given = data.name.trim().split(/\s+/)[0];
  const greeting = /^[\p{L}][\p{L}'’\u002d]{0,29}$/u.test(given) ? `Bonjour ${given},` : "Bonjour,";
  const portfolio = data.context === "portfolio";
  const detail = choiceLabel(data.context, data.choice);
  const label = portfolio ? "Portfolio artiste" : "Votre projet";
  const followUp = portfolio
    ? "Je vais lire votre demande et vous répondre personnellement pour échanger sur votre univers et les œuvres que vous souhaitez présenter."
    : "Je vais lire votre message et vous répondre personnellement pour préciser les prochaines étapes de votre projet.";
  const note = "Un détail à ajouter ? Répondez directement à cet e-mail.";
  const subject = "Votre demande a bien été reçue — " + BRAND;
  const textContent = [greeting, "Merci de m’avoir contacté.", label + " — " + detail,
    followUp, note, "Stéphane\n" + BRAND].join("\n\n");
  const htmlContent = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${subject}</title></head>
<body style="margin:0;background:#faf8f6;color:#30241f;font-family:Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #eadfd7;border-radius:18px">
<tr><td style="padding:22px 26px;background:#59351f;color:#fff;border-radius:17px 17px 0 0;font-size:19px;font-weight:bold">DS Studio <span style="color:#ffcca7">Web</span></td></tr>
<tr><td style="padding:28px 26px;font-size:16px;line-height:1.55;overflow-wrap:anywhere">
<p style="margin:0 0 12px">${escapeHtml(greeting)}</p>
<h1 style="font-family:Georgia,serif;font-size:29px;line-height:1.2;color:#59351f;margin:0 0 20px">Merci de m’avoir contacté.</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:14px 18px;background:#faf3ed;border-left:3px solid #ac4c28">
<span style="font-size:13px;color:#8c4026">${label}</span><br><strong>${escapeHtml(detail)}</strong>
</td></tr></table>
<p style="margin:20px 0 14px">${followUp}</p>
<p style="margin:0 0 24px">${note}</p>
<p style="margin:0;border-top:1px solid #eadfd7;padding-top:18px;color:#59351f"><strong>Stéphane</strong><br>${BRAND}</p>
</td></tr></table></td></tr></table></body></html>`;
  return { subject, htmlContent, textContent };
}

function uncertain() {
  return Object.assign(new Error("provider-status-unknown"), { uncertain: true });
}

async function submit(config, fetcher, message, id, timeout) {
  let response;
  try {
    response = await fetcher(endpoint, {
      method: "POST",
      redirect: "error",
      headers: { "api-key": config.key, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: { email: config.from, name: BRAND },
        headers: { idempotencyKey: id },
        ...message,
      }),
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw uncertain();
  }
  const result = await response.json().catch(() => null);
  if (response.status >= 500 || [408, 409].includes(response.status) || result?.code === "duplicate_parameter")
    throw uncertain();
  if (!response.ok) return false;
  if (typeof result?.messageId !== "string" || !result.messageId.trim()) throw uncertain();
  return true;
}

export function brevoTransport(config, fetcher = fetch, now = Date.now) {
  const confirmations = new Map();
  return async (data, requestId) => {
    const accepted = await submit(config, fetcher, {
      to: [{ email: config.to }],
      replyTo: { email: data.email },
      subject: `${BRAND} — ${choiceLabel(data.context, data.choice)}`,
      textContent: draftMessage(data),
    }, requestId, 6500);
    if (!accepted) return { accepted: false };

    // Le premier envoi est acquis. Un problème de confirmation ne doit jamais
    // inciter à renvoyer la demande ni divulguer l’état d’une adresse au client.
    try {
      const address = data.email.toLowerCase();
      const key = createHash("sha256").update(address).digest("hex");
      const time = now();
      for (const [hash, until] of confirmations) if (until <= time) confirmations.delete(hash);
      if (!confirmations.has(key) && ![config.from, config.to].some((v) => v.toLowerCase() === address)) {
        confirmations.set(key, time + 900000);
        const confirmed = await submit(config, fetcher, {
          to: [{ email: data.email }],
          replyTo: { email: config.from, name: BRAND },
          ...receipt(data),
        }, randomUUID(), 3200);
        if (!confirmed) console.warn("Brevo — accusé de réception refusé.");
      }
    } catch {
      console.warn("Brevo — statut de l’accusé de réception inconnu.");
    }
    return { accepted: true, simulated: false };
  };
}
