// A2: día de nieve, visita a una granja, un recital, hornear una torta.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("winter-a2", "Un día de nieve", "⛄", "A2", "Hablar del frío, la ropa de invierno y la nieve.", [
    lesson("a2-wi-schnee", "¡Nevó toda la noche!", "Contar qué cambió con la nieve y qué hacer.", "❄️", [
      v("Es hat die ganze Nacht geschneit.", "Nevó toda la noche.", "🌨️", "Es hat die ganze Nacht geschneit. Alles ist weiß!", "Nevó toda la noche. ¡Está todo blanco!"),
      v("Zieh dir eine warme Jacke an.", "Ponete una campera abrigada.", "🧥", "Zieh dir eine warme Jacke an. Draußen sind minus fünf Grad.", "Ponete una campera abrigada. Afuera hay cinco grados bajo cero."),
      v("Pass auf, der Boden ist glatt!", "¡Cuidado, el piso está resbaloso!", "🧊", "Pass auf, der Boden ist glatt! Gestern bin ich hingefallen.", "¡Cuidado, el piso está resbaloso! Ayer me caí."),
      v("Wir haben einen Schneemann gebaut.", "Hicimos un muñeco de nieve.", "⛄", "Wir haben einen Schneemann gebaut. Er ist größer als Papa.", "Hicimos un muñeco de nieve. Es más alto que papá."),
      v("Der Bus kommt wegen des Schnees später.", "El colectivo viene más tarde por la nieve.", "🚌", "Der Bus kommt wegen des Schnees später. Gehen wir zu Fuß?", "El colectivo viene más tarde por la nieve. ¿Vamos a pie?"),
      v("Mir ist kalt, lass uns reingehen.", "Tengo frío, entremos.", "🥶", "Mir ist kalt, lass uns reingehen. Ich mache heiße Schokolade.", "Tengo frío, entremos. Hago chocolate caliente.", "«Mir ist kalt», nunca «Ich bin kalt»."),
    ], [
      cz("Es ___ die ganze Nacht geschneit.", "Nevó toda la noche.", ["hat", "ist", "war", "wird"], "hat", "El tiempo forma el Perfekt con «haben»."),
      cz("___ ist kalt, lass uns reingehen.", "Tengo frío, entremos.", ["Mir", "Ich", "Mich", "Mein"], "Mir", "Dativo: «mir ist kalt»."),
      cz("Zieh ___ eine warme Jacke an.", "Ponete una campera abrigada.", ["dir", "dich", "du", "sich"], "dir", "Con objeto (die Jacke), el pronombre va en dativo."),
      cz("Pass auf, der Boden ist ___!", "¡Cuidado, el piso está resbaloso!", ["glatt", "satt", "blass", "platt"], "glatt", "Resbaloso o liso."),
      { kind: "build", es: "Hicimos un muñeco de nieve", answer: "Wir haben einen Schneemann gebaut", extra: ["sind", "ein", "bauen"] },
      { kind: "write", es: "Decí que nevó toda la noche.", references: ["Es hat die ganze Nacht geschneit", "Die ganze Nacht hat es geschneit"] },
      { kind: "dictation", de: "Pass auf, der Boden ist glatt", es: "¡Cuidado, el piso está resbaloso!" },
      { kind: "speak", de: "Mir ist kalt, lass uns reingehen", es: "Tengo frío, entremos" },
    ], "Mirá por la ventana", "Un padre y su hija", [
      ["f", "Mia", "Papa, wach auf! Es hat die ganze Nacht geschneit!", "¡Papá, despertate! ¡Nevó toda la noche!"],
      ["m", "Papa", "Oh nein, das Auto! Man sieht es gar nicht mehr.", "¡Ay, no, el auto! Ya ni se ve."],
      ["f", "Mia", "Können wir einen Schneemann bauen?", "¿Podemos hacer un muñeco de nieve?"],
      ["m", "Papa", "Ja. Aber zieh dir eine warme Jacke an.", "Sí. Pero ponete una campera abrigada."],
      ["f", "Mia", "Und du dir eine Hose, Papa.", "Y vos un pantalón, papá."],
    ], [
      ch("¿Qué no se ve más?", ["El auto", "La casa", "La calle", "El árbol"], "«Man sieht es gar nicht mehr»"),
      ch("¿Qué quiere hacer Mia?", ["Un muñeco de nieve", "Dormir más", "Ir a la escuela", "Manejar"], "«einen Schneemann bauen»"),
      tf("El papá ya está vestido.", false, "«Und du dir eine Hose, Papa»"),
    ], ["Sensaciones con dativo: «Mir ist kalt», «Mir ist warm», «Mir ist schlecht»."], []),
  ], "Sos un/a vecino/a alemán/a un día de mucha nieve. Tuteás (du). Le preguntás al usuario si conoce la nieve, qué ropa tiene y si quiere salir.", "Hey, hast du schon aus dem Fenster geschaut?", "Ey, ¿ya miraste por la ventana?"),

  unit("bauernhof-a2", "Visita a la granja", "🐄", "A2", "Hablar de animales de granja y de trabajo en el campo.", [
    lesson("a2-bh-tiere", "A las cinco, las vacas", "Preguntar por la vida en una granja.", "🚜", [
      v("Die Kühe werden zweimal am Tag gemolken.", "A las vacas las ordeñan dos veces por día.", "🐄", "Die Kühe werden zweimal am Tag gemolken. Morgens schon um fünf.", "A las vacas las ordeñan dos veces por día. A la mañana, ya a las cinco."),
      v("Dürfen die Kinder die Ziegen füttern?", "¿Los chicos pueden darles de comer a las cabras?", "🐐", "Dürfen die Kinder die Ziegen füttern? Sie haben Karotten dabei.", "¿Los chicos pueden darles de comer a las cabras? Trajeron zanahorias."),
      v("Hier riecht es nach Kuh.", "Acá hay olor a vaca.", "👃", "Hier riecht es nach Kuh. Man gewöhnt sich daran.", "Acá hay olor a vaca. Uno se acostumbra.", "«riechen nach» + dativo."),
      v("Wir verkaufen unsere Eier selbst.", "Nosotros mismos vendemos nuestros huevos.", "🥚", "Wir verkaufen unsere Eier selbst. Sie sind von heute Morgen.", "Nosotros mismos vendemos nuestros huevos. Son de esta mañana."),
      v("Ich bin auf dem Land aufgewachsen.", "Me crié en el campo.", "🌾", "Ich bin auf dem Land aufgewachsen. In der Stadt war ich selten.", "Me crié en el campo. A la ciudad iba poco."),
      v("Auf dem Bauernhof gibt es nie Urlaub.", "En la granja nunca hay vacaciones.", "📅", "Auf dem Bauernhof gibt es nie Urlaub. Die Tiere haben immer Hunger.", "En la granja nunca hay vacaciones. Los animales siempre tienen hambre."),
    ], [
      cz("Hier riecht es ___ Kuh.", "Acá hay olor a vaca.", ["nach", "von", "zu", "auf"], "nach", "«riechen nach»."),
      cz("Ich bin ___ dem Land aufgewachsen.", "Me crié en el campo.", ["auf", "in", "an", "zu"], "auf", "«auf dem Land» = en el campo."),
      cz("Dürfen die Kinder die Ziegen ___?", "¿Los chicos pueden darles de comer a las cabras?", ["füttern", "fressen", "gefüttert", "essen"], "füttern", "«füttern» = dar de comer."),
      cz("Die Kühe ___ zweimal am Tag gemolken.", "A las vacas las ordeñan dos veces por día.", ["werden", "haben", "sind", "wird"], "werden", "Pasiva, plural."),
      { kind: "build", es: "En la granja nunca hay vacaciones", answer: "Auf dem Bauernhof gibt es nie Urlaub", extra: ["den", "immer", "geben"] },
      { kind: "write", es: "Decí que te criaste en el campo.", references: ["Ich bin auf dem Land aufgewachsen", "Aufgewachsen bin ich auf dem Land"] },
      { kind: "dictation", de: "Wir verkaufen unsere Eier selbst", es: "Nosotros mismos vendemos nuestros huevos" },
      { kind: "speak", de: "Dürfen die Kinder die Ziegen füttern", es: "¿Los chicos pueden darles de comer a las cabras?" },
    ], "Una familia de la ciudad", "Una madre y un granjero", [
      ["f", "Eva", "Guten Tag! Dürfen die Kinder die Ziegen füttern?", "¡Buen día! ¿Los chicos pueden darles de comer a las cabras?"],
      ["m", "Herr Roth", "Ja, aber bitte nur Karotten. Kein Papier.", "Sí, pero solo zanahorias, por favor. Papel no."],
      ["f", "Eva", "Wer gibt denn einer Ziege Papier?", "¿Pero quién le da papel a una cabra?"],
      ["m", "Herr Roth", "Niemand. Sie nimmt es sich. Wo ist Ihre Karte?", "Nadie. Se lo agarra sola. ¿Dónde está su mapa?"],
    ], [
      ch("¿Qué les pueden dar a las cabras?", ["Zanahorias", "Papel", "Pan", "Manzanas"], "«bitte nur Karotten»"),
      ch("¿Qué pasó, probablemente, con el mapa?", ["Se lo comió una cabra", "Está en el auto", "Lo tiene un chico", "Se mojó"], "«Sie nimmt es sich»"),
      tf("Los chicos no pueden acercarse a los animales.", false, "«Ja, aber bitte nur Karotten»"),
    ], ["«auf dem Land» = en el campo; «im Land» = en el país."], []),
  ], "Tenés una granja en Alemania y recibís visitas. Tratás de usted. Le mostrás los animales al usuario, le contás tu día y le preguntás si viviría en el campo.", "Willkommen! Haben Sie keine Angst vor Kühen?", "¡Bienvenido/a! ¿No les tiene miedo a las vacas?"),

  unit("konzert-a2", "Un recital", "🎤", "A2", "Comprar entradas, encontrarse y contar cómo estuvo.", [
    lesson("a2-kz-band", "En la primera fila", "Organizar la ida a un recital y opinar.", "🎶", [
      v("Meine Lieblingsband spielt nächsten Monat hier.", "Mi banda favorita toca acá el mes que viene.", "🎸", "Meine Lieblingsband spielt nächsten Monat hier. Ich brauche sofort eine Karte!", "Mi banda favorita toca acá el mes que viene. ¡Necesito una entrada ya!"),
      v("Es gibt nur noch Stehplätze.", "Solo quedan lugares de pie.", "🧍", "Es gibt nur noch Stehplätze. Das macht mir nichts aus.", "Solo quedan lugares de pie. No me molesta."),
      v("Vor dem Eingang war eine lange Schlange.", "Delante de la entrada había una cola larga.", "🚶", "Vor dem Eingang war eine lange Schlange. Wir haben eine Stunde gewartet.", "Delante de la entrada había una cola larga. Esperamos una hora.", "«die Schlange»: serpiente y también cola de gente."),
      v("Ich habe alle Lieder mitgesungen.", "Canté todas las canciones.", "🎤", "Ich habe alle Lieder mitgesungen. Heute habe ich keine Stimme mehr.", "Canté todas las canciones. Hoy ya no tengo voz."),
      v("Von hier hinten sieht man fast nichts.", "Desde acá atrás no se ve casi nada.", "👀", "Von hier hinten sieht man fast nichts. Der Mann vor mir ist zwei Meter groß.", "Desde acá atrás no se ve casi nada. El hombre de adelante mide dos metros."),
      v("Das Konzert war jeden Euro wert.", "El recital valió cada euro.", "💯", "Das Konzert war jeden Euro wert. Sie haben drei Stunden gespielt.", "El recital valió cada euro. Tocaron tres horas."),
    ], [
      cz("Vor ___ Eingang war eine lange Schlange.", "Delante de la entrada había una cola larga.", ["dem", "den", "der", "das"], "dem", "Dónde: «vor» + dativo."),
      cz("Es gibt nur ___ Stehplätze.", "Solo quedan lugares de pie.", ["noch", "schon", "mehr", "auch"], "noch", "«nur noch» = ya solo quedan."),
      cz("Ich habe alle Lieder ___.", "Canté todas las canciones.", ["mitgesungen", "mitsingen", "gesingt", "mitgesingt"], "mitgesungen", "singen → gesungen."),
      cz("Das Konzert war jeden Euro ___.", "El recital valió cada euro.", ["wert", "teuer", "billig", "gut"], "wert", "«etwas wert sein» = valer."),
      { kind: "build", es: "Mi banda favorita toca acá el mes que viene", answer: "Meine Lieblingsband spielt nächsten Monat hier", extra: ["Mein", "nächste", "spielen"] },
      { kind: "write", es: "Decí que desde acá atrás no se ve casi nada.", references: ["Von hier hinten sieht man fast nichts", "Man sieht von hier hinten fast nichts"] },
      { kind: "dictation", de: "Das Konzert war jeden Euro wert", es: "El recital valió cada euro" },
      { kind: "speak", de: "Ich habe alle Lieder mitgesungen", es: "Canté todas las canciones" },
    ], "El día después", "Dos compañeros de trabajo", [
      ["f", "Anna", "Wie war das Konzert gestern?", "¿Cómo estuvo el recital ayer?"],
      ["m", "Max", "Toll! Ich habe alle Lieder mitgesungen.", "¡Genial! Canté todas las canciones."],
      ["f", "Anna", "Das hört man. Hast du die Band gut gesehen?", "Se nota. ¿Viste bien a la banda?"],
      ["m", "Max", "Von hinten sieht man fast nichts. Aber ich habe sie sehr gut gehört.", "Desde atrás no se ve casi nada. Pero la escuché muy bien."],
      ["f", "Anna", "Ich auch. Ich wohne neben der Halle.", "Yo también. Vivo al lado del estadio."],
    ], [
      ch("¿Por qué Anna también escuchó el recital?", ["Vive al lado", "Estaba en la primera fila", "Lo vio por tele", "Trabaja ahí"], "«Ich wohne neben der Halle»"),
      ch("¿Cómo está la voz de Max?", ["Se nota que cantó mucho", "Perfecta", "Está enfermo", "No se sabe"], "«Das hört man»"),
      tf("Max vio muy bien a la banda.", false, "«Von hinten sieht man fast nichts»"),
    ], ["«nur noch» = solo quedan: «Es gibt nur noch zwei Karten»."], []),
  ], "Sos un/a amigo/a alemán/a fanático/a de los recitales. Tuteás (du). Querés ir a uno con el usuario; le preguntás qué música le gusta y organizan entradas y encuentro.", "Hey! Kommst du mit zum Konzert?", "¡Ey! ¿Venís al recital?"),

  unit("backen-a2", "Una torta de cumpleaños", "🎂", "A2", "Seguir una receta de torta y pedir ingredientes.", [
    lesson("a2-ba-kuchen", "Primero, los huevos", "Explicar pasos y reaccionar cuando algo falta.", "🥚", [
      v("Zuerst schlage ich drei Eier auf.", "Primero rompo tres huevos.", "🥚", "Zuerst schlage ich drei Eier auf. Dann kommt der Zucker dazu.", "Primero rompo tres huevos. Después se agrega el azúcar."),
      v("Der Kuchen muss vierzig Minuten in den Ofen.", "La torta tiene que ir cuarenta minutos al horno.", "🔥", "Der Kuchen muss vierzig Minuten in den Ofen. Mach die Tür nicht auf!", "La torta tiene que ir cuarenta minutos al horno. ¡No abras la puerta!"),
      v("Kannst du mir etwas Mehl leihen?", "¿Me podés prestar un poco de harina?", "🥣", "Kannst du mir etwas Mehl leihen? Meins ist leer.", "¿Me podés prestar un poco de harina? A mí se me terminó."),
      v("Der Teig ist noch zu flüssig.", "La masa todavía está demasiado líquida.", "💧", "Der Teig ist noch zu flüssig. Gib mehr Mehl dazu.", "La masa todavía está demasiado líquida. Agregale más harina."),
      v("Lass den Kuchen erst abkühlen.", "Dejá que la torta se enfríe primero.", "🧁", "Lass den Kuchen erst abkühlen. Er ist noch ganz heiß.", "Dejá que la torta se enfríe primero. Todavía está muy caliente."),
      v("Er sieht nicht schön aus, schmeckt aber gut.", "No es linda, pero es rica.", "😋", "Er sieht nicht schön aus, schmeckt aber gut. Das ist die Hauptsache.", "No es linda, pero es rica. Eso es lo principal."),
    ], [
      cz("Der Kuchen muss vierzig Minuten in ___ Ofen.", "La torta tiene que ir cuarenta minutos al horno.", ["den", "dem", "der", "das"], "den", "Hacia adentro: acusativo."),
      cz("Zuerst ___ ich drei Eier auf.", "Primero rompo tres huevos.", ["schlage", "schläge", "schlagen", "lege"], "schlage", "«Eier aufschlagen» = romper huevos."),
      cz("___ den Kuchen erst abkühlen.", "Dejá que la torta se enfríe primero.", ["Lass", "Lässt", "Lassen", "Lasse"], "Lass", "Imperativo de «lassen» con «du»."),
      cz("Kannst du ___ etwas Mehl leihen?", "¿Me podés prestar un poco de harina?", ["mir", "mich", "ich", "mein"], "mir", "A mí: dativo."),
      { kind: "build", es: "La masa todavía está demasiado líquida", answer: "Der Teig ist noch zu flüssig", extra: ["schon", "Die", "fest"] },
      { kind: "write", es: "Decile a alguien que deje enfriar la torta primero.", references: ["Lass den Kuchen erst abkühlen", "Lass den Kuchen zuerst abkühlen"] },
      { kind: "dictation", de: "Zuerst schlage ich drei Eier auf", es: "Primero rompo tres huevos" },
      { kind: "speak", de: "Kannst du mir etwas Mehl leihen", es: "¿Me podés prestar un poco de harina?" },
    ], "Falta harina", "Un vecino toca el timbre", [
      ["m", "Jan", "Hallo Lea! Kannst du mir etwas Mehl leihen?", "¡Hola, Lea! ¿Me podés prestar un poco de harina?"],
      ["f", "Lea", "Klar. Was backst du denn?", "Claro. ¿Y qué estás horneando?"],
      ["m", "Jan", "Einen Kuchen. Hast du auch Eier, Zucker und Butter?", "Una torta. ¿También tenés huevos, azúcar y manteca?"],
      ["f", "Lea", "Was hast du denn selbst?", "¿Y vos qué tenés?"],
      ["m", "Jan", "Einen Ofen und sehr viel Hunger.", "Un horno y muchísima hambre."],
    ], [
      ch("¿Qué ingredientes tiene Jan en casa?", ["Ninguno", "Huevos", "Harina y azúcar", "Manteca"], "«Einen Ofen und sehr viel Hunger»"),
      ch("¿Qué quiere hacer?", ["Una torta", "Una pizza", "Pan", "Una sopa"], "«Einen Kuchen»"),
      tf("Lea le niega la harina.", false, "«Klar»"),
    ], ["Para ordenar: «Zuerst …, dann …, danach …, am Ende …». El verbo va en segundo lugar."], []),
  ], "Sos el/la abuelo/a alemán/a del usuario. Tuteás (du). Le enseñás a hacer una torta paso a paso y le preguntás qué ingredientes tiene en casa.", "Hallo! Hast du schon alles auf dem Tisch?", "¡Hola! ¿Ya tenés todo en la mesa?"),
];

