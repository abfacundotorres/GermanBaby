// Simulacros A2 (6 y 7): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const EXAMS_A2B: Exam[] = [
  {
    id: "a2-6",
    level: "A2",
    title: "Simulacro A2 · 6",
    lesen: [
      {
        title: "Eine Wohnungsanzeige",
        text: [
          "Zu vermieten: Helle Dreizimmerwohnung im zweiten Stock, Küche, Bad und Balkon. Die Wohnung ist siebzig Quadratmeter groß und liegt ruhig, in der Nähe vom Bahnhof. Der Aufzug funktioniert, und im Keller gibt es Platz für Fahrräder.",
          "Die Miete beträgt achthundert Euro im Monat, dazu kommen hundertzwanzig Euro für Heizung und Wasser. Haustiere sind leider nicht erlaubt. Die Wohnung ist ab dem ersten März frei. Besichtigung am Samstag um elf Uhr; bitte rufen Sie vorher unter 0176 2345678 an.",
        ],
        questions: [
          c("¿En qué piso está el departamento?", ["En el segundo", "En el primero", "En el tercero", "En planta baja"], "«im zweiten Stock»."),
          fi("¿Cuántos euros cuesta el alquiler por mes (sin gastos)?", ["800", "achthundert"], "«achthundert Euro im Monat»."),
          c("¿Qué se paga además del alquiler?", ["Calefacción y agua", "Luz e internet", "El estacionamiento", "Nada"], "«für Heizung und Wasser»."),
          tf("Se permiten mascotas.", false, "«Haustiere sind leider nicht erlaubt»."),
          c("¿Cuándo es la visita?", ["El sábado a las once", "El viernes a las diez", "El domingo a las once", "El lunes a la tarde"], "«am Samstag um elf Uhr»."),
        ],
      },
      {
        title: "Eine Nachricht von Lena",
        text: [
          "Hallo Paula, vielen Dank für deine Einladung! Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Ich habe den ganzen Tag Dienst im Krankenhaus und komme erst um neun Uhr nach Hause.",
          "Wie wäre es am Sonntag? Wir könnten zusammen frühstücken oder spazieren gehen, wenn es nicht regnet. Ich bringe auch einen Kuchen mit. Schreib mir bitte, ob das passt. Liebe Grüße, Lena",
        ],
        questions: [
          c("¿Por qué Lena no puede ir el sábado?", ["Porque tiene que trabajar", "Porque está enferma", "Porque viaja", "Porque tiene otra fiesta"], "«weil ich arbeiten muss»."),
          c("¿Dónde trabaja Lena?", ["En un hospital", "En una oficina", "En una escuela", "En un restaurante"], "«im Krankenhaus»."),
          c("¿Qué propone para el domingo?", ["Desayunar juntas o pasear", "Ir al cine", "Ir de compras", "Cocinar en su casa"], "«frühstücken oder spazieren gehen»."),
          tf("Lena va a llevar una torta.", true, "«einen Kuchen mit»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Beim Arzt anrufen",
        setting: "Herr Berger llama al consultorio para pedir un turno",
        lines: [
          { who: "f", name: "Empfang", de: "Praxis Doktor Weiß, guten Tag." },
          { who: "m", name: "Herr Berger", de: "Guten Tag. Mein Name ist Berger. Ich habe seit drei Tagen Husten und Fieber. Ich möchte einen Termin." },
          { who: "f", name: "Empfang", de: "Oh, das tut mir leid. Können Sie heute noch kommen?" },
          { who: "m", name: "Herr Berger", de: "Leider nicht, ich muss bis fünf Uhr arbeiten. Geht es morgen?" },
          { who: "f", name: "Empfang", de: "Morgen um neun Uhr oder um vierzehn Uhr dreißig ist noch etwas frei." },
          { who: "m", name: "Herr Berger", de: "Um neun Uhr passt mir gut. Muss ich etwas mitbringen?" },
          { who: "f", name: "Empfang", de: "Bitte bringen Sie Ihre Versicherungskarte mit. Und kommen Sie zehn Minuten früher." },
          { who: "m", name: "Herr Berger", de: "Das mache ich. Vielen Dank und auf Wiederhören!" },
        ],
        questions: [
          c("¿Qué síntomas tiene Herr Berger?", ["Tos y fiebre", "Dolor de espalda", "Dolor de muelas", "Alergia"], "«Husten und Fieber»."),
          c("¿Por qué no puede ir hoy?", ["Tiene que trabajar hasta las cinco", "Está de viaje", "Está durmiendo", "Tiene otro turno"], "«bis fünf Uhr arbeiten»."),
          c("¿A qué hora es el turno?", ["A las nueve", "A las 14:30", "A las diez", "A las cinco"], "«Um neun Uhr passt mir gut»."),
          tf("Tiene que llevar la tarjeta del seguro.", true, "«Versicherungskarte mitbringen»."),
          fi("¿Cuántos minutos antes debe llegar?", ["10", "zehn"], "«zehn Minuten früher»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un mail a tu casero: la calefacción de tu departamento no funciona desde hace tres días y hace frío. Contá cuál es el problema, desde cuándo, pedí que alguien venga a arreglarla y proponé un día y una hora. Tratamiento formal.",
      focus: ["Anrede und Schluss formal (Sehr geehrter Herr … / Mit freundlichen Grüßen)", "Problem und Dauer (seit drei Tagen)", "Bitte um Reparatur und Terminvorschlag"],
      minSentences: 5,
      hint: "Die Heizung funktioniert seit … nicht. Es ist sehr kalt. Könnten Sie bitte jemanden schicken? Am … um … bin ich zu Hause.",
    },
  },
  {
    id: "a2-7",
    level: "A2",
    title: "Simulacro A2 · 7",
    lesen: [
      {
        title: "Eine Stellenanzeige",
        text: [
          "Café Sonnenschein sucht ab sofort eine freundliche Kellnerin oder einen freundlichen Kellner. Sie arbeiten vier Tage pro Woche, immer von zehn bis siebzehn Uhr. Am Wochenende müssen Sie nicht arbeiten.",
          "Wir bieten einen guten Lohn und ein Mittagessen. Erfahrung ist nicht nötig, aber Sie sollten ein bisschen Deutsch sprechen. Bitte schicken Sie Ihre Bewerbung mit Lebenslauf per E-Mail. Das Vorstellungsgespräch ist am Montag, den 5. Mai, um vierzehn Uhr.",
        ],
        questions: [
          c("¿Qué puesto se ofrece?", ["Mozo o moza", "Cocinero", "Cajero", "Panadero"], "«Kellnerin oder ... Kellner»."),
          fi("¿Cuántos días por semana se trabaja?", ["4", "vier"], "«vier Tage pro Woche»."),
          tf("Hay que trabajar los fines de semana.", false, "«Am Wochenende müssen Sie nicht arbeiten»."),
          c("¿Qué se ofrece además del sueldo?", ["Un almuerzo", "Un auto", "Un celular", "Una vivienda"], "«ein Mittagessen»."),
          c("¿Cuándo es la entrevista?", ["El lunes 5 de mayo a las 14", "El martes a las 10", "El 5 de mayo a las 17", "El viernes a las 14"], "«Montag, den 5. Mai, um vierzehn Uhr»."),
        ],
      },
      {
        title: "Eine Einladung zum Grillen",
        text: [
          "Liebe Freunde, am Samstag, den 14. Juni, laden wir euch zu einem Grillfest in unseren Garten ein. Wir beginnen um vier Uhr nachmittags, und alle dürfen ihre Kinder mitbringen. Für Fleisch und Getränke sorgen wir.",
          "Wenn ihr möchtet, bringt bitte einen Salat oder einen Nachtisch mit. Falls es regnet, feiern wir im Haus; dort ist aber weniger Platz. Sagt uns bitte bis Mittwoch Bescheid, ob ihr kommt. Wir freuen uns auf euch! Familie Bauer",
        ],
        questions: [
          c("¿Qué celebran los Bauer?", ["Una parrillada en el jardín", "Un cumpleaños", "Una boda", "Una mudanza"], "«Grillfest in unseren Garten»."),
          c("¿A qué hora empieza?", ["A las cuatro de la tarde", "A las seis", "Al mediodía", "A las dos"], "«um vier Uhr nachmittags»."),
          c("¿Qué deben llevar los invitados?", ["Una ensalada o un postre", "Carne", "Bebidas", "Nada"], "«einen Salat oder einen Nachtisch»."),
          tf("Si llueve, la fiesta se cancela.", false, "«feiern wir im Haus»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Nach dem Weg fragen",
        setting: "Una turista le pregunta a un hombre cómo llegar al museo",
        lines: [
          { who: "f", name: "Touristin", de: "Entschuldigung, wie komme ich zum Stadtmuseum?" },
          { who: "m", name: "Passant", de: "Das ist nicht weit. Gehen Sie hier geradeaus bis zur Ampel." },
          { who: "f", name: "Touristin", de: "Und dann?" },
          { who: "m", name: "Passant", de: "Dort biegen Sie links ab und gehen an der Bäckerei vorbei." },
          { who: "f", name: "Touristin", de: "Links, an der Bäckerei vorbei. Ist es dann direkt dort?" },
          { who: "m", name: "Passant", de: "Nein, noch etwa zweihundert Meter. Das Museum ist neben der Bank, gegenüber vom Park." },
          { who: "f", name: "Touristin", de: "Wie lange dauert das zu Fuß?" },
          { who: "m", name: "Passant", de: "Ungefähr zehn Minuten. Aber heute ist Montag. Das Museum ist montags leider geschlossen." },
          { who: "f", name: "Touristin", de: "Schade! Dann gehe ich morgen. Vielen Dank für die Hilfe!" },
        ],
        questions: [
          c("¿Adónde quiere ir la turista?", ["Al museo de la ciudad", "A la estación", "Al parque", "Al banco"], "«Stadtmuseum»."),
          c("¿Dónde tiene que doblar?", ["A la izquierda, en el semáforo", "A la derecha, en el banco", "A la izquierda, en el parque", "A la derecha, en el semáforo"], "«Ampel ... links»."),
          c("¿Al lado de qué está el museo?", ["Del banco", "De la panadería", "De la estación", "Del hotel"], "«neben der Bank»."),
          fi("¿Cuántos minutos tarda a pie?", ["10", "zehn"], "«zehn Minuten»."),
          tf("El museo está abierto hoy.", false, "«montags leider geschlossen»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Un amigo te invitó a una parrillada el sábado pero no podés ir. Escribile un mensaje informal: agradecé, explicá por qué no podés, proponé otro día y deseale que lo pase bien.",
      focus: ["informelle Anrede und Schluss (Hallo … / Liebe Grüße)", "Dank und Absage mit Grund (weil …)", "Gegenvorschlag mit Tag und Aktivität"],
      minSentences: 5,
      hint: "Danke für die Einladung! Leider kann ich nicht kommen, weil … Wie wäre es am …? Ich wünsche dir viel Spaß!",
    },
  },
  {
    id: "a2-puente",
    level: "A2",
    title: "Simulacro A2 · 8 (puente desde A1)",
    lesen: [
      {
        title: "Eine E-Mail von Sara",
        text: [
          "Hallo Anna, wie geht es dir? Ich schreibe dir aus Wien. Seit zwei Wochen wohne ich jetzt hier und arbeite in einem kleinen Café. Die Arbeit gefällt mir sehr, weil die Kollegen so nett sind. Ich stehe jeden Tag um sechs Uhr auf, denn das Café öffnet schon um sieben.",
          "Meine Wohnung ist klein, aber hell. Sie hat ein Zimmer, eine Küche und ein Bad. Gestern bin ich mit meiner Kollegin ins Kino gegangen, und danach haben wir zusammen Pizza gegessen. Am Wochenende möchte ich die Stadt besichtigen. Kommst du mich bald besuchen? Liebe Grüße, Sara",
        ],
        questions: [
          c("¿Desde cuándo vive Sara en Viena?", ["Desde hace dos semanas", "Desde ayer", "Desde hace dos años", "Desde hace un mes"], "«Seit zwei Wochen»."),
          c("¿Por qué le gusta su trabajo?", ["Porque los colegas son simpáticos", "Porque gana mucho", "Porque es cerca", "Porque es corto"], "«weil die Kollegen so nett sind»."),
          fi("¿A qué hora se levanta?", ["6", "sechs"], "«um sechs Uhr auf»."),
          c("¿Cómo es su departamento?", ["Chico pero luminoso", "Grande y oscuro", "Nuevo y caro", "Viejo y feo"], "«klein, aber hell»."),
          c("¿Qué hizo ayer?", ["Fue al cine y comió pizza", "Trabajó todo el día", "Visitó la ciudad", "Se quedó en casa"], "«ins Kino gegangen ... Pizza gegessen»."),
          tf("Sara quiere visitar la ciudad el fin de semana.", true, "«die Stadt besichtigen»."),
        ],
      },
      {
        title: "Im Supermarkt",
        text: [
          "Der Supermarkt in der Bahnhofstraße hat jeden Tag von acht bis zwanzig Uhr geöffnet. Diese Woche gibt es besondere Angebote: Äpfel kosten nur einen Euro das Kilo, und das Brot ist heute billiger als sonst.",
          "Wenn Sie mehr als zwanzig Euro ausgeben, bekommen Sie eine Tasche gratis. Bezahlen können Sie bar oder mit Karte. Am Sonntag ist der Supermarkt geschlossen. Bitte vergessen Sie Ihren Einkaufswagen nicht an der Kasse zurückzugeben!",
        ],
        questions: [
          c("¿Hasta qué hora está abierto el supermercado?", ["Hasta las 20", "Hasta las 18", "Hasta las 22", "Hasta las 21"], "«bis zwanzig Uhr» (von acht bis zwanzig)."),
          fi("¿Cuántos euros cuesta el kilo de manzanas?", ["1", "eins", "einen"], "«einen Euro das Kilo»."),
          c("¿Qué se gana al gastar más de veinte euros?", ["Una bolsa gratis", "Un descuento", "Un pan", "Un café"], "«eine Tasche gratis»."),
          tf("El domingo el supermercado está abierto.", false, "«Am Sonntag ist der Supermarkt geschlossen»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Ein Anruf",
        setting: "Tom llama a Lena para organizar el fin de semana",
        lines: [
          { who: "m", name: "Tom", de: "Hallo Lena, hier ist Tom. Hast du am Samstag Zeit?" },
          { who: "f", name: "Lena", de: "Leider nicht, ich muss arbeiten. Aber am Sonntag habe ich frei." },
          { who: "m", name: "Tom", de: "Gut. Wollen wir zusammen wandern gehen? Das Wetter ist am Sonntag schön." },
          { who: "f", name: "Lena", de: "Gern! Ich bin schon lange nicht mehr gewandert. Wann fahren wir?" },
          { who: "m", name: "Tom", de: "Um neun Uhr. Der Zug fährt um zehn nach neun vom Hauptbahnhof ab." },
          { who: "f", name: "Lena", de: "Perfekt. Soll ich etwas mitbringen?" },
          { who: "m", name: "Tom", de: "Bring bitte Wasser mit, ich habe schon Brote gemacht." },
          { who: "f", name: "Lena", de: "Super. Dann bis Sonntag um neun am Bahnhof!" },
        ],
        questions: [
          c("¿Por qué Lena no puede el sábado?", ["Tiene que trabajar", "Está enferma", "Viaja", "Tiene una fiesta"], "«ich muss arbeiten»."),
          c("¿Qué proponen hacer el domingo?", ["Hacer una caminata", "Ir al cine", "Ir a comer", "Visitar a un amigo"], "«wandern gehen»."),
          c("¿Dónde se encuentran?", ["En la estación", "En el parque", "En lo de Tom", "En el café"], "«am Bahnhof»."),
          c("¿Qué lleva Lena?", ["Agua", "Sándwiches", "Fruta", "Nada"], "«Bring bitte Wasser mit»."),
          tf("Tom ya preparó los sándwiches.", true, "«ich habe schon Brote gemacht»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribile un mensaje a un amigo: contale cómo fue tu fin de semana (dos cosas en pasado), por qué estás cansado (con weil) y proponé verse la semana que viene. Tratamiento informal.",
      focus: ["informelle Anrede und Schluss (Hallo … / Liebe Grüße)", "zwei Vergangenheitsformen (bin … gegangen / habe … gemacht)", "Grund mit weil und Vorschlag für ein Treffen"],
      minSentences: 5,
      hint: "Am Wochenende bin ich … gegangen. Ich bin müde, weil … Wie wäre es nächste Woche am …?",
    },
  },
];
