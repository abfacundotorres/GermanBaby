// B1: la lotería, el primer amor, un podcast, los abuelos.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("lotto-b1", "¿Y si ganamos?", "🎰", "B1", "Imaginar qué harías con mucha plata.", [
    lesson("b1-lo-million", "Seis números", "Hablar de deseos irreales con «würde» y «wäre».", "🍀", [
      v("Wenn ich im Lotto gewinnen würde, würde ich kündigen.", "Si ganara la lotería, renunciaría.", "🎰", "Wenn ich im Lotto gewinnen würde, würde ich kündigen. Ganz höflich, mit Blumen.", "Si ganara la lotería, renunciaría. Con toda cortesía, con flores."),
      v("Geld allein macht nicht glücklich.", "La plata sola no hace feliz.", "💶", "Geld allein macht nicht glücklich. Aber ich würde es gern selbst testen.", "La plata sola no hace feliz. Pero me gustaría probarlo yo mismo."),
      v("Die Chance ist winzig klein.", "La probabilidad es chiquitísima.", "🔬", "Die Chance ist winzig klein. Trotzdem spiele ich jeden Samstag.", "La probabilidad es chiquitísima. Igual juego todos los sábados."),
      v("Mir fehlte nur eine einzige Zahl.", "Me faltó un solo número.", "😫", "Mir fehlte nur eine einzige Zahl. Das erzähle ich seit elf Jahren.", "Me faltó un solo número. Lo cuento hace once años."),
      v("Ich würde keinem etwas davon verraten.", "No se lo contaría a nadie.", "🤐", "Ich würde keinem etwas davon verraten. Außer dir, und du erzählst es allen.", "No se lo contaría a nadie. Salvo a vos, y vos se lo contás a todos."),
      v("Die Hälfte würde ich spenden.", "La mitad la donaría.", "❤️", "Die Hälfte würde ich spenden. Na gut, ein Viertel.", "La mitad la donaría. Bueno, un cuarto."),
    ], [
      cz("Wenn ich im Lotto gewinnen ___, würde ich kündigen.", "Si ganara la lotería, renunciaría.", ["würde", "werde", "wurde", "wird"], "würde", "Irreal: Konjunktiv II."),
      cz("Geld allein ___ nicht glücklich.", "La plata sola no hace feliz.", ["macht", "machen", "gemacht", "mache"], "macht", "Sujeto: «Geld»."),
      cz("___ fehlte nur eine einzige Zahl.", "Me faltó un solo número.", ["Mir", "Mich", "Ich", "Mein"], "Mir", "«fehlen» + dativo."),
      cz("Ich würde ___ etwas davon verraten.", "No se lo contaría a nadie.", ["keinem", "keinen", "keiner", "keine"], "keinem", "Dativo: a nadie."),
      { kind: "build", es: "La mitad la donaría", answer: "Die Hälfte würde ich spenden", extra: ["halb", "werde", "spende"] },
      { kind: "write", es: "Decí que la plata sola no hace feliz.", references: ["Geld allein macht nicht glücklich", "Geld macht nicht allein glücklich"] },
      { kind: "dictation", de: "Die Chance ist winzig klein", es: "La probabilidad es chiquitísima" },
      { kind: "speak", de: "Mir fehlte nur eine einzige Zahl", es: "Me faltó un solo número" },
    ], "Casi millonarios", "Una pareja mira el sorteo", [
      ["m", "Tom", "Lea! Alle sechs Zahlen stimmen!", "¡Lea! ¡Coinciden los seis números!"],
      ["f", "Lea", "Was? Ich rufe sofort meinen Chef an und kündige!", "¿Qué? ¡Ya mismo llamo a mi jefe y renuncio!"],
      ["m", "Tom", "Warte. Welcher Tag ist heute?", "Esperá. ¿Qué día es hoy?"],
      ["f", "Lea", "Samstag. Warum?", "Sábado. ¿Por qué?"],
      ["m", "Tom", "Unser Schein ist von letztem Samstag.", "Nuestro boleto es del sábado pasado."],
      ["f", "Lea", "Zu spät. Er hat schon abgenommen.", "Demasiado tarde. Ya atendió."],
    ], [
      ch("¿Por qué no ganaron?", ["El boleto era de la semana anterior", "Falta un número", "Lo perdieron", "Era una broma"], "«von letztem Samstag»"),
      ch("¿Qué estaba haciendo Lea?", ["Llamando a su jefe para renunciar", "Comprando un auto", "Durmiendo", "Cocinando"], "«rufe sofort meinen Chef an und kündige»"),
      tf("Lea todavía no llamó al jefe.", false, "«Er hat schon abgenommen»"),
    ], ["Condición irreal: «Wenn ich … würde, würde ich …»; con sein y haben: «wäre», «hätte»."], []),
  ], "Trabajás en un kiosco de lotería en Alemania. Tuteás (du). Le preguntás al usuario qué haría si ganara un millón, a quién se lo contaría y qué no cambiaría de su vida.", "Hallo! Ein Schein für Samstag? Was würdest du mit einer Million machen?", "¡Hola! ¿Un boleto para el sábado? ¿Qué harías con un millón?"),

  unit("erste-liebe-b1", "El primer amor", "💘", "B1", "Contar un recuerdo de juventud.", [
    lesson("b1-el-damals", "Tenía quince años", "Narrar en pasado con «als» y «damals».", "💌", [
      v("Damals war ich bis über beide Ohren verliebt.", "En ese entonces estaba enamorado hasta la médula.", "😍", "Damals war ich bis über beide Ohren verliebt. Sie wusste nicht einmal meinen Namen.", "En ese entonces estaba enamorado hasta la médula. Ella ni sabía mi nombre."),
      v("Als sie mich ansah, brachte ich kein Wort heraus.", "Cuando me miró, no me salió una palabra.", "😶", "Als sie mich ansah, brachte ich kein Wort heraus. Dann sagte ich: «Käse.»", "Cuando me miró, no me salió una palabra. Después dije: «Queso»."),
      v("Ich habe ihm heimlich Gedichte geschrieben.", "Le escribí poemas en secreto.", "✍️", "Ich habe ihm heimlich Gedichte geschrieben. Meine Mutter hat die Rechtschreibung korrigiert.", "Le escribí poemas en secreto. Mi mamá corrigió la ortografía."),
      v("Unser erster Kuss dauerte zwei Sekunden.", "Nuestro primer beso duró dos segundos.", "💋", "Unser erster Kuss dauerte zwei Sekunden. Dann kam der Bus.", "Nuestro primer beso duró dos segundos. Después vino el colectivo."),
      v("Was wohl aus ihm geworden ist?", "¿Qué habrá sido de él?", "🤔", "Was wohl aus ihm geworden ist? Er wollte Astronaut werden.", "¿Qué habrá sido de él? Quería ser astronauta."),
      v("Die erste Liebe vergisst man nie.", "El primer amor no se olvida nunca.", "💘", "Die erste Liebe vergisst man nie. Den Nachnamen schon.", "El primer amor no se olvida nunca. El apellido, sí."),
    ], [
      cz("___ sie mich ansah, brachte ich kein Wort heraus.", "Cuando me miró, no me salió una palabra.", ["Als", "Wenn", "Wann", "Ob"], "Als", "Una sola vez en el pasado: «als»."),
      cz("Damals war ich bis ___ beide Ohren verliebt.", "En ese entonces estaba enamorado hasta la médula.", ["über", "unter", "auf", "an"], "über", "Expresión fija."),
      cz("Was wohl aus ___ geworden ist?", "¿Qué habrá sido de él?", ["ihm", "ihn", "er", "sein"], "ihm", "«aus» + dativo."),
      cz("Die erste Liebe ___ man nie.", "El primer amor no se olvida nunca.", ["vergisst", "vergesse", "vergessen", "vergaßen"], "vergisst", "man → 3.ª persona."),
      { kind: "build", es: "Le escribí poemas en secreto", answer: "Ich habe ihm heimlich Gedichte geschrieben", extra: ["ihn", "bin", "schreiben"] },
      { kind: "write", es: "Decí que su primer beso duró dos segundos.", references: ["Unser erster Kuss dauerte zwei Sekunden", "Unser erster Kuss hat zwei Sekunden gedauert"] },
      { kind: "dictation", de: "Damals war ich bis über beide Ohren verliebt", es: "En ese entonces estaba enamorado hasta la médula" },
      { kind: "speak", de: "Die erste Liebe vergisst man nie", es: "El primer amor no se olvida nunca" },
    ], "Treinta años tarde", "Dos personas en un supermercado", [
      ["f", "Anna", "Entschuldigung … Max? Max Wolf aus meiner Klasse?", "Disculpá… ¿Max? ¿Max Wolf, de mi curso?"],
      ["m", "Max", "Anna! Ich war damals so in dich verliebt!", "¡Anna! ¡En esa época estaba tan enamorado de vos!"],
      ["f", "Anna", "Warum hast du nie etwas gesagt?", "¿Por qué nunca dijiste nada?"],
      ["m", "Max", "Ich habe dir vierzig Briefe geschrieben!", "¡Te escribí cuarenta cartas!"],
      ["f", "Anna", "Die waren von dir? Ich habe wegen der Briefe Paul geheiratet!", "¿Eran tuyas? ¡Por esas cartas me casé con Paul!"],
    ], [
      ch("¿Qué había hecho Max en la escuela?", ["Escribirle cartas anónimas", "Invitarla al cine", "Pelearse con ella", "Nada"], "«Ich habe dir vierzig Briefe geschrieben!»"),
      ch("¿Qué creyó Anna?", ["Que las cartas eran de Paul", "Que eran una broma", "Que eran de su mamá", "Que eran de Max"], "«Ich habe wegen der Briefe Paul geheiratet!»"),
      tf("Max había firmado sus cartas.", false, "«Die waren von dir?»"),
    ], ["«als» = una vez en el pasado; «wenn» = cada vez que, o presente y futuro."], []),
  ], "Sos una persona mayor que charla con el usuario en un banco de una plaza alemana. Tuteás (du). Le contás tu primer amor y le preguntás por el suyo: cuándo fue, cómo se conocieron y qué pasó.", "Ach, die zwei da drüben! So verliebt war ich auch einmal. Und du?", "¡Ay, esos dos de enfrente! Así de enamorado/a estuve yo también. ¿Y vos?"),

  unit("podcast-b1", "Grabamos un podcast", "🎙️", "B1", "Preparar, grabar y presentar un programa.", [
    lesson("b1-pc-folge", "Episodio uno", "Presentar un tema, un invitado y arreglar fallas.", "🎧", [
      v("Herzlich willkommen zu unserer ersten Folge!", "¡Bienvenidos a nuestro primer episodio!", "🎙️", "Herzlich willkommen zu unserer ersten Folge! Wir haben drei Zuhörer, hallo Mama!", "¡Bienvenidos a nuestro primer episodio! Tenemos tres oyentes, ¡hola, mamá!"),
      v("Heute ist eine ganz besondere Person bei uns.", "Hoy nos acompaña una persona muy especial.", "⭐", "Heute ist eine ganz besondere Person bei uns. Sie kam mit der Straßenbahn.", "Hoy nos acompaña una persona muy especial. Vino en tranvía."),
      v("Das müssen wir später rausschneiden.", "Eso lo tenemos que cortar después.", "✂️", "Das müssen wir später rausschneiden. Man hört dich kauen.", "Eso lo tenemos que cortar después. Se te oye masticar."),
      v("Warst du überhaupt auf Aufnahme?", "¿Estabas grabando siquiera?", "🔴", "Warst du überhaupt auf Aufnahme? Bitte sag ja.", "¿Estabas grabando siquiera? Por favor, decí que sí."),
      v("Schreibt uns eure Fragen in die Kommentare!", "¡Escríbannos sus preguntas en los comentarios!", "💬", "Schreibt uns eure Fragen in die Kommentare! Nette Fragen, bitte.", "¡Escríbannos sus preguntas en los comentarios! Preguntas amables, por favor."),
      v("Worum geht es in deinem Podcast?", "¿De qué se trata tu podcast?", "❓", "Worum geht es in deinem Podcast? Um Treppen, nur um Treppen.", "¿De qué se trata tu podcast? De escaleras, solo de escaleras."),
    ], [
      cz("Herzlich willkommen ___ unserer ersten Folge!", "¡Bienvenidos a nuestro primer episodio!", ["zu", "in", "an", "auf"], "zu", "«willkommen zu» + dativo."),
      cz("___ geht es in deinem Podcast?", "¿De qué se trata tu podcast?", ["Worum", "Womit", "Woran", "Wofür"], "Worum", "«es geht um»."),
      cz("Das ___ wir später rausschneiden.", "Eso lo tenemos que cortar después.", ["müssen", "muss", "müsst", "musst"], "müssen", "wir müssen."),
      cz("Schreibt uns eure Fragen in ___ Kommentare!", "¡Escríbannos sus preguntas en los comentarios!", ["die", "den", "der", "das"], "die", "Adónde: acusativo plural."),
      { kind: "build", es: "Hoy nos acompaña una persona muy especial", answer: "Heute ist eine ganz besondere Person bei uns", extra: ["ein", "sind", "mit"] },
      { kind: "write", es: "Preguntale a un amigo de qué se trata su podcast.", references: ["Worum geht es in deinem Podcast", "Worum geht es denn in deinem Podcast"] },
      { kind: "dictation", de: "Herzlich willkommen zu unserer ersten Folge", es: "¡Bienvenidos a nuestro primer episodio!" },
      { kind: "speak", de: "Schreibt uns eure Fragen in die Kommentare", es: "¡Escríbannos sus preguntas en los comentarios!" },
    ], "Micrófono abierto", "Dos amigos terminan de grabar", [
      ["f", "Lea", "Zwei Stunden! Das war unsere beste Folge!", "¡Dos horas! ¡Fue nuestro mejor episodio!"],
      ["m", "Jan", "Ja, besonders die Geschichte über deinen Chef.", "Sí, sobre todo la historia de tu jefe."],
      ["f", "Lea", "Die müssen wir später rausschneiden.", "Esa la tenemos que cortar después."],
      ["m", "Jan", "Lea … wir waren live.", "Lea… estábamos en vivo."],
      ["f", "Lea", "Wie viele Leute haben zugehört?", "¿Cuánta gente escuchó?"],
      ["m", "Jan", "Nur einer. Er heißt genau wie dein Chef.", "Solo uno. Se llama igual que tu jefe."],
    ], [
      ch("¿Qué quería cortar Lea?", ["La historia de su jefe", "La música", "El final", "La voz de Jan"], "«Die müssen wir später rausschneiden»"),
      ch("¿Por qué no se puede?", ["Salió en vivo", "Se borró", "Jan no sabe editar", "Es muy larga"], "«wir waren live»"),
      tf("Probablemente el jefe escuchó todo.", true, "«Er heißt genau wie dein Chef»"),
    ], ["«es geht um» + acusativo: «Worum geht es?» para cosas, «Um wen geht es?» para personas."], []),
  ], "Conducís un podcast alemán y entrevistás al usuario. Tuteás (du). Lo presentás, le preguntás por su vida, un viaje y una anécdota graciosa, y al final pedís un mensaje para los oyentes.", "Herzlich willkommen! Heute habe ich einen tollen Gast. Stell dich doch kurz vor!", "¡Bienvenidos! Hoy tengo un gran invitado. ¡Presentate brevemente!"),

  unit("grosseltern-b1", "Cosas de abuelos", "👵", "B1", "Contar cómo eran las cosas antes.", [
    lesson("b1-ge-frueher", "En mi época…", "Comparar antes y ahora y transmitir consejos.", "🪑", [
      v("Zu meiner Zeit gab es das noch nicht.", "En mi época eso todavía no existía.", "📻", "Zu meiner Zeit gab es das noch nicht. Wir hatten einen Ball und viel Fantasie.", "En mi época eso todavía no existía. Teníamos una pelota y mucha imaginación."),
      v("Mein Opa erzählt immer dieselben Geschichten.", "Mi abuelo cuenta siempre las mismas historias.", "🔁", "Mein Opa erzählt immer dieselben Geschichten. Nur der Fisch wird jedes Jahr größer.", "Mi abuelo cuenta siempre las mismas historias. Solo que el pescado es cada año más grande."),
      v("Sie steckt mir jedes Mal heimlich Geld zu.", "Cada vez me da plata a escondidas.", "💶", "Sie steckt mir jedes Mal heimlich Geld zu. Ich bin sechsundvierzig.", "Cada vez me da plata a escondidas. Tengo cuarenta y seis años."),
      v("Du bist ja schon wieder gewachsen!", "¡Pero si creciste otra vez!", "📏", "Du bist ja schon wieder gewachsen! Nein, Oma, das sind meine Schuhe.", "¡Pero si creciste otra vez! No, abuela, son mis zapatos."),
      v("Von ihr habe ich das Kochen gelernt.", "De ella aprendí a cocinar.", "🍲", "Von ihr habe ich das Kochen gelernt. Und das Schummeln beim Kartenspiel.", "De ella aprendí a cocinar. Y a hacer trampa en las cartas."),
      v("Ich hätte sie noch so viel fragen wollen.", "Le habría querido preguntar tantas cosas más.", "🕊️", "Ich hätte sie noch so viel fragen wollen. Jetzt frage ich ihre Rezepte.", "Le habría querido preguntar tantas cosas más. Ahora les pregunto a sus recetas."),
    ], [
      cz("___ meiner Zeit gab es das noch nicht.", "En mi época eso todavía no existía.", ["Zu", "In", "An", "Bei"], "Zu", "Expresión fija: «zu meiner Zeit»."),
      cz("Mein Opa erzählt immer ___ Geschichten.", "Mi abuelo cuenta siempre las mismas historias.", ["dieselben", "dieselbe", "derselbe", "dasselbe"], "dieselben", "Plural acusativo."),
      cz("Du ___ ja schon wieder gewachsen!", "¡Pero si creciste otra vez!", ["bist", "hast", "wirst", "ist"], "bist", "Cambio de estado: «sein»."),
      cz("Von ___ habe ich das Kochen gelernt.", "De ella aprendí a cocinar.", ["ihr", "sie", "ihm", "ihnen"], "ihr", "«von» + dativo femenino."),
      { kind: "build", es: "Cada vez me da plata a escondidas", answer: "Sie steckt mir jedes Mal heimlich Geld zu", extra: ["mich", "jeder", "stecken"] },
      { kind: "write", es: "Decí que en tu época eso todavía no existía.", references: ["Zu meiner Zeit gab es das noch nicht", "Das gab es zu meiner Zeit noch nicht"] },
      { kind: "dictation", de: "Mein Opa erzählt immer dieselben Geschichten", es: "Mi abuelo cuenta siempre las mismas historias" },
      { kind: "speak", de: "Von ihr habe ich das Kochen gelernt", es: "De ella aprendí a cocinar" },
    ], "Videollamada", "Una abuela y su nieto", [
      ["m", "Tim", "Oma, ich sehe nur dein Ohr!", "¡Abuela, solo te veo la oreja!"],
      ["f", "Oma", "Natürlich, ich telefoniere ja!", "¡Claro, si estoy hablando por teléfono!"],
      ["m", "Tim", "Das ist ein Videoanruf. Halt das Handy vor dein Gesicht!", "Es una videollamada. ¡Poné el celular delante de la cara!"],
      ["f", "Oma", "Zu meiner Zeit gab es das nicht. So besser?", "En mi época eso no existía. ¿Así mejor?"],
      ["m", "Tim", "Jetzt sehe ich den Hund.", "Ahora veo al perro."],
      ["f", "Oma", "Gut. Der kann das besser als ich.", "Bien. Él lo maneja mejor que yo."],
    ], [
      ch("¿Qué ve Tim primero?", ["La oreja de la abuela", "Al perro", "El techo", "La cocina"], "«ich sehe nur dein Ohr!»"),
      ch("¿Por qué pasa eso?", ["Ella usa el celular como teléfono común", "La cámara está rota", "Está oscuro", "Se cortó internet"], "«ich telefoniere ja!»"),
      tf("Al final Tim ve la cara de la abuela.", false, "«Jetzt sehe ich den Hund»"),
    ], ["«derselbe» = el mismo (idéntico); «der gleiche» = igual, del mismo tipo."], []),
  ], "Sos una persona de ochenta años en Alemania. Tuteás (du). Le contás al usuario cómo era tu infancia, te sorprendés de la tecnología y le preguntás por sus abuelos.", "Komm, setz dich! Hast du schon gegessen? Du siehst so dünn aus!", "¡Vení, sentate! ¿Ya comiste? ¡Se te ve tan flaco/a!"),
];

