// B1: la infancia, ropa usada, en la comisaría, un bebé en casa.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("kindheit-b1", "Cuando era chico", "🪁", "B1", "Contar recuerdos de infancia, juegos y prohibiciones.", [
    lesson("b1-ki-damals", "Hasta que se hacía de noche", "Hablar de lo que hacías y de lo que no te dejaban.", "🌳", [
      v("Als Kind durfte ich nie lange aufbleiben.", "De chico nunca me dejaban quedarme despierto hasta tarde.", "🌜", "Als Kind durfte ich nie lange aufbleiben. Um acht war das Licht aus.", "De chico nunca me dejaban quedarme despierto hasta tarde. A las ocho se apagaba la luz."),
      v("Wir haben draußen gespielt, bis es dunkel wurde.", "Jugábamos afuera hasta que se hacía de noche.", "🌇", "Wir haben draußen gespielt, bis es dunkel wurde. Niemand hatte ein Handy.", "Jugábamos afuera hasta que se hacía de noche. Nadie tenía celular."),
      v("Jedes Mal, wenn ich krank war, kochte Oma Suppe.", "Cada vez que estaba enfermo, la abuela hacía sopa.", "🍲", "Jedes Mal, wenn ich krank war, kochte Oma Suppe. Manchmal war ich gar nicht krank.", "Cada vez que estaba enfermo, la abuela hacía sopa. A veces ni estaba enfermo.", "Repetido en el pasado: «wenn»; una sola vez: «als»."),
      v("Ich wollte unbedingt Astronaut werden.", "Quería ser astronauta a toda costa.", "🚀", "Ich wollte unbedingt Astronaut werden. Leider wird mir im Bus schlecht.", "Quería ser astronauta a toda costa. Lamentablemente, me mareo en el colectivo."),
      v("Mein Bruder hat mir immer alles weggenommen.", "Mi hermano siempre me sacaba todo.", "😤", "Mein Bruder hat mir immer alles weggenommen. Heute leiht er sich mein Auto.", "Mi hermano siempre me sacaba todo. Hoy me pide prestado el auto."),
      v("Daran erinnere ich mich, als wäre es gestern gewesen.", "De eso me acuerdo como si hubiera sido ayer.", "💭", "Daran erinnere ich mich, als wäre es gestern gewesen. Es roch nach Regen.", "De eso me acuerdo como si hubiera sido ayer. Había olor a lluvia."),
    ], [
      cz("Jedes Mal, ___ ich krank war, kochte Oma Suppe.", "Cada vez que estaba enfermo, la abuela hacía sopa.", ["wenn", "als", "ob", "wann"], "wenn", "Pasado repetido: «wenn»."),
      cz("Als Kind ___ ich nie lange aufbleiben.", "De chico nunca me dejaban quedarme despierto hasta tarde.", ["durfte", "darf", "dürfte", "dürfen"], "durfte", "Präteritum de «dürfen»."),
      cz("Wir haben draußen gespielt, ___ es dunkel wurde.", "Jugábamos afuera hasta que se hacía de noche.", ["bis", "seit", "bevor", "damit"], "bis", "«bis» = hasta que."),
      cz("Mein Bruder hat ___ immer alles weggenommen.", "Mi hermano siempre me sacaba todo.", ["mir", "mich", "ich", "mein"], "mir", "A quién: dativo."),
      { kind: "build", es: "Quería ser astronauta a toda costa", answer: "Ich wollte unbedingt Astronaut werden", extra: ["will", "ein", "sein"] },
      { kind: "write", es: "Decí que jugaban afuera hasta que se hacía de noche.", references: ["Wir haben draußen gespielt, bis es dunkel wurde", "Wir spielten draußen, bis es dunkel wurde"] },
      { kind: "dictation", de: "Als Kind durfte ich nie lange aufbleiben", es: "De chico nunca me dejaban quedarme despierto hasta tarde" },
      { kind: "speak", de: "Jedes Mal, wenn ich krank war, kochte Oma Suppe", es: "Cada vez que estaba enfermo, la abuela hacía sopa" },
    ], "Fiebre los lunes", "Un nieto grande y su abuela", [
      ["f", "Oma", "Als Kind warst du sehr oft krank. Immer montags.", "De chico estabas enfermo muy seguido. Siempre los lunes."],
      ["m", "Max", "Jedes Mal, wenn ich krank war, hast du Suppe gekocht.", "Cada vez que estaba enfermo, hacías sopa."],
      ["f", "Oma", "Montags war auch Mathematik, oder?", "Los lunes también había matemática, ¿no?"],
      ["m", "Max", "Oma! Du hast es die ganze Zeit gewusst?", "¡Abuela! ¿Lo supiste todo el tiempo?"],
      ["f", "Oma", "Natürlich. Ich war auch froh über die Gesellschaft.", "Claro. Yo también estaba contenta con la compañía."],
    ], [
      ch("¿Por qué Max se enfermaba los lunes?", ["Para no ir a matemática", "Por la sopa del domingo", "Por el frío", "Por alergia"], "«Montags war auch Mathematik»"),
      ch("¿Por qué la abuela no dijo nada?", ["Le gustaba la compañía", "No se dio cuenta", "Tenía miedo", "Se olvidó"], "«Ich war auch froh über die Gesellschaft»"),
      tf("La abuela descubre la mentira recién ahora.", false, "«Du hast es die ganze Zeit gewusst?» – «Natürlich»"),
    ], ["«als» = una vez en el pasado («als ich sechs war»); «wenn» = cada vez que."], []),
  ], "Sos un/a amigo/a alemán/a y hablan de la infancia. Tuteás (du). Le preguntás al usuario a qué jugaba, qué le prohibían y qué quería ser de grande.", "Sag mal, was hast du als Kind am liebsten gespielt?", "Decime, ¿a qué te gustaba más jugar de chico/a?"),

  unit("secondhand-b1", "Ropa con historia", "🧥", "B1", "Comprar, vender y arreglar ropa usada.", [
    lesson("b1-se-laden", "Como nuevo", "Regatear, describir el estado y ofrecer algo.", "🏷️", [
      v("Die Jacke ist gebraucht, aber wie neu.", "La campera es usada, pero está como nueva.", "🧥", "Die Jacke ist gebraucht, aber wie neu. Es fehlt nur ein Knopf.", "La campera es usada, pero está como nueva. Solo le falta un botón."),
      v("Lässt sich am Preis noch etwas machen?", "¿Se puede hacer algo con el precio?", "💶", "Lässt sich am Preis noch etwas machen? Da ist ein kleiner Fleck.", "¿Se puede hacer algo con el precio? Ahí hay una manchita."),
      v("Ich werfe nichts weg, was man noch tragen kann.", "No tiro nada que todavía se pueda usar.", "♻️", "Ich werfe nichts weg, was man noch tragen kann. Mein Schrank ist deshalb voll.", "No tiro nada que todavía se pueda usar. Por eso mi placard está lleno.", "Después de «nichts/alles/etwas»: relativo «was»."),
      v("Diese Hose passt mir nicht mehr.", "Este pantalón ya no me entra.", "👖", "Diese Hose passt mir nicht mehr. Sie ist wohl kleiner geworden.", "Este pantalón ya no me entra. Se habrá achicado."),
      v("Das Loch kann man leicht nähen.", "El agujero se puede coser fácilmente.", "🪡", "Das Loch kann man leicht nähen. Gib mir fünf Minuten.", "El agujero se puede coser fácilmente. Dame cinco minutos."),
      v("Der Mantel gehörte früher einer Sängerin.", "El tapado era antes de una cantante.", "🎤", "Der Mantel gehörte früher einer Sängerin. In der Tasche lag noch ein Brief.", "El tapado era antes de una cantante. En el bolsillo todavía había una carta."),
    ], [
      cz("Ich werfe nichts weg, ___ man noch tragen kann.", "No tiro nada que todavía se pueda usar.", ["was", "das", "dass", "den"], "was", "Después de «nichts»: «was»."),
      cz("Der Mantel gehörte früher ___ Sängerin.", "El tapado era antes de una cantante.", ["einer", "eine", "einem", "ein"], "einer", "«gehören» + dativo."),
      cz("Diese Hose passt ___ nicht mehr.", "Este pantalón ya no me entra.", ["mir", "mich", "ich", "mein"], "mir", "«passen» + dativo."),
      cz("Lässt sich ___ Preis noch etwas machen?", "¿Se puede hacer algo con el precio?", ["am", "im", "vom", "zum"], "am", "Fórmula para regatear."),
      { kind: "build", es: "La campera es usada, pero está como nueva", answer: "Die Jacke ist gebraucht, aber wie neu", extra: ["als", "alt", "braucht"] },
      { kind: "write", es: "Decí que este pantalón ya no te entra.", references: ["Diese Hose passt mir nicht mehr", "Die Hose passt mir nicht mehr"] },
      { kind: "dictation", de: "Das Loch kann man leicht nähen", es: "El agujero se puede coser fácilmente" },
      { kind: "speak", de: "Lässt sich am Preis noch etwas machen", es: "¿Se puede hacer algo con el precio?" },
    ], "Una campera conocida", "Una vendedora y un cliente", [
      ["m", "Tom", "Diese Jacke gefällt mir. Lässt sich am Preis noch etwas machen?", "Me gusta esta campera. ¿Se puede hacer algo con el precio?"],
      ["f", "Frau Aydin", "Sie ist gebraucht, aber wie neu. Dreißig Euro.", "Es usada, pero está como nueva. Treinta euros."],
      ["m", "Tom", "Innen steht ein Name: «Tom Keller». Das bin ja ich!", "Adentro hay un nombre: «Tom Keller». ¡Pero si soy yo!"],
      ["f", "Frau Aydin", "Ihre Frau hat sie gestern gebracht. Für Sie fünfundzwanzig.", "Su mujer la trajo ayer. Para usted, veinticinco."],
    ], [
      ch("¿De quién era la campera?", ["Del mismo Tom", "De una cantante", "De la vendedora", "De un amigo"], "«Das bin ja ich!»"),
      ch("¿Quién la llevó al negocio?", ["La mujer de Tom", "Tom", "Su mamá", "Un desconocido"], "«Ihre Frau hat sie gestern gebracht»"),
      tf("La vendedora se la devuelve gratis.", false, "«Für Sie fünfundzwanzig»"),
    ], ["«alles, was …», «nichts, was …», «etwas, was …»: con pronombres indefinidos, el relativo es «was»."], []),
  ], "Tenés un negocio de ropa usada en Alemania. Tratás de usted. Le preguntás al usuario qué busca o qué quiere vender, el estado de la prenda, y regatean el precio.", "Guten Tag! Möchten Sie etwas kaufen oder verkaufen?", "¡Buen día! ¿Quiere comprar o vender algo?"),

  unit("polizei-b1", "En la comisaría", "👮", "B1", "Denunciar un robo y describir a una persona.", [
    lesson("b1-po-anzeige", "Me robaron la bici", "Contar qué pasó, cuándo y cómo era el ladrón.", "📝", [
      v("Mir wurde das Fahrrad gestohlen.", "Me robaron la bicicleta.", "🚲", "Mir wurde das Fahrrad gestohlen. Es stand vor der Bibliothek.", "Me robaron la bicicleta. Estaba delante de la biblioteca."),
      v("Ich möchte einen Diebstahl anzeigen.", "Quiero denunciar un robo.", "📝", "Ich möchte einen Diebstahl anzeigen. Bin ich hier richtig?", "Quiero denunciar un robo. ¿Es acá?"),
      v("Können Sie den Mann beschreiben?", "¿Puede describir al hombre?", "🕵️", "Können Sie den Mann beschreiben? Jedes Detail hilft.", "¿Puede describir al hombre? Cada detalle ayuda."),
      v("Er war etwa dreißig und trug eine dunkle Mütze.", "Tenía unos treinta años y llevaba un gorro oscuro.", "🧢", "Er war etwa dreißig und trug eine dunkle Mütze. Das Gesicht habe ich nicht gesehen.", "Tenía unos treinta años y llevaba un gorro oscuro. La cara no se la vi."),
      v("Es muss zwischen acht und neun passiert sein.", "Tiene que haber pasado entre las ocho y las nueve.", "🕗", "Es muss zwischen acht und neun passiert sein. Vorher war noch alles da.", "Tiene que haber pasado entre las ocho y las nueve. Antes todavía estaba todo."),
      v("Bitte unterschreiben Sie das Protokoll.", "Firme el acta, por favor.", "✍️", "Bitte unterschreiben Sie das Protokoll. Lesen Sie es vorher genau durch.", "Firme el acta, por favor. Antes léala bien."),
    ], [
      cz("Mir ___ das Fahrrad gestohlen.", "Me robaron la bicicleta.", ["wurde", "wird", "hatte", "wollte"], "wurde", "Pasiva en pasado."),
      cz("Es ___ zwischen acht und neun passiert sein.", "Tiene que haber pasado entre las ocho y las nueve.", ["muss", "hat", "will", "ist"], "muss", "Suposición fuerte: «muss … passiert sein»."),
      cz("Er ___ eine dunkle Mütze.", "Llevaba un gorro oscuro.", ["trug", "trägst", "getragen", "tragen"], "trug", "Präteritum de «tragen»."),
      cz("Ich möchte ___ Diebstahl anzeigen.", "Quiero denunciar un robo.", ["einen", "ein", "einem", "eine"], "einen", "Acusativo masculino."),
      { kind: "build", es: "¿Puede describir al hombre?", answer: "Können Sie den Mann beschreiben", extra: ["dem", "schreiben", "Kann"] },
      { kind: "write", es: "Decí que te robaron la bicicleta.", references: ["Mir wurde das Fahrrad gestohlen", "Mein Fahrrad wurde gestohlen"] },
      { kind: "dictation", de: "Ich möchte einen Diebstahl anzeigen", es: "Quiero denunciar un robo" },
      { kind: "speak", de: "Es muss zwischen acht und neun passiert sein", es: "Tiene que haber pasado entre las ocho y las nueve" },
    ], "El ladrón del auto", "Una policía y un hombre preocupado", [
      ["m", "Herr Neumann", "Mir wurde das Auto gestohlen! Es stand in der Gartenstraße.", "¡Me robaron el auto! Estaba en la Gartenstraße."],
      ["f", "Frau Beck", "Wann ist das passiert?", "¿Cuándo pasó?"],
      ["m", "Herr Neumann", "Es muss zwischen acht und neun passiert sein.", "Tiene que haber pasado entre las ocho y las nueve."],
      ["f", "Frau Beck", "Donnerstags von acht bis zehn ist dort Parkverbot. Ihr Auto haben wir.", "Los jueves de ocho a diez está prohibido estacionar ahí. Su auto lo tenemos nosotros."],
    ], [
      ch("¿Qué pasó en realidad con el auto?", ["Se lo llevó la grúa por mal estacionado", "Lo robaron", "Lo usó su mujer", "Se olvidó dónde estaba"], "«Ihr Auto haben wir»"),
      ch("¿Cuándo está prohibido estacionar?", ["Los jueves de ocho a diez", "Todos los días", "Los martes", "De noche"], "«Donnerstags von acht bis zehn»"),
      tf("Un ladrón se llevó el auto.", false, "Lo tiene la policía."),
    ], ["«Mir wurde … gestohlen»: la víctima va en dativo y lo robado es el sujeto."], []),
  ], "Sos policía en una comisaría alemana. Tratás de usted. Al usuario le robaron algo; le preguntás qué, dónde, cuándo y cómo era el ladrón, y levantás el acta.", "Guten Tag. Was ist passiert?", "Buen día. ¿Qué pasó?"),

  unit("baby-b1", "Un bebé en casa", "👶", "B1", "Hablar de la llegada de un bebé, el cansancio y la ayuda.", [
    lesson("b1-ba-nacht", "Nadie duerme", "Contar cómo cambió la vida y repartir tareas.", "🍼", [
      v("Wir erwarten im Mai ein Kind.", "Esperamos un hijo para mayo.", "🤰", "Wir erwarten im Mai ein Kind. Meine Mutter weiß es noch nicht.", "Esperamos un hijo para mayo. Mi mamá todavía no lo sabe."),
      v("Das Baby kam zwei Wochen zu früh.", "El bebé llegó dos semanas antes.", "🗓️", "Das Baby kam zwei Wochen zu früh. Der Schrank war noch nicht fertig.", "El bebé llegó dos semanas antes. El placard todavía no estaba terminado."),
      v("Seit der Geburt haben wir kaum geschlafen.", "Desde el nacimiento casi no dormimos.", "🥱", "Seit der Geburt haben wir kaum geschlafen. Kaffee ist jetzt ein Grundnahrungsmittel.", "Desde el nacimiento casi no dormimos. El café es ahora un alimento básico."),
      v("Wir wechseln uns nachts ab.", "De noche nos turnamos.", "🔄", "Wir wechseln uns nachts ab. Heute bin ich dran.", "De noche nos turnamos. Hoy me toca a mí.", "«sich abwechseln» = turnarse."),
      v("Von wem hat sie bloß die Nase?", "¿De quién habrá sacado la nariz?", "👃", "Von wem hat sie bloß die Nase? Alle schauen auf Opa.", "¿De quién habrá sacado la nariz? Todos miran al abuelo."),
      v("Es hat gelächelt, als es mich gesehen hat.", "Sonrió cuando me vio.", "😊", "Es hat gelächelt, als es mich gesehen hat. Vielleicht war es auch nur der Bauch.", "Sonrió cuando me vio. Quizás también era solo la panza."),
    ], [
      cz("Wir wechseln ___ nachts ab.", "De noche nos turnamos.", ["uns", "sich", "wir", "euch"], "uns", "«sich abwechseln»: reflexivo."),
      cz("Es hat gelächelt, ___ es mich gesehen hat.", "Sonrió cuando me vio.", ["als", "wenn", "ob", "wann"], "als", "Una vez en el pasado: «als»."),
      cz("Seit ___ Geburt haben wir kaum geschlafen.", "Desde el nacimiento casi no dormimos.", ["der", "die", "den", "das"], "der", "«seit» + dativo."),
      cz("Von ___ hat sie bloß die Nase?", "¿De quién habrá sacado la nariz?", ["wem", "wen", "wer", "was"], "wem", "«von» + dativo."),
      { kind: "build", es: "El bebé llegó dos semanas antes", answer: "Das Baby kam zwei Wochen zu früh", extra: ["Woche", "spät", "kommen"] },
      { kind: "write", es: "Decí que desde el nacimiento casi no durmieron.", references: ["Seit der Geburt haben wir kaum geschlafen", "Wir haben seit der Geburt kaum geschlafen"] },
      { kind: "dictation", de: "Wir wechseln uns nachts ab", es: "De noche nos turnamos" },
      { kind: "speak", de: "Wir erwarten im Mai ein Kind", es: "Esperamos un hijo para mayo" },
    ], "¿A quién le toca?", "Una pareja a las cuatro de la mañana", [
      ["f", "Lea", "Das Baby weint. Du bist dran.", "El bebé llora. Te toca a vos."],
      ["m", "Jan", "Ich? Wir wechseln uns doch ab. Ich war um drei dran.", "¿Yo? Si nos turnamos. A mí me tocó a las tres."],
      ["f", "Lea", "Um drei warst du in der Küche und hast Kuchen gegessen.", "A las tres estabas en la cocina comiendo torta."],
      ["m", "Jan", "Das Baby hat gelächelt, als es mich gesehen hat.", "El bebé sonrió cuando me vio."],
      ["f", "Lea", "Dann freut es sich sicher, wenn du wiederkommst.", "Entonces seguro que se alegra cuando vuelvas."],
    ], [
      ch("¿Qué hacía Jan a las tres?", ["Comía torta", "Cambiaba al bebé", "Dormía", "Trabajaba"], "«hast Kuchen gegessen»"),
      ch("¿Quién se va a levantar, según Lea?", ["Jan", "Lea", "La abuela", "Nadie"], "«Du bist dran»"),
      tf("El bebé duerme toda la noche.", false, "«Das Baby weint»"),
    ], ["«Das Baby» es neutro: se retoma con «es», aunque se sepa si es nena o varón."], []),
  ], "Sos un/a amigo/a alemán/a con un bebé recién nacido. Tuteás (du). Estás cansado/a pero feliz; contás cómo es y le preguntás al usuario por su familia y sus consejos.", "Hallo, komm leise rein! Sie schläft gerade. Kaffee?", "¡Hola, pasá sin hacer ruido! Justo duerme. ¿Café?"),
];

