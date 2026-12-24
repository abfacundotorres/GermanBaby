// B2: coleccionar, los rumores, el azar, el perfeccionismo.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("sammeln-b2", "¿Para qué juntás eso?", "🗃️", "B2", "Hablar del placer (y la locura) de coleccionar.", [
    lesson("b2-sa-stueck", "Falta uno solo", "Explicar una pasión y su valor.", "🔎", [
      v("Mir fehlt nur noch ein einziges Exemplar.", "Me falta un solo ejemplar.", "🧩", "Mir fehlt nur noch ein einziges Exemplar. Das sage ich seit elf Jahren.", "Me falta un solo ejemplar. Eso lo digo hace once años."),
      v("Der ideelle Wert übersteigt den materiellen bei Weitem.", "El valor afectivo supera por lejos al material.", "💛", "Der ideelle Wert übersteigt den materiellen bei Weitem. Verkaufen kommt also nicht infrage.", "El valor afectivo supera por lejos al material. O sea que venderlo está descartado."),
      v("Was mit einem Stück begann, füllt heute drei Zimmer.", "Lo que empezó con una pieza hoy llena tres cuartos.", "🏠", "Was mit einem Stück begann, füllt heute drei Zimmer. Meine Familie schläft im vierten.", "Lo que empezó con una pieza hoy llena tres cuartos. Mi familia duerme en el cuarto restante."),
      v("Er trennt sich nur ungern von seinen Schätzen.", "Se desprende a disgusto de sus tesoros.", "💎", "Er trennt sich nur ungern von seinen Schätzen. Auch von den doppelten.", "Se desprende a disgusto de sus tesoros. También de los repetidos.", "«sich trennen von» + dativo."),
      v("Zwischen Sammeln und Horten ist die Grenze fließend.", "Entre coleccionar y acumular el límite es difuso.", "📦", "Zwischen Sammeln und Horten ist die Grenze fließend. Meine Frau sieht sie deutlich.", "Entre coleccionar y acumular el límite es difuso. Mi mujer lo ve con claridad."),
      v("Bei der Versteigerung wurde er überboten.", "En la subasta le ganaron la puja.", "🔨", "Bei der Versteigerung wurde er überboten. Es ging um fünf Euro.", "En la subasta le ganaron la puja. Fue por cinco euros."),
    ], [
      cz("Er trennt sich nur ungern ___ seinen Schätzen.", "Se desprende a disgusto de sus tesoros.", ["von", "mit", "aus", "an"], "von", "«sich trennen von»."),
      cz("Der ideelle Wert ___ den materiellen bei Weitem.", "El valor afectivo supera por lejos al material.", ["übersteigt", "besteigt", "übersieht", "überlebt"], "übersteigt", "«übersteigen» = superar."),
      cz("Zwischen Sammeln und Horten ist die Grenze ___.", "Entre coleccionar y acumular el límite es difuso.", ["fließend", "flüssig", "geflossen", "überflüssig"], "fließend", "Expresión: «fließende Grenze»."),
      cz("Mir ___ nur noch ein einziges Exemplar.", "Me falta un solo ejemplar.", ["fehlt", "fehle", "fehlen", "verfehlt"], "fehlt", "El sujeto es «Exemplar»."),
      { kind: "build", es: "En la subasta le ganaron la puja", answer: "Bei der Versteigerung wurde er überboten", extra: ["ihn", "Versicherung", "hat"] },
      { kind: "write", es: "Decí que te falta un solo ejemplar.", references: ["Mir fehlt nur noch ein einziges Exemplar", "Mir fehlt nur noch ein Exemplar"] },
      { kind: "dictation", de: "Zwischen Sammeln und Horten ist die Grenze fließend", es: "Entre coleccionar y acumular el límite es difuso" },
      { kind: "speak", de: "Er trennt sich nur ungern von seinen Schätzen", es: "Se desprende a disgusto de sus tesoros" },
    ], "Mil cucharitas", "Una pareja frente a una vitrina", [
      ["f", "Lea", "Jan, das ist der dritte Schrank voller Löffel.", "Jan, es el tercer armario lleno de cucharitas."],
      ["m", "Jan", "Mir fehlt nur noch ein einziges Exemplar.", "Me falta un solo ejemplar."],
      ["f", "Lea", "Und womit rühren wir unseren Kaffee um?", "¿Y con qué revolvemos el café?"],
      ["m", "Jan", "Mit einer Gabel. Der ideelle Wert ist zu hoch.", "Con un tenedor. El valor afectivo es demasiado alto."],
    ], [
      ch("¿Qué colecciona Jan?", ["Cucharitas", "Tenedores", "Tazas", "Armarios"], "«der dritte Schrank voller Löffel»"),
      ch("¿Por qué no se usan?", ["Por su valor afectivo", "Están rotas", "Son de plástico", "Están sucias"], "«Der ideelle Wert ist zu hoch»"),
      tf("Jan considera completa su colección.", false, "«Mir fehlt nur noch ein einziges Exemplar»"),
    ], ["«sammeln» = coleccionar, juntar; «horten» = acumular sin criterio."], []),
  ], "Sos periodista cultural y entrevistás a coleccionistas en Alemania. Tratás de usted. Le preguntás al usuario qué junta o juntaba, cómo empezó y qué pagaría por la pieza que le falta.", "Guten Tag! Was war Ihr allererstes Stück?", "¡Buen día! ¿Cuál fue su primerísima pieza?"),

  unit("geruechte-b2", "Me contaron que…", "🐍", "B2", "Analizar cómo nace y crece un rumor.", [
    lesson("b2-gr-hoeren", "De boca en boca", "Reproducir lo que se dice y tomar distancia.", "🗣️", [
      v("Es wird gemunkelt, dass die Filiale schließt.", "Se rumorea que cierra la sucursal.", "🤫", "Es wird gemunkelt, dass die Filiale schließt. Offiziell weiß niemand etwas.", "Se rumorea que cierra la sucursal. Oficialmente, nadie sabe nada."),
      v("Er soll seine Stelle freiwillig aufgegeben haben.", "Dicen que dejó su puesto por voluntad propia.", "🚪", "Er soll seine Stelle freiwillig aufgegeben haben. Glauben tut das keiner.", "Dicen que dejó su puesto por voluntad propia. Creerlo, no lo cree nadie.", "«soll … haben» = dicen que (hizo algo)."),
      v("An der Geschichte ist kein Wort wahr.", "De esa historia no es cierta ni una palabra.", "🚫", "An der Geschichte ist kein Wort wahr. Trotzdem kennt sie jeder.", "De esa historia no es cierta ni una palabra. Igual la conoce todo el mundo."),
      v("Mit jeder Weitergabe wird die Sache größer.", "Cada vez que se cuenta, la cosa crece.", "🐘", "Mit jeder Weitergabe wird die Sache größer. Aus einem Husten wurde eine Operation.", "Cada vez que se cuenta, la cosa crece. De una tos se hizo una operación."),
      v("Ich möchte das weder bestätigen noch dementieren.", "No quiero ni confirmarlo ni desmentirlo.", "🎙️", "Ich möchte das weder bestätigen noch dementieren. Mehr sage ich dazu nicht.", "No quiero ni confirmarlo ni desmentirlo. No digo más nada al respecto."),
      v("Sein Ruf hat dauerhaft Schaden genommen.", "Su reputación quedó dañada para siempre.", "🕳️", "Sein Ruf hat dauerhaft Schaden genommen. Die Entschuldigung las niemand.", "Su reputación quedó dañada para siempre. Las disculpas no las leyó nadie."),
    ], [
      cz("Er ___ seine Stelle freiwillig aufgegeben haben.", "Dicen que dejó su puesto por voluntad propia.", ["soll", "will", "muss", "darf"], "soll", "Rumor: «soll … haben»."),
      cz("Ich möchte das weder bestätigen ___ dementieren.", "No quiero ni confirmarlo ni desmentirlo.", ["noch", "oder", "und", "sondern"], "noch", "«weder … noch»."),
      cz("Es wird ___, dass die Filiale schließt.", "Se rumorea que cierra la sucursal.", ["gemunkelt", "gemurrt", "gesungen", "munkeln"], "gemunkelt", "«munkeln» = rumorear."),
      cz("___ der Geschichte ist kein Wort wahr.", "De esa historia no es cierta ni una palabra.", ["An", "Von", "Aus", "Zu"], "An", "«an etwas ist (nichts) wahr»."),
      { kind: "build", es: "Cada vez que se cuenta, la cosa crece", answer: "Mit jeder Weitergabe wird die Sache größer", extra: ["jede", "werden", "groß"] },
      { kind: "write", es: "Decí que de esa historia no es cierta ni una palabra.", references: ["An der Geschichte ist kein Wort wahr", "An dieser Geschichte ist kein Wort wahr"] },
      { kind: "dictation", de: "Es wird gemunkelt, dass die Filiale schließt", es: "Se rumorea que cierra la sucursal" },
      { kind: "speak", de: "Ich möchte das weder bestätigen noch dementieren", es: "No quiero ni confirmarlo ni desmentirlo" },
    ], "La valija del jefe", "Dos colegas en la cafetería", [
      ["f", "Anna", "Es wird gemunkelt, dass der Chef auswandert.", "Se rumorea que el jefe emigra."],
      ["m", "Max", "Woher hast du das?", "¿De dónde lo sacaste?"],
      ["f", "Anna", "Er soll gestern einen Koffer gekauft haben.", "Dicen que ayer compró una valija."],
      ["m", "Max", "Den hat er mir geschenkt. Zum Jubiläum.", "Me la regaló a mí. Por el aniversario en la empresa."],
      ["f", "Anna", "Du wanderst aus? Das muss ich sofort erzählen!", "¿Vos emigrás? ¡Eso lo tengo que contar ya!"],
    ], [
      ch("¿En qué se basaba el rumor?", ["En una valija", "En un mail", "En un contrato", "En una foto"], "«einen Koffer gekauft haben»"),
      ch("¿Qué hace Anna con la aclaración?", ["Inventa un rumor nuevo", "Pide disculpas", "Se calla", "Va a hablar con el jefe"], "«Du wanderst aus? …»"),
      tf("El jefe realmente se va del país.", false, "La valija era un regalo para Max."),
    ], ["«sollen» = lo dicen otros; «wollen» = lo dice él mismo: «Er will nichts gesehen haben»."], []),
  ], "Sos vocero/a de una empresa alemana. Tratás de usted. El usuario es periodista y te pregunta por un rumor; respondés con evasivas y le pedís sus fuentes. Después evalúan cómo se difunden los rumores.", "Guten Tag. Zu Gerüchten äußern wir uns grundsätzlich nicht. Worum geht es denn?", "Buen día. Por principio no opinamos sobre rumores. ¿De qué se trata?"),

  unit("zufall-b2", "Qué casualidad", "🎲", "B2", "Discutir azar, destino y decisiones pequeñas.", [
    lesson("b2-zf-minute", "Un minuto más tarde", "Imaginar cómo podría haber sido todo.", "🦋", [
      v("Hätte ich den Bus erwischt, wären wir uns nie begegnet.", "Si hubiera alcanzado el colectivo, nunca nos habríamos cruzado.", "🚌", "Hätte ich den Bus erwischt, wären wir uns nie begegnet. Danke, Linie zwölf!", "Si hubiera alcanzado el colectivo, nunca nos habríamos cruzado. ¡Gracias, línea doce!", "Condicional sin «wenn»: el verbo va primero."),
      v("Ausgerechnet dort traf ich meinen alten Lehrer.", "Justo ahí me encontré con mi antiguo profesor.", "🏝️", "Ausgerechnet dort traf ich meinen alten Lehrer. In Badehose, auf Kreta.", "Justo ahí me encontré con mi antiguo profesor. En malla, en Creta."),
      v("Rein statistisch gesehen ist das gar nicht so selten.", "Visto desde la pura estadística, no es tan raro.", "📊", "Rein statistisch gesehen ist das gar nicht so selten. Romantisch klingt das nicht.", "Visto desde la pura estadística, no es tan raro. Romántico no suena."),
      v("Vieles verdanken wir schlicht dem Glück.", "Mucho se lo debemos simplemente a la suerte.", "🍀", "Vieles verdanken wir schlicht dem Glück. Erfolgreiche Leute hören das ungern.", "Mucho se lo debemos simplemente a la suerte. A la gente exitosa no le gusta oírlo."),
      v("Wir sehen Muster, wo gar keine sind.", "Vemos patrones donde no los hay.", "☁️", "Wir sehen Muster, wo gar keine sind. Diese Wolke zum Beispiel ist ein Dackel.", "Vemos patrones donde no los hay. Esta nube, por ejemplo, es un perro salchicha."),
      v("Das Leben hängt oft an Kleinigkeiten.", "La vida muchas veces depende de pequeñeces.", "🧵", "Das Leben hängt oft an Kleinigkeiten. Ein vergessener Schirm, und alles ist anders.", "La vida muchas veces depende de pequeñeces. Un paraguas olvidado, y todo es distinto."),
    ], [
      cz("___ ich den Bus erwischt, wären wir uns nie begegnet.", "Si hubiera alcanzado el colectivo, nunca nos habríamos cruzado.", ["Hätte", "Wäre", "Wenn", "Würde"], "Hätte", "Condicional irreal sin «wenn»."),
      cz("Vieles verdanken wir schlicht ___ Glück.", "Mucho se lo debemos simplemente a la suerte.", ["dem", "das", "den", "des"], "dem", "«jemandem etwas verdanken»: dativo."),
      cz("Rein statistisch ___ ist das gar nicht so selten.", "Visto desde la pura estadística, no es tan raro.", ["gesehen", "sehen", "sehend", "gesucht"], "gesehen", "«… gesehen» = visto desde…"),
      cz("Das Leben hängt oft ___ Kleinigkeiten.", "La vida muchas veces depende de pequeñeces.", ["an", "von", "auf", "mit"], "an", "«hängen an» (pero «abhängen von»)."),
      { kind: "build", es: "Justo ahí me encontré con mi antiguo profesor", answer: "Ausgerechnet dort traf ich meinen alten Lehrer", extra: ["alter", "trifft", "mein"] },
      { kind: "write", es: "Decí que vemos patrones donde no los hay.", references: ["Wir sehen Muster, wo gar keine sind", "Wir sehen Muster, wo keine sind"] },
      { kind: "dictation", de: "Das Leben hängt oft an Kleinigkeiten", es: "La vida muchas veces depende de pequeñeces" },
      { kind: "speak", de: "Vieles verdanken wir schlicht dem Glück", es: "Mucho se lo debemos simplemente a la suerte" },
    ], "En Creta", "Dos vecinos se cruzan en la playa", [
      ["f", "Frau Lenz", "Herr Roth? Ausgerechnet hier? Was für ein Zufall!", "¿Señor Roth? ¿Justo acá? ¡Qué casualidad!"],
      ["m", "Herr Roth", "Rein statistisch gesehen ist das gar nicht so selten.", "Visto desde la pura estadística, no es tan raro."],
      ["f", "Frau Lenz", "Zweitausend Kilometer von zu Hause!", "¡A dos mil kilómetros de casa!"],
      ["m", "Herr Roth", "Der Prospekt lag in unserem Treppenhaus. Alle elf Nachbarn sind hier.", "El folleto estaba en nuestra escalera. Están los once vecinos."],
    ], [
      ch("¿Por qué no es una casualidad?", ["Todos vieron el mismo folleto", "Se habían puesto de acuerdo", "Viven en Creta", "Herr Roth la siguió"], "«Der Prospekt lag in unserem Treppenhaus»"),
      ch("¿Cuántos vecinos están ahí?", ["Once", "Dos", "Doce", "Ninguno"], "«Alle elf Nachbarn»"),
      tf("Herr Roth cree en el destino.", false, "Lo explica con la estadística y el folleto."),
    ], ["Sin «wenn»: «Hätte ich …, wäre …». El verbo conjugado ocupa el primer lugar."], []),
  ], "Sos matemático/a alemán/a y juntás historias de casualidades. Tratás de usted. Le pedís una al usuario, la analizás con escepticismo y le preguntás si cree en el destino.", "Guten Tag! Was war der unglaublichste Zufall Ihres Lebens?", "¡Buen día! ¿Cuál fue la casualidad más increíble de su vida?"),

  unit("perfektion-b2", "Nunca está listo", "📐", "B2", "Hablar de perfeccionismo, errores y expectativas.", [
    lesson("b2-pe-fehler", "Bastante bien alcanza", "Reconocer la autoexigencia y poner límites.", "✨", [
      v("Ich stelle zu hohe Ansprüche an mich selbst.", "Me exijo demasiado.", "🏔️", "Ich stelle zu hohe Ansprüche an mich selbst. An andere übrigens auch.", "Me exijo demasiado. A los demás también, por cierto."),
      v("Aus Fehlern lernt man bekanntlich am meisten.", "De los errores, como es sabido, se aprende más que de nada.", "🎓", "Aus Fehlern lernt man bekanntlich am meisten. Demnach müsste ich ein Genie sein.", "De los errores, como es sabido, se aprende más que de nada. Según eso, yo tendría que ser un genio."),
      v("Vor lauter Verbessern wird nie etwas fertig.", "De tanto mejorar, nunca se termina nada.", "♾️", "Vor lauter Verbessern wird nie etwas fertig. Mein Roman hat seit zehn Jahren ein perfektes erstes Kapitel.", "De tanto mejorar, nunca se termina nada. Mi novela tiene hace diez años un primer capítulo perfecto.", "«vor lauter» = de tanto."),
      v("Ich kann schlecht mit Kritik umgehen.", "Me cuesta manejar las críticas.", "🛡️", "Ich kann schlecht mit Kritik umgehen. Das hast du jetzt aber unfreundlich gesagt.", "Me cuesta manejar las críticas. Pero eso lo dijiste de mala manera."),
      v("Gut genug ist meistens wirklich gut genug.", "Bastante bien casi siempre es suficiente de verdad.", "👌", "Gut genug ist meistens wirklich gut genug. Bei Fallschirmen allerdings nicht.", "Bastante bien casi siempre es suficiente de verdad. Con los paracaídas, eso sí, no."),
      v("Erst kleine Schwächen machen Menschen sympathisch.", "Son las pequeñas debilidades las que hacen simpática a la gente.", "🙂", "Erst kleine Schwächen machen Menschen sympathisch. Ich singe zum Beispiel falsch.", "Son las pequeñas debilidades las que hacen simpática a la gente. Yo, por ejemplo, desafino."),
    ], [
      cz("Ich stelle zu hohe Ansprüche ___ mich selbst.", "Me exijo demasiado.", ["an", "auf", "für", "von"], "an", "«Ansprüche stellen an» + acusativo."),
      cz("Vor ___ Verbessern wird nie etwas fertig.", "De tanto mejorar, nunca se termina nada.", ["lauter", "laut", "leiser", "allem"], "lauter", "«vor lauter» = de tanto."),
      cz("Ich kann schlecht mit Kritik ___.", "Me cuesta manejar las críticas.", ["umgehen", "umgegangen", "begehen", "vergehen"], "umgehen", "«umgehen mit» = manejar, tratar."),
      cz("___ Fehlern lernt man bekanntlich am meisten.", "De los errores, como es sabido, se aprende más que de nada.", ["Aus", "Von", "Mit", "An"], "Aus", "«lernen aus»."),
      { kind: "build", es: "Bastante bien casi siempre es suficiente de verdad", answer: "Gut genug ist meistens wirklich gut genug", extra: ["besser", "sind", "nie"] },
      { kind: "write", es: "Decí que te exigís demasiado.", references: ["Ich stelle zu hohe Ansprüche an mich selbst", "Ich stelle zu hohe Ansprüche an mich"] },
      { kind: "dictation", de: "Vor lauter Verbessern wird nie etwas fertig", es: "De tanto mejorar, nunca se termina nada" },
      { kind: "speak", de: "Ich kann schlecht mit Kritik umgehen", es: "Me cuesta manejar las críticas" },
    ], "La invitación", "Una pareja prepara su casamiento", [
      ["m", "Tom", "Ist die Einladung endlich fertig?", "¿Está lista por fin la invitación?"],
      ["f", "Eva", "Fast. Das ist Version zweiundvierzig.", "Casi. Es la versión cuarenta y dos."],
      ["m", "Tom", "Vor lauter Verbessern wird nie etwas fertig.", "De tanto mejorar, nunca se termina nada."],
      ["f", "Eva", "Aber jetzt ist sie perfekt! Schau.", "¡Pero ahora es perfecta! Mirá."],
      ["m", "Tom", "Wunderschön. Nur steht da das Datum von letzter Woche.", "Preciosa. Solo que dice la fecha de la semana pasada."],
    ], [
      ch("¿Cuántas versiones hizo Eva?", ["42", "24", "12", "2"], "«Version zweiundvierzig»"),
      ch("¿Cuál es el problema?", ["La fecha ya pasó", "Falta el nombre", "El color es feo", "Es muy cara"], "«das Datum von letzter Woche»"),
      tf("El perfeccionismo le ayudó a terminar a tiempo.", false, "Tardó tanto que la fecha pasó."),
    ], ["«vor lauter» + sustantivo sin artículo: «vor lauter Arbeit», «vor lauter Angst»."], []),
  ], "Sos coach en Alemania y trabajás con gente perfeccionista. Tratás de usted. Le preguntás al usuario en qué se exige demasiado, qué pasaría si algo saliera regular, y le proponés un ejercicio.", "Guten Tag! Wann haben Sie zuletzt absichtlich etwas nur halb gut gemacht?", "¡Buen día! ¿Cuándo fue la última vez que hizo algo a medias a propósito?"),
];

