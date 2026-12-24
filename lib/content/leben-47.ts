// B1: auto roto en la autopista, internación, amistad, cantar en un coro.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("panne-b1", "Varados en la ruta", "🚗", "B1", "Pedir auxilio, explicar la falla y negociar la reparación.", [
    lesson("b1-pn-autobahn", "Con el auto parado", "Decir dónde estás, qué pasó y qué necesitás.", "🛠️", [
      v("Unser Auto ist auf der Autobahn liegen geblieben.", "Nuestro auto se quedó parado en la autopista.", "🚗", "Unser Auto ist auf der Autobahn liegen geblieben. Wir stehen kurz vor Kassel.", "Nuestro auto se quedó parado en la autopista. Estamos poco antes de Kassel.", "«liegen bleiben» = quedarse parado por una falla."),
      v("Ich habe das Warndreieck schon aufgestellt.", "Ya puse el triángulo de advertencia.", "⚠️", "Ich habe das Warndreieck schon aufgestellt. Alle sind ausgestiegen.", "Ya puse el triángulo de advertencia. Todos se bajaron."),
      v("Können Sie uns einen Abschleppwagen schicken?", "¿Nos puede mandar una grúa?", "🛻", "Können Sie uns einen Abschleppwagen schicken? Der Motor springt nicht an.", "¿Nos puede mandar una grúa? El motor no arranca."),
      v("Es liegt wahrscheinlich an der Batterie.", "Probablemente sea por la batería.", "🔋", "Es liegt wahrscheinlich an der Batterie. Das Licht geht auch nicht.", "Probablemente sea por la batería. Las luces tampoco andan.", "«es liegt an» + dativo = se debe a."),
      v("Die Reparatur lohnt sich nicht mehr.", "Ya no vale la pena arreglarlo.", "💸", "Die Reparatur lohnt sich nicht mehr. Das Auto ist zwanzig Jahre alt.", "Ya no vale la pena arreglarlo. El auto tiene veinte años."),
      v("Bis wann bekomme ich einen Ersatzwagen?", "¿Para cuándo me dan un auto de reemplazo?", "🔑", "Bis wann bekomme ich einen Ersatzwagen? Ich muss morgen zur Arbeit.", "¿Para cuándo me dan un auto de reemplazo? Mañana tengo que ir a trabajar."),
    ], [
      cz("Unser Auto ___ auf der Autobahn liegen geblieben.", "Nuestro auto se quedó parado en la autopista.", ["ist", "hat", "wird", "sind"], "ist", "«bleiben» forma el pasado con «sein»."),
      cz("Es liegt wahrscheinlich an ___ Batterie.", "Probablemente sea por la batería.", ["der", "die", "den", "das"], "der", "«liegen an» + dativo."),
      cz("Die Reparatur lohnt ___ nicht mehr.", "Ya no vale la pena arreglarlo.", ["sich", "ihr", "es", "sie"], "sich", "«sich lohnen» = valer la pena."),
      cz("Ich habe das Warndreieck schon ___.", "Ya puse el triángulo de advertencia.", ["aufgestellt", "aufgestanden", "aufgehört", "aufstellen"], "aufgestellt", "«aufstellen» = colocar parado."),
      { kind: "build", es: "¿Nos puede mandar una grúa?", answer: "Können Sie uns einen Abschleppwagen schicken", extra: ["wir", "ein", "geschickt"] },
      { kind: "write", es: "Decí que ya no vale la pena arreglarlo.", references: ["Die Reparatur lohnt sich nicht mehr", "Eine Reparatur lohnt sich nicht mehr"] },
      { kind: "dictation", de: "Es liegt wahrscheinlich an der Batterie", es: "Probablemente sea por la batería" },
      { kind: "speak", de: "Unser Auto ist auf der Autobahn liegen geblieben", es: "Nuestro auto se quedó parado en la autopista" },
    ], "Llamada al auxilio", "Una conductora y la central", [
      ["f", "Lea", "Guten Tag, unser Auto ist auf der Autobahn liegen geblieben.", "Buen día, nuestro auto se quedó parado en la autopista."],
      ["m", "Herr Roth", "Sind alle in Sicherheit? Wo stehen Sie genau?", "¿Están todos a salvo? ¿Dónde están exactamente?"],
      ["f", "Lea", "Ja, auf der A7 vor Kassel. Ich habe das Warndreieck schon aufgestellt.", "Sí, en la A7, antes de Kassel. Ya puse el triángulo de advertencia."],
      ["m", "Herr Roth", "Sehr gut. Was macht der Motor?", "Muy bien. ¿Qué hace el motor?"],
      ["f", "Lea", "Gar nichts. Es liegt wahrscheinlich an der Batterie.", "Nada de nada. Probablemente sea por la batería."],
      ["m", "Herr Roth", "In vierzig Minuten ist jemand bei Ihnen. Warten Sie bitte nicht im Auto.", "En cuarenta minutos llega alguien. Por favor, no esperen dentro del auto."],
    ], [
      ch("¿Qué cree Lea que falló?", ["La batería", "El motor", "Una rueda", "El freno"], "«Es liegt wahrscheinlich an der Batterie»"),
      ch("¿Cuánto tarda la ayuda?", ["Cuarenta minutos", "Catorce minutos", "Cuatro horas", "Siete minutos"], "«In vierzig Minuten»"),
      tf("Tienen que esperar dentro del auto.", false, "«Warten Sie bitte nicht im Auto»"),
    ], ["«Woran liegt es?» – «Es liegt an der Batterie»: así se habla de causas. La cosa culpable va en dativo."], []),
  ], "Trabajás en la central de auxilio mecánico en Alemania. Tratás de usted. Le preguntás al usuario dónde está, qué le pasa al auto y si todos están a salvo.", "Pannenhilfe, guten Tag! Was ist passiert?", "Auxilio mecánico, ¡buen día! ¿Qué pasó?"),

  unit("krankenhaus-b1", "Internado", "🏥", "B1", "Entender indicaciones antes y después de una operación.", [
    lesson("b1-kh-op", "Antes y después de la operación", "Preguntar por la operación, las visitas y el alta.", "🛏️", [
      v("Ich muss morgen operiert werden.", "Mañana me tienen que operar.", "🩺", "Ich muss morgen operiert werden. Es ist nur ein kleiner Eingriff.", "Mañana me tienen que operar. Es solo una intervención chica."),
      v("Ich muss nüchtern ins Krankenhaus kommen.", "Tengo que ir al hospital en ayunas.", "🚫", "Ich muss nüchtern ins Krankenhaus kommen. Ab Mitternacht darf ich nichts essen.", "Tengo que ir al hospital en ayunas. Desde la medianoche no puedo comer nada.", "«nüchtern» es «en ayunas» y también «sobrio»."),
      v("Die Operation ist gut verlaufen.", "La operación salió bien.", "👍", "Die Operation ist gut verlaufen. Jetzt müssen Sie sich ausruhen.", "La operación salió bien. Ahora tiene que descansar."),
      v("Wann werde ich voraussichtlich entlassen?", "¿Cuándo me darían el alta?", "📆", "Wann werde ich voraussichtlich entlassen? Meine Schwester will mich abholen.", "¿Cuándo me darían el alta? Mi hermana quiere venir a buscarme.", "«entlassen» es dar el alta, y también despedir del trabajo."),
      v("Besuch ist von zwei bis sechs erlaubt.", "Se permiten visitas de dos a seis.", "🕑", "Besuch ist von zwei bis sechs erlaubt. Danach brauchen die Patienten Ruhe.", "Se permiten visitas de dos a seis. Después, los pacientes necesitan tranquilidad."),
      v("Die Narbe tut beim Lachen weh.", "La cicatriz me duele al reírme.", "😬", "Die Narbe tut beim Lachen weh. Erzähl mir bitte keine Witze!", "La cicatriz me duele al reírme. ¡No me cuentes chistes, por favor!"),
    ], [
      cz("Ich muss morgen operiert ___.", "Mañana me tienen que operar.", ["werden", "sein", "haben", "worden"], "werden", "Pasiva con modal: participio + «werden»."),
      cz("Die Operation ist gut ___.", "La operación salió bien.", ["verlaufen", "verloren", "verlassen", "entlassen"], "verlaufen", "«verlaufen» = transcurrir, salir."),
      cz("Die Narbe tut ___ Lachen weh.", "La cicatriz me duele al reírme.", ["beim", "am", "zum", "im"], "beim", "«beim» + infinitivo sustantivado."),
      cz("Besuch ist von zwei ___ sechs erlaubt.", "Se permiten visitas de dos a seis.", ["bis", "zu", "nach", "auf"], "bis", "«von … bis …»."),
      { kind: "build", es: "Tengo que ir al hospital en ayunas", answer: "Ich muss nüchtern ins Krankenhaus kommen", extra: ["im", "gekommen", "müssen"] },
      { kind: "write", es: "Preguntá cuándo te darían el alta.", references: ["Wann werde ich voraussichtlich entlassen", "Wann werde ich entlassen"] },
      { kind: "dictation", de: "Die Operation ist gut verlaufen", es: "La operación salió bien" },
      { kind: "speak", de: "Ich muss morgen operiert werden", es: "Mañana me tienen que operar" },
    ], "La mañana siguiente", "Un paciente y la médica", [
      ["f", "Frau Aydin", "Guten Morgen, Herr Said. Die Operation ist gut verlaufen.", "Buen día, señor Said. La operación salió bien."],
      ["m", "Herr Said", "Das freut mich. Aber die Narbe tut beim Lachen weh.", "Me alegro. Pero la cicatriz me duele al reírme."],
      ["f", "Frau Aydin", "Das ist normal. Sie bekommen ein Schmerzmittel.", "Es normal. Le van a dar un analgésico."],
      ["m", "Herr Said", "Wann werde ich voraussichtlich entlassen?", "¿Cuándo me darían el alta?"],
      ["f", "Frau Aydin", "Am Donnerstag, wenn Sie kein Fieber haben.", "El jueves, si no tiene fiebre."],
    ], [
      ch("¿Cuándo le duele la cicatriz?", ["Al reírse", "Al comer", "Al dormir", "Siempre"], "«tut beim Lachen weh»"),
      ch("¿Cuándo le dan el alta?", ["El jueves, si no tiene fiebre", "Hoy", "En un mes", "El martes"], "«Am Donnerstag, wenn …»"),
      tf("La operación tuvo problemas.", false, "«ist gut verlaufen»"),
    ], ["Cuando algo te lo hacen otros, usá la pasiva: «Ich werde operiert», «Ich werde entlassen»."], []),
  ], "Sos enfermero/a en un hospital alemán. Tratás de usted. Recibís al usuario antes de una operación chica: le preguntás si está en ayunas, por alergias, y le explicás las visitas y el alta.", "Guten Morgen! Sind Sie nüchtern?", "¡Buen día! ¿Está en ayunas?"),

  unit("freundschaft-b1", "Amigos de verdad", "🫂", "B1", "Hablar de una amistad, de una pelea y de una reconciliación.", [
    lesson("b1-fr-streit", "Volver a llamar", "Contar qué pasó con un amigo y cómo lo arreglaste.", "📞", [
      v("Wir haben uns aus den Augen verloren.", "Nos perdimos de vista.", "👀", "Wir haben uns aus den Augen verloren. Nach der Schule zog sie weg.", "Nos perdimos de vista. Después de la escuela ella se mudó."),
      v("Auf sie kann ich mich immer verlassen.", "Con ella siempre puedo contar.", "🤝", "Auf sie kann ich mich immer verlassen. Sie hört wirklich zu.", "Con ella siempre puedo contar. De verdad escucha.", "«sich verlassen auf» + acusativo."),
      v("Sie hat sich lange nicht gemeldet.", "Hace mucho que no da señales.", "📵", "Sie hat sich lange nicht gemeldet. Ich mache mir Sorgen.", "Hace mucho que no da señales. Estoy preocupado."),
      v("Er hat mein Geheimnis weitererzählt.", "Contó mi secreto.", "🤫", "Er hat mein Geheimnis weitererzählt. Das hat mich verletzt.", "Contó mi secreto. Eso me dolió."),
      v("Ich habe mich bei ihm entschuldigt.", "Le pedí perdón.", "🙏", "Ich habe mich bei ihm entschuldigt. Danach war alles leichter.", "Le pedí perdón. Después todo fue más fácil.", "«sich entschuldigen bei» + persona, «für» + motivo."),
      v("Echte Freunde sagen einem die Wahrheit.", "Los amigos de verdad te dicen la verdad.", "💬", "Echte Freunde sagen einem die Wahrheit. Auch wenn es wehtut.", "Los amigos de verdad te dicen la verdad. Aunque duela.", "«einem» es el dativo de «man»."),
    ], [
      cz("Auf ___ kann ich mich immer verlassen.", "Con ella siempre puedo contar.", ["sie", "ihr", "ihre", "sich"], "sie", "«sich verlassen auf» + acusativo."),
      cz("Ich habe mich ___ ihm entschuldigt.", "Le pedí perdón.", ["bei", "für", "an", "mit"], "bei", "A quién: «bei» + dativo."),
      cz("Echte Freunde sagen ___ die Wahrheit.", "Los amigos de verdad te dicen la verdad.", ["einem", "man", "einen", "eines"], "einem", "Dativo de «man»."),
      cz("Wir haben uns aus den Augen ___.", "Nos perdimos de vista.", ["verloren", "verlassen", "vergessen", "verpasst"], "verloren", "«aus den Augen verlieren»."),
      { kind: "build", es: "Hace mucho que no da señales", answer: "Sie hat sich lange nicht gemeldet", extra: ["ist", "melden", "ihr"] },
      { kind: "write", es: "Decí que él contó tu secreto.", references: ["Er hat mein Geheimnis weitererzählt", "Er hat mein Geheimnis verraten"] },
      { kind: "dictation", de: "Ich habe mich bei ihm entschuldigt", es: "Le pedí perdón" },
      { kind: "speak", de: "Auf sie kann ich mich immer verlassen", es: "Con ella siempre puedo contar" },
    ], "Un consejo", "Dos amigos caminan", [
      ["m", "Max", "Tom hat mein Geheimnis weitererzählt. Ich rede nicht mehr mit ihm.", "Tom contó mi secreto. No le hablo más."],
      ["f", "Eva", "Seit wann?", "¿Desde cuándo?"],
      ["m", "Max", "Seit drei Monaten. Er hat sich auch nicht gemeldet.", "Desde hace tres meses. Él tampoco dio señales."],
      ["f", "Eva", "Und fehlt er dir?", "¿Y lo extrañás?"],
      ["m", "Max", "Ja, leider. Soll ich ihn anrufen?", "Sí, por desgracia. ¿Lo llamo?"],
      ["f", "Eva", "Natürlich. Sonst verliert ihr euch aus den Augen.", "Por supuesto. Si no, se van a perder de vista."],
    ], [
      ch("¿Por qué se enojó Max?", ["Tom contó su secreto", "Tom llegó tarde", "Tom le debe plata", "Tom se mudó"], "«hat mein Geheimnis weitererzählt»"),
      ch("¿Hace cuánto que no se hablan?", ["Tres meses", "Tres semanas", "Tres años", "Tres días"], "«Seit drei Monaten»"),
      tf("Max extraña a Tom.", true, "«Ja, leider»"),
    ], ["En alemán «Freund» es alguien cercano. A quien conocés poco se le dice «Bekannter»."], []),
  ], "Sos un/a amigo/a alemán/a del usuario. Tuteás (du). Te cuenta un problema con otro amigo; preguntás qué pasó, qué siente y qué podría hacer.", "Hey, du siehst traurig aus. Was ist los?", "Hola, te veo triste. ¿Qué pasa?"),

  unit("chor-b1", "Cantar en un coro", "🎶", "B1", "Sumarte a un grupo, contar nervios y una presentación.", [
    lesson("b1-cr-probe", "Aunque no sepas leer música", "Preguntar cómo es el coro y contar tu primera función.", "🎤", [
      v("Ich singe seit Kurzem in einem Chor.", "Desde hace poco canto en un coro.", "🎶", "Ich singe seit Kurzem in einem Chor. Eine Kollegin hat mich mitgenommen.", "Desde hace poco canto en un coro. Me llevó una compañera de trabajo."),
      v("Man muss dafür keine Noten lesen können.", "Para eso no hace falta saber leer música.", "🎼", "Man muss dafür keine Noten lesen können. Wir lernen alles durch Hören.", "Para eso no hace falta saber leer música. Aprendemos todo de oído.", "Dos infinitivos al final: «lesen können»."),
      v("Wir proben jeden Donnerstagabend.", "Ensayamos todos los jueves a la noche.", "📅", "Wir proben jeden Donnerstagabend. Danach gehen wir etwas trinken.", "Ensayamos todos los jueves a la noche. Después vamos a tomar algo."),
      v("Vor dem Auftritt war ich furchtbar aufgeregt.", "Antes de la presentación estaba nerviosísimo.", "😰", "Vor dem Auftritt war ich furchtbar aufgeregt. Meine Hände haben gezittert.", "Antes de la presentación estaba nerviosísimo. Me temblaban las manos."),
      v("Das Publikum hat minutenlang geklatscht.", "El público aplaudió durante varios minutos.", "👏", "Das Publikum hat minutenlang geklatscht. Wir mussten noch ein Lied singen.", "El público aplaudió durante varios minutos. Tuvimos que cantar otra canción."),
      v("Beim Singen vergesse ich den Alltag.", "Cuando canto me olvido de la rutina.", "😌", "Beim Singen vergesse ich den Alltag. Danach schlafe ich besser.", "Cuando canto me olvido de la rutina. Después duermo mejor."),
    ], [
      cz("Ich singe ___ Kurzem in einem Chor.", "Desde hace poco canto en un coro.", ["seit", "vor", "ab", "in"], "seit", "«seit Kurzem» = desde hace poco; «vor Kurzem» = hace poco."),
      cz("Man muss dafür keine Noten lesen ___.", "Para eso no hace falta saber leer música.", ["können", "kann", "gekonnt", "könnte"], "können", "Dos infinitivos después de «muss»."),
      cz("Vor ___ Auftritt war ich furchtbar aufgeregt.", "Antes de la presentación estaba nerviosísimo.", ["dem", "den", "der", "das"], "dem", "«vor» temporal + dativo."),
      cz("Das Publikum hat minutenlang ___.", "El público aplaudió durante varios minutos.", ["geklatscht", "geklappt", "geklopft", "geklagt"], "geklatscht", "«klatschen» = aplaudir."),
      { kind: "build", es: "Cuando canto me olvido de la rutina", answer: "Beim Singen vergesse ich den Alltag", extra: ["Am", "singe", "der"] },
      { kind: "write", es: "Decí que ensayan todos los jueves a la noche.", references: ["Wir proben jeden Donnerstagabend", "Wir proben jeden Donnerstag am Abend"] },
      { kind: "dictation", de: "Man muss dafür keine Noten lesen können", es: "Para eso no hace falta saber leer música" },
      { kind: "speak", de: "Ich singe seit Kurzem in einem Chor", es: "Desde hace poco canto en un coro" },
    ], "Una invitación", "Dos compañeros de oficina", [
      ["f", "Eva", "Ich singe seit Kurzem in einem Chor. Komm doch mal mit!", "Desde hace poco canto en un coro. ¡Vení alguna vez!"],
      ["m", "Jan", "Ich? Ich singe nur unter der Dusche.", "¿Yo? Yo canto solo en la ducha."],
      ["f", "Eva", "Das reicht. Man muss dafür keine Noten lesen können.", "Con eso alcanza. Para eso no hace falta saber leer música."],
      ["m", "Jan", "Und wann trefft ihr euch?", "¿Y cuándo se juntan?"],
      ["f", "Eva", "Wir proben jeden Donnerstagabend. Und uns fehlen Männer!", "Ensayamos todos los jueves a la noche. ¡Y nos faltan hombres!"],
    ], [
      ch("¿Dónde canta Jan?", ["En la ducha", "En un coro", "En el auto", "En ningún lado"], "«nur unter der Dusche»"),
      ch("¿Qué le falta al coro?", ["Hombres", "Una sala", "Dinero", "Un piano"], "«uns fehlen Männer»"),
      tf("Hay que saber leer música.", false, "«keine Noten lesen können»"),
    ], ["«seit Kurzem» describe algo que sigue; «vor Kurzem», algo que pasó hace poco y terminó."], []),
  ], "Dirigís un coro de aficionados en Alemania. Tuteás (du). Recibís al usuario en su primer ensayo, le preguntás por su experiencia y lo tranquilizás.", "Willkommen! Hast du schon mal in einem Chor gesungen?", "¡Bienvenido/a! ¿Ya cantaste alguna vez en un coro?"),
];

