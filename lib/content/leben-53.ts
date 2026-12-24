// A1: el zoológico, el supermercado, el cine en casa, el jardín.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("zoo-a1", "En el zoológico", "🦁", "A1", "Nombrar animales y decir qué hacen.", [
    lesson("a1-zo-tiere", "Mirá, un mono", "Hablar de animales grandes y chicos.", "🐒", [
      v("Heute gehen wir in den Zoo.", "Hoy vamos al zoológico.", "🎟️", "Heute gehen wir in den Zoo. Die Kinder sind froh.", "Hoy vamos al zoológico. Los chicos están contentos."),
      v("Der Löwe schläft den ganzen Tag.", "El león duerme todo el día.", "🦁", "Der Löwe schläft den ganzen Tag. Er ist müde.", "El león duerme todo el día. Está cansado."),
      v("Der Affe isst eine Banane.", "El mono come una banana.", "🐒", "Der Affe isst eine Banane. Er hat Hunger.", "El mono come una banana. Tiene hambre."),
      v("Wo sind die Elefanten?", "¿Dónde están los elefantes?", "🐘", "Wo sind die Elefanten? Ich sehe sie nicht.", "¿Dónde están los elefantes? No los veo."),
      v("Dieser Vogel ist ganz rot.", "Este pájaro es todo rojo.", "🦜", "Dieser Vogel ist ganz rot. Er ist sehr schön.", "Este pájaro es todo rojo. Es muy lindo."),
      v("Ich mag kleine Tiere.", "Me gustan los animales chiquitos.", "🐭", "Ich mag kleine Tiere. Und du?", "Me gustan los animales chiquitos. ¿Y a vos?"),
    ], [
      cz("Heute gehen wir in ___ Zoo.", "Hoy vamos al zoológico.", ["den", "der", "dem", "das"], "den", "Hacia un lugar, masculino: «in den»."),
      cz("Der Affe ___ eine Banane.", "El mono come una banana.", ["isst", "esse", "essen", "trinkt"], "isst", "er isst: cambia la vocal."),
      cz("Der Löwe ___ den ganzen Tag.", "El león duerme todo el día.", ["schläft", "schlafe", "schlafen", "schlafst"], "schläft", "er schläft: a → ä."),
      cz("Wo ___ die Elefanten?", "¿Dónde están los elefantes?", ["sind", "ist", "bin", "seid"], "sind", "Plural: «sind»."),
      { kind: "build", es: "Me gustan los animales chiquitos", answer: "Ich mag kleine Tiere", extra: ["mögen", "klein", "Tier"] },
      { kind: "write", es: "Preguntá dónde están los elefantes.", references: ["Wo sind die Elefanten", "Wo sind hier die Elefanten"] },
      { kind: "dictation", de: "Heute gehen wir in den Zoo", es: "Hoy vamos al zoológico" },
      { kind: "speak", de: "Der Affe isst eine Banane", es: "El mono come una banana" },
    ], "Delante de los monos", "Un padre y su hija", [
      ["f", "Mia", "Papa, der Affe isst eine Banane!", "¡Papá, el mono come una banana!"],
      ["m", "Papa", "Ja, er hat Hunger. Und wo ist der Löwe?", "Sí, tiene hambre. ¿Y dónde está el león?"],
      ["f", "Mia", "Er schläft. Er ist müde, wie du!", "Duerme. ¡Está cansado, como vos!"],
      ["m", "Papa", "Dann trinken wir jetzt einen Kaffee.", "Entonces ahora tomamos un café."],
    ], [
      ch("¿Qué hace el mono?", ["Come una banana", "Duerme", "Juega", "Toma agua"], "«der Affe isst eine Banane»"),
      ch("¿Quién está cansado como el león?", ["El papá", "Mia", "El mono", "La mamá"], "«Er ist müde, wie du!»"),
      tf("El león juega con los chicos.", false, "«Er schläft»"),
    ], ["Algunos verbos cambian la vocal con «er/sie»: schlafen → er schläft, essen → er isst."], []),
  ], "Estás en el zoológico con el usuario. Tuteás (du). Hablás despacio, nombrás animales y le preguntás cuáles le gustan.", "Hallo! Welche Tiere magst du?", "¡Hola! ¿Qué animales te gustan?"),

  unit("supermarkt-a1", "En el supermercado", "🛒", "A1", "Buscar productos y hablar con la cajera.", [
    lesson("a1-sm-kasse", "Leche, pan y queso", "Preguntar dónde está algo y pagar.", "🧀", [
      v("Wir brauchen Milch und Brot.", "Necesitamos leche y pan.", "🥛", "Wir brauchen Milch und Brot. Haben wir noch Käse?", "Necesitamos leche y pan. ¿Todavía tenemos queso?"),
      v("Wo finde ich den Käse?", "¿Dónde encuentro el queso?", "🧀", "Wo finde ich den Käse? Ich sehe ihn nicht.", "¿Dónde encuentro el queso? No lo veo."),
      v("Der Käse ist dort links.", "El queso está ahí a la izquierda.", "👈", "Der Käse ist dort links. Die Milch ist rechts.", "El queso está ahí a la izquierda. La leche está a la derecha."),
      v("Die Tomaten sind heute billig.", "Los tomates hoy están baratos.", "🍅", "Die Tomaten sind heute billig. Ich nehme ein Kilo.", "Los tomates hoy están baratos. Llevo un kilo."),
      v("Brauchen Sie eine Tüte?", "¿Necesita una bolsa?", "🛍️", "Brauchen Sie eine Tüte? Sie kostet zwanzig Cent.", "¿Necesita una bolsa? Cuesta veinte centavos."),
      v("Das macht zwölf Euro.", "Son doce euros.", "💶", "Das macht zwölf Euro. Zahlen Sie mit Karte?", "Son doce euros. ¿Paga con tarjeta?"),
    ], [
      cz("Wo finde ich ___ Käse?", "¿Dónde encuentro el queso?", ["den", "der", "die", "das"], "den", "«der Käse», acusativo: «den»."),
      cz("Die Tomaten ___ heute billig.", "Los tomates hoy están baratos.", ["sind", "ist", "bist", "habe"], "sind", "Plural."),
      cz("Brauchen Sie ___ Tüte?", "¿Necesita una bolsa?", ["eine", "ein", "einen", "einer"], "eine", "«die Tüte»: femenino."),
      cz("Das ___ zwölf Euro.", "Son doce euros.", ["macht", "machen", "mache", "machst"], "macht", "Así se dice el total: «Das macht …»."),
      { kind: "build", es: "Necesitamos leche y pan", answer: "Wir brauchen Milch und Brot", extra: ["brauche", "oder", "Käse"] },
      { kind: "write", es: "Preguntá dónde encontrás el queso.", references: ["Wo finde ich den Käse", "Wo finde ich hier den Käse"] },
      { kind: "dictation", de: "Das macht zwölf Euro", es: "Son doce euros" },
      { kind: "speak", de: "Die Tomaten sind heute billig", es: "Los tomates hoy están baratos" },
    ], "En la caja", "Un cliente y la cajera", [
      ["f", "Frau Lenz", "Guten Tag! Das macht zwölf Euro.", "¡Buen día! Son doce euros."],
      ["m", "Pablo", "Hier, bitte. Wo finde ich den Kaffee?", "Acá tiene. ¿Dónde encuentro el café?"],
      ["f", "Frau Lenz", "Dort links. Brauchen Sie eine Tüte?", "Ahí a la izquierda. ¿Necesita una bolsa?"],
      ["m", "Pablo", "Nein, danke. Ich habe eine Tasche.", "No, gracias. Tengo un bolso."],
    ], [
      ch("¿Cuánto paga Pablo?", ["Doce euros", "Dos euros", "Veinte euros", "Diez euros"], "«Das macht zwölf Euro»"),
      ch("¿Qué busca todavía?", ["El café", "El queso", "La leche", "El pan"], "«Wo finde ich den Kaffee?»"),
      tf("Pablo necesita una bolsa.", false, "«Nein, danke. Ich habe eine Tasche»"),
    ], ["En la caja oís «Das macht … Euro». No hace falta responder más que «Hier, bitte»."], []),
  ], "Trabajás en un supermercado alemán. Tratás de usted. Hablás despacio, ayudás al usuario a encontrar cosas y le decís el precio.", "Guten Tag! Was suchen Sie?", "¡Buen día! ¿Qué busca?"),

  unit("filmabend-a1", "Película en casa", "🍿", "A1", "Elegir una película y pasar una noche tranquila.", [
    lesson("a1-fa-sofa", "Una noche en el sofá", "Proponer una película y opinar.", "🛋️", [
      v("Wir sehen heute einen Film.", "Hoy miramos una película.", "🎬", "Wir sehen heute einen Film. Kommst du auch?", "Hoy miramos una película. ¿Venís también?"),
      v("Welchen Film möchtest du sehen?", "¿Qué película querés ver?", "🤔", "Welchen Film möchtest du sehen? Ich habe drei.", "¿Qué película querés ver? Tengo tres."),
      v("Der Film ist sehr lustig.", "La película es muy graciosa.", "😂", "Der Film ist sehr lustig. Er ist aus Spanien.", "La película es muy graciosa. Es de España."),
      v("Der Film beginnt um acht.", "La película empieza a las ocho.", "🕗", "Der Film beginnt um acht. Jetzt ist es sieben.", "La película empieza a las ocho. Ahora son las siete."),
      v("Ich mache das Licht aus.", "Apago la luz.", "💡", "Ich mache das Licht aus. Jetzt beginnt der Film.", "Apago la luz. Ahora empieza la película.", "«ausmachen» se separa: «mache … aus»."),
      v("Das Sofa ist so bequem.", "El sofá es tan cómodo.", "🛋️", "Das Sofa ist so bequem. Ich möchte hier schlafen.", "El sofá es tan cómodo. Quiero dormir acá."),
    ], [
      cz("Wir sehen heute ___ Film.", "Hoy miramos una película.", ["einen", "ein", "eine", "einem"], "einen", "«der Film», acusativo: «einen»."),
      cz("Ich mache das Licht ___.", "Apago la luz.", ["aus", "auf", "ab", "an"], "aus", "«ausmachen» = apagar; «anmachen» = prender."),
      cz("Der Film beginnt ___ acht.", "La película empieza a las ocho.", ["um", "am", "im", "auf"], "um", "La hora va con «um»."),
      cz("___ Film möchtest du sehen?", "¿Qué película querés ver?", ["Welchen", "Welche", "Welches", "Wer"], "Welchen", "Masculino, acusativo."),
      { kind: "build", es: "La película es muy graciosa", answer: "Der Film ist sehr lustig", extra: ["Die", "sind", "viel"] },
      { kind: "write", es: "Decí que apagás la luz.", references: ["Ich mache das Licht aus", "Ich mache jetzt das Licht aus"] },
      { kind: "dictation", de: "Der Film beginnt um acht", es: "La película empieza a las ocho" },
      { kind: "speak", de: "Welchen Film möchtest du sehen", es: "¿Qué película querés ver?" },
    ], "¿Qué vemos?", "Una pareja en el living", [
      ["f", "Eva", "Welchen Film möchtest du sehen?", "¿Qué película querés ver?"],
      ["m", "Jan", "Diesen hier. Er ist sehr lustig.", "Esta de acá. Es muy graciosa."],
      ["f", "Eva", "Gut. Ich mache das Licht aus.", "Bien. Apago la luz."],
      ["m", "Jan", "Das Sofa ist so bequem. Gute Nacht!", "El sofá es tan cómodo. ¡Buenas noches!"],
    ], [
      ch("¿Cómo es la película?", ["Graciosa", "Triste", "Vieja", "Corta"], "«Er ist sehr lustig»"),
      ch("¿Qué hace Jan al final?", ["Se duerme", "Come", "Prende la luz", "Se va a casa"], "«Gute Nacht!»"),
      tf("Eva apaga la luz.", true, "«Ich mache das Licht aus»"),
    ], ["«einen Film sehen» y «einen Film schauen» significan lo mismo: mirar una película."], []),
  ], "Sos un/a amigo/a alemán/a y vas a mirar una película con el usuario. Tuteás (du). Hablás despacio y le preguntás qué quiere ver, comer y tomar.", "Hallo! Was sehen wir heute?", "¡Hola! ¿Qué miramos hoy?"),

  unit("garten-a1", "En el jardín", "🌻", "A1", "Hablar de flores, árboles y tareas simples.", [
    lesson("a1-ga-blumen", "Las flores de Oma", "Decir qué hay en el jardín y qué hacés.", "🌷", [
      v("Oma arbeitet gern im Garten.", "A la abuela le gusta trabajar en el jardín.", "👵", "Oma arbeitet gern im Garten. Sie ist jeden Tag dort.", "A la abuela le gusta trabajar en el jardín. Está ahí todos los días."),
      v("Die Blumen brauchen Wasser.", "Las flores necesitan agua.", "💧", "Die Blumen brauchen Wasser. Es ist so heiß.", "Las flores necesitan agua. Hace tanto calor."),
      v("Dieser Baum ist sehr alt.", "Este árbol es muy viejo.", "🌳", "Dieser Baum ist sehr alt. Er ist auch sehr groß.", "Este árbol es muy viejo. También es muy grande."),
      v("Hier sind viele Äpfel.", "Acá hay muchas manzanas.", "🍎", "Hier sind viele Äpfel. Möchtest du einen?", "Acá hay muchas manzanas. ¿Querés una?"),
      v("Wir trinken Tee im Garten.", "Tomamos té en el jardín.", "🫖", "Wir trinken Tee im Garten. Die Sonne scheint.", "Tomamos té en el jardín. Brilla el sol."),
      v("Die Katze liegt unter dem Baum.", "La gata está echada debajo del árbol.", "🐈", "Die Katze liegt unter dem Baum. Sie schläft.", "La gata está echada debajo del árbol. Duerme."),
    ], [
      cz("Oma arbeitet gern ___ Garten.", "A la abuela le gusta trabajar en el jardín.", ["im", "in", "am", "ins"], "im", "Dónde: «in dem» = «im»."),
      cz("Die Blumen ___ Wasser.", "Las flores necesitan agua.", ["brauchen", "braucht", "brauche", "brauchst"], "brauchen", "Plural: -en."),
      cz("Die Katze liegt unter ___ Baum.", "La gata está echada debajo del árbol.", ["dem", "der", "den", "das"], "dem", "Dónde: dativo masculino."),
      cz("Hier sind viele ___.", "Acá hay muchas manzanas.", ["Äpfel", "Apfel", "Baum", "Blume"], "Äpfel", "Plural: der Apfel → die Äpfel."),
      { kind: "build", es: "Tomamos té en el jardín", answer: "Wir trinken Tee im Garten", extra: ["trinkt", "den", "Kaffee"] },
      { kind: "write", es: "Decí que este árbol es muy viejo.", references: ["Dieser Baum ist sehr alt", "Der Baum ist sehr alt"] },
      { kind: "dictation", de: "Die Blumen brauchen Wasser", es: "Las flores necesitan agua" },
      { kind: "speak", de: "Oma arbeitet gern im Garten", es: "A la abuela le gusta trabajar en el jardín" },
    ], "Una tarde con Oma", "Una abuela y su nieto", [
      ["m", "Tom", "Oma, die Blumen sind so schön!", "¡Abuela, las flores son tan lindas!"],
      ["f", "Oma", "Danke! Aber sie brauchen Wasser.", "¡Gracias! Pero necesitan agua."],
      ["m", "Tom", "Ich helfe dir. Wo ist das Wasser?", "Te ayudo. ¿Dónde está el agua?"],
      ["f", "Oma", "Dort, unter dem Baum. Und dann trinken wir Tee.", "Ahí, debajo del árbol. Y después tomamos té."],
    ], [
      ch("¿Qué necesitan las flores?", ["Agua", "Sol", "Té", "Un árbol"], "«sie brauchen Wasser»"),
      ch("¿Qué hacen después?", ["Toman té", "Duermen", "Comen manzanas", "Van al parque"], "«dann trinken wir Tee»"),
      tf("Tom ayuda a la abuela.", true, "«Ich helfe dir»"),
    ], ["«im Garten» = en el jardín (dónde); «in den Garten» = al jardín (adónde)."], []),
  ], "Sos la abuela alemana del usuario. Tuteás (du). Hablás despacio, le mostrás el jardín y le preguntás qué ve y si quiere ayudar.", "Hallo! Kommst du in den Garten?", "¡Hola! ¿Venís al jardín?"),
];

export const PACK_LEBEN_53: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
