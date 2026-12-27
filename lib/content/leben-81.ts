// C1: leer entre líneas, criticar con tacto, asumir errores, hacer pronósticos.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("zwischentoene-c1", "Leer entre líneas", "🕶️", "C1", "Entender ironía, indirectas y elogios que no lo son.", [
    lesson("c1-zt-subtext", "Lo que no se dice", "Detectar cuándo una frase amable significa otra cosa.", "🔎", [
      v("Das ist ja mal eine interessante Idee.", "Vaya, qué idea interesante.", "🤨", "Das ist ja mal eine interessante Idee. Dann nahm sie eine Kopfschmerztablette.", "Vaya, qué idea interesante. Después se tomó una pastilla para el dolor de cabeza.", "Según el tono, puede ser un elogio o una burla: «ja mal» marca la sorpresa."),
      v("Er war stets bemüht.", "Siempre puso empeño.", "📄", "Er war stets bemüht. Der Drucker brennt trotzdem.", "Siempre puso empeño. La impresora se está incendiando igual.", "En un certificado laboral alemán quiere decir que se esforzó, pero no lo logró."),
      v("Zwischen den Zeilen steht etwas ganz anderes.", "Entre líneas dice algo muy distinto.", "📖", "Zwischen den Zeilen steht etwas ganz anderes. Vor allem in Omas Postkarten.", "Entre líneas dice algo muy distinto. Sobre todo en las postales de la abuela."),
      v("Das lässt tief blicken.", "Eso dice mucho.", "👁️", "Er grüßt nur den Hund. Das lässt tief blicken.", "Solo saluda al perro. Eso dice mucho.", "Se usa cuando un detalle revela cómo es alguien, casi siempre con crítica."),
      v("Mit Verlaub, das ist Unsinn.", "Con todo respeto, eso es un disparate.", "🎩", "Mit Verlaub, das ist Unsinn. Sagte der Butler zum König.", "Con todo respeto, eso es un disparate. Le dijo el mayordomo al rey.", "«mit Verlaub» suena antiguo y educado, y suele anunciar algo poco educado."),
      v("Du hast mir gerade noch gefehlt!", "¡Justo vos me faltabas!", "🙄", "Du hast mir gerade noch gefehlt! Und bring deinen Bruder nicht mit.", "¡Justo vos me faltabas! Y no traigas a tu hermano.", "Es irónico: quiere decir que llega en el peor momento."),
    ], [
      cz("Er war stets ___.", "Siempre puso empeño.", ["bemüht", "bemühen", "bemühte", "bemühend"], "bemüht", "Participio usado como adjetivo."),
      cz("Zwischen den ___ steht etwas ganz anderes.", "Entre líneas dice algo muy distinto.", ["Zeilen", "Zeile", "Zeiten", "Zielen"], "Zeilen", "«zwischen» + dativo plural: den Zeilen."),
      cz("Das lässt ___ blicken.", "Eso dice mucho.", ["tief", "tiefe", "hoch", "weit"], "tief", "Expresión fija."),
      cz("Mit ___, das ist Unsinn.", "Con todo respeto, eso es un disparate.", ["Verlaub", "Urlaub", "Glauben", "Erlaubnis"], "Verlaub", "«Verlaub» solo existe en esta expresión."),
      { kind: "build", es: "Vaya, qué idea interesante", answer: "Das ist ja mal eine interessante Idee", extra: ["interessanter", "doch", "einen"] },
      { kind: "write", es: "Decí que entre líneas dice algo muy distinto.", references: ["Zwischen den Zeilen steht etwas ganz anderes", "Etwas ganz anderes steht zwischen den Zeilen"] },
      { kind: "dictation", de: "Du hast mir gerade noch gefehlt", es: "¡Justo vos me faltabas!" },
      { kind: "speak", de: "Mit Verlaub, das ist Unsinn", es: "Con todo respeto, eso es un disparate" },
    ], "El certificado", "Un hombre muestra su certificado de trabajo a una asesora", [
      ["m", "Herr Roth", "Hier steht: «Er war stets bemüht.» Das ist doch ein Lob!", "Acá dice: «Siempre puso empeño». ¡Es un elogio!"],
      ["f", "Frau Lenz", "Leider nein. Es heißt: Er hat es versucht, und es hat nie geklappt.", "Lamentablemente no. Quiere decir: lo intentó y nunca funcionó."],
      ["m", "Herr Roth", "Und hier: «Wegen seiner Geselligkeit war er bei den Kollegen beliebt.»", "Y acá: «Por su sociabilidad era querido entre los colegas»."],
      ["f", "Frau Lenz", "Das heißt: viel Kaffee, wenig Arbeit.", "Eso significa: mucho café, poco trabajo."],
      ["m", "Herr Roth", "Erstaunlich. Mein Chef kennt mich ja wirklich gut.", "Asombroso. Mi jefe sí que me conoce bien."],
    ], [
      ch("¿Qué significa en el certificado «stets bemüht»?", ["Que lo intentó sin éxito", "Que fue excelente", "Que faltaba mucho", "Que era puntual"], "«es hat nie geklappt»"),
      ch("¿Qué insinúa el jefe con lo de la sociabilidad?", ["Que charlaba más de lo que trabajaba", "Que organizaba fiestas", "Que era un buen líder", "Que hacía el café para todos"], "«viel Kaffee, wenig Arbeit»"),
      tf("Herr Roth se ofende con su jefe.", false, "«Mein Chef kennt mich ja wirklich gut»"),
    ], [
      "En alemán, buena parte de la ironía está en las partículas y en el tono. «Das ist interessant» es una opinión; «Das ist ja mal interessant» puede ser una burla. Fijate siempre qué pasa después de la frase.",
      "El certificado de trabajo tiene un código propio: por ley no puede decir nada abiertamente malo, así que lo malo se dice con elogios tibios. «Zur vollsten Zufriedenheit» es muy bueno; «war bemüht» es un aplazo.",
    ], []),
  ], "Sos un/a colega alemán/a del usuario, muy irónico/a. Tuteás (du). Decís cosas amables que significan otra cosa y le preguntás qué cree que quisiste decir. Si acierta, lo celebrás; si no, le explicás el doble sentido.", "Ach, du bist auch schon da? Wie schön. Es ist ja erst elf Uhr.", "Ah, ¿ya llegaste? Qué lindo. Si apenas son las once."),

  unit("diplomatie-c1", "Decirlo con tacto", "🕊️", "C1", "Criticar, interrumpir y disentir sin romper nada.", [
    lesson("c1-dp-takt", "Crítica con guantes", "Expresar desacuerdo en un registro formal y cuidado.", "🧤", [
      v("Dem kann ich nur eingeschränkt zustimmen.", "Con eso solo puedo coincidir en parte.", "⚖️", "Dem kann ich nur eingeschränkt zustimmen. Genauer gesagt: gar nicht.", "Con eso solo puedo coincidir en parte. Más exactamente: para nada.", "«zustimmen» + dativo; «dem» retoma lo que se dijo antes."),
      v("Da ist noch Luft nach oben.", "Ahí todavía hay margen para mejorar.", "🎈", "Da ist noch Luft nach oben. Sagte der Lehrer und meinte die Note.", "Ahí todavía hay margen para mejorar. Dijo el profesor, y se refería a la nota.", "Literal: «hay aire hacia arriba». Suave, pero es una crítica."),
      v("Ich will Ihnen nicht zu nahe treten.", "No quiero ofenderlo.", "👣", "Ich will Ihnen nicht zu nahe treten, aber Sie tragen eine Tischdecke.", "No quiero ofenderlo, pero lleva puesto un mantel.", "Literal: «pisarle demasiado cerca». Lo que ofende viene después del «aber»."),
      v("Dürfte ich hier kurz einhaken?", "¿Podría intervenir acá un momento?", "🪝", "Dürfte ich hier kurz einhaken? Der Raum brennt.", "¿Podría intervenir acá un momento? Se está incendiando la sala.", "«einhaken» = engancharse a lo que dice el otro para tomar la palabra."),
      v("Das würde ich so nicht unterschreiben.", "Yo eso no lo suscribiría así.", "🖊️", "Das würde ich so nicht unterschreiben. Und den Vertrag auch nicht.", "Yo eso no lo suscribiría así. Y el contrato tampoco."),
      v("Lassen Sie es mich anders formulieren.", "Permítame decirlo de otra manera.", "💬", "Lassen Sie es mich anders formulieren. Nein. In allen Sprachen: nein.", "Permítame decirlo de otra manera. No. En todos los idiomas: no."),
    ], [
      cz("___ kann ich nur eingeschränkt zustimmen.", "Con eso solo puedo coincidir en parte.", ["Dem", "Das", "Den", "Des"], "Dem", "«zustimmen» + dativo."),
      cz("Ich will ___ nicht zu nahe treten.", "No quiero ofenderlo.", ["Ihnen", "Sie", "Ihr", "Ihren"], "Ihnen", "«jemandem zu nahe treten»: dativo."),
      cz("___ ich hier kurz einhaken?", "¿Podría intervenir acá un momento?", ["Dürfte", "Müsste", "Sollte", "Hätte"], "Dürfte", "Konjunktiv II de «dürfen»: pedir permiso con cortesía."),
      cz("Da ist noch ___ nach oben.", "Ahí todavía hay margen para mejorar.", ["Luft", "Platz", "Himmel", "Wind"], "Luft", "Expresión fija."),
      { kind: "build", es: "Permítame decirlo de otra manera", answer: "Lassen Sie es mich anders formulieren", extra: ["mir", "andere", "formuliert"] },
      { kind: "write", es: "Decí que vos eso no lo suscribirías así.", references: ["Das würde ich so nicht unterschreiben", "So würde ich das nicht unterschreiben"] },
      { kind: "dictation", de: "Dem kann ich nur eingeschränkt zustimmen", es: "Con eso solo puedo coincidir en parte" },
      { kind: "speak", de: "Dürfte ich hier kurz einhaken", es: "¿Podría intervenir acá un momento?" },
    ], "El logo nuevo", "Un diseñador presenta su trabajo a una clienta", [
      ["m", "Herr Said", "Und das ist unser neues Logo. Was meinen Sie?", "Y este es nuestro nuevo logo. ¿Qué opina?"],
      ["f", "Frau Beck", "Ich will Ihnen nicht zu nahe treten. Ist das eine Kartoffel?", "No quiero ofenderlo. ¿Es una papa?"],
      ["m", "Herr Said", "Das ist ein Adler. Er steht für Freiheit.", "Es un águila. Representa la libertad."],
      ["f", "Frau Beck", "Dann ist da noch Luft nach oben. Zum Beispiel für Flügel.", "Entonces ahí todavía hay margen para mejorar. Para unas alas, por ejemplo."],
      ["m", "Herr Said", "Interessant. Die hatte mein Sohn auch vermisst.", "Interesante. A mi hijo también le habían faltado."],
    ], [
      ch("¿Qué tendría que ser el dibujo?", ["Un águila", "Una papa", "Un ángel", "Un avión"], "«Das ist ein Adler»"),
      ch("¿Qué le falta al logo, según Frau Beck?", ["Alas", "Color", "El nombre de la empresa", "Una papa"], "«Zum Beispiel für Flügel»"),
      tf("Herr Said es el único que vio la falla.", false, "«Die hatte mein Sohn auch vermisst»"),
    ], [
      "Para suavizar una crítica, el alemán formal usa tres recursos: el Konjunktiv II («Das würde ich so nicht…»), un límite («nur eingeschränkt») y una advertencia previa («Ich will Ihnen nicht zu nahe treten, aber…»).",
      "Ojo con la escala: «Da ist noch Luft nach oben» suena casi alegre, pero un alemán entiende perfectamente que el resultado no alcanza.",
    ], []),
  ], "Sos el/la director/a de una revista alemana. Tratás de usted. Le mostrás al usuario tu poema (malísimo) y le pedís una opinión sincera. Te ofendés un poco si es brusco y aceptás la crítica si la formula con tacto.", "Guten Tag! Ich habe ein Gedicht geschrieben. Bitte seien Sie ganz ehrlich, aber nett.", "¡Buen día! Escribí un poema. Por favor, sea totalmente sincero, pero amable."),

  unit("verantwortung-c1", "Fue culpa mía", "🫣", "C1", "Reconocer un error y hablar de lo que habría que haber hecho.", [
    lesson("c1-vw-fehler", "Tendría que haberlo sabido", "Usar los modales en pasado irreal para asumir errores.", "🧯", [
      v("Das hätte nicht passieren dürfen.", "Eso no tendría que haber pasado.", "💥", "Das hätte nicht passieren dürfen. Schon gar nicht zweimal.", "Eso no tendría que haber pasado. Y menos dos veces.", "«hätte» + infinitivo + modal en infinitivo: reproche o lamento sobre el pasado."),
      v("Ich hätte früher Bescheid sagen müssen.", "Tendría que haber avisado antes.", "📢", "Ich hätte früher Bescheid sagen müssen. Etwa vor der Hochzeit.", "Tendría que haber avisado antes. Por ejemplo, antes del casamiento."),
      v("Diesen Schuh muss ich mir anziehen.", "Me toca hacerme cargo.", "👞", "Diesen Schuh muss ich mir anziehen. Er passt leider genau.", "Me toca hacerme cargo. Lamentablemente me queda justo.", "Literal: «este zapato me lo tengo que poner» = la crítica es para mí y es justa."),
      v("Das ist mir schlicht entgangen.", "Eso simplemente se me pasó.", "🫥", "Das ist mir schlicht entgangen. Das Haus hatte nämlich kein Dach.", "Eso simplemente se me pasó. Es que la casa no tenía techo.", "«entgehen» + dativo, con «sein»."),
      v("Ich ärgere mich, weil ich es hätte wissen müssen.", "Me da bronca, porque tendría que haberlo sabido.", "🤦", "Ich ärgere mich, weil ich es hätte wissen müssen. Es stand auf meinem Rücken.", "Me da bronca, porque tendría que haberlo sabido. Lo tenía escrito en la espalda.", "Con dos infinitivos al final, «hätte» no va último: se pone delante de ellos."),
      v("Dafür stehe ich gerade.", "Por eso respondo yo.", "🧍", "Dafür stehe ich gerade. Setzen darf ich mich erst nach der Sitzung.", "Por eso respondo yo. Sentarme puedo recién después de la reunión.", "«für etwas geradestehen» = asumir las consecuencias."),
    ], [
      cz("Das hätte nicht passieren ___.", "Eso no tendría que haber pasado.", ["dürfen", "gedurft", "darf", "durfte"], "dürfen", "Con otro infinitivo, el modal queda en infinitivo."),
      cz("Ich ärgere mich, weil ich es ___ wissen müssen.", "Me da bronca, porque tendría que haberlo sabido.", ["hätte", "wäre", "habe", "würde"], "hätte", "«hätte» va delante de los dos infinitivos."),
      cz("Das ist ___ schlicht entgangen.", "Eso simplemente se me pasó.", ["mir", "mich", "ich", "mein"], "mir", "«entgehen» + dativo."),
      cz("Dafür stehe ich ___.", "Por eso respondo yo.", ["gerade", "genau", "geradeaus", "aufrecht"], "gerade", "«geradestehen für» es separable."),
      { kind: "build", es: "Tendría que haber avisado antes", answer: "Ich hätte früher Bescheid sagen müssen", extra: ["gesagt", "gemusst", "wäre"] },
      { kind: "write", es: "Decí que eso no tendría que haber pasado.", references: ["Das hätte nicht passieren dürfen", "So etwas hätte nicht passieren dürfen"] },
      { kind: "dictation", de: "Ich ärgere mich, weil ich es hätte wissen müssen", es: "Me da bronca, porque tendría que haberlo sabido" },
      { kind: "speak", de: "Diesen Schuh muss ich mir anziehen", es: "Me toca hacerme cargo" },
    ], "El mail a todos", "Una empleada habla con su jefe", [
      ["f", "Anna", "Ich habe die Gehaltsliste aus Versehen an alle geschickt.", "Mandé la lista de sueldos a todos sin querer."],
      ["m", "Herr Brandt", "An alle? Auch an die Kunden?", "¿A todos? ¿A los clientes también?"],
      ["f", "Anna", "Ja. Das hätte nicht passieren dürfen. Dafür stehe ich gerade.", "Sí. Eso no tendría que haber pasado. Por eso respondo yo."],
      ["m", "Herr Brandt", "Hat sich schon jemand beschwert?", "¿Ya se quejó alguien?"],
      ["f", "Anna", "Nein, aber drei Kunden sammeln gerade Geld für mich.", "No, pero tres clientes están juntando plata para mí."],
    ], [
      ch("¿Qué mandó Anna a todos?", ["La lista de sueldos", "Una factura", "Una foto", "Su renuncia"], "«die Gehaltsliste»"),
      ch("¿Cómo reaccionaron tres clientes?", ["Juntan plata para ella", "Presentaron una queja", "Cancelaron el contrato", "Pidieron un aumento"], "«sammeln gerade Geld für mich»"),
      tf("Anna le echa la culpa a otra persona.", false, "«Dafür stehe ich gerade»"),
    ], [
      "Para hablar de lo que habría que haber hecho se usa «hätte» + infinitivo + modal: «Ich hätte warten müssen» (tendría que haber esperado), «Das hätte nicht passieren dürfen» (no tendría que haber pasado), «Du hättest anrufen können» (podrías haber llamado). El modal no lleva participio.",
      "En una subordinada hay una excepción famosa: el verbo conjugado no va último, sino delante de los dos infinitivos: «…, weil ich es hätte wissen müssen».",
    ], [
      { title: "Modales en pasado irreal", body: ["En la principal, «hätte» va segundo y los dos infinitivos al final. En la subordinada, «hätte» va justo delante de los dos infinitivos."], examples: [
        { de: "Ich hätte früher anrufen sollen.", es: "Tendría que haber llamado antes." },
        { de: "Ich weiß, dass ich früher hätte anrufen sollen.", es: "Sé que tendría que haber llamado antes." },
      ] },
    ]),
  ], "Sos el/la jefe/a del usuario en una empresa alemana. Tratás de usted. Algo salió muy mal con un cliente. Le preguntás qué pasó, qué tendría que haber hecho y cómo lo va a arreglar. Valorás más la honestidad que las excusas.", "Setzen Sie sich bitte. Der Kunde hat angerufen. Was ist da schiefgelaufen?", "Siéntese, por favor. Llamó el cliente. ¿Qué salió mal ahí?"),

  unit("prognosen-c1", "¿Qué va a pasar?", "🔮", "C1", "Hacer pronósticos y suposiciones con distintos grados de seguridad.", [
    lesson("c1-pg-zukunft", "La bola de cristal", "Usar el Futur II para el futuro cumplido y para suponer.", "🌠", [
      v("Bis dahin wird sich vieles verändert haben.", "Para entonces habrán cambiado muchas cosas.", "⏭️", "Bis dahin wird sich vieles verändert haben. Nur die Warteschlange nicht.", "Para entonces habrán cambiado muchas cosas. Salvo la cola.", "Futur II: «werden» + participio + «haben / sein»."),
      v("Er wird den Zug wohl verpasst haben.", "Habrá perdido el tren.", "🚉", "Er wird den Zug wohl verpasst haben. Sein Koffer ist schon da.", "Habrá perdido el tren. Su valija ya llegó.", "Con «wohl», el Futur II supone algo sobre el pasado."),
      v("Das steht noch in den Sternen.", "Eso todavía está por verse.", "✨", "Das steht noch in den Sternen. Und heute ist es bewölkt.", "Eso todavía está por verse. Y hoy está nublado."),
      v("Es sei denn, es kommt etwas dazwischen.", "A menos que surja algo.", "🚧", "Ich komme um acht. Es sei denn, es kommt etwas dazwischen. Zum Beispiel das Sofa.", "Llego a las ocho. A menos que surja algo. Por ejemplo, el sillón.", "«es sei denn» + oración principal: el verbo va segundo."),
      v("Alles deutet auf einen strengen Winter hin.", "Todo apunta a un invierno duro.", "🥶", "Alles deutet auf einen strengen Winter hin. Der Schneemann kauft schon ein.", "Todo apunta a un invierno duro. El muñeco de nieve ya está haciendo las compras.", "«hindeuten auf» + acusativo."),
      v("Wer hätte das für möglich gehalten?", "¿Quién lo hubiera creído posible?", "😲", "Wer hätte das für möglich gehalten? Der Bus war pünktlich.", "¿Quién lo hubiera creído posible? El colectivo llegó puntual."),
    ], [
      cz("Bis dahin wird sich vieles verändert ___.", "Para entonces habrán cambiado muchas cosas.", ["haben", "sein", "werden", "hat"], "haben", "«sich verändern» forma el perfecto con «haben»."),
      cz("Er ___ den Zug wohl verpasst haben.", "Habrá perdido el tren.", ["wird", "würde", "wurde", "wirst"], "wird", "Futur II para suponer algo del pasado."),
      cz("Es ___ denn, es kommt etwas dazwischen.", "A menos que surja algo.", ["sei", "ist", "wäre", "war"], "sei", "Expresión fija con Konjunktiv I."),
      cz("Alles deutet auf einen ___ Winter hin.", "Todo apunta a un invierno duro.", ["strengen", "strenger", "strenge", "strengem"], "strengen", "«auf» + acusativo masculino."),
      { kind: "build", es: "¿Quién lo hubiera creído posible?", answer: "Wer hätte das für möglich gehalten", extra: ["wäre", "halten", "möglichen"] },
      { kind: "write", es: "Decí que eso todavía está por verse.", references: ["Das steht noch in den Sternen", "Das steht noch immer in den Sternen"] },
      { kind: "dictation", de: "Bis dahin wird sich vieles verändert haben", es: "Para entonces habrán cambiado muchas cosas" },
      { kind: "speak", de: "Es sei denn, es kommt etwas dazwischen", es: "A menos que surja algo" },
    ], "La adivina", "Un cliente consulta a una adivina", [
      ["f", "Frau Aydin", "Bis Weihnachten werden Sie die große Liebe gefunden haben.", "Para Navidad habrá encontrado el gran amor."],
      ["m", "Herr Klein", "Wer hätte das für möglich gehalten? Wo denn?", "¿Quién lo hubiera creído posible? ¿Y dónde?"],
      ["f", "Frau Aydin", "Das steht noch in den Sternen. Das macht fünfzig Euro.", "Eso todavía está por verse. Son cincuenta euros."],
      ["m", "Herr Klein", "Ich habe meine Brieftasche vergessen. Haben Sie das nicht gesehen?", "Me olvidé la billetera. ¿No lo vio?"],
      ["f", "Frau Aydin", "Doch. Deshalb habe ich Ihre Jacke behalten.", "Sí. Por eso me quedé con su campera."],
    ], [
      ch("¿Qué va a haber encontrado Herr Klein para Navidad?", ["El gran amor", "Un trabajo", "Su billetera", "Una campera"], "«die große Liebe gefunden haben»"),
      ch("¿Por qué no puede pagar?", ["No trajo la billetera", "Es muy caro", "No le creyó", "Le robaron"], "«Ich habe meine Brieftasche vergessen»"),
      tf("La adivina no se esperaba que él no pagara.", false, "«Deshalb habe ich Ihre Jacke behalten»"),
    ], [
      "El Futur II se arma con «werden» + participio + «haben» o «sein»: «Er wird angekommen sein». Tiene dos usos: algo que ya estará terminado en el futuro («Bis Freitag werde ich das gelesen haben») y, mucho más común, una suposición sobre el pasado («Er wird wohl geschlafen haben» = habrá dormido).",
      "El español hace lo mismo con «habrá perdido el tren». La partícula «wohl» ayuda a entender que es una suposición.",
    ], [
      { title: "Futur II", body: ["«werden» + participio + «haben» o «sein», según el verbo."], examples: [
        { de: "Sie wird es vergessen haben.", es: "Se lo habrá olvidado." },
        { de: "Er wird schon gegangen sein.", es: "Ya se habrá ido." },
      ] },
    ]),
  ], "Conducís un programa de radio alemán sobre el futuro. Tratás de usted. Le pedís al usuario pronósticos para dentro de veinte años (trabajo, ciudades, idiomas) y le preguntás qué tan seguro está de cada uno.", "Willkommen! Wir schreiben das Jahr 2050. Was wird sich bis dahin verändert haben?", "¡Bienvenido! Estamos en el año 2050. ¿Qué habrá cambiado para entonces?"),
];

