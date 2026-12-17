// A1: frases de supervivencia para entender, pedir en el café y preguntar el camino.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("verstehen-a1", "Pedir ayuda cuando no entendés", "🆘", "A1", "Frases para pedir que repitan, hablen más lento y te ayuden.", [
    lesson("a1-ve-hilfe", "No entiendo", "Pedir que repitan y hablen más lento.", "🙋", [
      v("Können Sie das bitte wiederholen?", "¿Puede repetir eso, por favor?", "🔁", "Können Sie das bitte wiederholen? Ich verstehe nicht alles.", "¿Puede repetir eso, por favor? No entiendo todo."),
      v("Ich verstehe das nicht.", "No entiendo eso.", "🤷", "Ich verstehe das nicht. Es ist neu für mich.", "No entiendo eso. Es nuevo para mí."),
      v("Sprechen Sie bitte langsamer.", "Hable más despacio, por favor.", "🐢", "Sprechen Sie bitte langsamer. Ich lerne Deutsch.", "Hable más despacio, por favor. Estoy aprendiendo alemán."),
      v("Buchstabieren Sie bitte.", "Deletree, por favor.", "🔤", "Buchstabieren Sie bitte. Ich schreibe den Namen.", "Deletree, por favor. Escribo el nombre."),
      v("Wie heißt das auf Deutsch?", "¿Cómo se dice eso en alemán?", "🇩🇪", "Wie heißt das auf Deutsch? Das Wort kenne ich nicht.", "¿Cómo se dice eso en alemán? No conozco la palabra."),
      v("Können Sie mir helfen?", "¿Puede ayudarme?", "🤝", "Können Sie mir helfen? Ich suche den Bahnhof.", "¿Puede ayudarme? Busco la estación."),
    ], [
      cz("Können Sie das bitte ___?", "¿Puede repetir eso, por favor?", ["wiederholen", "essen", "laufen", "kaufen"], "wiederholen", "«wiederholen» = repetir."),
      cz("Ich ___ das nicht.", "No entiendo eso.", ["verstehe", "esse", "laufe", "kaufe"], "verstehe", "«verstehen»."),
      cz("Sprechen Sie bitte ___.", "Hable más despacio, por favor.", ["langsamer", "schneller", "größer", "kälter"], "langsamer", "Más lento."),
      cz("Können Sie mir ___?", "¿Puede ayudarme?", ["helfen", "essen", "laufen", "kaufen"], "helfen", "«helfen» + Dativ."),
      { kind: "build", es: "No entiendo eso", answer: "Ich verstehe das nicht", extra: ["Sie", "gut", "heute"] },
      { kind: "write", es: "Pedí que hablen más despacio.", references: ["Sprechen Sie bitte langsamer", "Bitte sprechen Sie langsamer"] },
      { kind: "dictation", de: "Können Sie mir helfen", es: "¿Puede ayudarme?" },
      { kind: "speak", de: "Wie heißt das auf Deutsch", es: "¿Cómo se dice eso en alemán?" },
    ], "En la calle", "Un turista pide ayuda", [
      ["m", "Tom", "Entschuldigung. Können Sie mir helfen?", "Disculpe. ¿Puede ayudarme?"],
      ["f", "Frau Beck", "Ja, gern. Der Bahnhof ist dort.", "Sí, con gusto. La estación está allí."],
      ["m", "Tom", "Ich verstehe das nicht. Sprechen Sie bitte langsamer.", "No entiendo eso. Hable más despacio, por favor."],
      ["f", "Frau Beck", "Der Bahnhof ist dort links.", "La estación está allí a la izquierda."],
    ], [
      ch("¿Qué necesita Tom?", ["Ayuda", "Comida", "Dinero", "Un taxi"], "«Können Sie mir helfen?»"),
      ch("¿Qué pide después?", ["Que hablen más despacio", "Que se vayan", "Que repitan el nombre", "Una dirección"], "«langsamer»"),
      tf("Tom entiende todo.", false, "«Ich verstehe das nicht»"),
    ], ["Estas frases te salvan en cualquier conversación: aprendelas de memoria."], []),
    lesson("a1-ve-nett", "Cortesías cortas", "Agradecer y responder con naturalidad.", "😊", [
      v("Das ist sehr nett von Ihnen.", "Es muy amable de su parte.", "😊", "Das ist sehr nett von Ihnen. Vielen Dank!", "Es muy amable de su parte. ¡Muchas gracias!"),
      v("Gern geschehen.", "De nada.", "🤗", "Gern geschehen. Das mache ich gern.", "De nada. Lo hago con gusto."),
      v("Kein Problem.", "No hay problema.", "👌", "Kein Problem. Ich helfe Ihnen.", "No hay problema. Yo la ayudo."),
      v("Ich weiß es nicht.", "No lo sé.", "🤷", "Ich weiß es nicht. Fragen Sie den Lehrer.", "No lo sé. Pregunte al profesor."),
      v("Ich habe keine Zeit.", "No tengo tiempo.", "⏱️", "Ich habe keine Zeit. Ich muss gehen.", "No tengo tiempo. Tengo que irme."),
      v("Bis morgen!", "¡Hasta mañana!", "👋", "Bis morgen! Schlafen Sie gut.", "¡Hasta mañana! Duerma bien."),
    ], [
      cz("Das ist sehr ___ von Ihnen.", "Es muy amable de su parte.", ["nett", "kalt", "groß", "alt"], "nett", "Amable."),
      cz("Gern ___.", "De nada.", ["geschehen", "gegessen", "gelaufen", "gekauft"], "geschehen", "Fórmula fija."),
      cz("Ich ___ es nicht.", "No lo sé.", ["weiß", "esse", "laufe", "kaufe"], "weiß", "«wissen»."),
      cz("Ich habe keine ___.", "No tengo tiempo.", ["Zeit", "Hand", "Tür", "Katze"], "Zeit", "Tiempo."),
      { kind: "build", es: "No hay problema", answer: "Kein Problem", extra: ["Nein", "Probleme", "gern"] },
      { kind: "write", es: "Decí hasta mañana.", references: ["Bis morgen", "Bis morgen!"] },
      { kind: "dictation", de: "Gern geschehen", es: "De nada" },
      { kind: "speak", de: "Das ist sehr nett von Ihnen", es: "Es muy amable de su parte" },
    ], "En el trabajo", "Dos colegas se despiden", [
      ["f", "Eva", "Ich bringe Ihnen den Kaffee.", "Le traigo el café."],
      ["m", "Herr Roth", "Das ist sehr nett von Ihnen. Danke!", "Es muy amable de su parte. ¡Gracias!"],
      ["f", "Eva", "Gern geschehen. Bis morgen!", "De nada. ¡Hasta mañana!"],
      ["m", "Herr Roth", "Bis morgen!", "¡Hasta mañana!"],
    ], [
      ch("¿Qué trae Eva?", ["Café", "Té", "Agua", "Jugo"], "«den Kaffee»"),
      ch("¿Qué responde Eva al agradecimiento?", ["Gern geschehen", "Nein", "Tschüss", "Ich weiß es nicht"], "«Gern geschehen»"),
      tf("Se ven de nuevo mañana.", true, "«Bis morgen»"),
    ], ["«Gern geschehen» es la respuesta clásica a «Danke»."], []),
  ], "Sos un/a alemán/a amable en la calle. Tratás de usted. Le hablás despacio al usuario, que está aprendiendo. Cuando diga que no entiende, repetís más simple.", "Guten Tag! Kann ich Ihnen helfen?", "¡Buen día! ¿Puedo ayudarle?"),

  unit("cafe-a1", "En el café", "☕", "A1", "Pedir una bebida y algo para comer, y pagar.", [
    lesson("a1-ca-bestellen", "Pedir y pagar", "Pedir en un café con frases completas.", "🍰", [
      v("Ich nehme einen Kaffee, bitte.", "Tomo un café, por favor.", "☕", "Ich nehme einen Kaffee, bitte. Ohne Zucker.", "Tomo un café, por favor. Sin azúcar."),
      v("Ich hätte gern einen Tee.", "Quisiera un té.", "🍵", "Ich hätte gern einen Tee. Mit Zitrone.", "Quisiera un té. Con limón."),
      v("Haben Sie Kuchen?", "¿Tienen torta?", "🍰", "Haben Sie Kuchen? Ich habe Hunger.", "¿Tienen torta? Tengo hambre."),
      v("Noch einen Tee, bitte.", "Otro té, por favor.", "🫖", "Noch einen Tee, bitte. Er ist sehr gut.", "Otro té, por favor. Es muy bueno."),
      v("Ich habe Durst.", "Tengo sed.", "💧", "Ich habe Durst. Ich möchte Wasser.", "Tengo sed. Quiero agua."),
      v("Ich möchte zahlen, bitte.", "Quisiera pagar, por favor.", "💶", "Ich möchte zahlen, bitte. Es war lecker.", "Quisiera pagar, por favor. Estuvo rico."),
    ], [
      cz("Ich ___ einen Kaffee, bitte.", "Tomo un café, por favor.", ["nehme", "esse", "laufe", "kaufe"], "nehme", "«nehmen»."),
      cz("Ich ___ gern einen Tee.", "Quisiera un té.", ["hätte", "bin", "war", "will"], "hätte", "«ich hätte gern»."),
      cz("Haben Sie ___?", "¿Tienen torta?", ["Kuchen", "Tür", "Hand", "Auto"], "Kuchen", "Torta."),
      cz("Ich möchte ___, bitte.", "Quisiera pagar, por favor.", ["zahlen", "essen", "laufen", "schlafen"], "zahlen", "Pedir la cuenta."),
      { kind: "build", es: "Tengo sed", answer: "Ich habe Durst", extra: ["Du", "bin", "Hunger"] },
      { kind: "write", es: "Pedí un té por favor.", references: ["Ich hätte gern einen Tee", "Ich nehme einen Tee, bitte"] },
      { kind: "dictation", de: "Ich möchte zahlen, bitte", es: "Quisiera pagar, por favor" },
      { kind: "speak", de: "Ich nehme einen Kaffee, bitte", es: "Tomo un café, por favor" },
    ], "En el café", "Una clienta y un mozo", [
      ["m", "Herr Neumann", "Guten Tag. Was möchten Sie?", "Buen día. ¿Qué desea?"],
      ["f", "Frau Aydin", "Ich nehme einen Kaffee, bitte. Haben Sie Kuchen?", "Tomo un café, por favor. ¿Tienen torta?"],
      ["m", "Herr Neumann", "Ja. Wir haben Apfelkuchen.", "Sí. Tenemos torta de manzana."],
      ["f", "Frau Aydin", "Gut. Und ich möchte später zahlen, bitte.", "Bien. Y quisiera pagar después, por favor."],
    ], [
      ch("¿Qué pide la clienta?", ["Un café", "Un té", "Una cerveza", "Agua"], "«einen Kaffee»"),
      ch("¿Qué torta tienen?", ["De manzana", "De chocolate", "De queso", "De nuez"], "«Apfelkuchen»"),
      tf("La clienta quiere pagar después.", true, "«später zahlen»"),
    ], ["En Alemania se paga en la mesa: decile «Ich möchte zahlen, bitte» al mozo."], []),
  ], "Sos un mozo/a alemán/a de un café. Tratás de usted. Preguntás qué desea el usuario, ofrecés torta y al final cobrás.", "Guten Tag! Was möchten Sie trinken?", "¡Buen día! ¿Qué desea tomar?"),

  unit("weg-a1", "Preguntar y entender el camino", "🧭", "A1", "Pedir indicaciones y entender izquierda, derecha y derecho.", [
    lesson("a1-we-richtung", "Indicaciones simples", "Entender y dar direcciones sencillas.", "➡️", [
      v("Gehen Sie geradeaus.", "Siga derecho.", "⬆️", "Gehen Sie geradeaus. Dann sehen Sie die Bank.", "Siga derecho. Después ve el banco."),
      v("Biegen Sie links ab.", "Doble a la izquierda.", "⬅️", "Biegen Sie links ab. Dort ist die Post.", "Doble a la izquierda. Allí está el correo."),
      v("Biegen Sie rechts ab.", "Doble a la derecha.", "➡️", "Biegen Sie rechts ab. Der Park ist nah.", "Doble a la derecha. El parque está cerca."),
      v("Es ist nicht weit.", "No queda lejos.", "🚶", "Es ist nicht weit. Nur zehn Minuten.", "No queda lejos. Solo diez minutos."),
      v("Wo ist die nächste Bushaltestelle?", "¿Dónde está la próxima parada de colectivo?", "🚏", "Wo ist die nächste Bushaltestelle? Ich suche den Bus.", "¿Dónde está la próxima parada de colectivo? Busco el colectivo."),
      v("Um wie viel Uhr?", "¿A qué hora?", "🕐", "Um wie viel Uhr fährt der Bus?", "¿A qué hora sale el colectivo?"),
    ], [
      cz("Gehen Sie ___.", "Siga derecho.", ["geradeaus", "langsam", "schnell", "gern"], "geradeaus", "Derecho."),
      cz("Biegen Sie ___ ab.", "Doble a la izquierda.", ["links", "rechts", "oben", "unten"], "links", "Izquierda."),
      cz("Es ist nicht ___.", "No queda lejos.", ["weit", "kalt", "groß", "alt"], "weit", "Lejos."),
      cz("Wo ist die ___ Bushaltestelle?", "¿Dónde está la próxima parada de colectivo?", ["nächste", "kalte", "alte", "blaue"], "nächste", "Próxima."),
      { kind: "build", es: "Doble a la derecha", answer: "Biegen Sie rechts ab", extra: ["Gehen", "links", "du"] },
      { kind: "write", es: "Decí que siga derecho.", references: ["Gehen Sie geradeaus", "Gehen Sie bitte geradeaus"] },
      { kind: "dictation", de: "Es ist nicht weit", es: "No queda lejos" },
      { kind: "speak", de: "Wo ist die nächste Bushaltestelle", es: "¿Dónde está la próxima parada de colectivo?" },
    ], "En la calle", "Un turista pregunta", [
      ["m", "Tom", "Entschuldigung, wo ist die nächste Bushaltestelle?", "Disculpe, ¿dónde está la próxima parada de colectivo?"],
      ["f", "Frau Beck", "Gehen Sie geradeaus. Dann biegen Sie links ab.", "Siga derecho. Después doble a la izquierda."],
      ["m", "Tom", "Ist es weit?", "¿Queda lejos?"],
      ["f", "Frau Beck", "Nein, es ist nicht weit.", "No, no queda lejos."],
    ], [
      ch("¿Qué busca Tom?", ["La parada de colectivo", "El banco", "El hotel", "El correo"], "«Bushaltestelle»"),
      ch("¿Adónde debe doblar?", ["A la izquierda", "A la derecha", "Atrás", "No dobla"], "«links ab»"),
      tf("La parada queda lejos.", false, "«nicht weit»"),
    ], ["Los verbos de dirección van en forma de pedido: «Gehen Sie…», «Biegen Sie … ab»."], []),
  ], "Sos un/a peatón/a alemán/a amable. Tratás de usted. Le explicás al usuario cómo llegar a un lugar con indicaciones simples (izquierda, derecha, derecho).", "Guten Tag! Sie suchen etwas? Wohin möchten Sie?", "¡Buen día! ¿Busca algo? ¿Adónde quiere ir?"),
];

export const PACK_LEBEN_15: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