const R: Record<string, Lesson> = {
  "lotto-b1": reading("Der Schein in der Jacke", "Leer sobre una pareja que casi se hace rica.", [], [], "Drei Tage Millionäre",
    ["Eva und Jan spielten seit neun Jahren dieselben Zahlen. An einem Sonntag las Jan sie in der Zeitung: alle sechs. «Wenn ich gewinnen würde, würde ich keinem etwas davon verraten», hatte er immer gesagt. Um zehn Uhr wusste es die ganze Straße. Nur der Schein war nicht da. Er steckte in einer alten Jacke, und die hatte Eva am Freitag gespendet.", "Drei Tage lang suchten sie die Jacke. Dabei planten sie: Jan wollte ein Boot, Eva eine Schule. Sie stritten so laut wie noch nie. Am Mittwoch fanden sie einen alten Mann am Bahnhof. Er trug die Jacke und hatte den Schein schon in der Hand. «Der ist vom Januar», sagte er freundlich. «Aber die Jacke ist sehr warm. Danke.» Eva und Jan gingen schweigend nach Hause. Dann mussten sie lachen. Geld allein hätte sie jedenfalls nicht glücklich gemacht."],
    ["Eva y Jan jugaban hacía nueve años los mismos números. Un domingo, Jan los leyó en el diario: los seis. «Si ganara, no se lo contaría a nadie», había dicho siempre. A las diez lo sabía toda la cuadra. Solo que el boleto no estaba. Estaba en una campera vieja, y Eva la había donado el viernes.", "Durante tres días buscaron la campera. Mientras tanto hacían planes: Jan quería un barco; Eva, una escuela. Discutieron a los gritos como nunca. El miércoles encontraron a un hombre mayor en la estación. Llevaba la campera y ya tenía el boleto en la mano. «Es de enero», dijo amablemente. «Pero la campera es muy abrigada. Gracias». Eva y Jan volvieron a casa callados. Después se tuvieron que reír. La plata sola, en todo caso, no los habría hecho felices."],
    [ch("¿Dónde estaba el boleto?", ["En una campera donada", "En el diario", "En el barco", "En lo del vecino"], "«in einer alten Jacke»"),
     ch("¿Por qué no servía el boleto?", ["Era de enero", "Faltaba un número", "Estaba roto", "Era falso"], "«Der ist vom Januar»"),
     ch("¿Qué les pasó mientras planeaban?", ["Se pelearon", "Se enamoraron más", "Se enfermaron", "Viajaron"], "«Sie stritten so laut wie noch nie»"),
     tf("Jan guardó el secreto.", false, "«wusste es die ganze Straße»"),
     tf("El hombre les devolvió la campera.", false, "La sigue usando."),
     tf("Eva quería una escuela.", true, "«Eva eine Schule»")]),
  "erste-liebe-b1": reading("Die Bank am Fluss", "Leer sobre un reencuentro muchos años después.", [], [], "E + K",
    ["Als Klaus sechzehn war, war er bis über beide Ohren in Elke verliebt. Jeden Abend saßen sie auf derselben Bank am Fluss. Er schrieb «E + K» in das Holz. Ihr erster Kuss dauerte zwei Sekunden, weil ein Hund bellte. Im Herbst zog ihre Familie nach Kanada. Sie schrieben sich noch ein Jahr, dann nicht mehr.", "Was wohl aus ihr geworden ist, fragte er sich manchmal. Er heiratete, bekam Kinder und wurde Witwer. Mit einundsiebzig las er in der Zeitung, dass die Stadt die alten Bänke verkaufen wollte. Er ging sofort hin. Vor der Bank stand schon eine Frau mit grauen Haaren und kanadischem Akzent. «Ich war zuerst da», sagte sie, ohne sich umzudrehen. Klaus brachte kein Wort heraus. Die Bank steht jetzt in ihrem gemeinsamen Garten."],
    ["Cuando Klaus tenía dieciséis, estaba enamorado hasta la médula de Elke. Todas las noches se sentaban en el mismo banco junto al río. Él escribió «E + K» en la madera. Su primer beso duró dos segundos, porque ladró un perro. En otoño la familia de ella se mudó a Canadá. Se escribieron un año más; después, ya no.", "Qué habrá sido de ella, se preguntaba a veces. Se casó, tuvo hijos y enviudó. A los setenta y uno leyó en el diario que la ciudad quería vender los bancos viejos. Fue enseguida. Delante del banco ya había una mujer de pelo gris y acento canadiense. «Yo llegué primero», dijo ella sin darse vuelta. A Klaus no le salió una palabra. El banco está ahora en el jardín que comparten."],
    [ch("¿Por qué se separaron?", ["Ella se mudó a Canadá", "Se pelearon", "Él se casó", "Los padres lo prohibieron"], "«zog ihre Familie nach Kanada»"),
     ch("¿Qué vendía la ciudad?", ["Los bancos viejos", "Las casas del río", "Los árboles", "Un puente"], "«die alten Bänke verkaufen»"),
     ch("¿Quién era la mujer del banco?", ["Elke", "La esposa de Klaus", "Una periodista", "Su hija"], "«mit … kanadischem Akzent»"),
     tf("Klaus nunca se casó.", false, "«Er heiratete, bekam Kinder»"),
     tf("El primer beso fue interrumpido.", true, "«weil ein Hund bellte»"),
     tf("Al final viven juntos.", true, "«in ihrem gemeinsamen Garten»")]),
  "podcast-b1": reading("Sieben Zuhörer", "Leer sobre un podcast muy pequeño.", [], [], "Leise Geschichten",
    ["Max hatte einen Podcast über Treppen. Worum es dabei genau ging, wusste er manchmal selbst nicht. Nach einem Jahr hatte er sieben Zuhörer, und einer davon war seine Mutter. «Schreibt uns eure Fragen in die Kommentare!», sagte er am Ende jeder Folge. Niemand schrieb.", "In der fünfzigsten Folge war Max müde. «Das ist heute die letzte Folge», sagte er. Am nächsten Tag hatte er sechs Nachrichten. Ein Nachtpfleger hörte ihn immer auf dem Weg nach Hause. Eine alte Dame konnte keine Treppen mehr steigen und stieg nun mit ihm. Ein Vater schrieb: «Mein Sohn schläft nur bei Ihrer Stimme ein. Bitte, wir flehen Sie an!» Max las alles zweimal. Dann schaltete er das Mikrofon ein. «Herzlich willkommen zu Folge einundfünfzig.»"],
    ["Max tenía un podcast sobre escaleras. De qué se trataba exactamente, a veces ni él lo sabía. Al año tenía siete oyentes, y uno era su mamá. «¡Escríbannos sus preguntas en los comentarios!», decía al final de cada episodio. Nadie escribía.", "En el episodio cincuenta, Max estaba cansado. «Hoy es el último episodio», dijo. Al día siguiente tenía seis mensajes. Un enfermero nocturno lo escuchaba siempre camino a casa. Una señora mayor ya no podía subir escaleras y ahora las subía con él. Un padre escribió: «Mi hijo solo se duerme con su voz. ¡Por favor, se lo suplicamos!». Max leyó todo dos veces. Después prendió el micrófono. «Bienvenidos al episodio cincuenta y uno»."],
    [ch("¿De qué se trataba el podcast?", ["De escaleras", "De cocina", "De viajes", "De música"], "«über Treppen»"),
     ch("¿Cuándo escribieron los oyentes?", ["Cuando anunció el final", "Desde el principio", "En Navidad", "Nunca"], "«Am nächsten Tag hatte er sechs Nachrichten»"),
     ch("¿Para qué lo usaba un padre?", ["Para dormir a su hijo", "Para estudiar", "Para trabajar", "Para correr"], "«schläft nur bei Ihrer Stimme ein»"),
     tf("Max tenía miles de oyentes.", false, "«sieben Zuhörer»"),
     tf("La señora mayor sube escaleras todos los días.", false, "«konnte keine Treppen mehr steigen»"),
     tf("Max siguió con el podcast.", true, "«Folge einundfünfzig»")]),
  "grosseltern-b1": reading("Omas Kochbuch", "Leer sobre una receta con un secreto.", [], [], "Eine Zutat fehlt",
    ["Von meiner Oma habe ich das Kochen gelernt. Nur ihre Suppe schmeckte bei mir nie wie bei ihr. «Es fehlt nichts, Kind», sagte sie jedes Mal, wenn ich fragte, und lächelte. Dann steckte sie mir heimlich zehn Euro zu. Als sie starb, bekam ich ihr Kochbuch. Ich hätte sie noch so viel fragen wollen.", "Auf Seite vierzig stand das Rezept. Alles war wie immer: Kartoffeln, Karotten, Salz. Aber ganz unten, sehr klein, las ich: «Für Anna eine Zutat weglassen, damit sie wiederkommt.» Ich lachte und weinte gleichzeitig. Die Zutat stand auf der Rückseite. Heute koche ich die Suppe für meine Enkelin. Sie sagt, dass sie zu Hause anders schmeckt. «Es fehlt nichts, Kind», sage ich."],
    ["De mi abuela aprendí a cocinar. Solo que su sopa nunca me salía como a ella. «No falta nada, nena», decía cada vez que le preguntaba, y sonreía. Después me daba diez euros a escondidas. Cuando murió, me quedó su libro de cocina. Le habría querido preguntar tantas cosas más.", "En la página cuarenta estaba la receta. Todo era como siempre: papas, zanahorias, sal. Pero bien abajo, muy chiquito, leí: «A Anna no decirle un ingrediente, para que vuelva». Me reí y lloré al mismo tiempo. El ingrediente estaba del otro lado de la hoja. Hoy le hago la sopa a mi nieta. Dice que en su casa le sale distinta. «No falta nada, nena», le digo."],
    [ch("¿Por qué la sopa salía distinta?", ["La abuela ocultaba un ingrediente", "La olla era otra", "Faltaba tiempo", "La sal era distinta"], "«eine Zutat weglassen»"),
     ch("¿Para qué lo hacía la abuela?", ["Para que Anna volviera", "Por maldad", "Por olvido", "Para ahorrar"], "«damit sie wiederkommt»"),
     ch("¿Qué hace Anna ahora?", ["Lo mismo con su nieta", "Vende la sopa", "Revela el secreto", "Ya no cocina"], "«Es fehlt nichts, Kind», sage ich"),
     tf("Anna encontró el ingrediente.", true, "«stand auf der Rückseite»"),
     tf("La abuela confesó el secreto en vida.", false, "Estaba en el libro."),
     tf("Anna es ahora abuela.", true, "«für meine Enkelin»")]),
};

