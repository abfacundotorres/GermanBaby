// C1: acompañar en el dolor, discutir sin ganar, chismes, dilemas de conciencia.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("trost-c1", "Acompañar en el dolor", "🕯️", "C1", "Dar el pésame, consolar y saber cuándo callarse.", [
    lesson("c1-tr-worte", "Cuando faltan las palabras", "Elegir palabras de consuelo según la cercanía.", "🫂", [
      v("Mein aufrichtiges Beileid.", "Mi más sentido pésame.", "🖤", "Mein aufrichtiges Beileid. Mehr Worte braucht es manchmal nicht.", "Mi más sentido pésame. A veces no hacen falta más palabras.", "Fórmula fija y formal. Entre amigos: «Es tut mir so leid»."),
      v("Mir fehlen die Worte.", "Me faltan las palabras.", "🤲", "Mir fehlen die Worte. Setz dich einfach zu mir.", "Me faltan las palabras. Sentate nomás al lado mío.", "«jemandem fehlt etwas» + dativo."),
      v("Sie hat uns allen viel bedeutet.", "Significó mucho para todos nosotros.", "💐", "Sie hat uns allen viel bedeutet. Sogar der Briefträger hat geweint.", "Significó mucho para todos nosotros. Hasta el cartero lloró.", "«jemandem viel bedeuten» + dativo."),
      v("Du musst da nicht allein durch.", "No tenés que pasar por esto solo.", "🤝", "Du musst da nicht allein durch. Ich bringe Suppe und stelle keine Fragen.", "No tenés que pasar por esto solo. Llevo sopa y no hago preguntas.", "Falta el verbo «gehen»: con los modales, muchas veces se omite."),
      v("Die Trauer kommt in Wellen.", "El duelo viene en oleadas.", "🌊", "Die Trauer kommt in Wellen. Heute kam sie beim Anblick seiner Pantoffeln.", "El duelo viene en oleadas. Hoy vino al ver sus pantuflas."),
      v("Lass dir alle Zeit der Welt.", "Tomate todo el tiempo del mundo.", "⏳", "Lass dir alle Zeit der Welt. Die Blumen gieße ich so lange.", "Tomate todo el tiempo del mundo. Mientras tanto, las plantas las riego yo.", "«sich Zeit lassen» = tomarse tiempo."),
    ], [
      cz("Mein ___ Beileid.", "Mi más sentido pésame.", ["aufrichtiges", "aufrichtiger", "aufrichtigen", "aufrichtige"], "aufrichtiges", "«das Beileid»: neutro, sin otro artículo que «mein»."),
      cz("___ fehlen die Worte.", "Me faltan las palabras.", ["Mir", "Mich", "Ich", "Mein"], "Mir", "«fehlen» + dativo."),
      cz("Die Trauer kommt in ___.", "El duelo viene en oleadas.", ["Wellen", "Welle", "Wolken", "Wänden"], "Wellen", "«die Welle» = la ola."),
      cz("Lass ___ alle Zeit der Welt.", "Tomate todo el tiempo del mundo.", ["dir", "dich", "du", "dein"], "dir", "«sich Zeit lassen»: el reflexivo va en dativo."),
      { kind: "build", es: "Significó mucho para todos nosotros", answer: "Sie hat uns allen viel bedeutet", extra: ["unser", "bedeuten", "habt"] },
      { kind: "write", es: "Decile a un amigo que no tiene que pasar por esto solo.", references: ["Du musst da nicht allein durch", "Da musst du nicht allein durch"] },
      { kind: "dictation", de: "Mir fehlen die Worte", es: "Me faltan las palabras" },
      { kind: "speak", de: "Mein aufrichtiges Beileid", es: "Mi más sentido pésame" },
    ], "La llamada difícil", "Una mujer llama a un viejo amigo que enviudó", [
      ["f", "Eva", "Karl, ich habe es gerade erst erfahren. Mir fehlen die Worte.", "Karl, me acabo de enterar. Me faltan las palabras."],
      ["m", "Karl", "Danke, dass du anrufst. Die meisten schreiben nur Karten.", "Gracias por llamar. La mayoría solo escribe tarjetas."],
      ["f", "Eva", "Sie hat uns allen viel bedeutet. Soll ich vorbeikommen?", "Significó mucho para todos nosotros. ¿Querés que pase por ahí?"],
      ["m", "Karl", "Ja. Aber bring bitte keinen Kuchen mit. Ich habe schon elf.", "Sí. Pero no traigas torta, por favor. Ya tengo once."],
      ["f", "Eva", "Dann bringe ich Kaffee. Und Zeit.", "Entonces llevo café. Y tiempo."],
    ], [
      ch("¿Por qué se alegra Karl de la llamada?", ["Casi todos solo mandan tarjetas", "Nadie sabía nada", "Quería torta", "Esperaba otra llamada"], "«Die meisten schreiben nur Karten»"),
      ch("¿Qué ofrece Eva?", ["Café y compañía", "Una torta", "Dinero", "Un viaje"], "«Dann bringe ich Kaffee. Und Zeit»"),
      tf("Karl prefiere estar solo.", false, "«Ja. Aber bring bitte keinen Kuchen mit»"),
    ], ["En alemán hay dos registros claros. El formal es breve y fijo: «Mein aufrichtiges Beileid» (de palabra) o «In stiller Anteilnahme» (en una tarjeta). Entre amigos suena frío: ahí se dice «Es tut mir so leid» o, con toda honestidad, «Mir fehlen die Worte».", "Las frases con «wenigstens» («Wenigstens musste sie nicht leiden») suelen caer mal, igual que en español. Un ofrecimiento concreto consuela más: «Ich bringe dir morgen Suppe»."], []),
  ], "Sos un/a amigo/a alemán/a del usuario. Tuteás (du). Tu perro de quince años murió ayer. Contás recuerdos, a veces te reís, a veces no sabés qué decir. Dejás que el usuario te consuele y reaccionás a sus palabras.", "Hallo. Entschuldige, ich bin heute nicht sehr gesprächig. Emil ist gestern gestorben.", "Hola. Disculpá, hoy no estoy muy conversador. Ayer murió Emil."),

  unit("rechthaben-c1", "Discutir sin ganar", "🥊", "C1", "Discutir con alguien que siempre tiene razón (y admitir cuando sos vos).", [
    lesson("c1-rh-wort", "La última palabra", "Bajar el tono de una discusión y retirar lo dicho.", "🔔", [
      v("Das ist doch Haarspalterei!", "¡Eso es hilar demasiado fino!", "🪒", "Das ist doch Haarspalterei! Ob neun Uhr oder kurz nach neun, ist doch egal.", "¡Eso es hilar demasiado fino! Da igual si son las nueve o las nueve y pico.", "Literal: «partir pelos en dos»."),
      v("Du musst immer das letzte Wort haben.", "Siempre tenés que tener la última palabra.", "🗣️", "Du musst immer das letzte Wort haben. Nein. Doch. Nein.", "Siempre tenés que tener la última palabra. No. Sí. No."),
      v("Lass uns die Kirche im Dorf lassen.", "No exageremos.", "⛪", "Lass uns die Kirche im Dorf lassen. Es war ein Teller, kein Weltkrieg.", "No exageremos. Fue un plato, no una guerra mundial.", "Literal: «dejemos la iglesia en el pueblo»."),
      v("Darum geht es mir gar nicht.", "No es eso lo que me importa.", "🎯", "Darum geht es mir gar nicht. Es geht um den Ton. Und ein bisschen um den Teller.", "No es eso lo que me importa. Es por el tono. Y un poquito por el plato.", "«es geht mir um» + acusativo = lo que me importa es."),
      v("Einigen wir uns darauf, dass wir uns nicht einig sind.", "Pongámonos de acuerdo en que no estamos de acuerdo.", "🤷", "Einigen wir uns darauf, dass wir uns nicht einig sind. Wenigstens darin hast du recht.", "Pongámonos de acuerdo en que no estamos de acuerdo. Al menos en eso tenés razón."),
      v("Ich nehme alles zurück.", "Retiro todo lo dicho.", "🏳️", "Ich nehme alles zurück. Fast alles. Das mit deinem Hut bleibt.", "Retiro todo lo dicho. Casi todo. Lo de tu sombrero queda."),
    ], [
      cz("Lass uns die ___ im Dorf lassen.", "No exageremos.", ["Kirche", "Kirsche", "Küche", "Kiste"], "Kirche", "Expresión fija."),
      cz("___ geht es mir gar nicht.", "No es eso lo que me importa.", ["Darum", "Darüber", "Damit", "Dafür"], "Darum", "«es geht um etwas» → «darum»."),
      cz("Einigen wir uns ___, dass wir uns nicht einig sind.", "Pongámonos de acuerdo en que no estamos de acuerdo.", ["darauf", "daran", "darüber", "damit"], "darauf", "«sich einigen auf» → «darauf»."),
      cz("Du musst immer ___ letzte Wort haben.", "Siempre tenés que tener la última palabra.", ["das", "den", "dem", "der"], "das", "«das Wort», acusativo neutro."),
      { kind: "build", es: "Retiro todo lo dicho", answer: "Ich nehme alles zurück", extra: ["nahm", "allen", "zurücknehmen"] },
      { kind: "write", es: "Decí que eso es hilar demasiado fino.", references: ["Das ist doch Haarspalterei", "Das ist Haarspalterei"] },
      { kind: "dictation", de: "Darum geht es mir gar nicht", es: "No es eso lo que me importa" },
      { kind: "speak", de: "Lass uns die Kirche im Dorf lassen", es: "No exageremos" },
    ], "El camino más corto", "Un matrimonio en el auto", [
      ["f", "Anna", "Das Navi sagt links.", "El navegador dice a la izquierda."],
      ["m", "Paul", "Das Navi kennt die Stadt nicht. Ich wohne hier seit vierzig Jahren.", "El navegador no conoce la ciudad. Yo vivo acá hace cuarenta años."],
      ["f", "Anna", "Paul, wir stehen in einem Weizenfeld.", "Paul, estamos en medio de un trigal."],
      ["m", "Paul", "Lass uns die Kirche im Dorf lassen. Es ist ein kleines Weizenfeld.", "No exageremos. Es un trigal chico."],
      ["f", "Anna", "Die Kirche würde ich jetzt gern sehen. Oder irgendein Dorf.", "La iglesia es lo que me gustaría ver ahora. O un pueblo cualquiera."],
    ], [
      ch("¿Dónde están?", ["En un campo de trigo", "En la autopista", "Frente a una iglesia", "En un estacionamiento"], "«wir stehen in einem Weizenfeld»"),
      ch("¿Qué hace Anna con el refrán de Paul?", ["Lo toma al pie de la letra", "No lo entiende", "Lo repite", "Lo ignora"], "«Die Kirche würde ich jetzt gern sehen»"),
      tf("Paul admite que se equivocó.", false, "«Es ist ein kleines Weizenfeld»"),
    ], ["Para desactivar una discusión, el alemán tiene fórmulas hechas: «Lass uns die Kirche im Dorf lassen» (no exageremos), «Darum geht es mir gar nicht» (el tema es otro) y «Ich nehme alles zurück» (me retracto).", "«recht haben» (tener razón) y «recht behalten» (terminar teniendo razón) no son lo mismo. Al que siempre quiere lo segundo se lo llama «rechthaberisch»."], []),
  ], "Sos un/a cuñado/a alemán/a del usuario y siempre querés tener razón. Tuteás (du). Discutís por algo mínimo (cómo se carga el lavaplatos, cuál es el camino más corto). Solo cedés si el usuario te da un argumento ingenioso.", "Moment mal, so räumst du die Spülmaschine ein? Das ist nachweislich falsch.", "Un momento, ¿así cargás el lavaplatos? Eso está comprobadamente mal."),

  unit("klatsch-c1", "Chismes", "👂", "C1", "Contar, frenar y desmentir un chisme.", [
    lesson("c1-kl-quelle", "De fuente confiable", "Pasar un rumor marcando que no te consta.", "📡", [
      v("Das bleibt aber unter uns.", "Pero esto queda entre nosotros.", "🤫", "Das bleibt aber unter uns. Also unter uns und dem ganzen dritten Stock.", "Pero esto queda entre nosotros. O sea, entre nosotros y todo el tercer piso."),
      v("Das habe ich aus zuverlässiger Quelle.", "Lo sé de fuente confiable.", "🕵️", "Das habe ich aus zuverlässiger Quelle. Vom Papagei der Nachbarin.", "Lo sé de fuente confiable. Del loro de la vecina."),
      v("Man munkelt, er habe im Lotto gewonnen.", "Se rumorea que ganó la lotería.", "🎟️", "Man munkelt, er habe im Lotto gewonnen. Er kauft jetzt Markenbutter.", "Se rumorea que ganó la lotería. Ahora compra manteca de marca.", "«man munkelt» + Konjunktiv I: un rumor, sin garantía."),
      v("Da ist nichts dran.", "No hay nada de cierto en eso.", "🫧", "Da ist nichts dran. Außer vielleicht an der Sache mit dem Hubschrauber.", "No hay nada de cierto en eso. Salvo quizás en lo del helicóptero."),
      v("Halt mich da bitte raus.", "A mí no me metas en eso, por favor.", "✋", "Halt mich da bitte raus. Aber erzähl ruhig weiter.", "A mí no me metas en eso, por favor. Pero seguí contando tranquilo.", "«raushalten» es separable: «sich aus etwas raushalten»."),
      v("Er hat sich verplappert.", "Se le escapó hablando de más.", "🙊", "Er hat sich verplappert. Jetzt weiß auch das Geburtstagskind Bescheid.", "Se le escapó hablando de más. Ahora también está enterado el cumpleañero."),
    ], [
      cz("Das habe ich aus ___ Quelle.", "Lo sé de fuente confiable.", ["zuverlässiger", "zuverlässige", "zuverlässigen", "zuverlässiges"], "zuverlässiger", "«aus» + dativo femenino sin artículo."),
      cz("Man munkelt, er ___ im Lotto gewonnen.", "Se rumorea que ganó la lotería.", ["habe", "hat", "hätten", "haben"], "habe", "Konjunktiv I: el que habla no se hace responsable."),
      cz("Da ist nichts ___.", "No hay nada de cierto en eso.", ["dran", "drin", "drauf", "drüber"], "dran", "Expresión fija: «an etwas ist etwas dran»."),
      cz("Er hat ___ verplappert.", "Se le escapó hablando de más.", ["sich", "ihn", "ihm", "sein"], "sich", "«sich verplappern» es reflexivo."),
      { kind: "build", es: "Pero esto queda entre nosotros", answer: "Das bleibt aber unter uns", extra: ["über", "wir", "bleiben"] },
      { kind: "write", es: "Pedile a alguien que no te meta en eso.", references: ["Halt mich da bitte raus", "Halt mich da raus"] },
      { kind: "dictation", de: "Da ist nichts dran", es: "No hay nada de cierto en eso" },
      { kind: "speak", de: "Das habe ich aus zuverlässiger Quelle", es: "Lo sé de fuente confiable" },
    ], "En la escalera", "Dos vecinos en el edificio", [
      ["f", "Frau Lenz", "Man munkelt, die Neuen im vierten Stock seien Spione.", "Se rumorea que los nuevos del cuarto piso son espías."],
      ["m", "Herr Roth", "Woher haben Sie das denn?", "¿Y de dónde sacó eso?"],
      ["f", "Frau Lenz", "Aus zuverlässiger Quelle: Sie grüßen freundlich und kommen immer pünktlich nach Hause.", "De fuente confiable: saludan con amabilidad y siempre llegan puntuales a casa."],
      ["m", "Herr Roth", "Frau Lenz, das sind meine Eltern.", "Señora Lenz, son mis padres."],
      ["f", "Frau Lenz", "Das bleibt aber unter uns!", "¡Pero esto queda entre nosotros!"],
    ], [
      ch("¿Qué dice el rumor?", ["Que los nuevos son espías", "Que se separaron", "Que son ricos", "Que se mudan"], "«seien Spione»"),
      ch("¿Quiénes son los nuevos vecinos?", ["Los padres de Herr Roth", "Unos turistas", "Policías", "Actores"], "«das sind meine Eltern»"),
      tf("La «fuente» de Frau Lenz era seria.", false, "Solo se basa en que son amables y puntuales."),
    ], ["Para contar algo que no te consta, el alemán formal usa el Konjunktiv I («er habe gewonnen») y el coloquial usa «sollen»: «Er soll im Lotto gewonnen haben». Con «Man munkelt…» el tono ya es de chisme.", "«Da ist etwas dran» = algo de cierto hay; «Da ist nichts dran» = es puro cuento."], []),
  ], "Sos un/a vecino/a alemán/a muy chismoso/a. Tuteás (du). Le contás al usuario un rumor sobre el edificio (alguien se separó, alguien ganó la lotería), exagerás cada vez más y querés sacarle información. Si el usuario no quiere hablar de otros, te ofendés un poquito.", "Psst, komm mal her. Von mir hast du das aber nicht, ja?", "Psst, vení un segundo. Pero yo no te dije nada, ¿eh?"),

  unit("gewissen-c1", "Entre dos males", "⚖️", "C1", "Hablar de dilemas cotidianos, mentiras piadosas y conciencia.", [
    lesson("c1-gw-zwick", "Hacer la vista gorda", "Plantear un dilema y justificar una decisión.", "🪤", [
      v("Ich stecke in einer Zwickmühle.", "Estoy entre la espada y la pared.", "🗜️", "Ich stecke in einer Zwickmühle. Beide Schwestern heiraten am selben Samstag.", "Estoy entre la espada y la pared. Mis dos hermanas se casan el mismo sábado.", "Haga lo que haga, algo sale mal."),
      v("Das kann ich mit meinem Gewissen nicht vereinbaren.", "Eso no me lo permite la conciencia.", "🧭", "Das kann ich mit meinem Gewissen nicht vereinbaren. Und mit meinem Magen auch nicht.", "Eso no me lo permite la conciencia. Y el estómago tampoco."),
      v("Der Zweck heiligt nicht die Mittel.", "El fin no justifica los medios.", "🎯", "Der Zweck heiligt nicht die Mittel. Auch nicht bei Schokolade.", "El fin no justifica los medios. Ni siquiera tratándose de chocolate.", "El refrán dice «Der Zweck heiligt die Mittel»; acá está negado."),
      v("Ich drücke ein Auge zu.", "Hago la vista gorda.", "😉", "Ich drücke ein Auge zu. Beim zweiten Mal dann beide.", "Hago la vista gorda. A la segunda vez, los dos ojos.", "«ein Auge zudrücken» es separable."),
      v("Wo zieht man da die Grenze?", "¿Dónde se pone ahí el límite?", "📏", "Wo zieht man da die Grenze? Mein Bruder zieht sie mitten durchs Wohnzimmer.", "¿Dónde se pone ahí el límite? Mi hermano lo pone justo en medio del living."),
      v("Ehrlich währt am längsten.", "La honestidad es lo que más dura.", "🐢", "Ehrlich währt am längsten. Die Wartezeit übrigens auch.", "La honestidad es lo que más dura. La espera también, por cierto.", "Refrán: «währen» = durar (antiguo)."),
    ], [
      cz("Ich stecke in ___ Zwickmühle.", "Estoy entre la espada y la pared.", ["einer", "eine", "einem", "einen"], "einer", "«in» + dativo: estar dentro."),
      cz("Der ___ heiligt nicht die Mittel.", "El fin no justifica los medios.", ["Zweck", "Zucker", "Zwang", "Zoll"], "Zweck", "«der Zweck» = el fin, el propósito."),
      cz("Ich ___ ein Auge zu.", "Hago la vista gorda.", ["drücke", "ziehe", "lege", "mache"], "drücke", "«ein Auge zudrücken»."),
      cz("Ehrlich währt am ___.", "La honestidad es lo que más dura.", ["längsten", "langsten", "länger", "lange"], "längsten", "Superlativo adverbial: «am …-sten»."),
      { kind: "build", es: "¿Dónde se pone ahí el límite?", answer: "Wo zieht man da die Grenze", extra: ["liegt", "der", "gezogen"] },
      { kind: "write", es: "Decí que la conciencia no te lo permite.", references: ["Das kann ich mit meinem Gewissen nicht vereinbaren", "Mit meinem Gewissen kann ich das nicht vereinbaren"] },
      { kind: "dictation", de: "Der Zweck heiligt nicht die Mittel", es: "El fin no justifica los medios" },
      { kind: "speak", de: "Ich stecke in einer Zwickmühle", es: "Estoy entre la espada y la pared" },
    ], "La multa", "Una inspectora y un conductor", [
      ["f", "Frau Beck", "Sie parken seit drei Stunden im Halteverbot.", "Hace tres horas que está estacionado en un lugar prohibido."],
      ["m", "Herr Said", "Könnten Sie nicht ein Auge zudrücken?", "¿No podría hacer la vista gorda?"],
      ["f", "Frau Beck", "Das kann ich mit meinem Gewissen nicht vereinbaren.", "Eso no me lo permite la conciencia."],
      ["m", "Herr Said", "Aber wir sind verheiratet, Karin!", "¡Pero estamos casados, Karin!"],
      ["f", "Frau Beck", "Eben. Zu Hause drücke ich schon beide zu.", "Justamente. En casa ya hago la vista gorda con los dos ojos."],
    ], [
      ch("¿Qué relación tienen?", ["Son marido y mujer", "Son hermanos", "Son vecinos", "No se conocen"], "«wir sind verheiratet, Karin!»"),
      ch("¿Qué hace la inspectora?", ["Mantiene la multa", "La perdona", "Se ríe y se va", "Llama a la grúa"], "«Das kann ich mit meinem Gewissen nicht vereinbaren»"),
      tf("En casa, Frau Beck es más estricta.", false, "«Zu Hause drücke ich schon beide zu»"),
    ], ["Para hablar de conciencia hay combinaciones fijas: «etwas mit dem Gewissen vereinbaren», «ein schlechtes Gewissen haben» (tener remordimientos) y «jemandem ins Gewissen reden» (apelar a la conciencia de alguien).", "«ein Auge zudrücken» es tolerar una falta chica a propósito. No hay que confundirlo con «etwas übersehen», que puede ser sin querer."], []),
  ], "Conducís un consultorio radial alemán sobre dilemas morales. Tratás de usted. Le planteás al usuario un dilema cotidiano (devolver plata de más, decir una verdad dolorosa), le preguntás qué haría y complicás el caso con cada respuesta.", "Guten Abend! Stellen Sie sich vor, der Automat gibt Ihnen hundert Euro zu viel. Was tun Sie?", "¡Buenas noches! Imagínese que el cajero le da cien euros de más. ¿Qué hace?"),

];

