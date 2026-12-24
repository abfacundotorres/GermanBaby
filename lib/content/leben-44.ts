// B2: semana de cuatro días, vida en el campo, generaciones, deporte profesional.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("viertagewoche-b2", "La semana de cuatro días", "📆", "B2", "Discutir si se puede trabajar menos y rendir igual.", [
    lesson("b2-vt-modell", "¿Un día menos?", "Presentar un modelo laboral, sus condiciones y sus límites.", "⏳", [
      v("Immer mehr Firmen testen die Vier-Tage-Woche.", "Cada vez más empresas prueban la semana de cuatro días.", "🧪", "Immer mehr Firmen testen die Vier-Tage-Woche. Die Ergebnisse sind unterschiedlich.", "Cada vez más empresas prueban la semana de cuatro días. Los resultados son diversos."),
      v("Weniger Arbeitszeit bedeutet nicht automatisch weniger Leistung.", "Menos horas de trabajo no significan automáticamente menos rendimiento.", "⚙️", "Weniger Arbeitszeit bedeutet nicht automatisch weniger Leistung. Viele arbeiten konzentrierter.", "Menos horas de trabajo no significan automáticamente menos rendimiento. Muchos trabajan más concentrados."),
      v("Bei vollem Lohnausgleich steigen die Kosten zunächst.", "Si se mantiene el sueldo completo, los costos al principio suben.", "💶", "Bei vollem Lohnausgleich steigen die Kosten zunächst. Kleine Betriebe haben davor Angst.", "Si se mantiene el sueldo completo, los costos al principio suben. Las empresas chicas le temen a eso."),
      v("Nicht jede Branche kann darauf umstellen.", "No todos los sectores pueden pasarse a ese sistema.", "🏥", "Nicht jede Branche kann darauf umstellen. In der Pflege fehlt schon jetzt Personal.", "No todos los sectores pueden pasarse a ese sistema. En el cuidado de personas ya falta personal."),
      v("Die Beschäftigten wirken deutlich ausgeglichener.", "Se nota a los empleados mucho más equilibrados.", "😌", "Die Beschäftigten wirken deutlich ausgeglichener. Sie sind auch seltener krank.", "Se nota a los empleados mucho más equilibrados. También se enferman menos."),
      v("Entscheidend ist, wie die Arbeit verteilt wird.", "Lo decisivo es cómo se reparte el trabajo.", "🧩", "Entscheidend ist, wie die Arbeit verteilt wird. Sonst wächst nur der Druck.", "Lo decisivo es cómo se reparte el trabajo. Si no, solo crece la presión."),
    ], [
      cz("Bei ___ Lohnausgleich steigen die Kosten zunächst.", "Si se mantiene el sueldo completo, los costos al principio suben.", ["vollem", "voller", "volles", "vollen"], "vollem", "Dativo masculino sin artículo: -em."),
      cz("Nicht jede Branche kann ___ umstellen.", "No todos los sectores pueden pasarse a ese sistema.", ["darauf", "darüber", "davon", "damit"], "darauf", "«umstellen auf» → «darauf»."),
      cz("Die Beschäftigten ___ deutlich ausgeglichener.", "Se nota a los empleados mucho más equilibrados.", ["wirken", "werben", "bewirken", "werden"], "wirken", "«wirken» + adjetivo = dar la impresión de."),
      cz("Entscheidend ist, wie die Arbeit verteilt ___.", "Lo decisivo es cómo se reparte el trabajo.", ["wird", "werden", "ist worden", "hat"], "wird", "Pasiva en subordinada: el verbo al final."),
      { kind: "build", es: "Cada vez más empresas prueban la semana de cuatro días", answer: "Immer mehr Firmen testen die Vier-Tage-Woche", extra: ["viele", "testet", "der"] },
      { kind: "write", es: "Decí que no todos los sectores pueden pasarse a ese sistema.", references: ["Nicht jede Branche kann darauf umstellen", "Nicht alle Branchen können darauf umstellen"] },
      { kind: "dictation", de: "Entscheidend ist, wie die Arbeit verteilt wird", es: "Lo decisivo es cómo se reparte el trabajo" },
      { kind: "speak", de: "Weniger Arbeitszeit bedeutet nicht automatisch weniger Leistung", es: "Menos horas de trabajo no significan automáticamente menos rendimiento" },
    ], "Reunión de directorio", "Una jefa y un gerente", [
      ["f", "Frau Lenz", "Immer mehr Firmen testen die Vier-Tage-Woche. Sollten wir das nicht auch versuchen?", "Cada vez más empresas prueban la semana de cuatro días. ¿No deberíamos intentarlo nosotros también?"],
      ["m", "Herr Roth", "Ich bin skeptisch. Bei vollem Lohnausgleich steigen die Kosten zunächst.", "Soy escéptico. Si se mantiene el sueldo completo, los costos al principio suben."],
      ["f", "Frau Lenz", "Zunächst, ja. Aber weniger Arbeitszeit bedeutet nicht automatisch weniger Leistung.", "Al principio, sí. Pero menos horas de trabajo no significan automáticamente menos rendimiento."],
      ["m", "Herr Roth", "Und wer geht freitags ans Telefon? Entscheidend ist, wie die Arbeit verteilt wird.", "¿Y quién atiende el teléfono los viernes? Lo decisivo es cómo se reparte el trabajo."],
      ["f", "Frau Lenz", "Dann testen wir es sechs Monate lang in einer Abteilung.", "Entonces lo probamos seis meses en un departamento."],
    ], [
      ch("¿Qué le preocupa a Herr Roth?", ["Los costos y la atención de los viernes", "El ruido en la oficina", "Los sueldos de los gerentes", "La opinión de los clientes nuevos"], "«steigen die Kosten», «wer geht freitags ans Telefon?»"),
      ch("¿Qué propone Frau Lenz al final?", ["Una prueba de seis meses en un departamento", "Aplicarlo enseguida en toda la empresa", "Abandonar la idea", "Contratar más gente"], "«sechs Monate lang in einer Abteilung»"),
      tf("Herr Roth apoya la idea sin reservas.", false, "«Ich bin skeptisch»"),
    ], ["Hay dos modelos muy distintos: menos horas con el mismo sueldo, o las mismas horas concentradas en cuatro días. En un debate conviene aclarar de cuál se habla."], []),
  ], "Sos un/a gerente alemán/a que duda de la semana de cuatro días. Tratás de usted. Le pedís al usuario que te convenza con argumentos, datos concretos y respuestas a tus objeciones.", "Guten Tag! Warum sollte unsere Firma die Vier-Tage-Woche einführen?", "¡Buen día! ¿Por qué debería nuestra empresa introducir la semana de cuatro días?"),

  unit("landleben-b2", "¿Campo o ciudad?", "🌾", "B2", "Analizar por qué se vacían los pueblos y qué los reanima.", [
    lesson("b2-la-dorf", "El pueblo que se vacía", "Describir la despoblación rural y sus posibles salidas.", "🏚️", [
      v("Viele junge Leute kehren dem Dorf den Rücken.", "Muchos jóvenes le dan la espalda al pueblo.", "🎒", "Viele junge Leute kehren dem Dorf den Rücken. Sie finden dort keine Arbeit.", "Muchos jóvenes le dan la espalda al pueblo. No encuentran trabajo ahí."),
      v("Die nächste Arztpraxis ist kilometerweit entfernt.", "El consultorio médico más cercano queda a varios kilómetros.", "🏥", "Die nächste Arztpraxis ist kilometerweit entfernt. Ohne Auto ist man verloren.", "El consultorio médico más cercano queda a varios kilómetros. Sin auto, uno está perdido."),
      v("Ohne schnelles Internet zieht niemand aufs Land.", "Sin internet rápido, nadie se muda al campo.", "📶", "Ohne schnelles Internet zieht niemand aufs Land. Das gilt besonders für Familien.", "Sin internet rápido, nadie se muda al campo. Vale sobre todo para las familias.", "«aufs Land» (movimiento), pero «auf dem Land» (lugar)."),
      v("Leer stehende Häuser könnten günstig vermietet werden.", "Las casas vacías podrían alquilarse a bajo precio.", "🏚️", "Leer stehende Häuser könnten günstig vermietet werden. Davon hätten alle etwas.", "Las casas vacías podrían alquilarse a bajo precio. Todos saldrían ganando."),
      v("Auf dem Land kennt jeder jeden.", "En el campo todos se conocen.", "👋", "Auf dem Land kennt jeder jeden. Das hat Vor- und Nachteile.", "En el campo todos se conocen. Eso tiene ventajas y desventajas."),
      v("Inzwischen zieht es wieder mehr Familien aufs Land.", "A esta altura, el campo vuelve a atraer a más familias.", "🏡", "Inzwischen zieht es wieder mehr Familien aufs Land. Sie suchen Platz und Ruhe.", "A esta altura, el campo vuelve a atraer a más familias. Buscan espacio y tranquilidad.", "«es zieht mich nach …» = algo me atrae hacia un lugar."),
    ], [
      cz("Viele junge Leute kehren ___ Dorf den Rücken.", "Muchos jóvenes le dan la espalda al pueblo.", ["dem", "das", "den", "des"], "dem", "«jemandem den Rücken kehren»: dativo."),
      cz("Ohne schnelles Internet zieht niemand ___ Land.", "Sin internet rápido, nadie se muda al campo.", ["aufs", "am", "ins", "zum"], "aufs", "Dirección: «auf das» = «aufs»."),
      cz("Leer stehende Häuser könnten günstig vermietet ___.", "Las casas vacías podrían alquilarse a bajo precio.", ["werden", "worden", "sein", "haben"], "werden", "Pasiva con modal en Konjunktiv II."),
      cz("Auf dem Land kennt jeder ___.", "En el campo todos se conocen.", ["jeden", "jeder", "jedem", "jedes"], "jeden", "Sujeto «jeder», objeto «jeden»."),
      { kind: "build", es: "El consultorio médico más cercano queda a varios kilómetros", answer: "Die nächste Arztpraxis ist kilometerweit entfernt", extra: ["Der", "nah", "hat"] },
      { kind: "write", es: "Decí que en el campo todos se conocen.", references: ["Auf dem Land kennt jeder jeden", "Auf dem Land kennen sich alle"] },
      { kind: "dictation", de: "Viele junge Leute kehren dem Dorf den Rücken", es: "Muchos jóvenes le dan la espalda al pueblo" },
      { kind: "speak", de: "Leer stehende Häuser könnten günstig vermietet werden", es: "Las casas vacías podrían alquilarse a bajo precio" },
    ], "En la asamblea del pueblo", "La intendenta y un vecino recién llegado", [
      ["f", "Frau Beck", "Viele junge Leute kehren dem Dorf den Rücken. Sie dagegen sind hergezogen. Warum?", "Muchos jóvenes le dan la espalda al pueblo. Usted, en cambio, se mudó acá. ¿Por qué?"],
      ["m", "Herr Said", "Wegen der Kinder. Und weil ich zu Hause arbeite. Ohne schnelles Internet zieht aber niemand aufs Land.", "Por los chicos. Y porque trabajo en casa. Pero sin internet rápido, nadie se muda al campo."],
      ["f", "Frau Beck", "Daran arbeiten wir. Was fehlt Ihnen sonst?", "En eso estamos trabajando. ¿Qué más le falta?"],
      ["m", "Herr Said", "Ein Arzt. Die nächste Arztpraxis ist kilometerweit entfernt.", "Un médico. El consultorio más cercano queda a varios kilómetros."],
    ], [
      ch("¿Por qué se mudó Herr Said al pueblo?", ["Por los chicos y porque trabaja en casa", "Porque consiguió trabajo ahí", "Porque nació ahí", "Porque la ciudad le quedaba lejos"], "«Wegen der Kinder. Und weil ich zu Hause arbeite»"),
      ch("¿Qué extraña además de un buen internet?", ["Un médico cerca", "Un cine", "Un supermercado", "Una escuela"], "«Ein Arzt»"),
      tf("El pueblo ya tiene internet rápido en todas partes.", false, "«Daran arbeiten wir»"),
    ], ["«auf dem Land» es en el campo, como zona rural; «im Land» es dentro del país; «auf dem Feld» es en el campo cultivado."], []),
  ], "Sos el/la intendente/a de un pueblo alemán que pierde habitantes. Tratás de usted. Discutís con el usuario qué ideas podrían atraer gente y le preguntás cómo las financiaría.", "Guten Tag! Würden Sie aufs Land ziehen?", "¡Buen día! ¿Usted se mudaría al campo?"),

  unit("generationen-b2", "Jóvenes y mayores", "👵", "B2", "Hablar de choques generacionales sin caer en clichés.", [
    lesson("b2-gn-klischee", "«En mis tiempos…»", "Cuestionar prejuicios y defender el diálogo entre generaciones.", "🔄", [
      v("Jede Generation hält sich für die vernünftigste.", "Cada generación se cree la más sensata.", "🧐", "Jede Generation hält sich für die vernünftigste. Das war schon immer so.", "Cada generación se cree la más sensata. Siempre fue así."),
      v("Den Jungen wird oft mangelnder Fleiß vorgeworfen.", "A los jóvenes se les reprocha a menudo falta de esfuerzo.", "🛋️", "Den Jungen wird oft mangelnder Fleiß vorgeworfen. Belege dafür gibt es kaum.", "A los jóvenes se les reprocha a menudo falta de esfuerzo. Casi no hay pruebas de eso.", "«jemandem etwas vorwerfen»: la persona queda en dativo también en pasiva."),
      v("Die Älteren fühlen sich häufig nicht ernst genommen.", "Los mayores suelen sentir que no los toman en serio.", "😔", "Die Älteren fühlen sich häufig nicht ernst genommen. Vor allem bei technischen Fragen.", "Los mayores suelen sentir que no los toman en serio. Sobre todo en cuestiones técnicas."),
      v("Man sollte nicht alle über einen Kamm scheren.", "No habría que meter a todos en la misma bolsa.", "🪮", "Man sollte nicht alle über einen Kamm scheren. Menschen sind verschieden.", "No habría que meter a todos en la misma bolsa. La gente es distinta."),
      v("Beide Seiten könnten voneinander profitieren.", "Las dos partes podrían beneficiarse mutuamente.", "🤝", "Beide Seiten könnten voneinander profitieren. Dafür müssten sie mehr miteinander reden.", "Las dos partes podrían beneficiarse mutuamente. Para eso tendrían que hablar más entre sí."),
      v("Die Rente muss auch in Zukunft finanzierbar bleiben.", "Las jubilaciones tienen que seguir siendo financiables también en el futuro.", "🏦", "Die Rente muss auch in Zukunft finanzierbar bleiben. Darüber streiten die Parteien.", "Las jubilaciones tienen que seguir siendo financiables también en el futuro. Los partidos discuten sobre eso."),
    ], [
      cz("Jede Generation hält sich ___ die vernünftigste.", "Cada generación se cree la más sensata.", ["für", "als", "wie", "zu"], "für", "«sich halten für»."),
      cz("___ Jungen wird oft mangelnder Fleiß vorgeworfen.", "A los jóvenes se les reprocha a menudo falta de esfuerzo.", ["Den", "Die", "Der", "Denen"], "Den", "Dativo plural, aunque la oración sea pasiva."),
      cz("Die Älteren fühlen sich häufig nicht ernst ___.", "Los mayores suelen sentir que no los toman en serio.", ["genommen", "nehmen", "gemeint", "gehalten"], "genommen", "«jemanden ernst nehmen»."),
      cz("Beide Seiten könnten ___ profitieren.", "Las dos partes podrían beneficiarse mutuamente.", ["voneinander", "miteinander", "füreinander", "zueinander"], "voneinander", "«profitieren von» + «einander»."),
      { kind: "build", es: "No habría que meter a todos en la misma bolsa", answer: "Man sollte nicht alle über einen Kamm scheren", extra: ["sollten", "keine", "unter"] },
      { kind: "write", es: "Decí que las dos partes podrían beneficiarse mutuamente.", references: ["Beide Seiten könnten voneinander profitieren", "Beide könnten voneinander profitieren"] },
      { kind: "dictation", de: "Die Älteren fühlen sich häufig nicht ernst genommen", es: "Los mayores suelen sentir que no los toman en serio" },
      { kind: "speak", de: "Jede Generation hält sich für die vernünftigste", es: "Cada generación se cree la más sensata" },
    ], "Almuerzo en la oficina", "Una empleada con experiencia y un practicante", [
      ["f", "Frau Aydin", "Der neue Kollege geht pünktlich um fünf. Zu meiner Zeit gab es das nicht.", "El compañero nuevo se va a las cinco en punto. En mis tiempos eso no existía."],
      ["m", "Max", "Den Jungen wird oft mangelnder Fleiß vorgeworfen. Dabei hat er alles fertig.", "A los jóvenes se les reprocha a menudo falta de esfuerzo. Y eso que él terminó todo."],
      ["f", "Frau Aydin", "Mag sein. Aber wir Älteren fühlen uns häufig nicht ernst genommen, wenn wir etwas sagen.", "Puede ser. Pero los mayores solemos sentir que no nos toman en serio cuando decimos algo."],
      ["m", "Max", "Das verstehe ich. Vielleicht könnten beide Seiten voneinander profitieren?", "Lo entiendo. ¿Quizás las dos partes podrían beneficiarse mutuamente?"],
      ["f", "Frau Aydin", "Gut. Sie zeigen mir das neue Programm, und ich zeige Ihnen, wie man mit Kunden spricht.", "Bien. Usted me muestra el programa nuevo y yo le muestro cómo se habla con los clientes."],
    ], [
      ch("¿Qué critica Frau Aydin?", ["Que el compañero se vaya puntual", "Que llegue tarde", "Que hable mucho", "Que no sepa usar el programa"], "«geht pünktlich um fünf»"),
      ch("¿Qué acuerdan?", ["Enseñarse algo mutuamente", "Quejarse con el jefe", "Trabajar hasta más tarde", "No hablar más del tema"], "«Sie zeigen mir …, und ich zeige Ihnen …»"),
      tf("El compañero nuevo se va sin terminar su trabajo.", false, "«Dabei hat er alles fertig»"),
    ], ["«über einen Kamm scheren» viene de esquilar o cortar a todos con el mismo peine: tratar igual a quienes son distintos."], []),
  ], "Sos una persona alemana mayor, jubilada, con humor y opiniones firmes. Tratás de usted. Discutís con el usuario sobre jóvenes y mayores, y te dejás convencer solo con buenos ejemplos.", "Guten Tag! Finden Sie auch, dass früher alles besser war?", "¡Buen día! ¿A usted también le parece que antes todo era mejor?"),

  unit("profisport-b2", "Deporte y negocio", "🏟️", "B2", "Opinar sobre dinero, presión y ejemplo en el deporte profesional.", [
    lesson("b2-ps-geld", "¿Juego o negocio?", "Criticar excesos del deporte profesional y reconocer sus logros.", "💰", [
      v("Im Profisport geht es längst ums große Geld.", "En el deporte profesional hace rato que se trata de mucha plata.", "💰", "Im Profisport geht es längst ums große Geld. Das Spiel selbst ist fast Nebensache.", "En el deporte profesional hace rato que se trata de mucha plata. El juego en sí es casi secundario."),
      v("Viele Fans können sich kein Ticket mehr leisten.", "Muchos hinchas ya no pueden pagarse una entrada.", "🎟️", "Viele Fans können sich kein Ticket mehr leisten. Sie schauen lieber in der Kneipe.", "Muchos hinchas ya no pueden pagarse una entrada. Prefieren mirar en el bar.", "«sich (Dativ) etwas leisten können»."),
      v("Der Druck auf junge Talente ist enorm.", "La presión sobre los jóvenes talentos es enorme.", "😓", "Der Druck auf junge Talente ist enorm. Manche geben mit achtzehn auf.", "La presión sobre los jóvenes talentos es enorme. Algunos abandonan a los dieciocho."),
      v("Wer dopt, betrügt die anderen Sportler.", "Quien se dopa engaña a los demás deportistas.", "💊", "Wer dopt, betrügt die anderen Sportler. Und er riskiert seine Gesundheit.", "Quien se dopa engaña a los demás deportistas. Y pone en riesgo su salud."),
      v("Bekannte Sportler haben eine Vorbildfunktion.", "Los deportistas conocidos cumplen un rol de ejemplo.", "🌟", "Bekannte Sportler haben eine Vorbildfunktion. Kinder ahmen sie nach.", "Los deportistas conocidos cumplen un rol de ejemplo. Los chicos los imitan."),
      v("Die Gehälter stehen in keinem Verhältnis zur Leistung.", "Los sueldos no guardan relación con el rendimiento.", "📊", "Die Gehälter stehen in keinem Verhältnis zur Leistung. So sehen es zumindest viele Fans.", "Los sueldos no guardan relación con el rendimiento. Al menos así lo ven muchos hinchas."),
    ], [
      cz("Im Profisport geht es längst ___ große Geld.", "En el deporte profesional hace rato que se trata de mucha plata.", ["ums", "aufs", "fürs", "vom"], "ums", "«es geht um» + acusativo: «um das» = «ums»."),
      cz("Viele Fans können ___ kein Ticket mehr leisten.", "Muchos hinchas ya no pueden pagarse una entrada.", ["sich", "ihnen", "sie", "uns"], "sich", "«sich etwas leisten»."),
      cz("Wer dopt, ___ die anderen Sportler.", "Quien se dopa engaña a los demás deportistas.", ["betrügt", "beträgt", "betrachtet", "betritt"], "betrügt", "«betrügen» = engañar; «betragen» = ascender a."),
      cz("Die Gehälter stehen in keinem ___ zur Leistung.", "Los sueldos no guardan relación con el rendimiento.", ["Verhältnis", "Verhalten", "Verständnis", "Vertrag"], "Verhältnis", "«im Verhältnis zu» = en relación con."),
      { kind: "build", es: "La presión sobre los jóvenes talentos es enorme", answer: "Der Druck auf junge Talente ist enorm", extra: ["Die", "jungen", "über"] },
      { kind: "write", es: "Decí que los deportistas conocidos cumplen un rol de ejemplo.", references: ["Bekannte Sportler haben eine Vorbildfunktion", "Bekannte Sportler sind Vorbilder"] },
      { kind: "dictation", de: "Viele Fans können sich kein Ticket mehr leisten", es: "Muchos hinchas ya no pueden pagarse una entrada" },
      { kind: "speak", de: "Im Profisport geht es längst ums große Geld", es: "En el deporte profesional hace rato que se trata de mucha plata" },
    ], "Después del partido", "Dos hinchas de toda la vida", [
      ["m", "Jan", "Neunzig Euro für eine Karte! Viele Fans können sich kein Ticket mehr leisten.", "¡Noventa euros por una entrada! Muchos hinchas ya no pueden pagarse una."],
      ["f", "Eva", "Im Profisport geht es längst ums große Geld. Trotzdem gehst du jedes Mal hin.", "En el deporte profesional hace rato que se trata de mucha plata. Y aun así vas todas las veces."],
      ["m", "Jan", "Weil ich den Verein liebe, nicht die Manager. Die Gehälter stehen in keinem Verhältnis zur Leistung.", "Porque amo al club, no a los directivos. Los sueldos no guardan relación con el rendimiento."],
      ["f", "Eva", "Heute haben sie jedenfalls gewonnen.", "Hoy, en todo caso, ganaron."],
      ["m", "Jan", "Gut, heute waren sie jeden Cent wert.", "Bueno, hoy valieron cada centavo."],
    ], [
      ch("¿De qué se queja Jan al principio?", ["Del precio de la entrada", "Del resultado", "Del árbitro", "Del clima"], "«Neunzig Euro für eine Karte!»"),
      ch("¿Por qué sigue yendo a la cancha?", ["Porque ama al club", "Porque le regalan la entrada", "Porque trabaja ahí", "Porque Eva insiste"], "«Weil ich den Verein liebe»"),
      tf("El equipo perdió.", false, "«Heute haben sie jedenfalls gewonnen»"),
    ], ["«Leistung» es una palabra clave: según el contexto es rendimiento, logro, prestación o potencia."], []),
  ], "Sos un/a periodista deportivo/a alemán/a. Tratás de usted. Entrevistás al usuario sobre sueldos, precio de las entradas, presión y dopaje, y repreguntás cuando generaliza.", "Guten Tag! Verdienen Profisportler Ihrer Meinung nach zu viel?", "¡Buen día! ¿En su opinión, los deportistas profesionales ganan demasiado?"),
];

