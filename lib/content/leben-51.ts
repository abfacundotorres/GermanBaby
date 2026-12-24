// B1: ahorrar, pintar el living, grupo de teatro, caminata en la montaña.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("sparen-b1", "Llegar a fin de mes", "🐷", "B1", "Hablar de gastos, recortes y planes de ahorro.", [
    lesson("b1-sp-monat", "¿Adónde se va la plata?", "Explicar en qué gastás y qué estás dispuesto a dejar.", "💶", [
      v("Ich gebe jeden Monat zu viel aus.", "Todos los meses gasto de más.", "💸", "Ich gebe jeden Monat zu viel aus. Ich weiß nur nicht, wofür.", "Todos los meses gasto de más. Lo que no sé es en qué."),
      v("Am Ende des Monats bleibt kaum etwas übrig.", "A fin de mes no queda casi nada.", "🪙", "Am Ende des Monats bleibt kaum etwas übrig. Dann esse ich nur noch Nudeln.", "A fin de mes no queda casi nada. Entonces como solo fideos."),
      v("Ich schreibe jetzt alle Ausgaben auf.", "Ahora anoto todos los gastos.", "📝", "Ich schreibe jetzt alle Ausgaben auf. Sogar jedes Brötchen.", "Ahora anoto todos los gastos. Hasta cada pancito."),
      v("Ich verzichte auf teuren Kaffee unterwegs.", "Renuncio al café caro al paso.", "☕", "Ich verzichte auf teuren Kaffee unterwegs. Das spart achtzig Euro im Monat.", "Renuncio al café caro al paso. Eso ahorra ochenta euros por mes.", "«verzichten auf» + acusativo."),
      v("Wir legen jeden Monat hundert Euro zurück.", "Todos los meses apartamos cien euros.", "🏦", "Wir legen jeden Monat hundert Euro zurück. Das Geld ist für Notfälle.", "Todos los meses apartamos cien euros. La plata es para emergencias."),
      v("Ich habe mein altes Abo gekündigt.", "Di de baja mi vieja suscripción.", "✂️", "Ich habe mein altes Abo gekündigt. Ich habe es nie benutzt.", "Di de baja mi vieja suscripción. Nunca la usaba."),
    ], [
      cz("Ich verzichte ___ teuren Kaffee unterwegs.", "Renuncio al café caro al paso.", ["auf", "für", "von", "über"], "auf", "«verzichten auf»."),
      cz("Am Ende ___ Monats bleibt kaum etwas übrig.", "A fin de mes no queda casi nada.", ["des", "der", "dem", "den"], "des", "Genitivo masculino."),
      cz("Wir legen jeden Monat hundert Euro ___.", "Todos los meses apartamos cien euros.", ["zurück", "ab", "aus", "hin"], "zurück", "«zurücklegen» = apartar, ahorrar."),
      cz("Ich ___ jeden Monat zu viel aus.", "Todos los meses gasto de más.", ["gebe", "nehme", "lege", "mache"], "gebe", "«ausgeben» = gastar."),
      { kind: "build", es: "Ahora anoto todos los gastos", answer: "Ich schreibe jetzt alle Ausgaben auf", extra: ["aus", "Aufgaben", "schreibt"] },
      { kind: "write", es: "Decí que diste de baja tu vieja suscripción.", references: ["Ich habe mein altes Abo gekündigt", "Mein altes Abo habe ich gekündigt"] },
      { kind: "dictation", de: "Am Ende des Monats bleibt kaum etwas übrig", es: "A fin de mes no queda casi nada" },
      { kind: "speak", de: "Wir legen jeden Monat hundert Euro zurück", es: "Todos los meses apartamos cien euros" },
    ], "Cuentas en la cocina", "Una pareja revisa sus gastos", [
      ["f", "Lea", "Am Ende des Monats bleibt kaum etwas übrig. Wofür geben wir so viel aus?", "A fin de mes no queda casi nada. ¿En qué gastamos tanto?"],
      ["m", "Tom", "Keine Ahnung. Lass uns alle Ausgaben aufschreiben.", "Ni idea. Anotemos todos los gastos."],
      ["f", "Lea", "Gut. Vier Abos für Filme, und wir schauen immer dieselbe Serie.", "Bien. Cuatro suscripciones de películas, y siempre miramos la misma serie."],
      ["m", "Tom", "Dann kündigen wir drei. Und ich verzichte auf teuren Kaffee unterwegs.", "Entonces damos de baja tres. Y yo renuncio al café caro al paso."],
      ["f", "Lea", "Das glaube ich erst, wenn ich es sehe!", "¡Eso lo creo cuando lo vea!"],
    ], [
      ch("¿Cuántas suscripciones van a conservar?", ["Una", "Ninguna", "Tres", "Cuatro"], "«Vier Abos», «Dann kündigen wir drei»"),
      ch("¿A qué renuncia Tom?", ["Al café al paso", "A las series", "Al auto", "A salir a comer"], "«ich verzichte auf teuren Kaffee unterwegs»"),
      tf("Lea está segura de que Tom va a cumplir.", false, "«Das glaube ich erst, wenn ich es sehe!»"),
    ], ["No confundas «ausgeben» (gastar plata) con «verbringen» (pasar el tiempo)."], []),
  ], "Asesorás a gente con problemas de plata en Alemania. Tratás de usted. Le preguntás al usuario en qué gasta, qué podría dejar y armás con él/ella un plan simple.", "Guten Tag! Wofür geben Sie am meisten Geld aus?", "¡Buen día! ¿En qué gasta más plata?"),

  unit("renovieren-b1", "Pintar el living", "🎨", "B1", "Organizar un arreglo en casa y contar cómo salió.", [
    lesson("b1-rn-farbe", "Un fin de semana con pinceles", "Decir qué hacer primero y qué salió distinto.", "🪣", [
      v("Wir wollen das Wohnzimmer neu streichen.", "Queremos volver a pintar el living.", "🎨", "Wir wollen das Wohnzimmer neu streichen. Die Wände sind ganz gelb.", "Queremos volver a pintar el living. Las paredes están todas amarillas."),
      v("Zuerst müssen wir die Möbel abdecken.", "Primero tenemos que cubrir los muebles.", "🛋️", "Zuerst müssen wir die Möbel abdecken. Sonst sind sie danach auch blau.", "Primero tenemos que cubrir los muebles. Si no, después también van a estar azules."),
      v("Die Farbe muss über Nacht trocknen.", "La pintura tiene que secarse toda la noche.", "🌙", "Die Farbe muss über Nacht trocknen. Morgen streichen wir noch einmal.", "La pintura tiene que secarse toda la noche. Mañana damos otra mano.", "«die Farbe» es «color» y también «pintura»."),
      v("Ich hätte mir das einfacher vorgestellt.", "Me lo había imaginado más fácil.", "😅", "Ich hätte mir das einfacher vorgestellt. Im Video dauerte es fünf Minuten.", "Me lo había imaginado más fácil. En el video duraba cinco minutos."),
      v("Du hast da Farbe im Gesicht.", "Tenés pintura en la cara.", "🟦", "Du hast da Farbe im Gesicht. Und in den Haaren auch.", "Tenés pintura en la cara. Y en el pelo también."),
      v("Das Ergebnis kann sich sehen lassen.", "El resultado quedó muy digno.", "👌", "Das Ergebnis kann sich sehen lassen. Wir haben alles selbst gemacht.", "El resultado quedó muy digno. Hicimos todo nosotros mismos.", "Literalmente: «se puede dejar ver»."),
    ], [
      cz("Zuerst müssen wir die Möbel ___.", "Primero tenemos que cubrir los muebles.", ["abdecken", "aufdecken", "entdecken", "abdeckt"], "abdecken", "«abdecken» = cubrir; «entdecken» = descubrir."),
      cz("Ich hätte ___ das einfacher vorgestellt.", "Me lo había imaginado más fácil.", ["mir", "mich", "sich", "ich"], "mir", "«sich (dativo) etwas vorstellen» = imaginarse algo."),
      cz("Das Ergebnis kann sich sehen ___.", "El resultado quedó muy digno.", ["lassen", "gelassen", "lässt", "machen"], "lassen", "Expresión fija."),
      cz("Die Farbe muss ___ Nacht trocknen.", "La pintura tiene que secarse toda la noche.", ["über", "durch", "in", "seit"], "über", "«über Nacht» = durante la noche."),
      { kind: "build", es: "Queremos volver a pintar el living", answer: "Wir wollen das Wohnzimmer neu streichen", extra: ["will", "der", "gestrichen"] },
      { kind: "write", es: "Decile a un amigo que tiene pintura en la cara.", references: ["Du hast da Farbe im Gesicht", "Du hast Farbe im Gesicht"] },
      { kind: "dictation", de: "Zuerst müssen wir die Möbel abdecken", es: "Primero tenemos que cubrir los muebles" },
      { kind: "speak", de: "Das Ergebnis kann sich sehen lassen", es: "El resultado quedó muy digno" },
    ], "Sábado a la mañana", "Una pareja empieza a pintar", [
      ["m", "Jan", "So, fangen wir an! Wo ist die Farbe?", "Bueno, ¡empecemos! ¿Dónde está la pintura?"],
      ["f", "Eva", "Langsam. Zuerst müssen wir die Möbel abdecken.", "Despacio. Primero tenemos que cubrir los muebles."],
      ["m", "Jan", "Im Video hat das keiner gemacht.", "En el video nadie lo hizo."],
      ["f", "Eva", "Im Video war das Zimmer leer.", "En el video la habitación estaba vacía."],
      ["m", "Jan", "Stimmt. Ich hätte mir das einfacher vorgestellt.", "Es cierto. Me lo había imaginado más fácil."],
    ], [
      ch("¿Qué hay que hacer primero?", ["Cubrir los muebles", "Abrir la pintura", "Mirar otro video", "Limpiar el piso"], "«Zuerst müssen wir die Möbel abdecken»"),
      ch("¿Por qué en el video no cubrían nada?", ["La habitación estaba vacía", "No tenían tiempo", "Usaban otra pintura", "Eran profesionales"], "«Im Video war das Zimmer leer»"),
      tf("A Jan le parece tan fácil como pensaba.", false, "«Ich hätte mir das einfacher vorgestellt»"),
    ], ["Para ordenar pasos: «zuerst …, dann …, danach …, zum Schluss …». El verbo va justo después."], []),
  ], "Trabajás en una ferretería alemana. Tratás de usted. El usuario quiere pintar una habitación por primera vez; le preguntás tamaño y color y le explicás los pasos.", "Guten Tag! Welches Zimmer möchten Sie streichen?", "¡Buen día! ¿Qué habitación quiere pintar?"),

  unit("theater-b1", "Grupo de teatro", "🎭", "B1", "Contar sobre un personaje, los ensayos y un estreno accidentado.", [
    lesson("b1-th-stueck", "La vieja reina", "Hablar de tu papel, de la letra y de un imprevisto.", "👑", [
      v("Wir führen im Juni ein Stück auf.", "En junio estrenamos una obra.", "🎭", "Wir führen im Juni ein Stück auf. Komm doch zur Premiere!", "En junio estrenamos una obra. ¡Vení al estreno!"),
      v("Ich spiele eine alte Königin.", "Hago de una reina vieja.", "👑", "Ich spiele eine alte Königin. Sie ist böse, aber lustig.", "Hago de una reina vieja. Es mala, pero divertida."),
      v("Ich kann meinen Text noch nicht auswendig.", "Todavía no me sé la letra de memoria.", "📜", "Ich kann meinen Text noch nicht auswendig. Hilfst du mir beim Üben?", "Todavía no me sé la letra de memoria. ¿Me ayudás a practicar?"),
      v("Du musst lauter sprechen, damit man dich hinten hört.", "Tenés que hablar más fuerte para que se te oiga atrás.", "📢", "Du musst lauter sprechen, damit man dich hinten hört. Der Saal ist groß.", "Tenés que hablar más fuerte para que se te oiga atrás. La sala es grande.", "«damit» = para que; el verbo va al final."),
      v("Mitten im Stück ging das Licht aus.", "En plena obra se apagó la luz.", "💡", "Mitten im Stück ging das Licht aus. Das Publikum dachte, es gehört dazu.", "En plena obra se apagó la luz. El público pensó que era parte de la obra."),
      v("Wir mussten improvisieren.", "Tuvimos que improvisar.", "🤷", "Wir mussten improvisieren. Es wurde die beste Szene des Abends.", "Tuvimos que improvisar. Terminó siendo la mejor escena de la noche."),
    ], [
      cz("Du musst lauter sprechen, ___ man dich hinten hört.", "Tenés que hablar más fuerte para que se te oiga atrás.", ["damit", "um", "weil", "dass"], "damit", "Finalidad con otro sujeto: «damit»."),
      cz("Mitten im Stück ging das Licht ___.", "En plena obra se apagó la luz.", ["aus", "ab", "weg", "auf"], "aus", "«ausgehen» = apagarse."),
      cz("Ich ___ meinen Text noch nicht auswendig.", "Todavía no me sé la letra de memoria.", ["kann", "weiß", "kenne", "habe"], "kann", "«etwas auswendig können»."),
      cz("Wir ___ im Juni ein Stück auf.", "En junio estrenamos una obra.", ["führen", "fahren", "fühlen", "spielen"], "führen", "«aufführen» = representar una obra."),
      { kind: "build", es: "Hago de una reina vieja", answer: "Ich spiele eine alte Königin", extra: ["alten", "spielt", "bin"] },
      { kind: "write", es: "Decí que tuvieron que improvisar.", references: ["Wir mussten improvisieren", "Wir haben improvisieren müssen"] },
      { kind: "dictation", de: "Mitten im Stück ging das Licht aus", es: "En plena obra se apagó la luz" },
      { kind: "speak", de: "Ich kann meinen Text noch nicht auswendig", es: "Todavía no me sé la letra de memoria" },
    ], "Dos semanas antes del estreno", "Un director y una actriz aficionada", [
      ["m", "Herr Neumann", "Frau Lenz, Sie müssen lauter sprechen, damit man Sie hinten hört.", "Señora Lenz, tiene que hablar más fuerte para que se la oiga atrás."],
      ["f", "Frau Lenz", "Ich weiß. Ich kann meinen Text noch nicht auswendig, deshalb spreche ich leise.", "Ya sé. Todavía no me sé la letra de memoria, por eso hablo bajo."],
      ["m", "Herr Neumann", "Wir führen das Stück in zwei Wochen auf!", "¡Estrenamos la obra en dos semanas!"],
      ["f", "Frau Lenz", "Meine Königin könnte doch schlafen. Dann brauche ich keinen Text.", "Mi reina podría dormir. Así no necesito letra."],
      ["m", "Herr Neumann", "Drei Akte lang?", "¿Durante tres actos?"],
    ], [
      ch("¿Por qué habla bajo Frau Lenz?", ["No se sabe la letra", "Le duele la garganta", "La sala es chica", "Es tímida"], "«Ich kann meinen Text noch nicht auswendig»"),
      ch("¿Qué propone ella?", ["Que su personaje duerma", "Cambiar la fecha", "Cambiar de papel", "Leer la letra"], "«Meine Königin könnte doch schlafen»"),
      tf("Faltan dos meses para el estreno.", false, "«in zwei Wochen»"),
    ], ["«um … zu» cuando el sujeto es el mismo; «damit» cuando cambia: «Ich spreche laut, damit du mich hörst»."], []),
  ], "Dirigís un grupo de teatro de aficionados en Alemania. Tuteás (du). El usuario quiere sumarse; le preguntás por su experiencia, le ofrecés un papel y ensayás una escena corta.", "Hallo! Hast du schon einmal Theater gespielt?", "¡Hola! ¿Ya hiciste teatro alguna vez?"),

  unit("wandern-b1", "Caminata en la montaña", "🥾", "B1", "Decidir en grupo durante una caminata y contar cómo fue.", [
    lesson("b1-wd-berg", "Más empinado de lo pensado", "Comparar expectativas y proponer volver a tiempo.", "⛰️", [
      v("Wir sind schon seit fünf Stunden unterwegs.", "Ya hace cinco horas que estamos en camino.", "⏳", "Wir sind schon seit fünf Stunden unterwegs. Meine Beine sind müde.", "Ya hace cinco horas que estamos en camino. Tengo las piernas cansadas."),
      v("Der Weg ist steiler, als ich dachte.", "El camino es más empinado de lo que pensaba.", "📐", "Der Weg ist steiler, als ich dachte. Können wir langsamer gehen?", "El camino es más empinado de lo que pensaba. ¿Podemos ir más despacio?"),
      v("Laut Karte sind es noch zwei Kilometer.", "Según el mapa faltan dos kilómetros.", "🗺️", "Laut Karte sind es noch zwei Kilometer. Das schaffen wir!", "Según el mapa faltan dos kilómetros. ¡Llegamos!", "«laut» como preposición = según."),
      v("Lass uns lieber umkehren, bevor es dunkel wird.", "Mejor volvamos antes de que oscurezca.", "🌒", "Lass uns lieber umkehren, bevor es dunkel wird. Wir haben keine Lampe.", "Mejor volvamos antes de que oscurezca. No tenemos linterna."),
      v("Von oben hat man eine herrliche Aussicht.", "Desde arriba hay una vista espléndida.", "🏞️", "Von oben hat man eine herrliche Aussicht. Man sieht sogar den See.", "Desde arriba hay una vista espléndida. Se ve hasta el lago."),
      v("Meine neuen Schuhe haben mir Blasen gemacht.", "Mis zapatos nuevos me sacaron ampollas.", "🥾", "Meine neuen Schuhe haben mir Blasen gemacht. Hast du ein Pflaster?", "Mis zapatos nuevos me sacaron ampollas. ¿Tenés una curita?"),
    ], [
      cz("Der Weg ist steiler, ___ ich dachte.", "El camino es más empinado de lo que pensaba.", ["als", "wie", "dass", "ob"], "als", "Comparativo + «als»."),
      cz("Lass uns lieber umkehren, ___ es dunkel wird.", "Mejor volvamos antes de que oscurezca.", ["bevor", "nachdem", "vor", "damit"], "bevor", "Antes de que: «bevor» + verbo al final."),
      cz("___ Karte sind es noch zwei Kilometer.", "Según el mapa faltan dos kilómetros.", ["Laut", "Trotz", "Wegen", "Statt"], "Laut", "Según."),
      cz("Meine neuen Schuhe haben ___ Blasen gemacht.", "Mis zapatos nuevos me sacaron ampollas.", ["mir", "mich", "sich", "ich"], "mir", "A mí: dativo."),
      { kind: "build", es: "Desde arriba hay una vista espléndida", answer: "Von oben hat man eine herrliche Aussicht", extra: ["Vor", "herrlichen", "Absicht"] },
      { kind: "write", es: "Decí que ya hace cinco horas que están en camino.", references: ["Wir sind schon seit fünf Stunden unterwegs", "Wir sind seit fünf Stunden unterwegs"] },
      { kind: "dictation", de: "Der Weg ist steiler, als ich dachte", es: "El camino es más empinado de lo que pensaba" },
      { kind: "speak", de: "Lass uns lieber umkehren, bevor es dunkel wird", es: "Mejor volvamos antes de que oscurezca" },
    ], "A mitad de camino", "Dos amigos en la montaña", [
      ["f", "Eva", "Wir sind schon seit fünf Stunden unterwegs. Wo ist die Hütte?", "Ya hace cinco horas que estamos en camino. ¿Dónde está el refugio?"],
      ["m", "Max", "Laut Karte sind es noch zwei Kilometer.", "Según el mapa faltan dos kilómetros."],
      ["f", "Eva", "Das hast du vor einer Stunde auch gesagt.", "Eso dijiste también hace una hora."],
      ["m", "Max", "Der Weg ist steiler, als ich dachte.", "El camino es más empinado de lo que pensaba."],
      ["f", "Eva", "Lass uns lieber umkehren, bevor es dunkel wird.", "Mejor volvamos antes de que oscurezca."],
      ["m", "Max", "Warte. Riechst du das? Da kocht jemand Suppe!", "Esperá. ¿Sentís ese olor? ¡Alguien está haciendo sopa!"],
    ], [
      ch("¿Qué buscan?", ["El refugio", "El auto", "El lago", "La estación"], "«Wo ist die Hütte?»"),
      ch("¿Qué propone Eva?", ["Volver antes de que oscurezca", "Dormir ahí", "Llamar un taxi", "Seguir más rápido"], "«Lass uns lieber umkehren»"),
      tf("La sopa indica que el refugio está cerca.", true, "«Da kocht jemand Suppe!»"),
    ], ["«Lass uns …» + infinitivo = propuesta a una persona: «Lass uns umkehren»."], []),
  ], "Sos guía de montaña en Alemania. Tratás de usted. El usuario quiere hacer una caminata; le preguntás por su experiencia, su calzado y le recomendás un camino.", "Guten Morgen! Wie lange möchten Sie wandern?", "¡Buen día! ¿Cuánto tiempo quiere caminar?"),
];

