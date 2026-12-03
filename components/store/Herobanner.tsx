"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { studio } from "@/app/config/studio";

const panels = [
  { src: "/studio/video/danseur.mp4", poster: "/studio/posters/danseur.webp" },
  { src: "/studio/video/peintre.mp4", poster: "/studio/posters/peintre.webp" },
  { src: "/studio/video/artisan.mp4", poster: "/studio/posters/artisan.webp" },
];

export default function HeroBanner() {
  const section = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [controlsReady, setControlsReady] = useState(false);
  const requested = useRef(false);
  const visible = useRef(true);

  useEffect(() => {
    setControlsReady(true);
    const root = section.current!;
    const videos = Array.from(root.querySelectorAll("video"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let generation = 0;
    const sync = () => {
      const current = ++generation;
      const shouldPlay = requested.current && visible.current && !document.hidden;
      if (shouldPlay) {
        Promise.all(videos.map((video) => video.play())).then(() => {
          if (current === generation) setPlaying(videos.every((video) => !video.paused));
        }).catch((error: DOMException) => {
          if (current !== generation || error.name === "AbortError") return;
          requested.current = false;
          videos.forEach((item) => item.pause());
          setPlaying(false);
        });
      } else {
        videos.forEach((video) => video.pause());
        setPlaying(false);
      }
    };
    const onPreference = () => {
      requested.current = !preference.matches && !connection?.saveData;
      sync();
    };
    const onToggle = () => { requested.current = !videos.some((video) => !video.paused); sync(); };
    root.addEventListener("toggle-videos", onToggle);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", onPreference);
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    observer.observe(root);
    onPreference();
    return () => {
      generation++;
      observer.disconnect();
      root.removeEventListener("toggle-videos", onToggle);
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", onPreference);
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <section className="studio-hero" ref={section} aria-label="DEV-STEPH, studio de développement">
      <div className="hero-panels" aria-hidden="true">
        {panels.map((panel) => (
          <div className="hero-panel" key={panel.src} style={{ backgroundImage: `url(${panel.poster})` }}>
            <video muted loop playsInline preload="none" poster={panel.poster}
              onError={() => { setUnavailable(true); setPlaying(false); requested.current = false;
                section.current?.querySelectorAll("video").forEach((video) => video.pause()); }}>
              <source src={panel.src} type="video/mp4" />
            </video>
          </div>
        ))}
      </div>
      <div className="hero-signature">
        <h1>
          <span className="sr-only">{studio.brand.name} — Sites et applications sur mesure</span>
          <svg viewBox="0 0 800 150" aria-hidden="true">
            <text x="400" y="116" textAnchor="middle" textLength="730" lengthAdjust="spacingAndGlyphs">{studio.brand.name}</text>
          </svg>
        </h1>
        <p>{studio.brand.heroTagline}</p>
      </div>
      <div className="hero-logo">
        <Image src={studio.brand.logo} alt="Logo DS" width={235} height={235} priority />
      </div>
      {controlsReady && <button type="button" className="video-control" disabled={unavailable} aria-pressed={playing}
        onClick={() => section.current?.dispatchEvent(new Event("toggle-videos"))}>
        <Image src={`/studio/icons/${playing ? "pause" : "play"}.svg`} width={20} height={20} alt="" />
        {unavailable ? "Vidéos indisponibles" : playing ? "Mettre en pause" : "Lire les vidéos"}
      </button>}
    </section>
  );
}
