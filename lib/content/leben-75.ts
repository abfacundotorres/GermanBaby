// B1: olvidos, prestar cosas, un hobby raro, intercambio de casas.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("vergesslich-b1", "Me olvido de todo", "🧠", "B1", "Hablar de olvidos, trucos y disculpas.", [
    lesson("b1-vg-name", "¿Cómo te llamabas?", "Disculparte por un olvido y dar consejos.", "📝", [
      v("Es liegt mir auf der Zunge.", "Lo tengo en la punta de la lengua.", "👅", "Es liegt mir auf der Zunge. Irgendwas mit M.", "Lo tengo en la punta de la lengua. Algo con M."),
      v("Ich habe unsere Verabredung völlig vergessen.", "Me olvidé por completo de nuestro encuentro.", "🤦", "Ich habe unsere Verabredung völlig vergessen. Sitzt du noch im Café?", "Me olvidé por completo de nuestro encuentro. ¿Seguís en el café?"),
      v("Namen kann ich mir einfach nicht merken.", "Los nombres no me los puedo acordar de ninguna manera.", "📛", "Namen kann ich mir einfach nicht merken. Gesichter auch nicht.", "Los nombres no me los puedo acordar de ninguna manera. Las caras tampoco.", "«sich etwas merken»: dativo."),
      v("Erinner mich bitte daran, dass ich Milch kaufe!", "¡Haceme acordar de comprar leche, por favor!", "🥛", "Erinner mich bitte daran, dass ich Milch kaufe! Und daran, dass ich dich darum gebeten habe.", "¡Haceme acordar de comprar leche, por favor! Y de que te lo pedí."),
      v("Wozu bin ich eigentlich in die Küche gegangen?", "¿Y para qué vine a la cocina?", "🚪", "Wozu bin ich eigentlich in die Küche gegangen? Egal, hier ist Kuchen.", "¿Y para qué vine a la cocina? No importa, acá hay torta."),
      v("Seitdem schreibe ich mir alles auf.", "Desde entonces me anoto todo.", "🗒️", "Seitdem schreibe ich mir alles auf. Jetzt suche ich den Zettel.", "Desde entonces me anoto todo. Ahora busco el papelito."),
    ], [
      cz("Es liegt mir auf ___ Zunge.", "Lo tengo en la punta de la lengua.", ["der", "die", "den", "das"], "der", "Dónde: dativo femenino."),
      cz("Namen kann ich ___ einfach nicht merken.", "Los nombres no me los puedo acordar de ninguna manera.", ["mir", "mich", "sich", "ich"], "mir", "«sich etwas merken»: dativo."),
      cz("Erinner mich bitte ___, dass ich Milch kaufe!", "¡Haceme acordar de comprar leche, por favor!", ["daran", "darauf", "dafür", "damit"], "daran", "«erinnern an» → «daran, dass»."),
      cz("Seitdem schreibe ich mir alles ___.", "Desde entonces me anoto todo.", ["auf", "an", "ab", "ein"], "auf", "«aufschreiben» = anotar."),
      { kind: "build", es: "Me olvidé por completo de nuestro encuentro", answer: "Ich habe unsere Verabredung völlig vergessen", extra: ["bin", "unser", "vergesse"] },
      { kind: "write", es: "Decí que lo tenés en la punta de la lengua.", references: ["Es liegt mir auf der Zunge", "Das liegt mir auf der Zunge"] },
      { kind: "dictation", de: "Wozu bin ich eigentlich in die Küche gegangen", es: "¿Y para qué vine a la cocina?" },
      { kind: "speak", de: "Namen kann ich mir einfach nicht merken", es: "Los nombres no me los puedo acordar de ninguna manera" },
    ], "La presentación", "Dos personas en una fiesta", [
      ["m", "Tom", "Schön, dich wiederzusehen! Du bist … es liegt mir auf der Zunge.", "¡Qué lindo verte de nuevo! Vos sos… lo tengo en la punta de la lengua."],
      ["f", "Lea", "Ein Tipp: Es beginnt mit L.", "Una pista: empieza con L."],
      ["m", "Tom", "Laura! Nein, Linda! Namen kann ich mir einfach nicht merken.", "¡Laura! ¡No, Linda! Los nombres no me los puedo acordar de ninguna manera."],
      ["f", "Lea", "Tom, wir waren zwei Jahre zusammen.", "Tom, fuimos pareja dos años."],
      ["m", "Tom", "Stimmt! Du bist die mit dem Hund!", "¡Es cierto! ¡Sos la del perro!"],
    ], [
      ch("¿De dónde conoce Tom a Lea?", ["Fueron pareja", "Son colegas", "Son vecinos", "De la escuela"], "«wir waren zwei Jahre zusammen»"),
      ch("¿Con qué letra empieza el nombre?", ["Con L", "Con M", "Con T", "Con D"], "«Es beginnt mit L»"),
      tf("Al final Tom dice bien el nombre.", false, "«die mit dem Hund»"),
    ], ["«sich erinnern an» = acordarse; «sich merken» = retener; «vergessen» = olvidar."], []),
  ], "Sos amigo/a del usuario en Alemania y muy olvidadizo/a. Tuteás (du). Te olvidaste de una cita; te disculpás, contás otros olvidos y le preguntás qué trucos usa para acordarse.", "Oh nein! Waren wir gestern verabredet? Es tut mir so leid!", "¡Ay, no! ¿Teníamos que vernos ayer? ¡Lo siento mucho!"),

  unit("leihen-b1", "¿Me lo prestás?", "🔨", "B1", "Pedir prestado, reclamar y poner condiciones.", [
    lesson("b1-le-bohrer", "El taladro del vecino", "Pedir algo con cortesía y reclamarlo sin pelear.", "🪛", [
      v("Könntest du mir deine Bohrmaschine leihen?", "¿Me podrías prestar tu taladro?", "🔨", "Könntest du mir deine Bohrmaschine leihen? Nur bis Sonntag.", "¿Me podrías prestar tu taladro? Solo hasta el domingo."),
      v("Du bekommst sie spätestens am Sonntag zurück.", "Te la devuelvo a más tardar el domingo.", "📅", "Du bekommst sie spätestens am Sonntag zurück. An welchem Sonntag, sage ich nicht.", "Te la devuelvo a más tardar el domingo. Qué domingo, no lo digo."),
      v("Ich verleihe nur ungern meine Bücher.", "No me gusta mucho prestar mis libros.", "📚", "Ich verleihe nur ungern meine Bücher. Das letzte kam mit Kaffeeflecken zurück.", "No me gusta mucho prestar mis libros. El último volvió con manchas de café."),
      v("Du schuldest mir noch zwanzig Euro.", "Todavía me debés veinte euros.", "💶", "Du schuldest mir noch zwanzig Euro. Seit dem Konzert, falls du dich erinnerst.", "Todavía me debés veinte euros. Desde el recital, si te acordás."),
      v("Bei Geld hört die Freundschaft auf.", "Con la plata se termina la amistad.", "✂️", "Bei Geld hört die Freundschaft auf. Deshalb frage ich lieber dich, wir sind nur Kollegen.", "Con la plata se termina la amistad. Por eso prefiero pedirte a vos, que somos solo colegas."),
      v("Leider ist mir der Griff abgebrochen.", "Lamentablemente, se me rompió la manija.", "😬", "Leider ist mir der Griff abgebrochen. Ich kaufe dir natürlich einen neuen.", "Lamentablemente, se me rompió la manija. Por supuesto, te compro otra."),
    ], [
      cz("Könntest du ___ deine Bohrmaschine leihen?", "¿Me podrías prestar tu taladro?", ["mir", "mich", "ich", "mein"], "mir", "«jemandem etwas leihen»."),
      cz("Du ___ mir noch zwanzig Euro.", "Todavía me debés veinte euros.", ["schuldest", "schulde", "schuldet", "schulden"], "schuldest", "du → -est."),
      cz("___ Geld hört die Freundschaft auf.", "Con la plata se termina la amistad.", ["Bei", "Von", "Zu", "Aus"], "Bei", "«bei» = tratándose de."),
      cz("Leider ___ mir der Griff abgebrochen.", "Lamentablemente, se me rompió la manija.", ["ist", "hat", "wird", "bin"], "ist", "Algo se rompe solo: «sein»."),
      { kind: "build", es: "No me gusta mucho prestar mis libros", answer: "Ich verleihe nur ungern meine Bücher", extra: ["leihe", "gern", "mein"] },
      { kind: "write", es: "Pedile a un amigo que te preste el taladro.", references: ["Könntest du mir deine Bohrmaschine leihen", "Kannst du mir deine Bohrmaschine leihen"] },
      { kind: "dictation", de: "Du bekommst sie spätestens am Sonntag zurück", es: "Te la devuelvo a más tardar el domingo" },
      { kind: "speak", de: "Du schuldest mir noch zwanzig Euro", es: "Todavía me debés veinte euros" },
    ], "De ida y vuelta", "Dos vecinos en la puerta", [
      ["m", "Jan", "Könntest du mir deine Bohrmaschine leihen?", "¿Me podrías prestar tu taladro?"],
      ["f", "Eva", "Die hast du doch schon seit März!", "¡Si lo tenés desde marzo!"],
      ["m", "Jan", "Ach, das ist deine? Ich habe sie Max geliehen.", "Ah, ¿ese es el tuyo? Se lo presté a Max."],
      ["f", "Eva", "Und Max?", "¿Y Max?"],
      ["m", "Jan", "Max sagt, dass er sie dir verkauft hat.", "Max dice que te lo vendió a vos."],
      ["f", "Eva", "Deshalb war sie so billig!", "¡Por eso era tan barato!"],
    ], [
      ch("¿Quién era la dueña original del taladro?", ["Eva", "Jan", "Max", "Nadie"], "«Die hast du doch schon seit März!»"),
      ch("¿Qué hizo Max?", ["Se lo vendió a Eva", "Lo rompió", "Lo perdió", "Se lo regaló a Jan"], "«dass er sie dir verkauft hat»"),
      tf("Eva compró su propio taladro sin saberlo.", true, "«Deshalb war sie so billig!»"),
    ], ["«leihen» sirve para dar y para pedir prestado; «verleihen» solo para dar."], []),
  ], "Sos vecino/a del usuario en Alemania. Tuteás (du). Te pide algo prestado; le ponés condiciones, porque la última vez volvió roto, y acuerdan cuándo lo devuelve.", "Hallo! Du willst dir doch nicht schon wieder etwas leihen?", "¡Hola! ¿No me digas que otra vez querés algo prestado?"),

  unit("hobby-b1", "Un hobby raro", "🚂", "B1", "Explicar una pasión que otros no entienden.", [
    lesson("b1-hb-zug", "Trenes en el sótano", "Contar cómo empezó, cuánto cuesta y qué te da.", "🛤️", [
      v("Dafür gebe ich viel zu viel Geld aus.", "Gasto demasiada plata en eso.", "💸", "Dafür gebe ich viel zu viel Geld aus. Bitte sag es nicht meiner Frau.", "Gasto demasiada plata en eso. Por favor, no se lo digas a mi mujer."),
      v("Beim Basteln vergesse ich die Zeit.", "Haciendo manualidades pierdo la noción del tiempo.", "✂️", "Beim Basteln vergesse ich die Zeit. Und das Abendessen.", "Haciendo manualidades pierdo la noción del tiempo. Y de la cena."),
      v("Andere finden das vielleicht langweilig.", "A otros quizás les parezca aburrido.", "🥱", "Andere finden das vielleicht langweilig. Ich schaue gern Schnecken zu.", "A otros quizás les parezca aburrido. A mí me gusta mirar caracoles."),
      v("Mich fasziniert jedes kleine Detail.", "Me fascina cada pequeño detalle.", "🔎", "Mich fasziniert jedes kleine Detail. Schau, sogar der Schaffner hat einen Schnurrbart!", "Me fascina cada pequeño detalle. ¡Mirá, hasta el guarda tiene bigote!"),
      v("Angefangen hat alles mit einem Geschenk.", "Todo empezó con un regalo.", "🎁", "Angefangen hat alles mit einem Geschenk. Mein Onkel ist an allem schuld.", "Todo empezó con un regalo. Mi tío tiene la culpa de todo."),
      v("Es muss ja nicht immer nützlich sein.", "No siempre tiene que ser útil.", "🤷", "Es muss ja nicht immer nützlich sein. Hauptsache, es macht glücklich.", "No siempre tiene que ser útil. Lo importante es que haga feliz."),
    ], [
      cz("___ gebe ich viel zu viel Geld aus.", "Gasto demasiada plata en eso.", ["Dafür", "Damit", "Darauf", "Daran"], "Dafür", "«Geld ausgeben für»."),
      cz("Mich ___ jedes kleine Detail.", "Me fascina cada pequeño detalle.", ["fasziniert", "faszinieren", "fasziniere", "faszinierst"], "fasziniert", "Sujeto: «jedes Detail»."),
      cz("Angefangen hat alles mit ___ Geschenk.", "Todo empezó con un regalo.", ["einem", "ein", "einen", "einer"], "einem", "«mit» + dativo neutro."),
      cz("___ Basteln vergesse ich die Zeit.", "Haciendo manualidades pierdo la noción del tiempo.", ["Beim", "Zum", "Vom", "Im"], "Beim", "«beim» + infinitivo."),
      { kind: "build", es: "No siempre tiene que ser útil", answer: "Es muss ja nicht immer nützlich sein", extra: ["nie", "müssen", "ist"] },
      { kind: "write", es: "Decí que a otros quizás les parezca aburrido.", references: ["Andere finden das vielleicht langweilig", "Vielleicht finden andere das langweilig"] },
      { kind: "dictation", de: "Dafür gebe ich viel zu viel Geld aus", es: "Gasto demasiada plata en eso" },
      { kind: "speak", de: "Angefangen hat alles mit einem Geschenk", es: "Todo empezó con un regalo" },
    ], "Puntual como siempre", "Un aficionado muestra su sótano", [
      ["m", "Herr Roth", "Willkommen! Dreihundert Meter Schienen, zwölf Bahnhöfe.", "¡Bienvenida! Trescientos metros de vías, doce estaciones."],
      ["f", "Anna", "Unglaublich! Und warum fährt nichts?", "¡Increíble! ¿Y por qué no anda nada?"],
      ["m", "Herr Roth", "Der Zug hat zwanzig Minuten Verspätung.", "El tren tiene veinte minutos de demora."],
      ["f", "Anna", "In Ihrem eigenen Keller?", "¿En su propio sótano?"],
      ["m", "Herr Roth", "Mich fasziniert eben jedes kleine Detail.", "Es que me fascina cada pequeño detalle."],
    ], [
      ch("¿Cuál es el hobby de Herr Roth?", ["Los trenes en miniatura", "Los caracoles", "La cocina", "La jardinería"], "«Dreihundert Meter Schienen, zwölf Bahnhöfe»"),
      ch("¿Por qué no anda el tren?", ["Imita hasta las demoras", "No hay luz", "Está roto", "Lo vendió"], "«jedes kleine Detail»"),
      tf("El tren sale puntual.", false, "«zwanzig Minuten Verspätung»"),
    ], ["«ausgeben» = gastar; «sparen» = ahorrar; «kosten» = costar."], []),
  ], "Sos periodista de una revista de tiempo libre alemana. Tratás de usted. Entrevistás al usuario sobre su hobby más raro: cómo empezó, cuánto tiempo y plata le lleva y qué dice su familia.", "Guten Tag! Ich habe gehört, Sie haben ein ungewöhnliches Hobby?", "¡Buen día! Me contaron que tiene un hobby poco común, ¿no?"),

  unit("haustausch-b1", "Cambiamos de casa", "🏘️", "B1", "Organizar un intercambio de casas para vacaciones.", [
    lesson("b1-ht-schluessel", "Mi casa por la tuya", "Explicar reglas, aparatos y pequeños problemas.", "🔑", [
      v("Der Schlüssel liegt unter der Matte.", "La llave está abajo del felpudo.", "🗝️", "Der Schlüssel liegt unter der Matte. Das weiß leider die ganze Straße.", "La llave está abajo del felpudo. Lamentablemente, lo sabe toda la cuadra."),
      v("Fühlt euch wie zu Hause!", "¡Siéntanse como en su casa!", "🛋️", "Fühlt euch wie zu Hause! Aber zieht bitte die Schuhe aus.", "¡Siéntanse como en su casa! Pero sáquense los zapatos, por favor."),
      v("Bedient euch ruhig aus dem Kühlschrank!", "¡Sírvanse tranquilos de la heladera!", "🧊", "Bedient euch ruhig aus dem Kühlschrank! Nur der Käse links gehört meiner Tochter.", "¡Sírvanse tranquilos de la heladera! Solo el queso de la izquierda es de mi hija."),
      v("Die Heizung muss man zweimal einschalten.", "La calefacción hay que prenderla dos veces.", "♨️", "Die Heizung muss man zweimal einschalten. Beim ersten Mal seufzt sie nur.", "La calefacción hay que prenderla dos veces. La primera vez solo suspira."),
      v("Habt ihr den Ersatzschlüssel gefunden?", "¿Encontraron la llave de repuesto?", "🔑", "Habt ihr den Ersatzschlüssel gefunden? Er hängt hinter dem Bild.", "¿Encontraron la llave de repuesto? Está colgada atrás del cuadro."),
      v("Wir haben alles so verlassen, wie es war.", "Dejamos todo como estaba.", "🧹", "Wir haben alles so verlassen, wie es war. Nur die Katze ist jetzt dicker.", "Dejamos todo como estaba. Solo que la gata está más gorda."),
    ], [
      cz("Der Schlüssel liegt unter ___ Matte.", "La llave está abajo del felpudo.", ["der", "die", "den", "das"], "der", "Dónde: dativo femenino."),
      cz("Bedient ___ ruhig aus dem Kühlschrank!", "¡Sírvanse tranquilos de la heladera!", ["euch", "sich", "ihr", "uns"], "euch", "Imperativo de «ihr»: euch."),
      cz("Die Heizung muss ___ zweimal einschalten.", "La calefacción hay que prenderla dos veces.", ["man", "sich", "es", "ihr"], "man", "Impersonal."),
      cz("Fühlt euch ___ zu Hause!", "¡Siéntanse como en su casa!", ["wie", "als", "so", "bei"], "wie", "Comparación."),
      { kind: "build", es: "Dejamos todo como estaba", answer: "Wir haben alles so verlassen, wie es war", extra: ["sind", "als", "ist"] },
      { kind: "write", es: "Preguntales si encontraron la llave de repuesto.", references: ["Habt ihr den Ersatzschlüssel gefunden", "Habt ihr den Ersatzschlüssel schon gefunden"] },
      { kind: "dictation", de: "Die Heizung muss man zweimal einschalten", es: "La calefacción hay que prenderla dos veces" },
      { kind: "speak", de: "Bedient euch ruhig aus dem Kühlschrank", es: "¡Sírvanse tranquilos de la heladera!" },
    ], "Casa equivocada", "Dos familias intercambian casas", [
      ["m", "Pablo", "Hallo Lea! Wir sind in eurem Haus. Es ist wunderschön!", "¡Hola, Lea! Estamos en su casa. ¡Es hermosa!"],
      ["f", "Lea", "Wie schön! Fühlt euch wie zu Hause!", "¡Qué lindo! ¡Siéntanse como en su casa!"],
      ["m", "Pablo", "Danke! Und der Pool ist fantastisch.", "¡Gracias! Y la pileta es fantástica."],
      ["f", "Lea", "Wir haben keinen Pool.", "Nosotros no tenemos pileta."],
      ["m", "Pablo", "Aha. Und wer ist dann der Mann im Bademantel?", "Ajá. ¿Y entonces quién es el hombre de la bata?"],
    ], [
      ch("¿Qué descubre Pablo?", ["Que está en la casa equivocada", "Que no hay agua", "Que falta la llave", "Que Lea volvió"], "«Wir haben keinen Pool»"),
      ch("¿Quién es seguramente el hombre de la bata?", ["El dueño", "El marido de Lea", "Un ladrón", "El cartero"], "Es su casa."),
      tf("La casa de Lea tiene pileta.", false, "«Wir haben keinen Pool»"),
    ], ["Imperativo de «ihr»: verbo + -t, sin pronombre: «Kommt!», «Bedient euch!»."], []),
  ], "Hacés un intercambio de casas con el usuario para las vacaciones. Tuteás (du). Le explicás tu casa en Alemania (llave, gato, basura, calefacción) y le preguntás por la suya.", "Hallo! Noch zwei Wochen, dann tauschen wir! Erzähl mal, wie ist euer Haus?", "¡Hola! Dos semanas más y cambiamos. Contame, ¿cómo es la casa de ustedes?"),
];