const P: Record<string, Lesson> = {
  "lotto-b1": practice("deseos irreales", "Repasar «würde», «wäre» y «hätte» con situaciones nuevas.", [
    pcz("Was ___ du mit einem Boot machen?", "¿Qué harías con un barco?", ["würdest", "wirst", "wurdest", "würde"], "würdest", "du würdest."),
    pcz("___ fehlen noch zwei Euro.", "Todavía le faltan dos euros (a él).", ["Ihm", "Ihn", "Er", "Sein"], "Ihm", "Dativo: ihm."),
    pcz("Wenn ich Zeit ___, würde ich Klavier lernen.", "Si tuviera tiempo, aprendería piano.", ["hätte", "habe", "hatte", "hat"], "hätte", "Konjunktiv II de «haben»."),
    qz("Ganaste y no querés que nadie se entere. ¿Qué decís?", ["Ich würde keinem etwas davon verraten.", "Mir fehlte nur eine Zahl.", "Ich rufe alle an.", "Die Chance ist klein."], "Ich würde keinem etwas davon verraten.", "Lo guardarías en secreto."),
    { kind: "build", es: "Me faltó un solo número", answer: "Mir fehlte nur eine einzige Zahl", extra: ["Mich", "ein", "fehlten"] },
    { kind: "write", es: "Decí que la mitad la donarías.", references: ["Die Hälfte würde ich spenden", "Ich würde die Hälfte spenden"] },
    { kind: "dictation", de: "Geld allein macht nicht glücklich", es: "La plata sola no hace feliz" },
    { kind: "speak", de: "Ich würde keinem etwas davon verraten", es: "No se lo contaría a nadie" },
  ], "Los parientes", "Una ganadora y su primo", [
    ["m", "Paul", "Hallo Eva, hier ist dein Cousin Paul!", "¡Hola, Eva, habla tu primo Paul!"],
    ["f", "Eva", "Ich habe keinen Cousin Paul.", "No tengo ningún primo Paul."],
    ["m", "Paul", "Seit gestern schon. Glückwunsch zum Gewinn!", "Desde ayer, sí. ¡Felicitaciones por el premio!"],
    ["f", "Eva", "Ich habe zwölf Euro gewonnen.", "Gané doce euros."],
    ["m", "Paul", "Oh. Entschuldigung, falsch verbunden.", "Ah. Disculpe, número equivocado."],
  ], [
    ch("¿Por qué llama Paul?", ["Cree que Eva es rica", "Es su cumpleaños", "Se equivocó de número", "Quiere devolver plata"], "«Glückwunsch zum Gewinn!»"),
    ch("¿Cuánto ganó Eva?", ["Doce euros", "Doce millones", "Nada", "Dos euros"], "«zwölf Euro»"),
    tf("Paul es realmente su primo.", false, "«Ich habe keinen Cousin Paul»"),
  ]),
  "erste-liebe-b1": practice("recuerdos de amor", "Repasar «als» y el pasado con situaciones nuevas.", [
    pcz("___ ich klein war, hatte ich Angst vor Hunden.", "Cuando era chico, les tenía miedo a los perros.", ["Als", "Wenn", "Wann", "Ob"], "Als", "Una etapa única del pasado."),
    pcz("Aus ___ ist eine berühmte Ärztin geworden.", "Ella se convirtió en una médica famosa.", ["ihr", "sie", "ihre", "ihrem"], "ihr", "«aus» + dativo femenino."),
    pcz("Er ___ immer ihren Geburtstag.", "Él siempre se olvida del cumpleaños de ella.", ["vergisst", "vergesse", "vergessen", "vergaßen"], "vergisst", "er vergisst."),
    qz("Pensás en alguien de la escuela y te preguntás dónde está. ¿Qué decís?", ["Was wohl aus ihm geworden ist?", "Wer hat das geschrieben?", "Wie lange dauert das?", "Wann kommt der Bus?"], "Was wohl aus ihm geworden ist?", "¿Qué habrá sido de él?"),
    { kind: "build", es: "Cuando me miró, no me salió una palabra", answer: "Als sie mich ansah, brachte ich kein Wort heraus", extra: ["Wenn", "mir", "keine"] },
    { kind: "write", es: "Decí que el primer amor no se olvida nunca.", references: ["Die erste Liebe vergisst man nie", "Man vergisst die erste Liebe nie"] },
    { kind: "dictation", de: "Unser erster Kuss dauerte zwei Sekunden", es: "Nuestro primer beso duró dos segundos" },
    { kind: "speak", de: "Damals war ich bis über beide Ohren verliebt", es: "En ese entonces estaba enamorado hasta la médula" },
  ], "El poema", "Una madre y su hijo adolescente", [
    ["f", "Mama", "Tim, ich habe dein Gedicht gefunden.", "Tim, encontré tu poema."],
    ["m", "Tim", "Mama! Das ist geheim!", "¡Mamá! ¡Es secreto!"],
    ["f", "Mama", "Es ist wunderschön. Aber «Liebe» schreibt man mit «ie».", "Es hermoso. Pero «Liebe» se escribe con «ie»."],
    ["m", "Tim", "Oh nein. Ich habe es schon abgegeben.", "Ay, no. Ya lo entregué."],
    ["f", "Mama", "Vielleicht mag sie Männer mit Fantasie.", "Quizás le gusten los hombres con imaginación."],
  ], [
    ch("¿Qué error tenía el poema?", ["Uno de ortografía", "Era de otro", "Era muy largo", "Tenía otro nombre"], "«schreibt man mit «ie»»"),
    ch("¿Por qué ya no puede corregirlo?", ["Ya lo entregó", "Lo perdió", "Lo rompió", "No tiene lapicera"], "«schon abgegeben»"),
    tf("A la mamá el poema le parece feo.", false, "«Es ist wunderschön»"),
  ]),
  "podcast-b1": practice("radio y micrófonos", "Repasar presentaciones con situaciones nuevas.", [
    pcz("In dem Film geht es ___ eine Bankräuberin.", "La película trata de una ladrona de bancos.", ["um", "über", "von", "für"], "um", "«es geht um» + acusativo."),
    pcz("___ meinem Geburtstag kamen dreißig Leute.", "A mi cumpleaños vinieron treinta personas.", ["Zu", "In", "Nach", "Aus"], "Zu", "Eventos: «zu»."),
    pcz("Leg das Mikrofon bitte auf ___ Tisch!", "¡Poné el micrófono sobre la mesa, por favor!", ["den", "dem", "der", "das"], "den", "Adónde: acusativo."),
    qz("Tu invitado estornudó en la grabación. ¿Qué decís?", ["Das müssen wir später rausschneiden.", "Schreibt uns eure Fragen!", "Worum geht es?", "Herzlich willkommen!"], "Das müssen wir später rausschneiden.", "Se corta en la edición."),
    { kind: "build", es: "¿Estabas grabando siquiera?", answer: "Warst du überhaupt auf Aufnahme", extra: ["Hast", "in", "übrigens"] },
    { kind: "write", es: "Decí que hoy los acompaña una persona muy especial.", references: ["Heute ist eine ganz besondere Person bei uns", "Bei uns ist heute eine ganz besondere Person"] },
    { kind: "dictation", de: "Das müssen wir später rausschneiden", es: "Eso lo tenemos que cortar después" },
    { kind: "speak", de: "Worum geht es in deinem Podcast", es: "¿De qué se trata tu podcast?" },
  ], "El invitado callado", "Una conductora y su invitado", [
    ["f", "Frau Beck", "Herr Roth, Sie sind Experte für Stille.", "Señor Roth, usted es experto en silencio."],
    ["m", "Herr Roth", "Ja.", "Sí."],
    ["f", "Frau Beck", "Erzählen Sie uns mehr davon!", "¡Cuéntenos más sobre eso!"],
    ["m", "Herr Roth", "Nein.", "No."],
    ["f", "Frau Beck", "Herzlichen Dank für das Gespräch!", "¡Muchísimas gracias por la charla!"],
  ], [
    ch("¿En qué es experto Herr Roth?", ["En el silencio", "En la radio", "En la música", "En historia"], "«Experte für Stille»"),
    ch("¿Por qué es difícil la entrevista?", ["Casi no habla", "Grita", "Llega tarde", "Miente"], "«Ja.» «Nein.»"),
    tf("La entrevista es larga y detallada.", false, "Dice dos palabras."),
  ]),
  "grosseltern-b1": practice("antes y ahora", "Repasar comparaciones con el pasado en situaciones nuevas.", [
    pcz("Wir haben ___ Schuhe gekauft: Größe 40, rot!", "Compramos los mismos zapatos: ¡talle 40, rojos!", ["dieselben", "dieselbe", "derselbe", "dasselbe"], "dieselben", "Plural."),
    pcz("Die Tomaten ___ schnell gewachsen.", "Los tomates crecieron rápido.", ["sind", "haben", "werden", "ist"], "sind", "«wachsen» con «sein»."),
    pcz("Von ___ habe ich viel gelernt, Opa.", "De vos aprendí mucho, abuelo.", ["dir", "dich", "du", "dein"], "dir", "«von» + dativo."),
    qz("Tu nieto te muestra un aparato nuevo. ¿Qué decís?", ["Zu meiner Zeit gab es das noch nicht.", "Du bist gewachsen!", "Die Suppe ist fertig.", "Ich telefoniere."], "Zu meiner Zeit gab es das noch nicht.", "En mi época no existía."),
    { kind: "build", es: "¡Pero si creciste otra vez!", answer: "Du bist ja schon wieder gewachsen", extra: ["hast", "wachsen", "nie"] },
    { kind: "write", es: "Decí que tu abuelo cuenta siempre las mismas historias.", references: ["Mein Opa erzählt immer dieselben Geschichten", "Mein Großvater erzählt immer dieselben Geschichten"] },
    { kind: "dictation", de: "Ich hätte sie noch so viel fragen wollen", es: "Le habría querido preguntar tantas cosas más" },
    { kind: "speak", de: "Zu meiner Zeit gab es das noch nicht", es: "En mi época eso todavía no existía" },
  ], "Suficiente comida", "Un abuelo y su nieta en la mesa", [
    ["m", "Opa", "Noch eine Kartoffel, Mia?", "¿Otra papa, Mia?"],
    ["f", "Mia", "Nein danke, Opa. Ich kann nicht mehr.", "No, gracias, abuelo. No puedo más."],
    ["m", "Opa", "Gut, dann nur zwei. Und etwas Fleisch.", "Bueno, entonces solo dos. Y un poco de carne."],
    ["f", "Mia", "Opa, ich bin wirklich satt!", "¡Abuelo, de verdad estoy llena!"],
    ["m", "Opa", "Deshalb gibt es jetzt nur noch Kuchen.", "Por eso ahora solo queda la torta."],
  ], [
    ch("¿Qué dice Mia?", ["Que está llena", "Que tiene hambre", "Que no le gusta", "Que se va"], "«ich bin wirklich satt!»"),
    ch("¿Cómo reacciona el abuelo?", ["Le sigue sirviendo", "Se enoja", "Levanta la mesa", "Se duerme"], "«Gut, dann nur zwei»"),
    tf("El abuelo le hace caso.", false, "Todavía ofrece torta."),
  ]),
};

