// B1: dormir mal, pelearse y reconciliarse, extrañar, un trabajo extra.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("schlaf-b1", "Dormir mal", "😴", "B1", "Hablar del sueño, sus problemas y qué ayuda.", [
    lesson("b1-sl-wach", "Las tres de la mañana", "Contar cómo dormís y qué probaste.", "🌙", [
      v("Ich wache jede Nacht um drei auf.", "Me despierto todas las noches a las tres.", "🕒", "Ich wache jede Nacht um drei auf. Danach kann ich nicht mehr einschlafen.", "Me despierto todas las noches a las tres. Después no me puedo volver a dormir."),
      v("Mir gehen tausend Dinge durch den Kopf.", "Me pasan mil cosas por la cabeza.", "🌀", "Mir gehen tausend Dinge durch den Kopf. Vor allem die Arbeit.", "Me pasan mil cosas por la cabeza. Sobre todo, el trabajo."),
      v("Obwohl ich müde bin, kann ich nicht einschlafen.", "Aunque estoy cansado, no me puedo dormir.", "😵", "Obwohl ich müde bin, kann ich nicht einschlafen. Schafe zählen hilft nicht.", "Aunque estoy cansado, no me puedo dormir. Contar ovejas no ayuda."),
      v("Du schnarchst wie ein alter Traktor.", "Roncás como un tractor viejo.", "🚜", "Du schnarchst wie ein alter Traktor. Ich schlafe heute auf dem Sofa.", "Roncás como un tractor viejo. Hoy duermo en el sofá."),
      v("Ich habe heute total verschlafen.", "Hoy me quedé recontra dormido.", "⏰", "Ich habe heute total verschlafen. Der Wecker hat nicht geklingelt.", "Hoy me quedé recontra dormido. No sonó el despertador.", "«verschlafen» = quedarse dormido; no es «dormir mal»."),
      v("Seitdem ich früher ins Bett gehe, fühle ich mich fitter.", "Desde que me acuesto más temprano, me siento con más energía.", "💪", "Seitdem ich früher ins Bett gehe, fühle ich mich fitter. Probier es mal!", "Desde que me acuesto más temprano, me siento con más energía. ¡Probalo!"),
    ], [
      cz("___ ich müde bin, kann ich nicht einschlafen.", "Aunque estoy cansado, no me puedo dormir.", ["Obwohl", "Weil", "Damit", "Bevor"], "Obwohl", "Concesión: «obwohl»."),
      cz("Mir gehen tausend Dinge durch ___ Kopf.", "Me pasan mil cosas por la cabeza.", ["den", "dem", "der", "das"], "den", "«durch» + acusativo."),
      cz("Ich habe heute total ___.", "Hoy me quedé recontra dormido.", ["verschlafen", "geschlafen", "eingeschlafen", "ausgeschlafen"], "verschlafen", "Quedarse dormido por error."),
      cz("___ ich früher ins Bett gehe, fühle ich mich fitter.", "Desde que me acuesto más temprano, me siento con más energía.", ["Seitdem", "Bis", "Bevor", "Obwohl"], "Seitdem", "Desde que."),
      { kind: "build", es: "Me despierto todas las noches a las tres", answer: "Ich wache jede Nacht um drei auf", extra: ["an", "jeden", "am"] },
      { kind: "write", es: "Decile a alguien que ronca como un tractor viejo.", references: ["Du schnarchst wie ein alter Traktor", "Du schnarchst wie ein Traktor"] },
      { kind: "dictation", de: "Mir gehen tausend Dinge durch den Kopf", es: "Me pasan mil cosas por la cabeza" },
      { kind: "speak", de: "Obwohl ich müde bin, kann ich nicht einschlafen", es: "Aunque estoy cansado, no me puedo dormir" },
    ], "Ojeras", "Dos colegas junto a la máquina de café", [
      ["f", "Frau Beck", "Herr Roth, das ist schon Ihr vierter Kaffee.", "Señor Roth, ya es su cuarto café."],
      ["m", "Herr Roth", "Ich wache jede Nacht um drei auf. Mir gehen tausend Dinge durch den Kopf.", "Me despierto todas las noches a las tres. Me pasan mil cosas por la cabeza."],
      ["f", "Frau Beck", "Und Sie glauben, dass Kaffee dagegen hilft?", "¿Y cree que el café ayuda contra eso?"],
      ["m", "Herr Roth", "Nein. Aber er hilft gegen den Vormittag.", "No. Pero ayuda contra la mañana."],
      ["f", "Frau Beck", "Seitdem ich keinen mehr trinke, schlafe ich wie ein Baby.", "Desde que no tomo más, duermo como un bebé."],
    ], [
      ch("¿Cuántos cafés tomó Herr Roth?", ["Cuatro", "Tres", "Dos", "Ninguno"], "«Ihr vierter Kaffee»"),
      ch("¿Qué hizo Frau Beck para dormir mejor?", ["Dejó el café", "Se compró una cama", "Toma pastillas", "Hace deporte"], "«Seitdem ich keinen mehr trinke»"),
      tf("Herr Roth duerme toda la noche.", false, "«Ich wache jede Nacht um drei auf»"),
    ], ["«einschlafen» = dormirse; «aufwachen» = despertarse; «verschlafen» = quedarse dormido."], []),
  ], "Sos médico/a en Alemania, especialista en sueño. Tratás de usted. Le preguntás al usuario cómo duerme, qué hace antes de acostarse y le das consejos.", "Guten Tag! Wie haben Sie letzte Nacht geschlafen?", "¡Buen día! ¿Cómo durmió anoche?"),

  unit("streit-b1", "Pelearse y arreglarse", "🗯️", "B1", "Discutir sin herir, pedir perdón y hacer las paces.", [
    lesson("b1-sr-perdon", "Así no me hables", "Marcar un límite, disculparte y proponer una solución.", "🕊️", [
      v("Du hörst mir überhaupt nicht zu!", "¡No me escuchás para nada!", "🙉", "Du hörst mir überhaupt nicht zu! Leg bitte das Handy weg.", "¡No me escuchás para nada! Dejá el celular, por favor."),
      v("So habe ich das nicht gemeint.", "No lo dije con esa intención.", "😟", "So habe ich das nicht gemeint. Es kam falsch rüber.", "No lo dije con esa intención. Se entendió mal."),
      v("Es tut mir leid, dass ich so laut geworden bin.", "Perdoname por haber levantado la voz.", "😔", "Es tut mir leid, dass ich so laut geworden bin. Das war unfair.", "Perdoname por haber levantado la voz. Fue injusto."),
      v("Immer muss ich den ersten Schritt machen.", "Siempre tengo que dar yo el primer paso.", "👣", "Immer muss ich den ersten Schritt machen. Diesmal warte ich.", "Siempre tengo que dar yo el primer paso. Esta vez espero."),
      v("Lass uns in Ruhe darüber reden.", "Hablémoslo con calma.", "🪑", "Lass uns in Ruhe darüber reden. Aber nicht vor den Kindern.", "Hablémoslo con calma. Pero no delante de los chicos.", "«reden über» → «darüber»."),
      v("Wir haben uns wieder vertragen.", "Nos reconciliamos.", "🤗", "Wir haben uns wieder vertragen. Es ging um eine Zahnpasta.", "Nos reconciliamos. Fue por una pasta de dientes."),
    ], [
      cz("Du hörst ___ überhaupt nicht zu!", "¡No me escuchás para nada!", ["mir", "mich", "ich", "mein"], "mir", "«zuhören» + dativo."),
      cz("Lass uns in Ruhe ___ reden.", "Hablémoslo con calma.", ["darüber", "davor", "daran", "dafür"], "darüber", "«reden über»."),
      cz("Wir haben ___ wieder vertragen.", "Nos reconciliamos.", ["uns", "sich", "wir", "euch"], "uns", "«sich vertragen»: reflexivo."),
      cz("Es tut mir leid, ___ ich so laut geworden bin.", "Perdoname por haber levantado la voz.", ["dass", "weil", "ob", "damit"], "dass", "«Es tut mir leid, dass …»."),
      { kind: "build", es: "No lo dije con esa intención", answer: "So habe ich das nicht gemeint", extra: ["bin", "gemein", "mich"] },
      { kind: "write", es: "Decí que se reconciliaron.", references: ["Wir haben uns wieder vertragen", "Wir haben uns vertragen"] },
      { kind: "dictation", de: "Lass uns in Ruhe darüber reden", es: "Hablémoslo con calma" },
      { kind: "speak", de: "Du hörst mir überhaupt nicht zu", es: "¡No me escuchás para nada!" },
    ], "Después de la tormenta", "Una pareja en la cocina", [
      ["m", "Tom", "Es tut mir leid, dass ich so laut geworden bin.", "Perdoname por haber levantado la voz."],
      ["f", "Lea", "Danke. Ich war auch nicht gerade nett.", "Gracias. Yo tampoco fui precisamente amable."],
      ["m", "Tom", "Lass uns in Ruhe darüber reden. Worum ging es eigentlich?", "Hablémoslo con calma. ¿De qué se trataba, en realidad?"],
      ["f", "Lea", "Das ist ja das Problem. Du hörst mir überhaupt nicht zu!", "Ese es justamente el problema. ¡No me escuchás para nada!"],
      ["m", "Tom", "Wie bitte?", "¿Cómo?"],
    ], [
      ch("¿Por qué pide perdón Tom?", ["Levantó la voz", "Llegó tarde", "Rompió algo", "Olvidó un cumpleaños"], "«dass ich so laut geworden bin»"),
      ch("¿De qué se queja Lea?", ["De que Tom no la escucha", "De la cocina sucia", "Del dinero", "Del ruido"], "«Du hörst mir überhaupt nicht zu!»"),
      tf("Tom se acuerda bien del motivo de la pelea.", false, "«Worum ging es eigentlich?»"),
    ], ["En una discusión, «Ich fühle mich …» funciona mejor que «Du bist immer …»."], []),
  ], "Sos la pareja o compañero/a de piso alemán/a del usuario. Tuteás (du). Tuvieron una pelea chica; hablan con calma, piden perdón y buscan una solución.", "Können wir kurz reden? Ich bin noch ein bisschen sauer.", "¿Podemos hablar un ratito? Todavía estoy un poco enojado/a."),

  unit("heimweh-b1", "Extrañar", "🥲", "B1", "Hablar de lo que extrañás y de sentirte entre dos lugares.", [
    lesson("b1-hw-fremd", "Lejos de casa", "Explicar qué te falta y qué te ayuda.", "🏡", [
      v("Am meisten vermisse ich meine Familie.", "Lo que más extraño es a mi familia.", "👨‍👩‍👧", "Am meisten vermisse ich meine Familie. Und gleich danach das Essen.", "Lo que más extraño es a mi familia. Y enseguida después, la comida."),
      v("Hier ist alles ganz anders als bei uns.", "Acá es todo muy distinto que en mi país.", "🌍", "Hier ist alles ganz anders als bei uns. Sogar das Licht.", "Acá es todo muy distinto que en mi país. Hasta la luz."),
      v("Am Anfang habe ich mich sehr fremd gefühlt.", "Al principio me sentí muy ajeno.", "🧳", "Am Anfang habe ich mich sehr fremd gefühlt. Ich kannte niemanden.", "Al principio me sentí muy ajeno. No conocía a nadie."),
      v("Mit der Zeit gewöhnt man sich daran.", "Con el tiempo uno se acostumbra.", "🗓️", "Mit der Zeit gewöhnt man sich daran. Aber es dauert.", "Con el tiempo uno se acostumbra. Pero lleva tiempo."),
      v("Ich telefoniere jeden Sonntag mit meiner Mutter.", "Hablo por teléfono con mi mamá todos los domingos.", "📱", "Ich telefoniere jeden Sonntag mit meiner Mutter. Sie weint immer noch.", "Hablo por teléfono con mi mamá todos los domingos. Todavía llora."),
      v("Inzwischen habe ich zwei Zuhause.", "Ahora ya tengo dos hogares.", "🏘️", "Inzwischen habe ich zwei Zuhause. Und in beiden vermisse ich das andere.", "Ahora ya tengo dos hogares. Y en los dos extraño el otro."),
    ], [
      cz("Hier ist alles ganz anders ___ bei uns.", "Acá es todo muy distinto que en mi país.", ["als", "wie", "dass", "ob"], "als", "«anders als»."),
      cz("Am Anfang habe ich ___ sehr fremd gefühlt.", "Al principio me sentí muy ajeno.", ["mich", "mir", "sich", "ich"], "mich", "«sich fühlen»: acusativo."),
      cz("Mit der Zeit gewöhnt man sich ___.", "Con el tiempo uno se acostumbra.", ["daran", "darauf", "davon", "damit"], "daran", "«sich gewöhnen an»."),
      cz("Am ___ vermisse ich meine Familie.", "Lo que más extraño es a mi familia.", ["meisten", "mehr", "viel", "vielen"], "meisten", "«am meisten» = lo que más."),
      { kind: "build", es: "Ahora ya tengo dos hogares", answer: "Inzwischen habe ich zwei Zuhause", extra: ["zwischen", "hat", "Hause"] },
      { kind: "write", es: "Decí que con el tiempo uno se acostumbra.", references: ["Mit der Zeit gewöhnt man sich daran", "Man gewöhnt sich mit der Zeit daran"] },
      { kind: "dictation", de: "Am Anfang habe ich mich sehr fremd gefühlt", es: "Al principio me sentí muy ajeno" },
      { kind: "speak", de: "Am meisten vermisse ich meine Familie", es: "Lo que más extraño es a mi familia" },
    ], "Un domingo gris", "Una vecina y un recién llegado", [
      ["f", "Frau Lenz", "Pablo, Sie sehen traurig aus. Haben Sie Heimweh?", "Pablo, se lo ve triste. ¿Extraña su tierra?"],
      ["m", "Pablo", "Ein bisschen. Am meisten vermisse ich meine Familie. Und die Sonne.", "Un poco. Lo que más extraño es a mi familia. Y el sol."],
      ["f", "Frau Lenz", "Die Sonne kommt auch hierher. Im Juni, für zwei Wochen.", "El sol también viene acá. En junio, por dos semanas."],
      ["m", "Pablo", "Mit der Zeit gewöhnt man sich daran, sagen alle.", "Con el tiempo uno se acostumbra, dicen todos."],
      ["f", "Frau Lenz", "Ich lebe seit siebzig Jahren hier. Nein.", "Yo vivo acá hace setenta años. No."],
    ], [
      ch("¿Qué extraña Pablo?", ["A la familia y el sol", "El trabajo", "Su auto", "A Frau Lenz"], "«meine Familie. Und die Sonne»"),
      ch("¿Qué dice Frau Lenz sobre acostumbrarse al clima?", ["Que no pasa nunca", "Que tarda un mes", "Que es fácil", "Que hay que mudarse"], "«Ich lebe seit siebzig Jahren hier. Nein»"),
      tf("Según Frau Lenz, en junio hace sol tres meses seguidos.", false, "«für zwei Wochen»"),
    ], ["«vermissen» lleva acusativo directo: «Ich vermisse dich», sin preposición."], []),
  ], "Sos un/a compañero/a alemán/a que también vivió en el extranjero. Tuteás (du). Le preguntás al usuario qué extraña, qué le resulta raro y qué lo ayuda.", "Hey! Wie lange bist du jetzt schon hier?", "¡Ey! ¿Hace cuánto que estás acá?"),

  unit("nebenjob-b1", "Un trabajo extra", "🍕", "B1", "Buscar un trabajo por horas y hablar de turnos y plata.", [
    lesson("b1-nj-schicht", "Fines de semana en el café", "Preguntar por sueldo, turnos y condiciones.", "🧾", [
      v("Ich suche einen Job für zehn Stunden pro Woche.", "Busco un trabajo de diez horas por semana.", "🔎", "Ich suche einen Job für zehn Stunden pro Woche. Neben dem Studium schaffe ich nicht mehr.", "Busco un trabajo de diez horas por semana. Con la facultad no puedo hacer más."),
      v("Wie hoch ist der Stundenlohn?", "¿Cuánto se paga la hora?", "💶", "Wie hoch ist der Stundenlohn? Und wann wird er bezahlt?", "¿Cuánto se paga la hora? ¿Y cuándo se cobra?"),
      v("Kann ich die Schicht mit dir tauschen?", "¿Puedo cambiar el turno con vos?", "🔄", "Kann ich die Schicht mit dir tauschen? Am Samstag heiratet mein Bruder.", "¿Puedo cambiar el turno con vos? El sábado se casa mi hermano."),
      v("Das Trinkgeld wird unter allen aufgeteilt.", "La propina se reparte entre todos.", "🪙", "Das Trinkgeld wird unter allen aufgeteilt. Auch die Küche bekommt etwas.", "La propina se reparte entre todos. La cocina también recibe algo."),
      v("Ich habe schon einmal als Kellner gearbeitet.", "Ya trabajé una vez de mozo.", "🍽️", "Ich habe schon einmal als Kellner gearbeitet. Nur zwei Tage, aber intensiv.", "Ya trabajé una vez de mozo. Solo dos días, pero intensos."),
      v("Muss ich das bei der Steuer angeben?", "¿Tengo que declararlo en los impuestos?", "🧾", "Muss ich das bei der Steuer angeben? Ich verdiene ja nicht viel.", "¿Tengo que declararlo en los impuestos? Si no gano mucho."),
    ], [
      cz("Ich habe schon einmal ___ Kellner gearbeitet.", "Ya trabajé una vez de mozo.", ["als", "wie", "für", "zum"], "als", "Profesión o función: «als», sin artículo."),
      cz("Das Trinkgeld wird unter allen ___.", "La propina se reparte entre todos.", ["aufgeteilt", "mitgeteilt", "aufteilen", "verurteilt"], "aufgeteilt", "«aufteilen» = repartir."),
      cz("Wie ___ ist der Stundenlohn?", "¿Cuánto se paga la hora?", ["hoch", "groß", "lang", "breit"], "hoch", "Sueldos y precios son «hoch»."),
      cz("Kann ich die Schicht mit ___ tauschen?", "¿Puedo cambiar el turno con vos?", ["dir", "dich", "du", "dein"], "dir", "«mit» + dativo."),
      { kind: "build", es: "Busco un trabajo de diez horas por semana", answer: "Ich suche einen Job für zehn Stunden pro Woche", extra: ["ein", "vor", "besuche"] },
      { kind: "write", es: "Preguntá cuánto se paga la hora.", references: ["Wie hoch ist der Stundenlohn", "Wie ist der Stundenlohn"] },
      { kind: "dictation", de: "Das Trinkgeld wird unter allen aufgeteilt", es: "La propina se reparte entre todos" },
      { kind: "speak", de: "Kann ich die Schicht mit dir tauschen", es: "¿Puedo cambiar el turno con vos?" },
    ], "Entrevista rápida", "Una dueña de café y un estudiante", [
      ["f", "Frau Aydin", "Haben Sie Erfahrung?", "¿Tiene experiencia?"],
      ["m", "Max", "Ja, ich habe schon einmal als Kellner gearbeitet.", "Sí, ya trabajé una vez de mozo."],
      ["f", "Frau Aydin", "Wie lange denn?", "¿Cuánto tiempo?"],
      ["m", "Max", "Bis zum ersten Tablett. Wie hoch ist der Stundenlohn?", "Hasta la primera bandeja. ¿Cuánto se paga la hora?"],
      ["f", "Frau Aydin", "Vierzehn Euro. Minus Gläser.", "Catorce euros. Menos los vasos."],
    ], [
      ch("¿Qué pasó en el trabajo anterior de Max?", ["Se le cayó una bandeja", "Se enfermó", "Cerró el local", "Renunció por el sueldo"], "«Bis zum ersten Tablett»"),
      ch("¿Qué quiere decir «Minus Gläser»?", ["Que le descuenta los vasos rotos", "Que no hay vasos", "Que recibe vasos gratis", "Que lava vasos"], "Es una broma sobre lo que va a romper."),
      tf("El sueldo es de catorce euros la hora.", true, "«Vierzehn Euro»"),
    ], ["«als» = en función de: «als Kellner arbeiten»; «wie» = igual que: «Er arbeitet wie ein Kellner»."], []),
  ], "Tenés un café en Alemania y buscás personal para el fin de semana. Tratás de usted. Le preguntás al usuario por su experiencia, sus horarios y contestás sobre sueldo y turnos.", "Guten Tag! Sie kommen wegen der Stelle, oder?", "¡Buen día! Viene por el puesto, ¿no?"),
];

