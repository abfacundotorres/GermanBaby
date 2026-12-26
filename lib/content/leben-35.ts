// B1: reunión de padres, alimentación, plan de excursión, movilidad.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("elternabend-b1", "Reunión de padres", "🏫", "B1", "Hablar con docentes sobre el progreso de un hijo.", [
    lesson("b1-el-gespraech", "Una charla con la docente", "Preguntar por avances y cómo apoyar en casa.", "👩‍🏫", [
      v("Wir sind heute zum Elternabend eingeladen.", "Hoy estamos invitados a la reunión de padres.", "📩", "Wir sind heute zum Elternabend eingeladen. Er beginnt um sieben.", "Hoy estamos invitados a la reunión de padres. Empieza a las siete."),
      v("Ihr Sohn macht gute Fortschritte.", "Su hijo hace buenos progresos.", "📈", "Ihr Sohn macht gute Fortschritte. Besonders in Mathe.", "Su hijo hace buenos progresos. Sobre todo en matemática."),
      v("Er sollte sich im Unterricht mehr melden.", "Debería participar más en clase.", "🙋", "Er sollte sich im Unterricht mehr melden. Er ist oft zu still.", "Debería participar más en clase. A menudo está muy callado."),
      v("Wie kann ich ihn zu Hause unterstützen?", "¿Cómo puedo apoyarlo en casa?", "🏠", "Wie kann ich ihn zu Hause unterstützen? Ich habe abends Zeit.", "¿Cómo puedo apoyarlo en casa? Tengo tiempo a la noche."),
      v("Gibt es Fördermöglichkeiten an der Schule?", "¿Hay posibilidades de apoyo en la escuela?", "🎯", "Gibt es Fördermöglichkeiten an der Schule? Er braucht Hilfe in Deutsch.", "¿Hay posibilidades de apoyo en la escuela? Necesita ayuda en alemán."),
      v("Ich möchte einen Gesprächstermin vereinbaren.", "Quiero acordar una cita para conversar.", "📅", "Ich möchte einen Gesprächstermin vereinbaren. Gern nächste Woche.", "Quiero acordar una cita para conversar. Con gusto la semana próxima."),
    ], [
      cz("Ihr Sohn macht gute ___.", "Su hijo hace buenos progresos.", ["Fortschritte", "Gabeln", "Wolken", "Hunde"], "Fortschritte", "Avances."),
      cz("Er sollte sich im Unterricht mehr ___.", "Debería participar más en clase.", ["melden", "kochen", "baden", "malen"], "melden", "Levantar la mano."),
      cz("Wie kann ich ihn zu Hause ___?", "¿Cómo puedo apoyarlo en casa?", ["unterstützen", "essen", "tragen", "bauen"], "unterstützen", "Ayudar."),
      cz("Ich möchte einen Gesprächstermin ___.", "Quiero acordar una cita para conversar.", ["vereinbaren", "verbrennen", "verlieren", "vergessen"], "vereinbaren", "Acordar."),
      { kind: "build", es: "Su hijo hace buenos progresos", answer: "Ihr Sohn macht gute Fortschritte", extra: ["Euer", "machen", "schlechte"] },
      { kind: "write", es: "Preguntá cómo podés apoyarlo en casa.", references: ["Wie kann ich ihn zu Hause unterstützen", "Wie kann ich ihn zu Hause unterstützen?"] },
      { kind: "dictation", de: "Er sollte sich im Unterricht mehr melden", es: "Debería participar más en clase" },
      { kind: "speak", de: "Gibt es Fördermöglichkeiten an der Schule", es: "¿Hay posibilidades de apoyo en la escuela?" },
    ], "En la escuela", "Una docente y un padre", [
      ["f", "Frau Beck", "Guten Abend. Ihr Sohn macht gute Fortschritte. Er sollte sich im Unterricht mehr melden.", "Buenas noches. Su hijo hace buenos progresos. Debería participar más en clase."],
      ["m", "Herr Roth", "Danke. Wie kann ich ihn zu Hause unterstützen?", "Gracias. ¿Cómo puedo apoyarlo en casa?"],
      ["f", "Frau Beck", "Lesen Sie abends gemeinsam. Das hilft sehr.", "Lean juntos a la noche. Eso ayuda mucho."],
      ["m", "Herr Roth", "Gern. Gibt es Fördermöglichkeiten an der Schule?", "Con gusto. ¿Hay posibilidades de apoyo en la escuela?"],
    ], [
      ch("¿Cómo va el hijo?", ["Hace buenos progresos", "Repite el año", "Falta mucho", "Es muy distraído"], "«gute Fortschritte»"),
      ch("¿Qué debería hacer más en clase?", ["Participar", "Dormir", "Dibujar", "Callarse"], "«mehr melden»"),
      tf("La docente sugiere leer juntos a la noche.", true, "«abends gemeinsam»"),
    ], ["En las escuelas alemanas se usa «Elternabend» para la reunión general y «Elternsprechtag» para charlas individuales."], []),
  ], "Sos un/a docente alemán/a. Tratás de usted. Hablás con el usuario (padre o madre) sobre el progreso de su hijo y respondés sobre apoyo en casa y en la escuela.", "Guten Abend! Schön, dass Sie da sind.", "¡Buenas noches! Qué bueno que haya venido."),

  unit("ernaehrung-b1", "Comer con conciencia", "🥗", "B1", "Hablar de hábitos alimentarios y de cómo leer etiquetas.", [
    lesson("b1-er-essen", "Mis hábitos", "Contar qué evitás, qué elegís y por qué.", "🍎", [
      v("Ich ernähre mich bewusst.", "Me alimento con conciencia.", "🧠", "Ich ernähre mich bewusst. Ich lese die Etiketten.", "Me alimento con conciencia. Leo las etiquetas."),
      v("Ich verzichte auf Zucker.", "Evito el azúcar.", "🚫", "Ich verzichte auf Zucker. Der Kaffee schmeckt trotzdem gut.", "Evito el azúcar. El café igual tiene buen gusto."),
      v("Gemüse gehört zu jeder Mahlzeit.", "La verdura forma parte de cada comida.", "🥦", "Gemüse gehört zu jeder Mahlzeit. Das ist eine Regel bei uns.", "La verdura forma parte de cada comida. Es una regla en casa."),
      v("Fast Food ist bequem, aber ungesund.", "La comida rápida es cómoda, pero poco sana.", "🍔", "Fast Food ist bequem, aber ungesund. Ich esse es selten.", "La comida rápida es cómoda, pero poco sana. La como rara vez."),
      v("Ich koche lieber selbst, als zu bestellen.", "Prefiero cocinar yo mismo antes que pedir.", "👩‍🍳", "Ich koche lieber selbst, als zu bestellen. So weiß ich, was drin ist.", "Prefiero cocinar yo mismo antes que pedir. Así sé qué tiene."),
      v("Auf die Zutaten schaue ich genau.", "Miro con atención los ingredientes.", "🔍", "Auf die Zutaten schaue ich genau. Manchmal ist viel Zucker drin.", "Miro con atención los ingredientes. A veces tiene mucha azúcar."),
    ], [
      cz("Ich ___ mich bewusst.", "Me alimento con conciencia.", ["ernähre", "wasche", "kaufe", "tanze"], "ernähre", "Nutrirse."),
      cz("Ich ___ auf Zucker.", "Evito el azúcar.", ["verzichte", "warte", "male", "schlafe"], "verzichte", "Renunciar."),
      cz("Gemüse ___ zu jeder Mahlzeit.", "La verdura forma parte de cada comida.", ["gehört", "läuft", "singt", "schläft"], "gehört", "Pertenecer."),
      cz("Fast Food ist bequem, aber ___.", "La comida rápida es cómoda, pero poco sana.", ["ungesund", "unterwegs", "unbekannt", "ungefähr"], "ungesund", "Opuesto de sano."),
      { kind: "build", es: "Miro con atención los ingredientes", answer: "Auf die Zutaten schaue ich genau", extra: ["Der", "schauen", "nie"] },
      { kind: "write", es: "Decí que evitás el azúcar.", references: ["Ich verzichte auf Zucker", "Ich verzichte auf Zucker."] },
      { kind: "dictation", de: "Ich koche lieber selbst, als zu bestellen", es: "Prefiero cocinar yo mismo antes que pedir" },
      { kind: "speak", de: "Gemüse gehört zu jeder Mahlzeit", es: "La verdura forma parte de cada comida" },
    ], "En una cocina", "Dos amigos hablan de comida", [
      ["f", "Lea", "Ich ernähre mich bewusst. Ich verzichte auf Zucker.", "Me alimento con conciencia. Evito el azúcar."],
      ["m", "Tom", "Wirklich? Ich esse oft Fast Food. Es ist bequem, aber ungesund.", "¿En serio? Yo como seguido comida rápida. Es cómoda, pero poco sana."],
      ["f", "Lea", "Ich koche lieber selbst, als zu bestellen. Gemüse gehört zu jeder Mahlzeit.", "Prefiero cocinar yo misma antes que pedir. La verdura forma parte de cada comida."],
      ["m", "Tom", "Dann koche ich morgen mit dir.", "Entonces mañana cocino con vos."],
    ], [
      ch("¿Qué evita Lea?", ["El azúcar", "La carne", "El pan", "La leche"], "«auf Zucker»"),
      ch("¿Qué come Tom seguido?", ["Comida rápida", "Ensalada", "Sopa", "Fruta"], "«Fast Food»"),
      tf("Lea prefiere pedir comida.", false, "«koche lieber selbst»"),
    ], ["«Lieber … als …» sirve para decir qué preferís frente a otra opción."], []),
  ], "Sos un/a amigo/a alemán/a interesado/a en la alimentación. Tuteás (du). Preguntás al usuario qué come, qué evita y cómo elige sus alimentos.", "Hallo! Worauf achtest du beim Essen?", "¡Hola! ¿A qué prestás atención al comer?"),

  unit("ausflug-b1", "Planear una excursión", "🥾", "B1", "Coordinar horario, transporte y plan B para una salida.", [
    lesson("b1-au-plan", "Un día en el lago", "Fijar el encuentro, el transporte y un plan alternativo.", "🏞️", [
      v("Wir planen einen Ausflug an den See.", "Planeamos una excursión al lago.", "🏞️", "Wir planen einen Ausflug an den See. Das Wetter soll schön werden.", "Planeamos una excursión al lago. Se espera buen tiempo."),
      v("Wer fährt mit dem Auto?", "¿Quién va en auto?", "🚗", "Wer fährt mit dem Auto? Wir brauchen zwei Autos.", "¿Quién va en auto? Necesitamos dos autos."),
      v("Wir treffen uns um neun am Bahnhof.", "Nos encontramos a las nueve en la estación.", "📍", "Wir treffen uns um neun am Bahnhof. Bitte seid pünktlich.", "Nos encontramos a las nueve en la estación. Sean puntuales, por favor."),
      v("Wir nehmen Proviant mit.", "Llevamos provisiones.", "🥪", "Wir nehmen Proviant mit. Das spart Geld.", "Llevamos provisiones. Eso ahorra plata."),
      v("Wenn das Wetter schlecht ist, gehen wir ins Museum.", "Si el tiempo está feo, vamos al museo.", "🏛️", "Wenn das Wetter schlecht ist, gehen wir ins Museum. Das ist unser Plan B.", "Si el tiempo está feo, vamos al museo. Ese es nuestro plan B."),
      v("Wir sind spätestens um sechs zurück.", "Volvemos a más tardar a las seis.", "🔙", "Wir sind spätestens um sechs zurück. Die Kinder müssen früh ins Bett.", "Volvemos a más tardar a las seis. Los chicos tienen que acostarse temprano."),
    ], [
      cz("Wir ___ einen Ausflug an den See.", "Planeamos una excursión al lago.", ["planen", "waschen", "tragen", "malen"], "planen", "Preparar."),
      cz("Wir treffen uns um neun am ___.", "Nos encontramos a las nueve en la estación.", ["Bahnhof", "Gabel", "Hund", "Stuhl"], "Bahnhof", "Lugar de trenes."),
      cz("Wir nehmen ___ mit.", "Llevamos provisiones.", ["Proviant", "Wolken", "Autos", "Betten"], "Proviant", "Comida para el viaje."),
      cz("Wir sind spätestens um sechs ___.", "Volvemos a más tardar a las seis.", ["zurück", "heute", "gern", "schnell"], "zurück", "De regreso."),
      { kind: "build", es: "¿Quién va en auto?", answer: "Wer fährt mit dem Auto", extra: ["Was", "fahren", "Bus"] },
      { kind: "write", es: "Decí que se encuentran a las nueve en la estación.", references: ["Wir treffen uns um neun am Bahnhof", "Wir treffen uns um neun Uhr am Bahnhof"] },
      { kind: "dictation", de: "Wir planen einen Ausflug an den See", es: "Planeamos una excursión al lago" },
      { kind: "speak", de: "Wenn das Wetter schlecht ist, gehen wir ins Museum", es: "Si el tiempo está feo, vamos al museo" },
    ], "En un grupo de mensajes", "Dos amigos planifican", [
      ["f", "Eva", "Wir planen einen Ausflug an den See. Wir treffen uns um neun am Bahnhof.", "Planeamos una excursión al lago. Nos encontramos a las nueve en la estación."],
      ["m", "Jan", "Wer fährt mit dem Auto? Wir nehmen Proviant mit.", "¿Quién va en auto? Llevamos provisiones."],
      ["f", "Eva", "Ich fahre. Wenn das Wetter schlecht ist, gehen wir ins Museum.", "Yo manejo. Si el tiempo está feo, vamos al museo."],
      ["m", "Jan", "Gut. Wir sind spätestens um sechs zurück.", "Bien. Volvemos a más tardar a las seis."],
    ], [
      ch("¿Adónde van?", ["Al lago", "A la montaña", "Al cine", "A la playa"], "«an den See»"),
      ch("¿Dónde se encuentran?", ["En la estación", "En el lago", "En casa", "En la escuela"], "«am Bahnhof»"),
      tf("Si llueve, se quedan en casa.", false, "«ins Museum»"),
    ], ["Un plan B se expresa con «wenn … , dann …» o con «falls»."], []),
  ], "Sos un/a amigo/a alemán/a que organiza una excursión. Tuteás (du). Preguntás al usuario con qué puede colaborar y definís horario, transporte y plan B.", "Hallo! Kommst du am Samstag mit an den See?", "¡Hola! ¿Venís el sábado al lago?"),

  unit("mobilitaet-b1", "Moverse por la ciudad", "🚌", "B1", "Comparar auto y transporte público con argumentos.", [
    lesson("b1-mo-vergleich", "Auto o transporte público", "Defender un medio de transporte y comparar costos.", "🚦", [
      v("Ich nehme lieber die Bahn.", "Prefiero tomar el tren.", "🚆", "Ich nehme lieber die Bahn. Dann kann ich lesen.", "Prefiero tomar el tren. Así puedo leer."),
      v("Das öffentliche Verkehrsnetz ist gut ausgebaut.", "La red de transporte público está bien desarrollada.", "🗺️", "Das öffentliche Verkehrsnetz ist gut ausgebaut. Alle zehn Minuten fährt ein Bus.", "La red de transporte público está bien desarrollada. Cada diez minutos pasa un colectivo."),
      v("Mit dem Auto ist man flexibler.", "Con el auto uno es más flexible.", "🚗", "Mit dem Auto ist man flexibler. Man hängt nicht vom Fahrplan ab.", "Con el auto uno es más flexible. No se depende de los horarios."),
      v("Die Parkplatzsuche kostet viel Zeit.", "La búsqueda de estacionamiento lleva mucho tiempo.", "🅿️", "Die Parkplatzsuche kostet viel Zeit. Oft dauert sie zwanzig Minuten.", "La búsqueda de estacionamiento lleva mucho tiempo. A menudo dura veinte minutos."),
      v("Ein Jobticket ist günstiger als ein Auto.", "Un abono laboral es más barato que un auto.", "🎫", "Ein Jobticket ist günstiger als ein Auto. Die Firma bezahlt einen Teil.", "Un abono laboral es más barato que un auto. La empresa paga una parte."),
      v("Auf dem Land ist man auf ein Auto angewiesen.", "En el campo uno depende de un auto.", "🌾", "Auf dem Land ist man auf ein Auto angewiesen. Der Bus fährt selten.", "En el campo uno depende de un auto. El colectivo pasa pocas veces."),
    ], [
      cz("Ich nehme ___ die Bahn.", "Prefiero tomar el tren.", ["lieber", "gestern", "leise", "blau"], "lieber", "Preferencia."),
      cz("Mit dem Auto ist man ___.", "Con el auto uno es más flexible.", ["flexibler", "blauer", "süßer", "leiser"], "flexibler", "Comparativo."),
      cz("Die ___ kostet viel Zeit.", "La búsqueda de estacionamiento lleva mucho tiempo.", ["Parkplatzsuche", "Gabel", "Tasche", "Jacke"], "Parkplatzsuche", "Buscar donde dejar el auto."),
      cz("Auf dem Land ist man auf ein Auto ___.", "En el campo uno depende de un auto.", ["angewiesen", "angezogen", "angemalt", "angekocht"], "angewiesen", "Depender."),
      { kind: "build", es: "Un abono laboral es más barato que un auto", answer: "Ein Jobticket ist günstiger als ein Auto", extra: ["Eine", "sind", "teurer"] },
      { kind: "write", es: "Decí que preferís tomar el tren.", references: ["Ich nehme lieber die Bahn", "Ich fahre lieber mit der Bahn"] },
      { kind: "dictation", de: "Die Parkplatzsuche kostet viel Zeit", es: "La búsqueda de estacionamiento lleva mucho tiempo" },
      { kind: "speak", de: "Das öffentliche Verkehrsnetz ist gut ausgebaut", es: "La red de transporte público está bien desarrollada" },
    ], "En el trabajo", "Dos colegas comparan", [
      ["m", "Herr Said", "Ich nehme lieber die Bahn. Das öffentliche Verkehrsnetz ist gut ausgebaut.", "Prefiero tomar el tren. La red de transporte público está bien desarrollada."],
      ["f", "Frau Lenz", "Mit dem Auto ist man flexibler. Aber die Parkplatzsuche kostet viel Zeit.", "Con el auto uno es más flexible. Pero la búsqueda de estacionamiento lleva mucho tiempo."],
      ["m", "Herr Said", "Ein Jobticket ist günstiger als ein Auto.", "Un abono laboral es más barato que un auto."],
      ["f", "Frau Lenz", "Stimmt. Auf dem Land ist man aber auf ein Auto angewiesen.", "Es verdad. Pero en el campo uno depende de un auto."],
    ], [
      ch("¿Qué prefiere Herr Said?", ["El tren", "El auto", "La bici", "Caminar"], "«lieber die Bahn»"),
      ch("¿Qué ventaja ve Frau Lenz en el auto?", ["Más flexibilidad", "Más baratura", "Menos ruido", "Menos tráfico"], "«flexibler»"),
      tf("Un abono laboral es más caro que un auto.", false, "«günstiger»"),
    ], ["«Lieber» y «am liebsten» son las formas de comparativo y superlativo de «gern»."], []),
  ], "Sos un/a colega alemán/a. Tratás de usted. Debatís con el usuario sobre auto vs. transporte público, con ventajas y costos.", "Guten Morgen! Wie kommen Sie zur Arbeit?", "¡Buen día! ¿Cómo llega usted al trabajo?"),
];

