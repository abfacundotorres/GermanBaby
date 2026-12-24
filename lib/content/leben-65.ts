// A1: la escuela, la heladería, la pileta, comprar zapatos.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("schule-a1", "En la escuela", "🏫", "A1", "Hablar de materias, profesores y tareas.", [
    lesson("a1-sc-klasse", "Mi clase", "Decir qué materia te gusta y qué tenés que hacer.", "✏️", [
      v("Die Schule beginnt um acht.", "La escuela empieza a las ocho.", "🕗", "Die Schule beginnt um acht. Das ist sehr früh!", "La escuela empieza a las ocho. ¡Es muy temprano!"),
      v("Ich mag Mathematik nicht.", "No me gusta matemática.", "➗", "Ich mag Mathematik nicht. Musik ist besser.", "No me gusta matemática. Música es mejor."),
      v("Unsere Lehrerin ist lustig.", "Nuestra maestra es divertida.", "😄", "Unsere Lehrerin ist lustig. Sie heißt Frau Lenz.", "Nuestra maestra es divertida. Se llama señora Lenz."),
      v("Ich habe mein Buch vergessen.", "Me olvidé el libro.", "📕", "Ich habe mein Buch vergessen. Es ist zu Hause.", "Me olvidé el libro. Está en casa."),
      v("Hast du einen Stift für mich?", "¿Tenés una birome para mí?", "🖊️", "Hast du einen Stift für mich? Danke!", "¿Tenés una birome para mí? ¡Gracias!"),
      v("In meiner Klasse sind zwanzig Kinder.", "En mi clase hay veinte chicos.", "👧", "In meiner Klasse sind zwanzig Kinder. Wir sind sehr laut.", "En mi clase hay veinte chicos. Somos muy ruidosos."),
    ], [
      cz("Die Schule ___ um acht.", "La escuela empieza a las ocho.", ["beginnt", "beginne", "beginnen", "beginnst"], "beginnt", "sie → -t."),
      cz("Hast du ___ Stift für mich?", "¿Tenés una birome para mí?", ["einen", "ein", "eine", "einem"], "einen", "«der Stift», acusativo: einen."),
      cz("Ich ___ mein Buch vergessen.", "Me olvidé el libro.", ["habe", "bin", "hat", "ist"], "habe", "Perfekt con «haben»."),
      cz("In ___ Klasse sind zwanzig Kinder.", "En mi clase hay veinte chicos.", ["meiner", "meine", "mein", "meinen"], "meiner", "Dónde: dativo femenino."),
      { kind: "build", es: "Nuestra maestra es divertida", answer: "Unsere Lehrerin ist lustig", extra: ["Unser", "sind", "Lehrer"] },
      { kind: "write", es: "Decí que no te gusta matemática.", references: ["Ich mag Mathematik nicht", "Ich mag keine Mathematik"] },
      { kind: "dictation", de: "Ich habe mein Buch vergessen", es: "Me olvidé el libro" },
      { kind: "speak", de: "Hast du einen Stift für mich", es: "¿Tenés una birome para mí?" },
    ], "Sin nada", "Dos compañeros en clase", [
      ["m", "Tim", "Mia, hast du einen Stift für mich?", "Mia, ¿tenés una birome para mí?"],
      ["f", "Mia", "Ja, hier. Hast du dein Buch?", "Sí, acá. ¿Tenés el libro?"],
      ["m", "Tim", "Nein, ich habe mein Buch vergessen.", "No, me olvidé el libro."],
      ["f", "Mia", "Was ist denn in deiner Tasche?", "¿Y qué hay en tu mochila?"],
      ["m", "Tim", "Ein Apfel und meine Katze.", "Una manzana y mi gata."],
    ], [
      ch("¿Qué le pide Tim a Mia?", ["Una birome", "Un libro", "Una manzana", "Agua"], "«hast du einen Stift für mich?»"),
      ch("¿Qué hay en la mochila de Tim?", ["Una manzana y una gata", "Un libro", "Dos biromes", "Nada"], "«Ein Apfel und meine Katze»"),
      tf("Tim trajo su libro.", false, "«ich habe mein Buch vergessen»"),
    ], ["«mögen»: ich mag, du magst, er mag. «Ich mag Musik» = me gusta la música."], []),
  ], "Sos maestro/a en una escuela alemana. Tuteás (du). Hablás despacio, le preguntás al usuario qué materias le gustan, cómo es su clase y si hizo la tarea.", "Guten Morgen! Was ist heute dein erstes Fach?", "¡Buen día! ¿Cuál es hoy tu primera materia?"),

  unit("eis-a1", "En la heladería", "🍦", "A1", "Pedir un helado y elegir gustos.", [
    lesson("a1-ei-kugel", "Dos bochas, por favor", "Pedir gustos, preguntar precios y pagar.", "🍨", [
      v("Ich möchte zwei Kugeln, bitte.", "Quisiera dos bochas, por favor.", "🍨", "Ich möchte zwei Kugeln, bitte. Schokolade und Zitrone.", "Quisiera dos bochas, por favor. Chocolate y limón."),
      v("Im Becher oder in der Waffel?", "¿En vasito o en cucurucho?", "🍦", "Im Becher oder in der Waffel? Beides kostet gleich viel.", "¿En vasito o en cucurucho? Los dos cuestan lo mismo."),
      v("Eine Kugel kostet zwei Euro.", "Una bocha cuesta dos euros.", "💶", "Eine Kugel kostet zwei Euro. Das ist teuer!", "Una bocha cuesta dos euros. ¡Es caro!"),
      v("Welches Eis magst du?", "¿Qué helado te gusta?", "🤔", "Welches Eis magst du? Ich mag Erdbeere.", "¿Qué helado te gusta? A mí me gusta la frutilla."),
      v("Mit Sahne, bitte!", "¡Con crema, por favor!", "🥛", "Mit Sahne, bitte! Mit viel Sahne!", "¡Con crema, por favor! ¡Con mucha crema!"),
      v("Mein Eis ist schon weg.", "Ya no me queda helado.", "😋", "Mein Eis ist schon weg. Darf ich dein Eis probieren?", "Ya no me queda helado. ¿Puedo probar el tuyo?"),
    ], [
      cz("Eine Kugel ___ zwei Euro.", "Una bocha cuesta dos euros.", ["kostet", "kosten", "koste", "kostest"], "kostet", "sie → -t."),
      cz("Welches Eis ___ du?", "¿Qué helado te gusta?", ["magst", "mag", "mögen", "mögt"], "magst", "du magst."),
      cz("Ich möchte zwei ___, bitte.", "Quisiera dos bochas, por favor.", ["Kugeln", "Kugel", "Kuchen", "Kühe"], "Kugeln", "Plural: -n."),
      cz("___ Becher oder in der Waffel?", "¿En vasito o en cucurucho?", ["Im", "Am", "In", "Ins"], "Im", "«in dem» = «im»."),
      { kind: "build", es: "Ya no me queda helado", answer: "Mein Eis ist schon weg", extra: ["Meine", "noch", "sind"] },
      { kind: "write", es: "Pedí dos bochas, por favor.", references: ["Ich möchte zwei Kugeln, bitte", "Zwei Kugeln, bitte"] },
      { kind: "dictation", de: "Eine Kugel kostet zwei Euro", es: "Una bocha cuesta dos euros" },
      { kind: "speak", de: "Welches Eis magst du", es: "¿Qué helado te gusta?" },
    ], "El primero de la fila", "Una heladera y un cliente", [
      ["f", "Anna", "Hallo! Welches Eis möchten Sie?", "¡Hola! ¿Qué helado quiere?"],
      ["m", "Herr Roth", "Ich möchte zwei Kugeln, bitte. Schokolade.", "Quisiera dos bochas, por favor. Chocolate."],
      ["f", "Anna", "Und die zweite Kugel?", "¿Y la segunda bocha?"],
      ["m", "Herr Roth", "Auch Schokolade. Mit Sahne, bitte!", "También chocolate. ¡Con crema, por favor!"],
      ["f", "Anna", "Und für Ihre Frau?", "¿Y para su mujer?"],
      ["m", "Herr Roth", "Leise! Sie ist im Auto.", "¡Shh! Está en el auto."],
    ], [
      ch("¿Qué gustos pide?", ["Chocolate y chocolate", "Chocolate y limón", "Limón y frutilla", "Solo crema"], "«Auch Schokolade»"),
      ch("¿Dónde está su mujer?", ["En el auto", "En casa", "En la heladería", "En el trabajo"], "«Sie ist im Auto»"),
      tf("Pide el helado con crema.", true, "«Mit Sahne, bitte!»"),
    ], ["«Ich möchte …» es la forma amable de pedir; «Ich will …» suena brusco."], []),
  ], "Vendés helado en Alemania. Tratás de usted. Hablás despacio, le preguntás al usuario qué gustos quiere, cuántas bochas, vasito o cucurucho, y le decís el precio.", "Hallo! Was darf es sein?", "¡Hola! ¿Qué va a llevar?"),

  unit("schwimmbad-a1", "En la pileta", "🏊", "A1", "Decir si sabés nadar y qué necesitás.", [
    lesson("a1-sw-wasser", "El agua está fría", "Pedir una entrada, hablar del agua y de nadar.", "🩱", [
      v("Ich kann gut schwimmen.", "Sé nadar bien.", "🏊", "Ich kann gut schwimmen. Und du?", "Sé nadar bien. ¿Y vos?"),
      v("Das Wasser ist kalt!", "¡El agua está fría!", "🥶", "Das Wasser ist kalt! Ich gehe nicht rein.", "¡El agua está fría! No me meto."),
      v("Mein Handtuch ist nass.", "Mi toalla está mojada.", "🧖", "Mein Handtuch ist nass. Hast du noch eins?", "Mi toalla está mojada. ¿Tenés otra?"),
      v("Zwei Erwachsene und ein Kind, bitte.", "Dos adultos y un chico, por favor.", "🎟️", "Zwei Erwachsene und ein Kind, bitte. Was kostet das?", "Dos adultos y un chico, por favor. ¿Cuánto cuesta?"),
      v("Wo ist die Dusche?", "¿Dónde está la ducha?", "🚿", "Wo ist die Dusche? Dort links!", "¿Dónde está la ducha? ¡Ahí a la izquierda!"),
      v("Hier darf man nicht springen.", "Acá no se puede saltar.", "🚫", "Hier darf man nicht springen. Das Wasser ist nicht tief.", "Acá no se puede saltar. El agua no es profunda."),
    ], [
      cz("Ich ___ gut schwimmen.", "Sé nadar bien.", ["kann", "kannst", "können", "könnt"], "kann", "ich kann."),
      cz("___ Handtuch ist nass.", "Mi toalla está mojada.", ["Mein", "Meine", "Meinen", "Meiner"], "Mein", "«das Handtuch»: mein."),
      cz("Hier ___ man nicht springen.", "Acá no se puede saltar.", ["darf", "darfst", "dürfen", "dürft"], "darf", "Prohibición: «darf nicht»."),
      cz("Wo ___ die Dusche?", "¿Dónde está la ducha?", ["ist", "sind", "bin", "seid"], "ist", "Singular: ist."),
      { kind: "build", es: "El agua está fría", answer: "Das Wasser ist kalt", extra: ["Der", "warm", "sind"] },
      { kind: "write", es: "Decí que tu toalla está mojada.", references: ["Mein Handtuch ist nass", "Mein Handtuch ist ganz nass"] },
      { kind: "dictation", de: "Ich kann gut schwimmen", es: "Sé nadar bien" },
      { kind: "speak", de: "Hier darf man nicht springen", es: "Acá no se puede saltar" },
    ], "¿Te metés?", "Un papá y su hija en la pileta", [
      ["f", "Mia", "Komm, Papa! Das Wasser ist warm!", "¡Vení, papá! ¡El agua está calentita!"],
      ["m", "Papa", "Wirklich? Gut, ich komme … Ah! Das Wasser ist kalt!", "¿De verdad? Bueno, voy… ¡Ah! ¡El agua está fría!"],
      ["f", "Mia", "Ja, sehr kalt!", "¡Sí, muy fría!"],
      ["m", "Papa", "Ich brauche ein Handtuch. Und einen Kaffee.", "Necesito una toalla. Y un café."],
    ], [
      ch("¿Cómo está el agua en realidad?", ["Fría", "Caliente", "Tibia", "Sucia"], "«Das Wasser ist kalt!»"),
      ch("¿Qué quiere el papá?", ["Una toalla y un café", "Nadar más", "Un helado", "Una ducha"], "«ein Handtuch. Und einen Kaffee»"),
      tf("Mia le dijo la verdad a su papá.", false, "Dijo «warm», pero estaba fría."),
    ], ["«können» = saber hacer o poder; «dürfen» = tener permiso."], []),
  ], "Sos bañero/a en una pileta alemana. Tratás de usted. Hablás despacio, le preguntás al usuario si sabe nadar, le explicás las reglas y dónde está cada cosa.", "Guten Tag! Können Sie schwimmen?", "¡Buen día! ¿Sabe nadar?"),

  unit("schuhe-a1", "Zapatos nuevos", "👟", "A1", "Comprar zapatos: talle, color y precio.", [
    lesson("a1-su-laden", "Talle treinta y nueve", "Pedir un talle, probarte y decir cómo te quedan.", "👞", [
      v("Ich brauche neue Schuhe.", "Necesito zapatos nuevos.", "👟", "Ich brauche neue Schuhe. Meine sind kaputt.", "Necesito zapatos nuevos. Los míos están rotos."),
      v("Ich habe Größe neununddreißig.", "Calzo treinta y nueve.", "🔢", "Ich habe Größe neununddreißig. Oder vierzig?", "Calzo treinta y nueve. ¿O cuarenta?"),
      v("Die Schuhe sind zu klein.", "Los zapatos me quedan chicos.", "🤏", "Die Schuhe sind zu klein. Mein Fuß tut weh.", "Los zapatos me quedan chicos. Me duele el pie."),
      v("Haben Sie die auch in Schwarz?", "¿Los tiene también en negro?", "⚫", "Haben Sie die auch in Schwarz? Braun mag ich nicht.", "¿Los tiene también en negro? El marrón no me gusta."),
      v("Kann ich sie anprobieren?", "¿Me los puedo probar?", "🪑", "Kann ich sie anprobieren? Ja, setzen Sie sich bitte.", "¿Me los puedo probar? Sí, siéntese, por favor."),
      v("Ich nehme die roten.", "Me llevo los rojos.", "❤️", "Ich nehme die roten. Sie sind so schön!", "Me llevo los rojos. ¡Son tan lindos!"),
    ], [
      cz("Ich brauche ___ Schuhe.", "Necesito zapatos nuevos.", ["neue", "neuen", "neuer", "neues"], "neue", "Plural sin artículo: -e."),
      cz("Die Schuhe ___ zu klein.", "Los zapatos me quedan chicos.", ["sind", "ist", "bin", "seid"], "sind", "Plural: sind."),
      cz("Haben Sie die auch ___ Schwarz?", "¿Los tiene también en negro?", ["in", "an", "auf", "mit"], "in", "Color: «in Schwarz»."),
      cz("Kann ich sie ___?", "¿Me los puedo probar?", ["anprobieren", "anprobiert", "probierst", "anprobiere"], "anprobieren", "Con «können», infinitivo al final."),
      { kind: "build", es: "Me llevo los rojos", answer: "Ich nehme die roten", extra: ["rote", "nimmt", "den"] },
      { kind: "write", es: "Decí que necesitás zapatos nuevos.", references: ["Ich brauche neue Schuhe", "Ich brauche ein Paar neue Schuhe"] },
      { kind: "dictation", de: "Die Schuhe sind zu klein", es: "Los zapatos me quedan chicos" },
      { kind: "speak", de: "Haben Sie die auch in Schwarz", es: "¿Los tiene también en negro?" },
    ], "El zapato izquierdo", "Un vendedor y una clienta", [
      ["m", "Tom", "Guten Tag! Welche Größe haben Sie?", "¡Buen día! ¿Cuánto calza?"],
      ["f", "Frau Beck", "Ich habe Größe neununddreißig.", "Calzo treinta y nueve."],
      ["m", "Tom", "Bitte schön, hier sind sie.", "Aquí tiene, acá están."],
      ["f", "Frau Beck", "Die Schuhe sind zu klein!", "¡Los zapatos me quedan chicos!"],
      ["m", "Tom", "Entschuldigung, das ist mein Schuh.", "Disculpe, ese es mi zapato."],
    ], [
      ch("¿Cuánto calza Frau Beck?", ["39", "40", "29", "38"], "«Größe neununddreißig»"),
      ch("¿De quién es un zapato?", ["De Tom", "De Frau Beck", "De un chico", "De nadie"], "«das ist mein Schuh»"),
      tf("Los zapatos le quedan perfectos.", false, "«zu klein!»"),
    ], ["«zu klein» = demasiado chico; «zu groß» = demasiado grande."], []),
  ], "Vendés zapatos en Alemania. Tratás de usted. Hablás despacio, le preguntás al usuario qué busca, el talle y el color, y si le quedan bien.", "Guten Tag! Suchen Sie Schuhe für den Winter?", "¡Buen día! ¿Busca zapatos para el invierno?"),
];

export const PACK_LEBEN_65: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
