// A2: la biblioteca, un asado, la florería, el tren nocturno.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("bibliothek-a2", "En la biblioteca", "📚", "A2", "Sacar libros, renovarlos y pedir disculpas por el atraso.", [
    lesson("a2-bi-ausleihen", "Tres semanas", "Preguntar plazos y devolver tarde.", "📖", [
      v("Wie lange darf ich das Buch behalten?", "¿Cuánto tiempo me puedo quedar con el libro?", "📅", "Wie lange darf ich das Buch behalten? Drei Wochen.", "¿Cuánto tiempo me puedo quedar con el libro? Tres semanas."),
      v("Ich möchte das Buch verlängern.", "Quisiera renovar el libro.", "🔁", "Ich möchte das Buch verlängern. Ich bin erst auf Seite zehn.", "Quisiera renovar el libro. Recién voy por la página diez."),
      v("Ich habe vergessen, das Buch zurückzubringen.", "Me olvidé de devolver el libro.", "😬", "Ich habe vergessen, das Buch zurückzubringen. Es tut mir leid.", "Me olvidé de devolver el libro. Lo siento."),
      v("Der Roman ist gerade ausgeliehen.", "La novela en este momento está prestada.", "🚫", "Der Roman ist gerade ausgeliehen. Er kommt am Montag zurück.", "La novela en este momento está prestada. Vuelve el lunes."),
      v("Hier muss man leise sein.", "Acá hay que hacer silencio.", "🤫", "Hier muss man leise sein. Die Leute lernen.", "Acá hay que hacer silencio. La gente estudia."),
      v("Ich lese am liebsten Krimis.", "Lo que más me gusta leer son policiales.", "🔎", "Ich lese am liebsten Krimis. Aber nicht vor dem Schlafen.", "Lo que más me gusta leer son policiales. Pero no antes de dormir."),
    ], [
      cz("Wie lange ___ ich das Buch behalten?", "¿Cuánto tiempo me puedo quedar con el libro?", ["darf", "muss", "will", "mag"], "darf", "Permiso: «dürfen»."),
      cz("Der Roman ist gerade ___.", "La novela en este momento está prestada.", ["ausgeliehen", "ausleihen", "leiht", "verloren"], "ausgeliehen", "Participio de «ausleihen»."),
      cz("Ich lese am ___ Krimis.", "Lo que más me gusta leer son policiales.", ["liebsten", "lieber", "gern", "besser"], "liebsten", "gern – lieber – am liebsten."),
      cz("Ich möchte das Buch ___.", "Quisiera renovar el libro.", ["verlängern", "verlieren", "verkaufen", "vergessen"], "verlängern", "«lang» → alargar el plazo."),
      { kind: "build", es: "Acá hay que hacer silencio", answer: "Hier muss man leise sein", extra: ["laut", "müssen", "ist"] },
      { kind: "write", es: "Decí que te olvidaste de devolver el libro.", references: ["Ich habe vergessen, das Buch zurückzubringen", "Ich habe vergessen, das Buch zurückzugeben"] },
      { kind: "dictation", de: "Der Roman ist gerade ausgeliehen", es: "La novela en este momento está prestada" },
      { kind: "speak", de: "Ich möchte das Buch verlängern", es: "Quisiera renovar el libro" },
    ], "Un poquito tarde", "Un lector y una bibliotecaria", [
      ["m", "Herr Said", "Guten Tag. Ich habe vergessen, das Buch zurückzubringen.", "Buen día. Me olvidé de devolver el libro."],
      ["f", "Frau Lenz", "Kein Problem. Seit wann haben Sie es denn?", "No hay problema. ¿Desde cuándo lo tiene?"],
      ["m", "Herr Said", "Seit 1998.", "Desde 1998."],
      ["f", "Frau Lenz", "Oh. Hat es Ihnen wenigstens gefallen?", "Uy. ¿Por lo menos le gustó?"],
      ["m", "Herr Said", "Ich weiß es nicht. Ich möchte es gern verlängern.", "No sé. Lo quisiera renovar."],
    ], [
      ch("¿Desde cuándo tiene el libro?", ["Desde 1998", "Desde hace tres semanas", "Desde ayer", "Desde 1989"], "«Seit 1998»"),
      ch("¿Qué quiere hacer?", ["Renovarlo", "Comprarlo", "Tirarlo", "Regalarlo"], "«Ich möchte es gern verlängern»"),
      tf("Ya terminó de leerlo.", false, "«Ich weiß es nicht»"),
    ], ["«ausleihen» = sacar prestado; «zurückbringen» = devolver; «verlängern» = renovar."], []),
  ], "Sos bibliotecario/a en Alemania. Tratás de usted. Le preguntás al usuario qué le gusta leer, le recomendás algo, y le explicás plazos y multas.", "Guten Tag! Was für Bücher lesen Sie gern?", "¡Buen día! ¿Qué clase de libros le gusta leer?"),

  unit("grillen-a2", "Un asado", "🔥", "A2", "Organizar un asado: quién trae qué y cómo quiere la carne.", [
    lesson("a2-gr-feuer", "¿Quién trae la carne?", "Repartir tareas y ofrecer comida.", "🥩", [
      v("Am Samstag grillen wir im Park.", "El sábado hacemos un asado en el parque.", "🌳", "Am Samstag grillen wir im Park. Hast du Zeit?", "El sábado hacemos un asado en el parque. ¿Tenés tiempo?"),
      v("Wer bringt das Fleisch mit?", "¿Quién trae la carne?", "🥗", "Wer bringt das Fleisch mit? Ich mache einen Salat.", "¿Quién trae la carne? Yo hago una ensalada."),
      v("Das Fleisch ist noch nicht durch.", "A la carne le falta cocción.", "🥩", "Das Fleisch ist noch nicht durch. Warte noch fünf Minuten.", "A la carne le falta cocción. Esperá cinco minutos más."),
      v("Für mich bitte ohne Fleisch.", "Para mí sin carne, por favor.", "🥕", "Für mich bitte ohne Fleisch. Ich bin Vegetarierin.", "Para mí sin carne, por favor. Soy vegetariana."),
      v("Möchtest du noch eine Wurst?", "¿Querés otra salchicha?", "🌭", "Möchtest du noch eine Wurst? Es sind genug da.", "¿Querés otra salchicha? Hay de sobra."),
      v("Vorsicht, das ist heiß!", "¡Cuidado, está caliente!", "🔥", "Vorsicht, das ist heiß! Nimm lieber eine Gabel.", "¡Cuidado, está caliente! Mejor agarrá un tenedor."),
    ], [
      cz("Wer ___ das Fleisch mit?", "¿Quién trae la carne?", ["bringt", "bringen", "bringst", "gebracht"], "bringt", "«wer» = singular."),
      cz("Für mich bitte ___ Fleisch.", "Para mí sin carne, por favor.", ["ohne", "mit", "aus", "von"], "ohne", "Sin: «ohne»."),
      cz("Das Fleisch ist noch nicht ___.", "A la carne le falta cocción.", ["durch", "über", "weg", "los"], "durch", "«durch» = bien cocido."),
      cz("Möchtest du noch ___ Wurst?", "¿Querés otra salchicha?", ["eine", "ein", "einen", "einer"], "eine", "«die Wurst»: eine."),
      { kind: "build", es: "El sábado hacemos un asado en el parque", answer: "Am Samstag grillen wir im Park", extra: ["In", "grillt", "ins"] },
      { kind: "write", es: "Avisale a alguien que tenga cuidado, que está caliente.", references: ["Vorsicht, das ist heiß", "Vorsicht, es ist heiß"] },
      { kind: "dictation", de: "Wer bringt das Fleisch mit", es: "¿Quién trae la carne?" },
      { kind: "speak", de: "Das Fleisch ist noch nicht durch", es: "A la carne le falta cocción" },
    ], "Doce ensaladas", "Dos amigos en el parque", [
      ["m", "Pablo", "Jeder bringt etwas zu essen mit, habe ich geschrieben.", "Cada uno trae algo de comer, escribí."],
      ["f", "Eva", "Ja, und wir haben jetzt zwölf Kartoffelsalate.", "Sí, y ahora tenemos doce ensaladas de papa."],
      ["m", "Pablo", "Und wer hat das Fleisch?", "¿Y quién tiene la carne?"],
      ["f", "Eva", "Niemand. Alle haben gedacht, Pablo bringt es mit.", "Nadie. Todos pensaron que la traía Pablo."],
    ], [
      ch("¿Qué trajeron todos?", ["Ensalada de papa", "Carne", "Pan", "Bebidas"], "«zwölf Kartoffelsalate»"),
      ch("¿Quién tenía que traer la carne, según los demás?", ["Pablo", "Eva", "Nadie", "El vecino"], "«Pablo bringt es mit»"),
      tf("Hay carne de sobra.", false, "«Niemand»"),
    ], ["«durch» o «gut durch» = bien cocido; «noch rosa» = jugoso."], []),
  ], "Sos un/a amigo/a alemán/a y organizás un asado. Tuteás (du). Le preguntás al usuario qué trae, qué come y qué no, y si sabe hacer el fuego.", "Hey, am Samstag grillen wir! Bist du dabei?", "¡Ey, el sábado hacemos asado! ¿Te sumás?"),

  unit("blumen-a2", "En la florería", "💐", "A2", "Comprar flores para una ocasión y preguntar por el cuidado.", [
    lesson("a2-bl-strauss", "Algo con amarillo", "Pedir un ramo, decir para quién y cuánto querés gastar.", "🌷", [
      v("Ich suche einen Strauß für meine Mutter.", "Busco un ramo para mi mamá.", "💐", "Ich suche einen Strauß für meine Mutter. Sie hat morgen Geburtstag.", "Busco un ramo para mi mamá. Mañana es su cumpleaños."),
      v("Er soll nicht mehr als zwanzig Euro kosten.", "No tiene que costar más de veinte euros.", "💶", "Er soll nicht mehr als zwanzig Euro kosten. Geht das?", "No tiene que costar más de veinte euros. ¿Se puede?"),
      v("Wie oft muss ich die Pflanze gießen?", "¿Cada cuánto tengo que regar la planta?", "🚿", "Wie oft muss ich die Pflanze gießen? Einmal pro Woche.", "¿Cada cuánto tengo que regar la planta? Una vez por semana."),
      v("Bei mir gehen alle Pflanzen kaputt.", "A mí se me mueren todas las plantas.", "🥀", "Bei mir gehen alle Pflanzen kaputt. Sogar die aus Plastik.", "A mí se me mueren todas las plantas. Hasta las de plástico."),
      v("Können Sie die Blumen einpacken?", "¿Puede envolver las flores?", "🎁", "Können Sie die Blumen einpacken? Es ist kalt draußen.", "¿Puede envolver las flores? Hace frío afuera."),
      v("Diese Blumen riechen wunderbar.", "Estas flores tienen un olor maravilloso.", "🌷", "Diese Blumen riechen wunderbar. Wie heißen sie?", "Estas flores tienen un olor maravilloso. ¿Cómo se llaman?"),
    ], [
      cz("Ich suche ___ Strauß für meine Mutter.", "Busco un ramo para mi mamá.", ["einen", "ein", "eine", "einem"], "einen", "«der Strauß», acusativo."),
      cz("Wie oft muss ich die Pflanze ___?", "¿Cada cuánto tengo que regar la planta?", ["gießen", "gegossen", "gieße", "gießt"], "gießen", "Con «müssen», infinitivo."),
      cz("Er soll nicht mehr ___ zwanzig Euro kosten.", "No tiene que costar más de veinte euros.", ["als", "wie", "von", "für"], "als", "«mehr als»."),
      cz("Bei ___ gehen alle Pflanzen kaputt.", "A mí se me mueren todas las plantas.", ["mir", "mich", "ich", "mein"], "mir", "«bei» + dativo."),
      { kind: "build", es: "Estas flores tienen un olor maravilloso", answer: "Diese Blumen riechen wunderbar", extra: ["Dieser", "riecht", "Blume"] },
      { kind: "write", es: "Preguntá, de usted, si puede envolver las flores.", references: ["Können Sie die Blumen einpacken", "Können Sie die Blumen bitte einpacken"] },
      { kind: "dictation", de: "Ich suche einen Strauß für meine Mutter", es: "Busco un ramo para mi mamá" },
      { kind: "speak", de: "Wie oft muss ich die Pflanze gießen", es: "¿Cada cuánto tengo que regar la planta?" },
    ], "Flores para disculparse", "Un cliente apurado y una florista", [
      ["m", "Jan", "Schnell, ich brauche Blumen! Unser Hochzeitstag ist heute.", "¡Rápido, necesito flores! Hoy es nuestro aniversario."],
      ["f", "Frau Aydin", "Haben Sie ihn vergessen?", "¿Se lo olvidó?"],
      ["m", "Jan", "Ja. Er soll nicht mehr als zwanzig Euro kosten, der Strauß.", "Sí. No tiene que costar más de veinte euros, el ramo."],
      ["f", "Frau Aydin", "Vergessene Hochzeitstage kosten bei mir fünfzig.", "Los aniversarios olvidados cuestan acá cincuenta."],
    ], [
      ch("¿Qué se olvidó Jan?", ["El aniversario", "Un cumpleaños", "La plata", "Las llaves"], "«Unser Hochzeitstag ist heute»"),
      ch("¿Cuánto quería gastar?", ["Hasta veinte euros", "Cincuenta euros", "Diez euros", "Lo que sea"], "«nicht mehr als zwanzig Euro»"),
      tf("La florista le hace un descuento.", false, "«kosten bei mir fünfzig»"),
    ], ["«Er soll … kosten»: «sollen» también expresa lo que uno quiere o espera de algo."], []),
  ], "Tenés una florería en Alemania. Tratás de usted. Le preguntás al usuario para quién son las flores, la ocasión, colores y precio, y le explicás cómo cuidarlas.", "Guten Tag! Für wen sollen die Blumen sein?", "¡Buen día! ¿Para quién son las flores?"),

  unit("nachtzug-a2", "El tren nocturno", "🌙", "A2", "Viajar de noche: litera, horarios y compañeros de cabina.", [
    lesson("a2-nz-bett", "La cama de arriba", "Reservar una cama, encontrar el vagón y pedir silencio.", "🛏️", [
      v("Ich möchte oben schlafen.", "Quiero dormir arriba.", "🛏️", "Ich möchte oben schlafen. Unten ist es zu laut.", "Quiero dormir arriba. Abajo hay mucho ruido."),
      v("Wann kommen wir morgen an?", "¿A qué hora llegamos mañana?", "🌅", "Wann kommen wir morgen an? Um sieben Uhr zwölf.", "¿A qué hora llegamos mañana? A las siete y doce."),
      v("Können Sie mich um sechs wecken?", "¿Me puede despertar a las seis?", "⏰", "Können Sie mich um sechs wecken? Ich steige in Wien aus.", "¿Me puede despertar a las seis? Me bajo en Viena."),
      v("Wagen acht ist ganz vorne.", "El vagón ocho está adelante de todo.", "🚃", "Wagen acht ist ganz vorne. Sie müssen sich beeilen!", "El vagón ocho está adelante de todo. ¡Se tiene que apurar!"),
      v("Stört es Sie, wenn ich das Licht ausmache?", "¿Le molesta si apago la luz?", "💡", "Stört es Sie, wenn ich das Licht ausmache? Ich bin müde.", "¿Le molesta si apago la luz? Estoy cansado."),
      v("Ich habe im Zug kaum geschlafen.", "En el tren casi no dormí.", "🥱", "Ich habe im Zug kaum geschlafen. Jemand hat geschnarcht.", "En el tren casi no dormí. Alguien roncaba."),
    ], [
      cz("Wann kommen wir morgen ___?", "¿A qué hora llegamos mañana?", ["an", "ab", "auf", "aus"], "an", "«ankommen» = llegar."),
      cz("Können Sie ___ um sechs wecken?", "¿Me puede despertar a las seis?", ["mich", "mir", "ich", "mein"], "mich", "«wecken» + acusativo."),
      cz("Stört es Sie, ___ ich das Licht ausmache?", "¿Le molesta si apago la luz?", ["wenn", "als", "dass", "weil"], "wenn", "Si: «wenn»."),
      cz("Ich habe im Zug kaum ___.", "En el tren casi no dormí.", ["geschlafen", "schlafen", "schlief", "schläft"], "geschlafen", "Participio de «schlafen»."),
      { kind: "build", es: "El vagón ocho está adelante de todo", answer: "Wagen acht ist ganz vorne", extra: ["hinten", "sind", "achte"] },
      { kind: "write", es: "Decí que querés dormir arriba.", references: ["Ich möchte oben schlafen", "Ich will oben schlafen"] },
      { kind: "dictation", de: "Können Sie mich um sechs wecken", es: "¿Me puede despertar a las seis?" },
      { kind: "speak", de: "Wann kommen wir morgen an", es: "¿A qué hora llegamos mañana?" },
    ], "Buenas noches", "Dos desconocidos en la cabina", [
      ["f", "Lea", "Stört es Sie, wenn ich das Licht ausmache?", "¿Le molesta si apago la luz?"],
      ["m", "Herr Roth", "Nein, gar nicht. Ich muss Ihnen aber etwas sagen.", "No, para nada. Pero le tengo que decir algo."],
      ["f", "Lea", "Sie schnarchen?", "¿Ronca?"],
      ["m", "Herr Roth", "Nein, ich singe. Im Schlaf. Meistens Oper.", "No, canto. Dormido. Casi siempre ópera."],
    ], [
      ch("¿Qué quiere hacer Lea?", ["Apagar la luz", "Abrir la ventana", "Cambiar de cama", "Comer algo"], "«wenn ich das Licht ausmache»"),
      ch("¿Qué hace Herr Roth cuando duerme?", ["Canta", "Ronca", "Habla", "Camina"], "«ich singe. Im Schlaf»"),
      tf("A Herr Roth le molesta la oscuridad.", false, "«Nein, gar nicht»"),
    ], ["«ankommen» = llegar; «abfahren» = salir; «umsteigen» = hacer trasbordo; «aussteigen» = bajarse."], []),
  ], "Trabajás en un tren nocturno alemán. Tratás de usted. Recibís al usuario, le preguntás por su reserva y su cama, le explicás el desayuno y a qué hora llegan.", "Guten Abend! Darf ich Ihre Fahrkarte sehen?", "¡Buenas noches! ¿Puedo ver su pasaje?"),
];

