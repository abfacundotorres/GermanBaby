// B2: noticias y medios, negociar sueldo, dar y recibir feedback.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("medien-kritik-b2", "Leer las noticias con ojo crítico", "📰", "B2", "Evaluar fuentes y cuestionar una noticia con frases precisas.", [
    lesson("b2-mk-quelle", "Evaluar una noticia", "Dudar de una fuente y comparar informaciones.", "🔎", [
      v("Die Berichterstattung ist einseitig.", "La cobertura es unilateral.", "⚖️", "Die Berichterstattung ist einseitig. Eine Seite fehlt.", "La cobertura es unilateral. Falta un lado."),
      v("Man sollte mehrere Quellen vergleichen.", "Habría que comparar varias fuentes.", "📚", "Man sollte mehrere Quellen vergleichen. Dann sieht man mehr.", "Habría que comparar varias fuentes. Así se ve más."),
      v("Die Quelle ist nicht zuverlässig.", "La fuente no es confiable.", "🚫", "Die Quelle ist nicht zuverlässig. Niemand kennt den Autor.", "La fuente no es confiable. Nadie conoce al autor."),
      v("Die Meldung wurde bestätigt.", "La noticia fue confirmada.", "✅", "Die Meldung wurde bestätigt. Es gibt zwei Zeugen.", "La noticia fue confirmada. Hay dos testigos."),
      v("Das halte ich für übertrieben dargestellt.", "Considero que está presentado de forma exagerada.", "📣", "Das halte ich für übertrieben dargestellt. Die Zahlen sind kleiner.", "Considero que está presentado de forma exagerada. Las cifras son menores."),
      v("Hinter der Schlagzeile steckt wenig.", "Detrás del titular hay poco.", "🧐", "Hinter der Schlagzeile steckt wenig. Der Text ist dünn.", "Detrás del titular hay poco. El texto es flojo."),
    ], [
      cz("Die ___ ist einseitig.", "La cobertura es unilateral.", ["Berichterstattung", "Kaffeetasse", "Treppe", "Jacke"], "Berichterstattung", "Cobertura."),
      cz("Man sollte mehrere ___ vergleichen.", "Habría que comparar varias fuentes.", ["Quellen", "Gabeln", "Hände", "Schuhe"], "Quellen", "Fuentes."),
      cz("Die Quelle ist nicht ___.", "La fuente no es confiable.", ["zuverlässig", "essbar", "tragbar", "trinkbar"], "zuverlässig", "Confiable."),
      cz("Die Meldung wurde ___.", "La noticia fue confirmada.", ["bestätigt", "gegessen", "gelesen", "gesehen"], "bestätigt", "Confirmar."),
      { kind: "build", es: "Detrás del titular hay poco", answer: "Hinter der Schlagzeile steckt wenig", extra: ["Vor", "stecken", "viel"] },
      { kind: "write", es: "Decí que habría que comparar varias fuentes.", references: ["Man sollte mehrere Quellen vergleichen", "Man sollte mehrere Quellen vergleichen."] },
      { kind: "dictation", de: "Die Quelle ist nicht zuverlässig", es: "La fuente no es confiable" },
      { kind: "speak", de: "Die Berichterstattung ist einseitig", es: "La cobertura es unilateral" },
    ], "En un debate", "Dos colegas comentan una noticia", [
      ["f", "Frau Lenz", "Die Berichterstattung ist einseitig. Die Quelle ist nicht zuverlässig.", "La cobertura es unilateral. La fuente no es confiable."],
      ["m", "Herr Hahn", "Man sollte mehrere Quellen vergleichen. Vielleicht wurde die Meldung bestätigt.", "Habría que comparar varias fuentes. Quizás la noticia fue confirmada."],
      ["f", "Frau Lenz", "Nein. Hinter der Schlagzeile steckt wenig.", "No. Detrás del titular hay poco."],
      ["m", "Herr Hahn", "Dann glaube ich es auch nicht.", "Entonces yo tampoco lo creo."],
    ], [
      ch("¿Qué critica Frau Lenz?", ["La cobertura unilateral", "El precio", "La imagen", "El autor"], "«einseitig»"),
      ch("¿Qué sugiere Herr Hahn?", ["Comparar varias fuentes", "Ignorar la noticia", "Compartirla", "Borrarla"], "«mehrere Quellen vergleichen»"),
      tf("Frau Lenz confía en la fuente.", false, "«nicht zuverlässig»"),
    ], ["Un lector crítico B2 pregunta siempre: ¿quién lo dice y quién lo confirma?"], []),
  ], "Sos un/a periodista alemán/a. Tratás de usted. Le mostrás al usuario un titular dudoso y le pedís que evalúe la fuente y proponga cómo verificarlo.", "Guten Tag! Diese Schlagzeile klingt dramatisch. Was halten Sie davon?", "¡Buen día! Este titular suena dramático. ¿Qué piensa?"),

  unit("gehalt-b2", "Negociar el sueldo", "💶", "B2", "Plantear un aumento con argumentos y llegar a un acuerdo.", [
    lesson("b2-ge-verhandeln", "Pedir un aumento", "Negociar con firmeza y cortesía.", "🤝", [
      v("Ich möchte über mein Gehalt sprechen.", "Quisiera hablar sobre mi sueldo.", "💬", "Ich möchte über mein Gehalt sprechen. Haben Sie kurz Zeit?", "Quisiera hablar sobre mi sueldo. ¿Tiene un momento?"),
      v("Ich habe mehr Verantwortung übernommen.", "Asumí más responsabilidad.", "📈", "Ich habe mehr Verantwortung übernommen. Das Team ist größer.", "Asumí más responsabilidad. El equipo es más grande."),
      v("Ich halte eine Erhöhung für angemessen.", "Considero adecuado un aumento.", "⚖️", "Ich halte eine Erhöhung für angemessen. Die Leistung stimmt.", "Considero adecuado un aumento. El rendimiento acompaña."),
      v("Ein Gehalt in dieser Höhe ist marktüblich.", "Un sueldo de este monto es habitual en el mercado.", "📊", "Ein Gehalt in dieser Höhe ist marktüblich. Ich habe verglichen.", "Un sueldo de este monto es habitual en el mercado. Comparé."),
      v("Können wir uns auf einen Mittelwert einigen?", "¿Podemos acordar un valor intermedio?", "🤝", "Können wir uns auf einen Mittelwert einigen? Das wäre fair.", "¿Podemos acordar un valor intermedio? Sería justo."),
      v("Ich hatte mir etwas mehr vorgestellt.", "Me había imaginado algo más.", "😐", "Ich hatte mir etwas mehr vorgestellt. Aber ich bin offen.", "Me había imaginado algo más. Pero estoy abierto."),
    ], [
      cz("Ich möchte über mein ___ sprechen.", "Quisiera hablar sobre mi sueldo.", ["Gehalt", "Zimmer", "Fenster", "Wetter"], "Gehalt", "Sueldo."),
      cz("Ich habe mehr ___ übernommen.", "Asumí más responsabilidad.", ["Verantwortung", "Gabeln", "Hände", "Schuhe"], "Verantwortung", "Responsabilidad."),
      cz("Ich halte eine Erhöhung für ___.", "Considero adecuado un aumento.", ["angemessen", "essbar", "tragbar", "trinkbar"], "angemessen", "Adecuado."),
      cz("Können wir uns auf einen Mittelwert ___?", "¿Podemos acordar un valor intermedio?", ["einigen", "essen", "lesen", "kochen"], "einigen", "«sich einigen»."),
      { kind: "build", es: "Me había imaginado algo más", answer: "Ich hatte mir etwas mehr vorgestellt", extra: ["Du", "hattest", "weniger"] },
      { kind: "write", es: "Decí que asumiste más responsabilidad.", references: ["Ich habe mehr Verantwortung übernommen", "Ich habe mehr Verantwortung übernommen."] },
      { kind: "dictation", de: "Ein Gehalt in dieser Höhe ist marktüblich", es: "Un sueldo de este monto es habitual en el mercado" },
      { kind: "speak", de: "Ich halte eine Erhöhung für angemessen", es: "Considero adecuado un aumento" },
    ], "En la oficina del jefe", "Una empleada y su jefe", [
      ["f", "Frau Dietz", "Ich möchte über mein Gehalt sprechen. Ich habe mehr Verantwortung übernommen.", "Quisiera hablar sobre mi sueldo. Asumí más responsabilidad."],
      ["m", "Herr Brandt", "Das stimmt. Was haben Sie sich vorgestellt?", "Es cierto. ¿Qué se había imaginado?"],
      ["f", "Frau Dietz", "Ich halte eine Erhöhung von zehn Prozent für angemessen.", "Considero adecuado un aumento del diez por ciento."],
      ["m", "Herr Brandt", "Können wir uns auf einen Mittelwert einigen? Sieben Prozent?", "¿Podemos acordar un valor intermedio? ¿Siete por ciento?"],
    ], [
      ch("¿Qué pide Frau Dietz?", ["Un aumento", "Vacaciones", "Un ascenso", "Un cambio de puesto"], "«Erhöhung»"),
      ch("¿Qué porcentaje propone ella?", ["Diez por ciento", "Cinco por ciento", "Siete por ciento", "Veinte por ciento"], "«zehn Prozent»"),
      tf("Herr Brandt rechaza todo.", false, "«Mittelwert einigen»"),
    ], ["En una negociación B2 se combinan argumentos, un número y la apertura a un punto medio."], []),
  ], "Sos un/a jefe/a alemán/a. Tratás de usted. El usuario pide un aumento; preguntás sus argumentos, ofrecés un valor intermedio y cerrás un acuerdo.", "Guten Tag! Sie wollten mit mir sprechen?", "¡Buen día! ¿Quería hablar conmigo?"),

  unit("feedback-b2", "Dar y recibir feedback", "🗣️", "B2", "Comentar el trabajo de otros con tacto y recibir críticas.", [
    lesson("b2-fe-geben", "Comentar con tacto", "Elogiar, señalar mejoras y agradecer.", "🌱", [
      v("Ich möchte Ihnen ein Feedback geben.", "Quisiera darle un comentario.", "💬", "Ich möchte Ihnen ein Feedback geben. Haben Sie Zeit?", "Quisiera darle un comentario. ¿Tiene tiempo?"),
      v("Die Präsentation war gut strukturiert.", "La presentación estuvo bien estructurada.", "🏗️", "Die Präsentation war gut strukturiert. Der Aufbau war klar.", "La presentación estuvo bien estructurada. La estructura fue clara."),
      v("Hier sehe ich noch Verbesserungsbedarf.", "Aquí todavía veo margen de mejora.", "🔧", "Hier sehe ich noch Verbesserungsbedarf. Die Folien sind voll.", "Aquí todavía veo margen de mejora. Las diapositivas están llenas."),
      v("Ich würde noch ein Beispiel ergänzen.", "Yo agregaría un ejemplo más.", "➕", "Ich würde noch ein Beispiel ergänzen. Das macht es klarer.", "Yo agregaría un ejemplo más. Eso lo hace más claro."),
      v("Das kam bei mir nicht ganz an.", "Eso no me llegó del todo.", "📡", "Das kam bei mir nicht ganz an. Können Sie es anders sagen?", "Eso no me llegó del todo. ¿Puede decirlo de otro modo?"),
      v("Danke für Ihre offene Rückmeldung.", "Gracias por su comentario sincero.", "🙏", "Danke für Ihre offene Rückmeldung. Das hilft mir.", "Gracias por su comentario sincero. Eso me ayuda."),
    ], [
      cz("Ich möchte Ihnen ein ___ geben.", "Quisiera darle un comentario.", ["Feedback", "Zimmer", "Fenster", "Wetter"], "Feedback", "Opinión sobre el trabajo."),
      cz("Die Präsentation war gut ___.", "La presentación estuvo bien estructurada.", ["strukturiert", "gegessen", "gelesen", "gesehen"], "strukturiert", "Ordenada."),
      cz("Hier sehe ich noch ___.", "Aquí todavía veo margen de mejora.", ["Verbesserungsbedarf", "Gabel", "Jacke", "Tasche"], "Verbesserungsbedarf", "Margen de mejora."),
      cz("Das kam bei mir nicht ganz ___.", "Eso no me llegó del todo.", ["an", "aus", "zu", "ab"], "an", "«ankommen»."),
      { kind: "build", es: "Yo agregaría un ejemplo más", answer: "Ich würde noch ein Beispiel ergänzen", extra: ["Wir", "würden", "Beispiele"] },
      { kind: "write", es: "Agradecé un comentario sincero.", references: ["Danke für Ihre offene Rückmeldung", "Vielen Dank für Ihre offene Rückmeldung"] },
      { kind: "dictation", de: "Hier sehe ich noch Verbesserungsbedarf", es: "Aquí todavía veo margen de mejora" },
      { kind: "speak", de: "Die Präsentation war gut strukturiert", es: "La presentación estuvo bien estructurada" },
    ], "Después de una presentación", "Una jefa y un empleado", [
      ["f", "Frau Keller", "Ich möchte Ihnen ein Feedback geben. Die Präsentation war gut strukturiert.", "Quisiera darle un comentario. La presentación estuvo bien estructurada."],
      ["m", "Herr Said", "Danke. Gibt es etwas zu verbessern?", "Gracias. ¿Hay algo para mejorar?"],
      ["f", "Frau Keller", "Hier sehe ich noch Verbesserungsbedarf. Ich würde ein Beispiel ergänzen.", "Aquí todavía veo margen de mejora. Yo agregaría un ejemplo."],
      ["m", "Herr Said", "Danke für Ihre offene Rückmeldung. Das hilft mir.", "Gracias por su comentario sincero. Eso me ayuda."],
    ], [
      ch("¿Qué elogia Frau Keller?", ["La estructura", "El tema", "El tiempo", "La voz"], "«gut strukturiert»"),
      ch("¿Qué sugiere agregar?", ["Un ejemplo", "Una imagen", "Un gráfico", "Un chiste"], "«ein Beispiel»"),
      tf("Herr Said se ofende.", false, "«Danke … Das hilft mir»"),
    ], ["Un buen feedback B2: primero un elogio, luego una mejora concreta y una sugerencia."], []),
  ], "Sos un/a jefe/a alemán/a que da feedback sobre una presentación. Tratás de usted. Elogiás algo, señalás una mejora y preguntás cómo se sintió el usuario.", "Guten Tag! Ich habe Ihre Präsentation gesehen. Darf ich Ihnen ein Feedback geben?", "¡Buen día! Vi su presentación. ¿Puedo darle un comentario?"),
];

