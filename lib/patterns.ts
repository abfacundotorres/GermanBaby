// Detecta errores que se repiten en el historial (sin IA). Lógica pura, probada con `npm test`.

export type MistakeLike = { id: string; category: string; wrong: string; right: string };

export type Pattern = {
  id: string;
  kind: "pair" | "category";
  label: string;
  count: number;
  ids: string[]; // errores que forman el patrón (para volver a practicarlos)
};

const tokens = (t: string) =>
  t.toLowerCase().replace(/[.,;:!?¡¿"«»()„“”]/g, " ").split(/\s+/).filter(Boolean);

/** Confusiones puntuales: «escribiste X donde iba Y», cuando la frase solo cambia en una o dos palabras. */
function pairsOf(m: MistakeLike): string[] {
  const w = tokens(m.wrong);
  const r = tokens(m.right);
  if (!w.length || w.length !== r.length) return [];
  const diffs: string[] = [];
  for (let i = 0; i < w.length; i++) if (w[i] !== r[i]) diffs.push(`${w[i]}→${r[i]}`);
  return diffs.length > 0 && diffs.length <= 2 ? diffs : [];
}

/**
 * - «pair»: la misma confusión (p. ej. «dem» por «den») en `minPair` errores o más.
 * - «category»: una categoría que concentra al menos el 35 % de los errores, con `minCategory` o más.
 */
export function findPatterns(mistakes: MistakeLike[], opts: { minPair?: number; minCategory?: number } = {}): Pattern[] {
  const minPair = opts.minPair ?? 3;
  const minCategory = opts.minCategory ?? 5;
  const out: Pattern[] = [];

  const byPair = new Map<string, Set<string>>();
  for (const m of mistakes) for (const p of pairsOf(m)) {
    if (!byPair.has(p)) byPair.set(p, new Set());
    byPair.get(p)!.add(m.id);
  }
  for (const [p, ids] of byPair) {
    if (ids.size < minPair) continue;
    const [wrong, right] = p.split("→");
    out.push({ id: `pair:${p}`, kind: "pair", label: `Escribís «${wrong}» donde va «${right}»`, count: ids.size, ids: [...ids] });
  }

  const byCat = new Map<string, string[]>();
  for (const m of mistakes) byCat.set(m.category, [...(byCat.get(m.category) ?? []), m.id]);
  for (const [cat, ids] of byCat) {
    if (ids.length >= minCategory && ids.length / mistakes.length >= 0.35)
      out.push({ id: `cat:${cat}`, kind: "category", label: `Concentrás los errores en «${cat}»`, count: ids.length, ids });
  }

  return out.sort((a, b) => b.count - a.count || a.id.localeCompare(b.id)).slice(0, 6);
}
