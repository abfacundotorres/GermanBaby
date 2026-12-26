// B2: negociación de contratos, lectura de estudios, urbanismo, gestión de crisis.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("verhandlung-b2", "Negociar condiciones", "🤝", "B2", "Discutir un contrato, ceder en lo posible y fijar lo no negociable.", [
    lesson("b2-ve-bedingung", "Condiciones y compromisos", "Negociar con firmeza y apertura.", "📑", [
      v("Wir sollten die Bedingungen noch einmal prüfen.", "Deberíamos revisar las condiciones otra vez.", "🔍", "Wir sollten die Bedingungen noch einmal prüfen. Manches ist unklar.", "Deberíamos revisar las condiciones otra vez. Algo no está claro."),
      v("Das Angebot liegt deutlich über unserem Budget.", "La oferta está claramente por encima de nuestro presupuesto.", "💶", "Das Angebot liegt deutlich über unserem Budget. Wir brauchen einen besseren Preis.", "La oferta está claramente por encima de nuestro presupuesto. Necesitamos un mejor precio."),
      v("Wir wären bereit, Ihnen entgegenzukommen.", "Estaríamos dispuestos a hacerle una concesión.", "🤲", "Wir wären bereit, Ihnen entgegenzukommen. Dafür erwarten wir etwas.", "Estaríamos dispuestos a hacerle una concesión. A cambio esperamos algo."),
      v("Das lässt sich vertraglich festhalten.", "Eso se puede dejar fijado en el contrato.", "✍️", "Das lässt sich vertraglich festhalten. Wir schreiben es auf.", "Eso se puede dejar fijado en el contrato. Lo ponemos por escrito."),
      v("Ich schlage einen Kompromiss vor.", "Propongo un punto medio.", "⚖️", "Ich schlage einen Kompromiss vor. Beide geben etwas nach.", "Propongo un punto medio. Los dos cedemos algo."),
      v("Das ist für uns nicht verhandelbar.", "Eso para nosotros no es negociable.", "🚫", "Das ist für uns nicht verhandelbar. Wir bleiben dabei.", "Eso para nosotros no es negociable. Nos mantenemos en eso."),
    ], [
      cz("Wir sollten die ___ noch einmal prüfen.", "Deberíamos revisar las condiciones otra vez.", ["Bedingungen", "Gabeln", "Jacken", "Straßen"], "Bedingungen", "Términos."),
      cz("Das Angebot liegt deutlich über unserem ___.", "La oferta está claramente por encima de nuestro presupuesto.", ["Budget", "Fenster", "Wetter", "Essen"], "Budget", "Presupuesto."),
      cz("Wir wären bereit, Ihnen ___.", "Estaríamos dispuestos a hacerle una concesión.", ["entgegenzukommen", "wegzugehen", "einzukaufen", "aufzuwachen"], "entgegenzukommen", "Ceder un poco."),
      cz("Ich schlage einen ___ vor.", "Propongo un punto medio.", ["Kompromiss", "Schrank", "Teller", "Garten"], "Kompromiss", "Acuerdo mutuo."),
      { kind: "build", es: "Eso se puede dejar fijado en el contrato", answer: "Das lässt sich vertraglich festhalten", extra: ["Dies", "lassen", "mündlich"] },
      { kind: "write", es: "Decí con firmeza que algo no es negociable.", references: ["Das ist für uns nicht verhandelbar", "Das ist nicht verhandelbar"] },
      { kind: "dictation", de: "Ich schlage einen Kompromiss vor", es: "Propongo un punto medio" },
      { kind: "speak", de: "Das Angebot liegt deutlich über unserem Budget", es: "La oferta está claramente por encima de nuestro presupuesto" },
    ], "En una sala de reuniones", "Dos negociadores discuten un contrato", [
      ["f", "Frau Dietz", "Das Angebot liegt deutlich über unserem Budget. Wir sollten die Bedingungen noch einmal prüfen.", "La oferta está claramente por encima de nuestro presupuesto. Deberíamos revisar las condiciones otra vez."],
      ["m", "Herr Neumann", "Wir wären bereit, Ihnen entgegenzukommen. Ich schlage einen Kompromiss vor.", "Estaríamos dispuestos a hacerle una concesión. Propongo un punto medio."],
      ["f", "Frau Dietz", "Einverstanden, aber die Lieferzeit ist für uns nicht verhandelbar.", "De acuerdo, pero el plazo de entrega para nosotros no es negociable."],
      ["m", "Herr Neumann", "Das lässt sich vertraglich festhalten.", "Eso se puede dejar fijado en el contrato."],
    ], [
      ch("¿Qué problema tiene la oferta?", ["Supera el presupuesto", "Es muy barata", "Llega tarde", "No tiene firma"], "«über unserem Budget»"),
      ch("¿Qué propone Herr Neumann?", ["Un punto medio", "Cancelar", "Esperar", "Subir el precio"], "«Kompromiss»"),
      tf("El plazo de entrega es negociable para Frau Dietz.", false, "«nicht verhandelbar»"),
    ], ["En una negociación B2 se alterna ceder («entgegenkommen») con marcar límites («nicht verhandelbar»)."], []),
  ], "Sos un/a negociador/a alemán/a profesional. Tratás de usted. Negociás un contrato con el usuario: señalás que el precio supera el presupuesto, ofrecés un compromiso y marcás un punto no negociable.", "Guten Tag! Wir haben Ihr Angebot geprüft. Es gibt noch einige offene Punkte.", "¡Buen día! Revisamos su oferta. Todavía quedan algunos puntos abiertos."),

  unit("studie-b2", "Leer estudios y datos", "📊", "B2", "Comentar resultados de un estudio con cautela y precisión.", [
    lesson("b2-st-studie", "Lo que dicen los datos", "Presentar hallazgos y sus límites.", "🔬", [
      v("Die Studie zeigt, dass Bewegung die Konzentration fördert.", "El estudio muestra que el movimiento favorece la concentración.", "🏃", "Die Studie zeigt, dass Bewegung die Konzentration fördert. Das ist plausibel.", "El estudio muestra que el movimiento favorece la concentración. Es plausible."),
      v("Laut der Studie hat sich die Zahl verdoppelt.", "Según el estudio, la cifra se duplicó.", "📈", "Laut der Studie hat sich die Zahl verdoppelt. Das ist erstaunlich.", "Según el estudio, la cifra se duplicó. Es asombroso."),
      v("Die Ergebnisse sind nur bedingt aussagekräftig.", "Los resultados son solo en parte concluyentes.", "⚠️", "Die Ergebnisse sind nur bedingt aussagekräftig. Es fehlen Vergleichsdaten.", "Los resultados son solo en parte concluyentes. Faltan datos de comparación."),
      v("Die Stichprobe war zu klein.", "La muestra era demasiado pequeña.", "🔢", "Die Stichprobe war zu klein. Deshalb ist Vorsicht nötig.", "La muestra era demasiado pequeña. Por eso hace falta cautela."),
      v("Es besteht ein Zusammenhang zwischen beiden Faktoren.", "Existe una relación entre ambos factores.", "🔗", "Es besteht ein Zusammenhang zwischen beiden Faktoren. Eine Ursache ist es nicht.", "Existe una relación entre ambos factores. No es una causa."),
      v("Das lässt sich nicht eindeutig belegen.", "Eso no se puede demostrar con claridad.", "❓", "Das lässt sich nicht eindeutig belegen. Weitere Daten wären nötig.", "Eso no se puede demostrar con claridad. Harían falta más datos."),
    ], [
      cz("Die Studie ___, dass Bewegung die Konzentration fördert.", "El estudio muestra que el movimiento favorece la concentración.", ["zeigt", "isst", "wäscht", "kauft"], "zeigt", "«zeigen»."),
      cz("Laut der Studie hat sich die Zahl ___.", "Según el estudio, la cifra se duplicó.", ["verdoppelt", "versteckt", "verkauft", "verlaufen"], "verdoppelt", "Doble."),
      cz("Die Ergebnisse sind nur ___ aussagekräftig.", "Los resultados son solo en parte concluyentes.", ["bedingt", "sofort", "lautlos", "täglich"], "bedingt", "Con reservas."),
      cz("Es besteht ein ___ zwischen beiden Faktoren.", "Existe una relación entre ambos factores.", ["Zusammenhang", "Schrank", "Teller", "Fenster"], "Zusammenhang", "Relación."),
      { kind: "build", es: "La muestra era demasiado pequeña", answer: "Die Stichprobe war zu klein", extra: ["Der", "waren", "groß"] },
      { kind: "write", es: "Decí que eso no se puede demostrar con claridad.", references: ["Das lässt sich nicht eindeutig belegen", "Das lässt sich nicht klar belegen"] },
      { kind: "dictation", de: "Die Ergebnisse sind nur bedingt aussagekräftig", es: "Los resultados son solo en parte concluyentes" },
      { kind: "speak", de: "Es besteht ein Zusammenhang zwischen beiden Faktoren", es: "Existe una relación entre ambos factores" },
    ], "En un seminario", "Dos colegas comentan un estudio", [
      ["f", "Dr. Lenz", "Laut der Studie hat sich die Zahl verdoppelt. Es besteht ein Zusammenhang zwischen beiden Faktoren.", "Según el estudio, la cifra se duplicó. Existe una relación entre ambos factores."],
      ["m", "Herr Roth", "Die Stichprobe war aber zu klein. Die Ergebnisse sind nur bedingt aussagekräftig.", "Pero la muestra era demasiado pequeña. Los resultados son solo en parte concluyentes."],
      ["f", "Dr. Lenz", "Stimmt. Das lässt sich nicht eindeutig belegen.", "Es cierto. Eso no se puede demostrar con claridad."],
      ["m", "Herr Roth", "Wir brauchen weitere Daten.", "Necesitamos más datos."],
    ], [
      ch("¿Qué pasó con la cifra?", ["Se duplicó", "Bajó", "Quedó igual", "Se triplicó"], "«verdoppelt»"),
      ch("¿Qué critica Herr Roth?", ["La muestra pequeña", "El título", "El autor", "El precio"], "«Stichprobe war zu klein»"),
      tf("Ambos creen que ya está todo demostrado.", false, "«nicht eindeutig belegen»"),
    ], ["En textos científicos B2 se usan fórmulas de cautela: «bedingt», «nicht eindeutig», «es besteht ein Zusammenhang»."], []),
  ], "Sos un/a investigador/a alemán/a. Tratás de usted. Comentás con el usuario un estudio: resumís el hallazgo y señalás sus límites con cautela.", "Guten Tag! Haben Sie die neue Studie gelesen?", "¡Buen día! ¿Leyó el nuevo estudio?"),

  unit("stadt-b2", "Urbanismo y vecinos", "🏙️", "B2", "Debatir un proyecto urbano con argumentos sobre costos, tráfico y vivienda.", [
    lesson("b2-sd-projekt", "Un proyecto en debate", "Resumir y evaluar una decisión municipal.", "🚲", [
      v("Die Stadt plant einen neuen Radweg.", "La ciudad planea una nueva ciclovía.", "🚲", "Die Stadt plant einen neuen Radweg. Er soll im Frühjahr beginnen.", "La ciudad planea una nueva ciclovía. Debe empezar en primavera."),
      v("Die Anwohner protestieren gegen den Bau.", "Los vecinos protestan contra la obra.", "📢", "Die Anwohner protestieren gegen den Bau. Sie fürchten den Lärm.", "Los vecinos protestan contra la obra. Temen el ruido."),
      v("Das Projekt wird aus Steuergeldern finanziert.", "El proyecto se financia con dinero de los impuestos.", "💶", "Das Projekt wird aus Steuergeldern finanziert. Deshalb gibt es Kritik.", "El proyecto se financia con dinero de los impuestos. Por eso hay críticas."),
      v("Die Verkehrsbelastung hat stark zugenommen.", "La carga de tráfico aumentó mucho.", "🚗", "Die Verkehrsbelastung hat stark zugenommen. Die Straßen sind voll.", "La carga de tráfico aumentó mucho. Las calles están llenas."),
      v("Es fehlt an bezahlbarem Wohnraum.", "Falta vivienda asequible.", "🏘️", "Es fehlt an bezahlbarem Wohnraum. Die Mieten steigen.", "Falta vivienda asequible. Los alquileres suben."),
      v("Das Bauvorhaben ist umstritten.", "El proyecto de obra es controvertido.", "🏗️", "Das Bauvorhaben ist umstritten. Der Rat entscheidet nächste Woche.", "El proyecto de obra es controvertido. El concejo decide la semana próxima."),
    ], [
      cz("Die Stadt ___ einen neuen Radweg.", "La ciudad planea una nueva ciclovía.", ["plant", "isst", "liest", "kauft"], "plant", "«planen»."),
      cz("Die Anwohner ___ gegen den Bau.", "Los vecinos protestan contra la obra.", ["protestieren", "kochen", "waschen", "tanzen"], "protestieren", "Reclamar."),
      cz("Das Projekt wird aus ___ finanziert.", "El proyecto se financia con dinero de los impuestos.", ["Steuergeldern", "Brotkörben", "Wolken", "Schuhen"], "Steuergeldern", "Dinero público."),
      cz("Es fehlt an bezahlbarem ___.", "Falta vivienda asequible.", ["Wohnraum", "Wetter", "Obst", "Besuch"], "Wohnraum", "Viviendas."),
      { kind: "build", es: "La carga de tráfico aumentó mucho", answer: "Die Verkehrsbelastung hat stark zugenommen", extra: ["Der", "haben", "wenig"] },
      { kind: "write", es: "Decí que el proyecto de obra es controvertido.", references: ["Das Bauvorhaben ist umstritten", "Das Bauvorhaben ist sehr umstritten"] },
      { kind: "dictation", de: "Die Anwohner protestieren gegen den Bau", es: "Los vecinos protestan contra la obra" },
      { kind: "speak", de: "Es fehlt an bezahlbarem Wohnraum", es: "Falta vivienda asequible" },
    ], "En la radio", "Una conductora y un invitado debaten", [
      ["f", "Frau Beck", "Die Stadt plant einen neuen Radweg. Das Bauvorhaben ist umstritten.", "La ciudad planea una nueva ciclovía. El proyecto de obra es controvertido."],
      ["m", "Herr Said", "Die Anwohner protestieren gegen den Bau. Das Projekt wird aus Steuergeldern finanziert.", "Los vecinos protestan contra la obra. El proyecto se financia con dinero de los impuestos."],
      ["f", "Frau Beck", "Aber die Verkehrsbelastung hat stark zugenommen.", "Pero la carga de tráfico aumentó mucho."],
      ["m", "Herr Said", "Richtig. Außerdem fehlt es an bezahlbarem Wohnraum.", "Correcto. Además falta vivienda asequible."],
    ], [
      ch("¿Qué planea la ciudad?", ["Una ciclovía", "Un estadio", "Un puente", "Un parque"], "«Radweg»"),
      ch("¿Quién protesta?", ["Los vecinos", "Los turistas", "Los alumnos", "Los policías"], "«Anwohner»"),
      tf("El proyecto se paga con dinero privado.", false, "«Steuergeldern»"),
    ], ["En debates urbanos B2 se mezclan «Verkehr», «Wohnraum» y «Steuergelder»."], []),
  ], "Sos un/a periodista alemán/a que modera un debate sobre un proyecto urbano. Tratás de usted. Le pedís al usuario su opinión sobre costos, tráfico y vivienda.", "Guten Abend! Was halten Sie vom neuen Radweg?", "¡Buenas noches! ¿Qué opina de la nueva ciclovía?"),

  unit("projektkrise-b2", "Gestión de crisis", "🚨", "B2", "Informar de un retraso en un proyecto y proponer medidas.", [
    lesson("b2-pk-krise", "Cuando algo sale mal", "Asumir, explicar y corregir con claridad.", "🛠️", [
      v("Das Projekt liegt hinter dem Zeitplan.", "El proyecto está atrasado respecto del cronograma.", "⏰", "Das Projekt liegt hinter dem Zeitplan. Wir müssen handeln.", "El proyecto está atrasado respecto del cronograma. Tenemos que actuar."),
      v("Der Liefertermin ist nicht mehr zu halten.", "La fecha de entrega ya no se puede cumplir.", "📦", "Der Liefertermin ist nicht mehr zu halten. Der Kunde muss es wissen.", "La fecha de entrega ya no se puede cumplir. El cliente tiene que saberlo."),
      v("Ich übernehme die Verantwortung dafür.", "Asumo la responsabilidad por eso.", "🙋", "Ich übernehme die Verantwortung dafür. Der Fehler liegt bei mir.", "Asumo la responsabilidad por eso. El error es mío."),
      v("Wir brauchen einen Notfallplan.", "Necesitamos un plan de emergencia.", "🆘", "Wir brauchen einen Notfallplan. Sonst wird es teuer.", "Necesitamos un plan de emergencia. Si no, saldrá caro."),
      v("Wir müssen sofort gegensteuern.", "Tenemos que corregir el rumbo de inmediato.", "🧭", "Wir müssen sofort gegensteuern. Jede Stunde zählt.", "Tenemos que corregir el rumbo de inmediato. Cada hora cuenta."),
      v("Wir müssen die Abläufe effizienter gestalten.", "Tenemos que hacer los procesos más eficientes.", "⚙️", "Wir müssen die Abläufe effizienter gestalten. Das spart Zeit.", "Tenemos que hacer los procesos más eficientes. Eso ahorra tiempo."),
    ], [
      cz("Das Projekt liegt hinter dem ___.", "El proyecto está atrasado respecto del cronograma.", ["Zeitplan", "Teller", "Garten", "Kuchen"], "Zeitplan", "Cronograma."),
      cz("Ich übernehme die ___ dafür.", "Asumo la responsabilidad por eso.", ["Verantwortung", "Tasche", "Brille", "Decke"], "Verantwortung", "Responsabilidad."),
      cz("Wir brauchen einen ___.", "Necesitamos un plan de emergencia.", ["Notfallplan", "Esstisch", "Regenmantel", "Teppich"], "Notfallplan", "Plan B."),
      cz("Wir müssen sofort ___.", "Tenemos que corregir el rumbo de inmediato.", ["gegensteuern", "einschlafen", "wegfahren", "aufessen"], "gegensteuern", "Reaccionar."),
      { kind: "build", es: "La fecha de entrega ya no se puede cumplir", answer: "Der Liefertermin ist nicht mehr zu halten", extra: ["Das", "sind", "sehr"] },
      { kind: "write", es: "Decí que asumís la responsabilidad.", references: ["Ich übernehme die Verantwortung dafür", "Ich übernehme die Verantwortung"] },
      { kind: "dictation", de: "Wir müssen sofort gegensteuern", es: "Tenemos que corregir el rumbo de inmediato" },
      { kind: "speak", de: "Das Projekt liegt hinter dem Zeitplan", es: "El proyecto está atrasado respecto del cronograma" },
    ], "En una reunión de urgencia", "Una jefa y su colega", [
      ["f", "Frau Dietz", "Das Projekt liegt hinter dem Zeitplan. Der Liefertermin ist nicht mehr zu halten.", "El proyecto está atrasado respecto del cronograma. La fecha de entrega ya no se puede cumplir."],
      ["m", "Herr Neumann", "Ich übernehme die Verantwortung dafür. Wir brauchen einen Notfallplan.", "Asumo la responsabilidad por eso. Necesitamos un plan de emergencia."],
      ["f", "Frau Dietz", "Dann müssen wir sofort gegensteuern.", "Entonces tenemos que corregir el rumbo de inmediato."],
      ["m", "Herr Neumann", "Und die Abläufe effizienter gestalten.", "Y hacer los procesos más eficientes."],
    ], [
      ch("¿Qué problema hay?", ["El proyecto está atrasado", "Falta dinero", "Se perdió un cliente", "Hay una huelga"], "«hinter dem Zeitplan»"),
      ch("¿Qué asume Herr Neumann?", ["La responsabilidad", "El costo", "El viaje", "El contrato"], "«Verantwortung»"),
      tf("La jefa propone esperar sin hacer nada.", false, "«sofort gegensteuern»"),
    ], ["En una crisis laboral conviene separar tres cosas: informar, asumir y proponer medidas."], []),
  ], "Sos un/a jefe/a de proyecto alemán/a. Tratás de usted. Hablás con el usuario de un retraso grave y pedís una explicación, un responsable y un plan de acción.", "Guten Morgen! Wir müssen über das Projekt sprechen. Es gibt Probleme.", "¡Buen día! Tenemos que hablar del proyecto. Hay problemas."),
];

