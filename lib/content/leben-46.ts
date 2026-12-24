// A2: óptica, camping, lavadero, problemas con la computadora.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("optiker-a2", "En la óptica", "👓", "A2", "Explicar que ves mal, elegir anteojos y retirarlos.", [
    lesson("a2-op-brille", "Anteojos nuevos", "Decir qué no ves bien y comparar modelos.", "👓", [
      v("Ich brauche eine neue Brille.", "Necesito anteojos nuevos.", "👓", "Ich brauche eine neue Brille. Meine Brille ist kaputt.", "Necesito anteojos nuevos. Los míos están rotos.", "«die Brille» va en singular: un par de anteojos."),
      v("Ich kann die kleinen Buchstaben nicht lesen.", "No puedo leer las letras chicas.", "🔎", "Ich kann die kleinen Buchstaben nicht lesen. Die großen sehe ich gut.", "No puedo leer las letras chicas. Las grandes las veo bien."),
      v("Wann war Ihr letzter Sehtest?", "¿Cuándo fue su último control de la vista?", "📅", "Wann war Ihr letzter Sehtest? Vor zwei Jahren?", "¿Cuándo fue su último control de la vista? ¿Hace dos años?"),
      v("Welche Brille steht mir besser?", "¿Qué anteojos me quedan mejor?", "🪞", "Welche Brille steht mir besser? Die rote oder die schwarze?", "¿Qué anteojos me quedan mejor? ¿Los rojos o los negros?"),
      v("Die Brille ist ein bisschen zu eng.", "Los anteojos me quedan un poco apretados.", "😣", "Die Brille ist ein bisschen zu eng. Haben Sie eine größere?", "Los anteojos me quedan un poco apretados. ¿Tiene otros más grandes?"),
      v("Wann kann ich die Brille abholen?", "¿Cuándo puedo retirar los anteojos?", "🛍️", "Wann kann ich die Brille abholen? Ich brauche sie bald.", "¿Cuándo puedo retirar los anteojos? Los necesito pronto."),
    ], [
      cz("Ich brauche eine ___ Brille.", "Necesito anteojos nuevos.", ["neue", "neuen", "neues", "neuer"], "neue", "Acusativo femenino con «eine»: -e."),
      cz("Welche Brille steht ___ besser?", "¿Qué anteojos me quedan mejor?", ["mir", "mich", "ich", "mein"], "mir", "«stehen» (quedar bien) + dativo."),
      cz("Die Brille ist ein bisschen zu ___.", "Los anteojos me quedan un poco apretados.", ["eng", "weit", "billig", "kurz"], "eng", "Apretado, angosto."),
      cz("Wann kann ich die Brille ___?", "¿Cuándo puedo retirar los anteojos?", ["abholen", "abgeholt", "hole ab", "abzuholen"], "abholen", "Con «kann», infinitivo al final."),
      { kind: "build", es: "No puedo leer las letras chicas", answer: "Ich kann die kleinen Buchstaben nicht lesen", extra: ["kleine", "liest", "der"] },
      { kind: "write", es: "Decí que necesitás anteojos nuevos.", references: ["Ich brauche eine neue Brille", "Ich brauche dringend eine neue Brille"] },
      { kind: "dictation", de: "Wann war Ihr letzter Sehtest", es: "¿Cuándo fue su último control de la vista?" },
      { kind: "speak", de: "Welche Brille steht mir besser", es: "¿Qué anteojos me quedan mejor?" },
    ], "Frente al espejo", "Una clienta y el óptico", [
      ["f", "Eva", "Guten Tag! Ich brauche eine neue Brille.", "¡Buen día! Necesito anteojos nuevos."],
      ["m", "Herr Roth", "Gern. Wann war Ihr letzter Sehtest?", "Con gusto. ¿Cuándo fue su último control de la vista?"],
      ["f", "Eva", "Vor drei Jahren. Ich kann die kleinen Buchstaben nicht lesen.", "Hace tres años. No puedo leer las letras chicas."],
      ["m", "Herr Roth", "Dann machen wir zuerst einen neuen Test. Danach suchen wir eine Brille aus.", "Entonces primero hacemos un control nuevo. Después elegimos unos anteojos."],
    ], [
      ch("¿Cuándo fue el último control de Eva?", ["Hace tres años", "Hace tres meses", "Hace dos años", "Nunca"], "«Vor drei Jahren»"),
      ch("¿Qué hacen primero?", ["Un control de la vista", "Elegir anteojos", "Pagar", "Arreglar los anteojos"], "«zuerst einen neuen Test»"),
      tf("Eva ve bien las letras chicas.", false, "«Ich kann die kleinen Buchstaben nicht lesen»"),
    ], ["«stehen» también es «quedar bien»: «Die Brille steht dir». La persona va en dativo: mir, dir, Ihnen."], []),
  ], "Sos un/a óptico/a alemán/a. Tratás de usted. Le preguntás al usuario qué no ve bien, le mostrás modelos y le decís cuándo puede retirar los anteojos.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué lo/la puedo ayudar?"),

  unit("camping-a2", "De camping", "⛺", "A2", "Pedir lugar para la carpa y preguntar por las reglas.", [
    lesson("a2-cp-zelt", "Tres noches en carpa", "Reservar un lugar, pedir algo prestado y contar cómo dormiste.", "🏕️", [
      v("Haben Sie noch einen Platz für ein Zelt?", "¿Le queda un lugar para una carpa?", "⛺", "Haben Sie noch einen Platz für ein Zelt? Wir haben nicht reserviert.", "¿Le queda un lugar para una carpa? No reservamos."),
      v("Wir bleiben drei Nächte.", "Nos quedamos tres noches.", "🌙", "Wir bleiben drei Nächte. Am Sonntag fahren wir weiter.", "Nos quedamos tres noches. El domingo seguimos viaje."),
      v("Wo sind die Duschen?", "¿Dónde están las duchas?", "🚿", "Wo sind die Duschen? Kosten sie etwas?", "¿Dónde están las duchas? ¿Cuestan algo?"),
      v("Darf man hier ein Feuer machen?", "¿Acá se puede hacer fuego?", "🔥", "Darf man hier ein Feuer machen? Wir möchten Würste grillen.", "¿Acá se puede hacer fuego? Queremos asar salchichas."),
      v("Können Sie uns einen Hammer leihen?", "¿Nos puede prestar un martillo?", "🔨", "Können Sie uns einen Hammer leihen? Der Boden ist so hart.", "¿Nos puede prestar un martillo? El suelo está muy duro."),
      v("Nachts war es ziemlich kalt im Zelt.", "A la noche hizo bastante frío en la carpa.", "🥶", "Nachts war es ziemlich kalt im Zelt. Ich habe zwei Pullover getragen.", "A la noche hizo bastante frío en la carpa. Tuve puestos dos pulóveres."),
    ], [
      cz("Haben Sie noch einen Platz für ___ Zelt?", "¿Le queda un lugar para una carpa?", ["ein", "einen", "eine", "einem"], "ein", "«für» + acusativo; «das Zelt» → «ein»."),
      cz("Wir bleiben drei ___.", "Nos quedamos tres noches.", ["Nächte", "Nacht", "Nachts", "Nächten"], "Nächte", "Plural: die Nacht → die Nächte."),
      cz("___ man hier ein Feuer machen?", "¿Acá se puede hacer fuego?", ["Darf", "Dürfen", "Muss", "Darfst"], "Darf", "Permiso: «dürfen»; con «man», «darf»."),
      cz("Können Sie uns einen Hammer ___?", "¿Nos puede prestar un martillo?", ["leihen", "leiht", "geliehen", "leihe"], "leihen", "Con «können», infinitivo al final."),
      { kind: "build", es: "A la noche hizo bastante frío en la carpa", answer: "Nachts war es ziemlich kalt im Zelt", extra: ["ist", "warm", "am"] },
      { kind: "write", es: "Preguntá dónde están las duchas.", references: ["Wo sind die Duschen", "Wo sind hier die Duschen"] },
      { kind: "dictation", de: "Haben Sie noch einen Platz für ein Zelt", es: "¿Le queda un lugar para una carpa?" },
      { kind: "speak", de: "Darf man hier ein Feuer machen", es: "¿Acá se puede hacer fuego?" },
    ], "En la recepción del camping", "Un turista y la encargada", [
      ["m", "Tom", "Guten Abend! Haben Sie noch einen Platz für ein Zelt?", "¡Buenas noches! ¿Le queda un lugar para una carpa?"],
      ["f", "Frau Beck", "Ja, am See. Wie lange bleiben Sie?", "Sí, junto al lago. ¿Cuánto se quedan?"],
      ["m", "Tom", "Wir bleiben drei Nächte. Darf man hier ein Feuer machen?", "Nos quedamos tres noches. ¿Acá se puede hacer fuego?"],
      ["f", "Frau Beck", "Nein, leider nicht. Aber Sie können unseren Grill benutzen.", "No, lamentablemente no. Pero pueden usar nuestra parrilla."],
    ], [
      ch("¿Dónde está el lugar libre?", ["Junto al lago", "En el bosque", "Junto a la ruta", "Al lado de las duchas"], "«Ja, am See»"),
      ch("¿Qué pueden usar para cocinar?", ["La parrilla del camping", "Una fogata", "Una cocina a gas", "Nada"], "«Sie können unseren Grill benutzen»"),
      tf("Se quedan una semana.", false, "«Wir bleiben drei Nächte»"),
    ], ["«leihen» sirve para prestar: «Können Sie mir … leihen?». A quién se le presta va en dativo."], []),
  ], "Sos el/la encargado/a de un camping alemán. Tratás de usted. Le ofrecés un lugar al usuario, le explicás precios, duchas y reglas.", "Guten Tag! Haben Sie reserviert?", "¡Buen día! ¿Reservó?"),

  unit("waschsalon-a2", "En el lavadero", "🧺", "A2", "Usar un lavarropas público y resolver un accidente de lavado.", [
    lesson("a2-ws-waschen", "Ropa rosa", "Preguntar cómo funciona la máquina y qué ropa no va al secarropas.", "👕", [
      v("Wie funktioniert diese Waschmaschine?", "¿Cómo funciona este lavarropas?", "❓", "Wie funktioniert diese Waschmaschine? Sie startet nicht.", "¿Cómo funciona este lavarropas? No arranca."),
      v("Sie müssen zuerst Münzen einwerfen.", "Primero tiene que poner monedas.", "🪙", "Sie müssen zuerst Münzen einwerfen. Dann drücken Sie hier.", "Primero tiene que poner monedas. Después aprieta acá."),
      v("Der Pullover darf nicht in den Trockner.", "El pulóver no puede ir al secarropas.", "🧶", "Der Pullover darf nicht in den Trockner. Er wird sonst zu klein.", "El pulóver no puede ir al secarropas. Si no, se achica."),
      v("Wie lange dauert das kurze Programm?", "¿Cuánto dura el programa corto?", "⏱️", "Wie lange dauert das kurze Programm? Ich habe nicht viel Zeit.", "¿Cuánto dura el programa corto? No tengo mucho tiempo."),
      v("Meine weißen Hemden sind jetzt rosa.", "Mis camisas blancas ahora son rosas.", "🌸", "Meine weißen Hemden sind jetzt rosa. Da war eine rote Socke!", "Mis camisas blancas ahora son rosas. ¡Había una media roja!"),
      v("Kann ich hier Waschmittel kaufen?", "¿Acá puedo comprar jabón para la ropa?", "🧴", "Kann ich hier Waschmittel kaufen? Ich habe keins dabei.", "¿Acá puedo comprar jabón para la ropa? No traje."),
    ], [
      cz("Sie müssen zuerst Münzen ___.", "Primero tiene que poner monedas.", ["einwerfen", "einwerfe", "eingeworfen", "wegwerfen"], "einwerfen", "«einwerfen» = meter por la ranura."),
      cz("Der Pullover darf nicht in ___ Trockner.", "El pulóver no puede ir al secarropas.", ["den", "dem", "der", "das"], "den", "Hacia adentro: acusativo."),
      cz("Meine ___ Hemden sind jetzt rosa.", "Mis camisas blancas ahora son rosas.", ["weißen", "weiße", "weißer", "weißes"], "weißen", "Plural después de «meine»: -en."),
      cz("Wie lange ___ das kurze Programm?", "¿Cuánto dura el programa corto?", ["dauert", "dauern", "kostet", "braucht"], "dauert", "Duración: «dauern»."),
      { kind: "build", es: "¿Acá puedo comprar jabón para la ropa?", answer: "Kann ich hier Waschmittel kaufen", extra: ["dort", "kaufe", "kannst"] },
      { kind: "write", es: "Preguntá cómo funciona este lavarropas.", references: ["Wie funktioniert diese Waschmaschine", "Wie funktioniert die Waschmaschine"] },
      { kind: "dictation", de: "Der Pullover darf nicht in den Trockner", es: "El pulóver no puede ir al secarropas" },
      { kind: "speak", de: "Meine weißen Hemden sind jetzt rosa", es: "Mis camisas blancas ahora son rosas" },
    ], "Primera vez en el lavadero", "Un estudiante y una clienta habitual", [
      ["m", "Max", "Entschuldigung, wie funktioniert diese Waschmaschine?", "Disculpe, ¿cómo funciona este lavarropas?"],
      ["f", "Frau Lenz", "Sie müssen zuerst Münzen einwerfen. Vier Euro.", "Primero tiene que poner monedas. Cuatro euros."],
      ["m", "Max", "Danke. Ich wasche alles zusammen, das geht schneller.", "Gracias. Lavo todo junto, es más rápido."],
      ["f", "Frau Lenz", "Auch die rote Socke? Dann sind Ihre Hemden bald rosa!", "¿También la media roja? ¡Entonces sus camisas pronto van a ser rosas!"],
    ], [
      ch("¿Cuánto cuesta el lavado?", ["Cuatro euros", "Un euro", "Seis euros", "Es gratis"], "«Vier Euro»"),
      ch("¿Qué le advierte Frau Lenz?", ["Que la media va a teñir la ropa", "Que la máquina no anda", "Que cierran pronto", "Que falta jabón"], "«Dann sind Ihre Hemden bald rosa!»"),
      tf("Max quiere separar la ropa por colores.", false, "«Ich wasche alles zusammen»"),
    ], ["Con un verbo modal de movimiento se puede omitir el infinitivo: «Der Pullover darf nicht in den Trockner» (gehen)."], []),
  ], "Sos una persona alemana que usa seguido el lavadero. Tratás de usted. Le explicás al usuario cómo funcionan las máquinas y le das consejos sobre la ropa.", "Hallo! Sind Sie zum ersten Mal hier?", "¡Hola! ¿Es la primera vez que viene?"),

  unit("computer-a2", "La computadora no anda", "💻", "A2", "Describir un problema técnico y seguir instrucciones simples.", [
    lesson("a2-co-problem", "¿Ya la reinició?", "Contarle a soporte qué pasa y entender qué hacer.", "🖱️", [
      v("Mein Computer ist sehr langsam.", "Mi computadora está muy lenta.", "🐌", "Mein Computer ist sehr langsam. Er ist acht Jahre alt.", "Mi computadora está muy lenta. Tiene ocho años."),
      v("Der Bildschirm bleibt schwarz.", "La pantalla queda negra.", "⬛", "Der Bildschirm bleibt schwarz. Ich höre aber ein Geräusch.", "La pantalla queda negra. Pero escucho un ruido."),
      v("Haben Sie den Computer neu gestartet?", "¿Reinició la computadora?", "🔄", "Haben Sie den Computer neu gestartet? Das hilft oft.", "¿Reinició la computadora? Muchas veces ayuda."),
      v("Ich habe mein Passwort vergessen.", "Me olvidé la contraseña.", "🔑", "Ich habe mein Passwort vergessen. Was soll ich jetzt tun?", "Me olvidé la contraseña. ¿Qué hago ahora?"),
      v("Ich kann die Datei nicht öffnen.", "No puedo abrir el archivo.", "📄", "Ich kann die Datei nicht öffnen. Können Sie sie noch einmal schicken?", "No puedo abrir el archivo. ¿Lo puede mandar otra vez?"),
      v("Sie sollten Ihre Fotos regelmäßig speichern.", "Debería guardar sus fotos con regularidad.", "💾", "Sie sollten Ihre Fotos regelmäßig speichern. Sonst sind sie vielleicht weg.", "Debería guardar sus fotos con regularidad. Si no, quizás se pierdan."),
    ], [
      cz("Haben Sie den Computer neu ___?", "¿Reinició la computadora?", ["gestartet", "starten", "startet", "gestarten"], "gestartet", "Perfekt regular: ge-…-t."),
      cz("Der Bildschirm ___ schwarz.", "La pantalla queda negra.", ["bleibt", "bleiben", "macht", "geht"], "bleibt", "«bleiben» = quedar, permanecer."),
      cz("Ich kann ___ Datei nicht öffnen.", "No puedo abrir el archivo.", ["die", "den", "der", "das"], "die", "«die Datei», acusativo femenino."),
      cz("Sie ___ Ihre Fotos regelmäßig speichern.", "Debería guardar sus fotos con regularidad.", ["sollten", "sollte", "solltest", "gesollt"], "sollten", "Consejo formal: «Sie sollten»."),
      { kind: "build", es: "Mi computadora está muy lenta", answer: "Mein Computer ist sehr langsam", extra: ["Meine", "schnell", "sind"] },
      { kind: "write", es: "Decí que te olvidaste la contraseña.", references: ["Ich habe mein Passwort vergessen", "Ich habe das Passwort vergessen"] },
      { kind: "dictation", de: "Der Bildschirm bleibt schwarz", es: "La pantalla queda negra" },
      { kind: "speak", de: "Ich kann die Datei nicht öffnen", es: "No puedo abrir el archivo" },
    ], "Llamada a soporte", "Una empleada y el técnico", [
      ["f", "Lea", "Hallo, hier ist Lea aus dem zweiten Stock. Der Bildschirm bleibt schwarz.", "Hola, habla Lea, del segundo piso. La pantalla queda negra."],
      ["m", "Jan", "Hast du den Computer neu gestartet?", "¿Reiniciaste la computadora?"],
      ["f", "Lea", "Ja, schon dreimal.", "Sí, ya tres veces."],
      ["m", "Jan", "Ist der Stecker in der Steckdose?", "¿El enchufe está conectado?"],
      ["f", "Lea", "Oh. Jetzt funktioniert alles. Danke!", "Uy. Ahora anda todo. ¡Gracias!"],
    ], [
      ch("¿Cuál era el problema?", ["No estaba enchufada", "Un virus", "La contraseña", "La pantalla rota"], "«Ist der Stecker in der Steckdose?» – «Oh»"),
      ch("¿Cuántas veces la reinició?", ["Tres", "Una", "Dos", "Ninguna"], "«schon dreimal»"),
      tf("Al final la computadora funciona.", true, "«Jetzt funktioniert alles»"),
    ], ["Para dar consejos con cortesía: «Sie sollten …» o «Du solltest …» + infinitivo al final."], []),
  ], "Sos técnico/a de soporte en Alemania. Tratás de usted. Le preguntás al usuario qué problema tiene, qué ya probó y le das instrucciones cortas, una por vez.", "Technik, guten Tag! Was ist das Problem?", "Soporte técnico, ¡buen día! ¿Cuál es el problema?"),
];