const R: Record<string, Lesson> = {
  "sparen-b1": reading("Ein Monat ohne Karte", "Leer sobre un experimento de ahorro.", [], [], "Evas Umschläge",
    ["Eva gab jeden Monat zu viel aus und wusste nicht, wofür. Dann hatte ihre Oma eine Idee: Am ersten Tag des Monats sollte Eva Geld in Umschläge legen, einen für Essen, einen für Fahrten und einen für Spaß. Wenn ein Umschlag leer war, war Schluss. Die Karte blieb zu Hause.", "In der ersten Woche war der Umschlag für Spaß schon leer. Eva lud ihre Freunde zum Kochen ein, statt ins Restaurant zu gehen. Sie verzichtete auf teuren Kaffee unterwegs und kündigte ein altes Abo. Am Ende des Monats blieben neunzig Euro übrig. «Und was machst du damit?», fragte die Oma. Eva hatte schon einen neuen Umschlag. Darauf stand: Reise mit Oma."],
    ["Eva gastaba de más todos los meses y no sabía en qué. Entonces su abuela tuvo una idea: el primer día del mes, Eva tenía que poner plata en sobres, uno para comida, uno para viajes y uno para diversión. Cuando un sobre se vaciaba, se acababa. La tarjeta se quedaba en casa.", "En la primera semana, el sobre de la diversión ya estaba vacío. Eva invitó a sus amigos a cocinar en lugar de ir al restaurante. Renunció al café caro al paso y dio de baja una vieja suscripción. A fin de mes quedaron noventa euros. «¿Y qué hacés con eso?», preguntó la abuela. Eva ya tenía un sobre nuevo. Decía: viaje con la abuela."],
    [ch("¿De quién fue la idea?", ["De la abuela", "De una amiga", "Del banco", "De Eva"], "«hatte ihre Oma eine Idee»"),
     ch("¿Qué sobre se vació primero?", ["El de la diversión", "El de la comida", "El de los viajes", "Ninguno"], "«der Umschlag für Spaß schon leer»"),
     ch("¿Para qué va a usar lo ahorrado?", ["Para un viaje con la abuela", "Para ropa", "Para un curso", "Para una suscripción"], "«Reise mit Oma»"),
     tf("Eva usaba la tarjeta todos los días de ese mes.", false, "«Die Karte blieb zu Hause»"),
     tf("Le quedaron noventa euros.", true, "«blieben neunzig Euro übrig»"),
     tf("Dejó de ver a sus amigos.", false, "«lud ihre Freunde zum Kochen ein»")]),
  "renovieren-b1": reading("Blau ist nicht gleich blau", "Leer sobre una reforma con sorpresa.", [], [], "Das Wohnzimmer von Tom",
    ["Tom wollte das Wohnzimmer neu streichen, während Lea bei ihren Eltern war. Es sollte eine Überraschung werden. Im Geschäft wählte er ein helles Blau. Er deckte die Möbel ab, stellte Musik an und arbeitete den ganzen Samstag. Die Farbe musste über Nacht trocknen.", "Am Sonntagmorgen kam der Schock: Das Zimmer war lila! Tom hätte sich das einfacher vorgestellt. Er rief im Geschäft an, aber sonntags ist geschlossen. Am Abend öffnete Lea die Tür und sagte lange nichts. Dann lachte sie. Lila war als Kind ihre Lieblingsfarbe gewesen. «Woher wusstest du das?», fragte sie. Tom schaute auf den Boden. «Das war natürlich geplant.»"],
    ["Tom quería volver a pintar el living mientras Lea estaba en lo de sus padres. Iba a ser una sorpresa. En el negocio eligió un celeste. Cubrió los muebles, puso música y trabajó todo el sábado. La pintura tenía que secarse toda la noche.", "El domingo a la mañana llegó el susto: ¡la habitación era lila! Tom se lo había imaginado más fácil. Llamó al negocio, pero los domingos está cerrado. A la noche, Lea abrió la puerta y durante un rato largo no dijo nada. Después se rió. De chica, el lila había sido su color favorito. «¿Cómo lo sabías?», preguntó. Tom miró al piso. «Estaba planeado, por supuesto»."],
    [ch("¿Dónde estaba Lea?", ["En lo de sus padres", "En el trabajo", "De vacaciones", "En el negocio"], "«bei ihren Eltern»"),
     ch("¿De qué color quedó la habitación?", ["Lila", "Celeste", "Amarilla", "Blanca"], "«Das Zimmer war lila!»"),
     ch("¿Por qué le gustó a Lea?", ["Era su color favorito de chica", "Combinaba con los muebles", "Odiaba el azul", "Lo había elegido ella"], "«Lila war als Kind ihre Lieblingsfarbe»"),
     tf("Tom lo había planeado así de verdad.", false, "El color fue un error; él disimula mirando al piso."),
     tf("Tom cubrió los muebles.", true, "«Er deckte die Möbel ab»"),
     tf("El negocio atendía los domingos.", false, "«sonntags ist geschlossen»")]),
  "theater-b1": reading("Die Königin im Dunkeln", "Leer sobre un estreno accidentado.", [], [], "Eine besondere Premiere",
    ["Im Juni führte eine kleine Theatergruppe ihr erstes Stück auf. Frau Lenz spielte eine alte Königin. Wochenlang hatte sie geübt, denn sie konnte ihren Text einfach nicht auswendig. Am Abend der Premiere war der Saal voll, und ihr Sohn saß in der ersten Reihe.", "Mitten im Stück ging das Licht aus. Niemand wusste, was zu tun war. Da rief Frau Lenz laut in die Dunkelheit: «Wer hat meine Rechnung nicht bezahlt?» Das Publikum lachte, ein Zuschauer machte sein Handy an, dann noch einer. Bald leuchteten hundert kleine Lichter. Die Gruppe musste improvisieren, und das Stück dauerte zwanzig Minuten länger. Seitdem machen sie bei jeder Vorstellung an dieser Stelle das Licht aus."],
    ["En junio, un pequeño grupo de teatro estrenó su primera obra. La señora Lenz hacía de una reina vieja. Había practicado durante semanas, porque no había forma de que se supiera la letra de memoria. La noche del estreno la sala estaba llena, y su hijo estaba en la primera fila.", "En plena obra se apagó la luz. Nadie sabía qué hacer. Entonces la señora Lenz gritó en la oscuridad: «¿Quién no pagó mi cuenta?». El público se rió; un espectador prendió su celular, después otro más. Pronto brillaban cien lucecitas. El grupo tuvo que improvisar, y la obra duró veinte minutos más. Desde entonces, en cada función apagan la luz en ese momento."],
    [ch("¿Qué le costaba a Frau Lenz?", ["Aprender la letra", "Hablar fuerte", "Caminar en el escenario", "Llegar a horario"], "«sie konnte ihren Text einfach nicht auswendig»"),
     ch("¿Qué hizo el público en la oscuridad?", ["Prendió los celulares", "Se fue", "Se quejó", "Se quedó callado"], "«machte sein Handy an, dann noch einer»"),
     ch("¿Qué hacen ahora en cada función?", ["Apagan la luz a propósito", "Llevan linternas", "Leen la letra", "Acortan la obra"], "«machen sie … an dieser Stelle das Licht aus»"),
     tf("La frase sobre la cuenta estaba en el texto original.", false, "Fue improvisada cuando se cortó la luz."),
     tf("La obra duró más de lo previsto.", true, "«zwanzig Minuten länger»"),
     tf("La sala estaba medio vacía.", false, "«war der Saal voll»")]),
  "wandern-b1": reading("Zwei Kilometer", "Leer sobre una caminata más larga de lo previsto.", [], [], "Die Karte von 1974",
    ["Herr Roth hatte für seine Kollegen eine Wanderung geplant: drei Stunden, leichter Weg, Mittagessen in einer Hütte. Nach fünf Stunden waren sie immer noch unterwegs. Der Weg war steiler, als alle dachten. «Laut Karte sind es noch zwei Kilometer», sagte Herr Roth zum vierten Mal.", "Frau Beck wollte lieber umkehren, bevor es dunkel wird. Dann schaute sie sich die Karte genauer an. «Die ist ja von 1974!» Die Hütte gab es seit zwanzig Jahren nicht mehr. Zum Glück hatte Pablo Brot und Käse für alle dabei. Sie setzten sich auf einen Stein und aßen. Von oben hatte man eine herrliche Aussicht. Im nächsten Jahr plant Frau Beck den Ausflug. Mit dem Handy."],
    ["El señor Roth había planeado una caminata para sus compañeros: tres horas, camino fácil, almuerzo en un refugio. Después de cinco horas seguían en camino. El camino era más empinado de lo que todos pensaban. «Según el mapa faltan dos kilómetros», dijo el señor Roth por cuarta vez.", "La señora Beck prefería volver antes de que oscureciera. Entonces miró mejor el mapa. «¡Pero si es de 1974!». El refugio no existía desde hacía veinte años. Por suerte, Pablo tenía pan y queso para todos. Se sentaron en una piedra y comieron. Desde arriba había una vista espléndida. El año que viene, la excursión la planifica la señora Beck. Con el celular."],
    [ch("¿Cuánto debía durar la caminata?", ["Tres horas", "Cinco horas", "Dos horas", "Un día"], "«drei Stunden, leichter Weg»"),
     ch("¿Cuál era el problema del mapa?", ["Era muy viejo", "Estaba roto", "Era de otro lugar", "Estaba en otro idioma"], "«Die ist ja von 1974!»"),
     ch("¿Quién llevaba comida?", ["Pablo", "Frau Beck", "Herr Roth", "Nadie"], "«hatte Pablo Brot und Käse für alle dabei»"),
     tf("Comieron en el refugio.", false, "«Sie setzten sich auf einen Stein und aßen»"),
     tf("La vista era linda.", true, "«eine herrliche Aussicht»"),
     tf("El año que viene organiza otra vez Herr Roth.", false, "«plant Frau Beck den Ausflug»")]),
};

