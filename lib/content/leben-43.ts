// B1: tándem de idiomas, convivir, ir a una boda, una huerta propia.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("tandem-b1", "Tándem de idiomas", "🗣️", "B1", "Organizar un intercambio y hablar de cómo aprendés.", [
    lesson("b1-td-partner", "Vos me enseñás, yo te enseño", "Acordar reglas para el intercambio y salir del paso cuando te trabás.", "🔁", [
      v("Ich suche jemanden für ein Sprachtandem.", "Busco a alguien para un tándem de idiomas.", "🔎", "Ich suche jemanden für ein Sprachtandem. Ich biete Spanisch an.", "Busco a alguien para un tándem de idiomas. Ofrezco español."),
      v("Wir treffen uns einmal pro Woche im Café.", "Nos encontramos una vez por semana en el café.", "☕", "Wir treffen uns einmal pro Woche im Café. Meistens am Mittwoch.", "Nos encontramos una vez por semana en el café. Generalmente los miércoles."),
      v("Die erste halbe Stunde sprechen wir nur Deutsch.", "La primera media hora hablamos solo alemán.", "⏱️", "Die erste halbe Stunde sprechen wir nur Deutsch. Danach wechseln wir.", "La primera media hora hablamos solo alemán. Después cambiamos."),
      v("Bitte verbessere mich, wenn ich Fehler mache.", "Por favor, corregime cuando cometa errores.", "✏️", "Bitte verbessere mich, wenn ich Fehler mache. Nur so lerne ich etwas.", "Por favor, corregime cuando cometa errores. Solo así aprendo algo."),
      v("Mir fällt das Wort gerade nicht ein.", "Ahora no me sale la palabra.", "💭", "Mir fällt das Wort gerade nicht ein. Wie heißt das auf Deutsch?", "Ahora no me sale la palabra. ¿Cómo se dice en alemán?", "«einfallen» + dativo: algo «me cae» en la cabeza."),
      v("Ich traue mich nicht, einfach loszureden.", "No me animo a largarme a hablar.", "😳", "Ich traue mich nicht, einfach loszureden. Ich denke zu viel nach.", "No me animo a largarme a hablar. Pienso demasiado."),
    ], [
      cz("Ich suche ___ für ein Sprachtandem.", "Busco a alguien para un tándem de idiomas.", ["jemanden", "jemand", "jemandem", "niemanden"], "jemanden", "«suchen» + acusativo."),
      cz("Bitte verbessere mich, ___ ich Fehler mache.", "Por favor, corregime cuando cometa errores.", ["wenn", "als", "ob", "damit"], "wenn", "Algo que se repite: «wenn»."),
      cz("___ fällt das Wort gerade nicht ein.", "Ahora no me sale la palabra.", ["Mir", "Mich", "Ich", "Mein"], "Mir", "«einfallen» + dativo."),
      cz("Ich traue mich nicht, einfach ___.", "No me animo a largarme a hablar.", ["loszureden", "losreden", "losgeredet", "zu losreden"], "loszureden", "En los verbos separables, «zu» va en el medio."),
      { kind: "build", es: "Nos encontramos una vez por semana en el café", answer: "Wir treffen uns einmal pro Woche im Café", extra: ["sich", "trifft", "Monat"] },
      { kind: "write", es: "Decí que ahora no te sale la palabra.", references: ["Mir fällt das Wort gerade nicht ein", "Das Wort fällt mir gerade nicht ein"] },
      { kind: "dictation", de: "Die erste halbe Stunde sprechen wir nur Deutsch", es: "La primera media hora hablamos solo alemán" },
      { kind: "speak", de: "Bitte verbessere mich, wenn ich Fehler mache", es: "Por favor, corregime cuando cometa errores" },
    ], "El primer encuentro", "Dos desconocidos arman un tándem", [
      ["m", "Pablo", "Hallo, bist du Lea? Du suchst jemanden für ein Sprachtandem, oder?", "Hola, ¿vos sos Lea? Buscás a alguien para un tándem de idiomas, ¿no?"],
      ["f", "Lea", "Ja, genau! Wie wäre es so: Die erste halbe Stunde sprechen wir nur Deutsch, dann nur Spanisch.", "¡Sí, exacto! ¿Qué te parece así?: la primera media hora hablamos solo alemán, después solo español."],
      ["m", "Pablo", "Gut. Bitte verbessere mich, wenn ich Fehler mache. Ich bin manchmal etwas … Mir fällt das Wort gerade nicht ein.", "Bien. Por favor, corregime cuando cometa errores. A veces soy un poco… Ahora no me sale la palabra."],
      ["f", "Lea", "Schüchtern?", "¿Tímido?"],
      ["m", "Pablo", "Ja! Ich traue mich nicht, einfach loszureden.", "¡Sí! No me animo a largarme a hablar."],
      ["f", "Lea", "Das machst du doch schon die ganze Zeit!", "¡Pero si lo estás haciendo todo el tiempo!"],
    ], [
      ch("¿Cómo dividen el tiempo?", ["Media hora por idioma", "Un día por idioma", "Solo alemán", "Mezclan los dos idiomas"], "«Die erste halbe Stunde … nur Deutsch, dann nur Spanisch»"),
      ch("¿Qué palabra no le salía a Pablo?", ["Tímido", "Cansado", "Contento", "Lento"], "«Schüchtern?» – «Ja!»"),
      tf("Lea cree que Pablo habla bien sin darse cuenta.", true, "«Das machst du doch schon die ganze Zeit!»"),
    ], ["Cuando no te sale una palabra, ganá tiempo con frases como «Mir fällt das Wort gerade nicht ein» o «Wie sagt man …?»: es mejor que quedarte callado."], []),
  ], "Sos el/la compañero/a de tándem alemán/a del usuario. Tuteás (du). Es el primer encuentro: acordás horarios, reglas y temas, y lo ayudás cuando no le sale una palabra.", "Hi! Schön, dich kennenzulernen. Wie lange lernst du schon Deutsch?", "¡Hola! Qué lindo conocerte. ¿Hace cuánto que estudiás alemán?"),

  unit("wg-b1", "Compartir departamento", "🏘️", "B1", "Presentarte en una entrevista y resolver roces de convivencia.", [
    lesson("b1-wg-regeln", "Reglas para vivir juntos", "Explicar qué te molesta y acordar una regla.", "🧽", [
      v("Wir haben ein Zimmer in der WG frei.", "Tenemos una habitación libre en el departamento compartido.", "🚪", "Wir haben ein Zimmer in der WG frei. Du könntest im Mai einziehen.", "Tenemos una habitación libre en el departamento compartido. Podrías mudarte en mayo."),
      v("Wir teilen uns die Miete und die Nebenkosten.", "Compartimos el alquiler y las expensas.", "💶", "Wir teilen uns die Miete und die Nebenkosten. Jeder zahlt gleich viel.", "Compartimos el alquiler y las expensas. Cada uno paga lo mismo."),
      v("Jeder ist abwechselnd mit dem Putzen dran.", "Nos turnamos para limpiar.", "🧹", "Jeder ist abwechselnd mit dem Putzen dran. Diese Woche bist du dran.", "Nos turnamos para limpiar. Esta semana te toca a vos.", "«dran sein» = tocarle a uno el turno."),
      v("Mich stört, dass das Geschirr immer herumsteht.", "Me molesta que los platos queden siempre por ahí.", "🍽️", "Mich stört, dass das Geschirr immer herumsteht. Die Küche ist nie sauber.", "Me molesta que los platos queden siempre por ahí. La cocina nunca está limpia."),
      v("Können wir uns auf eine Regel einigen?", "¿Podemos ponernos de acuerdo en una regla?", "🤝", "Können wir uns auf eine Regel einigen? Dann gibt es keinen Streit mehr.", "¿Podemos ponernos de acuerdo en una regla? Así no hay más peleas."),
      v("Mir ist wichtig, dass man Rücksicht nimmt.", "Para mí es importante que seamos considerados.", "🤫", "Mir ist wichtig, dass man Rücksicht nimmt. Ich muss früh aufstehen.", "Para mí es importante que seamos considerados. Tengo que levantarme temprano."),
    ], [
      cz("Jeder ist abwechselnd mit dem Putzen ___.", "Nos turnamos para limpiar.", ["dran", "drin", "daran", "darauf"], "dran", "«dran sein» = tocarle a uno."),
      cz("Mich stört, ___ das Geschirr immer herumsteht.", "Me molesta que los platos queden siempre por ahí.", ["dass", "das", "weil", "wenn"], "dass", "Conjunción «dass», con doble s."),
      cz("Können wir uns ___ eine Regel einigen?", "¿Podemos ponernos de acuerdo en una regla?", ["auf", "über", "für", "um"], "auf", "«sich einigen auf» + acusativo."),
      cz("Mir ist wichtig, dass man Rücksicht ___.", "Para mí es importante que seamos considerados.", ["nimmt", "macht", "gibt", "hält"], "nimmt", "«Rücksicht nehmen», expresión fija."),
      { kind: "build", es: "Compartimos el alquiler y las expensas", answer: "Wir teilen uns die Miete und die Nebenkosten", extra: ["teilt", "sich", "mit"] },
      { kind: "write", es: "Preguntá si pueden ponerse de acuerdo en una regla.", references: ["Können wir uns auf eine Regel einigen", "Könnten wir uns auf eine Regel einigen"] },
      { kind: "dictation", de: "Mir ist wichtig, dass man Rücksicht nimmt", es: "Para mí es importante que seamos considerados" },
      { kind: "speak", de: "Mich stört, dass das Geschirr immer herumsteht", es: "Me molesta que los platos queden siempre por ahí" },
    ], "Reunión en la cocina", "Dos compañeros de departamento", [
      ["f", "Eva", "Jan, hast du kurz Zeit? Mich stört, dass das Geschirr immer herumsteht.", "Jan, ¿tenés un minuto? Me molesta que los platos queden siempre por ahí."],
      ["m", "Jan", "Tut mir leid, diese Woche war viel los. Aber deine Musik ist nachts auch ziemlich laut.", "Perdón, fue una semana complicada. Pero tu música a la noche también está bastante fuerte."],
      ["f", "Eva", "Stimmt, das ist nicht fair. Können wir uns auf eine Regel einigen?", "Es cierto, no es justo. ¿Podemos ponernos de acuerdo en una regla?"],
      ["m", "Jan", "Ja: Ich spüle jeden Abend, und ab zehn Uhr ist es leise.", "Sí: yo lavo todas las noches, y desde las diez hay silencio."],
    ], [
      ch("¿Qué le molesta a Eva?", ["Los platos sucios", "La música", "El alquiler", "Las visitas"], "«das Geschirr immer herumsteht»"),
      ch("¿Qué le molesta a Jan?", ["La música a la noche", "El desorden", "El frío", "El olor a comida"], "«deine Musik ist nachts auch ziemlich laut»"),
      tf("Terminan peleados.", false, "«Ja: Ich spüle jeden Abend …»"),
    ], ["Para quejarte sin acusar, hablá de vos: «Mich stört, dass …» suena mejor que «Du machst nie …»."], []),
  ], "Sos un/a compañero/a de un departamento compartido alemán y entrevistás al usuario, que quiere la habitación libre. Tuteás (du). Preguntás por sus costumbres, la limpieza, el ruido y qué le importa en la convivencia.", "Hi, komm rein! Hast du schon mal in einer WG gewohnt?", "¡Hola, pasá! ¿Ya viviste alguna vez en un departamento compartido?"),

  unit("hochzeit-b1", "Invitado a una boda", "💒", "B1", "Preguntar por la ropa y el regalo, y dar un brindis.", [
    lesson("b1-ho-feier", "La boda de una amiga", "Preparar tu parte en la fiesta y brindar por los novios.", "🥂", [
      v("Wir sind zur Hochzeit einer Freundin eingeladen.", "Estamos invitados a la boda de una amiga.", "💌", "Wir sind zur Hochzeit einer Freundin eingeladen. Sie heiratet im Juni.", "Estamos invitados a la boda de una amiga. Se casa en junio."),
      v("Was soll ich zu der Feier anziehen?", "¿Qué me pongo para la fiesta?", "👗", "Was soll ich zu der Feier anziehen? In der Einladung steht nichts.", "¿Qué me pongo para la fiesta? En la invitación no dice nada."),
      v("Statt Geschenken wünscht sich das Paar Geld.", "En lugar de regalos, la pareja prefiere dinero.", "✉️", "Statt Geschenken wünscht sich das Paar Geld. Sie sparen für eine Reise.", "En lugar de regalos, la pareja prefiere dinero. Ahorran para un viaje."),
      v("Ich habe versprochen, eine Rede zu halten.", "Prometí dar un discurso.", "🎤", "Ich habe versprochen, eine Rede zu halten. Jetzt bin ich nervös.", "Prometí dar un discurso. Ahora estoy nervioso.", "«eine Rede halten» = dar un discurso."),
      v("Das Brautpaar kennt sich schon seit der Schule.", "Los novios se conocen desde la escuela.", "🏫", "Das Brautpaar kennt sich schon seit der Schule. Damals mochten sie sich nicht.", "Los novios se conocen desde la escuela. En esa época no se caían bien."),
      v("Lasst uns auf das Brautpaar anstoßen!", "¡Brindemos por los novios!", "🥂", "Lasst uns auf das Brautpaar anstoßen! Alles Gute für euch beide!", "¡Brindemos por los novios! ¡Lo mejor para los dos!"),
    ], [
      cz("Wir sind zur Hochzeit ___ Freundin eingeladen.", "Estamos invitados a la boda de una amiga.", ["einer", "eine", "einem", "eines"], "einer", "Genitivo femenino: de una."),
      cz("___ Geschenken wünscht sich das Paar Geld.", "En lugar de regalos, la pareja prefiere dinero.", ["Statt", "Trotz", "Wegen", "Außer"], "Statt", "En lugar de."),
      cz("Ich habe versprochen, eine Rede zu ___.", "Prometí dar un discurso.", ["halten", "machen", "sagen", "geben"], "halten", "«eine Rede halten»."),
      cz("Lasst uns ___ das Brautpaar anstoßen!", "¡Brindemos por los novios!", ["auf", "für", "mit", "über"], "auf", "«anstoßen auf» + acusativo."),
      { kind: "build", es: "¿Qué me pongo para la fiesta?", answer: "Was soll ich zu der Feier anziehen", extra: ["sollen", "die", "ausziehen"] },
      { kind: "write", es: "Decí que prometiste dar un discurso.", references: ["Ich habe versprochen, eine Rede zu halten", "Ich habe versprochen, dass ich eine Rede halte"] },
      { kind: "dictation", de: "Das Brautpaar kennt sich schon seit der Schule", es: "Los novios se conocen desde la escuela" },
      { kind: "speak", de: "Lasst uns auf das Brautpaar anstoßen", es: "¡Brindemos por los novios!" },
    ], "Una semana antes", "Una pareja se prepara para la boda", [
      ["f", "Lea", "Was soll ich zu der Feier anziehen? Das rote Kleid?", "¿Qué me pongo para la fiesta? ¿El vestido rojo?"],
      ["m", "Tom", "Ja, das steht dir gut. Haben wir schon ein Geschenk?", "Sí, te queda bien. ¿Ya tenemos un regalo?"],
      ["f", "Lea", "Statt Geschenken wünscht sich das Paar Geld. Wie läuft es mit deiner Rede?", "En lugar de regalos, la pareja prefiere dinero. ¿Cómo va tu discurso?"],
      ["m", "Tom", "Erinnere mich nicht daran! Ich habe erst einen Satz.", "¡No me lo recuerdes! Recién tengo una oración."],
    ], [
      ch("¿Qué se va a poner Lea?", ["El vestido rojo", "Un vestido negro", "Un traje", "Un jean"], "«Das rote Kleid?» – «Ja»"),
      ch("¿Qué prefiere la pareja?", ["Dinero", "Un viaje sorpresa", "Muebles", "Flores"], "«wünscht sich das Paar Geld»"),
      tf("Tom ya terminó el discurso.", false, "«Ich habe erst einen Satz»"),
    ], ["En una boda alemana no se va de blanco. Regalar plata es común, y suele entregarse en un sobre o en algo armado a mano."], []),
  ], "Sos un/a amigo/a alemán/a que también va a la boda. Tuteás (du). Hablás con el usuario sobre la ropa, el regalo, los novios y el discurso, y le pedís que practique un brindis.", "Hey! Freust du dich schon auf die Hochzeit?", "¡Hola! ¿Tenés ganas de que llegue la boda?"),

  unit("garten-b1", "Una huerta propia", "🍅", "B1", "Contar qué cultivás, qué sale mal y qué te da.", [
    lesson("b1-ga-tomaten", "Del balcón a la huerta", "Explicar tareas de la huerta con pasiva y hablar de resultados.", "🌱", [
      v("Wir haben einen kleinen Garten gemietet.", "Alquilamos una huerta chica.", "🏡", "Wir haben einen kleinen Garten gemietet. Er liegt am Stadtrand.", "Alquilamos una huerta chica. Está en las afueras de la ciudad."),
      v("Dieses Jahr wollen wir Tomaten anbauen.", "Este año queremos cultivar tomates.", "🍅", "Dieses Jahr wollen wir Tomaten anbauen. Letztes Jahr hatten wir nur Salat.", "Este año queremos cultivar tomates. El año pasado solo tuvimos lechuga."),
      v("Die Pflanzen müssen regelmäßig gegossen werden.", "Hay que regar las plantas con regularidad.", "💧", "Die Pflanzen müssen regelmäßig gegossen werden. Am besten am Abend.", "Hay que regar las plantas con regularidad. Lo mejor es a la noche."),
      v("Es hat seit Wochen nicht geregnet.", "Hace semanas que no llueve.", "☀️", "Es hat seit Wochen nicht geregnet. Der Boden ist ganz trocken.", "Hace semanas que no llueve. El suelo está totalmente seco."),
      v("Im Herbst können wir endlich ernten.", "En otoño por fin podemos cosechar.", "🧺", "Im Herbst können wir endlich ernten. Darauf freue ich mich.", "En otoño por fin podemos cosechar. Tengo muchas ganas."),
      v("Bei der Gartenarbeit kann ich gut abschalten.", "Trabajando en la huerta me desconecto bien.", "😌", "Bei der Gartenarbeit kann ich gut abschalten. Ich denke dann nicht ans Büro.", "Trabajando en la huerta me desconecto bien. Ahí no pienso en la oficina."),
    ], [
      cz("Dieses Jahr wollen wir Tomaten ___.", "Este año queremos cultivar tomates.", ["anbauen", "einbauen", "umbauen", "abbauen"], "anbauen", "«anbauen» = cultivar."),
      cz("Die Pflanzen müssen regelmäßig ___ werden.", "Hay que regar las plantas con regularidad.", ["gegossen", "gießen", "gegessen", "gießt"], "gegossen", "Pasiva con modal: participio + «werden»."),
      cz("Es hat ___ Wochen nicht geregnet.", "Hace semanas que no llueve.", ["seit", "vor", "ab", "für"], "seit", "Desde hace: «seit» + dativo."),
      cz("Bei der Gartenarbeit kann ich gut ___.", "Trabajando en la huerta me desconecto bien.", ["abschalten", "einschalten", "abschließen", "anhalten"], "abschalten", "Desconectar la cabeza."),
      { kind: "build", es: "En otoño por fin podemos cosechar", answer: "Im Herbst können wir endlich ernten", extra: ["Am", "kann", "geerntet"] },
      { kind: "write", es: "Decí que hay que regar las plantas con regularidad.", references: ["Die Pflanzen müssen regelmäßig gegossen werden", "Man muss die Pflanzen regelmäßig gießen"] },
      { kind: "dictation", de: "Es hat seit Wochen nicht geregnet", es: "Hace semanas que no llueve" },
      { kind: "speak", de: "Dieses Jahr wollen wir Tomaten anbauen", es: "Este año queremos cultivar tomates" },
    ], "Por encima de la cerca", "Dos vecinos de huerta", [
      ["f", "Frau Beck", "Ihre Tomaten sehen toll aus, Herr Said! Meine sind ganz klein.", "¡Sus tomates tienen un aspecto genial, señor Said! Los míos están chiquitos."],
      ["m", "Herr Said", "Danke. Die Pflanzen müssen regelmäßig gegossen werden. Es hat seit Wochen nicht geregnet.", "Gracias. Hay que regar las plantas con regularidad. Hace semanas que no llueve."],
      ["f", "Frau Beck", "Ich habe leider nur am Wochenende Zeit.", "Lamentablemente solo tengo tiempo los fines de semana."],
      ["m", "Herr Said", "Dann gieße ich unter der Woche für Sie mit. Dafür bekomme ich ein paar Äpfel, ja?", "Entonces entre semana riego también lo suyo. A cambio me da unas manzanas, ¿sí?"],
    ], [
      ch("¿Por qué están chicos los tomates de Frau Beck?", ["Les falta agua", "Hace demasiado frío", "Los plantó tarde", "Se los comieron"], "«regelmäßig gegossen», «nur am Wochenende Zeit»"),
      ch("¿Qué quiere Herr Said a cambio?", ["Manzanas", "Tomates", "Dinero", "Nada"], "«ein paar Äpfel»"),
      tf("Llovió mucho en las últimas semanas.", false, "«seit Wochen nicht geregnet»"),
    ], ["En muchas ciudades alemanas se alquilan huertas chicas en predios comunes, con reglas propias y a menudo con lista de espera."], []),
  ], "Sos un/a vecino/a alemán/a de la huerta de al lado. Tratás de usted. Charlás con el usuario sobre qué cultiva, los problemas del verano y cómo ayudarse.", "Guten Tag! Was bauen Sie dieses Jahr an?", "¡Buen día! ¿Qué cultiva este año?"),
];

