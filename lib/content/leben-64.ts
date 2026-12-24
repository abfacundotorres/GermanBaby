// B2: la superstición, los nombres, el silencio, el coraje.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("aberglaube-b2", "Toco madera", "🍀", "B2", "Discutir supersticiones y por qué funcionan.", [
    lesson("b2-ab-holz", "Por las dudas", "Explicar una creencia y tomar distancia.", "🐈‍⬛", [
      v("Ich bin nicht abergläubisch, aber sicher ist sicher.", "No soy supersticioso, pero por las dudas.", "🍀", "Ich bin nicht abergläubisch, aber sicher ist sicher. Also klopfe ich auf Holz.", "No soy supersticioso, pero por las dudas. Así que toco madera."),
      v("Scherben bringen angeblich Glück.", "Los pedazos rotos supuestamente traen suerte.", "🍽️", "Scherben bringen angeblich Glück. Das sagte der Gast, der die Vase umgeworfen hatte.", "Los pedazos rotos supuestamente traen suerte. Eso dijo el invitado que había tirado el florero."),
      v("Der Glaube daran beruht auf bloßem Zufall.", "Esa creencia se basa en la mera casualidad.", "🎲", "Der Glaube daran beruht auf bloßem Zufall. Trotzdem hält er sich hartnäckig.", "Esa creencia se basa en la mera casualidad. Igual persiste con terquedad.", "«beruhen auf» + dativo."),
      v("In vielen Hochhäusern fehlt der dreizehnte Stock.", "En muchos rascacielos falta el piso trece.", "🏢", "In vielen Hochhäusern fehlt der dreizehnte Stock. Er heißt dann einfach vierzehn.", "En muchos rascacielos falta el piso trece. Se llama simplemente catorce."),
      v("Rituale geben uns das Gefühl von Kontrolle.", "Los rituales nos dan sensación de control.", "🧦", "Rituale geben uns das Gefühl von Kontrolle. Deshalb trägt der Torwart immer dieselben Socken.", "Los rituales nos dan sensación de control. Por eso el arquero usa siempre las mismas medias."),
      v("Wer daran glaubt, achtet stärker auf Beweise dafür.", "Quien cree en eso se fija más en las pruebas a favor.", "🔍", "Wer daran glaubt, achtet stärker auf Beweise dafür. Gegenbeispiele vergisst man schnell.", "Quien cree en eso se fija más en las pruebas a favor. Los contraejemplos se olvidan rápido."),
    ], [
      cz("Der Glaube daran beruht ___ bloßem Zufall.", "Esa creencia se basa en la mera casualidad.", ["auf", "an", "von", "in"], "auf", "«beruhen auf» + dativo."),
      cz("Wer daran glaubt, achtet stärker ___ Beweise dafür.", "Quien cree en eso se fija más en las pruebas a favor.", ["auf", "an", "für", "über"], "auf", "«achten auf» + acusativo."),
      cz("Scherben ___ angeblich Glück.", "Los pedazos rotos supuestamente traen suerte.", ["bringen", "bekommen", "nehmen", "holen"], "bringen", "«Glück bringen» = traer suerte."),
      cz("Rituale geben uns das Gefühl ___ Kontrolle.", "Los rituales nos dan sensación de control.", ["von", "auf", "an", "zu"], "von", "«das Gefühl von»."),
      { kind: "build", es: "En muchos rascacielos falta el piso trece", answer: "In vielen Hochhäusern fehlt der dreizehnte Stock", extra: ["fehlen", "viele", "dreizehn"] },
      { kind: "write", es: "Decí que no sos supersticioso, pero por las dudas.", references: ["Ich bin nicht abergläubisch, aber sicher ist sicher", "Abergläubisch bin ich nicht, aber sicher ist sicher"] },
      { kind: "dictation", de: "Rituale geben uns das Gefühl von Kontrolle", es: "Los rituales nos dan sensación de control" },
      { kind: "speak", de: "Scherben bringen angeblich Glück", es: "Los pedazos rotos supuestamente traen suerte" },
    ], "El gato del vecino", "Dos colegas camino a una reunión", [
      ["m", "Max", "Warte! Eine schwarze Katze. Wir gehen außen herum.", "¡Esperá! Un gato negro. Damos la vuelta."],
      ["f", "Lea", "Du bist Physiker, Max. Du glaubst doch nicht an so etwas.", "Sos físico, Max. No vas a creer en eso."],
      ["m", "Max", "Ich bin nicht abergläubisch, aber sicher ist sicher.", "No soy supersticioso, pero por las dudas."],
      ["f", "Lea", "Wenn wir außen herum gehen, kommen wir zu spät.", "Si damos la vuelta, llegamos tarde."],
      ["m", "Max", "Siehst du? Die Katze bringt schon Unglück.", "¿Ves? El gato ya trae mala suerte."],
    ], [
      ch("¿Por qué es irónica la actitud de Max?", ["Es físico y actúa como supersticioso", "Tiene un gato negro", "Odia las reuniones", "Quiere llegar temprano"], "«Du bist Physiker, Max»"),
      ch("¿Qué toma Max como prueba?", ["Que van a llegar tarde", "Que el gato maúlla", "Que llueve", "Que Lea se ríe"], "«Die Katze bringt schon Unglück»"),
      tf("El gato es la causa real del retraso.", false, "Llegan tarde por el rodeo que propone Max."),
    ], ["«angeblich» y «sollen» toman distancia: «Das soll Glück bringen» = dicen que trae suerte."], []),
  ], "Sos una psicóloga alemana que investiga supersticiones. Tratás de usted. Le preguntás al usuario qué rituales tiene, de dónde vienen, y le hacés notar las contradicciones con humor.", "Guten Tag! Haben Sie heute schon auf Holz geklopft?", "¡Buen día! ¿Hoy ya tocó madera?"),

  unit("namen-b2", "¿Cómo se llama?", "🏷️", "B2", "Hablar de lo que un nombre dice y no dice de nosotros.", [
    lesson("b2-na-vorname", "Un nombre para toda la vida", "Argumentar sobre nombres, apellidos y prejuicios.", "✍️", [
      v("Ich wurde nach meinem Großvater benannt.", "Me pusieron el nombre de mi abuelo.", "👴", "Ich wurde nach meinem Großvater benannt. Er hieß leider Kunibert.", "Me pusieron el nombre de mi abuelo. Lamentablemente se llamaba Kunibert.", "«nennen nach» → «benannt nach» + dativo."),
      v("Bei der Hochzeit behielt sie ihren Namen.", "Al casarse conservó su apellido.", "💍", "Bei der Hochzeit behielt sie ihren Namen. Ihr Mann nahm ihn auch an.", "Al casarse conservó su apellido. Su marido también lo adoptó."),
      v("Manche Vornamen wecken sofort Vorurteile.", "Algunos nombres despiertan prejuicios al instante.", "💭", "Manche Vornamen wecken sofort Vorurteile. Das trifft sogar Kinder in der Schule.", "Algunos nombres despiertan prejuicios al instante. Eso afecta incluso a chicos en la escuela."),
      v("Könnten Sie Ihren Namen bitte buchstabieren?", "¿Podría deletrear su apellido, por favor?", "🔤", "Könnten Sie Ihren Namen bitte buchstabieren? Die Verbindung ist schlecht.", "¿Podría deletrear su apellido, por favor? La comunicación es mala."),
      v("Das Standesamt lehnte den Vornamen ab.", "El registro civil rechazó el nombre.", "🏛️", "Das Standesamt lehnte den Vornamen ab. Die Eltern wollten ihr Kind «Turbo» nennen.", "El registro civil rechazó el nombre. Los padres querían llamar «Turbo» a su hijo."),
      v("An den Namen gewöhnt man sich, an die Witze nicht.", "Al nombre uno se acostumbra; a los chistes, no.", "🙄", "An den Namen gewöhnt man sich, an die Witze nicht. Ich heiße nun einmal Rosa Schlüpfer.", "Al nombre uno se acostumbra; a los chistes, no. Es que me llamo Rosa Schlüpfer."),
    ], [
      cz("Ich wurde ___ meinem Großvater benannt.", "Me pusieron el nombre de mi abuelo.", ["nach", "von", "für", "zu"], "nach", "«benannt nach» + dativo."),
      cz("Das Standesamt lehnte den Vornamen ___.", "El registro civil rechazó el nombre.", ["ab", "an", "auf", "aus"], "ab", "«ablehnen» = rechazar."),
      cz("Bei der Hochzeit ___ sie ihren Namen.", "Al casarse conservó su apellido.", ["behielt", "behalten", "enthielt", "erhielten"], "behielt", "Präteritum de «behalten»."),
      cz("Könnten Sie Ihren ___ bitte buchstabieren?", "¿Podría deletrear su apellido, por favor?", ["Namen", "Name", "Namens", "Nahmen"], "Namen", "«der Name» es débil: acusativo «Namen»."),
      { kind: "build", es: "Algunos nombres despiertan prejuicios al instante", answer: "Manche Vornamen wecken sofort Vorurteile", extra: ["weckt", "Mancher", "Urteile"] },
      { kind: "write", es: "Decí que te pusieron el nombre de tu abuelo.", references: ["Ich wurde nach meinem Großvater benannt", "Ich bin nach meinem Großvater benannt"] },
      { kind: "dictation", de: "Das Standesamt lehnte den Vornamen ab", es: "El registro civil rechazó el nombre" },
      { kind: "speak", de: "Könnten Sie Ihren Namen bitte buchstabieren", es: "¿Podría deletrear su apellido, por favor?" },
    ], "Antes de que nazca", "Una pareja con un libro de nombres", [
      ["f", "Anna", "Wie wäre es mit Emil? Mein Onkel hieß so.", "¿Qué te parece Emil? Mi tío se llamaba así."],
      ["m", "Tom", "Emil hat mir in der ersten Klasse das Pausenbrot geklaut.", "Emil me afanó el sándwich en primer grado."],
      ["f", "Anna", "Mein Onkel?", "¿Mi tío?"],
      ["m", "Tom", "Nein, ein anderer. Manche Vornamen wecken sofort Vorurteile.", "No, otro. Algunos nombres despiertan prejuicios al instante."],
      ["f", "Anna", "Dann sag mir einen Namen, der dir nie etwas geklaut hat.", "Entonces decime un nombre que nunca te haya afanado nada."],
    ], [
      ch("¿Por qué Tom rechaza «Emil»?", ["Le recuerda a un compañero que le robó", "Le suena antiguo", "Ya hay uno en la familia", "Es difícil de escribir"], "«hat mir … das Pausenbrot geklaut»"),
      ch("¿Quién se llamaba así en la familia de Anna?", ["Su tío", "Su abuelo", "Su hermano", "Su padre"], "«Mein Onkel hieß so»"),
      tf("Ya se pusieron de acuerdo en un nombre.", false, "Anna le pide otra propuesta."),
    ], ["«der Name» se declina: den Namen, dem Namen, des Namens."], []),
  ], "Trabajás en el registro civil de una ciudad alemana. Tratás de usted. El usuario quiere ponerle un nombre raro a su hijo o cambiarse el apellido; le pedís argumentos y le explicás tus objeciones.", "Guten Tag! Wie soll das Kind denn heißen?", "¡Buen día! ¿Y cómo se va a llamar la criatura?"),

  unit("stille-b2", "Un poco de silencio", "🤫", "B2", "Reflexionar sobre el ruido, la calma y el silencio incómodo.", [
    lesson("b2-st-laerm", "Nunca hay silencio", "Describir el ruido y defender el derecho a la calma.", "🔇", [
      v("Dauerhafter Lärm macht nachweislich krank.", "El ruido constante enferma, está comprobado.", "🔊", "Dauerhafter Lärm macht nachweislich krank. Das Herz leidet zuerst.", "El ruido constante enferma, está comprobado. El corazón es el primero que sufre."),
      v("Kaum jemand hält Stille länger aus.", "Casi nadie aguanta mucho tiempo el silencio.", "⏲️", "Kaum jemand hält Stille länger aus. Nach drei Minuten greifen wir zum Handy.", "Casi nadie aguanta mucho tiempo el silencio. A los tres minutos agarramos el celular."),
      v("Zwischen uns herrschte peinliches Schweigen.", "Entre nosotros reinaba un silencio incómodo.", "😶", "Zwischen uns herrschte peinliches Schweigen. Selbst der Hund schaute weg.", "Entre nosotros reinaba un silencio incómodo. Hasta el perro miraba para otro lado."),
      v("Ich komme erst zur Ruhe, wenn alles still ist.", "Recién me tranquilizo cuando está todo en silencio.", "🧘", "Ich komme erst zur Ruhe, wenn alles still ist. In der Stadt also nie.", "Recién me tranquilizo cuando está todo en silencio. En la ciudad, o sea, nunca."),
      v("Je leiser es wird, desto mehr hört man.", "Cuanto más silencio se hace, más se oye.", "👂", "Je leiser es wird, desto mehr hört man. Sogar den eigenen Atem.", "Cuanto más silencio se hace, más se oye. Hasta la propia respiración."),
      v("Rücksicht zu nehmen kostet nichts.", "Ser considerado no cuesta nada.", "🤝", "Rücksicht zu nehmen kostet nichts. Trotzdem bohrt mein Nachbar sonntags.", "Ser considerado no cuesta nada. Igual mi vecino agujerea los domingos."),
    ], [
      cz("Je leiser es wird, ___ mehr hört man.", "Cuanto más silencio se hace, más se oye.", ["desto", "als", "sondern", "wie"], "desto", "«je …, desto …»."),
      cz("Kaum jemand hält Stille länger ___.", "Casi nadie aguanta mucho tiempo el silencio.", ["aus", "auf", "ab", "an"], "aus", "«aushalten» = aguantar."),
      cz("Ich komme erst ___ Ruhe, wenn alles still ist.", "Recién me tranquilizo cuando está todo en silencio.", ["zur", "in", "an", "auf"], "zur", "«zur Ruhe kommen»."),
      cz("Zwischen uns ___ peinliches Schweigen.", "Entre nosotros reinaba un silencio incómodo.", ["herrschte", "herrschten", "regnete", "beherrschte"], "herrschte", "«herrschen» = reinar."),
      { kind: "build", es: "El ruido constante enferma, está comprobado", answer: "Dauerhafter Lärm macht nachweislich krank", extra: ["Dauerhaft", "wird", "gesund"] },
      { kind: "write", es: "Decí que ser considerado no cuesta nada.", references: ["Rücksicht zu nehmen kostet nichts", "Es kostet nichts, Rücksicht zu nehmen"] },
      { kind: "dictation", de: "Je leiser es wird, desto mehr hört man", es: "Cuanto más silencio se hace, más se oye" },
      { kind: "speak", de: "Kaum jemand hält Stille länger aus", es: "Casi nadie aguanta mucho tiempo el silencio" },
    ], "Fin de semana en el monasterio", "Una pareja que vuelve de un retiro", [
      ["m", "Jan", "Zwei Tage ohne ein Wort. Wie war es für dich?", "Dos días sin una palabra. ¿Cómo fue para vos?"],
      ["f", "Eva", "Herrlich. Je leiser es wurde, desto klarer konnte ich denken.", "Maravilloso. Cuanto más silencio había, más claro podía pensar."],
      ["m", "Jan", "Und worüber hast du nachgedacht?", "¿Y en qué pensaste?"],
      ["f", "Eva", "Darüber, dass du sonst sehr viel redest.", "En que normalmente hablás mucho."],
      ["m", "Jan", "Jetzt herrscht wieder Schweigen. Aber anderes.", "Ahora vuelve a reinar el silencio. Pero otro."],
    ], [
      ch("¿Qué hicieron el fin de semana?", ["Un retiro sin hablar", "Un curso de canto", "Un viaje en moto", "Una mudanza"], "«Zwei Tage ohne ein Wort»"),
      ch("¿A qué conclusión llegó Eva?", ["Que Jan habla mucho", "Que se quiere mudar", "Que odia el silencio", "Que necesita un perro"], "«dass du sonst sehr viel redest»"),
      tf("A Eva le resultó insoportable.", false, "«Herrlich»"),
    ], ["«die Stille» = ausencia de ruido; «das Schweigen» = que nadie hable; «die Ruhe» = calma."], []),
  ], "Dirigís una asociación alemana contra el ruido urbano. Tratás de usted. Le preguntás al usuario qué ruidos le molestan, qué prohibiría y dónde encuentra calma, y le planteás objeciones.", "Guten Tag! Wann war es bei Ihnen zuletzt wirklich still?", "¡Buen día! ¿Cuándo fue la última vez que hubo silencio de verdad en su casa?"),

  unit("mut-b2", "Hay que animarse", "🦁", "B2", "Hablar de coraje, miedo y de cuándo intervenir.", [
    lesson("b2-mu-eingreifen", "Alguien tiene que decir algo", "Contar una situación difícil y evaluar cómo actuar.", "🙋", [
      v("Alle schauten hin, aber niemand griff ein.", "Todos miraban, pero nadie intervino.", "👀", "Alle schauten hin, aber niemand griff ein. Jeder wartete auf den anderen.", "Todos miraban, pero nadie intervino. Cada uno esperaba al otro."),
      v("Mut bedeutet nicht, keine Angst zu haben.", "Tener coraje no significa no tener miedo.", "🦁", "Mut bedeutet nicht, keine Angst zu haben. Man handelt trotzdem.", "Tener coraje no significa no tener miedo. Uno actúa igual."),
      v("Man soll helfen, ohne sich selbst zu gefährden.", "Hay que ayudar sin ponerse uno mismo en peligro.", "🆘", "Man soll helfen, ohne sich selbst zu gefährden. Den Notruf wählen kann jeder.", "Hay que ayudar sin ponerse uno mismo en peligro. Llamar a emergencias puede cualquiera."),
      v("Ich habe all meinen Mut zusammengenommen.", "Junté todo mi coraje.", "💪", "Ich habe all meinen Mut zusammengenommen. Dann habe ich an die Tür geklopft.", "Junté todo mi coraje. Entonces golpeé la puerta."),
      v("Im Nachhinein hätte ich früher etwas sagen sollen.", "Viéndolo después, tendría que haber dicho algo antes.", "⏪", "Im Nachhinein hätte ich früher etwas sagen sollen. Das lässt mir keine Ruhe.", "Viéndolo después, tendría que haber dicho algo antes. Eso no me deja en paz."),
      v("Es braucht nur einen, der den Anfang macht.", "Hace falta solo uno que empiece.", "1️⃣", "Es braucht nur einen, der den Anfang macht. Dann folgen die anderen.", "Hace falta solo uno que empiece. Después siguen los demás."),
    ], [
      cz("Alle schauten hin, aber niemand griff ___.", "Todos miraban, pero nadie intervino.", ["ein", "an", "auf", "aus"], "ein", "«eingreifen» = intervenir."),
      cz("Man soll helfen, ___ sich selbst zu gefährden.", "Hay que ayudar sin ponerse uno mismo en peligro.", ["ohne", "um", "statt", "außer"], "ohne", "«ohne … zu» = sin."),
      cz("Im Nachhinein hätte ich früher etwas sagen ___.", "Viéndolo después, tendría que haber dicho algo antes.", ["sollen", "gesollt", "sollte", "sollten"], "sollen", "Doble infinitivo: «hätte … sagen sollen»."),
      cz("Ich habe all ___ Mut zusammengenommen.", "Junté todo mi coraje.", ["meinen", "mein", "meinem", "meiner"], "meinen", "Acusativo masculino."),
      { kind: "build", es: "Tener coraje no significa no tener miedo", answer: "Mut bedeutet nicht, keine Angst zu haben", extra: ["hat", "kein", "Mutig"] },
      { kind: "write", es: "Decí que todos miraban, pero nadie intervino.", references: ["Alle schauten hin, aber niemand griff ein", "Alle schauten zu, aber niemand griff ein"] },
      { kind: "dictation", de: "Ich habe all meinen Mut zusammengenommen", es: "Junté todo mi coraje" },
      { kind: "speak", de: "Im Nachhinein hätte ich früher etwas sagen sollen", es: "Viéndolo después, tendría que haber dicho algo antes" },
    ], "Después de la reunión", "Dos compañeros de trabajo en el pasillo", [
      ["f", "Frau Lenz", "Der Chef hat Sie vor allen angeschrien. Das war unmöglich.", "El jefe le gritó delante de todos. Fue inadmisible."],
      ["m", "Herr Said", "Danke. Alle schauten hin, aber niemand griff ein.", "Gracias. Todos miraban, pero nadie intervino."],
      ["f", "Frau Lenz", "Im Nachhinein hätte ich etwas sagen sollen.", "Viéndolo después, tendría que haber dicho algo."],
      ["m", "Herr Said", "Sie können es noch. Er steht hinter Ihnen.", "Todavía puede. Está detrás suyo."],
    ], [
      ch("¿Qué pasó en la reunión?", ["El jefe le gritó a Herr Said", "Herr Said renunció", "Frau Lenz gritó", "Se suspendió"], "«Der Chef hat Sie vor allen angeschrien»"),
      ch("¿Qué lamenta Frau Lenz?", ["No haber intervenido", "Haber ido", "Haber gritado", "Haber llegado tarde"], "«hätte ich etwas sagen sollen»"),
      tf("El jefe ya se fue del edificio.", false, "«Er steht hinter Ihnen»"),
    ], ["Reproche o arrepentimiento: «hätte … sollen» (tendría que haber…). El modal va en infinitivo."], []),
  ], "Das un taller de coraje civil en Alemania. Tratás de usted. Le planteás al usuario una situación en un tren, le preguntás qué haría y evaluás riesgos y alternativas.", "Guten Tag! Stellen Sie sich vor, im Zug wird jemand beleidigt. Was tun Sie?", "¡Buen día! Imagínese que en el tren insultan a alguien. ¿Qué hace?"),
];

