"use client";
import type { ReactNode } from "react";
export function ProfileLink({
  profile,
  children,
}: {
  profile: "independant" | "association";
  children: ReactNode;
}) {
  return (
    <a
      className="audience-card"
      href={`/?profil=${profile}#studio`}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const url = new URL(location.href);
        url.searchParams.set("profil", profile);
        url.hash = "studio";
        history.pushState(null, "", url);
        dispatchEvent(new Event("studio-profile"));
        document.getElementById("studio")?.focus({ preventScroll: true });
        document.getElementById("studio")?.scrollIntoView();
      }}
    >
      {children}
    </a>
  );
}
