// B1: una separación, comer sin carne, la herencia, las ofertas.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("trennung-b1", "Se terminó", "💔", "B1", "Hablar de una separación y apoyar a alguien.", [
    lesson("b1-tr-schluss", "Después de seis años", "Contar una ruptura, consolar y seguir adelante.", "🧻", [
      v("Meine Freundin hat mit mir Schluss gemacht.", "Mi novia me dejó.", "💔", "Meine Freundin hat mit mir Schluss gemacht. Per Nachricht, mit einem Smiley.", "Mi novia me dejó. Por mensaje, con una carita."),
      v("Wir haben uns einfach auseinandergelebt.", "Simplemente nos fuimos distanciando.", "🛤️", "Wir haben uns einfach auseinandergelebt. Niemand ist schuld.", "Simplemente nos fuimos distanciando. Nadie tiene la culpa."),
      v("Wer behält eigentlich die Wohnung?", "¿Y quién se queda con el departamento?", "🏠", "Wer behält eigentlich die Wohnung? Und wer behält die Pflanzen?", "¿Y quién se queda con el departamento? ¿Y quién se queda con las plantas?"),
      v("Ich komme noch nicht darüber hinweg.", "Todavía no lo supero.", "😢", "Ich komme noch nicht darüber hinweg. Jedes Lied erinnert mich an ihn.", "Todavía no lo supero. Cada canción me hace acordar a él."),
      v("Mit der Zeit tut es weniger weh.", "Con el tiempo duele menos.", "⏳", "Mit der Zeit tut es weniger weh. Das sagen alle, und es stimmt.", "Con el tiempo duele menos. Lo dicen todos, y es cierto."),
      v("Wir sind im Guten auseinandergegangen.", "Terminamos en buenos términos.", "🤝", "Wir sind im Guten auseinandergegangen. Den Hund teilen wir uns.", "Terminamos en buenos términos. Al perro lo compartimos."),
    ], [
      cz("Meine Freundin hat ___ mir Schluss gemacht.", "Mi novia me dejó.", ["mit", "von", "bei", "zu"], "mit", "«Schluss machen mit»."),
      cz("Wir ___ im Guten auseinandergegangen.", "Terminamos en buenos términos.", ["sind", "haben", "werden", "hatten"], "sind", "«gehen» va con «sein»."),
      cz("Wer ___ eigentlich die Wohnung?", "¿Y quién se queda con el departamento?", ["behält", "behalten", "behalte", "enthält"], "behält", "«behalten»: er behält."),
      cz("Ich komme noch nicht ___ hinweg.", "Todavía no lo supero.", ["darüber", "darauf", "damit", "dagegen"], "darüber", "«über etwas hinwegkommen»."),
      { kind: "build", es: "Simplemente nos fuimos distanciando", answer: "Wir haben uns einfach auseinandergelebt", extra: ["sind", "sich", "schwer"] },
      { kind: "write", es: "Decí que con el tiempo duele menos.", references: ["Mit der Zeit tut es weniger weh", "Es tut mit der Zeit weniger weh"] },
      { kind: "dictation", de: "Wer behält eigentlich die Wohnung", es: "¿Y quién se queda con el departamento?" },
      { kind: "speak", de: "Ich komme noch nicht darüber hinweg", es: "Todavía no lo supero" },
    ], "Consuelo con helado", "Una amiga visita a su amigo", [
      ["f", "Lea", "Tom, seit wann liegst du auf dem Sofa?", "Tom, ¿desde cuándo estás en el sillón?"],
      ["m", "Tom", "Seit Montag. Eva hat mit mir Schluss gemacht.", "Desde el lunes. Eva me dejó."],
      ["f", "Lea", "Mit der Zeit tut es weniger weh.", "Con el tiempo duele menos."],
      ["m", "Tom", "Sie hat auch den Fernseher mitgenommen.", "También se llevó el televisor."],
      ["f", "Lea", "Und worauf schaust du die ganze Zeit?", "¿Y qué mirás todo el tiempo?"],
      ["m", "Tom", "Auf die Stelle, wo er stand.", "El lugar donde estaba."],
    ], [
      ch("¿Qué le pasó a Tom?", ["Lo dejó la novia", "Perdió el trabajo", "Está enfermo", "Le robaron"], "«Eva hat mit mir Schluss gemacht»"),
      ch("¿Qué se llevó Eva?", ["El televisor", "El sillón", "El perro", "El auto"], "«auch den Fernseher mitgenommen»"),
      tf("Tom mira una película.", false, "Mira el lugar donde estaba el televisor."),
    ], ["«Schluss machen» = terminar una relación; «sich trennen» es más neutro."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). El usuario pasó por una separación (o te cuenta la de otra persona); lo escuchás, le preguntás cómo está y le proponés algo para distraerse.", "Hey, ich habe es gehört. Wie geht es dir?", "Ey, me enteré. ¿Cómo estás?"),

  unit("vegan-b1", "Sin carne, gracias", "🌱", "B1", "Explicar qué comés y por qué.", [
    lesson("b1-ve-teller", "¿Y qué comés entonces?", "Responder preguntas, prejuicios y ofertas.", "🥦", [
      v("Seit zwei Jahren verzichte ich auf Fleisch.", "Hace dos años que no como carne.", "🥬", "Seit zwei Jahren verzichte ich auf Fleisch. Nur der Geruch von Grillwurst ist gemein.", "Hace dos años que no como carne. Lo único cruel es el olor a salchicha asada.", "«verzichten auf» = renunciar a."),
      v("Ich mache das vor allem wegen der Tiere.", "Lo hago sobre todo por los animales.", "🐄", "Ich mache das vor allem wegen der Tiere. Aber auch das Klima ist mir wichtig.", "Lo hago sobre todo por los animales. Pero también me importa el clima."),
      v("Man kann die Butter durch Öl ersetzen.", "Se puede reemplazar la manteca por aceite.", "🫒", "Man kann die Butter durch Öl ersetzen. Den Unterschied merkt kaum jemand.", "Se puede reemplazar la manteca por aceite. Casi nadie nota la diferencia."),
      v("Woher bekommst du dann dein Eiweiß?", "¿Y de dónde sacás la proteína?", "💪", "Woher bekommst du dann dein Eiweiß? Diese Frage höre ich jede Woche.", "¿Y de dónde sacás la proteína? Esa pregunta la oigo todas las semanas."),
      v("Ich will niemanden überzeugen.", "No quiero convencer a nadie.", "🕊️", "Ich will niemanden überzeugen. Ich will nur in Ruhe meine Linsen essen.", "No quiero convencer a nadie. Solo quiero comer tranquilo mis lentejas."),
      v("Das schmeckt besser, als ich gedacht hätte.", "Está más rico de lo que habría pensado.", "😋", "Das schmeckt besser, als ich gedacht hätte. Was ist da drin?", "Está más rico de lo que habría pensado. ¿Qué tiene?"),
    ], [
      cz("Seit zwei Jahren verzichte ich ___ Fleisch.", "Hace dos años que no como carne.", ["auf", "an", "von", "für"], "auf", "«verzichten auf» + acusativo."),
      cz("Man kann die Butter ___ Öl ersetzen.", "Se puede reemplazar la manteca por aceite.", ["durch", "für", "mit", "gegen"], "durch", "«ersetzen durch»."),
      cz("Ich mache das vor allem wegen ___ Tiere.", "Lo hago sobre todo por los animales.", ["der", "die", "das", "dem"], "der", "«wegen» + genitivo plural."),
      cz("Ich will ___ überzeugen.", "No quiero convencer a nadie.", ["niemanden", "niemand", "niemandem", "nichts"], "niemanden", "Acusativo: -en."),
      { kind: "build", es: "Está más rico de lo que habría pensado", answer: "Das schmeckt besser, als ich gedacht hätte", extra: ["wie", "gut", "wäre"] },
      { kind: "write", es: "Decí que hace dos años que no comés carne.", references: ["Seit zwei Jahren verzichte ich auf Fleisch", "Seit zwei Jahren esse ich kein Fleisch"] },
      { kind: "dictation", de: "Man kann die Butter durch Öl ersetzen", es: "Se puede reemplazar la manteca por aceite" },
      { kind: "speak", de: "Ich will niemanden überzeugen", es: "No quiero convencer a nadie" },
    ], "La abuela y el pollo", "Una abuela sirve la comida", [
      ["f", "Oma", "Iss, mein Junge! Es gibt Braten.", "¡Comé, mi nene! Hay carne al horno."],
      ["m", "Max", "Oma, seit zwei Jahren verzichte ich auf Fleisch.", "Abuela, hace dos años que no como carne."],
      ["f", "Oma", "Ach, stimmt! Dann mache ich dir Huhn.", "¡Ay, cierto! Entonces te hago pollo."],
      ["m", "Max", "Huhn ist auch Fleisch, Oma.", "El pollo también es carne, abuela."],
      ["f", "Oma", "Unsinn. Fleisch ist vom Schwein.", "Qué tontería. Carne es la de cerdo."],
    ], [
      ch("¿Qué le ofrece la abuela en lugar de carne al horno?", ["Pollo", "Lentejas", "Pescado", "Ensalada"], "«Dann mache ich dir Huhn»"),
      ch("¿Qué piensa la abuela?", ["Que el pollo no es carne", "Que Max está enfermo", "Que la carne es cara", "Que Max tiene razón"], "«Fleisch ist vom Schwein»"),
      tf("Max dejó la carne hace poco, esta semana.", false, "«seit zwei Jahren»"),
    ], ["«vegetarisch» = sin carne ni pescado; «vegan» = sin ningún producto animal."], []),
  ], "Estás en una cena con el usuario en Alemania. Tuteás (du). Sos muy carnívoro/a y curioso/a: le preguntás si come carne, por qué sí o por qué no, y discuten con humor.", "Hier, nimm noch ein Würstchen! Oder isst du kein Fleisch?", "¡Tomá, agarrá otra salchichita! ¿O no comés carne?"),

  unit("erbe-b1", "La casa de la abuela", "🗝️", "B1", "Hablar de una herencia y repartir cosas.", [
    lesson("b1-er-haus", "¿Quién se queda el reloj?", "Proponer cómo repartir y expresar recuerdos.", "⏰", [
      v("Meine Großmutter hat uns ihr Haus vererbt.", "Mi abuela nos dejó su casa en herencia.", "🏡", "Meine Großmutter hat uns ihr Haus vererbt. Das Dach ist leider kaputt.", "Mi abuela nos dejó su casa en herencia. El techo, por desgracia, está roto."),
      v("Wir müssen uns irgendwie einigen.", "Nos tenemos que poner de acuerdo de alguna manera.", "🤝", "Wir müssen uns irgendwie einigen. Drei Geschwister und ein Klavier.", "Nos tenemos que poner de acuerdo de alguna manera. Tres hermanos y un piano."),
      v("An dieser Uhr hängen viele Erinnerungen.", "Este reloj está lleno de recuerdos.", "🕰️", "An dieser Uhr hängen viele Erinnerungen. Sie geht seit 1970 falsch.", "Este reloj está lleno de recuerdos. Anda mal desde 1970."),
      v("Was machen wir mit den alten Möbeln?", "¿Qué hacemos con los muebles viejos?", "🪑", "Was machen wir mit den alten Möbeln? Niemand hat Platz dafür.", "¿Qué hacemos con los muebles viejos? Nadie tiene lugar."),
      v("Ich würde das Haus lieber behalten als verkaufen.", "Yo preferiría quedarme con la casa antes que venderla.", "❤️", "Ich würde das Haus lieber behalten als verkaufen. Aber wer bezahlt das Dach?", "Yo preferiría quedarme con la casa antes que venderla. Pero ¿quién paga el techo?"),
      v("Beim Aufräumen haben wir alte Briefe entdeckt.", "Al ordenar descubrimos cartas viejas.", "✉️", "Beim Aufräumen haben wir alte Briefe entdeckt. Oma hatte ein wildes Leben.", "Al ordenar descubrimos cartas viejas. La abuela tuvo una vida agitada."),
    ], [
      cz("Meine Großmutter hat ___ ihr Haus vererbt.", "Mi abuela nos dejó su casa en herencia.", ["uns", "wir", "unser", "unsere"], "uns", "Dativo: a nosotros."),
      cz("___ Aufräumen haben wir alte Briefe entdeckt.", "Al ordenar descubrimos cartas viejas.", ["Beim", "Zum", "Im", "Vom"], "Beim", "«beim» + infinitivo = al…"),
      cz("Wir müssen ___ irgendwie einigen.", "Nos tenemos que poner de acuerdo de alguna manera.", ["uns", "sich", "euch", "wir"], "uns", "«sich einigen»."),
      cz("An dieser Uhr ___ viele Erinnerungen.", "Este reloj está lleno de recuerdos.", ["hängen", "hängt", "liegt", "steht"], "hängen", "Sujeto plural."),
      { kind: "build", es: "¿Qué hacemos con los muebles viejos?", answer: "Was machen wir mit den alten Möbeln", extra: ["die", "alte", "Wer"] },
      { kind: "write", es: "Decí que preferirías quedarte con la casa antes que venderla.", references: ["Ich würde das Haus lieber behalten als verkaufen", "Ich würde das Haus lieber behalten, als es zu verkaufen"] },
      { kind: "dictation", de: "An dieser Uhr hängen viele Erinnerungen", es: "Este reloj está lleno de recuerdos" },
      { kind: "speak", de: "Wir müssen uns irgendwie einigen", es: "Nos tenemos que poner de acuerdo de alguna manera" },
    ], "El cuadro feo", "Dos hermanos vacían una casa", [
      ["m", "Jan", "Willst du das Bild mit dem Hirsch?", "¿Querés el cuadro del ciervo?"],
      ["f", "Anna", "Nein, das ist hässlich. Nimm du es!", "No, es feo. ¡Llevátelo vos!"],
      ["m", "Jan", "Ich? Auf keinen Fall. Wir müssen uns irgendwie einigen.", "¿Yo? De ninguna manera. Nos tenemos que poner de acuerdo de alguna manera."],
      ["f", "Anna", "Hier steht etwas auf der Rückseite: «Für den, der mich am meisten liebt».", "Acá atrás dice algo: «Para quien más me quiera»."],
      ["m", "Jan", "Gib her! Das ist mein Bild!", "¡Dame! ¡Ese cuadro es mío!"],
    ], [
      ch("¿Qué hay en el cuadro?", ["Un ciervo", "Una casa", "La abuela", "Un barco"], "«das Bild mit dem Hirsch»"),
      ch("¿Por qué Jan cambia de opinión?", ["Por la frase de atrás", "Porque vale mucho", "Porque Anna lo quiere", "Porque hay dinero"], "«Für den, der mich am meisten liebt»"),
      tf("Al principio, los dos querían el cuadro.", false, "«das ist hässlich»"),
    ], ["«beim» + infinitivo con mayúscula = «al» + infinitivo: beim Essen, beim Aufräumen."], []),
  ], "Sos hermano/a del usuario en una historia inventada. Tuteás (du). Heredaron la casa de la abuela en Alemania; discuten qué hacer con la casa, los muebles y el gato, y llegan a un acuerdo.", "So, da sind wir. Omas Haus. Was machen wir jetzt damit?", "Bueno, acá estamos. La casa de la abuela. ¿Y ahora qué hacemos con ella?"),

  unit("schnaeppchen-b1", "¡Era una oferta!", "🏷️", "B1", "Hablar de ofertas, descuentos y compras impulsivas.", [
    lesson("b1-sn-rabatt", "Setenta por ciento", "Justificar una compra y criticar otra.", "🛍️", [
      v("Das war um die Hälfte reduziert!", "¡Estaba a mitad de precio!", "🏷️", "Das war um die Hälfte reduziert! Da musste ich zugreifen.", "¡Estaba a mitad de precio! Lo tenía que agarrar."),
      v("Eigentlich brauchte ich nur Zahnpasta.", "En realidad necesitaba solo pasta de dientes.", "🪥", "Eigentlich brauchte ich nur Zahnpasta. Jetzt habe ich auch ein Zelt.", "En realidad necesitaba solo pasta de dientes. Ahora tengo también una carpa."),
      v("Damit haben wir vierzig Euro gespart.", "Así nos ahorramos cuarenta euros.", "🐷", "Damit haben wir vierzig Euro gespart. Und sechzig ausgegeben.", "Así nos ahorramos cuarenta euros. Y gastamos sesenta."),
      v("Das Angebot gilt nur bis Samstag.", "La oferta vale solo hasta el sábado.", "📆", "Das Angebot gilt nur bis Samstag. Danach kommt das nächste.", "La oferta vale solo hasta el sábado. Después viene la próxima."),
      v("Reduzierte Ware kann man nicht umtauschen.", "La mercadería rebajada no se puede cambiar.", "🚫", "Reduzierte Ware kann man nicht umtauschen. Das steht klein auf dem Schild.", "La mercadería rebajada no se puede cambiar. Está en letra chica en el cartel."),
      v("Lass dich nicht vom roten Schild verführen!", "¡No te dejes seducir por el cartel rojo!", "🟥", "Lass dich nicht vom roten Schild verführen! Letzte Woche kostete es weniger.", "¡No te dejes seducir por el cartel rojo! La semana pasada costaba menos."),
    ], [
      cz("Das war ___ die Hälfte reduziert!", "¡Estaba a mitad de precio!", ["um", "auf", "für", "mit"], "um", "«reduziert um» = cuánto baja."),
      cz("Das Angebot ___ nur bis Samstag.", "La oferta vale solo hasta el sábado.", ["gilt", "gelten", "gelte", "gibt"], "gilt", "«gelten»: es gilt."),
      cz("Reduzierte Ware kann ___ nicht umtauschen.", "La mercadería rebajada no se puede cambiar.", ["man", "mann", "jemand", "einem"], "man", "Impersonal."),
      cz("Eigentlich ___ ich nur Zahnpasta.", "En realidad necesitaba solo pasta de dientes.", ["brauchte", "gebraucht", "brauchen", "brauchst"], "brauchte", "Präteritum."),
      { kind: "build", es: "Así nos ahorramos cuarenta euros", answer: "Damit haben wir vierzig Euro gespart", extra: ["sind", "Dafür", "sparen"] },
      { kind: "write", es: "Decí que la oferta vale solo hasta el sábado.", references: ["Das Angebot gilt nur bis Samstag", "Dieses Angebot gilt nur bis Samstag"] },
      { kind: "dictation", de: "Reduzierte Ware kann man nicht umtauschen", es: "La mercadería rebajada no se puede cambiar" },
      { kind: "speak", de: "Das war um die Hälfte reduziert", es: "¡Estaba a mitad de precio!" },
    ], "Una carpa para el living", "Una pareja en la entrada", [
      ["f", "Eva", "Tom, was ist das für ein riesiges Paket?", "Tom, ¿qué es ese paquete enorme?"],
      ["m", "Tom", "Ein Zelt! Das war um die Hälfte reduziert!", "¡Una carpa! ¡Estaba a mitad de precio!"],
      ["f", "Eva", "Du hasst Camping.", "Vos odiás ir de camping."],
      ["m", "Tom", "Ja, aber damit haben wir vierzig Euro gespart!", "Sí, ¡pero así nos ahorramos cuarenta euros!"],
      ["f", "Eva", "Und die Zahnpasta?", "¿Y la pasta de dientes?"],
      ["m", "Tom", "Die war leider nicht im Angebot.", "Esa, lamentablemente, no estaba de oferta."],
    ], [
      ch("¿Qué compró Tom?", ["Una carpa", "Pasta de dientes", "Un sillón", "Nada"], "«Ein Zelt!»"),
      ch("¿Qué había salido a comprar?", ["Pasta de dientes", "Una carpa", "Pan", "Un regalo"], "«Und die Zahnpasta?»"),
      tf("A Tom le encanta ir de camping.", false, "«Du hasst Camping»"),
    ], ["«um 50 % reduziert» = baja 50 %; «auf 50 Euro reduziert» = queda en 50 euros."], []),
  ], "Vendés ropa y cosas en liquidación en Alemania. Tratás de usted y sos muy insistente. Le ofrecés al usuario ofertas increíbles que quizás no necesita; el usuario tiene que preguntar condiciones o rechazar.", "Heute alles bis zu siebzig Prozent billiger! Darf ich Ihnen etwas zeigen?", "¡Hoy todo hasta un setenta por ciento más barato! ¿Le puedo mostrar algo?"),
];

