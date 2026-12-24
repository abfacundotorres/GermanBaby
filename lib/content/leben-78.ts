// A2: Pascua, un embotellamiento, pedir comida, un día de spa.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("ostern-a2", "Buscar huevos", "🐰", "A2", "Contar qué se hace en Pascua.", [
    lesson("a2-os-suchen", "¿Quién escondió los huevos?", "Hablar de dónde está escondido algo y de costumbres.", "🥚", [
      v("Der Osterhase versteckt die Eier im Garten.", "El conejo de Pascua esconde los huevos en el jardín.", "🐰", "Der Osterhase versteckt die Eier im Garten. Er sieht aus wie Papa.", "El conejo de Pascua esconde los huevos en el jardín. Se parece a papá."),
      v("Wir haben erst sieben Eier gefunden.", "Recién encontramos siete huevos.", "🥚", "Wir haben erst sieben Eier gefunden. Es waren zwölf.", "Recién encontramos siete huevos. Eran doce."),
      v("Schau mal unter dem Busch nach!", "¡Fijate abajo del arbusto!", "🌳", "Schau mal unter dem Busch nach! Da glänzt etwas.", "¡Fijate abajo del arbusto! Ahí brilla algo."),
      v("Die Kinder malen die Eier bunt an.", "Los chicos pintan los huevos de colores.", "🎨", "Die Kinder malen die Eier bunt an. Den Tisch leider auch.", "Los chicos pintan los huevos de colores. Lamentablemente, la mesa también."),
      v("An Ostern essen wir bei Oma Lamm.", "En Pascua comemos cordero en lo de la abuela.", "🍽️", "An Ostern essen wir bei Oma Lamm. Ich esse nur Kartoffeln.", "En Pascua comemos cordero en lo de la abuela. Yo como solo papas."),
      v("Der Hund hat den Schokoladenhasen gefressen.", "El perro se comió el conejo de chocolate.", "🐕", "Der Hund hat den Schokoladenhasen gefressen. Jetzt müssen wir zum Tierarzt.", "El perro se comió el conejo de chocolate. Ahora tenemos que ir al veterinario."),
    ], [
      cz("Wir haben ___ sieben Eier gefunden.", "Recién encontramos siete huevos.", ["erst", "schon", "immer", "bald"], "erst", "«erst» = recién, menos de lo esperado."),
      cz("Schau mal unter ___ Busch nach!", "¡Fijate abajo del arbusto!", ["dem", "den", "der", "das"], "dem", "Dónde: dativo masculino."),
      cz("Die Kinder malen die Eier bunt ___.", "Los chicos pintan los huevos de colores.", ["an", "auf", "aus", "ein"], "an", "«anmalen» = pintar."),
      cz("Der Hund hat den Schokoladenhasen ___.", "El perro se comió el conejo de chocolate.", ["gefressen", "fressen", "frisst", "fraß"], "gefressen", "Participio de «fressen»."),
      { kind: "build", es: "En Pascua comemos cordero en lo de la abuela", answer: "An Ostern essen wir bei Oma Lamm", extra: ["zu", "Im", "isst"] },
      { kind: "write", es: "Contá que recién encontraron siete huevos.", references: ["Wir haben erst sieben Eier gefunden", "Bis jetzt haben wir erst sieben Eier gefunden"] },
      { kind: "dictation", de: "Der Osterhase versteckt die Eier im Garten", es: "El conejo de Pascua esconde los huevos en el jardín" },
      { kind: "speak", de: "Schau mal unter dem Busch nach", es: "¡Fijate abajo del arbusto!" },
    ], "Falta uno", "Una pareja en el jardín", [
      ["f", "Eva", "Wie viele Eier hast du versteckt?", "¿Cuántos huevos escondiste?"],
      ["m", "Jan", "Zwölf. Die Kinder haben elf gefunden.", "Doce. Los chicos encontraron once."],
      ["f", "Eva", "Und wo ist das letzte?", "¿Y dónde está el último?"],
      ["m", "Jan", "Das habe ich vergessen.", "Eso me lo olvidé."],
      ["f", "Eva", "Jan, warum riecht dein Schuh so komisch?", "Jan, ¿por qué tu zapato tiene un olor tan raro?"],
    ], [
      ch("¿Cuántos huevos faltan?", ["Uno", "Once", "Doce", "Dos"], "Doce menos once."),
      ch("¿Dónde está, seguramente?", ["En el zapato", "En el árbol", "En la heladera", "En el auto"], "«warum riecht dein Schuh so komisch?»"),
      tf("Jan se acuerda perfecto de dónde los puso.", false, "«Das habe ich vergessen»"),
    ], ["Los animales «fressen», las personas «essen»."], []),
  ], "Sos abuelo/a en Alemania y festejás Pascua. Tuteás (du). Le contás al usuario cómo se buscan los huevos, le das pistas de dónde están y le preguntás qué se hace en su país.", "Frohe Ostern! Hast du schon ein Ei gefunden?", "¡Felices Pascuas! ¿Ya encontraste un huevo?"),

  unit("stau-a2", "No se mueve nada", "🚗", "A2", "Aguantar un embotellamiento y avisar que llegás tarde.", [
    lesson("a2-st-auto", "Quince kilómetros de autos", "Explicar por qué no llegás y buscar otra ruta.", "🚙", [
      v("Wir stehen seit einer Stunde im Stau.", "Hace una hora que estamos en un embotellamiento.", "🚗", "Wir stehen seit einer Stunde im Stau. Die Schnecke dort ist schneller.", "Hace una hora que estamos en un embotellamiento. Ese caracol es más rápido."),
      v("Es geht überhaupt nicht vorwärts.", "No avanzamos para nada.", "🛑", "Es geht überhaupt nicht vorwärts. Manche Leute spielen schon Karten.", "No avanzamos para nada. Algunos ya están jugando a las cartas."),
      v("Wir hätten den Zug nehmen sollen.", "Tendríamos que haber tomado el tren.", "🚆", "Wir hätten den Zug nehmen sollen. Aber der hat auch Verspätung.", "Tendríamos que haber tomado el tren. Pero ese también viene atrasado."),
      v("Fahr an der nächsten Ausfahrt raus!", "¡Salí en la próxima salida!", "↗️", "Fahr an der nächsten Ausfahrt raus! Ich kenne einen anderen Weg.", "¡Salí en la próxima salida! Conozco otro camino."),
      v("Wann sind wir endlich da?", "¿Cuándo llegamos de una vez?", "😩", "Wann sind wir endlich da? Das fragt Tim zum zehnten Mal.", "¿Cuándo llegamos de una vez? Tim lo pregunta por décima vez."),
      v("Fangt schon mal ohne uns an!", "¡Empiecen sin nosotros!", "📱", "Fangt schon mal ohne uns an! Aber lasst uns Kuchen übrig.", "¡Empiecen sin nosotros! Pero déjennos torta."),
    ], [
      cz("Wir stehen ___ einer Stunde im Stau.", "Hace una hora que estamos en un embotellamiento.", ["seit", "vor", "in", "ab"], "seit", "«seit» + presente = hace… que."),
      cz("Fahr an der nächsten Ausfahrt ___!", "¡Salí en la próxima salida!", ["raus", "rein", "rauf", "runter"], "raus", "«rausfahren» = salir."),
      cz("Fangt schon mal ohne ___ an!", "¡Empiecen sin nosotros!", ["uns", "wir", "unser", "euch"], "uns", "«ohne» + acusativo."),
      cz("Es geht ___ nicht vorwärts.", "No avanzamos para nada.", ["überhaupt", "übermorgen", "übrigens", "überall"], "überhaupt", "«überhaupt nicht» = para nada."),
      { kind: "build", es: "¿Cuándo llegamos de una vez?", answer: "Wann sind wir endlich da", extra: ["dort", "Wo", "seid"] },
      { kind: "write", es: "Contá que hace una hora que están en un embotellamiento.", references: ["Wir stehen seit einer Stunde im Stau", "Seit einer Stunde stehen wir im Stau"] },
      { kind: "dictation", de: "Es geht überhaupt nicht vorwärts", es: "No avanzamos para nada" },
      { kind: "speak", de: "Fangt schon mal ohne uns an", es: "¡Empiecen sin nosotros!" },
    ], "El atajo", "Una pareja en el auto", [
      ["m", "Tom", "Fahr hier raus! Ich kenne einen anderen Weg.", "¡Salí acá! Conozco otro camino."],
      ["f", "Lea", "Bist du sicher?", "¿Estás seguro?"],
      ["m", "Tom", "Ganz sicher. Jetzt links, dann rechts.", "Segurísimo. Ahora a la izquierda, después a la derecha."],
      ["f", "Lea", "Tom, wir stehen auf einem Bauernhof.", "Tom, estamos en una granja."],
      ["m", "Tom", "Ja. Aber ohne Stau!", "Sí. ¡Pero sin embotellamiento!"],
    ], [
      ch("¿Quién propone salir de la autopista?", ["Tom", "Lea", "El navegador", "Un policía"], "«Fahr hier raus!»"),
      ch("¿Dónde terminan?", ["En una granja", "En la playa", "En casa", "En un taller"], "«auf einem Bauernhof»"),
      tf("El atajo funcionó de maravilla.", false, "Están en una granja."),
    ], ["«Wir hätten … sollen» = tendríamos que haber…: es una fórmula útil para lamentarse."], []),
  ], "Esperás al usuario con la comida lista en Alemania. Tuteás (du). Te llama desde un embotellamiento; le preguntás dónde está, cuánto falta y qué hacen con la comida.", "Hallo! Wo bleibst du denn? Das Essen ist fertig!", "¡Hola! ¿Dónde te quedaste? ¡La comida está lista!"),

  unit("lieferdienst-a2", "Pedimos comida", "🛵", "A2", "Pedir comida a domicilio y resolver errores.", [
    lesson("a2-lf-falsch", "Esto no es lo mío", "Pedir por teléfono y reclamar si llega mal.", "📦", [
      v("Heute hat keiner Lust zu kochen.", "Hoy nadie tiene ganas de cocinar.", "🍳", "Heute hat keiner Lust zu kochen. Nicht einmal der Koch.", "Hoy nadie tiene ganas de cocinar. Ni siquiera el cocinero."),
      v("Wie lange dauert die Lieferung ungefähr?", "¿Cuánto tarda el envío más o menos?", "⏱️", "Wie lange dauert die Lieferung ungefähr? Wir haben schon großen Hunger.", "¿Cuánto tarda el envío más o menos? Ya tenemos mucha hambre."),
      v("Das habe ich gar nicht bestellt.", "Eso no lo pedí.", "🤨", "Das habe ich gar nicht bestellt. Aber es riecht gut.", "Eso no lo pedí. Pero tiene rico olor."),
      v("In der Tüte fehlt die Suppe.", "En la bolsa falta la sopa.", "🥣", "In der Tüte fehlt die Suppe. Der Löffel ist da.", "En la bolsa falta la sopa. La cuchara está."),
      v("Klingeln Sie bitte bei Beck, dritter Stock!", "¡Toque el timbre en Beck, tercer piso, por favor!", "🔔", "Klingeln Sie bitte bei Beck, dritter Stock! Der Aufzug ist kaputt, Entschuldigung.", "¡Toque el timbre en Beck, tercer piso, por favor! El ascensor no anda, disculpe."),
      v("Das Essen ist leider schon kalt.", "Lamentablemente, la comida ya está fría.", "🥶", "Das Essen ist leider schon kalt. Das Eis ist dafür warm.", "Lamentablemente, la comida ya está fría. El helado, en cambio, está caliente."),
    ], [
      cz("Heute hat keiner Lust ___ kochen.", "Hoy nadie tiene ganas de cocinar.", ["zu", "für", "um", "auf"], "zu", "«Lust haben, zu» + infinitivo."),
      cz("Das ___ ich gar nicht bestellt.", "Eso no lo pedí.", ["habe", "bin", "hat", "werde"], "habe", "Perfekt con «haben»."),
      cz("In der Tüte ___ die Suppe.", "En la bolsa falta la sopa.", ["fehlt", "fehlen", "fehle", "gefehlt"], "fehlt", "Sujeto: «die Suppe»."),
      cz("Klingeln Sie bitte ___ Beck, dritter Stock!", "¡Toque el timbre en Beck, tercer piso, por favor!", ["bei", "zu", "mit", "nach"], "bei", "Con nombres: «bei»."),
      { kind: "build", es: "Lamentablemente, la comida ya está fría", answer: "Das Essen ist leider schon kalt", extra: ["Der", "sind", "Kälte"] },
      { kind: "write", es: "Preguntá cuánto tarda el envío más o menos.", references: ["Wie lange dauert die Lieferung ungefähr", "Wie lange dauert ungefähr die Lieferung"] },
      { kind: "dictation", de: "Heute hat keiner Lust zu kochen", es: "Hoy nadie tiene ganas de cocinar" },
      { kind: "speak", de: "Das habe ich gar nicht bestellt", es: "Eso no lo pedí" },
    ], "Catorce pizzas", "Una clienta y un repartidor en la puerta", [
      ["m", "Max", "Guten Abend! Vierzehn Pizzas für Lenz.", "¡Buenas noches! Catorce pizzas para Lenz."],
      ["f", "Frau Lenz", "Das habe ich gar nicht bestellt! Ich wollte die Nummer vierzehn.", "¡Eso no lo pedí! Quería la número catorce."],
      ["m", "Max", "Oh. Und was machen wir jetzt?", "Uy. ¿Y ahora qué hacemos?"],
      ["f", "Frau Lenz", "Haben Sie heute Abend Zeit?", "¿Tiene tiempo esta noche?"],
      ["m", "Max", "Ja. Und elf Kollegen.", "Sí. Y once colegas."],
    ], [
      ch("¿Qué quería Frau Lenz?", ["Una pizza, la número 14", "Catorce pizzas", "Una sopa", "Nada"], "«Ich wollte die Nummer vierzehn»"),
      ch("¿Cómo lo resuelven?", ["Las comen entre todos", "Las tiran", "Las devuelven", "Llaman a la policía"], "«Und elf Kollegen»"),
      tf("Frau Lenz se pone furiosa.", false, "Lo invita a comer."),
    ], ["«Lust haben, etwas zu tun» y «Lust auf etwas haben»: «Lust zu kochen», «Lust auf Pizza»."], []),
  ], "Trabajás en un restaurante alemán y atendés los pedidos por teléfono. Tratás de usted. Tomás el pedido del usuario, le pedís la dirección y le decís cuánto tarda y cuánto cuesta.", "Restaurant «Zum Löwen», guten Abend! Was darf ich Ihnen bringen?", "Restaurante «Zum Löwen», ¡buenas noches! ¿Qué le puedo llevar?"),

  unit("wellness-a2", "Un día para relajarse", "🧖", "A2", "Pasar un día en la sauna y pedir lo que necesitás.", [
    lesson("a2-we-sauna", "Sin teléfono, por favor", "Reservar, preguntar reglas y describir cómo te sentís.", "🧖‍♀️", [
      v("Ich möchte mich heute nur entspannen.", "Hoy solo me quiero relajar.", "😌", "Ich möchte mich heute nur entspannen. Bitte ruf mich nicht an.", "Hoy solo me quiero relajar. Por favor, no me llames."),
      v("In der Sauna trägt man keinen Badeanzug.", "En el sauna no se usa malla.", "🩱", "In der Sauna trägt man keinen Badeanzug. Das wusste Pablo nicht.", "En el sauna no se usa malla. Pablo no lo sabía."),
      v("Es sind neunzig Grad da drin!", "¡Ahí adentro hay noventa grados!", "🌡️", "Es sind neunzig Grad da drin! Ein Ei wäre schon fertig.", "¡Ahí adentro hay noventa grados! Un huevo ya estaría listo."),
      v("Danach muss man kalt duschen.", "Después hay que ducharse con agua fría.", "🚿", "Danach muss man kalt duschen. Man hört die Leute schreien.", "Después hay que ducharse con agua fría. Se oye gritar a la gente."),
      v("Hier spricht man bitte leise.", "Acá se habla en voz baja, por favor.", "🤫", "Hier spricht man bitte leise. Nur Herr Roth schnarcht laut.", "Acá se habla en voz baja, por favor. Solo el señor Roth ronca fuerte."),
      v("Ich fühle mich wie neu geboren.", "Me siento como nuevo.", "✨", "Ich fühle mich wie neu geboren. Und ich habe riesigen Hunger.", "Me siento como nuevo. Y tengo un hambre enorme."),
    ], [
      cz("Ich möchte ___ heute nur entspannen.", "Hoy solo me quiero relajar.", ["mich", "mir", "sich", "ich"], "mich", "«sich entspannen»: acusativo."),
      cz("In der Sauna trägt man ___ Badeanzug.", "En el sauna no se usa malla.", ["keinen", "kein", "keine", "nicht"], "keinen", "«der Badeanzug», acusativo."),
      cz("Danach muss man kalt ___.", "Después hay que ducharse con agua fría.", ["duschen", "duscht", "geduscht", "dusche"], "duschen", "Modal + infinitivo."),
      cz("Hier spricht ___ bitte leise.", "Acá se habla en voz baja, por favor.", ["man", "sich", "sie", "es"], "man", "Regla general: «man»."),
      { kind: "build", es: "Me siento como nuevo", answer: "Ich fühle mich wie neu geboren", extra: ["mir", "als", "neue"] },
      { kind: "write", es: "Decí que hoy solo te querés relajar.", references: ["Ich möchte mich heute nur entspannen", "Heute möchte ich mich nur entspannen"] },
      { kind: "dictation", de: "In der Sauna trägt man keinen Badeanzug", es: "En el sauna no se usa malla" },
      { kind: "speak", de: "Danach muss man kalt duschen", es: "Después hay que ducharse con agua fría" },
    ], "El jefe en el sauna", "Dos personas en el sauna", [
      ["m", "Tom", "Puh, neunzig Grad! Hallo, ist hier noch Platz?", "¡Uf, noventa grados! Hola, ¿queda lugar?"],
      ["f", "Frau Beck", "Ja, setzen Sie sich, Herr Weber.", "Sí, siéntese, señor Weber."],
      ["m", "Tom", "Frau … Beck? Meine Chefin?", "¿Señora… Beck? ¿Mi jefa?"],
      ["f", "Frau Beck", "Hier spricht man bitte leise.", "Acá se habla en voz baja, por favor."],
      ["m", "Tom", "Ich gehe jetzt sehr lange kalt duschen.", "Me voy a dar una ducha fría muy larga."],
    ], [
      ch("¿A quién se encuentra Tom?", ["A su jefa", "A su mamá", "A una vecina", "A su médica"], "«Meine Chefin?»"),
      ch("¿Qué hace Tom?", ["Se va a duchar", "Se queda charlando", "Pide un aumento", "Se duerme"], "«sehr lange kalt duschen»"),
      tf("Los dos se conocen del trabajo.", true, "«Meine Chefin?»"),
    ], ["«man» + 3.ª persona da reglas: «Hier spricht man leise»."], []),
  ], "Trabajás en la recepción de unas termas alemanas. Tratás de usted. Le explicás al usuario las reglas del sauna, le ofrecés una toalla y un masaje y le decís los precios.", "Guten Tag und herzlich willkommen! Waren Sie schon einmal bei uns?", "¡Buen día y bienvenido/a! ¿Ya estuvo alguna vez acá?"),
];

