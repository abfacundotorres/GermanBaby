// B1: miedo a los exámenes, curso de cocina, el partido de fútbol, malos hábitos.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("pruefungsangst-b1", "Nervios antes del examen", "😰", "B1", "Hablar de la ansiedad ante un examen y dar consejos.", [
    lesson("b1-pa-angst", "La mente en blanco", "Contar qué te pasa y aconsejar a otra persona.", "📝", [
      v("Vor Prüfungen kann ich kaum schlafen.", "Antes de los exámenes casi no puedo dormir.", "🌙", "Vor Prüfungen kann ich kaum schlafen. Ich denke an alles, was schiefgehen könnte.", "Antes de los exámenes casi no puedo dormir. Pienso en todo lo que podría salir mal."),
      v("Plötzlich war mein Kopf ganz leer.", "De golpe tenía la mente en blanco.", "😶", "Plötzlich war mein Kopf ganz leer. Dabei hatte ich wochenlang gelernt.", "De golpe tenía la mente en blanco. Y eso que había estudiado durante semanas."),
      v("Je mehr ich lerne, desto nervöser werde ich.", "Cuanto más estudio, más nervioso me pongo.", "📈", "Je mehr ich lerne, desto nervöser werde ich. Das ist doch verrückt!", "Cuanto más estudio, más nervioso me pongo. ¡Es una locura!", "«je» + verbo al final, «desto» + verbo en seguida."),
      v("An deiner Stelle würde ich eine Pause machen.", "En tu lugar, yo haría una pausa.", "☕", "An deiner Stelle würde ich eine Pause machen. Du sitzt seit vier Stunden hier.", "En tu lugar, yo haría una pausa. Hace cuatro horas que estás sentado acá."),
      v("Atme dreimal tief durch.", "Respirá hondo tres veces.", "🌬️", "Atme dreimal tief durch. Danach liest du die erste Frage.", "Respirá hondo tres veces. Después leés la primera pregunta."),
      v("Es war halb so schlimm.", "No fue para tanto.", "😌", "Es war halb so schlimm. Die Prüferin war sogar freundlich.", "No fue para tanto. La examinadora hasta era amable."),
    ], [
      cz("Je mehr ich lerne, ___ nervöser werde ich.", "Cuanto más estudio, más nervioso me pongo.", ["desto", "als", "so", "dass"], "desto", "«je … desto …»."),
      cz("An deiner Stelle ___ ich eine Pause machen.", "En tu lugar, yo haría una pausa.", ["würde", "werde", "wurde", "will"], "würde", "Consejo: Konjunktiv II."),
      cz("Vor Prüfungen kann ich ___ schlafen.", "Antes de los exámenes casi no puedo dormir.", ["kaum", "fast", "gern", "schon"], "kaum", "«kaum» = casi no."),
      cz("Atme dreimal tief ___.", "Respirá hondo tres veces.", ["durch", "hinaus", "auf", "ab"], "durch", "«tief durchatmen»."),
      { kind: "build", es: "De golpe tenía la mente en blanco", answer: "Plötzlich war mein Kopf ganz leer", extra: ["voll", "hatte", "meinen"] },
      { kind: "write", es: "Decí que no fue para tanto.", references: ["Es war halb so schlimm", "Es war gar nicht so schlimm"] },
      { kind: "dictation", de: "An deiner Stelle würde ich eine Pause machen", es: "En tu lugar, yo haría una pausa" },
      { kind: "speak", de: "Je mehr ich lerne, desto nervöser werde ich", es: "Cuanto más estudio, más nervioso me pongo" },
    ], "La noche anterior", "Dos compañeros de piso", [
      ["f", "Lea", "Morgen ist die Prüfung. Je mehr ich lerne, desto nervöser werde ich.", "Mañana es el examen. Cuanto más estudio, más nerviosa me pongo."],
      ["m", "Tom", "An deiner Stelle würde ich eine Pause machen.", "En tu lugar, yo haría una pausa."],
      ["f", "Lea", "Letztes Mal war mein Kopf plötzlich ganz leer.", "La última vez, de golpe tenía la mente en blanco."],
      ["m", "Tom", "Und wie ist die Prüfung ausgegangen?", "¿Y cómo te fue en el examen?"],
      ["f", "Lea", "Ich hatte die beste Note.", "Tuve la mejor nota."],
      ["m", "Tom", "Dann koche ich jetzt Tee, und du schweigst.", "Entonces yo ahora hago té, y vos te callás."],
    ], [
      ch("¿Qué le aconseja Tom?", ["Hacer una pausa", "Estudiar más", "Faltar al examen", "Tomar café"], "«würde ich eine Pause machen»"),
      ch("¿Cómo le fue a Lea la última vez?", ["Tuvo la mejor nota", "Desaprobó", "No se presentó", "Aprobó por poco"], "«Ich hatte die beste Note»"),
      tf("Tom cree que Lea tiene motivos para preocuparse.", false, "Al oír la nota le dice que se calle."),
    ], ["«je + comparativo …, desto + comparativo …»: «Je länger ich warte, desto nervöser werde ich»."], []),
  ], "Sos un/a compañero/a de estudio alemán/a, tranquilo/a. Tuteás (du). El usuario tiene un examen mañana; le preguntás qué le da miedo y le das consejos.", "Hey, du siehst müde aus. Hast du gut geschlafen?", "Ey, tenés cara de cansado. ¿Dormiste bien?"),

  unit("kochkurs-b1", "Curso de cocina", "👨‍🍳", "B1", "Seguir una receta en grupo y explicar qué salió mal.", [
    lesson("b1-kk-topf", "Revolvé todo el tiempo", "Dar instrucciones, probar la comida y corregirla.", "🍲", [
      v("Die Zwiebeln müssen klein geschnitten werden.", "Hay que cortar las cebollas en pedazos chicos.", "🧅", "Die Zwiebeln müssen klein geschnitten werden. Warum weinst du?", "Hay que cortar las cebollas en pedazos chicos. ¿Por qué llorás?"),
      v("Du musst die ganze Zeit rühren.", "Tenés que revolver todo el tiempo.", "🥄", "Du musst die ganze Zeit rühren. Sonst brennt die Soße an.", "Tenés que revolver todo el tiempo. Si no, se pega la salsa."),
      v("Da fehlt noch eine Prise Salz.", "Todavía le falta una pizca de sal.", "🧂", "Da fehlt noch eine Prise Salz. Probier mal!", "Todavía le falta una pizca de sal. ¡Probá!"),
      v("Das riecht aber angebrannt.", "Eso huele a quemado.", "🔥", "Das riecht aber angebrannt. Hast du den Herd ausgemacht?", "Eso huele a quemado. ¿Apagaste la cocina?"),
      v("Statt Butter kann man auch Öl nehmen.", "En lugar de manteca también se puede usar aceite.", "🫒", "Statt Butter kann man auch Öl nehmen. Dann ist das Gericht vegan.", "En lugar de manteca también se puede usar aceite. Así el plato es vegano."),
      v("Lass es dir schmecken!", "¡Que lo disfrutes!", "😋", "Lass es dir schmecken! Und sag mir ehrlich, wie es ist.", "¡Que lo disfrutes! Y decime con sinceridad cómo está."),
    ], [
      cz("Die Zwiebeln müssen klein geschnitten ___.", "Hay que cortar las cebollas en pedazos chicos.", ["werden", "sein", "haben", "worden"], "werden", "Pasiva con modal: participio + «werden»."),
      cz("___ Butter kann man auch Öl nehmen.", "En lugar de manteca también se puede usar aceite.", ["Statt", "Trotz", "Wegen", "Ohne"], "Statt", "En lugar de."),
      cz("Lass es ___ schmecken!", "¡Que lo disfrutes!", ["dir", "dich", "du", "sich"], "dir", "Dativo: «dir»."),
      cz("Da ___ noch eine Prise Salz.", "Todavía le falta una pizca de sal.", ["fehlt", "fällt", "fühlt", "füllt"], "fehlt", "«fehlen» = faltar."),
      { kind: "build", es: "Tenés que revolver todo el tiempo", answer: "Du musst die ganze Zeit rühren", extra: ["berühren", "ganzen", "muss"] },
      { kind: "write", es: "Decí que en lugar de manteca también se puede usar aceite.", references: ["Statt Butter kann man auch Öl nehmen", "Man kann statt Butter auch Öl nehmen"] },
      { kind: "dictation", de: "Da fehlt noch eine Prise Salz", es: "Todavía le falta una pizca de sal" },
      { kind: "speak", de: "Das riecht aber angebrannt", es: "Eso huele a quemado" },
    ], "Primera clase", "Una cocinera y un alumno", [
      ["f", "Frau Aydin", "Herr Roth, Sie müssen die ganze Zeit rühren!", "Señor Roth, ¡tiene que revolver todo el tiempo!"],
      ["m", "Herr Roth", "Ich habe nur kurz eine Nachricht geschrieben.", "Solo escribí un mensaje, un segundito."],
      ["f", "Frau Aydin", "Und das riecht aber angebrannt. Probieren Sie mal.", "Y eso huele a quemado. Pruebe."],
      ["m", "Herr Roth", "Interessant. Da fehlt noch eine Prise Salz.", "Interesante. Todavía le falta una pizca de sal."],
      ["f", "Frau Aydin", "Da fehlt eine neue Soße, Herr Roth.", "Lo que falta es una salsa nueva, señor Roth."],
    ], [
      ch("¿Por qué se quemó la salsa?", ["Herr Roth miraba el celular", "La cocina estaba rota", "Faltaba aceite", "Era muy vieja"], "«eine Nachricht geschrieben»"),
      ch("¿Qué opina la cocinera de la salsa?", ["Que hay que hacerla de nuevo", "Que solo le falta sal", "Que está perfecta", "Que es interesante"], "«Da fehlt eine neue Soße»"),
      tf("Herr Roth reconoce que la salsa está arruinada.", false, "Dice que solo le falta sal."),
    ], ["En las recetas se usa mucho la pasiva: «wird geschnitten», «muss gerührt werden»."], []),
  ], "Das un curso de cocina en Alemania. Tratás de usted. Le explicás al usuario cómo preparar un plato paso a paso y le preguntás por sus gustos y alergias.", "Willkommen! Was kochen Sie zu Hause am liebsten?", "¡Bienvenido/a! ¿Qué es lo que más le gusta cocinar en casa?"),

  unit("fussball-b1", "El partido del domingo", "⚽", "B1", "Comentar un partido, quejarse del árbitro y consolar a un hincha.", [
    lesson("b1-fb-spiel", "Nunca fue penal", "Contar cómo salió un partido y discutir una jugada.", "🥅", [
      v("Wir haben in der letzten Minute verloren.", "Perdimos en el último minuto.", "😩", "Wir haben in der letzten Minute verloren. Ich konnte nicht hinsehen.", "Perdimos en el último minuto. No podía mirar."),
      v("Es steht immer noch null zu null.", "Siguen cero a cero.", "0️⃣", "Es steht immer noch null zu null. Gleich ist Halbzeit.", "Siguen cero a cero. Ya viene el entretiempo."),
      v("Das war niemals ein Elfmeter!", "¡Eso nunca fue penal!", "😡", "Das war niemals ein Elfmeter! Der ist doch von allein gefallen.", "¡Eso nunca fue penal! Si se cayó solo."),
      v("Der Trainer hätte früher wechseln sollen.", "El técnico tendría que haber hecho los cambios antes.", "🔄", "Der Trainer hätte früher wechseln sollen. Alle waren müde.", "El técnico tendría que haber hecho los cambios antes. Estaban todos cansados.", "«hätte … sollen»: reproche sobre el pasado."),
      v("Seit meiner Kindheit bin ich Fan dieses Vereins.", "Soy hincha de este club desde la infancia.", "🧣", "Seit meiner Kindheit bin ich Fan dieses Vereins. Leider.", "Soy hincha de este club desde la infancia. Por desgracia."),
      v("Nächste Saison wird alles besser.", "La próxima temporada todo va a ser mejor.", "🤞", "Nächste Saison wird alles besser. Das sage ich jedes Jahr.", "La próxima temporada todo va a ser mejor. Lo digo todos los años."),
    ], [
      cz("Der Trainer hätte früher wechseln ___.", "El técnico tendría que haber hecho los cambios antes.", ["sollen", "gesollt", "sollte", "soll"], "sollen", "Con otro infinitivo: «wechseln sollen»."),
      cz("Wir haben in ___ letzten Minute verloren.", "Perdimos en el último minuto.", ["der", "die", "den", "das"], "der", "Tiempo con «in» + dativo."),
      cz("Es ___ immer noch null zu null.", "Siguen cero a cero.", ["steht", "stellt", "liegt", "geht"], "steht", "El marcador «steht»."),
      cz("Seit meiner Kindheit bin ich Fan ___ Vereins.", "Soy hincha de este club desde la infancia.", ["dieses", "dieser", "diesem", "diesen"], "dieses", "Genitivo masculino."),
      { kind: "build", es: "La próxima temporada todo va a ser mejor", answer: "Nächste Saison wird alles besser", extra: ["Nächstes", "werden", "schlechter"] },
      { kind: "write", es: "Decí que perdieron en el último minuto.", references: ["Wir haben in der letzten Minute verloren", "In der letzten Minute haben wir verloren"] },
      { kind: "dictation", de: "Es steht immer noch null zu null", es: "Siguen cero a cero" },
      { kind: "speak", de: "Das war niemals ein Elfmeter", es: "¡Eso nunca fue penal!" },
    ], "Frente al televisor", "Un hincha y su mujer", [
      ["m", "Jan", "Das war niemals ein Elfmeter! Der ist von allein gefallen!", "¡Eso nunca fue penal! ¡Se cayó solo!"],
      ["f", "Eva", "Jan, der Schiedsrichter hört dich nicht.", "Jan, el árbitro no te oye."],
      ["m", "Jan", "Und der Trainer hätte früher wechseln sollen.", "Y el técnico tendría que haber hecho los cambios antes."],
      ["f", "Eva", "Wie steht es denn?", "¿Y cómo van?"],
      ["m", "Jan", "Null zu fünf. Aber nächste Saison wird alles besser.", "Cero a cinco. Pero la próxima temporada todo va a ser mejor."],
      ["f", "Eva", "Das hast du schon auf unserer Hochzeit gesagt.", "Eso ya lo dijiste en nuestro casamiento."],
    ], [
      ch("¿Cómo va el equipo de Jan?", ["Pierde por cinco goles", "Empata", "Gana", "Pierde por uno"], "«Null zu fünf»"),
      ch("¿Qué insinúa Eva al final?", ["Que Jan lo promete hace años", "Que el equipo va a ganar", "Que odia el fútbol", "Que quiere irse"], "«schon auf unserer Hochzeit gesagt»"),
      tf("Según Jan, el árbitro acertó con el penal.", false, "«niemals ein Elfmeter!»"),
    ], ["Reproche sobre el pasado: «Er hätte … sollen» (tendría que haber …). Los dos infinitivos van al final."], []),
  ], "Sos un/a hincha alemán/a fanático/a. Tuteás (du). Mirás un partido con el usuario, discutís las jugadas y le preguntás por el fútbol en su país.", "Setz dich, es geht gleich los! Für wen bist du?", "¡Sentate, ya empieza! ¿Por quién hinchás?"),

  unit("gewohnheiten-b1", "Malas costumbres", "🚬", "B1", "Hablar de hábitos que querés cambiar y de cómo te va.", [
    lesson("b1-ge-aufhoeren", "Desde mañana, en serio", "Contar intentos, recaídas y logros.", "📆", [
      v("Ich habe vor einem Monat aufgehört zu rauchen.", "Hace un mes dejé de fumar.", "🚭", "Ich habe vor einem Monat aufgehört zu rauchen. Seitdem esse ich ständig Schokolade.", "Hace un mes dejé de fumar. Desde entonces como chocolate todo el tiempo."),
      v("Ich kaue an den Nägeln, wenn ich nervös bin.", "Me como las uñas cuando estoy nervioso.", "💅", "Ich kaue an den Nägeln, wenn ich nervös bin. Meine Mutter macht das auch.", "Me como las uñas cuando estoy nervioso. Mi mamá también lo hace."),
      v("Alte Gewohnheiten wird man schwer los.", "Las viejas costumbres son difíciles de sacarse de encima.", "🔗", "Alte Gewohnheiten wird man schwer los. Aber es lohnt sich.", "Las viejas costumbres son difíciles de sacarse de encima. Pero vale la pena.", "«etwas loswerden» = librarse de algo."),
      v("Ich habe es drei Wochen lang durchgehalten.", "Aguanté tres semanas.", "💪", "Ich habe es drei Wochen lang durchgehalten. Dann kam Weihnachten.", "Aguanté tres semanas. Después llegó Navidad."),
      v("Morgens greife ich als Erstes zum Handy.", "A la mañana, lo primero que agarro es el celular.", "📱", "Morgens greife ich als Erstes zum Handy. Noch vor der Brille!", "A la mañana, lo primero que agarro es el celular. ¡Antes que los anteojos!"),
      v("Diesmal meine ich es ernst.", "Esta vez va en serio.", "😤", "Diesmal meine ich es ernst. Ich habe sogar eine Wette abgeschlossen.", "Esta vez va en serio. Hasta hice una apuesta."),
    ], [
      cz("Ich habe vor einem Monat aufgehört ___ rauchen.", "Hace un mes dejé de fumar.", ["zu", "mit", "um", "am"], "zu", "«aufhören zu» + infinitivo."),
      cz("Alte Gewohnheiten wird man schwer ___.", "Las viejas costumbres son difíciles de sacarse de encima.", ["los", "weg", "frei", "ab"], "los", "«loswerden»."),
      cz("Morgens greife ich als Erstes ___ Handy.", "A la mañana, lo primero que agarro es el celular.", ["zum", "ans", "beim", "vom"], "zum", "«greifen zu» + dativo."),
      cz("Ich habe es drei Wochen lang ___.", "Aguanté tres semanas.", ["durchgehalten", "aufgehalten", "angehalten", "behalten"], "durchgehalten", "«durchhalten» = aguantar hasta el final."),
      { kind: "build", es: "Esta vez va en serio", answer: "Diesmal meine ich es ernst", extra: ["mein", "ihn", "Ernst"] },
      { kind: "write", es: "Decí que hace un mes dejaste de fumar.", references: ["Ich habe vor einem Monat aufgehört zu rauchen", "Vor einem Monat habe ich aufgehört zu rauchen"] },
      { kind: "dictation", de: "Alte Gewohnheiten wird man schwer los", es: "Las viejas costumbres son difíciles de sacarse de encima" },
      { kind: "speak", de: "Ich habe es drei Wochen lang durchgehalten", es: "Aguanté tres semanas" },
    ], "El balcón de la oficina", "Dos colegas en la pausa", [
      ["f", "Frau Beck", "Kommen Sie nicht mehr mit zum Rauchen, Herr Said?", "¿Ya no viene más a fumar, señor Said?"],
      ["m", "Herr Said", "Nein, ich habe vor einem Monat aufgehört zu rauchen.", "No, hace un mes dejé de fumar."],
      ["f", "Frau Beck", "Respekt! Ich habe es nur drei Wochen lang durchgehalten.", "¡Mis respetos! Yo aguanté solo tres semanas."],
      ["m", "Herr Said", "Alte Gewohnheiten wird man schwer los. Jetzt kaue ich Kaugummi.", "Las viejas costumbres son difíciles de sacarse de encima. Ahora masco chicle."],
      ["f", "Frau Beck", "Wie viele am Tag?", "¿Cuántos por día?"],
      ["m", "Herr Said", "Zwei Packungen. Wie früher.", "Dos paquetes. Como antes."],
    ], [
      ch("¿Con qué reemplazó Herr Said los cigarrillos?", ["Con chicles", "Con chocolate", "Con café", "Con deporte"], "«Jetzt kaue ich Kaugummi»"),
      ch("¿Cuánto aguantó Frau Beck?", ["Tres semanas", "Un mes", "Tres días", "Un año"], "«nur drei Wochen lang»"),
      tf("Herr Said dejó de fumar hace un mes.", true, "«vor einem Monat aufgehört»"),
    ], ["«seit einem Monat» = desde hace un mes (sigue); «vor einem Monat» = hace un mes (pasó)."], []),
  ], "Sos un/a coach alemán/a de hábitos. Tratás de usted. Le preguntás al usuario qué costumbre quiere cambiar, qué ya intentó y armás un primer paso.", "Guten Tag! Welche Gewohnheit möchten Sie loswerden?", "¡Buen día! ¿Qué costumbre quiere sacarse de encima?"),
];