const R: Record<string, Lesson> = {
  "trennung-b1": reading("Der halbe Tisch", "Leer sobre una separación muy justa.", [], [], "Alles wird geteilt",
    ["Lea und Jan hatten sich auseinandergelebt. Sie wollten im Guten auseinandergehen und alles gerecht teilen. Sechs Teller, drei für jeden. Zwölf Gläser, sechs für jeden. Bei den Büchern dauerte es zwei Abende, weil sie sich dabei wieder Geschichten erzählten. Schließlich blieb nur noch der Tisch. «Wer behält ihn?», fragte Lea.", "Beide hatten ihn damals zusammen gebaut, und er wackelte seit dem ersten Tag. Jan holte eine Säge. «Dann eben die Hälfte für jeden», sagte er. Doch die Säge war alt, und nach zehn Minuten mussten beide furchtbar lachen. Sie setzten sich und bestellten Pizza. Getrennt haben sie sich trotzdem. Aber jeden ersten Freitag im Monat essen sie an diesem Tisch, der jetzt eine tiefe Linie in der Mitte hat."],
    ["Lea y Jan se habían ido distanciando. Querían terminar en buenos términos y repartir todo con justicia. Seis platos, tres para cada uno. Doce vasos, seis para cada uno. Con los libros tardaron dos noches, porque mientras tanto se volvían a contar historias. Al final quedó solo la mesa. «¿Quién se la queda?», preguntó Lea.", "La habían hecho juntos en su momento, y se tambaleaba desde el primer día. Jan trajo un serrucho. «Entonces, la mitad para cada uno», dijo. Pero el serrucho era viejo, y a los diez minutos los dos se morían de risa. Se sentaron y pidieron pizza. Igual se separaron. Pero todos los primeros viernes del mes comen en esa mesa, que ahora tiene una línea profunda en el medio."],
    [ch("¿Cómo querían separarse?", ["En buenos términos", "Con abogados", "Lo antes posible", "En secreto"], "«im Guten auseinandergehen»"),
     ch("¿Por qué tardaron con los libros?", ["Se contaban historias", "Eran muchísimos", "Se peleaban", "Los vendían"], "«wieder Geschichten erzählten»"),
     ch("¿Qué pasó con la mesa?", ["No lograron cortarla", "La cortaron en dos", "La tiraron", "La regalaron"], "Quedó con una línea en el medio."),
     tf("Al final volvieron a estar juntos.", false, "«Getrennt haben sie sich trotzdem»"),
     tf("La mesa la habían hecho ellos.", true, "«zusammen gebaut»"),
     tf("Se ven una vez por mes.", true, "«jeden ersten Freitag im Monat»")]),
  "vegan-b1": reading("Der Metzger von Kassel", "Leer sobre un carnicero que cambia de rumbo.", [], [], "Eine Wette",
    ["Herr Roth war Metzger, wie sein Vater und sein Großvater. Eines Tages wettete seine Tochter mit ihm: «Du schaffst es keinen Monat ohne Fleisch.» Herr Roth verzichtete also dreißig Tage auf Fleisch, vor allem wegen der Wette. In der ersten Woche träumte er jede Nacht von Würsten.", "In der zweiten Woche begann er zu kochen. Man könne das Fleisch durch Pilze ersetzen, stand in einem Buch, und so machte er eine Wurst aus Pilzen und Nüssen. Er legte sie heimlich zu den anderen in den Laden. «Die schmeckt besser, als ich gedacht hätte», sagte eine Kundin. Nach einem Monat hatte Herr Roth die Wette gewonnen. Heute verkauft er beide Sorten nebeneinander. Er wolle niemanden überzeugen, sagt er. Aber die Pilzwurst ist immer zuerst weg."],
    ["El señor Roth era carnicero, como su padre y su abuelo. Un día, su hija le hizo una apuesta: «No aguantás ni un mes sin carne». Entonces el señor Roth dejó la carne treinta días, sobre todo por la apuesta. La primera semana soñaba todas las noches con salchichas.", "La segunda semana empezó a cocinar. La carne se podía reemplazar por hongos, decía un libro, y así hizo una salchicha de hongos y nueces. La puso a escondidas en el negocio, junto a las demás. «Esta está más rica de lo que habría pensado», dijo una clienta. Al mes, el señor Roth había ganado la apuesta. Hoy vende las dos clases, una al lado de la otra. No quiere convencer a nadie, dice. Pero la de hongos siempre se acaba primero."],
    [ch("¿Por qué dejó la carne Herr Roth?", ["Por una apuesta", "Por su salud", "Por los animales", "Por el precio"], "«vor allem wegen der Wette»"),
     ch("¿Con qué hizo la salchicha nueva?", ["Hongos y nueces", "Lentejas", "Queso", "Pescado"], "«aus Pilzen und Nüssen»"),
     ch("¿Qué se vende más rápido?", ["La salchicha de hongos", "La de carne", "Las dos igual", "Ninguna"], "«immer zuerst weg»"),
     tf("Perdió la apuesta.", false, "«die Wette gewonnen»"),
     tf("Avisó enseguida que la salchicha no tenía carne.", false, "«heimlich»"),
     tf("Dejó de vender carne por completo.", false, "«beide Sorten»")]),
  "erbe-b1": reading("Die drei Schachteln", "Leer sobre una abuela que conocía bien a sus nietos.", [], [], "Omas letzter Wille",
    ["Großmutter Berta vererbte ihren drei Enkeln drei Schachteln. «Wir müssen uns irgendwie einigen, wer welche bekommt», sagte Anna. Eine war groß, eine mittel, eine ganz klein. Max wollte sofort die große. Tom nahm die mittlere. Anna blieb die kleine.", "In der großen Schachtel lagen vierzig Paar alte Socken. In der mittleren waren Kochrezepte, geschrieben in einer Schrift, die niemand lesen konnte. In der kleinen lag nur ein Zettel: «Liebe Anna, ich wusste, dass du wartest. Der Schlüssel ist unter dem Blumentopf.» Der Schlüssel gehörte zum Haus. Anna hätte es allein behalten können. Aber an diesem Haus hingen zu viele gemeinsame Erinnerungen. Jetzt wohnen sie im Sommer alle drei dort, und Max trägt im Winter jeden Tag andere Socken."],
    ["La abuela Berta les dejó en herencia a sus tres nietos tres cajas. «Nos tenemos que poner de acuerdo de alguna manera sobre quién recibe cuál», dijo Anna. Una era grande; otra, mediana; otra, muy chiquita. Max quiso enseguida la grande. Tom agarró la mediana. A Anna le quedó la chica.", "En la caja grande había cuarenta pares de medias viejas. En la mediana, recetas de cocina escritas con una letra que nadie podía leer. En la chica había solo un papelito: «Querida Anna: sabía que ibas a esperar. La llave está abajo de la maceta». La llave era de la casa. Anna se la podría haber quedado para ella sola. Pero esa casa estaba llena de recuerdos compartidos. Ahora viven ahí los tres en verano, y en invierno Max usa todos los días medias distintas."],
    [ch("¿Qué había en la caja grande?", ["Medias viejas", "Dinero", "Recetas", "Una llave"], "«vierzig Paar alte Socken»"),
     ch("¿Por qué recibió Anna la casa?", ["Porque esperó", "Porque era la mayor", "Porque la pidió", "Por sorteo"], "«ich wusste, dass du wartest»"),
     ch("¿Qué hizo Anna con la casa?", ["La compartió", "La vendió", "La alquiló", "La quemó"], "«wohnen sie im Sommer alle drei dort»"),
     tf("Las recetas se leían con facilidad.", false, "«die niemand lesen konnte»"),
     tf("La llave estaba abajo de una maceta.", true, "«unter dem Blumentopf»"),
     tf("Max tiró las medias.", false, "Las usa en invierno.")]),
  "schnaeppchen-b1": reading("Zwölf Regenschirme", "Leer sobre una mujer que no puede resistir las ofertas.", [], [], "Frau Aydins Keller",
    ["Frau Aydin konnte an keinem roten Schild vorbeigehen. Alles, was um die Hälfte reduziert war, nahm sie mit. Im Keller standen drei Zelte, ein Boot ohne Loch und eines mit, und zwölf gelbe Regenschirme. «Damit haben wir viel gespart», sagte sie zu ihrem Mann. Er rechnete nach und schwieg.", "Im August gab es in der Stadt ein großes Konzert im Freien. Eigentlich brauchte Frau Aydin nur Brot. Da begann es plötzlich zu regnen, und dreihundert Leute standen ohne Schirm auf der Straße. Frau Aydin lief nach Hause. Zehn Minuten später verkaufte sie Regenschirme, das Stück für fünfzehn Euro. Gekauft hatte sie sie für drei. «Siehst du?», sagte sie abends zu ihrem Mann. Leider hatte sie auf dem Rückweg ein viertes Zelt entdeckt."],
    ["La señora Aydin no podía pasar de largo delante de un cartel rojo. Todo lo que estaba a mitad de precio se lo llevaba. En el sótano había tres carpas, un bote sin agujero y otro con, y doce paraguas amarillos. «Así ahorramos mucho», le decía a su marido. Él hacía las cuentas y se callaba.", "En agosto hubo en la ciudad un gran concierto al aire libre. En realidad, la señora Aydin necesitaba solo pan. Entonces de golpe empezó a llover, y trescientas personas estaban en la calle sin paraguas. La señora Aydin corrió a casa. Diez minutos después vendía paraguas a quince euros cada uno. Los había comprado a tres. «¿Ves?», le dijo a la noche a su marido. Lamentablemente, en el camino de vuelta había descubierto una cuarta carpa."],
    [ch("¿Qué no puede resistir Frau Aydin?", ["Las ofertas", "El pan", "Los conciertos", "La lluvia"], "«an keinem roten Schild vorbeigehen»"),
     ch("¿Cuánto ganó por cada paraguas?", ["Doce euros", "Quince euros", "Tres euros", "Nada"], "15 − 3 = 12."),
     ch("¿Aprendió a comprar menos?", ["No, descubrió otra carpa", "Sí, vendió todo", "Sí, cerró el sótano", "No se sabe"], "«ein viertes Zelt entdeckt»"),
     tf("El marido la felicita por ahorrar.", false, "«rechnete nach und schwieg»"),
     tf("Ese día salió a comprar pan.", true, "«brauchte Frau Aydin nur Brot»"),
     tf("El concierto era en un teatro.", false, "«im Freien»")]),
};