const R: Record<string, Lesson> = {
  "panne-b1": reading("Hochzeit im Abschleppwagen", "Leer sobre un viaje con sorpresas.", [], [], "Zu spät, aber mit Hupe",
    ["Lea und Tom waren auf dem Weg zu einer Hochzeit, als ihr Auto auf der Autobahn liegen blieb. Tom stellte das Warndreieck auf, und Lea rief den Pannendienst an. Der Mann am Telefon war freundlich, aber er brauchte fast eine Stunde.", "«Es liegt nicht an der Batterie», sagte er dann. «Der Motor ist kaputt. Bei diesem Auto lohnt sich die Reparatur nicht mehr.» Lea fing an zu weinen, denn die Feier begann in vierzig Minuten. Der Mann sah ihr schönes Kleid und machte die Tür von seinem Abschleppwagen auf. «Steigen Sie ein!» Sie kamen zehn Minuten zu spät, aber niemand hat ihre Ankunft je vergessen."],
    ["Lea y Tom iban camino a una boda cuando su auto se quedó parado en la autopista. Tom puso el triángulo de advertencia y Lea llamó al auxilio mecánico. El hombre del teléfono era amable, pero tardó casi una hora.", "«No es por la batería», dijo después. «El motor está roto. Con este auto ya no vale la pena el arreglo». Lea se puso a llorar, porque la fiesta empezaba en cuarenta minutos. El hombre vio su lindo vestido y abrió la puerta de su grúa. «¡Suban!». Llegaron diez minutos tarde, pero nadie olvidó jamás su llegada."],
    [ch("¿Adónde iban?", ["A una boda", "A trabajar", "De vacaciones", "A un hospital"], "«auf dem Weg zu einer Hochzeit»"),
     ch("¿Qué estaba roto?", ["El motor", "La batería", "La puerta", "Una rueda"], "«Der Motor ist kaputt»"),
     ch("¿Cómo llegaron?", ["En la grúa", "En taxi", "Caminando", "En tren"], "«Steigen Sie ein!»"),
     tf("La ayuda llegó en diez minutos.", false, "«fast eine Stunde»"),
     tf("Se perdieron la fiesta.", false, "«Sie kamen zehn Minuten zu spät»"),
     tf("El auto ya no conviene arreglarlo.", true, "«lohnt sich die Reparatur nicht mehr»")]),
  "krankenhaus-b1": reading("Zimmer 214", "Leer sobre dos compañeros de habitación.", [], [], "Zwei Betten",
    ["Herr Neumann musste am Knie operiert werden. Er kam nüchtern und schlecht gelaunt ins Krankenhaus. Im Bett neben ihm lag Pablo, zwanzig Jahre alt, der den ganzen Tag telefonierte. «Das werden lange Tage», dachte Herr Neumann.", "Die Operation ist gut verlaufen, aber in der Nacht konnte er vor Schmerzen nicht schlafen. Pablo rief die Schwester und erzählte ihm dann bis vier Uhr Geschichten. Die Narbe tat beim Lachen weh, trotzdem lachte Herr Neumann viel. Am Freitag wurden beide entlassen. Seitdem spielen sie jeden zweiten Sonntag Schach. Pablo telefoniert immer noch dabei."],
    ["Al señor Neumann lo tenían que operar de la rodilla. Llegó al hospital en ayunas y de mal humor. En la cama de al lado estaba Pablo, de veinte años, que hablaba por teléfono todo el día. «Van a ser días largos», pensó el señor Neumann.", "La operación salió bien, pero a la noche no podía dormir del dolor. Pablo llamó a la enfermera y después le contó historias hasta las cuatro. La cicatriz le dolía al reírse, y aun así el señor Neumann se rió mucho. El viernes les dieron el alta a los dos. Desde entonces juegan al ajedrez domingo por medio. Pablo sigue hablando por teléfono mientras juega."],
    [ch("¿De qué operaron a Herr Neumann?", ["De la rodilla", "Del corazón", "De la mano", "De la espalda"], "«am Knie operiert»"),
     ch("¿Qué hizo Pablo a la noche?", ["Contarle historias", "Dormir", "Irse a casa", "Quejarse"], "«erzählte ihm dann bis vier Uhr Geschichten»"),
     ch("¿Qué hacen ahora juntos?", ["Juegan al ajedrez", "Corren", "Cocinan", "Van al cine"], "«spielen sie … Schach»"),
     tf("Al principio, a Herr Neumann le cayó bien Pablo.", false, "«Das werden lange Tage»"),
     tf("Les dieron el alta el mismo día.", true, "«Am Freitag wurden beide entlassen»"),
     tf("Se ven todos los días.", false, "«jeden zweiten Sonntag»")]),
  "freundschaft-b1": reading("Der Brief ohne Antwort", "Leer sobre dos amigas que se reencuentran.", [], [], "Zwanzig Jahre später",
    ["Eva und Anna waren in der Schule beste Freundinnen. Dann erzählte Eva ein Geheimnis von Anna weiter. Anna war verletzt und zog kurz danach in eine andere Stadt. Eva schrieb ihr einen Brief und entschuldigte sich, bekam aber nie eine Antwort. So haben sie sich aus den Augen verloren.", "Zwanzig Jahre später stand Anna plötzlich vor ihrer Tür. Beim Aufräumen hatte ihre Mutter den Brief hinter einem Schrank gefunden. «Ich dachte, du hättest dich nie gemeldet», sagte Anna. Sie redeten bis zum Morgen. Heute sagt Eva: Auf Anna kann ich mich immer verlassen, auf die Post nicht."],
    ["Eva y Anna eran mejores amigas en la escuela. Entonces Eva contó un secreto de Anna. Anna quedó dolida y poco después se mudó a otra ciudad. Eva le escribió una carta y le pidió perdón, pero nunca recibió respuesta. Así se perdieron de vista.", "Veinte años después, de repente, Anna estaba en su puerta. Ordenando, su madre había encontrado la carta detrás de un armario. «Pensé que nunca habías dado señales», dijo Anna. Hablaron hasta la mañana. Hoy Eva dice: con Anna siempre puedo contar; con el correo, no."],
    [ch("¿Qué hizo mal Eva?", ["Contó un secreto", "No fue a un cumpleaños", "Perdió un libro", "Se mudó sin avisar"], "«erzählte Eva ein Geheimnis von Anna weiter»"),
     ch("¿Por qué Anna no contestó la carta?", ["Nunca la vio", "Estaba enojada", "No tenía la dirección", "Se le perdió a Eva"], "«hinter einem Schrank gefunden»"),
     ch("¿Quién encontró la carta?", ["La madre de Anna", "Eva", "El cartero", "Anna"], "«hatte ihre Mutter den Brief … gefunden»"),
     tf("Eva pidió perdón por carta.", true, "«entschuldigte sich»"),
     tf("Se reencontraron después de dos años.", false, "«Zwanzig Jahre später»"),
     tf("Hoy son amigas otra vez.", true, "«Auf Anna kann ich mich immer verlassen»")]),
  "chor-b1": reading("Der falsche Ton", "Leer sobre una primera presentación.", [], [], "Jans erster Auftritt",
    ["Jan singt seit Kurzem in einem Chor. Noten lesen kann er nicht, aber das muss man dafür auch nicht können. Sie proben jeden Donnerstagabend in einer alten Schule. Im Dezember kam der erste Auftritt, und Jan war furchtbar aufgeregt.", "Beim dritten Lied fing er zwei Sekunden zu früh an, ganz allein und sehr laut. Es wurde still. Dann begann die Frau neben ihm auch zu singen, und danach der ganze Chor. Das Publikum dachte, das gehört so, und klatschte minutenlang. In der Zeitung stand am nächsten Tag: «Besonders schön war der mutige Solist.» Jan hat den Artikel an die Wand gehängt."],
    ["Jan canta desde hace poco en un coro. No sabe leer música, pero para eso tampoco hace falta. Ensayan todos los jueves a la noche en una vieja escuela. En diciembre llegó la primera presentación, y Jan estaba nerviosísimo.", "En la tercera canción empezó dos segundos antes, solo y muy fuerte. Se hizo silencio. Entonces la mujer de al lado también empezó a cantar, y después todo el coro. El público pensó que era así y aplaudió durante varios minutos. Al día siguiente, el diario decía: «Especialmente lindo fue el valiente solista». Jan colgó el artículo en la pared."],
    [ch("¿Dónde ensayan?", ["En una vieja escuela", "En una iglesia", "En un teatro", "En lo de Jan"], "«in einer alten Schule»"),
     ch("¿Qué error cometió Jan?", ["Empezó antes de tiempo", "Olvidó la letra", "Llegó tarde", "Se cayó"], "«zwei Sekunden zu früh»"),
     ch("¿Quién lo salvó primero?", ["La mujer de al lado", "El director", "El público", "Un periodista"], "«begann die Frau neben ihm auch zu singen»"),
     tf("El público notó el error.", false, "«Das Publikum dachte, das gehört so»"),
     tf("El diario lo elogió.", true, "«Besonders schön war der mutige Solist»"),
     tf("Jan sabe leer música.", false, "«Noten lesen kann er nicht»")]),
};

