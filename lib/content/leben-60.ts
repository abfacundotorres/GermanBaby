// B2: el humor, postergar todo, el agua, la memoria.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("humor-b2", "¿De qué nos podemos reír?", "🤡", "B2", "Discutir los límites del humor y explicar un chiste.", [
    lesson("b2-hu-witz", "Solo era un chiste", "Comentar ironía, tabúes y chistes que caen mal.", "🎙️", [
      v("Über Humor lässt sich bekanntlich streiten.", "Sobre el humor, como es sabido, se puede discutir.", "🗯️", "Über Humor lässt sich bekanntlich streiten. Mein Bruder lacht über alles.", "Sobre el humor, como es sabido, se puede discutir. Mi hermano se ríe de todo."),
      v("Der Witz ging auf Kosten anderer.", "El chiste fue a costa de otros.", "🎯", "Der Witz ging auf Kosten anderer. Deshalb blieb es still im Saal.", "El chiste fue a costa de otros. Por eso hubo silencio en la sala."),
      v("Sie nimmt sich selbst nicht so ernst.", "Ella no se toma tan en serio a sí misma.", "😄", "Sie nimmt sich selbst nicht so ernst. Das macht sie sympathisch.", "Ella no se toma tan en serio a sí misma. Eso la hace simpática."),
      v("Wer den Witz erklären muss, hat schon verloren.", "Quien tiene que explicar el chiste ya perdió.", "📉", "Wer den Witz erklären muss, hat schon verloren. Trotzdem versuche ich es immer.", "Quien tiene que explicar el chiste ya perdió. Igual siempre lo intento."),
      v("Ironie wird im Internet leicht missverstanden.", "La ironía se malinterpreta fácilmente en internet.", "💬", "Ironie wird im Internet leicht missverstanden. Man sieht ja kein Gesicht.", "La ironía se malinterpreta fácilmente en internet. Es que no se ve la cara."),
      v("Lachen hilft, schwere Zeiten zu überstehen.", "Reírse ayuda a superar tiempos difíciles.", "🌈", "Lachen hilft, schwere Zeiten zu überstehen. Das wusste schon mein Großvater.", "Reírse ayuda a superar tiempos difíciles. Ya lo sabía mi abuelo."),
    ], [
      cz("Der Witz ging auf ___ anderer.", "El chiste fue a costa de otros.", ["Kosten", "Preise", "Rechnung", "Grenzen"], "Kosten", "«auf Kosten» + genitivo."),
      cz("Sie nimmt sich ___ nicht so ernst.", "Ella no se toma tan en serio a sí misma.", ["selbst", "allein", "eigen", "gleich"], "selbst", "«sich selbst» = a sí misma."),
      cz("Ironie wird im Internet leicht ___.", "La ironía se malinterpreta fácilmente en internet.", ["missverstanden", "missverstehen", "missversteht", "verstehen"], "missverstanden", "«missverstehen» no lleva ge-."),
      cz("Lachen hilft, schwere Zeiten ___ überstehen.", "Reírse ayuda a superar tiempos difíciles.", ["zu", "um", "für", "beim"], "zu", "Infinitivo con «zu»."),
      { kind: "build", es: "Quien tiene que explicar el chiste ya perdió", answer: "Wer den Witz erklären muss, hat schon verloren", extra: ["dem", "Wenn", "müssen"] },
      { kind: "write", es: "Decí que el chiste fue a costa de otros.", references: ["Der Witz ging auf Kosten anderer", "Dieser Witz ging auf Kosten anderer"] },
      { kind: "dictation", de: "Ironie wird im Internet leicht missverstanden", es: "La ironía se malinterpreta fácilmente en internet" },
      { kind: "speak", de: "Sie nimmt sich selbst nicht so ernst", es: "Ella no se toma tan en serio a sí misma" },
    ], "Después del brindis", "Una pareja vuelve de una fiesta", [
      ["f", "Eva", "Dein Witz über Onkel Karls Glatze war unnötig.", "Tu chiste sobre la pelada del tío Karl estuvo de más."],
      ["m", "Tom", "Über Humor lässt sich bekanntlich streiten. Er hat doch gelacht!", "Sobre el humor, como es sabido, se puede discutir. ¡Si él se rió!"],
      ["f", "Eva", "Aus Höflichkeit. Der Witz ging auf seine Kosten.", "Por cortesía. El chiste fue a costa de él."],
      ["m", "Tom", "Gut, nächstes Mal mache ich mich über mich selbst lustig.", "Bueno, la próxima me burlo de mí mismo."],
      ["f", "Eva", "Perfekt. Material hast du ja genug.", "Perfecto. Material no te falta."],
    ], [
      ch("¿Sobre qué era el chiste?", ["La pelada del tío", "La comida", "La edad de Eva", "Un político"], "«Onkel Karls Glatze»"),
      ch("¿Por qué se rió el tío, según Eva?", ["Por cortesía", "Le pareció genial", "No lo entendió", "Estaba nervioso"], "«Aus Höflichkeit»"),
      tf("Eva también le hace un chiste a Tom al final.", true, "«Material hast du ja genug»"),
    ], ["Verbos con «miss-», «be-», «ver-», «er-» no llevan ge-: missverstanden, bekommen, verloren."], []),
  ], "Sos comediante en Alemania y das una entrevista. Tuteás (du). Le preguntás al usuario de qué se ríe, qué chistes le molestan y dónde pone el límite.", "Hi! Welcher Witz ist bei dir zuletzt schiefgegangen?", "¡Hola! ¿Qué chiste te salió mal la última vez?"),

  unit("aufschieben-b2", "Mañana empiezo", "⏳", "B2", "Analizar por qué postergamos y qué estrategias sirven.", [
    lesson("b2-au-morgen", "Primero ordeno el cajón", "Reconocer excusas y proponer estrategias.", "🗂️", [
      v("Ich schiebe diese Aufgabe seit Wochen vor mir her.", "Hace semanas que vengo pateando esta tarea.", "🛒", "Ich schiebe diese Aufgabe seit Wochen vor mir her. Sie wird davon nicht kleiner.", "Hace semanas que vengo pateando esta tarea. No por eso se achica.", "«etwas vor sich her schieben» = postergar una y otra vez."),
      v("Unter Zeitdruck arbeite ich angeblich besser.", "Supuestamente trabajo mejor bajo presión de tiempo.", "⏱️", "Unter Zeitdruck arbeite ich angeblich besser. Beweise dafür habe ich keine.", "Supuestamente trabajo mejor bajo presión de tiempo. Pruebas de eso no tengo."),
      v("Mit Faulheit hat das wenig zu tun.", "Eso tiene poco que ver con la vagancia.", "🧠", "Mit Faulheit hat das wenig zu tun. Oft steckt Angst dahinter.", "Eso tiene poco que ver con la vagancia. Muchas veces hay miedo detrás."),
      v("Man sollte große Aufgaben in kleine Schritte zerlegen.", "Conviene dividir las tareas grandes en pasos chicos.", "🪜", "Man sollte große Aufgaben in kleine Schritte zerlegen. Der erste Schritt darf lächerlich klein sein.", "Conviene dividir las tareas grandes en pasos chicos. El primer paso puede ser ridículamente chico."),
      v("Sobald ich anfange, läuft es wie von selbst.", "En cuanto empiezo, sale solo.", "🚲", "Sobald ich anfange, läuft es wie von selbst. Nur das Anfangen dauert drei Tage.", "En cuanto empiezo, sale solo. Lo único: empezar me lleva tres días."),
      v("Perfekt muss es nicht sein, nur fertig.", "No tiene que ser perfecto, solo estar terminado.", "✅", "Perfekt muss es nicht sein, nur fertig. Das hängt über meinem Schreibtisch.", "No tiene que ser perfecto, solo estar terminado. Eso está colgado sobre mi escritorio."),
    ], [
      cz("Ich schiebe diese Aufgabe seit Wochen vor mir ___.", "Hace semanas que vengo pateando esta tarea.", ["her", "hin", "ab", "auf"], "her", "«vor sich her schieben»."),
      cz("Mit Faulheit hat das wenig zu ___.", "Eso tiene poco que ver con la vagancia.", ["tun", "machen", "sagen", "haben"], "tun", "«zu tun haben mit»."),
      cz("___ ich anfange, läuft es wie von selbst.", "En cuanto empiezo, sale solo.", ["Sobald", "Solange", "Bevor", "Obwohl"], "Sobald", "«sobald» = en cuanto."),
      cz("Man sollte große Aufgaben in kleine Schritte ___.", "Conviene dividir las tareas grandes en pasos chicos.", ["zerlegen", "verlegen", "überlegen", "zerlegt"], "zerlegen", "«zer-» = separar en partes."),
      { kind: "build", es: "Supuestamente trabajo mejor bajo presión de tiempo", answer: "Unter Zeitdruck arbeite ich angeblich besser", extra: ["Mit", "gut", "arbeitet"] },
      { kind: "write", es: "Decí que no tiene que ser perfecto, solo estar terminado.", references: ["Perfekt muss es nicht sein, nur fertig", "Es muss nicht perfekt sein, nur fertig"] },
      { kind: "dictation", de: "Sobald ich anfange, läuft es wie von selbst", es: "En cuanto empiezo, sale solo" },
      { kind: "speak", de: "Ich schiebe diese Aufgabe seit Wochen vor mir her", es: "Hace semanas que vengo pateando esta tarea" },
    ], "Una cocina impecable", "Dos compañeros de departamento", [
      ["f", "Lea", "Warum glänzt die ganze Küche? Ist deine Masterarbeit fertig?", "¿Por qué brilla toda la cocina? ¿Terminaste la tesis?"],
      ["m", "Max", "Fast. Ich habe schon den Titel.", "Casi. Ya tengo el título."],
      ["f", "Lea", "Du schiebst sie seit Monaten vor dir her.", "Hace meses que la venís pateando."],
      ["m", "Max", "Unter Zeitdruck arbeite ich angeblich besser.", "Supuestamente trabajo mejor bajo presión de tiempo."],
      ["f", "Lea", "Dann habe ich eine gute Nachricht: Der Abgabetermin ist morgen.", "Entonces tengo una buena noticia: la fecha de entrega es mañana."],
    ], [
      ch("¿Qué hizo Max en lugar de escribir?", ["Limpió la cocina", "Durmió", "Salió con amigos", "Cocinó"], "«Warum glänzt die ganze Küche?»"),
      ch("¿Cuánto tiene escrito?", ["Solo el título", "Casi todo", "La mitad", "Dos capítulos"], "«Ich habe schon den Titel»"),
      tf("Le quedan varias semanas para entregar.", false, "«Der Abgabetermin ist morgen»"),
    ], ["«angeblich» = supuestamente: marca distancia con lo que se afirma. «anscheinend» = al parecer."], []),
  ], "Asesorás a gente que posterga todo. Tratás de usted, con humor. Le preguntás al usuario qué tarea viene postergando, por qué, y acordás un primer paso ridículamente chico.", "Guten Tag! Was hätten Sie heute eigentlich erledigen sollen?", "¡Buen día! ¿Qué tendría que haber hecho hoy, en realidad?"),

  unit("wasser-b2", "Cuando falta el agua", "💧", "B2", "Hablar de sequías, consumo y reparto justo del agua.", [
    lesson("b2-wa-duerre", "El verano sin lluvia", "Describir una crisis hídrica y priorizar usos.", "🏜️", [
      v("Der Fluss führt so wenig Wasser wie nie zuvor.", "El río lleva menos agua que nunca.", "🏞️", "Der Fluss führt so wenig Wasser wie nie zuvor. Schiffe können kaum noch fahren.", "El río lleva menos agua que nunca. Los barcos casi no pueden navegar."),
      v("Den Rasen zu sprengen ist vorerst verboten.", "Regar el césped está prohibido por el momento.", "🚫", "Den Rasen zu sprengen ist vorerst verboten. Mein Nachbar tut es nachts.", "Regar el césped está prohibido por el momento. Mi vecino lo hace de noche."),
      v("Für ein Kilo Rindfleisch werden Tausende Liter verbraucht.", "Para un kilo de carne vacuna se gastan miles de litros.", "🥩", "Für ein Kilo Rindfleisch werden Tausende Liter verbraucht. Das steht auf keiner Packung.", "Para un kilo de carne vacuna se gastan miles de litros. Eso no figura en ningún envase."),
      v("Sauberes Wasser ist keine Selbstverständlichkeit.", "El agua limpia no es algo que se pueda dar por sentado.", "🚰", "Sauberes Wasser ist keine Selbstverständlichkeit. Vielerorts muss man es kilometerweit tragen.", "El agua limpia no es algo que se pueda dar por sentado. En muchos lugares hay que cargarla kilómetros."),
      v("Durch undichte Leitungen geht viel Wasser verloren.", "Por las cañerías con pérdidas se desperdicia mucha agua.", "🔧", "Durch undichte Leitungen geht viel Wasser verloren. Die Reparatur wird seit Jahren verschoben.", "Por las cañerías con pérdidas se desperdicia mucha agua. La reparación se viene postergando hace años."),
      v("Wer mehr verbraucht, sollte auch mehr bezahlen.", "Quien consume más también debería pagar más.", "💶", "Wer mehr verbraucht, sollte auch mehr bezahlen. Für große Familien wäre das ungerecht.", "Quien consume más también debería pagar más. Para las familias grandes sería injusto."),
    ], [
      cz("Durch undichte Leitungen ___ viel Wasser verloren.", "Por las cañerías con pérdidas se desperdicia mucha agua.", ["geht", "kommt", "wird", "hat"], "geht", "«verloren gehen» = perderse."),
      cz("Den Rasen ___ sprengen ist vorerst verboten.", "Regar el césped está prohibido por el momento.", ["zu", "um", "beim", "für"], "zu", "Infinitivo con «zu» como sujeto."),
      cz("Der Fluss führt so wenig Wasser ___ nie zuvor.", "El río lleva menos agua que nunca.", ["wie", "als", "denn", "ob"], "wie", "«so … wie»."),
      cz("Wer mehr verbraucht, ___ auch mehr bezahlen.", "Quien consume más también debería pagar más.", ["sollte", "würde", "hätte", "wäre"], "sollte", "Recomendación."),
      { kind: "build", es: "El agua limpia no es algo que se pueda dar por sentado", answer: "Sauberes Wasser ist keine Selbstverständlichkeit", extra: ["Saubere", "kein", "selbstverständlich"] },
      { kind: "write", es: "Decí que regar el césped está prohibido por el momento.", references: ["Den Rasen zu sprengen ist vorerst verboten", "Es ist vorerst verboten, den Rasen zu sprengen"] },
      { kind: "dictation", de: "Durch undichte Leitungen geht viel Wasser verloren", es: "Por las cañerías con pérdidas se desperdicia mucha agua" },
      { kind: "speak", de: "Der Fluss führt so wenig Wasser wie nie zuvor", es: "El río lleva menos agua que nunca" },
    ], "El césped del vecino", "Dos vecinos junto a la cerca", [
      ["f", "Frau Lenz", "Ihr Rasen ist erstaunlich grün, Herr Neumann.", "Su césped está asombrosamente verde, señor Neumann."],
      ["m", "Herr Neumann", "Ich habe eben ein Händchen dafür.", "Es que tengo buena mano para eso."],
      ["f", "Frau Lenz", "Den Rasen zu sprengen ist vorerst verboten. Das wissen Sie sicher.", "Regar el césped está prohibido por el momento. Seguro que lo sabe."],
      ["m", "Herr Neumann", "Selbstverständlich. Wer mehr verbraucht, sollte auch mehr bezahlen, sage ich immer.", "Por supuesto. Quien consume más también debería pagar más, digo siempre."],
      ["f", "Frau Lenz", "Gut, denn Sie benutzen meinen Schlauch.", "Qué bien, porque usa mi manguera."],
    ], [
      ch("¿Qué hace Herr Neumann a escondidas?", ["Riega con agua ajena", "Corta flores", "Pinta el césped", "Vende agua"], "«Sie benutzen meinen Schlauch»"),
      ch("¿Por qué es llamativo el césped verde?", ["Está prohibido regar", "Es invierno", "Es de plástico", "Acaba de plantarlo"], "«Den Rasen zu sprengen ist vorerst verboten»"),
      tf("Frau Lenz no sospecha nada.", false, "Al final demuestra que lo sabe todo."),
    ], ["«verbrauchen» = consumir, gastar; «gebrauchen/benutzen» = usar. No son intercambiables."], []),
  ], "Dirigís la oficina del agua de una ciudad alemana con sequía. Tratás de usted. Le pedís al usuario su opinión sobre prohibiciones, precios y prioridades, y le contraargumentás.", "Guten Tag! Worauf würden Sie zuerst verzichten: auf den Pool oder auf den Garten?", "¡Buen día! ¿A qué renunciaría primero: a la pileta o al jardín?"),

  unit("erinnerung-b2", "Lo que recordamos", "🧠", "B2", "Reflexionar sobre la memoria, sus trampas y las historias familiares.", [
    lesson("b2-er-gedaechtnis", "¿Fue así de verdad?", "Contrastar recuerdos y matizar certezas.", "📷", [
      v("Wenn ich mich recht entsinne, regnete es an dem Tag.", "Si mal no recuerdo, ese día llovía.", "🌧️", "Wenn ich mich recht entsinne, regnete es an dem Tag. Auf dem Foto scheint allerdings die Sonne.", "Si mal no recuerdo, ese día llovía. Aunque en la foto brilla el sol."),
      v("Unser Gedächtnis ist kein Archiv.", "Nuestra memoria no es un archivo.", "🗄️", "Unser Gedächtnis ist kein Archiv. Es schreibt ständig um.", "Nuestra memoria no es un archivo. Reescribe todo el tiempo."),
      v("Gerüche wecken Erinnerungen an früher.", "Los olores despiertan recuerdos de antes.", "👃", "Gerüche wecken Erinnerungen an früher. Bei mir ist es frisches Heu.", "Los olores despiertan recuerdos de antes. En mi caso, el heno fresco."),
      v("Im Rückblick erscheint vieles schöner, als es war.", "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron.", "🌅", "Im Rückblick erscheint vieles schöner, als es war. Sogar die Schulzeit.", "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron. Hasta la época de la escuela."),
      v("Dieser Tag hat sich mir tief eingeprägt.", "Ese día me quedó grabado a fuego.", "🔥", "Dieser Tag hat sich mir tief eingeprägt. Ich könnte jede Minute erzählen.", "Ese día me quedó grabado a fuego. Podría contar cada minuto."),
      v("Was nicht erzählt wird, gerät in Vergessenheit.", "Lo que no se cuenta cae en el olvido.", "🍂", "Was nicht erzählt wird, gerät in Vergessenheit. Deshalb frage ich meine Oma so viel.", "Lo que no se cuenta cae en el olvido. Por eso le pregunto tanto a mi abuela."),
    ], [
      cz("Was nicht erzählt wird, ___ in Vergessenheit.", "Lo que no se cuenta cae en el olvido.", ["gerät", "geht", "fällt", "kommt"], "gerät", "«in Vergessenheit geraten»."),
      cz("Dieser Tag hat sich ___ tief eingeprägt.", "Ese día me quedó grabado a fuego.", ["mir", "mich", "ich", "mein"], "mir", "«sich jemandem einprägen»: dativo."),
      cz("Gerüche wecken Erinnerungen ___ früher.", "Los olores despiertan recuerdos de antes.", ["an", "von", "auf", "über"], "an", "«Erinnerung an» + acusativo."),
      cz("Im Rückblick erscheint vieles schöner, ___ es war.", "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron.", ["als", "wie", "dass", "ob"], "als", "Comparativo + «als»."),
      { kind: "build", es: "Nuestra memoria no es un archivo", answer: "Unser Gedächtnis ist kein Archiv", extra: ["Unsere", "keine", "nicht"] },
      { kind: "write", es: "Decí que lo que no se cuenta cae en el olvido.", references: ["Was nicht erzählt wird, gerät in Vergessenheit", "Was man nicht erzählt, gerät in Vergessenheit"] },
      { kind: "dictation", de: "Im Rückblick erscheint vieles schöner, als es war", es: "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron" },
      { kind: "speak", de: "Dieser Tag hat sich mir tief eingeprägt", es: "Ese día me quedó grabado a fuego" },
    ], "Cómo nos conocimos", "Una pareja mayor y sus versiones", [
      ["m", "Opa", "Wenn ich mich recht entsinne, trug deine Oma ein blaues Kleid.", "Si mal no recuerdo, tu abuela llevaba un vestido azul."],
      ["f", "Oma", "Es war grün. Und du hast mir Kaffee darübergeschüttet.", "Era verde. Y me volcaste café encima."],
      ["m", "Opa", "Im Rückblick erscheint vieles schöner, als es war.", "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron."],
      ["f", "Oma", "Dieser Tag hat sich mir tief eingeprägt. Dem Kleid auch.", "Ese día me quedó grabado a fuego. Al vestido también."],
    ], [
      ch("¿En qué no se ponen de acuerdo?", ["En el color del vestido", "En la ciudad", "En el año", "En quién pagó"], "«ein blaues Kleid» – «Es war grün»"),
      ch("¿Qué pasó aquel día?", ["Él le volcó café", "Ella perdió el tren", "Llovió", "Se pelearon"], "«Kaffee darübergeschüttet»"),
      tf("La abuela olvidó ese día por completo.", false, "«hat sich mir tief eingeprägt»"),
    ], ["«sich erinnern an» (cotidiano) y «sich entsinnen» (elevado, a menudo en «wenn ich mich recht entsinne»)."], []),
  ], "Grabás historias de vida para un museo alemán. Tratás de usted. Le pedís al usuario un recuerdo importante, detalles sensoriales y le preguntás si está seguro de que fue así.", "Guten Tag! Welcher Geruch erinnert Sie an Ihre Kindheit?", "¡Buen día! ¿Qué olor le recuerda su infancia?"),
];

