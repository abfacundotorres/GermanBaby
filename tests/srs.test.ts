import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, dueSorted, gradeItem, INTERVALS, LEECH_LAPSES, leeches, MAX_BOX, spreadBacklog, type SrsItem } from "../lib/srs.ts";

const T = "2026-03-10";

test("acierto: sube una caja y respeta el intervalo; nunca pasa de la última", () => {
  const a = gradeItem({ box: 1, due: T }, true, T);
  assert.equal(a.box, 2);
  assert.equal(a.due, addDays(T, INTERVALS[2]));
  const z = gradeItem({ box: MAX_BOX, due: T }, true, T);
  assert.equal(z.box, MAX_BOX);
});

test("acierto con retraso: el intervalo se alarga, con tope del doble", () => {
  const late = gradeItem({ box: 3, due: addDays(T, -4) }, true, T); // caja 4 → 16 días + 2
  assert.equal(late.due, addDays(T, 18));
  const veryLate = gradeItem({ box: 3, due: addDays(T, -300) }, true, T);
  assert.equal(veryLate.due, addDays(T, INTERVALS[4] * 2));
});

test("fallo: baja dos cajas, vuelve hoy, cuenta el fallo; las problemáticas vuelven a la 1", () => {
  const f = gradeItem({ box: 5, due: T }, false, T);
  assert.deepEqual([f.box, f.due, f.lapses], [3, T, 1]);
  assert.equal(gradeItem({ box: 2, due: T }, false, T).box, 1);
  const leech = gradeItem({ box: 5, due: T, lapses: LEECH_LAPSES - 1 }, false, T);
  assert.equal(leech.box, 1);
  assert.deepEqual(leeches({ x: leech, y: { box: 3, due: T } }), ["x"]);
});

test("palabra sin entrada: se comporta como caja 1", () => {
  assert.equal(gradeItem(undefined, true, T).box, 2);
  assert.equal(gradeItem(undefined, false, T).box, 1);
});

test("orden: lo más atrasado primero, luego caja baja; lo que no toca aún no aparece", () => {
  const srs: Record<string, SrsItem> = {
    nuevo: { box: 1, due: T },
    viejo: { box: 4, due: addDays(T, -20) },
    medio: { box: 2, due: addDays(T, -3) },
    futuro: { box: 1, due: addDays(T, 2) },
    empate: { box: 3, due: T },
  };
  assert.deepEqual(dueSorted(srs, T), ["viejo", "medio", "nuevo", "empate"]);
});

test("repartir atrasadas: 25 hoy, el resto de a 25 por día, sin tocar lo que no estaba vencido", () => {
  const srs: Record<string, SrsItem> = {};
  for (let i = 0; i < 60; i++) srs[`w${i}`] = { box: 2, due: addDays(T, -(100 - i)) };
  srs.futuro = { box: 2, due: addDays(T, 5) };
  const out = spreadBacklog(srs, T, 25);
  assert.equal(dueSorted(out, T).length, 25);
  assert.equal(Object.values(out).filter((s) => s.due === addDays(T, 1)).length, 25);
  assert.equal(Object.values(out).filter((s) => s.due === addDays(T, 2)).length, 10);
  assert.equal(out.futuro.due, addDays(T, 5));
  assert.ok(dueSorted(out, T).includes("w0"), "las más atrasadas quedan para hoy");
  assert.equal(srs.w59.due, addDays(T, -41), "no modifica el original");
});
