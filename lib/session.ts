import { ALL_VOCAB, type Dialogue, type GrammarRule, type HandExercise, type ListenQuestion, type Lesson, type Reading, type Vocab } from "./curriculum.ts";
import { mustProduce, type SrsItem } from "./srs.ts";
import { levenshtein, shuffle, tiles } from "./text.ts";
import { tokenize } from "./gloss.ts";
import { isNoun } from "./vocab.ts";
import { CORE_VOCAB } from "./content/core-vocab.ts";

type BaseStep =
  | { kind: "intro"; vocab: Vocab }
  | { kind: "choice"; vocab: Vocab; direction: "de-es" | "es-de"; options: string[] }
  | { kind: "listen"; vocab: Vocab; options: string[] }
  | { kind: "rule"; rule: GrammarRule; n: number; total: number }
  | { kind: "listenq"; dialogue: Dialogue; question: ListenQuestion; n: number; total: number; hints?: { de: string; es: string }[] }
  | { kind: "readq"; reading: Reading; question: ListenQuestion; n: number; total: number }
  /** Pantalla previa: qué se va a aprender. */
  | { kind: "explain"; title: string; goal: string; paras: string[]; words: { de: string; es: string }[]; rules: string[] }
  /** Divisor entre partes de la lección («Ahora, a practicar», «Mini examen»). */
  | { kind: "section"; emoji: string; title: string; text: string }
  /** Decirla de memoria: se ve solo el español. */
  | { kind: "speak"; de: string; es: string; vocab: Vocab; recall: true }
  | (HandExercise & { vocab?: Vocab; recall?: undefined });

/** fromReview: palabra vencida intercalada en una lección. mistakeId: repetición de un error. exam: parte del mini examen. */
export type Step = BaseStep & { fromReview?: boolean; mistakeId?: string; exam?: boolean };

const READ_ONLY = new Set<Step["kind"]>(["intro", "rule", "explain", "section"]);
/** Ejercicios en los que se elige entre opciones: alcanzan para las primeras cajas del repaso, no para las altas. */
export const isRecognition = (s: Step) => s.kind === "choice" || s.kind === "listen";
export const isGraded = (s: Step) => !READ_ONLY.has(s.kind);
/** Pasos que solo se leen: se avanzan con «Entendido». */
export const isReadOnly = (s: Step) => READ_ONLY.has(s.kind);

function distractors(target: Vocab, pool: Vocab[], field: "de" | "es", n = 3) {
  const others = shuffle(pool.filter((v) => v[field] !== target[field])).map((v) => v[field]);
  const unique = [...new Set(others)].slice(0, n);
  return shuffle([target[field], ...unique]);
}

const choice = (v: Vocab, pool: Vocab[]): Step => {
  const direction = Math.random() < 0.5 ? "de-es" : "es-de";
  return { kind: "choice", vocab: v, direction, options: distractors(v, pool, direction === "de-es" ? "es" : "de") };
};

const listen = (v: Vocab, pool: Vocab[]): Step => ({ kind: "listen", vocab: v, options: distractors(v, pool, "de") });

type Cloze = Extract<HandExercise, { kind: "cloze" }>;

/**
 * Arma un «completar la frase» a partir de un ejercicio de armar frases: se tapa la palabra de la
 * respuesta que más se parece a uno de los distractores (el error típico: den/dem, ist/wird…).
 */
export function autoCloze(b: { es: string; answer: string; extra: string[] }): Cloze | null {
  const words = b.answer.split(/\s+/).filter(Boolean);
  const toks = tiles(b.answer);
  if (words.length !== toks.length) return null;
  let best: { i: number; d: number; extras: string[] } | null = null;
  toks.forEach((t, i) => {
    if (t.length < 2) return;
    const sims = b.extra
      .map((e) => ({ e, d: levenshtein(t.toLowerCase(), e.toLowerCase()) }))
      .filter((x) => x.d > 0 && x.d <= Math.max(2, Math.ceil(t.length / 2)));
    if (!sims.length) return;
    const d = Math.min(...sims.map((s) => s.d));
    if (!best || d < best.d) best = { i, d, extras: sims.sort((a, b) => a.d - b.d).map((s) => s.e) };
  });
  if (!best) return null;
  const { i, extras } = best as { i: number; d: number; extras: string[] };
  const answer = toks[i];
  const options = [...new Set([answer, ...extras, ...b.extra])].slice(0, 4);
  if (options.length < 2) return null;
  const punct = words[i].match(/[.,!?]+$/)?.[0] ?? "";
  const sentence = words.map((w, j) => (j === i ? "___" + punct : w)).join(" ");
  return { kind: "cloze", sentence, es: b.es, options: shuffle(options), answer, category: "gramática" };
}

/** Vocabulario de la lección que aparece en el diálogo: «palabras clave» para ayudar a entender. */
function dialogueHints(lesson: Lesson, d: Dialogue) {
  const words = new Set(d.lines.flatMap((l) => tokenize(l.de)));
  return lesson.vocab
    .filter((v) => {
      const t = tokenize(v.de);
      return t.length <= 4 && t.some((w) => w.length > 3 && words.has(w));
    })
    .slice(0, 6)
    .map((v) => ({ de: v.de, es: v.es }));
}

