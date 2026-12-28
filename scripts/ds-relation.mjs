// node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3116 puis node scripts/ds-relation.mjs
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "../.tools/browser-qa/node_modules/playwright-core/index.mjs";

const base = process.env.DS_URL || "http://127.0.0.1:3116";
const out = process.env.DS_CAPTURES || ".tools/relation";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
await fs.mkdir(out, { recursive: true });
const errors = [];
const formats = [
  [320, 568],
  [360, 740],
  [390, 844],
  [420, 900],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
];
const widths = process.argv.slice(2).map(Number);
const checkLayout = async (p, selector) => {
  const issues = await p.evaluate((selector) => {
    const result = [];
    if (document.documentElement.scrollWidth > innerWidth) result.push("débordement page");
    const root = document.querySelector(selector);
    for (const el of root.querySelectorAll(
      "button,a,summary,input,select,p,h1,h2,h3,h4,li,.example,.display,.price,.includes,#screen",
    )) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || el.matches(".skip")) continue;
      if (
        r.left < -1 ||
        r.right > innerWidth + 1 ||
        (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) ||
        (el.matches("button,a,summary,input,select") && (r.height < 43.95 || r.width < 43.95))
      )
        result.push([
          el.tagName,
          el.className,
          el.textContent.slice(0, 40),
          r.left,
          r.right,
          r.height,
          el.clientWidth,
          el.scrollWidth,
        ]);
    }
    return result;
  }, selector);
  assert.deepEqual(issues, [], selector + " " + JSON.stringify(issues));
};
async function run(width, height) {
  const mobile = width <= 420;
  const capture = [390, 1440].includes(width);
  const p = await browser.newPage({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: capture ? "no-preference" : "reduce",
  });
  p.setDefaultTimeout(10000);
  let testing = false;
  p.on("pageerror", (e) => errors.push([width, e.message]));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push([width, m.text()]);
  });
  p.on("request", (r) => {
    if (
      testing &&
      (["xhr", "fetch", "beacon"].includes(r.resourceType()) || r.method() !== "GET") &&
      !r.url().includes("_rsc=")
    )
      errors.push([width, r.url()]);
    if (r.url().startsWith("http") && !r.url().startsWith(base + "/"))
      errors.push([width, "externe", r.url()]);
  });
  const loc = (s) => p.locator(s);
  const button = (name) => p.getByRole("button", { name, exact: true });
  const click = async (name) => button(name).click();
  const shot = async (name, fullPage = false) => {
    if (capture)
      await p.screenshot({ path: out + "/" + name + "-" + width + ".png", fullPage, animations: "disabled" });
  };
  const center = async (sel) =>
    loc(sel).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const modal = loc("dialog.taxi-demo[open]");
  async function open(name) {
    testing = true;
    await click(name);
    await modal.waitFor();
    assert.equal(await loc("#simulation").textContent(), "Simulation interactive, sans réservation réelle.");
    await p.waitForFunction(() => document.activeElement?.id === "titreDemo");
    await checkLayout(p, ".taxi-demo");
    assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden");
  }
  async function close(name, esc = true) {
    if (esc) await p.keyboard.press("Escape");
    else await click("Fermer la démonstration");
    await modal.waitFor({ state: "detached" });
    await p.waitForFunction(() => document.activeElement?.getAttribute("aria-haspopup") === "dialog");
    assert.equal(await button(name).evaluate((el) => el === document.activeElement), true);
    testing = false;
  }
  try {
    await p.goto(base + "/", { waitUntil: "load" });
    await p.evaluate(() => document.fonts.ready);
    await center(".project-card--reverse");
    await loc(".relation-image").evaluate((img) => img.decode());
    await checkLayout(p, ".project-card--reverse");
    if (capture) {
      await p.waitForTimeout(850);
      await loc(".project-card--reverse").screenshot({
        path: out + "/Accueil-" + width + ".png",
        animations: "disabled",
      });
    }
    await open("Tester la démo");
    await p.keyboard.press("Tab");
    assert.equal(await p.evaluate(() => document.activeElement.name), "from");
    await close("Tester la démo");
    await loc('.project-card--reverse a[href="/mise-en-relation"]').click();
    await p.waitForURL(base + "/mise-en-relation");
    await loc(".heroimg").evaluate((img) => img.decode());
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.title(), "Application de mise en relation personnalisée | DS Studio Web");
    assert.equal(await loc("h1").count(), 1);
    assert.equal(await loc('meta[property="og:title"]').getAttribute("content"), await p.title());
    await checkLayout(p, ".ds-relation");
    assert.equal(await loc(".sectors img").count(), 6);
    assert.ok(
      await loc(".sectors img").evaluateAll((images) =>
        images.every((img) => img.src.includes("/ds-relation/metiers/") && img.src.endsWith(".webp")),
      ),
    );
    if (!capture)
      assert.equal(
        await loc(".display img")
          .first()
          .evaluate((img) => getComputedStyle(img).transitionDuration),
        "0s",
      );
    assert.equal(await loc(".email a").textContent(), "contact@dsstudioweb.fr");
    if (width <= 768) {
      await click("Ouvrir le menu");
      await loc("#pf-menu[open]").waitFor();
      await loc('#pf-menu a[href="#taxi"]').click();
      await loc("#pf-menu[open]").waitFor({ state: "hidden" });

      await p.waitForFunction(() => location.hash === "#taxi");
    }
    await center("#taxi");
    await loc(".display img,.sectors img").evaluateAll((images) =>
      Promise.all(images.map((i) => i.decode())),
    );
    if (capture) {
      await center("#tarifs");
      await p.waitForTimeout(1100);
      await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await p.waitForTimeout(650);
      await p.mouse.move(1, 1);
      await shot("Page", true);
    }
    const jobs = loc(".sectors button");
    assert.equal(await jobs.count(), 6);
    assert.equal(
      await jobs.evaluateAll((els) => new Set(els.map((e) => e.offsetTop)).size),
      width <= 768 ? 2 : 1,
    );
    const values = [];
    for (const i of [1, 2, 3, 4, 5, 0]) {
      const job = jobs.nth(i);
      await job.click();
      assert.equal(await job.getAttribute("aria-pressed"), "true");
      assert.equal(await loc(".example .label").textContent(), await job.textContent());
      const copy = await loc(".example h3,.example>p,.process li p").allTextContents();
      assert.equal(copy.length, 6);
      values.push([...copy, await loc(".flow").evaluate((el) => el.style.getPropertyValue("--mark"))]);
    }
    for (const i of values[0].keys()) assert.equal(new Set(values.map((row) => row[i])).size, 6);
    for (const q of await loc("summary").all()) {
      await q.click();
      assert.ok(await q.evaluate((el) => el.parentElement.open));
      await q.click();
    }
    const demo = "Découvrir le prototype";
    for (const name of ["Berline", "Van", "Électrique"]) {
      await click(name);
      assert.equal(await button(name).getAttribute("aria-pressed"), "true");
      assert.ok(
        await loc('.display img[aria-hidden="false"]')
          .getAttribute("alt")
          .then((s) => s.includes(name)),
      );
    }
    await open("Tester la démo");
    assert.equal(await loc('[name="car"]').inputValue(), "Électrique");
    await close("Tester la démo", false);
    await center("#taxi");
    await open(demo);
    await loc("#screen img").evaluate((img) => img.decode());
    await shot("Demo");
    for (const [key, value] of Object.entries({
      from: "Bastille",
      to: "Gare de Lyon",
      when: "Demain à 18 h",
      car: "Berline",
    }))
      await loc("select[name=" + key + "]").selectOption({ label: value });
    await click("Voir le récapitulatif");
    assert.match(await loc(".recap").innerText(), /Bastille → Gare de Lyon\s+Demain à 18 h · Berline/);
    await click("Modifier");
    assert.equal(await loc("[name=from]").inputValue(), "Bastille");
    await loc("select[name=from]").selectOption({ index: 1 });
    await click("Voir le récapitulatif");
    assert.match(await loc(".recap").innerText(), /Place de la République/);
    await click("Confirmer ma demande");
    await p.getByText("Recherche en cours.", { exact: true }).waitFor();
    await button("Contacter le chauffeur").waitFor();
    await checkLayout(p, ".taxi-demo");
    await click("Contacter le chauffeur");
    const input = loc("#screen input");
    await input.fill("Je suis devant la pharmacie.");
    if (mobile) await input.press("Enter");
    else await click("Envoyer");
    await loc("#messages .mine").waitFor();
    assert.match(await loc("#messages").textContent(), /Merci pour votre message/);
    await checkLayout(p, ".taxi-demo");
    await shot("Messagerie");
    if (mobile) {
      await p.setViewportSize({ width, height: 310 });
      await input.fill("Deuxième message");
      await input.press("Enter");
      await p.waitForFunction(() => {
        const r = document.querySelector("#screen input").getBoundingClientRect();
        return r.top >= 0 && r.bottom <= visualViewport.height;
      });
      await p.setViewportSize({ width, height });
    }
    await click("Recommencer");
    assert.equal(await loc("[name=from]").inputValue(), "Gare du Nord");
    assert.equal(await loc("#messages").count(), 0);
    await click("Voir le récapitulatif");
    await click("Confirmer ma demande");
    await close(demo);
    await open(demo);
    if (capture) await p.waitForTimeout(1650);
    assert.equal(await loc("#titreDemo").textContent(), "Nouvelle demande");
    await close(demo);
    for (const sel of ["header .ds-amber", ".price a", "#contact .ds-amber", "footer nav a:first-child"]) {
      assert.equal(await loc(sel).getAttribute("href"), "/?besoin=relation#contact-form");
    }
    await loc(mobile ? ".price a" : "#contact .ds-amber").click();
    await p.waitForURL(base + "/?besoin=relation#contact-form");
    await p.waitForFunction(() => document.querySelector('[name="need"]')?.value === "relation");
    assert.equal(await loc("[name=need] option:checked").textContent(), "Application de mise en relation");
    if (capture) {
      await p.goBack();
      await loc(".ds-relation").waitFor();
      await open("Tester la démo");
      await close("Tester la démo");
      await loc("header .ds-amber").click();
      await p.waitForFunction(() => document.querySelector('[name="need"]')?.value === "relation");
      await p.goto(base + "/portfolio-artiste");
      await loc(".pf-brand").waitFor();
      if (mobile) {
        await click("Ouvrir le menu");
        await click("Fermer le menu");
      } else assert.ok(await loc(".pf-desktop-nav").isVisible());
    }
    console.log("OK", width);
  } catch (e) {
    errors.push([width, e.message]);
    console.error(width, e.message);
    await p.screenshot({ path: out + "/error-" + width + ".png" }).catch(() => {});
  } finally {
    await p.close();
  }
}
try {
  for (const [w, h] of formats) if (!widths.length || widths.includes(w)) await run(w, h);
} finally {
  await browser.close();
}
assert.deepEqual(errors, []);
