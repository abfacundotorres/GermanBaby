// A1: un castillo, un viaje en barco, hacer pizza, la primavera.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("burg-a1", "En el castillo", "🏰", "A1", "Visitar un castillo y describirlo.", [
    lesson("a1-bu-ritter", "El caballero y la torre", "Decir qué hay, qué tan viejo es y qué se ve.", "🛡️", [
      v("Die Burg ist achthundert Jahre alt.", "El castillo tiene ochocientos años.", "🏰", "Die Burg ist achthundert Jahre alt. Das Café ist neu.", "El castillo tiene ochocientos años. El café es nuevo."),
      v("Hier wohnt kein König mehr.", "Acá ya no vive ningún rey.", "👑", "Hier wohnt kein König mehr. Nur eine Katze.", "Acá ya no vive ningún rey. Solo un gato."),
      v("Der Ritter ist aus Metall.", "El caballero es de metal.", "🛡️", "Der Ritter ist aus Metall. Er sagt nichts.", "El caballero es de metal. No dice nada."),
      v("Von oben sehen wir das ganze Dorf.", "Desde arriba vemos todo el pueblo.", "🏘️", "Von oben sehen wir das ganze Dorf. Alles ist so klein!", "Desde arriba vemos todo el pueblo. ¡Todo es tan chiquito!"),
      v("Im Keller ist es dunkel und kalt.", "En el sótano está oscuro y hace frío.", "🕯️", "Im Keller ist es dunkel und kalt. Ich habe ein bisschen Angst.", "En el sótano está oscuro y hace frío. Tengo un poco de miedo."),
      v("Die Tür ist sehr klein.", "La puerta es muy chica.", "🚪", "Die Tür ist sehr klein. Aua, mein Kopf!", "La puerta es muy chica. ¡Ay, mi cabeza!"),
    ], [
      cz("Hier wohnt ___ König mehr.", "Acá ya no vive ningún rey.", ["kein", "keine", "keinen", "nicht"], "kein", "«der König», nominativo: kein."),
      cz("Die Burg ist achthundert ___ alt.", "El castillo tiene ochocientos años.", ["Jahre", "Tage", "Uhr", "Meter"], "Jahre", "La edad se dice en «Jahre»."),
      cz("Der Ritter ist ___ Metall.", "El caballero es de metal.", ["aus", "von", "mit", "zu"], "aus", "Material: «aus»."),
      cz("Von oben ___ wir das ganze Dorf.", "Desde arriba vemos todo el pueblo.", ["sehen", "sieht", "sehe", "seht"], "sehen", "wir sehen."),
      { kind: "build", es: "La puerta es muy chica", answer: "Die Tür ist sehr klein", extra: ["Der", "sind", "groß"] },
      { kind: "write", es: "Decí que en el sótano está oscuro y hace frío.", references: ["Im Keller ist es dunkel und kalt", "Es ist dunkel und kalt im Keller"] },
      { kind: "dictation", de: "Die Burg ist achthundert Jahre alt", es: "El castillo tiene ochocientos años" },
      { kind: "speak", de: "Hier wohnt kein König mehr", es: "Acá ya no vive ningún rey" },
    ], "El caballero habla", "Un papá y su hija en el castillo", [
      ["f", "Mia", "Papa, der Ritter schaut mich an!", "¡Papá, el caballero me mira!"],
      ["m", "Papa", "Nein, Mia. Der Ritter ist aus Metall.", "No, Mia. El caballero es de metal."],
      ["f", "Mia", "Er sagt: «Ich habe Hunger.»", "Dice: «Tengo hambre»."],
      ["m", "Papa", "Sagt das der Ritter oder Mia?", "¿Eso lo dice el caballero o Mia?"],
      ["f", "Mia", "Der Ritter! Er möchte ein Eis.", "¡El caballero! Quiere un helado."],
    ], [
      ch("¿Quién quiere un helado de verdad?", ["Mia", "El caballero", "El papá", "El rey"], "Mia habla por el caballero."),
      ch("¿De qué es el caballero?", ["De metal", "De madera", "De papel", "De chocolate"], "«aus Metall»"),
      tf("El papá le cree a Mia.", false, "«der Ritter oder Mia?»"),
    ], ["«die Burg» = castillo para defenderse; «das Schloss» = palacio."], []),
  ], "Trabajás en un castillo alemán y vendés las entradas. Tratás de usted. Hablás despacio, decís los precios y horarios y le preguntás al usuario qué quiere ver: la torre, el sótano o el café.", "Guten Tag! Willkommen auf der Burg! Wie viele Personen sind Sie?", "¡Buen día! ¡Bienvenido/a al castillo! ¿Cuántas personas son?"),

  unit("schiff-a1", "Viajar en barco", "⛴️", "A1", "Subir a un barco y contar qué ves.", [
    lesson("a1-si-bord", "¡Todos a bordo!", "Preguntar cuándo sale y decir cómo te sentís.", "⚓", [
      v("Alle an Bord!", "¡Todos a bordo!", "📣", "Alle an Bord! Wir fahren jetzt.", "¡Todos a bordo! Ahora salimos."),
      v("Das Schiff fährt um neun Uhr ab.", "El barco sale a las nueve.", "🕘", "Das Schiff fährt um neun Uhr ab. Wo ist Tom?", "El barco sale a las nueve. ¿Dónde está Tom?"),
      v("Mir ist ein bisschen schlecht.", "Estoy un poco descompuesto.", "🤢", "Mir ist ein bisschen schlecht. Ich möchte keinen Fisch.", "Estoy un poco descompuesto. No quiero pescado."),
      v("Ich sehe nur Wasser.", "Solo veo agua.", "🌊", "Ich sehe nur Wasser. Links Wasser und rechts Wasser.", "Solo veo agua. A la izquierda agua y a la derecha agua."),
      v("Der Kapitän trinkt Kaffee.", "El capitán toma café.", "👨‍✈️", "Der Kapitän trinkt Kaffee. Wer fährt das Schiff?", "El capitán toma café. ¿Quién maneja el barco?"),
      v("Wann sind wir auf der Insel?", "¿Cuándo llegamos a la isla?", "🏝️", "Wann sind wir auf der Insel? In zwei Stunden.", "¿Cuándo llegamos a la isla? En dos horas."),
    ], [
      cz("Das Schiff fährt ___ neun Uhr ab.", "El barco sale a las nueve.", ["um", "am", "im", "an"], "um", "La hora: «um»."),
      cz("___ ist ein bisschen schlecht.", "Estoy un poco descompuesto.", ["Mir", "Ich", "Mich", "Mein"], "Mir", "«Mir ist schlecht»: dativo."),
      cz("Der Kapitän ___ Kaffee.", "El capitán toma café.", ["trinkt", "trinke", "trinken", "trinkst"], "trinkt", "er trinkt."),
      cz("Ich ___ nur Wasser.", "Solo veo agua.", ["sehe", "sieht", "sehen", "siehst"], "sehe", "ich sehe."),
      { kind: "build", es: "¿Cuándo llegamos a la isla?", answer: "Wann sind wir auf der Insel", extra: ["Wo", "die", "bin"] },
      { kind: "write", es: "Decí que estás un poco descompuesto.", references: ["Mir ist ein bisschen schlecht", "Mir ist etwas schlecht"] },
      { kind: "dictation", de: "Das Schiff fährt um neun Uhr ab", es: "El barco sale a las nueve" },
      { kind: "speak", de: "Der Kapitän trinkt Kaffee", es: "El capitán toma café" },
    ], "Mareado", "Una pareja en un barco", [
      ["f", "Lea", "Wie schön! Das Meer, die Sonne!", "¡Qué lindo! ¡El mar, el sol!"],
      ["m", "Tom", "Mir ist schlecht, Lea.", "Estoy descompuesto, Lea."],
      ["f", "Lea", "Jetzt schon? Das Schiff fährt um neun Uhr ab.", "¿Ya? El barco sale a las nueve."],
      ["m", "Tom", "Und wie spät ist es?", "¿Y qué hora es?"],
      ["f", "Lea", "Halb neun, Tom.", "Las ocho y media, Tom."],
    ], [
      ch("¿Qué le pasa a Tom?", ["Está descompuesto", "Tiene hambre", "Tiene frío", "Está contento"], "«Mir ist schlecht»"),
      ch("¿Qué hora es?", ["Las 8:30", "Las 9:00", "Las 9:30", "Las 8:00"], "«Halb neun» = 8:30"),
      tf("El barco ya salió.", false, "Sale a las nueve."),
    ], ["«Mir ist schlecht» = estoy descompuesto; «Ich bin schlecht» = soy malo en algo."], []),
  ], "Trabajás en un barco en el norte de Alemania. Tratás de usted. Hablás despacio, le decís al usuario cuándo salen y cuándo llegan, y le preguntás si quiere tomar algo.", "Guten Morgen! Willkommen an Bord! Fahren Sie auch auf die Insel?", "¡Buen día! ¡Bienvenido/a a bordo! ¿Usted también va a la isla?"),

  unit("pizza-a1", "Hacemos pizza", "🍕", "A1", "Cocinar una pizza y elegir qué le ponés.", [
    lesson("a1-pi-ofen", "Con mucho queso", "Decir qué te gusta en la pizza y seguir los pasos.", "🧀", [
      v("Heute machen wir selbst Pizza.", "Hoy hacemos pizza nosotros.", "👩‍🍳", "Heute machen wir selbst Pizza. Wer hilft mir?", "Hoy hacemos pizza nosotros. ¿Quién me ayuda?"),
      v("Was möchtest du auf deiner Pizza?", "¿Qué querés en tu pizza?", "🤔", "Was möchtest du auf deiner Pizza? Tomaten oder Pilze?", "¿Qué querés en tu pizza? ¿Tomate u hongos?"),
      v("Ich nehme viel Käse.", "Le pongo mucho queso.", "🧀", "Ich nehme viel Käse. Und dann noch mehr Käse.", "Le pongo mucho queso. Y después más queso todavía."),
      v("Bitte keine Zwiebeln!", "¡Cebolla no, por favor!", "🧅", "Bitte keine Zwiebeln! Ich muss immer weinen.", "¡Cebolla no, por favor! Siempre lloro."),
      v("Die Pizza ist noch zu heiß.", "La pizza todavía está demasiado caliente.", "🔥", "Die Pizza ist noch zu heiß. Warte fünf Minuten!", "La pizza todavía está demasiado caliente. ¡Esperá cinco minutos!"),
      v("Wer isst das letzte Stück?", "¿Quién come la última porción?", "🍕", "Wer isst das letzte Stück? Ich, ich, ich!", "¿Quién come la última porción? ¡Yo, yo, yo!"),
    ], [
      cz("Was möchtest du auf ___ Pizza?", "¿Qué querés en tu pizza?", ["deiner", "deine", "dein", "deinen"], "deiner", "Dónde, dativo femenino: deiner."),
      cz("Heute ___ wir selbst Pizza.", "Hoy hacemos pizza nosotros.", ["machen", "macht", "mache", "machst"], "machen", "wir machen."),
      cz("Wer ___ das letzte Stück?", "¿Quién come la última porción?", ["isst", "esse", "essen", "esst"], "isst", "wer → 3.ª persona: isst."),
      cz("Bitte ___ Zwiebeln!", "¡Cebolla no, por favor!", ["keine", "kein", "nicht", "nein"], "keine", "Plural: keine."),
      { kind: "build", es: "Le pongo mucho queso", answer: "Ich nehme viel Käse", extra: ["viele", "nimmt", "der"] },
      { kind: "write", es: "Decí que la pizza todavía está demasiado caliente.", references: ["Die Pizza ist noch zu heiß", "Die Pizza ist immer noch zu heiß"] },
      { kind: "dictation", de: "Heute machen wir selbst Pizza", es: "Hoy hacemos pizza nosotros" },
      { kind: "speak", de: "Was möchtest du auf deiner Pizza", es: "¿Qué querés en tu pizza?" },
    ], "Pizza dulce", "Una mamá y su hijo cocinan", [
      ["f", "Mama", "Was möchtest du auf deiner Pizza, Tim?", "¿Qué querés en tu pizza, Tim?"],
      ["m", "Tim", "Käse, Tomaten und Schokolade.", "Queso, tomate y chocolate."],
      ["f", "Mama", "Schokolade? Auf der Pizza?", "¿Chocolate? ¿En la pizza?"],
      ["m", "Tim", "Ja. Und bitte keine Zwiebeln, das schmeckt komisch.", "Sí. Y cebolla no, por favor, que queda raro."],
    ], [
      ch("¿Qué quiere Tim en la pizza?", ["Queso, tomate y chocolate", "Cebolla y queso", "Hongos", "Solo tomate"], "«Käse, Tomaten und Schokolade»"),
      ch("¿Qué le parece raro a Tim?", ["La cebolla", "El chocolate", "El queso", "El tomate"], "«keine Zwiebeln, das schmeckt komisch»"),
      tf("A la mamá le sorprende el chocolate.", true, "«Schokolade? Auf der Pizza?»"),
    ], ["«essen»: ich esse, du isst, er isst. «nehmen»: ich nehme, du nimmst, er nimmt."], []),
  ], "Cocinás con el usuario en Alemania. Tuteás (du). Hablás despacio, le preguntás qué quiere en la pizza, qué no le gusta y quién lava los platos.", "Hallo! Heute machen wir Pizza! Was magst du gern?", "¡Hola! ¡Hoy hacemos pizza! ¿Qué te gusta?"),

  unit("fruehling-a1", "Llega la primavera", "🌷", "A1", "Hablar de la primavera, el sol y las flores.", [
    lesson("a1-fr-blumen", "Por fin sol", "Decir qué cambia y qué hacés afuera.", "🐝", [
      v("Endlich ist es Frühling!", "¡Por fin es primavera!", "🌷", "Endlich ist es Frühling! Wo ist meine Sonnenbrille?", "¡Por fin es primavera! ¿Dónde están mis anteojos de sol?"),
      v("Die Blumen blühen.", "Las flores florecen.", "🌼", "Die Blumen blühen. Sie sind gelb und rot.", "Las flores florecen. Son amarillas y rojas."),
      v("Die Vögel singen schon um fünf.", "Los pájaros cantan ya a las cinco.", "🐦", "Die Vögel singen schon um fünf. Ich möchte schlafen!", "Los pájaros cantan ya a las cinco. ¡Quiero dormir!"),
      v("Es wird jeden Tag wärmer.", "Cada día hace más calor.", "🌡️", "Es wird jeden Tag wärmer. Ich brauche keine Jacke mehr.", "Cada día hace más calor. Ya no necesito campera."),
      v("Wir frühstücken heute draußen.", "Hoy desayunamos afuera.", "🥐", "Wir frühstücken heute draußen. Hol bitte den Kaffee!", "Hoy desayunamos afuera. ¡Traé el café, por favor!"),
      v("Da sitzt eine Biene auf dem Brot.", "Hay una abeja en el pan.", "🐝", "Da sitzt eine Biene auf dem Brot. Sie mag Honig.", "Hay una abeja en el pan. Le gusta la miel."),
    ], [
      cz("Die Blumen ___.", "Las flores florecen.", ["blühen", "blüht", "blühe", "blühst"], "blühen", "Plural: -en."),
      cz("Es ___ jeden Tag wärmer.", "Cada día hace más calor.", ["wird", "werden", "werde", "wirst"], "wird", "es wird."),
      cz("Da sitzt ___ Biene auf dem Brot.", "Hay una abeja en el pan.", ["eine", "ein", "einen", "einer"], "eine", "«die Biene»: eine."),
      cz("Die Vögel singen schon ___ fünf.", "Los pájaros cantan ya a las cinco.", ["um", "am", "im", "bei"], "um", "La hora: «um»."),
      { kind: "build", es: "Hoy desayunamos afuera", answer: "Wir frühstücken heute draußen", extra: ["Ich", "gestern", "frühstückt"] },
      { kind: "write", es: "Decí que por fin es primavera.", references: ["Endlich ist es Frühling", "Es ist endlich Frühling"] },
      { kind: "dictation", de: "Die Vögel singen schon um fünf", es: "Los pájaros cantan ya a las cinco" },
      { kind: "speak", de: "Es wird jeden Tag wärmer", es: "Cada día hace más calor" },
    ], "Desayuno afuera", "Los abuelos en el jardín", [
      ["f", "Oma", "Endlich ist es Frühling! Wir frühstücken draußen.", "¡Por fin es primavera! Desayunamos afuera."],
      ["m", "Opa", "Es sind acht Grad, meine Liebe.", "Hace ocho grados, querida."],
      ["f", "Oma", "Aber die Sonne scheint!", "¡Pero brilla el sol!"],
      ["m", "Opa", "Gut. Ich hole das Brot, den Kaffee und meine Mütze.", "Bueno. Traigo el pan, el café y mi gorro."],
    ], [
      ch("¿Qué temperatura hace?", ["Ocho grados", "Dieciocho grados", "Ochenta grados", "Cero grados"], "«acht Grad»"),
      ch("¿Qué trae el abuelo por el frío?", ["Un gorro", "Una campera", "Una manta", "Guantes"], "«meine Mütze»"),
      tf("Al final desayunan afuera.", true, "«Gut. Ich hole das Brot …»"),
    ], ["Estaciones: «im Frühling, im Sommer, im Herbst, im Winter»."], []),
  ], "Sos vecino/a del usuario en Alemania y estás en el jardín. Tuteás (du). Hablás despacio, hablás del tiempo y las flores y le preguntás qué hace en primavera.", "Hallo! Endlich Sonne! Was machst du heute?", "¡Hola! ¡Por fin sol! ¿Qué hacés hoy?"),
];

export const PACK_LEBEN_77: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
