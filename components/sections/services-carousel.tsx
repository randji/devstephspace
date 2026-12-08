"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { studio } from "@/app/config/studio";
import { ContactLink } from "@/components/contact/contact-link";

const services = studio.services.items;
const labels = ["Site internet", "Application", "Solutions"];
const cycle = (index: number) => (index + services.length) % services.length;

export function ServicesCarousel() {
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointer = useRef<{ id: number; x: number; y: number; horizontal: boolean } | null>(null);
  const suppressClickUntil = useRef(0);
  const [active, setActive] = useState(0);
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

  useEffect(() => {
    const element = root.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReduced(motion.matches);
    const onVisibility = () => setHidden(document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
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

  useEffect(() => {
    if (!enhanced || reduced || !visible || hidden || hovered || focused || manipulating || paused) return;
    // Un seul délai, nettoyé à chaque pause, interaction ou changement de carte.
    const timer = window.setTimeout(() => setActive((index) => cycle(index + 1)), 6000);
    return () => window.clearTimeout(timer);
  }, [active, enhanced, reduced, visible, hidden, hovered, focused, manipulating, paused, interaction]);

  function select(index: number, focus = false) {
    const next = cycle(index);
    setActive(next);
    setInteraction((value) => value + 1);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  }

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
      select(active + (dx < 0 ? 1 : -1));
    }
    pointer.current = null;
    setManipulating(false);
    setInteraction((value) => value + 1);
  }

  return <div ref={root} className="service-carousel" data-enhanced={enhanced || undefined} data-active={services[active].id}
    data-rotating={enhanced && !reduced && visible && !hidden && !hovered && !focused && !manipulating && !paused}
    role="region" aria-roledescription="carrousel" aria-label="Les services du studio"
    onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
    onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); setInteraction((value) => value + 1); } }}>
    <div className="service-scene" style={{ height: enhanced ? height : undefined }}
      onPointerDown={(event) => { if (event.button !== 0) return; pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false }; setManipulating(true); }}
      onPointerMove={(event) => { const start = pointer.current; if (!start || start.id !== event.pointerId) return;
        if (Math.abs(event.clientX - start.x) > 14 && Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y) * 1.2) {
          start.horizontal = true; event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerUp={(event) => endPointer(event)} onPointerCancel={(event) => endPointer(event, true)}
      onClickCapture={(event) => { if (performance.now() < suppressClickUntil.current) { event.preventDefault(); event.stopPropagation(); } }}>
      {services.map((service, index) => {
        const isActive = index === active;
        const position = isActive ? "center" : cycle(index - active) === 1 ? "right" : "left";
        return <article key={service.id} ref={(element) => { cards.current[index] = element; }}
          id={`service-panel-${service.id}`} className={`ds-service-card ds-service-card--${service.id}`}
          data-position={position} role={enhanced ? "tabpanel" : undefined} aria-labelledby={enhanced ? `service-tab-${service.id}` : `service-title-${service.id}`}
          aria-hidden={enhanced && !isActive ? true : undefined}>
          <div className="ds-service-content" inert={enhanced && !isActive}>
            <div className="ds-service-visual" aria-hidden="true">
              <Image className="ds-service-waves" src="/studio/services-bvo-v3/waves.svg" width={440} height={280} alt="" unoptimized />
              <picture className="ds-service-icon"><source srcSet={`${service.iconVariant320} 320w, ${service.iconVariant640} 640w`} sizes="(max-width: 767px) 185px, 220px" type="image/webp" />
                <Image src={service.icon} width={640} height={640} alt="" unoptimized />
              </picture>
            </div>
            <div className="ds-service-body"><h3 id={`service-title-${service.id}`}>{service.title}</h3><p>{service.description}</p>
              <ContactLink need={service.contactNeed} className="ds-service-cta"><span className="ds-service-cta-label">Parlons-en<span className="sr-only"> : {service.contactNeed}</span></span>
                <span className="ds-service-cta-arrow" aria-hidden="true"><Image src="/studio/services-bvo-v3/button-triangle.svg" width={13} height={16} alt="" unoptimized /></span>
              </ContactLink>
            </div>
          </div>
          {enhanced && !isActive && <button className="service-select" type="button" tabIndex={-1} onClick={() => select(index)} aria-label={`Afficher ${service.title}`} />}
        </article>;
      })}
    </div>
    {enhanced && <div className="service-controls">
      <div className="service-tabs" role="tablist" aria-label="Choisir un service">
        {services.map((service, index) => <button key={service.id} ref={(element) => { tabs.current[index] = element; }}
          id={`service-tab-${service.id}`} type="button" role="tab" aria-selected={active === index} aria-label={service.title}
          aria-controls={`service-panel-${service.id}`} tabIndex={active === index ? 0 : -1}
          onClick={() => select(index)} onKeyDown={(event) => keyboard(event, index)}>{labels[index]}</button>)}
      </div>
      {!reduced && <button className="carousel-pause" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
        {paused ? "Reprendre la rotation" : "Suspendre la rotation"}
      </button>}
    </div>}
  </div>;
}
