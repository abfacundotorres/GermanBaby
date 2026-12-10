// Consignas extra de escritura y expresión oral para B1 y B2 (6 y 6). Mismo formato que writing.ts y speaking.ts,
// que las suman a sus listas. Ejercitan los puntos duros: Konjunktiv II, pasivo, relativas, conectores y estilo indirecto.

import type { WritingTask } from "./writing.ts";
import type { SpeakingTask } from "./speaking.ts";

export const WRITING_BX: WritingTask[] = [
  { id: "b1-rat-brief", level: "B1", emoji: "💡", title: "Dar un consejo", genre: "Mail informal", register: "du",
    prompt: "Una amiga está estresada por el trabajo y duerme poco. Escribile un mail con tres consejos (du solltest …, an deiner Stelle würde ich …), contá qué hiciste vos en una situación parecida y ofrecé ayuda.",
    points: ["saludo y empatía", "tres consejos con Konjunktiv II", "una experiencia propia en pasado", "ofrecimiento de ayuda y despedida"], minWords: 80, maxWords: 160, tip: "Du solltest mehr schlafen. An deiner Stelle würde ich … Als ich so müde war, habe ich … Wenn du willst, könnte ich …" },
  { id: "b1-erinnerung", level: "B1", emoji: "🕰️", title: "Un recuerdo de la infancia", genre: "Relato", register: "neutral",
    prompt: "Contá un recuerdo de tu infancia en pasado (Präteritum). Usá als, während y nachdem por lo menos una vez cada uno, y explicá por qué ese recuerdo es importante.",
    points: ["situación y lugar", "una acción con «als»", "una acción simultánea con «während»", "una secuencia con «nachdem»", "por qué es importante"], minWords: 80, maxWords: 170, tip: "Als ich ein Kind war, wohnte ich in … Während ich spielte, … Nachdem wir gegessen hatten, …" },
  { id: "b1-meinung-auto", level: "B1", emoji: "🚲", title: "Auto o bicicleta", genre: "Comentario", register: "neutral",
    prompt: "Escribí tu opinión sobre si en una ciudad conviene más usar el auto o la bicicleta. Usá einerseits … andererseits, zwar … aber y außerdem, y terminá con tu postura.",
    points: ["tesis inicial", "una ventaja y una desventaja de cada opción", "conectores de contraste y suma", "postura final con «meiner Meinung nach»"], minWords: 90, maxWords: 180, tip: "Einerseits ist das Auto bequem, andererseits … Zwar ist das Rad langsamer, aber … Meiner Meinung nach …" },
  { id: "b2-leserbrief-miete", level: "B2", emoji: "🏘️", title: "Carta de lectores: los alquileres", genre: "Carta de lectores", register: "Sie",
    prompt: "Un diario publicó que se quieren limitar los alquileres. Escribí una carta de lectores: presentá tu postura, discutí argumentos a favor y en contra, respondé a una objeción y proponé una solución. Usá sofern, es sei denn, dennoch y al menos un pasivo.",
    points: ["tesis clara", "argumento a favor con ejemplo", "objeción y respuesta (dennoch, zwar … aber)", "una condición con «sofern» o «es sei denn»", "propuesta final con pasivo"], minWords: 140, maxWords: 260, tip: "Sehr geehrte Redaktion, … Zwar … , dennoch … Das ließe sich lösen, sofern … Abschließend lässt sich sagen, dass …" },
  { id: "b2-bericht-indirekt", level: "B2", emoji: "📰", title: "Informe de una reunión", genre: "Informe", register: "Sie",
    prompt: "Escribí un informe breve sobre una reunión de trabajo ficticia: qué dijo el jefe, qué opinaron dos colegas y qué se decidió. Usá estilo indirecto (Konjunktiv I) en todas las citas.",
    points: ["introducción con tema y fecha", "lo que dijo el jefe (Konjunktiv I)", "dos opiniones de colegas (sei, habe, werde)", "una pregunta indirecta con «ob»", "decisión final"], minWords: 120, maxWords: 240, tip: "Der Chef sagte, die Lage sei ernst. Frau Lang meinte, man habe zu viel ausgegeben. Er fragte, ob … Am Ende wurde beschlossen, dass …" },
  { id: "b2-nominal", level: "B2", emoji: "🏛️", title: "Comunicado formal", genre: "Comunicado", register: "Sie",
    prompt: "Redactá un comunicado de una empresa que cancela un evento. Usá estilo nominal: aufgrund, infolge, angesichts, im Rahmen y trotz con genitivo, y ofrecé una solución.",
    points: ["asunto claro", "al menos tres preposiciones con genitivo", "una expresión nominal (Entscheidung treffen, zur Verfügung stehen)", "solución o nuevo plan", "cierre formal"], minWords: 110, maxWords: 220, tip: "Aufgrund des Wetters müssen wir … Angesichts der Lage … Im Rahmen des … stehen wir Ihnen zur Verfügung. Mit freundlichen Grüßen" },
];

