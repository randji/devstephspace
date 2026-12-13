import { writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
const origin = "http://127.0.0.1:3113";
const endpoint = origin + "/api/contact";
const results = [];
const page = await (await fetch(origin + "/", { redirect: "error" })).text();
assert.match(page, /data-contact-mode="test"/);
const payload = {
  requestId: randomUUID(),
  context: "home",
  name: "Test",
  choice: "site",
  body: "Essai local",
  email: "test@atelier.example",
};
for (const [name, status, body, headers] of [
  ["format", 415, "", { "Content-Type": "text/plain" }],
  ["taille", 413, "x".repeat(17000)],
  ["JSON", 400, "{"],
  ["origine", 403, "{}", { Origin: "https://test.example" }],
  ["champ piège", 400, JSON.stringify({ ...payload, website: "robot" })],
  ["validation", 422, JSON.stringify({ ...payload, name: "" })],
  ["acceptation simulée", 200, JSON.stringify(payload)],
  ["même référence", 200, JSON.stringify(payload)],
  ["référence modifiée", 409, JSON.stringify({ ...payload, body: "modifié" })],
]) {
  const r = await fetch(endpoint, {
    method: "POST",
    redirect: "error",
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body,
  });
  const data = await r.json();
  results.push({ name, status: r.status, code: data.code, simulated: data.simulated });
  assert.equal(r.status, status);
  assert.equal(r.headers.get("cache-control"), "no-store");
  if (status === 200) assert.equal(data.simulated, true);
}
await writeFile("docs/ds-studio-20261213/http-local.json", JSON.stringify(results, null, 2));
console.log(results);