const R: Record<string, Lesson> = {
  "humor-b2": reading("Der Komiker, über den niemand lachte", "Leer sobre una noche difícil en el escenario.", [], [], "Zwölf Zuschauer",
    ["Jan träumte davon, Komiker zu werden. Bei seinem ersten Auftritt saßen zwölf Leute im Saal, sieben davon waren mit ihm verwandt. Sein erster Witz ging auf Kosten anderer, nämlich der Beamten. In der ersten Reihe saßen drei. Beim zweiten Witz musste er erklären, warum er lustig war. Wer den Witz erklären muss, hat schon verloren.", "Dann fiel das Mikrofon herunter, rollte von der Bühne und blieb unter dem Stuhl seiner Mutter liegen. Jan kroch hinterher, stieß sich den Kopf und sagte leise: «Ich wollte doch Steuerberater werden.» Der ganze Saal lachte. Seitdem nimmt er sich selbst nicht so ernst und erzählt nur noch von eigenen Niederlagen. Material hat er genug, und die Beamten kommen jedes Mal wieder."],
    ["Jan soñaba con ser comediante. En su primera función había doce personas en la sala; siete eran parientes suyos. Su primer chiste fue a costa de otros, a saber, de los empleados públicos. En la primera fila había tres. En el segundo chiste tuvo que explicar por qué era gracioso. Quien tiene que explicar el chiste ya perdió.", "Entonces el micrófono se cayó, rodó del escenario y quedó debajo de la silla de su mamá. Jan gateó detrás, se golpeó la cabeza y dijo bajito: «Si yo quería ser contador». Toda la sala se rió. Desde entonces no se toma tan en serio a sí mismo y cuenta solo sus propias derrotas. Material tiene de sobra, y los empleados públicos vuelven todas las veces."],
    [ch("¿Quiénes formaban la mayoría del público?", ["Parientes de Jan", "Empleados públicos", "Comediantes", "Turistas"], "«sieben davon waren mit ihm verwandt»"),
     ch("¿Qué hizo reír por fin a la sala?", ["Su comentario espontáneo", "El primer chiste", "El segundo chiste", "Su mamá"], "«Ich wollte doch Steuerberater werden»"),
     ch("¿De qué habla ahora en sus funciones?", ["De sus propios fracasos", "De política", "De su mamá", "De los empleados públicos"], "«nur noch von eigenen Niederlagen»"),
     tf("El primer chiste funcionó muy bien.", false, "En la primera fila había tres de los aludidos."),
     tf("El micrófono se cayó a propósito.", false, "Fue un accidente."),
     tf("Los empleados públicos dejaron de ir.", false, "«kommen jedes Mal wieder»")]),
  "aufschieben-b2": reading("Der Verein der Aufschieber", "Leer sobre un club muy poco puntual.", [], [], "Gegründet: demnächst",
    ["Frau Beck schob ihre Steuererklärung seit Monaten vor sich her. Statt sie zu machen, suchte sie im Internet nach Gründen, warum Menschen Dinge aufschieben. Mit Faulheit habe das wenig zu tun, las sie, oft stecke Angst dahinter. Das gefiel ihr so gut, dass sie beschloss, einen Verein zu gründen.", "Zum ersten Treffen kamen alle zu spät, zwei erst am nächsten Tag. Man einigte sich darauf, große Aufgaben in kleine Schritte zu zerlegen. Jeder nannte einen Schritt, der lächerlich klein sein durfte: einen Brief öffnen, einen Stift suchen. Nach einer Stunde hatten alle angefangen, ohne es zu merken. Der Verein ist bis heute nicht offiziell angemeldet. Das Formular liegt auf Frau Becks Schreibtisch, neben der fertigen Steuererklärung."],
    ["La señora Beck venía pateando su declaración de impuestos hacía meses. En lugar de hacerla, buscaba en internet motivos por los que la gente posterga cosas. Eso tenía poco que ver con la vagancia, leyó; muchas veces había miedo detrás. Le gustó tanto que decidió fundar un club.", "Al primer encuentro llegaron todos tarde; dos, recién al día siguiente. Acordaron dividir las tareas grandes en pasos chicos. Cada uno nombró un paso, que podía ser ridículamente chico: abrir una carta, buscar una birome. Después de una hora, todos habían empezado sin darse cuenta. El club, hasta hoy, no está registrado oficialmente. El formulario está en el escritorio de la señora Beck, al lado de la declaración terminada."],
    [ch("¿Qué postergaba Frau Beck?", ["La declaración de impuestos", "Un viaje", "Una mudanza", "Una operación"], "«schob ihre Steuererklärung seit Monaten vor sich her»"),
     ch("¿Cómo empezó el primer encuentro?", ["Todos llegaron tarde", "Nadie fue", "Se canceló", "Fue muy puntual"], "«kamen alle zu spät»"),
     ch("¿Qué método usaron?", ["Pasos muy chicos", "Multas", "Un despertador", "Premios en dinero"], "«große Aufgaben in kleine Schritte zu zerlegen»"),
     tf("El club está registrado oficialmente.", false, "«bis heute nicht offiziell angemeldet»"),
     tf("Frau Beck terminó su declaración de impuestos.", true, "«neben der fertigen Steuererklärung»"),
     tf("Según lo que leyó, se posterga sobre todo por vagancia.", false, "«Mit Faulheit habe das wenig zu tun»")]),
  "wasser-b2": reading("Das Dorf unter dem See", "Leer sobre una sequía que descubre el pasado.", [], [], "Der Kirchturm",
    ["In jenem Sommer führte der Fluss so wenig Wasser wie nie zuvor. Den Rasen zu sprengen war verboten, und im Stausee sank der Spiegel jeden Tag um einige Zentimeter. Im August tauchte plötzlich die Spitze eines Kirchturms auf. Sechzig Jahre zuvor hatte man hier ein Dorf aufgegeben, um den See anzulegen.", "Bald kamen Hunderte Besucher. Unter ihnen war Herr Roth, vierundachtzig, der in dem Dorf geboren worden war. Er ging über den trockenen Boden, blieb zwischen ein paar Steinen stehen und sagte: «Hier war unsere Küche.» Im Oktober regnete es drei Wochen lang, und der Turm verschwand wieder. Alle waren erleichtert, denn sauberes Wasser ist keine Selbstverständlichkeit. Nur Herr Roth stand noch eine Weile am Ufer."],
    ["Aquel verano, el río llevaba menos agua que nunca. Regar el césped estaba prohibido, y en el embalse el nivel bajaba todos los días unos centímetros. En agosto apareció de golpe la punta de un campanario. Sesenta años antes se había abandonado ahí un pueblo para construir el lago.", "Pronto llegaron cientos de visitantes. Entre ellos estaba el señor Roth, de ochenta y cuatro años, que había nacido en ese pueblo. Caminó por el suelo seco, se detuvo entre unas piedras y dijo: «Acá estaba nuestra cocina». En octubre llovió tres semanas seguidas, y el campanario volvió a desaparecer. Todos estaban aliviados, porque el agua limpia no es algo que se pueda dar por sentado. Solo el señor Roth se quedó un rato más en la orilla."],
    [ch("¿Qué apareció en el embalse?", ["La punta de un campanario", "Un barco", "Un puente romano", "Un avión"], "«die Spitze eines Kirchturms»"),
     ch("¿Por qué se abandonó el pueblo?", ["Para construir el embalse", "Por la guerra", "Por un incendio", "Por falta de trabajo"], "«um den See anzulegen»"),
     ch("¿Por qué era especial la visita para Herr Roth?", ["Había nacido ahí", "Era historiador", "Buscaba un tesoro", "Quería comprar el terreno"], "«der in dem Dorf geboren worden war»"),
     tf("El pueblo se abandonó hace diez años.", false, "«Sechzig Jahre zuvor»"),
     tf("La lluvia volvió a cubrir el campanario.", true, "«der Turm verschwand wieder»"),
     tf("Herr Roth compartía sin más el alivio de los demás.", false, "«Nur Herr Roth stand noch eine Weile am Ufer»")]),
  "erinnerung-b2": reading("Drei Geschwister, ein Hund", "Leer sobre tres versiones del mismo recuerdo.", [], [], "Wer hat recht?",
    ["Drei Geschwister erinnern sich an denselben Sonntag. Lea sagt, der Hund sei weggelaufen und sie habe ihn im Wald gefunden. Tom behauptet, er habe ihn gefunden, und zwar am Bahnhof. Max entsinnt sich vor allem an den Geruch: nasses Fell und Erdbeerkuchen. Dieser Tag habe sich ihm tief eingeprägt, sagt er, obwohl er erst drei gewesen sei.", "Zum achtzigsten Geburtstag der Mutter wollten sie die Frage endlich klären. Die Mutter hörte sich alles an und lachte. «Der Hund ist gar nicht weggelaufen», sagte sie. «Er lag den ganzen Tag unter dem Tisch und fraß den Kuchen. Weggelaufen ist euer Vater, weil es so laut war.» Unser Gedächtnis ist eben kein Archiv. Der Vater erinnert sich an nichts. Jedenfalls sagt er das."],
    ["Tres hermanos recuerdan el mismo domingo. Lea dice que el perro se escapó y que ella lo encontró en el bosque. Tom afirma que lo encontró él, y en la estación. Max recuerda sobre todo el olor: pelo mojado y torta de frutillas. Ese día le quedó grabado a fuego, dice, aunque tenía recién tres años.", "Para los ochenta años de la madre quisieron aclarar por fin la cuestión. La madre escuchó todo y se rió. «El perro ni se escapó», dijo. «Estuvo todo el día debajo de la mesa comiéndose la torta. El que se escapó fue su papá, porque había tanto ruido». Es que nuestra memoria no es un archivo. El padre no se acuerda de nada. Por lo menos, eso dice."],
    [ch("¿En qué coinciden Lea y Tom?", ["En que el perro se escapó", "En el lugar", "En quién lo encontró", "En la hora"], "Los dos dicen que se escapó, pero difieren en el resto."),
     ch("¿Qué recuerda Max?", ["El olor", "El color del perro", "La música", "La lluvia"], "«vor allem an den Geruch»"),
     ch("¿Quién se escapó en realidad?", ["El padre", "El perro", "Lea", "Tom"], "«Weggelaufen ist euer Vater»"),
     tf("El perro se comió la torta.", true, "«fraß den Kuchen»"),
     tf("Max tenía trece años aquel domingo.", false, "«erst drei gewesen»"),
     tf("El narrador confía plenamente en el olvido del padre.", false, "«Jedenfalls sagt er das»")]),
};

