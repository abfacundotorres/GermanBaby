// B2: la confianza, las despedidas, vivir en varios idiomas, los robots.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("vertrauen-b2", "¿En quién confiás?", "🤝", "B2", "Hablar de confianza ganada, perdida y recuperada.", [
    lesson("b2-vt-riss", "Se rompe en un segundo", "Explicar por qué confiás o ya no confiás.", "🧩", [
      v("Auf sie kann ich mich blind verlassen.", "En ella puedo confiar a ciegas.", "🙈", "Auf sie kann ich mich blind verlassen. Nur beim Kochen nicht.", "En ella puedo confiar a ciegas. Salvo cuando cocina.", "«sich verlassen auf» + acusativo."),
      v("Vertrauen wächst langsam und zerbricht schnell.", "La confianza crece despacio y se rompe rápido.", "🌱", "Vertrauen wächst langsam und zerbricht schnell. Wie mein Kaktus.", "La confianza crece despacio y se rompe rápido. Como mi cactus."),
      v("Ich habe ihm viel zu lange geglaubt.", "Le creí durante demasiado tiempo.", "🤥", "Ich habe ihm viel zu lange geglaubt. Er hatte angeblich neun Großmütter.", "Le creí durante demasiado tiempo. Supuestamente tenía nueve abuelas."),
      v("Sie hat mein Geheimnis für sich behalten.", "Se guardó mi secreto.", "🤐", "Sie hat mein Geheimnis für sich behalten. Sie hatte es nämlich vergessen.", "Se guardó mi secreto. Es que se lo había olvidado."),
      v("Wer alle kontrolliert, vertraut keinem.", "Quien controla a todos no confía en nadie.", "🔍", "Wer alle kontrolliert, vertraut keinem. Mein Chef zählt sogar die Büroklammern.", "Quien controla a todos no confía en nadie. Mi jefe cuenta hasta los clips."),
      v("Ich gebe dir noch eine letzte Chance.", "Te doy una última oportunidad.", "☝️", "Ich gebe dir noch eine letzte Chance. Es ist die siebte.", "Te doy una última oportunidad. Es la séptima."),
    ], [
      cz("___ sie kann ich mich blind verlassen.", "En ella puedo confiar a ciegas.", ["Auf", "An", "In", "Für"], "Auf", "«sich verlassen auf»."),
      cz("Ich habe ___ viel zu lange geglaubt.", "Le creí durante demasiado tiempo.", ["ihm", "ihn", "er", "sein"], "ihm", "«glauben» + dativo de persona."),
      cz("Sie hat mein Geheimnis für ___ behalten.", "Se guardó mi secreto.", ["sich", "ihr", "sie", "mich"], "sich", "«für sich behalten» = no contarlo."),
      cz("Vertrauen wächst langsam und ___ schnell.", "La confianza crece despacio y se rompe rápido.", ["zerbricht", "zerbrochen", "zerbrach", "zerbrechen"], "zerbricht", "Presente, 3.ª persona."),
      { kind: "build", es: "Te doy una última oportunidad", answer: "Ich gebe dir noch eine letzte Chance", extra: ["dich", "letzter", "gibst"] },
      { kind: "write", es: "Decí que en ella podés confiar a ciegas.", references: ["Auf sie kann ich mich blind verlassen", "Ich kann mich blind auf sie verlassen"] },
      { kind: "dictation", de: "Wer alle kontrolliert, vertraut keinem", es: "Quien controla a todos no confía en nadie" },
      { kind: "speak", de: "Vertrauen wächst langsam und zerbricht schnell", es: "La confianza crece despacio y se rompe rápido" },
    ], "La caída de espaldas", "Un ejercicio de equipo en la oficina", [
      ["f", "Frau Lenz", "Lassen Sie sich einfach nach hinten fallen. Ihr Team fängt Sie auf.", "Simplemente déjese caer para atrás. Su equipo lo agarra."],
      ["m", "Herr Roth", "Dieses Team vergisst sogar meinen Geburtstag.", "Este equipo se olvida hasta de mi cumpleaños."],
      ["f", "Frau Lenz", "Es geht um Vertrauen, Herr Roth.", "Se trata de confianza, señor Roth."],
      ["m", "Herr Roth", "Gestern habe ich allen das Gehalt gekürzt.", "Ayer les recorté el sueldo a todos."],
      ["f", "Frau Lenz", "Dann machen wir lieber die Übung mit dem Ball.", "Entonces hagamos mejor el ejercicio de la pelota."],
    ], [
      ch("¿Por qué no se anima Herr Roth?", ["Les bajó el sueldo a todos", "Le duele la espalda", "Es muy alto", "No conoce a nadie"], "«allen das Gehalt gekürzt»"),
      ch("¿Qué hace Frau Lenz al enterarse?", ["Cambia de ejercicio", "Insiste", "Se enoja", "Se tira ella"], "«lieber die Übung mit dem Ball»"),
      tf("Herr Roth confía a ciegas en su equipo.", false, "«vergisst sogar meinen Geburtstag»"),
    ], ["«vertrauen» + dativo; «sich verlassen auf» + acusativo; «jemandem etwas anvertrauen» = confiarle algo."], []),
  ], "Sos mediador/a en Alemania. Tratás de usted. El usuario perdió la confianza en alguien; le preguntás qué pasó, qué tendría que hacer la otra persona y si cree en segundas oportunidades.", "Guten Tag. Sie sagen, das Vertrauen sei zerstört. Was genau ist passiert?", "Buen día. Usted dice que la confianza está destruida. ¿Qué pasó exactamente?"),

  unit("abschied-b2", "Despedirse", "👋", "B2", "Decir adiós a personas, lugares y etapas.", [
    lesson("b2-as-bahnsteig", "Nada de «adiós»", "Despedirte con emoción o con humor.", "🚉", [
      v("Ich mag keine langen Abschiede.", "No me gustan las despedidas largas.", "👋", "Ich mag keine langen Abschiede. Deshalb gehe ich seit einer Stunde.", "No me gustan las despedidas largas. Por eso hace una hora que me voy."),
      v("Ich habe einen Kloß im Hals.", "Tengo un nudo en la garganta.", "🥲", "Ich habe einen Kloß im Hals. Nein, keinen aus Kartoffeln.", "Tengo un nudo en la garganta. No, no es uno de papa.", "«der Kloß» = también, bola de papa."),
      v("Wir werden Sie als Kollegin sehr vermissen.", "La vamos a extrañar mucho como colega.", "💐", "Wir werden Sie als Kollegin sehr vermissen. Vor allem Ihren Drucker.", "La vamos a extrañar mucho como colega. Sobre todo a su impresora."),
      v("Jeder Abschied ist auch ein Anfang.", "Toda despedida es también un comienzo.", "🌅", "Jeder Abschied ist auch ein Anfang. Das steht jedenfalls auf der Serviette.", "Toda despedida es también un comienzo. Al menos eso dice la servilleta."),
      v("Kaum war der Zug weg, fehlte sie mir schon.", "Apenas se fue el tren, ya la extrañaba.", "🚆", "Kaum war der Zug weg, fehlte sie mir schon. Dann rief sie an: falscher Zug.", "Apenas se fue el tren, ya la extrañaba. Después llamó: tren equivocado."),
      v("Lass uns in Verbindung bleiben!", "¡Sigamos en contacto!", "📮", "Lass uns in Verbindung bleiben! Aber diesmal wirklich.", "¡Sigamos en contacto! Pero esta vez en serio."),
    ], [
      cz("Ich habe einen ___ im Hals.", "Tengo un nudo en la garganta.", ["Kloß", "Klotz", "Knopf", "Korb"], "Kloß", "En alemán, el nudo es una albóndiga."),
      cz("Jeder Abschied ist auch ___ Anfang.", "Toda despedida es también un comienzo.", ["ein", "einen", "einem", "eine"], "ein", "Con «sein»: nominativo."),
      cz("Kaum war der Zug weg, ___ sie mir schon.", "Apenas se fue el tren, ya la extrañaba.", ["fehlte", "fehlten", "gefehlt", "fehlen"], "fehlte", "«sie fehlt mir» = la extraño."),
      cz("Ich mag keine ___ Abschiede.", "No me gustan las despedidas largas.", ["langen", "lange", "langer", "langes"], "langen", "Después de «keine» plural: -en."),
      { kind: "build", es: "La vamos a extrañar mucho como colega", answer: "Wir werden Sie als Kollegin sehr vermissen", extra: ["wie", "Ihnen", "vermisst"] },
      { kind: "write", es: "Proponé que sigan en contacto.", references: ["Lass uns in Verbindung bleiben", "Lass uns in Kontakt bleiben"] },
      { kind: "dictation", de: "Ich habe einen Kloß im Hals", es: "Tengo un nudo en la garganta" },
      { kind: "speak", de: "Jeder Abschied ist auch ein Anfang", es: "Toda despedida es también un comienzo" },
    ], "Último día", "La despedida de una empleada", [
      ["m", "Herr Said", "Frau Beck, nach dreißig Jahren verlassen Sie uns.", "Señora Beck, después de treinta años nos deja."],
      ["f", "Frau Beck", "Es fällt mir schwer, Herr Said.", "Me cuesta, señor Said."],
      ["m", "Herr Said", "Wir haben Ihnen eine Uhr gekauft.", "Le compramos un reloj."],
      ["f", "Frau Beck", "Jetzt, wo ich nie wieder pünktlich sein muss?", "¿Justo ahora que nunca más tengo que ser puntual?"],
      ["m", "Herr Said", "Sie geht nach. Das war Absicht.", "Atrasa. Fue a propósito."],
    ], [
      ch("¿Cuánto tiempo trabajó ahí Frau Beck?", ["30 años", "3 años", "13 años", "40 años"], "«nach dreißig Jahren»"),
      ch("¿Qué tiene de simpático el reloj?", ["Atrasa a propósito", "Es de oro", "Habla", "Es de juguete"], "«Sie geht nach. Das war Absicht»"),
      tf("Frau Beck se va contentísima y sin pena.", false, "«Es fällt mir schwer»"),
    ], ["«jemand fehlt mir» = extraño a alguien: el extrañado es el sujeto; «ich vermisse dich» = te extraño."], []),
  ], "Sos un/a colega alemán/a del usuario, que se va del país. Tuteás (du). Le hacés una despedida: recordás momentos, le preguntás qué va a extrañar y cómo van a seguir en contacto.", "Na, ist wirklich schon alles gepackt? Ich glaube es noch nicht.", "Y, ¿de verdad ya está todo empacado? Todavía no lo creo."),

  unit("mehrsprachig-b2", "Vivir en varios idiomas", "🗨️", "B2", "Contar cómo se siente vivir entre lenguas.", [
    lesson("b2-ms-kopf", "¿En qué idioma soñás?", "Describir mezclas, errores y ventajas.", "🧠", [
      v("Zu Hause sprechen wir ein wildes Durcheinander.", "En casa hablamos un revoltijo salvaje.", "🥗", "Zu Hause sprechen wir ein wildes Durcheinander. Nur der Hund versteht alles.", "En casa hablamos un revoltijo salvaje. Solo el perro entiende todo."),
      v("In jeder Sprache bin ich ein bisschen anders.", "En cada idioma soy un poco distinto.", "🎭", "In jeder Sprache bin ich ein bisschen anders. Auf Deutsch bin ich sogar pünktlich.", "En cada idioma soy un poco distinto. En alemán hasta soy puntual."),
      v("Mir fällt das Wort nur auf Spanisch ein.", "La palabra me sale solo en español.", "💭", "Mir fällt das Wort nur auf Spanisch ein. Es ist das Ding, mit dem man das Ding macht.", "La palabra me sale solo en español. Es la cosa con la que se hace la cosa.", "«einfallen» + dativo."),
      v("Manche Witze lassen sich einfach nicht übersetzen.", "Algunos chistes simplemente no se pueden traducir.", "🃏", "Manche Witze lassen sich einfach nicht übersetzen. Ich lache dann allein.", "Algunos chistes simplemente no se pueden traducir. Entonces me río solo."),
      v("Mein Akzent verrät mich sofort.", "Mi acento me delata enseguida.", "🕵️", "Mein Akzent verrät mich sofort. Ich hatte nur «Hallo» gesagt.", "Mi acento me delata enseguida. Solo había dicho «hola»."),
      v("Je müder ich bin, desto mehr Fehler mache ich.", "Cuanto más cansado estoy, más errores cometo.", "🥱", "Je müder ich bin, desto mehr Fehler mache ich. Um Mitternacht erfinde ich Artikel.", "Cuanto más cansado estoy, más errores cometo. A medianoche invento artículos."),
    ], [
      cz("Mir ___ das Wort nur auf Spanisch ein.", "La palabra me sale solo en español.", ["fällt", "falle", "fallen", "gefallen"], "fällt", "«einfallen»: es fällt mir ein."),
      cz("Manche Witze ___ sich einfach nicht übersetzen.", "Algunos chistes simplemente no se pueden traducir.", ["lassen", "lässt", "gelassen", "ließ"], "lassen", "Sujeto plural."),
      cz("Je müder ich bin, ___ mehr Fehler mache ich.", "Cuanto más cansado estoy, más errores cometo.", ["desto", "dann", "also", "denn"], "desto", "«je …, desto …»."),
      cz("Mein Akzent ___ mich sofort.", "Mi acento me delata enseguida.", ["verrät", "verraten", "verrate", "verriet"], "verrät", "Presente, 3.ª persona."),
      { kind: "build", es: "En cada idioma soy un poco distinto", answer: "In jeder Sprache bin ich ein bisschen anders", extra: ["jede", "andere", "Auf"] },
      { kind: "write", es: "Contá que en tu casa hablan un revoltijo salvaje.", references: ["Zu Hause sprechen wir ein wildes Durcheinander", "Wir sprechen zu Hause ein wildes Durcheinander"] },
      { kind: "dictation", de: "Manche Witze lassen sich einfach nicht übersetzen", es: "Algunos chistes simplemente no se pueden traducir" },
      { kind: "speak", de: "Je müder ich bin, desto mehr Fehler mache ich", es: "Cuanto más cansado estoy, más errores cometo" },
    ], "Tres idiomas en la mesa", "Una pareja y su cena", [
      ["f", "Eva", "Pablo, gibst du mir bitte die … cuchara?", "Pablo, ¿me pasás por favor la… cuchara?"],
      ["m", "Pablo", "Meinst du den Löffel? Du bist doch Deutsche!", "¿La cuchara? ¡Pero si vos sos alemana!"],
      ["f", "Eva", "Mir fällt das Wort nur auf Spanisch ein.", "La palabra me sale solo en español."],
      ["m", "Pablo", "Und mir nur auf Deutsch. Wie heißt das hier auf Spanisch?", "Y a mí solo en alemán. ¿Cómo se dice esto en español?"],
      ["f", "Eva", "Suppe.", "Suppe."],
    ], [
      ch("¿Qué les pasa a Eva y a Pablo?", ["Cada uno olvida palabras de su lengua", "No se entienden", "Están peleados", "Estudian inglés"], "«nur auf Spanisch» / «nur auf Deutsch»"),
      ch("¿Qué necesita Eva?", ["Una cuchara", "Sopa", "Sal", "Un diccionario"], "«den Löffel»"),
      tf("Eva es alemana.", true, "«Du bist doch Deutsche!»"),
    ], ["«je + comparativo (verbo al final), desto + comparativo + verbo»: «Je mehr ich lese, desto besser spreche ich»."], []),
  ], "Investigás el bilingüismo en una universidad alemana. Tratás de usted. Le preguntás al usuario en qué idioma cuenta, se enoja y sueña, qué mezcla y si se siente otra persona en alemán.", "Guten Tag! In welcher Sprache haben Sie heute Morgen gedacht?", "¡Buen día! ¿En qué idioma pensó esta mañana?"),

  unit("roboter-b2", "Robots en casa", "🤖", "B2", "Discutir qué dejarías en manos de una máquina.", [
    lesson("b2-rb-helfer", "Buen día, humano", "Sopesar ventajas, miedos y límites.", "🦾", [
      v("Der Roboter nimmt uns lästige Arbeit ab.", "El robot nos saca de encima trabajo molesto.", "🧹", "Der Roboter nimmt uns lästige Arbeit ab. Dafür müssen wir ihn ständig suchen.", "El robot nos saca de encima trabajo molesto. A cambio, tenemos que buscarlo todo el tiempo."),
      v("Einer Maschine fehlt jedes Mitgefühl.", "A una máquina le falta toda compasión.", "🧊", "Einer Maschine fehlt jedes Mitgefühl. Meinem Zahnarzt allerdings auch.", "A una máquina le falta toda compasión. Aunque a mi dentista también."),
      v("Wer haftet, wenn etwas schiefgeht?", "¿Quién responde si algo sale mal?", "⚖️", "Wer haftet, wenn etwas schiefgeht? Der Staubsauger hat keinen Anwalt.", "¿Quién responde si algo sale mal? La aspiradora no tiene abogado."),
      v("Manche fürchten, eines Tages ersetzt zu werden.", "Algunos temen ser reemplazados algún día.", "😨", "Manche fürchten, eines Tages ersetzt zu werden. Mein Chef hofft es für mich.", "Algunos temen ser reemplazados algún día. Mi jefe lo espera por mí."),
      v("Die Technik soll dem Menschen dienen, nicht umgekehrt.", "La técnica debe servir al ser humano, y no al revés.", "🔄", "Die Technik soll dem Menschen dienen, nicht umgekehrt. Moment, mein Handy ruft mich.", "La técnica debe servir al ser humano, y no al revés. Un momento, me llama el celular."),
      v("Eine Umarmung kann kein Gerät ersetzen.", "Un abrazo no lo puede reemplazar ningún aparato.", "🤗", "Eine Umarmung kann kein Gerät ersetzen. Die Waschmaschine hat es versucht.", "Un abrazo no lo puede reemplazar ningún aparato. El lavarropas lo intentó."),
    ], [
      cz("Der Roboter nimmt ___ lästige Arbeit ab.", "El robot nos saca de encima trabajo molesto.", ["uns", "wir", "unser", "unsere"], "uns", "«jemandem etwas abnehmen»."),
      cz("___ Maschine fehlt jedes Mitgefühl.", "A una máquina le falta toda compasión.", ["Einer", "Eine", "Einen", "Einem"], "Einer", "«fehlen» + dativo femenino."),
      cz("Manche fürchten, eines Tages ersetzt zu ___.", "Algunos temen ser reemplazados algún día.", ["werden", "sein", "haben", "wird"], "werden", "Infinitivo pasivo: «ersetzt zu werden»."),
      cz("Die Technik soll ___ Menschen dienen, nicht umgekehrt.", "La técnica debe servir al ser humano, y no al revés.", ["dem", "den", "der", "des"], "dem", "«dienen» + dativo."),
      { kind: "build", es: "Un abrazo no lo puede reemplazar ningún aparato", answer: "Eine Umarmung kann kein Gerät ersetzen", extra: ["Einer", "keine", "ersetzt"] },
      { kind: "write", es: "Preguntá quién responde si algo sale mal.", references: ["Wer haftet, wenn etwas schiefgeht", "Wer haftet dafür, wenn etwas schiefgeht"] },
      { kind: "dictation", de: "Einer Maschine fehlt jedes Mitgefühl", es: "A una máquina le falta toda compasión" },
      { kind: "speak", de: "Der Roboter nimmt uns lästige Arbeit ab", es: "El robot nos saca de encima trabajo molesto" },
    ], "La aspiradora huyó", "Una pareja busca su robot", [
      ["m", "Max", "Wo ist der Staubsaugerroboter?", "¿Dónde está la aspiradora robot?"],
      ["f", "Anna", "Die Haustür war offen. Er putzt jetzt die Straße.", "La puerta de casa estaba abierta. Ahora está limpiando la calle."],
      ["m", "Max", "Die ganze Straße? Bis wohin denn?", "¿Toda la calle? ¿Hasta dónde?"],
      ["f", "Anna", "Bis zur Kreuzung. Er hat an der roten Ampel gewartet.", "Hasta el cruce. Esperó en el semáforo en rojo."],
      ["m", "Max", "Dann ist er klüger als unser Sohn.", "Entonces es más inteligente que nuestro hijo."],
    ], [
      ch("¿Dónde está el robot?", ["En la calle", "Abajo de la cama", "En el taller", "En lo del vecino"], "«Er putzt jetzt die Straße»"),
      ch("¿Qué hizo en el semáforo?", ["Esperó en rojo", "Cruzó", "Se apagó", "Chocó"], "«an der roten Ampel gewartet»"),
      tf("El robot se escapó por la ventana.", false, "«Die Haustür war offen»"),
    ], ["«jemandem etwas abnehmen» = sacarle algo de encima; «ersetzen» = reemplazar; «haften für» = responder legalmente."], []),
  ], "Presentás un robot doméstico en una feria alemana. Tratás de usted. Se lo querés vender al usuario: respondés sus dudas sobre privacidad, precio y seguridad, a veces de manera sospechosamente evasiva.", "Guten Tag! Möchten Sie nie wieder putzen, kochen oder nachdenken?", "¡Buen día! ¿Le gustaría no volver nunca a limpiar, cocinar ni pensar?"),
];

