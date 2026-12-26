// B1: conflictos entre vecinos, formación continua, bienestar, derechos del pasajero.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("nachbarn-b1", "Conflictos con vecinos", "🏘️", "B1", "Plantear un problema de convivencia con tacto y buscar una solución.", [
    lesson("b1-na-konflikt", "Hablarlo con calma", "Pedir un cambio sin pelear.", "🤝", [
      v("Die Musik ist abends zu laut.", "La música está demasiado fuerte de noche.", "🔊", "Die Musik ist abends zu laut. Ich kann nicht schlafen.", "La música está demasiado fuerte de noche. No puedo dormir."),
      v("Könnten Sie bitte etwas leiser sein?", "¿Podría hacer un poco menos de ruido, por favor?", "🤫", "Könnten Sie bitte etwas leiser sein? Es ist schon spät.", "¿Podría hacer un poco menos de ruido, por favor? Ya es tarde."),
      v("Das stört mich schon länger.", "Eso me molesta desde hace tiempo.", "😖", "Das stört mich schon länger. Deshalb spreche ich Sie an.", "Eso me molesta desde hace tiempo. Por eso le hablo."),
      v("Ich möchte das in Ruhe klären.", "Quiero aclararlo con calma.", "🕊️", "Ich möchte das in Ruhe klären. Haben Sie kurz Zeit?", "Quiero aclararlo con calma. ¿Tiene un momento?"),
      v("Wir finden bestimmt eine Lösung.", "Seguro encontramos una solución.", "💡", "Wir finden bestimmt eine Lösung. Beide wollen Frieden.", "Seguro encontramos una solución. Los dos queremos paz."),
      v("Ich hätte gern vorher Bescheid gewusst.", "Me hubiera gustado saberlo antes.", "📢", "Ich hätte gern vorher Bescheid gewusst. Dann wäre ich vorbereitet gewesen.", "Me hubiera gustado saberlo antes. Habría estado preparado."),
    ], [
      cz("Die Musik ist abends zu ___.", "La música está demasiado fuerte de noche.", ["laut", "klein", "kalt", "teuer"], "laut", "Volumen."),
      cz("Könnten Sie bitte etwas ___ sein?", "¿Podría hacer un poco menos de ruido, por favor?", ["leiser", "größer", "schneller", "älter"], "leiser", "Comparativo."),
      cz("Das ___ mich schon länger.", "Eso me molesta desde hace tiempo.", ["stört", "isst", "kauft", "liegt"], "stört", "«stören»."),
      cz("Wir finden bestimmt eine ___.", "Seguro encontramos una solución.", ["Lösung", "Gabel", "Jacke", "Straße"], "Lösung", "Salida."),
      { kind: "build", es: "Quiero aclararlo con calma", answer: "Ich möchte das in Ruhe klären", extra: ["Du", "klärt", "Lärm"] },
      { kind: "write", es: "Pedí con cortesía que hagan menos ruido.", references: ["Könnten Sie bitte etwas leiser sein", "Könnten Sie bitte etwas leiser sein?"] },
      { kind: "dictation", de: "Das stört mich schon länger", es: "Eso me molesta desde hace tiempo" },
      { kind: "speak", de: "Wir finden bestimmt eine Lösung", es: "Seguro encontramos una solución" },
    ], "En la puerta", "Una vecina habla con su vecino", [
      ["f", "Frau Beck", "Guten Abend. Die Musik ist abends zu laut. Das stört mich schon länger.", "Buenas noches. La música está demasiado fuerte de noche. Eso me molesta desde hace tiempo."],
      ["m", "Herr Said", "Oh, das tut mir leid. Ich hätte gern vorher Bescheid gewusst.", "Ay, lo siento. Me hubiera gustado saberlo antes."],
      ["f", "Frau Beck", "Könnten Sie bitte etwas leiser sein? Ich möchte das in Ruhe klären.", "¿Podría hacer un poco menos de ruido, por favor? Quiero aclararlo con calma."],
      ["m", "Herr Said", "Natürlich. Wir finden bestimmt eine Lösung.", "Por supuesto. Seguro encontramos una solución."],
    ], [
      ch("¿Cuál es el problema?", ["La música fuerte", "La basura", "El perro", "La calefacción"], "«zu laut»"),
      ch("¿Cómo reacciona Herr Said?", ["Se disculpa", "Se enoja", "Se ríe", "Se va"], "«tut mir leid»"),
      tf("Frau Beck quiere pelear.", false, "«in Ruhe klären»"),
    ], ["En Alemania hay horarios de descanso: de noche el ruido se pide bajar con cortesía y en persona."], []),
  ], "Sos un/a vecino/a alemán/a amable pero firme. Tratás de usted. Hablás con el usuario de un problema de ruido, escuchás su opinión y buscás una solución.", "Guten Abend! Haben Sie kurz Zeit? Es geht um die Musik.", "¡Buenas noches! ¿Tiene un momento? Es por la música."),

  unit("weiterbildung-b1", "Formación continua", "🎓", "B1", "Informarte e inscribirte en un curso para crecer profesionalmente.", [
    lesson("b1-we-kurs", "Elegir un curso", "Preguntar por costos, fechas y requisitos.", "📚", [
      v("Ich möchte mich weiterbilden.", "Quiero seguir formándome.", "🎓", "Ich möchte mich weiterbilden. Ich suche einen Kurs.", "Quiero seguir formándome. Busco un curso."),
      v("Ich interessiere mich für eine Umschulung.", "Me interesa una reconversión profesional.", "🔄", "Ich interessiere mich für eine Umschulung. Mein Beruf hat keine Zukunft.", "Me interesa una reconversión profesional. Mi oficio no tiene futuro."),
      v("Die Weiterbildung findet abends statt.", "La formación es por las noches.", "🌙", "Die Weiterbildung findet abends statt. So kann ich arbeiten.", "La formación es por las noches. Así puedo trabajar."),
      v("Ich habe schon Berufserfahrung.", "Ya tengo experiencia laboral.", "💼", "Ich habe schon Berufserfahrung. Ich arbeite seit acht Jahren.", "Ya tengo experiencia laboral. Trabajo hace ocho años."),
      v("Was kostet der Kurs insgesamt?", "¿Cuánto cuesta el curso en total?", "💶", "Was kostet der Kurs insgesamt? Gibt es Rabatt?", "¿Cuánto cuesta el curso en total? ¿Hay descuento?"),
      v("Ich muss mich bis Freitag anmelden.", "Tengo que inscribirme para el viernes.", "📝", "Ich muss mich bis Freitag anmelden. Sonst sind die Plätze weg.", "Tengo que inscribirme para el viernes. Si no, se acaban los lugares."),
    ], [
      cz("Ich möchte mich ___.", "Quiero seguir formándome.", ["weiterbilden", "waschen", "setzen", "freuen"], "weiterbilden", "Verbo reflexivo separable."),
      cz("Ich interessiere mich für eine ___.", "Me interesa una reconversión profesional.", ["Umschulung", "Tüte", "Brille", "Decke"], "Umschulung", "Cambiar de oficio."),
      cz("Ich habe schon ___.", "Ya tengo experiencia laboral.", ["Berufserfahrung", "Hunger", "Schnupfen", "Besuch"], "Berufserfahrung", "Años de trabajo."),
      cz("Was kostet der Kurs ___?", "¿Cuánto cuesta el curso en total?", ["insgesamt", "gestern", "leise", "kaum"], "insgesamt", "En total."),
      { kind: "build", es: "Tengo que inscribirme para el viernes", answer: "Ich muss mich bis Freitag anmelden", extra: ["Du", "musst", "Montag"] },
      { kind: "write", es: "Decí que ya tenés experiencia laboral.", references: ["Ich habe schon Berufserfahrung", "Ich habe bereits Berufserfahrung"] },
      { kind: "dictation", de: "Die Weiterbildung findet abends statt", es: "La formación es por las noches" },
      { kind: "speak", de: "Was kostet der Kurs insgesamt", es: "¿Cuánto cuesta el curso en total?" },
    ], "En el instituto", "Un interesado y una asesora", [
      ["m", "Herr Roth", "Guten Tag. Ich möchte mich weiterbilden. Ich habe schon Berufserfahrung.", "Buen día. Quiero seguir formándome. Ya tengo experiencia laboral."],
      ["f", "Frau Lenz", "Sehr gut. Die Weiterbildung findet abends statt.", "Muy bien. La formación es por las noches."],
      ["m", "Herr Roth", "Was kostet der Kurs insgesamt?", "¿Cuánto cuesta el curso en total?"],
      ["f", "Frau Lenz", "Zweitausend Euro. Sie müssen sich bis Freitag anmelden.", "Dos mil euros. Tiene que inscribirse para el viernes."],
    ], [
      ch("¿Cuándo es la formación?", ["De noche", "De mañana", "Los sábados", "Todo el día"], "«abends»"),
      ch("¿Cuánto cuesta en total?", ["Dos mil euros", "Doscientos euros", "Veinte euros", "Es gratis"], "«Zweitausend»"),
      tf("Herr Roth nunca trabajó.", false, "«Berufserfahrung»"),
    ], ["Muchos cursos de formación continua en Alemania son por la noche para poder trabajar durante el día."], []),
  ], "Sos un/a asesor/a de formación profesional alemán/a. Tratás de usted. Preguntás al usuario qué quiere estudiar, cuánta experiencia tiene y le explicás costos y plazos.", "Guten Tag! Wie kann ich Ihnen bei der Weiterbildung helfen?", "¡Buen día! ¿Cómo puedo ayudarle con la formación?"),

  unit("wohlbefinden-b1", "Equilibrio y salud", "🧘", "B1", "Hablar de estrés, sueño y hábitos para sentirte mejor.", [
    lesson("b1-wo-balance", "Cuidarse", "Contar cómo estás y qué hacés para mejorar.", "🌿", [
      v("Ich bin in letzter Zeit gestresst.", "Últimamente estoy estresado.", "😓", "Ich bin in letzter Zeit gestresst. Die Arbeit ist viel.", "Últimamente estoy estresado. Hay mucho trabajo."),
      v("Ich schlafe in letzter Zeit schlecht.", "Últimamente duermo mal.", "😴", "Ich schlafe in letzter Zeit schlecht. Ich wache oft auf.", "Últimamente duermo mal. Me despierto seguido."),
      v("Ich brauche mehr Ausgleich.", "Necesito más equilibrio.", "⚖️", "Ich brauche mehr Ausgleich. Sport hilft mir beim Abschalten.", "Necesito más equilibrio. El deporte me ayuda a desconectar."),
      v("Ich nehme mir bewusst Zeit für mich.", "Me tomo conscientemente tiempo para mí.", "⏳", "Ich nehme mir bewusst Zeit für mich. Das tut mir gut.", "Me tomo conscientemente tiempo para mí. Me hace bien."),
      v("Ich gehe jeden Morgen schwimmen.", "Todas las mañanas voy a nadar.", "🏊", "Ich gehe jeden Morgen schwimmen. Danach bin ich wach.", "Todas las mañanas voy a nadar. Después estoy despierto."),
      v("Ich versuche, mich gesund zu ernähren.", "Intento alimentarme sano.", "🥗", "Ich versuche, mich gesund zu ernähren. Ich esse viel Gemüse.", "Intento alimentarme sano. Como mucha verdura."),
    ], [
      cz("Ich bin in letzter Zeit ___.", "Últimamente estoy estresado.", ["gestresst", "gelaufen", "gegessen", "gekauft"], "gestresst", "Estrés."),
      cz("Ich schlafe in letzter Zeit ___.", "Últimamente duermo mal.", ["schlecht", "laut", "groß", "blau"], "schlecht", "Sueño."),
      cz("Ich brauche mehr ___.", "Necesito más equilibrio.", ["Ausgleich", "Schrank", "Teller", "Wetter"], "Ausgleich", "Equilibrio."),
      cz("Ich versuche, mich gesund zu ___.", "Intento alimentarme sano.", ["ernähren", "waschen", "bauen", "fahren"], "ernähren", "Comer bien."),
      { kind: "build", es: "Todas las mañanas voy a nadar", answer: "Ich gehe jeden Morgen schwimmen", extra: ["Du", "gehst", "Abend"] },
      { kind: "write", es: "Decí que últimamente dormís mal.", references: ["Ich schlafe in letzter Zeit schlecht", "Ich schlafe in letzter Zeit nicht gut"] },
      { kind: "dictation", de: "Ich nehme mir bewusst Zeit für mich", es: "Me tomo conscientemente tiempo para mí" },
      { kind: "speak", de: "Ich bin in letzter Zeit gestresst", es: "Últimamente estoy estresado" },
    ], "En un café", "Dos amigos hablan de cómo están", [
      ["f", "Eva", "Du siehst müde aus. Was ist los?", "Te ves cansado. ¿Qué pasa?"],
      ["m", "Jan", "Ich bin in letzter Zeit gestresst. Ich schlafe schlecht.", "Últimamente estoy estresado. Duermo mal."],
      ["f", "Eva", "Du brauchst mehr Ausgleich. Ich gehe jeden Morgen schwimmen.", "Necesitás más equilibrio. Yo voy a nadar todas las mañanas."],
      ["m", "Jan", "Gute Idee. Ich nehme mir bewusst Zeit für mich.", "Buena idea. Me voy a tomar conscientemente tiempo para mí."],
    ], [
      ch("¿Cómo está Jan?", ["Estresado", "Contento", "Enfermo", "Aburrido"], "«gestresst»"),
      ch("¿Qué hace Eva por las mañanas?", ["Nada", "Corre", "Baila", "Lee"], "«schwimmen»"),
      tf("Jan duerme bien.", false, "«schlafe schlecht»"),
    ], ["En Alemania se habla mucho de «Ausgleich»: una actividad que compensa el trabajo."], []),
  ], "Sos un/a amigo/a alemán/a atento/a. Tuteás (du). Le preguntás al usuario cómo anda de estrés y sueño y le proponés hábitos concretos.", "Hallo! Wie geht es dir in letzter Zeit?", "¡Hola! ¿Cómo andás últimamente?"),

  unit("fahrgast-b1", "Derechos del pasajero", "🚆", "B1", "Reclamar por demoras y pedir un reintegro.", [
    lesson("b1-fa-recht", "Reclamar una demora", "Pedir compensación con argumentos claros.", "📄", [
      v("Der Flug hatte zwei Stunden Verspätung.", "El vuelo tuvo dos horas de demora.", "✈️", "Der Flug hatte zwei Stunden Verspätung. Ich habe den Termin verpasst.", "El vuelo tuvo dos horas de demora. Perdí la cita."),
      v("Ich habe den Anschluss verpasst.", "Perdí la conexión.", "🏃", "Ich habe den Anschluss verpasst. Der Zug war schon weg.", "Perdí la conexión. El tren ya se había ido."),
      v("Ich möchte eine Entschädigung.", "Quiero una compensación.", "💶", "Ich möchte eine Entschädigung. Die Verspätung war zu lang.", "Quiero una compensación. La demora fue demasiado larga."),
      v("Ich möchte mein Geld zurück.", "Quiero que me devuelvan mi dinero.", "↩️", "Ich möchte mein Geld zurück. Die Fahrt war nutzlos.", "Quiero que me devuelvan mi dinero. El viaje fue inútil."),
      v("Wir stehen im Stau.", "Estamos en un embotellamiento.", "🚗", "Wir stehen im Stau. Wir kommen später an.", "Estamos en un embotellamiento. Llegamos más tarde."),
      v("Ich muss umsteigen.", "Tengo que hacer trasbordo.", "🔁", "Ich muss umsteigen. Der Bahnsteig wechselt.", "Tengo que hacer trasbordo. El andén cambia."),
    ], [
      cz("Der Flug hatte zwei Stunden ___.", "El vuelo tuvo dos horas de demora.", ["Verspätung", "Hunger", "Tasche", "Farbe"], "Verspätung", "Demora."),
      cz("Ich habe den ___ verpasst.", "Perdí la conexión.", ["Anschluss", "Schrank", "Kuchen", "Mantel"], "Anschluss", "Conexión."),
      cz("Ich möchte eine ___.", "Quiero una compensación.", ["Entschädigung", "Tomate", "Brille", "Wolke"], "Entschädigung", "Indemnización."),
      cz("Wir stehen im ___.", "Estamos en un embotellamiento.", ["Stau", "Zug", "Keller", "Bett"], "Stau", "Tráfico."),
      { kind: "build", es: "Quiero que me devuelvan mi dinero", answer: "Ich möchte mein Geld zurück", extra: ["Du", "möchtest", "Karte"] },
      { kind: "write", es: "Decí que perdiste la conexión.", references: ["Ich habe den Anschluss verpasst", "Ich habe meinen Anschluss verpasst"] },
      { kind: "dictation", de: "Ich muss umsteigen", es: "Tengo que hacer trasbordo" },
      { kind: "speak", de: "Ich möchte eine Entschädigung", es: "Quiero una compensación" },
    ], "En el mostrador", "Un pasajero reclama", [
      ["m", "Herr Said", "Guten Tag. Der Flug hatte zwei Stunden Verspätung. Ich habe den Anschluss verpasst.", "Buen día. El vuelo tuvo dos horas de demora. Perdí la conexión."],
      ["f", "Frau Dietz", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
      ["m", "Herr Said", "Ich möchte eine Entschädigung. Das war nicht meine Schuld.", "Quiero una compensación. No fue mi culpa."],
      ["f", "Frau Dietz", "Füllen Sie bitte dieses Formular aus.", "Complete este formulario, por favor."],
    ], [
      ch("¿Cuánto fue la demora?", ["Dos horas", "Diez minutos", "Un día", "Cinco horas"], "«zwei Stunden»"),
      ch("¿Qué pide Herr Said?", ["Una compensación", "Un café", "Otro vuelo gratis", "Una disculpa"], "«Entschädigung»"),
      tf("La empleada no lo escucha.", false, "«Das tut mir leid»"),
    ], ["En Europa un pasajero puede reclamar compensación por demoras largas y por perder una conexión."], []),
  ], "Sos un/a empleado/a de atención al pasajero alemán/a. Tratás de usted. Escuchás el reclamo del usuario por una demora y le explicás cómo pedir compensación.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),
];

const R: Record<string, Lesson> = {
  "nachbarn-b1": reading("Der Streit um die Musik", "Leer sobre un conflicto de ruido.", [], [], "Ein Gespräch an der Tür",
    ["Frau Beck wohnt im dritten Stock. Ihr Nachbar Herr Said hört abends laute Musik. Das stört sie schon länger. Sie will aber keinen Streit. Deshalb klingelt sie bei ihm und sagt: Ich möchte das in Ruhe klären.", "Herr Said ist überrascht. Er hätte gern vorher Bescheid gewusst. Frau Beck fragt: Könnten Sie bitte etwas leiser sein? Er sagt: Natürlich. Beide finden bestimmt eine Lösung. Am Ende lachen sie zusammen."],
    ["La señora Beck vive en el tercer piso. Su vecino, el señor Said, escucha música fuerte de noche. Eso la molesta desde hace tiempo. Pero no quiere una pelea. Por eso toca el timbre y dice: quiero aclararlo con calma.", "El señor Said se sorprende. Le hubiera gustado saberlo antes. La señora Beck pregunta: ¿podría hacer un poco menos de ruido, por favor? Él dice: por supuesto. Seguro los dos encuentran una solución. Al final se ríen juntos."],
    [{ type: "choice", q: "¿Dónde vive Frau Beck?", options: ["En el tercer piso", "En la planta baja", "En el sótano", "En otra ciudad"], answer: "En el tercer piso", why: "«im dritten Stock»" },
     { type: "choice", q: "¿Qué le molesta?", options: ["La música fuerte", "El perro", "La basura", "El auto"], answer: "La música fuerte", why: "«laute Musik»" },
     { type: "choice", q: "¿Cómo termina la conversación?", options: ["Se ríen juntos", "Se pelean", "Llaman a la policía", "Se mudan"], answer: "Se ríen juntos", why: "«Am Ende lachen sie zusammen»" },
     { type: "tf", q: "Frau Beck quiere una pelea.", answer: false, why: "«keinen Streit»" },
     { type: "tf", q: "Herr Said se sorprende.", answer: true, why: "«überrascht»" },
     { type: "tf", q: "Herr Said se niega a cambiar.", answer: false, why: "«Natürlich»" }]),
  "weiterbildung-b1": reading("Eine neue Chance", "Leer sobre formación y reconversión.", [], [], "Abends lernen",
    ["Herr Roth arbeitet seit acht Jahren in einer Fabrik. Er hat schon viel Berufserfahrung, aber sein Beruf hat keine Zukunft. Deshalb interessiert er sich für eine Umschulung. Er möchte sich weiterbilden.", "Die Weiterbildung findet abends statt. So kann er tagsüber weiterarbeiten. Der Kurs kostet insgesamt zweitausend Euro. Herr Roth muss sich bis Freitag anmelden. Er füllt sofort das Formular aus."],
    ["El señor Roth trabaja hace ocho años en una fábrica. Ya tiene mucha experiencia laboral, pero su oficio no tiene futuro. Por eso le interesa una reconversión profesional. Quiere seguir formándose.", "La formación es por las noches. Así puede seguir trabajando de día. El curso cuesta dos mil euros en total. El señor Roth tiene que inscribirse para el viernes. Completa el formulario enseguida."],
    [{ type: "choice", q: "¿Dónde trabaja Herr Roth?", options: ["En una fábrica", "En una escuela", "En un banco", "En un hospital"], answer: "En una fábrica", why: "«Fabrik»" },
     { type: "choice", q: "¿Cuándo es la formación?", options: ["De noche", "De mañana", "Los domingos", "En vacaciones"], answer: "De noche", why: "«abends»" },
     { type: "choice", q: "¿Hasta cuándo debe inscribirse?", options: ["Hasta el viernes", "Hasta el lunes", "Hasta mañana", "Hasta fin de año"], answer: "Hasta el viernes", why: "«bis Freitag»" },
     { type: "tf", q: "Su oficio tiene mucho futuro.", answer: false, why: "«keine Zukunft»" },
     { type: "tf", q: "El curso cuesta dos mil euros.", answer: true, why: "«zweitausend Euro»" },
     { type: "tf", q: "Herr Roth deja de trabajar.", answer: false, why: "«So kann er tagsüber weiterarbeiten»" }]),
  "wohlbefinden-b1": reading("Mehr Ausgleich", "Leer sobre estrés y hábitos sanos.", [], [], "Ein Gespräch im Café",
    ["Jan ist in letzter Zeit gestresst. Er schläft schlecht und wacht nachts oft auf. Seine Freundin Eva sieht, dass er müde ist. Sie sagt: Du brauchst mehr Ausgleich.", "Eva geht jeden Morgen schwimmen. Das hilft ihr beim Abschalten. Sie versucht, sich gesund zu ernähren. Jan will sich jetzt auch bewusst Zeit für sich nehmen. Er beginnt am Wochenende."],
    ["Jan está estresado últimamente. Duerme mal y se despierta seguido de noche. Su amiga Eva ve que está cansado. Ella dice: necesitás más equilibrio.", "Eva va a nadar todas las mañanas. Eso la ayuda a desconectar. Intenta alimentarse sano. Jan quiere ahora también tomarse tiempo para sí a propósito. Empieza el fin de semana."],
    [{ type: "choice", q: "¿Cómo duerme Jan?", options: ["Mal", "Bien", "Demasiado", "Nunca"], answer: "Mal", why: "«schläft schlecht»" },
     { type: "choice", q: "¿Qué hace Eva por las mañanas?", options: ["Nada", "Corre", "Baila", "Lee"], answer: "Nada", why: "«schwimmen»" },
     { type: "choice", q: "¿Cuándo empieza Jan?", options: ["El fin de semana", "Hoy", "Mañana", "El año próximo"], answer: "El fin de semana", why: "«am Wochenende»" },
     { type: "tf", q: "Jan está relajado.", answer: false, why: "«gestresst»" },
     { type: "tf", q: "Eva intenta comer sano.", answer: true, why: "«gesund zu ernähren»" },
     { type: "tf", q: "Nadar la ayuda a desconectar.", answer: true, why: "«Abschalten»" }]),
  "fahrgast-b1": reading("Zwei Stunden zu spät", "Leer sobre un reclamo por demora.", [], [], "Am Schalter",
    ["Herr Said fliegt nach Hamburg. Der Flug hat zwei Stunden Verspätung. Deshalb verpasst er den Anschluss und muss umsteigen. Er kommt zu spät zu seinem Termin.", "Am Schalter sagt er: Ich möchte eine Entschädigung. Die Mitarbeiterin sagt: Das tut mir leid. Füllen Sie bitte dieses Formular aus. Herr Said hofft, dass er sein Geld zurückbekommt."],
    ["El señor Said vuela a Hamburgo. El vuelo tiene dos horas de demora. Por eso pierde la conexión y tiene que hacer trasbordo. Llega tarde a su cita.", "En el mostrador dice: quiero una compensación. La empleada dice: lo siento. Complete este formulario, por favor. El señor Said espera que le devuelvan su dinero."],
    [{ type: "choice", q: "¿Adónde vuela Herr Said?", options: ["A Hamburgo", "A Berlín", "A Viena", "A Madrid"], answer: "A Hamburgo", why: "«nach Hamburg»" },
     { type: "choice", q: "¿Cuánto fue la demora?", options: ["Dos horas", "Una hora", "Un día", "Diez minutos"], answer: "Dos horas", why: "«zwei Stunden»" },
     { type: "choice", q: "¿Qué debe completar?", options: ["Un formulario", "Una carta", "Un contrato", "Una lista"], answer: "Un formulario", why: "«Formular»" },
     { type: "tf", q: "Llega a tiempo a su cita.", answer: false, why: "«zu spät»" },
     { type: "tf", q: "Pide una compensación.", answer: true, why: "«Entschädigung»" },
     { type: "tf", q: "La empleada lo ignora.", answer: false, why: "«Das tut mir leid»" }]),
};

const P: Record<string, Lesson> = {
  "nachbarn-b1": practice("vecinos", "Repasar el trato entre vecinos con situaciones nuevas.", [
    pcz("Die Musik ist nachts zu ___.", "La música está demasiado fuerte de noche.", ["laut", "klein", "kalt", "teuer"], "laut", "Volumen."),
    pcz("Das ___ mich schon länger.", "Eso me molesta desde hace tiempo.", ["stört", "isst", "kauft", "liegt"], "stört", "«stören»."),
    pcz("Wir finden bestimmt eine ___.", "Seguro encontramos una solución.", ["Lösung", "Gabel", "Jacke", "Straße"], "Lösung", "Salida."),
    qz("¿Qué significa «leiser»?", ["más bajo", "más caro", "más grande", "más lento"], "más bajo", "Menos volumen."),
    { kind: "build", es: "Me hubiera gustado saberlo antes", answer: "Ich hätte gern vorher Bescheid gewusst", extra: ["Du", "hättest", "danach"] },
    { kind: "write", es: "Pedí que aclaren el problema con calma.", references: ["Ich möchte das in Ruhe klären", "Lassen Sie uns das in Ruhe klären"] },
    { kind: "dictation", de: "Könnten Sie bitte etwas leiser sein", es: "¿Podría hacer un poco menos de ruido, por favor?" },
    { kind: "speak", de: "Das stört mich schon länger", es: "Eso me molesta desde hace tiempo" },
  ], "En la escalera", "Dos vecinos conversan", [
    ["m", "Herr Roth", "Entschuldigung, ich muss etwas sagen. Die Musik ist nachts zu laut.", "Disculpe, tengo que decirle algo. La música está demasiado fuerte de noche."],
    ["f", "Frau Beck", "Oh, das wusste ich nicht. Es tut mir leid.", "Ay, no lo sabía. Lo siento."],
    ["m", "Herr Roth", "Das stört mich schon länger. Könnten Sie etwas leiser sein?", "Eso me molesta desde hace tiempo. ¿Podría hacer un poco menos de ruido?"],
    ["f", "Frau Beck", "Natürlich. Wir finden bestimmt eine Lösung.", "Por supuesto. Seguro encontramos una solución."],
  ], [
    ch("¿Cuál es el problema?", ["La música fuerte", "El perro", "La basura", "El auto"], "«zu laut»"),
    ch("¿Cómo reacciona Frau Beck?", ["Se disculpa", "Se enoja", "Se ríe", "Se va"], "«tut mir leid»"),
    tf("Frau Beck sabía del problema.", false, "«wusste ich nicht»"),
  ]),
  "weiterbildung-b1": practice("formacion", "Repasar formación continua con situaciones nuevas.", [
    pcz("Ich möchte mich ___.", "Quiero seguir formándome.", ["weiterbilden", "waschen", "setzen", "freuen"], "weiterbilden", "Seguir estudiando."),
    pcz("Der Kurs findet am ___ statt.", "El curso es por la noche.", ["Abend", "Tisch", "Haus", "Bahnhof"], "Abend", "Horario."),
    pcz("Ich habe viel ___.", "Tengo mucha experiencia laboral.", ["Berufserfahrung", "Hunger", "Schnupfen", "Besuch"], "Berufserfahrung", "Años de trabajo."),
    qz("¿Qué significa «Umschulung»?", ["reconversión profesional", "vacaciones", "jubilación", "ascenso"], "reconversión profesional", "Cambio de oficio."),
    { kind: "build", es: "¿Cuánto cuesta el curso en total?", answer: "Was kostet der Kurs insgesamt", extra: ["Wer", "kosten", "Jahr"] },
    { kind: "write", es: "Decí que tenés que inscribirte para el viernes.", references: ["Ich muss mich bis Freitag anmelden", "Ich muss mich bis Freitag anmelden."] },
    { kind: "dictation", de: "Ich interessiere mich für eine Umschulung", es: "Me interesa una reconversión profesional" },
    { kind: "speak", de: "Ich möchte mich weiterbilden", es: "Quiero seguir formándome" },
  ], "En la consulta", "Una asesora y un cliente", [
    ["f", "Frau Lenz", "Guten Tag. Sie möchten sich weiterbilden?", "Buen día. ¿Quiere seguir formándose?"],
    ["m", "Herr Said", "Ja. Ich habe viel Berufserfahrung, aber ich interessiere mich für eine Umschulung.", "Sí. Tengo mucha experiencia laboral, pero me interesa una reconversión profesional."],
    ["f", "Frau Lenz", "Der Kurs findet am Abend statt. Er kostet tausend Euro.", "El curso es por la noche. Cuesta mil euros."],
    ["m", "Herr Said", "Gut. Ich muss mich bis Freitag anmelden, oder?", "Bien. Tengo que inscribirme para el viernes, ¿no?"],
  ], [
    ch("¿Cuándo es el curso?", ["De noche", "De mañana", "Los sábados", "Todo el día"], "«am Abend»"),
    ch("¿Cuánto cuesta?", ["Mil euros", "Cien euros", "Diez euros", "Es gratis"], "«tausend Euro»"),
    tf("Herr Said no tiene experiencia.", false, "«viel Berufserfahrung»"),
  ]),
  "wohlbefinden-b1": practice("bienestar", "Repasar bienestar con situaciones nuevas.", [
    pcz("Ich bin in letzter Zeit ___.", "Últimamente estoy estresada.", ["gestresst", "gelaufen", "gegessen", "gekauft"], "gestresst", "Estrés."),
    pcz("Ich brauche mehr ___.", "Necesito más equilibrio.", ["Ausgleich", "Schrank", "Teller", "Wetter"], "Ausgleich", "Equilibrio."),
    pcz("Ich versuche, gesund zu ___.", "Intento comer sano.", ["essen", "sehen", "fahren", "bauen"], "essen", "Alimentación."),
    qz("¿Qué significa «abschalten»?", ["desconectar", "encender", "romper", "viajar"], "desconectar", "Relajarse."),
    { kind: "build", es: "Me tomo conscientemente tiempo para mí", answer: "Ich nehme mir bewusst Zeit für mich", extra: ["Du", "nimmst", "Geld"] },
    { kind: "write", es: "Decí que últimamente dormís mal.", references: ["Ich schlafe in letzter Zeit schlecht", "Ich schlafe in letzter Zeit nicht gut"] },
    { kind: "dictation", de: "Ich gehe jeden Morgen schwimmen", es: "Todas las mañanas voy a nadar" },
    { kind: "speak", de: "Ich brauche mehr Ausgleich", es: "Necesito más equilibrio" },
  ], "En la oficina", "Dos colegas conversan", [
    ["f", "Lea", "Ich bin in letzter Zeit gestresst. Ich brauche mehr Ausgleich.", "Últimamente estoy estresada. Necesito más equilibrio."],
    ["m", "Tom", "Ich gehe jeden Morgen schwimmen. Das hilft mir beim Abschalten.", "Yo voy a nadar todas las mañanas. Eso me ayuda a desconectar."],
    ["f", "Lea", "Ich versuche, mich gesund zu ernähren, aber ich schlafe schlecht.", "Intento alimentarme sano, pero duermo mal."],
    ["m", "Tom", "Nimm dir bewusst Zeit für dich.", "Tomate conscientemente tiempo para vos."],
  ], [
    ch("¿Cómo está Lea?", ["Estresada", "Contenta", "Enferma", "Aburrida"], "«gestresst»"),
    ch("¿Qué hace Tom por las mañanas?", ["Nada", "Corre", "Baila", "Lee"], "«schwimmen»"),
    tf("Lea duerme bien.", false, "«schlafe schlecht»"),
  ]),
  "fahrgast-b1": practice("pasajeros", "Repasar reclamos de viaje con situaciones nuevas.", [
    pcz("Der Zug hatte eine Stunde ___.", "El tren tuvo una hora de demora.", ["Verspätung", "Hunger", "Tasche", "Farbe"], "Verspätung", "Demora."),
    pcz("Ich möchte eine ___.", "Quiero una compensación.", ["Entschädigung", "Tomate", "Brille", "Wolke"], "Entschädigung", "Indemnización."),
    pcz("Wir stehen im ___.", "Estamos en un embotellamiento.", ["Stau", "Zug", "Keller", "Bett"], "Stau", "Tráfico."),
    qz("¿Qué significa «umsteigen»?", ["hacer trasbordo", "bajar", "subir", "esperar"], "hacer trasbordo", "Cambiar de transporte."),
    { kind: "build", es: "Perdí la conexión", answer: "Ich habe den Anschluss verpasst", extra: ["Du", "hast", "Zug"] },
    { kind: "write", es: "Decí que querés tu dinero de vuelta.", references: ["Ich möchte mein Geld zurück", "Ich will mein Geld zurück"] },
    { kind: "dictation", de: "Ich muss umsteigen", es: "Tengo que hacer trasbordo" },
    { kind: "speak", de: "Der Flug hatte zwei Stunden Verspätung", es: "El vuelo tuvo dos horas de demora" },
  ], "En la estación", "Una pasajera y un empleado", [
    ["f", "Frau Aydin", "Der Zug hatte eine Stunde Verspätung. Ich habe den Anschluss verpasst.", "El tren tuvo una hora de demora. Perdí la conexión."],
    ["m", "Herr Neumann", "Das tut mir leid. Sie müssen in Köln umsteigen.", "Lo siento. Tiene que hacer trasbordo en Colonia."],
    ["f", "Frau Aydin", "Ich möchte eine Entschädigung. Das war nicht meine Schuld.", "Quiero una compensación. No fue mi culpa."],
    ["m", "Herr Neumann", "Das ist möglich. Hier ist das Formular.", "Es posible. Aquí está el formulario."],
  ], [
    ch("¿Cuánto fue la demora?", ["Una hora", "Diez minutos", "Un día", "Cinco horas"], "«eine Stunde»"),
    ch("¿Dónde debe hacer trasbordo?", ["En Colonia", "En Berlín", "En Viena", "En Zúrich"], "«in Köln»"),
    tf("La compensación es imposible.", false, "«Das ist möglich»"),
  ]),
};

const L: Record<string, Lesson> = {
  "nachbarn-b1": listening("una conversación larga con un vecino", "Seguir una charla larga para resolver un conflicto de ruido.", "En el pasillo", "Dos vecinos buscan un acuerdo", [
    ["f", "Frau Beck", "Guten Abend, Herr Said. Haben Sie kurz Zeit?", "Buenas noches, señor Said. ¿Tiene un momento?"],
    ["m", "Herr Said", "Ja, natürlich. Worum geht es?", "Sí, por supuesto. ¿De qué se trata?"],
    ["f", "Frau Beck", "Die Musik ist abends zu laut. Das stört mich schon länger.", "La música está demasiado fuerte de noche. Eso me molesta desde hace tiempo."],
    ["m", "Herr Said", "Oh, das wusste ich nicht. Ich hätte gern vorher Bescheid gewusst.", "Ay, no lo sabía. Me hubiera gustado saberlo antes."],
    ["f", "Frau Beck", "Ich möchte das in Ruhe klären. Ich will keinen Streit.", "Quiero aclararlo con calma. No quiero una pelea."],
    ["m", "Herr Said", "Das verstehe ich. Wann ist es besonders laut?", "Lo entiendo. ¿Cuándo es especialmente fuerte?"],
    ["f", "Frau Beck", "Nach zehn Uhr. Dann möchte ich schlafen.", "Después de las diez. Entonces quiero dormir."],
    ["m", "Herr Said", "Ich höre ab zehn Uhr mit Kopfhörern.", "Desde las diez escucho con auriculares."],
    ["f", "Frau Beck", "Das wäre sehr nett. Könnten Sie bitte etwas leiser sein?", "Eso sería muy amable. ¿Podría hacer un poco menos de ruido, por favor?"],
    ["m", "Herr Said", "Natürlich. Wir finden bestimmt eine Lösung.", "Por supuesto. Seguro encontramos una solución."],
    ["f", "Frau Beck", "Vielen Dank für Ihr Verständnis.", "Muchas gracias por su comprensión."],
    ["m", "Herr Said", "Gern geschehen. Gute Nacht!", "De nada. ¡Buenas noches!"],
  ], [
    ch("¿Qué le molesta a Frau Beck?", ["La música fuerte", "El perro", "La basura", "El auto"], "«zu laut»"),
    ch("¿Desde qué hora molesta más?", ["Desde las diez", "Desde las seis", "Desde mediodía", "Desde las ocho"], "«Nach zehn Uhr»"),
    ch("¿Qué propone Herr Said?", ["Usar auriculares", "Mudarse", "Apagar todo", "Nada"], "«mit Kopfhörern»"),
    ch("¿Cómo termina la charla?", ["Con amabilidad", "Con una pelea", "Con una denuncia", "Sin acuerdo"], "«Gern geschehen»"),
    tf("Herr Said conocía el problema.", false, "«wusste ich nicht»"),
    tf("Frau Beck quiere pelear.", false, "«keinen Streit»"),
  ]),
  "weiterbildung-b1": listening("una consulta larga de formación", "Seguir una consulta larga sobre un curso.", "En el instituto de formación", "Un interesado y una asesora", [
    ["f", "Frau Lenz", "Guten Tag, Herr Roth. Was kann ich für Sie tun?", "Buen día, señor Roth. ¿Qué puedo hacer por usted?"],
    ["m", "Herr Roth", "Ich möchte mich weiterbilden.", "Quiero seguir formándome."],
    ["f", "Frau Lenz", "Haben Sie schon Berufserfahrung?", "¿Ya tiene experiencia laboral?"],
    ["m", "Herr Roth", "Ja, seit acht Jahren in einer Fabrik.", "Sí, desde hace ocho años en una fábrica."],
    ["f", "Frau Lenz", "Und was interessiert Sie?", "¿Y qué le interesa?"],
    ["m", "Herr Roth", "Ich interessiere mich für eine Umschulung.", "Me interesa una reconversión profesional."],
    ["f", "Frau Lenz", "Dann empfehle ich diesen Kurs. Er findet abends statt.", "Entonces le recomiendo este curso. Es por las noches."],
    ["m", "Herr Roth", "Das passt gut. Was kostet er insgesamt?", "Eso viene bien. ¿Cuánto cuesta en total?"],
    ["f", "Frau Lenz", "Zweitausend Euro. Manchmal zahlt der Arbeitgeber einen Teil.", "Dos mil euros. A veces el empleador paga una parte."],
    ["m", "Herr Roth", "Das frage ich meinen Chef. Bis wann muss ich mich anmelden?", "Se lo pregunto a mi jefe. ¿Hasta cuándo tengo que inscribirme?"],
    ["f", "Frau Lenz", "Bis Freitag. Danach sind die Plätze weg.", "Hasta el viernes. Después se acaban los lugares."],
    ["m", "Herr Roth", "Dann entscheide ich mich schnell. Danke!", "Entonces decido rápido. ¡Gracias!"],
  ], [
    ch("¿Cuánto tiempo trabaja Herr Roth en la fábrica?", ["Ocho años", "Dos años", "Un mes", "Veinte años"], "«seit acht Jahren»"),
    ch("¿Qué le interesa?", ["Una reconversión profesional", "Unas vacaciones", "Un ascenso", "Un seguro"], "«Umschulung»"),
    ch("¿Cuánto cuesta el curso?", ["Dos mil euros", "Doscientos euros", "Veinte euros", "Es gratis"], "«Zweitausend»"),
    ch("¿Qué hará Herr Roth con el costo?", ["Preguntará a su jefe", "Lo pagará hoy", "Lo rechaza", "Nada"], "«meinen Chef»"),
    tf("El curso es por la mañana.", false, "«abends»"),
    tf("Quedan lugares después del viernes.", false, "«Plätze weg»"),
  ]),
  "wohlbefinden-b1": listening("una charla larga sobre bienestar", "Seguir una charla larga sobre estrés y hábitos.", "En un parque", "Dos amigos caminan", [
    ["f", "Eva", "Jan, du siehst müde aus. Was ist los?", "Jan, te ves cansado. ¿Qué pasa?"],
    ["m", "Jan", "Ich bin in letzter Zeit gestresst.", "Últimamente estoy estresado."],
    ["f", "Eva", "Schläfst du gut?", "¿Dormís bien?"],
    ["m", "Jan", "Nein, ich schlafe schlecht und wache oft auf.", "No, duermo mal y me despierto seguido."],
    ["f", "Eva", "Du brauchst mehr Ausgleich.", "Necesitás más equilibrio."],
    ["m", "Jan", "Was machst du dafür?", "¿Qué hacés vos para eso?"],
    ["f", "Eva", "Ich gehe jeden Morgen schwimmen. Das hilft mir beim Abschalten.", "Yo voy a nadar todas las mañanas. Eso me ayuda a desconectar."],
    ["m", "Jan", "Und wie ernährst du dich?", "¿Y cómo te alimentás?"],
    ["f", "Eva", "Ich versuche, mich gesund zu ernähren. Viel Gemüse, wenig Zucker.", "Intento alimentarme sano. Mucha verdura, poca azúcar."],
    ["m", "Jan", "Ich sollte mir bewusst Zeit für mich nehmen.", "Debería tomarme conscientemente tiempo para mí."],
    ["f", "Eva", "Genau. Fang am Wochenende an.", "Exacto. Empezá el fin de semana."],
    ["m", "Jan", "Gute Idee. Kommst du mit schwimmen?", "Buena idea. ¿Venís a nadar conmigo?"],
  ], [
    ch("¿Cómo está Jan?", ["Estresado", "Contento", "Enfermo", "Aburrido"], "«gestresst»"),
    ch("¿Qué hace Eva por las mañanas?", ["Nada", "Corre", "Baila", "Lee"], "«schwimmen»"),
    ch("¿Cuándo debe empezar Jan?", ["El fin de semana", "Hoy", "Mañana", "El año próximo"], "«am Wochenende»"),
    ch("¿Qué come Eva?", ["Mucha verdura", "Solo carne", "Solo pan", "Nada"], "«viel Gemüse»"),
    tf("Jan duerme bien.", false, "«schlafe schlecht»"),
    tf("Jan invita a Eva a nadar.", true, "«Kommst du mit schwimmen»"),
  ]),
  "fahrgast-b1": listening("un reclamo largo en el aeropuerto", "Seguir un reclamo largo por una demora.", "En el aeropuerto", "Un pasajero y una empleada", [
    ["m", "Herr Said", "Guten Tag. Ich habe ein Problem mit meinem Flug.", "Buen día. Tengo un problema con mi vuelo."],
    ["f", "Frau Dietz", "Guten Tag. Was ist passiert?", "Buen día. ¿Qué pasó?"],
    ["m", "Herr Said", "Der Flug hatte zwei Stunden Verspätung.", "El vuelo tuvo dos horas de demora."],
    ["f", "Frau Dietz", "Das tut mir sehr leid. Wann sind Sie angekommen?", "Lo siento mucho. ¿Cuándo llegó?"],
    ["m", "Herr Said", "Um zwölf Uhr. Ich habe den Anschluss verpasst.", "A las doce. Perdí la conexión."],
    ["f", "Frau Dietz", "Mussten Sie umsteigen?", "¿Tuvo que hacer trasbordo?"],
    ["m", "Herr Said", "Ja, und ich kam zu spät zu meinem Termin.", "Sí, y llegué tarde a mi cita."],
    ["f", "Frau Dietz", "Was möchten Sie jetzt?", "¿Qué desea ahora?"],
    ["m", "Herr Said", "Ich möchte eine Entschädigung.", "Quiero una compensación."],
    ["f", "Frau Dietz", "Das ist möglich. Füllen Sie bitte dieses Formular aus.", "Es posible. Complete este formulario, por favor."],
    ["m", "Herr Said", "Wie lange dauert es?", "¿Cuánto tarda?"],
    ["f", "Frau Dietz", "Ungefähr vier Wochen. Wir schicken Ihnen eine E-Mail.", "Aproximadamente cuatro semanas. Le enviamos un correo."],
  ], [
    ch("¿Cuánto fue la demora?", ["Dos horas", "Diez minutos", "Un día", "Cinco horas"], "«zwei Stunden»"),
    ch("¿Qué perdió Herr Said?", ["La conexión", "La maleta", "El pasaporte", "El hotel"], "«Anschluss»"),
    ch("¿Qué debe completar?", ["Un formulario", "Una carta", "Un contrato", "Una lista"], "«Formular»"),
    ch("¿Cuánto tarda el trámite?", ["Cuatro semanas", "Un día", "Una hora", "Un año"], "«vier Wochen»"),
    tf("Llegó a tiempo a su cita.", false, "«zu spät»"),
    tf("La empleada le niega ayuda.", false, "«Das ist möglich»"),
  ]),
};

const T: Record<string, Lesson> = {
  "nachbarn-b1": thema("palabras de convivencia", "🏠", "Sumar palabras de convivencia en el edificio.", ["Estas palabras aparecen en conflictos entre vecinos."], ["Vecinos."], [
    w("die Ruhestörung", "la perturbación del descanso", "🔕", "Die Ruhestörung beginnt nach zweiundzwanzig Uhr.", "La perturbación del descanso empieza después de las veintidós."),
    w("die Hausgemeinschaft", "la comunidad del edificio", "🏢", "Die Hausgemeinschaft kennt das Problem.", "La comunidad del edificio conoce el problema."),
    w("die Nachtruhe", "el horario de silencio", "🌙", "Die Nachtruhe gilt für alle Mieter.", "El horario de silencio rige para todos los inquilinos."),
  ], [
    cz("Die ___ kennt das Problem.", "La comunidad del edificio conoce el problema.", ["Hausgemeinschaft", "Nachtruhe", "Ruhestörung", "Gabel"], "Hausgemeinschaft", "Los vecinos."),
    cz("Die ___ gilt für alle Mieter.", "El horario de silencio rige para todos los inquilinos.", ["Nachtruhe", "Hausgemeinschaft", "Ruhestörung", "Suppe"], "Nachtruhe", "Horas de descanso."),
    { kind: "build", es: "La perturbación del descanso empieza después de las veintidós", answer: "Die Ruhestörung beginnt nach zweiundzwanzig Uhr", extra: ["Der", "beginnen", "vor"] },
    { kind: "write", es: "Decí que la comunidad conoce el problema.", references: ["Die Hausgemeinschaft kennt das Problem", "Die Hausgemeinschaft kennt das Problem."] },
    { kind: "dictation", de: "Die Nachtruhe gilt für alle Mieter", es: "El horario de silencio rige para todos los inquilinos" },
  ], "En la reunión", "Dos inquilinos comentan", [
    ["f", "Frau Beck", "Die Nachtruhe gilt für alle Mieter.", "El horario de silencio rige para todos los inquilinos."],
    ["m", "Herr Said", "Die Ruhestörung beginnt nach zweiundzwanzig Uhr. Die Hausgemeinschaft kennt das Problem.", "La perturbación del descanso empieza después de las veintidós. La comunidad del edificio conoce el problema."],
    ["f", "Frau Beck", "Dann ist alles klar.", "Entonces está todo claro."],
  ], [
    ch("¿Para quién rige el horario de silencio?", ["Para todos", "Para los niños", "Para los dueños", "Para nadie"], "«alle Mieter»"),
    ch("¿Quién conoce el problema?", ["La comunidad", "La policía", "Un amigo", "Nadie"], "«Hausgemeinschaft»"),
    tf("Está todo claro al final.", true, "«alles klar»"),
  ]),
  "weiterbildung-b1": thema("palabras de formación", "📖", "Sumar palabras de formación continua.", ["Estas palabras aparecen en cursos para adultos."], ["Formación."], [
    w("die Teilnahmegebühr", "la tarifa de participación", "💶", "Die Teilnahmegebühr beträgt hundert Euro.", "La tarifa de participación es de cien euros."),
    w("die Anmeldefrist", "el plazo de inscripción", "📅", "Die Anmeldefrist endet am Freitag.", "El plazo de inscripción termina el viernes."),
    w("die Lerngruppe", "el grupo de estudio", "👥", "Die Lerngruppe trifft sich abends.", "El grupo de estudio se reúne de noche."),
  ], [
    cz("Die ___ endet am Freitag.", "El plazo de inscripción termina el viernes.", ["Anmeldefrist", "Lerngruppe", "Teilnahmegebühr", "Gabel"], "Anmeldefrist", "Fecha límite."),
    cz("Die ___ trifft sich abends.", "El grupo de estudio se reúne de noche.", ["Lerngruppe", "Anmeldefrist", "Teilnahmegebühr", "Suppe"], "Lerngruppe", "Estudiar juntos."),
    { kind: "build", es: "La tarifa de participación es de cien euros", answer: "Die Teilnahmegebühr beträgt hundert Euro", extra: ["Der", "betragen", "Jahr"] },
    { kind: "write", es: "Decí que el plazo termina el viernes.", references: ["Die Anmeldefrist endet am Freitag", "Die Anmeldefrist endet am Freitag."] },
    { kind: "dictation", de: "Die Lerngruppe trifft sich abends", es: "El grupo de estudio se reúne de noche" },
  ], "En el instituto", "Dos alumnos hablan", [
    ["f", "Lea", "Die Anmeldefrist endet am Freitag.", "El plazo de inscripción termina el viernes."],
    ["m", "Tom", "Die Teilnahmegebühr beträgt hundert Euro. Die Lerngruppe trifft sich abends.", "La tarifa de participación es de cien euros. El grupo de estudio se reúne de noche."],
    ["f", "Lea", "Dann melde ich mich sofort an.", "Entonces me inscribo enseguida."],
  ], [
    ch("¿Cuándo termina el plazo?", ["El viernes", "El lunes", "Hoy", "Mañana"], "«am Freitag»"),
    ch("¿Cuánto es la tarifa?", ["Cien euros", "Diez euros", "Mil euros", "Es gratis"], "«hundert Euro»"),
    tf("Lea se inscribe enseguida.", true, "«sofort an»"),
  ]),
  "wohlbefinden-b1": thema("palabras de bienestar", "🛌", "Sumar palabras de descanso y salud.", ["Estas palabras aparecen al hablar de cuidarse."], ["Bienestar."], [
    w("die Schlafstörung", "el trastorno del sueño", "😴", "Die Schlafstörung dauert schon Wochen.", "El trastorno del sueño dura ya semanas."),
    w("die Entspannungsübung", "el ejercicio de relajación", "🧘", "Die Entspannungsübung dauert zehn Minuten.", "El ejercicio de relajación dura diez minutos."),
    w("der Muskelkater", "el dolor muscular", "💪", "Der Muskelkater geht nach zwei Tagen weg.", "El dolor muscular se va en dos días."),
  ], [
    cz("Die ___ dauert schon Wochen.", "El trastorno del sueño dura ya semanas.", ["Schlafstörung", "Entspannungsübung", "Muskelkater", "Gabel"], "Schlafstörung", "Dormir mal."),
    cz("Der ___ geht nach zwei Tagen weg.", "El dolor muscular se va en dos días.", ["Muskelkater", "Schlafstörung", "Entspannungsübung", "Suppe"], "Muskelkater", "Después del deporte."),
    { kind: "build", es: "El ejercicio de relajación dura diez minutos", answer: "Die Entspannungsübung dauert zehn Minuten", extra: ["Der", "dauern", "Stunden"] },
    { kind: "write", es: "Decí que el trastorno del sueño dura semanas.", references: ["Die Schlafstörung dauert schon Wochen", "Die Schlafstörung dauert schon Wochen."] },
    { kind: "dictation", de: "Der Muskelkater geht nach zwei Tagen weg", es: "El dolor muscular se va en dos días" },
  ], "En el consultorio", "Una doctora y un paciente", [
    ["f", "Dr. Lenz", "Die Schlafstörung dauert schon Wochen?", "¿El trastorno del sueño dura ya semanas?"],
    ["m", "Herr Roth", "Ja. Der Muskelkater geht weg, aber ich schlafe immer noch schlecht.", "Sí. El dolor muscular se va, pero sigo durmiendo mal."],
    ["f", "Dr. Lenz", "Machen Sie diese Entspannungsübung. Sie dauert zehn Minuten.", "Haga este ejercicio de relajación. Dura diez minutos."],
  ], [
    ch("¿Cuánto dura el trastorno del sueño?", ["Semanas", "Un día", "Un año", "Una hora"], "«Wochen»"),
    ch("¿Cuánto dura el ejercicio?", ["Diez minutos", "Una hora", "Un día", "Dos horas"], "«zehn Minuten»"),
    tf("Herr Roth duerme bien ahora.", false, "«immer noch schlecht»"),
  ]),
  "fahrgast-b1": thema("palabras de transporte", "🧳", "Sumar palabras de reclamos de viaje.", ["Estas palabras aparecen en demoras y reintegros."], ["Transporte."], [
    w("die Ersatzbeförderung", "el transporte alternativo", "🚌", "Die Ersatzbeförderung wartet vor dem Bahnhof.", "El transporte alternativo espera frente a la estación."),
    w("die Gleisänderung", "el cambio de vía", "🛤️", "Die Gleisänderung steht auf der Anzeige.", "El cambio de vía figura en el panel."),
    w("die Fahrgastrechte", "los derechos del pasajero", "📜", "Die Fahrgastrechte schützen uns bei Verspätungen.", "Los derechos del pasajero nos protegen en las demoras."),
  ], [
    cz("Die ___ wartet vor dem Bahnhof.", "El transporte alternativo espera frente a la estación.", ["Ersatzbeförderung", "Gleisänderung", "Fahrgastrechte", "Gabel"], "Ersatzbeförderung", "Bus de reemplazo."),
    cz("Die ___ steht auf der Anzeige.", "El cambio de vía figura en el panel.", ["Gleisänderung", "Ersatzbeförderung", "Fahrgastrechte", "Suppe"], "Gleisänderung", "Otra vía."),
    { kind: "build", es: "Los derechos del pasajero nos protegen en las demoras", answer: "Die Fahrgastrechte schützen uns bei Verspätungen", extra: ["Der", "schützt", "Zügen"] },
    { kind: "write", es: "Decí que el cambio de vía figura en el panel.", references: ["Die Gleisänderung steht auf der Anzeige", "Die Gleisänderung steht auf der Anzeige."] },
    { kind: "dictation", de: "Die Ersatzbeförderung wartet vor dem Bahnhof", es: "El transporte alternativo espera frente a la estación" },
  ], "En la estación", "Dos viajeros comentan", [
    ["f", "Frau Aydin", "Die Gleisänderung steht auf der Anzeige.", "El cambio de vía figura en el panel."],
    ["m", "Herr Neumann", "Die Ersatzbeförderung wartet vor dem Bahnhof. Die Fahrgastrechte schützen uns bei Verspätungen.", "El transporte alternativo espera frente a la estación. Los derechos del pasajero nos protegen en las demoras."],
    ["f", "Frau Aydin", "Gut, dann gehen wir dorthin.", "Bien, entonces vamos allí."],
  ], [
    ch("¿Dónde figura el cambio de vía?", ["En el panel", "En el boleto", "En la puerta", "En el tren"], "«auf der Anzeige»"),
    ch("¿Dónde espera el transporte alternativo?", ["Frente a la estación", "En el tren", "En casa", "En el aeropuerto"], "«vor dem Bahnhof»"),
    tf("Van hacia allí.", true, "«gehen wir dorthin»"),
  ]),
};

const F = {
  "nachbarn-b1": { prompt: "Escribí cómo le plantearías a un vecino un problema de ruido: qué pasa, desde cuándo te molesta, qué pedís y cómo proponés resolverlo con calma.", focus: ["Die Musik ist abends zu laut / Das stört mich schon länger", "Könnten Sie bitte etwas leiser sein?", "Ich möchte das in Ruhe klären / Wir finden bestimmt eine Lösung"], minSentences: 6 },
  "weiterbildung-b1": { prompt: "Escribí a un instituto: qué querés estudiar, qué experiencia tenés, cuándo podés cursar y qué preguntás sobre costo y plazo.", focus: ["Ich möchte mich weiterbilden / Ich interessiere mich für eine Umschulung", "Ich habe schon Berufserfahrung / Die Weiterbildung findet abends statt", "Was kostet der Kurs insgesamt? / Ich muss mich bis Freitag anmelden"], minSentences: 6 },
  "wohlbefinden-b1": { prompt: "Escribí cómo estás últimamente: estrés, sueño, qué hacés para compensar y qué te gustaría cambiar.", focus: ["Ich bin in letzter Zeit gestresst / Ich schlafe schlecht", "Ich brauche mehr Ausgleich / Ich gehe jeden Morgen schwimmen", "Ich versuche, mich gesund zu ernähren / Ich nehme mir bewusst Zeit für mich"], minSentences: 6 },
  "fahrgast-b1": { prompt: "Escribí un reclamo por un viaje con demora: qué pasó, qué perdiste y qué pedís (compensación o reintegro).", focus: ["Der Flug hatte … Verspätung / Ich habe den Anschluss verpasst", "Ich möchte eine Entschädigung / Ich möchte mein Geld zurück", "Ich muss umsteigen / Wir stehen im Stau"], minSentences: 6 },
};

export const PACK_LEBEN_23: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
