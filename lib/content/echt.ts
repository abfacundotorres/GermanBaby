// Alemán real: programas hechos por y para personas, fuera de la app. Solo enlaces; nada se copia.
// Los videos se enlazan a una búsqueda de YouTube y no a un episodio, para que el enlace no se rompa.

import type { Level } from "../level.ts";

export type RealSource = { id: string; levels: Level[]; emoji: string; name: string; by: string; what: string; url: string };

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const REAL_SOURCES: RealSource[] = [
  { id: "nicos-a1", levels: ["A1"], emoji: "🎬", name: "Nicos Weg A1", by: "Deutsche Welle", what: "Serie corta para principiantes. Mirá uno o dos capítulos, en orden.", url: yt("Nicos Weg A1 Folge DW Deutsch lernen") },
  { id: "super-easy", levels: ["A1", "A2"], emoji: "🚶", name: "Super Easy German", by: "Easy German", what: "Gente en la calle hablando despacio, con subtítulos en alemán y en inglés.", url: yt("Super Easy German") },
  { id: "nicos-a2", levels: ["A2"], emoji: "🎬", name: "Nicos Weg A2", by: "Deutsche Welle", what: "Sigue la serie, con conversaciones más largas.", url: yt("Nicos Weg A2 Folge DW Deutsch lernen") },
  { id: "nicos-b1", levels: ["B1"], emoji: "🎬", name: "Nicos Weg B1", by: "Deutsche Welle", what: "La última temporada, ya a ritmo casi normal.", url: yt("Nicos Weg B1 Folge DW Deutsch lernen") },
  { id: "top-thema", levels: ["B1"], emoji: "📰", name: "Top-Thema mit Vokabeln", by: "Deutsche Welle", what: "Una noticia corta en alemán sencillo, con glosario.", url: "https://podcasts.apple.com/podcast/id282932005" },
  { id: "slow-german", levels: ["B1"], emoji: "🐢", name: "Slow German", by: "Annik Rubens", what: "Un tema por episodio, contado despacio y con el texto en la página.", url: "https://slowgerman.com" },
  { id: "easy-german", levels: ["B1", "B2"], emoji: "🎤", name: "Easy German", by: "Easy German", what: "Entrevistas en la calle, a velocidad real y con subtítulos.", url: yt("Easy German street interview") },
  { id: "langsam", levels: ["B2"], emoji: "🗞️", name: "Langsam gesprochene Nachrichten", by: "Deutsche Welle", what: "Las noticias del día, leídas despacio y con transcripción.", url: "https://podcasts.apple.com/podcast/id282930329" },
  { id: "easy-podcast", levels: ["B2", "C1"], emoji: "🎧", name: "Easy German Podcast", by: "Easy German", what: "Charla espontánea entre dos personas, sin guion.", url: "https://www.easygerman.org" },
  { id: "alltagsdeutsch", levels: ["C1"], emoji: "🎙️", name: "Alltagsdeutsch", by: "Deutsche Welle", what: "Reportajes sobre la vida diaria, con voces reales.", url: "https://podcasts.apple.com/podcast/id282933246" },
  { id: "tagesschau", levels: ["C1"], emoji: "📺", name: "Tagesschau", by: "ARD", what: "El noticiero de la noche, a velocidad normal. Elegí dos noticias.", url: yt("tagesschau 20 Uhr") },
];

/** Consigna para después de escuchar: se escribe en alemán y se corrige como cualquier producción libre. */
export const REAL_TASKS: Record<Level, { prompt: string; focus: string[]; minSentences: number }[]> = {
  A1: [
    { prompt: "Escribí en alemán 2 frases sencillas sobre lo que viste: quién aparece y dónde está.", focus: ["verbo en segundo lugar", "der / die / das"], minSentences: 2 },
    { prompt: "Elegí 2 o 3 palabras que reconociste y armá una frase propia con cada una.", focus: ["presente", "verbo en segundo lugar"], minSentences: 2 },
  ],
  A2: [
    { prompt: "Contá en alemán qué pasó, en 3 frases.", focus: ["Perfekt", "zuerst, dann, danach"], minSentences: 3 },
    { prompt: "¿Qué te gustó y qué no? Explicá por qué en 3 frases.", focus: ["weil + verbo al final"], minSentences: 3 },
  ],
  B1: [
    { prompt: "Resumí en alemán de qué se trataba y contá qué te sorprendió.", focus: ["Präteritum o Perfekt", "dass / weil"], minSentences: 4 },
    { prompt: "¿Estás de acuerdo con lo que se dijo? Da tu opinión con un ejemplo.", focus: ["meiner Meinung nach", "obwohl / trotzdem"], minSentences: 4 },
  ],
  B2: [
    { prompt: "Resumí la idea central y dos detalles, sin copiar frases del original.", focus: ["discurso indirecto", "conectores"], minSentences: 5 },
    { prompt: "Presentá un argumento a favor y uno en contra de lo que se dijo.", focus: ["einerseits … andererseits", "Konjunktiv II"], minSentences: 5 },
  ],
  C1: [
    { prompt: "Resumí la postura de quienes hablan y tomá distancia de una de sus afirmaciones.", focus: ["discurso indirecto", "zwar … aber", "registro formal"], minSentences: 6 },
    { prompt: "Analizá cómo se presenta el tema: qué se destaca y qué queda afuera.", focus: ["estilo nominal", "conectores concesivos"], minSentences: 6 },
  ],
};