const L: Record<string, Lesson> = {
  "lotto-b1": listening("un ganador de verdad", "Seguir una entrevista larga con alguien que ganó.", "En la radio", "Una periodista y un ganador de la lotería", [
    ["f", "Frau Lenz", "Herr Neumann, Sie haben vor zehn Jahren zwei Millionen gewonnen.", "Señor Neumann, hace diez años ganó dos millones."],
    ["m", "Herr Neumann", "Ja, an einem Mittwoch. Ich war gerade beim Zahnarzt.", "Sí, un miércoles. Justo estaba en el dentista."],
    ["f", "Frau Lenz", "Haben Sie laut geschrien?", "¿Gritó fuerte?"],
    ["m", "Herr Neumann", "Ja, aber der Zahnarzt dachte, es sei wegen des Zahns.", "Sí, pero el dentista pensó que era por la muela."],
    ["f", "Frau Lenz", "Und was haben Sie zuerst gekauft?", "¿Y qué compró primero?"],
    ["m", "Herr Neumann", "Ein neues Fahrrad und eine sehr gute Matratze.", "Una bicicleta nueva y un colchón muy bueno."],
    ["f", "Frau Lenz", "Haben Sie gekündigt?", "¿Renunció?"],
    ["m", "Herr Neumann", "Nein, ich bin Gärtner. Die Rosen wissen nichts vom Geld.", "No, soy jardinero. Las rosas no saben nada de la plata."],
    ["f", "Frau Lenz", "Und Ihre Freunde?", "¿Y sus amigos?"],
    ["m", "Herr Neumann", "Drei sind geblieben. Die anderen wollten ein Darlehen.", "Se quedaron tres. Los otros querían un préstamo."],
    ["f", "Frau Lenz", "Spielen Sie noch?", "¿Sigue jugando?"],
    ["m", "Herr Neumann", "Nein. Ich weiß doch, was das für Probleme macht.", "No. Si ya sé los problemas que trae."],
  ], [
    ch("¿Dónde se enteró del premio?", ["En el dentista", "En el trabajo", "En casa", "En el tren"], "«Ich war gerade beim Zahnarzt»"),
    ch("¿Qué compró primero?", ["Una bici y un colchón", "Una casa", "Un auto", "Un viaje"], "«Ein neues Fahrrad und eine sehr gute Matratze»"),
    ch("¿De qué trabaja?", ["De jardinero", "De dentista", "De periodista", "Ya no trabaja"], "«ich bin Gärtner»"),
    ch("¿Qué pasó con varios amigos?", ["Le pidieron plata y se alejaron", "Se hicieron ricos", "Lo ayudaron", "Se mudaron"], "«Die anderen wollten ein Darlehen»"),
    tf("Ganó hace dos años.", false, "«vor zehn Jahren»"),
    tf("Ya no juega a la lotería.", true, "«Nein»"),
  ]),
  "erste-liebe-b1": listening("cartas en una caja", "Seguir una charla larga entre una nieta y su abuelo.", "En el living del abuelo", "Una nieta encuentra unas cartas viejas", [
    ["f", "Lea", "Opa, wer ist Marie?", "Abuelo, ¿quién es Marie?"],
    ["m", "Opa", "Woher kennst du diesen Namen?", "¿De dónde sacaste ese nombre?"],
    ["f", "Lea", "Hier sind Briefe von ihr. Mit einem roten Band.", "Acá hay cartas de ella. Con una cinta roja."],
    ["m", "Opa", "Ach, Marie. Damals war ich neunzehn und bis über beide Ohren verliebt.", "Ay, Marie. En ese entonces tenía diecinueve y estaba enamorado hasta la médula."],
    ["f", "Lea", "Wie habt ihr euch kennengelernt?", "¿Cómo se conocieron?"],
    ["m", "Opa", "Beim Tanzen. Als sie mich ansah, bin ich auf ihren Fuß getreten.", "Bailando. Cuando me miró, le pisé un pie."],
    ["f", "Lea", "Und dann?", "¿Y después?"],
    ["m", "Opa", "Dann schrieb sie mir jede Woche einen Brief.", "Después me escribió una carta por semana."],
    ["f", "Lea", "Weiß Oma davon?", "¿La abuela sabe de esto?"],
    ["m", "Opa", "Natürlich. Sie hat das rote Band ausgesucht.", "Por supuesto. Ella eligió la cinta roja."],
    ["f", "Lea", "War sie nicht eifersüchtig?", "¿No se ponía celosa?"],
    ["m", "Opa", "Nein, Lea. Oma heißt mit zweitem Namen Marie.", "No, Lea. El segundo nombre de la abuela es Marie."],
  ], [
    ch("¿Qué encontró Lea?", ["Unas cartas", "Un anillo", "Unas fotos", "Un diario"], "«Hier sind Briefe von ihr»"),
    ch("¿Cuántos años tenía el abuelo?", ["Diecinueve", "Noventa", "Quince", "Veintinueve"], "«Damals war ich neunzehn»"),
    ch("¿Qué pasó en el baile?", ["Le pisó un pie", "Se cayó", "Se pelearon", "Cantó"], "«auf ihren Fuß getreten»"),
    ch("¿Quién es Marie en realidad?", ["La abuela", "Una prima", "Una vecina", "Una maestra"], "«Oma heißt mit zweitem Namen Marie»"),
    tf("La abuela no sabe nada de las cartas.", false, "«Natürlich»"),
    tf("Marie le escribía cada semana.", true, "«jede Woche einen Brief»"),
  ]),
  "podcast-b1": listening("la reunión de redacción", "Seguir una charla larga para planear un programa.", "En una cocina con micrófonos", "Dos amigos planean su podcast", [
    ["f", "Anna", "Also, worum geht es in unserem Podcast?", "A ver, ¿de qué se trata nuestro podcast?"],
    ["m", "Tom", "Um alles! Sport, Politik, Käse.", "¡De todo! Deporte, política, queso."],
    ["f", "Anna", "Das ist zu viel. Wir brauchen ein Thema.", "Es demasiado. Necesitamos un tema."],
    ["m", "Tom", "Gut, dann Käse.", "Bueno, entonces queso."],
    ["f", "Anna", "Einverstanden. Wie lang soll eine Folge sein?", "De acuerdo. ¿Cuánto tiene que durar un episodio?"],
    ["m", "Tom", "Zwanzig Minuten. Länger kann ich nicht ohne Käse sprechen.", "Veinte minutos. Más no puedo hablar sin comer queso."],
    ["f", "Anna", "Und wen laden wir zuerst ein?", "¿Y a quién invitamos primero?"],
    ["m", "Tom", "Meine Tante. Sie macht Käse auf einem Bauernhof.", "A mi tía. Hace queso en una granja."],
    ["f", "Anna", "Perfekt! Nehmen wir am Donnerstag auf?", "¡Perfecto! ¿Grabamos el jueves?"],
    ["m", "Tom", "Lieber am Freitag. Am Donnerstag bellt der Nachbarshund.", "Mejor el viernes. Los jueves ladra el perro del vecino."],
    ["f", "Anna", "Nur donnerstags?", "¿Solo los jueves?"],
    ["m", "Tom", "Ja. Da kommt der Käsewagen.", "Sí. Ese día viene el camión del queso."],
  ], [
    ch("¿Qué tema eligen?", ["El queso", "El deporte", "La política", "Los perros"], "«Gut, dann Käse»"),
    ch("¿Cuánto dura cada episodio?", ["20 minutos", "12 minutos", "Una hora", "Dos horas"], "«Zwanzig Minuten»"),
    ch("¿Quién es la primera invitada?", ["La tía de Tom", "La vecina", "Una política", "La hermana de Anna"], "«Meine Tante»"),
    ch("¿Cuándo graban?", ["El viernes", "El jueves", "El sábado", "Todos los días"], "«Lieber am Freitag»"),
    tf("El perro del vecino ladra todos los días.", false, "Solo los jueves."),
    tf("La tía vive del queso en una granja.", true, "«Sie macht Käse auf einem Bauernhof»"),
  ]),
  "grosseltern-b1": listening("la infancia del abuelo", "Seguir una charla larga sobre la vida de antes.", "En un banco del parque", "Una nieta le hace una entrevista a su abuelo", [
    ["f", "Mia", "Opa, ich muss für die Schule ein Interview machen.", "Abuelo, tengo que hacer una entrevista para la escuela."],
    ["m", "Opa", "Mit mir? Dann brauche ich meinen guten Hut.", "¿A mí? Entonces necesito mi sombrero bueno."],
    ["f", "Mia", "Wie war dein Schulweg?", "¿Cómo era tu camino a la escuela?"],
    ["m", "Opa", "Fünf Kilometer zu Fuß, im Schnee.", "Cinco kilómetros a pie, en la nieve."],
    ["f", "Mia", "Letztes Mal waren es drei.", "La última vez eran tres."],
    ["m", "Opa", "Der Weg wächst mit dem Alter. Schreib fünf.", "El camino crece con la edad. Anotá cinco."],
    ["f", "Mia", "Hattet ihr einen Fernseher?", "¿Tenían televisor?"],
    ["m", "Opa", "Nur der Bäcker. Samstags saß das halbe Dorf bei ihm.", "Solo el panadero. Los sábados medio pueblo estaba en su casa."],
    ["f", "Mia", "Und was habt ihr gespielt?", "¿Y a qué jugaban?"],
    ["m", "Opa", "Fußball, mit einer alten Mütze als Ball.", "Al fútbol, con un gorro viejo de pelota."],
    ["f", "Mia", "War früher alles besser?", "¿Antes era todo mejor?"],
    ["m", "Opa", "Nein. Nur meine Knie.", "No. Solo mis rodillas."],
  ], [
    ch("¿Para qué es la entrevista?", ["Para la escuela", "Para la radio", "Para un libro", "Para el médico"], "«für die Schule»"),
    ch("¿Quién tenía televisor?", ["El panadero", "El maestro", "El abuelo", "Todos"], "«Nur der Bäcker»"),
    ch("¿Con qué jugaban al fútbol?", ["Con un gorro", "Con una pelota nueva", "Con una lata", "Con un zapato"], "«mit einer alten Mütze als Ball»"),
    ch("¿Qué era mejor antes, según él?", ["Sus rodillas", "Todo", "La escuela", "La nieve"], "«Nur meine Knie»"),
    tf("El abuelo exagera la distancia.", true, "«Letztes Mal waren es drei»"),
    tf("El abuelo cree que antes todo era mejor.", false, "«Nein»"),
  ]),
};