const R: Record<string, Lesson> = {
  "bibliothek-a2": reading("Post zwischen den Seiten", "Leer sobre mensajes escondidos en un libro.", [], [], "Seite siebzig",
    ["Anna liest am liebsten Krimis. In der Bibliothek hat sie einen alten Roman ausgeliehen. Auf Seite siebzig lag ein kleiner Zettel: «Der Gärtner war es nicht. Wer bist du?» Anna hat gelacht. Sie hat «Schade! Ich bin Anna» geschrieben und das Buch zurückgebracht.", "Zwei Wochen später hat sie es wieder geholt. Auf dem Zettel stand jetzt: «Hallo Anna! Ich bin Emil und lese jeden Dienstag hier.» Am nächsten Dienstag ist Anna in die Bibliothek gegangen. Am Fenster saß ein alter Mann mit weißen Haaren. «Emil?», hat sie leise gefragt. Seitdem lesen sie zusammen. Und Emil erzählt ihr nie mehr das Ende."],
    ["Lo que más le gusta leer a Anna son policiales. En la biblioteca sacó una novela vieja. En la página setenta había un papelito: «No fue el jardinero. ¿Quién sos?». Anna se rió. Escribió «¡Qué lástima! Soy Anna» y devolvió el libro.", "Dos semanas después lo volvió a buscar. En el papelito ahora decía: «¡Hola, Anna! Soy Emil y leo acá todos los martes». El martes siguiente, Anna fue a la biblioteca. Junto a la ventana había un hombre mayor de pelo blanco. «¿Emil?», preguntó en voz baja. Desde entonces leen juntos. Y Emil nunca más le cuenta el final."],
    [ch("¿Qué encontró Anna en la página setenta?", ["Un papelito", "Una foto", "Dinero", "Una flor"], "«lag ein kleiner Zettel»"),
     ch("¿Qué información arruinaba el libro?", ["Quién no era el culpable", "El precio", "El autor", "La última página"], "«Der Gärtner war es nicht»"),
     ch("¿Quién es Emil?", ["Un hombre mayor", "Un chico", "El bibliotecario", "Un policía"], "«ein alter Mann mit weißen Haaren»"),
     tf("Emil lee en la biblioteca los martes.", true, "«lese jeden Dienstag hier»"),
     tf("Anna se quedó con el libro.", false, "«das Buch zurückgebracht»"),
     tf("Emil le sigue contando los finales.", false, "«nie mehr das Ende»")]),
  "grillen-a2": reading("Der Hund und die Würste", "Leer sobre un asado que sale mal y bien.", [], [], "Zwanzig Würste",
    ["Am Samstag haben wir im Park gegrillt. Jeder hat etwas zu essen mitgebracht: Lea einen Salat, Tom Brot, und ich hatte zwanzig Würste. Es hat lange gedauert, bis das Feuer gebrannt hat. Endlich waren die Würste fertig. Tom hat sie auf einen Tisch gestellt und «Vorsicht, das ist heiß!» gesagt.", "Dann haben wir den Ball geholt. Nach zehn Minuten waren die Würste weg. Unter dem Tisch saß ein großer brauner Hund. Er sah sehr glücklich aus. Eine Frau ist gekommen und war ganz rot: «Das ist Bruno. Es tut mir so leid!» Sie hat in ihrem Restaurant angerufen. Eine halbe Stunde später hatten wir dreißig Pizzen. Bruno war auch eingeladen."],
    ["El sábado hicimos un asado en el parque. Cada uno trajo algo de comer: Lea una ensalada, Tom pan, y yo tenía veinte salchichas. Pasó un rato largo hasta que prendió el fuego. Por fin las salchichas estuvieron listas. Tom las puso en una mesa y dijo: «¡Cuidado, están calientes!».", "Después fuimos a buscar la pelota. A los diez minutos, las salchichas no estaban. Debajo de la mesa había un perro marrón grande. Se lo veía muy feliz. Vino una mujer toda colorada: «Es Bruno. ¡Lo siento tanto!». Llamó a su restaurante. Media hora después teníamos treinta pizzas. Bruno también estaba invitado."],
    [ch("¿Qué trajo Tom?", ["Pan", "Ensalada", "Salchichas", "Pizza"], "«Tom Brot»"),
     ch("¿Qué pasó con las salchichas?", ["Se las comió un perro", "Se quemaron", "Las robaron unos chicos", "Se cayeron al agua"], "«Unter dem Tisch saß ein großer brauner Hund»"),
     ch("¿Cómo lo solucionó la dueña?", ["Mandó pizzas", "Pagó las salchichas", "Se fue corriendo", "Cocinó ella"], "«hatten wir dreißig Pizzen»"),
     tf("El fuego prendió enseguida.", false, "«Es hat lange gedauert»"),
     tf("La mujer tiene un restaurante.", true, "«in ihrem Restaurant angerufen»"),
     tf("Echaron al perro.", false, "«Bruno war auch eingeladen»")]),
  "blumen-a2": reading("Rosen für niemanden", "Leer sobre un ramo que cambia de manos.", [], [], "Ein Strauß reist durch die Stadt",
    ["Max hat rote Rosen für Lea gekauft. Aber Lea hat gerade einen neuen Freund. Max war traurig und hat den Strauß im Bus einer alten Frau geschenkt. «Für mich?», hat Frau Beck gefragt. Ihr hat seit zwanzig Jahren niemand Blumen geschenkt.", "Frau Beck ist aber allergisch. Also hat sie die Rosen dem Busfahrer gegeben. Der Busfahrer hatte Streit mit seiner Frau und hat sie ihr mitgebracht. Seine Frau arbeitet im Krankenhaus. Sie hat sich gefreut und die Blumen auf den Tisch im Wartezimmer gestellt. Dort saß am nächsten Tag Max, er hatte Zahnschmerzen. Neben ihm saß eine junge Ärztin in der Pause. «Schöne Rosen», hat sie gesagt. «Ja», hat Max geantwortet, «ich kenne sie.»"],
    ["Max compró rosas rojas para Lea. Pero Lea tiene desde hace poco un novio nuevo. Max estaba triste y le regaló el ramo a una mujer mayor en el colectivo. «¿Para mí?», preguntó la señora Beck. Hacía veinte años que nadie le regalaba flores.", "Pero la señora Beck es alérgica. Así que le dio las rosas al colectivero. El colectivero estaba peleado con su mujer y se las llevó a ella. Su mujer trabaja en el hospital. Se alegró y puso las flores en la mesa de la sala de espera. Ahí estaba sentado al día siguiente Max: le dolía una muela. A su lado había una médica joven en su descanso. «Lindas rosas», dijo ella. «Sí», contestó Max, «las conozco»."],
    [ch("¿Por qué Max no le dio las rosas a Lea?", ["Ella tiene un novio nuevo", "Ella es alérgica", "Eran muy caras", "Se marchitaron"], "«Lea hat gerade einen neuen Freund»"),
     ch("¿Por qué Frau Beck no se las quedó?", ["Es alérgica", "No le gustaban", "No tiene florero", "Se bajó rápido"], "«Frau Beck ist aber allergisch»"),
     ch("¿Dónde vuelve a ver Max las rosas?", ["En la sala de espera", "En el colectivo", "En la florería", "En su casa"], "«auf den Tisch im Wartezimmer»"),
     tf("El colectivero estaba peleado con su mujer.", true, "«hatte Streit mit seiner Frau»"),
     tf("A Frau Beck le regalan flores seguido.", false, "«seit zwanzig Jahren niemand»"),
     tf("Max fue al hospital a buscar las rosas.", false, "«er hatte Zahnschmerzen»")]),
  "nachtzug-a2": reading("Der falsche Zug", "Leer sobre alguien que se despierta en otra ciudad.", [], [], "Guten Morgen, Zürich",
    ["Tom wollte mit dem Nachtzug nach Wien fahren. Er war spät am Bahnhof und ist schnell in Wagen acht gestiegen. Er hat oben geschlafen, sehr gut sogar. Um sieben hat ihn eine Frau geweckt: «Guten Morgen! Wir kommen in zehn Minuten an.»", "Tom hat aus dem Fenster gesehen. Er sah einen See und Berge. «Schönes Wien», hat er gesagt. Die Frau hat gelacht: «Das ist Zürich!» Der Zug hatte zwei Teile. Der vordere ist nach Zürich gefahren, der hintere nach Wien. Tom hatte in Wien um neun einen Termin für eine neue Arbeit. Er hat dort angerufen und alles erklärt. «Kommen Sie morgen», hat der Chef gesagt. «Aber bitte mit dem Bus.»"],
    ["Tom quería ir a Viena en el tren nocturno. Llegó tarde a la estación y subió rápido al vagón ocho. Durmió arriba, y muy bien. A las siete lo despertó una mujer: «¡Buen día! Llegamos en diez minutos».", "Tom miró por la ventana. Vio un lago y montañas. «Linda, Viena», dijo. La mujer se rió: «¡Es Zúrich!». El tren tenía dos partes. La de adelante fue a Zúrich; la de atrás, a Viena. Tom tenía a las nueve, en Viena, una cita por un trabajo nuevo. Llamó y explicó todo. «Venga mañana», dijo el jefe. «Pero en colectivo, por favor»."],
    [ch("¿Adónde quería ir Tom?", ["A Viena", "A Zúrich", "A Berlín", "A Múnich"], "«nach Wien fahren»"),
     ch("¿Por qué llegó a otra ciudad?", ["El tren se dividió", "Se quedó dormido", "El maquinista se equivocó", "Compró mal el pasaje"], "«Der Zug hatte zwei Teile»"),
     ch("¿Para qué viajaba?", ["Por un trabajo", "De vacaciones", "Para visitar a su novia", "Por un concierto"], "«einen Termin für eine neue Arbeit»"),
     tf("Tom durmió mal.", false, "«sehr gut sogar»"),
     tf("El jefe se lo tomó con humor.", true, "«Aber bitte mit dem Bus»"),
     tf("Tom llegó temprano a la estación.", false, "«Er war spät am Bahnhof»")]),
};