const R: Record<string, Lesson> = {
  "kindheit-b1": reading("Der Schatz im Garten", "Leer sobre un tesoro enterrado en la infancia.", [], [], "Dreißig Jahre später",
    ["Als Anna acht war, wollte sie unbedingt Piratin werden. In den Sommerferien spielte sie mit ihrem Bruder Tom draußen, bis es dunkel wurde. Eines Tages vergruben sie im Garten eine Kiste. Darin lag ein Schatz: drei Münzen, ein Zahn und das liebste Spielzeugauto von Tom. Tom wusste davon allerdings nichts. Er weinte zwei Tage lang.", "Dreißig Jahre später verkauften die Eltern das Haus. Anna fiel die Kiste wieder ein. Sie gruben den halben Garten um, bis Tom plötzlich «Hier!» rief. Alles war noch da. Tom hielt das kleine Auto lange in der Hand. «Du hast mir immer alles weggenommen», sagte er. «Aber ich habe es gut aufgehoben», antwortete Anna. Den Zahn wollte keiner von beiden haben."],
    ["Cuando Anna tenía ocho años, quería ser pirata a toda costa. En las vacaciones de verano jugaba afuera con su hermano Tom hasta que se hacía de noche. Un día enterraron una caja en el jardín. Adentro había un tesoro: tres monedas, un diente y el autito preferido de Tom. Eso sí, Tom no lo sabía. Lloró dos días.", "Treinta años después, los padres vendieron la casa. Anna se acordó de la caja. Dieron vuelta medio jardín, hasta que Tom de golpe gritó «¡Acá!». Estaba todo todavía. Tom tuvo el autito un largo rato en la mano. «Siempre me sacabas todo», dijo. «Pero lo guardé bien», contestó Anna. El diente no lo quiso ninguno de los dos."],
    [ch("¿Qué quería ser Anna?", ["Pirata", "Astronauta", "Médica", "Cantante"], "«wollte sie unbedingt Piratin werden»"),
     ch("¿Por qué lloró Tom?", ["No encontraba su autito", "Se cayó", "Perdió un diente", "Anna le pegó"], "«Tom wusste davon allerdings nichts»"),
     ch("¿Cuándo buscaron la caja?", ["Cuando vendieron la casa", "Al día siguiente", "En Navidad", "Cuando murió el abuelo"], "«verkauften die Eltern das Haus»"),
     tf("La caja había desaparecido.", false, "«Alles war noch da»"),
     tf("Pasaron treinta años.", true, "«Dreißig Jahre später»"),
     tf("Tom quiso quedarse con el diente.", false, "«wollte keiner von beiden haben»")]),
  "secondhand-b1": reading("Der Brief in der Tasche", "Leer sobre un hallazgo en un tapado usado.", [], [], "Ein roter Mantel",
    ["Mia kauft fast alles gebraucht. «Ich werfe nichts weg, was man noch tragen kann», sagt sie gern. Im Oktober fand sie in einem kleinen Laden einen roten Mantel. Er war dreißig Jahre alt, aber wie neu, und er passte ihr perfekt. Zu Hause entdeckte sie in der Tasche einen Brief. Auf dem Umschlag stand: «Für Karl. Bitte erst am Sonntag öffnen.»", "Mia ging zurück und fragte nach. Der Mantel gehörte früher einer Sängerin, die jetzt im Altersheim lebte. Am Sonntag besuchte Mia sie und gab ihr den Brief. Die alte Dame lachte laut. «Den habe ich fünf Jahre lang gesucht», sagte sie. «Und was steht drin?», fragte Mia. «Das Rezept für meinen Kartoffelsalat. Karl hat mir nie verziehen, dass ich es ihm nicht gegeben habe.»"],
    ["Mia compra casi todo usado. «No tiro nada que todavía se pueda usar», suele decir. En octubre encontró un tapado rojo en un negocio chico. Tenía treinta años, pero estaba como nuevo, y le quedaba perfecto. En casa descubrió una carta en el bolsillo. En el sobre decía: «Para Karl. Abrir recién el domingo, por favor».", "Mia volvió y preguntó. El tapado era antes de una cantante que ahora vivía en un hogar de ancianos. El domingo, Mia la visitó y le dio la carta. La señora se rió fuerte. «La busqué cinco años», dijo. «¿Y qué dice?», preguntó Mia. «La receta de mi ensalada de papas. Karl nunca me perdonó que no se la diera»."],
    [ch("¿Qué encontró Mia en el bolsillo?", ["Una carta", "Dinero", "Una foto", "Un anillo"], "«in der Tasche einen Brief»"),
     ch("¿De quién era el tapado?", ["De una cantante", "De una actriz", "De Karl", "De la vendedora"], "«einer Sängerin»"),
     ch("¿Qué había en la carta?", ["Una receta", "Una declaración de amor", "Una factura", "Una poesía"], "«Das Rezept für meinen Kartoffelsalat»"),
     tf("El tapado estaba muy gastado.", false, "«aber wie neu»"),
     tf("Karl recibió la receta a tiempo.", false, "«Karl hat mir nie verziehen …»"),
     tf("Mia visitó a la cantante un domingo.", true, "«Am Sonntag besuchte Mia sie»")]),
  "polizei-b1": reading("Der höfliche Dieb", "Leer sobre un robo con carta de disculpas.", [], [], "Ein Zettel am Zaun",
    ["Herrn Roth wurde das Fahrrad gestohlen. Es muss zwischen acht und neun passiert sein, denn um acht hatte er es noch gesehen. Er ging sofort zur Polizei. «Können Sie den Täter beschreiben?», fragte die Polizistin. Er konnte es nicht. Er unterschrieb das Protokoll und fuhr mit dem Bus nach Hause.", "Am nächsten Morgen stand das Fahrrad wieder vor der Tür, sauber geputzt und mit einem neuen Licht. Daneben hing ein Zettel: «Entschuldigung! Meine Frau hat gestern ein Kind bekommen, und es kam kein Taxi. Es ist ein Mädchen.» Herr Roth rief bei der Polizei an und zog die Anzeige zurück. Dann kaufte er ein Paar winzige Socken und hängte sie an den Zaun. Am Abend waren sie weg. Diesmal rief er niemanden an."],
    ["Al señor Roth le robaron la bicicleta. Tiene que haber pasado entre las ocho y las nueve, porque a las ocho todavía la había visto. Fue enseguida a la policía. «¿Puede describir al autor?», preguntó la policía. No podía. Firmó el acta y volvió a su casa en colectivo.", "A la mañana siguiente, la bicicleta estaba otra vez delante de la puerta, bien limpia y con una luz nueva. Al lado colgaba un papelito: «¡Perdón! Mi mujer tuvo un bebé ayer, y no venía ningún taxi. Es una nena». El señor Roth llamó a la policía y retiró la denuncia. Después compró un par de medias diminutas y las colgó en la cerca. A la noche ya no estaban. Esta vez no llamó a nadie."],
    [ch("¿Por qué se llevó la bici el ladrón?", ["Su mujer estaba por tener un bebé", "La quería vender", "Era una broma", "Se confundió"], "«Meine Frau hat gestern ein Kind bekommen»"),
     ch("¿Cómo volvió la bicicleta?", ["Limpia y con luz nueva", "Rota", "Pintada", "Sin ruedas"], "«sauber geputzt und mit einem neuen Licht»"),
     ch("¿Qué colgó Herr Roth en la cerca?", ["Unas medias de bebé", "Una carta", "Una foto", "Un candado"], "«ein Paar winzige Socken»"),
     tf("Herr Roth pudo describir al ladrón.", false, "«Er konnte es nicht»"),
     tf("Herr Roth retiró la denuncia.", true, "«zog die Anzeige zurück»"),
     tf("Denunció también el robo de las medias.", false, "«Diesmal rief er niemanden an»")]),
  "baby-b1": reading("Das Baby und der Staubsauger", "Leer sobre un truco para dormir a un bebé.", [], [], "Achtzehn Nächte",
    ["Seit der Geburt ihrer Tochter hatten Eva und Max kaum geschlafen. Sie wechselten sich nachts ab, sangen, trugen das Baby durch die Wohnung und lasen im Internet hundert Ratschläge. Nichts half. In der achtzehnten Nacht ließ Max einen Becher fallen und holte den Staubsauger. Es war drei Uhr morgens. Nach zehn Sekunden schlief das Baby.", "Von da an lief der Staubsauger jede Nacht. Eva und Max waren glücklich, der Nachbar von unten nicht. Am vierten Abend klingelte er. Eva öffnete, das Baby auf dem Arm, und wollte sich entschuldigen. Da hat es gelächelt, als es ihn gesehen hat. Der Nachbar vergaß, was er sagen wollte. Jetzt kommt er jeden Abend um sieben und liest ihm die Zeitung vor. Dabei schläft es noch schneller ein."],
    ["Desde el nacimiento de su hija, Eva y Max casi no habían dormido. De noche se turnaban, cantaban, paseaban a la beba por el departamento y leían en internet cien consejos. Nada servía. La decimoctava noche, a Max se le cayó un vaso y fue a buscar la aspiradora. Eran las tres de la mañana. A los diez segundos, la beba dormía.", "Desde entonces, la aspiradora andaba todas las noches. Eva y Max estaban felices; el vecino de abajo, no. La cuarta noche tocó el timbre. Eva abrió, con la beba en brazos, y se quiso disculpar. Entonces la beba sonrió cuando lo vio. El vecino se olvidó de lo que quería decir. Ahora viene todas las noches a las siete y le lee el diario. Así se duerme todavía más rápido."],
    [ch("¿Qué hizo dormir al bebé por primera vez?", ["El ruido de la aspiradora", "Una canción", "Un paseo", "La leche"], "«holte den Staubsauger … schlief das Baby»"),
     ch("¿Por qué tocó el timbre el vecino?", ["Por el ruido", "Para pedir sal", "Para traer un regalo", "Para ofrecer ayuda"], "«der Nachbar von unten nicht»"),
     ch("¿Qué hace ahora el vecino?", ["Le lee el diario", "Pasa la aspiradora", "Se mudó", "Le canta"], "«liest ihm die Zeitung vor»"),
     tf("Los consejos de internet funcionaron.", false, "«Nichts half»"),
     tf("El descubrimiento fue de madrugada.", true, "«drei Uhr morgens»"),
     tf("El vecino siguió enojado.", false, "«vergaß, was er sagen wollte»")]),
};

