"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import { ContactLink } from "@/components/contact/contact-link";
import { SERVICE_TRANSITION_MS } from "@/app/config/motion";

const services = studio.services.items;
const labels = ["Site", "Application", "Mise en relation"];
const profiles = {
  association: {
    index: 1, title: "Inscrire un adhérent à un atelier",
    example: "Un parent choisit l’atelier de danse du mercredi et laisse ses coordonnées. Votre équipe retrouve la liste des inscrits et les places restantes.",
    cta: "Parler de mes inscriptions",
  },
  independant: {
    index: 0, title: "Recevoir une demande de devis",
    example: "Un client découvre vos bibliothèques sur mesure. Il vous indique les dimensions de son salon et la finition souhaitée pour obtenir un devis.",
    cta: "Parler de mon site",
  },
} as const;
const cycle = (index: number) => (index + services.length) % services.length;
type Direction = 1 | -1;
const position = (index: number, active: number) => index === active ? 0 : cycle(index - active) === 1 ? 1 : -1;
// Les images de départ et d'arrivée réutilisent exactement les positions CSS responsives.
const restingFrame = (side: number): Keyframe => ({
  transform: `var(--card-${side === 0 ? "center" : side < 0 ? "left" : "right"})`,
});
const frame = (side: number, z: number, scale: number): Keyframe => ({
  transform: `translate(-50%,-50%) translate3d(calc(var(--side-x) * ${side}),0,${z}px) rotateY(calc(var(--side-angle) * ${-side * .55})) scale(${scale})`,
});

// À mi-course les deux faces ont la même profondeur. Écarter leurs axes
// d'une largeur de carte inclinée évite de couper les textes à l'intersection.
function exchangeFrames(from: number, to: number) {
  const side = from || to;
  const frames = [restingFrame(0)];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const arc = Math.sin(Math.PI * t);
    frames.push({
      transform: `translate(-50%,-50%)
        translate3d(calc(var(--side-x) * ${side * (t - arc / 2)} + var(--service-card-width) * ${side * .455 * arc}),0,calc(var(--side-z) * ${t}))
        rotateY(calc(var(--side-angle) * ${-side * t}))
        scale(calc(1 - (1 - var(--side-scale)) * ${t}))`,
    });
  }
  frames.push(restingFrame(side));
  return from ? frames.reverse() : frames;
}