const R: Record<string, Lesson> = {
  "vergesslich-b1": reading("Der Knoten im Taschentuch", "Leer sobre un hombre y sus trucos para recordar.", [], [], "Herr Neumanns System",
    ["Herr Neumann konnte sich nichts merken. Deshalb machte er für jede wichtige Sache einen Knoten in sein Taschentuch. Am Montag waren es drei, am Freitag elf. Leider wusste er nie, wozu die Knoten eigentlich da waren. «Es liegt mir auf der Zunge», sagte er zu seiner Frau. Sie hatte an diesem Morgen besonders lange auf etwas gewartet.", "Dann schrieb er sich alles auf Zettel. Die Zettel legte er an sichere Orte, die er sofort vergaß. Seine Tochter schenkte ihm ein Handy mit Kalender. Es klingelte am nächsten Tag um acht: «Hochzeitstag!» Herr Neumann erschrak, lief los und kaufte Rosen. Seine Frau weinte vor Freude. «Daran hast du gedacht!» Am Abend klingelte das Handy wieder. Seine Tochter hatte noch etwas eingetragen: «Gern geschehen, Papa.»"],
    ["El señor Neumann no podía acordarse de nada. Por eso, para cada cosa importante, hacía un nudo en el pañuelo. El lunes eran tres; el viernes, once. Lamentablemente, nunca sabía para qué estaban los nudos. «Lo tengo en la punta de la lengua», le dijo a su mujer. Ella, esa mañana, había esperado algo durante un rato muy largo.", "Entonces se anotó todo en papelitos. Los papelitos los ponía en lugares seguros, que olvidaba enseguida. Su hija le regaló un celular con calendario. Al día siguiente sonó a las ocho: «¡Aniversario de casamiento!». El señor Neumann se asustó, salió corriendo y compró rosas. Su mujer lloró de alegría. «¡Te acordaste!». A la noche el celular volvió a sonar. Su hija había anotado algo más: «De nada, papá»."],
    [ch("¿Por qué no funcionaban los nudos?", ["No sabía qué significaban", "Se desataban", "Perdía el pañuelo", "Eran pocos"], "«wusste er nie, wozu die Knoten eigentlich da waren»"),
     ch("¿Qué olvidaba con los papelitos?", ["Dónde los ponía", "Escribirlos", "Leerlos en voz alta", "Tirarlos"], "«an sichere Orte, die er sofort vergaß»"),
     ch("¿Quién lo salvó?", ["Su hija", "Su mujer", "Un vecino", "Nadie"], "«Gern geschehen, Papa»"),
     tf("El viernes tenía once nudos.", true, "«am Freitag elf»"),
     tf("Se acordó solo del aniversario.", false, "Lo avisó el celular."),
     tf("Le compró rosas a su mujer.", true, "«kaufte Rosen»")]),
  "leihen-b1": reading("Die Leiter im Dorf", "Leer sobre una escalera que da la vuelta al pueblo.", [], [], "Eine Leiter auf Reisen",
    ["Frau Beck verlieh nur ungern ihre Sachen. Aber Herr Said fragte so höflich, dass sie ihm im April ihre Leiter gab. «Sie bekommen sie spätestens am Sonntag zurück», versprach er. Am Sonntag kam er ohne Leiter. Er hatte sie dem Bäcker geliehen, und der Bäcker dem Lehrer.", "Frau Beck ging durch das ganze Dorf. Überall war die Leiter schon gewesen. Der Lehrer hatte damit eine Katze gerettet, die Feuerwehr eine Lampe repariert. Beim Pfarrer war leider ein Griff abgebrochen, aber der Tischler hatte ihn neu gemacht. Im Oktober stand die Leiter wieder vor ihrer Tür, frisch gestrichen, mit einem Kuchen und elf Unterschriften. Frau Beck war gerührt. Am Montag klopfte sie bei Herrn Said. «Könnten Sie mir vielleicht einen Rasenmäher leihen?»"],
    ["A la señora Beck no le gustaba mucho prestar sus cosas. Pero el señor Said se lo pidió con tanta cortesía que en abril le dio su escalera. «Se la devuelvo a más tardar el domingo», prometió él. El domingo vino sin la escalera. Se la había prestado al panadero, y el panadero al maestro.", "La señora Beck recorrió todo el pueblo. La escalera ya había pasado por todas partes. Con ella, el maestro había salvado a un gato; los bomberos habían arreglado una lámpara. En lo del pastor, por desgracia, se había roto una manija, pero el carpintero la había hecho de nuevo. En octubre la escalera estaba otra vez delante de su puerta, recién pintada, con una torta y once firmas. La señora Beck se emocionó. El lunes golpeó en lo del señor Said. «¿Me podría prestar quizás una cortadora de pasto?»."],
    [ch("¿Qué prestó Frau Beck?", ["Una escalera", "Una cortadora de pasto", "Un taladro", "Un libro"], "«ihm im April ihre Leiter gab»"),
     ch("¿Quién arregló la manija?", ["El carpintero", "El pastor", "Herr Said", "Frau Beck"], "«der Tischler hatte ihn neu gemacht»"),
     ch("¿Qué cambió en Frau Beck al final?", ["Ahora ella pide prestado", "No presta nunca más", "Se mudó", "Se enojó con todos"], "«Könnten Sie mir vielleicht …?»"),
     tf("Herr Said devolvió la escalera el domingo.", false, "«kam er ohne Leiter»"),
     tf("La escalera volvió en mejor estado.", true, "«frisch gestrichen»"),
     tf("Con la escalera salvaron a un gato.", true, "«eine Katze gerettet»")]),
  "hobby-b1": reading("Der Mann, der Wolken sammelt", "Leer sobre un aficionado que mira el cielo.", [], [], "Viertausend Fotos",
    ["Angefangen hat alles mit einem Geschenk: Zu seinem zehnten Geburtstag bekam Max eine Kamera. Sein erstes Foto zeigte eine Wolke, die wie ein Schaf aussah. Heute hat er viertausend Wolkenfotos. Er gibt kaum Geld dafür aus, nur Zeit. «Andere finden das vielleicht langweilig», sagt er. «Aber keine Wolke kommt zweimal.»", "Seine Kollegen lachten immer über ihn. Im Juni machte die Firma ein großes Gartenfest, und der Himmel war fast blau. Max schaute nach oben. «In zwanzig Minuten kommt ein Gewitter», sagte er ruhig. Niemand glaubte ihm. Max ging allein ins Haus und nahm vorsichtshalber den Kuchen mit. Zwanzig Minuten später standen achtzig nasse Leute vor der Tür. Seitdem fragt ihn sogar der Chef nach dem Wetter. Es muss ja nicht immer nützlich sein, sagt Max. Aber manchmal ist es das."],
    ["Todo empezó con un regalo: cuando cumplió diez años, a Max le dieron una cámara. Su primera foto mostraba una nube que parecía una oveja. Hoy tiene cuatro mil fotos de nubes. Casi no gasta plata en eso, solo tiempo. «A otros quizás les parezca aburrido», dice. «Pero ninguna nube viene dos veces».", "Sus colegas siempre se reían de él. En junio la empresa hizo una gran fiesta en el jardín, y el cielo estaba casi azul. Max miró para arriba. «En veinte minutos viene una tormenta», dijo tranquilo. Nadie le creyó. Max entró solo a la casa y, por las dudas, se llevó la torta. Veinte minutos después había ochenta personas mojadas delante de la puerta. Desde entonces, hasta el jefe le pregunta por el tiempo. No siempre tiene que ser útil, dice Max. Pero a veces lo es."],
    [ch("¿Cómo empezó el hobby de Max?", ["Con una cámara de regalo", "En la escuela", "Con un libro", "Por su trabajo"], "«bekam Max eine Kamera»"),
     ch("¿Qué predijo en la fiesta?", ["Una tormenta", "Nieve", "Sol todo el día", "Viento"], "«kommt ein Gewitter»"),
     ch("¿Qué salvó Max de la lluvia?", ["La torta", "Al jefe", "La cámara", "Las sillas"], "«nahm vorsichtshalber den Kuchen mit»"),
     tf("Gasta mucha plata en su hobby.", false, "«kaum Geld dafür»"),
     tf("Los colegas le creyeron enseguida.", false, "«Niemand glaubte ihm»"),
     tf("Ahora el jefe le pregunta por el tiempo.", true, "«fragt ihn sogar der Chef»")]),
  "haustausch-b1": reading("Zwei Zettel", "Leer sobre dos familias que se conocen por sus casas.", [], [], "Bremen gegen Sevilla",
    ["Familie Lenz aus Bremen tauschte im August ihr Haus mit einer Familie aus Sevilla. Gesehen hatten sie sich nie. «Der Schlüssel liegt unter der Matte. Fühlt euch wie zu Hause!», stand auf dem Zettel in Sevilla. In Bremen lag auch ein Zettel. Er hatte vier Seiten und erklärte vor allem den Müll.", "Nach zwei Wochen fuhren beide nach Hause. Bei Familie Lenz standen die Möbel im Garten, weil man dort abends schöner sitzt. Der Nachbar, mit dem sie seit neun Jahren nicht sprachen, winkte fröhlich und brachte Wein. In Sevilla dagegen waren alle Gewürze nach dem Alphabet sortiert, und der Wasserhahn tropfte zum ersten Mal seit Jahren nicht mehr. Beide Familien wollten sich beschweren. Dann überlegten sie kurz. Die Möbel stehen immer noch im Garten."],
    ["En agosto, la familia Lenz, de Bremen, cambió su casa con una familia de Sevilla. Nunca se habían visto. «La llave está abajo del felpudo. ¡Siéntanse como en su casa!», decía el papelito en Sevilla. En Bremen también había un papelito. Tenía cuatro páginas y explicaba sobre todo la basura.", "A las dos semanas, las dos volvieron a casa. En lo de los Lenz, los muebles estaban en el jardín, porque ahí de noche se está mejor. El vecino, con el que no se hablaban hacía nueve años, saludó contento con la mano y trajo vino. En Sevilla, en cambio, todas las especias estaban ordenadas alfabéticamente, y la canilla, por primera vez en años, ya no goteaba. Las dos familias se querían quejar. Después lo pensaron un poco. Los muebles siguen en el jardín."],
    [ch("¿Qué explicaba sobre todo el papel de Bremen?", ["La basura", "La llave", "La pileta", "El vino"], "«erklärte vor allem den Müll»"),
     ch("¿Qué cambió en la casa de Bremen?", ["Los muebles estaban en el jardín", "Faltaba el gato", "Estaba pintada", "No había luz"], "«standen die Möbel im Garten»"),
     ch("¿Qué arreglaron los Lenz en Sevilla?", ["La canilla", "La puerta", "El techo", "El auto"], "«der Wasserhahn tropfte … nicht mehr»"),
     tf("Las familias eran viejas amigas.", false, "«Gesehen hatten sie sich nie»"),
     tf("El vecino de Bremen seguía enojado.", false, "«winkte fröhlich und brachte Wein»"),
     tf("Los Lenz devolvieron los muebles a su lugar.", false, "«stehen immer noch im Garten»")]),
};

