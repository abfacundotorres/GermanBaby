// B2: renuncia laboral, IA y datos, consumo responsable, propuesta de proyecto.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("kuendigung-b2", "Renunciar con elegancia", "👋", "B2", "Comunicar una renuncia con respeto y organizar el traspaso.", [
    lesson("b2-ku-abschied", "Despedirse del puesto", "Decir que te vas y ordenar la transición.", "📤", [
      v("Ich habe mich entschieden, die Firma zu verlassen.", "Decidí dejar la empresa.", "🚪", "Ich habe mich entschieden, die Firma zu verlassen. Es war ein langer Prozess.", "Decidí dejar la empresa. Fue un proceso largo."),
      v("Ich möchte meinen Vertrag zum Monatsende kündigen.", "Quiero rescindir mi contrato a fin de mes.", "📅", "Ich möchte meinen Vertrag zum Monatsende kündigen. Das Schreiben liegt bei.", "Quiero rescindir mi contrato a fin de mes. La carta está adjunta."),
      v("Die Entscheidung ist mir nicht leichtgefallen.", "La decisión no me resultó fácil.", "😔", "Die Entscheidung ist mir nicht leichtgefallen. Ich habe hier viel gelernt.", "La decisión no me resultó fácil. Aprendí mucho aquí."),
      v("Ich bedanke mich für die gute Zusammenarbeit.", "Agradezco la buena colaboración.", "🙏", "Ich bedanke mich für die gute Zusammenarbeit. Das Team war großartig.", "Agradezco la buena colaboración. El equipo fue excelente."),
      v("Ich würde gern die Übergabe sorgfältig regeln.", "Me gustaría ordenar el traspaso con cuidado.", "📦", "Ich würde gern die Übergabe sorgfältig regeln. Dafür brauche ich zwei Wochen.", "Me gustaría ordenar el traspaso con cuidado. Para eso necesito dos semanas."),
      v("Ich bin offen für ein Abschlussgespräch.", "Estoy abierto a una charla de cierre.", "💬", "Ich bin offen für ein Abschlussgespräch. Dabei gebe ich gern Feedback.", "Estoy abierto a una charla de cierre. Ahí doy gustoso mi opinión."),
    ], [
      cz("Ich habe mich entschieden, die Firma zu ___.", "Decidí dejar la empresa.", ["verlassen", "verkaufen", "verlieren", "versuchen"], "verlassen", "Irse."),
      cz("Die Entscheidung ist mir nicht ___.", "La decisión no me resultó fácil.", ["leichtgefallen", "eingefallen", "aufgefallen", "ausgefallen"], "leichtgefallen", "«leichtfallen»."),
      cz("Ich bedanke mich für die gute ___.", "Agradezco la buena colaboración.", ["Zusammenarbeit", "Gabel", "Jacke", "Straße"], "Zusammenarbeit", "Trabajo conjunto."),
      cz("Ich möchte die ___ sorgfältig regeln.", "Quiero ordenar el traspaso con cuidado.", ["Übergabe", "Tomate", "Wolke", "Brille"], "Übergabe", "Entregar tareas."),
      { kind: "build", es: "La decisión no me resultó fácil", answer: "Die Entscheidung ist mir nicht leichtgefallen", extra: ["Der", "sind", "schwergefallen"] },
      { kind: "write", es: "Decí que querés rescindir el contrato a fin de mes.", references: ["Ich möchte meinen Vertrag zum Monatsende kündigen", "Ich kündige meinen Vertrag zum Monatsende"] },
      { kind: "dictation", de: "Ich bedanke mich für die gute Zusammenarbeit", es: "Agradezco la buena colaboración" },
      { kind: "speak", de: "Ich bin offen für ein Abschlussgespräch", es: "Estoy abierto a una charla de cierre" },
    ], "En la oficina de la jefa", "Un empleado comunica su renuncia", [
      ["m", "Herr Said", "Ich habe mich entschieden, die Firma zu verlassen. Die Entscheidung ist mir nicht leichtgefallen.", "Decidí dejar la empresa. La decisión no me resultó fácil."],
      ["f", "Frau Dietz", "Das überrascht mich. Warum jetzt?", "Eso me sorprende. ¿Por qué ahora?"],
      ["m", "Herr Said", "Ich möchte mich weiterentwickeln. Ich bedanke mich für die gute Zusammenarbeit.", "Quiero desarrollarme más. Agradezco la buena colaboración."],
      ["f", "Frau Dietz", "Dann regeln wir die Übergabe sorgfältig.", "Entonces ordenamos el traspaso con cuidado."],
    ], [
      ch("¿Qué comunica Herr Said?", ["Que deja la empresa", "Que se enferma", "Que se casa", "Que pide aumento"], "«die Firma zu verlassen»"),
      ch("¿Cómo fue la decisión?", ["Difícil", "Fácil", "Rápida", "Obligada"], "«nicht leichtgefallen»"),
      tf("Frau Dietz se enoja y corta la charla.", false, "«regeln wir die Übergabe»"),
    ], ["Una renuncia B2 combina tres movimientos: decir la decisión, agradecer y ofrecer un traspaso ordenado."], []),
  ], "Sos un/a jefe/a alemán/a. Tratás de usted. Escuchás la renuncia del usuario, preguntás por los motivos y acordás cómo hacer el traspaso.", "Guten Tag! Sie wollten mit mir sprechen?", "¡Buen día! ¿Quería hablar conmigo?"),

  unit("ki-ethik-b2", "IA y protección de datos", "🤖", "B2", "Debatir riesgos y reglas de la tecnología con argumentos.", [
    lesson("b2-ki-regeln", "Chances y riesgos", "Argumentar sobre IA, datos y responsabilidad.", "⚖️", [
      v("Künstliche Intelligenz verändert die Arbeitswelt.", "La inteligencia artificial cambia el mundo laboral.", "🤖", "Künstliche Intelligenz verändert die Arbeitswelt. Viele Berufe passen sich an.", "La inteligencia artificial cambia el mundo laboral. Muchos oficios se adaptan."),
      v("Die Technologie birgt Chancen und Risiken.", "La tecnología encierra oportunidades y riesgos.", "⚖️", "Die Technologie birgt Chancen und Risiken. Man sollte beides sehen.", "La tecnología encierra oportunidades y riesgos. Hay que ver ambos."),
      v("Der Datenschutz wird häufig vernachlässigt.", "La protección de datos suele descuidarse.", "🔒", "Der Datenschutz wird häufig vernachlässigt. Das ist gefährlich.", "La protección de datos suele descuidarse. Es peligroso."),
      v("Es stellt sich die Frage, wer dafür haftet.", "Surge la pregunta de quién responde por eso.", "❓", "Es stellt sich die Frage, wer dafür haftet. Das ist rechtlich offen.", "Surge la pregunta de quién responde por eso. Legalmente está abierto."),
      v("Wir sollten klare Regeln einführen.", "Deberíamos introducir reglas claras.", "📏", "Wir sollten klare Regeln einführen. Sonst fehlt die Kontrolle.", "Deberíamos introducir reglas claras. Si no, falta el control."),
      v("Das Vertrauen der Nutzer steht auf dem Spiel.", "La confianza de los usuarios está en juego.", "🤝", "Das Vertrauen der Nutzer steht auf dem Spiel. Fehler kosten Ansehen.", "La confianza de los usuarios está en juego. Los errores cuestan reputación."),
    ], [
      cz("Künstliche Intelligenz ___ die Arbeitswelt.", "La inteligencia artificial cambia el mundo laboral.", ["verändert", "isst", "wäscht", "kauft"], "verändert", "Cambiar."),
      cz("Die Technologie ___ Chancen und Risiken.", "La tecnología encierra oportunidades y riesgos.", ["birgt", "isst", "liest", "kocht"], "birgt", "«bergen»."),
      cz("Der ___ wird häufig vernachlässigt.", "La protección de datos suele descuidarse.", ["Datenschutz", "Teller", "Garten", "Kuchen"], "Datenschutz", "Privacidad."),
      cz("Das Vertrauen der Nutzer steht auf dem ___.", "La confianza de los usuarios está en juego.", ["Spiel", "Tisch", "Dach", "Weg"], "Spiel", "Expresión fija."),
      { kind: "build", es: "Deberíamos introducir reglas claras", answer: "Wir sollten klare Regeln einführen", extra: ["Ihr", "sollen", "alte"] },
      { kind: "write", es: "Decí que surge la pregunta de quién responde.", references: ["Es stellt sich die Frage, wer dafür haftet", "Es stellt sich die Frage, wer haftet"] },
      { kind: "dictation", de: "Die Technologie birgt Chancen und Risiken", es: "La tecnología encierra oportunidades y riesgos" },
      { kind: "speak", de: "Der Datenschutz wird häufig vernachlässigt", es: "La protección de datos suele descuidarse" },
    ], "En un panel", "Dos expertos debaten", [
      ["f", "Dr. Lenz", "Künstliche Intelligenz verändert die Arbeitswelt. Die Technologie birgt Chancen und Risiken.", "La inteligencia artificial cambia el mundo laboral. La tecnología encierra oportunidades y riesgos."],
      ["m", "Herr Roth", "Der Datenschutz wird häufig vernachlässigt. Es stellt sich die Frage, wer dafür haftet.", "La protección de datos suele descuidarse. Surge la pregunta de quién responde por eso."],
      ["f", "Dr. Lenz", "Wir sollten klare Regeln einführen.", "Deberíamos introducir reglas claras."],
      ["m", "Herr Roth", "Ja, sonst steht das Vertrauen der Nutzer auf dem Spiel.", "Sí, si no la confianza de los usuarios está en juego."],
    ], [
      ch("¿Qué cambia la IA?", ["El mundo laboral", "El clima", "El idioma", "El transporte"], "«Arbeitswelt»"),
      ch("¿Qué se descuida?", ["La protección de datos", "El precio", "El diseño", "La velocidad"], "«Datenschutz»"),
      tf("Ambos piden reglas claras.", true, "«klare Regeln»"),
    ], ["En debates de tecnología B2 se alternan «Chancen» y «Risiken» y se pide regulación."], []),
  ], "Sos un/a experto/a alemán/a en tecnología. Tratás de usted. Debatís con el usuario sobre IA y protección de datos: planteás oportunidades, riesgos y pedís su opinión.", "Guten Tag! Wie sehen Sie die Rolle der künstlichen Intelligenz?", "¡Buen día! ¿Cómo ve usted el papel de la inteligencia artificial?"),

  unit("konsum-b2", "Consumo responsable", "🛒", "B2", "Analizar hábitos de consumo y su impacto.", [
    lesson("b2-ko-konsum", "Comprar con criterio", "Hablar de calidad, precio y huella ambiental.", "♻️", [
      v("Der Konsum hat in den letzten Jahren stark zugenommen.", "El consumo aumentó mucho en los últimos años.", "📈", "Der Konsum hat in den letzten Jahren stark zugenommen. Die Müllmenge auch.", "El consumo aumentó mucho en los últimos años. La cantidad de basura también."),
      v("Immer mehr Menschen achten auf Nachhaltigkeit.", "Cada vez más personas prestan atención a la sostenibilidad.", "🌱", "Immer mehr Menschen achten auf Nachhaltigkeit. Sie kaufen regional.", "Cada vez más personas prestan atención a la sostenibilidad. Compran productos regionales."),
      v("Billige Produkte haben oft versteckte Kosten.", "Los productos baratos suelen tener costos ocultos.", "💸", "Billige Produkte haben oft versteckte Kosten. Sie gehen schnell kaputt.", "Los productos baratos suelen tener costos ocultos. Se rompen rápido."),
      v("Die Wegwerfmentalität belastet die Umwelt.", "La mentalidad descartable perjudica el ambiente.", "🗑️", "Die Wegwerfmentalität belastet die Umwelt. Das muss sich ändern.", "La mentalidad descartable perjudica el ambiente. Eso tiene que cambiar."),
      v("Es lohnt sich, auf Qualität zu achten.", "Vale la pena fijarse en la calidad.", "⭐", "Es lohnt sich, auf Qualität zu achten. Gute Dinge halten länger.", "Vale la pena fijarse en la calidad. Las cosas buenas duran más."),
      v("Das Angebot hat sich deutlich erweitert.", "La oferta se amplió claramente.", "🏪", "Das Angebot hat sich deutlich erweitert. Die Auswahl ist riesig.", "La oferta se amplió claramente. La selección es enorme."),
    ], [
      cz("Der Konsum hat stark ___.", "El consumo aumentó mucho.", ["zugenommen", "abgenommen", "mitgenommen", "ausgenommen"], "zugenommen", "Subir."),
      cz("Immer mehr Menschen ___ auf Nachhaltigkeit.", "Cada vez más personas prestan atención a la sostenibilidad.", ["achten", "essen", "tanzen", "waschen"], "achten", "«achten auf»."),
      cz("Billige Produkte haben oft versteckte ___.", "Los productos baratos suelen tener costos ocultos.", ["Kosten", "Hunde", "Wolken", "Stühle"], "Kosten", "Precio real."),
      cz("Es ___ sich, auf Qualität zu achten.", "Vale la pena fijarse en la calidad.", ["lohnt", "isst", "liest", "kocht"], "lohnt", "«sich lohnen»."),
      { kind: "build", es: "La mentalidad descartable perjudica el ambiente", answer: "Die Wegwerfmentalität belastet die Umwelt", extra: ["Der", "belasten", "Luft"] },
      { kind: "write", es: "Decí que vale la pena fijarse en la calidad.", references: ["Es lohnt sich, auf Qualität zu achten", "Es lohnt sich, auf die Qualität zu achten"] },
      { kind: "dictation", de: "Das Angebot hat sich deutlich erweitert", es: "La oferta se amplió claramente" },
      { kind: "speak", de: "Billige Produkte haben oft versteckte Kosten", es: "Los productos baratos suelen tener costos ocultos" },
    ], "En una radio", "Dos invitados conversan", [
      ["f", "Frau Beck", "Der Konsum hat in den letzten Jahren stark zugenommen. Das Angebot hat sich deutlich erweitert.", "El consumo aumentó mucho en los últimos años. La oferta se amplió claramente."],
      ["m", "Herr Said", "Billige Produkte haben oft versteckte Kosten. Die Wegwerfmentalität belastet die Umwelt.", "Los productos baratos suelen tener costos ocultos. La mentalidad descartable perjudica el ambiente."],
      ["f", "Frau Beck", "Immer mehr Menschen achten auf Nachhaltigkeit.", "Cada vez más personas prestan atención a la sostenibilidad."],
      ["m", "Herr Said", "Es lohnt sich, auf Qualität zu achten.", "Vale la pena fijarse en la calidad."],
    ], [
      ch("¿Qué aumentó?", ["El consumo", "El desempleo", "El frío", "El tráfico aéreo"], "«Konsum»"),
      ch("¿Qué tienen los productos baratos?", ["Costos ocultos", "Mejor calidad", "Garantía larga", "Nada"], "«versteckte Kosten»"),
      tf("Ambos desaconsejan fijarse en la calidad.", false, "«Es lohnt sich»"),
    ], ["«Es lohnt sich, … zu + Infinitiv» es una forma muy común de argumentar a favor de algo."], []),
  ], "Sos un/a periodista alemán/a de un programa de consumo. Tratás de usted. Preguntás al usuario cómo compra, qué opina de lo barato y de lo sostenible.", "Guten Abend! Worauf achten Sie beim Einkaufen?", "¡Buenas noches! ¿A qué presta atención al comprar?"),

  unit("konzept-b2", "Presentar una propuesta", "📋", "B2", "Exponer un proyecto por fases, con costos y beneficios.", [
    lesson("b2-kz-konzept", "Estructurar un plan", "Describir fases, costos y riesgos de un proyecto.", "🗂️", [
      v("Ich möchte meinen Standpunkt darlegen.", "Quiero exponer mi punto de vista.", "🎤", "Ich möchte meinen Standpunkt darlegen. Dafür brauche ich fünf Minuten.", "Quiero exponer mi punto de vista. Para eso necesito cinco minutos."),
      v("Das Konzept sieht drei Phasen vor.", "El concepto prevé tres fases.", "3️⃣", "Das Konzept sieht drei Phasen vor. Jede dauert einen Monat.", "El concepto prevé tres fases. Cada una dura un mes."),
      v("In der ersten Phase analysieren wir den Bedarf.", "En la primera fase analizamos la necesidad.", "🔍", "In der ersten Phase analysieren wir den Bedarf. Danach planen wir.", "En la primera fase analizamos la necesidad. Después planificamos."),
      v("Die Umsetzung erfolgt schrittweise.", "La implementación se hace paso a paso.", "🪜", "Die Umsetzung erfolgt schrittweise. So bleibt das Risiko klein.", "La implementación se hace paso a paso. Así el riesgo es pequeño."),
      v("Die Kosten belaufen sich auf etwa zehntausend Euro.", "Los costos ascienden a unos diez mil euros.", "💶", "Die Kosten belaufen sich auf etwa zehntausend Euro. Das ist realistisch.", "Los costos ascienden a unos diez mil euros. Es realista."),
      v("Der Nutzen überwiegt den Aufwand.", "El beneficio supera el esfuerzo.", "⚖️", "Der Nutzen überwiegt den Aufwand. Das zeigt die Rechnung.", "El beneficio supera el esfuerzo. Lo muestra el cálculo."),
    ], [
      cz("Ich möchte meinen Standpunkt ___.", "Quiero exponer mi punto de vista.", ["darlegen", "vergessen", "verlieren", "verbrennen"], "darlegen", "Exponer."),
      cz("Das Konzept ___ drei Phasen vor.", "El concepto prevé tres fases.", ["sieht", "isst", "geht", "kocht"], "sieht", "«vorsehen»."),
      cz("Die Umsetzung erfolgt ___.", "La implementación se hace paso a paso.", ["schrittweise", "gestern", "leise", "blau"], "schrittweise", "Poco a poco."),
      cz("Der Nutzen ___ den Aufwand.", "El beneficio supera el esfuerzo.", ["überwiegt", "isst", "liest", "kocht"], "überwiegt", "Pesa más."),
      { kind: "build", es: "Los costos ascienden a unos diez mil euros", answer: "Die Kosten belaufen sich auf etwa zehntausend Euro", extra: ["Der", "beläuft", "hundert"] },
      { kind: "write", es: "Decí que el concepto prevé tres fases.", references: ["Das Konzept sieht drei Phasen vor", "Das Konzept sieht drei Phasen vor."] },
      { kind: "dictation", de: "In der ersten Phase analysieren wir den Bedarf", es: "En la primera fase analizamos la necesidad" },
      { kind: "speak", de: "Der Nutzen überwiegt den Aufwand", es: "El beneficio supera el esfuerzo" },
    ], "En una presentación", "Una gerente presenta ante un directivo", [
      ["f", "Frau Dietz", "Das Konzept sieht drei Phasen vor. In der ersten Phase analysieren wir den Bedarf.", "El concepto prevé tres fases. En la primera fase analizamos la necesidad."],
      ["m", "Herr Neumann", "Und die Kosten?", "¿Y los costos?"],
      ["f", "Frau Dietz", "Sie belaufen sich auf etwa zehntausend Euro. Die Umsetzung erfolgt schrittweise.", "Ascienden a unos diez mil euros. La implementación se hace paso a paso."],
      ["m", "Herr Neumann", "Der Nutzen überwiegt den Aufwand. Das überzeugt mich.", "El beneficio supera el esfuerzo. Eso me convence."],
    ], [
      ch("¿Cuántas fases prevé el concepto?", ["Tres", "Una", "Diez", "Ninguna"], "«drei Phasen»"),
      ch("¿Cuánto cuesta aproximadamente?", ["Diez mil euros", "Mil euros", "Cien euros", "Un millón"], "«zehntausend»"),
      tf("Herr Neumann queda convencido.", true, "«überzeugt mich»"),
    ], ["Un buen concepto B2 nombra fases, costos y un balance entre beneficio y esfuerzo."], []),
  ], "Sos un/a directivo/a alemán/a. Tratás de usted. Escuchás la propuesta del usuario, preguntás por fases, costos y riesgos y evaluás si el beneficio supera el esfuerzo.", "Guten Tag! Stellen Sie mir bitte Ihr Konzept vor.", "¡Buen día! Preséntame su concepto, por favor."),
];

