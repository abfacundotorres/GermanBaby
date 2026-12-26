// A2: peluquería, cine, bicicleta, tren cancelado.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("friseur-a2", "En la peluquería", "💇", "A2", "Pedir un turno y explicar qué corte querés.", [
    lesson("a2-fr-schnitt", "Un corte de pelo", "Sacar turno y describir el corte.", "✂️", [
      v("Ich möchte einen Termin beim Friseur.", "Quiero un turno en la peluquería.", "📅", "Ich möchte einen Termin beim Friseur. Am besten am Samstag.", "Quiero un turno en la peluquería. Mejor el sábado."),
      v("Wie möchten Sie die Haare geschnitten haben?", "¿Cómo quiere el corte de pelo?", "💬", "Wie möchten Sie die Haare geschnitten haben? Kurz oder lang?", "¿Cómo quiere el corte de pelo? ¿Corto o largo?"),
      v("Nur die Spitzen, bitte.", "Solo las puntas, por favor.", "✂️", "Nur die Spitzen, bitte. Ich will sie lang lassen.", "Solo las puntas, por favor. Quiero dejarlo largo."),
      v("Können Sie die Haare kürzer machen?", "¿Puede cortar el pelo más corto?", "📏", "Können Sie die Haare kürzer machen? Es ist sehr heiß.", "¿Puede cortar el pelo más corto? Hace mucho calor."),
      v("Was kostet ein Haarschnitt?", "¿Cuánto cuesta un corte de pelo?", "💶", "Was kostet ein Haarschnitt? Ich habe nur wenig Geld dabei.", "¿Cuánto cuesta un corte de pelo? Llevo poco dinero."),
      v("Das gefällt mir sehr gut.", "Me gusta mucho.", "😊", "Das gefällt mir sehr gut. Danke!", "Me gusta mucho. ¡Gracias!"),
    ], [
      cz("Ich möchte einen ___ beim Friseur.", "Quiero un turno en la peluquería.", ["Termin", "Hund", "Apfel", "Stuhl"], "Termin", "Cita."),
      cz("Nur die ___, bitte.", "Solo las puntas, por favor.", ["Spitzen", "Gabeln", "Wolken", "Autos"], "Spitzen", "Extremos del pelo."),
      cz("Können Sie die Haare ___ machen?", "¿Puede cortar el pelo más corto?", ["kürzer", "blauer", "süßer", "leiser"], "kürzer", "Comparativo."),
      cz("Was ___ ein Haarschnitt?", "¿Cuánto cuesta un corte de pelo?", ["kostet", "isst", "läuft", "singt"], "kostet", "Precio."),
      { kind: "build", es: "Solo las puntas, por favor", answer: "Nur die Spitzen, bitte", extra: ["Der", "Kopf", "viel"] },
      { kind: "write", es: "Decí que querés un turno en la peluquería.", references: ["Ich möchte einen Termin beim Friseur", "Ich möchte einen Termin beim Friseur."] },
      { kind: "dictation", de: "Wie möchten Sie die Haare geschnitten haben", es: "¿Cómo quiere el corte de pelo?" },
      { kind: "speak", de: "Das gefällt mir sehr gut", es: "Me gusta mucho" },
    ], "En la peluquería", "Una clienta y un peluquero", [
      ["f", "Frau Aydin", "Guten Tag. Ich möchte einen Termin beim Friseur. Geht es heute?", "Buen día. Quiero un turno en la peluquería. ¿Se puede hoy?"],
      ["m", "Herr Roth", "Ja, um drei. Wie möchten Sie die Haare geschnitten haben?", "Sí, a las tres. ¿Cómo quiere el corte de pelo?"],
      ["f", "Frau Aydin", "Nur die Spitzen, bitte.", "Solo las puntas, por favor."],
      ["m", "Herr Roth", "Gern. Das kostet zwanzig Euro.", "Con gusto. Cuesta veinte euros."],
    ], [
      ch("¿A qué hora es el turno?", ["A las tres", "A las diez", "A las seis", "A mediodía"], "«um drei»"),
      ch("¿Qué corte pide Frau Aydin?", ["Solo las puntas", "Muy corto", "Rapado", "Ninguno"], "«Nur die Spitzen»"),
      tf("El corte cuesta cien euros.", false, "«zwanzig Euro»"),
    ], ["En Alemania conviene pedir turno con anticipación en la peluquería."], []),
  ], "Sos un/a peluquero/a alemán/a. Tratás de usted. Preguntás al usuario cuándo quiere venir y cómo quiere el corte.", "Guten Tag! Haben Sie einen Termin?", "¡Buen día! ¿Tiene turno?"),

  unit("kino-a2", "Ir al cine", "🎬", "A2", "Comprar entradas y elegir butaca.", [
    lesson("a2-ki-karten", "En la boletería del cine", "Pedir entradas, horario y ubicación.", "🍿", [
      v("Ich möchte zwei Karten für den Film.", "Quiero dos entradas para la película.", "🎟️", "Ich möchte zwei Karten für den Film. Für heute Abend.", "Quiero dos entradas para la película. Para esta noche."),
      v("Wann beginnt die Vorstellung?", "¿Cuándo empieza la función?", "🕗", "Wann beginnt die Vorstellung? Ich komme direkt von der Arbeit.", "¿Cuándo empieza la función? Vengo directo del trabajo."),
      v("Ich hätte gern einen Platz in der Mitte.", "Quisiera un lugar en el medio.", "💺", "Ich hätte gern einen Platz in der Mitte. Dort sieht man gut.", "Quisiera un lugar en el medio. Ahí se ve bien."),
      v("Ist der Film ab zwölf?", "¿La película es apta a partir de doce años?", "🔞", "Ist der Film ab zwölf? Mein Sohn ist elf.", "¿La película es apta a partir de doce años? Mi hijo tiene once."),
      v("Der Film dauert zwei Stunden.", "La película dura dos horas.", "⏱️", "Der Film dauert zwei Stunden. Es gibt keine Pause.", "La película dura dos horas. No hay intervalo."),
      v("Der Saal ist leider ausverkauft.", "Lamentablemente la sala está agotada.", "🚫", "Der Saal ist leider ausverkauft. Versuchen Sie es morgen.", "Lamentablemente la sala está agotada. Pruebe mañana."),
    ], [
      cz("Ich möchte zwei ___ für den Film.", "Quiero dos entradas para la película.", ["Karten", "Hunde", "Stühle", "Brote"], "Karten", "Entradas."),
      cz("Wann ___ die Vorstellung?", "¿Cuándo empieza la función?", ["beginnt", "isst", "läuft", "singt"], "beginnt", "Empezar."),
      cz("Ich hätte gern einen ___ in der Mitte.", "Quisiera un lugar en el medio.", ["Platz", "Hund", "Löffel", "Apfel"], "Platz", "Asiento."),
      cz("Der Saal ist leider ___.", "Lamentablemente la sala está agotada.", ["ausverkauft", "ausgeschlafen", "ausgemalt", "ausgezogen"], "ausverkauft", "Sin entradas."),
      { kind: "build", es: "La película dura dos horas", answer: "Der Film dauert zwei Stunden", extra: ["Die", "dauern", "Tage"] },
      { kind: "write", es: "Preguntá cuándo empieza la función.", references: ["Wann beginnt die Vorstellung", "Wann beginnt die Vorstellung?"] },
      { kind: "dictation", de: "Ich hätte gern einen Platz in der Mitte", es: "Quisiera un lugar en el medio" },
      { kind: "speak", de: "Ich möchte zwei Karten für den Film", es: "Quiero dos entradas para la película" },
    ], "En la boletería", "Un cliente y una empleada del cine", [
      ["m", "Tom", "Guten Abend. Ich möchte zwei Karten für den Film. Wann beginnt die Vorstellung?", "Buenas noches. Quiero dos entradas para la película. ¿Cuándo empieza la función?"],
      ["f", "Frau Beck", "Um zwanzig Uhr. Der Film dauert zwei Stunden.", "A las veinte. La película dura dos horas."],
      ["m", "Tom", "Ich hätte gern einen Platz in der Mitte.", "Quisiera un lugar en el medio."],
      ["f", "Frau Beck", "Reihe zehn ist frei. Das macht zwanzig Euro.", "La fila diez está libre. Son veinte euros."],
    ], [
      ch("¿Cuántas entradas quiere Tom?", ["Dos", "Una", "Cuatro", "Diez"], "«zwei Karten»"),
      ch("¿A qué hora empieza?", ["A las veinte", "A las seis", "A las diez", "A mediodía"], "«zwanzig Uhr»"),
      tf("Tom prefiere un lugar al costado.", false, "«in der Mitte»"),
    ], ["En Alemania las películas tienen una clasificación por edad, por ejemplo «ab zwölf»."], []),
  ], "Sos un/a empleado/a de cine alemán/a. Tratás de usted. Preguntás al usuario qué película quiere ver, cuántas entradas y qué lugar prefiere.", "Guten Abend! Welchen Film möchten Sie sehen?", "¡Buenas noches! ¿Qué película quiere ver?"),

  unit("fahrrad-a2", "Reparar la bicicleta", "🚲", "A2", "Explicar una avería y acordar la reparación.", [
    lesson("a2-fa-reparatur", "Una bicicleta con problemas", "Describir qué falla y cuándo estará lista.", "🔧", [
      v("Der Reifen ist platt.", "La goma está pinchada.", "🛞", "Der Reifen ist platt. Ich kann nicht fahren.", "La goma está pinchada. No puedo andar."),
      v("Ich brauche einen neuen Schlauch.", "Necesito una cámara nueva.", "⭕", "Ich brauche einen neuen Schlauch. Der alte hat ein Loch.", "Necesito una cámara nueva. La vieja tiene un agujero."),
      v("Die Bremsen funktionieren nicht richtig.", "Los frenos no funcionan bien.", "🛑", "Die Bremsen funktionieren nicht richtig. Das ist gefährlich.", "Los frenos no funcionan bien. Es peligroso."),
      v("Können Sie das Fahrrad bis Freitag reparieren?", "¿Puede arreglar la bicicleta para el viernes?", "📅", "Können Sie das Fahrrad bis Freitag reparieren? Ich brauche es für die Arbeit.", "¿Puede arreglar la bicicleta para el viernes? La necesito para el trabajo."),
      v("Die Kette ist gerissen.", "Se cortó la cadena.", "⛓️", "Die Kette ist gerissen. Ich schiebe das Rad.", "Se cortó la cadena. Llevo la bici a pie."),
      v("Das Licht geht nicht mehr.", "La luz ya no anda.", "💡", "Das Licht geht nicht mehr. Im Winter ist es früh dunkel.", "La luz ya no anda. En invierno oscurece temprano."),
    ], [
      cz("Der ___ ist platt.", "La goma está pinchada.", ["Reifen", "Tisch", "Hund", "Löffel"], "Reifen", "Parte de la rueda."),
      cz("Die ___ funktionieren nicht richtig.", "Los frenos no funcionan bien.", ["Bremsen", "Gabeln", "Wolken", "Tassen"], "Bremsen", "Para parar."),
      cz("Können Sie das Fahrrad bis Freitag ___?", "¿Puede arreglar la bicicleta para el viernes?", ["reparieren", "essen", "baden", "lesen"], "reparieren", "Arreglar."),
      cz("Die Kette ist ___.", "Se cortó la cadena.", ["gerissen", "gegessen", "getanzt", "gebacken"], "gerissen", "Rota."),
      { kind: "build", es: "Necesito una cámara nueva", answer: "Ich brauche einen neuen Schlauch", extra: ["Du", "braucht", "alten"] },
      { kind: "write", es: "Decí que los frenos no funcionan bien.", references: ["Die Bremsen funktionieren nicht richtig", "Die Bremsen funktionieren nicht gut"] },
      { kind: "dictation", de: "Das Licht geht nicht mehr", es: "La luz ya no anda" },
      { kind: "speak", de: "Können Sie das Fahrrad bis Freitag reparieren", es: "¿Puede arreglar la bicicleta para el viernes?" },
    ], "En el taller", "Una clienta y un mecánico", [
      ["f", "Lea", "Guten Tag. Der Reifen ist platt und die Bremsen funktionieren nicht richtig.", "Buen día. La goma está pinchada y los frenos no funcionan bien."],
      ["m", "Herr Said", "Ich brauche einen neuen Schlauch. Das dauert zwei Tage.", "Necesito una cámara nueva. Eso demora dos días."],
      ["f", "Lea", "Können Sie das Fahrrad bis Freitag reparieren?", "¿Puede arreglar la bicicleta para el viernes?"],
      ["m", "Herr Said", "Ja, kein Problem.", "Sí, no hay problema."],
    ], [
      ch("¿Qué problemas tiene la bicicleta?", ["Goma pinchada y frenos", "Solo la luz", "Solo la cadena", "El asiento"], "«Reifen … Bremsen»"),
      ch("¿Para cuándo la necesita Lea?", ["Para el viernes", "Para hoy", "Para el año que viene", "No la necesita"], "«bis Freitag»"),
      tf("Herr Said dice que no se puede.", false, "«kein Problem»"),
    ], ["«Bis Freitag» significa para el viernes como plazo límite."], []),
  ], "Sos un/a mecánico/a de bicicletas alemán/a. Tratás de usted. Preguntás al usuario qué le pasa a la bici y cuándo la necesita.", "Guten Tag! Was ist mit Ihrem Fahrrad?", "¡Buen día! ¿Qué le pasa a su bicicleta?"),

  unit("ausfall-a2", "Tren cancelado", "🚆", "A2", "Pedir información y alternativas cuando un tren se cancela.", [
    lesson("a2-au-zug", "Un viaje con problemas", "Preguntar por otra conexión y por el reembolso.", "📢", [
      v("Mein Zug ist ausgefallen.", "Mi tren fue cancelado.", "❌", "Mein Zug ist ausgefallen. Ich muss nach Hause.", "Mi tren fue cancelado. Tengo que volver a casa."),
      v("Gibt es eine andere Verbindung?", "¿Hay otra conexión?", "🔀", "Gibt es eine andere Verbindung? Ich habe einen Termin.", "¿Hay otra conexión? Tengo una cita."),
      v("Kann ich mir mein Ticket erstatten lassen?", "¿Puedo hacerme reembolsar el pasaje?", "💶", "Kann ich mir mein Ticket erstatten lassen? Ich fahre morgen.", "¿Puedo hacerme reembolsar el pasaje? Viajo mañana."),
      v("Die Durchsage war nicht zu verstehen.", "No se entendía el aviso por altavoz.", "📢", "Die Durchsage war nicht zu verstehen. Was hat er gesagt?", "No se entendía el aviso por altavoz. ¿Qué dijo?"),
      v("Der nächste Zug fährt in einer Stunde.", "El próximo tren sale en una hora.", "⏰", "Der nächste Zug fährt in einer Stunde. Wir warten im Café.", "El próximo tren sale en una hora. Esperamos en el café."),
      v("Vielen Dank für Ihre Geduld.", "Muchas gracias por su paciencia.", "🙏", "Vielen Dank für Ihre Geduld. Wir helfen Ihnen gern.", "Muchas gracias por su paciencia. Con gusto le ayudamos."),
    ], [
      cz("Mein Zug ist ___.", "Mi tren fue cancelado.", ["ausgefallen", "ausgeschlafen", "ausgemalt", "ausgezogen"], "ausgefallen", "No sale."),
      cz("Gibt es eine ___ Verbindung?", "¿Hay otra conexión?", ["andere", "blaue", "süße", "kalte"], "andere", "Distinta."),
      cz("Kann ich mir mein Ticket ___ lassen?", "¿Puedo hacerme reembolsar el pasaje?", ["erstatten", "essen", "baden", "malen"], "erstatten", "Devolver dinero."),
      cz("Die ___ war nicht zu verstehen.", "No se entendía el aviso por altavoz.", ["Durchsage", "Gabel", "Tasche", "Jacke"], "Durchsage", "Anuncio."),
      { kind: "build", es: "El próximo tren sale en una hora", answer: "Der nächste Zug fährt in einer Stunde", extra: ["Die", "fahren", "Tag"] },
      { kind: "write", es: "Preguntá si hay otra conexión.", references: ["Gibt es eine andere Verbindung", "Gibt es eine andere Verbindung?"] },
      { kind: "dictation", de: "Mein Zug ist ausgefallen", es: "Mi tren fue cancelado" },
      { kind: "speak", de: "Kann ich mir mein Ticket erstatten lassen", es: "¿Puedo hacerme reembolsar el pasaje?" },
    ], "En la estación", "Un viajero y una empleada", [
      ["m", "Herr Neumann", "Entschuldigung. Mein Zug ist ausgefallen. Gibt es eine andere Verbindung?", "Disculpe. Mi tren fue cancelado. ¿Hay otra conexión?"],
      ["f", "Frau Dietz", "Der nächste Zug fährt in einer Stunde. Vielen Dank für Ihre Geduld.", "El próximo tren sale en una hora. Muchas gracias por su paciencia."],
      ["m", "Herr Neumann", "Kann ich mir mein Ticket erstatten lassen?", "¿Puedo hacerme reembolsar el pasaje?"],
      ["f", "Frau Dietz", "Ja, am Schalter.", "Sí, en la ventanilla."],
    ], [
      ch("¿Qué pasó con el tren?", ["Fue cancelado", "Llegó temprano", "Se rompió el techo", "Cambió de color"], "«ausgefallen»"),
      ch("¿Cuándo sale el próximo?", ["En una hora", "Ahora", "Mañana", "Nunca"], "«in einer Stunde»"),
      tf("El reembolso se pide en la ventanilla.", true, "«am Schalter»"),
    ], ["Si un tren se cancela en Alemania, tenés derecho a pedir reembolso o a tomar otra conexión."], []),
  ], "Sos un/a empleado/a de la estación alemana. Tratás de usted. Informás al usuario sobre trenes cancelados, otras conexiones y reembolsos.", "Guten Tag! Kann ich Ihnen helfen?", "¡Buen día! ¿Puedo ayudarle?"),
];

