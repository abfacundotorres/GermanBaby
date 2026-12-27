// Currículo A1 y A2. Cada lección declara vocabulario (se presenta con tarjetas y
// genera ejercicios automáticos de opción múltiple y escucha) y ejercicios
// escritos a mano (armar frases, hablar, traducir, dictado).

import { CORE_VOCAB } from "./content/core-vocab.ts";
import type { MistakeCategory } from "./mistakes.ts";
import type { Level } from "./level.ts";
import { TOPIC_GATE, TRUNK_IDS } from "./trunk.ts";
import { UNITS_A1_PART2 } from "./content/a1-part2.ts";
import { A1_DIALOGUES } from "./content/a1-dialogues.ts";
import { READINGS } from "./content/readings.ts";
import { EXAMPLES } from "./content/examples.ts";
import { INTROS } from "./content/intros.ts";
import { FREE_PROMPTS } from "./content/free-prompts.ts";
import { UNITS_AUSSPRACHE } from "./content/aussprache.ts";
import { UNITS_AUSSPRACHE_2, UNITS_AUSSPRACHE_3 } from "./content/aussprache2.ts";
import { PRACTICE_A2 } from "./content/practice-a2.ts";
import { PRACTICE_B1 } from "./content/practice-b1.ts";
import { PRACTICE_B2 } from "./content/practice-b2.ts";
import { UNITS_A1_PART3 } from "./content/a1-part3.ts";
import { UNITS_A1_PART4 } from "./content/a1-part4.ts";
import { UNITS_A1_PART5 } from "./content/a1-part5.ts";
import { UNITS_A1_PART6 } from "./content/a1-part6.ts";
import { UNITS_A1_PART7 } from "./content/a1-part7.ts";
import { UNITS_A1_PART8 } from "./content/a1-part8.ts";
import { UNITS_A1_PART9 } from "./content/a1-part9.ts";
import { UNITS_A2_PART1 } from "./content/a2-part1.ts";
import { UNITS_A2_PART2 } from "./content/a2-part2.ts";
import { UNITS_A2_PART3 } from "./content/a2-part3.ts";
import { UNITS_A2_PART4 } from "./content/a2-part4.ts";
import { UNITS_A2_PART5 } from "./content/a2-part5.ts";
import { UNITS_A2_PART6 } from "./content/a2-part6.ts";
import { UNITS_A2_PART7 } from "./content/a2-part7.ts";
import { UNITS_A2_PART8 } from "./content/a2-part8.ts";
import { READINGS_A2X, PRACTICE_A2X, THEMATIC_A2X, LONG_LISTENINGS_A2X } from "./content/a2x-extras.ts";
import { READINGS_A2Y, PRACTICE_A2Y, THEMATIC_A2Y, LONG_LISTENINGS_A2Y } from "./content/a2y-extras.ts";
import { READINGS_A2Z, PRACTICE_A2Z, THEMATIC_A2Z, LONG_LISTENINGS_A2Z } from "./content/a2z-extras.ts";
import { UNITS_B1_PART1 } from "./content/b1-part1.ts";
import { UNITS_B1_PART2 } from "./content/b1-part2.ts";
import { UNITS_B1_PART3 } from "./content/b1-part3.ts";
import { UNITS_B1_PART4 } from "./content/b1-part4.ts";
import { UNITS_B1_PART5 } from "./content/b1-part5.ts";
import { UNITS_B1_PART6 } from "./content/b1-part6.ts";
import { UNITS_B1_PART7 } from "./content/b1-part7.ts";
import { UNITS_B1_PART8 } from "./content/b1-part8.ts";
import { UNITS_B1_PART9 } from "./content/b1-part9.ts";
import { READINGS_B1X, PRACTICE_B1X, THEMATIC_B1X, LONG_LISTENINGS_B1X } from "./content/b1x-extras.ts";
import { READINGS_B1Y, PRACTICE_B1Y, THEMATIC_B1Y, LONG_LISTENINGS_B1Y } from "./content/b1y-extras.ts";
import { READINGS_B1Z, PRACTICE_B1Z, THEMATIC_B1Z, LONG_LISTENINGS_B1Z } from "./content/b1z-extras.ts";
import { READINGS_B1W, PRACTICE_B1W, THEMATIC_B1W, LONG_LISTENINGS_B1W } from "./content/b1w-extras.ts";
import { UNITS_B2_PART1 } from "./content/b2-part1.ts";
import { UNITS_B2_PART2 } from "./content/b2-part2.ts";
import { UNITS_B2_PART3 } from "./content/b2-part3.ts";
import { UNITS_B2_PART4 } from "./content/b2-part4.ts";
import { UNITS_B2_PART5 } from "./content/b2-part5.ts";
import { UNITS_B2_PART6 } from "./content/b2-part6.ts";
import { UNITS_B2_PART7 } from "./content/b2-part7.ts";
import { UNITS_B2_PART8 } from "./content/b2-part8.ts";
import { UNITS_B2_PART9 } from "./content/b2-part9.ts";
import { UNITS_B2_PART10 } from "./content/b2-part10.ts";
import { UNITS_B2_PART11 } from "./content/b2-part11.ts";
import { UNITS_B2_PART12 } from "./content/b2-part12.ts";
import { UNITS_B2_PART13 } from "./content/b2-part13.ts";
import { UNITS_B2_PART14 } from "./content/b2-part14.ts";
import { UNITS_B2_PART15 } from "./content/b2-part15.ts";
import { UNITS_C1_PART1 } from "./content/c1-part1.ts";
import { UNITS_C1_PART2 } from "./content/c1-part2.ts";
import { UNITS_C1_PART3 } from "./content/c1-part3.ts";
import { UNITS_C1_PART4 } from "./content/c1-part4.ts";
import { UNITS_C1_PART5 } from "./content/c1-part5.ts";
import { UNITS_C1_PART6 } from "./content/c1-part6.ts";
import { READINGS_C1 } from "./content/readings-c1.ts";
import { PRACTICE_C1 } from "./content/practice-c1.ts";
import { PRACTICE_A1 } from "./content/practice-a1.ts";
import { PRACTICE2_A1 } from "./content/practice2-a1.ts";
import { PRACTICE3_A1 } from "./content/a1-boost.ts";
import { PRACTICE2_A2 } from "./content/a2-boost.ts";
import { PRACTICE2_A2B } from "./content/a2-boost2.ts";
import { PRACTICE2_B } from "./content/b-boost.ts";
import { PRACTICE2_C } from "./content/c-boost.ts";
import { UNITS_LEBEN_A1, UNITS_LEBEN_A2, UNITS_LEBEN_B1, UNITS_LEBEN_B2, UNITS_LEBEN_C1, READINGS_LEBEN, PRACTICE_LEBEN, LONG_LEBEN, THEMATIC_LEBEN } from "./content/leben.ts";
import { PRACTICE_A1_EXTRA } from "./content/a1-boost2.ts";
import { LONG_LISTENINGS } from "./content/long-listening.ts";
import { LONG_LISTENINGS_A2 } from "./content/long-listening-a2.ts";
import { LONG_LISTENINGS_A1 } from "./content/long-listening-a1.ts";
import { LONG_LISTENINGS_A1X } from "./content/a1x-listening.ts";
import { READINGS_A1X } from "./content/a1x-readings.ts";
import { PRACTICE_A1X } from "./content/a1x-practice.ts";
import { THEMATIC, THEMATIC_B1 } from "./content/thematic.ts";
import { READINGS_B2X, PRACTICE_B2X, LONG_B2X, THEMATIC_B2X } from "./content/b2-extras.ts";
import { READINGS_B2W, PRACTICE_B2W, LONG_B2W, THEMATIC_B2W } from "./content/b2w-extras.ts";
import { READINGS_B2T, PRACTICE_B2T, LONG_B2T, THEMATIC_B2T } from "./content/b2t-extras.ts";
import { READINGS_B2S, PRACTICE_B2S, LONG_B2S, THEMATIC_B2S } from "./content/b2s-extras.ts";
import { READINGS_B2R, PRACTICE_B2R, LONG_B2R, THEMATIC_B2R } from "./content/b2r-extras.ts";
import { READINGS_B2Q, PRACTICE_B2Q, LONG_B2Q, THEMATIC_B2Q } from "./content/b2q-extras.ts";
import { READINGS_B2P, PRACTICE_B2P, LONG_B2P, THEMATIC_B2P } from "./content/b2p-extras.ts";
import { READINGS_B2O, PRACTICE_B2O, LONG_B2O, THEMATIC_B2O } from "./content/b2o-extras.ts";
import { READINGS_B2N, PRACTICE_B2N, LONG_B2N, THEMATIC_B2N } from "./content/b2n-extras.ts";
import { READINGS_B2V, PRACTICE_B2V, LONG_B2V, THEMATIC_B2V } from "./content/b2v-extras.ts";
import { READINGS_B2U, PRACTICE_B2U, LONG_B2U, THEMATIC_B2U } from "./content/b2u-extras.ts";
import { THEMATIC_A2 } from "./content/thematic-a2.ts";
import { THEMATIC_A1 } from "./content/thematic-a1.ts";

