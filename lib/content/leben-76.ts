// B2: el lujo, la patria chica, los videojuegos, la ambición.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("luxus-b2", "¿Qué es el lujo?", "💎", "B2", "Discutir qué es superfluo y qué vale la pena.", [
    lesson("b2-lx-genug", "Lo que sobra y lo que falta", "Definir el lujo y cuestionar el consumo.", "🥂", [
      v("Luxus bedeutet für mich, ausschlafen zu können.", "Para mí, lujo significa poder dormir hasta tarde.", "🛌", "Luxus bedeutet für mich, ausschlafen zu können. Yachten machen mich seekrank.", "Para mí, lujo significa poder dormir hasta tarde. Los yates me marean."),
      v("Das kann ich mir beim besten Willen nicht leisten.", "Eso no me lo puedo permitir ni con la mejor voluntad.", "💸", "Das kann ich mir beim besten Willen nicht leisten. Nicht einmal die Tüte dazu.", "Eso no me lo puedo permitir ni con la mejor voluntad. Ni siquiera la bolsa."),
      v("Was der eine wegwirft, wäre für den anderen ein Vermögen.", "Lo que uno tira, para otro sería una fortuna.", "⚖️", "Was der eine wegwirft, wäre für den anderen ein Vermögen. Darüber spricht man beim Sekt ungern.", "Lo que uno tira, para otro sería una fortuna. De eso no gusta hablar con el champán en la mano."),
      v("Teuer ist nicht zwangsläufig besser.", "Caro no es necesariamente mejor.", "🏷️", "Teuer ist nicht zwangsläufig besser. Der Wein für neunzig Euro schmeckte nach Keller.", "Caro no es necesariamente mejor. El vino de noventa euros tenía gusto a sótano."),
      v("Man gewöhnt sich erschreckend schnell an Bequemlichkeit.", "Uno se acostumbra asustadoramente rápido a la comodidad.", "🛋️", "Man gewöhnt sich erschreckend schnell an Bequemlichkeit. Seit dem Aufzug habe ich Treppen vergessen.", "Uno se acostumbra asustadoramente rápido a la comodidad. Desde que hay ascensor me olvidé de las escaleras."),
      v("Sie protzt gern mit ihrer Handtasche.", "Le gusta hacer ostentación de su cartera.", "👜", "Sie protzt gern mit ihrer Handtasche. Darin ist nur ein Kaugummi.", "Le gusta hacer ostentación de su cartera. Adentro hay solo un chicle.", "«protzen mit» + dativo."),
    ], [
      cz("Das kann ich ___ beim besten Willen nicht leisten.", "Eso no me lo puedo permitir ni con la mejor voluntad.", ["mir", "mich", "sich", "ich"], "mir", "«sich etwas leisten»: dativo."),
      cz("Man gewöhnt sich erschreckend schnell ___ Bequemlichkeit.", "Uno se acostumbra asustadoramente rápido a la comodidad.", ["an", "auf", "zu", "mit"], "an", "«sich gewöhnen an» + acusativo."),
      cz("Sie protzt gern ___ ihrer Handtasche.", "Le gusta hacer ostentación de su cartera.", ["mit", "von", "über", "für"], "mit", "«protzen mit»."),
      cz("Teuer ist nicht ___ besser.", "Caro no es necesariamente mejor.", ["zwangsläufig", "zwanzigmal", "zufällig", "zweifelhaft"], "zwangsläufig", "= necesariamente."),
      { kind: "build", es: "Para mí, lujo significa poder dormir hasta tarde", answer: "Luxus bedeutet für mich, ausschlafen zu können", extra: ["mir", "einschlafen", "kann"] },
      { kind: "write", es: "Decí que caro no es necesariamente mejor.", references: ["Teuer ist nicht zwangsläufig besser", "Teuer ist nicht unbedingt besser"] },
      { kind: "dictation", de: "Was der eine wegwirft, wäre für den anderen ein Vermögen", es: "Lo que uno tira, para otro sería una fortuna" },
      { kind: "speak", de: "Man gewöhnt sich erschreckend schnell an Bequemlichkeit", es: "Uno se acostumbra asustadoramente rápido a la comodidad" },
    ], "El reloj de oro", "Dos amigos en una joyería", [
      ["m", "Max", "Diese Uhr kostet zwölftausend Euro.", "Este reloj cuesta doce mil euros."],
      ["f", "Anna", "Und was kann sie, was meine nicht kann?", "¿Y qué puede hacer que no pueda el mío?"],
      ["m", "Max", "Sie geht nur drei Sekunden pro Jahr falsch.", "Se atrasa solo tres segundos por año."],
      ["f", "Anna", "Du kommst jeden Tag eine halbe Stunde zu spät.", "Vos llegás todos los días media hora tarde."],
      ["m", "Max", "Eben. Dann wenigstens mit Stil.", "Justamente. Entonces, al menos con estilo."],
    ], [
      ch("¿Qué argumento técnico da Max?", ["El reloj es muy preciso", "Es resistente al agua", "Es liviano", "Tiene garantía"], "«nur drei Sekunden pro Jahr»"),
      ch("¿Por qué es absurdo ese argumento?", ["Max siempre llega tarde", "Max no tiene plata", "El reloj está roto", "Anna es relojera"], "«jeden Tag eine halbe Stunde zu spät»"),
      tf("Max al final habla de estilo, no de utilidad.", true, "«wenigstens mit Stil»"),
    ], ["«sich etwas leisten können» = poder permitírselo; «sich etwas gönnen» = darse un gusto."], []),
  ], "Sos periodista de una revista alemana y preparás una nota sobre el lujo. Tratás de usted. Le preguntás al usuario qué es lujo para él/ella, en qué gasta de más y qué le parece ofensivo.", "Guten Tag! Worauf möchten Sie auf keinen Fall verzichten?", "¡Buen día! ¿A qué no quisiera renunciar de ninguna manera?"),

  unit("heimat-b2", "¿De dónde sos?", "🏡", "B2", "Hablar de pertenencia, raíces y lugares propios.", [
    lesson("b2-hm-wurzel", "Un lugar o un gusto", "Explicar qué te hace sentir en casa.", "🥨", [
      v("Heimat ist kein Ort, sondern ein Gefühl.", "El hogar no es un lugar, sino un sentimiento.", "💞", "Heimat ist kein Ort, sondern ein Gefühl. Bei mir riecht es nach Milanesas.", "El hogar no es un lugar, sino un sentimiento. El mío huele a milanesas."),
      v("Ich fühle mich an zwei Orten zu Hause.", "Me siento en casa en dos lugares.", "🌍", "Ich fühle mich an zwei Orten zu Hause. Und an beiden fehlt mir etwas.", "Me siento en casa en dos lugares. Y en los dos me falta algo."),
      v("Kaum bin ich dort, spreche ich wieder Dialekt.", "Apenas llego ahí, vuelvo a hablar en dialecto.", "🗣️", "Kaum bin ich dort, spreche ich wieder Dialekt. Mein Mann braucht dann Untertitel.", "Apenas llego ahí, vuelvo a hablar en dialecto. Mi marido entonces necesita subtítulos.", "«kaum» + inversión = apenas."),
      v("Man lernt sein Land erst aus der Ferne kennen.", "Uno conoce su país recién desde lejos.", "🔭", "Man lernt sein Land erst aus der Ferne kennen. Und sein Brot erst recht.", "Uno conoce su país recién desde lejos. Y su pan, con más razón."),
      v("Auf die Frage nach meiner Herkunft habe ich drei Antworten.", "A la pregunta por mi origen tengo tres respuestas.", "❓", "Auf die Frage nach meiner Herkunft habe ich drei Antworten. Eine kurze, eine lange und Schweigen.", "A la pregunta por mi origen tengo tres respuestas. Una corta, una larga y el silencio."),
      v("Das Dorf meiner Kindheit gibt es so nicht mehr.", "El pueblo de mi infancia ya no existe tal cual.", "🏘️", "Das Dorf meiner Kindheit gibt es so nicht mehr. Der Spielplatz ist jetzt ein Kreisverkehr.", "El pueblo de mi infancia ya no existe tal cual. La plaza de juegos ahora es una rotonda."),
    ], [
      cz("Heimat ist kein Ort, ___ ein Gefühl.", "El hogar no es un lugar, sino un sentimiento.", ["sondern", "aber", "oder", "denn"], "sondern", "«kein … sondern» = no… sino."),
      cz("___ bin ich dort, spreche ich wieder Dialekt.", "Apenas llego ahí, vuelvo a hablar en dialecto.", ["Kaum", "Wenn", "Als", "Obwohl"], "Kaum", "«kaum» + verbo."),
      cz("Auf die Frage ___ meiner Herkunft habe ich drei Antworten.", "A la pregunta por mi origen tengo tres respuestas.", ["nach", "von", "über", "für"], "nach", "«die Frage nach» + dativo."),
      cz("Das Dorf ___ Kindheit gibt es so nicht mehr.", "El pueblo de mi infancia ya no existe tal cual.", ["meiner", "meine", "meinem", "meines"], "meiner", "Genitivo femenino."),
      { kind: "build", es: "Me siento en casa en dos lugares", answer: "Ich fühle mich an zwei Orten zu Hause", extra: ["mir", "Orte", "nach"] },
      { kind: "write", es: "Decí que uno conoce su país recién desde lejos.", references: ["Man lernt sein Land erst aus der Ferne kennen", "Erst aus der Ferne lernt man sein Land kennen"] },
      { kind: "dictation", de: "Kaum bin ich dort, spreche ich wieder Dialekt", es: "Apenas llego ahí, vuelvo a hablar en dialecto" },
      { kind: "speak", de: "Heimat ist kein Ort, sondern ein Gefühl", es: "El hogar no es un lugar, sino un sentimiento" },
    ], "¿Y de verdad de dónde?", "Dos personas en una fiesta", [
      ["m", "Herr Neumann", "Und woher kommen Sie?", "¿Y usted de dónde es?"],
      ["f", "Frau Aydin", "Aus Köln.", "De Colonia."],
      ["m", "Herr Neumann", "Nein, ich meine: ursprünglich.", "No, me refiero a originalmente."],
      ["f", "Frau Aydin", "Ach so! Ursprünglich aus dem Krankenhaus in Köln-Kalk.", "¡Ah, claro! Originalmente, del hospital de Köln-Kalk."],
      ["m", "Herr Neumann", "Verstehe. Und ich bin wohl ein Dorftrottel.", "Entiendo. Y yo debo ser el tonto del pueblo."],
      ["f", "Frau Aydin", "Ursprünglich oder jetzt gerade?", "¿Originalmente o ahora mismo?"],
    ], [
      ch("¿Qué insinúa la pregunta de Herr Neumann?", ["Que ella no puede ser de Colonia", "Que le gusta Colonia", "Que se conocen", "Que está perdido"], "«ich meine: ursprünglich»"),
      ch("¿Cómo responde Frau Aydin?", ["Con ironía", "Con enojo abierto", "Con tristeza", "Se va"], "«aus dem Krankenhaus in Köln-Kalk»"),
      tf("Al final, Herr Neumann nota que metió la pata.", true, "«ich bin wohl ein Dorftrottel»"),
    ], ["«Heimat» no tiene traducción exacta: patria chica, hogar, lugar de pertenencia."], []),
  ], "Hacés un documental en Alemania sobre pertenencia. Tratás de usted. Le preguntás al usuario qué lugar siente propio, qué olor o comida se lo recuerda y si se puede tener más de uno.", "Guten Tag! Wenn Sie das Wort «Heimat» hören, woran denken Sie zuerst?", "¡Buen día! Cuando oye la palabra «Heimat», ¿en qué piensa primero?"),

  unit("spielen-b2", "Un nivel más", "🎮", "B2", "Debatir sobre videojuegos: arte, vicio o deporte.", [
    lesson("b2-sp-level", "Cinco minutos y termino", "Defender o criticar los videojuegos.", "🕹️", [
      v("Ich spiele nur noch dieses eine Level zu Ende.", "Juego solo este nivel hasta el final.", "🎮", "Ich spiele nur noch dieses eine Level zu Ende. Das war vor vier Stunden.", "Juego solo este nivel hasta el final. Eso fue hace cuatro horas."),
      v("Beim Spielen taucht man in eine andere Welt ein.", "Jugando, uno se sumerge en otro mundo.", "🌌", "Beim Spielen taucht man in eine andere Welt ein. Dort räume ich sogar freiwillig auf.", "Jugando, uno se sumerge en otro mundo. Ahí hasta ordeno por propia voluntad."),
      v("Angeblich machen Computerspiele dumm.", "Supuestamente, los videojuegos vuelven tonto.", "🧪", "Angeblich machen Computerspiele dumm. Das behauptet jemand, der gegen mich verloren hat.", "Supuestamente, los videojuegos vuelven tonto. Eso lo afirma alguien que perdió contra mí."),
      v("Bedenklich wird es, wenn Freunde und Schlaf zu kurz kommen.", "Se vuelve preocupante cuando se descuidan los amigos y el sueño.", "😴", "Bedenklich wird es, wenn Freunde und Schlaf zu kurz kommen. Das gilt übrigens auch für Büros.", "Se vuelve preocupante cuando se descuidan los amigos y el sueño. Eso vale también para las oficinas, dicho sea de paso.", "«zu kurz kommen» = quedar relegado."),
      v("Manche Spiele erzählen besser als mancher Film.", "Algunos juegos narran mejor que más de una película.", "🎬", "Manche Spiele erzählen besser als mancher Film. Und man darf dabei sterben.", "Algunos juegos narran mejor que más de una película. Y además uno puede morirse."),
      v("Er lässt sich viel zu leicht ablenken.", "Se deja distraer con demasiada facilidad.", "🦋", "Er lässt sich viel zu leicht ablenken. Oh, eine Nachricht!", "Se deja distraer con demasiada facilidad. ¡Uy, un mensaje!"),
    ], [
      cz("Beim Spielen taucht man in eine andere Welt ___.", "Jugando, uno se sumerge en otro mundo.", ["ein", "an", "aus", "ab"], "ein", "«eintauchen in» + acusativo."),
      cz("Er ___ sich viel zu leicht ablenken.", "Se deja distraer con demasiada facilidad.", ["lässt", "lasst", "lassen", "hat"], "lässt", "«sich ablenken lassen»."),
      cz("Bedenklich wird es, wenn Freunde und Schlaf zu kurz ___.", "Se vuelve preocupante cuando se descuidan los amigos y el sueño.", ["kommen", "werden", "sind", "gehen"], "kommen", "Expresión: «zu kurz kommen»."),
      cz("___ machen Computerspiele dumm.", "Supuestamente, los videojuegos vuelven tonto.", ["Angeblich", "Endlich", "Ziemlich", "Neulich"], "Angeblich", "«angeblich» = según dicen."),
      { kind: "build", es: "Juego solo este nivel hasta el final", answer: "Ich spiele nur noch dieses eine Level zu Ende", extra: ["dieser", "am", "schon"] },
      { kind: "write", es: "Decí que él se deja distraer con demasiada facilidad.", references: ["Er lässt sich viel zu leicht ablenken", "Er lässt sich zu leicht ablenken"] },
      { kind: "dictation", de: "Manche Spiele erzählen besser als mancher Film", es: "Algunos juegos narran mejor que más de una película" },
      { kind: "speak", de: "Beim Spielen taucht man in eine andere Welt ein", es: "Jugando, uno se sumerge en otro mundo" },
    ], "La cena está lista", "Un hijo y su madre", [
      ["f", "Eva", "Tim, das Essen wird kalt!", "¡Tim, se enfría la comida!"],
      ["m", "Tim", "Ich spiele nur noch dieses eine Level zu Ende.", "Juego solo este nivel hasta el final."],
      ["f", "Eva", "Gib mal her. Wie springt man?", "A ver, dame. ¿Cómo se salta?"],
      ["m", "Tim", "Mama, das Essen wird kalt.", "Mamá, se enfría la comida."],
      ["f", "Eva", "Nur noch dieses eine Level!", "¡Solo este nivel más!"],
    ], [
      ch("¿Cómo se invierten los papeles?", ["La madre se engancha con el juego", "Tim cocina", "Tim apaga la consola", "La madre se enoja"], "«Nur noch dieses eine Level!»"),
      ch("¿Quién se preocupa por la comida al final?", ["Tim", "Eva", "Nadie", "El padre"], "«Mama, das Essen wird kalt»"),
      tf("Eva apaga el juego.", false, "Se pone a jugar."),
    ], ["Konjunktiv en discurso indirecto: «Der Vorwurf, Spiele machten aggressiv» = según el reproche."], []),
  ], "Moderás un debate en un instituto alemán: ¿los videojuegos son arte, deporte o pérdida de tiempo? Tratás de usted. Le pedís al usuario su postura, ejemplos y qué límite pondría.", "Guten Abend! Spielen Sie selbst, oder schauen Sie nur zu?", "¡Buenas noches! ¿Usted juega, o solo mira?"),

  unit("ehrgeiz-b2", "Querer llegar", "🪜", "B2", "Hablar de ambición, competencia y límites.", [
    lesson("b2-eg-leiter", "Siempre el siguiente escalón", "Valorar la ambición propia y ajena.", "🏆", [
      v("Sie setzt sich immer höhere Ziele.", "Se pone metas cada vez más altas.", "🎯", "Sie setzt sich immer höhere Ziele. Gestern wollte sie nur joggen, heute den Mount Everest.", "Se pone metas cada vez más altas. Ayer solo quería trotar; hoy, el Everest."),
      v("Ohne eine Portion Ehrgeiz kommt man nicht weit.", "Sin una cuota de ambición no se llega lejos.", "🥄", "Ohne eine Portion Ehrgeiz kommt man nicht weit. Mit zwei Portionen kommt man nicht nach Hause.", "Sin una cuota de ambición no se llega lejos. Con dos cuotas no se llega a casa."),
      v("Er ordnet alles seiner Karriere unter.", "Subordina todo a su carrera.", "💼", "Er ordnet alles seiner Karriere unter. Sogar die Hochzeit fand in der Mittagspause statt.", "Subordina todo a su carrera. Hasta el casamiento fue en la pausa del mediodía.", "«unterordnen» + dativo."),
      v("Ich muss niemandem mehr etwas beweisen.", "Ya no tengo que demostrarle nada a nadie.", "🧘", "Ich muss niemandem mehr etwas beweisen. Außer meiner Schwiegermutter.", "Ya no tengo que demostrarle nada a nadie. Salvo a mi suegra."),
      v("Wer stets der Beste sein will, wird selten zufrieden.", "Quien siempre quiere ser el mejor rara vez queda conforme.", "🥇", "Wer stets der Beste sein will, wird selten zufrieden. Der Zweite schläft besser.", "Quien siempre quiere ser el mejor rara vez queda conforme. El segundo duerme mejor."),
      v("Der Preis für den Erfolg war ihr am Ende zu hoch.", "El precio del éxito al final le resultó demasiado alto.", "🧾", "Der Preis für den Erfolg war ihr am Ende zu hoch. Heute züchtet sie Alpakas.", "El precio del éxito al final le resultó demasiado alto. Hoy cría alpacas."),
    ], [
      cz("Er ordnet alles ___ Karriere unter.", "Subordina todo a su carrera.", ["seiner", "seine", "seinen", "seines"], "seiner", "«unterordnen» + dativo femenino."),
      cz("Ich muss ___ mehr etwas beweisen.", "Ya no tengo que demostrarle nada a nadie.", ["niemandem", "niemanden", "niemand", "nichts"], "niemandem", "Dativo: a nadie."),
      cz("Sie setzt ___ immer höhere Ziele.", "Se pone metas cada vez más altas.", ["sich", "ihr", "sie", "mich"], "sich", "«sich Ziele setzen»."),
      cz("Wer ___ der Beste sein will, wird selten zufrieden.", "Quien siempre quiere ser el mejor rara vez queda conforme.", ["stets", "statt", "sonst", "seit"], "stets", "= siempre (formal)."),
      { kind: "build", es: "Sin una cuota de ambición no se llega lejos", answer: "Ohne eine Portion Ehrgeiz kommt man nicht weit", extra: ["einer", "geht", "weiter"] },
      { kind: "write", es: "Decí que ya no tenés que demostrarle nada a nadie.", references: ["Ich muss niemandem mehr etwas beweisen", "Ich muss keinem mehr etwas beweisen"] },
      { kind: "dictation", de: "Wer stets der Beste sein will, wird selten zufrieden", es: "Quien siempre quiere ser el mejor rara vez queda conforme" },
      { kind: "speak", de: "Er ordnet alles seiner Karriere unter", es: "Subordina todo a su carrera" },
    ], "El ascenso", "Una pareja en la cena", [
      ["f", "Lea", "Ich bin befördert worden! Ich leite jetzt ganz Europa!", "¡Me ascendieron! ¡Ahora dirijo toda Europa!"],
      ["m", "Tom", "Glückwunsch! Und was wird aus unserem Urlaub?", "¡Felicitaciones! ¿Y qué pasa con nuestras vacaciones?"],
      ["f", "Lea", "Den musste ich leider der Karriere unterordnen.", "Lamentablemente, las tuve que subordinar a la carrera."],
      ["m", "Tom", "Das hast du bei Deutschland auch schon gesagt.", "Eso ya lo dijiste con Alemania."],
      ["f", "Lea", "Nach der Welt machen wir Pause, versprochen.", "Después del mundo hacemos una pausa, te lo prometo."],
    ], [
      ch("¿Qué logró Lea?", ["Un ascenso", "Un premio", "Un viaje", "Un préstamo"], "«Ich bin befördert worden!»"),
      ch("¿Qué le preocupa a Tom?", ["Las vacaciones postergadas", "El sueldo", "La mudanza", "El jefe"], "«was wird aus unserem Urlaub?»"),
      tf("Es la primera vez que Lea posterga algo por trabajo.", false, "«bei Deutschland auch schon»"),
    ], ["«der Ehrgeiz» = ambición (neutra o positiva); «verbissen» = con los dientes apretados, obsesivo."], []),
  ], "Sos consejero/a laboral en Alemania. Tratás de usted. Le preguntás al usuario qué metas tiene, qué está dispuesto a sacrificar y cuándo sería suficiente; le señalás contradicciones.", "Guten Tag! Wo sehen Sie sich in fünf Jahren, und warum ausgerechnet dort?", "¡Buen día! ¿Dónde se ve en cinco años, y por qué justo ahí?"),
];