const P: Record<string, Lesson> = {
  "trennung-b1": practice("separaciones", "Repasar rupturas y consuelo con situaciones nuevas.", [
    pcz("Sie will mit ihm Schluss ___.", "Ella quiere cortar con él.", ["machen", "tun", "geben", "haben"], "machen", "«Schluss machen»."),
    pcz("Er ___ das Auto, und ich nehme den Hund.", "Él se queda con el auto, y yo me llevo el perro.", ["behält", "behalten", "behalte", "hält"], "behält", "er behält."),
    pcz("Bist du ___ hinweggekommen?", "¿Lo superaste?", ["darüber", "darauf", "damit", "daran"], "darüber", "«über etwas hinwegkommen»."),
    qz("Tu amigo está triste por una separación. ¿Qué lo consuela?", ["Mit der Zeit tut es weniger weh.", "Du bist selbst schuld.", "Sie war auch viel netter als du.", "Wer behält die Wohnung?"], "Mit der Zeit tut es weniger weh.", "Una frase de apoyo."),
    { kind: "build", es: "Terminamos en buenos términos", answer: "Wir sind im Guten auseinandergegangen", extra: ["haben", "am", "gut"] },
    { kind: "write", es: "Preguntá quién se queda con el departamento.", references: ["Wer behält die Wohnung", "Wer behält eigentlich die Wohnung"] },
    { kind: "dictation", de: "Wir haben uns einfach auseinandergelebt", es: "Simplemente nos fuimos distanciando" },
    { kind: "speak", de: "Mit der Zeit tut es weniger weh", es: "Con el tiempo duele menos" },
  ], "El gato decide", "Una expareja y un gato", [
    ["f", "Anna", "Und wer behält die Katze?", "¿Y quién se queda con el gato?"],
    ["m", "Max", "Fragen wir sie doch selbst. Mimi, komm!", "Preguntémosle a ella. ¡Mimi, vení!"],
    ["f", "Anna", "Mimi, komm zu mir!", "¡Mimi, vení conmigo!"],
    ["m", "Max", "Sie geht zur Nachbarin.", "Se va con la vecina."],
    ["f", "Anna", "Also hat sie mit uns beiden Schluss gemacht.", "O sea que cortó con los dos."],
  ], [
    ch("¿Qué tienen que decidir?", ["Quién se queda con el gato", "Quién se muda", "Quién cocina", "Quién paga"], "«wer behält die Katze?»"),
    ch("¿Con quién se va el gato?", ["Con la vecina", "Con Anna", "Con Max", "Con nadie"], "«Sie geht zur Nachbarin»"),
    tf("Mimi elige a Max.", false, "Elige a la vecina."),
  ]),
  "vegan-b1": practice("comer distinto", "Repasar motivos y reemplazos con situaciones nuevas.", [
    pcz("Kannst du eine Woche ___ dein Handy verzichten?", "¿Podés renunciar una semana al celular?", ["auf", "an", "von", "für"], "auf", "«verzichten auf»."),
    pcz("Der Trainer wurde ___ einen jüngeren ersetzt.", "Al técnico lo reemplazaron por uno más joven.", ["durch", "für", "mit", "gegen"], "durch", "«ersetzen durch»."),
    pcz("Wegen ___ Regens bleiben wir zu Hause.", "Por la lluvia nos quedamos en casa.", ["des", "der", "dem", "den"], "des", "«wegen» + genitivo."),
    qz("Alguien insiste en que comas carne. ¿Cómo rechazás con amabilidad?", ["Danke, ich verzichte lieber auf Fleisch.", "Dein Essen ist schrecklich.", "Gib mir noch ein Stück!", "Fleisch schmeckt besser, als ich dachte."], "Danke, ich verzichte lieber auf Fleisch.", "Agradece y rechaza."),
    { kind: "build", es: "Lo hago sobre todo por los animales", answer: "Ich mache das vor allem wegen der Tiere", extra: ["Tier", "für", "alles"] },
    { kind: "write", es: "Decí que no querés convencer a nadie.", references: ["Ich will niemanden überzeugen", "Ich möchte niemanden überzeugen"] },
    { kind: "dictation", de: "Woher bekommst du dann dein Eiweiß", es: "¿Y de dónde sacás la proteína?" },
    { kind: "speak", de: "Das schmeckt besser, als ich gedacht hätte", es: "Está más rico de lo que habría pensado" },
  ], "El menú del restaurante", "Una clienta y un mozo tradicional", [
    ["f", "Lea", "Haben Sie auch etwas ohne Fleisch?", "¿Tienen también algo sin carne?"],
    ["m", "Herr Neumann", "Natürlich! Den Salat mit Speck.", "¡Por supuesto! La ensalada con panceta."],
    ["f", "Lea", "Speck ist aber Fleisch.", "Pero la panceta es carne."],
    ["m", "Herr Neumann", "Man kann ihn durch Schinken ersetzen.", "Se puede reemplazar por jamón."],
  ], [
    ch("¿Qué pide Lea?", ["Algo sin carne", "Algo sin sal", "Una sopa", "La cuenta"], "«etwas ohne Fleisch»"),
    ch("¿Por qué no sirve la segunda propuesta?", ["El jamón también es carne", "El jamón es caro", "No hay jamón", "A Lea no le gusta la ensalada"], "«durch Schinken ersetzen»"),
    tf("El mozo entendió el pedido.", false, "Ofrece panceta y jamón."),
  ]),
  "erbe-b1": practice("herencias", "Repasar repartos y recuerdos con situaciones nuevas.", [
    pcz("Die Geschwister haben ___ endlich geeinigt.", "Los hermanos por fin se pusieron de acuerdo.", ["sich", "uns", "ihnen", "einander"], "sich", "«sich einigen»."),
    pcz("___ Kochen höre ich immer Radio.", "Al cocinar siempre escucho la radio.", ["Beim", "Zum", "Im", "Vom"], "Beim", "«beim» + infinitivo."),
    pcz("Mein Onkel hat ___ sein Boot vererbt.", "Mi tío me dejó su bote en herencia.", ["mir", "mich", "ich", "mein"], "mir", "Dativo."),
    qz("¿Qué significa «An der Uhr hängen viele Erinnerungen»?", ["El reloj tiene mucho valor sentimental", "El reloj está colgado", "El reloj anda mal", "Nadie recuerda el reloj"], "El reloj tiene mucho valor sentimental", "Sentido figurado de «hängen an»."),
    { kind: "build", es: "Al ordenar descubrimos cartas viejas", answer: "Beim Aufräumen haben wir alte Briefe entdeckt", extra: ["Im", "sind", "alten"] },
    { kind: "write", es: "Preguntá qué hacen con los muebles viejos.", references: ["Was machen wir mit den alten Möbeln", "Was sollen wir mit den alten Möbeln machen"] },
    { kind: "dictation", de: "Meine Großmutter hat uns ihr Haus vererbt", es: "Mi abuela nos dejó su casa en herencia" },
    { kind: "speak", de: "An dieser Uhr hängen viele Erinnerungen", es: "Este reloj está lleno de recuerdos" },
  ], "El loro del tío", "Una heredera y un abogado", [
    ["m", "Herr Said", "Ihr Onkel hat Ihnen seinen Papagei vererbt.", "Su tío le dejó en herencia su loro."],
    ["f", "Mia", "Den Papagei? Und das Geld?", "¿El loro? ¿Y la plata?"],
    ["m", "Herr Said", "Nur der Papagei weiß, wo es ist.", "Solo el loro sabe dónde está."],
    ["f", "Mia", "Und was sagt er?", "¿Y qué dice?"],
    ["m", "Herr Said", "Seit drei Wochen nur «Guten Appetit».", "Hace tres semanas, solo «Buen provecho»."],
  ], [
    ch("¿Qué hereda Mia?", ["Un loro", "Una casa", "Un auto", "Dinero en mano"], "«seinen Papagei vererbt»"),
    ch("¿Quién sabe dónde está el dinero?", ["El loro", "El abogado", "Mia", "Nadie"], "«Nur der Papagei weiß, wo es ist»"),
    tf("El loro ya reveló el lugar.", false, "Solo dice «Guten Appetit»."),
  ]),
  "schnaeppchen-b1": practice("ofertas", "Repasar descuentos y condiciones con situaciones nuevas.", [
    pcz("Der Preis ist ___ zehn Prozent gestiegen.", "El precio subió un diez por ciento.", ["um", "auf", "für", "mit"], "um", "«um» = la diferencia."),
    pcz("Die Fahrkarte ___ nur heute.", "El boleto vale solo hoy.", ["gilt", "gelten", "gibt", "gelte"], "gilt", "«gelten»: sie gilt."),
    pcz("Früher ___ wir kein Internet.", "Antes no necesitábamos internet.", ["brauchten", "gebraucht", "brauchte", "brauchst"], "brauchten", "Präteritum plural."),
    qz("«Auf 30 Euro reduziert.» ¿Cuánto pagás?", ["30 euros", "30 euros menos", "30 % menos", "60 euros"], "30 euros", "«auf» = el precio final."),
    { kind: "build", es: "En realidad necesitaba solo pasta de dientes", answer: "Eigentlich brauchte ich nur Zahnpasta", extra: ["brauche", "Endlich", "schon"] },
    { kind: "write", es: "Decí que la mercadería rebajada no se puede cambiar.", references: ["Reduzierte Ware kann man nicht umtauschen", "Man kann reduzierte Ware nicht umtauschen"] },
    { kind: "dictation", de: "Das Angebot gilt nur bis Samstag", es: "La oferta vale solo hasta el sábado" },
    { kind: "speak", de: "Damit haben wir vierzig Euro gespart", es: "Así nos ahorramos cuarenta euros" },
  ], "Lleve tres, pague dos", "Una clienta y un vendedor de anteojos", [
    ["m", "Herr Roth", "Heute gilt: drei Brillen zum Preis von zwei!", "Hoy vale: ¡tres anteojos al precio de dos!"],
    ["f", "Frau Beck", "Ich habe aber nur eine Nase.", "Pero yo tengo una sola nariz."],
    ["m", "Herr Roth", "Sie sparen neunzig Euro!", "¡Se ahorra noventa euros!"],
    ["f", "Frau Beck", "Wenn ich nichts kaufe, spare ich mehr.", "Si no compro nada, ahorro más."],
  ], [
    ch("¿Cuál es la oferta?", ["Tres anteojos al precio de dos", "Dos por uno", "Un 90 % menos", "Anteojos gratis"], "«drei Brillen zum Preis von zwei»"),
    ch("¿Qué argumento da Frau Beck?", ["No comprar es ahorrar más", "Los anteojos son feos", "Ya no ve nada", "Vuelve mañana"], "«Wenn ich nichts kaufe, spare ich mehr»"),
    tf("Frau Beck aprovecha la oferta.", false, "La rechaza."),
  ]),
};

