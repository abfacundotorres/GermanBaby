// A2: fotos viejas, separar la basura, noche de juegos, corte de luz.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("fotos-a2", "Fotos viejas", "📷", "A2", "Describir fotos y hablar de cómo eran las personas.", [
    lesson("a2-fo-album", "¿Este sos vos?", "Decir quién está en la foto y cómo cambió.", "🖼️", [
      v("Auf diesem Foto bin ich sechs.", "En esta foto tengo seis años.", "👦", "Auf diesem Foto bin ich sechs. Das war mein erster Schultag.", "En esta foto tengo seis años. Fue mi primer día de escuela.", "«auf dem Foto», no «in»."),
      v("Früher hatte ich lange Haare.", "Antes tenía el pelo largo.", "💇", "Früher hatte ich lange Haare. Jetzt habe ich gar keine mehr.", "Antes tenía el pelo largo. Ahora ya no tengo nada."),
      v("Die Frau links ist meine Tante.", "La mujer de la izquierda es mi tía.", "👩", "Die Frau links ist meine Tante. Sie lebt heute in Spanien.", "La mujer de la izquierda es mi tía. Hoy vive en España."),
      v("Du siehst aus wie dein Vater!", "¡Sos igual a tu papá!", "👨‍👦", "Du siehst aus wie dein Vater! Nur ohne Bart.", "¡Sos igual a tu papá! Solo que sin barba."),
      v("Kannst du ein Foto von uns machen?", "¿Nos podés sacar una foto?", "📸", "Kannst du ein Foto von uns machen? Hier ist das Handy.", "¿Nos podés sacar una foto? Acá está el celular."),
      v("Wer hat dieses Bild gemacht?", "¿Quién sacó esta foto?", "❓", "Wer hat dieses Bild gemacht? Es ist ganz dunkel.", "¿Quién sacó esta foto? Está muy oscura."),
    ], [
      cz("___ diesem Foto bin ich sechs.", "En esta foto tengo seis años.", ["Auf", "In", "An", "Bei"], "Auf", "«auf dem Foto»."),
      cz("Früher ___ ich lange Haare.", "Antes tenía el pelo largo.", ["hatte", "habe", "war", "hat"], "hatte", "Präteritum de «haben»."),
      cz("Du siehst aus ___ dein Vater!", "¡Sos igual a tu papá!", ["wie", "als", "für", "mit"], "wie", "«aussehen wie» = parecerse a."),
      cz("Kannst du ein Foto ___ uns machen?", "¿Nos podés sacar una foto?", ["von", "für", "an", "aus"], "von", "«ein Foto von jemandem»."),
      { kind: "build", es: "La mujer de la izquierda es mi tía", answer: "Die Frau links ist meine Tante", extra: ["rechts", "mein", "Der"] },
      { kind: "write", es: "Decí que antes tenías el pelo largo.", references: ["Früher hatte ich lange Haare", "Ich hatte früher lange Haare"] },
      { kind: "dictation", de: "Auf diesem Foto bin ich sechs", es: "En esta foto tengo seis años" },
      { kind: "speak", de: "Du siehst aus wie dein Vater", es: "¡Sos igual a tu papá!" },
    ], "El álbum", "Una nieta y su abuelo", [
      ["f", "Lea", "Opa, wer ist der Mann mit den langen Haaren?", "Abuelo, ¿quién es el hombre de pelo largo?"],
      ["m", "Opa", "Das bin ich! Früher hatte ich lange Haare.", "¡Soy yo! Antes tenía el pelo largo."],
      ["f", "Lea", "Und die Frau links? Ist das Oma?", "¿Y la mujer de la izquierda? ¿Es la abuela?"],
      ["m", "Opa", "Nein, das ist … Zeig das Foto bitte nicht deiner Oma.", "No, es… Por favor, no le muestres la foto a tu abuela."],
    ], [
      ch("¿Quién es el hombre de pelo largo?", ["El abuelo", "El papá", "Un amigo", "Un cantante"], "«Das bin ich!»"),
      ch("¿Por qué no quiere mostrar la foto?", ["Hay otra mujer", "Está rota", "Es muy oscura", "La abuela está fea"], "La mujer de la izquierda no es la abuela."),
      tf("El abuelo todavía tiene el pelo largo.", false, "«Früher hatte ich lange Haare»"),
    ], ["Para describir: «links», «rechts», «in der Mitte», «im Hintergrund»."], []),
  ], "Sos un/a amigo/a alemán/a y mirás fotos viejas con el usuario. Tuteás (du). Le preguntás quién está en cada foto, cuántos años tenía y qué cambió.", "Zeig mal! Wer ist das auf dem Foto?", "¡A ver! ¿Quién está en la foto?"),

  unit("muelltrennung-a2", "¿En qué tacho va?", "♻️", "A2", "Separar la basura y entender las reglas del edificio.", [
    lesson("a2-mt-tonne", "La tapa azul", "Preguntar dónde va cada cosa.", "🗑️", [
      v("In welche Tonne kommt das?", "¿En qué tacho va esto?", "🗑️", "In welche Tonne kommt das? Ist das Papier oder Plastik?", "¿En qué tacho va esto? ¿Es papel o plástico?"),
      v("Papier kommt in die blaue Tonne.", "El papel va en el tacho azul.", "🔵", "Papier kommt in die blaue Tonne. Aber keine Pizzakartons!", "El papel va en el tacho azul. ¡Pero cajas de pizza no!"),
      v("Leere Flaschen bringe ich zum Container.", "Las botellas vacías las llevo al contenedor.", "🍾", "Leere Flaschen bringe ich zum Container. Aber nie am Sonntag.", "Las botellas vacías las llevo al contenedor. Pero nunca el domingo."),
      v("Auf dieser Flasche ist Pfand.", "Por esta botella devuelven plata.", "🪙", "Auf dieser Flasche ist Pfand. Wirf sie nicht weg!", "Por esta botella devuelven plata. ¡No la tires!", "«das Pfand»: depósito que te devuelven al traer el envase."),
      v("Der Müll wird morgen abgeholt.", "Mañana pasan a buscar la basura.", "🚛", "Der Müll wird morgen abgeholt. Stell die Tonne an die Straße.", "Mañana pasan a buscar la basura. Poné el tacho en la calle."),
      v("Wer ist heute mit dem Müll dran?", "¿A quién le toca hoy la basura?", "🙋", "Wer ist heute mit dem Müll dran? Ich war gestern dran.", "¿A quién le toca hoy la basura? Ayer me tocó a mí."),
    ], [
      cz("Papier kommt in ___ blaue Tonne.", "El papel va en el tacho azul.", ["die", "der", "den", "das"], "die", "Adónde: acusativo femenino."),
      cz("Der Müll ___ morgen abgeholt.", "Mañana pasan a buscar la basura.", ["wird", "werden", "ist", "hat"], "wird", "Pasiva, singular."),
      cz("Auf ___ Flasche ist Pfand.", "Por esta botella devuelven plata.", ["dieser", "diese", "diesen", "dieses"], "dieser", "«auf» + dativo femenino."),
      cz("Leere Flaschen bringe ich ___ Container.", "Las botellas vacías las llevo al contenedor.", ["zum", "zur", "ins", "am"], "zum", "«zu dem» = «zum»."),
      { kind: "build", es: "¿En qué tacho va esto?", answer: "In welche Tonne kommt das", extra: ["welcher", "geht", "Im"] },
      { kind: "write", es: "Preguntá a quién le toca hoy la basura.", references: ["Wer ist heute mit dem Müll dran", "Wer ist mit dem Müll dran"] },
      { kind: "dictation", de: "Der Müll wird morgen abgeholt", es: "Mañana pasan a buscar la basura" },
      { kind: "speak", de: "Papier kommt in die blaue Tonne", es: "El papel va en el tacho azul" },
    ], "Junto a los tachos", "Un vecino nuevo y una vecina con experiencia", [
      ["m", "Pablo", "Entschuldigung, in welche Tonne kommt das?", "Disculpe, ¿en qué tacho va esto?"],
      ["f", "Frau Lenz", "Zeigen Sie mal. Ein Teebeutel! Das ist kompliziert.", "A ver. ¡Un saquito de té! Es complicado."],
      ["m", "Pablo", "Kompliziert?", "¿Complicado?"],
      ["f", "Frau Lenz", "Der Tee kommt in die braune Tonne, das Papier in die blaue und das Metall in die gelbe.", "El té va en el tacho marrón, el papel en el azul y el metal en el amarillo."],
      ["m", "Pablo", "Ab morgen trinke ich Wasser.", "Desde mañana tomo agua."],
    ], [
      ch("¿Qué quiere tirar Pablo?", ["Un saquito de té", "Una botella", "Un diario", "Una caja"], "«Ein Teebeutel!»"),
      ch("¿En cuántos tachos lo repartiría Frau Lenz?", ["Tres", "Uno", "Dos", "Cuatro"], "Marrón, azul y amarillo."),
      tf("A Pablo el sistema le parece sencillo.", false, "«Ab morgen trinke ich Wasser»"),
    ], ["Los colores de los tachos cambian según la ciudad: fijate siempre en las etiquetas."], []),
  ], "Sos el/la encargado/a de un edificio alemán. Tratás de usted. Le explicás al usuario cómo se separa la basura y le preguntás dónde pondría distintas cosas.", "Moment, bitte! Was ist denn in dieser Tüte?", "¡Un momento, por favor! ¿Qué hay en esa bolsa?"),

  unit("spieleabend-a2", "Noche de juegos", "🎲", "A2", "Explicar reglas simples, festejar y perder con dignidad.", [
    lesson("a2-sp-regeln", "¡Hiciste trampa!", "Decir de quién es el turno y cómo se gana.", "🃏", [
      v("Wer fängt an?", "¿Quién empieza?", "🎲", "Wer fängt an? Der Jüngste!", "¿Quién empieza? ¡El más chico!"),
      v("Jetzt bist du dran.", "Ahora te toca a vos.", "👉", "Jetzt bist du dran. Nimm eine Karte.", "Ahora te toca a vos. Agarrá una carta."),
      v("Du musst zweimal würfeln.", "Tenés que tirar los dados dos veces.", "🎯", "Du musst zweimal würfeln. So sind die Regeln.", "Tenés que tirar los dados dos veces. Así son las reglas."),
      v("Wer zuerst keine Karten mehr hat, gewinnt.", "Gana quien se queda primero sin cartas.", "🏆", "Wer zuerst keine Karten mehr hat, gewinnt. Ganz einfach!", "Gana quien se queda primero sin cartas. ¡Muy fácil!"),
      v("Du hast geschummelt!", "¡Hiciste trampa!", "😠", "Du hast geschummelt! Ich habe es genau gesehen.", "¡Hiciste trampa! Lo vi clarito."),
      v("Ich verliere immer gegen meine Schwester.", "Siempre pierdo contra mi hermana.", "😩", "Ich verliere immer gegen meine Schwester. Sie ist acht.", "Siempre pierdo contra mi hermana. Tiene ocho años."),
    ], [
      cz("Jetzt ___ du dran.", "Ahora te toca a vos.", ["bist", "hast", "ist", "wirst"], "bist", "«dran sein» = ser el turno de."),
      cz("Wer fängt ___?", "¿Quién empieza?", ["an", "auf", "ab", "ein"], "an", "«anfangen»."),
      cz("Ich verliere immer ___ meine Schwester.", "Siempre pierdo contra mi hermana.", ["gegen", "für", "mit", "von"], "gegen", "Contra: «gegen» + acusativo."),
      cz("Du musst zweimal ___.", "Tenés que tirar los dados dos veces.", ["würfeln", "würfelt", "gewürfelt", "würfelst"], "würfeln", "Con «müssen», infinitivo sin «zu»."),
      { kind: "build", es: "Gana quien se queda primero sin cartas", answer: "Wer zuerst keine Karten mehr hat, gewinnt", extra: ["haben", "verliert", "nicht"] },
      { kind: "write", es: "Acusá a alguien de hacer trampa.", references: ["Du hast geschummelt", "Du schummelst"] },
      { kind: "dictation", de: "Jetzt bist du dran", es: "Ahora te toca a vos" },
      { kind: "speak", de: "Ich verliere immer gegen meine Schwester", es: "Siempre pierdo contra mi hermana" },
    ], "Una partida seria", "Una madre y su hijo", [
      ["m", "Tim", "Gewonnen! Schon wieder!", "¡Gané! ¡Otra vez!"],
      ["f", "Eva", "Du hast geschummelt! Unter deinem Stuhl liegen drei Karten.", "¡Hiciste trampa! Debajo de tu silla hay tres cartas."],
      ["m", "Tim", "Die sind gestern runtergefallen.", "Se cayeron ayer."],
      ["f", "Eva", "Gut, dann spielen wir noch einmal. Wer fängt an?", "Bueno, entonces jugamos otra vez. ¿Quién empieza?"],
      ["m", "Tim", "Der Gewinner!", "¡El ganador!"],
    ], [
      ch("¿Dónde están las cartas?", ["Debajo de la silla", "Sobre la mesa", "En el bolso", "En la cocina"], "«Unter deinem Stuhl»"),
      ch("¿Qué hacen después?", ["Juegan otra vez", "Se van a dormir", "Se pelean", "Comen"], "«dann spielen wir noch einmal»"),
      tf("Tim admite la trampa.", false, "«Die sind gestern runtergefallen»"),
    ], ["«Ich bin dran» = me toca a mí. «Wer ist dran?» = ¿a quién le toca?"], []),
  ], "Sos un/a amigo/a alemán/a que invita a una noche de juegos. Tuteás (du). Le explicás al usuario un juego simple, le preguntás si entendió y juegan charlando.", "Schön, dass du da bist! Kennst du dieses Spiel schon?", "¡Qué bueno que viniste! ¿Ya conocés este juego?"),

  unit("stromausfall-a2", "Se cortó la luz", "🕯️", "A2", "Reaccionar a un corte de luz y organizarse.", [
    lesson("a2-sa-dunkel", "A oscuras", "Preguntar qué pasa y pedir velas.", "🔦", [
      v("Plötzlich war alles dunkel.", "De golpe quedó todo a oscuras.", "🌑", "Plötzlich war alles dunkel. Ich stand gerade unter der Dusche.", "De golpe quedó todo a oscuras. Yo estaba justo en la ducha."),
      v("Haben Sie auch keinen Strom?", "¿Usted tampoco tiene luz?", "🔌", "Haben Sie auch keinen Strom? Oder ist das nur bei uns?", "¿Usted tampoco tiene luz? ¿O es solo en casa?"),
      v("Wo haben wir die Kerzen?", "¿Dónde tenemos las velas?", "🕯️", "Wo haben wir die Kerzen? Ich sehe nichts!", "¿Dónde tenemos las velas? ¡No veo nada!"),
      v("Mein Handy hat nur noch zehn Prozent.", "A mi celular le queda solo un diez por ciento.", "🔋", "Mein Handy hat nur noch zehn Prozent. Ich mache es aus.", "A mi celular le queda solo un diez por ciento. Lo apago."),
      v("Mach den Kühlschrank nicht auf!", "¡No abras la heladera!", "🧊", "Mach den Kühlschrank nicht auf! Sonst wird alles warm.", "¡No abras la heladera! Si no, se calienta todo."),
      v("Zum Glück ist das Licht wieder da.", "Por suerte volvió la luz.", "💡", "Zum Glück ist das Licht wieder da. Es hat drei Stunden gedauert.", "Por suerte volvió la luz. Duró tres horas."),
    ], [
      cz("Haben Sie auch ___ Strom?", "¿Usted tampoco tiene luz?", ["keinen", "kein", "keine", "nicht"], "keinen", "«der Strom», acusativo."),
      cz("Mach den Kühlschrank nicht ___!", "¡No abras la heladera!", ["auf", "aus", "an", "ab"], "auf", "«aufmachen» = abrir."),
      cz("Plötzlich ___ alles dunkel.", "De golpe quedó todo a oscuras.", ["war", "hatte", "wurden", "waren"], "war", "«alles» = singular."),
      cz("___ Glück ist das Licht wieder da.", "Por suerte volvió la luz.", ["Zum", "Zur", "Mit", "Am"], "Zum", "«zum Glück» = por suerte."),
      { kind: "build", es: "¿Dónde tenemos las velas?", answer: "Wo haben wir die Kerzen", extra: ["hat", "Wohin", "der"] },
      { kind: "write", es: "Decí que por suerte volvió la luz.", references: ["Zum Glück ist das Licht wieder da", "Zum Glück ist der Strom wieder da"] },
      { kind: "dictation", de: "Mach den Kühlschrank nicht auf", es: "¡No abras la heladera!" },
      { kind: "speak", de: "Haben Sie auch keinen Strom", es: "¿Usted tampoco tiene luz?" },
    ], "En la escalera", "Dos vecinos con linternas", [
      ["f", "Frau Aydin", "Herr Roth? Haben Sie auch keinen Strom?", "¿Señor Roth? ¿Usted tampoco tiene luz?"],
      ["m", "Herr Roth", "Nein, die ganze Straße ist dunkel. Haben Sie Kerzen?", "No, toda la calle está a oscuras. ¿Tiene velas?"],
      ["f", "Frau Aydin", "Ja, viele. Und Eis, das weg muss.", "Sí, muchas. Y helado que hay que terminar."],
      ["m", "Herr Roth", "Ich hole die Löffel!", "¡Busco las cucharas!"],
    ], [
      ch("¿Dónde falta la luz?", ["En toda la calle", "Solo en lo de Frau Aydin", "Solo en la escalera", "En toda la ciudad"], "«die ganze Straße ist dunkel»"),
      ch("¿Por qué hay que comer el helado?", ["Se va a derretir", "Está vencido", "Es de Herr Roth", "Hace frío"], "«Eis, das weg muss»"),
      tf("Frau Aydin no tiene velas.", false, "«Ja, viele»"),
    ], ["«aufmachen/zumachen» = abrir/cerrar; «anmachen/ausmachen» = prender/apagar."], []),
  ], "Sos un/a vecino/a alemán/a durante un corte de luz. Tratás de usted. Le preguntás al usuario si está bien, qué necesita y proponés esperar juntos.", "Hallo? Ist da jemand? Haben Sie auch keinen Strom?", "¿Hola? ¿Hay alguien? ¿Usted tampoco tiene luz?"),
];

