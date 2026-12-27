import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/curriculum.ts";
import { cleanPhrase, ownVocab, prepSteps, prepare, usefulPhrases } from "../lib/prepare.ts";
import { buildReviewSession } from "../lib/session.ts";

test("casi todas las unidades sirven para preparar una charla, y traen frases y preguntas sanas", () => {
  const preps = UNITS.flatMap((u) => prepare(u.id) ?? []);
  assert.ok(preps.length >= UNITS.length * 0.97, `${preps.length} de ${UNITS.length}`);
  for (const { unit, phrases, questions } of preps) {
    assert.equal(new Set(phrases.map((p) => p.de)).size, phrases.length, unit.id);
    for (const p of phrases) assert.ok(p.es && !/…|___/.test(p.de), `${unit.id}: ${p.de}`);
    for (const { q } of questions) assert.ok(q.de.endsWith("?") && q.es.includes("?"), `${unit.id}: ${q.de} = ${q.es}`);
  }
});

test("la práctica: dice, entiende y contesta, y termina de memoria; la respuesta está entre las opciones", () => {
  for (const id of ["hotel-phrasen", "familie", "cafe-a1", "tandem-b1"]) {
    const prep = prepare(id)!;
    const steps = prepSteps(prep);
    assert.equal(steps.filter((s) => s.kind === "write").length, prep.phrases.length);
    for (const s of steps) {
      if (s.kind !== "listenq" || s.question.type !== "choice") continue;
      assert.ok(s.question.options.includes(s.question.answer) && s.question.options.length === 4);
      assert.equal(new Set(s.question.options).size, 4);
    }
    assert.ok(steps.length <= 30, `${id}: ${steps.length} pasos`);
  }
  assert.equal(prepare("no-existe"), null);
  assert.ok(usefulPhrases(UNITS[0]).length > 0);
});

test("lo que no supiste decir entra al repaso, con opciones que no lo delatan", () => {
  const own = { "Mein Akku ist leer.": { es: "Me quedé sin batería", at: "2026-11-01T10:00:00Z" }, "Vergiss es!": { es: "Olvidalo", at: "2026-11-01T10:00:00Z", off: true } };
  assert.deepEqual(ownVocab(own).map((v) => v.de), ["Mein Akku ist leer."]);
  const srs = { "Mein Akku ist leer.": { box: 1, due: "2026-11-02" } };
  for (let i = 0; i < 20; i++) {
    const [s, ...rest] = buildReviewSession(Object.keys(srs), srs, 20, ownVocab(own));
    assert.equal(rest.length, 0);
    assert.ok("vocab" in s && s.vocab?.es === "Me quedé sin batería");
    if (s.kind === "listen") assert.ok(s.options.length === 4 && s.options.every((o) => o.split(" ").length >= 3), s.options.join(" | "));
  }
  assert.equal(cleanPhrase("  Mein   Akku ist leer. "), "Mein Akku ist leer.");
});
