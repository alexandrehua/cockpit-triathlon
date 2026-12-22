import { test } from "node:test";
import assert from "node:assert/strict";
import { validate } from "./validate.mjs";

const base = { email: "Coureur@Exemple.fr ", offre: "cockpit", consentement: true };
test("accepte une inscription complète et normalise l'e-mail", () => {
  const r = validate({ ...base, objectif: "  Ironman   Nice 2027 " });
  assert.deepEqual(r, { ok: true, value: { email: "coureur@exemple.fr", offre: "cockpit", objectif: "Ironman Nice 2027" } });
});
test("refuse un e-mail invalide", () => assert.equal(validate({ ...base, email: "pas-un-mail" }).ok, false));
test("refuse une offre inconnue", () => assert.equal(validate({ ...base, offre: "gratuit" }).ok, false));
test("exige le consentement", () => assert.equal(validate({ ...base, consentement: false }).ok, false));
test("piège à robots rempli : refus silencieux", () => assert.equal(validate({ ...base, site: "http://spam" }).spam, true));
test("objectif tronqué à 140 caractères", () => assert.equal(validate({ ...base, objectif: "x".repeat(500) }).value.objectif.length, 140));