const R: Record<string, Lesson> = {
  "pruefungsangst-b1": reading("Der falsche Raum", "Leer sobre un examen con sorpresa.", [], [], "Zimmer 214",
    ["Vor Prüfungen konnte Pablo kaum schlafen. Auch diesmal lag er bis drei Uhr wach. Am Morgen kam er zu früh, setzte sich in Zimmer 214 und atmete dreimal tief durch. Eine Frau verteilte die Blätter. Pablo las die erste Frage und verstand kein Wort. Sein Kopf war ganz leer.", "«Je länger ich lese, desto weniger verstehe ich», dachte er. Nach zehn Minuten hob er die Hand und sagte, dass ihm schlecht sei. Die Frau sah auf ihre Liste. «Sind Sie für die Prüfung in Chemie angemeldet?» Pablo war im falschen Raum. Seine Deutschprüfung begann erst in fünf Minuten, eine Tür weiter. Er war so erleichtert, dass er die ganze Angst vergaß."],
    ["Antes de los exámenes, Pablo casi no podía dormir. Esta vez también estuvo despierto hasta las tres. A la mañana llegó demasiado temprano, se sentó en el aula 214 y respiró hondo tres veces. Una mujer repartió las hojas. Pablo leyó la primera pregunta y no entendió ni una palabra. Tenía la mente en blanco.", "«Cuanto más leo, menos entiendo», pensó. Después de diez minutos levantó la mano y dijo que se sentía mal. La mujer miró su lista. «¿Está anotado en el examen de Química?». Pablo estaba en el aula equivocada. Su examen de alemán empezaba recién en cinco minutos, una puerta más allá. Estaba tan aliviado que se olvidó de todo el miedo."],
    [ch("¿Por qué no entendía las preguntas?", ["Era otro examen", "No había estudiado", "Estaba enfermo", "Faltaban los anteojos"], "«Pablo war im falschen Raum»"),
     ch("¿Qué examen se tomaba en el aula 214?", ["Química", "Alemán", "Historia", "Matemática"], "«Prüfung in Chemie»"),
     ch("¿Qué efecto tuvo el error?", ["Se le fue el miedo", "Llegó tarde", "Desaprobó", "Se fue a casa"], "«dass er die ganze Angst vergaß»"),
     tf("Pablo durmió bien la noche anterior.", false, "«lag er bis drei Uhr wach»"),
     tf("Perdió su examen de alemán.", false, "«begann erst in fünf Minuten»"),
     tf("Pablo levantó la mano y dijo que se sentía mal.", true, "«dass ihm schlecht sei»")]),
  "kochkurs-b1": reading("Das Rezept der Großmutter", "Leer sobre un secreto de familia.", [], [], "Die geheime Zutat",
    ["Eva wollte die Suppe ihrer Oma nachkochen. Sie hatte alles genau aufgeschrieben: Die Zwiebeln müssen klein geschnitten werden, statt Butter nimmt man Öl, und man muss die ganze Zeit rühren. Trotzdem schmeckte die Suppe nie wie früher. «Da fehlt etwas», sagte sogar ihr Bruder.", "Also meldete sich Eva zu einem Kochkurs an. Der Lehrer probierte und fand die Suppe perfekt. Eva war verzweifelt und fuhr zu ihrer Oma. «Was ist deine geheime Zutat?», fragte sie. Die Oma wurde rot und holte ein kleines Päckchen aus dem Schrank. Es war fertiges Suppenpulver aus dem Supermarkt. «Das bleibt aber unter uns», sagte sie."],
    ["Eva quería hacer la sopa de su abuela. Había anotado todo con exactitud: hay que cortar las cebollas en pedazos chicos, en lugar de manteca se usa aceite y hay que revolver todo el tiempo. Igual, la sopa nunca tenía el gusto de antes. «Le falta algo», decía hasta su hermano.", "Así que Eva se anotó en un curso de cocina. El profesor la probó y le pareció perfecta. Eva estaba desesperada y fue a lo de su abuela. «¿Cuál es tu ingrediente secreto?», preguntó. La abuela se puso colorada y sacó del armario un paquetito. Era sopa instantánea del supermercado. «Pero esto queda entre nosotras», dijo."],
    [ch("¿Qué problema tenía Eva con la sopa?", ["No tenía el gusto de antes", "Se quemaba", "Era muy salada", "No tenía la receta"], "«schmeckte die Suppe nie wie früher»"),
     ch("¿Qué opinó el profesor de cocina?", ["Que era perfecta", "Que faltaba sal", "Que era incomible", "Que olía a quemado"], "«fand die Suppe perfekt»"),
     ch("¿Cuál era el ingrediente secreto?", ["Sopa instantánea", "Una hierba rara", "Mucha manteca", "Vino"], "«fertiges Suppenpulver aus dem Supermarkt»"),
     tf("La receta lleva manteca.", false, "«statt Butter nimmt man Öl»"),
     tf("A la abuela le dio vergüenza.", true, "«Die Oma wurde rot»"),
     tf("La abuela quiere que todos lo sepan.", false, "«Das bleibt aber unter uns»")]),
  "fussball-b1": reading("Der treue Fan", "Leer sobre un hincha de un equipo perdedor.", [], [], "Siebzehn Niederlagen",
    ["Seit seiner Kindheit ist Herr Neumann Fan eines kleinen Vereins, der fast immer verliert. In dieser Saison waren es schon siebzehn Spiele. Trotzdem steht er jeden Sonntag mit seinem Schal am Rand, auch bei Regen. Seine Frau versteht das nicht. «Man wechselt vielleicht den Friseur», sagt er dann, «aber nicht den Verein.»", "Am letzten Sonntag stand es bis kurz vor Schluss null zu null. In der letzten Minute bekam sein Verein einen Elfmeter. Der Spieler lief an, rutschte aus und fiel hin. Der Ball rollte ganz langsam ins Tor. Der Torwart hatte so gelacht, dass er ihn nicht hielt. Herr Neumann hat geweint wie ein Kind. Nächste Saison, sagt er, wird alles besser."],
    ["Desde la infancia, el señor Neumann es hincha de un club chico que casi siempre pierde. Esta temporada ya van diecisiete partidos. Igual, todos los domingos está con su bufanda al borde de la cancha, incluso con lluvia. Su mujer no lo entiende. «Uno puede cambiar de peluquero», dice él, «pero no de club».", "El domingo pasado iban cero a cero hasta poco antes del final. En el último minuto, su club tuvo un penal. El jugador tomó carrera, se resbaló y se cayó. La pelota rodó muy despacio hasta entrar en el arco. El arquero se había reído tanto que no la atajó. El señor Neumann lloró como un chico. La próxima temporada, dice, todo va a ser mejor."],
    [ch("¿Cómo le va casi siempre a su club?", ["Pierde", "Gana", "Empata", "No juega"], "«der fast immer verliert»"),
     ch("¿Por qué el arquero no atajó el penal?", ["Se estaba riendo", "Se resbaló", "Llovía", "Estaba lesionado"], "«hatte so gelacht, dass er ihn nicht hielt»"),
     ch("¿Quién se cayó?", ["El jugador que pateaba", "El arquero", "Herr Neumann", "El árbitro"], "«rutschte aus und fiel hin»"),
     tf("Con lluvia, Herr Neumann se queda en casa.", false, "«auch bei Regen»"),
     tf("Ese domingo su club ganó.", true, "0 a 0 y un gol en el último minuto."),
     tf("Herr Neumann piensa cambiar de club.", false, "«aber nicht den Verein»")]),
  "gewohnheiten-b1": reading("Die Wette", "Leer sobre una apuesta entre hermanos.", [], [], "Einen Monat ohne",
    ["Lea kaut an den Nägeln, und ihr Bruder Jan greift morgens als Erstes zum Handy. Alte Gewohnheiten wird man schwer los, deshalb haben die beiden eine Wette abgeschlossen: Wer zuerst aufgibt, muss ein Jahr lang das Bad der Eltern putzen. «Diesmal meine ich es ernst», sagte Jan.", "In der ersten Woche kaufte Lea Handschuhe, und Jan legte sein Handy in den Kühlschrank. In der dritten Woche hielten es beide noch immer durch. Dann kam das Finale im Fernsehen. Lea war so nervös, dass sie ein Stück von ihrem Handschuh aß. Jan wollte das sofort fotografieren und rannte zum Kühlschrank. Heute putzen sie das Bad gemeinsam."],
    ["Lea se come las uñas, y su hermano Jan, a la mañana, lo primero que agarra es el celular. Las viejas costumbres son difíciles de sacarse de encima; por eso los dos hicieron una apuesta: el que abandona primero tiene que limpiar el baño de los padres durante un año. «Esta vez va en serio», dijo Jan.", "En la primera semana, Lea se compró guantes y Jan metió el celular en la heladera. En la tercera semana, los dos seguían aguantando. Entonces llegó la final por televisión. Lea estaba tan nerviosa que se comió un pedazo del guante. Jan quiso fotografiarlo enseguida y corrió a la heladera. Hoy limpian el baño juntos."],
    [ch("¿Qué debe hacer el que pierde?", ["Limpiar el baño un año", "Pagar una cena", "Vender el celular", "Cocinar un mes"], "«ein Jahr lang das Bad der Eltern putzen»"),
     ch("¿Dónde guardó Jan el celular?", ["En la heladera", "En el baño", "En lo de los padres", "En un guante"], "«legte sein Handy in den Kühlschrank»"),
     ch("¿Quién ganó la apuesta?", ["Nadie", "Lea", "Jan", "Los padres"], "«Heute putzen sie das Bad gemeinsam»"),
     tf("Lea se compró guantes para no comerse las uñas.", true, "«kaufte Lea Handschuhe»"),
     tf("Abandonaron en la primera semana.", false, "«In der dritten Woche hielten es beide noch immer durch»"),
     tf("Jan quería sacar una foto.", true, "«Jan wollte das sofort fotografieren»")]),
};