const R: Record<string, Lesson> = {
  "aberglaube-b2": reading("Die roten Socken", "Leer sobre un arquero y su ritual.", [], [], "Elf Spiele ohne Niederlage",
    ["Herr Neumann, Torwart einer Freizeitmannschaft, trug an einem Samstag zufällig rote Socken und hielt drei Elfmeter. Seitdem zog er keine anderen mehr an, und vor allem wusch er sie nicht. Er sei nicht abergläubisch, erklärte er, aber sicher sei sicher. Elf Spiele lang verlor die Mannschaft nicht. In der Kabine saß er allerdings bald allein.", "Vor dem zwölften Spiel hielt es seine Frau nicht mehr aus und steckte die Socken in die Waschmaschine. Sie kamen rosa heraus und passten nur noch dem Hund. Herr Neumann war verzweifelt. Er spielte ohne Socken und hielt vier Elfmeter. Der Glaube daran, sagte er danach, beruhe eben auf bloßem Zufall. Seither spielt er ohne Socken, auch im Januar."],
    ["El señor Neumann, arquero de un equipo aficionado, un sábado llevaba por casualidad medias rojas y atajó tres penales. Desde entonces no se puso otras, y sobre todo no las lavó. No era supersticioso, explicaba, pero por las dudas. Durante once partidos el equipo no perdió. Eso sí, en el vestuario pronto se sentaba solo.", "Antes del partido doce, su mujer no aguantó más y metió las medias en el lavarropas. Salieron rosas y solo le entraban al perro. El señor Neumann estaba desesperado. Jugó sin medias y atajó cuatro penales. Esa creencia, dijo después, se basaba en la mera casualidad. Desde entonces juega sin medias, también en enero."],
    [ch("¿Por qué no lavaba las medias?", ["Creía que daban suerte", "No tenía lavarropas", "Eran muy caras", "Se lo pidió el equipo"], "«aber sicher sei sicher»"),
     ch("¿Por qué se sentaba solo en el vestuario?", ["Por el olor", "Por ser el capitán", "Estaba enojado", "Llegaba tarde"], "Nunca lavaba las medias."),
     ch("¿Qué muestra el final?", ["Que cambió un ritual por otro", "Que dejó de ser supersticioso", "Que dejó el fútbol", "Que perdió"], "«Seither spielt er ohne Socken, auch im Januar»"),
     tf("Su mujer lavó las medias.", true, "«steckte die Socken in die Waschmaschine»"),
     tf("Perdió el partido número doce por culpa de las medias.", false, "«hielt vier Elfmeter»"),
     tf("Él admite abiertamente ser supersticioso.", false, "«Er sei nicht abergläubisch»")]),
  "namen-b2": reading("Zwei Bewerbungen", "Leer sobre un experimento con apellidos.", [], [], "Derselbe Lebenslauf",
    ["Tarek Aydin suchte eine Wohnung und bekam auf vierzig E-Mails zwei Antworten. Manche Namen wecken eben sofort Vorurteile, dachte er und machte einen Versuch. Er schickte denselben Text noch einmal ab, diesmal als «Jan Neumann». Innerhalb eines Tages hatte er neun Einladungen zur Besichtigung.", "Er ging zu einer davon. «Herr Neumann?», fragte die Vermieterin freundlich. «Nein, Aydin. Herr Neumann hat Ihnen geschrieben, ich komme an seiner Stelle.» Sie wurde rot, suchte nach Worten und holte schließlich beide E-Mails hervor. Zwischen ihnen herrschte peinliches Schweigen. «Das hätte mir nicht passieren dürfen», sagte sie. Er bekam die Wohnung. An der Klingel steht heute sein richtiger Name. Darunter hat er, ganz klein, noch einen zweiten geschrieben: «Neumann»."],
    ["Tarek Aydin buscaba departamento y a cuarenta mails recibió dos respuestas. Es que algunos apellidos despiertan prejuicios al instante, pensó, e hizo una prueba. Mandó otra vez el mismo texto, esta vez como «Jan Neumann». En un día tenía nueve invitaciones para ver departamentos.", "Fue a una de ellas. «¿Señor Neumann?», preguntó amable la dueña. «No, Aydin. El señor Neumann le escribió; yo vengo en su lugar». Ella se puso colorada, buscó las palabras y al final sacó los dos mails. Entre ellos reinaba un silencio incómodo. «Esto no me tendría que haber pasado», dijo. Él consiguió el departamento. En el timbre está hoy su nombre verdadero. Abajo, bien chiquito, escribió otro más: «Neumann»."],
    [ch("¿Qué diferencia había entre los dos mails?", ["Solo el nombre", "El sueldo", "La foto", "El idioma"], "«denselben Text … diesmal als «Jan Neumann»»"),
     ch("¿Cuántas invitaciones recibió «Jan Neumann»?", ["Nueve", "Dos", "Cuarenta", "Una"], "«neun Einladungen»"),
     ch("¿Cómo reacciona la dueña?", ["Con vergüenza", "Con enojo", "Con indiferencia", "Con risa"], "«Sie wurde rot»"),
     tf("Con su nombre recibió muchas respuestas.", false, "«auf vierzig E-Mails zwei Antworten»"),
     tf("Al final consiguió el departamento.", true, "«Er bekam die Wohnung»"),
     tf("«Neumann» es su verdadero apellido.", false, "Es el que inventó para la prueba.")]),
  "stille-b2": reading("Der leiseste Raum", "Leer sobre una apuesta en una sala sin eco.", [], [], "Wer hält es aus?",
    ["An einer Universität gibt es einen Raum, der jedes Geräusch schluckt. Je leiser es wird, desto mehr hört man: das eigene Herz, den Magen, die Gelenke. Kaum jemand hält die Stille darin länger aus. Studierende schlossen Wetten ab. Der Rekord lag bei siebenundvierzig Minuten, dann bat auch der Letzte um Licht.", "Eines Nachmittags kam Frau Beck, eine Mutter von vier Kindern, die an der Pforte arbeitete. Sie habe gehört, man suche Freiwillige. Nach einer Stunde klopfte ein besorgter Assistent an die Tür. Keine Antwort. Nach zwei Stunden öffnete er. Frau Beck lag auf dem Boden und schlief tief. «Schon vorbei?», fragte sie enttäuscht. Seitdem hält sie den Rekord und kommt jeden Donnerstag wieder, rein wissenschaftlich natürlich."],
    ["En una universidad hay una sala que se traga todos los ruidos. Cuanto más silencio se hace, más se oye: el propio corazón, el estómago, las articulaciones. Casi nadie aguanta mucho tiempo ese silencio. Los estudiantes hacían apuestas. El récord era de cuarenta y siete minutos; entonces también el último pidió luz.", "Una tarde vino la señora Beck, madre de cuatro hijos, que trabajaba en la portería. Había oído que buscaban voluntarios. Después de una hora, un asistente preocupado golpeó la puerta. Ninguna respuesta. Después de dos horas abrió. La señora Beck estaba acostada en el piso, profundamente dormida. «¿Ya terminó?», preguntó decepcionada. Desde entonces tiene el récord y vuelve todos los jueves; por motivos puramente científicos, claro."],
    [ch("¿Qué se oye en esa sala?", ["El propio cuerpo", "Música suave", "La calle", "Nada de nada"], "«das eigene Herz, den Magen, die Gelenke»"),
     ch("¿Por qué Frau Beck lo disfruta tanto?", ["Tiene cuatro hijos y nunca hay silencio", "Es científica", "Quiere ganar plata", "Es sorda"], "«eine Mutter von vier Kindern»"),
     ch("¿Qué hacía cuando abrieron la puerta?", ["Dormía", "Lloraba", "Cantaba", "Leía"], "«schlief tief»"),
     tf("El récord anterior era de 47 minutos.", true, "«siebenundvierzig Minuten»"),
     tf("Ella pidió salir enseguida.", false, "«Schon vorbei?», fragte sie enttäuscht"),
     tf("El motivo que da es irónico.", true, "«rein wissenschaftlich natürlich»")]),
  "mut-b2": reading("Der Mann mit der Tuba", "Leer sobre una intervención poco común en el tren.", [], [], "Zwischen Fulda und Kassel",
    ["In einem vollen Zug beleidigten zwei Männer eine junge Frau. Alle schauten hin, aber niemand griff ein. Jeder wartete auf den anderen. Man soll helfen, ohne sich selbst zu gefährden, das hatte Max einmal gelernt. Er war weder groß noch stark, und er hatte Angst. Was er dabeihatte, war eine Tuba.", "Er nahm all seinen Mut zusammen, packte das Instrument aus und spielte. Der erste Ton war so laut, dass die beiden Männer verstummten. Immer wenn sie etwas sagen wollten, blies er weiter. Es braucht eben nur einen, der den Anfang macht: Eine alte Dame begann zu klatschen, dann der halbe Wagen. In Kassel stiegen die Männer aus. Die junge Frau setzte sich neben Max. «Danke», sagte sie. «Aber das zweite Lied war wirklich schlecht.»"],
    ["En un tren lleno, dos hombres insultaban a una mujer joven. Todos miraban, pero nadie intervino. Cada uno esperaba al otro. Hay que ayudar sin ponerse uno mismo en peligro: eso lo había aprendido Max una vez. No era ni alto ni fuerte, y tenía miedo. Lo que llevaba encima era una tuba.", "Juntó todo su coraje, sacó el instrumento y tocó. La primera nota fue tan fuerte que los dos hombres se callaron. Cada vez que querían decir algo, él seguía soplando. Es que hace falta solo uno que empiece: una señora mayor empezó a aplaudir, después medio vagón. En Kassel los hombres se bajaron. La mujer joven se sentó al lado de Max. «Gracias», dijo. «Pero la segunda canción fue realmente mala»."],
    [ch("¿Por qué nadie intervenía al principio?", ["Cada uno esperaba al otro", "Nadie se dio cuenta", "El tren estaba vacío", "Estaba prohibido"], "«Jeder wartete auf den anderen»"),
     ch("¿Qué hizo Max?", ["Tocó la tuba", "Llamó a la policía", "Se peleó", "Cambió de vagón"], "«packte das Instrument aus und spielte»"),
     ch("¿Qué efecto tuvo?", ["Otros pasajeros se sumaron", "Lo echaron del tren", "Nadie reaccionó", "La mujer se enojó"], "«dann der halbe Wagen»"),
     tf("Max no sentía miedo.", false, "«er hatte Angst»"),
     tf("Los hombres se bajaron en Kassel.", true, "«In Kassel stiegen die Männer aus»"),
     tf("A la mujer le gustó todo el repertorio.", false, "«das zweite Lied war wirklich schlecht»")]),
};

