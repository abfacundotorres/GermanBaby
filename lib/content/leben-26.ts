// A2: banco y tarjeta, buscar vivienda, farmacia, entrevista de trabajo.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("bankkarte-a2", "Problemas con la tarjeta", "💳", "A2", "Resolver en el banco una tarjeta perdida o que no funciona.", [
    lesson("a2-bk-karte", "En el banco", "Avisar de un problema y pedir una solución.", "🏦", [
      v("Ich habe meine Karte verloren.", "Perdí mi tarjeta.", "😟", "Ich habe meine Karte verloren. Ich weiß nicht wo.", "Perdí mi tarjeta. No sé dónde."),
      v("Die Karte funktioniert nicht.", "La tarjeta no funciona.", "❌", "Die Karte funktioniert nicht. Der Automat gibt sie zurück.", "La tarjeta no funciona. El cajero la devuelve."),
      v("Ich habe die Karte gesperrt.", "Bloqueé la tarjeta.", "🔒", "Ich habe die Karte gesperrt. Das war am Abend.", "Bloqueé la tarjeta. Fue de noche."),
      v("Ich brauche eine neue PIN.", "Necesito un PIN nuevo.", "🔢", "Ich brauche eine neue PIN. Die alte habe ich vergessen.", "Necesito un PIN nuevo. Olvidé el anterior."),
      v("Wie hoch ist die Gebühr?", "¿Cuánto es la comisión?", "💶", "Wie hoch ist die Gebühr? Ich möchte es wissen.", "¿Cuánto es la comisión? Quiero saberlo."),
      v("Ich möchte Geld überweisen.", "Quiero transferir dinero.", "🔁", "Ich möchte Geld überweisen. Die Nummer habe ich dabei.", "Quiero transferir dinero. Traigo el número."),
    ], [
      cz("Ich habe meine Karte ___.", "Perdí mi tarjeta.", ["verloren", "gegessen", "gebaut", "gewaschen"], "verloren", "«verlieren»."),
      cz("Die Karte ___ nicht.", "La tarjeta no funciona.", ["funktioniert", "schläft", "liest", "tanzt"], "funktioniert", "Funciona."),
      cz("Ich habe die Karte ___.", "Bloqueé la tarjeta.", ["gesperrt", "gekocht", "gefahren", "gesehen"], "gesperrt", "Bloquear."),
      cz("Wie hoch ist die ___?", "¿Cuánto es la comisión?", ["Gebühr", "Gabel", "Jacke", "Tasche"], "Gebühr", "Costo del servicio."),
      { kind: "build", es: "Quiero transferir dinero", answer: "Ich möchte Geld überweisen", extra: ["Du", "möchtest", "Karte"] },
      { kind: "write", es: "Decí que perdiste la tarjeta.", references: ["Ich habe meine Karte verloren", "Ich habe meine Karte verloren."] },
      { kind: "dictation", de: "Die Karte funktioniert nicht", es: "La tarjeta no funciona" },
      { kind: "speak", de: "Ich brauche eine neue PIN", es: "Necesito un PIN nuevo" },
    ], "En el banco", "Un cliente y una empleada", [
      ["m", "Herr Roth", "Guten Tag. Ich habe meine Karte verloren.", "Buen día. Perdí mi tarjeta."],
      ["f", "Frau Beck", "Haben Sie die Karte gesperrt?", "¿Bloqueó la tarjeta?"],
      ["m", "Herr Roth", "Ja, gestern. Ich brauche eine neue PIN.", "Sí, ayer. Necesito un PIN nuevo."],
      ["f", "Frau Beck", "Kein Problem. Die Gebühr beträgt zehn Euro.", "No hay problema. La comisión es de diez euros."],
    ], [
      ch("¿Qué perdió Herr Roth?", ["La tarjeta", "El pasaporte", "El celular", "Las llaves"], "«Karte verloren»"),
      ch("¿Cuánto es la comisión?", ["Diez euros", "Un euro", "Cien euros", "Es gratis"], "«zehn Euro»"),
      tf("Herr Roth no bloqueó la tarjeta.", false, "«Ja, gestern»"),
    ], ["Si perdés la tarjeta en Alemania, lo primero es bloquearla; después se pide una nueva."], []),
  ], "Sos un/a empleado/a de banco alemán/a. Tratás de usted. Ayudás al usuario con una tarjeta perdida o que no funciona y le decís el costo de la nueva.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),

  unit("wohnungssuche-a2", "Buscar un departamento", "🔑", "A2", "Preguntar por un departamento en alquiler y coordinar una visita.", [
    lesson("a2-wu-suche", "Preguntar por la vivienda", "Pedir datos de un aviso de alquiler.", "🏠", [
      v("Ich suche eine Wohnung zur Miete.", "Busco un departamento en alquiler.", "🔍", "Ich suche eine Wohnung zur Miete. Sie soll zentral sein.", "Busco un departamento en alquiler. Tiene que ser céntrico."),
      v("Ist die Wohnung möbliert?", "¿El departamento está amueblado?", "🛋️", "Ist die Wohnung möbliert? Ich habe keine Möbel.", "¿El departamento está amueblado? No tengo muebles."),
      v("Wann kann ich die Wohnung besichtigen?", "¿Cuándo puedo ver el departamento?", "👀", "Wann kann ich die Wohnung besichtigen? Ich habe am Samstag Zeit.", "¿Cuándo puedo ver el departamento? Tengo tiempo el sábado."),
      v("Die Kaution beträgt drei Monatsmieten.", "El depósito es de tres alquileres mensuales.", "💶", "Die Kaution beträgt drei Monatsmieten. Das ist viel Geld.", "El depósito es de tres alquileres mensuales. Es mucho dinero."),
      v("Die Wohnung liegt im zweiten Stock.", "El departamento está en el segundo piso.", "🏢", "Die Wohnung liegt im zweiten Stock. Es gibt einen Aufzug.", "El departamento está en el segundo piso. Hay un ascensor."),
      v("Ich möchte die Wohnung mieten.", "Quiero alquilar el departamento.", "🔑", "Ich möchte die Wohnung mieten. Sie gefällt mir sehr.", "Quiero alquilar el departamento. Me gusta mucho."),
    ], [
      cz("Ich suche eine Wohnung zur ___.", "Busco un departamento en alquiler.", ["Miete", "Suppe", "Reise", "Hose"], "Miete", "Alquiler."),
      cz("Ist die Wohnung ___?", "¿El departamento está amueblado?", ["möbliert", "gelaufen", "gegessen", "geblieben"], "möbliert", "Con muebles."),
      cz("Wann kann ich die Wohnung ___?", "¿Cuándo puedo ver el departamento?", ["besichtigen", "essen", "tragen", "kochen"], "besichtigen", "Ir a verlo."),
      cz("Die ___ beträgt drei Monatsmieten.", "El depósito es de tres alquileres mensuales.", ["Kaution", "Gabel", "Tasche", "Brille"], "Kaution", "Garantía."),
      { kind: "build", es: "Quiero alquilar el departamento", answer: "Ich möchte die Wohnung mieten", extra: ["Du", "möchtest", "kaufen"] },
      { kind: "write", es: "Preguntá si el departamento está amueblado.", references: ["Ist die Wohnung möbliert", "Ist die Wohnung möbliert?"] },
      { kind: "dictation", de: "Die Wohnung liegt im zweiten Stock", es: "El departamento está en el segundo piso" },
      { kind: "speak", de: "Wann kann ich die Wohnung besichtigen", es: "¿Cuándo puedo ver el departamento?" },
    ], "Por teléfono", "Un interesado y una propietaria", [
      ["m", "Tom", "Guten Tag. Ich suche eine Wohnung zur Miete. Ist die Wohnung möbliert?", "Buen día. Busco un departamento en alquiler. ¿El departamento está amueblado?"],
      ["f", "Frau Lenz", "Nein, sie ist leer. Sie liegt im zweiten Stock.", "No, está vacío. Está en el segundo piso."],
      ["m", "Tom", "Wann kann ich die Wohnung besichtigen?", "¿Cuándo puedo ver el departamento?"],
      ["f", "Frau Lenz", "Am Samstag um zehn Uhr. Die Kaution beträgt drei Monatsmieten.", "El sábado a las diez. El depósito es de tres alquileres mensuales."],
    ], [
      ch("¿Cómo está el departamento?", ["Vacío", "Amueblado", "Roto", "Vendido"], "«leer»"),
      ch("¿Cuándo se puede ver?", ["El sábado a las diez", "Hoy", "El lunes", "Nunca"], "«Samstag um zehn»"),
      tf("El depósito es de un mes.", false, "«drei Monatsmieten»"),
    ], ["En Alemania los departamentos suelen alquilarse vacíos, sin muebles ni cocina."], []),
  ], "Sos un/a propietario/a alemán/a. Tratás de usted. Hablás con el usuario que busca un departamento: respondés sobre piso, muebles, depósito y coordinás una visita.", "Guten Tag! Sie interessieren sich für die Wohnung?", "¡Buen día! ¿Le interesa el departamento?"),

  unit("apotheke-a2", "En la farmacia", "💊", "A2", "Pedir un remedio simple y entender cómo tomarlo.", [
    lesson("a2-ap-hilfe", "Pedir un remedio", "Explicar un síntoma y entender las indicaciones.", "🩹", [
      v("Ich habe seit gestern Husten.", "Tengo tos desde ayer.", "😷", "Ich habe seit gestern Husten. Nachts ist es schlimm.", "Tengo tos desde ayer. De noche es feo."),
      v("Ich brauche etwas gegen Halsschmerzen.", "Necesito algo para el dolor de garganta.", "🗣️", "Ich brauche etwas gegen Halsschmerzen. Mein Hals brennt.", "Necesito algo para el dolor de garganta. Me arde la garganta."),
      v("Ich nehme diese Tabletten zweimal täglich.", "Tomo estas pastillas dos veces por día.", "💊", "Ich nehme diese Tabletten zweimal täglich. Morgens und abends.", "Tomo estas pastillas dos veces por día. Mañana y noche."),
      v("Das Rezept ist für meine Tochter.", "La receta es para mi hija.", "📄", "Das Rezept ist für meine Tochter. Sie ist sechs.", "La receta es para mi hija. Tiene seis."),
      v("Ich bin allergisch gegen Pollen.", "Soy alérgico al polen.", "🤧", "Ich bin allergisch gegen Pollen. Im Frühling ist es schlimm.", "Soy alérgico al polen. En primavera es feo."),
      v("Ich möchte den Termin verschieben.", "Quiero mover la cita.", "📅", "Ich möchte den Termin verschieben. Ich bin krank.", "Quiero mover la cita. Estoy enfermo."),
    ], [
      cz("Ich habe seit gestern ___.", "Tengo tos desde ayer.", ["Husten", "Hunger", "Besuch", "Zeit"], "Husten", "Síntoma."),
      cz("Ich brauche etwas gegen ___.", "Necesito algo para el dolor de garganta.", ["Halsschmerzen", "Hunger", "Wetter", "Kälte"], "Halsschmerzen", "Garganta."),
      cz("Ich nehme diese ___ zweimal täglich.", "Tomo estas pastillas dos veces por día.", ["Tabletten", "Schuhe", "Bücher", "Bälle"], "Tabletten", "Pastillas."),
      cz("Das ___ ist für meine Tochter.", "La receta es para mi hija.", ["Rezept", "Fenster", "Auto", "Bett"], "Rezept", "Receta."),
      { kind: "build", es: "Soy alérgico al polen", answer: "Ich bin allergisch gegen Pollen", extra: ["Du", "bist", "Katze"] },
      { kind: "write", es: "Decí que tenés tos desde ayer.", references: ["Ich habe seit gestern Husten", "Ich habe seit gestern Husten."] },
      { kind: "dictation", de: "Ich nehme diese Tabletten zweimal täglich", es: "Tomo estas pastillas dos veces por día" },
      { kind: "speak", de: "Ich brauche etwas gegen Halsschmerzen", es: "Necesito algo para el dolor de garganta" },
    ], "En la farmacia", "Una clienta y un farmacéutico", [
      ["f", "Frau Aydin", "Guten Tag. Ich habe seit gestern Husten. Ich brauche etwas gegen Halsschmerzen.", "Buen día. Tengo tos desde ayer. Necesito algo para el dolor de garganta."],
      ["m", "Herr Neumann", "Hier sind Tabletten. Nehmen Sie sie zweimal täglich.", "Aquí hay pastillas. Tómelas dos veces por día."],
      ["f", "Frau Aydin", "Danke. Ich bin allergisch gegen Pollen. Ist das okay?", "Gracias. Soy alérgica al polen. ¿Está bien?"],
      ["m", "Herr Neumann", "Ja, das ist okay.", "Sí, está bien."],
    ], [
      ch("¿Qué tiene Frau Aydin?", ["Tos y dolor de garganta", "Fiebre", "Una herida", "Nada"], "«Husten … Halsschmerzen»"),
      ch("¿Cuántas veces por día toma las pastillas?", ["Dos", "Una", "Cinco", "Ninguna"], "«zweimal täglich»"),
      tf("Es alérgica al polen.", true, "«allergisch gegen Pollen»"),
    ], ["En Alemania muchas medicinas se compran solo en la farmacia, aun sin receta."], []),
  ], "Sos un/a farmacéutico/a alemán/a. Tratás de usted. Preguntás al usuario qué síntomas tiene, si es alérgico y le explicás cómo tomar el remedio.", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿Qué puedo hacer por usted?"),

  unit("vorstellung-a2", "Entrevista de trabajo", "🧑‍💼", "A2", "Presentarte a un puesto con frases simples.", [
    lesson("a2-vo-gespraech", "Presentarse", "Hablar de tu postulación y tu experiencia.", "📝", [
      v("Ich habe mich um eine Stelle beworben.", "Me postulé a un puesto.", "📨", "Ich habe mich um eine Stelle beworben. Die Anzeige war im Internet.", "Me postulé a un puesto. El aviso estaba en internet."),
      v("Ich habe nächste Woche ein Vorstellungsgespräch.", "Tengo una entrevista la semana próxima.", "🗓️", "Ich habe nächste Woche ein Vorstellungsgespräch. Ich bin nervös.", "Tengo una entrevista la semana próxima. Estoy nervioso."),
      v("Ich suche eine Stelle als Verkäufer.", "Busco un puesto de vendedor.", "🛍️", "Ich suche eine Stelle als Verkäufer. Ich arbeite gern mit Menschen.", "Busco un puesto de vendedor. Me gusta trabajar con gente."),
      v("Ich habe Erfahrung im Verkauf.", "Tengo experiencia en ventas.", "💼", "Ich habe Erfahrung im Verkauf. Ich arbeite seit drei Jahren.", "Tengo experiencia en ventas. Trabajo hace tres años."),
      v("Ich kann sofort anfangen.", "Puedo empezar de inmediato.", "🚀", "Ich kann sofort anfangen. Ich habe Zeit.", "Puedo empezar de inmediato. Tengo tiempo."),
      v("Wie viele Urlaubstage habe ich?", "¿Cuántos días de vacaciones tengo?", "🌴", "Wie viele Urlaubstage habe ich? Das ist mir wichtig.", "¿Cuántos días de vacaciones tengo? Eso es importante para mí."),
    ], [
      cz("Ich habe mich um eine ___ beworben.", "Me postulé a un puesto.", ["Stelle", "Suppe", "Reise", "Jacke"], "Stelle", "Puesto."),
      cz("Ich habe nächste Woche ein ___.", "Tengo una entrevista la semana próxima.", ["Vorstellungsgespräch", "Frühstück", "Wochenende", "Urlaub"], "Vorstellungsgespräch", "Entrevista."),
      cz("Ich habe ___ im Verkauf.", "Tengo experiencia en ventas.", ["Erfahrung", "Hunger", "Fieber", "Besuch"], "Erfahrung", "Años de práctica."),
      cz("Ich kann ___ anfangen.", "Puedo empezar de inmediato.", ["sofort", "gestern", "leise", "blau"], "sofort", "Enseguida."),
      { kind: "build", es: "Puedo empezar de inmediato", answer: "Ich kann sofort anfangen", extra: ["Du", "kannst", "später"] },
      { kind: "write", es: "Decí que tenés experiencia en ventas.", references: ["Ich habe Erfahrung im Verkauf", "Ich habe Erfahrung im Verkauf."] },
      { kind: "dictation", de: "Ich habe mich um eine Stelle beworben", es: "Me postulé a un puesto" },
      { kind: "speak", de: "Wie viele Urlaubstage habe ich", es: "¿Cuántos días de vacaciones tengo?" },
    ], "En la entrevista", "Una jefa y un candidato", [
      ["f", "Frau Dietz", "Guten Tag. Sie haben sich um die Stelle beworben?", "Buen día. ¿Usted se postuló al puesto?"],
      ["m", "Herr Said", "Ja. Ich habe Erfahrung im Verkauf. Ich kann sofort anfangen.", "Sí. Tengo experiencia en ventas. Puedo empezar de inmediato."],
      ["f", "Frau Dietz", "Sehr gut. Haben Sie noch Fragen?", "Muy bien. ¿Tiene más preguntas?"],
      ["m", "Herr Said", "Ja. Wie viele Urlaubstage habe ich?", "Sí. ¿Cuántos días de vacaciones tengo?"],
    ], [
      ch("¿Qué experiencia tiene Herr Said?", ["En ventas", "En cocina", "En música", "En deporte"], "«im Verkauf»"),
      ch("¿Cuándo puede empezar?", ["De inmediato", "En un año", "Nunca", "Mañana"], "«sofort»"),
      tf("Herr Said no tiene preguntas.", false, "«Wie viele Urlaubstage»"),
    ], ["En una entrevista alemana se espera puntualidad y que digas cuándo podés empezar."], []),
  ], "Sos un/a jefe/a alemán/a que hace una entrevista de trabajo. Tratás de usted. Preguntás al usuario por su experiencia, cuándo puede empezar y si tiene preguntas.", "Guten Tag! Schön, dass Sie da sind. Erzählen Sie etwas über sich.", "¡Buen día! Qué bueno que vino. Cuénteme algo sobre usted."),
];