const R: Record<string, Lesson> = {
  "schlaf-b1": reading("Hundert Schafe", "Leer sobre una solución inesperada para el insomnio.", [], [], "Frau Beck zählt",
    ["Frau Beck wachte jede Nacht um drei auf. Obwohl sie müde war, konnte sie nicht wieder einschlafen, denn ihr gingen tausend Dinge durch den Kopf. Sie probierte Tee, Musik und warme Milch. Ihr Mann empfahl ihr, Schafe zu zählen. Das war leicht gesagt: Er schnarchte wie ein alter Traktor.", "Eines Nachts stand sie auf, ging in die Küche und begann, die Steuererklärung zu machen. Nach vier Minuten schlief sie am Tisch ein. Seitdem liegt das Formular neben ihrem Bett. Wenn sie aufwacht, liest sie eine halbe Seite, und schon fallen ihr die Augen zu. Fertig ist die Steuererklärung bis heute nicht. Aber Frau Beck fühlt sich fitter als je zuvor."],
    ["La señora Beck se despertaba todas las noches a las tres. Aunque estaba cansada, no se podía volver a dormir, porque le pasaban mil cosas por la cabeza. Probó con té, música y leche tibia. Su marido le recomendó contar ovejas. Fácil decirlo: él roncaba como un tractor viejo.", "Una noche se levantó, fue a la cocina y empezó a hacer la declaración de impuestos. A los cuatro minutos se durmió en la mesa. Desde entonces, el formulario está al lado de su cama. Cuando se despierta, lee media página y ya se le cierran los ojos. La declaración no está terminada hasta hoy. Pero la señora Beck se siente con más energía que nunca."],
    [ch("¿Qué le recomendó su marido?", ["Contar ovejas", "Tomar leche", "Escuchar música", "Leer un libro"], "«Schafe zu zählen»"),
     ch("¿Qué la hizo dormir al final?", ["La declaración de impuestos", "El té", "Una pastilla", "El sofá"], "«Nach vier Minuten schlief sie am Tisch ein»"),
     ch("¿Qué no terminó hasta hoy?", ["La declaración de impuestos", "Un libro", "La sopa", "Una carta"], "«Fertig ist die Steuererklärung bis heute nicht»"),
     tf("El marido duerme en silencio.", false, "«schnarchte wie ein alter Traktor»"),
     tf("Guarda el formulario junto a la cama.", true, "«neben ihrem Bett»"),
     tf("Hoy se siente peor que antes.", false, "«fitter als je zuvor»")]),
  "streit-b1": reading("Der Streit um das Fenster", "Leer sobre una pelea de oficina que se arregla.", [], [], "Auf oder zu?",
    ["Im Büro von Frau Aydin und Herrn Neumann gab es nur ein Fenster und zwei Meinungen. Er wollte es öffnen, sie wollte es schließen. «Sie hören mir überhaupt nicht zu!», rief sie eines Tages. Danach sprachen die beiden drei Wochen lang nur noch per E-Mail, obwohl ihre Tische nebeneinander standen.", "Keiner wollte den ersten Schritt machen. Dann ging das Fenster kaputt und ließ sich nicht mehr bewegen. Es stand genau halb offen. Am ersten Tag war es ihm zu warm und ihr zu kalt. Am zweiten Tag brachte er ihr einen Schal mit, und sie kaufte ihm ein kaltes Getränk. «So habe ich das nicht gemeint», sagten beide gleichzeitig. Das Fenster wurde nie repariert."],
    ["En la oficina de la señora Aydin y el señor Neumann había una sola ventana y dos opiniones. Él la quería abrir, ella la quería cerrar. «¡No me escucha para nada!», gritó ella un día. Después, durante tres semanas, los dos se hablaron solo por mail, aunque sus escritorios estaban uno al lado del otro.", "Ninguno quería dar el primer paso. Entonces la ventana se rompió y ya no se pudo mover. Quedó justo a medio abrir. El primer día, él tenía demasiado calor y ella demasiado frío. El segundo día, él le trajo una bufanda y ella le compró una bebida fría. «No lo dije con esa intención», dijeron los dos al mismo tiempo. La ventana nunca se reparó."],
    [ch("¿Por qué se pelean?", ["Por la ventana", "Por el sueldo", "Por el ruido", "Por el café"], "«nur ein Fenster und zwei Meinungen»"),
     ch("¿Cómo se comunicaron durante tres semanas?", ["Solo por mail", "Por teléfono", "Con papelitos", "No se comunicaron"], "«nur noch per E-Mail»"),
     ch("¿Qué los acercó?", ["Que la ventana se rompió", "Un jefe", "Una fiesta", "Un cambio de oficina"], "«Dann ging das Fenster kaputt»"),
     tf("Trabajaban en pisos distintos.", false, "«ihre Tische nebeneinander standen»"),
     tf("Él le regaló una bufanda.", true, "«brachte er ihr einen Schal mit»"),
     tf("Al final arreglaron la ventana.", false, "«wurde nie repariert»")]),
  "heimweh-b1": reading("Das Paket aus Rosario", "Leer sobre un paquete que huele a casa.", [], [], "Ein Kilo Heimat",
    ["Als Mia nach Kassel zog, fühlte sie sich am Anfang sehr fremd. Alles war ganz anders als bei ihr in Argentinien: Die Geschäfte waren sonntags zu, und die Nachbarn grüßten nur mit dem Kopf. Am meisten vermisste sie ihre Oma, mit der sie jeden Sonntag telefonierte.", "Im November kam ein Paket. Darin waren Süßigkeiten, ein Pullover und ein Kilo Mate. Mia machte sich einen, setzte sich auf die Treppe und weinte ein wenig. Die Nachbarin von oben blieb stehen. «Was trinken Sie da?», fragte sie. Mia gab ihr den Becher. Die Nachbarin probierte, machte ein furchtbares Gesicht und setzte sich neben sie. «Noch einen, bitte», sagte sie. Seitdem trinken sie jeden Sonntag zusammen."],
    ["Cuando Mia se mudó a Kassel, al principio se sintió muy ajena. Todo era muy distinto que en su casa, en Argentina: los negocios cerraban los domingos y los vecinos saludaban solo con la cabeza. Lo que más extrañaba era a su abuela, con la que hablaba por teléfono todos los domingos.", "En noviembre llegó un paquete. Adentro había golosinas, un pulóver y un kilo de yerba. Mia se preparó un mate, se sentó en la escalera y lloró un poco. La vecina de arriba se paró. «¿Qué está tomando?», preguntó. Mia le dio el mate. La vecina probó, puso una cara terrible y se sentó a su lado. «Otro, por favor», dijo. Desde entonces toman juntas todos los domingos."],
    [ch("¿A quién extraña más Mia?", ["A su abuela", "A su hermano", "A una amiga", "A su perro"], "«Am meisten vermisste sie ihre Oma»"),
     ch("¿Qué había en el paquete?", ["Golosinas, un pulóver y yerba", "Libros", "Fotos y cartas", "Dinero"], "«Süßigkeiten, ein Pullover und ein Kilo Mate»"),
     ch("¿Cómo reaccionó la vecina al probar?", ["Puso mala cara, pero pidió otro", "Se fue", "Lo tiró", "Le encantó enseguida"], "«machte ein furchtbares Gesicht … Noch einen, bitte»"),
     tf("Los negocios abrían los domingos.", false, "«waren sonntags zu»"),
     tf("El paquete llegó en noviembre.", true, "«Im November kam ein Paket»"),
     tf("La vecina no volvió nunca más.", false, "«trinken sie jeden Sonntag zusammen»")]),
  "nebenjob-b1": reading("Der schlechteste Kellner der Stadt", "Leer sobre un trabajo de fin de semana.", [], [], "Jans Samstage",
    ["Jan suchte einen Job für zehn Stunden pro Woche und fand ihn in einem kleinen Café. Er hatte noch nie als Kellner gearbeitet. Am ersten Samstag brachte er einem Gast die falsche Suppe, vergaß drei Rechnungen und ließ einen ganzen Teller Nudeln fallen. Seine Chefin sagte nichts. Das war schlimmer als jede Kritik.", "Am Abend wurde das Trinkgeld unter allen aufgeteilt. Es war doppelt so viel wie sonst. Die Gäste hatten nämlich sehr gelacht, denn Jan entschuldigte sich bei jedem Fehler mit einem kurzen Gedicht. Am nächsten Samstag war das Café voll. «Lassen Sie heute wieder etwas fallen?», fragte ein Kind. Inzwischen arbeitet Jan fehlerfrei. Die Gäste sind ein bisschen enttäuscht."],
    ["Jan buscaba un trabajo de diez horas por semana y lo encontró en un café chico. Nunca había trabajado de mozo. El primer sábado le llevó a un cliente la sopa equivocada, se olvidó de tres cuentas y dejó caer un plato entero de fideos. Su jefa no dijo nada. Eso fue peor que cualquier crítica.", "A la noche se repartió la propina entre todos. Era el doble de lo habitual. Es que los clientes se habían reído mucho, porque Jan se disculpaba por cada error con un poema corto. El sábado siguiente, el café estaba lleno. «¿Hoy va a dejar caer algo otra vez?», preguntó un chico. Ahora Jan trabaja sin errores. Los clientes están un poco decepcionados."],
    [ch("¿Qué hizo mal Jan el primer día?", ["Varias cosas: sopa, cuentas y un plato", "Llegó tarde", "Insultó a un cliente", "Rompió la caja"], "«die falsche Suppe, vergaß drei Rechnungen …»"),
     ch("¿Cómo se disculpaba?", ["Con un poema", "Con un café gratis", "Con flores", "Con una canción"], "«mit einem kurzen Gedicht»"),
     ch("¿Cómo fue la propina ese día?", ["El doble", "La mitad", "Igual que siempre", "No hubo"], "«doppelt so viel wie sonst»"),
     tf("La jefa lo retó a los gritos.", false, "«Seine Chefin sagte nichts»"),
     tf("Jan tenía mucha experiencia.", false, "«noch nie als Kellner gearbeitet»"),
     tf("Ahora trabaja sin errores.", true, "«Inzwischen arbeitet Jan fehlerfrei»")]),
};

