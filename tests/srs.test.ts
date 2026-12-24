import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, dueSorted, gradeItem, holdItem, INTERVALS, LEECH_LAPSES, leeches, MAX_BOX, mustProduce, RECOGNIZE_MAX, spreadBacklog, type SrsItem } from "../lib/srs.ts";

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

test("reconocer no alcanza: sube hasta la caja de corte y de ahí solo se avanza produciendo", () => {
  let it: SrsItem = { box: 1, due: T };
  for (let i = 0; i < 10; i++) it = gradeItem(it, true, T, true);
  assert.equal(it.box, RECOGNIZE_MAX);
  assert.ok(it.due > T, "igual se posterga: no queda trabada en hoy");
  assert.equal(gradeItem(it, true, T).box, RECOGNIZE_MAX + 1, "escribirla sí la hace avanzar");
  assert.equal(gradeItem({ box: 6, due: T }, true, T, true).box, 6, "una palabra alta no baja por reconocerla");
  assert.equal(gradeItem({ box: 5, due: T }, false, T, true).box, 3, "fallar baja igual");
  assert.ok(!mustProduce(undefined) && !mustProduce({ box: 2, due: T }) && mustProduce({ box: 3, due: T }));
});

test("casi bien: no sube ni baja, no cuenta como fallo y vuelve antes de lo normal", () => {
  const h = holdItem({ box: 4, due: T, lapses: 1 }, T);
  assert.deepEqual([h.box, h.lapses, h.due], [4, 1, addDays(T, INTERVALS[4] / 2)]);
  assert.equal(holdItem({ box: 1, due: T }, T).due, addDays(T, 1));
});