const R: Record<string, Lesson> = {
  "bankkarte-a2": reading("Die verlorene Karte", "Leer sobre una tarjeta perdida.", [], [], "Auf der Bank",
    ["Herr Roth hat seine Karte verloren. Er weiß nicht, wo sie ist. Am Abend hat er die Karte gesperrt. Heute geht er zur Bank.", "Er sagt: Ich brauche eine neue PIN. Die Angestellte sagt, die Gebühr beträgt zehn Euro. Er möchte außerdem Geld überweisen. Das geht gleich am Schalter."],
    ["El señor Roth perdió su tarjeta. No sabe dónde está. De noche bloqueó la tarjeta. Hoy va al banco.", "Dice: necesito un PIN nuevo. La empleada dice que la comisión es de diez euros. Además quiere transferir dinero. Eso se puede hacer enseguida en el mostrador."],
    [{ type: "choice", q: "¿Qué perdió Herr Roth?", options: ["La tarjeta", "El celular", "El pasaporte", "Las llaves"], answer: "La tarjeta", why: "«Karte verloren»" },
     { type: "choice", q: "¿Cuándo bloqueó la tarjeta?", options: ["De noche", "De mañana", "Hoy", "Nunca"], answer: "De noche", why: "«Am Abend»" },
     { type: "choice", q: "¿Cuánto es la comisión?", options: ["Diez euros", "Un euro", "Cien euros", "Es gratis"], answer: "Diez euros", why: "«zehn Euro»" },
     { type: "tf", q: "Herr Roth sabe dónde está la tarjeta.", answer: false, why: "«weiß nicht, wo»" },
     { type: "tf", q: "Necesita un PIN nuevo.", answer: true, why: "«neue PIN»" },
     { type: "tf", q: "Puede transferir dinero en el mostrador.", answer: true, why: "«am Schalter»" }]),
  "wohnungssuche-a2": reading("Eine Wohnung zur Miete", "Leer sobre la búsqueda de un departamento.", [], [], "Ein Anruf",
    ["Tom sucht eine Wohnung zur Miete. Er ruft Frau Lenz an. Er fragt: Ist die Wohnung möbliert? Sie sagt: Nein. Die Wohnung liegt im zweiten Stock.", "Tom möchte die Wohnung besichtigen. Frau Lenz sagt: Am Samstag um zehn Uhr. Die Kaution beträgt drei Monatsmieten. Tom findet das teuer, aber die Wohnung gefällt ihm. Er möchte sie mieten."],
    ["Tom busca un departamento en alquiler. Llama a la señora Lenz. Pregunta: ¿el departamento está amueblado? Ella dice: no. El departamento está en el segundo piso.", "Tom quiere ver el departamento. La señora Lenz dice: el sábado a las diez. El depósito es de tres alquileres mensuales. A Tom le parece caro, pero le gusta el departamento. Quiere alquilarlo."],
    [{ type: "choice", q: "¿Qué busca Tom?", options: ["Un departamento en alquiler", "Un auto", "Un trabajo", "Un curso"], answer: "Un departamento en alquiler", why: "«Wohnung zur Miete»" },
     { type: "choice", q: "¿En qué piso está?", options: ["En el segundo", "En el primero", "En el décimo", "En la planta baja"], answer: "En el segundo", why: "«im zweiten Stock»" },
     { type: "choice", q: "¿Cuándo es la visita?", options: ["El sábado a las diez", "Hoy", "El lunes", "Nunca"], answer: "El sábado a las diez", why: "«Samstag um zehn»" },
     { type: "tf", q: "El departamento está amueblado.", answer: false, why: "«Nein»" },
     { type: "tf", q: "Tom piensa que el depósito es barato.", answer: false, why: "«teuer»" },
     { type: "tf", q: "A Tom le gusta el departamento.", answer: true, why: "«gefällt ihm»" }]),
  "apotheke-a2": reading("Husten und Halsschmerzen", "Leer sobre una consulta en la farmacia.", [], [], "In der Apotheke",
    ["Frau Aydin hat seit gestern Husten. Außerdem hat sie Halsschmerzen. In der Apotheke sagt sie: Ich brauche etwas gegen Halsschmerzen. Der Apotheker gibt ihr Tabletten.", "Sie soll die Tabletten zweimal täglich nehmen. Frau Aydin ist allergisch gegen Pollen. Der Apotheker sagt: Das ist okay. Sie bezahlt und geht nach Hause."],
    ["La señora Aydin tiene tos desde ayer. Además tiene dolor de garganta. En la farmacia dice: necesito algo para el dolor de garganta. El farmacéutico le da pastillas.", "Debe tomar las pastillas dos veces por día. La señora Aydin es alérgica al polen. El farmacéutico dice: está bien. Ella paga y se va a casa."],
    [{ type: "choice", q: "¿Qué tiene Frau Aydin?", options: ["Tos y dolor de garganta", "Fiebre", "Una herida", "Nada"], answer: "Tos y dolor de garganta", why: "«Husten … Halsschmerzen»" },
     { type: "choice", q: "¿Qué le da el farmacéutico?", options: ["Pastillas", "Una crema", "Una venda", "Té"], answer: "Pastillas", why: "«Tabletten»" },
     { type: "choice", q: "¿Cuántas veces por día?", options: ["Dos", "Una", "Cinco", "Diez"], answer: "Dos", why: "«zweimal täglich»" },
     { type: "tf", q: "Frau Aydin es alérgica al polen.", answer: true, why: "«allergisch gegen Pollen»" },
     { type: "tf", q: "Tiene tos desde hace un mes.", answer: false, why: "«seit gestern»" },
     { type: "tf", q: "Ella paga y se va.", answer: true, why: "«bezahlt und geht»" }]),
  "vorstellung-a2": reading("Das Vorstellungsgespräch", "Leer sobre una entrevista de trabajo.", [], [], "Nächste Woche",
    ["Herr Said hat sich um eine Stelle als Verkäufer beworben. Nächste Woche hat er ein Vorstellungsgespräch. Er ist ein bisschen nervös. Er hat Erfahrung im Verkauf und kann sofort anfangen.", "Im Gespräch fragt Frau Dietz: Haben Sie noch Fragen? Herr Said fragt: Wie viele Urlaubstage habe ich? Frau Dietz antwortet freundlich. Sie sagt, sie ruft ihn nächste Woche an."],
    ["El señor Said se postuló a un puesto de vendedor. La semana próxima tiene una entrevista. Está un poco nervioso. Tiene experiencia en ventas y puede empezar de inmediato.", "En la entrevista la señora Dietz pregunta: ¿tiene más preguntas? El señor Said pregunta: ¿cuántos días de vacaciones tengo? La señora Dietz responde con amabilidad. Dice que lo llama la semana próxima."],
    [{ type: "choice", q: "¿A qué puesto se postuló?", options: ["Vendedor", "Médico", "Docente", "Chofer"], answer: "Vendedor", why: "«Verkäufer»" },
     { type: "choice", q: "¿Cuándo es la entrevista?", options: ["La semana próxima", "Hoy", "Ayer", "En un año"], answer: "La semana próxima", why: "«nächste Woche»" },
     { type: "choice", q: "¿Qué pregunta Herr Said?", options: ["Los días de vacaciones", "El auto", "La comida", "El clima"], answer: "Los días de vacaciones", why: "«Urlaubstage»" },
     { type: "tf", q: "Herr Said está un poco nervioso.", answer: true, why: "«nervös»" },
     { type: "tf", q: "Puede empezar de inmediato.", answer: true, why: "«sofort anfangen»" },
     { type: "tf", q: "Frau Dietz no responde.", answer: false, why: "«antwortet freundlich»" }]),
};