const P: Record<string, Lesson> = {
  "kindheit-b1": practice("la infancia", "Repasar recuerdos con situaciones nuevas.", [
    pcz("___ ich sechs war, bekam ich einen Hund.", "Cuando tenía seis años me regalaron un perro.", ["Als", "Wenn", "Ob", "Wann"], "Als", "Un momento único: «als»."),
    pcz("Früher ___ wir im Unterricht nicht sprechen.", "Antes no podíamos hablar en clase.", ["durften", "dürfen", "durfte", "dürftet"], "durften", "Präteritum plural."),
    pcz("Warte hier, ___ ich wiederkomme!", "¡Esperá acá hasta que vuelva!", ["bis", "seit", "damit", "obwohl"], "bis", "Hasta que."),
    qz("«Immer wenn wir Oma besuchten, …» ¿Por qué «wenn» y no «als»?", ["Porque pasaba muchas veces", "Porque es futuro", "Porque es una condición", "Porque es una pregunta"], "Porque pasaba muchas veces", "Repetición en el pasado = «wenn»."),
    { kind: "build", es: "Mi hermano siempre me sacaba todo", answer: "Mein Bruder hat mir immer alles weggenommen", extra: ["mich", "ist", "nie"] },
    { kind: "write", es: "Decí que querías ser astronauta a toda costa.", references: ["Ich wollte unbedingt Astronaut werden", "Ich wollte unbedingt Astronautin werden"] },
    { kind: "dictation", de: "Wir haben draußen gespielt, bis es dunkel wurde", es: "Jugábamos afuera hasta que se hacía de noche" },
    { kind: "speak", de: "Daran erinnere ich mich, als wäre es gestern gewesen", es: "De eso me acuerdo como si hubiera sido ayer" },
  ], "Entonces y ahora", "Un padre y su hija", [
    ["m", "Tom", "Als Kind durfte ich nur eine Stunde pro Woche fernsehen.", "De chico podía ver tele solo una hora por semana."],
    ["f", "Mia", "Und was hast du den Rest der Zeit gemacht?", "¿Y qué hacías el resto del tiempo?"],
    ["m", "Tom", "Ich war draußen, bis es dunkel wurde.", "Estaba afuera hasta que se hacía de noche."],
    ["f", "Mia", "Schön. Dann geh doch mal raus, und ich nehme dein Tablet.", "Qué lindo. Entonces salí un rato y yo me quedo con tu tablet."],
  ], [
    ch("¿Cuánta tele podía ver Tom?", ["Una hora por semana", "Una hora por día", "Nada", "Todo lo que quería"], "«nur eine Stunde pro Woche»"),
    ch("¿Qué quiere Mia en realidad?", ["La tablet", "Salir a jugar", "Ver fotos", "Dormir"], "«und ich nehme dein Tablet»"),
    tf("Mia sigue el ejemplo de su padre y sale.", false, "Lo manda a él afuera."),
  ]),
  "secondhand-b1": practice("ropa usada", "Repasar compras y arreglos con situaciones nuevas.", [
    pcz("Das ist alles, ___ ich weiß.", "Eso es todo lo que sé.", ["was", "das", "dass", "wer"], "was", "Después de «alles»: «was»."),
    pcz("Wem ___ dieser Schirm?", "¿De quién es este paraguas?", ["gehört", "gehören", "hört", "besitzt"], "gehört", "«gehören» + dativo."),
    pcz("Die Schuhe ___ mir leider nicht.", "Los zapatos lamentablemente no me entran.", ["passen", "passt", "gefällt", "stehst"], "passen", "Sujeto plural."),
    qz("Querés un descuento. ¿Qué preguntás?", ["Lässt sich am Preis noch etwas machen?", "Ist die Jacke gebraucht?", "Passt mir der Preis?", "Wem gehört der Laden?"], "Lässt sich am Preis noch etwas machen?", "Forma amable de regatear."),
    { kind: "build", es: "El tapado era antes de una cantante", answer: "Der Mantel gehörte früher einer Sängerin", extra: ["eine", "gehört", "Den"] },
    { kind: "write", es: "Decí que la campera es usada, pero está como nueva.", references: ["Die Jacke ist gebraucht, aber wie neu", "Die Jacke ist zwar gebraucht, aber wie neu"] },
    { kind: "dictation", de: "Ich werfe nichts weg, was man noch tragen kann", es: "No tiro nada que todavía se pueda usar" },
    { kind: "speak", de: "Diese Hose passt mir nicht mehr", es: "Este pantalón ya no me entra" },
  ], "Venta por internet", "Una compradora y un vendedor", [
    ["f", "Eva", "Sind Sie der Mann mit dem Sofa? Im Internet stand «wie neu».", "¿Usted es el del sofá? En internet decía «como nuevo»."],
    ["m", "Herr Said", "Genau. Es ist erst fünfzehn Jahre alt.", "Exacto. Tiene apenas quince años."],
    ["f", "Eva", "Da ist ein Loch! Lässt sich am Preis noch etwas machen?", "¡Ahí hay un agujero! ¿Se puede hacer algo con el precio?"],
    ["m", "Herr Said", "Natürlich. Mit Loch kostet es zehn Euro mehr, das ist jetzt modern.", "Por supuesto. Con agujero cuesta diez euros más; ahora está de moda."],
  ], [
    ch("¿Qué defecto tiene el sofá?", ["Un agujero", "Una mancha", "Una pata rota", "Mal olor"], "«Da ist ein Loch!»"),
    ch("¿Cómo responde el vendedor al regateo?", ["Sube el precio", "Baja el precio", "Lo regala", "Se enoja"], "«zehn Euro mehr»"),
    tf("El sofá es nuevo.", false, "«erst fünfzehn Jahre alt»"),
  ]),
  "polizei-b1": practice("denuncias", "Repasar robos y descripciones con situaciones nuevas.", [
    pcz("Uns ___ gestern das Auto gestohlen.", "Ayer nos robaron el auto.", ["wurde", "wurden", "haben", "sind"], "wurde", "El sujeto es «das Auto»: singular."),
    pcz("Er ist nicht da. Er muss schon ___ sein.", "No está. Ya se tiene que haber ido.", ["gegangen", "gehen", "ging", "geht"], "gegangen", "«muss … gegangen sein»."),
    pcz("Die Frau ___ einen roten Mantel.", "La mujer llevaba un tapado rojo.", ["trug", "trugen", "getragen", "tragen"], "trug", "Präteritum de «tragen»."),
    qz("La policía pregunta: «Können Sie die Person beschreiben?» ¿Qué respondés?", ["Sie war groß und trug eine Brille.", "Es war um neun Uhr.", "Es stand vor dem Haus.", "Ich unterschreibe gleich."], "Sie war groß und trug eine Brille.", "Pide el aspecto."),
    { kind: "build", es: "Quiero denunciar un robo", answer: "Ich möchte einen Diebstahl anzeigen", extra: ["ein", "Dieb", "zeigen"] },
    { kind: "write", es: "Preguntale a alguien si puede describir al hombre.", references: ["Können Sie den Mann beschreiben", "Kannst du den Mann beschreiben"] },
    { kind: "dictation", de: "Mir wurde das Fahrrad gestohlen", es: "Me robaron la bicicleta" },
    { kind: "speak", de: "Bitte unterschreiben Sie das Protokoll", es: "Firme el acta, por favor" },
  ], "Control de tránsito", "Un policía y una conductora", [
    ["m", "Herr Roth", "Guten Abend. Wissen Sie, warum ich Sie angehalten habe?", "Buenas noches. ¿Sabe por qué la paré?"],
    ["f", "Anna", "Weil ich so langsam gefahren bin?", "¿Porque iba tan despacio?"],
    ["m", "Herr Roth", "Nein. Weil Ihre Handtasche auf dem Autodach steht.", "No. Porque su cartera está sobre el techo del auto."],
    ["f", "Anna", "Oh! Und ich wollte gerade einen Diebstahl anzeigen.", "¡Uy! Y yo justo iba a denunciar un robo."],
  ], [
    ch("¿Por qué la paró el policía?", ["Llevaba la cartera en el techo", "Iba muy rápido", "No tenía luces", "Hablaba por teléfono"], "«Ihre Handtasche auf dem Autodach»"),
    ch("¿Adónde iba Anna?", ["A denunciar un robo", "Al trabajo", "A una fiesta", "Al aeropuerto"], "«einen Diebstahl anzeigen»"),
    tf("A Anna le robaron la cartera.", false, "La tenía en el techo del auto."),
  ]),
  "baby-b1": practice("bebés", "Repasar la vida con un bebé con situaciones nuevas.", [
    pcz("Meine Schwester und ich wechseln ___ beim Kochen ab.", "Mi hermana y yo nos turnamos para cocinar.", ["uns", "sich", "euch", "wir"], "uns", "Reflexivo de «wir»."),
    pcz("Seit ___ Umzug schlafe ich besser.", "Desde la mudanza duermo mejor.", ["dem", "der", "den", "das"], "dem", "«seit» + dativo masculino."),
    pcz("Mit ___ hast du telefoniert?", "¿Con quién hablaste por teléfono?", ["wem", "wen", "wer", "was"], "wem", "«mit» + dativo."),
    qz("Una pareja dice: «Wir erwarten ein Kind.» ¿Qué respondés?", ["Herzlichen Glückwunsch!", "Gute Besserung!", "Guten Rutsch!", "Mein Beileid!"], "Herzlichen Glückwunsch!", "Es una buena noticia."),
    { kind: "build", es: "¿De quién habrá sacado la nariz?", answer: "Von wem hat sie bloß die Nase", extra: ["wen", "haben", "der"] },
    { kind: "write", es: "Decí que de noche se turnan.", references: ["Wir wechseln uns nachts ab", "Nachts wechseln wir uns ab"] },
    { kind: "dictation", de: "Das Baby kam zwei Wochen zu früh", es: "El bebé llegó dos semanas antes" },
    { kind: "speak", de: "Seit der Geburt haben wir kaum geschlafen", es: "Desde el nacimiento casi no dormimos" },
  ], "La visita de los suegros", "Una abuela y un abuelo miran a la beba", [
    ["f", "Oma", "Von wem hat sie bloß die Nase?", "¿De quién habrá sacado la nariz?"],
    ["m", "Opa", "Von mir natürlich. Und die schönen Augen auch.", "De mí, por supuesto. Y los lindos ojos también."],
    ["f", "Oma", "Und wer schreit so laut?", "¿Y quién grita tan fuerte?"],
    ["m", "Opa", "Das hat sie von deiner Familie.", "Eso lo sacó de tu familia."],
  ], [
    ch("¿Qué dice el abuelo que heredó de él?", ["La nariz y los ojos", "El pelo", "La voz", "Las manos"], "«Von mir natürlich. Und die schönen Augen auch»"),
    ch("¿Qué atribuye a la familia de la abuela?", ["Los gritos", "La nariz", "La altura", "La risa"], "«Das hat sie von deiner Familie»"),
    tf("El abuelo reparte las virtudes con justicia.", false, "Se queda con lo lindo."),
  ]),
};