const P: Record<string, Lesson> = {
  "sparen-b1": practice("ahorrar", "Repasar gastos y ahorro con situaciones nuevas.", [
    pcz("Mein Vater verzichtet ___ Zucker.", "Mi padre renuncia al azúcar.", ["auf", "an", "von", "für"], "auf", "«verzichten auf» + acusativo."),
    pcz("Wir ___ unseren Urlaub immer am Meer.", "Siempre pasamos las vacaciones en el mar.", ["verbringen", "bezahlen", "ausgeben", "verdienen"], "verbringen", "Tiempo: «verbringen»; plata: «ausgeben»."),
    pcz("Vom Kuchen ist nichts ___ geblieben.", "De la torta no quedó nada.", ["übrig", "zurück", "über", "weg"], "übrig", "«übrig bleiben» = sobrar, quedar."),
    qz("Querés tener plata para una emergencia. ¿Qué hacés?", ["Ich lege jeden Monat etwas zurück.", "Ich gebe alles aus.", "Ich kaufe ein neues Handy.", "Ich kündige die Wohnung."], "Ich lege jeden Monat etwas zurück.", "«zurücklegen» = apartar."),
    { kind: "build", es: "Renuncio al café caro al paso", answer: "Ich verzichte auf teuren Kaffee unterwegs", extra: ["teurer", "für", "verzichtet"] },
    { kind: "write", es: "Decí que todos los meses gastás de más.", references: ["Ich gebe jeden Monat zu viel aus", "Jeden Monat gebe ich zu viel aus"] },
    { kind: "dictation", de: "Ich schreibe jetzt alle Ausgaben auf", es: "Ahora anoto todos los gastos" },
    { kind: "speak", de: "Ich habe mein altes Abo gekündigt", es: "Di de baja mi vieja suscripción" },
  ], "Una ganga peligrosa", "Dos amigos en un negocio", [
    ["f", "Eva", "Schau, diese Jacke kostet nur noch hundert statt zweihundert Euro!", "¡Mirá, esta campera cuesta solo cien en lugar de doscientos euros!"],
    ["m", "Max", "Du wolltest doch sparen.", "¿No querías ahorrar?"],
    ["f", "Eva", "Genau! Ich spare hundert Euro.", "¡Exacto! Ahorro cien euros."],
    ["m", "Max", "Wenn du sie nicht kaufst, sparst du zweihundert.", "Si no la comprás, ahorrás doscientos."],
  ], [
    ch("¿Cuánto cuesta ahora la campera?", ["100 euros", "200 euros", "50 euros", "300 euros"], "«nur noch hundert statt zweihundert»"),
    ch("¿Qué le hace ver Max?", ["Que no comprar ahorra más", "Que la campera es fea", "Que es demasiado chica", "Que hay otra más barata"], "«Wenn du sie nicht kaufst …»"),
    tf("Eva quería ahorrar.", true, "«Du wolltest doch sparen» – «Genau!»"),
  ]),
  "renovieren-b1": practice("pintar en casa", "Repasar arreglos caseros con situaciones nuevas.", [
    pcz("Kannst du ___ das vorstellen?", "¿Te lo podés imaginar?", ["dir", "dich", "du", "sich"], "dir", "«sich (dativo) etwas vorstellen»."),
    pcz("Dein Zeugnis kann sich sehen ___!", "¡Tu boletín está muy bien!", ["lassen", "gelassen", "machen", "lässt"], "lassen", "«kann sich sehen lassen» = es digno de mostrar."),
    pcz("Die Schuhe sind noch nass, sie müssen ___.", "Los zapatos todavía están mojados, se tienen que secar.", ["trocknen", "trocken", "getrocknet", "trocknend"], "trocknen", "Verbo en infinitivo."),
    qz("¿Cuál es el primer paso al pintar una pieza con muebles?", ["Die Möbel abdecken", "Die Farbe trocknen lassen", "Ein Foto machen", "Den Pinsel waschen"], "Die Möbel abdecken", "Si no, terminan pintados."),
    { kind: "build", es: "La pintura tiene que secarse toda la noche", answer: "Die Farbe muss über Nacht trocknen", extra: ["trocken", "Der", "unter"] },
    { kind: "write", es: "Decí que te lo habías imaginado más fácil.", references: ["Ich hätte mir das einfacher vorgestellt", "Ich habe mir das einfacher vorgestellt"] },
    { kind: "dictation", de: "Du hast da Farbe im Gesicht", es: "Tenés pintura en la cara" },
    { kind: "speak", de: "Wir wollen das Wohnzimmer neu streichen", es: "Queremos volver a pintar el living" },
  ], "La inspección", "La abuela visita el departamento pintado", [
    ["f", "Oma", "Habt ihr das selbst gestrichen? Das Ergebnis kann sich sehen lassen.", "¿Lo pintaron ustedes? El resultado quedó muy digno."],
    ["m", "Tom", "Danke! Es hat drei Tage gedauert.", "¡Gracias! Tardamos tres días."],
    ["f", "Oma", "Und warum hängt dieses Bild so tief?", "¿Y por qué ese cuadro está colgado tan bajo?"],
    ["m", "Tom", "Bitte schau nicht dahinter!", "¡Por favor, no mires atrás!"],
  ], [
    ch("¿Cuánto tardaron?", ["Tres días", "Un día", "Tres semanas", "Una tarde"], "«drei Tage gedauert»"),
    ch("¿Para qué sirve el cuadro?", ["Para tapar un error", "Para decorar", "Para la abuela", "Para medir la pared"], "«Bitte schau nicht dahinter!»"),
    tf("A la abuela le gusta el resultado.", true, "«kann sich sehen lassen»"),
  ]),
  "theater-b1": practice("teatro", "Repasar el teatro con situaciones nuevas.", [
    pcz("Ich schreibe es auf, ___ du es nicht vergisst.", "Lo anoto para que no te lo olvides.", ["damit", "um", "dass", "weil"], "damit", "Sujetos distintos: «damit»."),
    pcz("Er übt jeden Tag, ___ besser zu werden.", "Practica todos los días para mejorar.", ["um", "damit", "dass", "ohne"], "um", "Mismo sujeto: «um … zu»."),
    pcz("Kannst du das Gedicht ___?", "¿Te sabés el poema de memoria?", ["auswendig", "inwendig", "auswärts", "notwendig"], "auswendig", "De memoria."),
    qz("«Mitten im Film ging das Licht an.» ¿Qué pasó?", ["Se prendió la luz", "Se apagó la luz", "Terminó la película", "Se cortó el sonido"], "Se prendió la luz", "«angehen» = prenderse; «ausgehen» = apagarse."),
    { kind: "build", es: "En junio estrenamos una obra", answer: "Wir führen im Juni ein Stück auf", extra: ["ab", "führt", "eine"] },
    { kind: "write", es: "Decí que todavía no te sabés la letra de memoria.", references: ["Ich kann meinen Text noch nicht auswendig", "Meinen Text kann ich noch nicht auswendig"] },
    { kind: "dictation", de: "Wir mussten improvisieren", es: "Tuvimos que improvisar" },
    { kind: "speak", de: "Du musst lauter sprechen, damit man dich hinten hört", es: "Tenés que hablar más fuerte para que se te oiga atrás" },
  ], "Ensayo en el colectivo", "Dos actores aficionados", [
    ["m", "Jan", "Gib mir den Ring, oder du siehst die Sonne nie wieder!", "¡Dame el anillo o no volvés a ver el sol!"],
    ["f", "Lea", "Jan, nicht so laut. Alle schauen uns an.", "Jan, no tan fuerte. Nos miran todos."],
    ["m", "Jan", "Ich kann meinen Text noch nicht auswendig. Ich muss üben.", "Todavía no me sé la letra de memoria. Tengo que practicar."],
    ["f", "Lea", "Der Fahrer hat gerade die Polizei gerufen.", "El chofer acaba de llamar a la policía."],
  ], [
    ch("¿Dónde ensayan?", ["En el colectivo", "En el teatro", "En casa", "En una plaza"], "«Der Fahrer …»; el título lo confirma."),
    ch("¿Por qué llamó el chofer a la policía?", ["Creyó que era una amenaza real", "No pagaron", "Hubo un choque", "Robaron un anillo"], "Jan decía su letra en voz alta: «Gib mir den Ring …»"),
    tf("Jan ya se sabe todo su papel.", false, "«noch nicht auswendig»"),
  ]),
  "wandern-b1": practice("caminatas", "Repasar la montaña con situaciones nuevas.", [
    pcz("Das Hotel war teurer, ___ wir gedacht hatten.", "El hotel era más caro de lo que habíamos pensado.", ["als", "wie", "dass", "ob"], "als", "Comparativo + «als»."),
    pcz("Iss etwas, ___ wir losgehen.", "Comé algo antes de que salgamos.", ["bevor", "nachdem", "vor", "während"], "bevor", "Antes de que."),
    pcz("___ Wetterbericht regnet es morgen.", "Según el pronóstico, mañana llueve.", ["Laut", "Wegen", "Trotz", "Seit"], "Laut", "Según."),
    qz("Está oscureciendo y falta mucho. ¿Qué proponés?", ["Lass uns lieber umkehren.", "Die Aussicht ist herrlich.", "Ich habe neue Schuhe.", "Laut Karte ist es Montag."], "Lass uns lieber umkehren.", "«umkehren» = dar la vuelta."),
    { kind: "build", es: "Mis zapatos nuevos me sacaron ampollas", answer: "Meine neuen Schuhe haben mir Blasen gemacht", extra: ["neue", "mich", "hat"] },
    { kind: "write", es: "Decí que según el mapa faltan dos kilómetros.", references: ["Laut Karte sind es noch zwei Kilometer", "Laut der Karte sind es noch zwei Kilometer"] },
    { kind: "dictation", de: "Von oben hat man eine herrliche Aussicht", es: "Desde arriba hay una vista espléndida" },
    { kind: "speak", de: "Wir sind schon seit fünf Stunden unterwegs", es: "Ya hace cinco horas que estamos en camino" },
  ], "En el refugio", "Un caminante y la encargada", [
    ["m", "Herr Said", "Endlich! Der Weg ist steiler, als ich dachte.", "¡Por fin! El camino es más empinado de lo que pensaba."],
    ["f", "Frau Beck", "Willkommen! Sie sind zu Fuß gekommen? Die meisten nehmen die Seilbahn.", "¡Bienvenido! ¿Vino a pie? La mayoría toma el teleférico."],
    ["m", "Herr Said", "Es gibt eine Seilbahn?", "¿Hay un teleférico?"],
    ["f", "Frau Beck", "Ja, direkt neben dem Wanderweg.", "Sí, justo al lado del sendero."],
  ], [
    ch("¿Cómo llegó Herr Said?", ["A pie", "En teleférico", "En auto", "En bici"], "«Sie sind zu Fuß gekommen?»"),
    ch("¿Qué descubre?", ["Que había un teleférico", "Que el refugio está cerrado", "Que no hay comida", "Que perdió el mapa"], "«Es gibt eine Seilbahn?»"),
    tf("La mayoría sube caminando.", false, "«Die meisten nehmen die Seilbahn»"),
  ]),
};

