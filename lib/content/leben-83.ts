// C1: hablar en público, discutir con una oficina, verbos separables o no, presión del grupo.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("rede-c1", "Hablar en público", "🎤", "C1", "Empezar, sostener y rescatar un discurso delante de gente.", [
    lesson("c1-rd-faden", "El hilo perdido", "Estructurar un discurso y salir de un blanco.", "📝", [
      v("Ich habe den Faden verloren.", "Perdí el hilo.", "🧵", "Ich habe den Faden verloren. Und das Publikum den Bus.", "Perdí el hilo. Y el público, el colectivo."),
      v("Darf ich kurz ausholen?", "¿Puedo irme un poco atrás para explicarlo?", "🕰️", "Darf ich kurz ausholen? Es begann mit den Dinosauriern.", "¿Puedo irme un poco atrás para explicarlo? Todo empezó con los dinosaurios.", "«ausholen» = empezar desde lejos una explicación."),
      v("Damit komme ich zum Schluss.", "Con esto llego al final.", "🏁", "Damit komme ich zum Schluss. Der Satz bekam den größten Applaus.", "Con esto llego al final. La frase se llevó el mayor aplauso."),
      v("Ich will Sie nicht auf die Folter spannen.", "No quiero tenerlo en vilo.", "🎻", "Ich will Sie nicht auf die Folter spannen. Obwohl es mir Spaß macht.", "No quiero tenerlo en vilo. Aunque me divierte.", "Se dice cuando alguien espera una noticia con impaciencia."),
      v("Um es auf den Punkt zu bringen: Es fehlt Geld.", "Para decirlo en dos palabras: falta plata.", "📍", "Um es auf den Punkt zu bringen: Es fehlt Geld. Um es noch kürzer zu sagen: Hilfe.", "Para decirlo en dos palabras: falta plata. Para decirlo todavía más corto: ayuda.", "«etwas auf den Punkt bringen» = resumir lo esencial."),
      v("Mir ist das Herz in die Hose gerutscht.", "Se me cayó el alma a los pies del miedo.", "😨", "Mir ist das Herz in die Hose gerutscht. Dort war es wenigstens warm.", "Se me cayó el alma a los pies del miedo. Por lo menos ahí estaba calentito.", "Literal: «el corazón se me resbaló al pantalón»."),
    ], [
      cz("Ich habe den ___ verloren.", "Perdí el hilo.", ["Faden", "Fahnen", "Boden", "Laden"], "Faden", "«der Faden» = el hilo."),
      cz("Damit komme ich ___ Schluss.", "Con esto llego al final.", ["zum", "zur", "am", "im"], "zum", "«der Schluss»: zu + dem."),
      cz("Ich will Sie nicht auf die ___ spannen.", "No quiero tenerlo en vilo.", ["Folter", "Treppe", "Fahrt", "Bühne"], "Folter", "Expresión fija."),
      cz("___ ist das Herz in die Hose gerutscht.", "Se me cayó el alma a los pies del miedo.", ["Mir", "Mich", "Mein", "Ich"], "Mir", "Dativo de la persona afectada."),
      { kind: "build", es: "¿Puedo irme un poco atrás para explicarlo?", answer: "Darf ich kurz ausholen", extra: ["kurze", "ausgeholt", "dürfen"] },
      { kind: "write", es: "Decí que perdiste el hilo.", references: ["Ich habe den Faden verloren", "Jetzt habe ich den Faden verloren"] },
      { kind: "dictation", de: "Damit komme ich zum Schluss", es: "Con esto llego al final" },
      { kind: "speak", de: "Ich habe den Faden verloren", es: "Perdí el hilo" },
    ], "El brindis", "Un hermano habla en un casamiento", [
      ["m", "Jan", "Liebe Gäste, darf ich kurz ausholen?", "Queridos invitados, ¿puedo irme un poco atrás?"],
      ["f", "Mia", "Bitte nicht, Jan. Die Suppe wird kalt.", "Por favor, no, Jan. Se enfría la sopa."],
      ["m", "Jan", "Es war ein Dienstag im Jahr 1987. Meine Schwester wurde geboren, und ich bekam ein Fahrrad.", "Era un martes de 1987. Nació mi hermana y a mí me dieron una bicicleta."],
      ["f", "Mia", "Und worauf willst du hinaus?", "¿Y a dónde querés llegar?"],
      ["m", "Jan", "Jetzt habe ich den Faden verloren. Aber das Fahrrad war toll.", "Ahora perdí el hilo. Pero la bicicleta era genial."],
    ], [
      ch("¿Qué quiere Mia que haga su hermano?", ["Que sea breve", "Que cante", "Que cuente más", "Que sirva la sopa"], "«Die Suppe wird kalt»"),
      ch("¿Qué recuerda Jan con más cariño de aquel día?", ["La bicicleta", "La sopa", "El martes", "La fiesta"], "«Aber das Fahrrad war toll»"),
      tf("Jan termina el discurso con una idea clara.", false, "«Jetzt habe ich den Faden verloren»"),
    ], ["Un discurso en alemán se sostiene con frases que guían al oyente: «Darf ich kurz ausholen?» (abre una explicación larga), «Um es auf den Punkt zu bringen» (resume) y «Damit komme ich zum Schluss» (cierra).", "Si te quedás en blanco, admitirlo suele funcionar mejor que el silencio: «Jetzt habe ich den Faden verloren. Wo war ich?»."], []),
  ], "Sos un/a entrenador/a de oratoria alemán/a. Tratás de usted. El usuario tiene que dar un discurso mañana. Le pedís que empiece, lo interrumpís como si fueras el público y le das consejos concretos.", "Guten Tag! Der Saal ist voll, das Licht geht an. Bitte, fangen Sie an.", "¡Buen día! La sala está llena, se prende la luz. Por favor, empiece."),

  unit("einspruch-c1", "Pelear con una oficina", "🏛️", "C1", "Reclamar por escrito, entender cartas oficiales y no rendirse.", [
    lesson("c1-es-amt", "El expediente", "Reclamar con firmeza en alemán administrativo.", "🗂️", [
      v("Hiermit lege ich Einspruch ein.", "Por la presente presento un recurso.", "✍️", "Hiermit lege ich Einspruch ein. Mit freundlichen Grüßen und zusammengebissenen Zähnen.", "Por la presente presento un recurso. Saludos cordiales y con los dientes apretados.", "«Einspruch einlegen» es la fórmula fija contra una multa o una decisión."),
      v("Das entzieht sich meiner Kenntnis.", "No tengo conocimiento de eso.", "🙅", "Das entzieht sich meiner Kenntnis. Sagte der Beamte und zeigte auf das Schild «Auskunft».", "No tengo conocimiento de eso. Dijo el empleado, y señaló el cartel de «Informes».", "«sich entziehen» + dativo. Muy formal: «no lo sé»."),
      v("Dafür bin ich nicht zuständig.", "Eso no me corresponde a mí.", "🚪", "Dafür bin ich nicht zuständig. Zuständig ist Zimmer 12, und Zimmer 12 gibt es nicht.", "Eso no me corresponde a mí. Le corresponde a la oficina 12, y la oficina 12 no existe."),
      v("Der Bescheid ist fehlerhaft.", "La resolución tiene errores.", "📄", "Der Bescheid ist fehlerhaft. Ich heiße nicht «Musterfrau».", "La resolución tiene errores. Yo no me llamo «Fulana de Tal».", "«der Bescheid» = decisión escrita de una oficina pública."),
      v("Setzen Sie mir das bitte schriftlich auf.", "Redácteme eso por escrito, por favor.", "🖋️", "Setzen Sie mir das bitte schriftlich auf. Und zwar ohne Kleingedrucktes.", "Redácteme eso por escrito, por favor. Y sin letra chica."),
      v("Ich lasse mich nicht abwimmeln.", "No me van a sacar de encima.", "🪨", "Ich lasse mich nicht abwimmeln. Ich habe Brote und ein Kissen dabei.", "No me van a sacar de encima. Traje sándwiches y un almohadón.", "«jemanden abwimmeln» (coloquial) = sacárselo de encima."),
    ], [
      cz("Hiermit ___ ich Einspruch ein.", "Por la presente presento un recurso.", ["lege", "legt", "stelle", "liege"], "lege", "«Einspruch einlegen»."),
      cz("Das entzieht sich ___ Kenntnis.", "No tengo conocimiento de eso.", ["meiner", "meine", "meinen", "meines"], "meiner", "«sich entziehen» + dativo femenino."),
      cz("Dafür bin ich nicht ___.", "Eso no me corresponde a mí.", ["zuständig", "zuverlässig", "zufällig", "zukünftig"], "zuständig", "«zuständig für» = responsable de."),
      cz("Ich lasse mich nicht ___.", "No me van a sacar de encima.", ["abwimmeln", "abgewimmelt", "einwickeln", "abwischen"], "abwimmeln", "«sich lassen» + infinitivo."),
      { kind: "build", es: "Redácteme eso por escrito, por favor", answer: "Setzen Sie mir das bitte schriftlich auf", extra: ["mich", "schriftliche", "sitzen"] },
      { kind: "write", es: "Decí que la resolución tiene errores.", references: ["Der Bescheid ist fehlerhaft", "Dieser Bescheid ist fehlerhaft"] },
      { kind: "dictation", de: "Hiermit lege ich Einspruch ein", es: "Por la presente presento un recurso" },
      { kind: "speak", de: "Ich lasse mich nicht abwimmeln", es: "No me van a sacar de encima" },
    ], "La multa del muerto", "Una mujer reclama en una ventanilla", [
      ["f", "Frau Lenz", "Hier steht, mein Großvater sei gestern zu schnell gefahren.", "Acá dice que mi abuelo ayer manejó demasiado rápido."],
      ["m", "Herr Roth", "Und?", "¿Y?"],
      ["f", "Frau Lenz", "Er ist seit 1994 tot. Der Bescheid ist fehlerhaft.", "Murió en 1994. La resolución tiene errores."],
      ["m", "Herr Roth", "Dann muss er persönlich Einspruch einlegen.", "Entonces tiene que presentar el recurso él en persona."],
      ["f", "Frau Lenz", "Gern. Welches Zimmer?", "Con gusto. ¿Qué oficina?"],
      ["m", "Herr Roth", "Dafür bin ich nicht zuständig.", "Eso no me corresponde a mí."],
    ], [
      ch("¿Por qué es absurda la multa?", ["El abuelo murió hace décadas", "El auto no existe", "Ella no maneja", "La fecha es futura"], "«Er ist seit 1994 tot»"),
      ch("¿Qué exige el empleado?", ["Que reclame el abuelo en persona", "Que ella pague", "Que traiga fotos", "Que vuelva mañana"], "«Dann muss er persönlich Einspruch einlegen»"),
      tf("El empleado le indica la oficina.", false, "«Dafür bin ich nicht zuständig»"),
    ], ["El alemán administrativo prefiere sustantivos con verbos fijos: «Einspruch einlegen» (contra una multa), «Widerspruch einlegen» (contra una resolución de una oficina), «einen Antrag stellen» (presentar una solicitud).", "En una carta de reclamo alcanzan tres partes: «Hiermit lege ich Einspruch gegen … ein», el motivo («Begründung») y un pedido de respuesta por escrito. Los plazos figuran al final de la carta recibida: conviene leerlos primero."], []),
  ], "Trabajás en una oficina pública alemana y seguís las reglas al pie de la letra. Tratás de usted. El usuario viene a reclamar por una multa que no le corresponde. Le pedís formularios, plazos y números, pero si argumenta bien, lo ayudás.", "Der Nächste, bitte. Haben Sie eine Nummer? Ohne Nummer sind Sie nicht hier.", "El que sigue, por favor. ¿Tiene número? Sin número, usted no está acá."),

  unit("umfahren-c1", "El mismo verbo, lo contrario", "🚧", "C1", "Verbos que cambian de sentido según el acento y si se separan.", [
    lesson("c1-uf-praefix", "¿Rodear o atropellar?", "Distinguir verbos separables e inseparables por el acento.", "🛞", [
      v("Bitte umfahren Sie die Baustelle.", "Por favor, rodee la obra.", "↪️", "Bitte umfahren Sie die Baustelle. Umfahren, nicht mitnehmen.", "Por favor, rodee la obra. Rodearla, no llevársela.", "umFAHren, inseparable: rodear. El acento va en el verbo."),
      v("Er fährt den Briefkasten um.", "Se lleva puesto el buzón.", "📮", "Er fährt den Briefkasten um. Zum dritten Mal in diesem Monat.", "Se lleva puesto el buzón. Por tercera vez este mes.", "UMfahren, separable: atropellar, derribar. El acento va en el prefijo."),
      v("Ich durchschaue dich.", "A vos te calo.", "🕵️", "Ich durchschaue dich. Du hast den Pudding versteckt.", "A vos te calo. Escondiste el flan.", "durchSCHAUen, inseparable: descubrir las intenciones de alguien."),
      v("Sie unterstellt mir böse Absichten.", "Me atribuye malas intenciones.", "😠", "Sie unterstellt mir böse Absichten. Dabei wollte ich nur ihr Fahrrad unterstellen.", "Me atribuye malas intenciones. Y yo solo quería guardar su bicicleta.", "unterSTELLen + dativo: atribuir algo malo. UNterstellen (separable): guardar bajo techo."),
      v("Die Fähre setzt uns ans andere Ufer über.", "El ferry nos cruza a la otra orilla.", "⛴️", "Die Fähre setzt uns ans andere Ufer über. Der Kapitän übersetzt dabei Gedichte.", "El ferry nos cruza a la otra orilla. Mientras tanto, el capitán traduce poemas.", "ÜBersetzen (separable): cruzar el agua. überSETZen: traducir."),
      v("Wiederholen Sie das bitte noch einmal.", "Repita eso una vez más, por favor.", "🔁", "Wiederholen Sie das bitte noch einmal. Und dann holen Sie mir den Ball wieder.", "Repita eso una vez más, por favor. Y después vaya a buscarme la pelota.", "wiederHOLen: repetir. WIEderholen (separable): ir a buscar de vuelta."),
    ], [
      cz("Er fährt den Briefkasten ___.", "Se lleva puesto el buzón.", ["um", "über", "unter", "durch"], "um", "Separable: el prefijo va al final."),
      cz("Bitte ___ Sie die Baustelle.", "Por favor, rodee la obra.", ["umfahren", "umgefahren", "fahren", "umfährt"], "umfahren", "Inseparable: rodear."),
      cz("Sie unterstellt ___ böse Absichten.", "Me atribuye malas intenciones.", ["mir", "mich", "ich", "mein"], "mir", "«jemandem etwas unterstellen»: dativo."),
      cz("Die Fähre setzt uns ans andere Ufer ___.", "El ferry nos cruza a la otra orilla.", ["über", "um", "unter", "wieder"], "über", "Separable: cruzar el agua."),
      { kind: "build", es: "Por favor, rodee la obra", answer: "Bitte umfahren Sie die Baustelle", extra: ["um", "fährt", "den"] },
      { kind: "write", es: "Decile a alguien que lo calás.", references: ["Ich durchschaue dich", "Dich durchschaue ich"] },
      { kind: "dictation", de: "Er fährt den Briefkasten um", es: "Se lleva puesto el buzón" },
      { kind: "speak", de: "Wiederholen Sie das bitte noch einmal", es: "Repita eso una vez más, por favor" },
    ], "La clase de manejo", "Una instructora y su alumno", [
      ["f", "Frau Aydin", "Da vorne steht ein Schild. Umfahren Sie es bitte.", "Ahí adelante hay un cartel. Rodéelo, por favor."],
      ["m", "Ben", "Wird gemacht!", "¡Hecho!"],
      ["f", "Frau Aydin", "Stopp! Sie haben es umgefahren! Ich sagte: umfahren!", "¡Pare! ¡Se lo llevó puesto! ¡Yo dije que lo rodeara!"],
      ["m", "Ben", "Genau das habe ich doch gemacht.", "Pero si eso es justo lo que hice."],
      ["f", "Frau Aydin", "Wir üben ab morgen auf dem Fahrrad. Und mit Wörterbuch.", "Desde mañana practicamos en bicicleta. Y con diccionario."],
    ], [
      ch("¿Qué hizo Ben con el cartel?", ["Lo derribó", "Lo rodeó", "Lo leyó", "Lo fotografió"], "«Sie haben es umgefahren!»"),
      ch("¿Qué quería la instructora?", ["Que lo rodeara", "Que lo derribara", "Que frenara", "Que lo leyera"], "«Umfahren Sie es bitte»"),
      tf("Ben confundió dos verbos que se escriben igual.", true, "«umfahren» y «umfahren» solo cambian en el acento."),
    ], ["Los prefijos durch-, über-, um-, unter- y wieder- pueden ser separables o no, y a veces el mismo verbo existe de las dos maneras. Si el acento cae en el prefijo, el verbo se separa y suele tener un sentido concreto: «Er fährt das Schild UM» (lo derriba).", "Si el acento cae en el verbo, no se separa y suele tener un sentido figurado: «Er umFÄHRT das Schild» (lo rodea). El participio también lo delata: «umgefahren» (derribado) frente a «umfahren» (rodeado)."], [{ title: "¿Se separa o no?", body: ["Acento en el prefijo: separable, con «ge» en el medio («umgefahren») y «zu» en el medio («umzufahren»). Acento en el verbo: inseparable, sin «ge» («umfahren») y con «zu» delante («zu umfahren»)."], examples: [{ de: "Er hat den Zaun umgefahren.", es: "Derribó la cerca con el auto." }, { de: "Er hat den Stau umfahren.", es: "Esquivó el embotellamiento." }, { de: "Sie hat den Brief übersetzt.", es: "Tradujo la carta." }, { de: "Der Fischer hat uns übergesetzt.", es: "El pescador nos cruzó a la otra orilla." }] }]),
  ], "Sos un/a instructor/a de manejo alemán/a muy nervioso/a. Tratás de usted. Das órdenes con verbos que cambian de sentido (umfahren, übersetzen, durchschauen) y le pedís al usuario que explique qué entendió antes de hacerlo.", "Vorsicht, ein Schild! Umfahren Sie es! Nein, nicht umfahren!", "¡Cuidado, un cartel! ¡Esquívelo! ¡No, no se lo lleve puesto!"),

  unit("gruppe-c1", "Ir contra la corriente", "🐟", "C1", "Resistir la presión del grupo y defender una opinión minoritaria.", [
    lesson("c1-gr-strom", "La única mano en alto", "Negarse y sostener una posición sin pelear.", "✋", [
      v("Ich schwimme gegen den Strom.", "Nado contra la corriente.", "🐟", "Ich schwimme gegen den Strom. Dort ist wenigstens Platz.", "Nado contra la corriente. Al menos ahí hay lugar."),
      v("Nur weil alle es tun, ist es nicht richtig.", "Que todos lo hagan no lo hace correcto.", "🐑", "Nur weil alle es tun, ist es nicht richtig. Sagte das Schaf und blieb stehen.", "Que todos lo hagan no lo hace correcto. Dijo la oveja, y se quedó parada."),
      v("Man muss auch mal Nein sagen können.", "También hay que saber decir que no.", "🛑", "Man muss auch mal Nein sagen können. Und danach nicht «vielleicht».", "También hay que saber decir que no. Y después no decir «quizás»."),
      v("Er hängt sein Fähnchen nach dem Wind.", "Se acomoda según sopla el viento.", "🚩", "Er hängt sein Fähnchen nach dem Wind. Bei Windstille hat er gar keine Meinung.", "Se acomoda según sopla el viento. Cuando no hay viento, no tiene ninguna opinión.", "Cambia de opinión según convenga."),
      v("Da mache ich nicht mit.", "En eso no participo.", "🙅", "Da mache ich nicht mit. Außer es gibt Kuchen.", "En eso no participo. Salvo que haya torta."),
      v("Ich stehe zu meiner Meinung.", "Mantengo mi opinión.", "🗿", "Ich stehe zu meiner Meinung. Sie steht hinter mir und friert.", "Mantengo mi opinión. Ella está atrás mío, muerta de frío.", "«zu etwas stehen» = sostenerlo, hacerse cargo."),
    ], [
      cz("Ich schwimme gegen den ___.", "Nado contra la corriente.", ["Strom", "Strand", "Sturm", "Storch"], "Strom", "«der Strom» = la corriente."),
      cz("Er hängt sein Fähnchen nach dem ___.", "Se acomoda según sopla el viento.", ["Wind", "Wald", "Regen", "Hemd"], "Wind", "Expresión fija."),
      cz("Ich stehe ___ meiner Meinung.", "Mantengo mi opinión.", ["zu", "an", "auf", "mit"], "zu", "«stehen zu» + dativo."),
      cz("Da mache ich nicht ___.", "En eso no participo.", ["mit", "an", "auf", "zu"], "mit", "«mitmachen» es separable."),
      { kind: "build", es: "Que todos lo hagan no lo hace correcto", answer: "Nur weil alle es tun, ist es nicht richtig", extra: ["ihn", "macht", "richtige"] },
      { kind: "write", es: "Decí que en eso no participás.", references: ["Da mache ich nicht mit", "Dabei mache ich nicht mit"] },
      { kind: "dictation", de: "Man muss auch mal Nein sagen können", es: "También hay que saber decir que no" },
      { kind: "speak", de: "Ich stehe zu meiner Meinung", es: "Mantengo mi opinión" },
    ], "La votación", "Un jefe hace votar a su equipo", [
      ["m", "Herr Brandt", "Alle sind für mein Projekt. Oder ist jemand dagegen?", "Todos están a favor de mi proyecto. ¿O alguien está en contra?"],
      ["f", "Frau Beck", "Ich. Eine Sauna im Serverraum ist keine gute Idee.", "Yo. Un sauna en la sala de servidores no es buena idea."],
      ["m", "Herr Brandt", "Die anderen dreißig haben zugestimmt.", "Los otros treinta aceptaron."],
      ["f", "Frau Beck", "Nur weil alle es tun, ist es nicht richtig. Fragen Sie sie einmal, ohne die Tür abzuschließen.", "Que todos lo hagan no lo hace correcto. Pregúnteles una vez sin cerrar la puerta con llave."],
      ["m", "Herr Brandt", "Na gut. Wer ist jetzt noch dafür?", "Bueno. ¿Quién sigue a favor?"],
      ["f", "Frau Beck", "Hören Sie? So klingt Ehrlichkeit.", "¿Escucha? Así suena la sinceridad."],
    ], [
      ch("¿Qué quiere construir el jefe?", ["Un sauna", "Una pileta", "Un bar", "Una cochera"], "«Eine Sauna im Serverraum»"),
      ch("¿Por qué habían aceptado los demás?", ["Se sentían presionados", "Amaban la idea", "Cobraron un premio", "No escucharon"], "«ohne die Tür abzuschließen»"),
      tf("Al final, treinta personas siguen a favor.", false, "Nadie contesta: se oye el silencio."),
    ], ["Para decir que no sin atacar, el alemán separa la persona del asunto: «Da mache ich nicht mit» rechaza la acción, no al grupo. «Ich stehe zu meiner Meinung» cierra la discusión sin levantar la voz.", "«Nur weil…, ist … nicht» desarma un argumento: «Nur weil es teuer ist, ist es nicht gut». Ojo: después de la subordinada, el verbo va primero."], []),
  ], "Sos parte de un grupo de amigos alemanes que quiere convencer al usuario de hacer algo que no quiere (saltar de un puente elástico, burlarse de alguien, firmar algo). Tuteás (du). Insistís con los argumentos típicos de grupo. Si se mantiene firme, terminás respetándolo.", "Ach komm, alle machen mit. Nur du nicht. Sei kein Spielverderber!", "Dale, participan todos. Menos vos. ¡No seas aguafiestas!"),

];