const P: Record<string, Lesson> = {
  "bibliothek-a2": practice("la biblioteca", "Repasar préstamos y plazos con situaciones nuevas.", [
    pcz("Hier ___ man nicht essen.", "Acá no se puede comer.", ["darf", "muss", "will", "mag"], "darf", "Prohibido: «darf nicht»."),
    pcz("Ich trinke am ___ Tee.", "Lo que más me gusta tomar es té.", ["liebsten", "lieber", "gern", "besser"], "liebsten", "Superlativo de «gern»."),
    pcz("Ich habe das Fahrrad nur ___.", "La bicicleta solo la saqué prestada.", ["ausgeliehen", "ausleihen", "leihst", "leihen"], "ausgeliehen", "Perfekt."),
    qz("Todavía no terminaste el libro y vence mañana. ¿Qué decís?", ["Ich möchte das Buch verlängern.", "Ich möchte das Buch kaufen.", "Ich habe das Buch verloren.", "Ich mag keine Bücher."], "Ich möchte das Buch verlängern.", "«verlängern» = renovar."),
    { kind: "build", es: "Lo que más me gusta leer son policiales", answer: "Ich lese am liebsten Krimis", extra: ["lieber", "liest", "im"] },
    { kind: "write", es: "Preguntá cuánto tiempo te podés quedar con el libro.", references: ["Wie lange darf ich das Buch behalten", "Wie lange kann ich das Buch behalten"] },
    { kind: "dictation", de: "Hier muss man leise sein", es: "Acá hay que hacer silencio" },
    { kind: "speak", de: "Ich habe vergessen, das Buch zurückzubringen", es: "Me olvidé de devolver el libro" },
  ], "¡Shh!", "Dos estudiantes en la sala de lectura", [
    ["m", "Tim", "Hast du Chips dabei?", "¿Trajiste papas fritas?"],
    ["f", "Lea", "Leise! Hier muss man leise sein.", "¡Bajito! Acá hay que hacer silencio."],
    ["m", "Tim", "Ich esse sie ganz langsam.", "Las como bien despacio."],
    ["f", "Lea", "Das ist noch schlimmer. Dann hört man jeden einzelnen.", "Eso es peor. Así se oye cada una."],
  ], [
    ch("¿Qué quiere hacer Tim?", ["Comer papas fritas", "Leer", "Dormir", "Salir"], "«Hast du Chips dabei?»"),
    ch("¿Por qué comer despacio es peor?", ["Se oye cada papa", "Tarda mucho", "Se enfrían", "Ensucia"], "«Dann hört man jeden einzelnen»"),
    tf("Están en un cine.", false, "Están en la biblioteca."),
  ]),
  "grillen-a2": practice("el asado", "Repasar comidas compartidas con situaciones nuevas.", [
    pcz("Jeder ___ ein Stück Kuchen.", "Cada uno recibe una porción de torta.", ["bekommt", "bekommen", "bekommst", "bekamst"], "bekommt", "«jeder» + singular."),
    pcz("Ich trinke Kaffee ___ Zucker.", "Tomo café sin azúcar.", ["ohne", "aus", "von", "bei"], "ohne", "Sin."),
    pcz("Bringst du bitte Brot ___?", "¿Traés pan, por favor?", ["mit", "an", "auf", "ab"], "mit", "«mitbringen»."),
    qz("«Das Fleisch ist noch nicht durch.» ¿Qué hacés?", ["Ich warte noch ein bisschen.", "Ich esse es sofort.", "Ich mache das Feuer aus.", "Ich hole Eis."], "Ich warte noch ein bisschen.", "Le falta cocción."),
    { kind: "build", es: "¿Querés otra salchicha?", answer: "Möchtest du noch eine Wurst", extra: ["einen", "Möchten", "schon"] },
    { kind: "write", es: "Preguntá quién trae la carne.", references: ["Wer bringt das Fleisch mit", "Wer bringt Fleisch mit"] },
    { kind: "dictation", de: "Für mich bitte ohne Fleisch", es: "Para mí sin carne, por favor" },
    { kind: "speak", de: "Am Samstag grillen wir im Park", es: "El sábado hacemos un asado en el parque" },
  ], "El vecino de arriba", "Dos vecinos en el balcón", [
    ["f", "Frau Beck", "Herr Neumann! Der Rauch kommt in meine Küche!", "¡Señor Neumann! ¡El humo entra en mi cocina!"],
    ["m", "Herr Neumann", "Oh, Entschuldigung. Möchten Sie eine Wurst?", "Uy, disculpe. ¿Quiere una salchicha?"],
    ["f", "Frau Beck", "Nein. Zwei. Mit Senf.", "No. Dos. Con mostaza."],
    ["m", "Herr Neumann", "Kommen Sie runter, es sind genug da.", "Baje, hay de sobra."],
  ], [
    ch("¿De qué se queja Frau Beck?", ["Del humo", "Del ruido", "De la música", "Del perro"], "«Der Rauch kommt in meine Küche!»"),
    ch("¿Cómo termina la queja?", ["Con una invitación", "Con la policía", "Con una pelea", "Con una carta"], "«Kommen Sie runter»"),
    tf("Frau Beck rechaza la comida.", false, "«Zwei. Mit Senf»"),
  ]),
  "blumen-a2": practice("flores", "Repasar regalos y cuidados con situaciones nuevas.", [
    pcz("Ich habe weniger Zeit ___ du.", "Tengo menos tiempo que vos.", ["als", "wie", "von", "für"], "als", "«weniger als»."),
    pcz("___ uns gibt es heute Suppe.", "En casa hoy hay sopa.", ["Bei", "Zu", "Nach", "Auf"], "Bei", "En lo de: «bei» + dativo."),
    pcz("Im Sommer muss man den Garten ___.", "En verano hay que regar el jardín.", ["gießen", "gegossen", "gießt", "gieße"], "gießen", "Infinitivo."),
    qz("La florista pregunta: «Für welchen Anlass?» ¿Qué respondés?", ["Für eine Hochzeit.", "Für zwanzig Euro.", "Für einen Tag.", "Für die Vase."], "Für eine Hochzeit.", "«Anlass» = ocasión."),
    { kind: "build", es: "A mí se me mueren todas las plantas", answer: "Bei mir gehen alle Pflanzen kaputt", extra: ["mich", "geht", "Pflanze"] },
    { kind: "write", es: "Decí que buscás un ramo para tu mamá.", references: ["Ich suche einen Strauß für meine Mutter", "Ich suche einen Blumenstrauß für meine Mutter"] },
    { kind: "dictation", de: "Diese Blumen riechen wunderbar", es: "Estas flores tienen un olor maravilloso" },
    { kind: "speak", de: "Können Sie die Blumen einpacken", es: "¿Puede envolver las flores?" },
  ], "Las plantas de la vecina", "Una vecina vuelve de vacaciones", [
    ["f", "Frau Lenz", "Haben Sie meine Pflanzen gegossen?", "¿Regó mis plantas?"],
    ["m", "Tom", "Ja, jeden Tag! Auch die auf dem Schrank.", "¡Sí, todos los días! También la de arriba del placard."],
    ["f", "Frau Lenz", "Die auf dem Schrank ist aus Plastik.", "La de arriba del placard es de plástico."],
    ["m", "Tom", "Deshalb war der Schrank immer so nass.", "Por eso el placard estaba siempre tan mojado."],
  ], [
    ch("¿Qué tenía que hacer Tom?", ["Regar las plantas", "Cuidar al gato", "Limpiar el placard", "Comprar flores"], "«Haben Sie meine Pflanzen gegossen?»"),
    ch("¿Qué error cometió?", ["Regó una planta de plástico", "Se olvidó de regar", "Tiró una planta", "Perdió la llave"], "«ist aus Plastik»"),
    tf("Tom regó una sola vez.", false, "«jeden Tag!»"),
  ]),
  "nachtzug-a2": practice("viajar de noche", "Repasar trenes y pedidos con situaciones nuevas.", [
    pcz("Der Bus fährt um acht ___.", "El colectivo sale a las ocho.", ["ab", "an", "auf", "ein"], "ab", "«abfahren» = salir."),
    pcz("Stört es dich, ___ ich rauche?", "¿Te molesta si fumo?", ["wenn", "als", "dass", "weil"], "wenn", "Si."),
    pcz("Ruf ___ bitte morgen an!", "¡Llamame mañana, por favor!", ["mich", "mir", "ich", "mein"], "mich", "«anrufen» + acusativo."),
    qz("Tenés que bajarte muy temprano. ¿Qué le pedís al personal?", ["Können Sie mich bitte wecken?", "Kann ich oben schlafen?", "Wo ist Wagen acht?", "Schnarchen Sie?"], "Können Sie mich bitte wecken?", "«wecken» = despertar a alguien."),
    { kind: "build", es: "¿Le molesta si apago la luz?", answer: "Stört es Sie, wenn ich das Licht ausmache", extra: ["Ihnen", "anmache", "ob"] },
    { kind: "write", es: "Preguntá a qué hora llegan mañana.", references: ["Wann kommen wir morgen an", "Um wie viel Uhr kommen wir morgen an"] },
    { kind: "dictation", de: "Ich habe im Zug kaum geschlafen", es: "En el tren casi no dormí" },
    { kind: "speak", de: "Ich möchte oben schlafen", es: "Quiero dormir arriba" },
  ], "Desayuno a bordo", "Un empleado del tren y una pasajera", [
    ["m", "Max", "Guten Morgen! Es ist sechs Uhr. Kaffee oder Tee?", "¡Buen día! Son las seis. ¿Café o té?"],
    ["f", "Eva", "Kaffee, bitte. Sind wir schon in Wien?", "Café, por favor. ¿Ya estamos en Viena?"],
    ["m", "Max", "Nein, wir stehen seit Mitternacht in Nürnberg.", "No, estamos parados en Núremberg desde la medianoche."],
    ["f", "Eva", "Deshalb habe ich so gut geschlafen!", "¡Por eso dormí tan bien!"],
  ], [
    ch("¿Dónde está el tren?", ["En Núremberg", "En Viena", "En la frontera", "En Berlín"], "«wir stehen seit Mitternacht in Nürnberg»"),
    ch("¿Por qué durmió bien Eva?", ["El tren no se movía", "La cama era grande", "Tomó té", "Estaba sola"], "«wir stehen»"),
    tf("El tren llega puntual.", false, "Está parado hace seis horas."),
  ]),
};

