// B1: registro de conducir, llamada de emergencia, adoptar un animal, menos celular.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("fuehrerschein-b1", "Sacar el registro", "🚗", "B1", "Hablar de clases de manejo, exámenes y registros extranjeros.", [
    lesson("b1-fs-pruefung", "Entre teoría y práctica", "Contar cómo vas con el registro y preguntar por los pasos.", "🚦", [
      v("Ich mache gerade den Führerschein.", "Estoy sacando el registro.", "🚗", "Ich mache gerade den Führerschein. Das kostet leider viel Geld.", "Estoy sacando el registro. Lamentablemente cuesta mucha plata."),
      v("Zuerst muss man die Theorieprüfung bestehen.", "Primero hay que aprobar el examen teórico.", "📝", "Zuerst muss man die Theorieprüfung bestehen. Danach kommt die Praxis.", "Primero hay que aprobar el examen teórico. Después viene la práctica."),
      v("Ich bin beim ersten Mal durchgefallen.", "Desaprobé la primera vez.", "😞", "Ich bin beim ersten Mal durchgefallen. Beim zweiten Mal hat es geklappt.", "Desaprobé la primera vez. La segunda salió bien.", "«durchfallen» forma el pasado con «sein»."),
      v("Vor der praktischen Prüfung bin ich nervös.", "Estoy nervioso por el examen práctico.", "😬", "Vor der praktischen Prüfung bin ich nervös. Ich schlafe schlecht.", "Estoy nervioso por el examen práctico. Duermo mal."),
      v("Wie viele Fahrstunden brauche ich noch?", "¿Cuántas clases de manejo me faltan?", "🔢", "Wie viele Fahrstunden brauche ich noch? Ich habe schon zwanzig gemacht.", "¿Cuántas clases de manejo me faltan? Ya hice veinte."),
      v("Mein ausländischer Führerschein muss umgeschrieben werden.", "Tengo que convalidar mi registro extranjero.", "🌍", "Mein ausländischer Führerschein muss umgeschrieben werden. Ich lebe seit fünf Monaten hier.", "Tengo que convalidar mi registro extranjero. Vivo acá desde hace cinco meses."),
    ], [
      cz("Zuerst muss man die Theorieprüfung ___.", "Primero hay que aprobar el examen teórico.", ["bestehen", "verstehen", "entstehen", "aufstehen"], "bestehen", "«eine Prüfung bestehen» = aprobar un examen."),
      cz("Ich ___ beim ersten Mal durchgefallen.", "Desaprobé la primera vez.", ["bin", "habe", "wurde", "hatte"], "bin", "«durchfallen» usa «sein»."),
      cz("Vor ___ praktischen Prüfung bin ich nervös.", "Estoy nervioso por el examen práctico.", ["der", "die", "den", "das"], "der", "«vor» temporal + dativo femenino."),
      cz("Mein ausländischer Führerschein muss umgeschrieben ___.", "Tengo que convalidar mi registro extranjero.", ["werden", "worden", "sein", "haben"], "werden", "Pasiva con modal: participio + «werden»."),
      { kind: "build", es: "Estoy sacando el registro", answer: "Ich mache gerade den Führerschein", extra: ["die", "macht", "gemacht"] },
      { kind: "write", es: "Preguntá cuántas clases de manejo te faltan.", references: ["Wie viele Fahrstunden brauche ich noch", "Wie viele Fahrstunden muss ich noch machen"] },
      { kind: "dictation", de: "Zuerst muss man die Theorieprüfung bestehen", es: "Primero hay que aprobar el examen teórico" },
      { kind: "speak", de: "Vor der praktischen Prüfung bin ich nervös", es: "Estoy nervioso por el examen práctico" },
    ], "Después de la clase", "Una alumna y su instructor", [
      ["f", "Eva", "Vor der praktischen Prüfung bin ich nervös. Wie viele Fahrstunden brauche ich noch?", "Estoy nerviosa por el examen práctico. ¿Cuántas clases de manejo me faltan?"],
      ["m", "Herr Roth", "Ich denke, noch drei. Sie fahren schon ziemlich sicher.", "Creo que tres más. Ya maneja con bastante seguridad."],
      ["f", "Eva", "Mein Bruder ist beim ersten Mal durchgefallen. Er ist zu schnell gefahren.", "Mi hermano desaprobó la primera vez. Manejó demasiado rápido."],
      ["m", "Herr Roth", "Dann wissen Sie ja, was Sie nicht machen dürfen.", "Entonces ya sabe lo que no tiene que hacer."],
    ], [
      ch("¿Cuántas clases le faltan a Eva?", ["Tres", "Trece", "Ninguna", "Veinte"], "«noch drei»"),
      ch("¿Por qué desaprobó el hermano?", ["Manejó demasiado rápido", "Llegó tarde", "No sabía estacionar", "Se olvidó el documento"], "«Er ist zu schnell gefahren»"),
      tf("Según el instructor, Eva maneja muy mal.", false, "«Sie fahren schon ziemlich sicher»"),
    ], ["Con un registro de fuera de la UE podés manejar en Alemania solo durante los primeros seis meses de residencia. Después hay que convalidarlo, y según el país pueden pedirte exámenes: confirmalo en la oficina de tu ciudad."], []),
  ], "Sos un/a instructor/a de manejo alemán/a. Tratás de usted. Hablás con el usuario sobre las clases, el examen teórico, el práctico y sus nervios.", "Guten Tag! Wie lief die Fahrstunde für Sie?", "¡Buen día! ¿Cómo le fue en la clase?"),

  unit("notfall-b1", "Llamar a emergencias", "🚑", "B1", "Avisar de un accidente y responder preguntas con calma.", [
    lesson("b1-nf-anruf", "Una llamada al 112", "Decir qué pasó, dónde y cuántos heridos hay.", "☎️", [
      v("Ich möchte einen Unfall melden.", "Quiero avisar de un accidente.", "🚨", "Ich möchte einen Unfall melden. Es ist gerade passiert.", "Quiero avisar de un accidente. Acaba de pasar."),
      v("Eine Person ist verletzt.", "Hay una persona herida.", "🤕", "Eine Person ist verletzt. Sie liegt auf der Straße.", "Hay una persona herida. Está en el suelo, en la calle."),
      v("Der Mann ist bei Bewusstsein.", "El hombre está consciente.", "👁️", "Der Mann ist bei Bewusstsein. Er kann sprechen.", "El hombre está consciente. Puede hablar."),
      v("Bitte schicken Sie einen Krankenwagen.", "Por favor, mande una ambulancia.", "🚑", "Bitte schicken Sie einen Krankenwagen. Wir sind in der Gartenstraße.", "Por favor, mande una ambulancia. Estamos en la Gartenstraße."),
      v("Bleiben Sie ruhig und legen Sie nicht auf.", "Mantenga la calma y no corte.", "📞", "Bleiben Sie ruhig und legen Sie nicht auf. Ich habe noch Fragen.", "Mantenga la calma y no corte. Todavía tengo preguntas."),
      v("Ich bleibe hier, bis der Krankenwagen kommt.", "Me quedo acá hasta que llegue la ambulancia.", "⏳", "Ich bleibe hier, bis der Krankenwagen kommt. Der Mann ist nicht allein.", "Me quedo acá hasta que llegue la ambulancia. El hombre no está solo."),
    ], [
      cz("Ich möchte einen Unfall ___.", "Quiero avisar de un accidente.", ["melden", "machen", "sehen", "bekommen"], "melden", "Dar aviso."),
      cz("Der Mann ist ___ Bewusstsein.", "El hombre está consciente.", ["bei", "mit", "in", "an"], "bei", "Expresión fija: «bei Bewusstsein sein»."),
      cz("Bleiben Sie ruhig und legen Sie nicht ___.", "Mantenga la calma y no corte.", ["auf", "ab", "hin", "um"], "auf", "«auflegen» = cortar el teléfono."),
      cz("Ich bleibe hier, ___ der Krankenwagen kommt.", "Me quedo acá hasta que llegue la ambulancia.", ["bis", "seit", "weil", "obwohl"], "bis", "Hasta que; el verbo va al final."),
      { kind: "build", es: "Por favor, mande una ambulancia", answer: "Bitte schicken Sie einen Krankenwagen", extra: ["eine", "schickt", "Unfall"] },
      { kind: "write", es: "Decí que hay una persona herida.", references: ["Eine Person ist verletzt", "Es gibt eine verletzte Person"] },
      { kind: "dictation", de: "Ich bleibe hier, bis der Krankenwagen kommt", es: "Me quedo acá hasta que llegue la ambulancia" },
      { kind: "speak", de: "Ich möchte einen Unfall melden", es: "Quiero avisar de un accidente" },
    ], "Al teléfono", "Una operadora y un testigo", [
      ["m", "Tom", "Hallo, ich möchte einen Unfall melden. Ein Auto und ein Fahrrad, in der Gartenstraße.", "Hola, quiero avisar de un accidente. Un auto y una bicicleta, en la Gartenstraße."],
      ["f", "Frau Lenz", "Bleiben Sie ruhig und legen Sie nicht auf. Wie viele Personen sind verletzt?", "Mantenga la calma y no corte. ¿Cuántas personas heridas hay?"],
      ["m", "Tom", "Eine Person ist verletzt. Der Mann ist bei Bewusstsein, aber sein Bein tut weh.", "Hay una persona herida. El hombre está consciente, pero le duele la pierna."],
      ["f", "Frau Lenz", "Gut. Der Krankenwagen ist in sechs Minuten bei Ihnen.", "Bien. La ambulancia llega en seis minutos."],
      ["m", "Tom", "Danke. Ich bleibe hier, bis der Krankenwagen kommt.", "Gracias. Me quedo acá hasta que llegue la ambulancia."],
    ], [
      ch("¿Qué pasó?", ["Chocaron un auto y una bicicleta", "Se incendió una casa", "Se cayó un nene", "Chocaron dos autos"], "«Ein Auto und ein Fahrrad»"),
      ch("¿Cuántos heridos hay?", ["Uno", "Dos", "Seis", "Ninguno"], "«Eine Person ist verletzt»"),
      tf("El hombre está inconsciente.", false, "«Der Mann ist bei Bewusstsein»"),
    ], ["En Alemania: 112 para ambulancia y bomberos, 110 para la policía. Las dos llamadas son gratuitas. Decí primero dónde estás y qué pasó, y esperá las preguntas."], []),
  ], "Sos un/a operador/a de emergencias alemán/a en un simulacro de práctica. Tratás de usted. Preguntás con calma dónde pasó, qué pasó, cuántos heridos hay y cómo están.", "Notruf, wo genau ist der Unfall passiert?", "Emergencias, ¿dónde ocurrió exactamente el accidente?"),

  unit("tierheim-b1", "Adoptar un animal", "🐕", "B1", "Informarte en un refugio y hablar de responsabilidades.", [
    lesson("b1-ti-hund", "Un perro del refugio", "Explicar qué buscás y responder a preguntas sobre tu rutina.", "🏡", [
      v("Wir möchten einen Hund aus dem Tierheim holen.", "Queremos adoptar un perro del refugio.", "🐕", "Wir möchten einen Hund aus dem Tierheim holen. Die Kinder wünschen sich das schon lange.", "Queremos adoptar un perro del refugio. Los chicos lo desean hace mucho."),
      v("Der Hund ist an Kinder gewöhnt.", "El perro está acostumbrado a los chicos.", "🧒", "Der Hund ist an Kinder gewöhnt. Er hat früher in einer Familie gelebt.", "El perro está acostumbrado a los chicos. Antes vivía en una familia.", "«gewöhnt an» + acusativo."),
      v("Wer kümmert sich um ihn, wenn Sie verreisen?", "¿Quién lo cuida cuando ustedes viajan?", "🧳", "Wer kümmert sich um ihn, wenn Sie verreisen? Haben Sie jemanden?", "¿Quién lo cuida cuando ustedes viajan? ¿Tienen a alguien?"),
      v("Ein Haustier bedeutet viel Verantwortung.", "Una mascota implica mucha responsabilidad.", "⚖️", "Ein Haustier bedeutet viel Verantwortung. Man muss jeden Tag Zeit haben.", "Una mascota implica mucha responsabilidad. Hay que tener tiempo todos los días."),
      v("Er ist geimpft und gesund.", "Está vacunado y sano.", "💉", "Er ist geimpft und gesund. Der Tierarzt hat ihn gestern untersucht.", "Está vacunado y sano. El veterinario lo revisó ayer."),
      v("Wir möchten ihn erst einmal kennenlernen.", "Primero queremos conocerlo.", "🤝", "Wir möchten ihn erst einmal kennenlernen. Dann entscheiden wir in Ruhe.", "Primero queremos conocerlo. Después decidimos con calma."),
    ], [
      cz("Der Hund ist ___ Kinder gewöhnt.", "El perro está acostumbrado a los chicos.", ["an", "auf", "mit", "für"], "an", "«gewöhnt an» + acusativo."),
      cz("Wer kümmert sich ___ ihn, wenn Sie verreisen?", "¿Quién lo cuida cuando ustedes viajan?", ["um", "für", "über", "auf"], "um", "«sich kümmern um» + acusativo."),
      cz("Ein Haustier bedeutet viel ___.", "Una mascota implica mucha responsabilidad.", ["Verantwortung", "Verspätung", "Veränderung", "Vorbereitung"], "Verantwortung", "Responsabilidad."),
      cz("Er ist ___ und gesund.", "Está vacunado y sano.", ["geimpft", "gewöhnt", "verletzt", "geboren"], "geimpft", "Participio de «impfen»."),
      { kind: "build", es: "Queremos adoptar un perro del refugio", answer: "Wir möchten einen Hund aus dem Tierheim holen", extra: ["ein", "von", "geholt"] },
      { kind: "write", es: "Decí que primero quieren conocerlo.", references: ["Wir möchten ihn erst einmal kennenlernen", "Wir möchten ihn zuerst kennenlernen"] },
      { kind: "dictation", de: "Ein Haustier bedeutet viel Verantwortung", es: "Una mascota implica mucha responsabilidad" },
      { kind: "speak", de: "Der Hund ist an Kinder gewöhnt", es: "El perro está acostumbrado a los chicos" },
    ], "En el refugio", "Una empleada y un padre", [
      ["m", "Herr Said", "Guten Tag. Wir möchten einen Hund aus dem Tierheim holen. Wir haben zwei Kinder.", "Buen día. Queremos adoptar un perro del refugio. Tenemos dos hijos."],
      ["f", "Frau Beck", "Dann passt Bello gut zu Ihnen. Der Hund ist an Kinder gewöhnt.", "Entonces Bello es ideal para ustedes. El perro está acostumbrado a los chicos."],
      ["m", "Herr Said", "Das klingt gut. Ist er gesund?", "Suena bien. ¿Está sano?"],
      ["f", "Frau Beck", "Ja, er ist geimpft und gesund. Aber wer kümmert sich um ihn, wenn Sie verreisen?", "Sí, está vacunado y sano. Pero ¿quién lo cuida cuando ustedes viajan?"],
      ["m", "Herr Said", "Meine Schwester. Wir möchten ihn erst einmal kennenlernen.", "Mi hermana. Primero queremos conocerlo."],
    ], [
      ch("¿Por qué Bello es ideal para la familia?", ["Está acostumbrado a los chicos", "Es muy chico", "Es un cachorro", "No necesita pasear"], "«an Kinder gewöhnt»"),
      ch("¿Quién lo cuidaría durante los viajes?", ["La hermana de Herr Said", "El refugio", "Un vecino", "Nadie"], "«Meine Schwester»"),
      tf("Bello todavía no está vacunado.", false, "«geimpft und gesund»"),
    ], ["En los refugios alemanes te preguntan por tu rutina y tu vivienda, y se paga una tarifa de adopción. Si alquilás, conviene preguntarle antes al dueño."], []),
  ], "Sos un/a empleado/a de un refugio de animales alemán. Tratás de usted. Preguntás al usuario qué animal busca, cómo vive, cuánto tiempo tiene y quién lo cuidaría durante un viaje.", "Guten Tag! Welches Tier suchen Sie denn?", "¡Buen día! ¿Qué animal busca?"),

  unit("handyzeit-b1", "Menos celular", "📵", "B1", "Hablar de hábitos digitales y de cómo cambiarlos.", [
    lesson("b1-hz-pause", "Una pausa del celular", "Contar tu problema, qué cambiaste y qué resultado tuvo.", "🌙", [
      v("Ich verbringe zu viel Zeit am Handy.", "Paso demasiado tiempo con el celular.", "📱", "Ich verbringe zu viel Zeit am Handy. Gestern waren es fünf Stunden.", "Paso demasiado tiempo con el celular. Ayer fueron cinco horas."),
      v("Ich habe die Benachrichtigungen ausgeschaltet.", "Desactivé las notificaciones.", "🔕", "Ich habe die Benachrichtigungen ausgeschaltet. Jetzt ist es viel ruhiger.", "Desactivé las notificaciones. Ahora está mucho más tranquilo."),
      v("Beim Essen sind Handys bei uns verboten.", "En casa están prohibidos los celulares durante la comida.", "🍽️", "Beim Essen sind Handys bei uns verboten. Das gilt auch für die Eltern.", "En casa están prohibidos los celulares durante la comida. Vale también para los padres."),
      v("Ohne Handy fühle ich mich unruhig.", "Sin el celular me siento inquieto.", "😟", "Ohne Handy fühle ich mich unruhig. Das ist kein gutes Zeichen.", "Sin el celular me siento inquieto. No es una buena señal."),
      v("Seitdem schlafe ich viel besser.", "Desde entonces duermo mucho mejor.", "😴", "Seitdem schlafe ich viel besser. Das Handy liegt nachts in der Küche.", "Desde entonces duermo mucho mejor. A la noche el celular queda en la cocina."),
      v("Ich habe mir vorgenommen, abends offline zu sein.", "Me propuse estar desconectado a la noche.", "🌙", "Ich habe mir vorgenommen, abends offline zu sein. Es klappt nicht immer.", "Me propuse estar desconectado a la noche. No siempre funciona.", "«sich etwas vornehmen»: la persona va en dativo, «mir»."),
    ], [
      cz("Ich ___ zu viel Zeit am Handy.", "Paso demasiado tiempo con el celular.", ["verbringe", "verliere", "verdiene", "verspreche"], "verbringe", "«Zeit verbringen» = pasar tiempo."),
      cz("Ohne Handy fühle ich ___ unruhig.", "Sin el celular me siento inquieto.", ["mich", "mir", "sich", "dich"], "mich", "«sich fühlen» con acusativo."),
      cz("___ schlafe ich viel besser.", "Desde entonces duermo mucho mejor.", ["Seitdem", "Trotzdem", "Vorher", "Außerdem"], "Seitdem", "Desde entonces."),
      cz("Ich habe ___ vorgenommen, abends offline zu sein.", "Me propuse estar desconectado a la noche.", ["mir", "mich", "sich", "ich"], "mir", "«sich vornehmen» con dativo."),
      { kind: "build", es: "Desactivé las notificaciones", answer: "Ich habe die Benachrichtigungen ausgeschaltet", extra: ["bin", "ausschalten", "der"] },
      { kind: "write", es: "Decí que pasás demasiado tiempo con el celular.", references: ["Ich verbringe zu viel Zeit am Handy", "Ich verbringe zu viel Zeit mit dem Handy"] },
      { kind: "dictation", de: "Beim Essen sind Handys bei uns verboten", es: "En casa están prohibidos los celulares durante la comida" },
      { kind: "speak", de: "Seitdem schlafe ich viel besser", es: "Desde entonces duermo mucho mejor" },
    ], "Un café sin pantallas", "Dos amigos hablan de sus hábitos", [
      ["f", "Lea", "Du schaust schon wieder auf dein Handy!", "¡Otra vez estás mirando el celular!"],
      ["m", "Jan", "Ich weiß. Ich verbringe zu viel Zeit am Handy. Ohne Handy fühle ich mich unruhig.", "Ya sé. Paso demasiado tiempo con el celular. Sin el celular me siento inquieto."],
      ["f", "Lea", "Das kenne ich. Ich habe die Benachrichtigungen ausgeschaltet. Seitdem schlafe ich viel besser.", "Me suena. Yo desactivé las notificaciones. Desde entonces duermo mucho mejor."],
      ["m", "Jan", "Gute Idee. Das probiere ich heute Abend aus.", "Buena idea. Lo pruebo esta noche."],
    ], [
      ch("¿Cómo se siente Jan sin el celular?", ["Inquieto", "Libre", "Aburrido", "Descansado"], "«unruhig»"),
      ch("¿Qué hizo Lea?", ["Desactivó las notificaciones", "Vendió el celular", "Compró uno nuevo", "Cambió de número"], "«die Benachrichtigungen ausgeschaltet»"),
      tf("Lea duerme peor que antes.", false, "«Seitdem schlafe ich viel besser»"),
    ], ["«Handy» es un falso amigo: en alemán es el celular, y en inglés significa «práctico»."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Hablás con el usuario sobre cuánto usa el celular, qué le molesta y qué quiere cambiar.", "Hey! Wie viele Stunden bist du am Tag am Handy?", "¡Hola! ¿Cuántas horas por día pasás con el celular?"),
];

const R: Record<string, Lesson> = {
  "fuehrerschein-b1": reading("Der zweite Versuch", "Leer sobre el camino hasta el registro.", [], [], "Endlich geschafft",
    ["Eva macht seit einem halben Jahr den Führerschein. Die Theorieprüfung hat sie sofort bestanden. Bei der praktischen Prüfung war sie aber so nervös, dass sie an einer roten Ampel nicht angehalten hat. Natürlich ist sie durchgefallen.", "Ihr Lehrer hat sie beruhigt: Viele Leute schaffen es beim ersten Mal nicht. Eva hat noch drei Fahrstunden genommen und die Prüfung nach vier Wochen wiederholt. Diesmal hat alles geklappt. Am selben Abend ist sie mit ihrer Mutter ans Meer gefahren."],
    ["Eva está sacando el registro desde hace medio año. Aprobó enseguida el examen teórico. Pero en el examen práctico estaba tan nerviosa que no paró en un semáforo en rojo. Por supuesto, desaprobó.", "Su instructor la tranquilizó: mucha gente no lo logra la primera vez. Eva tomó tres clases de manejo más y repitió el examen a las cuatro semanas. Esta vez salió todo bien. Esa misma noche se fue en auto al mar con su madre."],
    [ch("¿Por qué desaprobó Eva?", ["No paró en un semáforo en rojo", "Manejó muy lento", "Llegó tarde", "Chocó un auto"], "«an einer roten Ampel nicht angehalten»"),
     ch("¿Qué examen aprobó enseguida?", ["El teórico", "El práctico", "Los dos", "Ninguno"], "«Die Theorieprüfung hat sie sofort bestanden»"),
     ch("¿Cuándo repitió el examen?", ["A las cuatro semanas", "Al día siguiente", "Al año", "A los seis meses"], "«nach vier Wochen»"),
     tf("El instructor se enojó con ella.", false, "«Ihr Lehrer hat sie beruhigt»"),
     tf("Eva tomó tres clases más.", true, "«noch drei Fahrstunden»"),
     tf("Después de aprobar viajó sola.", false, "«mit ihrer Mutter»")]),
  "notfall-b1": reading("Unfall in der Gartenstraße", "Leer sobre un accidente y la ayuda de un testigo.", [], [], "Sechs Minuten",
    ["Als Tom am Dienstag von der Arbeit kam, sah er einen Unfall. Ein Auto war beim Abbiegen gegen ein Fahrrad gefahren. Der Fahrradfahrer lag auf der Straße, war aber bei Bewusstsein. Tom rief sofort die 112 an.", "Die Frau am Telefon blieb ganz ruhig. Sie wollte wissen, wo der Unfall passiert war und wie viele Personen verletzt waren. Tom blieb bei dem Mann, bis der Krankenwagen kam, und sprach mit ihm. Eine Woche später bekam er eine Karte: Dem Mann ging es wieder gut."],
    ["Cuando Tom volvía del trabajo el martes, vio un accidente. Un auto había chocado una bicicleta al doblar. El ciclista estaba tirado en la calle, pero consciente. Tom llamó enseguida al 112.", "La mujer del teléfono mantuvo toda la calma. Quería saber dónde había sido el accidente y cuántas personas estaban heridas. Tom se quedó con el hombre hasta que llegó la ambulancia y habló con él. Una semana después recibió una tarjeta: el hombre ya estaba bien."],
    [ch("¿Cuándo pasó el accidente?", ["El martes", "El domingo", "El jueves", "Una semana antes"], "«am Dienstag»"),
     ch("¿Qué estaba haciendo el auto?", ["Doblando", "Estacionando", "Frenando", "Saliendo de un garaje"], "«beim Abbiegen»"),
     ch("¿Qué recibió Tom una semana después?", ["Una tarjeta", "Una multa", "Dinero", "Una llamada de la policía"], "«bekam er eine Karte»"),
     tf("El ciclista perdió el conocimiento.", false, "«war aber bei Bewusstsein»"),
     tf("Tom se fue antes de que llegara la ambulancia.", false, "«bis der Krankenwagen kam»"),
     tf("El hombre se recuperó.", true, "«ging es wieder gut»")]),
  "tierheim-b1": reading("Ein neues Zuhause für Bello", "Leer sobre una adopción.", [], [], "Drei Besuche",
    ["Die Kinder von Herrn Said wünschen sich seit Jahren einen Hund. Lange hat er Nein gesagt, denn ein Haustier bedeutet viel Verantwortung. Jetzt arbeitet er aber zwei Tage pro Woche zu Hause, und deshalb ist die Familie ins Tierheim gefahren.", "Dort haben sie Bello getroffen. Er ist vier Jahre alt, geimpft und an Kinder gewöhnt. Die Familie wollte ihn erst einmal kennenlernen und hat ihn dreimal besucht. Danach haben alle zusammen entschieden. Wenn sie verreisen, kümmert sich die Schwester von Herrn Said um ihn."],
    ["Los hijos del señor Said desean un perro desde hace años. Durante mucho tiempo él dijo que no, porque una mascota implica mucha responsabilidad. Pero ahora trabaja dos días por semana en casa, y por eso la familia fue al refugio.", "Ahí conocieron a Bello. Tiene cuatro años, está vacunado y acostumbrado a los chicos. La familia primero quería conocerlo y lo visitó tres veces. Después decidieron todos juntos. Cuando viajan, lo cuida la hermana del señor Said."],
    [ch("¿Por qué Herr Said decía que no?", ["Por la responsabilidad", "Por el ruido", "Por alergia", "Por el precio"], "«viel Verantwortung»"),
     ch("¿Qué cambió en su vida?", ["Trabaja dos días en casa", "Se mudó al campo", "Dejó de trabajar", "Tuvo otro hijo"], "«zwei Tage pro Woche zu Hause»"),
     ch("¿Cuántas veces visitaron a Bello?", ["Tres", "Cuatro", "Una", "Dos"], "«dreimal besucht»"),
     tf("Bello es un cachorro.", false, "«vier Jahre alt»"),
     tf("Decidieron todos juntos.", true, "«haben alle zusammen entschieden»"),
     tf("Cuando viajan, Bello vuelve al refugio.", false, "«kümmert sich die Schwester»")]),
  "handyzeit-b1": reading("Eine Woche weniger Handy", "Leer sobre un experimento personal.", [], [], "Jans Experiment",
    ["Jan war fünf Stunden am Tag am Handy, und das hat ihn selbst erschreckt. Er hat sich vorgenommen, eine Woche lang abends offline zu sein. Zuerst hat er alle Benachrichtigungen ausgeschaltet. Nachts lag das Handy in der Küche und nicht mehr neben dem Bett.", "Die ersten zwei Tage waren schwer. Ohne Handy fühlte er sich unruhig und wusste nicht, was er tun sollte. Am dritten Abend hat er wieder ein Buch gelesen. Seitdem schläft er viel besser. Ganz ohne Handy möchte er nicht leben, aber zwei Stunden am Tag reichen ihm jetzt."],
    ["Jan pasaba cinco horas por día con el celular, y eso lo asustó a él mismo. Se propuso estar desconectado a la noche durante una semana. Primero desactivó todas las notificaciones. A la noche el celular quedaba en la cocina y ya no al lado de la cama.", "Los primeros dos días fueron difíciles. Sin el celular se sentía inquieto y no sabía qué hacer. La tercera noche volvió a leer un libro. Desde entonces duerme mucho mejor. No quiere vivir totalmente sin celular, pero ahora le alcanzan dos horas por día."],
    [ch("¿Cuánto usaba Jan el celular?", ["Cinco horas por día", "Dos horas por día", "Tres horas por día", "Una hora por día"], "«fünf Stunden am Tag»"),
     ch("¿Dónde quedaba el celular a la noche?", ["En la cocina", "Al lado de la cama", "En el auto", "En el baño"], "«in der Küche»"),
     ch("¿Qué hizo la tercera noche?", ["Leyó un libro", "Miró una serie", "Salió con amigos", "Volvió a usar el celular"], "«wieder ein Buch gelesen»"),
     tf("Los primeros días fueron fáciles.", false, "«waren schwer»"),
     tf("Ahora duerme mejor.", true, "«schläft er viel besser»"),
     tf("Jan quiere dejar el celular por completo.", false, "«Ganz ohne Handy möchte er nicht leben»")]),
};

const P: Record<string, Lesson> = {
  "fuehrerschein-b1": practice("registro de conducir", "Repasar el registro con situaciones nuevas.", [
    pcz("Mein Bruder ___ zweimal durchgefallen.", "Mi hermano desaprobó dos veces.", ["ist", "hat", "wird", "war"], "ist", "Perfecto de «durchfallen» con «sein»."),
    pcz("Sie hat die Prüfung beim ersten Mal ___.", "Ella aprobó el examen la primera vez.", ["bestanden", "bestehen", "besteht", "verstanden"], "bestanden", "Participio de «bestehen»."),
    pcz("Das Auto muss repariert ___.", "Hay que reparar el auto.", ["werden", "worden", "haben", "sein"], "werden", "Pasiva con modal."),
    qz("«Ich bin durchgefallen» significa que la persona…", ["desaprobó", "aprobó", "se cayó por la escalera", "faltó al examen"], "desaprobó", "«durchfallen» en un examen = desaprobar."),
    { kind: "build", es: "¿Cuántas clases de manejo me faltan?", answer: "Wie viele Fahrstunden brauche ich noch", extra: ["viel", "brauchen", "schon"] },
    { kind: "write", es: "Decí que desaprobaste la primera vez.", references: ["Ich bin beim ersten Mal durchgefallen", "Beim ersten Mal bin ich durchgefallen"] },
    { kind: "dictation", de: "Mein ausländischer Führerschein muss umgeschrieben werden", es: "Tengo que convalidar mi registro extranjero" },
    { kind: "speak", de: "Ich mache gerade den Führerschein", es: "Estoy sacando el registro" },
  ], "En la oficina de tránsito", "Un cliente y una empleada", [
    ["m", "Pablo", "Guten Tag. Mein ausländischer Führerschein muss umgeschrieben werden.", "Buen día. Tengo que convalidar mi registro extranjero."],
    ["f", "Frau Aydin", "Seit wann leben Sie in Deutschland?", "¿Desde cuándo vive en Alemania?"],
    ["m", "Pablo", "Seit fünf Monaten. Muss ich eine Prüfung machen?", "Desde hace cinco meses. ¿Tengo que rendir un examen?"],
    ["f", "Frau Aydin", "Das hängt vom Land ab. In Ihrem Fall leider ja: Theorie und Praxis.", "Depende del país. En su caso lamentablemente sí: teoría y práctica."],
  ], [
    ch("¿Desde cuándo vive Pablo en Alemania?", ["Desde hace cinco meses", "Desde hace cinco años", "Desde hace una semana", "Desde hace un año"], "«Seit fünf Monaten»"),
    ch("¿Qué tiene que rendir?", ["Teoría y práctica", "Solo teoría", "Solo práctica", "Nada"], "«Theorie und Praxis»"),
    tf("Las reglas son iguales para todos los países.", false, "«Das hängt vom Land ab»"),
  ]),
  "notfall-b1": practice("emergencias", "Repasar una llamada de emergencia con situaciones nuevas.", [
    pcz("Wir warten hier, ___ die Polizei kommt.", "Esperamos acá hasta que llegue la policía.", ["bis", "seit", "damit", "weil"], "bis", "Hasta que."),
    pcz("Zwei Personen ___ verletzt.", "Hay dos personas heridas.", ["sind", "ist", "haben", "werden"], "sind", "Plural: «sind verletzt»."),
    pcz("Bitte legen Sie nicht ___!", "¡Por favor, no corte!", ["auf", "aus", "an", "ein"], "auf", "«auflegen» = cortar."),
    qz("En Alemania hay un herido y necesitás una ambulancia. ¿A qué número llamás?", ["112", "110", "911", "116117"], "112", "112: ambulancia y bomberos. 110: policía."),
    { kind: "build", es: "Mantenga la calma y no corte", answer: "Bleiben Sie ruhig und legen Sie nicht auf", extra: ["bleibt", "kein", "ab"] },
    { kind: "write", es: "Pedí que manden una ambulancia.", references: ["Bitte schicken Sie einen Krankenwagen", "Schicken Sie bitte einen Krankenwagen"] },
    { kind: "dictation", de: "Der Mann ist bei Bewusstsein", es: "El hombre está consciente" },
    { kind: "speak", de: "Eine Person ist verletzt", es: "Hay una persona herida" },
  ], "Una caída en la escalera", "Una vecina y un operador", [
    ["f", "Frau Lenz", "Hallo, bitte schicken Sie einen Krankenwagen. Mein Nachbar ist auf der Treppe gefallen.", "Hola, por favor, mande una ambulancia. Mi vecino se cayó en la escalera."],
    ["m", "Herr Neumann", "Bleiben Sie ruhig. Ist er bei Bewusstsein?", "Mantenga la calma. ¿Está consciente?"],
    ["f", "Frau Lenz", "Ja, aber er kann nicht aufstehen.", "Sí, pero no puede levantarse."],
    ["m", "Herr Neumann", "Bewegen Sie ihn nicht. Wie ist die Adresse?", "No lo mueva. ¿Cuál es la dirección?"],
    ["f", "Frau Lenz", "Schulstraße zwölf, dritter Stock.", "Schulstraße doce, tercer piso."],
  ], [
    ch("¿Qué le pasó al vecino?", ["Se cayó en la escalera", "Lo chocó un auto", "Tiene fiebre", "Se cortó la mano"], "«auf der Treppe gefallen»"),
    ch("¿Qué indica el operador?", ["No moverlo", "Darle agua", "Llevarlo en auto", "Cortar el teléfono"], "«Bewegen Sie ihn nicht»"),
    tf("El vecino está consciente.", true, "«Ja, aber er kann nicht aufstehen»"),
  ]),
  "tierheim-b1": practice("adoptar un animal", "Repasar la adopción con situaciones nuevas.", [
    pcz("Die Katze ist ___ Hunde gewöhnt.", "La gata está acostumbrada a los perros.", ["an", "mit", "zu", "auf"], "an", "«gewöhnt an» + acusativo."),
    pcz("Mein Nachbar kümmert sich ___ meine Katze.", "Mi vecino cuida a mi gata.", ["um", "für", "über", "mit"], "um", "«sich kümmern um»."),
    pcz("Wir haben den Hund aus ___ Tierheim geholt.", "Adoptamos al perro del refugio.", ["dem", "das", "den", "der"], "dem", "«aus» siempre va con dativo."),
    qz("¿Qué significa «Verantwortung»?", ["responsabilidad", "respuesta", "costumbre", "vacuna"], "responsabilidad", "No confundir con «Antwort» (respuesta)."),
    { kind: "build", es: "¿Quién lo cuida cuando ustedes viajan?", answer: "Wer kümmert sich um ihn, wenn Sie verreisen", extra: ["Wen", "ihm", "verreist"] },
    { kind: "write", es: "Decí que una mascota implica mucha responsabilidad.", references: ["Ein Haustier bedeutet viel Verantwortung", "Ein Haustier ist eine große Verantwortung"] },
    { kind: "dictation", de: "Wir möchten ihn erst einmal kennenlernen", es: "Primero queremos conocerlo" },
    { kind: "speak", de: "Wir möchten einen Hund aus dem Tierheim holen", es: "Queremos adoptar un perro del refugio" },
  ], "Una gata para Eva", "Una joven y un empleado", [
    ["f", "Eva", "Ich suche eine ruhige Katze. Ich wohne allein in einer kleinen Wohnung.", "Busco una gata tranquila. Vivo sola en un departamento chico."],
    ["m", "Herr Roth", "Arbeiten Sie den ganzen Tag?", "¿Trabaja todo el día?"],
    ["f", "Eva", "Nein, nur bis zwei Uhr. Danach bin ich zu Hause.", "No, solo hasta las dos. Después estoy en casa."],
    ["m", "Herr Roth", "Gut. Diese Katze ist zehn Jahre alt und an kleine Wohnungen gewöhnt.", "Bien. Esta gata tiene diez años y está acostumbrada a departamentos chicos."],
    ["f", "Eva", "Perfekt. Ich möchte sie gern kennenlernen.", "Perfecto. Me gustaría conocerla."],
  ], [
    ch("¿Hasta qué hora trabaja Eva?", ["Hasta las dos", "Hasta las seis", "Hasta las diez", "No trabaja"], "«nur bis zwei Uhr»"),
    ch("¿Cuántos años tiene la gata?", ["Diez", "Dos", "Doce", "Uno"], "«zehn Jahre alt»"),
    tf("Eva busca un perro grande.", false, "«eine ruhige Katze»"),
  ]),
  "handyzeit-b1": practice("hábitos digitales", "Repasar los hábitos digitales con situaciones nuevas.", [
    pcz("Ich habe mir vorgenommen, mehr ___ lesen.", "Me propuse leer más.", ["zu", "um", "für", "auf"], "zu", "«sich vornehmen» + «zu» + infinitivo."),
    pcz("Wie fühlst du ___ ohne Handy?", "¿Cómo te sentís sin el celular?", ["dich", "dir", "sich", "mich"], "dich", "«sich fühlen»: du → «dich»."),
    pcz("Die Kinder ___ zu viel Zeit am Computer.", "Los chicos pasan demasiado tiempo con la computadora.", ["verbringen", "verbringt", "verlieren", "vergessen"], "verbringen", "Plural de «verbringen»."),
    qz("¿Qué diferencia hay entre «seitdem» y «trotzdem»?", ["«seitdem» = desde entonces; «trotzdem» = a pesar de eso", "«seitdem» = a pesar de eso; «trotzdem» = desde entonces", "Significan lo mismo", "Las dos significan «por eso»"], "«seitdem» = desde entonces; «trotzdem» = a pesar de eso", "Las dos ocupan la primera posición y el verbo va enseguida."),
    { kind: "build", es: "Sin el celular me siento inquieto", answer: "Ohne Handy fühle ich mich unruhig", extra: ["mir", "fühlt", "Mit"] },
    { kind: "write", es: "Decí que desactivaste las notificaciones.", references: ["Ich habe die Benachrichtigungen ausgeschaltet", "Ich habe alle Benachrichtigungen ausgeschaltet"] },
    { kind: "dictation", de: "Ich verbringe zu viel Zeit am Handy", es: "Paso demasiado tiempo con el celular" },
    { kind: "speak", de: "Ich habe mir vorgenommen, abends offline zu sein", es: "Me propuse estar desconectado a la noche" },
  ], "La regla de la mesa", "Una madre y su hijo", [
    ["f", "Frau Beck", "Max, leg das Handy weg. Beim Essen sind Handys bei uns verboten.", "Max, dejá el celular. En casa están prohibidos los celulares durante la comida."],
    ["m", "Max", "Aber Papa hat gestern auch eine Nachricht geschrieben!", "¡Pero papá ayer también escribió un mensaje!"],
    ["f", "Frau Beck", "Stimmt. Das war nicht in Ordnung. Die Regel gilt für alle.", "Es cierto. No estuvo bien. La regla vale para todos."],
    ["m", "Max", "Dann legen wir alle Handys in die Küche.", "Entonces ponemos todos los celulares en la cocina."],
  ], [
    ch("¿Cuándo están prohibidos los celulares?", ["Durante la comida", "Todo el día", "Los domingos", "En la escuela"], "«Beim Essen»"),
    ch("¿Quién escribió ayer un mensaje?", ["El padre", "La madre", "Max", "Nadie"], "«Papa hat gestern auch eine Nachricht geschrieben»"),
    tf("La regla vale solo para Max.", false, "«Die Regel gilt für alle»"),
  ]),
};

const L: Record<string, Lesson> = {
  "fuehrerschein-b1": listening("una charla larga con el instructor", "Seguir una conversación larga antes del examen práctico.", "En el auto", "Una alumna y su instructor", [
    ["m", "Herr Roth", "So, Eva, das war eine gute Fahrstunde.", "Bueno, Eva, fue una buena clase de manejo."],
    ["f", "Eva", "Danke. Wie viele Fahrstunden brauche ich noch?", "Gracias. ¿Cuántas clases de manejo me faltan?"],
    ["m", "Herr Roth", "Noch zwei. Wir müssen das Fahren in der Nacht üben.", "Dos más. Tenemos que practicar el manejo de noche."],
    ["f", "Eva", "Und wann kann ich die Prüfung machen?", "¿Y cuándo puedo rendir el examen?"],
    ["m", "Herr Roth", "Am vierzehnten Mai ist noch ein Termin frei.", "El catorce de mayo hay todavía un turno libre."],
    ["f", "Eva", "Schon? Vor der praktischen Prüfung bin ich nervös.", "¿Ya? Estoy nerviosa por el examen práctico."],
    ["m", "Herr Roth", "Das ist normal. Was macht Ihnen am meisten Angst?", "Es normal. ¿Qué es lo que más miedo le da?"],
    ["f", "Eva", "Das Parken. Letzte Woche hat es nicht geklappt.", "Estacionar. La semana pasada no me salió."],
    ["m", "Herr Roth", "Aber heute war es perfekt. Fahren Sie langsam, dann haben Sie Zeit.", "Pero hoy salió perfecto. Maneje despacio, así tiene tiempo."],
    ["f", "Eva", "Und wenn ich durchfalle?", "¿Y si desapruebo?"],
    ["m", "Herr Roth", "Dann können Sie die Prüfung nach zwei Wochen wiederholen.", "Entonces puede repetir el examen a las dos semanas."],
    ["f", "Eva", "Gut. Dann nehme ich den Termin im Mai.", "Bien. Entonces tomo el turno de mayo."],
  ], [
    ch("¿Qué falta practicar?", ["Manejar de noche", "Estacionar", "La autopista", "Frenar"], "«das Fahren in der Nacht üben»"),
    ch("¿Cuándo es el examen?", ["El 14 de mayo", "El 4 de mayo", "El 14 de marzo", "El 24 de mayo"], "«Am vierzehnten Mai»"),
    ch("¿Qué le da más miedo a Eva?", ["Estacionar", "Manejar de noche", "El examinador", "La lluvia"], "«Das Parken»"),
    ch("Si desaprueba, ¿cuándo puede repetir?", ["A las dos semanas", "Al día siguiente", "A los dos meses", "Nunca"], "«nach zwei Wochen»"),
    tf("Hoy estacionó mal.", false, "«heute war es perfekt»"),
    tf("Eva acepta el turno de mayo.", true, "«Dann nehme ich den Termin im Mai»"),
  ]),
  "notfall-b1": listening("una llamada de emergencia completa", "Seguir una llamada larga al 112 y anotar los datos importantes.", "Al teléfono", "Una testigo y un operador", [
    ["m", "Herr Neumann", "Notruf, wo genau ist der Unfall passiert?", "Emergencias, ¿dónde ocurrió exactamente el accidente?"],
    ["f", "Lea", "An der Kreuzung Bahnhofstraße und Schulstraße.", "En el cruce de las calles Bahnhof y Schul."],
    ["m", "Herr Neumann", "Was ist passiert?", "¿Qué pasó?"],
    ["f", "Lea", "Zwei Autos sind zusammengestoßen.", "Chocaron dos autos."],
    ["m", "Herr Neumann", "Wie viele Personen sind verletzt?", "¿Cuántas personas heridas hay?"],
    ["f", "Lea", "Eine Person ist verletzt, eine Frau. Ihr Arm blutet.", "Hay una persona herida, una mujer. Le sangra el brazo."],
    ["m", "Herr Neumann", "Ist die Frau bei Bewusstsein?", "¿La mujer está consciente?"],
    ["f", "Lea", "Ja, sie spricht mit mir. Bitte schicken Sie einen Krankenwagen!", "Sí, habla conmigo. ¡Por favor, mande una ambulancia!"],
    ["m", "Herr Neumann", "Der ist schon auf dem Weg. Bleiben Sie ruhig und legen Sie nicht auf.", "Ya está en camino. Mantenga la calma y no corte."],
    ["f", "Lea", "Okay. Was soll ich jetzt tun?", "Bueno. ¿Qué tengo que hacer ahora?"],
    ["m", "Herr Neumann", "Drücken Sie ein sauberes Tuch auf den Arm. Und sprechen Sie weiter mit ihr.", "Presione un paño limpio sobre el brazo. Y siga hablando con ella."],
    ["f", "Lea", "Mache ich. Ich bleibe hier, bis der Krankenwagen kommt.", "Lo hago. Me quedo acá hasta que llegue la ambulancia."],
  ], [
    ch("¿Dónde fue el accidente?", ["En un cruce", "En la autopista", "En un estacionamiento", "En la estación"], "«An der Kreuzung»"),
    ch("¿Qué pasó?", ["Chocaron dos autos", "Se cayó una bicicleta", "Se incendió un auto", "Un auto chocó un árbol"], "«Zwei Autos sind zusammengestoßen»"),
    ch("¿Qué parte del cuerpo le sangra a la mujer?", ["El brazo", "La pierna", "La cabeza", "La mano"], "«Ihr Arm blutet»"),
    ch("¿Qué tiene que hacer Lea?", ["Presionar un paño limpio sobre el brazo", "Darle agua", "Mover los autos", "Llamar a la policía"], "«ein sauberes Tuch auf den Arm»"),
    tf("La mujer está inconsciente.", false, "«sie spricht mit mir»"),
    tf("La ambulancia ya está en camino.", true, "«schon auf dem Weg»"),
  ]),
  "tierheim-b1": listening("una entrevista larga en el refugio", "Seguir una entrevista larga antes de una adopción.", "En el refugio", "Una empleada y un padre", [
    ["f", "Frau Beck", "Guten Tag, Herr Said. Sie interessieren sich für Bello?", "Buen día, señor Said. ¿Le interesa Bello?"],
    ["m", "Herr Said", "Ja, wir möchten einen Hund aus dem Tierheim holen.", "Sí, queremos adoptar un perro del refugio."],
    ["f", "Frau Beck", "Schön. Hatten Sie schon einmal einen Hund?", "Qué bueno. ¿Ya tuvieron alguna vez un perro?"],
    ["m", "Herr Said", "Ja, als Kind. Ich weiß, ein Haustier bedeutet viel Verantwortung.", "Sí, de chico. Sé que una mascota implica mucha responsabilidad."],
    ["f", "Frau Beck", "Wie lange wäre Bello am Tag allein?", "¿Cuánto tiempo estaría solo Bello por día?"],
    ["m", "Herr Said", "Höchstens vier Stunden. Meine Frau arbeitet nur am Vormittag.", "Como máximo cuatro horas. Mi mujer trabaja solo a la mañana."],
    ["f", "Frau Beck", "Und wer kümmert sich um ihn, wenn Sie verreisen?", "¿Y quién lo cuida cuando ustedes viajan?"],
    ["m", "Herr Said", "Meine Schwester. Sie wohnt gleich nebenan.", "Mi hermana. Vive justo al lado."],
    ["f", "Frau Beck", "Sehr gut. Der Hund ist an Kinder gewöhnt, aber er hat Angst vor lauter Musik.", "Muy bien. El perro está acostumbrado a los chicos, pero le tiene miedo a la música fuerte."],
    ["m", "Herr Said", "Kein Problem. Dürfen wir ihn erst einmal kennenlernen?", "No hay problema. ¿Podemos conocerlo primero?"],
    ["f", "Frau Beck", "Natürlich. Kommen Sie am Samstag mit den Kindern und gehen Sie mit ihm spazieren.", "Por supuesto. Vengan el sábado con los chicos y sáquenlo a pasear."],
    ["m", "Herr Said", "Wunderbar. Die Kinder werden sich freuen!", "Buenísimo. ¡Los chicos se van a poner contentos!"],
  ], [
    ch("¿Cuándo tuvo Herr Said un perro?", ["De chico", "El año pasado", "Nunca", "Antes de casarse"], "«als Kind»"),
    ch("¿Cuánto estaría solo Bello?", ["Cuatro horas como máximo", "Todo el día", "Ocho horas", "Nunca"], "«Höchstens vier Stunden»"),
    ch("¿A qué le tiene miedo Bello?", ["A la música fuerte", "A los chicos", "A los gatos", "A los autos"], "«Angst vor lauter Musik»"),
    ch("¿Qué van a hacer el sábado?", ["Pasear con Bello", "Firmar los papeles", "Ir al veterinario", "Viajar"], "«gehen Sie mit ihm spazieren»"),
    tf("La hermana vive lejos.", false, "«gleich nebenan»"),
    tf("La mujer de Herr Said trabaja a la mañana.", true, "«nur am Vormittag»"),
  ]),
  "handyzeit-b1": listening("una charla larga sobre el celular", "Seguir una conversación larga sobre hábitos digitales.", "En un café", "Dos amigos se cuentan sus costumbres", [
    ["f", "Lea", "Wie lief deine Woche ohne Handy?", "¿Cómo te fue en tu semana sin celular?"],
    ["m", "Jan", "Nicht ganz ohne. Ich habe mir vorgenommen, abends offline zu sein.", "No del todo sin celular. Me propuse estar desconectado a la noche."],
    ["f", "Lea", "Und, hat es geklappt?", "¿Y funcionó?"],
    ["m", "Jan", "Am Anfang nicht. Ohne Handy fühle ich mich unruhig, das habe ich gleich gemerkt.", "Al principio no. Sin el celular me siento inquieto, me di cuenta enseguida."],
    ["f", "Lea", "Was hat dir geholfen?", "¿Qué te ayudó?"],
    ["m", "Jan", "Ich habe die Benachrichtigungen ausgeschaltet. Und nachts liegt das Handy in der Küche.", "Desactivé las notificaciones. Y a la noche el celular queda en la cocina."],
    ["f", "Lea", "Aber wie wachst du dann morgens auf?", "¿Pero entonces cómo te despertás a la mañana?"],
    ["m", "Jan", "Ich habe mir einen alten Wecker gekauft, für acht Euro.", "Me compré un despertador viejo, por ocho euros."],
    ["f", "Lea", "Clever! Und merkst du einen Unterschied?", "¡Qué vivo! ¿Y notás alguna diferencia?"],
    ["m", "Jan", "Ja, seitdem schlafe ich viel besser. Und ich lese wieder.", "Sí, desde entonces duermo mucho mejor. Y volví a leer."],
    ["f", "Lea", "Vielleicht sollte ich das auch versuchen. Ich verbringe zu viel Zeit am Handy.", "Quizás yo también debería intentarlo. Paso demasiado tiempo con el celular."],
    ["m", "Jan", "Dann fang heute an. Ich leihe dir ein Buch.", "Entonces empezá hoy. Te presto un libro."],
  ], [
    ch("¿Qué se propuso Jan?", ["Estar desconectado a la noche", "No usar nunca el celular", "Vender el celular", "Borrar todas las fotos"], "«abends offline zu sein»"),
    ch("¿Dónde queda el celular a la noche?", ["En la cocina", "En el dormitorio", "En el auto", "En la oficina"], "«in der Küche»"),
    ch("¿Cómo se despierta ahora?", ["Con un despertador viejo", "Con el celular", "Lo llama Lea", "Con la luz del sol"], "«einen alten Wecker»"),
    ch("¿Qué le ofrece Jan a Lea?", ["Prestarle un libro", "Comprarle un despertador", "Un café", "Guardarle el celular"], "«Ich leihe dir ein Buch»"),
    tf("Desde el primer día fue fácil.", false, "«Am Anfang nicht»"),
    tf("Lea cree que usa demasiado el celular.", true, "«Ich verbringe zu viel Zeit am Handy»"),
  ]),
};

const T: Record<string, Lesson> = {
  "fuehrerschein-b1": thema("palabras de la escuela de manejo", "🛞", "Sumar palabras de la escuela de manejo.", ["Estas palabras aparecen cuando te anotás para sacar el registro."], ["Escuela de manejo."], [
    w("die Fahrschule", "la escuela de manejo", "🏫", "Die Fahrschule liegt direkt am Markt.", "La escuela de manejo está justo en la plaza del mercado."),
    w("der Fahrlehrer", "el instructor de manejo", "👨‍🏫", "Mein Fahrlehrer bleibt immer ruhig.", "Mi instructor de manejo siempre mantiene la calma."),
    w("der Sehtest", "el examen de la vista", "👓", "Für den Führerschein braucht man einen Sehtest.", "Para el registro se necesita un examen de la vista."),
  ], [
    cz("Mein ___ bleibt immer ruhig.", "Mi instructor de manejo siempre mantiene la calma.", ["Fahrlehrer", "Fahrgast", "Schüler", "Nachbar"], "Fahrlehrer", "Enseña a manejar."),
    cz("Für den Führerschein braucht man einen ___.", "Para el registro se necesita un examen de la vista.", ["Sehtest", "Vertrag", "Computer", "Zeugen"], "Sehtest", "Controla si ves bien."),
    { kind: "build", es: "La escuela de manejo está justo en la plaza del mercado", answer: "Die Fahrschule liegt direkt am Markt", extra: ["Der", "liegen", "im"] },
    { kind: "write", es: "Decí que tu instructor de manejo siempre mantiene la calma.", references: ["Mein Fahrlehrer bleibt immer ruhig", "Mein Fahrlehrer ist immer ruhig"] },
    { kind: "dictation", de: "Für den Führerschein braucht man einen Sehtest", es: "Para el registro se necesita un examen de la vista" },
  ], "Anotarse", "Una joven y su amigo", [
    ["f", "Eva", "Ich habe mich angemeldet! Die Fahrschule liegt direkt am Markt.", "¡Me anoté! La escuela de manejo está justo en la plaza del mercado."],
    ["m", "Tom", "Die kenne ich. Mein Fahrlehrer bleibt immer ruhig, auch wenn ich Fehler mache.", "La conozco. Mi instructor de manejo siempre mantiene la calma, aunque yo cometa errores."],
    ["f", "Eva", "Gut zu wissen. Was brauche ich noch?", "Bueno saberlo. ¿Qué más necesito?"],
    ["m", "Tom", "Einen Sehtest und einen Erste-Hilfe-Kurs.", "Un examen de la vista y un curso de primeros auxilios."],
  ], [
    ch("¿Dónde está la escuela de manejo?", ["En la plaza del mercado", "En la estación", "En las afueras", "Al lado de la escuela"], "«direkt am Markt»"),
    ch("¿Qué necesita Eva además del examen de la vista?", ["Un curso de primeros auxilios", "Un auto propio", "Un testigo", "Una carta del trabajo"], "«einen Erste-Hilfe-Kurs»"),
    tf("El instructor de Tom se enoja fácil.", false, "«bleibt immer ruhig»"),
  ]),
  "notfall-b1": thema("palabras de emergencias", "🧰", "Sumar palabras de primeros auxilios.", ["Estas palabras aparecen en una emergencia."], ["Emergencias."], [
    w("der Rettungsdienst", "el servicio de emergencias", "🚑", "Der Rettungsdienst war nach acht Minuten da.", "El servicio de emergencias llegó a los ocho minutos."),
    w("der Verbandskasten", "el botiquín", "🧰", "Der Verbandskasten liegt im Kofferraum.", "El botiquín está en el baúl."),
    w("die Notrufnummer", "el número de emergencias", "☎️", "Die Notrufnummer gilt in ganz Europa.", "El número de emergencias vale en toda Europa."),
  ], [
    cz("Der ___ liegt im Kofferraum.", "El botiquín está en el baúl.", ["Verbandskasten", "Rettungsdienst", "Führerschein", "Regenschirm"], "Verbandskasten", "Es obligatorio llevarlo en el auto."),
    cz("Die ___ gilt in ganz Europa.", "El número de emergencias vale en toda Europa.", ["Notrufnummer", "Fahrkarte", "Versicherung", "Regel"], "Notrufnummer", "El 112."),
    { kind: "build", es: "El servicio de emergencias llegó a los ocho minutos", answer: "Der Rettungsdienst war nach acht Minuten da", extra: ["Die", "waren", "Stunden"] },
    { kind: "write", es: "Decí que el botiquín está en el baúl.", references: ["Der Verbandskasten liegt im Kofferraum", "Der Verbandskasten ist im Kofferraum"] },
    { kind: "dictation", de: "Die Notrufnummer gilt in ganz Europa", es: "El número de emergencias vale en toda Europa" },
  ], "Después del accidente", "Dos colegas conversan", [
    ["f", "Frau Aydin", "Gestern gab es einen Unfall vor dem Büro. Der Rettungsdienst war nach acht Minuten da.", "Ayer hubo un accidente frente a la oficina. El servicio de emergencias llegó a los ocho minutos."],
    ["m", "Herr Roth", "Konnten Sie helfen?", "¿Pudo ayudar?"],
    ["f", "Frau Aydin", "Ja, der Verbandskasten liegt zum Glück im Kofferraum.", "Sí, por suerte el botiquín está en el baúl."],
    ["m", "Herr Roth", "Meiner ist zu Hause. Den lege ich heute noch ins Auto.", "El mío está en casa. Hoy mismo lo pongo en el auto."],
  ], [
    ch("¿Cuánto tardó el servicio de emergencias?", ["Ocho minutos", "Dieciocho minutos", "Una hora", "Ochenta minutos"], "«nach acht Minuten»"),
    ch("¿Dónde tiene Herr Roth su botiquín?", ["En su casa", "En el baúl", "En la oficina", "No tiene"], "«Meiner ist zu Hause»"),
    tf("Frau Aydin pudo ayudar.", true, "«Ja, der Verbandskasten …»"),
  ]),
  "tierheim-b1": thema("palabras para dueños de perros", "🦴", "Sumar palabras sobre la vida con un perro.", ["Estas palabras aparecen cuando tenés un animal en casa."], ["Vida con un perro."], [
    w("die Leine", "la correa", "🦮", "Im Park muss der Hund an die Leine.", "En el parque el perro tiene que ir con correa."),
    w("der Napf", "el plato (del animal)", "🥣", "Der Napf steht neben der Tür.", "El plato del perro está al lado de la puerta."),
    w("die Hundesteuer", "el impuesto por tener perro", "🧾", "Die Hundesteuer zahlt man einmal im Jahr.", "El impuesto por tener perro se paga una vez al año."),
  ], [
    cz("Im Park muss der Hund an die ___.", "En el parque el perro tiene que ir con correa.", ["Leine", "Straße", "Tür", "Wand"], "Leine", "Sirve para que no se escape."),
    cz("Der ___ steht neben der Tür.", "El plato del perro está al lado de la puerta.", ["Napf", "Stuhl", "Schrank", "Tisch"], "Napf", "De ahí come el animal."),
    { kind: "build", es: "El impuesto por tener perro se paga una vez al año", answer: "Die Hundesteuer zahlt man einmal im Jahr", extra: ["Der", "zahlen", "Monat"] },
    { kind: "write", es: "Decí que en el parque el perro tiene que ir con correa.", references: ["Im Park muss der Hund an die Leine", "Der Hund muss im Park an die Leine"] },
    { kind: "dictation", de: "Der Napf steht neben der Tür", es: "El plato del perro está al lado de la puerta" },
  ], "El primer día", "Una pareja prepara la casa", [
    ["f", "Lea", "Der Napf steht neben der Tür. Haben wir auch eine Leine?", "El plato del perro está al lado de la puerta. ¿Tenemos también una correa?"],
    ["m", "Tom", "Ja, die hängt im Flur. Im Park muss der Hund an die Leine.", "Sí, está colgada en el pasillo. En el parque el perro tiene que ir con correa."],
    ["f", "Lea", "Und die Hundesteuer?", "¿Y el impuesto por tener perro?"],
    ["m", "Tom", "Die zahlt man einmal im Jahr. Ich melde ihn morgen bei der Stadt an.", "Se paga una vez al año. Mañana lo registro en la municipalidad."],
  ], [
    ch("¿Dónde está la correa?", ["En el pasillo", "En la cocina", "En el auto", "En el parque"], "«die hängt im Flur»"),
    ch("¿Cada cuánto se paga el impuesto?", ["Una vez al año", "Todos los meses", "Una sola vez", "Cada semana"], "«einmal im Jahr»"),
    tf("Tom ya registró al perro.", false, "«Ich melde ihn morgen … an»"),
  ]),
  "handyzeit-b1": thema("palabras de hábitos digitales", "⏰", "Sumar palabras sobre el uso del celular.", ["Estas palabras aparecen en charlas sobre el uso del celular."], ["Hábitos digitales."], [
    w("die Bildschirmzeit", "el tiempo de pantalla", "📊", "Meine Bildschirmzeit liegt bei drei Stunden am Tag.", "Mi tiempo de pantalla es de unas tres horas por día."),
    w("die Ablenkung", "la distracción", "🎈", "Das Handy ist eine große Ablenkung.", "El celular es una gran distracción."),
    w("der Flugmodus", "el modo avión", "✈️", "Im Flugmodus bekomme ich keine Anrufe.", "En modo avión no recibo llamadas."),
  ], [
    cz("Das Handy ist eine große ___.", "El celular es una gran distracción.", ["Ablenkung", "Hilfe", "Überraschung", "Lösung"], "Ablenkung", "Te saca la concentración."),
    cz("Im ___ bekomme ich keine Anrufe.", "En modo avión no recibo llamadas.", ["Flugmodus", "Urlaub", "Kino", "Büro"], "Flugmodus", "Función del celular."),
    { kind: "build", es: "El celular es una gran distracción", answer: "Das Handy ist eine große Ablenkung", extra: ["Der", "großer", "sind"] },
    { kind: "write", es: "Decí que en modo avión no recibís llamadas.", references: ["Im Flugmodus bekomme ich keine Anrufe", "Ich bekomme im Flugmodus keine Anrufe"] },
    { kind: "dictation", de: "Meine Bildschirmzeit liegt bei drei Stunden am Tag", es: "Mi tiempo de pantalla es de unas tres horas por día" },
  ], "Antes de estudiar", "Dos estudiantes en la biblioteca", [
    ["m", "Jan", "Ich kann mich nicht konzentrieren. Das Handy ist eine große Ablenkung.", "No me puedo concentrar. El celular es una gran distracción."],
    ["f", "Eva", "Dann mach den Flugmodus an. Im Flugmodus bekomme ich keine Anrufe und lerne viel besser.", "Entonces poné el modo avión. En modo avión no recibo llamadas y estudio mucho mejor."],
    ["m", "Jan", "Wie hoch ist deine Bildschirmzeit?", "¿De cuánto es tu tiempo de pantalla?"],
    ["f", "Eva", "Nur noch eine Stunde am Tag. Früher waren es vier.", "Ya solo una hora por día. Antes eran cuatro."],
  ], [
    ch("¿Qué problema tiene Jan?", ["No se puede concentrar", "Perdió el celular", "No tiene internet", "Está enfermo"], "«Ich kann mich nicht konzentrieren»"),
    ch("¿Qué le recomienda Eva?", ["Poner el modo avión", "Apagar la luz", "Irse a casa", "Comprar otro celular"], "«mach den Flugmodus an»"),
    tf("Eva usa el celular cuatro horas por día.", false, "«Nur noch eine Stunde am Tag»"),
  ]),
};

const F = {
  "fuehrerschein-b1": { prompt: "Escribí un mensaje a un amigo sobre tu experiencia con el registro: en qué etapa estás, qué te costó, cómo te sentís antes del examen y qué te falta.", focus: ["Ich mache gerade den Führerschein / Zuerst muss man die Theorieprüfung bestehen", "Ich bin … durchgefallen / Ich habe … bestanden", "Vor der praktischen Prüfung bin ich nervös / Ich brauche noch … Fahrstunden"], minSentences: 6 },
  "notfall-b1": { prompt: "Escribí lo que dirías en una llamada al 112: dónde estás, qué pasó, cuántos heridos hay, cómo están y qué vas a hacer mientras esperás.", focus: ["Ich möchte einen Unfall melden / Der Unfall ist in der … passiert", "Eine Person ist verletzt / Der Mann / Die Frau ist bei Bewusstsein", "Bitte schicken Sie einen Krankenwagen / Ich bleibe hier, bis …"], minSentences: 6 },
  "tierheim-b1": { prompt: "Escribí un mail a un refugio: qué animal buscás, cómo vivís, cuánto tiempo tenés, quién lo cuidaría durante un viaje y qué querés preguntar.", focus: ["Wir möchten / Ich möchte … aus dem Tierheim holen", "Ist der Hund an Kinder gewöhnt? / Ist er geimpft und gesund?", "Wenn ich verreise, kümmert sich … um ihn / Ich möchte ihn erst einmal kennenlernen"], minSentences: 6 },
  "handyzeit-b1": { prompt: "Escribí sobre tu uso del celular: cuánto lo usás, qué te molesta, qué cambiaste o querés cambiar y qué resultado esperás.", focus: ["Ich verbringe zu viel Zeit am Handy / Ohne Handy fühle ich mich …", "Ich habe die Benachrichtigungen ausgeschaltet / Beim Essen sind Handys …", "Ich habe mir vorgenommen, … zu … / Seitdem …"], minSentences: 6 },
};

export const PACK_LEBEN_39: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