const writeWord = (v: Vocab): Step => ({ kind: "write", es: v.es, references: [v.de], vocab: v });
const speakWord = (v: Vocab): Step => ({ kind: "speak", de: v.de, es: v.es, vocab: v });
const dictateWord = (v: Vocab): Step => ({ kind: "dictation", de: v.de, es: v.es, vocab: v });

/**
 * Ejercicio de repaso según lo que sabés de la palabra: en las primeras cajas se reconoce (elegir, escuchar);
 * desde RECOGNIZE_MAX se produce (escribirla o decirla a partir del español).
 */
function reviewStep(v: Vocab, item: SrsItem | undefined, pool: Vocab[], canSpeak = true): Step {
  if (!mustProduce(item)) return Math.random() < 0.5 ? choice(v, pool) : listen(v, pool);
  return canSpeak && Math.random() < 0.35 ? { kind: "speak", de: v.de, es: v.es, vocab: v, recall: true } : writeWord(v);
}

/**
 * Lección, de la más a la menos guiada:
 *  1. Explicación previa (qué vas a aprender) y reglas de gramática.
 *  2. Palabras nuevas, con ejemplo, intercaladas con reconocimiento.
 *  3. Práctica: ejercicios de la lección y cada palabra otra vez, de varias formas (escuchar, escribir, decir).
 *  4. Escucha o lectura.
 *  5. Mini examen sin ayudas, con lo visto.
 * Incluye hasta 2 palabras vencidas de lecciones anteriores.
 */
export function buildLessonSession(lesson: Lesson, unitVocab: Vocab[], dueVocab: Vocab[] = [], srs: Record<string, SrsItem> = {}): Step[] {
  const pool = unitVocab.length >= 4 ? unitVocab : ALL_VOCAB;
  const out: Step[] = [];
  const rules: Step[] = (lesson.grammar ?? []).map((rule, i, all) => ({ kind: "rule", rule, n: i + 1, total: all.length }));

  out.push({
    kind: "explain", title: lesson.title, goal: lesson.goal, paras: lesson.intro ?? [],
    words: lesson.vocab.map((v) => ({ de: v.de, es: v.es })), rules: (lesson.grammar ?? []).map((g) => g.title),
  });
  out.push(...rules);

  const intros: Step[] = [];
  lesson.vocab.forEach((v, i) => {
    intros.push({ kind: "intro", vocab: v });
    if (i % 2 === 1) intros.push(choice(lesson.vocab[i - 1], pool), choice(v, pool));
  });
  if (lesson.vocab.length % 2 === 1) intros.push(choice(lesson.vocab[lesson.vocab.length - 1], pool));
  out.push(...intros);

  // Hasta 2 «completar la frase» automáticos, sacados de los ejercicios de armar frases.
  const clozes = shuffle(lesson.exercises.filter((e) => e.kind === "build"))
    .map((e) => (e.kind === "build" ? autoCloze(e) : null))
    .filter((c): c is Cloze => c !== null)
    .slice(0, 2);

  // Parte de los ejercicios de elegir se reserva para el mini examen, así no se repiten.
  const choosable = shuffle(lesson.exercises.filter((e) => e.kind === "quiz" || e.kind === "cloze"));
  const reserved = choosable.slice(0, choosable.length >= 6 ? 3 : 0);
  const reservedSet = new Set<HandExercise>(reserved);
  const hand = lesson.exercises.filter((e) => !reservedSet.has(e));

  const vocab = shuffle(lesson.vocab);
  const practice = shuffle([
    ...clozes,
    ...hand.map((e): Step => (e.kind === "quiz" ? { ...e, options: shuffle(e.options) } : e)),
    ...vocab.slice(0, 5).map((v) => listen(v, pool)),
    ...vocab.slice(0, 5).map(writeWord),
    ...vocab.slice(2, 6).map(dictateWord),
    ...vocab.slice(0, 3).map(speakWord),
    ...dueVocab.slice(0, 2).map((v): Step => ({ ...reviewStep(v, srs[v.de], ALL_VOCAB), fromReview: true })),
  ]);
  if (practice.length) {
    out.push({ kind: "section", emoji: "🏋️", title: "A practicar", text: "Ahora usás lo que viste: escuchar, escribir y decir las palabras y las frases." });
    out.push(...practice);
  }

  const d = lesson.dialogue;
  if (d) {
    out.push(...d.questions.map((q, i): Step => ({
      kind: "listenq", dialogue: d, n: i + 1, total: d.questions.length, hints: dialogueHints(lesson, d),
      question: q.type === "choice" ? { ...q, options: shuffle(q.options) } : q,
    })));
  }
  const r = lesson.reading;
  if (r) {
    out.push(...r.questions.map((q, i): Step => ({
      kind: "readq", reading: r, n: i + 1, total: r.questions.length,
      question: q.type === "choice" ? { ...q, options: shuffle(q.options) } : q,
    })));
  }

  // Mini examen: sin tarjetas ni ayudas; palabras en las dos direcciones, escucha y escritura, más lo reservado.
  const exam: Step[] = [];
  const ev = shuffle(lesson.vocab).slice(0, 4);
  if (ev[0]) exam.push({ kind: "choice", vocab: ev[0], direction: "es-de", options: distractors(ev[0], pool, "de") });
  if (ev[1]) exam.push({ kind: "choice", vocab: ev[1], direction: "de-es", options: distractors(ev[1], pool, "es") });
  if (ev[2]) exam.push(listen(ev[2], pool));
  if (ev[3]) exam.push(writeWord(ev[3]));
  for (const e of reserved) exam.push(e.kind === "quiz" ? { ...e, options: shuffle(e.options) } : e);
  if (exam.length >= 3) {
    out.push({ kind: "section", emoji: "📝", title: "Mini examen", text: "Última parte: sin ayudas. Es para ver qué te quedó de esta lección." });
    out.push(...shuffle(exam).map((s): Step => ({ ...s, exam: true })));
  }
  return out;
}

