// B2: objeciones matizadas, estructura de informes, rechazos formales y consultas escritas.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("einwand-b2", "Objetar con matices", "🧐", "B2", "Expresar dudas y reservas sin cerrar la conversación.", [
    lesson("b2-ei-bedenken", "Plantear reservas", "Objetar de manera cortés y fundamentada.", "🧩", [
      v("Ich möchte meine Bedenken äußern.", "Quisiera expresar mis reservas.", "🗣️", "Ich möchte meine Bedenken äußern. Der Plan ist riskant.", "Quisiera expresar mis reservas. El plan es riesgoso."),
      v("Das ist eine Frage der Perspektive.", "Es una cuestión de perspectiva.", "👁️", "Das ist eine Frage der Perspektive. Jeder sieht es anders.", "Es una cuestión de perspectiva. Cada uno lo ve distinto."),
      v("Dabei darf man nicht vergessen, dass die Kosten steigen.", "No hay que olvidar que los costos suben.", "💶", "Dabei darf man nicht vergessen, dass die Kosten steigen. Das belastet alle.", "No hay que olvidar que los costos suben. Eso afecta a todos."),
      v("Ich halte das für bedenklich.", "Lo considero preocupante.", "⚠️", "Ich halte das für bedenklich. Es gibt zu viele Risiken.", "Lo considero preocupante. Hay demasiados riesgos."),
      v("Das lässt sich nicht verallgemeinern.", "Eso no se puede generalizar.", "🚫", "Das lässt sich nicht verallgemeinern. Jeder Fall ist anders.", "Eso no se puede generalizar. Cada caso es distinto."),
      v("Es kommt auf den Einzelfall an.", "Depende del caso particular.", "🔍", "Es kommt auf den Einzelfall an. Man muss genau prüfen.", "Depende del caso particular. Hay que revisarlo con cuidado."),
    ], [
      cz("Ich möchte meine ___ äußern.", "Quisiera expresar mis reservas.", ["Bedenken", "Schuhe", "Hände", "Gabeln"], "Bedenken", "Reservas."),
      cz("Das ist eine Frage der ___.", "Es una cuestión de perspectiva.", ["Perspektive", "Straße", "Woche", "Küche"], "Perspektive", "Punto de vista."),
      cz("Ich ___ das für bedenklich.", "Lo considero preocupante.", ["halte", "esse", "gehe", "kaufe"], "halte", "«halten für»."),
      cz("Das lässt sich nicht ___.", "Eso no se puede generalizar.", ["verallgemeinern", "kochen", "tragen", "trinken"], "verallgemeinern", "Generalizar."),
      { kind: "build", es: "Depende del caso particular", answer: "Es kommt auf den Einzelfall an", extra: ["Das", "kam", "Fall"] },
      { kind: "write", es: "Decí que lo considerás preocupante.", references: ["Ich halte das für bedenklich", "Ich halte das für sehr bedenklich"] },
      { kind: "dictation", de: "Ich möchte meine Bedenken äußern", es: "Quisiera expresar mis reservas" },
      { kind: "speak", de: "Das ist eine Frage der Perspektive", es: "Es una cuestión de perspectiva" },
    ], "En una reunión", "Dos colegas discuten un plan", [
      ["f", "Frau Keller", "Ich möchte meine Bedenken äußern. Ich halte das für bedenklich.", "Quisiera expresar mis reservas. Lo considero preocupante."],
      ["m", "Herr Brandt", "Das ist eine Frage der Perspektive. Für uns ist es eine Chance.", "Es una cuestión de perspectiva. Para nosotros es una oportunidad."],
      ["f", "Frau Keller", "Dabei darf man nicht vergessen, dass die Kosten steigen.", "No hay que olvidar que los costos suben."],
      ["m", "Herr Brandt", "Das lässt sich nicht verallgemeinern. Es kommt auf den Einzelfall an.", "Eso no se puede generalizar. Depende del caso particular."],
    ], [
      ch("¿Qué expresa Frau Keller?", ["Reservas", "Entusiasmo", "Una oferta", "Un chiste"], "«Bedenken äußern»"),
      ch("¿Qué opina Herr Brandt del plan?", ["Que es una oportunidad", "Que es un fracaso", "Que es caro", "Que es lento"], "«eine Chance»"),
      tf("Herr Brandt dice que se puede generalizar.", false, "«lässt sich nicht verallgemeinern»"),
    ], ["Objetar sin cerrar el diálogo: primero la reserva, luego el motivo."], []),
  ], "Sos un/a colega alemán/a en una reunión. Tratás de usted. Presentás un plan y el usuario debe plantear reservas con matices; respondés con tus argumentos.", "Guten Tag! Ich stelle Ihnen den neuen Plan vor. Was halten Sie davon?", "¡Buen día! Le presento el nuevo plan. ¿Qué piensa?"),

  unit("bericht-b2", "Estructurar un informe", "📑", "B2", "Presentar causas, resultados y conclusiones con una estructura clara.", [
    lesson("b2-be-aufbau", "Frases de un informe", "Ordenar y presentar un informe.", "🗂️", [
      v("Ich möchte das kurz zusammenfassen.", "Quisiera resumirlo brevemente.", "📝", "Ich möchte das kurz zusammenfassen. Es sind drei Punkte.", "Quisiera resumirlo brevemente. Son tres puntos."),
      v("Der Bericht gliedert sich in drei Teile.", "El informe se divide en tres partes.", "🧱", "Der Bericht gliedert sich in drei Teile. Der erste ist kurz.", "El informe se divide en tres partes. La primera es corta."),
      v("Zunächst werde ich auf die Ursachen eingehen.", "Primero voy a tratar las causas.", "1️⃣", "Zunächst werde ich auf die Ursachen eingehen. Danach folgen die Folgen.", "Primero voy a tratar las causas. Después siguen las consecuencias."),
      v("In der Praxis sieht das anders aus.", "En la práctica se ve distinto.", "🛠️", "In der Praxis sieht das anders aus. Die Zahlen zeigen es.", "En la práctica se ve distinto. Las cifras lo muestran."),
      v("Die Ergebnisse sind eindeutig.", "Los resultados son claros.", "✅", "Die Ergebnisse sind eindeutig. Es gibt keinen Zweifel.", "Los resultados son claros. No hay duda."),
      v("Abschließend möchte ich betonen, dass das Thema wichtig bleibt.", "Para terminar quisiera subrayar que el tema sigue siendo importante.", "🏁", "Abschließend möchte ich betonen, dass das Thema wichtig bleibt. Danke.", "Para terminar quisiera subrayar que el tema sigue siendo importante. Gracias."),
    ], [
      cz("Ich möchte das kurz ___.", "Quisiera resumirlo brevemente.", ["zusammenfassen", "kochen", "tragen", "trinken"], "zusammenfassen", "Resumir."),
      cz("Der Bericht ___ sich in drei Teile.", "El informe se divide en tres partes.", ["gliedert", "kocht", "trägt", "trinkt"], "gliedert", "«sich gliedern»."),
      cz("Zunächst werde ich auf die ___ eingehen.", "Primero voy a tratar las causas.", ["Ursachen", "Schuhe", "Hände", "Gabeln"], "Ursachen", "Causas."),
      cz("Die Ergebnisse sind ___.", "Los resultados son claros.", ["eindeutig", "essbar", "tragbar", "trinkbar"], "eindeutig", "Sin ambigüedad."),
      { kind: "build", es: "En la práctica se ve distinto", answer: "In der Praxis sieht das anders aus", extra: ["Die", "sehen", "gleich"] },
      { kind: "write", es: "Decí que los resultados son claros.", references: ["Die Ergebnisse sind eindeutig", "Die Ergebnisse sind sehr eindeutig"] },
      { kind: "dictation", de: "Der Bericht gliedert sich in drei Teile", es: "El informe se divide en tres partes" },
      { kind: "speak", de: "Zunächst werde ich auf die Ursachen eingehen", es: "Primero voy a tratar las causas" },
    ], "Una presentación", "Una analista presenta su informe", [
      ["f", "Frau Lenz", "Der Bericht gliedert sich in drei Teile. Zunächst werde ich auf die Ursachen eingehen.", "El informe se divide en tres partes. Primero voy a tratar las causas."],
      ["m", "Herr Hahn", "Und wie sieht es in der Praxis aus?", "¿Y cómo se ve en la práctica?"],
      ["f", "Frau Lenz", "In der Praxis sieht das anders aus. Die Ergebnisse sind aber eindeutig.", "En la práctica se ve distinto. Pero los resultados son claros."],
      ["m", "Herr Hahn", "Dann fassen Sie das bitte kurz zusammen.", "Entonces resúmalo brevemente, por favor."],
    ], [
      ch("¿En cuántas partes se divide el informe?", ["Tres", "Dos", "Cuatro", "Cinco"], "«drei Teile»"),
      ch("¿Qué trata primero?", ["Las causas", "Las consecuencias", "Los costos", "Las soluciones"], "«Ursachen»"),
      tf("Los resultados son poco claros.", false, "«eindeutig»"),
    ], ["Un informe B2 anuncia siempre su estructura al principio."], []),
  ], "Sos un/a jefe/a alemán/a. Tratás de usted. Le pedís al usuario que presente un breve informe con estructura (causas, resultados, conclusión) y le hacés una pregunta.", "Guten Tag! Bitte stellen Sie mir Ihren Bericht kurz vor.", "¡Buen día! Preséntame brevemente su informe, por favor."),

  unit("absage-b2", "Rechazar con cortesía", "🙏", "B2", "Decir que no por escrito sin cerrar la puerta y ofrecer alternativas.", [
    lesson("b2-ab-ablehnen", "Rechazos formales", "Rechazar una oferta con tacto.", "✉️", [
      v("Ich bedaure, Ihnen mitteilen zu müssen, dass das nicht möglich ist.", "Lamento tener que informarle que eso no es posible.", "😔", "Ich bedaure, Ihnen mitteilen zu müssen, dass das nicht möglich ist. Das Budget fehlt.", "Lamento tener que informarle que eso no es posible. Falta presupuesto."),
      v("Leider muss ich Ihr Angebot ablehnen.", "Lamentablemente tengo que rechazar su oferta.", "🚫", "Leider muss ich Ihr Angebot ablehnen. Die Frist ist zu kurz.", "Lamentablemente tengo que rechazar su oferta. El plazo es demasiado corto."),
      v("Ich bitte um Verständnis.", "Pido su comprensión.", "🙏", "Ich bitte um Verständnis. Es gibt keinen anderen Weg.", "Pido su comprensión. No hay otro camino."),
      v("Wir bedauern die Unannehmlichkeiten.", "Lamentamos las molestias.", "😟", "Wir bedauern die Unannehmlichkeiten. Wir suchen eine Lösung.", "Lamentamos las molestias. Buscamos una solución."),
      v("Ich schlage Ihnen eine Alternative vor.", "Le propongo una alternativa.", "🔀", "Ich schlage Ihnen eine Alternative vor. Sie ist günstiger.", "Le propongo una alternativa. Es más barata."),
      v("Ich hoffe auf eine künftige Zusammenarbeit.", "Espero una colaboración futura.", "🤝", "Ich hoffe auf eine künftige Zusammenarbeit. Bleiben wir in Kontakt.", "Espero una colaboración futura. Sigamos en contacto."),
    ], [
      cz("Ich ___, Ihnen mitteilen zu müssen, dass das nicht möglich ist.", "Lamento tener que informarle que eso no es posible.", ["bedaure", "freue", "gehe", "lese"], "bedaure", "Lamentar."),
      cz("Leider muss ich Ihr Angebot ___.", "Lamentablemente tengo que rechazar su oferta.", ["ablehnen", "essen", "lesen", "kochen"], "ablehnen", "Rechazar."),
      cz("Ich bitte um ___.", "Pido su comprensión.", ["Verständnis", "Zucker", "Wasser", "Papier"], "Verständnis", "Comprensión."),
      cz("Ich ___ Ihnen eine Alternative vor.", "Le propongo una alternativa.", ["schlage", "kaufe", "esse", "lese"], "schlage", "«vorschlagen»."),
      { kind: "build", es: "Lamentamos las molestias", answer: "Wir bedauern die Unannehmlichkeiten", extra: ["Ich", "bedauert", "Freuden"] },
      { kind: "write", es: "Decí que esperás una colaboración futura.", references: ["Ich hoffe auf eine künftige Zusammenarbeit", "Ich hoffe auf eine zukünftige Zusammenarbeit"] },
      { kind: "dictation", de: "Ich bitte um Verständnis", es: "Pido su comprensión" },
      { kind: "speak", de: "Leider muss ich Ihr Angebot ablehnen", es: "Lamentablemente tengo que rechazar su oferta" },
    ], "Un mail de respuesta", "Una gerente responde a un proveedor", [
      ["f", "Frau Dietz", "Leider muss ich Ihr Angebot ablehnen. Ich bitte um Verständnis.", "Lamentablemente tengo que rechazar su oferta. Pido su comprensión."],
      ["m", "Herr Roth", "Schade. Woran liegt es?", "Qué pena. ¿A qué se debe?"],
      ["f", "Frau Dietz", "Das Budget fehlt. Ich schlage Ihnen eine Alternative vor.", "Falta presupuesto. Le propongo una alternativa."],
      ["m", "Herr Roth", "Gern. Ich hoffe auf eine künftige Zusammenarbeit.", "Con gusto. Espero una colaboración futura."],
    ], [
      ch("¿Qué hace Frau Dietz?", ["Rechaza la oferta", "La acepta", "Pide más tiempo", "Cambia de proveedor"], "«ablehnen»"),
      ch("¿Por qué?", ["Falta presupuesto", "El precio es alto", "El plazo es largo", "No le interesa"], "«Das Budget fehlt»"),
      tf("Herr Roth se enoja.", false, "«Gern»"),
    ], ["Un buen rechazo B2: lamentás, explicás, ofrecés una alternativa y dejás la puerta abierta."], []),
  ], "Sos un/a proveedor/a alemán/a. Tratás de usted. Recibís el rechazo del usuario y reaccionás; el usuario debe rechazar con tacto, dar el motivo y ofrecer una alternativa.", "Guten Tag! Ich habe Ihre Nachricht erhalten. Was bedeutet das für unser Angebot?", "¡Buen día! Recibí su mensaje. ¿Qué significa eso para nuestra oferta?"),

  unit("nachfrage-b2", "Consultar por escrito", "❓", "B2", "Hacer una consulta formal y pedir información adicional.", [
    lesson("b2-na-anfrage", "Preguntar y pedir datos", "Formular una consulta formal por escrito.", "📨", [
      v("Ich möchte nachfragen, ob das Angebot noch gilt.", "Quisiera consultar si la oferta sigue vigente.", "❓", "Ich möchte nachfragen, ob das Angebot noch gilt. Es ist wichtig für mich.", "Quisiera consultar si la oferta sigue vigente. Es importante para mí."),
      v("Könnten Sie mir bitte weitere Informationen zusenden?", "¿Podría enviarme más información, por favor?", "📬", "Könnten Sie mir bitte weitere Informationen zusenden? Ich brauche die Preise.", "¿Podría enviarme más información, por favor? Necesito los precios."),
      v("Ich melde mich in dieser Angelegenheit.", "Me comunico por este asunto.", "📌", "Ich melde mich in dieser Angelegenheit. Es geht um meinen Vertrag.", "Me comunico por este asunto. Se trata de mi contrato."),
      v("Ich wäre Ihnen dankbar, wenn Sie das bis Montag prüfen würden.", "Le agradecería que lo revisara para el lunes.", "🙏", "Ich wäre Ihnen dankbar, wenn Sie das bis Montag prüfen würden. Es ist dringend.", "Le agradecería que lo revisara para el lunes. Es urgente."),
      v("Bis wann kann ich mit einer Antwort rechnen?", "¿Para cuándo puedo contar con una respuesta?", "⏳", "Bis wann kann ich mit einer Antwort rechnen? Ich muss planen.", "¿Para cuándo puedo contar con una respuesta? Tengo que planificar."),
      v("Vielen Dank für Ihre Bemühungen.", "Muchas gracias por sus esfuerzos.", "🤝", "Vielen Dank für Ihre Bemühungen. Das weiß ich zu schätzen.", "Muchas gracias por sus esfuerzos. Lo aprecio."),
    ], [
      cz("Ich möchte ___, ob das Angebot noch gilt.", "Quisiera consultar si la oferta sigue vigente.", ["nachfragen", "essen", "lesen", "kochen"], "nachfragen", "Consultar."),
      cz("Könnten Sie mir bitte weitere Informationen ___?", "¿Podría enviarme más información, por favor?", ["zusenden", "essen", "lesen", "kochen"], "zusenden", "Enviar."),
      cz("Ich melde mich in dieser ___.", "Me comunico por este asunto.", ["Angelegenheit", "Küche", "Straße", "Woche"], "Angelegenheit", "Asunto."),
      cz("Bis wann kann ich mit einer Antwort ___?", "¿Para cuándo puedo contar con una respuesta?", ["rechnen", "essen", "lesen", "kochen"], "rechnen", "«rechnen mit»."),
      { kind: "build", es: "Muchas gracias por sus esfuerzos", answer: "Vielen Dank für Ihre Bemühungen", extra: ["Danke", "Ihr", "Fragen"] },
      { kind: "write", es: "Preguntá para cuándo podés contar con una respuesta.", references: ["Bis wann kann ich mit einer Antwort rechnen", "Bis wann kann ich mit einer Antwort rechnen?"] },
      { kind: "dictation", de: "Ich melde mich in dieser Angelegenheit", es: "Me comunico por este asunto" },
      { kind: "speak", de: "Könnten Sie mir bitte weitere Informationen zusenden", es: "¿Podría enviarme más información, por favor?" },
    ], "Un mail de consulta", "Una clienta y un empleado", [
      ["f", "Frau Aydin", "Ich melde mich in dieser Angelegenheit. Ich möchte nachfragen, ob das Angebot noch gilt.", "Me comunico por este asunto. Quisiera consultar si la oferta sigue vigente."],
      ["m", "Herr Neumann", "Ja, es gilt noch bis Ende des Monats.", "Sí, sigue vigente hasta fin de mes."],
      ["f", "Frau Aydin", "Könnten Sie mir weitere Informationen zusenden? Bis wann kann ich mit einer Antwort rechnen?", "¿Podría enviarme más información? ¿Para cuándo puedo contar con una respuesta?"],
      ["m", "Herr Neumann", "Bis Freitag. Vielen Dank für Ihre Geduld.", "Para el viernes. Muchas gracias por su paciencia."],
    ], [
      ch("¿Qué consulta Frau Aydin?", ["Si la oferta sigue vigente", "El precio", "La dirección", "El horario"], "«ob das Angebot noch gilt»"),
      ch("¿Hasta cuándo vale la oferta?", ["Hasta fin de mes", "Hasta mañana", "Hasta el lunes", "Siempre"], "«Ende des Monats»"),
      tf("Herr Neumann responde para el viernes.", true, "«Bis Freitag»"),
    ], ["Una consulta formal B2: asunto claro, pedido concreto y plazo."], []),
  ], "Sos un/a empleado/a alemán/a de atención. Tratás de usted. El usuario hace una consulta formal; pedís precisiones y prometés una respuesta con plazo.", "Guten Tag! Sie haben eine Anfrage? Worum geht es?", "¡Buen día! ¿Tiene una consulta? ¿De qué se trata?"),
];