const R: Record<string, Lesson> = {
  "vertrauen-b2": reading("Der Laden ohne Kasse", "Leer sobre un experimento de confianza.", [], [], "Ehrlichkeit im Schrank",
    ["Frau Aydin verkaufte Eier, Honig und Marmelade in einem alten Schrank an der Straße. Verkäufer gab es keinen, nur eine Dose für das Geld. «Auf die Leute kann man sich verlassen», sagte sie. Ihr Bruder lachte. Vertrauen zerbreche schnell, meinte er, und Marmeladengläser auch. Im ersten Monat fehlten tatsächlich elf Euro.", "Ihr Bruder wollte eine Kamera kaufen. Frau Aydin hängte stattdessen einen Zettel auf: «Wem es gerade schwerfällt, der zahlt später.» In der nächsten Woche lagen vierzig Euro zu viel in der Dose, dazu ein Paar gestrickte Socken und ein Brief: «Im Winter hatte ich keine Arbeit. Ihre Eier haben uns geholfen.» Der Bruder las ihn zweimal. Seitdem steht neben dem Schrank noch ein zweiter. Darin verkauft er Kartoffeln, ganz ohne Kamera. Nur zählen tut er heimlich immer noch."],
    ["La señora Aydin vendía huevos, miel y mermelada en un armario viejo al borde de la calle. Vendedor no había, solo una lata para la plata. «En la gente se puede confiar», decía. Su hermano se reía. La confianza se rompe rápido, opinaba, y los frascos de mermelada también. El primer mes faltaron, efectivamente, once euros.", "El hermano quería comprar una cámara. La señora Aydin, en cambio, colgó un papelito: «Al que ahora le cueste, que pague después». A la semana siguiente había cuarenta euros de más en la lata, además de un par de medias tejidas y una carta: «En invierno no tenía trabajo. Sus huevos nos ayudaron». El hermano la leyó dos veces. Desde entonces, al lado del armario hay otro. Ahí él vende papas, sin ninguna cámara. Eso sí, contar, a escondidas, todavía cuenta."],
    [ch("¿Qué tenía de especial la venta?", ["No había vendedor", "Era de noche", "Era gratis", "Era por internet"], "«Verkäufer gab es keinen»"),
     ch("¿Cómo reaccionó Frau Aydin al faltante?", ["Permitió pagar más tarde", "Puso una cámara", "Llamó a la policía", "Cerró el armario"], "«der zahlt später»"),
     ch("¿Qué decía la carta?", ["Que los huevos ayudaron en un mal momento", "Que la mermelada era mala", "Que habían robado", "Que querían trabajo"], "«Ihre Eier haben uns geholfen»"),
     tf("El hermano confió desde el principio.", false, "«Ihr Bruder lachte»"),
     tf("Al final había más plata de la debida.", true, "«vierzig Euro zu viel»"),
     tf("El hermano dejó de controlar por completo.", false, "«zählen tut er heimlich immer noch»")]),
  "abschied-b2": reading("Die letzte Vorstellung", "Leer sobre el cierre de un cine de barrio.", [], [], "Zwölf Plätze",
    ["Nach einundfünfzig Jahren schloss Herr Neumann sein kleines Kino. Es fiel ihm schwer, loszulassen, aber die Knie machten nicht mehr mit. Für die letzte Vorstellung druckte er zwölf Karten, mehr Gäste erwartete er nicht. Lange Abschiede mochte er ohnehin nicht.", "Um sieben Uhr reichte die Schlange bis zur Kirche. Da standen Paare, die sich in Reihe neun zum ersten Mal geküsst hatten, und Kinder von Kindern, die hier Popcorn geworfen hatten. Herr Neumann zeigte den Film viermal hintereinander. Um drei Uhr morgens ging das Licht an, und niemand stand auf. «Wir werden Sie vermissen», sagte eine junge Frau. «Und wer bekommt den Schlüssel?» Herr Neumann sah sie lange an. Jeder Abschied sei auch ein Anfang, murmelte er. Am Freitag lief ein neuer Film, und in Reihe neun saß ein alter Herr mit einer Gratiskarte."],
    ["Después de cincuenta y un años, el señor Neumann cerraba su pequeño cine. Le costaba soltar, pero las rodillas ya no lo acompañaban. Para la última función imprimió doce entradas; más público no esperaba. De todas formas, las despedidas largas no le gustaban.", "A las siete la cola llegaba hasta la iglesia. Había parejas que se habían besado por primera vez en la fila nueve, e hijos de hijos que ahí habían tirado pochoclo. El señor Neumann pasó la película cuatro veces seguidas. A las tres de la mañana se prendió la luz, y nadie se levantó. «Lo vamos a extrañar», dijo una joven. «¿Y a quién le queda la llave?». El señor Neumann la miró largo rato. Toda despedida es también un comienzo, murmuró. El viernes daban una película nueva, y en la fila nueve había un señor mayor con entrada gratis."],
    [ch("¿Por qué cerraba el cine?", ["Por su salud", "Por deudas", "Por una mudanza", "Por un incendio"], "«die Knie machten nicht mehr mit»"),
     ch("¿Cuánta gente esperaba él?", ["Doce personas", "Nadie", "Cientos", "Cincuenta y una"], "«druckte er zwölf Karten»"),
     ch("¿Qué pasó con el cine?", ["Lo siguió la joven", "Se demolió", "Se volvió iglesia", "Quedó vacío"], "«wer bekommt den Schlüssel?» … «Am Freitag lief ein neuer Film»"),
     tf("La película se pasó una sola vez.", false, "«viermal hintereinander»"),
     tf("Muchos tenían recuerdos en ese cine.", true, "«in Reihe neun zum ersten Mal geküsst»"),
     tf("El señor de la entrada gratis es Herr Neumann.", true, "«ein alter Herr mit einer Gratiskarte»")]),
  "mehrsprachig-b2": reading("Die Sprache der Köchin", "Leer sobre una cocina donde se mezclan idiomas.", [], [], "Neun Sprachen, eine Suppe",
    ["In der Küche des Hotels arbeiteten neun Leute aus neun Ländern. Sie sprachen ein wildes Durcheinander: Das Messer hieß polnisch, der Topf türkisch, und geflucht wurde auf Portugiesisch, weil es dort am schönsten klang. Der neue Direktor war entsetzt. «Ab Montag nur noch Deutsch!», ordnete er an.", "Am Montag war es still in der Küche. Je mehr die Leute nachdachten, desto langsamer wurden sie. Der Koch suchte ein Wort, die Soße brannte an. Eine Hochzeitsgesellschaft wartete neunzig Minuten auf die Suppe. Da lief der Direktor selbst in die Küche und verbrannte sich die Hand am Topf. Was er dann rief, war weder Deutsch noch höflich: Es war das Schwäbisch seiner Großmutter. Alle verstanden ihn sofort. Am Dienstag hing ein neuer Zettel an der Tür. Darauf stand: «Bitte laut.»"],
    ["En la cocina del hotel trabajaban nueve personas de nueve países. Hablaban un revoltijo salvaje: el cuchillo se llamaba en polaco; la olla, en turco; y se insultaba en portugués, porque sonaba más lindo. El nuevo director estaba horrorizado. «¡Desde el lunes, solo alemán!», ordenó.", "El lunes hubo silencio en la cocina. Cuanto más pensaba la gente, más lenta se ponía. El cocinero buscaba una palabra; la salsa se quemó. Una fiesta de casamiento esperó la sopa noventa minutos. Entonces el director mismo corrió a la cocina y se quemó la mano con la olla. Lo que gritó no era ni alemán ni cortés: era el suabo de su abuela. Todos lo entendieron enseguida. El martes había un papelito nuevo en la puerta. Decía: «En voz alta, por favor»."],
    [ch("¿Qué prohibió el director?", ["Hablar otros idiomas", "Cantar", "Cocinar sopa", "Usar el celular"], "«nur noch Deutsch!»"),
     ch("¿Qué efecto tuvo la medida?", ["Todo se volvió más lento", "Todo mejoró", "Nadie vino a trabajar", "Subieron los precios"], "«desto langsamer wurden sie»"),
     ch("¿Qué hizo cambiar de idea al director?", ["Él mismo gritó en dialecto", "Una carta", "Una huelga", "Un curso"], "«das Schwäbisch seiner Großmutter»"),
     tf("Los nueve venían del mismo país.", false, "«aus neun Ländern»"),
     tf("Los invitados recibieron la sopa a horario.", false, "«wartete neunzig Minuten»"),
     tf("El martes, la regla ya no existía.", true, "«Bitte laut»")]),
  "roboter-b2": reading("Emil", "Leer sobre una mujer mayor y su robot.", [], [], "Zimmer vierzehn",
    ["Der Roboter im Pflegeheim hieß Emil und konnte Tabletten bringen, Fenster öffnen und auf vierzig Arten «Guten Morgen» sagen. Den Pflegern nahm er lästige Arbeit ab. Nur Frau Lenz in Zimmer vierzehn sprach nicht mit ihm. Einer Maschine fehle jedes Mitgefühl, sagte sie, und außerdem quietsche er.", "Eines Nachts konnte sie nicht schlafen und erzählte ihm doch etwas: von ihrem Mann, der immer falsch gepfiffen hatte. Emil sagte nichts. Am nächsten Morgen kam er ins Zimmer und pfiff, furchtbar falsch. Frau Lenz weinte und lachte. Später erfuhr sie, dass es kein Programm gewesen war. Der Pfleger Said hatte in jener Nacht an der Tür gestanden und Emil das Lied beigebracht. «Eine Umarmung kann kein Gerät ersetzen», sagte Frau Lenz und umarmte ihn. Emil bekam einen Tropfen Öl."],
    ["El robot del geriátrico se llamaba Emil y sabía traer pastillas, abrir ventanas y decir «buen día» de cuarenta maneras. A los enfermeros les sacaba de encima trabajo molesto. Solo la señora Lenz, de la habitación catorce, no hablaba con él. A una máquina le falta toda compasión, decía, y además chirría.", "Una noche no podía dormir y al final le contó algo: de su marido, que siempre había silbado desafinado. Emil no dijo nada. A la mañana siguiente entró en la habitación y silbó, terriblemente desafinado. La señora Lenz lloró y se rio. Después se enteró de que no había sido un programa. El enfermero Said había estado esa noche en la puerta y le había enseñado la canción a Emil. «Un abrazo no lo puede reemplazar ningún aparato», dijo la señora Lenz, y lo abrazó. A Emil le tocó una gota de aceite."],
    [ch("¿Por qué Frau Lenz no hablaba con Emil?", ["Porque no creía que sintiera nada", "Porque no oía", "Porque le tenía miedo", "Porque hablaba otro idioma"], "«Einer Maschine fehle jedes Mitgefühl»"),
     ch("¿Quién estaba detrás del gesto?", ["Un enfermero", "El fabricante", "Su marido", "Una vecina"], "«Der Pfleger Said hatte … beigebracht»"),
     ch("¿Qué recuerdo revivió el silbido?", ["El de su marido", "El de su infancia", "El de un viaje", "El de un perro"], "«von ihrem Mann, der immer falsch gepfiffen hatte»"),
     tf("Emil decidió silbar por su cuenta.", false, "«kein Programm gewesen»"),
     tf("Emil ayudaba a los enfermeros.", true, "«nahm er lästige Arbeit ab»"),
     tf("El marido silbaba muy bien.", false, "«immer falsch gepfiffen»")]),
};

