import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_VOCAB, BONUS_PREV, LESSON_ORDER, TOPIC_PREV, UNITS, isTrunk, lessonKey } from "../lib/curriculum.ts";
import { TOPIC_CATEGORIES, TOPIC_GATE, TRUNK, TRUNK_IDS } from "../lib/trunk.ts";
import { buildReviewSession } from "../lib/session.ts";
import { pickChatUnit, pickTargets, plausiblyUsed } from "../lib/chatplan.ts";
import { plannedMistakes, replaySteps } from "../lib/replay.ts";
import type { Mistake, Progress } from "../lib/progress.ts";

const store = new Map<string, string>();
Object.assign(globalThis, {
  localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
  window: { addEventListener() {}, removeEventListener() {} },
});
const T = "2026-03-10";
const done = (keys: string[]) => ({ lessons: Object.fromEntries(keys.map((k) => [k, { stars: 1, bestAccuracy: 1, completedAt: `${T}T10:00:00Z` }])) }) as unknown as Progress;

test("tronco: existe, está en su nivel y contiene toda la gramática y los exámenes", () => {
  for (const [level, ids] of Object.entries(TRUNK)) for (const id of ids) {
    const u = UNITS.find((x) => x.id === id);
    assert.ok(u, `${id} no existe`);
    assert.equal(u.level ?? "A1", level, id);
  }
  for (const u of UNITS) {
    if (isTrunk(u.id)) continue;
    assert.ok(!u.lessons.some((l) => !l.bonus && l.grammar?.length), `${u.id} enseña gramática: va en el tronco`);
    assert.ok(!u.id.startsWith("pruefung-") || ["pruefungsangst-b1"].includes(u.id), `${u.id} prepara el examen: va en el tronco`);
  }
  assert.ok(LESSON_ORDER.length < 320, `el tronco tiene que ser corto (${LESSON_ORDER.length})`);
  for (const [level, gate] of Object.entries(TOPIC_GATE)) assert.ok(TRUNK[level as keyof typeof TRUNK].includes(gate), gate);
});

test("temas: cada unidad opcional está en una categoría, una sola vez, y ninguna del tronco aparece", () => {
  const listed = TOPIC_CATEGORIES.flatMap((c) => c.units);
  assert.equal(new Set(listed).size, listed.length, "repetidas");
  assert.deepEqual([...listed].sort(), UNITS.filter((u) => !TRUNK_IDS.has(u.id)).map((u) => u.id).sort());
});

test("desbloqueo: el camino va de a una; los temas se abren todos juntos en su nivel y se puede llegar a todo", async () => {
  const { isUnlocked } = await import("../lib/progress.ts");
  assert.ok(isUnlocked(done([]), LESSON_ORDER[0]) && !isUnlocked(done([]), LESSON_ORDER[1]));
  assert.ok(isUnlocked(done([LESSON_ORDER[0]]), LESSON_ORDER[1]));
  const a1 = UNITS.filter((u) => !isTrunk(u.id) && (u.level ?? "A1") === "A1").map((u) => lessonKey(u.id, u.lessons[0].id));
  const gate = LESSON_ORDER.filter((k) => k.startsWith(`${TOPIC_GATE.A1}/`)).at(-1)!;
  assert.ok(a1.every((k) => !isUnlocked(done([]), k)) && a1.every((k) => isUnlocked(done([gate]), k)));
  // Toda lección tiene un único modo de abrirse y la cadena termina en el camino.
  for (const u of UNITS) for (const l of u.lessons) {
    let k = lessonKey(u.id, l.id);
    for (let i = 0; i < 20 && !LESSON_ORDER.includes(k); i++) k = BONUS_PREV[k] ?? TOPIC_PREV[k];
    assert.ok(LESSON_ORDER.includes(k), `${u.id}/${l.id} no se puede abrir`);
  }
});