const R: Record<string, Lesson> = {
  "fotos-a2": reading("Das Foto vom Strand", "Leer sobre una foto con una sorpresa.", [], [], "Zwei Kinder am Strand",
    ["Anna und Max sind seit fünf Jahren zusammen. Am Sonntag sehen sie alte Fotos an. Auf einem Foto ist Anna sechs. Sie steht am Strand und isst ein Eis. Früher hatte sie sehr lange Haare. «Du siehst aus wie deine Mutter», sagt Max.", "Dann sieht er das Bild noch einmal an. Links hinter Anna sitzt ein kleiner Junge im Sand. Er trägt einen blauen Hut und weint. «Moment», sagt Max, «das ist mein Hut!» Er ruft seine Mutter an. Ja, sie waren in dem Sommer auch dort. Und warum weint er? Seine Mutter lacht: «Ein Mädchen hat dein Eis genommen.»"],
    ["Anna y Max están juntos hace cinco años. El domingo miran fotos viejas. En una foto, Anna tiene seis años. Está en la playa y come un helado. Antes tenía el pelo muy largo. «Sos igual a tu mamá», dice Max.", "Entonces mira la foto otra vez. A la izquierda, detrás de Anna, hay un nene sentado en la arena. Tiene un sombrero azul y llora. «Un momento», dice Max, «¡ese es mi sombrero!». Llama a su mamá. Sí, ese verano ellos también estaban ahí. ¿Y por qué llora? Su mamá se ríe: «Una nena te sacó el helado»."],
    [ch("¿Qué edad tiene Anna en la foto?", ["Seis años", "Cinco años", "Dieciséis años", "Diez años"], "«Auf einem Foto ist Anna sechs»"),
     ch("¿Quién es el nene de la foto?", ["Max", "El hermano de Anna", "Un desconocido", "El papá de Anna"], "«das ist mein Hut!»"),
     ch("¿Por qué lloraba?", ["Una nena le sacó el helado", "Tenía frío", "Perdió el sombrero", "Se cayó"], "«Ein Mädchen hat dein Eis genommen»"),
     tf("Anna y Max están juntos hace cinco años.", true, "«seit fünf Jahren zusammen»"),
     tf("El sombrero es rojo.", false, "«einen blauen Hut»"),
     tf("Anna, probablemente, le sacó el helado a Max.", true, "En la foto ella come un helado y él llora.")]),
  "muelltrennung-a2": reading("Der Detektiv im Hof", "Leer sobre un misterio con la basura.", [], [], "Wer war das?",
    ["In der Gartenstraße sieben gibt es vier Tonnen und viele Regeln. Papier kommt in die blaue Tonne, das wissen alle. Aber jede Woche liegt dort eine Pizza. Herr Neumann ist böse. Er hängt einen Zettel auf: «Wer macht das?» Niemand antwortet.", "Also setzt sich Herr Neumann am Donnerstagabend ans Fenster. Um elf Uhr geht die Tür auf. Es ist seine Frau! Sie trägt einen Pizzakarton. «Du hast gesagt, wir kochen gesund», sagt sie am nächsten Morgen, «und deine Suppe schmeckt mir nicht.» Herr Neumann nimmt den Zettel wieder weg. Jetzt essen sie donnerstags zusammen Pizza. Der leere Karton kommt in die richtige Tonne."],
    ["En la Gartenstraße siete hay cuatro tachos y muchas reglas. El papel va en el tacho azul, eso lo saben todos. Pero todas las semanas hay ahí una pizza. El señor Neumann está enojado. Cuelga un papelito: «¿Quién hace esto?». Nadie contesta.", "Así que el señor Neumann se sienta el jueves a la noche junto a la ventana. A las once se abre la puerta. ¡Es su mujer! Lleva una caja de pizza. «Dijiste que cocinamos sano», dice ella a la mañana siguiente, «y tu sopa no me gusta». El señor Neumann saca el papelito. Ahora los jueves comen pizza juntos. La caja vacía va en el tacho correcto."],
    [ch("¿Qué aparece todas las semanas en el tacho azul?", ["Una pizza", "Una botella", "Ropa", "Un gato"], "«jede Woche liegt dort eine Pizza»"),
     ch("¿Quién era?", ["La mujer de Herr Neumann", "Un vecino joven", "Un perro", "El cartero"], "«Es ist seine Frau!»"),
     ch("¿Por qué comía pizza a escondidas?", ["No le gusta la sopa de su marido", "No tenía plata", "Trabajaba de noche", "Era su cumpleaños"], "«deine Suppe schmeckt mir nicht»"),
     tf("Alguien contesta el papelito.", false, "«Niemand antwortet»"),
     tf("Herr Neumann vigila un jueves.", true, "«am Donnerstagabend»"),
     tf("Al final se separan.", false, "«Jetzt essen sie donnerstags zusammen Pizza»")]),
  "spieleabend-a2": reading("Oma gewinnt", "Leer sobre una jugadora invencible.", [], [], "Karten bis Mitternacht",
    ["Jeden Freitag spielt die Familie Beck Karten. Oma ist einundachtzig und gewinnt immer. Wer zuerst keine Karten mehr hat, gewinnt, das ist die Regel. Bei Oma dauert das nur zehn Minuten. «Du hast geschummelt!», ruft Tim jede Woche. Oma lächelt nur und trinkt ihren Tee.", "Am letzten Freitag war Tim sehr müde. Seine Karten sind auf den Boden gefallen, und er ist unter den Tisch gekrochen. Dort hat er etwas gesehen: In Omas Schuhen waren sieben Karten! «Oma!», hat er gerufen. Alle waren ganz still. Oma ist rot geworden und hat gesagt: «Endlich! Ich warte seit elf Jahren.» Jetzt spielt sie ohne Schuhe. Sie gewinnt immer noch."],
    ["Todos los viernes, la familia Beck juega a las cartas. La abuela tiene ochenta y un años y gana siempre. Gana quien se queda primero sin cartas, esa es la regla. Con la abuela, eso tarda solo diez minutos. «¡Hiciste trampa!», grita Tim todas las semanas. La abuela solo sonríe y toma su té.", "El viernes pasado, Tim estaba muy cansado. Se le cayeron las cartas al piso y se metió debajo de la mesa. Ahí vio algo: ¡en los zapatos de la abuela había siete cartas! «¡Abuela!», gritó. Todos se quedaron callados. La abuela se puso colorada y dijo: «¡Por fin! Espero hace once años». Ahora juega sin zapatos. Sigue ganando."],
    [ch("¿Dónde escondía las cartas la abuela?", ["En los zapatos", "En el té", "En el pelo", "Debajo del plato"], "«In Omas Schuhen waren sieben Karten!»"),
     ch("¿Cómo lo descubre Tim?", ["Se mete debajo de la mesa", "Se lo cuentan", "Mira un video", "Ella lo confiesa sola"], "«unter den Tisch gekrochen»"),
     ch("¿Qué pasa desde entonces?", ["Juega sin zapatos y sigue ganando", "Ya no juega", "Pierde siempre", "Juega Tim solo"], "«Sie gewinnt immer noch»"),
     tf("Juegan los sábados.", false, "«Jeden Freitag»"),
     tf("La abuela esperaba que alguien la descubriera.", true, "«Endlich! Ich warte seit elf Jahren»"),
     tf("Gana quien junta más cartas.", false, "«Wer zuerst keine Karten mehr hat, gewinnt»")]),
  "stromausfall-a2": reading("Drei Stunden ohne Strom", "Leer sobre vecinos que se conocen a oscuras.", [], [], "Kerzen im Treppenhaus",
    ["Es war Dienstag, kurz nach acht. Plötzlich war alles dunkel. Lea stand in der Küche und suchte die Kerzen. Ihr Handy hatte nur noch zehn Prozent. Dann hat es geklingelt, nein, geklopft: Ohne Strom geht die Klingel nicht. Vor der Tür stand der Nachbar aus dem dritten Stock.", "«Haben Sie auch keinen Strom?», hat er gefragt. Bald saßen elf Leute im Treppenhaus. Jemand brachte Brot, jemand eine Gitarre. Frau Lenz hat das ganze Eis aus ihrem Kühlschrank geholt. Nach drei Stunden war das Licht wieder da. Alle haben «Oh» gesagt, und zwar nicht sehr froh. Jetzt machen sie jeden ersten Dienstag im Monat um acht das Licht aus."],
    ["Era martes, poco después de las ocho. De golpe quedó todo a oscuras. Lea estaba en la cocina y buscaba las velas. A su celular le quedaba solo un diez por ciento. Entonces tocaron el timbre; no, golpearon: sin luz, el timbre no anda. Delante de la puerta estaba el vecino del tercer piso.", "«¿Usted tampoco tiene luz?», preguntó. Pronto había once personas sentadas en la escalera. Alguien trajo pan, alguien una guitarra. La señora Lenz sacó todo el helado de su heladera. Después de tres horas volvió la luz. Todos dijeron «oh», y no muy contentos. Ahora, el primer martes de cada mes, a las ocho, apagan la luz."],
    [ch("¿Por qué golpean la puerta?", ["El timbre no anda sin luz", "Es muy tarde", "La puerta está rota", "Lea no escucha"], "«Ohne Strom geht die Klingel nicht»"),
     ch("¿Cuántas personas se juntan?", ["Once", "Tres", "Ocho", "Diez"], "«elf Leute im Treppenhaus»"),
     ch("¿Cómo reaccionan cuando vuelve la luz?", ["Con un poco de pena", "Con gritos de alegría", "Se van corriendo", "Se enojan entre ellos"], "«nicht sehr froh»"),
     tf("El corte duró tres horas.", true, "«Nach drei Stunden war das Licht wieder da»"),
     tf("Nunca más se juntaron.", false, "«jeden ersten Dienstag im Monat»"),
     tf("El celular de Lea tenía la batería llena.", false, "«nur noch zehn Prozent»")]),
};