const L: Record<string, Lesson> = {
  "kindheit-b1": listening("dos hermanos recuerdan", "Seguir una charla larga sobre la infancia.", "En la casa de los padres", "Dos hermanos adultos", [
    ["f", "Eva", "Erinnerst du dich noch an unser Baumhaus?", "¿Te acordás de nuestra casa del árbol?"],
    ["m", "Jan", "Als wäre es gestern gewesen. Ich durfte nie hinein.", "Como si hubiera sido ayer. Nunca me dejaban entrar."],
    ["f", "Eva", "Du warst vier! Und du hast alles aufgegessen.", "¡Tenías cuatro años! Y te comías todo."],
    ["m", "Jan", "Jedes Mal, wenn ich unten stand, habt ihr Wasser geworfen.", "Cada vez que estaba abajo, tiraban agua."],
    ["f", "Eva", "Das war nicht ich, das war Cousine Lea.", "No era yo, era la prima Lea."],
    ["m", "Jan", "Lea sagt, dass du es warst.", "Lea dice que eras vos."],
    ["f", "Eva", "Na gut. Es tut mir leid, nach siebenundzwanzig Jahren.", "Bueno, está bien. Perdón, después de veintisiete años."],
    ["m", "Jan", "Danke. Was ist eigentlich aus dem Baumhaus geworden?", "Gracias. ¿Y qué fue de la casa del árbol, en realidad?"],
    ["f", "Eva", "Es steht noch. Papa hat es letztes Jahr repariert.", "Sigue en pie. Papá la reparó el año pasado."],
    ["m", "Jan", "Für wen denn? Wir haben doch alle keine Kinder.", "¿Y para quién? Si ninguno de nosotros tiene hijos."],
    ["f", "Eva", "Für sich. Jedes Mal, wenn Mama Besuch bekommt, sitzt er dort oben.", "Para él. Cada vez que mamá recibe visitas, se instala ahí arriba."],
    ["m", "Jan", "Darf ich diesmal hinein?", "¿Esta vez puedo entrar?"],
  ], [
    ch("¿Qué edad tenía Jan entonces?", ["Cuatro años", "Siete años", "Diez años", "Veintisiete años"], "«Du warst vier!»"),
    ch("¿Qué le tiraban?", ["Agua", "Piedras", "Comida", "Pelotas"], "«habt ihr Wasser geworfen»"),
    ch("¿Quién reparó la casa del árbol?", ["El papá", "Eva", "La prima", "Jan"], "«Papa hat es letztes Jahr repariert»"),
    ch("¿Para qué la usa ahora?", ["Para escaparse de las visitas", "Para los nietos", "Para guardar cosas", "Para dormir"], "«wenn Mama Besuch bekommt»"),
    tf("Eva pide perdón al final.", true, "«Es tut mir leid»"),
    tf("Los hermanos tienen hijos.", false, "«Wir haben doch alle keine Kinder»"),
  ]),
  "secondhand-b1": listening("vender ropa en un local", "Seguir una charla larga de compraventa.", "En un negocio de ropa usada", "Una dueña y un cliente", [
    ["m", "Max", "Guten Tag! Kaufen Sie auch Kleidung an?", "¡Buen día! ¿También compran ropa?"],
    ["f", "Frau Beck", "Ja, wenn sie sauber ist. Was haben Sie dabei?", "Sí, si está limpia. ¿Qué trajo?"],
    ["m", "Max", "Einen Anzug. Er ist gebraucht, aber wie neu.", "Un traje. Es usado, pero está como nuevo."],
    ["f", "Frau Beck", "Wie oft haben Sie ihn denn getragen?", "¿Y cuántas veces lo usó?"],
    ["m", "Max", "Ein einziges Mal, bei meiner Hochzeit.", "Una sola vez, en mi casamiento."],
    ["f", "Frau Beck", "Und Sie wollen ihn wirklich verkaufen?", "¿Y de verdad lo quiere vender?"],
    ["m", "Max", "Er passt mir nicht mehr. Meine Frau kocht zu gut.", "Ya no me entra. Mi mujer cocina demasiado bien."],
    ["f", "Frau Beck", "Hier am Ärmel ist ein Loch. Ich kann Ihnen vierzig Euro geben.", "Acá en la manga hay un agujero. Le puedo dar cuarenta euros."],
    ["m", "Max", "Nur vierzig? Das Loch kann man leicht nähen.", "¿Solo cuarenta? El agujero se puede coser fácilmente."],
    ["f", "Frau Beck", "Gut, fünfzig. Oder Sie bekommen dafür einen anderen Anzug, zwei Nummern größer.", "Bueno, cincuenta. O a cambio se lleva otro traje, dos talles más grande."],
    ["m", "Max", "Den nehme ich! Wem hat er gehört?", "¡Ese me lo llevo! ¿De quién era?"],
    ["f", "Frau Beck", "Einem Mann, dessen Frau auch gut kocht. Er braucht jetzt drei Nummern größer.", "De un hombre cuya mujer también cocina bien. Ahora él necesita tres talles más."],
  ], [
    ch("¿Cuántas veces usó Max el traje?", ["Una", "Dos", "Muchas", "Ninguna"], "«Ein einziges Mal»"),
    ch("¿Por qué lo vende?", ["Ya no le entra", "Se separó", "No le gusta", "Necesita plata"], "«Er passt mir nicht mehr»"),
    ch("¿Cuál fue la primera oferta?", ["Cuarenta euros", "Cincuenta euros", "Catorce euros", "Cien euros"], "«vierzig Euro»"),
    ch("¿Qué hace Max al final?", ["Cambia el traje por otro", "Acepta la plata", "Se va con su traje", "Lo regala"], "«Den nehme ich!»"),
    tf("El traje tiene un agujero en la manga.", true, "«Hier am Ärmel ist ein Loch»"),
    tf("El otro traje es más chico.", false, "«zwei Nummern größer»"),
  ]),
  "polizei-b1": listening("una denuncia por robo", "Seguir una declaración larga en la comisaría.", "En la comisaría", "Un policía y una mujer", [
    ["f", "Lea", "Guten Tag, ich möchte einen Diebstahl anzeigen.", "Buen día, quiero denunciar un robo."],
    ["m", "Herr Said", "Setzen Sie sich bitte. Was wurde denn gestohlen?", "Siéntese, por favor. ¿Qué le robaron?"],
    ["f", "Lea", "Mein Rucksack, mit Laptop und Schlüssel.", "Mi mochila, con la laptop y las llaves."],
    ["m", "Herr Said", "Wo ist das passiert?", "¿Dónde pasó?"],
    ["f", "Lea", "Im Zug nach Hannover. Es muss zwischen neun und halb zehn passiert sein.", "En el tren a Hannover. Tiene que haber pasado entre las nueve y las nueve y media."],
    ["m", "Herr Said", "Haben Sie jemanden gesehen?", "¿Vio a alguien?"],
    ["f", "Lea", "Neben mir saß ein Mann. Er war etwa fünfzig und trug einen grauen Mantel.", "Al lado mío había un hombre sentado. Tenía unos cincuenta años y llevaba un tapado gris."],
    ["m", "Herr Said", "Hatte er selbst einen Rucksack?", "¿Él también tenía mochila?"],
    ["f", "Lea", "Ja, einen schwarzen. Genau wie meiner. Oh …", "Sí, una negra. Igual que la mía. Uy…"],
    ["m", "Herr Said", "Und was ist das da auf Ihrem Rücken?", "¿Y qué es eso que tiene en la espalda?"],
    ["f", "Lea", "Ein Rucksack. Aber … das sind ja gar nicht meine Bücher!", "Una mochila. Pero… ¡si estos no son mis libros!"],
    ["m", "Herr Said", "Der Herr im grauen Mantel sitzt nebenan. Er möchte auch einen Diebstahl anzeigen.", "El señor del tapado gris está al lado. Él también quiere denunciar un robo."],
  ], [
    ch("¿Qué cree Lea que le robaron?", ["La mochila", "La bicicleta", "El celular", "El tapado"], "«Mein Rucksack»"),
    ch("¿Dónde pasó?", ["En un tren", "En una estación", "En un café", "En la calle"], "«Im Zug nach Hannover»"),
    ch("¿Cómo era el hombre?", ["De unos cincuenta, con tapado gris", "De unos treinta, con gorro", "Joven, con anteojos", "Muy alto y rubio"], "«etwa fünfzig … einen grauen Mantel»"),
    ch("¿Qué pasó en realidad?", ["Se confundieron las mochilas", "Fue un robo", "La olvidó en su casa", "Era una broma"], "«das sind ja gar nicht meine Bücher!»"),
    tf("El hombre también quiere hacer una denuncia.", true, "«Er möchte auch einen Diebstahl anzeigen»"),
    tf("Las mochilas eran muy distintas.", false, "«Genau wie meiner»"),
  ]),
  "baby-b1": listening("una amiga da consejos", "Seguir una charla larga entre padres nuevos.", "En un parque con cochecitos", "Una madre experimentada y un padre nuevo", [
    ["f", "Frau Aydin", "Sie sehen müde aus. Wie alt ist das Kleine?", "Se lo ve cansado. ¿Cuánto tiene el chiquito?"],
    ["m", "Tom", "Sieben Wochen. Seit der Geburt haben wir kaum geschlafen.", "Siete semanas. Desde el nacimiento casi no dormimos."],
    ["f", "Frau Aydin", "Das wird besser. Nach dem dritten Kind.", "Eso mejora. Después del tercer hijo."],
    ["m", "Tom", "Haben Sie drei?", "¿Usted tiene tres?"],
    ["f", "Frau Aydin", "Vier. Beim ersten habe ich jeden Löffel gekocht. Beim vierten hat der Hund den Löffel sauber gemacht.", "Cuatro. Con el primero hervía cada cuchara. Con el cuarto, la cuchara la limpiaba el perro."],
    ["m", "Tom", "Und wie haben Sie die Nächte geschafft?", "¿Y cómo hizo con las noches?"],
    ["f", "Frau Aydin", "Mein Mann und ich haben uns abgewechselt. Eine Nacht er, eine Nacht ich.", "Mi marido y yo nos turnábamos. Una noche él, una noche yo."],
    ["m", "Tom", "Wir stehen immer beide auf.", "Nosotros nos levantamos siempre los dos."],
    ["f", "Frau Aydin", "Das ist der größte Fehler! Dann sind am Morgen zwei Menschen müde statt einer.", "¡Ese es el error más grande! Así a la mañana hay dos personas cansadas en lugar de una."],
    ["m", "Tom", "Das klingt logisch. Noch ein Rat?", "Suena lógico. ¿Algún otro consejo?"],
    ["f", "Frau Aydin", "Ja. Nehmen Sie jede Hilfe an, und lesen Sie keine Foren.", "Sí. Acepte toda ayuda y no lea foros."],
    ["m", "Tom", "Danke! Moment, warum ist es so still? Oh, der Wagen ist leer!", "¡Gracias! Un momento, ¿por qué hay tanto silencio? ¡Uy, el cochecito está vacío!"],
  ], [
    ch("¿Cuánto tiempo tiene el bebé?", ["Siete semanas", "Siete meses", "Tres semanas", "Un año"], "«Sieben Wochen»"),
    ch("¿Cuántos hijos tiene Frau Aydin?", ["Cuatro", "Tres", "Dos", "Uno"], "«Vier»"),
    ch("¿Cuál es, según ella, el error más grande?", ["Levantarse los dos", "Hervir las cucharas", "Tener un perro", "Aceptar ayuda"], "«Dann sind am Morgen zwei Menschen müde»"),
    ch("¿Qué recomienda evitar?", ["Los foros", "El parque", "A los abuelos", "El café"], "«lesen Sie keine Foren»"),
    tf("Tom y su pareja ya se turnan.", false, "«Wir stehen immer beide auf»"),
    tf("Al final, Tom descubre que falta el bebé.", true, "«der Wagen ist leer!»"),
  ]),
};