export function ServicesCarousel() {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointer = useRef<{ id: number; x: number; y: number; horizontal: boolean } | null>(null);
  const suppressClickUntil = useRef(0);
  // Les commandes visent la dernière destination demandée, même pendant une animation.
  const destination = useRef(0);
  const queue = useRef<Direction[]>([]);
  const running = useRef(false);
  const animations = useRef<Animation[]>([]);
  const completed = useRef(false);
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState<Direction | 0>(0);
  const [enhanced, setEnhanced] = useState(false);
  const [height, setHeight] = useState(460);
  const [reduced, setReduced] = useState(true);
  const [interaction, setInteraction] = useState(0);
  const [profile, setProfile] = useState<keyof typeof profiles | null>(null);
  const scenario = profile && profiles[profile];

  const step = useCallback((direction: Direction) => {
    queue.current.push(direction);
    destination.current = cycle(destination.current + direction);
    setInteraction((value) => value + 1);
  }, []);

  const select = useCallback((index: number, focus = false) => {

    const next = cycle(index);
    const distance = cycle(next - destination.current);
    if (distance) step(distance === 1 ? 1 : -1);
    else setInteraction((value) => value + 1);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    const sync = () => {
      const values = new URLSearchParams(location.search).getAll("profil");
      const value = values.length === 1 ? values[0] : null;
      const selected = value === "association" || value === "independant" ? value : null;
      setProfile(selected);
      if (selected) select(profiles[selected].index);
    };
    sync();
    window.addEventListener("studio-profile", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("studio-profile", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [select]);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 900px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(motion.matches);
      setEnhanced(narrow.matches);
      if (!narrow.matches || motion.matches) {
        animations.current.forEach(animation => animation.finish());
      }
    };
    sync();
    narrow.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      narrow.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useLayoutEffect(() => {
    if (!enhanced) return;
    const measure = () => setHeight(Math.ceil(Math.max(...cards.current.map((card) => card?.offsetHeight || 0))) + 40);
    const observer = new ResizeObserver(measure);
    cards.current.forEach((card) => { if (card) observer.observe(card); });
    measure();
    return () => observer.disconnect();
  }, [enhanced]);

  useLayoutEffect(() => {
    // Le style de repos est déjà appliqué par React avant de retirer le remplissage WAAPI.
    if (completed.current) {
      animations.current.forEach((animation) => animation.cancel());
      animations.current = [];
      completed.current = false;
    }
    if (running.current || !queue.current.length) return;
    if (!enhanced) {
      queue.current = [];
      setActive(destination.current);
      return;
    }
    const direction = queue.current.shift()!;
    const next = cycle(active + direction);
    if (reduced) { setActive(next); return; }
    running.current = true;
    setMoving(direction);
    animations.current = cards.current.map((card, index) => {
      const from = position(index, active), to = position(index, next);
      const recycling = from === -direction && to === direction;
      // Trajet symétrique derrière les deux cartes qui échangent leurs places.
      const frames = recycling ? [
        { ...restingFrame(from), offset: 0 },
        { ...frame(from * 1.08, -220, .81), offset: .20 },
        { ...frame(0, -460, .66), offset: .5 },
        { ...frame(to * 1.08, -220, .81), offset: .80 },
        { ...restingFrame(to), offset: 1 },
      ] : exchangeFrames(from, to);
      card!.dataset.recycling = String(recycling);
      return card!.animate(frames, { duration: SERVICE_TRANSITION_MS, easing: "ease-in-out", fill: "forwards" });
    });
    void Promise.all(animations.current.map((animation) => animation.finished)).then(() => {
      completed.current = true;
      running.current = false;
      setActive(next);
      setMoving(0);
    }).catch(() => { /* Annulation uniquement au démontage. */ });
  }, [active, enhanced, interaction, reduced]);

  useEffect(() => () => { animations.current.forEach((animation) => animation.cancel()); }, []);

  function keyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : event.key === "Home" ? 0 : event.key === "End" ? services.length - 1 : null;
    if (next !== null) { event.preventDefault(); select(next, true); }
  }

  function endPointer(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!cancelled && start.horizontal && Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressClickUntil.current = performance.now() + 450;
      step(dx < 0 ? 1 : -1);
    }
    pointer.current = null;
  }

  return <div className="service-carousel" data-enhanced={enhanced || undefined} data-active={services[active].id}
    data-moving={moving || undefined} role="region" aria-roledescription={enhanced ? "carrousel" : undefined}
    aria-label="Les services du studio">
    {scenario && <aside className="service-profile" aria-labelledby="scenario-title">
      <div>
        <span className="project-type">Exemple pour votre {profile === "association" ? "association" : "activité"}</span>
        <h3 id="scenario-title">{scenario.title}</h3>
        <p>{scenario.example}</p>
      </div>
      <ContactLink className="ds-action" need={services[scenario.index].contactNeed}>{scenario.cta}</ContactLink>
    </aside>}
    {enhanced && <div className="service-controls">
      <div className="service-tabs" role="tablist" aria-label="Choisir un service">
        {services.map((service, index) => <button key={service.id} ref={(element) => { tabs.current[index] = element; }}
          id={`service-tab-${service.id}`} type="button" role="tab" aria-selected={active === index} aria-label={service.title}
          aria-controls={`service-panel-${service.id}`} tabIndex={active === index ? 0 : -1}
          onClick={() => select(index)} onKeyDown={(event) => keyboard(event, index)}>{labels[index]}</button>)}
      </div>
    </div>}
    <div className="service-viewport" onDragStart={(event) => event.preventDefault()}
      onPointerDown={(event) => { if (!enhanced || event.button !== 0) return; pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false }; }}
      onPointerMove={(event) => { const start = pointer.current; if (!start || start.id !== event.pointerId) return;
        if (Math.abs(event.clientX - start.x) > 14 && Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y) * 1.2) {
          start.horizontal = true; event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerUp={(event) => endPointer(event)} onPointerCancel={(event) => endPointer(event, true)}
      onClickCapture={(event) => { if (performance.now() < suppressClickUntil.current) { event.preventDefault(); event.stopPropagation(); } }}>
      <div className="service-scene" style={{ height: enhanced ? height : undefined }}>
      {services.map((service, index) => {
        const isActive = index === active;
        const position = isActive ? "center" : cycle(index - active) === 1 ? "right" : "left";
        return <article key={service.id} ref={(element) => { cards.current[index] = element; }}
          id={`service-panel-${service.id}`} className={`ds-service-card ds-service-card--${service.id}`}
          data-position={position} role={enhanced ? "tabpanel" : undefined} aria-labelledby={enhanced ? `service-tab-${service.id}` : `service-title-${service.id}`}
          aria-hidden={enhanced && !isActive ? true : undefined}>
          <div className="ds-service-content" inert={enhanced && (!isActive || Boolean(moving))}>
            <div className="ds-service-visual" aria-hidden="true">
              <Image className="ds-service-waves" src="/studio/services-bvo-v3/waves.svg" width={440} height={280} alt="" unoptimized />
              <picture className="ds-service-icon"><source srcSet={`${service.iconVariant320} 320w, ${service.iconVariant640} 640w`} sizes="(max-width: 767px) 185px, 220px" type="image/webp" />
                <Image src={service.icon} width={640} height={640} alt="" unoptimized />
              </picture>
            </div>
            <div className="ds-service-body"><h3 id={`service-title-${service.id}`}>{service.title}</h3><p>{service.description}</p>
              {service.id === "solutions"
                ? <Link className="ds-action" href={service.href}>{service.cta}</Link>
                : <ContactLink need={service.contactNeed} className="ds-action">{service.cta}</ContactLink>}
            </div>
          </div>
          {enhanced && !isActive && <button className="service-select" type="button" tabIndex={-1} onClick={() => select(index)} aria-label={`Afficher ${service.title}`} />}
        </article>;
      })}
    </div></div>
  </div>;
}