const P: Record<string, Lesson> = {
  "schlaf-b1": practice("el sueño", "Repasar el dormir con situaciones nuevas.", [
    pcz("___ es regnet, gehen wir spazieren.", "Aunque llueve, salimos a caminar.", ["Obwohl", "Weil", "Damit", "Seitdem"], "Obwohl", "Concesión."),
    pcz("Entschuldigung, ich habe ___ und den Bus verpasst.", "Perdón, me quedé dormido y perdí el colectivo.", ["verschlafen", "ausgeschlafen", "geschlafen", "eingeschlafen"], "verschlafen", "Quedarse dormido por error."),
    pcz("___ ich hier wohne, schlafe ich besser.", "Desde que vivo acá, duermo mejor.", ["Seitdem", "Bis", "Bevor", "Obwohl"], "Seitdem", "Desde que."),
    qz("¿Qué dice alguien que no puede dormir por las preocupaciones?", ["Mir gehen tausend Dinge durch den Kopf.", "Ich habe total verschlafen.", "Ich schnarche sehr laut.", "Ich stehe gern früh auf."], "Mir gehen tausend Dinge durch den Kopf.", "Los pensamientos no paran."),
    { kind: "build", es: "Roncás como un tractor viejo", answer: "Du schnarchst wie ein alter Traktor", extra: ["als", "alten", "schnarcht"] },
    { kind: "write", es: "Decí que te despertás todas las noches a las tres.", references: ["Ich wache jede Nacht um drei auf", "Jede Nacht wache ich um drei auf"] },
    { kind: "dictation", de: "Ich habe heute total verschlafen", es: "Hoy me quedé recontra dormido" },
    { kind: "speak", de: "Seitdem ich früher ins Bett gehe, fühle ich mich fitter", es: "Desde que me acuesto más temprano, me siento con más energía" },
  ], "Vecinos de carpa", "Dos amigos en un campamento", [
    ["f", "Lea", "Du schnarchst wie ein alter Traktor. Ich habe kein Auge zugemacht.", "Roncás como un tractor viejo. No pegué un ojo."],
    ["m", "Jan", "Das war ich nicht. Ich lag die ganze Nacht wach.", "No fui yo. Estuve despierto toda la noche."],
    ["f", "Lea", "Und wer war es dann?", "¿Y entonces quién fue?"],
    ["m", "Jan", "Keine Ahnung. Aber es stand direkt vor dem Zelt.", "Ni idea. Pero estaba justo delante de la carpa."],
  ], [
    ch("¿Quién durmió esa noche?", ["Ninguno de los dos", "Solo Jan", "Solo Lea", "Los dos"], "«kein Auge zugemacht», «Ich lag die ganze Nacht wach»"),
    ch("¿De dónde venía el ruido, según Jan?", ["De delante de la carpa", "De otra carpa", "De un tractor", "De Lea"], "«direkt vor dem Zelt»"),
    tf("Jan admite que ronca.", false, "«Das war ich nicht»"),
  ]),
  "streit-b1": practice("conflictos", "Repasar peleas y disculpas con situaciones nuevas.", [
    pcz("Hört ___ bitte gut zu, Kinder!", "¡Escúchenla bien, chicos!", ["ihr", "sie", "ihre", "sich"], "ihr", "«zuhören» + dativo femenino."),
    pcz("Wir müssen ___ sprechen, so geht es nicht weiter.", "Tenemos que hablar de eso, así no se puede seguir.", ["darüber", "darauf", "daran", "dafür"], "darüber", "«sprechen über»."),
    pcz("Die Brüder haben ___ wieder vertragen.", "Los hermanos se reconciliaron.", ["sich", "ihnen", "uns", "sie"], "sich", "3.ª persona: «sich»."),
    qz("Dijiste algo que cayó mal sin querer. ¿Qué decís?", ["So habe ich das nicht gemeint.", "Du hörst nie zu.", "Mach du den ersten Schritt.", "Das ist dein Problem."], "So habe ich das nicht gemeint.", "Aclara la intención."),
    { kind: "build", es: "Siempre tengo que dar yo el primer paso", answer: "Immer muss ich den ersten Schritt machen", extra: ["der", "erste", "müssen"] },
    { kind: "write", es: "Pedí perdón por haber levantado la voz.", references: ["Es tut mir leid, dass ich so laut geworden bin", "Es tut mir leid, dass ich laut geworden bin"] },
    { kind: "dictation", de: "Wir haben uns wieder vertragen", es: "Nos reconciliamos" },
    { kind: "speak", de: "Lass uns in Ruhe darüber reden", es: "Hablémoslo con calma" },
  ], "La última porción", "Dos compañeros de piso", [
    ["f", "Anna", "Wer hat das letzte Stück Pizza gegessen?", "¿Quién se comió la última porción de pizza?"],
    ["m", "Max", "Es tut mir leid. Es stand kein Name drauf.", "Perdón. No tenía ningún nombre."],
    ["f", "Anna", "Doch, «Anna», ganz groß!", "¡Sí que tenía, «Anna», bien grande!"],
    ["m", "Max", "Ich dachte, so heißt die Pizza.", "Pensé que así se llamaba la pizza."],
  ], [
    ch("¿Qué excusa da Max al final?", ["Que creyó que era el nombre de la pizza", "Que tenía hambre", "Que fue otro", "Que estaba vencida"], "«Ich dachte, so heißt die Pizza»"),
    ch("¿Qué había escrito Anna?", ["Su nombre", "La fecha", "«No tocar»", "Nada"], "«Doch, «Anna», ganz groß!»"),
    tf("Max reconoce que se comió la porción.", true, "«Es tut mir leid»"),
  ]),
  "heimweh-b1": practice("extrañar", "Repasar la vida lejos de casa con situaciones nuevas.", [
    pcz("Das Leben hier ist anders, ___ ich dachte.", "La vida acá es distinta de lo que pensaba.", ["als", "wie", "ob", "dass"], "als", "«anders als»."),
    pcz("Ich habe mich noch nicht an das Wetter ___.", "Todavía no me acostumbré al clima.", ["gewöhnt", "gewohnt", "gewonnen", "gewöhnen"], "gewöhnt", "«sich gewöhnen» → gewöhnt."),
    pcz("Ich ___ dich sehr!", "¡Te extraño mucho!", ["vermisse", "verpasse", "vergesse", "verlasse"], "vermisse", "«vermissen» = extrañar; «verpassen» = perder (un tren)."),
    qz("«Er hat Heimweh.» ¿Qué le pasa?", ["Extraña su lugar", "Le duele la cabeza", "Está enojado", "Quiere viajar lejos"], "Extraña su lugar", "«Heim» + «Weh» = dolor de hogar."),
    { kind: "build", es: "Hablo por teléfono con mi mamá todos los domingos", answer: "Ich telefoniere jeden Sonntag mit meiner Mutter", extra: ["meine", "jede", "bei"] },
    { kind: "write", es: "Decí que lo que más extrañás es a tu familia.", references: ["Am meisten vermisse ich meine Familie", "Ich vermisse am meisten meine Familie"] },
    { kind: "dictation", de: "Hier ist alles ganz anders als bei uns", es: "Acá es todo muy distinto que en mi país" },
    { kind: "speak", de: "Mit der Zeit gewöhnt man sich daran", es: "Con el tiempo uno se acostumbra" },
  ], "Llamada del domingo", "Una madre y su hijo", [
    ["f", "Mama", "Isst du auch genug, Pablo?", "¿Comés lo suficiente, Pablo?"],
    ["m", "Pablo", "Ja, Mama. Die Deutschen essen abends kaltes Brot.", "Sí, mamá. Los alemanes a la noche comen pan frío."],
    ["f", "Mama", "Kaltes Brot? Du kommst sofort nach Hause!", "¿Pan frío? ¡Te volvés ya mismo a casa!"],
    ["m", "Pablo", "Mit der Zeit gewöhnt man sich daran. Es gibt dreihundert Sorten.", "Con el tiempo uno se acostumbra. Hay trescientas variedades."],
  ], [
    ch("¿Qué alarma a la madre?", ["La cena fría", "El clima", "El trabajo", "El idioma"], "«Kaltes Brot?»"),
    ch("¿Cómo la tranquiliza Pablo?", ["Dice que uno se acostumbra", "Promete volver", "Cambia de tema", "Cuelga"], "«Mit der Zeit gewöhnt man sich daran»"),
    tf("Pablo quiere volver enseguida.", false, "Defiende las costumbres locales."),
  ]),
  "nebenjob-b1": practice("trabajos por horas", "Repasar turnos y sueldo con situaciones nuevas.", [
    pcz("Meine Schwester arbeitet ___ Lehrerin.", "Mi hermana trabaja de maestra.", ["als", "wie", "für", "zur"], "als", "Función: «als»."),
    pcz("Die Arbeit wird gerecht ___.", "El trabajo se reparte con justicia.", ["aufgeteilt", "aufteilen", "mitgeteilt", "geteilte"], "aufgeteilt", "Pasiva: participio."),
    pcz("Die Miete ist viel zu ___.", "El alquiler es demasiado alto.", ["hoch", "groß", "teure", "lang"], "hoch", "Precios: «hoch»."),
    qz("No podés trabajar el sábado. ¿Qué le preguntás a un compañero?", ["Kann ich die Schicht mit dir tauschen?", "Wie hoch ist dein Lohn?", "Wo ist das Trinkgeld?", "Bist du Kellner?"], "Kann ich die Schicht mit dir tauschen?", "«tauschen» = intercambiar."),
    { kind: "build", es: "Ya trabajé una vez de mozo", answer: "Ich habe schon einmal als Kellner gearbeitet", extra: ["bin", "wie", "nie"] },
    { kind: "write", es: "Decí que buscás un trabajo de diez horas por semana.", references: ["Ich suche einen Job für zehn Stunden pro Woche", "Ich suche einen Job mit zehn Stunden pro Woche"] },
    { kind: "dictation", de: "Wie hoch ist der Stundenlohn", es: "¿Cuánto se paga la hora?" },
    { kind: "speak", de: "Das Trinkgeld wird unter allen aufgeteilt", es: "La propina se reparte entre todos" },
  ], "Pasear perros", "Una vecina y un estudiante", [
    ["f", "Frau Beck", "Suchen Sie noch einen Job? Ich brauche jemanden für meinen Hund.", "¿Todavía busca trabajo? Necesito a alguien para mi perro."],
    ["m", "Tim", "Gern! Wie hoch ist der Stundenlohn?", "¡Con gusto! ¿Cuánto se paga la hora?"],
    ["f", "Frau Beck", "Zwölf Euro. Aber er läuft nicht gern.", "Doce euros. Pero no le gusta caminar."],
    ["m", "Tim", "Und was mache ich dann eine Stunde lang?", "¿Y entonces qué hago durante una hora?"],
    ["f", "Frau Beck", "Sie tragen ihn. Er wiegt nur vierzig Kilo.", "Lo lleva a upa. Pesa solo cuarenta kilos."],
  ], [
    ch("¿Cuál es el trabajo?", ["Sacar al perro", "Cuidar a un chico", "Limpiar", "Cocinar"], "«jemanden für meinen Hund»"),
    ch("¿Qué complicación tiene?", ["Hay que llevar al perro a upa", "Pagan poco", "Es de noche", "El perro muerde"], "«Sie tragen ihn»"),
    tf("El perro pesa cuatro kilos.", false, "«nur vierzig Kilo»"),
  ]),
};

