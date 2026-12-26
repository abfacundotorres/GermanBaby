// A1: ropa, biblioteca, deporte y mi pieza.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("kleidung-a1", "Probarse ropa", "👕", "A1", "Hablar de prendas, tamaños y compras simples.", [
    lesson("a1-kl-anprobe", "En la tienda de ropa", "Decir qué prenda te gusta y si te queda bien.", "👖", [
      v("Ich trage eine Jeans.", "Llevo puesto un jean.", "👖", "Ich trage eine Jeans. Sie ist blau.", "Llevo puesto un jean. Es azul."),
      v("Die Jacke ist zu groß.", "La campera es demasiado grande.", "🧥", "Die Jacke ist zu groß. Ich brauche eine kleine Jacke.", "La campera es demasiado grande. Necesito una chica."),
      v("Die Hose ist zu lang.", "El pantalón es demasiado largo.", "📏", "Die Hose ist zu lang. Ich brauche eine kurze Hose.", "El pantalón es demasiado largo. Necesito uno corto."),
      v("Ich nehme die Schuhe.", "Llevo los zapatos.", "👟", "Ich nehme die Schuhe. Sie sind bequem.", "Llevo los zapatos. Son cómodos."),
      v("Das Hemd gefällt mir.", "La camisa me gusta.", "👔", "Das Hemd gefällt mir. Die Farbe ist schön.", "La camisa me gusta. El color es lindo."),
      v("Es ist kalt, ich brauche einen Mantel.", "Hace frío, necesito un abrigo.", "🧣", "Es ist kalt, ich brauche einen Mantel. Der Winter kommt.", "Hace frío, necesito un abrigo. Llega el invierno."),
    ], [
      cz("Ich ___ eine Jeans.", "Llevo puesto un jean.", ["trage", "esse", "koche", "singe"], "trage", "Llevar ropa."),
      cz("Die Jacke ist zu ___.", "La campera es demasiado grande.", ["groß", "süß", "laut", "blau"], "groß", "No chica."),
      cz("Ich ___ die Schuhe.", "Llevo los zapatos.", ["nehme", "lese", "gehe", "sehe"], "nehme", "Comprar."),
      cz("Das Hemd ___ mir.", "La camisa me gusta.", ["gefällt", "kocht", "singt", "läuft"], "gefällt", "Agradar."),
      { kind: "build", es: "La campera es demasiado grande", answer: "Die Jacke ist zu groß", extra: ["Der", "sind", "klein"] },
      { kind: "write", es: "Decí que necesitás un abrigo.", references: ["Ich brauche einen Mantel", "Es ist kalt, ich brauche einen Mantel"] },
      { kind: "dictation", de: "Die Hose ist zu lang", es: "El pantalón es demasiado largo" },
      { kind: "speak", de: "Ich nehme die Schuhe", es: "Llevo los zapatos" },
    ], "En la tienda", "Una clienta y un vendedor", [
      ["f", "Anna", "Guten Tag. Die Hose ist zu lang. Haben Sie eine kürzere?", "Buen día. El pantalón es demasiado largo. ¿Tiene uno más corto?"],
      ["m", "Herr Roth", "Ja, hier bitte. Gefällt Ihnen das Hemd auch?", "Sí, aquí tiene. ¿También le gusta la camisa?"],
      ["f", "Anna", "Ja. Ich nehme die Hose und das Hemd.", "Sí. Llevo el pantalón y la camisa."],
      ["m", "Herr Roth", "Danke. Die Kasse ist dort.", "Gracias. La caja está allí."],
    ], [
      ch("¿Qué problema tiene el pantalón?", ["Es demasiado largo", "Es demasiado caro", "Es rojo", "Está roto"], "«zu lang»"),
      ch("¿Qué lleva Anna?", ["El pantalón y la camisa", "Solo zapatos", "Un abrigo", "Nada"], "«die Hose und das Hemd»"),
      tf("El vendedor no tiene otro pantalón.", false, "«Ja, hier bitte»"),
    ], ["«zu + adjetivo» significa demasiado: «zu groß», «zu lang», «zu teuer»."], []),
  ], "Sos un/a vendedor/a alemán/a. Tratás de usted. Hablás despacio con el usuario y le preguntás qué prenda busca y si le queda bien.", "Guten Tag! Was suchen Sie?", "¡Buen día! ¿Qué busca?"),

  unit("buecherei-a1", "En la biblioteca", "📚", "A1", "Sacar y devolver libros con frases simples.", [
    lesson("a1-bu-buch", "Un libro prestado", "Pedir un libro y preguntar por el plazo.", "📖", [
      v("Ich möchte ein Buch ausleihen.", "Quiero sacar un libro prestado.", "📖", "Ich möchte ein Buch ausleihen. Es ist für mich.", "Quiero sacar un libro prestado. Es para mí."),
      v("Ich habe einen Bibliotheksausweis.", "Tengo un carnet de biblioteca.", "🪪", "Ich habe einen Bibliotheksausweis. Hier ist er.", "Tengo un carnet de biblioteca. Aquí está."),
      v("Wie lange darf ich es behalten?", "¿Cuánto tiempo puedo quedármelo?", "⏳", "Wie lange darf ich es behalten? Ich lese langsam.", "¿Cuánto tiempo puedo quedármelo? Leo despacio."),
      v("Wo kann ich die Bücher zurückgeben?", "¿Dónde puedo devolver los libros?", "↩️", "Wo kann ich die Bücher zurückgeben? Ich habe zwei.", "¿Dónde puedo devolver los libros? Tengo dos."),
      v("Das Buch ist sehr gut.", "El libro es muy bueno.", "👍", "Das Buch ist sehr gut. Ich lese es noch einmal.", "El libro es muy bueno. Lo leo otra vez."),
      v("Es ist leise hier.", "Aquí hay silencio.", "🤫", "Es ist leise hier. Das mag ich.", "Aquí hay silencio. Eso me gusta."),
    ], [
      cz("Ich möchte ein Buch ___.", "Quiero sacar un libro prestado.", ["ausleihen", "essen", "baden", "kochen"], "ausleihen", "Pedir prestado."),
      cz("Ich habe einen ___.", "Tengo un carnet de biblioteca.", ["Bibliotheksausweis", "Hund", "Stuhl", "Garten"], "Bibliotheksausweis", "Identificación."),
      cz("Wo kann ich die Bücher ___?", "¿Dónde puedo devolver los libros?", ["zurückgeben", "essen", "baden", "laufen"], "zurückgeben", "Devolver."),
      cz("Es ist ___ hier.", "Aquí hay silencio.", ["leise", "blau", "süß", "heiß"], "leise", "Sin ruido."),
      { kind: "build", es: "El libro es muy bueno", answer: "Das Buch ist sehr gut", extra: ["Der", "sind", "schlecht"] },
      { kind: "write", es: "Decí que querés sacar un libro prestado.", references: ["Ich möchte ein Buch ausleihen", "Ich möchte ein Buch ausleihen."] },
      { kind: "dictation", de: "Wie lange darf ich es behalten", es: "¿Cuánto tiempo puedo quedármelo?" },
      { kind: "speak", de: "Ich habe einen Bibliotheksausweis", es: "Tengo un carnet de biblioteca" },
    ], "En la biblioteca", "Un lector y una bibliotecaria", [
      ["m", "Tom", "Guten Tag. Ich möchte ein Buch ausleihen. Ich habe einen Bibliotheksausweis.", "Buen día. Quiero sacar un libro prestado. Tengo un carnet de biblioteca."],
      ["f", "Frau Beck", "Sehr gut. Hier ist das Buch.", "Muy bien. Aquí está el libro."],
      ["m", "Tom", "Wie lange darf ich es behalten?", "¿Cuánto tiempo puedo quedármelo?"],
      ["f", "Frau Beck", "Vier Wochen.", "Cuatro semanas."],
    ], [
      ch("¿Qué quiere Tom?", ["Sacar un libro prestado", "Comprar un libro", "Vender un libro", "Escribir un libro"], "«ausleihen»"),
      ch("¿Cuánto puede quedárselo?", ["Cuatro semanas", "Un día", "Un año", "Una hora"], "«Vier Wochen»"),
      tf("Tom no tiene carnet.", false, "«Ich habe einen Bibliotheksausweis»"),
    ], ["En las bibliotecas alemanas se pide prestado con carnet y se devuelve en una fecha fija."], []),
  ], "Sos un/a bibliotecario/a alemán/a. Tratás de usted. Hablás despacio con el usuario y le preguntás si tiene carnet y qué libro quiere.", "Guten Tag! Kann ich helfen?", "¡Buen día! ¿Puedo ayudar?"),

  unit("sport-a1", "Hacer deporte", "⚽", "A1", "Hablar de qué deporte jugás y cuándo.", [
    lesson("a1-sp-verein", "Mi deporte", "Decir qué te gusta jugar y cuándo.", "🏃", [
      v("Ich spiele gern Fußball.", "Me gusta jugar al fútbol.", "⚽", "Ich spiele gern Fußball. Mit Freunden macht es Spaß.", "Me gusta jugar al fútbol. Con amigos es divertido."),
      v("Ich gehe jeden Montag schwimmen.", "Voy a nadar todos los lunes.", "🏊", "Ich gehe jeden Montag schwimmen. Das Wasser ist warm.", "Voy a nadar todos los lunes. El agua está tibia."),
      v("Wir spielen am Sonntag.", "Jugamos el domingo.", "📅", "Wir spielen am Sonntag. Das Spiel beginnt um zehn.", "Jugamos el domingo. El partido empieza a las diez."),
      v("Hast du Lust auf Tennis?", "¿Tenés ganas de jugar al tenis?", "🎾", "Hast du Lust auf Tennis? Das Wetter ist schön.", "¿Tenés ganas de jugar al tenis? El tiempo está lindo."),
      v("Ich bin müde nach dem Training.", "Estoy cansado después del entrenamiento.", "😴", "Ich bin müde nach dem Training. Ich gehe früh schlafen.", "Estoy cansado después del entrenamiento. Me voy a dormir temprano."),
      v("Wer gewinnt heute?", "¿Quién gana hoy?", "🏆", "Wer gewinnt heute? Ich glaube, wir.", "¿Quién gana hoy? Creo que nosotros."),
    ], [
      cz("Ich spiele gern ___.", "Me gusta jugar al fútbol.", ["Fußball", "Suppe", "Schuhe", "Brot"], "Fußball", "Deporte con pelota."),
      cz("Ich gehe jeden Montag ___.", "Voy a nadar todos los lunes.", ["schwimmen", "essen", "kochen", "lesen"], "schwimmen", "En el agua."),
      cz("Hast du ___ auf Tennis?", "¿Tenés ganas de jugar al tenis?", ["Lust", "Hund", "Tisch", "Auto"], "Lust", "Ganas."),
      cz("Ich bin müde nach dem ___.", "Estoy cansado después del entrenamiento.", ["Training", "Brot", "Haus", "Wasser"], "Training", "Práctica."),
      { kind: "build", es: "Jugamos el domingo", answer: "Wir spielen am Sonntag", extra: ["Ihr", "spielt", "Montag"] },
      { kind: "write", es: "Preguntá si tiene ganas de jugar al tenis.", references: ["Hast du Lust auf Tennis", "Hast du Lust auf Tennis?"] },
      { kind: "dictation", de: "Ich gehe jeden Montag schwimmen", es: "Voy a nadar todos los lunes" },
      { kind: "speak", de: "Ich spiele gern Fußball", es: "Me gusta jugar al fútbol" },
    ], "En el club", "Dos amigos hablan", [
      ["m", "Jan", "Ich spiele gern Fußball. Wir spielen am Sonntag. Hast du Lust?", "Me gusta jugar al fútbol. Jugamos el domingo. ¿Tenés ganas?"],
      ["f", "Eva", "Ja, gern! Ich gehe jeden Montag schwimmen, aber am Sonntag habe ich Zeit.", "¡Sí, con gusto! Voy a nadar todos los lunes, pero el domingo tengo tiempo."],
      ["m", "Jan", "Super. Das Spiel beginnt um zehn.", "Genial. El partido empieza a las diez."],
      ["f", "Eva", "Gut. Bis Sonntag!", "Bien. ¡Hasta el domingo!"],
    ], [
      ch("¿Qué deporte juega Jan?", ["Fútbol", "Tenis", "Natación", "Básquet"], "«Fußball»"),
      ch("¿Qué hace Eva los lunes?", ["Va a nadar", "Juega al fútbol", "Estudia", "Duerme"], "«jeden Montag schwimmen»"),
      tf("El partido empieza a las cinco.", false, "«um zehn»"),
    ], ["«Hast du Lust auf …?» es una forma simple de invitar a hacer algo."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás qué deporte le gusta y cuándo lo practica.", "Hallo! Welchen Sport machst du gern?", "¡Hola! ¿Qué deporte te gusta hacer?"),

  unit("zimmer-a1", "Mi pieza", "🛏️", "A1", "Describir objetos y su lugar en una pieza.", [
    lesson("a1-zi-moebel", "Los muebles", "Decir qué hay en una pieza y dónde está cada cosa.", "🪑", [
      v("Im Zimmer steht ein Bett.", "En la pieza hay una cama.", "🛏️", "Im Zimmer steht ein Bett. Es ist groß.", "En la pieza hay una cama. Es grande."),
      v("Das Fenster ist offen.", "La ventana está abierta.", "🪟", "Das Fenster ist offen. Es ist warm.", "La ventana está abierta. Hace calor."),
      v("Der Schrank ist neu.", "El placard es nuevo.", "🚪", "Der Schrank ist neu. Er ist aus Holz.", "El placard es nuevo. Es de madera."),
      v("Die Lampe ist auf dem Tisch.", "La lámpara está sobre la mesa.", "💡", "Die Lampe ist auf dem Tisch. Sie ist hell.", "La lámpara está sobre la mesa. Es luminosa."),
      v("Wo ist mein Schlüssel?", "¿Dónde está mi llave?", "🔑", "Wo ist mein Schlüssel? Ich suche ihn.", "¿Dónde está mi llave? La busco."),
      v("Das Zimmer ist sauber.", "La pieza está limpia.", "🧼", "Das Zimmer ist sauber. Ich putze jeden Tag.", "La pieza está limpia. Limpio todos los días."),
    ], [
      cz("Im Zimmer ___ ein Bett.", "En la pieza hay una cama.", ["steht", "isst", "läuft", "singt"], "steht", "Está parado."),
      cz("Das ___ ist offen.", "La ventana está abierta.", ["Fenster", "Brot", "Auto", "Hund"], "Fenster", "Por donde entra luz."),
      cz("Die ___ ist auf dem Tisch.", "La lámpara está sobre la mesa.", ["Lampe", "Katze", "Hose", "Jacke"], "Lampe", "Da luz."),
      cz("Wo ist mein ___?", "¿Dónde está mi llave?", ["Schlüssel", "Hund", "Brot", "Stuhl"], "Schlüssel", "Abre la puerta."),
      { kind: "build", es: "El placard es nuevo", answer: "Der Schrank ist neu", extra: ["Die", "sind", "alt"] },
      { kind: "write", es: "Preguntá dónde está tu llave.", references: ["Wo ist mein Schlüssel", "Wo ist mein Schlüssel?"] },
      { kind: "dictation", de: "Das Zimmer ist sauber", es: "La pieza está limpia" },
      { kind: "speak", de: "Im Zimmer steht ein Bett", es: "En la pieza hay una cama" },
    ], "En casa", "Dos compañeros de piso", [
      ["f", "Lea", "Das Zimmer ist sauber. Der Schrank ist neu.", "La pieza está limpia. El placard es nuevo."],
      ["m", "Tom", "Wo ist mein Schlüssel?", "¿Dónde está mi llave?"],
      ["f", "Lea", "Die Lampe ist auf dem Tisch. Der Schlüssel ist dort.", "La lámpara está sobre la mesa. La llave está allí."],
      ["m", "Tom", "Danke! Das Fenster ist offen, ich mache es zu.", "¡Gracias! La ventana está abierta, la cierro."],
    ], [
      ch("¿Qué busca Tom?", ["Su llave", "Su libro", "Su teléfono", "Su abrigo"], "«Schlüssel»"),
      ch("¿Cómo está la pieza?", ["Limpia", "Sucia", "Rota", "Oscura"], "«sauber»"),
      tf("El placard es viejo.", false, "«neu»"),
    ], ["Con «stehen», «liegen» y «sein» se describe dónde está cada objeto."], []),
  ], "Sos un/a compañero/a de piso alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás cómo es su pieza y dónde están sus cosas.", "Hallo! Wie ist dein Zimmer?", "¡Hola! ¿Cómo es tu pieza?"),
];

export const PACK_LEBEN_33: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
