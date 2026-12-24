// A2: avisar que estás enfermo, la feria, salir a correr, fin de año.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("krankmeldung-a2", "Hoy no voy a trabajar", "🤒", "A2", "Avisar en el trabajo que estás enfermo.", [
    lesson("a2-km-anruf", "Llamar al trabajo", "Avisar, explicar qué tenés y cuándo volvés.", "📞", [
      v("Ich möchte mich krankmelden.", "Quiero avisar que estoy enfermo.", "🤒", "Ich möchte mich krankmelden. Ich habe die ganze Nacht gehustet.", "Quiero avisar que estoy enfermo. Tosí toda la noche.", "«sich krankmelden»: separable."),
      v("Ich kann heute leider nicht kommen.", "Lamentablemente, hoy no puedo ir.", "🛌", "Ich kann heute leider nicht kommen. Mir ist sehr schlecht.", "Lamentablemente, hoy no puedo ir. Me siento muy descompuesto."),
      v("Der Arzt hat mich drei Tage krankgeschrieben.", "El médico me dio tres días de reposo.", "📄", "Der Arzt hat mich drei Tage krankgeschrieben. Am Freitag bin ich wieder da.", "El médico me dio tres días de reposo. El viernes ya estoy de vuelta."),
      v("Wer kann meine Termine übernehmen?", "¿Quién puede tomar mis reuniones?", "📅", "Wer kann meine Termine übernehmen? Es sind nur zwei.", "¿Quién puede tomar mis reuniones? Son solo dos."),
      v("Bleiben Sie im Bett und trinken Sie viel!", "¡Quédese en la cama y tome mucho líquido!", "🍵", "Bleiben Sie im Bett und trinken Sie viel! Tee, nicht Bier.", "¡Quédese en la cama y tome mucho líquido! Té, no cerveza."),
      v("Ich melde mich morgen wieder.", "Mañana vuelvo a llamar.", "☎️", "Ich melde mich morgen wieder. Dann weiß ich mehr.", "Mañana vuelvo a llamar. Entonces voy a saber más."),
    ], [
      cz("Ich möchte ___ krankmelden.", "Quiero avisar que estoy enfermo.", ["mich", "mir", "sich", "ich"], "mich", "«sich krankmelden»: ich → mich."),
      cz("Der Arzt ___ mich drei Tage krankgeschrieben.", "El médico me dio tres días de reposo.", ["hat", "ist", "wird", "haben"], "hat", "Perfekt con «haben»."),
      cz("Wer ___ meine Termine übernehmen?", "¿Quién puede tomar mis reuniones?", ["kann", "können", "kannst", "könnt"], "kann", "«wer» va con singular."),
      cz("Ich ___ mich morgen wieder.", "Mañana vuelvo a llamar.", ["melde", "meldet", "melden", "meldest"], "melde", "ich → -e."),
      { kind: "build", es: "Lamentablemente, hoy no puedo ir", answer: "Ich kann heute leider nicht kommen", extra: ["kein", "komme", "muss"] },
      { kind: "write", es: "Decí que querés avisar que estás enfermo/a.", references: ["Ich möchte mich krankmelden", "Ich muss mich krankmelden"] },
      { kind: "dictation", de: "Ich melde mich morgen wieder", es: "Mañana vuelvo a llamar" },
      { kind: "speak", de: "Der Arzt hat mich drei Tage krankgeschrieben", es: "El médico me dio tres días de reposo" },
    ], "Una tos con música", "Un empleado llama a su jefa", [
      ["m", "Tom", "Guten Morgen, Frau Lenz. Ich möchte mich krankmelden.", "Buen día, señora Lenz. Quiero avisar que estoy enfermo."],
      ["f", "Frau Lenz", "Oh! Was haben Sie denn?", "¡Oh! ¿Y qué tiene?"],
      ["m", "Tom", "Husten und Fieber. Ich liege im Bett.", "Tos y fiebre. Estoy en la cama."],
      ["f", "Frau Lenz", "Und warum höre ich Musik und Kinder?", "¿Y por qué oigo música y chicos?"],
      ["m", "Tom", "Mein Bett steht neben dem Karussell.", "Mi cama está al lado de la calesita."],
    ], [
      ch("¿Qué dice Tom que tiene?", ["Tos y fiebre", "Dolor de muelas", "Dolor de espalda", "Alergia"], "«Husten und Fieber»"),
      ch("¿Dónde está en realidad?", ["En una feria o parque", "En la cama", "En el médico", "En la oficina"], "«neben dem Karussell»"),
      tf("La jefa escucha ruidos raros.", true, "«warum höre ich Musik und Kinder?»"),
    ], ["En Alemania se avisa temprano al trabajo; el certificado se llama «Krankmeldung»."], []),
  ], "Sos jefe/a en una oficina alemana. Tratás de usted. El usuario te llama porque está enfermo; le preguntás qué tiene, si fue al médico, cuándo vuelve y quién toma su trabajo.", "Guten Morgen! Sie rufen aber früh an. Ist alles in Ordnung?", "¡Buen día! Llama temprano. ¿Está todo bien?"),

  unit("markt-a2", "En la feria", "🥕", "A2", "Comprar fruta y verdura en un puesto.", [
    lesson("a2-mk-stand", "Todo fresco", "Pedir por kilo, probar y negociar un poco.", "🍅", [
      v("Darf ich mal probieren?", "¿Puedo probar?", "🍇", "Darf ich mal probieren? Die Trauben sehen süß aus.", "¿Puedo probar? Las uvas parecen dulces."),
      v("Ein Kilo Tomaten und ein Bund Radieschen, bitte.", "Un kilo de tomates y un atado de rabanitos, por favor.", "🍅", "Ein Kilo Tomaten und ein Bund Radieschen, bitte. Haben Sie auch Salat?", "Un kilo de tomates y un atado de rabanitos, por favor. ¿Tiene también lechuga?"),
      v("Die Äpfel kommen direkt vom Bauernhof.", "Las manzanas vienen directo de la granja.", "🍎", "Die Äpfel kommen direkt vom Bauernhof. Heute Morgen waren sie noch am Baum.", "Las manzanas vienen directo de la granja. Esta mañana todavía estaban en el árbol."),
      v("Kurz vor Schluss wird alles billiger.", "Poco antes del cierre todo se abarata.", "⏰", "Kurz vor Schluss wird alles billiger. Ich komme immer um eins.", "Poco antes del cierre todo se abarata. Yo voy siempre a la una."),
      v("Haben Sie es vielleicht etwas kleiner?", "¿Tendrá más chico?", "💶", "Haben Sie es vielleicht etwas kleiner? Ich kann hundert Euro nicht wechseln.", "¿Tendrá más chico? No tengo cambio de cien euros.", "Se dice por el billete."),
      v("Legen Sie bitte noch eine Zitrone dazu!", "¡Agregue un limón más, por favor!", "🍋", "Legen Sie bitte noch eine Zitrone dazu! Dann sind es genau fünf Euro.", "¡Agregue un limón más, por favor! Así son cinco euros justos."),
    ], [
      cz("___ ich mal probieren?", "¿Puedo probar?", ["Darf", "Dürfen", "Darfst", "Dürft"], "Darf", "ich darf."),
      cz("Die Äpfel kommen direkt ___ Bauernhof.", "Las manzanas vienen directo de la granja.", ["vom", "zum", "am", "im"], "vom", "«von dem» = «vom»."),
      cz("Kurz vor Schluss ___ alles billiger.", "Poco antes del cierre todo se abarata.", ["wird", "werden", "wirst", "werde"], "wird", "«alles» es singular."),
      cz("Haben Sie es vielleicht etwas ___?", "¿Tendrá más chico?", ["kleiner", "klein", "kleine", "kleinen"], "kleiner", "Comparativo."),
      { kind: "build", es: "Un kilo de tomates y un atado de rabanitos", answer: "Ein Kilo Tomaten und ein Bund Radieschen", extra: ["Kilos", "eine", "von"] },
      { kind: "write", es: "Preguntá si podés probar.", references: ["Darf ich mal probieren", "Kann ich mal probieren"] },
      { kind: "dictation", de: "Kurz vor Schluss wird alles billiger", es: "Poco antes del cierre todo se abarata" },
      { kind: "speak", de: "Die Äpfel kommen direkt vom Bauernhof", es: "Las manzanas vienen directo de la granja" },
    ], "Probar, probar", "Una vendedora y un cliente", [
      ["m", "Max", "Darf ich mal probieren?", "¿Puedo probar?"],
      ["f", "Frau Beck", "Natürlich! Die Trauben sind sehr süß.", "¡Por supuesto! Las uvas son muy dulces."],
      ["m", "Max", "Stimmt. Und der Käse? Und die Wurst?", "Es cierto. ¿Y el queso? ¿Y el fiambre?"],
      ["f", "Frau Beck", "Hier, bitte. Was darf ich Ihnen einpacken?", "Tome. ¿Qué le envuelvo?"],
      ["m", "Max", "Danke, nichts. Jetzt bin ich satt.", "Nada, gracias. Ahora estoy lleno."],
    ], [
      ch("¿Qué prueba Max?", ["Uvas, queso y fiambre", "Solo uvas", "Pan", "Manzanas"], "«Und der Käse? Und die Wurst?»"),
      ch("¿Qué compra?", ["Nada", "Un kilo de uvas", "Queso", "Un limón"], "«Danke, nichts»"),
      tf("Max sigue con hambre.", false, "«Jetzt bin ich satt»"),
    ], ["Con cantidades no hay «de»: «ein Kilo Tomaten», «ein Glas Wasser»."], []),
  ], "Tenés un puesto de fruta y verdura en una feria alemana. Tratás de usted, pero sos muy charlatán/a. Le ofrecés cosas para probar al usuario, le preguntás qué va a cocinar y le decís los precios.", "Guten Morgen! Alles frisch heute! Was darf es sein?", "¡Buen día! ¡Hoy todo fresco! ¿Qué va a llevar?"),

  unit("joggen-a2", "Salir a correr", "🏃", "A2", "Hablar de correr, del cansancio y de motivarse.", [
    lesson("a2-jo-runde", "Una vuelta al parque", "Contar cuánto corrés y cómo te sentís.", "👟", [
      v("Ich laufe jeden Morgen eine Runde im Park.", "Corro todas las mañanas una vuelta en el parque.", "🏃", "Ich laufe jeden Morgen eine Runde im Park. Danach schmeckt das Frühstück besser.", "Corro todas las mañanas una vuelta en el parque. Después el desayuno es más rico."),
      v("Nicht so schnell, ich bekomme keine Luft!", "¡No tan rápido, no me da el aire!", "😮‍💨", "Nicht so schnell, ich bekomme keine Luft! Können wir kurz gehen?", "¡No tan rápido, no me da el aire! ¿Podemos caminar un poco?"),
      v("Ich habe am Anfang nur zehn Minuten geschafft.", "Al principio aguantaba solo diez minutos.", "⏱️", "Ich habe am Anfang nur zehn Minuten geschafft. Heute laufe ich eine Stunde.", "Al principio aguantaba solo diez minutos. Hoy corro una hora."),
      v("Zusammen macht es mehr Spaß als allein.", "Juntos es más divertido que solo.", "👯", "Zusammen macht es mehr Spaß als allein. Und man bleibt nicht im Bett.", "Juntos es más divertido que solo. Y uno no se queda en la cama."),
      v("Meine Beine tun seit gestern weh.", "Me duelen las piernas desde ayer.", "🦵", "Meine Beine tun seit gestern weh. Die Treppe ist heute mein Feind.", "Me duelen las piernas desde ayer. La escalera hoy es mi enemiga."),
      v("Bei Regen laufe ich nicht gern.", "Con lluvia no me gusta correr.", "🌧️", "Bei Regen laufe ich nicht gern. Bei Sonne eigentlich auch nicht.", "Con lluvia no me gusta correr. Con sol, en realidad, tampoco."),
    ], [
      cz("Zusammen macht es mehr Spaß ___ allein.", "Juntos es más divertido que solo.", ["als", "wie", "von", "dann"], "als", "Comparativo + «als»."),
      cz("Meine Beine ___ seit gestern weh.", "Me duelen las piernas desde ayer.", ["tun", "tut", "tue", "getan"], "tun", "«wehtun», plural."),
      cz("___ Regen laufe ich nicht gern.", "Con lluvia no me gusta correr.", ["Bei", "Auf", "Für", "An"], "Bei", "Clima: «bei Regen»."),
      cz("Ich laufe jeden Morgen ___ Runde im Park.", "Corro todas las mañanas una vuelta en el parque.", ["eine", "einen", "ein", "einer"], "eine", "«die Runde»: eine."),
      { kind: "build", es: "Al principio aguantaba solo diez minutos", answer: "Ich habe am Anfang nur zehn Minuten geschafft", extra: ["bin", "Minute", "schaffen"] },
      { kind: "write", es: "Decí que te duelen las piernas desde ayer.", references: ["Meine Beine tun seit gestern weh", "Seit gestern tun meine Beine weh"] },
      { kind: "dictation", de: "Bei Regen laufe ich nicht gern", es: "Con lluvia no me gusta correr" },
      { kind: "speak", de: "Ich laufe jeden Morgen eine Runde im Park", es: "Corro todas las mañanas una vuelta en el parque" },
    ], "La primera vuelta", "Dos amigos en el parque", [
      ["f", "Anna", "Komm, noch eine Runde!", "¡Dale, una vuelta más!"],
      ["m", "Jan", "Nicht so schnell, ich bekomme keine Luft!", "¡No tan rápido, no me da el aire!"],
      ["f", "Anna", "Jan, wir sind noch auf dem Parkplatz.", "Jan, todavía estamos en el estacionamiento."],
      ["m", "Jan", "Dann war das jetzt meine Runde.", "Entonces esta fue mi vuelta."],
      ["f", "Anna", "Der Park beginnt dort hinten!", "¡El parque empieza allá!"],
    ], [
      ch("¿Dónde están?", ["En el estacionamiento", "En el bosque", "En el gimnasio", "En casa"], "«wir sind noch auf dem Parkplatz»"),
      ch("¿Qué le pasa a Jan?", ["Se queda sin aire", "Le duele un pie", "Tiene hambre", "Perdió un zapato"], "«ich bekomme keine Luft»"),
      tf("Ya dieron varias vueltas al parque.", false, "«Der Park beginnt dort hinten!»"),
    ], ["«laufen» = correr o caminar, según el contexto; «joggen» = correr como deporte."], []),
  ], "Sos un/a amigo/a alemán/a que corre maratones. Tuteás (du). Invitás al usuario a correr, le preguntás cuánto aguanta, cuándo puede y lo motivás con humor.", "Hey! Hast du Lust, morgen früh mit mir zu laufen?", "¡Ey! ¿Tenés ganas de correr conmigo mañana temprano?"),

  unit("silvester-a2", "Fin de año", "🎆", "A2", "Festejar Año Nuevo y contar planes.", [
    lesson("a2-si-mitternacht", "A la medianoche", "Contar la fiesta, brindar y hacer planes.", "🥂", [
      v("Wo feiert ihr dieses Jahr Silvester?", "¿Dónde festejan este año Año Nuevo?", "🎉", "Wo feiert ihr dieses Jahr Silvester? Bei uns ist noch Platz.", "¿Dónde festejan este año Año Nuevo? En casa todavía hay lugar."),
      v("Um Mitternacht stoßen wir an.", "A la medianoche brindamos.", "🥂", "Um Mitternacht stoßen wir an. Die Kinder mit Apfelsaft.", "A la medianoche brindamos. Los chicos, con jugo de manzana."),
      v("Vom Balkon sieht man die ganze Stadt.", "Desde el balcón se ve toda la ciudad.", "🏙️", "Vom Balkon sieht man die ganze Stadt. Um zwölf ist alles bunt.", "Desde el balcón se ve toda la ciudad. A las doce está todo lleno de colores."),
      v("Nächstes Jahr möchte ich mehr lesen.", "El año que viene quiero leer más.", "📚", "Nächstes Jahr möchte ich mehr lesen. Das sage ich jedes Jahr.", "El año que viene quiero leer más. Lo digo todos los años."),
      v("Unser Hund hat Angst vor dem Lärm.", "Nuestro perro le tiene miedo al ruido.", "🐶", "Unser Hund hat Angst vor dem Lärm. Er sitzt unter dem Bett.", "Nuestro perro le tiene miedo al ruido. Está abajo de la cama."),
      v("Ich bin schon um elf eingeschlafen.", "Me dormí ya a las once.", "😴", "Ich bin schon um elf eingeschlafen. Das neue Jahr begann ohne mich.", "Me dormí ya a las once. El año nuevo empezó sin mí."),
    ], [
      cz("Um Mitternacht ___ wir an.", "A la medianoche brindamos.", ["stoßen", "stößt", "stoße", "gestoßen"], "stoßen", "«anstoßen» es separable."),
      cz("Unser Hund hat Angst ___ dem Lärm.", "Nuestro perro le tiene miedo al ruido.", ["vor", "von", "für", "über"], "vor", "«Angst vor» + dativo."),
      cz("Ich ___ schon um elf eingeschlafen.", "Me dormí ya a las once.", ["bin", "habe", "hatte", "werde"], "bin", "Cambio de estado: «sein»."),
      cz("Vom Balkon ___ man die ganze Stadt.", "Desde el balcón se ve toda la ciudad.", ["sieht", "sehen", "siehst", "seht"], "sieht", "man → como er."),
      { kind: "build", es: "El año que viene quiero leer más", answer: "Nächstes Jahr möchte ich mehr lesen", extra: ["Nächster", "viel", "lese"] },
      { kind: "write", es: "Decí que a la medianoche brindan.", references: ["Um Mitternacht stoßen wir an", "Wir stoßen um Mitternacht an"] },
      { kind: "dictation", de: "Unser Hund hat Angst vor dem Lärm", es: "Nuestro perro le tiene miedo al ruido" },
      { kind: "speak", de: "Wo feiert ihr dieses Jahr Silvester", es: "¿Dónde festejan este año Año Nuevo?" },
    ], "Tres, dos, uno", "Una pareja en el sillón", [
      ["f", "Eva", "Tom, wach auf! Es ist gleich Mitternacht!", "¡Tom, despertate! ¡Ya casi es medianoche!"],
      ["m", "Tom", "Schon? Wo sind die Gläser?", "¿Ya? ¿Dónde están las copas?"],
      ["f", "Eva", "Hier! Drei, zwei, eins … Frohes neues Jahr!", "¡Acá! Tres, dos, uno… ¡Feliz año nuevo!"],
      ["m", "Tom", "Warum ist es draußen so ruhig?", "¿Por qué está tan tranquilo afuera?"],
      ["f", "Eva", "Oh. Heute ist erst der dreißigste.", "Uy. Hoy es recién treinta."],
    ], [
      ch("¿Qué error cometen?", ["Festejan un día antes", "Festejan una hora tarde", "No tienen copas", "Van al lugar equivocado"], "«Heute ist erst der dreißigste»"),
      ch("¿Qué nota Tom?", ["Que afuera no hay ruido", "Que llueve", "Que falta el vino", "Que hay humo"], "«Warum ist es draußen so ruhig?»"),
      tf("Tom estaba durmiendo.", true, "«Tom, wach auf!»"),
    ], ["En Alemania, «Silvester» es el 31 de diciembre y «Neujahr», el 1° de enero."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Organizás una fiesta de fin de año; invitás al usuario, le preguntás qué trae, qué le gusta hacer a la medianoche y qué quiere cambiar el año que viene.", "Hallo! Hast du an Silvester schon etwas vor?", "¡Hola! ¿Ya tenés planes para fin de año?"),
];

const R: Record<string, Lesson> = {
  "krankmeldung-a2": reading("Der gesunde Kranke", "Leer sobre un empleado que inventa una enfermedad.", [], [], "Ein Tag im Park",
    ["Max wollte nicht arbeiten. Die Sonne schien, und der Himmel war blau. Er rief im Büro an. «Ich möchte mich krankmelden», sagte er leise und hustete dreimal. «Bleiben Sie im Bett und trinken Sie viel!», sagte seine Chefin freundlich. Max legte auf und lachte.", "Dann nahm er sein Buch und ging in den Park. Er suchte einen schönen Platz unter einem Baum. Dort saß schon eine Frau mit Hut und Sonnenbrille. Es war seine Chefin. Beide sagten lange nichts. «Sie haben Husten», sagte sie endlich. «Und Sie?», fragte Max. «Ich habe heute einen wichtigen Termin», antwortete sie. «Hier.» Dann gab sie ihm die Hälfte von ihrem Kuchen."],
    ["Max no quería trabajar. Brillaba el sol y el cielo estaba azul. Llamó a la oficina. «Quiero avisar que estoy enfermo», dijo en voz baja y tosió tres veces. «¡Quédese en la cama y tome mucho líquido!», dijo su jefa con amabilidad. Max cortó y se rio.", "Después agarró su libro y se fue al parque. Buscó un lindo lugar abajo de un árbol. Ahí ya estaba sentada una mujer con sombrero y anteojos de sol. Era su jefa. Los dos estuvieron un buen rato sin decir nada. «Usted tiene tos», dijo ella al fin. «¿Y usted?», preguntó Max. «Yo hoy tengo una reunión importante», contestó ella. «Acá». Después le dio la mitad de su torta."],
    [ch("¿Por qué llamó Max a la oficina?", ["No quería trabajar", "Tenía fiebre", "Había perdido el tren", "Quería vacaciones"], "«Max wollte nicht arbeiten»"),
     ch("¿A quién encontró en el parque?", ["A su jefa", "A su médico", "A su hermana", "A un colega"], "«Es war seine Chefin»"),
     ch("¿Cómo termina la historia?", ["Comparten una torta", "Max pierde el trabajo", "La jefa se enoja", "Vuelven a la oficina"], "«die Hälfte von ihrem Kuchen»"),
     tf("Hacía mal tiempo.", false, "«Die Sonne schien»"),
     tf("Max tosió por teléfono.", true, "«hustete dreimal»"),
     tf("La jefa estaba trabajando en la oficina.", false, "Estaba en el parque.")]),
  "markt-a2": reading("Der letzte Kürbis", "Leer sobre una oferta en la feria.", [], [], "Kurz vor eins",
    ["Oma geht jeden Samstag kurz vor Schluss auf den Markt. Dann wird alles billiger. «Darf ich mal probieren?», fragt sie an jedem Stand. So spart sie auch das Mittagessen. Letzten Samstag sah sie einen riesigen Kürbis. «Zehn Euro», sagte der Verkäufer. «Fünf», sagte Oma. Sie warteten beide.", "Um eins war der Kürbis noch da. «Drei Euro, und ich lege eine Zitrone dazu», sagte der Mann müde. Oma war glücklich und bezahlte. Aber der Kürbis war so schwer wie ein Kind. Sie konnte ihn nicht tragen. «Bringen Sie ihn auch nach Hause?», fragte sie freundlich. «Natürlich», sagte der Verkäufer. «Das kostet sieben Euro.»"],
    ["La abuela va todos los sábados a la feria poco antes del cierre. Entonces todo se abarata. «¿Puedo probar?», pregunta en cada puesto. Así se ahorra también el almuerzo. El sábado pasado vio un zapallo enorme. «Diez euros», dijo el vendedor. «Cinco», dijo la abuela. Los dos esperaron.", "A la una, el zapallo todavía estaba ahí. «Tres euros, y le agrego un limón», dijo el hombre, cansado. La abuela pagó feliz. Pero el zapallo pesaba como un chico. No lo podía llevar. «¿También lo lleva a domicilio?», preguntó con amabilidad. «Por supuesto», dijo el vendedor. «Eso cuesta siete euros»."],
    [ch("¿Por qué va la abuela a última hora?", ["Porque es más barato", "Porque se levanta tarde", "Porque hay menos gente", "Porque llueve"], "«Dann wird alles billiger»"),
     ch("¿Cuánto pagó por el zapallo?", ["Tres euros", "Diez euros", "Cinco euros", "Siete euros"], "«Drei Euro»"),
     ch("¿Cuánto gasta en total, con el envío?", ["Diez euros", "Tres euros", "Siete euros", "Cinco euros"], "3 + 7 = 10, el precio original."),
     tf("El zapallo era liviano.", false, "«so schwer wie ein Kind»"),
     tf("La abuela prueba cosas en todos los puestos.", true, "«an jedem Stand»"),
     tf("El vendedor lo lleva gratis.", false, "«Das kostet sieben Euro»")]),
  "joggen-a2": reading("Schneller als der Bus", "Leer sobre un corredor por casualidad.", [], [], "Herr Said läuft",
    ["Herr Said war kein Sportler. Er kam jeden Morgen zu spät aus dem Haus und lief zur Haltestelle. Am Anfang schaffte er nur zwei Minuten. Er bekam keine Luft, und der Bus war immer schon weg. Dann lief er eben zur nächsten Haltestelle. Und zur übernächsten.", "Nach drei Monaten taten seine Beine nicht mehr weh. Nach sechs Monaten war er manchmal schneller als der Bus. Der Busfahrer winkte ihm schon. Im Mai gab es in der Stadt einen großen Lauf über zehn Kilometer. Eine Kollegin meldete Herrn Said zum Spaß an. Er gewann! «Wie haben Sie trainiert?», fragte eine Journalistin. «Ich stehe immer zu spät auf», sagte er. Heute hat er einen neuen Wecker, aber er macht ihn nie an."],
    ["El señor Said no era deportista. Todas las mañanas salía tarde de casa y corría hasta la parada. Al principio aguantaba solo dos minutos. Se quedaba sin aire, y el colectivo siempre se había ido. Entonces corría hasta la parada siguiente. Y hasta la otra.", "A los tres meses ya no le dolían las piernas. A los seis meses a veces era más rápido que el colectivo. El colectivero ya lo saludaba con la mano. En mayo hubo en la ciudad una gran carrera de diez kilómetros. Una colega anotó al señor Said en broma. ¡Ganó! «¿Cómo entrenó?», preguntó una periodista. «Siempre me levanto demasiado tarde», dijo él. Hoy tiene un despertador nuevo, pero no lo pone nunca."],
    [ch("¿Por qué corría Herr Said?", ["Porque llegaba tarde al colectivo", "Para adelgazar", "Porque le gustaba", "Por el médico"], "«kam jeden Morgen zu spät aus dem Haus»"),
     ch("¿Quién lo anotó en la carrera?", ["Una colega", "El colectivero", "Una periodista", "Su mujer"], "«Eine Kollegin meldete Herrn Said zum Spaß an»"),
     ch("¿Qué hace con el despertador nuevo?", ["No lo usa", "Lo regaló", "Lo pone a las cinco", "Lo rompió"], "«er macht ihn nie an»"),
     tf("Siempre fue deportista.", false, "«war kein Sportler»"),
     tf("La carrera era de diez kilómetros.", true, "«über zehn Kilometer»"),
     tf("Llegó segundo.", false, "«Er gewann!»")]),
  "silvester-a2": reading("Zweimal Mitternacht", "Leer sobre un festejo en dos países.", [], [], "Pablo und seine Mutter",
    ["Pablo feierte Silvester mit Freunden in Berlin. Vom Balkon sah man die ganze Stadt. Um Mitternacht stießen alle an und riefen «Frohes neues Jahr!». Pablo war fröhlich, aber auch ein bisschen traurig. Seine Mutter war in Buenos Aires. Dort war es erst acht Uhr am Abend.", "Um vier Uhr morgens schliefen alle Gäste auf dem Sofa und auf dem Boden. Nur Pablo war noch wach. Er nahm sein Handy und ein Glas Wasser. «Mama, hier ist es schon morgen», sagte er. «Und wie ist das neue Jahr?», fragte sie. Pablo sah die leeren Flaschen und seine Freunde an. «Es schläft noch», sagte er. Dann zählten sie zusammen: drei, zwei, eins. Der Hund unter dem Bett hörte alles und seufzte."],
    ["Pablo festejó Año Nuevo con amigos en Berlín. Desde el balcón se veía toda la ciudad. A la medianoche todos brindaron y gritaron: «¡Feliz año nuevo!». Pablo estaba contento, pero también un poco triste. Su mamá estaba en Buenos Aires. Ahí eran recién las ocho de la noche.", "A las cuatro de la mañana todos los invitados dormían en el sillón y en el piso. Solo Pablo seguía despierto. Agarró el celular y un vaso de agua. «Mamá, acá ya es mañana», dijo. «¿Y cómo es el año nuevo?», preguntó ella. Pablo miró las botellas vacías y a sus amigos. «Todavía duerme», dijo. Después contaron juntos: tres, dos, uno. El perro, abajo de la cama, oyó todo y suspiró."],
    [ch("¿Dónde estaba la mamá de Pablo?", ["En Buenos Aires", "En Berlín", "En Madrid", "En el balcón"], "«Seine Mutter war in Buenos Aires»"),
     ch("¿Por qué llamó a las cuatro de la mañana?", ["Era medianoche en Argentina", "No podía dormir", "Estaba enfermo", "Había ruido"], "Cuatro horas de diferencia."),
     ch("¿Qué hacían los invitados a esa hora?", ["Dormían", "Bailaban", "Comían", "Se iban"], "«schliefen alle Gäste»"),
     tf("Pablo estaba solo feliz.", false, "«auch ein bisschen traurig»"),
     tf("Desde el balcón se veía toda la ciudad.", true, "«die ganze Stadt»"),
     tf("El perro estaba en el balcón.", false, "«unter dem Bett»")]),
};

const P: Record<string, Lesson> = {
  "krankmeldung-a2": practice("avisos en el trabajo", "Repasar el aviso con situaciones nuevas.", [
    pcz("Sie muss ___ heute krankmelden.", "Ella tiene que avisar hoy que está enferma.", ["sich", "ihr", "sie", "mich"], "sich", "sie → sich."),
    pcz("Das Kind ___ die ganze Nacht gehustet.", "El nene tosió toda la noche.", ["hat", "ist", "wird", "haben"], "hat", "Perfekt con «haben»."),
    pcz("Kann Herr Roth die Aufgabe ___?", "¿El señor Roth puede tomar la tarea?", ["übernehmen", "übernimmt", "übernommen", "übernehme"], "übernehmen", "Infinitivo con «kann»."),
    qz("Son las ocho y tenés fiebre. ¿Qué le decís a tu jefa?", ["Ich kann heute leider nicht kommen.", "Ich komme heute etwas früher.", "Ich möchte mehr Geld.", "Bleiben Sie im Bett!"], "Ich kann heute leider nicht kommen.", "Avisás que no vas."),
    { kind: "build", es: "¿Quién puede tomar mis reuniones?", answer: "Wer kann meine Termine übernehmen", extra: ["Wen", "können", "mein"] },
    { kind: "write", es: "Decí que mañana volvés a llamar.", references: ["Ich melde mich morgen wieder", "Morgen melde ich mich wieder"] },
    { kind: "dictation", de: "Ich möchte mich krankmelden", es: "Quiero avisar que estoy enfermo" },
    { kind: "speak", de: "Bleiben Sie im Bett und trinken Sie viel", es: "¡Quédese en la cama y tome mucho líquido!" },
  ], "El médico exagerado", "Una paciente y un médico", [
    ["m", "Herr Said", "Sie haben nur eine Erkältung, Frau Beck.", "Es solo un resfrío, señora Beck."],
    ["f", "Frau Beck", "Können Sie mich trotzdem krankschreiben?", "¿Igual me puede dar reposo?"],
    ["m", "Herr Said", "Natürlich. Wie lange brauchen Sie?", "Por supuesto. ¿Cuánto necesita?"],
    ["f", "Frau Beck", "Bis zur Rente. Das sind nur noch zwei Jahre.", "Hasta la jubilación. Son solo dos años más."],
  ], [
    ch("¿Qué tiene Frau Beck?", ["Un resfrío", "Gripe fuerte", "Un hueso roto", "Nada"], "«nur eine Erkältung»"),
    ch("¿Cuánto reposo pide?", ["Dos años", "Dos días", "Una semana", "Un mes"], "«Bis zur Rente»"),
    tf("El médico dice que es algo grave.", false, "«nur eine Erkältung»"),
  ]),
  "markt-a2": practice("compras en la feria", "Repasar cantidades y precios con situaciones nuevas.", [
    pcz("Ich hätte gern zwei Kilo ___.", "Quisiera dos kilos de papas.", ["Kartoffeln", "Kartoffel", "Karten", "Karotte"], "Kartoffeln", "Sin «de», en plural."),
    pcz("Im Winter ___ die Tage kürzer.", "En invierno los días se acortan.", ["werden", "wird", "werde", "wirst"], "werden", "Plural: werden."),
    pcz("Dürfen ___ die Oliven probieren?", "¿Podemos probar las aceitunas?", ["wir", "ich", "du", "er"], "wir", "«dürfen» con wir."),
    qz("Pagás con cien euros. ¿Qué te pregunta el vendedor?", ["Haben Sie es etwas kleiner?", "Darf ich probieren?", "Ist das frisch?", "Wo ist der Bauernhof?"], "Haben Sie es etwas kleiner?", "Pide un billete más chico."),
    { kind: "build", es: "Las manzanas vienen directo de la granja", answer: "Die Äpfel kommen direkt vom Bauernhof", extra: ["Apfel", "kommt", "zum"] },
    { kind: "write", es: "Pedile al vendedor que agregue un limón más.", references: ["Legen Sie bitte noch eine Zitrone dazu", "Bitte legen Sie noch eine Zitrone dazu"] },
    { kind: "dictation", de: "Ein Kilo Tomaten und ein Bund Radieschen, bitte", es: "Un kilo de tomates y un atado de rabanitos, por favor" },
    { kind: "speak", de: "Kurz vor Schluss wird alles billiger", es: "Poco antes del cierre todo se abarata" },
  ], "Huevos de verdad", "Una clienta y un vendedor", [
    ["f", "Lea", "Sind die Eier frisch?", "¿Los huevos son frescos?"],
    ["m", "Herr Roth", "Direkt vom Bauernhof! Das Huhn sitzt dort.", "¡Directo de la granja! La gallina está sentada ahí."],
    ["f", "Lea", "Schön! Dann nehme ich zehn.", "¡Qué lindo! Entonces llevo diez."],
    ["m", "Herr Roth", "Es sind nur neun. Warten Sie bitte einen Moment.", "Son solo nueve. Espere un momento, por favor."],
  ], [
    ch("¿Cuántos huevos quiere Lea?", ["Diez", "Nueve", "Doce", "Uno"], "«Dann nehme ich zehn»"),
    ch("¿Por qué tiene que esperar?", ["La gallina tiene que poner uno más", "No hay bolsas", "Falta cambio", "Llueve"], "«Es sind nur neun. Warten Sie …»"),
    tf("La gallina está en el puesto.", true, "«Das Huhn sitzt dort»"),
  ]),
  "joggen-a2": practice("correr", "Repasar esfuerzo y comparación con situaciones nuevas.", [
    pcz("Mein Bruder läuft schneller ___ ich.", "Mi hermano corre más rápido que yo.", ["als", "wie", "von", "dann"], "als", "Comparativo + «als»."),
    pcz("Mein Kopf ___ weh.", "Me duele la cabeza.", ["tut", "tun", "tue", "macht"], "tut", "Singular."),
    pcz("___ schönem Wetter essen wir draußen.", "Con lindo tiempo comemos afuera.", ["Bei", "Auf", "Für", "An"], "Bei", "Clima: «bei»."),
    qz("Tu amiga corre demasiado rápido. ¿Qué le decís?", ["Nicht so schnell, ich bekomme keine Luft!", "Komm, noch eine Runde!", "Lauf bitte schneller!", "Ich laufe gern allein."], "Nicht so schnell, ich bekomme keine Luft!", "Le pedís que afloje."),
    { kind: "build", es: "Me duelen las piernas desde ayer", answer: "Meine Beine tun seit gestern weh", extra: ["tut", "Mein", "vor"] },
    { kind: "write", es: "Decí que juntos es más divertido que solo.", references: ["Zusammen macht es mehr Spaß als allein", "Es macht zusammen mehr Spaß als allein"] },
    { kind: "dictation", de: "Ich habe am Anfang nur zehn Minuten geschafft", es: "Al principio aguantaba solo diez minutos" },
    { kind: "speak", de: "Nicht so schnell, ich bekomme keine Luft", es: "¡No tan rápido, no me da el aire!" },
  ], "El perro entrenador", "Dos vecinos en el parque", [
    ["f", "Frau Aydin", "Herr Neumann, Sie laufen ja jeden Tag!", "¡Señor Neumann, corre todos los días!"],
    ["m", "Herr Neumann", "Nein, mein Hund läuft. Ich halte nur die Leine.", "No, corre mi perro. Yo solo agarro la correa."],
    ["f", "Frau Aydin", "Und wie lange laufen Sie so?", "¿Y cuánto corren así?"],
    ["m", "Herr Neumann", "Bis er eine Katze verliert.", "Hasta que pierde de vista un gato."],
  ], [
    ch("¿Quién quiere correr?", ["El perro", "Herr Neumann", "Frau Aydin", "El gato"], "«mein Hund läuft»"),
    ch("¿Cuándo paran?", ["Cuando pierde al gato", "Después de una hora", "Cuando llueve", "En casa"], "«Bis er eine Katze verliert»"),
    tf("Herr Neumann sale a correr por gusto.", false, "«Ich halte nur die Leine»"),
  ]),
  "silvester-a2": practice("fin de año", "Repasar festejos y planes con situaciones nuevas.", [
    pcz("Die Kinder sind im Auto ___.", "Los chicos se durmieron en el auto.", ["eingeschlafen", "einschlafen", "aufgewacht", "geschlafen"], "eingeschlafen", "Participio de «einschlafen»."),
    pcz("Hast du Angst ___ Spinnen?", "¿Les tenés miedo a las arañas?", ["vor", "von", "für", "über"], "vor", "«Angst vor»."),
    pcz("Komm, wir stoßen auf die Freundschaft ___!", "¡Dale, brindemos por la amistad!", ["an", "auf", "aus", "ein"], "an", "«anstoßen»: prefijo al final."),
    qz("¿Qué decís a las doce en punto?", ["Frohes neues Jahr!", "Gute Besserung!", "Guten Appetit!", "Herzlichen Glückwunsch zum Geburtstag!"], "Frohes neues Jahr!", "El saludo de Año Nuevo."),
    { kind: "build", es: "Desde el balcón se ve toda la ciudad", answer: "Vom Balkon sieht man die ganze Stadt", extra: ["Zum", "sehen", "ganz"] },
    { kind: "write", es: "Decí que el año que viene querés leer más.", references: ["Nächstes Jahr möchte ich mehr lesen", "Ich möchte nächstes Jahr mehr lesen"] },
    { kind: "dictation", de: "Ich bin schon um elf eingeschlafen", es: "Me dormí ya a las once" },
    { kind: "speak", de: "Um Mitternacht stoßen wir an", es: "A la medianoche brindamos" },
  ], "La lista de siempre", "Dos amigos hablan de sus planes", [
    ["m", "Max", "Nächstes Jahr möchte ich weniger Süßes essen.", "El año que viene quiero comer menos dulces."],
    ["f", "Mia", "Das hast du letztes Jahr auch gesagt.", "Eso lo dijiste el año pasado también."],
    ["m", "Max", "Ich weiß. Ich habe die Liste nur kopiert.", "Ya sé. Solo copié la lista."],
    ["f", "Mia", "Und was isst du da gerade?", "¿Y qué estás comiendo ahora?"],
    ["m", "Max", "Noch ist das alte Jahr!", "¡Todavía es el año viejo!"],
  ], [
    ch("¿Qué quiere hacer Max el año que viene?", ["Comer menos dulces", "Leer más", "Hacer deporte", "Viajar"], "«weniger Süßes essen»"),
    ch("¿De dónde salió su lista?", ["Es la del año pasado", "De internet", "De Mia", "De un libro"], "«Ich habe die Liste nur kopiert»"),
    tf("Max ya empezó con su plan.", false, "«Noch ist das alte Jahr!»"),
  ]),
};

const L: Record<string, Lesson> = {
  "krankmeldung-a2": listening("un aviso al trabajo", "Seguir una llamada larga a la oficina.", "Por teléfono", "Una empleada y su jefe", [
    ["m", "Herr Roth", "Firma Roth, guten Morgen!", "Empresa Roth, ¡buen día!"],
    ["f", "Lea", "Guten Morgen, hier ist Lea Sommer. Ich möchte mich krankmelden.", "Buen día, soy Lea Sommer. Quiero avisar que estoy enferma."],
    ["m", "Herr Roth", "Das tut mir leid. Was fehlt Ihnen?", "Lo lamento. ¿Qué tiene?"],
    ["f", "Lea", "Ich habe Fieber und starke Kopfschmerzen.", "Tengo fiebre y un dolor de cabeza fuerte."],
    ["m", "Herr Roth", "Waren Sie schon beim Arzt?", "¿Ya fue al médico?"],
    ["f", "Lea", "Ja, gestern Abend. Er hat mich drei Tage krankgeschrieben.", "Sí, anoche. Me dio tres días de reposo."],
    ["m", "Herr Roth", "Also bis Donnerstag. Und Ihr Termin um elf?", "O sea, hasta el jueves. ¿Y su reunión de las once?"],
    ["f", "Lea", "Den kann vielleicht Anna übernehmen.", "Quizás la pueda tomar Anna."],
    ["m", "Herr Roth", "Anna ist auch krank. Und Tom und Max auch.", "Anna también está enferma. Y Tom y Max también."],
    ["f", "Lea", "Oh nein! Wer ist denn heute im Büro?", "¡Ay, no! ¿Y quién está hoy en la oficina?"],
    ["m", "Herr Roth", "Nur ich. Und mein Hals tut auch schon weh.", "Solo yo. Y también ya me duele la garganta."],
    ["f", "Lea", "Dann bleiben Sie im Bett und trinken Sie viel!", "¡Entonces quédese en la cama y tome mucho líquido!"],
  ], [
    ch("¿Qué tiene Lea?", ["Fiebre y dolor de cabeza", "Tos y dolor de panza", "Un brazo roto", "Dolor de muelas"], "«Fieber und starke Kopfschmerzen»"),
    ch("¿Cuándo fue al médico?", ["Anoche", "Esta mañana", "El lunes", "Todavía no fue"], "«Ja, gestern Abend»"),
    ch("¿Por qué Anna no puede tomar la reunión?", ["También está enferma", "Está de vacaciones", "No quiere", "Tiene otra reunión"], "«Anna ist auch krank»"),
    ch("¿Quién está en la oficina?", ["Solo el jefe", "Tom y Max", "Nadie", "Todos"], "«Nur ich»"),
    tf("Lea tiene reposo por una semana.", false, "«drei Tage»"),
    tf("El jefe también se empieza a sentir mal.", true, "«mein Hals tut auch schon weh»"),
  ]),
  "markt-a2": listening("compras en la feria", "Seguir una compra larga en un puesto.", "En un puesto de verdura", "Un cliente y una vendedora", [
    ["f", "Frau Lenz", "Guten Morgen! Was darf es sein?", "¡Buen día! ¿Qué va a llevar?"],
    ["m", "Jan", "Ein Kilo Tomaten, bitte. Ich koche heute zum ersten Mal.", "Un kilo de tomates, por favor. Hoy cocino por primera vez."],
    ["f", "Frau Lenz", "Schön! Für wen kochen Sie denn?", "¡Qué lindo! ¿Y para quién cocina?"],
    ["m", "Jan", "Für meine Freundin. Sie isst kein Fleisch.", "Para mi novia. Ella no come carne."],
    ["f", "Frau Lenz", "Dann nehmen Sie noch Zucchini und Zwiebeln.", "Entonces lleve también zucchini y cebollas."],
    ["m", "Jan", "Gut. Darf ich mal probieren?", "Bueno. ¿Puedo probar?"],
    ["f", "Frau Lenz", "Die Zwiebel? Lieber nicht!", "¿La cebolla? ¡Mejor no!"],
    ["m", "Jan", "Oh. Was kostet alles zusammen?", "Ah. ¿Cuánto es todo junto?"],
    ["f", "Frau Lenz", "Sechs Euro fünfzig. Ich lege noch eine Zitrone dazu.", "Seis con cincuenta. Le agrego un limón."],
    ["m", "Jan", "Danke! Und wie lange kocht man das?", "¡Gracias! ¿Y cuánto se cocina esto?"],
    ["f", "Frau Lenz", "Zwanzig Minuten. Haben Sie einen Topf?", "Veinte minutos. ¿Tiene una olla?"],
    ["m", "Jan", "Nein. Wo ist der Stand mit den Pizzen?", "No. ¿Dónde está el puesto de las pizzas?"],
  ], [
    ch("¿Para quién cocina Jan?", ["Para su novia", "Para su mamá", "Para sus amigos", "Para él solo"], "«Für meine Freundin»"),
    ch("¿Qué no come ella?", ["Carne", "Tomates", "Cebolla", "Queso"], "«Sie isst kein Fleisch»"),
    ch("¿Cuánto paga Jan?", ["6,50 euros", "5,60 euros", "16 euros", "2 euros"], "«Sechs Euro fünfzig»"),
    ch("¿Qué problema tiene al final?", ["No tiene olla", "No tiene plata", "No hay tomates", "Perdió la bolsa"], "«Haben Sie einen Topf?» – «Nein»"),
    tf("Jan cocina muy seguido.", false, "«zum ersten Mal»"),
    tf("La vendedora le regala un limón.", true, "«Ich lege noch eine Zitrone dazu»"),
  ]),
  "joggen-a2": listening("un grupo de corredores", "Seguir una charla larga antes de correr.", "En el parque, a la mañana", "Una entrenadora y un principiante", [
    ["f", "Anna", "Hallo! Bist du neu in der Gruppe?", "¡Hola! ¿Sos nuevo en el grupo?"],
    ["m", "Tom", "Ja, ich bin Tom. Ich laufe heute zum ersten Mal.", "Sí, soy Tom. Hoy corro por primera vez."],
    ["f", "Anna", "Super! Wir laufen fünf Kilometer.", "¡Genial! Corremos cinco kilómetros."],
    ["m", "Tom", "Fünf? Ich schaffe vielleicht einen.", "¿Cinco? Yo quizás aguante uno."],
    ["f", "Anna", "Am Anfang habe ich auch nur zehn Minuten geschafft.", "Al principio yo también aguantaba solo diez minutos."],
    ["m", "Tom", "Und wie oft trainiert ihr?", "¿Y cada cuánto entrenan?"],
    ["f", "Anna", "Dienstags und samstags, immer um sieben.", "Los martes y los sábados, siempre a las siete."],
    ["m", "Tom", "Auch bei Regen?", "¿También con lluvia?"],
    ["f", "Anna", "Bei Regen trinken wir zusammen Kaffee.", "Con lluvia tomamos café juntos."],
    ["m", "Tom", "Wie ist das Wetter am Samstag?", "¿Cómo está el tiempo el sábado?"],
    ["f", "Anna", "Es regnet den ganzen Tag.", "Llueve todo el día."],
    ["m", "Tom", "Perfekt! Am Samstag bin ich dabei.", "¡Perfecto! El sábado me sumo."],
  ], [
    ch("¿Cuánto corre el grupo?", ["Cinco kilómetros", "Un kilómetro", "Diez kilómetros", "Siete kilómetros"], "«Wir laufen fünf Kilometer»"),
    ch("¿Cuándo entrenan?", ["Martes y sábados", "Lunes y jueves", "Todos los días", "Solo domingos"], "«Dienstags und samstags»"),
    ch("¿Qué hacen si llueve?", ["Toman café", "Corren igual", "Van al gimnasio", "Se quedan en casa"], "«trinken wir zusammen Kaffee»"),
    ch("¿Por qué quiere ir Tom el sábado?", ["Porque va a llover", "Porque hay sol", "Porque descansa", "Porque va Anna"], "«Es regnet den ganzen Tag» – «Perfekt!»"),
    tf("Tom corre hace años.", false, "«zum ersten Mal»"),
    tf("Anna siempre pudo correr mucho.", false, "«auch nur zehn Minuten»"),
  ]),
  "silvester-a2": listening("planes de fin de año", "Seguir una charla larga entre vecinos.", "En la escalera del edificio", "Dos vecinos hablan de la fiesta", [
    ["f", "Eva", "Hallo Max! Wo feierst du Silvester?", "¡Hola, Max! ¿Dónde festejás Año Nuevo?"],
    ["m", "Max", "Zu Hause, allein mit meinem Hund.", "En casa, solo con mi perro."],
    ["f", "Eva", "Allein? Komm doch zu uns! Wir sind zehn Leute.", "¿Solo? ¡Vení a casa! Somos diez."],
    ["m", "Max", "Danke, aber mein Hund hat Angst vor dem Lärm.", "Gracias, pero mi perro le tiene miedo al ruido."],
    ["f", "Eva", "Bring ihn mit! Unser Bad hat kein Fenster. Dort ist es ruhig.", "¡Traelo! Nuestro baño no tiene ventana. Ahí está tranquilo."],
    ["m", "Max", "Gute Idee. Was soll ich mitbringen?", "Buena idea. ¿Qué llevo?"],
    ["f", "Eva", "Einen Salat, bitte. Alle bringen immer Käse mit.", "Una ensalada, por favor. Todos traen siempre queso."],
    ["m", "Max", "Kein Problem. Wann geht es los?", "Ningún problema. ¿A qué hora empieza?"],
    ["f", "Eva", "Um acht. Um Mitternacht stoßen wir auf dem Balkon an.", "A las ocho. A la medianoche brindamos en el balcón."],
    ["m", "Max", "Letztes Jahr bin ich schon um elf eingeschlafen.", "El año pasado me dormí ya a las once."],
    ["f", "Eva", "Dieses Jahr wecken wir dich!", "¡Este año te despertamos!"],
    ["m", "Max", "Bitte nicht. Ich schlafe dann beim Hund im Bad.", "No, por favor. Entonces duermo con el perro en el baño."],
  ], [
    ch("¿Por qué quería quedarse Max en casa?", ["Por su perro", "Estaba enfermo", "Tenía que trabajar", "No le gusta la gente"], "«mein Hund hat Angst vor dem Lärm»"),
    ch("¿Dónde puede estar tranquilo el perro?", ["En el baño", "En el balcón", "En la cocina", "En el auto"], "«Unser Bad hat kein Fenster»"),
    ch("¿Qué lleva Max?", ["Una ensalada", "Queso", "Vino", "Una torta"], "«Einen Salat, bitte»"),
    ch("¿A qué hora empieza la fiesta?", ["A las ocho", "A las once", "A las doce", "A las diez"], "«Um acht»"),
    tf("Van a ser cien personas.", false, "«Wir sind zehn Leute»"),
    tf("El año pasado Max se durmió antes de las doce.", true, "«schon um elf eingeschlafen»"),
  ]),
};

const T: Record<string, Lesson> = {
  "krankmeldung-a2": thema("palabras para cuando estás enfermo", "🛏️", "Sumar palabras sobre estar en cama.", ["Estas palabras aparecen cuando te quedás en casa."], ["En cama."], [
    w("der Zwieback", "la tostada seca", "🍞", "Der Zwieback schmeckt nach nichts, aber er hilft.", "La tostada seca no tiene gusto a nada, pero ayuda."),
    w("der Kamillentee", "el té de manzanilla", "🌼", "Der Kamillentee ist mein bester Freund im Winter.", "El té de manzanilla es mi mejor amigo en invierno."),
    w("das Halsbonbon", "la pastilla para la garganta", "🍬", "Das Halsbonbon schmeckt wie alte Kirschen.", "La pastilla para la garganta tiene gusto a cerezas viejas."),
  ], [
    cz("Das ___ schmeckt wie alte Kirschen.", "La pastilla para la garganta tiene gusto a cerezas viejas.", ["Halsbonbon", "Halstuch", "Handtuch", "Armband"], "Halsbonbon", "«Hals» + «Bonbon»."),
    cz("Der ___ ist mein bester Freund im Winter.", "El té de manzanilla es mi mejor amigo en invierno.", ["Kamillentee", "Kartoffelsalat", "Regenschirm", "Führerschein"], "Kamillentee", "Una infusión de flores."),
    { kind: "build", es: "La tostada seca no tiene gusto a nada, pero ayuda", answer: "Der Zwieback schmeckt nach nichts, aber er hilft", extra: ["helfen", "nicht", "Das"] },
    { kind: "write", es: "Decí que la pastilla para la garganta tiene gusto a cerezas viejas.", references: ["Das Halsbonbon schmeckt wie alte Kirschen", "Das Halsbonbon schmeckt nach alten Kirschen"] },
    { kind: "dictation", de: "Der Kamillentee ist mein bester Freund im Winter", es: "El té de manzanilla es mi mejor amigo en invierno" },
  ], "El peor menú", "Una hija cuida a su papá", [
    ["m", "Papa", "Ich habe Hunger. Gibt es Pizza?", "Tengo hambre. ¿Hay pizza?"],
    ["f", "Lea", "Nein, es gibt Zwieback und Tee.", "No, hay tostadas secas y té."],
    ["m", "Papa", "Und zum Nachtisch?", "¿Y de postre?"],
    ["f", "Lea", "Ein Halsbonbon.", "Una pastilla para la garganta."],
  ], [
    ch("¿Qué quiere comer el papá?", ["Pizza", "Sopa", "Tostadas", "Torta"], "«Gibt es Pizza?»"),
    ch("¿Qué hay de postre?", ["Una pastilla", "Helado", "Fruta", "Té"], "«Ein Halsbonbon»"),
    tf("Lea le da pizza.", false, "«Nein»"),
  ]),
  "markt-a2": thema("palabras de la feria", "🧺", "Sumar palabras sobre los puestos.", ["Estas palabras aparecen un sábado en la feria."], ["La feria."], [
    w("der Marktstand", "el puesto de feria", "⛺", "Der Marktstand mit den Oliven ist ganz hinten.", "El puesto de las aceitunas está al fondo."),
    w("die Pfirsichkiste", "el cajón de duraznos", "🍑", "Die Pfirsichkiste ist leider schon leer.", "El cajón de duraznos lamentablemente ya está vacío."),
    w("der Honigverkäufer", "el vendedor de miel", "🍯", "Der Honigverkäufer erzählt gern von seinen Bienen.", "Al vendedor de miel le gusta contar de sus abejas."),
  ], [
    cz("Der ___ mit den Oliven ist ganz hinten.", "El puesto de las aceitunas está al fondo.", ["Marktstand", "Strand", "Verband", "Kopfstand"], "Marktstand", "«Markt» + «Stand»."),
    cz("Der ___ erzählt gern von seinen Bienen.", "Al vendedor de miel le gusta contar de sus abejas.", ["Honigverkäufer", "Autoverkäufer", "Busfahrer", "Kinderarzt"], "Honigverkäufer", "«Honig» = miel."),
    { kind: "build", es: "El cajón de duraznos lamentablemente ya está vacío", answer: "Die Pfirsichkiste ist leider schon leer", extra: ["voll", "Der", "sind"] },
    { kind: "write", es: "Decí que el puesto de las aceitunas está al fondo.", references: ["Der Marktstand mit den Oliven ist ganz hinten", "Der Marktstand mit den Oliven ist hinten"] },
    { kind: "dictation", de: "Der Honigverkäufer erzählt gern von seinen Bienen", es: "Al vendedor de miel le gusta contar de sus abejas" },
  ], "Veinte mil empleadas", "Una clienta y el vendedor de miel", [
    ["f", "Mia", "Machen Sie den Honig ganz allein?", "¿Hace la miel usted solo?"],
    ["m", "Herr Neumann", "Nein, ich habe zwanzigtausend Mitarbeiterinnen.", "No, tengo veinte mil empleadas."],
    ["f", "Mia", "Und sind sie nett?", "¿Y son simpáticas?"],
    ["m", "Herr Neumann", "Ja, aber heute war eine böse auf mich.", "Sí, pero hoy una se enojó conmigo."],
  ], [
    ch("¿Quiénes son las empleadas?", ["Las abejas", "Sus hijas", "Las clientas", "Las vecinas"], "«zwanzigtausend Mitarbeiterinnen»"),
    ch("¿Qué le pasó hoy, seguramente?", ["Lo picó una abeja", "Perdió dinero", "Se cayó", "Vendió todo"], "«eine böse auf mich»"),
    tf("Trabaja completamente solo.", false, "«Nein»"),
  ]),
  "joggen-a2": thema("palabras para correr", "🏅", "Sumar palabras sobre carreras.", ["Estas palabras aparecen el día de la carrera."], ["La carrera."], [
    w("die Startnummer", "el número de corredor", "🔢", "Die Startnummer hängt schief auf seinem Rücken.", "El número de corredor le cuelga torcido en la espalda."),
    w("die Ziellinie", "la línea de llegada", "🏁", "Die Ziellinie war näher als gedacht.", "La línea de llegada estaba más cerca de lo pensado."),
    w("der Schnürsenkel", "el cordón", "👟", "Der Schnürsenkel ist beim Laufen aufgegangen.", "El cordón se desató al correr."),
  ], [
    cz("Der ___ ist beim Laufen aufgegangen.", "El cordón se desató al correr.", ["Schnürsenkel", "Regenschirm", "Handschuh", "Schulranzen"], "Schnürsenkel", "Ata el zapato."),
    cz("Die ___ war näher als gedacht.", "La línea de llegada estaba más cerca de lo pensado.", ["Ziellinie", "Buslinie", "Familie", "Batterie"], "Ziellinie", "«Ziel» = meta."),
    { kind: "build", es: "El número de corredor le cuelga torcido en la espalda", answer: "Die Startnummer hängt schief auf seinem Rücken", extra: ["seinen", "hängen", "Bauch"] },
    { kind: "write", es: "Decí que el cordón se desató al correr.", references: ["Der Schnürsenkel ist beim Laufen aufgegangen", "Beim Laufen ist der Schnürsenkel aufgegangen"] },
    { kind: "dictation", de: "Die Ziellinie war näher als gedacht", es: "La línea de llegada estaba más cerca de lo pensado" },
  ], "El último", "Una organizadora y un corredor", [
    ["f", "Frau Aydin", "Bravo! Sie sind über die Ziellinie gelaufen!", "¡Bravo! ¡Cruzó la línea de llegada!"],
    ["m", "Max", "Danke! Wo sind die anderen?", "¡Gracias! ¿Dónde están los demás?"],
    ["f", "Frau Aydin", "Schon zu Hause. Der Lauf war gestern.", "Ya en su casa. La carrera fue ayer."],
    ["m", "Max", "Dann bin ich heute der Erste!", "¡Entonces hoy soy el primero!"],
  ], [
    ch("¿Cuándo fue la carrera?", ["Ayer", "Hoy", "Mañana", "La semana pasada"], "«Der Lauf war gestern»"),
    ch("¿Cómo reacciona Max?", ["Con optimismo", "Llora", "Se enoja", "Se va corriendo"], "«Dann bin ich heute der Erste!»"),
    tf("Los demás todavía están corriendo.", false, "«Schon zu Hause»"),
  ]),
  "silvester-a2": thema("palabras de fin de año", "🎇", "Sumar palabras sobre la fiesta.", ["Estas palabras aparecen el 31 a la noche."], ["Fin de año."], [
    w("die Wunderkerze", "la bengala", "🎇", "Die Wunderkerze brennt nur eine Minute.", "La bengala dura solo un minuto prendida."),
    w("das Raclette", "la raclette", "🧀", "Das Raclette dauert bei uns vier Stunden.", "La raclette en casa dura cuatro horas."),
    w("der Neujahrsspaziergang", "el paseo de Año Nuevo", "🚶", "Der Neujahrsspaziergang beginnt erst um drei Uhr.", "El paseo de Año Nuevo empieza recién a las tres."),
  ], [
    cz("Die ___ brennt nur eine Minute.", "La bengala dura solo un minuto prendida.", ["Wunderkerze", "Geburtstagstorte", "Waschmaschine", "Steckdose"], "Wunderkerze", "«Wunder» + «Kerze»."),
    cz("Das ___ dauert bei uns vier Stunden.", "La raclette en casa dura cuatro horas.", ["Raclette", "Rad", "Regal", "Rezept"], "Raclette", "Queso derretido en la mesa."),
    { kind: "build", es: "El paseo de Año Nuevo empieza recién a las tres", answer: "Der Neujahrsspaziergang beginnt erst um drei Uhr", extra: ["schon", "beginnen", "am"] },
    { kind: "write", es: "Decí que la bengala dura solo un minuto prendida.", references: ["Die Wunderkerze brennt nur eine Minute", "Eine Wunderkerze brennt nur eine Minute"] },
    { kind: "dictation", de: "Das Raclette dauert bei uns vier Stunden", es: "La raclette en casa dura cuatro horas" },
  ], "El paseo", "Un padre despierta a su hija", [
    ["m", "Papa", "Aufstehen! Wir machen unseren Neujahrsspaziergang!", "¡Arriba! ¡Hacemos nuestro paseo de Año Nuevo!"],
    ["f", "Anna", "Papa, es ist mitten in der Nacht.", "Papá, es plena noche."],
    ["m", "Papa", "Nein, es ist zwei Uhr am Nachmittag.", "No, son las dos de la tarde."],
    ["f", "Anna", "Dann nehme ich bitte die Sonnenbrille.", "Entonces dame los anteojos de sol, por favor."],
  ], [
    ch("¿Qué hora es?", ["Las dos de la tarde", "Las dos de la mañana", "Las doce", "Las tres"], "«zwei Uhr am Nachmittag»"),
    ch("¿Cómo está Anna?", ["Con mucho sueño", "Llena de energía", "Enojada", "Con hambre"], "«es ist mitten in der Nacht»"),
    tf("Quieren salir a caminar.", true, "«Neujahrsspaziergang»"),
  ]),
};

const F = {
  "krankmeldung-a2": { prompt: "Escribile un mail a tu jefa: estás enfermo/a. Contá qué tenés, si fuiste al médico, cuándo volvés y quién puede tomar tus tareas.", focus: ["Ich kann heute leider nicht kommen", "Der Arzt hat mich … krankgeschrieben", "Wer kann … übernehmen?"], minSentences: 4 },
  "markt-a2": { prompt: "Contá qué comprás en la feria o en el mercado: cuándo vas, qué llevás, cuánto cuesta y qué cocinás después.", focus: ["Ein Kilo …", "kommen vom …", "Kurz vor Schluss …"], minSentences: 4 },
  "joggen-a2": { prompt: "¿Corrés o hacés otro deporte? Escribí cuándo, cuánto tiempo, cómo te sentís y si preferís solo o con otros.", focus: ["Am Anfang habe ich …", "… macht mehr Spaß als …", "Bei Regen …"], minSentences: 4 },
  "silvester-a2": { prompt: "Contá tu último fin de año: dónde estabas, con quién, qué comieron, qué pasó a la medianoche y qué planes tenías para el año nuevo.", focus: ["Um Mitternacht …", "Wir haben …", "Nächstes Jahr möchte ich …"], minSentences: 4 },
};

export const PACK_LEBEN_70: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
