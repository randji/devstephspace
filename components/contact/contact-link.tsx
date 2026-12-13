"use client";

import type { ReactNode } from "react";
import { normalizeNeed } from "@/lib/parcours.mjs";

export function ContactLink({
  need,
  className,
  children,
}: {
  need: string;
  className?: string;
  children: ReactNode;
}) {
  const value = normalizeNeed(need);
  return (
    <a
      href={`/?besoin=${value}#contact-form`}
      className={className}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (location.pathname !== "/") return;
        event.preventDefault();
        const url = new URL(location.href);
        url.searchParams.set("besoin", value);
        url.hash = "contact-form";
        history.pushState(null, "", url);
        window.dispatchEvent(new CustomEvent("studio-contact-choice", { detail: { context: "home", value } }));
        document.getElementById("contact-form")?.focus({ preventScroll: true });
        document.getElementById("contact-form")?.scrollIntoView();
      }}
    >
      {children}
    </a>
  );
}