const P: Record<string, Lesson> = {
  "aberglaube-b2": practice("supersticiones", "Repasar creencias y pruebas con situaciones nuevas.", [
    pcz("Seine Entscheidung beruht ___ falschen Zahlen.", "Su decisión se basa en cifras falsas.", ["auf", "an", "von", "in"], "auf", "«beruhen auf»."),
    pcz("Achte bitte ___ die Stufe!", "¡Cuidado con el escalón!", ["auf", "an", "für", "über"], "auf", "«achten auf»."),
    pcz("Er hat ___ die ganze Nacht gearbeitet.", "Supuestamente trabajó toda la noche.", ["angeblich", "vergeblich", "erheblich", "alltäglich"], "angeblich", "Toma distancia de lo dicho."),
    qz("«Freitag, der dreizehnte, soll Unglück bringen.» ¿Qué expresa «soll»?", ["Que es lo que se dice", "Una obligación", "Un deseo", "Una certeza"], "Que es lo que se dice", "«sollen» de rumor o creencia ajena."),
    { kind: "build", es: "Quien cree en eso se fija más en las pruebas a favor", answer: "Wer daran glaubt, achtet stärker auf Beweise dafür", extra: ["an", "darauf", "stark"] },
    { kind: "write", es: "Decí que los pedazos rotos supuestamente traen suerte.", references: ["Scherben bringen angeblich Glück", "Scherben sollen Glück bringen"] },
    { kind: "dictation", de: "In vielen Hochhäusern fehlt der dreizehnte Stock", es: "En muchos rascacielos falta el piso trece" },
    { kind: "speak", de: "Ich bin nicht abergläubisch, aber sicher ist sicher", es: "No soy supersticioso, pero por las dudas" },
  ], "En el hotel", "Una huésped y un recepcionista", [
    ["f", "Frau Beck", "Mein Zimmer hat die Nummer dreizehn. Haben Sie noch ein anderes?", "Mi habitación tiene el número trece. ¿Tiene otra?"],
    ["m", "Herr Roth", "Leider nur die Nummer vierzehn. Im selben Stock.", "Lamentablemente, solo la catorce. En el mismo piso."],
    ["f", "Frau Beck", "Wunderbar, die nehme ich.", "Maravilloso, me quedo con esa."],
    ["m", "Herr Roth", "Ich tausche dann schnell das Schild an Ihrer Tür aus.", "Entonces cambio rápido el cartel de su puerta."],
  ], [
    ch("¿Qué quiere evitar la huésped?", ["El número trece", "El ruido", "El primer piso", "El precio alto"], "«Mein Zimmer hat die Nummer dreizehn»"),
    ch("¿Qué solución encuentra el recepcionista?", ["Cambiar el cartel de la misma habitación", "Darle otra habitación", "Mandarla a otro hotel", "Hacerle un descuento"], "«Ich tausche … das Schild an Ihrer Tür aus»"),
    tf("La huésped en realidad va a dormir en otra habitación.", false, "Solo cambia el número de la puerta."),
  ]),
  "namen-b2": practice("nombres", "Repasar nombres y apellidos con situaciones nuevas.", [
    pcz("Die Straße ist ___ einer Dichterin benannt.", "La calle lleva el nombre de una poeta.", ["nach", "von", "für", "aus"], "nach", "«benannt nach»."),
    pcz("Den Vorschlag ___ der Rat gestern ab.", "El consejo rechazó ayer la propuesta.", ["lehnte", "legte", "lehrte", "leitete"], "lehnte", "«ablehnen»."),
    pcz("Ich habe seinen ___ leider vergessen.", "Lamentablemente me olvidé de su nombre.", ["Namen", "Name", "Namens", "Nahmen"], "Namen", "Declinación débil."),
    qz("¿Qué significa «den Namen annehmen» al casarse?", ["Adoptar el apellido del otro", "Conservar el propio", "Aceptar un regalo", "Firmar con apodo"], "Adoptar el apellido del otro", "«annehmen» = adoptar, aceptar."),
    { kind: "build", es: "Al casarse conservó su apellido", answer: "Bei der Hochzeit behielt sie ihren Namen", extra: ["ihrer", "Name", "erhielt"] },
    { kind: "write", es: "Pedile a alguien, de usted, que deletree su apellido.", references: ["Könnten Sie Ihren Namen bitte buchstabieren", "Können Sie Ihren Namen bitte buchstabieren"] },
    { kind: "dictation", de: "Ich wurde nach meinem Großvater benannt", es: "Me pusieron el nombre de mi abuelo" },
    { kind: "speak", de: "An den Namen gewöhnt man sich, an die Witze nicht", es: "Al nombre uno se acostumbra; a los chistes, no" },
  ], "Reserva por teléfono", "Un cliente y una empleada", [
    ["m", "Herr Kurz", "Ich möchte einen Tisch reservieren, auf den Namen Kurz.", "Quisiera reservar una mesa, a nombre de Kurz."],
    ["f", "Lea", "Gern, aber wie ist denn der ganze Name?", "Con gusto, pero ¿cuál es el nombre completo?"],
    ["m", "Herr Kurz", "Das ist der ganze Name. Kurz, wie kurz.", "Es el nombre completo. Kurz, como corto."],
    ["f", "Lea", "Verstehe. Könnten Sie ihn bitte lang buchstabieren?", "Entiendo. ¿Lo podría deletrear largo, por favor?"],
  ], [
    ch("¿Qué malentendido hay?", ["Ella cree que él abrevió el nombre", "Él marcó mal", "No hay mesas", "Él habla otro idioma"], "«wie ist denn der ganze Name?»"),
    ch("¿Qué significa el apellido del cliente?", ["Corto", "Largo", "Curso", "Cura"], "«Kurz, wie kurz»"),
    tf("El malentendido queda resuelto.", false, "Ella pide que lo deletree «lang»."),
  ]),
  "stille-b2": practice("ruido y silencio", "Repasar la calma con situaciones nuevas.", [
    pcz("Je älter er wird, ___ weniger sagt er.", "Cuanto más viejo se pone, menos dice.", ["desto", "als", "wie", "sodass"], "desto", "«je …, desto …»."),
    pcz("Ich halte diese Hitze nicht mehr ___.", "No aguanto más este calor.", ["aus", "auf", "ab", "an"], "aus", "«aushalten»."),
    pcz("Im Saal ___ gute Stimmung.", "En la sala reinaba buen ambiente.", ["herrschte", "herrschten", "beherrschte", "regierten"], "herrschte", "«herrschen» con estados y ambientes."),
    qz("Dos personas no saben qué decirse en el ascensor. ¿Qué hay?", ["Ein peinliches Schweigen", "Eine herrliche Ruhe", "Dauerhafter Lärm", "Eine laute Stille"], "Ein peinliches Schweigen", "«Schweigen»: nadie habla."),
    { kind: "build", es: "Entre nosotros reinaba un silencio incómodo", answer: "Zwischen uns herrschte peinliches Schweigen", extra: ["peinlicher", "wir", "Stille"] },
    { kind: "write", es: "Decí que casi nadie aguanta mucho tiempo el silencio.", references: ["Kaum jemand hält Stille länger aus", "Kaum jemand hält Stille lange aus"] },
    { kind: "dictation", de: "Rücksicht zu nehmen kostet nichts", es: "Ser considerado no cuesta nada" },
    { kind: "speak", de: "Dauerhafter Lärm macht nachweislich krank", es: "El ruido constante enferma, está comprobado" },
  ], "El vagón silencioso", "Dos pasajeros en un tren", [
    ["f", "Frau Aydin", "Entschuldigung, das ist der Ruhebereich. Hier telefoniert man nicht.", "Disculpe, este es el sector de silencio. Acá no se habla por teléfono."],
    ["m", "Herr Neumann", "Rücksicht zu nehmen kostet nichts, da haben Sie recht.", "Ser considerado no cuesta nada, en eso tiene razón."],
    ["f", "Frau Aydin", "Danke für Ihr Verständnis.", "Gracias por su comprensión."],
    ["m", "Herr Neumann", "Mama? Ich muss auflegen, die Dame neben mir redet so laut!", "¿Mamá? Tengo que cortar, ¡la señora de al lado habla tan fuerte!"],
  ], [
    ch("¿Qué le reprocha Frau Aydin?", ["Que habla por teléfono", "Que come", "Que ocupa su asiento", "Que ronca"], "«Hier telefoniert man nicht»"),
    ch("¿A quién le echa la culpa Herr Neumann?", ["A Frau Aydin", "A su mamá", "Al inspector", "A sí mismo"], "«die Dame neben mir redet so laut!»"),
    tf("Herr Neumann se da por aludido de verdad.", false, "Termina culpando a la otra."),
  ]),
  "mut-b2": practice("el coraje", "Repasar intervenir y arrepentirse con situaciones nuevas.", [
    pcz("Er ging, ___ sich zu verabschieden.", "Se fue sin despedirse.", ["ohne", "um", "statt", "damit"], "ohne", "«ohne … zu»."),
    pcz("Du hättest mich anrufen ___.", "Me tendrías que haber llamado.", ["sollen", "gesollt", "solltest", "sollte"], "sollen", "Doble infinitivo."),
    pcz("Die Polizei musste ___.", "La policía tuvo que intervenir.", ["eingreifen", "eingegriffen", "eingreift", "begreift"], "eingreifen", "Infinitivo con modal."),
    qz("Ves una pelea en la calle. ¿Qué recomienda un taller de coraje civil?", ["Den Notruf wählen und andere ansprechen", "Allein dazwischengehen", "Wegschauen und gehen", "Ein Video ins Netz stellen"], "Den Notruf wählen und andere ansprechen", "Ayudar sin ponerse en peligro."),
    { kind: "build", es: "Hace falta solo uno que empiece", answer: "Es braucht nur einen, der den Anfang macht", extra: ["dem", "machen", "keinen"] },
    { kind: "write", es: "Decí que juntaste todo tu coraje.", references: ["Ich habe all meinen Mut zusammengenommen", "Ich nahm all meinen Mut zusammen"] },
    { kind: "dictation", de: "Man soll helfen, ohne sich selbst zu gefährden", es: "Hay que ayudar sin ponerse uno mismo en peligro" },
    { kind: "speak", de: "Mut bedeutet nicht, keine Angst zu haben", es: "Tener coraje no significa no tener miedo" },
  ], "La araña", "Una pareja en el baño", [
    ["m", "Tom", "Eva! In der Dusche sitzt eine riesige Spinne!", "¡Eva! ¡En la ducha hay una araña enorme!"],
    ["f", "Eva", "Mut bedeutet nicht, keine Angst zu haben. Das sagst du doch immer.", "Tener coraje no significa no tener miedo. Eso decís siempre."],
    ["m", "Tom", "Ich habe all meinen Mut zusammengenommen. Es hat gereicht, um dich zu rufen.", "Junté todo mi coraje. Alcanzó para llamarte."],
    ["f", "Eva", "Immerhin. Dann geh zur Seite.", "Algo es algo. Entonces correte."],
  ], [
    ch("¿Para qué le alcanzó el coraje a Tom?", ["Para llamar a Eva", "Para matar la araña", "Para sacarla afuera", "Para ducharse"], "«um dich zu rufen»"),
    ch("¿Quién se va a ocupar de la araña?", ["Eva", "Tom", "Un vecino", "Nadie"], "«Dann geh zur Seite»"),
    tf("Eva usa una frase de Tom contra él.", true, "«Das sagst du doch immer»"),
  ]),
};