const P: Record<string, Lesson> = {
  "bankkarte-a2": practice("tarjeta", "Repasar la tarjeta y el banco con situaciones nuevas.", [
    pcz("Ich habe meine Karte ___.", "Perdí mi tarjeta.", ["verloren", "gegessen", "gebaut", "gewaschen"], "verloren", "«verlieren»."),
    pcz("Die Karte ___ nicht.", "La tarjeta no funciona.", ["funktioniert", "schläft", "liest", "tanzt"], "funktioniert", "Funciona."),
    pcz("Wie hoch ist die ___?", "¿Cuánto es la comisión?", ["Gebühr", "Gabel", "Jacke", "Tasche"], "Gebühr", "Costo."),
    qz("¿Qué significa «sperren»?", ["bloquear", "abrir", "pagar", "enviar"], "bloquear", "Impedir el uso."),
    { kind: "build", es: "Necesito un PIN nuevo", answer: "Ich brauche eine neue PIN", extra: ["Du", "braucht", "alte"] },
    { kind: "write", es: "Decí que querés transferir dinero.", references: ["Ich möchte Geld überweisen", "Ich möchte Geld überweisen."] },
    { kind: "dictation", de: "Ich habe die Karte gesperrt", es: "Bloqueé la tarjeta" },
    { kind: "speak", de: "Die Karte funktioniert nicht", es: "La tarjeta no funciona" },
  ], "En el cajero", "Dos personas hablan", [
    ["f", "Lea", "Die Karte funktioniert nicht. Ich habe sie schon gesperrt.", "La tarjeta no funciona. Ya la bloqueé."],
    ["m", "Tom", "Du brauchst eine neue PIN. Frag die Bank.", "Necesitás un PIN nuevo. Preguntale al banco."],
    ["f", "Lea", "Wie hoch ist die Gebühr?", "¿Cuánto es la comisión?"],
    ["m", "Tom", "Ich weiß nicht. Vielleicht zehn Euro.", "No sé. Quizás diez euros."],
  ], [
    ch("¿Qué problema tiene Lea?", ["La tarjeta no funciona", "Perdió su celular", "No tiene dinero", "Perdió las llaves"], "«funktioniert nicht»"),
    ch("¿Qué necesita?", ["Un PIN nuevo", "Un auto", "Un pasaje", "Un seguro"], "«neue PIN»"),
    tf("Tom sabe exactamente la comisión.", false, "«Ich weiß nicht»"),
  ]),
  "wohnungssuche-a2": practice("vivienda", "Repasar la búsqueda de departamento con situaciones nuevas.", [
    pcz("Ich suche eine Wohnung zur ___.", "Busco un departamento en alquiler.", ["Miete", "Suppe", "Reise", "Hose"], "Miete", "Alquiler."),
    pcz("Ist die Wohnung ___?", "¿El departamento está amueblado?", ["möbliert", "gelaufen", "gegessen", "geblieben"], "möbliert", "Con muebles."),
    pcz("Die Wohnung liegt im ___ Stock.", "El departamento está en el primer piso.", ["ersten", "grünen", "lauten", "kalten"], "ersten", "Piso 1."),
    qz("¿Qué significa «Kaution»?", ["depósito", "alquiler", "llave", "vecino"], "depósito", "Garantía."),
    { kind: "build", es: "¿Cuándo puedo ver el departamento?", answer: "Wann kann ich die Wohnung besichtigen", extra: ["Wo", "können", "kaufen"] },
    { kind: "write", es: "Decí que querés alquilar el departamento.", references: ["Ich möchte die Wohnung mieten", "Ich möchte die Wohnung mieten."] },
    { kind: "dictation", de: "Die Kaution beträgt drei Monatsmieten", es: "El depósito es de tres alquileres mensuales" },
    { kind: "speak", de: "Ich suche eine Wohnung zur Miete", es: "Busco un departamento en alquiler" },
  ], "En una visita", "Una pareja visita un departamento", [
    ["f", "Eva", "Die Wohnung liegt im ersten Stock. Ist sie möbliert?", "El departamento está en el primer piso. ¿Está amueblado?"],
    ["m", "Jan", "Nein, sie ist leer. Ich möchte die Wohnung mieten.", "No, está vacío. Quiero alquilar el departamento."],
    ["f", "Eva", "Wie hoch ist die Kaution?", "¿Cuánto es el depósito?"],
    ["m", "Jan", "Sie beträgt drei Monatsmieten.", "Es de tres alquileres mensuales."],
  ], [
    ch("¿En qué piso está?", ["En el primero", "En el décimo", "En el sótano", "En el techo"], "«im ersten Stock»"),
    ch("¿Cómo está el departamento?", ["Vacío", "Amueblado", "Vendido", "Roto"], "«leer»"),
    tf("Jan quiere alquilarlo.", true, "«mieten»"),
  ]),
  "apotheke-a2": practice("farmacia", "Repasar la farmacia con situaciones nuevas.", [
    pcz("Ich habe seit gestern ___.", "Tengo tos desde ayer.", ["Husten", "Hunger", "Besuch", "Zeit"], "Husten", "Síntoma."),
    pcz("Ich nehme die ___ zweimal täglich.", "Tomo las pastillas dos veces por día.", ["Tabletten", "Schuhe", "Bücher", "Bälle"], "Tabletten", "Pastillas."),
    pcz("Ich bin ___ gegen Pollen.", "Soy alérgico al polen.", ["allergisch", "schnell", "müde", "kalt"], "allergisch", "Alergia."),
    qz("¿Qué significa «Rezept»?", ["receta", "remedio", "consulta", "dolor"], "receta", "Papel del médico."),
    { kind: "build", es: "Necesito algo para el dolor de garganta", answer: "Ich brauche etwas gegen Halsschmerzen", extra: ["Du", "braucht", "Husten"] },
    { kind: "write", es: "Decí que la receta es para tu hija.", references: ["Das Rezept ist für meine Tochter", "Das Rezept ist für meine Tochter."] },
    { kind: "dictation", de: "Ich möchte den Termin verschieben", es: "Quiero mover la cita" },
    { kind: "speak", de: "Ich habe seit gestern Husten", es: "Tengo tos desde ayer" },
  ], "En la farmacia", "Un cliente y una farmacéutica", [
    ["m", "Herr Roth", "Guten Tag. Ich habe seit gestern Husten.", "Buen día. Tengo tos desde ayer."],
    ["f", "Frau Dietz", "Nehmen Sie diese Tabletten zweimal täglich.", "Tome estas pastillas dos veces por día."],
    ["m", "Herr Roth", "Ich bin allergisch gegen Pollen. Ist das okay?", "Soy alérgico al polen. ¿Está bien?"],
    ["f", "Frau Dietz", "Ja, das ist okay.", "Sí, está bien."],
  ], [
    ch("¿Qué tiene Herr Roth?", ["Tos", "Fiebre", "Una herida", "Nada"], "«Husten»"),
    ch("¿Cuántas veces por día toma las pastillas?", ["Dos", "Una", "Cinco", "Ninguna"], "«zweimal täglich»"),
    tf("Herr Roth es alérgico al polen.", true, "«allergisch gegen Pollen»"),
  ]),
  "vorstellung-a2": practice("entrevista", "Repasar la entrevista con situaciones nuevas.", [
    pcz("Ich habe mich um eine ___ beworben.", "Me postulé a un puesto.", ["Stelle", "Suppe", "Reise", "Jacke"], "Stelle", "Puesto."),
    pcz("Ich habe ___ im Verkauf.", "Tengo experiencia en ventas.", ["Erfahrung", "Hunger", "Fieber", "Besuch"], "Erfahrung", "Práctica."),
    pcz("Ich kann ___ anfangen.", "Puedo empezar de inmediato.", ["sofort", "gestern", "leise", "blau"], "sofort", "Enseguida."),
    qz("¿Qué significa «Vorstellungsgespräch»?", ["entrevista", "vacaciones", "contrato", "sueldo"], "entrevista", "Charla para un puesto."),
    { kind: "build", es: "¿Cuántos días de vacaciones tengo?", answer: "Wie viele Urlaubstage habe ich", extra: ["Wer", "hat", "Woche"] },
    { kind: "write", es: "Decí que buscás un puesto de vendedor.", references: ["Ich suche eine Stelle als Verkäufer", "Ich suche eine Stelle als Verkäuferin"] },
    { kind: "dictation", de: "Ich habe nächste Woche ein Vorstellungsgespräch", es: "Tengo una entrevista la semana próxima" },
    { kind: "speak", de: "Ich kann sofort anfangen", es: "Puedo empezar de inmediato" },
  ], "En una tienda", "Una encargada y una candidata", [
    ["f", "Frau Beck", "Sie haben sich um die Stelle beworben?", "¿Usted se postuló al puesto?"],
    ["m", "Herr Said", "Ja. Ich habe Erfahrung im Verkauf. Ich kann sofort anfangen.", "Sí. Tengo experiencia en ventas. Puedo empezar de inmediato."],
    ["f", "Frau Beck", "Haben Sie Fragen?", "¿Tiene preguntas?"],
    ["m", "Herr Said", "Ja. Wie viele Urlaubstage habe ich?", "Sí. ¿Cuántos días de vacaciones tengo?"],
  ], [
    ch("¿Qué experiencia tiene?", ["En ventas", "En cocina", "En música", "En deporte"], "«im Verkauf»"),
    ch("¿Cuándo puede empezar?", ["De inmediato", "En un año", "Nunca", "Mañana"], "«sofort»"),
    tf("Herr Said no pregunta nada.", false, "«Wie viele Urlaubstage»"),
  ]),
};