const R: Record<string, Lesson> = {
  "winter-a2": reading("Der Schneemann mit dem Schal", "Leer sobre un muñeco de nieve muy querido.", [], [], "Herr Weiß",
    ["Es hat die ganze Nacht geschneit. Am Morgen bauen Mia und Tim einen Schneemann vor dem Haus. Er bekommt eine Karotte, einen alten Hut und Papas neuen Schal. Papa sucht den Schal den ganzen Tag. «Mir ist kalt», sagt er.", "Am Abend sieht er den Schneemann durch das Fenster. Er geht hinaus und will den Schal holen. Aber da kommt die Nachbarin Frau Lenz und sagt: «Wie nett! Sie denken sogar an den Schneemann.» Papa lächelt und lässt den Schal dort. Eine Woche später ist der Schnee weg. Auf der Wiese liegen ein Hut, ein Schal und eine sehr alte Karotte."],
    ["Nevó toda la noche. A la mañana, Mia y Tim hacen un muñeco de nieve delante de la casa. Le ponen una zanahoria, un sombrero viejo y la bufanda nueva de papá. Papá busca la bufanda todo el día. «Tengo frío», dice.", "A la noche ve el muñeco por la ventana. Sale y quiere buscar la bufanda. Pero entonces viene la vecina, la señora Lenz, y dice: «¡Qué amable! Hasta piensa en el muñeco de nieve». Papá sonríe y deja la bufanda ahí. Una semana después, la nieve se fue. En el pasto quedan un sombrero, una bufanda y una zanahoria muy vieja."],
    [ch("¿Qué busca el papá?", ["Su bufanda", "Su sombrero", "Sus llaves", "A los chicos"], "«Papa sucht den Schal»"),
     ch("¿Por qué deja la bufanda en el muñeco?", ["Por lo que dijo la vecina", "Está mojada", "No le gusta", "Tiene otra"], "«Sie denken sogar an den Schneemann»"),
     ch("¿Qué queda una semana después?", ["Un sombrero, una bufanda y una zanahoria", "El muñeco entero", "Nada", "Solo nieve"], "«ein Hut, ein Schal und eine sehr alte Karotte»"),
     tf("La bufanda era vieja.", false, "«Papas neuen Schal»"),
     tf("Los chicos hicieron el muñeco a la mañana.", true, "«Am Morgen bauen Mia und Tim …»"),
     tf("La vecina se enoja.", false, "«Wie nett!»")]),
  "bauernhof-a2": reading("Eine Woche auf dem Land", "Leer sobre un hombre de ciudad en una granja.", [], [], "Tom und die Kühe",
    ["Tom arbeitet in einem Büro und möchte einmal richtig Ruhe haben. Also macht er eine Woche Urlaub auf einem Bauernhof. In der ersten Nacht schläft er wunderbar. Um fünf Uhr ist die Ruhe vorbei: Die Kühe werden gemolken, und ein Hahn sitzt direkt vor seinem Fenster.", "Am zweiten Tag hilft Tom im Stall. Es riecht nach Kuh, und er ist sehr müde. Am dritten Tag darf er den Traktor fahren. Am siebten Tag möchte er nicht mehr nach Hause. «Auf dem Bauernhof gibt es nie Urlaub», sagt die Bäuerin. «Für mich schon», sagt Tom. Heute hört er im Büro jeden Morgen einen Hahn, aber nur auf dem Handy."],
    ["Tom trabaja en una oficina y quiere tener por una vez tranquilidad de verdad. Así que se toma una semana de vacaciones en una granja. La primera noche duerme de maravilla. A las cinco se acabó la tranquilidad: ordeñan a las vacas, y un gallo está justo delante de su ventana.", "El segundo día, Tom ayuda en el establo. Hay olor a vaca y él está muy cansado. El tercer día puede manejar el tractor. El séptimo día ya no quiere volver a casa. «En la granja nunca hay vacaciones», dice la granjera. «Para mí sí», dice Tom. Hoy, en la oficina, oye un gallo todas las mañanas, pero solo en el celular."],
    [ch("¿Qué buscaba Tom?", ["Tranquilidad", "Trabajo", "Una casa", "Comprar huevos"], "«einmal richtig Ruhe haben»"),
     ch("¿Qué lo despierta?", ["Las vacas y el gallo", "El tractor", "La granjera", "El teléfono"], "«Um fünf Uhr ist die Ruhe vorbei»"),
     ch("¿Qué puede hacer el tercer día?", ["Manejar el tractor", "Dormir hasta tarde", "Volver a casa", "Vender huevos"], "«darf er den Traktor fahren»"),
     tf("Tom se quiere ir después del primer día.", false, "«Am siebten Tag möchte er nicht mehr nach Hause»"),
     tf("Tom trabaja en una oficina.", true, "«in einem Büro»"),
     tf("Hoy Tom tiene un gallo de verdad en la oficina.", false, "«nur auf dem Handy»")]),
  "konzert-a2": reading("Die falsche Halle", "Leer sobre una noche de recital con sorpresa.", [], [], "Eine Karte für Eva",
    ["Evas Lieblingsband spielt heute in der Stadt. Es gibt nur noch Stehplätze, aber das ist ihr egal. Vor dem Eingang ist eine lange Schlange. Eva wartet eine Stunde. Dann geht sie hinein, kauft ein Wasser und stellt sich ganz nach vorn.", "Das Licht geht aus. Auf die Bühne kommen dreißig Männer mit weißen Haaren und singen ein altes Lied vom Meer. Eva ist in der falschen Halle! Ihre Band spielt nebenan. Aber sie steht ganz vorn, und ein Sänger lächelt sie an. Also bleibt sie. Am Ende kennt sie alle Lieder, und das Konzert war jeden Euro wert. Nächsten Monat singen sie wieder. Eva hat schon eine Karte."],
    ["La banda favorita de Eva toca hoy en la ciudad. Solo quedan lugares de pie, pero no le importa. Delante de la entrada hay una cola larga. Eva espera una hora. Después entra, compra un agua y se pone bien adelante.", "Se apaga la luz. Al escenario suben treinta hombres de pelo blanco y cantan una vieja canción del mar. ¡Eva está en la sala equivocada! Su banda toca al lado. Pero ella está bien adelante, y un cantante le sonríe. Así que se queda. Al final conoce todas las canciones, y el recital valió cada euro. El mes que viene cantan otra vez. Eva ya tiene entrada."],
    [ch("¿A quién escucha Eva al final?", ["A un coro de hombres mayores", "A su banda favorita", "A un pianista", "A nadie"], "«dreißig Männer mit weißen Haaren»"),
     ch("¿Por qué no ve a su banda?", ["Está en la sala equivocada", "Se canceló", "Llegó tarde", "Perdió la entrada"], "«Eva ist in der falschen Halle!»"),
     ch("¿Qué hace para el mes que viene?", ["Compra otra entrada para el coro", "Pide el dinero", "Va a ver a su banda", "Nada"], "«Eva hat schon eine Karte»"),
     tf("Eva esperó una hora.", true, "«Eva wartet eine Stunde»"),
     tf("Eva se va enseguida.", false, "«Also bleibt sie»"),
     tf("Tenía un asiento.", false, "«nur noch Stehplätze»")]),
  "backen-a2": reading("Der Kuchen für Oma", "Leer sobre una torta con un ingrediente equivocado.", [], [], "Salz oder Zucker?",
    ["Oma wird achtzig, und Tim möchte einen Kuchen backen. Zuerst schlägt er drei Eier auf. Der Teig ist zu flüssig, also gibt er mehr Mehl dazu. Dann kommt der Kuchen vierzig Minuten in den Ofen. Er sieht wunderschön aus.", "Alle singen, und Oma nimmt das erste Stück. Sie isst langsam und sagt: «Interessant.» Dann probiert Tim. Oh nein, das war Salz und kein Zucker! Tim wird ganz rot. Aber Oma lacht und erzählt: «Zu meiner Hochzeit habe ich genau den gleichen Kuchen gemacht. Dein Opa hat drei Stücke gegessen. Da wusste ich, dass er mich wirklich liebt.» Tim isst sein Stück ganz auf."],
    ["La abuela cumple ochenta y Tim quiere hacer una torta. Primero rompe tres huevos. La masa está demasiado líquida, así que agrega más harina. Después la torta va cuarenta minutos al horno. Se ve hermosa.", "Todos cantan, y la abuela agarra el primer pedazo. Come despacio y dice: «Interesante». Entonces prueba Tim. ¡Ay, no, era sal y no azúcar! Tim se pone muy colorado. Pero la abuela se ríe y cuenta: «Para mi casamiento hice exactamente la misma torta. Tu abuelo comió tres pedazos. Ahí supe que me quería de verdad». Tim se come todo su pedazo."],
    [ch("¿Qué error cometió Tim?", ["Puso sal en vez de azúcar", "Quemó la torta", "Olvidó los huevos", "Puso poca harina"], "«das war Salz und kein Zucker!»"),
     ch("¿Cómo reacciona la abuela?", ["Se ríe y cuenta una historia", "Se enoja", "Llora", "Tira la torta"], "«Aber Oma lacht und erzählt»"),
     ch("¿Cuántos pedazos comió el abuelo aquella vez?", ["Tres", "Uno", "Ninguno", "Ocho"], "«drei Stücke gegessen»"),
     tf("La abuela cumple setenta.", false, "«wird achtzig»"),
     tf("La torta era linda por fuera.", true, "«Er sieht wunderschön aus»"),
     tf("Tim deja su pedazo.", false, "«isst sein Stück ganz auf»")]),
};