const R: Record<string, Lesson> = {
  "kuendigung-b2": reading("Ein Abschied mit Respekt", "Leer sobre una renuncia.", [], [], "Im Büro der Chefin",
    ["Herr Said hat sich entschieden, die Firma zu verlassen. Die Entscheidung ist ihm nicht leichtgefallen. Er möchte seinen Vertrag zum Monatsende kündigen und spricht mit Frau Dietz. Er bedankt sich für die gute Zusammenarbeit.", "Frau Dietz ist überrascht, bleibt aber ruhig. Sie bittet ihn, die Übergabe sorgfältig zu regeln. Seine Aufgaben übernimmt vorerst eine Kollegin. Herr Said ist offen für ein Abschlussgespräch und will ehrliches Feedback geben."],
    ["El señor Said decidió dejar la empresa. La decisión no le resultó fácil. Quiere rescindir su contrato a fin de mes y habla con la señora Dietz. Agradece la buena colaboración.", "La señora Dietz se sorprende, pero mantiene la calma. Le pide que ordene el traspaso con cuidado. Sus tareas las asume por ahora una colega. El señor Said está abierto a una charla de cierre y quiere dar su opinión sincera."],
    [{ type: "choice", q: "¿Qué decidió Herr Said?", options: ["Dejar la empresa", "Pedir un aumento", "Cambiar de área", "Tomar vacaciones"], answer: "Dejar la empresa", why: "«die Firma zu verlassen»" },
     { type: "choice", q: "¿Cuándo termina su contrato?", options: ["A fin de mes", "Mañana", "A fin de año", "Nunca"], answer: "A fin de mes", why: "«zum Monatsende»" },
     { type: "choice", q: "¿Qué pide Frau Dietz?", options: ["Un traspaso cuidadoso", "Que se quede", "Una carta", "Que no avise"], answer: "Un traspaso cuidadoso", why: "«Übergabe sorgfältig»" },
     { type: "tf", q: "Frau Dietz grita.", answer: false, why: "«bleibt aber ruhig»" },
     { type: "tf", q: "Una colega asume sus tareas por ahora.", answer: true, why: "«übernimmt vorerst eine Kollegin»" },
     { type: "tf", q: "Herr Said rechaza la charla de cierre.", answer: false, why: "«offen für ein Abschlussgespräch»" }]),
  "ki-ethik-b2": reading("Chancen und Risiken", "Leer sobre un debate de IA.", [], [], "Ein Podiumsgespräch",
    ["Künstliche Intelligenz verändert die Arbeitswelt. Dr. Lenz sagt, die Technologie berge Chancen und Risiken. Viele Berufe passen sich an, andere verschwinden. Herr Roth warnt: Der Datenschutz wird häufig vernachlässigt.", "Es stellt sich die Frage, wer dafür haftet, wenn etwas schiefgeht. Beide meinen, man sollte klare Regeln einführen. Sonst steht das Vertrauen der Nutzer auf dem Spiel. Das Publikum applaudiert."],
    ["La inteligencia artificial cambia el mundo laboral. La doctora Lenz dice que la tecnología encierra oportunidades y riesgos. Muchos oficios se adaptan y otros desaparecen. El señor Roth advierte: la protección de datos suele descuidarse.", "Surge la pregunta de quién responde si algo sale mal. Ambos opinan que habría que introducir reglas claras. Si no, la confianza de los usuarios está en juego. El público aplaude."],
    [{ type: "choice", q: "¿Qué cambia la IA?", options: ["El mundo laboral", "El clima", "La moda", "La comida"], answer: "El mundo laboral", why: "«Arbeitswelt»" },
     { type: "choice", q: "¿Qué advierte Herr Roth?", options: ["Que se descuida la protección de datos", "Que todo es perfecto", "Que no hay riesgos", "Que cae el precio"], answer: "Que se descuida la protección de datos", why: "«Datenschutz … vernachlässigt»" },
     { type: "choice", q: "¿Qué piden ambos?", options: ["Reglas claras", "Menos tecnología", "Más publicidad", "Nada"], answer: "Reglas claras", why: "«klare Regeln»" },
     { type: "tf", q: "Para Dr. Lenz solo hay riesgos.", answer: false, why: "«Chancen und Risiken»" },
     { type: "tf", q: "La confianza de los usuarios está en juego.", answer: true, why: "«auf dem Spiel»" },
     { type: "tf", q: "El público aplaude.", answer: true, why: "«applaudiert»" }]),
  "konsum-b2": reading("Weniger, aber besser", "Leer sobre consumo responsable.", [], [], "Eine Sendung über Konsum",
    ["Der Konsum hat in den letzten Jahren stark zugenommen, und das Angebot hat sich deutlich erweitert. Gleichzeitig achten immer mehr Menschen auf Nachhaltigkeit. Billige Produkte haben oft versteckte Kosten: Sie gehen schnell kaputt.", "Die Wegwerfmentalität belastet die Umwelt, sagt Herr Said. Frau Beck stimmt zu. Es lohnt sich, auf Qualität zu achten, denn gute Dinge halten länger. Am Ende kaufen beide lieber weniger, aber besser."],
    ["El consumo aumentó mucho en los últimos años y la oferta se amplió claramente. Al mismo tiempo cada vez más personas prestan atención a la sostenibilidad. Los productos baratos suelen tener costos ocultos: se rompen rápido.", "La mentalidad descartable perjudica el ambiente, dice el señor Said. La señora Beck está de acuerdo. Vale la pena fijarse en la calidad, porque las cosas buenas duran más. Al final ambos prefieren comprar menos, pero mejor."],
    [{ type: "choice", q: "¿Qué aumentó en los últimos años?", options: ["El consumo", "El frío", "El desempleo", "El silencio"], answer: "El consumo", why: "«Konsum … zugenommen»" },
     { type: "choice", q: "¿Qué tienen los productos baratos?", options: ["Costos ocultos", "Más garantía", "Mejor calidad", "Nada"], answer: "Costos ocultos", why: "«versteckte Kosten»" },
     { type: "choice", q: "¿Qué prefieren al final?", options: ["Comprar menos pero mejor", "Comprar más", "No comprar", "Comprar barato"], answer: "Comprar menos pero mejor", why: "«weniger, aber besser»" },
     { type: "tf", q: "La mentalidad descartable ayuda al ambiente.", answer: false, why: "«belastet die Umwelt»" },
     { type: "tf", q: "Hay más gente atenta a la sostenibilidad.", answer: true, why: "«immer mehr Menschen»" },
     { type: "tf", q: "Las cosas buenas duran menos.", answer: false, why: "«halten länger»" }]),
  "konzept-b2": reading("Der Plan in drei Phasen", "Leer sobre una propuesta de proyecto.", [], [], "Die Präsentation",
    ["Frau Dietz stellt Herrn Neumann ihr Konzept vor. Es sieht drei Phasen vor. In der ersten Phase analysiert das Team den Bedarf, danach folgt die Planung. Die Umsetzung erfolgt schrittweise, damit das Risiko klein bleibt.", "Die Kosten belaufen sich auf etwa zehntausend Euro. Herr Neumann fragt nach dem Nutzen. Frau Dietz zeigt eine Rechnung: Der Nutzen überwiegt den Aufwand. Herr Neumann ist überzeugt und gibt grünes Licht."],
    ["La señora Dietz presenta su concepto al señor Neumann. Prevé tres fases. En la primera fase el equipo analiza la necesidad, después viene la planificación. La implementación se hace paso a paso para que el riesgo se mantenga pequeño.", "Los costos ascienden a unos diez mil euros. El señor Neumann pregunta por el beneficio. La señora Dietz muestra un cálculo: el beneficio supera el esfuerzo. El señor Neumann queda convencido y da luz verde."],
    [{ type: "choice", q: "¿Cuántas fases tiene el concepto?", options: ["Tres", "Una", "Diez", "Ninguna"], answer: "Tres", why: "«drei Phasen»" },
     { type: "choice", q: "¿Cuánto cuesta aproximadamente?", options: ["Diez mil euros", "Mil euros", "Cien euros", "Un millón"], answer: "Diez mil euros", why: "«zehntausend Euro»" },
     { type: "choice", q: "¿Qué decide Herr Neumann?", options: ["Aprobar el proyecto", "Rechazarlo", "Postergarlo", "Cambiarlo"], answer: "Aprobar el proyecto", why: "«grünes Licht»" },
     { type: "tf", q: "La implementación se hace de una sola vez.", answer: false, why: "«schrittweise»" },
     { type: "tf", q: "En la primera fase se analiza la necesidad.", answer: true, why: "«analysiert … den Bedarf»" },
     { type: "tf", q: "El beneficio no supera el esfuerzo.", answer: false, why: "«Nutzen überwiegt»" }]),
};