const L: Record<string, Lesson> = {
  "bankkarte-a2": listening("una consulta larga en el banco", "Seguir una consulta larga sobre una tarjeta.", "En el banco", "Un cliente y una empleada", [
    ["m", "Herr Roth", "Guten Tag. Ich habe ein Problem mit meiner Karte.", "Buen día. Tengo un problema con mi tarjeta."],
    ["f", "Frau Beck", "Guten Tag. Was ist passiert?", "Buen día. ¿Qué pasó?"],
    ["m", "Herr Roth", "Ich habe meine Karte verloren.", "Perdí mi tarjeta."],
    ["f", "Frau Beck", "Haben Sie die Karte gesperrt?", "¿Bloqueó la tarjeta?"],
    ["m", "Herr Roth", "Ja, gestern Abend am Telefon.", "Sí, anoche por teléfono."],
    ["f", "Frau Beck", "Gut. Sie brauchen eine neue Karte und eine neue PIN.", "Bien. Necesita una tarjeta nueva y un PIN nuevo."],
    ["m", "Herr Roth", "Wie hoch ist die Gebühr?", "¿Cuánto es la comisión?"],
    ["f", "Frau Beck", "Zehn Euro. Die Karte kommt in fünf Tagen.", "Diez euros. La tarjeta llega en cinco días."],
    ["m", "Herr Roth", "Und bis dahin? Ich brauche Geld.", "¿Y hasta entonces? Necesito dinero."],
    ["f", "Frau Beck", "Sie können hier am Schalter Geld abheben.", "Puede retirar dinero aquí en el mostrador."],
    ["m", "Herr Roth", "Danke. Ich möchte auch Geld überweisen.", "Gracias. También quiero transferir dinero."],
    ["f", "Frau Beck", "Das geht gleich. Haben Sie die Nummer?", "Eso se hace enseguida. ¿Tiene el número?"],
  ], [
    ch("¿Qué perdió Herr Roth?", ["La tarjeta", "El pasaporte", "El celular", "Las llaves"], "«Karte verloren»"),
    ch("¿Cuántos días tarda la tarjeta nueva?", ["Cinco", "Uno", "Treinta", "Dos"], "«fünf Tagen»"),
    ch("¿Cuánto es la comisión?", ["Diez euros", "Un euro", "Cien euros", "Es gratis"], "«Zehn Euro»"),
    ch("¿Qué más quiere hacer?", ["Transferir dinero", "Cerrar la cuenta", "Pedir un préstamo", "Nada"], "«Geld überweisen»"),
    tf("Bloqueó la tarjeta anoche.", true, "«gestern Abend»"),
    tf("No puede retirar dinero hasta que llegue la tarjeta.", false, "«am Schalter Geld abheben»"),
  ]),
  "wohnungssuche-a2": listening("una conversación larga sobre un alquiler", "Seguir una conversación larga sobre un departamento.", "Por teléfono", "Un interesado y una propietaria", [
    ["m", "Tom", "Guten Tag, Frau Lenz. Ich rufe wegen der Wohnung an.", "Buen día, señora Lenz. Llamo por el departamento."],
    ["f", "Frau Lenz", "Guten Tag. Sie suchen eine Wohnung zur Miete?", "Buen día. ¿Busca un departamento en alquiler?"],
    ["m", "Tom", "Ja. Ist die Wohnung möbliert?", "Sí. ¿El departamento está amueblado?"],
    ["f", "Frau Lenz", "Nein, sie ist leer. Nur die Küche ist drin.", "No, está vacío. Solo la cocina está dentro."],
    ["m", "Tom", "In welchem Stock liegt sie?", "¿En qué piso está?"],
    ["f", "Frau Lenz", "Im zweiten Stock. Es gibt einen Aufzug.", "En el segundo piso. Hay un ascensor."],
    ["m", "Tom", "Wann kann ich die Wohnung besichtigen?", "¿Cuándo puedo ver el departamento?"],
    ["f", "Frau Lenz", "Am Samstag um zehn Uhr.", "El sábado a las diez."],
    ["m", "Tom", "Perfekt. Wie hoch ist die Kaution?", "Perfecto. ¿Cuánto es el depósito?"],
    ["f", "Frau Lenz", "Die Kaution beträgt drei Monatsmieten.", "El depósito es de tres alquileres mensuales."],
    ["m", "Tom", "Das ist viel, aber die Wohnung gefällt mir.", "Es mucho, pero me gusta el departamento."],
    ["f", "Frau Lenz", "Dann bis Samstag!", "¡Entonces hasta el sábado!"],
  ], [
    ch("¿Cómo está el departamento?", ["Vacío, con cocina", "Amueblado", "En obra", "Vendido"], "«leer … Küche»"),
    ch("¿Hay ascensor?", ["Sí", "No", "No se sabe", "Está roto"], "«Aufzug»"),
    ch("¿Cuándo es la visita?", ["El sábado a las diez", "Hoy", "El lunes", "Nunca"], "«Samstag um zehn»"),
    ch("¿Cuánto es el depósito?", ["Tres alquileres mensuales", "Un alquiler", "Diez euros", "No hay"], "«drei Monatsmieten»"),
    tf("El departamento está en el segundo piso.", true, "«im zweiten Stock»"),
    tf("A Tom no le gusta el departamento.", false, "«gefällt mir»"),
  ]),
  "apotheke-a2": listening("una consulta larga en la farmacia", "Seguir una consulta larga sobre un remedio.", "En la farmacia", "Una clienta y un farmacéutico", [
    ["f", "Frau Aydin", "Guten Tag. Ich habe seit gestern Husten.", "Buen día. Tengo tos desde ayer."],
    ["m", "Herr Neumann", "Haben Sie auch Fieber?", "¿También tiene fiebre?"],
    ["f", "Frau Aydin", "Nein, aber ich habe Halsschmerzen.", "No, pero tengo dolor de garganta."],
    ["m", "Herr Neumann", "Sind Sie allergisch gegen etwas?", "¿Es alérgica a algo?"],
    ["f", "Frau Aydin", "Ja, gegen Pollen.", "Sí, al polen."],
    ["m", "Herr Neumann", "Dann ist diese Packung gut. Es sind Tabletten.", "Entonces este envase es bueno. Son pastillas."],
    ["f", "Frau Aydin", "Wie oft nehme ich sie?", "¿Cuántas veces las tomo?"],
    ["m", "Herr Neumann", "Zweimal täglich, morgens und abends.", "Dos veces por día, mañana y noche."],
    ["f", "Frau Aydin", "Und das Rezept? Es ist für meine Tochter.", "¿Y la receta? Es para mi hija."],
    ["m", "Herr Neumann", "Das ist ein anderes Medikament. Moment, bitte.", "Es otro medicamento. Un momento, por favor."],
    ["f", "Frau Aydin", "Danke. Was kostet alles zusammen?", "Gracias. ¿Cuánto cuesta todo junto?"],
    ["m", "Herr Neumann", "Zwölf Euro fünfzig. Gute Besserung!", "Doce euros con cincuenta. ¡Que se mejore!"],
  ], [
    ch("¿Qué tiene Frau Aydin?", ["Tos y dolor de garganta", "Fiebre", "Una herida", "Nada"], "«Husten … Halsschmerzen»"),
    ch("¿A qué es alérgica?", ["Al polen", "A los gatos", "Al pan", "A nada"], "«Pollen»"),
    ch("¿Cuántas veces por día toma las pastillas?", ["Dos", "Una", "Cinco", "Ninguna"], "«zweimal täglich»"),
    ch("¿Cuánto cuesta todo?", ["Doce con cincuenta", "Un euro", "Cien euros", "Es gratis"], "«Zwölf Euro fünfzig»"),
    tf("Frau Aydin tiene fiebre.", false, "«Nein»"),
    tf("La receta es para su hija.", true, "«für meine Tochter»"),
  ]),
  "vorstellung-a2": listening("una entrevista larga", "Seguir una entrevista de trabajo larga.", "En la entrevista", "Una jefa y un candidato", [
    ["f", "Frau Dietz", "Guten Tag, Herr Said. Schön, dass Sie da sind.", "Buen día, señor Said. Qué bueno que vino."],
    ["m", "Herr Said", "Guten Tag. Danke für die Einladung.", "Buen día. Gracias por la invitación."],
    ["f", "Frau Dietz", "Sie haben sich um die Stelle beworben. Warum?", "Usted se postuló al puesto. ¿Por qué?"],
    ["m", "Herr Said", "Ich suche eine Stelle als Verkäufer. Ich arbeite gern mit Menschen.", "Busco un puesto de vendedor. Me gusta trabajar con gente."],
    ["f", "Frau Dietz", "Haben Sie Erfahrung?", "¿Tiene experiencia?"],
    ["m", "Herr Said", "Ja, ich habe Erfahrung im Verkauf. Seit drei Jahren.", "Sí, tengo experiencia en ventas. Hace tres años."],
    ["f", "Frau Dietz", "Wann können Sie anfangen?", "¿Cuándo puede empezar?"],
    ["m", "Herr Said", "Ich kann sofort anfangen.", "Puedo empezar de inmediato."],
    ["f", "Frau Dietz", "Das ist gut. Haben Sie Fragen?", "Eso es bueno. ¿Tiene preguntas?"],
    ["m", "Herr Said", "Ja. Wie viele Urlaubstage habe ich?", "Sí. ¿Cuántos días de vacaciones tengo?"],
    ["f", "Frau Dietz", "Sie haben dreißig Tage im Jahr.", "Tiene treinta días al año."],
    ["m", "Herr Said", "Vielen Dank. Ich freue mich auf Ihre Antwort.", "Muchas gracias. Espero su respuesta."],
  ], [
    ch("¿A qué puesto se postula?", ["Vendedor", "Médico", "Docente", "Chofer"], "«Verkäufer»"),
    ch("¿Cuántos años de experiencia tiene?", ["Tres", "Uno", "Diez", "Ninguno"], "«seit drei Jahren»"),
    ch("¿Cuándo puede empezar?", ["De inmediato", "En un año", "Nunca", "Mañana"], "«sofort»"),
    ch("¿Cuántos días de vacaciones tiene?", ["Treinta", "Cinco", "Cien", "Ninguno"], "«dreißig Tage»"),
    tf("A Herr Said le gusta trabajar con gente.", true, "«gern mit Menschen»"),
    tf("Herr Said no tiene experiencia.", false, "«Erfahrung im Verkauf»"),
  ]),
};

