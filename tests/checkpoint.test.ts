import { test } from "node:test";
import assert from "node:assert/strict";
import { LESSON_ORDER } from "../lib/curriculum.ts";
import { buildControl, CATCHUP_REVIEW, CONTROL_EVERY, controlState, DAILY_REVIEW, OVERLOAD, realState, REVIEW_SESSION, reviewBatch, reviewQuota, weakLessons } from "../lib/checkpoint.ts";
import { REAL_SOURCES, REAL_TASKS } from "../lib/content/echt.ts";
import { dueSorted, gradeItem, type SrsItem } from "../lib/srs.ts";
import { isGraded, isRecognition } from "../lib/session.ts";

const T = "2026-03-20";
const words = (n: number): Record<string, SrsItem> => Object.fromEntries(Array.from({ length: n }, (_, i) => [`w${i}`, { box: 2, due: "2026-03-19" }]));
const done = (n: number, at = "2026-02-01T10:00:00Z", acc = 0.9) => Object.fromEntries(LESSON_ORDER.slice(0, n).map((k) => [k, { stars: 2, bestAccuracy: acc, completedAt: at }]));

test("repaso a medida: la meta sigue a lo vencido, con tope, y avisa cuando se desborda", () => {
  assert.deepEqual(reviewQuota({}, T), { fresh: 0, reviewed: 0, left: 0, overloaded: false });
  assert.equal(reviewQuota(words(8), T).left, 8);
  assert.equal(reviewQuota(words(OVERLOAD), T).left, DAILY_REVIEW);
  assert.ok(!reviewQuota(words(OVERLOAD), T).overloaded);
  assert.deepEqual([reviewQuota(words(100), T).left, reviewQuota(words(100), T).overloaded], [CATCHUP_REVIEW, true]);
});

test("repaso a medida: se termina aunque falles todo, sin repetir palabras antes de ver las demás", () => {
  let srs = words(100);
  let sessions = 0;
  const seen: string[] = [];
  while (reviewQuota(srs, T).left > 0 && sessions < 10) {
    const batch = reviewBatch(dueSorted(srs, T), srs, T);
    assert.ok(batch.length <= REVIEW_SESSION);
    for (const de of batch) srs = { ...srs, [de]: gradeItem(srs[de], false, T) };
    seen.push(...batch);
    sessions++;
  }
  assert.equal(sessions, 2);
  assert.equal(new Set(seen).size, CATCHUP_REVIEW);
  assert.ok(reviewQuota(srs, T).overloaded, "el día sigue marcado como de ponerse al día");
});

test("control: toca cada 15 lecciones hechas de verdad y se reinicia al hacerlo", () => {
  assert.ok(!controlState(done(CONTROL_EVERY - 1)).due);
  const s = controlState(done(CONTROL_EVERY));
  assert.ok(s.due);
  const after = { ...done(CONTROL_EVERY + 3), [s.key]: { stars: 2, bestAccuracy: 0.8, completedAt: `${T}T10:00:00Z` } };
  assert.deepEqual([controlState(after).due, controlState(after).missing], [false, CONTROL_EVERY - 3]);
  assert.ok(!controlState(done(60, T, 0)).due, "las salteadas por el test de nivel no cuentan");
});

test("control: usa lecciones viejas, exige sobre todo producir y señala dónde falló", () => {
  const recent = Object.fromEntries(LESSON_ORDER.slice(12, 24).map((k) => [k, { stars: 2, bestAccuracy: 0.9, completedAt: "2026-03-19T10:00:00Z" }]));
  const lessons = { ...done(12), ...recent };
  for (let i = 0; i < 30; i++) {
    const items = buildControl(lessons, Date.parse(`${T}T10:00:00Z`));
    assert.equal(items.length, 15);
    assert.ok(items.every((x) => LESSON_ORDER.indexOf(x.key) < 12), "nada de lo recién visto");
    assert.ok(items.every((x) => isGraded(x.step) && !isRecognition(x.step)));
    assert.ok(items.filter((x) => x.step.kind === "quiz" || x.step.kind === "cloze").length <= 4);
    assert.ok(items.filter((x) => x.step.kind === "speak").length <= 4);
    assert.deepEqual(weakLessons(items, [items[0].step]), [items[0].key]);
  }
  assert.ok(buildControl(done(5, `${T}T09:00:00Z`), Date.parse(`${T}T10:00:00Z`)).length >= 10, "con poco historial igual arma uno");
  assert.deepEqual(buildControl({}), []);
});

test("alemán real: una vez por semana, con fuentes y consignas en todos los niveles", () => {
  assert.ok(!realState(done(3), T).due);
  assert.ok(realState(done(10), T).due);
  const rec = { stars: 1, bestAccuracy: 1, completedAt: "" };
  assert.ok(!realState({ ...done(10), "echt/2026-03-16": rec }, T).due);
  assert.ok(realState({ ...done(10), "echt/2026-03-14": rec }, T).due);
  for (const lv of ["A1", "A2", "B1", "B2", "C1"] as const) {
    assert.ok(REAL_SOURCES.filter((s) => s.levels.includes(lv)).length >= 2, lv);
    assert.ok(REAL_TASKS[lv].length >= 2, lv);
  }
  assert.ok(REAL_SOURCES.every((s) => new URL(s.url).protocol === "https:"));
});
