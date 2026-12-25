import { test } from "node:test";
import assert from "node:assert/strict";
import { daysSince, minutesOn, neededPerDay, project, realPace, reminders, startHours } from "../lib/goal.ts";
import { addDays } from "../lib/srs.ts";

const T = "2026-06-30";
const rec = (d: string) => ({ completedAt: `${d}T12:00:00Z` });

test("proyección: 40 minutos diarios llevan a A1 en 5 meses y a B1 en 20; sin estudiar no se llega", () => {
  const m = Object.fromEntries(project(0, 40).map((x) => [x.level, x.months]));
  assert.deepEqual([m.A1, m.A2, m.B1, m.B2], [5, 10, 20, 30]);
  assert.equal(project(150, 40)[0].months, 0);
  assert.equal(project(0, 0)[0].months, null);
});

test("ritmo real: cuenta los días en cero, ignora hoy y espera una semana de datos", () => {
  assert.equal(realPace({}, T), null);
  assert.equal(realPace({ [addDays(T, -3)]: 3600 }, T), null);
  assert.equal(realPace({ [addDays(T, -10)]: 6000, [T]: 99999 }, T), 10);
  assert.equal(realPace({ [addDays(T, -200)]: 6000 }, T), 0, "un mes sin estudiar es ritmo cero");
  assert.equal(minutesOn({ [T]: 119 }, T), 1);
});

test("punto de partida y fecha: respeta el nivel actual y calcula los minutos que faltan", () => {
  assert.equal(startHours({ [T]: 7200 }, "A1"), 2);
  assert.equal(startHours({ [T]: 7200 }, "B1"), 200);
  assert.equal(neededPerDay(0, "A1", addDays(T, 150), T), 40);
  assert.equal(neededPerDay(0, "A1", T, T), null);
  assert.equal(neededPerDay(120, "A1", addDays(T, 10), T), 0);
});

test("recordatorios: voz cada mes desde la tercera lección; una persona por semana desde el segundo mes", () => {
  const two = { a: rec(addDays(T, -40)), b: rec(T) };
  assert.deepEqual(reminders(two, T), { voice: false, person: true });
  assert.deepEqual(reminders({ a: rec(T), b: rec(T), c: rec(T) }, T), { voice: true, person: false });
  const l = { ...two, c: rec(T), [`voz/${addDays(T, -10)}`]: rec(T), [`persona/${addDays(T, -2)}`]: rec(T) };
  assert.deepEqual(reminders(l, T), { voice: false, person: false });
  assert.equal(daysSince(l, "voz", T), 10);
});
