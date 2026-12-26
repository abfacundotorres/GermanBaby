// B2: frases para discutir, describir gráficos, escribir cartas de lectores y mediar.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("diskussion-b2", "Discutir con argumentos", "⚖️", "B2", "Expresar una posición, rebatir con cortesía y concluir en una discusión formal.", [
    lesson("b2-di-position", "Tomar y defender una posición", "Argumentar con las fórmulas de una discusión B2.", "🗣️", [
      v("Ich bin der Ansicht, dass …", "Soy de la opinión de que …", "💭", "Ich bin der Ansicht, dass wir mehr Zeit brauchen.", "Soy de la opinión de que necesitamos más tiempo."),
      v("Dem kann ich nicht zustimmen.", "Con eso no puedo estar de acuerdo.", "🙅", "Dem kann ich nicht zustimmen. Die Zahlen sprechen dagegen.", "Con eso no puedo estar de acuerdo. Las cifras dicen lo contrario."),
      v("Das Hauptargument ist …", "El argumento principal es …", "📌", "Das Hauptargument ist der Preis.", "El argumento principal es el precio."),
      v("Meiner Meinung nach spricht vieles dafür.", "En mi opinión hay mucho a favor.", "👍", "Meiner Meinung nach spricht vieles dafür. Es spart Zeit.", "En mi opinión hay mucho a favor. Ahorra tiempo."),
      v("Es lässt sich nicht bestreiten, dass …", "No se puede negar que …", "☝️", "Es lässt sich nicht bestreiten, dass es teurer wird.", "No se puede negar que se vuelve más caro."),
      v("Das mag sein, aber …", "Puede ser, pero …", "🤔", "Das mag sein, aber ich sehe es anders.", "Puede ser, pero yo lo veo distinto."),
    ], [
      cz("Ich bin der ___, dass wir mehr Zeit brauchen.", "Soy de la opinión de que necesitamos más tiempo.", ["Ansicht", "Frage", "Seite", "Idee"], "Ansicht", "«der Ansicht sein»."),
      cz("Dem kann ich nicht ___.", "Con eso no puedo estar de acuerdo.", ["zustimmen", "essen", "gehen", "sehen"], "zustimmen", "«zustimmen» + Dativ."),
      cz("Es lässt sich nicht ___, dass es teurer wird.", "No se puede negar que se vuelve más caro.", ["bestreiten", "lesen", "kaufen", "bringen"], "bestreiten", "Negar."),
      cz("Das ___ sein, aber ich sehe es anders.", "Puede ser, pero yo lo veo distinto.", ["mag", "will", "soll", "wird"], "mag", "«das mag sein»."),
      { kind: "build", es: "El argumento principal es el precio", answer: "Das Hauptargument ist der Preis", extra: ["Die", "sind", "Zeit"] },
      { kind: "write", es: "Decí que no podés estar de acuerdo con eso.", references: ["Dem kann ich nicht zustimmen", "Dem kann ich leider nicht zustimmen"] },
      { kind: "dictation", de: "Meiner Meinung nach spricht vieles dafür", es: "En mi opinión hay mucho a favor" },
      { kind: "speak", de: "Das mag sein, aber ich sehe es anders", es: "Puede ser, pero yo lo veo distinto" },
    ], "En una mesa de debate", "Dos participantes debaten", [
      ["f", "Frau Keller", "Ich bin der Ansicht, dass wir die Regel ändern sollten. Das Hauptargument ist die Fairness.", "Soy de la opinión de que deberíamos cambiar la regla. El argumento principal es la equidad."],
      ["m", "Herr Brandt", "Das mag sein, aber dem kann ich nicht zustimmen. Es wird teurer.", "Puede ser, pero con eso no puedo estar de acuerdo. Se vuelve más caro."],
      ["f", "Frau Keller", "Es lässt sich nicht bestreiten, dass es teurer wird. Trotzdem spricht vieles dafür.", "No se puede negar que se vuelve más caro. Aun así hay mucho a favor."],
      ["m", "Herr Brandt", "Dann bleiben wir bei unseren Positionen.", "Entonces nos quedamos con nuestras posiciones."],
    ], [
      ch("¿Cuál es el argumento principal de Frau Keller?", ["La equidad", "El precio", "El tiempo", "La moda"], "«die Fairness»"),
      ch("¿Qué critica Herr Brandt?", ["Que se vuelve más caro", "Que es injusto", "Que es lento", "Que es difícil"], "«Es wird teurer»"),
      tf("Frau Keller niega que sea más caro.", false, "«lässt sich nicht bestreiten»"),
    ], ["Estas fórmulas dan estructura a una discusión oral o escrita de nivel B2."], []),
  ], "Sos un/a moderador/a alemán/a de un debate. Tratás de usted. Presentás un tema polémico, pedís una posición con argumentos y respondés con una contraposición cortés.", "Guten Tag! Heute diskutieren wir über die Vier-Tage-Woche. Was ist Ihre Ansicht?", "¡Buen día! Hoy discutimos sobre la semana laboral de cuatro días. ¿Cuál es su opinión?"),

  unit("grafik-b2", "Describir gráficos y datos", "📊", "B2", "Describir una gráfica: tendencia, comparación y conclusión.", [
    lesson("b2-gr-beschreiben", "Leer y describir una gráfica", "Presentar datos con el vocabulario de la prueba escrita.", "📈", [
      v("Die Grafik zeigt die Entwicklung seit 2010.", "El gráfico muestra la evolución desde 2010.", "📈", "Die Grafik zeigt die Entwicklung seit 2010. Die Zahlen steigen.", "El gráfico muestra la evolución desde 2010. Las cifras suben."),
      v("Es fällt auf, dass …", "Llama la atención que …", "👀", "Es fällt auf, dass die Zahl stark steigt.", "Llama la atención que la cifra sube mucho."),
      v("Im Vergleich zu 2010 …", "En comparación con 2010 …", "⚖️", "Im Vergleich zu 2010 ist der Wert höher.", "En comparación con 2010 el valor es más alto."),
      v("Ein deutlicher Anstieg ist zu erkennen.", "Se aprecia un aumento claro.", "⬆️", "Ein deutlicher Anstieg ist zu erkennen. Er beginnt 2015.", "Se aprecia un aumento claro. Empieza en 2015."),
      v("Der Anteil liegt bei zehn Prozent.", "La proporción es del diez por ciento.", "🔟", "Der Anteil liegt bei zehn Prozent. Das ist wenig.", "La proporción es del diez por ciento. Es poco."),
      v("Insgesamt lässt sich sagen, dass …", "En total se puede decir que …", "🏁", "Insgesamt lässt sich sagen, dass der Trend positiv ist.", "En total se puede decir que la tendencia es positiva."),
    ], [
      cz("Die Grafik ___ die Entwicklung seit 2010.", "El gráfico muestra la evolución desde 2010.", ["zeigt", "kauft", "geht", "isst"], "zeigt", "«zeigen»."),
      cz("Es ___ auf, dass die Zahl stark steigt.", "Llama la atención que la cifra sube mucho.", ["fällt", "geht", "kommt", "sieht"], "fällt", "«auffallen»."),
      cz("Im ___ zu 2010 ist der Wert höher.", "En comparación con 2010 el valor es más alto.", ["Vergleich", "Haus", "Jahr", "Fall"], "Vergleich", "Comparar."),
      cz("Der ___ liegt bei zehn Prozent.", "La proporción es del diez por ciento.", ["Anteil", "Preis", "Raum", "Tag"], "Anteil", "Proporción."),
      { kind: "build", es: "Se aprecia un aumento claro", answer: "Ein deutlicher Anstieg ist zu erkennen", extra: ["Eine", "sind", "klein"] },
      { kind: "write", es: "Decí que llama la atención que la cifra sube mucho.", references: ["Es fällt auf, dass die Zahl stark steigt", "Es fällt auf, dass die Zahl stark ansteigt"] },
      { kind: "dictation", de: "Insgesamt lässt sich sagen, dass der Trend positiv ist", es: "En total se puede decir que la tendencia es positiva" },
      { kind: "speak", de: "Im Vergleich zu 2010 ist der Wert höher", es: "En comparación con 2010 el valor es más alto" },
    ], "Una presentación de datos", "Dos analistas leen una gráfica", [
      ["f", "Frau Lenz", "Die Grafik zeigt die Entwicklung seit 2010. Es fällt auf, dass die Zahl stark steigt.", "El gráfico muestra la evolución desde 2010. Llama la atención que la cifra sube mucho."],
      ["m", "Herr Hahn", "Ja, ein deutlicher Anstieg ist zu erkennen. Der Anteil liegt jetzt bei zwanzig Prozent.", "Sí, se aprecia un aumento claro. La proporción es ahora del veinte por ciento."],
      ["f", "Frau Lenz", "Im Vergleich zu 2010 ist das doppelt so viel.", "En comparación con 2010 es el doble."],
      ["m", "Herr Hahn", "Insgesamt lässt sich sagen, dass der Trend positiv ist.", "En total se puede decir que la tendencia es positiva."],
    ], [
      ch("¿Qué muestra el gráfico?", ["La evolución desde 2010", "El clima", "Los precios", "Las edades"], "«Entwicklung seit 2010»"),
      ch("¿Cuál es la proporción actual?", ["El veinte por ciento", "El diez por ciento", "El cincuenta por ciento", "El cinco por ciento"], "«zwanzig Prozent»"),
      tf("La tendencia es negativa.", false, "«positiv»"),
    ], ["Describir un gráfico siempre sigue tres pasos: qué muestra, qué llama la atención y la conclusión."], []),
  ], "Sos un/a analista alemán/a. Tratás de usted. Le pedís al usuario que describa una gráfica ficticia (por ejemplo, el uso de bicicletas desde 2010) y le hacés una pregunta de interpretación.", "Guten Tag! Stellen Sie sich eine Grafik zum Fahrradverkehr seit 2010 vor. Bitte beschreiben Sie sie.", "¡Buen día! Imagine un gráfico sobre el tránsito de bicicletas desde 2010. Descríbalo, por favor."),

  unit("leserbrief-b2", "Carta de lectores y reclamos", "📰", "B2", "Escribir una carta de lectores o un reclamo formal con tono firme y cortés.", [
    lesson("b2-le-brief", "Reclamar con firmeza", "Escribir una carta de reclamo clara y formal.", "✍️", [
      v("Ich beziehe mich auf Ihren Artikel vom 3. Mai.", "Me refiero a su artículo del 3 de mayo.", "📰", "Ich beziehe mich auf Ihren Artikel vom 3. Mai. Er enthält Fehler.", "Me refiero a su artículo del 3 de mayo. Contiene errores."),
      v("Ich möchte mich beschweren.", "Quisiera presentar un reclamo.", "📣", "Ich möchte mich beschweren. Der Service war schlecht.", "Quisiera presentar un reclamo. El servicio fue malo."),
      v("Das ist nicht hinnehmbar.", "Eso es inaceptable.", "🚫", "Das ist nicht hinnehmbar. Ich habe lange gewartet.", "Eso es inaceptable. Esperé mucho tiempo."),
      v("Ich fordere eine Erstattung.", "Exijo un reembolso.", "💶", "Ich fordere eine Erstattung. Das Produkt war defekt.", "Exijo un reembolso. El producto estaba defectuoso."),
      v("Ich erwarte eine schnelle Antwort.", "Espero una respuesta rápida.", "⏳", "Ich erwarte eine schnelle Antwort. Die Frist läuft ab.", "Espero una respuesta rápida. El plazo se vence."),
      v("Ich bitte um Stellungnahme bis Freitag.", "Pido una respuesta formal para el viernes.", "📅", "Ich bitte um Stellungnahme bis Freitag. Danach gehe ich zum Anwalt.", "Pido una respuesta formal para el viernes. Después voy a ver a un abogado."),
    ], [
      cz("Ich ___ mich auf Ihren Artikel vom 3. Mai.", "Me refiero a su artículo del 3 de mayo.", ["beziehe", "freue", "melde", "setze"], "beziehe", "«sich beziehen auf»."),
      cz("Ich möchte mich ___.", "Quisiera presentar un reclamo.", ["beschweren", "freuen", "melden", "setzen"], "beschweren", "Reclamar."),
      cz("Das ist nicht ___.", "Eso es inaceptable.", ["hinnehmbar", "lesbar", "essbar", "sichtbar"], "hinnehmbar", "No tolerable."),
      cz("Ich ___ eine Erstattung.", "Exijo un reembolso.", ["fordere", "lese", "gehe", "esse"], "fordere", "«fordern»."),
      { kind: "build", es: "Espero una respuesta rápida", answer: "Ich erwarte eine schnelle Antwort", extra: ["Wir", "erwartet", "langsame"] },
      { kind: "write", es: "Decí que exigís un reembolso.", references: ["Ich fordere eine Erstattung", "Ich fordere die Erstattung"] },
      { kind: "dictation", de: "Das ist nicht hinnehmbar", es: "Eso es inaceptable" },
      { kind: "speak", de: "Ich möchte mich beschweren", es: "Quisiera presentar un reclamo" },
    ], "Una llamada de reclamo", "Una clienta y un empleado", [
      ["f", "Frau Aydin", "Ich möchte mich beschweren. Das Produkt war defekt, und das ist nicht hinnehmbar.", "Quisiera presentar un reclamo. El producto estaba defectuoso, y eso es inaceptable."],
      ["m", "Herr Neumann", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
      ["f", "Frau Aydin", "Ich fordere eine Erstattung. Ich erwarte eine schnelle Antwort.", "Exijo un reembolso. Espero una respuesta rápida."],
      ["m", "Herr Neumann", "Wir melden uns bis Freitag bei Ihnen.", "Nos comunicamos con usted para el viernes."],
    ], [
      ch("¿Qué problema tuvo la clienta?", ["El producto estaba defectuoso", "El envío llegó tarde", "Perdió el pedido", "Pagó de más"], "«defekt»"),
      ch("¿Qué exige?", ["Un reembolso", "Un cambio", "Una disculpa", "Un descuento"], "«Erstattung»"),
      tf("El empleado rechaza el reclamo.", false, "«Das tut mir leid»"),
    ], ["En una carta de reclamo B2 se combinan firmeza y cortesía: nunca insultos, siempre un plazo."], []),
  ], "Sos un/a empleado/a de atención al cliente alemán/a. Tratás de usted. Recibís un reclamo del usuario y le pedís que lo formule de manera firme y cortés, con plazo y pedido concreto.", "Guten Tag! Sie möchten sich beschweren? Worum geht es?", "¡Buen día! ¿Quiere presentar un reclamo? ¿De qué se trata?"),

  unit("vermitteln-b2", "Mediar en un conflicto", "🕊️", "B2", "Reconocer los argumentos de ambos lados y proponer una salida.", [
    lesson("b2-ve-vermitteln", "Frases de mediación", "Calmar un conflicto y proponer un punto medio.", "🤝", [
      v("Ich verstehe Ihren Standpunkt, aber …", "Entiendo su postura, pero …", "🙂", "Ich verstehe Ihren Standpunkt, aber es gibt Regeln.", "Entiendo su postura, pero hay reglas."),
      v("Vielleicht können wir einen Kompromiss finden.", "Quizás podamos llegar a un acuerdo intermedio.", "🤝", "Vielleicht können wir einen Kompromiss finden. Das wäre fair.", "Quizás podamos llegar a un acuerdo intermedio. Sería justo."),
      v("Beide Seiten haben gute Argumente.", "Ambas partes tienen buenos argumentos.", "⚖️", "Beide Seiten haben gute Argumente. Das macht es schwer.", "Ambas partes tienen buenos argumentos. Eso lo hace difícil."),
      v("Ich schlage einen Mittelweg vor.", "Propongo un camino intermedio.", "🛤️", "Ich schlage einen Mittelweg vor. Jeder gibt etwas nach.", "Propongo un camino intermedio. Cada uno cede algo."),
      v("Lassen Sie uns das sachlich klären.", "Aclaremos esto de manera objetiva.", "🧠", "Lassen Sie uns das sachlich klären. Bitte ohne Vorwürfe.", "Aclaremos esto de manera objetiva. Por favor sin reproches."),
      v("Das sehe ich anders.", "Yo lo veo distinto.", "👀", "Das sehe ich anders. Aber ich höre zu.", "Yo lo veo distinto. Pero escucho."),
    ], [
      cz("Ich verstehe Ihren ___, aber es gibt Regeln.", "Entiendo su postura, pero hay reglas.", ["Standpunkt", "Garten", "Weg", "Preis"], "Standpunkt", "Postura."),
      cz("Vielleicht können wir einen ___ finden.", "Quizás podamos llegar a un acuerdo intermedio.", ["Kompromiss", "Termin", "Bahnhof", "Vertrag"], "Kompromiss", "Acuerdo intermedio."),
      cz("Ich schlage einen ___ vor.", "Propongo un camino intermedio.", ["Mittelweg", "Umweg", "Urlaub", "Vertrag"], "Mittelweg", "Solución en el medio."),
      cz("Lassen Sie uns das ___ klären.", "Aclaremos esto de manera objetiva.", ["sachlich", "laut", "teuer", "nass"], "sachlich", "Objetivo."),
      { kind: "build", es: "Ambas partes tienen buenos argumentos", answer: "Beide Seiten haben gute Argumente", extra: ["Zwei", "hat", "schlechte"] },
      { kind: "write", es: "Proponé un camino intermedio.", references: ["Ich schlage einen Mittelweg vor", "Ich schlage einen Mittelweg vor."] },
      { kind: "dictation", de: "Ich verstehe Ihren Standpunkt, aber es gibt Regeln", es: "Entiendo su postura, pero hay reglas" },
      { kind: "speak", de: "Vielleicht können wir einen Kompromiss finden", es: "Quizás podamos llegar a un acuerdo intermedio" },
    ], "Un conflicto vecinal", "Una mediadora habla con un vecino", [
      ["f", "Frau Dietz", "Ich verstehe Ihren Standpunkt, aber es gibt Regeln im Haus.", "Entiendo su postura, pero hay reglas en el edificio."],
      ["m", "Herr Roth", "Das sehe ich anders. Die Musik ist nicht laut.", "Yo lo veo distinto. La música no es fuerte."],
      ["f", "Frau Dietz", "Beide Seiten haben gute Argumente. Ich schlage einen Mittelweg vor: Musik bis zehn Uhr.", "Ambas partes tienen buenos argumentos. Propongo un camino intermedio: música hasta las diez."],
      ["m", "Herr Roth", "Vielleicht können wir damit einen Kompromiss finden. Einverstanden.", "Quizás con eso podamos llegar a un acuerdo intermedio. De acuerdo."],
    ], [
      ch("¿Cuál es el conflicto?", ["La música", "El estacionamiento", "El alquiler", "La basura"], "«Die Musik»"),
      ch("¿Qué propone Frau Dietz?", ["Música hasta las diez", "Silencio total", "Mudarse", "Una multa"], "«bis zehn Uhr»"),
      tf("Herr Roth acepta el acuerdo intermedio.", true, "«Einverstanden»"),
    ], ["Mediar es reconocer a ambos lados antes de proponer una solución."], []),
  ], "Sos un/a mediador/a alemán/a en un conflicto entre vecinos. Tratás de usted. Pedís al usuario su postura, resumís ambos lados y proponés un punto medio.", "Guten Tag! Erzählen Sie mir bitte, worum es in dem Konflikt geht.", "¡Buen día! Cuénteme, por favor, de qué se trata el conflicto."),
];