const R: Record<string, Lesson> = {
  "ostern-a2": reading("Der Osterhase um fünf", "Leer sobre un papá disfrazado.", [], [], "Papa im Garten",
    ["Am Ostersonntag ist Papa sehr früh aufgestanden. Es war noch dunkel. Er hat ein Hasenkostüm angezogen und zwanzig Eier im Garten versteckt. Unter dem Busch, hinter dem Fahrrad, im Schuh von Opa. Dann ist die Tür zugefallen. Der Schlüssel war im Haus.", "Papa hat leise geklopft, aber alle haben geschlafen. Um sechs Uhr ist Frau Lenz, die Nachbarin, mit ihrem Hund vorbeigegangen. «Guten Morgen, Herr Osterhase», hat sie gesagt. Papa durfte bei ihr Kaffee trinken. Um acht haben die Kinder die Eier gesucht. Sie haben neunzehn gefunden. «Und wo ist Papa?», hat Mia gefragt. Da hat sie den Hasen am Fenster der Nachbarin gesehen. Er hat gewinkt und das zwanzigste Ei gegessen."],
    ["El domingo de Pascua, papá se levantó muy temprano. Todavía estaba oscuro. Se puso un disfraz de conejo y escondió veinte huevos en el jardín. Abajo del arbusto, atrás de la bicicleta, en el zapato del abuelo. Después se cerró la puerta. La llave estaba adentro.", "Papá golpeó despacito, pero todos dormían. A las seis pasó la señora Lenz, la vecina, con su perro. «Buen día, señor conejo de Pascua», dijo. Papá pudo tomar café en su casa. A las ocho los chicos buscaron los huevos. Encontraron diecinueve. «¿Y dónde está papá?», preguntó Mia. Entonces vio al conejo en la ventana de la vecina. Él saludó con la mano y se comió el huevo número veinte."],
    [ch("¿Por qué se quedó afuera papá?", ["Se cerró la puerta", "Lo echaron", "Perdió un huevo", "Quería tomar aire"], "«ist die Tür zugefallen»"),
     ch("¿Quién lo ayudó?", ["La vecina", "Mia", "El abuelo", "La policía"], "«Papa durfte bei ihr Kaffee trinken»"),
     ch("¿Dónde estaba el huevo número veinte?", ["Lo comió papá", "En el zapato", "Lo comió el perro", "Se rompió"], "«das zwanzigste Ei gegessen»"),
     tf("Papá escondió doce huevos.", false, "«zwanzig Eier»"),
     tf("Papá llevaba un disfraz de conejo.", true, "«ein Hasenkostüm»"),
     tf("Los chicos buscaron a las seis.", false, "«Um acht»")]),
  "stau-a2": reading("Hochzeit auf der Autobahn", "Leer sobre un embotellamiento con final feliz.", [], [], "Kilometer siebzig",
    ["Lea und Tom wollten am Samstag um zwölf Uhr heiraten. Um elf standen sie noch im Stau. Es ging überhaupt nicht vorwärts. Lea saß im weißen Kleid im Auto, und Tom hat zum zehnten Mal auf die Uhr geschaut. «Wir hätten den Zug nehmen sollen», hat er gesagt.", "Die Leute in den anderen Autos haben das Kleid gesehen. Ein Mann hatte eine Gitarre, eine Familie hatte Kuchen für einen Geburtstag. In einem alten blauen Auto saß eine Pfarrerin. Sie wollte eigentlich in den Urlaub fahren. Um halb eins haben Lea und Tom zwischen einem Bus und einem Eisauto geheiratet. Alle haben geklatscht. Dann ist es plötzlich wieder vorwärts gegangen. Die Familie von Lea hat im Restaurant zwei Stunden gewartet. «Ihr seid spät!», hat Oma gesagt. «Ja», hat Lea gelacht, «und verheiratet.»"],
    ["Lea y Tom querían casarse el sábado a las doce. A las once todavía estaban en un embotellamiento. No avanzaban para nada. Lea estaba en el auto con el vestido blanco, y Tom miró el reloj por décima vez. «Tendríamos que haber tomado el tren», dijo.", "La gente de los otros autos vio el vestido. Un hombre tenía una guitarra; una familia tenía torta para un cumpleaños. En un viejo auto azul había una pastora. En realidad se quería ir de vacaciones. A las doce y media, Lea y Tom se casaron entre un colectivo y un camión de helados. Todos aplaudieron. Después, de golpe, se volvió a avanzar. La familia de Lea esperó dos horas en el restaurante. «¡Llegan tarde!», dijo la abuela. «Sí», se rio Lea, «y casados»."],
    [ch("¿A qué hora se querían casar?", ["A las 12", "A las 11", "A las 12:30", "A las 2"], "«um zwölf Uhr heiraten»"),
     ch("¿Quién los casó?", ["Una pastora del embotellamiento", "Un hombre con guitarra", "La abuela", "Un policía"], "«saß eine Pfarrerin»"),
     ch("¿Dónde se casaron?", ["Entre un colectivo y un camión de helados", "En el restaurante", "En una iglesia", "En la playa"], "«zwischen einem Bus und einem Eisauto»"),
     tf("La familia de Lea estaba en la autopista.", false, "«hat im Restaurant … gewartet»"),
     tf("Una familia llevaba torta.", true, "«eine Familie hatte Kuchen»"),
     tf("Llegaron al restaurante sin estar casados.", false, "«und verheiratet»")]),
  "lieferdienst-a2": reading("Essen für Nummer 8", "Leer sobre dos vecinos y un error.", [], [], "Zwei Tüten",
    ["Herr Neumann hatte keine Lust zu kochen. Also hat er eine Suppe und einen Salat bestellt. Nach einer Stunde hat es geklingelt. In der Tüte waren aber Nudeln mit viel Käse. «Das habe ich gar nicht bestellt», hat er gesagt. Der Bote war schon weg.", "Auf der Tüte stand «Hausnummer 8». Herr Neumann wohnt in Nummer 6. Er ist nach drüben gegangen und hat bei Aydin geklingelt. Eine Frau hat die Tür geöffnet. Sie hatte eine Schüssel mit Suppe in der Hand. «Ach, Sie sind der Salat!», hat sie gelacht. Beide Essen waren schon kalt. Sie haben alles warm gemacht und zusammen gegessen. Jetzt bestellen sie jeden Freitag, immer mit der falschen Adresse."],
    ["El señor Neumann no tenía ganas de cocinar. Así que pidió una sopa y una ensalada. A la hora sonó el timbre. Pero en la bolsa había fideos con mucho queso. «Eso no lo pedí», dijo. El repartidor ya se había ido.", "En la bolsa decía «número 8». El señor Neumann vive en el número 6. Fue enfrente y tocó el timbre en Aydin. Abrió la puerta una mujer. Tenía un bol con sopa en la mano. «¡Ah, usted es la ensalada!», se rio. Las dos comidas ya estaban frías. Calentaron todo y comieron juntos. Ahora piden todos los viernes, siempre con la dirección equivocada."],
    [ch("¿Qué había pedido Herr Neumann?", ["Sopa y ensalada", "Fideos", "Pizza", "Pescado"], "«eine Suppe und einen Salat»"),
     ch("¿Por qué recibió otra cosa?", ["Confundieron los números de casa", "Pidió mal", "No había sopa", "Era una broma"], "«Hausnummer 8»"),
     ch("¿Qué hacen ahora los viernes?", ["Piden juntos a propósito mal", "Cocinan", "Van al restaurante", "Ayunan"], "«immer mit der falschen Adresse»"),
     tf("Herr Neumann vive en el número 8.", false, "«wohnt in Nummer 6»"),
     tf("La comida todavía estaba caliente.", false, "«waren schon kalt»"),
     tf("Frau Aydin se lo tomó con humor.", true, "«hat sie gelacht»")]),
  "wellness-a2": reading("Ein Gutschein für Papa", "Leer sobre un hombre que no sabe descansar.", [], [], "Drei Stunden Ruhe",
    ["Zum Geburtstag hat Papa einen Gutschein bekommen: einen Tag in der Therme. «Ich möchte mich heute nur entspannen», hat er gesagt. Aber er kann das nicht gut. Schon nach zehn Minuten in der Sauna hat er eine Schraube an der Tür gesehen. Sie war locker.", "Danach muss man eigentlich kalt duschen und ruhig liegen. Papa hat stattdessen den Hausmeister gesucht. Zusammen haben sie die Tür repariert, dann die Dusche und dann eine Lampe. Um vier Uhr war er schmutzig und sehr glücklich. «Und, wie war es?», hat Mama zu Hause gefragt. «Wunderbar! Ich fühle mich wie neu geboren.» Die Chefin der Therme hat ihm einen neuen Gutschein geschenkt. Er gilt für das ganze Jahr. Er soll nur sein Werkzeug mitbringen."],
    ["Para el cumpleaños, papá recibió un vale: un día en las termas. «Hoy solo me quiero relajar», dijo. Pero no le sale bien. Ya a los diez minutos en el sauna vio un tornillo en la puerta. Estaba flojo.", "Después, en realidad, hay que ducharse con agua fría y quedarse acostado tranquilo. Papá, en cambio, buscó al encargado. Juntos arreglaron la puerta, después la ducha y después una lámpara. A las cuatro estaba sucio y muy feliz. «¿Y, qué tal estuvo?», preguntó mamá en casa. «¡Maravilloso! Me siento como nuevo». La jefa de las termas le regaló otro vale. Vale para todo el año. Solo tiene que llevar sus herramientas."],
    [ch("¿Qué vio papá en el sauna?", ["Un tornillo flojo", "A su jefe", "Un ratón", "Una toalla"], "«eine Schraube an der Tür»"),
     ch("¿Qué hizo en vez de descansar?", ["Arreglar cosas", "Dormir", "Nadar", "Comer"], "«haben sie die Tür repariert»"),
     ch("¿Qué tiene que llevar la próxima vez?", ["Sus herramientas", "Una toalla", "Dinero", "A mamá"], "«sein Werkzeug mitbringen»"),
     tf("Papá volvió a casa enojado.", false, "«Wunderbar!»"),
     tf("El nuevo vale sirve todo el año.", true, "«für das ganze Jahr»"),
     tf("Papá sabe relajarse muy bien.", false, "«er kann das nicht gut»")]),
};