const P: Record<string, Lesson> = {
  "vergesslich-b1": practice("olvidos", "Repasar memoria y recordatorios con situaciones nuevas.", [
    pcz("Kannst du ___ diese Nummer merken?", "¿Te podés acordar de este número?", ["dir", "dich", "sich", "du"], "dir", "Dativo: dir."),
    pcz("Ich erinnere mich ___, dass es regnete.", "Me acuerdo de que llovía.", ["daran", "darauf", "dafür", "damit"], "daran", "«sich erinnern an»."),
    pcz("___ brauchst du so viel Papier?", "¿Para qué necesitás tanto papel?", ["Wozu", "Woher", "Worüber", "Wohin"], "Wozu", "Finalidad: para qué."),
    qz("Sabés la palabra, pero no te sale. ¿Qué decís?", ["Es liegt mir auf der Zunge.", "Ich schreibe es mir auf.", "Ich habe es nie gewusst.", "Erinner mich daran!"], "Es liegt mir auf der Zunge.", "En la punta de la lengua."),
    { kind: "build", es: "Desde entonces me anoto todo", answer: "Seitdem schreibe ich mir alles auf", extra: ["mich", "Seit", "an"] },
    { kind: "write", es: "Decí que te olvidaste por completo de la cita que tenían.", references: ["Ich habe unsere Verabredung völlig vergessen", "Ich habe unsere Verabredung ganz vergessen"] },
    { kind: "dictation", de: "Es liegt mir auf der Zunge", es: "Lo tengo en la punta de la lengua" },
    { kind: "speak", de: "Erinner mich bitte daran, dass ich Milch kaufe", es: "¡Haceme acordar de comprar leche, por favor!" },
  ], "El auto perdido", "Una pareja en un estacionamiento", [
    ["f", "Eva", "Tom, wo haben wir das Auto geparkt?", "Tom, ¿dónde estacionamos el auto?"],
    ["m", "Tom", "Ich habe es mir aufgeschrieben! Warte …", "¡Me lo anoté! Esperá…"],
    ["f", "Eva", "Und? Was steht auf dem Zettel?", "¿Y? ¿Qué dice el papelito?"],
    ["m", "Tom", "«Neben dem roten Bus.»", "«Al lado del colectivo rojo»."],
    ["f", "Eva", "Der Bus ist weg, Tom.", "El colectivo se fue, Tom."],
  ], [
    ch("¿Qué buscan?", ["El auto", "Un colectivo", "La salida", "Una lapicera"], "«wo haben wir das Auto geparkt?»"),
    ch("¿Por qué no sirve la nota?", ["El colectivo ya no está", "Está borrada", "Es de otro día", "Está en otro idioma"], "«Der Bus ist weg»"),
    tf("Tom se había anotado algo.", true, "«Ich habe es mir aufgeschrieben!»"),
  ]),
  "leihen-b1": practice("préstamos", "Repasar pedidos y reclamos con situaciones nuevas.", [
    pcz("Kann ich ___ dein Fahrrad leihen?", "¿Te puedo pedir prestada la bici?", ["mir", "mich", "ich", "mein"], "mir", "«sich etwas leihen»."),
    pcz("Ihr ___ uns noch eine Erklärung.", "Todavía nos deben una explicación.", ["schuldet", "schulden", "schulde", "schuldest"], "schuldet", "ihr → -et."),
    pcz("Der Ast ___ im Sturm abgebrochen.", "La rama se rompió en la tormenta.", ["ist", "hat", "wird", "sind"], "ist", "Se rompió sola: «sein»."),
    qz("Tu amigo no te devuelve la plata. ¿Cómo se lo recordás con amabilidad?", ["Du, du schuldest mir noch zwanzig Euro.", "Gib sofort mein Geld her!", "Behalt das Geld einfach.", "Ich leihe dir noch zwanzig."], "Du, du schuldest mir noch zwanzig Euro.", "Directo pero amable."),
    { kind: "build", es: "Con la plata se termina la amistad", answer: "Bei Geld hört die Freundschaft auf", extra: ["Mit", "hören", "der"] },
    { kind: "write", es: "Decí que no te gusta mucho prestar tus libros.", references: ["Ich verleihe nur ungern meine Bücher", "Ich verleihe meine Bücher nur ungern"] },
    { kind: "dictation", de: "Leider ist mir der Griff abgebrochen", es: "Lamentablemente, se me rompió la manija" },
    { kind: "speak", de: "Könntest du mir deine Bohrmaschine leihen", es: "¿Me podrías prestar tu taladro?" },
  ], "Un huevo prestado", "Dos vecinos en la escalera", [
    ["f", "Frau Aydin", "Herr Roth, könnten Sie mir ein Ei leihen?", "Señor Roth, ¿me podría prestar un huevo?"],
    ["m", "Herr Roth", "Leihen? Bekomme ich es denn zurück?", "¿Prestar? ¿Y me lo devuelve?"],
    ["f", "Frau Aydin", "Ja, spätestens am Sonntag. Als Kuchen.", "Sí, a más tardar el domingo. En forma de torta."],
    ["m", "Herr Roth", "Dann nehmen Sie doch gleich zehn!", "¡Entonces llévese diez directamente!"],
  ], [
    ch("¿Qué pide Frau Aydin?", ["Un huevo", "Un libro", "Azúcar", "Una torta"], "«ein Ei leihen»"),
    ch("¿Por qué Herr Roth le da más?", ["Quiere más torta", "Le sobran", "Están viejos", "Es generoso por Navidad"], "«Als Kuchen» → «gleich zehn!»"),
    tf("Le va a devolver el mismo huevo.", false, "«Als Kuchen»"),
  ]),
  "hobby-b1": practice("pasiones raras", "Repasar gustos y gastos con situaciones nuevas.", [
    pcz("Wofür ___ du dein Geld aus?", "¿En qué gastás tu plata?", ["gibst", "gebt", "gebe", "gib"], "gibst", "du gibst … aus."),
    pcz("Die alten Karten ___ ihn schon immer.", "Los mapas viejos lo fascinan desde siempre.", ["faszinieren", "fasziniert", "fasziniere", "faszinierst"], "faszinieren", "Sujeto plural."),
    pcz("___ Stricken höre ich gern Krimis.", "Tejiendo me gusta escuchar policiales.", ["Beim", "Zum", "Vom", "Im"], "Beim", "«beim» + infinitivo."),
    qz("Alguien pregunta para qué sirve tu hobby. ¿Cómo lo defendés?", ["Es muss ja nicht immer nützlich sein.", "Das ist mir zu teuer.", "Ich habe keine Zeit.", "Andere finden das langweilig."], "Es muss ja nicht immer nützlich sein.", "No todo tiene que servir."),
    { kind: "build", es: "Me fascina cada pequeño detalle", answer: "Mich fasziniert jedes kleine Detail", extra: ["Ich", "jeder", "kleines"] },
    { kind: "write", es: "Contá que todo empezó con un regalo.", references: ["Angefangen hat alles mit einem Geschenk", "Alles hat mit einem Geschenk angefangen"] },
    { kind: "dictation", de: "Beim Basteln vergesse ich die Zeit", es: "Haciendo manualidades pierdo la noción del tiempo" },
    { kind: "speak", de: "Andere finden das vielleicht langweilig", es: "A otros quizás les parezca aburrido" },
  ], "El club de los caracoles", "Una visitante y el presidente del club", [
    ["m", "Herr Neumann", "Willkommen beim Schneckenrennen!", "¡Bienvenida a la carrera de caracoles!"],
    ["f", "Lea", "Danke! Wann geht es los?", "¡Gracias! ¿Cuándo empieza?"],
    ["m", "Herr Neumann", "Es läuft schon seit gestern Abend.", "Está en marcha desde anoche."],
    ["f", "Lea", "Und wer ist vorne?", "¿Y quién va primero?"],
    ["m", "Herr Neumann", "Berta. Aber sie schläft gerade.", "Berta. Pero ahora duerme."],
  ], [
    ch("¿Qué compite ahí?", ["Caracoles", "Trenes", "Perros", "Bicicletas"], "«Schneckenrennen»"),
    ch("¿Desde cuándo corre la carrera?", ["Desde anoche", "Desde hoy", "Desde el lunes", "Todavía no empezó"], "«schon seit gestern Abend»"),
    tf("La que va primera está durmiendo.", true, "«sie schläft gerade»"),
  ]),
  "haustausch-b1": practice("casas ajenas", "Repasar instrucciones para huéspedes con situaciones nuevas.", [
    pcz("Setzt ___ doch!", "¡Pero siéntense!", ["euch", "sich", "ihr", "uns"], "euch", "Imperativo de «ihr»."),
    pcz("Er benimmt sich ___ ein Kind.", "Se porta como un nene.", ["wie", "als", "so", "bei"], "wie", "Comparación."),
    pcz("Hier darf ___ nicht parken.", "Acá no se puede estacionar.", ["man", "sich", "es", "ihr"], "man", "Impersonal."),
    qz("Llegan huéspedes a tu casa. ¿Qué les decís?", ["Fühlt euch wie zu Hause!", "Wann fahrt ihr wieder?", "Das ist nicht euer Haus!", "Wir haben alles verlassen."], "Fühlt euch wie zu Hause!", "Bienvenida cálida."),
    { kind: "build", es: "La llave está abajo del felpudo", answer: "Der Schlüssel liegt unter der Matte", extra: ["die", "legt", "auf"] },
    { kind: "write", es: "Decí que la calefacción hay que prenderla dos veces.", references: ["Die Heizung muss man zweimal einschalten", "Man muss die Heizung zweimal einschalten"] },
    { kind: "dictation", de: "Wir haben alles so verlassen, wie es war", es: "Dejamos todo como estaba" },
    { kind: "speak", de: "Fühlt euch wie zu Hause", es: "¡Siéntanse como en su casa!" },
  ], "La gata exigente", "Una dueña de casa y un huésped por teléfono", [
    ["m", "Max", "Alles ist super hier. Nur eure Katze schaut mich böse an.", "Acá todo genial. Solo que su gata me mira mal."],
    ["f", "Anna", "Sitzt du vielleicht auf dem grünen Sessel?", "¿Estás sentado quizás en el sillón verde?"],
    ["m", "Max", "Ja, warum?", "Sí, ¿por qué?"],
    ["f", "Anna", "Fühl dich wie zu Hause, aber nicht auf ihrem Platz.", "Sentite como en tu casa, pero no en el lugar de ella."],
    ["m", "Max", "Gut. Dann sitze ich auf dem Boden.", "Bueno. Entonces me siento en el piso."],
  ], [
    ch("¿Por qué lo mira mal la gata?", ["Está en su sillón", "Tiene hambre", "No le gusta la música", "Está enferma"], "«nicht auf ihrem Platz»"),
    ch("¿Dónde termina sentado Max?", ["En el piso", "En el sillón", "En la cama", "En el jardín"], "«sitze ich auf dem Boden»"),
    tf("Max está disconforme con toda la casa.", false, "«Alles ist super hier»"),
  ]),
};

