// A1: los colores, armar la valija, una fiesta en casa, la isla.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("farben-a1", "Todos los colores", "🎨", "A1", "Decir de qué color son las cosas.", [
    lesson("a1-fa-bunt", "Rojo, verde, azul", "Nombrar colores y elegir uno.", "🖍️", [
      v("Meine Lieblingsfarbe ist Grün.", "Mi color preferido es el verde.", "💚", "Meine Lieblingsfarbe ist Grün. Und deine?", "Mi color preferido es el verde. ¿Y el tuyo?"),
      v("Welche Farbe hat dein Auto?", "¿De qué color es tu auto?", "🚗", "Welche Farbe hat dein Auto? Rot oder schwarz?", "¿De qué color es tu auto? ¿Rojo o negro?"),
      v("Der Himmel ist heute grau.", "El cielo hoy está gris.", "☁️", "Der Himmel ist heute grau. Es regnet bald.", "El cielo hoy está gris. Pronto llueve."),
      v("Ihre Haare sind jetzt blau.", "Ahora tiene el pelo azul.", "💙", "Ihre Haare sind jetzt blau. Oma findet das toll!", "Ahora tiene el pelo azul. ¡A la abuela le parece genial!"),
      v("Das weiße Hemd ist schmutzig.", "La camisa blanca está sucia.", "👕", "Das weiße Hemd ist schmutzig. Da ist Tomatensoße!", "La camisa blanca está sucia. ¡Ahí hay salsa de tomate!"),
      v("Rot und Gelb ist zusammen Orange.", "Rojo y amarillo juntos dan naranja.", "🍊", "Rot und Gelb ist zusammen Orange. Probier mal!", "Rojo y amarillo juntos dan naranja. ¡Probá!"),
    ], [
      cz("Welche Farbe ___ dein Auto?", "¿De qué color es tu auto?", ["hat", "ist", "haben", "habe"], "hat", "En alemán el auto «tiene» un color."),
      cz("Ihre Haare ___ jetzt blau.", "Ahora tiene el pelo azul.", ["sind", "ist", "bin", "seid"], "sind", "«die Haare» es plural."),
      cz("Das ___ Hemd ist schmutzig.", "La camisa blanca está sucia.", ["weiße", "weißer", "weißes", "weiß"], "weiße", "Con «das»: -e."),
      cz("Meine Lieblingsfarbe ___ Grün.", "Mi color preferido es el verde.", ["ist", "sind", "hat", "bist"], "ist", "sie ist."),
      { kind: "build", es: "El cielo hoy está gris", answer: "Der Himmel ist heute grau", extra: ["Die", "sind", "blau"] },
      { kind: "write", es: "Preguntale a un amigo de qué color es su auto.", references: ["Welche Farbe hat dein Auto", "Was für eine Farbe hat dein Auto"] },
      { kind: "dictation", de: "Meine Lieblingsfarbe ist Grün", es: "Mi color preferido es el verde" },
      { kind: "speak", de: "Rot und Gelb ist zusammen Orange", es: "Rojo y amarillo juntos dan naranja" },
    ], "El gato azul", "Una nena pinta con su papá", [
      ["m", "Papa", "Schön, Mia! Was ist das?", "¡Lindo, Mia! ¿Qué es eso?"],
      ["f", "Mia", "Das ist unsere Katze. Sie ist blau.", "Es nuestra gata. Es azul."],
      ["m", "Papa", "Aber unsere Katze ist weiß.", "Pero nuestra gata es blanca."],
      ["f", "Mia", "Nein, Papa. Jetzt nicht mehr.", "No, papá. Ya no."],
      ["m", "Papa", "Mia? Wo ist die Farbe?", "¿Mia? ¿Dónde está la pintura?"],
    ], [
      ch("¿De qué color era la gata?", ["Blanca", "Azul", "Negra", "Gris"], "«unsere Katze ist weiß»"),
      ch("¿Qué hizo Mia, seguramente?", ["Pintó a la gata", "Perdió la gata", "Compró otra gata", "Dibujó un perro"], "«Jetzt nicht mehr»"),
      tf("El papá se da cuenta y busca la pintura.", true, "«Wo ist die Farbe?»"),
    ], ["Los colores como adjetivo van en minúscula: «Das Auto ist rot»; como sustantivo, en mayúscula: «Rot ist schön»."], []),
  ], "Vendés ropa y pintura en Alemania. Tuteás (du). Hablás despacio, le preguntás al usuario cuál es su color preferido, de qué color es su casa y qué color no le gusta.", "Hallo! Sag mal, welche Farbe magst du am liebsten?", "¡Hola! Decime, ¿qué color te gusta más?"),

  unit("koffer-a1", "Armar la valija", "🧳", "A1", "Decir qué llevás y qué falta.", [
    lesson("a1-ko-packen", "¿Entra todo?", "Nombrar cosas para un viaje y decir qué necesitás.", "🎒", [
      v("Ich packe meinen Koffer.", "Estoy armando la valija.", "🧳", "Ich packe meinen Koffer. Morgen fahre ich weg.", "Estoy armando la valija. Mañana me voy."),
      v("Der Koffer ist zu voll.", "La valija está demasiado llena.", "😖", "Der Koffer ist zu voll. Ich nehme nur drei Hosen mit.", "La valija está demasiado llena. Llevo solo tres pantalones."),
      v("Brauchst du wirklich fünf Pullover?", "¿De verdad necesitás cinco pulóveres?", "🧶", "Brauchst du wirklich fünf Pullover? Es ist Sommer!", "¿De verdad necesitás cinco pulóveres? ¡Es verano!"),
      v("Vergiss deinen Pass nicht!", "¡No te olvides el pasaporte!", "🛂", "Vergiss deinen Pass nicht! Er liegt auf dem Tisch.", "¡No te olvides el pasaporte! Está sobre la mesa."),
      v("Meine Zahnbürste ist schon im Koffer.", "Mi cepillo de dientes ya está en la valija.", "🪥", "Meine Zahnbürste ist schon im Koffer. Und jetzt?", "Mi cepillo de dientes ya está en la valija. ¿Y ahora?"),
      v("Wie schwer ist deine Tasche?", "¿Cuánto pesa tu bolso?", "⚖️", "Wie schwer ist deine Tasche? Zehn Kilo!", "¿Cuánto pesa tu bolso? ¡Diez kilos!"),
    ], [
      cz("Ich packe ___ Koffer.", "Estoy armando la valija.", ["meinen", "mein", "meine", "meiner"], "meinen", "«der Koffer», acusativo: meinen."),
      cz("___ deinen Pass nicht!", "¡No te olvides el pasaporte!", ["Vergiss", "Vergisst", "Vergessen", "Vergesst"], "Vergiss", "Imperativo de du."),
      cz("___ schwer ist deine Tasche?", "¿Cuánto pesa tu bolso?", ["Wie", "Was", "Wer", "Wo"], "Wie", "«wie schwer» = cuánto pesa."),
      cz("Der Koffer ist ___ voll.", "La valija está demasiado llena.", ["zu", "auf", "mit", "an"], "zu", "«zu» + adjetivo = demasiado."),
      { kind: "build", es: "Mi cepillo de dientes ya está en la valija", answer: "Meine Zahnbürste ist schon im Koffer", extra: ["Mein", "in", "sind"] },
      { kind: "write", es: "Decile a un amigo que no se olvide el pasaporte.", references: ["Vergiss deinen Pass nicht", "Vergiss nicht deinen Pass"] },
      { kind: "dictation", de: "Der Koffer ist zu voll", es: "La valija está demasiado llena" },
      { kind: "speak", de: "Brauchst du wirklich fünf Pullover", es: "¿De verdad necesitás cinco pulóveres?" },
    ], "La valija pesada", "Una pareja antes del viaje", [
      ["m", "Tom", "Dein Koffer ist zu voll, Eva!", "¡Tu valija está demasiado llena, Eva!"],
      ["f", "Eva", "Nein, ich nehme nur drei Kleider mit.", "No, llevo solo tres vestidos."],
      ["m", "Tom", "Warum ist er dann so schwer?", "¿Y entonces por qué pesa tanto?"],
      ["f", "Eva", "Da sind auch zehn Bücher.", "También hay diez libros."],
      ["m", "Tom", "Wir bleiben nur zwei Tage!", "¡Nos quedamos solo dos días!"],
    ], [
      ch("¿Por qué pesa tanto la valija?", ["Por los libros", "Por los vestidos", "Por los zapatos", "Por la comida"], "«Da sind auch zehn Bücher»"),
      ch("¿Cuánto dura el viaje?", ["Dos días", "Dos semanas", "Tres días", "Diez días"], "«Wir bleiben nur zwei Tage!»"),
      tf("Eva lleva tres vestidos.", true, "«nur drei Kleider»"),
    ], ["«mitnehmen» se separa: «Ich nehme drei Hosen mit»."], []),
  ], "Viajás mañana con el usuario. Tuteás (du). Hablás despacio, le preguntás qué lleva en la valija, si tiene el pasaporte, cuántos pantalones y zapatos, y opinás.", "Hallo! Ist dein Koffer schon fertig?", "¡Hola! ¿Ya está lista tu valija?"),

  unit("party-a1", "Una fiesta en casa", "🎈", "A1", "Invitar, ofrecer algo y presentarte.", [
    lesson("a1-pa-gaeste", "Pasá, pasá", "Recibir invitados y charlar un poco.", "🥳", [
      v("Am Samstag mache ich eine Party.", "El sábado hago una fiesta.", "🎈", "Am Samstag mache ich eine Party. Kommst du auch?", "El sábado hago una fiesta. ¿Venís vos también?"),
      v("Komm rein, die Tür ist offen!", "¡Pasá, la puerta está abierta!", "🚪", "Komm rein, die Tür ist offen! Alle sind schon da.", "¡Pasá, la puerta está abierta! Ya están todos."),
      v("Was möchtest du trinken?", "¿Qué querés tomar?", "🥤", "Was möchtest du trinken? Wir haben Saft und Bier.", "¿Qué querés tomar? Tenemos jugo y cerveza."),
      v("Kennst du hier viele Leute?", "¿Conocés a mucha gente acá?", "👥", "Kennst du hier viele Leute? Ich kenne nur Anna.", "¿Conocés a mucha gente acá? Yo conozco solo a Anna."),
      v("Tanzt du mit mir?", "¿Bailás conmigo?", "💃", "Tanzt du mit mir? Die Musik ist super!", "¿Bailás conmigo? ¡La música es genial!"),
      v("Wir tanzen bis zwei Uhr.", "Bailamos hasta las dos.", "🕑", "Wir tanzen bis zwei Uhr. Die Nachbarn tanzen auch!", "Bailamos hasta las dos. ¡Los vecinos también bailan!"),
    ], [
      cz("Am Samstag ___ ich eine Party.", "El sábado hago una fiesta.", ["mache", "machst", "macht", "machen"], "mache", "ich → -e."),
      cz("Was ___ du trinken?", "¿Qué querés tomar?", ["möchtest", "möchte", "möchten", "möchtet"], "möchtest", "du möchtest."),
      cz("Tanzt du mit ___?", "¿Bailás conmigo?", ["mir", "mich", "ich", "mein"], "mir", "«mit» + dativo."),
      cz("___ du hier viele Leute?", "¿Conocés a mucha gente acá?", ["Kennst", "Kenne", "Kennt", "Kennen"], "Kennst", "du → -st."),
      { kind: "build", es: "Bailamos hasta las dos", answer: "Wir tanzen bis zwei Uhr", extra: ["Ich", "tanzt", "zwölf"] },
      { kind: "write", es: "Contá que el sábado hacés una fiesta.", references: ["Am Samstag mache ich eine Party", "Ich mache am Samstag eine Party"] },
      { kind: "dictation", de: "Komm rein, die Tür ist offen", es: "¡Pasá, la puerta está abierta!" },
      { kind: "speak", de: "Was möchtest du trinken", es: "¿Qué querés tomar?" },
    ], "La fiesta equivocada", "Un invitado llega a una fiesta", [
      ["f", "Lea", "Hallo! Komm rein, die Tür ist offen!", "¡Hola! ¡Pasá, la puerta está abierta!"],
      ["m", "Max", "Danke! Hier ist ein Kuchen.", "¡Gracias! Acá hay una torta."],
      ["f", "Lea", "Super! Wie heißt du?", "¡Genial! ¿Cómo te llamás?"],
      ["m", "Max", "Max. Ich bin ein Freund von Jan.", "Max. Soy un amigo de Jan."],
      ["f", "Lea", "Jan? Hier wohnt kein Jan. Aber der Kuchen bleibt hier!", "¿Jan? Acá no vive ningún Jan. ¡Pero la torta se queda!"],
    ], [
      ch("¿Qué trae Max?", ["Una torta", "Vino", "Flores", "Música"], "«Hier ist ein Kuchen»"),
      ch("¿Cuál es el problema?", ["Es la fiesta equivocada", "Llegó tarde", "No hay música", "Se olvidó el regalo"], "«Hier wohnt kein Jan»"),
      tf("Lea conoce a Jan.", false, "«Hier wohnt kein Jan»"),
    ], ["«kennen» = conocer; «wissen» = saber: «Ich kenne Anna. Ich weiß es nicht»."], []),
  ], "Hacés una fiesta en tu casa en Alemania. Tuteás (du). Hablás despacio, recibís al usuario, le ofrecés algo de tomar y le preguntás a quién conoce y si le gusta bailar.", "Hallo, schön, dass du da bist! Komm rein!", "¡Hola, qué lindo que viniste! ¡Pasá!"),

  unit("insel-a1", "En la isla", "🏝️", "A1", "Contar vacaciones simples en una isla.", [
    lesson("a1-in-sand", "Sol y arena", "Decir qué hacés y qué ves en la isla.", "🐚", [
      v("Wir sind auf einer kleinen Insel.", "Estamos en una isla chiquita.", "🏝️", "Wir sind auf einer kleinen Insel. Hier fahren keine Autos.", "Estamos en una isla chiquita. Acá no andan autos."),
      v("Das Schiff fährt um neun Uhr.", "El barco sale a las nueve.", "⛴️", "Das Schiff fährt um neun Uhr. Sei bitte pünktlich!", "El barco sale a las nueve. ¡Sé puntual, por favor!"),
      v("Im Sand liegt eine Muschel.", "En la arena hay un caracol de mar.", "🐚", "Im Sand liegt eine Muschel. Ich nehme sie mit.", "En la arena hay un caracol de mar. Me lo llevo."),
      v("Ich habe einen Sonnenbrand.", "Me quemé con el sol.", "🥵", "Ich habe einen Sonnenbrand. Mein Rücken ist ganz rot.", "Me quemé con el sol. Tengo la espalda toda roja."),
      v("Jeden Abend essen wir Fisch.", "Todas las noches comemos pescado.", "🐟", "Jeden Abend essen wir Fisch. Der Koch hat nur Fisch.", "Todas las noches comemos pescado. El cocinero tiene solo pescado."),
      v("Hier ist es sehr ruhig.", "Acá está muy tranquilo.", "🤫", "Hier ist es sehr ruhig. Ich höre nur das Meer.", "Acá está muy tranquilo. Escucho solo el mar."),
    ], [
      cz("Das Schiff ___ um neun Uhr.", "El barco sale a las nueve.", ["fährt", "fahre", "fahren", "fahrt"], "fährt", "es fährt (a → ä)."),
      cz("Ich habe ___ Sonnenbrand.", "Me quemé con el sol.", ["einen", "ein", "eine", "einem"], "einen", "«der Sonnenbrand», acusativo."),
      cz("Wir sind auf ___ kleinen Insel.", "Estamos en una isla chiquita.", ["einer", "eine", "ein", "einen"], "einer", "Dónde: dativo femenino."),
      cz("Jeden Abend ___ wir Fisch.", "Todas las noches comemos pescado.", ["essen", "isst", "esse", "esst"], "essen", "wir → -en."),
      { kind: "build", es: "Acá está muy tranquilo", answer: "Hier ist es sehr ruhig", extra: ["laut", "er", "sind"] },
      { kind: "write", es: "Decí que el barco sale a las nueve.", references: ["Das Schiff fährt um neun Uhr", "Das Schiff fährt um neun"] },
      { kind: "dictation", de: "Im Sand liegt eine Muschel", es: "En la arena hay un caracol de mar" },
      { kind: "speak", de: "Ich habe einen Sonnenbrand", es: "Me quemé con el sol" },
    ], "Sin señal", "Una pareja en la isla", [
      ["m", "Jan", "Hier ist es sehr ruhig. Wunderbar!", "Acá está muy tranquilo. ¡Maravilloso!"],
      ["f", "Anna", "Ja. Mein Handy geht hier nicht.", "Sí. Mi celular acá no anda."],
      ["m", "Jan", "Super! Kein Büro, kein Chef.", "¡Genial! Sin oficina, sin jefe."],
      ["f", "Anna", "Doch. Dort kommt dein Chef.", "No creas. Ahí viene tu jefe."],
      ["m", "Jan", "Wann fährt das nächste Schiff?", "¿Cuándo sale el próximo barco?"],
    ], [
      ch("¿Por qué está contento Jan al principio?", ["No hay celular ni jefe", "Hay buena comida", "Llueve", "Ganó un premio"], "«Kein Büro, kein Chef»"),
      ch("¿A quién ven en la isla?", ["Al jefe de Jan", "A un pescador", "A los hijos", "A nadie"], "«Dort kommt dein Chef»"),
      tf("Jan ahora se quiere ir.", true, "«Wann fährt das nächste Schiff?»"),
    ], ["Con islas se usa «auf»: «Ich bin auf Mallorca», «auf einer Insel»."], []),
  ], "Tenés un hotelito en una isla alemana. Tratás de usted. Hablás despacio, le preguntás al usuario cuántos días se queda, qué quiere hacer y si le gusta el pescado.", "Willkommen auf unserer Insel! Wie war die Fahrt?", "¡Bienvenido a nuestra isla! ¿Cómo estuvo el viaje?"),
];

export const PACK_LEBEN_73: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
