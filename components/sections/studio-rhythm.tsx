"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { STUDIO_RHYTHMS, STUDIO_ENTRY_OFFSET, STUDIO_LINE_EASING } from "@/app/config/motion";

export function StudioRhythm({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    const entries = Array.from(host.querySelectorAll<HTMLElement>("[data-ds-entry]"));
    const headings = Array.from(host.querySelectorAll<HTMLElement>("[data-ds-line]"));
    const portfolio = host.querySelector<HTMLElement>('[data-project="portfolio"] .project-copy');
    const slides: Animation[] = [];
    const seen = new Set<HTMLElement>();
    const running = new Map<HTMLElement, Animation>();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const readVariant = (): keyof typeof STUDIO_RHYTHMS => process.env.NODE_ENV === "development" && new URLSearchParams(window.location.search).get("rythme") === "initial" ? "initial" : "ajuste";
    let variant = readVariant();
    let disposed = false, frame = 0;

    function finishPortfolio() {
      if (!portfolio) return;
      portfolio.dataset.portfolioState = "done";
      slides.splice(0).forEach(animation => animation.cancel());
    }

    // Même mesure de défilement que les traits, sans observer ni déplacer les prix.
    function checkPortfolio(height: number, bottom: boolean) {
      if (!portfolio || portfolio.dataset.portfolioState === "done") return;
      const { top } = portfolio.getBoundingClientRect();
      if (motion.matches || bottom || top < 0 || portfolio.contains(document.activeElement)) {
        finishPortfolio();
        return;
      }
      if (portfolio.dataset.portfolioState === "running") return;
      if (top > height * .8) {
        if (!portfolio.dataset.portfolioState) portfolio.dataset.portfolioState = "pending";
        return;
      }
      portfolio.dataset.portfolioState = "running";
      try {
        portfolio.querySelectorAll<HTMLElement>(":scope > h3, :scope > p:first-of-type").forEach(element => {
          slides.push(element.animate([
            { opacity: 0, transform: "translateX(var(--portfolio-offset))" },
            { opacity: 1, transform: "translateX(0)" },
          ], { duration: 850, delay: element.matches("p") ? 400 : 0, easing: "cubic-bezier(.25,.62,.32,1)", fill: "both" }));
        });
        void Promise.all(slides.map(a => a.finished)).then(finishPortfolio, () => { /* Annulation au démontage ou à la navigation. */ });
      } catch { finishPortfolio(); }
    }

    function finish(element: HTMLElement) {
      seen.add(element);
      running.get(element)?.cancel();
      running.delete(element);
      if (element.hasAttribute("data-ds-entry")) element.dataset.dsEntryState = "done";
      else element.dataset.dsLineState = "done";
    }
    function start(element: HTMLElement, line: boolean) {
      seen.add(element);
      const timing = STUDIO_RHYTHMS[variant];
      const target = line ? element.querySelector<SVGPathElement>(".ds-title-line path")! : element.querySelector<HTMLElement>("[data-ds-entry-content]")!;
      if (line) element.dataset.dsLineState = "running";
      else element.dataset.dsEntryState = "running";
      try {
        const animation = target.animate(line ? [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }] : [
          { opacity: .2, transform: `translateY(${STUDIO_ENTRY_OFFSET}px)` },
          { opacity: 1, transform: "translateY(0)" },
        ], {
          duration: line ? timing.lineDuration : timing.entryDuration,
          delay: line ? timing.lineDelay : timing.entryDelay,
          easing: line ? STUDIO_LINE_EASING : timing.entryEasing,
          fill: "both",
        });
        running.set(element, animation);
        animation.onfinish = () => finish(element);
      } catch { finish(element); }
    }
    function anchor() {
      let target: HTMLElement | null = null;
      try { target = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); } catch { /* Ancre mal formée : aucun contenu masqué. */ }
      const section = target?.closest("section");
      if (portfolio && section?.contains(portfolio)) finishPortfolio();
      if (section && host.contains(section)) [...entries, ...headings].filter(e => section.contains(e)).forEach(finish);
    }
    function tick() {
      frame = 0;
      if (disposed) return;
      const height = window.innerHeight;
      const bottom = scrollY + height >= document.documentElement.scrollHeight - 2;
      const settings = STUDIO_RHYTHMS[variant];
      checkPortfolio(height, bottom);
      for (const element of running.keys()) {
        if (motion.matches || bottom || element.getBoundingClientRect().bottom <= 0) finish(element);
      }
      // On mesure les conteneurs stables : seules leurs couches intérieures sont translatées.
      const measurements = [...entries, ...headings].filter(e => !seen.has(e)).map(element => ({ element, rect: element.getBoundingClientRect(), line: element.hasAttribute("data-ds-line") }));
      for (const { element, rect, line } of measurements) {
        if (motion.matches || bottom || rect.top < 0 || element.contains(document.activeElement)) { finish(element); continue; }
        if ((line ? rect.top + rect.height / 2 : rect.top) <= height * (line ? settings.linePosition : settings.entryPosition)) start(element, line);
        else if (line) element.dataset.dsLineState = "pending";
        else element.dataset.dsEntryState = "pending";
      }
    }
    function queue() { if (!disposed && !frame) frame = requestAnimationFrame(tick); }
    function onMotion() {
      if (motion.matches) finishPortfolio();
      if (motion.matches) [...entries, ...headings].forEach(finish);
      queue();
    }
    function onLocation() {
      const next = readVariant();
      if (variant !== next) {
        // Une variante ne rejoue jamais un texte déjà lu ; les animations actives sont terminées.
        [...running.keys()].forEach(finish);
        variant = next;
        host.dataset.dsRhythm = variant;
      }
      anchor(); queue();
    }
    function onFocus(event: FocusEvent) {
      const target = event.target as Node;
      const entry = entries.find(e => e.contains(target));
      if (entry) finish(entry);
      const section = (event.target as Element).closest("section");
      if (portfolio && section?.contains(portfolio)) finishPortfolio();
      if (section) headings.filter(e => section.contains(e)).forEach(finish);
    }
    if (portfolio) delete portfolio.dataset.portfolioState;
    host.dataset.dsRhythm = variant;
    anchor(); tick();
    const resize = new ResizeObserver(queue);
    resize.observe(host);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("pageshow", onLocation);
    window.addEventListener("hashchange", onLocation);
    window.addEventListener("popstate", onLocation);
    host.addEventListener("focusin", onFocus);
    motion.addEventListener("change", onMotion);
    void document.fonts.ready.then(queue);
    return () => {
      disposed = true;
      finishPortfolio();
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("pageshow", onLocation);
      window.removeEventListener("hashchange", onLocation);
      window.removeEventListener("popstate", onLocation);
      host.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", onMotion);
      [...running.keys()].forEach(finish);
      [...entries, ...headings].forEach(finish);
      delete host.dataset.dsRhythm;
    };
  }, []);
  return <div data-studio ref={root}>{children}</div>;
}