const P: Record<string, Lesson> = {
  "ostern-a2": practice("la Pascua", "Repasar escondites y fiestas con situaciones nuevas.", [
    pcz("Es ist ___ acht Uhr. Du hast noch Zeit.", "Son recién las ocho. Todavía tenés tiempo.", ["erst", "schon", "immer", "bald"], "erst", "«erst» = recién."),
    pcz("Der Ball liegt unter ___ Auto.", "La pelota está abajo del auto.", ["dem", "den", "der", "das"], "dem", "Dónde: dativo neutro."),
    pcz("Wer hat meinen Käse ___?", "¿Quién se comió mi queso? (hablás de la rata)", ["gefressen", "fressen", "frisst", "fraß"], "gefressen", "Participio."),
    qz("Un chico no encuentra el último huevo. ¿Cómo lo ayudás?", ["Schau mal unter dem Busch nach!", "Wir essen Lamm.", "Der Hund ist müde.", "Mal die Eier an!"], "Schau mal unter dem Busch nach!", "Le das una pista."),
    { kind: "build", es: "Los chicos pintan los huevos de colores", answer: "Die Kinder malen die Eier bunt an", extra: ["Farbe", "malt", "auf"] },
    { kind: "write", es: "Contá que en Pascua comen cordero en lo de la abuela.", references: ["An Ostern essen wir bei Oma Lamm", "Wir essen an Ostern bei Oma Lamm"] },
    { kind: "dictation", de: "Der Hund hat den Schokoladenhasen gefressen", es: "El perro se comió el conejo de chocolate" },
    { kind: "speak", de: "Wir haben erst sieben Eier gefunden", es: "Recién encontramos siete huevos" },
  ], "Encontrados en julio", "Dos hermanos en el sofá", [
    ["f", "Mia", "Tim, hier riecht etwas.", "Tim, acá hay olor a algo."],
    ["m", "Tim", "Schau mal unter dem Sofa nach!", "¡Fijate abajo del sofá!"],
    ["f", "Mia", "Ein Osterei! Es ist grün.", "¡Un huevo de Pascua! Es verde."],
    ["m", "Tim", "Wir haben dieses Jahr aber nur rote Eier angemalt.", "Pero este año solo pintamos huevos rojos."],
  ], [
    ch("¿Dónde está el huevo?", ["Abajo del sofá", "En el jardín", "En la heladera", "En la cama"], "«unter dem Sofa»"),
    ch("¿Por qué el color es una mala señal?", ["El huevo no era verde", "Tim odia el verde", "Es de chocolate", "Es de otro chico"], "«nur rote Eier angemalt»"),
    tf("El huevo está fresco.", false, "«hier riecht etwas»"),
  ]),
  "stau-a2": practice("el tránsito", "Repasar demoras y avisos con situaciones nuevas.", [
    pcz("Er wartet ___ zwei Stunden auf uns.", "Hace dos horas que nos espera.", ["seit", "vor", "in", "ab"], "seit", "Sigue ahora: «seit»."),
    pcz("Die Katze will ___! Mach die Tür auf!", "¡La gata quiere salir! ¡Abrí la puerta!", ["raus", "rein", "rauf", "runter"], "raus", "Hacia afuera."),
    pcz("Das ist ___ kein Problem.", "No es ningún problema, para nada.", ["überhaupt", "übermorgen", "übrigens", "überall"], "überhaupt", "«überhaupt kein»."),
    qz("Llegás tarde a una cena. ¿Qué escribís?", ["Fangt schon mal ohne uns an!", "Wann sind wir endlich da?", "Ihr hättet den Zug nehmen sollen.", "Fahrt an der Ausfahrt raus!"], "Fangt schon mal ohne uns an!", "Que no los esperen."),
    { kind: "build", es: "Tendríamos que haber tomado el tren", answer: "Wir hätten den Zug nehmen sollen", extra: ["haben", "der", "genommen"] },
    { kind: "write", es: "Preguntá, impaciente, cuándo llegan de una vez.", references: ["Wann sind wir endlich da", "Wann kommen wir endlich an"] },
    { kind: "dictation", de: "Wir stehen seit einer Stunde im Stau", es: "Hace una hora que estamos en un embotellamiento" },
    { kind: "speak", de: "Fahr an der nächsten Ausfahrt raus", es: "¡Salí en la próxima salida!" },
  ], "Llegada tardía", "Un empleado llama a su jefa", [
    ["m", "Jan", "Frau Beck, ich stehe leider im Stau.", "Señora Beck, lamentablemente estoy en un embotellamiento."],
    ["f", "Frau Beck", "Schon wieder? Und wo genau?", "¿Otra vez? ¿Y dónde exactamente?"],
    ["m", "Jan", "Auf der Autobahn. Es geht nicht vorwärts.", "En la autopista. No se avanza."],
    ["f", "Frau Beck", "Herr Wolf, Sie fahren doch mit dem Fahrrad.", "Señor Wolf, pero si usted viene en bicicleta."],
  ], [
    ch("¿Qué excusa pone Jan?", ["Un embotellamiento", "Está enfermo", "Se durmió", "Perdió el tren"], "«ich stehe leider im Stau»"),
    ch("¿Por qué no es creíble?", ["Va en bicicleta", "Es domingo", "Vive al lado", "No hay autopista"], "«Sie fahren doch mit dem Fahrrad»"),
    tf("Es la primera vez que Jan llega tarde.", false, "«Schon wieder?»"),
  ]),
  "lieferdienst-a2": practice("los pedidos", "Repasar pedidos y reclamos con situaciones nuevas.", [
    pcz("Hast du Lust, ins Kino ___ gehen?", "¿Tenés ganas de ir al cine?", ["zu", "für", "um", "auf"], "zu", "«Lust haben, … zu»."),
    pcz("Hier ___ zwei Gabeln.", "Acá faltan dos tenedores.", ["fehlen", "fehlt", "fehle", "gefehlt"], "fehlen", "Plural."),
    pcz("Ich wohne noch ___ meinen Eltern.", "Todavía vivo en lo de mis padres.", ["bei", "zu", "mit", "nach"], "bei", "Con personas: «bei»."),
    qz("Pediste fideos y te trajeron pescado. ¿Qué decís?", ["Das habe ich gar nicht bestellt.", "Wie lange dauert es?", "Es schmeckt wunderbar.", "Heute koche ich."], "Das habe ich gar nicht bestellt.", "No es lo que pediste."),
    { kind: "build", es: "En la bolsa falta la sopa", answer: "In der Tüte fehlt die Suppe", extra: ["fehlen", "den", "Topf"] },
    { kind: "write", es: "Decí que lamentablemente la comida ya está fría.", references: ["Das Essen ist leider schon kalt", "Leider ist das Essen schon kalt"] },
    { kind: "dictation", de: "Wie lange dauert die Lieferung ungefähr", es: "¿Cuánto tarda el envío más o menos?" },
    { kind: "speak", de: "In der Tüte fehlt die Suppe", es: "En la bolsa falta la sopa" },
  ], "Quinto piso", "Un repartidor y una clienta por el portero eléctrico", [
    ["m", "Tom", "Guten Abend, Ihr Essen ist da!", "¡Buenas noches, llegó su comida!"],
    ["f", "Anna", "Super! Fünfter Stock, bitte.", "¡Genial! Quinto piso, por favor."],
    ["m", "Tom", "Der Aufzug ist kaputt.", "El ascensor no anda."],
    ["f", "Anna", "Ich weiß. Deshalb koche ich nicht: Ich will nicht einkaufen gehen.", "Ya sé. Por eso no cocino: no quiero ir a hacer las compras."],
    ["m", "Tom", "Haben Sie vielleicht einen Korb und eine Schnur?", "¿Tendrá quizás una canasta y una soga?"],
  ], [
    ch("¿Por qué pide comida Anna?", ["Para no subir y bajar", "Está enferma", "No sabe cocinar", "Tiene visitas"], "«Ich will nicht einkaufen gehen»"),
    ch("¿Qué idea tiene Tom?", ["Subir la comida con una soga", "Dejarla en la calle", "Comérsela", "Llamar al técnico"], "«einen Korb und eine Schnur»"),
    tf("El ascensor funciona.", false, "«Der Aufzug ist kaputt»"),
  ]),
  "wellness-a2": practice("las termas", "Repasar reglas y bienestar con situaciones nuevas.", [
    pcz("Kannst du ___ am Wochenende gut entspannen?", "¿Te podés relajar bien el fin de semana?", ["dich", "dir", "sich", "du"], "dich", "Acusativo reflexivo."),
    pcz("Wir haben leider ___ Whirlpool.", "Lamentablemente, no tenemos hidromasaje.", ["keinen", "kein", "keine", "nicht"], "keinen", "Masculino, acusativo."),
    pcz("Vor dem Essen soll man die Hände ___.", "Antes de comer hay que lavarse las manos.", ["waschen", "wäscht", "gewaschen", "wasche"], "waschen", "Modal + infinitivo."),
    qz("Alguien habla fuerte en la sala de descanso. ¿Qué le decís?", ["Hier spricht man bitte leise.", "Es sind neunzig Grad!", "Ich habe Hunger.", "Danach muss man duschen."], "Hier spricht man bitte leise.", "Regla con «man»."),
    { kind: "build", es: "Después hay que ducharse con agua fría", answer: "Danach muss man kalt duschen", extra: ["müssen", "sich", "Kälte"] },
    { kind: "write", es: "Decí que te sentís como nuevo.", references: ["Ich fühle mich wie neu geboren", "Ich fühle mich wieder wie neu geboren"] },
    { kind: "dictation", de: "Hier spricht man bitte leise", es: "Acá se habla en voz baja, por favor" },
    { kind: "speak", de: "Ich möchte mich heute nur entspannen", es: "Hoy solo me quiero relajar" },
  ], "El masaje", "Un cliente y una masajista", [
    ["f", "Frau Aydin", "Wo tut es Ihnen weh?", "¿Dónde le duele?"],
    ["m", "Herr Said", "Überall. Ich sitze den ganzen Tag am Computer.", "En todos lados. Estoy sentado todo el día en la computadora."],
    ["f", "Frau Aydin", "Ihr Rücken ist hart wie ein Tisch.", "Su espalda está dura como una mesa."],
    ["m", "Herr Said", "Aua! Und was kostet eine Stunde?", "¡Ay! ¿Y cuánto cuesta una hora?"],
    ["f", "Frau Aydin", "Neunzig Euro. Nicht wieder hart werden, bitte!", "Noventa euros. ¡No se me vuelva a poner duro, por favor!"],
  ], [
    ch("¿Por qué le duele todo?", ["Está sentado todo el día", "Hizo deporte", "Se cayó", "Durmió mal"], "«den ganzen Tag am Computer»"),
    ch("¿Por qué se vuelve a poner tenso?", ["Por el precio", "Por el frío", "Por la música", "Por el jefe"], "«Neunzig Euro. Nicht wieder hart werden»"),
    tf("Le duele solo la cabeza.", false, "«Überall»"),
  ]),
};