const L: Record<string, Lesson> = {
  "schlaf-b1": listening("una consulta por insomnio", "Seguir una consulta médica larga.", "En el consultorio", "Un médico y una paciente", [
    ["m", "Herr Said", "Guten Tag, Frau Aydin. Wie kann ich Ihnen helfen?", "Buen día, señora Aydin. ¿En qué la puedo ayudar?"],
    ["f", "Frau Aydin", "Obwohl ich müde bin, kann ich nicht einschlafen.", "Aunque estoy cansada, no me puedo dormir."],
    ["m", "Herr Said", "Seit wann haben Sie das Problem?", "¿Desde cuándo tiene el problema?"],
    ["f", "Frau Aydin", "Seit ungefähr sechs Wochen.", "Desde hace unas seis semanas."],
    ["m", "Herr Said", "Hat sich in dieser Zeit etwas verändert?", "¿Cambió algo en ese tiempo?"],
    ["f", "Frau Aydin", "Ich habe eine neue Stelle. Mir gehen tausend Dinge durch den Kopf.", "Tengo un trabajo nuevo. Me pasan mil cosas por la cabeza."],
    ["m", "Herr Said", "Was machen Sie in der letzten Stunde vor dem Schlafen?", "¿Qué hace en la última hora antes de dormir?"],
    ["f", "Frau Aydin", "Ich beantworte E-Mails. Im Bett.", "Contesto mails. En la cama."],
    ["m", "Herr Said", "Da haben wir es. Schreiben Sie abends lieber eine Liste für morgen, auf Papier.", "Ahí lo tenemos. Mejor escriba a la noche una lista para mañana, en papel."],
    ["f", "Frau Aydin", "Und keine Tabletten?", "¿Y pastillas no?"],
    ["m", "Herr Said", "Noch nicht. Kommen Sie in drei Wochen wieder.", "Todavía no. Vuelva en tres semanas."],
    ["f", "Frau Aydin", "Gern. Ihr Wartezimmer ist wunderbar. Dort habe ich eben zwanzig Minuten geschlafen.", "Con gusto. Su sala de espera es maravillosa. Ahí recién dormí veinte minutos."],
  ], [
    ch("¿Desde cuándo duerme mal?", ["Hace unas seis semanas", "Hace seis meses", "Desde ayer", "Hace tres semanas"], "«Seit ungefähr sechs Wochen»"),
    ch("¿Qué cambió en su vida?", ["Tiene un trabajo nuevo", "Se mudó", "Tuvo un bebé", "Se separó"], "«Ich habe eine neue Stelle»"),
    ch("¿Qué le aconseja el médico?", ["Escribir una lista en papel", "Tomar pastillas", "Contestar mails de día y noche", "Hacer una siesta"], "«eine Liste für morgen, auf Papier»"),
    ch("¿Dónde durmió bien?", ["En la sala de espera", "En la oficina", "En el tren", "En el sofá"], "«Ihr Wartezimmer ist wunderbar»"),
    tf("El médico le receta pastillas enseguida.", false, "«Noch nicht»"),
    tf("Tiene que volver en tres semanas.", true, "«Kommen Sie in drei Wochen wieder»"),
  ]),
  "streit-b1": listening("una mediación entre hermanos", "Seguir una conversación larga sobre un conflicto.", "En la cocina de la familia", "Un padre y su hija", [
    ["m", "Papa", "Mia, Tim sagt, dass du seit drei Tagen nicht mit ihm sprichst.", "Mia, Tim dice que hace tres días que no le hablás."],
    ["f", "Mia", "Er hört mir ja auch überhaupt nicht zu!", "¡Es que él tampoco me escucha para nada!"],
    ["m", "Papa", "Was ist denn passiert?", "¿Y qué pasó?"],
    ["f", "Mia", "Er hat mein Tagebuch gelesen.", "Leyó mi diario íntimo."],
    ["m", "Papa", "Das geht wirklich nicht. Hat er sich entschuldigt?", "Eso de verdad no se hace. ¿Pidió perdón?"],
    ["f", "Mia", "Ja, aber er hat dabei gelacht.", "Sí, pero mientras tanto se reía."],
    ["m", "Papa", "Und was hast du dann gemacht?", "¿Y vos qué hiciste entonces?"],
    ["f", "Mia", "Ich habe seine Schuhe aus dem Fenster geworfen.", "Tiré sus zapatos por la ventana."],
    ["m", "Papa", "Aha. Das hat er nicht erzählt. Und wer macht jetzt den ersten Schritt?", "Ajá. Eso no lo contó. ¿Y quién da ahora el primer paso?"],
    ["f", "Mia", "Er kann nicht. Er hat ja keine Schuhe.", "Él no puede. Si no tiene zapatos."],
    ["m", "Papa", "Dann holst du sie, und er schreibt dir eine richtige Entschuldigung.", "Entonces vos los buscás y él te escribe una disculpa como corresponde."],
    ["f", "Mia", "Gut. Aber sie liegen im Garten von Herrn Roth, und der hat einen Hund.", "Bueno. Pero están en el jardín del señor Roth, y él tiene un perro."],
  ], [
    ch("¿Qué hizo Tim?", ["Leyó el diario de Mia", "Rompió su celular", "Se comió su torta", "Perdió sus llaves"], "«Er hat mein Tagebuch gelesen»"),
    ch("¿Qué hizo Mia?", ["Tiró los zapatos de Tim", "Leyó su diario", "Le pegó", "Lloró"], "«seine Schuhe aus dem Fenster geworfen»"),
    ch("¿Qué propone el padre?", ["Que cada uno repare algo", "Que no se hablen más", "Que Tim se mude", "Que Mia pague"], "«Dann holst du sie, und er schreibt …»"),
    ch("¿Dónde están los zapatos?", ["En el jardín del vecino", "En la basura", "En el sótano", "En la calle"], "«im Garten von Herrn Roth»"),
    tf("Tim se disculpó con seriedad.", false, "«er hat dabei gelacht»"),
    tf("Tim le contó todo al padre.", false, "«Das hat er nicht erzählt»"),
  ]),
  "heimweh-b1": listening("una entrevista sobre emigrar", "Seguir una entrevista larga sobre vivir lejos.", "En una radio local", "Una periodista y un cocinero", [
    ["f", "Anna", "Herr Said, Sie leben seit zwölf Jahren in Dresden. Wie war der Anfang?", "Señor Said, hace doce años que vive en Dresde. ¿Cómo fue el comienzo?"],
    ["m", "Herr Said", "Schwer. Am Anfang habe ich mich sehr fremd gefühlt.", "Difícil. Al principio me sentí muy ajeno."],
    ["f", "Anna", "Was haben Sie am meisten vermisst?", "¿Qué fue lo que más extrañó?"],
    ["m", "Herr Said", "Den Lärm. In Kairo ist es nie still. Hier hörte ich nachts nur den Kühlschrank.", "El ruido. En El Cairo nunca hay silencio. Acá, de noche, solo oía la heladera."],
    ["f", "Anna", "Und was hat Ihnen geholfen?", "¿Y qué lo ayudó?"],
    ["m", "Herr Said", "Das Kochen. Ich habe für das ganze Haus gekocht, bei offener Tür.", "Cocinar. Cociné para todo el edificio, con la puerta abierta."],
    ["f", "Anna", "Sind die Nachbarn gekommen?", "¿Vinieron los vecinos?"],
    ["m", "Herr Said", "Zuerst nur einer. Er wollte sich über den Geruch beschweren.", "Al principio, solo uno. Se quería quejar del olor."],
    ["f", "Anna", "Oh. Und dann?", "Uy. ¿Y después?"],
    ["m", "Herr Said", "Dann hat er drei Teller gegessen. Heute ist er mein Geschäftspartner.", "Después se comió tres platos. Hoy es mi socio."],
    ["f", "Anna", "Wo ist denn jetzt Ihr Zuhause?", "¿Y dónde está ahora su hogar?"],
    ["m", "Herr Said", "Inzwischen habe ich zwei Zuhause. In Kairo vermisse ich sogar den Kühlschrank.", "Ahora ya tengo dos hogares. En El Cairo extraño hasta la heladera."],
  ], [
    ch("¿Cuánto hace que vive en Dresde?", ["Doce años", "Dos años", "Veinte años", "Diez años"], "«seit zwölf Jahren»"),
    ch("¿Qué extrañaba más?", ["El ruido", "El silencio", "A sus hermanos", "El calor"], "«Den Lärm»"),
    ch("¿Por qué vino el primer vecino?", ["Para quejarse del olor", "Para comer", "Para saludar", "Para pedir sal"], "«sich über den Geruch beschweren»"),
    ch("¿Qué es hoy ese vecino?", ["Su socio", "Su enemigo", "Su jefe", "Su cliente"], "«mein Geschäftspartner»"),
    tf("Cocinaba con la puerta cerrada.", false, "«bei offener Tür»"),
    tf("Siente que tiene dos hogares.", true, "«zwei Zuhause»"),
  ]),
  "nebenjob-b1": listening("una entrevista en la panadería", "Seguir una entrevista de trabajo larga.", "En una panadería", "Un panadero y una estudiante", [
    ["m", "Herr Roth", "Sie suchen also einen Job für zehn Stunden pro Woche?", "¿Así que busca un trabajo de diez horas por semana?"],
    ["f", "Lea", "Ja, am liebsten am Wochenende.", "Sí, preferentemente los fines de semana."],
    ["m", "Herr Roth", "Sehr gut. Wir öffnen am Samstag um sechs.", "Muy bien. Los sábados abrimos a las seis."],
    ["f", "Lea", "Um sechs Uhr abends?", "¿A las seis de la tarde?"],
    ["m", "Herr Roth", "Morgens. Wir sind eine Bäckerei.", "De la mañana. Somos una panadería."],
    ["f", "Lea", "Verstehe. Wie hoch ist der Stundenlohn?", "Entiendo. ¿Cuánto se paga la hora?"],
    ["m", "Herr Roth", "Vierzehn Euro fünfzig. Und das Brot vom Vortag dürfen Sie mitnehmen.", "Catorce con cincuenta. Y se puede llevar el pan del día anterior."],
    ["f", "Lea", "Das klingt gut. Muss ich auch backen?", "Suena bien. ¿También tengo que hornear?"],
    ["m", "Herr Roth", "Nein, nur verkaufen. Haben Sie das schon einmal gemacht?", "No, solo vender. ¿Ya lo hizo alguna vez?"],
    ["f", "Lea", "Ich habe schon einmal als Eisverkäuferin gearbeitet.", "Ya trabajé una vez de vendedora de helados."],
    ["m", "Herr Roth", "Perfekt. Können Sie diesen Samstag zur Probe kommen?", "Perfecto. ¿Puede venir este sábado a prueba?"],
    ["f", "Lea", "Ja. Ich gehe am Freitag dann einfach gar nicht erst schlafen.", "Sí. Entonces el viernes directamente no me voy a dormir."],
  ], [
    ch("¿A qué hora abre la panadería el sábado?", ["A las seis de la mañana", "A las seis de la tarde", "A las siete", "A las ocho"], "«Morgens. Wir sind eine Bäckerei»"),
    ch("¿Cuánto se paga la hora?", ["14,50 euros", "15,40 euros", "14 euros", "50 euros"], "«Vierzehn Euro fünfzig»"),
    ch("¿Qué se puede llevar Lea?", ["El pan del día anterior", "Una torta", "Café", "La propina"], "«das Brot vom Vortag»"),
    ch("¿Cuál va a ser su tarea?", ["Vender", "Hornear", "Limpiar", "Repartir"], "«nur verkaufen»"),
    tf("Lea ya vendió helados.", true, "«als Eisverkäuferin gearbeitet»"),
    tf("Lea prefiere trabajar entre semana.", false, "«am liebsten am Wochenende»"),
  ]),
};

