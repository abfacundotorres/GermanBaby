// B1: técnico a domicilio, pasantía, organizar un evento, problemas de internet.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("handwerker-b1", "Llamar a un técnico", "🔧", "B1", "Coordinar una reparación y pedir un presupuesto.", [
    lesson("b1-ha-reparatur", "Una reparación en casa", "Describir el problema, acordar el turno y hablar del costo.", "🛠️", [
      v("Der Wasserhahn tropft seit Tagen.", "La canilla gotea desde hace días.", "🚰", "Der Wasserhahn tropft seit Tagen. Das nervt mich.", "La canilla gotea desde hace días. Eso me molesta."),
      v("Können Sie am Dienstag vorbeikommen?", "¿Puede pasar el martes?", "📅", "Können Sie am Dienstag vorbeikommen? Dann bin ich zu Hause.", "¿Puede pasar el martes? Entonces estoy en casa."),
      v("Was wird die Reparatur kosten?", "¿Cuánto va a costar la reparación?", "💶", "Was wird die Reparatur kosten? Ich möchte den Preis vorher wissen.", "¿Cuánto va a costar la reparación? Quiero saber el precio antes."),
      v("Ich hätte gern einen Kostenvoranschlag.", "Quisiera un presupuesto.", "📝", "Ich hätte gern einen Kostenvoranschlag. Danach entscheide ich.", "Quisiera un presupuesto. Después decido."),
      v("Die Arbeit wurde sauber erledigt.", "El trabajo se hizo de forma prolija.", "✅", "Die Arbeit wurde sauber erledigt. Ich bin sehr zufrieden.", "El trabajo se hizo de forma prolija. Estoy muy conforme."),
      v("Das Ersatzteil muss erst bestellt werden.", "El repuesto primero hay que pedirlo.", "⚙️", "Das Ersatzteil muss erst bestellt werden. Das dauert drei Tage.", "El repuesto primero hay que pedirlo. Eso demora tres días."),
    ], [
      cz("Der Wasserhahn ___ seit Tagen.", "La canilla gotea desde hace días.", ["tropft", "schwimmt", "tanzt", "schreibt"], "tropft", "Cae gota a gota."),
      cz("Können Sie am Dienstag ___?", "¿Puede pasar el martes?", ["vorbeikommen", "einschlafen", "aufstehen", "zumachen"], "vorbeikommen", "Venir de visita."),
      cz("Ich hätte gern einen ___.", "Quisiera un presupuesto.", ["Kostenvoranschlag", "Schlafen", "Gestern", "Schnell"], "Kostenvoranschlag", "Precio previo."),
      cz("Die Arbeit wurde sauber ___.", "El trabajo se hizo de forma prolija.", ["erledigt", "gegessen", "getanzt", "geschlafen"], "erledigt", "Hecho."),
      { kind: "build", es: "El repuesto primero hay que pedirlo", answer: "Das Ersatzteil muss erst bestellt werden", extra: ["Der", "müssen", "gelesen"] },
      { kind: "write", es: "Preguntá cuánto va a costar la reparación.", references: ["Was wird die Reparatur kosten", "Was wird die Reparatur kosten?"] },
      { kind: "dictation", de: "Können Sie am Dienstag vorbeikommen", es: "¿Puede pasar el martes?" },
      { kind: "speak", de: "Ich hätte gern einen Kostenvoranschlag", es: "Quisiera un presupuesto" },
    ], "Por teléfono", "Una clienta llama a un instalador", [
      ["f", "Frau Aydin", "Guten Tag. Der Wasserhahn tropft seit Tagen. Können Sie am Dienstag vorbeikommen?", "Buen día. La canilla gotea desde hace días. ¿Puede pasar el martes?"],
      ["m", "Herr Neumann", "Ja, um zehn Uhr. Das Ersatzteil muss aber erst bestellt werden.", "Sí, a las diez. Pero el repuesto primero hay que pedirlo."],
      ["f", "Frau Aydin", "Was wird die Reparatur kosten? Ich hätte gern einen Kostenvoranschlag.", "¿Cuánto va a costar la reparación? Quisiera un presupuesto."],
      ["m", "Herr Neumann", "Den bekommen Sie per E-Mail.", "Se lo envío por correo electrónico."],
    ], [
      ch("¿Qué problema tiene la clienta?", ["Una canilla que gotea", "Un techo roto", "Una puerta trabada", "Un enchufe suelto"], "«Wasserhahn tropft»"),
      ch("¿Qué pide ella sobre el precio?", ["Un presupuesto", "Un descuento", "Una factura", "Una garantía"], "«Kostenvoranschlag»"),
      tf("El repuesto ya está en el taller.", false, "«erst bestellt werden»"),
    ], ["Antes de una reparación conviene pedir un presupuesto por escrito: en alemán se dice «Kostenvoranschlag»."], []),
  ], "Sos un/a instalador/a alemán/a. Tratás de usted. Escuchás el problema del usuario, proponés un día y una hora y hablás de repuestos y costos.", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿Qué puedo hacer por usted?"),

  unit("praktikum-b1", "Buscar una pasantía", "🎓", "B1", "Presentar tu interés y tus ganas de aprender en una pasantía.", [
    lesson("b1-pr-bereich", "Una pasantía en una empresa", "Contar qué área te interesa y cuánto tiempo disponés.", "💼", [
      v("Ich möchte ein Praktikum machen.", "Quiero hacer una pasantía.", "🎯", "Ich möchte ein Praktikum machen. Ich suche eine Stelle für den Sommer.", "Quiero hacer una pasantía. Busco un puesto para el verano."),
      v("Ich interessiere mich für den Bereich Marketing.", "Me interesa el área de marketing.", "📣", "Ich interessiere mich für den Bereich Marketing. Das ist mein Studienfach.", "Me interesa el área de marketing. Es mi carrera."),
      v("Das Praktikum dauert drei Monate.", "La pasantía dura tres meses.", "📆", "Das Praktikum dauert drei Monate. Ich fange im Juni an.", "La pasantía dura tres meses. Empiezo en junio."),
      v("Ich lerne gern im Team.", "Me gusta aprender en equipo.", "👥", "Ich lerne gern im Team. Gemeinsam geht vieles leichter.", "Me gusta aprender en equipo. Juntos todo resulta más fácil."),
      v("Ich habe schon erste Erfahrungen gesammelt.", "Ya junté mis primeras experiencias.", "📚", "Ich habe schon erste Erfahrungen gesammelt. Ich habe in einem Café gearbeitet.", "Ya junté mis primeras experiencias. Trabajé en un café."),
      v("Wann kann ich mit einer Antwort rechnen?", "¿Cuándo puedo esperar una respuesta?", "⏳", "Wann kann ich mit einer Antwort rechnen? Ich plane schon den Sommer.", "¿Cuándo puedo esperar una respuesta? Ya estoy planificando el verano."),
    ], [
      cz("Ich möchte ein Praktikum ___.", "Quiero hacer una pasantía.", ["machen", "essen", "baden", "kochen"], "machen", "Hacer."),
      cz("Ich ___ mich für den Bereich Marketing.", "Me interesa el área de marketing.", ["interessiere", "wasche", "verkaufe", "springe"], "interessiere", "Reflexivo."),
      cz("Das Praktikum ___ drei Monate.", "La pasantía dura tres meses.", ["dauert", "singt", "fliegt", "schreibt"], "dauert", "Tiempo."),
      cz("Ich habe schon erste ___ gesammelt.", "Ya junté mis primeras experiencias.", ["Erfahrungen", "Schuhe", "Brötchen", "Uhren"], "Erfahrungen", "Lo vivido."),
      { kind: "build", es: "Me gusta aprender en equipo", answer: "Ich lerne gern im Team", extra: ["Du", "lernst", "alleine"] },
      { kind: "write", es: "Decí que te interesa el área de marketing.", references: ["Ich interessiere mich für den Bereich Marketing", "Ich interessiere mich für Marketing"] },
      { kind: "dictation", de: "Das Praktikum dauert drei Monate", es: "La pasantía dura tres meses" },
      { kind: "speak", de: "Wann kann ich mit einer Antwort rechnen", es: "¿Cuándo puedo esperar una respuesta?" },
    ], "En una llamada", "Un estudiante y una jefa de personal", [
      ["m", "Tom", "Guten Tag. Ich möchte ein Praktikum machen. Ich interessiere mich für den Bereich Marketing.", "Buen día. Quiero hacer una pasantía. Me interesa el área de marketing."],
      ["f", "Frau Dietz", "Das freut mich. Das Praktikum dauert drei Monate. Haben Sie schon Erfahrungen?", "Me alegra. La pasantía dura tres meses. ¿Ya tiene experiencia?"],
      ["m", "Tom", "Ja, ich habe schon erste Erfahrungen gesammelt. Ich lerne gern im Team.", "Sí, ya junté mis primeras experiencias. Me gusta aprender en equipo."],
      ["f", "Frau Dietz", "Sehr gut. Schicken Sie uns bitte Ihre Unterlagen.", "Muy bien. Envíenos sus documentos, por favor."],
    ], [
      ch("¿Qué área le interesa a Tom?", ["Marketing", "Cocina", "Medicina", "Transporte"], "«Bereich Marketing»"),
      ch("¿Cuánto dura la pasantía?", ["Tres meses", "Un día", "Un año", "Una semana"], "«drei Monate»"),
      tf("Tom no tiene ninguna experiencia.", false, "«erste Erfahrungen gesammelt»"),
    ], ["En Alemania una pasantía se llama «Praktikum» y suele durar entre uno y seis meses."], []),
  ], "Sos un/a jefe/a de personal alemán/a. Tratás de usted. Escuchás al usuario que busca una pasantía y le preguntás por su área de interés, su experiencia y su disponibilidad.", "Guten Tag! Sie interessieren sich für ein Praktikum?", "¡Buen día! ¿Le interesa una pasantía?"),

  unit("fest-b1", "Organizar un evento", "🎪", "B1", "Repartir tareas y planificar una fiesta de barrio.", [
    lesson("b1-fe-planung", "Una fiesta de barrio", "Hablar de permisos, ayuda y programa.", "🎶", [
      v("Wir organisieren ein Straßenfest.", "Organizamos una fiesta callejera.", "🎪", "Wir organisieren ein Straßenfest. Alle Nachbarn sind eingeladen.", "Organizamos una fiesta callejera. Todos los vecinos están invitados."),
      v("Die Erlaubnis muss rechtzeitig beantragt werden.", "El permiso hay que pedirlo a tiempo.", "📄", "Die Erlaubnis muss rechtzeitig beantragt werden. Das macht Anna.", "El permiso hay que pedirlo a tiempo. Eso lo hace Anna."),
      v("Wir brauchen noch freiwillige Helfer.", "Todavía necesitamos ayudantes voluntarios.", "🙋", "Wir brauchen noch freiwillige Helfer. Zehn Leute reichen.", "Todavía necesitamos ayudantes voluntarios. Con diez personas alcanza."),
      v("Das Programm steht schon fest.", "El programa ya está definido.", "📋", "Das Programm steht schon fest. Es gibt Musik und Spiele.", "El programa ya está definido. Hay música y juegos."),
      v("Wer sorgt für die Getränke?", "¿Quién se encarga de las bebidas?", "🥤", "Wer sorgt für die Getränke? Ich kann das übernehmen.", "¿Quién se encarga de las bebidas? Yo puedo hacerlo."),
      v("Bei Regen verschieben wir das Fest.", "Si llueve, postergamos la fiesta.", "🌧️", "Bei Regen verschieben wir das Fest. Wir informieren alle per Nachricht.", "Si llueve, postergamos la fiesta. Avisamos a todos por mensaje."),
    ], [
      cz("Wir ___ ein Straßenfest.", "Organizamos una fiesta callejera.", ["organisieren", "waschen", "tragen", "kochen"], "organisieren", "Planear."),
      cz("Wir brauchen noch freiwillige ___.", "Todavía necesitamos ayudantes voluntarios.", ["Helfer", "Hunde", "Gabeln", "Wolken"], "Helfer", "Quienes ayudan."),
      cz("Das Programm steht schon ___.", "El programa ya está definido.", ["fest", "laut", "weiß", "kalt"], "fest", "Definido."),
      cz("Bei Regen ___ wir das Fest.", "Si llueve, postergamos la fiesta.", ["verschieben", "trinken", "malen", "putzen"], "verschieben", "Cambiar de fecha."),
      { kind: "build", es: "El permiso hay que pedirlo a tiempo", answer: "Die Erlaubnis muss rechtzeitig beantragt werden", extra: ["Der", "müssen", "gestern"] },
      { kind: "write", es: "Preguntá quién se encarga de las bebidas.", references: ["Wer sorgt für die Getränke", "Wer sorgt für die Getränke?"] },
      { kind: "dictation", de: "Wir brauchen noch freiwillige Helfer", es: "Todavía necesitamos ayudantes voluntarios" },
      { kind: "speak", de: "Das Programm steht schon fest", es: "El programa ya está definido" },
    ], "En una reunión de vecinos", "Dos vecinos planifican", [
      ["f", "Lea", "Wir organisieren ein Straßenfest. Die Erlaubnis muss rechtzeitig beantragt werden.", "Organizamos una fiesta callejera. El permiso hay que pedirlo a tiempo."],
      ["m", "Herr Said", "Ich kümmere mich darum. Wer sorgt für die Getränke?", "Yo me ocupo de eso. ¿Quién se encarga de las bebidas?"],
      ["f", "Lea", "Das übernehme ich. Wir brauchen noch freiwillige Helfer.", "Yo me encargo. Todavía necesitamos ayudantes voluntarios."],
      ["m", "Herr Said", "Bei Regen verschieben wir das Fest.", "Si llueve, postergamos la fiesta."],
    ], [
      ch("¿Qué organizan?", ["Una fiesta callejera", "Una boda", "Una mudanza", "Un viaje"], "«Straßenfest»"),
      ch("¿Quién se ocupa del permiso?", ["Herr Said", "Lea", "Nadie", "La policía"], "«Ich kümmere mich darum»"),
      tf("Si llueve, cancelan para siempre la fiesta.", false, "«verschieben»"),
    ], ["«Sich kümmern um + Akkusativ» sirve para repartir tareas: «Ich kümmere mich um die Musik»."], []),
  ], "Sos un/a vecino/a alemán/a que organiza una fiesta de barrio. Tuteás (du). Preguntás al usuario con qué puede ayudar y repartís tareas.", "Hallo! Hilfst du bei unserem Straßenfest?", "¡Hola! ¿Nos ayudás con nuestra fiesta callejera?"),

  unit("internet-b1", "Sin conexión a internet", "📶", "B1", "Describir una falla técnica y coordinar la solución.", [
    lesson("b1-in-stoerung", "Una falla de internet", "Explicar el problema y pedir un técnico.", "💻", [
      v("Das Internet funktioniert nicht mehr.", "Internet ya no funciona.", "🚫", "Das Internet funktioniert nicht mehr. Seit gestern Abend.", "Internet ya no funciona. Desde ayer a la noche."),
      v("Ich habe den Router neu gestartet.", "Reinicié el router.", "🔄", "Ich habe den Router neu gestartet. Es hat nichts geändert.", "Reinicié el router. No cambió nada."),
      v("Können Sie das Problem aus der Ferne lösen?", "¿Puede resolver el problema a distancia?", "🛰️", "Können Sie das Problem aus der Ferne lösen? Ich möchte keinen Termin.", "¿Puede resolver el problema a distancia? No quiero una cita."),
      v("Der Techniker kommt morgen früh.", "El técnico viene mañana temprano.", "👷", "Der Techniker kommt morgen früh. Er bringt ein neues Gerät mit.", "El técnico viene mañana temprano. Trae un aparato nuevo."),
      v("Die Verbindung ist ständig unterbrochen.", "La conexión se corta constantemente.", "📉", "Die Verbindung ist ständig unterbrochen. Ich kann nicht arbeiten.", "La conexión se corta constantemente. No puedo trabajar."),
      v("Ich möchte eine Gutschrift für die Ausfalltage.", "Quiero un crédito por los días sin servicio.", "💳", "Ich möchte eine Gutschrift für die Ausfalltage. Das ist nur fair.", "Quiero un crédito por los días sin servicio. Es lo justo."),
    ], [
      cz("Das Internet ___ nicht mehr.", "Internet ya no funciona.", ["funktioniert", "isst", "wäscht", "singt"], "funktioniert", "Andar."),
      cz("Ich habe den Router neu ___.", "Reinicié el router.", ["gestartet", "gegessen", "gelesen", "gemalt"], "gestartet", "Arrancar."),
      cz("Der ___ kommt morgen früh.", "El técnico viene mañana temprano.", ["Techniker", "Hund", "Kuchen", "Stuhl"], "Techniker", "Experto."),
      cz("Die Verbindung ist ständig ___.", "La conexión se corta constantemente.", ["unterbrochen", "gegessen", "gewaschen", "gebacken"], "unterbrochen", "Cortada."),
      { kind: "build", es: "Reinicié el router", answer: "Ich habe den Router neu gestartet", extra: ["Du", "hast", "alt"] },
      { kind: "write", es: "Preguntá si pueden resolverlo a distancia.", references: ["Können Sie das Problem aus der Ferne lösen", "Können Sie das aus der Ferne lösen"] },
      { kind: "dictation", de: "Der Techniker kommt morgen früh", es: "El técnico viene mañana temprano" },
      { kind: "speak", de: "Das Internet funktioniert nicht mehr", es: "Internet ya no funciona" },
    ], "En la línea de soporte", "Un cliente y una empleada", [
      ["m", "Herr Roth", "Das Internet funktioniert nicht mehr. Ich habe den Router neu gestartet.", "Internet ya no funciona. Reinicié el router."],
      ["f", "Frau Beck", "Die Verbindung ist ständig unterbrochen? Ich kann es aus der Ferne versuchen.", "¿La conexión se corta constantemente? Puedo intentarlo a distancia."],
      ["m", "Herr Roth", "Bitte. Sonst brauche ich einen Techniker.", "Por favor. Si no, necesito un técnico."],
      ["f", "Frau Beck", "Der Techniker kommt morgen früh.", "El técnico viene mañana temprano."],
    ], [
      ch("¿Qué hizo Herr Roth primero?", ["Reiniciar el router", "Llamar a un amigo", "Comprar otro aparato", "Nada"], "«neu gestartet»"),
      ch("¿Quién viene mañana?", ["El técnico", "El vecino", "El cartero", "El jefe"], "«Techniker»"),
      tf("La conexión funciona perfecto.", false, "«ständig unterbrochen»"),
    ], ["«Aus der Ferne» significa a distancia y se usa mucho en soporte técnico."], []),
  ], "Sos un/a empleado/a de soporte técnico alemán/a. Tratás de usted. Preguntás qué pasa con internet, qué hizo el usuario y proponés una solución o una cita.", "Technischer Support, guten Tag! Was ist das Problem?", "Soporte técnico, ¡buen día! ¿Cuál es el problema?"),
];

