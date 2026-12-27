import { test } from "node:test";
import assert from "node:assert/strict";
import { isPristine, mergeProgress } from "../lib/merge.ts";
import type { Progress } from "../lib/progress.ts";

const zero = { calls: 0, input: 0, output: 0, cost: 0 };
const base = (over: Partial<Progress> = {}): Progress => ({
  updatedAt: 1000, version: 2, fastMic: true, meter: { month: "2026-11", claude: { correct: { ...zero }, chat: { ...zero }, practice: { ...zero } }, ttsChars: 0, ttsPlays: 0, sttSeconds: 0, sttAttempts: 0, unpriced: false }, xp: 0, gems: 0, freezes: 0, history: {}, sound: true, aiDailyLimit: 60, aiMonthlyBudget: 3,
  ai: { date: "2026-11-09", calls: 0, month: "2026-11", monthCalls: 0, monthIn: 0, monthOut: 0, monthCost: 0, unpriced: false, model: null },
  daily: { date: "2026-11-09", xp: 0, lessons: 0, correct: 0, claimed: [], did: [] }, dailyGoal: 50, minutesGoal: 40, study: {}, examGoal: null,
  streak: { count: 0, lastDate: null }, lessons: {}, srs: {}, achievements: [],
  stats: { bestPron: 0, chats: 0, spoken: 0, bestStreak: 0 }, voice: "de-DE-KatjaNeural", mistakes: [], reports: [], own: {}, ...over,
});
const lesson = (stars: number, at = "2026-11-09T10:00:00Z") => ({ stars, bestAccuracy: stars / 3, completedAt: at });

test("no se pierde nada: lecciones, XP y logros se unen", () => {
  const a = base({ updatedAt: 2000, xp: 120, lessons: { "hallo/gruesse": lesson(2) }, achievements: ["first_lesson"] });
  const b = base({ updatedAt: 3000, xp: 90, lessons: { "hallo/gruesse": lesson(3), "hallo/vorstellen": lesson(1) }, achievements: ["perfect"] });
  const m = mergeProgress(a, b);
  assert.equal(m.xp, 120);
  assert.equal(m.lessons["hallo/gruesse"].stars, 3);
  assert.ok(m.lessons["hallo/vorstellen"]);
  assert.deepEqual([...m.achievements].sort(), ["first_lesson", "perfect"]);
});

test("las gemas y los ajustes los decide la copia más nueva (gastar gemas no se deshace)", () => {
  const viejo = base({ updatedAt: 1000, gems: 80, freezes: 0, voice: "de-DE-ConradNeural" });
  const nuevo = base({ updatedAt: 5000, gems: 30, freezes: 1, voice: "de-DE-AmalaNeural" });
  for (const m of [mergeProgress(viejo, nuevo), mergeProgress(nuevo, viejo)]) {
    assert.equal(m.gems, 30);
    assert.equal(m.freezes, 1);
    assert.equal(m.voice, "de-DE-AmalaNeural");
  }
});

test("un error resuelto en cualquier copia queda resuelto, y no se duplican", () => {
  const e = { id: "m1", at: "2026-11-09T09:00:00Z", source: "lesson" as const, category: "gramática" as const, wrong: "ein", right: "einen" };
  const a = base({ mistakes: [e] });
  const b = base({ mistakes: [{ ...e, resolved: true }, { ...e, id: "m2", at: "2026-11-09T11:00:00Z" }] });
  const m = mergeProgress(a, b);
  assert.equal(m.mistakes.length, 2);
  assert.equal(m.mistakes.find((x) => x.id === "m1")?.resolved, true);
  assert.equal(m.mistakes[0].id, "m2"); // lo más reciente primero
});

test("racha: gana el último día; el XP del día toma el máximo", () => {
  const a = base({ streak: { count: 5, lastDate: "2026-11-09" }, daily: { date: "2026-11-09", xp: 40, lessons: 1, correct: 5, claimed: ["xp"], did: ["review"] } });
  const b = base({ streak: { count: 9, lastDate: "2026-11-07" }, daily: { date: "2026-11-09", xp: 70, lessons: 0, correct: 9, claimed: ["lesson"], did: ["write"] } });
  const m = mergeProgress(a, b);
  assert.deepEqual(m.streak, { count: 5, lastDate: "2026-11-09" });
  assert.equal(m.daily.xp, 70);
  assert.equal(m.daily.lessons, 1);
  assert.deepEqual([...m.daily.claimed].sort(), ["lesson", "xp"]);
  assert.deepEqual([...m.daily.did].sort(), ["review", "write"]);
});

