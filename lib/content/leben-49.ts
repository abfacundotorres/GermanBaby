// A1: en el restaurante, en la playa, curso de alemán, el desayuno.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("restaurant-a1", "En el restaurante", "🍽️", "A1", "Pedir comida y bebida, decir que está rico y pagar.", [
    lesson("a1-rt-essen", "Una mesa para dos", "Hacer un pedido simple y pedir la cuenta.", "🍲", [
      v("Ich möchte bitte bestellen.", "Quisiera pedir, por favor.", "🙋", "Ich möchte bitte bestellen. Ich habe Hunger.", "Quisiera pedir, por favor. Tengo hambre."),
      v("Ich nehme die Suppe.", "Yo pido la sopa.", "🍲", "Ich nehme die Suppe. Und du?", "Yo pido la sopa. ¿Y vos?", "Para pedir comida, en alemán se usa mucho «nehmen»."),
      v("Was möchten Sie trinken?", "¿Qué quiere tomar?", "🥤", "Was möchten Sie trinken? Wasser oder Tee?", "¿Qué quiere tomar? ¿Agua o té?"),
      v("Noch ein Wasser, bitte.", "Otra agua, por favor.", "💧", "Noch ein Wasser, bitte. Es ist so warm!", "Otra agua, por favor. ¡Hace tanto calor!"),
      v("Das Essen schmeckt sehr gut.", "La comida está muy rica.", "😋", "Das Essen schmeckt sehr gut. Wir kommen wieder.", "La comida está muy rica. Vamos a volver."),
      v("Wir möchten bitte zahlen.", "Quisiéramos pagar, por favor.", "💶", "Wir möchten bitte zahlen. Was kostet das zusammen?", "Quisiéramos pagar, por favor. ¿Cuánto es todo junto?"),
    ], [
      cz("Ich nehme ___ Suppe.", "Yo pido la sopa.", ["die", "der", "das", "den"], "die", "«die Suppe»: femenino."),
      cz("Was möchten ___ trinken?", "¿Qué quiere tomar?", ["Sie", "du", "er", "ich"], "Sie", "Formal: «Sie möchten»."),
      cz("Das Essen ___ sehr gut.", "La comida está muy rica.", ["schmeckt", "trinkt", "kostet", "isst"], "schmeckt", "«schmecken» = tener (buen) gusto."),
      cz("Wir möchten bitte ___.", "Quisiéramos pagar, por favor.", ["zahlen", "schlafen", "zahlt", "kochen"], "zahlen", "Con «möchten», infinitivo al final."),
      { kind: "build", es: "Quisiera pedir, por favor", answer: "Ich möchte bitte bestellen", extra: ["möchten", "zahlen", "du"] },
      { kind: "write", es: "Pedí otra agua.", references: ["Noch ein Wasser, bitte", "Noch ein Wasser bitte"] },
      { kind: "dictation", de: "Das Essen schmeckt sehr gut", es: "La comida está muy rica" },
      { kind: "speak", de: "Ich nehme die Suppe", es: "Yo pido la sopa" },
    ], "La cena", "Una clienta y el mozo", [
      ["m", "Herr Roth", "Guten Abend! Was möchten Sie trinken?", "¡Buenas noches! ¿Qué quiere tomar?"],
      ["f", "Frau Beck", "Ein Wasser, bitte. Und ich nehme die Suppe.", "Un agua, por favor. Y pido la sopa."],
      ["m", "Herr Roth", "Gern. Schmeckt das Essen?", "Con gusto. ¿Está rica la comida?"],
      ["f", "Frau Beck", "Ja, sehr gut! Noch ein Wasser, bitte.", "¡Sí, muy rica! Otra agua, por favor."],
    ], [
      ch("¿Qué come Frau Beck?", ["Sopa", "Pescado", "Pizza", "Ensalada"], "«ich nehme die Suppe»"),
      ch("¿Qué pide al final?", ["Otra agua", "La cuenta", "Un café", "Una torta"], "«Noch ein Wasser, bitte»"),
      tf("A Frau Beck no le gusta la comida.", false, "«Ja, sehr gut!»"),
    ], ["Para pedir: «Ich nehme …» o «Ich möchte …». Sumá siempre «bitte»."], []),
  ], "Sos mozo/a en un restaurante alemán. Tratás de usted. Hablás despacio, le preguntás al usuario qué quiere comer y tomar, y si está rica la comida.", "Guten Abend! Was möchten Sie trinken?", "¡Buenas noches! ¿Qué quiere tomar?"),

  unit("strand-a1", "En la playa", "🏖️", "A1", "Hablar de un día de playa y del mar.", [
    lesson("a1-st-meer", "Un día de sol", "Decir qué hacen todos en la playa.", "🌊", [
      v("Wir fahren ans Meer.", "Nos vamos al mar.", "🚗", "Wir fahren ans Meer. Kommst du mit?", "Nos vamos al mar. ¿Venís?"),
      v("Wo ist der Strand?", "¿Dónde está la playa?", "🏖️", "Wo ist der Strand? Ist er weit?", "¿Dónde está la playa? ¿Queda lejos?"),
      v("Ich schwimme gern im Meer.", "Me gusta nadar en el mar.", "🏊", "Ich schwimme gern im Meer. Das Wasser ist blau.", "Me gusta nadar en el mar. El agua es azul."),
      v("Die Kinder spielen im Sand.", "Los chicos juegan en la arena.", "🏰", "Die Kinder spielen im Sand. Sie haben Spaß.", "Los chicos juegan en la arena. Se divierten."),
      v("Wir liegen in der Sonne.", "Estamos tirados al sol.", "🌞", "Wir liegen in der Sonne. Es ist sehr warm.", "Estamos tirados al sol. Hace mucho calor."),
      v("Ich möchte ein Eis essen.", "Quiero comer un helado.", "🍦", "Ich möchte ein Eis essen. Du auch?", "Quiero comer un helado. ¿Vos también?"),
    ], [
      cz("Wir fahren ___ Meer.", "Nos vamos al mar.", ["ans", "im", "in", "am"], "ans", "Hacia el mar: «an das» = «ans»."),
      cz("Ich schwimme gern ___ Meer.", "Me gusta nadar en el mar.", ["im", "ans", "zum", "auf"], "im", "Dentro: «in dem» = «im»."),
      cz("Die Kinder ___ im Sand.", "Los chicos juegan en la arena.", ["spielen", "spielt", "spiele", "spielst"], "spielen", "Plural: -en."),
      cz("Ich möchte ein Eis ___.", "Quiero comer un helado.", ["essen", "trinken", "isst", "lesen"], "essen", "Infinitivo al final."),
      { kind: "build", es: "Estamos tirados al sol", answer: "Wir liegen in der Sonne", extra: ["die", "liegt", "im"] },
      { kind: "write", es: "Preguntá dónde está la playa.", references: ["Wo ist der Strand", "Wo ist hier der Strand"] },
      { kind: "dictation", de: "Wir fahren ans Meer", es: "Nos vamos al mar" },
      { kind: "speak", de: "Ich möchte ein Eis essen", es: "Quiero comer un helado" },
    ], "Llegamos al mar", "Dos amigos en la playa", [
      ["f", "Lea", "Das Meer ist so schön! Möchtest du schwimmen?", "¡Qué lindo es el mar! ¿Querés nadar?"],
      ["m", "Tom", "Ja, ich schwimme gern im Meer. Und du?", "Sí, me gusta nadar en el mar. ¿Y vos?"],
      ["f", "Lea", "Nein, das Wasser ist kalt. Ich möchte ein Eis essen.", "No, el agua está fría. Quiero comer un helado."],
      ["m", "Tom", "Gut, dann essen wir zuerst ein Eis!", "Bueno, ¡entonces primero comemos un helado!"],
    ], [
      ch("¿Por qué Lea no nada?", ["El agua está fría", "No sabe nadar", "Está cansada", "Llueve"], "«das Wasser ist kalt»"),
      ch("¿Qué hacen primero?", ["Comen un helado", "Nadan", "Juegan en la arena", "Vuelven a casa"], "«dann essen wir zuerst ein Eis»"),
      tf("A Tom le gusta nadar en el mar.", true, "«ich schwimme gern im Meer»"),
    ], ["«ans Meer» = hacia el mar; «am Meer» = junto al mar; «im Meer» = dentro del mar."], []),
  ], "Sos un/a amigo/a alemán/a que está en la playa con el usuario. Tuteás (du). Hablás despacio y le preguntás si quiere nadar, comer un helado o tomar sol.", "Das Wasser ist warm! Kommst du?", "¡El agua está linda! ¿Venís?"),

  unit("deutschkurs-a1", "En el curso de alemán", "📚", "A1", "Hablar en clase: preguntar, no entender y pedir ayuda.", [
    lesson("a1-dk-klasse", "Tengo una pregunta", "Usar frases útiles para la clase.", "✏️", [
      v("Ich habe eine Frage.", "Tengo una pregunta.", "🙋", "Ich habe eine Frage. Was ist das?", "Tengo una pregunta. ¿Qué es eso?"),
      v("Wie sagt man das auf Deutsch?", "¿Cómo se dice eso en alemán?", "💬", "Wie sagt man das auf Deutsch? Ich weiß es nicht.", "¿Cómo se dice eso en alemán? No lo sé."),
      v("Ich verstehe dieses Wort nicht.", "No entiendo esta palabra.", "🤔", "Ich verstehe dieses Wort nicht. Ist es neu?", "No entiendo esta palabra. ¿Es nueva?"),
      v("Der Kurs beginnt um neun.", "El curso empieza a las nueve.", "🕘", "Der Kurs beginnt um neun. Wir sind zehn Personen.", "El curso empieza a las nueve. Somos diez personas."),
      v("Mein Heft ist zu Hause.", "Mi cuaderno está en casa.", "📓", "Mein Heft ist zu Hause. Hast du Papier?", "Mi cuaderno está en casa. ¿Tenés papel?"),
      v("Deutsch ist nicht so schwer.", "El alemán no es tan difícil.", "💪", "Deutsch ist nicht so schwer. Ich lerne jeden Tag.", "El alemán no es tan difícil. Estudio todos los días."),
    ], [
      cz("Ich habe ___ Frage.", "Tengo una pregunta.", ["eine", "ein", "einen", "einer"], "eine", "«die Frage»: femenino."),
      cz("Wie sagt man das ___ Deutsch?", "¿Cómo se dice eso en alemán?", ["auf", "in", "an", "mit"], "auf", "En un idioma: «auf Deutsch»."),
      cz("Der Kurs beginnt ___ neun.", "El curso empieza a las nueve.", ["um", "am", "im", "auf"], "um", "La hora va con «um»."),
      cz("Mein Heft ist ___ Hause.", "Mi cuaderno está en casa.", ["zu", "nach", "in", "am"], "zu", "Estar en casa: «zu Hause»."),
      { kind: "build", es: "No entiendo esta palabra", answer: "Ich verstehe dieses Wort nicht", extra: ["versteht", "keine", "diese"] },
      { kind: "write", es: "Decí que tenés una pregunta.", references: ["Ich habe eine Frage", "Ich habe noch eine Frage"] },
      { kind: "dictation", de: "Deutsch ist nicht so schwer", es: "El alemán no es tan difícil" },
      { kind: "speak", de: "Wie sagt man das auf Deutsch", es: "¿Cómo se dice eso en alemán?" },
    ], "Una palabra nueva", "Un alumno y la profesora", [
      ["m", "Pablo", "Frau Lenz, ich habe eine Frage.", "Señora Lenz, tengo una pregunta."],
      ["f", "Frau Lenz", "Ja, bitte?", "¿Sí, dígame?"],
      ["m", "Pablo", "Ich verstehe dieses Wort nicht: «Heft».", "No entiendo esta palabra: «cuaderno»."],
      ["f", "Frau Lenz", "Das hier ist ein Heft. Wo ist Ihr Heft?", "Esto es un cuaderno. ¿Dónde está su cuaderno?"],
      ["m", "Pablo", "Mein Heft ist zu Hause!", "¡Mi cuaderno está en casa!"],
    ], [
      ch("¿Qué no entiende Pablo?", ["Una palabra", "La hora", "El precio", "Un nombre"], "«Ich verstehe dieses Wort nicht»"),
      ch("¿Dónde está el cuaderno de Pablo?", ["En su casa", "En la mesa", "En el auto", "En la bolsa"], "«Mein Heft ist zu Hause!»"),
      tf("Al final Pablo aprendió la palabra.", true, "La usa solo: «Mein Heft ist zu Hause!»"),
    ], ["Los idiomas llevan «auf»: «auf Deutsch», «auf Spanisch», «auf Englisch»."], []),
  ], "Sos profesor/a de alemán. Tratás de usted. Hablás despacio, saludás al usuario en su primera clase, le enseñás dos palabras y contestás sus preguntas.", "Guten Morgen! Haben Sie eine Frage?", "¡Buen día! ¿Tiene alguna pregunta?"),

  unit("fruehstueck-a1", "El desayuno", "🥐", "A1", "Contar qué desayunás y pedir algo en la mesa.", [
    lesson("a1-fs-tisch", "Café, pan y manteca", "Hablar de la mañana y pedir que te pasen algo.", "☕", [
      v("Was isst du zum Frühstück?", "¿Qué comés en el desayuno?", "❓", "Was isst du zum Frühstück? Brot oder Obst?", "¿Qué comés en el desayuno? ¿Pan o fruta?"),
      v("Ich esse ein Brötchen mit Käse.", "Como un pancito con queso.", "🧀", "Ich esse ein Brötchen mit Käse. Das ist gut!", "Como un pancito con queso. ¡Es rico!"),
      v("Ich trinke Kaffee mit Milch.", "Tomo café con leche.", "☕", "Ich trinke Kaffee mit Milch. Mein Mann trinkt Tee.", "Tomo café con leche. Mi marido toma té."),
      v("Morgens habe ich keinen Hunger.", "A la mañana no tengo hambre.", "🙅", "Morgens habe ich keinen Hunger. Ich trinke nur Tee.", "A la mañana no tengo hambre. Solo tomo té.", "«der Hunger» → «keinen Hunger»."),
      v("Gibst du mir bitte die Butter?", "¿Me pasás la manteca, por favor?", "🧈", "Gibst du mir bitte die Butter? Danke!", "¿Me pasás la manteca, por favor? ¡Gracias!"),
      v("Am Sonntag frühstücken wir lange.", "Los domingos desayunamos largo rato.", "🥐", "Am Sonntag frühstücken wir lange. Alle sind da.", "Los domingos desayunamos largo rato. Están todos."),
    ], [
      cz("Was ___ du zum Frühstück?", "¿Qué comés en el desayuno?", ["isst", "esse", "essen", "trinkst"], "isst", "essen: ich esse, du isst."),
      cz("Ich trinke Kaffee ___ Milch.", "Tomo café con leche.", ["mit", "ohne", "von", "zu"], "mit", "Con: «mit»."),
      cz("Morgens habe ich ___ Hunger.", "A la mañana no tengo hambre.", ["keinen", "kein", "keine", "nicht"], "keinen", "«der Hunger»: acusativo masculino."),
      cz("Gibst du ___ bitte die Butter?", "¿Me pasás la manteca, por favor?", ["mir", "mich", "ich", "mein"], "mir", "A mí: «mir»."),
      { kind: "build", es: "Como un pancito con queso", answer: "Ich esse ein Brötchen mit Käse", extra: ["isst", "ohne", "eine"] },
      { kind: "write", es: "Decí que tomás café con leche.", references: ["Ich trinke Kaffee mit Milch", "Ich trinke einen Kaffee mit Milch"] },
      { kind: "dictation", de: "Morgens habe ich keinen Hunger", es: "A la mañana no tengo hambre" },
      { kind: "speak", de: "Gibst du mir bitte die Butter", es: "¿Me pasás la manteca, por favor?" },
    ], "Domingo a la mañana", "Una pareja en la mesa", [
      ["f", "Eva", "Guten Morgen! Trinkst du Kaffee?", "¡Buen día! ¿Tomás café?"],
      ["m", "Jan", "Ja, mit Milch, bitte. Was isst du zum Frühstück?", "Sí, con leche, por favor. ¿Qué comés en el desayuno?"],
      ["f", "Eva", "Ich esse ein Brötchen mit Käse.", "Como un pancito con queso."],
      ["m", "Jan", "Gibst du mir bitte die Butter?", "¿Me pasás la manteca, por favor?"],
    ], [
      ch("¿Cómo toma el café Jan?", ["Con leche", "Solo", "Con azúcar", "Frío"], "«mit Milch, bitte»"),
      ch("¿Qué come Eva?", ["Un pancito con queso", "Un huevo", "Fruta", "Nada"], "«ein Brötchen mit Käse»"),
      tf("Jan pide la manteca.", true, "«Gibst du mir bitte die Butter?»"),
    ], ["«zum Frühstück» = en el desayuno. Igual: «zum Mittagessen», «zum Abendessen»."], []),
  ], "Sos un/a amigo/a alemán/a que desayuna con el usuario. Tuteás (du). Hablás despacio y le preguntás qué come y qué toma a la mañana.", "Guten Morgen! Möchtest du Kaffee oder Tee?", "¡Buen día! ¿Querés café o té?"),
];

export const PACK_LEBEN_49: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