const R: Record<string, Lesson> = {
  "einwand-b2": reading("Bedenken im Team", "Leer un debate con reservas.", [], [], "Eine Frage der Perspektive",
    ["Im Team gibt es einen Plan für ein neues Büro. Frau Keller sagt: Ich möchte meine Bedenken äußern. Ich halte das für bedenklich, weil die Kosten steigen. Herr Brandt antwortet: Das ist eine Frage der Perspektive. Für uns ist es eine Chance.", "Frau Keller entgegnet: Dabei darf man nicht vergessen, dass nicht alle zustimmen. Herr Brandt sagt: Das lässt sich nicht verallgemeinern. Es kommt auf den Einzelfall an. Am Ende vereinbaren sie, den Plan noch einmal zu prüfen."],
    ["En el equipo hay un plan para una nueva oficina. La señora Keller dice: quisiera expresar mis reservas. Lo considero preocupante porque los costos suben. El señor Brandt responde: es una cuestión de perspectiva. Para nosotros es una oportunidad.", "La señora Keller replica: no hay que olvidar que no todos están de acuerdo. El señor Brandt dice: eso no se puede generalizar. Depende del caso particular. Al final acuerdan revisar el plan otra vez."],
    [{ type: "choice", q: "¿Qué plan discuten?", options: ["Una nueva oficina", "Un viaje", "Un curso", "Un aumento"], answer: "Una nueva oficina", why: "«neues Büro»" },
     { type: "choice", q: "¿Por qué tiene reservas Frau Keller?", options: ["Los costos suben", "Es lento", "Es feo", "Es lejos"], answer: "Los costos suben", why: "«die Kosten steigen»" },
     { type: "choice", q: "¿Cómo ve Herr Brandt el plan?", options: ["Como una oportunidad", "Como un fracaso", "Como una carga", "Como una broma"], answer: "Como una oportunidad", why: "«eine Chance»" },
     { type: "tf", q: "Herr Brandt dice que se puede generalizar.", answer: false, why: "«nicht verallgemeinern»" },
     { type: "tf", q: "Acuerdan revisar el plan.", answer: true, why: "«noch einmal zu prüfen»" },
     { type: "tf", q: "Todos están de acuerdo.", answer: false, why: "«nicht alle zustimmen»" }]),
  "bericht-b2": reading("Ein Bericht in drei Teilen", "Leer la estructura de un informe.", [], [], "Ursachen, Folgen, Ergebnis",
    ["Frau Lenz stellt ihren Bericht vor. Er gliedert sich in drei Teile. Zunächst geht sie auf die Ursachen ein. Danach folgen die Folgen. In der Praxis sieht das anders aus als in der Theorie, sagt sie.", "Die Ergebnisse sind eindeutig. Abschließend möchte sie betonen, dass das Thema wichtig bleibt. Herr Hahn bittet sie, das kurz zusammenzufassen, und sie nennt noch einmal die drei Hauptpunkte."],
    ["La señora Lenz presenta su informe. Se divide en tres partes. Primero trata las causas. Después siguen las consecuencias. En la práctica se ve distinto que en la teoría, dice.", "Los resultados son claros. Para terminar quisiera subrayar que el tema sigue siendo importante. El señor Hahn le pide que lo resuma brevemente y ella nombra de nuevo los tres puntos principales."],
    [{ type: "choice", q: "¿En cuántas partes se divide el informe?", options: ["Tres", "Dos", "Cuatro", "Cinco"], answer: "Tres", why: "«drei Teile»" },
     { type: "choice", q: "¿Qué trata primero?", options: ["Las causas", "Las consecuencias", "Las soluciones", "El presupuesto"], answer: "Las causas", why: "«Ursachen»" },
     { type: "choice", q: "¿Cómo son los resultados?", options: ["Claros", "Confusos", "Malos", "Dudosos"], answer: "Claros", why: "«eindeutig»" },
     { type: "tf", q: "En la práctica es igual que en la teoría.", answer: false, why: "«sieht das anders aus»" },
     { type: "tf", q: "Frau Lenz resume al final.", answer: true, why: "«nennt noch einmal»" },
     { type: "tf", q: "El tema ya no es importante.", answer: false, why: "«wichtig bleibt»" }]),
  "absage-b2": reading("Eine höfliche Absage", "Leer un rechazo formal con tacto.", [], [], "Nein, aber freundlich",
    ["Frau Dietz schreibt an einen Lieferanten: Leider muss ich Ihr Angebot ablehnen. Ich bitte um Verständnis, denn das Budget fehlt. Wir bedauern die Unannehmlichkeiten, die Ihnen entstehen.", "Dann macht sie einen Vorschlag: Ich schlage Ihnen eine Alternative vor. Sie ist günstiger. Zum Schluss schreibt sie: Ich hoffe auf eine künftige Zusammenarbeit. Der Lieferant antwortet freundlich und nimmt den Vorschlag an."],
    ["La señora Dietz le escribe a un proveedor: lamentablemente tengo que rechazar su oferta. Pido su comprensión, porque falta presupuesto. Lamentamos las molestias que esto le causa.", "Después hace una propuesta: le propongo una alternativa. Es más barata. Al final escribe: espero una colaboración futura. El proveedor responde amablemente y acepta la propuesta."],
    [{ type: "choice", q: "¿Qué hace Frau Dietz?", options: ["Rechaza una oferta", "Acepta una oferta", "Pide un descuento", "Cancela un pedido"], answer: "Rechaza una oferta", why: "«ablehnen»" },
     { type: "choice", q: "¿Por qué lo hace?", options: ["Falta presupuesto", "Es de mala calidad", "Es lento", "Es lejos"], answer: "Falta presupuesto", why: "«das Budget fehlt»" },
     { type: "choice", q: "¿Qué propone?", options: ["Una alternativa más barata", "Un descuento", "Un plazo", "Un contrato"], answer: "Una alternativa más barata", why: "«günstiger»" },
     { type: "tf", q: "El proveedor se enoja.", answer: false, why: "«antwortet freundlich»" },
     { type: "tf", q: "Frau Dietz espera una colaboración futura.", answer: true, why: "«künftige Zusammenarbeit»" },
     { type: "tf", q: "El proveedor acepta el cambio.", answer: true, why: "«nimmt den Vorschlag an»" }]),
  "nachfrage-b2": reading("Eine Anfrage per Mail", "Leer una consulta formal por mail.", [], [], "Eine Nachfrage mit Frist",
    ["Frau Aydin schreibt: Ich melde mich in dieser Angelegenheit. Ich möchte nachfragen, ob das Angebot noch gilt. Könnten Sie mir bitte weitere Informationen zusenden? Ich wäre Ihnen dankbar, wenn Sie das bis Montag prüfen würden.", "Sie fragt außerdem: Bis wann kann ich mit einer Antwort rechnen? Herr Neumann antwortet: Das Angebot gilt bis Ende des Monats. Sie bekommen die Informationen bis Freitag. Frau Aydin bedankt sich für seine Bemühungen."],
    ["La señora Aydin escribe: me comunico por este asunto. Quisiera consultar si la oferta sigue vigente. ¿Podría enviarme más información, por favor? Le agradecería que lo revisara para el lunes.", "También pregunta: ¿para cuándo puedo contar con una respuesta? El señor Neumann responde: la oferta vale hasta fin de mes. Recibirá la información para el viernes. La señora Aydin agradece sus esfuerzos."],
    [{ type: "choice", q: "¿Qué consulta Frau Aydin?", options: ["Si la oferta sigue vigente", "Un precio", "Un horario", "Una dirección"], answer: "Si la oferta sigue vigente", why: "«ob das Angebot noch gilt»" },
     { type: "choice", q: "¿Hasta cuándo vale la oferta?", options: ["Hasta fin de mes", "Hasta el lunes", "Hasta el viernes", "Hasta mañana"], answer: "Hasta fin de mes", why: "«Ende des Monats»" },
     { type: "choice", q: "¿Para cuándo recibirá la información?", options: ["Para el viernes", "Para hoy", "Para el lunes", "Para fin de mes"], answer: "Para el viernes", why: "«bis Freitag»" },
     { type: "tf", q: "Frau Aydin quiere que lo revisen para el lunes.", answer: true, why: "«bis Montag prüfen»" },
     { type: "tf", q: "Herr Neumann rechaza la consulta.", answer: false, why: "«antwortet»" },
     { type: "tf", q: "Frau Aydin agradece.", answer: true, why: "«bedankt sich»" }]),
};