test("progreso guardado con el camino viejo: nada hecho se cierra y la próxima lección está abierta", async () => {
  const { isUnlocked } = await import("../lib/progress.ts");
  const old = UNITS.flatMap((u) => u.lessons.filter((l) => !l.bonus).map((l) => lessonKey(u.id, l.id)));
  for (let n = 0; n <= old.length; n += 7) {
    const p = done(old.slice(0, n));
    assert.ok(old.slice(0, n).every((k) => isUnlocked(p, k)));
    const next = LESSON_ORDER.find((k) => !p.lessons[k]);
    if (next) assert.ok(isUnlocked(p, next), `con ${n} hechas, ${next} quedó cerrada`);
    if (old[n]) assert.ok(isUnlocked(p, old[n]), `con ${n} hechas, ${old[n]} se podía abrir y ya no`);
  }
});

test("repaso: las cajas bajas reconocen, las altas escriben o dicen de memoria, con hasta 4 de hablar", () => {
  const words = ALL_VOCAB.slice(0, 12).map((v) => v.de);
  for (let i = 0; i < 20; i++) {
    const low = buildReviewSession(words, Object.fromEntries(words.map((w) => [w, { box: 2, due: T }])));
    assert.ok(low.every((s) => s.kind === "choice" || s.kind === "listen"));
    const high = buildReviewSession(words, Object.fromEntries(words.map((w) => [w, { box: 5, due: T }])));
    assert.ok(high.every((s) => s.kind === "write" || (s.kind === "speak" && s.recall)));
    assert.ok(high.filter((s) => s.kind === "speak").length <= 4);
  }
});

test("errores del plan: solo de días anteriores, los más viejos primero, sin las palabras sueltas del repaso", () => {
  const m = (id: string, at: string, extra: Partial<Mistake> = {}): Mistake => ({ id, at, source: "lesson", category: "gramática", wrong: `x${id}`, right: `y${id}`, ...extra });
  const word: Mistake["step"] = { kind: "write", es: "chau", references: ["Tschüss"], vocab: ALL_VOCAB[0] };
  const free: Mistake["step"] = { kind: "free", prompt: "Contá tu día", focus: [], minSentences: 5 };
  const out = plannedMistakes([m("hoy", `${T}T09:00`), m("ayer", "2026-03-09T09:00", { step: free }), m("palabra", "2026-03-08T09:00", { step: word }), m("viejo", "2026-03-01T09:00"), m("vacio", "2026-03-01T08:00", { right: "" })], T, (iso) => iso.slice(0, 10));
  assert.deepEqual(out.map((x) => x.id), ["viejo", "ayer"]);
  assert.ok(replaySteps(out, 6).every((s) => s.kind === "quiz" && s.mistakeId), "una redacción no se repite entera");
  assert.equal(replaySteps(out, 1)[0].mistakeId, "viejo");
});

test("charla del día: rota entre unidades empezadas y elige palabras vencidas y cortas", () => {
  assert.equal(pickChatUnit({}, 3), null);
  const lessons = done(["hallo/gruesse", "zahlen/" + UNITS[1].lessons[0].id]).lessons;
  assert.deepEqual(new Set([0, 1, 2].map((d) => pickChatUnit(lessons, d))), new Set(["hallo", "zahlen"]));
  const srs = { "Tschüss": { box: 5, due: T }, "Hallo": { box: 2, due: "2026-04-01" }, "Freut mich!": { box: 1, due: "2026-04-01" }, "Ich komme aus Argentinien": { box: 1, due: T }, inexistente: { box: 1, due: T } };
  assert.deepEqual(pickTargets(srs, "hallo", T).map((t) => t.de), ["Tschüss", "Freut mich!", "Hallo"]);
  assert.deepEqual(pickTargets(srs, "zahlen", T).map((t) => t.de), ["Tschüss"]);
});

test("palabra usada en la charla: acepta formas, no acepta lo que no dijo", () => {
  assert.ok(plausiblyUsed("der Bahnhof", "wo ist der bahnhof"));
  assert.ok(plausiblyUsed("wohnen", "Ich wohne in Berlin."));
  assert.ok(plausiblyUsed("die Tür", "Die Tuer ist zu"));
  assert.ok(!plausiblyUsed("der Bahnhof", "Wo ist der Zug?"));
});
