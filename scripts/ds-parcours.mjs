import { base, test, browser, save, shot, delay, issues, checks, check, open, context } from "./ds-browser.mjs";

const events = [];
try {
  for (const width of [320, 390, 1280]) {
    const p = await context(width, width === 320 ? 480 : 844, { reducedMotion: "reduce" });
    p.setDefaultTimeout(10000);
    const value = () => p.inputValue("#contact-need");
    await open(p, base + "/?besoin=Projet+Taxi+entre+nous#contact-form");
    check(width + " ancien taxi", (await value()) === "ensemble");
    const all = await p.locator("option").allTextContents();
    check(
      "4 choix",
      all.join("|") === "À préciser ensemble|Site internet|Application sur mesure|Solution du studio",
      all,
    );
    await p.fill("#contact-message", "Demande de test");
    for (const [sel, key] of [
      [".project-card--reverse a", "application"],
      [".project-card:nth-child(3) a", "ensemble"],
      ["#projets > .project-actions a", "solutions"],
    ]) {
      await p.locator(sel).click();
      check(
        width + sel,
        (await value()) === key &&
          (await p.inputValue("#contact-message")) === "Demande de test" &&
          p.url().endsWith("#contact-form"),
      );
    }
    for (const [profile, key] of [
      ["association", "solutions"],
      ["independant", "site"],
    ]) {
      await p.locator('.audience-card[href*="' + profile + '"]').click();
      await delay(200);
      const carousel = p.locator(".service-carousel");
      check(
        width + profile,
        (await carousel.getAttribute("data-active")) === key &&
          (await carousel.getAttribute("data-rotating")) === "false" &&
          (await p.locator(".service-profile").isVisible()),
      );
      await p.locator("[data-position=center] a").click();
      if (key === "solutions") {
        check("solutions → projets", p.url().endsWith("#projets"));
        await p.locator("#projets > .project-actions a").click();
      }
      check(width + profile + " choix", (await value()) === key && p.url().includes("profil=" + profile));
    }
    await p.locator("#service-tab-application").click();
    await delay(120);
    await p.locator("[data-position=center] a").click();
    check(width + " application", (await value()) === "application");
    if (width < 1100) {
      await p.locator(".ds-hero__menu").click();
      await p.locator('dialog a[href="#stephane"]').click();
      await delay(200);
      check(
        "menu lien",
        p.url().endsWith("#stephane") && (await p.evaluate(() => document.activeElement.id === "stephane")),
      );
    }
    await p.locator(".audience-card").first().click();
    await p.waitForURL("**/portfolio-artiste");
    await delay(450);
    check("artiste", (await value()) === "indefini");
    await p.locator(".pf-hero .pf-button--secondary").click();
    for (const [n, key] of [
      [0, "presentation"],
      [1, "portfolio"],
    ]) {
      await p.locator(".pf-price-card a").nth(n).click();
      check(width + key, (await value()) === key && p.url().endsWith("offre=" + key + "#contact-portfolio"));
      await p.locator("button[type=submit]").click();
      check(
        "requis",
        await p.evaluate(
          () => document.activeElement.id === "contact-name" || document.activeElement.id === "contact-email",
        ),
      );
      await p.fill("#contact-name", "Test");
      await p.fill("#contact-email", "test@atelier.example");
      await p.fill("#contact-message", "Essai local, sans envoi.");
      await p.locator("button[type=submit]").click();
      await p.locator("#prepared-message").waitFor();
      const text = await p.inputValue("#prepared-message");
      check(
        "copie " + key,
        text.includes(n ? "à partir de 790 €" : "300 €") && (await p.locator('a[href^="mailto:"]').count()) === 0,
      );
      await shot(p.locator("#contact-form"), width + "-copie-" + key);
      await p.fill("#contact-name", "");
      await p.fill("#contact-email", "");
    }
    await p.goBack();
    await delay(240);
    check("retour " + width, (await value()) === "presentation", p.url());
    await p.reload();
    await delay(370);
    check("recharge", (await value()) === "presentation");
    await p.selectOption("#contact-need", "portfolio");
    await p.locator(".studio-footer nav a").first().click();
    await delay(350);
    check("générique", (await value()) === "portfolio", p.url());
    await open(p, base + "/portfolio-artiste?offre=portfolio&offre=presentation#contact-portfolio");
    check("doublon", (await value()) === "indefini");
    await open(p, base + "/portfolio-artiste?offre=xyz");
    check("inconnu", (await value()) === "indefini");
    await p.context().close();
  }
  await save("parcours", { checks, issues, events });
  const p = await context(390, 844);
  p.setDefaultTimeout(20000);
  await open(p, test + "/portfolio-artiste?offre=portfolio#contact-portfolio");
  await delay(650);
  if ((await p.getAttribute("#contact-form", "data-contact-mode")) !== "test")
    throw Error("Transport non simulé. Arrêt.");
  await p.fill("#contact-name", "Test");
  await p.fill("#contact-email", "test@atelier.example");
  await p.fill("#contact-message", "Essai sans envoi.");
  const button = p.locator("button[type=submit]");
  const status = p.locator(".form-status");
  p.on("response", (res) => {
    if (res.url().endsWith("/api/contact")) events.push(res.status());
  });
  await p.evaluate(() => {
    document.forms[0].requestSubmit();
    document.forms[0].requestSubmit();
  });
  await p.waitForFunction(() => document.querySelector(".form-status").textContent);
  await delay(120);
  check(
    "double soumission simulée",
    events.length === 1 && events[0] === 200 && (await status.innerText()).includes("Test local réussi"),
    events.slice(),
  );
  await shot(p.locator("#contact-form"), "test-succes");
  await p.fill("#contact-phone", "abc");
  await p.press("#contact-phone", "Enter");
  await delay(120);
  check(
    "erreur téléphone",
    await p.evaluate(
      () => document.activeElement.id === "contact-phone" && document.getElementById("error-phone") !== null,
    ),
  );
  await p.fill("#contact-phone", "");
  for (const [code, message, extra] of [
    [422, "Vérifiez les champs signalés.", { errors: { email: "Adresse de test invalide." } }],
    [502, "Le service a refusé la demande.", {}],
    [503, "Service indisponible.", {}],
    [429, "Trop de demandes.", {}],
    [504, "Statut incertain, ne renvoyez pas.", { uncertain: true }],
  ]) {
    await p.route("**/api/contact", (r) => r.fulfill({ status: code, json: { message, ...extra } }), { times: 1 });
    await p.fill("#contact-message", "Essai " + code);
    await p.press("#contact-email", "Enter");
    await p.waitForFunction((msg) => document.querySelector(".form-status").textContent === msg, message);
    await delay(100);
    check(
      "réponse interceptée " + code,
      (await p.inputValue("#contact-message")) === "Essai " + code &&
        (await p.inputValue("#contact-need")) === "portfolio" &&
        (await button.isEnabled()) &&
        (await p.locator("#prepared-message").isVisible()) &&
        (code !== 422 || (await p.evaluate(() => document.activeElement.id === "contact-email"))),
    );
    await shot(p.locator("#contact-form"), "test-" + code);
  }
  const before = events.length;
  await button.click();
  await delay(250);
  check("pas de reprise aveugle", events.length === before);
  await p.context().close();
} finally {
  await save("parcours", { checks, issues, events });
  await browser.close();
}
console.log({ errors: issues.length, passed: checks.length });
if (issues.length) process.exitCode = 1;