const P: Record<string, Lesson> = {
  "kuendigung-b2": practice("renuncia", "Repasar renuncia y traspaso con situaciones nuevas.", [
    pcz("Ich habe mich entschieden, die Firma zu ___.", "Decidí dejar la empresa.", ["verlassen", "verkaufen", "verlieren", "versuchen"], "verlassen", "Irse."),
    pcz("Ich bedanke mich für die gute ___.", "Agradezco la buena colaboración.", ["Zusammenarbeit", "Gabel", "Jacke", "Straße"], "Zusammenarbeit", "Trabajo conjunto."),
    pcz("Ich möchte die ___ sorgfältig regeln.", "Quiero ordenar el traspaso con cuidado.", ["Übergabe", "Tomate", "Wolke", "Brille"], "Übergabe", "Entregar tareas."),
    qz("¿Qué significa «kündigen»?", ["rescindir un contrato", "empezar", "firmar", "olvidar"], "rescindir un contrato", "Terminar el vínculo."),
    { kind: "build", es: "Estoy abierto a una charla de cierre", answer: "Ich bin offen für ein Abschlussgespräch", extra: ["Du", "bist", "Anfang"] },
    { kind: "write", es: "Decí que la decisión no te resultó fácil.", references: ["Die Entscheidung ist mir nicht leichtgefallen", "Die Entscheidung ist mir nicht leicht gefallen"] },
    { kind: "dictation", de: "Ich möchte meinen Vertrag zum Monatsende kündigen", es: "Quiero rescindir mi contrato a fin de mes" },
    { kind: "speak", de: "Ich würde gern die Übergabe sorgfältig regeln", es: "Me gustaría ordenar el traspaso con cuidado" },
  ], "En la reunión de despedida", "Una empleada y su jefe", [
    ["f", "Frau Lenz", "Ich habe mich entschieden, die Firma zu verlassen. Ich bedanke mich für die gute Zusammenarbeit.", "Decidí dejar la empresa. Agradezco la buena colaboración."],
    ["m", "Herr Roth", "Das bedauere ich sehr. Wie regeln wir die Übergabe?", "Lo lamento mucho. ¿Cómo ordenamos el traspaso?"],
    ["f", "Frau Lenz", "Ich würde gern die Übergabe sorgfältig regeln. Dafür bleibe ich einen Monat.", "Me gustaría ordenar el traspaso con cuidado. Para eso me quedo un mes."],
    ["m", "Herr Roth", "Das ist sehr fair. Danke.", "Es muy justo. Gracias."],
  ], [
    ch("¿Qué decide Frau Lenz?", ["Dejar la empresa", "Pedir licencia", "Mudarse", "Cambiar de área"], "«die Firma zu verlassen»"),
    ch("¿Cuánto tiempo se queda?", ["Un mes", "Un día", "Un año", "Nada"], "«einen Monat»"),
    tf("Herr Roth cree que la propuesta es injusta.", false, "«sehr fair»"),
  ]),
  "ki-ethik-b2": practice("ia", "Repasar el debate sobre IA con situaciones nuevas.", [
    pcz("Die Technologie ___ Chancen und Risiken.", "La tecnología encierra oportunidades y riesgos.", ["birgt", "isst", "liest", "kocht"], "birgt", "«bergen»."),
    pcz("Der ___ wird häufig vernachlässigt.", "La protección de datos suele descuidarse.", ["Datenschutz", "Teller", "Garten", "Kuchen"], "Datenschutz", "Privacidad."),
    pcz("Wir sollten klare ___ einführen.", "Deberíamos introducir reglas claras.", ["Regeln", "Hunde", "Wolken", "Stühle"], "Regeln", "Normas."),
    qz("¿Qué significa «haften»?", ["responder legalmente", "volar", "pintar", "viajar"], "responder legalmente", "Asumir la responsabilidad."),
    { kind: "build", es: "La confianza de los usuarios está en juego", answer: "Das Vertrauen der Nutzer steht auf dem Spiel", extra: ["Die", "stehen", "Tisch"] },
    { kind: "write", es: "Decí que la IA cambia el mundo laboral.", references: ["Künstliche Intelligenz verändert die Arbeitswelt", "Die künstliche Intelligenz verändert die Arbeitswelt"] },
    { kind: "dictation", de: "Es stellt sich die Frage, wer dafür haftet", es: "Surge la pregunta de quién responde por eso" },
    { kind: "speak", de: "Wir sollten klare Regeln einführen", es: "Deberíamos introducir reglas claras" },
  ], "En una conferencia", "Dos ponentes debaten", [
    ["m", "Herr Said", "Künstliche Intelligenz verändert die Arbeitswelt. Die Technologie birgt Chancen und Risiken.", "La inteligencia artificial cambia el mundo laboral. La tecnología encierra oportunidades y riesgos."],
    ["f", "Dr. Lenz", "Der Datenschutz wird häufig vernachlässigt. Wir sollten klare Regeln einführen.", "La protección de datos suele descuidarse. Deberíamos introducir reglas claras."],
    ["m", "Herr Said", "Und es stellt sich die Frage, wer dafür haftet.", "Y surge la pregunta de quién responde por eso."],
    ["f", "Dr. Lenz", "Genau. Das Vertrauen der Nutzer steht auf dem Spiel.", "Exacto. La confianza de los usuarios está en juego."],
  ], [
    ch("¿Qué se descuida?", ["La protección de datos", "El precio", "El diseño", "La velocidad"], "«Datenschutz»"),
    ch("¿Qué proponen?", ["Reglas claras", "Menos tecnología", "Más publicidad", "Nada"], "«klare Regeln»"),
    tf("Dr. Lenz ve solo riesgos.", false, "«Chancen und Risiken»"),
  ]),
  "konsum-b2": practice("consumo", "Repasar consumo responsable con situaciones nuevas.", [
    pcz("Der Konsum hat stark ___.", "El consumo aumentó mucho.", ["zugenommen", "abgenommen", "mitgenommen", "ausgenommen"], "zugenommen", "Subir."),
    pcz("Billige Produkte haben oft versteckte ___.", "Los productos baratos suelen tener costos ocultos.", ["Kosten", "Hunde", "Wolken", "Stühle"], "Kosten", "Precio real."),
    pcz("Es ___ sich, auf Qualität zu achten.", "Vale la pena fijarse en la calidad.", ["lohnt", "isst", "liest", "kocht"], "lohnt", "«sich lohnen»."),
    qz("¿Qué significa «Nachhaltigkeit»?", ["sostenibilidad", "velocidad", "ganancia", "moda"], "sostenibilidad", "Cuidar el futuro."),
    { kind: "build", es: "La oferta se amplió claramente", answer: "Das Angebot hat sich deutlich erweitert", extra: ["Der", "haben", "wenig"] },
    { kind: "write", es: "Decí que la mentalidad descartable perjudica el ambiente.", references: ["Die Wegwerfmentalität belastet die Umwelt", "Die Wegwerfmentalität belastet die Umwelt."] },
    { kind: "dictation", de: "Immer mehr Menschen achten auf Nachhaltigkeit", es: "Cada vez más personas prestan atención a la sostenibilidad" },
    { kind: "speak", de: "Es lohnt sich, auf Qualität zu achten", es: "Vale la pena fijarse en la calidad" },
  ], "En una tienda", "Dos amigos conversan al comprar", [
    ["f", "Eva", "Der Konsum hat stark zugenommen. Billige Produkte haben oft versteckte Kosten.", "El consumo aumentó mucho. Los productos baratos suelen tener costos ocultos."],
    ["m", "Jan", "Stimmt. Es lohnt sich, auf Qualität zu achten.", "Es cierto. Vale la pena fijarse en la calidad."],
    ["f", "Eva", "Immer mehr Menschen achten auf Nachhaltigkeit.", "Cada vez más personas prestan atención a la sostenibilidad."],
    ["m", "Jan", "Dann kaufe ich lieber weniger.", "Entonces prefiero comprar menos."],
  ], [
    ch("¿Qué tienen los productos baratos?", ["Costos ocultos", "Más garantía", "Mejor calidad", "Nada"], "«versteckte Kosten»"),
    ch("¿Qué prefiere Jan?", ["Comprar menos", "Comprar más", "No comprar", "Comprar barato"], "«lieber weniger»"),
    tf("Eva piensa que el consumo bajó.", false, "«stark zugenommen»"),
  ]),
  "konzept-b2": practice("propuesta", "Repasar la presentación de propuestas con situaciones nuevas.", [
    pcz("Das Konzept ___ vier Phasen vor.", "El concepto prevé cuatro fases.", ["sieht", "isst", "geht", "kocht"], "sieht", "«vorsehen»."),
    pcz("Die Umsetzung erfolgt ___.", "La implementación se hace paso a paso.", ["schrittweise", "gestern", "leise", "blau"], "schrittweise", "Poco a poco."),
    pcz("Der Nutzen ___ den Aufwand.", "El beneficio supera el esfuerzo.", ["überwiegt", "isst", "liest", "kocht"], "überwiegt", "Pesa más."),
    qz("¿Qué significa «Bedarf»?", ["necesidad", "regalo", "viaje", "error"], "necesidad", "Lo que se necesita."),
    { kind: "build", es: "Quiero exponer mi punto de vista", answer: "Ich möchte meinen Standpunkt darlegen", extra: ["Du", "möchtest", "Haus"] },
    { kind: "write", es: "Decí que los costos ascienden a unos diez mil euros.", references: ["Die Kosten belaufen sich auf etwa zehntausend Euro", "Die Kosten belaufen sich auf zehntausend Euro"] },
    { kind: "dictation", de: "In der ersten Phase analysieren wir den Bedarf", es: "En la primera fase analizamos la necesidad" },
    { kind: "speak", de: "Das Konzept sieht drei Phasen vor", es: "El concepto prevé tres fases" },
  ], "En la sala de reuniones", "Un jefe y una empleada", [
    ["f", "Frau Lenz", "Das Konzept sieht vier Phasen vor. Die Umsetzung erfolgt schrittweise.", "El concepto prevé cuatro fases. La implementación se hace paso a paso."],
    ["m", "Herr Roth", "Was kostet das Ganze?", "¿Cuánto cuesta todo?"],
    ["f", "Frau Lenz", "Etwa zwanzigtausend Euro. Der Nutzen überwiegt den Aufwand.", "Unos veinte mil euros. El beneficio supera el esfuerzo."],
    ["m", "Herr Roth", "Gut. Ich möchte meinen Standpunkt darlegen: Wir starten im Mai.", "Bien. Quiero exponer mi punto de vista: arrancamos en mayo."],
  ], [
    ch("¿Cuántas fases tiene?", ["Cuatro", "Una", "Diez", "Ninguna"], "«vier Phasen»"),
    ch("¿Cuánto cuesta?", ["Veinte mil euros", "Mil euros", "Cien euros", "Un millón"], "«zwanzigtausend»"),
    tf("Herr Roth propone empezar en mayo.", true, "«im Mai»"),
  ]),
};