const R: Record<string, Lesson> = {
  "luxus-b2": reading("Das goldene Klavier", "Leer sobre un hombre rico y su idea del lujo.", [], [], "Herr Lindner räumt auf",
    ["Herr Lindner konnte sich alles leisten. Er besaß vier Häuser, neun Autos und ein goldenes Klavier, das niemand spielen konnte. Man gewöhnt sich erschreckend schnell an Bequemlichkeit, und so ließ er sich sogar die Post vorlesen. Glücklich war er seit Langem nicht mehr, aber das fiel ihm erst auf, als eines Abends im größten Haus der Strom ausfiel.", "Er saß im Dunkeln und hörte zum ersten Mal den Regen auf dem Dach. In der Küche fand er eine Kerze, trockenes Brot und die Köchin, die gerade nach Hause wollte. Sie teilten das Brot. «Was bedeutet für Sie Luxus?», fragte er. «Dass mich um acht niemand mehr etwas fragt», sagte sie. Am nächsten Tag verkaufte er das Klavier und schaffte die Abendschicht ab. Den Stromausfall wiederholt er seitdem jeden Donnerstag."],
    ["El señor Lindner se podía permitir todo. Poseía cuatro casas, nueve autos y un piano de oro que nadie sabía tocar. Uno se acostumbra asustadoramente rápido a la comodidad, y así se hacía leer hasta el correo. Feliz no era hacía mucho, pero recién lo notó una noche en que se cortó la luz en la casa más grande.", "Estaba sentado a oscuras y oyó por primera vez la lluvia en el techo. En la cocina encontró una vela, pan seco y a la cocinera, que justo se quería ir a casa. Compartieron el pan. «¿Qué significa para usted el lujo?», preguntó él. «Que a las ocho ya nadie me pregunte nada», dijo ella. Al día siguiente vendió el piano y eliminó el turno de la noche. El corte de luz lo repite desde entonces todos los jueves."],
    [ch("¿Cuándo notó que no era feliz?", ["En un corte de luz", "Al vender las casas", "En su cumpleaños", "Tocando el piano"], "«als eines Abends … der Strom ausfiel»"),
     ch("¿Qué es el lujo para la cocinera?", ["Que nadie la moleste después de las ocho", "Un piano", "Cocinar para ricos", "Pan fresco"], "«Dass mich um acht niemand mehr etwas fragt»"),
     ch("¿Qué hace él todos los jueves?", ["Repite el corte de luz", "Toca el piano", "Invita a los vecinos", "Vende un auto"], "«wiederholt er seitdem jeden Donnerstag»"),
     tf("Herr Lindner tocaba muy bien el piano.", false, "«das niemand spielen konnte»"),
     tf("Compartió pan con la cocinera.", true, "«Sie teilten das Brot»"),
     tf("Mantuvo el turno de la noche.", false, "«schaffte die Abendschicht ab»")]),
  "heimat-b2": reading("Der Geruch von Lindenstraße 9", "Leer sobre alguien que vuelve al barrio de su infancia.", [], [], "Dreißig Jahre später",
    ["Auf die Frage nach seiner Herkunft hatte Herr Said immer drei Antworten gehabt: Kairo, Kassel oder, wenn er müde war, «von zu Hause». Nach dreißig Jahren fuhr er zum ersten Mal wieder nach Kassel, in die Straße seiner Kindheit. Es gab sie so nicht mehr. Der Bäcker war eine Bank, der Bolzplatz ein Parkhaus, und die Kastanie war verschwunden.", "Er wollte schon umkehren, da öffnete jemand im dritten Stock ein Fenster. Es roch nach gebratenen Zwiebeln und Kreuzkümmel, genau wie bei seiner Mutter. Kaum stand er vor der Tür, öffnete ihm ein fremder junger Mann. «Entschuldigung», sagte Herr Said, «Sie kochen gerade meine Kindheit.» Der Mann kam aus Aleppo und wohnte seit einem Jahr dort. Er stellte einen zweiten Teller hin. Heimat sei kein Ort, dachte Herr Said auf der Rückfahrt. Aber manchmal habe sie eine Hausnummer."],
    ["A la pregunta por su origen, el señor Said siempre había tenido tres respuestas: El Cairo, Kassel o, cuando estaba cansado, «de casa». Después de treinta años volvió por primera vez a Kassel, a la calle de su infancia. Tal cual ya no existía. La panadería era un banco; la canchita, un estacionamiento; y el castaño había desaparecido.", "Ya se quería volver cuando alguien abrió una ventana en el tercer piso. Olía a cebolla frita y comino, igual que en lo de su madre. Apenas estuvo delante de la puerta, le abrió un joven desconocido. «Disculpe», dijo el señor Said, «está cocinando mi infancia». El hombre era de Alepo y vivía ahí hacía un año. Puso un segundo plato. El hogar no es un lugar, pensó el señor Said en el viaje de vuelta. Pero a veces tiene número de puerta."],
    [ch("¿Qué había cambiado en la calle?", ["Casi todo", "Nada", "Solo el nombre", "Solo la panadería"], "«Es gab sie so nicht mehr»"),
     ch("¿Qué lo hizo quedarse?", ["Un olor", "Un amigo", "Una canción", "Una foto"], "«genau wie bei seiner Mutter»"),
     ch("¿Quién vive ahora en el tercer piso?", ["Un joven de Alepo", "Su madre", "Un panadero", "Nadie"], "«Der Mann kam aus Aleppo»"),
     tf("El castaño seguía en pie.", false, "«die Kastanie war verschwunden»"),
     tf("El joven lo invitó a comer.", true, "«Er stellte einen zweiten Teller hin»"),
     tf("Herr Said visitaba Kassel todos los años.", false, "«Nach dreißig Jahren … zum ersten Mal wieder»")]),
  "spielen-b2": reading("Oma Level hundert", "Leer sobre una abuela con una segunda vida.", [], [], "Drachenherz77",
    ["Tim tauchte jeden Abend in dieselbe Welt ein: Schwerter, Burgen, Drachen. Dort hatte er eine Freundin, die er nie gesehen hatte. Sie nannte sich Drachenherz77, kämpfte brillant und schickte ihm nach jeder Niederlage tröstende Worte. «Bedenklich», sagte seine Mutter, «der Schlaf kommt zu kurz.» Der Vorwurf war nicht ganz falsch.", "Einmal schrieb Tim, er habe morgen eine Matheprüfung. «Dann geh sofort ins Bett und iss vorher etwas Warmes!», antwortete Drachenherz77. Tim wurde nachdenklich. So schrieb keine Vierzehnjährige. Am Sonntag war er bei Oma zum Kuchen. Neben ihrem Sessel lagen dicke Kopfhörer, und auf dem Bildschirm schlief ein Drache. «Oma?» Sie wurde rot. «Ich wollte nur wissen, womit du deine Zeit verbringst», sagte sie. «Und jetzt setz dich. Allein schaffe ich das Schloss nicht.»"],
    ["Tim se sumergía todas las noches en el mismo mundo: espadas, castillos, dragones. Ahí tenía una amiga a la que nunca había visto. Se hacía llamar Drachenherz77, luchaba de manera brillante y le mandaba palabras de consuelo después de cada derrota. «Preocupante», decía su madre, «está durmiendo poco». La acusación no era del todo falsa.", "Una vez Tim escribió que al día siguiente tenía una prueba de matemática. «¡Entonces andá ya mismo a la cama y antes comé algo caliente!», contestó Drachenherz77. Tim se quedó pensando. Así no escribía ninguna chica de catorce. El domingo estuvo en lo de la abuela comiendo torta. Al lado de su sillón había unos auriculares enormes, y en la pantalla dormía un dragón. «¿Abuela?». Ella se puso colorada. «Solo quería saber en qué pasás el tiempo», dijo. «Y ahora sentate. Sola no puedo con el castillo»."],
    [ch("¿Quién es Drachenherz77?", ["La abuela de Tim", "Una compañera", "Su madre", "Una profesora"], "«Oma?» Sie wurde rot"),
     ch("¿Qué despertó la sospecha de Tim?", ["Un consejo maternal", "Una foto", "Un error de ortografía", "Una llamada"], "«iss vorher etwas Warmes!»"),
     ch("¿Por qué empezó a jugar la abuela?", ["Quería saber qué hacía Tim", "Se aburría", "Para ganar plata", "Se lo dijo el médico"], "«womit du deine Zeit verbringst»"),
     tf("La abuela jugaba muy mal.", false, "«kämpfte brillant»"),
     tf("Tim conocía en persona a su amiga virtual desde el principio.", false, "Creía no haberla visto nunca."),
     tf("Al final van a jugar juntos.", true, "«Und jetzt setz dich»")]),
  "ehrgeiz-b2": reading("Der zweite Platz", "Leer sobre dos corredores y una meta.", [], [], "Zwölf Jahre lang Zweiter",
    ["Zwölf Jahre lang wurde Max beim Stadtlauf Zweiter, immer hinter Herrn Roth. Max setzte sich immer höhere Ziele. Er ordnete dem Lauf alles unter: das Essen, den Urlaub, zuletzt sogar die Hochzeit seiner Schwester. Ohne Ehrgeiz komme man nicht weit, sagte er. Herr Roth dagegen trainierte dienstags, wenn das Wetter schön war.", "Im dreizehnten Jahr lief Max allein vorneweg. Kurz vor dem Ziel drehte er sich um. Von Herrn Roth keine Spur. Max gewann, hob den Pokal hoch und fühlte: nichts. Später fand er Herrn Roth am Getränkestand, mit Schürze. «Ich muss niemandem mehr etwas beweisen», sagte der. «Und die Limonade ist hier besser als auf der Strecke.» Er stellte zwei Gläser hin. Im nächsten Jahr verteilten sie zu zweit Limonade. Gewonnen hat irgendjemand."],
    ["Durante doce años, Max salió segundo en la carrera de la ciudad, siempre detrás del señor Roth. Max se ponía metas cada vez más altas. Subordinaba todo a la carrera: la comida, las vacaciones, al final hasta el casamiento de su hermana. Sin ambición no se llega lejos, decía. El señor Roth, en cambio, entrenaba los martes, si el tiempo estaba lindo.", "El decimotercer año Max corrió solo adelante. Poco antes de la meta se dio vuelta. Del señor Roth, ni rastro. Max ganó, levantó la copa y no sintió nada. Más tarde encontró al señor Roth en el puesto de bebidas, con delantal. «Ya no tengo que demostrarle nada a nadie», dijo este. «Y la limonada es mejor acá que en el recorrido». Puso dos vasos. Al año siguiente repartieron limonada entre los dos. Ganó alguien."],
    [ch("¿Qué sacrificó Max por la carrera?", ["Hasta el casamiento de su hermana", "Su trabajo", "Su casa", "Su perro"], "«sogar die Hochzeit seiner Schwester»"),
     ch("¿Qué sintió Max al ganar?", ["Nada", "Euforia", "Dolor", "Vergüenza"], "«fühlte: nichts»"),
     ch("¿Dónde estaba Herr Roth ese año?", ["En el puesto de bebidas", "En el hospital", "De vacaciones", "En la meta"], "«am Getränkestand, mit Schürze»"),
     tf("Herr Roth entrenaba todos los días con dureza.", false, "«dienstags, wenn das Wetter schön war»"),
     tf("Max ganó en el año trece.", true, "«Max gewann»"),
     tf("Al año siguiente, Max volvió a competir.", false, "«verteilten sie zu zweit Limonade»")]),
};