const R: Record<string, Lesson> = {
  "zwischentoene-c1": reading("Was Oma nicht schrieb", "Leer sobre una familia que nunca dice lo que piensa.", [], [], "Omas Postkarten",
    ["Unsere Oma schrieb jedes Jahr eine Postkarte aus dem Urlaub, und jedes Jahr saß die Familie um den Tisch und suchte den verborgenen Sinn. «Das Essen ist reichlich» bedeutete: Es schmeckt nicht. «Die Zimmernachbarn sind lebhaft» hieß, dass sie seit Tagen nicht geschlafen hatte. Und wenn sie schrieb, Opa erhole sich gut, dann hatte er sich mit dem Kellner gestritten.", "Im letzten Sommer kam eine Karte, auf der nur ein Satz stand: «Es ist schön hier.» Mein Vater wurde blass. Meine Tante griff zum Telefon, mein Onkel suchte schon die Autoschlüssel. Nach dem zehnten Klingeln nahm Oma endlich ab. Was denn los sei, fragte sie, sie sitze gerade am Meer. «Du hast geschrieben, es sei schön», rief mein Vater. «Was ist passiert?» Oma schwieg lange. Dann sagte sie, sie habe sich in den Kellner verliebt."],
    ["Nuestra abuela escribía todos los años una postal desde las vacaciones, y todos los años la familia se sentaba alrededor de la mesa a buscar el sentido oculto. «La comida es abundante» significaba: no es rica. «Los vecinos de cuarto son animados» quería decir que hacía días que no dormía. Y si escribía que el abuelo estaba descansando bien, entonces se había peleado con el mozo.", "El verano pasado llegó una postal con una sola frase: «Esto es lindo». Mi padre se puso pálido. Mi tía agarró el teléfono, mi tío ya buscaba las llaves del auto. Después del décimo timbrazo, la abuela por fin atendió. Que qué pasaba, preguntó, que estaba sentada frente al mar. «Escribiste que es lindo», gritó mi padre. «¿Qué pasó?». La abuela se quedó callada un buen rato. Después dijo que se había enamorado del mozo."],
    [ch("¿Qué quería decir «Das Essen ist reichlich»?", ["Que la comida no era rica", "Que había poca comida", "Que era cara", "Que cocinaba el abuelo"], "«Es schmeckt nicht»"),
     ch("¿Por qué se asustó la familia con la última postal?", ["Porque era elogiosa y sin doble sentido", "Porque estaba en blanco", "Porque la escribió el abuelo", "Porque llegó tarde"], "«Du hast geschrieben, es sei schön»"),
     ch("¿Qué le había pasado a la abuela?", ["Se había enamorado", "Se había enfermado", "Había perdido el tren", "Se había peleado"], "«sie habe sich in den Kellner verliebt»"),
     tf("La abuela solía escribir sus quejas abiertamente.", false, "«suchte den verborgenen Sinn»"),
     tf("La abuela atendió enseguida.", false, "«Nach dem zehnten Klingeln»"),
     tf("Cuando «descansaba bien», el abuelo en realidad había discutido.", true, "«dann hatte er sich mit dem Kellner gestritten»")]),
  "diplomatie-c1": reading("Eine Kritik für den Bürgermeister", "Leer sobre una crítica que tenía que ser amable.", [], [], "Ein Abend mit Tuba",
    ["Frau Lenz schrieb seit zwanzig Jahren Konzertkritiken, und noch nie war ihr eine so schwergefallen. Gespielt hatte der Bürgermeister, vier Stunden lang, auf der Tuba. Die Zeitung brauchte die Anzeigen der Stadt, und so bat der Chefredakteur um etwas Taktgefühl. Frau Lenz setzte sich an den Schreibtisch und strich ein Wort nach dem anderen.", "Am nächsten Morgen stand in der Zeitung: «Es war ein Abend, den niemand so schnell vergessen wird. Der Bürgermeister spielte alle Töne, die es gibt, viele davon gleichzeitig. Das Publikum lauschte ergriffen, einige bis zum Schluss.» Der Bürgermeister war gerührt. Er schnitt den Artikel aus, hängte ihn im Rathaus auf und ließ Frau Lenz ausrichten, endlich habe ihn jemand verstanden. Zum Dank schickte er ihr zwei Karten für das nächste Konzert. Es dauere diesmal sechs Stunden."],
    ["La señora Lenz escribía críticas de conciertos hacía veinte años, y nunca le había costado tanto una. Había tocado el intendente, durante cuatro horas, la tuba. El diario necesitaba los avisos de la ciudad, así que el jefe de redacción pidió un poco de tacto. La señora Lenz se sentó al escritorio y fue tachando una palabra tras otra.", "A la mañana siguiente, el diario decía: «Fue una noche que nadie va a olvidar tan rápido. El intendente tocó todas las notas que existen, muchas de ellas al mismo tiempo. El público escuchó conmovido, algunos hasta el final». El intendente estaba emocionado. Recortó el artículo, lo colgó en la municipalidad y le hizo decir a la señora Lenz que por fin alguien lo había entendido. En agradecimiento le mandó dos entradas para el próximo concierto. Esta vez duraría seis horas."],
    [ch("¿Por qué la crítica tenía que ser amable?", ["Por los avisos de la ciudad", "Porque era su primo", "Porque el concierto era gratis", "Porque él estaba enfermo"], "«Die Zeitung brauchte die Anzeigen der Stadt»"),
     ch("¿Qué insinúa «einige bis zum Schluss»?", ["Que muchos se fueron antes", "Que todos aplaudieron", "Que terminó temprano", "Que hubo pausa"], "Solo algunos se quedaron hasta el final."),
     ch("¿Cómo reaccionó el intendente?", ["No captó la ironía y agradeció", "Se ofendió", "Canceló los avisos", "Dejó la música"], "«endlich habe ihn jemand verstanden»"),
     tf("A Frau Lenz le resultó fácil escribir el texto.", false, "«noch nie war ihr eine so schwergefallen»"),
     tf("El artículo terminó colgado en la municipalidad.", true, "«hängte ihn im Rathaus auf»"),
     tf("El próximo concierto será más corto.", false, "«Es dauere diesmal sechs Stunden»")]),
  "verantwortung-c1": reading("Die ehrliche Brücke", "Leer sobre un error grande y quien lo asumió.", [], [], "Vierzig Zentimeter",
    ["Als die beiden Hälften der Brücke sich in der Mitte treffen sollten, fehlten vierzig Zentimeter in der Höhe. Die Zeitungen fragten, wie so etwas habe passieren können. Die Baufirma verwies auf die Ingenieure, die Ingenieure verwiesen auf das Amt, und das Amt verwies auf das Wetter. Drei Wochen lang war niemand zuständig.", "Dann trat Frau Winter vor die Kameras, die jüngste Ingenieurin im Team. Das eine Ufer habe mit einer anderen Meereshöhe gerechnet als das andere, erklärte sie, und ihr sei das schlicht entgangen. «Ich hätte nachfragen müssen. Dafür stehe ich gerade.» Im Saal wurde es still. Am nächsten Tag meldete sich ihr Chef: Eigentlich hätte er die Pläne prüfen sollen. Dann meldete sich das Amt. Am Ende waren so viele schuld, dass die Arbeit in einer Woche erledigt war. Die Brücke steht heute, und wer genau hinsieht, bemerkt in der Mitte eine kleine Stufe. Die Leute nennen sie «die Ehrliche»."],
    ["Cuando las dos mitades del puente tenían que encontrarse en el medio, faltaban cuarenta centímetros de altura. Los diarios preguntaban cómo había podido pasar algo así. La constructora señaló a los ingenieros, los ingenieros señalaron a la oficina, y la oficina señaló al clima. Durante tres semanas nadie fue responsable.", "Entonces se presentó ante las cámaras la señora Winter, la ingeniera más joven del equipo. Una orilla había calculado con un nivel del mar distinto al de la otra, explicó, y a ella simplemente se le había pasado. «Tendría que haber preguntado. Por eso respondo yo». En la sala se hizo silencio. Al día siguiente apareció su jefe: en realidad, él tendría que haber revisado los planos. Después apareció la oficina. Al final hubo tantos culpables que el trabajo se resolvió en una semana. Hoy el puente está en pie, y quien mira bien nota en el medio un pequeño escalón. La gente lo llama «el honesto»."],
    [ch("¿Cuál era el problema del puente?", ["Las mitades no estaban a la misma altura", "Era demasiado corto", "Se había caído", "No tenía permiso"], "«fehlten vierzig Zentimeter in der Höhe»"),
     ch("¿Qué hicieron todos al principio?", ["Culpar a otro", "Pedir disculpas", "Renunciar", "Arreglarlo"], "«Drei Wochen lang war niemand zuständig»"),
     ch("¿Qué provocó la confesión de Frau Winter?", ["Que otros también asumieran su parte", "Que la despidieran", "Que se demoliera el puente", "Que nadie le creyera"], "«Am nächsten Tag meldete sich ihr Chef»"),
     tf("Frau Winter era la jefa del proyecto.", false, "«die jüngste Ingenieurin im Team»"),
     tf("El error vino de calcular con dos niveles del mar distintos.", true, "«mit einer anderen Meereshöhe gerechnet»"),
     tf("Del error no quedó ninguna huella.", false, "«eine kleine Stufe»")]),
  "prognosen-c1": reading("Briefe an die Zukunft", "Leer sobre pronósticos hechos hace cincuenta años.", [], [], "Eine Kiste aus Blech",
    ["Im Frühling öffnete die Schule eine Kiste aus Blech, die Schüler vor fünfzig Jahren vergraben hatten. Darin lagen Briefe an die Zukunft. «Wenn ihr das lest, werdet ihr das Kochen längst verlernt haben», schrieb ein Junge, «denn ihr esst nur noch Tabletten.» Ein anderer war sicher, dass bis dahin jede Familie ein fliegendes Auto gekauft haben werde. Es sei denn, der Parkplatz reiche nicht.", "Die Kinder von heute lachten sehr, bis ihre Lehrerin den letzten Brief vorlas. Er war kurz. «Ihr werdet uns wohl ein bisschen komisch finden», stand darin. «Ihr habt sicher Geräte, die alles wissen. Trotzdem sitzt gerade jemand neben euch und traut sich nicht, eine Frage zu stellen. Fragt ihr für ihn.» Eine Weile sagte niemand etwas. Dann hob ein Mädchen in der letzten Reihe die Hand. Die neue Kiste liegt seit Juni unter dem alten Baum. Was darin steht, wird in fünfzig Jahren jemand komisch gefunden haben."],
    ["En primavera, la escuela abrió una caja de lata que unos alumnos habían enterrado hacía cincuenta años. Adentro había cartas al futuro. «Cuando lean esto, hará rato que se habrán olvidado de cocinar», escribía un chico, «porque ya solo comen pastillas». Otro estaba seguro de que para entonces cada familia se habría comprado un auto volador. A menos que no alcanzara el estacionamiento.", "Los chicos de hoy se rieron mucho, hasta que la maestra leyó la última carta. Era corta. «Seguramente les vamos a parecer un poco raros», decía. «Seguro que tienen aparatos que lo saben todo. Igual, ahora mismo hay alguien sentado al lado de ustedes que no se anima a hacer una pregunta. Pregunten ustedes por él». Durante un rato nadie dijo nada. Después, una chica de la última fila levantó la mano. La caja nueva está desde junio debajo del árbol viejo. Lo que dice, dentro de cincuenta años a alguien le habrá parecido raro."],
    [ch("¿Qué comería la gente, según el primer chico?", ["Solo pastillas", "Solo verduras", "Nada", "Comida de lata"], "«ihr esst nur noch Tabletten»"),
     ch("¿Qué pedía la última carta?", ["Preguntar por quien no se anima", "No usar aparatos", "Plantar un árbol", "Contestar la carta"], "«Fragt ihr für ihn»"),
     ch("¿Qué efecto tuvo esa carta?", ["Una chica levantó la mano", "Todos se rieron", "La maestra se fue", "Quemaron la caja"], "«hob ein Mädchen in der letzten Reihe die Hand»"),
     tf("Todos los pronósticos se cumplieron.", false, "Hablaban de pastillas y de autos voladores."),
     tf("Los alumnos de hoy también enterraron una caja.", true, "«Die neue Kiste liegt seit Juni unter dem alten Baum»"),
     tf("La última carta era la más larga.", false, "«Er war kurz»")]),
};