const L: Record<string, Lesson> = {
  "trennung-b1": listening("una charla entre exnovios", "Seguir una llamada larga después de una separación.", "Por teléfono", "Dos personas que se separaron hace un mes", [
    ["m", "Jan", "Hallo Eva. Ich rufe wegen deiner Post an.", "Hola, Eva. Llamo por tu correspondencia."],
    ["f", "Eva", "Hallo Jan. Ist es viel?", "Hola, Jan. ¿Es mucha?"],
    ["m", "Jan", "Zwei Rechnungen und eine Karte von meiner Mutter.", "Dos facturas y una postal de mi mamá."],
    ["f", "Eva", "Deine Mutter schreibt mir noch?", "¿Tu mamá todavía me escribe?"],
    ["m", "Jan", "Sie kommt noch nicht darüber hinweg.", "Todavía no lo supera."],
    ["f", "Eva", "Und du? Wie geht es dir?", "¿Y vos? ¿Cómo estás?"],
    ["m", "Jan", "Besser. Mit der Zeit tut es weniger weh. Und dir?", "Mejor. Con el tiempo duele menos. ¿Y vos?"],
    ["f", "Eva", "Auch. Ich habe einen Tanzkurs angefangen.", "Yo también. Empecé un curso de baile."],
    ["m", "Jan", "Du? Du wolltest doch nie mit mir tanzen!", "¿Vos? ¡Si nunca querías bailar conmigo!"],
    ["f", "Eva", "Jan, du bist mir immer auf die Füße getreten.", "Jan, siempre me pisabas los pies."],
    ["m", "Jan", "Stimmt. Soll ich dir die Post am Freitag bringen?", "Es cierto. ¿Te llevo la correspondencia el viernes?"],
    ["f", "Eva", "Gern. Aber zieh bitte weiche Schuhe an.", "Dale. Pero ponete zapatos blandos, por favor."],
  ], [
    ch("¿Por qué llama Jan?", ["Por la correspondencia de Eva", "Quiere volver", "Perdió la llave", "Es su cumpleaños"], "«wegen deiner Post»"),
    ch("¿Quién le sigue escribiendo a Eva?", ["La mamá de Jan", "Su jefe", "El banco", "Nadie"], "«eine Karte von meiner Mutter»"),
    ch("¿Qué empezó Eva?", ["Un curso de baile", "Un trabajo", "Un idioma", "Terapia"], "«einen Tanzkurs angefangen»"),
    ch("¿Por qué no bailaba con Jan?", ["Él la pisaba", "No le gustaba la música", "Estaba cansada", "Él no quería"], "«auf die Füße getreten»"),
    tf("Hablan con enojo.", false, "La charla es amable."),
    tf("Se van a ver el viernes.", true, "«am Freitag bringen?» – «Gern»"),
  ]),
  "vegan-b1": listening("un programa de cocina", "Seguir una charla larga sobre cocinar sin productos animales.", "En la radio", "Una cocinera y un locutor escéptico", [
    ["m", "Herr Said", "Frau Lenz, Sie kochen seit zehn Jahren vegan. Warum?", "Señora Lenz, hace diez años que cocina vegano. ¿Por qué?"],
    ["f", "Frau Lenz", "Am Anfang wegen meiner Gesundheit, heute wegen der Tiere.", "Al principio por mi salud, hoy por los animales."],
    ["m", "Herr Said", "Und woher bekommen Sie Ihr Eiweiß?", "¿Y de dónde saca la proteína?"],
    ["f", "Frau Lenz", "Aus Linsen, Bohnen und Nüssen. Das fragen alle.", "De las lentejas, los porotos y las nueces. Lo preguntan todos."],
    ["m", "Herr Said", "Aber ein Kuchen ohne Eier und Butter?", "Pero ¿una torta sin huevos ni manteca?"],
    ["f", "Frau Lenz", "Kein Problem. Man kann die Eier durch Bananen ersetzen.", "Ningún problema. Se pueden reemplazar los huevos por bananas."],
    ["m", "Herr Said", "Das klingt komisch. Darf ich mal versuchen?", "Suena raro. ¿Puedo probar?"],
    ["f", "Frau Lenz", "Bitte sehr. Schokoladenkuchen.", "Adelante. Torta de chocolate."],
    ["m", "Herr Said", "Mmh! Der schmeckt besser, als ich gedacht hätte.", "¡Mmm! Está más rica de lo que habría pensado."],
    ["f", "Frau Lenz", "Danke. Was essen Sie denn normalerweise?", "Gracias. ¿Y usted qué come normalmente?"],
    ["m", "Herr Said", "Wurst. Viel Wurst. Aber jetzt nehme ich noch ein Stück Kuchen.", "Fiambre. Mucho fiambre. Pero ahora agarro otro pedazo de torta."],
    ["f", "Frau Lenz", "Lassen Sie den Hörern auch etwas übrig!", "¡Déjeles algo a los oyentes!"],
  ], [
    ch("¿Por qué empezó Frau Lenz a cocinar así?", ["Por su salud", "Por los animales", "Por su marido", "Por el precio"], "«Am Anfang wegen meiner Gesundheit»"),
    ch("¿Con qué reemplaza los huevos?", ["Con bananas", "Con aceite", "Con nueces", "Con lentejas"], "«die Eier durch Bananen ersetzen»"),
    ch("¿Qué prueba el locutor?", ["Torta de chocolate", "Una salchicha", "Una sopa", "Pan"], "«Schokoladenkuchen»"),
    ch("¿Qué opina al probarla?", ["Que está más rica de lo esperado", "Que es horrible", "Que le falta azúcar", "Que es cara"], "«besser, als ich gedacht hätte»"),
    tf("El locutor es vegano.", false, "«Wurst. Viel Wurst»"),
    tf("Frau Lenz recibe seguido la pregunta de la proteína.", true, "«Das fragen alle»"),
  ]),
  "erbe-b1": listening("una reunión de hermanos", "Seguir una discusión larga sobre una casa.", "En la cocina de la abuela", "Dos hermanos deciden", [
    ["f", "Lea", "Also, Tom: Behalten oder verkaufen?", "Bueno, Tom: ¿la conservamos o la vendemos?"],
    ["m", "Tom", "Verkaufen. Das Dach kostet dreißigtausend Euro.", "La vendemos. El techo cuesta treinta mil euros."],
    ["f", "Lea", "Ich würde es lieber behalten. Hier haben wir jeden Sommer verbracht.", "Yo preferiría conservarla. Acá pasamos todos los veranos."],
    ["m", "Tom", "Ich weiß. Aber wer soll das bezahlen?", "Ya sé. Pero ¿quién lo va a pagar?"],
    ["f", "Lea", "Wir könnten das Erdgeschoss vermieten.", "Podríamos alquilar la planta baja."],
    ["m", "Tom", "An wen? Das nächste Dorf ist zehn Kilometer entfernt.", "¿A quién? El pueblo más cercano está a diez kilómetros."],
    ["f", "Lea", "An Leute, die Ruhe suchen. Schriftsteller zum Beispiel.", "A gente que busca tranquilidad. Escritores, por ejemplo."],
    ["m", "Tom", "Hm. Und der Garten?", "Mmm. ¿Y el jardín?"],
    ["f", "Lea", "Um den Garten kümmert sich schon Herr Roth, der Nachbar.", "Del jardín ya se ocupa el señor Roth, el vecino."],
    ["m", "Tom", "Gut. Ein Jahr versuchen wir es. Dann reden wir wieder.", "Bueno. Lo intentamos un año. Después volvemos a hablar."],
    ["f", "Lea", "Danke! Beim Aufräumen habe ich übrigens das hier gefunden.", "¡Gracias! Al ordenar encontré esto, por cierto."],
    ["m", "Tom", "Mein altes Zelt! Na gut, zwei Jahre.", "¡Mi carpa vieja! Bueno, dale, dos años."],
  ], [
    ch("¿Por qué quiere vender Tom?", ["Por el costo del techo", "No le gusta el pueblo", "Necesita un auto", "Vive lejos"], "«Das Dach kostet dreißigtausend Euro»"),
    ch("¿Qué propone Lea?", ["Alquilar la planta baja", "Vender el jardín", "Mudarse ahí", "Pedir un crédito"], "«das Erdgeschoss vermieten»"),
    ch("¿A quién podrían alquilarle?", ["A escritores", "A estudiantes", "A Herr Roth", "A una familia grande"], "«Schriftsteller zum Beispiel»"),
    ch("¿Qué convence a Tom del todo?", ["Su carpa vieja", "Una carta", "El vecino", "Un cheque"], "«Mein altes Zelt! Na gut, zwei Jahre»"),
    tf("El pueblo más cercano está al lado.", false, "«zehn Kilometer entfernt»"),
    tf("El vecino cuida el jardín.", true, "«Um den Garten kümmert sich schon Herr Roth»"),
  ]),
  "schnaeppchen-b1": listening("una llamada a la tienda", "Seguir un reclamo largo por una oferta.", "Por teléfono", "Un cliente y una empleada", [
    ["f", "Frau Aydin", "Möbelhaus Sommer, guten Tag!", "Mueblería Sommer, ¡buen día!"],
    ["m", "Max", "Guten Tag. Ich habe gestern bei Ihnen einen Schrank gekauft.", "Buen día. Ayer compré un armario en su negocio."],
    ["f", "Frau Aydin", "Aus unserem Angebot? Der war um die Hälfte reduziert.", "¿De nuestra oferta? Estaba a mitad de precio."],
    ["m", "Max", "Genau. Aber es fehlt auch die Hälfte.", "Exacto. Pero también falta la mitad."],
    ["f", "Frau Aydin", "Wie bitte?", "¿Cómo dice?"],
    ["m", "Max", "Es sind nur zwei Türen da, und auf dem Bild sind vier.", "Hay solo dos puertas, y en la foto hay cuatro."],
    ["f", "Frau Aydin", "Reduzierte Ware kann man leider nicht umtauschen.", "La mercadería rebajada lamentablemente no se puede cambiar."],
    ["m", "Max", "Ich will nicht umtauschen, ich will die anderen Türen!", "¡No quiero cambiarlo, quiero las otras puertas!"],
    ["f", "Frau Aydin", "Einen Moment … Ah, die stehen noch hier.", "Un momento… Ah, todavía están acá."],
    ["m", "Max", "Können Sie sie mir schicken?", "¿Me las puede mandar?"],
    ["f", "Frau Aydin", "Ja, das kostet dreißig Euro. Oder Sie holen sie bis Samstag ab.", "Sí, cuesta treinta euros. O las pasa a buscar hasta el sábado."],
    ["m", "Max", "Ich komme sofort. Bitte zeigen Sie mir keine Angebote mehr!", "Voy ya mismo. ¡Por favor, no me muestre más ofertas!"],
  ], [
    ch("¿Qué compró Max?", ["Un armario", "Una cama", "Una mesa", "Una puerta"], "«einen Schrank gekauft»"),
    ch("¿Qué problema hay?", ["Faltan dos puertas", "Está roto", "Es del color equivocado", "Es muy grande"], "«nur zwei Türen da … vier»"),
    ch("¿Cuánto cuesta el envío?", ["30 euros", "Nada", "50 euros", "13 euros"], "«das kostet dreißig Euro»"),
    ch("¿Qué decide Max?", ["Ir a buscarlas", "Devolver el armario", "Pagar el envío", "Hacer juicio"], "«Ich komme sofort»"),
    tf("Max quiere cambiar el armario.", false, "«Ich will nicht umtauschen»"),
    tf("Las puertas estaban en la tienda.", true, "«die stehen noch hier»"),
  ]),
};