const R: Record<string, Lesson> = {
  "medien-kritik-b2": reading("Eine zweifelhafte Meldung", "Leer sobre cómo evaluar una noticia.", [], [], "Wer sagt das?",
    ["Frau Lenz liest eine dramatische Schlagzeile. Die Berichterstattung ist einseitig, findet sie. Die Quelle ist nicht zuverlässig, denn niemand kennt den Autor. Hinter der Schlagzeile steckt wenig, und die Zahlen sind kleiner als im Titel.", "Herr Hahn sagt: Man sollte mehrere Quellen vergleichen. Zusammen suchen sie nach anderen Berichten. Am Ende finden sie keine Bestätigung. Die Meldung wurde nicht bestätigt, und beide beschließen, sie nicht zu teilen."],
    ["La señora Lenz lee un titular dramático. La cobertura es unilateral, opina. La fuente no es confiable, porque nadie conoce al autor. Detrás del titular hay poco, y las cifras son menores que en el título.", "El señor Hahn dice: habría que comparar varias fuentes. Juntos buscan otros informes. Al final no encuentran confirmación. La noticia no fue confirmada y ambos deciden no compartirla."],
    [{ type: "choice", q: "¿Por qué desconfía de la fuente?", options: ["Nadie conoce al autor", "Es muy vieja", "Es muy larga", "Es en otro idioma"], answer: "Nadie conoce al autor", why: "«niemand kennt den Autor»" },
     { type: "choice", q: "¿Qué propone Herr Hahn?", options: ["Comparar varias fuentes", "Compartirla", "Borrarla", "Ignorarla"], answer: "Comparar varias fuentes", why: "«mehrere Quellen vergleichen»" },
     { type: "choice", q: "¿Qué encuentran al final?", options: ["Ninguna confirmación", "Una confirmación", "Dos confirmaciones", "Un desmentido"], answer: "Ninguna confirmación", why: "«keine Bestätigung»" },
     { type: "tf", q: "Las cifras del texto son mayores que las del título.", answer: false, why: "«kleiner als im Titel»" },
     { type: "tf", q: "Deciden compartir la noticia.", answer: false, why: "«nicht zu teilen»" },
     { type: "tf", q: "Frau Lenz ve la cobertura como equilibrada.", answer: false, why: "«einseitig»" }]),
  "gehalt-b2": reading("Ein Gespräch über das Gehalt", "Leer una negociación de sueldo.", [], [], "Mehr Verantwortung, mehr Gehalt",
    ["Frau Dietz bittet ihren Chef um ein Gespräch. Sie sagt: Ich möchte über mein Gehalt sprechen. Sie hat mehr Verantwortung übernommen, das Team ist größer geworden. Sie hält eine Erhöhung von zehn Prozent für angemessen.", "Herr Brandt sagt: Ich hatte mir etwas weniger vorgestellt. Er fragt: Können wir uns auf einen Mittelwert einigen? Nach einer kurzen Pause stimmen beide zu: sieben Prozent. Frau Dietz bedankt sich für das faire Gespräch."],
    ["La señora Dietz le pide una reunión a su jefe. Dice: quisiera hablar sobre mi sueldo. Asumió más responsabilidad, el equipo creció. Considera adecuado un aumento del diez por ciento.", "El señor Brandt dice: me había imaginado algo menos. Pregunta: ¿podemos acordar un valor intermedio? Tras una breve pausa ambos aceptan: siete por ciento. La señora Dietz agradece la conversación justa."],
    [{ type: "choice", q: "¿Qué pide Frau Dietz?", options: ["Un aumento del diez por ciento", "Vacaciones", "Un ascenso", "Un cambio de puesto"], answer: "Un aumento del diez por ciento", why: "«zehn Prozent»" },
     { type: "choice", q: "¿Qué propone Herr Brandt?", options: ["Un valor intermedio", "Rechazar", "Esperar", "Cambiar de puesto"], answer: "Un valor intermedio", why: "«Mittelwert»" },
     { type: "choice", q: "¿En qué quedan?", options: ["Siete por ciento", "Diez por ciento", "Cinco por ciento", "Nada"], answer: "Siete por ciento", why: "«sieben Prozent»" },
     { type: "tf", q: "El equipo de Frau Dietz es más pequeño.", answer: false, why: "«größer geworden»" },
     { type: "tf", q: "Ambos acuerdan.", answer: true, why: "«stimmen beide zu»" },
     { type: "tf", q: "Frau Dietz agradece.", answer: true, why: "«bedankt sich»" }]),
  "feedback-b2": reading("Feedback nach der Präsentation", "Leer una charla de feedback.", [], [], "Lob und Verbesserung",
    ["Frau Keller möchte Herrn Said ein Feedback geben. Sie sagt: Die Präsentation war gut strukturiert. Der Aufbau war klar, und die Beispiele waren interessant. Hier sehe ich noch Verbesserungsbedarf, denn die Folien sind zu voll.", "Sie fügt hinzu: Ich würde noch ein Beispiel ergänzen. Herr Said sagt: Danke für Ihre offene Rückmeldung. Das hilft mir. Er nimmt sich vor, die Folien zu kürzen."],
    ["La señora Keller quiere darle un comentario al señor Said. Dice: la presentación estuvo bien estructurada. La estructura fue clara y los ejemplos interesantes. Aquí todavía veo margen de mejora, porque las diapositivas están demasiado llenas.", "Agrega: yo agregaría un ejemplo más. El señor Said dice: gracias por su comentario sincero. Eso me ayuda. Se propone acortar las diapositivas."],
    [{ type: "choice", q: "¿Qué elogia Frau Keller?", options: ["La estructura", "El tiempo", "La voz", "El tema"], answer: "La estructura", why: "«gut strukturiert»" },
     { type: "choice", q: "¿Qué critica?", options: ["Las diapositivas demasiado llenas", "El ritmo", "El tema", "La voz"], answer: "Las diapositivas demasiado llenas", why: "«Folien zu voll»" },
     { type: "choice", q: "¿Qué hará Herr Said?", options: ["Acortar las diapositivas", "Cambiar el tema", "Repetir la charla", "Nada"], answer: "Acortar las diapositivas", why: "«Folien zu kürzen»" },
     { type: "tf", q: "Los ejemplos fueron aburridos.", answer: false, why: "«interessant»" },
     { type: "tf", q: "Herr Said se ofende.", answer: false, why: "«Das hilft mir»" },
     { type: "tf", q: "Frau Keller sugiere agregar un ejemplo.", answer: true, why: "«noch ein Beispiel ergänzen»" }]),
};