const P: Record<string, Lesson> = {
  "zwischentoene-c1": practice("la ironía", "Repasar indirectas y dobles sentidos con situaciones nuevas.", [
    pcz("Sie liest nur die Überschriften. Das ___ tief blicken.", "Solo lee los títulos. Eso dice mucho.", ["lässt", "lassen", "lasst", "gelassen"], "lässt", "Sujeto singular: «das»."),
    pcz("Der Regen hat uns gerade noch ___.", "Justo la lluvia nos faltaba.", ["gefehlt", "gefallen", "fehlen", "gefolgt"], "gefehlt", "Ironía: era lo último que queríamos."),
    pcz("Mit ___, Herr Direktor, das Haus steht schief.", "Con todo respeto, señor director, la casa está torcida.", ["Verlaub", "Urlaub", "Verlust", "Verstand"], "Verlaub", "Anuncia una crítica."),
    qz("En un certificado laboral dice «Er war stets bemüht». ¿Qué significa?", ["Lo intentó, pero no lo logró.", "Fue el mejor del equipo.", "Llegaba siempre tarde.", "Quiere volver a la empresa."], "Lo intentó, pero no lo logró.", "Elogio tibio = mala nota."),
    { kind: "build", es: "Entre líneas dice algo muy distinto", answer: "Zwischen den Zeilen steht etwas ganz anderes", extra: ["die", "andere", "liegt"] },
    { kind: "write", es: "Decí con ironía: «¡Justo vos me faltabas!»", references: ["Du hast mir gerade noch gefehlt", "Du hast mir jetzt gerade noch gefehlt"] },
    { kind: "dictation", de: "Das ist ja mal eine interessante Idee", es: "Vaya, qué idea interesante" },
    { kind: "speak", de: "Das lässt tief blicken", es: "Eso dice mucho" },
  ], "La sopa del yerno", "Una suegra prueba la comida", [
    ["m", "Jan", "Und? Wie schmeckt dir meine Suppe?", "¿Y? ¿Qué tal está mi sopa?"],
    ["f", "Helga", "Sie ist sehr heiß.", "Está muy caliente."],
    ["m", "Jan", "Das ist alles?", "¿Eso es todo?"],
    ["f", "Helga", "Und der Teller ist wirklich schön.", "Y el plato es realmente lindo."],
    ["m", "Jan", "Gut, ich rufe den Pizzadienst an.", "Bueno, llamo a la pizzería."],
  ], [
    ch("¿Qué piensa Helga de la sopa?", ["Que es mala", "Que es excelente", "Que le falta calor", "Que hay poca"], "Solo elogia el plato y la temperatura."),
    ch("¿Qué demuestra Jan al final?", ["Que entendió la indirecta", "Que está ofendido", "Que quiere más sopa", "Que no escuchó"], "«ich rufe den Pizzadienst an»"),
    tf("Helga dice abiertamente que no le gusta.", false, "Lo da a entender."),
  ]),
  "diplomatie-c1": practice("la crítica con tacto", "Repasar fórmulas de desacuerdo con situaciones nuevas.", [
    pcz("Ihrem Vorschlag kann ich nur eingeschränkt ___.", "Con su propuesta solo puedo coincidir en parte.", ["zustimmen", "stimmen", "bestimmen", "zugestimmt"], "zustimmen", "Después del modal, infinitivo entero."),
    pcz("Ich wollte ___ Kollegin nicht zu nahe treten.", "No quise ofender a la colega.", ["der", "die", "den", "das"], "der", "Dativo femenino."),
    pcz("Lassen Sie es ___ anders formulieren.", "Permítame decirlo de otra manera.", ["mich", "mir", "ich", "mein"], "mich", "«lassen» + acusativo."),
    qz("Tu jefa presenta un plan flojo. ¿Qué decís con tacto?", ["Da ist noch Luft nach oben.", "Du hast mir gerade noch gefehlt!", "Das ist Unsinn.", "Der Plan ist schrecklich."], "Da ist noch Luft nach oben.", "Critica sin atacar."),
    { kind: "build", es: "¿Podría intervenir acá un momento?", answer: "Dürfte ich hier kurz einhaken", extra: ["Darfst", "kurze", "einhake"] },
    { kind: "write", es: "Decile a alguien, de usted, que no querés ofenderlo.", references: ["Ich will Ihnen nicht zu nahe treten", "Ich möchte Ihnen nicht zu nahe treten"] },
    { kind: "dictation", de: "Lassen Sie es mich anders formulieren", es: "Permítame decirlo de otra manera" },
    { kind: "speak", de: "Das würde ich so nicht unterschreiben", es: "Yo eso no lo suscribiría así" },
  ], "La reunión infinita", "Una reunión que no avanza", [
    ["m", "Herr Neumann", "Und damit komme ich zu Punkt siebenundvierzig.", "Y con esto llego al punto cuarenta y siete."],
    ["f", "Frau Beck", "Dürfte ich hier kurz einhaken?", "¿Podría intervenir acá un momento?"],
    ["m", "Herr Neumann", "Bitte, aber fassen Sie sich kurz.", "Por favor, pero sea breve."],
    ["f", "Frau Beck", "Gern: Es ist Samstag.", "Con gusto: es sábado."],
  ], [
    ch("¿Qué insinúa Frau Beck?", ["Que la reunión duró demasiado", "Que quiere hablar más", "Que falta un punto", "Que llega tarde"], "«Es ist Samstag»"),
    ch("¿En qué punto están?", ["El 47", "El 7", "El 14", "El 74"], "«Punkt siebenundvierzig»"),
    tf("Frau Beck interrumpe con una fórmula cortés.", true, "«Dürfte ich hier kurz einhaken?»"),
  ]),
  "verantwortung-c1": practice("asumir errores", "Repasar los modales en pasado irreal con situaciones nuevas.", [
    pcz("Du hättest mich anrufen ___.", "Me podrías haber llamado.", ["können", "gekonnt", "kannst", "konntest"], "können", "Dos infinitivos al final."),
    pcz("Ich weiß, dass ich ___ warten sollen.", "Sé que tendría que haber esperado.", ["hätte", "habe", "wäre", "würde"], "hätte", "«hätte» delante de los dos infinitivos."),
    pcz("Der Fehler ist ___ Chef entgangen.", "Al jefe se le pasó el error.", ["dem", "den", "der", "des"], "dem", "«entgehen» + dativo."),
    qz("Alguien te critica y tiene razón. ¿Qué decís?", ["Diesen Schuh muss ich mir anziehen.", "Das ist ja mal eine interessante Idee.", "Das steht noch in den Sternen.", "Du hast mir gerade noch gefehlt!"], "Diesen Schuh muss ich mir anziehen.", "Aceptás que la crítica te toca."),
    { kind: "build", es: "Eso no tendría que haber pasado", answer: "Das hätte nicht passieren dürfen", extra: ["passiert", "gedurft", "wäre"] },
    { kind: "write", es: "Decí que eso simplemente se te pasó.", references: ["Das ist mir schlicht entgangen", "Es ist mir schlicht entgangen"] },
    { kind: "dictation", de: "Ich hätte früher Bescheid sagen müssen", es: "Tendría que haber avisado antes" },
    { kind: "speak", de: "Dafür stehe ich gerade", es: "Por eso respondo yo" },
  ], "El jarrón", "Un nene habla con su abuela", [
    ["f", "Oma", "Tim, wo ist meine Vase?", "Tim, ¿dónde está mi jarrón?"],
    ["m", "Tim", "Sie hätte dort nicht stehen dürfen, Oma.", "No tendría que haber estado ahí, abuela."],
    ["f", "Oma", "Sie stand dort seit vierzig Jahren.", "Estaba ahí desde hace cuarenta años."],
    ["m", "Tim", "Dann hattest du bisher einfach Glück.", "Entonces hasta ahora simplemente tuviste suerte."],
    ["f", "Oma", "Und du hast jetzt einfach keinen Nachtisch.", "Y vos ahora simplemente no tenés postre."],
  ], [
    ch("¿Qué hace Tim en lugar de disculparse?", ["Culpa al lugar del jarrón", "Culpa al perro", "Se esconde", "Paga el jarrón"], "«Sie hätte dort nicht stehen dürfen»"),
    ch("¿Desde cuándo estaba ahí el jarrón?", ["Hace 40 años", "Hace 4 días", "Desde ayer", "Hace 14 años"], "«seit vierzig Jahren»"),
    tf("Tim se queda sin postre.", true, "«jetzt einfach keinen Nachtisch»"),
  ]),
  "prognosen-c1": practice("los pronósticos", "Repasar el Futur II y las suposiciones con situaciones nuevas.", [
    pcz("Bis Montag werde ich das Buch gelesen ___.", "Para el lunes habré leído el libro.", ["haben", "sein", "werden", "habe"], "haben", "«lesen» va con «haben»."),
    pcz("Sie wird schon nach Hause gegangen ___.", "Ya se habrá ido a su casa.", ["sein", "haben", "werden", "ist"], "sein", "«gehen» va con «sein»."),
    pcz("Wir essen draußen, es sei ___, es regnet.", "Comemos afuera, a menos que llueva.", ["denn", "dann", "wenn", "dass"], "denn", "«es sei denn» = a menos que."),
    qz("Un amigo no llegó y su teléfono está apagado. ¿Qué suponés?", ["Er wird den Zug wohl verpasst haben.", "Er wird den Zug verpassen müssen.", "Er hätte den Zug verpassen dürfen.", "Er würde den Zug verpassen."], "Er wird den Zug wohl verpasst haben.", "Futur II + «wohl» = suposición sobre el pasado."),
    { kind: "build", es: "Todo apunta a un invierno duro", answer: "Alles deutet auf einen strengen Winter hin", extra: ["strenger", "her", "zeigen"] },
    { kind: "write", es: "Preguntá quién lo hubiera creído posible.", references: ["Wer hätte das für möglich gehalten", "Wer hätte das je für möglich gehalten"] },
    { kind: "dictation", de: "Er wird den Zug wohl verpasst haben", es: "Habrá perdido el tren" },
    { kind: "speak", de: "Das steht noch in den Sternen", es: "Eso todavía está por verse" },
  ], "El pronóstico del tiempo", "Una pareja planea un picnic", [
    ["f", "Eva", "Alles deutet auf einen sonnigen Samstag hin.", "Todo apunta a un sábado soleado."],
    ["m", "Paul", "Woher weißt du das?", "¿Cómo lo sabés?"],
    ["f", "Eva", "Meine Mutter hat Regen vorausgesagt.", "Mi mamá pronosticó lluvia."],
    ["m", "Paul", "Dann packe ich die Sonnencreme ein.", "Entonces pongo el protector solar."],
  ], [
    ch("¿Por qué Eva espera sol?", ["Su mamá siempre se equivoca", "Lo leyó en el diario", "Es verano", "Lo soñó"], "«Meine Mutter hat Regen vorausgesagt»"),
    ch("¿Qué empaca Paul?", ["Protector solar", "Un paraguas", "Botas", "Una manta"], "«Dann packe ich die Sonnencreme ein»"),
    tf("Paul confía en el pronóstico de la suegra.", false, "Hace lo contrario de lo que ella dice."),
  ]),
};