const P: Record<string, Lesson> = {
  "fotos-a2": practice("fotos", "Repasar descripciones con situaciones nuevas.", [
    pcz("Wer ist der Mann ___ dem Bild?", "¿Quién es el hombre de la foto?", ["auf", "in", "an", "bei"], "auf", "«auf dem Bild»."),
    pcz("Als Kind ___ ich Angst vor Hunden.", "De chico les tenía miedo a los perros.", ["hatte", "war", "habe", "hat"], "hatte", "Präteritum."),
    pcz("Der Kuchen sieht aus ___ ein Auto.", "La torta parece un auto.", ["wie", "als", "für", "ob"], "wie", "«aussehen wie»."),
    qz("Querés una foto con tus amigos. ¿Qué le pedís a alguien?", ["Können Sie ein Foto von uns machen?", "Wer hat das Bild gemacht?", "Wie alt sind Sie hier?", "Ist das Ihre Tante?"], "Können Sie ein Foto von uns machen?", "Pedido cortés con «können Sie»."),
    { kind: "build", es: "¿Quién sacó esta foto?", answer: "Wer hat dieses Bild gemacht", extra: ["diese", "Wen", "machen"] },
    { kind: "write", es: "Decile a alguien que es igual a su papá.", references: ["Du siehst aus wie dein Vater", "Du siehst wie dein Vater aus"] },
    { kind: "dictation", de: "Die Frau links ist meine Tante", es: "La mujer de la izquierda es mi tía" },
    { kind: "speak", de: "Früher hatte ich lange Haare", es: "Antes tenía el pelo largo" },
  ], "Foto de turistas", "Un turista y una mujer en la calle", [
    ["m", "Jan", "Entschuldigung, können Sie ein Foto von uns machen?", "Disculpe, ¿nos puede sacar una foto?"],
    ["f", "Frau Beck", "Gern. Ein bisschen nach links, bitte. Noch ein bisschen.", "Con gusto. Un poquito a la izquierda, por favor. Un poquito más."],
    ["m", "Jan", "So? Sieht man jetzt die Kirche?", "¿Así? ¿Ahora se ve la iglesia?"],
    ["f", "Frau Beck", "Ja, sehr schön. Jetzt sieht man nur noch die Kirche.", "Sí, muy linda. Ahora se ve solo la iglesia."],
  ], [
    ch("¿Qué quiere Jan que se vea atrás?", ["La iglesia", "El mar", "La estación", "Un árbol"], "«Sieht man jetzt die Kirche?»"),
    ch("¿Cuál es el problema de la foto?", ["Ya no se los ve a ellos", "Está oscura", "La iglesia no entra", "El celular se apagó"], "«nur noch die Kirche»"),
    tf("Frau Beck se niega a sacar la foto.", false, "«Gern»"),
  ]),
  "muelltrennung-a2": practice("la basura", "Repasar el reciclaje con situaciones nuevas.", [
    pcz("Stell die Schuhe bitte in ___ Schrank.", "Poné los zapatos en el placard, por favor.", ["den", "dem", "der", "das"], "den", "Adónde: acusativo."),
    pcz("Die Briefe ___ um zehn gebracht.", "Las cartas las traen a las diez.", ["werden", "wird", "haben", "sind"], "werden", "Pasiva, plural."),
    pcz("Ich fahre am Samstag ___ meiner Oma.", "El sábado voy a lo de mi abuela.", ["zu", "nach", "in", "auf"], "zu", "Personas: «zu»."),
    qz("Encontrás una botella con «Pfand». ¿Qué hacés?", ["La llevo al supermercado y me devuelven plata", "La tiro al papel", "La dejo en la calle", "La lleno de agua de mar"], "La llevo al supermercado y me devuelven plata", "«Pfand» = depósito reembolsable."),
    { kind: "build", es: "Las botellas vacías las llevo al contenedor", answer: "Leere Flaschen bringe ich zum Container", extra: ["Volle", "zur", "bringt"] },
    { kind: "write", es: "Decí que mañana pasan a buscar la basura.", references: ["Der Müll wird morgen abgeholt", "Morgen wird der Müll abgeholt"] },
    { kind: "dictation", de: "Wer ist heute mit dem Müll dran", es: "¿A quién le toca hoy la basura?" },
    { kind: "speak", de: "Auf dieser Flasche ist Pfand", es: "Por esta botella devuelven plata" },
  ], "Compañeros de piso", "Dos estudiantes en la cocina", [
    ["f", "Lea", "Wer ist heute mit dem Müll dran?", "¿A quién le toca hoy la basura?"],
    ["m", "Tom", "Du. Ich war gestern dran.", "A vos. A mí me tocó ayer."],
    ["f", "Lea", "Aber der Müll von gestern steht noch hier!", "¡Pero la basura de ayer todavía está acá!"],
    ["m", "Tom", "Ja, deshalb ist es heute deiner.", "Sí, por eso hoy es tuya."],
  ], [
    ch("¿Quién tenía que bajar la basura ayer?", ["Tom", "Lea", "Otro vecino", "Nadie"], "«Ich war gestern dran»"),
    ch("¿Qué pasó con esa basura?", ["Sigue en la cocina", "Se la llevaron", "Está en la calle", "La comió el perro"], "«steht noch hier!»"),
    tf("Tom cumplió con su turno.", false, "La basura de ayer sigue ahí."),
  ]),
  "spieleabend-a2": practice("juegos", "Repasar turnos y reglas con situaciones nuevas.", [
    pcz("Wer ___ jetzt dran?", "¿A quién le toca ahora?", ["ist", "hat", "sind", "wird"], "ist", "«dran sein»."),
    pcz("Wir spielen heute ___ Köln.", "Hoy jugamos contra Colonia.", ["gegen", "für", "von", "an"], "gegen", "Contra."),
    pcz("Der Film fängt gleich ___.", "La película ya empieza.", ["an", "auf", "ab", "ein"], "an", "«anfangen»."),
    qz("Alguien mira tus cartas a escondidas. ¿Qué le decís?", ["Du schummelst!", "Du bist dran!", "Du hast gewonnen!", "Du würfelst gut!"], "Du schummelst!", "«schummeln» = hacer trampa."),
    { kind: "build", es: "Tenés que tirar los dados dos veces", answer: "Du musst zweimal würfeln", extra: ["muss", "zwei", "gewürfelt"] },
    { kind: "write", es: "Decí que siempre perdés contra tu hermana.", references: ["Ich verliere immer gegen meine Schwester", "Gegen meine Schwester verliere ich immer"] },
    { kind: "dictation", de: "Wer zuerst keine Karten mehr hat, gewinnt", es: "Gana quien se queda primero sin cartas" },
    { kind: "speak", de: "Du hast geschummelt", es: "¡Hiciste trampa!" },
  ], "Reglas de la casa", "Dos amigos con un juego nuevo", [
    ["m", "Max", "Hast du die Regeln gelesen?", "¿Leíste las reglas?"],
    ["f", "Anna", "Ja. Du musst eine Sechs würfeln, dann darfst du anfangen.", "Sí. Tenés que sacar un seis; entonces podés empezar."],
    ["m", "Max", "Ich würfle seit zehn Minuten! Und du bist fast am Ziel.", "¡Hace diez minutos que tiro! Y vos ya casi llegás."],
    ["f", "Anna", "Ja, das Spiel ist wirklich toll.", "Sí, el juego es realmente genial."],
  ], [
    ch("¿Qué necesita Max para empezar?", ["Un seis", "Un uno", "Dos cartas", "Diez puntos"], "«eine Sechs würfeln»"),
    ch("¿Cómo va Anna?", ["Ya casi gana", "También espera", "Perdió", "Se aburre"], "«du bist fast am Ziel»"),
    tf("Max ya sacó un seis.", false, "«Ich würfle seit zehn Minuten!»"),
  ]),
  "stromausfall-a2": practice("cortes de luz", "Repasar qué hacer a oscuras con situaciones nuevas.", [
    pcz("Kannst du bitte das Fenster ___machen? Es ist heiß.", "¿Podés abrir la ventana? Hace calor.", ["auf", "aus", "zu", "ab"], "auf", "«aufmachen» = abrir."),
    pcz("Ich habe ___ Hunger mehr.", "Ya no tengo hambre.", ["keinen", "kein", "keine", "nicht"], "keinen", "«der Hunger», acusativo."),
    pcz("___ Glück hat niemand etwas gesehen.", "Por suerte nadie vio nada.", ["Zum", "Zur", "Mit", "Am"], "Zum", "«zum Glück»."),
    qz("Se corta la luz. ¿Qué NO conviene hacer?", ["Den Kühlschrank aufmachen", "Kerzen suchen", "Den Nachbarn fragen", "Das Handy ausmachen"], "Den Kühlschrank aufmachen", "La comida se calienta."),
    { kind: "build", es: "A mi celular le queda solo un diez por ciento", answer: "Mein Handy hat nur noch zehn Prozent", extra: ["Meine", "schon", "haben"] },
    { kind: "write", es: "Decí que de golpe quedó todo a oscuras.", references: ["Plötzlich war alles dunkel", "Auf einmal war alles dunkel"] },
    { kind: "dictation", de: "Wo haben wir die Kerzen", es: "¿Dónde tenemos las velas?" },
    { kind: "speak", de: "Zum Glück ist das Licht wieder da", es: "Por suerte volvió la luz" },
  ], "En el ascensor", "Dos personas encerradas", [
    ["m", "Herr Said", "Plötzlich war alles dunkel. Haben Sie Angst?", "De golpe quedó todo a oscuras. ¿Tiene miedo?"],
    ["f", "Frau Lenz", "Nein, aber Hunger. Was ist in Ihrer Tasche?", "No, pero sí hambre. ¿Qué hay en su bolso?"],
    ["m", "Herr Said", "Der Geburtstagskuchen für meine Frau.", "La torta de cumpleaños para mi mujer."],
    ["f", "Frau Lenz", "Sie versteht das sicher. Haben Sie auch Kerzen?", "Seguro que lo entiende. ¿También tiene velas?"],
  ], [
    ch("¿Qué lleva Herr Said?", ["Una torta", "Una linterna", "Flores", "Vino"], "«Der Geburtstagskuchen für meine Frau»"),
    ch("¿Qué propone Frau Lenz, sin decirlo?", ["Comerse la torta", "Gritar", "Dormir", "Llamar a la mujer"], "«Sie versteht das sicher»"),
    tf("Frau Lenz tiene mucho miedo.", false, "«Nein, aber Hunger»"),
  ]),
};