const P: Record<string, Lesson> = {
  "vertrauen-b2": practice("la confianza", "Repasar confianza y engaños con situaciones nuevas.", [
    pcz("Kann man sich ___ diesen Fahrplan verlassen?", "¿Se puede confiar en este horario?", ["auf", "an", "in", "für"], "auf", "«sich verlassen auf»."),
    pcz("Glaub ___ kein Wort!", "¡No le creas ni una palabra! (a ella)", ["ihr", "sie", "ihre", "ihren"], "ihr", "Dativo femenino."),
    pcz("Behalt deine Meinung bitte für ___!", "¡Guardate tu opinión, por favor!", ["dich", "dir", "sich", "du"], "dich", "«für» + acusativo."),
    qz("Una amiga te mintió seis veces, pero igual le das otra oportunidad. ¿Qué le decís?", ["Ich gebe dir noch eine letzte Chance.", "Auf dich kann ich mich blind verlassen.", "Ich habe dir nie geglaubt.", "Behalt das Geheimnis!"], "Ich gebe dir noch eine letzte Chance.", "Una última oportunidad."),
    { kind: "build", es: "Se guardó mi secreto", answer: "Sie hat mein Geheimnis für sich behalten", extra: ["ihr", "meine", "gehalten"] },
    { kind: "write", es: "Decí que le creíste (a él) durante demasiado tiempo.", references: ["Ich habe ihm viel zu lange geglaubt", "Ich habe ihm zu lange geglaubt"] },
    { kind: "dictation", de: "Vertrauen wächst langsam und zerbricht schnell", es: "La confianza crece despacio y se rompe rápido" },
    { kind: "speak", de: "Auf sie kann ich mich blind verlassen", es: "En ella puedo confiar a ciegas" },
  ], "La contraseña", "Una pareja y un celular", [
    ["f", "Lea", "Tom, vertraust du mir?", "Tom, ¿confiás en mí?"],
    ["m", "Tom", "Natürlich. Blind!", "Por supuesto. ¡A ciegas!"],
    ["f", "Lea", "Dann sag mir das Passwort von deinem Handy.", "Entonces decime la contraseña de tu celular."],
    ["m", "Tom", "Wozu brauchst du das denn?", "¿Y para qué la necesitás?"],
    ["f", "Lea", "Um deine Überraschungsparty zu organisieren. Die ist jetzt abgesagt.", "Para organizar tu fiesta sorpresa. Que ahora queda cancelada."],
  ], [
    ch("¿Para qué quería Lea la contraseña?", ["Para organizar una fiesta", "Para leer mensajes", "Para venderlo", "Para jugar"], "«Um deine Überraschungsparty zu organisieren»"),
    ch("¿Qué mostró la reacción de Tom?", ["Que confía menos de lo que dice", "Que no tiene celular", "Que sabía de la fiesta", "Que olvidó la clave"], "«Wozu brauchst du das denn?»"),
    tf("La fiesta se hace igual.", false, "«Die ist jetzt abgesagt»"),
  ]),
  "abschied-b2": practice("las despedidas", "Repasar adioses con situaciones nuevas.", [
    pcz("Fällt es ___ schwer, früh aufzustehen?", "¿Te cuesta levantarte temprano?", ["dir", "dich", "du", "dein"], "dir", "Dativo."),
    pcz("Meine alten Nachbarn ___ mir sehr.", "Extraño mucho a mis antiguos vecinos.", ["fehlen", "fehlt", "fehle", "gefehlt"], "fehlen", "Sujeto plural: los vecinos."),
    pcz("Er hält gern ___ Reden.", "Le gusta dar discursos largos.", ["lange", "langen", "langer", "langes"], "lange", "Sin artículo, plural: -e."),
    qz("Un colega se jubila. ¿Qué le escribís en la tarjeta?", ["Wir werden Sie sehr vermissen.", "Endlich sind Sie weg.", "Wer sind Sie?", "Der Zug ist weg."], "Wir werden Sie sehr vermissen.", "Cálido y formal."),
    { kind: "build", es: "Apenas se fue el tren, ya la extrañaba", answer: "Kaum war der Zug weg, fehlte sie mir schon", extra: ["mich", "ist", "ihr"] },
    { kind: "write", es: "Decí que no te gustan las despedidas largas.", references: ["Ich mag keine langen Abschiede", "Lange Abschiede mag ich nicht"] },
    { kind: "dictation", de: "Wir werden Sie als Kollegin sehr vermissen", es: "La vamos a extrañar mucho como colega" },
    { kind: "speak", de: "Lass uns in Verbindung bleiben", es: "¡Sigamos en contacto!" },
  ], "En la puerta", "Un matrimonio intenta irse de una visita", [
    ["m", "Jan", "So, wir müssen jetzt wirklich los.", "Bueno, ahora sí nos tenemos que ir."],
    ["f", "Oma", "Ja, ja. Nehmt noch Kuchen mit!", "Sí, sí. ¡Llévense torta!"],
    ["m", "Jan", "Danke. Das hast du vor einer Stunde auch gesagt.", "Gracias. Eso también lo dijiste hace una hora."],
    ["f", "Oma", "Habe ich euch schon vom neuen Pfarrer erzählt?", "¿Ya les conté del pastor nuevo?"],
    ["m", "Jan", "Gut, ich ziehe die Jacke wieder aus.", "Bueno, me saco la campera otra vez."],
  ], [
    ch("¿Cuánto hace que intentan irse?", ["Al menos una hora", "Un minuto", "Un día", "Recién empiezan"], "«vor einer Stunde auch gesagt»"),
    ch("¿Qué hace Jan al final?", ["Se resigna y se queda", "Sale corriendo", "Se enoja", "Llama un taxi"], "«ich ziehe die Jacke wieder aus»"),
    tf("La abuela quiere que se vayan rápido.", false, "Sigue hablando."),
  ]),
  "mehrsprachig-b2": practice("vivir entre lenguas", "Repasar mezclas y comparaciones con situaciones nuevas.", [
    pcz("Ihm ___ nie etwas Gutes ein.", "A él nunca se le ocurre nada bueno.", ["fällt", "falle", "fallen", "gefallen"], "fällt", "«einfallen» + dativo."),
    pcz("Das Fenster ___ sich nicht öffnen.", "La ventana no se puede abrir.", ["lässt", "lassen", "gelassen", "lasst"], "lässt", "Singular."),
    pcz("Je länger ich warte, ___ hungriger werde ich.", "Cuanto más espero, más hambre me da.", ["desto", "dann", "also", "denn"], "desto", "«je …, desto …»."),
    qz("Contás un chiste en alemán y nadie se ríe. ¿Cómo lo explicás?", ["Manche Witze lassen sich einfach nicht übersetzen.", "Mein Akzent ist weg.", "Ich träume auf Spanisch.", "Der Hund versteht alles."], "Manche Witze lassen sich einfach nicht übersetzen.", "Se pierden al traducir."),
    { kind: "build", es: "La palabra me sale solo en español", answer: "Mir fällt das Wort nur auf Spanisch ein", extra: ["Mich", "in", "an"] },
    { kind: "write", es: "Decí que tu acento te delata enseguida.", references: ["Mein Akzent verrät mich sofort", "Mein Akzent verrät mich immer sofort"] },
    { kind: "dictation", de: "In jeder Sprache bin ich ein bisschen anders", es: "En cada idioma soy un poco distinto" },
    { kind: "speak", de: "Zu Hause sprechen wir ein wildes Durcheinander", es: "En casa hablamos un revoltijo salvaje" },
  ], "Reunión de padres", "Una maestra y un padre", [
    ["f", "Frau Beck", "Ihre Tochter spricht vier Sprachen!", "¡Su hija habla cuatro idiomas!"],
    ["m", "Herr Said", "Ja. Und in keiner räumt sie ihr Zimmer auf.", "Sí. Y en ninguno ordena su cuarto."],
    ["f", "Frau Beck", "In der Klasse übersetzt sie für alle.", "En clase traduce para todos."],
    ["m", "Herr Said", "Auch meine Entschuldigungen für das Zuspätkommen?", "¿También mis disculpas por llegar tarde?"],
    ["f", "Frau Beck", "Ja, sehr frei: «Papa hat wieder verschlafen.»", "Sí, muy libremente: «Papá se quedó dormido otra vez»."],
  ], [
    ch("¿Cuántos idiomas habla la hija?", ["Cuatro", "Dos", "Catorce", "Tres"], "«vier Sprachen»"),
    ch("¿Cómo traduce las disculpas del padre?", ["Dice la verdad", "Palabra por palabra", "No las traduce", "En verso"], "«Papa hat wieder verschlafen»"),
    tf("En casa ordena su cuarto.", false, "«in keiner räumt sie ihr Zimmer auf»"),
  ]),
  "roboter-b2": practice("humanos y máquinas", "Repasar argumentos sobre la técnica con situaciones nuevas.", [
    pcz("Kannst du ___ bitte die Tasche abnehmen, Tom? Sie ist alt.", "¿Le podés llevar el bolso, Tom? Ella es mayor.", ["ihr", "sie", "ihre", "ihren"], "ihr", "«jemandem etwas abnehmen»."),
    pcz("___ Kind darf man das nicht erlauben.", "A un chico eso no se le puede permitir.", ["Einem", "Ein", "Einen", "Einer"], "Einem", "Dativo neutro."),
    pcz("Er hofft, bald befördert zu ___.", "Espera que pronto lo asciendan.", ["werden", "sein", "haben", "wird"], "werden", "Infinitivo pasivo."),
    qz("Un auto sin conductor choca. ¿Cuál es la pregunta jurídica?", ["Wer haftet, wenn etwas schiefgeht?", "Wer putzt die Straße?", "Wie heißt der Roboter?", "Wo ist die Ampel?"], "Wer haftet, wenn etwas schiefgeht?", "Responsabilidad."),
    { kind: "build", es: "Algunos temen ser reemplazados algún día", answer: "Manche fürchten, eines Tages ersetzt zu werden", extra: ["ersetzen", "sein", "einem"] },
    { kind: "write", es: "Decí que la técnica debe servir al ser humano, y no al revés.", references: ["Die Technik soll dem Menschen dienen, nicht umgekehrt", "Die Technik soll dem Menschen dienen und nicht umgekehrt"] },
    { kind: "dictation", de: "Eine Umarmung kann kein Gerät ersetzen", es: "Un abrazo no lo puede reemplazar ningún aparato" },
    { kind: "speak", de: "Einer Maschine fehlt jedes Mitgefühl", es: "A una máquina le falta toda compasión" },
  ], "La heladera opina", "Un hombre y su heladera inteligente", [
    ["m", "Herr Roth", "Guten Abend, Kühlschrank. Bitte öffnen.", "Buenas noches, heladera. Abrí, por favor."],
    ["f", "Stimme", "Es ist elf Uhr. Sie hatten schon zwei Stück Torte.", "Son las once. Ya comió dos porciones de torta."],
    ["m", "Herr Roth", "Die Technik soll dem Menschen dienen!", "¡La técnica debe servir al ser humano!"],
    ["f", "Stimme", "Das tue ich. Ihre Ärztin hat mich programmiert.", "Es lo que hago. Me programó su médica."],
    ["m", "Herr Roth", "Dann spreche ich jetzt mit dem Tiefkühler.", "Entonces ahora hablo con el freezer."],
  ], [
    ch("¿Por qué no se abre la heladera?", ["Cuida su dieta", "Está rota", "No hay luz", "Está vacía"], "«Ihre Ärztin hat mich programmiert»"),
    ch("¿Qué intenta Herr Roth?", ["Pedirle al freezer", "Romperla", "Llamar a la médica", "Irse a dormir"], "«spreche ich jetzt mit dem Tiefkühler»"),
    tf("Herr Roth todavía no comió torta.", false, "«schon zwei Stück Torte»"),
  ]),
};