const R: Record<string, Lesson> = {
  "verhandlung-b2": reading("Ein schwieriges Angebot", "Leer sobre una negociación.", [], [], "Am Verhandlungstisch",
    ["Frau Dietz und Herr Neumann verhandeln einen neuen Vertrag. Das Angebot liegt deutlich über dem Budget. Frau Dietz sagt, man sollte die Bedingungen noch einmal prüfen. Herr Neumann antwortet, seine Firma wäre bereit, entgegenzukommen.", "Er schlägt einen Kompromiss vor: ein etwas niedrigerer Preis bei längerer Laufzeit. Die Lieferzeit ist für Frau Dietz aber nicht verhandelbar. Das lässt sich vertraglich festhalten. Am Ende einigen sie sich."],
    ["La señora Dietz y el señor Neumann negocian un contrato nuevo. La oferta está claramente por encima del presupuesto. La señora Dietz dice que habría que revisar las condiciones otra vez. El señor Neumann responde que su empresa estaría dispuesta a hacerle una concesión.", "Propone un punto medio: un precio algo menor con un plazo más largo. Pero el plazo de entrega para la señora Dietz no es negociable. Eso se puede dejar fijado en el contrato. Al final llegan a un acuerdo."],
    [{ type: "choice", q: "¿Qué problema tiene el precio?", options: ["Supera el presupuesto", "Es muy bajo", "Es ilegal", "Es incierto"], answer: "Supera el presupuesto", why: "«über dem Budget»" },
     { type: "choice", q: "¿Qué propone Herr Neumann?", options: ["Un compromiso", "Cancelar", "Dividir el equipo", "Esperar"], answer: "Un compromiso", why: "«Kompromiss»" },
     { type: "choice", q: "¿Qué no es negociable?", options: ["El plazo de entrega", "El precio", "El color", "El lugar"], answer: "El plazo de entrega", why: "«Lieferzeit … nicht verhandelbar»" },
     { type: "tf", q: "Las partes llegan a un acuerdo.", answer: true, why: "«einigen sie sich»" },
     { type: "tf", q: "Herr Neumann no quiere ceder nada.", answer: false, why: "«bereit, entgegenzukommen»" },
     { type: "tf", q: "El acuerdo se puede dejar por escrito.", answer: true, why: "«vertraglich festhalten»" }]),
  "studie-b2": reading("Was die Zahlen sagen", "Leer un comentario sobre un estudio.", [], [], "Eine Studie im Seminar",
    ["Im Seminar diskutieren Dr. Lenz und Herr Roth eine neue Studie. Laut der Studie hat sich die Zahl der Fälle verdoppelt. Dr. Lenz sagt, es besteht ein Zusammenhang zwischen beiden Faktoren. Sie findet das interessant.", "Herr Roth ist vorsichtiger. Die Stichprobe war zu klein, sagt er. Die Ergebnisse sind nur bedingt aussagekräftig. Beide sind sich einig: Das lässt sich nicht eindeutig belegen. Sie wollen weitere Daten sammeln."],
    ["En el seminario, la doctora Lenz y el señor Roth discuten un estudio nuevo. Según el estudio, la cantidad de casos se duplicó. La doctora Lenz dice que existe una relación entre ambos factores. Le parece interesante.", "El señor Roth es más cauteloso. La muestra era demasiado pequeña, dice. Los resultados son solo en parte concluyentes. Los dos coinciden: eso no se puede demostrar con claridad. Quieren reunir más datos."],
    [{ type: "choice", q: "¿Qué pasó con los casos?", options: ["Se duplicaron", "Bajaron", "Quedaron igual", "Se triplicaron"], answer: "Se duplicaron", why: "«verdoppelt»" },
     { type: "choice", q: "¿Qué critica Herr Roth?", options: ["La muestra pequeña", "El nombre", "El idioma", "El precio"], answer: "La muestra pequeña", why: "«zu klein»" },
     { type: "choice", q: "¿Qué quieren hacer?", options: ["Reunir más datos", "Cerrar el tema", "Publicar ya", "Cancelar"], answer: "Reunir más datos", why: "«weitere Daten»" },
     { type: "tf", q: "Los resultados son totalmente concluyentes.", answer: false, why: "«nur bedingt»" },
     { type: "tf", q: "La doctora ve una relación entre los factores.", answer: true, why: "«besteht ein Zusammenhang»" },
     { type: "tf", q: "Los dos coinciden en que falta evidencia.", answer: true, why: "«nicht eindeutig belegen»" }]),
  "stadt-b2": reading("Streit um den Radweg", "Leer sobre un proyecto urbano discutido.", [], [], "Eine Stadt diskutiert",
    ["Die Stadt plant einen neuen Radweg. Das Projekt wird aus Steuergeldern finanziert. Die Verkehrsbelastung hat stark zugenommen, und viele wollen sicherer fahren. Doch das Bauvorhaben ist umstritten.", "Die Anwohner protestieren gegen den Bau, denn sie fürchten Lärm und weniger Parkplätze. Andere sagen, es fehlt an bezahlbarem Wohnraum, und dafür sollte das Geld genutzt werden. Der Rat entscheidet nächste Woche."],
    ["La ciudad planea una nueva ciclovía. El proyecto se financia con dinero de los impuestos. La carga de tráfico aumentó mucho y muchos quieren circular con más seguridad. Pero el proyecto de obra es controvertido.", "Los vecinos protestan contra la obra, porque temen el ruido y menos lugares de estacionamiento. Otros dicen que falta vivienda asequible y que el dinero debería usarse para eso. El concejo decide la semana próxima."],
    [{ type: "choice", q: "¿Cómo se financia el proyecto?", options: ["Con impuestos", "Con donaciones", "Con un préstamo", "Con multas"], answer: "Con impuestos", why: "«Steuergeldern»" },
     { type: "choice", q: "¿Por qué protestan los vecinos?", options: ["Temen ruido y menos estacionamiento", "Quieren más tráfico", "Quieren un estadio", "Les da igual"], answer: "Temen ruido y menos estacionamiento", why: "«Lärm und weniger Parkplätze»" },
     { type: "choice", q: "¿Cuándo decide el concejo?", options: ["La semana próxima", "Hoy", "El año que viene", "Nunca"], answer: "La semana próxima", why: "«nächste Woche»" },
     { type: "tf", q: "El proyecto genera consenso total.", answer: false, why: "«umstritten»" },
     { type: "tf", q: "El tráfico disminuyó.", answer: false, why: "«stark zugenommen»" },
     { type: "tf", q: "Algunos prefieren usar el dinero para vivienda.", answer: true, why: "«bezahlbarem Wohnraum»" }]),
  "projektkrise-b2": reading("Die Verspätung", "Leer sobre un retraso y las medidas.", [], [], "Eine Krisensitzung",
    ["Das Projekt liegt hinter dem Zeitplan. Der Liefertermin ist nicht mehr zu halten. Frau Dietz ruft ihr Team zusammen. Herr Neumann übernimmt die Verantwortung dafür und gibt den Fehler zu.", "Jetzt brauchen sie einen Notfallplan. Sie müssen sofort gegensteuern und die Abläufe effizienter gestalten. Frau Dietz informiert den Kunden noch am selben Tag. Das Team arbeitet die ganze Woche konzentriert."],
    ["El proyecto está atrasado respecto del cronograma. La fecha de entrega ya no se puede cumplir. La señora Dietz reúne a su equipo. El señor Neumann asume la responsabilidad por eso y admite el error.", "Ahora necesitan un plan de emergencia. Tienen que corregir el rumbo de inmediato y hacer los procesos más eficientes. La señora Dietz informa al cliente ese mismo día. El equipo trabaja concentrado toda la semana."],
    [{ type: "choice", q: "¿Qué problema hay?", options: ["Un atraso", "Un robo", "Una huelga", "Un incendio"], answer: "Un atraso", why: "«hinter dem Zeitplan»" },
     { type: "choice", q: "¿Quién asume la responsabilidad?", options: ["Herr Neumann", "Frau Dietz", "El cliente", "Nadie"], answer: "Herr Neumann", why: "«übernimmt die Verantwortung»" },
     { type: "choice", q: "¿Qué hace Frau Dietz el mismo día?", options: ["Informa al cliente", "Renuncia", "Se va de viaje", "Cambia al equipo"], answer: "Informa al cliente", why: "«informiert den Kunden»" },
     { type: "tf", q: "Necesitan un plan de emergencia.", answer: true, why: "«Notfallplan»" },
     { type: "tf", q: "Herr Neumann niega el error.", answer: false, why: "«gibt den Fehler zu»" },
     { type: "tf", q: "El equipo no trabaja.", answer: false, why: "«konzentriert»" }]),
};

