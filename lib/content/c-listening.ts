// Cuatro escuchas libres más de C1 (2 monólogos y 2 conversaciones de tres voces). Se suman al final de listening.ts.

import type { ListenQuestion, DialogueLine, Speaker } from "../curriculum.ts";
import type { ListenPiece } from "./listening.ts";

const L = (who: Speaker, name: string, de: string, es: string): DialogueLine => ({ who, name, de, es });
const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const LISTENING_CX: ListenPiece[] = [
  {
    id: "c1-vortrag-arbeit", level: "C1", kind: "monolog", emoji: "🎤", topic: "Conferencia: el futuro del trabajo",
    dialogue: {
      title: "Die Zukunft der Arbeit", setting: "Una investigadora abre una conferencia",
      lines: [
        L("f", "Dr. Lang", "Meine Damen und Herren, ich möchte Ihnen heute einen Überblick über den Wandel der Arbeitswelt geben. Zunächst gehe ich auf die Ausgangslage ein.", "Señoras y señores, hoy quiero darles un panorama del cambio en el mundo laboral. Primero abordo la situación de partida."),
        L("f", "Dr. Lang", "Der Studie zufolge, die wir letztes Jahr durchgeführt haben, arbeitet inzwischen jeder Vierte mindestens zwei Tage pro Woche zu Hause. Vor zehn Jahren war es kaum jeder Zwanzigste.", "Según el estudio que hicimos el año pasado, hoy uno de cada cuatro trabaja al menos dos días por semana desde casa. Hace diez años apenas uno de cada veinte."),
        L("f", "Dr. Lang", "Dabei darf nicht übersehen werden, dass nicht alle Berufe davon profitieren. Wer in der Pflege oder auf dem Bau arbeitet, kann seinen Arbeitsplatz nicht einfach verlegen.", "No hay que pasar por alto que no todas las profesiones se benefician. Quien trabaja en el cuidado o en la construcción no puede trasladar su lugar de trabajo."),
        L("f", "Dr. Lang", "Besonders hervorzuheben ist der Aspekt der Weiterbildung: Wer ständig lernt, bleibt für die Unternehmen attraktiv, selbst wenn sich seine Aufgaben verändern.", "Hay que destacar especialmente el aspecto de la capacitación: quien aprende constantemente sigue siendo atractivo para las empresas, aunque cambien sus tareas."),
        L("f", "Dr. Lang", "Daraus leite ich folgende Empfehlung ab: Die Unternehmen sollten die Kosten für Weiterbildung übernehmen. Für Ihre Fragen stehe ich Ihnen gern zur Verfügung.", "De eso deduzco la siguiente recomendación: las empresas deberían asumir los costos de la capacitación. Quedo a su disposición para sus preguntas."),
      ],
      questions: [
        c("¿Qué fracción trabaja hoy al menos dos días desde casa?", ["Uno de cada cuatro", "Uno de cada diez", "La mitad", "Casi nadie"], "«jeder Vierte»."),
        c("¿Qué profesiones no pueden trasladar su lugar de trabajo?", ["Cuidado y construcción", "Oficina y banca", "Docencia y arte", "Informática"], "«Pflege oder auf dem Bau»."),
        c("¿Qué aspecto destaca la oradora?", ["La capacitación", "El sueldo", "El transporte", "La seguridad"], "«Aspekt der Weiterbildung»."),
        tf("La oradora recomienda que los empleados paguen su propia capacitación.", false, "«die Unternehmen sollten die Kosten ... übernehmen»."),
        c("¿Cómo cierra la conferencia?", ["Ofreciéndose a responder preguntas", "Con un debate", "Con un video", "Con una votación"], "«Für Ihre Fragen stehe ich Ihnen gern zur Verfügung»."),
      ],
    },
  },
  {
    id: "c1-mieter-streit", level: "C1", kind: "dreier", emoji: "🏢", topic: "Asamblea de vecinos: el jardín del techo",
    dialogue: {
      title: "Die Eigentümerversammlung", setting: "Dos vecinos y la administradora discuten una obra",
      lines: [
        L("f", "Verwalterin", "Meine Damen und Herren, ich möchte darauf hinweisen, dass wir heute über den Garten auf dem Dach abstimmen. Herr Weber, bitte.", "Señoras y señores, quiero señalar que hoy votamos sobre el jardín en el techo. Sr. Weber, por favor."),
        L("m", "Herr Weber", "Erstens spricht dafür, dass der Aufwand gering ist: Die Stadt zahlt die Hälfte der Kosten.", "Primero, a favor está que el esfuerzo es poco: la ciudad paga la mitad de los costos."),
        L("m2", "Herr Keller", "Dagegen lässt sich einwenden, dass die andere Hälfte immer noch zweitausend Euro ist. Wer pflegt den Garten?", "Se puede objetar que la otra mitad sigue siendo dos mil euros. ¿Quién cuida el jardín?"),
        L("m", "Herr Weber", "Man darf dabei nicht außer Acht lassen, dass es genug Freiwillige gibt. Zwölf haben sich gemeldet.", "No hay que perder de vista que hay suficientes voluntarios. Doce se anotaron."),
        L("m2", "Herr Keller", "Zwölf! Das überzeugt mich nicht. Im Sommer sind es dann drei, und im Herbst keiner.", "¡Doce! Eso no me convence. En verano serán tres y en otoño ninguno."),
        L("f", "Verwalterin", "Entscheidend ist letztlich, ob alle Beteiligten zustimmen. Ich stimme zu, sofern es einen Pflegeplan gibt.", "Lo decisivo es, al final, si todos los implicados están de acuerdo. Yo estoy de acuerdo siempre que haya un plan de cuidado."),
        L("m", "Herr Weber", "Den schreibe ich bis Freitag.", "Ese lo escribo hasta el viernes."),
      ],
      questions: [
        c("¿Qué se vota hoy?", ["El jardín en el techo", "Un ascensor", "La calefacción", "Un cambio de administrador"], "«Garten auf dem Dach»."),
        c("¿Cuánto paga la ciudad?", ["La mitad", "Todo", "Un cuarto", "Nada"], "«die Hälfte der Kosten»."),
        fi("¿Cuántos voluntarios se anotaron?", ["12", "zwölf"], "«Zwölf haben sich gemeldet»."),
        c("¿Qué teme Herr Keller?", ["Que en otoño no quede ningún voluntario", "Que sea muy caro", "Que moleste el ruido", "Que se caiga el techo"], "«im Herbst keiner»."),
        c("¿Bajo qué condición acepta la administradora?", ["Que haya un plan de cuidado", "Que pague la ciudad todo", "Que se vote dos veces", "Que haya menos voluntarios"], "«sofern es einen Pflegeplan gibt»."),
      ],
    },
  },
  {
    id: "c1-medien-interview", level: "C1", kind: "monolog", emoji: "🗞️", topic: "Reflexión: cómo leer las noticias",
    dialogue: {
      title: "Quellen prüfen", setting: "Un periodista explica cómo verifica una noticia",
      lines: [
        L("m", "Herr Weber", "Falschmeldungen verbreiten sich im Internet rasend schnell. Deshalb vergleiche ich, bevor ich etwas schreibe, mindestens zwei Quellen.", "Las noticias falsas se difunden rapidísimo en internet. Por eso, antes de escribir, comparo al menos dos fuentes."),
        L("m", "Herr Weber", "Entscheidend ist die Glaubwürdigkeit der Quelle. Eine Schlagzeile verspricht oft mehr, als der Artikel hält, weil sie gelesen werden muss.", "Lo decisivo es la credibilidad de la fuente. Un titular suele prometer más de lo que el artículo cumple, porque tiene que ser leído."),
        L("m", "Herr Weber", "Der Algorithmus zeigt uns vor allem, was wir ohnehin mögen. So entsteht das Gefühl, alle hätten dieselbe Meinung wie wir.", "El algoritmo nos muestra sobre todo lo que ya nos gusta. Así surge la sensación de que todos piensan como nosotros."),
        L("m", "Herr Weber", "Es besteht die Gefahr, dass sich Falschmeldungen schneller verbreiten als Fakten. Wer Quellen prüft, lässt sich nicht so leicht täuschen.", "Existe el peligro de que las noticias falsas se difundan más rápido que los hechos. Quien verifica las fuentes no se deja engañar tan fácil."),
        L("m", "Herr Weber", "Meiner Ansicht nach sollten die Plattformen für Inhalte haften, allerdings mit Vorsicht. Sonst ist am Ende die Pressefreiheit eingeschränkt.", "En mi opinión las plataformas deberían responder por los contenidos, aunque con cautela. Si no, al final se restringe la libertad de prensa."),
      ],
      questions: [
        fi("¿Cuántas fuentes compara como mínimo?", ["2", "zwei"], "«mindestens zwei Quellen»."),
        c("¿Qué es lo decisivo al evaluar una fuente?", ["Su credibilidad", "Su antigüedad", "Su precio", "Su popularidad"], "«Glaubwürdigkeit der Quelle»."),
        c("¿Qué hace el algoritmo?", ["Muestra lo que ya nos gusta", "Elimina noticias falsas", "Ordena por fecha", "Traduce"], "«was wir ohnehin mögen»."),
        tf("Según el periodista, los hechos se difunden más rápido que las noticias falsas.", false, "«Falschmeldungen schneller verbreiten als Fakten»."),
        c("¿Qué opina de la responsabilidad de las plataformas?", ["Que respondan, pero con cautela", "Que no respondan", "Que se prohíban", "Que decida el lector"], "«haften, allerdings mit Vorsicht»."),
      ],
    },
  },
  {
    id: "c1-gutachten-team", level: "C1", kind: "dreier", emoji: "🧪", topic: "Análisis de un estudio entre colegas",
    dialogue: {
      title: "Die Auswertung", setting: "Tres investigadores discuten los resultados de un estudio",
      lines: [
        L("f", "Dr. Lang", "Also, die Ergebnisse sind da. Entgegen der Erwartung ist die Zahl der Teilnehmer gesunken, insbesondere bei den jungen Leuten.", "Bien, llegaron los resultados. Contrario a lo esperado, bajó la cantidad de participantes, sobre todo entre los jóvenes."),
        L("m", "Dr. Roth", "Die Mieten sind gestiegen, demnach ist das eigentlich logisch. Man kann daraus schließen, dass sich viele den Umzug nicht leisten konnten.", "Los alquileres subieron, por lo tanto es en realidad lógico. Se puede concluir que muchos no pudieron costearse la mudanza."),
        L("f2", "Dr. Klein", "Ich stimme dem nur bedingt zu. Die Daten weisen darauf hin, aber beweisen es nicht. Wir müssten eine zweite Stadt untersuchen.", "Estoy de acuerdo solo en parte. Los datos lo sugieren pero no lo prueban. Tendríamos que estudiar una segunda ciudad."),
        L("f", "Dr. Lang", "Zugegeben, das Argument greift zu kurz, wenn wir nur eine Stadt betrachten. Aber die Zeit reicht nicht.", "Es verdad que el argumento se queda corto si solo miramos una ciudad. Pero el tiempo no alcanza."),
        L("m", "Dr. Roth", "Dann schreiben wir es vorsichtig: Der Studie zufolge sind die Zahlen gesunken, und es lässt sich vermuten, dass die Mieten eine Rolle spielen.", "Entonces lo escribimos con cautela: según el estudio, las cifras bajaron y se puede suponer que los alquileres influyen."),
        L("f2", "Dr. Klein", "Einverstanden. Und im Ausblick nennen wir die zweite Stadt als nächsten Schritt.", "De acuerdo. Y en las perspectivas mencionamos la segunda ciudad como próximo paso."),
        L("f", "Dr. Lang", "Gut. Ich schicke den Entwurf bis Freitag.", "Bien. Mando el borrador hasta el viernes."),
      ],
      questions: [
        c("¿Qué resultado inesperado hubo?", ["Bajó la cantidad de participantes", "Subió la cantidad", "No hubo datos", "Hubo errores"], "«die Zahl der Teilnehmer gesunken»."),
        c("¿En qué grupo fue más marcado?", ["Los jóvenes", "Los mayores", "Los extranjeros", "Los estudiantes de medicina"], "«insbesondere bei den jungen Leuten»."),
        c("¿Qué propone Dr. Klein?", ["Estudiar una segunda ciudad", "Cancelar el estudio", "Cambiar el método", "Pedir más dinero"], "«eine zweite Stadt untersuchen»."),
        tf("Los datos prueban de forma definitiva la causa.", false, "«weisen darauf hin, aber beweisen es nicht»."),
        c("¿Cómo redactan la conclusión?", ["Con cautela, como suposición", "Como hecho comprobado", "Sin conclusión", "Con una pregunta"], "«es lässt sich vermuten»."),
      ],
    },
  },
];