const P: Record<string, Lesson> = {
  "humor-b2": practice("humor", "Repasar chistes y límites con situaciones nuevas.", [
    pcz("Die Reform geht auf ___ der Schwächsten.", "La reforma es a costa de los más débiles.", ["Kosten", "Preise", "Rechnungen", "Dauer"], "Kosten", "«auf Kosten» + genitivo."),
    pcz("Er hat meine Frage völlig ___.", "Malinterpretó mi pregunta por completo.", ["missverstanden", "missverstehen", "missverstand", "missversteht"], "missverstanden", "Participio sin ge-."),
    pcz("Kümmere dich erst einmal um dich ___.", "Ocupate primero de vos mismo.", ["selbst", "allein", "eigen", "gleich"], "selbst", "Refuerza el reflexivo."),
    qz("¿Qué hace alguien que «sich selbst nicht so ernst nimmt»?", ["Se ríe de sí mismo", "Se burla de los demás", "No trabaja en serio", "Se enoja rápido"], "Se ríe de sí mismo", "Tiene distancia y humor consigo mismo."),
    { kind: "build", es: "Reírse ayuda a superar tiempos difíciles", answer: "Lachen hilft, schwere Zeiten zu überstehen", extra: ["Lacht", "schweren", "um"] },
    { kind: "write", es: "Decí que la ironía se malinterpreta fácilmente en internet.", references: ["Ironie wird im Internet leicht missverstanden", "Im Internet wird Ironie leicht missverstanden"] },
    { kind: "dictation", de: "Über Humor lässt sich bekanntlich streiten", es: "Sobre el humor, como es sabido, se puede discutir" },
    { kind: "speak", de: "Wer den Witz erklären muss, hat schon verloren", es: "Quien tiene que explicar el chiste ya perdió" },
  ], "El mensaje irónico", "Un jefe y una empleada", [
    ["m", "Herr Roth", "Sie haben mir geschrieben: «Tolle Idee, Chef!» Das hat mich gefreut.", "Usted me escribió: «¡Qué gran idea, jefe!». Me alegró."],
    ["f", "Anna", "Ironie wird schriftlich leicht missverstanden, Herr Roth.", "La ironía se malinterpreta fácilmente por escrito, señor Roth."],
    ["m", "Herr Roth", "Das heißt, Sie fanden die Idee gar nicht toll?", "¿Es decir que la idea no le pareció genial?"],
    ["f", "Anna", "Eine Besprechung am Samstag um sieben Uhr früh?", "¿Una reunión el sábado a las siete de la mañana?"],
    ["m", "Herr Roth", "Ach so. Meine E-Mail war auch ironisch gemeint.", "Ah, claro. Mi mail también era irónico."],
  ], [
    ch("¿Qué malentendido hubo?", ["El jefe tomó en serio un elogio irónico", "Anna no leyó el mail", "La reunión era el lunes", "El jefe se equivocó de persona"], "«Das hat mich gefreut»"),
    ch("¿Qué había propuesto el jefe?", ["Una reunión un sábado temprano", "Un aumento", "Una fiesta", "Un viaje"], "«am Samstag um sieben Uhr früh»"),
    tf("Es creíble que el mail del jefe fuera irónico desde el principio.", false, "Lo dice para salir del paso."),
  ]),
  "aufschieben-b2": practice("postergar", "Repasar excusas y estrategias con situaciones nuevas.", [
    pcz("Damit habe ich nichts zu ___!", "¡Yo no tengo nada que ver con eso!", ["tun", "machen", "sagen", "haben"], "tun", "«zu tun haben mit»."),
    pcz("Ruf mich an, ___ du angekommen bist.", "Llamame en cuanto hayas llegado.", ["sobald", "solange", "bevor", "obwohl"], "sobald", "En cuanto."),
    pcz("Er hat das alte Radio in alle Teile ___.", "Desarmó la radio vieja en todas sus partes.", ["zerlegt", "verlegt", "überlegt", "belegt"], "zerlegt", "«zerlegen» = desarmar."),
    qz("«Er ist angeblich krank.» ¿Qué sugiere el hablante?", ["Que tiene dudas", "Que está seguro", "Que está preocupado", "Que es grave"], "Que tiene dudas", "«angeblich» = supuestamente."),
    { kind: "build", es: "Conviene dividir las tareas grandes en pasos chicos", answer: "Man sollte große Aufgaben in kleine Schritte zerlegen", extra: ["kleinen", "zerlegt", "großen"] },
    { kind: "write", es: "Decí que hace semanas que venís pateando esta tarea.", references: ["Ich schiebe diese Aufgabe seit Wochen vor mir her", "Seit Wochen schiebe ich diese Aufgabe vor mir her"] },
    { kind: "dictation", de: "Mit Faulheit hat das wenig zu tun", es: "Eso tiene poco que ver con la vagancia" },
    { kind: "speak", de: "Perfekt muss es nicht sein, nur fertig", es: "No tiene que ser perfecto, solo estar terminado" },
  ], "La llamada al dentista", "Una pareja en el desayuno", [
    ["f", "Eva", "Hast du endlich beim Zahnarzt angerufen?", "¿Llamaste por fin al dentista?"],
    ["m", "Jan", "Ich habe die Aufgabe in kleine Schritte zerlegt. Heute habe ich die Nummer gesucht.", "Dividí la tarea en pasos chicos. Hoy busqué el número."],
    ["f", "Eva", "Und morgen?", "¿Y mañana?"],
    ["m", "Jan", "Morgen schreibe ich sie auf.", "Mañana la anoto."],
    ["f", "Eva", "Bis du anrufst, hast du keine Zähne mehr.", "Para cuando llames, ya no vas a tener dientes."],
  ], [
    ch("¿Qué paso dio Jan hoy?", ["Buscó el número", "Llamó", "Pidió turno", "Fue al dentista"], "«Heute habe ich die Nummer gesucht»"),
    ch("¿Qué critica Eva?", ["Que avanza demasiado lento", "Que el dentista es malo", "Que gasta mucho", "Que perdió el número"], "«Bis du anrufst, hast du keine Zähne mehr»"),
    tf("Jan usa un buen método como excusa.", true, "Los pasos chicos le sirven para no llamar."),
  ]),
  "wasser-b2": practice("el agua", "Repasar escasez y consumo con situaciones nuevas.", [
    pcz("Beim Umzug ist ein Karton verloren ___.", "En la mudanza se perdió una caja.", ["gegangen", "gekommen", "geworden", "gewesen"], "gegangen", "«verloren gehen»."),
    pcz("Heute war es so heiß ___ gestern.", "Hoy hizo tanto calor como ayer.", ["wie", "als", "denn", "ob"], "wie", "Igualdad: «so … wie»."),
    pcz("Es ist verboten, hier ___ rauchen.", "Está prohibido fumar acá.", ["zu", "um", "beim", "für"], "zu", "Infinitivo con «zu»."),
    qz("¿Qué diferencia hay entre «verbrauchen» y «benutzen»?", ["«verbrauchen» implica que se gasta", "Ninguna", "«benutzen» implica que se gasta", "«verbrauchen» es solo para dinero"], "«verbrauchen» implica que se gasta", "El agua se consume; la manguera se usa."),
    { kind: "build", es: "Quien consume más también debería pagar más", answer: "Wer mehr verbraucht, sollte auch mehr bezahlen", extra: ["Wenn", "viel", "bezahlt"] },
    { kind: "write", es: "Decí que el agua limpia no es algo que se pueda dar por sentado.", references: ["Sauberes Wasser ist keine Selbstverständlichkeit", "Sauberes Wasser ist nicht selbstverständlich"] },
    { kind: "dictation", de: "Für ein Kilo Rindfleisch werden Tausende Liter verbraucht", es: "Para un kilo de carne vacuna se gastan miles de litros" },
    { kind: "speak", de: "Den Rasen zu sprengen ist vorerst verboten", es: "Regar el césped está prohibido por el momento" },
  ], "La ducha eterna", "Un padre y su hija adolescente", [
    ["m", "Tom", "Mia, du duschst seit vierzig Minuten! Sauberes Wasser ist keine Selbstverständlichkeit.", "¡Mia, hace cuarenta minutos que te bañás! El agua limpia no es algo que se pueda dar por sentado."],
    ["f", "Mia", "Und du isst jeden Tag Steak. Dafür werden Tausende Liter verbraucht.", "Y vos comés bife todos los días. Para eso se gastan miles de litros."],
    ["m", "Tom", "Das kann man nicht vergleichen.", "No se puede comparar."],
    ["f", "Mia", "Doch, ich habe es unter der Dusche ausgerechnet.", "Sí, lo calculé debajo de la ducha."],
  ], [
    ch("¿Qué le reprocha el padre?", ["Que se ducha demasiado", "Que come carne", "Que gasta luz", "Que llega tarde"], "«du duschst seit vierzig Minuten!»"),
    ch("¿Con qué argumento contraataca Mia?", ["Con el agua que requiere la carne", "Con el precio del agua", "Con su edad", "Con la escuela"], "«Dafür werden Tausende Liter verbraucht»"),
    tf("Mia hizo la cuenta mientras se bañaba.", true, "«unter der Dusche ausgerechnet»"),
  ]),
  "erinnerung-b2": practice("la memoria", "Repasar recuerdos con situaciones nuevas.", [
    pcz("Das alte Handwerk ist in Vergessenheit ___.", "El viejo oficio cayó en el olvido.", ["geraten", "gegangen", "gefallen", "gekommen"], "geraten", "«in Vergessenheit geraten»."),
    pcz("Ich habe schöne Erinnerungen ___ diesen Sommer.", "Tengo lindos recuerdos de ese verano.", ["an", "von", "auf", "über"], "an", "«Erinnerung an» + acusativo."),
    pcz("Ihre Worte haben sich ___ eingeprägt.", "A él se le grabaron las palabras de ella.", ["ihm", "ihn", "er", "sein"], "ihm", "Dativo."),
    qz("«Wenn ich mich recht entsinne …» sirve para…", ["recordar con reserva", "afirmar con total seguridad", "dar una orden", "contar un chiste"], "recordar con reserva", "= si mal no recuerdo."),
    { kind: "build", es: "Los olores despiertan recuerdos de antes", answer: "Gerüche wecken Erinnerungen an früher", extra: ["Gerichte", "von", "weckt"] },
    { kind: "write", es: "Decí que la memoria no es un archivo.", references: ["Unser Gedächtnis ist kein Archiv", "Das Gedächtnis ist kein Archiv"] },
    { kind: "dictation", de: "Was nicht erzählt wird, gerät in Vergessenheit", es: "Lo que no se cuenta cae en el olvido" },
    { kind: "speak", de: "Im Rückblick erscheint vieles schöner, als es war", es: "Mirando hacia atrás, muchas cosas parecen más lindas de lo que fueron" },
  ], "Reencuentro de egresados", "Dos excompañeros después de treinta años", [
    ["m", "Herr Said", "Frau Lenz! Sie waren damals die Klügste der Klasse.", "¡Señora Lenz! Usted era la más inteligente de la clase."],
    ["f", "Frau Lenz", "Im Rückblick erscheint vieles schöner. Ich bin zweimal sitzen geblieben.", "Mirando hacia atrás, muchas cosas parecen más lindas. Repetí dos veces."],
    ["m", "Herr Said", "Dann verwechsle ich Sie. Und erinnern Sie sich an mich?", "Entonces la confundo. ¿Y usted se acuerda de mí?"],
    ["f", "Frau Lenz", "Natürlich. Sie waren der Lehrer.", "Por supuesto. Usted era el profesor."],
  ], [
    ch("¿En qué se equivoca Herr Said?", ["Confunde a Frau Lenz con otra", "En el año", "En la escuela", "En nada"], "«Dann verwechsle ich Sie»"),
    ch("¿Quién era él en realidad?", ["El profesor", "Un compañero", "El director", "Un vecino"], "«Sie waren der Lehrer»"),
    tf("Frau Lenz era una alumna brillante.", false, "«Ich bin zweimal sitzen geblieben»"),
  ]),
};