const P: Record<string, Lesson> = {
  "pruefungsangst-b1": practice("nervios", "Repasar exámenes y consejos con situaciones nuevas.", [
    pcz("Je früher du kommst, ___ besser ist der Platz.", "Cuanto antes vengas, mejor es el lugar.", ["desto", "als", "wie", "dann"], "desto", "«je … desto»."),
    pcz("An seiner Stelle ___ ich mich entschuldigen.", "En su lugar, yo pediría disculpas.", ["würde", "wurde", "werde", "wäre"], "würde", "Consejo con Konjunktiv II."),
    pcz("Es war so laut, dass ich ___ etwas hörte.", "Había tanto ruido que casi no oía nada.", ["kaum", "fast", "sehr", "bald"], "kaum", "«kaum etwas» = casi nada."),
    qz("Una amiga vuelve del dentista y dice «Es war halb so schlimm». ¿Cómo le fue?", ["Mejor de lo que temía", "Muy mal", "No la atendieron", "Le dolió la mitad de la boca"], "Mejor de lo que temía", "«halb so schlimm» = no fue para tanto."),
    { kind: "build", es: "Respirá hondo tres veces", answer: "Atme dreimal tief durch", extra: ["Atmen", "tiefe", "aus"] },
    { kind: "write", es: "Decí que antes de los exámenes casi no podés dormir.", references: ["Vor Prüfungen kann ich kaum schlafen", "Ich kann vor Prüfungen kaum schlafen"] },
    { kind: "dictation", de: "Plötzlich war mein Kopf ganz leer", es: "De golpe tenía la mente en blanco" },
    { kind: "speak", de: "An deiner Stelle würde ich eine Pause machen", es: "En tu lugar, yo haría una pausa" },
  ], "Antes del examen de manejo", "Un instructor y una alumna", [
    ["m", "Herr Roth", "Ganz ruhig, Mia. Atme dreimal tief durch.", "Tranquila, Mia. Respirá hondo tres veces."],
    ["f", "Mia", "Und wenn mein Kopf wieder leer ist?", "¿Y si me quedo otra vez con la mente en blanco?"],
    ["m", "Herr Roth", "Dann bremst du. Bremsen ist nie falsch.", "Entonces frenás. Frenar nunca está mal."],
    ["f", "Mia", "Letztes Mal habe ich auf der Autobahn gebremst.", "La última vez frené en la autopista."],
  ], [
    ch("¿Qué examen tiene Mia?", ["El de manejo", "El de alemán", "El de cocina", "El de química"], "Hablan de frenar y de la autopista."),
    ch("¿Por qué falla el consejo del instructor?", ["Ella ya frenó donde no debía", "El auto no frena", "No hay tiempo", "Mia no lo escucha"], "«auf der Autobahn gebremst»"),
    tf("Es el primer intento de Mia.", false, "«Letztes Mal …»"),
  ]),
  "kochkurs-b1": practice("cocinar en grupo", "Repasar recetas con situaciones nuevas.", [
    pcz("Das Fleisch muss gut gewaschen ___.", "Hay que lavar bien la carne.", ["werden", "sein", "haben", "wird"], "werden", "Modal + participio + «werden»."),
    pcz("___ des Autos nehmen wir das Rad.", "En lugar del auto vamos en bici.", ["Statt", "Trotz", "Wegen", "Während"], "Statt", "En lugar de."),
    pcz("In der Suppe ___ noch Pfeffer.", "A la sopa todavía le falta pimienta.", ["fehlt", "fehlen", "fällt", "füllt"], "fehlt", "Singular."),
    qz("Sentís olor a quemado. ¿Qué decís?", ["Das riecht aber angebrannt.", "Lass es dir schmecken!", "Da fehlt noch Salz.", "Nimm statt Butter Öl."], "Das riecht aber angebrannt.", "«anbrennen» = quemarse en la olla."),
    { kind: "build", es: "Todavía le falta una pizca de sal", answer: "Da fehlt noch eine Prise Salz", extra: ["fällt", "ein", "Zucker"] },
    { kind: "write", es: "Decile a un amigo que tiene que revolver todo el tiempo.", references: ["Du musst die ganze Zeit rühren", "Du musst ständig rühren"] },
    { kind: "dictation", de: "Die Zwiebeln müssen klein geschnitten werden", es: "Hay que cortar las cebollas en pedazos chicos" },
    { kind: "speak", de: "Statt Butter kann man auch Öl nehmen", es: "En lugar de manteca también se puede usar aceite" },
  ], "El menú de la noche", "Una pareja con invitados", [
    ["m", "Max", "Lass es dir schmecken, Oma! Ich habe alles selbst gekocht.", "¡Que lo disfrutes, abuela! Cociné todo yo."],
    ["f", "Oma", "Mutig. Statt Salz hast du aber Zucker genommen.", "Valiente. Pero en lugar de sal usaste azúcar."],
    ["m", "Max", "Im Fisch?", "¿En el pescado?"],
    ["f", "Oma", "Ja. Vielleicht servierst du ihn einfach als Nachtisch.", "Sí. Quizás lo podés servir directamente de postre."],
  ], [
    ch("¿Qué error cometió Max?", ["Confundió la sal con el azúcar", "Quemó el pescado", "Olvidó el postre", "Compró carne"], "«Statt Salz hast du aber Zucker genommen»"),
    ch("¿Qué propone la abuela?", ["Servirlo de postre", "Tirarlo", "Pedir una pizza", "Agregar sal"], "«einfach als Nachtisch»"),
    tf("Cocinó la abuela.", false, "«Ich habe alles selbst gekocht»"),
  ]),
  "fussball-b1": practice("fútbol", "Repasar reproches y resultados con situaciones nuevas.", [
    pcz("Du ___ mir das sagen sollen!", "¡Me lo tendrías que haber dicho!", ["hättest", "hast", "wärst", "würdest"], "hättest", "«hätte … sollen»: reproche."),
    pcz("Nach der Pause ___ es zwei zu eins.", "Después del entretiempo iban dos a uno.", ["stand", "stellte", "lag", "ging"], "stand", "Präteritum de «stehen»."),
    pcz("Sie ist Mitglied ___ Clubs.", "Es socia de este club.", ["dieses", "dieser", "diesem", "diesen"], "dieses", "Genitivo masculino."),
    qz("Un hincha dice cada año «Nächste Saison wird alles besser». ¿Cómo suena?", ["Esperanzado, pero poco creíble", "Enojado con su mujer", "Seguro de haber ganado", "Aburrido del fútbol"], "Esperanzado, pero poco creíble", "Es el consuelo clásico del que pierde."),
    { kind: "build", es: "El técnico tendría que haber hecho los cambios antes", answer: "Der Trainer hätte früher wechseln sollen", extra: ["gesollt", "hat", "später"] },
    { kind: "write", es: "Decí que siguen cero a cero.", references: ["Es steht immer noch null zu null", "Es steht noch immer null zu null"] },
    { kind: "dictation", de: "Wir haben in der letzten Minute verloren", es: "Perdimos en el último minuto" },
    { kind: "speak", de: "Seit meiner Kindheit bin ich Fan dieses Vereins", es: "Soy hincha de este club desde la infancia" },
  ], "Fútbol infantil", "Dos padres al borde de la cancha", [
    ["m", "Tom", "Das war niemals ein Elfmeter! Schiedsrichter!", "¡Eso nunca fue penal! ¡Árbitro!"],
    ["f", "Frau Lenz", "Die Kinder sind sechs, beruhigen Sie sich.", "Los chicos tienen seis años, tranquilícese."],
    ["m", "Tom", "Es geht ums Prinzip! Wie steht es?", "¡Es una cuestión de principios! ¿Cómo van?"],
    ["f", "Frau Lenz", "Das weiß keiner. Ihr Sohn pflückt gerade Blumen im Tor.", "Nadie lo sabe. Su hijo está juntando flores en el arco."],
  ], [
    ch("¿Qué edad tienen los jugadores?", ["Seis años", "Dieciséis años", "Diez años", "Son adultos"], "«Die Kinder sind sechs»"),
    ch("¿Qué hace el hijo de Tom?", ["Junta flores", "Patea el penal", "Llora", "Discute con el árbitro"], "«pflückt gerade Blumen im Tor»"),
    tf("Tom se toma el partido con calma.", false, "«Es geht ums Prinzip!»"),
  ]),
  "gewohnheiten-b1": practice("malas costumbres", "Repasar hábitos con situaciones nuevas.", [
    pcz("Hör endlich auf ___ schreien!", "¡Dejá de gritar de una vez!", ["zu", "mit", "um", "beim"], "zu", "«aufhören zu» + infinitivo."),
    pcz("Wie werde ich diese Erkältung ___?", "¿Cómo me saco de encima este resfrío?", ["los", "weg", "aus", "frei"], "los", "«loswerden»."),
    pcz("Wir sind ___ einer Woche angekommen.", "Llegamos hace una semana.", ["vor", "seit", "für", "ab"], "vor", "Punto en el pasado: «vor» + dativo."),
    qz("«Er hat bis zum Ende durchgehalten.» ¿Qué hizo?", ["No abandonó", "Llegó tarde", "Se durmió", "Paró a la mitad"], "No abandonó", "«durchhalten» = aguantar."),
    { kind: "build", es: "Me como las uñas cuando estoy nervioso", answer: "Ich kaue an den Nägeln, wenn ich nervös bin", extra: ["die", "ob", "kaufe"] },
    { kind: "write", es: "Decí que esta vez va en serio.", references: ["Diesmal meine ich es ernst", "Ich meine es diesmal ernst"] },
    { kind: "dictation", de: "Morgens greife ich als Erstes zum Handy", es: "A la mañana, lo primero que agarro es el celular" },
    { kind: "speak", de: "Ich habe vor einem Monat aufgehört zu rauchen", es: "Hace un mes dejé de fumar" },
  ], "La puntualidad", "Una pareja sale tarde", [
    ["f", "Eva", "Wir kommen schon wieder zu spät. Das ist eine schlechte Gewohnheit.", "Otra vez llegamos tarde. Es una mala costumbre."],
    ["m", "Tom", "Ich habe meine Uhr doch zehn Minuten vorgestellt.", "Pero si adelanté mi reloj diez minutos."],
    ["f", "Eva", "Und?", "¿Y?"],
    ["m", "Tom", "Ich weiß es ja. Also ziehe ich sie immer wieder ab.", "Es que yo lo sé. Así que siempre los vuelvo a restar."],
  ], [
    ch("¿Qué truco probó Tom?", ["Adelantar el reloj", "Poner dos despertadores", "Salir sin desayunar", "Tomar un taxi"], "«zehn Minuten vorgestellt»"),
    ch("¿Por qué no funciona?", ["Él descuenta los diez minutos", "El reloj está roto", "Eva lo cambia", "No mira la hora"], "«ziehe ich sie immer wieder ab»"),
    tf("Es la primera vez que llegan tarde.", false, "«schon wieder»"),
  ]),
};