const P: Record<string, Lesson> = {
  "einwand-b2": practice("reservas", "Repasar frases de objeción con temas nuevos.", [
    pcz("Ich möchte meine ___ äußern.", "Quisiera expresar mis reservas.", ["Bedenken", "Schuhe", "Hände", "Gabeln"], "Bedenken", "Reservas."),
    pcz("Das lässt sich nicht ___.", "Eso no se puede generalizar.", ["verallgemeinern", "kochen", "tragen", "trinken"], "verallgemeinern", "Generalizar."),
    pcz("Es kommt auf den ___ an.", "Depende del caso particular.", ["Einzelfall", "Teller", "Weg", "Tisch"], "Einzelfall", "Caso."),
    qz("¿Qué significa «bedenklich»?", ["preocupante", "alegre", "barato", "rápido"], "preocupante", "Genera dudas."),
    { kind: "build", es: "Es una cuestión de perspectiva", answer: "Das ist eine Frage der Perspektive", extra: ["Es", "sind", "Zeit"] },
    { kind: "write", es: "Decí que no hay que olvidar que los costos suben.", references: ["Dabei darf man nicht vergessen, dass die Kosten steigen", "Man darf nicht vergessen, dass die Kosten steigen"] },
    { kind: "dictation", de: "Ich halte das für bedenklich", es: "Lo considero preocupante" },
    { kind: "speak", de: "Es kommt auf den Einzelfall an", es: "Depende del caso particular" },
  ], "En una reunión", "Dos colegas discuten", [
    ["m", "Herr Said", "Ich möchte meine Bedenken zum Plan äußern. Er ist riskant.", "Quisiera expresar mis reservas sobre el plan. Es riesgoso."],
    ["f", "Frau Keller", "Das ist eine Frage der Perspektive.", "Es una cuestión de perspectiva."],
    ["m", "Herr Said", "Dabei darf man nicht vergessen, dass wir kaum Zeit haben.", "No hay que olvidar que casi no tenemos tiempo."],
    ["f", "Frau Keller", "Das lässt sich nicht verallgemeinern. Es kommt auf den Einzelfall an.", "Eso no se puede generalizar. Depende del caso particular."],
  ], [
    ch("¿Qué critica Herr Said?", ["Que el plan es riesgoso", "Que es caro", "Que es lento", "Que es feo"], "«riskant»"),
    ch("¿Qué no hay que olvidar?", ["Que casi no hay tiempo", "Que hay dinero", "Que hay personal", "Que hay apoyo"], "«kaum Zeit»"),
    tf("Frau Keller acepta generalizar.", false, "«nicht verallgemeinern»"),
  ]),
  "bericht-b2": practice("informe", "Repasar frases de informe con temas nuevos.", [
    pcz("Ich möchte das kurz ___.", "Quisiera resumirlo brevemente.", ["zusammenfassen", "kochen", "tragen", "trinken"], "zusammenfassen", "Resumir."),
    pcz("Der Bericht ___ sich in zwei Teile.", "El informe se divide en dos partes.", ["gliedert", "kocht", "trägt", "trinkt"], "gliedert", "«sich gliedern»."),
    pcz("Die ___ sind eindeutig.", "Los resultados son claros.", ["Ergebnisse", "Gabeln", "Hände", "Schuhe"], "Ergebnisse", "Resultados."),
    qz("¿Qué significa «abschließend»?", ["para terminar", "al principio", "a veces", "nunca"], "para terminar", "Cierre."),
    { kind: "build", es: "Primero voy a tratar las causas", answer: "Zunächst werde ich auf die Ursachen eingehen", extra: ["Danach", "wirst", "Folgen"] },
    { kind: "write", es: "Decí que en la práctica se ve distinto.", references: ["In der Praxis sieht das anders aus", "In der Praxis sieht es anders aus"] },
    { kind: "dictation", de: "Die Ergebnisse sind eindeutig", es: "Los resultados son claros" },
    { kind: "speak", de: "Der Bericht gliedert sich in zwei Teile", es: "El informe se divide en dos partes" },
  ], "Una exposición", "Un analista y una jefa", [
    ["m", "Herr Hahn", "Der Bericht gliedert sich in zwei Teile. Zunächst gehe ich auf die Ursachen ein.", "El informe se divide en dos partes. Primero trato las causas."],
    ["f", "Frau Lenz", "Und wie sind die Ergebnisse?", "¿Y cómo son los resultados?"],
    ["m", "Herr Hahn", "Die Ergebnisse sind eindeutig. In der Praxis sieht das aber anders aus.", "Los resultados son claros. Pero en la práctica se ve distinto."],
    ["f", "Frau Lenz", "Dann fassen Sie das bitte kurz zusammen.", "Entonces resúmalo brevemente, por favor."],
  ], [
    ch("¿En cuántas partes se divide el informe?", ["Dos", "Tres", "Cuatro", "Una"], "«zwei Teile»"),
    ch("¿Cómo son los resultados?", ["Claros", "Confusos", "Malos", "Dudosos"], "«eindeutig»"),
    tf("En la práctica se ve igual.", false, "«anders»"),
  ]),
  "absage-b2": practice("rechazo", "Repasar frases de rechazo con situaciones nuevas.", [
    pcz("Leider muss ich Ihr Angebot ___.", "Lamentablemente tengo que rechazar su oferta.", ["ablehnen", "essen", "lesen", "kochen"], "ablehnen", "Rechazar."),
    pcz("Ich bitte um ___.", "Pido su comprensión.", ["Verständnis", "Zucker", "Wasser", "Papier"], "Verständnis", "Comprensión."),
    pcz("Wir ___ die Unannehmlichkeiten.", "Lamentamos las molestias.", ["bedauern", "kaufen", "essen", "lesen"], "bedauern", "Lamentar."),
    qz("¿Qué significa «Alternative»?", ["alternativa", "pregunta", "plazo", "precio"], "alternativa", "Otra opción."),
    { kind: "build", es: "Le propongo una alternativa", answer: "Ich schlage Ihnen eine Alternative vor", extra: ["Wir", "schlägt", "Preis"] },
    { kind: "write", es: "Decí que esperás una colaboración futura.", references: ["Ich hoffe auf eine künftige Zusammenarbeit", "Ich hoffe auf eine zukünftige Zusammenarbeit"] },
    { kind: "dictation", de: "Ich bedaure, Ihnen mitteilen zu müssen, dass das nicht möglich ist", es: "Lamento tener que informarle que eso no es posible" },
    { kind: "speak", de: "Ich bitte um Verständnis", es: "Pido su comprensión" },
  ], "Una respuesta", "Una gerente y un proveedor", [
    ["f", "Frau Beck", "Ich bedaure, Ihnen mitteilen zu müssen, dass wir das Angebot ablehnen.", "Lamento tener que informarle que rechazamos la oferta."],
    ["m", "Herr Roth", "Das ist schade. Gibt es einen Grund?", "Es una pena. ¿Hay un motivo?"],
    ["f", "Frau Beck", "Die Frist ist zu kurz. Ich schlage Ihnen eine Alternative vor.", "El plazo es demasiado corto. Le propongo una alternativa."],
    ["m", "Herr Roth", "Gern. Ich hoffe auf eine künftige Zusammenarbeit.", "Con gusto. Espero una colaboración futura."],
  ], [
    ch("¿Qué hace Frau Beck?", ["Rechaza la oferta", "La acepta", "Pide más información", "Cambia el plazo"], "«ablehnen»"),
    ch("¿Cuál es el motivo?", ["El plazo es corto", "El precio es alto", "Falta personal", "No le interesa"], "«Die Frist ist zu kurz»"),
    tf("Herr Roth se enoja.", false, "«Gern»"),
  ]),
  "nachfrage-b2": practice("consulta", "Repasar frases de consulta con situaciones nuevas.", [
    pcz("Ich möchte ___, ob der Termin noch frei ist.", "Quisiera consultar si el turno sigue libre.", ["nachfragen", "essen", "lesen", "kochen"], "nachfragen", "Consultar."),
    pcz("Ich melde mich in dieser ___.", "Me comunico por este asunto.", ["Angelegenheit", "Küche", "Straße", "Woche"], "Angelegenheit", "Asunto."),
    pcz("Vielen Dank für Ihre ___.", "Muchas gracias por sus esfuerzos.", ["Bemühungen", "Gabeln", "Hände", "Schuhe"], "Bemühungen", "Esfuerzos."),
    qz("¿Qué significa «zusenden»?", ["enviar", "recibir", "borrar", "leer"], "enviar", "Verbo separable."),
    { kind: "build", es: "¿Para cuándo puedo contar con una respuesta?", answer: "Bis wann kann ich mit einer Antwort rechnen", extra: ["Wer", "kannst", "Frage"] },
    { kind: "write", es: "Pedí más información por escrito.", references: ["Könnten Sie mir bitte weitere Informationen zusenden", "Könnten Sie mir weitere Informationen zusenden"] },
    { kind: "dictation", de: "Ich wäre Ihnen dankbar, wenn Sie das bis Montag prüfen würden", es: "Le agradecería que lo revisara para el lunes" },
    { kind: "speak", de: "Bis wann kann ich mit einer Antwort rechnen", es: "¿Para cuándo puedo contar con una respuesta?" },
  ], "Una consulta", "Un cliente y una empleada", [
    ["m", "Herr Said", "Ich melde mich in dieser Angelegenheit. Ich möchte nachfragen, ob der Termin noch frei ist.", "Me comunico por este asunto. Quisiera consultar si el turno sigue libre."],
    ["f", "Frau Keller", "Ja. Er ist noch frei.", "Sí. Sigue libre."],
    ["m", "Herr Said", "Könnten Sie mir bitte weitere Informationen zusenden? Bis wann kann ich mit einer Antwort rechnen?", "¿Podría enviarme más información? ¿Para cuándo puedo contar con una respuesta?"],
    ["f", "Frau Keller", "Bis Mittwoch. Vielen Dank für Ihre Geduld.", "Para el miércoles. Muchas gracias por su paciencia."],
  ], [
    ch("¿Qué consulta Herr Said?", ["Si el turno sigue libre", "El precio", "La dirección", "El horario"], "«ob der Termin noch frei ist»"),
    ch("¿Para cuándo recibe respuesta?", ["Hasta el miércoles", "Hasta el lunes", "Hoy", "Nunca"], "«Bis Mittwoch»"),
    tf("El turno ya no está libre.", false, "«Er ist noch frei»"),
  ]),
};

