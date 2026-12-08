import { test } from "node:test";
import assert from "node:assert/strict";
import { findPatterns, type MistakeLike } from "../lib/patterns.ts";

const m = (id: string, wrong: string, right: string, category = "gramática"): MistakeLike => ({ id, category, wrong, right });

test("patrones: la misma confusión repetida se detecta; una sola vez no", () => {
  const list = [
    m("1", "Ich gebe dem Mann", "Ich gebe den Mann"),
    m("2", "Wir sehen dem Hund.", "Wir sehen den Hund."),
    m("3", "Er kauft dem Tisch", "Er kauft den Tisch"),
    m("4", "ich habe gegessen", "ich habe getrunken"),
  ];
  const p = findPatterns(list);
  const pair = p.find((x) => x.kind === "pair");
  assert.ok(pair);
  assert.equal(pair.label, "Escribís «dem» donde va «den»");
  assert.equal(pair.count, 3);
  assert.deepEqual(pair.ids.sort(), ["1", "2", "3"]);
  assert.ok(!p.some((x) => x.label.includes("gegessen")), "una confusión aislada no es patrón");
});

test("patrones: frases de distinto largo no forman pares, pero la categoría sí cuenta", () => {
  const list = Array.from({ length: 6 }, (_, i) => m(String(i), `uno dos tres ${i}`, "uno dos", i < 5 ? "orden de palabras" : "gramática"));
  const p = findPatterns(list);
  assert.equal(p.filter((x) => x.kind === "pair").length, 0);
  const cat = p.find((x) => x.kind === "category");
  assert.ok(cat && cat.count === 5 && cat.label.includes("orden de palabras"));
});

test("patrones: sin historial no hay patrones", () => {
  assert.deepEqual(findPatterns([]), []);
});
