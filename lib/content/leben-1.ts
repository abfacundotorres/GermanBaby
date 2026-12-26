// «Leben in Deutschland» (1): trámites, vivienda y salud. Alemán práctico para B1.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Trámites
  unit("behoerden", "Trámites y oficinas", "🏛️", "B1", "Registro de domicilio, permisos, títulos y asesoramiento: lo que hay que decir y entender en una oficina alemana.", [
    lesson("b1-anmeldung", "Registrar el domicilio", "Entender y decir lo básico de la Anmeldung: domicilio, mudanza, certificado y turno.", "🪪", [
      v("der Wohnsitz", "el domicilio", "🏠", "Ihren Wohnsitz müssen Sie anmelden.", "Tiene que registrar su domicilio."),
      v("die Meldepflicht", "la obligación de registrarse", "⚖️", "In Deutschland gilt die Meldepflicht.", "En Alemania rige la obligación de registrarse.", "Tras mudarte tenés pocas semanas para registrar el nuevo domicilio."),
      v("die Ummeldung", "el cambio de domicilio registrado", "🔄", "Nach dem Umzug folgt die Ummeldung.", "Después de la mudanza viene el cambio de domicilio."),
      v("die Abmeldung", "la baja de domicilio", "👋", "Bei einem Umzug ins Ausland brauchen Sie eine Abmeldung.", "Si se muda al exterior necesita una baja de domicilio."),
      v("die Wohnungsgeberbestätigung", "la constancia del propietario", "✍️", "Die Wohnungsgeberbestätigung bekommen Sie vom Vermieter.", "La constancia del propietario se la da el propietario del departamento."),
      v("die Meldebescheinigung", "el certificado de domicilio", "📄", "Die Bank verlangt eine Meldebescheinigung.", "El banco pide un certificado de domicilio."),
      v("der Personalausweis", "el documento de identidad", "🪪", "Bitte legen Sie Ihren Personalausweis vor.", "Por favor, presente su documento."),
      v("das Bürgeramt", "la oficina de atención ciudadana", "🏛️", "Wir haben einen Termin im Bürgeramt.", "Tenemos un turno en la oficina ciudadana."),
      v("die Terminvergabe", "la asignación de turnos", "📅", "Die Terminvergabe läuft nur online.", "Los turnos se dan solo por internet."),
    ], [
      cz("Nach dem Umzug folgt die ___ beim Bürgeramt.", "Después de la mudanza viene el cambio de domicilio en la oficina ciudadana.", ["Ummeldung", "Terminvergabe", "Abmeldung", "Meldepflicht"], "Ummeldung", "«die Ummeldung» = registrar el domicilio nuevo."),
      cz("Die ___ bekomme ich vom Vermieter.", "La constancia la recibo del propietario.", ["Wohnungsgeberbestätigung", "Meldebescheinigung", "Terminvergabe", "Ummeldung"], "Wohnungsgeberbestätigung", "Es el papel donde el propietario confirma que vivís ahí."),
      cz("Für das Konto brauche ich eine ___.", "Para la cuenta necesito un certificado de domicilio.", ["Meldebescheinigung", "Meldepflicht", "Abmeldung", "Terminvergabe"], "Meldebescheinigung", "Es el certificado que te dan después de registrarte."),
      cz("In Deutschland gilt die ___: Sie müssen sich anmelden.", "En Alemania rige la obligación de registrarse: tiene que anotarse.", ["Meldepflicht", "Terminvergabe", "Abmeldung", "Bescheinigung"], "Meldepflicht", "«Meldepflicht» = deber de comunicar el domicilio."),
      { kind: "build", es: "Ya tengo un turno en la oficina ciudadana", answer: "Ich habe schon einen Termin im Bürgeramt", extra: ["eine", "bin", "Amt"] },
      { kind: "write", es: "Decí que necesitás tu documento y la constancia del propietario.", references: ["Ich brauche meinen Personalausweis und die Wohnungsgeberbestätigung", "Ich brauche die Wohnungsgeberbestätigung und meinen Personalausweis"] },
      { kind: "dictation", de: "Die Anmeldung ist Pflicht", es: "El registro es obligatorio" },
      { kind: "speak", de: "Ich möchte meinen Wohnsitz ummelden", es: "Quisiera cambiar mi domicilio registrado" },
    ], "En la oficina ciudadana", "Una empleada atiende a un hombre que acaba de mudarse", [
      ["f", "Frau Kern", "Guten Tag. Sie haben die Nummer einundvierzig. Was kann ich für Sie tun?", "Buenos días. Tiene el número cuarenta y uno. ¿En qué puedo ayudarle?"],
      ["m", "Herr Silva", "Guten Tag. Ich bin gerade umgezogen und möchte meinen Wohnsitz ummelden.", "Buenos días. Me acabo de mudar y quisiera cambiar mi domicilio registrado."],
      ["f", "Frau Kern", "Haben Sie das Formular ausgefüllt? Und die Wohnungsgeberbestätigung dabei?", "¿Completó el formulario? ¿Y trae la constancia del propietario?"],
      ["m", "Herr Silva", "Ja, hier ist alles. Mein Personalausweis liegt auch dabei.", "Sí, acá está todo. Mi documento también está."],
      ["f", "Frau Kern", "Sehr gut. Die Meldebescheinigung bekommen Sie sofort. Es kostet keine Gebühr.", "Muy bien. El certificado se lo damos enseguida. No tiene costo."],
    ], [
      ch("¿Qué quiere hacer el señor Silva?", ["Cambiar su domicilio registrado", "Pedir un pasaporte", "Pagar una multa", "Cambiar de trabajo"], "«Wohnsitz ummelden»"),
      ch("¿Qué trae además del formulario?", ["La constancia del propietario y su documento", "Una foto", "El contrato de trabajo", "Dinero"], "«Wohnungsgeberbestätigung … Personalausweis»"),
      tf("El trámite tiene un costo alto.", false, "«Es kostet keine Gebühr»"),
    ], ["En Alemania, quien se muda tiene que registrar el domicilio nuevo en pocas semanas. Sin el certificado no se puede abrir una cuenta ni firmar muchos contratos. Esta lección te da las palabras de ese trámite."]),

    lesson("b1-aufenthalt", "Permisos, títulos y asesoramiento", "Hablar de permisos de residencia, cursos de integración y reconocimiento de estudios.", "🛂", [
      v("der Aufenthaltstitel", "el permiso de residencia", "🛂", "Mein Aufenthaltstitel gilt zwei Jahre.", "Mi permiso de residencia vale dos años.", "Es el nombre general del permiso; hay varios tipos."),
      v("die Niederlassungserlaubnis", "el permiso de residencia permanente", "🏡", "Nach fünf Jahren kann man eine Niederlassungserlaubnis beantragen.", "Después de cinco años se puede solicitar la residencia permanente."),
      v("der Integrationskurs", "el curso de integración", "🏫", "Im Integrationskurs lernt man Deutsch und etwas über das Land.", "En el curso de integración se aprende alemán y algo sobre el país."),
      v("das Sprachzertifikat", "el certificado de idioma", "🎓", "Für die Stelle brauche ich ein Sprachzertifikat.", "Para el puesto necesito un certificado de idioma."),
      v("der Berufsabschluss", "el título profesional", "👷", "Mein Berufsabschluss stammt aus Argentinien.", "Mi título profesional es de Argentina."),
      v("die Zeugnisanerkennung", "el reconocimiento de títulos", "📜", "Die Zeugnisanerkennung dauert mehrere Monate.", "El reconocimiento de títulos demora varios meses."),
      v("die Beratungsstelle", "el centro de asesoramiento", "💬", "Die Beratungsstelle hilft bei Formularen.", "El centro de asesoramiento ayuda con los formularios."),
      v("das Jobcenter", "el centro de empleo", "💼", "Im Jobcenter bekommt man Hilfe bei der Arbeitssuche.", "En el centro de empleo se recibe ayuda para buscar trabajo."),
      v("das Sozialamt", "la oficina de asistencia social", "🤝", "Das Sozialamt prüft den Antrag auf Unterstützung.", "La oficina de asistencia social revisa la solicitud de ayuda."),
    ], [
      cz("Nach fünf Jahren kann man eine ___ beantragen.", "Después de cinco años se puede solicitar la residencia permanente.", ["Niederlassungserlaubnis", "Beratungsstelle", "Zeugnisanerkennung", "Terminvergabe"], "Niederlassungserlaubnis", "Es la residencia sin límite de tiempo."),
      cz("Im ___ lernt man Deutsch und etwas über die Gesetze.", "En el curso de integración se aprende alemán y algo sobre las leyes.", ["Integrationskurs", "Jobcenter", "Sozialamt", "Aufenthaltstitel"], "Integrationskurs", "«der Integrationskurs» = curso de idioma y de orientación."),
      cz("Mein Berufsabschluss muss noch ___ werden.", "Mi título profesional todavía tiene que ser reconocido.", ["anerkannt", "angemeldet", "abgemeldet", "verglichen"], "anerkannt", "Pasivo con werden: «anerkannt werden» = reconocerse."),
      cz("Bei Fragen hilft Ihnen die ___.", "Ante dudas le ayuda el centro de asesoramiento.", ["Beratungsstelle", "Niederlassungserlaubnis", "Meldepflicht", "Wohnsitz"], "Beratungsstelle", "«die Beratungsstelle» = lugar donde te asesoran."),
      { kind: "build", es: "Mi permiso de residencia vale dos años", answer: "Mein Aufenthaltstitel gilt zwei Jahre", extra: ["gelten", "Meinen", "Monat"] },
      { kind: "write", es: "Decí que necesitás un certificado de idioma para el trabajo.", references: ["Ich brauche ein Sprachzertifikat für die Arbeit", "Für die Arbeit brauche ich ein Sprachzertifikat"] },
      { kind: "dictation", de: "Die Zeugnisanerkennung dauert lange", es: "El reconocimiento de títulos demora mucho" },
      { kind: "speak", de: "Ich möchte einen Integrationskurs besuchen", es: "Quisiera hacer un curso de integración" },
    ], "Una consulta de asesoramiento", "Una mujer pregunta por el reconocimiento de su título", [
      ["f", "Frau Lima", "Guten Morgen. Ich habe meinen Berufsabschluss in Argentinien gemacht. Kann man ihn hier anerkennen lassen?", "Buenos días. Hice mi título profesional en Argentina. ¿Se puede hacer reconocer acá?"],
      ["m", "Herr Brandt", "Ja, das ist möglich. Sie brauchen beglaubigte Kopien Ihrer Zeugnisse und ein Sprachzertifikat.", "Sí, es posible. Necesita copias certificadas de sus certificados y un certificado de idioma."],
      ["f", "Frau Lima", "Wie lange dauert die Zeugnisanerkennung?", "¿Cuánto demora el reconocimiento de títulos?"],
      ["m", "Herr Brandt", "Ungefähr drei Monate. In dieser Zeit können Sie schon einen Integrationskurs besuchen.", "Aproximadamente tres meses. En ese tiempo ya puede hacer un curso de integración."],
      ["f", "Frau Lima", "Und wo bekomme ich Hilfe bei der Arbeitssuche?", "¿Y dónde recibo ayuda para buscar trabajo?"],
      ["m", "Herr Brandt", "Im Jobcenter. Ich schreibe Ihnen die Adresse auf.", "En el centro de empleo. Le anoto la dirección."],
    ], [
      ch("¿Dónde hizo la señora Lima su título?", ["En Argentina", "En Alemania", "En España", "En Austria"], "«in Argentinien»"),
      ch("¿Cuánto demora el reconocimiento?", ["Unos tres meses", "Un día", "Cinco años", "Una semana"], "«Ungefähr drei Monate»"),
      tf("Tiene que esperar el reconocimiento antes de hacer un curso.", false, "«In dieser Zeit können Sie schon …»"),
    ], ["Los permisos y los títulos son lo que más preguntas genera al llegar a un país. Aprendés a nombrar cada papel y a entender qué oficina se ocupa de qué."]),
  ], "Sos un asesor paciente de un centro de atención a recién llegados en una ciudad alemana. Atendés al usuario de usted (Sie): preguntás qué trámite necesita (domicilio, permiso, reconocimiento de título, curso de integración), le explicás qué documentos hacen falta y qué oficina corresponde, y confirmás el siguiente paso.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buenos días! ¿En qué puedo ayudarle?"),

  // ───────────────────────── Vivienda
  unit("wohnen-de", "Alquilar en Alemania", "🔑", "B1", "Contrato de alquiler, costos, mudanza y convivencia en el edificio: el vocabulario que se usa de verdad.", [
    lesson("b1-mieten", "Alquilar un departamento", "Entender un aviso y un contrato de alquiler alemán: precios, garantías y entrega.", "🔑", [
      v("die Kaltmiete", "el alquiler sin gastos", "💶", "Die Kaltmiete beträgt siebenhundert Euro.", "El alquiler sin gastos es de setecientos euros.", "Es el alquiler «puro», sin calefacción ni gastos."),
      v("die Warmmiete", "el alquiler con gastos", "🔥", "Die Warmmiete liegt bei neunhundert Euro.", "El alquiler con gastos ronda los novecientos euros.", "Incluye calefacción y gastos del edificio."),
      v("der Mietvertrag", "el contrato de alquiler", "📃", "Lesen Sie den Mietvertrag genau.", "Lea el contrato de alquiler con atención."),
      v("der Mietspiegel", "el índice de alquileres de la zona", "📊", "Der Mietspiegel zeigt, was in der Gegend üblich ist.", "El índice de alquileres muestra qué es habitual en la zona."),
      v("die Schufa", "el informe de solvencia", "📈", "Viele Vermieter verlangen eine Schufa-Auskunft.", "Muchos propietarios piden un informe de solvencia."),
      v("der Vormieter", "el inquilino anterior", "↩️", "Der Vormieter hat die Küche dagelassen.", "El inquilino anterior dejó la cocina."),
      v("der Nachmieter", "el inquilino siguiente", "↪️", "Ich suche einen Nachmieter für meine Wohnung.", "Busco un inquilino que me suceda en el departamento."),
      v("die Untermiete", "el subalquiler", "🔀", "Untermiete ist nur mit Erlaubnis des Vermieters möglich.", "El subalquiler solo es posible con permiso del propietario."),
      v("das Übergabeprotokoll", "el acta de entrega", "📝", "Im Übergabeprotokoll steht jeder Schaden.", "En el acta de entrega figura cada daño."),
    ], [
      cz("Die ___ ist niedriger als die Warmmiete.", "El alquiler sin gastos es menor que el alquiler con gastos.", ["Kaltmiete", "Untermiete", "Schufa", "Vormieter"], "Kaltmiete", "Sin calefacción ni gastos, el alquiler es más bajo."),
      cz("Im ___ steht, in welchem Zustand die Wohnung ist.", "En el acta de entrega figura en qué estado está el departamento.", ["Übergabeprotokoll", "Mietspiegel", "Nachmieter", "Mietvertrag"], "Übergabeprotokoll", "Se firma al recibir y al devolver las llaves."),
      cz("Viele Vermieter verlangen eine ___.", "Muchos propietarios piden un informe de solvencia.", ["Schufa", "Untermiete", "Warmmiete", "Kaltmiete"], "Schufa", "La Schufa es el informe de solvencia."),
      cz("Mein ___ hat mir die Lampen verkauft.", "Mi inquilino anterior me vendió las lámparas.", ["Vormieter", "Nachmieter", "Vermieter", "Untermieter"], "Vormieter", "«der Vormieter» vivió antes que vos."),
      { kind: "build", es: "Lea el contrato de alquiler con atención", answer: "Lesen Sie den Mietvertrag genau", extra: ["liest", "Mietspiegel", "ihn"] },
      { kind: "write", es: "Preguntá si la Warmmiete incluye la calefacción.", references: ["Ist die Heizung in der Warmmiete enthalten", "Ist die Heizung in der Warmmiete dabei", "Gehört die Heizung zur Warmmiete"] },
      { kind: "dictation", de: "Wir brauchen eine Schufa-Auskunft", es: "Necesitamos un informe de solvencia" },
      { kind: "speak", de: "Wie hoch ist die Kaltmiete", es: "¿De cuánto es el alquiler sin gastos?" },
    ], "Una visita al departamento", "Una pareja habla con la propietaria", [
      ["f", "Frau Dietz", "Die Kaltmiete beträgt sechshundertfünfzig Euro. Dazu kommen die Nebenkosten.", "El alquiler sin gastos es de seiscientos cincuenta euros. A eso se suman los gastos."],
      ["m", "Herr Tanaka", "Und wie hoch ist die Warmmiete insgesamt?", "¿Y de cuánto es el alquiler con gastos en total?"],
      ["f", "Frau Dietz", "Ungefähr siebenhundertachtzig. Ich brauche noch eine Schufa-Auskunft von Ihnen.", "Alrededor de setecientos ochenta. Necesito además un informe de solvencia suyo."],
      ["m", "Herr Tanaka", "Die bringe ich morgen vorbei. Hat der Vormieter die Küche dagelassen?", "Se lo traigo mañana. ¿El inquilino anterior dejó la cocina?"],
      ["f", "Frau Dietz", "Ja, sie steht im Übergabeprotokoll. Den Mietvertrag unterschreiben wir nächste Woche.", "Sí, figura en el acta de entrega. El contrato de alquiler lo firmamos la semana próxima."],
    ], [
      ch("¿De cuánto es el alquiler sin gastos?", ["650 euros", "780 euros", "500 euros", "900 euros"], "«sechshundertfünfzig»"),
      ch("¿Qué documento tiene que traer el señor Tanaka?", ["Un informe de solvencia", "Su pasaporte", "Una foto", "El contrato de trabajo"], "«Schufa-Auskunft»"),
      tf("El contrato se firma hoy.", false, "«nächste Woche»"),
    ], ["Un aviso alemán separa alquiler «frío» y «caliente». Entender la diferencia, y qué papeles te piden, te ahorra sorpresas al firmar."]),

    lesson("b1-nebenkosten", "Gastos, aumentos y reclamos", "Hablar de la liquidación de gastos, los aumentos de alquiler y los problemas con el departamento.", "🧾", [
      v("die Nebenkostenabrechnung", "la liquidación de gastos", "🧾", "Die Nebenkostenabrechnung kommt einmal im Jahr.", "La liquidación de gastos llega una vez por año."),
      v("die Heizkostenabrechnung", "la liquidación de calefacción", "🔥", "Die Heizkostenabrechnung war diesmal hoch.", "La liquidación de calefacción fue alta esta vez."),
      v("der Zählerstand", "la lectura del medidor", "🔢", "Notieren Sie den Zählerstand beim Einzug.", "Anote la lectura del medidor al mudarse."),
      v("die Mieterhöhung", "el aumento del alquiler", "📈", "Die Mieterhöhung muss schriftlich mitgeteilt werden.", "El aumento del alquiler debe comunicarse por escrito."),
      v("die Mietminderung", "la reducción del alquiler", "📉", "Bei Schimmel ist eine Mietminderung möglich.", "Si hay moho es posible reducir el alquiler."),
      v("der Eigenbedarf", "la necesidad propia (del propietario)", "🏠", "Der Vermieter kündigt wegen Eigenbedarf.", "El propietario rescinde por necesidad propia.", "Un propietario puede pedir el departamento si lo necesita para sí o su familia."),
      v("die Schönheitsreparaturen", "las reparaciones de pintura al salir", "🎨", "Wer zahlt die Schönheitsreparaturen beim Auszug?", "¿Quién paga las reparaciones de pintura al irse?"),
      v("der Mieterverein", "la asociación de inquilinos", "🛡️", "Der Mieterverein berät bei Streit mit dem Vermieter.", "La asociación de inquilinos asesora en conflictos con el propietario."),
      v("die Hausverwaltung", "la administración del edificio", "🏢", "Die Hausverwaltung hat den Aufzug repariert.", "La administración del edificio arregló el ascensor."),
    ], [
      cz("Die ___ kommt einmal im Jahr mit der Post.", "La liquidación de gastos llega una vez por año por correo.", ["Nebenkostenabrechnung", "Mietminderung", "Mieterhöhung", "Schufa"], "Nebenkostenabrechnung", "Es la cuenta anual de los gastos del edificio."),
      cz("Bei Schimmel kann man eine ___ verlangen.", "Si hay moho se puede exigir una reducción del alquiler.", ["Mietminderung", "Mieterhöhung", "Untermiete", "Warmmiete"], "Mietminderung", "«Minderung» = reducción."),
      cz("Der Vermieter will die Wohnung wegen ___ zurück.", "El propietario quiere el departamento de vuelta por necesidad propia.", ["Eigenbedarf", "Zählerstand", "Mieterverein", "Hausverwaltung"], "Eigenbedarf", "Quiere vivir él o su familia."),
      cz("Wenden Sie sich bei Streit an den ___.", "Ante un conflicto diríjase a la asociación de inquilinos.", ["Mieterverein", "Zählerstand", "Nachmieter", "Vormieter"], "Mieterverein", "Es la organización que defiende a los inquilinos."),
      { kind: "build", es: "Anote la lectura del medidor al mudarse", answer: "Notieren Sie den Zählerstand beim Einzug", extra: ["notiert", "Auszug", "dem"] },
      { kind: "write", es: "Decí que la liquidación de gastos te parece demasiado alta.", references: ["Die Nebenkostenabrechnung ist mir zu hoch", "Die Nebenkostenabrechnung finde ich zu hoch", "Ich finde die Nebenkostenabrechnung zu hoch"] },
      { kind: "dictation", de: "Die Mieterhöhung ist zu hoch", es: "El aumento del alquiler es demasiado alto" },
      { kind: "speak", de: "Ich möchte mit der Hausverwaltung sprechen", es: "Quisiera hablar con la administración del edificio" },
    ], "Una carta preocupante", "Dos vecinos hablan de una carta del propietario", [
      ["f", "Frau Weiss", "Ich habe eine Mieterhöhung bekommen. Zweihundert Euro mehr im Jahr!", "Recibí un aumento de alquiler. ¡Doscientos euros más por año!"],
      ["m", "Herr Özdemir", "Hast du die Nebenkostenabrechnung angeschaut? Manchmal sind dort Fehler.", "¿Miraste la liquidación de gastos? A veces hay errores ahí."],
      ["f", "Frau Weiss", "Noch nicht. Ich muss den Zählerstand kontrollieren.", "Todavía no. Tengo que controlar la lectura del medidor."],
      ["m", "Herr Özdemir", "Frag auch beim Mieterverein nach. Die helfen kostenlos beim ersten Gespräch.", "Preguntá también en la asociación de inquilinos. Ayudan gratis en la primera consulta."],
      ["f", "Frau Weiss", "Gute Idee. Ich rufe die Hausverwaltung an und frage nach.", "Buena idea. Llamo a la administración y pregunto."],
    ], [
      ch("¿Qué recibió la señora Weiss?", ["Un aumento de alquiler", "Una multa", "Un contrato", "Una invitación"], "«Mieterhöhung bekommen»"),
      ch("¿Qué debe controlar primero?", ["La lectura del medidor", "El pasaporte", "El contrato de trabajo", "La puerta"], "«Zählerstand kontrollieren»"),
      tf("La asociación de inquilinos cobra mucho la primera consulta.", false, "«helfen kostenlos beim ersten Gespräch»"),
    ], ["Los gastos y los aumentos son motivo de muchas disputas entre inquilinos y propietarios. Estas palabras te permiten leer la carta, controlarla y reclamar."]),
  ], "Sos una vecina amable de un edificio de departamentos en una ciudad alemana. Tuteás al usuario (du). Hablás de gastos, de la administración, de un aumento de alquiler o de normas de convivencia, y le recomendás qué hacer.", "Hallo! Du bist neu im Haus, oder? Brauchst du Hilfe?", "¡Hola! Sos nuevo en el edificio, ¿no? ¿Necesitás ayuda?"),

  // ───────────────────────── Salud
  unit("gesundheit-de", "Médico y seguro de salud", "🩺", "B1", "Sacar un turno, entender el sistema de seguro, las recetas, las licencias y las urgencias en Alemania.", [
    lesson("b1-arztbesuch", "Seguro, turno y consulta", "Moverte por el sistema de salud alemán: tarjeta, sala de espera, certificados y vacunas.", "🩺", [
      v("die Krankenversicherung", "el seguro de salud", "🛡️", "In Deutschland ist die Krankenversicherung Pflicht.", "En Alemania el seguro de salud es obligatorio."),
      v("die Versichertenkarte", "la tarjeta del seguro", "💳", "Bitte zeigen Sie Ihre Versichertenkarte.", "Muestre su tarjeta del seguro, por favor."),
      v("das Wartezimmer", "la sala de espera", "🪑", "Im Wartezimmer sind noch viele Patienten.", "En la sala de espera todavía hay muchos pacientes."),
      v("die Krankschreibung", "la licencia por enfermedad", "🤒", "Für die Krankschreibung brauchen Sie einen Arzt.", "Para la licencia por enfermedad necesita un médico."),
      v("das Attest", "el certificado médico", "📄", "Die Schule verlangt ein Attest.", "La escuela pide un certificado médico."),
      v("der Hausbesuch", "la visita a domicilio", "🏠", "Bei hohem Fieber macht der Arzt einen Hausbesuch.", "Con fiebre alta el médico hace una visita a domicilio."),
      v("der Impfpass", "la libreta de vacunas", "💉", "Bringen Sie bitte Ihren Impfpass mit.", "Traiga su libreta de vacunas, por favor."),
      v("die Zuzahlung", "el copago", "💶", "Für das Medikament fällt eine Zuzahlung an.", "Por el medicamento hay que pagar un copago."),
      v("die Pflegeversicherung", "el seguro de cuidados", "🧓", "Die Pflegeversicherung hilft bei Pflegebedürftigkeit.", "El seguro de cuidados ayuda cuando se necesita asistencia permanente."),
    ], [
      cz("Beim Arzt zeige ich immer meine ___.", "En el médico siempre muestro mi tarjeta del seguro.", ["Versichertenkarte", "Zuzahlung", "Krankschreibung", "Pflegeversicherung"], "Versichertenkarte", "Con ella el consultorio factura a la aseguradora."),
      cz("Mein Chef will eine ___ von der Ärztin sehen.", "Mi jefe quiere ver una licencia por enfermedad de la médica.", ["Krankschreibung", "Zuzahlung", "Wartezimmer", "Versichertenkarte"], "Krankschreibung", "La licencia que justifica la falta."),
      cz("Für das Medikament muss ich eine ___ zahlen.", "Por el medicamento tengo que pagar un copago.", ["Zuzahlung", "Krankschreibung", "Pflegeversicherung", "Krankenversicherung"], "Zuzahlung", "Un monto que pagás vos aunque el seguro cubra el resto."),
      cz("Nehmen Sie Platz, bitte, im ___.", "Tome asiento, por favor, en la sala de espera.", ["Wartezimmer", "Hausbesuch", "Attest", "Impfpass"], "Wartezimmer", "«das Wartezimmer» = sala de espera."),
      { kind: "build", es: "Traiga su libreta de vacunas", answer: "Bringen Sie bitte Ihren Impfpass mit", extra: ["bringt", "Attest", "ihn"] },
      { kind: "write", es: "Decí que necesitás un certificado médico para tu trabajo.", references: ["Ich brauche ein Attest für meine Arbeit", "Für meine Arbeit brauche ich ein Attest", "Ich brauche ein Attest für die Arbeit"] },
      { kind: "dictation", de: "In Deutschland ist die Krankenversicherung Pflicht", es: "En Alemania el seguro de salud es obligatorio" },
      { kind: "speak", de: "Ich brauche eine Krankschreibung", es: "Necesito una licencia por enfermedad" },
    ], "En el consultorio", "Una recepcionista atiende a un paciente nuevo", [
      ["f", "Frau Haas", "Guten Tag. Haben Sie Ihre Versichertenkarte dabei?", "Buenos días. ¿Trae su tarjeta del seguro?"],
      ["m", "Herr Costa", "Ja, hier. Ich bin neu in der Stadt und habe starke Halsschmerzen.", "Sí, acá está. Soy nuevo en la ciudad y tengo mucho dolor de garganta."],
      ["f", "Frau Haas", "Nehmen Sie bitte im Wartezimmer Platz. Es dauert etwa zwanzig Minuten.", "Tome asiento en la sala de espera, por favor. Demora unos veinte minutos."],
      ["m", "Herr Costa", "Danke. Ich brauche auch eine Krankschreibung für meinen Chef.", "Gracias. Necesito además una licencia por enfermedad para mi jefe."],
      ["f", "Frau Haas", "Das bespricht die Ärztin mit Ihnen. Das Rezept kostet eine kleine Zuzahlung.", "Eso lo habla la médica con usted. La receta tiene un pequeño copago."],
    ], [
      ch("¿Qué tiene el señor Costa?", ["Dolor de garganta", "Dolor de cabeza", "Una fractura", "Fiebre alta"], "«starke Halsschmerzen»"),
      ch("¿Cuánto tiene que esperar más o menos?", ["Unos veinte minutos", "Dos horas", "Un día", "Cinco minutos"], "«etwa zwanzig Minuten»"),
      tf("Costa necesita una licencia para su jefe.", true, "«Krankschreibung für meinen Chef»"),
    ], ["En Alemania el seguro de salud es obligatorio y casi todo pasa con una tarjeta. Aprendés las palabras de recepción, de licencia y de copago."]),

    lesson("b1-apotheke", "Farmacia, urgencias y estudios", "Entender prospectos, guardias médicas y términos de estudios y resultados.", "💊", [
      v("der Beipackzettel", "el prospecto", "📃", "Lesen Sie den Beipackzettel vor der Einnahme.", "Lea el prospecto antes de tomarlo."),
      v("rezeptfrei", "sin receta", "💊", "Dieses Mittel gibt es rezeptfrei.", "Este remedio se vende sin receta."),
      v("der Medikamentenplan", "el plan de medicación", "🗒️", "Auf dem Medikamentenplan steht, was Sie wann nehmen.", "En el plan de medicación figura qué toma y cuándo."),
      v("die Blutabnahme", "la extracción de sangre", "🩸", "Zur Blutabnahme kommt man nüchtern.", "A la extracción de sangre se va en ayunas."),
      v("das Röntgenbild", "la radiografía", "🩻", "Das Röntgenbild zeigt keinen Bruch.", "La radiografía no muestra fractura."),
      v("der Arztbrief", "el informe médico", "✉️", "Den Arztbrief bekommt auch der Hausarzt.", "El informe médico lo recibe también el médico de cabecera."),
      v("der Notdienst", "la guardia médica de emergencia", "🚑", "Am Wochenende ruft man den Notdienst.", "El fin de semana se llama a la guardia."),
      v("der Bereitschaftsdienst", "la guardia fuera de horario", "🕑", "Der Bereitschaftsdienst hilft außerhalb der Sprechzeiten.", "La guardia atiende fuera del horario del consultorio."),
      v("die Kostenübernahme", "la cobertura de costos", "✅", "Die Kasse prüft die Kostenübernahme.", "La obra social revisa la cobertura de costos."),
    ], [
      cz("Vor der Einnahme lesen Sie bitte den ___.", "Antes de tomarlo lea el prospecto, por favor.", ["Beipackzettel", "Arztbrief", "Notdienst", "Röntgenbild"], "Beipackzettel", "El prospecto trae dosis y efectos."),
      cz("Das Medikament gibt es ___ in der Apotheke.", "El remedio se consigue en la farmacia sin receta.", ["rezeptfrei", "beglaubigt", "bewilligt", "abgelehnt"], "rezeptfrei", "«rezeptfrei» = sin receta."),
      cz("Am Sonntag hilft der ärztliche ___.", "El domingo ayuda la guardia médica.", ["Notdienst", "Beipackzettel", "Medikamentenplan", "Impfpass"], "Notdienst", "La guardia atiende cuando el consultorio está cerrado."),
      cz("Zur ___ muss man nüchtern kommen.", "A la extracción de sangre hay que ir en ayunas.", ["Blutabnahme", "Kostenübernahme", "Notdienst", "Attest"], "Blutabnahme", "«Blut» = sangre."),
      { kind: "build", es: "El radiografía no muestra ninguna fractura", answer: "Das Röntgenbild zeigt keinen Bruch", extra: ["zeigen", "kein", "Arztbrief"] },
      { kind: "write", es: "Preguntá si el medicamento se vende sin receta.", references: ["Gibt es das Medikament rezeptfrei", "Ist das Medikament rezeptfrei", "Bekomme ich das Medikament rezeptfrei"] },
      { kind: "dictation", de: "Der Notdienst ist rund um die Uhr erreichbar", es: "La guardia se puede contactar las veinticuatro horas" },
      { kind: "speak", de: "Haben Sie dieses Mittel rezeptfrei", es: "¿Tienen este remedio sin receta?" },
    ], "En la farmacia", "Una farmacéutica atiende a una clienta", [
      ["f", "Frau Lenz", "Guten Abend. Ich habe Kopfschmerzen. Haben Sie etwas Rezeptfreies?", "Buenas noches. Tengo dolor de cabeza. ¿Tiene algo sin receta?"],
      ["m", "Herr Ruhl", "Ja, diese Tabletten. Lesen Sie aber den Beipackzettel genau.", "Sí, estas pastillas. Pero lea el prospecto con atención."],
      ["f", "Frau Lenz", "Und wenn es schlimmer wird? Mein Hausarzt hat schon zu.", "¿Y si empeora? Mi médico de cabecera ya cerró."],
      ["m", "Herr Ruhl", "Dann rufen Sie den Bereitschaftsdienst an. Die Nummer steht an der Tür.", "Entonces llame a la guardia. El número está en la puerta."],
      ["f", "Frau Lenz", "Danke, das mache ich.", "Gracias, lo hago."],
    ], [
      ch("¿Qué le duele a la señora Lenz?", ["La cabeza", "El estómago", "El pie", "La espalda"], "«Kopfschmerzen»"),
      ch("¿Adónde puede llamar si empeora?", ["A la guardia", "A su jefe", "Al banco", "Al propietario"], "«rufen Sie den Bereitschaftsdienst an»"),
      tf("La farmacia ofrece algo con receta.", false, "«etwas Rezeptfreies»"),
    ], ["Cuando tenés una urgencia lejos del consultorio, saber qué decir lo cambia todo. Las palabras de esta lección son las que aparecen en el prospecto, en la guardia y en un informe médico."]),
  ], "Sos una médica amable de un consultorio de medicina general en Alemania. Atendés al usuario de usted (Sie): preguntás qué síntomas tiene y desde cuándo, lo derivás si hace falta, y le explicás qué papeles necesita (licencia, receta, certificado) y qué paga de su bolsillo.", "Guten Tag! Was führt Sie zu mir?", "¡Buenos días! ¿Qué lo trae por acá?"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  behoerden: reading("Mi primer trámite", "Leer el relato de alguien que se registra en una ciudad alemana.", [], [], "Mein erster Termin",
    [
      "Vor zwei Wochen bin ich nach Leipzig gezogen. Der Vermieter hat mir die Wohnungsgeberbestätigung gegeben. Dann habe ich online einen Termin im Bürgeramt gebucht. Das war gar nicht so leicht, denn bei der Terminvergabe muss man schnell sein.",
      "Im Amt habe ich meinen Personalausweis vorgelegt und die Papiere abgegeben. Die Beamtin war freundlich und hat mir alles erklärt. Nach zehn Minuten hatte ich meine Meldebescheinigung. Jetzt kann ich ein Konto eröffnen und einen Handyvertrag abschließen.",
    ],
    [
      "Hace dos semanas me mudé a Leipzig. El propietario me dio la constancia. Después reservé un turno por internet en la oficina ciudadana. No fue tan fácil, porque en la asignación de turnos hay que ser rápido.",
      "En la oficina presenté mi documento y entregué los papeles. La empleada fue amable y me explicó todo. A los diez minutos tenía mi certificado de domicilio. Ahora puedo abrir una cuenta y contratar un plan de celular.",
    ],
    [
      { type: "choice", q: "¿Adónde se mudó?", options: ["A Leipzig", "A Berlín", "A Viena", "A Hamburgo"], answer: "A Leipzig", why: "«nach Leipzig gezogen»" },
      { type: "choice", q: "¿Cómo consiguió el turno?", options: ["Por internet", "Por teléfono", "En persona", "Por carta"], answer: "Por internet", why: "«online einen Termin»" },
      { type: "choice", q: "¿Quién le dio la constancia?", options: ["El propietario", "La empleada", "Un amigo", "El banco"], answer: "El propietario", why: "«Der Vermieter hat mir … gegeben»" },
      { type: "tf", q: "El trámite duró más de una hora.", answer: false, why: "«Nach zehn Minuten»" },
      { type: "tf", q: "Con el certificado ya puede abrir una cuenta.", answer: true, why: "«kann ich ein Konto eröffnen»" },
      { type: "tf", q: "Conseguir turno fue muy fácil.", answer: false, why: "«gar nicht so leicht»" },
    ]),
  "wohnen-de": reading("Una visita al departamento", "Leer cómo una pareja alquila su primer departamento en Alemania.", [], [], "Die erste Wohnung",
    [
      "Lena und Marc haben nach drei Monaten eine Wohnung gefunden. Die Kaltmiete ist niedrig, aber die Warmmiete liegt höher, weil die Heizung dazukommt. Der Vermieter verlangt eine Schufa-Auskunft und eine Kaution.",
      "Bei der Übergabe haben sie das Übergabeprotokoll genau ausgefüllt: Ein Kratzer im Parkett, eine kaputte Steckdose. Der Vormieter hat ihnen die Küche verkauft. Nach einem Jahr kam die erste Nebenkostenabrechnung. Sie war höher als erwartet, aber ein Gespräch mit der Hausverwaltung hat vieles geklärt.",
    ],
    [
      "Lena y Marc encontraron un departamento después de tres meses. El alquiler sin gastos es bajo, pero el alquiler con gastos es más alto, porque se suma la calefacción. El propietario pide un informe de solvencia y un depósito.",
      "En la entrega completaron el acta con mucho cuidado: un rayón en el parquet, un tomacorriente roto. El inquilino anterior les vendió la cocina. Al año llegó la primera liquidación de gastos. Fue más alta de lo esperado, pero una conversación con la administración aclaró muchas cosas.",
    ],
    [
      { type: "choice", q: "¿Cuánto tardaron en encontrar departamento?", options: ["Tres meses", "Una semana", "Un año", "Dos días"], answer: "Tres meses", why: "«nach drei Monaten»" },
      { type: "choice", q: "¿Por qué es más alta la Warmmiete?", options: ["Se suma la calefacción", "Hay un garaje", "Hay un jardín", "Es más grande"], answer: "Se suma la calefacción", why: "«weil die Heizung dazukommt»" },
      { type: "choice", q: "¿Qué les vendió el inquilino anterior?", options: ["La cocina", "El sillón", "La cama", "El auto"], answer: "La cocina", why: "«hat ihnen die Küche verkauft»" },
      { type: "tf", q: "El propietario no pide ningún documento.", answer: false, why: "«verlangt eine Schufa-Auskunft»" },
      { type: "tf", q: "Completaron el acta de entrega con cuidado.", answer: true, why: "«genau ausgefüllt»" },
      { type: "tf", q: "La liquidación de gastos fue más baja de lo esperado.", answer: false, why: "«höher als erwartet»" },
    ]),
  "gesundheit-de": reading("Un resfriado en una ciudad nueva", "Leer cómo alguien resuelve una enfermedad al recién llegar.", [], [], "Krank im Ausland",
    [
      "Am Samstagabend hatte Jana hohes Fieber. Ihr Hausarzt hatte schon zu, also rief sie den Bereitschaftsdienst an. Ein Arzt kam zum Hausbesuch, untersuchte sie und schrieb ein Rezept. In der Apotheke bekam sie die Tabletten gegen eine kleine Zuzahlung.",
      "Am Montag ging sie in die Praxis und zeigte ihre Versichertenkarte. Im Wartezimmer saßen viele Leute. Die Ärztin gab ihr eine Krankschreibung für eine Woche. Den Beipackzettel las Jana genau, bevor sie die Tabletten nahm.",
    ],
    [
      "El sábado a la noche Jana tenía fiebre alta. Su médico de cabecera ya había cerrado, así que llamó a la guardia. Un médico fue a verla a domicilio, la examinó y le dio una receta. En la farmacia recibió las pastillas con un pequeño copago.",
      "El lunes fue al consultorio y mostró su tarjeta del seguro. En la sala de espera había mucha gente. La médica le dio una licencia por enfermedad de una semana. Jana leyó el prospecto con atención antes de tomar las pastillas.",
    ],
    [
      { type: "choice", q: "¿Cuándo se sintió mal Jana?", options: ["Un sábado a la noche", "Un lunes", "Un viernes a la mañana", "Un domingo a la tarde"], answer: "Un sábado a la noche", why: "«Am Samstagabend»" },
      { type: "choice", q: "¿Adónde llamó?", options: ["A la guardia", "A su jefe", "Al banco", "A la escuela"], answer: "A la guardia", why: "«rief sie den Bereitschaftsdienst an»" },
      { type: "choice", q: "¿Qué le dio la médica el lunes?", options: ["Una licencia de una semana", "Una radiografía", "Una vacuna", "Un pasaje"], answer: "Una licencia de una semana", why: "«Krankschreibung für eine Woche»" },
      { type: "tf", q: "El médico fue a verla a su casa.", answer: true, why: "«kam zum Hausbesuch»" },
      { type: "tf", q: "Las pastillas fueron completamente gratis.", answer: false, why: "«gegen eine kleine Zuzahlung»" },
      { type: "tf", q: "Jana no leyó el prospecto.", answer: false, why: "«las Jana genau»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  behoerden: practice("trámites", "Repasar el vocabulario de trámites con frases nuevas y una escucha más.", [
    pcz("Nach dem Umzug muss ich meinen Wohnsitz ___.", "Después de la mudanza tengo que registrar mi nuevo domicilio.", ["ummelden", "abmelden", "ausfüllen", "vorlegen"], "ummelden", "«ummelden» = cambiar el domicilio registrado."),
    pcz("Für die Anerkennung brauche ich ein ___.", "Para el reconocimiento necesito un certificado de idioma.", ["Sprachzertifikat", "Wartezimmer", "Mietvertrag", "Attest"], "Sprachzertifikat", "«das Sprachzertifikat» = certificado de idioma."),
    pcz("Die ___ dauert oft mehrere Monate.", "El reconocimiento de títulos suele demorar varios meses.", ["Zeugnisanerkennung", "Terminvergabe", "Abmeldung", "Meldepflicht"], "Zeugnisanerkennung", "Es el trámite para validar un título extranjero."),
    qz("¿Qué palabra significa «el centro de asesoramiento»?", ["die Beratungsstelle", "das Jobcenter", "das Sozialamt", "das Bürgeramt"], "die Beratungsstelle", "«beraten» = asesorar."),
    { kind: "build", es: "Después de cinco años puedo solicitar la residencia permanente", answer: "Nach fünf Jahren kann ich die Niederlassungserlaubnis beantragen", extra: ["muss", "bekommen", "Jahre"] },
    { kind: "write", es: "Decí que querés hacer un curso de integración.", references: ["Ich möchte einen Integrationskurs machen", "Ich möchte einen Integrationskurs besuchen", "Ich will einen Integrationskurs machen"] },
    { kind: "dictation", de: "Ohne Meldebescheinigung bekomme ich kein Konto", es: "Sin certificado de domicilio no me dan una cuenta" },
    { kind: "speak", de: "Wo finde ich die nächste Beratungsstelle", es: "¿Dónde encuentro el centro de asesoramiento más cercano?" },
  ], "Un papel que falta", "Dos amigos hablan de un trámite pendiente", [
    ["f", "Lena", "Hast du schon deinen Wohnsitz umgemeldet?", "¿Ya cambiaste tu domicilio registrado?"],
    ["m", "Paul", "Noch nicht. Mir fehlt die Wohnungsgeberbestätigung vom Vermieter.", "Todavía no. Me falta la constancia del propietario."],
    ["f", "Lena", "Aber die Meldepflicht gilt doch nur zwei Wochen!", "¡Pero la obligación de registrarse rige solo dos semanas!"],
    ["m", "Paul", "Ich weiß. Heute rufe ich ihn an. Der Termin im Bürgeramt ist erst nächste Woche.", "Ya sé. Hoy lo llamo. El turno en la oficina ciudadana es recién la semana próxima."],
    ["f", "Lena", "Dann hast du Glück. Nimm auch deinen Personalausweis mit.", "Entonces tenés suerte. Llevá también tu documento."],
  ], [
    ch("¿Qué le falta a Paul?", ["La constancia del propietario", "El pasaporte", "El dinero", "El turno"], "«fehlt die Wohnungsgeberbestätigung»"),
    ch("¿Cuándo es el turno?", ["La semana próxima", "Hoy", "Ayer", "En un año"], "«erst nächste Woche»"),
    tf("Paul ya cambió su domicilio.", false, "«Noch nicht»"),
  ]),
  "wohnen-de": practice("alquiler", "Repasar el vocabulario de alquiler y gastos con frases nuevas.", [
    pcz("Die ___ enthält die Heizung.", "El alquiler con gastos incluye la calefacción.", ["Warmmiete", "Kaltmiete", "Untermiete", "Schufa"], "Warmmiete", "La Warmmiete incluye la calefacción."),
    pcz("Der Vermieter hat die Miete erhöht. Die ___ war nicht angekündigt.", "El propietario subió el alquiler. El aumento no había sido anunciado.", ["Mieterhöhung", "Mietminderung", "Untermiete", "Kaltmiete"], "Mieterhöhung", "«erhöhen» = subir."),
    pcz("Bitte notieren Sie den ___ des Stromzählers.", "Anote la lectura del medidor de luz, por favor.", ["Zählerstand", "Mietspiegel", "Eigenbedarf", "Nachmieter"], "Zählerstand", "«der Zähler» = medidor; «der Stand» = estado."),
    qz("¿Qué significa «der Nachmieter»?", ["el inquilino siguiente", "el propietario", "el vecino", "el inquilino anterior"], "el inquilino siguiente", "«nach» = después."),
    { kind: "build", es: "El acta de entrega es muy importante", answer: "Das Übergabeprotokoll ist sehr wichtig", extra: ["sind", "Mietvertrag", "wichtige"] },
    { kind: "write", es: "Decí que querés hablar con la asociación de inquilinos.", references: ["Ich möchte mit dem Mieterverein sprechen", "Ich will mit dem Mieterverein sprechen"] },
    { kind: "dictation", de: "Die Nebenkostenabrechnung kommt im Frühling", es: "La liquidación de gastos llega en primavera" },
    { kind: "speak", de: "Wie hoch ist die Warmmiete insgesamt", es: "¿De cuánto es el alquiler con gastos en total?" },
  ], "Una mudanza", "Dos amigos hablan de un departamento nuevo", [
    ["f", "Jule", "Wie hoch ist die Warmmiete in der neuen Wohnung?", "¿De cuánto es el alquiler con gastos en el departamento nuevo?"],
    ["m", "Ali", "Achthundert Euro. Die Kaltmiete ist siebenhundert.", "Ochocientos euros. El alquiler sin gastos es setecientos."],
    ["f", "Jule", "Gibt es schon einen Nachmieter für deine alte Wohnung?", "¿Ya hay un inquilino que te suceda en tu departamento viejo?"],
    ["m", "Ali", "Ja, nächste Woche machen wir das Übergabeprotokoll.", "Sí, la semana próxima hacemos el acta de entrega."],
    ["f", "Jule", "Vergiss den Zählerstand nicht!", "¡No te olvides de la lectura del medidor!"],
  ], [
    ch("¿De cuánto es el alquiler con gastos?", ["800 euros", "700 euros", "900 euros", "500 euros"], "«Achthundert Euro»"),
    ch("¿Qué hacen la semana próxima?", ["El acta de entrega", "Una fiesta", "Un viaje", "Un contrato nuevo"], "«Übergabeprotokoll»"),
    tf("Todavía no hay nadie para el departamento viejo.", false, "«Ja, nächste Woche»"),
  ]),
  "gesundheit-de": practice("salud", "Repasar el vocabulario de salud con frases nuevas.", [
    pcz("Die Schule verlangt ein ___ vom Arzt.", "La escuela pide un certificado médico.", ["Attest", "Wartezimmer", "Notdienst", "Impfpass"], "Attest", "«das Attest» = certificado médico."),
    pcz("Am Wochenende hilft der ärztliche ___.", "El fin de semana ayuda la guardia médica.", ["Notdienst", "Beipackzettel", "Medikamentenplan", "Hausbesuch"], "Notdienst", "La guardia atiende cuando el consultorio está cerrado."),
    pcz("Die Tabletten kann man ___ kaufen.", "Las pastillas se pueden comprar sin receta.", ["rezeptfrei", "beglaubigt", "bewilligt", "abgelehnt"], "rezeptfrei", "«rezeptfrei» = sin receta."),
    qz("¿Qué significa «die Zuzahlung»?", ["el copago", "la licencia", "la receta", "la vacuna"], "el copago", "«zu» + «zahlen» = pagar de más."),
    { kind: "build", es: "La médica me dio una licencia por una semana", answer: "Die Ärztin hat mich für eine Woche krankgeschrieben", extra: ["hatte", "Arzt", "Monat"] },
    { kind: "write", es: "Decí que olvidaste tu tarjeta del seguro.", references: ["Ich habe meine Versichertenkarte vergessen", "Meine Versichertenkarte habe ich vergessen"] },
    { kind: "dictation", de: "Der Arztbrief geht an meinen Hausarzt", es: "El informe médico va a mi médico de cabecera" },
    { kind: "speak", de: "Ich brauche einen Termin für eine Blutabnahme", es: "Necesito un turno para una extracción de sangre" },
  ], "Un turno urgente", "Una paciente llama al consultorio", [
    ["f", "Frau Beck", "Praxis Haase, guten Tag.", "Consultorio Haase, buenos días."],
    ["m", "Herr Neumann", "Guten Tag. Ich habe starke Schmerzen im Rücken. Kann ich heute noch kommen?", "Buenos días. Tengo mucho dolor de espalda. ¿Puedo ir hoy?"],
    ["f", "Frau Beck", "Heute Nachmittag ist noch Platz. Bringen Sie bitte Ihre Versichertenkarte mit.", "Hoy a la tarde todavía hay lugar. Traiga su tarjeta del seguro, por favor."],
    ["m", "Herr Neumann", "Mache ich. Ich brauche auch ein Attest für meinen Chef.", "Lo hago. Necesito también un certificado para mi jefe."],
    ["f", "Frau Beck", "Das bespricht die Ärztin direkt mit Ihnen.", "Eso lo habla la médica directamente con usted."],
  ], [
    ch("¿Qué le duele al señor Neumann?", ["La espalda", "El oído", "La rodilla", "La garganta"], "«Schmerzen im Rücken»"),
    ch("¿Qué debe traer?", ["La tarjeta del seguro", "Una radiografía", "El pasaporte", "Dinero"], "«Bringen Sie bitte Ihre Versichertenkarte mit»"),
    tf("No hay turno disponible hoy.", false, "«Heute Nachmittag ist noch Platz»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  behoerden: listening("un trámite complicado", "Seguir una conversación larga sobre un trámite que se complica.", "Falta un papel", "Dos amigos repasan una mañana en la oficina", [
    ["f", "Mara", "Du siehst müde aus. Wie war dein Termin im Amt?", "Te ves cansado. ¿Cómo fue tu turno en la oficina?"],
    ["m", "Jonas", "Lang. Ich war um acht dort, aber vor mir waren schon dreißig Leute.", "Largo. Estuve a las ocho, pero ya había treinta personas antes que yo."],
    ["f", "Mara", "Und hattest du alle Unterlagen dabei?", "¿Y llevabas todos los documentos?"],
    ["m", "Jonas", "Ich dachte schon. Aber der Beamte hat gesagt, die Kopie muss beglaubigt sein.", "Eso pensé. Pero el empleado dijo que la copia tiene que estar certificada."],
    ["f", "Mara", "Das steht doch auf der Liste!", "¡Eso está en la lista!"],
    ["m", "Jonas", "Ja, aber ich habe es überlesen. Jetzt muss ich zu einem Notar.", "Sí, pero lo pasé por alto. Ahora tengo que ir a un notario."],
    ["f", "Mara", "Und die Frist? Wann endet sie?", "¿Y el plazo? ¿Cuándo termina?"],
    ["m", "Jonas", "Am fünfzehnten. Ich habe also noch zwei Wochen Zeit.", "El quince. O sea que todavía tengo dos semanas."],
    ["f", "Mara", "Dann reicht es. Nimm morgen alles mit und frag nach den Sprechzeiten.", "Entonces alcanza. Llevá todo mañana y preguntá por los horarios."],
    ["m", "Jonas", "Das mache ich. Beim nächsten Mal lese ich die Liste genau.", "Lo hago. La próxima vez leo la lista con atención."],
    ["f", "Mara", "Und iss etwas. Ohne Frühstück schafft man keinen Papierkram.", "Y comé algo. Sin desayuno no se hace el papeleo."],
    ["m", "Jonas", "Gute Idee. Kommst du mit zum Notar, falls etwas fehlt?", "Buena idea. ¿Venís al notario, por si falta algo?"],
  ], [
    ch("¿A qué hora llegó Jonas?", ["A las ocho", "A las diez", "A las doce", "A las seis"], "«um acht»"),
    ch("¿Qué faltaba?", ["Una copia certificada", "El pasaporte", "La foto", "El dinero"], "«Kopie muss beglaubigt sein»"),
    ch("¿Adónde tiene que ir ahora?", ["A un notario", "Al banco", "Al hospital", "A la escuela"], "«zu einem Notar»"),
    ch("¿Cuánto tiempo le queda?", ["Dos semanas", "Dos días", "Dos meses", "Un día"], "«noch zwei Wochen»"),
    tf("Jonas leyó la lista con atención.", false, "«ich habe es überlesen»"),
    tf("Mara cree que todavía llega a tiempo.", true, "«Dann reicht es»"),
  ]),
  "wohnen-de": listening("un departamento y sus sorpresas", "Seguir una conversación larga sobre un alquiler y su primera liquidación.", "La primera liquidación", "Dos amigos hablan de un departamento recién alquilado", [
    ["f", "Eva", "Du hast einen Brief von der Hausverwaltung bekommen, oder?", "Recibiste una carta de la administración, ¿no?"],
    ["m", "Karim", "Ja, die erste Nebenkostenabrechnung. Ich soll dreihundert Euro nachzahlen.", "Sí, la primera liquidación de gastos. Tengo que pagar trescientos euros más."],
    ["f", "Eva", "So viel? Wie hoch war die Warmmiete im letzten Jahr?", "¿Tanto? ¿De cuánto fue el alquiler con gastos el año pasado?"],
    ["m", "Karim", "Achthundert. Aber die Heizkostenabrechnung war diesmal viel höher.", "Ochocientos. Pero la liquidación de calefacción fue mucho más alta esta vez."],
    ["f", "Eva", "Hast du den Zählerstand beim Einzug notiert?", "¿Anotaste la lectura del medidor al mudarte?"],
    ["m", "Karim", "Ja, ich habe sogar ein Foto. Das schicke ich der Hausverwaltung.", "Sí, tengo hasta una foto. Se la mando a la administración."],
    ["f", "Eva", "Gut. Und ruf auch den Mieterverein an. Die kennen sich damit aus.", "Bien. Y llamá también a la asociación de inquilinos. Ellos conocen del tema."],
    ["m", "Karim", "Ich war schon dort. Sie sagen, einige Posten sind nicht erlaubt.", "Ya estuve. Dicen que algunos conceptos no están permitidos."],
    ["f", "Eva", "Dann hast du gute Chancen, dass es weniger wird.", "Entonces tenés buenas chances de que sea menos."],
    ["m", "Karim", "Hoffentlich. Eine Mieterhöhung kommt nächstes Jahr bestimmt auch noch.", "Ojalá. El año próximo seguro viene también un aumento de alquiler."],
    ["f", "Eva", "Dann prüf im Mietspiegel, was in deiner Gegend üblich ist.", "Entonces fijate en el índice de alquileres qué es habitual en tu zona."],
    ["m", "Karim", "Gute Idee. Ich lade dich zum Dank zum Essen ein.", "Buena idea. Te invito a comer como agradecimiento."],
  ], [
    ch("¿Cuánto debe pagar de más Karim?", ["300 euros", "800 euros", "100 euros", "50 euros"], "«dreihundert Euro nachzahlen»"),
    ch("¿Qué tiene como prueba?", ["Una foto del medidor", "Un video", "Una carta", "Un recibo"], "«sogar ein Foto»"),
    ch("¿A quién llamó antes?", ["A la asociación de inquilinos", "A su jefe", "A su madre", "Al banco"], "«Ich war schon dort»"),
    ch("¿Dónde puede ver qué alquiler es habitual?", ["En el índice de alquileres", "En el diario", "En la escuela", "En el banco"], "«im Mietspiegel»"),
    tf("La liquidación de calefacción fue más baja que otras veces.", false, "«viel höher»"),
    tf("Karim invita a Eva a comer.", true, "«lade dich … zum Essen ein»"),
  ]),
  "gesundheit-de": listening("una noche con fiebre", "Seguir una conversación larga sobre una consulta fuera de horario.", "El domingo a la noche", "Una pareja habla de qué hacer con un hijo enfermo", [
    ["f", "Nora", "Tim hat über neununddreißig Fieber. Was machen wir?", "Tim tiene más de treinta y nueve de fiebre. ¿Qué hacemos?"],
    ["m", "Ben", "Es ist Sonntagabend. Der Hausarzt hat natürlich zu.", "Es domingo a la noche. El médico de cabecera cerró, por supuesto."],
    ["f", "Nora", "Dann rufen wir den Bereitschaftsdienst an. Hast du die Nummer?", "Entonces llamamos a la guardia. ¿Tenés el número?"],
    ["m", "Ben", "Ja, sie steht auf dem Zettel am Kühlschrank.", "Sí, está en el papel de la heladera."],
    ["f", "Nora", "Hallo? Unser Sohn hat hohes Fieber und Husten. Kann ein Arzt zum Hausbesuch kommen?", "¿Hola? Nuestro hijo tiene fiebre alta y tos. ¿Puede venir un médico a domicilio?"],
    ["m", "Ben", "Was sagen sie?", "¿Qué dicen?"],
    ["f", "Nora", "In einer Stunde ist jemand da. Wir sollen die Versichertenkarte bereitlegen.", "En una hora viene alguien. Tenemos que dejar lista la tarjeta del seguro."],
    ["m", "Ben", "Ich suche sie. Und den Impfpass auch?", "La busco. ¿Y también la libreta de vacunas?"],
    ["f", "Nora", "Ja, nimm ihn mit. Die Ärztin will bestimmt wissen, was er schon bekommen hat.", "Sí, dejala a mano. Seguro la médica quiere saber qué vacunas recibió."],
    ["m", "Ben", "Gut. Morgen brauchen wir wohl eine Krankschreibung für die Kita.", "Bien. Mañana seguro necesitamos una licencia para la guardería."],
    ["f", "Nora", "Ja, ein Attest. Das bekommen wir bei der Ärztin.", "Sí, un certificado. Lo conseguimos con la médica."],
    ["m", "Ben", "Hoffentlich geht es ihm schnell besser.", "Ojalá se mejore pronto."],
  ], [
    ch("¿Qué tiene Tim?", ["Fiebre alta y tos", "Una fractura", "Dolor de muelas", "Una alergia"], "«hohes Fieber und Husten»"),
    ch("¿Dónde está el número de la guardia?", ["En el papel de la heladera", "En el celular", "En la puerta", "En el diario"], "«Zettel am Kühlschrank»"),
    ch("¿Cuándo viene la médica?", ["En una hora", "Mañana", "En diez minutos", "En una semana"], "«in einer Stunde»"),
    ch("¿Qué necesitan para la guardería mañana?", ["Un certificado", "Una radiografía", "Un pasaje", "Dinero"], "«Attest»"),
    tf("Es domingo a la noche.", true, "«Sonntagabend»"),
    tf("Ben no encuentra la tarjeta del seguro.", false, "«Ich suche sie»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  behoerden: thema("dinero, impuestos y seguros", "💶", "Ampliar el vocabulario de impuestos, seguros y ayudas del Estado.", ["Cuando empezás a trabajar en Alemania aparecen palabras que no se aprenden en el curso: la clase impositiva, el seguro de jubilación, el subsidio por hijo. Esta lección las reúne."], ["Impuestos, seguros y ayudas."], [
    w("die Steuer-ID", "el número de identificación fiscal", "🆔", "Ihre Steuer-ID kommt per Post.", "Su número de identificación fiscal llega por correo."),
    w("die Steuerklasse", "la clase impositiva", "📊", "Die Steuerklasse bestimmt, wie viel Lohnsteuer Sie zahlen.", "La clase impositiva determina cuánto impuesto a los ingresos paga."),
    w("die Lohnsteuer", "el impuesto a los ingresos", "💼", "Die Lohnsteuer wird automatisch abgezogen.", "El impuesto a los ingresos se descuenta automáticamente."),
    w("die Rentenversicherung", "el seguro de jubilación", "👴", "Beide zahlen in die Rentenversicherung ein.", "Ambos aportan al seguro de jubilación."),
    w("das Kindergeld", "el subsidio por hijo", "👶", "Das Kindergeld wird jeden Monat überwiesen.", "El subsidio por hijo se transfiere todos los meses."),
    w("das Arbeitslosengeld", "el subsidio por desempleo", "🧾", "Er bekommt zwölf Monate lang Arbeitslosengeld.", "Recibe doce meses de subsidio por desempleo."),
    w("der Rundfunkbeitrag", "la tasa de radio y televisión", "📺", "Den Rundfunkbeitrag zahlt jeder Haushalt.", "La tasa de radio y televisión la paga cada hogar."),
    w("die Unfallversicherung", "el seguro de accidentes", "🚧", "Die Unfallversicherung gilt auch auf dem Arbeitsweg.", "El seguro de accidentes rige también en el camino al trabajo."),
  ], [
    cz("Jeder Haushalt zahlt den ___.", "Cada hogar paga la tasa de radio y televisión.", ["Rundfunkbeitrag", "Kindergeld", "Lohnsteuer", "Steuerklasse"], "Rundfunkbeitrag", "Una tasa fija por hogar."),
    cz("Wer keine Arbeit hat, kann ___ beantragen.", "Quien no tiene trabajo puede solicitar el subsidio por desempleo.", ["Arbeitslosengeld", "Kindergeld", "Rundfunkbeitrag", "Steuer-ID"], "Arbeitslosengeld", "Un subsidio temporal."),
    cz("Die ___ kommt einmal per Post und gilt ein Leben lang.", "El número de identificación fiscal llega una vez por correo y vale toda la vida.", ["Steuer-ID", "Steuerklasse", "Lohnsteuer", "Unfallversicherung"], "Steuer-ID", "Es un número personal."),
    { kind: "build", es: "El subsidio por hijo se transfiere todos los meses", answer: "Das Kindergeld wird jeden Monat überwiesen", extra: ["Arbeitslosengeld", "werden", "jeder"] },
    { kind: "write", es: "Decí que pagás tu impuesto a los ingresos todos los meses.", references: ["Ich zahle jeden Monat Lohnsteuer", "Jeden Monat zahle ich Lohnsteuer"] },
  ], "En la liquidación de sueldo", "Dos colegas leen sus sobres de sueldo", [
    ["f", "Frau Roth", "Auf der Abrechnung steht meine Steuerklasse. Ist das richtig?", "En la liquidación figura mi clase impositiva. ¿Está bien?"],
    ["m", "Herr Neumann", "Das sehe ich auch. Die Lohnsteuer und die Rentenversicherung werden direkt abgezogen.", "Yo también lo veo. El impuesto a los ingresos y el seguro de jubilación se descuentan directamente."],
    ["f", "Frau Roth", "Genau. Und das Kindergeld kommt extra aufs Konto.", "Exacto. Y el subsidio por hijo llega aparte a la cuenta."],
  ], [
    ch("¿Qué se descuenta directamente?", ["El impuesto y el seguro de jubilación", "El alquiler", "El pasaje", "El almuerzo"], "«direkt abgezogen»"),
    tf("El subsidio por hijo viene aparte.", true, "«kommt extra aufs Konto»"),
    ch("¿Qué aparece en la liquidación?", ["La clase impositiva", "El pasaporte", "La dirección", "El turno"], "«steht meine Steuerklasse»"),
  ]),
  "wohnen-de": thema("el edificio y la basura", "♻️", "Ampliar el vocabulario de basura, reciclaje y convivencia en el edificio.", ["Separar la basura es parte de la vida diaria en Alemania. Aprender los nombres de cada tacho evita malentendidos con los vecinos."], ["Basura, reciclaje y reglas del edificio."], [
    w("die Mülltrennung", "la separación de residuos", "🗑️", "Die Mülltrennung ist hier sehr wichtig.", "La separación de residuos es muy importante acá."),
    w("die Biotonne", "el tacho de residuos orgánicos", "🍂", "Obstreste gehören in die Biotonne.", "Las cáscaras de fruta van en el tacho orgánico."),
    w("der Gelbe Sack", "la bolsa amarilla de envases", "🟡", "Plastikverpackungen kommen in den Gelben Sack.", "Los envases de plástico van en la bolsa amarilla."),
    w("das Altglas", "el vidrio usado", "🍾", "Altglas wirft man in den Container.", "El vidrio usado se tira en el contenedor."),
    w("das Pfand", "el depósito (de envases)", "🥤", "Auf der Flasche ist Pfand.", "La botella tiene depósito."),
    w("der Sperrmüll", "los residuos voluminosos", "🛋️", "Den Sperrmüll holt die Stadt kostenlos ab.", "Los residuos voluminosos los retira la ciudad gratis."),
    w("die Ruhezeit", "el horario de silencio", "🤫", "Ab zweiundzwanzig Uhr beginnt die Ruhezeit.", "A partir de las veintidós empieza el horario de silencio."),
    w("die Waschküche", "el lavadero común", "🧺", "Die Waschküche ist im Keller.", "El lavadero común está en el sótano."),
  ], [
    cz("Obstreste kommen in die ___.", "Los restos de fruta van en el tacho orgánico.", ["Biotonne", "Waschküche", "Ruhezeit", "Altglas"], "Biotonne", "«Bio» = residuos orgánicos."),
    cz("Auf der Flasche ist ___, ich bringe sie zurück.", "La botella tiene depósito, la devuelvo.", ["Pfand", "Sperrmüll", "Ruhezeit", "Mülltrennung"], "Pfand", "Se devuelve en el supermercado y te reintegran dinero."),
    cz("Nach zweiundzwanzig Uhr ist ___.", "Después de las veintidós es horario de silencio.", ["Ruhezeit", "Sperrmüll", "Altglas", "Pfand"], "Ruhezeit", "«Ruhe» = silencio, tranquilidad."),
    { kind: "build", es: "El lavadero común está en el sótano", answer: "Die Waschküche ist im Keller", extra: ["sind", "Dachboden", "der"] },
    { kind: "write", es: "Preguntá dónde va el vidrio usado.", references: ["Wohin kommt das Altglas", "Wo wirft man das Altglas weg", "Wohin gehört das Altglas"] },
  ], "Reglas de la casa", "Una vecina le explica las reglas a un recién llegado", [
    ["f", "Frau Fuchs", "Bei uns gibt es eine strenge Mülltrennung. Die Biotonne steht im Hof.", "Acá hay una separación de residuos estricta. El tacho orgánico está en el patio."],
    ["m", "Herr Lang", "Und wohin kommt das Altglas?", "¿Y adónde va el vidrio usado?"],
    ["f", "Frau Fuchs", "In den Container an der Ecke. Aber bitte nicht in der Ruhezeit!", "Al contenedor de la esquina. Pero, por favor, ¡no en el horario de silencio!"],
  ], [
    ch("¿Dónde está el tacho orgánico?", ["En el patio", "En el sótano", "En el techo", "En la calle"], "«im Hof»"),
    tf("Se puede tirar vidrio de noche en cualquier horario.", false, "«nicht in der Ruhezeit»"),
    ch("¿Adónde va el vidrio usado?", ["Al contenedor de la esquina", "Al tacho orgánico", "Al patio", "Al sótano"], "«Container an der Ecke»"),
  ]),
  "gesundheit-de": thema("cuidados y estudios médicos", "🧑‍⚕️", "Ampliar el vocabulario de estudios, cuidados y protección.", ["Hay palabras que escuchás en el consultorio y que no siempre te explican: el médico de cabecera, la vacuna de refuerzo, el estudio de sangre. Esta lección las junta."], ["Estudios y cuidados."], [
    w("das Fieberthermometer", "el termómetro", "🌡️", "Das Fieberthermometer liegt im Bad.", "El termómetro está en el baño."),
    w("das Blutbild", "el hemograma", "🩸", "Das Blutbild ist unauffällig.", "El hemograma es normal."),
    w("der Krankenschein", "el certificado de enfermedad (coloquial)", "📋", "Ohne Krankenschein geht es nicht.", "Sin certificado no se puede."),
    w("die Auffrischung", "el refuerzo (de vacuna)", "💉", "Die Auffrischung ist nach zehn Jahren nötig.", "El refuerzo es necesario después de diez años."),
    w("die Zweitmeinung", "la segunda opinión", "👥", "Vor der Operation holt er eine Zweitmeinung ein.", "Antes de la operación pide una segunda opinión."),
    w("die Vorsorgeuntersuchung", "el chequeo preventivo", "🔍", "Die Vorsorgeuntersuchung zahlt die Kasse.", "El chequeo preventivo lo paga la obra social."),
    w("der Krankentransport", "el traslado sanitario", "🚐", "Der Krankentransport holt ihn um acht Uhr ab.", "El traslado sanitario lo pasa a buscar a las ocho."),
    w("der Rettungswagen", "la ambulancia", "🚨", "Der Rettungswagen fuhr mit Blaulicht.", "La ambulancia fue con las luces encendidas."),
  ], [
    cz("Der ___ kam nach acht Minuten ans Ziel.", "La ambulancia llegó a su destino a los ocho minutos.", ["Rettungswagen", "Fieberthermometer", "Blutbild", "Krankenschein"], "Rettungswagen", "«retten» = salvar; «der Wagen» = vehículo."),
    cz("Ich hole eine ___ ein, bevor ich mich operieren lasse.", "Pido una segunda opinión antes de operarme.", ["Zweitmeinung", "Auffrischung", "Blutbild", "Fieberthermometer"], "Zweitmeinung", "«zweit» = segundo."),
    cz("Die Impfung braucht nach zehn Jahren eine ___.", "La vacuna necesita un refuerzo después de diez años.", ["Auffrischung", "Zweitmeinung", "Blutbild", "Krankentransport"], "Auffrischung", "Un refuerzo para renovar la protección."),
    { kind: "build", es: "Mi termómetro está roto", answer: "Mein Fieberthermometer ist kaputt", extra: ["sind", "Blutbild", "meine"] },
    { kind: "write", es: "Decí que querés un chequeo preventivo.", references: ["Ich möchte eine Vorsorgeuntersuchung machen", "Ich möchte eine Vorsorgeuntersuchung", "Ich will eine Vorsorgeuntersuchung machen"] },
  ], "En el control", "Una médica y un paciente revisan resultados", [
    ["f", "Frau Dr. Wolf", "Ihr Blutbild ist unauffällig, aber Ihre Werte sind etwas hoch.", "Su hemograma es normal, pero sus valores están un poco altos."],
    ["m", "Herr Kraft", "Soll ich eine Zweitmeinung einholen?", "¿Debería pedir una segunda opinión?"],
    ["f", "Frau Dr. Wolf", "Nein, nicht nötig. In drei Monaten machen wir die nächste Vorsorgeuntersuchung.", "No, no hace falta. En tres meses hacemos el próximo chequeo preventivo."],
  ], [
    ch("¿Qué está un poco alto?", ["Los valores", "El hemograma", "El pulso", "La temperatura"], "«Werte sind etwas hoch»"),
    tf("La médica recomienda pedir una segunda opinión.", false, "«Nein, nicht nötig»"),
    ch("¿Cuándo es el próximo chequeo?", ["En tres meses", "Mañana", "En un año", "En una semana"], "«In drei Monaten»"),
  ]),
};

const F = {
  behoerden: { prompt: "Contá un trámite que hiciste o que tenés que hacer: qué documentos necesitás, qué oficina corresponde y cuánto demora.", focus: ["Wohnsitz, Ummeldung o Meldebescheinigung", "Aufenthaltstitel, Berufsabschluss o Zeugnisanerkennung", "Beratungsstelle, Jobcenter o Integrationskurs"], minSentences: 4 },
  "wohnen-de": { prompt: "Describí un departamento que alquilaste o alquilarías: cuánto cuesta, qué gastos incluye y qué papeles te piden.", focus: ["Kaltmiete o Warmmiete", "Mietvertrag o Übergabeprotokoll", "Nebenkostenabrechnung, Mieterhöhung o Mieterverein"], minSentences: 4 },
  "gesundheit-de": { prompt: "Contá una vez que fuiste al médico (o cómo lo harías en Alemania): qué tenías, qué papeles necesitaste y qué te dieron.", focus: ["Versichertenkarte, Wartezimmer o Hausbesuch", "Krankschreibung, Attest o Rezept", "Beipackzettel, rezeptfrei o Notdienst"], minSentences: 4 },
};

export const PACK_LEBEN_1: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