const T: Record<string, Lesson> = {
  "bankkarte-a2": thema("palabras del banco", "🏧", "Sumar palabras del banco.", ["Estas palabras aparecen al usar una tarjeta."], ["Banco."], [
    w("die Bankgebühr", "la comisión bancaria", "💶", "Die Bankgebühr steht auf der Rechnung.", "La comisión bancaria figura en la factura."),
    w("die Geheimzahl", "el código secreto", "🔢", "Die Geheimzahl darf niemand wissen.", "Nadie debe saber el código secreto."),
    w("das Tageslimit", "el límite diario", "📏", "Das Tageslimit liegt bei fünfhundert Euro.", "El límite diario es de quinientos euros."),
  ], [
    cz("Die ___ steht auf der Rechnung.", "La comisión bancaria figura en la factura.", ["Bankgebühr", "Geheimzahl", "Tageslimit", "Gabel"], "Bankgebühr", "Costo."),
    cz("Die ___ darf niemand wissen.", "Nadie debe saber el código secreto.", ["Geheimzahl", "Bankgebühr", "Tageslimit", "Suppe"], "Geheimzahl", "PIN."),
    { kind: "build", es: "El límite diario es de quinientos euros", answer: "Das Tageslimit liegt bei fünfhundert Euro", extra: ["Der", "liegen", "tausend"] },
    { kind: "write", es: "Decí que nadie debe saber el código secreto.", references: ["Die Geheimzahl darf niemand wissen", "Die Geheimzahl darf niemand wissen."] },
    { kind: "dictation", de: "Die Bankgebühr steht auf der Rechnung", es: "La comisión bancaria figura en la factura" },
  ], "En el banco", "Dos clientes hablan", [
    ["f", "Lea", "Die Bankgebühr steht auf der Rechnung.", "La comisión bancaria figura en la factura."],
    ["m", "Tom", "Das Tageslimit liegt bei fünfhundert Euro. Die Geheimzahl darf niemand wissen.", "El límite diario es de quinientos euros. Nadie debe saber el código secreto."],
    ["f", "Lea", "Das weiß ich.", "Eso lo sé."],
  ], [
    ch("¿Dónde figura la comisión?", ["En la factura", "En la tarjeta", "En la puerta", "En el cajero"], "«auf der Rechnung»"),
    ch("¿Cuánto es el límite diario?", ["Quinientos euros", "Cien euros", "Mil euros", "Diez euros"], "«fünfhundert Euro»"),
    tf("Lea conoce la regla.", true, "«Das weiß ich»"),
  ]),
  "wohnungssuche-a2": thema("palabras de vivienda", "🛋️", "Sumar palabras de la búsqueda de vivienda.", ["Estas palabras aparecen en avisos de alquiler."], ["Vivienda."], [
    w("die Wohnfläche", "la superficie habitable", "📐", "Die Wohnfläche beträgt sechzig Quadratmeter.", "La superficie habitable es de sesenta metros cuadrados."),
    w("der Besichtigungstermin", "la fecha de la visita", "📅", "Der Besichtigungstermin ist am Samstag.", "La fecha de la visita es el sábado."),
    w("die Treppenhauslampe", "la luz de la escalera", "💡", "Die Treppenhauslampe ist kaputt.", "La luz de la escalera está rota."),
  ], [
    cz("Die ___ beträgt sechzig Quadratmeter.", "La superficie habitable es de sesenta metros cuadrados.", ["Wohnfläche", "Hausnummer", "Besichtigungstermin", "Gabel"], "Wohnfläche", "Tamaño."),
    cz("Die ___ ist kaputt.", "La luz de la escalera está rota.", ["Treppenhauslampe", "Wohnfläche", "Besichtigungstermin", "Suppe"], "Treppenhauslampe", "Alumbrado."),
    { kind: "build", es: "La fecha de la visita es el sábado", answer: "Der Besichtigungstermin ist am Samstag", extra: ["Die", "sind", "Montag"] },
    { kind: "write", es: "Decí que la luz de la escalera está rota.", references: ["Die Treppenhauslampe ist kaputt", "Die Treppenhauslampe ist kaputt."] },
    { kind: "dictation", de: "Die Wohnfläche beträgt sechzig Quadratmeter", es: "La superficie habitable es de sesenta metros cuadrados" },
  ], "En la calle", "Dos personas buscan la casa", [
    ["f", "Eva", "Die Treppenhauslampe ist kaputt.", "La luz de la escalera está rota."],
    ["m", "Jan", "Der Besichtigungstermin ist am Samstag. Die Wohnfläche beträgt sechzig Quadratmeter.", "La fecha de la visita es el sábado. La superficie habitable es de sesenta metros cuadrados."],
    ["f", "Eva", "Das ist genug für uns.", "Eso es suficiente para nosotros."],
  ], [
    ch("¿Qué está rota?", ["La luz de la escalera", "La puerta", "La ventana", "El timbre"], "«Treppenhauslampe»"),
    ch("¿Cuándo es la visita?", ["El sábado", "El lunes", "Hoy", "Nunca"], "«am Samstag»"),
    tf("Para ellos es suficiente espacio.", true, "«genug für uns»"),
  ]),
  "apotheke-a2": thema("palabras de farmacia", "💊", "Sumar palabras de farmacia.", ["Estas palabras aparecen al comprar remedios."], ["Farmacia."], [
    w("die Packungsbeilage", "el prospecto", "📄", "Die Packungsbeilage erklärt die Dosis.", "El prospecto explica la dosis."),
    w("die Wundsalbe", "la pomada para heridas", "🩹", "Die Wundsalbe liegt im Bad.", "La pomada para heridas está en el baño."),
    w("der Hustentee", "el té para la tos", "🍵", "Der Hustentee hilft gegen den Husten.", "El té para la tos ayuda contra la tos."),
  ], [
    cz("Die ___ erklärt die Dosis.", "El prospecto explica la dosis.", ["Packungsbeilage", "Hausnummer", "Rechnung", "Gabel"], "Packungsbeilage", "Papel dentro de la caja."),
    cz("Die ___ liegt im Bad.", "La pomada para heridas está en el baño.", ["Wundsalbe", "Hustentee", "Packungsbeilage", "Suppe"], "Wundsalbe", "Para curar."),
    { kind: "build", es: "El té para la tos ayuda contra la tos", answer: "Der Hustentee hilft gegen den Husten", extra: ["Die", "helfen", "Fieber"] },
    { kind: "write", es: "Decí que el prospecto explica la dosis.", references: ["Die Packungsbeilage erklärt die Dosis", "Die Packungsbeilage erklärt die Dosis."] },
    { kind: "dictation", de: "Die Wundsalbe liegt im Bad", es: "La pomada para heridas está en el baño" },
  ], "En casa", "Dos compañeros de piso", [
    ["m", "Tom", "Die Wundsalbe liegt im Bad.", "La pomada para heridas está en el baño."],
    ["f", "Lea", "Die Packungsbeilage erklärt die Dosis. Der Hustentee hilft gegen den Husten.", "El prospecto explica la dosis. El té para la tos ayuda contra la tos."],
    ["m", "Tom", "Dann mache ich Tee.", "Entonces preparo té."],
  ], [
    ch("¿Dónde está la pomada?", ["En el baño", "En la cocina", "En el auto", "En la calle"], "«im Bad»"),
    ch("¿Qué explica el prospecto?", ["La dosis", "El precio", "El clima", "La hora"], "«Dosis»"),
    tf("Tom prepara té.", true, "«mache ich Tee»"),
  ]),
  "vorstellung-a2": thema("palabras de trabajo", "💼", "Sumar palabras de postulación.", ["Estas palabras aparecen al buscar trabajo."], ["Trabajo."], [
    w("die Bewerbungsunterlage", "el documento de postulación", "📁", "Die Bewerbungsunterlage liegt im Briefumschlag.", "El documento de postulación está en el sobre."),
    w("der Arbeitsbeginn", "el inicio del trabajo", "✍️", "Der Arbeitsbeginn ist nächste Woche.", "El inicio del trabajo es la semana próxima."),
    w("das Probearbeiten", "el día de prueba", "🧪", "Das Probearbeiten dauert einen Tag.", "El día de prueba dura un día."),
  ], [
    cz("Die ___ liegt im Briefumschlag.", "El documento de postulación está en el sobre.", ["Bewerbungsunterlage", "Arbeitsvertrag", "Probearbeiten", "Gabel"], "Bewerbungsunterlage", "Papeles."),
    cz("Der ___ ist nächste Woche.", "El inicio del trabajo es la semana próxima.", ["Arbeitsbeginn", "Bewerbungsunterlage", "Probearbeiten", "Suppe"], "Arbeitsbeginn", "Primer día."),
    { kind: "build", es: "El día de prueba dura un día", answer: "Das Probearbeiten dauert einen Tag", extra: ["Der", "dauern", "Monat"] },
    { kind: "write", es: "Decí que el inicio del trabajo es la semana próxima.", references: ["Der Arbeitsbeginn ist nächste Woche", "Der Arbeitsbeginn ist nächste Woche."] },
    { kind: "dictation", de: "Die Bewerbungsunterlage liegt im Briefumschlag", es: "El documento de postulación está en el sobre" },
  ], "En la oficina", "Una jefa y un candidato", [
    ["f", "Frau Dietz", "Die Bewerbungsunterlage liegt im Briefumschlag.", "El documento de postulación está en el sobre."],
    ["m", "Herr Said", "Das Probearbeiten dauert einen Tag. Der Arbeitsbeginn ist nächste Woche.", "El día de prueba dura un día. El inicio del trabajo es la semana próxima."],
    ["f", "Frau Dietz", "Genau. Das passt gut.", "Exacto. Eso viene bien."],
  ], [
    ch("¿Dónde están los papeles?", ["En el sobre", "En la mesa", "En el auto", "En casa"], "«im Briefumschlag»"),
    ch("¿Cuánto dura el día de prueba?", ["Un día", "Un mes", "Una hora", "Un año"], "«einen Tag»"),
    tf("El inicio del trabajo es la semana próxima.", true, "«nächste Woche»"),
  ]),
};

