// Vocabulario para hispanohablantes (2) y alemán real: colocaciones, verbos con preposición, lengua coloquial y regionalismos (B2).
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, cs, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const gz = pcz; // completar de gramática (preposiciones y partículas)

const U = [
  // ───────────────────────── Colocaciones
  unit("kollokationen", "Combinaciones fijas", "🧩", "B2", "Verbos que se combinan siempre con el mismo sustantivo: una decisión se «toma», una rueda se «juega»: lo que suena natural en alemán.", [
    lesson("b2-koll-entscheiden", "Decidir y responsabilizarse", "Usar combinaciones fijas de decisión, atención y responsabilidad.", "🧩", [
      v("eine Entscheidung treffen", "tomar una decisión", "⚖️", "Wir müssen heute eine Entscheidung treffen.", "Hoy tenemos que tomar una decisión.", "Se «trifft» una decisión; nunca «nehmen»."),
      v("Verantwortung tragen", "asumir la responsabilidad", "🏋️", "Als Chef trägt er viel Verantwortung.", "Como jefe asume mucha responsabilidad."),
      v("Rücksicht nehmen", "tener consideración", "🤝", "Bitte nehmen Sie Rücksicht auf die Nachbarn.", "Por favor, tenga consideración con los vecinos.", "Se construye con «auf»."),
      v("Interesse zeigen", "mostrar interés", "👀", "Sie zeigt großes Interesse an Kunst.", "Muestra gran interés por el arte."),
      v("eine Rolle spielen", "jugar un papel / importar", "🎭", "Geld spielt dabei keine Rolle.", "El dinero no importa en esto."),
      v("Abschied nehmen", "despedirse", "👋", "Am Bahnhof nahmen sie Abschied.", "En la estación se despidieron."),
      v("Maßnahmen ergreifen", "tomar medidas", "🛠️", "Die Stadt ergreift Maßnahmen gegen den Lärm.", "La ciudad toma medidas contra el ruido."),
      v("einen Termin vereinbaren", "acordar un turno", "📅", "Ich möchte einen Termin vereinbaren.", "Quisiera acordar un turno."),
      v("Abstand halten", "mantener distancia", "↔️", "Bitte halten Sie Abstand.", "Por favor, mantenga distancia."),
    ], [
      cz("Wir müssen schnell eine Entscheidung ___.", "Tenemos que tomar rápido una decisión.", ["treffen", "machen", "geben", "tun"], "treffen", "Se «trifft» una decisión."),
      cz("Als Mutter ___ sie viel Verantwortung.", "Como madre asume mucha responsabilidad.", ["trägt", "macht", "gibt", "hält"], "trägt", "«Verantwortung tragen»."),
      cz("Bei der Prüfung spielt Erfahrung eine große ___.", "En el examen la experiencia juega un papel grande.", ["Rolle", "Rolle", "Frage", "Sache"].filter((x, i, a) => a.indexOf(x) === i).concat(["Zeit", "Reihe"]).slice(0, 4), "Rolle", "«eine Rolle spielen»."),
      cz("Die Regierung will neue Maßnahmen ___.", "El gobierno quiere tomar nuevas medidas.", ["ergreifen", "machen", "geben", "halten"], "ergreifen", "«Maßnahmen ergreifen»."),
      { kind: "build", es: "Por favor, mantenga distancia", answer: "Bitte halten Sie Abstand", extra: ["haltet", "Rücksicht", "nehmen"] },
      { kind: "write", es: "Decí que querés acordar un turno para el martes.", references: ["Ich möchte einen Termin für Dienstag vereinbaren", "Ich möchte für Dienstag einen Termin vereinbaren", "Ich möchte einen Termin am Dienstag vereinbaren"] },
      { kind: "dictation", de: "Die Stadt ergreift Maßnahmen gegen den Verkehr", es: "La ciudad toma medidas contra el tráfico" },
      { kind: "speak", de: "Geld spielt dabei keine Rolle", es: "El dinero no importa en esto" },
    ], "Una decisión importante", "Dos colegas deciden cómo seguir un proyecto", [
      ["f", "Frau Lenz", "Wir müssen heute eine Entscheidung treffen. Die Zeit läuft ab.", "Tenemos que tomar una decisión hoy. El tiempo se acaba."],
      ["m", "Herr Barth", "Ich trage die Verantwortung für das Team. Deshalb möchte ich alle hören.", "Yo asumo la responsabilidad del equipo. Por eso quiero escuchar a todos."],
      ["f", "Frau Lenz", "Gut. Wir sollten auf die Mitarbeiter Rücksicht nehmen und Maßnahmen ergreifen, bevor es zu spät ist.", "Bien. Deberíamos tener consideración con los empleados y tomar medidas antes de que sea tarde."],
      ["m", "Herr Barth", "Einverstanden. Ich vereinbare gleich einen Termin mit der Gruppe.", "De acuerdo. Acuerdo enseguida un turno con el grupo."],
    ], [
      ch("¿Qué tienen que hacer hoy?", ["Tomar una decisión", "Cerrar la empresa", "Viajar", "Cambiar de oficina"], "«heute eine Entscheidung treffen»"),
      ch("¿Quién asume la responsabilidad del equipo?", ["Herr Barth", "Frau Lenz", "Un cliente", "El banco"], "«Ich trage die Verantwortung»"),
      tf("Deciden no hacer nada.", false, "«Maßnahmen ergreifen»"),
    ], ["Cada idioma tiene combinaciones fijas: en español «tomás» una decisión, en alemán la «treffen» (encontrás). Aprender estos pares suena natural."], [
      { title: "Verbo + sustantivo, no al revés", body: ["Muchos sustantivos exigen un verbo concreto. Aprendelos en bloque, no por separado: «eine Entscheidung treffen», no «nehmen» ni «machen»."], table: { head: ["Alemán", "Español", "Verbo que NO se usa"], rows: [["eine Entscheidung treffen", "tomar una decisión", "nehmen"], ["Verantwortung tragen", "asumir responsabilidad", "geben"], ["Rücksicht nehmen", "tener consideración", "haben"], ["Maßnahmen ergreifen", "tomar medidas", "machen"]] } },
    ]),

    lesson("b2-koll-kommunikation", "Pedir, opinar y hablar", "Usar combinaciones fijas de comunicación y trámites.", "💬", [
      v("Kontakt aufnehmen", "ponerse en contacto", "📞", "Bitte nehmen Sie bald Kontakt auf.", "Por favor, póngase pronto en contacto."),
      v("Stellung nehmen", "tomar posición / opinar", "🗣️", "Der Minister nimmt zur Kritik Stellung.", "El ministro responde a la crítica."),
      v("Bescheid sagen", "avisar", "📢", "Sagen Sie mir bitte Bescheid, wenn es fertig ist.", "Avíseme, por favor, cuando esté listo."),
      v("Fragen stellen", "hacer preguntas", "❓", "Haben Sie noch Fragen? Dann stellen Sie sie bitte.", "¿Tiene más preguntas? Entonces hágalas, por favor."),
      v("Fehler machen", "cometer errores", "✏️", "Jeder macht mal Fehler.", "Todos cometen errores alguna vez."),
      v("einen Antrag stellen", "presentar una solicitud", "📨", "Sie können online einen Antrag stellen.", "Puede presentar una solicitud en línea."),
      v("Platz nehmen", "tomar asiento", "🪑", "Nehmen Sie bitte Platz.", "Tome asiento, por favor."),
      v("eine Rede halten", "dar un discurso", "🎤", "Zum Abschluss hält der Chef eine Rede.", "Al final el jefe da un discurso."),
      v("Kritik üben", "criticar", "🧐", "Die Opposition übt Kritik am Gesetz.", "La oposición critica la ley."),
    ], [
      cz("Der Direktor wird zum Plan ___ nehmen.", "El director va a opinar sobre el plan.", ["Stellung", "Rede", "Platz", "Bescheid"], "Stellung", "«Stellung nehmen» = opinar."),
      cz("Bitte ___ Sie mir Bescheid, wenn alles bereit ist.", "Por favor, avíseme cuando todo esté listo.", ["sagen", "machen", "geben", "halten"], "sagen", "«Bescheid sagen» = avisar."),
      cz("Zum Jubiläum ___ der Bürgermeister eine Rede.", "Para el aniversario el intendente da un discurso.", ["hält", "macht", "gibt", "nimmt"], "hält", "«eine Rede halten»."),
      cz("Man darf Fehler ___, wenn man lernt.", "Uno puede cometer errores si está aprendiendo.", ["machen", "treffen", "halten", "stellen"], "machen", "«Fehler machen»."),
      { kind: "build", es: "Tome asiento y haga sus preguntas", answer: "Nehmen Sie Platz und stellen Sie Ihre Fragen", extra: ["Nimm", "geben", "Bescheid"] },
      { kind: "write", es: "Decí que querés presentar una solicitud.", references: ["Ich möchte einen Antrag stellen", "Ich will einen Antrag stellen"] },
      { kind: "dictation", de: "Bitte nehmen Sie bald Kontakt mit uns auf", es: "Por favor, póngase pronto en contacto con nosotros" },
      { kind: "speak", de: "Nehmen Sie bitte Platz", es: "Tome asiento, por favor" },
    ], "Una reunión", "Dos colegas hablan de una reunión", [
      ["f", "Frau Dietz", "Wann nehmen Sie zum Vorschlag Stellung?", "¿Cuándo va a opinar sobre la propuesta?"],
      ["m", "Herr Roth", "Morgen. Ich sage Ihnen vorher Bescheid.", "Mañana. Le aviso antes."],
      ["f", "Frau Dietz", "Gut. Und wenn jemand Fragen stellt?", "Bien. ¿Y si alguien hace preguntas?"],
      ["m", "Herr Roth", "Dann antworte ich offen. Fehler machen gehört dazu.", "Entonces respondo con franqueza. Cometer errores es parte."],
    ], [
      ch("¿Cuándo opina Herr Roth sobre la propuesta?", ["Mañana", "Hoy", "El año próximo", "Ayer"], "«Morgen»"),
      ch("¿Qué hará antes?", ["Avisar", "Viajar", "Cancelar", "Renunciar"], "«sage Ihnen vorher Bescheid»"),
      tf("Herr Roth teme cometer errores.", false, "«Fehler machen gehört dazu»"),
    ], ["Los trámites y las reuniones tienen frases hechas: no se «hace» una pregunta, se la «stellt» (se pone)."], []),

    lesson("b2-koll-alltag", "Trabajo, tiempo y dinero", "Usar combinaciones fijas del trabajo, el tiempo libre y la economía.", "💼", [
      v("Zeit sparen", "ahorrar tiempo", "⏱️", "Mit dem Zug sparen wir Zeit.", "Con el tren ahorramos tiempo."),
      v("Überstunden machen", "hacer horas extra", "🕘", "Diese Woche mache ich viele Überstunden.", "Esta semana hago muchas horas extra."),
      v("Urlaub nehmen", "tomarse vacaciones", "🏖️", "Im Mai nehme ich Urlaub.", "En mayo me tomo vacaciones."),
      v("eine Pause machen", "hacer una pausa", "☕", "Wir machen jetzt eine Pause.", "Ahora hacemos una pausa."),
      v("Sport treiben", "hacer deporte", "🏃", "Er treibt jeden Tag Sport.", "Hace deporte todos los días.", "No se usa «machen»."),
      v("Geld verdienen", "ganar dinero", "💰", "Sie verdient gutes Geld.", "Gana buen dinero."),
      v("Karriere machen", "hacer carrera", "📈", "Er will bei der Bank Karriere machen.", "Quiere hacer carrera en el banco."),
      v("Wert legen auf", "dar importancia a", "💎", "Ich lege Wert auf Pünktlichkeit.", "Doy importancia a la puntualidad.", "Se construye con «auf» + acusativo."),
      v("Einfluss nehmen auf", "influir en", "🔀", "Die Presse nimmt Einfluss auf die Wahl.", "La prensa influye en las elecciones."),
    ], [
      cz("Die Firma will Zeit und Geld ___.", "La empresa quiere ahorrar tiempo y dinero.", ["sparen", "machen", "nehmen", "geben"], "sparen", "«Zeit sparen»."),
      cz("Nach dem Studium will sie bei einer Bank ___ machen.", "Después de estudiar quiere hacer carrera en un banco.", ["Karriere", "Urlaub", "Sport", "Pause"], "Karriere", "«Karriere machen»."),
      cz("Er treibt jeden Morgen ___.", "Hace deporte todas las mañanas.", ["Sport", "Karriere", "Pause", "Urlaub"], "Sport", "«Sport treiben»."),
      cz("Ich lege großen ___ auf gutes Essen.", "Doy gran importancia a la buena comida.", ["Wert", "Einfluss", "Rolle", "Rede"], "Wert", "«Wert legen auf»."),
      { kind: "build", es: "En agosto me tomo vacaciones", answer: "Im August nehme ich Urlaub", extra: ["nimmt", "mache", "Pause"] },
      { kind: "write", es: "Decí que hacés horas extra todas las semanas.", references: ["Ich mache jede Woche Überstunden", "Jede Woche mache ich Überstunden"] },
      { kind: "dictation", de: "Wir machen jetzt eine kurze Pause", es: "Ahora hacemos una pausa corta" },
      { kind: "speak", de: "Ich lege Wert auf Pünktlichkeit", es: "Doy importancia a la puntualidad" },
    ], "Un lunes en la oficina", "Dos compañeros hablan de sus planes", [
      ["f", "Frau Beck", "Ich mache diese Woche viele Überstunden, aber im Juli nehme ich Urlaub.", "Esta semana hago muchas horas extra, pero en julio me tomo vacaciones."],
      ["m", "Herr Wolf", "Ich lege Wert auf freie Zeit. Deshalb treibe ich jeden Abend Sport.", "Yo le doy importancia al tiempo libre. Por eso hago deporte todas las noches."],
      ["f", "Frau Beck", "Willst du hier Karriere machen?", "¿Querés hacer carrera acá?"],
      ["m", "Herr Wolf", "Vielleicht. Aber erst mache ich eine Pause und denke nach.", "Quizás. Pero primero hago una pausa y pienso."],
    ], [
      ch("¿Cuándo se toma vacaciones Frau Beck?", ["En julio", "En marzo", "En diciembre", "Mañana"], "«im Juli nehme ich Urlaub»"),
      ch("¿Qué hace Herr Wolf cada noche?", ["Deporte", "Horas extra", "Compras", "Viajes"], "«treibe ich jeden Abend Sport»"),
      tf("Herr Wolf ya decidió hacer carrera.", false, "«Vielleicht»"),
    ], ["Verbos como «treiben» o «legen» no se traducen palabra por palabra. Estas combinaciones son parte de lo que suena natural."], []),
  ], "Sos una compañera alemana que ayuda a practicar combinaciones fijas. Tuteás al usuario (du). Le das la primera mitad de una expresión (por ejemplo «eine Entscheidung …») y esperás que la complete; si se equivoca, le das la forma correcta.", "Hallo! Ich nenne dir den Anfang einer Wendung: 'eine Entscheidung …'. Wie geht es weiter?", "¡Hola! Te digo el comienzo de una expresión: «eine Entscheidung …». ¿Cómo sigue?"),

  // ───────────────────────── Verbos con preposición
  unit("verben-praep2", "Verbos con preposición (2)", "🔗", "B2", "Otros verbos que exigen una preposición fija y un caso concreto: la parte que más se confunde.", [
    lesson("b2-vp-ueber-von", "Verbos con «über», «von» y «aus»", "Usar verbos con über + acusativo, von + dativo y aus + dativo.", "🔗", [
      v("sich beklagen über", "quejarse de", "😤", "Er beklagt sich über den Lärm.", "Se queja del ruido.", "über + acusativo."),
      v("sich ärgern über", "enojarse por", "😠", "Ich ärgere mich über die Verspätung.", "Me enojo por la demora.", "über + acusativo."),
      v("sich wundern über", "extrañarse de", "😮", "Wir wundern uns über seine Antwort.", "Nos extraña su respuesta.", "über + acusativo."),
      v("sich informieren über", "informarse sobre", "ℹ️", "Ich informiere mich über die Preise.", "Me informo sobre los precios.", "über + acusativo."),
      v("sich unterhalten über", "conversar sobre", "💬", "Wir unterhalten uns über Politik.", "Conversamos sobre política.", "über + acusativo."),
      v("verfügen über", "disponer de", "🧰", "Die Firma verfügt über viele Mittel.", "La empresa dispone de muchos recursos.", "über + acusativo."),
      v("profitieren von", "beneficiarse de", "📈", "Alle profitieren von der Reform.", "Todos se benefician de la reforma.", "von + dativo."),
      v("sich ernähren von", "alimentarse de", "🥗", "Sie ernährt sich von Gemüse.", "Se alimenta de verduras.", "von + dativo."),
      v("bestehen aus", "constar de", "🧱", "Das Team besteht aus zehn Personen.", "El equipo consta de diez personas.", "aus + dativo."),
    ], [
      gz("Er beklagt sich ___ den Lärm.", "Se queja del ruido.", ["über", "auf", "für", "von"], "über", "«sich beklagen über» + acusativo."),
      gz("Ich informiere mich ___ die neuen Regeln.", "Me informo sobre las nuevas reglas.", ["über", "an", "bei", "nach"], "über", "«sich informieren über» + acusativo."),
      gz("Alle profitieren ___ dem neuen Gesetz.", "Todos se benefician de la nueva ley.", ["von", "über", "aus", "für"], "von", "«profitieren von» + dativo."),
      gz("Das Team besteht ___ vier Frauen und drei Männern.", "El equipo consta de cuatro mujeres y tres hombres.", ["aus", "von", "über", "auf"], "aus", "«bestehen aus» + dativo."),
      { kind: "build", es: "Me enojo por la demora", answer: "Ich ärgere mich über die Verspätung", extra: ["ärgert", "von", "der"] },
      { kind: "write", es: "Decí que te informás sobre los precios.", references: ["Ich informiere mich über die Preise", "Ich informiere mich über Preise"] },
      { kind: "dictation", de: "Wir unterhalten uns über die Reise", es: "Conversamos sobre el viaje" },
      { kind: "speak", de: "Die Firma verfügt über viele Mittel", es: "La empresa dispone de muchos recursos" },
    ], "Una queja", "Dos vecinos se quejan del ruido", [
      ["f", "Frau Ott", "Ich beklage mich schon lange über den Lärm im Haus.", "Hace tiempo que me quejo del ruido en el edificio."],
      ["m", "Herr Sahin", "Ich ärgere mich auch darüber. Wir sollten uns beim Vermieter informieren.", "A mí también me enoja. Deberíamos informarnos con el propietario."],
      ["f", "Frau Ott", "Er verfügt über einen Plan für ein ruhigeres Haus.", "Él dispone de un plan para una casa más tranquila."],
      ["m", "Herr Sahin", "Gut. Davon profitieren dann alle.", "Bien. De eso se benefician entonces todos."],
    ], [
      ch("¿De qué se queja Frau Ott?", ["Del ruido", "Del alquiler", "Del jefe", "Del tránsito"], "«über den Lärm»"),
      ch("¿Con quién deben informarse?", ["Con el propietario", "Con la policía", "Con un abogado", "Con el vecino"], "«beim Vermieter informieren»"),
      tf("Según Herr Sahin, solo algunos se benefician.", false, "«profitieren dann alle»"),
    ], ["En alemán cada verbo trae su preposición y su caso. No se deducen del español: hay que aprenderlos juntos."], [
      { title: "Verbo + preposición + caso", body: ["Aprendé cada verbo con su preposición, porque suele cambiar respecto del español. Con «über» el caso es acusativo; con «von» y «aus», dativo."], table: { head: ["Verbo", "Preposición y caso", "Ejemplo"], rows: [["sich beklagen", "über + Akk.", "Ich beklage mich über den Lärm."], ["sich informieren", "über + Akk.", "Wir informieren uns über die Preise."], ["profitieren", "von + Dat.", "Er profitiert von der Reform."], ["bestehen", "aus + Dat.", "Das Team besteht aus Frauen."]] } },
    ]),

    lesson("b2-vp-auf", "Verbos con «auf»", "Usar verbos que exigen auf + acusativo o auf + dativo.", "🎯", [
      v("beruhen auf", "basarse en", "🧱", "Der Plan beruht auf neuen Zahlen.", "El plan se basa en cifras nuevas.", "auf + dativo."),
      v("sich konzentrieren auf", "concentrarse en", "🎯", "Ich konzentriere mich auf die Arbeit.", "Me concentro en el trabajo.", "auf + acusativo."),
      v("sich spezialisieren auf", "especializarse en", "🔬", "Sie spezialisiert sich auf Kinderrecht.", "Se especializa en derecho de la niñez.", "auf + acusativo."),
      v("sich einigen auf", "ponerse de acuerdo en", "🤝", "Wir einigen uns auf einen Preis.", "Nos ponemos de acuerdo en un precio.", "auf + acusativo."),
      v("sich beziehen auf", "referirse a", "📎", "Ich beziehe mich auf Ihre E-Mail.", "Me refiero a su correo.", "auf + acusativo."),
      v("reagieren auf", "reaccionar a", "⚡", "Er reagiert sofort auf die Kritik.", "Reacciona enseguida a la crítica.", "auf + acusativo."),
      v("hoffen auf", "esperar (con esperanza)", "🌈", "Wir hoffen auf besseres Wetter.", "Esperamos mejor clima.", "auf + acusativo."),
      v("verweisen auf", "remitir a", "👉", "Er verweist auf den Bericht.", "Remite al informe.", "auf + acusativo."),
      v("achten auf", "prestar atención a", "👁️", "Achten Sie auf die Uhrzeit!", "¡Preste atención a la hora!", "auf + acusativo."),
    ], [
      gz("Wir einigen uns ___ einen Termin.", "Nos ponemos de acuerdo en una fecha.", ["auf", "für", "über", "mit"], "auf", "«sich einigen auf» + acusativo."),
      gz("Der Plan beruht ___ einer Studie.", "El plan se basa en un estudio.", ["auf", "über", "von", "an"], "auf", "«beruhen auf» + dativo."),
      gz("Ich beziehe mich ___ Ihren Brief.", "Me refiero a su carta.", ["auf", "an", "von", "für"], "auf", "«sich beziehen auf» + acusativo."),
      gz("Bitte achten Sie ___ die Zeit.", "Por favor, preste atención a la hora.", ["auf", "über", "an", "mit"], "auf", "«achten auf» + acusativo."),
      { kind: "build", es: "Me concentro en el examen", answer: "Ich konzentriere mich auf die Prüfung", extra: ["konzentriert", "über", "der"] },
      { kind: "write", es: "Decí que esperás mejor clima.", references: ["Ich hoffe auf besseres Wetter", "Wir hoffen auf besseres Wetter"] },
      { kind: "dictation", de: "Er reagiert nicht auf die Kritik", es: "No reacciona a la crítica" },
      { kind: "speak", de: "Ich beziehe mich auf Ihre E-Mail", es: "Me refiero a su correo" },
    ], "Una negociación", "Dos socios se ponen de acuerdo", [
      ["f", "Frau Ibsen", "Ich beziehe mich auf unser Angebot. Wir sollten uns auf einen Preis einigen.", "Me refiero a nuestra oferta. Deberíamos ponernos de acuerdo en un precio."],
      ["m", "Herr Dahl", "Ich verweise auf unsere Berechnung. Sie beruht auf aktuellen Zahlen.", "Remito a nuestro cálculo. Se basa en cifras actuales."],
      ["f", "Frau Ibsen", "Gut. Ich hoffe auf eine schnelle Lösung.", "Bien. Espero una solución rápida."],
      ["m", "Herr Dahl", "Wir reagieren morgen auf Ihre Antwort.", "Mañana respondemos a su respuesta."],
    ], [
      ch("¿Sobre qué quieren ponerse de acuerdo?", ["Un precio", "Una fecha", "Un lugar", "Un contrato de trabajo"], "«auf einen Preis einigen»"),
      ch("¿En qué se basa el cálculo?", ["En cifras actuales", "En una opinión", "En un rumor", "En un deseo"], "«auf aktuellen Zahlen»"),
      tf("Herr Dahl responde hoy mismo.", false, "«morgen»"),
    ], ["«Auf» es la preposición más frecuente entre estos verbos. Con dativo suele marcar una base; con acusativo, un destino o una referencia."], [
      { title: "Verbos con «auf»", body: ["Con verbos de dirección o de referencia, «auf» pide acusativo. Con «beruhen» pide dativo (algo descansa sobre algo)."], table: { head: ["Verbo", "Caso", "Ejemplo"], rows: [["sich konzentrieren auf", "Akk.", "auf die Arbeit"], ["sich beziehen auf", "Akk.", "auf Ihren Brief"], ["reagieren auf", "Akk.", "auf die Kritik"], ["beruhen auf", "Dat.", "auf einer Studie"]] } },
    ]),

    lesson("b2-vp-fuer-zu", "Verbos con «für», «zu» y «auf»", "Usar verbos con für + acusativo, zu + dativo y vorbereiten auf.", "🔁", [
      v("sich bedanken für", "agradecer por", "🙏", "Ich bedanke mich für Ihre Hilfe.", "Le agradezco su ayuda.", "für + acusativo."),
      v("sich eignen für", "ser apto para", "✅", "Das Zimmer eignet sich für Gäste.", "La habitación es apta para invitados.", "für + acusativo."),
      v("sich einsetzen für", "luchar por", "✊", "Sie setzt sich für Kinder ein.", "Lucha por los chicos.", "für + acusativo."),
      v("sich engagieren für", "comprometerse con", "🌱", "Er engagiert sich für den Umweltschutz.", "Se compromete con el medio ambiente.", "für + acusativo."),
      v("gehören zu", "pertenecer a", "🧩", "Dieser Raum gehört zum Haus.", "Esta sala pertenece a la casa.", "zu + dativo."),
      v("neigen zu", "tender a", "↗️", "Er neigt zu Ungeduld.", "Tiende a la impaciencia.", "zu + dativo."),
      v("beitragen zu", "contribuir a", "➕", "Jeder kann zur Lösung beitragen.", "Cada uno puede contribuir a la solución.", "zu + dativo."),
      v("sich entschließen zu", "decidirse a", "🎬", "Er entschließt sich zu einer Reise.", "Se decide a hacer un viaje.", "zu + dativo."),
      v("sich vorbereiten auf", "prepararse para", "📝", "Ich bereite mich auf die Prüfung vor.", "Me preparo para el examen.", "auf + acusativo."),
    ], [
      gz("Ich bedanke mich ___ das Geschenk.", "Agradezco el regalo.", ["für", "auf", "über", "zu"], "für", "«sich bedanken für» + acusativo."),
      gz("Sie setzt sich ___ den Frieden ein.", "Lucha por la paz.", ["für", "an", "von", "zu"], "für", "«sich einsetzen für» + acusativo."),
      gz("Der Beitrag gehört ___ dem Ergebnis.", "El aporte pertenece al resultado.", ["zu", "für", "auf", "an"], "zu", "«gehören zu» + dativo."),
      gz("Jeder kann ___ einer Lösung beitragen.", "Cada uno puede contribuir a una solución.", ["zu", "für", "an", "mit"], "zu", "«beitragen zu» + dativo."),
      { kind: "build", es: "Me preparo para la entrevista", answer: "Ich bereite mich auf das Gespräch vor", extra: ["bereitet", "für", "dem"] },
      { kind: "write", es: "Decí que te comprometés con el medio ambiente.", references: ["Ich engagiere mich für den Umweltschutz", "Ich setze mich für den Umweltschutz ein"] },
      { kind: "dictation", de: "Sie neigt zu zu viel Arbeit", es: "Tiende a trabajar demasiado" },
      { kind: "speak", de: "Ich bedanke mich für Ihre Hilfe", es: "Le agradezco su ayuda" },
    ], "Un voluntariado", "Una voluntaria cuenta sobre su trabajo", [
      ["f", "Frau Aydin", "Ich engagiere mich für Kinder aus armen Familien.", "Me comprometo con chicos de familias pobres."],
      ["m", "Herr Roth", "Wie viele gehören zu Ihrer Gruppe?", "¿Cuántos pertenecen a su grupo?"],
      ["f", "Frau Aydin", "Etwa zwanzig. Jeder trägt zum Erfolg bei. Ich bedanke mich bei allen.", "Unos veinte. Cada uno contribuye al éxito. Agradezco a todos."],
      ["m", "Herr Roth", "Ich bereite mich auf einen Einsatz vor. Das eignet sich gut für Anfänger.", "Me preparo para una intervención. Eso es adecuado para principiantes."],
    ], [
      ch("¿Con quién se compromete Frau Aydin?", ["Con chicos de familias pobres", "Con ancianos", "Con animales", "Con enfermos"], "«für Kinder aus armen Familien»"),
      ch("¿Cuántos pertenecen al grupo?", ["Unos veinte", "Dos", "Cien", "Cinco"], "«Etwa zwanzig»"),
      tf("Herr Roth no se prepara para nada.", false, "«Ich bereite mich auf einen Einsatz vor»"),
    ], ["«Für» y «zu» son las otras dos preposiciones frecuentes. Con «für» el caso es acusativo y con «zu» dativo."], [
      { title: "Verbos con «für» y «zu»", body: ["Los verbos de apoyo o aptitud toman «für» + acusativo. Los verbos de pertenencia, tendencia o resultado toman «zu» + dativo."], table: { head: ["Verbo", "Preposición y caso", "Ejemplo"], rows: [["sich einsetzen", "für + Akk.", "für den Frieden"], ["sich bedanken", "für + Akk.", "für die Hilfe"], ["gehören", "zu + Dat.", "zum Team"], ["beitragen", "zu + Dat.", "zur Lösung"]] } },
    ]),
  ], "Sos un compañero de estudios alemán. Tuteás al usuario (du). Le das un verbo (por ejemplo «sich ärgern») y le pedís que arme una frase con la preposición y el caso correctos; si se equivoca, le mostrás la forma correcta.", "Hallo! Ich nenne dir ein Verb: 'sich ärgern'. Welche Präposition passt dazu, und wie sieht ein Satz aus?", "¡Hola! Te digo un verbo: «sich ärgern». ¿Qué preposición va y cómo queda una frase?"),

  // ───────────────────────── Lengua coloquial
  unit("umgangssprache", "Alemán de la calle", "💬", "B2", "Cómo habla la gente de verdad: reacciones, verbos informales, partículas y mensajes de chat.", [
    lesson("b2-umgang-reaktion", "Reacciones y exclamaciones", "Reaccionar como un hablante nativo: sorpresa, desacuerdo, acuerdo y asombro.", "😮", [
      v("krass", "tremendo / increíble", "🤯", "Das ist ja krass!", "¡Eso es tremendo!", "Informal; muy frecuente entre jóvenes."),
      v("mega", "súper", "🌟", "Der Film war mega.", "La película estuvo genial.", "Informal; sirve como «muy»."),
      v("echt", "de verdad / en serio", "👍", "Echt? Das habe ich nicht gewusst.", "¿En serio? No lo sabía."),
      v("Quatsch", "tontería", "🙄", "Quatsch, das stimmt nicht.", "Tonterías, eso no es cierto."),
      v("Na ja", "bueno… (duda)", "🤷", "Na ja, es war nicht schlecht.", "Bueno, no estuvo mal.", "Expresa duda o falta de entusiasmo."),
      v("Tja", "y bueno / qué se le va a hacer", "😅", "Tja, so ist das Leben.", "Y bueno, así es la vida."),
      v("Mannomann", "¡caramba!", "😲", "Mannomann, ist das heiß!", "¡Caramba, qué calor!"),
      v("Wahnsinn", "una locura", "🤪", "Wahnsinn, wie viele Leute da waren!", "¡Una locura la cantidad de gente que había!"),
      v("nee", "no (coloquial)", "🙅", "Nee, ich habe keine Lust.", "No, no tengo ganas."),
    ], [
      cs("Der Film war ___ gut!", "¡La película estuvo súper buena!", ["mega", "nee", "halt", "mal"], "mega", "«mega» = súper (informal)."),
      cs("___, das glaube ich nicht!", "¡Tonterías, eso no lo creo!", ["Quatsch", "mega", "echt", "krass"], "Quatsch", "«Quatsch» = tonterías."),
      cs("___ hast du das alles allein gemacht?", "¿De verdad hiciste todo eso solo?", ["Echt", "Quatsch", "Nee", "Tja"], "Echt", "«echt?» = ¿en serio?"),
      cs("___, was für ein Wetter!", "¡Caramba, qué clima!", ["Mannomann", "Quatsch", "Nee", "Na ja"], "Mannomann", "«Mannomann» = ¡caramba!"),
      { kind: "build", es: "Bueno, no estuvo mal", answer: "Na ja, es war nicht schlecht", extra: ["Tja", "ist", "gut"] },
      { kind: "write", es: "Reaccioná con asombro: «¡Es una locura cuánta gente había!»", references: ["Wahnsinn, wie viele Leute da waren", "Wahnsinn, wie viele Leute da waren!", "Das ist Wahnsinn, wie viele Leute da waren"] },
      { kind: "dictation", de: "Nee, das stimmt echt nicht", es: "No, eso de verdad no es cierto" },
      { kind: "speak", de: "Mannomann, ist das heiß", es: "Caramba, qué calor" },
    ], "Después del concierto", "Dos amigos comentan un concierto", [
      ["f", "Lisa", "Mannomann, war das ein Konzert! Wahnsinn!", "¡Caramba, qué concierto! ¡Una locura!"],
      ["m", "Jan", "Echt? Ich fand es nur okay. Na ja, die Band war mega, aber der Sound war schlecht.", "¿En serio? A mí me pareció solo bien. Bueno, la banda estuvo súper, pero el sonido era malo."],
      ["f", "Lisa", "Quatsch! Der Sound war doch toll.", "¡Tonterías! El sonido estuvo buenísimo."],
      ["m", "Jan", "Tja, Geschmack ist verschieden.", "Y bueno, los gustos son distintos."],
    ], [
      ch("¿Cómo califica Lisa el concierto?", ["Una locura", "Aburrido", "Corto", "Barato"], "«Wahnsinn»"),
      ch("¿Qué le pareció malo a Jan?", ["El sonido", "La banda", "El precio", "La fecha"], "«der Sound war schlecht»"),
      tf("Jan dice «Quatsch» sobre lo que dijo Lisa.", false, "«Quatsch!» lo dice Lisa"),
    ], ["En la calle se habla con interjecciones cortas que no aparecen en los libros: aprenderlas hace que suenes más natural."], []),

    lesson("b2-umgang-verben", "Verbos y palabras del día a día", "Entender verbos y palabras informales que se oyen todo el tiempo.", "🗨️", [
      v("chillen", "descansar / relajarse", "🛋️", "Am Sonntag chille ich zu Hause.", "El domingo descanso en casa.", "Del inglés «chill»."),
      v("zocken", "jugar videojuegos", "🎮", "Die Jungs zocken den ganzen Abend.", "Los chicos juegan videojuegos toda la noche."),
      v("labern", "charlar sin parar / hablar de más", "🗣️", "Hör auf zu labern und komm!", "¡Dejá de hablar de más y vení!"),
      v("checken", "entender / revisar", "✔️", "Ich muss das noch checken.", "Todavía tengo que revisarlo."),
      v("kapieren", "entender / captar", "💡", "Hast du das kapiert?", "¿Lo captaste?"),
      v("meckern", "quejarse (sin motivo)", "😒", "Er meckert den ganzen Tag.", "Se queja todo el día."),
      v("rumhängen", "estar sin hacer nada", "😴", "Ich will heute nicht rumhängen.", "Hoy no quiero estar sin hacer nada."),
      v("der Kumpel", "el compañero / amigo", "🤜", "Mein Kumpel hilft mir beim Umzug.", "Mi compañero me ayuda con la mudanza."),
      v("die Knete", "la plata (coloquial)", "💵", "Ich habe keine Knete mehr.", "Ya no tengo plata.", "Muy coloquial."),
    ], [
      cs("Am Wochenende will ich nur ___ und nichts tun.", "El fin de semana quiero solo descansar y no hacer nada.", ["chillen", "zocken", "meckern", "labern"], "chillen", "«chillen» = relajarse."),
      cs("Er ___ den ganzen Abend am Computer.", "Juega videojuegos toda la noche en la computadora.", ["zockt", "chillt", "kapiert", "meckert"], "zockt", "«zocken» = jugar videojuegos."),
      cs("Hast du die Aufgabe ___?", "¿Entendiste la tarea?", ["kapiert", "gezockt", "gechillt", "gelabert"], "kapiert", "«kapieren» = entender."),
      cs("Mein ___ hat mir sein Auto geliehen.", "Mi compañero me prestó su auto.", ["Kumpel", "Knete", "Quatsch", "Wahnsinn"], "Kumpel", "«der Kumpel» = amigo."),
      { kind: "build", es: "No entendí nada", answer: "Ich habe nichts gecheckt", extra: ["hat", "kapieren", "alles"] },
      { kind: "write", es: "Decí que el domingo descansás en casa.", references: ["Am Sonntag chille ich zu Hause", "Am Sonntag chille ich daheim", "Sonntags chille ich zu Hause"] },
      { kind: "dictation", de: "Er meckert den ganzen Tag", es: "Se queja todo el día" },
      { kind: "speak", de: "Mein Kumpel zockt gern am Abend", es: "A mi compañero le gusta jugar videojuegos de noche" },
    ], "Un domingo", "Dos amigos planean el domingo", [
      ["m", "Ben", "Ich chille morgen zu Hause. Und du?", "Mañana descanso en casa. ¿Y vos?"],
      ["f", "Mia", "Ich hänge nur rum. Mein Kumpel kommt vorbei, wir zocken ein bisschen.", "Yo no hago nada. Mi compañero viene y jugamos un rato videojuegos."],
      ["m", "Ben", "Hast du das neue Spiel schon gecheckt?", "¿Ya probaste el juego nuevo?"],
      ["f", "Mia", "Nee, noch nicht. Mir fehlt die Knete dafür.", "No, todavía no. Me falta la plata para eso."],
    ], [
      ch("¿Qué hará Ben mañana?", ["Descansar en casa", "Trabajar", "Viajar", "Estudiar"], "«Ich chille morgen zu Hause»"),
      ch("¿Qué harán Mia y su compañero?", ["Jugar videojuegos", "Cocinar", "Ir al cine", "Estudiar"], "«wir zocken ein bisschen»"),
      tf("Mia ya probó el juego nuevo.", false, "«Nee, noch nicht»"),
    ], ["Hay verbos que no están en el diccionario escolar pero que oirás todos los días. Estas palabras te ayudan a entender conversaciones de jóvenes."], []),

    lesson("b2-umgang-partikeln", "Las partículas «halt», «ne», «doch», «mal»…", "Entender para qué sirven las partículas modales en la conversación.", "🎛️", [
      v("halt", "es así nomás (resignación)", "🤷", "Das ist halt so.", "Es así nomás.", "Equivale a «eben»: indica que algo es así y no se puede cambiar."),
      v("ne", "¿no? (coloquial)", "👂", "Du kommst auch, ne?", "Vos también venís, ¿no?", "Versión corta de «nicht wahr»."),
    ], [
      gz("Kannst du mir ___ helfen?", "¿Podés ayudarme un momento?", ["mal", "doch", "wohl", "eben"], "mal", "«mal» suaviza el pedido."),
      gz("Wo bist du ___ gewesen?", "¿Dónde estuviste, che?", ["denn", "mal", "eben", "ja"], "denn", "«denn» en una pregunta muestra interés o impaciencia."),
      gz("Das ist ___ so, da kann man nichts machen.", "Es así nomás, no se puede hacer nada.", ["halt", "mal", "denn", "doch"], "halt", "«halt» expresa resignación."),
      gz("Du weißt ___, dass ich morgen früh aufstehen muss.", "Ya sabés que mañana tengo que levantarme temprano.", ["ja", "mal", "denn", "halt"], "ja", "«ja» recuerda algo que ambos saben."),
      { kind: "build", es: "Eso es así nomás", answer: "Das ist halt so", extra: ["sind", "ne", "mal"] },
      { kind: "write", es: "Pedí con suavidad que te ayuden un momento.", references: ["Kannst du mir mal helfen", "Kannst du mir bitte mal helfen", "Könntest du mir mal helfen"] },
      { kind: "dictation", de: "Du kommst auch, ne", es: "Vos también venís, ¿no?" },
      { kind: "speak", de: "Das ist halt so", es: "Es así nomás" },
    ], "Un pedido amable", "Dos compañeros de cuarto hablan", [
      ["f", "Anna", "Kannst du mir mal helfen? Ich finde den Schlüssel nicht.", "¿Podés ayudarme un momento? No encuentro la llave."],
      ["m", "Tom", "Wo hast du ihn denn zuletzt gesehen?", "¿Dónde la viste por última vez, che?"],
      ["f", "Anna", "Keine Ahnung. Das ist halt immer das Gleiche.", "Ni idea. Es siempre lo mismo."],
      ["m", "Tom", "Du kommst doch heute Abend mit, ne?", "Vos venís esta noche, ¿no?"],
    ], [
      ch("¿Qué no encuentra Anna?", ["La llave", "El celular", "El abrigo", "La billetera"], "«den Schlüssel nicht»"),
      ch("¿Qué le pregunta Tom?", ["Dónde la vio por última vez", "Cuánto cuesta", "A qué hora vuelve", "Quién la tiene"], "«zuletzt gesehen»"),
      tf("Anna sabe dónde está la llave.", false, "«Keine Ahnung»"),
    ], ["Las partículas modales no se traducen palabra por palabra, pero cambian el tono: suavizan, reprochan, muestran sorpresa o resignación."], [
      { title: "Para qué sirven", body: ["Son palabras cortas que no cambian el sentido literal pero sí el tono. Una oración sin ellas suena seca; con ellas, natural."], table: { head: ["Partícula", "Función", "Ejemplo"], rows: [["mal", "suaviza un pedido", "Hilf mir mal."], ["denn", "muestra interés en una pregunta", "Wo bist du denn?"], ["doch", "contradice o insiste", "Du kommst doch mit?"], ["ja", "recuerda algo conocido", "Du weißt ja, ..."], ["halt / eben", "resignación", "Das ist halt so."], ["wohl", "suposición", "Er ist wohl krank."]] } },
    ]),

    lesson("b2-umgang-chat", "Mensajes y despedidas", "Leer y escribir mensajes cortos, abreviaturas y fórmulas de buena onda.", "📱", [
      v("LG", "saludos (liebe Grüße)", "💌", "Bis morgen! LG, Tom.", "¡Hasta mañana! Saludos, Tom.", "Abreviatura de «liebe Grüße»."),
      v("MFG", "saludos cordiales (Mit freundlichen Grüßen)", "✉️", "MFG, Ihr Peter Braun.", "Saludos cordiales, Peter Braun.", "Más formal."),
      v("HDL", "te quiero mucho (Hab dich lieb)", "💕", "Gute Nacht, hdl!", "¡Buenas noches, te quiero!", "Solo entre gente cercana."),
      v("Bis später", "hasta luego", "🕒", "Bis später, wir sehen uns!", "¡Hasta luego, nos vemos!"),
      v("Gute Besserung", "que te mejores", "🤒", "Gute Besserung und bis bald!", "¡Que te mejores y hasta pronto!"),
      v("Viel Erfolg", "mucho éxito", "🍀", "Viel Erfolg bei der Prüfung!", "¡Mucho éxito en el examen!"),
      v("Alles Gute", "todo lo mejor", "🎁", "Alles Gute zum Geburtstag!", "¡Todo lo mejor para tu cumpleaños!"),
      v("Daumen drücken", "cruzar los dedos", "🤞", "Ich drücke dir die Daumen.", "Te cruzo los dedos."),
      v("Kopf hoch", "ánimo", "💪", "Kopf hoch, das wird schon!", "¡Ánimo, ya va a salir!"),
    ], [
      cs("Ich drücke dir die ___ für morgen.", "Te cruzo los dedos para mañana.", ["Daumen", "Hände", "Finger", "Augen"], "Daumen", "En alemán se «aprietan los pulgares»."),
      cs("Er ist krank. ___ und bis bald!", "Está enfermo. ¡Que se mejore y hasta pronto!", ["Gute Besserung", "Viel Erfolg", "Alles Gute", "Bis später"], "Gute Besserung", "Se dice a quien está enfermo."),
      cs("Morgen hast du die Prüfung. ___!", "Mañana tenés el examen. ¡Mucho éxito!", ["Viel Erfolg", "Gute Besserung", "Alles Gute", "Kopf hoch"], "Viel Erfolg", "Se dice a quien afronta un desafío."),
      cs("Ich muss los. ___, wir sehen uns!", "Tengo que irme. ¡Hasta luego, nos vemos!", ["Bis später", "Gute Besserung", "Alles Gute", "Viel Erfolg"], "Bis später", "Una despedida breve."),
      { kind: "build", es: "Mucho éxito en tu examen", answer: "Viel Erfolg bei deiner Prüfung", extra: ["Gute", "in", "deinem"] },
      { kind: "write", es: "Escribile a un amigo enfermo que se mejore.", references: ["Gute Besserung", "Gute Besserung und bis bald", "Ich wünsche dir gute Besserung"] },
      { kind: "dictation", de: "Alles Gute zum Geburtstag", es: "Todo lo mejor para tu cumpleaños" },
      { kind: "speak", de: "Ich drücke dir die Daumen", es: "Te cruzo los dedos" },
    ], "Un chat de grupo", "Dos amigos se mandan mensajes", [
      ["f", "Jule", "Morgen ist deine Prüfung, oder? Viel Erfolg! Ich drücke dir die Daumen.", "Mañana es tu examen, ¿no? ¡Mucho éxito! Te cruzo los dedos."],
      ["m", "Tim", "Danke! Ich bin nervös. Hdl und bis später.", "¡Gracias! Estoy nervioso. Te quiero y hasta luego."],
      ["f", "Jule", "Kopf hoch, das wird schon. LG, Jule.", "Ánimo, ya va a salir. Saludos, Jule."],
      ["m", "Tim", "Und danke, dass du immer da bist. Alles Gute auch für dich!", "Y gracias por estar siempre ahí. ¡Todo lo mejor para vos también!"],
    ], [
      ch("¿Qué tiene Tim mañana?", ["Un examen", "Un viaje", "Una fiesta", "Una cita médica"], "«deine Prüfung»"),
      ch("¿Cómo se siente Tim?", ["Nervioso", "Tranquilo", "Enfermo", "Contento"], "«Ich bin nervös»"),
      tf("Jule le desea mucho éxito.", true, "«Viel Erfolg»"),
    ], ["En los mensajes se usan siglas y fórmulas breves que cambian según la confianza: LG es informal, MFG es formal."], []),
  ], "Sos un joven alemán simpático que chatea por WhatsApp. Tuteás al usuario (du). Escribís con abreviaturas y expresiones coloquiales («krass», «mega», «halt», «LG»). Si el usuario no entiende algo, lo explicás en lenguaje simple.", "Hey! Na, wie geht's? Was machst du heute so?", "¡Hey! ¿Y qué tal? ¿Qué hacés hoy?"),

  // ───────────────────────── Regionalismos
  unit("regionen", "Alemán de cada región", "🗺️", "B2", "Saludos, palabras y diferencias entre Alemania, Austria y Suiza: lo que se dice distinto según el lugar.", [
    lesson("b2-region-gruesse", "Saludos y despedidas por región", "Reconocer cómo se saluda y se despide según la región.", "👋", [
      v("Moin", "hola (norte de Alemania)", "🌊", "Moin! Wie geht's dir?", "¡Hola! ¿Cómo andás?", "Se usa en el norte a cualquier hora."),
      v("Servus", "hola / chau (Baviera, Austria)", "🏔️", "Servus, bis morgen!", "¡Chau, hasta mañana!", "Sirve para saludar y para despedirse."),
      v("Grüß Gott", "buen día (sur de Alemania, Austria)", "🙏", "Grüß Gott, Frau Huber.", "Buen día, señora Huber.", "Fórmula tradicional, algo formal."),
      v("Griaß di", "hola (dialecto bávaro)", "🍺", "Griaß di! Wie schaut's aus?", "¡Hola! ¿Cómo va?", "Dialecto: no se escribe igual en todos lados."),
      v("Grüezi", "buen día (Suiza)", "🇨🇭", "Grüezi, einen Kaffee bitte.", "Buen día, un café, por favor.", "Saludo suizo, formal."),
      v("Auf Wiederschauen", "hasta luego (Austria)", "🇦🇹", "Auf Wiederschauen, bis nächste Woche!", "Hasta luego, hasta la semana próxima.", "Variante austríaca de «Auf Wiedersehen»."),
      v("Tschüssi", "chau chau (afectuoso)", "🙋", "Tschüssi, bis später!", "Chau chau, ¡hasta luego!", "Informal y cariñoso."),
      v("Ciao", "chau (informal)", "🇮🇹", "Ciao, ich muss los.", "Chau, tengo que irme.", "Se usa en toda Alemania."),
      v("Prost", "salud (brindis)", "🍻", "Prost! Auf das neue Jahr!", "¡Salud! ¡Por el año nuevo!"),
    ], [
      cs("In Hamburg sagt man zur Begrüßung ___.", "En Hamburgo se dice como saludo «Moin».", ["Moin", "Servus", "Grüezi", "Prost"], "Moin", "El norte de Alemania saluda con «Moin»."),
      cs("In Zürich sagt man freundlich ___.", "En Zúrich se dice amablemente «Grüezi».", ["Grüezi", "Moin", "Ciao", "Prost"], "Grüezi", "Saludo típico suizo."),
      cs("In Wien sagt man beim Abschied ___.", "En Viena se dice al despedirse «Auf Wiederschauen».", ["Auf Wiederschauen", "Moin", "Grüezi", "Prost"], "Auf Wiederschauen", "Variante austríaca."),
      cs("Beim Anstoßen ruft man ___!", "Al brindar se grita «Prost».", ["Prost", "Moin", "Ciao", "Tschüssi"], "Prost", "El brindis alemán."),
      { kind: "build", es: "Chau, hasta mañana", answer: "Servus, bis morgen", extra: ["Moin", "heute", "Grüezi"] },
      { kind: "write", es: "Saludá a un vecino con «Grüß Gott».", references: ["Grüß Gott", "Grüß Gott, Herr Müller", "Grüß Gott, Frau Müller"] },
      { kind: "dictation", de: "Moin, wie geht es dir", es: "Hola, ¿cómo estás?" },
      { kind: "speak", de: "Servus, bis morgen", es: "Chau, hasta mañana" },
    ], "Tres saludos", "Tres viajeros se encuentran en un tren", [
      ["f", "Greta", "Moin! Ich komme aus Hamburg. Und woher kommen Sie?", "¡Hola! Vengo de Hamburgo. ¿Y usted de dónde viene?"],
      ["m", "Herr Huber", "Grüß Gott! Ich bin aus Salzburg. Bei uns sagt man Servus.", "¡Buen día! Soy de Salzburgo. Entre nosotros se dice Servus."],
      ["f", "Greta", "Und in der Schweiz? Grüezi, oder?", "¿Y en Suiza? Grüezi, ¿no?"],
      ["m", "Herr Huber", "Genau. Prost auf die Vielfalt!", "Exacto. ¡Salud por la diversidad!"],
    ], [
      ch("¿De dónde viene Greta?", ["De Hamburgo", "De Viena", "De Zúrich", "De Múnich"], "«aus Hamburg»"),
      ch("¿Qué se dice en Suiza?", ["Grüezi", "Moin", "Servus", "Ciao"], "«Grüezi»"),
      tf("Herr Huber brinda por la diversidad.", true, "«Prost auf die Vielfalt»"),
    ], ["El alemán no es uno solo: cada región tiene su saludo. Conocerlos te ayuda a entender y a integrarte rápido."], []),

    lesson("b2-region-oesterreich", "Palabras de Austria", "Reconocer palabras típicas de Austria y su equivalente en Alemania.", "🇦🇹", [
      v("die Erdäpfel", "las papas (Austria)", "🥔", "Zum Essen gibt es Erdäpfel.", "Para comer hay papas.", "En Alemania: Kartoffeln."),
      v("der Paradeiser", "el tomate (Austria)", "🍅", "Der Paradeiser ist reif.", "El tomate está maduro.", "En Alemania: Tomate."),
      v("die Semmel", "el pancito (Austria/sur)", "🥐", "Ich hole frische Semmeln.", "Voy a buscar pancitos frescos.", "En el norte: Brötchen."),
      v("das Sackerl", "la bolsita (Austria)", "🛍️", "Brauchen Sie ein Sackerl?", "¿Necesita una bolsita?", "En Alemania: Tüte."),
      v("der Jänner", "enero (Austria)", "❄️", "Im Jänner ist es sehr kalt.", "En enero hace mucho frío.", "En Alemania: Januar."),
      v("die Marille", "el damasco (Austria)", "🍑", "Die Marillen sind süß.", "Los damascos son dulces.", "En Alemania: Aprikose."),
      v("der Topfen", "la ricota fresca (Austria)", "🧀", "Der Topfenstrudel schmeckt gut.", "El strudel de ricota está rico.", "En Alemania: Quark."),
      v("der Obers", "la crema de leche (Austria)", "🥛", "Zum Kuchen gibt es Obers.", "Con la torta hay crema.", "En Alemania: Sahne."),
      v("der Fleischhauer", "el carnicero (Austria)", "🥩", "Beim Fleischhauer kaufe ich Wurst.", "En la carnicería compro fiambre.", "En Alemania: Metzger o Fleischer."),
    ], [
      cs("In Wien kauft man Kartoffeln unter dem Namen ___.", "En Viena se compran papas con el nombre «Erdäpfel».", ["Erdäpfel", "Marillen", "Topfen", "Obers"], "Erdäpfel", "«Erdäpfel» = papas (Austria)."),
      cs("Im Süden isst man morgens eine ___.", "En el sur se come a la mañana un pancito.", ["Semmel", "Marille", "Obers", "Jänner"], "Semmel", "«Semmel» = Brötchen."),
      cs("Der erste Monat des Jahres heißt in Österreich ___.", "El primer mes del año se llama en Austria «Jänner».", ["Jänner", "Januar", "Semmel", "Topfen"], "Jänner", "Variante austríaca de Januar."),
      cs("Zum Kuchen passt ___ sehr gut.", "A la torta le va muy bien la crema.", ["Obers", "Topfen", "Erdäpfel", "Marille"], "Obers", "«Obers» = Sahne."),
      { kind: "build", es: "En enero hace mucho frío", answer: "Im Jänner ist es sehr kalt", extra: ["Januar", "war", "heiß"] },
      { kind: "write", es: "Decí que comprás damascos en el mercado.", references: ["Ich kaufe Marillen auf dem Markt", "Auf dem Markt kaufe ich Marillen"] },
      { kind: "dictation", de: "Der Topfenstrudel ist sehr gut", es: "El strudel de ricota está muy rico" },
      { kind: "speak", de: "Im Jänner ist es kalt", es: "En enero hace frío" },
    ], "En un mercado de Viena", "Una turista compra en un puesto", [
      ["f", "Frau Roth", "Grüß Gott. Ich hätte gern ein Kilo Erdäpfel und drei Paradeiser.", "Buen día. Quisiera un kilo de papas y tres tomates."],
      ["m", "Herr Wimmer", "Gern. Sie sind nicht von hier, oder? Sie sagen Tomaten?", "Con gusto. Usted no es de acá, ¿no? ¿Dice «Tomaten»?"],
      ["f", "Frau Roth", "Genau. Ich komme aus Köln. Gibt es auch Marillen?", "Exacto. Vengo de Colonia. ¿Hay también damascos?"],
      ["m", "Herr Wimmer", "Ja, sie sind frisch. Brauchen Sie ein Sackerl dazu?", "Sí, están frescos. ¿Necesita una bolsita?"],
    ], [
      ch("¿Qué compra la señora?", ["Papas y tomates", "Pan y queso", "Carne y vino", "Flores"], "«Erdäpfel und drei Paradeiser»"),
      ch("¿De dónde es la señora?", ["De Colonia", "De Viena", "De Zúrich", "De Salzburgo"], "«aus Köln»"),
      tf("El vendedor ofrece una bolsita.", true, "«Sackerl»"),
    ], ["Austria tiene su propio vocabulario cotidiano, sobre todo en comida. Cuanto antes lo reconozcas, menos confusión en el mercado."], []),

    lesson("b2-region-schweiz", "Palabras de Suiza y del norte", "Reconocer palabras típicas de Suiza y del norte de Alemania.", "🇨🇭", [
      v("das Velo", "la bicicleta (Suiza)", "🚲", "Ich fahre mit dem Velo zur Arbeit.", "Voy al trabajo en bicicleta.", "En Alemania: Fahrrad."),
      v("das Billett", "el boleto (Suiza)", "🎟️", "Das Billett kostet vier Franken.", "El boleto cuesta cuatro francos.", "En Alemania: Fahrkarte."),
      v("das Natel", "el celular (Suiza)", "📱", "Mein Natel hat keinen Akku.", "Mi celular no tiene batería.", "En Alemania: Handy."),
      v("das Znüni", "la colación de media mañana (Suiza)", "🥪", "Zum Znüni gibt es einen Apfel.", "Para la colación de la mañana hay una manzana.", "Znüni = «zu neun Uhr»."),
      v("das Zmittag", "el almuerzo (Suiza)", "🍽️", "Das Zmittag ist um zwölf.", "El almuerzo es a las doce.", "En Alemania: Mittagessen."),
      v("das Brötli", "el pancito (Suiza)", "🥖", "Ich esse ein Brötli mit Butter.", "Como un pancito con manteca."),
      v("das Gipfeli", "la medialuna (Suiza)", "🥐", "Zum Frühstück esse ich ein Gipfeli.", "Para el desayuno como una medialuna.", "En Alemania: Croissant."),
      v("das Trottoir", "la vereda (Suiza)", "🚶", "Bitte bleiben Sie auf dem Trottoir.", "Por favor, quédese en la vereda.", "En Alemania: Gehweg."),
      v("der Sonnabend", "el sábado (norte y este)", "☀️", "Am Sonnabend ist Markt.", "El sábado hay mercado.", "En el sur: Samstag."),
    ], [
      cs("In der Schweiz fährt man mit dem ___ zur Arbeit.", "En Suiza se va al trabajo en bicicleta.", ["Velo", "Natel", "Billett", "Gipfeli"], "Velo", "«das Velo» = bicicleta."),
      cs("Ohne ___ darf man nicht in den Zug.", "Sin boleto no se puede subir al tren.", ["Billett", "Velo", "Natel", "Znüni"], "Billett", "«das Billett» = boleto."),
      cs("Mein ___ liegt noch im Auto.", "Mi celular todavía está en el auto.", ["Natel", "Trottoir", "Brötli", "Velo"], "Natel", "«das Natel» = celular."),
      cs("Zum ___ esse ich ein Gipfeli und trinke Tee.", "Para la colación de la mañana como una medialuna y tomo té.", ["Znüni", "Zmittag", "Sonnabend", "Billett"], "Znüni", "«Znüni» = a las nueve."),
      { kind: "build", es: "El boleto cuesta cuatro francos", answer: "Das Billett kostet vier Franken", extra: ["Velo", "kosten", "Natel"] },
      { kind: "write", es: "Decí que desayunás una medialuna.", references: ["Zum Frühstück esse ich ein Gipfeli", "Ich esse zum Frühstück ein Gipfeli", "Ich frühstücke ein Gipfeli"] },
      { kind: "dictation", de: "Mein Natel ist leer", es: "Mi celular está sin batería" },
      { kind: "speak", de: "Ich fahre mit dem Velo zur Arbeit", es: "Voy al trabajo en bicicleta" },
    ], "En una estación suiza", "Un turista pregunta en una ventanilla", [
      ["f", "Frau Meier", "Grüezi. Ich möchte ein Billett nach Bern.", "Buen día. Quisiera un boleto a Berna."],
      ["m", "Herr Frei", "Das macht zwölf Franken. Brauchen Sie auch einen Platz für Ihr Velo?", "Son doce francos. ¿Necesita también lugar para su bicicleta?"],
      ["f", "Frau Meier", "Ja, bitte. Und wann ist das Zmittag im Zug?", "Sí, por favor. ¿Y cuándo es el almuerzo en el tren?"],
      ["m", "Herr Frei", "Im Speisewagen ab zwölf Uhr. Gute Reise!", "En el vagón comedor desde las doce. ¡Buen viaje!"],
    ], [
      ch("¿Adónde va la señora?", ["A Berna", "A Viena", "A Berlín", "A Zúrich"], "«nach Bern»"),
      ch("¿Cuánto cuesta el boleto?", ["12 francos", "4 francos", "40 francos", "1 franco"], "«zwölf Franken»"),
      tf("El almuerzo en el tren es a las diez.", false, "«ab zwölf Uhr»"),
    ], ["Suiza tiene vocabulario propio en transporte y comida. Con estas palabras entendés boletos, desayunos y señalizaciones."], []),
  ], "Sos un compañero alemán que conoce las diferencias regionales entre Alemania, Austria y Suiza. Tuteás al usuario (du). Le preguntás cómo se dice algo en cada región y le explicás qué palabra usa cada una.", "Hallo! Weißt du, wie man in Österreich zu Tomaten sagt? Und in Hamburg zur Begrüßung?", "¡Hola! ¿Sabés cómo se dice tomate en Austria? ¿Y cómo se saluda en Hamburgo?"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  kollokationen: reading("Una reunión importante", "Leer un texto lleno de combinaciones fijas.", [], [], "Entscheidungen treffen",
    [
      "Die Firma Bauer steht vor einer schwierigen Zeit. Der Chef muss schnell eine Entscheidung treffen. Er trägt viel Verantwortung, und alle im Team erwarten, dass er Rücksicht auf die Mitarbeiter nimmt. Heute will er Kontakt zu den Kunden aufnehmen und ihnen Bescheid sagen, wie es weitergeht.",
      "Nach der Besprechung nimmt die Chefin zur Lage Stellung. Sie sagt, man müsse Maßnahmen ergreifen und Überstunden vermeiden. Sie legt Wert auf offene Kommunikation und stellt Fragen, damit niemand Fehler macht. Am Ende hält sie eine kurze Rede und bedankt sich für die Geduld.",
    ],
    [
      "La empresa Bauer atraviesa una época difícil. El jefe tiene que tomar rápido una decisión. Asume mucha responsabilidad, y todo el equipo espera que tenga consideración con los empleados. Hoy quiere ponerse en contacto con los clientes y avisarles cómo sigue.",
      "Después de la reunión la jefa toma posición sobre la situación. Dice que hay que tomar medidas y evitar las horas extra. Le da importancia a una comunicación abierta y hace preguntas para que nadie cometa errores. Al final da un breve discurso y agradece la paciencia.",
    ],
    [
      { type: "choice", q: "¿Qué debe hacer el jefe rápido?", options: ["Tomar una decisión", "Viajar", "Cambiar de local", "Despedir al equipo"], answer: "Tomar una decisión", why: "«eine Entscheidung treffen»" },
      { type: "choice", q: "¿A quién quiere avisar hoy?", options: ["A los clientes", "A los proveedores", "Al banco", "A la prensa"], answer: "A los clientes", why: "«Kontakt zu den Kunden aufnehmen»" },
      { type: "choice", q: "¿Qué quiere evitar la jefa?", options: ["Las horas extra", "Los clientes", "Las reuniones", "Los viajes"], answer: "Las horas extra", why: "«Überstunden vermeiden»" },
      { type: "tf", q: "El jefe no asume ninguna responsabilidad.", answer: false, why: "«trägt viel Verantwortung»" },
      { type: "tf", q: "La jefa da un discurso al final.", answer: true, why: "«hält sie eine kurze Rede»" },
      { type: "tf", q: "La jefa quiere que la comunicación sea cerrada.", answer: false, why: "«offene Kommunikation»" },
    ]),
  "verben-praep2": reading("Una vecina comprometida", "Leer un texto lleno de verbos con preposición.", [], [], "Sich einsetzen",
    [
      "Frau Becker engagiert sich seit Jahren für ihr Viertel. Sie beklagt sich nicht nur über den Lärm, sondern informiert sich über Lösungen. Vor kurzem hat sie sich mit anderen Nachbarn auf einen Plan geeinigt: Der Platz vor dem Haus soll ein Spielplatz werden. Der Plan beruht auf einer Umfrage, an der sich viele beteiligt haben.",
      "Die Stadt hat auf den Vorschlag reagiert und sich für ein Treffen bedankt. Frau Becker hofft auf eine schnelle Zusage. Sie bereitet sich schon auf die Sitzung vor und verweist auf die Zahlen der Umfrage. Alle, die zur Gruppe gehören, wollen zum Erfolg beitragen.",
    ],
    [
      "La señora Becker se compromete hace años con su barrio. No solo se queja del ruido, sino que se informa sobre soluciones. Hace poco se puso de acuerdo con otros vecinos en un plan: la plaza frente a la casa debería ser un parque infantil. El plan se basa en una encuesta en la que participaron muchos.",
      "La ciudad reaccionó a la propuesta y agradeció la reunión. La señora Becker espera una pronta confirmación. Ya se prepara para la sesión y remite a las cifras de la encuesta. Todos los que pertenecen al grupo quieren contribuir al éxito.",
    ],
    [
      { type: "choice", q: "¿Qué quiere hacer con la plaza?", options: ["Un parque infantil", "Un estacionamiento", "Un mercado", "Un jardín"], answer: "Un parque infantil", why: "«Spielplatz werden»" },
      { type: "choice", q: "¿En qué se basa el plan?", options: ["En una encuesta", "En un rumor", "En una ley", "En un sueño"], answer: "En una encuesta", why: "«beruht auf einer Umfrage»" },
      { type: "choice", q: "¿Qué espera la señora Becker?", options: ["Una pronta confirmación", "Una multa", "Un premio", "Una mudanza"], answer: "Una pronta confirmación", why: "«hofft auf eine schnelle Zusage»" },
      { type: "tf", q: "La señora Becker solo se queja.", answer: false, why: "«nicht nur … sondern»" },
      { type: "tf", q: "La ciudad reaccionó a la propuesta.", answer: true, why: "«hat auf den Vorschlag reagiert»" },
      { type: "tf", q: "Nadie quiere contribuir al éxito.", answer: false, why: "«wollen zum Erfolg beitragen»" },
    ]),
  umgangssprache: reading("Un fin de semana con amigos", "Leer un relato lleno de lengua coloquial.", [], [], "Ein Wochenende mit Kumpels",
    [
      "Am Samstag haben mein Kumpel Tom und ich einfach gechillt. Wir haben stundenlang gezockt und über alles Mögliche gelabert. Mannomann, war das ein langer Tag! Tom hat ein bisschen gemeckert, weil das Wetter schlecht war, aber das ist halt so.",
      "Am Abend hat meine Schwester angerufen. Sie hat gefragt, ob wir mit ihr ins Kino gehen. Tja, ich hatte keine Knete mehr. Na ja, am Ende haben wir doch einen Film bei mir gesehen. Es war mega. Echt, ich weiß nicht, wie das Wochenende so schnell vorbeigehen konnte!",
    ],
    [
      "El sábado mi compañero Tom y yo simplemente descansamos. Jugamos videojuegos durante horas y charlamos de todo un poco. ¡Caramba, qué día largo! Tom se quejó un poco porque el clima era malo, pero es así nomás.",
      "A la noche me llamó mi hermana. Preguntó si íbamos con ella al cine. Y bueno, yo ya no tenía plata. Bueno, al final vimos una película en mi casa. Estuvo súper. De verdad, ¡no sé cómo el fin de semana pudo pasar tan rápido!",
    ],
    [
      { type: "choice", q: "¿Qué hicieron el sábado?", options: ["Descansaron y jugaron videojuegos", "Viajaron", "Trabajaron", "Estudiaron"], answer: "Descansaron y jugaron videojuegos", why: "«gechillt … gezockt»" },
      { type: "choice", q: "¿Quién llamó a la noche?", options: ["La hermana", "El jefe", "Tom", "La madre"], answer: "La hermana", why: "«meine Schwester angerufen»" },
      { type: "choice", q: "¿Por qué no fueron al cine?", options: ["No tenía plata", "Estaba cerrado", "Llovía", "Era tarde"], answer: "No tenía plata", why: "«keine Knete mehr»" },
      { type: "tf", q: "Tom estuvo muy contento con el clima.", answer: false, why: "«ein bisschen gemeckert»" },
      { type: "tf", q: "Vieron una película en casa.", answer: true, why: "«einen Film bei mir gesehen»" },
      { type: "tf", q: "El narrador piensa que el fin de semana fue largo.", answer: false, why: "«so schnell vorbeigehen»" },
    ]),
  regionen: reading("Tres países, tres panaderías", "Leer una visita a panaderías de tres países.", [], [], "Brötchen, Semmel, Brötli",
    [
      "Lena reist durch Deutschland, Österreich und die Schweiz. In Hamburg sagt der Bäcker „Moin“ und verkauft ihr ein Brötchen. In Wien hört sie „Grüß Gott“ und bekommt eine Semmel. In Zürich begrüßt man sie mit „Grüezi“, und sie isst ein Brötli und ein Gipfeli.",
      "Dasselbe Frühstück, aber andere Wörter! In Österreich bestellt sie noch Marillenmarmelade und Topfen, in der Schweiz zahlt sie mit Franken und steckt das Billett in ihr Natel. Am Ende des Tages lacht sie: Deutsch ist nicht eine Sprache, sondern viele kleine Sprachen unter einem Dach.",
    ],
    [
      "Lena viaja por Alemania, Austria y Suiza. En Hamburgo el panadero dice «Moin» y le vende un Brötchen. En Viena escucha «Grüß Gott» y recibe una Semmel. En Zúrich la saludan con «Grüezi» y come un Brötli y un Gipfeli.",
      "¡El mismo desayuno, pero otras palabras! En Austria pide además mermelada de damasco y ricota fresca, en Suiza paga con francos y guarda el boleto en su celular. Al final del día se ríe: el alemán no es un idioma, sino muchos idiomas pequeños bajo un mismo techo.",
    ],
    [
      { type: "choice", q: "¿Cómo la saludan en Hamburgo?", options: ["Moin", "Grüezi", "Servus", "Ciao"], answer: "Moin", why: "«Moin»" },
      { type: "choice", q: "¿Qué recibe en Viena?", options: ["Una Semmel", "Un Gipfeli", "Un Brötli", "Una Mappe"], answer: "Una Semmel", why: "«bekommt eine Semmel»" },
      { type: "choice", q: "¿Con qué moneda paga en Suiza?", options: ["Francos", "Euros", "Dólares", "Libras"], answer: "Francos", why: "«mit Franken»" },
      { type: "tf", q: "Lena recorre solo Alemania.", answer: false, why: "«Deutschland, Österreich und die Schweiz»" },
      { type: "tf", q: "En Zúrich la saludan con «Grüezi».", answer: true, why: "«begrüßt man sie mit Grüezi»" },
      { type: "tf", q: "Para Lena el alemán es un solo idioma sin variantes.", answer: false, why: "«viele kleine Sprachen»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  kollokationen: practice("combinaciones fijas", "Repasar combinaciones fijas con frases nuevas.", [
    pcz("Ich möchte einen Termin ___.", "Quisiera acordar un turno.", ["vereinbaren", "machen", "treffen", "nehmen"], "vereinbaren", "«einen Termin vereinbaren»."),
    pcz("Bitte ___ Sie Platz.", "Tome asiento, por favor.", ["nehmen", "machen", "treffen", "geben"], "nehmen", "«Platz nehmen»."),
    pcz("Wer Erfolg haben will, muss auch Überstunden ___.", "Quien quiere tener éxito tiene que hacer también horas extra.", ["machen", "treffen", "ergreifen", "halten"], "machen", "«Überstunden machen»."),
    qz("¿Qué verbo va con «Verantwortung»?", ["tragen", "machen", "treffen", "halten"], "tragen", "«Verantwortung tragen»."),
    { kind: "build", es: "La ciudad toma medidas contra el ruido", answer: "Die Stadt ergreift Maßnahmen gegen den Lärm", extra: ["ergreifen", "macht", "Rücksicht"] },
    { kind: "write", es: "Decí que querés hacer carrera en una empresa grande.", references: ["Ich möchte in einer großen Firma Karriere machen", "Ich will in einer großen Firma Karriere machen"] },
    { kind: "dictation", de: "Er hält zum Abschluss eine kurze Rede", es: "Al final da un discurso corto" },
    { kind: "speak", de: "Wir müssen jetzt eine Entscheidung treffen", es: "Ahora tenemos que tomar una decisión" },
  ], "Un buen consejo", "Dos amigos se aconsejan", [
    ["f", "Eva", "Ich muss bald eine Entscheidung treffen: Job oder Studium.", "Tengo que tomar pronto una decisión: trabajo o estudio."],
    ["m", "Jan", "Nimm dir Zeit und frage viele Leute. Fehler machen gehört dazu.", "Tomate tiempo y preguntá a mucha gente. Cometer errores es parte."],
    ["f", "Eva", "Ich lege Wert auf Sicherheit. Geld spielt dabei keine Rolle.", "Le doy importancia a la seguridad. El dinero no importa en esto."],
    ["m", "Jan", "Dann nimm Kontakt mit der Uni auf und vereinbare einen Termin.", "Entonces ponete en contacto con la universidad y acordá un turno."],
    ["f", "Eva", "Gute Idee, das mache ich gleich.", "Buena idea, lo hago ya."],
  ], [
    ch("¿Qué tiene que decidir Eva?", ["Trabajo o estudio", "Casa o auto", "Viaje o fiesta", "Banco o correo"], "«Job oder Studium»"),
    ch("¿Qué le aconseja Jan?", ["Contactar a la universidad y acordar un turno", "Renunciar", "Esperar un año", "Mudarse"], "«Kontakt … Termin»"),
    tf("Para Eva el dinero es lo más importante.", false, "«Geld spielt dabei keine Rolle»"),
  ]),
  "verben-praep2": practice("verbos con preposición", "Repasar verbos con preposición con frases nuevas.", [
    gz("Ich ärgere mich ___ die lange Wartezeit.", "Me enojo por la larga espera.", ["über", "auf", "für", "mit"], "über", "«sich ärgern über» + acusativo."),
    gz("Er bedankt sich ___ die Einladung.", "Agradece la invitación.", ["für", "auf", "über", "zu"], "für", "«sich bedanken für» + acusativo."),
    gz("Der Bericht verweist ___ neue Daten.", "El informe remite a datos nuevos.", ["auf", "von", "aus", "zu"], "auf", "«verweisen auf» + acusativo."),
    qz("¿Cuál es correcta?", ["Wir einigen uns auf einen Termin.", "Wir einigen uns für einen Termin.", "Wir einigen uns über einen Termin.", "Wir einigen uns zu einem Termin."], "Wir einigen uns auf einen Termin.", "«sich einigen auf» + acusativo."),
    { kind: "build", es: "Nos preparamos para la reunión", answer: "Wir bereiten uns auf die Sitzung vor", extra: ["bereitet", "für", "der"] },
    { kind: "write", es: "Decí que la empresa dispone de muchos recursos.", references: ["Die Firma verfügt über viele Mittel", "Die Firma verfügt über viel Geld"] },
    { kind: "dictation", de: "Jeder profitiert von dieser Regelung", es: "Todos se benefician de esta regla" },
    { kind: "speak", de: "Ich konzentriere mich auf die Arbeit", es: "Me concentro en el trabajo" },
  ], "Una reunión de vecinos", "Dos vecinos preparan una reunión", [
    ["f", "Frau Keller", "Ich bereite mich auf die Sitzung vor. Worüber sprechen wir?", "Me preparo para la sesión. ¿De qué hablamos?"],
    ["m", "Herr Said", "Wir müssen uns auf einen Termin einigen und über die Kosten sprechen.", "Tenemos que ponernos de acuerdo en una fecha y hablar de los costos."],
    ["f", "Frau Keller", "Ich verweise auf unsere Liste. Sie beruht auf den letzten Treffen.", "Remito a nuestra lista. Se basa en las últimas reuniones."],
    ["m", "Herr Said", "Gut. Dann profitieren alle von dem Plan.", "Bien. Entonces todos se benefician del plan."],
  ], [
    ch("¿Sobre qué tienen que ponerse de acuerdo?", ["Una fecha", "Un precio", "Un trabajo", "Un viaje"], "«auf einen Termin einigen»"),
    ch("¿En qué se basa la lista?", ["En las últimas reuniones", "En una novela", "En el clima", "En el diario"], "«beruht auf den letzten Treffen»"),
    tf("Según Herr Said, solo algunos se benefician.", false, "«profitieren alle»"),
  ]),
  umgangssprache: practice("alemán coloquial", "Repasar la lengua coloquial con frases nuevas.", [
    cs("Der neue Film ist ___ gut!", "¡La película nueva es súper buena!", ["mega", "nee", "halt", "mal"], "mega", "«mega» = súper (informal)."),
    cs("Er ___ den ganzen Tag über das Wetter.", "Se queja todo el día del clima.", ["meckert", "zockt", "chillt", "kapiert"], "meckert", "«meckern» = quejarse."),
    cs("Ich habe die Regel nicht ___.", "No entendí la regla.", ["gecheckt", "gezockt", "gechillt", "gelabert"], "gecheckt", "«checken» = entender."),
    qz("¿Qué significa «Quatsch»?", ["tontería", "orgullo", "regalo", "plata"], "tontería", "«Quatsch» = tontería."),
    { kind: "build", es: "Caramba, qué frío hace", answer: "Mannomann, ist das kalt", extra: ["Tja", "bin", "heiß"] },
    { kind: "write", es: "Decí que mañana descansás en casa con tu compañero.", references: ["Morgen chille ich mit meinem Kumpel zu Hause", "Morgen chille ich zu Hause mit meinem Kumpel", "Ich chille morgen mit meinem Kumpel zu Hause"] },
    { kind: "dictation", de: "Das ist halt so", es: "Es así nomás" },
    { kind: "speak", de: "Na ja, es war nicht schlecht", es: "Bueno, no estuvo mal" },
  ], "Una charla de café", "Dos amigos conversan", [
    ["f", "Lisa", "Hast du gestern das Spiel gesehen? Wahnsinn!", "¿Viste ayer el partido? ¡Una locura!"],
    ["m", "Jan", "Echt? Ich habe nur gechillt. Mein Kumpel hat gezockt.", "¿En serio? Yo solo descansé. Mi compañero jugó videojuegos."],
    ["f", "Lisa", "Tja, dann hast du was verpasst. Das war krass!", "Y bueno, entonces te perdiste algo. ¡Fue tremendo!"],
    ["m", "Jan", "Nee, das glaube ich nicht. Quatsch!", "No, eso no lo creo. ¡Tonterías!"],
  ], [
    ch("¿Qué hizo Jan ayer?", ["Descansó", "Vio el partido", "Viajó", "Trabajó"], "«nur gechillt»"),
    ch("¿Cómo califica Lisa el partido?", ["Tremendo", "Aburrido", "Corto", "Caro"], "«krass»"),
    tf("Jan le cree a Lisa.", false, "«das glaube ich nicht»"),
  ]),
  regionen: practice("regionalismos", "Repasar saludos y palabras regionales con frases nuevas.", [
    cs("In der Schweiz zahlt man mit ___.", "En Suiza se paga con francos.", ["Franken", "Euro", "Dollar", "Pfund"], "Franken", "La moneda suiza."),
    cs("Das Wort für Tomate heißt in Österreich ___.", "La palabra para tomate se dice en Austria «Paradeiser».", ["Paradeiser", "Marille", "Topfen", "Obers"], "Paradeiser", "Variante austríaca."),
    cs("Das Wort für Handy heißt in der Schweiz ___.", "La palabra para celular se dice en Suiza «Natel».", ["Natel", "Velo", "Billett", "Znüni"], "Natel", "Variante suiza."),
    qz("¿Cuál es un saludo del norte de Alemania?", ["Moin", "Grüezi", "Servus", "Griaß di"], "Moin", "«Moin» es del norte."),
    { kind: "build", es: "En Zúrich andamos en bicicleta", answer: "In Zürich fahren wir Velo", extra: ["Fahrrad", "fahre", "Natel"] },
    { kind: "write", es: "Decí que en Viena comprás Marillen.", references: ["In Wien kaufe ich Marillen", "Ich kaufe in Wien Marillen"] },
    { kind: "dictation", de: "Grüezi, einen Kaffee bitte", es: "Buen día, un café, por favor" },
    { kind: "speak", de: "Servus, bis morgen", es: "Chau, hasta mañana" },
  ], "Un café en Zúrich", "Una turista pide un café", [
    ["f", "Frau Roth", "Grüezi. Einen Kaffee und ein Gipfeli, bitte.", "Buen día. Un café y una medialuna, por favor."],
    ["m", "Herr Frei", "Gern. Darf es sonst noch etwas sein?", "Con gusto. ¿Algo más?"],
    ["f", "Frau Roth", "Nein, danke. Kann ich mit dem Natel zahlen?", "No, gracias. ¿Puedo pagar con el celular?"],
    ["m", "Herr Frei", "Ja, natürlich. Prost auf den Tag!", "Sí, por supuesto. ¡Salud por el día!"],
  ], [
    ch("¿Qué pide la señora?", ["Un café y una medialuna", "Un té y pan", "Una cerveza", "Un jugo"], "«Kaffee und ein Gipfeli»"),
    ch("¿Cómo quiere pagar?", ["Con el celular", "En efectivo", "Con cheque", "No paga"], "«mit dem Natel zahlen»"),
    tf("En el café no aceptan celular.", false, "«Ja, natürlich»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  kollokationen: listening("una conversación con frases hechas", "Seguir una conversación larga con combinaciones fijas.", "Cambiar de trabajo", "Dos amigas hablan de un cambio de trabajo", [
    ["f", "Maja", "Ich habe eine Entscheidung getroffen. Ich kündige.", "Tomé una decisión. Renuncio."],
    ["m", "Jan", "Wirklich? Das ist eine große Entscheidung. Hast du Kontakt zur neuen Firma aufgenommen?", "¿En serio? Es una gran decisión. ¿Te pusiste en contacto con la empresa nueva?"],
    ["f", "Maja", "Ja, ich habe schon einen Termin vereinbart. Nächste Woche habe ich das Gespräch.", "Sí, ya acordé una cita. La semana próxima tengo la entrevista."],
    ["m", "Jan", "Und dein Chef? Weiß er Bescheid?", "¿Y tu jefe? ¿Está al tanto?"],
    ["f", "Maja", "Noch nicht. Ich will erst Urlaub nehmen und in Ruhe nachdenken.", "Todavía no. Primero quiero tomarme vacaciones y pensar tranquila."],
    ["m", "Jan", "Das ist klug. Wer Verantwortung trägt, sollte nichts überstürzen.", "Es sensato. Quien asume responsabilidad no debería apresurarse."],
    ["f", "Maja", "Genau. Bei der neuen Stelle spielt das Gehalt keine große Rolle. Ich lege Wert auf mehr Freizeit.", "Exacto. En el puesto nuevo el sueldo no importa tanto. Doy importancia a más tiempo libre."],
    ["m", "Jan", "Dann musst du weniger Überstunden machen?", "¿Entonces tenés que hacer menos horas extra?"],
    ["f", "Maja", "Ja, und ich kann endlich wieder mehr Sport treiben.", "Sí, y por fin puedo hacer más deporte otra vez."],
    ["m", "Jan", "Super. Ich drücke dir die Daumen!", "Genial. ¡Te cruzo los dedos!"],
    ["f", "Maja", "Danke. Und bei Fragen kannst du mir gern Fragen stellen.", "Gracias. Y si tenés dudas, podés hacerme preguntas con gusto."],
    ["m", "Jan", "Mache ich. Auf jeden Fall nehme ich Abschied von deinem alten Büro mit einem Kuchen.", "Lo hago. De todos modos me despido de tu oficina vieja con una torta."],
  ], [
    ch("¿Qué decidió Maja?", ["Renunciar", "Mudarse", "Casarse", "Viajar"], "«Ich kündige»"),
    ch("¿Cuándo es la entrevista?", ["La semana próxima", "Hoy", "Mañana", "En un año"], "«Nächste Woche»"),
    ch("¿Qué quiere hacer primero Maja?", ["Tomarse vacaciones", "Contarle al jefe", "Cambiar de ciudad", "Comprar un auto"], "«Urlaub nehmen»"),
    ch("¿A qué le da importancia en el trabajo nuevo?", ["Al tiempo libre", "Al sueldo", "Al auto", "A la oficina"], "«Wert auf mehr Freizeit»"),
    tf("El jefe ya sabe que Maja renuncia.", false, "«Noch nicht»"),
    tf("Lea le cruza los dedos a Maja.", true, "«Ich drücke dir die Daumen»"),
  ]),
  "verben-praep2": listening("un grupo comprometido", "Seguir una conversación larga con verbos con preposición.", "Una asociación de barrio", "Dos miembros de una asociación hablan de un proyecto", [
    ["f", "Frau Lenz", "Heute ärgere ich mich wirklich über die Stadt. Sie hat noch nicht auf unseren Brief reagiert.", "Hoy me enoja mucho la ciudad. Todavía no respondió a nuestra carta."],
    ["m", "Herr Brandt", "Wir müssen uns gedulden. Ich informiere mich gerade über den Stand.", "Tenemos que tener paciencia. Ahora me informo sobre el estado."],
    ["f", "Frau Lenz", "Wir haben uns doch auf einen Termin geeinigt! Alles beruht auf diesem Plan.", "¡Si nos pusimos de acuerdo en una fecha! Todo se basa en este plan."],
    ["m", "Herr Brandt", "Ich weiß. Ich verweise in der E-Mail auf unsere Zahlen und bedanke mich für ihre Geduld.", "Ya sé. En el mail remito a nuestras cifras y agradezco su paciencia."],
    ["f", "Frau Lenz", "Gut. Und wer gehört alles zur Arbeitsgruppe?", "Bien. ¿Y quiénes pertenecen al grupo de trabajo?"],
    ["m", "Herr Brandt", "Zwölf Leute. Alle engagieren sich für einen sauberen Park.", "Doce personas. Todos se comprometen con un parque limpio."],
    ["f", "Frau Lenz", "Dann hoffe ich auf eine schnelle Antwort. Jeder kann zum Erfolg beitragen.", "Entonces espero una respuesta rápida. Cada uno puede contribuir al éxito."],
    ["m", "Herr Brandt", "Genau. Ich bereite mich auf das Treffen vor und konzentriere mich auf die wichtigsten Punkte.", "Exacto. Me preparo para el encuentro y me concentro en los puntos más importantes."],
    ["f", "Frau Lenz", "Wir müssen uns auch an die Regeln halten. Ich wundere mich über die vielen Formulare.", "También tenemos que respetar las reglas. Me extraña la cantidad de formularios."],
    ["m", "Herr Brandt", "Das gehört leider zum System. Alle profitieren davon, wenn alles klar geregelt ist.", "Eso es parte del sistema, lamentablemente. Todos se benefician si todo está claro."],
    ["f", "Frau Lenz", "Dann beschwere ich mich nicht mehr. Gehen wir einen Kaffee trinken?", "Entonces ya no me quejo. ¿Vamos a tomar un café?"],
    ["m", "Herr Brandt", "Gern. Ich lade dich ein.", "Con gusto. Te invito."],
  ], [
    ch("¿Por qué se enoja Frau Lenz?", ["La ciudad no respondió", "El café estaba frío", "El parque está sucio", "El jefe no vino"], "«nicht auf unseren Brief reagiert»"),
    ch("¿Cuántas personas hay en el grupo?", ["Doce", "Dos", "Cien", "Cinco"], "«Zwölf Leute»"),
    ch("¿Con qué se comprometen?", ["Con un parque limpio", "Con un banco", "Con una escuela", "Con un museo"], "«sauberen Park»"),
    ch("¿Qué hace Herr Brandt para el encuentro?", ["Se prepara y se concentra", "Cancela", "Se va", "Duerme"], "«bereite mich … konzentriere mich»"),
    tf("Frau Lenz sigue quejándose al final.", false, "«beschwere ich mich nicht mehr»"),
    tf("Herr Brandt invita un café.", true, "«Ich lade dich ein»"),
  ]),
  umgangssprache: listening("una charla entre amigos", "Seguir una conversación larga en lengua coloquial.", "Después del trabajo", "Dos amigos charlan después del trabajo", [
    ["m", "Ben", "Na, wie war dein Tag? Du siehst fertig aus.", "¿Y? ¿Cómo estuvo tu día? Te ves agotada."],
    ["f", "Mia", "Mannomann, anstrengend. Mein Chef hat den ganzen Tag gemeckert.", "Caramba, agotador. Mi jefe se quejó todo el día."],
    ["m", "Ben", "Echt? Worüber denn?", "¿En serio? ¿Por qué, che?"],
    ["f", "Mia", "Über alles. Ich habe nicht mal gecheckt, was er will. Na ja, das ist halt so.", "Por todo. Ni siquiera entendí lo que quiere. Bueno, es así nomás."],
    ["m", "Ben", "Tja, Montag halt. Wollen wir am Wochenende was machen?", "Y bueno, lunes. ¿Hacemos algo el fin de semana?"],
    ["f", "Mia", "Klar! Wir könnten bei mir chillen oder zocken. Dein Kumpel kann auch kommen.", "¡Claro! Podríamos descansar en mi casa o jugar videojuegos. Tu amigo puede venir también."],
    ["m", "Ben", "Super. Ich bringe Pizza mit, wenn ich Knete habe.", "Genial. Llevo pizza si tengo plata."],
    ["f", "Mia", "Haha, du hast immer keine Knete!", "Jaja, ¡siempre estás sin plata!"],
    ["m", "Ben", "Quatsch, nur am Monatsende. Und du? Immer noch pleite?", "¡Tonterías, solo a fin de mes! ¿Y vos? ¿Seguís pelada?"],
    ["f", "Mia", "Nee, dieses Mal nicht. Ich habe Überstunden gemacht.", "No, esta vez no. Hice horas extra."],
    ["m", "Ben", "Wahnsinn! Dann lade ich dich ein.", "¡Una locura! Entonces te invito."],
    ["f", "Mia", "Mega, danke! LG an deine Kumpels.", "¡Genial, gracias! Saludos a tus compañeros."],
  ], [
    ch("¿Por qué está agotada Mia?", ["Su jefe se quejó todo el día", "Viajó", "No durmió", "Hizo deporte"], "«Mein Chef hat … gemeckert»"),
    ch("¿Qué podrían hacer el fin de semana?", ["Descansar o jugar videojuegos", "Viajar", "Estudiar", "Cocinar"], "«chillen oder zocken»"),
    ch("¿Qué lleva Ben?", ["Pizza", "Vino", "Torta", "Nada"], "«Ich bringe Pizza mit»"),
    ch("¿Por qué Mia tiene plata esta vez?", ["Hizo horas extra", "Le pagaron un premio", "Vendió su auto", "Ganó un concurso"], "«Überstunden gemacht»"),
    tf("Ben siempre tiene plata.", false, "«du hast immer keine Knete»"),
    tf("Mia agradece a Ben con entusiasmo.", true, "«Mega, danke!»"),
  ]),
  regionen: listening("un viaje por tres países", "Seguir una conversación larga sobre diferencias entre regiones.", "Entre Hamburgo y Zúrich", "Dos amigos comparan sus viajes", [
    ["f", "Hanna", "Ich war letzten Monat in Hamburg. Dort sagt jeder „Moin“, den ganzen Tag.", "El mes pasado estuve en Hamburgo. Ahí todos dicen «Moin» todo el día."],
    ["m", "Paul", "Ja, das stimmt. In Bayern sagt man dafür „Servus“ oder „Grüß Gott“.", "Sí, es cierto. En Baviera se dice «Servus» o «Grüß Gott»."],
    ["f", "Hanna", "Und in der Schweiz? Ich war nur einmal dort. Ich habe „Grüezi“ gehört.", "¿Y en Suiza? Solo estuve una vez. Escuché «Grüezi»."],
    ["m", "Paul", "Genau. Ich war in Zürich und habe ein Billett für die Tram gekauft. Dort sagt man auch Velo statt Fahrrad.", "Exacto. Estuve en Zúrich y compré un boleto para el tranvía. Ahí también se dice Velo en vez de Fahrrad."],
    ["f", "Hanna", "Haha, wie kompliziert! In Wien habe ich Marillenknödel gegessen.", "¡Jaja, qué complicado! En Viena comí bolas de damasco."],
    ["m", "Paul", "Die Marille heißt in Deutschland Aprikose. Genau wie der Paradeiser Tomate heißt.", "La Marille se llama en Alemania Aprikose. Igual que el Paradeiser se llama Tomate."],
    ["f", "Hanna", "Ich habe auch ein Sackerl bekommen. Was war das noch?", "También me dieron un Sackerl. ¿Qué era eso?"],
    ["m", "Paul", "Eine Tüte. Und der Jänner ist einfach der Januar.", "Una bolsa. Y el Jänner es simplemente el enero."],
    ["f", "Hanna", "Dann habe ich viel gelernt. Man versteht sich aber immer irgendwie.", "Entonces aprendí mucho. Pero uno siempre se entiende de alguna manera."],
    ["m", "Paul", "Ja, und die Leute freuen sich, wenn man ihre Wörter kennt.", "Sí, y la gente se alegra si uno conoce sus palabras."],
    ["f", "Hanna", "Dann sage ich beim nächsten Mal Grüezi statt Hallo.", "Entonces la próxima vez digo Grüezi en vez de Hallo."],
    ["m", "Paul", "Perfekt. Prost auf unseren nächsten Ausflug!", "Perfecto. ¡Salud por nuestro próximo viaje!"],
  ], [
    ch("¿Qué dicen en Hamburgo todo el día?", ["Moin", "Servus", "Grüezi", "Ciao"], "«jeder Moin»"),
    ch("¿Qué compró Paul en Zúrich?", ["Un boleto de tranvía", "Una bicicleta", "Un celular", "Una medialuna"], "«ein Billett für die Tram»"),
    ch("¿Qué es una Marille en Alemania?", ["Aprikose", "Tomate", "Tüte", "Januar"], "«Marille heißt … Aprikose»"),
    ch("¿Qué es un Sackerl?", ["Una bolsa", "Un boleto", "Un damasco", "Un celular"], "«Eine Tüte»"),
    tf("Hanna nunca viajó a Suiza.", false, "«Ich war nur einmal dort»"),
    tf("A la gente le gusta que uno conozca sus palabras.", true, "«freuen sich, wenn man ihre Wörter kennt»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  kollokationen: thema("más combinaciones", "🧷", "Sumar combinaciones fijas más formales.", ["Estas combinaciones aparecen en textos formales y en el trabajo. Son pares verbo + sustantivo que hay que aprender juntos."], ["Combinaciones formales."], [
    w("Anklang finden", "ser bien recibido", "👏", "Der Vorschlag fand großen Anklang.", "La propuesta fue muy bien recibida."),
    w("Beachtung schenken", "prestar atención", "👁️", "Wir schenken dem Thema große Beachtung.", "Le prestamos mucha atención al tema."),
    w("Mut fassen", "animarse", "💪", "Sie fasste Mut und sprach mit dem Chef.", "Se animó y habló con el jefe."),
    w("Fuß fassen", "echar raíces / afianzarse", "🦶", "Er will in der Branche Fuß fassen.", "Quiere afianzarse en el sector."),
    w("Konsequenzen ziehen", "sacar consecuencias", "➡️", "Aus dem Fehler zieht man Konsequenzen.", "Del error se sacan consecuencias."),
    w("Schlüsse ziehen", "sacar conclusiones", "🧠", "Aus den Zahlen ziehen wir Schlüsse.", "De las cifras sacamos conclusiones."),
    w("Sorge tragen", "ocuparse (de que)", "🛡️", "Der Chef trägt Sorge für die Sicherheit.", "El jefe se ocupa de la seguridad."),
    w("einen Vergleich ziehen", "hacer una comparación", "⚖️", "Wir ziehen einen Vergleich mit dem Vorjahr.", "Hacemos una comparación con el año anterior."),
  ], [
    cz("Aus den Daten wollen wir Schlüsse ___.", "De los datos queremos sacar conclusiones.", ["ziehen", "machen", "treffen", "halten"], "ziehen", "«Schlüsse ziehen»."),
    cz("Der Plan hat bei den Kollegen großen ___ gefunden.", "El plan tuvo muy buena acogida entre los colegas.", ["Anklang", "Fuß", "Mut", "Sorge"], "Anklang", "«Anklang finden» = ser bien recibido."),
    cz("Nach langem Zögern ___ sie Mut.", "Después de dudar mucho se animó.", ["fasste", "machte", "nahm", "gab"], "fasste", "«Mut fassen»."),
    { kind: "build", es: "Hacemos una comparación con el año pasado", answer: "Wir ziehen einen Vergleich mit dem Vorjahr", extra: ["zieht", "machen", "Mut"] },
    { kind: "write", es: "Decí que la propuesta fue muy bien recibida.", references: ["Der Vorschlag fand großen Anklang", "Der Vorschlag hat großen Anklang gefunden"] },
  ], "Una evaluación", "Dos colegas evalúan un proyecto", [
    ["f", "Frau Roth", "Der Vorschlag fand großen Anklang, aber wir müssen Konsequenzen ziehen.", "La propuesta tuvo muy buena acogida, pero tenemos que sacar consecuencias."],
    ["m", "Herr Neumann", "Ja, und wir sollten dem Thema mehr Beachtung schenken.", "Sí, y deberíamos prestarle más atención al tema."],
    ["f", "Frau Roth", "Mit einem Vergleich mit dem Vorjahr ziehen wir die richtigen Schlüsse.", "Con una comparación con el año pasado sacamos las conclusiones correctas."],
  ], [
    ch("¿Qué tuvo la propuesta?", ["Buena acogida", "Mala acogida", "Ninguna", "Una multa"], "«großen Anklang»"),
    tf("Hacen una comparación con el año anterior.", true, "«Vergleich mit dem Vorjahr»"),
    ch("¿Qué deberían prestarle al tema?", ["Más atención", "Menos tiempo", "Más plata", "Un nombre"], "«mehr Beachtung schenken»"),
  ]),
  "verben-praep2": thema("más verbos con preposición", "🔗", "Sumar verbos con an, nach y mit.", ["Estos verbos también tienen su preposición fija. Con «an» y «nach» el caso cambia según el verbo."], ["Verbos con an, nach y mit."], [
    w("sich gewöhnen an", "acostumbrarse a", "🏠", "Ich gewöhne mich an das Klima.", "Me acostumbro al clima.", "an + acusativo."),
    w("sich anpassen an", "adaptarse a", "🔄", "Er passt sich an die neue Situation an.", "Se adapta a la nueva situación.", "an + acusativo."),
    w("sich sehnen nach", "añorar", "💭", "Sie sehnt sich nach Ruhe.", "Añora la tranquilidad.", "nach + dativo."),
    w("suchen nach", "buscar", "🔍", "Wir suchen nach einer Lösung.", "Buscamos una solución.", "nach + dativo."),
    w("streben nach", "aspirar a", "⬆️", "Er strebt nach Erfolg.", "Aspira al éxito.", "nach + dativo."),
    w("glauben an", "creer en", "✨", "Ich glaube an die Zukunft.", "Creo en el futuro.", "an + acusativo."),
    w("sich beschäftigen mit", "ocuparse de", "📖", "Sie beschäftigt sich mit Geschichte.", "Se ocupa de historia.", "mit + dativo."),
    w("sich auseinandersetzen mit", "enfrentarse a / analizar", "🧐", "Wir setzen uns mit dem Problem auseinander.", "Analizamos el problema.", "mit + dativo."),
  ], [
    gz("Ich gewöhne mich ___ das neue Klima.", "Me acostumbro al nuevo clima.", ["an", "auf", "für", "von"], "an", "«sich gewöhnen an» + acusativo."),
    gz("Sie sehnt sich ___ Ruhe.", "Añora la tranquilidad.", ["nach", "an", "auf", "über"], "nach", "«sich sehnen nach» + dativo."),
    gz("Wir setzen uns ___ dem Problem auseinander.", "Analizamos el problema.", ["mit", "an", "auf", "über"], "mit", "«sich auseinandersetzen mit» + dativo."),
    { kind: "build", es: "Buscamos una solución", answer: "Wir suchen nach einer Lösung", extra: ["sucht", "mit", "eine"] },
    { kind: "write", es: "Decí que creés en el futuro.", references: ["Ich glaube an die Zukunft", "Ich glaube an meine Zukunft"] },
  ], "Una mudanza", "Dos amigos hablan de su nueva vida", [
    ["f", "Frau Ott", "Ich gewöhne mich langsam an die neue Stadt und passe mich dem Alltag an.", "Me acostumbro de a poco a la ciudad nueva y me adapto a la rutina."],
    ["m", "Herr Sahin", "Ich sehne mich nach meiner Heimat. Ich suche nach alten Freunden.", "Yo añoro mi tierra. Busco a viejos amigos."],
    ["f", "Frau Ott", "Beschäftige dich mit etwas Neuem. Das hilft.", "Ocupate de algo nuevo. Ayuda."],
  ], [
    ch("¿A qué se acostumbra la señora Ott?", ["A la ciudad nueva", "Al frío", "Al trabajo", "A la comida"], "«an die neue Stadt»"),
    tf("Herr Sahin añora su tierra.", true, "«sehne mich nach meiner Heimat»"),
    ch("¿Qué le recomienda ella?", ["Ocuparse de algo nuevo", "Volver", "Dormir más", "Comprar un auto"], "«Beschäftige dich mit etwas Neuem»"),
  ]),
  umgangssprache: thema("adjetivos coloquiales", "🌈", "Sumar adjetivos coloquiales para opinar.", ["Para opinar con naturalidad hay palabras que no se usan en un texto formal. Estas son las más comunes."], ["Adjetivos coloquiales."], [
    w("nervig", "molesto", "😤", "Das Geräusch ist echt nervig.", "El ruido es realmente molesto."),
    w("cool", "genial / tranquilo", "😎", "Dein neuer Job klingt cool.", "Tu trabajo nuevo suena genial."),
    w("blöd", "tonto / molesto", "🙈", "Das war eine blöde Idee.", "Fue una idea tonta."),
    w("doof", "tonto", "🤪", "Ich fühle mich doof.", "Me siento tonto."),
    w("mies", "feo / malo", "👎", "Das Wetter ist heute mies.", "El clima está feo hoy."),
    w("spitze", "excelente", "🏆", "Das Essen war spitze.", "La comida fue excelente."),
    w("irre", "increíble / loco", "🤩", "Das ist ja irre!", "¡Eso es increíble!"),
    w("der Kram", "las cosas / el trasto", "📦", "Räum bitte deinen Kram weg.", "Guardá tus cosas, por favor."),
  ], [
    cs("Das Essen war richtig ___!", "¡La comida estuvo realmente excelente!", ["spitze", "blöd", "mies", "nervig"], "spitze", "«spitze» = excelente."),
    cs("Das Wetter ist heute echt ___.", "El clima hoy está realmente feo.", ["mies", "spitze", "cool", "irre"], "mies", "«mies» = feo, malo."),
    cs("Ich finde diese Regel ___.", "Me parece molesta esta regla.", ["nervig", "spitze", "cool", "irre"], "nervig", "«nervig» = molesto."),
    { kind: "build", es: "Eso es increíble", answer: "Das ist ja irre", extra: ["sind", "doof", "mies"] },
    { kind: "write", es: "Decí que el clima de hoy es feo.", references: ["Das Wetter ist heute mies", "Das Wetter ist heute echt mies"] },
  ], "Una opinión", "Dos amigos opinan sobre una película", [
    ["f", "Lea", "Der Film war spitze. Die Musik war irre!", "La película estuvo excelente. ¡La música fue increíble!"],
    ["m", "Tim", "Ich fand ihn nervig. Die Story war doof.", "A mí me pareció molesta. La historia era tonta."],
    ["f", "Lea", "Na ja, Geschmack ist verschieden.", "Bueno, los gustos son distintos."],
  ], [
    ch("¿Cómo fue la película según Lea?", ["Excelente", "Aburrida", "Corta", "Cara"], "«spitze»"),
    tf("A Tim le gustó la historia.", false, "«Die Story war doof»"),
    ch("¿Qué dijo Lea sobre la música?", ["Increíble", "Floja", "Fuerte", "Triste"], "«irre»"),
  ]),
  regionen: thema("más variantes", "🔀", "Sumar variantes del norte y del este de Alemania.", ["Dentro de Alemania también hay diferencias: lo que es Brötchen en un lugar es Schrippe o Weck en otro."], ["Variantes regionales."], [
    w("die Schrippe", "el pancito (Berlín)", "🥖", "In Berlin sagt man Schrippe.", "En Berlín se dice Schrippe."),
    w("der Weck", "el pancito (Suabia)", "🥯", "Zum Frühstück esse ich einen Weck.", "Para el desayuno como un pancito."),
    w("der Metzger", "el carnicero (sur)", "🔪", "Beim Metzger kaufe ich Wurst.", "En la carnicería compro fiambre."),
    w("der Fleischer", "el carnicero (norte y este)", "🥩", "Der Fleischer ist freundlich.", "El carnicero es amable."),
    w("der Quark", "la ricota fresca", "🥣", "Mit Quark schmeckt das Brot besser.", "Con ricota fresca el pan está mejor."),
    w("die Aprikose", "el damasco", "🍑", "Die Aprikose ist süß.", "El damasco es dulce."),
    w("die Tomate", "el tomate", "🍅", "Die Tomate ist rot.", "El tomate es rojo."),
    w("die Plastiktüte", "la bolsa de plástico", "🛍️", "Brauchen Sie eine Plastiktüte?", "¿Necesita una bolsa de plástico?"),
  ], [
    cs("In Berlin heißt das Brötchen oft ___.", "En Berlín el pancito se llama a menudo «Schrippe».", ["Schrippe", "Weck", "Semmel", "Brötli"], "Schrippe", "Variante berlinesa."),
    cs("Im Süden geht man zum ___.", "En el sur se va a la carnicería.", ["Metzger", "Fleischer", "Fleischhauer", "Bäcker"], "Metzger", "Variante del sur."),
    cs("Im Norden sagt man statt Metzger auch ___.", "En el norte se dice también «Fleischer» en lugar de Metzger.", ["Fleischer", "Semmel", "Schrippe", "Quark"], "Fleischer", "Variante del norte y del este."),
    { kind: "build", es: "La bolsa de plástico cuesta cinco centavos", answer: "Die Plastiktüte kostet fünf Cent", extra: ["kosten", "Tüte", "zehn"] },
    { kind: "write", es: "Decí que desayunás un pancito con ricota fresca.", references: ["Ich esse zum Frühstück ein Brötchen mit Quark", "Zum Frühstück esse ich ein Brötchen mit Quark"] },
  ], "En una panadería de Berlín", "Una clienta compra pan", [
    ["f", "Frau Roth", "Guten Morgen. Zwei Schrippen und etwas Quark, bitte.", "Buenos días. Dos Schrippen y un poco de ricota fresca, por favor."],
    ["m", "Herr Wolf", "Gern. Möchten Sie noch Aprikosenmarmelade dazu?", "Con gusto. ¿Quiere también mermelada de damasco?"],
    ["f", "Frau Roth", "Ja, bitte. Und eine Plastiktüte.", "Sí, por favor. Y una bolsa de plástico."],
  ], [
    ch("¿Qué compra la señora?", ["Dos Schrippen y ricota fresca", "Una torta", "Pan de molde", "Una botella"], "«Zwei Schrippen und etwas Quark»"),
    tf("La señora no quiere ninguna bolsa.", false, "«Und eine Plastiktüte»"),
    ch("¿Qué le ofrece el vendedor además?", ["Mermelada de damasco", "Vino", "Café", "Chocolate"], "«Aprikosenmarmelade»"),
  ]),
};

const F = {
  kollokationen: { prompt: "Escribí sobre una decisión importante que tomaste o tomarías en el trabajo, usando combinaciones fijas con sus verbos correctos.", focus: ["eine Entscheidung treffen o Maßnahmen ergreifen", "Verantwortung tragen o Wert legen auf", "Stellung nehmen, Bescheid sagen o Kontakt aufnehmen"], minSentences: 5 },
  "verben-praep2": { prompt: "Contá cómo te involucrarías en un proyecto de tu barrio: de qué te quejás, en qué te ponés de acuerdo y cómo te preparás.", focus: ["sich ärgern über, sich beklagen über o sich informieren über", "sich einigen auf, beruhen auf o sich beziehen auf", "sich engagieren für, beitragen zu o sich vorbereiten auf"], minSentences: 5 },
  umgangssprache: { prompt: "Escribí un mensaje de chat a un amigo contando tu fin de semana con lengua coloquial: qué hiciste, qué te pareció y cómo te despedís.", focus: ["chillen, zocken o labern", "krass, mega, echt o Quatsch", "halt, mal, ne o LG"], minSentences: 5 },
  regionen: { prompt: "Imaginá un viaje por Alemania, Austria y Suiza: cómo saludás en cada lugar y qué comprás en una panadería con las palabras de la región.", focus: ["Moin, Servus, Grüß Gott o Grüezi", "Semmel, Brötli, Schrippe o Gipfeli", "Velo, Billett, Natel o Sackerl"], minSentences: 5 },
};

export const PACK_LEBEN_4: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