const L: Record<string, Lesson> = {
  "zwischentoene-c1": listening("una traductora de indirectas", "Seguir una entrevista larga sobre lo que la gente no dice.", "En un estudio de radio", "Un periodista y una lingüista", [
    ["m", "Herr Neumann", "Frau Winter, Sie erforschen, was Menschen nicht sagen. Wie hört man das?", "Señora Winter, usted investiga lo que la gente no dice. ¿Cómo se escucha eso?"],
    ["f", "Frau Winter", "Man achtet auf das, was fehlt. Wer nur den Teller lobt, mag das Essen nicht.", "Hay que fijarse en lo que falta. Al que solo elogia el plato no le gusta la comida."],
    ["m", "Herr Neumann", "Sind die Deutschen nicht für ihre Direktheit bekannt?", "¿Los alemanes no son conocidos por ser directos?"],
    ["f", "Frau Winter", "Bei Terminen und Fehlern, ja. Bei Gefühlen reden wir lieber über das Wetter.", "Con las citas y los errores, sí. Con los sentimientos preferimos hablar del clima."],
    ["m", "Herr Neumann", "Haben Sie ein Beispiel?", "¿Tiene un ejemplo?"],
    ["f", "Frau Winter", "Mein Vater sagte vierzig Jahre lang nur: «Fahr vorsichtig.» Das war seine Liebeserklärung.", "Mi padre durante cuarenta años solo dijo: «Manejá con cuidado». Era su declaración de amor."],
    ["m", "Herr Neumann", "Das ist schön. Und wie erkennt man Ironie?", "Qué lindo. ¿Y cómo se reconoce la ironía?"],
    ["f", "Frau Winter", "Am Tonfall und an kleinen Wörtern. «Das hast du ja toll gemacht» ist selten ein Lob.", "Por el tono y por las palabras chiquitas. «Qué bien que lo hiciste, eh» rara vez es un elogio."],
    ["m", "Herr Neumann", "Und in einer Nachricht auf dem Handy, ohne Tonfall?", "¿Y en un mensaje de celular, sin tono?"],
    ["f", "Frau Winter", "Da raten wir. Ein einfaches «Okay.» mit Punkt hat schon Ehen beendet.", "Ahí adivinamos. Un simple «Okay.» con punto ya terminó con matrimonios."],
    ["m", "Herr Neumann", "Frau Winter, das war ja mal ein interessantes Gespräch.", "Señora Winter, vaya que fue una charla interesante."],
    ["f", "Frau Winter", "Jetzt müsste ich wissen, wie Sie das meinen.", "Ahora tendría que saber en qué sentido lo dice."],
  ], [
    ch("¿En qué hay que fijarse, según Frau Winter?", ["En lo que falta", "En las manos", "En la gramática", "En el volumen"], "«Man achtet auf das, was fehlt»"),
    ch("¿Con qué temas son directos los alemanes, según ella?", ["Con citas y errores", "Con los sentimientos", "Con el dinero", "Con la política"], "«Bei Terminen und Fehlern, ja»"),
    ch("¿Cómo demostraba cariño su padre?", ["Pidiéndole que manejara con cuidado", "Con regalos", "Con cartas", "Cocinando"], "«Das war seine Liebeserklärung»"),
    ch("¿Por qué duda Frau Winter al final?", ["La frase puede ser irónica", "No escuchó bien", "Se quedó sin tiempo", "No conoce la palabra"], "«wie Sie das meinen»"),
    tf("La ironía se reconoce, entre otras cosas, por las palabras chiquitas.", true, "«Am Tonfall und an kleinen Wörtern»"),
    tf("En los mensajes de texto, el tono se entiende sin problemas.", false, "«Da raten wir»"),
  ]),
  "diplomatie-c1": listening("un curso para jefes bruscos", "Seguir una conversación larga sobre cómo dar malas noticias.", "En una sala de capacitación", "Una entrenadora y un jefe de cocina", [
    ["f", "Frau Lenz", "Herr Brandt, Ihr Team hat Sie angemeldet. Alle vierzehn.", "Señor Brandt, lo inscribió su equipo. Los catorce."],
    ["m", "Herr Brandt", "Wie nett von ihnen.", "Qué amables."],
    ["f", "Frau Lenz", "Beginnen wir. Ein Lehrling hat die Soße verdorben. Was sagen Sie?", "Empecemos. Un aprendiz arruinó la salsa. ¿Qué dice usted?"],
    ["m", "Herr Brandt", "Damit könnte man eine Straße bauen.", "Que con eso se podría construir una ruta."],
    ["f", "Frau Lenz", "Versuchen Sie es bitte ohne Straßenbau.", "Inténtelo sin obras viales, por favor."],
    ["m", "Herr Brandt", "Da ist noch Luft nach oben?", "¿Ahí todavía hay margen para mejorar?"],
    ["f", "Frau Lenz", "Sehr gut! Und jetzt sagen Sie ihm noch, was er besser machen kann.", "¡Muy bien! Y ahora dígale además qué puede hacer mejor."],
    ["m", "Herr Brandt", "Weniger Mehl, mehr Geduld. Das hat mir meine Großmutter beigebracht.", "Menos harina, más paciencia. Eso me lo enseñó mi abuela."],
    ["f", "Frau Lenz", "Haben Sie das Ihrem Lehrling je erzählt?", "¿Alguna vez se lo contó a su aprendiz?"],
    ["m", "Herr Brandt", "Nein. Er hat nie gefragt. Er hat vermutlich Angst.", "No. Nunca preguntó. Supongo que tiene miedo."],
    ["f", "Frau Lenz", "Und was folgt daraus?", "¿Y qué se desprende de eso?"],
    ["m", "Herr Brandt", "Dass bei mir auch noch Luft nach oben ist.", "Que yo también tengo margen para mejorar."],
  ], [
    ch("¿Quién anotó a Herr Brandt en el curso?", ["Todo su equipo", "Su abuela", "Él mismo", "El dueño"], "«Ihr Team hat Sie angemeldet»"),
    ch("¿Qué dice al principio de la salsa?", ["Que sirve para hacer una ruta", "Que está muy salada", "Que es la mejor", "Que está fría"], "«eine Straße bauen»"),
    ch("¿Qué debe agregar a la crítica?", ["Cómo mejorar", "Un castigo", "Un chiste", "Una fecha"], "«was er besser machen kann»"),
    ch("¿Por qué nunca le preguntó nada el aprendiz?", ["Probablemente por miedo", "Porque sabe todo", "Porque no trabaja ahí", "Por falta de tiempo"], "«Er hat vermutlich Angst»"),
    tf("Herr Brandt aprendió a hacer la salsa de su abuela.", true, "«Das hat mir meine Großmutter beigebracht»"),
    tf("Al final, Herr Brandt cree que él no tiene nada que mejorar.", false, "«Dass bei mir auch noch Luft nach oben ist»"),
  ]),
  "verantwortung-c1": listening("después de la tormenta", "Seguir una conversación larga sobre un error compartido.", "En un barco amarrado", "Una capitana y un marinero hablan de una noche difícil", [
    ["f", "Frau Aydin", "Setz dich, Ole. Wir müssen über gestern Nacht reden.", "Sentate, Ole. Tenemos que hablar de anoche."],
    ["m", "Ole", "Ich weiß. Ich hätte dich früher wecken müssen.", "Ya sé. Tendría que haberte despertado antes."],
    ["f", "Frau Aydin", "Wann hast du den Sturm bemerkt?", "¿Cuándo notaste la tormenta?"],
    ["m", "Ole", "Um zwei. Ich dachte, ich schaffe das allein.", "A las dos. Pensé que podía solo."],
    ["f", "Frau Aydin", "Und geweckt hast du mich um vier.", "Y me despertaste a las cuatro."],
    ["m", "Ole", "Das hätte nicht passieren dürfen. Dafür stehe ich gerade.", "Eso no tendría que haber pasado. Por eso respondo yo."],
    ["f", "Frau Aydin", "Moment. Ich hätte dir vorher sagen müssen, dass du mich immer wecken darfst.", "Esperá. Yo te tendría que haber dicho antes que siempre me podés despertar."],
    ["m", "Ole", "Du hattest gesagt: «Nur wenn das Schiff sinkt.»", "Habías dicho: «Solo si se hunde el barco»."],
    ["f", "Frau Aydin", "Das war ein Witz.", "Era un chiste."],
    ["m", "Ole", "Du lachst nie. Deshalb war ich mir nicht sicher.", "Vos nunca te reís. Por eso no estaba seguro."],
    ["f", "Frau Aydin", "Gut, diesen Schuh muss ich mir anziehen.", "Bueno, me toca hacerme cargo."],
    ["m", "Ole", "Darf ich dich also auch wecken, wenn der Kaffee alle ist?", "Entonces, ¿te puedo despertar también cuando se termina el café?"],
  ], [
    ch("¿Cuál fue el error de Ole?", ["Avisar demasiado tarde", "Dormirse", "Perder el rumbo", "Romper el motor"], "«Ich hätte dich früher wecken müssen»"),
    ch("¿Cuánto tiempo pasó hasta que despertó a la capitana?", ["Dos horas", "Media hora", "Cuatro horas", "Diez minutos"], "«Um zwei» … «um vier»"),
    ch("¿De qué se hace cargo Frau Aydin?", ["De no haber sido clara", "De la tormenta", "De la falta de café", "De haber dormido mal"], "«Ich hätte dir vorher sagen müssen»"),
    ch("¿Por qué Ole no entendió el chiste?", ["Porque ella nunca se ríe", "Porque es extranjero", "Porque había ruido", "Porque estaba cansado"], "«Du lachst nie»"),
    tf("Ole creyó que podía manejar la situación solo.", true, "«Ich dachte, ich schaffe das allein»"),
    tf("El barco se hundió.", false, "Conversan a bordo al día siguiente."),
  ]),
  "prognosen-c1": listening("dos pronósticos opuestos", "Seguir un debate largo sobre cómo viviremos en 2050.", "En un estudio de televisión", "Una optimista y un pesimista discuten sobre el futuro", [
    ["m", "Herr Roth", "Bis 2050 werden wir das Schreiben mit der Hand verlernt haben.", "Para 2050 nos habremos olvidado de escribir a mano."],
    ["f", "Frau Beck", "Das hat man bei der Schreibmaschine auch gesagt.", "Lo mismo se dijo con la máquina de escribir."],
    ["m", "Herr Roth", "Alles deutet darauf hin. Meine Enkel können kaum ihren Namen schreiben.", "Todo apunta a eso. Mis nietos casi no pueden escribir su nombre."],
    ["f", "Frau Beck", "Wie alt sind sie denn?", "¿Y cuántos años tienen?"],
    ["m", "Herr Roth", "Zwei und drei.", "Dos y tres."],
    ["f", "Frau Beck", "Dann besteht ja noch Hoffnung. Ich glaube, wir werden weniger arbeiten.", "Entonces todavía hay esperanza. Yo creo que vamos a trabajar menos."],
    ["m", "Herr Roth", "Es sei denn, die Maschinen gründen eine Gewerkschaft.", "A menos que las máquinas funden un sindicato."],
    ["f", "Frau Beck", "Sie haben vor zehn Jahren behauptet, das Buch sei tot.", "Hace diez años usted afirmó que el libro estaba muerto."],
    ["m", "Herr Roth", "Da werde ich mich wohl geirrt haben.", "Ahí me habré equivocado."],
    ["f", "Frau Beck", "Sie haben sogar ein Buch darüber geschrieben.", "Hasta escribió un libro sobre eso."],
    ["m", "Herr Roth", "Es hat sich leider sehr gut verkauft.", "Lamentablemente se vendió muy bien."],
    ["f", "Frau Beck", "Wer hätte das für möglich gehalten?", "¿Quién lo hubiera creído posible?"],
  ], [
    ch("¿Qué habremos olvidado en 2050, según Herr Roth?", ["Escribir a mano", "Leer", "Cocinar", "Hablar"], "«das Schreiben mit der Hand verlernt haben»"),
    ch("¿Por qué no convence el ejemplo de los nietos?", ["Son demasiado chicos", "Viven lejos", "Escriben muy bien", "No existen"], "«Zwei und drei»"),
    ch("¿Qué pronostica Frau Beck?", ["Que trabajaremos menos", "Que no habrá libros", "Que hará más calor", "Que habrá más sindicatos"], "«wir werden weniger arbeiten»"),
    ch("¿Cuál es la ironía sobre el libro de Herr Roth?", ["Un libro sobre el fin del libro fue un éxito", "Nadie lo compró", "Lo escribió a máquina", "Lo prohibieron"], "«Es hat sich leider sehr gut verkauft»"),
    tf("Herr Roth admite que se habrá equivocado.", true, "«Da werde ich mich wohl geirrt haben»"),
    tf("Frau Beck es la pesimista del debate.", false, "«Dann besteht ja noch Hoffnung»"),
  ]),
};