const L: Record<string, Lesson> = {
  "vergesslich-b1": listening("un taller de memoria", "Seguir una clase larga con trucos para recordar.", "En un centro cultural", "Una instructora y un alumno", [
    ["f", "Frau Lenz", "Willkommen zum Gedächtniskurs! Wie heißen Sie?", "¡Bienvenido al curso de memoria! ¿Cómo se llama?"],
    ["m", "Herr Said", "Said. Namen kann ich mir einfach nicht merken, außer meinem.", "Said. Los nombres no me los puedo acordar de ninguna manera, salvo el mío."],
    ["f", "Frau Lenz", "Dafür gibt es einen Trick. Machen Sie aus dem Namen ein Bild.", "Para eso hay un truco. Haga del nombre una imagen."],
    ["m", "Herr Said", "Ein Bild? Wie denn?", "¿Una imagen? ¿Cómo?"],
    ["f", "Frau Lenz", "Ich heiße Lenz. Das ist ein altes Wort für Frühling.", "Yo me llamo Lenz. Es una palabra antigua para «primavera»."],
    ["m", "Herr Said", "Ah, dann denke ich an Blumen!", "¡Ah, entonces pienso en flores!"],
    ["f", "Frau Lenz", "Genau. Und schreiben Sie sich wichtige Termine sofort auf.", "Exacto. Y anótese enseguida las citas importantes."],
    ["m", "Herr Said", "Das mache ich. Aber ich verliere immer die Zettel.", "Lo hago. Pero siempre pierdo los papelitos."],
    ["f", "Frau Lenz", "Dann nehmen Sie ein einziges Heft, immer am selben Ort.", "Entonces use un solo cuaderno, siempre en el mismo lugar."],
    ["m", "Herr Said", "Gute Idee. Vielen Dank, Frau … Moment, Blumen …", "Buena idea. Muchas gracias, señora… un momento, flores…"],
    ["f", "Frau Lenz", "Ja?", "¿Sí?"],
    ["m", "Herr Said", "Frau Rose!", "¡Señora Rosa!"],
  ], [
    ch("¿Qué le cuesta recordar a Herr Said?", ["Los nombres", "Los números", "Las caras", "Las calles"], "«Namen kann ich mir einfach nicht merken»"),
    ch("¿Qué truco da Frau Lenz?", ["Convertir el nombre en imagen", "Repetirlo cien veces", "Escribirlo en la mano", "Cantarlo"], "«Machen Sie aus dem Namen ein Bild»"),
    ch("¿Qué significa «Lenz»?", ["Primavera", "Flor", "Rosa", "Invierno"], "«ein altes Wort für Frühling»"),
    ch("¿Qué le recomienda para las notas?", ["Un solo cuaderno en un lugar fijo", "Muchos papelitos", "Un pañuelo", "Nada"], "«ein einziges Heft, immer am selben Ort»"),
    tf("El truco le funciona perfecto.", false, "La llama «Frau Rose»."),
    tf("Herr Said suele perder los papelitos.", true, "«ich verliere immer die Zettel»"),
  ]),
  "leihen-b1": listening("una deuda entre amigos", "Seguir una charla larga sobre dinero prestado.", "En un café", "Dos amigos hablan de una deuda", [
    ["f", "Anna", "Jan, ich muss etwas Unangenehmes ansprechen.", "Jan, tengo que hablar de algo incómodo."],
    ["m", "Jan", "Oje. Was denn?", "Uy. ¿De qué?"],
    ["f", "Anna", "Du schuldest mir noch achtzig Euro. Seit Februar.", "Todavía me debés ochenta euros. Desde febrero."],
    ["m", "Jan", "Achtzig? Ich dachte, es waren fünfzig.", "¿Ochenta? Pensé que eran cincuenta."],
    ["f", "Anna", "Fünfzig für die Karten und dreißig für das Essen.", "Cincuenta por las entradas y treinta por la comida."],
    ["m", "Jan", "Stimmt, das Essen! Tut mir leid. Das ist mir peinlich.", "¡Es cierto, la comida! Perdón. Me da vergüenza."],
    ["f", "Anna", "Schon gut. Ich wollte nur nicht, dass es zwischen uns steht.", "Está bien. Solo no quería que se interpusiera entre nosotros."],
    ["m", "Jan", "Kann ich dir heute vierzig geben und den Rest am Ersten?", "¿Te puedo dar hoy cuarenta y el resto el primero de mes?"],
    ["f", "Anna", "Natürlich. So machen wir es.", "Por supuesto. Hagamos así."],
    ["m", "Jan", "Danke. Darf ich dich dafür auf den Kaffee einladen?", "Gracias. ¿Te puedo invitar el café a cambio?"],
    ["f", "Anna", "Gern!", "¡Dale!"],
    ["m", "Jan", "Super. Äh … kannst du mir fünf Euro leihen?", "Genial. Eh… ¿me prestás cinco euros?"],
  ], [
    ch("¿Cuánto debe Jan en total?", ["80 euros", "50 euros", "30 euros", "40 euros"], "«noch achtzig Euro»"),
    ch("¿De qué se había olvidado?", ["De la comida", "De las entradas", "De la fecha", "De la reunión"], "«Stimmt, das Essen!»"),
    ch("¿Cómo va a pagar?", ["Cuarenta hoy y el resto después", "Todo hoy", "En un año", "No va a pagar"], "«heute vierzig geben und den Rest am Ersten»"),
    ch("¿Qué tiene de gracioso el final?", ["Pide plata para invitar", "Paga con monedas", "Se va sin pagar", "Anna paga todo sin saber"], "«kannst du mir fünf Euro leihen?»"),
    tf("Anna está furiosa.", false, "«Schon gut»"),
    tf("La deuda es de febrero.", true, "«Seit Februar»"),
  ]),
  "hobby-b1": listening("una entrevista sobre un hobby", "Seguir una charla larga con una aficionada.", "En la radio", "Un periodista y una apasionada", [
    ["m", "Herr Roth", "Frau Beck, Sie fotografieren Briefkästen. Warum?", "Señora Beck, usted fotografía buzones. ¿Por qué?"],
    ["f", "Frau Beck", "Mich fasziniert jedes kleine Detail. Jeder erzählt etwas über die Leute.", "Me fascina cada pequeño detalle. Cada uno cuenta algo de la gente."],
    ["m", "Herr Roth", "Wie hat das angefangen?", "¿Cómo empezó?"],
    ["f", "Frau Beck", "Mit einem Urlaub in Irland. Es regnete, und die Museen waren zu.", "Con unas vacaciones en Irlanda. Llovía, y los museos estaban cerrados."],
    ["m", "Herr Roth", "Und wie viele Fotos haben Sie jetzt?", "¿Y cuántas fotos tiene ahora?"],
    ["f", "Frau Beck", "Etwa neunhundert, aus zweiundzwanzig Ländern.", "Unas novecientas, de veintidós países."],
    ["m", "Herr Roth", "Was sagt Ihre Familie dazu?", "¿Qué dice su familia?"],
    ["f", "Frau Beck", "Mein Mann wartet im Auto. Er kennt schon alle Radiosender.", "Mi marido espera en el auto. Ya conoce todas las emisoras."],
    ["m", "Herr Roth", "Geben Sie viel Geld dafür aus?", "¿Gasta mucha plata en eso?"],
    ["f", "Frau Beck", "Nur für die Reisen. Der Briefkasten kostet ja nichts.", "Solo en los viajes. El buzón no cuesta nada."],
    ["m", "Herr Roth", "Und welcher ist Ihr Lieblingsbriefkasten?", "¿Y cuál es su buzón preferido?"],
    ["f", "Frau Beck", "Meiner. Da liegt manchmal Post für mich drin.", "El mío. A veces hay cartas para mí adentro."],
  ], [
    ch("¿Qué fotografía Frau Beck?", ["Buzones", "Museos", "Autos", "Puertas"], "«Sie fotografieren Briefkästen»"),
    ch("¿Dónde empezó el hobby?", ["En Irlanda", "En Alemania", "En España", "En Suiza"], "«Mit einem Urlaub in Irland»"),
    ch("¿Qué hace el marido mientras tanto?", ["Espera en el auto", "Saca fotos también", "Se queda en casa", "Visita museos"], "«Mein Mann wartet im Auto»"),
    ch("¿Cuál es su buzón preferido?", ["El propio", "Uno irlandés", "Uno rojo", "El de su madre"], "«Meiner»"),
    tf("Tiene fotos de más de veinte países.", true, "«aus zweiundzwanzig Ländern»"),
    tf("Aquel día en Irlanda hacía sol.", false, "«Es regnete»"),
  ]),
  "haustausch-b1": listening("los últimos detalles", "Seguir una llamada larga antes de un intercambio.", "Por teléfono", "Dos familias arreglan el cambio de casas", [
    ["m", "Pablo", "Hallo Mia! Am Samstag geht es los. Seid ihr bereit?", "¡Hola, Mia! El sábado empieza. ¿Están listos?"],
    ["f", "Mia", "Fast! Wo finden wir den Schlüssel?", "¡Casi! ¿Dónde encontramos la llave?"],
    ["m", "Pablo", "Bei der Nachbarin, Frau Aydin. Sie ist sehr nett.", "En lo de la vecina, la señora Aydin. Es muy amable."],
    ["f", "Mia", "Gut. Unserer liegt unter der Matte.", "Bien. La nuestra está abajo del felpudo."],
    ["m", "Pablo", "Gibt es bei euch etwas Besonderes?", "¿Hay algo especial en su casa?"],
    ["f", "Mia", "Ja, die Heizung muss man zweimal einschalten.", "Sí, la calefacción hay que prenderla dos veces."],
    ["m", "Pablo", "Kein Problem. Unsere Waschmaschine tanzt, aber sie wäscht.", "Ningún problema. Nuestro lavarropas baila, pero lava."],
    ["f", "Mia", "Sehr lustig. Und wer gießt die Pflanzen?", "Qué gracioso. ¿Y quién riega las plantas?"],
    ["m", "Pablo", "Ihr, bitte, alle zwei Tage. Bedient euch dafür ruhig im Garten!", "Ustedes, por favor, cada dos días. ¡A cambio, sírvanse tranquilos del jardín!"],
    ["f", "Mia", "Was wächst denn da?", "¿Y qué crece ahí?"],
    ["m", "Pablo", "Tomaten, Zitronen und Zucchini. Vor allem Zucchini.", "Tomates, limones y zucchini. Sobre todo zucchini."],
    ["f", "Mia", "Wie viele denn?", "¿Cuántos?"],
  ], [
    ch("¿Dónde está la llave de la casa de Pablo?", ["En lo de la vecina", "Abajo del felpudo", "En el jardín", "En el buzón"], "«Bei der Nachbarin, Frau Aydin»"),
    ch("¿Qué pasa con la calefacción de Mia?", ["Hay que prenderla dos veces", "No anda", "Hace ruido", "Es nueva"], "«muss man zweimal einschalten»"),
    ch("¿Cada cuánto hay que regar?", ["Cada dos días", "Todos los días", "Una vez por semana", "Nunca"], "«alle zwei Tage»"),
    ch("¿Qué hay en gran cantidad en el jardín?", ["Zucchini", "Limones", "Tomates", "Flores"], "«Vor allem Zucchini»"),
    tf("El lavarropas de Pablo no lava.", false, "«aber sie wäscht»"),
    tf("El intercambio empieza el sábado.", true, "«Am Samstag geht es los»"),
  ]),
};

