"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  REFERENCE_EMAIL,
  needs,
  offers,
  normalizeNeed,
  normalizeOffer,
  needFromQuery,
  offerFromQuery,
  prepareMailto,
  draftMessage,
} from "@/lib/parcours.mjs";
type Props = {
  context?: "home" | "portfolio";
  config?: { mode: string; email: string };
  title?: string;
  description?: string;
  buttonClassName?: string;
};
export function ContactForm({
  context = "home",
  config = { mode: "disabled", email: "" },
  title = "Racontez-moi votre projet.",
  description,
  buttonClassName = "ds-button",
}: Props) {
  const [choice, setChoice] = useState(context === "portfolio" ? "indefini" : "ensemble"),
    [status, setStatus] = useState(""),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [busy, setBusy] = useState(false),
    [prepared, setPrepared] = useState(""),
    [uncertain, setUncertain] = useState(false);
  const flight = useRef(false),
    reference = useRef(""),
    draft = useRef<HTMLTextAreaElement>(null),
    lastPayload = useRef("");
  useEffect(() => {
    setPrepared("");
    setStatus("");
    setErrors({});
  }, [choice]);
  const contactEmail = config.email || (choice === "relation" ? REFERENCE_EMAIL : "");
  const online = config.mode === "live" || config.mode === "test";
  useEffect(() => {
    const sync = () =>
      setChoice(context === "portfolio" ? offerFromQuery(location.search) : needFromQuery(location.search));
    sync();
    const onChoice = (event: Event) => {
      const detail = (event as CustomEvent<{ context: string; value: string }>).detail;
      if (detail.context === context)
        setChoice(context === "portfolio" ? normalizeOffer(detail.value) : normalizeNeed(detail.value));
    };
    addEventListener("popstate", sync);
    addEventListener("hashchange", sync);
    addEventListener("studio-contact-choice", onChoice);
    return () => {
      removeEventListener("popstate", sync);
      removeEventListener("hashchange", sync);
      removeEventListener("studio-contact-choice", onChoice);
    };
  }, [context]);
  function choose(value: string) {
    setChoice(value);
    setErrors({});
    const url = new URL(location.href),
      key = context === "portfolio" ? "offre" : "besoin";
    url.searchParams.set(key, value);
    history.pushState(null, "", url);
  }
  function payload(form: HTMLFormElement) {
    const data = new FormData(form);
    return {
      context,
      choice,
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      body: String(data.get("body") || ""),
      website: String(data.get("website") || ""),
    };
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (flight.current) return;
    const form = event.currentTarget,
      data = payload(form);
    setErrors({});
    setStatus("");
    if (!data.name.trim() || !data.body.trim() || (data.phone && !/^[+0-9 ().-]+$/.test(data.phone))) {
      const field = !data.name.trim() ? "name" : !data.body.trim() ? "body" : "phone";
      setErrors({ [field]: field === "phone" ? "Vérifiez votre numéro de téléphone." : "Complétez ce champ." });
      form.querySelector<HTMLElement>('[name="' + field + '"]')?.focus();
      return;
    }
    if (!online) {
      const text = draftMessage(data);
      setPrepared(text);
      if (contactEmail) {
        location.href = prepareMailto(contactEmail, data);
        setStatus(
          "Votre messagerie a été sollicitée. Terminez l’envoi dans celle-ci. Aucun message envoyé par ce site.",
        );
      } else setStatus("Votre demande est prête à copier. Aucun message n’a été envoyé.");
      return;
    }
    if (uncertain) {
      setPrepared(draftMessage(data));
      setStatus(
        "Le statut précédent est incertain. Aucun nouvel envoi lancé. Copiez votre demande pour la conserver.",
      );
      return;
    }
    const serialized = JSON.stringify(data);
    if (lastPayload.current !== serialized) {
      reference.current = crypto.randomUUID();
      lastPayload.current = serialized;
    } else reference.current ||= crypto.randomUUID();
    flight.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, requestId: reference.current }),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus(result.message || "La demande n’a pas été transmise. Vos champs sont conservés.");
        setPrepared(draftMessage(data));
        if (result.uncertain) setUncertain(true);
        if (result.errors) {
          setErrors(result.errors);
          const field = Object.keys(result.errors)[0];
          requestAnimationFrame(() =>
            form.querySelector<HTMLElement>(`[name="${field === "choice" ? "need" : field}"]`)?.focus(),
          );
        }
        return;
      }
      if (result.ok !== true || (config.mode === "test" && !result.simulated))
        throw new Error("Réponse non confirmée");
      if (result.simulated) {
        setStatus("Test local réussi : aucun e-mail n’a été envoyé. Vos champs sont conservés.");
        return;
      }
      setStatus("Merci, votre demande a été transmise.");
      if (JSON.stringify(payload(form)) === serialized) form.reset();
      reference.current = "";
      lastPayload.current = "";
      setPrepared("");
    } catch {
      setUncertain(true);
      setPrepared(draftMessage(data));
      setStatus("Le statut de la demande est incertain. Ne renvoyez pas le message ; copiez-le pour le conserver.");
    } finally {
      flight.current = false;
      setBusy(false);
    }
  }
  const error = (field: string) =>
    errors[field] ? (
      <span className="field-error" id={`error-${field}`}>
        {errors[field]}
      </span>
    ) : null;
  return (
    <div className="contact-form-wrap" id="contact-form" tabIndex={-1} data-contact-mode={config.mode}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <p id="contact-help">
        {config.mode === "test"
          ? "Mode de test local : aucun e-mail réel ne sera envoyé."
          : online
            ? "Votre demande sera transmise à Stéphane via Brevo. Vous pourrez répondre directement à l’accusé de réception."
            : contactEmail
              ? "Ce formulaire ouvre votre messagerie. Vous devrez terminer vous-même l’envoi."
              : "L’envoi en ligne n’est pas encore activé. Préparez et copiez votre demande. Aucun message ne sera transmis ici."}
      </p>
      <form
        action="/api/contact"
        method="post"
        onSubmit={submit}
        onInput={() => {
          if (prepared) setPrepared("");
          if (status) setStatus("");
        }}
        aria-describedby="contact-help"
        aria-busy={busy}
      >
        <div className="form-grid">
          <label htmlFor="contact-name">
            Votre nom (requis)
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
            {error("name")}
          </label>
          <label htmlFor="contact-email">
            Votre e-mail (requis)
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
            />
            {error("email")}
          </label>
        </div>
        <label htmlFor="contact-phone">
          Téléphone (facultatif)
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={50}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {error("phone")}
        </label>
        <label htmlFor="contact-need">
          {context === "portfolio" ? "Votre formule" : "Votre besoin (facultatif)"}
          <select
            id="contact-need"
            name="need"
            value={choice}
            onChange={(event) => choose(event.target.value)}
            aria-invalid={Boolean(errors.choice)}
            aria-describedby={errors.choice ? "error-choice" : undefined}
          >
            {context === "portfolio"
              ? Object.entries(offers).map(([key, offer]) => (
                  <option key={key} value={key}>
                    {offer.label}
                  </option>
                ))
              : Object.entries(needs).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
          </select>
          {error("choice")}
        </label>
        <label htmlFor="contact-message">
          Votre message (requis)
          <textarea
            id="contact-message"
            name="body"
            required
            rows={5}
            maxLength={3000}
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? "error-body" : undefined}
          />
          {error("body")}
        </label>
        <div className="contact-trap" aria-hidden="true">
          <label>
            Votre site
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <p className="form-note">
          Aucune sauvegarde de votre message par ce site dans le navigateur.{" "}
          <a href="/mentions-legales#donnees">Utilisation des données</a>.
        </p>
        <button className={buttonClassName} type="submit" disabled={busy}>
          {busy
            ? "Demande en cours…"
            : uncertain
              ? "Préparer une copie"
              : config.mode === "test"
                ? "Tester la demande (sans envoi)"
                : online
                  ? "Envoyer ma demande"
                  : contactEmail
                    ? "Préparer mon e-mail"
                    : "Préparer ma demande"}
        </button>
        <p className="form-status" role="status" aria-live="polite">
          {status}
        </p>
        {prepared && (
          <div className="prepared-message">
            <label htmlFor="prepared-message">
              Votre demande prête à copier
              <textarea id="prepared-message" ref={draft} value={prepared} readOnly rows={8} />
            </label>
            <button
              className={buttonClassName}
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(prepared);
                  setStatus("Texte copié.");
                } catch {
                  draft.current?.focus();
                  draft.current?.select();
                  setStatus("Sélectionnez puis copiez le texte ci-dessous.");
                }
              }}
            >
              Copier le message
            </button>
            {contactEmail && <a href={`mailto:${contactEmail}`}>Écrire à {contactEmail}</a>}
          </div>
        )}
      </form>
    </div>
  );
}