const T: Record<string, Lesson> = {
  "trennung-b1": thema("palabras de una ruptura", "🥀", "Sumar palabras sobre el desamor.", ["Estas palabras aparecen después de una separación."], ["Desamor."], [
    w("der Liebeskummer", "el mal de amores", "💔", "Der Liebeskummer dauert bei ihm immer genau zwei Wochen.", "El mal de amores le dura siempre exactamente dos semanas."),
    w("die Paartherapie", "la terapia de pareja", "🛋️", "Die Paartherapie begann mit einem Streit über den Parkplatz.", "La terapia de pareja empezó con una pelea por el estacionamiento."),
    w("der Trennungsgrund", "el motivo de la separación", "❓", "Der Trennungsgrund war angeblich sein Schnarchen.", "El motivo de la separación fueron, supuestamente, sus ronquidos."),
  ], [
    cz("Der ___ war angeblich sein Schnarchen.", "El motivo de la separación fueron, supuestamente, sus ronquidos.", ["Trennungsgrund", "Hintergrund", "Freundeskreis", "Abgrund"], "Trennungsgrund", "«Trennung» + «Grund»."),
    cz("Der ___ dauert bei ihm immer genau zwei Wochen.", "El mal de amores le dura siempre exactamente dos semanas.", ["Liebeskummer", "Liebling", "Kummerkasten", "Sommer"], "Liebeskummer", "Dolor por amor."),
    { kind: "build", es: "La terapia de pareja empezó con una pelea por el estacionamiento", answer: "Die Paartherapie begann mit einem Streit über den Parkplatz", extra: ["dem", "einen", "beginnt"] },
    { kind: "write", es: "Decí que el motivo de la separación fueron, supuestamente, sus ronquidos (de él).", references: ["Der Trennungsgrund war angeblich sein Schnarchen", "Sein Schnarchen war angeblich der Trennungsgrund"] },
    { kind: "dictation", de: "Der Liebeskummer dauert bei ihm immer genau zwei Wochen", es: "El mal de amores le dura siempre exactamente dos semanas" },
  ], "En terapia", "Una terapeuta y un paciente", [
    ["f", "Frau Beck", "Herr Roth, Sie sind heute allein in der Paartherapie.", "Señor Roth, hoy está solo en la terapia de pareja."],
    ["m", "Herr Roth", "Ja. Meine Frau meint, ich höre nie zu.", "Sí. Mi mujer opina que nunca escucho."],
    ["f", "Frau Beck", "Und wo ist sie jetzt?", "¿Y dónde está ahora?"],
    ["m", "Herr Roth", "Das hat sie mir gesagt, aber ich weiß es nicht mehr.", "Me lo dijo, pero ya no me acuerdo."],
  ], [
    ch("¿De qué se queja la mujer?", ["De que no la escucha", "De que ronca", "De que no cocina", "De que llega tarde"], "«ich höre nie zu»"),
    ch("¿Qué muestra la última frase?", ["Que ella tiene razón", "Que él la quiere", "Que se separaron", "Que está enferma"], "«ich weiß es nicht mehr»"),
    tf("Vinieron los dos a la sesión.", false, "«Sie sind heute allein»"),
  ]),
  "vegan-b1": thema("palabras de la cocina sin carne", "🥣", "Sumar palabras sobre alimentos vegetales.", ["Estas palabras aparecen en recetas sin carne."], ["Cocina vegetal."], [
    w("die Kichererbse", "el garbanzo", "🫘", "Die Kichererbse ist unter das Sofa gerollt.", "El garbanzo rodó abajo del sillón."),
    w("die Hafermilch", "la leche de avena", "🥛", "Die Hafermilch schäumt fast so gut wie normale Milch.", "La leche de avena hace espuma casi tan bien como la común."),
    w("der Tofu", "el tofu", "🧊", "Der Tofu schmeckt nur mit viel Soße.", "El tofu es rico solo con mucha salsa."),
  ], [
    cz("Der ___ schmeckt nur mit viel Soße.", "El tofu es rico solo con mucha salsa.", ["Tofu", "Topf", "Tee", "Tisch"], "Tofu", "Hecho de soja."),
    cz("Die ___ schäumt fast so gut wie normale Milch.", "La leche de avena hace espuma casi tan bien como la común.", ["Hafermilch", "Butter", "Hafenstadt", "Haferflocke"], "Hafermilch", "«Hafer» = avena."),
    { kind: "build", es: "El garbanzo rodó abajo del sillón", answer: "Die Kichererbse ist unter das Sofa gerollt", extra: ["hat", "dem", "rollen"] },
    { kind: "write", es: "Decí que el tofu es rico solo con mucha salsa.", references: ["Der Tofu schmeckt nur mit viel Soße", "Tofu schmeckt nur mit viel Soße"] },
    { kind: "dictation", de: "Die Hafermilch schäumt fast so gut wie normale Milch", es: "La leche de avena hace espuma casi tan bien como la común" },
  ], "¿Cómo se ordeña?", "Un abuelo y su nieta", [
    ["f", "Mia", "Opa, möchtest du Hafermilch in den Kaffee?", "Abuelo, ¿querés leche de avena en el café?"],
    ["m", "Opa", "Milch vom Hafer? Wie melkt man den denn?", "¿Leche de la avena? ¿Y cómo se la ordeña?"],
    ["f", "Mia", "Probier doch einfach!", "¡Probá y listo!"],
    ["m", "Opa", "Gar nicht schlecht. Grüß mir den Hafer!", "Nada mal. ¡Mandale saludos a la avena!"],
  ], [
    ch("¿Qué le ofrece Mia?", ["Leche de avena", "Azúcar", "Té", "Tofu"], "«möchtest du Hafermilch …?»"),
    ch("¿Qué le parece al abuelo?", ["Nada mal", "Horrible", "Muy cara", "Demasiado dulce"], "«Gar nicht schlecht»"),
    tf("El abuelo se niega a probar.", false, "La prueba y le gusta."),
  ]),
  "erbe-b1": thema("palabras de herencias", "📜", "Sumar palabras sobre lo que se hereda.", ["Estas palabras aparecen cuando se reparte una casa."], ["Herencias."], [
    w("das Testament", "el testamento", "📜", "Das Testament lag jahrelang im Kühlschrank.", "El testamento estuvo años en la heladera."),
    w("das Erbstück", "la reliquia de familia", "💍", "Das Erbstück passt an keinen Finger.", "La reliquia de familia no entra en ningún dedo."),
    w("der Nachlass", "los bienes heredados", "☂️", "Der Nachlass besteht aus sechzig Regenschirmen.", "Los bienes heredados consisten en sesenta paraguas."),
  ], [
    cz("Das ___ lag jahrelang im Kühlschrank.", "El testamento estuvo años en la heladera.", ["Testament", "Instrument", "Dokumentarfilm", "Kompliment"], "Testament", "La última voluntad."),
    cz("Das ___ passt an keinen Finger.", "La reliquia de familia no entra en ningún dedo.", ["Erbstück", "Frühstück", "Grundstück", "Theaterstück"], "Erbstück", "Pieza heredada."),
    { kind: "build", es: "Los bienes heredados consisten en sesenta paraguas", answer: "Der Nachlass besteht aus sechzig Regenschirmen", extra: ["von", "Regenschirm", "bestehen"] },
    { kind: "write", es: "Decí que el testamento estuvo años en la heladera.", references: ["Das Testament lag jahrelang im Kühlschrank", "Jahrelang lag das Testament im Kühlschrank"] },
    { kind: "dictation", de: "Das Erbstück passt an keinen Finger", es: "La reliquia de familia no entra en ningún dedo" },
  ], "Al fondo del altillo", "Dos primos buscan en el altillo", [
    ["m", "Pablo", "Der Dachboden ist ja riesig! Was suchen wir?", "¡El altillo es enorme! ¿Qué buscamos?"],
    ["f", "Lea", "Das Testament von Tante Hannelore.", "El testamento de la tía Hannelore."],
    ["m", "Pablo", "Hier ist es! «Mein ganzes Geld ist …»", "¡Acá está! «Toda mi plata está…»"],
    ["f", "Lea", "Lies weiter!", "¡Seguí leyendo!"],
    ["m", "Pablo", "Den Rest haben die Mäuse gefressen.", "El resto se lo comieron los ratones."],
  ], [
    ch("¿Qué buscan?", ["Un testamento", "Un anillo", "Una foto", "Un ratón"], "«Das Testament von Tante Hannelore»"),
    ch("¿Por qué no saben dónde está la plata?", ["Los ratones comieron el papel", "Está en otro idioma", "No hay luz", "La tía no escribió nada"], "«Den Rest haben die Mäuse gefressen»"),
    tf("Encuentran el testamento.", true, "«Hier ist es!»"),
  ]),
  "schnaeppchen-b1": thema("palabras de liquidación", "🛒", "Sumar palabras sobre rebajas.", ["Estas palabras aparecen en época de liquidación."], ["Rebajas."], [
    w("der Schlussverkauf", "la liquidación", "🛍️", "Der Schlussverkauf beginnt morgen um sieben.", "La liquidación empieza mañana a las siete."),
    w("der Ladenhüter", "el clavo que nadie compra", "🕸️", "Der Ladenhüter des Jahres ist ein lila Koffer.", "El clavo del año es una valija violeta."),
    w("die Schnäppchenjagd", "la caza de ofertas", "🎯", "Die Schnäppchenjagd endete in einem Stau.", "La caza de ofertas terminó en un embotellamiento."),
  ], [
    cz("Der ___ des Jahres ist ein lila Koffer.", "El clavo del año es una valija violeta.", ["Ladenhüter", "Torhüter", "Kindergarten", "Ladentisch"], "Ladenhüter", "Nadie lo compra."),
    cz("Der ___ beginnt morgen um sieben.", "La liquidación empieza mañana a las siete.", ["Schlussverkauf", "Lebenslauf", "Dauerlauf", "Einkaufswagen"], "Schlussverkauf", "Venta de fin de temporada."),
    { kind: "build", es: "La caza de ofertas terminó en un embotellamiento", answer: "Die Schnäppchenjagd endete in einem Stau", extra: ["einen", "enden", "Der"] },
    { kind: "write", es: "Decí que la liquidación empieza mañana a las siete.", references: ["Der Schlussverkauf beginnt morgen um sieben", "Morgen um sieben beginnt der Schlussverkauf"] },
    { kind: "dictation", de: "Der Ladenhüter des Jahres ist ein lila Koffer", es: "El clavo del año es una valija violeta" },
  ], "La valija violeta", "Una vendedora y un cliente", [
    ["f", "Anna", "Dieser Koffer war früher zweihundert Euro wert.", "Esta valija antes valía doscientos euros."],
    ["m", "Herr Neumann", "Und jetzt?", "¿Y ahora?"],
    ["f", "Anna", "Jetzt geben wir Ihnen zwanzig, wenn Sie ihn mitnehmen.", "Ahora le damos veinte si se la lleva."],
    ["m", "Herr Neumann", "Hm. Dreißig, und ich nehme ihn.", "Mmm. Treinta, y me la llevo."],
  ], [
    ch("¿Qué ofrece la vendedora?", ["Pagarle al cliente", "Un descuento", "Dos valijas", "Un cambio"], "«Jetzt geben wir Ihnen zwanzig»"),
    ch("¿Qué hace el cliente?", ["Regatea", "Se va", "Paga doscientos", "Se enoja"], "«Dreißig, und ich nehme ihn»"),
    tf("La valija se vende muy bien.", false, "Es un clavo: pagan para sacársela de encima."),
  ]),
};

