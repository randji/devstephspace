import {
  base,
  demo,
  browser,
  save,
  shot,
  delay,
  issues,
  checks,
  check,
  open,
  scroll,
  context,
} from "./ds-browser.mjs";

try {
  for (const width of [320, 390, 1280]) {
    const p = await context(width, width === 320 ? 480 : 844);
    const c = p.context();
    await c.route("https://devstephspace.vercel.app/**", (r) =>
      r.fulfill({ status: 302, headers: { location: base + new URL(r.request().url()).pathname + "#tarifs" } }),
    );
    await c.route("https://portfolioartist-eosin.vercel.app/**", (r) =>
      r.fulfill({ status: 302, headers: { location: demo } }),
    );
    let page = p;
    if (width === 390) {
      await open(p, base);
      const link = p.locator(".project-card a[target=_blank]");
      check("URL démo", (await link.getAttribute("href")) === "https://portfolioartist-eosin.vercel.app/");
      const popup = c.waitForEvent("page");
      await link.click();
      page = await popup;
      await page.waitForLoadState();
    } else if (width === 1280) {
      await open(p, base + "/portfolio-artiste");
      await p.locator(".pf-hero a").first().click();
      await p.waitForURL(demo + "/");
    } else {
      await p.addInitScript(() =>
        Object.defineProperty(window, "sessionStorage", {
          get() {
            throw Error("désactivé");
          },
        }),
      );
      await open(p, demo + "/?return=https://invalide.example");
    }
    await delay(600);
    await scroll(page, "#performances");
    await delay(900);
    const close = page.getByRole("button", { name: "Fermer le bandeau des formules" });
    await close.waitFor();
    check(
      "bandeau " + width,
      await close.evaluate(
        (e, w) =>
          getComputedStyle(e.parentElement).position === (w < 960 ? "static" : "fixed") &&
          document.documentElement.scrollWidth <= innerWidth,
        width,
      ),
    );
    await shot(page, "demo-galerie-" + width);
    if (width < 960) {
      await scroll(page, 'aside[aria-label="Portfolio de démonstration"]');
      await shot(page, "demo-bandeau-" + width);
      check(
        "bandeau sous les flèches",
        await close.evaluate(
          (e) =>
            e.parentElement.getBoundingClientRect().top >=
            document.querySelector(".carousel-controls").getBoundingClientRect().bottom,
        ),
      );
    }
    if (width === 390) {
      await page.locator(".carousel-slide[data-active=true] .project-card").first().click();
      await page.locator(".player-wrap video").waitFor();
      await delay(500);
      check(
        "lecteur agrandi",
        (await close.count()) === 0 &&
          (await page.evaluate(() => document.querySelector(".player-wrap video").currentTime > 0)),
      );
      await shot(page, "demo-lecteur");
      await page.keyboard.press("Escape");
      await close.waitFor();
      check("bandeau restauré", await close.isVisible());
    }
    const href = "https://devstephspace.vercel.app/portfolio-artiste#tarifs";
    const contact = page.getByRole("link", { name: "Voir les offres de DS Studio" }),
      banner = page.getByRole("link", { name: "Découvrir les formules" });
    check(
      "destination " + width,
      (await contact.getAttribute("href")) === href && (await banner.getAttribute("href")) === href,
    );
    if (width !== 1280) {
      await close.press("Enter");
      await scroll(page, "#contact");
      await shot(page, "demo-contact-" + width);
      check("contact après fermeture", (await close.count()) === 0 && (await contact.isVisible()));
      await contact.click();
    } else await banner.click();
    await page.waitForURL(base + "/portfolio-artiste#tarifs");
    await delay(450);
    await page.locator(".pf-price-card a").last().click();
    check("retour local " + width, (await page.inputValue("#contact-need")) === "portfolio");
    await c.close();
  }
} finally {
  await save("demo-locale", {
    checks,
    issues,
    method:
      "Les URL de destination sont contrôlées avant interception. Redirections HTTP 302 locales de test vers les deux builds, sans sortie réseau.",
  });
  await browser.close();
}
console.log({ errors: issues.length, passed: checks.length });
if (issues.length) process.exitCode = 1;