const L: Record<string, Lesson> = {
  "aberglaube-b2": listening("una entrevista sobre supersticiones", "Seguir una entrevista larga con una investigadora.", "En la radio", "Un periodista y una psicóloga", [
    ["m", "Herr Said", "Frau Lenz, warum klopfen kluge Menschen auf Holz?", "Señora Lenz, ¿por qué la gente inteligente toca madera?"],
    ["f", "Frau Lenz", "Weil Rituale uns das Gefühl von Kontrolle geben. Vor allem, wenn wir keine haben.", "Porque los rituales nos dan sensación de control. Sobre todo cuando no lo tenemos."],
    ["m", "Herr Said", "Und das hilft tatsächlich?", "¿Y eso ayuda de verdad?"],
    ["f", "Frau Lenz", "Manchmal schon. Wer sich sicherer fühlt, macht weniger Fehler.", "A veces sí. Quien se siente más seguro comete menos errores."],
    ["m", "Herr Said", "Dann wäre Aberglaube also nützlich?", "¿Entonces la superstición sería útil?"],
    ["f", "Frau Lenz", "Solange er nichts ersetzt. Ein Glücksbringer ist kein Medikament.", "Mientras no reemplace nada. Un amuleto no es un medicamento."],
    ["m", "Herr Said", "Warum lässt er sich so schwer widerlegen?", "¿Por qué es tan difícil de refutar?"],
    ["f", "Frau Lenz", "Wer daran glaubt, achtet stärker auf Beweise dafür. Den Rest vergisst man.", "Quien cree en eso se fija más en las pruebas a favor. El resto se olvida."],
    ["m", "Herr Said", "Hand aufs Herz: Haben Sie selbst ein Ritual?", "Con la mano en el corazón: ¿usted tiene algún ritual?"],
    ["f", "Frau Lenz", "Ich als Wissenschaftlerin? Nein.", "¿Yo, como científica? No."],
    ["m", "Herr Said", "Und was halten Sie da die ganze Zeit in der Hand?", "¿Y qué tiene todo el tiempo ahí en la mano?"],
    ["f", "Frau Lenz", "Einen Stein. Den habe ich seit dem Abitur. Reiner Zufall.", "Una piedra. La tengo desde que terminé el secundario. Pura casualidad."],
  ], [
    ch("¿Cuándo ayudan los rituales, según ella?", ["Cuando dan seguridad", "Siempre", "Nunca", "Solo en el deporte"], "«Wer sich sicherer fühlt, macht weniger Fehler»"),
    ch("¿Qué límite pone?", ["Que no reemplacen un tratamiento", "Que no cuesten plata", "Que sean secretos", "Que no se repitan"], "«Ein Glücksbringer ist kein Medikament»"),
    ch("¿Por qué cuesta refutar una superstición?", ["Se recuerdan solo los casos a favor", "Nadie la estudia", "Es siempre verdadera", "Está prohibido"], "«Den Rest vergisst man»"),
    ch("¿Qué tiene en la mano?", ["Una piedra", "Una moneda", "Una llave", "Un micrófono"], "«Einen Stein»"),
    tf("La entrevistada resulta tener también un ritual.", true, "«Den habe ich seit dem Abitur»"),
    tf("Recomienda los amuletos en lugar de los remedios.", false, "«Solange er nichts ersetzt»"),
  ]),
  "namen-b2": listening("un trámite por el apellido", "Seguir una conversación larga en el registro civil.", "En el registro civil", "Una empleada y un hombre que quiere cambiarse el apellido", [
    ["f", "Frau Aydin", "Sie möchten also Ihren Namen ändern lassen, Herr …?", "¿Así que quiere cambiarse el apellido, señor…?"],
    ["m", "Jan", "Geheimrat. Jan Geheimrat.", "Geheimrat. Jan Geheimrat."],
    ["f", "Frau Aydin", "Und was stört Sie daran?", "¿Y qué le molesta?"],
    ["m", "Jan", "Am Telefon legen die Leute auf. Sie halten es für einen Scherz.", "Por teléfono, la gente corta. Creen que es una broma."],
    ["f", "Frau Aydin", "Ein schwieriger Name allein genügt nicht. Sie müssen wichtige Gründe nachweisen.", "Un apellido difícil no alcanza. Tiene que acreditar motivos importantes."],
    ["m", "Jan", "An den Namen gewöhnt man sich, an die Witze nicht. Reicht das?", "Al apellido uno se acostumbra; a los chistes, no. ¿Alcanza?"],
    ["f", "Frau Aydin", "Schriftlich, mit Beispielen, vielleicht. Wie wollen Sie denn heißen?", "Por escrito, con ejemplos, quizás. ¿Y cómo se quiere llamar?"],
    ["m", "Jan", "Wie meine Frau. Bei der Hochzeit behielt sie ihren Namen, und ich leider meinen.", "Como mi mujer. Al casarse conservó su apellido y yo, lamentablemente, el mío."],
    ["f", "Frau Aydin", "Das ist viel einfacher! Dafür brauchen Sie nur eine Erklärung.", "¡Eso es mucho más fácil! Para eso necesita solo una declaración."],
    ["m", "Jan", "Wirklich? Dann machen wir das sofort.", "¿De verdad? Entonces lo hacemos ya."],
    ["f", "Frau Aydin", "Könnten Sie den Namen Ihrer Frau bitte buchstabieren?", "¿Podría deletrear el apellido de su mujer, por favor?"],
    ["m", "Jan", "Selbstverständlich. K, A, I, S, E, R, Kaiser.", "Por supuesto. K, A, I, S, E, R: Kaiser."],
  ], [
    ch("¿Qué problema tiene Jan por teléfono?", ["Creen que es una broma", "No lo escuchan", "Lo confunden con otro", "Habla muy bajo"], "«Sie halten es für einen Scherz»"),
    ch("¿Qué hace falta para un cambio de apellido común?", ["Motivos importantes", "Mucho dinero", "Un abogado", "Nada"], "«Sie müssen wichtige Gründe nachweisen»"),
    ch("¿Cuál es la solución más simple?", ["Tomar el apellido de su mujer", "Mudarse", "Usar un apodo", "Hacer un juicio"], "«Dafür brauchen Sie nur eine Erklärung»"),
    ch("¿Por qué es gracioso el final?", ["El nuevo apellido significa «emperador»", "Se olvida del nombre", "No sabe deletrear", "Su mujer es la empleada"], "«Kaiser» = emperador."),
    tf("Su mujer adoptó el apellido de él.", false, "«behielt sie ihren Namen»"),
    tf("La empleada le pide motivos por escrito.", true, "«Schriftlich, mit Beispielen»"),
  ]),
  "stille-b2": listening("vecinos y ruido", "Seguir una mediación larga entre vecinos.", "En una oficina de mediación", "Una mediadora y un vecino", [
    ["f", "Frau Beck", "Herr Roth, Sie haben sich über Ihre Nachbarn beschwert. Was genau stört Sie?", "Señor Roth, usted se quejó de sus vecinos. ¿Qué le molesta exactamente?"],
    ["m", "Herr Roth", "Alles. Sie lachen, sie kochen, sie laufen über den Boden.", "Todo. Se ríen, cocinan, caminan por el piso."],
    ["f", "Frau Beck", "Das klingt nach einem ganz normalen Leben.", "Suena a una vida de lo más normal."],
    ["m", "Herr Roth", "Dauerhafter Lärm macht nachweislich krank!", "¡El ruido constante enferma, está comprobado!"],
    ["f", "Frau Beck", "Das stimmt. Wir haben bei Ihnen gemessen. Es war leiser als in einer Bibliothek.", "Es verdad. Medimos en su casa. Había menos ruido que en una biblioteca."],
    ["m", "Herr Roth", "Je leiser es wird, desto mehr hört man.", "Cuanto más silencio se hace, más se oye."],
    ["f", "Frau Beck", "Seit wann stört es Sie so sehr?", "¿Desde cuándo le molesta tanto?"],
    ["m", "Herr Roth", "Seit dem Frühjahr. Seit meine Frau gestorben ist.", "Desde la primavera. Desde que murió mi mujer."],
    ["f", "Frau Beck", "Das tut mir sehr leid. Vielleicht ist es gar nicht der Lärm der anderen.", "Lo siento mucho. Quizás no sea el ruido de los otros."],
    ["m", "Herr Roth", "Sie meinen, es ist die Stille bei mir.", "Quiere decir que es el silencio de mi casa."],
    ["f", "Frau Beck", "Ihre Nachbarn haben mir etwas für Sie mitgegeben. Eine Einladung zum Essen.", "Sus vecinos me dieron algo para usted. Una invitación a comer."],
    ["m", "Herr Roth", "Zum Essen? Dann höre ich wenigstens, worüber sie immer lachen.", "¿A comer? Entonces por lo menos oigo de qué se ríen siempre."],
  ], [
    ch("¿Qué dio la medición de ruido?", ["Menos ruido que en una biblioteca", "Demasiado ruido", "Un error", "Ruido solo de noche"], "«leiser als in einer Bibliothek»"),
    ch("¿Qué cambió en la vida de Herr Roth?", ["Murió su mujer", "Se jubiló", "Se mudó", "Perdió el oído"], "«Seit meine Frau gestorben ist»"),
    ch("¿Cuál es el problema de fondo?", ["La soledad en su casa", "Las paredes finas", "La cocina de los vecinos", "Una pelea vieja"], "«es ist die Stille bei mir»"),
    ch("¿Qué proponen los vecinos?", ["Invitarlo a comer", "Mudarse", "Hacer menos ruido", "Demandarlo"], "«Eine Einladung zum Essen»"),
    tf("Los vecinos hacen fiestas todas las noches.", false, "«Sie lachen, sie kochen, sie laufen über den Boden»"),
    tf("Herr Roth parece aceptar la invitación.", true, "«Dann höre ich wenigstens, worüber sie immer lachen»"),
  ]),
  "mut-b2": listening("un taller de coraje civil", "Seguir una clase larga sobre cómo intervenir.", "En un taller", "Un instructor y una participante", [
    ["m", "Herr Neumann", "Stellen Sie sich vor: Ein Mann schreit im Bus eine Frau an. Was tun Sie?", "Imagínese: un hombre le grita a una mujer en el colectivo. ¿Qué hace?"],
    ["f", "Anna", "Ich gehe hin und sage ihm die Meinung!", "¡Voy y le digo lo que pienso!"],
    ["m", "Herr Neumann", "Sehr mutig. Aber man soll helfen, ohne sich selbst zu gefährden.", "Muy valiente. Pero hay que ayudar sin ponerse uno mismo en peligro."],
    ["f", "Anna", "Also soll ich gar nichts tun?", "¿Entonces no tengo que hacer nada?"],
    ["m", "Herr Neumann", "Doch. Sprechen Sie zuerst die Frau an, nicht den Täter.", "Sí. Primero háblele a la mujer, no al agresor."],
    ["f", "Anna", "Und was sage ich?", "¿Y qué le digo?"],
    ["m", "Herr Neumann", "Irgendetwas. «Hallo, lange nicht gesehen! Setzt du dich zu mir?»", "Cualquier cosa. «¡Hola, tanto tiempo! ¿Te sentás conmigo?»"],
    ["f", "Anna", "Das ist genial. Und wenn alle anderen nur zuschauen?", "Es genial. ¿Y si todos los demás solo miran?"],
    ["m", "Herr Neumann", "Dann sprechen Sie jemanden direkt an. «Sie in der blauen Jacke, rufen Sie bitte die Polizei!»", "Entonces háblele a alguien directamente. «Usted, el de la campera azul, ¡llame a la policía, por favor!»"],
    ["f", "Anna", "Warum so genau?", "¿Por qué tan preciso?"],
    ["m", "Herr Neumann", "Weil sich sonst niemand zuständig fühlt. Es braucht nur einen, der den Anfang macht.", "Porque si no, nadie se siente responsable. Hace falta solo uno que empiece."],
    ["f", "Anna", "Gut. Sie im grauen Pullover, öffnen Sie bitte das Fenster. Hier erstickt man ja!", "Bien. Usted, el del pulóver gris, abra la ventana, por favor. ¡Acá uno se asfixia!"],
  ], [
    ch("¿A quién hay que hablarle primero?", ["A la víctima", "Al agresor", "Al chofer", "A nadie"], "«Sprechen Sie zuerst die Frau an»"),
    ch("¿Qué truco recomienda?", ["Fingir que se conocen", "Gritar más fuerte", "Filmar", "Bajarse del colectivo"], "«Hallo, lange nicht gesehen!»"),
    ch("¿Por qué hay que señalar a una persona concreta?", ["Porque si no, nadie se siente responsable", "Porque es más educado", "Porque lo exige la ley", "Porque así no hay ruido"], "«Weil sich sonst niemand zuständig fühlt»"),
    ch("¿Cómo aplica Anna lo aprendido?", ["Pide que abran la ventana", "Llama a la policía", "Se va", "Le grita al instructor"], "«Sie im grauen Pullover, öffnen Sie bitte das Fenster»"),
    tf("El instructor aconseja enfrentar al agresor.", false, "«nicht den Täter»"),
    tf("Aconseja no hacer nada para no arriesgarse.", false, "«Also soll ich gar nichts tun?» – «Doch»"),
  ]),
};

