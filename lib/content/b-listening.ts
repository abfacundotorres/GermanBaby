// Cuatro escuchas libres más de B1 y B2 (2 monólogos y 2 conversaciones de tres voces). Se suman al final de listening.ts.

import type { ListenQuestion, DialogueLine, Speaker } from "../curriculum.ts";
import type { ListenPiece } from "./listening.ts";

const L = (who: Speaker, name: string, de: string, es: string): DialogueLine => ({ who, name, de, es });
const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const LISTENING_BX: ListenPiece[] = [
  {
    id: "b1-rueckblick-job", level: "B1", kind: "monolog", emoji: "💼", topic: "Un cambio de trabajo",
    dialogue: {
      title: "Wenn ich das gewusst hätte", setting: "Jonas cuenta por qué cambió de trabajo",
      lines: [
        L("m", "Jonas", "Vor drei Jahren habe ich meine Stelle gewechselt. Wenn ich das früher gewusst hätte, wäre ich schon viel eher gegangen.", "Hace tres años cambié de trabajo. Si lo hubiera sabido antes, me habría ido mucho antes."),
        L("m", "Jonas", "Als ich in der alten Firma arbeitete, hatte ich jeden Tag zwei Stunden Weg. Das war anstrengend, und ich sah meine Familie kaum.", "Cuando trabajaba en la empresa anterior tenía dos horas de viaje por día. Era agotador y casi no veía a mi familia."),
        L("m", "Jonas", "Nachdem ich gekündigt hatte, suchte ich einen Monat lang. Dann fand ich eine Stelle, die nur zehn Minuten von zu Hause entfernt ist.", "Después de renunciar busqué durante un mes. Luego encontré un puesto a solo diez minutos de casa."),
        L("m", "Jonas", "Ich verdiene ein bisschen weniger, aber ich habe viel mehr Zeit. Je weniger ich pendle, desto besser geht es mir.", "Gano un poco menos, pero tengo mucho más tiempo. Cuanto menos viajo, mejor me siento."),
        L("m", "Jonas", "An deiner Stelle würde ich nicht so lange warten, wenn du unglücklich bist. Man sollte rechtzeitig handeln.", "En tu lugar no esperaría tanto si sos infeliz. Hay que actuar a tiempo."),
      ],
      questions: [
        fi("¿Cuántas horas de viaje tenía por día?", ["2", "zwei"], "«zwei Stunden Weg»."),
        c("¿Cuánto tardó en encontrar el trabajo nuevo?", ["Un mes", "Una semana", "Un año", "Tres meses"], "«einen Monat lang»."),
        c("¿A qué distancia está el trabajo nuevo?", ["A diez minutos de su casa", "A una hora", "En otra ciudad", "Al lado"], "«zehn Minuten von zu Hause»."),
        tf("En el trabajo nuevo gana más que antes.", false, "«ein bisschen weniger»."),
        c("¿Qué aconseja?", ["No esperar demasiado si uno es infeliz", "Quedarse siempre", "Cobrar más", "Viajar más"], "«nicht so lange warten»."),
      ],
    },
  },
  {
    id: "b1-wg-streit", level: "B1", kind: "dreier", emoji: "🏠", topic: "Reglas en el departamento compartido",
    dialogue: {
      title: "Die WG-Sitzung", setting: "Tres compañeros de departamento hablan de las reglas",
      lines: [
        L("f", "Nora", "Wir müssen über die Küche reden. Seit Tagen steht dort schmutziges Geschirr.", "Tenemos que hablar de la cocina. Hace días que hay platos sucios."),
        L("m", "Ben", "Das war nicht ich. Ich habe nur einmal gekocht, und danach habe ich alles abgespült.", "No fui yo. Cociné una sola vez y después lavé todo."),
        L("f2", "Eva", "Dann war ich es wohl. Ich hatte diese Woche viel zu tun, ich komme meistens erst um neun nach Hause.", "Entonces habré sido yo. Esta semana tuve mucho que hacer; casi siempre llego a las nueve."),
        L("f", "Nora", "Wir könnten einen Plan machen: Jeder ist eine Woche lang für die Küche verantwortlich.", "Podríamos hacer un plan: cada uno es responsable de la cocina durante una semana."),
        L("m", "Ben", "Gute Idee. Außerdem sollten wir einen Tag in der Woche festlegen, an dem alle zusammen putzen.", "Buena idea. Además deberíamos fijar un día por semana en que todos limpiemos juntos."),
        L("f2", "Eva", "Einverstanden, aber nicht am Sonntag. Am Sonntag möchte ich schlafen.", "De acuerdo, pero no el domingo. El domingo quiero dormir."),
        L("f", "Nora", "Dann am Samstagnachmittag. Und wer den Plan vergisst, kauft das Klopapier.", "Entonces el sábado a la tarde. Y quien se olvide del plan compra el papel higiénico."),
      ],
      questions: [
        c("¿Cuál es el problema?", ["Platos sucios en la cocina", "Mucho ruido", "Una cuenta sin pagar", "Un compañero nuevo"], "«schmutziges Geschirr»."),
        c("¿Por qué no limpió Eva?", ["Tuvo mucho trabajo", "Estaba de viaje", "Estaba enferma", "No sabía"], "«viel zu tun»."),
        c("¿Qué plan proponen?", ["Una semana de responsabilidad para cada uno", "Contratar a alguien", "Comer afuera", "Usar platos descartables"], "«eine Woche lang für die Küche verantwortlich»."),
        c("¿Qué día de limpieza general acuerdan?", ["El sábado a la tarde", "El domingo", "El lunes", "El viernes"], "«am Samstagnachmittag»."),
        tf("Quien olvide el plan compra papel higiénico.", true, "«kauft das Klopapier»."),
      ],
    },
  },
  {
    id: "b2-nachrichten-sprecher", level: "B2", kind: "monolog", emoji: "📻", topic: "Un noticiero con estilo indirecto",
    dialogue: {
      title: "Nachrichten am Morgen", setting: "Un locutor lee las noticias de la mañana",
      lines: [
        L("f", "Sprecherin", "Guten Morgen, hier sind die Nachrichten. Der Verkehrsminister hat angekündigt, die Bahnpreise würden im nächsten Jahr nicht steigen.", "Buenos días, estas son las noticias. El ministro de Transporte anunció que los precios del tren no subirán el año próximo."),
        L("f", "Sprecherin", "Die Opposition kritisiert, das sei nur ein Wahlversprechen. Man habe schon im letzten Jahr Ähnliches gehört.", "La oposición critica que se trata solo de una promesa electoral. Dicen que ya el año pasado se había oído algo parecido."),
        L("f", "Sprecherin", "Bei einem Unfall auf der Autobahn sind gestern Abend drei Menschen verletzt worden. Die Polizei teilte mit, die Ursache sei noch unklar.", "En un accidente en la autopista anoche resultaron heridas tres personas. La policía informó que la causa aún no está clara."),
        L("f", "Sprecherin", "Zum Wetter: Der Wetterdienst erklärte, es werde ab Mittag regnen, im Süden sei sogar mit Gewittern zu rechnen.", "Sobre el clima: el servicio meteorológico explicó que desde el mediodía lloverá y que en el sur incluso se esperan tormentas."),
        L("f", "Sprecherin", "Das waren die Nachrichten. Wir melden uns um zwölf Uhr wieder.", "Esas fueron las noticias. Volvemos a las doce."),
      ],
      questions: [
        c("¿Qué anunció el ministro de Transporte?", ["Que los precios del tren no subirán", "Que habrá nuevas líneas", "Que se cancelan trenes", "Que bajará el pasaje del colectivo"], "«die Bahnpreise würden im nächsten Jahr nicht steigen»."),
        c("¿Qué critica la oposición?", ["Que es solo una promesa electoral", "Que es ilegal", "Que es caro", "Que es tarde"], "«nur ein Wahlversprechen»."),
        fi("¿Cuántas personas resultaron heridas?", ["3", "drei"], "«drei Menschen verletzt»."),
        tf("La policía ya conoce la causa del accidente.", false, "«die Ursache sei noch unklar»."),
        c("¿Qué clima se espera en el sur?", ["Lluvia con posibles tormentas", "Sol", "Nieve", "Viento fuerte únicamente"], "«im Süden sei sogar mit Gewittern zu rechnen»."),
      ],
    },
  },
  {
    id: "b2-kollegen-projekt", level: "B2", kind: "dreier", emoji: "📊", topic: "Reunión por un proyecto",
    dialogue: {
      title: "Das neue Projekt", setting: "Tres colegas discuten si seguir con un proyecto",
      lines: [
        L("f", "Frau Lang", "Wir müssen heute entscheiden, ob wir das Projekt fortsetzen. Die Kosten sind um zwanzig Prozent gestiegen.", "Hoy tenemos que decidir si seguimos con el proyecto. Los costos subieron veinte por ciento."),
        L("m", "Herr Weber", "Zwar ist es teurer geworden, dennoch halte ich es für richtig. Die Nachfrage steigt, sofern die Qualität stimmt.", "Es cierto que se encareció, aun así lo considero correcto. La demanda sube, siempre que la calidad sea buena."),
        L("m2", "Herr Roth", "Ich bin skeptisch. Angesichts der Zahlen sollten wir es stoppen, es sei denn, jemand hat eine bessere Idee.", "Soy escéptico. Ante las cifras deberíamos detenerlo, a menos que alguien tenga una mejor idea."),
        L("f", "Frau Lang", "Eine Idee wäre, im Rahmen eines kleineren Teams weiterzumachen. Dann würden die Ausgaben sinken.", "Una idea sería seguir con un equipo más chico. Así bajarían los gastos."),
        L("m", "Herr Weber", "Das hätte man früher machen können. Aber besser spät als nie.", "Eso se podría haber hecho antes. Pero mejor tarde que nunca."),
        L("m2", "Herr Roth", "Gut. Dann stimmen wir ab, bevor die Sitzung zu lang wird.", "Bien. Entonces votamos antes de que la reunión se alargue demasiado."),
        L("f", "Frau Lang", "Das Ergebnis: zwei Stimmen für das kleinere Team, eine dagegen. Der Beschluss ist gefasst.", "El resultado: dos votos por el equipo más chico, uno en contra. La decisión está tomada."),
      ],
      questions: [
        fi("¿Cuánto subieron los costos (por ciento)?", ["20", "zwanzig"], "«zwanzig Prozent»."),
        c("¿Qué condición pone Herr Weber para que la demanda siga subiendo?", ["Que la calidad sea buena", "Que baje el precio", "Que haya más gente", "Que lo apruebe el jefe"], "«sofern die Qualität stimmt»."),
        c("¿Qué propone Frau Lang?", ["Seguir con un equipo más chico", "Cancelar todo", "Ampliar el equipo", "Cambiar de proveedor"], "«im Rahmen eines kleineren Teams»."),
        tf("Herr Roth apoya seguir sin cambios.", false, "«sollten wir es stoppen»."),
        c("¿Cómo termina la votación?", ["Dos votos a favor del equipo chico y uno en contra", "Tres votos a favor", "Empate", "Cancelan el proyecto"], "«zwei Stimmen für das kleinere Team, eine dagegen»."),
      ],
    },
  },
];