export type Vocab = {
  de: string;
  es: string;
  emoji?: string;
  note?: string; // explicación gramatical o cultural breve
  /** Frase de ejemplo con la palabra en uso (se ve en la tarjeta y en el resumen). */
  example?: { de: string; es: string };
};

export type HandExercise =
  | { kind: "build"; es: string; answer: string; extra: string[]; alts?: string[] } // alts: otros órdenes válidos
  | { kind: "speak"; de: string; es: string }
  | { kind: "write"; es: string; references: string[]; hint?: string }
  | { kind: "dictation"; de: string; es: string }
  | { kind: "quiz"; question: string; options: string[]; answer: string; explanation: string; category: MistakeCategory }
  /** Completar la frase: `sentence` lleva «___» donde falta la palabra. `es` es la traducción de la frase entera. */
  | { kind: "cloze"; sentence: string; es: string; options: string[]; answer: string; explanation?: string; category?: MistakeCategory }
  /** Escuchar y elegir entre dos palabras parecidas (pares mínimos de pronunciación). `de` = lo que se oye; `es` = su significado. */
  | { kind: "pair"; de: string; es: string; options: string[] }
  /** Producción libre: el alumno escribe varias frases propias sobre un tema y Claude las corrige. `focus` = estructuras que debería usar. */
  | { kind: "free"; prompt: string; focus: string[]; minSentences: number; hint?: string };

