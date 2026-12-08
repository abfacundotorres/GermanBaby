// Simulacros A1 (5 y 6): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const EXAMS_A1B: Exam[] = [
  {
    id: "a1-5",
    level: "A1",
    title: "Simulacro A1 · 5",
    lesen: [
      {
        title: "Eine Postkarte aus Köln",
        text: [
          "Liebe Oma, liebe Mutter! Ich bin jetzt in Köln. Das Wetter ist schön, es ist sonnig und warm. Ich wohne bei Tom. Er ist sehr nett. Am Samstag gehen wir ins Kino, und am Sonntag kochen wir zusammen. Morgen sehe ich den Dom. Bis bald! Viele Grüße, Lena",
        ],
        questions: [
          c("¿Dónde está Lena ahora?", ["En Colonia", "En Berlín", "En Viena", "En su casa"], "«Ich bin jetzt in Köln»."),
          c("¿Cómo está el tiempo?", ["Soleado y cálido", "Lluvioso", "Frío", "Ventoso"], "«sonnig und warm»."),
          c("¿Con quién vive Lena mientras tanto?", ["Con Tom", "Con su abuela", "Con su madre", "Sola"], "«Ich wohne bei Tom»."),
          tf("El sábado van al cine.", true, "«Am Samstag gehen wir ins Kino»."),
          c("¿Qué hacen el domingo?", ["Cocinan juntos", "Van al cine", "Trabajan", "Duermen"], "«am Sonntag kochen wir zusammen»."),
        ],
      },
      {
        title: "Deutschkurs im Zentrum",
        text: [
          "Deutschkurs für Anfänger. Montag und Mittwoch, 18 bis 20 Uhr. Der Kurs kostet 60 Euro im Monat. Die Lehrerin heißt Frau Lang. Anmeldung bei Herr Klein, Zimmer 12. Am Samstag ist das Büro geschlossen.",
        ],
        questions: [
          c("¿Qué días es el curso?", ["Lunes y miércoles", "Martes y jueves", "Sábado y domingo", "Viernes"], "«Montag und Mittwoch»."),
          fi("¿A qué hora empieza el curso?", ["18", "achtzehn"], "«18 bis 20 Uhr»."),
          fi("¿Cuántos euros cuesta por mes?", ["60", "sechzig"], "«60 Euro im Monat»."),
          c("¿Cómo se llama la docente?", ["Frau Lang", "Frau Klein", "Frau Huber", "Frau Berg"], "«Die Lehrerin heißt Frau Lang»."),
          tf("La oficina está abierta el sábado.", false, "«Am Samstag ist das Büro geschlossen»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Ein Termin",
        setting: "Herr Klein llama a un consultorio para pedir un turno",
        lines: [
          { who: "f", name: "Empfang", de: "Praxis Dr. Berg, guten Tag!" },
          { who: "m", name: "Herr Klein", de: "Guten Tag! Ich heiße Klein. Ich möchte einen Termin, bitte." },
          { who: "f", name: "Empfang", de: "Gern. Haben Sie am Dienstag Zeit?" },
          { who: "m", name: "Herr Klein", de: "Leider nicht. Am Dienstag arbeite ich. Und am Mittwoch?" },
          { who: "f", name: "Empfang", de: "Am Mittwoch um zehn Uhr geht es." },
          { who: "m", name: "Herr Klein", de: "Gut. Mein Kopf tut weh. Ich komme um zehn Uhr." },
          { who: "f", name: "Empfang", de: "Wie ist Ihre Handynummer?" },
          { who: "m", name: "Herr Klein", de: "Meine Handynummer ist null eins fünf drei, sechs vier sieben acht." },
          { who: "f", name: "Empfang", de: "Danke, Herr Klein. Bis Mittwoch!" },
        ],
        questions: [
          c("¿Cómo se llama el paciente?", ["Klein", "Berg", "Lang", "Huber"], "«Ich heiße Klein»."),
          tf("Herr Klein tiene tiempo el martes.", false, "«Leider nicht»."),
          c("¿Qué día y hora le dan?", ["El miércoles a las diez", "El martes a las diez", "El miércoles a las doce", "El jueves a las diez"], "«Am Mittwoch um zehn Uhr»."),
          c("¿Qué le duele?", ["La cabeza", "El pie", "La espalda", "El estómago"], "«Mein Kopf tut weh»."),
          c("¿Qué le pide la recepcionista al final?", ["El número de celular", "La dirección", "El apellido", "La edad"], "«Wie ist Ihre Handynummer?»"),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribile una postal a un amigo desde otra ciudad: decí dónde estás, cómo está el tiempo, qué hacés y cuándo volvés.",
      focus: ["Ort (Ich bin in …)", "Wetter (Es ist sonnig …)", "Tätigkeiten (Am Samstag gehe ich …)", "Gruß am Ende"],
      minSentences: 4,
      hint: "Frases cortas: saludo, lugar, tiempo, un plan y despedida.",
    },
  },
  {
    id: "a1-6",
    level: "A1",
    title: "Simulacro A1 · 6",
    lesen: [
      {
        title: "Wohnung in der Stadt",
        text: [
          "Schöne Wohnung in der Stadt. Drei Zimmer, Küche und Bad. Es gibt auch einen Garten. Die Wohnung ist hell und ruhig. Sie kostet 700 Euro im Monat. Wenn Sie Interesse haben, rufen Sie bitte an: 0151 234 567. Am Abend sind wir erreichbar.",
        ],
        questions: [
          c("¿Cuántos cuartos tiene la vivienda?", ["Tres", "Dos", "Cuatro", "Uno"], "«Drei Zimmer»."),
          tf("Tiene jardín.", true, "«einen Garten»."),
          fi("¿Cuántos euros cuesta por mes?", ["700", "siebenhundert"], "«700 Euro im Monat»."),
          c("¿Cómo es la vivienda?", ["Luminosa y tranquila", "Oscura y ruidosa", "Fría y chica", "Cara y sucia"], "«hell und ruhig»."),
          c("¿Cuándo se puede llamar?", ["A la noche", "A la mañana", "El sábado", "Nunca"], "«Am Abend»."),
        ],
      },
      {
        title: "Eine Nachricht von Mia",
        text: [
          "Hallo Ben! Ich habe heute keine Zeit. Zuerst gehe ich einkaufen, dann koche ich. Um sechs Uhr kommt meine Schwester. Hast du morgen Zeit? Wir können um drei Uhr einen Kaffee trinken. Ruf mich an! Mia",
        ],
        questions: [
          tf("Mia tiene tiempo hoy.", false, "«keine Zeit»."),
          c("¿Qué hace Mia primero?", ["Va de compras", "Cocina", "Toma café", "Duerme"], "«Zuerst gehe ich einkaufen»."),
          c("¿Quién viene a las seis?", ["Su hermana", "Su madre", "Ben", "Tom"], "«meine Schwester»."),
          c("¿A qué hora propone el café?", ["A las tres", "A las seis", "A las cinco", "A las ocho"], "«um drei Uhr»."),
          c("¿Qué le pide a Ben?", ["Que la llame", "Que cocine", "Que venga hoy", "Que espere"], "«Ruf mich an!»"),
        ],
      },
    ],
    hoeren: [
      {
        title: "Im Geschäft",
        setting: "Una clienta compra una jarra en un negocio",
        lines: [
          { who: "m", name: "Verkäufer", de: "Guten Tag! Kann ich Ihnen helfen?" },
          { who: "f", name: "Frau Huber", de: "Ja, bitte. Ich suche ein Geschenk für meine Mutter." },
          { who: "m", name: "Verkäufer", de: "Wie alt ist Ihre Mutter?" },
          { who: "f", name: "Frau Huber", de: "Sie ist siebzig Jahre alt. Sie trinkt gern Tee." },
          { who: "m", name: "Verkäufer", de: "Dann ist eine Tasse sehr gut. Diese Tasse kostet zwölf Euro." },
          { who: "f", name: "Frau Huber", de: "Ist das nicht teuer? Haben Sie auch eine billige Tasse?" },
          { who: "m", name: "Verkäufer", de: "Ja, diese hier kostet nur acht Euro." },
          { who: "f", name: "Frau Huber", de: "Gut, ich nehme die Tasse für acht Euro. Danke!" },
        ],
        questions: [
          c("¿Qué busca Frau Huber?", ["Un regalo para su madre", "Una jarra para ella", "Un libro", "Un abrigo"], "«ein Geschenk für meine Mutter»."),
          fi("¿Cuántos años tiene su madre?", ["70", "siebzig"], "«siebzig Jahre alt»."),
          c("¿Qué le gusta tomar a su madre?", ["Té", "Café", "Leche", "Agua"], "«trinkt gern Tee»."),
          fi("¿Cuánto cuesta la taza barata (euros)?", ["8", "acht"], "«nur acht Euro»."),
          tf("Frau Huber compra la taza de doce euros.", false, "«die Tasse für acht Euro»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribile un mensaje a un amigo: contale qué hacés hoy (primero, después, a la noche) y proponele verse mañana a una hora.",
      focus: ["Tagesablauf (Zuerst … dann …)", "Uhrzeit (um … Uhr)", "Vorschlag (Hast du morgen Zeit?)", "Gruß am Ende"],
      minSentences: 4,
      hint: "Frases cortas: saludo, lo que hacés hoy, la propuesta con la hora y despedida.",
    },
  },
];