const P: Record<string, Lesson> = {
  "medien-kritik-b2": practice("medios", "Repasar frases de lectura crítica con noticias nuevas.", [
    pcz("Die Quelle ist nicht ___.", "La fuente no es confiable.", ["zuverlässig", "essbar", "tragbar", "trinkbar"], "zuverlässig", "Confiable."),
    pcz("Die Meldung wurde ___.", "La noticia fue confirmada.", ["bestätigt", "gegessen", "gelesen", "gesehen"], "bestätigt", "Confirmar."),
    pcz("Hinter der ___ steckt wenig.", "Detrás del titular hay poco.", ["Schlagzeile", "Gabel", "Jacke", "Tasche"], "Schlagzeile", "Titular."),
    qz("¿Qué significa «einseitig»?", ["unilateral", "doble", "largo", "caro"], "unilateral", "Solo un lado."),
    { kind: "build", es: "Habría que comparar varias fuentes", answer: "Man sollte mehrere Quellen vergleichen", extra: ["Wir", "sollen", "Zeitungen"] },
    { kind: "write", es: "Decí que la cobertura es unilateral.", references: ["Die Berichterstattung ist einseitig", "Die Berichterstattung ist sehr einseitig"] },
    { kind: "dictation", de: "Das halte ich für übertrieben dargestellt", es: "Considero que está presentado de forma exagerada" },
    { kind: "speak", de: "Die Quelle ist nicht zuverlässig", es: "La fuente no es confiable" },
  ], "En la redacción", "Dos periodistas revisan una nota", [
    ["f", "Frau Aydin", "Die Meldung wurde nicht bestätigt. Die Quelle ist nicht zuverlässig.", "La noticia no fue confirmada. La fuente no es confiable."],
    ["m", "Herr Neumann", "Man sollte mehrere Quellen vergleichen.", "Habría que comparar varias fuentes."],
    ["f", "Frau Aydin", "Hinter der Schlagzeile steckt wenig. Das halte ich für übertrieben dargestellt.", "Detrás del titular hay poco. Considero que está presentado de forma exagerada."],
    ["m", "Herr Neumann", "Dann warten wir mit der Veröffentlichung.", "Entonces esperamos con la publicación."],
  ], [
    ch("¿Qué pasó con la noticia?", ["No fue confirmada", "Fue confirmada", "Fue borrada", "Fue traducida"], "«nicht bestätigt»"),
    ch("¿Qué propone Herr Neumann?", ["Comparar varias fuentes", "Publicar ya", "Borrar", "Cambiar el titular"], "«mehrere Quellen»"),
    tf("Deciden publicar enseguida.", false, "«warten»"),
  ]),
  "gehalt-b2": practice("sueldo", "Repasar frases de negociación con situaciones nuevas.", [
    pcz("Ich möchte über mein ___ sprechen.", "Quisiera hablar sobre mi sueldo.", ["Gehalt", "Zimmer", "Fenster", "Wetter"], "Gehalt", "Sueldo."),
    pcz("Ich halte eine Erhöhung für ___.", "Considero adecuado un aumento.", ["angemessen", "essbar", "tragbar", "trinkbar"], "angemessen", "Adecuado."),
    pcz("Können wir uns auf einen Mittelwert ___?", "¿Podemos acordar un valor intermedio?", ["einigen", "essen", "lesen", "kochen"], "einigen", "«sich einigen»."),
    qz("¿Qué significa «marktüblich»?", ["habitual en el mercado", "muy caro", "muy raro", "ilegal"], "habitual en el mercado", "Normal en el rubro."),
    { kind: "build", es: "Asumí más responsabilidad", answer: "Ich habe mehr Verantwortung übernommen", extra: ["Du", "hast", "weniger"] },
    { kind: "write", es: "Decí que te habías imaginado algo más.", references: ["Ich hatte mir etwas mehr vorgestellt", "Ich hatte mir etwas mehr vorgestellt."] },
    { kind: "dictation", de: "Ein Gehalt in dieser Höhe ist marktüblich", es: "Un sueldo de este monto es habitual en el mercado" },
    { kind: "speak", de: "Ich halte eine Erhöhung für angemessen", es: "Considero adecuado un aumento" },
  ], "En la oficina", "Un empleado y su jefa", [
    ["m", "Herr Roth", "Ich möchte über mein Gehalt sprechen. Ich habe mehr Verantwortung übernommen.", "Quisiera hablar sobre mi sueldo. Asumí más responsabilidad."],
    ["f", "Frau Beck", "Was halten Sie für angemessen?", "¿Qué considera adecuado?"],
    ["m", "Herr Roth", "Ein Gehalt in dieser Höhe ist marktüblich. Ich habe verglichen.", "Un sueldo de este monto es habitual en el mercado. Comparé."],
    ["f", "Frau Beck", "Können wir uns auf einen Mittelwert einigen?", "¿Podemos acordar un valor intermedio?"],
  ], [
    ch("¿Qué asumió Herr Roth?", ["Más responsabilidad", "Más horas", "Más clientes", "Más viajes"], "«mehr Verantwortung»"),
    ch("¿Qué hizo antes de pedir?", ["Comparó", "Renunció", "Viajó", "Esperó"], "«Ich habe verglichen»"),
    tf("Frau Beck propone un valor intermedio.", true, "«Mittelwert»"),
  ]),
  "feedback-b2": practice("comentarios", "Repasar frases de feedback con situaciones nuevas.", [
    pcz("Ich möchte Ihnen ein ___ geben.", "Quisiera darle un comentario.", ["Feedback", "Zimmer", "Fenster", "Wetter"], "Feedback", "Opinión."),
    pcz("Hier sehe ich noch ___.", "Aquí todavía veo margen de mejora.", ["Verbesserungsbedarf", "Gabel", "Jacke", "Tasche"], "Verbesserungsbedarf", "Mejora."),
    pcz("Das kam bei mir nicht ganz ___.", "Eso no me llegó del todo.", ["an", "aus", "zu", "ab"], "an", "«ankommen»."),
    qz("¿Qué significa «ergänzen»?", ["agregar", "borrar", "leer", "cerrar"], "agregar", "Añadir."),
    { kind: "build", es: "La presentación estuvo bien estructurada", answer: "Die Präsentation war gut strukturiert", extra: ["Der", "waren", "schlecht"] },
    { kind: "write", es: "Agradecé un comentario sincero.", references: ["Danke für Ihre offene Rückmeldung", "Vielen Dank für Ihre offene Rückmeldung"] },
    { kind: "dictation", de: "Ich würde noch ein Beispiel ergänzen", es: "Yo agregaría un ejemplo más" },
    { kind: "speak", de: "Ich möchte Ihnen ein Feedback geben", es: "Quisiera darle un comentario" },
  ], "Una reunión", "Una jefa y un empleado", [
    ["f", "Frau Keller", "Ich möchte Ihnen ein Feedback geben. Der Aufbau war gut.", "Quisiera darle un comentario. La estructura fue buena."],
    ["m", "Herr Said", "Danke. Was kann ich besser machen?", "Gracias. ¿Qué puedo mejorar?"],
    ["f", "Frau Keller", "Hier sehe ich noch Verbesserungsbedarf. Das kam bei mir nicht ganz an.", "Aquí todavía veo margen de mejora. Eso no me llegó del todo."],
    ["m", "Herr Said", "Danke für Ihre offene Rückmeldung.", "Gracias por su comentario sincero."],
  ], [
    ch("¿Qué elogia Frau Keller?", ["La estructura", "El tema", "La voz", "El tiempo"], "«Aufbau war gut»"),
    ch("¿Qué pregunta Herr Said?", ["Qué puede mejorar", "Cuándo termina", "Quién viene", "Dónde es"], "«besser machen»"),
    tf("Herr Said se ofende.", false, "«Danke»"),
  ]),
};