/** Texto para leer, con preguntas. Las palabras nuevas van en el vocabulario de la lección. */
export type Reading = { title: string; text: string[]; translation: string[]; questions: ListenQuestion[] };

/** Regla de gramática: tarjeta explicativa en español, con tabla y ejemplos opcionales. */
export type GrammarRule = {
  title: string;
  body: string[]; // párrafos
  table?: { head: string[]; rows: string[][] };
  examples?: { de: string; es: string }[];
};

export type Speaker = "f" | "m" | "f2" | "m2"; // f/m = voces principales; f2/m2 = tercera voz (conversaciones de tres)
export type DialogueLine = { who: Speaker; name: string; de: string; es: string };
/** Pregunta de comprensión. `why` explica dónde estaba la respuesta. */
export type ListenQuestion =
  | { type: "choice"; q: string; options: string[]; answer: string; why?: string }
  | { type: "tf"; q: string; answer: boolean; why?: string } // q = afirmación en español
  | { type: "fill"; q: string; answers: string[]; hint?: string; why?: string }; // dato oído: número, hora, precio
/** Escucha larga: diálogo con dos voces y preguntas. El texto se muestra recién al responder. */
export type Dialogue = { title: string; setting: string; lines: DialogueLine[]; questions: ListenQuestion[] };

export type Lesson = {
  id: string;
  title: string;
  goal: string;
  vocab: Vocab[];
  exercises: HandExercise[];
  icon?: string; // emoji del nodo en el camino (por defecto, el de la primera palabra)
  grammar?: GrammarRule[]; // tarjetas de regla, antes de los ejercicios
  dialogue?: Dialogue; // escucha larga, al final de la lección
  /** Lección de lectura opcional: no bloquea el avance. Se abre al terminar la lección anterior de la unidad. */
  bonus?: boolean;
  reading?: Reading; // texto con preguntas, después de la escucha
  /** Explicación previa: qué se va a aprender y en qué se diferencia del español (párrafos). */
  intro?: string[];
  /** Puntos extra para el resumen final, además de la meta, las palabras y las reglas. */
  summary?: string[];
};

export type Unit = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  level?: Level; // por defecto A1
  lessons: Lesson[];
  chat: {
    title: string;
    scenario: string; // para el system prompt (en español, describe el rol)
    opener: string; // primera frase del personaje, en alemán
    openerEs: string;
  };
};