const R: Record<string, Lesson> = {
  "handwerker-b1": reading("Der tropfende Wasserhahn", "Leer sobre una reparación.", [], [], "Ein Anruf",
    ["Frau Aydin ruft einen Installateur an. Der Wasserhahn tropft seit Tagen und das nervt sie. Sie fragt, ob er am Dienstag vorbeikommen kann. Herr Neumann sagt, er kommt um zehn Uhr.", "Das Ersatzteil muss erst bestellt werden. Frau Aydin möchte wissen, was die Reparatur kosten wird. Sie hätte gern einen Kostenvoranschlag. Am Dienstag ist alles in Ordnung: Die Arbeit wurde sauber erledigt und sie ist zufrieden."],
    ["La señora Aydin llama a un instalador. La canilla gotea desde hace días y eso la molesta. Pregunta si él puede pasar el martes. El señor Neumann dice que va a las diez.", "El repuesto primero hay que pedirlo. La señora Aydin quiere saber cuánto va a costar la reparación. Quisiera un presupuesto. El martes todo sale bien: el trabajo se hizo de forma prolija y ella queda conforme."],
    [{ type: "choice", q: "¿Qué problema tiene Frau Aydin?", options: ["Una canilla que gotea", "Un techo roto", "Una puerta trabada", "Un enchufe suelto"], answer: "Una canilla que gotea", why: "«tropft»" },
     { type: "choice", q: "¿Cuándo viene el instalador?", options: ["El martes", "El lunes", "Hoy", "Nunca"], answer: "El martes", why: "«am Dienstag»" },
     { type: "choice", q: "¿Qué quiere saber ella?", options: ["Cuánto cuesta", "Qué color es", "Quién lo hizo", "Dónde está"], answer: "Cuánto cuesta", why: "«was die Reparatur kosten wird»" },
     { type: "tf", q: "El repuesto ya estaba disponible.", answer: false, why: "«erst bestellt werden»" },
     { type: "tf", q: "Frau Aydin pide un presupuesto.", answer: true, why: "«Kostenvoranschlag»" },
     { type: "tf", q: "Al final queda disconforme.", answer: false, why: "«zufrieden»" }]),
  "praktikum-b1": reading("Ein Praktikum im Sommer", "Leer sobre una pasantía.", [], [], "Tom sucht eine Stelle",
    ["Tom studiert Marketing und möchte im Sommer ein Praktikum machen. Er ruft bei einer Firma an und spricht mit Frau Dietz. Er interessiert sich für den Bereich Marketing und lernt gern im Team.", "Frau Dietz erklärt, dass das Praktikum drei Monate dauert. Tom hat schon erste Erfahrungen gesammelt, denn er hat in einem Café gearbeitet. Sie bittet ihn, seine Unterlagen zu schicken. Tom fragt, wann er mit einer Antwort rechnen kann."],
    ["Tom estudia marketing y quiere hacer una pasantía en el verano. Llama a una empresa y habla con la señora Dietz. Le interesa el área de marketing y le gusta aprender en equipo.", "La señora Dietz explica que la pasantía dura tres meses. Tom ya juntó sus primeras experiencias, porque trabajó en un café. Ella le pide que envíe sus documentos. Tom pregunta cuándo puede esperar una respuesta."],
    [{ type: "choice", q: "¿Qué estudia Tom?", options: ["Marketing", "Medicina", "Derecho", "Arte"], answer: "Marketing", why: "«studiert Marketing»" },
     { type: "choice", q: "¿Cuánto dura la pasantía?", options: ["Tres meses", "Una semana", "Un año", "Un día"], answer: "Tres meses", why: "«drei Monate»" },
     { type: "choice", q: "¿Dónde trabajó antes?", options: ["En un café", "En un banco", "En una escuela", "En una fábrica"], answer: "En un café", why: "«in einem Café»" },
     { type: "tf", q: "A Tom le gusta aprender en equipo.", answer: true, why: "«lernt gern im Team»" },
     { type: "tf", q: "Frau Dietz le pide que no envíe nada.", answer: false, why: "«Unterlagen zu schicken»" },
     { type: "tf", q: "Tom pregunta por la respuesta.", answer: true, why: "«mit einer Antwort rechnen»" }]),
  "fest-b1": reading("Das Straßenfest", "Leer sobre la organización de una fiesta de barrio.", [], [], "Eine Besprechung",
    ["Die Nachbarn organisieren ein Straßenfest. Lea sagt, die Erlaubnis muss rechtzeitig beantragt werden. Herr Said kümmert sich darum. Lea übernimmt die Getränke, denn sie hat viele Kisten im Keller.", "Das Programm steht schon fest: Es gibt Musik und Spiele. Es fehlen noch freiwillige Helfer, zehn Leute reichen. Bei Regen verschieben sie das Fest und informieren alle per Nachricht."],
    ["Los vecinos organizan una fiesta callejera. Lea dice que el permiso hay que pedirlo a tiempo. El señor Said se ocupa de eso. Lea se encarga de las bebidas, porque tiene muchos cajones en el sótano.", "El programa ya está definido: hay música y juegos. Todavía faltan ayudantes voluntarios, con diez personas alcanza. Si llueve, postergan la fiesta y avisan a todos por mensaje."],
    [{ type: "choice", q: "¿Qué organizan los vecinos?", options: ["Una fiesta callejera", "Una boda", "Un viaje", "Un curso"], answer: "Una fiesta callejera", why: "«Straßenfest»" },
     { type: "choice", q: "¿Quién se ocupa del permiso?", options: ["Herr Said", "Lea", "Nadie", "La policía"], answer: "Herr Said", why: "«kümmert sich darum»" },
     { type: "choice", q: "¿Cuántos ayudantes bastan?", options: ["Diez", "Dos", "Cien", "Ninguno"], answer: "Diez", why: "«zehn Leute reichen»" },
     { type: "tf", q: "El programa todavía no está definido.", answer: false, why: "«steht schon fest»" },
     { type: "tf", q: "Si llueve, posponen la fiesta.", answer: true, why: "«verschieben»" },
     { type: "tf", q: "Lea se encarga de las bebidas.", answer: true, why: "«übernimmt die Getränke»" }]),
  "internet-b1": reading("Ohne Internet", "Leer sobre una falla técnica.", [], [], "Ein schwieriger Abend",
    ["Seit gestern Abend funktioniert das Internet nicht mehr. Herr Roth hat den Router neu gestartet, aber nichts hat sich geändert. Die Verbindung ist ständig unterbrochen und er kann nicht arbeiten. Er ruft den Support an.", "Frau Beck versucht, das Problem aus der Ferne zu lösen. Es klappt nicht. Der Techniker kommt morgen früh und bringt ein neues Gerät mit. Herr Roth möchte außerdem eine Gutschrift für die Ausfalltage."],
    ["Desde ayer a la noche internet no funciona. El señor Roth reinició el router, pero nada cambió. La conexión se corta constantemente y no puede trabajar. Llama al soporte.", "La señora Beck intenta resolver el problema a distancia. No funciona. El técnico viene mañana temprano y trae un aparato nuevo. El señor Roth quiere además un crédito por los días sin servicio."],
    [{ type: "choice", q: "¿Desde cuándo falla internet?", options: ["Desde ayer a la noche", "Desde hoy", "Desde hace un año", "Desde siempre"], answer: "Desde ayer a la noche", why: "«seit gestern Abend»" },
     { type: "choice", q: "¿Qué hizo Herr Roth?", options: ["Reinició el router", "Cambió de casa", "Apagó la luz", "Nada"], answer: "Reinició el router", why: "«neu gestartet»" },
     { type: "choice", q: "¿Qué trae el técnico?", options: ["Un aparato nuevo", "Un libro", "Una escalera", "Una pizza"], answer: "Un aparato nuevo", why: "«ein neues Gerät»" },
     { type: "tf", q: "La solución a distancia funciona.", answer: false, why: "«Es klappt nicht»" },
     { type: "tf", q: "Herr Roth pide un crédito.", answer: true, why: "«Gutschrift»" },
     { type: "tf", q: "El técnico viene el año próximo.", answer: false, why: "«morgen früh»" }]),
};

