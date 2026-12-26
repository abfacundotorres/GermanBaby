// A2: tiempo y clima, vacaciones, tareas del hogar, invitaciones.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("wetter-a2", "El tiempo y la ropa", "🌦️", "A2", "Hablar del clima del día y decidir qué llevar.", [
    lesson("a2-we-wetter", "Qué tiempo hace", "Describir el clima y prepararte para él.", "🌤️", [
      v("Heute sind es zwanzig Grad.", "Hoy hay veinte grados.", "🌡️", "Heute sind es zwanzig Grad. Das ist angenehm.", "Hoy hay veinte grados. Es agradable."),
      v("Es ist windig und kalt.", "Hace viento y frío.", "💨", "Es ist windig und kalt. Ich nehme eine Mütze.", "Hace viento y frío. Llevo un gorro."),
      v("Im Sommer ist es sehr heiß.", "En verano hace mucho calor.", "🔥", "Im Sommer ist es sehr heiß. Wir bleiben im Schatten.", "En verano hace mucho calor. Nos quedamos en la sombra."),
      v("Ich brauche einen Regenschirm.", "Necesito un paraguas.", "☂️", "Ich brauche einen Regenschirm. Draußen regnet es.", "Necesito un paraguas. Afuera llueve."),
      v("Morgen scheint die Sonne.", "Mañana sale el sol.", "☀️", "Morgen scheint die Sonne. Wir gehen spazieren.", "Mañana sale el sol. Vamos a caminar."),
      v("Es gibt ein Gewitter.", "Hay una tormenta.", "⛈️", "Es gibt ein Gewitter. Bleib lieber zu Hause.", "Hay una tormenta. Mejor quedate en casa."),
    ], [
      cz("Heute sind es zwanzig ___.", "Hoy hay veinte grados.", ["Grad", "Uhr", "Euro", "Meter"], "Grad", "Temperatura."),
      cz("Es ist windig und ___.", "Hace viento y frío.", ["kalt", "laut", "klein", "teuer"], "kalt", "Frío."),
      cz("Ich brauche einen ___.", "Necesito un paraguas.", ["Regenschirm", "Teller", "Stuhl", "Kuchen"], "Regenschirm", "Para la lluvia."),
      cz("Morgen ___ die Sonne.", "Mañana sale el sol.", ["scheint", "isst", "kauft", "liegt"], "scheint", "«die Sonne scheint»."),
      { kind: "build", es: "En verano hace mucho calor", answer: "Im Sommer ist es sehr heiß", extra: ["Am", "sind", "kalt"] },
      { kind: "write", es: "Decí que hay una tormenta.", references: ["Es gibt ein Gewitter", "Es gibt ein Gewitter."] },
      { kind: "dictation", de: "Es ist windig und kalt", es: "Hace viento y frío" },
      { kind: "speak", de: "Ich brauche einen Regenschirm", es: "Necesito un paraguas" },
    ], "Por la mañana", "Dos compañeros miran por la ventana", [
      ["f", "Eva", "Es ist windig und kalt. Ich brauche einen Regenschirm.", "Hace viento y frío. Necesito un paraguas."],
      ["m", "Jan", "Heute sind es nur zehn Grad. Es gibt ein Gewitter.", "Hoy hay solo diez grados. Hay una tormenta."],
      ["f", "Eva", "Und morgen?", "¿Y mañana?"],
      ["m", "Jan", "Morgen scheint die Sonne.", "Mañana sale el sol."],
    ], [
      ch("¿Qué necesita Eva?", ["Un paraguas", "Un sombrero", "Un abrigo", "Un auto"], "«Regenschirm»"),
      ch("¿Cuántos grados hay hoy?", ["Diez", "Veinte", "Treinta", "Cero"], "«zehn Grad»"),
      tf("Mañana hay tormenta.", false, "«scheint die Sonne»"),
    ], ["En Alemania el clima cambia rápido: conviene llevar siempre algo de abrigo y un paraguas."], []),
  ], "Sos un/a compañero/a de trabajo alemán/a. Tuteás (du). Hablás con el usuario del clima de hoy y de mañana y de qué conviene llevar.", "Guten Morgen! Hast du schon gesehen, wie das Wetter heute ist?", "¡Buen día! ¿Ya viste qué tiempo hace hoy?"),

  unit("urlaub-a2", "Preparar las vacaciones", "🏖️", "A2", "Contar tus planes de viaje y organizar lo básico.", [
    lesson("a2-ur-urlaub", "Planes de viaje", "Hablar de fechas, hotel y equipaje.", "🧳", [
      v("Wir fahren im August in den Urlaub.", "Nos vamos de vacaciones en agosto.", "📅", "Wir fahren im August in den Urlaub. Das Meer ist warm.", "Nos vamos de vacaciones en agosto. El mar está tibio."),
      v("Ich habe ein Hotelzimmer gebucht.", "Reservé una habitación de hotel.", "🏨", "Ich habe ein Hotelzimmer gebucht. Es hat einen Balkon.", "Reservé una habitación de hotel. Tiene balcón."),
      v("Das Hotel liegt am Strand.", "El hotel está en la playa.", "🏖️", "Das Hotel liegt am Strand. Wir gehen zu Fuß.", "El hotel está en la playa. Vamos a pie."),
      v("Wir bleiben eine Woche.", "Nos quedamos una semana.", "🗓️", "Wir bleiben eine Woche. Dann fliegen wir zurück.", "Nos quedamos una semana. Después volvemos en avión."),
      v("Ich muss noch packen.", "Todavía tengo que armar la valija.", "🎒", "Ich muss noch packen. Der Flug ist morgen früh.", "Todavía tengo que armar la valija. El vuelo es mañana temprano."),
      v("Ich brauche meinen Reisepass.", "Necesito mi pasaporte.", "🛂", "Ich brauche meinen Reisepass. Er liegt in der Schublade.", "Necesito mi pasaporte. Está en el cajón."),
    ], [
      cz("Wir fahren im August in den ___.", "Nos vamos de vacaciones en agosto.", ["Urlaub", "Keller", "Supermarkt", "Garten"], "Urlaub", "Vacaciones."),
      cz("Ich habe ein Hotelzimmer ___.", "Reservé una habitación de hotel.", ["gebucht", "gegessen", "gewaschen", "geputzt"], "gebucht", "«buchen»."),
      cz("Das Hotel liegt am ___.", "El hotel está en la playa.", ["Strand", "Tisch", "Bahnhof", "Fenster"], "Strand", "Playa."),
      cz("Ich brauche meinen ___.", "Necesito mi pasaporte.", ["Reisepass", "Löffel", "Teppich", "Schuh"], "Reisepass", "Documento de viaje."),
      { kind: "build", es: "Nos quedamos una semana", answer: "Wir bleiben eine Woche", extra: ["Ihr", "bleibt", "Monat"] },
      { kind: "write", es: "Decí que todavía tenés que armar la valija.", references: ["Ich muss noch packen", "Ich muss noch packen."] },
      { kind: "dictation", de: "Das Hotel liegt am Strand", es: "El hotel está en la playa" },
      { kind: "speak", de: "Wir fahren im August in den Urlaub", es: "Nos vamos de vacaciones en agosto" },
    ], "Antes del viaje", "Dos amigos hablan de las vacaciones", [
      ["f", "Lea", "Wir fahren im August in den Urlaub. Ich habe ein Hotelzimmer gebucht.", "Nos vamos de vacaciones en agosto. Reservé una habitación de hotel."],
      ["m", "Jan", "Wo liegt das Hotel?", "¿Dónde está el hotel?"],
      ["f", "Lea", "Am Strand. Wir bleiben eine Woche.", "En la playa. Nos quedamos una semana."],
      ["m", "Jan", "Schön! Hast du schon gepackt?", "¡Lindo! ¿Ya armaste la valija?"],
    ], [
      ch("¿Cuándo viajan?", ["En agosto", "En mayo", "En enero", "En marzo"], "«im August»"),
      ch("¿Dónde está el hotel?", ["En la playa", "En la montaña", "En el centro", "En el campo"], "«am Strand»"),
      tf("Se quedan un mes.", false, "«eine Woche»"),
    ], ["Para viajar dentro y fuera de Alemania conviene revisar el pasaporte con tiempo."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Le preguntás al usuario cuándo viaja, dónde se aloja y si ya armó el equipaje.", "Hallo! Fährst du dieses Jahr in den Urlaub?", "¡Hola! ¿Te vas de vacaciones este año?"),

  unit("haushalt-a2", "Tareas del hogar", "🧹", "A2", "Repartir y contar las tareas de la casa.", [
    lesson("a2-ha-haushalt", "Quién hace qué", "Repartir tareas con quien vivís.", "🏠", [
      v("Wer macht heute den Abwasch?", "¿Quién lava los platos hoy?", "🍽️", "Wer macht heute den Abwasch? Ich war gestern dran.", "¿Quién lava los platos hoy? Ayer me tocó a mí."),
      v("Ich muss die Wäsche waschen.", "Tengo que lavar la ropa.", "👕", "Ich muss die Wäsche waschen. Der Korb ist voll.", "Tengo que lavar la ropa. El cesto está lleno."),
      v("Ich räume die Küche auf.", "Ordeno la cocina.", "🧽", "Ich räume die Küche auf. Danach koche ich.", "Ordeno la cocina. Después cocino."),
      v("Der Müll muss raus.", "Hay que sacar la basura.", "🗑️", "Der Müll muss raus. Der Eimer ist voll.", "Hay que sacar la basura. El tacho está lleno."),
      v("Ich gehe staubsaugen.", "Voy a pasar la aspiradora.", "🧹", "Ich gehe staubsaugen. Es ist viel Staub da.", "Voy a pasar la aspiradora. Hay mucho polvo."),
      v("Das Bad ist noch nicht geputzt.", "El baño todavía no está limpio.", "🚿", "Das Bad ist noch nicht geputzt. Machst du es?", "El baño todavía no está limpio. ¿Lo hacés vos?"),
    ], [
      cz("Wer macht heute den ___?", "¿Quién lava los platos hoy?", ["Abwasch", "Schrank", "Bahnhof", "Garten"], "Abwasch", "Lavar los platos."),
      cz("Ich muss die ___ waschen.", "Tengo que lavar la ropa.", ["Wäsche", "Straße", "Katze", "Tür"], "Wäsche", "Ropa sucia."),
      cz("Ich ___ die Küche auf.", "Ordeno la cocina.", ["räume", "esse", "gehe", "sehe"], "räume", "«aufräumen»."),
      cz("Der ___ muss raus.", "Hay que sacar la basura.", ["Müll", "Kuchen", "Bleistift", "Mantel"], "Müll", "Basura."),
      { kind: "build", es: "Voy a pasar la aspiradora", answer: "Ich gehe staubsaugen", extra: ["Du", "gehst", "kochen"] },
      { kind: "write", es: "Decí que hay que sacar la basura.", references: ["Der Müll muss raus", "Der Müll muss raus."] },
      { kind: "dictation", de: "Ich räume die Küche auf", es: "Ordeno la cocina" },
      { kind: "speak", de: "Das Bad ist noch nicht geputzt", es: "El baño todavía no está limpio" },
    ], "En casa", "Dos compañeros de piso reparten tareas", [
      ["m", "Tom", "Wer macht heute den Abwasch?", "¿Quién lava los platos hoy?"],
      ["f", "Lea", "Ich räume die Küche auf. Du musst die Wäsche waschen.", "Yo ordeno la cocina. Vos tenés que lavar la ropa."],
      ["m", "Tom", "Okay. Und der Müll muss raus.", "Bueno. Y hay que sacar la basura."],
      ["f", "Lea", "Das mache ich. Danach gehe ich staubsaugen.", "Eso lo hago yo. Después paso la aspiradora."],
    ], [
      ch("¿Qué hace Lea en la cocina?", ["La ordena", "La pinta", "La alquila", "Cocina"], "«räume die Küche auf»"),
      ch("¿Qué tiene que hacer Tom?", ["Lavar la ropa", "Pasar la aspiradora", "Cocinar", "Salir"], "«Wäsche waschen»"),
      tf("Lea pasa la aspiradora después.", true, "«Danach gehe ich staubsaugen»"),
    ], ["En muchos departamentos compartidos se hace un plan semanal de tareas."], []),
  ], "Sos un/a compañero/a de piso alemán/a. Tuteás (du). Repartís con el usuario las tareas de hoy: platos, ropa, basura y limpieza.", "Hallo! Wer macht heute den Abwasch?", "¡Hola! ¿Quién lava los platos hoy?"),

  unit("einladung-a2", "Invitaciones", "💌", "A2", "Aceptar, rechazar y organizar una fiesta.", [
    lesson("a2-ei-einladung", "Aceptar y rechazar", "Responder a una invitación con educación.", "🎉", [
      v("Ich komme gern.", "Voy con gusto.", "👍", "Ich komme gern. Danke für alles.", "Voy con gusto. Gracias por todo."),
      v("Leider kann ich nicht kommen.", "Lamentablemente no puedo ir.", "😔", "Leider kann ich nicht kommen. Ich muss arbeiten.", "Lamentablemente no puedo ir. Tengo que trabajar."),
      v("Soll ich etwas mitbringen?", "¿Llevo algo?", "🎁", "Soll ich etwas mitbringen? Ich kann einen Salat machen.", "¿Llevo algo? Puedo hacer una ensalada."),
      v("Wann fängt die Feier an?", "¿Cuándo empieza la fiesta?", "🕖", "Wann fängt die Feier an? Ich komme etwas später.", "¿Cuándo empieza la fiesta? Llego un poco más tarde."),
      v("Wie ist die Adresse?", "¿Cuál es la dirección?", "📍", "Wie ist die Adresse? Ich finde das Haus nicht.", "¿Cuál es la dirección? No encuentro la casa."),
      v("Bis Samstag!", "¡Hasta el sábado!", "👋", "Bis Samstag! Ich freue mich.", "¡Hasta el sábado! Tengo ganas."),
    ], [
      cz("Ich komme ___.", "Voy con gusto.", ["gern", "nie", "kalt", "klein"], "gern", "Aceptar."),
      cz("___ kann ich nicht kommen.", "Lamentablemente no puedo ir.", ["Leider", "Heute", "Danke", "Gern"], "Leider", "Rechazar con pena."),
      cz("Soll ich etwas ___?", "¿Llevo algo?", ["mitbringen", "mitgehen", "mitfahren", "mitmachen"], "mitbringen", "Traer algo."),
      cz("Wann ___ die Feier an?", "¿Cuándo empieza la fiesta?", ["fängt", "geht", "isst", "liegt"], "fängt", "«anfangen»."),
      { kind: "build", es: "¿Cuál es la dirección?", answer: "Wie ist die Adresse", extra: ["Wo", "sind", "Straße"] },
      { kind: "write", es: "Decí que lamentablemente no podés ir.", references: ["Leider kann ich nicht kommen", "Leider kann ich nicht kommen."] },
      { kind: "dictation", de: "Soll ich etwas mitbringen", es: "¿Llevo algo?" },
      { kind: "speak", de: "Wann fängt die Feier an", es: "¿Cuándo empieza la fiesta?" },
    ], "Por mensaje", "Dos amigos organizan una fiesta", [
      ["f", "Eva", "Ich mache am Samstag eine Feier. Kommst du?", "Hago una fiesta el sábado. ¿Venís?"],
      ["m", "Jan", "Ich komme gern. Soll ich etwas mitbringen?", "Voy con gusto. ¿Llevo algo?"],
      ["f", "Eva", "Bring bitte Getränke mit.", "Traé bebidas, por favor."],
      ["m", "Jan", "Gut. Wie ist die Adresse? Bis Samstag!", "Bien. ¿Cuál es la dirección? ¡Hasta el sábado!"],
    ], [
      ch("¿Cuándo es la fiesta?", ["El sábado", "El lunes", "El jueves", "El domingo"], "«am Samstag»"),
      ch("¿Qué debe llevar Jan?", ["Bebidas", "Un postre", "Música", "Nada"], "«Getränke»"),
      tf("Jan rechaza la invitación.", false, "«Ich komme gern»"),
    ], ["Entre amigos se pregunta «Soll ich etwas mitbringen?» antes de ir a una fiesta."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Invitás al usuario a una fiesta el sábado y respondés a sus preguntas sobre hora, dirección y qué llevar.", "Hallo! Ich mache am Samstag eine Feier. Kommst du?", "¡Hola! Hago una fiesta el sábado. ¿Venís?"),
];

const R: Record<string, Lesson> = {
  "wetter-a2": reading("Ein kalter Tag", "Leer sobre un día de clima cambiante.", [], [], "Wind und Regen",
    ["Heute ist es windig und kalt. Es sind nur zehn Grad. Eva schaut aus dem Fenster und sagt: Ich brauche einen Regenschirm. Am Nachmittag gibt es ein Gewitter.", "Jan erzählt: Im Sommer ist es sehr heiß, aber heute nicht. Morgen scheint die Sonne. Dann gehen sie im Park spazieren. Eva freut sich darauf."],
    ["Hoy hace viento y frío. Hay solo diez grados. Eva mira por la ventana y dice: necesito un paraguas. Por la tarde hay una tormenta.", "Jan cuenta: en verano hace mucho calor, pero hoy no. Mañana sale el sol. Entonces van a caminar al parque. Eva se alegra por eso."],
    [{ type: "choice", q: "¿Cuántos grados hay?", options: ["Diez", "Veinte", "Treinta", "Cinco"], answer: "Diez", why: "«zehn Grad»" },
     { type: "choice", q: "¿Qué necesita Eva?", options: ["Un paraguas", "Un sombrero", "Un abanico", "Un coche"], answer: "Un paraguas", why: "«Regenschirm»" },
     { type: "choice", q: "¿Cuándo hay tormenta?", options: ["Por la tarde", "Por la mañana", "De noche", "Mañana"], answer: "Por la tarde", why: "«Am Nachmittag»" },
     { type: "tf", q: "Hoy hace mucho calor.", answer: false, why: "«windig und kalt»" },
     { type: "tf", q: "Mañana sale el sol.", answer: true, why: "«scheint die Sonne»" },
     { type: "tf", q: "Van a caminar mañana.", answer: true, why: "«spazieren»" }]),
  "urlaub-a2": reading("Vor der Reise", "Leer sobre los preparativos de un viaje.", [], [], "Ab ans Meer",
    ["Lea und ihre Familie fahren im August in den Urlaub. Sie haben ein Hotelzimmer gebucht. Das Hotel liegt am Strand. Sie bleiben eine Woche.", "Heute muss Lea noch packen. Sie braucht ihren Reisepass und die Tickets. Der Pass liegt in der Schublade. Morgen früh fliegen sie los. Die Kinder freuen sich sehr."],
    ["Lea y su familia se van de vacaciones en agosto. Reservaron una habitación de hotel. El hotel está en la playa. Se quedan una semana.", "Hoy Lea todavía tiene que armar la valija. Necesita su pasaporte y los pasajes. El pasaporte está en el cajón. Mañana temprano salen en avión. Los chicos están muy contentos."],
    [{ type: "choice", q: "¿Cuándo viajan?", options: ["En agosto", "En mayo", "En abril", "En enero"], answer: "En agosto", why: "«im August»" },
     { type: "choice", q: "¿Dónde está el hotel?", options: ["En la playa", "En la ciudad", "En el campo", "En la montaña"], answer: "En la playa", why: "«am Strand»" },
     { type: "choice", q: "¿Cuánto tiempo se quedan?", options: ["Una semana", "Un mes", "Un día", "Dos años"], answer: "Una semana", why: "«eine Woche»" },
     { type: "tf", q: "Lea ya armó la valija.", answer: false, why: "«Nein, ich muss noch packen»" },
     { type: "tf", q: "El pasaporte está en el cajón.", answer: true, why: "«in der Schublade»" },
     { type: "tf", q: "Viajan en tren.", answer: false, why: "«fliegen»" }]),
  "haushalt-a2": reading("Der Putzplan", "Leer sobre el reparto de tareas.", [], [], "Wer macht was?",
    ["Tom und Lea wohnen zusammen. Heute müssen sie viel machen. Lea räumt die Küche auf. Tom muss die Wäsche waschen. Der Müll muss auch raus.", "Das Bad ist noch nicht geputzt. Tom sagt: Das mache ich später. Danach geht er staubsaugen. Wer macht heute den Abwasch? Lea war gestern dran, also macht Tom ihn."],
    ["Tom y Lea viven juntos. Hoy tienen mucho para hacer. Lea ordena la cocina. Tom tiene que lavar la ropa. También hay que sacar la basura.", "El baño todavía no está limpio. Tom dice: eso lo hago más tarde. Después va a pasar la aspiradora. ¿Quién lava los platos hoy? Ayer le tocó a Lea, así que los lava Tom."],
    [{ type: "choice", q: "¿Quién ordena la cocina?", options: ["Lea", "Tom", "Los dos", "Nadie"], answer: "Lea", why: "«Lea räumt die Küche auf»" },
     { type: "choice", q: "¿Qué lava Tom?", options: ["La ropa", "El auto", "La puerta", "La ventana"], answer: "La ropa", why: "«Wäsche waschen»" },
     { type: "choice", q: "¿Quién lava los platos hoy?", options: ["Tom", "Lea", "Un vecino", "Nadie"], answer: "Tom", why: "«macht Tom ihn»" },
     { type: "tf", q: "El baño ya está limpio.", answer: false, why: "«noch nicht geputzt»" },
     { type: "tf", q: "Hay que sacar la basura.", answer: true, why: "«Der Müll muss auch raus»" },
     { type: "tf", q: "Tom pasa la aspiradora después.", answer: true, why: "«Danach geht er staubsaugen»" }]),
  "einladung-a2": reading("Eine Party am Samstag", "Leer sobre una invitación.", [], [], "Kommst du?",
    ["Eva lädt Freunde zur Feier am Samstag ein. Jan schreibt: Ich komme gern. Soll ich etwas mitbringen? Eva antwortet: Bring bitte Getränke mit.", "Eine Freundin schreibt: Leider kann ich nicht kommen. Ich muss arbeiten. Jan fragt noch: Wann fängt die Feier an? Wie ist die Adresse? Eva schickt alles. Jan schreibt zum Schluss: Bis Samstag!"],
    ["Eva invita a sus amigos a la fiesta del sábado. Jan escribe: voy con gusto. ¿Llevo algo? Eva responde: traé bebidas, por favor.", "Una amiga escribe: lamentablemente no puedo ir. Tengo que trabajar. Jan pregunta además: ¿cuándo empieza la fiesta? ¿Cuál es la dirección? Eva le manda todo. Jan escribe al final: ¡hasta el sábado!"],
    [{ type: "choice", q: "¿Cuándo es la fiesta?", options: ["El sábado", "El lunes", "El viernes", "El domingo"], answer: "El sábado", why: "«am Samstag»" },
     { type: "choice", q: "¿Qué debe llevar Jan?", options: ["Bebidas", "Pan", "Flores", "Música"], answer: "Bebidas", why: "«Getränke»" },
     { type: "choice", q: "¿Por qué no puede ir la amiga?", options: ["Tiene que trabajar", "Está de viaje", "Está enferma", "No quiere"], answer: "Tiene que trabajar", why: "«Ich muss arbeiten»" },
     { type: "tf", q: "Jan acepta la invitación.", answer: true, why: "«Ich komme gern»" },
     { type: "tf", q: "Jan no pregunta la dirección.", answer: false, why: "«Wie ist die Adresse?»" },
     { type: "tf", q: "La fiesta es el domingo.", answer: false, why: "«Samstag»" }]),
};

const P: Record<string, Lesson> = {
  "wetter-a2": practice("clima", "Repasar el clima con situaciones nuevas.", [
    pcz("Heute sind es fünfzehn ___.", "Hoy hay quince grados.", ["Grad", "Uhr", "Euro", "Meter"], "Grad", "Temperatura."),
    pcz("Es ist ___ und kalt.", "Hace viento y frío.", ["windig", "teuer", "klein", "müde"], "windig", "Viento."),
    pcz("Im Sommer ist es sehr ___.", "En verano hace mucho calor.", ["heiß", "kalt", "laut", "leise"], "heiß", "Calor."),
    qz("¿Qué significa «Gewitter»?", ["tormenta", "nieve", "niebla", "calor"], "tormenta", "Rayos y truenos."),
    { kind: "build", es: "Mañana sale el sol", answer: "Morgen scheint die Sonne", extra: ["Heute", "scheinen", "Mond"] },
    { kind: "write", es: "Decí que necesitás un paraguas.", references: ["Ich brauche einen Regenschirm", "Ich brauche einen Regenschirm."] },
    { kind: "dictation", de: "Es gibt ein Gewitter", es: "Hay una tormenta" },
    { kind: "speak", de: "Im Sommer ist es sehr heiß", es: "En verano hace mucho calor" },
  ], "En la oficina", "Dos colegas hablan del clima", [
    ["f", "Frau Beck", "Heute sind es nur fünfzehn Grad. Es ist windig und kalt.", "Hoy hay solo quince grados. Hace viento y frío."],
    ["m", "Herr Roth", "Ja, ich brauche einen Regenschirm. Es gibt ein Gewitter.", "Sí, necesito un paraguas. Hay una tormenta."],
    ["f", "Frau Beck", "Morgen scheint die Sonne.", "Mañana sale el sol."],
    ["m", "Herr Roth", "Im Sommer ist es sehr heiß. Das mag ich lieber.", "En verano hace mucho calor. Eso me gusta más."],
  ], [
    ch("¿Cuántos grados hay hoy?", ["Quince", "Veinte", "Treinta", "Cinco"], "«fünfzehn Grad»"),
    ch("¿Qué necesita Herr Roth?", ["Un paraguas", "Un sombrero", "Un abanico", "Un coche"], "«Regenschirm»"),
    tf("Mañana hay tormenta.", false, "«scheint die Sonne»"),
  ]),
  "urlaub-a2": practice("vacaciones", "Repasar vocabulario de viaje con situaciones nuevas.", [
    pcz("Wir fahren im Juli in den ___.", "Nos vamos de vacaciones en julio.", ["Urlaub", "Keller", "Supermarkt", "Garten"], "Urlaub", "Vacaciones."),
    pcz("Ich habe ein Zimmer ___.", "Reservé una habitación.", ["gebucht", "gegessen", "gewaschen", "geputzt"], "gebucht", "«buchen»."),
    pcz("Das Hotel liegt am ___.", "El hotel está en la playa.", ["Strand", "Tisch", "Bahnhof", "Fenster"], "Strand", "Playa."),
    qz("¿Qué significa «packen»?", ["armar la valija", "pagar", "pintar", "pegar"], "armar la valija", "Hacer el equipaje."),
    { kind: "build", es: "Necesito mi pasaporte", answer: "Ich brauche meinen Reisepass", extra: ["Du", "braucht", "Koffer"] },
    { kind: "write", es: "Decí que se quedan una semana.", references: ["Wir bleiben eine Woche", "Wir bleiben eine Woche."] },
    { kind: "dictation", de: "Ich muss noch packen", es: "Todavía tengo que armar la valija" },
    { kind: "speak", de: "Wir bleiben eine Woche", es: "Nos quedamos una semana" },
  ], "En el aeropuerto", "Una pareja viaja", [
    ["m", "Tom", "Wir fahren im Juli in den Urlaub. Das Hotel liegt am Strand.", "Nos vamos de vacaciones en julio. El hotel está en la playa."],
    ["f", "Lea", "Ich habe ein Zimmer gebucht. Wir bleiben eine Woche.", "Reservé una habitación. Nos quedamos una semana."],
    ["m", "Tom", "Hast du deinen Reisepass?", "¿Tenés tu pasaporte?"],
    ["f", "Lea", "Ja, er ist in der Tasche. Ich muss nur noch packen.", "Sí, está en la cartera. Solo me falta armar la valija."],
  ], [
    ch("¿Cuándo viajan?", ["En julio", "En agosto", "En mayo", "En enero"], "«im Juli»"),
    ch("¿Dónde está el pasaporte?", ["En la cartera", "En la mesa", "En el hotel", "En el auto"], "«in der Tasche»"),
    tf("Lea ya armó la valija.", false, "«muss nur noch packen»"),
  ]),
  "haushalt-a2": practice("hogar", "Repasar tareas con situaciones nuevas.", [
    pcz("Wer macht heute den ___?", "¿Quién lava los platos hoy?", ["Abwasch", "Schrank", "Bahnhof", "Garten"], "Abwasch", "Platos."),
    pcz("Ich muss die ___ waschen.", "Tengo que lavar la ropa.", ["Wäsche", "Straße", "Katze", "Tür"], "Wäsche", "Ropa."),
    pcz("Der ___ muss raus.", "Hay que sacar la basura.", ["Müll", "Kuchen", "Bleistift", "Mantel"], "Müll", "Basura."),
    qz("¿Qué significa «aufräumen»?", ["ordenar", "romper", "comprar", "cocinar"], "ordenar", "Poner en orden."),
    { kind: "build", es: "Ordeno la cocina", answer: "Ich räume die Küche auf", extra: ["Du", "räumt", "Bad"] },
    { kind: "write", es: "Decí que el baño no está limpio.", references: ["Das Bad ist noch nicht geputzt", "Das Bad ist nicht geputzt"] },
    { kind: "dictation", de: "Ich gehe staubsaugen", es: "Voy a pasar la aspiradora" },
    { kind: "speak", de: "Der Müll muss raus", es: "Hay que sacar la basura" },
  ], "En el departamento", "Dos amigos limpian", [
    ["f", "Eva", "Ich muss die Wäsche waschen. Wer macht heute den Abwasch?", "Tengo que lavar la ropa. ¿Quién lava los platos hoy?"],
    ["m", "Jan", "Das mache ich. Der Müll muss auch raus.", "Eso lo hago yo. También hay que sacar la basura."],
    ["f", "Eva", "Danke. Danach räume ich die Küche auf.", "Gracias. Después ordeno la cocina."],
    ["m", "Jan", "Und ich gehe staubsaugen.", "Y yo voy a pasar la aspiradora."],
  ], [
    ch("¿Quién lava la ropa?", ["Eva", "Jan", "Los dos", "Nadie"], "Eva dice «Ich muss die Wäsche waschen»"),
    ch("¿Qué hace Jan al final?", ["Pasa la aspiradora", "Cocina", "Sale", "Duerme"], "«staubsaugen»"),
    tf("Jan lava los platos.", true, "«Das mache ich»"),
  ]),
  "einladung-a2": practice("fiesta", "Repasar invitaciones con situaciones nuevas.", [
    pcz("Ich komme ___.", "Voy con gusto.", ["gern", "nie", "kalt", "klein"], "gern", "Aceptar."),
    pcz("Soll ich etwas ___?", "¿Llevo algo?", ["mitbringen", "mitgehen", "mitfahren", "mitmachen"], "mitbringen", "Traer algo."),
    pcz("Wie ist die ___?", "¿Cuál es la dirección?", ["Adresse", "Gabel", "Jacke", "Suppe"], "Adresse", "Dónde queda."),
    qz("¿Qué significa «Feier»?", ["fiesta", "feria", "fila", "fiebre"], "fiesta", "Celebración."),
    { kind: "build", es: "¿Cuándo empieza la fiesta?", answer: "Wann fängt die Feier an", extra: ["Wo", "fangen", "Party"] },
    { kind: "write", es: "Decí que lamentablemente no podés ir.", references: ["Leider kann ich nicht kommen", "Leider kann ich nicht kommen."] },
    { kind: "dictation", de: "Bis Samstag", es: "Hasta el sábado" },
    { kind: "speak", de: "Ich komme gern", es: "Voy con gusto" },
  ], "Por teléfono", "Una invitada llama", [
    ["f", "Lea", "Danke für alles. Ich komme gern. Wann fängt die Feier an?", "Gracias por todo. Voy con gusto. ¿Cuándo empieza la fiesta?"],
    ["m", "Tom", "Um acht Uhr. Die Adresse schicke ich dir.", "A las ocho. Te mando la dirección."],
    ["f", "Lea", "Soll ich etwas mitbringen?", "¿Llevo algo?"],
    ["m", "Tom", "Nein, nur gute Laune. Bis Samstag!", "No, solo buen humor. ¡Hasta el sábado!"],
  ], [
    ch("¿A qué hora empieza?", ["A las ocho", "A las seis", "A las diez", "A mediodía"], "«um acht Uhr»"),
    ch("¿Qué debe llevar Lea?", ["Nada", "Bebidas", "Un postre", "Música"], "«nur gute Laune»"),
    tf("Lea acepta la invitación.", true, "«Ich komme gern»"),
  ]),
};

const L: Record<string, Lesson> = {
  "wetter-a2": listening("una charla larga sobre el clima", "Seguir una charla larga sobre el tiempo y la ropa.", "En la parada", "Dos vecinos esperan el colectivo", [
    ["f", "Frau Beck", "Guten Morgen! Ist das ein Wetter!", "¡Buen día! ¡Qué tiempo!"],
    ["m", "Herr Said", "Ja, es ist windig und kalt.", "Sí, hace viento y frío."],
    ["f", "Frau Beck", "Wie viele Grad sind es heute?", "¿Cuántos grados hay hoy?"],
    ["m", "Herr Said", "Nur zehn Grad. Gestern waren es zwanzig.", "Solo diez grados. Ayer había veinte."],
    ["f", "Frau Beck", "Ich brauche einen Regenschirm.", "Necesito un paraguas."],
    ["m", "Herr Said", "Ja, am Nachmittag gibt es ein Gewitter.", "Sí, por la tarde hay una tormenta."],
    ["f", "Frau Beck", "Und morgen?", "¿Y mañana?"],
    ["m", "Herr Said", "Morgen scheint die Sonne.", "Mañana sale el sol."],
    ["f", "Frau Beck", "Wunderbar. Dann gehe ich spazieren.", "Maravilloso. Entonces voy a caminar."],
    ["m", "Herr Said", "Im Sommer ist es hier sehr heiß.", "En verano aquí hace mucho calor."],
    ["f", "Frau Beck", "Das mag ich lieber als die Kälte.", "Eso me gusta más que el frío."],
    ["m", "Herr Said", "Da kommt der Bus. Einen schönen Tag!", "Ahí viene el colectivo. ¡Que tenga un lindo día!"],
  ], [
    ch("¿Cómo está el clima hoy?", ["Ventoso y frío", "Caluroso", "Soleado", "Nevado"], "«windig und kalt»"),
    ch("¿Cuántos grados hay hoy?", ["Diez", "Veinte", "Treinta", "Cero"], "«zehn Grad»"),
    ch("¿Cuándo hay tormenta?", ["Por la tarde", "Por la mañana", "De noche", "Mañana"], "«am Nachmittag»"),
    ch("¿Qué hará Frau Beck mañana?", ["Caminar", "Trabajar", "Viajar", "Dormir"], "«spazieren»"),
    tf("Ayer hacía más calor.", true, "«gestern waren es zwanzig»"),
    tf("A Frau Beck le gusta más el frío.", false, "«lieber als die Kälte»"),
  ]),
  "urlaub-a2": listening("una charla larga sobre vacaciones", "Seguir una charla larga sobre un viaje.", "En un café", "Dos amigos hablan de viajes", [
    ["f", "Lea", "Wir fahren im August in den Urlaub.", "Nos vamos de vacaciones en agosto."],
    ["m", "Jan", "Wie schön! Wohin fahrt ihr?", "¡Qué lindo! ¿Adónde van?"],
    ["f", "Lea", "Ans Meer. Das Hotel liegt am Strand.", "Al mar. El hotel está en la playa."],
    ["m", "Jan", "Habt ihr schon ein Zimmer gebucht?", "¿Ya reservaron una habitación?"],
    ["f", "Lea", "Ja, ich habe ein Hotelzimmer gebucht.", "Sí, reservé una habitación de hotel."],
    ["m", "Jan", "Wie lange bleibt ihr?", "¿Cuánto tiempo se quedan?"],
    ["f", "Lea", "Wir bleiben eine Woche.", "Nos quedamos una semana."],
    ["m", "Jan", "Hast du schon gepackt?", "¿Ya armaste la valija?"],
    ["f", "Lea", "Nein, ich muss noch packen.", "No, todavía tengo que armarla."],
    ["m", "Jan", "Brauchst du deinen Reisepass?", "¿Necesitás tu pasaporte?"],
    ["f", "Lea", "Ja, er liegt in der Schublade.", "Sí, está en el cajón."],
    ["m", "Jan", "Dann gute Reise und viel Sonne!", "Entonces buen viaje y mucho sol."],
  ], [
    ch("¿Cuándo viajan?", ["En agosto", "En mayo", "En enero", "En marzo"], "«im August»"),
    ch("¿Dónde está el hotel?", ["En la playa", "En la ciudad", "En el campo", "En la montaña"], "«am Strand»"),
    ch("¿Cuánto tiempo se quedan?", ["Una semana", "Un mes", "Un día", "Dos años"], "«eine Woche»"),
    ch("¿Dónde está el pasaporte?", ["En el cajón", "En la valija", "En el hotel", "En el auto"], "«in der Schublade»"),
    tf("Lea ya armó la valija.", false, "«Heute muss Lea noch packen»"),
    tf("Lea ya reservó la habitación.", true, "«gebucht»"),
  ]),
  "haushalt-a2": listening("una charla larga sobre tareas", "Seguir un reparto largo de tareas de casa.", "En casa", "Dos compañeros de piso", [
    ["m", "Tom", "Heute müssen wir viel machen.", "Hoy tenemos que hacer mucho."],
    ["f", "Lea", "Ja. Wer macht heute den Abwasch?", "Sí. ¿Quién lava los platos hoy?"],
    ["m", "Tom", "Gestern warst du dran, also ich.", "Ayer te tocó a vos, así que yo."],
    ["f", "Lea", "Danke. Ich räume die Küche auf.", "Gracias. Yo ordeno la cocina."],
    ["m", "Tom", "Ich muss auch die Wäsche waschen.", "Yo también tengo que lavar la ropa."],
    ["f", "Lea", "Der Müll muss raus.", "Hay que sacar la basura."],
    ["m", "Tom", "Das mache ich auf dem Weg.", "Eso lo hago en el camino."],
    ["f", "Lea", "Das Bad ist noch nicht geputzt.", "El baño todavía no está limpio."],
    ["m", "Tom", "Das mache ich später, okay?", "Eso lo hago más tarde, ¿bueno?"],
    ["f", "Lea", "Gut. Danach gehe ich staubsaugen.", "Bien. Después paso la aspiradora."],
    ["m", "Tom", "Dann bin ich fertig und koche etwas.", "Entonces termino y cocino algo."],
    ["f", "Lea", "Super, ich habe schon Hunger!", "¡Genial, ya tengo hambre!"],
  ], [
    ch("¿Quién lava los platos hoy?", ["Tom", "Lea", "Un vecino", "Nadie"], "«also ich»"),
    ch("¿Qué hace Lea en la cocina?", ["La ordena", "La pinta", "Cocina", "La limpia con vapor"], "«räume die Küche auf»"),
    ch("¿Qué hace Lea después?", ["Pasa la aspiradora", "Lava la ropa", "Sale", "Compra"], "«staubsaugen»"),
    ch("¿Qué hace Tom al final?", ["Cocina", "Duerme", "Sale", "Estudia"], "«koche etwas»"),
    tf("El baño ya está limpio.", false, "«noch nicht geputzt»"),
    tf("Tom lava la ropa.", true, "«Wäsche waschen»"),
  ]),
  "einladung-a2": listening("una charla larga sobre una fiesta", "Seguir una charla larga que organiza una fiesta.", "Por teléfono", "Dos amigos organizan", [
    ["f", "Eva", "Hallo Jan! Ich mache am Samstag eine Feier.", "¡Hola Jan! Hago una fiesta el sábado."],
    ["m", "Jan", "Das klingt gut. Ich komme gern.", "Suena bien. Voy con gusto."],
    ["f", "Eva", "Wunderbar. Die Feier fängt um acht an.", "Maravilloso. La fiesta empieza a las ocho."],
    ["m", "Jan", "Soll ich etwas mitbringen?", "¿Llevo algo?"],
    ["f", "Eva", "Bring bitte Getränke mit.", "Traé bebidas, por favor."],
    ["m", "Jan", "Kein Problem. Wie ist die Adresse?", "No hay problema. ¿Cuál es la dirección?"],
    ["f", "Eva", "Ich schicke sie dir gleich.", "Te la mando enseguida."],
    ["m", "Jan", "Wer kommt noch?", "¿Quién más viene?"],
    ["f", "Eva", "Lea kommt. Leider kann Tom nicht kommen.", "Viene Lea. Lamentablemente Tom no puede venir."],
    ["m", "Jan", "Schade. Er muss sicher arbeiten.", "Qué lástima. Seguro tiene que trabajar."],
    ["f", "Eva", "Ja, genau. Dann sehen wir uns am Samstag.", "Sí, justo. Entonces nos vemos el sábado."],
    ["m", "Jan", "Super. Bis Samstag!", "Genial. ¡Hasta el sábado!"],
  ], [
    ch("¿Cuándo es la fiesta?", ["El sábado", "El lunes", "El viernes", "El domingo"], "«am Samstag»"),
    ch("¿A qué hora empieza?", ["A las ocho", "A las seis", "A las diez", "A mediodía"], "«um acht»"),
    ch("¿Qué debe llevar Jan?", ["Bebidas", "Pan", "Flores", "Música"], "«Getränke»"),
    ch("¿Quién no puede ir?", ["Tom", "Lea", "Jan", "Eva"], "«kann Tom nicht kommen»"),
    tf("Eva manda la dirección enseguida.", true, "«gleich»"),
    tf("Jan rechaza la invitación.", false, "«Ich komme gern»"),
  ]),
};

const T: Record<string, Lesson> = {
  "wetter-a2": thema("palabras del clima", "🌂", "Sumar palabras de clima y ropa.", ["Estas palabras aparecen al preparar la ropa según el tiempo."], ["Clima."], [
    w("die Sonnencreme", "el protector solar", "🧴", "Die Sonnencreme liegt in der Tasche.", "El protector solar está en la cartera."),
    w("die Regenjacke", "la campera de lluvia", "🧥", "Die Regenjacke hängt an der Tür.", "La campera de lluvia cuelga de la puerta."),
    w("die Windstärke", "la fuerza del viento", "🌬️", "Die Windstärke ist heute hoch.", "La fuerza del viento es alta hoy."),
  ], [
    cz("Die ___ liegt in der Tasche.", "El protector solar está en la cartera.", ["Sonnencreme", "Regenjacke", "Windstärke", "Gabel"], "Sonnencreme", "Para el sol."),
    cz("Die ___ hängt an der Tür.", "La campera de lluvia cuelga de la puerta.", ["Regenjacke", "Sonnencreme", "Windstärke", "Suppe"], "Regenjacke", "Para la lluvia."),
    { kind: "build", es: "La fuerza del viento es alta hoy", answer: "Die Windstärke ist heute hoch", extra: ["Der", "sind", "klein"] },
    { kind: "write", es: "Decí que el protector solar está en la cartera.", references: ["Die Sonnencreme liegt in der Tasche", "Die Sonnencreme liegt in der Tasche."] },
    { kind: "dictation", de: "Die Regenjacke hängt an der Tür", es: "La campera de lluvia cuelga de la puerta" },
  ], "Antes de salir", "Dos amigos se preparan", [
    ["f", "Eva", "Die Sonnencreme liegt in der Tasche.", "El protector solar está en la cartera."],
    ["m", "Jan", "Die Regenjacke hängt an der Tür. Die Windstärke ist heute hoch.", "La campera de lluvia cuelga de la puerta. La fuerza del viento es alta hoy."],
    ["f", "Eva", "Dann nehme ich beides mit.", "Entonces llevo las dos cosas."],
  ], [
    ch("¿Dónde está el protector solar?", ["En la cartera", "En la puerta", "En casa", "En el auto"], "«in der Tasche»"),
    ch("¿Cómo está el viento?", ["Fuerte", "Débil", "Tibio", "Frío"], "«hoch»"),
    tf("Eva se lleva las dos cosas.", true, "«beides»"),
  ]),
  "urlaub-a2": thema("palabras de playa", "⛱️", "Sumar palabras de viaje y playa.", ["Estas palabras aparecen al planear unas vacaciones."], ["Viaje."], [
    w("die Reiseplanung", "la planificación del viaje", "🗺️", "Die Reiseplanung dauert lange.", "La planificación del viaje lleva tiempo."),
    w("der Strandkorb", "la silla de playa con techo", "🏖️", "Der Strandkorb steht am Meer.", "La silla de playa con techo está junto al mar."),
    w("die Sonnenliege", "la reposera", "🛋️", "Die Sonnenliege ist sehr bequem.", "La reposera es muy cómoda."),
  ], [
    cz("Die ___ dauert lange.", "La planificación del viaje lleva tiempo.", ["Reiseplanung", "Sonnenliege", "Strandkorb", "Gabel"], "Reiseplanung", "Organizar."),
    cz("Der ___ steht am Meer.", "La silla de playa con techo está junto al mar.", ["Strandkorb", "Reiseplanung", "Sonnenliege", "Löffel"], "Strandkorb", "En la playa."),
    { kind: "build", es: "La reposera es muy cómoda", answer: "Die Sonnenliege ist sehr bequem", extra: ["Der", "sind", "schmal"] },
    { kind: "write", es: "Decí que la planificación lleva tiempo.", references: ["Die Reiseplanung dauert lange", "Die Reiseplanung dauert lange."] },
    { kind: "dictation", de: "Der Strandkorb steht am Meer", es: "La silla de playa con techo está junto al mar" },
  ], "En la playa", "Dos amigos descansan", [
    ["f", "Lea", "Die Reiseplanung dauert lange, aber es lohnt sich.", "La planificación del viaje lleva tiempo, pero vale la pena."],
    ["m", "Jan", "Der Strandkorb steht am Meer. Die Sonnenliege ist sehr bequem.", "La silla de playa con techo está junto al mar. La reposera es muy cómoda."],
    ["f", "Lea", "Hier bleibe ich den ganzen Tag.", "Aquí me quedo todo el día."],
  ], [
    ch("¿Dónde está el Strandkorb?", ["Junto al mar", "En el hotel", "En el auto", "En la calle"], "«am Meer»"),
    ch("¿Cómo es la reposera?", ["Cómoda", "Incómoda", "Pequeña", "Rota"], "«bequem»"),
    tf("Lea se queda todo el día.", true, "«den ganzen Tag»"),
  ]),
  "haushalt-a2": thema("palabras del hogar", "🧴", "Sumar palabras de limpieza y orden.", ["Estas palabras aparecen en las tareas de la casa."], ["Hogar."], [
    w("die Haushaltsarbeit", "la tarea doméstica", "🧹", "Die Haushaltsarbeit kostet viel Zeit.", "La tarea doméstica lleva mucho tiempo."),
    w("der Kleiderschrank", "el placard", "👔", "Der Kleiderschrank ist ganz voll.", "El placard está completamente lleno."),
    w("das Putzmittel", "el producto de limpieza", "🧴", "Das Putzmittel steht unter dem Waschbecken.", "El producto de limpieza está debajo de la pileta."),
  ], [
    cz("Die ___ kostet viel Zeit.", "La tarea doméstica lleva mucho tiempo.", ["Haushaltsarbeit", "Putzmittel", "Kleiderschrank", "Gabel"], "Haushaltsarbeit", "Quehaceres."),
    cz("Der ___ ist ganz voll.", "El placard está completamente lleno.", ["Kleiderschrank", "Putzmittel", "Haushaltsarbeit", "Löffel"], "Kleiderschrank", "Ropa."),
    { kind: "build", es: "El producto de limpieza está debajo de la pileta", answer: "Das Putzmittel steht unter dem Waschbecken", extra: ["Der", "stehen", "auf"] },
    { kind: "write", es: "Decí que el placard está lleno.", references: ["Der Kleiderschrank ist ganz voll", "Der Kleiderschrank ist voll"] },
    { kind: "dictation", de: "Die Haushaltsarbeit nimmt viel Zeit", es: "La tarea doméstica lleva mucho tiempo" },
  ], "En casa", "Dos compañeros ordenan", [
    ["m", "Tom", "Die Haushaltsarbeit kostet viel Zeit.", "La tarea doméstica lleva mucho tiempo."],
    ["f", "Lea", "Der Kleiderschrank ist ganz voll. Das Putzmittel steht unter dem Waschbecken.", "El placard está completamente lleno. El producto de limpieza está debajo de la pileta."],
    ["m", "Tom", "Dann fangen wir mit dem Schrank an.", "Entonces empezamos por el placard."],
  ], [
    ch("¿Qué lleva mucho tiempo?", ["La tarea doméstica", "El viaje", "La cena", "El curso"], "«Haushaltsarbeit»"),
    ch("¿Dónde está el producto de limpieza?", ["Debajo de la pileta", "En el placard", "En el baño", "En la calle"], "«unter dem Waschbecken»"),
    tf("El placard está vacío.", false, "«ganz voll»"),
  ]),
  "einladung-a2": thema("palabras de fiesta", "🥳", "Sumar palabras de invitaciones.", ["Estas palabras aparecen al organizar una fiesta."], ["Fiesta."], [
    w("die Gästeliste", "la lista de invitados", "📝", "Die Gästeliste ist schon fertig.", "La lista de invitados ya está lista."),
    w("das Mitbringsel", "el obsequio que se lleva", "🎁", "Das Mitbringsel ist eine Flasche Saft.", "El obsequio que se lleva es una botella de jugo."),
    w("die Tischkarte", "la tarjeta de mesa", "💌", "Die Tischkarte liegt auf dem Teller.", "La tarjeta de mesa está sobre el plato."),
  ], [
    cz("Die ___ ist schon fertig.", "La lista de invitados ya está lista.", ["Gästeliste", "Einladungskarte", "Mitbringsel", "Gabel"], "Gästeliste", "Quién viene."),
    cz("Die ___ liegt auf dem Teller.", "La tarjeta de mesa está sobre el plato.", ["Tischkarte", "Gästeliste", "Mitbringsel", "Suppe"], "Tischkarte", "Con el nombre del invitado."),
    { kind: "build", es: "El obsequio que se lleva es una botella de jugo", answer: "Das Mitbringsel ist eine Flasche Saft", extra: ["Der", "sind", "Glas"] },
    { kind: "write", es: "Decí que la lista de invitados está lista.", references: ["Die Gästeliste ist schon fertig", "Die Gästeliste ist fertig"] },
    { kind: "dictation", de: "Die Tischkarte liegt auf dem Teller", es: "La tarjeta de mesa está sobre el plato" },
  ], "Antes de la fiesta", "Dos amigos organizan", [
    ["m", "Jan", "Die Gästeliste ist schon fertig.", "La lista de invitados ya está lista."],
    ["f", "Lea", "Die Tischkarte liegt auf dem Teller. Das Mitbringsel ist eine Flasche Saft.", "La tarjeta de mesa está sobre el plato. El obsequio que se lleva es una botella de jugo."],
    ["f", "Eva", "Wunderbar, dann ist alles bereit.", "Maravilloso, entonces todo está listo."],
  ], [
    ch("¿Qué está lista?", ["La lista de invitados", "La comida", "La música", "La casa"], "«Gästeliste»"),
    ch("¿Qué es el obsequio?", ["Una botella de jugo", "Flores", "Un libro", "Un postre"], "«Flasche Saft»"),
    tf("Todo está listo.", true, "«alles bereit»"),
  ]),
};

const F = {
  "wetter-a2": { prompt: "Escribí sobre el clima de hoy y de mañana y qué te vas a poner o llevar.", focus: ["Heute sind es … Grad / Es ist windig und kalt", "Ich brauche einen Regenschirm", "Morgen scheint die Sonne / Es gibt ein Gewitter"], minSentences: 4 },
  "urlaub-a2": { prompt: "Escribí sobre tus próximas vacaciones: cuándo, dónde te alojás, cuánto tiempo y qué te falta preparar.", focus: ["Wir fahren im … in den Urlaub", "Ich habe ein Hotelzimmer gebucht / Das Hotel liegt am Strand", "Wir bleiben … / Ich muss noch packen"], minSentences: 4 },
  "haushalt-a2": { prompt: "Escribí cómo se reparten las tareas de tu casa hoy: platos, ropa, basura y limpieza.", focus: ["Wer macht heute den Abwasch?", "Ich muss die Wäsche waschen / Ich räume die Küche auf", "Der Müll muss raus / Ich gehe staubsaugen"], minSentences: 4 },
  "einladung-a2": { prompt: "Escribí una respuesta a una invitación: aceptá o rechazá, y preguntá hora, dirección y qué llevar.", focus: ["Ich komme gern / Leider kann ich nicht kommen", "Wann fängt die Feier an? / Wie ist die Adresse?", "Soll ich etwas mitbringen? / Bis Samstag!"], minSentences: 4 },
};

export const PACK_LEBEN_22: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
