// B2: efectivo o tarjeta, soledad, publicidad, desperdicio de alimentos.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("bargeld-b2", "¿Efectivo o tarjeta?", "💶", "B2", "Debatir sobre pagos digitales, privacidad y dependencia.", [
    lesson("b2-bg-bezahlen", "El futuro del efectivo", "Comparar ventajas y riesgos de pagar sin efectivo.", "💳", [
      v("Immer mehr Menschen bezahlen kontaktlos.", "Cada vez más gente paga sin contacto.", "📲", "Immer mehr Menschen bezahlen kontaktlos. Selbst beim Bäcker geht das inzwischen.", "Cada vez más gente paga sin contacto. Ya se puede hasta en la panadería."),
      v("Bargeld schützt die Privatsphäre.", "El efectivo protege la privacidad.", "🕶️", "Bargeld schützt die Privatsphäre. Niemand erfährt, was man kauft.", "El efectivo protege la privacidad. Nadie se entera de lo que uno compra."),
      v("Wer nur bar zahlt, hinterlässt keine Daten.", "Quien paga solo en efectivo no deja datos.", "👣", "Wer nur bar zahlt, hinterlässt keine Daten. Das ist vielen wichtig.", "Quien paga solo en efectivo no deja datos. A muchos les importa eso."),
      v("Bei einem Stromausfall nützt die Karte nichts.", "En un corte de luz, la tarjeta no sirve de nada.", "🔌", "Bei einem Stromausfall nützt die Karte nichts. Dann braucht man Scheine.", "En un corte de luz, la tarjeta no sirve de nada. Ahí se necesitan billetes."),
      v("Viele ältere Menschen sind auf Bargeld angewiesen.", "Muchas personas mayores dependen del efectivo.", "👵", "Viele ältere Menschen sind auf Bargeld angewiesen. Sie benutzen kein Smartphone.", "Muchas personas mayores dependen del efectivo. No usan smartphone."),
      v("Eine völlige Abschaffung halte ich für falsch.", "Una eliminación total me parece un error.", "🙅", "Eine völlige Abschaffung halte ich für falsch. Beide Wege sollten möglich bleiben.", "Una eliminación total me parece un error. Las dos opciones deberían seguir existiendo.", "«etwas für … halten» = considerar algo …"),
    ], [
      cz("Immer ___ Menschen bezahlen kontaktlos.", "Cada vez más gente paga sin contacto.", ["mehr", "viel", "meist", "sehr"], "mehr", "«immer» + comparativo = cada vez más."),
      cz("Wer nur bar zahlt, ___ keine Daten.", "Quien paga solo en efectivo no deja datos.", ["hinterlässt", "verlässt", "entlässt", "überlässt"], "hinterlässt", "«hinterlassen» = dejar (un rastro)."),
      cz("Viele ältere Menschen sind auf Bargeld ___.", "Muchas personas mayores dependen del efectivo.", ["angewiesen", "angemeldet", "angekommen", "angezogen"], "angewiesen", "«angewiesen auf» + acusativo."),
      cz("Eine völlige Abschaffung halte ich ___ falsch.", "Una eliminación total me parece un error.", ["für", "als", "zu", "wie"], "für", "«halten für» + adjetivo."),
      { kind: "build", es: "El efectivo protege la privacidad", answer: "Bargeld schützt die Privatsphäre", extra: ["der", "schützen", "Daten"] },
      { kind: "write", es: "Decí que una eliminación total te parece un error.", references: ["Eine völlige Abschaffung halte ich für falsch", "Ich halte eine völlige Abschaffung für falsch"] },
      { kind: "dictation", de: "Bei einem Stromausfall nützt die Karte nichts", es: "En un corte de luz, la tarjeta no sirve de nada" },
      { kind: "speak", de: "Viele ältere Menschen sind auf Bargeld angewiesen", es: "Muchas personas mayores dependen del efectivo" },
    ], "En la caja", "Dos colegas discuten durante el almuerzo", [
      ["m", "Herr Roth", "Nur Kartenzahlung? Das ärgert mich. Bargeld schützt die Privatsphäre.", "¿Solo con tarjeta? Eso me molesta. El efectivo protege la privacidad."],
      ["f", "Frau Aydin", "Aber immer mehr Menschen bezahlen kontaktlos. Es geht einfach schneller.", "Pero cada vez más gente paga sin contacto. Simplemente es más rápido."],
      ["m", "Herr Roth", "Mag sein. Meine Mutter hat aber gar keine Karte. Viele ältere Menschen sind auf Bargeld angewiesen.", "Puede ser. Pero mi madre ni siquiera tiene tarjeta. Muchas personas mayores dependen del efectivo."],
      ["f", "Frau Aydin", "Da gebe ich Ihnen recht. Eine völlige Abschaffung halte ich für falsch.", "En eso le doy la razón. Una eliminación total me parece un error."],
    ], [
      ch("¿Qué le molesta a Herr Roth?", ["Que solo acepten tarjeta", "La fila larga", "El precio de la comida", "Que no den factura"], "«Nur Kartenzahlung? Das ärgert mich»"),
      ch("¿En qué coinciden al final?", ["En que no hay que eliminar del todo el efectivo", "En que la tarjeta es peligrosa", "En que el efectivo es más rápido", "En que las personas mayores deben adaptarse"], "«Eine völlige Abschaffung halte ich für falsch»"),
      tf("La madre de Herr Roth paga con tarjeta.", false, "«Meine Mutter hat aber gar keine Karte»"),
    ], ["En Alemania el efectivo sigue muy arraigado. Conviene llevar algo encima, porque no todos los negocios aceptan tarjeta."], []),
  ], "Sos un/a economista alemán/a en una mesa redonda. Tratás de usted. Debatís con el usuario sobre pagos digitales, privacidad y el futuro del efectivo, y le pedís que fundamente.", "Guten Tag! Sollte man das Bargeld Ihrer Meinung nach abschaffen?", "¡Buen día! ¿En su opinión habría que eliminar el efectivo?"),

  unit("einsamkeit-b2", "Soledad en la ciudad", "🌆", "B2", "Hablar con tacto sobre la soledad y sus posibles salidas.", [
    lesson("b2-ei-allein", "Solo entre mucha gente", "Describir el problema sin juzgar y proponer ideas.", "🪟", [
      v("Einsamkeit betrifft nicht nur ältere Menschen.", "La soledad no afecta solo a las personas mayores.", "👥", "Einsamkeit betrifft nicht nur ältere Menschen. Auch Studenten leiden darunter.", "La soledad no afecta solo a las personas mayores. También la sufren los estudiantes."),
      v("Viele fühlen sich trotz zahlreicher Kontakte allein.", "Muchos se sienten solos a pesar de tener numerosos contactos.", "📱", "Viele fühlen sich trotz zahlreicher Kontakte allein. Es fehlt an echten Gesprächen.", "Muchos se sienten solos a pesar de tener numerosos contactos. Faltan conversaciones de verdad.", "«trotz» + genitivo."),
      v("Es fällt mir schwer, auf andere zuzugehen.", "Me cuesta acercarme a los demás.", "🚶", "Es fällt mir schwer, auf andere zuzugehen. Ich warte meistens, bis jemand mich anspricht.", "Me cuesta acercarme a los demás. Generalmente espero a que alguien me hable."),
      v("Regelmäßige Treffen können dem entgegenwirken.", "Los encuentros regulares pueden contrarrestarlo.", "🤝", "Regelmäßige Treffen können dem entgegenwirken. Schon einmal pro Woche hilft.", "Los encuentros regulares pueden contrarrestarlo. Ya una vez por semana ayuda.", "«entgegenwirken» + dativo: «dem» = a eso."),
      v("Darüber wird viel zu selten offen gesprochen.", "Se habla demasiado poco de eso abiertamente.", "🤐", "Darüber wird viel zu selten offen gesprochen. Viele schämen sich dafür.", "Se habla demasiado poco de eso abiertamente. A muchos les da vergüenza."),
      v("Je größer die Stadt, desto anonymer das Leben.", "Cuanto más grande es la ciudad, más anónima es la vida.", "🏙️", "Je größer die Stadt, desto anonymer das Leben. So empfinden es zumindest viele.", "Cuanto más grande es la ciudad, más anónima es la vida. Al menos así lo sienten muchos."),
    ], [
      cz("Viele fühlen sich trotz ___ Kontakte allein.", "Muchos se sienten solos a pesar de tener numerosos contactos.", ["zahlreicher", "zahlreiche", "zahlreichen", "zahlreiches"], "zahlreicher", "Genitivo plural sin artículo: -er."),
      cz("Es fällt mir schwer, auf andere ___.", "Me cuesta acercarme a los demás.", ["zuzugehen", "zugehen", "zugegangen", "gehen zu"], "zuzugehen", "Verbo separable: «zu» va en el medio."),
      cz("Regelmäßige Treffen können ___ entgegenwirken.", "Los encuentros regulares pueden contrarrestarlo.", ["dem", "das", "den", "des"], "dem", "«entgegenwirken» rige dativo."),
      cz("Je größer die Stadt, ___ anonymer das Leben.", "Cuanto más grande es la ciudad, más anónima es la vida.", ["desto", "dann", "sonst", "also"], "desto", "«je … desto …»."),
      { kind: "build", es: "La soledad no afecta solo a las personas mayores", answer: "Einsamkeit betrifft nicht nur ältere Menschen", extra: ["betreffen", "auch", "kein"] },
      { kind: "write", es: "Decí que te cuesta acercarte a los demás.", references: ["Es fällt mir schwer, auf andere zuzugehen", "Mir fällt es schwer, auf andere zuzugehen"] },
      { kind: "dictation", de: "Darüber wird viel zu selten offen gesprochen", es: "Se habla demasiado poco de eso abiertamente" },
      { kind: "speak", de: "Je größer die Stadt, desto anonymer das Leben", es: "Cuanto más grande es la ciudad, más anónima es la vida" },
    ], "En la radio", "Una periodista entrevista a un psicólogo", [
      ["f", "Frau Lenz", "Herr Neumann, wen betrifft das Thema besonders?", "Señor Neumann, ¿a quiénes afecta especialmente el tema?"],
      ["m", "Herr Neumann", "Einsamkeit betrifft nicht nur ältere Menschen. Viele junge Leute fühlen sich trotz zahlreicher Kontakte allein.", "La soledad no afecta solo a las personas mayores. Muchos jóvenes se sienten solos a pesar de tener numerosos contactos."],
      ["f", "Frau Lenz", "Und warum hört man davon so wenig?", "¿Y por qué se escucha tan poco del tema?"],
      ["m", "Herr Neumann", "Weil man sich schämt. Darüber wird viel zu selten offen gesprochen.", "Porque da vergüenza. Se habla demasiado poco de eso abiertamente."],
      ["f", "Frau Lenz", "Was raten Sie?", "¿Qué aconseja?"],
      ["m", "Herr Neumann", "Kleine Schritte. Regelmäßige Treffen können dem entgegenwirken.", "Pasos chicos. Los encuentros regulares pueden contrarrestarlo."],
    ], [
      ch("¿A quiénes afecta según Herr Neumann?", ["También a los jóvenes", "Solo a las personas mayores", "Solo a quienes viven en el campo", "A quienes no tienen celular"], "«Viele junge Leute»"),
      ch("¿Por qué se habla poco del tema?", ["Por vergüenza", "Por falta de tiempo", "Porque no le importa a nadie", "Porque es nuevo"], "«Weil man sich schämt»"),
      tf("El psicólogo recomienda cambios drásticos.", false, "«Kleine Schritte»"),
    ], ["«allein» describe un hecho (estar sin compañía); «einsam» describe un sentimiento (sentirse solo)."], []),
  ], "Sos un/a psicólogo/a alemán/a en una charla abierta en un centro barrial. Tratás de usted. Conversás con respeto sobre la soledad en general, los motivos y las ideas para el barrio, sin dar diagnósticos.", "Guten Abend! Warum fühlen sich so viele Menschen allein, was meinen Sie?", "¡Buenas noches! ¿Por qué cree usted que tanta gente se siente sola?"),

  unit("werbung-b2", "El poder de la publicidad", "📺", "B2", "Analizar cómo influye la publicidad y qué límites poner.", [
    lesson("b2-we-einfluss", "¿Quién decide lo que quiero?", "Explicar mecanismos de la publicidad y opinar sobre reglas.", "🎯", [
      v("Werbung weckt Bedürfnisse, die wir vorher nicht hatten.", "La publicidad despierta necesidades que antes no teníamos.", "✨", "Werbung weckt Bedürfnisse, die wir vorher nicht hatten. Genau das ist ihr Ziel.", "La publicidad despierta necesidades que antes no teníamos. Ese es justamente su objetivo."),
      v("Die Anzeigen sind genau auf uns zugeschnitten.", "Los anuncios están hechos a nuestra medida.", "🎯", "Die Anzeigen sind genau auf uns zugeschnitten. Dafür sorgen unsere Daten.", "Los anuncios están hechos a nuestra medida. De eso se encargan nuestros datos."),
      v("Bezahlte Beiträge müssen gekennzeichnet werden.", "Las publicaciones pagas tienen que estar señalizadas.", "🏷️", "Bezahlte Beiträge müssen gekennzeichnet werden. Nicht alle halten sich daran.", "Las publicaciones pagas tienen que estar señalizadas. No todos lo cumplen."),
      v("Kinder können Werbung kaum von Inhalten unterscheiden.", "Los chicos apenas pueden distinguir la publicidad del contenido.", "🧒", "Kinder können Werbung kaum von Inhalten unterscheiden. Deshalb brauchen sie Schutz.", "Los chicos apenas pueden distinguir la publicidad del contenido. Por eso necesitan protección."),
      v("Ich lasse mich ungern beeinflussen.", "No me gusta que influyan en mí.", "🧠", "Ich lasse mich ungern beeinflussen. Trotzdem kaufe ich oft bekannte Marken.", "No me gusta que influyan en mí. Aun así, compro seguido marcas conocidas."),
      v("Ein Verbot würde meiner Meinung nach zu weit gehen.", "En mi opinión, una prohibición sería excesiva.", "⚖️", "Ein Verbot würde meiner Meinung nach zu weit gehen. Klare Regeln reichen aus.", "En mi opinión, una prohibición sería excesiva. Alcanza con reglas claras."),
    ], [
      cz("Werbung weckt Bedürfnisse, ___ wir vorher nicht hatten.", "La publicidad despierta necesidades que antes no teníamos.", ["die", "der", "denen", "das"], "die", "Relativo plural en acusativo."),
      cz("Bezahlte Beiträge müssen gekennzeichnet ___.", "Las publicaciones pagas tienen que estar señalizadas.", ["werden", "worden", "haben", "wird"], "werden", "Pasiva con modal."),
      cz("Kinder können Werbung kaum ___ Inhalten unterscheiden.", "Los chicos apenas pueden distinguir la publicidad del contenido.", ["von", "zwischen", "mit", "aus"], "von", "«unterscheiden von» + dativo."),
      cz("Ich ___ mich ungern beeinflussen.", "No me gusta que influyan en mí.", ["lasse", "mache", "werde", "gebe"], "lasse", "«sich beeinflussen lassen» = dejarse influir."),
      { kind: "build", es: "Los anuncios están hechos a nuestra medida", answer: "Die Anzeigen sind genau auf uns zugeschnitten", extra: ["für", "wir", "werden"] },
      { kind: "write", es: "Decí que, en tu opinión, una prohibición sería excesiva.", references: ["Ein Verbot würde meiner Meinung nach zu weit gehen", "Meiner Meinung nach würde ein Verbot zu weit gehen"] },
      { kind: "dictation", de: "Bezahlte Beiträge müssen gekennzeichnet werden", es: "Las publicaciones pagas tienen que estar señalizadas" },
      { kind: "speak", de: "Ich lasse mich ungern beeinflussen", es: "No me gusta que influyan en mí" },
    ], "En un panel", "Una docente y un publicista", [
      ["f", "Frau Beck", "Werbung weckt Bedürfnisse, die wir vorher nicht hatten. Bei Kindern finde ich das problematisch.", "La publicidad despierta necesidades que antes no teníamos. En el caso de los chicos me parece problemático."],
      ["m", "Herr Said", "Ein Verbot würde meiner Meinung nach zu weit gehen. Eltern können doch auch Nein sagen.", "En mi opinión, una prohibición sería excesiva. Los padres también pueden decir que no."],
      ["f", "Frau Beck", "Das reicht nicht. Kinder können Werbung kaum von Inhalten unterscheiden.", "No alcanza. Los chicos apenas pueden distinguir la publicidad del contenido."],
      ["m", "Herr Said", "In diesem Punkt stimme ich Ihnen zu. Bezahlte Beiträge müssen gekennzeichnet werden, und zwar deutlich.", "En ese punto coincido con usted. Las publicaciones pagas tienen que estar señalizadas, y con claridad."],
    ], [
      ch("¿Qué le preocupa a Frau Beck?", ["El efecto en los chicos", "El precio de los anuncios", "La calidad de los productos", "El trabajo de los publicistas"], "«Bei Kindern finde ich das problematisch»"),
      ch("¿En qué coinciden?", ["En señalizar lo pago", "En prohibir la publicidad", "En culpar a los padres", "En no cambiar nada"], "«In diesem Punkt stimme ich Ihnen zu»"),
      tf("Herr Said está a favor de una prohibición.", false, "«Ein Verbot würde … zu weit gehen»"),
    ], ["Para discrepar con cortesía se usa «würde»: «Das würde zu weit gehen» suena menos tajante que «Das geht zu weit»."], []),
  ], "Sos un/a publicista alemán/a en un panel. Tratás de usted. Defendés tu trabajo con buenos argumentos y le pedís al usuario que responda con ejemplos y propuestas.", "Guten Tag! Lassen Sie sich von Werbung beeinflussen?", "¡Buen día! ¿Usted se deja influir por la publicidad?"),

  unit("lebensmittel-b2", "Comida a la basura", "🥫", "B2", "Discutir por qué se tira comida y cómo evitarlo.", [
    lesson("b2-lm-abfall", "Tirar menos", "Explicar causas del desperdicio y proponer soluciones.", "🗑️", [
      v("Jedes Jahr landen Tonnen von Lebensmitteln im Müll.", "Todos los años terminan en la basura toneladas de alimentos.", "🗑️", "Jedes Jahr landen Tonnen von Lebensmitteln im Müll. Das kostet auch Wasser und Energie.", "Todos los años terminan en la basura toneladas de alimentos. Eso también cuesta agua y energía."),
      v("Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum.", "La fecha de consumo preferente no es una fecha de vencimiento.", "📅", "Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum. Viele verwechseln das.", "La fecha de consumo preferente no es una fecha de vencimiento. Muchos las confunden."),
      v("Vieles ist noch genießbar, obwohl es abgelaufen ist.", "Muchas cosas todavía se pueden comer aunque estén vencidas.", "🥛", "Vieles ist noch genießbar, obwohl es abgelaufen ist. Bei Fleisch muss man aber vorsichtig sein.", "Muchas cosas todavía se pueden comer aunque estén vencidas. Pero con la carne hay que tener cuidado."),
      v("Supermärkte könnten Reste an Tafeln spenden.", "Los supermercados podrían donar lo que sobra a los bancos de alimentos.", "🤲", "Supermärkte könnten Reste an Tafeln spenden. Manche tun das bereits.", "Los supermercados podrían donar lo que sobra a los bancos de alimentos. Algunos ya lo hacen.", "«die Tafel» es también el pizarrón y la tableta de chocolate."),
      v("Wer bewusst plant, wirft weniger weg.", "Quien planifica con conciencia tira menos.", "📝", "Wer bewusst plant, wirft weniger weg. Eine Einkaufsliste genügt oft.", "Quien planifica con conciencia tira menos. Muchas veces alcanza con una lista de compras."),
      v("Der größte Teil des Abfalls entsteht in Privathaushalten.", "La mayor parte de los residuos se genera en los hogares.", "🏠", "Der größte Teil des Abfalls entsteht in Privathaushalten. Das überrascht viele.", "La mayor parte de los residuos se genera en los hogares. A muchos los sorprende."),
    ], [
      cz("Jedes Jahr ___ Tonnen von Lebensmitteln im Müll.", "Todos los años terminan en la basura toneladas de alimentos.", ["landen", "fliegen", "liefern", "sammeln"], "landen", "«im Müll landen» = terminar en la basura."),
      cz("Vieles ist noch genießbar, ___ es abgelaufen ist.", "Muchas cosas todavía se pueden comer aunque estén vencidas.", ["obwohl", "weil", "damit", "sodass"], "obwohl", "Concesión: aunque."),
      cz("Supermärkte könnten Reste ___ Tafeln spenden.", "Los supermercados podrían donar lo que sobra a los bancos de alimentos.", ["an", "bei", "aus", "von"], "an", "«spenden an» + acusativo."),
      cz("Der größte Teil ___ Abfalls entsteht in Privathaushalten.", "La mayor parte de los residuos se genera en los hogares.", ["des", "der", "dem", "den"], "des", "Genitivo masculino: «des Abfalls»."),
      { kind: "build", es: "Quien planifica con conciencia tira menos", answer: "Wer bewusst plant, wirft weniger weg", extra: ["Wen", "werfen", "wenig"] },
      { kind: "write", es: "Decí que la fecha de consumo preferente no es una fecha de vencimiento.", references: ["Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum", "Ein Mindesthaltbarkeitsdatum ist kein Verfallsdatum"] },
      { kind: "dictation", de: "Vieles ist noch genießbar, obwohl es abgelaufen ist", es: "Muchas cosas todavía se pueden comer aunque estén vencidas" },
      { kind: "speak", de: "Wer bewusst plant, wirft weniger weg", es: "Quien planifica con conciencia tira menos" },
    ], "Frente a la heladera", "Una pareja discute por un yogur", [
      ["m", "Jan", "Der Joghurt ist seit gestern abgelaufen. Ich werfe ihn weg.", "El yogur venció ayer. Lo tiro."],
      ["f", "Eva", "Warte! Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum. Riech doch erst mal.", "¡Esperá! La fecha de consumo preferente no es una fecha de vencimiento. Olelo primero."],
      ["m", "Jan", "Hm, er riecht völlig normal.", "Mm, huele totalmente normal."],
      ["f", "Eva", "Siehst du? Vieles ist noch genießbar, obwohl es abgelaufen ist.", "¿Ves? Muchas cosas todavía se pueden comer aunque estén vencidas."],
      ["m", "Jan", "Trotzdem haben wir wieder zu viel gekauft. Wer bewusst plant, wirft weniger weg.", "Igual compramos otra vez de más. Quien planifica con conciencia tira menos."],
    ], [
      ch("¿Qué quiere hacer Jan al principio?", ["Tirar el yogur", "Comerse el yogur", "Devolverlo", "Donarlo"], "«Ich werfe ihn weg»"),
      ch("¿Cómo huele el yogur?", ["Normal", "Mal", "A frutilla", "A nada"], "«völlig normal»"),
      tf("Jan reconoce que compraron de más.", true, "«haben wir wieder zu viel gekauft»"),
    ], ["En los envases alemanes hay dos fechas distintas: «mindestens haltbar bis» es orientativa, mientras que «zu verbrauchen bis» (por ejemplo en la carne picada) marca un límite que hay que respetar."], []),
  ], "Sos un/a activista alemán/a contra el desperdicio de comida. Tratás de usted. Debatís con el usuario sobre causas, responsabilidades y medidas concretas en casa y en los supermercados.", "Guten Tag! Was werfen Sie zu Hause am häufigsten weg?", "¡Buen día! ¿Qué es lo que más tira usted en casa?"),
];

