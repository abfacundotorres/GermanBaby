// A2: conversación casual, curso de idiomas, correo y paquetes, tiempo libre.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("smalltalk-a2", "Charla casual", "🗨️", "A2", "Romper el hielo y mantener una conversación corta con desconocidos.", [
    lesson("a2-sm-eis", "Romper el hielo", "Empezar una charla amable.", "☀️", [
      v("Schönes Wetter heute, oder?", "Lindo clima hoy, ¿no?", "☀️", "Schönes Wetter heute, oder? Die Sonne scheint.", "Lindo clima hoy, ¿no? Sale el sol."),
      v("Was machen Sie am Wochenende?", "¿Qué hace usted el fin de semana?", "📅", "Was machen Sie am Wochenende? Ich fahre zum See.", "¿Qué hace usted el fin de semana? Yo voy al lago."),
      v("Wie lange wohnen Sie schon hier?", "¿Hace cuánto vive usted aquí?", "🏠", "Wie lange wohnen Sie schon hier? Ich bin neu im Haus.", "¿Hace cuánto vive usted aquí? Soy nuevo en el edificio."),
      v("Woher kommen Sie ursprünglich?", "¿De dónde es usted originalmente?", "🌍", "Woher kommen Sie ursprünglich? Ihr Akzent ist interessant.", "¿De dónde es usted originalmente? Su acento es interesante."),
      v("Es freut mich, Sie kennenzulernen.", "Me alegra conocerlo.", "🤝", "Es freut mich, Sie kennenzulernen. Ich heiße Anna.", "Me alegra conocerlo. Me llamo Anna."),
      v("Haben Sie Kinder?", "¿Tiene hijos?", "👶", "Haben Sie Kinder? Ich habe zwei Töchter.", "¿Tiene hijos? Yo tengo dos hijas."),
    ], [
      cz("Schönes ___ heute, oder?", "Lindo clima hoy, ¿no?", ["Wetter", "Essen", "Haus", "Buch"], "Wetter", "Tema típico de charla."),
      cz("Was machen Sie am ___?", "¿Qué hace usted el fin de semana?", ["Wochenende", "Auto", "Tisch", "Bahnhof"], "Wochenende", "Fin de semana."),
      cz("Wie ___ wohnen Sie schon hier?", "¿Hace cuánto vive usted aquí?", ["lange", "viel", "gern", "oft"], "lange", "«wie lange»."),
      cz("Es freut mich, Sie ___.", "Me alegra conocerlo.", ["kennenzulernen", "essen", "gehen", "sehen"], "kennenzulernen", "Verbo separable."),
      { kind: "build", es: "¿Tiene hijos?", answer: "Haben Sie Kinder", extra: ["Hast", "Kind", "Haus"] },
      { kind: "write", es: "Decí que te alegra conocer a alguien.", references: ["Es freut mich, Sie kennenzulernen", "Freut mich, Sie kennenzulernen"] },
      { kind: "dictation", de: "Woher kommen Sie ursprünglich", es: "¿De dónde es usted originalmente?" },
      { kind: "speak", de: "Schönes Wetter heute, oder", es: "Lindo clima hoy, ¿no?" },
    ], "En el edificio", "Dos vecinos se conocen", [
      ["f", "Frau Beck", "Schönes Wetter heute, oder?", "Lindo clima hoy, ¿no?"],
      ["m", "Herr Said", "Ja, sehr schön. Ich wohne seit einem Monat hier.", "Sí, muy lindo. Vivo aquí desde hace un mes."],
      ["f", "Frau Beck", "Woher kommen Sie ursprünglich?", "¿De dónde es usted originalmente?"],
      ["m", "Herr Said", "Aus Argentinien. Es freut mich, Sie kennenzulernen.", "De Argentina. Me alegra conocerla."],
    ], [
      ch("¿De qué hablan primero?", ["Del clima", "Del trabajo", "De la comida", "De la familia"], "«Schönes Wetter»"),
      ch("¿Desde cuándo vive Herr Said ahí?", ["Un mes", "Un año", "Una semana", "Diez años"], "«seit einem Monat»"),
      tf("Herr Said es de Alemania.", false, "«Aus Argentinien»"),
    ], ["En Alemania la charla casual empieza casi siempre con el clima."], []),
  ], "Sos un/a vecino/a alemán/a amable. Tratás de usted. Empezás una charla casual con el usuario (clima, fin de semana, de dónde es) con frases cortas.", "Guten Tag! Schönes Wetter heute, oder?", "¡Buen día! Lindo clima hoy, ¿no?"),

  unit("kurs-a2", "En el curso de idiomas", "🏫", "A2", "Hablar de tu curso, de las tareas y de las pruebas.", [
    lesson("a2-ku-kurs", "Vida de curso", "Hablar de clases, tareas y exámenes.", "📖", [
      v("Ich lerne seit einem Jahr Deutsch.", "Aprendo alemán desde hace un año.", "📘", "Ich lerne seit einem Jahr Deutsch. Es macht Spaß.", "Aprendo alemán desde hace un año. Es divertido."),
      v("Ich besuche einen Sprachkurs.", "Voy a un curso de idiomas.", "🏫", "Ich besuche einen Sprachkurs. Er ist abends.", "Voy a un curso de idiomas. Es de noche."),
      v("Der Kurs findet dienstags statt.", "El curso es los martes.", "📅", "Der Kurs findet dienstags statt. Wir beginnen um sieben.", "El curso es los martes. Empezamos a las siete."),
      v("Ich habe die Hausaufgabe vergessen.", "Me olvidé de la tarea.", "😬", "Ich habe die Hausaufgabe vergessen. Es tut mir leid.", "Me olvidé de la tarea. Lo siento."),
      v("Können Sie das noch einmal erklären?", "¿Puede explicar eso otra vez?", "🙋", "Können Sie das noch einmal erklären? Ich habe es nicht verstanden.", "¿Puede explicar eso otra vez? No lo entendí."),
      v("Wann ist die Prüfung?", "¿Cuándo es el examen?", "📝", "Wann ist die Prüfung? Ich muss lernen.", "¿Cuándo es el examen? Tengo que estudiar."),
    ], [
      cz("Ich lerne ___ einem Jahr Deutsch.", "Aprendo alemán desde hace un año.", ["seit", "für", "mit", "bei"], "seit", "«seit» + Dativ."),
      cz("Ich besuche einen ___.", "Voy a un curso de idiomas.", ["Sprachkurs", "Garten", "Schrank", "Bahnhof"], "Sprachkurs", "Curso."),
      cz("Der Kurs ___ dienstags statt.", "El curso es los martes.", ["findet", "geht", "kommt", "macht"], "findet", "«stattfinden»."),
      cz("Ich habe die Hausaufgabe ___.", "Me olvidé de la tarea.", ["vergessen", "gegessen", "gelesen", "gesehen"], "vergessen", "Participio."),
      { kind: "build", es: "¿Cuándo es el examen?", answer: "Wann ist die Prüfung", extra: ["Wer", "sind", "Woche"] },
      { kind: "write", es: "Pedí que expliquen otra vez.", references: ["Können Sie das noch einmal erklären", "Können Sie das bitte noch einmal erklären"] },
      { kind: "dictation", de: "Der Kurs findet dienstags statt", es: "El curso es los martes" },
      { kind: "speak", de: "Ich lerne seit einem Jahr Deutsch", es: "Aprendo alemán desde hace un año" },
    ], "Después de clase", "Un alumno y la docente", [
      ["m", "Tom", "Entschuldigung, ich habe die Hausaufgabe vergessen.", "Disculpe, me olvidé de la tarea."],
      ["f", "Frau Lenz", "Kein Problem. Bringen Sie sie am Dienstag mit.", "No hay problema. Tráigala el martes."],
      ["m", "Tom", "Können Sie das noch einmal erklären? Wann ist die Prüfung?", "¿Puede explicar eso otra vez? ¿Cuándo es el examen?"],
      ["f", "Frau Lenz", "Die Prüfung ist nächste Woche.", "El examen es la semana próxima."],
    ], [
      ch("¿Qué olvidó Tom?", ["La tarea", "El libro", "El cuaderno", "La llave"], "«die Hausaufgabe»"),
      ch("¿Cuándo es el examen?", ["La semana próxima", "Mañana", "Hoy", "En un mes"], "«nächste Woche»"),
      tf("La docente se enoja.", false, "«Kein Problem»"),
    ], ["Frases útiles para cualquier curso: pedir una explicación y avisar de un olvido."], []),
  ], "Sos un/a docente alemán/a de un curso de idiomas. Tratás de usted. Preguntás al usuario desde cuándo aprende alemán, cómo va con las tareas y cuándo es su próximo examen.", "Guten Abend! Seit wann lernen Sie Deutsch?", "¡Buenas noches! ¿Desde cuándo aprende alemán?"),

  unit("post-a2", "Correo y paquetes", "📦", "A2", "Retirar, enviar y reclamar un paquete.", [
    lesson("a2-po-paket", "En el correo", "Resolver trámites simples de envío.", "📮", [
      v("Ich möchte ein Paket abholen.", "Quisiera retirar un paquete.", "📦", "Ich möchte ein Paket abholen. Hier ist die Karte.", "Quisiera retirar un paquete. Aquí está la tarjeta."),
      v("Wie lange dauert die Lieferung?", "¿Cuánto tarda la entrega?", "🚚", "Wie lange dauert die Lieferung? Ich brauche es bald.", "¿Cuánto tarda la entrega? Lo necesito pronto."),
      v("Das Paket ist beschädigt.", "El paquete está dañado.", "💥", "Das Paket ist beschädigt. Die Ecke ist kaputt.", "El paquete está dañado. La esquina está rota."),
      v("Ich möchte das Paket zurückschicken.", "Quisiera devolver el paquete.", "↩️", "Ich möchte das Paket zurückschicken. Es ist die falsche Größe.", "Quisiera devolver el paquete. Es el talle equivocado."),
      v("Ich möchte eine Briefmarke kaufen.", "Quisiera comprar una estampilla.", "✉️", "Ich möchte eine Briefmarke kaufen. Für einen Brief nach Spanien.", "Quisiera comprar una estampilla. Para una carta a España."),
      v("Ich habe eine Benachrichtigung bekommen.", "Recibí un aviso.", "📩", "Ich habe eine Benachrichtigung bekommen. Das Paket liegt hier.", "Recibí un aviso. El paquete está aquí."),
    ], [
      cz("Ich möchte ein Paket ___.", "Quisiera retirar un paquete.", ["abholen", "essen", "lesen", "waschen"], "abholen", "Retirar."),
      cz("Wie lange ___ die Lieferung?", "¿Cuánto tarda la entrega?", ["dauert", "geht", "kommt", "macht"], "dauert", "Duración."),
      cz("Das Paket ist ___.", "El paquete está dañado.", ["beschädigt", "gegessen", "gelesen", "gesehen"], "beschädigt", "Roto."),
      cz("Ich möchte eine ___ kaufen.", "Quisiera comprar una estampilla.", ["Briefmarke", "Gabel", "Jacke", "Tasche"], "Briefmarke", "Para cartas."),
      { kind: "build", es: "Quisiera devolver el paquete", answer: "Ich möchte das Paket zurückschicken", extra: ["Du", "schickt", "Brief"] },
      { kind: "write", es: "Decí que el paquete está dañado.", references: ["Das Paket ist beschädigt", "Das Paket ist leider beschädigt"] },
      { kind: "dictation", de: "Ich habe eine Benachrichtigung bekommen", es: "Recibí un aviso" },
      { kind: "speak", de: "Wie lange dauert die Lieferung", es: "¿Cuánto tarda la entrega?" },
    ], "En el correo", "Una clienta y un empleado", [
      ["f", "Frau Aydin", "Guten Tag. Ich habe eine Benachrichtigung bekommen. Ich möchte ein Paket abholen.", "Buen día. Recibí un aviso. Quisiera retirar un paquete."],
      ["m", "Herr Neumann", "Haben Sie Ihren Ausweis dabei?", "¿Trae su documento?"],
      ["f", "Frau Aydin", "Ja, hier. Oh, das Paket ist beschädigt.", "Sí, aquí. Ay, el paquete está dañado."],
      ["m", "Herr Neumann", "Das tut mir leid. Dann schreibe ich einen Bericht.", "Lo siento. Entonces escribo un informe."],
    ], [
      ch("¿Qué quiere hacer Frau Aydin?", ["Retirar un paquete", "Enviar una carta", "Comprar estampillas", "Pagar una cuenta"], "«Paket abholen»"),
      ch("¿Qué problema tiene el paquete?", ["Está dañado", "Está abierto", "Es del vecino", "Falta"], "«beschädigt»"),
      tf("El empleado ignora el problema.", false, "«schreibe ich einen Bericht»"),
    ], ["En Alemania se retira un paquete con el aviso y un documento de identidad."], []),
  ], "Sos un/a empleado/a del correo alemán. Tratás de usted. Ayudás al usuario a retirar, enviar o devolver un paquete, y pedís su documento.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),

  unit("freizeit-a2", "Hobbies y tiempo libre", "⚽", "A2", "Hablar de tus actividades regulares e invitar a alguien.", [
    lesson("a2-fr-hobby", "Mis hobbies", "Contar qué hacés y proponer un plan.", "🏃", [
      v("Ich spiele gern Fußball im Verein.", "Me gusta jugar al fútbol en un club.", "⚽", "Ich spiele gern Fußball im Verein. Wir gewinnen oft.", "Me gusta jugar al fútbol en un club. Ganamos seguido."),
      v("Wir treffen uns jeden Donnerstag.", "Nos juntamos todos los jueves.", "📅", "Wir treffen uns jeden Donnerstag. Um sieben Uhr.", "Nos juntamos todos los jueves. A las siete."),
      v("Ich interessiere mich für Fotografie.", "Me interesa la fotografía.", "📷", "Ich interessiere mich für Fotografie. Ich mache viele Bilder.", "Me interesa la fotografía. Saco muchas fotos."),
      v("Ich gehe zweimal pro Woche joggen.", "Salgo a correr dos veces por semana.", "🏃", "Ich gehe zweimal pro Woche joggen. Das tut gut.", "Salgo a correr dos veces por semana. Me hace bien."),
      v("Das macht mir viel Spaß.", "Eso me divierte mucho.", "😄", "Das macht mir viel Spaß. Ich mache es schon lange.", "Eso me divierte mucho. Lo hago hace tiempo."),
      v("Hast du Lust mitzukommen?", "¿Tenés ganas de venir?", "🙋", "Hast du Lust mitzukommen? Es ist kostenlos.", "¿Tenés ganas de venir? Es gratis."),
    ], [
      cz("Ich spiele gern Fußball im ___.", "Me gusta jugar al fútbol en un club.", ["Verein", "Garten", "Zimmer", "Laden"], "Verein", "Club."),
      cz("Wir ___ uns jeden Donnerstag.", "Nos juntamos todos los jueves.", ["treffen", "essen", "spielen", "kaufen"], "treffen", "«sich treffen»."),
      cz("Ich ___ mich für Fotografie.", "Me interesa la fotografía.", ["interessiere", "esse", "gehe", "kaufe"], "interessiere", "«sich interessieren für»."),
      cz("Hast du ___ mitzukommen?", "¿Tenés ganas de venir?", ["Lust", "Zeit", "Geld", "Durst"], "Lust", "«Lust haben»."),
      { kind: "build", es: "Salgo a correr dos veces por semana", answer: "Ich gehe zweimal pro Woche joggen", extra: ["Du", "gehst", "dreimal"] },
      { kind: "write", es: "Invitá a alguien a venir.", references: ["Hast du Lust mitzukommen", "Hast du Lust mitzukommen?"] },
      { kind: "dictation", de: "Das macht mir viel Spaß", es: "Eso me divierte mucho" },
      { kind: "speak", de: "Ich interessiere mich für Fotografie", es: "Me interesa la fotografía" },
    ], "En el club", "Dos amigos hablan de hobbies", [
      ["f", "Eva", "Ich spiele gern Fußball im Verein. Wir treffen uns jeden Donnerstag.", "Me gusta jugar al fútbol en un club. Nos juntamos todos los jueves."],
      ["m", "Jan", "Das klingt gut. Ich gehe zweimal pro Woche joggen.", "Suena bien. Yo salgo a correr dos veces por semana."],
      ["f", "Eva", "Hast du Lust mitzukommen?", "¿Tenés ganas de venir?"],
      ["m", "Jan", "Gern! Das macht mir sicher viel Spaß.", "¡Con gusto! Seguro me divierte mucho."],
    ], [
      ch("¿Qué deporte juega Eva?", ["Fútbol", "Tenis", "Natación", "Básquet"], "«Fußball»"),
      ch("¿Cuándo se juntan?", ["Los jueves", "Los lunes", "Los sábados", "Todos los días"], "«jeden Donnerstag»"),
      tf("Jan no quiere ir.", false, "«Gern»"),
    ], ["«Hast du Lust…?» es la forma natural de invitar entre amigos."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás de tus hobbies, preguntás por los del usuario y lo invitás a una actividad.", "Hallo! Was machst du gern in deiner Freizeit?", "¡Hola! ¿Qué te gusta hacer en tu tiempo libre?"),
];

const R: Record<string, Lesson> = {
  "smalltalk-a2": reading("Neue Nachbarn", "Leer una charla entre vecinos.", [], [], "Im Treppenhaus",
    ["Anna trifft im Treppenhaus einen neuen Nachbarn. Sie sagt: Schönes Wetter heute, oder? Der Mann heißt Said. Er wohnt seit einem Monat im Haus. Er kommt ursprünglich aus Argentinien.", "Anna fragt: Haben Sie Kinder? Said antwortet: Ja, ich habe einen Sohn. Am Wochenende fahren sie zum See. Zum Schluss sagt Anna: Es freut mich, Sie kennenzulernen. Dann gehen beide in ihre Wohnungen."],
    ["Anna se cruza con un nuevo vecino en la escalera. Dice: lindo clima hoy, ¿no? El hombre se llama Said. Vive en el edificio desde hace un mes. Es originalmente de Argentina.", "Anna pregunta: ¿tiene hijos? Said responde: sí, tengo un hijo. El fin de semana van al lago. Al final Anna dice: me alegra conocerlo. Después cada uno entra a su departamento."],
    [{ type: "choice", q: "¿Dónde se encuentran?", options: ["En la escalera", "En el jardín", "En la calle", "En el café"], answer: "En la escalera", why: "«im Treppenhaus»" },
     { type: "choice", q: "¿De dónde es Said?", options: ["De Argentina", "De España", "De Chile", "De Alemania"], answer: "De Argentina", why: "«aus Argentinien»" },
     { type: "choice", q: "¿Cuántos hijos tiene Said?", options: ["Uno", "Dos", "Ninguno", "Tres"], answer: "Uno", why: "«einen Sohn»" },
     { type: "tf", q: "Said vive ahí desde hace un año.", answer: false, why: "«seit einem Monat»" },
     { type: "tf", q: "Anna empieza hablando del clima.", answer: true, why: "«Schönes Wetter»" },
     { type: "tf", q: "Van al lago el fin de semana.", answer: true, why: "«zum See»" }]),
  "kurs-a2": reading("Ein Sprachkurs", "Leer sobre un curso de idiomas.", [], [], "Dienstags um sieben",
    ["Tom besucht einen Sprachkurs. Er lernt seit einem Jahr Deutsch. Der Kurs findet dienstags statt. Heute hat er die Hausaufgabe vergessen. Er sagt zur Lehrerin: Es tut mir leid.", "Die Lehrerin sagt: Kein Problem. Tom fragt: Können Sie das noch einmal erklären? Dann fragt er: Wann ist die Prüfung? Sie antwortet: Nächste Woche. Tom will zu Hause viel lernen."],
    ["Tom va a un curso de idiomas. Aprende alemán desde hace un año. El curso es los martes. Hoy se olvidó de la tarea. Le dice a la docente: lo siento.", "La docente dice: no hay problema. Tom pregunta: ¿puede explicar eso otra vez? Luego pregunta: ¿cuándo es el examen? Ella responde: la semana próxima. Tom quiere estudiar mucho en casa."],
    [{ type: "choice", q: "¿Cuándo es el curso?", options: ["Los martes", "Los lunes", "Los jueves", "Los sábados"], answer: "Los martes", why: "«dienstags»" },
     { type: "choice", q: "¿Qué olvidó Tom?", options: ["La tarea", "El libro", "La llave", "El bolso"], answer: "La tarea", why: "«Hausaufgabe vergessen»" },
     { type: "choice", q: "¿Cuándo es el examen?", options: ["La semana próxima", "Mañana", "En un mes", "Hoy"], answer: "La semana próxima", why: "«Nächste Woche»" },
     { type: "tf", q: "Tom aprende alemán desde hace un año.", answer: true, why: "«seit einem Jahr»" },
     { type: "tf", q: "La docente se enoja.", answer: false, why: "«Kein Problem»" },
     { type: "tf", q: "Tom pide una explicación.", answer: true, why: "«noch einmal erklären»" }]),
  "post-a2": reading("Ein beschädigtes Paket", "Leer un trámite de paquete.", [], [], "Auf der Post",
    ["Frau Aydin hat eine Benachrichtigung bekommen. Sie geht zur Post und sagt: Ich möchte ein Paket abholen. Der Mann am Schalter fragt nach ihrem Ausweis. Sie zeigt ihn.", "Dann sieht sie das Paket. Es ist beschädigt. Der Mann schreibt einen Bericht. Frau Aydin möchte das Paket zurückschicken. Sie kauft noch eine Briefmarke für einen Brief nach Spanien."],
    ["La señora Aydin recibió un aviso. Va al correo y dice: quisiera retirar un paquete. El hombre del mostrador pide su documento. Ella lo muestra.", "Luego ve el paquete. Está dañado. El hombre escribe un informe. La señora Aydin quiere devolver el paquete. Compra además una estampilla para una carta a España."],
    [{ type: "choice", q: "¿Por qué va a la Post?", options: ["Recibió un aviso", "Quiere trabajar", "Quiere ahorrar", "Tiene un turno"], answer: "Recibió un aviso", why: "«Benachrichtigung»" },
     { type: "choice", q: "¿Qué pide el empleado?", options: ["Su documento", "Su dirección", "Su teléfono", "Dinero"], answer: "Su documento", why: "«Ausweis»" },
     { type: "choice", q: "¿Qué problema tiene el paquete?", options: ["Está dañado", "Está abierto", "Es de otro", "No llegó"], answer: "Está dañado", why: "«beschädigt»" },
     { type: "tf", q: "El empleado escribe un informe.", answer: true, why: "«schreibt einen Bericht»" },
     { type: "tf", q: "Frau Aydin quiere quedarse con el paquete.", answer: false, why: "«zurückschicken»" },
     { type: "tf", q: "Compra una estampilla para España.", answer: true, why: "«nach Spanien»" }]),
  "freizeit-a2": reading("Sport im Verein", "Leer sobre un hobby y una invitación.", [], [], "Donnerstags Fußball",
    ["Eva spielt gern Fußball im Verein. Sie treffen sich jeden Donnerstag um sieben Uhr. Das macht ihr viel Spaß. Außerdem interessiert sie sich für Fotografie und macht viele Bilder.", "Ihr Freund Jan geht zweimal pro Woche joggen. Eva fragt ihn: Hast du Lust mitzukommen? Jan sagt: Gern! Am Donnerstag kommt er zum Training und bringt auch seine Kamera mit."],
    ["A Eva le gusta jugar al fútbol en un club. Se juntan todos los jueves a las siete. Eso le divierte mucho. Además le interesa la fotografía y saca muchas fotos.", "Su amigo Jan sale a correr dos veces por semana. Eva le pregunta: ¿tenés ganas de venir? Jan dice: ¡con gusto! El jueves va al entrenamiento y trae también su cámara."],
    [{ type: "choice", q: "¿Cuándo se juntan?", options: ["Los jueves a las siete", "Los lunes", "Los sábados", "Los domingos"], answer: "Los jueves a las siete", why: "«jeden Donnerstag um sieben»" },
     { type: "choice", q: "¿Qué otro interés tiene Eva?", options: ["La fotografía", "La pintura", "La música", "El baile"], answer: "La fotografía", why: "«Fotografie»" },
     { type: "choice", q: "¿Cuántas veces corre Jan por semana?", options: ["Dos", "Una", "Tres", "Cinco"], answer: "Dos", why: "«zweimal pro Woche»" },
     { type: "tf", q: "Jan rechaza la invitación.", answer: false, why: "«Gern»" },
     { type: "tf", q: "A Eva le divierte el fútbol.", answer: true, why: "«viel Spaß»" },
     { type: "tf", q: "Jan trae su cámara.", answer: true, why: "«bringt auch seine Kamera mit»" }]),
};

const P: Record<string, Lesson> = {
  "smalltalk-a2": practice("charla", "Repasar la charla casual con situaciones nuevas.", [
    pcz("Was machen Sie am ___?", "¿Qué hace usted el fin de semana?", ["Wochenende", "Auto", "Tisch", "Bahnhof"], "Wochenende", "Fin de semana."),
    pcz("Wie ___ wohnen Sie schon hier?", "¿Hace cuánto vive usted aquí?", ["lange", "viel", "gern", "oft"], "lange", "«wie lange»."),
    pcz("Es ___ mich, Sie kennenzulernen.", "Me alegra conocerlo.", ["freut", "ärgert", "kostet", "gibt"], "freut", "Alegrarse."),
    qz("¿Qué significa «ursprünglich»?", ["originalmente", "pronto", "siempre", "nunca"], "originalmente", "De origen."),
    { kind: "build", es: "¿De dónde es usted originalmente?", answer: "Woher kommen Sie ursprünglich", extra: ["Wohin", "kommt", "heute"] },
    { kind: "write", es: "Preguntá si tiene hijos.", references: ["Haben Sie Kinder", "Haben Sie Kinder?"] },
    { kind: "dictation", de: "Schönes Wetter heute, oder", es: "Lindo clima hoy, ¿no?" },
    { kind: "speak", de: "Wie lange wohnen Sie schon hier", es: "¿Hace cuánto vive usted aquí?" },
  ], "En el café", "Dos personas se conocen", [
    ["f", "Frau Beck", "Schönes Wetter heute, oder? Was machen Sie am Wochenende?", "Lindo clima hoy, ¿no? ¿Qué hace usted el fin de semana?"],
    ["m", "Herr Roth", "Ich besuche meine Familie. Woher kommen Sie ursprünglich?", "Visito a mi familia. ¿De dónde es usted originalmente?"],
    ["f", "Frau Beck", "Aus Wien. Wie lange wohnen Sie schon hier?", "De Viena. ¿Hace cuánto vive usted aquí?"],
    ["m", "Herr Roth", "Seit fünf Jahren. Es freut mich, Sie kennenzulernen.", "Hace cinco años. Me alegra conocerla."],
  ], [
    ch("¿Qué hace Herr Roth el fin de semana?", ["Visita a su familia", "Trabaja", "Viaja", "Descansa"], "«besuche meine Familie»"),
    ch("¿De dónde es Frau Beck?", ["De Viena", "De Berlín", "De Zúrich", "De Madrid"], "«Aus Wien»"),
    tf("Herr Roth vive ahí desde hace cinco años.", true, "«seit fünf Jahren»"),
  ]),
  "kurs-a2": practice("curso", "Repasar vocabulario de curso con situaciones nuevas.", [
    pcz("Ich lerne ___ zwei Jahren Deutsch.", "Aprendo alemán desde hace dos años.", ["seit", "für", "mit", "bei"], "seit", "«seit»."),
    pcz("Der Kurs ___ montags statt.", "El curso es los lunes.", ["findet", "geht", "kommt", "macht"], "findet", "«stattfinden»."),
    pcz("Ich habe die ___ vergessen.", "Me olvidé de la tarea.", ["Hausaufgabe", "Gabel", "Jacke", "Tasche"], "Hausaufgabe", "Tarea."),
    qz("¿Qué significa «Prüfung»?", ["examen", "tarea", "curso", "libro"], "examen", "Evaluación."),
    { kind: "build", es: "Voy a un curso de idiomas", answer: "Ich besuche einen Sprachkurs", extra: ["Du", "besucht", "Garten"] },
    { kind: "write", es: "Preguntá cuándo es el examen.", references: ["Wann ist die Prüfung", "Wann ist die Prüfung?"] },
    { kind: "dictation", de: "Können Sie das noch einmal erklären", es: "¿Puede explicar eso otra vez?" },
    { kind: "speak", de: "Ich habe die Hausaufgabe vergessen", es: "Me olvidé de la tarea" },
  ], "En clase", "Una alumna y el docente", [
    ["f", "Lea", "Ich besuche einen Sprachkurs. Er findet montags statt.", "Voy a un curso de idiomas. Es los lunes."],
    ["m", "Herr Neumann", "Sehr gut. Haben Sie die Hausaufgabe gemacht?", "Muy bien. ¿Hizo la tarea?"],
    ["f", "Lea", "Leider nicht. Können Sie das noch einmal erklären?", "Lamentablemente no. ¿Puede explicar eso otra vez?"],
    ["m", "Herr Neumann", "Natürlich. Die Prüfung ist am Freitag.", "Por supuesto. El examen es el viernes."],
  ], [
    ch("¿Cuándo es el curso?", ["Los lunes", "Los martes", "Los jueves", "Los sábados"], "«montags»"),
    ch("¿Cuándo es el examen?", ["El viernes", "El lunes", "Hoy", "Mañana"], "«am Freitag»"),
    tf("Lea hizo la tarea.", false, "«Leider nicht»"),
  ]),
  "post-a2": practice("correo", "Repasar vocabulario de correo con situaciones nuevas.", [
    pcz("Ich möchte ein Paket ___.", "Quisiera retirar un paquete.", ["abholen", "essen", "lesen", "waschen"], "abholen", "Retirar."),
    pcz("Wie lange ___ die Lieferung?", "¿Cuánto tarda la entrega?", ["dauert", "geht", "kommt", "macht"], "dauert", "Duración."),
    pcz("Das Paket ist ___.", "El paquete está dañado.", ["beschädigt", "gegessen", "gelesen", "gesehen"], "beschädigt", "Roto."),
    qz("¿Qué significa «zurückschicken»?", ["devolver", "recibir", "abrir", "pagar"], "devolver", "Enviar de vuelta."),
    { kind: "build", es: "Quisiera comprar una estampilla", answer: "Ich möchte eine Briefmarke kaufen", extra: ["Du", "kauft", "Paket"] },
    { kind: "write", es: "Decí que recibiste un aviso.", references: ["Ich habe eine Benachrichtigung bekommen", "Ich habe eine Benachrichtigung erhalten"] },
    { kind: "dictation", de: "Ich möchte das Paket zurückschicken", es: "Quisiera devolver el paquete" },
    { kind: "speak", de: "Wie lange dauert die Lieferung", es: "¿Cuánto tarda la entrega?" },
  ], "En el correo", "Un cliente y una empleada", [
    ["m", "Herr Said", "Guten Tag. Ich möchte ein Paket nach Spanien schicken. Wie lange dauert die Lieferung?", "Buen día. Quisiera enviar un paquete a España. ¿Cuánto tarda la entrega?"],
    ["f", "Frau Dietz", "Ungefähr fünf Tage.", "Aproximadamente cinco días."],
    ["m", "Herr Said", "Gut. Ich möchte auch eine Briefmarke kaufen.", "Bien. Quisiera también comprar una estampilla."],
    ["f", "Frau Dietz", "Hier bitte. Das macht zwölf Euro.", "Aquí tiene. Son doce euros."],
  ], [
    ch("¿Adónde quiere enviar el paquete?", ["A España", "A Francia", "A Italia", "A Austria"], "«nach Spanien»"),
    ch("¿Cuánto tarda?", ["Cinco días", "Un día", "Un mes", "Dos horas"], "«fünf Tage»"),
    tf("Herr Said compra también una estampilla.", true, "«Briefmarke kaufen»"),
  ]),
  "freizeit-a2": practice("hobbies", "Repasar hobbies con situaciones nuevas.", [
    pcz("Ich spiele gern Tennis im ___.", "Me gusta jugar al tenis en un club.", ["Verein", "Garten", "Zimmer", "Laden"], "Verein", "Club."),
    pcz("Wir ___ uns jeden Montag.", "Nos juntamos todos los lunes.", ["treffen", "essen", "spielen", "kaufen"], "treffen", "«sich treffen»."),
    pcz("Ich ___ mich für Musik.", "Me interesa la música.", ["interessiere", "esse", "gehe", "kaufe"], "interessiere", "«sich interessieren für»."),
    qz("¿Qué significa «joggen»?", ["correr", "nadar", "bailar", "saltar"], "correr", "Trotar."),
    { kind: "build", es: "Eso me divierte mucho", answer: "Das macht mir viel Spaß", extra: ["Es", "machen", "wenig"] },
    { kind: "write", es: "Invitá a un amigo a venir.", references: ["Hast du Lust mitzukommen", "Hast du Lust mitzukommen?"] },
    { kind: "dictation", de: "Ich gehe zweimal pro Woche joggen", es: "Salgo a correr dos veces por semana" },
    { kind: "speak", de: "Wir treffen uns jeden Donnerstag", es: "Nos juntamos todos los jueves" },
  ], "En el parque", "Dos amigos conversan", [
    ["m", "Tom", "Ich spiele gern Tennis im Verein. Wir treffen uns jeden Montag.", "Me gusta jugar al tenis en un club. Nos juntamos todos los lunes."],
    ["f", "Lea", "Das klingt toll. Ich interessiere mich für Musik.", "Suena genial. A mí me interesa la música."],
    ["m", "Tom", "Hast du Lust mitzukommen?", "¿Tenés ganas de venir?"],
    ["f", "Lea", "Gern! Das macht mir sicher viel Spaß.", "¡Con gusto! Seguro me divierte mucho."],
  ], [
    ch("¿Qué deporte juega Tom?", ["Tenis", "Fútbol", "Natación", "Básquet"], "«Tennis»"),
    ch("¿Qué le interesa a Lea?", ["La música", "El deporte", "La pintura", "La cocina"], "«Musik»"),
    tf("Lea rechaza la invitación.", false, "«Gern»"),
  ]),
};

const L: Record<string, Lesson> = {
  "smalltalk-a2": listening("una charla larga", "Seguir una charla larga entre desconocidos.", "En la parada", "Dos personas esperan el colectivo", [
    ["f", "Frau Beck", "Schönes Wetter heute, oder?", "Lindo clima hoy, ¿no?"],
    ["m", "Herr Said", "Ja, endlich Sonne. Der Bus kommt gleich.", "Sí, por fin sol. El colectivo viene enseguida."],
    ["f", "Frau Beck", "Wohnen Sie hier in der Nähe?", "¿Vive usted cerca de aquí?"],
    ["m", "Herr Said", "Ja, seit einem Monat. Ich bin neu in der Stadt.", "Sí, desde hace un mes. Soy nuevo en la ciudad."],
    ["f", "Frau Beck", "Woher kommen Sie ursprünglich?", "¿De dónde es usted originalmente?"],
    ["m", "Herr Said", "Aus Argentinien. Und Sie?", "De Argentina. ¿Y usted?"],
    ["f", "Frau Beck", "Ich komme aus Wien, aber ich wohne schon zehn Jahre hier.", "Yo soy de Viena, pero vivo aquí desde hace diez años."],
    ["m", "Herr Said", "Haben Sie Kinder?", "¿Tiene hijos?"],
    ["f", "Frau Beck", "Ja, zwei Töchter. Und Sie?", "Sí, dos hijas. ¿Y usted?"],
    ["m", "Herr Said", "Einen Sohn. Was machen Sie am Wochenende?", "Un hijo. ¿Qué hace el fin de semana?"],
    ["f", "Frau Beck", "Wir fahren zum See. Da ist es ruhig.", "Vamos al lago. Allí es tranquilo."],
    ["m", "Herr Said", "Das klingt schön. Es freut mich, Sie kennenzulernen.", "Suena lindo. Me alegra conocerla."],
  ], [
    ch("¿Dónde están?", ["En la parada del colectivo", "En el café", "En el parque", "En la oficina"], "«Der Bus kommt gleich»"),
    ch("¿Desde cuándo vive Herr Said en la ciudad?", ["Un mes", "Un año", "Diez años", "Una semana"], "«seit einem Monat»"),
    ch("¿Cuántas hijas tiene Frau Beck?", ["Dos", "Una", "Tres", "Ninguna"], "«zwei Töchter»"),
    ch("¿Qué hace Frau Beck el fin de semana?", ["Va al lago", "Trabaja", "Viaja a Viena", "Descansa"], "«zum See»"),
    tf("Frau Beck es de Alemania.", false, "«aus Wien»"),
    tf("Herr Said tiene un hijo.", true, "«Einen Sohn»"),
  ]),
  "kurs-a2": listening("una conversación de curso larga", "Seguir una charla larga entre alumno y docente.", "Después de clase", "Un alumno y la docente", [
    ["f", "Frau Lenz", "Guten Abend, Tom. Wie war der Kurs heute?", "Buenas noches, Tom. ¿Cómo estuvo el curso hoy?"],
    ["m", "Tom", "Gut, aber schwer. Ich habe die Hausaufgabe vergessen.", "Bien, pero difícil. Me olvidé de la tarea."],
    ["f", "Frau Lenz", "Kein Problem. Bringen Sie sie am Dienstag mit.", "No hay problema. Tráigala el martes."],
    ["m", "Tom", "Danke. Können Sie das noch einmal erklären?", "Gracias. ¿Puede explicar eso otra vez?"],
    ["f", "Frau Lenz", "Natürlich. Welches Thema meinen Sie?", "Por supuesto. ¿Qué tema quiere decir?"],
    ["m", "Tom", "Das Perfekt. Ich verstehe die Verben nicht gut.", "El pretérito perfecto. No entiendo bien los verbos."],
    ["f", "Frau Lenz", "Wir üben es am Dienstag. Lernen Sie seit einem Jahr Deutsch?", "Lo practicamos el martes. ¿Aprende alemán desde hace un año?"],
    ["m", "Tom", "Ja, seit einem Jahr. Wann ist die Prüfung?", "Sí, desde hace un año. ¿Cuándo es el examen?"],
    ["f", "Frau Lenz", "Nächste Woche, am Freitag um neun Uhr.", "La semana próxima, el viernes a las nueve."],
    ["m", "Tom", "So bald! Ich muss viel lernen.", "¡Tan pronto! Tengo que estudiar mucho."],
    ["f", "Frau Lenz", "Keine Angst. Sie sind gut vorbereitet.", "No tenga miedo. Está bien preparado."],
    ["m", "Tom", "Danke. Bis Dienstag!", "Gracias. ¡Hasta el martes!"],
  ], [
    ch("¿Qué olvidó Tom?", ["La tarea", "El libro", "La llave", "El bolso"], "«Hausaufgabe vergessen»"),
    ch("¿Qué tema no entiende?", ["El pretérito perfecto", "Los números", "Los artículos", "Los saludos"], "«das Perfekt»"),
    ch("¿Cuándo es el examen?", ["El viernes a las nueve", "El lunes", "Hoy", "El martes"], "«Freitag um neun»"),
    ch("¿Qué le dice la docente al final?", ["Que no tema", "Que repita", "Que se vaya", "Que estudie más"], "«Keine Angst»"),
    tf("La docente se enoja.", false, "«Kein Problem»"),
    tf("Tom aprende alemán desde hace un año.", true, "«seit einem Jahr»"),
  ]),
  "post-a2": listening("una conversación de correo larga", "Seguir un trámite de paquete largo.", "En la oficina de correo", "Una clienta y un empleado", [
    ["f", "Frau Aydin", "Guten Tag. Ich habe eine Benachrichtigung bekommen.", "Buen día. Recibí un aviso."],
    ["m", "Herr Neumann", "Guten Tag. Möchten Sie ein Paket abholen?", "Buen día. ¿Quiere retirar un paquete?"],
    ["f", "Frau Aydin", "Ja, bitte. Hier ist die Karte.", "Sí, por favor. Aquí está la tarjeta."],
    ["m", "Herr Neumann", "Haben Sie Ihren Ausweis dabei?", "¿Trae su documento?"],
    ["f", "Frau Aydin", "Ja, hier. Oh, das Paket ist beschädigt.", "Sí, aquí. Ay, el paquete está dañado."],
    ["m", "Herr Neumann", "Das tut mir leid. Ich schreibe einen Bericht.", "Lo siento. Escribo un informe."],
    ["f", "Frau Aydin", "Ich möchte das Paket zurückschicken.", "Quisiera devolver el paquete."],
    ["m", "Herr Neumann", "Das geht. Es kostet vier Euro.", "Se puede. Cuesta cuatro euros."],
    ["f", "Frau Aydin", "Gut. Wie lange dauert die Lieferung zurück?", "Bien. ¿Cuánto tarda la entrega de regreso?"],
    ["m", "Herr Neumann", "Ungefähr drei Tage.", "Aproximadamente tres días."],
    ["f", "Frau Aydin", "Ich möchte auch eine Briefmarke kaufen.", "Quisiera también comprar una estampilla."],
    ["m", "Herr Neumann", "Hier bitte. Das macht zusammen sechs Euro.", "Aquí tiene. Son seis euros en total."],
  ], [
    ch("¿Qué quiere hacer la clienta?", ["Retirar un paquete", "Enviar una carta", "Pagar una cuenta", "Pedir información"], "«Paket abholen»"),
    ch("¿Qué problema tiene el paquete?", ["Está dañado", "Está abierto", "Es de otro", "Falta"], "«beschädigt»"),
    ch("¿Cuánto cuesta la devolución?", ["Cuatro euros", "Un euro", "Diez euros", "Es gratis"], "«vier Euro»"),
    ch("¿Cuánto es el total?", ["Seis euros", "Cuatro euros", "Diez euros", "Dos euros"], "«sechs Euro»"),
    tf("El empleado ignora el problema.", false, "«schreibe einen Bericht»"),
    tf("La devolución tarda unos tres días.", true, "«drei Tage»"),
  ]),
  "freizeit-a2": listening("una charla de hobbies larga", "Seguir una charla larga entre amigos sobre hobbies.", "Un fin de semana", "Dos amigos planean", [
    ["f", "Eva", "Was machst du am Wochenende?", "¿Qué hacés el fin de semana?"],
    ["m", "Jan", "Ich gehe joggen. Ich gehe zweimal pro Woche.", "Salgo a correr. Salgo dos veces por semana."],
    ["f", "Eva", "Ich spiele am Donnerstag Fußball im Verein.", "El jueves juego al fútbol en un club."],
    ["m", "Jan", "Das macht dir sicher viel Spaß.", "Seguro te divierte mucho."],
    ["f", "Eva", "Ja, sehr. Wir treffen uns jeden Donnerstag um sieben.", "Sí, mucho. Nos juntamos todos los jueves a las siete."],
    ["m", "Jan", "Und was machst du sonst gern?", "¿Y qué más te gusta hacer?"],
    ["f", "Eva", "Ich interessiere mich für Fotografie.", "Me interesa la fotografía."],
    ["m", "Jan", "Wirklich? Ich habe auch eine Kamera.", "¿En serio? Yo también tengo una cámara."],
    ["f", "Eva", "Super! Hast du Lust mitzukommen?", "¡Genial! ¿Tenés ganas de venir?"],
    ["m", "Jan", "Gern. Wohin gehst du?", "Con gusto. ¿Adónde vas?"],
    ["f", "Eva", "Zum See, am Samstag. Es ist kostenlos.", "Al lago, el sábado. Es gratis."],
    ["m", "Jan", "Sehr gut. Ich bringe die Kamera mit.", "Muy bien. Llevo la cámara."],
  ], [
    ch("¿Qué hace Jan dos veces por semana?", ["Sale a correr", "Juega al tenis", "Nada", "Baila"], "«joggen»"),
    ch("¿Cuándo juega Eva al fútbol?", ["Los jueves", "Los lunes", "Los sábados", "Los domingos"], "«Donnerstag»"),
    ch("¿Qué le interesa a Eva además?", ["La fotografía", "La música", "La pintura", "El baile"], "«Fotografie»"),
    ch("¿Adónde van el sábado?", ["Al lago", "Al parque", "Al cine", "A la montaña"], "«zum See»"),
    tf("Es una actividad gratis.", true, "«kostenlos»"),
    tf("Jan no tiene cámara.", false, "«Ich habe auch eine Kamera»"),
  ]),
};

const T: Record<string, Lesson> = {
  "smalltalk-a2": thema("palabras de charla", "💬", "Sumar palabras de charla casual.", ["Estas palabras aparecen al conocer gente."], ["Charla."], [
    w("die Verabschiedung", "la despedida", "👋", "Die Verabschiedung war herzlich.", "La despedida fue cálida."),
    w("das Gesprächsthema", "el tema de conversación", "💬", "Das Gesprächsthema war das Wetter.", "El tema de conversación fue el clima."),
    w("die Bekanntschaft", "la persona que uno acaba de conocer", "🤝", "Die neue Bekanntschaft war angenehm.", "Fue agradable conocer a alguien nuevo."),
  ], [
    cz("Die ___ war herzlich.", "La despedida fue cálida.", ["Verabschiedung", "Bekanntschaft", "Gesprächsthema", "Gabel"], "Verabschiedung", "Decir adiós."),
    cz("Das ___ war das Wetter.", "El tema de conversación fue el clima.", ["Gesprächsthema", "Verabschiedung", "Bekanntschaft", "Brille"], "Gesprächsthema", "De qué hablan."),
    { kind: "build", es: "Fue agradable conocer a alguien nuevo", answer: "Die neue Bekanntschaft war angenehm", extra: ["Der", "waren", "schlecht"] },
    { kind: "write", es: "Decí que la despedida fue cálida.", references: ["Die Verabschiedung war herzlich", "Die Verabschiedung war herzlich."] },
    { kind: "dictation", de: "Das Gesprächsthema war das Wetter", es: "El tema de conversación fue el clima" },
  ], "Después de la charla", "Dos vecinos comentan", [
    ["f", "Frau Beck", "Das Gesprächsthema war das Wetter.", "El tema de conversación fue el clima."],
    ["m", "Herr Said", "Die neue Bekanntschaft war angenehm. Die Verabschiedung war herzlich.", "Fue agradable conocer a alguien nuevo. La despedida fue cálida."],
    ["f", "Frau Beck", "Wir sehen uns bald wieder.", "Nos vemos pronto."],
  ], [
    ch("¿Cuál fue el tema?", ["El clima", "El trabajo", "La comida", "La familia"], "«Wetter»"),
    ch("¿Cómo fue la despedida?", ["Cálida", "Fría", "Rápida", "Triste"], "«herzlich»"),
    tf("Se verán pronto de nuevo.", true, "«bald wieder»"),
  ]),
  "kurs-a2": thema("palabras de curso", "🎓", "Sumar palabras de curso.", ["Estas palabras aparecen en un curso de idiomas."], ["Curso."], [
    w("das Kursbuch", "el libro del curso", "📘", "Das Kursbuch liegt auf dem Tisch.", "El libro del curso está sobre la mesa."),
    w("das Zertifikat", "el certificado", "📜", "Das Zertifikat kommt nach der Prüfung.", "El certificado viene después del examen."),
    w("der Sprachtest", "la prueba de idioma", "📝", "Der Sprachtest ist am Freitag.", "La prueba de idioma es el viernes."),
  ], [
    cz("Das ___ liegt auf dem Tisch.", "El libro del curso está sobre la mesa.", ["Kursbuch", "Zertifikat", "Sprachtest", "Fenster"], "Kursbuch", "Libro."),
    cz("Der ___ ist am Freitag.", "La prueba de idioma es el viernes.", ["Sprachtest", "Kursbuch", "Zertifikat", "Brief"], "Sprachtest", "Examen."),
    { kind: "build", es: "El certificado viene después del examen", answer: "Das Zertifikat kommt nach der Prüfung", extra: ["Der", "kommen", "vor"] },
    { kind: "write", es: "Decí que la prueba es el viernes.", references: ["Der Sprachtest ist am Freitag", "Der Sprachtest ist am Freitag."] },
    { kind: "dictation", de: "Das Kursbuch liegt auf dem Tisch", es: "El libro del curso está sobre la mesa" },
  ], "En el aula", "Dos alumnos hablan", [
    ["f", "Lea", "Das Kursbuch liegt auf dem Tisch.", "El libro del curso está sobre la mesa."],
    ["m", "Tom", "Der Sprachtest ist am Freitag. Danach bekommen wir das Zertifikat.", "La prueba de idioma es el viernes. Después recibimos el certificado."],
    ["f", "Lea", "Ich muss noch viel lernen.", "Todavía tengo que estudiar mucho."],
  ], [
    ch("¿Dónde está el libro?", ["Sobre la mesa", "En la mochila", "En casa", "En el estante"], "«auf dem Tisch»"),
    ch("¿Cuándo es la prueba?", ["El viernes", "El lunes", "Hoy", "Mañana"], "«am Freitag»"),
    tf("Lea ya sabe todo.", false, "«noch viel lernen»"),
  ]),
  "post-a2": thema("palabras de correo", "📮", "Sumar palabras de correo.", ["Estas palabras aparecen en trámites de envío."], ["Correo."], [
    w("die Sendungsnummer", "el número de envío", "🔢", "Die Sendungsnummer steht auf dem Zettel.", "El número de envío está en el papel."),
    w("die Packstation", "la estación de paquetes", "📬", "Die Packstation ist rund um die Uhr offen.", "La estación de paquetes está abierta las 24 horas."),
    w("die Zustellzeit", "el horario de entrega", "⏰", "Die Zustellzeit ist am Vormittag.", "El horario de entrega es por la mañana."),
  ], [
    cz("Die ___ steht auf dem Zettel.", "El número de envío está en el papel.", ["Sendungsnummer", "Packstation", "Zustellzeit", "Jacke"], "Sendungsnummer", "Seguimiento."),
    cz("Die ___ ist rund um die Uhr offen.", "La estación de paquetes está abierta las 24 horas.", ["Packstation", "Sendungsnummer", "Zustellzeit", "Gabel"], "Packstation", "Locker."),
    { kind: "build", es: "El horario de entrega es por la mañana", answer: "Die Zustellzeit ist am Vormittag", extra: ["Der", "sind", "Abend"] },
    { kind: "write", es: "Decí que el número de envío está en el papel.", references: ["Die Sendungsnummer steht auf dem Zettel", "Die Sendungsnummer steht auf dem Zettel."] },
    { kind: "dictation", de: "Die Packstation ist rund um die Uhr offen", es: "La estación de paquetes está abierta todo el día" },
  ], "En el correo", "Dos clientes hablan", [
    ["f", "Frau Aydin", "Die Sendungsnummer steht auf dem Zettel.", "El número de envío está en el papel."],
    ["m", "Herr Neumann", "Die Zustellzeit ist am Vormittag. Die Packstation ist rund um die Uhr offen.", "El horario de entrega es por la mañana. La estación de paquetes está abierta las 24 horas."],
    ["f", "Frau Aydin", "Das ist praktisch.", "Es práctico."],
  ], [
    ch("¿Dónde está el número?", ["En el papel", "En el sobre", "En el mail", "En la puerta"], "«auf dem Zettel»"),
    ch("¿Cuándo es la entrega?", ["Por la mañana", "A la noche", "A mediodía", "Nunca"], "«am Vormittag»"),
    tf("La estación cierra a las seis.", false, "«rund um die Uhr»"),
  ]),
  "freizeit-a2": thema("palabras de deporte", "🏅", "Sumar palabras de deporte.", ["Estas palabras aparecen al hablar de deportes."], ["Deporte."], [
    w("die Sportart", "el tipo de deporte", "🏅", "Diese Sportart ist sehr beliebt.", "Este tipo de deporte es muy popular."),
    w("die Spielregel", "la regla de juego", "📋", "Die Spielregel ist einfach.", "La regla de juego es simple."),
    w("der Trainingsplan", "el plan de entrenamiento", "🗓️", "Der Trainingsplan hängt an der Tür.", "El plan de entrenamiento cuelga de la puerta."),
  ], [
    cz("Die ___ ist einfach.", "La regla de juego es simple.", ["Spielregel", "Sportart", "Trainingsplan", "Jacke"], "Spielregel", "Reglas."),
    cz("Der ___ hängt an der Tür.", "El plan de entrenamiento cuelga de la puerta.", ["Trainingsplan", "Spielregel", "Sportart", "Brief"], "Trainingsplan", "Horario."),
    { kind: "build", es: "Mi deporte favorito es el tenis", answer: "Meine Lieblingssportart ist Tennis", extra: ["Dein", "sind", "Fußball"] },
    { kind: "write", es: "Decí que la regla de juego es simple.", references: ["Die Spielregel ist einfach", "Die Spielregel ist einfach."] },
    { kind: "dictation", de: "Der Trainingsplan hängt an der Tür", es: "El plan de entrenamiento cuelga de la puerta" },
  ], "En el club", "Dos compañeros comentan", [
    ["m", "Tom", "Meine Lieblingssportart ist Tennis. Die Spielregel ist einfach.", "Mi deporte favorito es el tenis. La regla de juego es simple."],
    ["f", "Lea", "Der Trainingsplan hängt an der Tür.", "El plan de entrenamiento cuelga de la puerta."],
    ["m", "Tom", "Dann schauen wir mal.", "Entonces veamos."],
  ], [
    ch("¿Cuál es el deporte favorito de Tom?", ["Tenis", "Fútbol", "Natación", "Básquet"], "«Tennis»"),
    ch("¿Dónde está el plan?", ["En la puerta", "En la pared", "En la mesa", "En casa"], "«an der Tür»"),
    tf("La regla de juego es difícil.", false, "«einfach»"),
  ]),
};

const F = {
  "smalltalk-a2": { prompt: "Escribí una charla corta con un vecino nuevo: clima, de dónde sos, hace cuánto vivís ahí y una despedida.", focus: ["Schönes Wetter heute, oder?", "Woher kommen Sie ursprünglich? / Wie lange wohnen Sie schon hier?", "Es freut mich, Sie kennenzulernen"], minSentences: 4 },
  "kurs-a2": { prompt: "Escribí qué hacés en tu curso de idiomas: desde cuándo aprendés, cuándo es la clase y qué te cuesta.", focus: ["Ich lerne seit … Deutsch", "Der Kurs findet … statt", "Können Sie das noch einmal erklären? / Wann ist die Prüfung?"], minSentences: 4 },
  "post-a2": { prompt: "Escribí un diálogo corto en el correo: querés retirar o devolver un paquete y comprar una estampilla.", focus: ["Ich möchte ein Paket abholen / zurückschicken", "Das Paket ist beschädigt / Wie lange dauert die Lieferung?", "Ich möchte eine Briefmarke kaufen"], minSentences: 4 },
  "freizeit-a2": { prompt: "Escribí sobre tus hobbies: qué hacés, cuándo, con quién y a quién invitarías.", focus: ["Ich spiele gern … im Verein / Ich gehe … joggen", "Wir treffen uns jeden …", "Hast du Lust mitzukommen? / Das macht mir viel Spaß"], minSentences: 4 },
};

export const PACK_LEBEN_18: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