const T: Record<string, Lesson> = {
  "lotto-b1": thema("palabras de la lotería", "🎟️", "Sumar palabras sobre la suerte.", ["Estas palabras aparecen los sábados a la noche."], ["Suerte."], [
    w("der Lottoschein", "el boleto de lotería", "🎟️", "Der Lottoschein dient jetzt als Lesezeichen.", "El boleto de lotería sirve ahora de señalador."),
    w("der Hauptgewinn", "el premio mayor", "🏆", "Der Hauptgewinn war ein Schwein.", "El premio mayor era un chancho."),
    w("die Glückszahl", "el número de la suerte", "7️⃣", "Die Glückszahl meiner Tante ist die Dreizehn.", "El número de la suerte de mi tía es el trece."),
  ], [
    cz("Der ___ war ein Schwein.", "El premio mayor era un chancho.", ["Hauptgewinn", "Hauptbahnhof", "Verlust", "Eingang"], "Hauptgewinn", "«gewinnen» → «Gewinn»."),
    cz("Der ___ dient jetzt als Lesezeichen.", "El boleto de lotería sirve ahora de señalador.", ["Lottoschein", "Sonnenschein", "Mondschein", "Führerschein"], "Lottoschein", "«Schein» = boleto."),
    { kind: "build", es: "El número de la suerte de mi tía es el trece", answer: "Die Glückszahl meiner Tante ist die Dreizehn", extra: ["meine", "Der", "dreißig"] },
    { kind: "write", es: "Decí que el premio mayor era un chancho.", references: ["Der Hauptgewinn war ein Schwein", "Ein Schwein war der Hauptgewinn"] },
    { kind: "dictation", de: "Der Lottoschein dient jetzt als Lesezeichen", es: "El boleto de lotería sirve ahora de señalador" },
  ], "Un premio con patas", "Una pareja vuelve de la feria", [
    ["m", "Jan", "Eva, wir haben den Hauptgewinn!", "¡Eva, ganamos el premio mayor!"],
    ["f", "Eva", "Super! Die Reise nach Rom?", "¡Genial! ¿El viaje a Roma?"],
    ["m", "Jan", "Nein, das Schwein.", "No, el chancho."],
    ["f", "Eva", "Wir wohnen im vierten Stock, Jan.", "Vivimos en el cuarto piso, Jan."],
    ["m", "Jan", "Es mag den Aufzug.", "Le gusta el ascensor."],
  ], [
    ch("¿Qué ganaron?", ["Un chancho", "Un viaje", "Dinero", "Un auto"], "«Nein, das Schwein»"),
    ch("¿Cuál es el problema?", ["Viven en un departamento", "No tienen auto", "Eva es alérgica", "Ya tienen uno"], "«Wir wohnen im vierten Stock»"),
    tf("Eva esperaba un viaje a Roma.", true, "«Die Reise nach Rom?»"),
  ]),
  "erste-liebe-b1": thema("palabras del enamoramiento", "🦋", "Sumar palabras sobre los nervios del amor.", ["Estas palabras aparecen a los quince, o a los ochenta."], ["Mariposas."], [
    w("das Herzklopfen", "las palpitaciones", "💓", "Das Herzklopfen hörte man bis in die letzte Reihe.", "Las palpitaciones se oían hasta la última fila."),
    w("der Schwarm", "el amor platónico", "🌟", "Der Schwarm meiner Schwester verkauft jetzt Versicherungen.", "El amor platónico de mi hermana ahora vende seguros."),
    w("das Kribbeln", "el cosquilleo", "✨", "Das Kribbeln im Bauch war leider nur Hunger.", "El cosquilleo en la panza, por desgracia, era solo hambre."),
  ], [
    cz("Der ___ meiner Schwester verkauft jetzt Versicherungen.", "El amor platónico de mi hermana ahora vende seguros.", ["Schwarm", "Schrank", "Schwamm", "Schirm"], "Schwarm", "De quien uno gusta en secreto."),
    cz("Das ___ im Bauch war leider nur Hunger.", "El cosquilleo en la panza, por desgracia, era solo hambre.", ["Kribbeln", "Klingeln", "Lächeln", "Schütteln"], "Kribbeln", "Mariposas en la panza."),
    { kind: "build", es: "Las palpitaciones se oían hasta la última fila", answer: "Das Herzklopfen hörte man bis in die letzte Reihe", extra: ["der", "hören", "letzten"] },
    { kind: "write", es: "Decí que el cosquilleo en la panza era solo hambre.", references: ["Das Kribbeln im Bauch war nur Hunger", "Das Kribbeln im Bauch war leider nur Hunger"] },
    { kind: "dictation", de: "Der Schwarm meiner Schwester verkauft jetzt Versicherungen", es: "El amor platónico de mi hermana ahora vende seguros" },
  ], "En el médico", "Un paciente y su médica", [
    ["m", "Herr Said", "Frau Doktor, ich habe Herzklopfen und ein Kribbeln im Bauch.", "Doctora, tengo palpitaciones y un cosquilleo en la panza."],
    ["f", "Frau Aydin", "Seit wann?", "¿Desde cuándo?"],
    ["m", "Herr Said", "Seit dem Tanzkurs am Montag.", "Desde la clase de baile del lunes."],
    ["f", "Frau Aydin", "Das ist nicht gefährlich. Wie heißt sie?", "No es peligroso. ¿Cómo se llama ella?"],
    ["m", "Herr Said", "Das ist das Problem: Ich habe vor Nervosität nicht gefragt.", "Ese es el problema: de los nervios no pregunté."],
  ], [
    ch("¿Qué diagnóstico hace la médica?", ["Está enamorado", "Tiene gripe", "Está cansado", "Comió mal"], "«Wie heißt sie?»"),
    ch("¿Cuándo empezó?", ["En la clase de baile", "En el trabajo", "En el médico", "En Navidad"], "«Seit dem Tanzkurs am Montag»"),
    tf("Sabe el nombre de la mujer.", false, "«nicht gefragt»"),
  ]),
  "podcast-b1": thema("palabras del estudio", "🎛️", "Sumar palabras sobre grabar.", ["Estas palabras aparecen antes de apretar el botón rojo."], ["Grabación."], [
    w("der Kopfhörer", "los auriculares", "🎧", "Der Kopfhörer funktioniert nur auf der linken Seite.", "Los auriculares andan solo del lado izquierdo."),
    w("die Tonaufnahme", "la grabación de sonido", "🔴", "Die Tonaufnahme besteht hauptsächlich aus Husten.", "La grabación de sonido consiste sobre todo en tos."),
    w("die Anekdote", "la anécdota", "💬", "Die Anekdote mit dem Huhn kennt jeder.", "La anécdota de la gallina la conocen todos."),
  ], [
    cz("Der ___ funktioniert nur auf der linken Seite.", "Los auriculares andan solo del lado izquierdo.", ["Kopfhörer", "Fernseher", "Kugelschreiber", "Fahrer"], "Kopfhörer", "Se usan en las orejas."),
    cz("Die ___ mit dem Huhn kennt jeder.", "La anécdota de la gallina la conocen todos.", ["Anekdote", "Apotheke", "Allergie", "Anzeige"], "Anekdote", "Historia corta y graciosa."),
    { kind: "build", es: "La grabación de sonido consiste sobre todo en tos", answer: "Die Tonaufnahme besteht hauptsächlich aus Husten", extra: ["von", "bestehen", "Der"] },
    { kind: "write", es: "Decí que los auriculares andan solo del lado izquierdo.", references: ["Der Kopfhörer funktioniert nur auf der linken Seite", "Der Kopfhörer geht nur auf der linken Seite"] },
    { kind: "dictation", de: "Die Anekdote mit dem Huhn kennt jeder", es: "La anécdota de la gallina la conocen todos" },
  ], "Prueba de sonido", "Un técnico y una invitada", [
    ["m", "Max", "Sagen Sie bitte etwas ins Mikrofon!", "¡Diga algo al micrófono, por favor!"],
    ["f", "Frau Beck", "Was soll ich denn sagen?", "¿Y qué digo?"],
    ["m", "Max", "Egal. Was haben Sie heute gefrühstückt?", "Da igual. ¿Qué desayunó hoy?"],
    ["f", "Frau Beck", "Das ist privat.", "Eso es privado."],
    ["m", "Max", "Danke, der Ton ist perfekt.", "Gracias, el sonido está perfecto."],
  ], [
    ch("¿Para qué pregunta Max por el desayuno?", ["Para probar el sonido", "Por curiosidad", "Para la entrevista", "Porque tiene hambre"], "«der Ton ist perfekt»"),
    ch("¿Qué contesta Frau Beck?", ["Que es privado", "Que no desayunó", "Café con pan", "Nada"], "«Das ist privat»"),
    tf("La prueba sale mal.", false, "«der Ton ist perfekt»"),
  ]),
  "grosseltern-b1": thema("palabras de los abuelos", "🧓", "Sumar palabras sobre la familia mayor.", ["Estas palabras aparecen los domingos a la tarde."], ["Abuelos."], [
    w("das Enkelkind", "el nieto o la nieta", "👶", "Das Enkelkind erklärt den Großeltern das Internet.", "El nieto les explica internet a los abuelos."),
    w("der Schaukelstuhl", "la mecedora", "🪑", "Der Schaukelstuhl quietscht im Takt der Uhr.", "La mecedora chirría al ritmo del reloj."),
    w("das Hörgerät", "el audífono", "👂", "Das Hörgerät schaltet Opa bei Streit einfach aus.", "El audífono, el abuelo lo apaga directamente cuando hay pelea."),
  ], [
    cz("Der ___ quietscht im Takt der Uhr.", "La mecedora chirría al ritmo del reloj.", ["Schaukelstuhl", "Rollstuhl", "Fahrstuhl", "Liegestuhl"], "Schaukelstuhl", "Se mueve para adelante y para atrás."),
    cz("Das ___ schaltet Opa bei Streit einfach aus.", "El audífono, el abuelo lo apaga directamente cuando hay pelea.", ["Hörgerät", "Haushaltsgerät", "Hörspiel", "Heizgerät"], "Hörgerät", "Aparato para oír."),
    { kind: "build", es: "El nieto les explica internet a los abuelos", answer: "Das Enkelkind erklärt den Großeltern das Internet", extra: ["die", "erklären", "dem"] },
    { kind: "write", es: "Decí que la mecedora chirría al ritmo del reloj.", references: ["Der Schaukelstuhl quietscht im Takt der Uhr", "Im Takt der Uhr quietscht der Schaukelstuhl"] },
    { kind: "dictation", de: "Das Hörgerät schaltet Opa bei Streit einfach aus", es: "El audífono, el abuelo lo apaga directamente cuando hay pelea" },
  ], "Oídos selectivos", "Dos abuelos en el living", [
    ["f", "Oma", "Kannst du bitte den Müll rausbringen?", "¿Podés sacar la basura, por favor?"],
    ["m", "Opa", "Was? Mein Hörgerät ist kaputt.", "¿Qué? Se me rompió el audífono."],
    ["f", "Oma", "Möchtest du ein Stück Kuchen?", "¿Querés una porción de torta?"],
    ["m", "Opa", "Ja, gern, mit Sahne!", "¡Sí, dale, con crema!"],
    ["f", "Oma", "Ein Wunder! Der Müll steht neben der Tür.", "¡Un milagro! La basura está al lado de la puerta."],
  ], [
    ch("¿Qué finge el abuelo?", ["Que no oye", "Que duerme", "Que está enfermo", "Que no tiene hambre"], "«Mein Hörgerät ist kaputt»"),
    ch("¿Cómo lo descubre la abuela?", ["Le ofrece torta", "Le grita", "Revisa el aparato", "Llama al médico"], "«Ja, gern, mit Sahne!»"),
    tf("El abuelo de verdad no oye nada.", false, "Oyó lo de la torta."),
  ]),
};

