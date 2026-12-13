import { chromium } from "../.tools/browser-qa/node_modules/playwright-core/index.mjs";
import fs from "node:fs/promises";
const out = "docs/ds-studio-20261213/",
  base = "http://127.0.0.1:3110",
  demo = "http://127.0.0.1:3120",
  test = "http://127.0.0.1:3113";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const save = (name, data) => fs.writeFile(out + name + ".json", JSON.stringify(data, null, 2));
const shot = (p, name) => p.screenshot({ path: out + "preuves/" + name + ".png" });
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const issues = [],
  checks = [];
function check(name, ok, value) {
  (ok ? checks : issues).push({ name, value });
  if (!ok) console.log("FAIL", name, value);
}
async function open(p, url) {
  const response = await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(330);
  return response;
}
async function scroll(p, selector) {
  await p
    .locator(selector)
    .first()
    .evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await delay(220);
}
async function context(width, height, options = {}) {
  const c = await browser.newContext({ viewport: { width, height }, ...options });
  const p = await c.newPage();
  p.setDefaultTimeout(7500);
  p.on("pageerror", (err) => issues.push({ name: "pageerror", value: String(err) }));
  return p;
}
export { base, demo, test, browser, save, shot, delay, issues, checks, check, open, scroll, context };
