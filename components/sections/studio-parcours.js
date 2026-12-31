// La position visée par une ancre directe est calculée avant que le carrousel
// ne passe de sa liste statique à sa hauteur définitive. Attendre cette bascule
// sans modifier le carrousel, le défilement manuel ou la navigation par historique.
function alignDirectAnchor(root, signal) {
  if (location.hash !== "#stephane" || performance.getEntriesByType("navigation")[0]?.type !== "navigate")
    return;
  const carousel = document.querySelector("#studio .service-carousel");
  let interrupted = false;
  const observer = new MutationObserver(align);
  function cancel() {
    interrupted = true;
    observer.disconnect();
  }
  function align() {
    observer.disconnect();
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (!interrupted && location.hash === "#stephane") {
          root.scrollIntoView({ behavior: "instant", block: "start" });
        }
      }),
    );
  }
  signal.addEventListener("abort", cancel, { once: true });
  for (const type of ["pointerdown", "wheel", "keydown", "touchstart"]) {
    window.addEventListener(type, cancel, { once: true, passive: true, signal });
  }
  if (matchMedia("(max-width: 900px)").matches && carousel && !carousel.hasAttribute("data-enhanced")) {
    observer.observe(carousel, { attributeFilter: ["data-enhanced"] });
  } else align();
}