const L: Record<string, Lesson> = {
  "kuendigung-b2": listening("una charla larga de renuncia", "Seguir una conversación larga sobre una renuncia.", "En la oficina", "Un empleado y su jefa", [
    ["m", "Herr Said", "Frau Dietz, haben Sie kurz Zeit? Ich muss etwas Wichtiges sagen.", "Señora Dietz, ¿tiene un momento? Tengo que decir algo importante."],
    ["f", "Frau Dietz", "Natürlich. Setzen Sie sich bitte.", "Por supuesto. Siéntese, por favor."],
    ["m", "Herr Said", "Ich habe mich entschieden, die Firma zu verlassen.", "Decidí dejar la empresa."],
    ["f", "Frau Dietz", "Das überrascht mich. Gab es einen Anlass?", "Eso me sorprende. ¿Hubo un motivo?"],
    ["m", "Herr Said", "Nein. Ich möchte mich weiterentwickeln. Die Entscheidung ist mir nicht leichtgefallen.", "No. Quiero desarrollarme más. La decisión no me resultó fácil."],
    ["f", "Frau Dietz", "Ich verstehe. Wann möchten Sie gehen?", "Entiendo. ¿Cuándo quiere irse?"],
    ["m", "Herr Said", "Ich möchte meinen Vertrag zum Monatsende kündigen.", "Quiero rescindir mi contrato a fin de mes."],
    ["f", "Frau Dietz", "Das ist bald. Wie regeln wir die Übergabe?", "Es pronto. ¿Cómo ordenamos el traspaso?"],
    ["m", "Herr Said", "Ich würde gern die Übergabe sorgfältig regeln und meine Kollegin einarbeiten.", "Me gustaría ordenar el traspaso con cuidado y capacitar a mi colega."],
    ["f", "Frau Dietz", "Das schätze ich sehr. Danke für Ihre Offenheit.", "Lo valoro mucho. Gracias por su franqueza."],
    ["m", "Herr Said", "Ich bedanke mich für die gute Zusammenarbeit. Ich bin offen für ein Abschlussgespräch.", "Agradezco la buena colaboración. Estoy abierto a una charla de cierre."],
    ["f", "Frau Dietz", "Gern. Wir machen einen Termin nächste Woche.", "Con gusto. Hacemos una cita la semana próxima."],
  ], [
    ch("¿Qué decide Herr Said?", ["Dejar la empresa", "Pedir licencia", "Mudarse", "Cambiar de área"], "«die Firma zu verlassen»"),
    ch("¿Para cuándo quiere rescindir?", ["Fin de mes", "Mañana", "Fin de año", "Nunca"], "«zum Monatsende»"),
    ch("¿Qué quiere hacer con el traspaso?", ["Ordenarlo con cuidado", "Ignorarlo", "Postergarlo", "Cancelarlo"], "«sorgfältig regeln»"),
    ch("¿Cuándo es la charla de cierre?", ["La semana próxima", "Hoy", "Ayer", "Nunca"], "«nächste Woche»"),
    tf("Hubo un conflicto previo.", false, "«Nein»"),
    tf("Frau Dietz valora la franqueza.", true, "«Danke für Ihre Offenheit»"),
  ]),
  "ki-ethik-b2": listening("un panel largo sobre IA", "Seguir un debate largo sobre IA y datos.", "En un panel", "Dos expertos y un moderador", [
    ["f", "Dr. Lenz", "Künstliche Intelligenz verändert die Arbeitswelt.", "La inteligencia artificial cambia el mundo laboral."],
    ["m", "Herr Roth", "Ja, und die Technologie birgt Chancen und Risiken.", "Sí, y la tecnología encierra oportunidades y riesgos."],
    ["f", "Dr. Lenz", "Welche Chancen sehen Sie zuerst?", "¿Qué oportunidades ve primero?"],
    ["m", "Herr Roth", "Weniger Routinearbeit und schnellere Diagnosen.", "Menos trabajo rutinario y diagnósticos más rápidos."],
    ["f", "Dr. Lenz", "Und die Risiken?", "¿Y los riesgos?"],
    ["m", "Herr Roth", "Der Datenschutz wird häufig vernachlässigt.", "La protección de datos suele descuidarse."],
    ["f", "Dr. Lenz", "Es stellt sich die Frage, wer dafür haftet.", "Surge la pregunta de quién responde por eso."],
    ["m", "Herr Roth", "Das ist rechtlich noch offen.", "Eso legalmente todavía está abierto."],
    ["f", "Dr. Lenz", "Wir sollten klare Regeln einführen.", "Deberíamos introducir reglas claras."],
    ["m", "Herr Roth", "Einverstanden. Sonst steht das Vertrauen der Nutzer auf dem Spiel.", "De acuerdo. Si no, la confianza de los usuarios está en juego."],
    ["f", "Dr. Lenz", "Außerdem brauchen wir Transparenz.", "Además necesitamos transparencia."],
    ["m", "Herr Roth", "Absolut. Nur so entsteht Vertrauen.", "Absolutamente. Solo así nace la confianza."],
  ], [
    ch("¿Qué oportunidades menciona Herr Roth?", ["Menos trabajo rutinario y diagnósticos más rápidos", "Más impuestos", "Más ruido", "Más tráfico"], "«Routinearbeit … Diagnosen»"),
    ch("¿Qué se descuida?", ["La protección de datos", "El precio", "El diseño", "La velocidad"], "«Datenschutz»"),
    ch("¿Qué queda abierto legalmente?", ["Quién responde", "El precio", "El nombre", "La fecha"], "«wer dafür haftet»"),
    ch("¿Qué piden además?", ["Transparencia", "Silencio", "Menos datos", "Nada"], "«Transparenz»"),
    tf("Para Herr Roth todo son riesgos.", false, "«Chancen»"),
    tf("Ambos piden reglas claras.", true, "«klare Regeln»"),
  ]),
  "konsum-b2": listening("una charla larga sobre consumo", "Seguir una charla larga sobre hábitos de compra.", "En un estudio de radio", "Una periodista y un invitado", [
    ["f", "Frau Beck", "Herr Said, der Konsum hat stark zugenommen. Warum?", "Señor Said, el consumo aumentó mucho. ¿Por qué?"],
    ["m", "Herr Said", "Das Angebot hat sich deutlich erweitert, und vieles ist billig.", "La oferta se amplió claramente y muchas cosas son baratas."],
    ["f", "Frau Beck", "Ist billig nicht gut für Verbraucher?", "¿Lo barato no es bueno para los consumidores?"],
    ["m", "Herr Said", "Nicht immer. Billige Produkte haben oft versteckte Kosten.", "No siempre. Los productos baratos suelen tener costos ocultos."],
    ["f", "Frau Beck", "Zum Beispiel?", "¿Por ejemplo?"],
    ["m", "Herr Said", "Sie gehen schnell kaputt. Dann kauft man wieder neu.", "Se rompen rápido. Entonces se compra de nuevo."],
    ["f", "Frau Beck", "Das ist die Wegwerfmentalität.", "Esa es la mentalidad descartable."],
    ["m", "Herr Said", "Genau. Sie belastet die Umwelt.", "Exacto. Perjudica el ambiente."],
    ["f", "Frau Beck", "Aber immer mehr Menschen achten auf Nachhaltigkeit.", "Pero cada vez más personas prestan atención a la sostenibilidad."],
    ["m", "Herr Said", "Ja, das ist ein gutes Zeichen.", "Sí, es una buena señal."],
    ["f", "Frau Beck", "Was raten Sie den Hörern?", "¿Qué les aconseja a los oyentes?"],
    ["m", "Herr Said", "Es lohnt sich, auf Qualität zu achten. Weniger kaufen, aber besser.", "Vale la pena fijarse en la calidad. Comprar menos, pero mejor."],
  ], [
    ch("¿Qué aumentó?", ["El consumo", "El desempleo", "El frío", "El silencio"], "«Konsum»"),
    ch("¿Qué pasa con los productos baratos?", ["Se rompen rápido", "Duran mucho", "Son gratis", "Son raros"], "«gehen schnell kaputt»"),
    ch("¿Qué es una buena señal?", ["Más atención a la sostenibilidad", "Más basura", "Menos oferta", "Más ruido"], "«Nachhaltigkeit»"),
    ch("¿Qué aconseja?", ["Comprar menos pero mejor", "Comprar más", "Comprar barato", "No comprar"], "«Weniger kaufen, aber besser»"),
    tf("Los productos baratos siempre son buenos.", false, "«Nicht immer»"),
    tf("La oferta se amplió.", true, "«deutlich erweitert»"),
  ]),
  "konzept-b2": listening("una presentación larga de propuesta", "Seguir una presentación larga de un proyecto.", "En la sala de reuniones", "Una gerente y un directivo", [
    ["f", "Frau Dietz", "Ich möchte Ihnen unser Konzept vorstellen.", "Quiero presentarle nuestro concepto."],
    ["m", "Herr Neumann", "Bitte. Wie ist es aufgebaut?", "Adelante. ¿Cómo está estructurado?"],
    ["f", "Frau Dietz", "Es sieht drei Phasen vor.", "Prevé tres fases."],
    ["m", "Herr Neumann", "Was passiert in der ersten Phase?", "¿Qué pasa en la primera fase?"],
    ["f", "Frau Dietz", "Wir analysieren den Bedarf und sprechen mit den Kunden.", "Analizamos la necesidad y hablamos con los clientes."],
    ["m", "Herr Neumann", "Und danach?", "¿Y después?"],
    ["f", "Frau Dietz", "Die Umsetzung erfolgt schrittweise, damit das Risiko klein bleibt.", "La implementación se hace paso a paso para que el riesgo sea pequeño."],
    ["m", "Herr Neumann", "Wie hoch sind die Kosten?", "¿Cuánto son los costos?"],
    ["f", "Frau Dietz", "Sie belaufen sich auf etwa zehntausend Euro.", "Ascienden a unos diez mil euros."],
    ["m", "Herr Neumann", "Und der Nutzen?", "¿Y el beneficio?"],
    ["f", "Frau Dietz", "Der Nutzen überwiegt den Aufwand. Die Zahlen liegen hier vor.", "El beneficio supera el esfuerzo. Los números están aquí."],
    ["m", "Herr Neumann", "Das überzeugt mich. Wir starten im Mai.", "Eso me convence. Arrancamos en mayo."],
  ], [
    ch("¿Cuántas fases prevé el concepto?", ["Tres", "Una", "Diez", "Ninguna"], "«drei Phasen»"),
    ch("¿Qué pasa en la primera fase?", ["Se analiza la necesidad", "Se firma", "Se vende", "Se termina"], "«analysieren den Bedarf»"),
    ch("¿Cuánto cuesta?", ["Diez mil euros", "Mil euros", "Cien euros", "Un millón"], "«zehntausend»"),
    ch("¿Cuándo arrancan?", ["En mayo", "Hoy", "En enero", "Nunca"], "«im Mai»"),
    tf("La implementación se hace en un solo paso.", false, "«schrittweise»"),
    tf("Herr Neumann queda convencido.", true, "«überzeugt mich»"),
  ]),
};