test("fusionar es idempotente y no depende del orden en lo que importa", () => {
  const a = base({ updatedAt: 2000, xp: 50, lessons: { x: lesson(1) }, history: { "2026-11-08": 30 } });
  const b = base({ updatedAt: 4000, xp: 80, lessons: { y: lesson(2) }, history: { "2026-11-08": 10, "2026-11-09": 20 } });
  assert.deepEqual(mergeProgress(a, a), a);
  const ab = mergeProgress(a, b), ba = mergeProgress(b, a);
  assert.deepEqual(ab, ba);
  assert.deepEqual(ab.history, { "2026-11-08": 30, "2026-11-09": 20 });
});

test("isPristine: un progreso vacío nunca debe pisar la nube", () => {
  assert.equal(isPristine(base()), true);
  assert.equal(isPristine(base({ xp: 5 })), false);
  assert.equal(isPristine(base({ lessons: { a: lesson(1) } })), false);
});

test("el medidor de gasto toma el mayor de cada contador en el mismo mes", () => {
  const a = base(), b = base();
  a.meter.ttsChars = 1200; a.meter.claude.chat = { calls: 3, input: 900, output: 600, cost: 0.002 };
  b.meter.ttsChars = 800; b.meter.sttSeconds = 40; b.meter.claude.chat = { calls: 5, input: 700, output: 500, cost: 0.003 };
  const m = mergeProgress(a, b);
  assert.equal(m.meter.ttsChars, 1200);
  assert.equal(m.meter.sttSeconds, 40);
  assert.deepEqual(m.meter.claude.chat, { calls: 5, input: 900, output: 600, cost: 0.003 });
});

test("repaso: por palabra gana la copia repasada más recientemente", () => {
  const a = base({ updatedAt: 100, srs: { x: { box: 4, due: "2026-04-01", last: "2026-03-05" }, y: { box: 1, due: "2026-03-01" } } });
  const b = base({ updatedAt: 200, srs: { x: { box: 2, due: "2026-03-08", last: "2026-03-02" }, z: { box: 1, due: "2026-03-01" } } }); // copia más nueva pero con repaso viejo de x
  const m = mergeProgress(a, b);
  assert.equal(m.srs.x.box, 4);
  assert.ok(m.srs.y && m.srs.z);
});

test("avisos de ejercicios: se unen por id sin duplicar", () => {
  const r = (id: string, at: string) => ({ id, at, where: "x/y", kind: "cloze", text: "t" });
  const a = base({ updatedAt: 100, reports: [r("1", "2026-03-01T00:00:00Z"), r("2", "2026-03-02T00:00:00Z")] });
  const b = base({ updatedAt: 200, reports: [r("2", "2026-03-02T00:00:00Z"), r("3", "2026-03-03T00:00:00Z")] });
  const m = mergeProgress(a, b);
  assert.deepEqual(m.reports.map((x) => x.id), ["3", "2", "1"]);
});

test("frases propias: se unen, y una borrada no revive ni queda en el repaso", () => {
  const box = { box: 1, due: "2026-11-10" };
  const old = base({ updatedAt: 1000, own: { "Mein Akku ist leer.": { es: "Me quedé sin batería", at: "2026-11-01T10:00:00Z" }, "Ich drücke dir die Daumen!": { es: "¡Suerte!", at: "2026-11-02T10:00:00Z" } }, srs: { "Mein Akku ist leer.": box, "Ich drücke dir die Daumen!": box } });
  const neu = base({ updatedAt: 2000, own: { "Mein Akku ist leer.": { es: "Me quedé sin batería", at: "2026-11-05T10:00:00Z", off: true } } });
  for (const m of [mergeProgress(old, neu), mergeProgress(neu, old)]) {
    assert.equal(m.own["Mein Akku ist leer."].off, true);
    assert.equal(m.srs["Mein Akku ist leer."], undefined);
    assert.equal(m.own["Ich drücke dir die Daumen!"].es, "¡Suerte!");
    assert.ok(m.srs["Ich drücke dir die Daumen!"]);
  }
  // Una copia guardada antes de que existiera este dato no rompe la fusión.
  const { own: _own, ...before } = base();
  void _own;
  assert.deepEqual(mergeProgress(before as Progress, neu).own, neu.own);
});