const R: Record<string, Lesson> = {
  "viertagewoche-b2": reading("Freitags geschlossen", "Leer sobre una empresa que probó la semana de cuatro días.", [], [], "Ein halbes Jahr Test",
    ["Die Firma von Frau Lenz hat ein halbes Jahr lang die Vier-Tage-Woche getestet, und zwar bei vollem Lohnausgleich. Die Kosten stiegen zunächst, weil zwei neue Mitarbeiter eingestellt werden mussten. Viele Sitzungen wurden dafür gestrichen, und die übrigen dauerten höchstens zwanzig Minuten.", "Das Ergebnis überraschte selbst die Chefin: Die Leistung blieb gleich, und die Beschäftigten wirkten deutlich ausgeglichener. In der Werkstatt funktionierte das Modell allerdings nicht, denn dort stehen die Maschinen, wenn niemand da ist. Frau Lenz zieht ein vorsichtiges Fazit: Entscheidend ist, wie die Arbeit verteilt wird. Eine Lösung für alle gibt es nicht."],
    ["La empresa de la señora Lenz probó durante medio año la semana de cuatro días, manteniendo el sueldo completo. Los costos subieron al principio, porque hubo que contratar a dos empleados nuevos. A cambio, se eliminaron muchas reuniones, y las que quedaron duraban como máximo veinte minutos.", "El resultado sorprendió hasta a la jefa: el rendimiento se mantuvo igual y se notaba a los empleados mucho más equilibrados. En el taller, sin embargo, el modelo no funcionó, porque ahí las máquinas se paran cuando no hay nadie. La señora Lenz saca una conclusión prudente: lo decisivo es cómo se reparte el trabajo. No hay una solución para todos."],
    [ch("¿Por qué subieron los costos al principio?", ["Se contrató a dos personas", "Se compraron máquinas", "Bajaron las ventas", "Subieron los sueldos"], "«zwei neue Mitarbeiter eingestellt»"),
     ch("¿Qué cambió con las reuniones?", ["Hubo menos y más cortas", "Se hacían los viernes", "Se hacían en línea", "Duraban más"], "«gestrichen», «höchstens zwanzig Minuten»"),
     ch("¿Dónde no funcionó el modelo?", ["En el taller", "En la oficina", "En la recepción", "En ventas"], "«In der Werkstatt funktionierte das Modell allerdings nicht»"),
     tf("El rendimiento cayó mucho.", false, "«Die Leistung blieb gleich»"),
     tf("Los empleados cobraban menos durante la prueba.", false, "«bei vollem Lohnausgleich»"),
     tf("Frau Lenz recomienda el modelo para todas las empresas.", false, "«Eine Lösung für alle gibt es nicht»")]),
  "landleben-b2": reading("Ein Dorf wacht auf", "Leer sobre un pueblo que recuperó habitantes.", [], [], "Der alte Bahnhof",
    ["Vor zehn Jahren schloss im Dorf der letzte Laden. Viele junge Leute kehrten dem Dorf den Rücken, und jedes fünfte Haus stand leer. Die nächste Arztpraxis war kilometerweit entfernt. Kaum jemand glaubte noch an die Zukunft des Ortes.", "Dann hatte die Bürgermeisterin eine Idee: Die leer stehenden Häuser wurden günstig vermietet, unter der Bedingung, dass die Mieter sie selbst renovieren. Im alten Bahnhof entstand ein Büro mit schnellem Internet. Inzwischen zieht es wieder mehr Familien aufs Land, und die Schule hat eine neue erste Klasse. Nur an eines müssen sich die Neuen gewöhnen: Hier kennt jeder jeden, und jeder weiß, wann das Licht ausgeht."],
    ["Hace diez años cerró el último negocio del pueblo. Muchos jóvenes le dieron la espalda, y una de cada cinco casas estaba vacía. El consultorio médico más cercano quedaba a varios kilómetros. Casi nadie creía ya en el futuro del lugar.", "Entonces la intendenta tuvo una idea: las casas vacías se alquilaron a bajo precio, con la condición de que los inquilinos las renovaran ellos mismos. En la vieja estación se creó una oficina con internet rápido. A esta altura, el campo vuelve a atraer a más familias, y la escuela tiene un nuevo primer grado. Solo hay algo a lo que los nuevos tienen que acostumbrarse: acá todos se conocen, y todos saben cuándo se apaga la luz."],
    [ch("¿Con qué condición se alquilaban barato las casas?", ["Que los inquilinos las renovaran", "Que tuvieran hijos", "Que trabajaran en el pueblo", "Que se quedaran diez años"], "«dass die Mieter sie selbst renovieren»"),
     ch("¿Qué se creó en la vieja estación?", ["Una oficina con internet rápido", "Un consultorio", "Un supermercado", "Una escuela"], "«ein Büro mit schnellem Internet»"),
     ch("¿Qué demuestra que el pueblo revive?", ["Hay un nuevo primer grado", "Volvió el tren", "Subieron los alquileres", "Abrió un hospital"], "«eine neue erste Klasse»"),
     tf("Hace diez años, la mitad de las casas estaba vacía.", false, "«jedes fünfte Haus»"),
     tf("La idea fue de la intendenta.", true, "«hatte die Bürgermeisterin eine Idee»"),
     tf("El texto sugiere con humor que hay poca privacidad.", true, "«jeder weiß, wann das Licht ausgeht»")]),
  "generationen-b2": reading("Tausche Technik gegen Kuchen", "Leer sobre un proyecto entre jóvenes y mayores.", [], [], "Dienstags um vier",
    ["Jede Generation hält sich für die vernünftigste. Den Jungen wird oft mangelnder Fleiß vorgeworfen, und die Älteren fühlen sich häufig nicht ernst genommen. In einer kleinen Stadt wollte eine Schule das nicht länger hinnehmen und lud zu einem Versuch ein.", "Seitdem treffen sich dienstags Schüler und Rentner. Die einen erklären, wie man ein Handy sicher benutzt, die anderen zeigen, wie man ein Hemd repariert oder einen Kuchen backt. Der siebzehnjährige Max gibt zu, dass er vorher alle über einen Kamm geschoren hatte. Und Herr Neumann, einundachtzig, verschickt inzwischen mehr Nachrichten als sein Enkel. Beide Seiten können offenbar voneinander profitieren."],
    ["Cada generación se cree la más sensata. A los jóvenes se les reprocha a menudo falta de esfuerzo, y los mayores suelen sentir que no los toman en serio. En una ciudad chica, una escuela no quiso seguir aceptándolo e invitó a hacer un experimento.", "Desde entonces, los martes se reúnen alumnos y jubilados. Unos explican cómo se usa un celular de forma segura; los otros muestran cómo se arregla una camisa o se hornea una torta. Max, de diecisiete años, admite que antes metía a todos en la misma bolsa. Y el señor Neumann, de ochenta y uno, ya manda más mensajes que su nieto. Al parecer, las dos partes pueden beneficiarse mutuamente."],
    [ch("¿Quién empezó el experimento?", ["Una escuela", "Un hogar de ancianos", "La intendencia", "Un club"], "«wollte eine Schule»"),
     ch("¿Qué enseñan los alumnos?", ["A usar el celular de forma segura", "A hornear tortas", "A reparar ropa", "A escribir cartas"], "«wie man ein Handy sicher benutzt»"),
     ch("¿Qué admite Max?", ["Que tenía prejuicios", "Que no sabe usar el celular", "Que no le gusta la torta", "Que iba obligado"], "«alle über einen Kamm geschoren»"),
     tf("Se reúnen los martes.", true, "«treffen sich dienstags»"),
     tf("Herr Neumann sigue sin usar el celular.", false, "«verschickt inzwischen mehr Nachrichten als sein Enkel»"),
     tf("Solo aprenden los mayores.", false, "«Beide Seiten»")]),
  "profisport-b2": reading("Mit achtzehn aufgehört", "Leer sobre una joven que dejó el deporte profesional.", [], [], "Leas Entscheidung",
    ["Mit vierzehn galt Lea als größtes Schwimmtalent des Landes. Sie trainierte sechs Tage pro Woche, ihr erster Sponsor bezahlte sogar die Schule. Der Druck auf junge Talente ist enorm, sagt sie heute, denn im Profisport geht es längst ums große Geld. Nach einer Niederlage sprach ihr Trainer tagelang nicht mit ihr.", "Als eine Kollegin beim Dopen erwischt wurde, begann Lea zu zweifeln. Wer dopt, betrügt die anderen Sportler, aber wer hatte dieses Mädchen eigentlich so weit gebracht? Mit achtzehn hörte Lea auf. Heute gibt sie Kindern Schwimmunterricht. Bekannte Sportler haben eine Vorbildfunktion, sagt sie, und manchmal gehört dazu auch, Nein zu sagen."],
    ["A los catorce años, Lea era considerada el mayor talento de natación del país. Entrenaba seis días por semana, y su primer patrocinador le pagaba hasta la escuela. La presión sobre los jóvenes talentos es enorme, dice hoy, porque en el deporte profesional hace rato que se trata de mucha plata. Después de una derrota, su entrenador no le hablaba durante días.", "Cuando descubrieron a una compañera dopándose, Lea empezó a dudar. Quien se dopa engaña a los demás deportistas, pero ¿quién había llevado a esa chica hasta ese punto? A los dieciocho, Lea dejó. Hoy les da clases de natación a los chicos. Los deportistas conocidos cumplen un rol de ejemplo, dice, y a veces eso incluye también decir que no."],
    [ch("¿Qué deporte practicaba Lea?", ["Natación", "Atletismo", "Tenis", "Gimnasia"], "«größtes Schwimmtalent»"),
     ch("¿Qué la hizo dudar?", ["El dopaje de una compañera", "Una lesión", "La falta de dinero", "Un accidente"], "«beim Dopen erwischt»"),
     ch("¿Qué hace hoy?", ["Les enseña a nadar a chicos", "Es periodista", "Entrena profesionales", "Sigue compitiendo"], "«gibt sie Kindern Schwimmunterricht»"),
     tf("El entrenador la consolaba después de perder.", false, "«sprach ihr Trainer tagelang nicht mit ihr»"),
     tf("Lea culpa solo a la chica que se dopó.", false, "«wer hatte dieses Mädchen eigentlich so weit gebracht?»"),
     tf("Para Lea, decir que no también puede ser un ejemplo.", true, "«manchmal gehört dazu auch, Nein zu sagen»")]),
};