const F = {
  "lotto-b1": { prompt: "Imaginá que ganás un millón de euros. Escribí qué harías primero, a quién se lo contarías, qué no cambiarías y si creés que serías más feliz.", focus: ["Wenn ich … würde, würde ich …", "wäre / hätte", "Geld allein …"], minSentences: 6 },
  "erste-liebe-b1": { prompt: "Contá la historia de un primer amor (tuyo o inventado): cuántos años tenían, cómo se conocieron, qué pasó de vergonzoso y qué fue de esa persona.", focus: ["Als ich … war, …", "Damals …", "Was wohl aus … geworden ist"], minSentences: 6 },
  "podcast-b1": { prompt: "Escribí el guion de presentación de tu propio podcast: bienvenida, de qué se trata, quién es el invitado, una anécdota y qué tienen que hacer los oyentes.", focus: ["Herzlich willkommen zu …", "Es geht um …", "Schreibt uns …"], minSentences: 6 },
  "grosseltern-b1": { prompt: "Escribí sobre una persona mayor importante para vos: cómo era su vida antes, qué aprendiste de ella, qué historia repite siempre y qué le querrías preguntar.", focus: ["Zu seiner / ihrer Zeit …", "Von … habe ich … gelernt", "dieselben Geschichten"], minSentences: 6 },
};

export const PACK_LEBEN_79: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
