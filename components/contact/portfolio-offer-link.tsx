"use client";

import type { ReactNode } from "react";

export function PortfolioOfferLink({ offer, children }: { offer: string; children: ReactNode }) {
  return <a className="pf-button" href={`?offre=${encodeURIComponent(offer)}#contact-portfolio`} onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set("offre", offer);
    url.hash = "contact-portfolio";
    window.history.pushState(null, "", url);
    window.dispatchEvent(new CustomEvent("studio-contact-choice", { detail:{context:'portfolio',value:offer} }));
    const contact = document.getElementById("contact-form");
    contact?.focus({ preventScroll: true });
    contact?.scrollIntoView({ block: "start" });
  }}>{children}</a>;
}