const P: Record<string, Lesson> = {
  "winter-a2": practice("el invierno", "Repasar frío y nieve con situaciones nuevas.", [
    pcz("___ ist zu warm, ich mache das Fenster auf.", "Tengo demasiado calor, abro la ventana.", ["Mir", "Ich", "Mich", "Mein"], "Mir", "«mir ist warm»."),
    pcz("Gestern ___ es den ganzen Tag geregnet.", "Ayer llovió todo el día.", ["hat", "ist", "war", "wird"], "hat", "Tiempo: Perfekt con «haben»."),
    pcz("Wasch ___ bitte die Hände.", "Lavate las manos, por favor.", ["dir", "dich", "du", "deine"], "dir", "Con objeto directo, dativo."),
    qz("Ves hielo en la vereda. ¿Qué le decís a tu amiga?", ["Pass auf, der Boden ist glatt!", "Der Schneemann ist groß!", "Mir ist warm!", "Der Bus ist neu!"], "Pass auf, der Boden ist glatt!", "«glatt» = resbaloso."),
    { kind: "build", es: "Ponete una campera abrigada", answer: "Zieh dir eine warme Jacke an", extra: ["dich", "warmen", "aus"] },
    { kind: "write", es: "Decí que hicieron un muñeco de nieve.", references: ["Wir haben einen Schneemann gebaut", "Wir haben einen Schneemann gemacht"] },
    { kind: "dictation", de: "Der Bus kommt wegen des Schnees später", es: "El colectivo viene más tarde por la nieve" },
    { kind: "speak", de: "Es hat die ganze Nacht geschneit", es: "Nevó toda la noche" },
  ], "Llegar tarde", "Un empleado y su jefa", [
    ["m", "Tom", "Guten Morgen, Frau Beck. Der Bus kommt wegen des Schnees später.", "Buen día, señora Beck. El colectivo viene más tarde por la nieve."],
    ["f", "Frau Beck", "Kein Problem, Tom. Wo sind Sie jetzt?", "No hay problema, Tom. ¿Dónde está ahora?"],
    ["m", "Tom", "An der Haltestelle. Mir ist sehr kalt.", "En la parada. Tengo mucho frío."],
    ["f", "Frau Beck", "Heute ist Samstag, Tom. Gehen Sie wieder ins Bett!", "Hoy es sábado, Tom. ¡Vuelva a la cama!"],
  ], [
    ch("¿Por qué no tiene que ir Tom a trabajar?", ["Es sábado", "Hay demasiada nieve", "Está enfermo", "La oficina cerró"], "«Heute ist Samstag, Tom»"),
    ch("¿Dónde está Tom?", ["En la parada", "En la cama", "En la oficina", "En el colectivo"], "«An der Haltestelle»"),
    tf("La jefa se enoja con Tom.", false, "«Kein Problem, Tom»"),
  ]),
  "bauernhof-a2": practice("la granja", "Repasar la vida en el campo con situaciones nuevas.", [
    pcz("Das Parfüm riecht ___ Blumen.", "El perfume huele a flores.", ["nach", "von", "zu", "auf"], "nach", "«riechen nach»."),
    pcz("Wir wohnen ___ dem Land.", "Vivimos en el campo.", ["auf", "in", "an", "zu"], "auf", "«auf dem Land»."),
    pcz("Kannst du bitte die Katze ___?", "¿Podés darle de comer a la gata?", ["füttern", "fressen", "essen", "gefüttert"], "füttern", "Dar de comer a un animal."),
    qz("Querés huevos frescos en una granja. ¿Qué preguntás?", ["Verkaufen Sie auch Eier?", "Riecht es nach Kuh?", "Wo sind Sie aufgewachsen?", "Haben Sie Urlaub?"], "Verkaufen Sie auch Eier?", "Muchas granjas venden directo."),
    { kind: "build", es: "Acá hay olor a vaca", answer: "Hier riecht es nach Kuh", extra: ["von", "riechen", "Hund"] },
    { kind: "write", es: "Decí que en la granja nunca hay vacaciones.", references: ["Auf dem Bauernhof gibt es nie Urlaub", "Es gibt auf dem Bauernhof nie Urlaub"] },
    { kind: "dictation", de: "Ich bin auf dem Land aufgewachsen", es: "Me crié en el campo" },
    { kind: "speak", de: "Wir verkaufen unsere Eier selbst", es: "Nosotros mismos vendemos nuestros huevos" },
  ], "La tienda de la granja", "Un cliente y una granjera", [
    ["m", "Max", "Guten Tag! Ich hätte gern zehn Eier.", "¡Buen día! Quisiera diez huevos."],
    ["f", "Frau Lenz", "Heute habe ich nur neun.", "Hoy tengo solo nueve."],
    ["m", "Max", "Kein Problem, ich nehme neun.", "No hay problema, llevo nueve."],
    ["f", "Frau Lenz", "Oder Sie warten kurz. Berta sitzt schon seit zehn Minuten.", "O espera un ratito. Berta ya está sentada hace diez minutos."],
  ], [
    ch("¿Quién es Berta?", ["Una gallina", "Una clienta", "La hija", "Una vaca"], "Está por poner el huevo que falta."),
    ch("¿Cuántos huevos hay?", ["Nueve", "Diez", "Diecinueve", "Ninguno"], "«nur neun»"),
    tf("Max acepta llevar nueve.", true, "«ich nehme neun»"),
  ]),
  "konzert-a2": practice("recitales", "Repasar entradas y opiniones con situaciones nuevas.", [
    pcz("Wir haben nur ___ zwei Tage Zeit.", "Ya solo tenemos dos días.", ["noch", "schon", "mehr", "auch"], "noch", "«nur noch» = ya solo."),
    pcz("Vor ___ Kino steht ein Taxi.", "Delante del cine hay un taxi.", ["dem", "das", "den", "der"], "dem", "«vor» + dativo (dónde)."),
    pcz("Sie hat ein schönes Lied ___.", "Ella cantó una canción linda.", ["gesungen", "gesingt", "singen", "gesang"], "gesungen", "singen → gesungen."),
    qz("«Das war jeden Euro wert» significa que…", ["valió lo que costó", "fue muy barato", "salió un euro", "fue una estafa"], "valió lo que costó", "Elogio: el precio se justificó."),
    { kind: "build", es: "Solo quedan lugares de pie", answer: "Es gibt nur noch Stehplätze", extra: ["geben", "schon", "Sitzplätze"] },
    { kind: "write", es: "Decí que cantaste todas las canciones.", references: ["Ich habe alle Lieder mitgesungen", "Ich habe alle Lieder gesungen"] },
    { kind: "dictation", de: "Vor dem Eingang war eine lange Schlange", es: "Delante de la entrada había una cola larga" },
    { kind: "speak", de: "Von hier hinten sieht man fast nichts", es: "Desde acá atrás no se ve casi nada" },
  ], "Llamada desde el recital", "Una hija y su padre", [
    ["f", "Mia", "Papa! Hörst du das? Meine Lieblingsband!", "¡Papá! ¿Escuchás eso? ¡Mi banda favorita!"],
    ["m", "Papa", "Ich höre nur Lärm. Wo bist du?", "Solo escucho ruido. ¿Dónde estás?"],
    ["f", "Mia", "Ganz vorn, vor der Bühne!", "¡Bien adelante, delante del escenario!"],
    ["m", "Papa", "Schön. Und wo ist mein Auto?", "Qué lindo. ¿Y dónde está mi auto?"],
  ], [
    ch("¿Dónde está Mia?", ["Delante del escenario", "En el auto", "En casa", "En la cola"], "«Ganz vorn, vor der Bühne!»"),
    ch("¿Qué le preocupa al papá?", ["Su auto", "El ruido", "La hora", "La entrada"], "«wo ist mein Auto?»"),
    tf("Al papá le encanta la música.", false, "«Ich höre nur Lärm»"),
  ]),
  "backen-a2": practice("tortas", "Repasar recetas con situaciones nuevas.", [
    pcz("Stell die Milch in ___ Kühlschrank.", "Poné la leche en la heladera.", ["den", "dem", "der", "das"], "den", "Hacia adentro: acusativo."),
    pcz("___ mich bitte schlafen!", "¡Dejame dormir, por favor!", ["Lass", "Lässt", "Lassen", "Gelassen"], "Lass", "Imperativo con «du»."),
    pcz("Kannst du ___ helfen?", "¿Me podés ayudar?", ["mir", "mich", "ich", "mein"], "mir", "«helfen» + dativo."),
    qz("La masa está muy líquida. ¿Qué agregás?", ["Mehl", "Wasser", "Milch", "Saft"], "Mehl", "La harina la espesa."),
    { kind: "build", es: "No es linda, pero es rica", answer: "Er sieht nicht schön aus, schmeckt aber gut", extra: ["schmecken", "sondern", "an"] },
    { kind: "write", es: "Pedile a alguien que te preste un poco de harina.", references: ["Kannst du mir etwas Mehl leihen", "Kannst du mir ein bisschen Mehl leihen"] },
    { kind: "dictation", de: "Lass den Kuchen erst abkühlen", es: "Dejá que la torta se enfríe primero" },
    { kind: "speak", de: "Der Kuchen muss vierzig Minuten in den Ofen", es: "La torta tiene que ir cuarenta minutos al horno" },
  ], "La sorpresa", "Una pareja en la cocina", [
    ["f", "Eva", "Was riecht hier so gut?", "¿Qué huele tan rico acá?"],
    ["m", "Tom", "Nichts! Geh nicht in die Küche!", "¡Nada! ¡No vayas a la cocina!"],
    ["f", "Eva", "Backst du mir einen Kuchen? Ich habe erst im Mai Geburtstag.", "¿Me estás haciendo una torta? Mi cumpleaños es recién en mayo."],
    ["m", "Tom", "Ich weiß. Ich übe schon mal.", "Ya sé. Voy practicando."],
  ], [
    ch("¿Por qué hornea Tom?", ["Está practicando", "Es el cumpleaños de Eva", "Tiene hambre", "Vienen invitados"], "«Ich übe schon mal»"),
    ch("¿Cuándo cumple años Eva?", ["En mayo", "Hoy", "En marzo", "Mañana"], "«erst im Mai»"),
    tf("A Eva no le gusta el olor.", false, "«Was riecht hier so gut?»"),
  ]),
};

