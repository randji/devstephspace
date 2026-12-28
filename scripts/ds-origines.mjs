import { browser, save, shot, delay, issues, checks, check, open, scroll, context } from "./ds-browser.mjs";

const outputs = [];
try {
  for (const [port, origin, preview] of [
    [3111, "https://studio.example", true],
    [3110, "https://devstephspace.vercel.app", false],
  ]) {
    const host = "http://127.0.0.1:" + port;
    const p = await context(320, 480);
    for (const path of ["/", "/portfolio-artiste", "/mentions-legales"]) {
      const response = await open(
        p,
        host + path + (path.includes("portfolio") ? "?offre=presentation#contact-portfolio" : ""),
      );
      const meta = await p.evaluate(() => ({
        canonical: document.querySelector("[rel=canonical]").href,
        og: document.querySelector('[property="og:url"]').content,
        img: document.querySelector('[property="og:image"]').content,
        robots: document.querySelector("[name=robots]")?.content,
        title: document.title,
        unconfirmed: document.querySelectorAll('a[href^="mailto:"]').length,
      }));
      meta.header = response.headers()["x-robots-tag"];
      outputs.push({ port, path, meta });
      check(
        port + path,
        new URL(meta.canonical).href === origin + path &&
          new URL(meta.og).href === origin + path &&
          meta.img.startsWith(origin + "/") &&
          meta.title.includes("DS Studio Web") &&
          !meta.unconfirmed &&
          !!meta.header === preview &&
          !!meta.robots === preview,
        meta,
      );
      if (path === "/") {
        await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
        await delay(400);
        check(
          "zoom sans débordement",
          await p.evaluate(
            () =>
              [...document.querySelectorAll("*")]
                .filter(
                  (e) =>
                    e.getBoundingClientRect().right > innerWidth && !e.closest(".service-scene,.ds-hero__scene"),
                )
                .map((e) => [e.tagName, e.className, e.getBoundingClientRect().right]).length === 0,
          ),
        );
        await shot(p, "zoom320");
      }
    }
    for (const path of ["/sitemap.xml", "/robots.txt"]) {
      const txt = await (await fetch(host + path)).text();
      check(
        port + path,
        txt.includes(origin) && (!path.includes("robots") || txt.includes("Allow: /") !== preview),
        txt,
      );
    }
    check("route inactive", (await fetch(host + "/api/contact", { method: "POST" })).status === 503);
    await p.context().close();
  }
  for (const width of [390, 1280])
    for (const port of [3112, 3110]) {
      const p = await context(width, width === 390 ? 844 : 802);
      const host = "http://127.0.0.1:" + port;
      const requests = [];
      p.on("request", (req) => requests.push(req.url().replace(host, "")));
      const report = async (phase) => {
        const data = await p.evaluate(() =>
          [performance.getEntriesByType("navigation")[0], ...performance.getEntriesByType("resource")].map((e) => [
            new URL(e.name).pathname,
            e.transferSize,
          ]),
        );
        outputs.push({
          width,
          port,
          phase,
          count: requests.length,
          transfer: data.reduce((a, b) => a + b[1], 0),
          requests: [...requests],
          data,
        });
      };
      await open(p, host);
      await delay(2200);
      await report("premier écran");
      for (const s of [
        "#publics",
        "#projets article:nth-of-type(1)",
        "#projets article:nth-of-type(2)",
        "#projets article:nth-of-type(3)",
        "#studio",
        "#contact",
      ]) {
        await scroll(p, s);
        await delay(650);
      }
      await delay(1100);
      await report("parcours");
      check("aucun clip ni pack", !requests.some((t) => /30s|PACK_CODEX|DS_Studio_Portfolio_Danse/i.test(t)));
      await p.context().close();
    }
} finally {
  await save("seo-transferts", { outputs, checks, issues });
  await browser.close();
}
console.log(outputs.filter((o) => o.width).map((o) => [o.port, o.width, o.phase, o.count, o.transfer]));
if (issues.length) process.exitCode = 1;