/** Repaso: un ejercicio por palabra vencida, de reconocer o de producir según su caja. Hasta 4 de hablar. */
export function buildReviewSession(dueDe: string[], srs: Record<string, SrsItem> = {}, limit = 20, own: Vocab[] = []): Step[] {
  const mine = new Map(own.map((v) => [v.de, v]));
  const phrases = own.length ? [...own, ...ALL_VOCAB.filter((v) => !isNoun(v.de) && v.de.split(" ").length >= 3)] : [];
  const items = dueDe
    .slice(0, limit)
    .map((de): (Vocab & { unitId?: string }) | undefined => mine.get(de) ?? ALL_VOCAB.find((v) => v.de === de) ?? CORE_VOCAB.find((v) => v.de === de))
    .filter((v) => v !== undefined);
  let speaks = 0;
  return items.map((v): Step => {
    // Las palabras del entrenador se repasan entre ellas: mezclarlas con frases del currículo daría opciones raras.
    const pool = v.unitId === "core" ? CORE_VOCAB : v.unitId || tokenize(v.de).length < 3 ? ALL_VOCAB : phrases;
    const s = reviewStep(v, srs[v.de], pool, speaks < 4);
    if (s.kind === "speak") speaks++;
    return s;
  });
}

const MIXED_KINDS = new Set<HandExercise["kind"]>(["build", "cloze", "quiz", "write", "dictation", "speak", "pair"]);

/**
 * Repaso mezclado: junta ejercicios de varias unidades ya hechas, sin IA. Va tomando uno por unidad,
 * en ronda, para que ninguna domine; suma «completar la frase» automáticos y palabras sueltas, y
 * limita los ejercicios de hablar a 2.
 */
export function buildMixedSession(done: { unitId: string; lesson: Lesson }[], n = 15): Step[] {
  const byUnit = new Map<string, Step[]>();
  for (const { unitId, lesson } of done) {
    const steps: Step[] = [];
    for (const e of lesson.exercises) {
      if (!MIXED_KINDS.has(e.kind)) continue;
      steps.push(e.kind === "quiz" || e.kind === "cloze" ? { ...e, options: shuffle(e.options) } : e);
      const c = e.kind === "build" ? autoCloze(e) : null;
      if (c) steps.push(c);
    }
    const words = lesson.vocab.filter((v) => tokenize(v.de).length <= 4);
    for (const v of shuffle(words).slice(0, 2)) steps.push(Math.random() < 0.5 ? choice(v, ALL_VOCAB) : listen(v, ALL_VOCAB));
    if (steps.length) byUnit.set(unitId, [...(byUnit.get(unitId) ?? []), ...steps]);
  }
  const queues = shuffle([...byUnit.values()]).map((s) => shuffle(s));
  const out: Step[] = [];
  let speaks = 0;
  while (out.length < n && queues.some((q) => q.length)) {
    for (const q of queues) {
      const s = q.pop();
      if (!s || out.length >= n) continue;
      if (s.kind === "speak" && ++speaks > 2) continue;
      out.push(s);
    }
  }
  return shuffle(out);
}

/**
 * Sesión del entrenador de vocabulario: cada palabra con su ejemplo, reconocimiento a medida que se ven de a dos,
 * y al final escuchar y escribir cada una. Sin IA.
 */
export function buildCoreSession(words: Vocab[]): Step[] {
  const pool = CORE_VOCAB;
  const out: Step[] = [{ kind: "section", emoji: "📚", title: "Palabras nuevas", text: `${words.length} palabras de uso frecuente. Primero las ves con un ejemplo y después las practicás.` }];
  words.forEach((v, i) => {
    out.push({ kind: "intro", vocab: v });
    if (i % 2 === 1) out.push(choice(words[i - 1], pool), choice(v, pool));
  });
  if (words.length % 2 === 1) out.push(choice(words[words.length - 1], pool));
  out.push({ kind: "section", emoji: "🏋️", title: "A practicar", text: "Ahora las escuchás y las escribís de memoria." });
  out.push(...shuffle([...words.map((v) => listen(v, pool)), ...words.map(writeWord)]));
  return out;
}