const T: Record<string, Lesson> = {
  "kindheit-b1": thema("palabras de la infancia", "🪁", "Sumar palabras sobre crecer.", ["Estas palabras aparecen cuando contás tu infancia."], ["Infancia."], [
    w("das Baumhaus", "la casa del árbol", "🌳", "Das Baumhaus hat mein Vater selbst gebaut.", "La casa del árbol la construyó mi papá mismo."),
    w("das Versteck", "el escondite", "🙈", "Das Versteck unter der Treppe kannte nur ich.", "El escondite de debajo de la escalera lo conocía solo yo."),
    w("der Spielkamerad", "el compañero de juegos", "👬", "Der Spielkamerad von damals ist heute mein Zahnarzt.", "El compañero de juegos de entonces es hoy mi dentista."),
  ], [
    cz("Das ___ unter der Treppe kannte nur ich.", "El escondite de debajo de la escalera lo conocía solo yo.", ["Versteck", "Besteck", "Gepäck", "Gebäck"], "Versteck", "«verstecken» = esconder."),
    cz("Der ___ von damals ist heute mein Zahnarzt.", "El compañero de juegos de entonces es hoy mi dentista.", ["Spielkamerad", "Spielplatz", "Spielfilm", "Feierabend"], "Spielkamerad", "Con quien jugabas."),
    { kind: "build", es: "La casa del árbol la construyó mi papá mismo", answer: "Das Baumhaus hat mein Vater selbst gebaut", extra: ["meinen", "ist", "bauen"] },
    { kind: "write", es: "Decí que el escondite de debajo de la escalera lo conocías solo vos.", references: ["Das Versteck unter der Treppe kannte nur ich", "Nur ich kannte das Versteck unter der Treppe"] },
    { kind: "dictation", de: "Der Spielkamerad von damals ist heute mein Zahnarzt", es: "El compañero de juegos de entonces es hoy mi dentista" },
  ], "A las escondidas", "Una madre y su hijo", [
    ["f", "Eva", "Wo ist Papa? Das Essen wird kalt.", "¿Dónde está papá? Se enfría la comida."],
    ["m", "Tim", "Wir spielen Verstecken. Ich suche ihn seit einer Stunde.", "Jugamos a las escondidas. Hace una hora que lo busco."],
    ["f", "Eva", "Hast du im Schlafzimmer geschaut?", "¿Te fijaste en el dormitorio?"],
    ["m", "Tim", "Nein. Aber jemand schnarcht dort.", "No. Pero ahí alguien ronca."],
  ], [
    ch("¿A qué juegan?", ["A las escondidas", "A las cartas", "Al fútbol", "A los piratas"], "«Wir spielen Verstecken»"),
    ch("¿Dónde está el padre?", ["Durmiendo en el dormitorio", "En el jardín", "En el trabajo", "En la cocina"], "«jemand schnarcht dort»"),
    tf("Tim ya encontró a su papá.", false, "«Ich suche ihn seit einer Stunde»"),
  ]),
  "secondhand-b1": thema("palabras de ropa usada", "🧵", "Sumar palabras sobre arreglar ropa.", ["Estas palabras aparecen cuando la ropa tiene una segunda vida."], ["Ropa usada."], [
    w("das Lieblingsstück", "la prenda preferida", "💛", "Das Lieblingsstück meiner Tochter hat schon vier Löcher.", "La prenda preferida de mi hija ya tiene cuatro agujeros."),
    w("die Nähmaschine", "la máquina de coser", "🧵", "Die Nähmaschine habe ich von meiner Großmutter geerbt.", "La máquina de coser la heredé de mi abuela."),
    w("der Flicken", "el parche", "🩹", "Der Flicken sieht aus wie ein kleines Herz.", "El parche parece un corazoncito."),
  ], [
    cz("Die ___ habe ich von meiner Großmutter geerbt.", "La máquina de coser la heredé de mi abuela.", ["Nähmaschine", "Waschmaschine", "Nähe", "Kaffeemaschine"], "Nähmaschine", "«nähen» = coser."),
    cz("Der ___ sieht aus wie ein kleines Herz.", "El parche parece un corazoncito.", ["Flicken", "Rücken", "Schinken", "Balken"], "Flicken", "Tapa un agujero."),
    { kind: "build", es: "La prenda preferida de mi hija ya tiene cuatro agujeros", answer: "Das Lieblingsstück meiner Tochter hat schon vier Löcher", extra: ["meine", "Loch", "haben"] },
    { kind: "write", es: "Decí que el parche parece un corazoncito.", references: ["Der Flicken sieht aus wie ein kleines Herz", "Der Flicken sieht wie ein kleines Herz aus"] },
    { kind: "dictation", de: "Die Nähmaschine habe ich von meiner Großmutter geerbt", es: "La máquina de coser la heredé de mi abuela" },
  ], "El pulóver del abuelo", "Una nieta y su abuelo", [
    ["f", "Lea", "Opa, dein Pullover hat mehr Flicken als Wolle.", "Abuelo, tu pulóver tiene más parches que lana."],
    ["m", "Opa", "Das ist mein Lieblingsstück. Oma hat ihn 1974 gekauft.", "Es mi prenda preferida. La abuela lo compró en 1974."],
    ["f", "Lea", "Was ist denn daran noch original?", "¿Y qué tiene todavía de original?"],
    ["m", "Opa", "Der Mann darin.", "El hombre de adentro."],
  ], [
    ch("¿Desde cuándo tiene el pulóver?", ["Desde 1974", "Desde 1947", "Desde hace un año", "Desde su casamiento"], "«Oma hat ihn 1974 gekauft»"),
    ch("¿Qué es lo único original, según el abuelo?", ["Él mismo", "Los botones", "La lana", "El color"], "«Der Mann darin»"),
    tf("El pulóver tiene muchos parches.", true, "«mehr Flicken als Wolle»"),
  ]),
  "polizei-b1": thema("palabras de la policía", "🚓", "Sumar palabras sobre delitos y denuncias.", ["Estas palabras aparecen en la comisaría."], ["Policía."], [
    w("der Taschendieb", "el carterista", "👜", "Der Taschendieb arbeitet am liebsten in vollen Bussen.", "El carterista prefiere trabajar en colectivos llenos."),
    w("der Streifenwagen", "el patrullero", "🚓", "Der Streifenwagen kam nach vier Minuten.", "El patrullero llegó a los cuatro minutos."),
    w("die Personenbeschreibung", "la descripción de la persona", "🕵️", "Die Personenbeschreibung passt leider auf jeden Zweiten.", "La descripción, lamentablemente, le cabe a uno de cada dos."),
  ], [
    cz("Der ___ kam nach vier Minuten.", "El patrullero llegó a los cuatro minutos.", ["Streifenwagen", "Kinderwagen", "Einkaufswagen", "Streit"], "Streifenwagen", "Auto de la policía."),
    cz("Der ___ arbeitet am liebsten in vollen Bussen.", "El carterista prefiere trabajar en colectivos llenos.", ["Taschendieb", "Taschenrechner", "Busfahrer", "Tischler"], "Taschendieb", "«Tasche» + «Dieb»."),
    { kind: "build", es: "La descripción, lamentablemente, le cabe a uno de cada dos", answer: "Die Personenbeschreibung passt leider auf jeden Zweiten", extra: ["für", "zwei", "passen"] },
    { kind: "write", es: "Decí que el patrullero llegó a los cuatro minutos.", references: ["Der Streifenwagen kam nach vier Minuten", "Nach vier Minuten kam der Streifenwagen"] },
    { kind: "dictation", de: "Der Taschendieb arbeitet am liebsten in vollen Bussen", es: "El carterista prefiere trabajar en colectivos llenos" },
  ], "Un carterista decepcionado", "Dos amigos en un colectivo lleno", [
    ["m", "Pablo", "Vorsicht, hier gibt es Taschendiebe!", "¡Cuidado, acá hay carteristas!"],
    ["f", "Anna", "Bei mir finden sie nur alte Taschentücher.", "A mí me van a encontrar solo pañuelos usados."],
    ["m", "Pablo", "Und dein Geld?", "¿Y tu plata?"],
    ["f", "Anna", "Das hat schon mein Vermieter.", "Esa ya la tiene mi propietario."],
  ], [
    ch("¿De qué avisa Pablo?", ["De los carteristas", "Del frío", "De un control", "De la próxima parada"], "«hier gibt es Taschendiebe!»"),
    ch("¿Dónde está la plata de Anna?", ["La tiene el dueño del departamento", "En su cartera", "En el banco", "En su casa"], "«Das hat schon mein Vermieter»"),
    tf("Anna lleva mucha plata encima.", false, "«nur alte Taschentücher»"),
  ]),
  "baby-b1": thema("palabras de bebés", "🧷", "Sumar palabras sobre recién nacidos.", ["Estas palabras aparecen en una casa con un bebé."], ["Bebés."], [
    w("die Windel", "el pañal", "🧷", "Die Windel sitzt leider verkehrt herum.", "El pañal, lamentablemente, está puesto al revés."),
    w("die Hebamme", "la partera", "👩‍⚕️", "Die Hebamme kommt in den ersten Wochen jeden Tag.", "La partera viene todos los días en las primeras semanas."),
    w("das Schlaflied", "la canción de cuna", "🎶", "Das Schlaflied wirkt nur bei mir.", "La canción de cuna solo hace efecto en mí."),
  ], [
    cz("Die ___ sitzt leider verkehrt herum.", "El pañal, lamentablemente, está puesto al revés.", ["Windel", "Nudel", "Insel", "Kartoffel"], "Windel", "Se le cambia al bebé."),
    cz("Die ___ kommt in den ersten Wochen jeden Tag.", "La partera viene todos los días en las primeras semanas.", ["Hebamme", "Verkäuferin", "Chefin", "Klammer"], "Hebamme", "Acompaña el parto y después."),
    { kind: "build", es: "La canción de cuna solo hace efecto en mí", answer: "Das Schlaflied wirkt nur bei mir", extra: ["mich", "wirken", "Der"] },
    { kind: "write", es: "Decí que el pañal, lamentablemente, está puesto al revés.", references: ["Die Windel sitzt leider verkehrt herum", "Leider sitzt die Windel verkehrt herum"] },
    { kind: "dictation", de: "Die Hebamme kommt in den ersten Wochen jeden Tag", es: "La partera viene todos los días en las primeras semanas" },
  ], "Canción efectiva", "Una pareja junto a la cuna", [
    ["f", "Lea", "Hast du das Schlaflied gesungen?", "¿Le cantaste la canción de cuna?"],
    ["m", "Max", "Ja, elfmal. Jetzt schläft endlich jemand.", "Sí, once veces. Ahora por fin alguien duerme."],
    ["f", "Lea", "Aber das Baby ist hellwach!", "¡Pero el bebé está despiertísimo!"],
    ["m", "Max", "Ich meinte den Hund.", "Me refería al perro."],
  ], [
    ch("¿Cuántas veces cantó Max?", ["Once", "Una", "Doce", "Cinco"], "«Ja, elfmal»"),
    ch("¿Quién se durmió?", ["El perro", "El bebé", "Max", "Lea"], "«Ich meinte den Hund»"),
    tf("El bebé está despierto.", true, "«das Baby ist hellwach!»"),
  ]),
};