const L: Record<string, Lesson> = {
  "winter-a2": listening("planes para el sábado con nieve", "Seguir una charla larga sobre el invierno.", "Por teléfono", "Dos amigos", [
    ["m", "Jan", "Hallo Anna! Hast du den Schnee gesehen?", "¡Hola, Anna! ¿Viste la nieve?"],
    ["f", "Anna", "Ja, es hat die ganze Nacht geschneit. Ich komme nicht aus dem Haus!", "Sí, nevó toda la noche. ¡No puedo salir de casa!"],
    ["m", "Jan", "Warum nicht?", "¿Por qué no?"],
    ["f", "Anna", "Vor meiner Tür liegt ein halber Meter.", "Delante de mi puerta hay medio metro."],
    ["m", "Jan", "Ich helfe dir. Und dann gehen wir in den Park.", "Te ayudo. Y después vamos al parque."],
    ["f", "Anna", "Gern. Hast du noch den alten Schlitten?", "Con gusto. ¿Todavía tenés el trineo viejo?"],
    ["m", "Jan", "Ja, im Keller. Er ist älter als ich.", "Sí, en el sótano. Es más viejo que yo."],
    ["f", "Anna", "Zieh dir warme Schuhe an, der Weg ist glatt.", "Ponete zapatos abrigados, el camino está resbaloso."],
    ["m", "Jan", "Mache ich. Ich bin um zwei bei dir.", "Dale. A las dos estoy en tu casa."],
    ["f", "Anna", "Fährt der Bus denn?", "¿Y anda el colectivo?"],
    ["m", "Jan", "Nein. Ich komme mit dem Schlitten.", "No. Voy con el trineo."],
    ["f", "Anna", "Aber du wohnst unten und ich oben auf dem Berg!", "¡Pero vos vivís abajo y yo arriba, en la montaña!"],
  ], [
    ch("¿Cuánta nieve hay delante de la puerta de Anna?", ["Medio metro", "Un metro", "Dos metros", "Muy poca"], "«ein halber Meter»"),
    ch("¿Dónde está el trineo?", ["En el sótano", "En el parque", "En lo de Anna", "En el auto"], "«im Keller»"),
    ch("¿A qué hora llega Jan?", ["A las dos", "A las doce", "A las diez", "A las tres"], "«Ich bin um zwei bei dir»"),
    ch("¿Por qué es mala idea ir en trineo?", ["Tiene que subir", "Está roto", "No hay nieve", "Es de noche"], "«du wohnst unten und ich oben»"),
    tf("El colectivo funciona normalmente.", false, "«Fährt der Bus denn?» – «Nein»"),
    tf("Jan quiere ayudar a Anna.", true, "«Ich helfe dir»"),
  ]),
  "bauernhof-a2": listening("un día en la granja", "Seguir una visita guiada larga.", "En la granja", "Una granjera y un visitante", [
    ["f", "Frau Beck", "Willkommen! Das hier sind unsere Kühe.", "¡Bienvenido! Estas de acá son nuestras vacas."],
    ["m", "Pablo", "Wie viele haben Sie?", "¿Cuántas tiene?"],
    ["f", "Frau Beck", "Sechzig. Sie werden zweimal am Tag gemolken.", "Sesenta. Las ordeñamos dos veces por día."],
    ["m", "Pablo", "Wann stehen Sie denn auf?", "¿Y a qué hora se levanta?"],
    ["f", "Frau Beck", "Um halb fünf. Auch am Sonntag.", "A las cuatro y media. También los domingos."],
    ["m", "Pablo", "Und wann haben Sie Urlaub?", "¿Y cuándo tiene vacaciones?"],
    ["f", "Frau Beck", "Letztes Mal vor sechs Jahren. Drei Tage am Meer.", "La última vez, hace seis años. Tres días en el mar."],
    ["m", "Pablo", "Hat es Ihnen gefallen?", "¿Le gustó?"],
    ["f", "Frau Beck", "Ja, aber es hat nicht nach Kuh gerochen. Ich konnte nicht schlafen.", "Sí, pero no había olor a vaca. No podía dormir."],
    ["m", "Pablo", "Verkaufen Sie auch Käse?", "¿También vende queso?"],
    ["f", "Frau Beck", "Natürlich, dort im kleinen Haus. Vorsicht, die Ziege!", "Por supuesto, ahí en la casita. ¡Cuidado, la cabra!"],
    ["m", "Pablo", "Hey! Das war mein Hut!", "¡Ey! ¡Ese era mi sombrero!"],
  ], [
    ch("¿Cuántas vacas tiene?", ["Sesenta", "Dieciséis", "Seis", "Veinte"], "«Sechzig»"),
    ch("¿A qué hora se levanta?", ["A las cuatro y media", "A las cinco y media", "A las cinco", "A las seis"], "«Um halb fünf»"),
    ch("¿Por qué no podía dormir en el mar?", ["Extrañaba el olor a vaca", "Había mucho ruido", "Hacía calor", "Estaba enferma"], "«es hat nicht nach Kuh gerochen»"),
    ch("¿Qué se come la cabra?", ["El sombrero de Pablo", "El queso", "Una zanahoria", "El mapa"], "«Das war mein Hut!»"),
    tf("Los domingos descansa.", false, "«Auch am Sonntag»"),
    tf("Sus últimas vacaciones fueron hace seis años.", true, "«vor sechs Jahren»"),
  ]),
  "konzert-a2": listening("las entradas para el recital", "Seguir una compra larga por teléfono.", "Por teléfono", "Un vendedor y una clienta", [
    ["m", "Herr Said", "Konzertkasse, guten Tag!", "Boletería de recitales, ¡buen día!"],
    ["f", "Lea", "Guten Tag! Haben Sie noch Karten für Freitag?", "¡Buen día! ¿Todavía tiene entradas para el viernes?"],
    ["m", "Herr Said", "Für Freitag gibt es nur noch Stehplätze.", "Para el viernes solo quedan lugares de pie."],
    ["f", "Lea", "Und am Samstag?", "¿Y el sábado?"],
    ["m", "Herr Said", "Am Samstag habe ich noch zwei Sitzplätze, ganz hinten.", "El sábado me quedan dos asientos, bien atrás."],
    ["f", "Lea", "Von dort sieht man fast nichts, oder?", "Desde ahí no se ve casi nada, ¿no?"],
    ["m", "Herr Said", "Doch, es gibt große Bildschirme.", "Sí se ve, hay pantallas grandes."],
    ["f", "Lea", "Was kosten die Plätze?", "¿Cuánto cuestan los lugares?"],
    ["m", "Herr Said", "Stehplätze fünfunddreißig Euro, Sitzplätze sechzig.", "De pie, treinta y cinco euros; con asiento, sesenta."],
    ["f", "Lea", "Dann nehme ich zwei Stehplätze für Freitag.", "Entonces llevo dos lugares de pie para el viernes."],
    ["m", "Herr Said", "Gern. Kommen Sie früh, die Schlange ist immer lang.", "Con gusto. Venga temprano, la cola siempre es larga."],
    ["f", "Lea", "Kein Problem, ich bringe meine Mutter mit. Sie kann sehr gut drängeln.", "No hay problema, llevo a mi mamá. Es muy buena colándose."],
  ], [
    ch("¿Para qué día compra Lea?", ["Para el viernes", "Para el sábado", "Para el domingo", "Para el jueves"], "«zwei Stehplätze für Freitag»"),
    ch("¿Cuánto cuesta un lugar de pie?", ["35 euros", "53 euros", "60 euros", "16 euros"], "«fünfunddreißig Euro»"),
    ch("¿Dónde están los asientos del sábado?", ["Bien atrás", "Adelante", "En el medio", "En el balcón"], "«ganz hinten»"),
    ch("¿Con quién va Lea?", ["Con su mamá", "Con una amiga", "Sola", "Con su novio"], "«ich bringe meine Mutter mit»"),
    tf("El sábado ya no queda ningún lugar.", false, "«noch zwei Sitzplätze»"),
    tf("Hay pantallas grandes.", true, "«es gibt große Bildschirme»"),
  ]),
  "backen-a2": listening("una receta por teléfono", "Seguir una receta larga paso a paso.", "Por teléfono", "Una abuela y su nieto", [
    ["f", "Oma", "Hallo Max! Willst du heute meinen Apfelkuchen backen?", "¡Hola, Max! ¿Hoy querés hacer mi torta de manzana?"],
    ["m", "Max", "Ja, Oma. Was mache ich zuerst?", "Sí, abuela. ¿Qué hago primero?"],
    ["f", "Oma", "Zuerst schlägst du vier Eier auf.", "Primero rompés cuatro huevos."],
    ["m", "Max", "Ich habe nur drei.", "Tengo solo tres."],
    ["f", "Oma", "Dann nimmst du drei und etwas Milch. Wie viel Zucker hast du?", "Entonces usás tres y un poco de leche. ¿Cuánta azúcar tenés?"],
    ["m", "Max", "Zweihundert Gramm.", "Doscientos gramos."],
    ["f", "Oma", "Das ist genug. Dann kommen das Mehl und die Butter dazu.", "Es suficiente. Después se agregan la harina y la manteca."],
    ["m", "Max", "Der Teig ist noch zu flüssig, Oma.", "La masa todavía está demasiado líquida, abuela."],
    ["f", "Oma", "Dann gib mehr Mehl dazu. Und jetzt fünfzig Minuten in den Ofen.", "Entonces agregale más harina. Y ahora, cincuenta minutos al horno."],
    ["m", "Max", "Und die Äpfel?", "¿Y las manzanas?"],
    ["f", "Oma", "Ach ja, die Äpfel! Die kommen vorher in den Teig.", "¡Ah, sí, las manzanas! Van antes, en la masa."],
    ["m", "Max", "Zu spät. Der Kuchen ist im Ofen. Ich esse die Äpfel dazu.", "Demasiado tarde. La torta está en el horno. Como las manzanas aparte."],
  ], [
    ch("¿Cuántos huevos tiene Max?", ["Tres", "Cuatro", "Dos", "Ninguno"], "«Ich habe nur drei»"),
    ch("¿Cuánto tiempo va al horno?", ["Cincuenta minutos", "Quince minutos", "Cuarenta minutos", "Una hora"], "«fünfzig Minuten in den Ofen»"),
    ch("¿Qué se olvidaron?", ["Las manzanas", "El azúcar", "La harina", "La manteca"], "«Und die Äpfel?»"),
    ch("¿Qué agrega Max porque la masa está líquida?", ["Harina", "Leche", "Agua", "Azúcar"], "«Dann gib mehr Mehl dazu»"),
    tf("Tiene doscientos gramos de azúcar.", true, "«Zweihundert Gramm»"),
    tf("Max tira las manzanas.", false, "«Ich esse die Äpfel dazu»"),
  ]),
};