const UNITS_A1_PART1: Unit[] = [
  {
    id: "hallo",
    title: "¡Hallo!",
    emoji: "👋",
    description: "Saludar, despedirte y presentarte.",
    lessons: [
      {
        id: "gruesse",
        title: "Saludos",
        goal: "Saludar y despedirte en situaciones formales e informales.",
        vocab: [
          { de: "Hallo", es: "Hola", emoji: "👋" },
          { de: "Guten Morgen", es: "Buenos días", emoji: "🌅", note: "Se usa hasta media mañana." },
          { de: "Guten Tag", es: "Buen día / Buenas tardes", emoji: "☀️", note: "Saludo formal durante el día." },
          { de: "Guten Abend", es: "Buenas noches (al llegar)", emoji: "🌙" },
          { de: "Tschüss", es: "Chau", emoji: "🙋", note: "Informal. La «ü» se dice con labios de «u» y lengua de «i»." },
          { de: "Auf Wiedersehen", es: "Adiós / Hasta luego (formal)", emoji: "🤝", note: "La «W» alemana suena como una «v» con los dientes sobre el labio." },
        ],
        exercises: [
          { kind: "speak", de: "Guten Morgen", es: "Buenos días" },
          { kind: "build", es: "Buenas tardes y adiós", answer: "Guten Tag und auf Wiedersehen", extra: ["Morgen", "Tschüss"] },
          { kind: "dictation", de: "Tschüss", es: "Chau" },
          { kind: "speak", de: "Auf Wiedersehen", es: "Adiós (formal)" },
          { kind: "write", es: "Hola, buenas noches", references: ["Hallo, guten Abend"] },
        ],
      },
      {
        id: "vorstellen",
        title: "Presentarte",
        goal: "Decir tu nombre, de dónde sos y preguntar lo mismo.",
        vocab: [
          { de: "Ich heiße Ana", es: "Me llamo Ana", emoji: "🙂", note: "«heiße» viene de «heißen» (llamarse). La «ß» es una «s» fuerte." },
          { de: "Wie heißt du?", es: "¿Cómo te llamás?", emoji: "❓", note: "«du» es el vos/tú informal." },
          { de: "Wie heißen Sie?", es: "¿Cómo se llama (usted)?", emoji: "🎩", note: "«Sie» con mayúscula es el usted. El verbo va igual que con «ellos»." },
          { de: "Ich komme aus Argentinien", es: "Soy de Argentina", emoji: "🇦🇷", note: "Literal: «vengo de Argentina»." },
          { de: "Woher kommst du?", es: "¿De dónde sos?", emoji: "🗺️" },
          { de: "Freut mich!", es: "¡Mucho gusto!", emoji: "😊" },
        ],
        exercises: [
          { kind: "build", es: "¿Cómo te llamás?", answer: "Wie heißt du", extra: ["Sie", "heiße", "Woher"] },
          { kind: "speak", de: "Ich heiße Ana", es: "Me llamo Ana" },
          { kind: "write", es: "Soy de Argentina", references: ["Ich komme aus Argentinien"] },
          { kind: "build", es: "¿De dónde sos?", answer: "Woher kommst du", extra: ["komme", "Wie", "Sie"] },
          { kind: "speak", de: "Woher kommst du?", es: "¿De dónde sos?" },
          { kind: "dictation", de: "Freut mich", es: "¡Mucho gusto!" },
          { kind: "write", es: "¿Cómo se llama usted?", references: ["Wie heißen Sie?"], hint: "Formal: usá «Sie»." },
        ],
      },
      {
        id: "wie-gehts",
        title: "¿Cómo andás?",
        goal: "Preguntar cómo está alguien y responder.",
        vocab: [
          { de: "Wie geht's?", es: "¿Cómo andás?", emoji: "🤔", note: "Forma corta de «Wie geht es dir?»." },
          { de: "Gut, danke", es: "Bien, gracias", emoji: "👍" },
          { de: "Sehr gut", es: "Muy bien", emoji: "🤩" },
          { de: "Nicht so gut", es: "No tan bien", emoji: "😕" },
          { de: "Und dir?", es: "¿Y vos?", emoji: "👉", note: "«dir» es el dativo de «du»: «¿y a vos (cómo te va)?»." },
          { de: "Danke", es: "Gracias", emoji: "🙏" },
          { de: "Bitte", es: "Por favor / De nada", emoji: "💐" },
        ],
        exercises: [
          { kind: "speak", de: "Wie geht's?", es: "¿Cómo andás?" },
          { kind: "build", es: "Bien, gracias. ¿Y vos?", answer: "Gut danke und dir", extra: ["Sie", "nicht", "sehr"] },
          { kind: "write", es: "Muy bien, gracias", references: ["Sehr gut, danke"] },
          { kind: "dictation", de: "Nicht so gut", es: "No tan bien" },
          { kind: "speak", de: "Gut, danke. Und dir?", es: "Bien, gracias. ¿Y vos?" },
        ],
      },
    ],
    chat: {
      title: "Conocer a alguien en un bar de Berlín",
      scenario:
        "Sos Lena, una estudiante alemana simpática de 24 años que conoce al usuario en un bar de Berlín. Lo saludás, le preguntás cómo se llama, de dónde es y cómo está.",
      opener: "Hallo! Ich heiße Lena. Wie heißt du?",
      openerEs: "¡Hola! Me llamo Lena. ¿Cómo te llamás?",
    },
  },
  {
    id: "zahlen",
    title: "Números",
    emoji: "🔢",
    description: "Contar del 1 al 10 y decir tu edad.",
    lessons: [
      {
        id: "eins-fuenf",
        title: "Del 1 al 5",
        goal: "Contar del uno al cinco.",
        vocab: [
          { de: "null", es: "cero", emoji: "0️⃣" },
          { de: "eins", es: "uno", emoji: "1️⃣", note: "«ei» se pronuncia «ai»." },
          { de: "zwei", es: "dos", emoji: "2️⃣", note: "La «z» alemana suena «ts»: «tsvai»." },
          { de: "drei", es: "tres", emoji: "3️⃣" },
          { de: "vier", es: "cuatro", emoji: "4️⃣", note: "La «v» alemana suena como «f»: «fiar»." },
          { de: "fünf", es: "cinco", emoji: "5️⃣" },
        ],
        exercises: [
          { kind: "speak", de: "zwei", es: "dos" },
          { kind: "dictation", de: "vier", es: "cuatro" },
          { kind: "speak", de: "eins, zwei, drei", es: "uno, dos, tres" },
          { kind: "write", es: "cinco", references: ["fünf"] },
        ],
      },
      {
        id: "sechs-zehn",
        title: "Del 6 al 10",
        goal: "Contar del seis al diez.",
        vocab: [
          { de: "sechs", es: "seis", emoji: "6️⃣", note: "«chs» suena «ks»: «seks»." },
          { de: "sieben", es: "siete", emoji: "7️⃣", note: "La «s» antes de vocal suena como una «z» zumbada." },
          { de: "acht", es: "ocho", emoji: "8️⃣", note: "La «ch» después de «a» es una «j» suave, raspando la garganta." },
          { de: "neun", es: "nueve", emoji: "9️⃣", note: "«eu» se pronuncia «oi»." },
          { de: "zehn", es: "diez", emoji: "🔟" },
        ],
        exercises: [
          { kind: "speak", de: "acht", es: "ocho" },
          { kind: "dictation", de: "neun", es: "nueve" },
          { kind: "speak", de: "sechs, sieben, acht", es: "seis, siete, ocho" },
          { kind: "write", es: "diez", references: ["zehn"] },
        ],
      },
      {
        id: "alter",
        title: "Tu edad",
        goal: "Preguntar y decir la edad.",
        vocab: [
          { de: "Wie alt bist du?", es: "¿Cuántos años tenés?", emoji: "🎂", note: "La edad se dice con «ser» y no con «tener»: literalmente «¿qué tan viejo sos?»." },
          { de: "Ich bin zehn Jahre alt", es: "Tengo diez años", emoji: "🧒", note: "Ich bin = yo soy. Jahre = años." },
          { de: "das Jahr", es: "el año", emoji: "📅", note: "Sustantivo neutro: das. Plural: die Jahre." },
          { de: "alt", es: "viejo / de edad", emoji: "👴" },
          { de: "jung", es: "joven", emoji: "👶", note: "La «j» suena como «i» (ye): «iung»." },
        ],
        exercises: [
          { kind: "build", es: "¿Cuántos años tenés?", answer: "Wie alt bist du", extra: ["bin", "Jahre", "Sie"] },
          { kind: "speak", de: "Wie alt bist du?", es: "¿Cuántos años tenés?" },
          { kind: "build", es: "Tengo ocho años", answer: "Ich bin acht Jahre alt", extra: ["habe", "bist", "Jahr"] },
          { kind: "write", es: "Tengo nueve años", references: ["Ich bin neun Jahre alt", "Ich bin neun"], hint: "En alemán se usa «ser», no «tener»." },
          { kind: "speak", de: "Ich bin zehn Jahre alt", es: "Tengo diez años" },
        ],
      },
    ],
    chat: {
      title: "Un nene curioso en el parque",
      scenario:
        "Sos Max, un nene alemán de 8 años muy curioso en un parque de Múnich. Le hacés al usuario preguntas simples: cómo se llama, cuántos años tiene, y le proponés contar juntos hasta diez.",
      opener: "Hallo! Ich bin Max. Ich bin acht Jahre alt. Wie alt bist du?",
      openerEs: "¡Hola! Soy Max. Tengo ocho años. ¿Cuántos años tenés?",
    },
  },
  {
    id: "cafe",
    title: "En el café",
    emoji: "☕",
    description: "Pedir algo para tomar y comer, y pagar.",
    lessons: [
      {
        id: "getraenke",
        title: "Bebidas y comida",
        goal: "Nombrar bebidas y comidas con su artículo.",
        vocab: [
          { de: "der Kaffee", es: "el café", emoji: "☕", note: "Masculino: der. En alemán cada sustantivo tiene género y siempre va con mayúscula." },
          { de: "der Tee", es: "el té", emoji: "🍵" },
          { de: "das Wasser", es: "el agua", emoji: "💧", note: "Neutro: das. Ojo: en español es femenino." },
          { de: "die Milch", es: "la leche", emoji: "🥛", note: "Femenino: die. La «ch» después de «i» es suave, como un gato que bufa." },
          { de: "das Brötchen", es: "el pancito", emoji: "🥖", note: "Todo sustantivo terminado en -chen es neutro (das)." },
          { de: "der Kuchen", es: "la torta", emoji: "🍰" },
        ],
        exercises: [
          { kind: "speak", de: "das Brötchen", es: "el pancito" },
          { kind: "write", es: "el agua", references: ["das Wasser"], hint: "No te olvides del artículo." },
          { kind: "dictation", de: "die Milch", es: "la leche" },
          { kind: "speak", de: "der Kaffee und der Kuchen", es: "el café y la torta" },
        ],
      },
      {
        id: "bestellen",
        title: "Pedir",
        goal: "Pedir algo con «Ich möchte…».",
        vocab: [
          { de: "Ich möchte einen Kaffee", es: "Quisiera un café", emoji: "🙋", note: "Con masculinos, «ein» pasa a «einen» cuando es el objeto (acusativo)." },
          { de: "Ich möchte ein Wasser", es: "Quisiera un agua", emoji: "💧", note: "Neutro: «ein» no cambia." },
          { de: "Ich möchte eine Limonade", es: "Quisiera una limonada", emoji: "🍋", note: "Femenino: «eine» no cambia." },
          { de: "Was möchten Sie?", es: "¿Qué desea?", emoji: "🧑‍🍳" },
          { de: "Sonst noch etwas?", es: "¿Algo más?", emoji: "➕" },
          { de: "Nein, danke", es: "No, gracias", emoji: "🙅" },
        ],
        exercises: [
          { kind: "build", es: "Quisiera un café, por favor", answer: "Ich möchte einen Kaffee bitte", extra: ["ein", "eine", "Tee"] },
          { kind: "speak", de: "Ich möchte einen Tee, bitte", es: "Quisiera un té, por favor" },
          { kind: "write", es: "Quisiera un pancito", references: ["Ich möchte ein Brötchen"], hint: "Brötchen es neutro." },
          { kind: "write", es: "Quisiera una torta", references: ["Ich möchte einen Kuchen", "Ich möchte ein Stück Kuchen", "Ich hätte gern einen Kuchen"], hint: "Kuchen es masculino. En alemán «una torta» es «einen Kuchen»." },
          { kind: "speak", de: "Nein, danke", es: "No, gracias" },
        ],
      },
      {
        id: "bezahlen",
        title: "Pagar",
        goal: "Pedir la cuenta y preguntar el precio.",
        vocab: [
          { de: "Die Rechnung, bitte", es: "La cuenta, por favor", emoji: "🧾" },
          { de: "Was kostet das?", es: "¿Cuánto cuesta?", emoji: "💶" },
          { de: "Das kostet drei Euro", es: "Cuesta tres euros", emoji: "3️⃣" },
          { de: "Zusammen oder getrennt?", es: "¿Juntos o separado?", emoji: "👥", note: "En Alemania es muy común pagar cada uno lo suyo." },
          { de: "Stimmt so", es: "Quédese con el cambio", emoji: "🪙", note: "Se dice al redondear para dejar propina." },
        ],
        exercises: [
          { kind: "speak", de: "Die Rechnung, bitte", es: "La cuenta, por favor" },
          { kind: "build", es: "¿Cuánto cuesta el café?", answer: "Was kostet der Kaffee", extra: ["das", "Wie", "kosten"] },
          { kind: "dictation", de: "Das kostet fünf Euro", es: "Cuesta cinco euros" },
          { kind: "write", es: "La cuenta, por favor", references: ["Die Rechnung, bitte"] },
          { kind: "speak", de: "Zusammen oder getrennt?", es: "¿Juntos o separado?" },
        ],
      },
    ],
    chat: {
      title: "Pedir en un café de Viena",
      scenario:
        "Sos Herr Huber, un mozo amable de un café tradicional de Viena. Atendés al usuario de usted (Sie): le preguntás qué desea, si quiere algo más, y al final le decís el precio y le preguntás si paga junto o separado. Precios: Kaffee 3 €, Tee 2,50 €, Wasser 2 €, Kuchen 4 €, Brötchen 1,50 €.",
      opener: "Guten Tag! Was möchten Sie?",
      openerEs: "¡Buenas tardes! ¿Qué desea?",
    },
  },
];

