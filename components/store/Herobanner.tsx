"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { studio } from "@/app/config/studio";

const scenes = ["danseur", "peintre", "artisan"] as const;
const titleWords = studio.brand.heroTagline.split(" ");
const navigation=[{href:'#stephane',label:'Studio'},{href:'#studio',label:'Services'},{href:'#projets',label:'Réalisations'},{href:'/portfolio-artiste',label:'Portfolio artiste'},{href:'#contact-form',label:'Contact'}];

export default function HeroBanner() {
  const hero = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = hero.current!;
    const clips = Array.from(root.querySelectorAll("video"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    let disposed = false;
    const sync = () => {
      const play = visible && !document.hidden && !motion.matches && !connection?.saveData;
      clips.forEach((clip) => {
        if (play) {
          clip.muted = true;
          const source = clip.querySelector("source")!;
          if (!source.getAttribute("src")) {
            source.src = source.dataset.src!;
            clip.load();
          }
          void clip.play().then(() => {
            if (disposed || document.hidden || !visible || motion.matches) clip.pause();
          }).catch(() => { /* Un refus de lecture conserve le poster, sans faux état de lecture. */ });
        } else clip.pause();
      });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.1 });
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
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previous; };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px)");
    const closeOnDesktop = () => {
      if (!desktop.matches || !dialog.current?.open) return;
      navigating.current = true;
      dialog.current.close();
      setMenuOpen(false);
      hero.current?.querySelector<HTMLAnchorElement>(".ds-hero__brand")?.focus({ preventScroll: true });
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu(destination?: string) {
    navigating.current = Boolean(destination?.startsWith("#"));
    dialog.current?.close();
    setMenuOpen(false);
    if (destination?.startsWith("#")) {
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(destination);
        if (target) {
          // Une sélection ne renvoie pas le défilement au bouton du hero.
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
        }
      });
    }
  }

  return <>
    <section ref={hero} className="ds-hero" aria-labelledby="ds-hero-title">
        {scenes.map((scene) => <div className={`ds-hero__scene ds-hero__scene--${scene}`} key={scene} aria-hidden="true">
          <video muted loop playsInline preload="none" poster={`/studio/posters/${scene}.webp`} tabIndex={-1}>
            <source data-src={`/studio/video/${scene}.mp4`} type="video/mp4" />
          </video>
        </div>)}
      <div className="ds-hero__shade" aria-hidden="true" />
      <header className="ds-hero__header">
        <a className="ds-hero__brand" href="#ds-hero-title" aria-label={`${studio.brand.name}, accueil du studio`}>
          <span className="ds-hero__logo ds-hero__glass"><Image src={studio.brand.logo} alt="DS" width={337} height={353} priority /></span>
          <span className="ds-hero__brand-name">{studio.brand.name}</span>
        </a>
        <nav className="ds-hero__desktop-nav" aria-label="Navigation principale">{navigation.map(link=><a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <button ref={menuButton} className="ds-hero__menu ds-hero__glass" type="button" aria-label="Ouvrir le menu"
          aria-expanded={menuOpen} aria-haspopup="dialog" aria-controls="ds-hero-menu"
          onClick={() => { navigating.current = false; dialog.current?.showModal(); setMenuOpen(true); }}>
          <Image className="ds-hero__icon" src="/studio/icons/menu.svg" width={22} height={22} alt="" />
        </button>
      </header>
      <div className="ds-hero__copy">
        <div className="ds-hero__text">
        <h1 id="ds-hero-title"><span>{titleWords.slice(0, 2).join(" ")}</span>{" "}<span>{titleWords.slice(2).join(" ")}</span></h1>
        <p className="hero-intro-full">Je crée des sites et des applications sur mesure pour les artistes, les indépendants et les associations.</p>
        <p className="hero-intro-short">Sites et applications pour artistes, indépendants et associations.</p>
        </div>
        <div className="ds-hero__actions">
          <a className="ds-hero__cta ds-hero__cta--primary" href="#contact-form">Parlons de votre projet
            <Image className="ds-hero__icon" src="/studio/icons/arrow-up-right.svg" width={20} height={20} alt="" />
          </a>
          <a className="ds-hero__cta ds-hero__cta--secondary" href="#projets">Voir les réalisations</a>
        </div>
      </div>
      <a className="ds-hero__scroll ds-hero__glass" href="#publics" aria-label="Découvrir les publics du studio">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </section>
    <dialog ref={dialog} id="ds-hero-menu" className="ds-hero__dialog" aria-labelledby="ds-hero-menu-title"
      onClose={() => { setMenuOpen(false); if (!navigating.current) menuButton.current?.focus({ preventScroll: true }); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
      <div className="ds-hero__dialog-header"><strong id="ds-hero-menu-title">Le studio</strong>
        <button className="ds-hero__dialog-close" type="button" aria-label="Fermer le menu" onClick={() => closeMenu()}>
          <Image className="ds-hero__icon" src="/studio/icons/close.svg" width={22} height={22} alt="" />
        </button>
      </div>
      <nav aria-label="Navigation du studio">
        {navigation.map((link) =>
          <a key={link.href} href={link.href} onClick={() => closeMenu(link.href)}>{link.label}</a>)}
      </nav>
    </dialog>
  </>;
}