const T: Record<string, Lesson> = {
  "winter-a2": thema("palabras del invierno", "⛷️", "Sumar palabras sobre nieve y frío.", ["Estas palabras aparecen cuando nieva."], ["Invierno."], [
    w("der Schlitten", "el trineo", "🛷", "Der Schlitten steht das ganze Jahr im Keller.", "El trineo está todo el año en el sótano."),
    w("die Piste", "la pista (de esquí)", "⛷️", "Die Piste ist heute gesperrt.", "La pista hoy está cerrada."),
    w("die Skihose", "el pantalón de esquí", "👖", "Die Skihose passt mir nicht mehr.", "El pantalón de esquí ya no me entra."),
  ], [
    cz("Der ___ steht das ganze Jahr im Keller.", "El trineo está todo el año en el sótano.", ["Schlitten", "Schlüssel", "Schluss", "Schmuck"], "Schlitten", "Baja solo por la nieve."),
    cz("Die ___ ist heute gesperrt.", "La pista hoy está cerrada.", ["Piste", "Post", "Pizza", "Puppe"], "Piste", "Ahí se esquía."),
    { kind: "build", es: "El pantalón de esquí ya no me entra", answer: "Die Skihose passt mir nicht mehr", extra: ["mich", "passen", "Der"] },
    { kind: "write", es: "Decí que la pista hoy está cerrada.", references: ["Die Piste ist heute gesperrt", "Heute ist die Piste gesperrt"] },
    { kind: "dictation", de: "Der Schlitten steht das ganze Jahr im Keller", es: "El trineo está todo el año en el sótano" },
  ], "Vacaciones de esquí", "Una pareja en la montaña", [
    ["f", "Eva", "Die Skihose passt mir nicht mehr.", "El pantalón de esquí ya no me entra."],
    ["m", "Max", "Und die Piste ist heute gesperrt.", "Y la pista hoy está cerrada."],
    ["f", "Eva", "Was machen wir dann?", "¿Entonces qué hacemos?"],
    ["m", "Max", "Käse essen. Deshalb passt dir ja die Hose nicht.", "Comer queso. Por eso justamente no te entra el pantalón."],
  ], [
    ch("¿Por qué no pueden esquiar?", ["La pista está cerrada", "No hay nieve", "Max está enfermo", "Perdieron los esquíes"], "«die Piste ist heute gesperrt»"),
    ch("¿Qué propone Max?", ["Comer queso", "Volver a casa", "Comprar un pantalón", "Dormir"], "«Käse essen»"),
    tf("A Eva el pantalón le queda perfecto.", false, "«passt mir nicht mehr»"),
  ]),
  "bauernhof-a2": thema("palabras de la granja", "🚜", "Sumar palabras sobre el campo.", ["Estas palabras aparecen en una granja."], ["Granja."], [
    w("der Traktor", "el tractor", "🚜", "Der Traktor ist älter als mein Vater.", "El tractor es más viejo que mi papá."),
    w("die Ziege", "la cabra", "🐐", "Die Ziege hat meinen Hut gefressen.", "La cabra se comió mi sombrero."),
    w("das Heu", "el heno", "🌾", "Das Heu muss trocken bleiben.", "El heno tiene que quedar seco."),
  ], [
    cz("Der ___ ist älter als mein Vater.", "El tractor es más viejo que mi papá.", ["Traktor", "Doktor", "Motor", "Fahrer"], "Traktor", "Máquina del campo."),
    cz("Die ___ hat meinen Hut gefressen.", "La cabra se comió mi sombrero.", ["Ziege", "Zeitung", "Zitrone", "Zahnbürste"], "Ziege", "Animal que come de todo."),
    { kind: "build", es: "El heno tiene que quedar seco", answer: "Das Heu muss trocken bleiben", extra: ["müssen", "nass", "Der"] },
    { kind: "write", es: "Decí que la cabra se comió tu sombrero.", references: ["Die Ziege hat meinen Hut gefressen", "Meinen Hut hat die Ziege gefressen"] },
    { kind: "dictation", de: "Der Traktor ist älter als mein Vater", es: "El tractor es más viejo que mi papá" },
  ], "Se viene la lluvia", "Un granjero y su hija", [
    ["m", "Herr Roth", "Schnell, es regnet gleich! Das Heu muss trocken bleiben.", "¡Rápido, ya llueve! El heno tiene que quedar seco."],
    ["f", "Lea", "Der Traktor startet nicht!", "¡El tractor no arranca!"],
    ["m", "Herr Roth", "Hast du nett mit ihm gesprochen?", "¿Le hablaste con cariño?"],
    ["f", "Lea", "Ja, Papa. Er ist trotzdem kaputt.", "Sí, papá. Igual está roto."],
  ], [
    ch("¿Qué problema tienen?", ["El tractor no arranca", "Falta heno", "Se escapó la cabra", "No llueve"], "«Der Traktor startet nicht!»"),
    ch("¿Por qué están apurados?", ["Va a llover", "Es de noche", "Vienen visitas", "Tienen hambre"], "«es regnet gleich!»"),
    tf("El heno se puede mojar sin problema.", false, "«muss trocken bleiben»"),
  ]),
  "konzert-a2": thema("palabras de recital", "🥁", "Sumar palabras sobre música en vivo.", ["Estas palabras aparecen en un recital."], ["Recital."], [
    w("die Vorband", "la banda soporte", "🥁", "Die Vorband war besser als die Hauptband.", "La banda soporte fue mejor que la principal."),
    w("der Schlagzeuger", "el baterista", "🥁", "Der Schlagzeuger hat sein T-Shirt ins Publikum geworfen.", "El baterista tiró su remera al público."),
    w("das Autogramm", "el autógrafo", "✍️", "Das Autogramm hängt jetzt über meinem Bett.", "El autógrafo ahora está colgado sobre mi cama."),
  ], [
    cz("Die ___ war besser als die Hauptband.", "La banda soporte fue mejor que la principal.", ["Vorband", "Vorwahl", "Vorsicht", "Vorstellung"], "Vorband", "Toca antes («vor») de la principal."),
    cz("Das ___ hängt jetzt über meinem Bett.", "El autógrafo ahora está colgado sobre mi cama.", ["Autogramm", "Programm", "Auto", "Gramm"], "Autogramm", "La firma de un famoso."),
    { kind: "build", es: "El baterista tiró su remera al público", answer: "Der Schlagzeuger hat sein T-Shirt ins Publikum geworfen", extra: ["ist", "seine", "im"] },
    { kind: "write", es: "Decí que la banda soporte fue mejor que la principal.", references: ["Die Vorband war besser als die Hauptband", "Die Vorband war viel besser als die Hauptband"] },
    { kind: "dictation", de: "Das Autogramm hängt jetzt über meinem Bett", es: "El autógrafo ahora está colgado sobre mi cama" },
  ], "Un autógrafo", "Una fan y un músico", [
    ["f", "Mia", "Entschuldigung, kann ich ein Autogramm haben?", "Disculpá, ¿me das un autógrafo?"],
    ["m", "Jan", "Von mir? Gern! Wo soll ich schreiben?", "¿Mío? ¡Con gusto! ¿Dónde escribo?"],
    ["f", "Mia", "Hier. Sie sind doch der Schlagzeuger, oder?", "Acá. Usted es el baterista, ¿no?"],
    ["m", "Jan", "Nein, ich verkaufe hier die Getränke.", "No, yo vendo las bebidas acá."],
  ], [
    ch("¿Quién es Jan en realidad?", ["El vendedor de bebidas", "El baterista", "El cantante", "Un fan"], "«ich verkaufe hier die Getränke»"),
    ch("¿Qué quería Mia?", ["Un autógrafo", "Una bebida", "Una foto", "Una entrada"], "«kann ich ein Autogramm haben?»"),
    tf("Jan se niega a firmar.", false, "«Gern!»"),
  ]),
  "backen-a2": thema("palabras para hornear", "🧁", "Sumar palabras sobre tortas.", ["Estas palabras aparecen cuando horneás."], ["Tortas."], [
    w("das Backpulver", "el polvo de hornear", "🥄", "Das Backpulver habe ich leider vergessen.", "El polvo de hornear, lamentablemente, me lo olvidé."),
    w("der Puderzucker", "el azúcar impalpable", "🍚", "Der Puderzucker sieht aus wie Schnee.", "El azúcar impalpable parece nieve."),
    w("die Rührschüssel", "el bol para mezclar", "🥣", "Die Rührschüssel darf Mia auslecken.", "El bol lo puede lamer Mia."),
  ], [
    cz("Der ___ sieht aus wie Schnee.", "El azúcar impalpable parece nieve.", ["Puderzucker", "Pudding", "Pullover", "Teller"], "Puderzucker", "Azúcar muy fina y blanca."),
    cz("Das ___ habe ich leider vergessen.", "El polvo de hornear, lamentablemente, me lo olvidé.", ["Backpulver", "Waschpulver", "Backblech", "Papier"], "Backpulver", "Hace que la torta suba."),
    { kind: "build", es: "El bol lo puede lamer Mia", answer: "Die Rührschüssel darf Mia auslecken", extra: ["dürfen", "Der", "essen"] },
    { kind: "write", es: "Decí que el azúcar impalpable parece nieve.", references: ["Der Puderzucker sieht aus wie Schnee", "Der Puderzucker sieht wie Schnee aus"] },
    { kind: "dictation", de: "Das Backpulver habe ich leider vergessen", es: "El polvo de hornear, lamentablemente, me lo olvidé" },
  ], "Una torta muy chata", "Dos amigos", [
    ["m", "Tom", "Warum ist der Kuchen so flach?", "¿Por qué la torta es tan chata?"],
    ["f", "Anna", "Das Backpulver habe ich leider vergessen.", "El polvo de hornear, lamentablemente, me lo olvidé."],
    ["m", "Tom", "Und was ist das Weiße hier oben?", "¿Y qué es lo blanco de acá arriba?"],
    ["f", "Anna", "Puderzucker. Jetzt ist es eine Pizza mit Schnee.", "Azúcar impalpable. Ahora es una pizza con nieve."],
  ], [
    ch("¿Por qué quedó chata la torta?", ["Faltó polvo de hornear", "Se cayó", "Faltaron huevos", "Se quemó"], "«Das Backpulver habe ich leider vergessen»"),
    ch("¿Qué es lo blanco?", ["Azúcar impalpable", "Sal", "Harina", "Crema"], "«Puderzucker»"),
    tf("Anna se lo toma con humor.", true, "«eine Pizza mit Schnee»"),
  ]),
};