const P: Record<string, Lesson> = {
  "handwerker-b1": practice("técnico", "Repasar la reparación con situaciones nuevas.", [
    pcz("Die Heizung ___ seit gestern nicht mehr.", "La calefacción ya no funciona desde ayer.", ["funktioniert", "isst", "singt", "wäscht"], "funktioniert", "Andar."),
    pcz("Können Sie morgen ___?", "¿Puede pasar mañana?", ["vorbeikommen", "einschlafen", "aufstehen", "zumachen"], "vorbeikommen", "Visitar."),
    pcz("Ich hätte gern einen ___.", "Quisiera un presupuesto.", ["Kostenvoranschlag", "Schlafen", "Gestern", "Schnell"], "Kostenvoranschlag", "Precio previo."),
    qz("¿Qué significa «Ersatzteil»?", ["repuesto", "herramienta", "factura", "garantía"], "repuesto", "Pieza de recambio."),
    { kind: "build", es: "El trabajo se hizo de forma prolija", answer: "Die Arbeit wurde sauber erledigt", extra: ["Der", "wurden", "schmutzig"] },
    { kind: "write", es: "Decí que la canilla gotea desde hace días.", references: ["Der Wasserhahn tropft seit Tagen", "Der Wasserhahn tropft schon seit Tagen"] },
    { kind: "dictation", de: "Was wird die Reparatur kosten", es: "¿Cuánto va a costar la reparación?" },
    { kind: "speak", de: "Das Ersatzteil muss erst bestellt werden", es: "El repuesto primero hay que pedirlo" },
  ], "En la cocina", "Un vecino y una técnica", [
    ["m", "Herr Said", "Die Heizung funktioniert seit gestern nicht mehr. Können Sie morgen vorbeikommen?", "La calefacción ya no funciona desde ayer. ¿Puede pasar mañana?"],
    ["f", "Frau Lenz", "Ja, am Vormittag. Ich bringe ein Ersatzteil mit.", "Sí, por la mañana. Llevo un repuesto."],
    ["m", "Herr Said", "Ich hätte gern einen Kostenvoranschlag.", "Quisiera un presupuesto."],
    ["f", "Frau Lenz", "Den bekommen Sie sofort.", "Se lo doy enseguida."],
  ], [
    ch("¿Qué no funciona?", ["La calefacción", "La puerta", "La radio", "El horno"], "«Heizung»"),
    ch("¿Cuándo viene la técnica?", ["Mañana por la mañana", "Hoy a la noche", "El año que viene", "Nunca"], "«am Vormittag»"),
    tf("Herr Said no quiere presupuesto.", false, "«Ich hätte gern»"),
  ]),
  "praktikum-b1": practice("pasantía", "Repasar la búsqueda de pasantía con situaciones nuevas.", [
    pcz("Ich möchte ein Praktikum ___.", "Quiero hacer una pasantía.", ["machen", "essen", "baden", "kochen"], "machen", "Hacer."),
    pcz("Ich interessiere mich für den ___ Design.", "Me interesa el área de diseño.", ["Bereich", "Hund", "Löffel", "Regen"], "Bereich", "Campo."),
    pcz("Das Praktikum ___ sechs Wochen.", "La pasantía dura seis semanas.", ["dauert", "singt", "fliegt", "schreibt"], "dauert", "Tiempo."),
    qz("¿Qué significa «Unterlagen»?", ["documentos", "zapatos", "muebles", "regalos"], "documentos", "Papeles de la postulación."),
    { kind: "build", es: "Ya junté mis primeras experiencias", answer: "Ich habe schon erste Erfahrungen gesammelt", extra: ["Du", "hast", "letzte"] },
    { kind: "write", es: "Preguntá cuándo podés esperar una respuesta.", references: ["Wann kann ich mit einer Antwort rechnen", "Wann kann ich mit einer Antwort rechnen?"] },
    { kind: "dictation", de: "Ich lerne gern im Team", es: "Me gusta aprender en equipo" },
    { kind: "speak", de: "Das Praktikum dauert sechs Wochen", es: "La pasantía dura seis semanas" },
  ], "En una oficina", "Una estudiante y un jefe", [
    ["f", "Eva", "Ich möchte ein Praktikum machen. Ich interessiere mich für den Bereich Design.", "Quiero hacer una pasantía. Me interesa el área de diseño."],
    ["m", "Herr Neumann", "Das Praktikum dauert sechs Wochen. Haben Sie schon Erfahrungen?", "La pasantía dura seis semanas. ¿Ya tiene experiencia?"],
    ["f", "Eva", "Ja, ich habe schon erste Erfahrungen gesammelt.", "Sí, ya junté mis primeras experiencias."],
    ["m", "Herr Neumann", "Gut. Schicken Sie mir Ihre Unterlagen.", "Bien. Envíeme sus documentos."],
  ], [
    ch("¿Qué área le interesa a Eva?", ["Diseño", "Cocina", "Medicina", "Transporte"], "«Bereich Design»"),
    ch("¿Cuánto dura la pasantía?", ["Seis semanas", "Un día", "Un año", "Una hora"], "«sechs Wochen»"),
    tf("Herr Neumann pide documentos.", true, "«Unterlagen»"),
  ]),
  "fest-b1": practice("evento", "Repasar la organización de una fiesta con situaciones nuevas.", [
    pcz("Wir ___ ein Sommerfest.", "Organizamos una fiesta de verano.", ["organisieren", "waschen", "tragen", "kochen"], "organisieren", "Planear."),
    pcz("Wir brauchen noch ___ Helfer.", "Todavía necesitamos ayudantes voluntarios.", ["freiwillige", "kalte", "blaue", "leise"], "freiwillige", "Sin pago."),
    pcz("Bei Regen ___ wir das Fest.", "Si llueve, postergamos la fiesta.", ["verschieben", "trinken", "malen", "putzen"], "verschieben", "Cambiar la fecha."),
    qz("¿Qué significa «sich kümmern um»?", ["ocuparse de", "olvidarse de", "burlarse de", "irse de"], "ocuparse de", "Encargarse."),
    { kind: "build", es: "El programa ya está definido", answer: "Das Programm steht schon fest", extra: ["Der", "stehen", "noch"] },
    { kind: "write", es: "Decí que se ocupan de las bebidas.", references: ["Ich kümmere mich um die Getränke", "Wir kümmern uns um die Getränke"] },
    { kind: "dictation", de: "Die Erlaubnis muss rechtzeitig beantragt werden", es: "El permiso hay que pedirlo a tiempo" },
    { kind: "speak", de: "Bei Regen verschieben wir das Fest", es: "Si llueve, postergamos la fiesta" },
  ], "En el jardín", "Dos vecinos conversan", [
    ["m", "Jan", "Wir organisieren ein Sommerfest. Wir brauchen noch freiwillige Helfer.", "Organizamos una fiesta de verano. Todavía necesitamos ayudantes voluntarios."],
    ["f", "Eva", "Ich helfe gern. Wer kümmert sich um die Musik?", "Con gusto ayudo. ¿Quién se ocupa de la música?"],
    ["m", "Jan", "Das macht mein Bruder. Bei Regen verschieben wir das Fest.", "Eso lo hace mi hermano. Si llueve, postergamos la fiesta."],
    ["f", "Eva", "Gut, dann ist alles klar.", "Bien, entonces está todo claro."],
  ], [
    ch("¿Qué organizan?", ["Una fiesta de verano", "Una boda", "Un viaje", "Una mudanza"], "«Sommerfest»"),
    ch("¿Quién se ocupa de la música?", ["El hermano de Jan", "Eva", "Nadie", "Un vecino"], "«mein Bruder»"),
    tf("Eva se niega a ayudar.", false, "«Ich helfe gern»"),
  ]),
  "internet-b1": practice("internet", "Repasar fallas de internet con situaciones nuevas.", [
    pcz("Das Internet ___ nicht mehr.", "Internet ya no funciona.", ["funktioniert", "isst", "wäscht", "singt"], "funktioniert", "Andar."),
    pcz("Ich habe das Gerät neu ___.", "Reinicié el aparato.", ["gestartet", "gegessen", "gelesen", "gemalt"], "gestartet", "Arrancar."),
    pcz("Die Verbindung ist ___ unterbrochen.", "La conexión se corta constantemente.", ["ständig", "leise", "süß", "blau"], "ständig", "Todo el tiempo."),
    qz("¿Qué significa «Gutschrift»?", ["crédito", "multa", "regalo", "cheque"], "crédito", "Dinero a favor."),
    { kind: "build", es: "El técnico viene mañana temprano", answer: "Der Techniker kommt morgen früh", extra: ["Die", "kommen", "spät"] },
    { kind: "write", es: "Decí que no podés trabajar.", references: ["Ich kann nicht arbeiten", "Ich kann nicht mehr arbeiten"] },
    { kind: "dictation", de: "Können Sie das aus der Ferne lösen", es: "¿Puede resolver esto a distancia?" },
    { kind: "speak", de: "Ich möchte eine Gutschrift für die Ausfalltage", es: "Quiero un crédito por los días sin servicio" },
  ], "En la línea de soporte", "Una clienta y un empleado", [
    ["f", "Frau Aydin", "Das Internet funktioniert nicht mehr. Die Verbindung ist ständig unterbrochen.", "Internet ya no funciona. La conexión se corta constantemente."],
    ["m", "Herr Roth", "Haben Sie das Gerät neu gestartet?", "¿Reinició el aparato?"],
    ["f", "Frau Aydin", "Ja, zweimal. Ich kann nicht arbeiten.", "Sí, dos veces. No puedo trabajar."],
    ["m", "Herr Roth", "Dann schicken wir einen Techniker.", "Entonces enviamos un técnico."],
  ], [
    ch("¿Qué problema tiene Frau Aydin?", ["La conexión se corta", "Perdió la contraseña", "El aparato es viejo", "Hay mucho ruido"], "«ständig unterbrochen»"),
    ch("¿Qué envían?", ["Un técnico", "Una carta", "Un regalo", "Nada"], "«Techniker»"),
    tf("Frau Aydin reinició el aparato.", true, "«zweimal»"),
  ]),
};