// C1 va de lo más cercano a B2 a lo más abstracto: primero el puente, después lo que extiende lo ya visto.
const C1_ORDER = ["bruecke-c1", "akademisch", "konzessiv", "irrealis", "relativ-plus", "wortbildung", "funktionsverben", "vermutung", "verantwortung-c1", "prognosen-c1", "umfahren-c1", "betonung-c1", "redewendungen-c1", "zwischentoene-c1", "diskussion-c1", "diplomatie-c1", "rede-c1", "trost-c1", "rechthaben-c1", "klatsch-c1", "gewissen-c1", "gruppe-c1", "einspruch-c1", "lebensweg-c1", "denkfallen-c1", "fettnapf-c1", "erklaeren-c1", "erzaehlkunst-c1", "marotten-c1", "entschleunigung-c1", "textanalyse", "medien-c1", "technik-c1", "literatur-c1", "forschung-c1", "finanzen-c1", "ethik-c1", "kunst-c1", "recht-c1", "sprache-c1", "psychologie-c1", "klima-c1", "gesellschaft-c1", "arbeit-c1", "welthandel-c1", "pruefung-c1"];
const orderC1 = (units: Unit[]) => [...units].sort((a, b) => C1_ORDER.indexOf(a.id) - C1_ORDER.indexOf(b.id));

