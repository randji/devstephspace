// Exercice de la version autonome locale, sans soumettre de message.
import assert from "node:assert/strict";
import { normalizeOrigin } from "../lib/parcours.mjs";

const port = Number(process.env.PORT || 3000);
assert(Number.isInteger(port) && port > 0 && port < 65536);
const studio = normalizeOrigin(process.env.NEXT_PUBLIC_STUDIO_ORIGIN || "https://dsstudioweb.fr");
const preview = (process.env.DS_DEPLOYMENT || "preview") === "preview";
const mode = process.env.CONTACT_MODE || "disabled";

async function check(path, status = 200, options = {}) {
  const response = await fetch("http://127.0.0.1:" + port + path, {
    ...options,
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, path);
  assert.equal(response.headers.get("x-robots-tag")?.includes("noindex") ?? false, preview, path);
  return response;
}
const sitemap = await (await check("/sitemap.xml")).text();
const robots = await (await check("/robots.txt")).text();
assert.equal(/^Disallow: \/$/m.test(robots), preview);
for (const path of ["/", "/portfolio-artiste", "/mise-en-relation", "/mentions-legales"]) {
  const html = await (await check(path)).text();
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical, path);
  assert.equal(new URL(canonical).href, studio + path);
  assert(sitemap.includes("<loc>" + studio + path + "</loc>"), path);
  if (path === "/" || path === "/portfolio-artiste")
    assert(html.includes('data-contact-mode="' + mode + '"'), path);
  if (path === "/mentions-legales") assert(!html.includes("Vercel, Inc."));
}
for (const clip of ["video/peintre.mp4", "video/artisan.mp4", "video/danseur.mp4", "demo/preview.mp4", "taxi/taxi.webm"]) {
  const media = await check("/studio/" + clip, 206, { headers: { Range: "bytes=0-63" } });
  assert.match(media.headers.get("content-type"), /^video\//);
  assert.match(media.headers.get("cache-control"), /max-age=3600/);
  assert.equal((await media.arrayBuffer()).byteLength, 64);
}
await check("/video/peintre.mp4", 404);
if (mode === "disabled") {
  const response = await check("/api/contact", 503, { method: "POST" });
  assert.equal((await response.json()).code, "disabled");
}
console.log("Pages, référencement, formulaire et cinq vidéos vérifiés en local.");

if (process.argv.includes("--load")) {
  const paths = ["/", "/portfolio-artiste", "/mise-en-relation", "/mentions-legales"];
  async function measure(i) {
    const start = performance.now();
    const response = await check(paths[i % paths.length]);
    assert((await response.text()).includes("DS Studio Web"));
    return performance.now() - start;
  }
  await Promise.all(paths.map((_, i) => measure(i)));
  for (const concurrency of [1, 10, 50, 100]) {
    const times = [];
    for (let j = 0; j < 100; j += concurrency) {
      times.push(...await Promise.all(Array.from({ length: concurrency }, (_, i) => measure(i + j))));
    }
    times.sort((a, b) => a - b);
    console.log({ concurrency, n: times.length, medianMs: Math.round(times[49]), p95Ms: Math.round(times[94]) });
    if (times[94] > 2000) break;
  }
}