const P: Record<string, Lesson> = {
  "verhandlung-b2": practice("negociacion", "Repasar negociación con situaciones nuevas.", [
    pcz("Wir sollten die ___ noch einmal prüfen.", "Deberíamos revisar las condiciones otra vez.", ["Bedingungen", "Gabeln", "Jacken", "Straßen"], "Bedingungen", "Términos."),
    pcz("Das Angebot liegt über unserem ___.", "La oferta está por encima de nuestro presupuesto.", ["Budget", "Fenster", "Wetter", "Essen"], "Budget", "Presupuesto."),
    pcz("Ich schlage einen ___ vor.", "Propongo un punto medio.", ["Kompromiss", "Schrank", "Teller", "Garten"], "Kompromiss", "Acuerdo."),
    qz("¿Qué significa «verhandelbar»?", ["negociable", "visible", "comprable", "lavable"], "negociable", "Se puede negociar."),
    { kind: "build", es: "Eso para nosotros no es negociable", answer: "Das ist für uns nicht verhandelbar", extra: ["Dies", "sind", "sehr"] },
    { kind: "write", es: "Decí que estarían dispuestos a ceder.", references: ["Wir wären bereit, Ihnen entgegenzukommen", "Wir wären bereit entgegenzukommen"] },
    { kind: "dictation", de: "Das lässt sich vertraglich festhalten", es: "Eso se puede dejar fijado en el contrato" },
    { kind: "speak", de: "Wir wären bereit, Ihnen entgegenzukommen", es: "Estaríamos dispuestos a hacerle una concesión" },
  ], "En la oficina", "Una compradora y un vendedor", [
    ["f", "Frau Aydin", "Das Angebot liegt über unserem Budget. Wir sollten die Bedingungen prüfen.", "La oferta está por encima de nuestro presupuesto. Deberíamos revisar las condiciones."],
    ["m", "Herr Roth", "Ich schlage einen Kompromiss vor: zehn Prozent weniger.", "Propongo un punto medio: diez por ciento menos."],
    ["f", "Frau Aydin", "Gut, aber die Garantie ist für uns nicht verhandelbar.", "Bien, pero la garantía para nosotros no es negociable."],
    ["m", "Herr Roth", "Das lässt sich vertraglich festhalten.", "Eso se puede dejar fijado en el contrato."],
  ], [
    ch("¿Qué ofrece Herr Roth?", ["Diez por ciento menos", "Más plazo", "Más cantidad", "Nada"], "«zehn Prozent weniger»"),
    ch("¿Qué no es negociable?", ["La garantía", "El precio", "El plazo", "El color"], "«Garantie»"),
    tf("Todo se deja por escrito.", true, "«vertraglich festhalten»"),
  ]),
  "studie-b2": practice("estudios", "Repasar lectura de estudios con situaciones nuevas.", [
    pcz("Die Studie ___, dass Schlaf wichtig ist.", "El estudio muestra que dormir es importante.", ["zeigt", "isst", "wäscht", "kauft"], "zeigt", "«zeigen»."),
    pcz("Die Ergebnisse sind nur ___ aussagekräftig.", "Los resultados son solo en parte concluyentes.", ["bedingt", "sofort", "lautlos", "täglich"], "bedingt", "Con reservas."),
    pcz("Es besteht ein ___.", "Existe una relación.", ["Zusammenhang", "Schrank", "Teller", "Fenster"], "Zusammenhang", "Relación."),
    qz("¿Qué significa «belegen»?", ["demostrar", "olvidar", "romper", "ocultar"], "demostrar", "Probar con datos."),
    { kind: "build", es: "Según el estudio, la cifra se duplicó", answer: "Laut der Studie hat sich die Zahl verdoppelt", extra: ["Nach", "haben", "halbiert"] },
    { kind: "write", es: "Decí que la muestra era demasiado pequeña.", references: ["Die Stichprobe war zu klein", "Die Stichprobe war zu klein."] },
    { kind: "dictation", de: "Das lässt sich nicht eindeutig belegen", es: "Eso no se puede demostrar con claridad" },
    { kind: "speak", de: "Die Studie zeigt, dass Schlaf wichtig ist", es: "El estudio muestra que dormir es importante" },
  ], "En el laboratorio", "Dos investigadores comentan", [
    ["f", "Dr. Lenz", "Die Studie zeigt, dass Schlaf wichtig ist. Es besteht ein Zusammenhang.", "El estudio muestra que dormir es importante. Existe una relación."],
    ["m", "Herr Said", "Die Ergebnisse sind aber nur bedingt aussagekräftig.", "Pero los resultados son solo en parte concluyentes."],
    ["f", "Dr. Lenz", "Laut der Studie hat sich die Zahl verdoppelt. Die Stichprobe war zu klein.", "Según el estudio, la cifra se duplicó. La muestra era demasiado pequeña."],
    ["m", "Herr Said", "Das lässt sich nicht eindeutig belegen.", "Eso no se puede demostrar con claridad."],
  ], [
    ch("¿Qué muestra el estudio?", ["Que dormir es importante", "Que correr cansa", "Que comer engorda", "Nada"], "«Schlaf wichtig»"),
    ch("¿Qué problema tiene la muestra?", ["Es pequeña", "Es grande", "Es cara", "Es vieja"], "«zu klein»"),
    tf("Los resultados son totalmente claros.", false, "«nur bedingt»"),
  ]),
  "stadt-b2": practice("ciudad", "Repasar urbanismo con situaciones nuevas.", [
    pcz("Die Stadt ___ einen neuen Park.", "La ciudad planea un nuevo parque.", ["plant", "isst", "liest", "kauft"], "plant", "«planen»."),
    pcz("Die Anwohner ___ gegen den Bau.", "Los vecinos protestan contra la obra.", ["protestieren", "kochen", "waschen", "tanzen"], "protestieren", "Reclamar."),
    pcz("Es fehlt an bezahlbarem ___.", "Falta vivienda asequible.", ["Wohnraum", "Wetter", "Obst", "Besuch"], "Wohnraum", "Viviendas."),
    qz("¿Qué significa «umstritten»?", ["controvertido", "caro", "nuevo", "viejo"], "controvertido", "Genera debate."),
    { kind: "build", es: "La carga de tráfico aumentó mucho", answer: "Die Verkehrsbelastung hat stark zugenommen", extra: ["Der", "haben", "wenig"] },
    { kind: "write", es: "Decí que el proyecto se financia con impuestos.", references: ["Das Projekt wird aus Steuergeldern finanziert", "Das Projekt wird mit Steuergeldern finanziert"] },
    { kind: "dictation", de: "Das Bauvorhaben ist umstritten", es: "El proyecto de obra es controvertido" },
    { kind: "speak", de: "Die Stadt plant einen neuen Park", es: "La ciudad planea un nuevo parque" },
  ], "En el concejo", "Dos concejales debaten", [
    ["f", "Frau Beck", "Die Stadt plant einen neuen Park. Das Bauvorhaben ist umstritten.", "La ciudad planea un nuevo parque. El proyecto de obra es controvertido."],
    ["m", "Herr Said", "Die Anwohner protestieren gegen den Bau. Es fehlt an bezahlbarem Wohnraum.", "Los vecinos protestan contra la obra. Falta vivienda asequible."],
    ["f", "Frau Beck", "Das Projekt wird aus Steuergeldern finanziert.", "El proyecto se financia con dinero de los impuestos."],
    ["m", "Herr Said", "Und die Verkehrsbelastung hat stark zugenommen.", "Y la carga de tráfico aumentó mucho."],
  ], [
    ch("¿Qué planea la ciudad?", ["Un parque", "Un estadio", "Un puente", "Un aeropuerto"], "«Park»"),
    ch("¿Qué falta?", ["Vivienda asequible", "Dinero", "Árboles", "Tiempo"], "«bezahlbarem Wohnraum»"),
    tf("El tráfico disminuyó.", false, "«stark zugenommen»"),
  ]),
  "projektkrise-b2": practice("crisis", "Repasar gestión de crisis con situaciones nuevas.", [
    pcz("Das Projekt liegt hinter dem ___.", "El proyecto está atrasado respecto del cronograma.", ["Zeitplan", "Teller", "Garten", "Kuchen"], "Zeitplan", "Cronograma."),
    pcz("Ich übernehme die ___.", "Asumo la responsabilidad.", ["Verantwortung", "Tasche", "Brille", "Decke"], "Verantwortung", "Responsabilidad."),
    pcz("Wir müssen sofort ___.", "Tenemos que corregir el rumbo de inmediato.", ["gegensteuern", "einschlafen", "wegfahren", "aufessen"], "gegensteuern", "Reaccionar."),
    qz("¿Qué significa «Notfallplan»?", ["plan de emergencia", "mapa", "horario", "cuenta"], "plan de emergencia", "Plan para crisis."),
    { kind: "build", es: "Tenemos que hacer los procesos más eficientes", answer: "Wir müssen die Abläufe effizienter gestalten", extra: ["Ihr", "muss", "langsamer"] },
    { kind: "write", es: "Decí que la fecha de entrega no se puede cumplir.", references: ["Der Liefertermin ist nicht mehr zu halten", "Der Liefertermin ist nicht zu halten"] },
    { kind: "dictation", de: "Wir brauchen einen Notfallplan", es: "Necesitamos un plan de emergencia" },
    { kind: "speak", de: "Ich übernehme die Verantwortung dafür", es: "Asumo la responsabilidad por eso" },
  ], "En el equipo", "Dos responsables reaccionan", [
    ["m", "Tom", "Das Projekt liegt hinter dem Zeitplan. Ich übernehme die Verantwortung.", "El proyecto está atrasado respecto del cronograma. Asumo la responsabilidad."],
    ["f", "Lea", "Wir brauchen einen Notfallplan. Wir müssen sofort gegensteuern.", "Necesitamos un plan de emergencia. Tenemos que corregir el rumbo de inmediato."],
    ["m", "Tom", "Und wir müssen die Abläufe effizienter gestalten.", "Y tenemos que hacer los procesos más eficientes."],
    ["f", "Lea", "Einverstanden. Ich informiere den Kunden.", "De acuerdo. Yo informo al cliente."],
  ], [
    ch("¿Quién asume la responsabilidad?", ["Tom", "Lea", "El cliente", "Nadie"], "«Ich übernehme»"),
    ch("¿Qué hará Lea?", ["Informar al cliente", "Renunciar", "Viajar", "Esperar"], "«informiere den Kunden»"),
    tf("Quieren reaccionar de inmediato.", true, "«sofort gegensteuern»"),
  ]),
};