const R: Record<string, Lesson> = {
  "optiker-a2": reading("Die Brille im Kühlschrank", "Leer sobre alguien que busca sus anteojos.", [], [], "Oma sucht ihre Brille",
    ["Oma kann die kleinen Buchstaben in der Zeitung nicht lesen. Sie braucht ihre Brille, aber die Brille ist weg. Sie sucht im Bad, im Bett und unter dem Sofa. Dann sagt sie: «Ich brauche eine neue Brille.» Max geht mit ihr zum Optiker.", "Dort probiert sie fünf Brillen an. Eine ist ein bisschen zu eng, die andere ist zu teuer. Am Ende nimmt sie eine rote. Die kann sie am Freitag abholen. Zu Hause möchte Oma Milch in den Kaffee geben. Sie öffnet den Kühlschrank. Neben der Milch liegt ihre alte Brille."],
    ["La abuela no puede leer las letras chicas del diario. Necesita sus anteojos, pero desaparecieron. Los busca en el baño, en la cama y debajo del sofá. Entonces dice: «Necesito anteojos nuevos». Max va con ella a la óptica.", "Ahí se prueba cinco pares. Uno le queda un poco apretado, el otro es demasiado caro. Al final se lleva unos rojos. Los puede retirar el viernes. En casa, la abuela quiere ponerle leche al café. Abre la heladera. Al lado de la leche están sus anteojos viejos."],
    [ch("¿Qué quería leer la abuela?", ["El diario", "Un libro", "Una carta", "Una receta"], "«in der Zeitung»"),
     ch("¿Qué anteojos elige?", ["Los rojos", "Los más caros", "Los apretados", "Los negros"], "«nimmt sie eine rote»"),
     ch("¿Dónde estaban los viejos?", ["En la heladera", "Debajo del sofá", "En el baño", "En la óptica"], "«Neben der Milch liegt ihre alte Brille»"),
     tf("La abuela va sola a la óptica.", false, "«Max geht mit ihr»"),
     tf("Se prueba cinco pares.", true, "«fünf Brillen»"),
     tf("Puede llevarse los nuevos el mismo día.", false, "«am Freitag abholen»")]),
  "camping-a2": reading("Eine Nacht im Regen", "Leer sobre una noche de camping.", [], [], "Das neue Zelt",
    ["Tom und Eva haben ein neues Zelt gekauft und sind an einen See gefahren. Auf dem Campingplatz hatten sie Glück: Es gab noch einen Platz für ein Zelt. Tom hat die Anleitung nicht gelesen. «Das ist ganz einfach», hat er gesagt.", "Nach zwei Stunden stand das Zelt. In der Nacht hat es stark geregnet, und um drei Uhr ist das Zelt umgefallen. Alles war nass. Sie haben im Auto geschlafen. Am Morgen hat eine Nachbarin ihnen Kaffee gebracht und den Aufbau gezeigt. «Wir bleiben noch zwei Nächte», hat Eva gesagt, «aber heute liest du die Anleitung!»"],
    ["Tom y Eva compraron una carpa nueva y viajaron a un lago. En el camping tuvieron suerte: todavía había un lugar para una carpa. Tom no leyó las instrucciones. «Es muy fácil», dijo.", "Después de dos horas, la carpa estaba armada. A la noche llovió fuerte, y a las tres la carpa se cayó. Todo estaba mojado. Durmieron en el auto. A la mañana, una vecina les llevó café y les mostró cómo se arma. «Nos quedamos dos noches más», dijo Eva, «¡pero hoy leés las instrucciones!»."],
    [ch("¿Qué no hizo Tom?", ["Leer las instrucciones", "Reservar el hotel", "Comprar la carpa", "Manejar"], "«Tom hat die Anleitung nicht gelesen»"),
     ch("¿Qué pasó a las tres?", ["Se cayó la carpa", "Paró de llover", "Llegó la vecina", "Se fueron a casa"], "«ist das Zelt umgefallen»"),
     ch("¿Dónde durmieron?", ["En el auto", "En la carpa", "En un hotel", "En lo de la vecina"], "«im Auto geschlafen»"),
     tf("Armaron la carpa en diez minutos.", false, "«Nach zwei Stunden»"),
     tf("La vecina los ayudó.", true, "«hat eine Nachbarin ihnen Kaffee gebracht»"),
     tf("Eva quiere volver a casa enseguida.", false, "«Wir bleiben noch zwei Nächte»")]),
  "waschsalon-a2": reading("Rosa ist modern", "Leer sobre un accidente de lavado.", [], [], "Max und die Hemden",
    ["Die Waschmaschine von Max ist kaputt. Am Samstag geht er zum ersten Mal in einen Waschsalon. Er versteht die Maschine nicht, aber eine Frau hilft ihm: «Sie müssen zuerst Münzen einwerfen.» Max wäscht alles zusammen, weil das billiger ist.", "Nach vierzig Minuten holt er die Wäsche heraus. Seine weißen Hemden sind jetzt rosa! In der Maschine liegt eine rote Socke. Am Montag hat Max keine anderen Hemden und geht in Rosa ins Büro. Seine Chefin sieht ihn an und lächelt: «Die Farbe steht Ihnen sehr gut!» Seitdem kauft Max rosa Hemden."],
    ["El lavarropas de Max está roto. El sábado va por primera vez a un lavadero. No entiende la máquina, pero una mujer lo ayuda: «Primero tiene que poner monedas». Max lava todo junto, porque es más barato.", "Después de cuarenta minutos saca la ropa. ¡Sus camisas blancas ahora son rosas! En la máquina hay una media roja. El lunes, Max no tiene otras camisas y va de rosa a la oficina. Su jefa lo mira y sonríe: «¡Ese color le queda muy bien!». Desde entonces, Max compra camisas rosas."],
    [ch("¿Por qué va Max al lavadero?", ["Se le rompió el lavarropas", "Está de viaje", "Es gratis", "Trabaja ahí"], "«Die Waschmaschine von Max ist kaputt»"),
     ch("¿Por qué lava todo junto?", ["Porque es más barato", "Porque tiene poca ropa", "Porque se lo dijo la mujer", "Porque no sabe leer la etiqueta"], "«weil das billiger ist»"),
     ch("¿Qué dice la jefa?", ["Que el color le queda bien", "Que se cambie", "Que llegó tarde", "Que compre otra camisa"], "«Die Farbe steht Ihnen sehr gut!»"),
     tf("Max va seguido al lavadero.", false, "«zum ersten Mal»"),
     tf("La culpa fue de una media roja.", true, "«eine rote Socke»"),
     tf("Max tira las camisas rosas.", false, "«Seitdem kauft Max rosa Hemden»")]),
  "computer-a2": reading("Das beste Passwort", "Leer sobre una contraseña demasiado segura.", [], [], "Herr Neumann und das Passwort",
    ["Herr Neumann hat einen neuen Computer. Sein Enkel hat ihm gesagt: «Du brauchst ein sicheres Passwort.» Also hat Herr Neumann ein sehr langes Passwort gewählt. Er war stolz. Am nächsten Morgen konnte er den Computer nicht mehr öffnen. Er hatte das Passwort vergessen.", "Er hat den Computer neu gestartet, aber das hat nicht geholfen. Dann hat er seinen Enkel angerufen. «Hast du das Passwort aufgeschrieben?», hat der Enkel gefragt. «Natürlich», hat Herr Neumann geantwortet. «Wo?» – «In einer Datei auf dem Computer.»"],
    ["El señor Neumann tiene una computadora nueva. Su nieto le dijo: «Necesitás una contraseña segura». Así que el señor Neumann eligió una contraseña muy larga. Estaba orgulloso. A la mañana siguiente ya no podía abrir la computadora. Se había olvidado la contraseña.", "Reinició la computadora, pero no ayudó. Entonces llamó a su nieto. «¿Anotaste la contraseña?», preguntó el nieto. «Por supuesto», contestó el señor Neumann. «¿Dónde?» «En un archivo en la computadora»."],
    [ch("¿Qué le aconsejó el nieto?", ["Una contraseña segura", "Una computadora nueva", "Apagar todo", "Hacer un curso"], "«Du brauchst ein sicheres Passwort»"),
     ch("¿Qué hizo primero al no poder entrar?", ["Reinició la computadora", "Llamó al nieto", "Fue a un negocio", "Compró otra"], "«Er hat den Computer neu gestartet»"),
     ch("¿Dónde anotó la contraseña?", ["En la misma computadora", "En un papel", "En el celular", "En un cuaderno"], "«In einer Datei auf dem Computer»"),
     tf("La contraseña era corta.", false, "«ein sehr langes Passwort»"),
     tf("Reiniciar resolvió el problema.", false, "«das hat nicht geholfen»"),
     tf("El señor Neumann habló con su nieto.", true, "«hat er seinen Enkel angerufen»")]),
};

