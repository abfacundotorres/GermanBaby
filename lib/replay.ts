// Convierte los errores guardados en ejercicios para rehacerlos («Mis errores» y el plan de hoy).

import type { Mistake } from "./progress";
import type { Step } from "./session.ts";
import { shuffle } from "./text.ts";

const stepKey = (s: Step) => JSON.stringify({ ...s, mistakeId: undefined, fromReview: undefined });

/**
 * Ejercicio para rehacer un error. Si se guardó el original (lecciones y repaso) se usa ese; si no
 * (errores de la charla o secundarios), se arma uno con lo registrado: lo que escribiste y lo correcto.
 */
export function stepForMistake(m: Mistake): Step | null {
  if (m.step && m.step.kind !== "intro") return m.step;
  const right = m.right?.trim();
  if (!right) return null;
  if (m.category === "pronunciación") return { kind: "speak", de: right, es: m.prompt ?? "Decilo en voz alta" };
  if (m.category === "comprensión auditiva") return { kind: "dictation", de: right, es: m.prompt ?? right };
  const wrong = m.wrong?.trim();
  if (wrong && wrong.toLowerCase() !== right.toLowerCase()) {
    return {
      kind: "quiz",
      question: m.source === "chat" ? "En la charla: ¿cuál es la forma correcta?" : m.prompt ? `${m.prompt}: ¿cuál es la forma correcta?` : "¿Cuál es la forma correcta?",
      options: shuffle([right, wrong]),
      answer: right,
      explanation: m.explanation ?? `Lo correcto es «${right}».`,
      category: m.category,
    };
  }
  return { kind: "write", es: m.prompt ?? "Escribí la forma correcta", references: [right], hint: m.explanation };
}

/** Ejercicios para rehacer los errores, con el id del error para resolverlo al acertar. */
export function replaySteps(open: Mistake[], limit = 10): Step[] {
  // Agrupa errores del mismo ejercicio: acertarlo una vez los resuelve a todos.
  const groups = new Map<string, { step: Step; ids: string[] }>();
  for (const m of open) {
    const step = stepForMistake(m);
    if (!step) continue;
    const k = m.step ? stepKey(step) : `m:${m.id}`;
    const g = groups.get(k);
    if (g) g.ids.push(m.id);
    else groups.set(k, { step, ids: [m.id] });
  }
  return shuffle(
    [...groups.values()].slice(0, limit).map(({ step, ids }) => ({ ...step, mistakeId: ids.join(","), fromReview: false })),
  );
}

/**
 * Errores que entran en el plan de hoy: los de días anteriores (los de hoy recién los viste) y los más viejos
 * primero, antes de que venzan. Las palabras sueltas no van: esas ya vuelven en el repaso espaciado.
 */
export function plannedMistakes(open: Mistake[], today: string, dayOf: (iso: string) => string): Mistake[] {
  return open
    .filter((m) => dayOf(m.at) < today && !(m.step && "vocab" in m.step && m.step.vocab))
    // Una redacción entera no se repite por un error: se practica la frase corregida.
    .map((m) => (m.step?.kind === "free" ? { ...m, step: undefined } : m))
    .filter((m) => stepForMistake(m) !== null)
    .reverse();
}
/** Cuántos ejercicios de errores entran por día en el plan. */
export const PLAN_MISTAKES = 6;
