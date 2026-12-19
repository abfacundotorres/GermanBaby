// A1: rutina diaria, en el médico, mi casa y pasatiempos (frases de supervivencia).
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("tagesablauf-a1", "Mi día", "⏰", "A1", "Contar tu rutina diaria con horarios simples.", [
    lesson("a1-ta-tag", "Mi rutina", "Decir a qué hora hacés cada cosa.", "🌅", [
      v("Ich stehe um sieben Uhr auf.", "Me levanto a las siete.", "⏰", "Ich stehe um sieben Uhr auf. Dann dusche ich.", "Me levanto a las siete. Después me ducho."),
      v("Ich frühstücke um acht.", "Desayuno a las ocho.", "🥐", "Ich frühstücke um acht. Ich trinke Kaffee.", "Desayuno a las ocho. Tomo café."),
      v("Ich arbeite von neun bis fünf.", "Trabajo de nueve a cinco.", "💼", "Ich arbeite von neun bis fünf. Das ist lang.", "Trabajo de nueve a cinco. Es largo."),
      v("Ich gehe um zehn ins Bett.", "Me voy a dormir a las diez.", "🛏️", "Ich gehe um zehn ins Bett. Ich bin müde.", "Me voy a dormir a las diez. Estoy cansado."),
      v("Heute ist Montag.", "Hoy es lunes.", "📅", "Heute ist Montag. Morgen ist Dienstag.", "Hoy es lunes. Mañana es martes."),
      v("Am Wochenende schlafe ich lange.", "El fin de semana duermo mucho.", "😴", "Am Wochenende schlafe ich lange. Das ist schön.", "El fin de semana duermo mucho. Es lindo."),
    ], [
      cz("Ich stehe um sieben Uhr ___.", "Me levanto a las siete.", ["auf", "an", "ab", "zu"], "auf", "«aufstehen»."),
      cz("Ich ___ um acht.", "Desayuno a las ocho.", ["frühstücke", "schlafe", "laufe", "lese"], "frühstücke", "Primera comida."),
      cz("Ich arbeite von neun ___ fünf.", "Trabajo de nueve a cinco.", ["bis", "nach", "mit", "bei"], "bis", "«von … bis»."),
      cz("Heute ___ Montag.", "Hoy es lunes.", ["ist", "bin", "hat", "habe"], "ist", "«sein»."),
      { kind: "build", es: "Me voy a dormir a las diez", answer: "Ich gehe um zehn ins Bett", extra: ["Du", "gehst", "acht"] },
      { kind: "write", es: "Decí a qué hora te levantás.", references: ["Ich stehe um sieben Uhr auf", "Ich stehe um sechs Uhr auf"] },
      { kind: "dictation", de: "Ich frühstücke um acht", es: "Desayuno a las ocho" },
      { kind: "speak", de: "Am Wochenende schlafe ich lange", es: "El fin de semana duermo mucho" },
    ], "En la oficina", "Dos colegas hablan de su día", [
      ["f", "Anna", "Ich stehe um sieben Uhr auf. Ich frühstücke um acht.", "Me levanto a las siete. Desayuno a las ocho."],
      ["m", "Tom", "Ich arbeite von neun bis fünf. Heute ist Montag.", "Trabajo de nueve a cinco. Hoy es lunes."],
      ["f", "Anna", "Ich gehe um zehn ins Bett.", "Me voy a dormir a las diez."],
      ["m", "Tom", "Am Wochenende schlafe ich lange.", "El fin de semana duermo mucho."],
    ], [
      ch("¿A qué hora se levanta Anna?", ["A las siete", "A las cinco", "A las diez", "A las doce"], "«um sieben Uhr»"),
      ch("¿Qué día es hoy?", ["Lunes", "Martes", "Viernes", "Domingo"], "«Montag»"),
      tf("Tom duerme poco el fin de semana.", false, "«schlafe ich lange»"),
    ], ["En alemán la hora se dice con «um»: «um sieben Uhr»."], []),
  ], "Sos un/a alemán/a simpático/a. Tuteás (du). Hablás despacio con el usuario y le preguntás a qué hora se levanta, desayuna, trabaja y se acuesta.", "Hallo! Wann stehst du auf?", "¡Hola! ¿A qué hora te levantás?"),

  unit("arzt-a1", "No me siento bien", "🤒", "A1", "Decir qué te duele y pedir ayuda.", [
    lesson("a1-ar-weh", "Me duele", "Explicar un malestar simple.", "🩺", [
      v("Mein Kopf tut weh.", "Me duele la cabeza.", "🤕", "Mein Kopf tut weh. Ich bin müde.", "Me duele la cabeza. Estoy cansado."),
      v("Ich bin krank.", "Estoy enfermo.", "🤒", "Ich bin krank. Ich bleibe zu Hause.", "Estoy enfermo. Me quedo en casa."),
      v("Ich brauche einen Arzt.", "Necesito un médico.", "👨‍⚕️", "Ich brauche einen Arzt. Bitte schnell.", "Necesito un médico. Por favor, rápido."),
      v("Ich habe Bauchschmerzen.", "Tengo dolor de panza.", "🤢", "Ich habe Bauchschmerzen. Ich esse nichts.", "Tengo dolor de panza. No como nada."),
      v("Ich habe Fieber.", "Tengo fiebre.", "🌡️", "Ich habe Fieber. Mir ist kalt.", "Tengo fiebre. Tengo frío."),
      v("Es tut hier weh.", "Me duele acá.", "👆", "Es tut hier weh. Das ist schlimm.", "Me duele acá. Es feo."),
    ], [
      cz("Mein Kopf tut ___.", "Me duele la cabeza.", ["weh", "gut", "laut", "blau"], "weh", "«wehtun»."),
      cz("Ich bin ___.", "Estoy enfermo.", ["krank", "blau", "laut", "klein"], "krank", "Enfermo."),
      cz("Ich brauche einen ___.", "Necesito un médico.", ["Arzt", "Tisch", "Hut", "Apfel"], "Arzt", "Doctor."),
      cz("Ich habe ___.", "Tengo fiebre.", ["Fieber", "Brot", "Hunde", "Schuhe"], "Fieber", "Temperatura alta."),
      { kind: "build", es: "Tengo dolor de panza", answer: "Ich habe Bauchschmerzen", extra: ["Du", "hast", "Kopf"] },
      { kind: "write", es: "Decí que necesitás un médico.", references: ["Ich brauche einen Arzt", "Ich brauche einen Arzt."] },
      { kind: "dictation", de: "Mein Kopf tut weh", es: "Me duele la cabeza" },
      { kind: "speak", de: "Ich habe Fieber", es: "Tengo fiebre" },
    ], "En el consultorio", "Una paciente y un médico", [
      ["f", "Frau Aydin", "Guten Tag. Ich bin krank. Mein Kopf tut weh.", "Buen día. Estoy enferma. Me duele la cabeza."],
      ["m", "Herr Neumann", "Haben Sie Fieber?", "¿Tiene fiebre?"],
      ["f", "Frau Aydin", "Ja, ich habe Fieber. Und Bauchschmerzen.", "Sí, tengo fiebre. Y dolor de panza."],
      ["m", "Herr Neumann", "Wo tut es weh?", "¿Dónde le duele?"],
    ], [
      ch("¿Qué le duele a Frau Aydin primero?", ["La cabeza", "La mano", "El pie", "El ojo"], "«Kopf tut weh»"),
      ch("¿Qué más tiene?", ["Fiebre", "Hambre", "Frío", "Sueño"], "«Fieber»"),
      tf("Frau Aydin está sana.", false, "«Ich bin krank»"),
    ], ["Para decir qué te duele se usa «Mein/e … tut weh»."], []),
  ], "Sos un/a médico/a alemán/a amable. Tratás de usted. Hablás despacio con el usuario y le preguntás qué le duele, si tiene fiebre y desde cuándo.", "Guten Tag! Was fehlt Ihnen?", "¡Buen día! ¿Qué le pasa?"),

  unit("wohnung-a1", "Mi casa", "🏠", "A1", "Describir tu casa y sus ambientes.", [
    lesson("a1-wo-haus", "Dónde vivo", "Hablar de tu casa con frases simples.", "🛋️", [
      v("Ich wohne in einer Wohnung.", "Vivo en un departamento.", "🏢", "Ich wohne in einer Wohnung. Sie ist hell.", "Vivo en un departamento. Es luminoso."),
      v("Mein Zimmer ist klein.", "Mi cuarto es chico.", "🛏️", "Mein Zimmer ist klein. Es ist gemütlich.", "Mi cuarto es chico. Es acogedor."),
      v("Das Bad ist neben der Küche.", "El baño está al lado de la cocina.", "🚿", "Das Bad ist neben der Küche. Die Tür ist weiß.", "El baño está al lado de la cocina. La puerta es blanca."),
      v("Ich habe einen Balkon.", "Tengo un balcón.", "🌿", "Ich habe einen Balkon. Dort trinke ich Tee.", "Tengo un balcón. Ahí tomo té."),
      v("Die Wohnung hat drei Zimmer.", "El departamento tiene tres ambientes.", "3️⃣", "Die Wohnung hat drei Zimmer. Wir sind drei.", "El departamento tiene tres ambientes. Somos tres."),
      v("Wir haben einen Garten.", "Tenemos un jardín.", "🌳", "Wir haben einen Garten. Er ist groß.", "Tenemos un jardín. Es grande."),
    ], [
      cz("Ich wohne in einer ___.", "Vivo en un departamento.", ["Wohnung", "Tasche", "Hose", "Suppe"], "Wohnung", "Departamento."),
      cz("Mein Zimmer ist ___.", "Mi cuarto es chico.", ["klein", "nass", "süß", "laut"], "klein", "Tamaño."),
      cz("Das Bad ist ___ der Küche.", "El baño está al lado de la cocina.", ["neben", "mit", "für", "zu"], "neben", "Al lado."),
      cz("Ich habe einen ___.", "Tengo un balcón.", ["Balkon", "Mantel", "Fisch", "Hund"], "Balkon", "Espacio exterior."),
      { kind: "build", es: "El departamento tiene tres ambientes", answer: "Die Wohnung hat drei Zimmer", extra: ["Das", "habe", "vier"] },
      { kind: "write", es: "Decí que tenés un jardín.", references: ["Wir haben einen Garten", "Ich habe einen Garten"] },
      { kind: "dictation", de: "Mein Zimmer ist klein", es: "Mi cuarto es chico" },
      { kind: "speak", de: "Ich wohne in einer Wohnung", es: "Vivo en un departamento" },
    ], "En una visita", "Dos amigos hablan de su casa", [
      ["m", "Tom", "Ich wohne in einer Wohnung. Die Wohnung hat drei Zimmer.", "Vivo en un departamento. El departamento tiene tres ambientes."],
      ["f", "Anna", "Ich habe einen Balkon. Mein Zimmer ist klein.", "Tengo un balcón. Mi cuarto es chico."],
      ["m", "Tom", "Wo ist das Bad?", "¿Dónde está el baño?"],
      ["f", "Anna", "Das Bad ist neben der Küche.", "El baño está al lado de la cocina."],
    ], [
      ch("¿Cuántos ambientes tiene la casa de Tom?", ["Tres", "Uno", "Cinco", "Diez"], "«drei Zimmer»"),
      ch("¿Qué tiene Anna?", ["Un balcón", "Un jardín", "Una piscina", "Un garaje"], "«Balkon»"),
      tf("El baño está lejos de la cocina.", false, "«neben der Küche»"),
    ], ["«Wohnung» es un departamento; «Haus» es una casa entera."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás cómo es su casa: ambientes, balcón y jardín.", "Hallo! Wo wohnst du?", "¡Hola! ¿Dónde vivís?"),

  unit("hobby-a1", "Lo que me gusta", "🎸", "A1", "Decir qué te gusta hacer y qué mascotas tenés.", [
    lesson("a1-ho-mag", "Mis gustos", "Contar tus gustos con frases cortas.", "🎶", [
      v("Ich mag Musik.", "Me gusta la música.", "🎵", "Ich mag Musik. Ich höre sie jeden Tag.", "Me gusta la música. La escucho todos los días."),
      v("Ich spiele Gitarre.", "Toco la guitarra.", "🎸", "Ich spiele Gitarre. Ich spiele am Abend.", "Toco la guitarra. Toco de noche."),
      v("Ich tanze gern.", "Me gusta bailar.", "💃", "Ich tanze gern. Das macht Spaß.", "Me gusta bailar. Es divertido."),
      v("Ich schwimme gern.", "Me gusta nadar.", "🏊", "Ich schwimme gern. Das Wasser ist kalt.", "Me gusta nadar. El agua está fría."),
      v("Ich lese viele Bücher.", "Leo muchos libros.", "📚", "Ich lese viele Bücher. Ich mag Krimis.", "Leo muchos libros. Me gustan las novelas policiales."),
      v("Mein Hund ist groß.", "Mi perro es grande.", "🐕", "Mein Hund ist groß. Er heißt Max.", "Mi perro es grande. Se llama Max."),
    ], [
      cz("Ich ___ Musik.", "Me gusta la música.", ["mag", "bin", "habe", "esse"], "mag", "«mögen»."),
      cz("Ich spiele ___.", "Toco la guitarra.", ["Gitarre", "Brot", "Haus", "Wasser"], "Gitarre", "Instrumento."),
      cz("Ich tanze ___.", "Me gusta bailar.", ["gern", "nie", "kalt", "blau"], "gern", "Con gusto."),
      cz("Mein Hund ist ___.", "Mi perro es grande.", ["groß", "kalt", "blau", "alt"], "groß", "Tamaño."),
      { kind: "build", es: "Leo muchos libros", answer: "Ich lese viele Bücher", extra: ["Du", "liest", "Hunde"] },
      { kind: "write", es: "Decí que te gusta nadar.", references: ["Ich schwimme gern", "Ich schwimme gern."] },
      { kind: "dictation", de: "Ich spiele Gitarre", es: "Toco la guitarra" },
      { kind: "speak", de: "Mein Hund ist groß", es: "Mi perro es grande" },
    ], "En el parque", "Dos amigas hablan de sus gustos", [
      ["f", "Lea", "Ich mag Musik. Ich spiele Gitarre.", "Me gusta la música. Toco la guitarra."],
      ["m", "Jan", "Ich schwimme gern. Ich lese viele Bücher.", "Me gusta nadar. Leo muchos libros."],
      ["f", "Lea", "Ich tanze gern. Mein Hund ist groß.", "Me gusta bailar. Mi perro es grande."],
      ["m", "Jan", "Wie heißt dein Hund?", "¿Cómo se llama tu perro?"],
    ], [
      ch("¿Qué instrumento toca Lea?", ["La guitarra", "El piano", "La flauta", "El violín"], "«Gitarre»"),
      ch("¿Qué le gusta a Jan?", ["Nadar", "Bailar", "Cocinar", "Correr"], "«schwimme gern»"),
      tf("El perro de Lea es chico.", false, "«Mein Hund ist groß»"),
    ], ["«gern» después del verbo expresa que algo te gusta hacer: «Ich tanze gern»."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás despacio con el usuario y le preguntás qué le gusta hacer, si toca algún instrumento y si tiene mascota.", "Hallo! Was machst du gern?", "¡Hola! ¿Qué te gusta hacer?"),
];

export const PACK_LEBEN_25: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
