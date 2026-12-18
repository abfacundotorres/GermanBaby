// A1: familia, restaurante y compras simples (frases de supervivencia).
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("familie-a1", "Presentar a mi familia", "👨‍👩‍👧", "A1", "Hablar de tu familia con frases cortas.", [
    lesson("a1-fa-meine", "Mi familia", "Presentar a las personas de tu familia.", "👪", [
      v("Meine Familie ist klein.", "Mi familia es chica.", "👪", "Meine Familie ist klein. Wir sind vier.", "Mi familia es chica. Somos cuatro."),
      v("Ich habe eine Schwester und einen Bruder.", "Tengo una hermana y un hermano.", "👫", "Ich habe eine Schwester und einen Bruder. Sie sind nett.", "Tengo una hermana y un hermano. Son simpáticos."),
      v("Mein Vater arbeitet als Lehrer.", "Mi padre trabaja de docente.", "👨‍🏫", "Mein Vater arbeitet als Lehrer. Er mag seine Arbeit.", "Mi padre trabaja de docente. Le gusta su trabajo."),
      v("Meine Mutter kocht gern.", "A mi madre le gusta cocinar.", "👩‍🍳", "Meine Mutter kocht gern. Das Essen ist lecker.", "A mi madre le gusta cocinar. La comida es rica."),
      v("Wir wohnen zusammen.", "Vivimos juntos.", "🏠", "Wir wohnen zusammen. Das Haus ist groß.", "Vivimos juntos. La casa es grande."),
      v("Das ist meine Freundin.", "Ella es mi amiga.", "👩", "Das ist meine Freundin. Sie heißt Anna.", "Ella es mi amiga. Se llama Anna."),
    ], [
      cz("Meine Familie ist ___.", "Mi familia es chica.", ["klein", "kalt", "blau", "schnell"], "klein", "Chica."),
      cz("Ich habe eine ___ und einen Bruder.", "Tengo una hermana y un hermano.", ["Schwester", "Katze", "Tasche", "Straße"], "Schwester", "Hermana."),
      cz("Mein Vater ___ als Lehrer.", "Mi padre trabaja de docente.", ["arbeitet", "schläft", "isst", "liest"], "arbeitet", "«arbeiten»."),
      cz("Meine Mutter ___ gern.", "A mi madre le gusta cocinar.", ["kocht", "schläft", "läuft", "liest"], "kocht", "«kochen»."),
      { kind: "build", es: "Vivimos juntos", answer: "Wir wohnen zusammen", extra: ["Ihr", "wohnt", "allein"] },
      { kind: "write", es: "Presentá a tu amiga.", references: ["Das ist meine Freundin", "Das ist meine Freundin."] },
      { kind: "dictation", de: "Meine Familie ist klein", es: "Mi familia es chica" },
      { kind: "speak", de: "Ich habe eine Schwester und einen Bruder", es: "Tengo una hermana y un hermano" },
    ], "En una fiesta", "Dos personas hablan de su familia", [
      ["f", "Anna", "Meine Familie ist klein. Ich habe eine Schwester und einen Bruder.", "Mi familia es chica. Tengo una hermana y un hermano."],
      ["m", "Tom", "Mein Vater arbeitet als Lehrer. Meine Mutter kocht gern.", "Mi padre trabaja de docente. A mi madre le gusta cocinar."],
      ["f", "Anna", "Wohnt ihr zusammen?", "¿Viven juntos?"],
      ["m", "Tom", "Ja, wir wohnen zusammen.", "Sí, vivimos juntos."],
    ], [
      ch("¿Cómo es la familia de Anna?", ["Chica", "Grande", "Enorme", "Vacía"], "«klein»"),
      ch("¿De qué trabaja el padre de Tom?", ["De docente", "De médico", "De cocinero", "De chofer"], "«Lehrer»"),
      tf("Tom y su familia viven juntos.", true, "«wir wohnen zusammen»"),
    ], ["En alemán se dice «Mein Vater / Meine Mutter»: cambia según el género."], []),
  ], "Sos un/a alemán/a simpático/a. Tuteás (du). Hablás despacio con el usuario y le preguntás por su familia: hermanos, padres y con quién vive.", "Hallo! Hast du Geschwister?", "¡Hola! ¿Tenés hermanos?"),

  unit("essen-a1", "En el restaurante", "🍽️", "A1", "Pedir una mesa, la carta y algo de comer.", [
    lesson("a1-es-bestellen", "Pedir la comida", "Pedir mesa y comida con frases cortas.", "🍝", [
      v("Ist der Tisch frei?", "¿Está libre la mesa?", "🪑", "Ist der Tisch frei? Wir sind zwei.", "¿Está libre la mesa? Somos dos."),
      v("Ich möchte die Speisekarte, bitte.", "Quisiera la carta, por favor.", "📋", "Ich möchte die Speisekarte, bitte. Ich habe Hunger.", "Quisiera la carta, por favor. Tengo hambre."),
      v("Wir möchten bestellen.", "Queremos pedir.", "🙋", "Wir möchten bestellen. Wir nehmen zwei Suppen.", "Queremos pedir. Tomamos dos sopas."),
      v("Was empfehlen Sie?", "¿Qué recomienda?", "🤔", "Was empfehlen Sie? Ich mag Fisch.", "¿Qué recomienda? Me gusta el pescado."),
      v("Ich esse kein Fleisch.", "No como carne.", "🥗", "Ich esse kein Fleisch. Ich nehme Gemüse.", "No como carne. Tomo verduras."),
      v("Das schmeckt sehr gut.", "Esto está muy rico.", "😋", "Das schmeckt sehr gut. Danke!", "Esto está muy rico. ¡Gracias!"),
    ], [
      cz("Ist der ___ frei?", "¿Está libre la mesa?", ["Tisch", "Hund", "Schuh", "Baum"], "Tisch", "Mesa."),
      cz("Ich möchte die ___, bitte.", "Quisiera la carta, por favor.", ["Speisekarte", "Straße", "Jacke", "Tasche"], "Speisekarte", "Carta."),
      cz("Wir möchten ___.", "Queremos pedir.", ["bestellen", "schlafen", "laufen", "malen"], "bestellen", "Pedir."),
      cz("Das ___ sehr gut.", "Esto está muy rico.", ["schmeckt", "schläft", "läuft", "liest"], "schmeckt", "«schmecken»."),
      { kind: "build", es: "No como carne", answer: "Ich esse kein Fleisch", extra: ["Du", "isst", "Fisch"] },
      { kind: "write", es: "Preguntá qué recomienda.", references: ["Was empfehlen Sie", "Was empfehlen Sie?"] },
      { kind: "dictation", de: "Wir möchten bestellen", es: "Queremos pedir" },
      { kind: "speak", de: "Ich möchte die Speisekarte, bitte", es: "Quisiera la carta, por favor" },
    ], "En el restaurante", "Una clienta y un mozo", [
      ["f", "Frau Beck", "Guten Abend. Ist der Tisch frei?", "Buenas noches. ¿Está libre la mesa?"],
      ["m", "Herr Neumann", "Ja, bitte. Hier ist die Speisekarte.", "Sí, por favor. Aquí está la carta."],
      ["f", "Frau Beck", "Danke. Ich esse kein Fleisch. Was empfehlen Sie?", "Gracias. No como carne. ¿Qué recomienda?"],
      ["m", "Herr Neumann", "Die Gemüsesuppe. Sie schmeckt sehr gut.", "La sopa de verduras. Está muy rica."],
    ], [
      ch("¿Qué pregunta Frau Beck primero?", ["Si la mesa está libre", "El precio", "La hora", "Si hay torta"], "«Ist der Tisch frei?»"),
      ch("¿Qué no come ella?", ["Carne", "Pescado", "Verduras", "Pan"], "«kein Fleisch»"),
      tf("El mozo recomienda una sopa.", true, "«Gemüsesuppe»"),
    ], ["«Ich möchte…» y «Wir möchten…» son las dos frases clave para pedir con cortesía."], []),
  ], "Sos un mozo/a alemán/a. Tratás de usted. Le das una mesa al usuario, le ofrecés la carta, tomás el pedido y recomendás un plato.", "Guten Abend! Wie viele Personen sind Sie?", "¡Buenas noches! ¿Cuántas personas son?"),

  unit("preis-a1", "Comprar ropa", "👕", "A1", "Preguntar por un artículo y decidir si lo comprás.", [
    lesson("a1-pr-kaufen", "En la tienda", "Mirar, preguntar y decidir una compra.", "🛍️", [
      v("Ich schaue nur.", "Solo estoy mirando.", "👀", "Ich schaue nur. Danke!", "Solo estoy mirando. ¡Gracias!"),
      v("Ich suche eine Jacke.", "Busco una campera.", "🧥", "Ich suche eine Jacke. Sie soll warm sein.", "Busco una campera. Tiene que ser abrigada."),
      v("Haben Sie das in Blau?", "¿Lo tienen en azul?", "🔵", "Haben Sie das in Blau? Rot gefällt mir nicht.", "¿Lo tienen en azul? El rojo no me gusta."),
      v("Das gefällt mir.", "Eso me gusta.", "😍", "Das gefällt mir. Die Farbe ist schön.", "Eso me gusta. El color es lindo."),
      v("Haben Sie etwas Billigeres?", "¿Tienen algo más barato?", "💶", "Haben Sie etwas Billigeres? Das ist teuer.", "¿Tienen algo más barato? Esto es caro."),
      v("Ich nehme es.", "Me lo llevo.", "✅", "Ich nehme es. Ich zahle mit Bargeld.", "Me lo llevo. Pago en efectivo."),
    ], [
      cz("Ich ___ nur.", "Solo estoy mirando.", ["schaue", "esse", "laufe", "male"], "schaue", "«schauen»."),
      cz("Ich suche eine ___.", "Busco una campera.", ["Jacke", "Katze", "Straße", "Suppe"], "Jacke", "Prenda."),
      cz("Haben Sie das in ___?", "¿Lo tienen en azul?", ["Blau", "Wasser", "Brot", "Tisch"], "Blau", "Color."),
      cz("Das ___ mir.", "Eso me gusta.", ["gefällt", "schläft", "läuft", "liest"], "gefällt", "«gefallen»."),
      { kind: "build", es: "Me lo llevo", answer: "Ich nehme es", extra: ["Du", "nimmst", "sie"] },
      { kind: "write", es: "Preguntá si tienen algo más barato.", references: ["Haben Sie etwas Billigeres", "Haben Sie etwas Billigeres?"] },
      { kind: "dictation", de: "Das gefällt mir", es: "Eso me gusta" },
      { kind: "speak", de: "Ich suche eine Jacke", es: "Busco una campera" },
    ], "En una tienda", "Una clienta y un vendedor", [
      ["f", "Frau Lenz", "Guten Tag. Ich suche eine Jacke.", "Buen día. Busco una campera."],
      ["m", "Herr Roth", "Gern. Diese hier ist neu.", "Con gusto. Esta es nueva."],
      ["f", "Frau Lenz", "Das gefällt mir. Haben Sie das in Blau?", "Eso me gusta. ¿Lo tienen en azul?"],
      ["m", "Herr Roth", "Ja. Hier bitte.", "Sí. Aquí tiene."],
    ], [
      ch("¿Qué busca Frau Lenz?", ["Una campera", "Un pantalón", "Zapatos", "Un bolso"], "«Jacke»"),
      ch("¿En qué color la quiere?", ["Azul", "Rojo", "Negro", "Verde"], "«in Blau»"),
      tf("El vendedor no tiene el color.", false, "«Ja. Hier bitte»"),
    ], ["«Ich schaue nur» es la frase perfecta para que no te molesten en una tienda."], []),
  ], "Sos un/a vendedor/a alemán/a de ropa. Tratás de usted. Preguntás qué busca el usuario, ofrecés colores y precios y cerrás la compra.", "Guten Tag! Kann ich Ihnen helfen?", "¡Buen día! ¿Puedo ayudarle?"),
];

export const PACK_LEBEN_21: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