const P: Record<string, Lesson> = {
  "viertagewoche-b2": practice("semana de cuatro días", "Repasar el debate laboral con situaciones nuevas.", [
    pcz("Bei ___ Wetter arbeiten wir draußen.", "Con buen tiempo trabajamos afuera.", ["gutem", "gutes", "guter", "guten"], "gutem", "Dativo neutro sin artículo: -em."),
    pcz("Wir haben auf ein neues System ___.", "Nos pasamos a un sistema nuevo.", ["umgestellt", "umgezogen", "umgestiegen", "umgedreht"], "umgestellt", "«umstellen auf» con «haben»; «umsteigen» iría con «sein»."),
    pcz("Unklar ist, wann das Projekt beendet ___.", "No está claro cuándo se terminará el proyecto.", ["wird", "werden", "ist worden", "hat"], "wird", "Pasiva en subordinada."),
    qz("«Bei vollem Lohnausgleich» significa que…", ["se trabaja menos y se cobra lo mismo", "se cobra menos", "se trabaja más por más plata", "se pagan las horas extra"], "se trabaja menos y se cobra lo mismo", "El sueldo se compensa por completo."),
    { kind: "build", es: "Se nota a los empleados mucho más equilibrados", answer: "Die Beschäftigten wirken deutlich ausgeglichener", extra: ["wirkt", "Der", "ausgeglichen"] },
    { kind: "write", es: "Decí que lo decisivo es cómo se reparte el trabajo.", references: ["Entscheidend ist, wie die Arbeit verteilt wird", "Es ist entscheidend, wie die Arbeit verteilt wird"] },
    { kind: "dictation", de: "Nicht jede Branche kann darauf umstellen", es: "No todos los sectores pueden pasarse a ese sistema" },
    { kind: "speak", de: "Bei vollem Lohnausgleich steigen die Kosten zunächst", es: "Si se mantiene el sueldo completo, los costos al principio suben" },
  ], "El viernes libre", "Una pareja habla de su nuevo ritmo", [
    ["m", "Tom", "Und, wie war dein erster freier Freitag?", "¿Y, cómo estuvo tu primer viernes libre?"],
    ["f", "Lea", "Schön, aber von Montag bis Donnerstag arbeite ich jetzt zehn Stunden am Tag.", "Lindo, pero ahora de lunes a jueves trabajo diez horas por día."],
    ["m", "Tom", "Dann arbeitest du ja gar nicht weniger!", "¡Entonces no trabajás menos para nada!"],
    ["f", "Lea", "Eben. Weniger Tage sind nicht weniger Arbeit. Entscheidend ist, wie sie verteilt wird.", "Exacto. Menos días no son menos trabajo. Lo decisivo es cómo se reparte."],
  ], [
    ch("¿Cuántas horas por día trabaja ahora Lea?", ["Diez", "Ocho", "Cuatro", "Doce"], "«zehn Stunden am Tag»"),
    ch("¿Qué crítica hace Lea al modelo?", ["Tiene las mismas horas en menos días", "Cobra menos", "No le gusta el viernes libre", "Trabaja los sábados"], "«Weniger Tage sind nicht weniger Arbeit»"),
    tf("Lea trabaja en total menos horas que antes.", false, "«Dann arbeitest du ja gar nicht weniger!» – «Eben»"),
  ]),
  "landleben-b2": practice("vida en el campo", "Repasar el tema del campo con situaciones nuevas.", [
    pcz("Meine Großeltern leben auf ___ Land.", "Mis abuelos viven en el campo.", ["dem", "das", "den", "der"], "dem", "Lugar: dativo."),
    pcz("Er hat ___ Partei den Rücken gekehrt.", "Le dio la espalda al partido.", ["der", "die", "den", "das"], "der", "Dativo femenino: «der Partei»."),
    pcz("Die Schule könnte renoviert ___.", "Se podría renovar la escuela.", ["werden", "worden", "sein", "haben"], "werden", "Pasiva con modal."),
    qz("¿Qué quiere decir «Es zieht mich ans Meer»?", ["El mar me atrae", "Me mudo al mar mañana", "La corriente me arrastra", "Hay viento en el mar"], "El mar me atrae", "«es zieht» + acusativo + dirección."),
    { kind: "build", es: "Sin internet rápido, nadie se muda al campo", answer: "Ohne schnelles Internet zieht niemand aufs Land", extra: ["schnellem", "jemand", "ziehen"] },
    { kind: "write", es: "Decí que las casas vacías podrían alquilarse a bajo precio.", references: ["Leer stehende Häuser könnten günstig vermietet werden", "Die leer stehenden Häuser könnten günstig vermietet werden"] },
    { kind: "dictation", de: "Die nächste Arztpraxis ist kilometerweit entfernt", es: "El consultorio médico más cercano queda a varios kilómetros" },
    { kind: "speak", de: "Inzwischen zieht es wieder mehr Familien aufs Land", es: "A esta altura, el campo vuelve a atraer a más familias" },
  ], "Un año después", "Dos amigos se ponen al día", [
    ["f", "Eva", "Und, bereust du den Umzug aufs Land?", "¿Y, te arrepentís de la mudanza al campo?"],
    ["m", "Jan", "Nur wenn der Bus nicht kommt. Also zweimal am Tag.", "Solo cuando no viene el colectivo. O sea, dos veces por día."],
    ["f", "Eva", "Und die Leute?", "¿Y la gente?"],
    ["m", "Jan", "Auf dem Land kennt jeder jeden. Als ich krank war, standen drei Suppen vor der Tür.", "En el campo todos se conocen. Cuando estuve enfermo, aparecieron tres sopas en la puerta."],
  ], [
    ch("¿De qué se queja Jan en broma?", ["Del colectivo", "De los vecinos", "Del silencio", "Del precio de la casa"], "«Nur wenn der Bus nicht kommt»"),
    ch("¿Qué hicieron los vecinos cuando se enfermó?", ["Le llevaron sopa", "Llamaron al médico", "No se enteraron", "Le cuidaron la casa"], "«standen drei Suppen vor der Tür»"),
    tf("Jan extraña el anonimato de la ciudad.", false, "Cuenta la ayuda de los vecinos como algo positivo."),
  ]),
  "generationen-b2": practice("generaciones", "Repasar el diálogo entre generaciones con situaciones nuevas.", [
    pcz("Dem Minister ___ vorgeworfen, zu spät reagiert zu haben.", "Al ministro se le reprocha haber reaccionado tarde.", ["wird", "werden", "ist", "hat"], "wird", "Pasiva impersonal: la persona en dativo."),
    pcz("Wir sollten ___ besser zuhören.", "Deberíamos escucharnos mejor.", ["einander", "voneinander", "miteinander", "übereinander"], "einander", "«zuhören» + dativo, sin preposición."),
    pcz("Er hält sich für ___ größten Experten.", "Se cree el mayor experto.", ["den", "der", "dem", "die"], "den", "«halten für» + acusativo."),
    qz("Alguien dice: «Alle Jungen sind faul». ¿Qué respuesta encaja?", ["Man sollte nicht alle über einen Kamm scheren.", "Ich habe meinen Kamm vergessen.", "Die Rente ist sicher.", "Das kann ich mir nicht leisten."], "Man sollte nicht alle über einen Kamm scheren.", "Contra una generalización."),
    { kind: "build", es: "A los jóvenes se les reprocha a menudo falta de esfuerzo", answer: "Den Jungen wird oft mangelnder Fleiß vorgeworfen", extra: ["Die", "werden", "vorwerfen"] },
    { kind: "write", es: "Decí que cada generación se cree la más sensata.", references: ["Jede Generation hält sich für die vernünftigste", "Jede Generation hält sich selbst für die vernünftigste"] },
    { kind: "dictation", de: "Beide Seiten könnten voneinander profitieren", es: "Las dos partes podrían beneficiarse mutuamente" },
    { kind: "speak", de: "Man sollte nicht alle über einen Kamm scheren", es: "No habría que meter a todos en la misma bolsa" },
  ], "El celular de la abuela", "Una abuela y su nieto", [
    ["f", "Oma", "Max, dieses Handy versteht mich nicht.", "Max, este celular no me entiende."],
    ["m", "Max", "Oma, das habe ich dir doch schon dreimal erklärt.", "Abuela, ya te lo expliqué tres veces."],
    ["f", "Oma", "Und ich habe dir hundertmal erklärt, wie man Schuhe bindet. Ganz ohne Seufzen.", "Y yo te expliqué cien veces cómo se atan los zapatos. Sin suspirar ni una vez."],
    ["m", "Max", "Du hast recht. Entschuldige. Also, noch mal von vorn.", "Tenés razón. Perdón. A ver, de nuevo desde el principio."],
  ], [
    ch("¿Qué le reprocha la abuela a Max?", ["Que no tenga paciencia", "Que use mucho el celular", "Que no la visite", "Que no sepa atarse los zapatos"], "«Ganz ohne Seufzen»"),
    ch("¿Cómo reacciona Max?", ["Pide perdón y empieza de nuevo", "Se va", "Se enoja", "Le compra otro celular"], "«Entschuldige. Also, noch mal von vorn»"),
    tf("Es la primera vez que Max se lo explica.", false, "«schon dreimal erklärt»"),
  ]),
  "profisport-b2": practice("deporte profesional", "Repasar el debate deportivo con situaciones nuevas.", [
    pcz("Bei dieser Diskussion geht es nicht ___ Geld.", "En esta discusión no se trata de plata.", ["um", "über", "für", "von"], "um", "«es geht um»."),
    pcz("Ich kann ___ dieses Auto nicht leisten.", "No me puedo pagar este auto.", ["mir", "mich", "sich", "ich"], "mir", "«sich leisten» con dativo: mir."),
    pcz("Die Strafe steht im ___ zur Tat.", "La pena guarda relación con el hecho.", ["Verhältnis", "Verhalten", "Verständnis", "Vergleich"], "Verhältnis", "«im Verhältnis stehen zu»."),
    qz("¿Qué diferencia hay entre «betrügen» y «betragen»?", ["engañar / ascender a (un monto)", "ascender a (un monto) / engañar", "perder / ganar", "Son lo mismo"], "engañar / ascender a (un monto)", "«Er betrügt uns»; «Der Preis beträgt …»."),
    { kind: "build", es: "Quien se dopa engaña a los demás deportistas", answer: "Wer dopt, betrügt die anderen Sportler", extra: ["Wen", "beträgt", "den"] },
    { kind: "write", es: "Decí que la presión sobre los jóvenes talentos es enorme.", references: ["Der Druck auf junge Talente ist enorm", "Der Druck auf die jungen Talente ist enorm"] },
    { kind: "dictation", de: "Die Gehälter stehen in keinem Verhältnis zur Leistung", es: "Los sueldos no guardan relación con el rendimiento" },
    { kind: "speak", de: "Bekannte Sportler haben eine Vorbildfunktion", es: "Los deportistas conocidos cumplen un rol de ejemplo" },
  ], "Al borde de la cancha", "Un padre y una entrenadora de infantiles", [
    ["m", "Herr Said", "Warum sitzt mein Sohn auf der Bank? Er ist doch ein Talent!", "¿Por qué mi hijo está en el banco? ¡Si es un talento!"],
    ["f", "Frau Beck", "Er ist neun, Herr Said. Bei uns spielt jeder gleich lang.", "Tiene nueve años, señor Said. Acá todos juegan el mismo tiempo."],
    ["m", "Herr Said", "Aber so wird er nie Profi.", "Pero así nunca va a ser profesional."],
    ["f", "Frau Beck", "Der Druck auf junge Talente ist enorm. Lassen Sie ihm den Spaß. Fragen Sie ihn doch mal selbst!", "La presión sobre los jóvenes talentos es enorme. Déjelo divertirse. ¡Pregúntele a él alguna vez!"],
  ], [
    ch("¿Por qué está el chico en el banco?", ["Porque todos juegan el mismo tiempo", "Porque juega mal", "Porque está lesionado", "Porque llegó tarde"], "«Bei uns spielt jeder gleich lang»"),
    ch("¿Qué sueña el padre?", ["Que su hijo sea profesional", "Que cambie de deporte", "Que estudie más", "Que gane el torneo escolar"], "«so wird er nie Profi»"),
    tf("La entrenadora prioriza la diversión.", true, "«Lassen Sie ihm den Spaß»"),
  ]),
};