const T: Record<string, Lesson> = {
  "kuendigung-b2": thema("palabras de despedida laboral", "📄", "Sumar palabras de renuncia y cierre laboral.", ["Estas palabras aparecen al dejar un trabajo."], ["Renuncia."], [
    w("das Abschlussgespräch", "la charla de cierre", "💬", "Das Abschlussgespräch findet am Freitag statt.", "La charla de cierre es el viernes."),
    w("das Arbeitszeugnis", "el certificado laboral", "📜", "Das Arbeitszeugnis fasst die Leistungen zusammen.", "El certificado laboral resume los logros."),
    w("die Resturlaubstage", "los días de vacaciones restantes", "🌴", "Die Resturlaubstage nehme ich vor dem Austritt.", "Tomo los días de vacaciones restantes antes de salir."),
  ], [
    cz("Das ___ findet am Freitag statt.", "La charla de cierre es el viernes.", ["Abschlussgespräch", "Arbeitszeugnis", "Resturlaubstage", "Gabel"], "Abschlussgespräch", "Charla final."),
    cz("Das ___ fasst die Leistungen zusammen.", "El certificado laboral resume los logros.", ["Arbeitszeugnis", "Abschlussgespräch", "Resturlaubstage", "Suppe"], "Arbeitszeugnis", "Papel del empleador."),
    { kind: "build", es: "La charla de cierre es el viernes", answer: "Das Abschlussgespräch findet am Freitag statt", extra: ["Der", "finden", "Montag"] },
    { kind: "write", es: "Decí que el certificado laboral resume los logros.", references: ["Das Arbeitszeugnis fasst die Leistungen zusammen", "Das Arbeitszeugnis fasst die Leistungen zusammen."] },
    { kind: "dictation", de: "Die Resturlaubstage nehme ich vor dem Austritt", es: "Tomo los días de vacaciones restantes antes de salir" },
  ], "En la oficina", "Un empleado y su jefa", [
    ["m", "Herr Said", "Das Abschlussgespräch findet am Freitag statt.", "La charla de cierre es el viernes."],
    ["f", "Frau Dietz", "Das Arbeitszeugnis fasst die Leistungen zusammen. Die Resturlaubstage nehmen Sie vor dem Austritt.", "El certificado laboral resume los logros. Usted toma los días de vacaciones restantes antes de salir."],
    ["m", "Herr Said", "Alles klar, danke.", "Todo claro, gracias."],
  ], [
    ch("¿Cuándo es la charla de cierre?", ["El viernes", "El lunes", "Hoy", "Nunca"], "«am Freitag»"),
    ch("¿Qué resume el certificado?", ["Los logros", "Los errores", "El sueldo", "El horario"], "«Leistungen»"),
    tf("Herr Said entiende todo.", true, "«Alles klar»"),
  ]),
  "ki-ethik-b2": thema("palabras de tecnología", "🛰️", "Sumar palabras de tecnología y regulación.", ["Estas palabras aparecen al debatir sobre tecnología."], ["Tecnología."], [
    w("die Datenschutzerklärung", "la declaración de privacidad", "📃", "Die Datenschutzerklärung ist sehr lang.", "La declaración de privacidad es muy larga."),
    w("der Verbraucherschutz", "la defensa del consumidor", "🛡️", "Der Verbraucherschutz fordert mehr Transparenz.", "La defensa del consumidor exige más transparencia."),
    w("die Überwachung", "la vigilancia", "👁️", "Die Überwachung nimmt zu.", "La vigilancia aumenta."),
  ], [
    cz("Die ___ ist sehr lang.", "La declaración de privacidad es muy larga.", ["Datenschutzerklärung", "Überwachung", "Verbraucherschutz", "Gabel"], "Datenschutzerklärung", "Texto legal."),
    cz("Der ___ fordert mehr Transparenz.", "La defensa del consumidor exige más transparencia.", ["Verbraucherschutz", "Überwachung", "Datenschutzerklärung", "Suppe"], "Verbraucherschutz", "Protege al cliente."),
    { kind: "build", es: "La vigilancia aumenta", answer: "Die Überwachung nimmt zu", extra: ["Der", "nehmen", "ab"] },
    { kind: "write", es: "Decí que la declaración de privacidad es muy larga.", references: ["Die Datenschutzerklärung ist sehr lang", "Die Datenschutzerklärung ist sehr lang."] },
    { kind: "dictation", de: "Der Verbraucherschutz fordert mehr Transparenz", es: "La defensa del consumidor exige más transparencia" },
  ], "En una conferencia", "Dos expertos comentan", [
    ["f", "Dr. Lenz", "Die Datenschutzerklärung ist sehr lang.", "La declaración de privacidad es muy larga."],
    ["m", "Herr Roth", "Der Verbraucherschutz fordert mehr Transparenz. Die Überwachung nimmt zu.", "La defensa del consumidor exige más transparencia. La vigilancia aumenta."],
    ["f", "Dr. Lenz", "Das müssen wir ändern.", "Eso tenemos que cambiarlo."],
  ], [
    ch("¿Cómo es la declaración de privacidad?", ["Muy larga", "Muy corta", "Rota", "Gratis"], "«sehr lang»"),
    ch("¿Qué exige la defensa del consumidor?", ["Más transparencia", "Menos reglas", "Más precios", "Nada"], "«Transparenz»"),
    tf("La vigilancia disminuye.", false, "«nimmt zu»"),
  ]),
  "konsum-b2": thema("palabras de consumo", "🛍️", "Sumar palabras de consumo responsable.", ["Estas palabras aparecen al hablar de compras."], ["Consumo."], [
    w("der Preisdruck", "la presión de precios", "📉", "Der Preisdruck zwingt Firmen zum Sparen.", "La presión de precios obliga a las empresas a ahorrar."),
    w("die Produktlebensdauer", "la vida útil del producto", "⏳", "Die Produktlebensdauer ist oft kurz.", "La vida útil del producto suele ser corta."),
    w("das Gütesiegel", "el sello de calidad", "🏅", "Das Gütesiegel hilft bei der Auswahl.", "El sello de calidad ayuda a elegir."),
  ], [
    cz("Der ___ zwingt Firmen zum Sparen.", "La presión de precios obliga a las empresas a ahorrar.", ["Preisdruck", "Gütesiegel", "Produktlebensdauer", "Gabel"], "Preisdruck", "Precios bajos."),
    cz("Das ___ hilft bei der Auswahl.", "El sello de calidad ayuda a elegir.", ["Gütesiegel", "Preisdruck", "Produktlebensdauer", "Suppe"], "Gütesiegel", "Distintivo."),
    { kind: "build", es: "La vida útil del producto suele ser corta", answer: "Die Produktlebensdauer ist oft kurz", extra: ["Der", "sind", "lang"] },
    { kind: "write", es: "Decí que el sello de calidad ayuda a elegir.", references: ["Das Gütesiegel hilft bei der Auswahl", "Das Gütesiegel hilft bei der Auswahl."] },
    { kind: "dictation", de: "Der Preisdruck zwingt Firmen zum Sparen", es: "La presión de precios obliga a las empresas a ahorrar" },
  ], "En una tienda", "Dos clientes comentan", [
    ["f", "Eva", "Der Preisdruck zwingt Firmen zum Sparen.", "La presión de precios obliga a las empresas a ahorrar."],
    ["m", "Jan", "Die Produktlebensdauer ist oft kurz. Das Gütesiegel hilft bei der Auswahl.", "La vida útil del producto suele ser corta. El sello de calidad ayuda a elegir."],
    ["f", "Eva", "Dann achte ich künftig darauf.", "Entonces voy a fijarme en eso de ahora en adelante."],
  ], [
    ch("¿Qué obliga a ahorrar a las empresas?", ["La presión de precios", "La lluvia", "El sello", "El clima"], "«Preisdruck»"),
    ch("¿Qué ayuda a elegir?", ["El sello de calidad", "El ruido", "La moda", "La luz"], "«Gütesiegel»"),
    tf("Eva se fijará en eso.", true, "«achte ich künftig darauf»"),
  ]),
  "konzept-b2": thema("palabras de proyectos", "🧮", "Sumar palabras de planificación de proyectos.", ["Estas palabras aparecen al presentar un concepto."], ["Proyectos."], [
    w("die Machbarkeitsstudie", "el estudio de factibilidad", "🔬", "Die Machbarkeitsstudie liegt bereits vor.", "El estudio de factibilidad ya está disponible."),
    w("die Umsetzungsphase", "la fase de implementación", "🏗️", "Die Umsetzungsphase beginnt im Mai.", "La fase de implementación empieza en mayo."),
    w("das Projektbudget", "el presupuesto del proyecto", "💶", "Das Projektbudget ist knapp bemessen.", "El presupuesto del proyecto es ajustado."),
  ], [
    cz("Die ___ liegt bereits vor.", "El estudio de factibilidad ya está disponible.", ["Machbarkeitsstudie", "Umsetzungsphase", "Projektbudget", "Gabel"], "Machbarkeitsstudie", "Análisis previo."),
    cz("Das ___ ist knapp bemessen.", "El presupuesto del proyecto es ajustado.", ["Projektbudget", "Machbarkeitsstudie", "Umsetzungsphase", "Suppe"], "Projektbudget", "Plata disponible."),
    { kind: "build", es: "La fase de implementación empieza en mayo", answer: "Die Umsetzungsphase beginnt im Mai", extra: ["Der", "beginnen", "Juni"] },
    { kind: "write", es: "Decí que el estudio de factibilidad ya está disponible.", references: ["Die Machbarkeitsstudie liegt bereits vor", "Die Machbarkeitsstudie liegt schon vor"] },
    { kind: "dictation", de: "Das Projektbudget ist knapp bemessen", es: "El presupuesto del proyecto es ajustado" },
  ], "En la sala de reuniones", "Dos colegas repasan el plan", [
    ["f", "Frau Dietz", "Die Machbarkeitsstudie liegt bereits vor.", "El estudio de factibilidad ya está disponible."],
    ["m", "Herr Neumann", "Die Umsetzungsphase beginnt im Mai. Das Projektbudget ist knapp bemessen.", "La fase de implementación empieza en mayo. El presupuesto del proyecto es ajustado."],
    ["f", "Frau Dietz", "Wir planen daher vorsichtig.", "Por eso planificamos con cuidado."],
  ], [
    ch("¿Cuándo empieza la implementación?", ["En mayo", "En enero", "Hoy", "Nunca"], "«im Mai»"),
    ch("¿Cómo es el presupuesto?", ["Ajustado", "Enorme", "Inexistente", "Infinito"], "«knapp bemessen»"),
    tf("Planifican con cuidado.", true, "«vorsichtig»"),
  ]),
};