const R: Record<string, Lesson> = {
  "rede-c1": reading("Die kürzeste Rede", "Leer sobre una alcaldesa que no encontró sus papeles.", [], [], "Vier Wörter",
    ["Die Bürgermeisterin hatte eine Rede von vierzig Minuten vorbereitet, und der Wind hatte sie ihr in vier Sekunden aus der Hand gerissen. Nun flogen die Blätter über den Platz, und dreihundert Menschen sahen zu, wie die neue Brücke eingeweiht werden sollte. Ihr rutschte das Herz in die Hose. Im Kopf fand sie nur noch die Begrüßung.", "Sie sah die Brücke an, dann die Leute auf der anderen Seite des Flusses, die ihre Verwandten jahrelang nur mit dem Boot besucht hatten. «Geht hinüber», sagte sie. «Umarmt euch.» Dann schwieg sie. Eine Sekunde lang geschah nichts. Dann liefen die Menschen los, von beiden Seiten, und in der Mitte wurde gelacht und geweint. Die Zeitung nannte es die beste Rede ihrer Karriere. Die Blätter fand man Tage später im Fluss. Ein Angler hat sie getrocknet und gelesen. Er sagt, man habe nichts verpasst."],
    ["La intendenta había preparado un discurso de cuarenta minutos, y el viento se lo había arrancado de la mano en cuatro segundos. Ahora las hojas volaban por la plaza, y trescientas personas miraban cómo se iba a inaugurar el puente nuevo. Se le cayó el alma a los pies. En la cabeza solo encontró el saludo.", "Miró el puente, después a la gente de la otra orilla del río, que durante años había visitado a sus parientes solo en bote. «Crucen», dijo. «Abrácense». Después se calló. Durante un segundo no pasó nada. Después la gente salió corriendo, desde los dos lados, y en el medio hubo risas y llantos. El diario lo llamó el mejor discurso de su carrera. Las hojas aparecieron días después en el río. Un pescador las secó y las leyó. Dice que nadie se perdió nada."],
    [
      ch("¿Qué le pasó al discurso preparado?", ["Se lo llevó el viento", "Lo olvidó en su casa", "Se lo robaron", "Lo leyó entero"], "«der Wind hatte sie ihr in vier Sekunden aus der Hand gerissen»"),
      ch("¿Por qué era importante el puente?", ["Unía a familias separadas por el río", "Era muy caro", "Era el más largo", "Atraía turistas"], "«ihre Verwandten jahrelang nur mit dem Boot besucht»"),
      ch("¿Qué opina el pescador del texto original?", ["Que no valía la pena", "Que era brillante", "Que era ilegible", "Que debía publicarse"], "«man habe nichts verpasst»"),
      tf("La intendenta improvisó un texto largo.", false, "«Geht hinüber» y «Umarmt euch», nada más."),
      tf("La gente reaccionó de inmediato, sin dudar.", false, "«Eine Sekunde lang geschah nichts»"),
      tf("El diario elogió el discurso.", true, "«die beste Rede ihrer Karriere»"),
    ]),
  "einspruch-c1": reading("Formular 27b", "Leer sobre un formulario que nadie podía conseguir.", [], [], "Das Formular gibt es nicht",
    ["Um das Formular 27b zu bekommen, brauchte Frau Aydin eine Bescheinigung, und die Bescheinigung bekam nur, wer das Formular 27b vorlegen konnte. Dreimal hatte man sie weggeschickt. Beim vierten Mal brachte sie einen Klappstuhl mit, setzte sich in den Flur und strickte. Um zwölf boten ihr zwei andere Wartende Kekse an. Um drei saßen dort elf Leute auf Klappstühlen.", "Am zweiten Tag gab es eine Kaffeekanne, am dritten einen Chor. Der Leiter des Amtes, der in zwanzig Jahren nie im Flur gewesen war, kam heraus, um sich über den Lärm zu beschweren. Man reichte ihm eine Tasse und erklärte ihm die Lage. Er lachte, dann nicht mehr. Er ging zurück und suchte das Formular selbst. Nach zwei Stunden kam er mit staubigem Anzug wieder. Das Formular sei 1998 abgeschafft worden, sagte er leise. Man habe nur vergessen, es jemandem mitzuteilen. Frau Aydin bekam ihren Stempel. Den Schal bekam der Leiter."],
    ["Para conseguir el formulario 27b, la señora Aydin necesitaba un certificado, y el certificado solo lo recibía quien pudiera presentar el formulario 27b. Tres veces la habían mandado a su casa. La cuarta vez llevó una silla plegable, se sentó en el pasillo y se puso a tejer. A las doce, otras dos personas que esperaban le ofrecieron galletitas. A las tres había ahí once personas en sillas plegables.", "El segundo día hubo una cafetera; el tercero, un coro. El director de la oficina, que en veinte años nunca había estado en el pasillo, salió a quejarse del ruido. Le alcanzaron una taza y le explicaron la situación. Se rió; después ya no. Volvió adentro y buscó el formulario él mismo. A las dos horas regresó con el traje lleno de polvo. El formulario había sido eliminado en 1998, dijo en voz baja. Solo se habían olvidado de comunicárselo a alguien. La señora Aydin recibió su sello. La bufanda la recibió el director."],
    [
      ch("¿Cuál era la trampa del trámite?", ["Cada papel exigía tener el otro", "Era muy caro", "Había que hablar inglés", "La oficina estaba cerrada"], "«nur, wer das Formular 27b vorlegen konnte»"),
      ch("¿Cómo protestó Frau Aydin?", ["Se quedó tejiendo en el pasillo", "Gritó", "Escribió al diario", "Contrató un abogado"], "«setzte sich in den Flur und strickte»"),
      ch("¿Qué descubrió el director?", ["Que el formulario ya no existía", "Que ella mentía", "Que faltaba una firma", "Que había dos formularios"], "«1998 abgeschafft worden»"),
      tf("Frau Aydin esperó siempre sola.", false, "«saßen dort elf Leute auf Klappstühlen»"),
      tf("El director recorría el pasillo a menudo.", false, "«nie im Flur gewesen war»"),
      tf("Al final, el director recibió la bufanda.", true, "«Den Schal bekam der Leiter»"),
    ]),
  "umfahren-c1": reading("Der wörtliche Kapitän", "Leer sobre un malentendido entre dos orillas.", [], [], "Übersetzen",
    ["Am Fluss hing ein Schild: «Wir setzen Sie über. Zwei Euro.» Eine Touristin las es, stieg in das Boot und gab dem Fährmann einen dicken Roman auf Finnisch. Der Mann sah das Buch an, dann das Ufer. Er sei kein Übersetzer, erklärte er, er setze nur über. Die Frau verstand kein Wort, nickte aber zufrieden und schlief in der Sonne ein.", "Der Fährmann war ein höflicher Mensch. Er kaufte sich ein Wörterbuch. Jeden Abend, wenn er niemanden mehr übersetzen musste, übersetzte er eine Seite. Es dauerte sechs Winter. Dann schickte er das Manuskript an die Adresse, die vorn im Buch stand. Einige Wochen später kam die Touristin zurück. Sie sei die Autorin, sagte sie auf Deutsch, das habe sie inzwischen gelernt, um sich bei ihm zu bedanken. Der Verlag wolle das Buch drucken. Er habe den Schluss allerdings ein wenig verändert. «Er war traurig», sagte der Fährmann. «Ich habe ihn umfahren.»"],
    ["En el río colgaba un cartel: «Lo cruzamos. Dos euros». Una turista lo leyó, subió al bote y le dio al barquero una novela gorda en finés. El hombre miró el libro, después la orilla. Que él no era traductor, explicó, que él solo cruzaba gente. La mujer no entendió una palabra, pero asintió contenta y se quedó dormida al sol.", "El barquero era una persona educada. Se compró un diccionario. Cada noche, cuando ya no tenía que cruzar a nadie, traducía una página. Tardó seis inviernos. Después mandó el manuscrito a la dirección que figuraba al principio del libro. Unas semanas más tarde volvió la turista. Que ella era la autora, dijo en alemán, que mientras tanto lo había aprendido para agradecerle. Que la editorial quería imprimir el libro. Eso sí, él había cambiado un poco el final. «Era triste», dijo el barquero. «Lo esquivé»."],
    [
      ch("¿Qué confundió la turista?", ["Cruzar el río con traducir", "El precio con la hora", "El bote con un tren", "El alemán con el inglés"], "«Er sei kein Übersetzer, erklärte er, er setze nur über»"),
      ch("¿Cuánto tardó el barquero?", ["Seis inviernos", "Seis semanas", "Un verano", "Un año"], "«Es dauerte sechs Winter»"),
      ch("¿Qué hizo con el final del libro?", ["Lo cambió porque era triste", "Lo borró por error", "Lo copió igual", "No lo entendió"], "«Er war traurig»"),
      tf("La turista era la autora de la novela.", true, "«Sie sei die Autorin»"),
      tf("El barquero ya sabía finés.", false, "«Er kaufte sich ein Wörterbuch»"),
      tf("La autora aprendió alemán para darle las gracias.", true, "«um sich bei ihm zu bedanken»"),
    ]),
  "gruppe-c1": reading("Das falsche Lied", "Leer sobre un coro y una nota equivocada.", [], [], "Eine Stimme weniger",
    ["Der Chor sang das Lied seit vierzig Jahren mit demselben Fehler. In der dritten Strophe war ein Ton zu hoch, das stand so in den Noten, und niemand hatte je gefragt. Dann kam Frau Klein, neu in der Stadt, und sang ihn richtig. Dreißig Köpfe drehten sich um. «Wir singen das hier so», sagte der Dirigent. Sie sagte, das glaube sie gern, falsch sei es trotzdem.", "Wochenlang stand sie bei den Proben am Rand. Man grüßte sie knapp. Sie hätte leicht nachgeben können, es ging ja nur um einen Ton. Eines Abends blieb der älteste Sänger nach der Probe sitzen. Er habe den Fehler schon 1983 bemerkt, flüsterte er, aber damals hätten ihn alle so angesehen. Bei der nächsten Probe sangen zwei richtig, dann vier. Im Dezember war es der ganze Chor. Nur der Dirigent behauptet bis heute, man habe es schon immer so gesungen."],
    ["El coro cantaba la canción hacía cuarenta años con el mismo error. En la tercera estrofa había una nota demasiado alta, así estaba en la partitura, y nunca nadie había preguntado. Entonces llegó la señora Klein, nueva en la ciudad, y la cantó bien. Treinta cabezas se dieron vuelta. «Acá la cantamos así», dijo el director. Ella dijo que se lo creía, pero que igual estaba mal.", "Durante semanas, en los ensayos, ella estuvo a un costado. La saludaban apenas. Podría haber cedido fácilmente, al fin y al cabo era solo una nota. Una noche, el cantante más viejo se quedó sentado después del ensayo. Que él había notado el error ya en 1983, susurró, pero que en ese momento todos lo habían mirado de una manera… En el ensayo siguiente la cantaron bien dos, después cuatro. En diciembre era todo el coro. Solo el director afirma hasta hoy que siempre se cantó así."],
    [
      ch("¿Cuál era el error del coro?", ["Una nota demasiado alta", "La letra", "El ritmo", "El idioma"], "«ein Ton zu hoch»"),
      ch("¿Por qué calló el cantante más viejo?", ["Por las miradas de los demás", "No sabía de música", "Era amigo del director", "Estaba enfermo"], "«damals hätten ihn alle so angesehen»"),
      ch("¿Qué sostiene hoy el director?", ["Que siempre se cantó bien", "Que ella tenía razón", "Que él notó el error", "Que la canción es fea"], "«man habe es schon immer so gesungen»"),
      tf("El coro aceptó la corrección enseguida.", false, "«Wochenlang stand sie bei den Proben am Rand»"),
      tf("El error figuraba en la partitura.", true, "«das stand so in den Noten»"),
      tf("Frau Klein cedió para no pelear.", false, "«Sie hätte leicht nachgeben können»"),
    ]),
};

