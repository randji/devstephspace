"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { studio } from "@/app/config/studio";
import content from "@/app/config/portfolio-content.json";

// Même navigation modale native que le hero, avec les destinations de cette page.
export function PortfolioNavigation({ relation = false }: { relation?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);
  const [open, setOpen] = useState(false);
  const contactHref = relation ? "/?besoin=relation#contact-form" : "#contact-portfolio";
  const links = relation
    ? [
        { href: "#solution", label: "La solution" },
        { href: "#metiers", label: "Les métiers" },
        { href: "#taxi", label: "Taxi Entre Nous" },
        { href: "#tarifs", label: "Tarifs" },
      ]
    : [{ href: "/", label: "Accueil" }, ...content.navigation];

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  function close(destination?: string) {
    navigating.current = Boolean(destination?.startsWith("#"));
    dialog.current?.close();
    setOpen(false);
    if (navigating.current)
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(destination!);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      });
  }

  return (
    <header className={relation ? undefined : "pf-container pf-header"}>
      <div className={relation ? "wrap top" : "contents"}>
        <Link
          className={relation ? "brand" : "pf-brand"}
          href="/"
          aria-label={`${studio.brand.name}, accueil`}
        >
          <Image src={studio.brand.logo} alt="DS" width={337} height={353} />
          {relation && <span>{studio.brand.name}</span>}
        </Link>
        <nav className="pf-desktop-nav" aria-label="Navigation principale">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        {relation ? (
          <a href={contactHref} className="ds-amber small">
            <span>Parlons de votre projet</span>
            <span>Contact</span>
          </a>
        ) : (
          <a className="pf-button pf-header-contact" href={contactHref}>
            Parlons de votre projet <ArrowUpRight aria-hidden="true" />
          </a>
        )}
        <button
          className="pf-button pf-menu-toggle"
          ref={trigger}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          aria-controls="pf-menu"
          aria-haspopup="dialog"
          type="button"
          onClick={() => {
            navigating.current = false;
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <Menu aria-hidden="true" />
        </button>
        <dialog
          id="pf-menu"
          className="pf-menu"
          ref={dialog}
          aria-labelledby="pf-menu-title"
          onClose={() => {
            setOpen(false);
            if (!navigating.current) trigger.current?.focus({ preventScroll: true });
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="pf-menu-heading">
            <strong id="pf-menu-title">
              {relation ? "Application de mise en relation" : "Portfolio artiste"}
            </strong>
            <button className="pf-button" type="button" aria-label="Fermer le menu" onClick={() => close()}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Navigation mobile">
            {[
              ...(relation ? [{ href: "/", label: "Accueil" }] : []),
              ...links,
              { href: contactHref, label: "Parlons de votre projet" },
            ].map((link) => (
              <a key={link.href} href={link.href} onClick={() => close(link.href)}>
                {link.label}
              </a>
            ))}
          </nav>
        </dialog>
      </div>
    </header>
  );
}
