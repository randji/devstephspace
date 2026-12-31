"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Pause, Play } from "lucide-react";
import Image from "next/image";
import { studio } from "@/app/config/studio";
import { StudioMenu } from "@/components/sections/studio-menu";

const scenes = ["danseur", "peintre", "artisan"] as const;
const titleWords = studio.brand.heroTagline.split(" ");

export default function HeroBanner() {
  const hero = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [hasPlayback, setHasPlayback] = useState(false);

  useEffect(() => {
    const root = hero.current!;
    const clips = Array.from(root.querySelectorAll("video"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    let disposed = false;
    const sync = () => {
      const allowed = !motion.matches && !connection?.saveData;
      if (!allowed) setHasPlayback(false);
      for (const clip of clips) {
        if (paused || !visible || document.hidden || !allowed) {
          clip.pause();
          continue;
        }
        clip.muted = true;
        const source = clip.querySelector("source")!;
        if (!source.getAttribute("src")) {
          source.src = source.dataset.src!;
          clip.load();
        }
        void clip.play().then(() => {
          if (!disposed) setHasPlayback(true);
        }).catch(() => { /* Le navigateur affiche le poster si la lecture est bloquée. */ });
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(root);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      clips.forEach((clip) => clip.pause());
    };
  }, [paused]);

  return (
    <section ref={hero} className="ds-hero" aria-labelledby="ds-hero-title">
      {scenes.map((scene) => (
        <div className={`ds-hero__scene ds-hero__scene--${scene}`} key={scene} aria-hidden="true">
          <video muted loop playsInline preload="none" poster={`/studio/posters/${scene}.webp`} tabIndex={-1}>
            <source data-src={`/studio/video/${scene}.mp4`} type="video/mp4" />
          </video>
        </div>
      ))}
      <div className="ds-hero__shade" aria-hidden="true" />
      <header className="ds-hero__header">
        <a className="ds-hero__brand" href="#ds-hero-title" aria-label={`${studio.brand.name}, accueil du studio`}>
          <span className="ds-hero__logo ds-hero__glass"><Image src={studio.brand.logo} alt="" width={337} height={353} priority /></span>
          <span className="ds-hero__brand-name">{studio.brand.name}</span>
        </a>
        <StudioMenu />
      </header>
      {hasPlayback && <button className="ds-hero__playback ds-hero__glass" type="button"
        aria-label={paused ? "Reprendre les vidéos" : "Mettre les vidéos en pause"}
        onClick={() => setPaused(!paused)}>
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>}
      <div className="ds-hero__copy">
        <div className="ds-hero__text">
          <h1 id="ds-hero-title"><span>{titleWords.slice(0, 2).join(" ")}</span>{" "}<span>{titleWords.slice(2).join(" ")}</span></h1>
          <p>Des sites et des applications pour artistes, indépendants et associations.</p>
        </div>
        <div className="ds-hero__actions">
          <a className="ds-action" href="#contact-form">Parlons de votre projet</a>
          <a className="ds-action ds-action--secondary" href="#projets">Voir les réalisations</a>
        </div>
      </div>
      <a className="ds-hero__scroll ds-hero__glass" href="#publics" aria-label="Découvrir les publics du studio">
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