const R: Record<string, Lesson> = {
  "tandem-b1": reading("Ein Zettel an der Wand", "Leer sobre cómo empezó un tándem.", [], [], "Pablo und Lea",
    ["In der Bibliothek hing ein Zettel: «Ich suche jemanden für ein Sprachtandem. Biete Deutsch, suche Spanisch.» Pablo hat sofort angerufen, obwohl er Angst vor dem Telefonieren hatte. Seitdem trifft er sich einmal pro Woche mit Lea im Café.", "Am Anfang traute er sich nicht, einfach loszureden. Lea hat ihm einen Trick gezeigt: Wenn ihm ein Wort nicht einfällt, erklärt er es mit anderen Worten. Nach drei Monaten macht Pablo immer noch Fehler, aber er spricht viel schneller. Und Lea kann jetzt auf Spanisch einen Witz erzählen."],
    ["En la biblioteca había un papel colgado: «Busco a alguien para un tándem de idiomas. Ofrezco alemán, busco español». Pablo llamó enseguida, aunque le daba miedo hablar por teléfono. Desde entonces se encuentra una vez por semana con Lea en el café.", "Al principio no se animaba a largarse a hablar. Lea le mostró un truco: cuando no le sale una palabra, la explica con otras. Después de tres meses, Pablo sigue cometiendo errores, pero habla mucho más rápido. Y Lea ya puede contar un chiste en español."],
    [ch("¿Dónde encontró Pablo el aviso?", ["En la biblioteca", "En internet", "En el café", "En la universidad"], "«In der Bibliothek hing ein Zettel»"),
     ch("¿Qué truco le mostró Lea?", ["Explicar la palabra con otras", "Usar el diccionario", "Hablar en español", "Quedarse callado"], "«erklärt er es mit anderen Worten»"),
     ch("¿Qué sabe hacer ahora Lea?", ["Contar un chiste en español", "Cocinar una receta", "Escribir una carta", "Cantar en español"], "«auf Spanisch einen Witz erzählen»"),
     tf("A Pablo le encanta hablar por teléfono.", false, "«Angst vor dem Telefonieren»"),
     tf("Se ven una vez por semana.", true, "«einmal pro Woche»"),
     tf("Pablo ya no comete errores.", false, "«macht Pablo immer noch Fehler»")]),
  "wg-b1": reading("Vier Leute, eine Küche", "Leer sobre un conflicto de convivencia.", [], [], "Die Regel am Kühlschrank",
    ["In der WG von Eva wohnen vier Personen. Sie teilen sich die Miete und die Nebenkosten, und jeder ist abwechselnd mit dem Putzen dran. Lange hat das gut geklappt. Dann blieb das Geschirr immer öfter stehen, und keiner wollte es gewesen sein.", "Eines Abends hat Eva alle an den Tisch gebeten. Sie sagte ganz ruhig: «Mich stört, dass wir nicht darüber reden.» Nach einer Stunde haben sie sich auf eine einfache Regel geeinigt: Wer abends als Letzter isst, spült alles. Der Zettel hängt noch heute am Kühlschrank. Seitdem essen alle erstaunlich früh."],
    ["En el departamento compartido de Eva viven cuatro personas. Comparten el alquiler y las expensas, y se turnan para limpiar. Durante mucho tiempo funcionó bien. Después los platos quedaban cada vez más seguido sin lavar, y nadie se hacía cargo.", "Una noche, Eva les pidió a todos que se sentaran a la mesa. Dijo con mucha calma: «Me molesta que no hablemos del tema». Después de una hora se pusieron de acuerdo en una regla simple: el último que come a la noche lava todo. El papel sigue colgado en la heladera. Desde entonces, todos comen sorprendentemente temprano."],
    [ch("¿Cuántas personas viven ahí?", ["Cuatro", "Dos", "Tres", "Cinco"], "«wohnen vier Personen»"),
     ch("¿Qué dice Eva que le molesta?", ["Que no hablen del tema", "El ruido", "El precio del alquiler", "Las visitas"], "«dass wir nicht darüber reden»"),
     ch("¿Cuál es la nueva regla?", ["El último en comer lava todo", "Cada uno lava lo suyo", "Eva lava siempre", "Usar platos de papel"], "«Wer abends als Letzter isst, spült alles»"),
     tf("Eva gritó durante la reunión.", false, "«Sie sagte ganz ruhig»"),
     tf("La regla está escrita en la heladera.", true, "«hängt noch heute am Kühlschrank»"),
     tf("Desde la regla, todos comen más tarde.", false, "«essen alle erstaunlich früh»")]),
  "hochzeit-b1": reading("Die kürzeste Rede", "Leer sobre un discurso de boda.", [], [], "Tom und das Mikrofon",
    ["Tom war zur Hochzeit seiner besten Freundin eingeladen und hatte versprochen, eine Rede zu halten. Drei Wochen lang schrieb er jeden Abend, und am Ende hatte er zwölf Seiten. In der Nacht vor dem Fest konnte er nicht schlafen.", "Als er vor den Gästen stand, merkte er, dass der Text noch zu Hause lag. Es wurde still. Tom sah das Brautpaar an und sagte: «Ihr kennt euch seit der Schule. Damals habt ihr euch jeden Tag gestritten. Zum Glück habt ihr nie damit aufgehört, miteinander zu reden. Lasst uns auf euch anstoßen!» Alle lachten und klatschten. Später sagte die Braut: «Das war die beste Rede des Abends.»"],
    ["Tom estaba invitado a la boda de su mejor amiga y había prometido dar un discurso. Durante tres semanas escribió todas las noches, y al final tenía doce páginas. La noche antes de la fiesta no pudo dormir.", "Cuando estaba parado frente a los invitados, se dio cuenta de que el texto había quedado en casa. Se hizo silencio. Tom miró a los novios y dijo: «Ustedes se conocen desde la escuela. En esa época se peleaban todos los días. Por suerte nunca dejaron de hablarse. ¡Brindemos por ustedes!». Todos se rieron y aplaudieron. Más tarde la novia dijo: «Fue el mejor discurso de la noche»."],
    [ch("¿Cuántas páginas había escrito Tom?", ["Doce", "Tres", "Dos", "Veinte"], "«zwölf Seiten»"),
     ch("¿Qué pasó con el texto?", ["Quedó en su casa", "Se mojó", "Lo perdió en el tren", "Se lo robaron"], "«der Text noch zu Hause lag»"),
     ch("¿Cómo se llevaban los novios en la escuela?", ["Se peleaban", "Eran novios", "No se conocían", "Eran hermanos"], "«jeden Tag gestritten»"),
     tf("Tom durmió bien antes de la fiesta.", false, "«konnte er nicht schlafen»"),
     tf("Tom no dijo nada y se fue.", false, "«Lasst uns auf euch anstoßen!»"),
     tf("A la novia le gustó el discurso.", true, "«die beste Rede des Abends»")]),
  "garten-b1": reading("Zu viele Zucchini", "Leer sobre el primer año de una huerta.", [], [], "Ein Jahr im Garten",
    ["Im März haben Frau Lenz und ihr Mann einen kleinen Garten gemietet. Sie wollten Tomaten anbauen, hatten aber keine Erfahrung. Im Juni war es heiß, und es regnete wochenlang nicht. Die Pflanzen mussten jeden Abend gegossen werden, auch nach einem langen Arbeitstag.", "Die Tomaten sind trotzdem kaputtgegangen. Die Zucchini dagegen wuchsen und wuchsen. Im Herbst konnten sie endlich ernten: über vierzig Stück! Die Nachbarn machen inzwischen die Tür nicht mehr auf, wenn Frau Lenz mit einem Korb kommt. Nächstes Jahr will sie es wieder versuchen, denn bei der Gartenarbeit kann sie gut abschalten."],
    ["En marzo, la señora Lenz y su marido alquilaron una huerta chica. Querían cultivar tomates, pero no tenían experiencia. En junio hizo calor y no llovió durante semanas. Había que regar las plantas todas las noches, incluso después de un día largo de trabajo.", "Aun así, los tomates se echaron a perder. Los zapallitos, en cambio, crecían y crecían. En otoño por fin pudieron cosechar: ¡más de cuarenta! Los vecinos ya no abren la puerta cuando la señora Lenz llega con una canasta. El año que viene quiere intentarlo de nuevo, porque trabajando en la huerta se desconecta bien."],
    [ch("¿Qué querían cultivar?", ["Tomates", "Zapallitos", "Manzanas", "Flores"], "«Sie wollten Tomaten anbauen»"),
     ch("¿Qué tuvieron de sobra?", ["Zapallitos", "Tomates", "Lechuga", "Papas"], "«über vierzig Stück»"),
     ch("¿Por qué no abren la puerta los vecinos?", ["No quieren más zapallitos", "Están de viaje", "Se pelearon con ella", "Trabajan de noche"], "«wenn Frau Lenz mit einem Korb kommt»"),
     tf("Tenían mucha experiencia.", false, "«hatten aber keine Erfahrung»"),
     tf("Regaban todas las noches.", true, "«jeden Abend gegossen»"),
     tf("Frau Lenz va a dejar la huerta.", false, "«will sie es wieder versuchen»")]),
};

