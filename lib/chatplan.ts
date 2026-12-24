// La charla del día: con qué personaje hablar y qué palabras en repaso conviene usar. Lógica pura, sin navegador.

import { ALL_VOCAB, UNITS, lessonKey } from "./curriculum.ts";
import { CORE_VOCAB } from "./content/core-vocab.ts";
import type { SrsItem } from "./srs.ts";
import { normalize } from "./text.ts";

/** Turnos del alumno que hacen falta para dar por hecha la charla del día. */
export const CHAT_TURNS = 4;
const RECENT = 10;

/** Unidad para la charla de hoy: rota entre las últimas que empezaste. */
export function pickChatUnit(lessons: Record<string, { completedAt: string }>, day: number): string | null {
  const started = UNITS.flatMap((u, i) => {
    const dates = u.lessons.map((l) => lessons[lessonKey(u.id, l.id)]?.completedAt).filter((x): x is string => Boolean(x)).sort();
    return dates.length ? [{ id: u.id, i, at: dates[dates.length - 1] }] : [];
  }).sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : b.i - a.i)).slice(0, RECENT);
  return started.length ? started[day % started.length].id : null;
}

const VOCAB_BY_DE = new Map([...CORE_VOCAB, ...ALL_VOCAB].map((v) => [v.de, v]));
const size = (de: string) => normalize(de).split(" ").length;

/** Palabras para usar en la charla: primero las vencidas de esa unidad, después las otras vencidas y las más flojas de la unidad. */
export function pickTargets(srs: Record<string, SrsItem>, unitId: string, today: string, n = 4): { de: string; es: string }[] {
  const all = Object.entries(srs).flatMap(([de, s]) => {
    const v = VOCAB_BY_DE.get(de);
    if (!v || size(de) > 3) return []; // las frases enteras no se pueden colar en cualquier charla
    const own = v.unitId === unitId;
    const due = s.due <= today;
    if (!own && !due) return [];
    return [{ de, es: v.es, rank: own && due ? 0 : due ? 1 : 2, box: s.box }];
  });
  return all.sort((a, b) => a.rank - b.rank || a.box - b.box || a.de.localeCompare(b.de)).slice(0, n).map(({ de, es }) => ({ de, es }));
}

const ARTICLES = new Set(["der", "die", "das", "ein", "eine", "sich"]);
/** Control mínimo sobre lo que informa la IA: alguna palabra del alumno tiene que empezar como la pedida. */
export function plausiblyUsed(target: string, text: string): boolean {
  const said = normalize(text, { foldUmlauts: true }).split(" ");
  const parts = normalize(target, { foldUmlauts: true }).split(" ").filter((w) => !ARTICLES.has(w));
  return parts.some((w) => said.some((s) => s.startsWith(w.slice(0, 4))));
}