const L: Record<string, Lesson> = {
  "verhandlung-b2": listening("una negociación larga", "Seguir una negociación larga de un contrato.", "En la oficina de una empresa", "Dos negociadores", [
    ["f", "Frau Dietz", "Guten Tag, Herr Neumann. Wir haben Ihr Angebot geprüft.", "Buen día, señor Neumann. Revisamos su oferta."],
    ["m", "Herr Neumann", "Und was ist Ihr Eindruck?", "¿Y cuál es su impresión?"],
    ["f", "Frau Dietz", "Es liegt deutlich über unserem Budget.", "Está claramente por encima de nuestro presupuesto."],
    ["m", "Herr Neumann", "Wir wären bereit, Ihnen entgegenzukommen.", "Estaríamos dispuestos a hacerle una concesión."],
    ["f", "Frau Dietz", "Wie genau stellen Sie sich das vor?", "¿Cómo se lo imagina exactamente?"],
    ["m", "Herr Neumann", "Ich schlage einen Kompromiss vor: zehn Prozent weniger bei zwei Jahren Laufzeit.", "Propongo un punto medio: diez por ciento menos con dos años de plazo."],
    ["f", "Frau Dietz", "Das klingt interessant. Wir sollten die Bedingungen noch einmal prüfen.", "Suena interesante. Deberíamos revisar las condiciones otra vez."],
    ["m", "Herr Neumann", "Selbstverständlich. Was ist Ihnen besonders wichtig?", "Por supuesto. ¿Qué es lo que más le importa?"],
    ["f", "Frau Dietz", "Die Lieferzeit. Das ist für uns nicht verhandelbar.", "El plazo de entrega. Eso para nosotros no es negociable."],
    ["m", "Herr Neumann", "Das lässt sich vertraglich festhalten.", "Eso se puede dejar fijado en el contrato."],
    ["f", "Frau Dietz", "Dann sind wir uns einig.", "Entonces estamos de acuerdo."],
    ["m", "Herr Neumann", "Wunderbar. Ich schicke Ihnen den Entwurf morgen.", "Maravilloso. Le mando el borrador mañana."],
  ], [
    ch("¿Cuánto baja el precio?", ["Diez por ciento", "Veinte por ciento", "Cinco por ciento", "Nada"], "«zehn Prozent»"),
    ch("¿Qué no es negociable?", ["El plazo de entrega", "El color", "El lugar", "El idioma"], "«Lieferzeit»"),
    ch("¿Qué enviará Herr Neumann?", ["El borrador", "El pago", "Una queja", "Nada"], "«Entwurf»"),
    ch("¿Cómo termina la conversación?", ["Con un acuerdo", "Con una pelea", "Sin resultado", "Con una demanda"], "«einig»"),
    tf("La oferta es más barata que el presupuesto.", false, "«über unserem Budget»"),
    tf("Se dejará por escrito.", true, "«vertraglich festhalten»"),
  ]),
  "studie-b2": listening("un seminario largo sobre un estudio", "Seguir una conversación larga sobre resultados de un estudio.", "En un seminario", "Dos colegas discuten", [
    ["f", "Dr. Lenz", "Haben Sie die neue Studie gelesen?", "¿Leyó el nuevo estudio?"],
    ["m", "Herr Roth", "Ja. Laut der Studie hat sich die Zahl verdoppelt.", "Sí. Según el estudio, la cifra se duplicó."],
    ["f", "Dr. Lenz", "Genau. Es besteht ein Zusammenhang zwischen beiden Faktoren.", "Exacto. Existe una relación entre ambos factores."],
    ["m", "Herr Roth", "Das stimmt, aber die Stichprobe war zu klein.", "Es cierto, pero la muestra era demasiado pequeña."],
    ["f", "Dr. Lenz", "Wie viele Personen waren es?", "¿Cuántas personas eran?"],
    ["m", "Herr Roth", "Nur dreißig. Die Ergebnisse sind nur bedingt aussagekräftig.", "Solo treinta. Los resultados son solo en parte concluyentes."],
    ["f", "Dr. Lenz", "Das lässt sich nicht eindeutig belegen.", "Eso no se puede demostrar con claridad."],
    ["m", "Herr Roth", "Richtig. Wir brauchen mehr Daten.", "Correcto. Necesitamos más datos."],
    ["f", "Dr. Lenz", "Die Studie zeigt aber eine klare Tendenz.", "Pero el estudio muestra una tendencia clara."],
    ["m", "Herr Roth", "Eine Tendenz, ja. Ein Beweis ist es nicht.", "Una tendencia, sí. Una prueba no lo es."],
    ["f", "Dr. Lenz", "Dann planen wir eine größere Untersuchung.", "Entonces planeamos una investigación más grande."],
    ["m", "Herr Roth", "Gute Idee. Ich schreibe den Antrag.", "Buena idea. Yo escribo la solicitud."],
  ], [
    ch("¿Cuántas personas había en la muestra?", ["Treinta", "Trescientas", "Tres", "Tres mil"], "«nur dreißig»"),
    ch("¿Qué muestra el estudio?", ["Una tendencia clara", "Una prueba definitiva", "Nada", "Un error"], "«klare Tendenz»"),
    ch("¿Qué planean hacer?", ["Una investigación más grande", "Cerrar el tema", "Publicar ya", "Cancelar"], "«größere Untersuchung»"),
    ch("¿Qué escribirá Herr Roth?", ["La solicitud", "Una carta", "Un libro", "Nada"], "«Antrag»"),
    tf("La muestra es grande.", false, "«zu klein»"),
    tf("Herr Roth cree que es una prueba definitiva.", false, "«Ein Beweis ist es nicht»"),
  ]),
  "stadt-b2": listening("un debate urbano largo", "Seguir un debate largo sobre un proyecto de la ciudad.", "En la radio", "Una conductora y un invitado", [
    ["f", "Frau Beck", "Guten Abend. Heute sprechen wir über den neuen Radweg.", "Buenas noches. Hoy hablamos de la nueva ciclovía."],
    ["m", "Herr Said", "Guten Abend. Das Bauvorhaben ist sehr umstritten.", "Buenas noches. El proyecto de obra es muy controvertido."],
    ["f", "Frau Beck", "Warum protestieren die Anwohner?", "¿Por qué protestan los vecinos?"],
    ["m", "Herr Said", "Sie fürchten Lärm und weniger Parkplätze.", "Temen el ruido y menos lugares de estacionamiento."],
    ["f", "Frau Beck", "Aber die Verkehrsbelastung hat stark zugenommen.", "Pero la carga de tráfico aumentó mucho."],
    ["m", "Herr Said", "Das stimmt. Ein Radweg macht die Straße sicherer.", "Es cierto. Una ciclovía hace la calle más segura."],
    ["f", "Frau Beck", "Wie wird das Projekt finanziert?", "¿Cómo se financia el proyecto?"],
    ["m", "Herr Said", "Aus Steuergeldern. Deshalb gibt es viel Kritik.", "Con dinero de los impuestos. Por eso hay muchas críticas."],
    ["f", "Frau Beck", "Manche sagen, es fehlt an bezahlbarem Wohnraum.", "Algunos dicen que falta vivienda asequible."],
    ["m", "Herr Said", "Ja, das Geld könnte dort besser helfen.", "Sí, el dinero podría ayudar mejor allí."],
    ["f", "Frau Beck", "Der Rat entscheidet nächste Woche.", "El concejo decide la semana próxima."],
    ["m", "Herr Said", "Ich hoffe auf einen guten Kompromiss.", "Espero un buen punto medio."],
  ], [
    ch("¿De qué hablan?", ["De una ciclovía", "De un estadio", "De un puente", "De un parque"], "«Radweg»"),
    ch("¿Qué temen los vecinos?", ["Ruido y menos estacionamiento", "Más lluvia", "Más turistas", "Nada"], "«Lärm und weniger Parkplätze»"),
    ch("¿Cuándo decide el concejo?", ["La semana próxima", "Hoy", "El año que viene", "Nunca"], "«nächste Woche»"),
    ch("¿Qué espera Herr Said?", ["Un buen compromiso", "Una pelea", "Que se cancele", "Nada"], "«guten Kompromiss»"),
    tf("El proyecto se paga con dinero público.", true, "«Steuergeldern»"),
    tf("El tráfico disminuyó.", false, "«stark zugenommen»"),
  ]),
  "projektkrise-b2": listening("una reunión larga de crisis", "Seguir una reunión larga sobre un retraso.", "En la sala de reuniones", "Una jefa y su colega", [
    ["f", "Frau Dietz", "Wir müssen über das Projekt sprechen.", "Tenemos que hablar del proyecto."],
    ["m", "Herr Neumann", "Ich weiß. Es liegt hinter dem Zeitplan.", "Lo sé. Está atrasado respecto del cronograma."],
    ["f", "Frau Dietz", "Der Liefertermin ist nicht mehr zu halten, oder?", "La fecha de entrega ya no se puede cumplir, ¿verdad?"],
    ["m", "Herr Neumann", "Leider nicht. Ich übernehme die Verantwortung dafür.", "Lamentablemente no. Asumo la responsabilidad por eso."],
    ["f", "Frau Dietz", "Was ist die Ursache?", "¿Cuál es la causa?"],
    ["m", "Herr Neumann", "Die Kommunikation im Team war schlecht.", "La comunicación en el equipo fue mala."],
    ["f", "Frau Dietz", "Dann müssen wir sofort gegensteuern.", "Entonces tenemos que corregir el rumbo de inmediato."],
    ["m", "Herr Neumann", "Wir brauchen einen Notfallplan.", "Necesitamos un plan de emergencia."],
    ["f", "Frau Dietz", "Und die Abläufe effizienter gestalten.", "Y hacer los procesos más eficientes."],
    ["m", "Herr Neumann", "Ich organisiere jeden Morgen ein kurzes Treffen.", "Organizo todas las mañanas una reunión corta."],
    ["f", "Frau Dietz", "Gut. Ich informiere heute den Kunden.", "Bien. Yo informo hoy al cliente."],
    ["m", "Herr Neumann", "Danke. Wir schaffen das gemeinsam.", "Gracias. Lo logramos juntos."],
  ], [
    ch("¿Qué problema hay?", ["Un atraso", "Un robo", "Una huelga", "Un incendio"], "«hinter dem Zeitplan»"),
    ch("¿Cuál fue la causa?", ["Mala comunicación", "Falta de dinero", "Una tormenta", "Un virus"], "«Kommunikation»"),
    ch("¿Qué organizará Herr Neumann?", ["Una reunión diaria corta", "Un viaje", "Una fiesta", "Nada"], "«jeden Morgen»"),
    ch("¿Quién informa al cliente?", ["Frau Dietz", "Herr Neumann", "Nadie", "El equipo"], "«Ich informiere … den Kunden»"),
    tf("Herr Neumann niega su responsabilidad.", false, "«übernehme die Verantwortung»"),
    tf("Necesitan un plan de emergencia.", true, "«Notfallplan»"),
  ]),
};