const UNITS_ALL: Unit[] = [...UNITS_A1_PART1, ...UNITS_A1_PART2, ...UNITS_A1_PART3, ...UNITS_A1_PART4, ...UNITS_A1_PART5, ...UNITS_A1_PART7, ...UNITS_A1_PART8, ...UNITS_A1_PART9, ...UNITS_LEBEN_A1, ...UNITS_A1_PART6, ...UNITS_A2_PART1, ...UNITS_A2_PART2, ...UNITS_A2_PART3, ...UNITS_A2_PART4, ...UNITS_A2_PART5.filter((u) => u.id !== "pruefung-a2"), ...UNITS_A2_PART6, ...UNITS_A2_PART7, ...UNITS_A2_PART8, ...UNITS_LEBEN_A2, ...UNITS_A2_PART5.filter((u) => u.id === "pruefung-a2"), ...UNITS_AUSSPRACHE_2, ...UNITS_B1_PART1, ...UNITS_B1_PART2, ...UNITS_B1_PART3, ...UNITS_B1_PART4.filter((u) => u.id !== "pruefung-b1"), ...UNITS_B1_PART5, ...UNITS_B1_PART6, ...UNITS_B1_PART7, ...UNITS_B1_PART8, ...UNITS_B1_PART9, ...UNITS_LEBEN_B1, ...UNITS_AUSSPRACHE_3, ...UNITS_B1_PART4.filter((u) => u.id === "pruefung-b1"), ...UNITS_B2_PART1, ...UNITS_B2_PART2, ...UNITS_B2_PART3, ...UNITS_B2_PART5, ...UNITS_B2_PART4.filter((u) => u.id !== "pruefung-b2"), ...UNITS_B2_PART6, ...UNITS_B2_PART7, ...UNITS_B2_PART8, ...UNITS_B2_PART9, ...UNITS_B2_PART10, ...UNITS_B2_PART11, ...UNITS_B2_PART12, ...UNITS_B2_PART13, ...UNITS_B2_PART14, ...UNITS_B2_PART15, ...UNITS_LEBEN_B2, ...UNITS_B2_PART4.filter((u) => u.id === "pruefung-b2"), ...orderC1([...UNITS_C1_PART1, ...UNITS_C1_PART2, ...UNITS_C1_PART3, ...UNITS_C1_PART4, ...UNITS_C1_PART5, ...UNITS_C1_PART6, ...UNITS_LEBEN_C1])];