const L: Record<string, Lesson> = {
  "medien-kritik-b2": listening("un debate de medios largo", "Seguir un debate largo sobre una noticia.", "En la redacción", "Dos periodistas debaten", [
    ["f", "Frau Lenz", "Haben Sie diese Schlagzeile gesehen? Sie klingt dramatisch.", "¿Vio este titular? Suena dramático."],
    ["m", "Herr Hahn", "Ja. Ich halte das für übertrieben dargestellt.", "Sí. Considero que está presentado de forma exagerada."],
    ["f", "Frau Lenz", "Die Berichterstattung ist einseitig. Nur eine Seite kommt zu Wort.", "La cobertura es unilateral. Solo se escucha a un lado."],
    ["m", "Herr Hahn", "Wer ist die Quelle?", "¿Quién es la fuente?"],
    ["f", "Frau Lenz", "Ein unbekannter Autor. Die Quelle ist nicht zuverlässig.", "Un autor desconocido. La fuente no es confiable."],
    ["m", "Herr Hahn", "Man sollte mehrere Quellen vergleichen.", "Habría que comparar varias fuentes."],
    ["f", "Frau Lenz", "Ich habe schon drei Zeitungen geprüft. Keine bestätigt es.", "Ya revisé tres diarios. Ninguno lo confirma."],
    ["m", "Herr Hahn", "Dann wurde die Meldung nicht bestätigt.", "Entonces la noticia no fue confirmada."],
    ["f", "Frau Lenz", "Genau. Hinter der Schlagzeile steckt wenig.", "Exacto. Detrás del titular hay poco."],
    ["m", "Herr Hahn", "Was machen wir?", "¿Qué hacemos?"],
    ["f", "Frau Lenz", "Wir warten mit der Veröffentlichung.", "Esperamos con la publicación."],
    ["m", "Herr Hahn", "Einverstanden. Das ist sauberer Journalismus.", "De acuerdo. Eso es periodismo limpio."],
  ], [
    ch("¿Qué critica Frau Lenz?", ["La cobertura unilateral", "La longitud", "El precio", "El autor"], "«einseitig»"),
    ch("¿Cómo es la fuente?", ["No confiable", "Muy confiable", "Muy conocida", "Muy vieja"], "«nicht zuverlässig»"),
    ch("¿Cuántos diarios revisó?", ["Tres", "Uno", "Cinco", "Ninguno"], "«drei Zeitungen»"),
    ch("¿Qué deciden?", ["Esperar con la publicación", "Publicar enseguida", "Borrar", "Traducir"], "«warten mit der Veröffentlichung»"),
    tf("Ningún diario lo confirma.", true, "«Keine bestätigt es»"),
    tf("Herr Hahn se opone a esperar.", false, "«Einverstanden»"),
  ]),
  "gehalt-b2": listening("una negociación larga", "Seguir una negociación de sueldo larga.", "Una reunión", "Una empleada y su jefe", [
    ["m", "Herr Brandt", "Frau Dietz, Sie wollten mit mir sprechen?", "Señora Dietz, ¿quería hablar conmigo?"],
    ["f", "Frau Dietz", "Ja. Ich möchte über mein Gehalt sprechen.", "Sí. Quisiera hablar sobre mi sueldo."],
    ["m", "Herr Brandt", "Gern. Worum geht es genau?", "Con gusto. ¿De qué se trata exactamente?"],
    ["f", "Frau Dietz", "Ich habe mehr Verantwortung übernommen. Das Team ist größer.", "Asumí más responsabilidad. El equipo es más grande."],
    ["m", "Herr Brandt", "Das stimmt. Was haben Sie sich vorgestellt?", "Es cierto. ¿Qué se había imaginado?"],
    ["f", "Frau Dietz", "Ich halte eine Erhöhung von zehn Prozent für angemessen.", "Considero adecuado un aumento del diez por ciento."],
    ["m", "Herr Brandt", "Das ist viel. Wie begründen Sie das?", "Es mucho. ¿Cómo lo fundamenta?"],
    ["f", "Frau Dietz", "Ein Gehalt in dieser Höhe ist marktüblich. Ich habe verglichen.", "Un sueldo de este monto es habitual en el mercado. Comparé."],
    ["m", "Herr Brandt", "Ich hatte mir etwas weniger vorgestellt.", "Yo me había imaginado algo menos."],
    ["f", "Frau Dietz", "Können wir uns auf einen Mittelwert einigen?", "¿Podemos acordar un valor intermedio?"],
    ["m", "Herr Brandt", "Sieben Prozent, ab dem nächsten Monat.", "Siete por ciento, desde el mes próximo."],
    ["f", "Frau Dietz", "Einverstanden. Danke für das faire Gespräch.", "De acuerdo. Gracias por la conversación justa."],
  ], [
    ch("¿Qué pide Frau Dietz?", ["Un aumento", "Vacaciones", "Un ascenso", "Un cambio"], "«Erhöhung»"),
    ch("¿Cuánto pide?", ["Diez por ciento", "Cinco por ciento", "Siete por ciento", "Veinte por ciento"], "«zehn Prozent»"),
    ch("¿En qué quedan?", ["Siete por ciento", "Diez por ciento", "Cinco por ciento", "Nada"], "«sieben Prozent»"),
    ch("¿Desde cuándo?", ["Desde el mes próximo", "Desde hoy", "Desde el año próximo", "Desde mañana"], "«ab dem nächsten Monat»"),
    tf("Frau Dietz comparó antes de pedir.", true, "«Ich habe verglichen»"),
    tf("Herr Brandt rechaza el pedido.", false, "«Sieben Prozent»"),
  ]),
  "feedback-b2": listening("una charla de feedback larga", "Seguir una charla de feedback larga.", "Después de la presentación", "Una jefa y un empleado", [
    ["f", "Frau Keller", "Herr Said, haben Sie kurz Zeit? Ich möchte Ihnen ein Feedback geben.", "Señor Said, ¿tiene un momento? Quisiera darle un comentario."],
    ["m", "Herr Said", "Natürlich. Ich bin gespannt.", "Por supuesto. Tengo curiosidad."],
    ["f", "Frau Keller", "Die Präsentation war gut strukturiert. Der Aufbau war klar.", "La presentación estuvo bien estructurada. La estructura fue clara."],
    ["m", "Herr Said", "Danke. Das freut mich.", "Gracias. Me alegra."],
    ["f", "Frau Keller", "Hier sehe ich noch Verbesserungsbedarf: Die Folien sind zu voll.", "Aquí todavía veo margen de mejora: las diapositivas están demasiado llenas."],
    ["m", "Herr Said", "Das stimmt. Ich wollte nichts vergessen.", "Es cierto. No quería olvidar nada."],
    ["f", "Frau Keller", "Ich würde noch ein Beispiel ergänzen und den Text kürzen.", "Yo agregaría un ejemplo más y acortaría el texto."],
    ["m", "Herr Said", "Gute Idee. Als ich es geübt habe, hat mir auch etwas gefehlt.", "Buena idea. Cuando lo practiqué, a mí también me faltaba algo."],
    ["f", "Frau Keller", "Dann üben Sie es noch einmal mit einem Kollegen.", "Entonces practíquelo otra vez con un colega."],
    ["m", "Herr Said", "Mache ich. Danke für Ihre offene Rückmeldung.", "Lo haré. Gracias por su comentario sincero."],
    ["f", "Frau Keller", "Gern. Ich glaube, Sie schaffen das gut.", "Con gusto. Creo que lo logrará muy bien."],
    ["m", "Herr Said", "Ich melde mich nach der Überarbeitung.", "Me comunico después de la revisión."],
  ], [
    ch("¿Qué elogia Frau Keller?", ["La estructura", "El tema", "La voz", "El tiempo"], "«gut strukturiert»"),
    ch("¿Qué critica?", ["Las diapositivas demasiado llenas", "El ritmo", "El tema", "La voz"], "«Folien sind zu voll»"),
    ch("¿Qué sugiere?", ["Agregar un ejemplo y acortar el texto", "Cambiar el tema", "Usar más imágenes", "Hablar más rápido"], "«Beispiel ergänzen … Text kürzen»"),
    ch("¿Qué hará Herr Said?", ["Practicar con un colega", "Renunciar", "Cambiar de puesto", "Nada"], "«mit einem Kollegen»"),
    tf("Herr Said se ofende.", false, "«Danke für Ihre offene Rückmeldung»"),
    tf("Frau Keller confía en él.", true, "«Sie schaffen das gut»"),
  ]),
};