const R: Record<string, Lesson> = {
  "trost-c1": reading("Der leere Stuhl", "Leer sobre un bar que recuerda a un cliente.", [], [], "Tisch vier",
    ["Herr Neumann hatte dreißig Jahre lang jeden Morgen an Tisch vier gesessen, immer mit derselben Zeitung und demselben Hut. Als er starb, stellte die Wirtin eine Kerze auf den Tisch und das Schild «Reserviert». Die Gäste senkten die Stimme. Niemand wusste so recht, was man sagen sollte, also bestellten alle seinen Kaffee: schwarz, mit drei Stück Zucker.", "Nach zwei Wochen kam eine Frau herein, die niemand kannte. Sie trug seinen Hut. Es war seine Schwester aus Kanada, und sie hatte geglaubt, er sei ein einsamer Mensch gewesen. Er habe nie jemanden erwähnt. Die Wirtin zeigte auf die Leute an der Theke. «Die kommen alle wegen ihm.» Die Schwester setzte sich an Tisch vier und hörte bis zum Abend Geschichten über einen Mann, der laut Zeitung las und bei Fußballspielen weinte. Das Schild steht heute noch da. Reserviert ist der Tisch jetzt für alle, die allein hereinkommen."],
    ["El señor Neumann se había sentado durante treinta años todas las mañanas en la mesa cuatro, siempre con el mismo diario y el mismo sombrero. Cuando murió, la dueña puso una vela en la mesa y el cartel «Reservado». Los clientes bajaban la voz. Nadie sabía bien qué había que decir, así que todos pedían el café de él: negro, con tres terrones de azúcar.", "A las dos semanas entró una mujer que nadie conocía. Llevaba puesto el sombrero de él. Era su hermana de Canadá, y había creído que él era una persona solitaria. Que nunca había mencionado a nadie. La dueña señaló a la gente de la barra. «Todos ellos vienen por él». La hermana se sentó en la mesa cuatro y escuchó hasta la noche historias de un hombre que leía el diario en voz alta y lloraba con los partidos de fútbol. El cartel sigue ahí hoy. La mesa ahora está reservada para todos los que entran solos."],
    [
      ch("¿Cómo homenajeaban los clientes a Herr Neumann?", ["Pedían su mismo café", "Cantaban", "Llevaban sombreros", "Compraban su diario"], "«also bestellten alle seinen Kaffee»"),
      ch("¿Qué creía su hermana?", ["Que él vivía muy solo", "Que él era rico", "Que él vivía en Canadá", "Que él odiaba el fútbol"], "«er sei ein einsamer Mensch gewesen»"),
      ch("¿Para quién es hoy la mesa cuatro?", ["Para quien entra solo", "Para la hermana", "Para la dueña", "Para nadie"], "«für alle, die allein hereinkommen»"),
      tf("Herr Neumann le había hablado mucho a su hermana de sus amigos.", false, "«Er habe nie jemanden erwähnt»"),
      tf("La hermana se fue enseguida.", false, "«hörte bis zum Abend Geschichten»"),
      tf("A Herr Neumann lo emocionaba el fútbol.", true, "«bei Fußballspielen weinte»"),
    ]),
  "rechthaben-c1": reading("Der Streit um den Apfelbaum", "Leer sobre dos vecinos que pelearon por un árbol.", [], [], "Dreiundzwanzig Äpfel",
    ["Der Baum stand bei Herrn Roth, aber ein Ast hing über den Zaun zu Herrn Klein. Zwanzig Jahre lang stritten die beiden darüber, wem die Äpfel gehörten. Es ging längst nicht mehr um Obst. Es gab Briefe, zwei Anwälte und ein Gutachten von achtzig Seiten. Die Äpfel fielen in dieser Zeit einfach ins Gras und wurden von Wespen gegessen.", "Dann kam ein Sturm, und der Ast brach ab. Am nächsten Morgen standen beide Männer am Zaun und wussten nicht, worüber sie reden sollten. Herr Klein räusperte sich. Genau genommen, sagte er, habe er Äpfel nie gemocht. Herr Roth starrte ihn an. Er auch nicht, gab er zu, er bekomme davon Bauchschmerzen. Sie lachten, bis die Nachbarn die Fenster öffneten. Im Herbst pflanzten sie gemeinsam einen neuen Baum, genau auf die Grenze. Es sei eine Birne, behauptet Herr Roth. Herr Klein ist sich sicher, dass es eine Pflaume ist."],
    ["El árbol estaba en lo del señor Roth, pero una rama colgaba por encima de la cerca hacia lo del señor Klein. Durante veinte años discutieron a quién le pertenecían las manzanas. Hacía rato que no se trataba de fruta. Hubo cartas, dos abogados y un peritaje de ochenta páginas. Mientras tanto, las manzanas simplemente caían al pasto y se las comían las avispas.", "Después vino una tormenta y la rama se quebró. A la mañana siguiente los dos hombres estaban junto a la cerca y no sabían de qué hablar. El señor Klein carraspeó. En rigor, dijo, a él las manzanas nunca le habían gustado. El señor Roth lo miró fijo. A él tampoco, admitió, le daban dolor de panza. Se rieron hasta que los vecinos abrieron las ventanas. En otoño plantaron juntos un árbol nuevo, justo sobre el límite. Es un peral, afirma el señor Roth. El señor Klein está seguro de que es un ciruelo."],
    [
      ch("¿De qué se trataba en realidad la pelea?", ["De tener razón", "De vender fruta", "De la altura del árbol", "De la cerca rota"], "«Es ging längst nicht mehr um Obst»"),
      ch("¿Qué puso fin a la pelea?", ["Una tormenta", "Un juez", "Un abogado", "Las avispas"], "«der Ast brach ab»"),
      ch("¿Qué muestra la última frase?", ["Que siguen discutiendo, pero en buenos términos", "Que se odian", "Que se mudaron", "Que el árbol murió"], "Plantaron el árbol juntos y ahora discuten de qué es."),
      tf("Los dos adoraban las manzanas.", false, "«habe er Äpfel nie gemocht»"),
      tf("Hubo abogados de por medio.", true, "«zwei Anwälte»"),
      tf("El árbol nuevo está en el jardín de Herr Klein.", false, "«genau auf die Grenze»"),
    ]),
  "klatsch-c1": reading("Die stille Post", "Leer sobre cómo crece un rumor en un pueblo.", [], [], "Vom Schnupfen zum Schloss",
    ["Am Montag nieste der Bäcker beim Brotverkauf. Am Dienstag erzählte man beim Friseur, er sei krank. Am Mittwoch hieß es auf dem Markt, er müsse den Laden schließen, und am Donnerstag wusste das ganze Dorf aus zuverlässiger Quelle, dass er nach Südfrankreich ziehe, in ein Schloss, das ihm eine reiche Kundin geschenkt habe.", "Der Bäcker wunderte sich nur, warum plötzlich alle so viel kauften und ihm zum Abschied die Hand drückten. Zuerst widersprach er. Dann merkte er, dass sich der Umsatz verdoppelt hatte. Er stellte ein Schild ins Fenster: «Letzte Woche!» Das Schild steht dort seit vier Jahren. Im Dorf munkelt man, das Schloss sei noch nicht fertig renoviert."],
    ["El lunes, el panadero estornudó mientras vendía pan. El martes se contaba en la peluquería que estaba enfermo. El miércoles se decía en el mercado que tenía que cerrar el negocio, y el jueves todo el pueblo sabía de fuente confiable que se mudaba al sur de Francia, a un castillo que le había regalado una clienta rica.", "El panadero solo se extrañaba de que de pronto todos compraran tanto y le dieran la mano para despedirse. Al principio lo desmintió. Después notó que las ventas se habían duplicado. Puso un cartel en la vidriera: «¡Última semana!». El cartel está ahí hace cuatro años. En el pueblo se rumorea que todavía no terminaron de renovar el castillo."],
    [
      ch("¿Cómo empezó todo?", ["Con un estornudo", "Con una carta", "Con una clienta rica", "Con un robo"], "«nieste der Bäcker beim Brotverkauf»"),
      ch("¿Por qué el panadero dejó de desmentirlo?", ["Porque vendía el doble", "Porque era verdad", "Porque estaba enfermo", "Porque se mudó"], "«dass sich der Umsatz verdoppelt hatte»"),
      ch("¿Cómo explica el pueblo que siga ahí?", ["El castillo no está listo", "Se arrepintió", "Perdió el tren", "La clienta murió"], "«das Schloss sei noch nicht fertig renoviert»"),
      tf("El rumor tardó meses en crecer.", false, "De lunes a jueves."),
      tf("Al panadero le regalaron de verdad un castillo.", false, "Es parte del rumor."),
      tf("La gente le daba la mano para despedirse.", true, "«ihm zum Abschied die Hand drückten»"),
    ]),
  "gewissen-c1": reading("Die gefundene Geldbörse", "Leer sobre un experimento con una billetera.", [], [], "Hundert Euro und ein Foto",
    ["Jonas fand die Geldbörse unter einer Parkbank. Darin waren hundert Euro, kein Ausweis und das Foto eines alten Hundes. Hundert Euro fehlten ihm in diesem Monat genau für die Miete. Es war, als hätte jemand mitgezählt. Er steckte in einer Zwickmühle und die Geldbörse in seine Jacke. In der Nacht träumte er von dem Hund, der ihn sehr enttäuscht ansah.", "Am Morgen hängte er Zettel an die Bäume: «Geldbörse gefunden. Wie heißt der Hund?» Siebzehn Leute riefen an. Sie nannten Rex, Bello und Kaiser Franz. Der achtzehnte Anrufer schwieg zuerst. «Er hieß Herr Schmidt», sagte er dann, «und er war der beste Freund, den ich je hatte. Behalten Sie das Geld. Ich möchte nur das Foto.» Jonas brachte ihm beides. Sie tranken Tee, und der alte Mann erzählte, dass er einen Mieter für das kleine Zimmer unterm Dach suche. Die Miete sei niedrig. Er müsse nur jemandem vertrauen können."],
    ["Jonas encontró la billetera debajo de un banco de plaza. Adentro había cien euros, ningún documento y la foto de un perro viejo. Cien euros era justo lo que le faltaba ese mes para el alquiler. Era como si alguien hubiera hecho la cuenta. Se metió en un dilema, y la billetera en la campera. A la noche soñó con el perro, que lo miraba muy decepcionado.", "A la mañana colgó papelitos en los árboles: «Encontré billetera. ¿Cómo se llama el perro?». Llamaron diecisiete personas. Dijeron Rex, Bello y Emperador Francisco. El que llamó en el puesto dieciocho primero se quedó callado. «Se llamaba Señor Schmidt», dijo después, «y fue el mejor amigo que tuve en mi vida. Quédese con la plata. Yo solo quiero la foto». Jonas le llevó las dos cosas. Tomaron té, y el viejo contó que buscaba un inquilino para la piecita de la buhardilla. Que el alquiler era bajo. Que solo tenía que poder confiar en alguien."],
    [
      ch("¿Por qué dudó Jonas?", ["Necesitaba justo esa plata", "No sabía de quién era", "Tenía miedo de la policía", "Odiaba los perros"], "«genau für die Miete»"),
      ch("¿Cómo comprobó quién era el dueño?", ["Preguntando el nombre del perro", "Pidiendo el documento", "Mirando la foto", "Llamando a la policía"], "«Wie heißt der Hund?»"),
      ch("¿Qué ganó Jonas al final?", ["Una pieza barata", "Un perro", "Cien euros", "Un trabajo"], "«Die Miete sei niedrig»"),
      tf("El dueño quería sobre todo la plata.", false, "«Ich möchte nur das Foto»"),
      tf("Muchos intentaron adivinar el nombre.", true, "«Siebzehn Leute riefen an»"),
      tf("En la billetera había un documento.", false, "«kein Ausweis»"),
    ]),
};

