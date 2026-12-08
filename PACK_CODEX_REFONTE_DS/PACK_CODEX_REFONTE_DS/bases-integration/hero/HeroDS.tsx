'use client';

import { useEffect, useRef } from 'react';
import './hero-ds.css';

type HeroDSProps = {
  contactHref?: string;
  projectsHref?: string;
  nextSectionHref?: string;
};

const scenes = ['danseur', 'peintre', 'artisan'] as const;
const asset = '/hero-ds';

export default function HeroDS({
  contactHref = '#contact-form',
  projectsHref = '#projets',
  nextSectionHref = '#publics',
}: HeroDSProps) {
  const hero = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = hero.current;
    if (!root) return;
    const clips = Array.from(root.querySelectorAll<HTMLVideoElement>('video'));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      const play = visible && !document.hidden && !motion.matches;
      clips.forEach((clip) => {
        if (play) {
          clip.muted = true;
          if (!clip.querySelector('source')?.getAttribute('src')) {
            const source = clip.querySelector('source');
            if (source?.dataset.src) source.src = source.dataset.src;
            clip.load();
          }
          void clip.play().catch(() => { /* Le poster reste visible si la lecture est bloquée. */ });
        } else clip.pause();
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    observer.observe(root);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      clips.forEach((clip) => clip.pause());
    };
  }, []);

  const closeMenu = () => dialog.current?.close();

  return (
    <>
      <section ref={hero} className="ds-hero" aria-labelledby="ds-hero-title">
        <div className="ds-hero__media" aria-hidden="true">
          {scenes.map((scene) => (
            <div className={`ds-hero__scene ds-hero__scene--${scene}`} key={scene}>
              <video muted loop playsInline preload="none" poster={`${asset}/posters/${scene}.webp`} tabIndex={-1}>
                <source data-src={`${asset}/videos/${scene}.mp4`} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
        <div className="ds-hero__shade" aria-hidden="true" />
        <header className="ds-hero__header">
          <a className="ds-hero__brand" href="/" aria-label="DS, accueil du studio">
            <span className="ds-hero__logo ds-hero__glass">
              <img src={`${asset}/brand/logo-ds-original.png`} width="34" height="34" alt="DS" />
            </span>
            <span className="ds-hero__brand-name">STUDIO CRÉATIF</span>
          </a>
          <button ref={menuButton} className="ds-hero__menu ds-hero__glass" type="button" aria-label="Ouvrir le menu" aria-haspopup="dialog" aria-controls="ds-hero-menu" onClick={() => dialog.current?.showModal()}>
            <img className="ds-hero__icon" src={`${asset}/icons/menu.svg`} alt="" />
          </button>
        </header>
        <div className="ds-hero__copy">
          <h1 id="ds-hero-title" className="ds-hero__title"><span>Vos idées</span><span>prennent forme.</span></h1>
          <p className="ds-hero__subtitle">Sites web · Applications · Identité digitale</p>
          <div className="ds-hero__actions">
            <a className="ds-hero__cta ds-hero__cta--primary" href={contactHref}>
              Parlons de votre projet
              <img className="ds-hero__icon" src={`${asset}/icons/arrow-up-right.svg`} alt="" />
            </a>
            <a className="ds-hero__cta ds-hero__cta--secondary" href={projectsHref}>Voir les réalisations</a>
          </div>
        </div>
        <a className="ds-hero__scroll ds-hero__glass" href={nextSectionHref} aria-label="Découvrir la suite du site">
          <img className="ds-hero__icon" src={`${asset}/icons/chevron-down.svg`} alt="" />
        </a>
      </section>
      <dialog ref={dialog} id="ds-hero-menu" className="ds-hero__dialog" aria-labelledby="ds-hero-menu-title" onClose={() => menuButton.current?.focus({ preventScroll: true })} onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="ds-hero__dialog-header">
          <strong id="ds-hero-menu-title">Le studio</strong>
          <button className="ds-hero__dialog-close" type="button" aria-label="Fermer le menu" onClick={closeMenu}>
            <img className="ds-hero__icon" src={`${asset}/icons/close.svg`} alt="" />
          </button>
        </div>
        <nav aria-label="Navigation du studio">
          <a href="#studio" onClick={closeMenu}>Découvrir le studio</a>
          <a href={projectsHref} onClick={closeMenu}>Voir les réalisations</a>
          <a href={contactHref} onClick={closeMenu}>Parlons de votre projet</a>
        </nav>
      </dialog>
    </>
  );
}
