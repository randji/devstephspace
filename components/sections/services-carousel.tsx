"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { studio } from "@/app/config/studio";
import { ContactLink } from "@/components/contact/contact-link";
import {SERVICE_REST_MS,SERVICE_TRANSITION_MS} from '@/app/config/motion';

const services = studio.services.items;
const labels = ["Site internet", "Application", "Solutions"];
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
  const root = useRef<HTMLDivElement>(null);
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
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manipulating, setManipulating] = useState(false);
  const [paused, setPaused] = useState(false);
  const [interaction, setInteraction] = useState(0);
  const [profile,setProfile]=useState('');

  const step = useCallback((direction: Direction) => {
    queue.current.push(direction);
    destination.current = cycle(destination.current + direction);
    setInteraction((value) => value + 1);
  }, []);

  const select = useCallback((index: number, focus = false) => {
    setPaused(true);
    const next = cycle(index);
    const distance = cycle(next - destination.current);
    if (distance) step(distance === 1 ? 1 : -1);
    else setInteraction((value) => value + 1);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  }, [step]);

  useEffect(()=>{
    const sync=()=>{const values=new URLSearchParams(location.search).getAll('profil');const value=values.length===1&&['association','independant'].includes(values[0])?values[0]:'';setProfile(value);if(value)select(value==='association'?2:0);};
    sync();addEventListener('studio-profile',sync);addEventListener('popstate',sync);
    return()=>{removeEventListener('studio-profile',sync);removeEventListener('popstate',sync);};
  },[select]);

  useEffect(() => {
    const element = root.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReduced(motion.matches);
    const onVisibility = () => setHidden(document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .25), { threshold: 0.25 });
    onMotion(); onVisibility(); setEnhanced(true);
    observer.observe(element);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); motion.removeEventListener("change", onMotion); document.removeEventListener("visibilitychange", onVisibility); };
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
    if (!enhanced || running.current || !queue.current.length) return;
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

  useEffect(() => {
    if (reduced) animations.current.forEach((animation) => { if (animation.playState !== "finished") animation.finish(); });
  }, [reduced]);

  useEffect(() => () => { animations.current.forEach((animation) => animation.cancel()); }, []);

  useEffect(() => {
    if (!enhanced || reduced || moving || !visible || hidden || hovered || focused || manipulating || paused) return;
    // Un seul délai, nettoyé à chaque pause, interaction ou changement de carte.
    const timer = window.setTimeout(() => step(1), SERVICE_REST_MS);
    return () => window.clearTimeout(timer);
  }, [active, enhanced, reduced, moving, visible, hidden, hovered, focused, manipulating, paused, interaction, step]);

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
      setPaused(true);
      step(dx < 0 ? 1 : -1);
    }
    pointer.current = null;
    setManipulating(false);
    setInteraction((value) => value + 1);
  }

  return <div ref={root} className="service-carousel" data-enhanced={enhanced || undefined} data-active={services[active].id}
    data-moving={moving || undefined}
    data-rotating={enhanced && !reduced && visible && !hidden && !hovered && !focused && !manipulating && !paused}
    role="region" aria-roledescription="carrousel" aria-label="Les services du studio"
    onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
    onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
    onFocusCapture={(event) => {
      const playback = event.target.classList.contains("service-playback");
      setFocused(!playback);
      if (!playback) setPaused(true);
    }}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); setInteraction((value) => value + 1); } }}>
    {profile&&<p className="service-profile" role="status">{profile==='association'?'Pour votre association : présentez vos actions et facilitez les inscriptions.':'Pour votre activité indépendante : montrez vos réalisations et recevez des demandes de devis.'}</p>}
    <div className="service-viewport" onDragStart={(event) => event.preventDefault()}
      onPointerDown={(event) => { if (event.button !== 0) return; pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false }; setManipulating(true); }}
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
              {service.id==='solutions'?<a href={service.href} className="ds-service-cta"><span className="ds-service-cta-label">{service.cta}</span><span className="ds-service-cta-arrow" aria-hidden="true"><Image src="/studio/services-bvo-v3/button-triangle.svg" width={13} height={16} alt="" unoptimized/></span></a>:
              <ContactLink need={service.contactNeed} className="ds-service-cta"><span className="ds-service-cta-label">{service.cta}</span>
                <span className="ds-service-cta-arrow" aria-hidden="true"><Image src="/studio/services-bvo-v3/button-triangle.svg" width={13} height={16} alt="" unoptimized /></span>
              </ContactLink>}
            </div>
          </div>
          {enhanced && !isActive && <button className="service-select" type="button" tabIndex={-1} onClick={() => select(index)} aria-label={`Afficher ${service.title}`} />}
        </article>;
      })}
    </div></div>
    {enhanced && <div className="service-controls">
      <div className="service-tabs" role="tablist" aria-label="Choisir un service">
        {services.map((service, index) => <button key={service.id} ref={(element) => { tabs.current[index] = element; }}
          id={`service-tab-${service.id}`} type="button" role="tab" aria-selected={active === index} aria-label={service.title}
          aria-controls={`service-panel-${service.id}`} tabIndex={active === index ? 0 : -1}
          onClick={() => select(index)} onKeyDown={(event) => keyboard(event, index)}>{labels[index]}</button>)}
      </div>
      {!reduced && <button type="button" className="service-playback"
        aria-label={paused ? "Reprendre le défilement automatique" : "Mettre le défilement automatique en pause"}
        onClick={() => {
          if (paused) setHovered(false);
          setPaused(!paused);
        }}>
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>}
    </div>}
  </div>;
}