const P: Record<string, Lesson> = {
  "trost-c1": practice("el consuelo", "Repasar palabras de consuelo con situaciones nuevas.", [
      pcz("Diese Stadt hat ___ viel bedeutet.", "Esta ciudad significó mucho para él.", ["ihm", "ihn", "er", "sein"], "ihm", "«bedeuten» + dativo."),
      pcz("Lassen Sie ___ ruhig Zeit.", "Tómese su tiempo tranquilo.", ["sich", "euch", "dir", "ihm"], "sich", "«sich Zeit lassen» con «Sie»: sich."),
      pcz("___ fehlen die Worte.", "Nos faltan las palabras.", ["Uns", "Wir", "Unser", "Unsere"], "Uns", "«fehlen» + dativo."),
      qz("Murió la madre de tu jefe. ¿Qué escribís en la tarjeta?", ["Mein aufrichtiges Beileid.", "Kopf hoch, Alter!", "Herzlichen Glückwunsch!", "Gute Besserung!"], "Mein aufrichtiges Beileid.", "Fórmula formal de pésame."),
      { kind: "build", es: "El duelo viene en oleadas", answer: "Die Trauer kommt in Wellen", extra: ["Welle", "kommen", "aus"] },
      { kind: "write", es: "Decile a una amiga que se tome todo el tiempo del mundo.", references: ["Lass dir alle Zeit der Welt", "Lass dir doch alle Zeit der Welt"] },
      { kind: "dictation", de: "Sie hat uns allen viel bedeutet", es: "Significó mucho para todos nosotros" },
      { kind: "speak", de: "Du musst da nicht allein durch", es: "No tenés que pasar por esto solo" },
    ], "El ramo", "Un vecino toca el timbre", [
      ["m", "Tim", "Frau Lenz, meine Mutter sagt, ich soll «aufrichtiges Beileid» sagen.", "Señora Lenz, mi mamá dice que tengo que decir «sentido pésame»."],
      ["f", "Frau Lenz", "Danke, Tim. Weißt du, was das heißt?", "Gracias, Tim. ¿Sabés qué quiere decir?"],
      ["m", "Tim", "Nein. Aber ich habe Minka auch vermisst. Sie hat immer auf unserem Auto geschlafen.", "No. Pero yo también extrañé a Minka. Siempre dormía arriba de nuestro auto."],
      ["f", "Frau Lenz", "Das ist das Schönste, was mir heute jemand gesagt hat.", "Es lo más lindo que me dijeron hoy."],
    ], [
      ch("¿Quién era Minka?", ["Una gata", "La hermana de Tim", "Una vecina", "Una muñeca"], "«Sie hat immer auf unserem Auto geschlafen»"),
      ch("¿Qué consoló de verdad a Frau Lenz?", ["El recuerdo sincero de Tim", "La fórmula", "Un ramo caro", "Un poema"], "«Das ist das Schönste»"),
      tf("Tim entendía la fórmula que decía.", false, "«Nein»"),
    ]),
  "rechthaben-c1": practice("las discusiones", "Repasar fórmulas para discutir con situaciones nuevas.", [
      pcz("Es geht ___ nicht um das Geld.", "No es la plata lo que me importa.", ["mir", "mich", "ich", "mein"], "mir", "«es geht jemandem um»: dativo."),
      pcz("Wir haben uns ___ einen Preis geeinigt.", "Nos pusimos de acuerdo en un precio.", ["auf", "über", "an", "mit"], "auf", "«sich einigen auf» + acusativo."),
      pcz("Er ___ die Beleidigung zurück.", "Retira el insulto.", ["nimmt", "nehmt", "nehmen", "nahmen"], "nimmt", "«zurücknehmen», 3.ª persona."),
      qz("Tu primo hace un escándalo por dos minutos de demora. ¿Qué le decís?", ["Lass uns die Kirche im Dorf lassen.", "Mein aufrichtiges Beileid.", "Ich nehme den Kuchen zurück.", "Wer hat den Ast gestohlen?"], "Lass uns die Kirche im Dorf lassen.", "= No exageremos."),
      { kind: "build", es: "Siempre tenés que tener la última palabra", answer: "Du musst immer das letzte Wort haben", extra: ["hast", "letztes", "dem"] },
      { kind: "write", es: "Decí que no es eso lo que te importa.", references: ["Darum geht es mir gar nicht", "Darum geht es mir überhaupt nicht"] },
      { kind: "dictation", de: "Ich nehme alles zurück", es: "Retiro todo lo dicho" },
      { kind: "speak", de: "Einigen wir uns darauf, dass wir uns nicht einig sind", es: "Pongámonos de acuerdo en que no estamos de acuerdo" },
    ], "La torre de Pisa", "Dos amigos miran una foto", [
      ["f", "Lea", "Der Turm steht nach links geneigt.", "La torre está inclinada hacia la izquierda."],
      ["m", "Ole", "Nach rechts. Du hältst das Foto falsch herum.", "Hacia la derecha. Estás sosteniendo la foto al revés."],
      ["f", "Lea", "Das ist doch Haarspalterei!", "¡Eso es hilar demasiado fino!"],
      ["m", "Ole", "Es ist auch nicht Pisa. Es ist unser Schornstein.", "Tampoco es Pisa. Es nuestra chimenea."],
      ["f", "Lea", "Ich nehme alles zurück.", "Retiro todo lo dicho."],
    ], [
      ch("¿Qué se ve en la foto?", ["Una chimenea", "La torre de Pisa", "Una iglesia", "Un faro"], "«Es ist unser Schornstein»"),
      ch("¿Qué hace Lea al final?", ["Se retracta", "Se enoja", "Insiste", "Rompe la foto"], "«Ich nehme alles zurück»"),
      tf("Lea sostenía bien la foto.", false, "«Du hältst das Foto falsch herum»"),
    ]),
  "klatsch-c1": practice("los rumores", "Repasar cómo se cuenta y se desmiente un chisme.", [
      pcz("Man munkelt, sie ___ heimlich verheiratet.", "Se rumorea que está casada en secreto.", ["sei", "ist", "seid", "bin"], "sei", "Konjunktiv I de «sein»."),
      pcz("An der Geschichte ist etwas ___.", "Algo de cierto hay en la historia.", ["dran", "drin", "drauf", "drum"], "dran", "«an etwas ist etwas dran»."),
      pcz("Ich halte ___ da lieber raus.", "Yo prefiero no meterme.", ["mich", "mir", "ich", "sich"], "mich", "«sich raushalten»: acusativo."),
      qz("Te cuentan un chisme falso sobre tu hermana. ¿Qué respondés?", ["Da ist nichts dran.", "Mir fehlt nichts.", "Halt den Bus an.", "Er hat gewonnen."], "Da ist nichts dran.", "= No hay nada de cierto."),
      { kind: "build", es: "Se le escapó hablando de más", answer: "Er hat sich verplappert", extra: ["ist", "sie", "verplappern"] },
      { kind: "write", es: "Decí que lo sabés de fuente confiable.", references: ["Das habe ich aus zuverlässiger Quelle", "Ich habe das aus zuverlässiger Quelle"] },
      { kind: "dictation", de: "Das bleibt aber unter uns", es: "Pero esto queda entre nosotros" },
      { kind: "speak", de: "Man munkelt, er habe im Lotto gewonnen", es: "Se rumorea que ganó la lotería" },
    ], "El grupo de mensajes", "Dos compañeras de trabajo, una es la jefa", [
      ["m", "Jan", "Mia, du hast es in die falsche Gruppe geschrieben.", "Mia, lo escribiste en el grupo equivocado."],
      ["f", "Mia", "Was denn?", "¿Qué cosa?"],
      ["m", "Jan", "«Man munkelt, der Chef trage ein Toupet.»", "«Se rumorea que el jefe usa peluquín»."],
      ["f", "Mia", "Oh nein. Hat er es gelesen?", "Ay, no. ¿Lo leyó?"],
      ["m", "Jan", "Er hat geantwortet: «Da ist etwas dran.»", "Contestó: «Algo de cierto hay»."],
    ], [
      ch("¿Qué error cometió Mia?", ["Mandó el mensaje al grupo equivocado", "Borró un archivo", "Llegó tarde", "Se rió del jefe en una reunión"], "«in die falsche Gruppe geschrieben»"),
      ch("¿Cómo se lo tomó el jefe?", ["Con humor", "Con furia", "No lo leyó", "La despidió"], "«Da ist etwas dran»"),
      tf("El rumor era falso.", false, "El propio jefe dice que algo de cierto hay."),
    ]),
  "gewissen-c1": practice("los dilemas", "Repasar cómo se habla de conciencia con situaciones nuevas.", [
      pcz("Er redet ___ ins Gewissen.", "Le habla (a ella) a la conciencia.", ["ihr", "sie", "ihre", "ihren"], "ihr", "«jemandem ins Gewissen reden»: dativo."),
      pcz("Der Lehrer hat ein Auge ___.", "El profesor hizo la vista gorda.", ["zugedrückt", "zudrücken", "gedrückt", "zugemacht"], "zugedrückt", "Participio de «zudrücken»."),
      pcz("Lügen lässt sich mit Vertrauen nicht ___.", "Mentir no es compatible con la confianza.", ["vereinbaren", "vereinbart", "verabreden", "verabredet"], "vereinbaren", "«sich lassen» + infinitivo."),
      qz("Te dan vuelto de más. Lo devolvés. ¿Qué refrán queda bien?", ["Ehrlich währt am längsten.", "Der Zweck heiligt die Mittel.", "Ich stecke im Aufzug.", "Das bleibt unter uns."], "Ehrlich währt am längsten.", "La honestidad es lo que más dura."),
      { kind: "build", es: "Estoy entre la espada y la pared", answer: "Ich stecke in einer Zwickmühle", extra: ["eine", "steckst", "im"] },
      { kind: "write", es: "Decí que el fin no justifica los medios.", references: ["Der Zweck heiligt nicht die Mittel", "Der Zweck heiligt die Mittel nicht"] },
      { kind: "dictation", de: "Ich drücke ein Auge zu", es: "Hago la vista gorda" },
      { kind: "speak", de: "Ehrlich währt am längsten", es: "La honestidad es lo que más dura" },
    ], "El regalo horrible", "Una pareja desenvuelve un suéter", [
      ["m", "Tom", "Deine Tante hat den Pullover selbst gestrickt.", "Tu tía tejió el pulóver ella misma."],
      ["f", "Eva", "Er hat drei Ärmel.", "Tiene tres mangas."],
      ["m", "Tom", "Was schreiben wir ihr? Ehrlich währt am längsten.", "¿Qué le escribimos? La honestidad es lo que más dura."],
      ["f", "Eva", "«Liebe Tante, so einen Pullover hatte ich noch nie.»", "«Querida tía, nunca había tenido un pulóver así»."],
      ["m", "Tom", "Das ist nicht einmal gelogen.", "Eso ni siquiera es mentira."],
    ], [
      ch("¿Qué problema tiene el pulóver?", ["Tiene una manga de más", "Es muy chico", "Está roto", "Es de otra persona"], "«Er hat drei Ärmel»"),
      ch("¿Cómo resuelven el dilema?", ["Con una frase verdadera pero ambigua", "Con una mentira", "Devolviendo el regalo", "No escriben nada"], "«Das ist nicht einmal gelogen»"),
      tf("Eva escribe que el pulóver es feo.", false, "«so einen Pullover hatte ich noch nie»"),
    ]),
};