const F = {
  "bankkarte-a2": { prompt: "Escribí qué le decís al banco si perdés tu tarjeta: qué pasó, qué hiciste, qué necesitás y qué preguntás sobre el costo.", focus: ["Ich habe meine Karte verloren / Die Karte funktioniert nicht", "Ich habe die Karte gesperrt / Ich brauche eine neue PIN", "Wie hoch ist die Gebühr? / Ich möchte Geld überweisen"], minSentences: 4 },
  "wohnungssuche-a2": { prompt: "Escribí un mensaje a un propietario por un departamento: qué buscás, qué preguntás (muebles, piso, depósito) y cuándo querés verlo.", focus: ["Ich suche eine Wohnung zur Miete / Ist die Wohnung möbliert?", "Wann kann ich die Wohnung besichtigen?", "Die Kaution beträgt … / Ich möchte die Wohnung mieten"], minSentences: 4 },
  "apotheke-a2": { prompt: "Escribí qué le decís a un farmacéutico: tus síntomas, qué necesitás, tus alergias y cómo tomás el remedio.", focus: ["Ich habe seit gestern Husten / Ich brauche etwas gegen Halsschmerzen", "Ich bin allergisch gegen Pollen", "Ich nehme diese Tabletten zweimal täglich / Das Rezept ist für …"], minSentences: 4 },
  "vorstellung-a2": { prompt: "Escribí cómo te presentarías en una entrevista: a qué puesto te postulás, tu experiencia, cuándo podés empezar y una pregunta.", focus: ["Ich habe mich um eine Stelle beworben", "Ich habe Erfahrung im … / Ich kann sofort anfangen", "Wie viele Urlaubstage habe ich?"], minSentences: 4 },
};

export const PACK_LEBEN_26: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
