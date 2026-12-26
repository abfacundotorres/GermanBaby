// B1: bolsa de trabajo, viajes con problemas, dar opinión matizada y llamadas.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("bewerbung-b1", "Postularse a un trabajo", "💼", "B1", "Presentarte por escrito y en una entrevista con frases claras.", [
    lesson("b1-bw-stelle", "Frases de postulación", "Presentarte y preguntar por las condiciones.", "📄", [
      v("Ich bewerbe mich um die Stelle als Verkäufer.", "Me postulo al puesto de vendedor.", "🛍️", "Ich bewerbe mich um die Stelle als Verkäufer. Ich arbeite gern mit Menschen.", "Me postulo al puesto de vendedor. Me gusta trabajar con personas."),
      v("Ich habe drei Jahre Berufserfahrung.", "Tengo tres años de experiencia laboral.", "🗂️", "Ich habe drei Jahre Berufserfahrung. Ich kenne die Arbeit gut.", "Tengo tres años de experiencia laboral. Conozco bien el trabajo."),
      v("Ich bin teamfähig und zuverlässig.", "Sé trabajar en equipo y soy confiable.", "🤝", "Ich bin teamfähig und zuverlässig. Das ist mir wichtig.", "Sé trabajar en equipo y soy confiable. Eso es importante para mí."),
      v("Wann könnte ich anfangen?", "¿Cuándo podría empezar?", "📅", "Wann könnte ich anfangen? Ich bin sofort frei.", "¿Cuándo podría empezar? Estoy libre enseguida."),
      v("Wie sind die Arbeitszeiten?", "¿Cómo son los horarios de trabajo?", "🕘", "Wie sind die Arbeitszeiten? Arbeiten Sie auch am Samstag?", "¿Cómo son los horarios de trabajo? ¿Trabajan también los sábados?"),
      v("Ich freue mich auf Ihre Antwort.", "Espero su respuesta con ilusión.", "📬", "Ich freue mich auf Ihre Antwort. Vielen Dank.", "Espero su respuesta con ilusión. Muchas gracias."),
    ], [
      cz("Ich ___ mich um die Stelle als Verkäufer.", "Me postulo al puesto de vendedor.", ["bewerbe", "freue", "melde", "setze"], "bewerbe", "«sich bewerben um»."),
      cz("Ich habe drei Jahre ___.", "Tengo tres años de experiencia laboral.", ["Berufserfahrung", "Anzeige", "Antwort", "Idee"], "Berufserfahrung", "Experiencia."),
      cz("Ich bin ___ und zuverlässig.", "Sé trabajar en equipo y soy confiable.", ["teamfähig", "teuer", "traurig", "taub"], "teamfähig", "Trabajo en equipo."),
      cz("Wie sind die ___?", "¿Cómo son los horarios de trabajo?", ["Arbeitszeiten", "Berufe", "Fenster", "Preise"], "Arbeitszeiten", "Horario."),
      { kind: "build", es: "¿Cuándo podría empezar?", answer: "Wann könnte ich anfangen", extra: ["Wer", "kann", "gestern"] },
      { kind: "write", es: "Decí que tenés tres años de experiencia.", references: ["Ich habe drei Jahre Berufserfahrung", "Ich habe drei Jahre Erfahrung im Beruf"] },
      { kind: "dictation", de: "Ich freue mich auf Ihre Antwort", es: "Espero su respuesta con ilusión" },
      { kind: "speak", de: "Ich bewerbe mich um die Stelle als Verkäufer", es: "Me postulo al puesto de vendedor" },
    ], "Una entrevista", "Una candidata y un empleador", [
      ["m", "Herr Brandt", "Guten Tag. Sie bewerben sich um die Stelle als Verkäufer?", "Buen día. ¿Se postula al puesto de vendedor?"],
      ["f", "Frau Lenz", "Ja. Ich habe drei Jahre Berufserfahrung und bin teamfähig.", "Sí. Tengo tres años de experiencia laboral y sé trabajar en equipo."],
      ["m", "Herr Brandt", "Sehr gut. Haben Sie noch Fragen?", "Muy bien. ¿Tiene más preguntas?"],
      ["f", "Frau Lenz", "Ja. Wie sind die Arbeitszeiten? Und wann könnte ich anfangen?", "Sí. ¿Cómo son los horarios? ¿Y cuándo podría empezar?"],
    ], [
      ch("¿A qué puesto se postula?", ["Vendedora", "Cocinera", "Médica", "Docente"], "«Verkäufer»"),
      ch("¿Cuánta experiencia tiene?", ["Tres años", "Un año", "Diez años", "Ninguna"], "«drei Jahre»"),
      tf("Frau Lenz no tiene preguntas.", false, "«Ja. Wie sind…»"),
    ], ["En una entrevista alemana: sé concreto con tu experiencia y pregunta por el horario y la fecha de inicio."], []),
  ], "Sos un/a empleador/a alemán/a en una entrevista. Tratás de usted. Preguntás por la experiencia, las cualidades y la disponibilidad, y respondés preguntas sobre horarios.", "Guten Tag! Erzählen Sie mir bitte kurz etwas über sich.", "¡Buen día! Cuénteme brevemente algo sobre usted."),

  unit("reise-b1", "Viajes con problemas", "✈️", "B1", "Resolver un problema de hotel o de vuelo con frases corteses y claras.", [
    lesson("b1-re-problem", "Hotel y vuelo", "Pedir una solución cuando algo sale mal.", "🧳", [
      v("Ich möchte ein Zimmer buchen.", "Quisiera reservar una habitación.", "🛏️", "Ich möchte ein Zimmer buchen. Für zwei Nächte.", "Quisiera reservar una habitación. Para dos noches."),
      v("Das Zimmer entspricht nicht meinen Erwartungen.", "La habitación no cumple mis expectativas.", "😕", "Das Zimmer entspricht nicht meinen Erwartungen. Es ist zu laut.", "La habitación no cumple mis expectativas. Es demasiado ruidosa."),
      v("Könnten Sie mir bitte ein anderes Zimmer geben?", "¿Podría darme otra habitación, por favor?", "🔑", "Könnten Sie mir bitte ein anderes Zimmer geben? Ruhiger, bitte.", "¿Podría darme otra habitación, por favor? Más tranquila, por favor."),
      v("Mein Flug wurde gestrichen.", "Mi vuelo fue cancelado.", "❌", "Mein Flug wurde gestrichen. Was kann ich tun?", "Mi vuelo fue cancelado. ¿Qué puedo hacer?"),
      v("Ich habe meinen Anschluss verpasst.", "Perdí mi conexión.", "🏃", "Ich habe meinen Anschluss verpasst. Gibt es einen neuen Flug?", "Perdí mi conexión. ¿Hay un vuelo nuevo?"),
      v("Wo kann ich mein Gepäck abholen?", "¿Dónde puedo retirar mi equipaje?", "🧳", "Wo kann ich mein Gepäck abholen? Es ist nicht angekommen.", "¿Dónde puedo retirar mi equipaje? No llegó."),
    ], [
      cz("Ich möchte ein Zimmer ___.", "Quisiera reservar una habitación.", ["buchen", "essen", "lesen", "waschen"], "buchen", "Reservar."),
      cz("Das Zimmer ___ nicht meinen Erwartungen.", "La habitación no cumple mis expectativas.", ["entspricht", "gehört", "kostet", "liegt"], "entspricht", "«entsprechen» + Dativ."),
      cz("Mein Flug wurde ___.", "Mi vuelo fue cancelado.", ["gestrichen", "gegessen", "gelesen", "gesehen"], "gestrichen", "Pasivo."),
      cz("Ich habe meinen ___ verpasst.", "Perdí mi conexión.", ["Anschluss", "Hunger", "Schlüssel", "Garten"], "Anschluss", "Conexión."),
      { kind: "build", es: "¿Dónde puedo retirar mi equipaje?", answer: "Wo kann ich mein Gepäck abholen", extra: ["Wann", "kannst", "bringen"] },
      { kind: "write", es: "Pedí otra habitación.", references: ["Könnten Sie mir bitte ein anderes Zimmer geben", "Könnte ich bitte ein anderes Zimmer haben"] },
      { kind: "dictation", de: "Mein Flug wurde gestrichen", es: "Mi vuelo fue cancelado" },
      { kind: "speak", de: "Ich habe meinen Anschluss verpasst", es: "Perdí mi conexión" },
    ], "En la recepción", "Un huésped y una recepcionista", [
      ["m", "Herr Said", "Guten Abend. Das Zimmer entspricht nicht meinen Erwartungen. Es ist zu laut.", "Buenas noches. La habitación no cumple mis expectativas. Es demasiado ruidosa."],
      ["f", "Frau Keller", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
      ["m", "Herr Said", "Könnten Sie mir bitte ein anderes Zimmer geben?", "¿Podría darme otra habitación, por favor?"],
      ["f", "Frau Keller", "Natürlich. Zimmer zwölf ist ruhiger.", "Por supuesto. La habitación doce es más tranquila."],
    ], [
      ch("¿Qué problema tiene la habitación?", ["Es demasiado ruidosa", "Está sucia", "Es muy chica", "No tiene baño"], "«zu laut»"),
      ch("¿Qué pide el huésped?", ["Otra habitación", "Un reembolso", "Un taxi", "Comida"], "«ein anderes Zimmer»"),
      tf("La recepcionista se niega.", false, "«Natürlich»"),
    ], ["Para reclamar con cortesía: primero explicá el problema y luego pedí una solución con «Könnten Sie…»."], []),
  ], "Sos un/a recepcionista alemán/a. Tratás de usted. El usuario tiene un problema con el hotel o el vuelo: escuchás, te disculpás y proponés una solución.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),

  unit("meinung-b1", "Opinar con matices", "💬", "B1", "Estar de acuerdo, dudar y ponderar ventajas y desventajas.", [
    lesson("b1-me-abwaegen", "Dudar y ponderar", "Dar una opinión sin ser tajante.", "⚖️", [
      v("Das sehe ich genauso.", "Yo lo veo igual.", "🤝", "Das sehe ich genauso. Du hast recht.", "Yo lo veo igual. Tenés razón."),
      v("Ich bin mir nicht ganz sicher.", "No estoy del todo seguro.", "🤔", "Ich bin mir nicht ganz sicher. Ich muss nachdenken.", "No estoy del todo seguro. Tengo que pensarlo."),
      v("Das kommt darauf an.", "Depende.", "🔀", "Das kommt darauf an. Es hängt vom Wetter ab.", "Depende. Depende del clima."),
      v("Es hat Vor- und Nachteile.", "Tiene ventajas y desventajas.", "⚖️", "Es hat Vor- und Nachteile. Beides ist wichtig.", "Tiene ventajas y desventajas. Ambas cosas son importantes."),
      v("Aus meiner Sicht ist das richtig.", "Desde mi punto de vista eso es correcto.", "👁️", "Aus meiner Sicht ist das richtig. Es ist logisch.", "Desde mi punto de vista eso es correcto. Es lógico."),
      v("Ich finde das ein bisschen übertrieben.", "Me parece un poco exagerado.", "😅", "Ich finde das ein bisschen übertrieben. Es geht auch einfacher.", "Me parece un poco exagerado. También se puede más simple."),
    ], [
      cz("Das sehe ich ___.", "Yo lo veo igual.", ["genauso", "gestern", "selten", "kaum"], "genauso", "Estar de acuerdo."),
      cz("Ich bin mir nicht ___ sicher.", "No estoy del todo seguro.", ["ganz", "gern", "gut", "groß"], "ganz", "«nicht ganz»."),
      cz("Das kommt ___ an.", "Depende.", ["darauf", "dafür", "dabei", "davon"], "darauf", "«ankommen auf»."),
      cz("Es hat Vor- und ___.", "Tiene ventajas y desventajas.", ["Nachteile", "Seiten", "Häuser", "Preise"], "Nachteile", "«der Nachteil», plural «die Nachteile»; con «haben» va acusativo."),
      { kind: "build", es: "Depende", answer: "Das kommt darauf an", extra: ["Es", "kam", "dafür"] },
      { kind: "write", es: "Decí que lo ves igual.", references: ["Das sehe ich genauso", "Ich sehe das genauso"] },
      { kind: "dictation", de: "Aus meiner Sicht ist das richtig", es: "Desde mi punto de vista eso es correcto" },
      { kind: "speak", de: "Es hat Vor- und Nachteile", es: "Tiene ventajas y desventajas" },
    ], "Una charla", "Dos colegas hablan de trabajar desde casa", [
      ["f", "Eva", "Arbeiten von zu Hause: Was denkst du?", "Trabajar desde casa: ¿qué pensás?"],
      ["m", "Jan", "Es hat Vor- und Nachteile. Das kommt darauf an.", "Tiene ventajas y desventajas. Depende."],
      ["f", "Eva", "Aus meiner Sicht ist es gut. Ich spare Zeit.", "Desde mi punto de vista es bueno. Ahorro tiempo."],
      ["m", "Jan", "Das sehe ich genauso, aber ich bin mir nicht ganz sicher.", "Yo lo veo igual, pero no estoy del todo seguro."],
    ], [
      ch("¿Sobre qué hablan?", ["Trabajar desde casa", "Vacaciones", "Dinero", "Deporte"], "«Arbeiten von zu Hause»"),
      ch("¿Qué ventaja menciona Eva?", ["Ahorra tiempo", "Gana más", "Duerme más", "Come mejor"], "«Ich spare Zeit»"),
      tf("Jan tiene una opinión muy tajante.", false, "«nicht ganz sicher»"),
    ], ["Estas frases te permiten opinar sin sonar absoluto: ideales para el examen oral."], []),
  ], "Sos un/a colega alemán/a. Tuteás (du). Proponés un tema (por ejemplo, trabajar desde casa) y pedís matices al usuario: ventajas, desventajas y su opinión.", "Hallo! Was denkst du über Arbeiten von zu Hause?", "¡Hola! ¿Qué pensás de trabajar desde casa?"),

  unit("telefon-b1", "Llamadas más complejas", "📞", "B1", "Pedir turno, dejar mensajes y manejar problemas de línea.", [
    lesson("b1-te-anruf", "Pedir turno y dejar mensajes", "Resolver una llamada con un pedido concreto.", "☎️", [
      v("Ich möchte einen Termin vereinbaren.", "Quisiera acordar un turno.", "📅", "Ich möchte einen Termin vereinbaren. Am besten nächste Woche.", "Quisiera acordar un turno. Mejor la semana próxima."),
      v("Könnten Sie mich zurückrufen?", "¿Podría devolverme la llamada?", "📲", "Könnten Sie mich zurückrufen? Meine Nummer ist null eins fünf.", "¿Podría devolverme la llamada? Mi número es cero uno cinco."),
      v("Ich rufe wegen der Anzeige an.", "Llamo por el aviso.", "📰", "Ich rufe wegen der Anzeige an. Ist die Stelle noch frei?", "Llamo por el aviso. ¿El puesto sigue disponible?"),
      v("Ich bin gerade nicht erreichbar.", "Ahora no estoy disponible.", "🔕", "Ich bin gerade nicht erreichbar. Bitte rufen Sie später an.", "Ahora no estoy disponible. Por favor llame más tarde."),
      v("Bitte hinterlassen Sie eine Nachricht.", "Por favor deje un mensaje.", "💬", "Bitte hinterlassen Sie eine Nachricht. Ich rufe zurück.", "Por favor deje un mensaje. Devuelvo la llamada."),
      v("Die Verbindung ist schlecht.", "La conexión es mala.", "📶", "Die Verbindung ist schlecht. Ich höre Sie kaum.", "La conexión es mala. Apenas lo oigo."),
    ], [
      cz("Ich möchte einen Termin ___.", "Quisiera acordar un turno.", ["vereinbaren", "essen", "waschen", "bringen"], "vereinbaren", "Acordar."),
      cz("Könnten Sie mich ___?", "¿Podría devolverme la llamada?", ["zurückrufen", "zurückgehen", "zurückessen", "zurückfahren"], "zurückrufen", "Verbo separable."),
      cz("Ich bin gerade nicht ___.", "Ahora no estoy disponible.", ["erreichbar", "rechtzeitig", "sichtbar", "essbar"], "erreichbar", "Localizable."),
      cz("Bitte ___ Sie eine Nachricht.", "Por favor deje un mensaje.", ["hinterlassen", "vergessen", "verlassen", "versuchen"], "hinterlassen", "Dejar."),
      { kind: "build", es: "Llamo por el aviso", answer: "Ich rufe wegen der Anzeige an", extra: ["Du", "anrufen", "für"] },
      { kind: "write", es: "Decí que la conexión es mala.", references: ["Die Verbindung ist schlecht", "Die Verbindung ist sehr schlecht"] },
      { kind: "dictation", de: "Bitte hinterlassen Sie eine Nachricht", es: "Por favor deje un mensaje" },
      { kind: "speak", de: "Ich möchte einen Termin vereinbaren", es: "Quisiera acordar un turno" },
    ], "Una llamada", "Un paciente y una asistente", [
      ["m", "Herr Neumann", "Guten Tag. Ich möchte einen Termin vereinbaren.", "Buen día. Quisiera acordar un turno."],
      ["f", "Frau Dietz", "Die Verbindung ist schlecht. Können Sie das wiederholen?", "La conexión es mala. ¿Puede repetirlo?"],
      ["m", "Herr Neumann", "Einen Termin. Könnten Sie mich zurückrufen?", "Un turno. ¿Podría devolverme la llamada?"],
      ["f", "Frau Dietz", "Natürlich. Hinterlassen Sie bitte Ihre Nummer.", "Por supuesto. Deje por favor su número."],
    ], [
      ch("¿Qué quiere Herr Neumann?", ["Un turno", "Un reembolso", "Información de trenes", "Cancelar"], "«Termin vereinbaren»"),
      ch("¿Cuál es el problema de la llamada?", ["La conexión es mala", "El teléfono está apagado", "Nadie contesta", "Se cortó"], "«Verbindung ist schlecht»"),
      tf("La asistente le pide su número.", true, "«Ihre Nummer»"),
    ], ["Para llamadas formales usá «Könnten Sie…» y repetí el dato clave."], []),
  ], "Sos un/a asistente alemán/a que atiende el teléfono de una clínica. Tratás de usted. El usuario llama para pedir turno; si hay problemas de línea o no hay turno, ofrecés devolver la llamada.", "Praxis Dr. Meyer, guten Tag. Wie kann ich helfen?", "Consultorio del Dr. Meyer, buen día. ¿En qué puedo ayudar?"),
];

const R: Record<string, Lesson> = {
  "bewerbung-b1": reading("Eine Bewerbung", "Leer una carta de postulación.", [], [], "Ein Brief an die Firma",
    ["Sehr geehrter Herr Brandt, ich bewerbe mich um die Stelle als Verkäufer. Ich habe drei Jahre Berufserfahrung in einem Geschäft. Ich bin teamfähig und zuverlässig. Ich arbeite gern mit Menschen.", "Ich möchte gern wissen: Wie sind die Arbeitszeiten? Wann könnte ich anfangen? Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen, Lea Lenz."],
    ["Estimado señor Brandt: me postulo al puesto de vendedor. Tengo tres años de experiencia laboral en un negocio. Sé trabajar en equipo y soy confiable. Me gusta trabajar con personas.", "Quisiera saber: ¿cómo son los horarios de trabajo? ¿Cuándo podría empezar? Espero su respuesta con ilusión. Atentamente, Lea Lenz."],
    [{ type: "choice", q: "¿A qué puesto se postula Lea?", options: ["Vendedora", "Médica", "Cocinera", "Docente"], answer: "Vendedora", why: "«Stelle als Verkäufer»" },
     { type: "choice", q: "¿Cuánta experiencia tiene?", options: ["Tres años", "Un año", "Cinco años", "Ninguna"], answer: "Tres años", why: "«drei Jahre»" },
     { type: "choice", q: "¿Qué quiere saber de las condiciones?", options: ["Horarios y fecha de inicio", "El sueldo y las vacaciones", "El lugar", "El jefe"], answer: "Horarios y fecha de inicio", why: "«Arbeitszeiten … anfangen»" },
     { type: "tf", q: "Lea trabaja mal en equipo.", answer: false, why: "«teamfähig»" },
     { type: "tf", q: "Lea escribe de manera formal.", answer: true, why: "«Sehr geehrter … Mit freundlichen Grüßen»" },
     { type: "tf", q: "Lea ya tiene respuesta.", answer: false, why: "«Ich freue mich auf Ihre Antwort»" }]),
  "reise-b1": reading("Ärger auf der Reise", "Leer un relato de viaje con problemas.", [], [], "Hotel und Flug",
    ["Herr Said bucht ein Zimmer für zwei Nächte. Im Hotel sagt er: Das Zimmer entspricht nicht meinen Erwartungen. Es ist zu laut. Die Rezeptionistin gibt ihm ein anderes Zimmer. Es ist ruhiger.", "Am nächsten Tag wurde sein Flug gestrichen. Er hat seinen Anschluss verpasst. Am Flughafen fragt er: Wo kann ich mein Gepäck abholen? Man hilft ihm, und er bekommt einen neuen Flug."],
    ["El señor Said reserva una habitación para dos noches. En el hotel dice: la habitación no cumple mis expectativas. Es demasiado ruidosa. La recepcionista le da otra habitación. Es más tranquila.", "Al día siguiente cancelaron su vuelo. Perdió su conexión. En el aeropuerto pregunta: ¿dónde puedo retirar mi equipaje? Lo ayudan y consigue un vuelo nuevo."],
    [{ type: "choice", q: "¿Cuántas noches reserva?", options: ["Dos", "Una", "Tres", "Cinco"], answer: "Dos", why: "«zwei Nächte»" },
     { type: "choice", q: "¿Qué problema tiene la habitación?", options: ["Es demasiado ruidosa", "Es sucia", "Es chica", "No tiene cama"], answer: "Es demasiado ruidosa", why: "«zu laut»" },
     { type: "choice", q: "¿Qué pasó con el vuelo?", options: ["Fue cancelado", "Salió tarde", "Cambió de puerta", "Fue lleno"], answer: "Fue cancelado", why: "«gestrichen»" },
     { type: "tf", q: "La recepcionista no ayuda.", answer: false, why: "«gibt ihm ein anderes Zimmer»" },
     { type: "tf", q: "Herr Said pregunta por su equipaje.", answer: true, why: "«Gepäck abholen»" },
     { type: "tf", q: "Al final no consigue un vuelo nuevo.", answer: false, why: "«bekommt einen neuen Flug»" }]),
  "meinung-b1": reading("Homeoffice: ja oder nein?", "Leer una conversación matizada.", [], [], "Zwei Meinungen",
    ["Eva findet Homeoffice gut. Aus ihrer Sicht spart sie Zeit, weil sie nicht zur Arbeit fahren muss. Jan sagt: Es hat Vor- und Nachteile. Das kommt darauf an, wie man arbeitet.", "Jan ist sich nicht ganz sicher. Er sagt: Zu Hause ist es manchmal laut. Eva antwortet: Das sehe ich genauso, aber mich stört das nicht. Am Ende bleiben beide offen für andere Ideen."],
    ["A Eva le parece bien el trabajo desde casa. Desde su punto de vista ahorra tiempo, porque no tiene que ir al trabajo. Jan dice: tiene ventajas y desventajas. Depende de cómo uno trabaje.", "Jan no está del todo seguro. Dice: en casa a veces hay ruido. Eva responde: yo lo veo igual, pero a mí no me molesta. Al final ambos quedan abiertos a otras ideas."],
    [{ type: "choice", q: "¿Qué piensa Eva del trabajo desde casa?", options: ["Que es bueno", "Que es malo", "Que es caro", "Que es difícil"], answer: "Que es bueno", why: "«findet Homeoffice gut»" },
     { type: "choice", q: "¿Qué ventaja menciona?", options: ["Ahorra tiempo", "Gana más", "Duerme más", "Come mejor"], answer: "Ahorra tiempo", why: "«spart sie Zeit»" },
     { type: "choice", q: "¿Qué problema menciona Jan?", options: ["A veces hay ruido en casa", "No hay internet", "Está solo", "Es caro"], answer: "A veces hay ruido en casa", why: "«manchmal laut»" },
     { type: "tf", q: "Jan está completamente seguro.", answer: false, why: "«nicht ganz sicher»" },
     { type: "tf", q: "Jan dice que depende.", answer: true, why: "«Das kommt darauf an»" },
     { type: "tf", q: "Los dos son tajantes.", answer: false, why: "«offen für andere Ideen»" }]),
  "telefon-b1": reading("Ein Anruf in der Praxis", "Leer un diálogo telefónico complejo.", [], [], "Termin gesucht",
    ["Herr Neumann ruft in der Praxis an. Er sagt: Ich möchte einen Termin vereinbaren. Die Verbindung ist schlecht, und die Assistentin hört ihn kaum. Er wiederholt es langsam.", "Es gibt keinen freien Termin heute. Die Assistentin sagt: Ich habe gerade keine Zeit für lange Gespräche, aber ich rufe Sie zurück. Bitte hinterlassen Sie Ihre Nummer. Herr Neumann diktiert sie und bedankt sich."],
    ["El señor Neumann llama al consultorio. Dice: quisiera acordar un turno. La conexión es mala y la asistente apenas lo oye. Lo repite despacio.", "Hoy no hay turno libre. La asistente dice: ahora no tengo tiempo para llamadas largas, pero lo llamo luego. Por favor deje su número. El señor Neumann lo dicta y agradece."],
    [{ type: "choice", q: "¿Por qué llama Herr Neumann?", options: ["Para un turno", "Para cancelar", "Por un resultado", "Por una receta"], answer: "Para un turno", why: "«Termin vereinbaren»" },
     { type: "choice", q: "¿Qué problema tiene la llamada?", options: ["La conexión es mala", "Nadie atiende", "Se corta", "Es muy cara"], answer: "La conexión es mala", why: "«Verbindung ist schlecht»" },
     { type: "choice", q: "¿Qué hace la asistente al final?", options: ["Lo llamará de vuelta", "Cancela", "Lo transfiere", "Corta"], answer: "Lo llamará de vuelta", why: "«ich rufe Sie zurück»" },
     { type: "tf", q: "Hay un turno libre hoy.", answer: false, why: "«keinen freien Termin heute»" },
     { type: "tf", q: "Herr Neumann deja su número.", answer: true, why: "«diktiert sie»" },
     { type: "tf", q: "Herr Neumann se enoja.", answer: false, why: "«bedankt sich»" }]),
};

const P: Record<string, Lesson> = {
  "bewerbung-b1": practice("postulación", "Repasar frases de postulación con puestos nuevos.", [
    pcz("Ich ___ mich um die Stelle als Koch.", "Me postulo al puesto de cocinero.", ["bewerbe", "freue", "melde", "setze"], "bewerbe", "«sich bewerben um»."),
    pcz("Ich habe fünf Jahre ___.", "Tengo cinco años de experiencia laboral.", ["Berufserfahrung", "Anzeige", "Antwort", "Idee"], "Berufserfahrung", "Experiencia."),
    pcz("Wie sind die ___?", "¿Cómo son los horarios de trabajo?", ["Arbeitszeiten", "Berufe", "Fenster", "Preise"], "Arbeitszeiten", "Horario."),
    qz("¿Qué significa «zuverlässig»?", ["confiable", "rápido", "caro", "joven"], "confiable", "Se puede confiar."),
    { kind: "build", es: "Me postulo al puesto de vendedor", answer: "Ich bewerbe mich um die Stelle als Verkäufer", extra: ["Du", "bewirbst", "Koch"] },
    { kind: "write", es: "Decí que sos confiable.", references: ["Ich bin zuverlässig", "Ich bin teamfähig und zuverlässig"] },
    { kind: "dictation", de: "Wann könnte ich anfangen", es: "¿Cuándo podría empezar?" },
    { kind: "speak", de: "Ich freue mich auf Ihre Antwort", es: "Espero su respuesta con ilusión" },
  ], "En una entrevista", "Un candidato y una empleadora", [
    ["f", "Frau Beck", "Guten Tag. Sie bewerben sich um die Stelle als Koch?", "Buen día. ¿Se postula al puesto de cocinero?"],
    ["m", "Herr Roth", "Ja. Ich habe fünf Jahre Berufserfahrung und bin zuverlässig.", "Sí. Tengo cinco años de experiencia laboral y soy confiable."],
    ["f", "Frau Beck", "Sehr gut. Wann könnten Sie anfangen?", "Muy bien. ¿Cuándo podría empezar?"],
    ["m", "Herr Roth", "Ab nächster Woche. Wie sind die Arbeitszeiten?", "A partir de la semana próxima. ¿Cómo son los horarios?"],
  ], [
    ch("¿A qué puesto se postula Herr Roth?", ["Cocinero", "Vendedor", "Médico", "Docente"], "«Koch»"),
    ch("¿Cuánta experiencia tiene?", ["Cinco años", "Tres años", "Un año", "Ninguna"], "«fünf Jahre»"),
    tf("Puede empezar enseguida.", false, "«ab nächster Woche»"),
  ]),
  "reise-b1": practice("viaje", "Repasar frases de viaje con situaciones nuevas.", [
    pcz("Ich möchte ein Zimmer ___.", "Quisiera reservar una habitación.", ["buchen", "essen", "lesen", "waschen"], "buchen", "Reservar."),
    pcz("Mein Zug wurde ___.", "Mi tren fue cancelado.", ["gestrichen", "gegessen", "gelesen", "gesehen"], "gestrichen", "Pasivo."),
    pcz("Ich habe meinen ___ verpasst.", "Perdí mi conexión.", ["Anschluss", "Hunger", "Schlüssel", "Garten"], "Anschluss", "Conexión."),
    qz("¿Qué significa «Gepäck»?", ["equipaje", "billete", "puerta", "reserva"], "equipaje", "Maletas."),
    { kind: "build", es: "La habitación no cumple mis expectativas", answer: "Das Zimmer entspricht nicht meinen Erwartungen", extra: ["Die", "entsprechen", "Zeit"] },
    { kind: "write", es: "Preguntá dónde retirar tu equipaje.", references: ["Wo kann ich mein Gepäck abholen", "Wo kann ich mein Gepäck abholen?"] },
    { kind: "dictation", de: "Könnten Sie mir bitte ein anderes Zimmer geben", es: "¿Podría darme otra habitación, por favor?" },
    { kind: "speak", de: "Mein Flug wurde gestrichen", es: "Mi vuelo fue cancelado" },
  ], "En el aeropuerto", "Una pasajera y un empleado", [
    ["f", "Frau Aydin", "Guten Tag. Mein Flug wurde gestrichen. Ich habe meinen Anschluss verpasst.", "Buen día. Mi vuelo fue cancelado. Perdí mi conexión."],
    ["m", "Herr Neumann", "Das tut mir leid. Wohin möchten Sie fliegen?", "Lo siento. ¿Adónde quiere volar?"],
    ["f", "Frau Aydin", "Nach Wien. Wo kann ich mein Gepäck abholen?", "A Viena. ¿Dónde puedo retirar mi equipaje?"],
    ["m", "Herr Neumann", "Dort an Band drei. Ich buche Sie um.", "Allí en la cinta tres. Le cambio la reserva."],
  ], [
    ch("¿Qué le pasó a la pasajera?", ["Cancelaron su vuelo", "Perdió su pasaporte", "Se enfermó", "Llegó tarde"], "«Flug wurde gestrichen»"),
    ch("¿Adónde quiere ir?", ["A Viena", "A Berlín", "A Roma", "A Madrid"], "«Nach Wien»"),
    tf("El empleado le cambiará la reserva.", true, "«Ich buche Sie um»"),
  ]),
  "meinung-b1": practice("opinión", "Repasar frases de opinión con temas nuevos.", [
    pcz("Das sehe ich ___.", "Yo lo veo igual.", ["genauso", "gestern", "selten", "kaum"], "genauso", "Estar de acuerdo."),
    pcz("Das kommt ___ an.", "Depende.", ["darauf", "dafür", "dabei", "davon"], "darauf", "«ankommen auf»."),
    pcz("Aus meiner ___ ist das richtig.", "Desde mi punto de vista eso es correcto.", ["Sicht", "Zeit", "Tür", "Hand"], "Sicht", "Punto de vista."),
    qz("¿Qué significa «übertrieben»?", ["exagerado", "correcto", "pequeño", "lento"], "exagerado", "Demasiado."),
    { kind: "build", es: "No estoy del todo seguro", answer: "Ich bin mir nicht ganz sicher", extra: ["Du", "bist", "gern"] },
    { kind: "write", es: "Decí que tiene ventajas y desventajas.", references: ["Es hat Vor- und Nachteile", "Das hat Vor- und Nachteile"] },
    { kind: "dictation", de: "Das kommt darauf an", es: "Depende" },
    { kind: "speak", de: "Ich finde das ein bisschen übertrieben", es: "Me parece un poco exagerado" },
  ], "Un debate", "Dos amigos hablan de usar el auto", [
    ["m", "Jan", "Ein Auto in der Stadt: Was denkst du?", "Un auto en la ciudad: ¿qué pensás?"],
    ["f", "Eva", "Es hat Vor- und Nachteile. Das kommt darauf an.", "Tiene ventajas y desventajas. Depende."],
    ["m", "Jan", "Aus meiner Sicht ist es zu teuer.", "Desde mi punto de vista es demasiado caro."],
    ["f", "Eva", "Das sehe ich genauso, aber ich bin mir nicht ganz sicher.", "Yo lo veo igual, pero no estoy del todo segura."],
  ], [
    ch("¿Sobre qué hablan?", ["Un auto en la ciudad", "Una casa", "Un viaje", "El trabajo"], "«Ein Auto in der Stadt»"),
    ch("¿Qué piensa Jan?", ["Que es demasiado caro", "Que es barato", "Que es cómodo", "Que es rápido"], "«zu teuer»"),
    tf("Eva está completamente segura.", false, "«nicht ganz sicher»"),
  ]),
  "telefon-b1": practice("teléfono", "Repasar frases de llamada con situaciones nuevas.", [
    pcz("Ich möchte einen Termin ___.", "Quisiera acordar un turno.", ["vereinbaren", "essen", "waschen", "bringen"], "vereinbaren", "Acordar."),
    pcz("Die ___ ist schlecht.", "La conexión es mala.", ["Verbindung", "Antwort", "Zeitung", "Gabel"], "Verbindung", "Línea."),
    pcz("Bitte ___ Sie eine Nachricht.", "Por favor deje un mensaje.", ["hinterlassen", "vergessen", "verlassen", "versuchen"], "hinterlassen", "Dejar."),
    qz("¿Qué significa «zurückrufen»?", ["devolver la llamada", "colgar", "preguntar", "escribir"], "devolver la llamada", "Verbo separable."),
    { kind: "build", es: "Llamo por el aviso", answer: "Ich rufe wegen der Anzeige an", extra: ["Du", "anrufen", "für"] },
    { kind: "write", es: "Pedí que te devuelvan la llamada.", references: ["Könnten Sie mich zurückrufen", "Könnten Sie mich bitte zurückrufen"] },
    { kind: "dictation", de: "Ich bin gerade nicht erreichbar", es: "Ahora no estoy disponible" },
    { kind: "speak", de: "Bitte hinterlassen Sie eine Nachricht", es: "Por favor deje un mensaje" },
  ], "Una llamada", "Una candidata llama a una empresa", [
    ["f", "Frau Lenz", "Guten Tag. Ich rufe wegen der Anzeige an. Ist die Stelle noch frei?", "Buen día. Llamo por el aviso. ¿El puesto sigue disponible?"],
    ["m", "Herr Roth", "Ja. Aber ich bin gerade nicht erreichbar für lange Gespräche.", "Sí. Pero ahora no estoy disponible para conversaciones largas."],
    ["f", "Frau Lenz", "Könnten Sie mich zurückrufen?", "¿Podría devolverme la llamada?"],
    ["m", "Herr Roth", "Natürlich. Hinterlassen Sie bitte Ihre Nummer.", "Por supuesto. Deje por favor su número."],
  ], [
    ch("¿Por qué llama Frau Lenz?", ["Por un aviso de trabajo", "Por un turno", "Por un paquete", "Por una queja"], "«wegen der Anzeige»"),
    ch("¿Qué pide?", ["Que la llamen de vuelta", "Un descuento", "Información", "Un turno"], "«zurückrufen»"),
    tf("Herr Roth rechaza devolver la llamada.", false, "«Natürlich»"),
  ]),
};

const L: Record<string, Lesson> = {
  "bewerbung-b1": listening("una entrevista larga", "Seguir una entrevista de trabajo larga.", "Una entrevista", "Una candidata y un empleador", [
    ["m", "Herr Brandt", "Guten Tag, Frau Lenz. Schön, dass Sie da sind.", "Buen día, señora Lenz. Qué bueno que esté aquí."],
    ["f", "Frau Lenz", "Guten Tag. Ich bewerbe mich um die Stelle als Verkäuferin.", "Buen día. Me postulo al puesto de vendedora."],
    ["m", "Herr Brandt", "Erzählen Sie bitte etwas über Ihre Erfahrung.", "Cuénteme algo sobre su experiencia, por favor."],
    ["f", "Frau Lenz", "Ich habe drei Jahre Berufserfahrung in einem Kleidergeschäft.", "Tengo tres años de experiencia laboral en una tienda de ropa."],
    ["m", "Herr Brandt", "Und wie arbeiten Sie im Team?", "¿Y cómo trabaja en equipo?"],
    ["f", "Frau Lenz", "Ich bin teamfähig und zuverlässig. Das war mir immer wichtig.", "Sé trabajar en equipo y soy confiable. Eso siempre fue importante para mí."],
    ["m", "Herr Brandt", "Das klingt gut. Haben Sie noch Fragen?", "Eso suena bien. ¿Tiene más preguntas?"],
    ["f", "Frau Lenz", "Ja. Wie sind die Arbeitszeiten?", "Sí. ¿Cómo son los horarios de trabajo?"],
    ["m", "Herr Brandt", "Von neun bis siebzehn Uhr, und jeden zweiten Samstag.", "De nueve a diecisiete horas, y cada dos sábados."],
    ["f", "Frau Lenz", "Das passt mir. Wann könnte ich anfangen?", "Eso me viene bien. ¿Cuándo podría empezar?"],
    ["m", "Herr Brandt", "Am ersten des Monats. Ich schicke Ihnen den Vertrag.", "El primero del mes. Le envío el contrato."],
    ["f", "Frau Lenz", "Vielen Dank. Ich freue mich auf Ihre Antwort.", "Muchas gracias. Espero su respuesta con ilusión."],
  ], [
    ch("¿A qué puesto se postula Frau Lenz?", ["Vendedora", "Cocinera", "Médica", "Docente"], "«Verkäuferin»"),
    ch("¿En qué tipo de negocio trabajó?", ["Una tienda de ropa", "Un restaurante", "Una oficina", "Una escuela"], "«Kleidergeschäft»"),
    ch("¿Cuándo es el horario?", ["De nueve a diecisiete horas", "De ocho a doce", "De doce a veinte", "Solo de noche"], "«von neun bis siebzehn Uhr»"),
    ch("¿Cuándo podría empezar?", ["El primero del mes", "Mañana", "En un año", "El lunes"], "«am ersten des Monats»"),
    tf("Frau Lenz trabaja mal en equipo.", false, "«teamfähig»"),
    tf("Herr Brandt enviará el contrato.", true, "«Ich schicke Ihnen den Vertrag»"),
  ]),
  "reise-b1": listening("un problema de viaje largo", "Seguir una conversación larga para resolver un viaje.", "En el aeropuerto", "Un pasajero y una empleada", [
    ["m", "Herr Said", "Guten Tag. Mein Flug wurde gestrichen.", "Buen día. Mi vuelo fue cancelado."],
    ["f", "Frau Keller", "Das tut mir leid. Wohin wollten Sie fliegen?", "Lo siento. ¿Adónde quería volar?"],
    ["m", "Herr Said", "Nach Wien. Ich habe meinen Anschluss verpasst.", "A Viena. Perdí mi conexión."],
    ["f", "Frau Keller", "Ich schaue nach. Es gibt einen Flug heute Abend.", "Reviso. Hay un vuelo esta noche."],
    ["m", "Herr Said", "Können Sie mich bitte umbuchen?", "¿Puede cambiarme la reserva, por favor?"],
    ["f", "Frau Keller", "Natürlich. Ich brauche Ihren Namen und Ihre Nummer.", "Por supuesto. Necesito su nombre y su número."],
    ["m", "Herr Said", "Hier bitte. Wo kann ich mein Gepäck abholen?", "Aquí tiene. ¿Dónde puedo retirar mi equipaje?"],
    ["f", "Frau Keller", "An Band drei. Danach gehen Sie zum Schalter fünf.", "En la cinta tres. Luego vaya al mostrador cinco."],
    ["m", "Herr Said", "Gibt es auch ein Hotel für die Zwischenzeit?", "¿Hay también un hotel para mientras tanto?"],
    ["f", "Frau Keller", "Ja, die Fluggesellschaft bezahlt es. Ich gebe Ihnen einen Gutschein.", "Sí, la aerolínea lo paga. Le doy un vale."],
    ["m", "Herr Said", "Das ist sehr nett von Ihnen.", "Es muy amable de su parte."],
    ["f", "Frau Keller", "Gern geschehen. Gute Reise!", "De nada. ¡Buen viaje!"],
  ], [
    ch("¿Qué problema tiene Herr Said?", ["Su vuelo fue cancelado", "Perdió el pasaporte", "Está enfermo", "No tiene dinero"], "«Flug wurde gestrichen»"),
    ch("¿Adónde quiere ir?", ["A Viena", "A Berlín", "A Roma", "A Madrid"], "«Nach Wien»"),
    ch("¿Dónde retira su equipaje?", ["En la cinta tres", "En el mostrador cinco", "En la puerta uno", "En el hotel"], "«Band drei»"),
    ch("¿Qué le da la empleada para el hotel?", ["Un vale", "Dinero", "Una llave", "Un mapa"], "«Gutschein»"),
    tf("La aerolínea paga el hotel.", true, "«bezahlt es»"),
    tf("Hay un vuelo mañana a la mañana.", false, "«heute Abend»"),
  ]),
  "meinung-b1": listening("una charla de opinión larga", "Seguir una conversación larga con opiniones matizadas.", "Una charla", "Dos colegas hablan de la semana de cuatro días", [
    ["f", "Eva", "Hast du von der Vier-Tage-Woche gehört?", "¿Oíste hablar de la semana de cuatro días?"],
    ["m", "Jan", "Ja. Es hat Vor- und Nachteile.", "Sí. Tiene ventajas y desventajas."],
    ["f", "Eva", "Aus meiner Sicht ist sie gut für die Gesundheit.", "Desde mi punto de vista es buena para la salud."],
    ["m", "Jan", "Das sehe ich genauso. Aber ich bin mir nicht ganz sicher.", "Yo lo veo igual. Pero no estoy del todo seguro."],
    ["f", "Eva", "Warum denn?", "¿Por qué?"],
    ["m", "Jan", "Das kommt darauf an. In manchen Firmen gibt es dann mehr Stress.", "Depende. En algunas empresas entonces hay más estrés."],
    ["f", "Eva", "Stimmt. Ich finde das aber ein bisschen übertrieben.", "Es cierto. Pero me parece un poco exagerado."],
    ["m", "Jan", "Vielleicht. Man könnte es testen.", "Quizás. Se podría probar."],
    ["f", "Eva", "Gute Idee. Dann sehen wir, wie es klappt.", "Buena idea. Así vemos cómo funciona."],
    ["m", "Jan", "Und wenn es nicht geht, ändern wir es wieder.", "Y si no funciona, lo cambiamos de nuevo."],
    ["f", "Eva", "Genau. Das ist ein fairer Plan.", "Exacto. Es un plan justo."],
    ["m", "Jan", "Dann sprechen wir morgen mit dem Chef.", "Entonces mañana hablamos con el jefe."],
  ], [
    ch("¿De qué hablan?", ["De la semana de cuatro días", "De vacaciones", "De dinero", "De deporte"], "«Vier-Tage-Woche»"),
    ch("¿Qué opina Eva?", ["Que es buena para la salud", "Que es mala", "Que es cara", "Que es difícil"], "«gut für die Gesundheit»"),
    ch("¿Qué teme Jan?", ["Más estrés en algunas empresas", "Menos sueldo", "Más viajes", "Menos tiempo libre"], "«mehr Stress»"),
    ch("¿Qué proponen?", ["Probarlo", "Rechazarlo", "Votar", "Esperar"], "«testen»"),
    tf("Jan está completamente seguro.", false, "«nicht ganz sicher»"),
    tf("Mañana hablarán con el jefe.", true, "«morgen mit dem Chef»"),
  ]),
  "telefon-b1": listening("una llamada larga", "Seguir una llamada larga para pedir un turno.", "Una llamada", "Un paciente y una asistente", [
    ["f", "Frau Dietz", "Praxis Dr. Meyer, guten Tag.", "Consultorio del Dr. Meyer, buen día."],
    ["m", "Herr Neumann", "Guten Tag. Ich möchte einen Termin vereinbaren.", "Buen día. Quisiera acordar un turno."],
    ["f", "Frau Dietz", "Die Verbindung ist schlecht. Können Sie das wiederholen?", "La conexión es mala. ¿Puede repetirlo?"],
    ["m", "Herr Neumann", "Einen Termin. Ich habe seit Tagen Rückenschmerzen.", "Un turno. Tengo dolor de espalda desde hace días."],
    ["f", "Frau Dietz", "Ich verstehe. Wann haben Sie Zeit?", "Entiendo. ¿Cuándo tiene tiempo?"],
    ["m", "Herr Neumann", "Am liebsten morgen Vormittag.", "Preferiblemente mañana por la mañana."],
    ["f", "Frau Dietz", "Morgen ist leider alles voll. Wie wäre es am Donnerstag?", "Mañana lamentablemente está todo lleno. ¿Qué tal el jueves?"],
    ["m", "Herr Neumann", "Donnerstag passt mir gut. Um wie viel Uhr?", "El jueves me viene bien. ¿A qué hora?"],
    ["f", "Frau Dietz", "Um zehn Uhr. Bitte bringen Sie Ihre Versichertenkarte mit.", "A las diez. Por favor traiga su tarjeta de seguro."],
    ["m", "Herr Neumann", "Mache ich. Könnten Sie mich zurückrufen, falls etwas ausfällt?", "Lo haré. ¿Podría llamarme si algo se cancela?"],
    ["f", "Frau Dietz", "Natürlich. Hinterlassen Sie bitte Ihre Nummer.", "Por supuesto. Deje por favor su número."],
    ["m", "Herr Neumann", "Danke. Bis Donnerstag!", "Gracias. ¡Hasta el jueves!"],
  ], [
    ch("¿Por qué pide turno Herr Neumann?", ["Por dolor de espalda", "Por un control", "Por un resfrío", "Por una receta"], "«Rückenschmerzen»"),
    ch("¿Qué día le dan el turno?", ["El jueves", "Mañana", "El lunes", "El sábado"], "«Donnerstag»"),
    ch("¿A qué hora?", ["A las diez", "A las ocho", "A las doce", "A las cuatro"], "«um zehn Uhr»"),
    ch("¿Qué debe traer?", ["La tarjeta de seguro", "Una receta", "Dinero", "Una radiografía"], "«Versichertenkarte»"),
    tf("Mañana hay turnos libres.", false, "«morgen ist leider alles voll»"),
    tf("Herr Neumann dejará su número.", true, "«Hinterlassen Sie bitte Ihre Nummer»"),
  ]),
};

const T: Record<string, Lesson> = {
  "bewerbung-b1": thema("papeles de postulación", "📑", "Sumar palabras de postulación.", ["Estas palabras aparecen en cualquier aviso de empleo."], ["Postulación."], [
    w("das Anschreiben", "la carta de presentación", "✉️", "Das Anschreiben ist kurz.", "La carta de presentación es corta."),
    w("die Stellenanzeige", "el aviso de empleo", "📰", "Die Stellenanzeige steht in der Zeitung.", "El aviso de empleo está en el diario."),
    w("die Bewerbungsunterlagen", "los documentos de postulación", "📁", "Die Bewerbungsunterlagen sind komplett.", "Los documentos de postulación están completos."),
  ], [
    cz("Das ___ ist kurz.", "La carta de presentación es corta.", ["Anschreiben", "Stellenanzeige", "Haus", "Auto"], "Anschreiben", "Carta."),
    cz("Die ___ steht in der Zeitung.", "El aviso de empleo está en el diario.", ["Stellenanzeige", "Anschreiben", "Wohnung", "Reise"], "Stellenanzeige", "Aviso."),
    { kind: "build", es: "Los documentos de postulación están completos", answer: "Die Bewerbungsunterlagen sind komplett", extra: ["Das", "ist", "leer"] },
    { kind: "write", es: "Decí que la carta de presentación es corta.", references: ["Das Anschreiben ist kurz", "Das Anschreiben ist kurz."] },
    { kind: "dictation", de: "Die Stellenanzeige steht in der Zeitung", es: "El aviso de empleo está en el diario" },
  ], "En casa", "Dos amigos revisan una postulación", [
    ["f", "Eva", "Die Stellenanzeige steht in der Zeitung.", "El aviso de empleo está en el diario."],
    ["m", "Jan", "Das Anschreiben ist kurz, und die Bewerbungsunterlagen sind komplett.", "La carta de presentación es corta y los documentos están completos."],
    ["f", "Eva", "Dann schicke ich alles heute ab.", "Entonces lo envío todo hoy."],
  ], [
    ch("¿Dónde está el aviso?", ["En el diario", "En internet", "En la puerta", "En la radio"], "«in der Zeitung»"),
    ch("¿Cómo es la carta?", ["Corta", "Larga", "Rota", "Vieja"], "«kurz»"),
    tf("Falta un documento.", false, "«komplett»"),
  ]),
  "reise-b1": thema("papeles de viaje", "🎫", "Sumar palabras de viaje.", ["Estas palabras aparecen al resolver problemas de viaje."], ["Viaje."], [
    w("die Umbuchung", "el cambio de reserva", "🔄", "Die Umbuchung kostet nichts.", "El cambio de reserva no cuesta nada."),
    w("die Zimmerreservierung", "la reserva de habitación", "🛏️", "Die Zimmerreservierung ist bestätigt.", "La reserva de habitación está confirmada."),
    w("die Reiseversicherung", "el seguro de viaje", "🛡️", "Die Reiseversicherung zahlt das.", "El seguro de viaje paga eso."),
  ], [
    cz("Die ___ kostet nichts.", "El cambio de reserva no cuesta nada.", ["Umbuchung", "Zimmerreservierung", "Reiseversicherung", "Küche"], "Umbuchung", "Cambiar."),
    cz("Die ___ zahlt das.", "El seguro de viaje paga eso.", ["Reiseversicherung", "Umbuchung", "Zimmerreservierung", "Tasche"], "Reiseversicherung", "Seguro."),
    { kind: "build", es: "La reserva de habitación está confirmada", answer: "Die Zimmerreservierung ist bestätigt", extra: ["Das", "sind", "offen"] },
    { kind: "write", es: "Decí que el cambio no cuesta nada.", references: ["Die Umbuchung kostet nichts", "Die Umbuchung kostet nichts."] },
    { kind: "dictation", de: "Die Reiseversicherung zahlt das", es: "El seguro de viaje paga eso" },
  ], "En la agencia", "Dos viajeros comentan", [
    ["f", "Frau Keller", "Die Zimmerreservierung ist bestätigt.", "La reserva de habitación está confirmada."],
    ["m", "Herr Said", "Und die Umbuchung kostet nichts?", "¿Y el cambio de reserva no cuesta nada?"],
    ["f", "Frau Keller", "Nein. Die Reiseversicherung zahlt das.", "No. El seguro de viaje paga eso."],
  ], [
    ch("¿Qué está confirmada?", ["La reserva de habitación", "El vuelo", "El tren", "La cena"], "«Zimmerreservierung»"),
    ch("¿Quién paga?", ["El seguro de viaje", "El hotel", "El pasajero", "La agencia"], "«Reiseversicherung»"),
    tf("El cambio de reserva es caro.", false, "«kostet nichts»"),
  ]),
  "meinung-b1": thema("palabras de opinión", "🧠", "Sumar palabras de opinión.", ["Estas palabras ayudan a opinar con matices."], ["Opinión."], [
    w("das Pro und Kontra", "los pros y los contras", "⚖️", "Das Pro und Kontra ist wichtig.", "Los pros y los contras son importantes."),
    w("die Gegenseite", "la parte contraria", "↔️", "Die Gegenseite hört zu.", "La parte contraria escucha."),
    w("die Zwischenlösung", "la solución intermedia", "🛤️", "Die Zwischenlösung hilft beiden.", "La solución intermedia ayuda a ambos."),
  ], [
    cz("Das ___ ist wichtig.", "Los pros y los contras son importantes.", ["Pro und Kontra", "Gegenseite", "Zwischenlösung", "Frühstück"], "Pro und Kontra", "Ponderar."),
    cz("Die ___ hilft beiden.", "La solución intermedia ayuda a ambos.", ["Zwischenlösung", "Gegenseite", "Zeitung", "Brille"], "Zwischenlösung", "Término medio."),
    { kind: "build", es: "La parte contraria escucha", answer: "Die Gegenseite hört zu", extra: ["Das", "hören", "laut"] },
    { kind: "write", es: "Decí que los pros y los contras son importantes.", references: ["Das Pro und Kontra ist wichtig", "Das Pro und Kontra ist wichtig."] },
    { kind: "dictation", de: "Die Zwischenlösung hilft beiden", es: "La solución intermedia ayuda a ambos" },
  ], "En una reunión", "Dos colegas ponderan", [
    ["f", "Eva", "Das Pro und Kontra ist wichtig.", "Los pros y los contras son importantes."],
    ["m", "Jan", "Die Gegenseite hört zu. Eine Zwischenlösung hilft beiden.", "La parte contraria escucha. Una solución intermedia ayuda a ambos."],
    ["f", "Eva", "Gut, dann suchen wir eine.", "Bien, entonces buscamos una."],
  ], [
    ch("¿Qué es importante?", ["Los pros y los contras", "El precio", "La fecha", "El lugar"], "«Pro und Kontra»"),
    ch("¿Qué ayuda a ambos?", ["Una solución intermedia", "Un contrato", "Un plazo", "Una multa"], "«Zwischenlösung»"),
    tf("La parte contraria no escucha.", false, "«hört zu»"),
  ]),
  "telefon-b1": thema("palabras de teléfono", "📱", "Sumar palabras de teléfono.", ["Estas palabras aparecen al llamar a un lugar."], ["Teléfono."], [
    w("die Mailbox", "el contestador", "📼", "Die Mailbox nimmt die Nachricht auf.", "El contestador graba el mensaje."),
    w("die Rufnummer", "el número de teléfono", "🔢", "Die Rufnummer steht auf der Karte.", "El número de teléfono está en la tarjeta."),
    w("die Terminvereinbarung", "el acuerdo de turno", "📅", "Die Terminvereinbarung geht per Telefon.", "El acuerdo de turno se hace por teléfono."),
  ], [
    cz("Die ___ nimmt die Nachricht auf.", "El contestador graba el mensaje.", ["Mailbox", "Rufnummer", "Terminvereinbarung", "Zeitung"], "Mailbox", "Grabar."),
    cz("Die ___ steht auf der Karte.", "El número de teléfono está en la tarjeta.", ["Rufnummer", "Mailbox", "Terminvereinbarung", "Brille"], "Rufnummer", "Número."),
    { kind: "build", es: "El acuerdo de turno se hace por teléfono", answer: "Die Terminvereinbarung geht per Telefon", extra: ["Das", "gehen", "Brief"] },
    { kind: "write", es: "Decí que el número de teléfono está en la tarjeta.", references: ["Die Rufnummer steht auf der Karte", "Die Rufnummer steht auf der Karte."] },
    { kind: "dictation", de: "Die Mailbox nimmt die Nachricht auf", es: "El contestador graba el mensaje" },
  ], "En la oficina", "Dos colegas hablan", [
    ["f", "Frau Dietz", "Die Rufnummer steht auf der Karte.", "El número de teléfono está en la tarjeta."],
    ["m", "Herr Roth", "Und wenn niemand antwortet, nimmt die Mailbox die Nachricht auf.", "Y si nadie contesta, el contestador graba el mensaje."],
    ["f", "Frau Dietz", "Die Terminvereinbarung geht auch so.", "El acuerdo de turno también se hace así."],
  ], [
    ch("¿Dónde está el número?", ["En la tarjeta", "En la pared", "En el mail", "En la puerta"], "«auf der Karte»"),
    ch("¿Qué graba el mensaje?", ["El contestador", "El mozo", "La secretaria", "El jefe"], "«Mailbox»"),
    tf("El acuerdo de turno solo se hace en persona.", false, "«auch so»"),
  ]),
};

const F = {
  "bewerbung-b1": { prompt: "Escribí una carta corta de postulación: a qué puesto te postulás, tu experiencia, tus cualidades y una pregunta sobre las condiciones.", focus: ["Ich bewerbe mich um die Stelle als …", "Ich habe … Jahre Berufserfahrung / Ich bin teamfähig und zuverlässig", "Wie sind die Arbeitszeiten? / Wann könnte ich anfangen?"], minSentences: 6 },
  "reise-b1": { prompt: "Escribí un diálogo corto en el que resolvés un problema en un hotel o un aeropuerto: explicás el problema y pedís una solución con cortesía.", focus: ["Das Zimmer entspricht nicht meinen Erwartungen / Mein Flug wurde gestrichen", "Ich habe meinen Anschluss verpasst", "Könnten Sie mir bitte … geben? / Wo kann ich … abholen?"], minSentences: 6 },
  "meinung-b1": { prompt: "Escribí tu opinión sobre un tema (por ejemplo, el trabajo desde casa) con ventajas, desventajas y un matiz.", focus: ["Aus meiner Sicht … / Das sehe ich genauso", "Es hat Vor- und Nachteile / Das kommt darauf an", "Ich bin mir nicht ganz sicher / Ich finde das ein bisschen übertrieben"], minSentences: 6 },
  "telefon-b1": { prompt: "Escribí una llamada corta para pedir un turno o preguntar por un aviso: motivo, problema de línea y cierre.", focus: ["Ich möchte einen Termin vereinbaren / Ich rufe wegen … an", "Die Verbindung ist schlecht / Ich bin gerade nicht erreichbar", "Könnten Sie mich zurückrufen? / Bitte hinterlassen Sie eine Nachricht"], minSentences: 6 },
};

export const PACK_LEBEN_16: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
