// Refuerzo de A1: una tercera práctica opcional («bonus») para las ocho primeras unidades, que son las más cortas.
// No enseña vocabulario nuevo: reutiliza lo ya enseñado para armar, escribir, decir y escuchar más.

import type { Lesson } from "../curriculum.ts";
import { practice, cz, qz } from "./practice-a2.ts";

const p3 = (...a: Parameters<typeof practice>): Lesson => {
  const l = practice(...a);
  return { ...l, id: "practica3", title: l.title.replace("Práctica:", "Práctica 3:"), icon: "🔁" };
};

const ch = (q: string, options: string[], why: string) => ({ type: "choice" as const, q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string) => ({ type: "tf" as const, q, answer, why });

/** Clave: id de la unidad. */
export const PRACTICE3_A1: Record<string, Lesson> = {
  hallo: p3(
    "presentarte",
    "Presentarte, preguntar el nombre y el origen y despedirte, con más frases.",
    [
      cz("Wie ___ Sie?", "¿Cómo se llama usted?", ["heißen", "heißt", "heiße", "bin"], "heißen", "Con «Sie» el verbo va como con «ellos»: «heißen»."),
      cz("Ich komme ___ Argentinien.", "Soy de Argentina.", ["aus", "in", "bei", "mit"], "aus", "«Ich komme aus…» = soy de…"),
      cz("Freut ___!", "¡Mucho gusto!", ["mich", "dich", "mir", "dir"], "mich", "«Freut mich!»"),
      cz("Guten ___, Frau Klein!", "¡Buenos días, señora Klein! (a la mañana)", ["Morgen", "Abend", "Nacht", "Tschüss"], "Morgen", "Por la mañana: «Guten Morgen»."),
      qz("Te preguntaron «Wie geht's?». ¿Cómo devolvés la pregunta?", ["Und dir?", "Und du?", "Und ich?", "Und wer?"], "Und dir?", "Con «Wie geht es dir?» se devuelve «Und dir?». «Und du?» va con preguntas como «Wie heißt du?»."),
      { kind: "build", es: "Soy de Argentina", answer: "Ich komme aus Argentinien", extra: ["in", "bin"] },
      { kind: "build", es: "Me llamo Tom", answer: "Ich heiße Tom", extra: ["heißt", "bist"] },
      { kind: "write", es: "¿De dónde sos?", references: ["Woher kommst du?"] },
      { kind: "write", es: "Mucho gusto", references: ["Freut mich"] },
      { kind: "dictation", de: "Guten Tag, Herr Klein", es: "Buenas tardes, señor Klein" },
      { kind: "speak", de: "Ich heiße Ana. Und du", es: "Me llamo Ana. ¿Y vos?" },
      { kind: "speak", de: "Woher kommen Sie", es: "¿De dónde es usted?" },
    ],
    "Una presentación",
    "Ana conoce a Max en el curso de alemán",
    [
      ["f", "Ana", "Hallo! Ich heiße Ana. Und du?", "¡Hola! Me llamo Ana. ¿Y vos?"],
      ["m", "Max", "Ich heiße Max. Freut mich!", "Me llamo Max. ¡Mucho gusto!"],
      ["f", "Ana", "Woher kommst du, Max?", "¿De dónde sos, Max?"],
      ["m", "Max", "Ich komme aus Berlin. Und du?", "Soy de Berlín. ¿Y vos?"],
      ["f", "Ana", "Ich komme aus Argentinien.", "Soy de Argentina."],
      ["m", "Max", "Schön! Tschüss, Ana!", "¡Qué lindo! ¡Chau, Ana!"],
    ],
    [
      ch("¿Cómo se llama el chico?", ["Max", "Tom", "Paul", "Ben"], "«Ich heiße Max»."),
      ch("¿De dónde es Max?", ["De Berlín", "De Argentina", "De Viena", "De Madrid"], "«Ich komme aus Berlin»."),
      tf("Ana es de Berlín.", false, "«Ich komme aus Argentinien»."),
    ],
  ),

  zahlen: p3(
    "contar y la edad",
    "Sumar, restar y decir la edad con los números del 0 al 10.",
    [
      cz("Vier plus drei ist ___.", "Cuatro más tres es siete.", ["sieben", "sechs", "acht", "fünf"], "sieben", "Cuatro más tres: siete."),
      cz("Zehn minus zwei ist ___.", "Diez menos dos es ocho.", ["acht", "sieben", "neun", "sechs"], "acht", "Diez menos dos: ocho."),
      cz("Neun minus vier ist ___.", "Nueve menos cuatro es cinco.", ["fünf", "vier", "sechs", "drei"], "fünf", "Nueve menos cuatro: cinco."),
      cz("Meine Schwester ist ___ Jahre alt.", "Mi hermana tiene seis años.", ["sechs", "sieben", "zehn", "zwei"], "sechs", "El número lo da la traducción: seis."),
      qz("¿Qué número viene antes de «acht»?", ["sieben", "neun", "sechs", "zehn"], "sieben", "Antes de ocho viene siete."),
      qz("¿Qué significa «Wie alt bist du?»", ["¿Cuántos años tenés?", "¿Cómo te llamás?", "¿Dónde vivís?", "¿Qué hora es?"], "¿Cuántos años tenés?", "Literalmente: «¿qué tan viejo sos?»."),
      { kind: "build", es: "Tengo seis años", answer: "Ich bin sechs Jahre alt", extra: ["habe", "Jahr"] },
      { kind: "build", es: "Él tiene diez años", answer: "Er ist zehn Jahre alt", extra: ["hat", "bist"] },
      { kind: "write", es: "¿Cuántos años tenés?", references: ["Wie alt bist du?"] },
      { kind: "write", es: "Tengo ocho años", references: ["Ich bin acht Jahre alt"] },
      { kind: "dictation", de: "Zwei plus acht ist zehn", es: "Dos más ocho es diez" },
      { kind: "speak", de: "Ich bin neun Jahre alt", es: "Tengo nueve años" },
    ],
    "Cuántos años",
    "Mia y Ben, dos chicos, comparan sus edades",
    [
      ["f", "Mia", "Hallo, Ben! Wie alt bist du?", "¡Hola, Ben! ¿Cuántos años tenés?"],
      ["m", "Ben", "Ich bin acht Jahre alt. Und du?", "Tengo ocho años. ¿Y vos?"],
      ["f", "Mia", "Ich bin neun Jahre alt.", "Tengo nueve años."],
      ["m", "Ben", "Und deine Schwester?", "¿Y tu hermana?"],
      ["f", "Mia", "Meine Schwester ist sechs Jahre alt.", "Mi hermana tiene seis años."],
    ],
    [
      ch("¿Cuántos años tiene Ben?", ["Ocho", "Nueve", "Seis", "Diez"], "«acht Jahre alt»."),
      ch("¿Cuántos años tiene la hermana de Mia?", ["Seis", "Ocho", "Nueve", "Siete"], "«sechs Jahre alt»."),
      tf("Mia tiene ocho años.", false, "«neun Jahre alt»."),
    ],
  ),

  cafe: p3(
    "pedir en el café",
    "Pedir una bebida o algo para comer, preguntar el precio y pagar.",
    [
      cz("Ich ___ einen Tee, bitte.", "Quisiera un té, por favor.", ["möchte", "möchten", "möchtest", "heiße"], "möchte", "Con «ich»: «möchte»."),
      cz("Was ___ Sie?", "¿Qué desea?", ["möchten", "möchte", "möchtet", "bist"], "möchten", "Con «Sie»: «möchten»."),
      cz("Das macht zwei ___.", "Son dos euros.", ["Euro", "Uhr", "Kilo", "Jahre"], "Euro", "«Das macht zwei Euro»."),
      cz("Ich möchte ___ Limonade.", "Quisiera una limonada.", ["eine", "einen", "ein", "einem"], "eine", "«Limonade» es femenino: «eine»."),
      qz("¿Cómo preguntás cuánto cuesta algo?", ["Was kostet das?", "Was möchten Sie?", "Wie heißt das?", "Wo ist das?"], "Was kostet das?", "«Was kostet das?»"),
      { kind: "build", es: "Quisiera un café", answer: "Ich möchte einen Kaffee", extra: ["ein", "möchten"] },
      { kind: "build", es: "La cuenta, por favor", answer: "Die Rechnung, bitte", extra: ["Der", "danke"] },
      { kind: "write", es: "Quisiera una torta", references: ["Ich möchte einen Kuchen", "Ich möchte ein Stück Kuchen"] },
      { kind: "write", es: "¿Algo más?", references: ["Sonst noch etwas?"] },
      { kind: "dictation", de: "Zusammen oder getrennt", es: "¿Juntos o separado?" },
      { kind: "speak", de: "Ich möchte einen Kaffee und ein Wasser", es: "Quisiera un café y un agua" },
    ],
    "En el café",
    "Lena pide algo en un café",
    [
      ["m", "Kellner", "Guten Tag! Was möchten Sie?", "¡Buen día! ¿Qué desea?"],
      ["f", "Lena", "Ich möchte einen Tee und ein Brötchen, bitte.", "Quisiera un té y un pancito, por favor."],
      ["m", "Kellner", "Sonst noch etwas?", "¿Algo más?"],
      ["f", "Lena", "Nein, danke. Die Rechnung, bitte.", "No, gracias. La cuenta, por favor."],
      ["m", "Kellner", "Das macht vier Euro.", "Son cuatro euros."],
    ],
    [
      ch("¿Qué pide Lena?", ["Un té y un pancito", "Un café y una torta", "Agua y limonada", "Leche"], "«einen Tee und ein Brötchen»."),
      ch("¿Cuánto paga?", ["Cuatro euros", "Dos euros", "Seis euros", "Diez euros"], "«vier Euro»."),
      tf("Lena pide también una torta.", false, "«Nein, danke»."),
    ],
  ),

  familie: p3(
    "hablar de tu familia",
    "Presentar a tu familia con «mein/meine», «haben» y «kein».",
    [
      cz("Das ist ___ Vater.", "Este es mi padre.", ["mein", "meine", "meinen", "dein"], "mein", "«Vater» es masculino: «mein»."),
      cz("Meine Schwester ___ Lisa.", "Mi hermana se llama Lisa.", ["heißt", "heiße", "heißen", "bist"], "heißt", "Con «sie» (ella): «heißt»."),
      cz("Ich habe ___ Geschwister.", "No tengo hermanos.", ["keine", "kein", "keinen", "nicht"], "keine", "Plural: «keine»."),
      cz("Hast du ___ Bruder?", "¿Tenés un hermano?", ["einen", "ein", "eine", "einem"], "einen", "Después de «haben», masculino: «einen»."),
      qz("¿Cómo se dice «mis padres»?", ["meine Eltern", "mein Eltern", "meinen Eltern", "meine Elter"], "meine Eltern", "«Eltern» es plural: «meine»."),
      { kind: "build", es: "Esta es mi abuela", answer: "Das ist meine Oma", extra: ["mein", "meinen"] },
      { kind: "build", es: "Tengo una hermana", answer: "Ich habe eine Schwester", extra: ["einen", "bin"] },
      { kind: "write", es: "Mi abuelo se llama Paul", references: ["Mein Opa heißt Paul"] },
      { kind: "write", es: "¿Tenés hermanos?", references: ["Hast du Geschwister?"] },
      { kind: "dictation", de: "Meine Eltern sind jung", es: "Mis padres son jóvenes" },
      { kind: "speak", de: "Ich habe einen Bruder und eine Schwester", es: "Tengo un hermano y una hermana" },
    ],
    "Mi familia",
    "Tom le cuenta a Mia sobre su familia",
    [
      ["m", "Tom", "Hast du Geschwister, Mia?", "¿Tenés hermanos, Mia?"],
      ["f", "Mia", "Ja, ich habe einen Bruder. Er heißt Ben.", "Sí, tengo un hermano. Se llama Ben."],
      ["m", "Tom", "Ich habe keine Geschwister.", "Yo no tengo hermanos."],
      ["f", "Mia", "Und deine Eltern?", "¿Y tus padres?"],
      ["m", "Tom", "Meine Mutter heißt Anna. Mein Vater heißt Paul.", "Mi madre se llama Anna. Mi padre se llama Paul."],
    ],
    [
      ch("¿Cuántos hermanos tiene Mia?", ["Uno", "Ninguno", "Dos", "Tres"], "«einen Bruder»."),
      ch("¿Cómo se llama la madre de Tom?", ["Anna", "Mia", "Lisa", "Eva"], "«Meine Mutter heißt Anna»."),
      tf("Tom tiene hermanos.", false, "«keine Geschwister»."),
    ],
  ),

  verben: p3(
    "verbos de todos los días",
    "Conjugar verbos regulares con ich, du, er, wir y ihr.",
    [
      cz("Wir ___ in Wien.", "Vivimos en Viena.", ["wohnen", "wohne", "wohnt", "wohnst"], "wohnen", "Con «wir»: igual que el infinitivo."),
      cz("Du ___ Deutsch.", "Aprendés alemán.", ["lernst", "lerne", "lernt", "lernen"], "lernst", "Con «du»: «-st»."),
      cz("Sie ___ in einem Büro.", "Ella trabaja en una oficina.", ["arbeitet", "arbeite", "arbeitest", "arbeiten"], "arbeitet", "Raíz en -t: «arbeitet» (con «e»)."),
      cz("Ihr ___ gern Fußball.", "A ustedes les gusta jugar al fútbol.", ["spielt", "spiele", "spielst", "spielen"], "spielt", "Con «ihr»: raíz + «-t»."),
      qz("Con «du», ¿cómo termina un verbo regular?", ["-st", "-t", "-e", "-en"], "-st", "du lernst, du wohnst."),
      { kind: "build", es: "Vivimos en Berlín", answer: "Wir wohnen in Berlin", extra: ["wohnt", "wohne"] },
      { kind: "build", es: "Le gusta cocinar (a ella)", answer: "Sie kocht gern", extra: ["kochen", "koche"] },
      { kind: "write", es: "Yo vivo en Buenos Aires", references: ["Ich wohne in Buenos Aires"] },
      { kind: "write", es: "¿Qué te gusta hacer?", references: ["Was machst du gern?"] },
      { kind: "dictation", de: "Wir lernen jeden Tag Deutsch", es: "Aprendemos alemán todos los días" },
      { kind: "speak", de: "Ich koche gern und er spielt Fußball", es: "Me gusta cocinar y él juega al fútbol" },
    ],
    "Los fines de semana",
    "Paul y Lena hablan de lo que hacen",
    [
      ["m", "Paul", "Was machst du gern, Lena?", "¿Qué te gusta hacer, Lena?"],
      ["f", "Lena", "Ich koche gern. Und du?", "Me gusta cocinar. ¿Y vos?"],
      ["m", "Paul", "Ich spiele gern Fußball.", "Me gusta jugar al fútbol."],
      ["f", "Lena", "Wo wohnst du?", "¿Dónde vivís?"],
      ["m", "Paul", "Ich wohne in Köln. Und du?", "Vivo en Colonia. ¿Y vos?"],
    ],
    [
      ch("¿Qué le gusta hacer a Lena?", ["Cocinar", "Jugar al fútbol", "Aprender alemán", "Trabajar"], "«Ich koche gern»."),
      ch("¿Dónde vive Paul?", ["En Colonia", "En Berlín", "En Viena", "En Madrid"], "«Ich wohne in Köln»."),
      tf("A Paul le gusta jugar al fútbol.", true, "«Ich spiele gern Fußball»."),
    ],
  ),

  zeit: p3(
    "días y horas",
    "Decir los días, la hora y cuándo tenés tiempo.",
    [
      cz("Heute ist ___.", "Hoy es lunes.", ["Montag", "Dienstag", "Freitag", "Sonntag"], "Montag", "La traducción dice «lunes»: «Montag»."),
      cz("Der Kurs beginnt ___ acht Uhr.", "El curso empieza a las ocho.", ["um", "am", "im", "in"], "um", "Con una hora: «um»."),
      cz("Am ___ habe ich Zeit.", "El sábado tengo tiempo.", ["Samstag", "Uhr", "heute", "halb"], "Samstag", "Con un día: «am»."),
      cz("Es ist ___ vier.", "Son las tres y media.", ["halb", "Uhr", "um", "gleich"], "halb", "«halb vier» = 3:30."),
      qz("¿Qué hora es «Viertel nach zwei»?", ["2:15", "1:45", "2:45", "1:15"], "2:15", "«Viertel nach» = y cuarto."),
      { kind: "build", es: "Mañana es martes", answer: "Morgen ist Dienstag", extra: ["Heute", "am"] },
      { kind: "build", es: "Son las cinco", answer: "Es ist fünf Uhr", extra: ["halb", "um"] },
      { kind: "write", es: "¿Qué hora es?", references: ["Wie spät ist es?"] },
      { kind: "write", es: "El fin de semana tengo tiempo", references: ["Am Wochenende habe ich Zeit"] },
      { kind: "dictation", de: "Hast du am Freitag Zeit", es: "¿Tenés tiempo el viernes?" },
      { kind: "speak", de: "Leider nicht. Am Sonntag habe ich Zeit", es: "Lamentablemente no. El domingo tengo tiempo" },
    ],
    "Una cita",
    "Ben y Mia quieren verse",
    [
      ["m", "Ben", "Hast du am Samstag Zeit, Mia?", "¿Tenés tiempo el sábado, Mia?"],
      ["f", "Mia", "Leider nicht. Am Sonntag habe ich Zeit.", "Lamentablemente no. El domingo tengo tiempo."],
      ["m", "Ben", "Gut! Um wie viel Uhr?", "¡Bien! ¿A qué hora?"],
      ["f", "Mia", "Um drei Uhr.", "A las tres."],
      ["m", "Ben", "Super! Bis Sonntag!", "¡Genial! ¡Hasta el domingo!"],
    ],
    [
      ch("¿Qué día tiene tiempo Mia?", ["El domingo", "El sábado", "El viernes", "El lunes"], "«Am Sonntag»."),
      ch("¿A qué hora se encuentran?", ["A las tres", "A las cinco", "A las ocho", "A las diez"], "«Um drei Uhr»."),
      tf("Mia tiene tiempo el sábado.", false, "«Leider nicht»."),
    ],
  ),

  markt: p3(
    "comprar y los precios",
    "Pedir cantidades, preguntar el precio y entender los números hasta 100.",
    [
      cz("Ich nehme ein ___ Tomaten.", "Llevo un kilo de tomates.", ["Kilo", "Euro", "Uhr", "Jahr"], "Kilo", "«ein Kilo Tomaten», sin «de»."),
      cz("Das macht ___ Euro.", "Son quince euros.", ["fünfzehn", "fünfzig", "fünf", "fünfundvierzig"], "fünfzehn", "La traducción dice quince: «fünfzehn»."),
      cz("Die Tomaten sind sehr ___.", "Los tomates son muy baratos.", ["billig", "teuer", "alt", "hoch"], "billig", "«billig» = barato."),
      cz("Mein Opa ist ___ Jahre alt.", "Mi abuelo tiene ochenta años.", ["achtzig", "achtzehn", "acht", "dreißig"], "achtzig", "«achtzig» = 80; «achtzehn» = 18."),
      qz("¿Qué número es «vierzig»?", ["40", "14", "4", "400"], "40", "«vierzehn» es 14 y «vierzig» es 40."),
      { kind: "build", es: "Llevo un kilo de manzanas", answer: "Ich nehme ein Kilo Äpfel", extra: ["eine", "Tüte"] },
      { kind: "build", es: "Cuesta veinte euros", answer: "Das kostet zwanzig Euro", extra: ["kosten", "zwölf"] },
      { kind: "write", es: "¿Cuánto cuesta?", references: ["Was kostet das?"] },
      { kind: "write", es: "Son doce euros", references: ["Das macht zwölf Euro"] },
      { kind: "dictation", de: "Die Äpfel sind billig", es: "Las manzanas son baratas" },
      { kind: "speak", de: "Ich nehme ein Kilo Tomaten", es: "Llevo un kilo de tomates" },
    ],
    "En el mercado",
    "Anna compra fruta en el mercado",
    [
      ["m", "Verkäufer", "Guten Tag! Was möchten Sie?", "¡Buen día! ¿Qué desea?"],
      ["f", "Anna", "Ich nehme ein Kilo Äpfel, bitte.", "Llevo un kilo de manzanas, por favor."],
      ["m", "Verkäufer", "Gern. Sonst noch etwas?", "Con gusto. ¿Algo más?"],
      ["f", "Anna", "Nein, danke. Was kostet das?", "No, gracias. ¿Cuánto cuesta?"],
      ["m", "Verkäufer", "Das macht vier Euro.", "Son cuatro euros."],
    ],
    [
      ch("¿Qué compra Anna?", ["Un kilo de manzanas", "Un kilo de tomates", "Una bolsa de pan", "Agua"], "«ein Kilo Äpfel»."),
      ch("¿Cuánto paga?", ["Cuatro euros", "Catorce euros", "Cuarenta euros", "Dos euros"], "«vier Euro»."),
      tf("Anna quiere algo más.", false, "«Nein, danke»."),
    ],
  ),

  alltag: p3(
    "tu día",
    "Contar tu día con verbos separables y «zuerst / dann / danach».",
    [
      cz("Ich ___ um sieben Uhr auf.", "Me levanto a las siete.", ["stehe", "stehst", "steht", "stehen"], "stehe", "«aufstehen»: con «ich», «stehe … auf»."),
      cz("Zuerst dusche ich, ___ frühstücke ich.", "Primero me ducho, después desayuno.", ["dann", "dort", "denn", "oder"], "dann", "«Zuerst … dann …»."),
      cz("Abends ___ ich gern fern.", "A la noche me gusta mirar tele.", ["sehe", "sieht", "siehst", "sehen"], "sehe", "«fernsehen»: «ich sehe … fern»."),
      cz("Ich ___ dich morgen an.", "Mañana te llamo.", ["rufe", "rufst", "ruft", "rufen"], "rufe", "«anrufen»: «ich rufe … an»."),
      qz("¿Cuál oración es correcta?", ["Ich kaufe heute ein.", "Ich einkaufe heute.", "Ich kaufe ein heute.", "Heute ich kaufe ein."], "Ich kaufe heute ein.", "El «ein» va al final."),
      { kind: "build", es: "Me levanto a las seis", answer: "Ich stehe um sechs Uhr auf", extra: ["steht", "am"] },
      { kind: "build", es: "Después de eso aprendo alemán", answer: "Danach lerne ich Deutsch", extra: ["dann", "lernst"] },
      { kind: "write", es: "A las once me voy a dormir", references: ["Um elf Uhr gehe ich schlafen"] },
      { kind: "write", es: "Hoy hago las compras", references: ["Ich kaufe heute ein"] },
      { kind: "dictation", de: "Morgens lerne ich Deutsch", es: "A la mañana aprendo alemán" },
      { kind: "speak", de: "Zuerst dusche ich, dann frühstücke ich", es: "Primero me ducho, después desayuno" },
    ],
    "Un día normal",
    "Eva le cuenta su día a Tom",
    [
      ["f", "Eva", "Ich stehe um sieben Uhr auf.", "Me levanto a las siete."],
      ["m", "Tom", "Und dann?", "¿Y después?"],
      ["f", "Eva", "Zuerst dusche ich, dann frühstücke ich.", "Primero me ducho, después desayuno."],
      ["m", "Tom", "Und abends?", "¿Y a la noche?"],
      ["f", "Eva", "Abends sehe ich gern fern. Um elf Uhr gehe ich schlafen.", "A la noche me gusta mirar tele. A las once me voy a dormir."],
    ],
    [
      ch("¿A qué hora se levanta Eva?", ["A las siete", "A las seis", "A las ocho", "A las once"], "«um sieben Uhr»."),
      ch("¿Qué hace primero?", ["Se ducha", "Desayuna", "Mira tele", "Se va a dormir"], "«Zuerst dusche ich»."),
      tf("Eva se va a dormir a las once.", true, "«Um elf Uhr gehe ich schlafen»."),
    ],
  ),
};
