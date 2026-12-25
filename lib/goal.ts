// La meta: minutos por día y a dónde lleva. Lógica pura.
// Las horas son órdenes de magnitud acumulados desde cero, no promesas: varían mucho según la persona y cómo estudie.

import type { Level } from "./level.ts";
import { addDays, daysBetween } from "./srs.ts";

export const GOALS = [20, 40, 60] as const;
export const LEVEL_HOURS: Record<Level, number> = { A1: 100, A2: 200, B1: 400, B2: 600, C1: 800 };
export const LEVEL_ORDER: Level[] = ["A1", "A2", "B1", "B2", "C1"];
export const CAN_DO: Record<Level, string> = {
  A1: "Presentarte, pedir algo en un café, preguntar un precio o una dirección si te hablan despacio.",
  A2: "Arreglarte en compras, viajes y trámites simples, y contar qué hiciste ayer.",
  B1: "Sostener una charla cotidiana, contar experiencias, opinar y resolver un viaje solo.",
  B2: "Conversar con soltura con nativos, seguir una reunión, leer noticias y argumentar.",
  C1: "Estudiar o trabajar en alemán con matices y sin preparar cada frase.",
};
const MONTH_DAYS = 30.4;
/** Días para mirar tu ritmo real; con menos historial no se calcula. */
const WINDOW = 28, MIN_DAYS = 7;

export const minutesOn = (study: Record<string, number>, date: string) => Math.floor((study[date] ?? 0) / 60);

/** Horas de partida: las medidas, o las de los niveles anteriores si ya estás en uno más alto. */
export function startHours(study: Record<string, number>, level: Level): number {
  const measured = Object.values(study).reduce((a, s) => a + s, 0) / 3600;
  const i = LEVEL_ORDER.indexOf(level);
  return Math.max(measured, i > 0 ? LEVEL_HOURS[LEVEL_ORDER[i - 1]] : 0);
}

/** Minutos por día de verdad, contando los días en cero. null si todavía no hay una semana de datos. */
export function realPace(study: Record<string, number>, today: string): number | null {
  const first = Object.keys(study).sort()[0];
  if (!first) return null;
  const days = Math.min(WINDOW, daysBetween(first, today)); // hoy no cuenta: está a medias
  if (days < MIN_DAYS) return null;
  let total = 0;
  for (let i = 1; i <= days; i++) total += study[addDays(today, -i)] ?? 0;
  return Math.round(total / 60 / days);
}

/** Meses hasta cada nivel a cierto ritmo; 0 = ya alcanzado, null = a ese ritmo no se llega. */
export function project(hours: number, minutes: number): { level: Level; months: number | null }[] {
  return LEVEL_ORDER.map((level) => {
    const missing = LEVEL_HOURS[level] - hours;
    return { level, months: missing <= 0 ? 0 : minutes > 0 ? Math.ceil(missing / ((minutes / 60) * MONTH_DAYS)) : null };
  });
}

/** Minutos diarios necesarios para llegar a un nivel en una fecha. null si la fecha ya pasó. */
export function neededPerDay(hours: number, level: Level, date: string, today: string): number | null {
  const days = daysBetween(today, date);
  return days > 0 ? Math.ceil((Math.max(0, LEVEL_HOURS[level] - hours) * 60) / days) : null;
}

type Lessons = Record<string, { completedAt: string }>;
/** Días desde el último registro `<kind>/<fecha>`, o null si no hay ninguno. */
export function daysSince(lessons: Lessons, kind: "voz" | "persona", today: string): number | null {
  const last = Object.keys(lessons).filter((k) => k.startsWith(`${kind}/`)).map((k) => k.slice(kind.length + 1)).sort().at(-1);
  return last ? daysBetween(last, today) : null;
}

const VOICE_EVERY = 28, PERSON_EVERY = 7, PERSON_FROM = 30;
export function reminders(lessons: Lessons, today: string) {
  const own = Object.entries(lessons).filter(([k]) => !/^(voz|persona)\//.test(k)).map(([, v]) => v.completedAt.slice(0, 10)).sort();
  const voz = daysSince(lessons, "voz", today), persona = daysSince(lessons, "persona", today);
  return {
    voice: own.length >= 3 && (voz === null || voz >= VOICE_EVERY),
    person: persona !== null ? persona >= PERSON_EVERY : own.length > 0 && daysBetween(own[0], today) >= PERSON_FROM,
  };
}
