// A1: mascota, colectivo, parque y cocinar en casa.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("haustier-a1", "Mi mascota", "🐶", "A1", "Hablar de tu perro o tu gato con frases simples.", [
    lesson("a1-ha-tier", "Mi perro y mi gata", "Decir qué mascota tenés, cómo se llama y qué hace.", "🐾", [
      v("Ich habe eine kleine Katze.", "Tengo una gata chica.", "🐱", "Ich habe eine kleine Katze. Sie ist weiß.", "Tengo una gata chica. Es blanca."),
      v("Mein Hund heißt Bello.", "Mi perro se llama Bello.", "🐶", "Mein Hund heißt Bello. Er ist drei Jahre alt.", "Mi perro se llama Bello. Tiene tres años."),
      v("Der Hund schläft unter dem Tisch.", "El perro duerme debajo de la mesa.", "😴", "Der Hund schläft unter dem Tisch. Er ist müde.", "El perro duerme debajo de la mesa. Está cansado."),
      v("Meine Katze trinkt gern Wasser.", "A mi gata le gusta tomar agua.", "💧", "Meine Katze trinkt gern Wasser. Milch mag sie nicht.", "A mi gata le gusta tomar agua. La leche no le gusta."),
      v("Ich gehe mit dem Hund spazieren.", "Salgo a pasear con el perro.", "🦮", "Ich gehe mit dem Hund spazieren. Wir gehen jeden Morgen.", "Salgo a pasear con el perro. Vamos todas las mañanas."),
      v("Hast du auch ein Haustier?", "¿Vos también tenés una mascota?", "❓", "Hast du auch ein Haustier? Ich habe einen Hund.", "¿Vos también tenés una mascota? Yo tengo un perro."),
    ], [
      cz("Ich habe eine kleine ___.", "Tengo una gata chica.", ["Katze", "Blume", "Tasche", "Lampe"], "Katze", "Animal, femenino: «die Katze»."),
      cz("Mein Hund ___ Bello.", "Mi perro se llama Bello.", ["heißt", "heiße", "trinkt", "kommt"], "heißt", "Con «mein Hund» (él) el verbo termina en -t."),
      cz("Der Hund schläft ___ dem Tisch.", "El perro duerme debajo de la mesa.", ["unter", "auf", "neben", "vor"], "unter", "Debajo de."),
      cz("Ich gehe mit dem Hund ___.", "Salgo a pasear con el perro.", ["spazieren", "schlafen", "essen", "arbeiten"], "spazieren", "Pasear."),
      { kind: "build", es: "A mi gata le gusta tomar agua", answer: "Meine Katze trinkt gern Wasser", extra: ["Mein", "trinken", "Milch"] },
      { kind: "write", es: "Preguntale a un amigo si también tiene una mascota.", references: ["Hast du auch ein Haustier", "Hast du ein Haustier"] },
      { kind: "dictation", de: "Der Hund schläft unter dem Tisch", es: "El perro duerme debajo de la mesa" },
      { kind: "speak", de: "Ich gehe mit dem Hund spazieren", es: "Salgo a pasear con el perro" },
    ], "En la calle", "Dos vecinos hablan de sus mascotas", [
      ["f", "Lea", "Hallo Tom! Ist das dein Hund?", "¡Hola, Tom! ¿Ese es tu perro?"],
      ["m", "Tom", "Ja. Mein Hund heißt Bello. Hast du auch ein Haustier?", "Sí. Mi perro se llama Bello. ¿Vos también tenés una mascota?"],
      ["f", "Lea", "Ja, ich habe eine kleine Katze. Sie ist zwei Jahre alt.", "Sí, tengo una gata chica. Tiene dos años."],
      ["m", "Tom", "Schön! Ich gehe jetzt mit dem Hund spazieren. Bis bald!", "¡Qué lindo! Ahora salgo a pasear con el perro. ¡Hasta pronto!"],
    ], [
      ch("¿Cómo se llama el perro de Tom?", ["Bello", "Rex", "Lea", "Max"], "«Mein Hund heißt Bello»"),
      ch("¿Qué mascota tiene Lea?", ["Una gata chica", "Un perro grande", "Un pájaro", "Ninguna"], "«eine kleine Katze»"),
      tf("Tom va a pasear con el perro.", true, "«mit dem Hund spazieren»"),
    ], ["«der Hund» es masculino y «die Katze» es femenino: por eso «mein Hund», pero «meine Katze»."], []),
  ], "Sos un/a vecino/a alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás si tiene una mascota, cómo se llama y cómo es.", "Hallo! Hast du ein Haustier?", "¡Hola! ¿Tenés una mascota?"),

  unit("bus-a1", "En el colectivo", "🚌", "A1", "Preguntar por la parada y viajar en colectivo.", [
    lesson("a1-bs-fahrt", "Un viaje corto", "Preguntar adónde va el colectivo y dónde bajar.", "🚏", [
      v("Ich fahre mit dem Bus.", "Voy en colectivo.", "🚌", "Ich fahre mit dem Bus. Mein Auto ist kaputt.", "Voy en colectivo. Mi auto está roto."),
      v("Wo ist die Haltestelle?", "¿Dónde está la parada?", "🚏", "Wo ist die Haltestelle? Ich suche den Bus.", "¿Dónde está la parada? Busco el colectivo."),
      v("Der Bus kommt in fünf Minuten.", "El colectivo llega en cinco minutos.", "⏱️", "Der Bus kommt in fünf Minuten. Wir warten hier.", "El colectivo llega en cinco minutos. Esperamos acá."),
      v("Fährt dieser Bus ins Zentrum?", "¿Este colectivo va al centro?", "🏙️", "Fährt dieser Bus ins Zentrum? Ich möchte zum Museum.", "¿Este colectivo va al centro? Quiero ir al museo."),
      v("Der Bus ist heute sehr voll.", "Hoy el colectivo está muy lleno.", "👥", "Der Bus ist heute sehr voll. Ich habe keinen Platz.", "Hoy el colectivo está muy lleno. No tengo lugar."),
      v("Ich steige hier aus.", "Me bajo acá.", "👋", "Ich steige hier aus. Meine Wohnung ist dort.", "Me bajo acá. Mi departamento está allí."),
    ], [
      cz("Ich fahre ___ dem Bus.", "Voy en colectivo.", ["mit", "in", "auf", "von"], "mit", "Medio de transporte: «mit dem Bus»."),
      cz("Wo ist die ___?", "¿Dónde está la parada?", ["Haltestelle", "Küche", "Tasche", "Schule"], "Haltestelle", "Donde para el colectivo."),
      cz("Fährt dieser Bus ins ___?", "¿Este colectivo va al centro?", ["Zentrum", "Kino", "Hotel", "Museum"], "Zentrum", "El centro de la ciudad."),
      cz("Der Bus ist heute sehr ___.", "Hoy el colectivo está muy lleno.", ["voll", "leer", "klein", "teuer"], "voll", "Lo contrario de «leer»."),
      { kind: "build", es: "El colectivo llega en cinco minutos", answer: "Der Bus kommt in fünf Minuten", extra: ["Die", "kommen", "Stunden"] },
      { kind: "write", es: "Preguntá dónde está la parada.", references: ["Wo ist die Haltestelle", "Wo ist die Bushaltestelle"] },
      { kind: "dictation", de: "Fährt dieser Bus ins Zentrum", es: "¿Este colectivo va al centro?" },
      { kind: "speak", de: "Ich steige hier aus", es: "Me bajo acá" },
    ], "En la parada", "Un turista y una señora", [
      ["m", "Pablo", "Entschuldigung, wo ist die Haltestelle?", "Disculpe, ¿dónde está la parada?"],
      ["f", "Frau Beck", "Hier. Der Bus kommt in fünf Minuten.", "Acá. El colectivo llega en cinco minutos."],
      ["m", "Pablo", "Danke. Fährt dieser Bus ins Zentrum?", "Gracias. ¿Este colectivo va al centro?"],
      ["f", "Frau Beck", "Ja. Ich fahre auch mit dem Bus. Er ist heute sehr voll.", "Sí. Yo también voy en colectivo. Hoy está muy lleno."],
    ], [
      ch("¿Cuándo llega el colectivo?", ["En cinco minutos", "En una hora", "Mañana", "A las cinco"], "«in fünf Minuten»"),
      ch("¿Adónde quiere ir Pablo?", ["Al centro", "A la playa", "A la escuela", "Al aeropuerto"], "«ins Zentrum»"),
      tf("Frau Beck va en auto.", false, "«Ich fahre auch mit dem Bus»"),
    ], ["Para el medio de transporte se usa «mit»: «mit dem Bus», «mit dem Auto», «mit der Bahn»."], []),
  ], "Sos una persona alemana que espera el colectivo en la parada. Tratás de usted. Hablás despacio con el usuario y le preguntás adónde quiere ir.", "Guten Tag! Wohin möchten Sie?", "¡Buen día! ¿Adónde quiere ir?"),

  unit("park-a1", "En el parque", "🌳", "A1", "Contar qué ves y qué hacés en un parque.", [
    lesson("a1-pa-sonne", "Un día de sol", "Describir el parque y decir qué hace la gente.", "☀️", [
      v("Die Sonne scheint heute.", "Hoy brilla el sol.", "☀️", "Die Sonne scheint heute. Es ist warm.", "Hoy brilla el sol. Hace calor."),
      v("Wir gehen in den Park.", "Vamos al parque.", "🚶", "Wir gehen in den Park. Kommst du mit?", "Vamos al parque. ¿Venís?"),
      v("Die Kinder spielen auf der Wiese.", "Los chicos juegan en el pasto.", "🧒", "Die Kinder spielen auf der Wiese. Sie haben einen Ball.", "Los chicos juegan en el pasto. Tienen una pelota."),
      v("Ich sitze auf der Bank.", "Estoy sentado en el banco.", "🪑", "Ich sitze auf der Bank. Ich lese ein Buch.", "Estoy sentado en el banco. Leo un libro.", "«die Bank» es el banco de plaza y también el banco del dinero."),
      v("Die Blumen sind sehr schön.", "Las flores son muy lindas.", "🌷", "Die Blumen sind sehr schön. Sie sind rot und weiß.", "Las flores son muy lindas. Son rojas y blancas."),
      v("Der Baum ist sehr alt.", "El árbol es muy viejo.", "🌳", "Der Baum ist sehr alt. Er ist auch sehr groß.", "El árbol es muy viejo. También es muy grande."),
    ], [
      cz("Die ___ scheint heute.", "Hoy brilla el sol.", ["Sonne", "Blume", "Wiese", "Stadt"], "Sonne", "En alemán el sol es femenino: «die Sonne»."),
      cz("Wir gehen in ___ Park.", "Vamos al parque.", ["den", "der", "dem", "das"], "den", "Movimiento hacia un lugar: «in» + acusativo."),
      cz("Die Kinder ___ auf der Wiese.", "Los chicos juegan en el pasto.", ["spielen", "spielt", "schlafen", "essen"], "spielen", "Plural: el verbo termina en -en."),
      cz("Ich sitze auf der ___.", "Estoy sentado en el banco.", ["Bank", "Wiese", "Straße", "Treppe"], "Bank", "Asiento del parque."),
      { kind: "build", es: "Las flores son muy lindas", answer: "Die Blumen sind sehr schön", extra: ["Der", "ist", "alt"] },
      { kind: "write", es: "Decí que van (ustedes) al parque.", references: ["Wir gehen in den Park", "Wir gehen heute in den Park"] },
      { kind: "dictation", de: "Die Kinder spielen auf der Wiese", es: "Los chicos juegan en el pasto" },
      { kind: "speak", de: "Die Sonne scheint heute", es: "Hoy brilla el sol" },
    ], "Una llamada desde el parque", "Dos amigos hablan por teléfono", [
      ["f", "Eva", "Hallo Jan! Die Sonne scheint heute. Wir gehen in den Park. Kommst du mit?", "¡Hola, Jan! Hoy brilla el sol. Vamos al parque. ¿Venís?"],
      ["m", "Jan", "Ich bin schon im Park! Ich sitze auf der Bank und lese.", "¡Ya estoy en el parque! Estoy sentado en el banco y leo."],
      ["f", "Eva", "Super! Wo bist du genau?", "¡Genial! ¿Dónde estás exactamente?"],
      ["m", "Jan", "Hier ist ein Baum. Der Baum ist sehr alt und sehr groß.", "Acá hay un árbol. El árbol es muy viejo y muy grande."],
    ], [
      ch("¿Qué hace Jan?", ["Lee en un banco", "Juega a la pelota", "Duerme en casa", "Trabaja"], "«Ich sitze auf der Bank und lese»"),
      ch("¿Cómo está el tiempo?", ["Hay sol", "Llueve", "Nieva", "Hay mucho viento"], "«Die Sonne scheint»"),
      tf("Jan todavía está en su casa.", false, "«Ich bin schon im Park»"),
    ], ["«in den Park» es hacia dónde voy; «im Park» es dónde estoy."], []),
  ], "Sos un/a amigo/a alemán/a que está en el parque. Tuteás (du). Hablás despacio con el usuario, lo invitás y le preguntás qué le gusta hacer en el parque.", "Hallo! Ich bin im Park. Kommst du auch?", "¡Hola! Estoy en el parque. ¿Venís vos también?"),

  unit("kochen-a1", "Cocinar en casa", "🍲", "A1", "Hablar de lo que cocinás y pedir ayuda en la cocina.", [
    lesson("a1-ko-suppe", "Una sopa para hoy", "Decir qué cocinás, qué falta y cuándo está listo.", "🥕", [
      v("Ich koche heute eine Suppe.", "Hoy cocino una sopa.", "🍲", "Ich koche heute eine Suppe. Es ist kalt.", "Hoy cocino una sopa. Hace frío."),
      v("Ich schneide das Gemüse.", "Corto la verdura.", "🔪", "Ich schneide das Gemüse. Das Messer ist gut.", "Corto la verdura. El cuchillo es bueno."),
      v("Das Wasser kocht schon.", "El agua ya hierve.", "♨️", "Das Wasser kocht schon. Es ist sehr heiß.", "El agua ya hierve. Está muy caliente."),
      v("Die Suppe braucht noch Salz.", "A la sopa todavía le falta sal.", "🧂", "Die Suppe braucht noch Salz. Wo ist das Salz?", "A la sopa todavía le falta sal. ¿Dónde está la sal?"),
      v("Das Essen ist gleich fertig.", "La comida está casi lista.", "⏲️", "Das Essen ist gleich fertig. Hast du Hunger?", "La comida está casi lista. ¿Tenés hambre?"),
      v("Kannst du bitte den Tisch decken?", "¿Podés poner la mesa, por favor?", "🍽️", "Kannst du bitte den Tisch decken? Wir essen gleich.", "¿Podés poner la mesa, por favor? Enseguida comemos."),
    ], [
      cz("Ich ___ heute eine Suppe.", "Hoy cocino una sopa.", ["koche", "kocht", "trinke", "kaufe"], "koche", "Con «ich» el verbo termina en -e."),
      cz("Ich ___ das Gemüse.", "Corto la verdura.", ["schneide", "wasche", "kaufe", "esse"], "schneide", "Con el cuchillo."),
      cz("Die Suppe braucht noch ___.", "A la sopa todavía le falta sal.", ["Salz", "Zucker", "Wasser", "Brot"], "Salz", "Lo que le da gusto."),
      cz("Das Essen ist gleich ___.", "La comida está casi lista.", ["fertig", "kalt", "teuer", "neu"], "fertig", "Terminado."),
      { kind: "build", es: "El agua ya hierve", answer: "Das Wasser kocht schon", extra: ["Der", "kochen", "nicht"] },
      { kind: "write", es: "Pedile a un amigo que ponga la mesa.", references: ["Kannst du bitte den Tisch decken", "Kannst du den Tisch decken"] },
      { kind: "dictation", de: "Die Suppe braucht noch Salz", es: "A la sopa todavía le falta sal" },
      { kind: "speak", de: "Das Essen ist gleich fertig", es: "La comida está casi lista" },
    ], "En la cocina", "Una pareja prepara la cena", [
      ["m", "Jan", "Ich habe Hunger. Was kochst du?", "Tengo hambre. ¿Qué cocinás?"],
      ["f", "Eva", "Ich koche heute eine Suppe. Das Wasser kocht schon.", "Hoy cocino una sopa. El agua ya hierve."],
      ["m", "Jan", "Gut, ich schneide das Gemüse.", "Bien, yo corto la verdura."],
      ["f", "Eva", "Danke! Das Essen ist gleich fertig. Kannst du bitte den Tisch decken?", "¡Gracias! La comida está casi lista. ¿Podés poner la mesa, por favor?"],
    ], [
      ch("¿Qué cocina Eva?", ["Una sopa", "Una pizza", "Pescado", "Una torta"], "«eine Suppe»"),
      ch("¿Qué corta Jan?", ["La verdura", "El pan", "La carne", "El queso"], "«Ich schneide das Gemüse»"),
      tf("Eva le pide a Jan que ponga la mesa.", true, "«den Tisch decken»"),
    ], ["Con «Kannst du bitte …?» pedís ayuda: el segundo verbo va al final."], []),
  ], "Sos un/a compañero/a de piso alemán/a que está cocinando. Tuteás (du). Hablás despacio con el usuario y le preguntás qué le gusta cocinar y qué falta para la comida.", "Hallo! Ich koche. Was isst du gern?", "¡Hola! Estoy cocinando. ¿Qué te gusta comer?"),
];

export const PACK_LEBEN_37: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