const L: Record<string, Lesson> = {
  "fotos-a2": listening("un álbum familiar", "Seguir una charla larga sobre fotos.", "En el living", "Una abuela y su nieto", [
    ["m", "Tim", "Oma, zeigst du mir dein altes Fotoalbum?", "Abuela, ¿me mostrás tu álbum viejo?"],
    ["f", "Oma", "Gern. Hier, auf diesem Foto bin ich neunzehn.", "Con gusto. Acá, en esta foto tengo diecinueve."],
    ["m", "Tim", "Du hattest ja ein Motorrad!", "¡Tenías una moto!"],
    ["f", "Oma", "Ja, ein rotes. Mein Vater war sehr böse.", "Sí, una roja. Mi papá estaba muy enojado."],
    ["m", "Tim", "Und wer ist der Mann rechts?", "¿Y quién es el hombre de la derecha?"],
    ["f", "Oma", "Das ist dein Opa. Wir haben uns an dem Tag kennengelernt.", "Es tu abuelo. Nos conocimos ese día."],
    ["m", "Tim", "Er sieht aber nicht froh aus.", "Pero no se lo ve contento."],
    ["f", "Oma", "Ich bin ihm gerade über den Fuß gefahren.", "Es que le acababa de pasar por arriba del pie."],
    ["m", "Tim", "Und wer hat dieses Bild gemacht?", "¿Y quién sacó esta foto?"],
    ["f", "Oma", "Sein Bruder. Er hat sehr gelacht.", "Su hermano. Se rió mucho."],
    ["m", "Tim", "Hast du das Motorrad noch?", "¿Todavía tenés la moto?"],
    ["f", "Oma", "Es steht in der Garage. Aber sag das nicht deiner Mutter.", "Está en el garaje. Pero no se lo digas a tu mamá."],
  ], [
    ch("¿Cuántos años tiene la abuela en la foto?", ["Diecinueve", "Noventa", "Dieciséis", "Veintinueve"], "«bin ich neunzehn»"),
    ch("¿De qué color era la moto?", ["Roja", "Negra", "Azul", "Blanca"], "«ein rotes»"),
    ch("¿Por qué el abuelo no está contento?", ["Le pasó la moto por el pie", "Llovía", "No le gustan las fotos", "Perdió algo"], "«über den Fuß gefahren»"),
    ch("¿Quién sacó la foto?", ["El hermano del abuelo", "El papá de la abuela", "Un turista", "Tim"], "«Sein Bruder»"),
    tf("Ese día se conocieron los abuelos.", true, "«an dem Tag kennengelernt»"),
    tf("La abuela vendió la moto.", false, "«Es steht in der Garage»"),
  ]),
  "muelltrennung-a2": listening("las reglas del edificio", "Seguir una explicación larga sobre la basura.", "En el patio del edificio", "Un encargado y una inquilina nueva", [
    ["m", "Herr Neumann", "Guten Tag! Sie sind neu hier, oder?", "¡Buen día! Usted es nueva acá, ¿no?"],
    ["f", "Eva", "Ja, seit gestern. In welche Tonne kommt das hier?", "Sí, desde ayer. ¿En qué tacho va esto?"],
    ["m", "Herr Neumann", "Eine Zeitung? Papier kommt in die blaue Tonne.", "¿Un diario? El papel va en el tacho azul."],
    ["f", "Eva", "Und die Bananenschale?", "¿Y la cáscara de banana?"],
    ["m", "Herr Neumann", "In die braune. Aber ohne Plastiktüte, bitte!", "En el marrón. ¡Pero sin bolsa de plástico, por favor!"],
    ["f", "Eva", "Wohin bringe ich die leeren Flaschen?", "¿Adónde llevo las botellas vacías?"],
    ["m", "Herr Neumann", "Zum Container an der Ecke. Aber nicht nach acht Uhr abends.", "Al contenedor de la esquina. Pero no después de las ocho de la noche."],
    ["f", "Eva", "Warum nicht?", "¿Por qué no?"],
    ["m", "Herr Neumann", "Das ist zu laut. Frau Beck schläft dann schon.", "Hace mucho ruido. La señora Beck a esa hora ya duerme."],
    ["f", "Eva", "Verstehe. Und wann wird der Müll abgeholt?", "Entiendo. ¿Y cuándo pasan a buscar la basura?"],
    ["m", "Herr Neumann", "Montags um sechs. Ich habe alles aufgeschrieben, hier sind zwölf Seiten.", "Los lunes a las seis. Anoté todo, acá hay doce páginas."],
    ["f", "Eva", "Danke. Und in welche Tonne kommen die danach?", "Gracias. ¿Y esas en qué tacho van después?"],
  ], [
    ch("¿Dónde va la cáscara de banana?", ["En el tacho marrón", "En el azul", "En el amarillo", "En el contenedor"], "«In die braune»"),
    ch("¿Por qué no se pueden tirar botellas a la noche?", ["Hace ruido", "Está cerrado", "Es peligroso", "Está oscuro"], "«Das ist zu laut»"),
    ch("¿Cuándo pasan a buscar la basura?", ["Los lunes a las seis", "Los martes a las ocho", "Los viernes", "Todos los días"], "«Montags um sechs»"),
    ch("¿Cuántas páginas tienen las reglas?", ["Doce", "Dos", "Veinte", "Seis"], "«zwölf Seiten»"),
    tf("Eva vive ahí hace un año.", false, "«seit gestern»"),
    tf("El contenedor está en la esquina.", true, "«an der Ecke»"),
  ]),
  "spieleabend-a2": listening("una partida entre amigos", "Seguir una noche de juegos larga.", "En la mesa del living", "Dos amigos juegan", [
    ["f", "Lea", "Also, das Spiel ist ganz einfach. Jeder bekommt sieben Karten.", "Bueno, el juego es muy fácil. Cada uno recibe siete cartas."],
    ["m", "Jan", "Gut. Und wer fängt an?", "Bien. ¿Y quién empieza?"],
    ["f", "Lea", "Der Jüngste. Also ich.", "El más joven. O sea, yo."],
    ["m", "Jan", "Du bist nur drei Tage jünger!", "¡Sos solo tres días más joven!"],
    ["f", "Lea", "Das reicht. Wer zuerst keine Karten mehr hat, gewinnt.", "Alcanza. Gana quien se queda primero sin cartas."],
    ["m", "Jan", "Darf ich eine Karte tauschen?", "¿Puedo cambiar una carta?"],
    ["f", "Lea", "Nur, wenn du eine rote hast.", "Solo si tenés una roja."],
    ["m", "Jan", "Das hast du vorhin nicht gesagt!", "¡Eso no lo dijiste antes!"],
    ["f", "Lea", "Doch, bestimmt. Jetzt bist du dran.", "Sí, seguro que sí. Ahora te toca a vos."],
    ["m", "Jan", "Hier, eine Neun. Warum lachst du?", "Acá, un nueve. ¿Por qué te reís?"],
    ["f", "Lea", "Bei einer Neun musst du fünf neue Karten nehmen.", "Con un nueve tenés que agarrar cinco cartas nuevas."],
    ["m", "Jan", "Diese Regel hast du gerade erfunden!", "¡Esa regla la acabás de inventar!"],
  ], [
    ch("¿Cuántas cartas recibe cada uno?", ["Siete", "Cinco", "Nueve", "Tres"], "«sieben Karten»"),
    ch("¿Por qué empieza Lea?", ["Es más joven", "Ganó antes", "Es su casa", "Sacó un nueve"], "«Der Jüngste. Also ich»"),
    ch("¿Cuántos días es más joven Lea?", ["Tres", "Siete", "Uno", "Cinco"], "«nur drei Tage jünger»"),
    ch("¿Qué sospecha Jan al final?", ["Que Lea inventa las reglas", "Que faltan cartas", "Que el juego es viejo", "Que Lea tiene sueño"], "«hast du gerade erfunden!»"),
    tf("Gana quien se queda primero sin cartas.", true, "«Wer zuerst keine Karten mehr hat, gewinnt»"),
    tf("Con un nueve, Jan gana la partida.", false, "«fünf neue Karten nehmen»"),
  ]),
  "stromausfall-a2": listening("una llamada a la empresa de luz", "Seguir una llamada larga durante un corte.", "Por teléfono", "Una empleada y un cliente", [
    ["f", "Anna", "Stadtwerke, guten Abend!", "Servicios de la ciudad, ¡buenas noches!"],
    ["m", "Max", "Guten Abend, wir haben seit einer Stunde keinen Strom.", "Buenas noches, hace una hora que no tenemos luz."],
    ["f", "Anna", "In welcher Straße wohnen Sie?", "¿En qué calle vive?"],
    ["m", "Max", "In der Schulstraße, Nummer fünfzehn.", "En la Schulstraße, número quince."],
    ["f", "Anna", "Haben Ihre Nachbarn auch keinen Strom?", "¿Sus vecinos tampoco tienen luz?"],
    ["m", "Max", "Nein, die ganze Straße ist dunkel.", "No, toda la calle está a oscuras."],
    ["f", "Anna", "Danke. Wir arbeiten schon daran. Es dauert ungefähr zwei Stunden.", "Gracias. Ya estamos trabajando en eso. Tarda unas dos horas."],
    ["m", "Max", "Zwei Stunden? Mein Handy hat nur noch zehn Prozent!", "¿Dos horas? ¡A mi celular le queda solo un diez por ciento!"],
    ["f", "Anna", "Dann machen Sie es besser aus. Haben Sie Kerzen?", "Entonces mejor apáguelo. ¿Tiene velas?"],
    ["m", "Max", "Ja. Aber was macht man denn so lange ohne Internet?", "Sí. Pero ¿qué hace uno tanto tiempo sin internet?"],
    ["f", "Anna", "Ist Ihre Frau zu Hause?", "¿Su mujer está en casa?"],
    ["m", "Max", "Ja. Oh, gute Idee. Ich frage sie, wie ihr Tag war.", "Sí. Ah, buena idea. Le pregunto cómo le fue hoy."],
  ], [
    ch("¿Desde cuándo no hay luz?", ["Desde hace una hora", "Desde hace dos horas", "Desde ayer", "Desde hace diez minutos"], "«seit einer Stunde»"),
    ch("¿En qué número vive Max?", ["Quince", "Cincuenta", "Cinco", "Diez"], "«Nummer fünfzehn»"),
    ch("¿Cuánto va a tardar la reparación?", ["Unas dos horas", "Diez minutos", "Un día", "Una hora"], "«ungefähr zwei Stunden»"),
    ch("¿Qué va a hacer Max?", ["Hablar con su mujer", "Dormir", "Salir a la calle", "Llamar a un amigo"], "«Ich frage sie, wie ihr Tag war»"),
    tf("Solo el departamento de Max está a oscuras.", false, "«die ganze Straße ist dunkel»"),
    tf("La empleada le aconseja apagar el celular.", true, "«Dann machen Sie es besser aus»"),
  ]),
};