const P: Record<string, Lesson> = {
  "rede-c1": practice("hablar en público", "Repasar las frases que ordenan un discurso con situaciones nuevas.", [
      pcz("Du spannst uns ganz schön auf die ___.", "Nos tenés bastante en vilo.", ["Folter", "Bank", "Straße", "Leiter"], "Folter", "Expresión fija."),
      pcz("Bringen Sie es bitte auf den ___.", "Vaya al grano, por favor.", ["Punkt", "Satz", "Tisch", "Schluss"], "Punkt", "«auf den Punkt bringen»."),
      pcz("Der Redner hat weit ___.", "El orador empezó desde muy lejos.", ["ausgeholt", "geholt", "ausholen", "abgeholt"], "ausgeholt", "Participio de «ausholen»."),
      qz("Diste una charla de una hora y querés cerrar. ¿Qué decís?", ["Damit komme ich zum Schluss.", "Darf ich kurz ausholen?", "Ich habe den Faden verloren.", "Das bleibt unter uns."], "Damit komme ich zum Schluss.", "Anuncia el final."),
      { kind: "build", es: "Perdí el hilo", answer: "Ich habe den Faden verloren", extra: ["der", "verliere", "dem"] },
      { kind: "write", es: "Preguntá si podés irte un poco atrás para explicarlo.", references: ["Darf ich kurz ausholen", "Dürfte ich kurz ausholen"] },
      { kind: "dictation", de: "Um es auf den Punkt zu bringen: Es fehlt Geld", es: "Para decirlo en dos palabras: falta plata" },
      { kind: "speak", de: "Ich will Sie nicht auf die Folter spannen", es: "No quiero tenerlo en vilo" },
    ], "El examen oral", "Una profesora y un estudiante", [
      ["f", "Frau Winter", "Bitte nennen Sie drei Ursachen der Krise.", "Por favor, mencione tres causas de la crisis."],
      ["m", "Ben", "Darf ich kurz ausholen?", "¿Puedo irme un poco atrás?"],
      ["f", "Frau Winter", "Sie haben noch zwei Minuten.", "Le quedan dos minutos."],
      ["m", "Ben", "Dann bringe ich es auf den Punkt: Ich habe nicht gelernt.", "Entonces voy al grano: no estudié."],
      ["f", "Frau Winter", "Das war Ihre bisher klarste Antwort.", "Fue su respuesta más clara hasta ahora."],
    ], [
      ch("¿Por qué quería extenderse Ben?", ["Para ganar tiempo", "Porque sabía mucho", "Porque era su tema favorito", "Porque se lo pidieron"], "«Ich habe nicht gelernt»"),
      ch("¿Cuánto tiempo le queda?", ["Dos minutos", "Doce minutos", "Una hora", "Nada"], "«noch zwei Minuten»"),
      tf("La profesora valora la claridad de la respuesta.", true, "«Ihre bisher klarste Antwort»"),
    ]),
  "einspruch-c1": practice("los reclamos", "Repasar el alemán de las oficinas con situaciones nuevas.", [
      pcz("Gegen den Strafzettel habe ich Einspruch ___.", "Presenté un recurso contra la multa.", ["eingelegt", "gelegt", "einlegen", "eingeliefert"], "eingelegt", "Participio de «einlegen»."),
      pcz("Wer ist für die Heizung ___?", "¿A quién le corresponde ocuparse de la calefacción?", ["zuständig", "zuverlässig", "zugänglich", "zufrieden"], "zuständig", "«zuständig für»."),
      pcz("Man wollte ___ am Telefon abwimmeln.", "Me quisieron sacar de encima por teléfono.", ["mich", "mir", "ich", "mein"], "mich", "«abwimmeln» + acusativo."),
      qz("Llegó una multa equivocada. ¿Cómo empezás la carta?", ["Hiermit lege ich Einspruch ein.", "Damit komme ich zum Schluss.", "Ich nehme alles zurück.", "Liebe Oma, hier ist es schön."], "Hiermit lege ich Einspruch ein.", "Fórmula fija del reclamo."),
      { kind: "build", es: "No tengo conocimiento de eso", answer: "Das entzieht sich meiner Kenntnis", extra: ["sein", "mein", "Kenntnisse"] },
      { kind: "write", es: "Decí que eso no te corresponde a vos.", references: ["Dafür bin ich nicht zuständig", "Ich bin dafür nicht zuständig"] },
      { kind: "dictation", de: "Ich lasse mich nicht abwimmeln", es: "No me van a sacar de encima" },
      { kind: "speak", de: "Der Bescheid ist fehlerhaft", es: "La resolución tiene errores" },
    ], "El gimnasio", "Una clienta quiere dar de baja su cuota", [
      ["f", "Eva", "Ich möchte kündigen. Schon zum vierten Mal.", "Quiero darme de baja. Ya por cuarta vez."],
      ["m", "Paul", "Das geht nur schriftlich, per Fax.", "Solo se puede por escrito, por fax."],
      ["f", "Eva", "Ich lasse mich nicht abwimmeln. Wo ist Ihr Fax?", "No me van a sacar de encima. ¿Dónde está su fax?"],
      ["m", "Paul", "Das entzieht sich meiner Kenntnis.", "No tengo conocimiento de eso."],
      ["f", "Eva", "Dann bleibe ich hier und singe.", "Entonces me quedo acá y canto."],
      ["m", "Paul", "Ihre Kündigung ist gerade angekommen.", "Su baja acaba de llegar."],
    ], [
      ch("¿Qué obstáculo le ponen a Eva?", ["Exigen un fax", "Le cobran una multa", "Le piden un certificado", "Cierran el local"], "«nur schriftlich, per Fax»"),
      ch("¿Qué la hace ganar?", ["La amenaza de cantar", "Un abogado", "El fax", "Una carta"], "«Dann bleibe ich hier und singe»"),
      tf("Es la primera vez que Eva intenta darse de baja.", false, "«Schon zum vierten Mal»"),
    ]),
  "umfahren-c1": practice("los verbos de doble sentido", "Repasar separables e inseparables con situaciones nuevas.", [
      pcz("Der Bus hat die Laterne ___.", "El colectivo derribó el farol.", ["umgefahren", "umfahren", "umfuhr", "umfährt"], "umgefahren", "Derribar: separable, con «ge»."),
      pcz("Um den Stau zu ___, nahm er die Landstraße.", "Para esquivar el embotellamiento, tomó la ruta.", ["umfahren", "umzufahren", "umgefahren", "umfuhren"], "umfahren", "Rodear: inseparable, «zu» va delante."),
      pcz("Sie hat den Trick sofort ___.", "Descubrió el truco enseguida.", ["durchschaut", "durchgeschaut", "durchschauen", "durchgesehen"], "durchschaut", "Inseparable: sin «ge»."),
      qz("Un colega dice que hiciste algo a propósito para perjudicarlo. ¿Qué hace?", ["Er unterstellt mir böse Absichten.", "Er stellt mein Fahrrad unter.", "Er fährt mich um.", "Er setzt mich über."], "Er unterstellt mir böse Absichten.", "«unterstellen» + dativo: atribuir algo malo."),
      { kind: "build", es: "El ferry nos cruza a la otra orilla", answer: "Die Fähre setzt uns ans andere Ufer über", extra: ["unser", "anderem", "setzen"] },
      { kind: "write", es: "Pedile a alguien, de usted, que rodee la obra.", references: ["Bitte umfahren Sie die Baustelle", "Umfahren Sie bitte die Baustelle"] },
      { kind: "dictation", de: "Sie unterstellt mir böse Absichten", es: "Me atribuye malas intenciones" },
      { kind: "speak", de: "Ich durchschaue dich", es: "A vos te calo" },
    ], "El traductor automático", "Una mujer y su vecino leen un manual", [
      ["f", "Mia", "In der Anleitung steht: «Wiederholen Sie den Hund.»", "En el manual dice: «Repita el perro»."],
      ["m", "Ole", "Zeig mal. Da steht: «Holen Sie den Hund wieder.»", "A ver. Dice: «Vaya a buscar de nuevo al perro»."],
      ["f", "Mia", "Aha! Und ich habe zwanzigmal «Hund» gesagt.", "¡Ajá! Y yo dije veinte veces «perro»."],
      ["m", "Ole", "Und? Ist er gekommen?", "¿Y? ¿Vino?"],
      ["f", "Mia", "Ja, sogar vier. Aber keiner davon ist meiner.", "Sí, hasta cuatro. Pero ninguno es el mío."],
    ], [
      ch("¿Qué entendió mal Mia?", ["Entendió «repetir» en vez de «ir a buscar»", "Leyó otro manual", "No sabe leer", "Buscaba un gato"], "«Wiederholen Sie den Hund»"),
      ch("¿Qué consiguió?", ["Que vinieran cuatro perros ajenos", "Que volviera su perro", "Nada", "Un manual nuevo"], "«keiner davon ist meiner»"),
      tf("Mia dijo la palabra una sola vez.", false, "«zwanzigmal»"),
    ]),
  "gruppe-c1": practice("la presión del grupo", "Repasar cómo se dice que no con situaciones nuevas.", [
      pcz("Ich stehe zu ___, egal was passiert.", "Estoy de tu lado, pase lo que pase.", ["dir", "dich", "du", "dein"], "dir", "«stehen zu» + dativo."),
      pcz("Nur weil es billig ist, ___ es nicht schlecht.", "Que sea barato no quiere decir que sea malo.", ["ist", "sei", "dass", "weil"], "ist", "Después de la subordinada, primero el verbo."),
      pcz("Der Politiker ___ sein Fähnchen nach dem Wind.", "El político se acomoda según sopla el viento.", ["hängt", "hängen", "hängst", "gehängt"], "hängt", "3.ª persona singular."),
      qz("Tus amigos se burlan de alguien y quieren que te sumes. ¿Qué decís?", ["Da mache ich nicht mit.", "Er war stets bemüht.", "Ich lege Einspruch ein.", "Das ist mir entgangen."], "Da mache ich nicht mit.", "Rechaza la acción sin insultar."),
      { kind: "build", es: "Se acomoda según sopla el viento", answer: "Er hängt sein Fähnchen nach dem Wind", extra: ["seine", "dem Regen", "aufhängen"] },
      { kind: "write", es: "Decí que nadás contra la corriente.", references: ["Ich schwimme gegen den Strom", "Gegen den Strom schwimme ich"] },
      { kind: "dictation", de: "Ich stehe zu meiner Meinung", es: "Mantengo mi opinión" },
      { kind: "speak", de: "Nur weil alle es tun, ist es nicht richtig", es: "Que todos lo hagan no lo hace correcto" },
    ], "El sombrero", "Una madre y su hijo adolescente", [
      ["m", "Tim", "Mama, alle in der Klasse tragen jetzt Gummistiefel.", "Mamá, ahora en el curso todos usan botas de goma."],
      ["f", "Eva", "Und wenn alle von der Brücke springen?", "¿Y si todos se tiran del puente?"],
      ["m", "Tim", "Mit Gummistiefeln wäre das sogar klug.", "Con botas de goma sería hasta inteligente."],
      ["f", "Eva", "Man muss auch mal Nein sagen können, Tim.", "También hay que saber decir que no, Tim."],
      ["m", "Tim", "Gut. Nein, ich räume mein Zimmer nicht auf.", "Bueno. No, no ordeno mi cuarto."],
    ], [
      ch("¿Qué quiere Tim?", ["Botas de goma", "Un sombrero", "Saltar de un puente", "Cambiar de escuela"], "«tragen jetzt Gummistiefel»"),
      ch("¿Cómo aplica Tim el consejo?", ["Lo usa contra su madre", "Le hace caso", "Se va", "Llora"], "«Nein, ich räume mein Zimmer nicht auf»"),
      tf("Eva quiere que Tim haga lo mismo que los demás.", false, "«Man muss auch mal Nein sagen können»"),
    ]),
};