const L: Record<string, Lesson> = {
  "sparen-b1": listening("una consulta sobre dinero", "Seguir una consulta larga sobre gastos.", "En una oficina de asesoría", "Una asesora y un cliente", [
    ["f", "Frau Aydin", "Guten Tag, Herr Said. Was führt Sie zu mir?", "Buen día, señor Said. ¿Qué lo trae por acá?"],
    ["m", "Herr Said", "Ich gebe jeden Monat zu viel aus. Dabei verdiene ich nicht schlecht.", "Todos los meses gasto de más. Y eso que no gano mal."],
    ["f", "Frau Aydin", "Wissen Sie, wofür Sie das Geld ausgeben?", "¿Sabe en qué gasta la plata?"],
    ["m", "Herr Said", "Für die Miete, das Auto und … für Kleinigkeiten.", "En el alquiler, el auto y… en cositas."],
    ["f", "Frau Aydin", "Diese Kleinigkeiten interessieren mich. Haben Sie sie aufgeschrieben?", "Esas cositas me interesan. ¿Las anotó?"],
    ["m", "Herr Said", "Ja, einen Monat lang. Es waren dreihundertzwanzig Euro!", "Sí, durante un mes. ¡Fueron trescientos veinte euros!"],
    ["f", "Frau Aydin", "Das überrascht viele. Worauf könnten Sie verzichten?", "Eso sorprende a muchos. ¿A qué podría renunciar?"],
    ["m", "Herr Said", "Auf das Mittagessen im Restaurant. Aber nicht auf meine Zeitung.", "Al almuerzo en el restaurante. Pero no a mi diario."],
    ["f", "Frau Aydin", "Gut, die behalten Sie. Und das Auto?", "Bien, ese lo conserva. ¿Y el auto?"],
    ["m", "Herr Said", "Ich fahre es nur am Sonntag, zum Waschen.", "Lo uso solo los domingos, para llevarlo a lavar."],
    ["f", "Frau Aydin", "Dann haben wir unsere Lösung schon gefunden, glaube ich.", "Entonces creo que ya encontramos la solución."],
    ["m", "Herr Said", "Das hatte ich befürchtet.", "Era lo que me temía."],
  ], [
    ch("¿Cuánto gastaba en cositas?", ["320 euros", "230 euros", "32 euros", "302 euros"], "«dreihundertzwanzig Euro!»"),
    ch("¿A qué NO quiere renunciar?", ["Al diario", "Al restaurante", "Al café", "Al auto"], "«Aber nicht auf meine Zeitung»"),
    ch("¿Para qué usa el auto?", ["Solo para llevarlo a lavar", "Para ir al trabajo", "Para viajar", "Para las compras"], "«nur am Sonntag, zum Waschen»"),
    ch("¿Cuál es la solución que insinúa la asesora?", ["Vender el auto", "Mudarse", "Ganar más", "Pedir un crédito"], "Después de oír que casi no lo usa: «haben wir unsere Lösung schon gefunden»."),
    tf("Herr Said gana muy poco.", false, "«Dabei verdiene ich nicht schlecht»"),
    tf("Anotó sus gastos durante un mes.", true, "«Ja, einen Monat lang»"),
  ]),
  "renovieren-b1": listening("un asesoramiento en la ferretería", "Seguir una conversación larga sobre pintura.", "En la ferretería", "Una vendedora y un cliente", [
    ["f", "Frau Beck", "Guten Tag! Kann ich Ihnen helfen?", "¡Buen día! ¿Lo puedo ayudar?"],
    ["m", "Max", "Ja, wir wollen das Wohnzimmer neu streichen.", "Sí, queremos volver a pintar el living."],
    ["f", "Frau Beck", "Wie groß ist es?", "¿Qué tamaño tiene?"],
    ["m", "Max", "Fünfundzwanzig Quadratmeter. Wie viel Farbe brauche ich?", "Veinticinco metros cuadrados. ¿Cuánta pintura necesito?"],
    ["f", "Frau Beck", "Zwei Eimer. Ist die Wand jetzt weiß?", "Dos baldes. ¿La pared ahora es blanca?"],
    ["m", "Max", "Nein, dunkelrot. Sie soll weiß werden.", "No, bordó. Tiene que quedar blanca."],
    ["f", "Frau Beck", "Oh. Dann nehmen Sie lieber vier. Sie müssen mindestens zweimal streichen.", "Uy. Entonces mejor lleve cuatro. Tiene que dar por lo menos dos manos."],
    ["m", "Max", "Kann ich das an einem Tag schaffen?", "¿Lo puedo hacer en un día?"],
    ["f", "Frau Beck", "Nein, die Farbe muss über Nacht trocknen. Haben Sie schon einmal gestrichen?", "No, la pintura tiene que secarse toda la noche. ¿Ya pintó alguna vez?"],
    ["m", "Max", "Ja, einen Zaun. Mit acht Jahren.", "Sí, una cerca. A los ocho años."],
    ["f", "Frau Beck", "Dann denken Sie daran: Zuerst müssen Sie die Möbel abdecken.", "Entonces recuerde: primero tiene que cubrir los muebles."],
    ["m", "Max", "Danke. Gibt es auch Farbe, die nach Kaffee riecht?", "Gracias. ¿También hay pintura con olor a café?"],
  ], [
    ch("¿Cuántos baldes le recomienda al final?", ["Cuatro", "Dos", "Tres", "Veinticinco"], "«Dann nehmen Sie lieber vier»"),
    ch("¿Por qué necesita más?", ["La pared es oscura", "La habitación es enorme", "La pintura es mala", "Quiere pintar el techo"], "«Nein, dunkelrot»"),
    ch("¿Por qué no alcanza con un día?", ["La pintura tiene que secarse", "El negocio cierra", "Max trabaja", "Faltan pinceles"], "«muss über Nacht trocknen»"),
    ch("¿Qué experiencia tiene Max?", ["Pintó una cerca de chico", "Ninguna", "Es pintor", "Pintó dos casas"], "«einen Zaun. Mit acht Jahren»"),
    tf("Max quiere la pared roja.", false, "«Sie soll weiß werden»"),
    tf("Hay que dar al menos dos manos.", true, "«mindestens zweimal streichen»"),
  ]),
  "theater-b1": listening("la primera reunión del grupo", "Seguir una conversación larga sobre los papeles.", "En la sala de ensayo", "Un director y una actriz nueva", [
    ["m", "Herr Neumann", "Willkommen in unserer Gruppe! Wir führen im Juni ein Stück auf.", "¡Bienvenida a nuestro grupo! En junio estrenamos una obra."],
    ["f", "Anna", "Toll! Welche Rolle bekomme ich?", "¡Genial! ¿Qué papel me toca?"],
    ["m", "Herr Neumann", "Hast du schon einmal gespielt?", "¿Ya actuaste alguna vez?"],
    ["f", "Anna", "In der Schule. Ich war ein Baum.", "En la escuela. Hacía de árbol."],
    ["m", "Herr Neumann", "Sehr gut, Bäume stehen ruhig. Bei uns spielst du die Köchin.", "Muy bien, los árboles se quedan quietos. Acá vas a hacer de la cocinera."],
    ["f", "Anna", "Hat sie viel Text?", "¿Tiene mucha letra?"],
    ["m", "Herr Neumann", "Nur zwölf Sätze. Aber sie weiß als Einzige, wer der Mörder ist.", "Solo doce oraciones. Pero es la única que sabe quién es el asesino."],
    ["f", "Anna", "Spannend! Wie oft proben wir?", "¡Qué intriga! ¿Cada cuánto ensayamos?"],
    ["m", "Herr Neumann", "Zweimal pro Woche, montags und mittwochs. Kannst du das?", "Dos veces por semana, lunes y miércoles. ¿Podés?"],
    ["f", "Anna", "Mittwochs erst ab sieben.", "Los miércoles recién desde las siete."],
    ["m", "Herr Neumann", "Kein Problem. Sprich den ersten Satz, und zwar laut, damit man dich hinten hört.", "No hay problema. Decí la primera oración, y fuerte, para que se te oiga atrás."],
    ["f", "Anna", "Die Suppe ist fertig, Herr Graf. Es ist Ihre letzte.", "La sopa está lista, señor conde. Es la última que toma."],
  ], [
    ch("¿Qué papel hizo Anna en la escuela?", ["Un árbol", "Una reina", "Una cocinera", "Un perro"], "«Ich war ein Baum»"),
    ch("¿Qué tiene de especial la cocinera?", ["Sabe quién es el asesino", "Es la protagonista", "No habla", "Canta"], "«sie weiß als Einzige, wer der Mörder ist»"),
    ch("¿Qué días ensayan?", ["Lunes y miércoles", "Martes y jueves", "Solo los miércoles", "Todos los días"], "«montags und mittwochs»"),
    ch("¿Desde qué hora puede Anna los miércoles?", ["Desde las siete", "Desde las seis", "Desde las nueve", "No puede"], "«erst ab sieben»"),
    tf("La cocinera tiene muchísima letra.", false, "«Nur zwölf Sätze»"),
    tf("Es una comedia sin crímenes.", false, "Hay un asesino: «wer der Mörder ist»"),
  ]),
  "wandern-b1": listening("un consejo antes de salir", "Seguir una conversación larga con una guía.", "En la oficina de turismo", "Una guía y un turista", [
    ["m", "Pablo", "Guten Morgen! Wir möchten heute auf den Berg.", "¡Buen día! Hoy queremos subir a la montaña."],
    ["f", "Frau Lenz", "Schön. Welche Schuhe haben Sie dabei?", "Qué lindo. ¿Qué calzado trajeron?"],
    ["m", "Pablo", "Sandalen. Meine neuen Schuhe haben mir Blasen gemacht.", "Sandalias. Mis zapatos nuevos me sacaron ampollas."],
    ["f", "Frau Lenz", "Mit Sandalen kommen Sie nicht weit. Der Weg ist steiler, als er aussieht.", "Con sandalias no van a llegar lejos. El camino es más empinado de lo que parece."],
    ["m", "Pablo", "Gibt es einen leichteren?", "¿Hay uno más fácil?"],
    ["f", "Frau Lenz", "Ja, um den See. Zwei Stunden, fast flach.", "Sí, alrededor del lago. Dos horas, casi plano."],
    ["m", "Pablo", "Und wo ist die Aussicht am schönsten?", "¿Y dónde es más linda la vista?"],
    ["f", "Frau Lenz", "Von der Kapelle hat man eine herrliche Aussicht. Das dauert zwanzig Minuten extra.", "Desde la capilla hay una vista espléndida. Son veinte minutos más."],
    ["m", "Pablo", "Wie wird das Wetter?", "¿Cómo va a estar el tiempo?"],
    ["f", "Frau Lenz", "Am Nachmittag gibt es ein Gewitter. Kehren Sie bis drei Uhr um!", "A la tarde hay tormenta. ¡Den la vuelta antes de las tres!"],
    ["m", "Pablo", "Gut. Kann man unterwegs etwas essen?", "Bien. ¿Se puede comer algo en el camino?"],
    ["f", "Frau Lenz", "In der Hütte am See. Der Apfelkuchen ist der wahre Grund für diese Wanderung.", "En el refugio del lago. La torta de manzana es el verdadero motivo de esta caminata."],
  ], [
    ch("¿Por qué lleva sandalias Pablo?", ["Sus zapatos le sacaron ampollas", "Hace calor", "Perdió los zapatos", "Son más lindas"], "«haben mir Blasen gemacht»"),
    ch("¿Cuánto dura la vuelta al lago?", ["Dos horas", "Tres horas", "Veinte minutos", "Cinco horas"], "«Zwei Stunden, fast flach»"),
    ch("¿Por qué hay que volver antes de las tres?", ["Hay tormenta", "Cierra el refugio", "Oscurece", "Sale el último colectivo"], "«Am Nachmittag gibt es ein Gewitter»"),
    ch("¿Qué recomienda comer la guía?", ["Torta de manzana", "Sopa", "Queso", "Pescado"], "«Der Apfelkuchen ist der wahre Grund»"),
    tf("El camino del lago es muy empinado.", false, "«fast flach»"),
    tf("La capilla queda en el mismo recorrido, sin tiempo extra.", false, "«zwanzig Minuten extra»"),
  ]),
};