const L: Record<string, Lesson> = {
  "pruefungsangst-b1": listening("una consulta sobre los nervios", "Seguir una charla larga con una consejera.", "En la oficina de asesoría de la universidad", "Una consejera y un estudiante", [
    ["f", "Frau Lenz", "Setzen Sie sich, Max. Wovor haben Sie Angst?", "Siéntese, Max. ¿A qué le tiene miedo?"],
    ["m", "Max", "Vor der mündlichen Prüfung. Letztes Mal war mein Kopf plötzlich ganz leer.", "Al examen oral. La última vez, de golpe tenía la mente en blanco."],
    ["f", "Frau Lenz", "Was haben Sie da gemacht?", "¿Y qué hizo?"],
    ["m", "Max", "Ich habe vom Wetter gesprochen. Fünf Minuten lang.", "Hablé del tiempo. Durante cinco minutos."],
    ["f", "Frau Lenz", "Immerhin haben Sie gesprochen! Wann lernen Sie denn?", "¡Por lo menos habló! ¿Y cuándo estudia?"],
    ["m", "Max", "Nachts. Vor Prüfungen kann ich sowieso kaum schlafen.", "De noche. Antes de los exámenes igual casi no puedo dormir."],
    ["f", "Frau Lenz", "An Ihrer Stelle würde ich am letzten Abend gar nicht mehr lernen.", "En su lugar, la última noche yo directamente no estudiaría más."],
    ["m", "Max", "Und was soll ich stattdessen machen?", "¿Y qué hago en lugar de eso?"],
    ["f", "Frau Lenz", "Erklären Sie das Thema jemandem, der nichts davon versteht.", "Explíquele el tema a alguien que no entienda nada de eso."],
    ["m", "Max", "Meinem Hund?", "¿A mi perro?"],
    ["f", "Frau Lenz", "Warum nicht? Er unterbricht Sie jedenfalls nicht.", "¿Por qué no? Por lo menos no lo interrumpe."],
    ["m", "Max", "Aber er schläft immer ein. Das macht mich noch nervöser.", "Pero siempre se duerme. Eso me pone todavía más nervioso."],
  ], [
    ch("¿A qué le tiene miedo Max?", ["Al examen oral", "Al examen escrito", "Al perro", "A la profesora"], "«Vor der mündlichen Prüfung»"),
    ch("¿De qué habló la última vez?", ["Del tiempo", "De su perro", "Del tema correcto", "De fútbol"], "«vom Wetter gesprochen»"),
    ch("¿Qué le recomienda para la última noche?", ["No estudiar más", "Estudiar hasta tarde", "Salir de fiesta", "Tomar café"], "«gar nicht mehr lernen»"),
    ch("¿A quién le debería explicar el tema?", ["A alguien que no lo conozca", "A la profesora", "A un especialista", "A nadie"], "«jemandem, der nichts davon versteht»"),
    tf("Max estudia de noche.", true, "«Nachts»"),
    tf("El perro escucha con mucha atención.", false, "«er schläft immer ein»"),
  ]),
  "kochkurs-b1": listening("una clase de cocina", "Seguir una clase larga paso a paso.", "En la cocina de la escuela", "Una cocinera y un alumno", [
    ["f", "Frau Aydin", "Heute kochen wir eine Kartoffelsuppe. Haben Sie alles?", "Hoy hacemos una sopa de papas. ¿Tiene todo?"],
    ["m", "Pablo", "Kartoffeln, Zwiebeln, Karotten. Die Sahne habe ich vergessen.", "Papas, cebollas, zanahorias. Me olvidé la crema."],
    ["f", "Frau Aydin", "Nicht schlimm. Statt Sahne kann man auch Milch nehmen.", "No es grave. En lugar de crema también se puede usar leche."],
    ["m", "Pablo", "Womit fange ich an?", "¿Con qué empiezo?"],
    ["f", "Frau Aydin", "Die Zwiebeln müssen klein geschnitten werden. Kleiner, bitte!", "Hay que cortar las cebollas en pedazos chicos. ¡Más chicos, por favor!"],
    ["m", "Pablo", "Ich sehe nichts mehr, mir tränen die Augen.", "Ya no veo nada, me lloran los ojos."],
    ["f", "Frau Aydin", "Atmen Sie durch den Mund. Jetzt alles in den Topf und zwanzig Minuten kochen.", "Respire por la boca. Ahora todo a la olla y a hervir veinte minutos."],
    ["m", "Pablo", "Muss ich die ganze Zeit rühren?", "¿Tengo que revolver todo el tiempo?"],
    ["f", "Frau Aydin", "Nein, nur ab und zu. Und am Ende probieren Sie.", "No, solo de vez en cuando. Y al final prueba."],
    ["m", "Pablo", "Hm, da fehlt noch etwas. Vielleicht eine Prise Salz?", "Mm, todavía le falta algo. ¿Quizás una pizca de sal?"],
    ["f", "Frau Aydin", "Eher die Karotten. Die liegen noch auf dem Tisch.", "Más bien las zanahorias. Todavía están en la mesa."],
    ["m", "Pablo", "Dann nennen wir sie eben Suppe mit Salat.", "Entonces la llamamos sopa con ensalada, y listo."],
  ], [
    ch("¿Qué se olvidó Pablo de traer?", ["La crema", "Las papas", "La sal", "Las cebollas"], "«Die Sahne habe ich vergessen»"),
    ch("¿Qué usan en su lugar?", ["Leche", "Manteca", "Aceite", "Agua"], "«kann man auch Milch nehmen»"),
    ch("¿Cuánto hierve la sopa?", ["Veinte minutos", "Dos horas", "Doce minutos", "Diez minutos"], "«zwanzig Minuten kochen»"),
    ch("¿Qué faltaba en la olla?", ["Las zanahorias", "Las cebollas", "Las papas", "La leche"], "«Eher die Karotten»"),
    tf("Hay que revolver todo el tiempo.", false, "«Nein, nur ab und zu»"),
    tf("A Pablo le lloran los ojos por la cebolla.", true, "«mir tränen die Augen»"),
  ]),
  "fussball-b1": listening("un partido por radio y sofá", "Seguir una conversación larga entre dos hinchas.", "En un bar", "Un hincha y una hincha del rival", [
    ["m", "Herr Neumann", "Ist hier noch frei? Ich möchte das Spiel sehen.", "¿Está libre acá? Quiero ver el partido."],
    ["f", "Anna", "Ja, aber Sie tragen den falschen Schal.", "Sí, pero tiene puesta la bufanda equivocada."],
    ["m", "Herr Neumann", "Seit meiner Kindheit bin ich Fan dieses Vereins. Wie steht es?", "Soy hincha de este club desde la infancia. ¿Cómo van?"],
    ["f", "Anna", "Eins zu null für uns. Tor in der zwölften Minute.", "Uno a cero para nosotros. Gol a los doce minutos."],
    ["m", "Herr Neumann", "Schon wieder! Der Torwart hätte zu Hause bleiben sollen.", "¡Otra vez! El arquero se tendría que haber quedado en casa."],
    ["f", "Anna", "Seien Sie nicht so streng, er ist erst achtzehn.", "No sea tan severo, tiene recién dieciocho."],
    ["m", "Herr Neumann", "Da! Elfmeter für uns!", "¡Ahí! ¡Penal para nosotros!"],
    ["f", "Anna", "Das war niemals ein Elfmeter! Er hat nur den Ball getroffen.", "¡Eso nunca fue penal! Solo le pegó a la pelota."],
    ["m", "Herr Neumann", "Tor! Eins zu eins! Ich gebe eine Runde aus!", "¡Gol! ¡Uno a uno! ¡Pago una vuelta!"],
    ["f", "Anna", "Für alle? Hier sitzen nur Fans von uns.", "¿Para todos? Acá hay solo hinchas nuestros."],
    ["m", "Herr Neumann", "Egal. So oft freue ich mich nicht.", "No importa. No me alegro tan seguido."],
    ["f", "Anna", "Dann nehme ich ein Wasser. Und den Schal dürfen Sie anbehalten.", "Entonces un agua para mí. Y la bufanda se la puede dejar puesta."],
  ], [
    ch("¿Cómo iban cuando llegó Herr Neumann?", ["Uno a cero", "Cero a cero", "Uno a uno", "Dos a cero"], "«Eins zu null für uns»"),
    ch("¿Cuántos años tiene el arquero?", ["Dieciocho", "Doce", "Veintiocho", "Ochenta"], "«er ist erst achtzehn»"),
    ch("¿Cómo termina el marcador de la escena?", ["Uno a uno", "Uno a cero", "Dos a uno", "Cero a cero"], "«Tor! Eins zu eins!»"),
    ch("¿Qué hace Herr Neumann para festejar?", ["Invita a todos a tomar algo", "Se va", "Regala la bufanda", "Llama a su mujer"], "«Ich gebe eine Runde aus!»"),
    tf("Anna es hincha del mismo club.", false, "«Sie tragen den falschen Schal»"),
    tf("A Anna le pareció bien cobrado el penal.", false, "«niemals ein Elfmeter!»"),
  ]),
  "gewohnheiten-b1": listening("un podcast sobre hábitos", "Seguir una entrevista larga sobre costumbres.", "En un podcast", "Un periodista y una psicóloga", [
    ["m", "Herr Said", "Frau Beck, warum wird man alte Gewohnheiten so schwer los?", "Señora Beck, ¿por qué son tan difíciles de sacarse de encima las viejas costumbres?"],
    ["f", "Frau Beck", "Weil unser Gehirn faul ist. Es liebt, was es schon kennt.", "Porque nuestro cerebro es vago. Le encanta lo que ya conoce."],
    ["m", "Herr Said", "Ich greife morgens als Erstes zum Handy. Was kann ich tun?", "A la mañana, lo primero que agarro es el celular. ¿Qué puedo hacer?"],
    ["f", "Frau Beck", "Legen Sie es in die Küche und kaufen Sie einen Wecker.", "Déjelo en la cocina y cómprese un despertador."],
    ["m", "Herr Said", "Das klingt zu einfach.", "Suena demasiado fácil."],
    ["f", "Frau Beck", "Es muss einfach sein. Große Pläne hält kaum jemand durch.", "Tiene que ser fácil. Los grandes planes casi nadie los aguanta."],
    ["m", "Herr Said", "Wie lange dauert es, bis etwas zur Gewohnheit wird?", "¿Cuánto tarda algo en volverse costumbre?"],
    ["f", "Frau Beck", "Das ist sehr verschieden. Bei manchen Wochen, bei anderen viele Monate.", "Es muy variable. En algunos, semanas; en otros, muchos meses."],
    ["m", "Herr Said", "Und wenn man einmal schwach wird?", "¿Y si uno afloja una vez?"],
    ["f", "Frau Beck", "Dann macht man am nächsten Tag weiter. Einmal ist kein Problem.", "Entonces al día siguiente sigue. Una vez no es un problema."],
    ["m", "Herr Said", "Haben Sie selbst auch eine schlechte Gewohnheit?", "¿Usted también tiene alguna mala costumbre?"],
    ["f", "Frau Beck", "Ich gebe ständig Ratschläge. Mein Mann ist gestern in den Garten gezogen.", "Doy consejos todo el tiempo. Mi marido ayer se mudó al jardín."],
  ], [
    ch("¿Por qué cuesta cambiar, según Frau Beck?", ["El cerebro prefiere lo conocido", "Falta dinero", "La gente trabaja mucho", "Dormimos poco"], "«Es liebt, was es schon kennt»"),
    ch("¿Dónde hay que dejar el celular?", ["En la cocina", "En el baño", "Debajo de la almohada", "En la oficina"], "«Legen Sie es in die Küche»"),
    ch("¿Cuánto se tarda en crear una costumbre?", ["Varía mucho", "Exactamente un mes", "Una semana", "Un año"], "«Das ist sehr verschieden»"),
    ch("¿Cuál es la mala costumbre de Frau Beck?", ["Dar consejos todo el tiempo", "Fumar", "Llegar tarde", "Comer de noche"], "«Ich gebe ständig Ratschläge»"),
    tf("Recomienda planes grandes y ambiciosos.", false, "«Es muss einfach sein»"),
    tf("Aflojar una vez arruina todo.", false, "«Einmal ist kein Problem»"),
  ]),
};