const F = {
  "kuendigung-b2": { prompt: "Escribí cómo comunicarías tu renuncia a tu jefe/a: tu decisión, que no fue fácil, para cuándo, cómo ordenás el traspaso y tu agradecimiento.", focus: ["Ich habe mich entschieden, die Firma zu verlassen / Die Entscheidung ist mir nicht leichtgefallen", "Ich möchte meinen Vertrag zum Monatsende kündigen", "Ich würde gern die Übergabe sorgfältig regeln / Ich bedanke mich für die gute Zusammenarbeit"], minSentences: 7 },
  "ki-ethik-b2": { prompt: "Escribí tu opinión sobre la IA y la protección de datos: oportunidades, riesgos, quién debería responder y qué reglas pedirías.", focus: ["Künstliche Intelligenz verändert die Arbeitswelt / Die Technologie birgt Chancen und Risiken", "Der Datenschutz wird häufig vernachlässigt / Es stellt sich die Frage, wer dafür haftet", "Wir sollten klare Regeln einführen / Das Vertrauen der Nutzer steht auf dem Spiel"], minSentences: 7 },
  "konsum-b2": { prompt: "Escribí un comentario sobre consumo responsable: qué cambió en los últimos años, qué costos ocultos hay y qué aconsejarías al comprar.", focus: ["Der Konsum hat stark zugenommen / Das Angebot hat sich erweitert", "Billige Produkte haben oft versteckte Kosten / Die Wegwerfmentalität belastet die Umwelt", "Immer mehr Menschen achten auf Nachhaltigkeit / Es lohnt sich, auf Qualität zu achten"], minSentences: 7 },
  "konzept-b2": { prompt: "Escribí un resumen de una propuesta de proyecto: fases, qué se hace en la primera, costos aproximados y por qué el beneficio supera el esfuerzo.", focus: ["Das Konzept sieht … Phasen vor / In der ersten Phase analysieren wir …", "Die Umsetzung erfolgt schrittweise", "Die Kosten belaufen sich auf … / Der Nutzen überwiegt den Aufwand"], minSentences: 7 },
};

export const PACK_LEBEN_28: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
