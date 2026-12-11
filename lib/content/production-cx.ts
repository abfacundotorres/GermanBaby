// Consignas extra de escritura y expresión oral para C1 (4 y 4). Mismo formato que writing.ts y speaking.ts,
// que las suman a sus listas. Ejercitan concesiones, estilo indirecto, verbos funcionales y lenguaje académico.

import type { WritingTask } from "./writing.ts";
import type { SpeakingTask } from "./speaking.ts";

export const WRITING_CX: WritingTask[] = [
  { id: "c1-konzession-kommentar", level: "C1", emoji: "⚖️", title: "Comentario con concesiones", genre: "Comentario", register: "neutral",
    prompt: "Escribí un comentario sobre si las empresas deberían ofrecer una semana laboral de cuatro días. Reconocé los argumentos contrarios con fórmulas de concesión (obgleich, wenngleich, gleichwohl, selbst wenn) y cerrá con tu postura.",
    points: ["tesis inicial", "al menos tres fórmulas de concesión distintas", "un argumento a favor y uno en contra con ejemplo", "postura final matizada"], minWords: 170, maxWords: 300, tip: "Obgleich … , halte ich … Selbst wenn …, bleibt … Gleichwohl lässt sich festhalten, dass …" },
  { id: "c1-bericht-indirekt", level: "C1", emoji: "📋", title: "Informe de una asamblea", genre: "Informe", register: "Sie",
    prompt: "Redactá un informe sobre una asamblea de vecinos ficticia (un jardín en el techo): qué dijo cada parte, qué se objetó y qué se decidió. Usá estilo indirecto con Konjunktiv I y fórmulas de debate.",
    points: ["introducción con fecha y tema", "tres posturas en estilo indirecto", "una objeción (dagegen lässt sich einwenden)", "decisión y próximos pasos"], minWords: 170, maxWords: 300, tip: "Herr Weber erklärte, der Aufwand sei gering. Frau Keller wandte ein, die Kosten seien hoch. Am Ende wurde beschlossen, dass …" },
  { id: "c1-funktionsverben-brief", level: "C1", emoji: "🏛️", title: "Carta a una autoridad", genre: "Carta formal", register: "Sie",
    prompt: "Escribile a la municipalidad sobre un problema de tu barrio. Usá verbos funcionales (zur Sprache bringen, in Betracht ziehen, in Kraft treten, in Kauf nehmen) y un registro formal sin repeticiones.",
    points: ["asunto y motivo", "al menos tres verbos funcionales", "una propuesta concreta", "cierre formal con pedido de respuesta"], minWords: 150, maxWords: 260, tip: "Ich möchte ein Problem zur Sprache bringen … Die Stadt sollte … in Betracht ziehen. Für Ihre Antwort danke ich Ihnen im Voraus." },
  { id: "c1-textanalyse-kurz", level: "C1", emoji: "🔎", title: "Análisis breve de un texto", genre: "Análisis", register: "neutral",
    prompt: "Elegí un artículo que hayas leído y analizalo: tema, tesis, estructura, estilo y tu valoración. Usá fórmulas como «der Autor vertritt die These», «er stützt sich auf» y «insgesamt lässt sich festhalten».",
    points: ["tema y tesis", "estructura del texto", "estilo y argumentación", "valoración final"], minWords: 150, maxWords: 260, tip: "Der Text behandelt … Der Autor vertritt die These, dass … Insgesamt lässt sich festhalten, dass …" },
];

export const SPEAKING_CX: SpeakingTask[] = [
  { id: "s-c1-konzession", level: "C1", emoji: "🧩", title: "Defender una idea con concesiones", genre: "Argumentación", register: "neutral",
    prompt: "Defendé una idea polémica (por ejemplo, limitar los autos en el centro). Reconocé objeciones con obgleich, selbst wenn o gleichwohl y terminá con tu postura.",
    points: ["tesis", "dos concesiones", "un argumento propio", "conclusión matizada"], minSeconds: 80, maxSeconds: 160, tip: "Obgleich es Nachteile gibt, … Selbst wenn …, bleibe ich bei … Gleichwohl …" },
  { id: "s-c1-bericht", level: "C1", emoji: "🗣️", title: "Contar lo que dijeron otros", genre: "Informe oral", register: "neutral",
    prompt: "Contá en estilo indirecto una conversación o reunión reciente: qué dijo cada persona y qué se decidió.",
    points: ["tema de la conversación", "al menos tres frases en Konjunktiv I", "una pregunta indirecta", "resultado final"], minSeconds: 70, maxSeconds: 150, tip: "Er sagte, er sei … Sie fragte, ob … Am Ende wurde beschlossen, dass …" },
  { id: "s-c1-diskussion-leiten", level: "C1", emoji: "🎙️", title: "Moderar una discusión", genre: "Moderación", register: "neutral",
    prompt: "Simulá que moderás una discusión sobre un tema social. Presentá el tema, cedé la palabra a dos posturas con fórmulas de debate y resumí al final.",
    points: ["presentación del tema", "dos posturas con «erstens … dagegen lässt sich einwenden»", "un pedido de aclaración", "resumen con «fassen wir zusammen»"], minSeconds: 80, maxSeconds: 160, tip: "Ich möchte darauf hinweisen, dass … Dagegen lässt sich einwenden … Fassen wir zusammen: …" },
  { id: "s-c1-analyse", level: "C1", emoji: "📚", title: "Analizar un texto en voz alta", genre: "Análisis oral", register: "neutral",
    prompt: "Resumí y valorá oralmente un texto que hayas leído: tema, tesis, estructura y tu opinión.",
    points: ["tema y tesis", "cómo está organizado", "una fortaleza y una debilidad", "valoración final"], minSeconds: 70, maxSeconds: 150, tip: "Der Text behandelt … Der Autor stützt sich auf … Meiner Einschätzung nach …" },
];
