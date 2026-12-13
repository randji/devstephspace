import { base, browser, save, shot, delay, issues, checks, check, open, scroll, context } from "./ds-browser.mjs";

const trace = [],
  timings = [];
try {
  const p = await context(390, 844);
  await open(p, base);
  await p.waitForFunction(() => [...document.querySelectorAll(".ds-hero video")].every((v) => v.currentTime > 0));
  for (const ms of [300, 1250, 1800]) {
    await delay(ms);
    await shot(p, "390-video-" + ms);
    trace.push(
      await p.locator(".ds-hero video").evaluateAll((v) => v.map((i) => [i.currentTime, i.playbackRate, i.muted])),
    );
  }
  await scroll(p, ".device-preview");
  await p.waitForFunction(() => document.querySelector(".device-preview video").currentTime > 0.1);
  check("hero hors champ", await p.locator(".ds-hero video").evaluateAll((v) => v.every((i) => i.paused)));
  await scroll(p, ".taxi-preview");
  await delay(600);
  await shot(p, "taxi-passage");
  await delay(2300);
  await shot(p, "taxi-repos");
  const taxi = await p
    .locator(".taxi-preview video")
    .evaluate((e) => [e.currentTime, e.ended, e.error?.code, getComputedStyle(e.previousSibling).visibility]);
  check("taxi final", taxi[1] && taxi[3] === "visible", taxi);
  await p.mouse.move(1, 1);
  await scroll(p, ".service-carousel");
  await delay(350);
  const root = p.locator(".service-carousel");
  check("rotation", (await root.getAttribute("data-rotating")) === "true");
  check("boucle démo hors champ", await p.locator(".device-preview video").evaluate((e) => e.paused));
  await p.evaluate(() => {
    const e = document.querySelector(".service-carousel");
    window.events = [];
    new MutationObserver(() => {
      const a = e.querySelector("[data-recycling=true]");
      window.events.push({
        time: performance.now(),
        active: e.dataset.active,
        moving: e.dataset.moving || "0",
        duration: a?.getAnimations()[0]?.effect.getTiming().duration,
      });
    }).observe(e, { attributes: true, attributeFilter: ["data-moving"] });
  });
  await p.waitForFunction(() => window.events.length >= 12, null, { timeout: 45000 });
  const result = await p.evaluate(() => window.events.slice(0, 12));
  for (let i = 0; i < 12; i += 2)
    timings.push({
      from: result[i].active,
      to: result[i + 1].active,
      waapi: result[i].duration,
      elapsed: Math.round(result[i + 1].time - result[i].time),
      rest: i ? Math.round(result[i].time - result[i - 1].time) : null,
    });
  check(
    "2 boucles",
    timings.map((t) => t.to).join() === "application,solutions,site,application,solutions,site" &&
      timings.every((t) => t.waapi === 675 && (!t.rest || Math.abs(t.rest - 4800) < 220)),
    timings,
  );
  await root.hover();
  check("survol", (await root.getAttribute("data-rotating")) === "false");
  await p.mouse.move(0, 0);
  await p.locator("#service-tab-solutions").click();
  await delay(310);
  async function midway(name) {
    const frame = await p.evaluate(() => {
      const r = document.querySelector("[data-recycling=true]"),
        m = new DOMMatrix(getComputedStyle(r).transform);
      return {
        z: m.m43,
        id: r.id,
        duration: r.getAnimations()[0]?.effect.getTiming().duration,
        pointer: getComputedStyle(r).pointerEvents,
        inert: r.firstChild.inert,
      };
    });
    check(name, frame.z < -150 && frame.duration === 675 && frame.pointer === "none" && frame.inert, frame);
    await shot(p, name);
    await delay(460);
  }
  await midway("manuel-1-3");
  await p.locator("#service-tab-site").click();
  await delay(300);
  await midway("manuel-3-1");
  const box = await p.locator(".service-viewport").boundingBox();
  await p.mouse.move(272, box.y + 120);
  await p.mouse.down();
  await p.mouse.move(92, box.y + 120, { steps: 6 });
  await p.mouse.up();
  await delay(310);
  await midway("balayage-orange");
  await p.evaluate(() =>
    ["solutions", "site", "application", "site"].forEach((id) =>
      document.getElementById("service-tab-" + id).click(),
    ),
  );
  await delay(3400);
  await p.mouse.move(0, 0);
  check(
    "rapide + arrêt durable",
    (await root.getAttribute("data-active")) === "site" && (await root.getAttribute("data-rotating")) === "false",
  );
  await p.reload();
  await delay(500);
  await scroll(p, ".ds-hero");
  await delay(350);
  check("hors champ", (await root.getAttribute("data-rotating")) === "false");
  await scroll(p, ".service-carousel");
  await p.evaluate(() => {
    Object.defineProperty(document, "hidden", { value: true, configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await delay(120);
  check("visibilité simulée masquée", (await root.getAttribute("data-rotating")) === "false");
  await p.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await delay(120);
  check("visibilité simulée restaurée", (await root.getAttribute("data-rotating")) === "true");
  await p.locator("#service-tab-site").focus();
  await p.keyboard.press("ArrowLeft");
  await delay(870);
  await p.locator("summary").first().focus();
  await scroll(p, ".service-carousel");
  check(
    "arrêt après clavier",
    (await root.getAttribute("data-rotating")) === "false" &&
      (await root.getAttribute("data-active")) === "solutions",
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.reload();
  await delay(450);
  for (const s of [".device-preview", ".taxi-preview", ".service-carousel"]) await scroll(p, s);
  check(
    "réduit",
    (await p.locator("video").evaluateAll((list) => list.every((v) => !v.currentSrc && v.paused))) &&
      (await root.getAttribute("data-rotating")) === "false",
  );
  await p.locator("#service-tab-solutions").click();
  await delay(100);
  check(
    "réduit manuel",
    (await root.getAttribute("data-active")) === "solutions" && !(await root.getAttribute("data-moving")),
  );
} finally {
  await save("mouvement", { trace, timings, issues, checks });
  await browser.close();
}
console.log({ errors: issues.length, passed: checks.length });
if (issues.length) process.exitCode = 1;