const R: Record<string, Lesson> = {
  "diskussion-b2": reading("Eine Podiumsdiskussion", "Leer un resumen de un debate.", [], [], "Pro und Kontra",
    ["Bei der Diskussion zur Vier-Tage-Woche sagt Frau Keller: Ich bin der Ansicht, dass wir die Arbeitszeit senken sollten. Das Hauptargument ist die Gesundheit. Herr Brandt antwortet: Das mag sein, aber dem kann ich nicht zustimmen. Die Kosten steigen.", "Frau Keller entgegnet: Es lässt sich nicht bestreiten, dass es zunächst teurer wird. Meiner Meinung nach spricht dennoch vieles dafür. Am Ende bleiben beide bei ihren Positionen, aber der Ton bleibt höflich."],
    ["En la discusión sobre la semana de cuatro días, la señora Keller dice: soy de la opinión de que deberíamos reducir la jornada. El argumento principal es la salud. El señor Brandt responde: puede ser, pero con eso no puedo estar de acuerdo. Los costos suben.", "La señora Keller replica: no se puede negar que al principio sale más caro. En mi opinión, aun así hay mucho a favor. Al final ambos mantienen sus posiciones, pero el tono sigue siendo cortés."],
    [{ type: "choice", q: "¿Sobre qué tema discuten?", options: ["La semana de cuatro días", "El clima", "Los impuestos", "El tránsito"], answer: "La semana de cuatro días", why: "«Vier-Tage-Woche»" },
     { type: "choice", q: "¿Cuál es el argumento principal de Frau Keller?", options: ["La salud", "El costo", "El tiempo", "La moda"], answer: "La salud", why: "«Gesundheit»" },
     { type: "choice", q: "¿Qué teme Herr Brandt?", options: ["Que los costos suban", "Que haya menos trabajo", "Que se pierda tiempo", "Que haya conflicto"], answer: "Que los costos suban", why: "«Die Kosten steigen»" },
     { type: "tf", q: "Frau Keller niega que sea más caro.", answer: false, why: "«lässt sich nicht bestreiten»" },
     { type: "tf", q: "Al final se ponen de acuerdo.", answer: false, why: "«bleiben beide bei ihren Positionen»" },
     { type: "tf", q: "El tono del debate es cortés.", answer: true, why: "«der Ton bleibt höflich»" }]),
  "grafik-b2": reading("Eine Grafik zum Fahrradverkehr", "Leer la descripción de una gráfica.", [], [], "Mehr Räder auf den Straßen",
    ["Die Grafik zeigt die Entwicklung des Fahrradverkehrs seit 2010. Es fällt auf, dass die Zahl stark steigt. Ein deutlicher Anstieg ist ab 2015 zu erkennen. Der Anteil liegt 2010 bei zehn Prozent und 2020 bei zwanzig Prozent.", "Im Vergleich zu 2010 ist das doppelt so viel. Insgesamt lässt sich sagen, dass der Trend positiv ist. Die Stadt hat in neue Wege investiert, und das zeigt Wirkung."],
    ["El gráfico muestra la evolución del tránsito de bicicletas desde 2010. Llama la atención que la cifra sube mucho. Se aprecia un aumento claro a partir de 2015. La proporción es del diez por ciento en 2010 y del veinte por ciento en 2020.", "En comparación con 2010 es el doble. En total se puede decir que la tendencia es positiva. La ciudad invirtió en nuevas rutas, y eso muestra resultados."],
    [{ type: "choice", q: "¿Qué muestra el gráfico?", options: ["El tránsito de bicicletas", "El clima", "Los precios", "La población"], answer: "El tránsito de bicicletas", why: "«Fahrradverkehr»" },
     { type: "choice", q: "¿Desde cuándo se aprecia un aumento claro?", options: ["2015", "2010", "2020", "2005"], answer: "2015", why: "«ab 2015»" },
     { type: "choice", q: "¿Cuál es la proporción en 2020?", options: ["El veinte por ciento", "El diez por ciento", "El cuarenta por ciento", "El cinco por ciento"], answer: "El veinte por ciento", why: "«zwanzig Prozent»" },
     { type: "tf", q: "La cifra se duplicó desde 2010.", answer: true, why: "«doppelt so viel»" },
     { type: "tf", q: "La tendencia es negativa.", answer: false, why: "«positiv»" },
     { type: "tf", q: "La ciudad no invirtió en nuevas rutas.", answer: false, why: "«in neue Wege investiert»" }]),
  "leserbrief-b2": reading("Ein Leserbrief", "Leer una carta de lectores formal.", [], [], "Ein Brief an die Zeitung",
    ["Sehr geehrte Damen und Herren, ich beziehe mich auf Ihren Artikel vom 3. Mai. Darin steht, dass die neue Buslinie pünktlich fährt. Das stimmt nicht. Ich warte jeden Morgen zwanzig Minuten, und das ist nicht hinnehmbar.", "Ich möchte mich daher beschweren. Ich bitte um Stellungnahme bis Freitag und erwarte eine schnelle Antwort. Mit freundlichen Grüßen, Paul Weber."],
    ["Estimados señores: me refiero a su artículo del 3 de mayo. Allí dice que la nueva línea de colectivo es puntual. Eso no es cierto. Todas las mañanas espero veinte minutos, y eso es inaceptable.", "Por eso quisiera presentar un reclamo. Pido una respuesta formal para el viernes y espero una respuesta rápida. Atentamente, Paul Weber."],
    [{ type: "choice", q: "¿A qué artículo se refiere?", options: ["Al del 3 de mayo", "Al del 3 de junio", "Al de ayer", "A ninguno"], answer: "Al del 3 de mayo", why: "«vom 3. Mai»" },
     { type: "choice", q: "¿Cuánto espera cada mañana?", options: ["Veinte minutos", "Diez minutos", "Una hora", "Cinco minutos"], answer: "Veinte minutos", why: "«zwanzig Minuten»" },
     { type: "choice", q: "¿Para cuándo pide una respuesta?", options: ["Para el viernes", "Para el lunes", "Para mañana", "Para fin de mes"], answer: "Para el viernes", why: "«bis Freitag»" },
     { type: "tf", q: "Paul Weber está de acuerdo con el artículo.", answer: false, why: "«Das stimmt nicht»" },
     { type: "tf", q: "Paul Weber espera una respuesta rápida.", answer: true, why: "«schnelle Antwort»" },
     { type: "tf", q: "La carta es informal.", answer: false, why: "«Sehr geehrte … Mit freundlichen Grüßen»" }]),
  "vermitteln-b2": reading("Ein Streit im Haus", "Leer cómo se media en un conflicto.", [], [], "Zwei Seiten, ein Weg",
    ["Im Haus gibt es Streit. Herr Roth hört abends laut Musik, und Frau Dietz fühlt sich gestört. Die Hausverwalterin sagt: Ich verstehe Ihren Standpunkt, aber beide Seiten haben gute Argumente.", "Sie schlägt einen Mittelweg vor: Musik bis zehn Uhr. Herr Roth sagt zuerst: Das sehe ich anders. Dann denkt er nach und stimmt zu. Vielleicht können sie so einen Kompromiss finden. Ab jetzt klären sie Probleme sachlich."],
    ["En el edificio hay una pelea. El señor Roth escucha música fuerte a la noche y la señora Dietz se siente molesta. La administradora dice: entiendo su postura, pero ambas partes tienen buenos argumentos.", "Propone un camino intermedio: música hasta las diez. El señor Roth dice primero: yo lo veo distinto. Después lo piensa y acepta. Quizás así puedan llegar a un acuerdo intermedio. De ahora en más resuelven los problemas de manera objetiva."],
    [{ type: "choice", q: "¿Cuál es el conflicto?", options: ["La música fuerte", "El estacionamiento", "El alquiler", "La basura"], answer: "La música fuerte", why: "«laut Musik»" },
     { type: "choice", q: "¿Qué propone la administradora?", options: ["Música hasta las diez", "Silencio total", "Una multa", "Mudarse"], answer: "Música hasta las diez", why: "«bis zehn Uhr»" },
     { type: "choice", q: "¿Qué hace Herr Roth al final?", options: ["Acepta", "Rechaza", "Se va", "Llama a la policía"], answer: "Acepta", why: "«stimmt zu»" },
     { type: "tf", q: "Solo un lado tiene buenos argumentos.", answer: false, why: "«beide Seiten»" },
     { type: "tf", q: "Frau Dietz se siente molesta.", answer: true, why: "«fühlt sich gestört»" },
     { type: "tf", q: "Resolverán los problemas de manera objetiva.", answer: true, why: "«sachlich»" }]),
};