const L: Record<string, Lesson> = {
  "einwand-b2": listening("una reunión larga", "Seguir una reunión con reservas y réplicas.", "Una reunión", "Dos colegas debaten un plan", [
    ["f", "Frau Keller", "Wir sprechen heute über den Umzug in ein neues Büro.", "Hoy hablamos de la mudanza a una nueva oficina."],
    ["m", "Herr Brandt", "Ich finde die Idee gut. Das Büro ist größer.", "Me parece buena idea. La oficina es más grande."],
    ["f", "Frau Keller", "Ich möchte meine Bedenken äußern. Ich halte das für bedenklich.", "Quisiera expresar mis reservas. Lo considero preocupante."],
    ["m", "Herr Brandt", "Warum? Das ist eine Frage der Perspektive.", "¿Por qué? Es una cuestión de perspectiva."],
    ["f", "Frau Keller", "Dabei darf man nicht vergessen, dass die Miete steigt.", "No hay que olvidar que el alquiler sube."],
    ["m", "Herr Brandt", "Das stimmt. Aber wir sparen Zeit auf dem Weg.", "Es cierto. Pero ahorramos tiempo en el camino."],
    ["f", "Frau Keller", "Das lässt sich nicht verallgemeinern. Es kommt auf den Einzelfall an.", "Eso no se puede generalizar. Depende del caso particular."],
    ["m", "Herr Brandt", "Gut, dann sprechen wir mit dem Team.", "Bien, entonces hablamos con el equipo."],
    ["f", "Frau Keller", "Ja. Ich möchte auch die Meinung der Kollegen hören.", "Sí. También quisiera escuchar la opinión de los colegas."],
    ["m", "Herr Brandt", "Einverstanden. Wir machen eine Umfrage.", "De acuerdo. Hacemos una encuesta."],
    ["f", "Frau Keller", "Und danach entscheiden wir endgültig.", "Y después decidimos definitivamente."],
    ["m", "Herr Brandt", "Das ist ein fairer Weg.", "Es un camino justo."],
  ], [
    ch("¿De qué hablan?", ["De mudarse a una nueva oficina", "De vacaciones", "De un viaje", "De un curso"], "«Umzug in ein neues Büro»"),
    ch("¿Qué preocupa a Frau Keller?", ["Que el alquiler sube", "Que es lejos", "Que es feo", "Que es ruidoso"], "«die Miete steigt»"),
    ch("¿Qué ventaja ve Herr Brandt?", ["Ahorrar tiempo en el camino", "Más sueldo", "Más vacaciones", "Menos trabajo"], "«sparen Zeit»"),
    ch("¿Qué deciden hacer?", ["Una encuesta", "Una votación", "Un sorteo", "Nada"], "«Umfrage»"),
    tf("Frau Keller acepta el plan sin reservas.", false, "«Bedenken äußern»"),
    tf("Quieren escuchar a los colegas.", true, "«Meinung der Kollegen»"),
  ]),
  "bericht-b2": listening("una presentación de informe larga", "Seguir una presentación de informe larga.", "Una presentación", "Una analista y su jefe", [
    ["m", "Herr Hahn", "Guten Morgen, Frau Lenz. Bitte stellen Sie Ihren Bericht vor.", "Buen día, señora Lenz. Presente su informe, por favor."],
    ["f", "Frau Lenz", "Danke. Der Bericht gliedert sich in drei Teile.", "Gracias. El informe se divide en tres partes."],
    ["m", "Herr Hahn", "Womit fangen Sie an?", "¿Con qué empieza?"],
    ["f", "Frau Lenz", "Zunächst werde ich auf die Ursachen eingehen.", "Primero voy a tratar las causas."],
    ["m", "Herr Hahn", "Und danach?", "¿Y después?"],
    ["f", "Frau Lenz", "Dann kommen die Folgen. In der Praxis sieht das anders aus als geplant.", "Luego vienen las consecuencias. En la práctica se ve distinto de lo planeado."],
    ["m", "Herr Hahn", "Wie sind die Ergebnisse?", "¿Cómo son los resultados?"],
    ["f", "Frau Lenz", "Die Ergebnisse sind eindeutig. Es gibt kaum Zweifel.", "Los resultados son claros. Casi no hay duda."],
    ["m", "Herr Hahn", "Das ist gut. Können Sie das kurz zusammenfassen?", "Eso es bueno. ¿Puede resumirlo brevemente?"],
    ["f", "Frau Lenz", "Gern. Ich möchte das kurz zusammenfassen: drei Ursachen, zwei Folgen, ein klares Ergebnis.", "Con gusto. Quisiera resumirlo: tres causas, dos consecuencias, un resultado claro."],
    ["m", "Herr Hahn", "Danke. Gibt es noch etwas?", "Gracias. ¿Hay algo más?"],
    ["f", "Frau Lenz", "Abschließend möchte ich betonen, dass das Thema wichtig bleibt.", "Para terminar quisiera subrayar que el tema sigue siendo importante."],
  ], [
    ch("¿En cuántas partes se divide el informe?", ["Tres", "Dos", "Cuatro", "Cinco"], "«drei Teile»"),
    ch("¿Qué trata primero?", ["Las causas", "Las consecuencias", "Las soluciones", "El precio"], "«Ursachen»"),
    ch("¿Cómo son los resultados?", ["Claros", "Confusos", "Malos", "Dudosos"], "«eindeutig»"),
    ch("¿Qué resume al final?", ["Tres causas, dos consecuencias y un resultado claro", "Solo las causas", "Solo los costos", "Nada"], "«drei Ursachen, zwei Folgen»"),
    tf("En la práctica se ve igual que lo planeado.", false, "«sieht das anders aus als geplant»"),
    tf("El tema sigue siendo importante.", true, "«wichtig bleibt»"),
  ]),
  "absage-b2": listening("una negociación larga", "Seguir una conversación larga de rechazo formal.", "Una llamada", "Una gerente y un proveedor", [
    ["m", "Herr Roth", "Guten Tag, Frau Dietz. Haben Sie mein Angebot gelesen?", "Buen día, señora Dietz. ¿Leyó mi oferta?"],
    ["f", "Frau Dietz", "Ja. Leider muss ich Ihr Angebot ablehnen.", "Sí. Lamentablemente tengo que rechazar su oferta."],
    ["m", "Herr Roth", "Das ist schade. Woran liegt es?", "Es una pena. ¿A qué se debe?"],
    ["f", "Frau Dietz", "Das Budget fehlt. Ich bitte um Verständnis.", "Falta presupuesto. Pido su comprensión."],
    ["m", "Herr Roth", "Ich verstehe. Gibt es eine Alternative?", "Entiendo. ¿Hay una alternativa?"],
    ["f", "Frau Dietz", "Ja. Ich schlage Ihnen eine günstigere Variante vor.", "Sí. Le propongo una variante más barata."],
    ["m", "Herr Roth", "Welche denn?", "¿Cuál?"],
    ["f", "Frau Dietz", "Weniger Stunden, aber derselbe Preis pro Stunde.", "Menos horas, pero el mismo precio por hora."],
    ["m", "Herr Roth", "Das könnte funktionieren. Ich rechne es nach.", "Eso podría funcionar. Lo recalculo."],
    ["f", "Frau Dietz", "Wir bedauern die Unannehmlichkeiten.", "Lamentamos las molestias."],
    ["m", "Herr Roth", "Kein Problem. Ich hoffe auf eine künftige Zusammenarbeit.", "No hay problema. Espero una colaboración futura."],
    ["f", "Frau Dietz", "Das hoffe ich auch. Ich warte auf Ihre Antwort.", "Yo también lo espero. Espero su respuesta."],
  ], [
    ch("¿Qué hace Frau Dietz con la oferta?", ["La rechaza", "La acepta", "La cambia", "La olvida"], "«ablehnen»"),
    ch("¿Por qué?", ["Falta presupuesto", "El plazo es largo", "No le gusta", "Es complicada"], "«Budget fehlt»"),
    ch("¿Qué propone?", ["Menos horas con el mismo precio por hora", "Más horas", "Otro proveedor", "Un descuento"], "«Weniger Stunden»"),
    ch("¿Cómo reacciona Herr Roth?", ["Dice que lo recalculará", "Se enoja", "Se va", "Rechaza todo"], "«Ich rechne es nach»"),
    tf("Herr Roth se enoja.", false, "«Kein Problem»"),
    tf("Ambos esperan colaborar de nuevo.", true, "«künftige Zusammenarbeit»"),
  ]),
  "nachfrage-b2": listening("una consulta larga", "Seguir una consulta larga por teléfono.", "Una llamada de consulta", "Una clienta y un empleado", [
    ["m", "Herr Neumann", "Kundenservice, guten Tag.", "Atención al cliente, buen día."],
    ["f", "Frau Aydin", "Guten Tag. Ich melde mich in dieser Angelegenheit: meine Anfrage vom Montag.", "Buen día. Me comunico por este asunto: mi consulta del lunes."],
    ["m", "Herr Neumann", "Worum ging es genau?", "¿De qué se trataba exactamente?"],
    ["f", "Frau Aydin", "Ich möchte nachfragen, ob das Angebot noch gilt.", "Quisiera consultar si la oferta sigue vigente."],
    ["m", "Herr Neumann", "Ja, es gilt noch bis Ende des Monats.", "Sí, sigue vigente hasta fin de mes."],
    ["f", "Frau Aydin", "Könnten Sie mir bitte weitere Informationen zusenden?", "¿Podría enviarme más información, por favor?"],
    ["m", "Herr Neumann", "Natürlich. Welche Informationen brauchen Sie?", "Por supuesto. ¿Qué información necesita?"],
    ["f", "Frau Aydin", "Die Preise und die Lieferzeiten.", "Los precios y los plazos de entrega."],
    ["m", "Herr Neumann", "Ich schicke Ihnen alles bis Freitag.", "Le envío todo para el viernes."],
    ["f", "Frau Aydin", "Bis wann kann ich mit einer Antwort rechnen?", "¿Para cuándo puedo contar con una respuesta?"],
    ["m", "Herr Neumann", "Spätestens am Montag. Vielen Dank für Ihre Geduld.", "A más tardar el lunes. Muchas gracias por su paciencia."],
    ["f", "Frau Aydin", "Vielen Dank für Ihre Bemühungen.", "Muchas gracias por sus esfuerzos."],
  ], [
    ch("¿Qué consulta Frau Aydin?", ["Si la oferta sigue vigente", "Un precio", "Una dirección", "Un horario"], "«ob das Angebot noch gilt»"),
    ch("¿Hasta cuándo vale la oferta?", ["Hasta fin de mes", "Hasta el lunes", "Hasta el viernes", "Hasta mañana"], "«Ende des Monats»"),
    ch("¿Qué información pide?", ["Precios y plazos de entrega", "Solo precios", "Solo plazos", "Nada"], "«Die Preise und die Lieferzeiten»"),
    ch("¿Cuándo recibe la información?", ["Hasta el viernes", "Hoy", "El lunes", "Nunca"], "«bis Freitag»"),
    tf("La oferta ya no vale.", false, "«gilt noch»"),
    tf("Frau Aydin agradece.", true, "«Vielen Dank»"),
  ]),
};