const R: Record<string, Lesson> = {
  "sammeln-b2": reading("Das letzte Etikett", "Leer sobre un coleccionista que alcanza su meta.", [], [], "Zwölftausend Käseetiketten",
    ["Was mit einem Stück begann, füllte bei Herrn Neumann nach vierzig Jahren drei Zimmer: zwölftausend Käseetiketten aus aller Welt. Zwischen Sammeln und Horten sei die Grenze fließend, sagte seine Schwester. Ihm fehlte nur noch ein einziges Exemplar, ein portugiesisches von 1931. Bei Versteigerungen wurde er zweimal überboten.", "An seinem siebzigsten Geburtstag kam ein Umschlag ohne Absender. Darin lag das Etikett. Herr Neumann klebte es ein, schloss das Album und war glücklich, etwa zwanzig Minuten lang. Danach wusste er nicht mehr, was er mit dem Abend anfangen sollte. Am nächsten Morgen verkaufte er die ganze Sammlung an ein Museum. Seine Schwester war sprachlos. «Ich habe jetzt endlich Platz», erklärte er. Auf dem Tisch lag, sorgfältig gebügelt, ein erstes Bonbonpapier."],
    ["Lo que empezó con una pieza, después de cuarenta años le llenaba tres cuartos al señor Neumann: doce mil etiquetas de queso de todo el mundo. Entre coleccionar y acumular el límite era difuso, decía su hermana. Le faltaba un solo ejemplar, uno portugués de 1931. En subastas le ganaron la puja dos veces.", "El día que cumplió setenta años llegó un sobre sin remitente. Adentro estaba la etiqueta. El señor Neumann la pegó, cerró el álbum y fue feliz, unos veinte minutos. Después ya no supo qué hacer con la noche. A la mañana siguiente le vendió toda la colección a un museo. Su hermana se quedó sin palabras. «Ahora por fin tengo lugar», explicó. Sobre la mesa había, cuidadosamente planchado, un primer papel de caramelo."],
    [ch("¿Qué coleccionaba Herr Neumann?", ["Etiquetas de queso", "Sellos", "Botellas", "Papeles de caramelo"], "«zwölftausend Käseetiketten»"),
     ch("¿Qué le pasó al completar la colección?", ["Perdió el sentido", "Se puso a festejar días", "La escondió", "Se la robaron"], "«wusste er nicht mehr, was er mit dem Abend anfangen sollte»"),
     ch("¿Qué indica el final?", ["Que empieza otra colección", "Que deja de coleccionar", "Que come dulces", "Que se muda"], "«ein erstes Bonbonpapier»"),
     tf("Su hermana admiraba la colección.", false, "Decía que el límite con acumular era difuso."),
     tf("El sobre traía el nombre del remitente.", false, "«ohne Absender»"),
     tf("Vendió todo a un museo.", true, "«an ein Museum»")]),
  "geruechte-b2": reading("Der Hund des Bürgermeisters", "Leer sobre un rumor que recorre un pueblo.", [], [], "Montag bis Freitag",
    ["Am Montag nieste der Hund des Bürgermeisters. Am Dienstag wurde gemunkelt, er sei krank. Am Mittwoch hieß es, der Bürgermeister sei krank und solle ins Krankenhaus gebracht worden sein. Mit jeder Weitergabe wurde die Sache größer. Am Donnerstag diskutierte man im Gasthaus bereits, wer sein Nachfolger werden könnte. Zwei Kandidaten bestellten Plakate.", "Am Freitag trat der Bürgermeister vor die Presse. An der Geschichte sei kein Wort wahr, sagte er, ihm gehe es ausgezeichnet. «Und dem Hund?», rief jemand. Das wolle er weder bestätigen noch dementieren. Am Samstag stand in der Zeitung: «Bürgermeister verschweigt Zustand seines Hundes». Die Wahl im Herbst gewann er knapp. Der Hund bekam elf Stimmen."],
    ["El lunes estornudó el perro del intendente. El martes se rumoreaba que estaba enfermo. El miércoles se decía que el enfermo era el intendente y que lo habrían llevado al hospital. Cada vez que se contaba, la cosa crecía. El jueves ya se discutía en la taberna quién podría ser su sucesor. Dos candidatos encargaron afiches.", "El viernes, el intendente se presentó ante la prensa. De esa historia no era cierta ni una palabra, dijo; él estaba perfecto. «¿Y el perro?», gritó alguien. Eso no lo quería ni confirmar ni desmentir. El sábado el diario decía: «El intendente oculta el estado de su perro». La elección del otoño la ganó por poco. El perro sacó once votos."],
    [ch("¿Cómo empezó todo?", ["El perro estornudó", "El intendente renunció", "Hubo un accidente", "Salió una nota"], "«Am Montag nieste der Hund»"),
     ch("¿Qué hicieron dos candidatos el jueves?", ["Encargaron afiches", "Visitaron al intendente", "Renunciaron", "Compraron un perro"], "«Zwei Kandidaten bestellten Plakate»"),
     ch("¿Qué error cometió el intendente?", ["No aclaró lo del perro", "Mintió sobre su salud", "Insultó a la prensa", "Llegó tarde"], "«weder bestätigen noch dementieren»"),
     tf("El intendente estuvo internado.", false, "«kein Wort wahr»"),
     tf("Perdió la elección del otoño.", false, "«gewann er knapp»"),
     tf("Hubo gente que votó al perro.", true, "«Der Hund bekam elf Stimmen»")]),
  "zufall-b2": reading("Der vergessene Schirm", "Leer sobre una cadena de pequeñas causas.", [], [], "Linie zwölf",
    ["Hätte Anna an jenem Dienstag ihren Schirm nicht vergessen, wäre sie nicht umgekehrt. Hätte sie den Bus erwischt, wäre sie Max nie begegnet. So aber stand sie nass an der Haltestelle, und neben ihr stand ein Mann mit zwei Schirmen. Das Leben hängt eben oft an Kleinigkeiten.", "Auf ihrer Hochzeit erzählte Anna diese Geschichte, und alle seufzten. Schicksal, sagte ihre Mutter. Rein statistisch gesehen, meinte ihr Bruder, sei das gar nicht so selten. Max wurde währenddessen immer stiller. Spät am Abend gab er es zu: Er habe sie schon wochenlang im Bus gesehen und nie den Mut gehabt, sie anzusprechen. Den zweiten Schirm habe er jeden Tag dabeigehabt, auch im August. «Vieles verdanken wir dem Glück», sagte er. «Und den Rest dem Wetterbericht.»"],
    ["Si aquel martes Anna no se hubiera olvidado el paraguas, no se habría vuelto. Si hubiera alcanzado el colectivo, nunca se habría cruzado con Max. Pero así estaba mojada en la parada, y a su lado había un hombre con dos paraguas. Es que la vida muchas veces depende de pequeñeces.", "En su casamiento Anna contó esta historia, y todos suspiraron. El destino, dijo su madre. Visto desde la pura estadística, opinó su hermano, no era tan raro. Max, mientras tanto, estaba cada vez más callado. Tarde a la noche lo admitió: la había visto durante semanas en el colectivo y nunca se había animado a hablarle. El segundo paraguas lo había llevado todos los días, también en agosto. «Mucho se lo debemos a la suerte», dijo. «Y el resto, al pronóstico»."],
    [ch("¿Por qué Anna perdió el colectivo?", ["Volvió a buscar el paraguas", "Se quedó dormida", "Se equivocó de parada", "Hablaba por teléfono"], "«ihren Schirm nicht vergessen, wäre sie nicht umgekehrt»"),
     ch("¿Por qué Max llevaba dos paraguas?", ["Esperaba una ocasión para hablarle", "Vendía paraguas", "Uno era de su madre", "Uno estaba roto"], "«nie den Mut gehabt, sie anzusprechen»"),
     ch("¿Quién argumenta con la estadística?", ["El hermano de Anna", "Max", "La madre", "El colectivero"], "«meinte ihr Bruder»"),
     tf("El encuentro fue casualidad pura.", false, "Max lo venía preparando."),
     tf("Max llevaba el paraguas solo cuando llovía.", false, "«jeden Tag … auch im August»"),
     tf("Max confesó durante el casamiento.", true, "«Spät am Abend gab er es zu»")]),
  "perfektion-b2": reading("Der schiefe Turm aus Teig", "Leer sobre una pastelera y su error más exitoso.", [], [], "Frau Aydins Hochzeitstorte",
    ["Frau Aydin stellte die höchsten Ansprüche an sich selbst. Jede Torte ihrer Konditorei wurde dreimal gemessen, und vor lauter Verbessern kam sie selten vor Mitternacht nach Hause. Mit Kritik konnte sie schlecht umgehen, obwohl es nie welche gab. Dann, im Mai, geriet ihr eine fünfstöckige Hochzeitstorte schief. Es blieb keine Zeit für eine neue.", "Sie lieferte sie mit geschlossenen Augen ab. Das Brautpaar starrte die Torte an. Dann begann die Braut zu lachen: Die beiden hatten sich in Pisa kennengelernt. «Woher wussten Sie das?», rief sie gerührt. Die Fotos gingen durch das Internet, und bald bestellten Leute aus ganz Deutschland schiefe Torten. Aus Fehlern lernt man bekanntlich am meisten. Frau Aydin misst jetzt wieder dreimal nach, damit jede Torte genau fünf Grad schief steht."],
    ["La señora Aydin se exigía muchísimo. Cada torta de su pastelería se medía tres veces y, de tanto mejorar, rara vez llegaba a casa antes de medianoche. Le costaba manejar las críticas, aunque nunca las había. Entonces, en mayo, una torta de casamiento de cinco pisos le salió torcida. No quedaba tiempo para otra.", "La entregó con los ojos cerrados. Los novios se quedaron mirando la torta. Entonces la novia empezó a reírse: los dos se habían conocido en Pisa. «¿Cómo lo sabía?», exclamó emocionada. Las fotos circularon por internet, y pronto gente de toda Alemania encargaba tortas torcidas. De los errores, como es sabido, se aprende más que de nada. La señora Aydin ahora vuelve a medir tres veces, para que cada torta esté torcida exactamente cinco grados."],
    [ch("¿Qué salió mal en mayo?", ["La torta quedó torcida", "Se quemó", "Llegó tarde", "Se cayó al piso"], "«geriet ihr eine fünfstöckige Hochzeitstorte schief»"),
     ch("¿Por qué les gustó a los novios?", ["Les recordaba Pisa", "Era más barata", "Eran ciegos de amor", "Era de chocolate"], "«hatten sich in Pisa kennengelernt»"),
     ch("¿Qué muestra el final?", ["Que sigue siendo perfeccionista", "Que dejó de medir", "Que cerró el negocio", "Que se mudó a Italia"], "«genau fünf Grad schief»"),
     tf("Recibía muchas críticas de sus clientes.", false, "«obwohl es nie welche gab»"),
     tf("Había hecho la torta torcida a propósito.", false, "Fue un error."),
     tf("Las fotos le trajeron más pedidos.", true, "«bestellten Leute aus ganz Deutschland»")]),
};

