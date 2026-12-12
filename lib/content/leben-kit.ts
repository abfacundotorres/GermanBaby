// Atajos para armar las unidades de «Leben in Deutschland», vocabulario y alemán coloquial.
import type { Lesson, Unit, Vocab, HandExercise, ListenQuestion, GrammarRule } from "../curriculum.ts";
import type { Level } from "../level.ts";

type Line = ["f" | "m", string, string, string];
export const v = (de: string, es: string, emoji: string, exDe: string, exEs: string, note?: string): Vocab => ({ de, es, emoji, example: { de: exDe, es: exEs }, ...(note ? { note } : {}) });
export const cz = (sentence: string, es: string, options: string[], answer: string, explanation: string): HandExercise => ({ kind: "cloze", sentence, es, options, answer, explanation, category: "vocabulario" });
export const ch = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
export const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });

/** Lección principal: vocabulario con ejemplo, ejercicios y un diálogo corto. */
export const lesson = (id: string, title: string, goal: string, icon: string, vocab: Vocab[], exercises: HandExercise[], dTitle: string, setting: string, lines: Line[], questions: ListenQuestion[], intro?: string[], grammar?: GrammarRule[]): Lesson => ({
  id, title, goal, icon, vocab, exercises, ...(intro ? { intro, summary: [goal] } : {}), ...(grammar ? { grammar } : {}),
  dialogue: { title: dTitle, setting, lines: lines.map(([who, name, de, es]) => ({ who, name, de, es })), questions },
});

export const unit = (id: string, title: string, emoji: string, level: Level, description: string, lessons: Lesson[], scenario: string, opener: string, openerEs: string): Unit => ({
  id, title, emoji, level, description, lessons, chat: { title, scenario, opener, openerEs },
});

/** Completar con categoría «artículo/género» o «significado». */
export const cg = (sentence: string, es: string, options: string[], answer: string, explanation: string): HandExercise => ({ kind: "cloze", sentence, es, options, answer, explanation, category: "artículo/género" });
export const cs = (sentence: string, es: string, options: string[], answer: string, explanation: string): HandExercise => ({ kind: "cloze", sentence, es, options, answer, explanation, category: "significado" });
