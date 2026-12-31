// Même installation de Playwright que les recettes V2. Aucune soumission, même locale.
import assert from "node:assert/strict";
import { chromium } from "../.tools/browser-qa/node_modules/playwright-core/index.mjs";

const origin = process.env.STUDIO_URL || "http://localhost:3110";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
const viewports = [[320, 640], [360, 780], [390, 844], [430, 932], [760, 390], [768, 1024],
  [900, 600], [901, 768], [1024, 768], [1363, 936], [1440, 900]];

async function openPage(path, reducedMotion = "reduce") {
  const page = await browser.newPage({ reducedMotion });
  page.setDefaultTimeout(7500);
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/api/contact*", route => {
    errors.push("Envoi inattendu");
    return route.abort();
  });
  await page.goto(origin + path);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function dimensions(path) {
  const page = await openPage(path);
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    if (path === "/") {
      await page.waitForFunction(mobile => document.querySelector(".service-carousel").hasAttribute("data-enhanced") === mobile, width <= 900);
      const cards = page.locator(".ds-service-content:not([inert]) .ds-action");
      assert.equal(await cards.count(), width <= 900 ? 1 : 3);
    }
    const checks = await page.evaluate(() => {
      const bad = [];
      if (document.documentElement.scrollWidth > innerWidth) bad.push("Débordement horizontal");
      for (const el of document.querySelectorAll(".ds-action")) {
        if (!el.offsetHeight || el.closest("[inert]")) continue;
        if (el.offsetHeight < 48 || el.scrollWidth > el.clientWidth + 1) bad.push(el.textContent);
        if (el.closest(".project-actions") && el.offsetHeight > 50) bad.push("Retour à la ligne " + el.textContent);
        const bg = getComputedStyle(el).backgroundColor;
        if (bg !== (el.matches(".ds-action--secondary") ? "rgb(255, 255, 255)" : "rgb(89, 53, 31)"))
          bad.push(el.textContent + " " + bg);
      }
      for (const a of document.querySelectorAll('a[href^="#"]'))
        if (!document.getElementById(a.hash.slice(1))) bad.push(a.href);
      return bad;
    });
    assert.deepEqual(checks, [], path + " " + width + " px " + checks.join(", "));
  }
  await page.locator(".studio-menu").click();
  await page.locator("#studio-dialog[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".studio-menu:focus").waitFor();
  await page.close();
  console.log(path, "•", viewports.length, "formats, ancres, boutons, menu et retour du focus");
}

try {
  for (const path of ["/", "/portfolio-artiste", "/mise-en-relation"]) await dimensions(path);
  const page = await openPage("/");
  await page.setViewportSize({ width: 360, height: 780 });
  await page.locator(".service-tabs").waitFor();
  assert.equal(await page.locator(".ds-hero__playback").count(), 0);
  await page.locator(".studio-menu").click();
  await page.locator('#studio-dialog [href="#studio"]').click();
  await page.locator("#studio:focus").waitFor();
  await page.locator("#service-tab-site").focus();
  await page.keyboard.press("ArrowRight");
  await page.locator('#service-tab-application[aria-selected="true"]:focus').waitFor();
  await page.keyboard.press("Tab");
  await page.locator("#service-panel-application a:focus").waitFor();
  console.log("Menu et sélection du service au clavier");
  for (const [profile, need] of [["association", "application"], ["independant", "site"]]) {
    await page.locator(`[href*="profil=${profile}"]`).click();
    await page.locator(`.service-carousel[data-active="${need}"] .service-profile a`).click();
    await page.waitForFunction(need => document.querySelector("#contact-need").value === need, need);
    assert.ok(page.url().includes("profil=" + profile));
    console.log("Profil", profile, "→", need);
  }
  await page.locator("#loiziir .ds-action").click();
  await page.getByRole("button", { name: "Fiche activité", exact: true }).click();
  await page.locator('.loiziir-gallery img[src$="fiche.webp"]').waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".project-card--reverse button.ds-action").click();
  await page.getByRole("button", { name: "Fermer la démonstration" }).click();
  await page.locator(".journey-hint").click();
  await page.locator('.stage[data-mode="spread"]').waitFor();
  await page.locator(".dance .photo").click();
  await page.locator('.stage[data-mode="detail"]').waitFor();
  await page.keyboard.press("Escape");
  console.log("Loiziir, simulation taxi et récit de Stéphane");
  await page.locator('[href="/portfolio-artiste#tarifs"]').first().click();
  await page.waitForURL("**/portfolio-artiste#tarifs");
  await page.waitForFunction(() => Math.abs(document.getElementById("tarifs").getBoundingClientRect().top) < 120);
  await page.locator(".pf-price-card a").first().click();
  await page.waitForFunction(() => document.getElementById("contact-need").value === "presentation");
  console.log("Accès aux tarifs et choix Présentation");
  await page.close();

  const video = await openPage("/", "no-preference");
  const playing = value => video.waitForFunction(value => [...document.querySelectorAll(".ds-hero video")]
    .filter(clip => !clip.paused).length === value, value);
  await playing(3);
  await video.locator(".ds-hero__playback").click();
  await playing(0);
  await video.locator(".ds-hero__playback").click();
  await playing(3);
  await video.setViewportSize({ width: 390, height: 844 });
  await video.locator("#service-tab-application").click();
  await video.locator('.service-carousel[data-active="application"]:not([data-moving])').waitFor();
  await playing(0);
  await video.waitForTimeout(5400);
  assert.equal(await video.locator(".service-carousel").getAttribute("data-active"), "application");
  console.log("Trois vidéos, pause, reprise, arrêt hors écran et carrousel manuel");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
