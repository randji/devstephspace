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
} from "../lib/contact/server.mjs";

import { brevoTransport } from "../lib/contact/brevo.mjs";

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
const server = { ...config, mode: "live", from: "source@studio.example", to: "cible@studio.example", key: "test" };
const success = () => Response.json({ messageId: "<test@studio.example>" }, { status: 201 });
function simulatedBrevo(respond = success, now = Date.now) {
  const calls = [];
  const fake = async (url, params) => {
    calls.push({ url, params, message: JSON.parse(params.body) });
    return respond(calls.length);
  };
  const handle = run({ config: server, transport: brevoTransport(server, fake, now), now });
  return { calls, submit: (data = raw) => handle({ raw: data, origin }) };
}

test("Brevo envoie au studio puis au visiteur avec les bonnes adresses de réponse", async () => {
  const { calls, submit } = simulatedBrevo();
  const data = { ...raw, name: "Élodie Martin", phone: "0102030405", price: 123, to: raw.email };
  const result = await submit(data);
  assert.equal(result.status, 200);
  assert.deepEqual(await submit(data), result);
  assert.equal(calls.length, 2);
  for (const { url, params, message } of calls) {
    assert.equal(url, "https://api.brevo.com/v3/smtp/email");
    assert.equal(params.method, "POST");
    assert.equal(params.headers["api-key"], server.key);
    assert.deepEqual(message.sender, { name: "DS Studio Web", email: server.from });
    assert.match(message.textContent, /300 €/);
    assert.doesNotMatch(message.textContent, /123 €/);
  }
  const [studio, visitor] = calls.map((call) => call.message);
  assert.deepEqual(studio.to, [{ email: server.to }]);
  assert.deepEqual(studio.replyTo, { email: raw.email });
  assert.match(studio.subject, /^DS Studio Web — /);
  assert.match(studio.textContent, /0102030405/);
  assert.match(studio.textContent, /Essai/);
  assert.equal(studio.headers.idempotencyKey, raw.requestId);
  assert.notEqual(visitor.headers.idempotencyKey, raw.requestId);
  assert.match(visitor.headers.idempotencyKey, /^[a-f0-9-]{36}$/);
  assert.deepEqual(visitor.to, [{ email: raw.email }]);
  assert.equal(visitor.replyTo.email, server.from);
  for (const content of [visitor.htmlContent, visitor.textContent]) {
    assert.match(content, /Bonjour Élodie,/);
    assert.match(content, /Portfolio artiste/);
    assert.doesNotMatch(content, /Essai|0102030405|Martin/);
  }
});

test("L’accusé de réception de l’accueil ne relaie aucun lien fourni", async () => {
  const { calls, submit } = simulatedBrevo();
  const result = await submit({ ...raw, context: "home", choice: "site", name: "<img src=x>", body: "https://spam.example" });
  assert.equal(result.status, 200);
  const visitor = calls[1].message;
  assert.match(visitor.textContent, /Bonjour,/);
  assert.match(visitor.htmlContent, /Site internet/);
  assert.doesNotMatch(JSON.stringify(visitor), /spam.example|<img|Portfolio artiste/);
});

test("Un refus ou statut incertain du premier envoi bloque la confirmation", async () => {
  for (const [status, respond] of [
    [502, () => Response.json({ code: "unauthorized" }, { status: 401 })],
    [504, () => Response.json({ code: "duplicate_parameter" }, { status: 400 })],
    [504, () => Response.json({})],
    [504, () => new Response("", { status: 500 })],
    [504, () => { throw new Error("timeout"); }],
  ]) {
    const { calls, submit } = simulatedBrevo(respond);
    assert.equal((await submit()).status, status);
    if (status === 504) assert.equal((await submit()).body.code, "uncertain");
    assert.equal(calls.length, 1);
  }
});

test("Une confirmation refusée ou interrompue ne provoque aucun renvoi au studio", async () => {
  for (const failure of [() => new Response("", { status: 429 }), () => { throw new Error("timeout"); }]) {
    const { calls, submit } = simulatedBrevo((index) => index === 1 ? success() : failure());
    const result = await submit();
    assert.equal(result.status, 200);
    assert.deepEqual(await submit(), result);
    assert.equal(calls.length, 2);
  }
});

test("Au plus une confirmation par adresse en 15 minutes, aucune au studio", async () => {
  let time = 0;
  const { calls, submit } = simulatedBrevo(success, () => time);
  for (const email of [raw.email, raw.email.toUpperCase(), server.from, server.to]) {
    assert.equal((await submit({ ...raw, requestId: randomUUID(), email })).status, 200);
  }
  assert.equal(calls.length, 5);
  time += 900001;
  assert.equal((await submit({ ...raw, requestId: randomUUID() })).status, 200);
  assert.equal(calls.length, 7);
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
  assert.throws(() => contactConfiguration(env), /BREVO_API_KEY/);
  const credentials = { CONTACT_FROM: "from@example.org", CONTACT_TO: "to@example.org", BREVO_API_KEY: "test" };
  assert.equal(contactConfiguration({ ...env, ...credentials }).origin, origin);
  assert.throws(() => publicContactConfiguration({ ...env, DS_DEPLOYMENT: "preview" }));
  assert.throws(() => contactConfiguration({ ...env, ...credentials, DS_DEPLOYMENT: "preview" }));
  assert.throws(() => publicContactConfiguration({ ...env, DS_DEPLOYMENT: undefined }));
});