const L: Record<string, Lesson> = {
  "ostern-a2": listening("los preparativos de Pascua", "Seguir una charla larga sobre la fiesta.", "En la cocina de la abuela", "Una abuela y su nieto preparan la Pascua", [
    ["f", "Oma", "Tim, hilfst du mir mit den Eiern?", "Tim, ¿me ayudás con los huevos?"],
    ["m", "Tim", "Klar! Welche Farben haben wir?", "¡Claro! ¿Qué colores tenemos?"],
    ["f", "Oma", "Rot, Blau und Gelb. Zuerst müssen die Eier zehn Minuten kochen.", "Rojo, azul y amarillo. Primero los huevos tienen que hervir diez minutos."],
    ["m", "Tim", "Und wer kommt am Sonntag?", "¿Y quién viene el domingo?"],
    ["f", "Oma", "Alle! Wir sind elf Personen und ein Hund.", "¡Todos! Somos once personas y un perro."],
    ["m", "Tim", "Was gibt es zu essen?", "¿Qué hay de comer?"],
    ["f", "Oma", "Lamm mit Kartoffeln. Und für deine Schwester Gemüse.", "Cordero con papas. Y para tu hermana, verduras."],
    ["m", "Tim", "Kommt der Osterhase auch?", "¿Viene también el conejo de Pascua?"],
    ["f", "Oma", "Natürlich. Er versteckt die Eier am Morgen im Garten.", "Por supuesto. Esconde los huevos a la mañana en el jardín."],
    ["m", "Tim", "Und wenn es regnet?", "¿Y si llueve?"],
    ["f", "Oma", "Dann versteckt er sie im Wohnzimmer.", "Entonces los esconde en el living."],
    ["m", "Tim", "Gut. Sag Opa, er soll nicht wieder ein Ei in die Lampe legen.", "Bueno. Decile al abuelo que no ponga otra vez un huevo en la lámpara."],
  ], [
    ch("¿Cuánto tienen que hervir los huevos?", ["Diez minutos", "Dos minutos", "Una hora", "Veinte minutos"], "«zehn Minuten kochen»"),
    ch("¿Cuántas personas vienen?", ["Once", "Doce", "Siete", "Diez"], "«elf Personen und ein Hund»"),
    ch("¿Qué come la hermana?", ["Verduras", "Cordero", "Pescado", "Solo huevos"], "«für deine Schwester Gemüse»"),
    ch("¿Dónde esconden los huevos si llueve?", ["En el living", "En el sótano", "En el auto", "En el jardín igual"], "«im Wohnzimmer»"),
    tf("Tienen pintura verde.", false, "«Rot, Blau und Gelb»"),
    tf("Tim ya sospecha quién es el conejo.", true, "Menciona al abuelo."),
  ]),
  "stau-a2": listening("un viaje en auto que no termina", "Seguir una charla larga en la autopista.", "En la autopista", "Un padre y su hija en un embotellamiento", [
    ["f", "Mia", "Papa, wann sind wir endlich da?", "Papá, ¿cuándo llegamos de una vez?"],
    ["m", "Papa", "Bald. Es sind nur noch dreißig Kilometer.", "Pronto. Son solo treinta kilómetros más."],
    ["f", "Mia", "Das hast du vor einer Stunde auch gesagt.", "Eso también lo dijiste hace una hora."],
    ["m", "Papa", "Ja, weil wir im Stau stehen.", "Sí, porque estamos en un embotellamiento."],
    ["f", "Mia", "Warum gibt es hier einen Stau?", "¿Por qué hay un embotellamiento acá?"],
    ["m", "Papa", "Im Radio sagen sie: Kühe auf der Straße.", "En la radio dicen: vacas en la ruta."],
    ["f", "Mia", "Kühe? Wie viele denn?", "¿Vacas? ¿Cuántas?"],
    ["m", "Papa", "Sechs. Die Polizei fängt sie gerade.", "Seis. La policía las está atrapando."],
    ["f", "Mia", "Darf ich aussteigen und helfen?", "¿Puedo bajar a ayudar?"],
    ["m", "Papa", "Nein, das ist zu gefährlich. Möchtest du einen Apfel?", "No, es demasiado peligroso. ¿Querés una manzana?"],
    ["f", "Mia", "Den habe ich schon gegessen. Und dein Brot auch.", "Ya me la comí. Y tu pan también."],
    ["m", "Papa", "Dann hoffe ich, dass die Polizei schnell ist.", "Entonces espero que la policía sea rápida."],
  ], [
    ch("¿Cuántos kilómetros faltan?", ["Treinta", "Trece", "Tres", "Sesenta"], "«nur noch dreißig Kilometer»"),
    ch("¿Por qué hay embotellamiento?", ["Por unas vacas", "Por un accidente", "Por la nieve", "Por una obra"], "«Kühe auf der Straße»"),
    ch("¿Qué quiere hacer Mia?", ["Ayudar a atraparlas", "Dormir", "Volver a casa", "Ir al baño"], "«aussteigen und helfen»"),
    ch("¿Qué hizo Mia con la comida?", ["Se la comió toda", "La tiró", "La guardó", "Se la dio a una vaca"], "«Und dein Brot auch»"),
    tf("Son seis vacas.", true, "«Sechs»"),
    tf("El papá la deja bajar.", false, "«das ist zu gefährlich»"),
  ]),
  "lieferdienst-a2": listening("un pedido por teléfono", "Seguir un pedido largo con cambios.", "Por teléfono", "Un cliente pide comida a un restaurante", [
    ["f", "Frau Lenz", "Restaurant Lenz, guten Abend!", "Restaurante Lenz, ¡buenas noches!"],
    ["m", "Max", "Guten Abend! Ich möchte etwas bestellen.", "¡Buenas noches! Quisiera pedir algo."],
    ["f", "Frau Lenz", "Gern. Was darf es sein?", "Con gusto. ¿Qué va a ser?"],
    ["m", "Max", "Zwei Suppen, einen Salat und einmal Nudeln.", "Dos sopas, una ensalada y una porción de fideos."],
    ["f", "Frau Lenz", "Die Suppe ist leider aus. Wir haben noch Fisch.", "Lamentablemente, se terminó la sopa. Todavía tenemos pescado."],
    ["m", "Max", "Dann zweimal Fisch, bitte. Wie lange dauert die Lieferung ungefähr?", "Entonces, dos pescados, por favor. ¿Cuánto tarda el envío más o menos?"],
    ["f", "Frau Lenz", "Etwa vierzig Minuten. Wohin sollen wir liefern?", "Unos cuarenta minutos. ¿Adónde lo llevamos?"],
    ["m", "Max", "Gartenstraße zwölf, zweiter Stock, bei Weber.", "Gartenstraße doce, segundo piso, en Weber."],
    ["f", "Frau Lenz", "Gartenstraße zwölf? Das ist direkt über uns!", "¿Gartenstraße doce? ¡Es justo arriba de nosotros!"],
    ["m", "Max", "Ja. Aber ich habe schon meinen Schlafanzug an.", "Sí. Pero ya tengo puesto el pijama."],
    ["f", "Frau Lenz", "Das macht achtundvierzig Euro und zwanzig Treppen.", "Son cuarenta y ocho euros y veinte escalones."],
    ["m", "Max", "Für die Treppen gebe ich Trinkgeld.", "Por los escalones doy propina."],
  ], [
    ch("¿Qué se había terminado?", ["La sopa", "La ensalada", "El pescado", "Los fideos"], "«Die Suppe ist leider aus»"),
    ch("¿Cuánto tarda el envío?", ["Unos 40 minutos", "Unos 14 minutos", "Una hora", "Diez minutos"], "«Etwa vierzig Minuten»"),
    ch("¿Dónde vive Max?", ["Arriba del restaurante", "Lejos", "Enfrente del parque", "En otra ciudad"], "«Das ist direkt über uns!»"),
    ch("¿Por qué no baja?", ["Está en pijama", "Está enfermo", "Llueve", "Tiene visitas"], "«meinen Schlafanzug an»"),
    tf("Al final pide dos sopas.", false, "«Dann zweimal Fisch»"),
    tf("Va a dar propina.", true, "«gebe ich Trinkgeld»"),
  ]),
  "wellness-a2": listening("la primera vez en el sauna", "Seguir una explicación larga de las reglas.", "En la recepción de las termas", "Una empleada y un visitante nuevo", [
    ["f", "Frau Beck", "Guten Tag! Sind Sie zum ersten Mal hier?", "¡Buen día! ¿Es la primera vez que viene?"],
    ["m", "Pablo", "Ja. Ich war noch nie in einer Sauna.", "Sí. Nunca estuve en un sauna."],
    ["f", "Frau Beck", "Kein Problem. Zuerst duschen Sie warm.", "Ningún problema. Primero se ducha con agua tibia."],
    ["m", "Pablo", "Gut. Und dann ziehe ich meine Badehose an?", "Bien. ¿Y después me pongo el traje de baño?"],
    ["f", "Frau Beck", "Nein, in der Sauna trägt man nichts. Nur ein Handtuch.", "No, en el sauna no se usa nada. Solo una toalla."],
    ["m", "Pablo", "Nichts? Gar nichts?", "¿Nada? ¿Nada de nada?"],
    ["f", "Frau Beck", "Genau. Bleiben Sie am Anfang nur acht Minuten.", "Exacto. Al principio quédese solo ocho minutos."],
    ["m", "Pablo", "Und wie heiß ist es?", "¿Y qué temperatura hay?"],
    ["f", "Frau Beck", "Die kleine hat sechzig Grad, die große neunzig.", "El chico tiene sesenta grados; el grande, noventa."],
    ["m", "Pablo", "Dann nehme ich die kleine. Und danach?", "Entonces voy al chico. ¿Y después?"],
    ["f", "Frau Beck", "Danach duschen Sie kalt und trinken viel Wasser.", "Después se ducha con agua fría y toma mucha agua."],
    ["m", "Pablo", "Haben Sie auch ein sehr, sehr großes Handtuch?", "¿Tiene también una toalla muy, muy grande?"],
  ], [
    ch("¿Cuántas veces estuvo Pablo en un sauna?", ["Nunca", "Una", "Dos", "Muchas"], "«Ich war noch nie in einer Sauna»"),
    ch("¿Cuánto debe quedarse al principio?", ["Ocho minutos", "Dieciocho minutos", "Una hora", "Tres minutos"], "«nur acht Minuten»"),
    ch("¿Qué sauna elige?", ["El de 60 grados", "El de 90 grados", "Ninguno", "Los dos"], "«Dann nehme ich die kleine»"),
    ch("¿Por qué pide una toalla enorme?", ["Le da vergüenza", "Tiene frío", "Es para el perro", "Perdió la suya"], "No se usa traje de baño."),
    tf("En el sauna se usa traje de baño.", false, "«trägt man nichts»"),
    tf("Después hay que tomar mucha agua.", true, "«trinken viel Wasser»"),
  ]),
};