const R: Record<string, Lesson> = {
  "bargeld-b2": reading("Ein Café ohne Kasse", "Leer sobre un café que dejó de aceptar efectivo.", [], [], "Nur mit Karte",
    ["Seit Januar kann man in einem kleinen Café am Markt nur noch mit Karte zahlen. Die Besitzerin nennt praktische Gründe: Immer mehr Menschen bezahlen kontaktlos, und sie muss abends kein Geld mehr zählen. Außerdem hat sie weniger Angst vor Dieben.", "Nicht alle Gäste sind begeistert. Ein Stammgast kommt nicht mehr, weil Bargeld seiner Ansicht nach die Privatsphäre schützt. Andere erinnern an den letzten Stromausfall, bei dem die Karte nichts nützte. Die Besitzerin überlegt nun, einen Tag pro Woche wieder Bargeld anzunehmen, denn eine völlige Abschaffung hält inzwischen auch sie für falsch."],
    ["Desde enero, en un pequeño café de la plaza del mercado solo se puede pagar con tarjeta. La dueña da motivos prácticos: cada vez más gente paga sin contacto y ella ya no tiene que contar plata a la noche. Además, les tiene menos miedo a los ladrones.", "No todos los clientes están entusiasmados. Un cliente habitual ya no va, porque según él el efectivo protege la privacidad. Otros recuerdan el último corte de luz, en el que la tarjeta no sirvió de nada. La dueña piensa ahora en volver a aceptar efectivo un día por semana, porque a esta altura también a ella le parece un error una eliminación total."],
    [ch("¿Qué ventaja menciona la dueña?", ["No tiene que contar plata a la noche", "Gana más por cada café", "Paga menos impuestos", "Necesita menos empleados"], "«muss abends kein Geld mehr zählen»"),
     ch("¿Por qué dejó de ir un cliente habitual?", ["Por la privacidad", "Por el precio", "Por el ruido", "Porque se mudó"], "«die Privatsphäre schützt»"),
     ch("¿Qué está pensando la dueña?", ["Aceptar efectivo un día por semana", "Cerrar el café", "Volver a aceptar solo efectivo", "Cobrar un recargo"], "«einen Tag pro Woche wieder Bargeld anzunehmen»"),
     tf("Todos los clientes están contentos con el cambio.", false, "«Nicht alle Gäste sind begeistert»"),
     tf("Durante el corte de luz la tarjeta no sirvió.", true, "«die Karte nichts nützte»"),
     tf("La dueña sigue pensando lo mismo que en enero.", false, "«inzwischen auch sie für falsch»")]),
  "einsamkeit-b2": reading("Der Tisch am Dienstag", "Leer sobre una iniciativa barrial contra la soledad.", [], [], "Eine einfache Idee",
    ["Als Frau Beck in eine Großstadt zog, kannte sie niemanden. Sie hatte zahlreiche Kontakte im Handy, fühlte sich aber trotzdem allein. Je größer die Stadt, desto anonymer das Leben, dachte sie damals. Besonders schwer fiel es ihr, auf andere zuzugehen.", "Eines Tages stellte sie einen Tisch vor ihr Haus, mit Kaffee und einem Schild: «Setzen Sie sich!» Am ersten Dienstag kam nur ein Nachbar, inzwischen sind es jede Woche über zwanzig Leute, von der Studentin bis zum Rentner. Frau Beck ist überzeugt, dass regelmäßige Treffen der Einsamkeit entgegenwirken können. Man muss nur den Anfang machen."],
    ["Cuando la señora Beck se mudó a una gran ciudad, no conocía a nadie. Tenía numerosos contactos en el celular, pero igual se sentía sola. Cuanto más grande es la ciudad, más anónima es la vida, pensaba en esa época. Lo que más le costaba era acercarse a los demás.", "Un día puso una mesa frente a su casa, con café y un cartel: «¡Siéntese!». El primer martes vino un solo vecino; hoy son más de veinte personas por semana, desde la estudiante hasta el jubilado. La señora Beck está convencida de que los encuentros regulares pueden contrarrestar la soledad. Solo hay que dar el primer paso."],
    [ch("¿Qué le costaba más a Frau Beck?", ["Acercarse a los demás", "Encontrar trabajo", "Usar el celular", "Orientarse en la ciudad"], "«auf andere zuzugehen»"),
     ch("¿Qué puso frente a su casa?", ["Una mesa con café", "Un banco de plaza", "Un puesto de libros", "Una caja de juguetes"], "«einen Tisch vor ihr Haus, mit Kaffee»"),
     ch("¿Cuánta gente va ahora?", ["Más de veinte personas", "Un vecino", "Unas doce personas", "Más de doscientas"], "«über zwanzig Leute»"),
     tf("El primer martes fue un éxito masivo.", false, "«kam nur ein Nachbar»"),
     tf("Van solamente personas jubiladas.", false, "«von der Studentin bis zum Rentner»"),
     tf("Tenía muchos contactos y aun así se sentía sola.", true, "«fühlte sich aber trotzdem allein»")]),
  "werbung-b2": reading("Turnschuhe überall", "Leer sobre publicidad personalizada.", [], [], "Eine Woche mit einer Anzeige",
    ["Lea hat ein einziges Mal nach Turnschuhen gesucht. Danach sah sie eine Woche lang auf jeder Seite dieselbe Anzeige. Die Anzeigen sind genau auf uns zugeschnitten, erklärt ein Experte, weil Firmen unsere Daten auswerten. Zufall ist das also nicht.", "Lea lässt sich ungern beeinflussen, aber am Freitag hat sie die Schuhe doch gekauft. Ihr Bruder findet das harmlos. Sie selbst sieht es kritischer: Erwachsene merken immerhin, was passiert, Kinder dagegen können Werbung kaum von Inhalten unterscheiden. Ein Verbot würde ihr zu weit gehen, doch sie wünscht sich strengere Regeln."],
    ["Lea buscó zapatillas una sola vez. Después vio durante una semana el mismo anuncio en todas las páginas. Los anuncios están hechos a nuestra medida, explica un experto, porque las empresas analizan nuestros datos. O sea que no es casualidad.", "A Lea no le gusta que influyan en ella, pero el viernes terminó comprando las zapatillas. A su hermano le parece inofensivo. Ella lo ve con ojos más críticos: los adultos al menos se dan cuenta de lo que pasa, mientras que los chicos apenas pueden distinguir la publicidad del contenido. Una prohibición le parecería excesiva, pero desea reglas más estrictas."],
    [ch("¿Por qué veía siempre el mismo anuncio?", ["Porque las empresas analizan sus datos", "Por casualidad", "Porque se suscribió", "Por un error de la página"], "«weil Firmen unsere Daten auswerten»"),
     ch("¿Qué hizo Lea el viernes?", ["Compró las zapatillas", "Borró su historial", "Se quejó a la empresa", "Dejó de usar internet"], "«hat sie die Schuhe doch gekauft»"),
     ch("¿Qué desea Lea?", ["Reglas más estrictas", "Una prohibición total", "Más anuncios", "Precios más bajos"], "«wünscht sich strengere Regeln»"),
     tf("Lea buscó zapatillas muchas veces.", false, "«ein einziges Mal»"),
     tf("El hermano está muy preocupado.", false, "«findet das harmlos»"),
     tf("Según Lea, los chicos están más expuestos que los adultos.", true, "«Kinder dagegen können Werbung kaum … unterscheiden»")]),
  "lebensmittel-b2": reading("Was im Müll landet", "Leer sobre un experimento contra el desperdicio.", [], [], "Vier Wochen Protokoll",
    ["Familie Roth wollte wissen, wie viel sie wirklich wegwirft. Vier Wochen lang hat sie alles aufgeschrieben: Brot, Salat, Joghurt, Reste vom Mittagessen. Am Ende waren es neun Kilo. Das hat alle erschreckt, denn sie hatten die Schuld immer bei den Supermärkten gesucht.", "Dabei entsteht der größte Teil des Abfalls in Privathaushalten. Seitdem schreibt die Familie eine Einkaufsliste, denn wer bewusst plant, wirft weniger weg. Und wenn ein Joghurt abgelaufen ist, wird er erst geprüft: Das Mindesthaltbarkeitsdatum ist schließlich kein Verfallsdatum. Im nächsten Monat waren es nur noch drei Kilo."],
    ["La familia Roth quería saber cuánto tira en realidad. Durante cuatro semanas anotó todo: pan, ensalada, yogur, sobras del almuerzo. Al final fueron nueve kilos. Eso asustó a todos, porque siempre les habían echado la culpa a los supermercados.", "Sin embargo, la mayor parte de los residuos se genera en los hogares. Desde entonces la familia escribe una lista de compras, porque quien planifica con conciencia tira menos. Y cuando un yogur está vencido, primero lo revisan: al fin y al cabo, la fecha de consumo preferente no es una fecha de vencimiento. Al mes siguiente fueron solo tres kilos."],
    [ch("¿Qué hizo la familia durante cuatro semanas?", ["Anotó todo lo que tiraba", "No compró nada", "Comió solo sobras", "Donó alimentos"], "«hat sie alles aufgeschrieben»"),
     ch("¿Cuánto tiraron el primer mes?", ["Nueve kilos", "Tres kilos", "Noventa kilos", "Cuatro kilos"], "«neun Kilo»"),
     ch("¿Qué hacen ahora antes de comprar?", ["Una lista", "Una llamada", "Una foto", "Un presupuesto anual"], "«eine Einkaufsliste»"),
     tf("Antes culpaban a los supermercados.", true, "«die Schuld immer bei den Supermärkten gesucht»"),
     tf("Un yogur vencido va directo a la basura.", false, "«wird er erst geprüft»"),
     tf("Al mes siguiente tiraron menos.", true, "«nur noch drei Kilo»")]),
};