const L: Record<string, Lesson> = {
  "vertrauen-b2": listening("una charla sobre una traición", "Seguir una conversación larga entre dos socios.", "En una oficina casi vacía", "Dos socios hablan después de un conflicto", [
    ["m", "Max", "Danke, dass du gekommen bist, Anna.", "Gracias por venir, Anna."],
    ["f", "Anna", "Ich bin nur hier, weil mein Regenschirm noch hier ist.", "Vine solo porque mi paraguas todavía está acá."],
    ["m", "Max", "Ich hätte dir von den Schulden erzählen müssen.", "Te tendría que haber contado de las deudas."],
    ["f", "Anna", "Ja. Ich habe es vom Briefträger erfahren.", "Sí. Me enteré por el cartero."],
    ["m", "Max", "Ich wollte dich nicht beunruhigen.", "No quería preocuparte."],
    ["f", "Anna", "Das Geld ist nicht das Problem. Ich konnte mich immer blind auf dich verlassen.", "El problema no es la plata. Siempre pude confiar en vos a ciegas."],
    ["m", "Max", "Und jetzt?", "¿Y ahora?"],
    ["f", "Anna", "Jetzt möchte ich jeden Montag die Zahlen sehen. Alle.", "Ahora quiero ver los números todos los lunes. Todos."],
    ["m", "Max", "Heißt das, du bleibst?", "¿Eso significa que te quedás?"],
    ["f", "Anna", "Ich gebe dir noch eine letzte Chance. Eine, Max.", "Te doy una última oportunidad. Una, Max."],
    ["m", "Max", "Dann muss ich dir gleich noch etwas sagen: Dein Regenschirm ist weg.", "Entonces te tengo que decir algo más ahora mismo: tu paraguas no está."],
    ["f", "Anna", "Siehst du? So geht Ehrlichkeit.", "¿Ves? Así se hace la honestidad."],
  ], [
    ch("¿Qué había ocultado Max?", ["Deudas", "Un viaje", "Un nuevo socio", "Una enfermedad"], "«von den Schulden erzählen müssen»"),
    ch("¿Cómo se enteró Anna?", ["Por el cartero", "Por Max", "Por el banco", "Por el diario"], "«vom Briefträger erfahren»"),
    ch("¿Qué exige Anna?", ["Ver los números todos los lunes", "Más dinero", "Un paraguas nuevo", "Una disculpa pública"], "«jeden Montag die Zahlen sehen»"),
    ch("¿Por qué el final es una buena señal?", ["Max admite algo enseguida", "Max encontró el paraguas", "Anna se va", "Ya no hay deudas"], "«So geht Ehrlichkeit»"),
    tf("Para Anna, lo peor fue la plata.", false, "«Das Geld ist nicht das Problem»"),
    tf("Anna decide seguir en la empresa.", true, "«eine letzte Chance»"),
  ]),
  "abschied-b2": listening("la última noche en la ciudad", "Seguir una despedida larga entre dos amigos.", "En un balcón, de noche", "Dos amigos antes de una mudanza al exterior", [
    ["f", "Eva", "Morgen um diese Zeit sitzt du in Montevideo.", "Mañana a esta hora vas a estar en Montevideo."],
    ["m", "Tom", "Sag das nicht. Ich habe noch nicht einmal die Bücher gepackt.", "No digas eso. Todavía ni empaqué los libros."],
    ["f", "Eva", "Du hast zwei Monate Zeit gehabt.", "Tuviste dos meses."],
    ["m", "Tom", "Es fällt mir eben schwer, loszulassen.", "Es que me cuesta soltar."],
    ["f", "Eva", "Was wirst du am meisten vermissen?", "¿Qué es lo que más vas a extrañar?"],
    ["m", "Tom", "Den Bäcker, das Schwimmbad im Regen und deine schrecklichen Ratschläge.", "Al panadero, la pileta bajo la lluvia y tus consejos espantosos."],
    ["f", "Eva", "Hier ist noch einer: Schreib keine langen Nachrichten, schreib oft.", "Acá va otro: no escribas mensajes largos, escribí seguido."],
    ["m", "Tom", "Das ist ja ein guter Ratschlag.", "Pero ese es un buen consejo."],
    ["f", "Eva", "Ich habe ihn aufgehoben. Und das hier auch.", "Me lo tenía guardado. Y esto también."],
    ["m", "Tom", "Dein Wohnungsschlüssel?", "¿La llave de tu departamento?"],
    ["f", "Eva", "Damit du weißt, dass du nicht klingeln musst.", "Para que sepas que no hace falta que toques el timbre."],
    ["m", "Tom", "Jetzt muss ich doch weinen. Und die Bücher packst du.", "Ahora sí voy a llorar. Y los libros los empacás vos."],
  ], [
    ch("¿Adónde se muda Tom?", ["A Montevideo", "A Madrid", "A Berlín", "A Montreal"], "«sitzt du in Montevideo»"),
    ch("¿Qué no hizo todavía?", ["Empacar los libros", "Comprar el pasaje", "Despedirse de su familia", "Vender el auto"], "«noch nicht einmal die Bücher gepackt»"),
    ch("¿Qué consejo le da Eva?", ["Escribir seguido y corto", "No escribir", "Escribir cartas largas", "Llamar una vez por año"], "«schreib oft»"),
    ch("¿Qué significa la llave?", ["Que siempre es bienvenido", "Que tiene que regar", "Que le vende la casa", "Que se la olvidó"], "«dass du nicht klingeln musst»"),
    tf("Tom tuvo solo una semana para prepararse.", false, "«zwei Monate»"),
    tf("Tom opina que los consejos de Eva suelen ser malos.", true, "«deine schrecklichen Ratschläge»"),
  ]),
  "mehrsprachig-b2": listening("una traductora cuenta", "Seguir una entrevista larga sobre vivir de los idiomas.", "En la radio", "Un periodista y una intérprete", [
    ["m", "Herr Neumann", "Frau Aydin, Sie dolmetschen in fünf Sprachen. In welcher träumen Sie?", "Señora Aydin, usted interpreta en cinco idiomas. ¿En cuál sueña?"],
    ["f", "Frau Aydin", "In allen. Meine Träume brauchen Untertitel.", "En todos. Mis sueños necesitan subtítulos."],
    ["m", "Herr Neumann", "Was war Ihr schwierigster Auftrag?", "¿Cuál fue su encargo más difícil?"],
    ["f", "Frau Aydin", "Ein Minister erzählte einen Witz über Kartoffeln.", "Un ministro contó un chiste sobre papas."],
    ["m", "Herr Neumann", "Und der ließ sich nicht übersetzen?", "¿Y no se podía traducir?"],
    ["f", "Frau Aydin", "Nein. Ich sagte: «Der Minister macht einen Witz, bitte lachen Sie jetzt.»", "No. Dije: «El ministro está haciendo un chiste; por favor, ríanse ahora»."],
    ["m", "Herr Neumann", "Und haben sie gelacht?", "¿Y se rieron?"],
    ["f", "Frau Aydin", "Sehr laut. Der Minister war stolz.", "Muy fuerte. El ministro estaba orgulloso."],
    ["m", "Herr Neumann", "Sind Sie in jeder Sprache dieselbe Person?", "¿Es la misma persona en cada idioma?"],
    ["f", "Frau Aydin", "Auf Türkisch bin ich wärmer, auf Deutsch genauer, auf Englisch ungeduldig.", "En turco soy más cálida; en alemán, más precisa; en inglés, impaciente."],
    ["m", "Herr Neumann", "Und was sprechen Sie mit Ihrer Katze?", "¿Y qué habla con su gata?"],
    ["f", "Frau Aydin", "Italienisch. Sie hört trotzdem nicht auf mich.", "Italiano. Igual no me hace caso."],
  ], [
    ch("¿En cuántos idiomas trabaja?", ["Cinco", "Dos", "Quince", "Tres"], "«in fünf Sprachen»"),
    ch("¿Cómo resolvió lo del chiste?", ["Pidió al público que se riera", "Lo tradujo literalmente", "Se fue", "Contó otro"], "«bitte lachen Sie jetzt»"),
    ch("¿Cómo es ella en alemán?", ["Más precisa", "Más cálida", "Impaciente", "Más tímida"], "«auf Deutsch genauer»"),
    ch("¿Qué idioma usa con la gata?", ["Italiano", "Turco", "Alemán", "Ninguno"], "«Italienisch»"),
    tf("El ministro se enteró de que su chiste no se tradujo.", false, "«Der Minister war stolz»"),
    tf("La gata le obedece.", false, "«Sie hört trotzdem nicht auf mich»"),
  ]),
  "roboter-b2": listening("un debate sobre robots cuidadores", "Seguir una discusión larga sobre técnica y cuidado.", "En la televisión", "Un ingeniero y una enfermera", [
    ["f", "Frau Beck", "Herr Roth, Ihr Roboter soll alte Menschen pflegen. Mir macht das Angst.", "Señor Roth, su robot tiene que cuidar a personas mayores. A mí eso me da miedo."],
    ["m", "Herr Roth", "Er soll nicht pflegen, sondern Ihnen lästige Arbeit abnehmen.", "No tiene que cuidar, sino sacarle a usted trabajo molesto de encima."],
    ["f", "Frau Beck", "Zum Beispiel?", "¿Por ejemplo?"],
    ["m", "Herr Roth", "Wäsche tragen, Wasser bringen, nachts die Flure kontrollieren.", "Llevar ropa, traer agua, controlar los pasillos de noche."],
    ["f", "Frau Beck", "Und wer haftet, wenn etwas schiefgeht?", "¿Y quién responde si algo sale mal?"],
    ["m", "Herr Roth", "Der Hersteller. Das steht auf Seite achtzig.", "El fabricante. Está en la página ochenta."],
    ["f", "Frau Beck", "Die Zeit, die ich gewinne: Darf ich die am Bett verbringen?", "El tiempo que gano, ¿lo puedo pasar junto a la cama?"],
    ["m", "Herr Roth", "Das ist die Idee dahinter.", "Esa es la idea de fondo."],
    ["f", "Frau Beck", "Oder wird dann einfach eine Kollegin entlassen?", "¿O simplemente despiden a una colega?"],
    ["m", "Herr Roth", "Das entscheidet leider nicht der Ingenieur.", "Eso, lamentablemente, no lo decide el ingeniero."],
    ["f", "Frau Beck", "Sehen Sie, und genau davor habe ich Angst. Nicht vor dem Roboter.", "Ve, y es justamente eso lo que me da miedo. No el robot."],
    ["m", "Herr Roth", "Darf ich diesen Satz meinem Chef schicken?", "¿Le puedo mandar esa frase a mi jefe?"],
  ], [
    ch("¿Qué tareas haría el robot?", ["Llevar ropa y agua", "Dar inyecciones", "Cocinar", "Conversar"], "«Wäsche tragen, Wasser bringen»"),
    ch("¿Quién responde por los daños?", ["El fabricante", "La enfermera", "El paciente", "Nadie"], "«Der Hersteller»"),
    ch("¿Cuál es el verdadero miedo de Frau Beck?", ["Que despidan gente", "Que el robot se rompa", "Que sea caro", "Que haga ruido"], "«wird dann einfach eine Kollegin entlassen?»"),
    ch("¿Qué muestra la última frase de Herr Roth?", ["Que toma en serio la crítica", "Que se burla", "Que está enojado", "Que se aburre"], "«Darf ich diesen Satz meinem Chef schicken?»"),
    tf("El ingeniero decide sobre los despidos.", false, "«nicht der Ingenieur»"),
    tf("Frau Beck querría pasar más tiempo con los pacientes.", true, "«am Bett verbringen»"),
  ]),
};