const L: Record<string, Lesson> = {
  "viertagewoche-b2": listening("un debate laboral", "Seguir un debate largo sobre la semana de cuatro días.", "En la radio", "Una empresaria y un sindicalista", [
    ["m", "Herr Neumann", "Frau Lenz, Ihre Firma hat die Vier-Tage-Woche getestet. Würden Sie es wieder tun?", "Señora Lenz, su empresa probó la semana de cuatro días. ¿Lo volvería a hacer?"],
    ["f", "Frau Lenz", "Im Büro sofort. Weniger Arbeitszeit bedeutet nicht automatisch weniger Leistung.", "En la oficina, enseguida. Menos horas de trabajo no significan automáticamente menos rendimiento."],
    ["m", "Herr Neumann", "Genau das fordern wir seit Jahren. Bei vollem Lohnausgleich, versteht sich.", "Justo eso reclamamos hace años. Manteniendo el sueldo completo, se entiende."],
    ["f", "Frau Lenz", "Da steigen die Kosten aber zunächst. Ein kleiner Betrieb verkraftet das kaum.", "Pero ahí los costos al principio suben. Una empresa chica apenas lo soporta."],
    ["m", "Herr Neumann", "Kranke Mitarbeiter kosten auch Geld. Wie hat sich das bei Ihnen entwickelt?", "Los empleados enfermos también cuestan plata. ¿Cómo evolucionó eso en su empresa?"],
    ["f", "Frau Lenz", "Es gab ein Drittel weniger Krankmeldungen. Die Beschäftigten wirken deutlich ausgeglichener.", "Hubo un tercio menos de partes de enfermo. Se nota a los empleados mucho más equilibrados."],
    ["m", "Herr Neumann", "Na also. Warum dann nicht für alle?", "Ahí tiene. ¿Entonces por qué no para todos?"],
    ["f", "Frau Lenz", "Nicht jede Branche kann darauf umstellen. Denken Sie an Krankenhäuser.", "No todos los sectores pueden pasarse a ese sistema. Piense en los hospitales."],
    ["m", "Herr Neumann", "Gerade dort wären bessere Arbeitszeiten nötig, sonst kommt niemand mehr.", "Justamente ahí harían falta mejores horarios; si no, no va más nadie."],
    ["f", "Frau Lenz", "Einverstanden, aber dafür braucht man erst mehr Personal. Das ist ein Teufelskreis.", "De acuerdo, pero para eso primero hace falta más personal. Es un círculo vicioso."],
    ["m", "Herr Neumann", "Was wäre Ihr Vorschlag?", "¿Cuál sería su propuesta?"],
    ["f", "Frau Lenz", "Jeder Betrieb sollte selbst testen dürfen. Entscheidend ist, wie die Arbeit verteilt wird.", "Cada empresa debería poder probar por su cuenta. Lo decisivo es cómo se reparte el trabajo."],
  ], [
    ch("¿Dónde repetiría Frau Lenz el modelo?", ["En la oficina", "En los hospitales", "En ningún lado", "En toda la empresa"], "«Im Büro sofort»"),
    ch("¿Qué pasó con las licencias por enfermedad?", ["Bajaron un tercio", "Subieron un tercio", "Quedaron igual", "Desaparecieron"], "«ein Drittel weniger Krankmeldungen»"),
    ch("¿Qué círculo vicioso describe?", ["Sin personal no hay mejores horarios, y sin ellos no hay personal", "Más sueldo trae menos trabajo", "Menos clientes traen menos ventas", "Más reuniones traen más reuniones"], "«dafür braucht man erst mehr Personal»"),
    ch("¿Qué propone Frau Lenz?", ["Que cada empresa pruebe por su cuenta", "Una ley para todos", "Prohibir el modelo", "Bajar los sueldos"], "«Jeder Betrieb sollte selbst testen dürfen»"),
    tf("Herr Neumann aceptaría una baja de sueldo.", false, "«Bei vollem Lohnausgleich, versteht sich»"),
    tf("Para Herr Neumann, los hospitales también necesitan el cambio.", true, "«Gerade dort wären bessere Arbeitszeiten nötig»"),
  ]),
  "landleben-b2": listening("una entrevista en el pueblo", "Seguir una entrevista larga con una intendenta.", "En el pueblo", "Un periodista y la intendenta", [
    ["m", "Herr Roth", "Frau Beck, vor zehn Jahren galt Ihr Dorf als verloren. Was war das Problem?", "Señora Beck, hace diez años su pueblo se daba por perdido. ¿Cuál era el problema?"],
    ["f", "Frau Beck", "Viele junge Leute kehrten dem Dorf den Rücken. Erst schloss der Laden, dann die Schule.", "Muchos jóvenes le daban la espalda al pueblo. Primero cerró el negocio, después la escuela."],
    ["m", "Herr Roth", "Wie haben Sie die Leute zurückgeholt?", "¿Cómo trajo de vuelta a la gente?"],
    ["f", "Frau Beck", "Mit einem Kabel! Ohne schnelles Internet zieht niemand aufs Land.", "¡Con un cable! Sin internet rápido, nadie se muda al campo."],
    ["m", "Herr Roth", "Und das hat gereicht?", "¿Y con eso alcanzó?"],
    ["f", "Frau Beck", "Nein. Wir hatten vierzehn leer stehende Häuser. Die haben wir günstig vermietet.", "No. Teníamos catorce casas vacías. Las alquilamos a bajo precio."],
    ["m", "Herr Roth", "Gab es Streit zwischen Alten und Neuen?", "¿Hubo peleas entre los de siempre y los nuevos?"],
    ["f", "Frau Beck", "Natürlich. Die einen wollten Ruhe, die anderen ein Festival.", "Por supuesto. Unos querían tranquilidad, los otros un festival."],
    ["m", "Herr Roth", "Wer hat gewonnen?", "¿Quién ganó?"],
    ["f", "Frau Beck", "Beide. Das Festival dauert einen Tag, und um elf ist Schluss.", "Los dos. El festival dura un día, y a las once se termina."],
    ["m", "Herr Roth", "Was fehlt heute noch?", "¿Qué falta hoy todavía?"],
    ["f", "Frau Beck", "Ein Arzt. Die nächste Arztpraxis ist kilometerweit entfernt. Ein Haus hätten wir schon für ihn!", "Un médico. El consultorio más cercano queda a varios kilómetros. ¡Casa para él ya tendríamos!"],
  ], [
    ch("¿Qué fue lo primero que cerró?", ["El negocio", "La escuela", "La estación", "El consultorio"], "«Erst schloss der Laden»"),
    ch("¿A qué se refiere con «un cable»?", ["Al internet rápido", "A la electricidad", "Al teléfono", "A un puente"], "«Ohne schnelles Internet zieht niemand aufs Land»"),
    ch("¿Cuántas casas vacías había?", ["Catorce", "Cuarenta", "Cuatro", "Diez"], "«vierzehn leer stehende Häuser»"),
    ch("¿Cómo resolvieron la pelea por el festival?", ["Un día y hasta las once", "Lo prohibieron", "Lo mudaron", "Votaron en contra"], "«dauert einen Tag, und um elf ist Schluss»"),
    tf("El pueblo ya consiguió médico.", false, "«Was fehlt …?» – «Ein Arzt»"),
    tf("Hubo tensiones entre viejos y nuevos vecinos.", true, "«Gab es Streit …?» – «Natürlich»"),
  ]),
  "generationen-b2": listening("una discusión entre generaciones", "Seguir una discusión larga entre una jubilada y un joven.", "En un debate", "Una jubilada y un estudiante", [
    ["f", "Frau Aydin", "Ich habe vierzig Jahre gearbeitet, oft sechs Tage pro Woche. Und heute will jeder nur noch Freizeit.", "Yo trabajé cuarenta años, muchas veces seis días por semana. Y hoy todos quieren solo tiempo libre."],
    ["m", "Max", "Den Jungen wird oft mangelnder Fleiß vorgeworfen. Aber die Bedingungen sind andere als früher.", "A los jóvenes se les reprocha a menudo falta de esfuerzo. Pero las condiciones son otras que antes."],
    ["f", "Frau Aydin", "Inwiefern denn?", "¿En qué sentido?"],
    ["m", "Max", "Sie konnten sich mit dreißig eine Wohnung kaufen. Ich zahle die Hälfte meines Geldes für ein Zimmer.", "Usted pudo comprarse un departamento a los treinta. Yo gasto la mitad de mi plata en una habitación."],
    ["f", "Frau Aydin", "Das stimmt, das war leichter. Dafür hatten wir keinen Urlaub im Ausland.", "Es cierto, eso era más fácil. A cambio, no teníamos vacaciones en el exterior."],
    ["m", "Max", "Sehen Sie, man sollte nicht alle über einen Kamm scheren. Ich war auch noch nie im Ausland.", "¿Ve? No habría que meter a todos en la misma bolsa. Yo tampoco estuve nunca en el exterior."],
    ["f", "Frau Aydin", "Gut, das nehme ich zurück. Und wer bezahlt später Ihre Rente?", "Bueno, lo retiro. ¿Y quién va a pagar después su jubilación?"],
    ["m", "Max", "Das frage ich mich auch. Die Rente muss auch in Zukunft finanzierbar bleiben.", "Yo también me lo pregunto. Las jubilaciones tienen que seguir siendo financiables también en el futuro."],
    ["f", "Frau Aydin", "Da sind wir uns einig. Wissen Sie, was mich ärgert? Wenn mir jemand das Handy aus der Hand nimmt.", "En eso coincidimos. ¿Sabe qué me molesta? Cuando alguien me saca el celular de la mano."],
    ["m", "Max", "Statt es Ihnen in Ruhe zu erklären?", "¿En lugar de explicárselo con calma?"],
    ["f", "Frau Aydin", "Genau. Wir Älteren fühlen uns häufig nicht ernst genommen.", "Exacto. Los mayores solemos sentir que no nos toman en serio."],
    ["m", "Max", "Das geht mir bei der Arbeit genauso. Vielleicht haben wir mehr gemeinsam, als wir denken.", "A mí me pasa igual en el trabajo. Quizás tenemos más en común de lo que pensamos."],
  ], [
    ch("¿Cuánto gasta Max en su habitación?", ["La mitad de su dinero", "Un tercio", "Todo", "Casi nada"], "«die Hälfte meines Geldes»"),
    ch("¿Qué retira Frau Aydin?", ["Su comentario sobre los viajes de los jóvenes", "Su queja por la jubilación", "Su apoyo al debate", "Su crítica al celular"], "«Gut, das nehme ich zurück»"),
    ch("¿Qué le molesta a Frau Aydin?", ["Que le saquen el celular de la mano", "Que los jóvenes usen el celular", "Que no la llamen", "Que hablen rápido"], "«das Handy aus der Hand nimmt»"),
    ch("¿Qué descubren al final?", ["Que a ninguno de los dos lo toman en serio", "Que no pueden ponerse de acuerdo", "Que los dos odian su trabajo", "Que son parientes"], "«Das geht mir bei der Arbeit genauso»"),
    tf("Max viaja seguido al exterior.", false, "«noch nie im Ausland»"),
    tf("Coinciden en el tema de las jubilaciones.", true, "«Da sind wir uns einig»"),
  ]),
  "profisport-b2": listening("una entrevista a una exnadadora", "Seguir una entrevista larga sobre los costos del éxito.", "En un estudio", "Un periodista y una exdeportista", [
    ["m", "Herr Neumann", "Lea, mit achtzehn haben Sie aufgehört. Haben Sie es je bereut?", "Lea, usted dejó a los dieciocho. ¿Se arrepintió alguna vez?"],
    ["f", "Lea", "An manchen Tagen schon. Das Gefühl vor dem Start fehlt mir.", "Algunos días, sí. Extraño la sensación antes de la largada."],
    ["m", "Herr Neumann", "Was fehlt Ihnen nicht?", "¿Qué no extraña?"],
    ["f", "Lea", "Die Waage. Wir wurden jeden Morgen gewogen, vor allen anderen.", "La balanza. Nos pesaban todas las mañanas, delante de todos los demás."],
    ["m", "Herr Neumann", "Der Druck auf junge Talente ist also enorm.", "O sea que la presión sobre los jóvenes talentos es enorme."],
    ["f", "Lea", "Ja, und er kommt nicht nur vom Trainer. Im Profisport geht es längst ums große Geld.", "Sí, y no viene solo del entrenador. En el deporte profesional hace rato que se trata de mucha plata."],
    ["m", "Herr Neumann", "Haben Sie selbst viel verdient?", "¿Usted ganó mucho?"],
    ["f", "Lea", "Beim Schwimmen? Nein. Davon können die wenigsten leben.", "¿Con la natación? No. Muy pocos pueden vivir de eso."],
    ["m", "Herr Neumann", "Eine Kollegin von Ihnen wurde gesperrt. Wer dopt, betrügt die anderen Sportler, oder?", "A una compañera suya la suspendieron. Quien se dopa engaña a los demás deportistas, ¿no?"],
    ["f", "Lea", "Natürlich. Aber sie war sechzehn. Auch die Erwachsenen um sie herum trugen Verantwortung.", "Por supuesto. Pero tenía dieciséis años. Los adultos que la rodeaban también tenían responsabilidad."],
    ["m", "Herr Neumann", "Was sagen Sie den Kindern, die Sie heute unterrichten?", "¿Qué les dice a los chicos a los que hoy les enseña?"],
    ["f", "Lea", "Dass man auch als Letzter glücklich aus dem Wasser kommen darf.", "Que también se puede salir feliz del agua llegando último."],
  ], [
    ch("¿Qué extraña Lea?", ["La sensación antes de la largada", "Los viajes", "El dinero", "A su entrenador"], "«Das Gefühl vor dem Start»"),
    ch("¿Qué no extraña?", ["Que la pesaran delante de todos", "Entrenar temprano", "El agua fría", "Las entrevistas"], "«Die Waage»"),
    ch("¿Qué dice sobre ganar plata con la natación?", ["Muy pocos viven de eso", "Se gana muchísimo", "Todos viven de eso", "Está prohibido"], "«Davon können die wenigsten leben»"),
    ch("¿Cómo juzga el caso de su compañera?", ["Los adultos también tenían responsabilidad", "Fue solo culpa de ella", "El dopaje no es grave", "La suspensión fue un error"], "«Auch die Erwachsenen … trugen Verantwortung»"),
    tf("Lea nunca se arrepintió de haber dejado.", false, "«An manchen Tagen schon»"),
    tf("Hoy da clases a chicos.", true, "«den Kindern, die Sie heute unterrichten»"),
  ]),
};