const R: Record<string, Lesson> = {
  "friseur-a2": reading("Beim Friseur", "Leer sobre un corte de pelo.", [], [], "Ein Termin am Nachmittag",
    ["Frau Aydin braucht einen neuen Haarschnitt. Sie ruft beim Friseur an und fragt nach einem Termin. Heute um drei ist noch ein Platz frei.", "Der Friseur fragt, wie sie die Haare geschnitten haben möchte. Sie sagt: Nur die Spitzen, bitte. Der Haarschnitt kostet zwanzig Euro. Am Ende gefällt ihr der Schnitt sehr gut."],
    ["La señora Aydin necesita un corte de pelo nuevo. Llama a la peluquería y pregunta por un turno. Hoy a las tres todavía hay un lugar libre.", "El peluquero pregunta cómo quiere el corte de pelo. Ella dice: solo las puntas, por favor. El corte cuesta veinte euros. Al final el corte le gusta mucho."],
    [{ type: "choice", q: "¿A qué hora es el turno?", options: ["A las tres", "A las diez", "A las seis", "A mediodía"], answer: "A las tres", why: "«um drei»" },
     { type: "choice", q: "¿Qué pide Frau Aydin?", options: ["Solo las puntas", "Muy corto", "Rapado", "Un tinte"], answer: "Solo las puntas", why: "«Nur die Spitzen»" },
     { type: "choice", q: "¿Cuánto cuesta el corte?", options: ["Veinte euros", "Dos euros", "Cien euros", "Es gratis"], answer: "Veinte euros", why: "«zwanzig Euro»" },
     { type: "tf", q: "No hay turno hoy.", answer: false, why: "«noch ein Platz frei»" },
     { type: "tf", q: "Le gusta el resultado.", answer: true, why: "«gefällt ihr … sehr gut»" },
     { type: "tf", q: "Va a la peluquería por la mañana.", answer: false, why: "«um drei»" }]),
  "kino-a2": reading("Ein Abend im Kino", "Leer sobre una salida al cine.", [], [], "An der Kasse",
    ["Tom möchte mit einer Freundin ins Kino gehen. An der Kasse bittet er um zwei Karten für den Film. Die Vorstellung beginnt um zwanzig Uhr und der Film dauert zwei Stunden.", "Tom hätte gern einen Platz in der Mitte. Reihe zehn ist noch frei. Die beiden zahlen zwanzig Euro. Danach kaufen sie noch etwas zu trinken und gehen in den Saal."],
    ["Tom quiere ir al cine con una amiga. En la boletería pide dos entradas para la película. La función empieza a las veinte y la película dura dos horas.", "Tom quisiera un lugar en el medio. La fila diez todavía está libre. Los dos pagan veinte euros. Después compran algo para tomar y entran a la sala."],
    [{ type: "choice", q: "¿Cuántas entradas compra Tom?", options: ["Dos", "Una", "Cuatro", "Diez"], answer: "Dos", why: "«zwei Karten»" },
     { type: "choice", q: "¿Cuánto dura la película?", options: ["Dos horas", "Diez minutos", "Cinco horas", "Un día"], answer: "Dos horas", why: "«zwei Stunden»" },
     { type: "choice", q: "¿Qué fila está libre?", options: ["La diez", "La uno", "La veinte", "Ninguna"], answer: "La diez", why: "«Reihe zehn»" },
     { type: "tf", q: "La función empieza a las seis.", answer: false, why: "«zwanzig Uhr»" },
     { type: "tf", q: "Tom prefiere un lugar en el medio.", answer: true, why: "«in der Mitte»" },
     { type: "tf", q: "Pagan veinte euros.", answer: true, why: "«zwanzig Euro»" }]),
  "fahrrad-a2": reading("Das kaputte Rad", "Leer sobre una reparación de bicicleta.", [], [], "In der Werkstatt",
    ["Lea bringt ihr Fahrrad in die Werkstatt. Der Reifen ist platt und die Bremsen funktionieren nicht richtig. Das ist gefährlich. Herr Said sagt, sie braucht einen neuen Schlauch.", "Lea fragt, ob er das Fahrrad bis Freitag reparieren kann. Sie braucht es für die Arbeit. Herr Said antwortet: Kein Problem. Das Licht geht auch nicht mehr, deshalb macht er es gleich mit."],
    ["Lea lleva su bicicleta al taller. La goma está pinchada y los frenos no funcionan bien. Es peligroso. El señor Said dice que necesita una cámara nueva.", "Lea pregunta si puede arreglar la bicicleta para el viernes. La necesita para el trabajo. El señor Said responde: no hay problema. La luz tampoco anda, por eso la arregla también."],
    [{ type: "choice", q: "¿Qué tiene la goma?", options: ["Está pinchada", "Está nueva", "Está roja", "Está limpia"], answer: "Está pinchada", why: "«platt»" },
     { type: "choice", q: "¿Para cuándo la necesita?", options: ["Para el viernes", "Para hoy", "Para el año que viene", "No la necesita"], answer: "Para el viernes", why: "«bis Freitag»" },
     { type: "choice", q: "¿Para qué la necesita?", options: ["Para el trabajo", "Para pasear", "Para vender", "Para regalar"], answer: "Para el trabajo", why: "«für die Arbeit»" },
     { type: "tf", q: "Los frenos funcionan perfecto.", answer: false, why: "«nicht richtig»" },
     { type: "tf", q: "Herr Said dice que no se puede.", answer: false, why: "«Kein Problem»" },
     { type: "tf", q: "La luz también falla.", answer: true, why: "«Das Licht geht auch nicht mehr»" }]),
  "ausfall-a2": reading("Der Zug fällt aus", "Leer sobre un tren cancelado.", [], [], "Am Bahnhof",
    ["Herr Neumann wartet am Bahnhof, aber sein Zug ist ausgefallen. Die Durchsage war nicht zu verstehen. Er geht zum Schalter und fragt, ob es eine andere Verbindung gibt.", "Frau Dietz sagt, der nächste Zug fährt in einer Stunde. Herr Neumann möchte sein Ticket erstatten lassen, denn er hat einen Termin. Sie erklärt, das geht am Schalter. Er bedankt sich für die Hilfe."],
    ["El señor Neumann espera en la estación, pero su tren fue cancelado. No se entendía el aviso por altavoz. Va a la ventanilla y pregunta si hay otra conexión.", "La señora Dietz dice que el próximo tren sale en una hora. El señor Neumann quiere hacerse reembolsar el pasaje, porque tiene una cita. Ella explica que eso se hace en la ventanilla. Él agradece la ayuda."],
    [{ type: "choice", q: "¿Qué pasó con el tren?", options: ["Fue cancelado", "Llegó temprano", "Cambió de vía", "Se rompió"], answer: "Fue cancelado", why: "«ausgefallen»" },
     { type: "choice", q: "¿Cuándo sale el próximo?", options: ["En una hora", "Ahora", "Mañana", "Nunca"], answer: "En una hora", why: "«in einer Stunde»" },
     { type: "choice", q: "¿Dónde se pide el reembolso?", options: ["En la ventanilla", "En el tren", "En el bar", "En casa"], answer: "En la ventanilla", why: "«am Schalter»" },
     { type: "tf", q: "El aviso se entendía bien.", answer: false, why: "«nicht zu verstehen»" },
     { type: "tf", q: "Herr Neumann tiene una cita.", answer: true, why: "«einen Termin»" },
     { type: "tf", q: "Frau Dietz no puede ayudar.", answer: false, why: "«Sie erklärt»" }]),
};