const T: Record<string, Lesson> = {
  "zwischentoene-c1": thema("palabras de lo no dicho", "🤫", "Sumar palabras sobre insinuar y burlarse.", ["Estas palabras aparecen en críticas, cartas y sobremesas."], ["Insinuar."], [
    w("die Andeutung", "la insinuación", "🌫️", "Die Andeutung war so fein, dass nur die Katze sie verstand.", "La insinuación era tan fina que solo la entendió la gata."),
    w("die Stichelei", "la pulla", "🤺", "Die Stichelei galt dem Koch, nicht dem Fisch.", "La pulla era para el cocinero, no para el pescado."),
    w("der Tonfall", "el tono de voz", "🎚️", "Der Tonfall verriet, dass sie die Wohnung hasste.", "El tono de voz delató que odiaba el departamento."),
  ], [
    cz("Die ___ galt dem Koch, nicht dem Fisch.", "La pulla era para el cocinero, no para el pescado.", ["Stichelei", "Bäckerei", "Bücherei", "Polizei"], "Stichelei", "De «stechen» = pinchar."),
    cz("Der ___ verriet, dass sie die Wohnung hasste.", "El tono de voz delató que odiaba el departamento.", ["Tonfall", "Unfall", "Zufall", "Notfall"], "Tonfall", "Cómo suena lo que se dice."),
    { kind: "build", es: "La insinuación era tan fina que solo la entendió la gata", answer: "Die Andeutung war so fein, dass nur die Katze sie verstand", extra: ["feine", "ihr", "verstanden"] },
    { kind: "write", es: "Decí que la pulla era para el cocinero.", references: ["Die Stichelei galt dem Koch", "Dem Koch galt die Stichelei"] },
    { kind: "dictation", de: "Der Tonfall verriet, dass sie die Wohnung hasste", es: "El tono de voz delató que odiaba el departamento" },
  ], "Visita al departamento nuevo", "Una pareja muestra su casa a una amiga", [
    ["m", "Max", "Und das ist unser Wohnzimmer. Ganz in Orange!", "Y este es nuestro living. ¡Todo en naranja!"],
    ["f", "Lea", "Mutig. Sehr mutig.", "Valiente. Muy valiente."],
    ["m", "Max", "War das eine Stichelei?", "¿Eso fue una pulla?"],
    ["f", "Lea", "Nein, nein. Ich setze nur kurz meine Sonnenbrille auf.", "No, no. Solo me pongo un segundo los anteojos de sol."],
  ], [
    ch("¿Qué quiere decir Lea con «Mutig»?", ["Que no le gusta el color", "Que Max es un héroe", "Que quiere uno igual", "Que es peligroso"], "«Ich setze nur kurz meine Sonnenbrille auf»"),
    ch("¿De qué color es el living?", ["Naranja", "Rojo", "Amarillo", "Blanco"], "«Ganz in Orange!»"),
    tf("Lea admite que fue una pulla.", false, "«Nein, nein»"),
  ]),
  "diplomatie-c1": thema("palabras del tacto", "🪶", "Sumar palabras sobre tratar bien a los demás al hablar.", ["Estas palabras aparecen en reuniones y negociaciones."], ["Tratar con cuidado."], [
    w("das Fingerspitzengefühl", "el tacto (la delicadeza)", "🤏", "Das Fingerspitzengefühl fehlt vor allem Leuten mit Megafon.", "El tacto les falta sobre todo a los que tienen megáfono."),
    w("die Zurückhaltung", "la reserva (la mesura)", "🤐", "Die Zurückhaltung endete beim dritten Glas Wein.", "La mesura se terminó con la tercera copa de vino."),
    w("der Fauxpas", "el paso en falso social", "🙊", "Der Fauxpas war, die Braut mit falschem Namen zu begrüßen.", "El paso en falso fue saludar a la novia con otro nombre."),
  ], [
    cz("Die ___ endete beim dritten Glas Wein.", "La mesura se terminó con la tercera copa de vino.", ["Zurückhaltung", "Unterhaltung", "Haltestelle", "Verspätung"], "Zurückhaltung", "De «sich zurückhalten» = contenerse."),
    cz("Das ___ fehlt vor allem Leuten mit Megafon.", "El tacto les falta sobre todo a los que tienen megáfono.", ["Fingerspitzengefühl", "Hungergefühl", "Taschengeld", "Klassenzimmer"], "Fingerspitzengefühl", "Sentir con la punta de los dedos."),
    { kind: "build", es: "El paso en falso fue saludar a la novia con otro nombre", answer: "Der Fauxpas war, die Braut mit falschem Namen zu begrüßen", extra: ["falscher", "begrüßt", "dem"] },
    { kind: "write", es: "Decí que la mesura se terminó con la tercera copa de vino.", references: ["Die Zurückhaltung endete beim dritten Glas Wein", "Beim dritten Glas Wein endete die Zurückhaltung"] },
    { kind: "dictation", de: "Das Fingerspitzengefühl fehlt vor allem Leuten mit Megafon", es: "El tacto les falta sobre todo a los que tienen megáfono" },
  ], "La cena con la jefa", "Un matrimonio vuelve de una cena", [
    ["f", "Eva", "Du hast meine Chefin gefragt, wann das Baby kommt.", "Le preguntaste a mi jefa para cuándo es el bebé."],
    ["m", "Tom", "Ja, ich wollte freundlich sein.", "Sí, quise ser amable."],
    ["f", "Eva", "Sie ist einundsechzig.", "Tiene sesenta y uno."],
    ["m", "Tom", "Deshalb hat sie den Nachtisch allein gegessen.", "Por eso se comió sola el postre."],
  ], [
    ch("¿Cuál fue el paso en falso de Tom?", ["Creer que la jefa estaba embarazada", "Comerse el postre", "Llegar tarde", "Olvidar su nombre"], "«wann das Baby kommt»"),
    ch("¿Cuántos años tiene la jefa?", ["61", "16", "41", "60"], "«einundsechzig»"),
    tf("Tom quería ofender a la jefa.", false, "«ich wollte freundlich sein»"),
  ]),
  "verantwortung-c1": thema("palabras de la culpa", "🫠", "Sumar palabras sobre errores y disculpas.", ["Estas palabras aparecen en disculpas públicas y privadas."], ["Hacerse cargo."], [
    w("das Versehen", "el descuido", "🙃", "Das Versehen kostete die Firma zwei Millionen Büroklammern.", "El descuido le costó a la empresa dos millones de clips."),
    w("die Unachtsamkeit", "la falta de atención", "🧦", "Die Unachtsamkeit brachte ihm den dritten Strafzettel ein.", "La falta de atención le valió la tercera multa."),
    w("die Schuldzuweisung", "el echarle la culpa a otro", "👉", "Die Schuldzuweisung endete wie immer beim Praktikanten.", "Las culpas, como siempre, terminaron en el pasante."),
  ], [
    cz("Die ___ endete wie immer beim Praktikanten.", "Las culpas, como siempre, terminaron en el pasante.", ["Schuldzuweisung", "Rechnung", "Wohnung", "Heizung"], "Schuldzuweisung", "«jemandem die Schuld zuweisen» = echarle la culpa."),
    cz("Die ___ brachte ihm den dritten Strafzettel ein.", "La falta de atención le valió la tercera multa.", ["Unachtsamkeit", "Geschwindigkeit", "Flüssigkeit", "Müdigkeit"], "Unachtsamkeit", "De «achten auf» = prestar atención, con «un-» delante."),
    { kind: "build", es: "El descuido le costó a la empresa dos millones de clips", answer: "Das Versehen kostete die Firma zwei Millionen Büroklammern", extra: ["der", "Million", "gekostet"] },
    { kind: "write", es: "Decí que las culpas, como siempre, terminaron en el pasante.", references: ["Die Schuldzuweisung endete wie immer beim Praktikanten", "Wie immer endete die Schuldzuweisung beim Praktikanten"] },
    { kind: "dictation", de: "Die Unachtsamkeit brachte ihm den dritten Strafzettel ein", es: "La falta de atención le valió la tercera multa" },
  ], "¿Quién borró todo?", "Una jefa y un pasante", [
    ["f", "Frau Lenz", "Alle Daten sind weg! Wer war das?", "¡Desaparecieron todos los datos! ¿Quién fue?"],
    ["m", "Ben", "Ich nicht. Ich bin erst seit fünf Minuten hier.", "Yo no. Llegué hace cinco minutos."],
    ["f", "Frau Lenz", "Hier. Trinken Sie erst einmal einen Kaffee.", "Tome. Primero tómese un café."],
    ["m", "Ben", "Danke. Ist das hier die Stelle für den Sündenbock?", "Gracias. ¿Este es el puesto de chivo expiatorio?"],
    ["f", "Frau Lenz", "Nein. Aber sie wird gerade frei.", "No. Pero se está por liberar."],
  ], [
    ch("¿Por qué no pudo ser Ben?", ["Acaba de llegar", "No tiene computadora", "Estaba de vacaciones", "Es el jefe"], "«erst seit fünf Minuten hier»"),
    ch("¿Qué se perdió?", ["Todos los datos", "El café", "Las llaves", "Un contrato"], "«Alle Daten sind weg!»"),
    tf("Ben sospecha que lo van a culpar a él.", true, "«die Stelle für den Sündenbock»"),
  ]),
  "prognosen-c1": thema("palabras del futuro", "🛸", "Sumar palabras sobre predecir y equivocarse.", ["Estas palabras aparecen en noticias y sobremesas."], ["Predecir."], [
    w("die Voraussage", "la predicción", "📈", "Die Voraussage stimmte, nur das Jahrhundert war falsch.", "La predicción era correcta, solo el siglo estaba mal."),
    w("die Trendwende", "el cambio de tendencia", "↩️", "Die Trendwende begann mit einer Hose aus Kork.", "El cambio de tendencia empezó con un pantalón de corcho."),
    w("der Schwarzseher", "el pesimista", "🌑", "Der Schwarzseher trägt auch im August einen Regenmantel.", "El pesimista usa piloto también en agosto."),
  ], [
    cz("Der ___ trägt auch im August einen Regenmantel.", "El pesimista usa piloto también en agosto.", ["Schwarzseher", "Fernseher", "Bäcker", "Lautsprecher"], "Schwarzseher", "«schwarzsehen» = ver todo negro."),
    cz("Die ___ begann mit einer Hose aus Kork.", "El cambio de tendencia empezó con un pantalón de corcho.", ["Trendwende", "Energiewende", "Haltestelle", "Jahreszeit"], "Trendwende", "«Wende» = giro."),
    { kind: "build", es: "La predicción era correcta, solo el siglo estaba mal", answer: "Die Voraussage stimmte, nur das Jahrhundert war falsch", extra: ["der", "stimmen", "falsche"] },
    { kind: "write", es: "Decí que el pesimista usa piloto también en agosto.", references: ["Der Schwarzseher trägt auch im August einen Regenmantel", "Auch im August trägt der Schwarzseher einen Regenmantel"] },
    { kind: "dictation", de: "Die Trendwende begann mit einer Hose aus Kork", es: "El cambio de tendencia empezó con un pantalón de corcho" },
  ], "El vecino pesimista", "Dos vecinos charlan en la escalera", [
    ["f", "Frau Aydin", "Was für ein herrlicher Morgen, Herr Klein!", "¡Qué mañana hermosa, señor Klein!"],
    ["m", "Herr Klein", "Noch. Bis Mittag wird es geregnet haben.", "Por ahora. Para el mediodía habrá llovido."],
    ["f", "Frau Aydin", "Sie sind ein Schwarzseher. Der Himmel ist blau!", "Usted es un pesimista. ¡El cielo está azul!"],
    ["m", "Herr Klein", "Eben. Schlimmer kann es für die Wolken nicht laufen.", "Justamente. A las nubes no les puede ir peor."],
  ], [
    ch("¿Qué pronostica Herr Klein?", ["Lluvia antes del mediodía", "Nieve", "Una semana de sol", "Viento a la noche"], "«Bis Mittag wird es geregnet haben»"),
    ch("¿Cómo está el cielo?", ["Azul", "Gris", "Negro", "Con nubes"], "«Der Himmel ist blau!»"),
    tf("Frau Aydin también es pesimista.", false, "«Was für ein herrlicher Morgen»"),
  ]),
};