const T: Record<string, Lesson> = {
  "fotos-a2": thema("palabras de fotos", "🖼️", "Sumar palabras sobre imágenes.", ["Estas palabras aparecen cuando mirás fotos."], ["Fotos."], [
    w("das Fotoalbum", "el álbum de fotos", "📔", "Das Fotoalbum liegt ganz oben im Schrank.", "El álbum de fotos está bien arriba en el placard."),
    w("der Bilderrahmen", "el portarretratos", "🖼️", "Der Bilderrahmen ist beim Umzug kaputtgegangen.", "El portarretratos se rompió en la mudanza."),
    w("das Selfie", "la selfie", "🤳", "Das Selfie ist leider unscharf.", "La selfie, lamentablemente, salió movida."),
  ], [
    cz("Der ___ ist beim Umzug kaputtgegangen.", "El portarretratos se rompió en la mudanza.", ["Bilderrahmen", "Bildschirm", "Regenschirm", "Rasen"], "Bilderrahmen", "«Bild» + «Rahmen» (marco)."),
    cz("Das ___ ist leider unscharf.", "La selfie, lamentablemente, salió movida.", ["Selfie", "Hemd", "Messer", "Handtuch"], "Selfie", "Una foto de uno mismo."),
    { kind: "build", es: "El álbum de fotos está bien arriba en el placard", answer: "Das Fotoalbum liegt ganz oben im Schrank", extra: ["unten", "legt", "Der"] },
    { kind: "write", es: "Decí que la selfie, lamentablemente, salió movida.", references: ["Das Selfie ist leider unscharf", "Leider ist das Selfie unscharf"] },
    { kind: "dictation", de: "Der Bilderrahmen ist beim Umzug kaputtgegangen", es: "El portarretratos se rompió en la mudanza" },
  ], "La selfie perfecta", "Dos amigos en la montaña", [
    ["m", "Tom", "Noch ein Selfie! Geh ein Stück zurück.", "¡Otra selfie! Andá un poco para atrás."],
    ["f", "Eva", "Tom, hinter mir ist nichts mehr.", "Tom, atrás mío ya no hay nada."],
    ["m", "Tom", "Doch, eine tolle Aussicht!", "¡Sí que hay, una vista genial!"],
    ["f", "Eva", "Dann tauschen wir den Platz.", "Entonces cambiemos de lugar."],
  ], [
    ch("¿Por qué Eva no retrocede?", ["Hay un precipicio", "Está cansada", "Hay gente", "Hace frío"], "«hinter mir ist nichts mehr»"),
    ch("¿Qué propone Eva?", ["Cambiar de lugar", "Volver a casa", "Sacar otra foto", "Llamar a un guía"], "«Dann tauschen wir den Platz»"),
    tf("Tom quiere sacar otra foto.", true, "«Noch ein Selfie!»"),
  ]),
  "muelltrennung-a2": thema("palabras de reciclaje", "♻️", "Sumar palabras sobre residuos.", ["Estas palabras aparecen en los tachos alemanes."], ["Residuos."], [
    w("der Biomüll", "los residuos orgánicos", "🍌", "Der Biomüll riecht im Sommer furchtbar.", "Los residuos orgánicos tienen un olor horrible en verano."),
    w("das Altpapier", "el papel usado", "📰", "Das Altpapier holen sie alle vier Wochen ab.", "El papel usado lo pasan a buscar cada cuatro semanas."),
    w("der Altglascontainer", "el contenedor de vidrio", "🍾", "Der Altglascontainer ist schon wieder voll.", "El contenedor de vidrio está lleno otra vez."),
  ], [
    cz("Der ___ riecht im Sommer furchtbar.", "Los residuos orgánicos tienen un olor horrible en verano.", ["Biomüll", "Biologe", "Balkon", "Bahnhof"], "Biomüll", "Restos de comida y plantas."),
    cz("Der ___ ist schon wieder voll.", "El contenedor de vidrio está lleno otra vez.", ["Altglascontainer", "Geldautomat", "Pfannkuchen", "Parkplatz"], "Altglascontainer", "Ahí tirás los frascos y botellas."),
    { kind: "build", es: "El papel usado lo pasan a buscar cada cuatro semanas", answer: "Das Altpapier holen sie alle vier Wochen ab", extra: ["an", "Woche", "jede"] },
    { kind: "write", es: "Decí que el contenedor de vidrio está lleno otra vez.", references: ["Der Altglascontainer ist schon wieder voll", "Der Altglascontainer ist wieder voll"] },
    { kind: "dictation", de: "Der Biomüll riecht im Sommer furchtbar", es: "Los residuos orgánicos tienen un olor horrible en verano" },
  ], "Un sábado junto al contenedor", "Una pareja con muchas botellas", [
    ["f", "Lea", "Der Altglascontainer ist schon wieder voll!", "¡El contenedor de vidrio está lleno otra vez!"],
    ["m", "Max", "Und wir haben neunzig Flaschen dabei.", "Y trajimos noventa botellas."],
    ["f", "Lea", "Warum sind es eigentlich so viele?", "¿Por qué son tantas, en realidad?"],
    ["m", "Max", "Weil der Container letzten Monat auch voll war.", "Porque el mes pasado el contenedor también estaba lleno."],
  ], [
    ch("¿Qué problema tienen?", ["El contenedor está lleno", "Olvidaron las botellas", "Es domingo", "Se rompió una botella"], "«Der Altglascontainer ist schon wieder voll!»"),
    ch("¿Cuántas botellas llevan?", ["Noventa", "Diecinueve", "Nueve", "Veinte"], "«neunzig Flaschen»"),
    tf("El mes pasado pudieron tirar todo.", false, "«letzten Monat auch voll»"),
  ]),
  "spieleabend-a2": thema("palabras de juegos", "🎲", "Sumar palabras sobre juegos de mesa.", ["Estas palabras aparecen en una noche de juegos."], ["Juegos."], [
    w("der Würfel", "el dado", "🎲", "Der Würfel ist unter das Sofa gerollt.", "El dado rodó debajo del sofá."),
    w("die Spielfigur", "la ficha (del juego)", "♟️", "Die Spielfigur darf drei Felder gehen.", "La ficha puede avanzar tres casilleros."),
    w("der Spielverderber", "el aguafiestas", "🥱", "Der Spielverderber geht schon um neun ins Bett.", "El aguafiestas se va a dormir ya a las nueve."),
  ], [
    cz("Der ___ ist unter das Sofa gerollt.", "El dado rodó debajo del sofá.", ["Würfel", "Löffel", "Schlüssel", "Vogel"], "Würfel", "Tiene seis caras."),
    cz("Die ___ darf drei Felder gehen.", "La ficha puede avanzar tres casilleros.", ["Spielfigur", "Spielkarte", "Haltestelle", "Hausnummer"], "Spielfigur", "Avanza por el tablero."),
    { kind: "build", es: "El aguafiestas se va a dormir ya a las nueve", answer: "Der Spielverderber geht schon um neun ins Bett", extra: ["im", "gehen", "an"] },
    { kind: "write", es: "Decí que el dado rodó debajo del sofá.", references: ["Der Würfel ist unter das Sofa gerollt", "Der Würfel ist unters Sofa gerollt"] },
    { kind: "dictation", de: "Die Spielfigur darf drei Felder gehen", es: "La ficha puede avanzar tres casilleros" },
  ], "Falta una ficha", "Dos hermanos y un juego viejo", [
    ["f", "Mia", "Hier fehlt eine Spielfigur.", "Acá falta una ficha."],
    ["m", "Tim", "Dann nehmen wir eine Erdnuss.", "Entonces usamos un maní."],
    ["f", "Mia", "Gut. Ich würfle … eine Fünf! Wo ist meine Erdnuss?", "Bien. Tiro… ¡un cinco! ¿Dónde está mi maní?"],
    ["m", "Tim", "Ich hatte Hunger. Du hast verloren.", "Tenía hambre. Perdiste."],
  ], [
    ch("¿Con qué reemplazan la ficha?", ["Con un maní", "Con un botón", "Con una moneda", "Con un dado"], "«eine Erdnuss»"),
    ch("¿Qué pasó con ella?", ["Tim se la comió", "Se perdió", "Rodó al piso", "La tiene Mia"], "«Ich hatte Hunger»"),
    tf("Mia sacó un cinco.", true, "«eine Fünf!»"),
  ]),
  "stromausfall-a2": thema("palabras para un corte de luz", "🔦", "Sumar palabras sobre electricidad.", ["Estas palabras aparecen cuando se corta la luz."], ["Electricidad."], [
    w("der Stromausfall", "el corte de luz", "🌃", "Der Stromausfall dauerte bis Mitternacht.", "El corte de luz duró hasta la medianoche."),
    w("das Streichholz", "el fósforo", "🔥", "Das Streichholz ist nass geworden.", "El fósforo se mojó."),
    w("der Lichtschalter", "el interruptor de la luz", "🎚️", "Der Lichtschalter ist neben der Tür.", "El interruptor de la luz está al lado de la puerta."),
  ], [
    cz("Der ___ dauerte bis Mitternacht.", "El corte de luz duró hasta la medianoche.", ["Stromausfall", "Ausflug", "Ausweis", "Auftrag"], "Stromausfall", "«Strom» + «ausfallen»."),
    cz("Der ___ ist neben der Tür.", "El interruptor de la luz está al lado de la puerta.", ["Lichtschalter", "Fahrkartenschalter", "Schlitten", "Schatten"], "Lichtschalter", "Con él prendés la luz."),
    { kind: "build", es: "El fósforo se mojó", answer: "Das Streichholz ist nass geworden", extra: ["hat", "trocken", "wird"] },
    { kind: "write", es: "Decí que el interruptor está al lado de la puerta.", references: ["Der Lichtschalter ist neben der Tür", "Der Lichtschalter ist direkt neben der Tür"] },
    { kind: "dictation", de: "Der Stromausfall dauerte bis Mitternacht", es: "El corte de luz duró hasta la medianoche" },
  ], "Falsa alarma", "Una pareja llega a casa", [
    ["m", "Jan", "Schon wieder ein Stromausfall! Alles ist dunkel.", "¡Otra vez un corte de luz! Está todo a oscuras."],
    ["f", "Anna", "Hast du den Lichtschalter gedrückt?", "¿Apretaste el interruptor?"],
    ["m", "Jan", "Welchen Lichtschalter?", "¿Qué interruptor?"],
    ["f", "Anna", "Den neben der Tür. Wir wohnen seit drei Jahren hier, Jan.", "El de al lado de la puerta. Vivimos acá hace tres años, Jan."],
  ], [
    ch("¿Hubo de verdad un corte de luz?", ["No, la luz estaba apagada", "Sí, en toda la ciudad", "Sí, en el edificio", "No se sabe"], "«Hast du den Lichtschalter gedrückt?»"),
    ch("¿Cuánto hace que viven ahí?", ["Tres años", "Tres meses", "Un año", "Trece años"], "«seit drei Jahren»"),
    tf("Jan sabe muy bien dónde está el interruptor.", false, "«Welchen Lichtschalter?»"),
  ]),
};