const P: Record<string, Lesson> = {
  "panne-b1": practice("auto roto", "Repasar problemas con el auto en situaciones nuevas.", [
    pcz("Woran ___ es, dass das Auto so laut ist?", "¿A qué se debe que el auto haga tanto ruido?", ["liegt", "steht", "geht", "kommt"], "liegt", "«liegen an»: woran."),
    pcz("Ein neues Handy lohnt ___ für mich nicht.", "Para mí no vale la pena un celular nuevo.", ["sich", "mir", "mich", "es"], "sich", "«sich lohnen»: siempre «sich» con una cosa."),
    pcz("Der Bus ist gestern ___ geblieben.", "Ayer el colectivo se quedó parado.", ["liegen", "gelegen", "liegt", "legen"], "liegen", "«liegen bleiben» → «ist liegen geblieben»."),
    qz("¿Qué hacés primero si el auto se para en la autopista?", ["Ich stelle das Warndreieck auf.", "Ich wasche das Auto.", "Ich schlafe im Auto.", "Ich kaufe ein neues Auto."], "Ich stelle das Warndreieck auf.", "Seguridad primero."),
    { kind: "build", es: "Probablemente sea por la batería", answer: "Es liegt wahrscheinlich an der Batterie", extra: ["die", "Er", "auf"] },
    { kind: "write", es: "Preguntá para cuándo te dan un auto de reemplazo.", references: ["Bis wann bekomme ich einen Ersatzwagen", "Wann bekomme ich einen Ersatzwagen"] },
    { kind: "dictation", de: "Die Reparatur lohnt sich nicht mehr", es: "Ya no vale la pena arreglarlo" },
    { kind: "speak", de: "Können Sie uns einen Abschleppwagen schicken", es: "¿Nos puede mandar una grúa?" },
  ], "En el taller", "Una mecánica y un cliente", [
    ["f", "Frau Beck", "Herr Neumann, ich habe eine schlechte Nachricht. Die Reparatur lohnt sich nicht mehr.", "Señor Neumann, tengo una mala noticia. Ya no vale la pena arreglarlo."],
    ["m", "Herr Neumann", "Wie viel würde sie kosten?", "¿Cuánto costaría el arreglo?"],
    ["f", "Frau Beck", "Zweitausend Euro. Das Auto ist noch fünfhundert wert.", "Dos mil euros. El auto vale quinientos."],
    ["m", "Herr Neumann", "Für Sie vielleicht. Meine Frau und ich haben uns darin kennengelernt.", "Para usted, quizás. Mi mujer y yo nos conocimos en él."],
  ], [
    ch("¿Cuánto vale el auto?", ["500 euros", "2000 euros", "200 euros", "5000 euros"], "«noch fünfhundert wert»"),
    ch("¿Por qué quiere conservarlo Herr Neumann?", ["Tiene un valor sentimental", "Es casi nuevo", "No tiene plata", "Lo usa para trabajar"], "«haben uns darin kennengelernt»"),
    tf("El arreglo cuesta menos que el auto.", false, "Dos mil contra quinientos."),
  ]),
  "krankenhaus-b1": practice("hospital", "Repasar la internación con situaciones nuevas.", [
    pcz("Der Arm muss geröntgt ___.", "Hay que hacer una radiografía del brazo.", ["werden", "sein", "haben", "worden"], "werden", "Pasiva con modal."),
    pcz("___ Aufstehen wird mir schwindlig.", "Al levantarme me mareo.", ["Beim", "Am", "Im", "Zum"], "Beim", "«beim» + infinitivo sustantivado."),
    pcz("Meine Mutter ___ gestern entlassen.", "Ayer le dieron el alta a mi madre.", ["wurde", "hat", "war", "würde"], "wurde", "Pasiva en pasado: «wurde» + participio."),
    qz("El médico dice: «Kommen Sie bitte nüchtern.» ¿Qué tenés que hacer?", ["No comer antes", "Llegar temprano", "Traer los papeles", "Venir acompañado"], "No comer antes", "«nüchtern» = en ayunas."),
    { kind: "build", es: "Se permiten visitas de dos a seis", answer: "Besuch ist von zwei bis sechs erlaubt", extra: ["vor", "zu", "erlauben"] },
    { kind: "write", es: "Decí que mañana te tienen que operar.", references: ["Ich muss morgen operiert werden", "Morgen muss ich operiert werden"] },
    { kind: "dictation", de: "Wann werde ich voraussichtlich entlassen", es: "¿Cuándo me darían el alta?" },
    { kind: "speak", de: "Die Narbe tut beim Lachen weh", es: "La cicatriz me duele al reírme" },
  ], "Hora de visitas", "Una hermana visita a su hermano", [
    ["f", "Lea", "Hallo Tom! Wie geht es dir?", "¡Hola, Tom! ¿Cómo estás?"],
    ["m", "Tom", "Besser. Die Operation ist gut verlaufen. Hast du Schokolade dabei?", "Mejor. La operación salió bien. ¿Trajiste chocolate?"],
    ["f", "Lea", "Der Arzt hat gesagt, du darfst nur Suppe essen.", "El médico dijo que solo podés tomar sopa."],
    ["m", "Tom", "Der Arzt ist gerade nicht hier.", "El médico ahora no está."],
    ["f", "Lea", "Doch. Er steht hinter dir.", "Sí está. Está detrás tuyo."],
  ], [
    ch("¿Qué quiere comer Tom?", ["Chocolate", "Sopa", "Fruta", "Nada"], "«Hast du Schokolade dabei?»"),
    ch("¿Quién escucha la conversación?", ["El médico", "La enfermera", "Otro paciente", "La madre"], "«Er steht hinter dir»"),
    tf("Tom puede comer de todo.", false, "«du darfst nur Suppe essen»"),
  ]),
  "freundschaft-b1": practice("amistad", "Repasar la amistad con situaciones nuevas.", [
    pcz("Du kannst dich auf ___ verlassen.", "Podés contar conmigo.", ["mich", "mir", "ich", "mein"], "mich", "«auf» + acusativo en esta expresión."),
    pcz("Er hat sich ___ den Fehler entschuldigt.", "Pidió perdón por el error.", ["für", "bei", "an", "über"], "für", "El motivo: «für» + acusativo."),
    pcz("Warum hast du ___ nicht gemeldet?", "¿Por qué no diste señales?", ["dich", "dir", "sich", "du"], "dich", "«sich melden»: du … dich."),
    qz("«Wir haben uns aus den Augen verloren» significa que…", ["ya no tenemos contacto", "vemos mal", "nos peleamos a los gritos", "nos mudamos juntos"], "ya no tenemos contacto", "Perderse de vista."),
    { kind: "build", es: "Los amigos de verdad te dicen la verdad", answer: "Echte Freunde sagen einem die Wahrheit", extra: ["man", "sagt", "der"] },
    { kind: "write", es: "Decí que le pediste perdón a él.", references: ["Ich habe mich bei ihm entschuldigt", "Ich habe ihn um Entschuldigung gebeten"] },
    { kind: "dictation", de: "Er hat mein Geheimnis weitererzählt", es: "Contó mi secreto" },
    { kind: "speak", de: "Wir haben uns aus den Augen verloren", es: "Nos perdimos de vista" },
  ], "La llamada", "Tom llama a la casa de Max", [
    ["m", "Tom", "Hallo? Max? Hier ist … die Pizzeria.", "¿Hola? ¿Max? Habla… la pizzería."],
    ["f", "Maria", "Hier ist nicht Max, hier ist seine Mutter. Und ich kenne deine Stimme, Tom.", "No habla Max, habla su madre. Y conozco tu voz, Tom."],
    ["m", "Tom", "Oh. Ich wollte mich bei ihm entschuldigen.", "Uy. Le quería pedir perdón."],
    ["f", "Maria", "Das wurde auch Zeit. Er wartet seit Wochen darauf.", "Ya era hora. Hace semanas que lo espera."],
  ], [
    ch("¿Quién atiende?", ["La madre de Max", "Max", "La pizzería", "La hermana de Max"], "«hier ist seine Mutter»"),
    ch("¿Para qué llama Tom?", ["Para pedir perdón", "Para pedir una pizza", "Para vender algo", "Para invitarlo"], "«Ich wollte mich bei ihm entschuldigen»"),
    tf("A Max le da lo mismo la llamada.", false, "«Er wartet seit Wochen darauf»"),
  ]),
  "chor-b1": practice("coro", "Repasar el coro con situaciones nuevas.", [
    pcz("Ich wohne erst ___ Kurzem hier.", "Vivo acá recién desde hace poco.", ["seit", "vor", "ab", "bei"], "seit", "Algo que sigue: «seit»."),
    pcz("Vor ___ Prüfung habe ich nichts gegessen.", "Antes del examen no comí nada.", ["der", "die", "den", "dem"], "der", "«vor» temporal + dativo femenino."),
    pcz("Hier sollte man gut schwimmen ___.", "Acá habría que saber nadar bien.", ["können", "kann", "gekonnt", "zu können"], "können", "Dos infinitivos."),
    qz("¿Cuál es la diferencia? «seit Kurzem» / «vor Kurzem»", ["desde hace poco (sigue) / hace poco (ya pasó)", "hace poco (ya pasó) / desde hace poco (sigue)", "pronto / tarde", "No hay diferencia"], "desde hace poco (sigue) / hace poco (ya pasó)", "«seit» = continúa; «vor» = punto en el pasado."),
    { kind: "build", es: "Antes de la presentación estaba nerviosísimo", answer: "Vor dem Auftritt war ich furchtbar aufgeregt", extra: ["den", "bin", "Seit"] },
    { kind: "write", es: "Decí que desde hace poco cantás en un coro.", references: ["Ich singe seit Kurzem in einem Chor", "Seit Kurzem singe ich in einem Chor"] },
    { kind: "dictation", de: "Das Publikum hat minutenlang geklatscht", es: "El público aplaudió durante varios minutos" },
    { kind: "speak", de: "Beim Singen vergesse ich den Alltag", es: "Cuando canto me olvido de la rutina" },
  ], "Detrás del escenario", "Dos cantantes antes de salir", [
    ["f", "Lea", "Du bist ganz weiß im Gesicht, Jan.", "Tenés la cara blanca, Jan."],
    ["m", "Jan", "Ich habe den Text vergessen. Alles!", "Me olvidé la letra. ¡Todo!"],
    ["f", "Lea", "Dann beweg nur den Mund. Das mache ich seit zwei Jahren so.", "Entonces mové solo la boca. Yo lo hago así desde hace dos años."],
    ["m", "Jan", "Was? Und keiner hat es gemerkt?", "¿Qué? ¿Y nadie se dio cuenta?"],
    ["f", "Lea", "Doch. Der Chor klingt seitdem besser.", "Sí. Desde entonces, el coro suena mejor."],
  ], [
    ch("¿Qué le pasa a Jan?", ["Se olvidó la letra", "Le duele la garganta", "Llegó tarde", "Perdió la ropa"], "«Ich habe den Text vergessen»"),
    ch("¿Qué hace Lea desde hace dos años?", ["Solo mueve la boca", "Canta más fuerte", "Toca el piano", "Dirige"], "«beweg nur den Mund»"),
    tf("Según el chiste de Lea, el coro suena mejor sin su voz.", true, "«Der Chor klingt seitdem besser»"),
  ]),
};

