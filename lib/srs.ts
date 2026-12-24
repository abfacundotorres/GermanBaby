// Repaso espaciado: lógica pura (sin navegador) para poder probarla con `npm test`.

export type SrsItem = { box: number; due: string; lapses?: number; last?: string }; // due y last = YYYY-MM-DD

/** Días hasta el próximo repaso por caja (1..7). Las cajas 6 y 7 sirven para lo que ya se domina de verdad. */
export const INTERVALS = [0, 1, 3, 7, 16, 35, 80, 180];
export const MAX_BOX = INTERVALS.length - 1;
/** Con tantos fallos la palabra vuelve a la caja 1 en lugar de bajar solo dos cajas. */
export const LEECH_LAPSES = 4;

export const addDays = (date: string, n: number) => {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv-SE");
};
export const daysBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000);

/**
 * Hasta esta caja se llega reconociendo (elegir entre opciones). De acá en más hay que producir la palabra
 * (escribirla o decirla de memoria): reconocerla no la hace avanzar.
 */
export const RECOGNIZE_MAX = 3;
/** ¿A esta palabra ya le toca escribirse o decirse? */
export const mustProduce = (item: SrsItem | undefined) => (item?.box ?? 1) >= RECOGNIZE_MAX;

/** Se queda en la misma caja y vuelve en la mitad del intervalo: casi bien, con ayuda, o solo reconocida. */
export function holdItem(item: SrsItem | undefined, today: string): SrsItem {
  const it: SrsItem = item ?? { box: 1, due: today };
  return { ...it, due: addDays(today, Math.max(1, Math.floor(INTERVALS[it.box] / 2))), last: today };
}

/**
 * Resultado de repasar una palabra.
 * Acierto: sube una caja; si se acordó tarde (atrasada), el intervalo se alarga hasta el doble.
 * Fallo: baja dos cajas (a la 1 si es una palabra problemática) y vuelve hoy.
 * `recognized`: el acierto fue eligiendo entre opciones; no pasa de RECOGNIZE_MAX.
 */
export function gradeItem(item: SrsItem | undefined, correct: boolean, today: string, recognized = false): SrsItem {
  if (correct && recognized && mustProduce(item)) return holdItem(item, today);
  const it: SrsItem = item ?? { box: 1, due: today };
  const lapses = it.lapses ?? 0;
  if (!correct) {
    const lp = lapses + 1;
    return { box: lp >= LEECH_LAPSES ? 1 : Math.max(1, it.box - 2), due: today, lapses: lp, last: today };
  }
  const box = Math.min(it.box + 1, MAX_BOX);
  const overdue = Math.max(0, daysBetween(it.due, today));
  const interval = INTERVALS[box];
  return { box, due: addDays(today, interval + Math.min(Math.floor(overdue / 2), interval)), lapses, last: today };
}

/** Palabras que toca repasar: primero las más atrasadas, a igual atraso las de caja más baja. */
export function dueSorted(srs: Record<string, SrsItem>, today: string): string[] {
  return Object.entries(srs)
    .filter(([, s]) => s.due <= today)
    .map(([de, s]) => ({ de, box: s.box, late: daysBetween(s.due, today) }))
    .sort((a, b) => b.late - a.late || a.box - b.box || a.de.localeCompare(b.de))
    .map((x) => x.de);
}

/**
 * Después de una pausa larga se acumulan cientos de palabras atrasadas.
 * Deja `perDay` para hoy (las más atrasadas) y reparte el resto en los días siguientes, `perDay` por día.
 */
export function spreadBacklog(srs: Record<string, SrsItem>, today: string, perDay = 25): Record<string, SrsItem> {
  const out: Record<string, SrsItem> = {};
  for (const [k, v] of Object.entries(srs)) out[k] = { ...v };
  dueSorted(srs, today).forEach((de, i) => {
    const day = Math.floor(i / perDay);
    if (day > 0) out[de].due = addDays(today, day);
  });
  return out;
}

/** Palabras con muchos fallos (conviene reforzarlas con ejemplos, no solo repetirlas). */
export const leeches = (srs: Record<string, SrsItem>) =>
  Object.entries(srs).filter(([, s]) => (s.lapses ?? 0) >= LEECH_LAPSES).map(([de]) => de);
