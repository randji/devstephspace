"use client";

import { useEffect, useState, type FormEvent } from "react";
import { studio } from "@/app/config/studio";

type ContactFormProps = {
  offerOptions?: { value: string; label: string }[];
  buttonClassName?: string;
};

export function ContactForm({ offerOptions, buttonClassName = "ds-button" }: ContactFormProps) {
  const [need, setNeed] = useState("");
  const [status, setStatus] = useState("");
  const labels = studio.contact.formLabels;
  const selected = offerOptions?.find(option => option.value === need)?.label || need;
  const directEmail = `mailto:${studio.contact.email}${offerOptions && need ? `?subject=${encodeURIComponent(`Votre projet — ${selected}`)}&body=${encodeURIComponent(`Formule : ${selected}`)}` : ""}`;
  useEffect(() => {
    const readOffer = () => {
      if (!offerOptions) return;
      const offer = new URLSearchParams(window.location.search).get("offre") || "";
      setNeed(offerOptions.some(option => option.value === offer) ? offer : "");
      setStatus("");
    };
    readOffer();
    const onNeed = (event: Event) => { setNeed((event as CustomEvent<string>).detail); setStatus(""); };
    window.addEventListener("studio-contact-need", onNeed);
    window.addEventListener("popstate", readOffer);
    return () => {
      window.removeEventListener("studio-contact-need", onNeed);
      window.removeEventListener("popstate", readOffer);
    };
  }, [offerOptions]);

  function chooseNeed(value: string) {
    setNeed(value);
    setStatus("");
    if (offerOptions) {
      const url = new URL(window.location.href);
      if (value) url.searchParams.set("offre", value);
      else url.searchParams.delete("offre");
      window.history.replaceState(null, "", url);
    }
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = selected ? `Votre projet — ${selected}` : `Projet avec ${studio.brand.name}`;
    const body = `Nom : ${data.get("name")}\nE-mail : ${data.get("email")}\n${offerOptions ? "Formule" : "Besoin"} : ${selected || "À préciser"}\n\n${data.get("body")}`;
    window.location.href = `mailto:${studio.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Votre messagerie a été sollicitée. Vérifiez le brouillon puis envoyez-le depuis celle-ci. Aucun message n’a été envoyé par ce site.");
  }
  return <div className="contact-form-wrap" id="contact-form" tabIndex={-1}>
    <h3>Racontez-moi votre projet.</h3>
    <p id="contact-help">Ce formulaire prépare un e-mail dans votre messagerie. Vous pouvez aussi écrire directement à <a href={directEmail}>{studio.contact.email}</a>.</p>
    <form onSubmit={prepareEmail} action={`mailto:${studio.contact.email}`} method="get" aria-describedby="contact-help">
      <div className="form-grid">
        <label htmlFor="contact-name">{labels.name}<input id="contact-name" name="name" autoComplete="name" required maxLength={120} /></label>
        <label htmlFor="contact-email">{labels.email}<input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label htmlFor="contact-need">{offerOptions ? "Votre formule" : labels.need}<select id="contact-need" name="need" value={need} onChange={(event) => chooseNeed(event.target.value)}>
        {offerOptions ? offerOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>) : <>
          <option value="">À préciser ensemble</option>
          {studio.services.items.map((service) => <option key={service.id}>{service.contactNeed}</option>)}
          <option>Projet Taxi entre nous</option>
          <option>Illustration / conception</option>
        </>}
      </select></label>
      {offerOptions && <p className="form-offer-summary" aria-live="polite" aria-atomic="true">{need ? `Formule choisie : ${offerOptions.find(option => option.value === need)?.label || need}` : ""}</p>}
      <label htmlFor="contact-message">{labels.message}<textarea id="contact-message" name="body" required rows={5} maxLength={3000} /></label>
      <p className="form-note">Nom, e-mail et message sont requis. Aucun envoi automatique ni stockage sur ce site.</p>
      <button className={buttonClassName} type="submit">Préparer mon e-mail</button>
      <p className="form-status" role="status">{status}</p>
    </form>
  </div>;
}