const L: Record<string, Lesson> = {
  "panne-b1": listening("una llamada al auxilio", "Seguir una llamada larga al auxilio mecánico.", "En la autopista", "Un conductor y la central", [
    ["f", "Frau Lenz", "Pannendienst, guten Abend. Was kann ich für Sie tun?", "Auxilio mecánico, buenas noches. ¿Qué puedo hacer por usted?"],
    ["m", "Herr Said", "Unser Auto ist auf der Autobahn liegen geblieben.", "Nuestro auto se quedó parado en la autopista."],
    ["f", "Frau Lenz", "Wo genau stehen Sie?", "¿Dónde están exactamente?"],
    ["m", "Herr Said", "Auf der A9 Richtung München, kurz nach der Raststätte.", "En la A9, en dirección a Múnich, poco después del parador."],
    ["f", "Frau Lenz", "Haben Sie das Warndreieck schon aufgestellt?", "¿Ya puso el triángulo de advertencia?"],
    ["m", "Herr Said", "Ja, und alle stehen hinter der Leitplanke.", "Sí, y todos están detrás del guardarraíl."],
    ["f", "Frau Lenz", "Sehr gut. Was ist denn passiert?", "Muy bien. ¿Y qué pasó?"],
    ["m", "Herr Said", "Es gab einen lauten Knall, und jetzt kommt Rauch aus dem Motor.", "Hubo un estallido fuerte y ahora sale humo del motor."],
    ["f", "Frau Lenz", "Dann öffnen Sie bitte nichts! Ich schicke Ihnen einen Abschleppwagen.", "¡Entonces no abra nada, por favor! Le mando una grúa."],
    ["m", "Herr Said", "Wie lange dauert das? Wir haben zwei kleine Kinder dabei.", "¿Cuánto tarda? Estamos con dos nenes chicos."],
    ["f", "Frau Lenz", "Dann hat das Vorrang. Etwa zwanzig Minuten. Bis morgen bekommen Sie auch einen Ersatzwagen.", "Entonces tiene prioridad. Unos veinte minutos. Para mañana le damos también un auto de reemplazo."],
    ["m", "Herr Said", "Vielen Dank. Die Kinder finden es übrigens großartig hier.", "Muchas gracias. A los chicos, por cierto, esto les parece genial."],
  ], [
    ch("¿Hacia dónde iban?", ["Hacia Múnich", "Hacia Kassel", "Hacia Berlín", "Hacia Hamburgo"], "«Richtung München»"),
    ch("¿Qué sale del motor?", ["Humo", "Agua", "Aceite", "Nada"], "«Rauch aus dem Motor»"),
    ch("¿Por qué les dan prioridad?", ["Hay nenes chicos", "Es de noche", "Alguien está herido", "Son clientes viejos"], "«zwei kleine Kinder»"),
    ch("¿Cuándo tienen el auto de reemplazo?", ["Para mañana", "En veinte minutos", "El lunes", "No les dan"], "«Bis morgen»"),
    tf("Tienen que abrir el capot.", false, "«öffnen Sie bitte nichts!»"),
    tf("Los chicos están aburridos.", false, "«finden es übrigens großartig»"),
  ]),
  "krankenhaus-b1": listening("una charla antes de la operación", "Seguir una conversación larga con una médica.", "En el hospital", "Una médica y un paciente", [
    ["f", "Frau Aydin", "Guten Tag, Herr Roth. Ich möchte mit Ihnen über morgen sprechen.", "Buen día, señor Roth. Quiero hablar con usted sobre mañana."],
    ["m", "Herr Roth", "Gern. Ich bin ehrlich gesagt nervös. Ich muss zum ersten Mal operiert werden.", "Con gusto. La verdad, estoy nervioso. Es la primera vez que me tienen que operar."],
    ["f", "Frau Aydin", "Das verstehe ich. Der Eingriff dauert nur eine halbe Stunde.", "Lo entiendo. La intervención dura solo media hora."],
    ["m", "Herr Roth", "Muss ich nüchtern kommen?", "¿Tengo que venir en ayunas?"],
    ["f", "Frau Aydin", "Ja. Nach zehn Uhr abends bitte nichts mehr essen.", "Sí. Después de las diez de la noche, por favor, no coma más nada."],
    ["m", "Herr Roth", "Und Wasser?", "¿Y agua?"],
    ["f", "Frau Aydin", "Wasser ist bis sechs Uhr morgens erlaubt. Haben Sie Allergien?", "Agua se puede hasta las seis de la mañana. ¿Tiene alergias?"],
    ["m", "Herr Roth", "Nur gegen Katzen.", "Solo a los gatos."],
    ["f", "Frau Aydin", "Katzen haben wir hier keine. Haben Sie noch Fragen?", "Gatos acá no tenemos. ¿Tiene más preguntas?"],
    ["m", "Herr Roth", "Wann werde ich voraussichtlich entlassen?", "¿Cuándo me darían el alta?"],
    ["f", "Frau Aydin", "Wenn alles gut verläuft, am nächsten Tag.", "Si todo sale bien, al día siguiente."],
    ["m", "Herr Roth", "Gut. Meine Tochter kommt morgen. Besuch ist von zwei bis sechs erlaubt, oder?", "Bien. Mi hija viene mañana. Se permiten visitas de dos a seis, ¿no?"],
  ], [
    ch("¿Cuánto dura la operación?", ["Media hora", "Una hora", "Dos horas", "Diez minutos"], "«nur eine halbe Stunde»"),
    ch("¿Hasta cuándo puede tomar agua?", ["Hasta las seis de la mañana", "Hasta las diez de la noche", "Hasta la medianoche", "No puede tomar"], "«bis sechs Uhr morgens»"),
    ch("¿A qué es alérgico?", ["A los gatos", "A un medicamento", "A la leche", "A nada"], "«Nur gegen Katzen»"),
    ch("¿Quién lo va a visitar?", ["Su hija", "Su mujer", "Su hermano", "Un amigo"], "«Meine Tochter kommt morgen»"),
    tf("Ya lo operaron muchas veces.", false, "«zum ersten Mal»"),
    tf("Si todo sale bien, se va al día siguiente.", true, "«am nächsten Tag»"),
  ]),
  "freundschaft-b1": listening("un reencuentro", "Seguir una conversación larga entre dos viejos amigos.", "En un tren", "Dos amigos se cruzan por casualidad", [
    ["m", "Jan", "Entschuldigung, bist du nicht … Lea?", "Disculpá, ¿vos no sos… Lea?"],
    ["f", "Lea", "Jan! Das gibt es doch nicht! Wie lange ist das her?", "¡Jan! ¡No lo puedo creer! ¿Cuánto hace?"],
    ["m", "Jan", "Zwölf Jahre. Wir haben uns nach dem Studium aus den Augen verloren.", "Doce años. Nos perdimos de vista después de la universidad."],
    ["f", "Lea", "Du hast dich nie gemeldet!", "¡Nunca diste señales!"],
    ["m", "Jan", "Du dich auch nicht. Ich dachte, du bist böse wegen der Sache mit dem Auto.", "Vos tampoco. Pensé que estabas enojada por lo del auto."],
    ["f", "Lea", "Welche Sache?", "¿Qué cosa?"],
    ["m", "Jan", "Ich habe damals dein Auto kaputt gefahren.", "Aquella vez te choqué el auto."],
    ["f", "Lea", "Du warst das? Ich dachte, es war mein Bruder!", "¿Fuiste vos? ¡Pensé que había sido mi hermano!"],
    ["m", "Jan", "Oh. Dann möchte ich mich jetzt bei dir entschuldigen. Und bei ihm auch.", "Uy. Entonces ahora te quiero pedir perdón. Y a él también."],
    ["f", "Lea", "Er hat zwei Jahre lang bezahlt!", "¡Él pagó durante dos años!"],
    ["m", "Jan", "Echte Freunde sagen einem die Wahrheit, oder?", "Los amigos de verdad te dicen la verdad, ¿no?"],
    ["f", "Lea", "Ja, aber nicht erst nach zwölf Jahren. Komm, du bezahlst den Kaffee.", "Sí, pero no recién después de doce años. Vení, pagás vos el café."],
  ], [
    ch("¿Hace cuánto que no se veían?", ["Doce años", "Dos años", "Veinte años", "Diez años"], "«Zwölf Jahre»"),
    ch("¿Por qué Jan no llamó?", ["Creía que Lea estaba enojada", "Perdió el número", "Vivía en el exterior", "No tenía ganas"], "«Ich dachte, du bist böse»"),
    ch("¿A quién culpaba Lea?", ["A su hermano", "A Jan", "A un vecino", "A nadie"], "«Ich dachte, es war mein Bruder!»"),
    ch("¿Qué hizo el hermano?", ["Pagó durante dos años", "Vendió el auto", "Se mudó", "Llamó a Jan"], "«Er hat zwei Jahre lang bezahlt!»"),
    tf("Lea ya sabía que había sido Jan.", false, "«Du warst das?»"),
    tf("Van a tomar un café.", true, "«du bezahlst den Kaffee»"),
  ]),
  "chor-b1": listening("el primer ensayo", "Seguir una conversación larga en un ensayo.", "En la sala de ensayo", "La directora y un cantante nuevo", [
    ["f", "Frau Beck", "Willkommen! Du bist sicher Pablo.", "¡Bienvenido! Vos seguro sos Pablo."],
    ["m", "Pablo", "Ja. Ich muss gleich sagen: Ich kann keine Noten lesen.", "Sí. Te aviso de entrada: no sé leer música."],
    ["f", "Frau Beck", "Das macht nichts. Man muss dafür keine Noten lesen können. Singst du gern?", "No importa. Para eso no hace falta saber leer música. ¿Te gusta cantar?"],
    ["m", "Pablo", "Sehr. Beim Singen vergesse ich den Alltag.", "Mucho. Cuando canto me olvido de la rutina."],
    ["f", "Frau Beck", "Genau darum geht es. Ist deine Stimme eher hoch oder tief?", "Justo de eso se trata. ¿Tu voz es más bien aguda o grave?"],
    ["m", "Pablo", "Tief, glaube ich. Wie oft trefft ihr euch?", "Grave, creo. ¿Cada cuánto se juntan?"],
    ["f", "Frau Beck", "Wir proben jeden Donnerstagabend von sieben bis neun.", "Ensayamos todos los jueves a la noche, de siete a nueve."],
    ["m", "Pablo", "Und wann ist der nächste Auftritt?", "¿Y cuándo es la próxima presentación?"],
    ["f", "Frau Beck", "In drei Wochen, auf dem Marktplatz.", "En tres semanas, en la plaza del mercado."],
    ["m", "Pablo", "So bald? Ich bin jetzt schon furchtbar aufgeregt.", "¿Tan pronto? Ya estoy nerviosísimo."],
    ["f", "Frau Beck", "Keine Angst. Du stehst zwischen zwei Leuten, die schon zwanzig Jahre dabei sind.", "No tengas miedo. Vas a estar entre dos personas que ya llevan veinte años acá."],
    ["m", "Pablo", "Gut. Dann singe ich einfach leise mit.", "Bien. Entonces acompaño cantando bajito."],
  ], [
    ch("¿Cómo es la voz de Pablo?", ["Grave", "Aguda", "Muy fuerte", "No lo dice"], "«Tief, glaube ich»"),
    ch("¿A qué hora ensayan?", ["De siete a nueve", "De seis a ocho", "De ocho a diez", "De nueve a once"], "«von sieben bis neun»"),
    ch("¿Cuándo es la próxima presentación?", ["En tres semanas", "Mañana", "En tres meses", "En trece días"], "«In drei Wochen»"),
    ch("¿Entre quiénes va a estar Pablo?", ["Entre dos personas con experiencia", "Entre dos principiantes", "Solo adelante", "Al lado de la directora"], "«zwischen zwei Leuten, die schon zwanzig Jahre dabei sind»"),
    tf("Pablo sabe leer música.", false, "«Ich kann keine Noten lesen»"),
    tf("La presentación es en una iglesia.", false, "«auf dem Marktplatz»"),
  ]),
};