const L: Record<string, Lesson> = {
  "rede-c1": listening("una oradora con miedo", "Seguir una entrevista larga sobre el miedo a hablar en público.", "Detrás del escenario", "Un periodista habla con una conferencista famosa", [
      ["m", "Herr Said", "Frau Beck, gleich hören Ihnen zweitausend Leute zu. Sind Sie nervös?", "Señora Beck, en un momento la van a escuchar dos mil personas. ¿Está nerviosa?"],
      ["f", "Frau Beck", "Ich habe gerade meinen Kaffee in die Handtasche gestellt.", "Acabo de guardar el café en la cartera."],
      ["m", "Herr Said", "Nach dreißig Jahren auf der Bühne?", "¿Después de treinta años en el escenario?"],
      ["f", "Frau Beck", "Mir rutscht jedes Mal das Herz in die Hose. Ich trage deshalb Röcke.", "Todas las veces se me cae el alma a los pies. Por eso uso polleras."],
      ["m", "Herr Said", "Was tun Sie gegen die Angst?", "¿Qué hace contra el miedo?"],
      ["f", "Frau Beck", "Nichts. Ich nehme sie mit. Wer keine Angst hat, bereitet sich nicht vor.", "Nada. La llevo conmigo. El que no tiene miedo no se prepara."],
      ["m", "Herr Said", "Haben Sie schon einmal den Faden verloren?", "¿Alguna vez perdió el hilo?"],
      ["f", "Frau Beck", "In Wien. Ich habe das Publikum gefragt, wo ich gerade war.", "En Viena. Le pregunté al público por dónde iba."],
      ["m", "Herr Said", "Und?", "¿Y?"],
      ["f", "Frau Beck", "Eine Dame rief: «Beim langweiligen Teil!» Seitdem ist er gestrichen.", "Una señora gritó: «¡En la parte aburrida!». Desde entonces está eliminada."],
      ["m", "Herr Said", "Ein Rat für Anfänger?", "¿Un consejo para principiantes?"],
      ["f", "Frau Beck", "Suchen Sie sich ein freundliches Gesicht. Und verlassen Sie den Raum, bevor der Applaus endet.", "Búsquese una cara amable. Y váyase de la sala antes de que termine el aplauso."],
    ], [
      ch("¿Qué muestra que está nerviosa?", ["Guardó el café en la cartera", "Se olvidó del texto", "Llegó tarde", "No quiere hablar"], "«meinen Kaffee in die Handtasche gestellt»"),
      ch("¿Qué piensa del miedo?", ["Que sirve para prepararse", "Que hay que eliminarlo", "Que es una enfermedad", "Que ya no lo siente"], "«Wer keine Angst hat, bereitet sich nicht vor»"),
      ch("¿Qué hizo en Viena cuando perdió el hilo?", ["Le preguntó al público", "Se fue", "Leyó de un papel", "Cantó"], "«Ich habe das Publikum gefragt»"),
      ch("¿Qué cambió después de Viena?", ["Sacó la parte aburrida", "No volvió a Viena", "Dejó de usar polleras", "Acortó el aplauso"], "«Seitdem ist er gestrichen»"),
      tf("Con los años perdió el miedo.", false, "«jedes Mal»"),
      tf("Recomienda buscar una cara amable en el público.", true, "«Suchen Sie sich ein freundliches Gesicht»"),
    ]),
  "einspruch-c1": listening("una carta que cambió todo", "Seguir una conversación larga sobre cómo reclamar bien.", "En una oficina de asesoramiento", "Una asesora ayuda a un hombre con una carta oficial", [
      ["m", "Herr Klein", "Das Amt will achthundert Euro zurück. Ich verstehe nur Bahnhof.", "La oficina quiere que devuelva ochocientos euros. No entiendo nada."],
      ["f", "Frau Winter", "Zeigen Sie mal. Zuerst schauen wir immer auf das Datum.", "A ver. Primero miramos siempre la fecha."],
      ["m", "Herr Klein", "Warum? Mich interessiert die Summe.", "¿Por qué? A mí me interesa el monto."],
      ["f", "Frau Winter", "Weil Sie nur einen Monat Zeit haben. Danach hilft kein Argument mehr.", "Porque tiene solo un mes. Después no sirve ningún argumento."],
      ["m", "Herr Klein", "Der Brief ist drei Wochen alt.", "La carta es de hace tres semanas."],
      ["f", "Frau Winter", "Dann schreiben wir heute. «Hiermit lege ich Widerspruch ein.» Mehr braucht es zuerst nicht.", "Entonces escribimos hoy. «Por la presente presento un recurso». Al principio no hace falta más."],
      ["m", "Herr Klein", "Und die Begründung?", "¿Y los motivos?"],
      ["f", "Frau Winter", "Die können Sie nachreichen. Haben Sie im Mai wirklich doppelt verdient?", "Los puede presentar después. ¿De verdad cobró el doble en mayo?"],
      ["m", "Herr Klein", "Nein! Mein Chef heißt auch Klein. Vielleicht hat man uns verwechselt.", "¡No! Mi jefe también se llama Klein. A lo mejor nos confundieron."],
      ["f", "Frau Winter", "Das schreiben wir auf. Und behalten Sie immer eine Kopie.", "Eso lo anotamos. Y quédese siempre con una copia."],
      ["m", "Herr Klein", "Sie machen das nicht zum ersten Mal.", "No es la primera vez que hace esto."],
      ["f", "Frau Winter", "Früher habe ich solche Briefe verschickt. Jetzt beantworte ich sie.", "Antes yo mandaba estas cartas. Ahora las contesto."],
    ], [
      ch("¿Qué mira la asesora primero?", ["La fecha", "El monto", "La firma", "El sello"], "«Zuerst schauen wir immer auf das Datum»"),
      ch("¿Cuánto tiempo hay para reclamar?", ["Un mes", "Tres semanas", "Un año", "Una semana"], "«nur einen Monat Zeit»"),
      ch("¿Cuál fue probablemente el error?", ["Lo confundieron con su jefe", "Cobró el doble", "Perdió un papel", "Se mudó"], "«Vielleicht hat man uns verwechselt»"),
      ch("¿Qué hacía antes la asesora?", ["Trabajaba en la oficina que manda esas cartas", "Era abogada", "Era cartera", "Era jefa de Herr Klein"], "«Früher habe ich solche Briefe verschickt»"),
      tf("Los motivos tienen que ir sí o sí en la primera carta.", false, "«Die können Sie nachreichen»"),
      tf("Conviene guardar una copia.", true, "«behalten Sie immer eine Kopie»"),
    ]),
  "umfahren-c1": listening("una intérprete cuenta sus errores", "Seguir una entrevista larga sobre malentendidos.", "En la radio", "Un periodista entrevista a una intérprete", [
      ["m", "Herr Neumann", "Frau Beck, Sie übersetzen seit dreißig Jahren. Welcher Fehler verfolgt Sie noch heute?", "Señora Beck, usted traduce hace treinta años. ¿Qué error la persigue todavía hoy?"],
      ["f", "Frau Beck", "Ein Minister sagte, man müsse das Hindernis umfahren.", "Un ministro dijo que había que rodear el obstáculo."],
      ["m", "Herr Neumann", "Und Sie?", "¿Y usted?"],
      ["f", "Frau Beck", "Ich habe gesagt, er wolle es umfahren. Also überrollen.", "Yo dije que se lo quería llevar puesto. O sea, pasarle por encima."],
      ["m", "Herr Neumann", "Was war denn das Hindernis?", "¿Y cuál era el obstáculo?"],
      ["f", "Frau Beck", "Der andere Minister.", "El otro ministro."],
      ["m", "Herr Neumann", "Um Himmels willen. Was geschah dann?", "Santo cielo. ¿Qué pasó entonces?"],
      ["f", "Frau Beck", "Er stand auf, und die Verhandlungen wurden unterbrochen. Zwei Stunden lang.", "Se levantó y las negociaciones se interrumpieron. Dos horas."],
      ["m", "Herr Neumann", "Wie haben Sie das wieder in Ordnung gebracht?", "¿Y cómo logró arreglar la situación?"],
      ["f", "Frau Beck", "Ich habe es zugegeben. Vor allen. Danach haben zum ersten Mal beide gelacht.", "Lo admití. Delante de todos. Después, por primera vez, se rieron los dos."],
      ["m", "Herr Neumann", "Dann war der Fehler vielleicht nützlich.", "Entonces quizás el error fue útil."],
      ["f", "Frau Beck", "Das sage ich mir seitdem jede Nacht.", "Eso me digo desde entonces todas las noches."],
    ], [
      ch("¿Qué quiso decir el ministro?", ["Que había que esquivar el obstáculo", "Que quería atropellar a alguien", "Que se iba", "Que faltaba un auto"], "«man müsse das Hindernis umfahren»"),
      ch("¿Quién era «el obstáculo»?", ["El otro ministro", "La intérprete", "Un camión", "El periodista"], "«Der andere Minister»"),
      ch("¿Qué consecuencia tuvo el error?", ["Se cortaron las negociaciones", "La despidieron", "Hubo un accidente", "Nadie se dio cuenta"], "«die Verhandlungen wurden unterbrochen»"),
      ch("¿Cómo lo resolvió?", ["Admitió el error delante de todos", "Culpó al micrófono", "Se fue", "Escribió una carta"], "«Ich habe es zugegeben. Vor allen»"),
      tf("Los ministros ya se habían reído juntos antes.", false, "«zum ersten Mal beide gelacht»"),
      tf("Frau Beck todavía piensa en ese error.", true, "«Das sage ich mir seitdem jede Nacht»"),
    ]),
  "gruppe-c1": listening("un experimento en el ascensor", "Seguir una conversación larga sobre por qué imitamos a los demás.", "En la universidad", "Una psicóloga le explica un experimento a un estudiante", [
      ["f", "Frau Winter", "Stellen Sie sich vor, Sie steigen in einen Aufzug, und alle stehen mit dem Rücken zur Tür.", "Imagínese que sube a un ascensor y todos están de espaldas a la puerta."],
      ["m", "Ole", "Dann würde ich mich wundern.", "Entonces me extrañaría."],
      ["f", "Frau Winter", "Und nach zehn Sekunden?", "¿Y a los diez segundos?"],
      ["m", "Ole", "Würde ich mich vermutlich auch umdrehen.", "Probablemente yo también me daría vuelta."],
      ["f", "Frau Winter", "Genau das ist passiert. Fast alle haben sich umgedreht, obwohl niemand etwas gesagt hatte.", "Eso es exactamente lo que pasó. Casi todos se dieron vuelta, aunque nadie había dicho nada."],
      ["m", "Ole", "Warum tun wir das?", "¿Por qué hacemos eso?"],
      ["f", "Frau Winter", "Weil wir denken: Dreißig Leute können sich nicht irren. Oder weil wir nicht auffallen wollen.", "Porque pensamos: treinta personas no se pueden equivocar. O porque no queremos llamar la atención."],
      ["m", "Ole", "Und was hilft dagegen?", "¿Y qué sirve contra eso?"],
      ["f", "Frau Winter", "Ein einziger Verbündeter. Steht nur einer richtig herum, bleiben die meisten auch so stehen.", "Un solo aliado. Si uno solo está parado al derecho, la mayoría también se queda así."],
      ["m", "Ole", "Man müsste also der Erste sein.", "Entonces habría que ser el primero."],
      ["f", "Frau Winter", "Oder der Zweite. Der Zweite ist fast noch wichtiger.", "O el segundo. El segundo es casi más importante todavía."],
      ["m", "Ole", "Dann fahre ich jetzt Aufzug. Kommen Sie mit?", "Entonces me voy a andar en ascensor. ¿Viene conmigo?"],
    ], [
      ch("¿Qué hacía la gente del ascensor?", ["Estaba de espaldas a la puerta", "Cantaba", "Se tapaba los ojos", "Hablaba en voz alta"], "«mit dem Rücken zur Tür»"),
      ch("¿Qué hizo la mayoría al subir?", ["Se dio vuelta también", "Se bajó", "Protestó", "Se rió"], "«Fast alle haben sich umgedreht»"),
      ch("¿Qué razones da la profesora?", ["Creer en la mayoría o no querer llamar la atención", "El miedo a la altura", "La falta de espacio", "La costumbre de obedecer órdenes"], "«weil wir nicht auffallen wollen»"),
      ch("¿Qué ayuda a resistir?", ["Tener un solo aliado", "Ser muy fuerte", "Subir por la escalera", "Gritar"], "«Ein einziger Verbündeter»"),
      tf("En el ascensor alguien les pidió que se dieran vuelta.", false, "«obwohl niemand etwas gesagt hatte»"),
      tf("Para ella, el segundo es casi más importante que el primero.", true, "«Der Zweite ist fast noch wichtiger»"),
    ]),
};