const L: Record<string, Lesson> = {
  "bibliothek-a2": listening("inscribirse en la biblioteca", "Seguir una explicación larga en el mostrador.", "En la biblioteca", "Una bibliotecaria y un lector nuevo", [
    ["m", "Pablo", "Guten Tag! Ich möchte Bücher ausleihen. Was brauche ich?", "¡Buen día! Quisiera sacar libros. ¿Qué necesito?"],
    ["f", "Frau Lenz", "Einen Ausweis und zehn Euro für das ganze Jahr.", "Un documento y diez euros por todo el año."],
    ["m", "Pablo", "Nur zehn Euro? Das ist ja billig.", "¿Solo diez euros? Qué barato."],
    ["f", "Frau Lenz", "Ja. Aber wenn Sie zu spät kommen, kostet es einen Euro pro Woche.", "Sí. Pero si se atrasa, cuesta un euro por semana."],
    ["m", "Pablo", "Wie lange darf ich ein Buch behalten?", "¿Cuánto tiempo me puedo quedar con un libro?"],
    ["f", "Frau Lenz", "Vier Wochen. Und Sie können es zweimal verlängern.", "Cuatro semanas. Y lo puede renovar dos veces."],
    ["m", "Pablo", "Gibt es hier auch Bücher auf Spanisch?", "¿Acá también hay libros en español?"],
    ["f", "Frau Lenz", "Ja, im zweiten Stock. Was lesen Sie gern?", "Sí, en el segundo piso. ¿Qué le gusta leer?"],
    ["m", "Pablo", "Am liebsten Krimis.", "Lo que más, policiales."],
    ["f", "Frau Lenz", "Dann nehmen Sie doch einen auf Deutsch. Dieser hier ist leicht.", "Entonces llévese uno en alemán. Este es fácil."],
    ["m", "Pablo", "Gut. Und wer ist der Mörder?", "Bueno. ¿Y quién es el asesino?"],
    ["f", "Frau Lenz", "Das sage ich Ihnen nicht. Sonst kommen Sie ja nicht wieder!", "Eso no se lo digo. ¡Si no, no vuelve!"],
  ], [
    ch("¿Cuánto cuesta el año?", ["Diez euros", "Un euro", "Veinte euros", "Es gratis"], "«zehn Euro für das ganze Jahr»"),
    ch("¿Cuánto tiempo se puede quedar con un libro?", ["Cuatro semanas", "Dos semanas", "Un año", "Tres días"], "«Vier Wochen»"),
    ch("¿Dónde están los libros en español?", ["En el segundo piso", "En el sótano", "En la entrada", "No hay"], "«im zweiten Stock»"),
    ch("¿Qué le recomienda la bibliotecaria?", ["Un policial en alemán", "Un diccionario", "Un libro en español", "Una película"], "«nehmen Sie doch einen auf Deutsch»"),
    tf("Si se atrasa, tiene que pagar.", true, "«einen Euro pro Woche»"),
    tf("Le cuenta quién es el asesino.", false, "«Das sage ich Ihnen nicht»"),
  ]),
  "grillen-a2": listening("planear el asado", "Seguir una llamada larga para organizar un asado.", "Por teléfono", "Dos amigos organizan", [
    ["f", "Lea", "Hallo Jan! Am Samstag grillen wir. Kommst du?", "¡Hola, Jan! El sábado hacemos un asado. ¿Venís?"],
    ["m", "Jan", "Gern! Was soll ich mitbringen?", "¡Con gusto! ¿Qué llevo?"],
    ["f", "Lea", "Getränke, bitte. Wir sind fünfzehn Leute.", "Bebidas, por favor. Somos quince personas."],
    ["m", "Jan", "Kein Problem. Um wie viel Uhr?", "No hay problema. ¿A qué hora?"],
    ["f", "Lea", "Um vier im Park, neben dem See.", "A las cuatro en el parque, al lado del lago."],
    ["m", "Jan", "Darf man dort überhaupt grillen?", "¿Y ahí se puede hacer fuego?"],
    ["f", "Lea", "Ja, aber nur bis neun Uhr abends.", "Sí, pero solo hasta las nueve de la noche."],
    ["m", "Jan", "Meine Freundin isst kein Fleisch.", "Mi novia no come carne."],
    ["f", "Lea", "Ich habe Käse und viel Gemüse. Und wenn es regnet?", "Tengo queso y mucha verdura. ¿Y si llueve?"],
    ["m", "Jan", "Dann machen wir es bei dir auf dem Balkon.", "Entonces lo hacemos en tu balcón."],
    ["f", "Lea", "Mein Balkon ist zwei Meter groß!", "¡Mi balcón mide dos metros!"],
    ["m", "Jan", "Gut, dann essen wir nacheinander.", "Bueno, entonces comemos por turnos."],
  ], [
    ch("¿Qué tiene que llevar Jan?", ["Bebidas", "Carne", "Pan", "Ensalada"], "«Getränke, bitte»"),
    ch("¿Cuántos van a ser?", ["Quince", "Cinco", "Cincuenta", "Cuatro"], "«fünfzehn Leute»"),
    ch("¿Hasta qué hora se puede hacer fuego?", ["Hasta las nueve", "Hasta las cuatro", "Toda la noche", "Hasta las siete"], "«nur bis neun Uhr abends»"),
    ch("¿Qué hay para la novia de Jan?", ["Queso y verdura", "Pescado", "Nada", "Sopa"], "«Käse und viel Gemüse»"),
    tf("El balcón de Lea es muy grande.", false, "«zwei Meter groß»"),
    tf("El asado es al lado del lago.", true, "«neben dem See»"),
  ]),
  "blumen-a2": listening("una planta difícil", "Seguir una consulta larga en la florería.", "En una florería", "Una florista y un cliente", [
    ["f", "Frau Aydin", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿Qué puedo hacer por usted?"],
    ["m", "Herr Neumann", "Ich suche eine Pflanze für mein Büro. Bei mir gehen alle Pflanzen kaputt.", "Busco una planta para mi oficina. A mí se me mueren todas las plantas."],
    ["f", "Frau Aydin", "Gibt es in Ihrem Büro viel Licht?", "¿Hay mucha luz en su oficina?"],
    ["m", "Herr Neumann", "Leider nein. Nur ein kleines Fenster.", "Lamentablemente, no. Solo una ventana chica."],
    ["f", "Frau Aydin", "Und wie oft gießen Sie?", "¿Y cada cuánto riega?"],
    ["m", "Herr Neumann", "Wenn ich daran denke. Also zweimal im Jahr.", "Cuando me acuerdo. O sea, dos veces por año."],
    ["f", "Frau Aydin", "Dann ist dieser Kaktus perfekt. Er kostet zwölf Euro.", "Entonces este cactus es perfecto. Cuesta doce euros."],
    ["m", "Herr Neumann", "Wie oft muss ich ihn gießen?", "¿Cada cuánto lo tengo que regar?"],
    ["f", "Frau Aydin", "Einmal im Monat, im Winter gar nicht.", "Una vez por mes; en invierno, nada."],
    ["m", "Herr Neumann", "Das schaffe ich. Hat er einen Namen?", "Eso puedo. ¿Tiene nombre?"],
    ["f", "Frau Aydin", "Den dürfen Sie ihm geben.", "Se lo puede poner usted."],
    ["m", "Herr Neumann", "Dann heißt er wie mein Chef. Der braucht auch nicht viel Liebe.", "Entonces se llama como mi jefe. Él tampoco necesita mucho cariño."],
  ], [
    ch("¿Para dónde es la planta?", ["Para la oficina", "Para el balcón", "Para el baño", "Para su mamá"], "«für mein Büro»"),
    ch("¿Cuál es el problema de la oficina?", ["Hay poca luz", "Hace frío", "Es muy grande", "Hay un gato"], "«Nur ein kleines Fenster»"),
    ch("¿Qué planta compra?", ["Un cactus", "Una rosa", "Un árbol", "Un tulipán"], "«dieser Kaktus»"),
    ch("¿Cada cuánto hay que regarla?", ["Una vez por mes", "Todos los días", "Dos veces por semana", "Una vez por año"], "«Einmal im Monat»"),
    tf("Herr Neumann riega muy seguido.", false, "«zweimal im Jahr»"),
    tf("La planta va a llevar el nombre de su jefe.", true, "«heißt er wie mein Chef»"),
  ]),
  "nachtzug-a2": listening("reservar un viaje nocturno", "Seguir una compra larga en la boletería.", "En la boletería", "Una empleada y un viajero", [
    ["m", "Herr Said", "Guten Tag. Ich möchte mit dem Nachtzug nach Wien.", "Buen día. Quisiera ir a Viena en el tren nocturno."],
    ["f", "Anna", "Gern. An welchem Tag?", "Con gusto. ¿Qué día?"],
    ["m", "Herr Said", "Am Freitag, dem dritten Mai.", "El viernes tres de mayo."],
    ["f", "Anna", "Möchten Sie sitzen oder schlafen?", "¿Quiere ir sentado o durmiendo?"],
    ["m", "Herr Said", "Schlafen, bitte. Was kostet ein Bett?", "Durmiendo, por favor. ¿Cuánto cuesta una cama?"],
    ["f", "Anna", "Allein hundertneunzig Euro, zu viert neunundsechzig.", "Solo, ciento noventa euros; de a cuatro, sesenta y nueve."],
    ["m", "Herr Said", "Dann zu viert. Ich möchte oben schlafen.", "Entonces de a cuatro. Quiero dormir arriba."],
    ["f", "Anna", "Oben ist noch ein Platz frei. Der Zug fährt um einundzwanzig Uhr zehn ab.", "Arriba queda un lugar libre. El tren sale a las veintiuna diez."],
    ["m", "Herr Said", "Und wann kommen wir an?", "¿Y cuándo llegamos?"],
    ["f", "Anna", "Um sieben Uhr fünf. Frühstück ist inklusive.", "A las siete y cinco. El desayuno está incluido."],
    ["m", "Herr Said", "Wunderbar. Wissen Sie, wer noch in der Kabine schläft?", "Maravilloso. ¿Sabe quién más duerme en la cabina?"],
    ["f", "Anna", "Ja. Drei Musiker. Mit Trommeln.", "Sí. Tres músicos. Con tambores."],
  ], [
    ch("¿Qué día viaja?", ["El viernes tres de mayo", "El jueves dos de mayo", "El viernes trece de marzo", "El lunes"], "«Am Freitag, dem dritten Mai»"),
    ch("¿Cuánto paga?", ["69 euros", "190 euros", "96 euros", "119 euros"], "«zu viert neunundsechzig»"),
    ch("¿A qué hora sale el tren?", ["A las 21:10", "A las 20:10", "A las 7:05", "A las 22:01"], "«um einundzwanzig Uhr zehn»"),
    ch("¿Con quién comparte la cabina?", ["Con tres músicos", "Con una familia", "Con nadie", "Con dos chicos"], "«Drei Musiker»"),
    tf("El desayuno se paga aparte.", false, "«Frühstück ist inklusive»"),
    tf("Va a dormir arriba.", true, "«Oben ist noch ein Platz frei»"),
  ]),
};

const T: Record<string, Lesson> = {
  "bibliothek-a2": thema("palabras de la biblioteca", "🔖", "Sumar palabras sobre libros.", ["Estas palabras aparecen en la biblioteca."], ["Libros."], [
    w("der Leseausweis", "el carnet de lector", "🪪", "Der Leseausweis ist ein Jahr gültig.", "El carnet de lector vale por un año."),
    w("das Bücherregal", "la biblioteca (mueble)", "📚", "Das Bücherregal geht bis zur Decke.", "La biblioteca llega hasta el techo."),
    w("das Hörbuch", "el audiolibro", "🎧", "Das Hörbuch dauert neun Stunden.", "El audiolibro dura nueve horas."),
  ], [
    cz("Der ___ ist ein Jahr gültig.", "El carnet de lector vale por un año.", ["Leseausweis", "Hausmeister", "Lehrer", "Bleistift"], "Leseausweis", "«lesen» + «Ausweis»."),
    cz("Das ___ dauert neun Stunden.", "El audiolibro dura nueve horas.", ["Hörbuch", "Kochbuch", "Bilderbuch", "Handtuch"], "Hörbuch", "«hören» + «Buch»."),
    { kind: "build", es: "La biblioteca llega hasta el techo", answer: "Das Bücherregal geht bis zur Decke", extra: ["zum", "gehen", "Der"] },
    { kind: "write", es: "Decí que el carnet de lector vale por un año.", references: ["Der Leseausweis ist ein Jahr gültig", "Der Leseausweis ist ein Jahr lang gültig"] },
    { kind: "dictation", de: "Das Hörbuch dauert neun Stunden", es: "El audiolibro dura nueve horas" },
  ], "Leer dormido", "Una pareja a la noche", [
    ["f", "Eva", "Wie ist dein neues Hörbuch?", "¿Cómo es tu audiolibro nuevo?"],
    ["m", "Tom", "Super! Ich höre es jeden Abend im Bett.", "¡Genial! Lo escucho todas las noches en la cama."],
    ["f", "Eva", "Und wie heißt die Hauptperson?", "¿Y cómo se llama el personaje principal?"],
    ["m", "Tom", "Keine Ahnung. Ich schlafe immer nach zwei Minuten ein.", "Ni idea. Siempre me duermo a los dos minutos."],
  ], [
    ch("¿Cuándo escucha Tom el audiolibro?", ["A la noche en la cama", "En el tren", "En el trabajo", "Cocinando"], "«jeden Abend im Bett»"),
    ch("¿Cuánto llega a escuchar?", ["Dos minutos", "Una hora", "Todo", "Nada"], "«nach zwei Minuten»"),
    tf("Tom conoce bien la historia.", false, "«Keine Ahnung»"),
  ]),
  "grillen-a2": thema("palabras de asado", "🍖", "Sumar palabras sobre la parrilla.", ["Estas palabras aparecen alrededor del fuego."], ["Asado."], [
    w("die Holzkohle", "el carbón", "⚫", "Die Holzkohle ist noch nicht heiß genug.", "El carbón todavía no está bastante caliente."),
    w("der Senf", "la mostaza", "🌭", "Der Senf ist schärfer als gedacht.", "La mostaza es más picante de lo pensado."),
    w("die Grillzange", "la pinza para asado", "🥢", "Die Grillzange hat Papa immer in der Hand.", "La pinza para el asado la tiene siempre papá en la mano."),
  ], [
    cz("Der ___ ist schärfer als gedacht.", "La mostaza es más picante de lo pensado.", ["Senf", "Saft", "Schnee", "Hut"], "Senf", "Va con las salchichas."),
    cz("Die ___ ist noch nicht heiß genug.", "El carbón todavía no está bastante caliente.", ["Holzkohle", "Sahne", "Milch", "Suppe"], "Holzkohle", "«Holz» + «Kohle»."),
    { kind: "build", es: "La pinza para el asado la tiene siempre papá en la mano", answer: "Die Grillzange hat Papa immer in der Hand", extra: ["die", "nie", "haben"] },
    { kind: "write", es: "Decí que la mostaza es más picante de lo pensado.", references: ["Der Senf ist schärfer als gedacht", "Der Senf ist schärfer, als ich gedacht habe"] },
    { kind: "dictation", de: "Die Holzkohle ist noch nicht heiß genug", es: "El carbón todavía no está bastante caliente" },
  ], "El dueño de la pinza", "Un matrimonio en el jardín", [
    ["f", "Lea", "Gib mir mal die Grillzange, ich helfe dir.", "Dame la pinza, te ayudo."],
    ["m", "Jan", "Nein, danke. Die Grillzange gebe ich nie ab.", "No, gracias. La pinza no la suelto nunca."],
    ["f", "Lea", "Aber die Würste sind schwarz!", "¡Pero las salchichas están negras!"],
    ["m", "Jan", "Das muss so sein. Das ist ein altes Rezept.", "Tiene que ser así. Es una receta antigua."],
  ], [
    ch("¿Qué quiere Lea?", ["La pinza", "Una salchicha", "Mostaza", "Agua"], "«Gib mir mal die Grillzange»"),
    ch("¿Cómo están las salchichas?", ["Quemadas", "Crudas", "Perfectas", "Frías"], "«sind schwarz!»"),
    tf("Jan reconoce que se le quemaron.", false, "«Das muss so sein»"),
  ]),
  "blumen-a2": thema("palabras de flores", "🌻", "Sumar palabras sobre plantas.", ["Estas palabras aparecen en la florería."], ["Flores."], [
    w("die Rose", "la rosa", "🌹", "Die Rose steht seit einer Woche im Glas.", "La rosa está hace una semana en el vaso."),
    w("die Sonnenblume", "el girasol", "🌻", "Die Sonnenblume ist größer als mein Sohn.", "El girasol es más alto que mi hijo."),
    w("der Kaktus", "el cactus", "🌵", "Der Kaktus braucht fast kein Wasser.", "El cactus casi no necesita agua."),
  ], [
    cz("Der ___ braucht fast kein Wasser.", "El cactus casi no necesita agua.", ["Kaktus", "Fisch", "Garten", "Salat"], "Kaktus", "Vive en el desierto."),
    cz("Die ___ ist größer als mein Sohn.", "El girasol es más alto que mi hijo.", ["Sonnenblume", "Sonnenbrille", "Sonnencreme", "Blumenvase"], "Sonnenblume", "«Sonne» + «Blume»."),
    { kind: "build", es: "La rosa está hace una semana en el vaso", answer: "Die Rose steht seit einer Woche im Glas", extra: ["vor", "eine", "stehen"] },
    { kind: "write", es: "Decí que el cactus casi no necesita agua.", references: ["Der Kaktus braucht fast kein Wasser", "Der Kaktus braucht nur wenig Wasser"] },
    { kind: "dictation", de: "Die Sonnenblume ist größer als mein Sohn", es: "El girasol es más alto que mi hijo" },
  ], "Un regalo con espinas", "Dos amigos en un cumpleaños", [
    ["m", "Max", "Alles Gute! Der Kaktus ist für dich.", "¡Felicidades! El cactus es para vos."],
    ["f", "Anna", "Danke. Warum ein Kaktus?", "Gracias. ¿Por qué un cactus?"],
    ["m", "Max", "Er ist schön, ruhig und will nie reden.", "Es lindo, tranquilo y nunca quiere hablar."],
    ["f", "Anna", "Also genau wie du.", "O sea, igual que vos."],
  ], [
    ch("¿Qué le regala Max a Anna?", ["Un cactus", "Una rosa", "Un libro", "Un girasol"], "«Der Kaktus ist für dich»"),
    ch("¿Con quién compara Anna el cactus?", ["Con Max", "Con ella misma", "Con su hermano", "Con su jefe"], "«genau wie du»"),
    tf("Es el cumpleaños de Max.", false, "«Alles Gute! … für dich»"),
  ]),
  "nachtzug-a2": thema("palabras del tren nocturno", "🚆", "Sumar palabras sobre viajar de noche.", ["Estas palabras aparecen en un tren nocturno."], ["Tren nocturno."], [
    w("der Schlafwagen", "el coche cama", "🛌", "Der Schlafwagen ist hinter dem Restaurant.", "El coche cama está detrás del restaurante."),
    w("das Abteil", "el compartimento", "🚪", "Das Abteil ist für vier Personen.", "El compartimento es para cuatro personas."),
    w("das Kopfkissen", "la almohada", "😴", "Das Kopfkissen ist so dünn wie ein Brief.", "La almohada es tan finita como una carta."),
  ], [
    cz("Das ___ ist für vier Personen.", "El compartimento es para cuatro personas.", ["Abteil", "Abendessen", "Angebot", "Ausland"], "Abteil", "Un cuarto dentro del vagón."),
    cz("Das ___ ist so dünn wie ein Brief.", "La almohada es tan finita como una carta.", ["Kopfkissen", "Kopfsalat", "Küchenmesser", "Kino"], "Kopfkissen", "«Kopf» + «Kissen»."),
    { kind: "build", es: "El coche cama está detrás del restaurante", answer: "Der Schlafwagen ist hinter dem Restaurant", extra: ["das", "vor", "Die"] },
    { kind: "write", es: "Decí que el compartimento es para cuatro personas.", references: ["Das Abteil ist für vier Personen", "Das Abteil ist für vier Leute"] },
    { kind: "dictation", de: "Das Kopfkissen ist so dünn wie ein Brief", es: "La almohada es tan finita como una carta" },
  ], "Cuatro en el compartimento", "Dos amigos con mucho equipaje", [
    ["f", "Mia", "Das Abteil ist aber klein!", "¡Qué chico es el compartimento!"],
    ["m", "Tim", "Es ist für vier Personen.", "Es para cuatro personas."],
    ["f", "Mia", "Und wo schlafen wir mit sechs Koffern?", "¿Y dónde dormimos con seis valijas?"],
    ["m", "Tim", "Die Koffer schlafen unten, wir stehen.", "Las valijas duermen abajo, nosotros vamos parados."],
  ], [
    ch("¿Cuántas valijas llevan?", ["Seis", "Cuatro", "Dos", "Diez"], "«mit sechs Koffern»"),
    ch("¿Para cuántas personas es el compartimento?", ["Cuatro", "Dos", "Seis", "Una"], "«für vier Personen»"),
    tf("A Mia el lugar le parece amplio.", false, "«Das Abteil ist aber klein!»"),
  ]),
};

const F = {
  "bibliothek-a2": { prompt: "Escribí un mail a la biblioteca: te atrasaste con un libro. Pedí disculpas, explicá por qué, pedí renovarlo y preguntá cuánto cuesta.", focus: ["Ich habe vergessen, … zu …", "Ich möchte … verlängern", "Wie viel … / Wie lange darf ich …?"], minSentences: 4 },
  "grillen-a2": { prompt: "Invitá a tus amigos a un asado: día, hora, lugar, qué trae cada uno y qué pasa si llueve.", focus: ["Am … grillen wir …", "Jeder bringt … mit", "Wenn es regnet, …"], minSentences: 4 },
  "blumen-a2": { prompt: "Te vas de vacaciones. Escribile a un vecino cómo cuidar tus plantas: cada cuánto regarlas, dónde ponerlas y qué no hacer.", focus: ["einmal / zweimal pro Woche gießen", "Die Pflanze … braucht …", "Bitte nicht …"], minSentences: 4 },
  "nachtzug-a2": { prompt: "Contá un viaje de noche (tren, micro o avión): adónde ibas, cómo dormiste, con quién hablaste y cómo llegaste.", focus: ["Ich bin mit … nach … gefahren", "Ich habe … geschlafen", "Um … sind wir angekommen"], minSentences: 4 },
};

export const PACK_LEBEN_66: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