const P: Record<string, Lesson> = {
  "sammeln-b2": practice("colecciones", "Repasar valor y apego con situaciones nuevas.", [
    pcz("Sie hat sich im Mai ___ ihrem Mann getrennt.", "En mayo se separó de su marido.", ["von", "mit", "aus", "an"], "von", "«sich trennen von»."),
    pcz("Uns ___ noch zwei Stühle.", "Nos faltan dos sillas todavía.", ["fehlen", "fehlt", "fehle", "verfehlen"], "fehlen", "Sujeto plural."),
    pcz("Die Kosten ___ unser Budget.", "Los costos superan nuestro presupuesto.", ["übersteigen", "besteigen", "aussteigen", "absteigen"], "übersteigen", "Superar una cantidad."),
    qz("¿Qué diferencia hay entre «ideeller» y «materieller Wert»?", ["Uno es afectivo; el otro, económico", "Uno es alto; el otro, bajo", "Son sinónimos", "Uno es legal; el otro, no"], "Uno es afectivo; el otro, económico", "Lo que significa frente a lo que cuesta."),
    { kind: "build", es: "Lo que empezó con una pieza hoy llena tres cuartos", answer: "Was mit einem Stück begann, füllt heute drei Zimmer", extra: ["Wer", "ein", "beginnt"] },
    { kind: "write", es: "Decí que él se desprende a disgusto de sus tesoros.", references: ["Er trennt sich nur ungern von seinen Schätzen", "Er trennt sich ungern von seinen Schätzen"] },
    { kind: "dictation", de: "Bei der Versteigerung wurde er überboten", es: "En la subasta le ganaron la puja" },
    { kind: "speak", de: "Mir fehlt nur noch ein einziges Exemplar", es: "Me falta un solo ejemplar" },
  ], "La estampilla cara", "Una nieta y su abuelo", [
    ["f", "Mia", "Opa, ich habe dir einen Brief geschrieben! Mit einer Marke aus deinem Album.", "¡Abuelo, te escribí una carta! Con una estampilla de tu álbum."],
    ["m", "Opa", "Mit welcher, mein Schatz?", "¿Con cuál, mi amor?"],
    ["f", "Mia", "Mit der ältesten. Die wollte ja keiner mehr.", "Con la más vieja. Si ya no la quería nadie."],
    ["m", "Opa", "Der ideelle Wert deines Briefes übersteigt den materiellen. Ich setze mich kurz.", "El valor afectivo de tu carta supera al material. Me siento un momentito."],
  ], [
    ch("¿Qué hizo Mia?", ["Usó una estampilla valiosa", "Perdió el álbum", "Vendió una estampilla", "Rompió una carta"], "«Mit einer Marke aus deinem Album»"),
    ch("¿Cómo reacciona el abuelo?", ["Con cariño, pero golpeado", "Con furia", "Con indiferencia", "La castiga"], "«Ich setze mich kurz»"),
    tf("La estampilla no tenía ningún valor.", false, "Era la más antigua de la colección."),
  ]),
  "geruechte-b2": practice("rumores", "Repasar lo que se dice con situaciones nuevas.", [
    pcz("Sie ___ früher in Paris gelebt haben.", "Dicen que antes vivió en París.", ["soll", "will", "mag", "darf"], "soll", "Lo cuentan otros."),
    pcz("Er spricht ___ Englisch noch Französisch.", "No habla ni inglés ni francés.", ["weder", "entweder", "sowohl", "nicht"], "weder", "«weder … noch»."),
    pcz("Bei dem Sturm hat das Dach Schaden ___.", "Con la tormenta, el techo sufrió daños.", ["genommen", "gemacht", "gegeben", "gehabt"], "genommen", "«Schaden nehmen» = sufrir daño."),
    qz("«Er will nichts gewusst haben.» ¿Qué quiere decir?", ["Él afirma que no sabía nada", "Él no quiere saber nada", "Se dice que no sabía nada", "Él no sabrá nada"], "Él afirma que no sabía nada", "«wollen»: lo sostiene él mismo."),
    { kind: "build", es: "Su reputación quedó dañada para siempre", answer: "Sein Ruf hat dauerhaft Schaden genommen", extra: ["Seine", "ist", "nehmen"] },
    { kind: "write", es: "Decí que no querés ni confirmarlo ni desmentirlo.", references: ["Ich möchte das weder bestätigen noch dementieren", "Ich will das weder bestätigen noch dementieren"] },
    { kind: "dictation", de: "Er soll seine Stelle freiwillig aufgegeben haben", es: "Dicen que dejó su puesto por voluntad propia" },
    { kind: "speak", de: "Mit jeder Weitergabe wird die Sache größer", es: "Cada vez que se cuenta, la cosa crece" },
  ], "El heredero", "Dos vecinos chusmean en la escalera", [
    ["f", "Frau Beck", "Herr Said soll eine Million geerbt haben!", "¡Dicen que el señor Said heredó un millón!"],
    ["m", "Herr Neumann", "Deshalb hat er also ein neues Fahrrad.", "Por eso tiene bicicleta nueva, entonces."],
    ["f", "Frau Beck", "Fragen Sie ihn doch, da kommt er.", "Pregúntele a él mismo, que ahí viene."],
    ["m", "Herr Neumann", "Lieber nicht. Dann wäre die Geschichte ja vorbei.", "Mejor no. Entonces se terminaría la historia."],
  ], [
    ch("¿Qué se dice de Herr Said?", ["Que heredó un millón", "Que se muda", "Que robó una bici", "Que está enfermo"], "«eine Million geerbt haben»"),
    ch("¿Por qué no le preguntan?", ["Prefieren que siga el rumor", "Le tienen miedo", "Él no habla alemán", "No está"], "«Dann wäre die Geschichte ja vorbei»"),
    tf("Verifican la información con el interesado.", false, "«Lieber nicht»"),
  ]),
  "zufall-b2": practice("el azar", "Repasar hipótesis y suerte con situaciones nuevas.", [
    pcz("___ du früher angerufen, hätten wir noch Karten bekommen.", "Si hubieras llamado antes, habríamos conseguido entradas.", ["Hättest", "Wärst", "Wenn", "Würdest"], "Hättest", "Condicional sin «wenn»."),
    pcz("Mein Leben verdanke ich ___ Ärztin.", "Le debo la vida a esa médica.", ["dieser", "diese", "diesen", "dieses"], "dieser", "«verdanken» + dativo femenino."),
    pcz("Finanziell ___ war es ein Fehler.", "Desde el punto de vista económico fue un error.", ["gesehen", "sehend", "sehen", "gesucht"], "gesehen", "«… gesehen»."),
    qz("¿Qué expresa «ausgerechnet» en «Ausgerechnet heute regnet es»?", ["Fastidio o sorpresa por la coincidencia", "Un cálculo exacto", "Una duda", "Alegría"], "Fastidio o sorpresa por la coincidencia", "= justo hoy, de todos los días."),
    { kind: "build", es: "Visto desde la pura estadística, no es tan raro", answer: "Rein statistisch gesehen ist das gar nicht so selten", extra: ["sehen", "Reine", "oft"] },
    { kind: "write", es: "Decí que la vida muchas veces depende de pequeñeces.", references: ["Das Leben hängt oft an Kleinigkeiten", "Oft hängt das Leben an Kleinigkeiten"] },
    { kind: "dictation", de: "Wir sehen Muster, wo gar keine sind", es: "Vemos patrones donde no los hay" },
    { kind: "speak", de: "Ausgerechnet dort traf ich meinen alten Lehrer", es: "Justo ahí me encontré con mi antiguo profesor" },
  ], "El mismo cumpleaños", "Dos desconocidos en una cena", [
    ["f", "Anna", "Sie haben auch am dritten Mai Geburtstag? Das ist Schicksal!", "¿Usted también cumple el tres de mayo? ¡Es el destino!"],
    ["m", "Herr Said", "Rein statistisch gesehen ist das bei dreißig Gästen fast normal.", "Visto desde la pura estadística, con treinta invitados es casi normal."],
    ["f", "Anna", "Sind Sie zufällig Mathematiker?", "¿Por casualidad es matemático?"],
    ["m", "Herr Said", "Ja. Und Single. Das eine erklärt angeblich das andere.", "Sí. Y soltero. Supuestamente, una cosa explica la otra."],
  ], [
    ch("¿Qué tienen en común?", ["El día de cumpleaños", "La profesión", "La ciudad", "El apellido"], "«auch am dritten Mai Geburtstag»"),
    ch("¿Cómo interpreta él la coincidencia?", ["Como algo estadísticamente normal", "Como destino", "Como una mentira", "Como mala suerte"], "«bei dreißig Gästen fast normal»"),
    tf("Herr Said se ríe un poco de sí mismo.", true, "«Das eine erklärt angeblich das andere»"),
  ]),
  "perfektion-b2": practice("el perfeccionismo", "Repasar exigencia y errores con situaciones nuevas.", [
    pcz("Vor ___ Freude hat sie geweint.", "Lloró de tanta alegría.", ["lauter", "laut", "leiser", "allem"], "lauter", "«vor lauter»."),
    pcz("Er weiß, wie man ___ Kindern umgeht.", "Sabe cómo tratar con chicos.", ["mit", "von", "an", "für"], "mit", "«umgehen mit»."),
    pcz("Die Schule stellt hohe Ansprüche ___ die Eltern.", "La escuela les exige mucho a los padres.", ["an", "auf", "für", "von"], "an", "«Ansprüche stellen an»."),
    qz("¿Qué recomendación encaja para alguien que corrige todo cinco veces?", ["Gut genug ist meistens wirklich gut genug.", "Verbessern Sie es noch einmal.", "Fehler darf man nie machen.", "Stellen Sie höhere Ansprüche."], "Gut genug ist meistens wirklich gut genug.", "Aceptar lo suficiente."),
    { kind: "build", es: "De los errores, como es sabido, se aprende más que de nada", answer: "Aus Fehlern lernt man bekanntlich am meisten", extra: ["Fehler", "mehr", "unbekannt"] },
    { kind: "write", es: "Decí que te cuesta manejar las críticas.", references: ["Ich kann schlecht mit Kritik umgehen", "Ich kann mit Kritik schlecht umgehen"] },
    { kind: "dictation", de: "Erst kleine Schwächen machen Menschen sympathisch", es: "Son las pequeñas debilidades las que hacen simpática a la gente" },
    { kind: "speak", de: "Ich stelle zu hohe Ansprüche an mich selbst", es: "Me exijo demasiado" },
  ], "La pregunta clásica", "Una entrevista de trabajo", [
    ["f", "Frau Lenz", "Und was ist Ihre größte Schwäche?", "¿Y cuál es su mayor debilidad?"],
    ["m", "Pablo", "Ich stelle zu hohe Ansprüche an mich selbst.", "Me exijo demasiado a mí mismo."],
    ["f", "Frau Lenz", "Das sagen heute alle. Noch eine?", "Hoy todos dicen eso. ¿Alguna otra?"],
    ["m", "Pablo", "Ich habe die Antwort auswendig gelernt.", "Me aprendí la respuesta de memoria."],
    ["f", "Frau Lenz", "Endlich mal etwas Ehrliches!", "¡Por fin algo sincero!"],
  ], [
    ch("¿Por qué no convence la primera respuesta?", ["Es un lugar común", "Es una mentira grave", "No se entiende", "Es muy larga"], "«Das sagen heute alle»"),
    ch("¿Qué valora la entrevistadora?", ["La sinceridad", "La memoria", "La perfección", "La experiencia"], "«Endlich mal etwas Ehrliches!»"),
    tf("Pablo improvisó la primera respuesta.", false, "«auswendig gelernt»"),
  ]),
};