const T: Record<string, Lesson> = {
  "viertagewoche-b2": thema("palabras de organización laboral", "🗂️", "Sumar palabras sobre organización del trabajo.", ["Estas palabras aparecen en debates sobre horarios laborales."], ["Organización laboral."], [
    w("die Arbeitsbelastung", "la carga de trabajo", "🏋️", "Die Arbeitsbelastung ist ungleich verteilt.", "La carga de trabajo está mal repartida."),
    w("der Krankenstand", "el ausentismo por enfermedad", "🤒", "Der Krankenstand ist im Winter besonders hoch.", "El ausentismo por enfermedad es especialmente alto en invierno."),
    w("der Arbeitsablauf", "el proceso de trabajo", "🔁", "Der Arbeitsablauf wurde stark vereinfacht.", "El proceso de trabajo se simplificó mucho."),
  ], [
    cz("Die ___ ist ungleich verteilt.", "La carga de trabajo está mal repartida.", ["Arbeitsbelastung", "Arbeitslosigkeit", "Arbeitserlaubnis", "Arbeitskleidung"], "Arbeitsbelastung", "«Belastung» = carga."),
    cz("Der ___ ist im Winter besonders hoch.", "El ausentismo por enfermedad es especialmente alto en invierno.", ["Krankenstand", "Arbeitsablauf", "Krankenwagen", "Umsatz"], "Krankenstand", "Cuánta gente falta por enfermedad."),
    { kind: "build", es: "El proceso de trabajo se simplificó mucho", answer: "Der Arbeitsablauf wurde stark vereinfacht", extra: ["Die", "werden", "schwach"] },
    { kind: "write", es: "Decí que la carga de trabajo está mal repartida.", references: ["Die Arbeitsbelastung ist ungleich verteilt", "Die Arbeitsbelastung ist schlecht verteilt"] },
    { kind: "dictation", de: "Der Krankenstand ist im Winter besonders hoch", es: "El ausentismo por enfermedad es especialmente alto en invierno" },
  ], "Un café rápido", "Dos jefes de equipo", [
    ["f", "Frau Beck", "Die Arbeitsbelastung ist ungleich verteilt. Mein Team kommt nicht mehr hinterher.", "La carga de trabajo está mal repartida. Mi equipo ya no da abasto."],
    ["m", "Herr Roth", "Bei uns war es ähnlich, bis der Arbeitsablauf stark vereinfacht wurde.", "A nosotros nos pasaba algo parecido, hasta que se simplificó mucho el proceso de trabajo."],
    ["f", "Frau Beck", "Und hat das geholfen?", "¿Y ayudó?"],
    ["m", "Herr Roth", "Ja, sogar der Krankenstand ist gesunken.", "Sí, hasta bajó el ausentismo por enfermedad."],
  ], [
    ch("¿Qué problema tiene el equipo de Frau Beck?", ["No da abasto", "Tiene poco trabajo", "Falta espacio", "Gana poco"], "«kommt nicht mehr hinterher»"),
    ch("¿Qué ayudó en el equipo de Herr Roth?", ["Simplificar el proceso", "Subir los sueldos", "Contratar un gerente", "Trabajar los sábados"], "«Arbeitsablauf stark vereinfacht»"),
    tf("En el equipo de Herr Roth falta más gente que antes.", false, "«der Krankenstand ist gesunken»"),
  ]),
  "landleben-b2": thema("palabras de la vida rural", "🚜", "Sumar palabras sobre el campo.", ["Estas palabras aparecen en artículos sobre zonas rurales."], ["Zonas rurales."], [
    w("die Landflucht", "el éxodo rural", "🏃", "Die Landflucht betrifft vor allem den Osten.", "El éxodo rural afecta sobre todo al este."),
    w("die Dorfgemeinschaft", "la comunidad del pueblo", "🏘️", "Die Dorfgemeinschaft hält fest zusammen.", "La comunidad del pueblo se mantiene muy unida."),
    w("der Pendler", "quien viaja a diario al trabajo", "🚆", "Jeder zweite Pendler fährt allein im Auto.", "Una de cada dos personas que viajan a diario al trabajo va sola en el auto."),
  ], [
    cz("Die ___ betrifft vor allem den Osten.", "El éxodo rural afecta sobre todo al este.", ["Landflucht", "Landschaft", "Landwirtschaft", "Landkarte"], "Landflucht", "«Flucht» = huida."),
    cz("Jeder zweite ___ fährt allein im Auto.", "Una de cada dos personas que viajan a diario al trabajo va sola en el auto.", ["Pendler", "Rentner", "Mieter", "Schüler"], "Pendler", "Va y viene, como un péndulo."),
    { kind: "build", es: "La comunidad del pueblo se mantiene muy unida", answer: "Die Dorfgemeinschaft hält fest zusammen", extra: ["halten", "Der", "auf"] },
    { kind: "write", es: "Decí que la comunidad del pueblo se mantiene muy unida.", references: ["Die Dorfgemeinschaft hält fest zusammen", "Die Dorfgemeinschaft hält zusammen"] },
    { kind: "dictation", de: "Jeder zweite Pendler fährt allein im Auto", es: "Una de cada dos personas que viajan a diario al trabajo va sola en el auto" },
  ], "En el tren regional", "Dos personas que viajan todos los días", [
    ["m", "Tom", "Jeder zweite Pendler fährt allein im Auto. Und wir stehen hier im vollen Zug.", "Una de cada dos personas que viajan a diario va sola en el auto. Y nosotros acá, parados en el tren lleno."],
    ["f", "Eva", "Warum ziehst du nicht in die Stadt?", "¿Por qué no te mudás a la ciudad?"],
    ["m", "Tom", "Wegen der Leute. Die Dorfgemeinschaft hält fest zusammen.", "Por la gente. La comunidad del pueblo se mantiene muy unida."],
    ["f", "Eva", "Dann bist du also nicht Teil der Landflucht.", "Entonces no sos parte del éxodo rural."],
    ["m", "Tom", "Nein, ich fliehe nur jeden Morgen und komme abends zurück.", "No, yo solo huyo todas las mañanas y vuelvo a la noche."],
  ], [
    ch("¿Por qué Tom no se muda a la ciudad?", ["Por la gente del pueblo", "Por el precio", "Por su trabajo", "Por el tren"], "«Wegen der Leute»"),
    ch("¿Cómo viaja Tom?", ["En tren", "En auto", "En bicicleta", "En colectivo"], "«im vollen Zug»"),
    tf("Tom trabaja en su pueblo.", false, "«ich fliehe nur jeden Morgen»"),
  ]),
  "generationen-b2": thema("palabras sobre generaciones", "👪", "Sumar palabras sobre jóvenes y mayores.", ["Estas palabras aparecen en debates sobre generaciones."], ["Generaciones."], [
    w("der Generationenkonflikt", "el conflicto generacional", "⚡", "Der Generationenkonflikt wird oft übertrieben.", "El conflicto generacional suele exagerarse."),
    w("die Lebenserfahrung", "la experiencia de vida", "🧓", "Lebenserfahrung lässt sich nicht googeln.", "La experiencia de vida no se puede buscar en internet."),
    w("der Nachwuchs", "la nueva generación, los relevos", "🌱", "In vielen Berufen fehlt der Nachwuchs.", "En muchas profesiones faltan relevos jóvenes."),
  ], [
    cz("In vielen Berufen fehlt der ___.", "En muchas profesiones faltan relevos jóvenes.", ["Nachwuchs", "Nachteil", "Nachbar", "Nachmittag"], "Nachwuchs", "«nachwachsen» = volver a crecer."),
    cz("Der ___ wird oft übertrieben.", "El conflicto generacional suele exagerarse.", ["Generationenkonflikt", "Generationswechsel", "Nachwuchs", "Unterricht"], "Generationenkonflikt", "Choque entre edades."),
    { kind: "build", es: "La experiencia de vida no se puede buscar en internet", answer: "Lebenserfahrung lässt sich nicht googeln", extra: ["lassen", "kein", "gegoogelt"] },
    { kind: "write", es: "Decí que en muchas profesiones faltan relevos jóvenes.", references: ["In vielen Berufen fehlt der Nachwuchs", "In vielen Berufen fehlt Nachwuchs"] },
    { kind: "dictation", de: "Der Generationenkonflikt wird oft übertrieben", es: "El conflicto generacional suele exagerarse" },
  ], "En el taller", "Un carpintero y una periodista", [
    ["f", "Frau Lenz", "Herr Neumann, in vielen Berufen fehlt der Nachwuchs. Bei Ihnen auch?", "Señor Neumann, en muchas profesiones faltan relevos jóvenes. ¿En la suya también?"],
    ["m", "Herr Neumann", "Nein, meine Auszubildende ist neunzehn und besser als ich.", "No, mi aprendiz tiene diecinueve años y es mejor que yo."],
    ["f", "Frau Lenz", "Streiten Sie sich nie?", "¿No se pelean nunca?"],
    ["m", "Herr Neumann", "Doch, über die Musik. Aber der Generationenkonflikt wird oft übertrieben.", "Sí, por la música. Pero el conflicto generacional suele exagerarse."],
  ], [
    ch("¿Qué dice Herr Neumann de su aprendiz?", ["Que es mejor que él", "Que llega tarde", "Que le falta experiencia", "Que quiere irse"], "«besser als ich»"),
    ch("¿Por qué se pelean?", ["Por la música", "Por el sueldo", "Por el horario", "Por las herramientas"], "«über die Musik»"),
    tf("A Herr Neumann le falta gente joven en el taller.", false, "«Nein, meine Auszubildende …»"),
  ]),
  "profisport-b2": thema("palabras del negocio deportivo", "📺", "Sumar palabras sobre la economía del deporte.", ["Estas palabras aparecen en noticias sobre deporte."], ["Negocio deportivo."], [
    w("der Sponsor", "el patrocinador", "🤝", "Der Sponsor verlangt mehr Werbung.", "El patrocinador exige más publicidad."),
    w("die Übertragung", "la transmisión", "📺", "Die Übertragung beginnt um halb neun.", "La transmisión empieza a las ocho y media."),
    w("die Fernsehrechte", "los derechos de televisación", "🏷️", "Die Fernsehrechte bringen dem Verein Millionen.", "Los derechos de televisación le dejan millones al club."),
  ], [
    cz("Der ___ verlangt mehr Werbung.", "El patrocinador exige más publicidad.", ["Sponsor", "Trainer", "Zuschauer", "Spieler"], "Sponsor", "Paga a cambio de publicidad."),
    cz("Die ___ beginnt um halb neun.", "La transmisión empieza a las ocho y media.", ["Übertragung", "Überraschung", "Überstunde", "Übersetzung"], "Übertragung", "Por tele o por internet."),
    { kind: "build", es: "Los derechos de televisación le dejan millones al club", answer: "Die Fernsehrechte bringen dem Verein Millionen", extra: ["den", "bringt", "Das"] },
    { kind: "write", es: "Decí que la transmisión empieza a las ocho y media.", references: ["Die Übertragung beginnt um halb neun", "Die Übertragung fängt um halb neun an"] },
    { kind: "dictation", de: "Der Sponsor verlangt mehr Werbung", es: "El patrocinador exige más publicidad" },
  ], "En las oficinas del club", "Una directiva y un hincha", [
    ["m", "Herr Said", "Warum heißt unser Stadion jetzt wie eine Versicherung?", "¿Por qué ahora nuestro estadio se llama como una aseguradora?"],
    ["f", "Frau Aydin", "Der Sponsor verlangt mehr Werbung. Dafür bezahlt er das neue Dach.", "El patrocinador exige más publicidad. A cambio, paga el techo nuevo."],
    ["m", "Herr Said", "Und das Spiel am Montag um halb neun?", "¿Y el partido del lunes a las ocho y media?"],
    ["f", "Frau Aydin", "Das liegt an der Übertragung. Die Fernsehrechte bringen dem Verein Millionen.", "Es por la transmisión. Los derechos de televisación le dejan millones al club."],
    ["m", "Herr Said", "Und meine Kinder müssen dann schon schlafen.", "Y a esa hora mis hijos ya tienen que dormir."],
  ], [
    ch("¿Qué paga el patrocinador?", ["El techo nuevo", "Las entradas", "Los sueldos", "La cena"], "«bezahlt er das neue Dach»"),
    ch("¿Por qué el partido es un lunes a esa hora?", ["Por la transmisión", "Por el clima", "Por las vacaciones", "Por el árbitro"], "«Das liegt an der Übertragung»"),
    tf("El horario les viene bien a los hijos de Herr Said.", false, "«müssen dann schon schlafen»"),
  ]),
};