const P: Record<string, Lesson> = {
  "tandem-b1": practice("tándem de idiomas", "Repasar el intercambio de idiomas con situaciones nuevas.", [
    pcz("Ihm ___ der Name nicht ein.", "No le sale el nombre.", ["fällt", "fallen", "kommt", "falle"], "fällt", "«einfallen»: der Name fällt … ein."),
    pcz("Sie traut ___ nicht, vor vielen Leuten zu sprechen.", "Ella no se anima a hablar frente a mucha gente.", ["sich", "ihr", "sie", "mich"], "sich", "«sich trauen»."),
    pcz("Ich habe ___ getroffen, der drei Sprachen spricht.", "Me encontré con alguien que habla tres idiomas.", ["jemanden", "jemand", "jemandem", "niemand"], "jemanden", "Acusativo."),
    qz("No te sale una palabra. ¿Qué frase te ayuda a ganar tiempo?", ["Mir fällt das Wort gerade nicht ein.", "Ich habe keine Zeit.", "Das Wort gefällt mir nicht.", "Ich bin hingefallen."], "Mir fällt das Wort gerade nicht ein.", "«einfallen» = venir a la mente."),
    { kind: "build", es: "Busco a alguien para un tándem de idiomas", answer: "Ich suche jemanden für ein Sprachtandem", extra: ["jemandem", "einen", "mit"] },
    { kind: "write", es: "Pedile a tu compañero que te corrija cuando cometas errores.", references: ["Bitte verbessere mich, wenn ich Fehler mache", "Verbessere mich bitte, wenn ich Fehler mache"] },
    { kind: "dictation", de: "Ich traue mich nicht, einfach loszureden", es: "No me animo a largarme a hablar" },
    { kind: "speak", de: "Mir fällt das Wort gerade nicht ein", es: "Ahora no me sale la palabra" },
  ], "Después de un mes", "Dos compañeros de tándem hacen balance", [
    ["f", "Eva", "Wir treffen uns jetzt seit einem Monat. Bist du zufrieden?", "Hace un mes que nos encontramos. ¿Estás conforme?"],
    ["m", "Jan", "Ja, aber wir sprechen fast nur Deutsch. Mein Englisch kommt zu kurz.", "Sí, pero hablamos casi solo alemán. Mi inglés queda relegado."],
    ["f", "Eva", "Stimmt. Warum hast du nichts gesagt?", "Es cierto. ¿Por qué no dijiste nada?"],
    ["m", "Jan", "Ich habe mich nicht getraut. Du hattest so viel Spaß!", "No me animé. ¡Te divertías tanto!"],
    ["f", "Eva", "Dann beginnen wir ab heute mit Englisch.", "Entonces desde hoy empezamos con inglés."],
  ], [
    ch("¿Qué problema tiene Jan?", ["Practica poco inglés", "No entiende a Eva", "No tiene tiempo", "El café es caro"], "«Mein Englisch kommt zu kurz»"),
    ch("¿Qué cambian?", ["Empiezan con inglés", "Se ven menos", "Buscan otro café", "Hablan solo alemán"], "«beginnen wir ab heute mit Englisch»"),
    tf("Jan se lo había dicho antes.", false, "«Ich habe mich nicht getraut»"),
  ]),
  "wg-b1": practice("convivencia", "Repasar cómo resolver roces con situaciones nuevas.", [
    pcz("Heute bin ich mit dem Kochen ___.", "Hoy me toca cocinar a mí.", ["dran", "drin", "daran", "drauf"], "dran", "«dran sein»."),
    pcz("Wir haben uns ___ einen Termin geeinigt.", "Nos pusimos de acuerdo en una fecha.", ["auf", "über", "für", "an"], "auf", "«sich einigen auf»."),
    pcz("Bitte ___ Rücksicht auf die Nachbarn!", "¡Por favor, sean considerados con los vecinos!", ["nehmt", "macht", "gebt", "haltet"], "nehmt", "«Rücksicht nehmen auf»."),
    qz("¿Cuál suena menos agresivo?", ["Mich stört, dass die Küche oft schmutzig ist.", "Du putzt ja nie!", "Du bist so faul!", "Immer machst du alles schmutzig!"], "Mich stört, dass die Küche oft schmutzig ist.", "Hablás de lo que te pasa, sin acusar."),
    { kind: "build", es: "Nos turnamos para limpiar", answer: "Jeder ist abwechselnd mit dem Putzen dran", extra: ["sind", "das", "davon"] },
    { kind: "write", es: "Decí que te molesta que los platos queden siempre por ahí.", references: ["Mich stört, dass das Geschirr immer herumsteht", "Es stört mich, dass das Geschirr immer herumsteht"] },
    { kind: "dictation", de: "Können wir uns auf eine Regel einigen", es: "¿Podemos ponernos de acuerdo en una regla?" },
    { kind: "speak", de: "Wir teilen uns die Miete und die Nebenkosten", es: "Compartimos el alquiler y las expensas" },
  ], "La entrevista", "Una candidata y un inquilino", [
    ["m", "Tom", "Wir haben ein Zimmer in der WG frei, wie du gelesen hast. Erzähl mal von dir!", "Tenemos una habitación libre en el departamento compartido, como leíste. ¡Contame de vos!"],
    ["f", "Lea", "Ich studiere und arbeite am Wochenende in einem Café. Ich bin eher ruhig.", "Estudio y los fines de semana trabajo en un café. Soy más bien tranquila."],
    ["m", "Tom", "Was ist dir beim Zusammenleben wichtig?", "¿Qué te importa en la convivencia?"],
    ["f", "Lea", "Mir ist wichtig, dass man Rücksicht nimmt. Und dass man auch mal zusammen kocht.", "Para mí es importante que seamos considerados. Y que también cocinemos juntos de vez en cuando."],
    ["m", "Tom", "Das passt gut. Wir kochen jeden Sonntag.", "Eso encaja bien. Cocinamos todos los domingos."],
  ], [
    ch("¿Dónde trabaja Lea?", ["En un café", "En una biblioteca", "En una escuela", "No trabaja"], "«am Wochenende in einem Café»"),
    ch("¿Qué hacen los domingos en el departamento?", ["Cocinan juntos", "Limpian", "Salen a correr", "Miran películas"], "«Wir kochen jeden Sonntag»"),
    tf("Lea busca un departamento con fiestas todos los días.", false, "«Ich bin eher ruhig»"),
  ]),
  "hochzeit-b1": practice("bodas", "Repasar la boda con situaciones nuevas.", [
    pcz("Das ist das Haus ___ Freundes.", "Esa es la casa de un amigo.", ["eines", "einer", "einem", "einen"], "eines", "Genitivo masculino, con -(e)s en el sustantivo."),
    pcz("Sie hat vergessen, mich ___.", "Se olvidó de llamarme.", ["anzurufen", "anrufen", "angerufen", "zu anrufen"], "anzurufen", "Infinitivo con «zu» en verbo separable."),
    pcz("Die beiden kennen ___ seit zehn Jahren.", "Los dos se conocen desde hace diez años.", ["sich", "ihnen", "sie", "uns"], "sich", "Recíproco: el uno al otro."),
    qz("¿Qué verbo va con «eine Rede»?", ["halten", "machen", "sprechen", "tun"], "halten", "«eine Rede halten»."),
    { kind: "build", es: "En lugar de regalos, la pareja prefiere dinero", answer: "Statt Geschenken wünscht sich das Paar Geld", extra: ["Trotz", "wünschen", "der"] },
    { kind: "write", es: "Preguntá qué te ponés para la fiesta.", references: ["Was soll ich zu der Feier anziehen", "Was soll ich zur Feier anziehen"] },
    { kind: "dictation", de: "Ich habe versprochen, eine Rede zu halten", es: "Prometí dar un discurso" },
    { kind: "speak", de: "Wir sind zur Hochzeit einer Freundin eingeladen", es: "Estamos invitados a la boda de una amiga" },
  ], "En la mesa", "Dos invitados que no se conocen", [
    ["f", "Frau Aydin", "Woher kennen Sie das Brautpaar?", "¿De dónde conoce a los novios?"],
    ["m", "Herr Neumann", "Ich war ihr Lehrer. Das Brautpaar kennt sich schon seit der Schule.", "Fui su profesor. Los novios se conocen desde la escuela."],
    ["f", "Frau Aydin", "Wirklich? Und haben Sie damals etwas gemerkt?", "¿En serio? ¿Y en esa época notó algo?"],
    ["m", "Herr Neumann", "Natürlich. Sie haben im Unterricht ständig geredet. Ich musste sie auseinandersetzen!", "Por supuesto. Hablaban todo el tiempo en clase. ¡Tuve que separarlos de banco!"],
  ], [
    ch("¿De dónde conoce Herr Neumann a los novios?", ["Fue su profesor", "Es el tío", "Es un vecino", "Trabaja con ellos"], "«Ich war ihr Lehrer»"),
    ch("¿Qué hacían los novios en clase?", ["Hablaban todo el tiempo", "Dormían", "Se escribían cartas", "Estudiaban mucho"], "«ständig geredet»"),
    tf("Herr Neumann los sentó juntos.", false, "«Ich musste sie auseinandersetzen»"),
  ]),
  "garten-b1": practice("huerta", "Repasar la huerta con situaciones nuevas.", [
    pcz("Der Salat muss heute noch ___ werden.", "Hay que cosechar la lechuga hoy mismo.", ["geerntet", "ernten", "erntet", "gegossen"], "geerntet", "Pasiva con modal."),
    pcz("Ich habe ___ Montag nichts gegossen.", "No riego nada desde el lunes.", ["seit", "vor", "ab", "bis"], "seit", "Desde un punto en el pasado hasta hoy."),
    pcz("___ Kochen höre ich gern Musik.", "Cuando cocino, me gusta escuchar música.", ["Beim", "Am", "Im", "Zum"], "Beim", "«beim» + infinitivo sustantivado = mientras."),
    qz("¿Qué significa acá «abschalten»?: «Am Wochenende kann ich gut abschalten.»", ["desconectar la cabeza", "apagar la tele", "cerrar con llave", "irse de viaje"], "desconectar la cabeza", "También es «apagar» un aparato."),
    { kind: "build", es: "Hace semanas que no llueve", answer: "Es hat seit Wochen nicht geregnet", extra: ["ist", "vor", "regnen"] },
    { kind: "write", es: "Decí que este año quieren cultivar tomates.", references: ["Dieses Jahr wollen wir Tomaten anbauen", "Wir wollen dieses Jahr Tomaten anbauen"] },
    { kind: "dictation", de: "Die Pflanzen müssen regelmäßig gegossen werden", es: "Hay que regar las plantas con regularidad" },
    { kind: "speak", de: "Bei der Gartenarbeit kann ich gut abschalten", es: "Trabajando en la huerta me desconecto bien" },
  ], "Antes de las vacaciones", "Dos amigos hablan por teléfono", [
    ["m", "Jan", "Eva, wir verreisen für zwei Wochen. Könntest du unseren Garten gießen?", "Eva, nos vamos de viaje dos semanas. ¿Podrías regar nuestra huerta?"],
    ["f", "Eva", "Klar. Wie oft denn?", "Claro. ¿Cada cuánto?"],
    ["m", "Jan", "Jeden zweiten Tag. Nur die Tomaten müssen täglich gegossen werden.", "Día por medio. Solo los tomates hay que regarlos todos los días."],
    ["f", "Eva", "Das heißt, ich muss jeden Tag kommen.", "O sea que tengo que ir todos los días."],
    ["m", "Jan", "Äh, ja. Dafür darfst du alles ernten, was reif ist!", "Eh, sí. ¡A cambio podés cosechar todo lo que esté maduro!"],
  ], [
    ch("¿Cuánto tiempo viajan?", ["Dos semanas", "Dos días", "Un mes", "Una semana"], "«für zwei Wochen»"),
    ch("¿Qué hay que regar todos los días?", ["Los tomates", "Las flores", "La lechuga", "Nada"], "«Nur die Tomaten … täglich»"),
    tf("Eva puede quedarse con lo que esté maduro.", true, "«darfst du alles ernten, was reif ist»"),
  ]),
};