const T: Record<string, Lesson> = {
  "rede-c1": thema("palabras del escenario", "🎭", "Sumar palabras sobre hablar delante de gente.", ["Estas palabras aparecen en teatros, congresos y casamientos."], ["Hablar en público."], [
    w("die Schlagfertigkeit", "la rapidez para responder", "⚡", "Die Schlagfertigkeit kommt bei mir immer erst im Aufzug.", "A mí la respuesta ingeniosa siempre me llega recién en el ascensor."),
    w("der Versprecher", "el lapsus al hablar", "🙈", "Der Versprecher machte den Minister zum Meerschweinchen.", "El lapsus convirtió al ministro en conejillo de Indias."),
    w("die Redekunst", "la oratoria", "🏺", "Die Redekunst begann vermutlich mit einer Ausrede.", "La oratoria empezó probablemente con una excusa."),
  ], [
      cz("Der ___ machte den Minister zum Meerschweinchen.", "El lapsus convirtió al ministro en conejillo de Indias.", ["Versprecher", "Lautsprecher", "Verbrecher", "Versicherer"], "Versprecher", "«sich versprechen» = equivocarse al hablar."),
      cz("Die ___ begann vermutlich mit einer Ausrede.", "La oratoria empezó probablemente con una excusa.", ["Redekunst", "Rechnung", "Reederei", "Regenzeit"], "Redekunst", "«reden» + «Kunst»."),
      { kind: "build", es: "A mí la respuesta ingeniosa siempre me llega recién en el ascensor", answer: "Die Schlagfertigkeit kommt bei mir immer erst im Aufzug", extra: ["der", "kommen", "ins"] },
      { kind: "write", es: "Decí que la oratoria empezó probablemente con una excusa.", references: ["Die Redekunst begann vermutlich mit einer Ausrede", "Vermutlich begann die Redekunst mit einer Ausrede"] },
      { kind: "dictation", de: "Der Versprecher machte den Minister zum Meerschweinchen", es: "El lapsus convirtió al ministro en conejillo de Indias" },
    ], "En el noticiero", "Una conductora y su colega después del programa", [
      ["f", "Lea", "Ich habe «Guten Abend, meine Damen und Hunde» gesagt.", "Dije «Buenas noches, damas y perros»."],
      ["m", "Max", "Der Versprecher hat schon zwei Millionen Klicks.", "El lapsus ya tiene dos millones de clics."],
      ["f", "Lea", "Und was sagt der Chef?", "¿Y qué dice el jefe?"],
      ["m", "Max", "Er fragt, ob du morgen die Katzen begrüßen kannst.", "Pregunta si mañana podés saludar a los gatos."],
    ], [
      ch("¿Qué palabra dijo Lea en lugar de «Herren»?", ["Hunde", "Katzen", "Damen", "Kinder"], "«meine Damen und Hunde»"),
      ch("¿Cómo lo toma el jefe?", ["Le parece buena publicidad", "Quiere despedirla", "No se enteró", "Le pide disculpas"], "«ob du morgen die Katzen begrüßen kannst»"),
      tf("El video lo vio poca gente.", false, "«schon zwei Millionen Klicks»"),
    ]),
  "einspruch-c1": thema("palabras de la burocracia", "📎", "Sumar palabras sobre papeles, sellos y paciencia.", ["Estas palabras aparecen en cartas oficiales alemanas."], ["Trámites."], [
    w("das Aktenzeichen", "el número de expediente", "🔢", "Das Aktenzeichen war länger als der ganze Brief.", "El número de expediente era más largo que toda la carta."),
    w("das Kleingedruckte", "la letra chica", "🔍", "Das Kleingedruckte liest nur der Anwalt, und der auch nur montags.", "La letra chica solo la lee el abogado, y solo los lunes."),
    w("der Papierkrieg", "la guerra de papeles", "📚", "Der Papierkrieg endete ohne Sieger, aber mit drei Stempeln.", "La guerra de papeles terminó sin ganadores, pero con tres sellos."),
  ], [
      cz("Das ___ war länger als der ganze Brief.", "El número de expediente era más largo que toda la carta.", ["Aktenzeichen", "Verkehrszeichen", "Taschentuch", "Lesezeichen"], "Aktenzeichen", "Va en toda respuesta a una oficina."),
      cz("Der ___ endete ohne Sieger, aber mit drei Stempeln.", "La guerra de papeles terminó sin ganadores, pero con tres sellos.", ["Papierkrieg", "Papierkorb", "Bürgerkrieg", "Papagei"], "Papierkrieg", "Exceso de trámites."),
      { kind: "build", es: "La letra chica solo la lee el abogado, y solo los lunes", answer: "Das Kleingedruckte liest nur der Anwalt, und der auch nur montags", extra: ["lesen", "des", "montag"] },
      { kind: "write", es: "Decí que el número de expediente era más largo que toda la carta.", references: ["Das Aktenzeichen war länger als der ganze Brief", "Länger als der ganze Brief war das Aktenzeichen"] },
      { kind: "dictation", de: "Der Papierkrieg endete ohne Sieger, aber mit drei Stempeln", es: "La guerra de papeles terminó sin ganadores, pero con tres sellos" },
    ], "El seguro", "Una pareja lee un contrato", [
      ["f", "Anna", "Hast du das Kleingedruckte gelesen?", "¿Leíste la letra chica?"],
      ["m", "Tom", "Klar. Wir sind gegen alles versichert, außer gegen Wasser, Feuer und Dienstage.", "Claro. Estamos asegurados contra todo, salvo agua, fuego y martes."],
      ["f", "Anna", "Heute ist Dienstag. Und die Küche steht unter Wasser.", "Hoy es martes. Y la cocina está inundada."],
      ["m", "Tom", "Dann hoffen wir auf Mittwoch.", "Entonces esperemos que llegue el miércoles."],
    ], [
      ch("¿Qué dice la letra chica?", ["Que casi nada está cubierto", "Que todo está cubierto", "Que el contrato venció", "Que hay que llamar"], "«außer gegen Wasser, Feuer und Dienstage»"),
      ch("¿Qué pasó en la cocina?", ["Se inundó", "Se incendió", "Se llenó de humo", "Se cortó la luz"], "«die Küche steht unter Wasser»"),
      tf("El seguro va a pagar.", false, "Es martes y es agua: las dos cosas están excluidas."),
    ]),
  "umfahren-c1": thema("palabras del malentendido", "🔀", "Sumar palabras sobre rodeos y sentidos dobles.", ["Estas palabras aparecen en rutas y conversaciones."], ["Malentendidos."], [
    w("die Umgehungsstraße", "la ruta de circunvalación", "🛣️", "Die Umgehungsstraße umgeht leider auch das einzige Café.", "La circunvalación lamentablemente esquiva también el único café."),
    w("die Unterstellung", "la acusación sin pruebas", "🫵", "Die Unterstellung, ich hätte genascht, klebt noch an mir. Wie der Honig.", "La acusación de que estuve picoteando todavía se me pega. Como la miel."),
    w("die Doppeldeutigkeit", "el doble sentido", "🎭", "Die Doppeldeutigkeit seines Lächelns kostete ihn die Stelle.", "El doble sentido de su sonrisa le costó el puesto."),
  ], [
      cz("Die ___ umgeht leider auch das einzige Café.", "La circunvalación lamentablemente esquiva también el único café.", ["Umgehungsstraße", "Einbahnstraße", "Umgebung", "Umarmung"], "Umgehungsstraße", "«umgehen» = esquivar."),
      cz("Die ___ seines Lächelns kostete ihn die Stelle.", "El doble sentido de su sonrisa le costó el puesto.", ["Doppeldeutigkeit", "Pünktlichkeit", "Ehrlichkeit", "Müdigkeit"], "Doppeldeutigkeit", "Dos sentidos a la vez."),
      { kind: "build", es: "El doble sentido de su sonrisa le costó el puesto", answer: "Die Doppeldeutigkeit seines Lächelns kostete ihn die Stelle", extra: ["seine", "ihm", "kosten"] },
      { kind: "write", es: "Decí que la circunvalación esquiva también el único café.", references: ["Die Umgehungsstraße umgeht auch das einzige Café", "Auch das einzige Café umgeht die Umgehungsstraße"] },
      { kind: "dictation", de: "Die Umgehungsstraße umgeht leider auch das einzige Café", es: "La circunvalación lamentablemente esquiva también el único café" },
    ], "La nota en la heladera", "Una pareja discute por un papelito", [
      ["f", "Lea", "Auf dem Zettel steht: «Kuchen für dich. Nicht!»", "En el papelito dice: «Torta para vos. ¡No!»."],
      ["m", "Jan", "Das heißt: Nicht essen!", "Quiere decir: ¡no comer!"],
      ["f", "Lea", "Ich las: Nicht für mich. Also für die Nachbarn.", "Yo leí: para mí no. O sea, para los vecinos."],
      ["m", "Jan", "Du hast meinen Geburtstagskuchen verschenkt?", "¿Regalaste mi torta de cumpleaños?"],
      ["f", "Lea", "Sie lassen dich herzlich grüßen.", "Te mandan muchos saludos."],
    ], [
      ch("¿Qué quería decir Jan con la nota?", ["Que nadie comiera la torta", "Que la torta era para Lea", "Que la torta era para los vecinos", "Que comprara torta"], "«Nicht essen!»"),
      ch("¿Dónde terminó la torta?", ["En lo de los vecinos", "En la heladera", "En la basura", "En la oficina"], "«Also für die Nachbarn»"),
      tf("Los vecinos devolvieron la torta.", false, "Solo mandaron saludos."),
    ]),
  "gruppe-c1": thema("palabras de la multitud", "👥", "Sumar palabras sobre seguir o no a los demás.", ["Estas palabras aparecen en la escuela, la política y la oficina."], ["Seguir o resistir."], [
    w("der Gruppenzwang", "la presión del grupo", "🧲", "Der Gruppenzwang trieb elf Männer in dieselben Lederhosen.", "La presión del grupo metió a once hombres en el mismo pantalón de cuero."),
    w("der Abweichler", "el disidente", "💡", "Der Abweichler liest die Speisekarte von hinten.", "El disidente lee el menú de atrás para adelante."),
    w("der Nachahmer", "el imitador", "🐒", "Der Nachahmer kopierte sogar den Schnupfen.", "El imitador copió hasta el resfrío."),
  ], [
      cz("Der ___ trieb elf Männer in dieselben Lederhosen.", "La presión del grupo metió a once hombres en el mismo pantalón de cuero.", ["Gruppenzwang", "Gruppenraum", "Umzug", "Eingang"], "Gruppenzwang", "«der Zwang» = la obligación."),
      cz("Der ___ kopierte sogar den Schnupfen.", "El imitador copió hasta el resfrío.", ["Nachahmer", "Nachbar", "Nachmittag", "Nachtisch"], "Nachahmer", "«nachahmen» = imitar."),
      { kind: "build", es: "El imitador copió hasta el resfrío", answer: "Der Nachahmer kopierte sogar den Schnupfen", extra: ["dem", "kopieren", "kopiert"] },
      { kind: "write", es: "Decí que la presión del grupo metió a once hombres en el mismo pantalón de cuero.", references: ["Der Gruppenzwang trieb elf Männer in dieselben Lederhosen", "Elf Männer trieb der Gruppenzwang in dieselben Lederhosen"] },
      { kind: "dictation", de: "Der Gruppenzwang trieb elf Männer in dieselben Lederhosen", es: "La presión del grupo metió a once hombres en el mismo pantalón de cuero" },
    ], "El karaoke", "Dos colegas en una fiesta de la empresa", [
      ["m", "Paul", "Komm, Anna, alle singen!", "¡Dale, Anna, cantan todos!"],
      ["f", "Anna", "Der Gruppenzwang wirkt bei mir nicht.", "Conmigo la presión del grupo no funciona."],
      ["m", "Paul", "Sei kein Spielverderber! Der Chef hat auch gesungen.", "¡No seas aguafiestas! El jefe también cantó."],
      ["f", "Anna", "Eben. Seitdem weint die Katze des Hausmeisters.", "Justamente. Desde entonces llora la gata del encargado."],
    ], [
      ch("¿Qué quiere Paul?", ["Que Anna cante", "Que Anna se vaya", "Que cante la gata", "Que llegue el jefe"], "«alle singen!»"),
      ch("¿Cómo cantó el jefe?", ["Muy mal", "Muy bien", "No cantó", "En voz baja"], "«Seitdem weint die Katze des Hausmeisters»"),
      tf("Anna termina cantando.", false, "«Der Gruppenzwang wirkt bei mir nicht»"),
    ]),
};