const P: Record<string, Lesson> = {
  "luxus-b2": practice("el lujo", "Repasar consumo y comodidad con situaciones nuevas.", [
    pcz("Kannst du ___ so eine Reise leisten?", "¿Te podés permitir un viaje así?", ["dir", "dich", "sich", "du"], "dir", "Dativo reflexivo."),
    pcz("Ich habe mich längst ___ den Lärm gewöhnt.", "Hace rato que me acostumbré al ruido.", ["an", "auf", "zu", "mit"], "an", "«sich gewöhnen an»."),
    pcz("Er hat den ganzen Abend ___ seinem Gehalt geprotzt.", "Se pasó la noche haciendo ostentación de su sueldo.", ["mit", "von", "über", "für"], "mit", "«protzen mit»."),
    qz("¿Qué relativiza la frase «Teuer ist nicht zwangsläufig besser»?", ["Que el precio garantice calidad", "Que lo barato sea bueno", "Que haya que ahorrar", "Que todo suba"], "Que el precio garantice calidad", "«zwangsläufig» = necesariamente."),
    { kind: "build", es: "Eso no me lo puedo permitir ni con la mejor voluntad", answer: "Das kann ich mir beim besten Willen nicht leisten", extra: ["mich", "guten", "kein"] },
    { kind: "write", es: "Decí que para vos lujo significa poder dormir hasta tarde.", references: ["Luxus bedeutet für mich, ausschlafen zu können", "Für mich bedeutet Luxus, ausschlafen zu können"] },
    { kind: "dictation", de: "Sie protzt gern mit ihrer Handtasche", es: "Le gusta hacer ostentación de su cartera" },
    { kind: "speak", de: "Teuer ist nicht zwangsläufig besser", es: "Caro no es necesariamente mejor" },
  ], "El agua de lujo", "Una clienta y un mozo elegante", [
    ["m", "Herr Said", "Unser Wasser kommt aus einem Gletscher, vierzig Euro die Flasche.", "Nuestra agua viene de un glaciar, cuarenta euros la botella."],
    ["f", "Lea", "Und wonach schmeckt es?", "¿Y qué gusto tiene?"],
    ["m", "Herr Said", "Nach nichts. Aber sehr konsequent.", "A nada. Pero de manera muy consecuente."],
    ["f", "Lea", "Dann nehme ich Leitungswasser und die Hälfte der Konsequenz.", "Entonces tomo agua de la canilla y la mitad de la consecuencia."],
  ], [
    ch("¿Qué tiene de especial el agua?", ["Viene de un glaciar", "Es dulce", "Es gratis", "Es roja"], "«aus einem Gletscher»"),
    ch("¿Qué elige Lea?", ["Agua de la canilla", "La botella cara", "Vino", "Nada"], "«Leitungswasser»"),
    tf("El agua cara tiene un sabor intenso.", false, "«Nach nichts»"),
  ]),
  "heimat-b2": practice("pertenencia", "Repasar raíces y contrastes con situaciones nuevas.", [
    pcz("Das ist kein Fehler, ___ Absicht.", "No es un error, sino a propósito.", ["sondern", "aber", "oder", "denn"], "sondern", "Corrige lo negado."),
    pcz("___ war sie eingeschlafen, klingelte das Telefon.", "Apenas se había dormido, sonó el teléfono.", ["Kaum", "Wenn", "Als", "Obwohl"], "Kaum", "«kaum» + inversión."),
    pcz("Die Suche ___ einer Wohnung dauerte Monate.", "La búsqueda de un departamento llevó meses.", ["nach", "von", "über", "für"], "nach", "«die Suche nach»."),
    qz("¿Qué idea expresa «Heimat ist ein Gefühl»?", ["Que la pertenencia no depende solo de la geografía", "Que hay que volver al país", "Que viajar es malo", "Que la casa es fea"], "Que la pertenencia no depende solo de la geografía", "No es un punto en el mapa."),
    { kind: "build", es: "Uno conoce su país recién desde lejos", answer: "Man lernt sein Land erst aus der Ferne kennen", extra: ["weiß", "die", "nur"] },
    { kind: "write", es: "Decí que te sentís en casa en dos lugares.", references: ["Ich fühle mich an zwei Orten zu Hause", "An zwei Orten fühle ich mich zu Hause"] },
    { kind: "dictation", de: "Das Dorf meiner Kindheit gibt es so nicht mehr", es: "El pueblo de mi infancia ya no existe tal cual" },
    { kind: "speak", de: "Auf die Frage nach meiner Herkunft habe ich drei Antworten", es: "A la pregunta por mi origen tengo tres respuestas" },
  ], "Un bávaro en Hamburgo", "Dos colegas en la cantina", [
    ["f", "Anna", "Du wohnst doch schon zwanzig Jahre in Hamburg!", "¡Si ya vivís hace veinte años en Hamburgo!"],
    ["m", "Max", "Ja. Aber ich bin nur vorübergehend hier.", "Sí. Pero estoy solo de paso."],
    ["f", "Anna", "Und wann gehst du zurück nach Bayern?", "¿Y cuándo volvés a Baviera?"],
    ["m", "Max", "Kaum bin ich dort, will ich zurück nach Hamburg.", "Apenas llego ahí, quiero volver a Hamburgo."],
    ["f", "Anna", "Deine Heimat ist also die Autobahn.", "O sea que tu hogar es la autopista."],
  ], [
    ch("¿Cuánto hace que Max vive en Hamburgo?", ["Veinte años", "Dos años", "Doce años", "Un mes"], "«schon zwanzig Jahre»"),
    ch("¿Qué conclusión saca Anna?", ["Que él pertenece al camino", "Que debe mudarse", "Que odia Baviera", "Que maneja mal"], "«Deine Heimat ist also die Autobahn»"),
    tf("Max se siente del todo a gusto en Baviera.", false, "«will ich zurück nach Hamburg»"),
  ]),
  "spielen-b2": practice("los videojuegos", "Repasar argumentos sobre juegos con situaciones nuevas.", [
    pcz("Der Roman lässt uns in das Berlin der Zwanziger ___.", "La novela nos sumerge en la Berlín de los años veinte.", ["eintauchen", "eingetaucht", "auftauchen", "tauchte"], "eintauchen", "«lassen» + infinitivo."),
    pcz("Lass ___ nicht ablenken!", "¡No te dejes distraer!", ["dich", "dir", "sich", "du"], "dich", "Acusativo."),
    pcz("Bei so viel Arbeit ___ die Familie zu kurz.", "Con tanto trabajo, la familia queda relegada.", ["kommt", "kommen", "wird", "geht"], "kommt", "«zu kurz kommen»."),
    qz("«Der Vorwurf, Spiele machten dumm, …» ¿Qué indica «machten»?", ["Que es la opinión de otros", "Que pasó ayer", "Que es un hecho probado", "Que es una orden"], "Que es la opinión de otros", "Konjunktiv del discurso indirecto."),
    { kind: "build", es: "Algunos juegos narran mejor que más de una película", answer: "Manche Spiele erzählen besser als mancher Film", extra: ["wie", "Spiel", "manchem"] },
    { kind: "write", es: "Decí que jugás solo este nivel hasta el final.", references: ["Ich spiele nur noch dieses eine Level zu Ende", "Ich spiele nur noch dieses Level zu Ende"] },
    { kind: "dictation", de: "Er lässt sich viel zu leicht ablenken", es: "Se deja distraer con demasiada facilidad" },
    { kind: "speak", de: "Bedenklich wird es, wenn Freunde und Schlaf zu kurz kommen", es: "Se vuelve preocupante cuando se descuidan los amigos y el sueño" },
  ], "Deportista profesional", "Una agente bancaria y un cliente", [
    ["f", "Frau Beck", "Und was sind Sie von Beruf?", "¿Y a qué se dedica usted?"],
    ["m", "Jan", "Ich spiele Computerspiele. Professionell.", "Juego videojuegos. Profesionalmente."],
    ["f", "Frau Beck", "Davon kann man doch nicht leben!", "¡Pero de eso no se puede vivir!"],
    ["m", "Jan", "Letztes Jahr waren es zweihunderttausend Euro.", "El año pasado fueron doscientos mil euros."],
    ["f", "Frau Beck", "Welche Tasten muss man da drücken?", "¿Qué teclas hay que apretar?"],
  ], [
    ch("¿De qué vive Jan?", ["De jugar videojuegos", "De arreglar computadoras", "De un kiosco", "De su herencia"], "«Ich spiele Computerspiele. Professionell»"),
    ch("¿Qué hace cambiar de tono a la empleada?", ["Los ingresos", "La edad", "El título", "La ropa"], "«zweihunderttausend Euro»"),
    tf("Al principio ella lo toma en serio.", false, "«Davon kann man doch nicht leben!»"),
  ]),
  "ehrgeiz-b2": practice("la ambición", "Repasar metas y límites con situaciones nuevas.", [
    pcz("Sie ordnet ihre Wünsche immer ___ Familie unter.", "Siempre subordina sus deseos a la familia.", ["der", "die", "den", "das"], "der", "Dativo femenino."),
    pcz("Damit ist ___ geholfen.", "Con eso no se ayuda a nadie.", ["niemandem", "niemanden", "niemand", "nichts"], "niemandem", "«helfen» + dativo."),
    pcz("Ich habe ___ ein kleines Ziel gesetzt.", "Me puse una meta chica.", ["mir", "mich", "sich", "ich"], "mir", "Dativo reflexivo."),
    qz("¿Qué crítica contiene «Er ist verbissen»?", ["Que exagera su ambición", "Que es perezoso", "Que miente", "Que es tímido"], "Que exagera su ambición", "Va con los dientes apretados."),
    { kind: "build", es: "El precio del éxito al final le resultó demasiado alto", answer: "Der Preis für den Erfolg war ihr am Ende zu hoch", extra: ["sie", "dem", "höher"] },
    { kind: "write", es: "Decí que sin una cuota de ambición no se llega lejos.", references: ["Ohne eine Portion Ehrgeiz kommt man nicht weit", "Ohne Ehrgeiz kommt man nicht weit"] },
    { kind: "dictation", de: "Ich muss niemandem mehr etwas beweisen", es: "Ya no tengo que demostrarle nada a nadie" },
    { kind: "speak", de: "Sie setzt sich immer höhere Ziele", es: "Se pone metas cada vez más altas" },
  ], "El nene prodigio", "Una madre y el director de un jardín de infantes", [
    ["f", "Frau Lenz", "Mein Sohn lernt schon Chinesisch, Geige und Schach.", "Mi hijo ya aprende chino, violín y ajedrez."],
    ["m", "Herr Roth", "Beeindruckend. Und was macht er am liebsten?", "Impresionante. ¿Y qué es lo que más le gusta hacer?"],
    ["f", "Frau Lenz", "Das steht nicht in seinem Plan.", "Eso no está en su plan."],
    ["m", "Herr Roth", "Er sitzt gerade im Sand und isst ihn.", "En este momento está sentado en la arena, comiéndosela."],
    ["f", "Frau Lenz", "Bitte schreiben Sie: Interesse an Geologie.", "Por favor, anote: interés por la geología."],
  ], [
    ch("¿Qué revela la madre sobre sí misma?", ["Una ambición desmedida", "Falta de dinero", "Poco interés", "Mal humor"], "«Das steht nicht in seinem Plan»"),
    ch("¿Qué hace el nene en realidad?", ["Come arena", "Toca el violín", "Juega al ajedrez", "Estudia rocas"], "«im Sand und isst ihn»"),
    tf("La madre reconoce que exagera.", false, "«Interesse an Geologie»"),
  ]),
};

