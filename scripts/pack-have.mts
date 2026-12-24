// Uso: printf "frase1\nfrase2\n" | node --experimental-strip-types --no-warnings scripts/pack-have.mts
// Dice, para cada candidato, si ya está enseñado (YA), solo glosado (gloss) o libre.
// Comparación exacta sobre el `de` de todos los vocab del currículo (palabras y frases).
import { UNITS } from "../lib/curriculum.ts";
import { GLOSS } from "../lib/gloss.ts";
import fs from "node:fs";

const norm = (s: string) => s.toLowerCase().replace(/^(der|die|das|sich)\s+/, "").replace(/,.*$/, "").trim();
const have = new Map<string, string>();
for (const u of UNITS) for (const l of u.lessons) for (const v of l.vocab) have.set(norm(v.de), `${u.id}/${l.id}`);
const cand = fs.readFileSync(0, "utf8").split("\n").map((x) => x.trim()).filter(Boolean);
for (const c of cand) {
  const k = norm(c);
  console.log((have.has(k) ? "YA   " : GLOSS[k] ? "gloss" : "libre") + "  " + c + (have.has(k) ? "  ← " + have.get(k) : ""));
}