const T: Record<string, Lesson> = {
  "panne-b1": thema("palabras del auxilio mecánico", "🛻", "Sumar palabras sobre fallas en la ruta.", ["Estas palabras aparecen cuando el auto te deja a pie."], ["Auxilio mecánico."], [
    w("der Pannendienst", "el auxilio mecánico", "🛠️", "Der Pannendienst ist rund um die Uhr erreichbar.", "El auxilio mecánico atiende las veinticuatro horas."),
    w("das Warndreieck", "el triángulo de advertencia", "⚠️", "Das Warndreieck liegt unter dem Sitz.", "El triángulo de advertencia está debajo del asiento."),
    w("die Motorhaube", "el capot", "🚙", "Die Motorhaube lässt sich nicht öffnen.", "El capot no se puede abrir."),
  ], [
    cz("Der ___ ist rund um die Uhr erreichbar.", "El auxilio mecánico atiende las veinticuatro horas.", ["Pannendienst", "Flohmarkt", "Chor", "Unterricht"], "Pannendienst", "Ayuda cuando el auto falla."),
    cz("Die ___ lässt sich nicht öffnen.", "El capot no se puede abrir.", ["Motorhaube", "Autobahn", "Batterie", "Ampel"], "Motorhaube", "Tapa el motor."),
    { kind: "build", es: "El triángulo de advertencia está debajo del asiento", answer: "Das Warndreieck liegt unter dem Sitz", extra: ["Der", "über", "den"] },
    { kind: "write", es: "Decí que el capot no se puede abrir.", references: ["Die Motorhaube lässt sich nicht öffnen", "Man kann die Motorhaube nicht öffnen"] },
    { kind: "dictation", de: "Der Pannendienst ist rund um die Uhr erreichbar", es: "El auxilio mecánico atiende las veinticuatro horas" },
  ], "Lluvia y humo", "Una pareja junto a la ruta", [
    ["m", "Tom", "Die Motorhaube lässt sich nicht öffnen.", "El capot no se puede abrir."],
    ["f", "Eva", "Du verstehst doch sowieso nichts von Autos.", "Igual no entendés nada de autos."],
    ["m", "Tom", "Stimmt. Ruf bitte den Pannendienst an.", "Es cierto. Llamá al auxilio mecánico, por favor."],
    ["f", "Eva", "Schon passiert. Setz dich, ich habe Brote dabei.", "Ya está hecho. Sentate, traje sándwiches."],
  ], [
    ch("¿Qué intenta Tom?", ["Abrir el capot", "Cambiar una rueda", "Parar un taxi", "Empujar el auto"], "«Die Motorhaube lässt sich nicht öffnen»"),
    ch("¿Qué hizo Eva?", ["Ya llamó al auxilio", "Arregló el motor", "Se fue caminando", "Durmió"], "«Schon passiert»"),
    tf("Tom sabe mucho de autos.", false, "«Du verstehst … nichts von Autos» – «Stimmt»"),
  ]),
  "krankenhaus-b1": thema("palabras del hospital", "🩹", "Sumar palabras sobre la internación.", ["Estas palabras aparecen en un hospital."], ["Hospital."], [
    w("die Visite", "la recorrida de los médicos", "🩺", "Die Visite kommt jeden Morgen gegen acht.", "La recorrida de los médicos es todas las mañanas, cerca de las ocho."),
    w("der Bettnachbar", "el compañero de habitación", "🛏️", "Mein Bettnachbar schnarcht die ganze Nacht.", "Mi compañero de habitación ronca toda la noche."),
    w("der Tropf", "el suero", "💧", "Der Tropf muss gewechselt werden.", "Hay que cambiar el suero."),
  ], [
    cz("Mein ___ schnarcht die ganze Nacht.", "Mi compañero de habitación ronca toda la noche.", ["Bettnachbar", "Arzt", "Verband", "Koffer"], "Bettnachbar", "Está en la cama de al lado."),
    cz("Der ___ muss gewechselt werden.", "Hay que cambiar el suero.", ["Tropf", "Topf", "Knopf", "Kopf"], "Tropf", "Va gota a gota a la vena."),
    { kind: "build", es: "La recorrida de los médicos es todas las mañanas, cerca de las ocho", answer: "Die Visite kommt jeden Morgen gegen acht", extra: ["jeder", "am", "kommen"] },
    { kind: "write", es: "Decí que tu compañero de habitación ronca toda la noche.", references: ["Mein Bettnachbar schnarcht die ganze Nacht", "Mein Bettnachbar schnarcht nachts"] },
    { kind: "dictation", de: "Der Tropf muss gewechselt werden", es: "Hay que cambiar el suero" },
  ], "Una noche sin dormir", "Un paciente y una enfermera", [
    ["m", "Herr Said", "Mein Bettnachbar schnarcht die ganze Nacht. Ich habe keine Minute geschlafen.", "Mi compañero de habitación ronca toda la noche. No dormí ni un minuto."],
    ["f", "Frau Lenz", "Ich bringe Ihnen Ohrstöpsel.", "Le traigo tapones para los oídos."],
    ["m", "Herr Said", "Morgen darf ich doch nach Hause, oder?", "Mañana puedo irme a casa, ¿no?"],
    ["f", "Frau Lenz", "Leider verschiebt sich die Entlassung um einen Tag. Fragen Sie morgen bei der Visite!", "Lamentablemente, el alta se posterga un día. ¡Pregunte mañana en la recorrida de los médicos!"],
  ], [
    ch("¿Por qué no durmió Herr Said?", ["Por los ronquidos", "Por el dolor", "Por la luz", "Por el teléfono"], "«schnarcht die ganze Nacht»"),
    ch("¿Qué le trae la enfermera?", ["Tapones para los oídos", "Un té", "Una almohada", "Una pastilla"], "«Ich bringe Ihnen Ohrstöpsel»"),
    tf("Se va a casa mañana.", false, "«verschiebt sich die Entlassung um einen Tag»"),
  ]),
  "freundschaft-b1": thema("palabras de la amistad", "👭", "Sumar palabras sobre relaciones.", ["Estas palabras aparecen cuando hablás de amigos."], ["Amistad."], [
    w("der Jugendfreund", "el amigo de la juventud", "🧒", "Ein Jugendfreund hat mich gestern angerufen.", "Ayer me llamó un amigo de la juventud."),
    w("der Bekanntenkreis", "el círculo de conocidos", "👥", "Mein Bekanntenkreis ist ziemlich klein.", "Mi círculo de conocidos es bastante chico."),
    w("die Versöhnung", "la reconciliación", "🕊️", "Zur Versöhnung hat sie einen Kuchen gebacken.", "Para la reconciliación, ella horneó una torta."),
  ], [
    cz("Mein ___ ist ziemlich klein.", "Mi círculo de conocidos es bastante chico.", ["Bekanntenkreis", "Jugendfreund", "Bruder", "Balkon"], "Bekanntenkreis", "Toda la gente que conocés."),
    cz("Zur ___ hat sie einen Kuchen gebacken.", "Para la reconciliación, ella horneó una torta.", ["Versöhnung", "Verspätung", "Versicherung", "Verabredung"], "Versöhnung", "Después de la pelea."),
    { kind: "build", es: "Ayer me llamó un amigo de la juventud", answer: "Ein Jugendfreund hat mich gestern angerufen", extra: ["mir", "ist", "anrufen"] },
    { kind: "write", es: "Decí que tu círculo de conocidos es bastante chico.", references: ["Mein Bekanntenkreis ist ziemlich klein", "Ich habe einen ziemlich kleinen Bekanntenkreis"] },
    { kind: "dictation", de: "Zur Versöhnung hat sie einen Kuchen gebacken", es: "Para la reconciliación, ella horneó una torta" },
  ], "Una torta en la puerta", "Una pareja en casa", [
    ["m", "Max", "Vor der Tür steht ein Kuchen. Von wem ist der?", "En la puerta hay una torta. ¿De quién es?"],
    ["f", "Lea", "Von Eva. Wir hatten doch Streit.", "De Eva. Nos habíamos peleado, ¿te acordás?"],
    ["m", "Max", "Zur Versöhnung also. Nimmst du sie an?", "O sea, para la reconciliación. ¿La aceptás?"],
    ["f", "Lea", "Zuerst probiere ich den Kuchen.", "Primero pruebo la torta."],
  ], [
    ch("¿Quién hizo la torta?", ["Eva", "Lea", "Max", "Una vecina"], "«Von Eva»"),
    ch("¿Para qué es la torta?", ["Para reconciliarse", "Para un cumpleaños", "Para vender", "Para una boda"], "«Zur Versöhnung also»"),
    tf("Lea y Eva se habían peleado.", true, "«Wir hatten doch Streit»"),
  ]),
  "chor-b1": thema("palabras del coro", "🎼", "Sumar palabras sobre música y escenario.", ["Estas palabras aparecen en un coro o un concierto."], ["Coro."], [
    w("das Lampenfieber", "los nervios antes de actuar", "😰", "Gegen Lampenfieber hilft tiefes Atmen.", "Contra los nervios antes de actuar ayuda respirar hondo."),
    w("der Chorleiter", "el director del coro", "🎵", "Der Chorleiter hört jeden falschen Ton.", "El director del coro oye cada nota equivocada."),
    w("die Zugabe", "el bis", "👏", "Die Zugabe war das Schönste am Konzert.", "El bis fue lo más lindo del concierto."),
  ], [
    cz("Gegen ___ hilft tiefes Atmen.", "Contra los nervios antes de actuar ayuda respirar hondo.", ["Lampenfieber", "Hunger", "Regen", "Fieber"], "Lampenfieber", "Literalmente, «fiebre de las lámparas»."),
    cz("Die ___ war das Schönste am Konzert.", "El bis fue lo más lindo del concierto.", ["Zugabe", "Ausgabe", "Aufgabe", "Rückgabe"], "Zugabe", "La canción extra del final."),
    { kind: "build", es: "El director del coro oye cada nota equivocada", answer: "Der Chorleiter hört jeden falschen Ton", extra: ["jeder", "hören", "falsche"] },
    { kind: "write", es: "Decí que el bis fue lo más lindo del concierto.", references: ["Die Zugabe war das Schönste am Konzert", "Das Schönste am Konzert war die Zugabe"] },
    { kind: "dictation", de: "Gegen Lampenfieber hilft tiefes Atmen", es: "Contra los nervios antes de actuar ayuda respirar hondo" },
  ], "Después del concierto", "Una cantante y el director", [
    ["f", "Anna", "Hat man meinen Fehler gehört?", "¿Se escuchó mi error?"],
    ["m", "Herr Neumann", "Der Chorleiter hört jeden falschen Ton. Das Publikum nicht.", "El director del coro oye cada nota equivocada. El público no."],
    ["f", "Anna", "Ich hatte schreckliches Lampenfieber.", "Tenía unos nervios terribles."],
    ["m", "Herr Neumann", "Und trotzdem haben alle eine Zugabe verlangt.", "Y aun así todos pidieron un bis."],
  ], [
    ch("¿Quién notó el error?", ["Solo el director", "Todo el público", "Nadie", "La prensa"], "«Der Chorleiter hört jeden falschen Ton. Das Publikum nicht»"),
    ch("¿Qué pidió el público?", ["Un bis", "Silencio", "La plata de vuelta", "Un autógrafo"], "«eine Zugabe verlangt»"),
    tf("Anna estaba tranquila.", false, "«schreckliches Lampenfieber»"),
  ]),
};