const T: Record<string, Lesson> = {
  "pruefungsangst-b1": thema("palabras de examen", "✍️", "Sumar palabras sobre pruebas.", ["Estas palabras aparecen antes y durante un examen."], ["Examen."], [
    w("der Spickzettel", "el machete, la chuleta", "🤫", "Der Spickzettel war in meinem Schuh.", "El machete estaba en mi zapato."),
    w("die Atemübung", "el ejercicio de respiración", "🌬️", "Die Atemübung dauert nur eine Minute.", "El ejercicio de respiración dura solo un minuto."),
    w("die Panik", "el pánico", "😱", "Die Panik kam erst bei der letzten Frage.", "El pánico llegó recién en la última pregunta."),
  ], [
    cz("Der ___ war in meinem Schuh.", "El machete estaba en mi zapato.", ["Spickzettel", "Fahrplan", "Briefkasten", "Kalender"], "Spickzettel", "Papelito para copiarse."),
    cz("Die ___ kam erst bei der letzten Frage.", "El pánico llegó recién en la última pregunta.", ["Panik", "Pause", "Post", "Party"], "Panik", "Miedo repentino."),
    { kind: "build", es: "El ejercicio de respiración dura solo un minuto", answer: "Die Atemübung dauert nur eine Minute", extra: ["ein", "Der", "dauern"] },
    { kind: "write", es: "Decí que el machete estaba en tu zapato.", references: ["Der Spickzettel war in meinem Schuh", "Mein Spickzettel war in meinem Schuh"] },
    { kind: "dictation", de: "Die Panik kam erst bei der letzten Frage", es: "El pánico llegó recién en la última pregunta" },
  ], "El machete", "Un profesor y una alumna", [
    ["m", "Herr Roth", "Mia, was ist das für ein Zettel?", "Mia, ¿qué es ese papelito?"],
    ["f", "Mia", "Eine Atemübung, Herr Roth.", "Un ejercicio de respiración, señor Roth."],
    ["m", "Herr Roth", "Mit allen Hauptstädten Europas?", "¿Con todas las capitales de Europa?"],
    ["f", "Mia", "Ja. Man atmet bei jeder Stadt einmal ein.", "Sí. Se inhala una vez con cada ciudad."],
  ], [
    ch("¿Qué es en realidad el papelito?", ["Un machete", "Un ejercicio", "Una carta", "Un mapa"], "«Mit allen Hauptstädten Europas?»"),
    ch("¿Qué materia es, probablemente?", ["Geografía", "Matemática", "Música", "Deporte"], "Figuran las capitales de Europa."),
    tf("Mia admite que se copia.", false, "Inventa una excusa."),
  ]),
  "kochkurs-b1": thema("cosas de la cocina", "🥄", "Sumar palabras sobre utensilios.", ["Estas palabras aparecen en cualquier cocina."], ["Utensilios."], [
    w("das Schneidebrett", "la tabla de picar", "🔪", "Das Schneidebrett riecht noch nach Knoblauch.", "La tabla de picar todavía tiene olor a ajo."),
    w("der Kochlöffel", "la cuchara de madera", "🥄", "Der Kochlöffel ist in der Mitte gebrochen.", "La cuchara de madera se quebró por la mitad."),
    w("die Schürze", "el delantal", "👩‍🍳", "Die Schürze hängt hinter der Tür.", "El delantal está colgado atrás de la puerta."),
  ], [
    cz("Die ___ hängt hinter der Tür.", "El delantal está colgado atrás de la puerta.", ["Schürze", "Schüssel", "Schulter", "Schublade"], "Schürze", "Protege la ropa al cocinar."),
    cz("Das ___ riecht noch nach Knoblauch.", "La tabla de picar todavía tiene olor a ajo.", ["Schneidebrett", "Schlafzimmer", "Schachbrett", "Fensterbrett"], "Schneidebrett", "«schneiden» + «Brett»."),
    { kind: "build", es: "La cuchara de madera se quebró por la mitad", answer: "Der Kochlöffel ist in der Mitte gebrochen", extra: ["hat", "die", "gebracht"] },
    { kind: "write", es: "Decí que el delantal está colgado atrás de la puerta.", references: ["Die Schürze hängt hinter der Tür", "Die Schürze hängt an der Tür"] },
    { kind: "dictation", de: "Das Schneidebrett riecht noch nach Knoblauch", es: "La tabla de picar todavía tiene olor a ajo" },
  ], "La cuchara favorita", "Una pareja en la cocina", [
    ["f", "Lea", "Der Kochlöffel ist in der Mitte gebrochen. War das deine Soße?", "La cuchara de madera se quebró por la mitad. ¿Fue tu salsa?"],
    ["m", "Jan", "Sie ist ein bisschen fest geworden.", "Quedó un poco dura."],
    ["f", "Lea", "Ein bisschen? Der Topf steht auf dem Kopf, und nichts fällt raus.", "¿Un poco? La olla está dada vuelta y no se cae nada."],
    ["m", "Jan", "Dann schneiden wir sie in Scheiben.", "Entonces la cortamos en rodajas."],
  ], [
    ch("¿Por qué se rompió la cuchara?", ["La salsa estaba durísima", "Era muy vieja", "Se cayó", "La mordió el perro"], "«ein bisschen fest geworden»"),
    ch("¿Qué propone Jan?", ["Cortar la salsa en rodajas", "Comprar otra olla", "Agregar agua", "Pedir comida"], "«Dann schneiden wir sie in Scheiben»"),
    tf("La salsa quedó líquida.", false, "«nichts fällt raus»"),
  ]),
  "fussball-b1": thema("palabras de la cancha", "🏟️", "Sumar palabras sobre fútbol.", ["Estas palabras aparecen en un partido."], ["Fútbol."], [
    w("der Elfmeter", "el penal", "🥅", "Der Elfmeter ging genau an den Pfosten.", "El penal pegó justo en el palo."),
    w("die Tribüne", "la tribuna", "🏟️", "Die Tribüne war bis zum Schluss voll.", "La tribuna estuvo llena hasta el final."),
    w("das Trikot", "la camiseta de fútbol", "👕", "Das Trikot hat er seit dem Finale nicht gewaschen.", "La camiseta no la lavó desde la final."),
  ], [
    cz("Der ___ ging genau an den Pfosten.", "El penal pegó justo en el palo.", ["Elfmeter", "Kilometer", "Schiedsrichter", "Fernseher"], "Elfmeter", "Se patea desde once metros."),
    cz("Die ___ war bis zum Schluss voll.", "La tribuna estuvo llena hasta el final.", ["Tribüne", "Torte", "Treppe", "Trauer"], "Tribüne", "Donde se sienta el público."),
    { kind: "build", es: "La camiseta no la lavó desde la final", answer: "Das Trikot hat er seit dem Finale nicht gewaschen", extra: ["vor", "waschen", "ist"] },
    { kind: "write", es: "Decí que la tribuna estuvo llena hasta el final.", references: ["Die Tribüne war bis zum Schluss voll", "Die Tribüne war bis zum Ende voll"] },
    { kind: "dictation", de: "Der Elfmeter ging genau an den Pfosten", es: "El penal pegó justo en el palo" },
  ], "La camiseta de la suerte", "Una madre y su hijo", [
    ["f", "Mama", "Tim, das Trikot muss jetzt wirklich in die Wäsche.", "Tim, la camiseta de verdad tiene que ir ahora a lavar."],
    ["m", "Tim", "Nein! Seitdem ich es trage, haben wir nie verloren.", "¡No! Desde que la uso, nunca perdimos."],
    ["f", "Mama", "Und wie viele Spiele waren das?", "¿Y cuántos partidos fueron?"],
    ["m", "Tim", "Eins. Aber ein wichtiges!", "Uno. ¡Pero uno importante!"],
  ], [
    ch("¿Por qué Tim no quiere lavar la camiseta?", ["Cree que trae suerte", "Es nueva", "Es de su papá", "Tiene frío"], "«haben wir nie verloren»"),
    ch("¿Cuántos partidos jugó con ella?", ["Uno", "Diez", "Ninguno", "Dos"], "«Eins. Aber ein wichtiges!»"),
    tf("La madre quiere lavar la camiseta.", true, "«muss jetzt wirklich in die Wäsche»"),
  ]),
  "gewohnheiten-b1": thema("palabras de los buenos propósitos", "🎯", "Sumar palabras sobre voluntad.", ["Estas palabras aparecen cuando querés cambiar algo."], ["Propósitos."], [
    w("die Willenskraft", "la fuerza de voluntad", "💪", "Die Willenskraft reicht meistens bis Dienstag.", "La fuerza de voluntad suele alcanzar hasta el martes."),
    w("der Rückfall", "la recaída", "↩️", "Der Rückfall kam auf einer Party.", "La recaída llegó en una fiesta."),
    w("der innere Schweinehund", "la pereza interior", "🐷", "Der innere Schweinehund ist morgens am stärksten.", "La pereza interior es más fuerte a la mañana."),
  ], [
    cz("Die ___ reicht meistens bis Dienstag.", "La fuerza de voluntad suele alcanzar hasta el martes.", ["Willenskraft", "Mannschaft", "Unterschrift", "Wirtschaft"], "Willenskraft", "«Wille» + «Kraft»."),
    cz("Der ___ kam auf einer Party.", "La recaída llegó en una fiesta.", ["Rückfall", "Rückweg", "Rücken", "Rucksack"], "Rückfall", "Volver a la vieja costumbre."),
    { kind: "build", es: "La pereza interior es más fuerte a la mañana", answer: "Der innere Schweinehund ist morgens am stärksten", extra: ["stark", "Die", "sind"] },
    { kind: "write", es: "Decí que la recaída llegó en una fiesta.", references: ["Der Rückfall kam auf einer Party", "Der Rückfall kam bei einer Party"] },
    { kind: "dictation", de: "Die Willenskraft reicht meistens bis Dienstag", es: "La fuerza de voluntad suele alcanzar hasta el martes" },
  ], "Salir a correr", "Dos amigos, un lunes temprano", [
    ["m", "Max", "Aufstehen! Wir wollten doch joggen.", "¡Arriba! Íbamos a salir a correr."],
    ["f", "Eva", "Der innere Schweinehund ist morgens am stärksten.", "La pereza interior es más fuerte a la mañana."],
    ["m", "Max", "Dann joggen wir abends.", "Entonces corremos a la noche."],
    ["f", "Eva", "Abends darf er nicht allein bleiben.", "A la noche no la puedo dejar sola."],
  ], [
    ch("¿Qué quería hacer Max?", ["Salir a correr", "Desayunar", "Pasear al perro", "Dormir"], "«Wir wollten doch joggen»"),
    ch("¿Qué hace Eva?", ["Busca excusas", "Sale enseguida", "Se enoja", "Propone nadar"], "Pone una excusa a la mañana y otra a la noche."),
    tf("Eva tiene de verdad un perro.", false, "«der innere Schweinehund» es una expresión para la pereza."),
  ]),
};