const L: Record<string, Lesson> = {
  "tandem-b1": listening("una primera sesión de tándem", "Seguir una conversación larga sobre cómo organizar un tándem.", "En el café", "Dos personas se conocen", [
    ["f", "Lea", "Hallo Pablo! Schön, dass es geklappt hat.", "¡Hola, Pablo! Qué bueno que se dio."],
    ["m", "Pablo", "Hallo! Ich bin ein bisschen nervös. Ich suche zum ersten Mal jemanden für ein Sprachtandem.", "¡Hola! Estoy un poco nervioso. Es la primera vez que busco a alguien para un tándem de idiomas."],
    ["f", "Lea", "Kein Stress. Warum lernst du Deutsch?", "Tranquilo. ¿Por qué estudiás alemán?"],
    ["m", "Pablo", "Ich möchte hier als Koch arbeiten. In der Küche wird sehr schnell gesprochen.", "Quiero trabajar acá de cocinero. En la cocina se habla muy rápido."],
    ["f", "Lea", "Dann üben wir genau das. Wie oft hast du Zeit?", "Entonces practicamos justo eso. ¿Cada cuánto tenés tiempo?"],
    ["m", "Pablo", "Mittwochs nach sechs. Können wir uns einmal pro Woche treffen?", "Los miércoles después de las seis. ¿Podemos vernos una vez por semana?"],
    ["f", "Lea", "Gern. Die erste halbe Stunde sprechen wir nur Deutsch, danach Spanisch.", "Con gusto. La primera media hora hablamos solo alemán, después español."],
    ["m", "Pablo", "Abgemacht. Und bitte verbessere mich, wenn ich Fehler mache.", "Trato hecho. Y por favor, corregime cuando cometa errores."],
    ["f", "Lea", "Sofort oder am Ende?", "¿En el momento o al final?"],
    ["m", "Pablo", "Lieber am Ende. Sonst verliere ich den … Mir fällt das Wort gerade nicht ein.", "Mejor al final. Si no, pierdo el… Ahora no me sale la palabra."],
    ["f", "Lea", "Den Faden! Das sagt man bei uns auch.", "¡El hilo! Acá también se dice así."],
    ["m", "Pablo", "Genau, den Faden. Das schreibe ich mir auf!", "Exacto, el hilo. ¡Eso me lo anoto!"],
  ], [
    ch("¿Para qué estudia alemán Pablo?", ["Para trabajar de cocinero", "Para ir a la universidad", "Para viajar", "Por su novia"], "«als Koch arbeiten»"),
    ch("¿Cuándo tiene tiempo?", ["Los miércoles después de las seis", "Los martes a la mañana", "Los sábados", "Todos los días"], "«Mittwochs nach sechs»"),
    ch("¿Cuándo quiere que lo corrijan?", ["Al final", "En el momento", "Nunca", "Por escrito"], "«Lieber am Ende»"),
    ch("¿Qué palabra buscaba?", ["Hilo", "Tiempo", "Lápiz", "Camino"], "«Den Faden!»"),
    tf("Pablo ya hizo muchos tándems.", false, "«zum ersten Mal»"),
    tf("Van a practicar el habla rápida de la cocina.", true, "«Dann üben wir genau das»"),
  ]),
  "wg-b1": listening("una entrevista para una habitación", "Seguir una entrevista larga para entrar a un departamento compartido.", "En la cocina", "Una inquilina y un candidato", [
    ["f", "Eva", "Komm rein! Möchtest du einen Tee?", "¡Pasá! ¿Querés un té?"],
    ["m", "Max", "Gern. Ist das Zimmer noch zu haben?", "Con gusto. ¿La habitación sigue disponible?"],
    ["f", "Eva", "Ja, wir haben ein Zimmer in der WG frei. Aber du bist heute schon der Fünfte.", "Sí, tenemos una habitación libre en el departamento compartido. Pero hoy ya sos el quinto."],
    ["m", "Max", "Oh. Was kostet es denn?", "Uy. ¿Y cuánto cuesta?"],
    ["f", "Eva", "Wir teilen uns die Miete und die Nebenkosten. Für dich wären das vierhundert Euro.", "Compartimos el alquiler y las expensas. Para vos serían cuatrocientos euros."],
    ["m", "Max", "Das passt. Und wer putzt?", "Me sirve. ¿Y quién limpia?"],
    ["f", "Eva", "Jeder ist abwechselnd mit dem Putzen dran. Hast du ein Haustier?", "Nos turnamos para limpiar. ¿Tenés mascota?"],
    ["m", "Max", "Nein, aber ich spiele Trompete.", "No, pero toco la trompeta."],
    ["f", "Eva", "Trompete? Puh. Mir ist wichtig, dass man Rücksicht nimmt.", "¿La trompeta? Uf. Para mí es importante que seamos considerados."],
    ["m", "Max", "Ich übe nur in der Musikschule, versprochen!", "Practico solo en la escuela de música, ¡lo prometo!"],
    ["f", "Eva", "Können wir uns auf eine Regel einigen: keine Trompete in der Wohnung?", "¿Podemos ponernos de acuerdo en una regla: nada de trompeta en el departamento?"],
    ["m", "Max", "Einverstanden. Außer an deinem Geburtstag!", "De acuerdo. ¡Excepto en tu cumpleaños!"],
  ], [
    ch("¿Cuántos candidatos vinieron antes que Max?", ["Cuatro", "Cinco", "Ninguno", "Quince"], "«du bist heute schon der Fünfte»"),
    ch("¿Cuánto pagaría Max?", ["400 euros", "40 euros", "500 euros", "440 euros"], "«vierhundert Euro»"),
    ch("¿Qué instrumento toca?", ["La trompeta", "El piano", "La guitarra", "El violín"], "«ich spiele Trompete»"),
    ch("¿Dónde practica?", ["En la escuela de música", "En su cuarto", "En el parque", "En el sótano"], "«nur in der Musikschule»"),
    tf("Max tiene un perro.", false, "«Nein, aber …»"),
    tf("Acuerdan que no va a tocar en el departamento.", true, "«Einverstanden»"),
  ]),
  "hochzeit-b1": listening("los preparativos de una boda", "Seguir una conversación larga sobre los preparativos.", "Por teléfono", "Dos amigos de la novia", [
    ["f", "Lea", "Tom, die Hochzeit ist schon in zwei Wochen!", "¡Tom, la boda ya es en dos semanas!"],
    ["m", "Tom", "Ich weiß. Ich habe versprochen, eine Rede zu halten, und habe noch nichts.", "Ya sé. Prometí dar un discurso y todavía no tengo nada."],
    ["f", "Lea", "Erzähl doch, wie sie sich kennengelernt haben. Das Brautpaar kennt sich schon seit der Schule.", "Contá cómo se conocieron. Los novios se conocen desde la escuela."],
    ["m", "Tom", "Gute Idee. Wie lang soll die Rede sein?", "Buena idea. ¿Qué tan largo tiene que ser el discurso?"],
    ["f", "Lea", "Höchstens fünf Minuten. Dann haben alle Hunger.", "Como máximo cinco minutos. Después todos tienen hambre."],
    ["m", "Tom", "Was soll ich zu der Feier anziehen? Einen Anzug?", "¿Qué me pongo para la fiesta? ¿Un traje?"],
    ["f", "Lea", "Ja, aber ohne Krawatte. Es ist ein Fest im Garten.", "Sí, pero sin corbata. Es una fiesta en el jardín."],
    ["m", "Tom", "Und das Geschenk?", "¿Y el regalo?"],
    ["f", "Lea", "Statt Geschenken wünscht sich das Paar Geld. Wir sammeln in der Gruppe.", "En lugar de regalos, la pareja prefiere dinero. Juntamos entre el grupo."],
    ["m", "Tom", "Wie viel gibt jeder?", "¿Cuánto pone cada uno?"],
    ["f", "Lea", "Dreißig Euro. Kannst du sie mir bis Freitag schicken?", "Treinta euros. ¿Me los podés mandar hasta el viernes?"],
    ["m", "Tom", "Mache ich. Wenn du mir bei der Rede hilfst!", "Lo hago. ¡Si vos me ayudás con el discurso!"],
  ], [
    ch("¿Cuánto debería durar el discurso?", ["Cinco minutos como máximo", "Quince minutos", "Media hora", "Dos minutos"], "«Höchstens fünf Minuten»"),
    ch("¿Cómo va a ir vestido Tom?", ["De traje, sin corbata", "De traje, con corbata", "De jean", "Todo de blanco"], "«Ja, aber ohne Krawatte»"),
    ch("¿Cuánto pone cada uno?", ["Treinta euros", "Trece euros", "Tres euros", "Trescientos euros"], "«Dreißig Euro»"),
    ch("¿Dónde es la fiesta?", ["En un jardín", "En un hotel", "En un restaurante", "En un barco"], "«ein Fest im Garten»"),
    tf("Tom ya escribió el discurso.", false, "«habe noch nichts»"),
    tf("Tom pide ayuda con el discurso.", true, "«Wenn du mir bei der Rede hilfst»"),
  ]),
  "garten-b1": listening("una visita a la huerta", "Seguir una conversación larga sobre el trabajo en una huerta.", "En la huerta", "Un principiante y una vecina con experiencia", [
    ["m", "Herr Roth", "Guten Tag, ich bin Ihr neuer Nachbar. Wir haben einen kleinen Garten gemietet.", "Buen día, soy su nuevo vecino. Alquilamos una huerta chica."],
    ["f", "Frau Beck", "Herzlich willkommen! Ich bin seit zwanzig Jahren hier.", "¡Bienvenido! Yo estoy acá desde hace veinte años."],
    ["m", "Herr Roth", "Dann können Sie mir bestimmt helfen. Dieses Jahr wollen wir Tomaten anbauen.", "Entonces seguro que me puede ayudar. Este año queremos cultivar tomates."],
    ["f", "Frau Beck", "Schön. Aber warten Sie bis Mitte Mai. Vorher ist es nachts zu kalt.", "Qué lindo. Pero espere hasta mediados de mayo. Antes hace demasiado frío a la noche."],
    ["m", "Herr Roth", "Und wie oft muss ich gießen?", "¿Y cada cuánto tengo que regar?"],
    ["f", "Frau Beck", "Tomaten müssen regelmäßig gegossen werden, aber nur unten. Nasse Blätter machen sie krank.", "Los tomates hay que regarlos con regularidad, pero solo abajo. Las hojas mojadas los enferman."],
    ["m", "Herr Roth", "Gut zu wissen. Gibt es hier Regeln?", "Bueno saberlo. ¿Acá hay reglas?"],
    ["f", "Frau Beck", "Natürlich. Sonntags darf man keine lauten Maschinen benutzen.", "Por supuesto. Los domingos no se pueden usar máquinas ruidosas."],
    ["m", "Herr Roth", "Und wann können wir ernten?", "¿Y cuándo podemos cosechar?"],
    ["f", "Frau Beck", "Die ersten Tomaten im Juli, die Äpfel im Herbst.", "Los primeros tomates en julio, las manzanas en otoño."],
    ["m", "Herr Roth", "Das klingt nach viel Arbeit.", "Suena a mucho trabajo."],
    ["f", "Frau Beck", "Ist es auch. Aber bei der Gartenarbeit kann ich gut abschalten.", "Lo es. Pero trabajando en la huerta me desconecto bien."],
  ], [
    ch("¿Cuándo conviene plantar los tomates?", ["A mediados de mayo", "En marzo", "En julio", "En otoño"], "«bis Mitte Mai»"),
    ch("¿Cómo hay que regar los tomates?", ["Solo abajo", "Sobre las hojas", "Una vez por mes", "Con agua caliente"], "«aber nur unten»"),
    ch("¿Qué está prohibido los domingos?", ["Las máquinas ruidosas", "Regar", "Cosechar", "Las visitas"], "«keine lauten Maschinen»"),
    ch("¿Cuándo se cosechan las manzanas?", ["En otoño", "En julio", "En mayo", "En primavera"], "«die Äpfel im Herbst»"),
    tf("Frau Beck es nueva en el predio.", false, "«seit zwanzig Jahren hier»"),
    tf("A Frau Beck la relaja la huerta.", true, "«kann ich gut abschalten»"),
  ]),
};

