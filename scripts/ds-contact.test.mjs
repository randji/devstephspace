import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  normalizeOrigin,
  needs,
  offers,
  needFromQuery,
  offerFromQuery,
  prepareMailto,
  draftMessage,
} from "../lib/parcours.mjs";
import {
  contactConfiguration,
  publicContactConfiguration,
  validateContact,
  createContactService,
  resendTransport,
} from "../lib/contact/server.mjs";

const origin = "https://studio.example";
const config = contactConfiguration({ CONTACT_MODE: "test", NEXT_PUBLIC_STUDIO_ORIGIN: origin });
const raw = {
  name: "Test",
  email: "test@atelier.example",
  context: "portfolio",
  choice: "presentation",
  body: "Essai",
  requestId: randomUUID(),
};
const run = (options = {}) => createContactService({ config, ...options });
test("Origines normalisées et HTTP local uniquement en développement", () => {
  assert.equal(normalizeOrigin("https://STUDIO.example/"), origin);
  assert.equal(normalizeOrigin("http://127.0.0.1:3110/", { local: true }), "http://127.0.0.1:3110");
  for (const url of [
    "//bad",
    "https://bad.example/path",
    "https://u@bad.example",
    "http://bad.example",
    "https://bad.example:3000",
    "https://bad.example#",
    "https://bad.example?a",
    " https://a.example",
    "https://localhost",
    "https://a.example\\other",
  ])
    assert.throws(() => normalizeOrigin(url));
});
test("Le besoin de mise en relation est validé et conservé dans le brouillon", () => {
  const request = { ...raw, context: "home", choice: needFromQuery("?besoin=relation") };
  assert.deepEqual(validateContact(request).errors, {});
  const draft = new URL(prepareMailto("contact@dsstudioweb.fr", request));
  assert.equal(draft.searchParams.get("subject"), "DS Studio Web — Application de mise en relation");
  assert.match(draft.searchParams.get("body"), /Besoin : Application de mise en relation/);
});
test("Catalogue et anciens paramètres", () => {
  assert.deepEqual(Object.keys(needs), ["ensemble", "site", "application", "solutions", "relation"]);
  for (const v of [
    "Projet Taxi entre nous",
    "Illustration / conception",
    "unknown",
    "constructor",
    "site&besoin=solutions",
  ])
    assert.equal(needFromQuery("?besoin=" + v), "ensemble");
  for (const v of Object.keys(needs)) assert.equal(needFromQuery("?besoin=" + encodeURIComponent(needs[v])), v);
  for (const v of ["", "?offre=foo", "?offre=portfolio&offre=portfolio", "?offre=__proto__"])
    assert.equal(offerFromQuery(v), "indefini");
  for (const choice of ["presentation", "portfolio"])
    assert.ok(draftMessage({ ...raw, choice, price: 1 }).includes(offers[choice].label));
});
test("Modes interdits et configuration incomplète", () => {
  assert.equal(contactConfiguration({}).mode, "disabled");
  for (const env of [
    { CONTACT_MODE: "test", NODE_ENV: "production" },
    { CONTACT_MODE: "live", NODE_ENV: "production" },
    { CONTACT_MODE: "test", VERCEL: "1" },
    { CONTACT_MODE: "live" },
    { CONTACT_MODE: "unsafe" },
  ])
    assert.throws(() => contactConfiguration(env));
});
test("Validation et téléphone facultatif", () => {
  assert.deepEqual(validateContact(raw).errors, {});
  for (const [key, value] of Object.entries({
    name: "  ",
    phone: "123\ncc",
    email: "bad@a.example\nbcc:b@a.example",
    context: "admin",
    choice: "offre",
    body: "a".repeat(3001),
  }))
    assert.ok(validateContact({ ...raw, [key]: value }).errors[key]);
});
test("Origine, taille, piège, référence, désactivation", async () => {
  const handle = run();
  for (const [fields, status] of [
    [{ origin: "https://other.example" }, 403],
    [{ bytes: 16385 }, 413],
    [{ raw: { ...raw, website: "bot" } }, 400],
    [{ raw: { ...raw, requestId: "uuid" } }, 422],
    [{ raw: { ...raw, email: "" } }, 422],
  ])
    assert.equal((await handle({ raw, origin, ...fields })).status, status);
  assert.equal((await run({ config: contactConfiguration({}) })({ origin, raw })).status, 503);
});
for (const [testScenario, status] of [
  ["success", 200],
  ["refused", 502],
  ["delay", 504],
  ["unavailable", 503],
])
  test("Transport local " + testScenario, async () => {
    const send = run({ config: { ...config, testScenario } });
    const res = await send({ origin, raw });
    assert.equal(res.status, status);
    if (status === 200) assert.equal(res.body.simulated, true);
    else assert.ok(!res.body.ok);
    if (status === 504) assert.equal((await send({ origin, raw })).body.code, "uncertain");
  });