const L: Record<string, Lesson> = {
  "humor-b2": listening("una entrevista a una humorista", "Seguir una entrevista larga sobre los límites del humor.", "En la radio", "Un periodista y una humorista", [
    ["m", "Herr Neumann", "Frau Aydin, darf man über alles lachen?", "Señora Aydin, ¿uno se puede reír de todo?"],
    ["f", "Frau Aydin", "Über alles, aber nicht mit jedem.", "De todo, pero no con cualquiera."],
    ["m", "Herr Neumann", "Gibt es Themen, die Sie vermeiden?", "¿Hay temas que evita?"],
    ["f", "Frau Aydin", "Ich mache keine Witze auf Kosten von Leuten, die sich nicht wehren können.", "No hago chistes a costa de gente que no se puede defender."],
    ["m", "Herr Neumann", "Über Ihre Familie machen Sie aber viele.", "Pero sobre su familia hace muchos."],
    ["f", "Frau Aydin", "Die kann sich wehren, glauben Sie mir. Meine Mutter sitzt immer in der ersten Reihe.", "Esa se sabe defender, créame. Mi mamá siempre está en la primera fila."],
    ["m", "Herr Neumann", "Was machen Sie, wenn niemand lacht?", "¿Qué hace cuando no se ríe nadie?"],
    ["f", "Frau Aydin", "Ich erkläre nichts. Wer den Witz erklären muss, hat schon verloren.", "No explico nada. Quien tiene que explicar el chiste ya perdió."],
    ["m", "Herr Neumann", "Den Deutschen sagt man nach, sie hätten keinen Humor.", "De los alemanes se dice que no tienen humor."],
    ["f", "Frau Aydin", "Doch, sie haben welchen. Sie kündigen ihn nur vorher schriftlich an.", "Sí que tienen. Solo que lo avisan antes por escrito."],
    ["m", "Herr Neumann", "Das muss ich mir notieren.", "Eso me lo tengo que anotar."],
    ["f", "Frau Aydin", "Sehen Sie? Genau das meine ich.", "¿Ve? A eso mismo me refiero."],
  ], [
    ch("¿Qué chistes evita Frau Aydin?", ["A costa de quien no se puede defender", "Sobre su familia", "Sobre los alemanes", "Sobre política"], "«die sich nicht wehren können»"),
    ch("¿Quién está siempre en la primera fila?", ["Su mamá", "Su marido", "Un crítico", "Su profesor"], "«Meine Mutter sitzt immer in der ersten Reihe»"),
    ch("¿Qué hace si nadie se ríe?", ["No explica nada", "Repite el chiste", "Se va", "Pide disculpas"], "«Ich erkläre nichts»"),
    ch("¿Por qué dice «Genau das meine ich»?", ["Porque el periodista toma nota del chiste", "Porque él se ríe", "Porque se enojó", "Porque no entendió"], "«Das muss ich mir notieren» confirma su broma."),
    tf("Según ella, los alemanes no tienen nada de humor.", false, "«Doch, sie haben welchen»"),
    tf("Cree que hay que reírse de todo con cualquiera.", false, "«aber nicht mit jedem»"),
  ]),
  "aufschieben-b2": listening("una sesión de asesoría", "Seguir una conversación larga sobre postergar.", "En una oficina de asesoría", "Una asesora y un traductor", [
    ["f", "Frau Beck", "Herr Roth, unser Termin war eigentlich im März.", "Señor Roth, nuestro turno era en marzo, en realidad."],
    ["m", "Herr Roth", "Ich weiß. Ich habe ihn ein wenig vor mir hergeschoben.", "Ya sé. Lo vine pateando un poco."],
    ["f", "Frau Beck", "Was schieben Sie sonst noch auf?", "¿Qué más posterga?"],
    ["m", "Herr Roth", "Eine Übersetzung. Dreihundert Seiten, Abgabe in fünf Wochen.", "Una traducción. Trescientas páginas, entrega en cinco semanas."],
    ["f", "Frau Beck", "Und wie viele Seiten haben Sie?", "¿Y cuántas páginas tiene?"],
    ["m", "Herr Roth", "Elf. Unter Zeitdruck arbeite ich angeblich besser.", "Once. Supuestamente trabajo mejor bajo presión de tiempo."],
    ["f", "Frau Beck", "Wer behauptet das?", "¿Quién afirma eso?"],
    ["m", "Herr Roth", "Ich. Meistens nachts um zwei.", "Yo. Casi siempre a las dos de la mañana."],
    ["f", "Frau Beck", "Mit Faulheit hat das wenig zu tun. Wovor haben Sie Angst?", "Eso tiene poco que ver con la vagancia. ¿A qué le tiene miedo?"],
    ["m", "Herr Roth", "Dass die Übersetzung schlechter wird als das Original.", "A que la traducción salga peor que el original."],
    ["f", "Frau Beck", "Perfekt muss es nicht sein, nur fertig. Übersetzen Sie heute einen einzigen Satz.", "No tiene que ser perfecto, solo estar terminado. Hoy traduzca una sola oración."],
    ["m", "Herr Roth", "Der erste ist zwei Seiten lang. Der Autor ist Österreicher.", "La primera tiene dos páginas. El autor es austríaco."],
  ], [
    ch("¿Para cuándo era el turno original?", ["Para marzo", "Para mayo", "Para hoy", "Para agosto"], "«unser Termin war eigentlich im März»"),
    ch("¿Cuántas páginas tradujo ya?", ["Once", "Trescientas", "Cinco", "Ninguna"], "«Elf»"),
    ch("¿A qué le tiene miedo?", ["A no estar a la altura del original", "A la asesora", "A no cobrar", "A quedarse dormido"], "«schlechter wird als das Original»"),
    ch("¿Qué tarea le da la asesora?", ["Traducir una oración", "Terminar en una semana", "Leer el libro", "Llamar al autor"], "«einen einzigen Satz»"),
    tf("Tiene cinco meses para entregar.", false, "«Abgabe in fünf Wochen»"),
    tf("La asesora cree que él es un vago.", false, "«Mit Faulheit hat das wenig zu tun»"),
  ]),
  "wasser-b2": listening("un debate sobre el agua en la ciudad", "Seguir una charla larga sobre medidas contra la sequía.", "En la radio local", "Un periodista y una ingeniera", [
    ["m", "Herr Said", "Frau Lenz, der Fluss führt so wenig Wasser wie nie zuvor. Wie ernst ist die Lage?", "Señora Lenz, el río lleva menos agua que nunca. ¿Cuán seria es la situación?"],
    ["f", "Frau Lenz", "Das Trinkwasser ist sicher. Aber wir müssen den Verbrauch senken.", "El agua potable está asegurada. Pero tenemos que bajar el consumo."],
    ["m", "Herr Said", "Den Rasen zu sprengen ist schon verboten. Was kommt als Nächstes?", "Regar el césped ya está prohibido. ¿Qué es lo próximo?"],
    ["f", "Frau Lenz", "Private Pools dürfen nicht mehr gefüllt werden.", "Ya no se pueden llenar las piletas privadas."],
    ["m", "Herr Said", "Und die Industrie? Die verbraucht doch viel mehr als die Haushalte.", "¿Y la industria? Si consume mucho más que los hogares."],
    ["f", "Frau Lenz", "Richtig. Darüber verhandeln wir gerade, und zwar nicht leise.", "Correcto. Lo estamos negociando ahora, y no en voz baja."],
    ["m", "Herr Said", "Angeblich verliert auch die Stadt selbst Wasser.", "Supuestamente, la ciudad misma también pierde agua."],
    ["f", "Frau Lenz", "Leider ja. Durch undichte Leitungen geht etwa ein Zehntel verloren.", "Lamentablemente, sí. Por las cañerías con pérdidas se desperdicia cerca de un décimo."],
    ["m", "Herr Said", "Warum repariert man sie nicht?", "¿Por qué no las reparan?"],
    ["f", "Frau Lenz", "Weil niemand eine Wahl gewinnt, indem er Rohre austauscht. Man sieht sie ja nicht.", "Porque nadie gana una elección cambiando caños. Es que no se ven."],
    ["m", "Herr Said", "Was kann jeder Einzelne tun?", "¿Qué puede hacer cada uno?"],
    ["f", "Frau Lenz", "Kürzer duschen und laut nach den Rohren fragen.", "Ducharse menos tiempo y preguntar en voz alta por los caños."],
  ], [
    ch("¿Qué está prohibido ahora además de regar?", ["Llenar piletas privadas", "Lavar la ropa", "Ducharse", "Pescar"], "«Private Pools dürfen nicht mehr gefüllt werden»"),
    ch("¿Con quién están negociando?", ["Con la industria", "Con los vecinos", "Con otra ciudad", "Con los pescadores"], "«Darüber verhandeln wir gerade»"),
    ch("¿Cuánta agua se pierde por las cañerías?", ["Cerca de un décimo", "La mitad", "Un tercio", "Casi nada"], "«etwa ein Zehntel»"),
    ch("¿Por qué no se cambian los caños, según ella?", ["No da votos", "No hay materiales", "Son nuevos", "Está prohibido"], "«Weil niemand eine Wahl gewinnt …»"),
    tf("Falta agua potable en la ciudad.", false, "«Das Trinkwasser ist sicher»"),
    tf("La industria consume menos que los hogares.", false, "«viel mehr als die Haushalte» – «Richtig»"),
  ]),
  "erinnerung-b2": listening("una charla con un investigador", "Seguir una entrevista larga sobre la memoria.", "En un podcast", "Una periodista y un investigador", [
    ["f", "Eva", "Herr Neumann, wie zuverlässig sind unsere Erinnerungen?", "Señor Neumann, ¿qué tan confiables son nuestros recuerdos?"],
    ["m", "Herr Neumann", "Weniger, als wir glauben. Unser Gedächtnis ist kein Archiv.", "Menos de lo que creemos. Nuestra memoria no es un archivo."],
    ["f", "Eva", "Sondern?", "¿Sino?"],
    ["m", "Herr Neumann", "Eher ein Erzähler. Jedes Mal, wenn wir uns erinnern, verändern wir die Geschichte ein wenig.", "Más bien un narrador. Cada vez que recordamos, cambiamos un poco la historia."],
    ["f", "Eva", "Aber mein erster Schultag hat sich mir tief eingeprägt!", "¡Pero mi primer día de escuela me quedó grabado a fuego!"],
    ["m", "Herr Neumann", "Beschreiben Sie ihn doch einmal.", "Descríbalo, a ver."],
    ["f", "Eva", "Ich stehe vor der Schule, in einem roten Mantel, und winke.", "Estoy parada delante de la escuela, con un tapado rojo, y saludo."],
    ["m", "Herr Neumann", "Interessant. Sie sehen sich also von außen?", "Interesante. ¿O sea que se ve desde afuera?"],
    ["f", "Eva", "Ja. Moment … Das ist ja das Foto auf dem Klavier meiner Eltern!", "Sí. Un momento… ¡Pero si es la foto que está sobre el piano de mis padres!"],
    ["m", "Herr Neumann", "Eben. Bilder ersetzen oft die eigene Erinnerung.", "Exacto. Las imágenes muchas veces reemplazan el recuerdo propio."],
    ["f", "Eva", "Und was bleibt dann wirklich von uns?", "¿Y entonces qué queda de nosotros de verdad?"],
    ["m", "Herr Neumann", "Gerüche zum Beispiel. Und das, was wir einander erzählen.", "Los olores, por ejemplo. Y lo que nos contamos unos a otros."],
  ], [
    ch("¿Con qué compara la memoria el investigador?", ["Con un narrador", "Con un archivo", "Con una cámara", "Con un sueño"], "«Eher ein Erzähler»"),
    ch("¿Qué pasa cada vez que recordamos?", ["Cambiamos un poco la historia", "Mejora la memoria", "Olvidamos un detalle", "No pasa nada"], "«verändern wir die Geschichte ein wenig»"),
    ch("¿De dónde viene en realidad el recuerdo de Eva?", ["De una foto", "De un sueño", "De una película", "De un libro"], "«Das ist ja das Foto auf dem Klavier»"),
    ch("¿Qué pista le hizo sospechar al investigador?", ["Que se veía desde afuera", "El color del tapado", "La fecha", "Que saludaba"], "«Sie sehen sich also von außen?»"),
    tf("Según él, los recuerdos son totalmente confiables.", false, "«Weniger, als wir glauben»"),
    tf("Menciona los olores como algo que perdura.", true, "«Gerüche zum Beispiel»"),
  ]),
};