const T: Record<string, Lesson> = {
  "tandem-b1": thema("palabras para aprender idiomas", "📓", "Sumar palabras sobre aprender idiomas.", ["Estas palabras aparecen cuando hablás de cómo aprendés."], ["Aprender idiomas."], [
    w("der Tandempartner", "el compañero de tándem", "👥", "Mein Tandempartner kommt aus Leipzig.", "Mi compañero de tándem es de Leipzig."),
    w("das Vokabelheft", "el cuaderno de vocabulario", "📓", "Mein Vokabelheft habe ich immer dabei.", "Siempre llevo mi cuaderno de vocabulario."),
    w("der Lernfortschritt", "el progreso en el aprendizaje", "📈", "Den Lernfortschritt merkt man erst später.", "El progreso en el aprendizaje se nota recién después."),
  ], [
    cz("Mein ___ habe ich immer dabei.", "Siempre llevo mi cuaderno de vocabulario.", ["Vokabelheft", "Handtuch", "Wörterbuch", "Fahrrad"], "Vokabelheft", "Ahí anotás palabras."),
    cz("Mein ___ kommt aus Leipzig.", "Mi compañero de tándem es de Leipzig.", ["Tandempartner", "Lehrer", "Bruder", "Nachbar"], "Tandempartner", "Con quien intercambiás idiomas."),
    { kind: "build", es: "El progreso en el aprendizaje se nota recién después", answer: "Den Lernfortschritt merkt man erst später", extra: ["Der", "merken", "schon"] },
    { kind: "write", es: "Decí que siempre llevás tu cuaderno de vocabulario.", references: ["Mein Vokabelheft habe ich immer dabei", "Ich habe mein Vokabelheft immer dabei"] },
    { kind: "dictation", de: "Mein Tandempartner kommt aus Leipzig", es: "Mi compañero de tándem es de Leipzig" },
  ], "En el tren", "Dos estudiantes de alemán", [
    ["f", "Eva", "Was schreibst du da?", "¿Qué escribís ahí?"],
    ["m", "Pablo", "Neue Wörter. Mein Vokabelheft habe ich immer dabei.", "Palabras nuevas. Siempre llevo mi cuaderno de vocabulario."],
    ["f", "Eva", "Fleißig! Ich habe das Gefühl, ich lerne nichts.", "¡Qué aplicado! Yo tengo la sensación de que no aprendo nada."],
    ["m", "Pablo", "Den Lernfortschritt merkt man erst später. Letztes Jahr konnten wir dieses Gespräch noch nicht führen!", "El progreso en el aprendizaje se nota recién después. ¡El año pasado todavía no podíamos tener esta conversación!"],
  ], [
    ch("¿Qué anota Pablo?", ["Palabras nuevas", "Direcciones", "Una carta", "Números de teléfono"], "«Neue Wörter»"),
    ch("¿Qué siente Eva?", ["Que no aprende nada", "Que aprende muy rápido", "Que el alemán es fácil", "Que está cansada de viajar"], "«ich lerne nichts»"),
    tf("Según Pablo, sí progresaron.", true, "«Letztes Jahr konnten wir … noch nicht»"),
  ]),
  "wg-b1": thema("palabras de la convivencia", "🧽", "Sumar palabras sobre vivir con otros.", ["Estas palabras aparecen en un departamento compartido."], ["Convivencia."], [
    w("der Putzplan", "el cronograma de limpieza", "📋", "Der Putzplan hängt an der Tür.", "El cronograma de limpieza está colgado en la puerta."),
    w("der Abwasch", "los platos para lavar", "🍽️", "Den Abwasch mache ich gleich nach dem Essen.", "Los platos los lavo apenas termino de comer."),
    w("die Gemeinschaftskasse", "el fondo común", "🪙", "Die Gemeinschaftskasse ist für Putzmittel.", "El fondo común es para productos de limpieza."),
  ], [
    cz("Der ___ hängt an der Tür.", "El cronograma de limpieza está colgado en la puerta.", ["Putzplan", "Schlüssel", "Mantel", "Kalender"], "Putzplan", "Dice a quién le toca limpiar."),
    cz("Den ___ mache ich gleich nach dem Essen.", "Los platos los lavo apenas termino de comer.", ["Abwasch", "Einkauf", "Kaffee", "Spaziergang"], "Abwasch", "Lo que queda en la pileta de la cocina."),
    { kind: "build", es: "El fondo común es para productos de limpieza", answer: "Die Gemeinschaftskasse ist für Putzmittel", extra: ["Der", "sind", "mit"] },
    { kind: "write", es: "Decí que el cronograma de limpieza está colgado en la puerta.", references: ["Der Putzplan hängt an der Tür", "Der Putzplan ist an der Tür"] },
    { kind: "dictation", de: "Den Abwasch mache ich gleich nach dem Essen", es: "Los platos los lavo apenas termino de comer" },
  ], "El primer día", "Una inquilina recibe a un compañero nuevo", [
    ["f", "Lea", "Der Putzplan hängt an der Tür. Du bist nächste Woche dran.", "El cronograma de limpieza está colgado en la puerta. A vos te toca la semana que viene."],
    ["m", "Max", "Alles klar. Und der Abwasch?", "Entendido. ¿Y los platos?"],
    ["f", "Lea", "Den macht jeder selbst. Die Gemeinschaftskasse ist für Putzmittel. Jeder zahlt fünf Euro im Monat.", "Cada uno lava los suyos. El fondo común es para productos de limpieza. Cada uno pone cinco euros por mes."],
    ["m", "Max", "Fair. Hier sind meine ersten fünf.", "Justo. Acá están mis primeros cinco."],
  ], [
    ch("¿Cuándo le toca limpiar a Max?", ["La semana que viene", "Hoy", "Mañana", "En un mes"], "«Du bist nächste Woche dran»"),
    ch("¿Cuánto pone cada uno en el fondo común?", ["Cinco euros por mes", "Cinco euros por semana", "Quince euros por mes", "Nada"], "«fünf Euro im Monat»"),
    tf("Lea lava los platos de todos.", false, "«Den macht jeder selbst»"),
  ]),
  "hochzeit-b1": thema("palabras de la boda", "👰", "Sumar palabras sobre bodas.", ["Estas palabras aparecen en una boda alemana."], ["Boda."], [
    w("die Braut", "la novia (en la boda)", "👰", "Die Braut trägt ein kurzes Kleid.", "La novia lleva un vestido corto."),
    w("der Trauzeuge", "el testigo de boda", "🤵", "Der Trauzeuge hat die Ringe vergessen.", "El testigo de boda se olvidó los anillos."),
    w("das Standesamt", "el registro civil", "🏛️", "Das Standesamt öffnet samstags um neun.", "El registro civil abre los sábados a las nueve."),
  ], [
    cz("Der ___ hat die Ringe vergessen.", "El testigo de boda se olvidó los anillos.", ["Trauzeuge", "Kellner", "Fahrer", "Nachbar"], "Trauzeuge", "Firma junto a los novios."),
    cz("Das ___ öffnet samstags um neun.", "El registro civil abre los sábados a las nueve.", ["Standesamt", "Restaurant", "Kaufhaus", "Fundbüro"], "Standesamt", "Ahí se hace el casamiento oficial."),
    { kind: "build", es: "La novia lleva un vestido corto", answer: "Die Braut trägt ein kurzes Kleid", extra: ["Der", "kurze", "tragen"] },
    { kind: "write", es: "Decí que el testigo de boda se olvidó los anillos.", references: ["Der Trauzeuge hat die Ringe vergessen", "Der Trauzeuge hat leider die Ringe vergessen"] },
    { kind: "dictation", de: "Das Standesamt öffnet samstags um neun", es: "El registro civil abre los sábados a las nueve" },
  ], "Frente al registro civil", "Dos invitados esperan", [
    ["f", "Eva", "Die Braut trägt ein kurzes Kleid. Wie schön!", "La novia lleva un vestido corto. ¡Qué lindo!"],
    ["m", "Jan", "Ja, aber warum gehen sie nicht hinein?", "Sí, pero ¿por qué no entran?"],
    ["f", "Eva", "Der Trauzeuge hat die Ringe vergessen. Er fährt gerade zurück.", "El testigo de boda se olvidó los anillos. Está volviendo a buscarlos."],
    ["m", "Jan", "Das wird eine gute Geschichte für die Rede!", "¡Va a ser una buena historia para el discurso!"],
  ], [
    ch("¿Por qué no entran todavía?", ["Faltan los anillos", "Falta la novia", "Está cerrado", "Llueve"], "«hat die Ringe vergessen»"),
    ch("¿Cómo es el vestido de la novia?", ["Corto", "Largo", "Rojo", "Muy viejo"], "«ein kurzes Kleid»"),
    tf("El testigo fue a buscar los anillos.", true, "«Er fährt gerade zurück»"),
  ]),
  "garten-b1": thema("palabras de la huerta", "🪴", "Sumar palabras sobre plantas y herramientas.", ["Estas palabras aparecen cuando cuidás plantas."], ["Huerta."], [
    w("das Beet", "el cantero", "🌷", "Das Beet liegt in der Sonne.", "El cantero está al sol."),
    w("die Gießkanne", "la regadera", "🚿", "Die Gießkanne ist schon wieder leer.", "La regadera está otra vez vacía."),
    w("der Samen", "la semilla", "🌱", "Der Samen braucht Wärme und Wasser.", "La semilla necesita calor y agua."),
  ], [
    cz("Die ___ ist schon wieder leer.", "La regadera está otra vez vacía.", ["Gießkanne", "Flasche", "Tasse", "Straße"], "Gießkanne", "«gießen» = regar."),
    cz("Das ___ liegt in der Sonne.", "El cantero está al sol.", ["Beet", "Bett", "Boot", "Brot"], "Beet", "Ojo con «das Bett» (la cama)."),
    { kind: "build", es: "La semilla necesita calor y agua", answer: "Der Samen braucht Wärme und Wasser", extra: ["Das", "brauchen", "Kälte"] },
    { kind: "write", es: "Decí que la regadera está otra vez vacía.", references: ["Die Gießkanne ist schon wieder leer", "Die Gießkanne ist wieder leer"] },
    { kind: "dictation", de: "Das Beet liegt in der Sonne", es: "El cantero está al sol" },
  ], "Un nene en la huerta", "Una abuela y su nieto", [
    ["m", "Max", "Oma, wo kommen die Karotten hin?", "Abuela, ¿dónde van las zanahorias?"],
    ["f", "Oma", "Dort. Das Beet liegt in der Sonne. Der Samen braucht Wärme und Wasser.", "Ahí. El cantero está al sol. La semilla necesita calor y agua."],
    ["m", "Max", "Die Gießkanne ist schon wieder leer!", "¡La regadera está otra vez vacía!"],
    ["f", "Oma", "Weil du deine Schuhe gegossen hast.", "Porque regaste tus zapatos."],
  ], [
    ch("¿Qué plantan?", ["Zanahorias", "Tomates", "Flores", "Papas"], "«die Karotten»"),
    ch("¿Qué regó Max?", ["Sus zapatos", "El cantero", "El árbol", "A la abuela"], "«deine Schuhe gegossen»"),
    tf("El cantero está a la sombra.", false, "«in der Sonne»"),
  ]),
};

