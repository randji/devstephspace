// Contrôle des trajectoires sur la vraie page. Les instants imposés ne mesurent pas la cadence.
import assert from "node:assert/strict";
import { chromium } from "../.tools/browser-qa/node_modules/playwright-core/index.mjs";

const origin = process.env.STUDIO_URL || "http://localhost:3110";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});

async function measure(root) {
  const stage = root.querySelector(".stage");
  const seal = stage.querySelector("button.seal");
  const photos = [...stage.querySelectorAll(".photo")];
  const rect = (el) => el.getBoundingClientRect();
  const box = (el) => {
    const { x, y, width, height } = rect(el);
    return [x, y, width, height];
  };
  const error = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  const failures = new Set();
  const check = (ok, label) => {
    if (!ok) failures.add(label);
  };
  let jump = 0,
    back = 0,
    edge = 0;
  async function step(target, mode) {
    const items = target === seal ? [seal, ...photos] : [target];
    const positions = () => items.flatMap(box);
    const start = positions();
    target.click();
    const animations = root
      .getAnimations({ subtree: true })
      .filter((a) => a.constructor.name === "Animation");
    check(animations.length > 0, "animation absente");
    for (const a of animations) {
      a.pause();
      a.currentTime = 0;
    }
    jump = Math.max(jump, error(start, positions()));
    let last;
    for (let ms = 0; ms <= 720; ms += 20) {
      for (const a of animations) a.currentTime = ms;
      last = positions();
      if (target !== seal) {
        const f = rect(target),
          p = rect(target.querySelector("b"));
        edge = Math.max(edge, p.left - f.left, p.top - f.top, f.right - p.right, f.bottom - p.bottom);
        check(
          f.left >= Math.max(22, innerWidth * 0.066) - 0.1 &&
            f.right <= innerWidth - Math.max(22, innerWidth * 0.066) + 0.1,
          "marge",
        );
      }
    }
    for (const a of animations) a.finish();
    await Promise.allSettled(animations.map((a) => a.finished));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    jump = Math.max(jump, error(last, positions()));
    check(stage.dataset.mode === mode && !stage.classList.contains("moving"), mode);
    check(document.documentElement.scrollWidth <= innerWidth, "largeur");
    check(rect(stage).bottom < rect(root.querySelector("footer")).top, "conclusion");
    if (mode === "detail") {
      const photo = rect(target),
        story = target.parentNode.querySelector(".story");
      check(Math.abs(photo.x + photo.width / 2 - innerWidth / 2) < 1 && photo.width <= 520, "centrage");
      check(target.querySelector("i").offsetWidth === 44 && story.clientHeight > 50, "lecture");
      check(
        story.scrollHeight <= story.clientHeight + 1 && story.scrollWidth <= story.clientWidth + 1,
        "texte coupé",
      );
      check(
        document.activeElement === target &&
          seal.inert &&
          photos.filter((p) => p.closest("[inert]")).length === 2,
        "focus",
      );
    }
  }
  check(photos.length === 3 && stage.querySelector("#ds-bio-chapters").inert, "repos");
  await step(seal, "spread");
  for (const p of photos) {
    const from = box(p);
    await step(p, "detail");
    await step(p, "spread");
    back = Math.max(back, error(from, box(p)));
    check(document.activeElement === p && !p.closest("[inert]"), "retour du focus");
  }
  await step(seal, "rest");
  return { width: innerWidth, jump, back, edge, failures: [...failures] };
}

try {
  const errors = [];
  const results = [];
  for (const width of [320, 360, 390, 412, 585, 768, 1024, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width < 600 ? 844 : 900 },
      reducedMotion: "no-preference",
    });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(origin + "/#stephane");
    await page.waitForSelector(".service-carousel[data-enhanced]");
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.waitForFunction(
      () => {
        const section = document.querySelector("#stephane");
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
        return Math.abs(section.getBoundingClientRect().top - padding - margin) < 1;
      },
      null,
      { timeout: 5000 },
    );
    const result = await page.locator("#stephane").evaluate(measure);
    results.push(result);
    console.log(result);
    await page.close();
  }
  assert.deepEqual(errors, []);
  for (const r of results) {
    assert.deepEqual(r.failures, []);
    assert(r.jump < 1.5 && r.back < 1.5 && r.edge < 1, JSON.stringify(r));
  }
} finally {
  await browser.close();
}