// La unidad de pronunciación va después de «Mi día» (unidad 8), cuando ya hay base de vocabulario.
const AFTER_UNIT_8 = UNITS_ALL.findIndex((u) => u.id === "alltag") + 1;
export const UNITS: Unit[] = [...UNITS_ALL.slice(0, AFTER_UNIT_8), ...UNITS_AUSSPRACHE, ...UNITS_ALL.slice(AFTER_UNIT_8)];

// Diálogos cortos de las unidades 1 a 8, definidos aparte.
for (const u of UNITS) for (const l of u.lessons) {
  const d = A1_DIALOGUES[`${u.id}/${l.id}`];
  if (d && !l.dialogue) l.dialogue = d;
}
// Lecturas opcionales al final de cada unidad desde la 9.
for (const u of UNITS) {
  const r = READINGS[u.id] ?? READINGS_A1X[u.id] ?? READINGS_A2X[u.id] ?? READINGS_A2Y[u.id] ?? READINGS_A2Z[u.id] ?? READINGS_B1X[u.id] ?? READINGS_B1Y[u.id] ?? READINGS_B1Z[u.id] ?? READINGS_B1W[u.id] ?? READINGS_C1[u.id] ?? READINGS_B2X[u.id] ?? READINGS_B2W[u.id] ?? READINGS_B2T[u.id] ?? READINGS_B2S[u.id] ?? READINGS_B2R[u.id] ?? READINGS_B2Q[u.id] ?? READINGS_B2P[u.id] ?? READINGS_B2O[u.id] ?? READINGS_B2N[u.id] ?? READINGS_B2V[u.id] ?? READINGS_B2U[u.id] ?? READINGS_LEBEN[u.id];
  if (r && !u.lessons.some((l) => l.id === r.id)) u.lessons.push(r);
}
// Práctica extra opcional (A2 y B1), después de la lectura.
const PRACTICE: Record<string, Lesson> = { ...PRACTICE_A1, ...PRACTICE_A1X, ...PRACTICE_A2X, ...PRACTICE_A2Y, ...PRACTICE_A2Z, ...PRACTICE_B1X, ...PRACTICE_B1Y, ...PRACTICE_B1Z, ...PRACTICE_B1W, ...PRACTICE_A2, ...PRACTICE_B1, ...PRACTICE_B2, ...PRACTICE_B2X, ...PRACTICE_B2W, ...PRACTICE_B2T, ...PRACTICE_B2S, ...PRACTICE_B2R, ...PRACTICE_B2Q, ...PRACTICE_B2P, ...PRACTICE_B2O, ...PRACTICE_B2N, ...PRACTICE_B2V, ...PRACTICE_B2U, ...PRACTICE_LEBEN, ...PRACTICE_C1 };
for (const u of UNITS) {
  const pr = PRACTICE[u.id];
  if (pr && !u.lessons.some((l) => l.id === pr.id)) u.lessons.push(pr);
  // Al final de cada práctica, un ejercicio de producción libre corregido por Claude.
  const fp = FREE_PROMPTS[u.id];
  if (pr && fp && !pr.exercises.some((e) => e.kind === "free")) pr.exercises.push({ kind: "free", ...fp });
  // Segunda práctica de A1: más frases nuevas con lo ya enseñado.
  const pr2 = PRACTICE2_A1[u.id];
  if (pr2 && !u.lessons.some((l) => l.id === pr2.id)) u.lessons.push(pr2);
  const pr3 = PRACTICE3_A1[u.id] ?? PRACTICE_A1_EXTRA[u.id] ?? PRACTICE2_A2[u.id] ?? PRACTICE2_A2B[u.id] ?? PRACTICE2_B[u.id] ?? PRACTICE2_C[u.id];
  if (pr3 && !u.lessons.some((l) => l.id === pr3.id)) u.lessons.push(pr3);
  // Escucha larga (B1 a C1): un diálogo de 14 a 16 líneas, después de la práctica.
  const long = LONG_LISTENINGS[u.id] ?? LONG_B2X[u.id] ?? LONG_B2W[u.id] ?? LONG_B2T[u.id] ?? LONG_B2S[u.id] ?? LONG_B2R[u.id] ?? LONG_B2Q[u.id] ?? LONG_B2P[u.id] ?? LONG_B2O[u.id] ?? LONG_B2N[u.id] ?? LONG_B2V[u.id] ?? LONG_B2U[u.id] ?? LONG_LISTENINGS_A2[u.id] ?? LONG_LISTENINGS_A1[u.id] ?? LONG_LISTENINGS_A1X[u.id] ?? LONG_LISTENINGS_A2X[u.id] ?? LONG_LISTENINGS_A2Y[u.id] ?? LONG_LISTENINGS_A2Z[u.id] ?? LONG_LISTENINGS_B1X[u.id] ?? LONG_LISTENINGS_B1Y[u.id] ?? LONG_LISTENINGS_B1Z[u.id] ?? LONG_LISTENINGS_B1W[u.id] ?? LONG_LEBEN[u.id];
  if (long && !u.lessons.some((l) => l.id === long.id)) u.lessons.push(long);
  // Vocabulario temático (B2 y C1): campo léxico con un diálogo corto, al final de la unidad.
  const them = THEMATIC[u.id] ?? THEMATIC_B2X[u.id] ?? THEMATIC_B2W[u.id] ?? THEMATIC_B2T[u.id] ?? THEMATIC_B2S[u.id] ?? THEMATIC_B2R[u.id] ?? THEMATIC_B2Q[u.id] ?? THEMATIC_B2P[u.id] ?? THEMATIC_B2O[u.id] ?? THEMATIC_B2N[u.id] ?? THEMATIC_B2V[u.id] ?? THEMATIC_B2U[u.id] ?? THEMATIC_B1[u.id] ?? THEMATIC_A2[u.id] ?? THEMATIC_A2X[u.id] ?? THEMATIC_A2Y[u.id] ?? THEMATIC_A2Z[u.id] ?? THEMATIC_B1X[u.id] ?? THEMATIC_B1Y[u.id] ?? THEMATIC_B1Z[u.id] ?? THEMATIC_B1W[u.id] ?? THEMATIC_A1[u.id] ?? THEMATIC_LEBEN[u.id];
  if (them && !u.lessons.some((l) => l.id === them.id)) u.lessons.push(them);
}