const L: Record<string, Lesson> = {
  "handwerker-b1": listening("una llamada larga a un instalador", "Seguir una llamada larga para coordinar una reparación.", "Por teléfono", "Una clienta y un instalador", [
    ["m", "Herr Neumann", "Installationsbetrieb Neumann, guten Tag!", "Instalaciones Neumann, ¡buen día!"],
    ["f", "Frau Aydin", "Guten Tag. Mein Wasserhahn tropft seit Tagen.", "Buen día. Mi canilla gotea desde hace días."],
    ["m", "Herr Neumann", "Das kenne ich. Seit wann genau?", "Lo conozco. ¿Desde cuándo exactamente?"],
    ["f", "Frau Aydin", "Seit einer Woche. Es wird immer schlimmer.", "Desde hace una semana. Cada vez es peor."],
    ["m", "Herr Neumann", "Wann passt es Ihnen?", "¿Cuándo le queda bien?"],
    ["f", "Frau Aydin", "Können Sie am Dienstag vorbeikommen?", "¿Puede pasar el martes?"],
    ["m", "Herr Neumann", "Ja, um zehn Uhr. Ich schaue es mir an.", "Sí, a las diez. Lo reviso."],
    ["f", "Frau Aydin", "Was wird die Reparatur kosten?", "¿Cuánto va a costar la reparación?"],
    ["m", "Herr Neumann", "Das weiß ich erst vor Ort.", "Eso lo sé recién en el lugar."],
    ["f", "Frau Aydin", "Dann hätte ich gern einen Kostenvoranschlag.", "Entonces quisiera un presupuesto."],
    ["m", "Herr Neumann", "Gern. Das Ersatzteil muss vielleicht bestellt werden.", "Con gusto. Quizás haya que pedir el repuesto."],
    ["f", "Frau Aydin", "Kein Problem. Bis Dienstag also.", "No hay problema. Hasta el martes, entonces."],
  ], [
    ch("¿Desde cuándo gotea la canilla?", ["Desde hace una semana", "Desde ayer", "Desde hoy", "Desde hace un año"], "«Seit einer Woche»"),
    ch("¿Cuándo viene el instalador?", ["El martes a las diez", "El lunes", "Hoy", "Nunca"], "«am Dienstag … um zehn Uhr»"),
    ch("¿Qué pide ella sobre el precio?", ["Un presupuesto", "Un descuento", "Una garantía", "Nada"], "«Kostenvoranschlag»"),
    ch("¿Qué quizás haya que pedir?", ["Un repuesto", "Un auto", "Una escalera", "Un libro"], "«Ersatzteil»"),
    tf("El problema empeora.", true, "«immer schlimmer»"),
    tf("Herr Neumann sabe el precio exacto por teléfono.", false, "«erst vor Ort»"),
  ]),
  "praktikum-b1": listening("una entrevista larga por una pasantía", "Seguir una conversación larga sobre una pasantía.", "En la oficina", "Un estudiante y una jefa de personal", [
    ["f", "Frau Dietz", "Guten Tag, Tom. Sie möchten ein Praktikum machen?", "Buen día, Tom. ¿Quiere hacer una pasantía?"],
    ["m", "Tom", "Ja. Ich interessiere mich für den Bereich Marketing.", "Sí. Me interesa el área de marketing."],
    ["f", "Frau Dietz", "Was studieren Sie?", "¿Qué estudia?"],
    ["m", "Tom", "Ich studiere Marketing im vierten Semester.", "Estudio marketing en el cuarto semestre."],
    ["f", "Frau Dietz", "Haben Sie schon Erfahrungen?", "¿Ya tiene experiencia?"],
    ["m", "Tom", "Ja, ich habe schon erste Erfahrungen gesammelt. Ich habe in einem Café gearbeitet.", "Sí, ya junté mis primeras experiencias. Trabajé en un café."],
    ["f", "Frau Dietz", "Und arbeiten Sie gern im Team?", "¿Y trabaja a gusto en equipo?"],
    ["m", "Tom", "Ja, ich lerne gern im Team.", "Sí, me gusta aprender en equipo."],
    ["f", "Frau Dietz", "Das Praktikum dauert drei Monate. Wann können Sie anfangen?", "La pasantía dura tres meses. ¿Cuándo puede empezar?"],
    ["m", "Tom", "Im Juni. Das passt gut zu meinen Ferien.", "En junio. Eso encaja bien con mis vacaciones."],
    ["f", "Frau Dietz", "Sehr schön. Schicken Sie uns Ihre Unterlagen.", "Muy bien. Envíenos sus documentos."],
    ["m", "Tom", "Mache ich. Wann kann ich mit einer Antwort rechnen?", "Lo hago. ¿Cuándo puedo esperar una respuesta?"],
  ], [
    ch("¿Qué área le interesa a Tom?", ["Marketing", "Cocina", "Medicina", "Transporte"], "«Bereich Marketing»"),
    ch("¿Dónde trabajó antes?", ["En un café", "En un banco", "En una escuela", "En una fábrica"], "«in einem Café»"),
    ch("¿Cuánto dura la pasantía?", ["Tres meses", "Un día", "Un año", "Una semana"], "«drei Monate»"),
    ch("¿Cuándo puede empezar?", ["En junio", "En enero", "Ayer", "Nunca"], "«Im Juni»"),
    tf("A Tom le gusta aprender en equipo.", true, "«gern im Team»"),
    tf("Frau Dietz le pide que no mande documentos.", false, "«Schicken Sie uns Ihre Unterlagen»"),
  ]),
  "fest-b1": listening("una reunión larga de vecinos", "Seguir una reunión larga de organización.", "En el patio", "Dos vecinos planifican", [
    ["f", "Lea", "Wir organisieren ein Straßenfest im Juli.", "Organizamos una fiesta callejera en julio."],
    ["m", "Herr Said", "Gute Idee. Was müssen wir zuerst tun?", "Buena idea. ¿Qué tenemos que hacer primero?"],
    ["f", "Lea", "Die Erlaubnis muss rechtzeitig beantragt werden.", "El permiso hay que pedirlo a tiempo."],
    ["m", "Herr Said", "Ich kümmere mich darum.", "Yo me ocupo de eso."],
    ["f", "Lea", "Danke. Dann brauchen wir noch freiwillige Helfer.", "Gracias. Entonces todavía necesitamos ayudantes voluntarios."],
    ["m", "Herr Said", "Wie viele denn?", "¿Cuántos?"],
    ["f", "Lea", "Zehn Leute reichen.", "Con diez personas alcanza."],
    ["m", "Herr Said", "Und das Programm?", "¿Y el programa?"],
    ["f", "Lea", "Das steht schon fest. Es gibt Musik und Spiele für die Kinder.", "Ya está definido. Hay música y juegos para los chicos."],
    ["m", "Herr Said", "Wer kümmert sich um die Getränke?", "¿Quién se ocupa de las bebidas?"],
    ["f", "Lea", "Das übernehme ich.", "Eso lo asumo yo."],
    ["m", "Herr Said", "Bei Regen verschieben wir das Fest, oder?", "Si llueve, postergamos la fiesta, ¿no?"],
  ], [
    ch("¿Cuándo es la fiesta?", ["En julio", "En enero", "Hoy", "Nunca"], "«im Juli»"),
    ch("¿Quién pide el permiso?", ["Herr Said", "Lea", "Nadie", "La policía"], "«Ich kümmere mich darum»"),
    ch("¿Cuántos ayudantes bastan?", ["Diez", "Dos", "Cien", "Ninguno"], "«zehn Leute»"),
    ch("¿Quién se ocupa de las bebidas?", ["Lea", "Herr Said", "Nadie", "Un vecino"], "«übernehme ich»"),
    tf("Hay juegos para los chicos.", true, "«Spiele für die Kinder»"),
    tf("El programa todavía no existe.", false, "«steht schon fest»"),
  ]),
  "internet-b1": listening("una llamada larga al soporte", "Seguir una llamada larga sobre una falla de internet.", "Por teléfono", "Un cliente y una empleada", [
    ["f", "Frau Beck", "Technischer Support, guten Tag!", "Soporte técnico, ¡buen día!"],
    ["m", "Herr Roth", "Guten Tag. Das Internet funktioniert nicht mehr.", "Buen día. Internet ya no funciona."],
    ["f", "Frau Beck", "Seit wann?", "¿Desde cuándo?"],
    ["m", "Herr Roth", "Seit gestern Abend.", "Desde ayer a la noche."],
    ["f", "Frau Beck", "Haben Sie den Router neu gestartet?", "¿Reinició el router?"],
    ["m", "Herr Roth", "Ja, aber es hat nichts geändert.", "Sí, pero no cambió nada."],
    ["f", "Frau Beck", "Ist die Verbindung ganz weg oder nur manchmal?", "¿La conexión se fue del todo o solo a veces?"],
    ["m", "Herr Roth", "Sie ist ständig unterbrochen. Ich kann nicht arbeiten.", "Se corta constantemente. No puedo trabajar."],
    ["f", "Frau Beck", "Ich versuche, es aus der Ferne zu lösen.", "Intento resolverlo a distancia."],
    ["m", "Herr Roth", "Danke. Und wenn es nicht klappt?", "Gracias. ¿Y si no funciona?"],
    ["f", "Frau Beck", "Dann kommt der Techniker morgen früh.", "Entonces el técnico viene mañana temprano."],
    ["m", "Herr Roth", "Gut. Ich möchte auch eine Gutschrift für die Ausfalltage.", "Bien. Quiero también un crédito por los días sin servicio."],
  ], [
    ch("¿Desde cuándo falla internet?", ["Desde ayer a la noche", "Desde hoy", "Desde hace un año", "Desde siempre"], "«seit gestern Abend»"),
    ch("¿Qué hizo Herr Roth?", ["Reinició el router", "Cambió de casa", "Apagó la luz", "Nada"], "«neu gestartet»"),
    ch("¿Qué pasa si no se resuelve a distancia?", ["Viene el técnico", "Nada", "Cierran la cuenta", "Lo llaman en un año"], "«Techniker morgen früh»"),
    ch("¿Qué pide al final?", ["Un crédito", "Otro router", "Una disculpa por escrito", "Nada"], "«Gutschrift»"),
    tf("La conexión se corta todo el tiempo.", true, "«ständig unterbrochen»"),
    tf("Herr Roth puede trabajar normalmente.", false, "«Ich kann nicht arbeiten»"),
  ]),
};