const T: Record<string, Lesson> = {
  "sparen-b1": thema("palabras del ahorro", "🐖", "Sumar palabras sobre la plata de todos los días.", ["Estas palabras aparecen cuando organizás tus gastos."], ["Ahorro."], [
    w("das Haushaltsbuch", "el cuaderno de gastos", "📒", "Das Haushaltsbuch führt bei uns mein Mann.", "El cuaderno de gastos en casa lo lleva mi marido."),
    w("das Sparschwein", "la alcancía", "🐷", "Das Sparschwein ist erst halb voll.", "La alcancía está recién por la mitad."),
    w("der Notgroschen", "el dinero para emergencias", "🆘", "Der Notgroschen reicht für zwei Monate.", "El dinero para emergencias alcanza para dos meses."),
  ], [
    cz("Der ___ reicht für zwei Monate.", "El dinero para emergencias alcanza para dos meses.", ["Notgroschen", "Notausgang", "Notruf", "Notfall"], "Notgroschen", "«Not» + «Groschen», una moneda vieja."),
    cz("Das ___ ist erst halb voll.", "La alcancía está recién por la mitad.", ["Sparschwein", "Haustier", "Fass", "Schwimmbad"], "Sparschwein", "Un chanchito con ranura."),
    { kind: "build", es: "El cuaderno de gastos en casa lo lleva mi marido", answer: "Das Haushaltsbuch führt bei uns mein Mann", extra: ["meinen", "führen", "Der"] },
    { kind: "write", es: "Decí que la alcancía está recién por la mitad.", references: ["Das Sparschwein ist erst halb voll", "Das Sparschwein ist nur halb voll"] },
    { kind: "dictation", de: "Der Notgroschen reicht für zwei Monate", es: "El dinero para emergencias alcanza para dos meses" },
  ], "El chanchito roto", "Un padre y su hija", [
    ["f", "Mia", "Papa, das Sparschwein ist kaputt!", "¡Papá, la alcancía está rota!"],
    ["m", "Papa", "Wie ist das passiert?", "¿Cómo pasó?"],
    ["f", "Mia", "Es ist auf den Boden gefallen. Genau vor dem Spielzeugladen.", "Se cayó al piso. Justo delante de la juguetería."],
    ["m", "Papa", "Was für ein Zufall!", "¡Pero qué casualidad!"],
  ], [
    ch("¿Dónde se rompió la alcancía?", ["Frente a la juguetería", "En la cocina", "En la escuela", "En el banco"], "«Genau vor dem Spielzeugladen»"),
    ch("¿Qué sospecha el padre?", ["Que no fue casualidad", "Que la rompió el perro", "Que estaba vacía", "Que era vieja"], "«Was für ein Zufall!», dicho con ironía"),
    tf("La alcancía se cayó en casa.", false, "«vor dem Spielzeugladen»"),
  ]),
  "renovieren-b1": thema("herramientas para pintar", "🖌️", "Sumar palabras sobre arreglos en casa.", ["Estas palabras aparecen cuando arreglás la casa."], ["Arreglos."], [
    w("die Farbrolle", "el rodillo", "🖌️", "Die Farbrolle ist besser als ein Pinsel.", "El rodillo es mejor que un pincel."),
    w("der Farbeimer", "el balde de pintura", "🪣", "Der Farbeimer steht mitten im Weg.", "El balde de pintura está en el medio del paso."),
    w("die Wasserwaage", "el nivel", "📏", "Die Wasserwaage zeigt, dass alles gerade ist.", "El nivel muestra que está todo derecho."),
  ], [
    cz("Der ___ steht mitten im Weg.", "El balde de pintura está en el medio del paso.", ["Farbeimer", "Farbton", "Feierabend", "Schrankschlüssel"], "Farbeimer", "«Eimer» = balde."),
    cz("Die ___ ist besser als ein Pinsel.", "El rodillo es mejor que un pincel.", ["Farbrolle", "Hauptrolle", "Steckdose", "Tapete"], "Farbrolle", "Rueda por la pared."),
    { kind: "build", es: "El nivel muestra que está todo derecho", answer: "Die Wasserwaage zeigt, dass alles gerade ist", extra: ["das", "schief", "sind"] },
    { kind: "write", es: "Decí que el balde de pintura está en el medio del paso.", references: ["Der Farbeimer steht mitten im Weg", "Der Farbeimer steht im Weg"] },
    { kind: "dictation", de: "Die Farbrolle ist besser als ein Pinsel", es: "El rodillo es mejor que un pincel" },
  ], "Cuidado con el balde", "Una pareja pinta", [
    ["m", "Tom", "Vorsicht, der Farbeimer steht mitten im Weg!", "¡Cuidado, el balde de pintura está en el medio del paso!"],
    ["f", "Lea", "Zu spät. Mein linker Schuh ist jetzt grün.", "Demasiado tarde. Mi zapato izquierdo ahora es verde."],
    ["m", "Tom", "Dann mach den rechten auch grün.", "Entonces pintá de verde el derecho también."],
    ["f", "Lea", "Gib mir die Farbrolle!", "¡Dame el rodillo!"],
  ], [
    ch("¿Qué le pasó a Lea?", ["Metió el pie en la pintura", "Se cayó de la escalera", "Rompió el rodillo", "Perdió un zapato"], "«Mein linker Schuh ist jetzt grün»"),
    ch("¿Qué propone Tom?", ["Pintar también el otro zapato", "Lavar el zapato", "Comprar otros", "Parar de pintar"], "«Dann mach den rechten auch grün»"),
    tf("Tom avisó a tiempo.", false, "«Zu spät»"),
  ]),
  "theater-b1": thema("palabras del teatro", "🎟️", "Sumar palabras sobre el escenario.", ["Estas palabras aparecen en un teatro."], ["Teatro."], [
    w("das Kostüm", "el vestuario, el disfraz", "👗", "Das Kostüm ist mir viel zu weit.", "El vestuario me queda demasiado grande."),
    w("die Requisiten", "la utilería", "🗡️", "Die Requisiten haben die Kinder gebastelt.", "La utilería la hicieron los chicos."),
    w("der Applaus", "el aplauso", "👏", "Der Applaus wollte gar nicht aufhören.", "El aplauso no paraba nunca."),
  ], [
    cz("Der ___ wollte gar nicht aufhören.", "El aplauso no paraba nunca.", ["Applaus", "Eintritt", "Ausweis", "Stuhl"], "Applaus", "El público con las manos."),
    cz("Die ___ haben die Kinder gebastelt.", "La utilería la hicieron los chicos.", ["Requisiten", "Rezepte", "Rechnungen", "Reifen"], "Requisiten", "Los objetos que se usan en escena."),
    { kind: "build", es: "El vestuario me queda demasiado grande", answer: "Das Kostüm ist mir viel zu weit", extra: ["mich", "Der", "eng"] },
    { kind: "write", es: "Decí que la utilería la hicieron los chicos.", references: ["Die Requisiten haben die Kinder gebastelt", "Die Kinder haben die Requisiten gebastelt"] },
    { kind: "dictation", de: "Der Applaus wollte gar nicht aufhören", es: "El aplauso no paraba nunca" },
  ], "Detrás del telón", "Dos actores antes de salir", [
    ["m", "Max", "Das Kostüm ist mir viel zu weit. Wer hatte es vorher?", "El vestuario me queda demasiado grande. ¿Quién lo usaba antes?"],
    ["f", "Eva", "Herr Neumann. Halt die Hose einfach fest!", "El señor Neumann. ¡Sostené el pantalón y listo!"],
    ["m", "Max", "Ich brauche beide Hände für das Schwert.", "Necesito las dos manos para la espada."],
    ["f", "Eva", "Dann bekommst du sicher den größten Applaus.", "Entonces seguro que te llevás el mayor aplauso."],
  ], [
    ch("¿Qué problema tiene Max?", ["El pantalón le queda grande", "Se olvidó la letra", "Perdió la espada", "Llegó tarde"], "«viel zu weit»"),
    ch("¿Por qué no puede sostenerlo?", ["Necesita las manos para la espada", "Tiene frío", "Está cansado", "No quiere"], "«beide Hände für das Schwert»"),
    tf("El vestuario era de Herr Neumann.", true, "«Wer hatte es vorher?» – «Herr Neumann»"),
  ]),
  "wandern-b1": thema("palabras de la montaña", "🏔️", "Sumar palabras sobre caminatas.", ["Estas palabras aparecen en la montaña."], ["Montaña."], [
    w("der Wanderweg", "el sendero", "🥾", "Der Wanderweg ist gut markiert.", "El sendero está bien señalizado."),
    w("die Hütte", "el refugio", "🛖", "Die Hütte öffnet erst im Mai.", "El refugio abre recién en mayo."),
    w("der Wanderstock", "el bastón de caminata", "🦯", "Der Wanderstock schont meine Knie.", "El bastón de caminata me cuida las rodillas."),
  ], [
    cz("Der ___ schont meine Knie.", "El bastón de caminata me cuida las rodillas.", ["Wanderstock", "Stock", "Berg", "Rucksack"], "Wanderstock", "Te apoyás en él al caminar."),
    cz("Die ___ öffnet erst im Mai.", "El refugio abre recién en mayo.", ["Hütte", "Höhle", "Haut", "Hose"], "Hütte", "Casita en la montaña."),
    { kind: "build", es: "El sendero está bien señalizado", answer: "Der Wanderweg ist gut markiert", extra: ["Die", "markieren", "schlecht"] },
    { kind: "write", es: "Decí que el refugio abre recién en mayo.", references: ["Die Hütte öffnet erst im Mai", "Die Hütte macht erst im Mai auf"] },
    { kind: "dictation", de: "Der Wanderstock schont meine Knie", es: "El bastón de caminata me cuida las rodillas" },
  ], "Puerta cerrada", "Una pareja llega al refugio", [
    ["f", "Lea", "Geschlossen! Die Hütte öffnet erst im Mai.", "¡Cerrado! El refugio abre recién en mayo."],
    ["m", "Jan", "Welcher Tag ist heute?", "¿Qué día es hoy?"],
    ["f", "Lea", "Der dreißigste April.", "Treinta de abril."],
    ["m", "Jan", "Dann warten wir eben bis Mitternacht.", "Entonces esperamos hasta la medianoche, y listo."],
  ], [
    ch("¿Por qué está cerrado?", ["Abre recién en mayo", "Es domingo", "Es de noche", "Hay nieve"], "«öffnet erst im Mai»"),
    ch("¿Cuándo abriría?", ["Al día siguiente", "En un mes", "En una semana", "Nunca"], "Hoy es 30 de abril."),
    tf("Jan bromea con esperar hasta medianoche.", true, "«Dann warten wir eben bis Mitternacht»"),
  ]),
};