export function mountParcours(root) {
  const stage = root.querySelector(".stage");
  const seal = stage.querySelector("button.seal");
  const veil = stage.querySelector(".veil");
  const group = stage.querySelector("#ds-bio-chapters");
  const cards = [...group.querySelectorAll("article")];
  const outro = root.querySelector("footer");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const listen = (node, type, fn) => node.addEventListener(type, fn, { signal: events.signal });
  const ease = "cubic-bezier(.27,.05,.22,1)";
  let active = null,
    closing = false,
    busy = false,
    disposed = false,
    queued = null;
  let animations = [],
    entered = 0;

  // Préparer le premier toucher sans conserver les calques sur toute la page.
  const proximity = new IntersectionObserver(
    ([entry]) => stage.toggleAttribute("data-near", entry.isIntersecting),
    { rootMargin: "240px 0px" },
  );
  proximity.observe(stage);

  alignDirectAnchor(root, events.signal);

  // Keep the last intent. Never force a running animation to jump to its end.
  function request(action) {
    if (busy) {
      queued = action;
      return;
    }
    action();
  }
  function run(prepare, after) {
    busy = true;
    stage.classList.add("moving");
    const play = (el, frames, duration, delay = 0, easing = ease) => {
      if (motion.matches || !el.animate) return;
      animations.push(el.animate(frames, { duration, delay, easing, fill: "both" }));
    };
    const settle = () => {
      if (disposed) return;
      if (after) after();
      for (const anim of animations) anim.cancel();
      animations = [];
      stage.classList.remove("moving");
      busy = false;
      const next = queued;
      queued = null;
      if (next) next();
    };
    prepare(play);
    if (!animations.length) settle();
    else Promise.allSettled(animations.map((a) => a.finished)).then(settle);
  }

  const pose = (el) => getComputedStyle(el).transform;
  function spread(show) {
    if (active || show === (stage.dataset.mode === "spread")) return;
    const moving = [...cards, seal, veil, seal.firstElementChild, veil.firstElementChild];
    const before = moving.map(pose);
    stage.dataset.mode = show ? "spread" : "rest";
    group.inert = !show;
    seal.setAttribute("aria-expanded", String(show));
    seal.setAttribute("aria-label", show ? "Replier les cartes" : "Découvrir mon parcours");
    const after = moving.map(pose);
    run((play) => {
      // One uninterrupted curve. Two identical discs keep a fixed stacking order.
      moving.forEach((el, i) => play(el, [{ transform: before[i] }, { transform: after[i] }], 590));
      const fadeIn = [{ opacity: 0 }, { opacity: 1 }];
      const fadeOut = [{ opacity: 1 }, { opacity: 0 }];
      play(show ? seal : veil, fadeIn, 205, 60, "ease-in-out");
      play(show ? veil : seal, fadeOut, 245, 145, "ease-in-out");
    });
  }
  function state(card, open) {
    active = open ? card : null;
    stage.dataset.mode = open ? "detail" : "spread";
    seal.inert = open;
    cards.forEach((c) => (c.inert = open && c !== card));
    card.classList.toggle("active", open);
    const photo = card.querySelector(".photo");
    photo.setAttribute("aria-expanded", String(open));
    if (open) photo.setAttribute("aria-label", "Fermer la carte " + photo.textContent.trim());
    else photo.removeAttribute("aria-label");
    card.querySelector(".story").setAttribute("aria-hidden", String(!open));
  }

  function detail(card, open) {
    if (stage.dataset.mode === "rest" || (open ? !!active : active !== card)) return;
    closing = !open;
    const tile = card.querySelector(".tile");
    const photo = card.querySelector(".photo");
    const label = photo.querySelector("span");
    const body = card.querySelector(".story > div");
    const measure = () => {
      const area = stage.getBoundingClientRect();
      const box = photo.getBoundingClientRect();
      const text = label.getBoundingClientRect();
      return {
        x: box.left - area.left,
        y: box.top - area.top,
        w: box.width,
        h: box.height,
        tx: text.left - box.left,
        ty: text.bottom - box.top,
        label: text.width,
        height: area.height,
      };
    };
    // Read the two finished layouts once. All distances use the same top-left origin.
    if (!open) state(card, false);
    const small = measure();
    state(card, true);
    const large = measure();
    const dx = small.x - large.x,
      dy = small.y - large.y;
    const sx = small.w / large.w,
      sy = small.h / large.h;
    const delta = large.height - small.height;
    const path = (a, b) => (open ? [a, b] : [b, a]);
    const travel = open ? 0 : 210;
    const shift = (x, y) => "translate3d(" + x + "px," + y + "px,0)";
    const scale = (x, y) => " scale(" + x + "," + y + ")";
    const initial = shift(dx, dy) + scale(sx, sy);
    const final = shift(0, 0) + scale(1, 1);
    // Keep the photograph and label undistorted as the frame changes aspect ratio.
    const picture = [],
      caption = [];
    const dance = card.classList.contains("dance");
    for (let k = 0; k <= 24; k++) {
      const t = open ? k / 24 : 1 - k / 24;
      const x = sx + (1 - sx) * t,
        y = sy + (1 - sy) * t;
      const fit = dance ? Math.max(x, (y * large.h * 1402) / (1122 * large.w)) : x;
      picture.push({ transform: scale(fit / x, fit / y) });
      const size = (small.label / large.label) * (1 - t) + t;
      const left = (small.tx * (1 - t) + large.tx * t) / x - large.tx;
      const bottom = (small.ty * (1 - t) + large.ty * t) / y - large.ty;
      caption.push({ transform: shift(left, bottom) + scale(size / x, size / y) });
    }
    photo.focus({ preventScroll: true });
    run(
      (play) => {
        play(tile, path({ transform: initial }, { transform: final }), 500, travel);
        play(photo.querySelector("b"), picture, 500, travel);
        play(label, caption, 500, travel);
        play(
          body,
          path(
            { transform: "translate3d(0,-100%,0)", opacity: 0 },
            { transform: "translate3d(0,0%,0)", opacity: 1 },
          ),
          365,
          open ? 315 : 0,
        );
        for (const elem of [photo.querySelector("i"), tile.querySelector(".shade")])
          play(elem, path({ opacity: 0 }, { opacity: 1 }), 180, open ? 405 : 0);
        for (const other of [seal, ...cards.filter((c) => c !== card)])
          play(other, path({ opacity: 1 }, { opacity: 0 }), 235, open ? 0 : 385);
        if (delta)
          play(outro, path({ transform: shift(0, -delta) }, { transform: shift(0, 0) }), 400, open ? 255 : 0);
      },
      () => {
        if (!open) {
          state(card, false);
          closing = false;
        }
      },
    );
  }
  listen(seal, "pointerenter", (e) => {
    if (
      e.pointerType === "mouse" &&
      !busy &&
      stage.dataset.mode === "rest" &&
      matchMedia("(hover:hover)").matches
    ) {
      entered = performance.now();
      spread(true);
    }
  });
  listen(seal, "click", (e) => {
    if (e.detail && entered && performance.now() - entered < 720) return;
    entered = 0;
    const show = stage.dataset.mode === "rest";
    request(() => spread(show));
  });
  for (const card of cards)
    listen(card.querySelector("button"), "click", () => {
      const open = closing || active !== card;
      request(() => detail(card, open));
    });
  listen(motion, "change", () => {
    if (motion.matches) animations.forEach((a) => a.finish());
  });
  listen(document, "keydown", (e) => {
    if (e.key !== "Escape" || (!root.contains(document.activeElement) && !root.matches(":hover"))) return;
    request(() => {
      if (active) detail(active, false);
      else if (stage.dataset.mode === "spread") {
        spread(false);
        seal.focus({ preventScroll: true });
      }
    });
  });
  return () => {
    disposed = true;
    queued = null;
    events.abort();
    proximity.disconnect();
    stage.removeAttribute("data-near");
    animations.forEach((a) => a.cancel());
    if (active) state(active, false);
    stage.classList.remove("moving");
    stage.dataset.mode = "rest";
    group.inert = true;
    seal.setAttribute("aria-expanded", "false");
    seal.setAttribute("aria-label", "Découvrir mon parcours");
  };
}