const T: Record<string, Lesson> = {
  "einwand-b2": thema("palabras de objeción", "🧩", "Sumar palabras de objeción.", ["Estas palabras aparecen en cualquier discusión matizada."], ["Objeciones."], [
    w("der Einzelfall", "el caso particular", "🔍", "Der Einzelfall ist anders.", "El caso particular es distinto."),
    w("die Sichtweise", "el modo de ver", "👁️", "Jede Sichtweise hat Gründe.", "Cada modo de ver tiene sus razones."),
    w("die Mehrdeutigkeit", "la ambigüedad", "🌫️", "Die Mehrdeutigkeit stört mich.", "La ambigüedad me molesta."),
  ], [
    cz("Der ___ ist anders.", "El caso particular es distinto.", ["Einzelfall", "Sichtweise", "Mehrdeutigkeit", "Teller"], "Einzelfall", "Caso."),
    cz("Jede ___ hat Gründe.", "Cada modo de ver tiene sus razones.", ["Sichtweise", "Einzelfall", "Mehrdeutigkeit", "Gabel"], "Sichtweise", "Perspectiva."),
    { kind: "build", es: "La ambigüedad me molesta", answer: "Die Mehrdeutigkeit stört mich", extra: ["Der", "stören", "dich"] },
    { kind: "write", es: "Decí que el caso particular es distinto.", references: ["Der Einzelfall ist anders", "Der Einzelfall ist anders."] },
    { kind: "dictation", de: "Jede Sichtweise hat Gründe", es: "Cada modo de ver tiene sus razones" },
  ], "En una reunión", "Dos colegas hablan", [
    ["f", "Frau Keller", "Der Einzelfall ist anders.", "El caso particular es distinto."],
    ["m", "Herr Brandt", "Jede Sichtweise hat Gründe.", "Cada modo de ver tiene sus razones."],
    ["f", "Frau Keller", "Aber die Mehrdeutigkeit stört mich.", "Pero la ambigüedad me molesta."],
  ], [
    ch("¿Qué es distinto?", ["El caso particular", "El plan", "El precio", "El plazo"], "«Einzelfall»"),
    ch("¿Qué molesta a Frau Keller?", ["La ambigüedad", "El ruido", "El precio", "El plazo"], "«Mehrdeutigkeit»"),
    tf("Herr Brandt no ve razones.", false, "«hat Gründe»"),
  ]),
  "bericht-b2": thema("palabras de informe", "📊", "Sumar palabras de informe.", ["Estas palabras aparecen al presentar un informe."], ["Informe."], [
    w("die Ursachenforschung", "la investigación de causas", "🔬", "Die Ursachenforschung dauert lange.", "La investigación de causas lleva tiempo."),
    w("die Zwischenbilanz", "el balance parcial", "📉", "Die Zwischenbilanz ist positiv.", "El balance parcial es positivo."),
    w("die Ausgangslage", "la situación de partida", "🏁", "Die Ausgangslage ist schwierig.", "La situación de partida es difícil."),
  ], [
    cz("Die ___ dauert lange.", "La investigación de causas lleva tiempo.", ["Ursachenforschung", "Zwischenbilanz", "Ausgangslage", "Gabel"], "Ursachenforschung", "Buscar causas."),
    cz("Die ___ ist positiv.", "El balance parcial es positivo.", ["Zwischenbilanz", "Ursachenforschung", "Ausgangslage", "Brille"], "Zwischenbilanz", "Balance."),
    { kind: "build", es: "La situación de partida es difícil", answer: "Die Ausgangslage ist schwierig", extra: ["Der", "sind", "leicht"] },
    { kind: "write", es: "Decí que el balance parcial es positivo.", references: ["Die Zwischenbilanz ist positiv", "Die Zwischenbilanz ist positiv."] },
    { kind: "dictation", de: "Die Ursachenforschung dauert lange", es: "La investigación de causas lleva tiempo" },
  ], "En el análisis", "Dos analistas comentan", [
    ["f", "Frau Lenz", "Die Ausgangslage ist schwierig.", "La situación de partida es difícil."],
    ["m", "Herr Hahn", "Die Ursachenforschung dauert lange, aber die Zwischenbilanz ist positiv.", "La investigación de causas lleva tiempo, pero el balance parcial es positivo."],
    ["f", "Frau Lenz", "Das ist gut zu hören.", "Es bueno oírlo."],
  ], [
    ch("¿Cómo es la situación de partida?", ["Difícil", "Fácil", "Clara", "Nueva"], "«schwierig»"),
    ch("¿Cómo es el balance parcial?", ["Positivo", "Negativo", "Dudoso", "Vacío"], "«positiv»"),
    tf("La investigación de causas es rápida.", false, "«dauert lange»"),
  ]),
  "absage-b2": thema("palabras de rechazo", "🙅", "Sumar palabras de rechazo.", ["Estas palabras aparecen al rechazar con tacto."], ["Rechazo."], [
    w("die Unannehmlichkeit", "la molestia", "😟", "Die Unannehmlichkeit tut uns leid.", "Lamentamos la molestia."),
    w("der Gegenvorschlag", "la contrapropuesta", "🔄", "Der Gegenvorschlag ist fair.", "La contrapropuesta es justa."),
    w("die Verzögerung", "la demora", "⏳", "Die Verzögerung ist bedauerlich.", "La demora es lamentable."),
  ], [
    cz("Die ___ tut uns leid.", "Lamentamos la molestia.", ["Unannehmlichkeit", "Gegenvorschlag", "Verzögerung", "Gabel"], "Unannehmlichkeit", "Molestia."),
    cz("Der ___ ist fair.", "La contrapropuesta es justa.", ["Gegenvorschlag", "Unannehmlichkeit", "Verzögerung", "Brille"], "Gegenvorschlag", "Otra propuesta."),
    { kind: "build", es: "La demora es lamentable", answer: "Die Verzögerung ist bedauerlich", extra: ["Der", "sind", "schön"] },
    { kind: "write", es: "Decí que la contrapropuesta es justa.", references: ["Der Gegenvorschlag ist fair", "Der Gegenvorschlag ist fair."] },
    { kind: "dictation", de: "Die Unannehmlichkeit tut uns leid", es: "Lamentamos la molestia" },
  ], "Una respuesta", "Dos colegas redactan", [
    ["f", "Frau Dietz", "Die Verzögerung ist bedauerlich.", "La demora es lamentable."],
    ["m", "Herr Roth", "Die Unannehmlichkeit tut uns leid. Der Gegenvorschlag ist fair.", "Lamentamos la molestia. La contrapropuesta es justa."],
    ["f", "Frau Dietz", "Dann schicken wir ihn heute.", "Entonces lo enviamos hoy."],
  ], [
    ch("¿Qué es lamentable?", ["La demora", "El precio", "El plazo", "El plan"], "«Verzögerung»"),
    ch("¿Cómo es la contrapropuesta?", ["Justa", "Cara", "Corta", "Rara"], "«fair»"),
    tf("La contrapropuesta se enviará mañana.", false, "«heute»"),
  ]),
  "nachfrage-b2": thema("palabras de consulta", "📨", "Sumar palabras de consulta.", ["Estas palabras aparecen en consultas formales."], ["Consulta."], [
    w("die Rückfrage", "la consulta posterior", "↩️", "Die Rückfrage ist kurz.", "La consulta posterior es breve."),
    w("die Bearbeitungszeit", "el tiempo de trámite", "⏱️", "Die Bearbeitungszeit beträgt drei Tage.", "El tiempo de trámite es de tres días."),
    w("die Eingangsbestätigung", "la confirmación de recepción", "✅", "Die Eingangsbestätigung kam sofort.", "La confirmación de recepción llegó enseguida."),
  ], [
    cz("Die ___ ist kurz.", "La consulta posterior es breve.", ["Rückfrage", "Bearbeitungszeit", "Eingangsbestätigung", "Gabel"], "Rückfrage", "Preguntar de nuevo."),
    cz("Die ___ beträgt drei Tage.", "El tiempo de trámite es de tres días.", ["Bearbeitungszeit", "Rückfrage", "Eingangsbestätigung", "Brille"], "Bearbeitungszeit", "Trámite."),
    { kind: "build", es: "La confirmación de recepción llegó enseguida", answer: "Die Eingangsbestätigung kam sofort", extra: ["Der", "kamen", "später"] },
    { kind: "write", es: "Decí que el tiempo de trámite es de tres días.", references: ["Die Bearbeitungszeit beträgt drei Tage", "Die Bearbeitungszeit beträgt drei Tage."] },
    { kind: "dictation", de: "Die Rückfrage ist kurz", es: "La consulta posterior es breve" },
  ], "En la oficina", "Dos colegas hablan", [
    ["f", "Frau Aydin", "Die Eingangsbestätigung kam sofort.", "La confirmación de recepción llegó enseguida."],
    ["m", "Herr Neumann", "Die Bearbeitungszeit beträgt drei Tage. Die Rückfrage ist kurz.", "El tiempo de trámite es de tres días. La consulta posterior es breve."],
    ["f", "Frau Aydin", "Gut, dann warte ich.", "Bien, entonces espero."],
  ], [
    ch("¿Qué llegó enseguida?", ["La confirmación de recepción", "La respuesta", "El paquete", "El pago"], "«Eingangsbestätigung»"),
    ch("¿Cuánto dura el trámite?", ["Tres días", "Una semana", "Un día", "Un mes"], "«drei Tage»"),
    tf("La consulta posterior es larga.", false, "«kurz»"),
  ]),
};