const T: Record<string, Lesson> = {
  "handwerker-b1": thema("palabras de reparaciones", "🧰", "Sumar palabras de reparaciones domésticas.", ["Estas palabras aparecen cuando algo se rompe en casa."], ["Reparaciones."], [
    w("der Rohrbruch", "la rotura de caño", "💧", "Der Rohrbruch hat den Keller überschwemmt.", "La rotura de caño inundó el sótano."),
    w("die Stundenpauschale", "la tarifa por hora", "⏱️", "Die Stundenpauschale liegt bei fünfzig Euro.", "La tarifa por hora ronda los cincuenta euros."),
    w("die Garantieleistung", "el servicio en garantía", "🛡️", "Die Garantieleistung ist kostenlos.", "El servicio en garantía es gratis."),
  ], [
    cz("Der ___ hat den Keller überschwemmt.", "La rotura de caño inundó el sótano.", ["Rohrbruch", "Stundenpauschale", "Garantieleistung", "Gabel"], "Rohrbruch", "Agua descontrolada."),
    cz("Die ___ liegt bei fünfzig Euro.", "La tarifa por hora ronda los cincuenta euros.", ["Stundenpauschale", "Rohrbruch", "Garantieleistung", "Suppe"], "Stundenpauschale", "Precio por hora."),
    { kind: "build", es: "El servicio en garantía es gratis", answer: "Die Garantieleistung ist kostenlos", extra: ["Der", "sind", "teuer"] },
    { kind: "write", es: "Decí que la rotura de caño inundó el sótano.", references: ["Der Rohrbruch hat den Keller überschwemmt", "Der Rohrbruch hat den Keller überflutet"] },
    { kind: "dictation", de: "Die Stundenpauschale liegt bei fünfzig Euro", es: "La tarifa por hora ronda los cincuenta euros" },
  ], "En el sótano", "Un instalador y una clienta", [
    ["m", "Herr Neumann", "Der Rohrbruch hat den Keller überschwemmt.", "La rotura de caño inundó el sótano."],
    ["f", "Frau Aydin", "Ist das eine Garantieleistung? Wie hoch ist die Stundenpauschale?", "¿Eso entra en garantía? ¿Cuánto es la tarifa por hora?"],
    ["m", "Herr Neumann", "Die Garantieleistung ist kostenlos, sonst fünfzig Euro pro Stunde.", "El servicio en garantía es gratis, si no cincuenta euros por hora."],
  ], [
    ch("¿Qué inundó el sótano?", ["Una rotura de caño", "La lluvia", "Una pileta", "Un río"], "«Rohrbruch»"),
    ch("¿Cuánto cuesta la hora?", ["Cincuenta euros", "Cinco euros", "Quinientos euros", "Es gratis"], "«fünfzig Euro»"),
    tf("El servicio en garantía es gratis.", true, "«kostenlos»"),
  ]),
  "praktikum-b1": thema("palabras de postulación", "📑", "Sumar palabras de postulación a una pasantía.", ["Estas palabras aparecen al postularse."], ["Postulación."], [
    w("das Bewerbungsschreiben", "la carta de presentación", "✉️", "Das Bewerbungsschreiben ist eine Seite lang.", "La carta de presentación tiene una página."),
    w("der Studiennachweis", "el certificado de estudios", "🎓", "Der Studiennachweis liegt bei den Unterlagen.", "El certificado de estudios está entre los documentos."),
    w("die Betreuerin", "la tutora", "🧑‍🏫", "Die Betreuerin erklärt die ersten Aufgaben.", "La tutora explica las primeras tareas."),
  ], [
    cz("Das ___ ist eine Seite lang.", "La carta de presentación tiene una página.", ["Bewerbungsschreiben", "Studiennachweis", "Betreuerin", "Gabel"], "Bewerbungsschreiben", "Carta para postular."),
    cz("Die ___ erklärt die ersten Aufgaben.", "La tutora explica las primeras tareas.", ["Betreuerin", "Bewerbungsschreiben", "Studiennachweis", "Suppe"], "Betreuerin", "Quien acompaña."),
    { kind: "build", es: "El certificado de estudios está entre los documentos", answer: "Der Studiennachweis liegt bei den Unterlagen", extra: ["Das", "liegen", "Tisch"] },
    { kind: "write", es: "Decí que la carta de presentación tiene una página.", references: ["Das Bewerbungsschreiben ist eine Seite lang", "Das Bewerbungsschreiben hat eine Seite"] },
    { kind: "dictation", de: "Die Betreuerin erklärt die ersten Aufgaben", es: "La tutora explica las primeras tareas" },
  ], "En la oficina", "Una tutora y un pasante", [
    ["f", "Frau Dietz", "Das Bewerbungsschreiben ist eine Seite lang. Der Studiennachweis liegt bei den Unterlagen.", "La carta de presentación tiene una página. El certificado de estudios está entre los documentos."],
    ["m", "Tom", "Danke. Wer ist meine Betreuerin?", "Gracias. ¿Quién es mi tutora?"],
    ["f", "Frau Dietz", "Ich. Ich erkläre die ersten Aufgaben.", "Yo. Explico las primeras tareas."],
  ], [
    ch("¿Cuánto mide la carta?", ["Una página", "Diez páginas", "Una línea", "Cien páginas"], "«eine Seite lang»"),
    ch("¿Quién es la tutora?", ["Frau Dietz", "Tom", "Nadie", "Un cliente"], "«Ich»"),
    tf("Falta el certificado de estudios.", false, "«liegt bei den Unterlagen»"),
  ]),
  "fest-b1": thema("palabras de eventos", "🎈", "Sumar palabras de organización de eventos.", ["Estas palabras aparecen al planear una fiesta."], ["Eventos."], [
    w("die Absperrung", "el vallado", "🚧", "Die Absperrung steht schon am Eingang der Straße.", "El vallado ya está en la entrada de la calle."),
    w("das Sicherheitskonzept", "el plan de seguridad", "🦺", "Das Sicherheitskonzept ist schon fertig.", "El plan de seguridad ya está listo."),
    w("der Aufbau", "el armado", "🔨", "Der Aufbau beginnt am Morgen.", "El armado empieza por la mañana."),
  ], [
    cz("Die ___ steht schon am Eingang der Straße.", "El vallado ya está en la entrada de la calle.", ["Absperrung", "Sicherheitskonzept", "Aufbau", "Gabel"], "Absperrung", "Corta el paso."),
    cz("Der ___ beginnt am Morgen.", "El armado empieza por la mañana.", ["Aufbau", "Absperrung", "Sicherheitskonzept", "Suppe"], "Aufbau", "Montaje."),
    { kind: "build", es: "El plan de seguridad ya está listo", answer: "Das Sicherheitskonzept ist schon fertig", extra: ["Der", "sind", "nie"] },
    { kind: "write", es: "Decí que el armado empieza por la mañana.", references: ["Der Aufbau beginnt am Morgen", "Der Aufbau beginnt morgens"] },
    { kind: "dictation", de: "Die Absperrung steht schon am Eingang der Straße", es: "El vallado ya está en la entrada de la calle" },
  ], "En la calle", "Dos vecinos controlan los preparativos", [
    ["f", "Lea", "Die Absperrung steht schon am Eingang der Straße.", "El vallado ya está en la entrada de la calle."],
    ["m", "Herr Said", "Der Aufbau beginnt am Morgen. Das Sicherheitskonzept ist schon fertig.", "El armado empieza por la mañana. El plan de seguridad ya está listo."],
    ["f", "Lea", "Sehr gut. Dann kann nichts schiefgehen.", "Muy bien. Entonces nada puede salir mal."],
  ], [
    ch("¿Dónde está el vallado?", ["En la entrada de la calle", "En el sótano", "En el jardín", "En el techo"], "«am Eingang der Straße»"),
    ch("¿Cuándo empieza el armado?", ["Por la mañana", "De noche", "Mañana a la noche", "Nunca"], "«am Morgen»"),
    tf("El plan de seguridad no está listo.", false, "«schon fertig»"),
  ]),
  "internet-b1": thema("palabras de redes", "🌐", "Sumar palabras de conexión y soporte.", ["Estas palabras aparecen en una falla de red."], ["Redes."], [
    w("die Störungsmeldung", "el aviso de falla", "⚠️", "Die Störungsmeldung wurde heute früh verschickt.", "El aviso de falla se envió hoy temprano."),
    w("die Übertragungsrate", "la velocidad de transmisión", "📶", "Die Übertragungsrate reicht für zwei Personen nicht.", "La velocidad de transmisión no alcanza para dos personas."),
    w("die Zugangsdaten", "los datos de acceso", "🔑", "Die Zugangsdaten stehen auf dem Router.", "Los datos de acceso están en el router."),
  ], [
    cz("Die ___ wurde heute früh verschickt.", "El aviso de falla se envió hoy temprano.", ["Störungsmeldung", "Übertragungsrate", "Zugangsdaten", "Gabel"], "Störungsmeldung", "Informe de problema."),
    cz("Die ___ stehen auf dem Router.", "Los datos de acceso están en el router.", ["Zugangsdaten", "Übertragungsrate", "Störungsmeldung", "Suppe"], "Zugangsdaten", "Clave."),
    { kind: "build", es: "La velocidad de transmisión no alcanza", answer: "Die Übertragungsrate reicht nicht", extra: ["Der", "reichen", "immer"] },
    { kind: "write", es: "Decí que los datos de acceso están en el router.", references: ["Die Zugangsdaten stehen auf dem Router", "Die Zugangsdaten stehen auf dem Router."] },
    { kind: "dictation", de: "Die Störungsmeldung wurde heute früh verschickt", es: "El aviso de falla se envió hoy temprano" },
  ], "En casa", "Dos compañeros de piso", [
    ["m", "Jan", "Die Störungsmeldung wurde heute früh verschickt.", "El aviso de falla se envió hoy temprano."],
    ["f", "Eva", "Die Zugangsdaten stehen auf dem Router. Die Übertragungsrate reicht aber nicht für uns beide.", "Los datos de acceso están en el router. Pero la velocidad de transmisión no nos alcanza a los dos."],
    ["m", "Jan", "Dann telefoniere ich später.", "Entonces llamo más tarde."],
  ], [
    ch("¿Dónde están los datos de acceso?", ["En el router", "En la heladera", "En el auto", "En el baño"], "«auf dem Router»"),
    ch("¿Qué no alcanza?", ["La velocidad de transmisión", "El dinero", "El tiempo", "El espacio"], "«Übertragungsrate»"),
    tf("Jan llamará más tarde.", true, "«telefoniere ich später»"),
  ]),
};