const P: Record<string, Lesson> = {
  "diskussion-b2": practice("debate", "Repasar frases de debate con temas nuevos.", [
    pcz("Ich bin der ___, dass wir mehr Geld brauchen.", "Soy de la opinión de que necesitamos más dinero.", ["Ansicht", "Frage", "Seite", "Zeit"], "Ansicht", "«der Ansicht sein»."),
    pcz("Dem kann ich nicht ___.", "Con eso no puedo estar de acuerdo.", ["zustimmen", "essen", "gehen", "sehen"], "zustimmen", "«zustimmen»."),
    pcz("Das ___ sein, aber ich sehe es anders.", "Puede ser, pero yo lo veo distinto.", ["mag", "will", "soll", "wird"], "mag", "«das mag sein»."),
    qz("¿Qué significa «Hauptargument»?", ["argumento principal", "dato extra", "conclusión", "pregunta"], "argumento principal", "Punto central."),
    { kind: "build", es: "En mi opinión hay mucho a favor", answer: "Meiner Meinung nach spricht vieles dafür", extra: ["Mein", "sprechen", "dagegen"] },
    { kind: "write", es: "Decí que no se puede negar que se vuelve más caro.", references: ["Es lässt sich nicht bestreiten, dass es teurer wird", "Es lässt sich nicht bestreiten, dass es teurer wird."] },
    { kind: "dictation", de: "Das Hauptargument ist der Preis", es: "El argumento principal es el precio" },
    { kind: "speak", de: "Ich bin der Ansicht, dass wir mehr Zeit brauchen", es: "Soy de la opinión de que necesitamos más tiempo" },
  ], "En una mesa de debate", "Dos participantes debaten", [
    ["m", "Herr Brandt", "Ich bin der Ansicht, dass die Stadt mehr Parkplätze braucht.", "Soy de la opinión de que la ciudad necesita más estacionamientos."],
    ["f", "Frau Keller", "Dem kann ich nicht zustimmen. Das Hauptargument ist die Umwelt.", "Con eso no puedo estar de acuerdo. El argumento principal es el medio ambiente."],
    ["m", "Herr Brandt", "Das mag sein, aber viele Menschen brauchen ein Auto.", "Puede ser, pero mucha gente necesita un auto."],
    ["f", "Frau Keller", "Es lässt sich nicht bestreiten, dass manche das brauchen.", "No se puede negar que algunos lo necesitan."],
  ], [
    ch("¿Qué propone Herr Brandt?", ["Más estacionamientos", "Menos autos", "Más trenes", "Más multas"], "«mehr Parkplätze»"),
    ch("¿Cuál es el argumento de Frau Keller?", ["El medio ambiente", "El precio", "El tiempo", "La seguridad"], "«die Umwelt»"),
    tf("Frau Keller niega que algunos necesiten un auto.", false, "«lässt sich nicht bestreiten»"),
  ]),
  "grafik-b2": practice("gráficos", "Repasar frases de descripción de datos con temas nuevos.", [
    pcz("Die Grafik ___ die Entwicklung der Preise.", "El gráfico muestra la evolución de los precios.", ["zeigt", "kauft", "geht", "isst"], "zeigt", "«zeigen»."),
    pcz("Im ___ zu 2015 ist der Wert niedriger.", "En comparación con 2015 el valor es más bajo.", ["Vergleich", "Haus", "Jahr", "Fall"], "Vergleich", "Comparar."),
    pcz("Der ___ liegt bei fünf Prozent.", "La proporción es del cinco por ciento.", ["Anteil", "Preis", "Raum", "Tag"], "Anteil", "Proporción."),
    qz("¿Qué significa «Anstieg»?", ["aumento", "caída", "pausa", "inicio"], "aumento", "Subida."),
    { kind: "build", es: "Llama la atención que la cifra sube mucho", answer: "Es fällt auf, dass die Zahl stark steigt", extra: ["Das", "fiel", "sinkt"] },
    { kind: "write", es: "Decí que se aprecia un aumento claro.", references: ["Ein deutlicher Anstieg ist zu erkennen", "Man erkennt einen deutlichen Anstieg"] },
    { kind: "dictation", de: "Die Grafik zeigt die Entwicklung seit 2010", es: "El gráfico muestra la evolución desde 2010" },
    { kind: "speak", de: "Insgesamt lässt sich sagen, dass der Trend positiv ist", es: "En total se puede decir que la tendencia es positiva" },
  ], "Presentar datos", "Una analista y un colega", [
    ["f", "Frau Lenz", "Die Grafik zeigt die Entwicklung der Preise seit 2015.", "El gráfico muestra la evolución de los precios desde 2015."],
    ["m", "Herr Hahn", "Es fällt auf, dass die Zahl stark sinkt.", "Llama la atención que la cifra baja mucho."],
    ["f", "Frau Lenz", "Im Vergleich zu 2015 ist der Wert um die Hälfte niedriger.", "En comparación con 2015 el valor es la mitad."],
    ["m", "Herr Hahn", "Insgesamt lässt sich sagen, dass die Preise fallen.", "En total se puede decir que los precios bajan."],
  ], [
    ch("¿Qué muestra el gráfico?", ["La evolución de los precios", "El clima", "La población", "Los sueldos"], "«Entwicklung der Preise»"),
    ch("¿Qué pasa con la cifra?", ["Baja mucho", "Sube mucho", "No cambia", "Desaparece"], "«stark sinkt»"),
    tf("El valor es hoy más alto que en 2015.", false, "«niedriger»"),
  ]),
  "leserbrief-b2": practice("reclamos", "Repasar frases de reclamo con situaciones nuevas.", [
    pcz("Ich möchte mich ___.", "Quisiera presentar un reclamo.", ["beschweren", "freuen", "melden", "setzen"], "beschweren", "Reclamar."),
    pcz("Ich ___ eine Erstattung.", "Exijo un reembolso.", ["fordere", "lese", "gehe", "esse"], "fordere", "«fordern»."),
    pcz("Das ist nicht ___.", "Eso es inaceptable.", ["hinnehmbar", "lesbar", "essbar", "sichtbar"], "hinnehmbar", "No tolerable."),
    qz("¿Qué significa «Stellungnahme»?", ["respuesta formal", "saludo", "pago", "fecha"], "respuesta formal", "Toma de posición."),
    { kind: "build", es: "Me refiero a su artículo", answer: "Ich beziehe mich auf Ihren Artikel", extra: ["Dir", "beziehst", "Brief"] },
    { kind: "write", es: "Decí que esperás una respuesta rápida.", references: ["Ich erwarte eine schnelle Antwort", "Ich erwarte eine rasche Antwort"] },
    { kind: "dictation", de: "Ich bitte um Stellungnahme bis Freitag", es: "Pido una respuesta formal para el viernes" },
    { kind: "speak", de: "Das ist nicht hinnehmbar", es: "Eso es inaceptable" },
  ], "En una oficina de reclamos", "Un cliente y una empleada", [
    ["m", "Herr Said", "Ich möchte mich beschweren. Das Paket kam nie an, und das ist nicht hinnehmbar.", "Quisiera presentar un reclamo. El paquete nunca llegó, y eso es inaceptable."],
    ["f", "Frau Keller", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
    ["m", "Herr Said", "Ich fordere eine Erstattung und erwarte eine schnelle Antwort.", "Exijo un reembolso y espero una respuesta rápida."],
    ["f", "Frau Keller", "Wir prüfen das bis Freitag.", "Lo revisamos para el viernes."],
  ], [
    ch("¿Qué pasó con el paquete?", ["Nunca llegó", "Llegó roto", "Llegó tarde", "Llegó equivocado"], "«kam nie an»"),
    ch("¿Qué exige el cliente?", ["Un reembolso", "Un cambio", "Un descuento", "Una disculpa"], "«Erstattung»"),
    tf("Frau Keller rechaza el reclamo.", false, "«Das tut mir leid»"),
  ]),
  "vermitteln-b2": practice("mediación", "Repasar frases de mediación con situaciones nuevas.", [
    pcz("Ich verstehe Ihren ___, aber es gibt Regeln.", "Entiendo su postura, pero hay reglas.", ["Standpunkt", "Garten", "Weg", "Preis"], "Standpunkt", "Postura."),
    pcz("Ich schlage einen ___ vor.", "Propongo un camino intermedio.", ["Mittelweg", "Umweg", "Urlaub", "Vertrag"], "Mittelweg", "Solución en el medio."),
    pcz("Beide Seiten haben gute ___.", "Ambas partes tienen buenos argumentos.", ["Argumente", "Häuser", "Preise", "Wege"], "Argumente", "Plural."),
    qz("¿Qué significa «sachlich»?", ["objetivo", "ruidoso", "caro", "lento"], "objetivo", "Sin emociones."),
    { kind: "build", es: "Quizás podamos llegar a un acuerdo intermedio", answer: "Vielleicht können wir einen Kompromiss finden", extra: ["Wir", "kann", "Vertrag"] },
    { kind: "write", es: "Decí que lo ves distinto.", references: ["Das sehe ich anders", "Ich sehe das anders"] },
    { kind: "dictation", de: "Lassen Sie uns das sachlich klären", es: "Aclaremos esto de manera objetiva" },
    { kind: "speak", de: "Ich schlage einen Mittelweg vor", es: "Propongo un camino intermedio" },
  ], "Un conflicto laboral", "Una mediadora habla con un colega", [
    ["f", "Frau Dietz", "Ich verstehe Ihren Standpunkt, aber die Frist gilt für alle.", "Entiendo su postura, pero el plazo vale para todos."],
    ["m", "Herr Roth", "Das sehe ich anders. Die Arbeit ist zu viel.", "Yo lo veo distinto. El trabajo es demasiado."],
    ["f", "Frau Dietz", "Beide Seiten haben gute Argumente. Vielleicht können wir einen Kompromiss finden: zwei Tage mehr.", "Ambas partes tienen buenos argumentos. Quizás podamos llegar a un acuerdo intermedio: dos días más."],
    ["m", "Herr Roth", "Gut, damit bin ich einverstanden.", "Bien, con eso estoy de acuerdo."],
  ], [
    ch("¿Qué critica Herr Roth?", ["Que el trabajo es demasiado", "El sueldo", "El horario", "Al jefe"], "«zu viel»"),
    ch("¿Qué propone Frau Dietz?", ["Dos días más", "Menos trabajo", "Más personal", "Una pausa"], "«zwei Tage mehr»"),
    tf("Herr Roth acepta la propuesta.", true, "«einverstanden»"),
  ]),
};

const L: Record<string, Lesson> = {
  "diskussion-b2": listening("un debate largo", "Seguir un debate largo con argumentos y réplicas.", "Un debate en la radio", "Una moderadora y un invitado discuten", [
    ["f", "Frau Keller", "Willkommen zur Sendung. Heute sprechen wir über die Vier-Tage-Woche.", "Bienvenidos al programa. Hoy hablamos de la semana laboral de cuatro días."],
    ["m", "Herr Brandt", "Danke. Ich bin der Ansicht, dass sie zu teuer wäre.", "Gracias. Soy de la opinión de que sería demasiado cara."],
    ["f", "Frau Keller", "Das mag sein, aber das Hauptargument der Befürworter ist die Gesundheit.", "Puede ser, pero el argumento principal de los partidarios es la salud."],
    ["m", "Herr Brandt", "Dem kann ich nicht zustimmen. Viele Firmen haben schon Probleme.", "Con eso no puedo estar de acuerdo. Muchas empresas ya tienen problemas."],
    ["f", "Frau Keller", "Es lässt sich nicht bestreiten, dass die Kosten steigen. Aber es gibt auch Vorteile.", "No se puede negar que los costos suben. Pero también hay ventajas."],
    ["m", "Herr Brandt", "Welche denn?", "¿Cuáles?"],
    ["f", "Frau Keller", "Die Mitarbeiter sind zufriedener, und es gibt weniger Krankheitstage.", "Los empleados están más satisfechos y hay menos días de enfermedad."],
    ["m", "Herr Brandt", "Das gilt vielleicht für Büros, aber nicht für Fabriken.", "Eso quizás valga para las oficinas, pero no para las fábricas."],
    ["f", "Frau Keller", "Meiner Meinung nach spricht trotzdem vieles dafür. Man kann es testen.", "En mi opinión, aun así hay mucho a favor. Se puede probar."],
    ["m", "Herr Brandt", "Ein Test wäre vernünftig. Ich bin einverstanden.", "Una prueba sería razonable. Estoy de acuerdo."],
    ["f", "Frau Keller", "Dann bedanke ich mich für das Gespräch.", "Entonces les agradezco la conversación."],
    ["m", "Herr Brandt", "Ich danke Ihnen. Das war eine faire Diskussion.", "Gracias a usted. Fue una discusión justa."],
  ], [
    ch("¿Sobre qué hablan?", ["La semana de cuatro días", "La jubilación", "Los impuestos", "El clima"], "«Vier-Tage-Woche»"),
    ch("¿Qué teme Herr Brandt?", ["Que sea demasiado cara", "Que haya más trabajo", "Que sea injusta", "Que no sirva"], "«zu teuer»"),
    ch("¿Qué ventajas menciona Frau Keller?", ["Empleados más satisfechos y menos días de enfermedad", "Más sueldo", "Menos tareas", "Más vacaciones"], "«zufriedener … weniger Krankheitstage»"),
    ch("¿Qué acuerdan al final?", ["Hacer una prueba", "Rechazar la idea", "Votar", "Esperar"], "«Ein Test wäre vernünftig»"),
    tf("Herr Brandt piensa que la idea sirve para fábricas.", false, "«nicht für Fabriken»"),
    tf("Frau Keller admite que los costos suben.", true, "«lässt sich nicht bestreiten»"),
  ]),
  "grafik-b2": listening("una presentación de datos", "Seguir una presentación de datos larga.", "Una presentación", "Una analista presenta y un colega pregunta", [
    ["f", "Frau Lenz", "Guten Morgen. Die Grafik zeigt die Entwicklung des Fahrradverkehrs seit 2010.", "Buen día. El gráfico muestra la evolución del tránsito de bicicletas desde 2010."],
    ["m", "Herr Hahn", "Was fällt Ihnen besonders auf?", "¿Qué le llama la atención en particular?"],
    ["f", "Frau Lenz", "Es fällt auf, dass die Zahl ab 2015 stark steigt.", "Llama la atención que la cifra sube mucho desde 2015."],
    ["m", "Herr Hahn", "Wie hoch ist der Anteil heute?", "¿Qué proporción hay hoy?"],
    ["f", "Frau Lenz", "Der Anteil liegt bei zwanzig Prozent. Im Vergleich zu 2010 ist das doppelt so viel.", "La proporción es del veinte por ciento. En comparación con 2010 es el doble."],
    ["m", "Herr Hahn", "Woran liegt das?", "¿A qué se debe?"],
    ["f", "Frau Lenz", "Die Stadt hat neue Wege gebaut. Außerdem sind Räder billiger geworden.", "La ciudad construyó nuevas rutas. Además las bicicletas se volvieron más baratas."],
    ["m", "Herr Hahn", "Gibt es auch Probleme?", "¿Hay también problemas?"],
    ["f", "Frau Lenz", "Ja, ein deutlicher Anstieg ist auch bei Unfällen zu erkennen.", "Sí, también se aprecia un aumento claro en los accidentes."],
    ["m", "Herr Hahn", "Das ist ein wichtiger Punkt für unsere Planung.", "Es un punto importante para nuestra planificación."],
    ["f", "Frau Lenz", "Insgesamt lässt sich sagen, dass der Trend positiv ist, aber wir müssen sicherer werden.", "En total se puede decir que la tendencia es positiva, pero tenemos que ser más seguros."],
    ["m", "Herr Hahn", "Vielen Dank. Das war sehr klar.", "Muchas gracias. Fue muy claro."],
  ], [
    ch("¿Qué muestra el gráfico?", ["El tránsito de bicicletas desde 2010", "Los precios", "La población", "El clima"], "«die Entwicklung des Fahrradverkehrs seit 2010»"),
    ch("¿Cuál es la proporción actual?", ["El veinte por ciento", "El diez por ciento", "El cuarenta por ciento", "El cinco por ciento"], "«zwanzig Prozent»"),
    ch("¿Por qué creció?", ["Nuevas rutas y bicicletas más baratas", "Más lluvia", "Más autos", "Más turismo"], "«neue Wege … billiger»"),
    ch("¿Qué problema aparece?", ["Más accidentes", "Menos rutas", "Más ruido", "Más costos"], "«bei Unfällen»"),
    tf("La proporción bajó desde 2010.", false, "«doppelt so viel»"),
    tf("La analista dice que la tendencia es positiva.", true, "«Trend positiv»"),
  ]),
  "leserbrief-b2": listening("una llamada de reclamo", "Seguir una llamada de reclamo larga.", "Un reclamo por teléfono", "Un cliente y una empleada", [
    ["m", "Herr Said", "Guten Tag. Ich beziehe mich auf meine Bestellung vom 3. Mai.", "Buen día. Me refiero a mi pedido del 3 de mayo."],
    ["f", "Frau Keller", "Guten Tag. Worum geht es?", "Buen día. ¿De qué se trata?"],
    ["m", "Herr Said", "Ich möchte mich beschweren. Das Paket kam nie an.", "Quisiera presentar un reclamo. El paquete nunca llegó."],
    ["f", "Frau Keller", "Das tut mir leid. Seit wann warten Sie?", "Lo siento. ¿Desde cuándo espera?"],
    ["m", "Herr Said", "Seit drei Wochen. Das ist nicht hinnehmbar.", "Desde hace tres semanas. Eso es inaceptable."],
    ["f", "Frau Keller", "Ich verstehe. Was erwarten Sie von uns?", "Entiendo. ¿Qué espera de nosotros?"],
    ["m", "Herr Said", "Ich fordere eine Erstattung. Ich erwarte eine schnelle Antwort.", "Exijo un reembolso. Espero una respuesta rápida."],
    ["f", "Frau Keller", "Wir prüfen das. Bis wann brauchen Sie eine Antwort?", "Lo revisamos. ¿Para cuándo necesita una respuesta?"],
    ["m", "Herr Said", "Ich bitte um Stellungnahme bis Freitag.", "Pido una respuesta formal para el viernes."],
    ["f", "Frau Keller", "Das ist möglich. Ich schicke Ihnen eine Bestätigung.", "Es posible. Le envío una confirmación."],
    ["m", "Herr Said", "Danke. Danach sehe ich weiter.", "Gracias. Después veo cómo sigo."],
    ["f", "Frau Keller", "Wir melden uns pünktlich.", "Nos comunicamos puntualmente."],
  ], [
    ch("¿Qué pasó con el paquete?", ["Nunca llegó", "Llegó roto", "Llegó equivocado", "Llegó tarde"], "«kam nie an»"),
    ch("¿Desde cuándo espera?", ["Desde hace tres semanas", "Desde hace tres días", "Desde hace un mes", "Desde ayer"], "«drei Wochen»"),
    ch("¿Qué exige?", ["Un reembolso", "Un cambio", "Una disculpa", "Un descuento"], "«Erstattung»"),
    ch("¿Para cuándo pide una respuesta?", ["Para el viernes", "Para el lunes", "Para mañana", "Para fin de mes"], "«bis Freitag»"),
    tf("La empleada rechaza el reclamo.", false, "«Das tut mir leid»"),
    tf("La empleada enviará una confirmación.", true, "«schicke Ihnen eine Bestätigung»"),
  ]),
  "vermitteln-b2": listening("una mediación larga", "Seguir una mediación larga entre dos personas.", "Una mediación", "Una mediadora y dos vecinos", [
    ["f", "Frau Dietz", "Danke, dass Sie gekommen sind. Ich möchte Ihnen beiden zuhören.", "Gracias por venir. Quisiera escucharlos a ambos."],
    ["m", "Herr Roth", "Danke. Meine Nachbarin beschwert sich über meine Musik.", "Gracias. Mi vecina se queja de mi música."],
    ["f", "Frau Dietz", "Ich verstehe Ihren Standpunkt. Und was sagt Ihre Nachbarin?", "Entiendo su postura. ¿Y qué dice su vecina?"],
    ["m", "Herr Roth", "Sie sagt, ich höre jeden Abend bis Mitternacht Musik.", "Dice que todas las noches escucho música hasta medianoche."],
    ["f", "Frau Dietz", "Ich sehe das so: Beide Seiten haben gute Argumente.", "Yo lo veo así: las dos partes tienen buenos argumentos."],
    ["m", "Herr Roth", "Ich arbeite tagsüber und habe nur abends Zeit.", "Yo trabajo de día y solo tengo tiempo a la noche."],
    ["f", "Frau Dietz", "Verstanden. Lassen Sie uns das sachlich klären.", "Entendido. Aclaremos esto de manera objetiva."],
    ["m", "Herr Roth", "Gern. Ich will keinen Streit.", "Con gusto. No quiero una pelea."],
    ["f", "Frau Dietz", "Ich schlage einen Mittelweg vor: Musik bis zehn Uhr.", "Propongo un camino intermedio: música hasta las diez."],
    ["m", "Herr Roth", "Das ist ein fairer Vorschlag.", "Es una propuesta justa."],
    ["f", "Frau Dietz", "Vielleicht können wir damit einen Kompromiss finden.", "Quizás con eso podamos llegar a un acuerdo intermedio."],
    ["m", "Herr Roth", "Ich bin einverstanden und danke Ihnen.", "Estoy de acuerdo y le agradezco."],
  ], [
    ch("¿Cuál es el conflicto?", ["La música", "La basura", "El estacionamiento", "El alquiler"], "«Musik»"),
    ch("¿Por qué escucha música de noche Herr Roth?", ["Trabaja de día", "Le gusta", "No duerme", "Es músico"], "«tagsüber … abends Zeit»"),
    ch("¿Qué propone la mediadora?", ["Música hasta las diez", "Silencio total", "Mudarse", "Una multa"], "«bis zehn Uhr»"),
    ch("¿Cómo reacciona Herr Roth?", ["Acepta", "Rechaza", "Se va", "Se enoja"], "«einverstanden»"),
    tf("Herr Roth quiere una pelea.", false, "«keinen Streit»"),
    tf("La mediadora quiere escuchar a ambos.", true, "«beiden zuhören»"),
  ]),
};

const T: Record<string, Lesson> = {
  "diskussion-b2": thema("palabras de debate", "🗨️", "Sumar palabras de debate.", ["Estas palabras aparecen en cualquier discusión formal."], ["Debate."], [
    w("das Gegenargument", "el contraargumento", "🔁", "Das Gegenargument war überzeugend.", "El contraargumento fue convincente."),
    w("die Wortmeldung", "la intervención", "✋", "Die Wortmeldung kam spät.", "La intervención llegó tarde."),
    w("die Streitfrage", "el punto en disputa", "❓", "Die Streitfrage bleibt offen.", "El punto en disputa sigue abierto."),
  ], [
    cz("Das ___ war überzeugend.", "El contraargumento fue convincente.", ["Gegenargument", "Wortmeldung", "Streitfrage", "Ergebnis"], "Gegenargument", "Réplica."),
    cz("Die ___ kam spät.", "La intervención llegó tarde.", ["Wortmeldung", "Streitfrage", "Gegenargument", "Zeitung"], "Wortmeldung", "Pedir la palabra."),
    { kind: "build", es: "El punto en disputa sigue abierto", answer: "Die Streitfrage bleibt offen", extra: ["Wortmeldung", "bleiben", "zu"] },
    { kind: "write", es: "Decí que el contraargumento fue convincente.", references: ["Das Gegenargument war überzeugend", "Das Gegenargument war überzeugend."] },
    { kind: "dictation", de: "Die Wortmeldung kam spät", es: "La intervención llegó tarde" },
  ], "Después del debate", "Dos asistentes comentan", [
    ["f", "Frau Keller", "Das Gegenargument war überzeugend.", "El contraargumento fue convincente."],
    ["m", "Herr Brandt", "Aber die Streitfrage bleibt offen.", "Pero el punto en disputa sigue abierto."],
    ["f", "Frau Keller", "Ja, die Wortmeldung vom Publikum war gut.", "Sí, la intervención del público fue buena."],
  ], [
    ch("¿Qué fue convincente?", ["El contraargumento", "El discurso", "La pregunta", "El título"], "«Gegenargument»"),
    ch("¿Qué sigue abierto?", ["El punto en disputa", "El debate", "El salón", "El plazo"], "«Streitfrage»"),
    tf("La intervención del público fue mala.", false, "«war gut»"),
  ]),
  "grafik-b2": thema("palabras de datos", "📉", "Sumar palabras de datos.", ["Estas palabras aparecen al describir cifras."], ["Datos."], [
    w("die Balkengrafik", "el gráfico de barras", "📊", "Die Balkengrafik ist klar.", "El gráfico de barras es claro."),
    w("die Prozentzahl", "el porcentaje", "💯", "Die Prozentzahl ist niedrig.", "El porcentaje es bajo."),
    w("der Zuwachs", "el incremento", "⬆️", "Der Zuwachs ist deutlich.", "El incremento es claro."),
    w("die Schwankung", "la fluctuación", "〰️", "Die Schwankung war groß.", "La fluctuación fue grande."),
  ], [
    cz("Die ___ ist klar.", "El gráfico de barras es claro.", ["Balkengrafik", "Prozentzahl", "Schwankung", "Zeitung"], "Balkengrafik", "Barras."),
    cz("Die ___ war im Sommer groß.", "La fluctuación fue grande en verano.", ["Schwankung", "Balkengrafik", "Prozentzahl", "Straße"], "Schwankung", "Altibajos."),
    { kind: "build", es: "El incremento es claro", answer: "Der Zuwachs ist deutlich", extra: ["Die", "sind", "klein"] },
    { kind: "write", es: "Decí que el porcentaje es bajo.", references: ["Die Prozentzahl ist niedrig", "Die Prozentzahl ist gering"] },
    { kind: "dictation", de: "Der Zuwachs ist deutlich", es: "El incremento es claro" },
  ], "En el análisis", "Dos analistas conversan", [
    ["f", "Frau Lenz", "Die Balkengrafik ist klar. Der Zuwachs ist deutlich.", "El gráfico de barras es claro. El incremento es claro."],
    ["m", "Herr Hahn", "Nur die Schwankung im Sommer ist groß.", "Solo la fluctuación en verano es grande."],
    ["f", "Frau Lenz", "Die Prozentzahl bleibt aber niedrig.", "El porcentaje sin embargo sigue bajo."],
  ], [
    ch("¿Qué es claro?", ["El gráfico de barras", "El informe", "El título", "El precio"], "«Balkengrafik»"),
    ch("¿Cuándo es grande la fluctuación?", ["En verano", "En invierno", "En primavera", "En otoño"], "«im Sommer»"),
    tf("El porcentaje es alto.", false, "«niedrig»"),
  ]),
  "leserbrief-b2": thema("cartas y reclamos", "📬", "Sumar palabras de cartas y reclamos.", ["Estas palabras aparecen en cartas formales."], ["Cartas."], [
    w("die Zuschrift", "la carta de un lector", "📩", "Die Zuschrift kam gestern.", "La carta del lector llegó ayer."),
    w("das Schreiben", "el escrito", "📝", "Das Schreiben ist sehr höflich.", "El escrito es muy cortés."),
    w("die Rückmeldung", "la respuesta", "🔙", "Die Rückmeldung fehlt noch.", "La respuesta todavía falta."),
  ], [
    cz("Die ___ kam gestern.", "La carta del lector llegó ayer.", ["Zuschrift", "Rückmeldung", "Schreiben", "Zeitung"], "Zuschrift", "Correspondencia."),
    cz("Die ___ fehlt noch.", "La respuesta todavía falta.", ["Rückmeldung", "Zuschrift", "Schreiben", "Straße"], "Rückmeldung", "Reacción."),
    { kind: "build", es: "El escrito es muy cortés", answer: "Das Schreiben ist sehr höflich", extra: ["Die", "sind", "frech"] },
    { kind: "write", es: "Decí que la respuesta todavía falta.", references: ["Die Rückmeldung fehlt noch", "Die Rückmeldung fehlt noch."] },
    { kind: "dictation", de: "Die Zuschrift kam gestern", es: "La carta recibida llegó ayer" },
  ], "En la redacción", "Dos editores hablan", [
    ["f", "Frau Aydin", "Die Zuschrift kam gestern.", "La carta del lector llegó ayer."],
    ["m", "Herr Neumann", "Das Schreiben ist sehr höflich, aber die Rückmeldung fehlt noch.", "El escrito es muy cortés, pero la respuesta todavía falta."],
    ["f", "Frau Aydin", "Ich schreibe sie heute.", "La escribo hoy."],
  ], [
    ch("¿Cuándo llegó la carta?", ["Ayer", "Hoy", "Anteayer", "Ayer a la noche"], "«gestern»"),
    ch("¿Qué falta?", ["La respuesta", "El sobre", "El sello", "La firma"], "«Rückmeldung fehlt»"),
    tf("El escrito es descortés.", false, "«sehr höflich»"),
  ]),
  "vermitteln-b2": thema("palabras de mediación", "🕊️", "Sumar palabras de mediación.", ["Estas palabras aparecen al mediar."], ["Mediación."], [
    w("der Schlichter", "el mediador", "⚖️", "Der Schlichter hört beide an.", "El mediador escucha a ambos."),
    w("die Vertrauensbasis", "la base de confianza", "🤲", "Die Vertrauensbasis war wichtig.", "La base de confianza fue importante."),
    w("die Gesprächsbereitschaft", "la disposición a dialogar", "💬", "Die Gesprächsbereitschaft ist da.", "La disposición a dialogar existe."),
  ], [
    cz("Der ___ hört beide an.", "El mediador escucha a ambos.", ["Schlichter", "Zugeständnis", "Gesprächsbereitschaft", "Nachbar"], "Schlichter", "Persona neutral."),
    cz("Die ___ war wichtig.", "La base de confianza fue importante.", ["Vertrauensbasis", "Schlichter", "Gesprächsbereitschaft", "Haus"], "Vertrauensbasis", "Confianza mutua."),
    { kind: "build", es: "La disposición a dialogar existe", answer: "Die Gesprächsbereitschaft ist da", extra: ["Der", "sind", "fehlt"] },
    { kind: "write", es: "Decí que la base de confianza fue importante.", references: ["Die Vertrauensbasis war wichtig", "Die Vertrauensbasis war wichtig."] },
    { kind: "dictation", de: "Der Schlichter hört beide an", es: "El mediador escucha a ambos" },
  ], "Una mediación", "Dos colegas comentan", [
    ["f", "Frau Dietz", "Der Schlichter hört beide an.", "El mediador escucha a ambos."],
    ["m", "Herr Roth", "Die Gesprächsbereitschaft ist da.", "La disposición a dialogar existe."],
    ["f", "Frau Dietz", "Die Vertrauensbasis war wichtig.", "La base de confianza fue importante."],
  ], [
    ch("¿Quién escucha a ambos?", ["El mediador", "El vecino", "El jefe", "El juez"], "«Schlichter»"),
    ch("¿Qué existe?", ["La disposición a dialogar", "La multa", "El contrato", "El plazo"], "«Gesprächsbereitschaft ist da»"),
    tf("La base de confianza no fue importante.", false, "«war wichtig»"),
  ]),
};

const F = {
  "diskussion-b2": { prompt: "Escribí una intervención de debate sobre un tema polémico: tu posición, un argumento principal, una concesión y una conclusión.", focus: ["Ich bin der Ansicht, dass … / Das Hauptargument ist …", "Es lässt sich nicht bestreiten, dass … / Das mag sein, aber …", "Meiner Meinung nach spricht vieles dafür/dagegen"], minSentences: 7 },
  "grafik-b2": { prompt: "Describí una gráfica ficticia (por ejemplo, el uso de bicicletas entre 2010 y 2020): qué muestra, qué llama la atención, una comparación y una conclusión.", focus: ["Die Grafik zeigt …", "Es fällt auf, dass … / Ein deutlicher Anstieg ist zu erkennen", "Im Vergleich zu … / Insgesamt lässt sich sagen, dass …"], minSentences: 7 },
  "leserbrief-b2": { prompt: "Escribí una carta de reclamo o de lectores: a qué te referís, tu queja, tu pedido y un plazo.", focus: ["Ich beziehe mich auf … / Ich möchte mich beschweren", "Das ist nicht hinnehmbar / Ich fordere …", "Ich erwarte eine schnelle Antwort / Ich bitte um Stellungnahme bis …"], minSentences: 7 },
  "vermitteln-b2": { prompt: "Escribí cómo mediarías en un conflicto entre dos vecinos o colegas: reconocé ambos lados y proponé un punto medio.", focus: ["Ich verstehe Ihren Standpunkt, aber …", "Beide Seiten haben gute Argumente", "Ich schlage einen Mittelweg vor / Vielleicht können wir einen Kompromiss finden"], minSentences: 7 },
};

export const PACK_LEBEN_14: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