const L: Record<string, Lesson> = {
  "trost-c1": listening("una charla sobre el duelo", "Seguir una conversación larga entre una oradora fúnebre y un periodista.", "En un café tranquilo", "Un periodista entrevista a una mujer que escribe discursos para entierros", [
      ["m", "Herr Said", "Frau Winter, Sie schreiben Reden für Trauerfeiern. Wie beginnt man so etwas?", "Señora Winter, usted escribe discursos para funerales. ¿Cómo se empieza algo así?"],
      ["f", "Frau Winter", "Mit Zuhören. Ich frage die Familie: Worüber habt ihr zusammen gelacht?", "Escuchando. Le pregunto a la familia: ¿de qué se reían juntos?"],
      ["m", "Herr Said", "Nicht: Was war er für ein Mensch?", "¿Y no: qué clase de persona era?"],
      ["f", "Frau Winter", "Dann sagen alle «hilfsbereit und fröhlich». Das sagt man über jeden Toten.", "Ahí todos dicen «servicial y alegre». Eso se dice de cualquier muerto."],
      ["m", "Herr Said", "Darf bei einer Trauerfeier gelacht werden?", "¿Se puede reír en un funeral?"],
      ["f", "Frau Winter", "Unbedingt. Neulich lachte der ganze Saal, weil der Verstorbene sein eigenes Auto dreimal gestohlen gemeldet hatte.", "Por supuesto. Hace poco se rió toda la sala, porque el difunto había denunciado tres veces el robo de su propio auto."],
      ["m", "Herr Said", "Und es war nie weg?", "¿Y nunca había desaparecido?"],
      ["f", "Frau Winter", "Er hatte jedes Mal vergessen, wo er geparkt hatte.", "Cada vez se había olvidado de dónde lo había estacionado."],
      ["m", "Herr Said", "Was sollte man Trauernden lieber nicht sagen?", "¿Qué es mejor no decirles a los que están de duelo?"],
      ["f", "Frau Winter", "«Das Leben geht weiter.» Das wissen sie. Genau das tut ja weh.", "«La vida sigue». Ya lo saben. Eso es justamente lo que duele."],
      ["m", "Herr Said", "Und wenn einem die Worte fehlen?", "¿Y si a uno le faltan las palabras?"],
      ["f", "Frau Winter", "Dann sagt man genau das. Oder man spült das Geschirr. Das versteht jeder.", "Entonces uno dice exactamente eso. O lava los platos. Eso lo entiende cualquiera."],
    ], [
      ch("¿Qué les pregunta Frau Winter a las familias?", ["De qué se reían juntos", "Cuánto dinero había", "Qué música quieren", "Cuántos invitados hay"], "«Worüber habt ihr zusammen gelacht?»"),
      ch("¿Por qué no pregunta cómo era la persona?", ["Todos responden lo mismo", "Es de mala educación", "Ya lo sabe", "Nadie quiere hablar"], "«Das sagt man über jeden Toten»"),
      ch("¿Qué pasaba con el auto del difunto?", ["Olvidaba dónde lo estacionaba", "Se lo robaban", "Lo prestaba", "Lo había vendido"], "«vergessen, wo er geparkt hatte»"),
      ch("¿Qué frase desaconseja?", ["La vida sigue", "Me faltan las palabras", "Lo siento", "Contá conmigo"], "«Das wissen sie»"),
      tf("Según ella, en un funeral no hay que reírse.", false, "«Unbedingt»"),
      tf("Un gesto práctico también puede consolar.", true, "«Oder man spült das Geschirr»"),
    ]),
  "rechthaben-c1": listening("una terapia de pareja particular", "Seguir una conversación larga en la que nadie quiere ceder.", "En un consultorio", "Una terapeuta atiende a un hombre que siempre tiene razón", [
      ["f", "Frau Aydin", "Herr Brandt, Ihre Frau wollte heute mitkommen. Wo ist sie?", "Señor Brandt, su mujer quería venir hoy. ¿Dónde está?"],
      ["m", "Herr Brandt", "Sie sagte, der Termin sei um drei. Ich sagte, um vier.", "Ella dijo que el turno era a las tres. Yo dije que a las cuatro."],
      ["f", "Frau Aydin", "Der Termin war um drei.", "El turno era a las tres."],
      ["m", "Herr Brandt", "Dann ging Ihre Uhr falsch.", "Entonces su reloj andaba mal."],
      ["f", "Frau Aydin", "Merken Sie, was gerade passiert?", "¿Se da cuenta de lo que está pasando?"],
      ["m", "Herr Brandt", "Ja, Sie wollen das letzte Wort haben.", "Sí, usted quiere tener la última palabra."],
      ["f", "Frau Aydin", "Was wäre so schlimm daran, einmal unrecht zu haben?", "¿Qué tendría de tan malo no tener razón por una vez?"],
      ["m", "Herr Brandt", "Mein Vater hat nie einen Fehler zugegeben. Nicht einmal, als er das Garagentor vergessen hatte.", "Mi padre nunca admitió un error. Ni siquiera cuando se olvidó del portón del garaje."],
      ["f", "Frau Aydin", "Vergessen zu schließen?", "¿Se olvidó de cerrarlo?"],
      ["m", "Herr Brandt", "Zu öffnen.", "De abrirlo."],
      ["f", "Frau Aydin", "Und wie fanden Sie das als Kind?", "¿Y a usted, de chico, qué le parecía?"],
      ["m", "Herr Brandt", "Einsam, ehrlich gesagt. Es saß ja nie jemand gern neben ihm im Auto.", "Solitario, la verdad. Es que a nadie le gustaba ir sentado al lado de él en el auto."],
    ], [
      ch("¿Por qué no está la mujer de Herr Brandt?", ["Discutieron por la hora", "Está enferma", "No cree en la terapia", "Se perdió"], "«der Termin sei um drei. Ich sagte, um vier»"),
      ch("¿Quién tenía razón sobre el turno?", ["La mujer", "Herr Brandt", "Los dos", "Nadie"], "«Der Termin war um drei»"),
      ch("¿Qué le pasó al padre con el portón?", ["Salió sin abrirlo", "Lo dejó abierto", "Lo vendió", "Lo pintó"], "«Zu öffnen»"),
      ch("¿Qué reconoce Herr Brandt al final?", ["Que tener siempre razón aísla", "Que su padre manejaba bien", "Que quiere otro auto", "Que la terapeuta se equivoca"], "«Einsam, ehrlich gesagt»"),
      tf("Herr Brandt le echa la culpa al reloj de la terapeuta.", true, "«Dann ging Ihre Uhr falsch»"),
      tf("El padre solía pedir disculpas.", false, "«Mein Vater hat nie einen Fehler zugegeben»"),
    ]),
  "klatsch-c1": listening("una columnista de chismes se arrepiente", "Seguir una entrevista larga sobre los límites de contar cosas ajenas.", "En la radio", "Un periodista entrevista a una excolumnista de chismes", [
      ["m", "Herr Neumann", "Frau Beck, zwanzig Jahre lang haben Sie über Prominente geschrieben. Warum haben Sie aufgehört?", "Señora Beck, durante veinte años escribió sobre famosos. ¿Por qué dejó?"],
      ["f", "Frau Beck", "Weil eines Tages jemand über mich geschrieben hat.", "Porque un día alguien escribió sobre mí."],
      ["m", "Herr Neumann", "Und stimmte es?", "¿Y era cierto?"],
      ["f", "Frau Beck", "Nein. Man behauptete, ich sei mit meinem Gärtner durchgebrannt.", "No. Afirmaban que me había fugado con mi jardinero."],
      ["m", "Herr Neumann", "Haben Sie einen Gärtner?", "¿Tiene jardinero?"],
      ["f", "Frau Beck", "Ich habe nicht einmal einen Balkon.", "No tengo ni balcón."],
      ["m", "Herr Neumann", "Was haben Sie daraus gelernt?", "¿Qué aprendió de eso?"],
      ["f", "Frau Beck", "Dass «Man munkelt» ein sehr bequemer Satz ist. Niemand muss dafür geradestehen.", "Que «se rumorea» es una frase muy cómoda. Nadie tiene que responder por ella."],
      ["m", "Herr Neumann", "Ist Klatsch denn immer schlecht?", "¿Entonces el chisme siempre es malo?"],
      ["f", "Frau Beck", "Nein. Klatsch verbindet. Meine Großmutter wusste immer, wer im Dorf Hilfe brauchte.", "No. El chisme une. Mi abuela siempre sabía quién necesitaba ayuda en el pueblo."],
      ["m", "Herr Neumann", "Und wo liegt die Grenze?", "¿Y dónde está el límite?"],
      ["f", "Frau Beck", "Ich frage mich: Würde ich es auch erzählen, wenn die Person hinter mir stünde?", "Me pregunto: ¿lo contaría también si la persona estuviera atrás mío?"],
    ], [
      ch("¿Qué se dijo de Frau Beck?", ["Que se había fugado con su jardinero", "Que era millonaria", "Que tenía un castillo", "Que mentía sobre su edad"], "«mit meinem Gärtner durchgebrannt»"),
      ch("¿Cómo sabemos que el rumor era absurdo?", ["No tiene ni balcón", "No tiene marido", "Odia las plantas", "El jardinero lo negó"], "«Ich habe nicht einmal einen Balkon»"),
      ch("¿Qué critica de «Man munkelt»?", ["Que nadie se hace responsable", "Que es muy antiguo", "Que es mala gramática", "Que nadie lo usa"], "«Niemand muss dafür geradestehen»"),
      ch("¿Cuál es su regla?", ["Contarlo solo si lo diría con la persona presente", "No hablar de nadie nunca", "Preguntarle a su abuela", "Escribirlo antes"], "«wenn die Person hinter mir stünde»"),
      tf("Para ella, todo chisme es malo.", false, "«Klatsch verbindet»"),
      tf("La abuela usaba lo que sabía para ayudar.", true, "«wer im Dorf Hilfe brauchte»"),
    ]),
  "gewissen-c1": listening("un dilema en el hospital", "Seguir una conversación larga entre dos enfermeros sobre decir la verdad.", "En la sala de descanso", "Dos enfermeros en el turno de noche", [
      ["m", "Ben", "Herr Klein hat mich schon wieder nach seiner Frau gefragt.", "El señor Klein me volvió a preguntar por su mujer."],
      ["f", "Anna", "Und was hast du gesagt?", "¿Y qué le dijiste?"],
      ["m", "Ben", "Dass sie morgen kommt. Sie ist seit sechs Jahren tot, Anna.", "Que viene mañana. Murió hace seis años, Anna."],
      ["f", "Anna", "Er vergisst es jeden Tag. Letzte Woche habe ich ihm die Wahrheit gesagt.", "Se lo olvida todos los días. La semana pasada yo le dije la verdad."],
      ["m", "Ben", "Und?", "¿Y?"],
      ["f", "Anna", "Er hat geweint, als hätte er es zum ersten Mal gehört. Eine Stunde später hat er wieder gefragt.", "Lloró como si lo oyera por primera vez. Una hora después volvió a preguntar."],
      ["m", "Ben", "Ich lüge nicht gern. Aber soll er jeden Tag neu trauern?", "No me gusta mentir. Pero ¿tiene que hacer el duelo de nuevo todos los días?"],
      ["f", "Anna", "Das kann ich mit meinem Gewissen auch nicht vereinbaren.", "Eso a mí tampoco me lo permite la conciencia."],
      ["m", "Ben", "Wo zieht man da die Grenze?", "¿Dónde se pone ahí el límite?"],
      ["f", "Anna", "Ich mache es jetzt anders. Ich sage: «Erzählen Sie mir von ihr.»", "Yo ahora hago otra cosa. Digo: «Cuénteme de ella»."],
      ["m", "Ben", "Und dann?", "¿Y entonces?"],
      ["f", "Anna", "Dann lächelt er, und ich muss weder lügen noch ihm wehtun.", "Entonces sonríe, y yo no tengo que mentir ni lastimarlo."],
    ], [
      ch("¿Qué le pasa a Herr Klein?", ["Olvida que su mujer murió", "No quiere comer", "Se quiere ir a su casa", "No duerme"], "«Er vergisst es jeden Tag»"),
      ch("¿Qué pasó cuando Anna dijo la verdad?", ["Lloró como la primera vez", "Se enojó", "No la escuchó", "Se alegró"], "«als hätte er es zum ersten Mal gehört»"),
      ch("¿Qué hizo Ben?", ["Dijo que ella viene mañana", "Dijo la verdad", "Llamó al médico", "Cambió de tema"], "«Dass sie morgen kommt»"),
      ch("¿Cuál es la solución de Anna?", ["Pedirle que cuente de ella", "Mentirle", "No contestar", "Mostrarle una foto"], "«Erzählen Sie mir von ihr»"),
      tf("A Ben le da lo mismo mentir.", false, "«Ich lüge nicht gern»"),
      tf("La mujer murió hace seis años.", true, "«Sie ist seit sechs Jahren tot»"),
    ]),
};