const P: Record<string, Lesson> = {
  "bargeld-b2": practice("efectivo y tarjeta", "Repasar el debate sobre el efectivo con situaciones nuevas.", [
    pcz("Auf dem Land ist man oft ___ ein Auto angewiesen.", "En el campo uno suele depender de un auto.", ["auf", "an", "von", "für"], "auf", "«angewiesen auf» + acusativo."),
    pcz("Ich halte diese Idee ___ gefährlich.", "Esta idea me parece peligrosa.", ["für", "als", "zu", "mit"], "für", "«halten für»."),
    pcz("___ online bestellt, hinterlässt Daten.", "Quien compra por internet deja datos.", ["Wer", "Wen", "Was", "Wem"], "Wer", "«wer» = quien, sujeto."),
    qz("¿Qué oración dice que algo «no sirve de nada»?", ["Das nützt nichts.", "Das schadet nichts.", "Das kostet nichts.", "Das macht nichts."], "Das nützt nichts.", "«nützen» = servir. «Das macht nichts» = no importa."),
    { kind: "build", es: "Cada vez más gente paga sin contacto", answer: "Immer mehr Menschen bezahlen kontaktlos", extra: ["viele", "bezahlt", "bar"] },
    { kind: "write", es: "Decí que el efectivo protege la privacidad.", references: ["Bargeld schützt die Privatsphäre", "Das Bargeld schützt die Privatsphäre"] },
    { kind: "dictation", de: "Wer nur bar zahlt, hinterlässt keine Daten", es: "Quien paga solo en efectivo no deja datos" },
    { kind: "speak", de: "Eine völlige Abschaffung halte ich für falsch", es: "Una eliminación total me parece un error" },
  ], "En la parada", "Una madre y su hijo adulto", [
    ["m", "Tom", "Mama, warum hast du immer so viele Münzen dabei? Immer mehr Menschen bezahlen kontaktlos.", "Mamá, ¿por qué llevás siempre tantas monedas? Cada vez más gente paga sin contacto."],
    ["f", "Frau Lenz", "Weil ich so besser sehe, was ich ausgebe.", "Porque así veo mejor cuánto gasto."],
    ["m", "Tom", "Das zeigt dir die App doch auch.", "Pero eso te lo muestra también la aplicación."],
    ["f", "Frau Lenz", "Und wem noch? Wer nur bar zahlt, hinterlässt keine Daten.", "¿Y a quién más? Quien paga solo en efectivo no deja datos."],
  ], [
    ch("¿Por qué usa efectivo Frau Lenz?", ["Ve mejor cuánto gasta", "No tiene cuenta en el banco", "Colecciona monedas", "Le dan descuentos"], "«besser sehe, was ich ausgebe»"),
    ch("¿Qué insinúa con «Und wem noch?»?", ["Que otros también ven sus datos", "Que la aplicación es cara", "Que Tom gasta mucho", "Que no entiende la aplicación"], "«hinterlässt keine Daten»"),
    tf("Tom prefiere el efectivo.", false, "«Das zeigt dir die App doch auch»"),
  ]),
  "einsamkeit-b2": practice("soledad y encuentros", "Repasar cómo hablar de la soledad con situaciones nuevas.", [
    pcz("Trotz ___ schlechten Wetters kamen viele Gäste.", "A pesar del mal tiempo vinieron muchos invitados.", ["des", "dem", "das", "der"], "des", "«trotz» + genitivo."),
    pcz("Es fällt ihm leicht, neue Leute ___.", "Le resulta fácil conocer gente nueva.", ["kennenzulernen", "kennenlernen", "kennengelernt", "kennt"], "kennenzulernen", "«zu» entre las dos partes del verbo."),
    pcz("Je öfter wir uns treffen, ___ besser verstehen wir uns.", "Cuanto más seguido nos vemos, mejor nos llevamos.", ["desto", "dann", "sonst", "denn"], "desto", "«je … desto …»."),
    qz("¿Cuál es la diferencia entre «allein» y «einsam»?", ["«allein» es un hecho; «einsam», un sentimiento", "«allein» es un sentimiento; «einsam», un hecho", "Son sinónimos exactos", "«einsam» se usa solo para lugares"], "«allein» es un hecho; «einsam», un sentimiento", "Se puede estar «allein» sin sentirse «einsam»."),
    { kind: "build", es: "Los encuentros regulares pueden contrarrestarlo", answer: "Regelmäßige Treffen können dem entgegenwirken", extra: ["kann", "das", "Regelmäßig"] },
    { kind: "write", es: "Decí que se habla demasiado poco de eso abiertamente.", references: ["Darüber wird viel zu selten offen gesprochen", "Darüber wird zu selten offen gesprochen"] },
    { kind: "dictation", de: "Viele fühlen sich trotz zahlreicher Kontakte allein", es: "Muchos se sienten solos a pesar de tener numerosos contactos" },
    { kind: "speak", de: "Es fällt mir schwer, auf andere zuzugehen", es: "Me cuesta acercarme a los demás" },
  ], "Recién llegado", "Una compañera de trabajo y un colega nuevo", [
    ["f", "Eva", "Und, hast du dich schon eingelebt?", "¿Y, ya te adaptaste?"],
    ["m", "Pablo", "Ehrlich gesagt, noch nicht. Es fällt mir schwer, auf andere zuzugehen.", "Sinceramente, todavía no. Me cuesta acercarme a los demás."],
    ["f", "Eva", "Das ging mir am Anfang genauso. Komm doch am Donnerstag mit zum Chor!", "Al principio me pasó lo mismo. ¡Vení el jueves al coro!"],
    ["m", "Pablo", "Ich kann überhaupt nicht singen.", "No sé cantar para nada."],
    ["f", "Eva", "Die Hälfte von uns auch nicht. Es geht um die Leute.", "La mitad de nosotros tampoco. Lo importante es la gente."],
  ], [
    ch("¿Qué le propone Eva?", ["Ir al coro el jueves", "Mudarse", "Cambiar de trabajo", "Hacer un curso de alemán"], "«am Donnerstag mit zum Chor»"),
    ch("¿Qué es lo importante para Eva?", ["La gente", "Cantar bien", "La puntualidad", "El precio"], "«Es geht um die Leute»"),
    tf("A Eva le costó adaptarse al principio.", true, "«Das ging mir am Anfang genauso»"),
  ]),
  "werbung-b2": practice("publicidad", "Repasar el debate sobre la publicidad con situaciones nuevas.", [
    pcz("Man kann das Original kaum ___ der Kopie unterscheiden.", "Apenas se puede distinguir el original de la copia.", ["von", "zwischen", "aus", "mit"], "von", "«unterscheiden von» + dativo."),
    pcz("Ich lasse ___ nicht unter Druck setzen.", "No dejo que me presionen.", ["mich", "mir", "sich", "ich"], "mich", "«sich … lassen» con acusativo."),
    pcz("Das ist ein Problem, ___ wir lösen müssen.", "Es un problema que tenemos que resolver.", ["das", "dass", "die", "der"], "das", "Relativo neutro, con una sola -s."),
    qz("¿Cuál es la forma más diplomática de rechazar una medida?", ["Das würde meiner Meinung nach zu weit gehen.", "Das ist Unsinn.", "Das geht gar nicht.", "Auf keinen Fall!"], "Das würde meiner Meinung nach zu weit gehen.", "«würde» + «meiner Meinung nach» suaviza la crítica."),
    { kind: "build", es: "Los chicos apenas pueden distinguir la publicidad del contenido", answer: "Kinder können Werbung kaum von Inhalten unterscheiden", extra: ["kann", "zwischen", "Inhalte"] },
    { kind: "write", es: "Decí que no te gusta que influyan en vos.", references: ["Ich lasse mich ungern beeinflussen", "Ich lasse mich nicht gern beeinflussen"] },
    { kind: "dictation", de: "Die Anzeigen sind genau auf uns zugeschnitten", es: "Los anuncios están hechos a nuestra medida" },
    { kind: "speak", de: "Bezahlte Beiträge müssen gekennzeichnet werden", es: "Las publicaciones pagas tienen que estar señalizadas" },
  ], "La crema milagrosa", "Dos hermanos miran un video", [
    ["f", "Lea", "Schau mal, sie benutzt diese Creme jeden Tag!", "¡Mirá, usa esta crema todos los días!"],
    ["m", "Max", "Das ist Werbung. Dort unten steht es, ganz klein.", "Es publicidad. Lo dice ahí abajo, muy chiquito."],
    ["f", "Lea", "Stimmt, das hätte ich nie gesehen. Bezahlte Beiträge müssen doch gekennzeichnet werden!", "Es cierto, nunca lo habría visto. ¡Pero las publicaciones pagas tienen que estar señalizadas!"],
    ["m", "Max", "Ist sie ja auch. Nur eben so, dass es keiner merkt.", "Y lo está. Solo que de forma que nadie se dé cuenta."],
  ], [
    ch("¿Dónde figura que es publicidad?", ["Abajo, muy chico", "Al principio, bien grande", "En ningún lado", "En los comentarios"], "«Dort unten steht es, ganz klein»"),
    ch("¿Qué critica Max?", ["Que el aviso casi no se ve", "Que la crema es cara", "Que Lea mira demasiados videos", "Que la crema es mala"], "«so, dass es keiner merkt»"),
    tf("Lea se dio cuenta sola de que era publicidad.", false, "«das hätte ich nie gesehen»"),
  ]),
  "lebensmittel-b2": practice("desperdicio de comida", "Repasar el tema del desperdicio con situaciones nuevas.", [
    pcz("Er kauft neues Brot, ___ noch genug da ist.", "Compra pan nuevo, aunque todavía hay suficiente.", ["obwohl", "weil", "damit", "sodass"], "obwohl", "Aunque."),
    pcz("Wir spenden die Kleidung ___ einen Verein.", "Donamos la ropa a una asociación.", ["an", "bei", "von", "aus"], "an", "«spenden an» + acusativo."),
    pcz("Ein großer Teil ___ Kosten entsteht im Winter.", "Gran parte de los costos se genera en invierno.", ["der", "die", "den", "des"], "der", "Genitivo plural: «der Kosten»."),
    qz("En un paquete de arroz dice «mindestens haltbar bis» con fecha de la semana pasada. ¿Qué conviene hacer?", ["Revisarlo: probablemente siga bueno", "Tirarlo sin mirar", "Devolverlo a la fábrica", "Congelarlo un año"], "Revisarlo: probablemente siga bueno", "Es una fecha orientativa, distinta de «zu verbrauchen bis»."),
    { kind: "build", es: "Los supermercados podrían donar lo que sobra a los bancos de alimentos", answer: "Supermärkte könnten Reste an Tafeln spenden", extra: ["könnte", "von", "gespendet"] },
    { kind: "write", es: "Decí que quien planifica con conciencia tira menos.", references: ["Wer bewusst plant, wirft weniger weg", "Wer bewusst plant, der wirft weniger weg"] },
    { kind: "dictation", de: "Der größte Teil des Abfalls entsteht in Privathaushalten", es: "La mayor parte de los residuos se genera en los hogares" },
    { kind: "speak", de: "Jedes Jahr landen Tonnen von Lebensmitteln im Müll", es: "Todos los años terminan en la basura toneladas de alimentos" },
  ], "Al cierre de la panadería", "Una clienta y un panadero", [
    ["f", "Frau Aydin", "Was passiert eigentlich mit dem Brot, das übrig bleibt?", "¿Qué pasa en realidad con el pan que sobra?"],
    ["m", "Herr Roth", "Einen Teil verkaufe ich am nächsten Tag zum halben Preis. Den Rest holt die Tafel ab.", "Una parte la vendo al día siguiente a mitad de precio. El resto lo retira el banco de alimentos."],
    ["f", "Frau Aydin", "Das finde ich gut. Supermärkte könnten das auch so machen.", "Me parece bien. Los supermercados también podrían hacerlo así."],
    ["m", "Herr Roth", "Manche tun es schon. Aber es kostet Zeit und Personal.", "Algunos ya lo hacen. Pero cuesta tiempo y personal."],
  ], [
    ch("¿Qué hace el panadero al día siguiente?", ["Vende una parte a mitad de precio", "Tira todo", "Regala todo a los clientes", "Hace pan rallado"], "«zum halben Preis»"),
    ch("¿Qué dificultad menciona?", ["Cuesta tiempo y personal", "Está prohibido", "Nadie quiere el pan", "No hay transporte"], "«es kostet Zeit und Personal»"),
    tf("Ningún supermercado dona comida.", false, "«Manche tun es schon»"),
  ]),
};