const F = {
  "handwerker-b1": { prompt: "Escribí un mensaje a un técnico: qué se rompió, cuándo puede venir, qué pedís sobre el precio y qué pasa con el repuesto.", focus: ["Der Wasserhahn tropft seit Tagen / Können Sie am Dienstag vorbeikommen?", "Was wird die Reparatur kosten? / Ich hätte gern einen Kostenvoranschlag", "Das Ersatzteil muss erst bestellt werden / Die Arbeit wurde sauber erledigt"], minSentences: 6 },
  "praktikum-b1": { prompt: "Escribí una carta corta para pedir una pasantía: qué área te interesa, qué experiencia tenés y cuándo podés empezar.", focus: ["Ich möchte ein Praktikum machen / Ich interessiere mich für den Bereich …", "Ich habe schon erste Erfahrungen gesammelt / Ich lerne gern im Team", "Das Praktikum dauert … / Wann kann ich mit einer Antwort rechnen?"], minSentences: 6 },
  "fest-b1": { prompt: "Escribí un mensaje a tus vecinos para organizar una fiesta: qué se necesita, quién se ocupa de qué y qué pasa si llueve.", focus: ["Wir organisieren ein Straßenfest / Die Erlaubnis muss rechtzeitig beantragt werden", "Wir brauchen noch freiwillige Helfer / Wer kümmert sich um …?", "Das Programm steht schon fest / Bei Regen verschieben wir das Fest"], minSentences: 6 },
  "internet-b1": { prompt: "Escribí un mensaje al soporte técnico: qué pasa con tu internet, qué probaste y qué pedís (técnico, solución a distancia o crédito).", focus: ["Das Internet funktioniert nicht mehr / Die Verbindung ist ständig unterbrochen", "Ich habe den Router neu gestartet", "Können Sie das Problem aus der Ferne lösen? / Ich möchte eine Gutschrift"], minSentences: 6 },
};

export const PACK_LEBEN_31: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
