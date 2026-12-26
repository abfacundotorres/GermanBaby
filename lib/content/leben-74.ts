// A2: el celular roto, una visita guiada, pescar, una sorpresa de cumpleaños.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("handy-a2", "Se me rompió el celular", "📱", "A2", "Explicar qué pasó y pedir un arreglo.", [
    lesson("a2-hd-kaputt", "En el agua", "Contar el accidente y preguntar por el arreglo.", "🔧", [
      v("Mein Handy ist ins Wasser gefallen.", "Se me cayó el celular al agua.", "💦", "Mein Handy ist ins Wasser gefallen. In die Suppe, genauer gesagt.", "Se me cayó el celular al agua. A la sopa, para ser exactos."),
      v("Das Glas hat einen Riss.", "El vidrio tiene una rajadura.", "💥", "Das Glas hat einen Riss. Aber es klingelt noch.", "El vidrio tiene una rajadura. Pero todavía suena."),
      v("Können Sie es bis morgen reparieren?", "¿Lo puede arreglar para mañana?", "🛠️", "Können Sie es bis morgen reparieren? Ich brauche es für die Arbeit.", "¿Lo puede arreglar para mañana? Lo necesito para el trabajo."),
      v("Sind meine Fotos noch da?", "¿Mis fotos siguen ahí?", "🖼️", "Sind meine Fotos noch da? Es sind viertausend Stück.", "¿Mis fotos siguen ahí? Son cuatro mil."),
      v("Ein neues Gerät ist fast genauso teuer.", "Un aparato nuevo cuesta casi lo mismo.", "💶", "Ein neues Gerät ist fast genauso teuer. Dann nehme ich lieber das neue.", "Un aparato nuevo cuesta casi lo mismo. Entonces prefiero el nuevo."),
      v("Der Akku hält nur noch zwei Stunden.", "La batería ya dura solo dos horas.", "🪫", "Der Akku hält nur noch zwei Stunden. Ich bin auch nicht besser.", "La batería ya dura solo dos horas. Yo tampoco soy mejor."),
    ], [
      cz("Mein Handy ___ ins Wasser gefallen.", "Se me cayó el celular al agua.", ["ist", "hat", "wird", "sind"], "ist", "«fallen»: Perfekt con «sein»."),
      cz("Der Akku ___ nur noch zwei Stunden.", "La batería ya dura solo dos horas.", ["hält", "halten", "halte", "haltet"], "hält", "er hält (a → ä)."),
      cz("Können Sie es ___ morgen reparieren?", "¿Lo puede arreglar para mañana?", ["bis", "seit", "vor", "ab"], "bis", "Plazo: «bis»."),
      cz("Sind ___ Fotos noch da?", "¿Mis fotos siguen ahí?", ["meine", "mein", "meinen", "meiner"], "meine", "Plural: meine."),
      { kind: "build", es: "Un aparato nuevo cuesta casi lo mismo", answer: "Ein neues Gerät ist fast genauso teuer", extra: ["neue", "sind", "billig"] },
      { kind: "write", es: "Contá que se te cayó el celular al agua.", references: ["Mein Handy ist ins Wasser gefallen", "Mir ist mein Handy ins Wasser gefallen"] },
      { kind: "dictation", de: "Das Glas hat einen Riss", es: "El vidrio tiene una rajadura" },
      { kind: "speak", de: "Können Sie es bis morgen reparieren", es: "¿Lo puede arreglar para mañana?" },
    ], "Sopa de celular", "Una clienta y un técnico", [
      ["f", "Lea", "Guten Tag! Der Bildschirm bleibt schwarz.", "¡Buen día! La pantalla queda negra."],
      ["m", "Herr Said", "Zeigen Sie mal. Warum riecht es nach Tomaten?", "Muéstremelo. ¿Por qué huele a tomate?"],
      ["f", "Lea", "Es ist in die Suppe gefallen.", "Se cayó en la sopa."],
      ["m", "Herr Said", "Aha. Da ist noch eine Nudel drin.", "Ajá. Todavía hay un fideo adentro."],
      ["f", "Lea", "Können Sie es bis morgen reparieren?", "¿Lo puede arreglar para mañana?"],
      ["m", "Herr Said", "Nein. Aber ich habe jetzt Hunger.", "No. Pero ahora tengo hambre."],
    ], [
      ch("¿Dónde se cayó el celular?", ["En la sopa", "En la pileta", "En el café", "En la calle"], "«in die Suppe gefallen»"),
      ch("¿Qué encuentra el técnico?", ["Un fideo", "Un tomate", "Una moneda", "Agua"], "«Da ist noch eine Nudel drin»"),
      tf("Va a estar listo mañana.", false, "«Nein»"),
    ], ["Movimiento → acusativo: «ins Wasser fallen»; lugar → dativo: «im Wasser liegen»."], []),
  ], "Arreglás celulares en Alemania. Tratás de usted. Le preguntás al usuario qué pasó, qué no funciona, si guardó las fotos, y le decís precio y plazo.", "Guten Tag! Was ist denn mit Ihrem Handy passiert?", "¡Buen día! ¿Qué le pasó a su celular?"),

  unit("stadtfuehrung-a2", "Visita guiada", "🏰", "A2", "Seguir una visita guiada y hacer preguntas.", [
    lesson("a2-sf-turm", "Detrás del paraguas rojo", "Entender al guía y preguntar por la historia.", "🚩", [
      v("Die Führung dauert anderthalb Stunden.", "La visita dura una hora y media.", "⏱️", "Die Führung dauert anderthalb Stunden. Danach trinken wir Kaffee.", "La visita dura una hora y media. Después tomamos café."),
      v("Folgen Sie bitte dem roten Regenschirm!", "¡Sigan el paraguas rojo, por favor!", "☂️", "Folgen Sie bitte dem roten Regenschirm! Nicht dem blauen, das ist meine Schwester.", "¡Sigan el paraguas rojo, por favor! No el azul, esa es mi hermana.", "«folgen» + dativo."),
      v("Wann wurde diese Kirche gebaut?", "¿Cuándo se construyó esta iglesia?", "⛪", "Wann wurde diese Kirche gebaut? Im Jahr 1320.", "¿Cuándo se construyó esta iglesia? En el año 1320."),
      v("Hier hat früher ein König gewohnt.", "Acá antes vivía un rey.", "👑", "Hier hat früher ein König gewohnt. Heute ist es ein Schuhgeschäft.", "Acá antes vivía un rey. Hoy es una zapatería."),
      v("Von oben hat man einen tollen Blick.", "Desde arriba hay una vista genial.", "🔭", "Von oben hat man einen tollen Blick. Es sind nur dreihundert Stufen.", "Desde arriba hay una vista genial. Son solo trescientos escalones."),
      v("Wir haben die Gruppe verloren.", "Perdimos al grupo.", "😬", "Wir haben die Gruppe verloren. Siehst du den Regenschirm?", "Perdimos al grupo. ¿Ves el paraguas?"),
    ], [
      cz("Folgen Sie bitte ___ roten Regenschirm!", "¡Sigan el paraguas rojo, por favor!", ["dem", "den", "der", "das"], "dem", "«folgen» + dativo."),
      cz("Wann ___ diese Kirche gebaut?", "¿Cuándo se construyó esta iglesia?", ["wurde", "wird", "war", "hat"], "wurde", "Pasiva en pasado."),
      cz("Die Führung ___ anderthalb Stunden.", "La visita dura una hora y media.", ["dauert", "dauern", "bleibt", "geht"], "dauert", "«dauern» = durar."),
      cz("Von oben hat man ___ tollen Blick.", "Desde arriba hay una vista genial.", ["einen", "ein", "eine", "einem"], "einen", "«der Blick», acusativo."),
      { kind: "build", es: "Acá antes vivía un rey", answer: "Hier hat früher ein König gewohnt", extra: ["ist", "einen", "wohnen"] },
      { kind: "write", es: "Preguntá cuándo se construyó esta iglesia.", references: ["Wann wurde diese Kirche gebaut", "Wann hat man diese Kirche gebaut"] },
      { kind: "dictation", de: "Wir haben die Gruppe verloren", es: "Perdimos al grupo" },
      { kind: "speak", de: "Die Führung dauert anderthalb Stunden", es: "La visita dura una hora y media" },
    ], "El guía nuevo", "Una turista y un guía", [
      ["m", "Tom", "Hier hat früher ein König gewohnt.", "Acá antes vivía un rey."],
      ["f", "Frau Beck", "Welcher König denn?", "¿Y qué rey?"],
      ["m", "Tom", "Ein … sehr alter König.", "Un… rey muy viejo."],
      ["f", "Frau Beck", "Und wann wurde das Haus gebaut?", "¿Y cuándo se construyó la casa?"],
      ["m", "Tom", "Früher. Heute ist mein erster Tag.", "Antes. Hoy es mi primer día."],
    ], [
      ch("¿Por qué Tom contesta tan vago?", ["Es su primer día", "Está enfermo", "No oye bien", "Habla otro idioma"], "«Heute ist mein erster Tag»"),
      ch("¿Quién vivía ahí, según Tom?", ["Un rey", "Un poeta", "Un obispo", "Nadie"], "«ein König»"),
      tf("Tom sabe el nombre del rey.", false, "«Ein … sehr alter König»"),
    ], ["«anderthalb» = uno y medio; no cambia: «anderthalb Stunden», «anderthalb Jahre»."], []),
  ], "Sos guía turístico/a en una ciudad alemana. Tratás de usted. Mostrás una torre, una iglesia y una plaza; le contás algo al usuario, contestás sus preguntas y le preguntás qué quiere ver.", "Herzlich willkommen! Sind Sie bereit für unseren Spaziergang?", "¡Bienvenido! ¿Está listo para nuestro paseo?"),

  unit("angeln-a2", "Ir de pesca", "🎣", "A2", "Hablar de paciencia, silencio y peces.", [
    lesson("a2-an-fluss", "Temprano junto al río", "Contar qué pescaste (o no) y dar instrucciones.", "🐟", [
      v("Wir stehen schon um fünf am Fluss.", "Ya a las cinco estamos en el río.", "🌅", "Wir stehen schon um fünf am Fluss. Die Fische schlafen noch.", "Ya a las cinco estamos en el río. Los peces todavía duermen."),
      v("Sei leise, sonst schwimmen sie weg!", "¡No hagas ruido, si no se van!", "🤫", "Sei leise, sonst schwimmen sie weg! Auch nicht singen, Papa.", "¡No hagas ruido, si no se van! Tampoco cantes, papá."),
      v("Bis jetzt hat keiner angebissen.", "Hasta ahora no picó ninguno.", "🪝", "Bis jetzt hat keiner angebissen. Wir sitzen erst vier Stunden hier.", "Hasta ahora no picó ninguno. Hace solo cuatro horas que estamos acá."),
      v("Der Fisch war so groß wie mein Arm!", "¡El pez era grande como mi brazo!", "💪", "Der Fisch war so groß wie mein Arm! Leider gibt es kein Foto.", "¡El pez era grande como mi brazo! Lamentablemente no hay foto."),
      v("Man braucht vor allem viel Geduld.", "Sobre todo hace falta mucha paciencia.", "🧘", "Man braucht vor allem viel Geduld. Und einen warmen Pullover.", "Sobre todo hace falta mucha paciencia. Y un pulóver abrigado."),
      v("Wir haben ihn wieder ins Wasser gesetzt.", "Lo devolvimos al agua.", "🌊", "Wir haben ihn wieder ins Wasser gesetzt. Er war noch ein Baby.", "Lo devolvimos al agua. Todavía era un bebé."),
    ], [
      cz("Der Fisch war so groß ___ mein Arm!", "¡El pez era grande como mi brazo!", ["wie", "als", "so", "dass"], "wie", "«so … wie» = tan… como."),
      cz("Sei leise, ___ schwimmen sie weg!", "¡No hagas ruido, si no se van!", ["sonst", "aber", "weil", "damit"], "sonst", "«sonst» = si no."),
      cz("Man ___ vor allem viel Geduld.", "Sobre todo hace falta mucha paciencia.", ["braucht", "brauche", "brauchen", "brauchst"], "braucht", "man → -t."),
      cz("Bis jetzt hat ___ angebissen.", "Hasta ahora no picó ninguno.", ["keiner", "kein", "keinen", "nicht"], "keiner", "«keiner» sin sustantivo."),
      { kind: "build", es: "Lo devolvimos al agua", answer: "Wir haben ihn wieder ins Wasser gesetzt", extra: ["ihm", "im", "sind"] },
      { kind: "write", es: "Decí que sobre todo hace falta mucha paciencia.", references: ["Man braucht vor allem viel Geduld", "Vor allem braucht man viel Geduld"] },
      { kind: "dictation", de: "Bis jetzt hat keiner angebissen", es: "Hasta ahora no picó ninguno" },
      { kind: "speak", de: "Sei leise, sonst schwimmen sie weg", es: "¡No hagas ruido, si no se van!" },
    ], "Cinco horas", "Un padre y su hija junto al río", [
      ["f", "Mia", "Papa, wie lange sitzen wir schon hier?", "Papá, ¿cuánto hace que estamos acá?"],
      ["m", "Papa", "Erst fünf Stunden. Man braucht viel Geduld.", "Solo cinco horas. Hace falta mucha paciencia."],
      ["f", "Mia", "Und wie viele Fische haben wir?", "¿Y cuántos peces tenemos?"],
      ["m", "Papa", "Bis jetzt hat keiner angebissen.", "Hasta ahora no picó ninguno."],
      ["f", "Mia", "Papa, das hier ist der Pool vom Hotel.", "Papá, esta es la pileta del hotel."],
    ], [
      ch("¿Cuánto hace que están ahí?", ["Cinco horas", "Una hora", "Quince minutos", "Un día"], "«Erst fünf Stunden»"),
      ch("¿Por qué no pescan nada?", ["Están en una pileta", "Hacen ruido", "Llueve", "Es de noche"], "«der Pool vom Hotel»"),
      tf("Ya sacaron un pez.", false, "«Bis jetzt hat keiner angebissen»"),
    ], ["«so … wie» = igual; «…-er als» = más que: «so groß wie», «größer als»."], []),
  ], "Sos un/a pescador/a alemán/a muy charlatán/a. Tuteás (du). Le contás al usuario del pez enorme que se te escapó, le preguntás si alguna vez pescó y le explicás cómo se hace.", "Psst! Leise! Hast du schon mal geangelt?", "¡Pst! ¡Bajito! ¿Alguna vez pescaste?"),

  unit("geburtstag-a2", "Una fiesta sorpresa", "🎂", "A2", "Organizar un cumpleaños en secreto.", [
    lesson("a2-gb-plan", "Que no se entere", "Repartir tareas y guardar el secreto.", "🎁", [
      v("Anna wird am Samstag dreißig.", "Anna cumple treinta el sábado.", "🎂", "Anna wird am Samstag dreißig. Sie möchte aber nicht feiern.", "Anna cumple treinta el sábado. Pero no quiere festejar."),
      v("Sie darf auf keinen Fall etwas merken.", "No se tiene que dar cuenta de nada.", "🤐", "Sie darf auf keinen Fall etwas merken. Also bitte keine Nachrichten!", "No se tiene que dar cuenta de nada. ¡Así que nada de mensajes, por favor!"),
      v("Wer kümmert sich um die Torte?", "¿Quién se ocupa de la torta?", "🍰", "Wer kümmert sich um die Torte? Nicht Jan, der isst sie auf.", "¿Quién se ocupa de la torta? Jan no, que se la come."),
      v("Wir verstecken uns hinter dem Sofa.", "Nos escondemos atrás del sillón.", "🛋️", "Wir verstecken uns hinter dem Sofa. Alle zwanzig!", "Nos escondemos atrás del sillón. ¡Los veinte!"),
      v("Mach schnell das Licht aus, sie kommt!", "¡Rápido, apagá la luz, que viene!", "💡", "Mach schnell das Licht aus, sie kommt! Oh, es war nur der Nachbar.", "¡Rápido, apagá la luz, que viene! Ah, era solo el vecino."),
      v("Damit habe ich wirklich nicht gerechnet!", "¡De verdad que no me lo esperaba!", "😲", "Damit habe ich wirklich nicht gerechnet! Ihr seid verrückt!", "¡De verdad que no me lo esperaba! ¡Están locos!"),
    ], [
      cz("Wer kümmert sich ___ die Torte?", "¿Quién se ocupa de la torta?", ["um", "für", "auf", "an"], "um", "«sich kümmern um»."),
      cz("Anna ___ am Samstag dreißig.", "Anna cumple treinta el sábado.", ["wird", "werden", "bekommt", "hat"], "wird", "Cumplir años: «werden»."),
      cz("Wir verstecken uns hinter ___ Sofa.", "Nos escondemos atrás del sillón.", ["dem", "das", "den", "der"], "dem", "Dónde: dativo."),
      cz("Mach schnell das Licht ___, sie kommt!", "¡Rápido, apagá la luz, que viene!", ["aus", "an", "auf", "zu"], "aus", "«ausmachen» = apagar."),
      { kind: "build", es: "No se tiene que dar cuenta de nada", answer: "Sie darf auf keinen Fall etwas merken", extra: ["nichts", "dürfen", "jeden"] },
      { kind: "write", es: "Preguntá quién se ocupa de la torta.", references: ["Wer kümmert sich um die Torte", "Wer kümmert sich um den Kuchen"] },
      { kind: "dictation", de: "Wir verstecken uns hinter dem Sofa", es: "Nos escondemos atrás del sillón" },
      { kind: "speak", de: "Damit habe ich wirklich nicht gerechnet", es: "¡De verdad que no me lo esperaba!" },
    ], "El plan perfecto", "Dos amigos hablan por teléfono", [
      ["f", "Lea", "Anna wird am Samstag dreißig. Wir machen eine Überraschung!", "Anna cumple treinta el sábado. ¡Le hacemos una sorpresa!"],
      ["m", "Max", "Super! Wer kümmert sich um die Torte?", "¡Genial! ¿Quién se ocupa de la torta?"],
      ["f", "Lea", "Du. Und sie darf auf keinen Fall etwas merken!", "Vos. ¡Y no se tiene que dar cuenta de nada!"],
      ["m", "Max", "Kein Problem. Lea … das Telefon ist laut gestellt.", "Ningún problema. Lea… el teléfono está en altavoz."],
      ["f", "Lea", "Und wer ist bei dir?", "¿Y quién está con vos?"],
      ["m", "Max", "Anna. Sie sagt Danke.", "Anna. Dice gracias."],
    ], [
      ch("¿Qué planea Lea?", ["Una fiesta sorpresa", "Un viaje", "Una mudanza", "Una cena de trabajo"], "«Wir machen eine Überraschung!»"),
      ch("¿Por qué falla el plan?", ["Anna escuchó todo", "No hay torta", "Max se olvida", "Llueve"], "«das Telefon ist laut gestellt»"),
      tf("Anna cumple cuarenta.", false, "«dreißig»"),
    ], ["Cumplir años: «Ich werde dreißig» (no «haben»). Tener edad: «Ich bin dreißig»."], []),
  ], "Organizás con el usuario una fiesta sorpresa para un amigo en común. Tuteás (du). Reparten tareas: torta, música, regalo, cómo llevarlo a casa sin que se entere.", "Pst! Tom hat bald Geburtstag. Hilfst du mir bei einer Überraschung?", "¡Pst! Tom cumple años pronto. ¿Me ayudás con una sorpresa?"),
];