const R: Record<string, Lesson> = {
  "elternabend-b1": reading("Am Elternabend", "Leer sobre una reunión de padres.", [], [], "Ein Gespräch mit der Lehrerin",
    ["Herr Roth geht zum Elternabend in der Schule seines Sohnes. Frau Beck sagt, sein Sohn macht gute Fortschritte, besonders in Mathe. Er sollte sich im Unterricht aber mehr melden, denn er ist oft zu still.", "Herr Roth fragt, wie er seinen Sohn zu Hause unterstützen kann. Frau Beck empfiehlt, abends gemeinsam zu lesen. Er fragt auch nach Fördermöglichkeiten in Deutsch. Zum Schluss möchte er einen Gesprächstermin vereinbaren."],
    ["El señor Roth va a la reunión de padres en la escuela de su hijo. La señora Beck dice que su hijo hace buenos progresos, sobre todo en matemática. Pero debería participar más en clase, porque a menudo está muy callado.", "El señor Roth pregunta cómo puede apoyar a su hijo en casa. La señora Beck recomienda leer juntos a la noche. También pregunta por posibilidades de apoyo en alemán. Al final quiere acordar una cita para conversar."],
    [{ type: "choice", q: "¿En qué materia avanza el hijo?", options: ["Matemática", "Música", "Deportes", "Arte"], answer: "Matemática", why: "«besonders in Mathe»" },
     { type: "choice", q: "¿Qué debería hacer más en clase?", options: ["Participar", "Dormir", "Dibujar", "Callarse"], answer: "Participar", why: "«mehr melden»" },
     { type: "choice", q: "¿Qué recomienda la docente?", options: ["Leer juntos a la noche", "Mirar tele", "Estudiar solo", "Jugar más"], answer: "Leer juntos a la noche", why: "«abends gemeinsam zu lesen»" },
     { type: "tf", q: "El hijo está muy mal en todas las materias.", answer: false, why: "«gute Fortschritte»" },
     { type: "tf", q: "Herr Roth pregunta por apoyo en alemán.", answer: true, why: "«Fördermöglichkeiten in Deutsch»" },
     { type: "tf", q: "Herr Roth no quiere otra charla.", answer: false, why: "«Gesprächstermin vereinbaren»" }]),
  "ernaehrung-b1": reading("Bewusst essen", "Leer sobre hábitos alimentarios.", [], [], "Zwei Freunde in der Küche",
    ["Lea ernährt sich bewusst. Sie verzichtet auf Zucker und liest die Etiketten genau. Gemüse gehört bei ihr zu jeder Mahlzeit. Sie kocht lieber selbst, als zu bestellen, denn so weiß sie, was drin ist.", "Tom isst oft Fast Food. Er sagt, es ist bequem, aber ungesund. Lea schaut genau auf die Zutaten, weil manchmal viel Zucker drin ist. Am Ende beschließen sie, morgen zusammen zu kochen."],
    ["Lea cuida lo que come. Evita el azúcar y lee las etiquetas con atención. La verdura forma parte de cada una de sus comidas. Prefiere cocinar ella misma antes que pedir, porque así sabe qué tiene.", "Tom come seguido comida rápida. Dice que es cómoda, pero poco sana. Lea mira con atención los ingredientes, porque a veces tienen mucha azúcar. Al final deciden cocinar juntos mañana."],
    [{ type: "choice", q: "¿Qué evita Lea?", options: ["El azúcar", "La carne", "El pan", "La leche"], answer: "El azúcar", why: "«verzichtet auf Zucker»" },
     { type: "choice", q: "¿Qué forma parte de cada comida?", options: ["La verdura", "El postre", "La pizza", "El helado"], answer: "La verdura", why: "«Gemüse gehört bei ihr zu jeder Mahlzeit»" },
     { type: "choice", q: "¿Qué deciden al final?", options: ["Cocinar juntos", "Pedir comida", "No comer", "Ir a un restaurante"], answer: "Cocinar juntos", why: "«zusammen zu kochen»" },
     { type: "tf", q: "Tom come comida sana todos los días.", answer: false, why: "«oft Fast Food»" },
     { type: "tf", q: "Lea lee las etiquetas.", answer: true, why: "«liest die Etiketten»" },
     { type: "tf", q: "Lea prefiere pedir antes que cocinar.", answer: false, why: "«kocht lieber selbst»" }]),
  "ausflug-b1": reading("Ein Tag am See", "Leer sobre la planificación de una excursión.", [], [], "Eine Nachricht an die Gruppe",
    ["Eva und Jan planen einen Ausflug an den See. Sie treffen sich um neun am Bahnhof. Jan fragt, wer mit dem Auto fährt. Eva übernimmt das und sagt, sie nehmen Proviant mit.", "Wenn das Wetter schlecht ist, gehen sie ins Museum. Das ist ihr Plan B. Sie sind spätestens um sechs zurück, weil die Kinder früh ins Bett müssen. Alle freuen sich auf den Samstag."],
    ["Eva y Jan planean una excursión al lago. Se encuentran a las nueve en la estación. Jan pregunta quién va en auto. Eva se ocupa de eso y dice que llevan provisiones.", "Si el tiempo está feo, van al museo. Ese es su plan B. Vuelven a más tardar a las seis, porque los chicos tienen que acostarse temprano. Todos esperan con ganas el sábado."],
    [{ type: "choice", q: "¿Adónde van?", options: ["Al lago", "A la montaña", "Al cine", "A la playa"], answer: "Al lago", why: "«an den See»" },
     { type: "choice", q: "¿Dónde se encuentran?", options: ["En la estación", "En el lago", "En casa", "En la escuela"], answer: "En la estación", why: "«am Bahnhof»" },
     { type: "choice", q: "¿Cuál es el plan B?", options: ["Ir al museo", "Quedarse en casa", "Ir al cine", "Cancelar"], answer: "Ir al museo", why: "«ins Museum»" },
     { type: "tf", q: "Vuelven de madrugada.", answer: false, why: "«spätestens um sechs»" },
     { type: "tf", q: "Llevan provisiones.", answer: true, why: "«Proviant»" },
     { type: "tf", q: "Eva maneja.", answer: true, why: "«übernimmt das»" }]),
  "mobilitaet-b1": reading("Auto oder Bahn?", "Leer sobre medios de transporte.", [], [], "Ein Gespräch im Büro",
    ["Herr Said nimmt lieber die Bahn. Das öffentliche Verkehrsnetz ist gut ausgebaut, und alle zehn Minuten fährt ein Bus. In der Bahn kann er lesen. Ein Jobticket ist außerdem günstiger als ein Auto, weil die Firma einen Teil bezahlt.", "Frau Lenz findet, mit dem Auto ist man flexibler. Aber die Parkplatzsuche kostet viel Zeit. Sie gibt zu, dass man auf dem Land auf ein Auto angewiesen ist, weil der Bus dort selten fährt."],
    ["El señor Said prefiere tomar el tren. La red de transporte público está bien desarrollada y cada diez minutos pasa un colectivo. En el tren puede leer. Además un abono laboral es más barato que un auto, porque la empresa paga una parte.", "La señora Lenz opina que con el auto uno es más flexible. Pero la búsqueda de estacionamiento lleva mucho tiempo. Admite que en el campo uno depende de un auto, porque el colectivo pasa pocas veces."],
    [{ type: "choice", q: "¿Qué prefiere Herr Said?", options: ["El tren", "El auto", "La bici", "Caminar"], answer: "El tren", why: "«lieber die Bahn»" },
     { type: "choice", q: "¿Cada cuánto pasa un colectivo?", options: ["Cada diez minutos", "Cada día", "Cada hora", "Nunca"], answer: "Cada diez minutos", why: "«alle zehn Minuten»" },
     { type: "choice", q: "¿Qué lleva mucho tiempo según Frau Lenz?", options: ["Buscar estacionamiento", "Cargar nafta", "Lavar el auto", "Cruzar la calle"], answer: "Buscar estacionamiento", why: "«Parkplatzsuche»" },
     { type: "tf", q: "En el campo el colectivo pasa seguido.", answer: false, why: "«selten»" },
     { type: "tf", q: "La empresa paga una parte del abono.", answer: true, why: "«Firma … einen Teil»" },
     { type: "tf", q: "Frau Lenz niega todas las desventajas del auto.", answer: false, why: "«kostet viel Zeit»" }]),
};