const L: Record<string, Lesson> = {
  "sammeln-b2": listening("una entrevista a una coleccionista", "Seguir una entrevista larga sobre una colección rara.", "En la radio", "Un periodista y una coleccionista", [
    ["m", "Herr Said", "Frau Beck, Sie sammeln Einkaufszettel fremder Leute. Warum?", "Señora Beck, usted colecciona listas de compras ajenas. ¿Por qué?"],
    ["f", "Frau Beck", "Weil sie ehrlicher sind als jedes Tagebuch.", "Porque son más sinceras que cualquier diario íntimo."],
    ["m", "Herr Said", "Wie hat das angefangen?", "¿Cómo empezó?"],
    ["f", "Frau Beck", "Mit einem Zettel im Einkaufswagen. Darauf stand: «Milch, Brot, Scheidungsanwalt.»", "Con un papelito en un changuito. Decía: «Leche, pan, abogado de divorcios»."],
    ["m", "Herr Said", "Das ist ja ein halber Roman! Wie viele haben Sie heute?", "¡Es media novela! ¿Cuántas tiene hoy?"],
    ["f", "Frau Beck", "Was mit einem Stück begann, füllt heute neun Ordner.", "Lo que empezó con una pieza hoy llena nueve carpetas."],
    ["m", "Herr Said", "Könnten Sie sich davon trennen?", "¿Se podría desprender de ellas?"],
    ["f", "Frau Beck", "Nur sehr ungern. Der ideelle Wert übersteigt den materiellen, und der liegt bei null.", "Muy a disgusto. El valor afectivo supera al material, que es cero."],
    ["m", "Herr Said", "Gibt es einen Zettel, der Ihnen noch fehlt?", "¿Hay alguna lista que todavía le falte?"],
    ["f", "Frau Beck", "Ja, die Fortsetzung. Ich wüsste gern, wie die Scheidung ausging.", "Sí, la continuación. Me gustaría saber cómo terminó el divorcio."],
    ["m", "Herr Said", "Vielleicht hört uns die Person gerade zu.", "Quizás esa persona nos esté escuchando."],
    ["f", "Frau Beck", "Dann melden Sie sich bitte! Und die Milch war hoffentlich im Angebot.", "¡Entonces comuníquese, por favor! Y ojalá la leche haya estado en oferta."],
  ], [
    ch("¿Qué colecciona Frau Beck?", ["Listas de compras ajenas", "Diarios íntimos", "Recetas", "Cartas de amor"], "«Einkaufszettel fremder Leute»"),
    ch("¿Qué tenía de especial la primera?", ["Mencionaba un abogado de divorcios", "Era muy antigua", "Estaba en verso", "Era de un famoso"], "«Milch, Brot, Scheidungsanwalt»"),
    ch("¿Cuánto ocupa hoy la colección?", ["Nueve carpetas", "Tres cuartos", "Un armario", "Una caja"], "«neun Ordner»"),
    ch("¿Qué quisiera saber?", ["Cómo terminó el divorcio", "Cuánto vale la colección", "Quién inventó las listas", "Dónde comprar leche"], "«wie die Scheidung ausging»"),
    tf("La colección vale mucho dinero.", false, "«der liegt bei null»"),
    tf("Le costaría deshacerse de ella.", true, "«Nur sehr ungern»"),
  ]),
  "geruechte-b2": listening("una investigadora de rumores", "Seguir una entrevista larga sobre cómo se difunden.", "En un podcast", "Un periodista y una socióloga", [
    ["m", "Herr Neumann", "Frau Lenz, warum verbreiten sich Gerüchte so schnell?", "Señora Lenz, ¿por qué se difunden tan rápido los rumores?"],
    ["f", "Frau Lenz", "Weil man mit ihnen etwas zu bieten hat. Wer etwas weiß, ist interessant.", "Porque con ellos uno tiene algo que ofrecer. Quien sabe algo es interesante."],
    ["m", "Herr Neumann", "Und warum verändern sie sich dabei?", "¿Y por qué cambian en el camino?"],
    ["f", "Frau Lenz", "Mit jeder Weitergabe lässt man das Langweilige weg.", "Cada vez que se cuenta, se deja afuera lo aburrido."],
    ["m", "Herr Neumann", "Kann man ein Gerücht überhaupt stoppen?", "¿Se puede frenar un rumor?"],
    ["f", "Frau Lenz", "Schwer. Wer laut dementiert, macht es oft erst bekannt.", "Es difícil. Quien desmiente a los gritos muchas veces recién ahí lo hace conocido."],
    ["m", "Herr Neumann", "Was raten Sie also den Betroffenen?", "¿Qué les aconseja entonces a los afectados?"],
    ["f", "Frau Lenz", "Früh, kurz und mit Beweisen antworten. Und dann schweigen.", "Contestar temprano, breve y con pruebas. Y después callarse."],
    ["m", "Herr Neumann", "Waren Sie selbst schon einmal betroffen?", "¿Alguna vez le tocó a usted misma?"],
    ["f", "Frau Lenz", "Ich soll meine Doktorarbeit abgeschrieben haben. An der Geschichte ist kein Wort wahr.", "Dicen que copié mi tesis doctoral. De esa historia no es cierta ni una palabra."],
    ["m", "Herr Neumann", "Das hatte ich noch gar nicht gehört.", "Eso no lo había oído."],
    ["f", "Frau Lenz", "Sehen Sie? Jetzt habe ich es selbst bekannt gemacht.", "¿Ve? Ahora lo hice conocido yo misma."],
  ], [
    ch("¿Por qué la gente cuenta rumores?", ["Para resultar interesante", "Por maldad", "Por aburrimiento", "Por dinero"], "«Wer etwas weiß, ist interessant»"),
    ch("¿Qué se pierde al contarlo de nuevo?", ["Lo aburrido", "Lo gracioso", "Lo falso", "Los nombres"], "«lässt man das Langweilige weg»"),
    ch("¿Qué aconseja a los afectados?", ["Responder temprano y breve", "No decir nada nunca", "Hacer juicio", "Desmentir todos los días"], "«Früh, kurz und mit Beweisen»"),
    ch("¿Qué error comete ella misma?", ["Difunde un rumor sobre sí misma", "Ataca al periodista", "Se niega a contestar", "Confiesa un plagio"], "«Jetzt habe ich es selbst bekannt gemacht»"),
    tf("Desmentir a los gritos siempre ayuda.", false, "«macht es oft erst bekannt»"),
    tf("El periodista ya conocía el rumor.", false, "«Das hatte ich noch gar nicht gehört»"),
  ]),
  "zufall-b2": listening("un debate sobre el azar", "Seguir una charla larga entre dos posturas.", "En la radio", "Una empresaria y un matemático", [
    ["f", "Frau Aydin", "Ich habe meine Firma mit harter Arbeit aufgebaut, nicht mit Glück.", "Construí mi empresa con trabajo duro, no con suerte."],
    ["m", "Herr Roth", "Beides schließt sich nicht aus. Wie haben Sie angefangen?", "Una cosa no excluye la otra. ¿Cómo empezó?"],
    ["f", "Frau Aydin", "In einem Flugzeug. Neben mir saß mein späterer Partner.", "En un avión. A mi lado estaba sentado mi futuro socio."],
    ["m", "Herr Roth", "Und warum saßen Sie dort?", "¿Y por qué estaba sentada ahí?"],
    ["f", "Frau Aydin", "Mein Platz war doppelt vergeben. Man hat mich umgesetzt.", "Mi asiento estaba asignado dos veces. Me cambiaron de lugar."],
    ["m", "Herr Roth", "Hätte der Computer keinen Fehler gemacht, gäbe es also Ihre Firma nicht.", "O sea que si la computadora no se hubiera equivocado, su empresa no existiría."],
    ["f", "Frau Aydin", "Dann hätte ich eben jemand anderen kennengelernt!", "¡Entonces habría conocido a otra persona!"],
    ["m", "Herr Roth", "Vielleicht. Vieles verdanken wir schlicht dem Glück. Das nimmt Ihnen nichts weg.", "Quizás. Mucho se lo debemos simplemente a la suerte. Eso no le quita nada."],
    ["f", "Frau Aydin", "Doch. Es klingt, als hätte jeder es geschafft.", "Sí que me quita. Suena como si cualquiera lo hubiera logrado."],
    ["m", "Herr Roth", "Nein. Viele hatten Glück und haben es nicht bemerkt. Sie schon.", "No. Muchos tuvieron suerte y no se dieron cuenta. Usted sí."],
    ["f", "Frau Aydin", "Das klingt schon besser. Fliegen Sie eigentlich oft?", "Eso ya suena mejor. ¿Usted vuela seguido?"],
    ["m", "Herr Roth", "Nie. Ich kenne die Statistik, aber ich habe trotzdem Angst.", "Nunca. Conozco la estadística, pero igual tengo miedo."],
  ], [
    ch("¿Dónde conoció Frau Aydin a su socio?", ["En un avión", "En un tren", "En la universidad", "En una fiesta"], "«In einem Flugzeug»"),
    ch("¿Por qué estaban sentados juntos?", ["Por un error en la asignación", "Se conocían", "Ella lo pidió", "El avión estaba vacío"], "«Mein Platz war doppelt vergeben»"),
    ch("¿Cuál es el mérito de ella, según él?", ["Notar la oportunidad", "Tener contactos", "Trabajar de noche", "Saber matemática"], "«haben es nicht bemerkt. Sie schon»"),
    ch("¿Qué contradicción admite Herr Roth?", ["Teme volar aunque sabe que es seguro", "Cree en el destino", "Odia las matemáticas", "Nunca trabajó"], "«Ich kenne die Statistik, aber …»"),
    tf("Al principio, ella rechaza la idea de la suerte.", true, "«nicht mit Glück»"),
    tf("Él afirma que cualquiera lo habría logrado.", false, "«Nein. Viele hatten Glück …»"),
  ]),
  "perfektion-b2": listening("un pianista y sus errores", "Seguir una entrevista larga con un músico.", "En la radio", "Una periodista y un pianista", [
    ["f", "Anna", "Herr Said, Sie gelten als Perfektionist. Stimmt das?", "Señor Said, tiene fama de perfeccionista. ¿Es cierto?"],
    ["m", "Herr Said", "Früher ja. Ich habe zu hohe Ansprüche an mich selbst gestellt.", "Antes, sí. Me exigía demasiado a mí mismo."],
    ["f", "Anna", "Was hat sich geändert?", "¿Qué cambió?"],
    ["m", "Herr Said", "Ein Konzert in Wien. Mitten im Stück fiel der Strom aus.", "Un concierto en Viena. En plena obra se cortó la luz."],
    ["f", "Anna", "Und Sie haben aufgehört?", "¿Y dejó de tocar?"],
    ["m", "Herr Said", "Nein, im Dunkeln weitergespielt. Mit mindestens dreißig falschen Tönen.", "No, seguí tocando a oscuras. Con por lo menos treinta notas falsas."],
    ["f", "Anna", "Das muss furchtbar gewesen sein.", "Tiene que haber sido terrible."],
    ["m", "Herr Said", "Für mich ja. Aber das Publikum hat geweint und stand zehn Minuten lang.", "Para mí, sí. Pero el público lloró y estuvo de pie diez minutos."],
    ["f", "Anna", "Was haben Sie daraus gelernt?", "¿Qué aprendió de eso?"],
    ["m", "Herr Said", "Dass Fehler niemanden stören, solange man etwas zu sagen hat.", "Que los errores no le molestan a nadie mientras uno tenga algo que decir."],
    ["f", "Anna", "Spielen Sie seitdem gelassener?", "¿Desde entonces toca más relajado?"],
    ["m", "Herr Said", "Ja. Ich übe nur noch neun Stunden am Tag.", "Sí. Practico solo nueve horas por día."],
  ], [
    ch("¿Qué pasó en Viena?", ["Se cortó la luz", "Se rompió el piano", "Se enfermó", "Nadie fue"], "«fiel der Strom aus»"),
    ch("¿Qué hizo él?", ["Siguió tocando a oscuras", "Se fue", "Esperó la luz", "Cantó"], "«im Dunkeln weitergespielt»"),
    ch("¿Cómo reaccionó el público?", ["Con enorme emoción", "Con silbidos", "Se fue", "Con risas"], "«hat geweint und stand zehn Minuten lang»"),
    ch("¿Por qué es irónico el final?", ["Nueve horas siguen siendo muchísimo", "Ya no toca", "Cambió de instrumento", "Practica poco"], "«nur noch neun Stunden am Tag»"),
    tf("Tocó sin ningún error.", false, "«mindestens dreißig falschen Tönen»"),
    tf("Cree que los errores arruinan todo.", false, "«Fehler niemanden stören»"),
  ]),
};