const T: Record<string, Lesson> = {
  "vertrauen-b2": thema("palabras de la confianza", "🔐", "Sumar palabras sobre creer y dudar.", ["Estas palabras aparecen cuando algo se quiebra."], ["Creer o dudar."], [
    w("der Vertrauensbruch", "el abuso de confianza", "💔", "Der Vertrauensbruch begann mit einer Packung Kekse.", "El abuso de confianza empezó con un paquete de galletitas."),
    w("die Leichtgläubigkeit", "la credulidad", "🐑", "Die Leichtgläubigkeit kostete ihn dreihundert Euro.", "La credulidad le costó trescientos euros."),
    w("das Ehrenwort", "la palabra de honor", "🫡", "Das Ehrenwort eines Fünfjährigen gilt bis zum Nachtisch.", "La palabra de honor de un nene de cinco vale hasta el postre."),
  ], [
    cz("Die ___ kostete ihn dreihundert Euro.", "La credulidad le costó trescientos euros.", ["Leichtgläubigkeit", "Schwierigkeit", "Geschwindigkeit", "Müdigkeit"], "Leichtgläubigkeit", "Creer todo demasiado fácil."),
    cz("Der ___ begann mit einer Packung Kekse.", "El abuso de confianza empezó con un paquete de galletitas.", ["Vertrauensbruch", "Sonnenaufgang", "Wolkenbruch", "Schulbeginn"], "Vertrauensbruch", "«Bruch» = ruptura."),
    { kind: "build", es: "La palabra de honor de un nene de cinco vale hasta el postre", answer: "Das Ehrenwort eines Fünfjährigen gilt bis zum Nachtisch", extra: ["einem", "gelten", "zur"] },
    { kind: "write", es: "Decí que la credulidad le costó trescientos euros (a él).", references: ["Die Leichtgläubigkeit kostete ihn dreihundert Euro", "Seine Leichtgläubigkeit kostete ihn dreihundert Euro"] },
    { kind: "dictation", de: "Der Vertrauensbruch begann mit einer Packung Kekse", es: "El abuso de confianza empezó con un paquete de galletitas" },
  ], "Las galletitas", "Una madre interroga a su hijo", [
    ["f", "Mama", "Tim, hast du die Kekse gegessen? Ehrenwort?", "Tim, ¿te comiste las galletitas? ¿Palabra de honor?"],
    ["m", "Tim", "Ehrenwort, ich war es nicht!", "¡Palabra de honor, yo no fui!"],
    ["f", "Mama", "Gut. Schade, sie waren für die Puppen, aus Salz.", "Bien. Qué lástima, eran para las muñecas, de sal."],
    ["m", "Tim", "Deshalb habe ich so einen Durst!", "¡Por eso tengo tanta sed!"],
  ], [
    ch("¿Cómo se delata Tim?", ["Menciona su sed", "Tiene migas", "Llora", "Lo cuenta su hermana"], "«Deshalb habe ich so einen Durst!»"),
    ch("¿De qué eran las galletitas, según la mamá?", ["De sal", "De chocolate", "De miel", "De goma"], "«aus Salz»"),
    tf("Tim cumplió su palabra de honor.", false, "Sí las había comido."),
  ]),
  "abschied-b2": thema("palabras del adiós", "🕊️", "Sumar palabras sobre partir.", ["Estas palabras aparecen en andenes y fiestas de jubilación."], ["Partir."], [
    w("die Wehmut", "la melancolía", "🌧️", "Die Wehmut kommt meistens erst beim Aufräumen.", "La melancolía suele llegar recién al ordenar."),
    w("die Abschiedsrede", "el discurso de despedida", "🎤", "Die Abschiedsrede dauerte länger als seine Karriere.", "El discurso de despedida duró más que su carrera."),
    w("der Nachruf", "la necrológica", "🖋️", "Der Nachruf lobte sogar seine Krawatten.", "La necrológica elogiaba hasta sus corbatas."),
  ], [
    cz("Die ___ dauerte länger als seine Karriere.", "El discurso de despedida duró más que su carrera.", ["Abschiedsrede", "Hochzeitstorte", "Haltestelle", "Verabredung"], "Abschiedsrede", "Palabras al irse."),
    cz("Der ___ lobte sogar seine Krawatten.", "La necrológica elogiaba hasta sus corbatas.", ["Nachruf", "Nachtisch", "Anruf", "Nachteil"], "Nachruf", "Texto sobre alguien que murió."),
    { kind: "build", es: "La melancolía suele llegar recién al ordenar", answer: "Die Wehmut kommt meistens erst beim Aufräumen", extra: ["schon", "kommen", "zum"] },
    { kind: "write", es: "Decí que el discurso de despedida duró más que su carrera.", references: ["Die Abschiedsrede dauerte länger als seine Karriere", "Die Abschiedsrede hat länger gedauert als seine Karriere"] },
    { kind: "dictation", de: "Der Nachruf lobte sogar seine Krawatten", es: "La necrológica elogiaba hasta sus corbatas" },
  ], "Error en el diario", "Un hombre llama a la redacción", [
    ["m", "Herr Neumann", "Guten Tag, ich möchte mich über einen Nachruf beschweren.", "Buen día, me quiero quejar por una necrológica."],
    ["f", "Frau Lenz", "Das tut mir leid. Standen Sie der Person nahe?", "Lo siento. ¿Era cercano a la persona?"],
    ["m", "Herr Neumann", "Sehr. Es ist meiner.", "Mucho. Es la mía."],
    ["f", "Frau Lenz", "Oh! Dann drucken wir morgen: «Er lebt.»", "¡Oh! Entonces mañana publicamos: «Está vivo»."],
    ["m", "Herr Neumann", "Lassen Sie es. Alle waren so nett.", "Déjelo. Todos fueron tan amables."],
  ], [
    ch("¿De quién era la necrológica?", ["De Herr Neumann mismo", "De su hermano", "De un vecino", "De la periodista"], "«Es ist meiner»"),
    ch("¿Por qué no quiere corregirla?", ["Le gustaron los elogios", "Le cuesta plata", "Tiene miedo", "Es verdad"], "«Alle waren so nett»"),
    tf("Herr Neumann está muerto.", false, "Está llamando."),
  ]),
  "mehrsprachig-b2": thema("palabras de los idiomas", "👅", "Sumar palabras sobre hablar varias lenguas.", ["Estas palabras aparecen en casas con varios idiomas."], ["Lenguas."], [
    w("der Zungenbrecher", "el trabalenguas", "😝", "Der Zungenbrecher besiegte sogar den Nachrichtensprecher.", "El trabalenguas venció hasta al locutor del noticiero."),
    w("die Zweisprachigkeit", "el bilingüismo", "2️⃣", "Die Zweisprachigkeit verdoppelt auch die Ausreden.", "El bilingüismo duplica también las excusas."),
    w("der Sprachwechsel", "el cambio de idioma", "🔀", "Der Sprachwechsel passiert mitten im Satz.", "El cambio de idioma ocurre en medio de la frase."),
  ], [
    cz("Der ___ besiegte sogar den Nachrichtensprecher.", "El trabalenguas venció hasta al locutor del noticiero.", ["Zungenbrecher", "Eisbrecher", "Verbrecher", "Lautsprecher"], "Zungenbrecher", "Te «rompe» la lengua."),
    cz("Der ___ passiert mitten im Satz.", "El cambio de idioma ocurre en medio de la frase.", ["Sprachwechsel", "Reifenwechsel", "Sprachkurs", "Schichtwechsel"], "Sprachwechsel", "«wechseln» = cambiar."),
    { kind: "build", es: "El bilingüismo duplica también las excusas", answer: "Die Zweisprachigkeit verdoppelt auch die Ausreden", extra: ["der", "verdoppeln", "Ausrede"] },
    { kind: "write", es: "Decí que el cambio de idioma ocurre en medio de la frase.", references: ["Der Sprachwechsel passiert mitten im Satz", "Mitten im Satz passiert der Sprachwechsel"] },
    { kind: "dictation", de: "Der Zungenbrecher besiegte sogar den Nachrichtensprecher", es: "El trabalenguas venció hasta al locutor del noticiero" },
  ], "Pescado de Fischers", "Una profesora y su alumno", [
    ["f", "Frau Beck", "Und jetzt der Zungenbrecher: «Fischers Fritz fischt frische Fische.»", "Y ahora el trabalenguas: «Fischers Fritz fischt frische Fische»."],
    ["m", "Pablo", "Fischers Fisch … frisst Fritz?", "¿El pescado de Fischer… se come a Fritz?"],
    ["f", "Frau Beck", "Fast. Aber jetzt ist es ein Horrorfilm.", "Casi. Pero ahora es una película de terror."],
    ["m", "Pablo", "Mir gefällt meine Version besser.", "A mí me gusta más mi versión."],
  ], [
    ch("¿Qué pasa en la versión de Pablo?", ["El pescado se come a Fritz", "Fritz pesca más", "Fritz duerme", "No hay pescado"], "«Fischers Fisch … frisst Fritz?»"),
    ch("¿Cómo lo toma la profesora?", ["Con humor", "Con enojo", "Lo aplaza", "No lo oye"], "«jetzt ist es ein Horrorfilm»"),
    tf("Pablo repite el trabalenguas a la perfección.", false, "«Fast»"),
  ]),
  "roboter-b2": thema("palabras de los robots", "🔌", "Sumar palabras sobre máquinas que ayudan.", ["Estas palabras aparecen en manuales y debates."], ["Máquinas."], [
    w("die Fehlfunktion", "la falla de funcionamiento", "⚠️", "Die Fehlfunktion äußert sich durch lautes Singen.", "La falla de funcionamiento se manifiesta cantando fuerte."),
    w("die Fernsteuerung", "el control remoto", "🎮", "Die Fernsteuerung reagiert leider auch auf den Nachbarn.", "El control remoto, por desgracia, también le responde al vecino."),
    w("der Pflegeroboter", "el robot cuidador", "🩺", "Der Pflegeroboter kennt alle Geburtstage der Station.", "El robot cuidador sabe todos los cumpleaños del piso."),
  ], [
    cz("Die ___ äußert sich durch lautes Singen.", "La falla de funcionamiento se manifiesta cantando fuerte.", ["Fehlfunktion", "Produktion", "Fehlermeldung", "Veranstaltung"], "Fehlfunktion", "Algo no anda como debe."),
    cz("Die ___ reagiert leider auch auf den Nachbarn.", "El control remoto, por desgracia, también le responde al vecino.", ["Fernsteuerung", "Steuererklärung", "Fernbeziehung", "Verteuerung"], "Fernsteuerung", "Se maneja a distancia."),
    { kind: "build", es: "El robot cuidador sabe todos los cumpleaños del piso", answer: "Der Pflegeroboter kennt alle Geburtstage der Station", extra: ["weiß", "den", "aller"] },
    { kind: "write", es: "Decí que la falla de funcionamiento se manifiesta cantando fuerte.", references: ["Die Fehlfunktion äußert sich durch lautes Singen", "Durch lautes Singen äußert sich die Fehlfunktion"] },
    { kind: "dictation", de: "Die Fernsteuerung reagiert leider auch auf den Nachbarn", es: "El control remoto, por desgracia, también le responde al vecino" },
  ], "Servicio técnico", "Un cliente llama por su robot", [
    ["f", "Frau Aydin", "Kundendienst, guten Tag. Welche Fehlfunktion hat Ihr Roboter?", "Atención al cliente, buen día. ¿Qué falla tiene su robot?"],
    ["m", "Jan", "Er putzt nicht mehr. Er sitzt nur auf dem Sofa.", "Ya no limpia. Solo está sentado en el sillón."],
    ["f", "Frau Aydin", "Seit wann?", "¿Desde cuándo?"],
    ["m", "Jan", "Seit er eine Woche mit mir allein war.", "Desde que pasó una semana solo conmigo."],
    ["f", "Frau Aydin", "Dann ist er nicht kaputt. Er lernt.", "Entonces no está roto. Aprende."],
  ], [
    ch("¿Qué hace el robot?", ["Está sentado en el sillón", "Canta", "Rompe cosas", "Se escapa"], "«Er sitzt nur auf dem Sofa»"),
    ch("¿Qué insinúa Frau Aydin?", ["Que imita a Jan", "Que está viejo", "Que falta batería", "Que hay que cambiarlo"], "«Er lernt»"),
    tf("El robot está roto.", false, "«Dann ist er nicht kaputt»"),
  ]),
};