const T: Record<string, Lesson> = {
  "schlaf-b1": thema("palabras del sueño", "💤", "Sumar palabras sobre dormir.", ["Estas palabras aparecen cuando hablás de tus noches."], ["Sueño."], [
    w("der Albtraum", "la pesadilla", "👻", "Der Albtraum kommt immer kurz vor dem Wecker.", "La pesadilla llega siempre justo antes del despertador."),
    w("der Mittagsschlaf", "la siesta", "🛋️", "Der Mittagsschlaf ist meinem Opa heilig.", "La siesta es sagrada para mi abuelo."),
    w("das Schlafmittel", "el somnífero", "💊", "Das Schlafmittel gibt es nur auf Rezept.", "El somnífero se vende solo con receta."),
  ], [
    cz("Der ___ ist meinem Opa heilig.", "La siesta es sagrada para mi abuelo.", ["Mittagsschlaf", "Mittagstisch", "Winterschlaf", "Feierabend"], "Mittagsschlaf", "«Mittag» + «Schlaf»."),
    cz("Der ___ kommt immer kurz vor dem Wecker.", "La pesadilla llega siempre justo antes del despertador.", ["Albtraum", "Baum", "Schaum", "Raum"], "Albtraum", "Un sueño feo."),
    { kind: "build", es: "El somnífero se vende solo con receta", answer: "Das Schlafmittel gibt es nur auf Rezept", extra: ["mit", "geben", "Der"] },
    { kind: "write", es: "Decí que la siesta es sagrada para tu abuelo.", references: ["Der Mittagsschlaf ist meinem Opa heilig", "Meinem Opa ist der Mittagsschlaf heilig"] },
    { kind: "dictation", de: "Der Albtraum kommt immer kurz vor dem Wecker", es: "La pesadilla llega siempre justo antes del despertador" },
  ], "La pesadilla", "Una pareja a la mañana", [
    ["m", "Tom", "Ich hatte einen Albtraum. Es war Montag, und ich musste arbeiten.", "Tuve una pesadilla. Era lunes y tenía que trabajar."],
    ["f", "Eva", "Tom, es ist Montag.", "Tom, es lunes."],
    ["m", "Tom", "Dann schlafe ich jetzt weiter. Vielleicht endet er gut.", "Entonces sigo durmiendo. Quizás termina bien."],
    ["f", "Eva", "Er endet mit deinem Chef am Telefon.", "Termina con tu jefe al teléfono."],
  ], [
    ch("¿Cuál era la pesadilla de Tom?", ["Que era lunes y trabajaba", "Que lo perseguían", "Que se caía", "Que perdía el tren"], "«Es war Montag, und ich musste arbeiten»"),
    ch("¿Quién llama?", ["El jefe", "La madre", "Un amigo", "Nadie"], "«mit deinem Chef am Telefon»"),
    tf("En realidad es domingo.", false, "«Tom, es ist Montag»"),
  ]),
  "streit-b1": thema("palabras de pareja y pelea", "💔", "Sumar palabras sobre conflictos.", ["Estas palabras aparecen cuando dos personas discuten."], ["Peleas."], [
    w("die Umarmung", "el abrazo", "🫂", "Die Umarmung hat alles wieder gutgemacht.", "El abrazo arregló todo."),
    w("die Beleidigung", "el insulto", "🤬", "Die Beleidigung tut ihm heute noch weh.", "El insulto le duele todavía hoy."),
    w("der Sündenbock", "el chivo expiatorio", "🐐", "Der Sündenbock bin wieder einmal ich.", "El chivo expiatorio, una vez más, soy yo."),
  ], [
    cz("Der ___ bin wieder einmal ich.", "El chivo expiatorio, una vez más, soy yo.", ["Sündenbock", "Hammer", "Bodensee", "Rucksack"], "Sündenbock", "El que carga con la culpa."),
    cz("Die ___ tut ihm heute noch weh.", "El insulto le duele todavía hoy.", ["Beleidigung", "Beleuchtung", "Bestellung", "Bedienung"], "Beleidigung", "Palabras que hieren."),
    { kind: "build", es: "El abrazo arregló todo", answer: "Die Umarmung hat alles wieder gutgemacht", extra: ["haben", "Der", "nichts"] },
    { kind: "write", es: "Decí que el insulto a él le duele todavía hoy.", references: ["Die Beleidigung tut ihm heute noch weh", "Die Beleidigung tut ihm noch heute weh"] },
    { kind: "dictation", de: "Der Sündenbock bin wieder einmal ich", es: "El chivo expiatorio, una vez más, soy yo" },
  ], "¿Quién dejó la puerta abierta?", "Dos hermanos en casa", [
    ["f", "Mia", "Tim, du hast die Tür offen gelassen. Die Katze ist weg!", "Tim, dejaste la puerta abierta. ¡La gata no está!"],
    ["m", "Tim", "Der Sündenbock bin wieder einmal ich.", "El chivo expiatorio, una vez más, soy yo."],
    ["f", "Mia", "Wer soll es denn sonst gewesen sein?", "¿Y quién va a haber sido, si no?"],
    ["m", "Tim", "Die Katze. Sie kann das schon seit einem Jahr.", "La gata. Sabe hacerlo hace un año."],
  ], [
    ch("¿De qué acusa Mia a Tim?", ["De dejar la puerta abierta", "De romper algo", "De molestar a la gata", "De mentir"], "«du hast die Tür offen gelassen»"),
    ch("¿Quién abrió la puerta, según Tim?", ["La gata", "El viento", "Mia", "El padre"], "«Die Katze. Sie kann das …»"),
    tf("Tim acepta la culpa.", false, "«Der Sündenbock bin wieder einmal ich»"),
  ]),
  "heimweh-b1": thema("palabras del desarraigo", "🧭", "Sumar palabras sobre pertenecer y extrañar.", ["Estas palabras aparecen cuando vivís lejos."], ["Lejos."], [
    w("die Fremde", "la tierra extraña", "🌅", "Die Fremde wird langsam vertraut.", "La tierra extraña de a poco se vuelve familiar."),
    w("der Landsmann", "el compatriota", "🌐", "Der Landsmann aus Rosario grillt für alle.", "El compatriota de Rosario hace asado para todos."),
    w("die Zeitverschiebung", "la diferencia horaria", "🕰️", "Die Zeitverschiebung macht das Telefonieren schwer.", "La diferencia horaria complica las llamadas."),
  ], [
    cz("Die ___ macht das Telefonieren schwer.", "La diferencia horaria complica las llamadas.", ["Zeitverschiebung", "Zeitung", "Zeitschrift", "Jahreszeit"], "Zeitverschiebung", "«Zeit» + «verschieben»."),
    cz("Der ___ aus Rosario grillt für alle.", "El compatriota de Rosario hace asado para todos.", ["Landsmann", "Kaufmann", "Feuerwehrmann", "Schneemann"], "Landsmann", "Alguien del mismo país."),
    { kind: "build", es: "La tierra extraña de a poco se vuelve familiar", answer: "Die Fremde wird langsam vertraut", extra: ["werden", "Der", "fremd"] },
    { kind: "write", es: "Decí que la diferencia horaria complica las llamadas.", references: ["Die Zeitverschiebung macht das Telefonieren schwer", "Die Zeitverschiebung macht das Telefonieren schwierig"] },
    { kind: "dictation", de: "Der Landsmann aus Rosario grillt für alle", es: "El compatriota de Rosario hace asado para todos" },
  ], "Soñar en alemán", "Dos amigos extranjeros en un café", [
    ["f", "Eva", "Letzte Nacht habe ich zum ersten Mal auf Deutsch geträumt.", "Anoche soñé por primera vez en alemán."],
    ["m", "Pablo", "Die Muttersprache vergisst man aber nie ganz. Was hast du geträumt?", "Pero la lengua materna nunca se olvida del todo. ¿Qué soñaste?"],
    ["f", "Eva", "Ich war auf dem Amt, und mir fehlte ein Formular.", "Estaba en una oficina pública y me faltaba un formulario."],
    ["m", "Pablo", "Jetzt bist du wirklich angekommen.", "Ahora sí que llegaste de verdad."],
  ], [
    ch("¿Qué fue nuevo para Eva?", ["Soñó en alemán", "Fue a una oficina", "Conoció a Pablo", "Extrañó su casa"], "«zum ersten Mal auf Deutsch geträumt»"),
    ch("¿Qué le faltaba en el sueño?", ["Un formulario", "El pasaporte", "Plata", "Los zapatos"], "«mir fehlte ein Formular»"),
    tf("Pablo lo toma con humor.", true, "«Jetzt bist du wirklich angekommen»"),
  ]),
  "nebenjob-b1": thema("palabras del trabajo por horas", "🕘", "Sumar palabras sobre trabajos temporales.", ["Estas palabras aparecen cuando buscás un trabajo extra."], ["Trabajo extra."], [
    w("die Aushilfe", "el personal eventual", "🧑‍🍳", "Die Aushilfe kennt schon alle Stammgäste.", "La persona contratada por horas ya conoce a todos los clientes habituales."),
    w("der Einsatzplan", "el cronograma de turnos", "🗓️", "Der Einsatzplan hängt neben der Kaffeemaschine.", "El cronograma de turnos está colgado al lado de la máquina de café."),
    w("die Spätschicht", "el turno noche", "🌃", "Die Spätschicht geht bis Mitternacht.", "El turno noche dura hasta la medianoche."),
  ], [
    cz("Der ___ hängt neben der Kaffeemaschine.", "El cronograma de turnos está colgado al lado de la máquina de café.", ["Einsatzplan", "Stadtplan", "Dienstag", "Fahrplan"], "Einsatzplan", "Dice quién trabaja y cuándo."),
    cz("Die ___ geht bis Mitternacht.", "El turno noche dura hasta la medianoche.", ["Spätschicht", "Geschichte", "Nachricht", "Vorsicht"], "Spätschicht", "«spät» + «Schicht»."),
    { kind: "build", es: "El personal eventual ya conoce a todos los clientes habituales", answer: "Die Aushilfe kennt schon alle Stammgäste", extra: ["kennen", "weiß", "noch"] },
    { kind: "write", es: "Decí que el turno noche dura hasta la medianoche.", references: ["Die Spätschicht geht bis Mitternacht", "Die Spätschicht dauert bis Mitternacht"] },
    { kind: "dictation", de: "Der Einsatzplan hängt neben der Kaffeemaschine", es: "El cronograma de turnos está colgado al lado de la máquina de café" },
  ], "Un cronograma injusto", "Dos mozos en la pausa", [
    ["m", "Max", "Schon wieder habe ich am Samstag die Spätschicht!", "¡Otra vez tengo el turno noche el sábado!"],
    ["f", "Anna", "Wer schreibt eigentlich den Einsatzplan?", "¿Quién hace el cronograma, en realidad?"],
    ["m", "Max", "Tom. Und der hat immer frei, wenn Fußball läuft.", "Tom. Y él siempre tiene franco cuando hay fútbol."],
    ["f", "Anna", "Dann lernen wir jetzt, wie man seine Unterschrift schreibt.", "Entonces ahora aprendemos a hacer su firma."],
  ], [
    ch("¿De qué se queja Max?", ["Del turno del sábado a la noche", "Del sueldo", "De la propina", "De Anna"], "«am Samstag die Spätschicht!»"),
    ch("¿Quién hace el cronograma?", ["Tom", "Anna", "Max", "El jefe"], "«Tom. Und der hat immer frei …»"),
    tf("Tom trabaja siempre durante los partidos.", false, "«der hat immer frei, wenn Fußball läuft»"),
  ]),
};