const F = {
  "einwand-b2": { prompt: "Escribí una intervención en la que plantees tus reservas sobre un plan (por ejemplo, un cambio en el trabajo), con un motivo y un matiz.", focus: ["Ich möchte meine Bedenken äußern / Ich halte das für bedenklich", "Dabei darf man nicht vergessen, dass …", "Das lässt sich nicht verallgemeinern / Es kommt auf den Einzelfall an"], minSentences: 7 },
  "bericht-b2": { prompt: "Escribí el comienzo de un informe: cómo se divide, qué tratás primero y cómo cerrás con un resumen.", focus: ["Der Bericht gliedert sich in … Teile", "Zunächst werde ich auf … eingehen / In der Praxis sieht das anders aus", "Die Ergebnisse sind eindeutig / Abschließend möchte ich betonen, dass …"], minSentences: 7 },
  "absage-b2": { prompt: "Escribí un mail formal para rechazar una oferta con tacto: motivo, comprensión, alternativa y cierre cordial.", focus: ["Leider muss ich Ihr Angebot ablehnen / Ich bedaure, Ihnen mitteilen zu müssen, dass …", "Ich bitte um Verständnis / Wir bedauern die Unannehmlichkeiten", "Ich schlage Ihnen eine Alternative vor / Ich hoffe auf eine künftige Zusammenarbeit"], minSentences: 7 },
  "nachfrage-b2": { prompt: "Escribí una consulta formal por mail: asunto, pregunta concreta, pedido de información y plazo.", focus: ["Ich melde mich in dieser Angelegenheit / Ich möchte nachfragen, ob …", "Könnten Sie mir bitte weitere Informationen zusenden?", "Bis wann kann ich mit einer Antwort rechnen? / Vielen Dank für Ihre Bemühungen"], minSentences: 7 },
};

export const PACK_LEBEN_17: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