const T: Record<string, Lesson> = {
  "aberglaube-b2": thema("palabras de la suerte", "🧿", "Sumar palabras sobre creencias.", ["Estas palabras aparecen cuando se habla de suerte."], ["Creencias."], [
    w("der Glücksbringer", "el amuleto", "🧿", "Der Glücksbringer hing schon am Auto meines Vaters.", "El amuleto ya colgaba en el auto de mi padre."),
    w("das Hufeisen", "la herradura", "🐴", "Das Hufeisen fiel ihm ausgerechnet auf den Fuß.", "La herradura se le cayó justamente en el pie."),
    w("das Horoskop", "el horóscopo", "♊", "Das Horoskop passt erstaunlicherweise immer.", "El horóscopo, asombrosamente, siempre acierta."),
  ], [
    cz("Das ___ fiel ihm ausgerechnet auf den Fuß.", "La herradura se le cayó justamente en el pie.", ["Hufeisen", "Eis", "Bügeleisen", "Steak"], "Hufeisen", "«Huf» (pezuña) + «Eisen» (hierro)."),
    cz("Das ___ passt erstaunlicherweise immer.", "El horóscopo, asombrosamente, siempre acierta.", ["Horoskop", "Mikroskop", "Teleskop", "Stethoskop"], "Horoskop", "Lo que dicen los astros."),
    { kind: "build", es: "El amuleto ya colgaba en el auto de mi padre", answer: "Der Glücksbringer hing schon am Auto meines Vaters", extra: ["hängte", "mein", "Vater"] },
    { kind: "write", es: "Decí que el horóscopo, asombrosamente, siempre acierta.", references: ["Das Horoskop passt erstaunlicherweise immer", "Erstaunlicherweise passt das Horoskop immer"] },
    { kind: "dictation", de: "Das Hufeisen fiel ihm ausgerechnet auf den Fuß", es: "La herradura se le cayó justamente en el pie" },
  ], "Mi signo", "Dos amigos con el diario", [
    ["f", "Mia", "Mein Horoskop sagt: Heute treffen Sie einen besonderen Menschen.", "Mi horóscopo dice: hoy se encuentra con una persona especial."],
    ["m", "Tim", "Danke, das ist nett von dir.", "Gracias, qué amable."],
    ["f", "Mia", "Der Tag ist noch lang, Tim.", "El día es largo todavía, Tim."],
    ["m", "Tim", "In meinem steht: Freunde werden Sie enttäuschen.", "En el mío dice: los amigos lo van a decepcionar."],
  ], [
    ch("¿Qué cree Tim al principio?", ["Que la persona especial es él", "Que Mia miente", "Que el diario es viejo", "Que va a llover"], "«Danke, das ist nett von dir»"),
    ch("¿Qué insinúa Mia?", ["Que todavía espera a otra persona", "Que Tim es especial", "Que no cree en horóscopos", "Que tiene sueño"], "«Der Tag ist noch lang, Tim»"),
    tf("El horóscopo de Tim parece cumplirse.", true, "«Freunde werden Sie enttäuschen»"),
  ]),
  "namen-b2": thema("palabras de nombres", "🪪", "Sumar palabras sobre cómo nos llaman.", ["Estas palabras aparecen cuando se habla de nombres."], ["Nombres."], [
    w("der Spitzname", "el apodo", "😜", "Der Spitzname blieb ihm bis ins Alter.", "El apodo le quedó hasta la vejez."),
    w("der Doppelname", "el apellido compuesto", "➕", "Der Doppelname passt auf kein Formular.", "El apellido compuesto no entra en ningún formulario."),
    w("der Kosename", "el nombre cariñoso", "🥰", "Der Kosename war ihm vor den Kollegen peinlich.", "El nombre cariñoso le daba vergüenza delante de los colegas."),
  ], [
    cz("Der ___ passt auf kein Formular.", "El apellido compuesto no entra en ningún formulario.", ["Doppelname", "Doppelpunkt", "Vorname", "Feiertag"], "Doppelname", "Dos apellidos con guion."),
    cz("Der ___ blieb ihm bis ins Alter.", "El apodo le quedó hasta la vejez.", ["Spitzname", "Nachname", "Spitzensport", "Bleistift"], "Spitzname", "Lo ponen los amigos."),
    { kind: "build", es: "El nombre cariñoso le daba vergüenza delante de los colegas", answer: "Der Kosename war ihm vor den Kollegen peinlich", extra: ["ihn", "die", "waren"] },
    { kind: "write", es: "Decí que el apodo le quedó hasta la vejez.", references: ["Der Spitzname blieb ihm bis ins Alter", "Der Spitzname blieb ihm bis ins hohe Alter"] },
    { kind: "dictation", de: "Der Doppelname passt auf kein Formular", es: "El apellido compuesto no entra en ningún formulario" },
  ], "Osito en la oficina", "Un empleado y su jefa", [
    ["f", "Frau Roth", "Ihre Frau hat angerufen. Sie fragte nach «Bärchen».", "Llamó su mujer. Preguntó por «Osito»."],
    ["m", "Herr Neumann", "Oh nein. Der Kosename ist mir furchtbar peinlich.", "Ay, no. El nombre cariñoso me da una vergüenza terrible."],
    ["f", "Frau Roth", "Keine Sorge, das bleibt unter uns.", "No se preocupe, queda entre nosotros."],
    ["m", "Herr Neumann", "Und warum steht es dann schon an meiner Tür?", "¿Y entonces por qué ya está escrito en mi puerta?"],
  ], [
    ch("¿Cómo lo llama su mujer?", ["Osito", "Ratoncito", "Tesoro", "Por el apellido"], "«Sie fragte nach «Bärchen»»"),
    ch("¿Qué descubre Herr Neumann?", ["Que ya lo sabe toda la oficina", "Que su mujer está enojada", "Que lo despidieron", "Que cambiaron la cerradura"], "«warum steht es dann schon an meiner Tür?»"),
    tf("La jefa guardó el secreto.", false, "Está escrito en la puerta."),
  ]),
  "stille-b2": thema("palabras del ruido", "🔉", "Sumar palabras sobre el ruido y la calma.", ["Estas palabras aparecen en quejas y reglamentos."], ["Ruido."], [
    w("der Lärmpegel", "el nivel de ruido", "📈", "Der Lärmpegel überschreitet jeden erlaubten Wert.", "El nivel de ruido supera todos los valores permitidos."),
    w("der Gehörschutz", "la protección auditiva", "🎧", "Der Gehörschutz ist auf der Baustelle Pflicht.", "La protección auditiva es obligatoria en la obra."),
    w("die Ruhezone", "la zona de silencio", "🤫", "Die Ruhezone liegt direkt neben dem Kinderabteil.", "La zona de silencio está justo al lado del compartimento para chicos."),
  ], [
    cz("Der ___ ist auf der Baustelle Pflicht.", "La protección auditiva es obligatoria en la obra.", ["Gehörschutz", "Umweltschutz", "Gehorsam", "Datenschutz"], "Gehörschutz", "Protege los oídos."),
    cz("Der ___ überschreitet jeden erlaubten Wert.", "El nivel de ruido supera todos los valores permitidos.", ["Lärmpegel", "Spiegel", "Blutdruck", "Riegel"], "Lärmpegel", "«Pegel» = nivel."),
    { kind: "build", es: "La zona de silencio está justo al lado del compartimento para chicos", answer: "Die Ruhezone liegt direkt neben dem Kinderabteil", extra: ["das", "legt", "der"] },
    { kind: "write", es: "Decí que la protección auditiva es obligatoria en la obra.", references: ["Der Gehörschutz ist auf der Baustelle Pflicht", "Auf der Baustelle ist der Gehörschutz Pflicht"] },
    { kind: "dictation", de: "Der Lärmpegel überschreitet jeden erlaubten Wert", es: "El nivel de ruido supera todos los valores permitidos" },
  ], "El regalo de Navidad", "Un matrimonio con hijos", [
    ["f", "Eva", "Wer hat den Kindern ein Schlagzeug geschenkt?", "¿Quién les regaló una batería a los chicos?"],
    ["m", "Max", "Mein Bruder. Der Lärmpegel überschreitet jeden erlaubten Wert.", "Mi hermano. El nivel de ruido supera todos los valores permitidos."],
    ["f", "Eva", "Er wollte sich bestimmt rächen.", "Seguro que se quería vengar."],
    ["m", "Max", "Wofür denn? Ach ja, die Trompete für seine Tochter.", "¿Por qué? Ah, claro, la trompeta para su hija."],
  ], [
    ch("¿Qué recibieron los chicos?", ["Una batería", "Una trompeta", "Un piano", "Un perro"], "«ein Schlagzeug»"),
    ch("¿Por qué se vengaría el hermano?", ["Ellos le regalaron una trompeta a su hija", "No lo invitaron", "Le debían plata", "Perdió una apuesta"], "«die Trompete für seine Tochter»"),
    tf("Max recuerda enseguida su propia culpa.", false, "«Wofür denn? Ach ja, …»"),
  ]),
  "mut-b2": thema("palabras del coraje", "🛡️", "Sumar palabras sobre valor y miedo.", ["Estas palabras aparecen cuando hay que decidirse."], ["Coraje."], [
    w("die Mutprobe", "la prueba de valor", "🪜", "Die Mutprobe endete in der Notaufnahme.", "La prueba de valor terminó en la guardia."),
    w("der Feigling", "el cobarde", "🐔", "Der Feigling war am Ende der Klügste.", "El cobarde fue, al final, el más inteligente."),
    w("die Gewissensfrage", "la cuestión de conciencia", "⚖️", "Die Gewissensfrage lässt sich nicht delegieren.", "La cuestión de conciencia no se puede delegar."),
  ], [
    cz("Die ___ endete in der Notaufnahme.", "La prueba de valor terminó en la guardia.", ["Mutprobe", "Stichprobe", "Mütze", "Probezeit"], "Mutprobe", "«Mut» + «Probe»."),
    cz("Der ___ war am Ende der Klügste.", "El cobarde fue, al final, el más inteligente.", ["Feigling", "Frühling", "Lehrling", "Zwilling"], "Feigling", "El que no se anima."),
    { kind: "build", es: "La cuestión de conciencia no se puede delegar", answer: "Die Gewissensfrage lässt sich nicht delegieren", extra: ["lassen", "nichts", "kann"] },
    { kind: "write", es: "Decí que la prueba de valor terminó en la guardia.", references: ["Die Mutprobe endete in der Notaufnahme", "Die Mutprobe hat in der Notaufnahme geendet"] },
    { kind: "dictation", de: "Der Feigling war am Ende der Klügste", es: "El cobarde fue, al final, el más inteligente" },
  ], "El trampolín de diez metros", "Dos amigos en la pileta", [
    ["m", "Pablo", "Spring endlich! Oder bist du ein Feigling?", "¡Saltá de una vez! ¿O sos un cobarde?"],
    ["f", "Lea", "Ich denke nach. Im Becken ist kein Wasser.", "Estoy pensando. En la pileta no hay agua."],
    ["m", "Pablo", "Oh. Tatsächlich.", "Uy. Es verdad."],
    ["f", "Lea", "Der Feigling war am Ende der Klügste, Pablo.", "El cobarde fue, al final, el más inteligente, Pablo."],
  ], [
    ch("¿Por qué no salta Lea?", ["La pileta está vacía", "Tiene frío", "No sabe nadar", "Está prohibido"], "«Im Becken ist kein Wasser»"),
    ch("¿Cómo intentaba presionarla Pablo?", ["Llamándola cobarde", "Con un premio", "Empujándola", "Saltando primero"], "«Oder bist du ein Feigling?»"),
    tf("Pablo ya se había dado cuenta de que faltaba agua.", false, "«Oh. Tatsächlich»"),
  ]),
};

