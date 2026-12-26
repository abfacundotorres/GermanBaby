// Cultura y actualidad de Alemania (B2): historia desde 1945, sostenibilidad, mundo laboral, medios y desinformación, política y Europa.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Historia
  unit("geschichte-de", "Historia de Alemania desde 1945", "🧱", "B2", "División, Muro, 1989 y cómo se recuerda: el vocabulario que necesitás para leer y hablar de la historia reciente.", [
    lesson("b2-gs-teilung", "Dos estados, un muro", "Hablar de la división de Alemania entre 1945 y 1989.", "🧱", [
      v("die Besatzungszone", "la zona de ocupación", "🗺️", "Nach 1945 war Deutschland in vier Besatzungszonen geteilt.", "Después de 1945 Alemania estaba dividida en cuatro zonas de ocupación."),
      v("der Eiserne Vorhang", "el Telón de Acero", "🎭", "Der Eiserne Vorhang trennte Ost und West in Europa.", "El Telón de Acero separaba este y oeste en Europa."),
      v("die DDR", "la RDA (Alemania oriental)", "🇩🇪", "Die DDR bestand von 1949 bis 1990.", "La RDA existió de 1949 a 1990.", "Abreviatura de «Deutsche Demokratische Republik»."),
      v("der Ostblock", "el bloque del Este", "🧭", "Die DDR gehörte zum Ostblock.", "La RDA pertenecía al bloque del Este."),
      v("der Mauerbau", "la construcción del Muro", "🧱", "Der Mauerbau begann im August 1961.", "La construcción del Muro empezó en agosto de 1961."),
      v("der Grenzübergang", "el paso fronterizo", "🛂", "Der Grenzübergang Checkpoint Charlie ist heute ein Museum.", "El paso fronterizo Checkpoint Charlie es hoy un museo."),
    ], [
      cz("Nach 1945 wurde Deutschland in vier ___ geteilt.", "Después de 1945 Alemania fue dividida en cuatro zonas de ocupación.", ["Besatzungszonen", "Bundesländer", "Gemeinden", "Kantone"], "Besatzungszonen", "«Besatzungszone»."),
      cz("Der ___ trennte Europa in Ost und West.", "El Telón de Acero separaba Europa en este y oeste.", ["Eiserne Vorhang", "Grenzübergang", "Ostblock", "Mauerbau"], "Eiserne Vorhang", "Metáfora de la división durante la Guerra Fría."),
      cz("Der ___ begann 1961 mitten in Berlin.", "La construcción del Muro empezó en 1961 en medio de Berlín.", ["Mauerbau", "Mauerfall", "Grenzübergang", "Eiserne Vorhang"], "Mauerbau", "1961: se construye el Muro."),
      cz("Am ___ konnte man nur mit Papieren die Grenze überqueren.", "En el paso fronterizo solo se podía cruzar la frontera con papeles.", ["Grenzübergang", "Mauerbau", "Eisernen Vorhang", "Ostblock"], "Grenzübergang", "«Grenzübergang» = paso fronterizo."),
      { kind: "build", es: "La RDA existió hasta 1990", answer: "Die DDR bestand bis 1990", extra: ["Mauerbau", "war", "Ostblock"] },
      { kind: "write", es: "Decí que el Muro se empezó a construir en 1961.", references: ["Der Mauerbau begann 1961", "Der Mauerbau begann im Jahr 1961", "1961 begann der Mauerbau"] },
      { kind: "dictation", de: "Die DDR gehörte zum Ostblock", es: "La RDA pertenecía al bloque del Este" },
      { kind: "speak", de: "Der Eiserne Vorhang trennte Ost und West", es: "El Telón de Acero separaba este y oeste" },
    ], "En un museo de Berlín", "Dos visitantes miran una exposición", [
      ["f", "Frau Lenz", "Nach 1945 gab es vier Besatzungszonen. Später entstanden zwei Staaten.", "Después de 1945 había cuatro zonas de ocupación. Más tarde surgieron dos estados."],
      ["m", "Herr Brandt", "Genau. Der Mauerbau im Jahr 1961 hat die Stadt in zwei Teile geteilt.", "Exacto. La construcción del Muro en 1961 dividió la ciudad en dos partes."],
      ["f", "Frau Lenz", "Und am Grenzübergang wurden alle kontrolliert.", "Y en el paso fronterizo controlaban a todos."],
      ["m", "Herr Brandt", "Der Eiserne Vorhang war wirklich eine Grenze durch Europa.", "El Telón de Acero era realmente una frontera a través de Europa."],
    ], [
      ch("¿Cuántas zonas de ocupación había después de 1945?", ["Cuatro", "Dos", "Tres", "Seis"], "«vier Besatzungszonen»"),
      ch("¿En qué año empezó la construcción del Muro?", ["1961", "1945", "1989", "1949"], "«im Jahr 1961»"),
      tf("En el paso fronterizo no se controlaba a nadie.", false, "«wurden alle kontrolliert»"),
    ], ["Para hablar de historia hacen falta fechas y términos precisos: son los que más aparecen en textos y exámenes."], []),

    lesson("b2-gs-wende", "1989: la caída del Muro", "Contar los hechos de 1989 y 1990.", "🔔", [
      v("der Mauerfall", "la caída del Muro", "🔔", "Der Mauerfall war am 9. November 1989.", "La caída del Muro fue el 9 de noviembre de 1989."),
      v("die Wende", "el giro / la transición", "🔄", "Die Wende veränderte das Leben im Osten.", "El giro cambió la vida en el Este.", "En alemán «die Wende» nombra el cambio político de 1989/90."),
      v("die Montagsdemonstration", "la manifestación de los lunes", "🕯️", "Die Montagsdemonstrationen begannen in Leipzig.", "Las manifestaciones de los lunes empezaron en Leipzig."),
      v("die Friedliche Revolution", "la Revolución Pacífica", "🕊️", "Die Friedliche Revolution kam ohne Gewalt aus.", "La Revolución Pacífica se desarrolló sin violencia."),
      v("die Bundesrepublik", "la República Federal", "🏛️", "Seit 1990 ist die Bundesrepublik wieder ein Land.", "Desde 1990 la República Federal es de nuevo un solo país."),
    ], [
      cz("Der ___ am 9. November 1989 überraschte die ganze Welt.", "La caída del Muro el 9 de noviembre de 1989 sorprendió al mundo entero.", ["Mauerfall", "Mauerbau", "Grenzübergang", "Ostblock"], "Mauerfall", "9.11.1989."),
      cz("Die ___ fanden jeden Montag in Leipzig statt.", "Las manifestaciones se realizaban cada lunes en Leipzig.", ["Montagsdemonstrationen", "Besatzungszonen", "Grenzübergänge", "Gedenkstätten"], "Montagsdemonstrationen", "Origen de la Revolución Pacífica."),
      cz("Die ___ war eine Revolution ohne Gewalt.", "La Revolución Pacífica fue una revolución sin violencia.", ["Friedliche Revolution", "Besatzungszone", "Mauerbau", "Wende"], "Friedliche Revolution", "Nombre de 1989."),
      cz("Seit 1990 gibt es wieder eine ___ für alle Deutschen.", "Desde 1990 vuelve a haber una república federal para todos los alemanes.", ["Bundesrepublik", "Besatzungszone", "Wende", "DDR"], "Bundesrepublik", "Alemania unificada."),
      { kind: "build", es: "La caída del Muro fue en noviembre de 1989", answer: "Der Mauerfall war im November 1989", extra: ["Mauerbau", "ist", "Oktober"] },
      { kind: "write", es: "Decí que la Revolución Pacífica no usó violencia.", references: ["Die Friedliche Revolution kam ohne Gewalt aus", "Die Friedliche Revolution war gewaltfrei", "Die Friedliche Revolution verlief ohne Gewalt"] },
      { kind: "dictation", de: "Die Wende veränderte das Leben im Osten", es: "El giro cambió la vida en el Este" },
      { kind: "speak", de: "Der Mauerfall war am neunten November neunzehnhundertneunundachtzig", es: "La caída del Muro fue el nueve de noviembre de mil novecientos ochenta y nueve" },
    ], "Una abuela cuenta", "Una abuela cuenta lo que vivió en 1989", [
      ["f", "Frau Roth", "Im Herbst 1989 gingen wir jeden Montag zur Demonstration.", "En el otoño de 1989 íbamos todos los lunes a la manifestación."],
      ["m", "Herr Hahn", "Hatten Sie Angst? Es war doch gefährlich.", "¿Tenía miedo? Era peligroso."],
      ["f", "Frau Roth", "Ja, aber die Revolution blieb friedlich. Dann fiel die Mauer.", "Sí, pero la revolución siguió siendo pacífica. Después cayó el Muro."],
      ["m", "Herr Hahn", "Und die Wende hat Ihr Leben stark verändert?", "¿Y el giro cambió mucho su vida?"],
      ["f", "Frau Roth", "Sehr. Wir mussten alles neu lernen.", "Mucho. Tuvimos que aprender todo de nuevo."],
    ], [
      ch("¿Cuándo iban a la manifestación?", ["Los lunes", "Los domingos", "Los viernes", "Los sábados"], "«jeden Montag»"),
      ch("¿Cómo fue la revolución?", ["Pacífica", "Violenta", "Corta", "Silenciosa"], "«friedlich»"),
      tf("La vida de Frau Roth casi no cambió.", false, "«Sehr»"),
    ], ["La palabra «Wende» tiene un significado histórico: designa el cambio de 1989/90 en el Este."], []),

    lesson("b2-gs-erinnern", "Recordar y convivir", "Hablar de cómo la sociedad alemana recuerda su pasado.", "🕯️", [
      v("die Erinnerungskultur", "la cultura de la memoria", "🕯️", "Die Erinnerungskultur ist in Deutschland sehr wichtig.", "La cultura de la memoria es muy importante en Alemania."),
      v("die Gedenkstätte", "el sitio de memoria", "🏛️", "In der Gedenkstätte lernen Schüler über die Geschichte.", "En el sitio de memoria los alumnos aprenden sobre la historia."),
      v("das Denkmal", "el monumento", "🗿", "Das Denkmal erinnert an die Opfer.", "El monumento recuerda a las víctimas."),
      v("der Gastarbeiter", "el trabajador invitado", "🧑‍🏭", "Viele Gastarbeiter kamen in den sechziger Jahren nach Deutschland.", "Muchos trabajadores invitados llegaron a Alemania en los años sesenta.", "Plural: die Gastarbeiter (sin cambio)."),
      v("das Wirtschaftswunder", "el milagro económico", "📈", "Das Wirtschaftswunder brachte Wohlstand in den Westen.", "El milagro económico trajo bienestar al Oeste."),
    ], [
      cz("In der ___ besuchen viele Schulklassen Ausstellungen.", "En el sitio de memoria muchas clases visitan exposiciones.", ["Gedenkstätte", "Besatzungszone", "Bundesrepublik", "Wende"], "Gedenkstätte", "«Gedenkstätte»."),
      cz("Das ___ steht mitten in der Stadt und erinnert an die Opfer.", "El monumento está en pleno centro y recuerda a las víctimas.", ["Denkmal", "Gastarbeiter", "Wirtschaftswunder", "Grenzübergang"], "Denkmal", "«Denkmal»."),
      cz("Die ___ sind ein wichtiger Teil der deutschen Geschichte.", "Los trabajadores invitados son una parte importante de la historia alemana.", ["Gastarbeiter", "Besatzungszonen", "Denkmäler", "Revolutionen"], "Gastarbeiter", "Llegaron desde 1955."),
      cz("Das ___ der fünfziger Jahre machte den Westen reich.", "El milagro económico de los años cincuenta enriqueció al Oeste.", ["Wirtschaftswunder", "Mauerfall", "Denkmal", "Gedenkstätte"], "Wirtschaftswunder", "Crecimiento tras la guerra."),
      { kind: "build", es: "La cultura de la memoria es importante", answer: "Die Erinnerungskultur ist wichtig", extra: ["Gedenkstätte", "sind", "wichtige"] },
      { kind: "write", es: "Decí que el monumento recuerda a las víctimas.", references: ["Das Denkmal erinnert an die Opfer", "Das Denkmal erinnert an die Opfer."] },
      { kind: "dictation", de: "Viele Gastarbeiter kamen in den sechziger Jahren", es: "Muchos trabajadores invitados llegaron en los años sesenta" },
      { kind: "speak", de: "Die Erinnerungskultur ist in Deutschland sehr wichtig", es: "La cultura de la memoria es muy importante en Alemania" },
    ], "Una excursión escolar", "Dos docentes preparan una visita", [
      ["f", "Frau Dietz", "Wir besuchen morgen die Gedenkstätte mit der Klasse.", "Mañana visitamos con la clase el sitio de memoria."],
      ["m", "Herr Wolf", "Gut. Erinnerungskultur ist wichtig, damit die Schüler die Geschichte verstehen.", "Bien. La cultura de la memoria es importante para que los alumnos entiendan la historia."],
      ["f", "Frau Dietz", "Danach sehen wir das Denkmal und sprechen über die Gastarbeiter.", "Después vemos el monumento y hablamos de los trabajadores invitados."],
      ["m", "Herr Wolf", "Ich bereite eine Frage zum Wirtschaftswunder vor.", "Preparo una pregunta sobre el milagro económico."],
    ], [
      ch("¿Qué visitan mañana?", ["Un sitio de memoria", "Un museo de arte", "Un parque", "Un banco"], "«Gedenkstätte»"),
      ch("¿Sobre qué hablarán después?", ["Los trabajadores invitados", "El clima", "El deporte", "Los autos"], "«Gastarbeiter»"),
      tf("Herr Wolf prepara una pregunta sobre el milagro económico.", true, "«Frage zum Wirtschaftswunder»"),
    ], ["En Alemania la historia no es solo un tema de clase: forma parte de la vida pública y de los debates actuales."], []),
  ], "Sos un guía alemán de un museo de historia. Tuteás al usuario (du). Le hacés preguntas sobre fechas y hechos de la división, el Muro y 1989, y le corregís las respuestas con calma.", "Hallo! Wann ist die Mauer gefallen, und was war die Wende?", "¡Hola! ¿Cuándo cayó el Muro y qué fue la «Wende»?"),

  // ───────────────────────── Sostenibilidad
  unit("nachhaltig-de", "Sostenibilidad a la alemana", "♻️", "B2", "Energiewende, reciclaje con depósito, casa eficiente: cómo vive la vida cotidiana alemana la transición ecológica.", [
    lesson("b2-nh-energie", "La transición energética", "Hablar de la Energiewende y sus objetivos.", "⚡", [
      v("die Energiewende", "la transición energética", "⚡", "Die Energiewende soll Deutschland klimaneutral machen.", "La transición energética debe volver a Alemania neutral para el clima."),
      v("der Atomausstieg", "el abandono de la energía nuclear", "☢️", "Der Atomausstieg wurde im April 2023 abgeschlossen.", "El abandono de la energía nuclear terminó en abril de 2023."),
      v("der Kohleausstieg", "el abandono del carbón", "⛏️", "Der Kohleausstieg ist für 2038 geplant.", "El abandono del carbón está previsto para 2038."),
      v("die Wärmepumpe", "la bomba de calor", "♨️", "Die Wärmepumpe heizt mit Strom aus der Umwelt.", "La bomba de calor calefacciona con energía del ambiente."),
      v("das Klimaziel", "el objetivo climático", "🎯", "Das Klimaziel lautet: weniger Emissionen bis 2030.", "El objetivo climático es: menos emisiones hasta 2030."),
      v("der Windpark", "el parque eólico", "🌬️", "Vor der Küste entsteht ein neuer Windpark.", "Frente a la costa se construye un nuevo parque eólico."),
    ], [
      cz("Die ___ will fossile Energie durch erneuerbare ersetzen.", "La transición energética quiere reemplazar la energía fósil por renovable.", ["Energiewende", "Wärmepumpe", "Besatzungszone", "Falschmeldung"], "Energiewende", "Concepto central."),
      cz("Mit dem ___ endete die Atomkraft in Deutschland.", "Con el abandono de la energía nuclear terminó la nuclear en Alemania.", ["Atomausstieg", "Kohleausstieg", "Windpark", "Klimaziel"], "Atomausstieg", "Abril de 2023."),
      cz("Eine ___ ersetzt oft die alte Gasheizung.", "Una bomba de calor reemplaza a menudo la vieja calefacción a gas.", ["Wärmepumpe", "Kohle", "Windpark", "Ladesäule"], "Wärmepumpe", "Calefacción eficiente."),
      cz("Im Norden gibt es viele ___ an der Küste.", "En el norte hay muchos parques eólicos en la costa.", ["Windparks", "Gedenkstätten", "Wärmepumpen", "Klimaziele"], "Windparks", "Energía eólica marina."),
      { kind: "build", es: "El objetivo climático es menos emisiones", answer: "Das Klimaziel lautet weniger Emissionen", extra: ["Windpark", "ist", "mehr"] },
      { kind: "write", es: "Decí que el abandono del carbón está previsto para 2038.", references: ["Der Kohleausstieg ist für 2038 geplant", "Der Kohleausstieg ist für das Jahr 2038 geplant", "Der Kohleausstieg ist für 2038 vorgesehen"] },
      { kind: "dictation", de: "Die Energiewende soll Deutschland klimaneutral machen", es: "La transición energética debe volver neutral a Alemania" },
      { kind: "speak", de: "Das Klimaziel lautet weniger Emissionen bis zweitausenddreißig", es: "El objetivo climático es menos emisiones hasta dos mil treinta" },
    ], "Una charla de oficina", "Dos compañeros hablan de energía", [
      ["f", "Frau Beck", "Wir überlegen, eine Wärmepumpe einzubauen.", "Estamos pensando instalar una bomba de calor."],
      ["m", "Herr Said", "Gute Idee. Die Energiewende macht das für viele attraktiv.", "Buena idea. La transición energética lo vuelve atractivo para muchos."],
      ["f", "Frau Beck", "Und das Klimaziel für 2030 gilt auch für private Häuser.", "Y el objetivo climático para 2030 vale también para casas privadas."],
      ["m", "Herr Said", "Ja. Vor der Küste gibt es einen neuen Windpark. Das hilft.", "Sí. Frente a la costa hay un nuevo parque eólico. Eso ayuda."],
    ], [
      ch("¿Qué piensan instalar?", ["Una bomba de calor", "Una chimenea", "Un panel", "Un horno"], "«Wärmepumpe einzubauen»"),
      ch("¿Para qué año es el objetivo climático?", ["2030", "2050", "2025", "2040"], "«für 2030»"),
      tf("El parque eólico está lejos de la costa.", false, "«Vor der Küste»"),
    ], ["La Energiewende es un tema que aparece en diarios, exámenes y charlas cotidianas."], []),

    lesson("b2-nh-strom", "Electricidad y casa eficiente", "Hablar de la energía solar, el ahorro y la movilidad eléctrica.", "☀️", [
      v("die Solaranlage", "la instalación solar", "☀️", "Auf dem Dach steht eine Solaranlage.", "En el techo hay una instalación solar."),
      v("die Photovoltaik", "la fotovoltaica", "🔆", "Photovoltaik wird immer billiger.", "La fotovoltaica es cada vez más barata."),
      v("die Ladesäule", "el cargador eléctrico", "🔌", "An der Ladesäule lädt man das Elektroauto auf.", "En el cargador se carga el auto eléctrico."),
      v("der Strompreis", "el precio de la electricidad", "💶", "Der Strompreis ist stark gestiegen.", "El precio de la electricidad subió mucho."),
      v("die Dämmung", "el aislamiento", "🧱", "Eine gute Dämmung spart viel Energie.", "Un buen aislamiento ahorra mucha energía."),
      v("der Ökostrom", "la electricidad verde", "🌱", "Viele Haushalte beziehen jetzt Ökostrom.", "Muchos hogares ahora compran electricidad verde."),
    ], [
      cz("Auf dem Dach produziert die ___ Strom aus Sonnenlicht.", "En el techo la instalación solar produce electricidad con luz solar.", ["Solaranlage", "Ladesäule", "Dämmung", "Wärmepumpe"], "Solaranlage", "Panel solar."),
      cz("An der ___ lädt man das Auto auf.", "En el cargador se carga el auto.", ["Ladesäule", "Dämmung", "Photovoltaik", "Solaranlage"], "Ladesäule", "Para autos eléctricos."),
      cz("Der ___ ist in diesem Jahr stark gestiegen.", "El precio de la electricidad subió mucho este año.", ["Strompreis", "Ökostrom", "Klimaziel", "Windpark"], "Strompreis", "Costo para el hogar."),
      cz("Eine gute ___ hält die Wärme im Haus.", "Un buen aislamiento retiene el calor en la casa.", ["Dämmung", "Ladesäule", "Photovoltaik", "Solaranlage"], "Dämmung", "Ahorra calefacción."),
      { kind: "build", es: "Muchos hogares compran electricidad verde", answer: "Viele Haushalte beziehen Ökostrom", extra: ["Strompreis", "kaufen", "Dämmung"] },
      { kind: "write", es: "Decí que en tu techo hay una instalación solar.", references: ["Auf meinem Dach steht eine Solaranlage", "Auf meinem Dach ist eine Solaranlage", "Auf dem Dach steht eine Solaranlage"] },
      { kind: "dictation", de: "Eine gute Dämmung spart viel Energie", es: "Un buen aislamiento ahorra mucha energía" },
      { kind: "speak", de: "Der Strompreis ist stark gestiegen", es: "El precio de la electricidad subió mucho" },
    ], "Una casa sostenible", "Dos vecinos hablan de ahorrar energía", [
      ["f", "Frau Ott", "Wir haben eine Solaranlage auf dem Dach und eine bessere Dämmung.", "Pusimos una instalación solar en el techo y mejor aislamiento."],
      ["m", "Herr Sahin", "Der Strompreis ist hoch. Ich denke auch über Ökostrom nach.", "El precio de la electricidad es alto. Yo también pienso en electricidad verde."],
      ["f", "Frau Ott", "Und neben dem Haus soll eine Ladesäule für das Elektroauto entstehen.", "Y junto a la casa se va a instalar un cargador para el auto eléctrico."],
      ["m", "Herr Sahin", "Photovoltaik lohnt sich bei dem Preis wirklich.", "Con ese precio la fotovoltaica realmente vale la pena."],
    ], [
      ch("¿Qué instalaron en el techo?", ["Una instalación solar", "Una antena", "Un ascensor", "Un jardín"], "«Solaranlage auf dem Dach»"),
      ch("¿Qué piensa Herr Sahin?", ["Pasarse a electricidad verde", "Mudarse", "Vender la casa", "Apagar todo"], "«über Ökostrom nach»"),
      tf("El precio de la electricidad es bajo.", false, "«Der Strompreis ist hoch»"),
    ], ["La vida cotidiana alemana tiene mucho que ver con el ahorro de energía: lo vas a oír en conversaciones sobre vivienda."], []),

    lesson("b2-nh-pfand", "Depósito y reciclaje", "Entender el sistema de depósito y reciclaje.", "♻️", [
      v("das Pfandsystem", "el sistema de depósito", "🔄", "Das Pfandsystem hilft, Plastikmüll zu vermeiden.", "El sistema de depósito ayuda a evitar residuos de plástico."),
      v("die Pfandflasche", "la botella con depósito", "🍾", "Die Pfandflasche bringt man zum Automaten zurück.", "La botella con depósito se devuelve en la máquina."),
      v("die Mehrwegflasche", "la botella retornable", "♻️", "Eine Mehrwegflasche wird bis zu fünfzigmal benutzt.", "Una botella retornable se usa hasta cincuenta veces."),
      v("der Recyclinghof", "el centro de reciclaje", "🏭", "Auf dem Recyclinghof gibt man Altgeräte ab.", "En el centro de reciclaje se entregan aparatos viejos."),
      v("das Elektroauto", "el auto eléctrico", "🚗", "Das Elektroauto fährt ohne Benzin.", "El auto eléctrico anda sin nafta."),
    ], [
      cz("Beim ___ zahlt man beim Kauf extra und bekommt das Geld zurück.", "En el sistema de depósito se paga extra al comprar y se recupera el dinero.", ["Pfandsystem", "Strompreis", "Recyclinghof", "Klimaziel"], "Pfandsystem", "Devolución."),
      cz("Die leere ___ gibt man im Supermarkt zurück.", "La botella vacía con depósito se devuelve en el supermercado.", ["Pfandflasche", "Wärmepumpe", "Ladesäule", "Dämmung"], "Pfandflasche", "Pfand = depósito."),
      cz("Alte Möbel bringt man zum ___.", "Los muebles viejos se llevan al centro de reciclaje.", ["Recyclinghof", "Windpark", "Pfandsystem", "Strompreis"], "Recyclinghof", "Centro municipal."),
      cz("Das ___ braucht keine Tankstelle, sondern eine Ladesäule.", "El auto eléctrico no necesita una estación de servicio, sino un cargador.", ["Elektroauto", "Pfandsystem", "Recyclinghof", "Wärmepumpe"], "Elektroauto", "Movilidad eléctrica."),
      { kind: "build", es: "La botella se devuelve en el supermercado", answer: "Die Flasche wird im Supermarkt zurückgebracht", extra: ["Pfand", "ist", "zurückgeben"] },
      { kind: "write", es: "Decí que una botella retornable se usa muchas veces.", references: ["Eine Mehrwegflasche wird oft benutzt", "Eine Mehrwegflasche wird viele Male benutzt", "Eine Mehrwegflasche wird mehrmals benutzt"] },
      { kind: "dictation", de: "Das Pfandsystem hilft, Müll zu vermeiden", es: "El sistema de depósito ayuda a evitar residuos" },
      { kind: "speak", de: "Das Elektroauto fährt ohne Benzin", es: "El auto eléctrico anda sin nafta" },
    ], "En el supermercado", "Una turista pregunta por el depósito", [
      ["f", "Frau Hahn", "Entschuldigung, wo gebe ich die Pfandflasche zurück?", "Disculpe, ¿dónde devuelvo la botella con depósito?"],
      ["m", "Herr Frei", "Dort am Automaten. Das Pfandsystem ist in ganz Deutschland gleich.", "Allá en la máquina. El sistema de depósito es igual en toda Alemania."],
      ["f", "Frau Hahn", "Und Mehrwegflaschen?", "¿Y las botellas retornables?"],
      ["m", "Herr Frei", "Die auch. Sie werden gespült und wieder befüllt.", "Esas también. Se lavan y se vuelven a llenar."],
    ], [
      ch("¿Dónde se devuelve la botella?", ["En la máquina", "En la caja del banco", "En la escuela", "En el correo"], "«am Automaten»"),
      ch("¿Qué pasa con las botellas retornables?", ["Se lavan y se rellenan", "Se tiran", "Se queman", "Se venden"], "«gespült und wieder befüllt»"),
      tf("El sistema es distinto en cada ciudad.", false, "«in ganz Deutschland gleich»"),
    ], ["Aunque parezca un detalle, el «Pfand» es parte de la vida diaria: lo vas a usar apenas llegues."], []),
  ], "Sos un vecino alemán concienciado con el medio ambiente. Tuteás al usuario (du). Le preguntás qué hace en su casa para ahorrar energía o reciclar y le sugerís vocabulario nuevo.", "Hallo! Wie sparst du Energie in deiner Wohnung?", "¡Hola! ¿Cómo ahorrás energía en tu departamento?"),

  // ───────────────────────── Trabajo
  unit("arbeit-de", "El mundo laboral alemán", "🛠️", "B2", "Formación dual, falta de especialistas, convenios y nuevos modelos de jornada: lo que se lee en la prensa económica.", [
    lesson("b2-ad-ausbildung", "La formación dual", "Hablar del sistema de formación profesional.", "🎓", [
      v("die duale Ausbildung", "la formación dual", "🎓", "Die duale Ausbildung verbindet Schule und Betrieb.", "La formación dual une escuela y empresa."),
      v("die Lehrstelle", "el puesto de aprendiz", "🪪", "Viele Betriebe suchen noch eine Lehrstelle zu besetzen.", "Muchas empresas todavía buscan cubrir un puesto de aprendiz."),
      v("die Gesellenprüfung", "el examen de oficial", "📝", "Nach drei Jahren folgt die Gesellenprüfung.", "Después de tres años sigue el examen de oficial."),
      v("der Meisterbrief", "el título de maestro", "🏅", "Mit dem Meisterbrief darf man einen Betrieb führen.", "Con el título de maestro se puede dirigir una empresa."),
      v("der Geselle", "el oficial (artesano)", "🔨", "Der Geselle arbeitet schon selbständig.", "El oficial ya trabaja con autonomía.", "Femenino: die Gesellin."),
      v("der Meister", "el maestro (artesano)", "👷", "Der Meister bildet die Lehrlinge aus.", "El maestro forma a los aprendices.", "Femenino: die Meisterin."),
    ], [
      cz("Die duale ___ dauert meistens drei Jahre.", "La formación dual dura generalmente tres años.", ["Ausbildung", "Gesellenprüfung", "Lehrstelle", "Energiewende"], "Ausbildung", "Escuela y práctica."),
      cz("Nach der Lehre folgt die ___.", "Después de la formación sigue el examen de oficial.", ["Gesellenprüfung", "Lehrstelle", "Meisterbrief", "Wende"], "Gesellenprüfung", "Examen de cierre."),
      cz("Mit dem ___ darf man selbst ausbilden.", "Con el título de maestro se puede formar a otros.", ["Meisterbrief", "Geselle", "Lehrstelle", "Pfand"], "Meisterbrief", "Título de maestro."),
      cz("Der ___ zeigt dem Lehrling, wie man arbeitet.", "El maestro le muestra al aprendiz cómo se trabaja.", ["Meister", "Geselle", "Strompreis", "Windpark"], "Meister", "Instructor."),
      { kind: "build", es: "La formación dual une escuela y empresa", answer: "Die duale Ausbildung verbindet Schule und Betrieb", extra: ["Meister", "verbinden", "Lehrstelle"] },
      { kind: "write", es: "Decí que buscás un puesto de aprendiz.", references: ["Ich suche eine Lehrstelle", "Ich suche eine Lehrstelle."] },
      { kind: "dictation", de: "Nach drei Jahren folgt die Gesellenprüfung", es: "Después de tres años sigue el examen de oficial" },
      { kind: "speak", de: "Der Meister bildet die Lehrlinge aus", es: "El maestro forma a los aprendices" },
    ], "Una charla de orientación", "Una orientadora habla con un joven", [
      ["f", "Frau Keller", "Die duale Ausbildung ist ein guter Weg ins Berufsleben.", "La formación dual es un buen camino hacia la vida profesional."],
      ["m", "Herr Amir", "Wie lange dauert sie, und was passiert am Ende?", "¿Cuánto dura y qué pasa al final?"],
      ["f", "Frau Keller", "Meistens drei Jahre. Dann machen Sie die Gesellenprüfung.", "Generalmente tres años. Después rinde el examen de oficial."],
      ["m", "Herr Amir", "Und später kann ich den Meisterbrief machen?", "¿Y más tarde puedo hacer el título de maestro?"],
    ], [
      ch("¿Cuánto dura generalmente la formación dual?", ["Tres años", "Un año", "Seis meses", "Cinco años"], "«Meistens drei Jahre»"),
      ch("¿Qué rinde al final?", ["El examen de oficial", "El examen de ingreso", "El examen de idioma", "Un test"], "«Gesellenprüfung»"),
      tf("Herr Amir ya tiene el título de maestro.", false, "«später kann ich»"),
    ], ["El sistema dual explica por qué en Alemania mucha gente sin estudios universitarios tiene carreras sólidas."], []),

    lesson("b2-ad-markt", "Mercado y condiciones", "Hablar del mercado laboral, convenios y jornadas.", "📊", [
      v("der Fachkräftemangel", "la falta de personal calificado", "⚠️", "Der Fachkräftemangel trifft viele Branchen.", "La falta de personal calificado afecta a muchos sectores."),
      v("der Quereinsteiger", "la persona que cambia de rubro", "🔀", "Als Quereinsteiger wurde sie Lehrerin.", "Como persona que cambió de rubro se hizo docente.", "Femenino: die Quereinsteigerin."),
      v("die Tarifverhandlung", "la negociación colectiva", "🤝", "Die Tarifverhandlung dauert mehrere Wochen.", "La negociación colectiva dura varias semanas."),
      v("der Tarifvertrag", "el convenio colectivo", "📄", "Im Tarifvertrag stehen Lohn und Urlaub.", "En el convenio colectivo figuran sueldo y vacaciones."),
      v("die Kurzarbeit", "el trabajo reducido (con subsidio)", "⏱️", "In der Krise führten viele Firmen Kurzarbeit ein.", "En la crisis muchas empresas introdujeron trabajo reducido."),
      v("die Vier-Tage-Woche", "la semana de cuatro días", "📅", "Einige Firmen testen die Vier-Tage-Woche.", "Algunas empresas prueban la semana de cuatro días."),
    ], [
      cz("Der ___ macht es schwer, neue Mitarbeiter zu finden.", "La falta de personal calificado hace difícil encontrar nuevo personal.", ["Fachkräftemangel", "Tarifvertrag", "Quereinsteiger", "Meisterbrief"], "Fachkräftemangel", "Problema del mercado."),
      cz("Im ___ stehen Lohn und Arbeitszeit.", "En el convenio colectivo figuran sueldo y jornada.", ["Tarifvertrag", "Fachkräftemangel", "Strompreis", "Meister"], "Tarifvertrag", "Documento clave."),
      cz("Durch ___ bleiben Jobs in schweren Zeiten erhalten.", "Con el trabajo reducido se conservan puestos en tiempos difíciles.", ["Kurzarbeit", "Vier-Tage-Woche", "Quereinsteiger", "Lehrstelle"], "Kurzarbeit", "Subsidio estatal."),
      cz("Die ___ bedeutet weniger Arbeitstage bei gleichem Lohn.", "La semana de cuatro días significa menos días laborales con el mismo sueldo.", ["Vier-Tage-Woche", "Kurzarbeit", "Tarifverhandlung", "Gesellenprüfung"], "Vier-Tage-Woche", "Modelo nuevo."),
      { kind: "build", es: "La negociación colectiva dura varias semanas", answer: "Die Tarifverhandlung dauert mehrere Wochen", extra: ["Tarifvertrag", "dauern", "Tage"] },
      { kind: "write", es: "Decí que algunas empresas prueban la semana de cuatro días.", references: ["Einige Firmen testen die Vier-Tage-Woche", "Manche Firmen testen die Vier-Tage-Woche", "Einige Firmen probieren die Vier-Tage-Woche aus"] },
      { kind: "dictation", de: "Der Fachkräftemangel trifft viele Branchen", es: "La falta de personal calificado afecta a muchos sectores" },
      { kind: "speak", de: "Im Tarifvertrag stehen Lohn und Urlaub", es: "En el convenio colectivo figuran sueldo y vacaciones" },
    ], "En la prensa económica", "Dos colegas comentan una noticia", [
      ["f", "Frau Lenz", "Der Fachkräftemangel wird schlimmer. Viele Betriebe finden keine Leute.", "La falta de personal calificado empeora. Muchas empresas no encuentran gente."],
      ["m", "Herr Brandt", "Deshalb suchen sie Quereinsteiger und testen die Vier-Tage-Woche.", "Por eso buscan gente que cambia de rubro y prueban la semana de cuatro días."],
      ["f", "Frau Lenz", "Die Tarifverhandlung läuft noch. Der Tarifvertrag soll im Herbst unterschrieben werden.", "La negociación colectiva sigue. El convenio colectivo se debe firmar en otoño."],
      ["m", "Herr Brandt", "Hoffentlich ohne Kurzarbeit.", "Ojalá sin trabajo reducido."],
    ], [
      ch("¿Qué problema empeora?", ["La falta de personal calificado", "El clima", "El tránsito", "El precio del pan"], "«Fachkräftemangel wird schlimmer»"),
      ch("¿Qué prueban las empresas?", ["La semana de cuatro días", "La semana de siete días", "El trabajo nocturno", "Las vacaciones largas"], "«Vier-Tage-Woche»"),
      tf("El convenio colectivo ya fue firmado.", false, "«soll im Herbst unterschrieben werden»"),
    ], ["Las noticias de economía en Alemania repiten estos términos: conocerlos facilita leer la prensa."], []),
  ], "Sos un reclutador alemán amable. Tuteás al usuario (du). Le preguntás por su formación y experiencia y usás vocabulario del mundo laboral alemán; si no entiende una palabra, la explicás con otras más simples.", "Hallo! Erzähl mir von deiner Ausbildung und deinem Beruf.", "¡Hola! Contame sobre tu formación y tu profesión."),

  // ───────────────────────── Medios
  unit("desinformation", "Medios y desinformación", "📰", "B2", "Cómo se habla de noticias falsas, algoritmos y lectura crítica: vocabulario para el debate público actual.", [
    lesson("b2-di-falsch", "Detectar noticias falsas", "Hablar de desinformación y verificación.", "🔍", [
      v("die Desinformation", "la desinformación", "🌀", "Desinformation verbreitet sich in sozialen Netzwerken schnell.", "La desinformación se propaga rápido en las redes sociales."),
      v("die Falschmeldung", "la noticia falsa", "🚫", "Die Falschmeldung wurde tausendfach geteilt.", "La noticia falsa fue compartida miles de veces."),
      v("die Falschinformation", "la información falsa", "❌", "Falschinformationen können Wahlen beeinflussen.", "Las informaciones falsas pueden influir en las elecciones."),
      v("der Faktencheck", "la verificación de datos", "✅", "Der Faktencheck zeigte, dass die Zahl falsch war.", "La verificación de datos mostró que la cifra era falsa."),
      v("die Quellenkritik", "el análisis crítico de fuentes", "🔎", "Quellenkritik gehört zum Schulunterricht.", "El análisis crítico de fuentes es parte de la clase."),
      v("die Schlagzeile", "el titular", "📰", "Die Schlagzeile war reißerisch und irreführend.", "El titular era sensacionalista y engañoso."),
    ], [
      cz("Die ___ verbreitete sich in wenigen Stunden.", "La noticia falsa se propagó en pocas horas.", ["Falschmeldung", "Quellenkritik", "Schlagzeile", "Wärmepumpe"], "Falschmeldung", "Información no verdadera."),
      cz("Ein ___ prüft, ob eine Aussage stimmt.", "Una verificación de datos comprueba si una afirmación es cierta.", ["Faktencheck", "Falschmeldung", "Algorithmus", "Tarifvertrag"], "Faktencheck", "Fact-checking."),
      cz("Gute ___ fragt: Wer hat das geschrieben und warum?", "Un buen análisis de fuentes pregunta: ¿quién lo escribió y por qué?", ["Quellenkritik", "Desinformation", "Falschmeldung", "Schlagzeile"], "Quellenkritik", "Pensamiento crítico."),
      cz("Die ___ klang spannend, aber der Artikel war leer.", "El titular sonaba emocionante, pero el artículo estaba vacío.", ["Schlagzeile", "Quellenkritik", "Mehrwegflasche", "Gesellenprüfung"], "Schlagzeile", "Título periodístico."),
      { kind: "build", es: "La noticia falsa fue compartida miles de veces", answer: "Die Falschmeldung wurde tausendfach geteilt", extra: ["Faktencheck", "ist", "geteilte"] },
      { kind: "write", es: "Decí que la verificación mostró que la cifra era falsa.", references: ["Der Faktencheck zeigte, dass die Zahl falsch war", "Der Faktencheck hat gezeigt, dass die Zahl falsch war"] },
      { kind: "dictation", de: "Desinformation verbreitet sich schnell", es: "La desinformación se propaga rápido" },
      { kind: "speak", de: "Quellenkritik gehört zum Schulunterricht", es: "El análisis crítico de fuentes es parte de la clase" },
    ], "En una clase", "Una docente trabaja con su grupo", [
      ["f", "Frau Dietz", "Heute lernen wir Quellenkritik. Wer hat diese Schlagzeile gesehen?", "Hoy aprendemos análisis crítico de fuentes. ¿Quién vio este titular?"],
      ["m", "Herr Roth", "Ich dachte, es sei eine Falschmeldung. Der Faktencheck sagt aber, sie stimmt zum Teil.", "Pensé que era una noticia falsa. Pero la verificación dice que es cierta en parte."],
      ["f", "Frau Dietz", "Genau, deshalb ist Desinformation so gefährlich. Man muss immer die Quelle prüfen.", "Exacto, por eso la desinformación es tan peligrosa. Hay que revisar siempre la fuente."],
      ["m", "Herr Roth", "Ich werde jetzt jede Schlagzeile kritischer lesen.", "Voy a leer cada titular de forma más crítica."],
    ], [
      ch("¿Qué aprenden hoy?", ["Análisis crítico de fuentes", "Matemática", "Deportes", "Cocina"], "«Quellenkritik»"),
      ch("¿Qué dice la verificación de datos?", ["Es cierta en parte", "Es totalmente falsa", "Es totalmente cierta", "No se puede saber"], "«stimmt zum Teil»"),
      tf("Herr Roth leerá los titulares de forma más crítica.", true, "«jede Schlagzeile kritischer lesen»"),
    ], ["Estas palabras son frecuentes en el debate público alemán y en exámenes de comprensión de B2 y C1."], []),

    lesson("b2-di-system", "Algoritmos y burbujas", "Hablar de cómo funcionan las plataformas y qué efectos tienen.", "🫧", [
      v("der Algorithmus", "el algoritmo", "🧮", "Der Algorithmus entscheidet, was du siehst.", "El algoritmo decide lo que ves.", "Plural: die Algorithmen."),
      v("die Filterblase", "la burbuja de filtro", "🫧", "In der Filterblase sieht man nur ähnliche Meinungen.", "En la burbuja de filtro uno solo ve opiniones parecidas."),
      v("das Meinungsbild", "el panorama de opiniones", "📊", "Das Meinungsbild in den Medien ist vielfältig.", "El panorama de opiniones en los medios es diverso."),
      v("die Medienkompetenz", "la competencia mediática", "🎓", "Medienkompetenz lernt man schon in der Schule.", "La competencia mediática se aprende ya en la escuela."),
      v("die Pressemitteilung", "el comunicado de prensa", "📣", "Die Firma veröffentlichte eine Pressemitteilung.", "La empresa publicó un comunicado de prensa."),
      v("der Leitartikel", "el editorial", "🗞️", "Der Leitartikel kritisiert die Regierung.", "El editorial critica al gobierno."),
    ], [
      cz("Ein ___ wählt aus, welche Beiträge dir angezeigt werden.", "Un algoritmo elige qué publicaciones te muestran.", ["Algorithmus", "Leitartikel", "Meinungsbild", "Tarifvertrag"], "Algorithmus", "Selección automática."),
      cz("In einer ___ hört man nur die eigene Meinung.", "En una burbuja de filtro uno solo escucha su propia opinión.", ["Filterblase", "Pressemitteilung", "Schlagzeile", "Faktencheck"], "Filterblase", "Efecto de las redes."),
      cz("Mit ___ erkennt man Falschmeldungen schneller.", "Con competencia mediática se reconocen las noticias falsas más rápido.", ["Medienkompetenz", "Falschmeldung", "Kurzarbeit", "Ladesäule"], "Medienkompetenz", "Habilidad crítica."),
      cz("Der ___ gibt die Meinung der Zeitung wieder.", "El editorial refleja la opinión del diario.", ["Leitartikel", "Algorithmus", "Meinungsbild", "Recyclinghof"], "Leitartikel", "Opinión del diario."),
      { kind: "build", es: "El algoritmo decide lo que ves", answer: "Der Algorithmus entscheidet, was du siehst", extra: ["Filterblase", "entscheiden", "sehen"] },
      { kind: "write", es: "Decí que la competencia mediática se aprende en la escuela.", references: ["Medienkompetenz lernt man in der Schule", "Medienkompetenz lernt man schon in der Schule"] },
      { kind: "dictation", de: "In der Filterblase sieht man nur ähnliche Meinungen", es: "En la burbuja de filtro uno solo ve opiniones parecidas" },
      { kind: "speak", de: "Das Meinungsbild in den Medien ist vielfältig", es: "El panorama de opiniones en los medios es diverso" },
    ], "En un debate", "Dos estudiantes debaten sobre redes", [
      ["f", "Frau Beck", "Der Algorithmus zeigt mir nur Beiträge, die zu meiner Meinung passen.", "El algoritmo solo me muestra publicaciones que coinciden con mi opinión."],
      ["m", "Herr Said", "Das ist die Filterblase. Man verliert das Meinungsbild aus den Augen.", "Esa es la burbuja de filtro. Se pierde de vista el panorama de opiniones."],
      ["f", "Frau Beck", "Dagegen hilft Medienkompetenz und ein guter Leitartikel.", "Contra eso ayudan la competencia mediática y un buen editorial."],
      ["m", "Herr Said", "Und Pressemitteilungen sollte man immer kritisch lesen.", "Y los comunicados de prensa hay que leerlos siempre con ojo crítico."],
    ], [
      ch("¿Qué le muestra el algoritmo?", ["Lo que coincide con su opinión", "Todo lo que existe", "Solo noticias deportivas", "Nada"], "«zu meiner Meinung passen»"),
      ch("¿Qué ayuda contra la burbuja?", ["La competencia mediática", "Más redes", "Menos lectura", "El silencio"], "«Medienkompetenz»"),
      tf("Herr Said cree que los comunicados se leen sin crítica.", false, "«immer kritisch lesen»"),
    ], ["Con estas palabras podés entender y participar en el debate sobre redes y democracia, un tema muy actual."], []),
  ], "Sos un periodista alemán que charla con el usuario sobre medios y redes. Tuteás al usuario (du). Le preguntás cómo se informa y le explicás con calma palabras como Algorithmus, Filterblase o Faktencheck.", "Hallo! Wie informierst du dich über die Nachrichten? Prüfst du die Quelle?", "¡Hola! ¿Cómo te informás de las noticias? ¿Revisás la fuente?"),

  // ───────────────────────── Política y Europa
  unit("politik-de", "Política alemana y Europa", "🗳️", "B2", "Cómo se vota, cómo se reparte el poder y cómo encaja Alemania en Europa: el vocabulario de las noticias políticas.", [
    lesson("b2-po-wahl", "Cómo se vota", "Entender el sistema electoral alemán.", "🗳️", [
      v("die Erststimme", "el primer voto (candidato)", "1️⃣", "Mit der Erststimme wählt man eine Person.", "Con el primer voto se elige a una persona."),
      v("die Zweitstimme", "el segundo voto (partido)", "2️⃣", "Die Zweitstimme entscheidet über die Sitze der Parteien.", "El segundo voto decide los escaños de los partidos."),
      v("die Fünf-Prozent-Hürde", "el umbral del cinco por ciento", "📏", "Die Fünf-Prozent-Hürde verhindert zu viele kleine Parteien.", "El umbral del cinco por ciento evita demasiados partidos chicos."),
      v("die Wahlbeteiligung", "la participación electoral", "📈", "Die Wahlbeteiligung lag bei siebzig Prozent.", "La participación electoral fue del setenta por ciento."),
      v("die Landtagswahl", "la elección del parlamento regional", "🏛️", "Im Herbst ist die Landtagswahl in Bayern.", "En otoño es la elección del parlamento regional en Baviera."),
      v("der Bundespräsident", "el presidente federal", "👤", "Der Bundespräsident hat vor allem repräsentative Aufgaben.", "El presidente federal tiene sobre todo tareas representativas.", "Femenino: die Bundespräsidentin."),
    ], [
      cz("Mit der ___ wählt man den Kandidaten im Wahlkreis.", "Con el primer voto se elige al candidato del distrito.", ["Erststimme", "Zweitstimme", "Wahlbeteiligung", "Landtagswahl"], "Erststimme", "Voto personal."),
      cz("Die ___ entscheidet über die Stärke der Parteien im Parlament.", "El segundo voto decide el peso de los partidos en el parlamento.", ["Zweitstimme", "Erststimme", "Fünf-Prozent-Hürde", "Pressemitteilung"], "Zweitstimme", "Voto por la lista."),
      cz("Wer unter der ___ bleibt, bekommt keine Sitze.", "Quien queda por debajo del umbral del cinco por ciento no recibe escaños.", ["Fünf-Prozent-Hürde", "Wahlbeteiligung", "Erststimme", "Dämmung"], "Fünf-Prozent-Hürde", "Evita la fragmentación."),
      cz("Die ___ war bei der letzten Wahl besonders hoch.", "La participación electoral fue especialmente alta en la última elección.", ["Wahlbeteiligung", "Landtagswahl", "Zweitstimme", "Erststimme"], "Wahlbeteiligung", "Cuánta gente votó."),
      { kind: "build", es: "Con el primer voto se elige a una persona", answer: "Mit der Erststimme wählt man eine Person", extra: ["Zweitstimme", "wählen", "Partei"] },
      { kind: "write", es: "Decí que la participación fue del setenta por ciento.", references: ["Die Wahlbeteiligung lag bei siebzig Prozent", "Die Wahlbeteiligung betrug siebzig Prozent"] },
      { kind: "dictation", de: "Die Zweitstimme entscheidet über die Sitze der Parteien", es: "El segundo voto decide los escaños de los partidos" },
      { kind: "speak", de: "Die Fünf-Prozent-Hürde verhindert zu viele kleine Parteien", es: "El umbral del cinco por ciento evita demasiados partidos chicos" },
    ], "Antes de la elección", "Dos vecinos hablan del voto", [
      ["f", "Frau Roth", "Mit der Erststimme wähle ich eine Person, mit der Zweitstimme eine Partei.", "Con el primer voto elijo a una persona, con el segundo a un partido."],
      ["m", "Herr Wolf", "Und die Fünf-Prozent-Hürde? Was ist das?", "¿Y el umbral del cinco por ciento? ¿Qué es?"],
      ["f", "Frau Roth", "Eine Partei braucht mindestens fünf Prozent, um ins Parlament zu kommen.", "Un partido necesita al menos cinco por ciento para entrar al parlamento."],
      ["m", "Herr Wolf", "Bei der letzten Landtagswahl war die Wahlbeteiligung gut.", "En la última elección regional la participación fue buena."],
    ], [
      ch("¿Qué se elige con el primer voto?", ["Una persona", "Un partido", "Una ley", "Un impuesto"], "«eine Person»"),
      ch("¿Cuánto necesita un partido para entrar?", ["Cinco por ciento", "Diez por ciento", "Dos por ciento", "Cincuenta por ciento"], "«fünf Prozent»"),
      tf("En la última elección la participación fue mala.", false, "«gut»"),
    ], ["El doble voto es una de las diferencias más grandes entre el sistema alemán y el de otros países."], []),

    lesson("b2-po-staat", "Cómo se reparte el poder", "Hablar del federalismo y de los poderes del Estado.", "🏛️", [
      v("der Bundesrat", "el Consejo Federal", "🏛️", "Der Bundesrat vertritt die Bundesländer.", "El Consejo Federal representa a los estados federados."),
      v("der Föderalismus", "el federalismo", "🧩", "Der Föderalismus verteilt die Macht auf Bund und Länder.", "El federalismo reparte el poder entre el Estado federal y los estados."),
      v("die Gewaltenteilung", "la separación de poderes", "⚖️", "Die Gewaltenteilung schützt vor Machtmissbrauch.", "La separación de poderes protege del abuso de poder."),
      v("das Bundesland", "el estado federado", "🗺️", "Bayern ist das größte Bundesland Deutschlands.", "Baviera es el estado federado más grande de Alemania.", "Plural: die Bundesländer."),
      v("das Kanzleramt", "la cancillería", "🏢", "Das Kanzleramt steht in Berlin.", "La cancillería está en Berlín."),
    ], [
      cz("Der ___ vertritt die Interessen der Länder in Berlin.", "El Consejo Federal representa los intereses de los estados en Berlín.", ["Bundesrat", "Bundespräsident", "Föderalismus", "Landtag"], "Bundesrat", "Cámara de los estados."),
      cz("Im ___ haben Bund und Länder eigene Aufgaben.", "En el federalismo la Federación y los estados tienen tareas propias.", ["Föderalismus", "Bundesrat", "Kanzleramt", "Algorithmus"], "Föderalismus", "Reparto de poder."),
      cz("Die ___ trennt Gesetzgebung, Regierung und Gerichte.", "La separación de poderes distingue legislación, gobierno y tribunales.", ["Gewaltenteilung", "Wahlbeteiligung", "Pressemitteilung", "Energiewende"], "Gewaltenteilung", "Principio democrático."),
      cz("Bayern ist das größte ___ nach Fläche.", "Baviera es el estado federado más grande por superficie.", ["Bundesland", "Kanzleramt", "Bundesrat", "Föderalismus"], "Bundesland", "16 en total."),
      { kind: "build", es: "Alemania consta de dieciséis estados federados", answer: "Deutschland besteht aus sechzehn Bundesländern", extra: ["Bundesrat", "bestehen", "zwölf"] },
      { kind: "write", es: "Decí que la separación de poderes protege del abuso de poder.", references: ["Die Gewaltenteilung schützt vor Machtmissbrauch", "Die Gewaltenteilung schützt vor dem Missbrauch der Macht"] },
      { kind: "dictation", de: "Der Bundesrat vertritt die Bundesländer", es: "El Consejo Federal representa a los estados federados" },
      { kind: "speak", de: "Das Kanzleramt steht in Berlin", es: "La cancillería está en Berlín" },
    ], "En una clase de educación cívica", "Un docente explica el sistema", [
      ["f", "Frau Keller", "Deutschland ist ein föderaler Staat mit sechzehn Bundesländern.", "Alemania es un Estado federal con dieciséis estados."],
      ["m", "Herr Amir", "Und der Bundesrat ist die Vertretung der Länder?", "¿Y el Consejo Federal es la representación de los estados?"],
      ["f", "Frau Keller", "Ja. Die Gewaltenteilung sorgt dafür, dass keine Macht zu groß wird.", "Sí. La separación de poderes hace que ningún poder se vuelva demasiado grande."],
      ["m", "Herr Amir", "Und das Kanzleramt gehört zur Regierung in Berlin.", "Y la cancillería pertenece al gobierno en Berlín."],
    ], [
      ch("¿Cuántos estados tiene Alemania?", ["Dieciséis", "Doce", "Diez", "Veinte"], "«sechzehn Bundesländern»"),
      ch("¿Qué representa el Consejo Federal?", ["A los estados", "A los partidos", "A los jueces", "A la UE"], "«Vertretung der Länder»"),
      tf("La separación de poderes busca concentrar el poder.", false, "«keine Macht zu groß wird»"),
    ], ["El federalismo explica por qué cada estado alemán tiene su propia escuela, policía y a veces sus propios feriados."], []),

    lesson("b2-po-europa", "Alemania en Europa", "Hablar de la Unión Europea y la libertad de establecerse.", "🇪🇺", [
      v("das Europäische Parlament", "el Parlamento Europeo", "🏛️", "Das Europäische Parlament wird alle fünf Jahre gewählt.", "El Parlamento Europeo se elige cada cinco años."),
      v("die Währungsunion", "la unión monetaria", "💶", "Die Währungsunion hat den Euro eingeführt.", "La unión monetaria introdujo el euro."),
      v("das Schengener Abkommen", "el Acuerdo de Schengen", "🛂", "Das Schengener Abkommen öffnete viele Grenzen.", "El Acuerdo de Schengen abrió muchas fronteras."),
      v("der Binnenmarkt", "el mercado interno", "🛒", "Der Binnenmarkt erlaubt freien Handel in Europa.", "El mercado interno permite el comercio libre en Europa."),
      v("die Niederlassungsfreiheit", "la libertad de establecerse", "🧳", "Die Niederlassungsfreiheit erlaubt das Wohnen in jedem EU-Land.", "La libertad de establecerse permite vivir en cualquier país de la UE."),
      v("der Brexit", "el Brexit", "🇬🇧", "Der Brexit veränderte die Beziehungen zur EU.", "El Brexit cambió las relaciones con la UE."),
    ], [
      cz("Das ___ wird von den Bürgern direkt gewählt.", "El Parlamento Europeo es elegido directamente por los ciudadanos.", ["Europäische Parlament", "Kanzleramt", "Bundesrat", "Landtag"], "Europäische Parlament", "Elecciones europeas."),
      cz("Die ___ führte den Euro ein.", "La unión monetaria introdujo el euro.", ["Währungsunion", "Niederlassungsfreiheit", "Brexit", "Dämmung"], "Währungsunion", "Moneda común."),
      cz("Durch das ___ gibt es zwischen vielen Ländern keine Grenzkontrollen mehr.", "Gracias al Acuerdo de Schengen ya no hay controles fronterizos entre muchos países.", ["Schengener Abkommen", "Binnenmarkt", "Brexit", "Bundesrat"], "Schengener Abkommen", "Viaje sin controles."),
      cz("Die ___ erlaubt das Wohnen in jedem EU-Land.", "La libertad de establecerse permite vivir en cualquier país de la UE.", ["Niederlassungsfreiheit", "Wahlbeteiligung", "Währungsunion", "Pressemitteilung"], "Niederlassungsfreiheit", "Derecho de la UE."),
      { kind: "build", es: "El mercado interno permite el comercio libre", answer: "Der Binnenmarkt erlaubt freien Handel", extra: ["Brexit", "erlauben", "Währungsunion"] },
      { kind: "write", es: "Decí que el Parlamento Europeo se elige cada cinco años.", references: ["Das Europäische Parlament wird alle fünf Jahre gewählt", "Das Europäische Parlament wird alle fünf Jahre neu gewählt"] },
      { kind: "dictation", de: "Die Niederlassungsfreiheit erlaubt das Wohnen in jedem EU-Land", es: "La libertad de establecerse permite vivir en cualquier país de la UE" },
      { kind: "speak", de: "Die Währungsunion hat den Euro eingeführt", es: "La unión monetaria introdujo el euro" },
    ], "Una pareja europea", "Dos amigos hablan de vivir en otro país", [
      ["f", "Frau Ibsen", "Dank der Niederlassungsfreiheit kann ich in Spanien wohnen.", "Gracias a la libertad de establecerse puedo vivir en España."],
      ["m", "Herr Dahl", "Und dank dem Schengener Abkommen reist man ohne Grenzkontrollen.", "Y gracias al Acuerdo de Schengen se viaja sin controles fronterizos."],
      ["f", "Frau Ibsen", "Die Währungsunion hilft auch: Man zahlt überall mit Euro.", "La unión monetaria también ayuda: se paga en todos lados en euros."],
      ["m", "Herr Dahl", "Nur der Brexit hat das Leben für Briten kompliziert gemacht.", "Solo el Brexit complicó la vida de los británicos."],
    ], [
      ch("¿Qué permite vivir en España?", ["La libertad de establecerse", "El Brexit", "El Bundesrat", "El Euro"], "«Niederlassungsfreiheit»"),
      ch("¿Con qué se paga en todos lados?", ["Euro", "Dólar", "Franco", "Libra"], "«Euro»"),
      tf("El Brexit facilitó la vida de los británicos.", false, "«kompliziert gemacht»"),
    ], ["Estas palabras sirven para entender los debates europeos y para escribir un texto de opinión sobre la UE."], []),
  ], "Sos un funcionario europeo alemán que conversa con el usuario. Tuteás al usuario (du). Le preguntás qué sabe del sistema político alemán y de la UE y le explicás con paciencia las palabras nuevas.", "Hallo! Weißt du, wie man in Deutschland wählt? Erst- und Zweitstimme?", "¡Hola! ¿Sabés cómo se vota en Alemania? ¿Primer y segundo voto?"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  "geschichte-de": reading("Berlin: eine geteilte Stadt", "Leer un texto breve sobre la historia de Berlín.", [], [], "Von der Mauer zur Hauptstadt",
    [
      "Nach 1945 wurde Berlin in vier Besatzungszonen geteilt. 1961 begann der Mauerbau, und die Stadt war fast dreißig Jahre lang getrennt. Wer die Grenze überqueren wollte, musste einen Grenzübergang benutzen. Der Eiserne Vorhang trennte nicht nur Berlin, sondern ganz Europa.",
      "Im Herbst 1989 gab es Montagsdemonstrationen, und die Friedliche Revolution erreichte ihr Ziel: Am 9. November fiel die Mauer. Seit der Wende ist Berlin die Hauptstadt der Bundesrepublik. Heute erinnern Denkmäler und Gedenkstätten an die Zeit der Teilung.",
    ],
    [
      "Después de 1945 Berlín fue dividida en cuatro zonas de ocupación. En 1961 empezó la construcción del Muro y la ciudad quedó separada durante casi treinta años. Quien quería cruzar la frontera tenía que usar un paso fronterizo. El Telón de Acero no solo separaba Berlín, sino toda Europa.",
      "En el otoño de 1989 hubo manifestaciones de los lunes y la Revolución Pacífica logró su objetivo: el 9 de noviembre cayó el Muro. Desde la caída del Muro y la reunificación, Berlín es la capital de la República Federal. Hoy monumentos y sitios de memoria recuerdan la época de la división.",
    ],
    [
      { type: "choice", q: "¿Cuántas zonas de ocupación tenía Berlín?", options: ["Cuatro", "Dos", "Tres", "Seis"], answer: "Cuatro", why: "«vier Besatzungszonen»" },
      { type: "choice", q: "¿Cuánto duró la separación?", options: ["Casi treinta años", "Diez años", "Cincuenta años", "Un año"], answer: "Casi treinta años", why: "«fast dreißig Jahre»" },
      { type: "choice", q: "¿Qué pasó el 9 de noviembre de 1989?", options: ["Cayó el Muro", "Empezó el Muro", "Se firmó un tratado", "Hubo elecciones"], answer: "Cayó el Muro", why: "«fiel die Mauer»" },
      { type: "tf", q: "El Muro separó solo a Berlín.", answer: false, why: "«ganz Europa» (Telón de Acero)" },
      { type: "tf", q: "Berlín es hoy la capital de la República Federal.", answer: true, why: "«Hauptstadt der Bundesrepublik»" },
      { type: "tf", q: "No quedan monumentos de esa época.", answer: false, why: "«Denkmäler und Gedenkstätten»" },
    ]),
  "nachhaltig-de": reading("Eine Familie wird nachhaltiger", "Leer un texto sobre una familia que cambia sus hábitos.", [], [], "Grün leben",
    [
      "Familie Schulz will klimaneutral leben. Auf dem Dach ist jetzt eine Solaranlage, und die alte Heizung wurde durch eine Wärmepumpe ersetzt. Dank besserer Dämmung sinken ihre Stromkosten. Seit Kurzem beziehen sie Ökostrom.",
      "Beim Einkaufen achten sie auf das Pfandsystem: Sie kaufen Mehrwegflaschen und bringen leere Pfandflaschen zurück. Alte Geräte geben sie auf dem Recyclinghof ab. Für das Elektroauto plant die Familie eine Ladesäule an der Garage. So wollen sie das Klimaziel auch privat erreichen.",
    ],
    [
      "La familia Schulz quiere vivir con neutralidad climática. En el techo hay ahora una instalación solar y la vieja calefacción fue reemplazada por una bomba de calor. Gracias al mejor aislamiento baja lo que pagan de electricidad. Desde hace poco compran electricidad verde.",
      "Al hacer las compras prestan atención al sistema de depósito: compran botellas retornables y devuelven las botellas vacías. Los aparatos viejos los entregan en el centro de reciclaje. Para el auto eléctrico la familia planea un cargador en el garaje. Así quieren alcanzar también en lo privado el objetivo climático.",
    ],
    [
      { type: "choice", q: "¿Qué hay ahora en el techo?", options: ["Una instalación solar", "Una antena", "Un jardín", "Una chimenea"], answer: "Una instalación solar", why: "«eine Solaranlage»" },
      { type: "choice", q: "¿Qué reemplazó a la vieja calefacción?", options: ["Una bomba de calor", "Una estufa", "Un horno", "Un ventilador"], answer: "Una bomba de calor", why: "«durch eine Wärmepumpe ersetzt»" },
      { type: "choice", q: "¿Dónde entregan los aparatos viejos?", options: ["En el centro de reciclaje", "En el supermercado", "En el banco", "En la escuela"], answer: "En el centro de reciclaje", why: "«auf dem Recyclinghof»" },
      { type: "tf", q: "La familia compra electricidad convencional.", answer: false, why: "«beziehen sie Ökostrom»" },
      { type: "tf", q: "Piensan instalar un cargador para el auto eléctrico.", answer: true, why: "«Ladesäule an der Garage»" },
      { type: "tf", q: "Nunca devuelven botellas.", answer: false, why: "«bringen leere Pfandflaschen zurück»" },
    ]),
  "arbeit-de": reading("Vom Lehrling zur Meisterin", "Leer un texto sobre una trayectoria profesional.", [], [], "Ein Weg im Handwerk",
    [
      "Jana hat mit sechzehn eine duale Ausbildung begonnen. Sie fand eine Lehrstelle in einer Schreinerei und besuchte zusätzlich die Berufsschule. Nach drei Jahren bestand sie die Gesellenprüfung und arbeitete als Gesellin. Später machte sie den Meisterbrief.",
      "Heute leitet Jana einen eigenen Betrieb und bildet selbst Lehrlinge aus. Wegen des Fachkräftemangels sucht sie auch Quereinsteiger. Im Tarifvertrag stehen faire Löhne, und sie testet die Vier-Tage-Woche. Ihre Mitarbeiter sind zufrieden.",
    ],
    [
      "Jana empezó a los dieciséis una formación dual. Encontró un puesto de aprendiz en una carpintería y además iba a la escuela profesional. Después de tres años aprobó el examen de oficial y trabajó como oficial. Más tarde hizo el título de maestro.",
      "Hoy Jana dirige su propia empresa y forma ella misma a aprendices. Por la falta de personal calificado también busca gente que cambia de rubro. En el convenio colectivo figuran sueldos justos y prueba la semana de cuatro días. Su equipo está contento.",
    ],
    [
      { type: "choice", q: "¿A qué edad empezó Jana?", options: ["A los dieciséis", "A los veinte", "A los diez", "A los treinta"], answer: "A los dieciséis", why: "«mit sechzehn»" },
      { type: "choice", q: "¿En qué rubro trabajó?", options: ["Carpintería", "Panadería", "Banco", "Hospital"], answer: "Carpintería", why: "«Schreinerei»" },
      { type: "choice", q: "¿Qué prueba hoy Jana?", options: ["La semana de cuatro días", "El trabajo nocturno", "El trabajo reducido", "El teletrabajo"], answer: "La semana de cuatro días", why: "«Vier-Tage-Woche»" },
      { type: "tf", q: "Jana aprobó el examen de oficial.", answer: true, why: "«bestand sie die Gesellenprüfung»" },
      { type: "tf", q: "Jana rechaza a quienes cambian de rubro.", answer: false, why: "«sucht sie auch Quereinsteiger»" },
      { type: "tf", q: "Su equipo está descontento.", answer: false, why: "«zufrieden»" },
    ]),
  desinformation: reading("Wie erkenne ich eine Falschmeldung?", "Leer un texto con consejos contra la desinformación.", [], [], "Erst prüfen, dann teilen",
    [
      "Falschmeldungen verbreiten sich im Netz oft schneller als wahre Nachrichten. Eine reißerische Schlagzeile soll vor allem Klicks bringen. Der Algorithmus zeigt solche Beiträge besonders vielen Menschen, und so entsteht eine Filterblase, in der man nur ähnliche Meinungen sieht.",
      "Dagegen hilft Medienkompetenz. Wer Quellenkritik übt, fragt: Wer steht hinter der Pressemitteilung? Gibt es einen Faktencheck? Auch ein Leitartikel zeigt nur eine Meinung, kein vollständiges Meinungsbild. Deshalb gilt: Erst prüfen, dann teilen.",
    ],
    [
      "Las noticias falsas se propagan en la red a menudo más rápido que las verdaderas. Un titular sensacionalista busca sobre todo clics. El algoritmo muestra esas publicaciones a mucha gente, y así surge una burbuja de filtro en la que solo se ven opiniones parecidas.",
      "Contra eso ayuda la competencia mediática. Quien ejerce análisis crítico de fuentes pregunta: ¿quién está detrás del comunicado de prensa? ¿Hay una verificación de datos? También un editorial muestra solo una opinión, no un panorama completo. Por eso vale: primero verificar, después compartir.",
    ],
    [
      { type: "choice", q: "¿Qué busca un titular sensacionalista?", options: ["Clics", "Informar", "Educar", "Entretener"], answer: "Clics", why: "«Klicks bringen»" },
      { type: "choice", q: "¿Qué crea el algoritmo?", options: ["Una burbuja de filtro", "Una enciclopedia", "Un debate abierto", "Un diario"], answer: "Una burbuja de filtro", why: "«Filterblase»" },
      { type: "choice", q: "¿Qué lema propone el texto?", options: ["Primero verificar, después compartir", "Compartir primero", "No leer noticias", "Creer todo"], answer: "Primero verificar, después compartir", why: "«Erst prüfen, dann teilen»" },
      { type: "tf", q: "Las noticias falsas se propagan siempre más lento.", answer: false, why: "«oft schneller»" },
      { type: "tf", q: "Un editorial da un panorama completo de opiniones.", answer: false, why: "«zeigt nur eine Meinung»" },
      { type: "tf", q: "La competencia mediática ayuda contra la desinformación.", answer: true, why: "«Dagegen hilft Medienkompetenz»" },
    ]),
  "politik-de": reading("Wählen in Deutschland und Europa", "Leer un texto sobre elecciones y UE.", [], [], "Zwei Stimmen, ein Europa",
    [
      "Bei der Bundestagswahl hat jeder Wähler zwei Stimmen. Mit der Erststimme wählt man eine Person, mit der Zweitstimme eine Partei. Wegen der Fünf-Prozent-Hürde kommen sehr kleine Parteien nicht ins Parlament. Die Wahlbeteiligung liegt meist bei über siebzig Prozent.",
      "Deutschland ist föderal aufgebaut: Sechzehn Bundesländer haben eigene Aufgaben, und der Bundesrat vertritt sie. Auch in Europa gilt die Gewaltenteilung. Dank Niederlassungsfreiheit, Binnenmarkt und Währungsunion können Bürger leicht in anderen EU-Ländern leben und arbeiten.",
    ],
    [
      "En la elección del Bundestag cada votante tiene dos votos. Con el primer voto se elige a una persona, con el segundo a un partido. Por el umbral del cinco por ciento los partidos muy chicos no entran al parlamento. La participación electoral suele estar por encima del setenta por ciento.",
      "Alemania tiene una estructura federal: dieciséis estados tienen tareas propias y el Consejo Federal los representa. También en Europa rige la separación de poderes. Gracias a la libertad de establecerse, el mercado interno y la unión monetaria los ciudadanos pueden vivir y trabajar fácilmente en otros países de la UE.",
    ],
    [
      { type: "choice", q: "¿Cuántos votos tiene cada votante?", options: ["Dos", "Uno", "Tres", "Cinco"], answer: "Dos", why: "«zwei Stimmen»" },
      { type: "choice", q: "¿Qué evita el umbral del cinco por ciento?", options: ["Que entren partidos muy chicos", "Que vote la gente", "Que haya elecciones", "Que se cierre el parlamento"], answer: "Que entren partidos muy chicos", why: "«sehr kleine Parteien nicht ins Parlament»" },
      { type: "choice", q: "¿Quién representa a los estados?", options: ["El Consejo Federal", "El presidente", "Los jueces", "El banco"], answer: "El Consejo Federal", why: "«Bundesrat vertritt sie»" },
      { type: "tf", q: "Con el segundo voto se elige a una persona.", answer: false, why: "«Zweitstimme eine Partei»" },
      { type: "tf", q: "La participación suele superar el setenta por ciento.", answer: true, why: "«über siebzig Prozent»" },
      { type: "tf", q: "En la UE es difícil vivir en otro país.", answer: false, why: "«leicht»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  "geschichte-de": practice("historia de Alemania", "Repasar el vocabulario histórico con frases nuevas.", [
    pcz("Der ___ war am 9. November 1989.", "La caída del Muro fue el 9 de noviembre de 1989.", ["Mauerfall", "Mauerbau", "Eiserne Vorhang", "Ostblock"], "Mauerfall", "Fecha clave."),
    pcz("Die ___ begannen in Leipzig und waren friedlich.", "Las manifestaciones empezaron en Leipzig y fueron pacíficas.", ["Montagsdemonstrationen", "Besatzungszonen", "Gedenkstätten", "Grenzübergänge"], "Montagsdemonstrationen", "Origen de la revolución."),
    pcz("Das ___ steht für den Aufschwung der fünfziger Jahre.", "El milagro económico representa el auge de los años cincuenta.", ["Wirtschaftswunder", "Denkmal", "Mauerfall", "Wende"], "Wirtschaftswunder", "Crecimiento posguerra."),
    qz("¿Qué significa «die Wende»?", ["el giro político de 1989/90", "una construcción", "un partido", "una moneda"], "el giro político de 1989/90", "«Wende» = giro."),
    { kind: "build", es: "La RDA pertenecía al bloque del Este", answer: "Die DDR gehörte zum Ostblock", extra: ["Mauerfall", "gehören", "Westen"] },
    { kind: "write", es: "Decí que el Muro cayó en 1989.", references: ["Die Mauer fiel 1989", "Die Mauer ist 1989 gefallen", "1989 fiel die Mauer"] },
    { kind: "dictation", de: "Der Mauerfall veränderte ganz Europa", es: "La caída del Muro cambió a toda Europa" },
    { kind: "speak", de: "Die Erinnerungskultur ist wichtig", es: "La cultura de la memoria es importante" },
  ], "Un documental", "Dos amigos ven un documental", [
    ["f", "Eva", "Der Mauerfall war ein Wendepunkt für ganz Europa.", "La caída del Muro fue un punto de inflexión para toda Europa."],
    ["m", "Jan", "Und davor gab es die Montagsdemonstrationen.", "Y antes hubo las manifestaciones de los lunes."],
    ["f", "Eva", "Danach kam die Wende, und die DDR gab es nicht mehr.", "Después vino el giro, y la RDA dejó de existir."],
    ["m", "Jan", "Heute erinnert ein Denkmal in Berlin an diese Zeit.", "Hoy un monumento en Berlín recuerda esa época."],
  ], [
    ch("¿Qué hubo antes de la caída del Muro?", ["Manifestaciones", "Elecciones", "Fiestas", "Viajes"], "«Montagsdemonstrationen»"),
    ch("¿Qué pasó con la RDA?", ["Dejó de existir", "Se amplió", "Cambió de nombre", "Se mudó"], "«gab es nicht mehr»"),
    tf("En Berlín no hay monumentos de esa época.", false, "«ein Denkmal in Berlin»"),
  ]),
  "nachhaltig-de": practice("sostenibilidad", "Repasar vocabulario de sostenibilidad con frases nuevas.", [
    pcz("Die ___ ersetzt die alte Gasheizung.", "La bomba de calor reemplaza la vieja calefacción a gas.", ["Wärmepumpe", "Solaranlage", "Ladesäule", "Dämmung"], "Wärmepumpe", "Calefacción eficiente."),
    pcz("Leere ___ bringt man zum Automaten.", "Las botellas con depósito vacías se llevan a la máquina.", ["Pfandflaschen", "Solaranlagen", "Windparks", "Dämmungen"], "Pfandflaschen", "Pfand."),
    pcz("Mit ___ spart man Heizkosten.", "Con aislamiento se ahorra en calefacción.", ["Dämmung", "Ladesäule", "Recyclinghof", "Energiewende"], "Dämmung", "Eficiencia."),
    qz("¿Qué significa «der Atomausstieg»?", ["el abandono de la energía nuclear", "un cargador", "una botella", "un precio"], "el abandono de la energía nuclear", "«Ausstieg» = salida."),
    { kind: "build", es: "En la costa hay un nuevo parque eólico", answer: "An der Küste gibt es einen neuen Windpark", extra: ["Solaranlage", "geben", "alten"] },
    { kind: "write", es: "Decí que usás una botella retornable.", references: ["Ich benutze eine Mehrwegflasche", "Ich nutze eine Mehrwegflasche", "Ich verwende eine Mehrwegflasche"] },
    { kind: "dictation", de: "Die Energiewende macht viele Veränderungen nötig", es: "La transición energética hace necesarios muchos cambios" },
    { kind: "speak", de: "Wir wollen das Klimaziel erreichen", es: "Queremos alcanzar el objetivo climático" },
  ], "Una charla de vecinos", "Dos vecinos hablan de ahorrar energía", [
    ["f", "Frau Lenz", "Unsere neue Wärmepumpe spart viel Energie.", "Nuestra nueva bomba de calor ahorra mucha energía."],
    ["m", "Herr Brandt", "Wir haben eine bessere Dämmung und kaufen Ökostrom.", "Pusimos mejor aislamiento y compramos electricidad verde."],
    ["f", "Frau Lenz", "Und die Pfandflaschen bringe ich immer zurück.", "Y las botellas con depósito siempre las devuelvo."],
    ["m", "Herr Brandt", "So erreichen wir das Klimaziel.", "Así alcanzamos el objetivo climático."],
  ], [
    ch("¿Qué ahorra energía en la casa de Frau Lenz?", ["La bomba de calor", "La chimenea", "La estufa", "El ventilador"], "«Wärmepumpe»"),
    ch("¿Qué compran los Brandt?", ["Electricidad verde", "Gas", "Carbón", "Leña"], "«Ökostrom»"),
    tf("Frau Lenz tira las botellas.", false, "«bringe ich immer zurück»"),
  ]),
  "arbeit-de": practice("mundo laboral", "Repasar vocabulario del mundo laboral con frases nuevas.", [
    pcz("Der ___ ist ein Zeichen dafür, dass Fachkräfte fehlen.", "La falta de personal calificado es una señal de que faltan especialistas.", ["Fachkräftemangel", "Tarifvertrag", "Meisterbrief", "Quereinsteiger"], "Fachkräftemangel", "Mercado laboral."),
    pcz("Nach der Lehre kommt die ___.", "Después de la formación viene el examen de oficial.", ["Gesellenprüfung", "Lehrstelle", "Kurzarbeit", "Tarifverhandlung"], "Gesellenprüfung", "Examen."),
    pcz("Bei der ___ arbeitet man vier Tage pro Woche.", "En la semana de cuatro días se trabaja cuatro días por semana.", ["Vier-Tage-Woche", "Kurzarbeit", "Tarifverhandlung", "Lehrstelle"], "Vier-Tage-Woche", "Jornada."),
    qz("¿Qué es un «Quereinsteiger»?", ["alguien que cambia de rubro", "un aprendiz de primer año", "un jefe", "un cliente"], "alguien que cambia de rubro", "Persona que cambia de carrera."),
    { kind: "build", es: "El maestro forma a los aprendices", answer: "Der Meister bildet die Lehrlinge aus", extra: ["Geselle", "bilden", "Lehrstelle"] },
    { kind: "write", es: "Decí que buscás un puesto de aprendiz.", references: ["Ich suche eine Lehrstelle", "Ich suche einen Ausbildungsplatz"] },
    { kind: "dictation", de: "Im Tarifvertrag stehen die Arbeitszeiten", es: "En el convenio colectivo figuran las jornadas" },
    { kind: "speak", de: "Die duale Ausbildung ist ein guter Weg", es: "La formación dual es un buen camino" },
  ], "En una feria de empleo", "Una joven consulta en una feria", [
    ["f", "Frau Aydin", "Ich suche eine Lehrstelle als Elektrikerin.", "Busco un puesto de aprendiz como electricista."],
    ["m", "Herr Frei", "Gut. Die duale Ausbildung dauert dreieinhalb Jahre.", "Bien. La formación dual dura tres años y medio."],
    ["f", "Frau Aydin", "Und danach die Gesellenprüfung?", "¿Y después el examen de oficial?"],
    ["m", "Herr Frei", "Genau. Später können Sie den Meisterbrief machen.", "Exacto. Más tarde puede hacer el título de maestro."],
  ], [
    ch("¿Qué busca la joven?", ["Un puesto de aprendiz", "Un trabajo fijo", "Un curso de idiomas", "Una beca"], "«Lehrstelle»"),
    ch("¿Cuánto dura la formación?", ["Tres años y medio", "Un año", "Dos años", "Seis años"], "«dreieinhalb Jahre»"),
    tf("Más tarde puede hacer el título de maestro.", true, "«Meisterbrief machen»"),
  ]),
  desinformation: practice("desinformación", "Repasar vocabulario de medios y desinformación con frases nuevas.", [
    pcz("Ein ___ prüft, ob eine Aussage stimmt.", "Una verificación de datos comprueba si una afirmación es cierta.", ["Faktencheck", "Leitartikel", "Algorithmus", "Meinungsbild"], "Faktencheck", "Verificación."),
    pcz("Die ___ war übertrieben und irreführend.", "El titular era exagerado y engañoso.", ["Schlagzeile", "Quellenkritik", "Medienkompetenz", "Filterblase"], "Schlagzeile", "Título."),
    pcz("Ohne ___ glaubt man schnell jeder Falschmeldung.", "Sin competencia mediática uno cree rápido en cualquier noticia falsa.", ["Medienkompetenz", "Pressemitteilung", "Algorithmus", "Schlagzeile"], "Medienkompetenz", "Habilidad."),
    qz("¿Qué es una «Filterblase»?", ["un entorno con solo opiniones parecidas", "una noticia verdadera", "una ley", "un juego"], "un entorno con solo opiniones parecidas", "Efecto de personalización."),
    { kind: "build", es: "La verificación mostró que era falso", answer: "Der Faktencheck zeigte, dass es falsch war", extra: ["Filterblase", "ist", "richtig"] },
    { kind: "write", es: "Decí que hay que revisar siempre la fuente.", references: ["Man muss immer die Quelle prüfen", "Man sollte immer die Quelle prüfen"] },
    { kind: "dictation", de: "Eine Falschmeldung verbreitet sich schnell", es: "Una noticia falsa se propaga rápido" },
    { kind: "speak", de: "Man sollte immer die Quelle prüfen", es: "Hay que revisar siempre la fuente" },
  ], "Una sobremesa", "Dos amigos hablan de noticias", [
    ["f", "Lea", "Hast du die Schlagzeile gesehen? Das stimmt doch nicht.", "¿Viste el titular? Eso no es cierto."],
    ["m", "Tom", "Der Faktencheck sagt: Falschmeldung.", "La verificación dice: noticia falsa."],
    ["f", "Lea", "Der Algorithmus zeigt solche Beiträge zu oft.", "El algoritmo muestra esas publicaciones demasiado seguido."],
    ["m", "Tom", "Deshalb brauchen wir mehr Medienkompetenz.", "Por eso necesitamos más competencia mediática."],
  ], [
    ch("¿Qué dice la verificación de datos?", ["Es una noticia falsa", "Es cierta", "No hay datos", "Es publicidad"], "«Falschmeldung»"),
    ch("¿Qué muestra el algoritmo?", ["Publicaciones así demasiado seguido", "Nada", "Solo deportes", "Solo música"], "«zu oft»"),
    tf("Tom dice que no hace falta más competencia mediática.", false, "«brauchen wir mehr»"),
  ]),
  "politik-de": practice("política y Europa", "Repasar vocabulario político con frases nuevas.", [
    pcz("Der ___ vertritt die Länder auf Bundesebene.", "El Consejo Federal representa a los estados a nivel nacional.", ["Bundesrat", "Bundespräsident", "Binnenmarkt", "Landtag"], "Bundesrat", "Cámara."),
    pcz("Mit der ___ wählt man die Partei.", "Con el segundo voto se elige al partido.", ["Zweitstimme", "Erststimme", "Wahlbeteiligung", "Niederlassungsfreiheit"], "Zweitstimme", "Voto por partido."),
    pcz("Die ___ erlaubt das Wohnen in jedem EU-Land.", "La libertad de establecerse permite vivir en cualquier país de la UE.", ["Niederlassungsfreiheit", "Währungsunion", "Fünf-Prozent-Hürde", "Brexit"], "Niederlassungsfreiheit", "Derecho."),
    qz("¿Qué es el «Bundesland»?", ["un estado federado", "una ciudad", "un partido", "un banco"], "un estado federado", "16 en total."),
    { kind: "build", es: "Alemania tiene dieciséis estados federados", answer: "Deutschland hat sechzehn Bundesländer", extra: ["Bundesrat", "haben", "zwölf"] },
    { kind: "write", es: "Decí que votás con dos votos.", references: ["Ich wähle mit zwei Stimmen", "Man wählt mit zwei Stimmen", "Ich habe zwei Stimmen"] },
    { kind: "dictation", de: "Die Währungsunion hat den Euro eingeführt", es: "La unión monetaria introdujo el euro" },
    { kind: "speak", de: "Der Föderalismus verteilt die Macht", es: "El federalismo reparte el poder" },
  ], "Un debate cívico", "Dos amigos conversan sobre política", [
    ["f", "Eva", "Wie viele Stimmen hat man bei der Bundestagswahl?", "¿Cuántos votos se tienen en la elección del Bundestag?"],
    ["m", "Jan", "Zwei: eine Erststimme und eine Zweitstimme.", "Dos: un primer voto y un segundo voto."],
    ["f", "Eva", "Und wer vertritt die Länder?", "¿Y quién representa a los estados?"],
    ["m", "Jan", "Der Bundesrat. Das ist Föderalismus.", "El Consejo Federal. Eso es federalismo."],
  ], [
    ch("¿Cuántos votos se tienen?", ["Dos", "Uno", "Tres", "Cuatro"], "«Zwei»"),
    ch("¿Quién representa a los estados?", ["El Consejo Federal", "El Bundestag", "El presidente", "Un tribunal"], "«Der Bundesrat»"),
    tf("Eva ya sabía todo sobre el sistema.", false, "Pregunta cómo funciona"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  "geschichte-de": listening("una visita al museo", "Seguir una conversación larga sobre la historia de Berlín.", "En el museo del Muro", "Dos visitantes recorren una exposición", [
    ["f", "Frau Roth", "Schauen Sie, hier ist ein Stück der Mauer. Sie wurde 1961 gebaut.", "Mire, acá hay un trozo del Muro. Se construyó en 1961."],
    ["m", "Herr Hahn", "Und wie lange war die Stadt geteilt?", "¿Y cuánto tiempo estuvo dividida la ciudad?"],
    ["f", "Frau Roth", "Fast dreißig Jahre. Vorher gab es vier Besatzungszonen.", "Casi treinta años. Antes había cuatro zonas de ocupación."],
    ["m", "Herr Hahn", "Wie kam man von Ost nach West? Gab es einen Grenzübergang?", "¿Cómo se pasaba del Este al Oeste? ¿Había un paso fronterizo?"],
    ["f", "Frau Roth", "Ja, zum Beispiel Checkpoint Charlie. Dort wurde man streng kontrolliert.", "Sí, por ejemplo Checkpoint Charlie. Ahí se controlaba estrictamente."],
    ["m", "Herr Hahn", "Und 1989? Das war doch die Friedliche Revolution?", "¿Y 1989? Eso fue la Revolución Pacífica, ¿no?"],
    ["f", "Frau Roth", "Genau. Es begann mit den Montagsdemonstrationen in Leipzig.", "Exacto. Empezó con las manifestaciones de los lunes en Leipzig."],
    ["m", "Herr Hahn", "Und am neunten November fiel die Mauer.", "Y el nueve de noviembre cayó el Muro."],
    ["f", "Frau Roth", "Ja. Die Menschen jubelten. Danach kam die Wende.", "Sí. La gente celebraba. Después vino el giro."],
    ["m", "Herr Hahn", "Heute erinnern Denkmäler und Gedenkstätten daran.", "Hoy monumentos y sitios de memoria lo recuerdan."],
    ["f", "Frau Roth", "Erinnerungskultur ist in Deutschland sehr wichtig.", "La cultura de la memoria es muy importante en Alemania."],
    ["m", "Herr Hahn", "Danke für die Erklärung. Das war sehr interessant.", "Gracias por la explicación. Fue muy interesante."],
  ], [
    ch("¿Cuándo se construyó el Muro?", ["En 1961", "En 1945", "En 1989", "En 1990"], "«1961 gebaut»"),
    ch("¿Cuánto duró la división?", ["Casi treinta años", "Diez años", "Cincuenta años", "Un año"], "«Fast dreißig Jahre»"),
    ch("¿Dónde empezaron las manifestaciones de los lunes?", ["En Leipzig", "En Berlín", "En Dresde", "En Múnich"], "«in Leipzig»"),
    ch("¿Qué se hacía en el paso fronterizo?", ["Se controlaba estrictamente", "Se vendían entradas", "Se cobraba peaje", "Nada"], "«streng kontrolliert»"),
    tf("Antes del Muro había cuatro zonas de ocupación.", true, "«vier Besatzungszonen»"),
    tf("La cultura de la memoria no importa en Alemania.", false, "«sehr wichtig»"),
  ]),
  "nachhaltig-de": listening("una casa que cambia", "Seguir una conversación larga sobre ahorro y energías renovables.", "Una casa sostenible", "Dos amigos hablan de una reforma", [
    ["f", "Lea", "Wir wollen unser Haus umbauen. Zuerst kommt eine bessere Dämmung.", "Queremos reformar la casa. Primero va un mejor aislamiento."],
    ["m", "Tom", "Und danach? Eine Solaranlage auf dem Dach?", "¿Y después? ¿Una instalación solar en el techo?"],
    ["f", "Lea", "Ja, Photovoltaik wird immer billiger. Der Strompreis macht uns Sorgen.", "Sí, la fotovoltaica es cada vez más barata. El precio de la electricidad nos preocupa."],
    ["m", "Tom", "Ich denke auch über Ökostrom nach. Und über eine Wärmepumpe.", "Yo también pienso en electricidad verde. Y en una bomba de calor."],
    ["f", "Lea", "Die Wärmepumpe kostet viel, aber der Staat zahlt einen Teil.", "La bomba de calor cuesta mucho, pero el Estado paga una parte."],
    ["m", "Tom", "Das gehört zur Energiewende. Alle sollen mitmachen.", "Eso forma parte de la transición energética. Todos deben participar."],
    ["f", "Lea", "Auch beim Müll: Pfandflaschen und Mehrwegflaschen sind für uns selbstverständlich.", "También con la basura: botellas con depósito y retornables son obvias para nosotros."],
    ["m", "Tom", "Alte Geräte bringst du zum Recyclinghof, oder?", "Los aparatos viejos los llevás al centro de reciclaje, ¿no?"],
    ["f", "Lea", "Immer. Und für das Elektroauto plane ich eine Ladesäule.", "Siempre. Y para el auto eléctrico planeo un cargador."],
    ["m", "Tom", "Dann erreicht ihr das Klimaziel bald.", "Entonces alcanzan pronto el objetivo climático."],
    ["f", "Lea", "Das hoffen wir. Der Windpark im Norden hilft auch.", "Eso esperamos. El parque eólico del norte también ayuda."],
    ["m", "Tom", "Ich bin beeindruckt. Gib mir einen Rat für meine Wohnung.", "Estoy impresionado. Dame un consejo para mi departamento."],
  ], [
    ch("¿Qué va primero en la reforma?", ["Un mejor aislamiento", "Una pileta", "Un ascensor", "Una cochera"], "«bessere Dämmung»"),
    ch("¿Qué le preocupa a Lea?", ["El precio de la electricidad", "El ruido", "El clima", "El tránsito"], "«Strompreis macht uns Sorgen»"),
    ch("¿Qué planea para el auto eléctrico?", ["Un cargador", "Un garaje nuevo", "Un seguro", "Una venta"], "«Ladesäule»"),
    ch("¿Qué paga el Estado?", ["Una parte de la bomba de calor", "Todo", "Nada", "El aislamiento"], "«zahlt einen Teil»"),
    tf("Lea no tira botellas con depósito.", true, "«selbstverständlich»"),
    tf("Tom ya tiene todo resuelto en su departamento.", false, "«Gib mir einen Rat»"),
  ]),
  "arbeit-de": listening("una charla sobre carreras", "Seguir una conversación larga sobre formación y trabajo.", "Una carrera artesanal", "Dos conocidos hablan de oficios", [
    ["f", "Frau Beck", "Mein Sohn macht eine duale Ausbildung als Elektriker.", "Mi hijo hace una formación dual como electricista."],
    ["m", "Herr Said", "Wie hat er die Lehrstelle gefunden?", "¿Cómo encontró el puesto de aprendiz?"],
    ["f", "Frau Beck", "Über eine Messe. Der Fachkräftemangel hilft, die Betriebe suchen dringend Leute.", "En una feria. La falta de personal calificado ayuda, las empresas buscan gente con urgencia."],
    ["m", "Herr Said", "Und was lernt er in der Berufsschule?", "¿Y qué aprende en la escuela profesional?"],
    ["f", "Frau Beck", "Theorie. Im Betrieb lernt er die Praxis vom Meister.", "Teoría. En la empresa aprende la práctica del maestro."],
    ["m", "Herr Said", "Nach drei Jahren macht er die Gesellenprüfung, oder?", "Después de tres años rinde el examen de oficial, ¿no?"],
    ["f", "Frau Beck", "Genau. Später möchte er den Meisterbrief machen.", "Exacto. Más tarde quiere hacer el título de maestro."],
    ["m", "Herr Said", "Sein Chef testet die Vier-Tage-Woche, habe ich gehört.", "Su jefe prueba la semana de cuatro días, escuché."],
    ["f", "Frau Beck", "Ja, im Tarifvertrag steht jetzt eine neue Regel.", "Sí, en el convenio colectivo figura ahora una nueva regla."],
    ["m", "Herr Said", "In der Krise gab es doch Kurzarbeit?", "En la crisis hubo trabajo reducido, ¿no?"],
    ["f", "Frau Beck", "Ja, aber jetzt suchen sie sogar Quereinsteiger.", "Sí, pero ahora buscan incluso gente que cambia de rubro."],
    ["m", "Herr Said", "Dann hat er gute Chancen. Viel Erfolg für ihn!", "Entonces tiene buenas chances. ¡Mucho éxito para él!"],
  ], [
    ch("¿Cómo encontró la plaza el hijo de Frau Beck?", ["En una feria", "Por el diario", "Por un amigo", "Por internet"], "«Über eine Messe»"),
    ch("¿Qué aprende en la escuela profesional?", ["Teoría", "Práctica", "Idiomas", "Música"], "«Theorie»"),
    ch("¿Qué prueba su jefe?", ["La semana de cuatro días", "El trabajo nocturno", "Las vacaciones largas", "El trabajo reducido"], "«Vier-Tage-Woche»"),
    ch("¿Qué quiere hacer más tarde el hijo?", ["El título de maestro", "Un viaje", "Una mudanza", "Un posgrado"], "«Meisterbrief»"),
    tf("Hay mucha falta de personal calificado.", true, "«Fachkräftemangel»"),
    tf("En la crisis no hubo trabajo reducido.", false, "«gab es doch Kurzarbeit»"),
  ]),
  desinformation: listening("una conversación sobre noticias", "Seguir una conversación larga sobre medios y redes.", "Qué creer en internet", "Dos amigos discuten sobre noticias", [
    ["f", "Mia", "Hast du die Schlagzeile von heute gesehen? Das klingt unglaublich.", "¿Viste el titular de hoy? Suena increíble."],
    ["m", "Ben", "Wahrscheinlich eine Falschmeldung. Ich schaue erst den Faktencheck.", "Probablemente una noticia falsa. Primero miro la verificación de datos."],
    ["f", "Mia", "Du prüfst wirklich immer die Quelle, oder?", "Vos realmente revisás siempre la fuente, ¿no?"],
    ["m", "Ben", "Ja, Quellenkritik ist wichtig. Wer hat das geschrieben, und warum?", "Sí, el análisis crítico de fuentes es importante. ¿Quién lo escribió y por qué?"],
    ["f", "Mia", "Der Algorithmus zeigt mir ständig dieselben Meinungen.", "El algoritmo me muestra todo el tiempo las mismas opiniones."],
    ["m", "Ben", "Das ist die Filterblase. Man sieht kaum ein Gegenargument.", "Esa es la burbuja de filtro. Casi no se ve un argumento contrario."],
    ["f", "Mia", "Was kann man dagegen tun?", "¿Qué se puede hacer contra eso?"],
    ["m", "Ben", "Mehrere Zeitungen lesen, auch einen Leitartikel zur Gegenmeinung.", "Leer varios diarios, también un editorial con la opinión contraria."],
    ["f", "Mia", "Und Pressemitteilungen von Firmen sind eher Werbung.", "Y los comunicados de prensa de empresas son más bien publicidad."],
    ["m", "Ben", "Genau, deshalb brauchen wir Medienkompetenz schon in der Schule.", "Exacto, por eso necesitamos competencia mediática ya en la escuela."],
    ["f", "Mia", "Ich werde die Schlagzeile nicht teilen, bevor ich sie prüfe.", "No voy a compartir el titular antes de verificarlo."],
    ["m", "Ben", "Gute Entscheidung. Erst prüfen, dann teilen.", "Buena decisión. Primero verificar, después compartir."],
  ], [
    ch("¿Qué hace Ben primero?", ["Mira la verificación de datos", "Comparte el titular", "Cierra la app", "Llama a un amigo"], "«erst den Faktencheck»"),
    ch("¿Qué muestra el algoritmo a Mia?", ["Siempre las mismas opiniones", "Noticias variadas", "Solo música", "Nada"], "«dieselben Meinungen»"),
    ch("¿Qué aconseja Ben contra la burbuja?", ["Leer varios diarios", "Usar menos internet", "Hablar menos", "Cambiar de celular"], "«mehrere Zeitungen lesen»"),
    ch("¿Cómo son los comunicados de prensa de empresas?", ["Más bien publicidad", "Siempre verdaderos", "Siempre falsos", "Noticias imparciales"], "«eher Werbung»"),
    tf("Mia compartirá el titular enseguida.", false, "«nicht teilen, bevor ich sie prüfe»"),
    tf("Ben piensa que la competencia mediática debe enseñarse en la escuela.", true, "«schon in der Schule»"),
  ]),
  "politik-de": listening("una charla cívica", "Seguir una conversación larga sobre política alemana y europea.", "Antes de votar", "Dos vecinos conversan antes de las elecciones", [
    ["f", "Frau Keller", "Am Sonntag ist Wahl. Wissen Sie schon, wen Sie wählen?", "El domingo hay elecciones. ¿Ya sabe a quién va a votar?"],
    ["m", "Herr Amir", "Ich bin noch unsicher. Wie funktioniert das mit den zwei Stimmen?", "Todavía no estoy seguro. ¿Cómo funciona lo de los dos votos?"],
    ["f", "Frau Keller", "Mit der Erststimme wählen Sie eine Person, mit der Zweitstimme eine Partei.", "Con el primer voto elige a una persona, con el segundo a un partido."],
    ["m", "Herr Amir", "Und die Fünf-Prozent-Hürde? Was passiert, wenn eine Partei darunter bleibt?", "¿Y el umbral del cinco por ciento? ¿Qué pasa si un partido queda por debajo?"],
    ["f", "Frau Keller", "Dann zieht sie nicht ins Parlament ein.", "Entonces no entra al parlamento."],
    ["m", "Herr Amir", "Die Wahlbeteiligung war letztes Mal ziemlich hoch.", "La participación electoral fue bastante alta la última vez."],
    ["f", "Frau Keller", "Ja, über siebzig Prozent. Das ist wichtig für die Demokratie.", "Sí, más del setenta por ciento. Eso es importante para la democracia."],
    ["m", "Herr Amir", "Und wer vertritt die Länder auf Bundesebene?", "¿Y quién representa a los estados a nivel nacional?"],
    ["f", "Frau Keller", "Der Bundesrat. Der Föderalismus verteilt die Macht auf viele Ebenen.", "El Consejo Federal. El federalismo reparte el poder en muchos niveles."],
    ["m", "Herr Amir", "Und in Europa? Gilt die Niederlassungsfreiheit für alle?", "¿Y en Europa? ¿La libertad de establecerse vale para todos?"],
    ["f", "Frau Keller", "Für alle EU-Bürger. Der Binnenmarkt und die Währungsunion helfen dabei.", "Para todos los ciudadanos de la UE. El mercado interno y la unión monetaria ayudan."],
    ["m", "Herr Amir", "Danke, jetzt gehe ich viel besser informiert wählen.", "Gracias, ahora voy a votar mucho mejor informado."],
  ], [
    ch("¿Qué se elige con el primer voto?", ["Una persona", "Un partido", "Una ley", "Un impuesto"], "«eine Person»"),
    ch("¿Qué pasa con un partido que queda por debajo del umbral?", ["No entra al parlamento", "Entra igual", "Se disuelve", "Cambia de nombre"], "«nicht ins Parlament»"),
    ch("¿Cuánta participación hubo la última vez?", ["Más del setenta por ciento", "Menos del diez por ciento", "Cincuenta por ciento", "Cien por ciento"], "«über siebzig Prozent»"),
    ch("¿Quién representa a los estados?", ["El Consejo Federal", "El presidente", "El banco", "La UE"], "«Der Bundesrat»"),
    tf("Herr Amir ya está seguro de a quién votar.", false, "«noch unsicher»"),
    tf("La libertad de establecerse vale para todos los ciudadanos de la UE.", true, "«Für alle EU-Bürger»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  "geschichte-de": thema("geografía y fronteras", "🗺️", "Sumar vocabulario de geografía política alemana.", ["Para hablar de historia y política también hace falta vocabulario básico de geografía: capitales, controles y monedas."], ["Geografía política."], [
    w("die Hauptstadt", "la capital", "🏙️", "Berlin ist die Hauptstadt von Deutschland.", "Berlín es la capital de Alemania."),
    w("die Grenzkontrolle", "el control fronterizo", "🛂", "Die Grenzkontrolle dauerte lange.", "El control fronterizo duró mucho."),
    w("der Euro", "el euro", "💶", "Der Euro ist die Währung von Deutschland.", "El euro es la moneda de Alemania."),
  ], [
    cz("Berlin ist die ___ von Deutschland.", "Berlín es la capital de Alemania.", ["Hauptstadt", "Grenzkontrolle", "Währung", "Gemeinde"], "Hauptstadt", "Capital."),
    cz("An der ___ musste man den Pass zeigen.", "En el control fronterizo había que mostrar el pasaporte.", ["Grenzkontrolle", "Hauptstadt", "Währung", "Wahl"], "Grenzkontrolle", "Control."),
    cz("In Deutschland zahlt man mit dem ___.", "En Alemania se paga con el euro.", ["Euro", "Franken", "Dollar", "Pfund"], "Euro", "Moneda."),
    { kind: "build", es: "Berlín es la capital", answer: "Berlin ist die Hauptstadt", extra: ["Euro", "war", "Grenzkontrolle"] },
    { kind: "write", es: "Decí que la capital de Alemania es Berlín.", references: ["Die Hauptstadt von Deutschland ist Berlin", "Die Hauptstadt Deutschlands ist Berlin"] },
  ], "En la frontera", "Dos viajeros cruzan una frontera", [
    ["f", "Frau Roth", "Die Grenzkontrolle ist heute kurz.", "El control fronterizo hoy es corto."],
    ["m", "Herr Hahn", "Ich fahre in die Hauptstadt und zahle mit Euro.", "Voy a la capital y pago con euros."],
    ["f", "Frau Roth", "Dann viel Spaß in Berlin!", "¡Entonces que disfrute Berlín!"],
  ], [
    ch("¿Cómo es hoy el control?", ["Corto", "Largo", "Cerrado", "Estricto"], "«kurz»"),
    tf("Herr Hahn va a la capital.", true, "«in die Hauptstadt»"),
    ch("¿Con qué paga?", ["Euros", "Francos", "Dólares", "Libras"], "«Euro»"),
  ]),
  "nachhaltig-de": thema("residuos y consumo", "🗑️", "Sumar palabras sobre residuos y consumo responsable.", ["Para hablar de sostenibilidad en el día a día también hacen falta palabras sobre envases y residuos."], ["Residuos y consumo."], [
    w("die Einwegflasche", "la botella descartable", "🥤", "Eine Einwegflasche wird nur einmal benutzt.", "Una botella descartable se usa solo una vez."),
    w("das Einwegplastik", "el plástico de un solo uso", "🛍️", "Einwegplastik soll verschwinden.", "El plástico de un solo uso debe desaparecer."),
    w("der Müllberg", "la montaña de residuos", "⛰️", "Der Müllberg wächst jedes Jahr.", "La montaña de residuos crece cada año."),
  ], [
    cz("Eine ___ wirft man nach einmaligem Gebrauch weg.", "Una botella descartable se tira después de un solo uso.", ["Einwegflasche", "Mehrwegflasche", "Pfandflasche", "Wärmepumpe"], "Einwegflasche", "Un solo uso."),
    cz("Der ___ wird jedes Jahr größer.", "La montaña de residuos crece cada año.", ["Müllberg", "Windpark", "Strompreis", "Faktencheck"], "Müllberg", "Problema ambiental."),
    cz("___ soll in Zukunft verboten werden.", "El plástico de un solo uso debe prohibirse en el futuro.", ["Einwegplastik", "Mehrweg", "Ökostrom", "Dämmung"], "Einwegplastik", "Política europea."),
    { kind: "build", es: "La montaña de residuos crece cada año", answer: "Der Müllberg wächst jedes Jahr", extra: ["Einwegflasche", "wachsen", "Pfand"] },
    { kind: "write", es: "Decí que el plástico de un solo uso debe desaparecer.", references: ["Einwegplastik soll verschwinden", "Das Einwegplastik soll verschwinden"] },
  ], "En el supermercado", "Dos clientes charlan en la caja", [
    ["f", "Frau Ott", "Eine Einwegflasche kaufe ich nicht mehr.", "Una botella descartable ya no la compro."],
    ["m", "Herr Sahin", "Einwegplastik ist schlecht. Der Müllberg wächst.", "El plástico de un solo uso es malo. La montaña de residuos crece."],
    ["f", "Frau Ott", "Deshalb nehme ich Mehrweg.", "Por eso uso envases retornables."],
  ], [
    ch("¿Qué ya no compra Frau Ott?", ["Botellas descartables", "Pan", "Frutas", "Leche"], "«Einwegflasche kaufe ich nicht mehr»"),
    tf("La montaña de residuos se achica.", false, "«wächst»"),
    ch("¿Qué prefiere?", ["Retornables", "Descartables", "Vidrio roto", "Plástico"], "«Mehrweg»"),
  ]),
  "arbeit-de": thema("derechos laborales", "📜", "Sumar derechos laborales básicos.", ["Para entender contratos y noticias laborales conviene conocer estas palabras sobre derechos y beneficios."], ["Derechos laborales."], [
    w("der Mindestlohn", "el salario mínimo", "💶", "Der Mindestlohn wurde erhöht.", "El salario mínimo fue aumentado."),
    w("der Kündigungsschutz", "la protección contra el despido", "🛡️", "Der Kündigungsschutz gilt nach sechs Monaten.", "La protección contra el despido rige después de seis meses."),
    w("die Betriebsrente", "la jubilación de empresa", "🏦", "Die Betriebsrente ergänzt die staatliche Rente.", "La jubilación de empresa complementa la estatal."),
    w("das Arbeitszeitkonto", "la bolsa de horas", "⏱️", "Auf dem Arbeitszeitkonto sammeln sich Überstunden.", "En la bolsa de horas se acumulan las horas extra."),
  ], [
    cz("Der ___ ist die niedrigste erlaubte Bezahlung pro Stunde.", "El salario mínimo es el pago más bajo permitido por hora.", ["Mindestlohn", "Kündigungsschutz", "Betriebsrente", "Tarifvertrag"], "Mindestlohn", "Piso salarial."),
    cz("Der ___ schützt Angestellte vor willkürlicher Entlassung.", "La protección contra el despido protege a los empleados de un despido arbitrario.", ["Kündigungsschutz", "Mindestlohn", "Arbeitszeitkonto", "Betriebsrente"], "Kündigungsschutz", "Derecho laboral."),
    cz("Die ___ gibt es zusätzlich zur staatlichen Rente.", "La jubilación de empresa existe además de la estatal.", ["Betriebsrente", "Kurzarbeit", "Mindestlohn", "Lehrstelle"], "Betriebsrente", "Beneficio."),
    { kind: "build", es: "El salario mínimo fue aumentado", answer: "Der Mindestlohn wurde erhöht", extra: ["Kündigungsschutz", "ist", "erhöhen"] },
    { kind: "write", es: "Decí que la protección contra el despido rige después de seis meses.", references: ["Der Kündigungsschutz gilt nach sechs Monaten", "Der Kündigungsschutz gilt nach einem halben Jahr"] },
  ], "En el trabajo", "Dos compañeros hablan de sus derechos", [
    ["f", "Frau Beck", "Der Mindestlohn ist gestiegen.", "El salario mínimo subió."],
    ["m", "Herr Said", "Zum Glück. Und der Kündigungsschutz gilt jetzt auch für mich.", "Menos mal. Y la protección contra el despido ahora vale también para mí."],
    ["f", "Frau Beck", "Meine Betriebsrente ist auch gut.", "Mi jubilación de empresa también es buena."],
  ], [
    ch("¿Qué subió?", ["El salario mínimo", "El alquiler", "El pan", "El transporte"], "«Mindestlohn ist gestiegen»"),
    tf("La protección contra el despido ya vale para Herr Said.", true, "«gilt jetzt auch für mich»"),
    ch("¿Qué dice Frau Beck de su jubilación?", ["Es buena", "Es mala", "No existe", "Es cara"], "«Betriebsrente ist auch gut»"),
  ]),
  desinformation: thema("periodismo", "🗞️", "Sumar palabras sobre el trabajo periodístico.", ["Para leer la prensa conviene conocer estas palabras del oficio periodístico."], ["Palabras de periodismo."], [
    w("der Pressekodex", "el código de prensa", "🔓", "Der Pressekodex gilt für alle Redaktionen.", "El código de prensa vale para todas las redacciones."),
    w("die Recherche", "la investigación periodística", "🕵️", "Die Recherche dauerte mehrere Monate.", "La investigación periodística duró varios meses."),
    w("der Informant", "el informante", "🤫", "Der Informant blieb anonym.", "El informante permaneció anónimo."),
  ], [
    cz("Der ___ enthält wichtige Regeln für Journalisten.", "El código de prensa contiene reglas importantes para los periodistas.", ["Pressekodex", "Recherche", "Quellenkritik", "Wahlbeteiligung"], "Pressekodex", "Regla."),
    cz("Die ___ für den Artikel dauerte Monate.", "La investigación para el artículo duró meses.", ["Recherche", "Pressekodex", "Schlagzeile", "Falschmeldung"], "Recherche", "Trabajo periodístico."),
    cz("Der ___ wollte seinen Namen nicht nennen.", "El informante no quiso dar su nombre.", ["Informant", "Journalist", "Wähler", "Lehrling"], "Informant", "Fuente anónima."),
    { kind: "build", es: "El código de prensa es una regla", answer: "Der Pressekodex ist eine Regel", extra: ["Recherche", "sind", "Pflicht"] },
    { kind: "write", es: "Decí que la investigación duró varios meses.", references: ["Die Recherche dauerte mehrere Monate", "Die Recherche hat mehrere Monate gedauert"] },
  ], "En una redacción", "Dos periodistas hablan de un artículo", [
    ["f", "Frau Dietz", "Die Recherche war schwierig. Der Informant blieb anonym.", "La investigación fue difícil. El informante permaneció anónimo."],
    ["m", "Herr Roth", "Gut, dass der Pressekodex uns leitet.", "Menos mal que el código de prensa nos guía."],
    ["f", "Frau Dietz", "Ja, ohne ihn wäre dieser Artikel nicht möglich.", "Sí, sin él este artículo no sería posible."],
  ], [
    ch("¿Qué dice Frau Dietz del informante?", ["Permaneció anónimo", "Dio su nombre", "No existe", "Cambió de opinión"], "«anonym»"),
    tf("Herr Roth cree que el código de prensa es inútil.", false, "«Gut, dass der Pressekodex uns leitet»"),
    ch("¿Cómo fue la investigación?", ["Difícil", "Fácil", "Corta", "Aburrida"], "«schwierig»"),
  ]),
  "politik-de": thema("partidos y gobierno", "🏛️", "Sumar palabras sobre gobierno y oposición.", ["Para entender las noticias políticas conviene conocer estas palabras sobre gobierno y oposición."], ["Gobierno y oposición."], [
    w("die Regierungspartei", "el partido de gobierno", "📢", "Die Regierungspartei verteidigt den Bundeshaushalt.", "El partido de gobierno defiende el presupuesto."),
    w("der Bundeshaushalt", "el presupuesto", "💰", "Der Bundeshaushalt wird im Herbst beschlossen.", "El presupuesto se aprueba en otoño."),
    w("die Regierungserklärung", "la declaración de gobierno", "🎤", "Die Regierungserklärung dauerte eine Stunde.", "La declaración de gobierno duró una hora."),
  ], [
    cz("Die ___ verteidigt die Pläne im Parlament.", "El partido de gobierno defiende los planes en el parlamento.", ["Regierungspartei", "Regierung", "Gewaltenteilung", "Wahlbeteiligung"], "Regierungspartei", "Contrapeso."),
    cz("Der ___ legt fest, wie viel Geld der Staat ausgibt.", "El presupuesto federal fija cuánto dinero gasta el Estado.", ["Bundeshaushalt", "Bundesrat", "Binnenmarkt", "Strompreis"], "Bundeshaushalt", "Finanzas públicas."),
    cz("In der ___ erklärt der Kanzler seine Ziele.", "En la declaración de gobierno el canciller explica sus objetivos.", ["Regierungserklärung", "Pressemitteilung", "Schlagzeile", "Zweitstimme"], "Regierungserklärung", "Discurso."),
    { kind: "build", es: "El partido de gobierno defiende el presupuesto", answer: "Die Regierungspartei verteidigt den Bundeshaushalt", extra: ["Regierung", "kritisieren", "Plan"] },
    { kind: "write", es: "Decí que el presupuesto se aprueba en otoño.", references: ["Der Bundeshaushalt wird im Herbst beschlossen", "Der Bundeshaushalt wird im Herbst verabschiedet"] },
  ], "En el noticiero", "Dos vecinos comentan una noticia", [
    ["f", "Frau Lenz", "Die Regierungspartei verteidigt den Bundeshaushalt scharf.", "El partido de gobierno defiende con firmeza el presupuesto."],
    ["m", "Herr Brandt", "Die Regierungserklärung dauerte über eine Stunde.", "La declaración de gobierno duró más de una hora."],
    ["f", "Frau Lenz", "Im Herbst wird der Bundeshaushalt beschlossen.", "En otoño se aprueba el presupuesto."],
  ], [
    ch("¿Qué defiende el partido de gobierno?", ["El presupuesto", "El clima", "El deporte", "La moneda"], "«den Bundeshaushalt»"),
    tf("La declaración de gobierno fue breve.", false, "«über eine Stunde»"),
    ch("¿Cuándo se aprueba el presupuesto?", ["En otoño", "En verano", "En invierno", "En primavera"], "«im Herbst»"),
  ]),
};

const F = {
  "geschichte-de": { prompt: "Escribí un texto corto sobre un momento histórico alemán que te parezca importante (el Muro, 1989, la memoria) y por qué merece recordarse.", focus: ["Mauerfall, Wende o Friedliche Revolution", "Erinnerungskultur, Denkmal o Gedenkstätte", "fechas en pasado (1961, 1989, 1990)"], minSentences: 5 },
  "nachhaltig-de": { prompt: "Contá qué hacés (o harías) en casa para vivir de forma más sostenible: energía, residuos y movilidad.", focus: ["Solaranlage, Wärmepumpe o Dämmung", "Pfandsystem, Mehrwegflasche o Recyclinghof", "Klimaziel o Energiewende"], minSentences: 5 },
  "arbeit-de": { prompt: "Describí un camino profesional posible en Alemania (formación dual, examen, maestro) y qué condiciones laborales te parecen importantes.", focus: ["duale Ausbildung, Lehrstelle o Gesellenprüfung", "Fachkräftemangel o Quereinsteiger", "Tarifvertrag, Vier-Tage-Woche o Mindestlohn"], minSentences: 5 },
  desinformation: { prompt: "Explicá cómo te informás y cómo reconocés una noticia falsa; qué pensás de los algoritmos y las burbujas de filtro.", focus: ["Falschmeldung, Faktencheck o Quellenkritik", "Algorithmus o Filterblase", "Medienkompetenz o Pressekodex"], minSentences: 5 },
  "politik-de": { prompt: "Explicá cómo funciona el voto en Alemania y qué te gustaría saber de la UE.", focus: ["Erststimme, Zweitstimme o Fünf-Prozent-Hürde", "Bundesrat, Föderalismus o Gewaltenteilung", "Niederlassungsfreiheit, Binnenmarkt o Währungsunion"], minSentences: 5 },
};

export const PACK_LEBEN_6: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