const F = {
  "sparen-b1": { prompt: "Escribí un plan de ahorro para vos: en qué gastás, a qué podés renunciar y a qué no, cuánto querés apartar y para qué.", focus: ["Ich gebe zu viel für … aus / Am Ende des Monats …", "Ich verzichte auf …, aber nicht auf …", "Ich lege jeden Monat … zurück, um … zu …"], minSentences: 6 },
  "renovieren-b1": { prompt: "Contá un arreglo que hiciste en casa (o inventalo): qué querías, los pasos en orden, qué salió mal y cómo quedó.", focus: ["Zuerst …, dann …, danach …, zum Schluss …", "Ich hätte mir das … vorgestellt", "Das Ergebnis kann sich sehen lassen"], minSentences: 6 },
  "theater-b1": { prompt: "Escribí un mail para invitar a un amigo a ver tu obra: de qué trata, qué papel hacés, cómo van los ensayos, cuándo es y por qué tiene que venir.", focus: ["Wir führen … auf / Ich spiele …", "Ich kann meinen Text (noch nicht) auswendig", "…, damit … / Ich würde mich freuen, wenn …"], minSentences: 6 },
  "wandern-b1": { prompt: "Contá una caminata o excursión: adónde fueron, cuánto duró, qué fue distinto de lo esperado, qué problema hubo y cómo terminó.", focus: ["Wir waren … Stunden unterwegs", "Der Weg war …er, als ich dachte", "…, bevor es dunkel wurde / Von oben …"], minSentences: 6 },
};

export const PACK_LEBEN_51: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