const T: Record<string, Lesson> = {
  "sammeln-b2": thema("palabras de coleccionistas", "🏺", "Sumar palabras sobre colecciones.", ["Estas palabras aparecen en ferias y subastas."], ["Colecciones."], [
    w("das Einzelstück", "la pieza única", "💠", "Das Einzelstück entpuppte sich als Kopie.", "La pieza única resultó ser una copia."),
    w("der Sammler", "el coleccionista", "🧐", "Der Sammler zahlte jeden geforderten Preis.", "El coleccionista pagó todos los precios que le pidieron."),
    w("die Sammelleidenschaft", "la pasión por coleccionar", "🔥", "Die Sammelleidenschaft hat ihn die Ehe gekostet.", "La pasión por coleccionar le costó el matrimonio."),
  ], [
    cz("Das ___ entpuppte sich als Kopie.", "La pieza única resultó ser una copia.", ["Einzelstück", "Frühstück", "Grundstück", "Einzelzimmer"], "Einzelstück", "Existe una sola."),
    cz("Der ___ zahlte jeden geforderten Preis.", "El coleccionista pagó todos los precios que le pidieron.", ["Sammler", "Bettler", "Sänger", "Händler"], "Sammler", "Persona que junta."),
    { kind: "build", es: "La pasión por coleccionar le costó el matrimonio", answer: "Die Sammelleidenschaft hat ihn die Ehe gekostet", extra: ["ihm", "ist", "kosten"] },
    { kind: "write", es: "Decí que la pieza única resultó ser una copia.", references: ["Das Einzelstück entpuppte sich als Kopie", "Das Einzelstück stellte sich als Kopie heraus"] },
    { kind: "dictation", de: "Der Sammler zahlte jeden geforderten Preis", es: "El coleccionista pagó todos los precios que le pidieron" },
  ], "Auténtico", "Una clienta y un vendedor de feria", [
    ["f", "Lea", "Ist diese Vase wirklich ein Einzelstück?", "¿Este florero es de verdad una pieza única?"],
    ["m", "Herr Roth", "Garantiert! Es gibt sie nur ein einziges Mal.", "¡Garantizado! Hay una sola."],
    ["f", "Lea", "Und die drei daneben?", "¿Y los tres de al lado?"],
    ["m", "Herr Roth", "Auch jede ein Einzelstück. Vier zum Preis von drei.", "También cada uno es una pieza única. Cuatro al precio de tres."],
  ], [
    ch("¿Qué afirma el vendedor?", ["Que el florero es único", "Que es barato", "Que es antiguo", "Que es suyo"], "«nur ein einziges Mal»"),
    ch("¿Qué lo contradice?", ["Hay tres iguales al lado", "Tiene una etiqueta", "Está roto", "Es de plástico"], "«Und die drei daneben?»"),
    tf("El florero es realmente único.", false, "Hay cuatro."),
  ]),
  "geruechte-b2": thema("palabras de rumores", "🫖", "Sumar palabras sobre lo que se dice.", ["Estas palabras aparecen cuando circula un rumor."], ["Rumores."], [
    w("die Gerüchteküche", "la fábrica de rumores", "🍳", "Die Gerüchteküche brodelt seit der Sitzung.", "La fábrica de rumores está a full desde la reunión."),
    w("das Getuschel", "el cuchicheo", "🤫", "Das Getuschel verstummte, als er hereinkam.", "El cuchicheo se apagó cuando entró él."),
    w("das Hörensagen", "lo que se oye decir", "👂", "Das Hörensagen zählt vor Gericht nicht.", "Lo que se sabe de oídas no cuenta ante un tribunal."),
  ], [
    cz("Das ___ verstummte, als er hereinkam.", "El cuchicheo se apagó cuando entró él.", ["Getuschel", "Geschirr", "Gemüse", "Gebirge"], "Getuschel", "Hablar en voz baja de alguien."),
    cz("Die ___ brodelt seit der Sitzung.", "La fábrica de rumores está a full desde la reunión.", ["Gerüchteküche", "Einbauküche", "Großküche", "Kochplatte"], "Gerüchteküche", "«Gerücht» + «Küche»."),
    { kind: "build", es: "Lo que se sabe de oídas no cuenta ante un tribunal", answer: "Das Hörensagen zählt vor Gericht nicht", extra: ["zahlt", "Gesicht", "für"] },
    { kind: "write", es: "Decí que el cuchicheo se apagó cuando entró él.", references: ["Das Getuschel verstummte, als er hereinkam", "Als er hereinkam, verstummte das Getuschel"] },
    { kind: "dictation", de: "Die Gerüchteküche brodelt seit der Sitzung", es: "La fábrica de rumores está a full desde la reunión" },
  ], "Ante la jueza", "Una jueza y un testigo", [
    ["f", "Frau Lenz", "Haben Sie den Diebstahl selbst gesehen?", "¿Vio usted mismo el robo?"],
    ["m", "Herr Neumann", "Nein, mein Friseur hat es von seinem Cousin.", "No, mi peluquero lo sabe por su primo."],
    ["f", "Frau Lenz", "Das Hörensagen zählt vor Gericht nicht.", "Lo que se sabe de oídas no cuenta ante un tribunal."],
    ["m", "Herr Neumann", "Schade. Der Cousin war nämlich der Dieb.", "Qué lástima. Porque el primo era el ladrón."],
  ], [
    ch("¿De dónde tiene la información el testigo?", ["De su peluquero", "La vio él mismo", "Del diario", "De la policía"], "«mein Friseur hat es von seinem Cousin»"),
    ch("¿Quién era el ladrón?", ["El primo del peluquero", "El testigo", "El peluquero", "No se sabe"], "«Der Cousin war nämlich der Dieb»"),
    tf("La jueza acepta el testimonio tal cual.", false, "«zählt vor Gericht nicht»"),
  ]),
  "zufall-b2": thema("palabras del azar", "🎰", "Sumar palabras sobre suerte y destino.", ["Estas palabras aparecen cuando algo coincide."], ["Azar."], [
    w("der Pechvogel", "el que tiene mala suerte", "🌧️", "Der Pechvogel hat sogar beim Trostpreis verloren.", "El de la mala suerte perdió hasta en el premio consuelo."),
    w("die Fügung", "el designio del destino", "✨", "Die Fügung wollte es, dass beide Züge ausfielen.", "El destino quiso que se cancelaran los dos trenes."),
    w("die Verkettung", "la concatenación", "🔗", "Die Verkettung unglücklicher Umstände begann mit einer Banane.", "La cadena de circunstancias desafortunadas empezó con una banana."),
  ], [
    cz("Der ___ hat sogar beim Trostpreis verloren.", "El de la mala suerte perdió hasta en el premio consuelo.", ["Pechvogel", "Zugvogel", "Vogelkäfig", "Hauptgewinn"], "Pechvogel", "«Pech» = mala suerte."),
    cz("Die ___ unglücklicher Umstände begann mit einer Banane.", "La cadena de circunstancias desafortunadas empezó con una banana.", ["Verkettung", "Verspätung", "Verpackung", "Verletzung"], "Verkettung", "«Kette» = cadena."),
    { kind: "build", es: "El destino quiso que se cancelaran los dos trenes", answer: "Die Fügung wollte es, dass beide Züge ausfielen", extra: ["Zug", "ausfallen", "will"] },
    { kind: "write", es: "Decí que el de la mala suerte perdió hasta en el premio consuelo.", references: ["Der Pechvogel hat sogar beim Trostpreis verloren", "Der Pechvogel verlor sogar beim Trostpreis"] },
    { kind: "dictation", de: "Die Verkettung unglücklicher Umstände begann mit einer Banane", es: "La cadena de circunstancias desafortunadas empezó con una banana" },
  ], "La carta al seguro", "Un cliente y una empleada del seguro", [
    ["f", "Frau Aydin", "Wie ist das Klavier in den Pool gekommen?", "¿Cómo llegó el piano a la pileta?"],
    ["m", "Tom", "Durch eine Verkettung unglücklicher Umstände.", "Por una cadena de circunstancias desafortunadas."],
    ["f", "Frau Aydin", "Geht es etwas genauer?", "¿Puede ser un poco más preciso?"],
    ["m", "Tom", "Banane, Treppe, mein Schwager.", "Banana, escalera, mi cuñado."],
  ], [
    ch("¿Dónde terminó el piano?", ["En la pileta", "En la calle", "En el jardín", "En el techo"], "«in den Pool gekommen»"),
    ch("¿Qué pide la empleada?", ["Más precisión", "Una foto", "Dinero", "Un testigo"], "«Geht es etwas genauer?»"),
    tf("La segunda explicación es muy detallada.", false, "Son tres palabras sueltas."),
  ]),
  "perfektion-b2": thema("palabras de la perfección", "💎", "Sumar palabras sobre exigencia.", ["Estas palabras aparecen cuando nada es suficiente."], ["Perfección."], [
    w("der Feinschliff", "el toque final", "🪚", "Der Feinschliff dauerte länger als der Entwurf.", "El toque final llevó más tiempo que el borrador."),
    w("der Schönheitsfehler", "el defecto estético", "🔍", "Der Schönheitsfehler fällt nur dem Künstler auf.", "El defecto solo lo nota el artista."),
    w("die Messlatte", "la vara", "📏", "Die Messlatte liegt inzwischen unerreichbar hoch.", "La vara está ahora inalcanzablemente alta."),
  ], [
    cz("Der ___ fällt nur dem Künstler auf.", "El defecto solo lo nota el artista.", ["Schönheitsfehler", "Tippfehler", "Schönheitssalon", "Rechenfehler"], "Schönheitsfehler", "Una falla pequeña, solo a la vista."),
    cz("Die ___ liegt inzwischen unerreichbar hoch.", "La vara está ahora inalcanzablemente alta.", ["Messlatte", "Matratze", "Bettdecke", "Haltestelle"], "Messlatte", "Lo que hay que alcanzar."),
    { kind: "build", es: "El toque final llevó más tiempo que el borrador", answer: "Der Feinschliff dauerte länger als der Entwurf", extra: ["wie", "lang", "Die"] },
    { kind: "write", es: "Decí que el defecto solo lo nota el artista.", references: ["Der Schönheitsfehler fällt nur dem Künstler auf", "Nur dem Künstler fällt der Schönheitsfehler auf"] },
    { kind: "dictation", de: "Die Messlatte liegt inzwischen unerreichbar hoch", es: "La vara está ahora inalcanzablemente alta" },
  ], "El cuadro torcido", "Una pintora y un amigo", [
    ["m", "Max", "Das Bild ist fantastisch, Eva!", "¡El cuadro es fantástico, Eva!"],
    ["f", "Eva", "Siehst du den Schönheitsfehler nicht? Unten links!", "¿No ves el defecto? ¡Abajo a la izquierda!"],
    ["m", "Max", "Nein. Ich sehe nur ein wunderbares Bild.", "No. Solo veo un cuadro maravilloso."],
    ["f", "Eva", "Genau. Es sollte ein Selbstporträt werden.", "Exacto. Iba a ser un autorretrato."],
  ], [
    ch("¿Qué piensa Max del cuadro?", ["Que es fantástico", "Que está torcido", "Que es caro", "Que es triste"], "«Das Bild ist fantastisch»"),
    ch("¿Qué quería pintar Eva?", ["Un autorretrato", "Un paisaje", "A Max", "Flores"], "«ein Selbstporträt»"),
    tf("Max reconoce a Eva en el cuadro.", false, "Ve solo «ein wunderbares Bild»."),
  ]),
};

