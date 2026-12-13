import { browser, base, context, open, check, checks, issues, save, shot, delay, scroll } from "./ds-browser.mjs";
try {
  for (const width of [390, 1280]) {
    const p = await context(width, width === 390 ? 844 : 802, { reducedMotion: "reduce" });
    await open(p, base);
    for (const id of ["stephane", "studio", "projets", "contact-form"]) {
      if (width === 390) await p.locator(".ds-hero__menu").click();
      await p.locator((width === 390 ? "dialog" : ".ds-hero__desktop-nav") + ' a[href="#' + id + '"]').click();
      await delay(200);
      check(
        width + " menu " + id,
        p.url().endsWith("#" + id) &&
          (await p
            .locator("#" + id)
            .evaluate((e) => e.getBoundingClientRect().top < innerHeight && e.getBoundingClientRect().bottom > 0)),
      );
    }
    await p.locator(".ds-hero__brand").click();
    await delay(160);
    check("logo", p.url().endsWith("#ds-hero-title"));
    for (const id of ["publics", "projets", "contact-form"]) {
      await p.locator('.ds-hero a:not(nav a)[href="#' + id + '"]').click();
      await delay(120);
      check(width + " hero " + id, p.url().endsWith("#" + id));
    }
    const links = await p
      .locator("#projets a")
      .evaluateAll((items) =>
        items.map((a) => [
          a.textContent,
          a.href,
          getComputedStyle(a).color,
          getComputedStyle(a).borderColor,
          getComputedStyle(a).backgroundColor,
          a.offsetHeight,
        ]),
      );
    check(
      "boutons projets",
      links.length === 5 && links.every((l) => l[2] === l[3] && l[4] === "rgb(255, 255, 255)" && l[5] >= 44),
      links,
    );
    await scroll(p, "#publics");
    await p.locator(".audience-card").first().focus();
    await p.keyboard.press("Tab");
    check(
      "focus profil",
      await p
        .locator(".audience-card")
        .nth(1)
        .evaluate((e) => document.activeElement === e && getComputedStyle(e).outlineStyle !== "none"),
    );
    await shot(p, width + "-focus-profils");
    await p.locator('.studio-footer nav a[href="/mentions-legales"]').click();
    await p.waitForURL("**/mentions-legales");
    check("mentions", (await p.locator("#donnees").count()) === 1);
    await open(p, base + "/portfolio-artiste");
    if (width === 390) await p.locator(".pf-menu-toggle").click();
    await p.locator((width === 390 ? "dialog" : ".pf-desktop-nav") + ' a[href="#tarifs"]').click();
    await delay(240);
    check("tarifs par menu", p.url().endsWith("#tarifs"));
    await p.context().close();
  }
  const touch = await context(390, 844, { hasTouch: true, isMobile: true });
  await open(touch, base);
  await scroll(touch, ".service-carousel");
  const session = await touch.context().newCDPSession(touch);
  const y = (await touch.locator(".service-viewport").boundingBox()).y + 120;
  for (const [type, x] of [
    ["touchStart", 280],
    ["touchMove", 230],
    ["touchMove", 128],
    ["touchEnd", 0],
  ]) {
    await session.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await delay(60);
  }
  await delay(900);
  check(
    "geste tactile émulé",
    (await touch.locator(".service-carousel").getAttribute("data-active")) === "application",
  );
  await touch.context().close();
  const p = await context(390, 844);
  await p.route("**/*.mp4", (r) => r.abort());
  await p.route("**/*.webm", (r) => r.abort());
  await open(p, base);
  for (const s of [".device-laptop", ".taxi-preview"]) {
    await scroll(p, s);
    await delay(450);
    check(
      "échec vidéo " + s,
      (await p
        .locator(s + " img")
        .evaluate((i) => i.naturalWidth > 0 && getComputedStyle(i).visibility === "visible")) &&
        (await p.locator(s + " video").evaluate((e) => getComputedStyle(e).opacity === "0")),
    );
  }
  await p.context().close();
} finally {
  await save("navigation", { checks, issues });
  await browser.close();
}
console.log({ errors: issues.length, passed: checks.length });
if (issues.length) process.exitCode = 1;