const F = {
  "pruefungsangst-b1": { prompt: "Un amigo tiene un examen y está muy nervioso. Escribile un mail: contá una experiencia tuya, dale tres consejos y animalo.", focus: ["Vor Prüfungen … / Plötzlich war mein Kopf …", "An deiner Stelle würde ich …", "Je …, desto … / Es war halb so schlimm"], minSentences: 6 },
  "kochkurs-b1": { prompt: "Explicá cómo se prepara un plato de tu país: ingredientes, pasos en orden, qué se puede reemplazar y qué error hay que evitar.", focus: ["… muss klein geschnitten / gekocht werden", "Statt … kann man auch … nehmen", "Du musst …, sonst …"], minSentences: 6 },
  "fussball-b1": { prompt: "Contá un partido (de cualquier deporte) que recuerdes: quiénes jugaban, cómo iba, qué jugada fue discutida, cómo terminó y cómo te sentiste.", focus: ["Es stand … zu …", "Der Trainer hätte … sollen", "In der letzten Minute …"], minSentences: 6 },
  "gewohnheiten-b1": { prompt: "Escribí sobre una mala costumbre tuya: desde cuándo la tenés, qué intentaste, cuánto aguantaste y qué plan tenés ahora.", focus: ["Ich habe aufgehört, … zu …", "Alte Gewohnheiten wird man … los", "Ich habe es … lang durchgehalten / Diesmal …"], minSentences: 6 },
};

export const PACK_LEBEN_55: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