const P: Record<string, Lesson> = {
  "elternabend-b1": practice("reunión de padres", "Repasar la reunión de padres con situaciones nuevas.", [
    pcz("Ihre Tochter macht gute ___.", "Su hija hace buenos progresos.", ["Fortschritte", "Gabeln", "Wolken", "Hunde"], "Fortschritte", "Avances."),
    pcz("Sie sollte sich im Unterricht mehr ___.", "Debería participar más en clase.", ["melden", "kochen", "baden", "malen"], "melden", "Participar."),
    pcz("Ich möchte einen Gesprächstermin ___.", "Quiero acordar una cita para conversar.", ["vereinbaren", "verbrennen", "verlieren", "vergessen"], "vereinbaren", "Acordar."),
    qz("¿Qué significa «Elternabend»?", ["reunión de padres", "fiesta escolar", "examen", "viaje de estudios"], "reunión de padres", "Encuentro con docentes."),
    { kind: "build", es: "¿Cómo puedo apoyarla en casa?", answer: "Wie kann ich sie zu Hause unterstützen", extra: ["Wer", "ihn", "Schule"] },
    { kind: "write", es: "Preguntá si hay apoyo en la escuela.", references: ["Gibt es Fördermöglichkeiten an der Schule", "Gibt es Fördermöglichkeiten an der Schule?"] },
    { kind: "dictation", de: "Wir sind heute zum Elternabend eingeladen", es: "Hoy estamos invitados a la reunión de padres" },
    { kind: "speak", de: "Ihre Tochter macht gute Fortschritte", es: "Su hija hace buenos progresos" },
  ], "En la escuela", "Una docente y una madre", [
    ["f", "Frau Aydin", "Guten Abend. Wie macht sich meine Tochter?", "Buenas noches. ¿Cómo le va a mi hija?"],
    ["m", "Herr Neumann", "Ihre Tochter macht gute Fortschritte. Sie sollte sich im Unterricht mehr melden.", "Su hija hace buenos progresos. Debería participar más en clase."],
    ["f", "Frau Aydin", "Wie kann ich sie zu Hause unterstützen?", "¿Cómo puedo apoyarla en casa?"],
    ["m", "Herr Neumann", "Lesen Sie gemeinsam. Das reicht schon.", "Lean juntas. Con eso alcanza."],
  ], [
    ch("¿Cómo le va a la hija?", ["Hace buenos progresos", "Repite", "Falta mucho", "Tiene mala conducta"], "«gute Fortschritte»"),
    ch("¿Qué sugiere el docente?", ["Leer juntas", "Mirar tele", "Dormir más", "Nada"], "«Lesen Sie gemeinsam»"),
    tf("La madre no pregunta nada.", false, "«Wie kann ich sie zu Hause unterstützen?»"),
  ]),
  "ernaehrung-b1": practice("alimentación", "Repasar hábitos alimentarios con situaciones nuevas.", [
    pcz("Ich ___ mich bewusst.", "Me alimento con conciencia.", ["ernähre", "wasche", "kaufe", "tanze"], "ernähre", "Nutrirse."),
    pcz("Ich ___ auf Süßes.", "Evito lo dulce.", ["verzichte", "warte", "male", "schlafe"], "verzichte", "Renunciar."),
    pcz("Fast Food ist bequem, aber ___.", "La comida rápida es cómoda, pero poco sana.", ["ungesund", "unterwegs", "unbekannt", "ungefähr"], "ungesund", "Opuesto de sano."),
    qz("¿Qué significa «Zutaten»?", ["ingredientes", "cubiertos", "platos", "mesas"], "ingredientes", "Lo que lleva una receta."),
    { kind: "build", es: "Prefiero cocinar yo misma antes que pedir", answer: "Ich koche lieber selbst, als zu bestellen", extra: ["Du", "kochst", "nie"] },
    { kind: "write", es: "Decí que la verdura forma parte de cada comida.", references: ["Gemüse gehört zu jeder Mahlzeit", "Gemüse gehört zu jedem Essen"] },
    { kind: "dictation", de: "Auf die Zutaten schaue ich genau", es: "Miro con atención los ingredientes" },
    { kind: "speak", de: "Ich ernähre mich bewusst", es: "Me alimento con conciencia" },
  ], "En el supermercado", "Dos clientes comparan etiquetas", [
    ["f", "Eva", "Ich ernähre mich bewusst. Auf die Zutaten schaue ich genau.", "Me alimento con conciencia. Miro con atención los ingredientes."],
    ["m", "Jan", "Ich verzichte auf Süßes, aber Fast Food esse ich noch.", "Evito lo dulce, pero todavía como comida rápida."],
    ["f", "Eva", "Fast Food ist bequem, aber ungesund.", "La comida rápida es cómoda, pero poco sana."],
    ["m", "Jan", "Du hast recht. Ich koche mehr selbst.", "Tenés razón. Voy a cocinar más yo mismo."],
  ], [
    ch("¿A qué presta atención Eva?", ["A los ingredientes", "Al precio", "Al color", "A la marca"], "«Zutaten»"),
    ch("¿Qué evita Jan?", ["Lo dulce", "El pan", "La carne", "El agua"], "«Süßes»"),
    tf("Jan decide cocinar más.", true, "«Ich koche mehr selbst»"),
  ]),
  "ausflug-b1": practice("excursión", "Repasar la excursión con situaciones nuevas.", [
    pcz("Wir ___ einen Ausflug in die Berge.", "Planeamos una excursión a la montaña.", ["planen", "waschen", "tragen", "malen"], "planen", "Preparar."),
    pcz("Wir nehmen ___ mit.", "Llevamos provisiones.", ["Proviant", "Wolken", "Autos", "Betten"], "Proviant", "Comida para el viaje."),
    pcz("Wir sind spätestens um sechs ___.", "Volvemos a más tardar a las seis.", ["zurück", "heute", "gern", "schnell"], "zurück", "De regreso."),
    qz("¿Qué significa «Plan B»?", ["plan alternativo", "plan principal", "plan secreto", "plan viejo"], "plan alternativo", "Si el primero falla."),
    { kind: "build", es: "Nos encontramos a las nueve en la estación", answer: "Wir treffen uns um neun am Bahnhof", extra: ["Ihr", "trefft", "zehn"] },
    { kind: "write", es: "Preguntá quién va en auto.", references: ["Wer fährt mit dem Auto", "Wer fährt mit dem Auto?"] },
    { kind: "dictation", de: "Wenn das Wetter schlecht ist, gehen wir ins Museum", es: "Si el tiempo está feo, vamos al museo" },
    { kind: "speak", de: "Wir planen einen Ausflug an den See", es: "Planeamos una excursión al lago" },
  ], "En un chat", "Dos compañeros de trabajo", [
    ["m", "Tom", "Wir planen einen Ausflug in die Berge. Wer fährt mit dem Auto?", "Planeamos una excursión a la montaña. ¿Quién va en auto?"],
    ["f", "Lea", "Ich. Wir nehmen Proviant mit.", "Yo. Llevamos provisiones."],
    ["m", "Tom", "Wir treffen uns um neun am Bahnhof.", "Nos encontramos a las nueve en la estación."],
    ["f", "Lea", "Gut. Wir sind spätestens um sechs zurück.", "Bien. Volvemos a más tardar a las seis."],
  ], [
    ch("¿Adónde van?", ["A la montaña", "Al lago", "Al cine", "A la playa"], "«in die Berge»"),
    ch("¿Quién maneja?", ["Lea", "Tom", "Nadie", "Un vecino"], "«Ich»"),
    tf("Vuelven a las seis como máximo.", true, "«spätestens um sechs»"),
  ]),
  "mobilitaet-b1": practice("movilidad", "Repasar auto y transporte público con situaciones nuevas.", [
    pcz("Ich fahre ___ mit dem Bus.", "Prefiero viajar en colectivo.", ["lieber", "gestern", "leise", "blau"], "lieber", "Preferencia."),
    pcz("Mit dem Auto ist man ___.", "Con el auto uno es más flexible.", ["flexibler", "blauer", "süßer", "leiser"], "flexibler", "Comparativo."),
    pcz("Auf dem Land ist man auf ein Auto ___.", "En el campo uno depende de un auto.", ["angewiesen", "angezogen", "angemalt", "angekocht"], "angewiesen", "Depender."),
    qz("¿Qué significa «Jobticket»?", ["abono laboral", "multa", "pasaje aéreo", "estacionamiento"], "abono laboral", "Abono con ayuda de la empresa."),
    { kind: "build", es: "La búsqueda de estacionamiento lleva mucho tiempo", answer: "Die Parkplatzsuche kostet viel Zeit", extra: ["Der", "kosten", "wenig"] },
    { kind: "write", es: "Decí que la red de transporte está bien desarrollada.", references: ["Das öffentliche Verkehrsnetz ist gut ausgebaut", "Das Verkehrsnetz ist gut ausgebaut"] },
    { kind: "dictation", de: "Ein Jobticket ist günstiger als ein Auto", es: "Un abono laboral es más barato que un auto" },
    { kind: "speak", de: "Ich nehme lieber die Bahn", es: "Prefiero tomar el tren" },
  ], "En la parada", "Dos vecinos conversan", [
    ["f", "Eva", "Ich fahre lieber mit dem Bus. Die Parkplatzsuche kostet viel Zeit.", "Prefiero viajar en colectivo. La búsqueda de estacionamiento lleva mucho tiempo."],
    ["m", "Jan", "Mit dem Auto ist man flexibler.", "Con el auto uno es más flexible."],
    ["f", "Eva", "Aber ein Jobticket ist günstiger.", "Pero un abono laboral es más barato."],
    ["m", "Jan", "Da hast du recht.", "Ahí tenés razón."],
  ], [
    ch("¿Qué prefiere Eva?", ["El colectivo", "El auto", "La bici", "Caminar"], "«lieber mit dem Bus»"),
    ch("¿Qué es más barato?", ["El abono laboral", "El auto", "El taxi", "El avión"], "«Jobticket»"),
    tf("Jan le da la razón a Eva.", true, "«Da hast du recht»"),
  ]),
};

