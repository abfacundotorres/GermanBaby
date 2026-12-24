// A1: panadería, hotel, fin de semana y un regalo.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("baeckerei-a1", "En la panadería", "🥐", "A1", "Pedir pan y tortas con frases simples.", [
    lesson("a1-bk-brot", "Pan para el desayuno", "Pedir, preguntar el precio y terminar la compra.", "🥖", [
      v("Ich möchte vier Brötchen, bitte.", "Quisiera cuatro pancitos, por favor.", "🥖", "Ich möchte vier Brötchen, bitte. Und einen Kaffee.", "Quisiera cuatro pancitos, por favor. Y un café."),
      v("Ist das Brot frisch?", "¿El pan es fresco?", "🍞", "Ist das Brot frisch? Ja, es ist noch warm.", "¿El pan es fresco? Sí, todavía está calentito."),
      v("Was kostet der Kuchen?", "¿Cuánto cuesta la torta?", "🍰", "Was kostet der Kuchen? Er sieht gut aus.", "¿Cuánto cuesta la torta? Tiene buena pinta."),
      v("Ich nehme ein Stück Kuchen.", "Llevo una porción de torta.", "🍽️", "Ich nehme ein Stück Kuchen. Mein Bruder nimmt auch eins.", "Llevo una porción de torta. Mi hermano también lleva una."),
      v("Möchten Sie sonst noch etwas?", "¿Quiere algo más?", "❓", "Möchten Sie sonst noch etwas? Vielleicht einen Tee?", "¿Quiere algo más? ¿Quizás un té?"),
      v("Nein danke, das ist alles.", "No, gracias, eso es todo.", "✅", "Nein danke, das ist alles. Hier sind zehn Euro.", "No, gracias, eso es todo. Acá tiene diez euros."),
    ], [
      cz("Ich ___ vier Brötchen, bitte.", "Quisiera cuatro pancitos, por favor.", ["möchte", "möchtest", "bin", "heiße"], "möchte", "«ich möchte» para pedir con amabilidad."),
      cz("Ist das Brot ___?", "¿El pan es fresco?", ["frisch", "alt", "teuer", "groß"], "frisch", "Recién hecho."),
      cz("Was ___ der Kuchen?", "¿Cuánto cuesta la torta?", ["kostet", "kosten", "kommt", "macht"], "kostet", "Una sola cosa: «kostet»."),
      cz("Ich nehme ein ___ Kuchen.", "Llevo una porción de torta.", ["Stück", "Glas", "Kilo", "Brot"], "Stück", "Una porción, un pedazo."),
      { kind: "build", es: "¿Quiere algo más?", answer: "Möchten Sie sonst noch etwas", extra: ["du", "möchte", "nichts"] },
      { kind: "write", es: "Preguntá cuánto cuesta la torta.", references: ["Was kostet der Kuchen", "Wie viel kostet der Kuchen"] },
      { kind: "dictation", de: "Ist das Brot frisch", es: "¿El pan es fresco?" },
      { kind: "speak", de: "Ich möchte vier Brötchen, bitte", es: "Quisiera cuatro pancitos, por favor" },
    ], "En la panadería", "Un cliente y una vendedora", [
      ["f", "Frau Beck", "Guten Morgen! Was möchten Sie?", "¡Buen día! ¿Qué desea?"],
      ["m", "Tom", "Guten Morgen! Ich möchte vier Brötchen, bitte. Was kostet der Kuchen?", "¡Buen día! Quisiera cuatro pancitos, por favor. ¿Cuánto cuesta la torta?"],
      ["f", "Frau Beck", "Ein Stück kostet drei Euro. Möchten Sie sonst noch etwas?", "Una porción cuesta tres euros. ¿Quiere algo más?"],
      ["m", "Tom", "Ich nehme ein Stück Kuchen. Das ist alles.", "Llevo una porción de torta. Eso es todo."],
    ], [
      ch("¿Cuántos pancitos quiere Tom?", ["Cuatro", "Tres", "Dos", "Diez"], "«vier Brötchen»"),
      ch("¿Cuánto cuesta una porción de torta?", ["Tres euros", "Cuatro euros", "Trece euros", "Un euro"], "«drei Euro»"),
      tf("Tom no compra torta.", false, "«Ich nehme ein Stück Kuchen»"),
    ], ["«das Brötchen» no cambia en plural: «ein Brötchen», «vier Brötchen»."], []),
  ], "Sos un/a vendedor/a de una panadería alemana. Tratás de usted. Hablás despacio con el usuario, le preguntás qué quiere y le decís el precio.", "Guten Morgen! Was möchten Sie?", "¡Buen día! ¿Qué desea?"),

  unit("hotel-a1", "En el hotel", "🏨", "A1", "Pedir una habitación y preguntar por el desayuno.", [
    lesson("a1-ho-zimmer", "Una noche en el hotel", "Preguntar si hay lugar, decir cuánto te quedás y pedir la llave.", "🛎️", [
      v("Haben Sie ein Zimmer frei?", "¿Tiene una habitación libre?", "🏨", "Haben Sie ein Zimmer frei? Wir sind zwei Personen.", "¿Tiene una habitación libre? Somos dos personas."),
      v("Wir bleiben zwei Nächte.", "Nos quedamos dos noches.", "🌙", "Wir bleiben zwei Nächte. Am Sonntag fahren wir nach Hause.", "Nos quedamos dos noches. El domingo volvemos a casa."),
      v("Wann gibt es Frühstück?", "¿A qué hora es el desayuno?", "🥐", "Wann gibt es Frühstück? Ab sieben Uhr?", "¿A qué hora es el desayuno? ¿Desde las siete?"),
      v("Ihr Zimmer ist im zweiten Stock.", "Su habitación está en el segundo piso.", "🛗", "Ihr Zimmer ist im zweiten Stock. Es hat ein Bad.", "Su habitación está en el segundo piso. Tiene baño."),
      v("Hier ist Ihr Schlüssel.", "Acá está su llave.", "🔑", "Hier ist Ihr Schlüssel. Gute Nacht!", "Acá está su llave. ¡Buenas noches!"),
      v("Das Zimmer ist klein, aber schön.", "La habitación es chica, pero linda.", "🛏️", "Das Zimmer ist klein, aber schön. Das Bett ist gut.", "La habitación es chica, pero linda. La cama es buena."),
    ], [
      cz("Haben Sie ein Zimmer ___?", "¿Tiene una habitación libre?", ["frei", "neu", "klein", "fertig"], "frei", "Libre."),
      cz("Wir ___ zwei Nächte.", "Nos quedamos dos noches.", ["bleiben", "bleibt", "gehen", "kommen"], "bleiben", "Con «wir» el verbo termina en -en."),
      cz("Wann gibt es ___?", "¿A qué hora es el desayuno?", ["Frühstück", "Mittagessen", "Kaffee", "Musik"], "Frühstück", "La comida de la mañana."),
      cz("Hier ist Ihr ___.", "Acá está su llave.", ["Schlüssel", "Kaffee", "Koffer", "Zimmer"], "Schlüssel", "Abre la puerta."),
      { kind: "build", es: "La habitación es chica, pero linda", answer: "Das Zimmer ist klein, aber schön", extra: ["Der", "sind", "groß"] },
      { kind: "write", es: "Preguntá a qué hora es el desayuno.", references: ["Wann gibt es Frühstück", "Um wie viel Uhr gibt es Frühstück"] },
      { kind: "dictation", de: "Wir bleiben zwei Nächte", es: "Nos quedamos dos noches" },
      { kind: "speak", de: "Haben Sie ein Zimmer frei", es: "¿Tiene una habitación libre?" },
    ], "En la recepción", "Una turista y un recepcionista", [
      ["f", "Eva", "Guten Abend. Haben Sie ein Zimmer frei?", "Buenas noches. ¿Tiene una habitación libre?"],
      ["m", "Herr Roth", "Ja. Wie lange bleiben Sie?", "Sí. ¿Cuánto tiempo se quedan?"],
      ["f", "Eva", "Wir bleiben zwei Nächte. Wann gibt es Frühstück?", "Nos quedamos dos noches. ¿A qué hora es el desayuno?"],
      ["m", "Herr Roth", "Um acht. Hier ist Ihr Schlüssel. Ihr Zimmer ist im zweiten Stock.", "A las ocho. Acá está su llave. Su habitación está en el segundo piso."],
    ], [
      ch("¿Cuántas noches se queda Eva?", ["Dos", "Una", "Ocho", "Siete"], "«zwei Nächte»"),
      ch("¿A qué hora es el desayuno?", ["A las ocho", "A las siete", "A las dos", "A las diez"], "«Um acht»"),
      tf("La habitación está en el segundo piso.", true, "«im zweiten Stock»"),
    ], ["En Alemania la planta baja es «Erdgeschoss» y el primer piso, «erster Stock»: igual que en Argentina."], []),
  ], "Sos un/a recepcionista de un hotel alemán. Tratás de usted. Hablás despacio con el usuario y le preguntás cuántas personas son y cuántas noches se quedan.", "Guten Abend! Möchten Sie ein Zimmer?", "¡Buenas noches! ¿Quiere una habitación?"),

  unit("wochenende-a1", "Mi fin de semana", "🎉", "A1", "Contar qué hacés el sábado y el domingo.", [
    lesson("a1-wo-plan", "Sábado y domingo", "Decir qué planes tenés y preguntar por los del otro.", "📅", [
      v("Was machst du am Wochenende?", "¿Qué hacés el fin de semana?", "📅", "Was machst du am Wochenende? Hast du Zeit?", "¿Qué hacés el fin de semana? ¿Tenés tiempo?"),
      v("Am Samstag schlafe ich lange.", "El sábado duermo hasta tarde.", "😴", "Am Samstag schlafe ich lange. Dann trinke ich Kaffee.", "El sábado duermo hasta tarde. Después tomo un café."),
      v("Am Sonntag besuche ich meine Eltern.", "El domingo visito a mis padres.", "👪", "Am Sonntag besuche ich meine Eltern. Wir essen zusammen.", "El domingo visito a mis padres. Comemos juntos."),
      v("Wir sehen einen Film.", "Miramos una película.", "🎬", "Wir sehen einen Film. Er ist sehr lustig.", "Miramos una película. Es muy divertida."),
      v("Heute bleibe ich zu Hause.", "Hoy me quedo en casa.", "🏠", "Heute bleibe ich zu Hause. Ich bin müde.", "Hoy me quedo en casa. Estoy cansado."),
      v("Das Wochenende ist zu kurz.", "El fin de semana es demasiado corto.", "⏰", "Das Wochenende ist zu kurz. Am Montag arbeite ich.", "El fin de semana es demasiado corto. El lunes trabajo."),
    ], [
      cz("Was machst du ___ Wochenende?", "¿Qué hacés el fin de semana?", ["am", "im", "um", "in"], "am", "Con días y con «Wochenende»: «am»."),
      cz("Am Samstag ___ ich lange.", "El sábado duermo hasta tarde.", ["schlafe", "schläft", "arbeite", "lese"], "schlafe", "Con «ich» el verbo termina en -e."),
      cz("Am Sonntag besuche ich meine ___.", "El domingo visito a mis padres.", ["Eltern", "Kinder", "Freunde", "Lehrer"], "Eltern", "Madre y padre."),
      cz("Heute bleibe ich ___ Hause.", "Hoy me quedo en casa.", ["zu", "nach", "in", "am"], "zu", "«zu Hause» = en casa; «nach Hause» = hacia casa."),
      { kind: "build", es: "Miramos una película", answer: "Wir sehen einen Film", extra: ["ein", "sieht", "Buch"] },
      { kind: "write", es: "Preguntale a un amigo qué hace el fin de semana.", references: ["Was machst du am Wochenende", "Was machst du dieses Wochenende"] },
      { kind: "dictation", de: "Am Sonntag besuche ich meine Eltern", es: "El domingo visito a mis padres" },
      { kind: "speak", de: "Das Wochenende ist zu kurz", es: "El fin de semana es demasiado corto" },
    ], "Viernes a la tarde", "Dos compañeros de trabajo", [
      ["m", "Jan", "Endlich Freitag! Was machst du am Wochenende?", "¡Por fin viernes! ¿Qué hacés el fin de semana?"],
      ["f", "Lea", "Am Samstag schlafe ich lange. Am Sonntag besuche ich meine Eltern. Und du?", "El sábado duermo hasta tarde. El domingo visito a mis padres. ¿Y vos?"],
      ["m", "Jan", "Meine Freunde kommen. Wir sehen einen Film.", "Vienen mis amigos. Miramos una película."],
      ["f", "Lea", "Schön! Das Wochenende ist zu kurz.", "¡Qué lindo! El fin de semana es demasiado corto."],
    ], [
      ch("¿Qué hace Lea el domingo?", ["Visita a sus padres", "Trabaja", "Duerme hasta tarde", "Mira una película"], "«Am Sonntag besuche ich meine Eltern»"),
      ch("¿Quién va a lo de Jan?", ["Sus amigos", "Sus padres", "Lea", "Nadie"], "«Meine Freunde kommen»"),
      tf("Jan mira una película con sus amigos.", true, "«Wir sehen einen Film»"),
    ], ["Si empezás con el día, el verbo sigue en segundo lugar: «Am Samstag schlafe ich lange»."], []),
  ], "Sos un/a compañero/a de trabajo alemán/a. Tuteás (du). Es viernes. Hablás despacio con el usuario y le preguntás qué hace el sábado y el domingo.", "Hallo! Was machst du am Wochenende?", "¡Hola! ¿Qué hacés el fin de semana?"),

  unit("geschenk-a1", "Un regalo", "🎁", "A1", "Elegir un regalo y entregarlo.", [
    lesson("a1-gs-mutter", "Algo para mamá", "Decir para quién es el regalo y qué le gusta a esa persona.", "💐", [
      v("Ich suche ein Geschenk für meine Mutter.", "Busco un regalo para mi madre.", "🎁", "Ich suche ein Geschenk für meine Mutter. Sie hat morgen Geburtstag.", "Busco un regalo para mi madre. Mañana es su cumpleaños."),
      v("Meine Mutter mag Blumen.", "A mi madre le gustan las flores.", "💐", "Meine Mutter mag Blumen. Sie hat einen Garten.", "A mi madre le gustan las flores. Tiene un jardín."),
      v("Sie liest gern Bücher.", "A ella le gusta leer libros.", "📚", "Sie liest gern Bücher. Sie hat viele Bücher zu Hause.", "A ella le gusta leer libros. Tiene muchos libros en casa."),
      v("Das Geschenk kostet zwanzig Euro.", "El regalo cuesta veinte euros.", "💶", "Das Geschenk kostet zwanzig Euro. Das ist nicht teuer.", "El regalo cuesta veinte euros. No es caro."),
      v("Das ist für dich.", "Esto es para vos.", "🤲", "Das ist für dich. Es ist ein Buch.", "Esto es para vos. Es un libro."),
      v("Vielen Dank, das ist sehr schön!", "¡Muchas gracias, es muy lindo!", "😊", "Vielen Dank, das ist sehr schön! Ich lese gern.", "¡Muchas gracias, es muy lindo! Me gusta leer."),
    ], [
      cz("Ich suche ein Geschenk ___ meine Mutter.", "Busco un regalo para mi madre.", ["für", "mit", "von", "zu"], "für", "Para."),
      cz("Meine Mutter ___ Blumen.", "A mi madre le gustan las flores.", ["mag", "magst", "kauft", "hat"], "mag", "«mögen»: ich mag, du magst, sie mag."),
      cz("Sie ___ gern Bücher.", "A ella le gusta leer libros.", ["liest", "lese", "kauft", "schreibt"], "liest", "«lesen» cambia: sie liest."),
      cz("Das ist für ___.", "Esto es para vos.", ["dich", "du", "mich", "ihn"], "dich", "Después de «für»: «dich»."),
      { kind: "build", es: "El regalo cuesta veinte euros", answer: "Das Geschenk kostet zwanzig Euro", extra: ["Der", "kosten", "zwölf"] },
      { kind: "write", es: "Decí que buscás un regalo para tu madre.", references: ["Ich suche ein Geschenk für meine Mutter", "Ich suche etwas für meine Mutter"] },
      { kind: "dictation", de: "Meine Mutter mag Blumen", es: "A mi madre le gustan las flores" },
      { kind: "speak", de: "Vielen Dank, das ist sehr schön", es: "¡Muchas gracias, es muy lindo!" },
    ], "En la tienda", "Un cliente y una vendedora", [
      ["m", "Jan", "Guten Tag. Ich suche ein Geschenk für meine Mutter.", "Buen día. Busco un regalo para mi madre."],
      ["f", "Frau Lenz", "Gern. Was mag Ihre Mutter?", "Con gusto. ¿Qué le gusta a su madre?"],
      ["m", "Jan", "Sie liest gern Bücher.", "Le gusta leer libros."],
      ["f", "Frau Lenz", "Dieses Buch ist neu. Es kostet zwanzig Euro.", "Este libro es nuevo. Cuesta veinte euros."],
      ["m", "Jan", "Sehr gut, ich nehme es.", "Muy bien, lo llevo."],
    ], [
      ch("¿Para quién es el regalo?", ["Para la madre de Jan", "Para Frau Lenz", "Para un amigo", "Para su hermana"], "«für meine Mutter»"),
      ch("¿Qué compra Jan?", ["Un libro", "Flores", "Una torta", "Una lámpara"], "«Dieses Buch … ich nehme es»"),
      tf("El libro cuesta doce euros.", false, "«zwanzig Euro»"),
    ], ["Después de «für» va el acusativo: «für mich», «für dich», «für meine Mutter»."], []),
  ], "Sos un/a vendedor/a alemán/a en una tienda de regalos. Tratás de usted. Hablás despacio con el usuario y le preguntás para quién es el regalo y qué le gusta a esa persona.", "Guten Tag! Suchen Sie ein Geschenk?", "¡Buen día! ¿Busca un regalo?"),
];

export const PACK_LEBEN_41: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