const P: Record<string, Lesson> = {
  "friseur-a2": practice("peluquería", "Repasar la peluquería con situaciones nuevas.", [
    pcz("Ich möchte einen ___ beim Friseur.", "Quiero un turno en la peluquería.", ["Termin", "Hund", "Apfel", "Stuhl"], "Termin", "Cita."),
    pcz("Nur die ___, bitte.", "Solo las puntas, por favor.", ["Spitzen", "Gabeln", "Wolken", "Autos"], "Spitzen", "Extremos."),
    pcz("Können Sie die Haare ___ machen?", "¿Puede cortar el pelo más corto?", ["kürzer", "blauer", "süßer", "leiser"], "kürzer", "Comparativo."),
    qz("¿Qué significa «Haarschnitt»?", ["corte de pelo", "tinte", "peine", "champú"], "corte de pelo", "Lo que hace el peluquero."),
    { kind: "build", es: "Me gusta mucho", answer: "Das gefällt mir sehr gut", extra: ["Der", "gefallen", "schlecht"] },
    { kind: "write", es: "Preguntá cuánto cuesta un corte de pelo.", references: ["Was kostet ein Haarschnitt", "Was kostet ein Haarschnitt?"] },
    { kind: "dictation", de: "Nur die Spitzen, bitte", es: "Solo las puntas, por favor" },
    { kind: "speak", de: "Ich möchte einen Termin beim Friseur", es: "Quiero un turno en la peluquería" },
  ], "En la peluquería", "Un cliente y una peluquera", [
    ["m", "Jan", "Guten Tag. Ich möchte einen Termin beim Friseur. Können Sie die Haare kürzer machen?", "Buen día. Quiero un turno en la peluquería. ¿Puede cortar el pelo más corto?"],
    ["f", "Frau Lenz", "Natürlich. Wie kurz?", "Por supuesto. ¿Qué tan corto?"],
    ["m", "Jan", "Nur ein bisschen. Was kostet ein Haarschnitt?", "Solo un poco. ¿Cuánto cuesta un corte de pelo?"],
    ["f", "Frau Lenz", "Fünfzehn Euro.", "Quince euros."],
  ], [
    ch("¿Qué quiere Jan?", ["El pelo más corto", "Un tinte", "Un peinado", "Nada"], "«kürzer»"),
    ch("¿Cuánto cuesta?", ["Quince euros", "Dos euros", "Cien euros", "Es gratis"], "«Fünfzehn Euro»"),
    tf("Jan quiere cortarse mucho.", false, "«Nur ein bisschen»"),
  ]),
  "kino-a2": practice("cine", "Repasar el cine con situaciones nuevas.", [
    pcz("Ich möchte drei ___ für den Film.", "Quiero tres entradas para la película.", ["Karten", "Hunde", "Stühle", "Brote"], "Karten", "Entradas."),
    pcz("Wann ___ die Vorstellung?", "¿Cuándo empieza la función?", ["beginnt", "isst", "läuft", "singt"], "beginnt", "Empezar."),
    pcz("Der Saal ist leider ___.", "Lamentablemente la sala está agotada.", ["ausverkauft", "ausgeschlafen", "ausgemalt", "ausgezogen"], "ausverkauft", "Sin entradas."),
    qz("¿Qué significa «Platz»?", ["asiento", "mesa", "ventana", "puerta"], "asiento", "Donde te sentás."),
    { kind: "build", es: "¿La película es apta a partir de doce años?", answer: "Ist der Film ab zwölf", extra: ["Sind", "Filme", "zehn"] },
    { kind: "write", es: "Decí que la película dura dos horas.", references: ["Der Film dauert zwei Stunden", "Der Film dauert zwei Stunden."] },
    { kind: "dictation", de: "Ich hätte gern einen Platz in der Mitte", es: "Quisiera un lugar en el medio" },
    { kind: "speak", de: "Wann beginnt die Vorstellung", es: "¿Cuándo empieza la función?" },
  ], "En el cine", "Una madre y un empleado", [
    ["f", "Frau Aydin", "Guten Tag. Ich möchte drei Karten. Ist der Film ab zwölf?", "Buen día. Quiero tres entradas. ¿La película es apta a partir de doce años?"],
    ["m", "Herr Roth", "Ja, ab zwölf. Aber diese Vorstellung ist leider ausverkauft.", "Sí, a partir de doce. Pero esta función lamentablemente está agotada."],
    ["f", "Frau Aydin", "Und die nächste? Wann beginnt die Vorstellung?", "¿Y la próxima? ¿Cuándo empieza la función?"],
    ["m", "Herr Roth", "Um einundzwanzig Uhr.", "A las veintiuna."],
  ], [
    ch("¿Cuántas entradas quiere?", ["Tres", "Una", "Diez", "Ninguna"], "«drei Karten»"),
    ch("¿Cómo está la función?", ["Agotada", "Vacía", "Cancelada", "Gratis"], "«ausverkauft»"),
    tf("La próxima función es a las nueve de la noche.", true, "«einundzwanzig Uhr»"),
  ]),
  "fahrrad-a2": practice("bicicleta", "Repasar la reparación de bicicletas con situaciones nuevas.", [
    pcz("Der ___ ist platt.", "La goma está pinchada.", ["Reifen", "Tisch", "Hund", "Löffel"], "Reifen", "Rueda."),
    pcz("Die ___ funktionieren nicht richtig.", "Los frenos no funcionan bien.", ["Bremsen", "Gabeln", "Wolken", "Tassen"], "Bremsen", "Para parar."),
    pcz("Die Kette ist ___.", "Se cortó la cadena.", ["gerissen", "gegessen", "getanzt", "gebacken"], "gerissen", "Rota."),
    qz("¿Qué significa «Schlauch»?", ["cámara", "pedal", "timbre", "asiento"], "cámara", "Va dentro de la rueda."),
    { kind: "build", es: "La luz ya no anda", answer: "Das Licht geht nicht mehr", extra: ["Der", "gehen", "oft"] },
    { kind: "write", es: "Preguntá si pueden arreglar la bicicleta para el viernes.", references: ["Können Sie das Fahrrad bis Freitag reparieren", "Können Sie das Fahrrad bis Freitag reparieren?"] },
    { kind: "dictation", de: "Ich brauche einen neuen Schlauch", es: "Necesito una cámara nueva" },
    { kind: "speak", de: "Der Reifen ist platt", es: "La goma está pinchada" },
  ], "En el taller", "Un cliente y una mecánica", [
    ["m", "Tom", "Guten Tag. Die Kette ist gerissen und das Licht geht nicht mehr.", "Buen día. Se cortó la cadena y la luz ya no anda."],
    ["f", "Frau Beck", "Das ist schnell repariert. Kommen Sie morgen wieder.", "Eso se arregla rápido. Vuelva mañana."],
    ["m", "Tom", "Wie viel kostet das?", "¿Cuánto cuesta?"],
    ["f", "Frau Beck", "Zwanzig Euro.", "Veinte euros."],
  ], [
    ch("¿Qué le pasó a la cadena?", ["Se cortó", "Se perdió", "Se pintó", "Está nueva"], "«gerissen»"),
    ch("¿Cuándo vuelve Tom?", ["Mañana", "Hoy", "El año que viene", "Nunca"], "«morgen»"),
    tf("Cuesta cien euros.", false, "«Zwanzig Euro»"),
  ]),
  "ausfall-a2": practice("cancelación", "Repasar trenes cancelados con situaciones nuevas.", [
    pcz("Mein Zug ist ___.", "Mi tren fue cancelado.", ["ausgefallen", "ausgeschlafen", "ausgemalt", "ausgezogen"], "ausgefallen", "No sale."),
    pcz("Gibt es eine ___ Verbindung?", "¿Hay otra conexión?", ["andere", "blaue", "süße", "kalte"], "andere", "Distinta."),
    pcz("Kann ich mir mein Ticket ___ lassen?", "¿Puedo hacerme reembolsar el pasaje?", ["erstatten", "essen", "baden", "malen"], "erstatten", "Devolver dinero."),
    qz("¿Qué significa «Durchsage»?", ["aviso por altavoz", "pasaje", "andén", "equipaje"], "aviso por altavoz", "Anuncio."),
    { kind: "build", es: "Muchas gracias por su paciencia", answer: "Vielen Dank für Ihre Geduld", extra: ["Viele", "Ihr", "Zeit"] },
    { kind: "write", es: "Decí que no se entendía el aviso por altavoz.", references: ["Die Durchsage war nicht zu verstehen", "Die Durchsage war nicht verständlich"] },
    { kind: "dictation", de: "Der nächste Zug fährt in einer Stunde", es: "El próximo tren sale en una hora" },
    { kind: "speak", de: "Gibt es eine andere Verbindung", es: "¿Hay otra conexión?" },
  ], "En el andén", "Una viajera y un empleado", [
    ["f", "Eva", "Entschuldigung. Mein Zug ist ausgefallen. Gibt es eine andere Verbindung?", "Disculpe. Mi tren fue cancelado. ¿Hay otra conexión?"],
    ["m", "Herr Said", "Der nächste Zug fährt in einer Stunde.", "El próximo tren sale en una hora."],
    ["f", "Eva", "Kann ich mir mein Ticket erstatten lassen?", "¿Puedo hacerme reembolsar el pasaje?"],
    ["m", "Herr Said", "Ja, am Schalter. Vielen Dank für Ihre Geduld.", "Sí, en la ventanilla. Muchas gracias por su paciencia."],
  ], [
    ch("¿Qué pasó con el tren de Eva?", ["Fue cancelado", "Llegó tarde", "Se incendió", "Cambió de destino"], "«ausgefallen»"),
    ch("¿Dónde pide el reembolso?", ["En la ventanilla", "En el tren", "En el bar", "En casa"], "«am Schalter»"),
    tf("El próximo tren sale en dos días.", false, "«in einer Stunde»"),
  ]),
};