const F = {
  "sammeln-b2": { prompt: "Escribí un texto: ¿por qué coleccionan cosas las personas? Contá un caso (tuyo o ajeno), hablá del valor afectivo y del límite con acumular.", focus: ["Was mit … begann, …", "Der ideelle Wert … / sich trennen von", "Die Grenze zwischen … und … ist fließend"], minSentences: 7 },
  "geruechte-b2": { prompt: "Contá cómo nació y creció un rumor (real o inventado): qué se decía, cómo cambió, qué era cierto y qué habría que hacer frente a los rumores.", focus: ["Es wird gemunkelt, dass …", "… soll … haben", "weder … noch / An … ist kein Wort wahr"], minSentences: 7 },
  "zufall-b2": { prompt: "¿Azar o destino? Contá una casualidad que haya cambiado algo en tu vida, imaginá cómo habría sido sin ella y da tu opinión.", focus: ["Hätte ich …, wäre …", "Ausgerechnet …", "verdanken / rein statistisch gesehen"], minSentences: 7 },
  "perfektion-b2": { prompt: "Escribí un artículo breve sobre el perfeccionismo: ventajas, riesgos, un ejemplo y qué le recomendarías a alguien que nunca termina nada.", focus: ["zu hohe Ansprüche an sich stellen", "Vor lauter …", "Aus Fehlern … / mit Kritik umgehen"], minSentences: 7 },
};

export const PACK_LEBEN_68: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