const F = {
  "schlaf-b1": { prompt: "Escribí a un foro sobre problemas para dormir: qué te pasa, desde cuándo, qué ya probaste y qué querés saber. (O contestá a alguien con consejos.)", focus: ["Obwohl ich müde bin, …", "Mir gehen … durch den Kopf / Ich wache … auf", "Seitdem ich …, …"], minSentences: 6 },
  "streit-b1": { prompt: "Te peleaste con un amigo o familiar. Escribile un mail: contá cómo te sentís, qué entendiste mal, pedí perdón y proponé hablar.", focus: ["Es tut mir leid, dass …", "So habe ich das nicht gemeint", "Lass uns in Ruhe darüber reden"], minSentences: 6 },
  "heimweh-b1": { prompt: "Escribí sobre una vez que estuviste lejos de tu casa: dónde, cómo fue el principio, qué extrañabas, qué te ayudó y qué extrañás ahora de ese lugar.", focus: ["Am Anfang habe ich mich … gefühlt", "Am meisten habe ich … vermisst", "Mit der Zeit … / anders als bei uns"], minSentences: 6 },
  "nebenjob-b1": { prompt: "Escribí un mail para un trabajo de fin de semana: quién sos, qué experiencia tenés, cuándo podés y dos preguntas (sueldo, turnos).", focus: ["Ich suche einen Job für … / Ich habe schon als … gearbeitet", "Ich könnte am … arbeiten", "Wie hoch ist …? / Muss ich …?"], minSentences: 6 },
};

export const PACK_LEBEN_59: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