const T: Record<string, Lesson> = {
  "humor-b2": thema("palabras del humor", "🎭", "Sumar palabras sobre la risa.", ["Estas palabras aparecen cuando se habla de humor."], ["Humor."], [
    w("die Schadenfreude", "la alegría por el mal ajeno", "😏", "Die Schadenfreude stand ihm ins Gesicht geschrieben.", "La alegría por el mal ajeno se le notaba en la cara."),
    w("die Satire", "la sátira", "📰", "Die Satire wurde für eine echte Nachricht gehalten.", "La sátira fue tomada por una noticia de verdad."),
    w("der Lachanfall", "el ataque de risa", "🤣", "Der Lachanfall kam mitten in der Trauerrede.", "El ataque de risa llegó en pleno discurso fúnebre."),
  ], [
    cz("Der ___ kam mitten in der Trauerrede.", "El ataque de risa llegó en pleno discurso fúnebre.", ["Lachanfall", "Beifall", "Unfall", "Durchfall"], "Lachanfall", "«lachen» + «Anfall»."),
    cz("Die ___ wurde für eine echte Nachricht gehalten.", "La sátira fue tomada por una noticia de verdad.", ["Satire", "Garantie", "Therapie", "Lotterie"], "Satire", "Critica exagerando."),
    { kind: "build", es: "La alegría por el mal ajeno se le notaba en la cara", answer: "Die Schadenfreude stand ihm ins Gesicht geschrieben", extra: ["ihn", "im", "schreiben"] },
    { kind: "write", es: "Decí que la sátira fue tomada por una noticia de verdad.", references: ["Die Satire wurde für eine echte Nachricht gehalten", "Man hielt die Satire für eine echte Nachricht"] },
    { kind: "dictation", de: "Der Lachanfall kam mitten in der Trauerrede", es: "El ataque de risa llegó en pleno discurso fúnebre" },
  ], "La caída", "Dos hermanos en la vereda", [
    ["m", "Tim", "Du lachst? Ich bin gerade in eine Pfütze gefallen!", "¿Te reís? ¡Me acabo de caer en un charco!"],
    ["f", "Mia", "Entschuldigung, das ist reine Schadenfreude.", "Perdón, es pura alegría por el mal ajeno."],
    ["m", "Tim", "Hilf mir lieber hoch!", "¡Mejor ayudame a levantarme!"],
    ["f", "Mia", "Gleich. Kannst du für das Video noch einmal fallen?", "Ya va. ¿Te podés caer otra vez para el video?"],
  ], [
    ch("¿Qué le pasó a Tim?", ["Se cayó en un charco", "Perdió el celular", "Lo mojó un auto", "Se lastimó la cabeza"], "«in eine Pfütze gefallen»"),
    ch("¿Qué le pide Mia?", ["Que se caiga de nuevo", "Que se levante", "Que no llore", "Que la perdone"], "«Kannst du für das Video noch einmal fallen?»"),
    tf("Mia lo ayuda enseguida.", false, "«Gleich»"),
  ]),
  "aufschieben-b2": thema("palabras de la postergación", "📆", "Sumar palabras sobre plazos y excusas.", ["Estas palabras aparecen cuando algo no se termina."], ["Plazos."], [
    w("der Abgabetermin", "la fecha de entrega", "📆", "Der Abgabetermin rückt bedrohlich näher.", "La fecha de entrega se acerca de manera amenazante."),
    w("die Aufschieberitis", "la «postergatitis»", "🦥", "Die Aufschieberitis ist in unserer Familie erblich.", "La «postergatitis» es hereditaria en nuestra familia."),
    w("die Selbstdisziplin", "la autodisciplina", "🏋️", "Die Selbstdisziplin fehlt mir vor allem abends.", "La autodisciplina me falta sobre todo a la noche."),
  ], [
    cz("Der ___ rückt bedrohlich näher.", "La fecha de entrega se acerca de manera amenazante.", ["Abgabetermin", "Arzttermin", "Feiertag", "Kalender"], "Abgabetermin", "«Abgabe» = entrega."),
    cz("Die ___ fehlt mir vor allem abends.", "La autodisciplina me falta sobre todo a la noche.", ["Selbstdisziplin", "Selbstbedienung", "Selbstständigkeit", "Medizin"], "Selbstdisziplin", "Obligarse a uno mismo."),
    { kind: "build", es: "La «postergatitis» es hereditaria en nuestra familia", answer: "Die Aufschieberitis ist in unserer Familie erblich", extra: ["unsere", "Der", "sind"] },
    { kind: "write", es: "Decí que la autodisciplina te falta sobre todo a la noche.", references: ["Die Selbstdisziplin fehlt mir vor allem abends", "Abends fehlt mir vor allem die Selbstdisziplin"] },
    { kind: "dictation", de: "Der Abgabetermin rückt bedrohlich näher", es: "La fecha de entrega se acerca de manera amenazante" },
  ], "Herencia familiar", "Un padre y su hija", [
    ["m", "Tom", "Mia, dein Aufsatz muss morgen fertig sein!", "¡Mia, tu redacción tiene que estar lista mañana!"],
    ["f", "Mia", "Die Aufschieberitis ist in unserer Familie erblich, Papa.", "La «postergatitis» es hereditaria en nuestra familia, papá."],
    ["m", "Tom", "Unsinn. Von wem solltest du das haben?", "Pavadas. ¿De quién lo habrías sacado?"],
    ["f", "Mia", "Im Flur steht seit Dezember unser Weihnachtsbaum. Es ist Mai.", "En el pasillo está desde diciembre nuestro árbol de Navidad. Estamos en mayo."],
  ], [
    ch("¿Qué tiene que terminar Mia?", ["Una redacción", "Un dibujo", "Un examen", "Una carta"], "«dein Aufsatz»"),
    ch("¿Qué prueba presenta contra su padre?", ["El árbol de Navidad en mayo", "Su mesa desordenada", "Una multa", "Un libro"], "«seit Dezember unser Weihnachtsbaum»"),
    tf("Tom siempre hace todo a tiempo.", false, "El árbol sigue ahí desde diciembre."),
  ]),
  "wasser-b2": thema("palabras del agua", "🚱", "Sumar palabras sobre escasez y consumo.", ["Estas palabras aparecen en noticias sobre sequías."], ["Agua."], [
    w("das Trinkwasser", "el agua potable", "🚰", "Das Trinkwasser stammt aus zweihundert Metern Tiefe.", "El agua potable viene de doscientos metros de profundidad."),
    w("das Grundwasser", "el agua subterránea", "⛲", "Das Grundwasser sinkt seit Jahren.", "El agua subterránea baja desde hace años."),
    w("der Wasserverbrauch", "el consumo de agua", "📊", "Der Wasserverbrauch steigt im Sommer sprunghaft an.", "El consumo de agua sube de golpe en verano."),
  ], [
    cz("Das ___ sinkt seit Jahren.", "El agua subterránea baja desde hace años.", ["Grundwasser", "Grundstück", "Mineralwasser", "Hochwasser"], "Grundwasser", "La que está bajo tierra."),
    cz("Der ___ steigt im Sommer sprunghaft an.", "El consumo de agua sube de golpe en verano.", ["Wasserverbrauch", "Wasserhahn", "Wasserfall", "Verbraucher"], "Wasserverbrauch", "Cuánta agua se gasta."),
    { kind: "build", es: "El agua potable viene de doscientos metros de profundidad", answer: "Das Trinkwasser stammt aus zweihundert Metern Tiefe", extra: ["von", "Der", "tief"] },
    { kind: "write", es: "Decí que el agua subterránea baja desde hace años.", references: ["Das Grundwasser sinkt seit Jahren", "Seit Jahren sinkt das Grundwasser"] },
    { kind: "dictation", de: "Der Wasserverbrauch steigt im Sommer sprunghaft an", es: "El consumo de agua sube de golpe en verano" },
  ], "En el restaurante", "Un cliente y una moza", [
    ["m", "Max", "Neun Euro für eine Flasche Wasser?", "¿Nueve euros por una botella de agua?"],
    ["f", "Lea", "Es stammt aus zweihundert Metern Tiefe.", "Viene de doscientos metros de profundidad."],
    ["m", "Max", "Das Trinkwasser aus der Leitung auch, und das ist fast umsonst.", "El agua potable de la canilla también, y es casi gratis."],
    ["f", "Lea", "Aber unseres hat eine sehr schöne Flasche.", "Pero la nuestra tiene una botella muy linda."],
  ], [
    ch("¿Qué le parece excesivo a Max?", ["El precio del agua", "El tamaño de la botella", "La propina", "La espera"], "«Neun Euro für eine Flasche Wasser?»"),
    ch("¿Cuál es el último argumento de Lea?", ["La botella es linda", "Es más sana", "Es importada", "Es gratis"], "«eine sehr schöne Flasche»"),
    tf("Según Max, el agua de la canilla es carísima.", false, "«fast umsonst»"),
  ]),
  "erinnerung-b2": thema("palabras de la memoria", "📔", "Sumar palabras sobre recuerdos.", ["Estas palabras aparecen cuando hablás del pasado."], ["Memoria."], [
    w("die Gedächtnislücke", "la laguna (de memoria)", "🕳️", "Die Gedächtnislücke kam ihm sehr gelegen.", "La laguna de memoria le vino muy bien."),
    w("das Langzeitgedächtnis", "la memoria a largo plazo", "🐘", "Das Langzeitgedächtnis lässt ihn nie im Stich.", "La memoria a largo plazo nunca lo deja en banda."),
    w("die Truhe", "el baúl", "📦", "Die Truhe steckt voller Geschichten.", "El baúl está lleno de historias."),
  ], [
    cz("Die ___ kam ihm sehr gelegen.", "La laguna de memoria le vino muy bien.", ["Gedächtnislücke", "Zahnlücke", "Gedenktafel", "Marktlücke"], "Gedächtnislücke", "«Lücke» = hueco."),
    cz("Die ___ steckt voller Geschichten.", "El baúl está lleno de historias.", ["Truhe", "Ruhe", "Kuh", "Uhr"], "Truhe", "Un cajón grande con tapa."),
    { kind: "build", es: "La memoria a largo plazo nunca lo deja en banda", answer: "Das Langzeitgedächtnis lässt ihn nie im Stich", extra: ["ihm", "lassen", "Der"] },
    { kind: "write", es: "Decí que el baúl está lleno de historias.", references: ["Die Truhe steckt voller Geschichten", "Die Truhe ist voller Geschichten"] },
    { kind: "dictation", de: "Die Gedächtnislücke kam ihm sehr gelegen", es: "La laguna de memoria le vino muy bien" },
  ], "Cartas en el altillo", "Una nieta y su abuelo", [
    ["f", "Lea", "Opa, auf dem Dachboden liegen Liebesbriefe. Wer ist Hannelore?", "Abuelo, en el altillo hay cartas de amor. ¿Quién es Hannelore?"],
    ["m", "Opa", "Hannelore? Da habe ich leider eine Gedächtnislücke.", "¿Hannelore? Ahí lamentablemente tengo una laguna."],
    ["f", "Lea", "Es sind dreiundvierzig Briefe.", "Son cuarenta y tres cartas."],
    ["m", "Opa", "Vierundvierzig. Einer fehlt.", "Cuarenta y cuatro. Falta una."],
  ], [
    ch("¿Qué encontró Lea?", ["Cartas de amor", "Fotos", "Dinero", "Un diario"], "«Liebesbriefe»"),
    ch("¿Cómo se delata el abuelo?", ["Sabe cuántas cartas eran", "Se pone colorado", "Dice la verdad enseguida", "Llora"], "«Vierundvierzig. Einer fehlt»"),
    tf("El abuelo de verdad olvidó a Hannelore.", false, "Recuerda hasta el número de cartas."),
  ]),
};