const L: Record<string, Lesson> = {
  "friseur-a2": listening("una visita larga a la peluquería", "Seguir una conversación larga en la peluquería.", "En la peluquería", "Una clienta y un peluquero", [
    ["m", "Herr Roth", "Guten Tag! Haben Sie einen Termin?", "¡Buen día! ¿Tiene turno?"],
    ["f", "Frau Aydin", "Ja, um drei. Auf den Namen Aydin.", "Sí, a las tres. A nombre de Aydin."],
    ["m", "Herr Roth", "Ah ja. Bitte nehmen Sie Platz. Wie möchten Sie die Haare geschnitten haben?", "Ah sí. Tome asiento, por favor. ¿Cómo quiere el corte de pelo?"],
    ["f", "Frau Aydin", "Nur die Spitzen, bitte.", "Solo las puntas, por favor."],
    ["m", "Herr Roth", "Soll ich die Haare auch waschen?", "¿Le lavo también el pelo?"],
    ["f", "Frau Aydin", "Ja, gern. Und können Sie sie ein bisschen kürzer machen?", "Sí, con gusto. ¿Y puede cortarlo un poquito más corto?"],
    ["m", "Herr Roth", "Natürlich. Zwei Zentimeter?", "Por supuesto. ¿Dos centímetros?"],
    ["f", "Frau Aydin", "Ja, das ist gut.", "Sí, está bien."],
    ["m", "Herr Roth", "So, fertig. Gefällt es Ihnen?", "Listo. ¿Le gusta?"],
    ["f", "Frau Aydin", "Ja, das gefällt mir sehr gut. Was kostet das?", "Sí, me gusta mucho. ¿Cuánto cuesta?"],
    ["m", "Herr Roth", "Zwanzig Euro, bitte.", "Veinte euros, por favor."],
    ["f", "Frau Aydin", "Hier, bitte. Vielen Dank!", "Acá tiene. ¡Muchas gracias!"],
  ], [
    ch("¿A qué hora es el turno?", ["A las tres", "A las diez", "A las seis", "A mediodía"], "«um drei»"),
    ch("¿Qué corte pide?", ["Solo las puntas", "Muy corto", "Rapado", "Un tinte"], "«Nur die Spitzen»"),
    ch("¿Cuánto más corto lo quiere?", ["Dos centímetros", "Veinte", "Nada", "Diez"], "«Zwei Zentimeter»"),
    ch("¿Cuánto paga?", ["Veinte euros", "Dos euros", "Cien euros", "Nada"], "«Zwanzig Euro»"),
    tf("Frau Aydin también se lava el pelo.", true, "«Ja, gern»"),
    tf("El resultado no le gusta.", false, "«gefällt mir sehr gut»"),
  ]),
  "kino-a2": listening("una compra larga de entradas de cine", "Seguir una conversación larga en la boletería.", "En el cine", "Un cliente y una empleada", [
    ["f", "Frau Beck", "Guten Abend! Wie kann ich helfen?", "¡Buenas noches! ¿En qué puedo ayudar?"],
    ["m", "Tom", "Guten Abend. Ich möchte zwei Karten für den Film.", "Buenas noches. Quiero dos entradas para la película."],
    ["f", "Frau Beck", "Für welche Vorstellung?", "¿Para qué función?"],
    ["m", "Tom", "Wann beginnt die Vorstellung heute Abend?", "¿Cuándo empieza la función de esta noche?"],
    ["f", "Frau Beck", "Um zwanzig Uhr. Der Film dauert zwei Stunden.", "A las veinte. La película dura dos horas."],
    ["m", "Tom", "Gut. Ich hätte gern einen Platz in der Mitte.", "Bien. Quisiera un lugar en el medio."],
    ["f", "Frau Beck", "Reihe zehn ist noch frei.", "La fila diez todavía está libre."],
    ["m", "Tom", "Perfekt. Ist der Film ab zwölf?", "Perfecto. ¿La película es apta a partir de doce años?"],
    ["f", "Frau Beck", "Nein, ab sechzehn.", "No, a partir de dieciséis."],
    ["m", "Tom", "Das ist in Ordnung. Wir sind erwachsen.", "Está bien. Somos adultos."],
    ["f", "Frau Beck", "Das macht zwanzig Euro.", "Son veinte euros."],
    ["m", "Tom", "Hier bitte. Danke und einen schönen Abend!", "Aquí tiene. ¡Gracias y buena noche!"],
  ], [
    ch("¿Cuántas entradas compra Tom?", ["Dos", "Una", "Cuatro", "Diez"], "«zwei Karten»"),
    ch("¿A qué hora empieza?", ["A las veinte", "A las seis", "A las diez", "A mediodía"], "«zwanzig Uhr»"),
    ch("¿A partir de qué edad es la película?", ["Dieciséis años", "Doce años", "Seis años", "Sin límite"], "«ab sechzehn»"),
    ch("¿Cuánto pagan?", ["Veinte euros", "Dos euros", "Cien euros", "Nada"], "«zwanzig Euro»"),
    tf("Hay un lugar libre en la fila diez.", true, "«Reihe zehn ist noch frei»"),
    tf("La película dura diez minutos.", false, "«zwei Stunden»"),
  ]),
  "fahrrad-a2": listening("una consulta larga en el taller", "Seguir una consulta larga sobre una bicicleta.", "En el taller", "Una clienta y un mecánico", [
    ["m", "Herr Said", "Guten Tag! Was ist mit Ihrem Fahrrad?", "¡Buen día! ¿Qué le pasa a su bicicleta?"],
    ["f", "Lea", "Der Reifen ist platt.", "La goma está pinchada."],
    ["m", "Herr Said", "Das kann ich sehen. Sonst noch etwas?", "Eso lo veo. ¿Algo más?"],
    ["f", "Lea", "Die Bremsen funktionieren nicht richtig.", "Los frenos no funcionan bien."],
    ["m", "Herr Said", "Das ist gefährlich. Ich prüfe sie.", "Es peligroso. Los reviso."],
    ["f", "Lea", "Und das Licht geht nicht mehr.", "Y la luz ya no anda."],
    ["m", "Herr Said", "Ich brauche einen neuen Schlauch und ein neues Licht.", "Necesito una cámara nueva y una luz nueva."],
    ["f", "Lea", "Können Sie das Fahrrad bis Freitag reparieren?", "¿Puede arreglar la bicicleta para el viernes?"],
    ["m", "Herr Said", "Ja, kein Problem.", "Sí, no hay problema."],
    ["f", "Lea", "Was kostet das alles?", "¿Cuánto cuesta todo?"],
    ["m", "Herr Said", "Etwa fünfundvierzig Euro.", "Unos cuarenta y cinco euros."],
    ["f", "Lea", "Gut. Ich komme am Freitag.", "Bien. Vengo el viernes."],
  ], [
    ch("¿Qué tiene la goma?", ["Está pinchada", "Está nueva", "Está limpia", "Es roja"], "«platt»"),
    ch("¿Qué más falla?", ["Los frenos y la luz", "Solo el asiento", "Solo el timbre", "Nada"], "«Bremsen … Licht»"),
    ch("¿Cuánto cuesta aproximadamente?", ["Cuarenta y cinco euros", "Cinco euros", "Cien euros", "Nada"], "«fünfundvierzig Euro»"),
    ch("¿Cuándo vuelve Lea?", ["El viernes", "Hoy", "El lunes", "Nunca"], "«am Freitag»"),
    tf("Los frenos funcionan bien.", false, "«nicht richtig»"),
    tf("Herr Said dice que no hay problema.", true, "«kein Problem»"),
  ]),
  "ausfall-a2": listening("una consulta larga por un tren cancelado", "Seguir una conversación larga en la estación.", "En la estación", "Un viajero y una empleada", [
    ["m", "Herr Neumann", "Entschuldigung, mein Zug ist ausgefallen.", "Disculpe, mi tren fue cancelado."],
    ["f", "Frau Dietz", "Welcher Zug war das?", "¿Qué tren era?"],
    ["m", "Herr Neumann", "Der nach München um zehn Uhr.", "El de Múnich de las diez."],
    ["f", "Frau Dietz", "Ja, der fällt heute aus. Das tut mir leid.", "Sí, hoy se cancela. Lo siento."],
    ["m", "Herr Neumann", "Die Durchsage war nicht zu verstehen. Gibt es eine andere Verbindung?", "No se entendía el aviso por altavoz. ¿Hay otra conexión?"],
    ["f", "Frau Dietz", "Der nächste Zug fährt in einer Stunde.", "El próximo tren sale en una hora."],
    ["m", "Herr Neumann", "Das ist zu spät. Ich habe einen Termin um zwölf.", "Es demasiado tarde. Tengo una cita a las doce."],
    ["f", "Frau Dietz", "Dann können Sie sich Ihr Ticket erstatten lassen.", "Entonces puede hacerse reembolsar el pasaje."],
    ["m", "Herr Neumann", "Wo geht das?", "¿Dónde se hace?"],
    ["f", "Frau Dietz", "Am Schalter eins, gleich hier links.", "En la ventanilla uno, aquí a la izquierda."],
    ["m", "Herr Neumann", "Vielen Dank für die Hilfe.", "Muchas gracias por la ayuda."],
    ["f", "Frau Dietz", "Gern. Vielen Dank für Ihre Geduld.", "Con gusto. Muchas gracias por su paciencia."],
  ], [
    ch("¿Qué tren fue cancelado?", ["El de Múnich de las diez", "El de Berlín", "El de las seis", "Ninguno"], "«nach München um zehn Uhr»"),
    ch("¿Cuándo sale el próximo?", ["En una hora", "Ahora", "Mañana", "Nunca"], "«in einer Stunde»"),
    ch("¿Por qué no le sirve?", ["Tiene una cita a las doce", "No tiene dinero", "No le gusta", "Está cansado"], "«Termin um zwölf»"),
    ch("¿Dónde pide el reembolso?", ["En la ventanilla uno", "En el tren", "En el bar", "En casa"], "«Schalter eins»"),
    tf("El aviso se entendía bien.", false, "«nicht zu verstehen»"),
    tf("Frau Dietz lo atiende con amabilidad.", true, "«Gern»"),
  ]),
};