const T: Record<string, Lesson> = {
  "ostern-a2": thema("palabras de Pascua", "🐣", "Sumar palabras sobre la fiesta.", ["Estas palabras aparecen en marzo y abril."], ["Pascua."], [
    w("das Osternest", "el nido de Pascua", "🪺", "Das Osternest steht auf dem Klavier.", "El nido de Pascua está sobre el piano."),
    w("der Schokoladenhase", "el conejo de chocolate", "🍫", "Der Schokoladenhase hat keine Ohren mehr.", "El conejo de chocolate ya no tiene orejas."),
    w("das Lamm", "el cordero", "🐑", "Das Lamm auf der Wiese heißt Berta.", "El cordero del prado se llama Berta."),
  ], [
    cz("Der ___ hat keine Ohren mehr.", "El conejo de chocolate ya no tiene orejas.", ["Schokoladenhase", "Regenschirm", "Schneemann", "Geburtstag"], "Schokoladenhase", "Siempre se empieza por las orejas."),
    cz("Das ___ steht auf dem Klavier.", "El nido de Pascua está sobre el piano.", ["Osternest", "Wochenende", "Badezimmer", "Frühstück"], "Osternest", "Ahí van los huevos."),
    { kind: "build", es: "El cordero del prado se llama Berta", answer: "Das Lamm auf der Wiese heißt Berta", extra: ["den", "heißen", "die"] },
    { kind: "write", es: "Decí que el conejo de chocolate ya no tiene orejas.", references: ["Der Schokoladenhase hat keine Ohren mehr", "Der Schokoladenhase hat jetzt keine Ohren mehr"] },
    { kind: "dictation", de: "Das Osternest steht auf dem Klavier", es: "El nido de Pascua está sobre el piano" },
  ], "Sin orejas", "Una mamá y su hijo", [
    ["f", "Mama", "Tim, warum hat der Hase keine Ohren mehr?", "Tim, ¿por qué el conejo ya no tiene orejas?"],
    ["m", "Tim", "Vielleicht hört er nicht gern Musik.", "Quizás no le gusta oír música."],
    ["f", "Mama", "Und warum ist dein Mund braun?", "¿Y por qué tenés la boca marrón?"],
    ["m", "Tim", "Er hat mich geküsst.", "Me dio un beso."],
  ], [
    ch("¿Qué pasó con las orejas?", ["Se las comió Tim", "Se derritieron", "Se las comió el perro", "Venía así"], "«warum ist dein Mund braun?»"),
    ch("¿Cómo explica Tim su boca?", ["El conejo lo besó", "Comió pan", "Es pintura", "No dice nada"], "«Er hat mich geküsst»"),
    tf("Tim confiesa enseguida.", false, "Inventa excusas."),
  ]),
  "stau-a2": thema("palabras de la autopista", "🛣️", "Sumar palabras sobre la ruta.", ["Estas palabras aparecen en la radio y en los carteles."], ["Autopista."], [
    w("die Rettungsgasse", "el corredor de emergencia", "🚑", "Die Rettungsgasse muss immer frei sein.", "El corredor de emergencia siempre tiene que estar libre."),
    w("der Standstreifen", "la banquina", "🚧", "Der Standstreifen ist kein Parkplatz.", "La banquina no es un estacionamiento."),
    w("der Geisterfahrer", "el conductor en contramano", "👻", "Der Geisterfahrer denkt, alle anderen fahren falsch.", "El conductor en contramano cree que todos los demás van mal."),
  ], [
    cz("Die ___ muss immer frei sein.", "El corredor de emergencia siempre tiene que estar libre.", ["Rettungsgasse", "Fahrkarte", "Speisekarte", "Haustür"], "Rettungsgasse", "Por ahí pasa la ambulancia."),
    cz("Der ___ ist kein Parkplatz.", "La banquina no es un estacionamiento.", ["Standstreifen", "Fahrstuhl", "Bahnhof", "Spielplatz"], "Standstreifen", "El borde de la autopista."),
    { kind: "build", es: "El conductor en contramano cree que todos los demás van mal", answer: "Der Geisterfahrer denkt, alle anderen fahren falsch", extra: ["fährt", "Die", "richtig"] },
    { kind: "write", es: "Decí que la banquina no es un estacionamiento.", references: ["Der Standstreifen ist kein Parkplatz", "Ein Standstreifen ist kein Parkplatz"] },
    { kind: "dictation", de: "Die Rettungsgasse muss immer frei sein", es: "El corredor de emergencia siempre tiene que estar libre" },
  ], "Picnic prohibido", "Una policía y un conductor", [
    ["f", "Frau Aydin", "Was machen Sie hier auf dem Standstreifen?", "¿Qué hace acá en la banquina?"],
    ["m", "Herr Roth", "Wir machen ein Picknick. Möchten Sie Tee?", "Hacemos un picnic. ¿Quiere té?"],
    ["f", "Frau Aydin", "Das ist hier verboten!", "¡Acá está prohibido!"],
    ["m", "Herr Roth", "Ohne Zucker?", "¿Sin azúcar?"],
    ["f", "Frau Aydin", "Bitte fahren Sie weiter. Sofort!", "Por favor, siga viaje. ¡Enseguida!"],
  ], [
    ch("¿Qué hace Herr Roth en la banquina?", ["Un picnic", "Arregla el auto", "Duerme", "Llama por teléfono"], "«Wir machen ein Picknick»"),
    ch("¿Qué le ofrece a la policía?", ["Té", "Café", "Torta", "Dinero"], "«Möchten Sie Tee?»"),
    tf("La policía se queda a tomar té.", false, "«Bitte fahren Sie weiter»"),
  ]),
  "lieferdienst-a2": thema("palabras del envío", "🥡", "Sumar palabras sobre comida a domicilio.", ["Estas palabras aparecen cuando nadie cocina."], ["Envíos."], [
    w("der Lieferdienst", "el servicio de envíos", "🛵", "Der Lieferdienst kennt schon unseren Hund.", "El servicio de envíos ya conoce a nuestro perro."),
    w("die Lieferadresse", "la dirección de entrega", "📍", "Die Lieferadresse ist eine Bank im Park.", "La dirección de entrega es un banco en el parque."),
    w("die Pappschachtel", "la caja de cartón", "📦", "Die Pappschachtel ist warm und fettig.", "La caja de cartón está caliente y grasosa."),
  ], [
    cz("Der ___ kennt schon unseren Hund.", "El servicio de envíos ya conoce a nuestro perro.", ["Lieferdienst", "Fahrplan", "Sprachkurs", "Kühlschrank"], "Lieferdienst", "Trae la comida a casa."),
    cz("Die ___ ist eine Bank im Park.", "La dirección de entrega es un banco en el parque.", ["Lieferadresse", "Lieblingsfarbe", "Jahreszeit", "Hausaufgabe"], "Lieferadresse", "Adónde se lleva el pedido."),
    { kind: "build", es: "La caja de cartón está caliente y grasosa", answer: "Die Pappschachtel ist warm und fettig", extra: ["sind", "kalt", "Der"] },
    { kind: "write", es: "Decí que el servicio de envíos ya conoce a tu perro.", references: ["Der Lieferdienst kennt schon unseren Hund", "Der Lieferdienst kennt schon meinen Hund"] },
    { kind: "dictation", de: "Die Lieferadresse ist eine Bank im Park", es: "La dirección de entrega es un banco en el parque" },
  ], "La tercera del parque", "Un repartidor llama a una clienta", [
    ["m", "Jan", "Guten Tag, ich bin im Park. Wo sind Sie?", "Buen día, estoy en el parque. ¿Dónde está usted?"],
    ["f", "Eva", "Auf der dritten Bank, neben dem Mann mit dem Hut.", "En el tercer banco, al lado del hombre del sombrero."],
    ["m", "Jan", "Hier haben alle Männer einen Hut!", "¡Acá todos los hombres tienen sombrero!"],
    ["f", "Eva", "Dann rufe ich laut «Pizza»!", "¡Entonces grito «pizza» bien fuerte!"],
    ["m", "Jan", "Nein! Jetzt kommen zwanzig Leute zu mir!", "¡No! ¡Ahora vienen veinte personas hacia mí!"],
  ], [
    ch("¿Dónde está Eva?", ["En un banco del parque", "En su casa", "En la oficina", "En la playa"], "«Auf der dritten Bank»"),
    ch("¿Qué pasa cuando grita «pizza»?", ["Se acerca mucha gente", "Nadie la oye", "Llega un perro", "Se va Jan"], "«Jetzt kommen zwanzig Leute zu mir!»"),
    tf("La descripción de Eva es muy útil.", false, "Todos llevan sombrero."),
  ]),
  "wellness-a2": thema("palabras de las termas", "🛁", "Sumar palabras sobre relajarse.", ["Estas palabras aparecen en los carteles de las termas."], ["Bienestar."], [
    w("das Dampfbad", "el baño de vapor", "💨", "Das Dampfbad riecht nach Zitrone.", "El baño de vapor huele a limón."),
    w("die Massage", "el masaje", "💆", "Die Massage dauert eine halbe Stunde.", "El masaje dura media hora."),
    w("der Whirlpool", "el hidromasaje", "🫧", "Der Whirlpool ist immer besetzt.", "El hidromasaje siempre está ocupado."),
  ], [
    cz("Das ___ riecht nach Zitrone.", "El baño de vapor huele a limón.", ["Dampfbad", "Flugzeug", "Fahrrad", "Hemd"], "Dampfbad", "«Dampf» = vapor."),
    cz("Der ___ ist immer besetzt.", "El hidromasaje siempre está ocupado.", ["Whirlpool", "Löffel", "Kalender", "Schlüssel"], "Whirlpool", "Agua con burbujas."),
    { kind: "build", es: "El masaje dura media hora", answer: "Die Massage dauert eine halbe Stunde", extra: ["halb", "Der", "dauern"] },
    { kind: "write", es: "Decí que el hidromasaje siempre está ocupado.", references: ["Der Whirlpool ist immer besetzt", "Immer ist der Whirlpool besetzt"] },
    { kind: "dictation", de: "Das Dampfbad riecht nach Zitrone", es: "El baño de vapor huele a limón" },
  ], "Anteojos empañados", "Dos amigos en el baño de vapor", [
    ["m", "Max", "Lea, bist du das?", "Lea, ¿sos vos?"],
    ["f", "Frau Lenz", "Nein, ich bin Frau Lenz.", "No, soy la señora Lenz."],
    ["m", "Max", "Entschuldigung! Im Dampfbad sehe ich ohne Brille nichts.", "¡Disculpe! En el baño de vapor, sin anteojos no veo nada."],
    ["f", "Frau Lenz", "Das merke ich. Sie sitzen auf meinem Handtuch.", "Ya me doy cuenta. Está sentado en mi toalla."],
  ], [
    ch("¿Por qué se confunde Max?", ["No ve sin anteojos", "Está dormido", "Es de noche", "Tiene fiebre"], "«ohne Brille nichts»"),
    ch("¿Dónde está sentado?", ["En la toalla de Frau Lenz", "En el piso", "En el hidromasaje", "Al lado de Lea"], "«Sie sitzen auf meinem Handtuch»"),
    tf("Max encontró a Lea.", false, "«Nein, ich bin Frau Lenz»"),
  ]),
};

const F = {
  "ostern-a2": { prompt: "Contá cómo festejaste una Pascua (u otra fiesta): quiénes estaban, qué comieron, qué hicieron los chicos y qué pasó de gracioso.", focus: ["An Ostern …", "versteckt / gefunden", "erst / schon"], minSentences: 4 },
  "stau-a2": { prompt: "Escribí un mensaje a tus amigos: estás en un embotellamiento. Decí desde cuándo, por qué, a qué hora llegás y que empiecen sin vos.", focus: ["seit einer Stunde", "Es geht nicht vorwärts", "Fangt … ohne … an"], minSentences: 4 },
  "lieferdienst-a2": { prompt: "Escribí un reclamo a un servicio de envíos: qué pediste, qué llegó, qué faltaba y qué querés que hagan.", focus: ["Ich habe … bestellt", "… fehlt", "leider"], minSentences: 4 },
  "wellness-a2": { prompt: "Contale a una amiga tu día en las termas: qué hiciste primero, qué regla te sorprendió, cómo estaba el agua y cómo te sentís.", focus: ["zuerst / danach", "man muss …", "Ich fühle mich …"], minSentences: 4 },
};

export const PACK_LEBEN_78: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