const T: Record<string, Lesson> = {
  "medien-kritik-b2": thema("palabras de medios", "🗞️", "Sumar palabras de medios.", ["Estas palabras aparecen al analizar noticias."], ["Medios."], [
    w("die Quellenlage", "la situación de las fuentes", "📚", "Die Quellenlage ist dünn.", "La situación de las fuentes es escasa."),
    w("die Gegendarstellung", "el derecho a réplica", "🔁", "Die Gegendarstellung erscheint morgen.", "El derecho a réplica aparece mañana."),
    w("die Faktenprüfung", "la verificación de hechos", "🔍", "Die Faktenprüfung dauert lange.", "La verificación de hechos lleva tiempo."),
  ], [
    cz("Die ___ ist dünn.", "La situación de las fuentes es escasa.", ["Quellenlage", "Gegendarstellung", "Faktenprüfung", "Gabel"], "Quellenlage", "Pocas fuentes."),
    cz("Die ___ erscheint morgen.", "El derecho a réplica aparece mañana.", ["Gegendarstellung", "Quellenlage", "Faktenprüfung", "Brille"], "Gegendarstellung", "Respuesta publicada."),
    { kind: "build", es: "La verificación de hechos lleva tiempo", answer: "Die Faktenprüfung dauert lange", extra: ["Der", "dauern", "kurz"] },
    { kind: "write", es: "Decí que la situación de las fuentes es escasa.", references: ["Die Quellenlage ist dünn", "Die Quellenlage ist dünn."] },
    { kind: "dictation", de: "Die Gegendarstellung erscheint morgen", es: "El derecho a réplica aparece mañana" },
  ], "En la redacción", "Dos periodistas hablan", [
    ["f", "Frau Aydin", "Die Quellenlage ist dünn.", "La situación de las fuentes es escasa."],
    ["m", "Herr Neumann", "Die Faktenprüfung dauert lange, und die Gegendarstellung erscheint morgen.", "La verificación de hechos lleva tiempo y el derecho a réplica aparece mañana."],
    ["f", "Frau Aydin", "Dann warten wir.", "Entonces esperamos."],
  ], [
    ch("¿Cómo es la situación de las fuentes?", ["Escasa", "Amplia", "Perfecta", "Dudosa"], "«dünn»"),
    ch("¿Cuándo aparece el derecho a réplica?", ["Mañana", "Hoy", "Ayer", "El lunes"], "«morgen»"),
    tf("La verificación es rápida.", false, "«dauert lange»"),
  ]),
  "gehalt-b2": thema("palabras de sueldo", "💼", "Sumar palabras de sueldo.", ["Estas palabras aparecen al negociar condiciones."], ["Sueldo."], [
    w("die Gehaltsverhandlung", "la negociación de sueldo", "🤝", "Die Gehaltsverhandlung war fair.", "La negociación de sueldo fue justa."),
    w("die Zusatzleistung", "el beneficio adicional", "🎁", "Die Zusatzleistung ist ein Jobticket.", "El beneficio adicional es un pase de transporte."),
    w("das Jahresgespräch", "la entrevista anual", "📅", "Das Jahresgespräch findet im Dezember statt.", "La entrevista anual es en diciembre."),
  ], [
    cz("Die ___ war fair.", "La negociación de sueldo fue justa.", ["Gehaltsverhandlung", "Zusatzleistung", "Jahresgespräch", "Gabel"], "Gehaltsverhandlung", "Negociar."),
    cz("Das ___ findet im Dezember statt.", "La entrevista anual es en diciembre.", ["Jahresgespräch", "Gehaltsverhandlung", "Zusatzleistung", "Brille"], "Jahresgespräch", "Charla anual."),
    { kind: "build", es: "El beneficio adicional es un pase de transporte", answer: "Die Zusatzleistung ist ein Jobticket", extra: ["Das", "sind", "Gehalt"] },
    { kind: "write", es: "Decí que la negociación de sueldo fue justa.", references: ["Die Gehaltsverhandlung war fair", "Die Gehaltsverhandlung war fair."] },
    { kind: "dictation", de: "Das Jahresgespräch findet im Dezember statt", es: "La entrevista anual es en diciembre" },
  ], "En la empresa", "Dos colegas hablan", [
    ["f", "Frau Dietz", "Die Gehaltsverhandlung war fair.", "La negociación de sueldo fue justa."],
    ["m", "Herr Roth", "Die Zusatzleistung ist ein Jobticket. Das Jahresgespräch findet im Dezember statt.", "El beneficio adicional es un pase de transporte. La entrevista anual es en diciembre."],
    ["f", "Frau Dietz", "Das ist gut zu wissen.", "Es bueno saberlo."],
  ], [
    ch("¿Cómo fue la negociación?", ["Justa", "Dura", "Corta", "Larga"], "«fair»"),
    ch("¿Cuál es el beneficio adicional?", ["Un pase de transporte", "Más vacaciones", "Un bono", "Un auto"], "«Jobticket»"),
    tf("La entrevista anual es en enero.", false, "«im Dezember»"),
  ]),
  "feedback-b2": thema("palabras de feedback", "🧭", "Sumar palabras de feedback.", ["Estas palabras aparecen al dar comentarios."], ["Feedback."], [
    w("die Verbesserungsidee", "la idea de mejora", "💡", "Die Verbesserungsidee kam vom Team.", "La idea de mejora vino del equipo."),
    w("die Schwäche", "la debilidad", "🪫", "Jede Schwäche kann man verbessern.", "Cada debilidad se puede mejorar."),
    w("der Teilerfolg", "el logro parcial", "🏅", "Der Teilerfolg motiviert alle.", "El logro parcial motiva a todos."),
  ], [
    cz("Die ___ kam vom Team.", "La idea de mejora vino del equipo.", ["Verbesserungsidee", "Schwäche", "Teilerfolg", "Gabel"], "Verbesserungsidee", "Propuesta."),
    cz("Jede ___ kann man verbessern.", "Cada debilidad se puede mejorar.", ["Schwäche", "Verbesserungsidee", "Teilerfolg", "Brille"], "Schwäche", "Punto débil."),
    { kind: "build", es: "El logro parcial motiva a todos", answer: "Der Teilerfolg motiviert alle", extra: ["Die", "motivieren", "keinen"] },
    { kind: "write", es: "Decí que la idea de mejora vino del equipo.", references: ["Die Verbesserungsidee kam vom Team", "Die Verbesserungsidee kam vom Team."] },
    { kind: "dictation", de: "Jede Schwäche kann man verbessern", es: "Cada debilidad se puede mejorar" },
  ], "En una reunión", "Dos colegas comentan", [
    ["f", "Frau Keller", "Die Verbesserungsidee kam vom Team.", "La idea de mejora vino del equipo."],
    ["m", "Herr Said", "Jede Schwäche kann man verbessern, und der Teilerfolg motiviert alle.", "Cada debilidad se puede mejorar y el logro parcial motiva a todos."],
    ["f", "Frau Keller", "Genau, so machen wir weiter.", "Exacto, así seguimos."],
  ], [
    ch("¿De dónde vino la idea de mejora?", ["Del equipo", "Del jefe", "De un cliente", "De fuera"], "«vom Team»"),
    ch("¿Qué motiva a todos?", ["El logro parcial", "El sueldo", "El jefe", "La meta"], "«Teilerfolg»"),
    tf("Las debilidades no se pueden mejorar.", false, "«kann man verbessern»"),
  ]),
};