const F = {
  "zwischentoene-c1": { prompt: "Escribí una postal o un certificado laboral en el que todo suene amable, pero se entienda otra cosa. Después explicá en dos frases qué quisiste decir de verdad.", focus: ["ja mal / stets bemüht", "Zwischen den Zeilen …", "Das heißt eigentlich, dass …"], minSentences: 7 },
  "diplomatie-c1": { prompt: "Un colega te pidió una opinión sincera sobre un proyecto flojo. Escribile un mail formal: qué está bien, qué no funciona, qué cambiarías y por qué, sin ofenderlo.", focus: ["Ich will Ihnen nicht zu nahe treten, aber …", "Das würde ich so nicht …", "Da ist noch Luft nach oben"], minSentences: 7 },
  "verantwortung-c1": { prompt: "Contá un error tuyo (real o inventado) que tuvo consecuencias: qué pasó, qué tendrías que haber hecho, cómo te hiciste cargo y qué aprendiste.", focus: ["Ich hätte … müssen / sollen", "…, weil ich es hätte wissen müssen", "Dafür stehe ich gerade"], minSentences: 7 },
  "prognosen-c1": { prompt: "¿Cómo será tu ciudad en 2050? Escribí un pronóstico: dos cosas que ya habrán cambiado, una que te preocupa, una condición y qué tan seguro estás de cada una.", focus: ["Bis 2050 wird … haben / sein", "Alles deutet auf … hin", "es sei denn, …"], minSentences: 7 },
};

export const PACK_LEBEN_81: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