const T: Record<string, Lesson> = {
  "verhandlung-b2": thema("palabras de contratos", "📜", "Sumar palabras de contratos y condiciones.", ["Estas palabras aparecen al negociar un contrato."], ["Contratos."], [
    w("die Vertragsklausel", "la cláusula del contrato", "📜", "Die Vertragsklausel ist unklar formuliert.", "La cláusula del contrato está formulada de manera poco clara."),
    w("die Mindestlaufzeit", "el plazo mínimo", "⏳", "Die Mindestlaufzeit beträgt zwei Jahre.", "El plazo mínimo es de dos años."),
    w("die Vertragsstrafe", "la multa contractual", "⚖️", "Die Vertragsstrafe gilt bei Verspätung.", "La multa contractual rige en caso de demora."),
  ], [
    cz("Die ___ ist unklar formuliert.", "La cláusula del contrato está formulada de manera poco clara.", ["Vertragsklausel", "Mindestlaufzeit", "Vertragsstrafe", "Gabel"], "Vertragsklausel", "Cláusula."),
    cz("Die ___ beträgt zwei Jahre.", "El plazo mínimo es de dos años.", ["Mindestlaufzeit", "Vertragsklausel", "Vertragsstrafe", "Suppe"], "Mindestlaufzeit", "Duración."),
    { kind: "build", es: "La multa contractual rige en caso de demora", answer: "Die Vertragsstrafe gilt bei Verspätung", extra: ["Der", "gelten", "Zeit"] },
    { kind: "write", es: "Decí que el plazo mínimo es de dos años.", references: ["Die Mindestlaufzeit beträgt zwei Jahre", "Die Mindestlaufzeit beträgt zwei Jahre."] },
    { kind: "dictation", de: "Die Vertragsklausel ist unklar formuliert", es: "La cláusula del contrato está formulada de manera poco clara" },
  ], "En la reunión", "Dos juristas revisan", [
    ["f", "Frau Dietz", "Die Vertragsklausel ist unklar formuliert.", "La cláusula del contrato está formulada de manera poco clara."],
    ["m", "Herr Neumann", "Die Mindestlaufzeit beträgt zwei Jahre. Die Vertragsstrafe gilt bei Verspätung.", "El plazo mínimo es de dos años. La multa contractual rige en caso de demora."],
    ["f", "Frau Dietz", "Dann passen wir den Text an.", "Entonces adaptamos el texto."],
  ], [
    ch("¿Qué está poco clara?", ["La cláusula", "La firma", "El precio", "El plazo"], "«Vertragsklausel»"),
    ch("¿Cuánto es el plazo mínimo?", ["Dos años", "Un año", "Un mes", "Diez años"], "«zwei Jahre»"),
    tf("Van a adaptar el texto.", true, "«passen wir den Text an»"),
  ]),
  "studie-b2": thema("palabras de investigación", "🔎", "Sumar palabras de evidencia y datos.", ["Estas palabras aparecen al comentar un estudio."], ["Investigación."], [
    w("die Datenlage", "la situación de los datos", "🗂️", "Die Datenlage ist noch dünn.", "La situación de los datos todavía es escasa."),
    w("die Aussagekraft", "el poder de demostración", "📊", "Die Aussagekraft ist begrenzt.", "El poder de demostración es limitado."),
    w("die Stichprobengröße", "el tamaño de la muestra", "🔢", "Die Stichprobengröße war zu gering.", "El tamaño de la muestra era demasiado reducido."),
  ], [
    cz("Die ___ ist noch dünn.", "La situación de los datos todavía es escasa.", ["Datenlage", "Aussagekraft", "Stichprobengröße", "Gabel"], "Datenlage", "Qué datos hay."),
    cz("Die ___ ist begrenzt.", "El poder de demostración es limitado.", ["Aussagekraft", "Datenlage", "Stichprobengröße", "Suppe"], "Aussagekraft", "Fuerza probatoria."),
    { kind: "build", es: "El tamaño de la muestra era demasiado reducido", answer: "Die Stichprobengröße war zu gering", extra: ["Der", "waren", "hoch"] },
    { kind: "write", es: "Decí que la situación de los datos todavía es escasa.", references: ["Die Datenlage ist noch dünn", "Die Datenlage ist noch dünn."] },
    { kind: "dictation", de: "Die Aussagekraft ist begrenzt", es: "El poder de demostración es limitado" },
  ], "En el seminario", "Dos colegas analizan", [
    ["f", "Dr. Lenz", "Die Datenlage ist noch dünn.", "La situación de los datos todavía es escasa."],
    ["m", "Herr Roth", "Die Stichprobengröße war zu gering. Die Aussagekraft ist begrenzt.", "El tamaño de la muestra era demasiado reducido. El poder de demostración es limitado."],
    ["f", "Dr. Lenz", "Wir brauchen eine neue Erhebung.", "Necesitamos un nuevo relevamiento."],
  ], [
    ch("¿Cómo están los datos?", ["Escasos", "Abundantes", "Perfectos", "Perdidos"], "«dünn»"),
    ch("¿Qué necesitan?", ["Un nuevo relevamiento", "Un premio", "Un viaje", "Una pausa"], "«neue Erhebung»"),
    tf("El poder de demostración es grande.", false, "«begrenzt»"),
  ]),
  "stadt-b2": thema("palabras de urbanismo", "🏗️", "Sumar palabras de planificación urbana.", ["Estas palabras aparecen en debates sobre la ciudad."], ["Ciudad."], [
    w("die Flächennutzung", "el uso del suelo", "🗺️", "Die Flächennutzung wird neu geregelt.", "El uso del suelo se regula de nuevo."),
    w("die Lärmbelastung", "la contaminación sonora", "🔊", "Die Lärmbelastung ist an der Hauptstraße hoch.", "La contaminación sonora es alta en la calle principal."),
    w("die Bürgerbeteiligung", "la participación ciudadana", "🗳️", "Die Bürgerbeteiligung beginnt im Mai.", "La participación ciudadana empieza en mayo."),
  ], [
    cz("Die ___ wird neu geregelt.", "El uso del suelo se regula de nuevo.", ["Flächennutzung", "Lärmbelastung", "Bürgerbeteiligung", "Gabel"], "Flächennutzung", "Para qué se usa el terreno."),
    cz("Die ___ beginnt im Mai.", "La participación ciudadana empieza en mayo.", ["Bürgerbeteiligung", "Flächennutzung", "Lärmbelastung", "Suppe"], "Bürgerbeteiligung", "Los vecinos opinan."),
    { kind: "build", es: "La contaminación sonora es alta en la calle principal", answer: "Die Lärmbelastung ist an der Hauptstraße hoch", extra: ["Der", "sind", "niedrig"] },
    { kind: "write", es: "Decí que la participación ciudadana empieza en mayo.", references: ["Die Bürgerbeteiligung beginnt im Mai", "Die Bürgerbeteiligung beginnt im Mai."] },
    { kind: "dictation", de: "Die Flächennutzung wird neu geregelt", es: "El uso del suelo se regula de nuevo" },
  ], "En el concejo", "Dos concejales comentan", [
    ["f", "Frau Beck", "Die Flächennutzung wird neu geregelt.", "El uso del suelo se regula de nuevo."],
    ["m", "Herr Said", "Die Lärmbelastung ist an der Hauptstraße hoch. Die Bürgerbeteiligung beginnt im Mai.", "La contaminación sonora es alta en la calle principal. La participación ciudadana empieza en mayo."],
    ["f", "Frau Beck", "Gut, dann hören wir die Anwohner.", "Bien, entonces escuchamos a los vecinos."],
  ], [
    ch("¿Qué se regula de nuevo?", ["El uso del suelo", "El tránsito", "El agua", "La luz"], "«Flächennutzung»"),
    ch("¿Cuándo empieza la participación?", ["En mayo", "En junio", "Hoy", "Nunca"], "«im Mai»"),
    tf("Van a escuchar a los vecinos.", true, "«hören wir die Anwohner»"),
  ]),
  "projektkrise-b2": thema("palabras de crisis", "🧯", "Sumar palabras de gestión de crisis.", ["Estas palabras aparecen cuando un proyecto se complica."], ["Crisis."], [
    w("das Krisenmanagement", "la gestión de crisis", "🧯", "Das Krisenmanagement beginnt sofort.", "La gestión de crisis empieza de inmediato."),
    w("die Fehleranalyse", "el análisis de errores", "🔍", "Die Fehleranalyse zeigt zwei Ursachen.", "El análisis de errores muestra dos causas."),
    w("die Terminverschiebung", "la postergación de la fecha", "📆", "Die Terminverschiebung betrifft alle Teams.", "La postergación de la fecha afecta a todos los equipos."),
  ], [
    cz("Das ___ beginnt sofort.", "La gestión de crisis empieza de inmediato.", ["Krisenmanagement", "Fehleranalyse", "Terminverschiebung", "Gabel"], "Krisenmanagement", "Manejar el problema."),
    cz("Die ___ zeigt zwei Ursachen.", "El análisis de errores muestra dos causas.", ["Fehleranalyse", "Krisenmanagement", "Terminverschiebung", "Suppe"], "Fehleranalyse", "Qué falló."),
    { kind: "build", es: "La postergación de la fecha afecta a todos los equipos", answer: "Die Terminverschiebung betrifft alle Teams", extra: ["Der", "betreffen", "keine"] },
    { kind: "write", es: "Decí que el análisis de errores muestra dos causas.", references: ["Die Fehleranalyse zeigt zwei Ursachen", "Die Fehleranalyse zeigt zwei Ursachen."] },
    { kind: "dictation", de: "Das Krisenmanagement beginnt sofort", es: "La gestión de crisis empieza de inmediato" },
  ], "En la reunión", "Una jefa y su colega", [
    ["f", "Frau Dietz", "Das Krisenmanagement beginnt sofort.", "La gestión de crisis empieza de inmediato."],
    ["m", "Herr Neumann", "Die Fehleranalyse zeigt zwei Ursachen. Die Terminverschiebung betrifft alle Teams.", "El análisis de errores muestra dos causas. La postergación de la fecha afecta a todos los equipos."],
    ["f", "Frau Dietz", "Dann informieren wir alle heute.", "Entonces informamos a todos hoy."],
  ], [
    ch("¿Cuándo empieza la gestión de crisis?", ["De inmediato", "Mañana", "El mes próximo", "Nunca"], "«sofort»"),
    ch("¿Cuántas causas muestra el análisis?", ["Dos", "Una", "Cinco", "Ninguna"], "«zwei Ursachen»"),
    tf("Informarán a todos hoy.", true, "«heute»"),
  ]),
};

