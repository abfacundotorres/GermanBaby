// A1: supermercado, tren, cumpleaños y teléfono (frases de supervivencia).
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("markt-a1", "En el supermercado", "🛒", "A1", "Comprar cantidades simples y pagar.", [
    lesson("a1-ma-einkauf", "Hacer las compras", "Pedir cantidades y preguntar por productos.", "🍎", [
      v("Ich hätte gern ein Kilo Äpfel.", "Quisiera un kilo de manzanas.", "🍎", "Ich hätte gern ein Kilo Äpfel. Sie sind frisch.", "Quisiera un kilo de manzanas. Son frescas."),
      v("Haben Sie Milch?", "¿Tiene leche?", "🥛", "Haben Sie Milch? Ich brauche zwei Liter.", "¿Tiene leche? Necesito dos litros."),
      v("Wo ist die Kasse?", "¿Dónde está la caja?", "💳", "Wo ist die Kasse? Ich möchte bezahlen.", "¿Dónde está la caja? Quiero pagar."),
      v("Ich nehme das Brot.", "Llevo el pan.", "🍞", "Ich nehme das Brot. Es riecht gut.", "Llevo el pan. Huele bien."),
      v("Ist das frisch?", "¿Es fresco?", "🥬", "Ist das frisch? Ich kaufe es für heute.", "¿Es fresco? Lo compro para hoy."),
      v("Ich zahle mit Karte.", "Pago con tarjeta.", "💳", "Ich zahle mit Karte. Das geht schnell.", "Pago con tarjeta. Es rápido."),
    ], [
      cz("Ich hätte gern ein Kilo ___.", "Quisiera un kilo de manzanas.", ["Äpfel", "Autos", "Stühle", "Schuhe"], "Äpfel", "Fruta."),
      cz("Haben Sie ___?", "¿Tiene leche?", ["Milch", "Tisch", "Hose", "Auto"], "Milch", "Bebida."),
      cz("Wo ist die ___?", "¿Dónde está la caja?", ["Kasse", "Katze", "Tasse", "Hose"], "Kasse", "Para pagar."),
      cz("Ich zahle mit ___.", "Pago con tarjeta.", ["Karte", "Hund", "Stuhl", "Bett"], "Karte", "Medio de pago."),
      { kind: "build", es: "Llevo el pan", answer: "Ich nehme das Brot", extra: ["Du", "nimmst", "Käse"] },
      { kind: "write", es: "Preguntá si tienen leche.", references: ["Haben Sie Milch", "Haben Sie Milch?"] },
      { kind: "dictation", de: "Ist das frisch", es: "¿Es fresco?" },
      { kind: "speak", de: "Ich hätte gern ein Kilo Äpfel", es: "Quisiera un kilo de manzanas" },
    ], "En el supermercado", "Una clienta y un empleado", [
      ["f", "Anna", "Guten Tag. Haben Sie Milch? Ist das frisch?", "Buen día. ¿Tiene leche? ¿Es fresca?"],
      ["m", "Herr Neumann", "Ja, sehr frisch. Hier bitte.", "Sí, muy fresca. Aquí tiene."],
      ["f", "Anna", "Ich hätte gern auch ein Kilo Äpfel. Wo ist die Kasse?", "Quisiera también un kilo de manzanas. ¿Dónde está la caja?"],
      ["m", "Herr Neumann", "Dort links.", "Allí a la izquierda."],
    ], [
      ch("¿Qué pregunta Anna primero?", ["Si hay leche", "Por el pan", "Por la hora", "Por el baño"], "«Haben Sie Milch?»"),
      ch("¿Qué más quiere?", ["Un kilo de manzanas", "Un litro de agua", "Pan", "Queso"], "«ein Kilo Äpfel»"),
      tf("La caja está a la derecha.", false, "«links»"),
    ], ["Para pedir cantidades se usa «ein Kilo …» o «zwei Liter …» sin preposición."], []),
  ], "Sos un/a empleado/a de supermercado alemán/a. Tratás de usted. Hablás despacio con el usuario y le preguntás qué necesita, cuánto quiere y cómo paga.", "Guten Tag! Kann ich helfen?", "¡Buen día! ¿Puedo ayudar?"),

  unit("zug-a1", "En la estación", "🚉", "A1", "Comprar un pasaje y preguntar por el andén.", [
    lesson("a1-zu-karte", "Viajar en tren", "Pedir pasaje, andén y regreso.", "🎫", [
      v("Eine Fahrkarte nach Berlin, bitte.", "Un pasaje a Berlín, por favor.", "🎫", "Eine Fahrkarte nach Berlin, bitte. Für heute.", "Un pasaje a Berlín, por favor. Para hoy."),
      v("Welcher Bahnsteig?", "¿Qué andén?", "🛤️", "Welcher Bahnsteig? Ich finde ihn nicht.", "¿Qué andén? No lo encuentro."),
      v("Hin und zurück, bitte.", "Ida y vuelta, por favor.", "↔️", "Hin und zurück, bitte. Am Abend fahre ich zurück.", "Ida y vuelta, por favor. De noche regreso."),
      v("Der Zug kommt später.", "El tren llega más tarde.", "⏰", "Der Zug kommt später. Wir warten.", "El tren llega más tarde. Esperamos."),
      v("Ich steige in Köln aus.", "Me bajo en Colonia.", "🚪", "Ich steige in Köln aus. Das ist die nächste Haltestelle.", "Me bajo en Colonia. Es la próxima parada."),
      v("Ist hier noch frei?", "¿Está libre acá?", "💺", "Ist hier noch frei? Ich möchte sitzen.", "¿Está libre acá? Quiero sentarme."),
    ], [
      cz("Eine ___ nach Berlin, bitte.", "Un pasaje a Berlín, por favor.", ["Fahrkarte", "Tasche", "Hose", "Katze"], "Fahrkarte", "Boleto."),
      cz("Welcher ___?", "¿Qué andén?", ["Bahnsteig", "Tisch", "Hund", "Garten"], "Bahnsteig", "Dónde sale."),
      cz("Hin und ___, bitte.", "Ida y vuelta, por favor.", ["zurück", "heute", "gern", "schnell"], "zurück", "Regreso."),
      cz("Der Zug kommt ___.", "El tren llega más tarde.", ["später", "rot", "süß", "leise"], "später", "«spät» = tarde; «später» = más tarde."),
      { kind: "build", es: "Me bajo en Colonia", answer: "Ich steige in Köln aus", extra: ["Du", "steigst", "Bonn"] },
      { kind: "write", es: "Pedí un pasaje de ida y vuelta.", references: ["Hin und zurück, bitte", "Hin und zurück bitte"] },
      { kind: "dictation", de: "Welcher Bahnsteig", es: "¿Qué andén?" },
      { kind: "speak", de: "Eine Fahrkarte nach Berlin, bitte", es: "Un pasaje a Berlín, por favor" },
    ], "En la boletería", "Un viajero y una empleada", [
      ["m", "Tom", "Eine Fahrkarte nach Berlin, bitte. Hin und zurück.", "Un pasaje a Berlín, por favor. Ida y vuelta."],
      ["f", "Frau Beck", "Das macht neunzig Euro.", "Son noventa euros."],
      ["m", "Tom", "Welcher Bahnsteig?", "¿Qué andén?"],
      ["f", "Frau Beck", "Bahnsteig fünf. Der Zug kommt aber später.", "Andén cinco. Pero el tren llega más tarde."],
    ], [
      ch("¿Adónde viaja Tom?", ["A Berlín", "A Viena", "A Roma", "A Colonia"], "«nach Berlin»"),
      ch("¿Qué andén es?", ["El cinco", "El uno", "El diez", "El tres"], "«Bahnsteig fünf»"),
      tf("El tren llega a tiempo.", false, "«kommt aber später»"),
    ], ["«Hin und zurück» significa ida y vuelta."], []),
  ], "Sos un/a empleado/a alemán/a de una estación. Tratás de usted. Hablás despacio con el usuario y le preguntás adónde viaja, si es ida y vuelta y le decís el andén.", "Guten Tag! Wohin möchten Sie fahren?", "¡Buen día! ¿Adónde quiere viajar?"),

  unit("geburtstag-a1", "Mi cumpleaños", "🎂", "A1", "Invitar y agradecer en una fiesta de cumpleaños.", [
    lesson("a1-ge-feier", "La fiesta", "Hablar de tu edad y de la fiesta.", "🎉", [
      v("Ich habe Geburtstag.", "Es mi cumpleaños.", "🎂", "Ich habe Geburtstag. Ich bin glücklich.", "Es mi cumpleaños. Estoy feliz."),
      v("Ich werde dreißig.", "Voy a cumplir treinta.", "3️⃣", "Ich werde dreißig. Das ist eine große Zahl.", "Voy a cumplir treinta. Es un número grande."),
      v("Wir feiern am Samstag.", "Festejamos el sábado.", "🥳", "Wir feiern am Samstag. Kommst du?", "Festejamos el sábado. ¿Venís?"),
      v("Hier ist mein Geschenk für dich.", "Aquí está mi regalo para vos.", "🎁", "Hier ist mein Geschenk für dich. Ich hoffe, es gefällt dir.", "Aquí está mi regalo para vos. Espero que te guste."),
      v("Vielen Dank für das Geschenk.", "Muchas gracias por el regalo.", "🙏", "Vielen Dank für das Geschenk. Es ist wunderbar.", "Muchas gracias por el regalo. Es maravilloso."),
      v("Der Kuchen ist lecker.", "La torta es rica.", "🍰", "Der Kuchen ist lecker. Ich nehme noch ein Stück.", "La torta es rica. Tomo otro trozo."),
    ], [
      cz("Ich habe heute ___.", "Hoy es mi cumpleaños.", ["Geburtstag", "Schuhe", "Tische", "Hunde"], "Geburtstag", "Fecha especial."),
      cz("Ich ___ dreißig.", "Voy a cumplir treinta.", ["werde", "esse", "gehe", "sehe"], "werde", "«werden»."),
      cz("Wir ___ am Samstag.", "Festejamos el sábado.", ["feiern", "essen", "lesen", "tanzen"], "feiern", "Celebrar."),
      cz("Vielen Dank für das ___.", "Muchas gracias por el regalo.", ["Geschenk", "Fenster", "Auto", "Bett"], "Geschenk", "Regalo."),
      { kind: "build", es: "La torta es rica", answer: "Der Kuchen ist lecker", extra: ["Die", "sind", "kalt"] },
      { kind: "write", es: "Decí que es tu cumpleaños.", references: ["Ich habe Geburtstag", "Ich habe heute Geburtstag"] },
      { kind: "dictation", de: "Wir feiern am Samstag", es: "Festejamos el sábado" },
      { kind: "speak", de: "Vielen Dank für das Geschenk", es: "Muchas gracias por el regalo" },
    ], "En la fiesta", "Dos amigos celebran", [
      ["f", "Lea", "Ich habe Geburtstag. Ich werde dreißig. Wir feiern am Samstag.", "Es mi cumpleaños. Voy a cumplir treinta. Festejamos el sábado."],
      ["m", "Jan", "Hier ist mein Geschenk für dich.", "Aquí está mi regalo para vos."],
      ["f", "Lea", "Vielen Dank für das Geschenk! Der Kuchen ist lecker.", "¡Muchas gracias por el regalo! La torta es rica."],
      ["m", "Jan", "Ich nehme noch ein Stück.", "Tomo otro trozo."],
    ], [
      ch("¿Cuántos años cumple Lea?", ["Treinta", "Veinte", "Diez", "Cuarenta"], "«dreißig»"),
      ch("¿Qué le da Jan?", ["Un regalo", "Una torta", "Flores", "Dinero"], "«Geschenk»"),
      tf("La torta no es rica.", false, "«lecker»"),
    ], ["En Alemania se canta y se invita la torta el día del cumpleaños: la persona que cumple años invita."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás cuándo es su cumpleaños, cuántos años cumple y cómo lo festeja.", "Hallo! Wann hast du Geburtstag?", "¡Hola! ¿Cuándo es tu cumpleaños?"),

  unit("anruf-a1", "Una llamada", "📞", "A1", "Pedir hablar con alguien y dejar tu número.", [
    lesson("a1-an-telefon", "Hablar por teléfono", "Saludar, pedir con quién hablar y pasar tu número.", "☎️", [
      v("Kann ich bitte Herrn Roth sprechen?", "¿Puedo hablar con el señor Roth, por favor?", "📞", "Kann ich bitte Herrn Roth sprechen? Es ist wichtig.", "¿Puedo hablar con el señor Roth, por favor? Es importante."),
      v("Ich rufe dich später an.", "Te llamo más tarde.", "🔁", "Ich rufe dich später an. Jetzt habe ich keine Zeit.", "Te llamo más tarde. Ahora no tengo tiempo."),
      v("Wie ist deine Nummer?", "¿Cuál es tu número?", "🔢", "Wie ist deine Nummer? Ich schreibe sie auf.", "¿Cuál es tu número? Lo anoto."),
      v("Ich habe die falsche Nummer gewählt.", "Marqué el número equivocado.", "❌", "Ich habe die falsche Nummer gewählt. Entschuldigung.", "Marqué el número equivocado. Disculpe."),
      v("Ich verstehe dich nicht gut.", "No te entiendo bien.", "🔇", "Ich verstehe dich nicht gut. Sprich bitte langsamer.", "No te entiendo bien. Hablá más despacio, por favor."),
      v("Er ist gerade nicht da.", "Él no está en este momento.", "🚪", "Er ist gerade nicht da. Rufen Sie später an.", "Él no está en este momento. Llame más tarde."),
    ], [
      cz("Kann ich bitte Herrn Roth ___?", "¿Puedo hablar con el señor Roth, por favor?", ["sprechen", "essen", "laufen", "kaufen"], "sprechen", "Hablar."),
      cz("Ich ___ dich später an.", "Te llamo más tarde.", ["rufe", "esse", "gehe", "sehe"], "rufe", "«anrufen»."),
      cz("Wie ist deine ___?", "¿Cuál es tu número?", ["Nummer", "Tasche", "Hose", "Katze"], "Nummer", "Teléfono."),
      cz("Er ist gerade nicht ___.", "Él no está en este momento.", ["da", "gut", "rot", "kalt"], "da", "Presente."),
      { kind: "build", es: "Marqué el número equivocado", answer: "Ich habe die falsche Nummer gewählt", extra: ["Du", "hast", "richtige"] },
      { kind: "write", es: "Preguntá cuál es su número.", references: ["Wie ist deine Nummer", "Wie ist Ihre Nummer"] },
      { kind: "dictation", de: "Ich rufe dich später an", es: "Te llamo más tarde" },
      { kind: "speak", de: "Ich verstehe dich nicht gut", es: "No te entiendo bien" },
    ], "Por teléfono", "Dos personas hablan", [
      ["m", "Tom", "Hallo Anna, hier ist Tom. Kann ich bitte Frau Beck sprechen?", "Hola, Anna, habla Tom. ¿Puedo hablar con la señora Beck, por favor?"],
      ["f", "Anna", "Sie ist gerade nicht da. Sie ruft dich später an.", "Ella no está en este momento. Te llama más tarde."],
      ["f", "Anna", "Wie ist deine Nummer?", "¿Cuál es tu número?"],
      ["m", "Tom", "Null, eins, fünf, zwei.", "Cero, uno, cinco, dos."],
    ], [
      ch("¿Con quién quiere hablar Tom?", ["Con Frau Beck", "Con Herr Roth", "Con Anna", "Con nadie"], "«Frau Beck»"),
      ch("¿Qué va a hacer Frau Beck?", ["Llamar más tarde", "Colgar", "Viajar", "Dormir"], "«Sie ruft dich später an»"),
      tf("Frau Beck está presente.", false, "«nicht da»"),
    ], ["Al teléfono se usa «Kann ich bitte … sprechen?» para pedir con quién hablar."], []),
  ], "Sos un/a recepcionista alemán/a. Tratás de usted. Hablás despacio con el usuario que llama: le preguntás con quién quiere hablar y le pedís su número.", "Guten Tag! Mit wem möchten Sie sprechen?", "¡Buen día! ¿Con quién desea hablar?"),
];

export const PACK_LEBEN_29: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