const L: Record<string, Lesson> = {
  "luxus-b2": listening("una charla sobre vivir con poco", "Seguir una entrevista larga sobre renunciar a cosas.", "En la radio", "Un periodista y una mujer que vive con cien objetos", [
    ["m", "Herr Neumann", "Frau Aydin, Sie besitzen nur hundert Dinge. Zählen Socken einzeln?", "Señora Aydin, usted posee solo cien cosas. ¿Las medias cuentan por unidad?"],
    ["f", "Frau Aydin", "Als Paar, sonst wäre ich schon barfuß.", "Por par; si no, ya andaría descalza."],
    ["m", "Herr Neumann", "Früher waren Sie Einkäuferin für Luxusmode.", "Antes era compradora de moda de lujo."],
    ["f", "Frau Aydin", "Genau. Ich hatte sechzig Handtaschen und keine Zeit für einen Spaziergang.", "Exacto. Tenía sesenta carteras y nada de tiempo para una caminata."],
    ["m", "Herr Neumann", "Was war der Auslöser für die Veränderung?", "¿Qué desencadenó el cambio?"],
    ["f", "Frau Aydin", "Ein Umzug. Ich fand Kisten, die ich seit dem vorletzten nie geöffnet hatte.", "Una mudanza. Encontré cajas que no había abierto desde la anteúltima."],
    ["m", "Herr Neumann", "Und worauf könnten Sie nicht verzichten?", "¿Y a qué no podría renunciar?"],
    ["f", "Frau Aydin", "Auf meine Badewanne. Die zählt übrigens nicht, sie gehört dem Vermieter.", "A mi bañera. Que, por cierto, no cuenta: es del dueño."],
    ["m", "Herr Neumann", "Ist Verzicht nicht auch ein Luxus?", "¿Renunciar no es también un lujo?"],
    ["f", "Frau Aydin", "Natürlich. Wer nichts hat, nennt es nicht Minimalismus.", "Por supuesto. Quien no tiene nada no lo llama minimalismo."],
    ["m", "Herr Neumann", "Darf ich Ihnen zum Schluss unsere Tasse schenken?", "¿Le puedo regalar al final nuestra taza?"],
    ["f", "Frau Aydin", "Nur wenn Sie dafür eine Socke nehmen.", "Solo si a cambio se lleva una media."],
  ], [
    ch("¿A qué se dedicaba antes?", ["A la moda de lujo", "A las mudanzas", "A la radio", "A los seguros"], "«Einkäuferin für Luxusmode»"),
    ch("¿Qué desencadenó el cambio?", ["Unas cajas sin abrir", "Una enfermedad", "Un despido", "Un robo"], "«Kisten, die ich … nie geöffnet hatte»"),
    ch("¿A qué no quiere renunciar?", ["A la bañera", "A las carteras", "Al auto", "Al café"], "«Auf meine Badewanne»"),
    ch("¿Qué reconoce sobre su estilo de vida?", ["Que también es un privilegio", "Que es barato", "Que es aburrido", "Que es una moda pasajera"], "«Wer nichts hat, nennt es nicht Minimalismus»"),
    tf("Antes tenía mucho tiempo libre.", false, "«keine Zeit für einen Spaziergang»"),
    tf("Acepta la taza sin condiciones.", false, "«Nur wenn Sie dafür eine Socke nehmen»"),
  ]),
  "heimat-b2": listening("una charla entre emigrantes", "Seguir una conversación larga sobre pertenecer.", "En un tren", "Dos desconocidos que viven lejos de su origen", [
    ["f", "Lea", "Fahren Sie auch über Weihnachten nach Hause?", "¿Usted también va a casa por Navidad?"],
    ["m", "Pablo", "Das ist kompliziert. Ich fahre von zu Hause nach Hause.", "Es complicado. Voy de casa a casa."],
    ["f", "Lea", "Wie meinen Sie das?", "¿Cómo es eso?"],
    ["m", "Pablo", "Ich wohne in Leipzig, meine Eltern leben in Rosario.", "Vivo en Leipzig; mis padres viven en Rosario."],
    ["f", "Lea", "Und wo fühlen Sie sich mehr zu Hause?", "¿Y dónde se siente más en casa?"],
    ["m", "Pablo", "Immer dort, wo ich gerade nicht bin.", "Siempre en el lugar donde no estoy."],
    ["f", "Lea", "Das kenne ich. Kaum bin ich in Wien, fehlt mir das Meer.", "Me suena. Apenas llego a Viena, extraño el mar."],
    ["m", "Pablo", "Träumen Sie eigentlich auf Deutsch?", "¿Y usted sueña en alemán?"],
    ["f", "Lea", "Ja, aber rechnen und schimpfen kann ich nur auf Dänisch.", "Sí, pero calcular e insultar solo puedo en danés."],
    ["m", "Pablo", "Bei mir ist es umgekehrt. Auf Deutsch schimpft es sich herrlich.", "A mí me pasa al revés. En alemán se insulta de maravilla."],
    ["f", "Lea", "Vielleicht ist Heimat, wo man beim Schimpfen verstanden wird.", "Quizás el hogar sea donde te entienden cuando insultás."],
    ["m", "Pablo", "Verdammt, das ist gut. Darf ich das aufschreiben?", "Maldición, qué bueno. ¿Lo puedo anotar?"],
  ], [
    ch("¿Dónde viven los padres de Pablo?", ["En Rosario", "En Leipzig", "En Viena", "En Dinamarca"], "«meine Eltern leben in Rosario»"),
    ch("¿Dónde se siente más en casa Pablo?", ["Donde no está", "En Leipzig", "En Rosario", "En el tren"], "«Immer dort, wo ich gerade nicht bin»"),
    ch("¿Qué hace Lea solo en danés?", ["Calcular e insultar", "Soñar", "Cantar", "Trabajar"], "«rechnen und schimpfen kann ich nur auf Dänisch»"),
    ch("¿Cómo define Lea el hogar al final?", ["Donde te entienden cuando te enojás", "Donde naciste", "Donde trabajás", "Donde hay mar"], "«wo man beim Schimpfen verstanden wird»"),
    tf("Lea extraña el mar cuando está en Viena.", true, "«fehlt mir das Meer»"),
    tf("Los dos ya se conocían.", false, "Se tratan de usted y se presentan."),
  ]),
  "spielen-b2": listening("un debate sobre videojuegos", "Seguir una discusión larga entre dos posturas.", "En la televisión", "Una psicóloga y un diseñador de juegos", [
    ["m", "Herr Said", "Frau Lenz, warnen Sie Eltern vor Computerspielen?", "Señora Lenz, ¿usted previene a los padres contra los videojuegos?"],
    ["f", "Frau Lenz", "Nein, ich warne vor einfachen Antworten. Der Vorwurf, Spiele machten aggressiv, ist umstritten.", "No, prevengo contra las respuestas simples. La acusación de que los juegos vuelven agresivo es discutida."],
    ["m", "Herr Said", "Das höre ich als Entwickler gern.", "Eso, como desarrollador, me gusta oírlo."],
    ["f", "Frau Lenz", "Freuen Sie sich nicht zu früh. Ihre Belohnungen kommen verdächtig regelmäßig.", "No se alegre antes de tiempo. Sus recompensas llegan con una regularidad sospechosa."],
    ["m", "Herr Said", "Wir wollen, dass die Leute Spaß haben.", "Queremos que la gente se divierta."],
    ["f", "Frau Lenz", "Und dass sie um Mitternacht noch einmal bezahlen.", "Y que a medianoche paguen otra vez."],
    ["m", "Herr Said", "Gut, darüber lässt sich reden. Was schlagen Sie vor?", "Bueno, eso se puede hablar. ¿Qué propone?"],
    ["f", "Frau Lenz", "Eine deutliche Pause nach jeder Stunde und keine Käufe für Kinder.", "Una pausa clara después de cada hora y nada de compras para chicos."],
    ["m", "Herr Said", "Die Pause bauen wir ein. Über die Käufe entscheidet mein Chef.", "La pausa la incorporamos. Sobre las compras decide mi jefe."],
    ["f", "Frau Lenz", "Und wie halten Sie es bei Ihren eigenen Kindern?", "¿Y cómo hace con sus propios hijos?"],
    ["m", "Herr Said", "Die dürfen nur am Wochenende spielen.", "Ellos solo pueden jugar el fin de semana."],
    ["f", "Frau Lenz", "Danke. Mehr wollte ich gar nicht hören.", "Gracias. No quería oír más que eso."],
  ], [
    ch("¿Contra qué previene Frau Lenz?", ["Contra las respuestas simples", "Contra todos los juegos", "Contra los padres", "Contra la televisión"], "«ich warne vor einfachen Antworten»"),
    ch("¿Qué critica de los juegos?", ["Recompensas y compras calculadas", "Los gráficos", "La violencia", "El precio de la consola"], "«verdächtig regelmäßig», «noch einmal bezahlen»"),
    ch("¿Qué acepta el diseñador?", ["Incorporar una pausa", "Eliminar las compras", "Cerrar la empresa", "Bajar precios"], "«Die Pause bauen wir ein»"),
    ch("¿Por qué es reveladora su última respuesta?", ["Limita a sus propios hijos", "No tiene hijos", "Sus hijos ganan dinero", "Odia jugar"], "«Die dürfen nur am Wochenende spielen»"),
    tf("Él puede decidir solo sobre las compras.", false, "«entscheidet mein Chef»"),
    tf("Ella propone una pausa cada hora.", true, "«nach jeder Stunde»"),
  ]),
  "ehrgeiz-b2": listening("una exdirectiva cuenta su cambio", "Seguir una entrevista larga sobre dejar la carrera.", "En un podcast", "Un periodista y una criadora de alpacas", [
    ["m", "Herr Roth", "Frau Beck, mit neununddreißig saßen Sie im Vorstand. Heute züchten Sie Alpakas.", "Señora Beck, a los treinta y nueve estaba en el directorio. Hoy cría alpacas."],
    ["f", "Frau Beck", "Der Unterschied ist kleiner, als man denkt. Beide spucken, wenn sie sich ärgern.", "La diferencia es más chica de lo que se cree. Los dos escupen cuando se enojan."],
    ["m", "Herr Roth", "Waren Sie sehr ehrgeizig?", "¿Era muy ambiciosa?"],
    ["f", "Frau Beck", "Krankhaft. Ich habe der Karriere alles untergeordnet, sogar Beerdigungen.", "Enfermizamente. Subordiné todo a la carrera, hasta los entierros."],
    ["m", "Herr Roth", "Gab es einen Wendepunkt?", "¿Hubo un punto de inflexión?"],
    ["f", "Frau Beck", "Meine Tochter malte unsere Familie. Ich war ein Telefon mit Beinen.", "Mi hija dibujó a nuestra familia. Yo era un teléfono con piernas."],
    ["m", "Herr Roth", "Das sitzt. Haben Sie sofort gekündigt?", "Eso pega. ¿Renunció enseguida?"],
    ["f", "Frau Beck", "Nein, erst nach zwei weiteren Jahren. Ehrgeiz lässt nicht so leicht los.", "No, recién dos años más tarde. La ambición no suelta tan fácil."],
    ["m", "Herr Roth", "Und ist er jetzt verschwunden?", "¿Y ahora desapareció?"],
    ["f", "Frau Beck", "Ich muss niemandem mehr etwas beweisen.", "Ya no tengo que demostrarle nada a nadie."],
    ["m", "Herr Roth", "Trotzdem hängen hier elf Pokale für die schönste Wolle.", "Sin embargo, acá hay once copas por la lana más linda."],
    ["f", "Frau Beck", "Zwölf. Der neue steht noch im Auto.", "Doce. La nueva todavía está en el auto."],
  ], [
    ch("¿Qué compara Frau Beck con las alpacas?", ["A los miembros del directorio", "A los periodistas", "A sus hijos", "A los clientes"], "«Beide spucken, wenn sie sich ärgern»"),
    ch("¿Qué la hizo reflexionar?", ["Un dibujo de su hija", "Un despido", "Un accidente", "Un libro"], "«ein Telefon mit Beinen»"),
    ch("¿Cuándo renunció?", ["Dos años después", "Al día siguiente", "Antes del dibujo", "Nunca"], "«erst nach zwei weiteren Jahren»"),
    ch("¿Qué delatan las copas?", ["Que sigue siendo ambiciosa", "Que es rica", "Que fue deportista", "Que las compra"], "«Zwölf. Der neue steht noch im Auto»"),
    tf("Fue por trabajo que faltó a entierros.", true, "«alles untergeordnet, sogar Beerdigungen»"),
    tf("Tiene once copas en total.", false, "«Zwölf»"),
  ]),
};