const P: Record<string, Lesson> = {
  "optiker-a2": practice("óptica", "Repasar la óptica con situaciones nuevas.", [
    pcz("Diese Jacke steht ___ sehr gut, Herr Said!", "¡Esta campera le queda muy bien, señor Said!", ["Ihnen", "Sie", "Ihr", "Ihren"], "Ihnen", "«stehen» + dativo formal."),
    pcz("Ich möchte die ___ Brille anprobieren.", "Quiero probarme los anteojos negros.", ["schwarze", "schwarzen", "schwarzes", "schwarzer"], "schwarze", "Acusativo femenino con «die»: -e."),
    pcz("Sie können die Brille am Freitag ___.", "Puede retirar los anteojos el viernes.", ["abholen", "abgeholt", "holen ab", "abzuholen"], "abholen", "Infinitivo al final."),
    qz("¿Qué pregunta el óptico para saber si hace falta otro control?", ["Wann war Ihr letzter Sehtest?", "Wie viel kostet die Brille?", "Wo ist die Brille?", "Welche Farbe mögen Sie?"], "Wann war Ihr letzter Sehtest?", "Pregunta por la fecha."),
    { kind: "build", es: "¿Cuándo puedo retirar los anteojos?", answer: "Wann kann ich die Brille abholen", extra: ["Wo", "abgeholt", "der"] },
    { kind: "write", es: "Preguntá qué anteojos te quedan mejor.", references: ["Welche Brille steht mir besser", "Welche Brille steht mir am besten"] },
    { kind: "dictation", de: "Die Brille ist ein bisschen zu eng", es: "Los anteojos me quedan un poco apretados" },
    { kind: "speak", de: "Ich kann die kleinen Buchstaben nicht lesen", es: "No puedo leer las letras chicas" },
  ], "¿Rojos o negros?", "Dos amigos en la óptica", [
    ["m", "Jan", "Welche Brille steht mir besser, die runde oder die schwarze?", "¿Qué anteojos me quedan mejor, los redondos o los negros?"],
    ["f", "Lea", "Die schwarze. Mit der runden siehst du aus wie mein Opa.", "Los negros. Con los redondos parecés mi abuelo."],
    ["m", "Jan", "Aber die schwarze ist ein bisschen zu eng.", "Pero los negros me quedan un poco apretados."],
    ["f", "Lea", "Frag doch, ob es sie größer gibt.", "Preguntá si los hay más grandes."],
  ], [
    ch("¿Cuáles prefiere Lea?", ["Los negros", "Los redondos", "Los rojos", "Ninguno"], "«Die schwarze»"),
    ch("¿Qué problema tienen los negros?", ["Le quedan apretados", "Son caros", "Son feos", "Están rotos"], "«ein bisschen zu eng»"),
    tf("A Lea le encantan los redondos.", false, "«siehst du aus wie mein Opa»"),
  ]),
  "camping-a2": practice("camping", "Repasar el camping con situaciones nuevas.", [
    pcz("Hunde ___ hier nicht ins Wasser.", "Acá los perros no pueden entrar al agua.", ["dürfen", "darf", "müssen", "dürft"], "dürfen", "Plural: «dürfen»."),
    pcz("Kannst du ___ deine Lampe leihen?", "¿Me podés prestar tu lámpara?", ["mir", "mich", "ich", "mein"], "mir", "A quién: dativo."),
    pcz("Wir haben einen Platz für ___ Wohnwagen.", "Tenemos lugar para una casa rodante.", ["einen", "ein", "einem", "eine"], "einen", "«für» + acusativo; «der Wohnwagen»."),
    qz("Querés asar salchichas. ¿Qué preguntás primero?", ["Darf man hier ein Feuer machen?", "Wo sind die Duschen?", "Wie lange bleiben Sie?", "Ist das Wasser kalt?"], "Darf man hier ein Feuer machen?", "Pedís permiso."),
    { kind: "build", es: "¿Nos puede prestar un martillo?", answer: "Können Sie uns einen Hammer leihen", extra: ["wir", "ein", "leiht"] },
    { kind: "write", es: "Decí que se quedan tres noches.", references: ["Wir bleiben drei Nächte", "Wir bleiben hier drei Nächte"] },
    { kind: "dictation", de: "Nachts war es ziemlich kalt im Zelt", es: "A la noche hizo bastante frío en la carpa" },
    { kind: "speak", de: "Haben Sie noch einen Platz für ein Zelt", es: "¿Le queda un lugar para una carpa?" },
  ], "Vecinos de carpa", "Dos campistas a la mañana", [
    ["f", "Eva", "Guten Morgen! Haben Sie gut geschlafen?", "¡Buen día! ¿Durmió bien?"],
    ["m", "Herr Said", "Nicht so gut. Nachts war es ziemlich kalt im Zelt.", "No tan bien. A la noche hizo bastante frío en la carpa."],
    ["f", "Eva", "Ich habe eine Decke zu viel. Möchten Sie sie haben?", "Tengo una manta de más. ¿La quiere?"],
    ["m", "Herr Said", "Sehr gern! Und ich habe Kaffee zu viel.", "¡Con mucho gusto! Y yo tengo café de más."],
  ], [
    ch("¿Cómo durmió Herr Said?", ["Con frío", "Muy bien", "En el auto", "Con ruido"], "«Nachts war es ziemlich kalt»"),
    ch("¿Qué le ofrece Eva?", ["Una manta", "Un café", "Una carpa", "Un pulóver"], "«Ich habe eine Decke zu viel»"),
    tf("Herr Said le ofrece café.", true, "«ich habe Kaffee zu viel»"),
  ]),
  "waschsalon-a2": practice("lavadero", "Repasar el lavadero con situaciones nuevas.", [
    pcz("Bitte legen Sie die Wäsche in ___ Korb.", "Por favor, ponga la ropa en el canasto.", ["den", "dem", "der", "das"], "den", "«legen in» + acusativo: movimiento."),
    pcz("Meine ___ Socken sind weg.", "Mis medias negras desaparecieron.", ["schwarzen", "schwarze", "schwarzer", "schwarzes"], "schwarzen", "Plural con posesivo: -en."),
    pcz("Das lange Programm ___ zwei Stunden.", "El programa largo dura dos horas.", ["dauert", "dauern", "braucht", "kostet"], "dauert", "Duración."),
    qz("¿Qué significa «Der Pullover darf nicht in den Trockner»?", ["No hay que ponerlo en el secarropas", "No está seco", "No entra en la valija", "No hace falta lavarlo"], "No hay que ponerlo en el secarropas", "«nicht dürfen» = prohibido."),
    { kind: "build", es: "¿Cuánto dura el programa corto?", answer: "Wie lange dauert das kurze Programm", extra: ["viel", "der", "dauern"] },
    { kind: "write", es: "Preguntá si acá podés comprar jabón para la ropa.", references: ["Kann ich hier Waschmittel kaufen", "Kann man hier Waschmittel kaufen"] },
    { kind: "dictation", de: "Sie müssen zuerst Münzen einwerfen", es: "Primero tiene que poner monedas" },
    { kind: "speak", de: "Wie funktioniert diese Waschmaschine", es: "¿Cómo funciona este lavarropas?" },
  ], "Un pulóver chiquito", "Una pareja en casa", [
    ["f", "Lea", "Tom, wo ist mein blauer Pullover?", "Tom, ¿dónde está mi pulóver azul?"],
    ["m", "Tom", "Im Trockner. Ich wollte dir helfen.", "En el secarropas. Te quería ayudar."],
    ["f", "Lea", "Der Pullover darf nicht in den Trockner! Er wird zu klein.", "¡El pulóver no puede ir al secarropas! Se achica."],
    ["m", "Tom", "Oh. Aber er passt jetzt perfekt unserem Hund!", "Uy. ¡Pero ahora le queda perfecto a nuestro perro!"],
  ], [
    ch("¿Dónde estaba el pulóver?", ["En el secarropas", "En el armario", "En el lavadero", "En la valija"], "«Im Trockner»"),
    ch("¿Qué le pasó?", ["Se achicó", "Se puso rosa", "Se perdió", "Se rompió"], "«Er wird zu klein»"),
    tf("Tom lo hizo a propósito para molestar.", false, "«Ich wollte dir helfen»"),
  ]),
  "computer-a2": practice("computadora", "Repasar problemas técnicos con situaciones nuevas.", [
    pcz("Hast du die Fotos schon ___?", "¿Ya guardaste las fotos?", ["gespeichert", "speichern", "speichert", "gespeichern"], "gespeichert", "Perfekt regular: ge-…-t."),
    pcz("Du ___ ein neues Passwort wählen.", "Deberías elegir una contraseña nueva.", ["solltest", "sollten", "sollte", "sollt"], "solltest", "Consejo con «du»."),
    pcz("Das Handy ist kaputt, das Bild ___ schwarz.", "El celular está roto, la imagen queda negra.", ["bleibt", "bleiben", "macht", "steht"], "bleibt", "Permanece así."),
    qz("El técnico pregunta: «Haben Sie den Computer neu gestartet?» ¿Qué quiere saber?", ["Si lo apagaste y prendiste de nuevo", "Si compraste uno nuevo", "Si lo limpiaste", "Si cambiaste la contraseña"], "Si lo apagaste y prendiste de nuevo", "«neu starten» = reiniciar."),
    { kind: "build", es: "¿Reinició la computadora?", answer: "Haben Sie den Computer neu gestartet", extra: ["Sind", "starten", "der"] },
    { kind: "write", es: "Decí que no podés abrir el archivo.", references: ["Ich kann die Datei nicht öffnen", "Ich kann diese Datei nicht öffnen"] },
    { kind: "dictation", de: "Ich habe mein Passwort vergessen", es: "Me olvidé la contraseña" },
    { kind: "speak", de: "Mein Computer ist sehr langsam", es: "Mi computadora está muy lenta" },
  ], "En el negocio de reparaciones", "Un cliente y la técnica", [
    ["m", "Herr Neumann", "Mein Computer ist sehr langsam. Können Sie ihn reparieren?", "Mi computadora está muy lenta. ¿La puede arreglar?"],
    ["f", "Frau Aydin", "Ich sehe hier zwanzigtausend Fotos von einer Katze.", "Veo acá veinte mil fotos de un gato."],
    ["m", "Herr Neumann", "Das ist Mimi. Bitte nichts löschen!", "Es Mimi. ¡Por favor, no borre nada!"],
    ["f", "Frau Aydin", "Keine Sorge. Aber Sie sollten Ihre Fotos regelmäßig auf einem USB-Stick speichern.", "No se preocupe. Pero debería guardar sus fotos con regularidad en un pendrive."],
  ], [
    ch("¿Por qué anda lenta la computadora?", ["Tiene muchísimas fotos", "Es muy vieja", "Tiene un virus", "Se cayó"], "«zwanzigtausend Fotos»"),
    ch("¿Qué le recomienda la técnica?", ["Guardar las fotos en un pendrive", "Borrar todo", "Comprar otra", "No sacar más fotos"], "«auf einem USB-Stick speichern»"),
    tf("Herr Neumann quiere borrar las fotos.", false, "«Bitte nichts löschen!»"),
  ]),
};