const L: Record<string, Lesson> = {
  "elternabend-b1": listening("una charla larga en la reunión de padres", "Seguir una charla larga entre docente y padre.", "En la escuela", "Una docente y un padre", [
    ["f", "Frau Beck", "Guten Abend, Herr Roth. Schön, dass Sie gekommen sind.", "Buenas noches, señor Roth. Qué bueno que haya venido."],
    ["m", "Herr Roth", "Guten Abend. Wie macht sich mein Sohn?", "Buenas noches. ¿Cómo le va a mi hijo?"],
    ["f", "Frau Beck", "Ihr Sohn macht gute Fortschritte, besonders in Mathe.", "Su hijo hace buenos progresos, sobre todo en matemática."],
    ["m", "Herr Roth", "Das freut mich. Und sonst?", "Me alegra. ¿Y en lo demás?"],
    ["f", "Frau Beck", "Er sollte sich im Unterricht mehr melden. Er ist oft zu still.", "Debería participar más en clase. A menudo está muy callado."],
    ["m", "Herr Roth", "Wie kann ich ihn zu Hause unterstützen?", "¿Cómo puedo apoyarlo en casa?"],
    ["f", "Frau Beck", "Lesen Sie abends gemeinsam und sprechen Sie über das Buch.", "Lean juntos a la noche y conversen sobre el libro."],
    ["m", "Herr Roth", "Das kann ich machen. In Deutsch hat er Probleme.", "Eso puedo hacerlo. En alemán tiene problemas."],
    ["f", "Frau Beck", "Wir haben dafür eine Förderstunde am Donnerstag.", "Tenemos para eso una hora de apoyo los jueves."],
    ["m", "Herr Roth", "Gibt es Fördermöglichkeiten auch in den Ferien?", "¿Hay posibilidades de apoyo también en las vacaciones?"],
    ["f", "Frau Beck", "Ja, einen Sommerkurs im August.", "Sí, un curso de verano en agosto."],
    ["m", "Herr Roth", "Gut. Ich möchte einen Gesprächstermin vereinbaren.", "Bien. Quiero acordar una cita para conversar."],
  ], [
    ch("¿En qué materia avanza el hijo?", ["Matemática", "Música", "Deportes", "Arte"], "«besonders in Mathe»"),
    ch("¿Qué recomienda la docente en casa?", ["Leer juntos a la noche", "Mirar tele", "Estudiar solo", "Jugar más"], "«abends gemeinsam»"),
    ch("¿Cuándo es la hora de apoyo?", ["Los jueves", "Los lunes", "Los domingos", "Nunca"], "«am Donnerstag»"),
    ch("¿Qué curso hay en verano?", ["Uno en agosto", "Uno en enero", "Ninguno", "Uno en mayo"], "«Sommerkurs im August»"),
    tf("El hijo tiene problemas en alemán.", true, "«In Deutsch hat er Probleme»"),
    tf("Herr Roth no quiere otra charla.", false, "«Gesprächstermin vereinbaren»"),
  ]),
  "ernaehrung-b1": listening("una charla larga sobre alimentación", "Seguir una charla larga sobre hábitos alimentarios.", "En la cocina", "Dos amigos conversan", [
    ["m", "Tom", "Lea, du isst fast nie Süßes. Warum?", "Lea, casi nunca comés dulces. ¿Por qué?"],
    ["f", "Lea", "Ich verzichte auf Zucker. Ich ernähre mich bewusst.", "Evito el azúcar. Me alimento con conciencia."],
    ["m", "Tom", "Ist das nicht schwer?", "¿No es difícil?"],
    ["f", "Lea", "Am Anfang ja. Jetzt schmeckt mir Kaffee ohne Zucker besser.", "Al principio sí. Ahora el café sin azúcar me gusta más."],
    ["m", "Tom", "Ich esse oft Fast Food. Es ist bequem.", "Yo como seguido comida rápida. Es cómoda."],
    ["f", "Lea", "Aber ungesund. Ich koche lieber selbst, als zu bestellen.", "Pero poco sana. Prefiero cocinar yo misma antes que pedir."],
    ["m", "Tom", "Hast du dafür genug Zeit?", "¿Tenés tiempo suficiente para eso?"],
    ["f", "Lea", "Ja, ich plane am Sonntag die Woche.", "Sí, planifico la semana el domingo."],
    ["m", "Tom", "Und was kochst du?", "¿Y qué cocinás?"],
    ["f", "Lea", "Gemüse gehört bei mir zu jeder Mahlzeit.", "La verdura forma parte de cada una de mis comidas."],
    ["m", "Tom", "Worauf achtest du beim Einkaufen?", "¿A qué prestás atención al comprar?"],
    ["f", "Lea", "Auf die Zutaten schaue ich genau. Manchmal ist viel Zucker drin.", "Miro con atención los ingredientes. A veces tiene mucha azúcar."],
  ], [
    ch("¿Qué evita Lea?", ["El azúcar", "La carne", "El pan", "La leche"], "«auf Zucker»"),
    ch("¿Cuándo planifica la semana?", ["El domingo", "El lunes", "El viernes", "Nunca"], "«am Sonntag»"),
    ch("¿Qué forma parte de cada comida?", ["La verdura", "El postre", "La pizza", "El helado"], "«Gemüse»"),
    ch("¿A qué presta atención al comprar?", ["A los ingredientes", "Al color", "Al envase", "A la marca"], "«Zutaten»"),
    tf("Tom cocina siempre en casa.", false, "«Fast Food»"),
    tf("A Lea ahora le gusta el café sin azúcar.", true, "«schmeckt mir … besser»"),
  ]),
  "ausflug-b1": listening("una charla larga de planificación", "Seguir una charla larga sobre una excursión.", "En un chat de voz", "Dos amigos planifican", [
    ["f", "Eva", "Hast du Lust auf einen Ausflug am Samstag?", "¿Tenés ganas de una excursión el sábado?"],
    ["m", "Jan", "Gern! Wohin denn?", "¡Con gusto! ¿Adónde?"],
    ["f", "Eva", "Wir planen einen Ausflug an den See.", "Planeamos una excursión al lago."],
    ["m", "Jan", "Super. Wann treffen wir uns?", "Genial. ¿Cuándo nos encontramos?"],
    ["f", "Eva", "Wir treffen uns um neun am Bahnhof.", "Nos encontramos a las nueve en la estación."],
    ["m", "Jan", "Wer fährt mit dem Auto?", "¿Quién va en auto?"],
    ["f", "Eva", "Ich fahre. Du kannst den Proviant mitbringen.", "Yo manejo. Vos podés traer las provisiones."],
    ["m", "Jan", "Kein Problem. Was ist, wenn es regnet?", "No hay problema. ¿Qué pasa si llueve?"],
    ["f", "Eva", "Wenn das Wetter schlecht ist, gehen wir ins Museum.", "Si el tiempo está feo, vamos al museo."],
    ["m", "Jan", "Gute Idee. Wie lange bleiben wir?", "Buena idea. ¿Cuánto tiempo nos quedamos?"],
    ["f", "Eva", "Wir sind spätestens um sechs zurück.", "Volvemos a más tardar a las seis."],
    ["m", "Jan", "Perfekt. Ich freue mich!", "Perfecto. ¡Tengo ganas!"],
  ], [
    ch("¿Adónde van?", ["Al lago", "A la montaña", "Al cine", "A la playa"], "«an den See»"),
    ch("¿Cuándo se encuentran?", ["A las nueve", "A las seis", "A las doce", "A las tres"], "«um neun»"),
    ch("¿Qué trae Jan?", ["Las provisiones", "El auto", "Las entradas", "El mapa"], "«Proviant»"),
    ch("¿Cuál es el plan B?", ["Ir al museo", "Quedarse en casa", "Ir al cine", "Cancelar"], "«ins Museum»"),
    tf("Vuelven a las seis como máximo.", true, "«spätestens um sechs»"),
    tf("Jan maneja el auto.", false, "«Ich fahre»"),
  ]),
  "mobilitaet-b1": listening("un debate largo sobre movilidad", "Seguir un debate largo sobre transporte.", "En el trabajo", "Dos colegas debaten", [
    ["f", "Frau Lenz", "Herr Said, wie kommen Sie zur Arbeit?", "Señor Said, ¿cómo llega al trabajo?"],
    ["m", "Herr Said", "Ich nehme lieber die Bahn.", "Prefiero tomar el tren."],
    ["f", "Frau Lenz", "Warum nicht mit dem Auto?", "¿Por qué no en auto?"],
    ["m", "Herr Said", "Die Parkplatzsuche kostet viel Zeit. Und das Verkehrsnetz ist gut ausgebaut.", "La búsqueda de estacionamiento lleva mucho tiempo. Y la red de transporte está bien desarrollada."],
    ["f", "Frau Lenz", "Aber mit dem Auto ist man flexibler.", "Pero con el auto uno es más flexible."],
    ["m", "Herr Said", "Stimmt, aber dafür ist es teurer.", "Es cierto, pero es más caro."],
    ["f", "Frau Lenz", "Wie viel kostet Sie die Bahn?", "¿Cuánto le cuesta el tren?"],
    ["m", "Herr Said", "Ich habe ein Jobticket. Es ist günstiger als ein Auto.", "Tengo un abono laboral. Es más barato que un auto."],
    ["f", "Frau Lenz", "Wer bezahlt das?", "¿Quién lo paga?"],
    ["m", "Herr Said", "Die Firma bezahlt einen Teil.", "La empresa paga una parte."],
    ["f", "Frau Lenz", "Auf dem Land ist man aber auf ein Auto angewiesen.", "Pero en el campo uno depende de un auto."],
    ["m", "Herr Said", "Ja, das gebe ich zu.", "Sí, eso lo admito."],
  ], [
    ch("¿Qué prefiere Herr Said?", ["El tren", "El auto", "La bici", "Caminar"], "«lieber die Bahn»"),
    ch("¿Qué lleva mucho tiempo?", ["Buscar estacionamiento", "Cargar nafta", "Lavar el auto", "Cruzar"], "«Parkplatzsuche»"),
    ch("¿Quién paga una parte del abono?", ["La empresa", "El Estado", "Nadie", "Un amigo"], "«Die Firma»"),
    ch("¿Cuándo hace falta el auto?", ["En el campo", "En la ciudad", "En el aeropuerto", "Nunca"], "«auf dem Land»"),
    tf("Herr Said admite que en el campo se necesita auto.", true, "«das gebe ich zu»"),
    tf("Un abono laboral es más caro que un auto.", false, "«günstiger»"),
  ]),
};