const F = {
  "winter-a2": { prompt: "Contá un día de mucho frío o de nieve (real o inventado): cómo estaba el tiempo, qué ropa te pusiste, qué hiciste y cómo terminó.", focus: ["Es hat … geschneit / Draußen waren … Grad", "Ich habe mir … angezogen", "Mir war kalt, also …"], minSentences: 4 },
  "bauernhof-a2": { prompt: "¿Ciudad o campo? Escribí dónde te criaste, qué te gusta del campo, qué no, y si trabajarías una semana en una granja.", focus: ["Ich bin … aufgewachsen", "Auf dem Land gibt es …", "Dort riecht es nach …"], minSentences: 4 },
  "konzert-a2": { prompt: "Contá un recital al que fuiste: quién tocaba, dónde estabas, cómo fue la cola o la entrada, y si valió la pena.", focus: ["… hat gespielt", "Vor dem Eingang war …", "Das Konzert war … wert"], minSentences: 4 },
  "backen-a2": { prompt: "Escribile a un amigo tu receta de torta preferida: ingredientes, pasos en orden, cuánto va al horno y un consejo.", focus: ["Zuerst …, dann …, am Ende …", "Der Kuchen muss … Minuten in den Ofen", "Lass den Kuchen …"], minSentences: 4 },
};

export const PACK_LEBEN_58: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