const L: Record<string, Lesson> = {
  "bargeld-b2": listening("un debate largo sobre el efectivo", "Seguir un debate largo y distinguir los argumentos de cada lado.", "En un debate radial", "Una economista y un comerciante", [
    ["f", "Frau Lenz", "Herr Said, in Ihrem Laden kann man nur bar zahlen. Warum?", "Señor Said, en su negocio solo se puede pagar en efectivo. ¿Por qué?"],
    ["m", "Herr Said", "Weil jede Kartenzahlung mich Gebühren kostet. Bei kleinen Beträgen lohnt sich das nicht.", "Porque cada pago con tarjeta me cuesta comisiones. En montos chicos no vale la pena."],
    ["f", "Frau Lenz", "Aber immer mehr Menschen bezahlen kontaktlos. Verlieren Sie da keine Kunden?", "Pero cada vez más gente paga sin contacto. ¿No pierde clientes así?"],
    ["m", "Herr Said", "Ein paar, vor allem junge. Viele ältere Menschen sind dagegen auf Bargeld angewiesen.", "Algunos, sobre todo jóvenes. En cambio, muchas personas mayores dependen del efectivo."],
    ["f", "Frau Lenz", "Bargeld kostet allerdings auch: Man muss es zählen, lagern und zur Bank bringen.", "Aunque el efectivo también cuesta: hay que contarlo, guardarlo y llevarlo al banco."],
    ["m", "Herr Said", "Das stimmt. Dafür funktioniert es immer. Bei einem Stromausfall nützt die Karte nichts.", "Es cierto. A cambio, funciona siempre. En un corte de luz, la tarjeta no sirve de nada."],
    ["f", "Frau Lenz", "Wie oft hatten Sie denn schon einen Stromausfall?", "¿Y cuántas veces tuvo ya un corte de luz?"],
    ["m", "Herr Said", "Einmal in zehn Jahren, zugegeben. Aber es geht mir auch ums Prinzip: Bargeld schützt die Privatsphäre.", "Una vez en diez años, lo admito. Pero para mí también es una cuestión de principios: el efectivo protege la privacidad."],
    ["f", "Frau Lenz", "Da haben Sie einen Punkt. Eine völlige Abschaffung halte ich ebenfalls für falsch.", "Ahí tiene un punto. A mí también me parece un error una eliminación total."],
    ["m", "Herr Said", "Dann sind wir uns ja fast einig.", "Entonces estamos casi de acuerdo."],
    ["f", "Frau Lenz", "Fast. Ich wünsche mir, dass der Kunde selbst wählen kann. Auch bei Ihnen.", "Casi. Yo quisiera que el cliente pudiera elegir. También en su negocio."],
    ["m", "Herr Said", "Ich denke darüber nach. Vielleicht ab zwanzig Euro.", "Lo voy a pensar. Quizás a partir de veinte euros."],
  ], [
    ch("¿Por qué Herr Said no acepta tarjeta?", ["Por las comisiones", "Porque no tiene internet", "Porque desconfía de los clientes", "Porque está prohibido"], "«jede Kartenzahlung mich Gebühren kostet»"),
    ch("¿Qué costo del efectivo menciona Frau Lenz?", ["Contarlo, guardarlo y llevarlo al banco", "Imprimirlo", "Asegurarlo", "Cambiarlo por otra moneda"], "«zählen, lagern und zur Bank bringen»"),
    ch("¿Cuántos cortes de luz tuvo Herr Said?", ["Uno en diez años", "Diez en un año", "Ninguno", "Uno por año"], "«Einmal in zehn Jahren»"),
    ch("¿Qué podría cambiar en el negocio?", ["Aceptar tarjeta a partir de veinte euros", "Dejar de aceptar efectivo", "Subir los precios", "Cerrar los domingos"], "«Vielleicht ab zwanzig Euro»"),
    tf("Frau Lenz quiere eliminar el efectivo por completo.", false, "«halte ich ebenfalls für falsch»"),
    tf("Herr Said admite que pierde algunos clientes.", true, "«Ein paar, vor allem junge»"),
  ]),
  "einsamkeit-b2": listening("una entrevista larga sobre la soledad", "Seguir una entrevista larga sobre un proyecto barrial.", "En la radio local", "Un periodista y la fundadora de un proyecto", [
    ["m", "Herr Neumann", "Frau Beck, Sie haben den Nachbarschaftstisch gegründet. Wie kam es dazu?", "Señora Beck, usted fundó la mesa del barrio. ¿Cómo surgió?"],
    ["f", "Frau Beck", "Ich war neu in der Stadt und kannte niemanden. Es fällt mir schwer, auf andere zuzugehen.", "Era nueva en la ciudad y no conocía a nadie. Me cuesta acercarme a los demás."],
    ["m", "Herr Neumann", "Und trotzdem haben Sie sich mit einem Tisch auf die Straße gesetzt?", "¿Y aun así se sentó con una mesa en la calle?"],
    ["f", "Frau Beck", "Gerade deshalb! So konnten die anderen auf mich zugehen.", "¡Justamente por eso! Así los demás podían acercarse a mí."],
    ["m", "Herr Neumann", "Wer kommt denn zu Ihnen?", "¿Y quiénes van?"],
    ["f", "Frau Beck", "Alle möglichen Leute. Einsamkeit betrifft nicht nur ältere Menschen. Viele Studenten sind dabei.", "Toda clase de gente. La soledad no afecta solo a las personas mayores. Hay muchos estudiantes."],
    ["m", "Herr Neumann", "Obwohl die doch ständig online sind.", "Aunque están conectados todo el tiempo."],
    ["f", "Frau Beck", "Eben. Viele fühlen sich trotz zahlreicher Kontakte allein. Eine Nachricht ersetzt kein Gespräch.", "Precisamente. Muchos se sienten solos a pesar de tener numerosos contactos. Un mensaje no reemplaza una conversación."],
    ["m", "Herr Neumann", "Sprechen die Gäste offen über das Thema?", "¿Los visitantes hablan abiertamente del tema?"],
    ["f", "Frau Beck", "Selten. Meistens reden wir über Kuchen und Fußball. Das genügt völlig.", "Pocas veces. Casi siempre hablamos de tortas y de fútbol. Con eso alcanza de sobra."],
    ["m", "Herr Neumann", "Was planen Sie für den Winter?", "¿Qué planea para el invierno?"],
    ["f", "Frau Beck", "Die Schule gibt uns einen Raum. Regelmäßige Treffen können der Einsamkeit nur entgegenwirken, wenn sie nicht ausfallen.", "La escuela nos da un salón. Los encuentros regulares solo pueden contrarrestar la soledad si no se suspenden."],
  ], [
    ch("¿Por qué puso la mesa en la calle?", ["Para que los demás se acercaran a ella", "Para vender café", "Para juntar firmas", "Porque no tenía lugar en casa"], "«So konnten die anderen auf mich zugehen»"),
    ch("¿Qué opina de los mensajes?", ["No reemplazan una conversación", "Son mejores que hablar", "Son peligrosos", "Resuelven la soledad"], "«Eine Nachricht ersetzt kein Gespräch»"),
    ch("¿De qué se habla en general en la mesa?", ["De tortas y de fútbol", "De la soledad", "De política", "Del trabajo"], "«über Kuchen und Fußball»"),
    ch("¿Dónde se reunirán en invierno?", ["En la escuela", "En la calle", "En un café", "En lo de Frau Beck"], "«Die Schule gibt uns einen Raum»"),
    tf("Van muchos estudiantes.", true, "«Viele Studenten sind dabei»"),
    tf("A Frau Beck siempre le resultó fácil hacer contacto.", false, "«Es fällt mir schwer»"),
  ]),
  "werbung-b2": listening("una discusión larga sobre publicidad infantil", "Seguir una discusión larga sobre los límites de la publicidad.", "En una reunión escolar", "Una docente y un publicista", [
    ["f", "Frau Beck", "Schön, dass Sie da sind, Herr Said. Sie arbeiten ja in der Werbung.", "Qué bueno que haya venido, señor Said. Usted trabaja en publicidad."],
    ["m", "Herr Said", "Seit zwölf Jahren. Ich bin heute aber auch als Vater hier.", "Desde hace doce años. Pero hoy también estoy acá como padre."],
    ["f", "Frau Beck", "Meine Schüler reden nur noch von einem Getränk, das ein Star empfiehlt.", "Mis alumnos no hablan más que de una bebida que recomienda una estrella."],
    ["m", "Herr Said", "Das kenne ich von zu Hause. Werbung weckt Bedürfnisse, die wir vorher nicht hatten.", "Lo conozco de casa. La publicidad despierta necesidades que antes no teníamos."],
    ["f", "Frau Beck", "Das sagen ausgerechnet Sie?", "¿Y justo usted lo dice?"],
    ["m", "Herr Said", "Ich sehe eben beide Seiten. Kinder können Werbung kaum von Inhalten unterscheiden.", "Es que veo los dos lados. Los chicos apenas pueden distinguir la publicidad del contenido."],
    ["f", "Frau Beck", "Wären Sie dann für ein Verbot?", "¿Entonces estaría a favor de una prohibición?"],
    ["m", "Herr Said", "Nein, ein Verbot würde meiner Meinung nach zu weit gehen. Aber für Kinder unter zwölf sollte es strengere Regeln geben.", "No, en mi opinión una prohibición sería excesiva. Pero para menores de doce años debería haber reglas más estrictas."],
    ["f", "Frau Beck", "Und was können wir in der Schule tun?", "¿Y qué podemos hacer en la escuela?"],
    ["m", "Herr Said", "Lassen Sie die Kinder selbst eine Anzeige machen. Dann verstehen sie die Tricks.", "Haga que los chicos armen ellos mismos un anuncio. Así entienden los trucos."],
    ["f", "Frau Beck", "Das ist eine tolle Idee. Würden Sie uns dabei helfen?", "Es una idea genial. ¿Nos ayudaría con eso?"],
    ["m", "Herr Said", "Gern. Freitags habe ich ab Mittag Zeit.", "Con gusto. Los viernes tengo tiempo a partir del mediodía."],
  ], [
    ch("¿De qué hablan los alumnos?", ["De una bebida", "De unas zapatillas", "De un videojuego", "De una película"], "«von einem Getränk, das ein Star empfiehlt»"),
    ch("¿Qué quiere Herr Said para los menores de doce?", ["Reglas más estrictas", "Una prohibición total", "Más anuncios educativos", "Nada en especial"], "«für Kinder unter zwölf sollte es strengere Regeln geben»"),
    ch("¿Qué propone para la escuela?", ["Que los chicos armen un anuncio", "Prohibir los celulares", "Invitar a la estrella", "Hacer un examen"], "«selbst eine Anzeige machen»"),
    ch("¿Cuándo tiene tiempo Herr Said?", ["Los viernes desde el mediodía", "Los lunes a la mañana", "Los fines de semana", "Los jueves a la tarde"], "«Freitags … ab Mittag»"),
    tf("Herr Said va solo como publicista.", false, "«auch als Vater hier»"),
    tf("Acepta ayudar a la escuela.", true, "«Gern»"),
  ]),
  "lebensmittel-b2": listening("una charla larga sobre el desperdicio", "Seguir una conversación larga con una voluntaria de un banco de alimentos.", "En un banco de alimentos", "Un periodista y una voluntaria", [
    ["m", "Herr Neumann", "Frau Aydin, was bekommen Sie hier jeden Tag geliefert?", "Señora Aydin, ¿qué les entregan acá todos los días?"],
    ["f", "Frau Aydin", "Vor allem Obst, Gemüse und Brot. Heute waren es etwa vierhundert Kilo.", "Sobre todo fruta, verdura y pan. Hoy fueron unos cuatrocientos kilos."],
    ["m", "Herr Neumann", "Und das hätte man sonst alles weggeworfen?", "¿Y si no, todo eso se habría tirado?"],
    ["f", "Frau Aydin", "Ja. Jedes Jahr landen Tonnen von Lebensmitteln im Müll, nur weil sie nicht perfekt aussehen.", "Sí. Todos los años terminan en la basura toneladas de alimentos, solo porque no se ven perfectos."],
    ["m", "Herr Neumann", "Dieser Joghurt hier ist aber abgelaufen.", "Pero este yogur está vencido."],
    ["f", "Frau Aydin", "Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum. Wir prüfen jede Packung einzeln.", "La fecha de consumo preferente no es una fecha de vencimiento. Revisamos cada envase uno por uno."],
    ["m", "Herr Neumann", "Und Fleisch?", "¿Y la carne?"],
    ["f", "Frau Aydin", "Da sind wir streng. Fleisch nehmen wir nur gekühlt und vor dem Ablaufdatum.", "Ahí somos estrictos. La carne la aceptamos solo refrigerada y antes de la fecha de vencimiento."],
    ["m", "Herr Neumann", "Sind also die Supermärkte schuld?", "¿Entonces la culpa es de los supermercados?"],
    ["f", "Frau Aydin", "Nicht nur. Der größte Teil des Abfalls entsteht in Privathaushalten, also bei uns allen.", "No solo. La mayor parte de los residuos se genera en los hogares, o sea, en lo de todos nosotros."],
    ["m", "Herr Neumann", "Was raten Sie unseren Hörern?", "¿Qué les aconseja a nuestros oyentes?"],
    ["f", "Frau Aydin", "Nie hungrig einkaufen! Und wer bewusst plant, wirft weniger weg.", "¡Nunca comprar con hambre! Y quien planifica con conciencia tira menos."],
  ], [
    ch("¿Cuánto recibieron hoy?", ["Unos 400 kilos", "Unos 40 kilos", "Unas 4 toneladas", "Unos 140 kilos"], "«etwa vierhundert Kilo»"),
    ch("¿Por qué se tiran muchos alimentos?", ["Porque no se ven perfectos", "Porque son caros", "Porque saben mal", "Porque son importados"], "«nur weil sie nicht perfekt aussehen»"),
    ch("¿Con qué producto son más estrictos?", ["Con la carne", "Con el yogur", "Con el pan", "Con la fruta"], "«Fleisch nehmen wir nur gekühlt»"),
    ch("¿Qué consejo da Frau Aydin?", ["No comprar con hambre", "Comprar solo orgánico", "Comprar una vez al mes", "No comprar yogur"], "«Nie hungrig einkaufen»"),
    tf("Revisan los envases uno por uno.", true, "«Wir prüfen jede Packung einzeln»"),
    tf("Según ella, la culpa es solo de los supermercados.", false, "«Nicht nur»"),
  ]),
};