export const SPEAKING_BX: SpeakingTask[] = [
  { id: "s-b1-rat", level: "B1", emoji: "🧭", title: "Dar un consejo", genre: "Consejo", register: "du",
    prompt: "Un amigo duda entre aceptar un trabajo nuevo en otra ciudad o quedarse. Dale tres consejos y explicá qué harías vos en su lugar.",
    points: ["tres consejos con «du solltest» o «du könntest»", "«an deiner Stelle würde ich …»", "una razón con «weil» o «denn»"], minSeconds: 40, maxSeconds: 100, tip: "An deiner Stelle würde ich … Du solltest zuerst … Ich würde das tun, weil …" },
  { id: "s-b1-vergangenheit", level: "B1", emoji: "🎞️", title: "Contar una anécdota", genre: "Relato", register: "neutral",
    prompt: "Contá una anécdota graciosa o difícil de tu vida en pasado, con un comienzo, un nudo y un final. Usá als, nachdem o bevor.",
    points: ["situación inicial", "qué pasó con «als»", "una secuencia con nachdem o bevor", "cómo terminó"], minSeconds: 45, maxSeconds: 110, tip: "Als ich … war, ist etwas passiert. Nachdem wir … hatten, … Am Ende …" },
  { id: "s-b1-buero-oder-haus", level: "B1", emoji: "⚖️", title: "Dar tu opinión", genre: "Opinión", register: "neutral",
    prompt: "¿Es mejor trabajar desde casa o en una oficina? Decí tu opinión con ventajas y desventajas y una conclusión.",
    points: ["una ventaja", "una desventaja", "«einerseits … andererseits» o «zwar … aber»", "conclusión con «meiner Meinung nach»"], minSeconds: 45, maxSeconds: 110, tip: "Einerseits spart man Zeit, andererseits … Meiner Meinung nach …" },
  { id: "s-b2-indirekt", level: "B2", emoji: "🗞️", title: "Resumir una noticia", genre: "Resumen", register: "neutral",
    prompt: "Resumí en voz alta una noticia que leíste esta semana. Usá estilo indirecto (er sagt, sie sei …) y marcá qué es un hecho y qué es una afirmación.",
    points: ["tema y fuente", "al menos tres frases con Konjunktiv I", "una pregunta indirecta con «ob»", "tu valoración final"], minSeconds: 60, maxSeconds: 140, tip: "Die Zeitung berichtet, … sei … Der Sprecher sagte, es gebe … Ich finde, dass …" },
  { id: "s-b2-kompromiss", level: "B2", emoji: "🎙️", title: "Debatir un tema", genre: "Debate", register: "neutral",
    prompt: "Elegí un tema polémico (por ejemplo, la semana laboral de cuatro días). Presentá tu postura, un argumento a favor, uno en contra y una propuesta de compromiso.",
    points: ["tesis", "argumento a favor", "argumento en contra con «dennoch» o «allerdings»", "compromiso con «sofern» o «es sei denn»"], minSeconds: 70, maxSeconds: 150, tip: "Meiner Ansicht nach … Dafür spricht, dass … Dagegen spricht, dass … Ein Kompromiss wäre …, sofern …" },
  { id: "s-b2-rueckblick", level: "B2", emoji: "🔮", title: "Lo que podría haber sido", genre: "Reflexión", register: "neutral",
    prompt: "Hablá de una decisión que tomaste y cómo habría sido tu vida si hubieras decidido otra cosa. Usá el irreal del pasado (hätte / wäre).",
    points: ["la decisión", "al menos dos frases con «wenn ich … hätte, wäre ich …»", "lo que ganaste y perdiste", "si te arrepentís o no"], minSeconds: 60, maxSeconds: 140, tip: "Wenn ich damals … hätte, wäre ich jetzt … Ich bereue es nicht, weil …" },
];