const T: Record<string, Lesson> = {
  "luxus-b2": thema("palabras del lujo", "🛥️", "Sumar palabras sobre tener de más y de menos.", ["Estas palabras aparecen al discutir el consumo."], ["Aparentar."], [
    w("das Statussymbol", "el símbolo de estatus", "🕶️", "Das Statussymbol passt nicht in die Garage.", "El símbolo de estatus no entra en el garaje."),
    w("die Genügsamkeit", "la frugalidad", "🌾", "Die Genügsamkeit fällt leichter bei vollem Konto.", "La frugalidad es más fácil con la cuenta llena."),
    w("die Verschwendungssucht", "la manía de derrochar", "🦚", "Die Verschwendungssucht des Königs leerte die Kassen.", "La manía de derrochar del rey vació las arcas."),
  ], [
    cz("Das ___ passt nicht in die Garage.", "El símbolo de estatus no entra en el garaje.", ["Statussymbol", "Schlafzimmer", "Missverständnis", "Sonderangebot"], "Statussymbol", "Se muestra para impresionar."),
    cz("Die ___ des Königs leerte die Kassen.", "La manía de derrochar del rey vació las arcas.", ["Verschwendungssucht", "Eifersucht", "Sehnsucht", "Aussicht"], "Verschwendungssucht", "«verschwenden» = derrochar."),
    { kind: "build", es: "La frugalidad es más fácil con la cuenta llena", answer: "Die Genügsamkeit fällt leichter bei vollem Konto", extra: ["leicht", "volles", "fallen"] },
    { kind: "write", es: "Decí que el símbolo de estatus no entra en el garaje.", references: ["Das Statussymbol passt nicht in die Garage", "In die Garage passt das Statussymbol nicht"] },
    { kind: "dictation", de: "Die Verschwendungssucht des Königs leerte die Kassen", es: "La manía de derrochar del rey vació las arcas" },
  ], "El auto en la vereda", "Dos vecinos miran un auto", [
    ["f", "Frau Lenz", "Schon wieder steht der Sportwagen vor dem Eingang.", "Otra vez el auto deportivo delante de la entrada."],
    ["m", "Herr Neumann", "Ein reines Statussymbol, wenn Sie mich fragen.", "Un puro símbolo de estatus, si me pregunta."],
    ["f", "Frau Lenz", "Er gehört meinem Sohn.", "Es de mi hijo."],
    ["m", "Herr Neumann", "Ach! Eine sehr geschmackvolle Farbe.", "¡Ah! Un color de muy buen gusto."],
  ], [
    ch("¿Qué opina primero Herr Neumann?", ["Que es puro símbolo de estatus", "Que el color es lindo", "Que es barato", "Que es útil"], "«Ein reines Statussymbol»"),
    ch("¿Por qué cambia de opinión?", ["Es del hijo de ella", "Se acerca al auto", "Le gusta el motor", "Se lo quieren vender"], "«Er gehört meinem Sohn»"),
    tf("Es la primera vez que el auto está ahí.", false, "«Schon wieder»"),
  ]),
  "heimat-b2": thema("palabras de pertenencia", "🌳", "Sumar palabras sobre raíces.", ["Estas palabras aparecen cuando se habla del origen."], ["Origen."], [
    w("das Fernweh", "las ganas de irse lejos", "🧳", "Das Fernweh packt mich immer montags.", "Las ganas de irse lejos me agarran siempre los lunes."),
    w("der Lokalpatriotismus", "el patriotismo local", "🚩", "Der Lokalpatriotismus endet spätestens beim Nachbardorf.", "El patriotismo local termina, a más tardar, en el pueblo vecino."),
    w("die Wurzeln", "las raíces", "🌱", "Die Wurzeln unserer Familie reichen bis nach Sizilien.", "Las raíces de nuestra familia llegan hasta Sicilia."),
  ], [
    cz("Die ___ unserer Familie reichen bis nach Sizilien.", "Las raíces de nuestra familia llegan hasta Sicilia.", ["Wurzeln", "Würfel", "Wolken", "Würste"], "Wurzeln", "Como las de un árbol."),
    cz("Das ___ packt mich immer montags.", "Las ganas de irse lejos me agarran siempre los lunes.", ["Fernweh", "Heimweh", "Fernsehen", "Fernglas"], "Fernweh", "Lo contrario de «Heimweh»."),
    { kind: "build", es: "El patriotismo local termina, a más tardar, en el pueblo vecino", answer: "Der Lokalpatriotismus endet spätestens beim Nachbardorf", extra: ["frühestens", "zum", "beginnt"] },
    { kind: "write", es: "Decí que las raíces de su familia llegan hasta Sicilia.", references: ["Die Wurzeln unserer Familie reichen bis nach Sizilien", "Unsere Wurzeln reichen bis nach Sizilien"] },
    { kind: "dictation", de: "Das Fernweh packt mich immer montags", es: "Las ganas de irse lejos me agarran siempre los lunes" },
  ], "Diez kilómetros", "Una pareja planea su casamiento", [
    ["m", "Tom", "Mein Opa kommt nicht zur Hochzeit. Du bist ja Ausländerin.", "Mi abuelo no viene al casamiento. Es que sos extranjera."],
    ["f", "Eva", "Ausländerin? Ich komme aus dem Nachbardorf!", "¿Extranjera? ¡Si soy del pueblo vecino!"],
    ["m", "Tom", "Eben. Für ihn ist das Lokalpatriotismus.", "Justamente. Para él eso es patriotismo local."],
    ["f", "Eva", "Sag ihm, es gibt unseren Kartoffelsalat.", "Decile que hay nuestra ensalada de papas."],
    ["m", "Tom", "Er zieht sich schon um.", "Ya se está cambiando."],
  ], [
    ch("¿Por qué no quiere ir el abuelo?", ["Eva es del pueblo vecino", "Está enfermo", "No tiene traje", "Odia los casamientos"], "«Ich komme aus dem Nachbardorf!»"),
    ch("¿Qué lo convence?", ["La ensalada de papas", "Una carta", "Dinero", "El cura"], "«unseren Kartoffelsalat»"),
    tf("Eva viene de otro país.", false, "«aus dem Nachbardorf»"),
  ]),
  "spielen-b2": thema("palabras de juegos", "👾", "Sumar palabras sobre jugar.", ["Estas palabras aparecen al hablar de videojuegos."], ["Juegos."], [
    w("der Spieltrieb", "el instinto de juego", "🐈", "Der Spieltrieb verschwindet im Alter keineswegs.", "El instinto de juego no desaparece para nada con la edad."),
    w("der Endgegner", "el jefe final", "🐉", "Der Endgegner heißt in meinem Leben Steuererklärung.", "El jefe final, en mi vida, se llama declaración de impuestos."),
    w("das Suchtpotenzial", "el potencial adictivo", "🍟", "Das Suchtpotenzial von Chips wird unterschätzt.", "El potencial adictivo de las papas fritas está subestimado."),
  ], [
    cz("Der ___ heißt in meinem Leben Steuererklärung.", "El jefe final, en mi vida, se llama declaración de impuestos.", ["Endgegner", "Regenmantel", "Endbahnhof", "Gegenstand"], "Endgegner", "El último rival del juego."),
    cz("Das ___ von Chips wird unterschätzt.", "El potencial adictivo de las papas fritas está subestimado.", ["Suchtpotenzial", "Suchergebnis", "Material", "Sparpotenzial"], "Suchtpotenzial", "«Sucht» = adicción."),
    { kind: "build", es: "El instinto de juego no desaparece para nada con la edad", answer: "Der Spieltrieb verschwindet im Alter keineswegs", extra: ["alt", "verschwunden", "Das"] },
    { kind: "write", es: "Decí que el potencial adictivo de las papas fritas está subestimado.", references: ["Das Suchtpotenzial von Chips wird unterschätzt", "Man unterschätzt das Suchtpotenzial von Chips"] },
    { kind: "dictation", de: "Der Endgegner heißt in meinem Leben Steuererklärung", es: "El jefe final, en mi vida, se llama declaración de impuestos" },
  ], "Sala de espera", "Un padre y su hija en el pediatra", [
    ["f", "Mia", "Papa, der Junge möchte auch mal mit den Bausteinen spielen.", "Papá, el nene también quiere jugar con los bloques."],
    ["m", "Papa", "Gleich. Der Turm ist noch nicht fertig.", "Ya va. La torre todavía no está terminada."],
    ["f", "Mia", "Er wartet seit zwanzig Minuten.", "Espera hace veinte minutos."],
    ["m", "Papa", "Der Spieltrieb verschwindet im Alter keineswegs, mein Schatz.", "El instinto de juego no desaparece para nada con la edad, mi amor."],
  ], [
    ch("¿Quién acapara los bloques?", ["El papá", "Mia", "El nene", "El médico"], "«Der Turm ist noch nicht fertig»"),
    ch("¿Cuánto hace que espera el nene?", ["Veinte minutos", "Dos horas", "Dos minutos", "Doce minutos"], "«seit zwanzig Minuten»"),
    tf("El papá le cede los bloques enseguida.", false, "«Gleich»"),
  ]),
  "ehrgeiz-b2": thema("palabras de la ambición", "🧗", "Sumar palabras sobre competir.", ["Estas palabras aparecen al hablar de carrera y presión."], ["Competir."], [
    w("der Streber", "el traga", "🤓", "Der Streber von damals unterschreibt heute mein Gehalt.", "El traga de aquel entonces hoy firma mi sueldo."),
    w("die Verbissenheit", "la obstinación", "😬", "Die Verbissenheit beim Kinderturnier war den Eltern peinlich.", "La obstinación en el torneo infantil les dio vergüenza a los padres."),
    w("der Karrieresprung", "el salto en la carrera", "🦘", "Der Karrieresprung endete in einer unbequemen Landung.", "El salto en la carrera terminó en un aterrizaje incómodo."),
  ], [
    cz("Der ___ von damals unterschreibt heute mein Gehalt.", "El traga de aquel entonces hoy firma mi sueldo.", ["Streber", "Schreiber", "Streifen", "Verstärker"], "Streber", "Estudia demasiado."),
    cz("Der ___ endete in einer unbequemen Landung.", "El salto en la carrera terminó en un aterrizaje incómodo.", ["Karrieresprung", "Ursprung", "Kopfsprung", "Vorsprung"], "Karrieresprung", "«Karriere» + «Sprung»."),
    { kind: "build", es: "La obstinación en el torneo infantil les dio vergüenza a los padres", answer: "Die Verbissenheit beim Kinderturnier war den Eltern peinlich", extra: ["das", "zum", "waren"] },
    { kind: "write", es: "Decí que el traga de aquel entonces hoy firma tu sueldo.", references: ["Der Streber von damals unterschreibt heute mein Gehalt", "Heute unterschreibt der Streber von damals mein Gehalt"] },
    { kind: "dictation", de: "Der Karrieresprung endete in einer unbequemen Landung", es: "El salto en la carrera terminó en un aterrizaje incómodo" },
  ], "Final infantil", "Una árbitra y un padre", [
    ["m", "Herr Said", "Das war niemals ein Foul! Haben Sie keine Augen?", "¡Eso no fue falta jamás! ¿No tiene ojos?"],
    ["f", "Frau Aydin", "Beruhigen Sie sich. Die Kinder sind fünf.", "Cálmese. Los chicos tienen cinco años."],
    ["m", "Herr Said", "Es geht hier um alles!", "¡Acá se juega todo!"],
    ["f", "Frau Aydin", "Ihr Sohn pflückt gerade Blumen.", "Su hijo en este momento está juntando flores."],
    ["m", "Herr Said", "Das ist Taktik!", "¡Eso es táctica!"],
  ], [
    ch("¿Quién se toma el partido demasiado en serio?", ["El padre", "La árbitra", "El hijo", "Los chicos"], "«Es geht hier um alles!»"),
    ch("¿Qué hace el hijo?", ["Junta flores", "Mete un gol", "Llora", "Discute"], "«pflückt gerade Blumen»"),
    tf("Los jugadores son adultos.", false, "«Die Kinder sind fünf»"),
  ]),
};