const T: Record<string, Lesson> = {
  "elternabend-b1": thema("palabras de escuela", "🎒", "Sumar palabras del ámbito escolar.", ["Estas palabras aparecen en la escuela."], ["Escuela."], [
    w("die Klassenlehrerin", "la docente de grado", "👩‍🏫", "Die Klassenlehrerin kennt jedes Kind.", "La docente de grado conoce a cada chico."),
    w("die Lernförderung", "el apoyo escolar", "📚", "Die Lernförderung findet am Nachmittag statt.", "El apoyo escolar se da por la tarde."),
    w("das Elterngespräch", "la charla con los padres", "🗣️", "Das Elterngespräch dauert zwanzig Minuten.", "La charla con los padres dura veinte minutos."),
  ], [
    cz("Die ___ kennt jedes Kind.", "La docente de grado conoce a cada chico.", ["Klassenlehrerin", "Lernförderung", "Elterngespräch", "Gabel"], "Klassenlehrerin", "Docente del curso."),
    cz("Die ___ findet am Nachmittag statt.", "El apoyo escolar se da por la tarde.", ["Lernförderung", "Klassenlehrerin", "Elterngespräch", "Suppe"], "Lernförderung", "Ayuda para aprender."),
    { kind: "build", es: "La charla con los padres dura veinte minutos", answer: "Das Elterngespräch dauert zwanzig Minuten", extra: ["Der", "dauern", "Stunden"] },
    { kind: "write", es: "Decí que el apoyo escolar se da por la tarde.", references: ["Die Lernförderung findet am Nachmittag statt", "Die Lernförderung ist am Nachmittag"] },
    { kind: "dictation", de: "Die Klassenlehrerin kennt jedes Kind", es: "La docente de grado conoce a cada chico" },
  ], "En la escuela", "Dos padres comentan", [
    ["m", "Herr Roth", "Die Klassenlehrerin kennt jedes Kind. Das Elterngespräch dauert zwanzig Minuten.", "La docente de grado conoce a cada chico. La charla con los padres dura veinte minutos."],
    ["f", "Frau Aydin", "Die Lernförderung findet am Nachmittag statt.", "El apoyo escolar se da por la tarde."],
    ["m", "Herr Roth", "Das ist praktisch.", "Qué práctico."],
  ], [
    ch("¿Cuánto dura la charla?", ["Veinte minutos", "Dos horas", "Un día", "Un minuto"], "«zwanzig Minuten»"),
    ch("¿Cuándo es el apoyo escolar?", ["Por la tarde", "Por la mañana", "De noche", "Nunca"], "«am Nachmittag»"),
    tf("A Herr Roth le parece práctico.", true, "«praktisch»"),
  ]),
  "ernaehrung-b1": thema("palabras de alimentación", "🏷️", "Sumar palabras de etiquetado y nutrición.", ["Estas palabras aparecen al leer etiquetas."], ["Nutrición."], [
    w("die Nährwerttabelle", "la tabla nutricional", "📊", "Die Nährwerttabelle steht auf der Rückseite.", "La tabla nutricional está en el dorso."),
    w("der Zuckerersatz", "el sustituto del azúcar", "🍬", "Der Zuckerersatz schmeckt anders.", "El sustituto del azúcar tiene otro gusto."),
    w("die Lebensmittelkennzeichnung", "el etiquetado de alimentos", "🔖", "Die Lebensmittelkennzeichnung ist Pflicht.", "El etiquetado de alimentos es obligatorio."),
  ], [
    cz("Die ___ steht auf der Rückseite.", "La tabla nutricional está en el dorso.", ["Nährwerttabelle", "Zuckerersatz", "Lebensmittelkennzeichnung", "Gabel"], "Nährwerttabelle", "Calorías y nutrientes."),
    cz("Der ___ schmeckt anders.", "El sustituto del azúcar tiene otro gusto.", ["Zuckerersatz", "Nährwerttabelle", "Lebensmittelkennzeichnung", "Suppe"], "Zuckerersatz", "Reemplaza lo dulce."),
    { kind: "build", es: "El etiquetado de alimentos es obligatorio", answer: "Die Lebensmittelkennzeichnung ist Pflicht", extra: ["Der", "sind", "frei"] },
    { kind: "write", es: "Decí que la tabla nutricional está en el dorso.", references: ["Die Nährwerttabelle steht auf der Rückseite", "Die Nährwerttabelle ist auf der Rückseite"] },
    { kind: "dictation", de: "Der Zuckerersatz schmeckt anders", es: "El sustituto del azúcar tiene otro gusto" },
  ], "En el supermercado", "Dos clientes leen un envase", [
    ["f", "Lea", "Die Nährwerttabelle steht auf der Rückseite.", "La tabla nutricional está en el dorso."],
    ["m", "Tom", "Der Zuckerersatz schmeckt anders. Die Lebensmittelkennzeichnung ist Pflicht.", "El sustituto del azúcar tiene otro gusto. El etiquetado de alimentos es obligatorio."],
    ["f", "Lea", "Deshalb lese ich immer.", "Por eso siempre leo."],
  ], [
    ch("¿Dónde está la tabla nutricional?", ["En el dorso", "En el frente", "En la tapa", "No hay"], "«Rückseite»"),
    ch("¿Qué es obligatorio?", ["El etiquetado", "El precio", "El color", "El sabor"], "«Pflicht»"),
    tf("Lea nunca lee las etiquetas.", false, "«lese ich immer»"),
  ]),
  "ausflug-b1": thema("palabras de excursión", "🎒", "Sumar palabras de salidas al aire libre.", ["Estas palabras aparecen en excursiones."], ["Excursión."], [
    w("die Wanderkarte", "el mapa de senderos", "🗺️", "Die Wanderkarte zeigt alle Wege.", "El mapa de senderos muestra todos los caminos."),
    w("der Sammelplatz", "el lugar de reunión", "📍", "Der Sammelplatz ist am Parkplatz.", "El lugar de reunión es en el estacionamiento."),
    w("das Insektenspray", "el repelente de insectos", "🧴", "Das Insektenspray liegt im Rucksack.", "El repelente de insectos está en la mochila."),
  ], [
    cz("Die ___ zeigt alle Wege.", "El mapa de senderos muestra todos los caminos.", ["Wanderkarte", "Sammelplatz", "Insektenspray", "Gabel"], "Wanderkarte", "Para ubicarse."),
    cz("Der ___ ist am Parkplatz.", "El lugar de reunión es en el estacionamiento.", ["Sammelplatz", "Wanderkarte", "Insektenspray", "Suppe"], "Sammelplatz", "Donde se junta el grupo."),
    { kind: "build", es: "El repelente de insectos está en la mochila", answer: "Das Insektenspray liegt im Rucksack", extra: ["Der", "liegen", "Koffer"] },
    { kind: "write", es: "Decí que el lugar de reunión es en el estacionamiento.", references: ["Der Sammelplatz ist am Parkplatz", "Der Sammelplatz ist auf dem Parkplatz"] },
    { kind: "dictation", de: "Die Wanderkarte zeigt alle Wege", es: "El mapa de senderos muestra todos los caminos" },
  ], "En el estacionamiento", "Dos amigos antes de salir", [
    ["m", "Jan", "Der Sammelplatz ist am Parkplatz. Die Wanderkarte zeigt alle Wege.", "El lugar de reunión es en el estacionamiento. El mapa de senderos muestra todos los caminos."],
    ["f", "Eva", "Das Insektenspray liegt im Rucksack.", "El repelente de insectos está en la mochila."],
    ["m", "Jan", "Gut, dann kann es losgehen.", "Bien, entonces podemos salir."],
  ], [
    ch("¿Dónde es el lugar de reunión?", ["En el estacionamiento", "En el lago", "En casa", "En el museo"], "«am Parkplatz»"),
    ch("¿Dónde está el repelente de insectos?", ["En la mochila", "En el auto", "En casa", "En el bolsillo"], "«im Rucksack»"),
    tf("Están listos para salir.", true, "«kann es losgehen»"),
  ]),
  "mobilitaet-b1": thema("palabras de transporte", "🚦", "Sumar palabras de transporte cotidiano.", ["Estas palabras aparecen en debates de movilidad."], ["Transporte."], [
    w("die Mitfahrbörse", "la plataforma de viajes compartidos", "🚗", "Die Mitfahrbörse spart Kosten.", "La plataforma de viajes compartidos ahorra costos."),
    w("die Parkgebühr", "la tarifa de estacionamiento", "🅿️", "Die Parkgebühr beträgt drei Euro.", "La tarifa de estacionamiento es de tres euros."),
    w("der Berufsverkehr", "la hora pico", "🚦", "Im Berufsverkehr steht man oft im Stau.", "En la hora pico uno suele quedar atascado."),
  ], [
    cz("Die ___ spart Kosten.", "La plataforma de viajes compartidos ahorra costos.", ["Mitfahrbörse", "Parkgebühr", "Berufsverkehr", "Gabel"], "Mitfahrbörse", "Compartir auto."),
    cz("Im ___ steht man oft im Stau.", "En la hora pico uno suele quedar atascado.", ["Berufsverkehr", "Mitfahrbörse", "Parkgebühr", "Suppe"], "Berufsverkehr", "Tráfico de entrada y salida."),
    { kind: "build", es: "La tarifa de estacionamiento es de tres euros", answer: "Die Parkgebühr beträgt drei Euro", extra: ["Der", "betragen", "dreißig"] },
    { kind: "write", es: "Decí que la plataforma de viajes compartidos ahorra costos.", references: ["Die Mitfahrbörse spart Kosten", "Die Mitfahrbörse spart Geld"] },
    { kind: "dictation", de: "Im Berufsverkehr steht man oft im Stau", es: "En la hora pico uno suele quedar atascado" },
  ], "En la oficina", "Dos colegas arman un plan", [
    ["f", "Frau Lenz", "Die Mitfahrbörse spart Kosten. Die Parkgebühr beträgt drei Euro.", "La plataforma de viajes compartidos ahorra costos. La tarifa de estacionamiento es de tres euros."],
    ["m", "Herr Said", "Im Berufsverkehr steht man oft im Stau. Ich komme gern mit.", "En la hora pico uno suele quedar atascado. Con gusto me sumo."],
    ["f", "Frau Lenz", "Dann fahren wir ab morgen zusammen.", "Entonces desde mañana viajamos juntos."],
  ], [
    ch("¿Cuánto es la tarifa de estacionamiento?", ["Tres euros", "Un euro", "Treinta euros", "Nada"], "«drei Euro»"),
    ch("¿Qué ahorra costos?", ["La plataforma de viajes compartidos", "El tráfico", "El atasco", "La nafta cara"], "«Mitfahrbörse»"),
    tf("Herr Said se niega a viajar juntos.", false, "«Ich komme gern mit»"),
  ]),
};