test("Appels concurrents, référence stable, contenu différent", async () => {
  let count = 0;
  const send = run({
    transport: async () => {
      count++;
      await new Promise((r) => setTimeout(r, 25));
      return { accepted: true, simulated: true };
    },
  });
  const one = send({ origin, raw });
  assert.equal((await send({ origin, raw })).status, 409);
  assert.deepEqual(await one, await send({ origin, raw }));
  assert.equal(count, 1);
  assert.equal((await send({ origin, raw: { ...raw, body: "modifié" } })).status, 409);
});
test("Limite et expiration locale", async () => {
  let time = 0;
  const send = run({ limit: 1, now: () => time });
  const request = () => send({ origin, raw: { ...raw, requestId: randomUUID() } });
  assert.equal((await request()).status, 200);
  assert.equal((await request()).status, 429);
  time = 900001;
  assert.equal((await request()).status, 200);
});
test("Adaptateur avec fetch injecté sans réseau, tarif du serveur, réponse et idempotence", async () => {
  const server = { from: "source@studio.example", to: "cible@studio.example", key: "test" };
  const fake = async (url, params) => {
    const body = JSON.parse(params.body);
    assert.deepEqual(body.to, [server.to]);
    assert.equal(body.from, server.from);
    assert.equal(body.reply_to, raw.email);
    assert.match(body.subject, /^DS Studio Web — /);
    assert.match(body.text, /^DS Studio Web — Demande de projet/);
    assert.match(body.text, /300 €/);
    assert.equal(params.headers["Idempotency-Key"], "ds-studio/" + raw.requestId);
    return Response.json({ id: "simulé" });
  };
  const data = { ...raw, price: 123, to: raw.email };
  assert.equal((await resendTransport(server, fake)(data, raw.requestId)).accepted, true);
  for (const result of [new Response(""), Response.json({}), new Response("", { status: 500 })])
    await assert.rejects(resendTransport(server, async () => result)(data, raw.requestId), { uncertain: true });
});

test("Brouillon réservé à une boîte explicitement configurée, sans appel externe", () => {
  assert.equal(prepareMailto("", raw), "");
  assert.throws(() => prepareMailto("test@studio.example?cc=a@studio.example", raw));
  const mailto = new URL(prepareMailto("test@studio.example", raw));
  assert.equal(mailto.pathname, "test@studio.example");
  assert.equal(mailto.searchParams.get("body"), draftMessage(raw));
  assert.ok(mailto.searchParams.get("subject").includes("300 €"));
});

test("Le rendu Docker se compile sans secret, le serveur live les exige", () => {
  const env = {
    NODE_ENV: "production",
    DS_DEPLOYMENT: "production",
    NEXT_PUBLIC_STUDIO_ORIGIN: origin,
    CONTACT_MODE: "live",
  };
  assert.deepEqual(publicContactConfiguration(env), { mode: "live", email: "" });
  assert.throws(() => contactConfiguration(env), /CONTACT_PROVIDER_KEY/);
  const credentials = { CONTACT_FROM: "from@example.org", CONTACT_TO: "to@example.org", CONTACT_PROVIDER_KEY: "test" };
  assert.equal(contactConfiguration({ ...env, ...credentials }).origin, origin);
  assert.throws(() => publicContactConfiguration({ ...env, DS_DEPLOYMENT: "preview" }));
  assert.throws(() => contactConfiguration({ ...env, ...credentials, DS_DEPLOYMENT: "preview" }));
  assert.throws(() => publicContactConfiguration({ ...env, DS_DEPLOYMENT: undefined }));
});