const R: Record<string, Lesson> = {
  "handy-a2": reading("Eine Woche ohne Handy", "Leer sobre alguien que se queda sin celular.", [], [], "Annas ruhige Woche",
    ["Annas Handy ist am Montag ins Wasser gefallen. Der Bildschirm blieb schwarz. «Eine Woche», sagte der Mann in der Werkstatt. Anna war traurig. Am Dienstag wusste sie nicht, wie spät es war, und kam eine Stunde zu früh zur Arbeit. Zum ersten Mal in ihrem Leben war sie die Erste.", "Am Mittwoch fragte sie einen Mann nach dem Weg. Er war nett, und sie tranken zusammen Kaffee. Am Donnerstag las sie ein ganzes Buch. Am Freitag kochte sie mit ihrer Nachbarin. Am nächsten Montag holte sie ihr Handy ab. Es hatte zweihundert neue Nachrichten. Anna las sie alle. Nichts war wichtig. Dann ging sie nach Hause und legte das Handy neben die Badewanne, ganz nah ans Wasser."],
    ["El celular de Anna se cayó al agua el lunes. La pantalla quedó negra. «Una semana», dijo el hombre del taller. Anna se puso triste. El martes no sabía qué hora era y llegó al trabajo una hora antes. Por primera vez en su vida fue la primera.", "El miércoles le preguntó a un hombre por el camino. Era simpático, y tomaron un café juntos. El jueves leyó un libro entero. El viernes cocinó con su vecina. El lunes siguiente pasó a buscar el celular. Tenía doscientos mensajes nuevos. Anna los leyó todos. Nada era importante. Después se fue a casa y puso el celular al lado de la bañera, bien cerca del agua."],
    [ch("¿Por qué llegó temprano el martes?", ["No sabía la hora", "Tenía una reunión", "No durmió", "Fue en taxi"], "«wusste sie nicht, wie spät es war»"),
     ch("¿Qué hizo el jueves?", ["Leyó un libro", "Cocinó", "Tomó café", "Trabajó"], "«las sie ein ganzes Buch»"),
     ch("¿Qué insinúa el final?", ["Quiere que se caiga otra vez", "Quiere bañarse", "Quiere venderlo", "Tiene miedo"], "«ganz nah ans Wasser»"),
     tf("Los doscientos mensajes eran importantes.", false, "«Nichts war wichtig»"),
     tf("Conoció a un hombre porque preguntó por el camino.", true, "«fragte sie einen Mann nach dem Weg»"),
     tf("El arreglo tardó un día.", false, "«Eine Woche»")]),
  "stadtfuehrung-a2": reading("Der falsche Regenschirm", "Leer sobre un turista que sigue al grupo equivocado.", [], [], "Herr Neumann folgt",
    ["Herr Neumann war zum ersten Mal in der alten Stadt. «Folgen Sie bitte dem roten Regenschirm!», sagte die Stadtführerin. Er sah sich eine Kirche an und machte ein Foto. Dann war die Gruppe weg. Aber dort hinten sah er einen roten Regenschirm. Er lief schnell hinterher.", "Die Frau mit dem Regenschirm ging zuerst zur Post, dann zum Bäcker und in die Apotheke. Herr Neumann machte überall Fotos. «Wann wurde diese Apotheke gebaut?», fragte er höflich. Die Frau drehte sich um. «Warum folgen Sie mir?» Es regnete, und alle Leute in der Straße hatten rote Regenschirme. Herr Neumann wurde auch rot. Die Frau lachte und zeigte ihm dann die Stadt. Es war die beste Führung in seinem Leben, und sie dauerte bis zum Abend."],
    ["El señor Neumann estaba por primera vez en la vieja ciudad. «¡Sigan el paraguas rojo, por favor!», dijo la guía. Él miró una iglesia y sacó una foto. Después el grupo ya no estaba. Pero allá atrás vio un paraguas rojo. Corrió rápido detrás.", "La mujer del paraguas fue primero al correo, después a la panadería y a la farmacia. El señor Neumann sacó fotos en todas partes. «¿Cuándo se construyó esta farmacia?», preguntó con cortesía. La mujer se dio vuelta. «¿Por qué me sigue?». Llovía, y toda la gente de la calle tenía paraguas rojos. El señor Neumann también se puso rojo. La mujer se rio y después le mostró la ciudad. Fue la mejor visita guiada de su vida, y duró hasta la noche."],
    [ch("¿Por qué perdió al grupo?", ["Se quedó sacando una foto", "Se durmió", "Se fue a comer", "Perdió el paraguas"], "«machte ein Foto. Dann war die Gruppe weg»"),
     ch("¿A quién siguió?", ["A una desconocida", "A la guía", "A su hermana", "A un cartero"], "«Warum folgen Sie mir?»"),
     ch("¿Cómo reaccionó la mujer al final?", ["Le mostró la ciudad", "Llamó a la policía", "Se fue corriendo", "Le vendió un paraguas"], "«zeigte ihm dann die Stadt»"),
     tf("Hacía sol.", false, "«Es regnete»"),
     tf("La mujer fue al correo.", true, "«zuerst zur Post»"),
     tf("La segunda visita duró una hora y media.", false, "«bis zum Abend»")]),
  "angeln-a2": reading("Der Fisch von Opa", "Leer sobre un pez que crece con los años.", [], [], "Jedes Jahr größer",
    ["Opa erzählt gern vom großen Fisch. «Ich stand um fünf am Fluss», beginnt er immer. «Und dann hat er angebissen!» Früher war der Fisch so groß wie seine Hand. Zwei Jahre später war er so groß wie sein Arm. Letztes Weihnachten war er größer als der Hund.", "Im Sommer fand Mia ein altes Foto. Opa steht darauf am Fluss, jung und dünn. In der Hand hält er einen Fisch. Er ist so klein wie ein Bleistift. Mia zeigte Oma das Foto. «Psst», sagte Oma. «Sag nichts. Der Fisch wird größer, und Opa wird dabei glücklich.» Am Abend saßen alle am Tisch. «Opa, erzähl vom großen Fisch!», sagte Mia. «Er war so lang wie dieser Tisch!», rief Opa. «Noch länger», sagte Oma."],
    ["Al abuelo le gusta contar del pez grande. «Yo estaba a las cinco en el río», empieza siempre. «¡Y entonces picó!». Antes el pez era grande como su mano. Dos años después era grande como su brazo. La Navidad pasada era más grande que el perro.", "En el verano Mia encontró una foto vieja. En ella el abuelo está en el río, joven y flaco. En la mano tiene un pez. Es chiquito como un lápiz. Mia le mostró la foto a la abuela. «Pst», dijo la abuela. «No digas nada. El pez crece, y el abuelo así se pone feliz». A la noche estaban todos a la mesa. «¡Abuelo, contá del pez grande!», dijo Mia. «¡Era largo como esta mesa!», exclamó el abuelo. «Más largo todavía», dijo la abuela."],
    [ch("¿Qué pasa con el pez en las historias del abuelo?", ["Es cada vez más grande", "Es cada vez más chico", "Cambia de color", "Se escapa"], "«Der Fisch wird größer»"),
     ch("¿Qué muestra la foto?", ["Un pez muy chiquito", "Un pez enorme", "Ningún pez", "Un perro"], "«so klein wie ein Bleistift»"),
     ch("¿Qué hace la abuela?", ["Apoya la historia", "Muestra la foto a todos", "Se enoja", "Se va a dormir"], "«Noch länger», sagte Oma"),
     tf("Mia le dice la verdad al abuelo.", false, "Le pide que cuente la historia."),
     tf("En la foto el abuelo es joven.", true, "«jung und dünn»"),
     tf("La abuela no sabe la verdad.", false, "«Sag nichts»")]),
  "geburtstag-a2": reading("Zwanzig Leute hinter dem Sofa", "Leer sobre una sorpresa que tarda en llegar.", [], [], "Wo bleibt Tom?",
    ["Tom wurde am Freitag vierzig. Seine Freunde hatten einen Schlüssel für die Wohnung. Um sieben waren alle da: zwanzig Leute, eine Torte und ein Hund mit Hut. «Mach schnell das Licht aus, er kommt!», rief Eva um Viertel nach sieben. Alle versteckten sich hinter dem Sofa. Aber es war nur der Aufzug.", "Um acht war es immer noch dunkel. Um neun hatten alle Hunger, und die Torte war plötzlich kleiner. Um zehn klingelte Evas Handy. Es war Tom. «Wo seid ihr denn alle?», fragte er. «Ich stehe seit drei Stunden vor deiner Tür. Ich dachte, ihr macht eine Überraschung für mich!» Alle liefen durch die Stadt zu Evas Haus. Tom saß auf der Treppe und lachte. Vierzig Kerzen brannten auf der halben Torte."],
    ["Tom cumplió cuarenta el viernes. Sus amigos tenían una llave del departamento. A las siete estaban todos: veinte personas, una torta y un perro con sombrero. «¡Rápido, apagá la luz, que viene!», gritó Eva a las siete y cuarto. Todos se escondieron atrás del sillón. Pero era solo el ascensor.", "A las ocho seguía oscuro. A las nueve todos tenían hambre, y la torta de golpe era más chica. A las diez sonó el celular de Eva. Era Tom. «¿Dónde están todos?», preguntó. «Hace tres horas que estoy delante de tu puerta. ¡Pensé que me hacían una sorpresa!». Todos corrieron por la ciudad hasta la casa de Eva. Tom estaba sentado en la escalera, riéndose. Sobre la media torta ardían cuarenta velas."],
    [ch("¿Dónde esperaban los amigos?", ["En el departamento de Tom", "En lo de Eva", "En un restaurante", "En el parque"], "«einen Schlüssel für die Wohnung»"),
     ch("¿Dónde estaba Tom?", ["Delante de la puerta de Eva", "En el trabajo", "En el ascensor", "De viaje"], "«Ich stehe seit drei Stunden vor deiner Tür»"),
     ch("¿Qué pasó con la torta?", ["Se comieron una parte", "Se cayó", "Se quemó", "La comió el perro entera"], "«auf der halben Torte»"),
     tf("Tom sospechaba que había una sorpresa.", true, "«Ich dachte, ihr macht eine Überraschung»"),
     tf("Eran diez personas.", false, "«zwanzig Leute»"),
     tf("Tom se enojó mucho.", false, "«Tom saß auf der Treppe und lachte»")]),
};