const T: Record<string, Lesson> = {
  "bargeld-b2": thema("palabras del dinero cotidiano", "🪙", "Sumar palabras sobre medios de pago.", ["Estas palabras aparecen en la caja y en debates sobre medios de pago."], ["Medios de pago."], [
    w("das Kleingeld", "el cambio (monedas)", "🪙", "Haben Sie vielleicht etwas Kleingeld?", "¿Tiene quizás algo de cambio?"),
    w("der Geldschein", "el billete", "💶", "Der Geldschein ist leider gefälscht.", "Lamentablemente el billete es falso."),
    w("die Zahlungsart", "la forma de pago", "💳", "Die Zahlungsart wählt der Kunde selbst.", "La forma de pago la elige el propio cliente."),
  ], [
    cz("Haben Sie vielleicht etwas ___?", "¿Tiene quizás algo de cambio?", ["Kleingeld", "Falschgeld", "Trinkgeld", "Taschengeld"], "Kleingeld", "Monedas sueltas."),
    cz("Die ___ wählt der Kunde selbst.", "La forma de pago la elige el propio cliente.", ["Zahlungsart", "Rechnung", "Gebühr", "Währung"], "Zahlungsart", "Efectivo, tarjeta, transferencia…"),
    { kind: "build", es: "Lamentablemente el billete es falso", answer: "Der Geldschein ist leider gefälscht", extra: ["Das", "sind", "echt"] },
    { kind: "write", es: "Preguntale a alguien (de usted) si tiene algo de cambio.", references: ["Haben Sie vielleicht etwas Kleingeld", "Haben Sie etwas Kleingeld"] },
    { kind: "dictation", de: "Die Zahlungsart wählt der Kunde selbst", es: "La forma de pago la elige el propio cliente" },
  ], "En el kiosco", "Un cliente y una vendedora", [
    ["m", "Tom", "Ich habe leider nur einen großen Geldschein.", "Lamentablemente solo tengo un billete grande."],
    ["f", "Frau Beck", "Oh je. Haben Sie vielleicht etwas Kleingeld?", "Ay. ¿Tiene quizás algo de cambio?"],
    ["m", "Tom", "Nein. Kann ich auch mit Karte zahlen?", "No. ¿Puedo pagar también con tarjeta?"],
    ["f", "Frau Beck", "Na klar, die Zahlungsart wählt der Kunde selbst.", "Claro que sí, la forma de pago la elige el propio cliente."],
  ], [
    ch("¿Qué tiene Tom?", ["Solo un billete grande", "Muchas monedas", "Un cheque", "Ninguna forma de pagar"], "«nur einen großen Geldschein»"),
    ch("¿Cómo va a pagar probablemente?", ["Con tarjeta", "Con monedas", "Mañana", "Con el billete"], "«Kann ich auch mit Karte zahlen?»"),
    tf("En el kiosco no aceptan tarjeta.", false, "«Na klar»"),
  ]),
  "einsamkeit-b2": thema("palabras de vínculos", "🫂", "Sumar palabras sobre vínculos y soledad.", ["Estas palabras aparecen en artículos sobre la vida en común."], ["Vínculos."], [
    w("der Freundeskreis", "el grupo de amigos", "👫", "Mein Freundeskreis ist klein, aber stabil.", "Mi grupo de amigos es chico, pero estable."),
    w("die Isolation", "el aislamiento", "🏝️", "Lange Isolation kann krank machen.", "Un aislamiento largo puede enfermar."),
    w("die Geborgenheit", "la sensación de contención", "🏡", "Familie bedeutet für mich Geborgenheit.", "Para mí, la familia significa contención."),
  ], [
    cz("Mein ___ ist klein, aber stabil.", "Mi grupo de amigos es chico, pero estable.", ["Freundeskreis", "Arbeitsplatz", "Haushalt", "Wohnort"], "Freundeskreis", "«Freunde» + «Kreis» (círculo)."),
    cz("Familie bedeutet für mich ___.", "Para mí, la familia significa contención.", ["Geborgenheit", "Isolation", "Vergangenheit", "Gelegenheit"], "Geborgenheit", "Sentirse protegido."),
    { kind: "build", es: "Un aislamiento largo puede enfermar", answer: "Lange Isolation kann krank machen", extra: ["Langer", "können", "gesund"] },
    { kind: "write", es: "Decí que tu grupo de amigos es chico, pero estable.", references: ["Mein Freundeskreis ist klein, aber stabil", "Mein Freundeskreis ist zwar klein, aber stabil"] },
    { kind: "dictation", de: "Familie bedeutet für mich Geborgenheit", es: "Para mí, la familia significa contención" },
  ], "Una caminata", "Dos amigos conversan", [
    ["f", "Eva", "Hast du hier viele Freunde gefunden?", "¿Hiciste muchos amigos acá?"],
    ["m", "Jan", "Mein Freundeskreis ist klein, aber stabil. Das reicht mir.", "Mi grupo de amigos es chico, pero estable. Con eso me alcanza."],
    ["f", "Eva", "Mir auch. Aber Familie bedeutet für mich Geborgenheit, und die fehlt mir manchmal.", "A mí también. Pero para mí la familia significa contención, y a veces me falta."],
    ["m", "Jan", "Dann komm am Sonntag zu uns zum Essen!", "¡Entonces vení el domingo a comer a casa!"],
  ], [
    ch("¿Cómo es el grupo de amigos de Jan?", ["Chico, pero estable", "Muy grande", "Inexistente", "Siempre distinto"], "«klein, aber stabil»"),
    ch("¿Qué le falta a veces a Eva?", ["La contención de la familia", "Tiempo libre", "Trabajo", "Dinero"], "«die fehlt mir manchmal»"),
    tf("Jan invita a Eva a comer.", true, "«am Sonntag zu uns zum Essen»"),
  ]),
  "werbung-b2": thema("palabras de la publicidad", "📢", "Sumar palabras del mundo publicitario.", ["Estas palabras aparecen cuando se analiza la publicidad."], ["Publicidad."], [
    w("der Werbespot", "el aviso (de tele o radio)", "📺", "Der Werbespot dauert nur zwanzig Sekunden.", "El aviso dura solo veinte segundos."),
    w("die Schleichwerbung", "la publicidad encubierta", "🕵️", "Schleichwerbung ist in Deutschland verboten.", "La publicidad encubierta está prohibida en Alemania."),
    w("der Werbespruch", "el eslogan", "💬", "Der Werbespruch bleibt sofort im Kopf.", "El eslogan se queda enseguida en la cabeza."),
  ], [
    cz("Der ___ dauert nur zwanzig Sekunden.", "El aviso dura solo veinte segundos.", ["Werbespot", "Spielfilm", "Werbespruch", "Vortrag"], "Werbespot", "Aviso en tele o radio."),
    cz("___ ist in Deutschland verboten.", "La publicidad encubierta está prohibida en Alemania.", ["Schleichwerbung", "Zeitungswerbung", "Musik", "Radiowerbung"], "Schleichwerbung", "«schleichen» = moverse a escondidas."),
    { kind: "build", es: "El eslogan se queda enseguida en la cabeza", answer: "Der Werbespruch bleibt sofort im Kopf", extra: ["Die", "bleiben", "am"] },
    { kind: "write", es: "Decí que la publicidad encubierta está prohibida en Alemania.", references: ["Schleichwerbung ist in Deutschland verboten", "In Deutschland ist Schleichwerbung verboten"] },
    { kind: "dictation", de: "Der Werbespruch bleibt sofort im Kopf", es: "El eslogan se queda enseguida en la cabeza" },
  ], "En la agencia", "Dos colegas evalúan una campaña", [
    ["f", "Frau Lenz", "Der Werbespruch bleibt sofort im Kopf. Sehr gut!", "El eslogan se queda enseguida en la cabeza. ¡Muy bien!"],
    ["m", "Herr Roth", "Danke. Der Werbespot dauert nur zwanzig Sekunden. Und im Video trägt der Star unsere Uhr.", "Gracias. El aviso dura solo veinte segundos. Y en el video la estrella lleva nuestro reloj."],
    ["f", "Frau Lenz", "Steht dort, dass wir ihn bezahlen? Schleichwerbung ist in Deutschland verboten.", "¿Dice ahí que le pagamos? La publicidad encubierta está prohibida en Alemania."],
    ["m", "Herr Roth", "Stimmt, das muss noch rein.", "Cierto, falta agregar eso."],
  ], [
    ch("¿Qué elogia Frau Lenz?", ["El eslogan", "El reloj", "La música", "El precio"], "«bleibt sofort im Kopf»"),
    ch("¿Qué falta agregar?", ["Que la aparición es paga", "El precio del reloj", "Otra estrella", "Más segundos"], "«Steht dort, dass wir ihn bezahlen?»"),
    tf("El aviso dura dos minutos.", false, "«nur zwanzig Sekunden»"),
  ]),
  "lebensmittel-b2": thema("palabras de la despensa", "🥫", "Sumar palabras sobre guardar y aprovechar comida.", ["Estas palabras aparecen cuando organizás la comida en casa."], ["Despensa."], [
    w("der Vorrat", "la reserva, la provisión", "🥫", "Unser Vorrat an Nudeln reicht für Monate.", "Nuestra reserva de fideos alcanza para meses."),
    w("die Haltbarkeit", "la duración (de un alimento)", "⏳", "Kälte verlängert die Haltbarkeit.", "El frío prolonga la duración."),
    w("die Portion", "la porción", "🍽️", "Eine kleine Portion reicht mir völlig.", "Una porción chica me alcanza de sobra."),
  ], [
    cz("Kälte verlängert die ___.", "El frío prolonga la duración.", ["Haltbarkeit", "Portion", "Mahlzeit", "Einkaufsliste"], "Haltbarkeit", "Cuánto tiempo se conserva."),
    cz("Unser ___ an Nudeln reicht für Monate.", "Nuestra reserva de fideos alcanza para meses.", ["Vorrat", "Vorteil", "Vorschlag", "Vortrag"], "Vorrat", "Lo que uno guarda para después."),
    { kind: "build", es: "Una porción chica me alcanza de sobra", answer: "Eine kleine Portion reicht mir völlig", extra: ["Ein", "mich", "reichen"] },
    { kind: "write", es: "Decí que el frío prolonga la duración.", references: ["Kälte verlängert die Haltbarkeit", "Die Kälte verlängert die Haltbarkeit"] },
    { kind: "dictation", de: "Unser Vorrat an Nudeln reicht für Monate", es: "Nuestra reserva de fideos alcanza para meses" },
  ], "Antes de ir al súper", "Una pareja revisa la despensa", [
    ["m", "Jan", "Soll ich Nudeln kaufen?", "¿Compro fideos?"],
    ["f", "Lea", "Bloß nicht! Unser Vorrat an Nudeln reicht für Monate.", "¡Ni se te ocurra! Nuestra reserva de fideos alcanza para meses."],
    ["m", "Jan", "Und das Brot? Es wird hart.", "¿Y el pan? Se está poniendo duro."],
    ["f", "Lea", "Leg es in den Gefrierschrank. Kälte verlängert die Haltbarkeit.", "Ponelo en el freezer. El frío prolonga la duración."],
  ], [
    ch("¿Por qué no hay que comprar fideos?", ["Tienen para meses", "Son caros", "No les gustan", "El súper está cerrado"], "«reicht für Monate»"),
    ch("¿Qué hacen con el pan?", ["Lo ponen en el freezer", "Lo tiran", "Lo regalan", "Lo tuestan"], "«Leg es in den Gefrierschrank»"),
    tf("El pan está recién hecho.", false, "«Es wird hart»"),
  ]),
};