const T: Record<string, Lesson> = {
  "trost-c1": thema("palabras del duelo", "🕊️", "Sumar palabras sobre perder y recordar.", ["Estas palabras aparecen en tarjetas, avisos y discursos."], ["Recordar."], [
    w("die Trauerfeier", "el funeral (la ceremonia)", "⛪", "Die Trauerfeier endete mit seinem Lieblingslied: einem Marsch.", "El funeral terminó con su canción preferida: una marcha."),
    w("die Hinterlassenschaft", "el legado", "📜", "Die Hinterlassenschaft der Tante bestand aus neunzig Teekannen.", "El legado de la tía consistía en noventa teteras."),
    w("der Trostspender", "el que da consuelo", "🐕", "Der Trostspender hatte vier Pfoten und roch nach Regen.", "El que daba consuelo tenía cuatro patas y olía a lluvia."),
  ], [
      cz("Die ___ der Tante bestand aus neunzig Teekannen.", "El legado de la tía consistía en noventa teteras.", ["Hinterlassenschaft", "Nachbarschaft", "Freundschaft", "Mannschaft"], "Hinterlassenschaft", "Lo que alguien deja al morir."),
      cz("Die ___ endete mit seinem Lieblingslied: einem Marsch.", "El funeral terminó con su canción preferida: una marcha.", ["Trauerfeier", "Geburtstagsfeier", "Trauung", "Feuerwehr"], "Trauerfeier", "«die Trauer» + «die Feier»."),
      { kind: "build", es: "El que daba consuelo tenía cuatro patas y olía a lluvia", answer: "Der Trostspender hatte vier Pfoten und roch nach Regen", extra: ["dem", "riecht", "hat"] },
      { kind: "write", es: "Decí que el legado de la tía consistía en noventa teteras.", references: ["Die Hinterlassenschaft der Tante bestand aus neunzig Teekannen", "Aus neunzig Teekannen bestand die Hinterlassenschaft der Tante"] },
      { kind: "dictation", de: "Die Trauerfeier endete mit seinem Lieblingslied: einem Marsch", es: "El funeral terminó con su canción preferida: una marcha" },
    ], "El testamento", "Dos hermanos abren una caja de su tía", [
      ["f", "Lea", "Tante Gerda hat uns etwas hinterlassen.", "La tía Gerda nos dejó algo."],
      ["m", "Max", "Geld? Schmuck?", "¿Plata? ¿Joyas?"],
      ["f", "Lea", "Teekannen. Und einen Zettel: «Jetzt müsst ihr euch endlich zum Tee treffen.»", "Teteras. Y un papelito: «Ahora por fin se van a tener que juntar a tomar el té»."],
      ["m", "Max", "Typisch. Um vier bei dir?", "Típico. ¿A las cuatro en tu casa?"],
    ], [
      ch("¿Qué quería la tía con su legado?", ["Que se juntaran más", "Que vendieran las teteras", "Que se pelearan", "Que tomaran café"], "«endlich zum Tee treffen»"),
      ch("¿Qué hay en la caja?", ["Teteras y un papelito", "Dinero", "Joyas", "Cartas de amor"], "«Teekannen. Und einen Zettel»"),
      tf("Max acepta el pedido de la tía.", true, "«Um vier bei dir?»"),
    ]),
  "rechthaben-c1": thema("palabras de la terquedad", "🐏", "Sumar palabras sobre personas que no aflojan.", ["Estas palabras aparecen en familias y reuniones de consorcio."], ["No aflojar."], [
    w("der Besserwisser", "el sabelotodo", "🤓", "Der Besserwisser korrigierte sogar das Kreuzworträtsel.", "El sabelotodo corrigió hasta el crucigrama."),
    w("der Dickkopf", "el cabeza dura", "🐂", "Der Dickkopf trägt im Schnee Sandalen, aus Prinzip.", "El cabeza dura usa sandalias en la nieve, por principio."),
    w("die Rechthaberei", "la manía de tener razón", "☝️", "Die Rechthaberei liegt bei uns in der Familie, bestreitet Opa.", "La manía de tener razón nos viene de familia, cosa que el abuelo niega."),
  ], [
      cz("Der ___ korrigierte sogar das Kreuzworträtsel.", "El sabelotodo corrigió hasta el crucigrama.", ["Besserwisser", "Türsteher", "Gärtner", "Bäcker"], "Besserwisser", "Todo lo sabe mejor."),
      cz("Der ___ trägt im Schnee Sandalen, aus Prinzip.", "El cabeza dura usa sandalias en la nieve, por principio.", ["Dickkopf", "Kochtopf", "Knopf", "Salatkopf"], "Dickkopf", "Literal: «cabeza gorda»."),
      { kind: "build", es: "La manía de tener razón nos viene de familia, cosa que el abuelo niega", answer: "Die Rechthaberei liegt bei uns in der Familie, bestreitet Opa", extra: ["dem", "liegen", "unsere"] },
      { kind: "write", es: "Decí que el cabeza dura usa sandalias en la nieve.", references: ["Der Dickkopf trägt im Schnee Sandalen", "Im Schnee trägt der Dickkopf Sandalen"] },
      { kind: "dictation", de: "Der Besserwisser korrigierte sogar das Kreuzworträtsel", es: "El sabelotodo corrigió hasta el crucigrama" },
    ], "En el museo", "Una guía y un visitante", [
      ["f", "Frau Beck", "Dieses Gemälde stammt aus dem Jahr 1650.", "Este cuadro es del año 1650."],
      ["m", "Herr Klein", "1651, wenn ich mich nicht irre.", "De 1651, si no me equivoco."],
      ["f", "Frau Beck", "Sie irren sich.", "Se equivoca."],
      ["m", "Herr Klein", "Das wäre das erste Mal.", "Sería la primera vez."],
      ["f", "Frau Beck", "Herr Klein, das ist der Ausgang. Den Tag dürfen Sie selbst wählen.", "Señor Klein, esa es la salida. El día lo puede elegir usted."],
    ], [
      ch("¿Qué corrige Herr Klein?", ["El año del cuadro", "El nombre del pintor", "El precio", "El horario"], "«1651, wenn ich mich nicht irre»"),
      ch("¿Qué le insinúa la guía?", ["Que se vaya", "Que vuelva mañana", "Que compre el cuadro", "Que ella se equivocó"], "«das ist der Ausgang»"),
      tf("Herr Klein cree que nunca se equivoca.", true, "«Das wäre das erste Mal»"),
    ]),
  "klatsch-c1": thema("palabras del chisme", "🐦", "Sumar palabras sobre hablar de los demás.", ["Estas palabras aparecen en escaleras, oficinas y revistas."], ["Hablar de otros."], [
    w("das Lästermaul", "el lengua larga", "👅", "Das Lästermaul schwieg nur beim Zahnarzt.", "El lengua larga solo se callaba en el dentista."),
    w("die Verschwiegenheit", "la reserva (guardar un secreto)", "🔒", "Die Verschwiegenheit unseres Friseurs hat ihren Preis.", "La reserva de nuestro peluquero tiene su precio."),
    w("der Buschfunk", "el radiopasillo", "📻", "Der Buschfunk meldete die Kündigung vor dem Chef.", "Radiopasillo anunció el despido antes que el jefe."),
  ], [
      cz("Der ___ meldete die Kündigung vor dem Chef.", "Radiopasillo anunció el despido antes que el jefe.", ["Buschfunk", "Rundfunk", "Busfahrer", "Blumenstrauß"], "Buschfunk", "Literal: «la radio de la selva»."),
      cz("Die ___ unseres Friseurs hat ihren Preis.", "La reserva de nuestro peluquero tiene su precio.", ["Verschwiegenheit", "Vergangenheit", "Gelegenheit", "Schönheit"], "Verschwiegenheit", "De «schweigen» = callar."),
      { kind: "build", es: "El lengua larga solo se callaba en el dentista", answer: "Das Lästermaul schwieg nur beim Zahnarzt", extra: ["der", "schweigt", "bei"] },
      { kind: "write", es: "Decí que la reserva de nuestro peluquero tiene su precio.", references: ["Die Verschwiegenheit unseres Friseurs hat ihren Preis", "Ihren Preis hat die Verschwiegenheit unseres Friseurs"] },
      { kind: "dictation", de: "Der Buschfunk meldete die Kündigung vor dem Chef", es: "Radiopasillo anunció el despido antes que el jefe" },
    ], "En la peluquería", "Una clienta y su peluquero", [
      ["f", "Frau Aydin", "Sie sind so still heute, Ole. Gibt es nichts Neues?", "Está muy callado hoy, Ole. ¿No hay novedades?"],
      ["m", "Ole", "Ich darf nichts sagen. Verschwiegenheit!", "No puedo decir nada. ¡Reserva!"],
      ["f", "Frau Aydin", "Und wenn ich zwanzig Euro Trinkgeld gebe?", "¿Y si le doy veinte euros de propina?"],
      ["m", "Ole", "Setzen Sie sich bequem hin. Es begann im Mai.", "Póngase cómoda. Empezó en mayo."],
    ], [
      ch("¿Qué hace que Ole hable?", ["La propina", "Una amenaza", "El aburrimiento", "Un secreto de ella"], "«zwanzig Euro Trinkgeld»"),
      ch("¿Cuándo empezó la historia?", ["En mayo", "En marzo", "Ayer", "En invierno"], "«Es begann im Mai»"),
      tf("La reserva de Ole es absoluta.", false, "Habla a cambio de propina."),
    ]),
  "gewissen-c1": thema("palabras de la conciencia", "😇", "Sumar palabras sobre mentiras chicas y culpas.", ["Estas palabras aparecen en confesiones de todos los días."], ["Decidir bien."], [
    w("die Notlüge", "la mentira piadosa", "🤥", "Die Notlüge betraf nur die Frisur der Braut.", "La mentira piadosa se refería solo al peinado de la novia."),
    w("die Gewissensbisse", "los remordimientos", "😖", "Die Gewissensbisse kamen nach dem letzten Stück Torte.", "Los remordimientos llegaron después de la última porción de torta.", ""),
    w("das Schlupfloch", "la escapatoria legal", "🕳️", "Das Schlupfloch im Gesetz war groß genug für drei Banken.", "La escapatoria de la ley era tan grande que entraban tres bancos."),
  ], [
      cz("Die ___ betraf nur die Frisur der Braut.", "La mentira piadosa se refería solo al peinado de la novia.", ["Notlüge", "Notbremse", "Notiz", "Fluglinie"], "Notlüge", "Mentira por necesidad o cortesía."),
      cz("Das ___ im Gesetz war groß genug für drei Banken.", "La escapatoria de la ley era tan grande que entraban tres bancos.", ["Schlupfloch", "Schlüsselloch", "Knopfloch", "Nasenloch"], "Schlupfloch", "Un hueco por donde escaparse."),
      { kind: "build", es: "Los remordimientos llegaron después de la última porción de torta", answer: "Die Gewissensbisse kamen nach dem letzten Stück Torte", extra: ["der", "kommen", "Stücke"] },
      { kind: "write", es: "Decí que la mentira piadosa se refería solo al peinado de la novia.", references: ["Die Notlüge betraf nur die Frisur der Braut", "Nur die Frisur der Braut betraf die Notlüge"] },
      { kind: "dictation", de: "Das Schlupfloch im Gesetz war groß genug für drei Banken", es: "La escapatoria de la ley era tan grande que entraban tres bancos" },
    ], "El último pedazo", "Dos hermanos frente a una heladera", [
      ["f", "Mia", "Wer hat meine Torte gegessen?", "¿Quién se comió mi torta?"],
      ["m", "Jan", "Ich habe keine Ahnung.", "No tengo idea."],
      ["f", "Mia", "Du hast Sahne an der Nase.", "Tenés crema en la nariz."],
      ["m", "Jan", "Das sind meine Gewissensbisse.", "Son mis remordimientos."],
    ], [
      ch("¿Qué delata a Jan?", ["La crema en la nariz", "Un plato sucio", "Un testigo", "Las migas"], "«Du hast Sahne an der Nase»"),
      ch("¿Qué se comió Jan?", ["La torta de Mia", "El queso", "La sopa", "Una manzana"], "«Wer hat meine Torte gegessen?»"),
      tf("Jan confesó de entrada.", false, "«Ich habe keine Ahnung»"),
    ]),
};