const L: Record<string, Lesson> = {
  "optiker-a2": listening("una compra en la óptica", "Seguir una conversación larga en la óptica.", "En la óptica", "Una óptica y un cliente", [
    ["f", "Frau Lenz", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué lo puedo ayudar?"],
    ["m", "Herr Roth", "Ich brauche eine neue Brille. Ich sehe abends im Auto schlecht.", "Necesito anteojos nuevos. A la noche veo mal en el auto."],
    ["f", "Frau Lenz", "Wann war Ihr letzter Sehtest?", "¿Cuándo fue su último control de la vista?"],
    ["m", "Herr Roth", "Vor fünf Jahren, glaube ich.", "Hace cinco años, creo."],
    ["f", "Frau Lenz", "Das ist lange her. Lesen Sie bitte diese Buchstaben.", "Hace mucho. Lea estas letras, por favor."],
    ["m", "Herr Roth", "A, F, K … Die kleinen Buchstaben kann ich nicht lesen.", "A, F, K… Las letras chicas no las puedo leer."],
    ["f", "Frau Lenz", "Gut, Sie brauchen stärkere Gläser. Welche Brille gefällt Ihnen?", "Bien, necesita cristales más fuertes. ¿Qué anteojos le gustan?"],
    ["m", "Herr Roth", "Die braune. Was kostet sie?", "Los marrones. ¿Cuánto cuestan?"],
    ["f", "Frau Lenz", "Hundertfünfzig Euro mit Gläsern.", "Ciento cincuenta euros con cristales."],
    ["m", "Herr Roth", "Gut. Wann kann ich die Brille abholen?", "Bien. ¿Cuándo puedo retirar los anteojos?"],
    ["f", "Frau Lenz", "Nächsten Mittwoch. Fahren Sie bis dahin abends lieber nicht Auto!", "El miércoles que viene. ¡Hasta entonces, mejor no maneje de noche!"],
    ["m", "Herr Roth", "Kein Problem, meine Frau fährt.", "No hay problema, maneja mi mujer."],
  ], [
    ch("¿Cuándo ve mal Herr Roth?", ["De noche en el auto", "Cuando lee", "A la mañana", "En el trabajo"], "«abends im Auto»"),
    ch("¿Hace cuánto fue su último control?", ["Cinco años", "Dos años", "Un año", "Cinco meses"], "«Vor fünf Jahren»"),
    ch("¿Cuánto cuestan los anteojos?", ["150 euros", "115 euros", "50 euros", "100 euros"], "«Hundertfünfzig Euro»"),
    ch("¿Cuándo los puede retirar?", ["El miércoles que viene", "Mañana", "El viernes", "En un mes"], "«Nächsten Mittwoch»"),
    tf("Elige los anteojos marrones.", true, "«Die braune»"),
    tf("Hasta el miércoles va a manejar de noche.", false, "«meine Frau fährt»"),
  ]),
  "camping-a2": listening("la llegada a un camping", "Seguir una conversación larga en la recepción de un camping.", "En la recepción", "La encargada y un turista", [
    ["m", "Pablo", "Guten Abend! Haben Sie noch einen Platz für ein Zelt?", "¡Buenas noches! ¿Le queda un lugar para una carpa?"],
    ["f", "Frau Beck", "Ja, aber nur noch neben dem Spielplatz.", "Sí, pero solo al lado de los juegos."],
    ["m", "Pablo", "Ist das laut?", "¿Es ruidoso?"],
    ["f", "Frau Beck", "Morgens ein bisschen. Dafür kostet es nur zwölf Euro pro Nacht.", "A la mañana un poco. A cambio, cuesta solo doce euros por noche."],
    ["m", "Pablo", "Gut, wir bleiben drei Nächte. Wo sind die Duschen?", "Bien, nos quedamos tres noches. ¿Dónde están las duchas?"],
    ["f", "Frau Beck", "Hinter dem Restaurant. Eine Dusche kostet fünfzig Cent.", "Detrás del restaurante. Una ducha cuesta cincuenta centavos."],
    ["m", "Pablo", "Darf man hier ein Feuer machen?", "¿Acá se puede hacer fuego?"],
    ["f", "Frau Beck", "Nein, es ist zu trocken. Aber am See gibt es einen Grill.", "No, está demasiado seco. Pero en el lago hay una parrilla."],
    ["m", "Pablo", "Super. Können Sie uns einen Hammer leihen?", "Genial. ¿Nos puede prestar un martillo?"],
    ["f", "Frau Beck", "Hier, bitte. Ab zehn Uhr abends ist es bei uns ruhig.", "Acá tiene. Desde las diez de la noche hay silencio."],
    ["m", "Pablo", "Und wann gibt es Frühstück?", "¿Y cuándo hay desayuno?"],
    ["f", "Frau Beck", "Um acht kommt ein Mann mit frischen Brötchen.", "A las ocho viene un hombre con pancitos frescos."],
  ], [
    ch("¿Dónde queda el lugar?", ["Al lado de los juegos", "Junto al lago", "Detrás del restaurante", "En el bosque"], "«neben dem Spielplatz»"),
    ch("¿Cuánto cuesta por noche?", ["Doce euros", "Dos euros", "Veinte euros", "Cincuenta euros"], "«zwölf Euro pro Nacht»"),
    ch("¿Por qué no se puede hacer fuego?", ["Está muy seco", "Llueve", "Hay niños", "Es de noche"], "«es ist zu trocken»"),
    ch("¿Quién trae pancitos?", ["Un hombre, a las ocho", "La encargada, a las siete", "El restaurante, a las diez", "Nadie"], "«Um acht kommt ein Mann»"),
    tf("Las duchas son gratis.", false, "«fünfzig Cent»"),
    tf("Desde las diez hay que hacer silencio.", true, "«Ab zehn Uhr abends ist es bei uns ruhig»"),
  ]),
  "waschsalon-a2": listening("una tarde en el lavadero", "Seguir una conversación larga en un lavadero.", "En el lavadero", "Dos clientes", [
    ["m", "Jan", "Entschuldigung, wie funktioniert diese Waschmaschine?", "Disculpe, ¿cómo funciona este lavarropas?"],
    ["f", "Eva", "Sie müssen zuerst Münzen einwerfen. Drei Euro.", "Primero tiene que poner monedas. Tres euros."],
    ["m", "Jan", "Ich habe nur einen Schein.", "Solo tengo un billete."],
    ["f", "Eva", "Dort hinten können Sie wechseln.", "Allá atrás puede cambiar."],
    ["m", "Jan", "Danke. Und kann ich hier Waschmittel kaufen?", "Gracias. ¿Y acá puedo comprar jabón para la ropa?"],
    ["f", "Eva", "Ja, aber nehmen Sie etwas von mir. Ich habe genug.", "Sí, pero use un poco del mío. Tengo suficiente."],
    ["m", "Jan", "Sehr nett! Wie lange dauert das kurze Programm?", "¡Muy amable! ¿Cuánto dura el programa corto?"],
    ["f", "Eva", "Dreißig Minuten. Ist das Ihr Pullover? Der darf nicht in den Trockner.", "Treinta minutos. ¿Ese es su pulóver? No puede ir al secarropas."],
    ["m", "Jan", "Gut, dass Sie das sagen. Lesen Sie immer hier?", "Qué bueno que me lo dice. ¿Siempre lee acá?"],
    ["f", "Eva", "Ja, jeden Samstag. Zu Hause habe ich keine Ruhe.", "Sí, todos los sábados. En casa no tengo tranquilidad."],
    ["m", "Jan", "Darf ich Sie zu einem Kaffee einladen? Wir haben dreißig Minuten.", "¿La puedo invitar a un café? Tenemos treinta minutos."],
    ["f", "Eva", "Gern. Aber nehmen Sie zuerst die rote Socke aus der Maschine!", "Con gusto. ¡Pero primero saque la media roja de la máquina!"],
  ], [
    ch("¿Cuánto cuesta el lavado?", ["Tres euros", "Trece euros", "Dos euros", "Treinta euros"], "«Drei Euro»"),
    ch("¿Qué le regala Eva?", ["Un poco de jabón", "Monedas", "Un café", "Un libro"], "«nehmen Sie etwas von mir»"),
    ch("¿Cuánto dura el programa corto?", ["30 minutos", "13 minutos", "40 minutos", "Una hora"], "«Dreißig Minuten»"),
    ch("¿Por qué va Eva al lavadero a leer?", ["En casa no tiene tranquilidad", "No tiene libros", "Trabaja ahí", "Le gusta el café"], "«Zu Hause habe ich keine Ruhe»"),
    tf("Jan tiene monedas.", false, "«Ich habe nur einen Schein»"),
    tf("Eva acepta el café.", true, "«Gern»"),
  ]),
  "computer-a2": listening("una llamada al soporte técnico", "Seguir una llamada larga con instrucciones.", "Por teléfono", "Una clienta y un técnico", [
    ["m", "Herr Said", "Technik, guten Tag! Was ist das Problem?", "Soporte técnico, ¡buen día! ¿Cuál es el problema?"],
    ["f", "Frau Beck", "Mein Computer ist sehr langsam. Und jetzt geht gar nichts mehr.", "Mi computadora está muy lenta. Y ahora ya no anda nada."],
    ["m", "Herr Said", "Was sehen Sie auf dem Bildschirm?", "¿Qué ve en la pantalla?"],
    ["f", "Frau Beck", "Nichts. Der Bildschirm bleibt schwarz.", "Nada. La pantalla queda negra."],
    ["m", "Herr Said", "Haben Sie den Computer neu gestartet?", "¿Reinició la computadora?"],
    ["f", "Frau Beck", "Nein. Wie macht man das?", "No. ¿Cómo se hace?"],
    ["m", "Herr Said", "Drücken Sie zehn Sekunden auf den großen Knopf.", "Apriete el botón grande durante diez segundos."],
    ["f", "Frau Beck", "Gut. Jetzt soll ich mein Passwort eingeben.", "Bien. Ahora me pide que ponga la contraseña."],
    ["m", "Herr Said", "Sehr gut! Dann funktioniert er wieder.", "¡Muy bien! Entonces ya funciona de nuevo."],
    ["f", "Frau Beck", "Moment. Ich habe mein Passwort vergessen.", "Un momento. Me olvidé la contraseña."],
    ["m", "Herr Said", "Ich schicke Ihnen ein neues. Haben Sie Ihr Handy da?", "Le mando una nueva. ¿Tiene el celular ahí?"],
    ["f", "Frau Beck", "Ja, wir telefonieren doch gerade damit!", "¡Sí, si justo estamos hablando por ahí!"],
  ], [
    ch("¿Qué ve Frau Beck en la pantalla?", ["Nada", "Un mensaje", "Fotos", "Un número"], "«Der Bildschirm bleibt schwarz»"),
    ch("¿Cuánto tiene que apretar el botón?", ["Diez segundos", "Dos segundos", "Un minuto", "Dos minutos"], "«zehn Sekunden»"),
    ch("¿Qué se olvidó?", ["La contraseña", "El celular", "El nombre", "El cable"], "«Ich habe mein Passwort vergessen»"),
    ch("¿Qué le va a mandar Herr Said?", ["Una contraseña nueva", "Un técnico", "Una computadora", "Una factura"], "«Ich schicke Ihnen ein neues»"),
    tf("Frau Beck ya sabía reiniciar la computadora.", false, "«Wie macht man das?»"),
    tf("Hablan por el celular de Frau Beck.", true, "«wir telefonieren doch gerade damit»"),
  ]),
};

const T: Record<string, Lesson> = {
  "optiker-a2": thema("palabras de la óptica", "🕶️", "Sumar palabras sobre anteojos.", ["Estas palabras aparecen en una óptica."], ["Óptica."], [
    w("das Brillengestell", "el marco de los anteojos", "👓", "Das Brillengestell ist aus Holz.", "El marco de los anteojos es de madera."),
    w("die Kontaktlinse", "la lente de contacto", "👁️", "Eine Kontaktlinse ist auf den Boden gefallen.", "Una lente de contacto se cayó al piso."),
    w("das Etui", "el estuche", "👝", "Das Etui bekommen Sie kostenlos dazu.", "El estuche se lo damos gratis."),
  ], [
    cz("Eine ___ ist auf den Boden gefallen.", "Una lente de contacto se cayó al piso.", ["Kontaktlinse", "Tasse", "Tomate", "Lampe"], "Kontaktlinse", "Se usa en el ojo."),
    cz("Das ___ bekommen Sie kostenlos dazu.", "El estuche se lo damos gratis.", ["Etui", "Rezept", "Fenster", "Essen"], "Etui", "Ahí guardás los anteojos."),
    { kind: "build", es: "El marco de los anteojos es de madera", answer: "Das Brillengestell ist aus Holz", extra: ["Die", "von", "sind"] },
    { kind: "write", es: "Decí que una lente de contacto se cayó al piso.", references: ["Eine Kontaktlinse ist auf den Boden gefallen", "Meine Kontaktlinse ist auf den Boden gefallen"] },
    { kind: "dictation", de: "Das Etui bekommen Sie kostenlos dazu", es: "El estuche se lo damos gratis" },
  ], "¡Nadie se mueva!", "Una pareja en el baño", [
    ["f", "Lea", "Halt! Nicht bewegen!", "¡Alto! ¡No te muevas!"],
    ["m", "Tom", "Warum? Was ist los?", "¿Por qué? ¿Qué pasa?"],
    ["f", "Lea", "Eine Kontaktlinse ist auf den Boden gefallen.", "Una lente de contacto se cayó al piso."],
    ["m", "Tom", "Ich glaube, sie ist unter meinem Fuß.", "Creo que está debajo de mi pie."],
  ], [
    ch("¿Qué se le cayó a Lea?", ["Una lente de contacto", "Un vaso", "Un anillo", "El cepillo de dientes"], "«Eine Kontaktlinse»"),
    ch("¿Dónde está?", ["Debajo del pie de Tom", "En la pileta", "En el estuche", "En la cama"], "«unter meinem Fuß»"),
    tf("Lea le pide a Tom que camine.", false, "«Nicht bewegen!»"),
  ]),
  "camping-a2": thema("palabras del camping", "🔦", "Sumar palabras para dormir al aire libre.", ["Estas palabras aparecen en un camping."], ["Camping."], [
    w("der Schlafsack", "la bolsa de dormir", "🛌", "Der Schlafsack ist warm und leicht.", "La bolsa de dormir es abrigada y liviana."),
    w("die Taschenlampe", "la linterna", "🔦", "Die Taschenlampe braucht neue Batterien.", "La linterna necesita pilas nuevas."),
    w("der Wohnwagen", "la casa rodante", "🚐", "Der Wohnwagen hat sogar eine Küche.", "La casa rodante tiene hasta una cocina."),
  ], [
    cz("Die ___ braucht neue Batterien.", "La linterna necesita pilas nuevas.", ["Taschenlampe", "Zeitung", "Tasche", "Decke"], "Taschenlampe", "Da luz de noche."),
    cz("Der ___ hat sogar eine Küche.", "La casa rodante tiene hasta una cocina.", ["Wohnwagen", "Schlafsack", "Rucksack", "Koffer"], "Wohnwagen", "Una casa con ruedas."),
    { kind: "build", es: "La bolsa de dormir es abrigada y liviana", answer: "Der Schlafsack ist warm und leicht", extra: ["Die", "schwer", "sind"] },
    { kind: "write", es: "Decí que la linterna necesita pilas nuevas.", references: ["Die Taschenlampe braucht neue Batterien", "Meine Taschenlampe braucht neue Batterien"] },
    { kind: "dictation", de: "Der Wohnwagen hat sogar eine Küche", es: "La casa rodante tiene hasta una cocina" },
  ], "Ruidos de noche", "Una pareja en la carpa", [
    ["f", "Eva", "Tom, da ist etwas! Wo ist die Taschenlampe?", "¡Tom, hay algo! ¿Dónde está la linterna?"],
    ["m", "Tom", "Die Taschenlampe braucht neue Batterien. Bleib im Schlafsack.", "La linterna necesita pilas nuevas. Quedate en la bolsa de dormir."],
    ["f", "Eva", "Ist es ein Bär?", "¿Es un oso?"],
    ["m", "Tom", "Nein, es ist der Nachbar. Er sucht seinen Wohnwagen.", "No, es el vecino. Está buscando su casa rodante."],
  ], [
    ch("¿Por qué no usan la linterna?", ["No tiene pilas", "Se perdió", "Está rota", "Está en el auto"], "«braucht neue Batterien»"),
    ch("¿Quién hacía ruido?", ["El vecino", "Un oso", "Un perro", "El viento"], "«es ist der Nachbar»"),
    tf("Eva tiene miedo.", true, "«Ist es ein Bär?»"),
  ]),
  "waschsalon-a2": thema("palabras del lavado", "🧦", "Sumar palabras sobre la ropa sucia.", ["Estas palabras aparecen cuando lavás ropa."], ["Lavado."], [
    w("der Waschsalon", "el lavadero automático", "🏪", "Der Waschsalon hat auch nachts geöffnet.", "El lavadero automático abre también de noche."),
    w("der Wäschekorb", "el canasto de la ropa", "🧺", "Der Wäschekorb ist schon wieder voll.", "El canasto de la ropa está otra vez lleno."),
    w("der Fleck", "la mancha", "☕", "Der Fleck geht nicht mehr weg.", "La mancha ya no sale."),
  ], [
    cz("Der ___ ist schon wieder voll.", "El canasto de la ropa está otra vez lleno.", ["Wäschekorb", "Kühlschrank", "Zug", "Kalender"], "Wäschekorb", "Ahí va la ropa sucia."),
    cz("Der ___ geht nicht mehr weg.", "La mancha ya no sale.", ["Fleck", "Besuch", "Hund", "Regen"], "Fleck", "Café en la camisa, por ejemplo."),
    { kind: "build", es: "El lavadero automático abre también de noche", answer: "Der Waschsalon hat auch nachts geöffnet", extra: ["ist", "Die", "morgens"] },
    { kind: "write", es: "Decí que la mancha ya no sale.", references: ["Der Fleck geht nicht mehr weg", "Der Fleck geht nicht weg"] },
    { kind: "dictation", de: "Der Wäschekorb ist schon wieder voll", es: "El canasto de la ropa está otra vez lleno" },
  ], "Antes de la entrevista", "Dos hermanos", [
    ["m", "Max", "Hilfe! Kaffee auf meinem Hemd! Der Fleck geht nicht mehr weg.", "¡Ayuda! ¡Café en mi camisa! La mancha ya no sale."],
    ["f", "Anna", "Nimm ein anderes.", "Ponete otra."],
    ["m", "Max", "Alle sind schmutzig. Der Wäschekorb ist voll.", "Están todas sucias. El canasto de la ropa está lleno."],
    ["f", "Anna", "Dann trag einen Pullover darüber. Und heute Abend gehst du in den Waschsalon!", "Entonces ponete un pulóver encima. ¡Y esta noche vas al lavadero!"],
  ], [
    ch("¿De qué es la mancha?", ["De café", "De vino", "De tomate", "De chocolate"], "«Kaffee auf meinem Hemd!»"),
    ch("¿Qué le aconseja Anna?", ["Ponerse un pulóver encima", "Comprar otra camisa", "No ir", "Lavarla ahora"], "«trag einen Pullover darüber»"),
    tf("Max tiene otras camisas limpias.", false, "«Alle sind schmutzig»"),
  ]),
  "computer-a2": thema("palabras de computación", "🔌", "Sumar palabras sobre equipos.", ["Estas palabras aparecen cuando usás una computadora."], ["Equipos."], [
    w("der USB-Stick", "el pendrive", "💾", "Der USB-Stick liegt neben dem Laptop.", "El pendrive está al lado de la notebook."),
    w("die Webcam", "la cámara web", "📷", "Die Webcam zeigt nur meine Stirn.", "La cámara web muestra solo mi frente."),
    w("das Mauspad", "la alfombrilla del mouse", "🖱️", "Das Mauspad ist ganz schmutzig.", "La alfombrilla del mouse está muy sucia."),
  ], [
    cz("Der ___ liegt neben dem Laptop.", "El pendrive está al lado de la notebook.", ["USB-Stick", "Kaffee", "Drucker", "Bildschirm"], "USB-Stick", "Chiquito, guarda archivos."),
    cz("Die ___ zeigt nur meine Stirn.", "La cámara web muestra solo mi frente.", ["Webcam", "Lampe", "Tasche", "Zeitung"], "Webcam", "Se usa en videollamadas."),
    { kind: "build", es: "La alfombrilla del mouse está muy sucia", answer: "Das Mauspad ist ganz schmutzig", extra: ["Der", "sauber", "sind"] },
    { kind: "write", es: "Decí que la cámara web muestra solo tu frente.", references: ["Die Webcam zeigt nur meine Stirn", "Meine Webcam zeigt nur meine Stirn"] },
    { kind: "dictation", de: "Der USB-Stick liegt neben dem Laptop", es: "El pendrive está al lado de la notebook" },
  ], "Antes de la presentación", "Dos compañeros de trabajo", [
    ["f", "Eva", "Wo ist die Präsentation?", "¿Dónde está la presentación?"],
    ["m", "Jan", "Auf dem USB-Stick. Er liegt neben dem Laptop.", "En el pendrive. Está al lado de la notebook."],
    ["f", "Eva", "Gut. Oh nein, der Akku ist leer!", "Bien. ¡Uy, no, se agotó la batería!"],
    ["m", "Jan", "Kein Problem, ich habe alles auch auf Papier.", "No hay problema, también tengo todo en papel."],
  ], [
    ch("¿Dónde está la presentación?", ["En el pendrive", "En el celular", "En internet", "En casa"], "«Auf dem USB-Stick»"),
    ch("¿Qué problema aparece?", ["No hay batería", "Falta el pendrive", "Se cortó internet", "Jan llega tarde"], "«der Akku ist leer»"),
    tf("Jan tiene una copia en papel.", true, "«alles auch auf Papier»"),
  ]),
};

const F = {
  "optiker-a2": { prompt: "Escribí un mensaje a una óptica: qué problema tenés, cuándo fue tu último control, qué tipo de anteojos buscás y cuándo podés ir.", focus: ["Ich brauche eine neue Brille", "Ich kann … nicht lesen / Mein letzter Sehtest war …", "Wann kann ich …?"], minSentences: 4 },
  "camping-a2": { prompt: "Escribí un mail a un camping: cuántas personas son, cuántas noches se quedan, qué necesitan y qué querés saber.", focus: ["Haben Sie einen Platz für …?", "Wir bleiben … Nächte", "Darf man …? / Gibt es …?"], minSentences: 4 },
  "waschsalon-a2": { prompt: "Contale a un amigo un accidente con la ropa: qué lavaste, qué pasó y qué vas a hacer distinto la próxima vez.", focus: ["Ich habe alles zusammen gewaschen", "Meine … sind jetzt …", "… darf nicht in den Trockner / Nächstes Mal …"], minSentences: 4 },
  "computer-a2": { prompt: "Escribí un mail a soporte técnico: qué aparato es, qué problema tiene, qué ya probaste y qué necesitás.", focus: ["Mein Computer ist … / Der Bildschirm bleibt …", "Ich habe ihn schon neu gestartet", "Können Sie mir bitte …?"], minSentences: 4 },
};

export const PACK_LEBEN_46: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