const F = {
  "viertagewoche-b2": { prompt: "Escribí un mail formal a la dirección de tu empresa proponiendo probar la semana de cuatro días: ventajas, objeciones posibles, cómo se organizaría y un plazo de prueba.", focus: ["Immer mehr Firmen testen … / Weniger Arbeitszeit bedeutet nicht automatisch …", "Bei vollem Lohnausgleich … / Nicht jede Branche kann darauf umstellen", "Entscheidend ist, wie … / Ich schlage vor, …"], minSentences: 7 },
  "landleben-b2": { prompt: "Escribí un artículo sobre la vida en el campo: por qué se va la gente, qué ventajas tiene, qué falta y qué propondrías para atraer habitantes.", focus: ["Viele junge Leute kehren dem Dorf den Rücken", "Ohne … zieht niemand aufs Land / Auf dem Land kennt jeder jeden", "Leer stehende Häuser könnten … werden / Inzwischen zieht es …"], minSentences: 7 },
  "generationen-b2": { prompt: "Escribí un comentario sobre jóvenes y mayores: qué prejuicios hay de cada lado, un ejemplo propio y qué ayudaría a entenderse.", focus: ["Jede Generation hält sich für … / Den Jungen wird … vorgeworfen", "Die Älteren fühlen sich … / Man sollte nicht alle über einen Kamm scheren", "Beide Seiten könnten voneinander profitieren, wenn …"], minSentences: 7 },
  "profisport-b2": { prompt: "Escribí tu opinión sobre el dinero en el deporte profesional: sueldos, entradas, presión, dopaje y qué cambiarías.", focus: ["Im Profisport geht es längst ums … / Die Gehälter stehen in keinem Verhältnis zu …", "Viele Fans können sich … nicht mehr leisten / Der Druck auf …", "Wer dopt, … / Bekannte Sportler haben eine Vorbildfunktion"], minSentences: 7 },
};

export const PACK_LEBEN_44: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
