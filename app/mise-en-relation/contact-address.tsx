"use client";
import { useRef, useState } from "react";
import { Copy } from "lucide-react";
import { studio } from "@/app/config/studio";

export function ContactAddress() {
  const link = useRef<HTMLAnchorElement>(null);
  const [feedback, setFeedback] = useState("");
  const email = studio.contact.email || studio.contact.referenceEmail;
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Adresse copiée");
    } catch {
      if (!link.current) return;
      window.getSelection()?.selectAllChildren(link.current);
      setFeedback("Adresse sélectionnée. Utilisez la commande Copier.");
    }
  }
  return (
    <>
      <div className="email">
        <a
          ref={link}
          href={"mailto:" + email + "?subject=" + encodeURIComponent("Application de mise en relation")}
        >
          {email}
        </a>
        <button type="button" id="copy" aria-label="Copier l’adresse e-mail" onClick={copy}>
          <Copy size={18} aria-hidden="true" />
        </button>
      </div>
      <small id="feedback" role="status">
        {feedback}
      </small>
    </>
  );
}