const T: Record<string, Lesson> = {
  "vergesslich-b1": thema("palabras de la memoria", "🪢", "Sumar palabras sobre recordar.", ["Estas palabras aparecen cuando algo se te escapa."], ["Memoria."], [
    w("die Eselsbrücke", "la regla mnemotécnica", "🫏", "Die Eselsbrücke ist länger als das Wort selbst.", "La regla mnemotécnica es más larga que la palabra misma."),
    w("der Merkzettel", "el papelito recordatorio", "📌", "Der Merkzettel klebt am Spiegel im Bad.", "El papelito recordatorio está pegado en el espejo del baño."),
    w("das Namensgedächtnis", "la memoria para los nombres", "📛", "Das Namensgedächtnis meiner Chefin ist unheimlich.", "La memoria para los nombres de mi jefa da miedo."),
  ], [
    cz("Der ___ klebt am Spiegel im Bad.", "El papelito recordatorio está pegado en el espejo del baño.", ["Merkzettel", "Strafzettel", "Schmetterling", "Bademantel"], "Merkzettel", "«merken» + «Zettel»."),
    cz("Die ___ ist länger als das Wort selbst.", "La regla mnemotécnica es más larga que la palabra misma.", ["Eselsbrücke", "Zahnbürste", "Hängebrücke", "Fußgängerzone"], "Eselsbrücke", "Literalmente: puente del burro."),
    { kind: "build", es: "La memoria para los nombres de mi jefa da miedo", answer: "Das Namensgedächtnis meiner Chefin ist unheimlich", extra: ["meine", "Die", "Chef"] },
    { kind: "write", es: "Decí que el papelito recordatorio está pegado en el espejo del baño.", references: ["Der Merkzettel klebt am Spiegel im Bad", "Am Spiegel im Bad klebt der Merkzettel"] },
    { kind: "dictation", de: "Die Eselsbrücke ist länger als das Wort selbst", es: "La regla mnemotécnica es más larga que la palabra misma" },
  ], "La contraseña", "Una hija ayuda a su padre", [
    ["m", "Papa", "Ich habe mein Passwort vergessen. Aber ich habe eine Eselsbrücke!", "Me olvidé la contraseña. ¡Pero tengo una regla mnemotécnica!"],
    ["f", "Lea", "Super. Wie geht sie?", "Genial. ¿Cómo es?"],
    ["m", "Papa", "«Der Hund meiner ersten Lehrerin.»", "«El perro de mi primera maestra»."],
    ["f", "Lea", "Und wie hieß der Hund?", "¿Y cómo se llamaba el perro?"],
    ["m", "Papa", "Dafür brauche ich noch eine Eselsbrücke.", "Para eso necesito otra regla mnemotécnica."],
  ], [
    ch("¿Qué se olvidó el papá?", ["La contraseña", "El nombre de Lea", "La llave", "La hora"], "«Ich habe mein Passwort vergessen»"),
    ch("¿Qué más se olvidó?", ["El nombre del perro", "Dónde está la compu", "La maestra", "La edad"], "«Dafür brauche ich noch eine Eselsbrücke»"),
    tf("El truco resolvió el problema.", false, "Tampoco recuerda el nombre del perro."),
  ]),
  "leihen-b1": thema("palabras de préstamos", "🪙", "Sumar palabras sobre prestar y devolver.", ["Estas palabras aparecen cuando algo no vuelve."], ["Préstamos."], [
    w("der Geizhals", "el tacaño", "🤑", "Der Geizhals zählt sogar die Teebeutel.", "El tacaño cuenta hasta los saquitos de té."),
    w("die Rückgabe", "la devolución", "↩️", "Die Rückgabe ist nur vormittags möglich.", "La devolución solo se puede hacer a la mañana."),
    w("der Schuldschein", "el pagaré", "🧾", "Der Schuldschein steht auf einer Serviette.", "El pagaré está escrito en una servilleta."),
  ], [
    cz("Der ___ zählt sogar die Teebeutel.", "El tacaño cuenta hasta los saquitos de té.", ["Geizhals", "Gasthof", "Reichtum", "Kreislauf"], "Geizhals", "No quiere gastar nada."),
    cz("Die ___ ist nur vormittags möglich.", "La devolución solo se puede hacer a la mañana.", ["Rückgabe", "Rückfahrt", "Aufgabe", "Ausgabe"], "Rückgabe", "«zurückgeben» → sustantivo."),
    { kind: "build", es: "El pagaré está escrito en una servilleta", answer: "Der Schuldschein steht auf einer Serviette", extra: ["eine", "schreibt", "Das"] },
    { kind: "write", es: "Decí que la devolución solo se puede hacer a la mañana.", references: ["Die Rückgabe ist nur vormittags möglich", "Nur vormittags ist die Rückgabe möglich"] },
    { kind: "dictation", de: "Der Geizhals zählt sogar die Teebeutel", es: "El tacaño cuenta hasta los saquitos de té" },
  ], "Generoso", "Dos colegas en la cocina de la oficina", [
    ["f", "Eva", "Max, wer hat die Teebeutel nummeriert?", "Max, ¿quién numeró los saquitos de té?"],
    ["m", "Max", "Ich. Damit keiner fehlt.", "Yo. Para que no falte ninguno."],
    ["f", "Eva", "Du bist ein Geizhals!", "¡Sos un tacaño!"],
    ["m", "Max", "Nein. Du darfst gern einen nehmen, die Nummer sieben. Sie ist schon benutzt.", "No. Podés agarrar uno con gusto, el número siete. Ya está usado."],
  ], [
    ch("¿Qué hizo Max?", ["Numeró los saquitos de té", "Se comió la torta", "Compró café", "Cerró la cocina"], "«wer hat die Teebeutel nummeriert?» – «Ich»"),
    ch("¿Qué le ofrece a Eva?", ["Un saquito usado", "Uno nuevo", "Café", "Nada"], "«Sie ist schon benutzt»"),
    tf("Max demuestra ser generoso.", false, "Ofrece algo usado."),
  ]),
  "hobby-b1": thema("palabras de hobbies", "🧩", "Sumar palabras sobre el tiempo libre.", ["Estas palabras aparecen en sótanos y talleres."], ["Pasatiempos."], [
    w("die Modelleisenbahn", "el tren en miniatura", "🚂", "Die Modelleisenbahn fährt pünktlicher als die echte.", "El tren en miniatura es más puntual que el de verdad."),
    w("die Lupe", "la lupa", "🔍", "Die Lupe liegt neben den Briefmarken.", "La lupa está al lado de las estampillas."),
    w("der Klebstoff", "el pegamento", "🧴", "Der Klebstoff hält besser an meinen Fingern.", "El pegamento pega mejor en mis dedos."),
  ], [
    cz("Die ___ fährt pünktlicher als die echte.", "El tren en miniatura es más puntual que el de verdad.", ["Modelleisenbahn", "Autobahn", "Straßenbahn", "Seilbahn"], "Modelleisenbahn", "Tren chiquito."),
    cz("Der ___ hält besser an meinen Fingern.", "El pegamento pega mejor en mis dedos.", ["Klebstoff", "Treibstoff", "Kunststoff", "Farbstoff"], "Klebstoff", "«kleben» = pegar."),
    { kind: "build", es: "La lupa está al lado de las estampillas", answer: "Die Lupe liegt neben den Briefmarken", extra: ["das", "legt", "Briefkasten"] },
    { kind: "write", es: "Decí que el tren en miniatura es más puntual que el de verdad.", references: ["Die Modelleisenbahn fährt pünktlicher als die echte", "Die Modelleisenbahn ist pünktlicher als die echte"] },
    { kind: "dictation", de: "Der Klebstoff hält besser an meinen Fingern", es: "El pegamento pega mejor en mis dedos" },
  ], "Pegados", "Una pareja arma un barco en miniatura", [
    ["m", "Tom", "Lea, kannst du mir kurz helfen?", "Lea, ¿me podés ayudar un momento?"],
    ["f", "Lea", "Gern. Was soll ich tun?", "Dale. ¿Qué tengo que hacer?"],
    ["m", "Tom", "Zieh mal an meiner Hand. Der Klebstoff ist sehr gut.", "Tirame de la mano. El pegamento es muy bueno."],
    ["f", "Lea", "Tom, du klebst am Tisch!", "¡Tom, estás pegado a la mesa!"],
    ["m", "Tom", "Ja. Und seit drei Stunden brauche ich eine Toilette.", "Sí. Y hace tres horas que necesito un baño."],
  ], [
    ch("¿Qué le pasó a Tom?", ["Se pegó a la mesa", "Se cortó", "Rompió el barco", "Se durmió"], "«du klebst am Tisch!»"),
    ch("¿Desde cuándo está así, por lo menos?", ["Desde hace tres horas", "Desde ayer", "Desde hace un minuto", "Desde hace una semana"], "«seit drei Stunden»"),
    tf("El pegamento es malo.", false, "«Der Klebstoff ist sehr gut»"),
  ]),
  "haustausch-b1": thema("palabras de la casa prestada", "📖", "Sumar palabras sobre huéspedes.", ["Estas palabras aparecen cuando dormís en casa ajena."], ["Huéspedes."], [
    w("das Gästebuch", "el libro de visitas", "📖", "Das Gästebuch enthält drei Zeichnungen und eine Beschwerde.", "El libro de visitas contiene tres dibujos y una queja."),
    w("der Haustausch", "el intercambio de casas", "🔄", "Der Haustausch spart uns das Hotel.", "El intercambio de casas nos ahorra el hotel."),
    w("das Gästebett", "la cama de huéspedes", "🛏️", "Das Gästebett ist härter als der Boden.", "La cama de huéspedes es más dura que el piso."),
  ], [
    cz("Das ___ enthält drei Zeichnungen und eine Beschwerde.", "El libro de visitas contiene tres dibujos y una queja.", ["Gästebuch", "Kochbuch", "Gästezimmer", "Wörterbuch"], "Gästebuch", "Ahí escriben los huéspedes."),
    cz("Das ___ ist härter als der Boden.", "La cama de huéspedes es más dura que el piso.", ["Gästebett", "Bücherregal", "Badezimmer", "Blumenbeet"], "Gästebett", "Ahí duermen las visitas."),
    { kind: "build", es: "El intercambio de casas nos ahorra el hotel", answer: "Der Haustausch spart uns das Hotel", extra: ["wir", "sparen", "dem"] },
    { kind: "write", es: "Decí que la cama de huéspedes es más dura que el piso.", references: ["Das Gästebett ist härter als der Boden", "Das Gästebett ist noch härter als der Boden"] },
    { kind: "dictation", de: "Das Gästebuch enthält drei Zeichnungen und eine Beschwerde", es: "El libro de visitas contiene tres dibujos y una queja" },
  ], "La queja", "Una pareja lee el libro de visitas", [
    ["f", "Mia", "Schau, im Gästebuch steht etwas über uns!", "¡Mirá, en el libro de visitas dice algo de nosotros!"],
    ["m", "Jan", "Etwas Nettes?", "¿Algo lindo?"],
    ["f", "Mia", "«Schönes Haus, aber der Hahn kräht um vier.»", "«Linda casa, pero el gallo canta a las cuatro»."],
    ["m", "Jan", "Wir haben doch gar keinen Hahn!", "¡Pero si no tenemos gallo!"],
    ["f", "Mia", "Das ist dein Wecker, Jan.", "Es tu despertador, Jan."],
  ], [
    ch("¿De qué se quejan los huéspedes?", ["De un gallo a las cuatro", "De la cama", "Del frío", "De la basura"], "«der Hahn kräht um vier»"),
    ch("¿Qué era en realidad?", ["El despertador de Jan", "Un vecino", "La radio", "Un gallo"], "«Das ist dein Wecker, Jan»"),
    tf("Tienen un gallo.", false, "«gar keinen Hahn»"),
  ]),
};