const F = {
  "elternabend-b1": { prompt: "Escribí una charla con la docente de tu hijo/a: preguntá cómo le va, qué debería mejorar, cómo apoyarlo/a en casa y pedí una cita.", focus: ["Wie macht sich mein Sohn / meine Tochter? / Ihr Sohn macht gute Fortschritte", "Er/Sie sollte sich im Unterricht mehr melden / Wie kann ich ihn/sie zu Hause unterstützen?", "Gibt es Fördermöglichkeiten …? / Ich möchte einen Gesprächstermin vereinbaren"], minSentences: 6 },
  "ernaehrung-b1": { prompt: "Escribí sobre tu alimentación: qué evitás, qué priorizás, cómo elegís productos y qué te cuesta.", focus: ["Ich ernähre mich bewusst / Ich verzichte auf …", "Gemüse gehört zu jeder Mahlzeit / Fast Food ist bequem, aber ungesund", "Ich koche lieber selbst, als zu bestellen / Auf die Zutaten schaue ich genau"], minSentences: 6 },
  "ausflug-b1": { prompt: "Escribí un mensaje a tus amigos para organizar una excursión: adónde, dónde se encuentran, quién maneja, qué llevan y el plan B.", focus: ["Wir planen einen Ausflug … / Wir treffen uns um … am …", "Wer fährt mit dem Auto? / Wir nehmen Proviant mit", "Wenn das Wetter schlecht ist, … / Wir sind spätestens um … zurück"], minSentences: 6 },
  "mobilitaet-b1": { prompt: "Escribí tu opinión sobre cómo moverte por la ciudad: qué medio preferís, ventajas, desventajas y costos.", focus: ["Ich nehme lieber … / Das öffentliche Verkehrsnetz ist gut ausgebaut", "Mit dem Auto ist man flexibler / Die Parkplatzsuche kostet viel Zeit", "Ein Jobticket ist günstiger als … / Auf dem Land ist man auf ein Auto angewiesen"], minSentences: 6 },
};

export const PACK_LEBEN_35: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