const P: Record<string, Lesson> = {
  "handy-a2": practice("arreglos", "Repasar accidentes y plazos con situaciones nuevas.", [
    pcz("Die Tasse ___ auf den Boden gefallen.", "La taza se cayó al piso.", ["ist", "hat", "wird", "sind"], "ist", "«fallen» con «sein»."),
    pcz("Wir bleiben ___ Sonntag in Bonn.", "Nos quedamos hasta el domingo en Bonn.", ["bis", "seit", "vor", "ab"], "bis", "Límite final."),
    pcz("Wie lange ___ die Milch?", "¿Cuánto dura la leche?", ["hält", "halten", "halte", "haltet"], "hält", "sie hält."),
    qz("El técnico pide 180 euros y uno nuevo cuesta 190. ¿Qué dice él?", ["Ein neues Gerät ist fast genauso teuer.", "Der Akku ist neu.", "Ihre Fotos sind schön.", "Das ist sehr billig."], "Ein neues Gerät ist fast genauso teuer.", "Casi el mismo precio."),
    { kind: "build", es: "La batería ya dura solo dos horas", answer: "Der Akku hält nur noch zwei Stunden", extra: ["halten", "Stunde", "Die"] },
    { kind: "write", es: "Preguntá si tus fotos siguen ahí.", references: ["Sind meine Fotos noch da", "Sind die Fotos noch da"] },
    { kind: "dictation", de: "Mein Handy ist ins Wasser gefallen", es: "Se me cayó el celular al agua" },
    { kind: "speak", de: "Ein neues Gerät ist fast genauso teuer", es: "Un aparato nuevo cuesta casi lo mismo" },
  ], "El teléfono de la abuela", "Un nieto y su abuela", [
    ["f", "Oma", "Tim, mein Telefon ist kaputt. Der Bildschirm bleibt schwarz.", "Tim, mi teléfono está roto. La pantalla queda negra."],
    ["m", "Tim", "Zeig mal, Oma. Hast du es geladen?", "A ver, abuela. ¿Lo cargaste?"],
    ["f", "Oma", "Geladen? Womit denn?", "¿Cargarlo? ¿Con qué?"],
    ["m", "Tim", "Mit Strom. Wie lange hast du es schon?", "Con corriente. ¿Hace cuánto que lo tenés?"],
    ["f", "Oma", "Seit zwei Tagen. Vorher war es super.", "Hace dos días. Antes andaba genial."],
  ], [
    ch("¿Qué problema tiene el teléfono?", ["Está sin batería", "Se cayó", "Se mojó", "Es viejo"], "«Hast du es geladen?»"),
    ch("¿Hace cuánto que la abuela lo tiene?", ["Dos días", "Dos años", "Una semana", "Un mes"], "«Seit zwei Tagen»"),
    tf("El teléfono está realmente roto.", false, "Solo hay que cargarlo."),
  ]),
  "stadtfuehrung-a2": practice("paseos guiados", "Repasar historia y lugares con situaciones nuevas.", [
    pcz("Der Hund folgt ___ Mann.", "El perro sigue al hombre.", ["dem", "den", "der", "das"], "dem", "«folgen» + dativo."),
    pcz("Die Brücken ___ 1950 gebaut.", "Los puentes se construyeron en 1950.", ["wurden", "wurde", "werden", "waren"], "wurden", "Pasiva plural."),
    pcz("Der Film ___ zwei Stunden.", "La película dura dos horas.", ["dauert", "dauern", "bleibt", "steht"], "dauert", "Durar."),
    qz("¿Cuánto es «anderthalb Stunden»?", ["90 minutos", "150 minutos", "30 minutos", "120 minutos"], "90 minutos", "Una hora y media."),
    { kind: "build", es: "Desde arriba hay una vista genial", answer: "Von oben hat man einen tollen Blick", extra: ["unten", "eine", "toller"] },
    { kind: "write", es: "Decí que perdieron al grupo.", references: ["Wir haben die Gruppe verloren", "Wir haben unsere Gruppe verloren"] },
    { kind: "dictation", de: "Hier hat früher ein König gewohnt", es: "Acá antes vivía un rey" },
    { kind: "speak", de: "Folgen Sie bitte dem roten Regenschirm", es: "¡Sigan el paraguas rojo, por favor!" },
  ], "Trescientos escalones", "Una pareja sube a una torre", [
    ["m", "Max", "Wie viele Stufen sind es noch?", "¿Cuántos escalones faltan?"],
    ["f", "Eva", "Nur noch zweihundert. Von oben hat man einen tollen Blick!", "Solo doscientos. ¡Desde arriba hay una vista genial!"],
    ["m", "Max", "Endlich oben! Wo ist die Stadt?", "¡Por fin arriba! ¿Dónde está la ciudad?"],
    ["f", "Eva", "Im Nebel.", "En la niebla."],
    ["m", "Max", "Gibt es hier einen Aufzug nach unten?", "¿Hay acá un ascensor para bajar?"],
  ], [
    ch("¿Qué ven desde arriba?", ["Nada, hay niebla", "Toda la ciudad", "El mar", "Un castillo"], "«Im Nebel»"),
    ch("¿Qué quiere Max al final?", ["Bajar en ascensor", "Quedarse", "Subir más", "Sacar fotos"], "«einen Aufzug nach unten»"),
    tf("La subida valió la pena por la vista.", false, "No se ve nada."),
  ]),
  "angeln-a2": practice("la pesca", "Repasar comparaciones y advertencias con situaciones nuevas.", [
    pcz("Meine Schwester ist so alt ___ du.", "Mi hermana tiene la misma edad que vos.", ["wie", "als", "so", "dass"], "wie", "«so … wie»."),
    pcz("Zieh eine Jacke an, ___ wird dir kalt!", "¡Ponete una campera, si no te va a dar frío!", ["sonst", "aber", "weil", "damit"], "sonst", "«sonst» = si no."),
    pcz("Haben alle Hunger? Nein, ___ hat Hunger.", "¿Todos tienen hambre? No, nadie tiene hambre.", ["keiner", "kein", "keinen", "nicht"], "keiner", "Pronombre."),
    qz("Tu hijo grita al lado del río. ¿Qué le decís?", ["Sei leise, sonst schwimmen sie weg!", "Sing bitte lauter!", "Der Fisch schmeckt gut!", "Wir haben viel Geduld."], "Sei leise, sonst schwimmen sie weg!", "Le pedís silencio."),
    { kind: "build", es: "¡El pez era grande como mi brazo!", answer: "Der Fisch war so groß wie mein Arm", extra: ["als", "meine", "größer"] },
    { kind: "write", es: "Decí que hasta ahora no picó ninguno.", references: ["Bis jetzt hat keiner angebissen", "Bis jetzt hat kein Fisch angebissen"] },
    { kind: "dictation", de: "Man braucht vor allem viel Geduld", es: "Sobre todo hace falta mucha paciencia" },
    { kind: "speak", de: "Wir stehen schon um fünf am Fluss", es: "Ya a las cinco estamos en el río" },
  ], "Pescado fresco", "Un pescador vuelve a su casa", [
    ["f", "Frau Lenz", "Und? Wie viele Fische hast du?", "¿Y? ¿Cuántos peces tenés?"],
    ["m", "Herr Roth", "Drei! So groß wie mein Arm!", "¡Tres! ¡Grandes como mi brazo!"],
    ["f", "Frau Lenz", "Toll! Aber warum haben sie einen Preis?", "¡Qué bien! Pero ¿por qué tienen precio?"],
    ["m", "Herr Roth", "Der Supermarkt liegt auch am Fluss.", "El supermercado también queda junto al río."],
  ], [
    ch("¿De dónde vienen los peces?", ["Del supermercado", "Del río", "Del mar", "De un amigo"], "«warum haben sie einen Preis?»"),
    ch("¿Cuántos trae?", ["Tres", "Uno", "Cinco", "Ninguno"], "«Drei!»"),
    tf("Herr Roth los pescó él mismo.", false, "Los compró."),
  ]),
  "geburtstag-a2": practice("cumpleaños sorpresa", "Repasar tareas y secretos con situaciones nuevas.", [
    pcz("Mein Vater ___ nächste Woche siebzig.", "Mi papá cumple setenta la semana que viene.", ["wird", "werden", "ist", "hat"], "wird", "Cumplir: «werden»."),
    pcz("Kümmerst du dich bitte ___ die Blumen?", "¿Te ocupás de las flores, por favor?", ["um", "für", "auf", "an"], "um", "«sich kümmern um»."),
    pcz("Die Katze sitzt hinter ___ Schrank.", "El gato está atrás del armario.", ["dem", "den", "der", "das"], "dem", "Dónde: dativo."),
    qz("Te hicieron una fiesta sorpresa. ¿Qué decís?", ["Damit habe ich nicht gerechnet!", "Mach das Licht aus!", "Wer kümmert sich um die Torte?", "Ich verstecke mich."], "Damit habe ich nicht gerechnet!", "Expresás sorpresa."),
    { kind: "build", es: "Nos escondemos atrás del sillón", answer: "Wir verstecken uns hinter dem Sofa", extra: ["sich", "das", "vor"] },
    { kind: "write", es: "Decí que Anna cumple treinta el sábado.", references: ["Anna wird am Samstag dreißig", "Am Samstag wird Anna dreißig"] },
    { kind: "dictation", de: "Sie darf auf keinen Fall etwas merken", es: "No se tiene que dar cuenta de nada" },
    { kind: "speak", de: "Mach schnell das Licht aus, sie kommt", es: "¡Rápido, apagá la luz, que viene!" },
  ], "El vecino afortunado", "Un vecino entra en una casa oscura", [
    ["f", "Eva", "Überraschung! Alles Gute zum Geburtstag!", "¡Sorpresa! ¡Feliz cumpleaños!"],
    ["m", "Herr Neumann", "Oh! Damit habe ich wirklich nicht gerechnet!", "¡Oh! ¡De verdad que no me lo esperaba!"],
    ["f", "Eva", "Sie sind ja gar nicht Tom!", "¡Pero usted no es Tom!"],
    ["m", "Herr Neumann", "Nein, ich wollte nur etwas Zucker. Aber ich habe heute wirklich Geburtstag.", "No, solo quería un poco de azúcar. Pero hoy de verdad es mi cumpleaños."],
  ], [
    ch("¿A quién esperaba Eva?", ["A Tom", "A Herr Neumann", "A su mamá", "A nadie"], "«Sie sind ja gar nicht Tom!»"),
    ch("¿Qué casualidad hay?", ["El vecino también cumple años", "El vecino se llama Tom", "El vecino trajo torta", "Tom es el vecino"], "«ich habe heute wirklich Geburtstag»"),
    tf("El vecino venía a pedir azúcar.", true, "«ich wollte nur etwas Zucker»"),
  ]),
};