const F = {
  "rede-c1": { prompt: "Escribí un discurso corto para el casamiento de un amigo: un saludo, una anécdota que empiece desde lejos, un momento en el que perdés el hilo y un cierre.", focus: ["Darf ich kurz ausholen?", "Um es auf den Punkt zu bringen", "Damit komme ich zum Schluss"], minSentences: 7 },
  "einspruch-c1": { prompt: "Escribí una carta formal de reclamo por una multa equivocada: presentá el recurso, explicá el error en orden, pedí una respuesta por escrito y cerrá con firmeza.", focus: ["Hiermit lege ich Einspruch gegen … ein", "Der Bescheid ist fehlerhaft, denn …", "schriftlich"], minSentences: 7 },
  "umfahren-c1": { prompt: "Contá un malentendido causado por una palabra con dos sentidos (en alemán o en español): qué se dijo, qué entendió el otro, qué pasó y cómo se aclaró.", focus: ["umfahren / umfahren", "Er hat … verstanden, gemeint war aber …", "Zum Glück …"], minSentences: 7 },
  "gruppe-c1": { prompt: "Contá una situación en la que todos pensaban una cosa y vos otra: qué estaba en juego, qué te dijeron, cómo te mantuviste (o por qué cediste) y qué harías hoy.", focus: ["gegen den Strom schwimmen", "Nur weil alle …, ist es nicht …", "Ich stehe zu meiner Meinung"], minSentences: 7 },
};

export const PACK_LEBEN_83: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
