// A1: mi trabajo, en taxi, el tiempo y una visita en casa.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("beruf-a1", "Mi trabajo", "💼", "A1", "Decir en qué trabajás, tu horario y cómo es tu trabajo.", [
    lesson("a1-be-buero", "En la oficina", "Hablar de tu profesión y de tus compañeros.", "🖥️", [
      v("Ich arbeite in einem Büro.", "Trabajo en una oficina.", "🏢", "Ich arbeite in einem Büro. Es ist im Zentrum.", "Trabajo en una oficina. Está en el centro."),
      v("Ich bin Lehrerin von Beruf.", "Soy docente de profesión.", "👩‍🏫", "Ich bin Lehrerin von Beruf. Ich arbeite mit Kindern.", "Soy docente de profesión. Trabajo con chicos.", "Sin artículo: «Ich bin Lehrerin». Un varón dice «Lehrer»."),
      v("Ich fange um acht an.", "Empiezo a las ocho.", "🕗", "Ich fange um acht an. Ich stehe um sechs auf.", "Empiezo a las ocho. Me levanto a las seis."),
      v("Meine Kollegen sind sehr nett.", "Mis compañeros de trabajo son muy simpáticos.", "👥", "Meine Kollegen sind sehr nett. Wir essen zusammen.", "Mis compañeros de trabajo son muy simpáticos. Comemos juntos."),
      v("Meine Arbeit macht mir Spaß.", "Me divierte mi trabajo.", "😄", "Meine Arbeit macht mir Spaß. Ich lerne viel.", "Me divierte mi trabajo. Aprendo mucho."),
      v("Heute habe ich frei.", "Hoy tengo libre.", "🏖️", "Heute habe ich frei. Ich gehe in die Stadt.", "Hoy tengo libre. Voy al centro."),
    ], [
      cz("Ich arbeite in ___ Büro.", "Trabajo en una oficina.", ["einem", "einen", "eine", "ein"], "einem", "Lugar: «in» + dativo; «das Büro» → «einem»."),
      cz("Ich fange um acht ___.", "Empiezo a las ocho.", ["an", "auf", "aus", "ein"], "an", "«anfangen» se separa."),
      cz("Meine Kollegen sind sehr ___.", "Mis compañeros de trabajo son muy simpáticos.", ["nett", "alt", "müde", "klein"], "nett", "Simpático, amable."),
      cz("Heute habe ich ___.", "Hoy tengo libre.", ["frei", "Hunger", "Zeit", "kalt"], "frei", "No trabajás ese día."),
      { kind: "build", es: "Me divierte mi trabajo", answer: "Meine Arbeit macht mir Spaß", extra: ["Mein", "machen", "ich"] },
      { kind: "write", es: "Decí que trabajás en una oficina.", references: ["Ich arbeite in einem Büro", "Ich arbeite im Büro"] },
      { kind: "dictation", de: "Meine Kollegen sind sehr nett", es: "Mis compañeros de trabajo son muy simpáticos" },
      { kind: "speak", de: "Ich fange um acht an", es: "Empiezo a las ocho" },
    ], "En una fiesta", "Dos personas se conocen", [
      ["m", "Tom", "Was machst du beruflich, Lea?", "¿A qué te dedicás, Lea?"],
      ["f", "Lea", "Ich bin Lehrerin von Beruf. Meine Arbeit macht mir Spaß. Und du?", "Soy docente de profesión. Me divierte mi trabajo. ¿Y vos?"],
      ["m", "Tom", "Ich arbeite in einem Büro. Ich fange um acht an.", "Trabajo en una oficina. Empiezo a las ocho."],
      ["f", "Lea", "Ich auch! Aber morgen habe ich frei.", "¡Yo también! Pero mañana tengo libre."],
    ], [
      ch("¿Qué profesión tiene Lea?", ["Docente", "Médica", "Cocinera", "Vendedora"], "«Ich bin Lehrerin von Beruf»"),
      ch("¿A qué hora empieza Tom?", ["A las ocho", "A las seis", "A las nueve", "A las diez"], "«Ich fange um acht an»"),
      tf("Lea trabaja mañana.", false, "«morgen habe ich frei»"),
    ], ["Para tu profesión no hace falta artículo: «Ich bin Lehrer», «Ich bin Ärztin»."], []),
  ], "Sos una persona alemana que el usuario conoce en una fiesta. Tuteás (du). Hablás despacio y le preguntás en qué trabaja, dónde y a qué hora empieza.", "Hallo! Was machst du beruflich?", "¡Hola! ¿A qué te dedicás?"),

  unit("taxi-a1", "En taxi", "🚕", "A1", "Pedir un taxi, decir adónde vas y pagar.", [
    lesson("a1-tx-fahrt", "Rápido a la estación", "Dar el destino, preguntar el precio y pedir que pare.", "🧳", [
      v("Ich brauche ein Taxi.", "Necesito un taxi.", "🚕", "Ich brauche ein Taxi. Ich bin im Hotel.", "Necesito un taxi. Estoy en el hotel."),
      v("Zum Bahnhof, bitte.", "A la estación, por favor.", "🚉", "Zum Bahnhof, bitte. Mein Zug fährt um neun.", "A la estación, por favor. Mi tren sale a las nueve."),
      v("Was kostet die Fahrt?", "¿Cuánto cuesta el viaje?", "💶", "Was kostet die Fahrt? Ich habe nur zwanzig Euro.", "¿Cuánto cuesta el viaje? Solo tengo veinte euros."),
      v("Fahren Sie bitte langsam.", "Maneje despacio, por favor.", "🐢", "Fahren Sie bitte langsam. Mein Kind schläft.", "Maneje despacio, por favor. Mi hijo está durmiendo."),
      v("Bitte halten Sie hier an.", "Pare acá, por favor.", "🛑", "Bitte halten Sie hier an. Das ist mein Haus.", "Pare acá, por favor. Esa es mi casa."),
      v("Geht das auch mit Karte?", "¿Se puede también con tarjeta?", "💳", "Geht das auch mit Karte? Ich habe kein Geld.", "¿Se puede también con tarjeta? No tengo plata."),
    ], [
      cz("Ich brauche ___ Taxi.", "Necesito un taxi.", ["ein", "eine", "einen", "einer"], "ein", "«das Taxi»: neutro."),
      cz("___ Bahnhof, bitte.", "A la estación, por favor.", ["Zum", "Zur", "Im", "Am"], "Zum", "«zu dem» = «zum»."),
      cz("Was kostet die ___?", "¿Cuánto cuesta el viaje?", ["Fahrt", "Karte", "Jacke", "Suppe"], "Fahrt", "El viaje en taxi, tren o colectivo."),
      cz("Fahren Sie bitte ___.", "Maneje despacio, por favor.", ["langsam", "schnell", "links", "allein"], "langsam", "Lo contrario de «schnell»."),
      { kind: "build", es: "Pare acá, por favor", answer: "Bitte halten Sie hier an", extra: ["halte", "dort", "du"] },
      { kind: "write", es: "Preguntá si se puede también con tarjeta.", references: ["Geht das auch mit Karte", "Geht es auch mit Karte"] },
      { kind: "dictation", de: "Was kostet die Fahrt", es: "¿Cuánto cuesta el viaje?" },
      { kind: "speak", de: "Zum Bahnhof, bitte", es: "A la estación, por favor" },
    ], "Un viaje corto", "Una pasajera y un taxista", [
      ["f", "Eva", "Guten Morgen! Zum Bahnhof, bitte. Was kostet die Fahrt?", "¡Buen día! A la estación, por favor. ¿Cuánto cuesta el viaje?"],
      ["m", "Herr Said", "Zwölf Euro. Wann fährt Ihr Zug?", "Doce euros. ¿Cuándo sale su tren?"],
      ["f", "Eva", "Um neun. Geht das auch mit Karte?", "A las nueve. ¿Se puede también con tarjeta?"],
      ["m", "Herr Said", "Ja, kein Problem. So, hier ist der Bahnhof.", "Sí, no hay problema. Bueno, acá está la estación."],
    ], [
      ch("¿Adónde va Eva?", ["A la estación", "Al hotel", "Al aeropuerto", "A su casa"], "«Zum Bahnhof»"),
      ch("¿Cuánto cuesta el viaje?", ["Doce euros", "Dos euros", "Veinte euros", "Nueve euros"], "«Zwölf Euro»"),
      tf("Eva puede pagar con tarjeta.", true, "«Ja, kein Problem»"),
    ], ["Para decir adónde vas: «zum» con masculino y neutro («zum Bahnhof», «zum Hotel») y «zur» con femenino («zur Schule»)."], []),
  ], "Sos un/a taxista alemán/a. Tratás de usted. Hablás despacio con el usuario, le preguntás adónde va y le decís el precio.", "Guten Tag! Wohin möchten Sie?", "¡Buen día! ¿Adónde quiere ir?"),

  unit("wetter-a1", "El tiempo", "🌦️", "A1", "Decir qué tiempo hace hoy y cómo son las estaciones.", [
    lesson("a1-wt-heute", "¿Llueve o hay sol?", "Preguntar por el tiempo y hablar de verano e invierno.", "☔", [
      v("Wie ist das Wetter heute?", "¿Cómo está el tiempo hoy?", "🌤️", "Wie ist das Wetter heute? Ich möchte in den Park.", "¿Cómo está el tiempo hoy? Quiero ir al parque."),
      v("Heute regnet es den ganzen Tag.", "Hoy llueve todo el día.", "🌧️", "Heute regnet es den ganzen Tag. Wir bleiben zu Hause.", "Hoy llueve todo el día. Nos quedamos en casa."),
      v("Im Winter ist es sehr kalt.", "En invierno hace mucho frío.", "🥶", "Im Winter ist es sehr kalt. Ich trinke viel Tee.", "En invierno hace mucho frío. Tomo mucho té."),
      v("Im Sommer ist es warm.", "En verano hace calor.", "🌞", "Im Sommer ist es warm. Wir gehen schwimmen.", "En verano hace calor. Vamos a nadar."),
      v("Heute schneit es.", "Hoy nieva.", "❄️", "Heute schneit es. Alles ist weiß.", "Hoy nieva. Todo está blanco."),
      v("Morgen wird das Wetter besser.", "Mañana mejora el tiempo.", "🌈", "Morgen wird das Wetter besser. Die Sonne kommt.", "Mañana mejora el tiempo. Sale el sol."),
    ], [
      cz("Wie ist das ___ heute?", "¿Cómo está el tiempo hoy?", ["Wetter", "Wasser", "Essen", "Buch"], "Wetter", "El tiempo (clima); el tiempo del reloj es «die Zeit»."),
      cz("Heute regnet ___ den ganzen Tag.", "Hoy llueve todo el día.", ["es", "er", "sie", "das"], "es", "El tiempo siempre va con «es»."),
      cz("Im ___ ist es sehr kalt.", "En invierno hace mucho frío.", ["Winter", "Sommer", "Haus", "Park"], "Winter", "La estación fría."),
      cz("Morgen wird das Wetter ___.", "Mañana mejora el tiempo.", ["besser", "gut", "kalt", "neu"], "besser", "gut → besser."),
      { kind: "build", es: "En verano hace calor", answer: "Im Sommer ist es warm", extra: ["Am", "macht", "kalt"] },
      { kind: "write", es: "Preguntá cómo está el tiempo hoy.", references: ["Wie ist das Wetter heute", "Wie ist heute das Wetter"] },
      { kind: "dictation", de: "Heute regnet es den ganzen Tag", es: "Hoy llueve todo el día" },
      { kind: "speak", de: "Morgen wird das Wetter besser", es: "Mañana mejora el tiempo" },
    ], "Una llamada", "Dos amigos en ciudades distintas", [
      ["f", "Lea", "Hallo Pablo! Wie ist das Wetter heute in Madrid?", "¡Hola, Pablo! ¿Cómo está el tiempo hoy en Madrid?"],
      ["m", "Pablo", "Sehr schön, die Sonne scheint. Und in Berlin?", "Muy lindo, hay sol. ¿Y en Berlín?"],
      ["f", "Lea", "Heute regnet es den ganzen Tag. Aber morgen wird das Wetter besser.", "Hoy llueve todo el día. Pero mañana mejora el tiempo."],
      ["m", "Pablo", "Im Winter ist es sehr kalt in Berlin, oder?", "En invierno hace mucho frío en Berlín, ¿no?"],
      ["f", "Lea", "Ja! Komm im Sommer. Im Sommer ist es warm.", "¡Sí! Vení en verano. En verano hace calor."],
    ], [
      ch("¿Qué tiempo hace en Berlín?", ["Llueve", "Hay sol", "Nieva", "Hay viento"], "«Heute regnet es den ganzen Tag»"),
      ch("¿Cuándo le conviene ir a Pablo, según Lea?", ["En verano", "En invierno", "Mañana", "En otoño"], "«Komm im Sommer»"),
      tf("En Madrid llueve.", false, "«die Sonne scheint»"),
    ], ["En alemán el tiempo se dice con «es»: «es regnet», «es schneit», «es ist kalt». No se usa «machen»."], []),
  ], "Sos un/a amigo/a alemán/a que habla por teléfono. Tuteás (du). Hablás despacio con el usuario y le preguntás cómo está el tiempo en su ciudad y qué estación le gusta.", "Hallo! Wie ist das Wetter bei dir?", "¡Hola! ¿Cómo está el tiempo por allá?"),

  unit("besuch-a1", "Visita en casa", "🫖", "A1", "Recibir a alguien, ofrecer algo y despedirte.", [
    lesson("a1-vb-gast", "Un amigo viene a casa", "Hacer pasar a un amigo, convidar algo y agradecer.", "🏠", [
      v("Komm bitte herein!", "¡Pasá, por favor!", "🚪", "Komm bitte herein! Es ist kalt.", "¡Pasá, por favor! Hace frío."),
      v("Setz dich bitte!", "¡Sentate, por favor!", "🪑", "Setz dich bitte! Hier ist ein Stuhl.", "¡Sentate, por favor! Acá hay una silla."),
      v("Möchtest du etwas trinken?", "¿Querés tomar algo?", "🥤", "Möchtest du etwas trinken? Ich habe Tee und Kaffee.", "¿Querés tomar algo? Tengo té y café."),
      v("Ich habe Kuchen gemacht.", "Hice una torta.", "🍰", "Ich habe Kuchen gemacht. Möchtest du ein Stück?", "Hice una torta. ¿Querés una porción?"),
      v("Ich muss jetzt gehen.", "Ahora me tengo que ir.", "👋", "Ich muss jetzt gehen. Es ist schon elf.", "Ahora me tengo que ir. Ya son las once."),
      v("Danke für den schönen Abend!", "¡Gracias por la linda noche!", "🌙", "Danke für den schönen Abend! Bis bald!", "¡Gracias por la linda noche! ¡Hasta pronto!"),
    ], [
      cz("___ bitte herein!", "¡Pasá, por favor!", ["Komm", "Kommst", "Kommt", "Kommen"], "Komm", "Imperativo con «du»: sin -st."),
      cz("Möchtest du etwas ___?", "¿Querés tomar algo?", ["trinken", "trinkst", "essen", "lesen"], "trinken", "Con «möchten», el otro verbo va al final en infinitivo."),
      cz("Ich ___ Kuchen gemacht.", "Hice una torta.", ["habe", "bin", "hat", "möchte"], "habe", "Pasado: «habe … gemacht»."),
      cz("Ich ___ jetzt gehen.", "Ahora me tengo que ir.", ["muss", "musst", "kann", "will"], "muss", "Tener que: «müssen»."),
      { kind: "build", es: "¡Gracias por la linda noche!", answer: "Danke für den schönen Abend", extra: ["die", "Tag", "Bitte"] },
      { kind: "write", es: "Preguntale a un amigo si quiere tomar algo.", references: ["Möchtest du etwas trinken", "Willst du etwas trinken"] },
      { kind: "dictation", de: "Ich habe Kuchen gemacht", es: "Hice una torta" },
      { kind: "speak", de: "Setz dich bitte", es: "¡Sentate, por favor!" },
    ], "En lo de Eva", "Eva recibe a un amigo", [
      ["f", "Eva", "Hallo Jan! Komm bitte herein! Setz dich bitte!", "¡Hola, Jan! ¡Pasá, por favor! ¡Sentate!"],
      ["m", "Jan", "Danke. Deine Wohnung ist schön!", "Gracias. ¡Qué lindo es tu departamento!"],
      ["f", "Eva", "Möchtest du etwas trinken? Ich habe auch Kuchen gemacht.", "¿Querés tomar algo? También hice una torta."],
      ["m", "Jan", "Ja, einen Kaffee, bitte. Und ein Stück Kuchen!", "Sí, un café, por favor. ¡Y una porción de torta!"],
    ], [
      ch("¿Qué hizo Eva?", ["Una torta", "Una sopa", "Una pizza", "Una ensalada"], "«Ich habe auch Kuchen gemacht»"),
      ch("¿Qué quiere tomar Jan?", ["Un café", "Un té", "Agua", "Nada"], "«einen Kaffee, bitte»"),
      tf("A Jan le gusta el departamento.", true, "«Deine Wohnung ist schön!»"),
    ], ["El imperativo con «du» es corto: «Komm!», «Setz dich!», «Trink!». Con «bitte» suena amable."], []),
  ], "Sos un/a amigo/a alemán/a que recibe al usuario en su casa. Tuteás (du). Hablás despacio, lo hacés pasar, le ofrecés algo de tomar y de comer y charlás un poco.", "Hallo! Komm bitte herein!", "¡Hola! ¡Pasá, por favor!"),
];

export const PACK_LEBEN_45: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