const F = {
  "humor-b2": { prompt: "Escribí un comentario: ¿de qué se puede hacer chistes y de qué no? Contá un caso, explicá el papel de la ironía en internet y fijá tu límite.", focus: ["Über Humor lässt sich … / auf Kosten …", "Ironie wird … missverstanden", "sich selbst (nicht) so ernst nehmen / Lachen hilft, …"], minSentences: 7 },
  "aufschieben-b2": { prompt: "Escribí un artículo breve sobre postergar tareas: un ejemplo tuyo, posibles causas, una excusa típica y dos estrategias que recomendarías.", focus: ["Ich schiebe … vor mir her", "Mit … hat das wenig zu tun / angeblich", "in kleine Schritte zerlegen / Sobald …"], minSentences: 7 },
  "wasser-b2": { prompt: "Tu ciudad tiene sequía. Escribí una propuesta al intendente: describí la situación, qué usos prohibirías, quién debería pagar más y qué habría que reparar.", focus: ["so wenig Wasser wie nie zuvor / … ist vorerst verboten", "Wer mehr verbraucht, sollte …", "geht … verloren / keine Selbstverständlichkeit"], minSentences: 7 },
  "erinnerung-b2": { prompt: "Contá un recuerdo de infancia con detalles (olores, sonidos). Después preguntate si fue así de verdad y qué importancia tiene contar historias.", focus: ["Wenn ich mich recht entsinne, … / hat sich mir eingeprägt", "Gerüche wecken Erinnerungen an …", "Im Rückblick … / gerät in Vergessenheit"], minSentences: 7 },
};

export const PACK_LEBEN_60: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