const F = {
  "aberglaube-b2": { prompt: "Escribí un artículo breve: ¿es dañina la superstición? Presentá un ejemplo de tu país, explicá por qué la gente cree en eso y da tu opinión.", focus: ["soll / angeblich … Glück bringen", "beruht auf …", "Rituale geben uns … / Wer daran glaubt, …"], minSentences: 7 },
  "namen-b2": { prompt: "Escribí sobre tu nombre: quién lo eligió, qué significa, qué reacciones provoca. Después opiná si uno debería poder cambiárselo libremente.", focus: ["Ich wurde nach … benannt", "… wecken Vorurteile", "den Namen behalten / annehmen / ändern lassen"], minSentences: 7 },
  "stille-b2": { prompt: "Escribí una carta de lector: tu barrio es demasiado ruidoso. Describí el problema, sus consecuencias, tené en cuenta la otra postura y proponé una solución.", focus: ["Dauerhafter Lärm macht … / nicht aushalten", "Je …, desto …", "Rücksicht nehmen / zur Ruhe kommen"], minSentences: 7 },
  "mut-b2": { prompt: "Contá una situación (real o inventada) en la que alguien necesitaba ayuda: qué pasó, cómo reaccionaron los demás, qué hiciste y qué tendrías que haber hecho.", focus: ["niemand griff ein / all meinen Mut zusammennehmen", "ohne sich selbst zu …", "Im Nachhinein hätte ich … sollen"], minSentences: 7 },
};

export const PACK_LEBEN_64: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