const F = {
  "trennung-b1": { prompt: "Un amigo te escribió que se separó. Contestale con un mail: mostrá comprensión, contá una experiencia (real o inventada), dale un consejo y proponé verse.", focus: ["Es tut mir leid, dass …", "Mit der Zeit …", "darüber hinwegkommen / Wie wäre es, wenn …"], minSentences: 6 },
  "vegan-b1": { prompt: "¿Habría que comer menos carne? Escribí tu opinión en un foro: qué comés vos, motivos a favor y en contra, y una alternativa concreta.", focus: ["verzichten auf", "wegen + Genitiv", "… durch … ersetzen"], minSentences: 6 },
  "erbe-b1": { prompt: "Contá la historia de un objeto de tu familia: de quién era, qué recuerdos tiene, quién lo tiene hoy y qué va a pasar con él.", focus: ["An … hängen viele Erinnerungen", "… hat mir … vererbt", "Beim Aufräumen …"], minSentences: 6 },
  "schnaeppchen-b1": { prompt: "Contá una compra que resultó mala idea: qué era, cuánto costó, por qué la hiciste, qué pasó después y qué aprendiste.", focus: ["Eigentlich brauchte ich nur …", "um … reduziert", "Damit habe ich …"], minSentences: 6 },
};

export const PACK_LEBEN_71: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
