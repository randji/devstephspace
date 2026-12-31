"use client";

import { studio } from "@/app/config/studio";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

type Page = "home" | "portfolio" | "relation";
type Destination = { label: string; href: string };

export function StudioMenu({ page = "home", sections = [], contact = "#contact-form" }: {
  page?: Page;
  sections?: Destination[];
  contact?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const home = page === "home" ? "" : "/";
  const links = [
    ...(home ? [{ href: "/", label: "Accueil" }] : []),
    { href: home + "#projets", label: "Réalisations" },
    { href: home + "#studio", label: "Services" },
    { href: home + "#stephane", label: "Le studio" },
    ...(page === "portfolio" ? [] : [{ href: "/portfolio-artiste", label: "Portfolio artiste" }]),
    ...(page === "relation" ? [] : [{ href: "/mise-en-relation", label: "Mise en relation" }]),
    { href: contact, label: "Contact" },
  ];

  function close(href?: string) {
    dialog.current?.close();
    if (href?.startsWith("#")) {
      requestAnimationFrame(() => document.getElementById(href.slice(1))?.focus({ preventScroll: true }));
    }
  }

  return <>
    <button className="studio-menu" aria-label="Ouvrir le menu" type="button" aria-expanded={open}
      aria-haspopup="dialog" aria-controls="studio-dialog"
      onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
      <Menu size={19} aria-hidden="true" /><span>Menu</span>
    </button>
    <dialog ref={dialog} id="studio-dialog" aria-labelledby="studio-menu-title"
      onClose={() => setOpen(false)}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div>
        <strong id="studio-menu-title">{studio.brand.name}</strong>
        <button type="button" aria-label="Fermer le menu" onClick={() => close()}><X aria-hidden="true" /></button>
      </div>
      <nav aria-label="Navigation du studio">
        {links.map(({ label, href }) => <a key={href} href={href} onClick={() => close(href)}>{label}</a>)}
      </nav>
      {sections.length > 0 && <nav aria-label="Sur cette page">
        <strong>Sur cette page</strong>
        {sections.map(({ label, href }) => <a key={href} href={href} onClick={() => close(href)}>{label}</a>)}
      </nav>}
    </dialog>
  </>;
}