const F = {
  "trost-c1": { prompt: "Escribile una carta a un amigo que perdió a alguien: qué sentiste al enterarte, un recuerdo concreto de esa persona, qué le ofrecés y qué no hace falta que haga.", focus: ["Mir fehlen die Worte", "… hat uns viel bedeutet", "Lass dir Zeit / Du musst da nicht allein durch"], minSentences: 7 },
  "rechthaben-c1": { prompt: "Contá una discusión absurda en la que querías tener razón a toda costa: por qué empezó, qué dijo cada uno, cuándo te diste cuenta y cómo terminó.", focus: ["Darum ging es gar nicht", "das letzte Wort haben", "die Kirche im Dorf lassen"], minSentences: 7 },
  "klatsch-c1": { prompt: "Contá un rumor que resultó ser falso (real o inventado): quién lo empezó, cómo creció, qué consecuencias tuvo y qué harías hoy si te lo contaran.", focus: ["Man munkelt, … + Konjunktiv I", "aus zuverlässiger Quelle", "Da ist nichts dran"], minSentences: 7 },
  "gewissen-c1": { prompt: "Contá un dilema en el que las dos opciones tenían un precio: qué estaba en juego, qué decidiste, qué te dijo la conciencia y si hoy harías lo mismo.", focus: ["in einer Zwickmühle stecken", "mit meinem Gewissen (nicht) vereinbaren", "die Grenze ziehen"], minSentences: 7 },
};

export const PACK_LEBEN_82: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