const F = {
  "tandem-b1": { prompt: "Escribí un aviso y un primer mensaje para encontrar un compañero de tándem: quién sos, qué ofrecés, qué buscás, cuándo podés y cómo te gustaría trabajar.", focus: ["Ich suche jemanden für ein Sprachtandem / Ich biete … an", "Wir könnten uns … pro Woche treffen / Die erste halbe Stunde …", "Bitte verbessere mich, wenn … / Ich traue mich (nicht), … zu …"], minSentences: 6 },
  "wg-b1": { prompt: "Escribí un mensaje a tus compañeros de departamento: qué te molesta, por qué, qué proponés y qué estás dispuesto a hacer vos.", focus: ["Mich stört, dass …", "Mir ist wichtig, dass … / Jeder ist abwechselnd … dran", "Können wir uns auf … einigen?"], minSentences: 6 },
  "hochzeit-b1": { prompt: "Escribí un discurso corto para la boda de una amiga o un amigo: cómo se conocen, una anécdota, qué les deseás y un brindis.", focus: ["Liebe Gäste, liebes Brautpaar, … / Ihr kennt euch schon seit …", "Ich erinnere mich, wie … / Damals …", "Ich wünsche euch … / Lasst uns auf … anstoßen!"], minSentences: 6 },
  "garten-b1": { prompt: "Escribí sobre una huerta o tus plantas: qué cultivás o te gustaría cultivar, qué trabajo da, qué salió mal y qué te aporta.", focus: ["Dieses Jahr will ich … anbauen", "… müssen regelmäßig gegossen werden / Es hat seit … nicht geregnet", "Im Herbst … ernten / Bei der Gartenarbeit kann ich …"], minSentences: 6 },
};

export const PACK_LEBEN_43: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