const T: Record<string, Lesson> = {
  "friseur-a2": thema("palabras de peluquería", "💈", "Sumar palabras de peluquería.", ["Estas palabras aparecen en la peluquería."], ["Peluquería."], [
    w("die Haarfarbe", "el color de pelo", "🎨", "Die Haarfarbe passt gut zu dir.", "El color de pelo te queda bien."),
    w("der Föhn", "el secador", "💨", "Der Föhn ist sehr laut.", "El secador es muy ruidoso."),
    w("der Pony", "el flequillo", "💇", "Der Pony ist zu lang.", "El flequillo es demasiado largo."),
  ], [
    cz("Die ___ passt gut zu dir.", "El color de pelo te queda bien.", ["Haarfarbe", "Föhn", "Pony", "Gabel"], "Haarfarbe", "Tono."),
    cz("Der ___ ist sehr laut.", "El secador es muy ruidoso.", ["Föhn", "Pony", "Haarfarbe", "Suppe"], "Föhn", "Seca el pelo."),
    { kind: "build", es: "El flequillo es demasiado largo", answer: "Der Pony ist zu lang", extra: ["Die", "sind", "kurz"] },
    { kind: "write", es: "Decí que el secador es muy ruidoso.", references: ["Der Föhn ist sehr laut", "Der Föhn ist zu laut"] },
    { kind: "dictation", de: "Die Haarfarbe passt gut zu dir", es: "El color de pelo te queda bien" },
  ], "En la peluquería", "Dos amigas conversan", [
    ["f", "Lea", "Die Haarfarbe passt gut zu dir.", "El color de pelo te queda bien."],
    ["m", "Jan", "Der Pony ist zu lang, glaube ich. Und der Föhn ist sehr laut.", "El flequillo es demasiado largo, creo. Y el secador es muy ruidoso."],
    ["f", "Lea", "Ja, aber es ist schnell vorbei.", "Sí, pero pasa rápido."],
  ], [
    ch("¿Qué le queda bien?", ["El color de pelo", "El flequillo", "El secador", "La campera"], "«Haarfarbe»"),
    ch("¿Cómo es el secador?", ["Muy ruidoso", "Muy silencioso", "Nuevo", "Pequeño"], "«sehr laut»"),
    tf("El flequillo es corto.", false, "«zu lang»"),
  ]),
  "kino-a2": thema("palabras de cine", "🎞️", "Sumar palabras de cine.", ["Estas palabras aparecen en el cine."], ["Cine."], [
    w("die Sitzreihe", "la fila de asientos", "🪑", "Die Sitzreihe ist ganz vorne.", "La fila de asientos está bien adelante."),
    w("der Abspann", "los créditos finales", "📜", "Der Abspann dauert fünf Minuten.", "Los créditos finales duran cinco minutos."),
    w("die Kinokarte", "la entrada de cine", "🎟️", "Die Kinokarte ist günstig.", "La entrada de cine es barata."),
  ], [
    cz("Die ___ ist ganz vorne.", "La fila de asientos está bien adelante.", ["Sitzreihe", "Kinokarte", "Abspann", "Gabel"], "Sitzreihe", "Fila."),
    cz("Der ___ dauert fünf Minuten.", "Los créditos finales duran cinco minutos.", ["Abspann", "Sitzreihe", "Kinokarte", "Suppe"], "Abspann", "Final del film."),
    { kind: "build", es: "La entrada de cine es barata", answer: "Die Kinokarte ist günstig", extra: ["Der", "sind", "teuer"] },
    { kind: "write", es: "Decí que los créditos finales duran cinco minutos.", references: ["Der Abspann dauert fünf Minuten", "Der Abspann dauert fünf Minuten."] },
    { kind: "dictation", de: "Die Sitzreihe ist ganz vorne", es: "La fila de asientos está bien adelante" },
  ], "En el cine", "Dos amigos conversan", [
    ["m", "Tom", "Die Kinokarte ist günstig. Die Sitzreihe ist ganz vorne.", "La entrada de cine es barata. La fila de asientos está bien adelante."],
    ["f", "Eva", "Der Abspann dauert fünf Minuten. Wir bleiben sitzen.", "Los créditos finales duran cinco minutos. Nos quedamos sentados."],
    ["m", "Tom", "Gute Idee.", "Buena idea."],
  ], [
    ch("¿Cómo es la entrada?", ["Barata", "Cara", "Rota", "Perdida"], "«günstig»"),
    ch("¿Cuánto duran los créditos?", ["Cinco minutos", "Una hora", "Un día", "Diez segundos"], "«fünf Minuten»"),
    tf("Se van antes de los créditos.", false, "«Wir bleiben sitzen»"),
  ]),
  "fahrrad-a2": thema("palabras de bicicleta", "🚴", "Sumar palabras de bicicleta.", ["Estas palabras aparecen con las bicicletas."], ["Bicicleta."], [
    w("die Luftpumpe", "la bomba de aire", "💨", "Die Luftpumpe liegt in der Garage.", "La bomba de aire está en el garaje."),
    w("der Fahrradhelm", "el casco de bicicleta", "⛑️", "Der Fahrradhelm schützt den Kopf.", "El casco de bicicleta protege la cabeza."),
    w("die Fahrradklingel", "el timbre de la bicicleta", "🔔", "Die Fahrradklingel ist sehr laut.", "El timbre de la bicicleta es muy fuerte."),
  ], [
    cz("Die ___ liegt in der Garage.", "La bomba de aire está en el garaje.", ["Luftpumpe", "Fahrradhelm", "Fahrradklingel", "Gabel"], "Luftpumpe", "Infla ruedas."),
    cz("Der ___ schützt den Kopf.", "El casco de bicicleta protege la cabeza.", ["Fahrradhelm", "Luftpumpe", "Fahrradklingel", "Suppe"], "Fahrradhelm", "Protección."),
    { kind: "build", es: "El timbre de la bicicleta es muy fuerte", answer: "Die Fahrradklingel ist sehr laut", extra: ["Der", "sind", "leise"] },
    { kind: "write", es: "Decí que el casco protege la cabeza.", references: ["Der Fahrradhelm schützt den Kopf", "Der Helm schützt den Kopf"] },
    { kind: "dictation", de: "Die Luftpumpe liegt in der Garage", es: "La bomba de aire está en el garaje" },
  ], "En la garage", "Dos hermanos preparan las bicis", [
    ["m", "Jan", "Die Luftpumpe liegt in der Garage.", "La bomba de aire está en el garaje."],
    ["f", "Eva", "Der Fahrradhelm schützt den Kopf. Die Fahrradklingel ist sehr laut.", "El casco de bicicleta protege la cabeza. El timbre de la bicicleta es muy fuerte."],
    ["m", "Jan", "Ich nehme es trotzdem mit.", "Igual lo llevo."],
  ], [
    ch("¿Dónde está la bomba de aire?", ["En el garaje", "En la cocina", "En el baño", "En el auto"], "«in der Garage»"),
    ch("¿Qué protege la cabeza?", ["El casco", "El timbre", "La bomba", "La luz"], "«Fahrradhelm»"),
    tf("El timbre suena muy bajito.", false, "«sehr laut»"),
  ]),
  "ausfall-a2": thema("palabras de viaje", "🧳", "Sumar palabras de viajes en tren.", ["Estas palabras aparecen en una estación."], ["Estación."], [
    w("die Ersatzverbindung", "la conexión alternativa", "🔀", "Die Ersatzverbindung fährt um elf.", "La conexión alternativa sale a las once."),
    w("die Abfahrtstafel", "el tablero de salidas", "🗓️", "Die Abfahrtstafel hängt am Eingang.", "El tablero de salidas está colgado en la entrada."),
    w("der Wartesaal", "la sala de espera", "🪑", "Der Wartesaal ist warm.", "La sala de espera está calentita."),
  ], [
    cz("Die ___ fährt um elf.", "La conexión alternativa sale a las once.", ["Ersatzverbindung", "Abfahrtstafel", "Wartesaal", "Gabel"], "Ersatzverbindung", "Otra opción."),
    cz("Die ___ hängt am Eingang.", "El tablero de salidas está colgado en la entrada.", ["Abfahrtstafel", "Ersatzverbindung", "Wartesaal", "Suppe"], "Abfahrtstafel", "Pantalla de salidas."),
    { kind: "build", es: "La sala de espera está calentita", answer: "Der Wartesaal ist warm", extra: ["Die", "sind", "kalt"] },
    { kind: "write", es: "Decí que el tablero de salidas está colgado en la entrada.", references: ["Die Abfahrtstafel hängt am Eingang", "Die Abfahrtstafel hängt am Eingang."] },
    { kind: "dictation", de: "Die Ersatzverbindung fährt um elf", es: "La conexión alternativa sale a las once" },
  ], "En la estación", "Dos viajeros esperan", [
    ["f", "Lea", "Die Abfahrtstafel hängt am Eingang. Die Ersatzverbindung fährt um elf.", "El tablero de salidas está colgado en la entrada. La conexión alternativa sale a las once."],
    ["m", "Tom", "Gut. Der Wartesaal ist warm, wir warten dort.", "Bien. La sala de espera está calentita, esperamos allí."],
    ["f", "Lea", "Ich hole einen Kaffee.", "Voy a buscar un café."],
  ], [
    ch("¿Cuándo sale la conexión alternativa?", ["A las once", "A las seis", "Mañana", "Nunca"], "«um elf»"),
    ch("¿Dónde esperan?", ["En la sala de espera", "En el tren", "En la calle", "En el auto"], "«Wartesaal»"),
    tf("Lea va por un café.", true, "«Ich hole einen Kaffee»"),
  ]),
};