const F = {
  "bargeld-b2": { prompt: "Escribí tu postura sobre eliminar el efectivo: ventajas de pagar con tarjeta, riesgos, a quiénes perjudicaría y qué solución propondrías.", focus: ["Immer mehr Menschen bezahlen kontaktlos / Bargeld schützt die Privatsphäre", "Viele ältere Menschen sind auf Bargeld angewiesen / Bei einem Stromausfall nützt die Karte nichts", "Ich halte … für … / Beide Wege sollten möglich bleiben"], minSentences: 7 },
  "einsamkeit-b2": { prompt: "Escribí un artículo corto sobre la soledad en las ciudades: a quiénes afecta, por qué se habla poco y qué ideas podrían ayudar en tu barrio.", focus: ["Einsamkeit betrifft nicht nur … / trotz + genitivo", "Je …, desto … / Darüber wird viel zu selten offen gesprochen", "Regelmäßige Treffen können dem entgegenwirken / Es fällt vielen schwer, … zu …"], minSentences: 7 },
  "werbung-b2": { prompt: "Escribí un comentario sobre la publicidad dirigida a chicos: cómo funciona, qué riesgos ves y qué reglas te parecen razonables.", focus: ["Werbung weckt Bedürfnisse, die … / Die Anzeigen sind auf … zugeschnitten", "Kinder können Werbung kaum von Inhalten unterscheiden", "Bezahlte Beiträge müssen gekennzeichnet werden / Ein Verbot würde … zu weit gehen"], minSentences: 7 },
  "lebensmittel-b2": { prompt: "Escribí tu opinión sobre el desperdicio de comida: causas, quién tiene la responsabilidad, qué hacés vos y qué debería cambiar.", focus: ["Jedes Jahr landen … im Müll / Der größte Teil des Abfalls entsteht …", "Vieles ist noch genießbar, obwohl … / Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum", "Supermärkte könnten … / Wer bewusst plant, wirft weniger weg"], minSentences: 7 },
};

export const PACK_LEBEN_40: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