const L: Record<string, Lesson> = {
  "handy-a2": listening("el arreglo de un celular", "Seguir una charla larga en un taller.", "En un local de reparaciones", "Una técnica y un cliente", [
    ["f", "Frau Aydin", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿En qué lo puedo ayudar?"],
    ["m", "Jan", "Mein Handy ist vom Balkon gefallen.", "Se me cayó el celular del balcón."],
    ["f", "Frau Aydin", "Oh! Von welchem Stock?", "¡Uy! ¿De qué piso?"],
    ["m", "Jan", "Vom vierten. Aber es klingelt noch.", "Del cuarto. Pero todavía suena."],
    ["f", "Frau Aydin", "Der Bildschirm ist kaputt, und der Akku auch.", "La pantalla está rota, y la batería también."],
    ["m", "Jan", "Sind meine Fotos noch da?", "¿Mis fotos siguen ahí?"],
    ["f", "Frau Aydin", "Ja, die Fotos sind in Ordnung.", "Sí, las fotos están bien."],
    ["m", "Jan", "Gott sei Dank! Was kostet die Reparatur?", "¡Gracias a Dios! ¿Cuánto cuesta el arreglo?"],
    ["f", "Frau Aydin", "Hundertvierzig Euro. Es ist am Donnerstag fertig.", "Ciento cuarenta euros. Está listo el jueves."],
    ["m", "Jan", "Gut. Können Sie mich dann anrufen?", "Bien. ¿Me puede llamar entonces?"],
    ["f", "Frau Aydin", "Gern. Unter welcher Nummer?", "Con gusto. ¿A qué número?"],
    ["m", "Jan", "Unter … oh. Das ist ja mein Handy.", "Al… ah. Si ese es mi celular."],
  ], [
    ch("¿De dónde se cayó el celular?", ["Del cuarto piso", "Del segundo piso", "De la mesa", "Del auto"], "«Vom vierten»"),
    ch("¿Qué está roto?", ["La pantalla y la batería", "Solo la pantalla", "La cámara", "Todo"], "«Der Bildschirm ist kaputt, und der Akku auch»"),
    ch("¿Cuándo está listo?", ["El jueves", "El martes", "Mañana", "En dos semanas"], "«am Donnerstag fertig»"),
    ch("¿Qué problema aparece al final?", ["No lo pueden llamar", "No tiene plata", "Perdió las fotos", "El local cierra"], "«Das ist ja mein Handy»"),
    tf("Se perdieron las fotos.", false, "«die Fotos sind in Ordnung»"),
    tf("El arreglo cuesta 140 euros.", true, "«Hundertvierzig Euro»"),
  ]),
  "stadtfuehrung-a2": listening("un paseo guiado", "Seguir una visita larga con preguntas.", "En la plaza del centro", "Una guía y un turista", [
    ["f", "Anna", "Willkommen! Die Führung dauert anderthalb Stunden.", "¡Bienvenidos! La visita dura una hora y media."],
    ["m", "Pablo", "Gehen wir die ganze Zeit zu Fuß?", "¿Vamos caminando todo el tiempo?"],
    ["f", "Anna", "Ja, aber langsam. Hier links ist das Rathaus.", "Sí, pero despacio. Acá a la izquierda está la municipalidad."],
    ["m", "Pablo", "Wann wurde es gebaut?", "¿Cuándo se construyó?"],
    ["f", "Anna", "Im Jahr 1540. Hier hat früher auch der Bürgermeister gewohnt.", "En el año 1540. Antes acá también vivía el intendente."],
    ["m", "Pablo", "Und was ist in dem Turm?", "¿Y qué hay en la torre?"],
    ["f", "Anna", "Eine große Glocke. Sie ist fünf Tonnen schwer.", "Una campana grande. Pesa cinco toneladas."],
    ["m", "Pablo", "Können wir nach oben gehen?", "¿Podemos subir hasta arriba?"],
    ["f", "Anna", "Ja, es sind zweihundert Stufen. Von oben hat man einen tollen Blick.", "Sí, son doscientos escalones. Desde arriba hay una vista genial."],
    ["m", "Pablo", "Und wann läutet die Glocke?", "¿Y cuándo suena la campana?"],
    ["f", "Anna", "Immer um zwölf. Wie spät ist es denn?", "Siempre a las doce. ¿Qué hora es?"],
    ["m", "Pablo", "Zwei Minuten vor zwölf. Ich warte lieber hier!", "Las doce menos dos. ¡Mejor espero acá!"],
  ], [
    ch("¿Cuándo se construyó la municipalidad?", ["En 1540", "En 1450", "En 1945", "En 1320"], "«Im Jahr 1540»"),
    ch("¿Qué hay en la torre?", ["Una campana", "Un reloj de oro", "Una cárcel", "Un café"], "«Eine große Glocke»"),
    ch("¿Cuántos escalones hay?", ["Doscientos", "Trescientos", "Doce", "Mil"], "«zweihundert Stufen»"),
    ch("¿Por qué Pablo no sube?", ["La campana está por sonar", "Está cansado", "Llueve", "Es caro"], "«Zwei Minuten vor zwölf»"),
    tf("Van en colectivo.", false, "«Gehen wir … zu Fuß?» – «Ja»"),
    tf("Antes el intendente vivía ahí.", true, "«hat früher auch der Bürgermeister gewohnt»"),
  ]),
  "angeln-a2": listening("la primera vez pescando", "Seguir una charla larga junto al río.", "Junto al río, muy temprano", "Un pescador y una principiante", [
    ["m", "Herr Said", "Guten Morgen! Du bist ja pünktlich.", "¡Buen día! Qué puntual."],
    ["f", "Mia", "Es ist fünf Uhr. Ich schlafe eigentlich noch.", "Son las cinco. En realidad, todavía duermo."],
    ["m", "Herr Said", "Um diese Zeit haben die Fische Hunger.", "A esta hora los peces tienen hambre."],
    ["f", "Mia", "Ich auch! Haben Sie Brot dabei?", "¡Yo también! ¿Trajo pan?"],
    ["m", "Herr Said", "Ja, aber das Brot ist für die Fische.", "Sí, pero el pan es para los peces."],
    ["f", "Mia", "Und was machen wir jetzt?", "¿Y ahora qué hacemos?"],
    ["m", "Herr Said", "Jetzt warten wir. Man braucht vor allem viel Geduld.", "Ahora esperamos. Sobre todo hace falta mucha paciencia."],
    ["f", "Mia", "Darf ich dabei Musik hören?", "¿Mientras puedo escuchar música?"],
    ["m", "Herr Said", "Lieber nicht. Sei leise, sonst schwimmen sie weg!", "Mejor no. ¡No hagas ruido, si no se van!"],
    ["f", "Mia", "Oh, da bewegt sich etwas! Hat einer angebissen?", "¡Oh, ahí se mueve algo! ¿Picó uno?"],
    ["m", "Herr Said", "Langsam ziehen! Was ist es?", "¡Tirá despacio! ¿Qué es?"],
    ["f", "Mia", "Ein Schuh. Größe zweiundvierzig.", "Un zapato. Talle cuarenta y dos."],
  ], [
    ch("¿A qué hora se encuentran?", ["A las cinco", "A las siete", "A mediodía", "A la noche"], "«Es ist fünf Uhr»"),
    ch("¿Para quién es el pan?", ["Para los peces", "Para Mia", "Para Herr Said", "Para los patos"], "«das Brot ist für die Fische»"),
    ch("¿Qué le prohíbe Herr Said?", ["Escuchar música", "Comer", "Dormir", "Sentarse"], "«Lieber nicht»"),
    ch("¿Qué pesca Mia?", ["Un zapato", "Un pez chico", "Una bota y un pez", "Nada"], "«Ein Schuh»"),
    tf("Mia está muy despierta.", false, "«Ich schlafe eigentlich noch»"),
    tf("Mia tiene hambre.", true, "«Ich auch!»"),
  ]),
  "geburtstag-a2": listening("los preparativos de una fiesta", "Seguir una charla larga sobre tareas.", "En la oficina, en voz baja", "Dos colegas organizan una sorpresa", [
    ["m", "Tom", "Psst, Lea! Der Chef wird am Freitag sechzig.", "¡Pst, Lea! El jefe cumple sesenta el viernes."],
    ["f", "Lea", "Wirklich? Machen wir etwas?", "¿En serio? ¿Hacemos algo?"],
    ["m", "Tom", "Ja, eine Überraschung. Er darf nichts merken.", "Sí, una sorpresa. No se tiene que dar cuenta."],
    ["f", "Lea", "Gut. Wer kümmert sich um die Torte?", "Bien. ¿Quién se ocupa de la torta?"],
    ["m", "Tom", "Ich. Und du kaufst das Geschenk.", "Yo. Y vos comprás el regalo."],
    ["f", "Lea", "Was mag er denn?", "¿Y qué le gusta?"],
    ["m", "Tom", "Er angelt gern. Und er liebt Ruhe.", "Le gusta pescar. Y adora la tranquilidad."],
    ["f", "Lea", "Dann schenken wir ihm eine Kiste Bücher über Fische.", "Entonces le regalamos una caja de libros sobre peces."],
    ["m", "Tom", "Super. Wir treffen uns um zwölf in seinem Büro.", "Genial. Nos encontramos a las doce en su oficina."],
    ["f", "Lea", "Und wo verstecken wir uns?", "¿Y dónde nos escondemos?"],
    ["m", "Tom", "Hinter der Tür. Dann machen wir das Licht aus.", "Atrás de la puerta. Después apagamos la luz."],
    ["f", "Lea", "Tom, er hat am Freitag Urlaub.", "Tom, el viernes está de vacaciones."],
  ], [
    ch("¿Cuántos años cumple el jefe?", ["Sesenta", "Cincuenta", "Setenta", "Dieciséis"], "«wird am Freitag sechzig»"),
    ch("¿Qué compra Lea?", ["El regalo", "La torta", "Las flores", "Las velas"], "«du kaufst das Geschenk»"),
    ch("¿Qué le gusta al jefe?", ["Pescar y la tranquilidad", "Bailar", "Las fiestas", "La música fuerte"], "«Er angelt gern. Und er liebt Ruhe»"),
    ch("¿Qué error tiene el plan?", ["Ese día el jefe no está", "No hay torta", "La oficina es chica", "No hay regalo"], "«er hat am Freitag Urlaub»"),
    tf("Le quieren regalar libros.", true, "«eine Kiste Bücher über Fische»"),
    tf("Se van a encontrar a las dos.", false, "«um zwölf»"),
  ]),
};

const T: Record<string, Lesson> = {
  "handy-a2": thema("palabras del celular", "🔌", "Sumar palabras sobre accesorios.", ["Estas palabras aparecen en un local de celulares."], ["El celular."], [
    w("die Handyhülle", "la funda del celular", "📱", "Die Handyhülle ist schöner als das Handy.", "La funda es más linda que el celular."),
    w("der Weckton", "el tono del despertador", "🔔", "Der Weckton ist ein bellender Hund.", "El tono del despertador es un perro que ladra."),
    w("die Ladestation", "la estación de carga", "🔋", "Die Ladestation steht neben dem Bett.", "La estación de carga está al lado de la cama."),
  ], [
    cz("Der ___ ist ein bellender Hund.", "El tono del despertador es un perro que ladra.", ["Weckton", "Karton", "Balkon", "Beton"], "Weckton", "Te despierta a la mañana."),
    cz("Die ___ steht neben dem Bett.", "La estación de carga está al lado de la cama.", ["Ladestation", "Polizeistation", "Bushaltestelle", "Tankstelle"], "Ladestation", "«laden» = cargar."),
    { kind: "build", es: "La funda es más linda que el celular", answer: "Die Handyhülle ist schöner als das Handy", extra: ["wie", "schön", "Der"] },
    { kind: "write", es: "Decí que la estación de carga está al lado de la cama.", references: ["Die Ladestation steht neben dem Bett", "Die Ladestation ist neben dem Bett"] },
    { kind: "dictation", de: "Der Weckton ist ein bellender Hund", es: "El tono del despertador es un perro que ladra" },
  ], "En el cine", "Dos desconocidos en una sala", [
    ["f", "Frau Lenz", "Entschuldigung, da bellt ein Hund!", "¡Disculpe, ahí ladra un perro!"],
    ["m", "Max", "Das ist nur mein Klingelton.", "Es solo mi tono de llamada."],
    ["f", "Frau Lenz", "Dann gehen Sie doch ran!", "¡Entonces atienda de una vez!"],
    ["m", "Max", "Lieber nicht. Es ist meine Katze.", "Mejor no. Es mi gata."],
  ], [
    ch("¿Qué suena en el cine?", ["Un celular", "Un perro de verdad", "La película", "Una alarma"], "«Das ist nur mein Klingelton»"),
    ch("¿Quién llama, según Max?", ["Su gata", "Su jefe", "Su mamá", "Nadie"], "«Es ist meine Katze»"),
    tf("Hay un perro en la sala.", false, "Es el tono."),
  ]),
  "stadtfuehrung-a2": thema("palabras del paseo", "🗼", "Sumar palabras sobre ciudades antiguas.", ["Estas palabras aparecen en una visita guiada."], ["La ciudad vieja."], [
    w("der Stadtführer", "el guía de la ciudad", "🧑‍🏫", "Der Stadtführer kennt jede Geschichte und jede Bäckerei.", "El guía de la ciudad conoce todas las historias y todas las panaderías."),
    w("die Stadtmauer", "la muralla", "🧱", "Die Stadtmauer ist an manchen Stellen drei Meter dick.", "La muralla tiene en algunos lugares tres metros de espesor."),
    w("das Kopfsteinpflaster", "el empedrado", "👠", "Das Kopfsteinpflaster ist nichts für hohe Schuhe.", "El empedrado no es para zapatos altos."),
  ], [
    cz("Die ___ ist an manchen Stellen drei Meter dick.", "La muralla tiene en algunos lugares tres metros de espesor.", ["Stadtmauer", "Straßenbahn", "Stadtbibliothek", "Speisekarte"], "Stadtmauer", "«Mauer» = muro."),
    cz("Das ___ ist nichts für hohe Schuhe.", "El empedrado no es para zapatos altos.", ["Kopfsteinpflaster", "Kopfkissen", "Kopftuch", "Klavier"], "Kopfsteinpflaster", "Calle de piedras."),
    { kind: "build", es: "El guía de la ciudad conoce todas las historias", answer: "Der Stadtführer kennt jede Geschichte", extra: ["weiß", "jeden", "kennen"] },
    { kind: "write", es: "Decí que el empedrado no es para zapatos altos.", references: ["Das Kopfsteinpflaster ist nichts für hohe Schuhe", "Kopfsteinpflaster ist nichts für hohe Schuhe"] },
    { kind: "dictation", de: "Die Stadtmauer ist an manchen Stellen drei Meter dick", es: "La muralla tiene en algunos lugares tres metros de espesor" },
  ], "La ruta gastronómica", "Una turista y un guía", [
    ["m", "Herr Roth", "Hier ist die Stadtmauer, und hier ist eine Bäckerei.", "Acá está la muralla, y acá hay una panadería."],
    ["f", "Lea", "Das ist schon die vierte Bäckerei!", "¡Ya es la cuarta panadería!"],
    ["m", "Herr Roth", "Ja, die Stadt hat eine lange Geschichte.", "Sí, la ciudad tiene una larga historia."],
    ["f", "Lea", "Und Sie haben Zucker am Hemd.", "Y usted tiene azúcar en la camisa."],
  ], [
    ch("¿Qué le interesa de verdad al guía?", ["Las panaderías", "La muralla", "Las iglesias", "Los turistas"], "«schon die vierte Bäckerei!»"),
    ch("¿Qué tiene en la camisa?", ["Azúcar", "Café", "Barro", "Un cartel"], "«Zucker am Hemd»"),
    tf("Es la primera panadería del paseo.", false, "«die vierte»"),
  ]),
  "angeln-a2": thema("palabras de pesca", "🪱", "Sumar palabras sobre pescar.", ["Estas palabras aparecen junto al río."], ["La pesca."], [
    w("die Angel", "la caña de pescar", "🎣", "Die Angel von Opa ist älter als ich.", "La caña de pescar del abuelo es más vieja que yo."),
    w("der Köder", "la carnada", "🪱", "Der Köder schmeckt den Fischen heute nicht.", "La carnada hoy no les gusta a los peces."),
    w("der Angelschein", "el permiso de pesca", "📄", "Der Angelschein kostet hier vierzig Euro.", "El permiso de pesca acá cuesta cuarenta euros."),
  ], [
    cz("Der ___ kostet hier vierzig Euro.", "El permiso de pesca acá cuesta cuarenta euros.", ["Angelschein", "Sonnenschein", "Geldschein", "Führerschein"], "Angelschein", "Sin él no se puede pescar."),
    cz("Der ___ schmeckt den Fischen heute nicht.", "La carnada hoy no les gusta a los peces.", ["Köder", "Kater", "Koffer", "Keller"], "Köder", "Atrae al pez."),
    { kind: "build", es: "La caña de pescar del abuelo es más vieja que yo", answer: "Die Angel von Opa ist älter als ich", extra: ["wie", "alt", "mich"] },
    { kind: "write", es: "Decí que el permiso de pesca acá cuesta cuarenta euros.", references: ["Der Angelschein kostet hier vierzig Euro", "Hier kostet der Angelschein vierzig Euro"] },
    { kind: "dictation", de: "Der Köder schmeckt den Fischen heute nicht", es: "La carnada hoy no les gusta a los peces" },
  ], "Sin permiso", "Una inspectora y un hombre junto al río", [
    ["f", "Frau Beck", "Guten Tag! Ihren Angelschein, bitte.", "¡Buen día! Su permiso de pesca, por favor."],
    ["m", "Tom", "Ich angle nicht. Ich wasche nur den Köder.", "No estoy pescando. Solo lavo la carnada."],
    ["f", "Frau Beck", "Und der Fisch in der Tasche?", "¿Y el pez en el bolso?"],
    ["m", "Tom", "Der wollte nach Hause.", "Quería ir a casa."],
  ], [
    ch("¿Qué le pide la inspectora?", ["El permiso", "El pasaporte", "La caña", "Un pez"], "«Ihren Angelschein, bitte»"),
    ch("¿Qué hay en el bolso?", ["Un pez", "Un zapato", "Pan", "Nada"], "«der Fisch in der Tasche»"),
    tf("Tom dice que no está pescando.", true, "«Ich angle nicht»"),
  ]),
  "geburtstag-a2": thema("palabras de la fiesta", "🎊", "Sumar palabras sobre decorar.", ["Estas palabras aparecen antes de una fiesta."], ["La fiesta."], [
    w("die Girlande", "la guirnalda", "🎊", "Die Girlande hängt über der Tür.", "La guirnalda cuelga sobre la puerta."),
    w("das Geschenkpapier", "el papel de regalo", "🎁", "Das Geschenkpapier hat kleine Elefanten.", "El papel de regalo tiene elefantitos."),
    w("die Partymusik", "la música de fiesta", "🎶", "Die Partymusik kommt vom Handy meines Bruders.", "La música de fiesta sale del celular de mi hermano."),
  ], [
    cz("Die ___ hängt über der Tür.", "La guirnalda cuelga sobre la puerta.", ["Girlande", "Garage", "Gitarre", "Gurke"], "Girlande", "Decoración de papel."),
    cz("Das ___ hat kleine Elefanten.", "El papel de regalo tiene elefantitos.", ["Geschenkpapier", "Toilettenpapier", "Gemüse", "Gepäck"], "Geschenkpapier", "Envuelve el regalo."),
    { kind: "build", es: "La música de fiesta sale del celular de mi hermano", answer: "Die Partymusik kommt vom Handy meines Bruders", extra: ["zum", "mein", "Bruder"] },
    { kind: "write", es: "Decí que la guirnalda cuelga sobre la puerta.", references: ["Die Girlande hängt über der Tür", "Über der Tür hängt die Girlande"] },
    { kind: "dictation", de: "Das Geschenkpapier hat kleine Elefanten", es: "El papel de regalo tiene elefantitos" },
  ], "El regalo fácil", "Una pareja envuelve un regalo", [
    ["m", "Jan", "Was ist in dem Geschenkpapier? Es sieht aus wie ein Fahrrad.", "¿Qué hay en el papel de regalo? Parece una bicicleta."],
    ["f", "Eva", "Es ist ein Fahrrad.", "Es una bicicleta."],
    ["m", "Jan", "Dann ist es aber keine Überraschung!", "¡Pero entonces no es una sorpresa!"],
    ["f", "Eva", "Doch. Es fährt nicht.", "Sí que lo es. No anda."],
  ], [
    ch("¿Qué regalan?", ["Una bicicleta", "Un elefante", "Una guitarra", "Un celular"], "«Es ist ein Fahrrad»"),
    ch("¿Cuál es la sorpresa?", ["Que no funciona", "Que es de otro", "Que es roja", "Que es de papel"], "«Es fährt nicht»"),
    tf("Por la forma ya se adivina qué es.", true, "«Es sieht aus wie ein Fahrrad»"),
  ]),
};

const F = {
  "handy-a2": { prompt: "Escribí un mensaje a un taller: qué le pasó a tu celular, qué no funciona, qué te preocupa, y preguntá precio y plazo.", focus: ["ist … gefallen", "Der Bildschirm …", "Können Sie … bis … reparieren?"], minSentences: 4 },
  "stadtfuehrung-a2": { prompt: "Sos guía por un día: presentá tu ciudad o barrio a turistas. Qué se ve, cuándo se construyó algo, quién vivía ahí y dónde hay linda vista.", focus: ["Hier hat früher …", "… wurde … gebaut", "Von oben …"], minSentences: 4 },
  "angeln-a2": { prompt: "Contá una salida a la naturaleza (pescar, caminar, acampar): cuándo fue, con quién, qué esperabas y qué pasó.", focus: ["so … wie", "Man braucht …", "sonst"], minSentences: 4 },
  "geburtstag-a2": { prompt: "Escribí a tus amigos para organizar una fiesta sorpresa: para quién es, cuándo, quién hace qué y qué no hay que decir.", focus: ["… wird … (edad)", "Wer kümmert sich um …?", "… darf nichts merken"], minSentences: 4 },
};

export const PACK_LEBEN_74: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