const F = {
  "friseur-a2": { prompt: "Escribí una llamada o un mensaje a la peluquería: pedí turno, explicá qué corte querés y preguntá el precio.", focus: ["Ich möchte einen Termin beim Friseur", "Nur die Spitzen, bitte / Können Sie die Haare kürzer machen?", "Was kostet ein Haarschnitt? / Das gefällt mir sehr gut"], minSentences: 4 },
  "kino-a2": { prompt: "Escribí qué decís en la boletería del cine: cuántas entradas, la hora, el lugar y si la película es apta para tu edad.", focus: ["Ich möchte … Karten für den Film", "Wann beginnt die Vorstellung? / Ich hätte gern einen Platz in der Mitte", "Ist der Film ab … ? / Der Film dauert …"], minSentences: 4 },
  "fahrrad-a2": { prompt: "Escribí qué le decís a un mecánico de bicicletas: qué falla, cuándo la necesitás y cuánto cuesta.", focus: ["Der Reifen ist platt / Die Bremsen funktionieren nicht richtig", "Ich brauche einen neuen Schlauch / Das Licht geht nicht mehr", "Können Sie das Fahrrad bis Freitag reparieren?"], minSentences: 4 },
  "ausfall-a2": { prompt: "Escribí qué le decís a un empleado de estación cuando tu tren fue cancelado: preguntá por otra conexión, por el próximo tren y por el reembolso.", focus: ["Mein Zug ist ausgefallen / Gibt es eine andere Verbindung?", "Der nächste Zug fährt in … / Die Durchsage war nicht zu verstehen", "Kann ich mir mein Ticket erstatten lassen? / Vielen Dank für Ihre Geduld"], minSentences: 4 },
};

export const PACK_LEBEN_34: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