const F = {
  "medien-kritik-b2": { prompt: "Escribí tu opinión sobre una noticia dudosa: qué te llama la atención de la fuente, cómo la verificarías y qué concluís.", focus: ["Die Berichterstattung ist einseitig / Die Quelle ist nicht zuverlässig", "Man sollte mehrere Quellen vergleichen", "Die Meldung wurde (nicht) bestätigt / Hinter der Schlagzeile steckt wenig"], minSentences: 7 },
  "gehalt-b2": { prompt: "Escribí una charla en la que pedís un aumento: tus argumentos, tu pedido y una salida intermedia.", focus: ["Ich möchte über mein Gehalt sprechen / Ich habe mehr Verantwortung übernommen", "Ich halte eine Erhöhung für angemessen / Ein Gehalt in dieser Höhe ist marktüblich", "Können wir uns auf einen Mittelwert einigen?"], minSentences: 7 },
  "feedback-b2": { prompt: "Escribí un feedback sobre la presentación de un colega: un elogio, una mejora, una sugerencia y un cierre amable.", focus: ["Ich möchte Ihnen ein Feedback geben / Die Präsentation war gut strukturiert", "Hier sehe ich noch Verbesserungsbedarf", "Ich würde noch … ergänzen / Danke für Ihre offene Rückmeldung"], minSentences: 7 },
};

export const PACK_LEBEN_20: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