const F = {
  "verhandlung-b2": { prompt: "Escribí un breve intercambio de negociación: comentás que la oferta supera el presupuesto, proponés un compromiso, marcás un punto no negociable y lo dejás fijado por contrato.", focus: ["Das Angebot liegt deutlich über unserem Budget", "Ich schlage einen Kompromiss vor / Wir wären bereit, Ihnen entgegenzukommen", "Das ist für uns nicht verhandelbar / Das lässt sich vertraglich festhalten"], minSentences: 7 },
  "studie-b2": { prompt: "Escribí un comentario sobre un estudio: qué muestra, qué relación encuentra, qué límites tiene (muestra, datos) y qué haría falta para confirmarlo.", focus: ["Laut der Studie … / Die Studie zeigt, dass …", "Es besteht ein Zusammenhang zwischen …", "Die Stichprobe war zu klein / Das lässt sich nicht eindeutig belegen"], minSentences: 7 },
  "stadt-b2": { prompt: "Escribí tu opinión sobre un proyecto urbano: qué plantea la ciudad, quién protesta, cómo se financia y qué problema (tráfico, vivienda) sigue abierto.", focus: ["Die Stadt plant … / Das Bauvorhaben ist umstritten", "Die Anwohner protestieren gegen … / Das Projekt wird aus Steuergeldern finanziert", "Die Verkehrsbelastung hat zugenommen / Es fehlt an bezahlbarem Wohnraum"], minSentences: 7 },
  "projektkrise-b2": { prompt: "Escribí un informe breve de crisis: qué se atrasó, quién asume la responsabilidad, qué plan de emergencia proponés y cómo mejorar los procesos.", focus: ["Das Projekt liegt hinter dem Zeitplan / Der Liefertermin ist nicht mehr zu halten", "Ich übernehme die Verantwortung dafür", "Wir brauchen einen Notfallplan / Wir müssen sofort gegensteuern"], minSentences: 7 },
};

export const PACK_LEBEN_24: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