const F = {
  "panne-b1": { prompt: "Contá por escrito una falla del auto (real o inventada): dónde fue, qué hiciste, quién te ayudó, cuánto costó y cómo terminó.", focus: ["Unser Auto ist … liegen geblieben", "Es lag wahrscheinlich an … / Zuerst …, dann …", "Die Reparatur lohnt sich … / Zum Glück …"], minSentences: 6 },
  "krankenhaus-b1": { prompt: "Escribí un mail a un amigo desde el hospital: por qué estás, cómo salió la operación, cómo es tu día, cuándo te dan el alta y cuándo te puede visitar.", focus: ["Ich musste … operiert werden / Die Operation ist gut verlaufen", "Besuch ist von … bis … erlaubt", "Wahrscheinlich werde ich am … entlassen"], minSentences: 6 },
  "freundschaft-b1": { prompt: "Escribile a un amigo con el que perdiste contacto: qué pasó, qué sentiste, pedile perdón si corresponde y proponele encontrarse.", focus: ["Wir haben uns aus den Augen verloren", "Ich möchte mich bei dir für … entschuldigen", "Ich würde mich freuen, wenn …"], minSentences: 6 },
  "chor-b1": { prompt: "Contá sobre un coro o un grupo en el que participás o te gustaría participar: desde cuándo, cuándo se juntan, una presentación y qué te aporta.", focus: ["Ich … seit Kurzem in … / Wir proben jeden …", "Vor dem Auftritt war ich …", "Beim Singen … / Man muss dafür (nicht) … können"], minSentences: 6 },
};

export const PACK_LEBEN_47: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
