import { test } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/curriculum.ts";
import { tokenize } from "../lib/gloss.ts";

// Revisiones de coherencia que los demás tests no cubren: idioma de cada campo, voces de los diálogos y
// pistas involuntarias en los ejercicios de completar. Cada falla nombra la lección y el texto.

const DE_STOP = new Set(["der", "die", "das", "ist", "und", "nicht", "ein", "eine", "ich", "wir", "sie", "mit", "für", "auf", "zu", "den", "dem", "von", "bei", "sich", "auch", "wird", "sind", "haben", "kann"]);
const ES_STOP = new Set(["el", "la", "los", "las", "de", "que", "en", "un", "una", "y", "no", "por", "con", "para", "se", "su", "lo", "al", "del", "mi", "tu", "como", "pero"]);
const count = (t: string, set: Set<string>) => tokenize(t).filter((w) => set.has(w)).length;
const looksGerman = (t: string) => t.length > 12 && count(t, DE_STOP) >= 2 && count(t, ES_STOP) === 0;
const looksSpanish = (t: string) => t.length > 12 && count(t, ES_STOP) >= 2 && count(t, DE_STOP) === 0;
const norm = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();

const rows = UNITS.flatMap((u) => u.lessons.map((l) => ({ u, l, id: `${u.id}/${l.id}` })));

test("coherencia: los campos en español no están en alemán y los de alemán no están en español", () => {
  const bad: string[] = [];
  for (const { l, id } of rows) {
    const es = (t: string | undefined, what: string) => { if (t && looksGerman(t)) bad.push(`${id} ${what} (debería ser español): ${t}`); };
    const de = (t: string | undefined, what: string) => { if (t && looksSpanish(t)) bad.push(`${id} ${what} (debería ser alemán): ${t}`); };
    for (const e of l.exercises) {
      if (e.kind === "build" || e.kind === "write") es(e.es, e.kind);
      if (e.kind === "speak" || e.kind === "dictation") { es(e.es, e.kind); de(e.de, e.kind); }
      if (e.kind === "cloze") { es(e.es, "cloze"); de(e.sentence, "cloze"); }
    }
    for (const v of l.vocab) { es(v.example?.es, `ejemplo de «${v.de}»`); de(v.example?.de, `ejemplo de «${v.de}»`); }
    for (const line of l.dialogue?.lines ?? []) { es(line.es, "diálogo"); de(line.de, "diálogo"); }
    (l.reading?.translation ?? []).forEach((t) => es(t, "traducción de la lectura"));
    (l.reading?.text ?? []).forEach((t) => de(t, "lectura"));
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problemas`);
});

test("coherencia: la consigna de escribir o armar no repite la respuesta", () => {
  const bad: string[] = [];
  for (const { l, id } of rows) for (const e of l.exercises) {
    if (e.kind === "write" && e.references.some((r) => norm(r) === norm(e.es))) bad.push(`${id}: ${e.es}`);
    if (e.kind === "build" && norm(e.es) === norm(e.answer)) bad.push(`${id}: ${e.es}`);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problemas`);
});

test("coherencia: el nombre del hablante coincide con su voz (Frau = f, Herr = m) y cada nombre usa una sola voz", () => {
  const bad: string[] = [];
  for (const { l, id } of rows) {
    const seen = new Map<string, string>();
    for (const line of l.dialogue?.lines ?? []) {
      if (/^Frau\b/.test(line.name) && line.who !== "f") bad.push(`${id}: ${line.name} habla con voz ${line.who}`);
      if (/^Herr\b/.test(line.name) && line.who !== "m") bad.push(`${id}: ${line.name} habla con voz ${line.who}`);
      const prev = seen.get(line.name);
      if (prev && prev !== line.who) bad.push(`${id}: ${line.name} cambia de voz`);
      seen.set(line.name, line.who);
    }
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problemas`);
});

test("coherencia: en los completar, la opción correcta no se delata por mayúscula ni por repetirse en la frase", () => {
  const bad: string[] = [];
  for (const { u, l, id } of rows) for (const e of l.exercises) {
    if (e.kind !== "cloze") continue;
    const first = e.sentence.trimStart().startsWith("___");
    const caps = new Set(e.options.map((o) => /^\p{Lu}/u.test(o)));
    const stems = new Set(e.options.map((o) => o.toLowerCase().slice(0, 4)));
    const lower = e.options.map((o) => o.toLowerCase());
    const sameWord = new Set(lower).size < lower.length;
    if (!first && caps.size > 1 && stems.size > 1 && !sameWord && (u.level ?? "A1") !== "A1" && (u.level ?? "A1") !== "A2") bad.push(`${id}: mezcla mayúsculas y minúsculas en las opciones: ${e.options.join(" / ")}`);
    const words = new Set(tokenize(e.sentence));
    for (const o of e.options) if (o !== e.answer && /^\p{Lu}/u.test(o) && o.length >= 4 && o.split(" ").length === 1 && words.has(o.toLowerCase())) bad.push(`${id}: la opción «${o}» ya está en la frase: ${e.sentence}`);
    if (/ {2}| [,.;:!?]/.test(e.sentence)) bad.push(`${id}: espacios raros en la frase: ${e.sentence}`);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problemas`);
});

test("coherencia: la traducción de cada línea de diálogo tiene un largo razonable", () => {
  const bad: string[] = [];
  for (const { l, id } of rows) for (const line of l.dialogue?.lines ?? []) {
    const a = line.de.split(/\s+/).length, b = line.es.split(/\s+/).length;
    if (a >= 5 && !/\d/.test(line.es) && (b < a * 0.5 || b > a * 2.4)) bad.push(`${id}: «${line.de}» ↔ «${line.es}»`);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problemas`);
});
