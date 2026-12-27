// «Preparar la charla»: de una unidad saca frases útiles, preguntas probables (con una respuesta posible) y una
// práctica corta para hacer antes de hablar con una persona. Lógica pura, sin navegador.

import { getUnit, type Dialogue, type Unit, type Vocab } from "./curriculum.ts";
import type { Step } from "./session.ts";
import { normalize, shuffle } from "./text.ts";

export type Phrase = { de: string; es: string };
export type Question = { q: Phrase; reply?: Phrase }; // sin reply: la respuesta la pensás vos
export type Prep = { unit: Unit; phrases: Phrase[]; questions: Question[] };

/** Sirven en cualquier charla y con cualquier nivel: compran tiempo sin pasarse al español. */
export const RESCUE: Phrase[] = [
  { de: "Wie bitte?", es: "¿Cómo?" },
  { de: "Langsamer, bitte.", es: "Más despacio, por favor." },
  { de: "Können Sie das bitte wiederholen?", es: "¿Puede repetirlo, por favor?" },
  { de: "Wie sagt man das auf Deutsch?", es: "¿Cómo se dice esto en alemán?" },
];

/** Unidades de pronunciación: no son tema de charla. */
const NOT_A_TOPIC = new Set(["aussprache", "aussprache-2", "pruefung", "pruefung-a2"]);

const words = (de: string) => normalize(de).split(" ").filter(Boolean).length;
const sentences = (t: string) => t.split(/(?<=[.!?])\s+(?=[^a-zäöü])/).filter(Boolean);
const key = (de: string) => normalize(de);

function unique<T>(list: T[], of: (x: T) => string): T[] {
  const seen = new Set<string>();
  return list.filter((x) => !seen.has(of(x)) && Boolean(seen.add(of(x))));
}

/** Frases enteras de la unidad: primero las que enseña como vocabulario, después las de hablar y los ejemplos. */
export function usefulPhrases(unit: Unit, n = 6): Phrase[] {
  const fits = (p: Phrase) => words(p.de) >= 3 && words(p.de) <= 10 && !/…|___|\.\.\./.test(p.de);
  const core = unit.lessons.filter((l) => !l.bonus), all = [...core, ...unit.lessons.filter((l) => l.bonus)];
  const taught = all.flatMap((l) => l.vocab).map(({ de, es }) => ({ de, es }));
  const spoken = core.flatMap((l) => l.exercises).flatMap((e) => (e.kind === "speak" ? [{ de: e.de, es: e.es }] : []));
  const examples = core.flatMap((l) => l.vocab).flatMap((v) => (v.example ? [v.example] : []));
  return unique([...taught, ...spoken, ...examples].filter(fits), (p) => key(p.de)).slice(0, n);
}

/** Preguntas de los diálogos junto con lo que se contesta. Las cortas primero: son las que se repiten en la vida real. */
export function likelyQuestions(unit: Unit, n = 5): Question[] {
  const { opener, openerEs } = unit.chat;
  const first = opener.trim().endsWith("?") ? [{ q: lastSentence(opener, openerEs) }] : [];
  const found: Question[] = [...unit.lessons.flatMap((l) => (l.dialogue ? fromDialogue(l.dialogue) : [])), ...first];
  const out: Question[] = [];
  for (const x of [...found.filter((f) => words(f.q.de) >= 3), ...found.filter((f) => words(f.q.de) < 3)]) {
    // «Gibt es WLAN?» y «Und gibt es WLAN im Zimmer?» son la misma pregunta.
    const mine = key(x.q.de).split(" ");
    const same = (y: Question) => { const other = key(y.q.de).split(" "); return mine.every((w) => other.includes(w)) || other.every((w) => mine.includes(w)); };
    if (!out.some(same)) out.push(x);
  }
  return out.slice(0, n);
}

/** Solo la última oración, si las dos lenguas tienen las mismas; si no, el texto entero. */
function lastSentence(de: string, es: string): Phrase {
  const a = sentences(de), b = sentences(es);
  return a.length === b.length ? { de: a[a.length - 1], es: b[b.length - 1] } : { de, es };
}

function fromDialogue(d: Dialogue): Question[] {
  return d.lines.slice(0, -1).flatMap((line, i) => {
    const next = d.lines[i + 1];
    if (next.name === line.name || !line.de.trim().endsWith("?") || next.de.trim().endsWith("?")) return [];
    const q = lastSentence(line.de, line.es);
    if (!q.es.includes("?") || /^und (du|ihr|sie|dir|ihnen)$/.test(key(q.de)) || words(q.de) < 2 || words(q.de) > 12 || words(next.de) > 14) return [];
    return [{ q, reply: { de: next.de, es: next.es } }];
  });
}

export function prepare(unitId: string): Prep | null {
  const unit = getUnit(unitId);
  if (!unit || NOT_A_TOPIC.has(unitId)) return null;
  const prep = { unit, phrases: usefulPhrases(unit), questions: likelyQuestions(unit) };
  return prep.phrases.length >= 4 && prep.questions.length >= 1 ? prep : null;
}

/** La práctica: decir las frases leyendo, entender las preguntas de oído y contestarlas, y repetir las frases de memoria. */
export function prepSteps({ unit, phrases, questions }: Prep): Step[] {
  const out: Step[] = [{ kind: "section", emoji: "🗣️", title: "Frases para decir", text: "Escuchalas y decilas en voz alta. Después van a volver sin el texto." }];
  for (const p of phrases) out.push({ kind: "speak", de: p.de, es: p.es });
  out.push({ kind: "section", emoji: "👂", title: "Lo que te pueden preguntar", text: "Escuchá la pregunta, fijate si la entendés y contestá en voz alta." });
  const meanings = questions.map((x) => x.q.es);
  for (const { q, reply } of questions) {
    const others = shuffle([...meanings, ...phrases.map((p) => p.es)].filter((m) => m !== q.es)).slice(0, 3);
    out.push({
      kind: "listenq", n: 1, total: 1,
      dialogue: { title: "Una pregunta", setting: unit.title, lines: [{ who: "f", name: "", de: q.de, es: q.es }], questions: [] },
      question: { type: "choice", q: "¿Qué te preguntan?", options: shuffle([q.es, ...new Set(others)]), answer: q.es, why: `«${q.de}»` },
    });
    if (reply) out.push({ kind: "speak", de: reply.de, es: `Contestá: ${reply.es}` });
  }
  out.push({ kind: "section", emoji: "🧠", title: "Ahora de memoria", text: "Las mismas frases, sin leerlas." });
  for (const p of shuffle(phrases)) out.push({ kind: "write", es: p.es, references: [p.de] });
  return out;
}

// ---------- Lo que no supiste decir ----------

export type OwnPhrase = { es: string; at: string; off?: boolean };

/** Las frases propias, como vocabulario para el repaso. */
export const ownVocab = (own: Record<string, OwnPhrase>): Vocab[] =>
  Object.entries(own).filter(([, o]) => !o.off).map(([de, o]) => ({ de, es: o.es, emoji: "💬" }));

/** Limpia lo escrito: espacios de más y largo razonable. "" si no sirve. */
export const cleanPhrase = (t: string) => t.replace(/\s+/g, " ").trim().slice(0, 160);
