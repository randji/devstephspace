"use client";

import type { ReactNode } from "react";

export function ContactLink({ need, className, children }: { need: string; className?: string; children: ReactNode }) {
  return <a href="#contact-form" className={className} onClick={() => {
    window.dispatchEvent(new CustomEvent("studio-contact-need", { detail: need }));
  }}>{children}</a>;
}