const F = {
  "vertrauen-b2": { prompt: "¿Se puede recuperar la confianza después de una mentira? Escribí tu opinión con un ejemplo: qué pasó, qué hizo cada uno, qué condiciones pondrías y cuándo ya no alcanza.", focus: ["sich verlassen auf", "Wer …, …", "eine letzte Chance geben"], minSentences: 7 },
  "abschied-b2": { prompt: "Escribí un discurso de despedida para alguien que se va (un colega, una amiga, un vecino): una anécdota, qué van a extrañar, un deseo y una frase final.", focus: ["Es fällt mir / uns schwer, … zu …", "Wir werden … vermissen", "Jeder Abschied … / in Verbindung bleiben"], minSentences: 7 },
  "mehrsprachig-b2": { prompt: "¿Cómo cambia una persona cuando habla otro idioma? Escribí sobre tu experiencia con el alemán: un error gracioso, una palabra intraducible y qué ganaste o perdiste.", focus: ["Je …, desto …", "Mir fällt … ein", "lassen sich (nicht) übersetzen"], minSentences: 7 },
  "roboter-b2": { prompt: "¿Deberían los robots cuidar a personas mayores? Escribí un comentario: dos ventajas, dos riesgos, quién es responsable y cuál es tu límite personal.", focus: ["jemandem etwas abnehmen", "Wer haftet, wenn …?", "ersetzt werden / kein … kann … ersetzen"], minSentences: 7 },
};

export const PACK_LEBEN_80: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