const F = {
  "vergesslich-b1": { prompt: "Te olvidaste del cumpleaños de una persona querida. Escribile: pedí perdón, explicá qué pasó, qué vas a hacer para que no se repita y proponé algo.", focus: ["Ich habe … völlig vergessen", "sich etwas merken / aufschreiben", "daran denken, dass …"], minSentences: 6 },
  "leihen-b1": { prompt: "Contá una vez que prestaste algo (o te prestaron) y salió mal: qué era, qué habían acordado, qué pasó y cómo lo resolvieron.", focus: ["jemandem etwas leihen", "spätestens am …", "… schuldet mir noch …"], minSentences: 6 },
  "hobby-b1": { prompt: "Presentá un hobby poco común (tuyo o inventado) en un foro: cómo empezó, qué hacés exactamente, cuánto cuesta y por qué vale la pena.", focus: ["Angefangen hat alles mit …", "Mich fasziniert …", "Es muss nicht immer …"], minSentences: 6 },
  "haustausch-b1": { prompt: "Escribí una carta para la familia que va a vivir en tu casa durante las vacaciones: bienvenida, llave, tres instrucciones y una recomendación del barrio.", focus: ["Fühlt euch wie zu Hause", "Der Schlüssel …", "muss man … / Bedient euch"], minSentences: 6 },
};

export const PACK_LEBEN_75: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
