import { base, browser, save, shot, delay, issues, checks, check, open, scroll, context } from "./ds-browser.mjs";

const measurements = [];
try {
  for (const [width, height] of [
    [320, 480],
    [390, 844],
    [1280, 802],
    [320, 640],
    [360, 800],
    [412, 915],
    [768, 1024],
    [1024, 768],
    [1363, 936],
    [1600, 992],
    [700, 390],
    [390, 700],
    [390, 701],
  ]) {
    const p = await context(width, height);
    const id = width + "x" + height;
    for (const route of ["/", "/portfolio-artiste"]) {
      await open(p, base + route);
      const home = route === "/";
      await shot(p, id + (home ? "-hero" : "-offre") + "-apres");
      const m = await p.evaluate((home) => {
        const rect = (e) => {
          const { x, y, width, height, bottom } = e.getBoundingClientRect();
          return [x, y, width, height, bottom].map(Math.round);
        };
        const boxes = (s) => [...document.querySelectorAll(s)].map(rect);
        const targets = [...document.querySelectorAll("a,button,summary,input,textarea,select")]
          .filter(
            (e) =>
              e.offsetWidth &&
              !e.closest("[inert],.contact-trap") &&
              !e.classList.contains("service-select") &&
              (e.offsetHeight < 44 || e.offsetWidth < 44),
          )
          .map((e) => [e.textContent.slice(0, 24), rect(e)]);
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          targets,
          form: document.forms.length,
          faq: boxes("details").length,
          anchorErrors: [...document.querySelectorAll('a[href^="#"]')]
            .filter((e) => !document.getElementById(e.hash.slice(1)))
            .map((e) => e.hash),
          profiles: boxes(".audience-card"),
          copy: boxes(".ds-hero__copy"),
          row: boxes(".ds-hero__scene--peintre"),
          actions: boxes(home ? ".ds-hero__cta" : ".pf-hero .pf-button"),
          priceActions: boxes(".pf-price-card a"),
          projects: boxes("#projets"),
          height: document.documentElement.scrollHeight,
          sectionOrder: [...document.querySelectorAll("[data-studio]>section")].map((e) => e.id || e.className),
          videos: [...document.querySelectorAll("video")].map((v) => ({
            src: v.currentSrc,
            paused: v.paused,
            muted: v.muted,
          })),
        };
      }, home);
      measurements.push({ id, route, ...m });
      check(
        id + route + " dimensions",
        !m.overflow && !m.targets.length && m.form === 1 && m.faq === (home ? 3 : 7) && !m.anchorErrors.length,
        [m.overflow, m.targets, m.anchorErrors],
      );
      if (home) {
        const [a, b, c] = m.profiles;
        check(
          id + " profils",
          a[1] === b[1] &&
            a[2] === c[2] &&
            a[3] === c[3] &&
            (width >= 768 ? c[1] === a[1] : c[1] > a[1] && Math.abs(c[0] + c[2] / 2 - width / 2) < 2),
          m.profiles,
        );
        check(
          id + " hero",
          m.actions[0][2] === m.actions[1][2] &&
            m.actions[0][3] === m.actions[1][3] &&
            m.actions[1][4] <= Math.max(480, height) &&
            (width >= 900 || (m.copy[0][1] >= m.row[0][1] && m.copy[0][4] <= m.row[0][4])),
          m.actions,
        );
        check(
          id + " 3 vidéos",
          m.videos.length === 5 &&
            m.videos.slice(0, 3).every((v) => v.muted && v.src) &&
            m.videos.slice(3).every((v) => !v.src),
          m.videos,
        );
      } else
        check(
          id + " première action",
          m.actions[0][4] <= Math.max(height, 480) &&
            (width < 600 || m.priceActions[0][1] === m.priceActions[1][1]),
          m.actions,
        );
      if ([390, 1280, 320].includes(width) && [480, 844, 802].includes(height)) {
        const trigger = p.locator(home ? ".ds-hero__menu" : ".pf-menu-toggle");
        if (await trigger.isVisible()) {
          await trigger.focus();
          await p.keyboard.press("Enter");
          await p.locator("dialog[open]").waitFor();
          await p.keyboard.press("Escape");
          await delay(120);
          check(id + route + " menu Esc", await trigger.evaluate((e) => document.activeElement === e));
        }
        for (const [name, sel] of home
          ? [
              ["profils", "#publics"],
              ["projets", "#projets"],
              ["carrousel", "#studio"],
              ["contact", "#contact"],
            ]
          : [
              ["tarifs", "#tarifs"],
              ["formule", "#contact-portfolio"],
            ]) {
          await scroll(p, sel);
          await p.locator(sel).evaluate((e) =>
            Promise.all(
              [...e.querySelectorAll("img")].map((i) => {
                i.loading = "eager";
                return i.decode().catch(() => {});
              }),
            ),
          );
          await shot(p.locator(sel), width + "-" + name + "-apres");
        }
        await p.locator("summary").first().focus();
        await p.keyboard.press("Enter");
        check(
          id + route + " FAQ",
          await p
            .locator("details")
            .first()
            .evaluate((e) => e.open),
        );
        await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
        await delay(350);
        const zoom = await p.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - innerWidth,
          clipped: [
            ...document.querySelectorAll(
              "h1,h2,h3,.audience-copy,.ds-hero__cta,.pf-button,.project-button,.ds-service-cta",
            ),
          ]
            .filter((e) => e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0)
            .map((e) => e.textContent.slice(0, 40)),
        }));
        check(id + route + " texte 200%", zoom.overflow === 0 && !zoom.clipped.length, zoom);
      }
      await save("formats", { issues, checks, measurements });
    }
    await p.context().close();
  }
} finally {
  await save("formats", { issues, checks, measurements });
  await browser.close();
}
console.log({ errors: issues.length, passed: checks.length });
if (issues.length) process.exitCode = 1;