const F = {
  "fotos-a2": { prompt: "Elegí una foto vieja tuya y describila: quién está, dónde es, cuántos años tenías y qué era distinto.", focus: ["Auf diesem Foto bin ich …", "links / rechts / in der Mitte …", "Früher hatte ich …"], minSentences: 4 },
  "muelltrennung-a2": { prompt: "Un amigo se muda a tu edificio. Escribile cómo se separa la basura: qué va dónde, qué día pasan y una cosa que no hay que hacer.", focus: ["… kommt in die … Tonne", "Der Müll wird … abgeholt", "Bitte … nicht …"], minSentences: 4 },
  "spieleabend-a2": { prompt: "Explicá las reglas de un juego que te guste: cuántos juegan, quién empieza, qué hay que hacer y cómo se gana.", focus: ["Jeder bekommt …", "Wer …, fängt an / … ist dran", "Wer zuerst …, gewinnt"], minSentences: 4 },
  "stromausfall-a2": { prompt: "Contá un corte de luz (real o inventado): cuándo fue, qué estabas haciendo, qué hiciste y cuánto duró.", focus: ["Plötzlich war …", "Ich habe … gesucht", "Zum Glück … / Es hat … gedauert"], minSentences: 4 },
};

export const PACK_LEBEN_62: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
