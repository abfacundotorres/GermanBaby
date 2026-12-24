// Lo que el plan de hoy decide con el historial: cuánto repasar, cuándo tocan el control y el alemán real. Lógica pura.

import { UNITS, lessonKey, type Lesson } from "./curriculum.ts";
import type { Step } from "./session.ts";
import type { SrsItem } from "./srs.ts";
import { shuffle } from "./text.ts";

type Done = Record<string, { bestAccuracy: number; completedAt: string }>;

// ---------- Repaso a medida ----------

/** Palabras por día en un día normal y en uno de ponerse al día (sin lección nueva). */
export const DAILY_REVIEW = 30;
export const CATCHUP_REVIEW = 40;
/** Con más palabras que estas para un mismo día, conviene repasar antes que sumar nuevas. */
export const OVERLOAD = 45;
export const REVIEW_SESSION = 20;

/**
 * Cuánto falta repasar hoy. `fresh` son las vencidas que hoy todavía no viste: las que fallaste hoy vuelven,
 * pero no alargan la meta. Lo ya repasado sale de `last`, sin guardar ningún contador.
 */
export function reviewQuota(srs: Record<string, SrsItem>, today: string) {
  let fresh = 0, reviewed = 0;
  for (const s of Object.values(srs)) {
    if (s.last === today) reviewed++;
    else if (s.due <= today) fresh++;
  }
  const overloaded = fresh + reviewed > OVERLOAD;
  const left = Math.min(fresh, Math.max(0, (overloaded ? CATCHUP_REVIEW : DAILY_REVIEW) - reviewed));
  return { fresh, reviewed, left, overloaded };
}

/** Palabras de la próxima sesión: primero las que hoy no viste y después las que fallaste hoy. */
export function reviewBatch(due: string[], srs: Record<string, SrsItem>, today: string): string[] {
  const { left } = reviewQuota(srs, today);
  const fresh = due.filter((de) => srs[de]?.last !== today);
  const again = due.filter((de) => srs[de]?.last === today);
  return [...fresh, ...again].slice(0, Math.min(REVIEW_SESSION, left || REVIEW_SESSION));
}

// ---------- Control cada tantas lecciones ----------

export const CONTROL_EVERY = 15;
const OLD_DAYS = 14;

/** Lecciones hechas de verdad (las salteadas con el test de nivel tienen precisión 0). */
const studied = (lessons: Done) =>
  UNITS.flatMap((u) => u.lessons.filter((l) => !l.bonus).map((lesson) => ({ key: lessonKey(u.id, lesson.id), lesson })))
    .filter(({ key }) => (lessons[key]?.bestAccuracy ?? 0) > 0);

/** Los controles se guardan como `control/<lecciones hechas hasta ahí>`. */
export function controlState(lessons: Done) {
  const count = studied(lessons).length;
  const taken = Object.keys(lessons).filter((k) => k.startsWith("control/")).map((k) => Number(k.slice(8))).filter(Number.isFinite);
  const last = taken.length ? Math.max(...taken) : 0;
  return { count, due: count - last >= CONTROL_EVERY, missing: Math.max(0, CONTROL_EVERY - (count - last)), key: `control/${count}` };
}

export type ControlItem = { step: Step; key: string };

/** Unos 15 ejercicios de lecciones viejas (de hace dos semanas o más, si alcanzan), casi todos de producir. */
export function buildControl(lessons: Done, now = Date.now(), n = 15): ControlItem[] {
  const byAge = studied(lessons).sort((a, b) => (lessons[a.key].completedAt < lessons[b.key].completedAt ? -1 : 1));
  const old = byAge.filter(({ key }) => now - Date.parse(lessons[key].completedAt) >= OLD_DAYS * 86400_000);
  const pool = old.length >= 8 ? old : byAge.slice(0, Math.max(8, Math.floor(byAge.length * 0.7)));

  const queues: Record<"write" | "build" | "word" | "say" | "choose", ControlItem[]> = { write: [], build: [], word: [], say: [], choose: [] };
  const add = (k: keyof typeof queues, key: string, steps: Step[]) => { const s = shuffle(steps)[0]; if (s) queues[k].push({ key, step: s }); };
  const of = (l: Lesson, ...kinds: string[]) => l.exercises.filter((e) => kinds.includes(e.kind)) as Step[];
  for (const { key, lesson } of shuffle(pool)) {
    add("write", key, of(lesson, "write"));
    add("build", key, of(lesson, "build", "dictation"));
    add("choose", key, of(lesson, "cloze", "quiz").map((e) => ("options" in e ? { ...e, options: shuffle(e.options) } as Step : e)));
    add("word", key, lesson.vocab.map((v) => ({ kind: "write", es: v.es, references: [v.de], vocab: v })));
    add("say", key, lesson.vocab.map((v) => ({ kind: "speak", de: v.de, es: v.es, vocab: v, recall: true })));
  }
  // Ronda: dos de producir por cada uno de elegir, y no más de 3 de hablar.
  const round = ["write", "word", "build", "say", "choose"] as const;
  const out: ControlItem[] = [];
  const seen = new Set<string>();
  while (out.length < n && round.some((k) => queues[k].length)) {
    for (const k of round) {
      const it = queues[k].shift();
      if (!it || out.length >= n) continue;
      const id = "de" in it.step ? it.step.de : it.step.kind === "write" ? it.step.references[0] : JSON.stringify(it.step);
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(it);
    }
  }
  return shuffle(out);
}

/** Lecciones donde falló algo, sin repetir. */
export function weakLessons(items: ControlItem[], failed: Step[]): string[] {
  const bad = new Set(failed);
  return [...new Set(items.filter((i) => bad.has(i.step)).map((i) => i.key))];
}

// ---------- Alemán real, una vez por semana ----------

const REAL_FROM = 8; // lecciones mínimas para que no sea puro ruido
const REAL_GAP = 6; // días

/** Los registros se guardan como `echt/<YYYY-MM-DD>`. */
export function realState(lessons: Done, today: string) {
  const dates = Object.keys(lessons).filter((k) => k.startsWith("echt/")).map((k) => k.slice(5)).sort();
  const last = dates.at(-1);
  const gap = last ? Math.round((Date.parse(today) - Date.parse(last)) / 86400_000) : Infinity;
  return { times: dates.length, due: Object.keys(lessons).length >= REAL_FROM && gap >= REAL_GAP };
}