const F = {
  "kindheit-b1": { prompt: "Escribí sobre tu infancia: a qué jugabas, qué te prohibían, qué querías ser y un recuerdo concreto que nunca olvidaste.", focus: ["Als Kind durfte / wollte ich …", "Als ich … war, … / Jedes Mal, wenn …", "…, als wäre es gestern gewesen"], minSentences: 6 },
  "secondhand-b1": { prompt: "Vendé una prenda usada por internet: describí el estado, su historia, por qué la vendés y el precio. Después contestá a alguien que quiere pagar menos.", focus: ["Die … ist gebraucht, aber wie neu", "… gehörte früher … / passt mir nicht mehr", "nichts, was … / am Preis etwas machen"], minSentences: 6 },
  "polizei-b1": { prompt: "Te robaron algo. Escribí la denuncia: qué, dónde y cuándo pasó, cómo era la persona y qué hiciste después.", focus: ["Mir wurde … gestohlen", "Es muss zwischen … und … passiert sein", "Er/Sie war etwa … und trug …"], minSentences: 6 },
  "baby-b1": { prompt: "Un amigo tuvo un bebé. Escribile: felicitalo, preguntale cómo están, ofrecé ayuda concreta y dale un consejo (serio o gracioso).", focus: ["Herzlichen Glückwunsch zur Geburt …", "Seit … / Wechselt ihr euch … ab?", "Ich könnte … / Nehmt … an"], minSentences: 6 },
};

export const PACK_LEBEN_63: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