// Frases de ejemplo por palabra y explicaciones previas por lección (después de armar las lecturas y las prácticas, que también las llevan).
for (const u of UNITS) for (const l of u.lessons) {
  for (const v of l.vocab) if (!v.example && EXAMPLES[v.de]) v.example = EXAMPLES[v.de];
  const notes = INTROS[`${u.id}/${l.id}`];
  if (notes && !l.intro) l.intro = notes.intro;
  if (notes && !l.summary) l.summary = notes.summary;
}

export function getUnit(unitId: string) {
  return UNITS.find((u) => u.id === unitId);
}

export function getLesson(unitId: string, lessonId: string) {
  const unit = getUnit(unitId);
  const lesson = unit?.lessons.find((l) => l.id === lessonId);
  return unit && lesson ? { unit, lesson } : undefined;
}

export const lessonKey = (unitId: string, lessonId: string) => `${unitId}/${lessonId}`;

/** true = unidad del camino corto; false = tema opcional (ver lib/trunk.ts). */
export const isTrunk = (unitId: string) => TRUNK_IDS.has(unitId);

const coreKeys = (u: Unit) => u.lessons.filter((l) => !l.bonus).map((l) => lessonKey(u.id, l.id));

/** Lecciones del camino, en orden: solo el tronco. Se desbloquean de a una. */
export const LESSON_ORDER: string[] = UNITS.filter((u) => isTrunk(u.id)).flatMap(coreKeys);

/**
 * Lección de un tema opcional → la que la abre: la anterior del mismo tema o, si es la primera,
 * la última lección de la unidad del tronco que habilita los temas de ese nivel.
 */
export const TOPIC_PREV: Record<string, string> = Object.fromEntries(
  UNITS.filter((u) => !isTrunk(u.id)).flatMap((u) => {
    const gate = coreKeys(UNITS.find((x) => x.id === TOPIC_GATE[u.level ?? "A1"])!).at(-1)!;
    return coreKeys(u).map((k, i, all) => [k, all[i - 1] ?? gate] as [string, string]);
  }),
);

/** Lección bonus → la última lección principal de su unidad, que la desbloquea (las bonus no se encadenan). */
export const BONUS_PREV: Record<string, string> = Object.fromEntries(
  UNITS.flatMap((u) =>
    u.lessons.flatMap((l, i) => {
      if (!l.bonus) return [];
      const prev = u.lessons.slice(0, i).reverse().find((x) => !x.bonus);
      return prev ? [[lessonKey(u.id, l.id), lessonKey(u.id, prev.id)] as [string, string]] : [];
    }),
  ),
);

const TAUGHT = new Set<string>([...UNITS.flatMap((u) => u.lessons.flatMap((l) => l.vocab.map((v) => v.de))), ...CORE_VOCAB.map((v) => v.de)]);
/** La palabra o frase viene en alguna lección o en el entrenador. */
export const isTaught = (de: string) => TAUGHT.has(de);

export const ALL_VOCAB: (Vocab & { unitId: string })[] = UNITS.flatMap((u) =>
  u.lessons.flatMap((l) => l.vocab.map((v) => ({ ...v, unitId: u.id }))),
);