const F = {
  "luxus-b2": { prompt: "¿Qué es el lujo hoy? Escribí un ensayo breve: tu definición, un ejemplo de algo caro que no vale la pena, uno barato que sí, y una reflexión sobre la desigualdad.", focus: ["Luxus bedeutet für mich, … zu …", "sich etwas leisten können", "nicht zwangsläufig / sich gewöhnen an"], minSentences: 7 },
  "heimat-b2": { prompt: "¿Qué significa «Heimat» para vos? Escribí sobre un lugar, un olor o una comida que te haga sentir en casa y si se puede tener más de un hogar.", focus: ["kein …, sondern …", "Kaum …, …", "die Frage nach … / das … meiner Kindheit"], minSentences: 7 },
  "spielen-b2": { prompt: "Escribí un comentario para un diario: ¿son los videojuegos una pérdida de tiempo? Presentá una acusación común, respondela, da un ejemplo y proponé un límite razonable.", focus: ["Der Vorwurf, … , ist …", "zu kurz kommen", "sich ablenken lassen / eintauchen in"], minSentences: 7 },
  "ehrgeiz-b2": { prompt: "¿Cuánta ambición es sana? Contá un caso (tuyo o ajeno), analizá qué se ganó y qué se perdió, y explicá cuándo es suficiente.", focus: ["sich Ziele setzen", "etwas (Dativ) unterordnen", "Wer …, … / niemandem etwas beweisen"], minSentences: 7 },
};

export const PACK_LEBEN_76: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
