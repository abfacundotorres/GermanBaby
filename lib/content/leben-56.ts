// B2: la felicidad, la vigilancia, los derechos de los animales, el cuidado de los mayores.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("glueck-b2", "¿Qué nos hace felices?", "🍀", "B2", "Discutir si la felicidad depende del dinero, la suerte o la actitud.", [
    lesson("b2-gl-zufrieden", "Contento con poco", "Definir la felicidad y poner en duda los consejos fáciles.", "😌", [
      v("Geld allein macht bekanntlich nicht glücklich.", "El dinero solo, como es sabido, no hace feliz.", "💶", "Geld allein macht bekanntlich nicht glücklich. Aber es beruhigt, sagt meine Mutter.", "El dinero solo, como es sabido, no hace feliz. Pero tranquiliza, dice mi mamá."),
      v("Glück lässt sich nicht erzwingen.", "La felicidad no se puede forzar.", "🦋", "Glück lässt sich nicht erzwingen. Meistens kommt es nebenbei.", "La felicidad no se puede forzar. En general llega de costado.", "«sich lassen» + infinitivo: alternativa a la pasiva."),
      v("Wer dankbar ist, lebt oft zufriedener.", "Quien es agradecido suele vivir más contento.", "🙏", "Wer dankbar ist, lebt oft zufriedener. Das behaupten zumindest viele Ratgeber.", "Quien es agradecido suele vivir más contento. Al menos eso sostienen muchos libros de autoayuda."),
      v("An Luxus gewöhnt man sich erstaunlich schnell.", "Al lujo uno se acostumbra asombrosamente rápido.", "🛥️", "An Luxus gewöhnt man sich erstaunlich schnell. Dann will man mehr.", "Al lujo uno se acostumbra asombrosamente rápido. Después quiere más."),
      v("Ständig glücklich sein zu müssen, macht unglücklich.", "Tener que ser feliz todo el tiempo hace infeliz.", "🎭", "Ständig glücklich sein zu müssen, macht unglücklich. Auch Trauer gehört zum Leben.", "Tener que ser feliz todo el tiempo hace infeliz. La tristeza también es parte de la vida."),
      v("Es kommt darauf an, was man daraus macht.", "Depende de lo que uno haga con eso.", "🧩", "Es kommt darauf an, was man daraus macht. Pech haben wir alle einmal.", "Depende de lo que uno haga con eso. Mala suerte tenemos todos alguna vez."),
    ], [
      cz("Glück lässt sich nicht ___.", "La felicidad no se puede forzar.", ["erzwingen", "erzwungen", "zu erzwingen", "erzwang"], "erzwingen", "«sich lassen» + infinitivo sin «zu»."),
      cz("___ Luxus gewöhnt man sich erstaunlich schnell.", "Al lujo uno se acostumbra asombrosamente rápido.", ["An", "Auf", "Mit", "Zu"], "An", "«sich gewöhnen an» + acusativo."),
      cz("Es kommt ___ an, was man daraus macht.", "Depende de lo que uno haga con eso.", ["darauf", "davon", "daran", "dafür"], "darauf", "«es kommt darauf an»."),
      cz("Geld allein macht ___ nicht glücklich.", "El dinero solo, como es sabido, no hace feliz.", ["bekanntlich", "bekannt", "bekannte", "bekannter"], "bekanntlich", "Adverbio: como es sabido."),
      { kind: "build", es: "Quien es agradecido suele vivir más contento", answer: "Wer dankbar ist, lebt oft zufriedener", extra: ["Wenn", "leben", "zufrieden"] },
      { kind: "write", es: "Decí que la felicidad no se puede forzar.", references: ["Glück lässt sich nicht erzwingen", "Glück kann man nicht erzwingen"] },
      { kind: "dictation", de: "An Luxus gewöhnt man sich erstaunlich schnell", es: "Al lujo uno se acostumbra asombrosamente rápido" },
      { kind: "speak", de: "Es kommt darauf an, was man daraus macht", es: "Depende de lo que uno haga con eso" },
    ], "El billete de lotería", "Dos colegas en la pausa", [
      ["f", "Lea", "Was würdest du mit einer Million machen?", "¿Qué harías con un millón?"],
      ["m", "Tom", "Nichts Besonderes. Geld allein macht bekanntlich nicht glücklich.", "Nada especial. El dinero solo, como es sabido, no hace feliz."],
      ["f", "Lea", "Warum spielst du dann jede Woche Lotto?", "¿Y entonces por qué jugás a la lotería todas las semanas?"],
      ["m", "Tom", "Um das wissenschaftlich zu überprüfen.", "Para comprobarlo científicamente."],
      ["f", "Lea", "Und das bisherige Ergebnis?", "¿Y el resultado hasta ahora?"],
      ["m", "Tom", "Kein Geld macht auch nicht glücklich.", "No tener plata tampoco hace feliz."],
    ], [
      ch("¿Qué contradicción señala Lea?", ["Tom juega a la lotería", "Tom gana mucho", "Tom no trabaja", "Tom odia el dinero"], "«Warum spielst du dann jede Woche Lotto?»"),
      ch("¿A qué conclusión llega Tom?", ["Que sin plata tampoco se es feliz", "Que la plata lo es todo", "Que hay que dejar de jugar", "Que es millonario"], "«Kein Geld macht auch nicht glücklich»"),
      tf("Tom ya ganó una vez un millón.", false, "«Kein Geld …»"),
    ], ["«Glück» significa «felicidad» y también «suerte»: «Glück haben» = tener suerte; «glücklich sein» = ser feliz."], []),
  ], "Conducís un programa de radio alemán sobre la felicidad. Tratás de usted. Le preguntás al usuario qué lo hace feliz, qué opina del dinero y de los consejos de autoayuda.", "Guten Abend! Wann waren Sie zuletzt richtig glücklich?", "¡Buenas noches! ¿Cuándo fue la última vez que se sintió feliz de verdad?"),

  unit("ueberwachung-b2", "Cámaras por todos lados", "📹", "B2", "Sopesar seguridad y vida privada.", [
    lesson("b2-uw-kamera", "¿Seguros o vigilados?", "Defender la seguridad o la privacidad con argumentos.", "👁️", [
      v("Der Platz soll künftig mit Kameras überwacht werden.", "La plaza va a ser vigilada con cámaras de ahora en más.", "📹", "Der Platz soll künftig mit Kameras überwacht werden. Die Anwohner sind gespalten.", "La plaza va a ser vigilada con cámaras de ahora en más. Los vecinos están divididos."),
      v("Wer nichts zu verbergen hat, hat nichts zu befürchten.", "Quien no tiene nada que ocultar no tiene nada que temer.", "🤷", "Wer nichts zu verbergen hat, hat nichts zu befürchten. Diesen Satz halte ich für gefährlich.", "Quien no tiene nada que ocultar no tiene nada que temer. Esa frase me parece peligrosa."),
      v("Kameras verhindern kaum Straftaten, helfen aber bei der Aufklärung.", "Las cámaras casi no evitan delitos, pero ayudan a esclarecerlos.", "🔎", "Kameras verhindern kaum Straftaten, helfen aber bei der Aufklärung. So argumentiert die Polizei.", "Las cámaras casi no evitan delitos, pero ayudan a esclarecerlos. Así argumenta la policía."),
      v("Wer sich beobachtet fühlt, verhält sich anders.", "Quien se siente observado se comporta de otra manera.", "👀", "Wer sich beobachtet fühlt, verhält sich anders. Das gilt auch für mich.", "Quien se siente observado se comporta de otra manera. Eso vale también para mí."),
      v("Was mit den Aufnahmen geschieht, ist unklar.", "Qué pasa con las grabaciones no está claro.", "❔", "Was mit den Aufnahmen geschieht, ist unklar. Niemand fühlt sich zuständig.", "Qué pasa con las grabaciones no está claro. Nadie se siente responsable."),
      v("Freiheit und Sicherheit müssen abgewogen werden.", "Hay que sopesar la libertad y la seguridad.", "⚖️", "Freiheit und Sicherheit müssen abgewogen werden. Eine perfekte Lösung gibt es nicht.", "Hay que sopesar la libertad y la seguridad. No existe una solución perfecta."),
    ], [
      cz("Freiheit und Sicherheit müssen ___ werden.", "Hay que sopesar la libertad y la seguridad.", ["abgewogen", "abwägen", "abgewiegt", "abzuwägen"], "abgewogen", "abwägen → abgewogen."),
      cz("Wer nichts zu ___ hat, hat nichts zu befürchten.", "Quien no tiene nada que ocultar no tiene nada que temer.", ["verbergen", "verborgen", "verbirgt", "verbarg"], "verbergen", "«zu» + infinitivo."),
      cz("Wer sich beobachtet ___, verhält sich anders.", "Quien se siente observado se comporta de otra manera.", ["fühlt", "füllt", "fehlt", "fällt"], "fühlt", "«sich fühlen» + participio."),
      cz("Der Platz ___ künftig mit Kameras überwacht werden.", "La plaza va a ser vigilada con cámaras de ahora en más.", ["soll", "hat", "ist", "wurde"], "soll", "Plan de terceros: «sollen»."),
      { kind: "build", es: "Qué pasa con las grabaciones no está claro", answer: "Was mit den Aufnahmen geschieht, ist unklar", extra: ["die", "geschehen", "klar"] },
      { kind: "write", es: "Decí que hay que sopesar la libertad y la seguridad.", references: ["Freiheit und Sicherheit müssen abgewogen werden", "Man muss Freiheit und Sicherheit abwägen"] },
      { kind: "dictation", de: "Wer sich beobachtet fühlt, verhält sich anders", es: "Quien se siente observado se comporta de otra manera" },
      { kind: "speak", de: "Was mit den Aufnahmen geschieht, ist unklar", es: "Qué pasa con las grabaciones no está claro" },
    ], "Reunión de consorcio", "Un vecino propone una cámara", [
      ["m", "Herr Roth", "Ich schlage eine Kamera im Hausflur vor. Wer nichts zu verbergen hat, hat nichts zu befürchten.", "Propongo una cámara en el pasillo del edificio. Quien no tiene nada que ocultar no tiene nada que temer."],
      ["f", "Frau Aydin", "Und was geschieht mit den Aufnahmen?", "¿Y qué pasa con las grabaciones?"],
      ["m", "Herr Roth", "Die schaue ich mir abends in Ruhe an.", "Las miro yo tranquilo a la noche."],
      ["f", "Frau Aydin", "Dann erfahren wir auch, wer nachts seinen Müll vor meine Tür stellt.", "Entonces también vamos a saber quién deja de noche la basura delante de mi puerta."],
      ["m", "Herr Roth", "Freiheit und Sicherheit müssen natürlich abgewogen werden.", "Por supuesto que hay que sopesar la libertad y la seguridad."],
    ], [
      ch("¿Quién miraría las grabaciones?", ["Herr Roth", "La policía", "Una empresa", "Nadie"], "«Die schaue ich mir abends in Ruhe an»"),
      ch("¿Por qué cambia de tono Herr Roth?", ["Probablemente él deja la basura", "Es muy caro", "La policía se opone", "Frau Aydin vota a favor"], "Da marcha atrás apenas se habla de la basura."),
      tf("Frau Aydin acepta la propuesta sin preguntas.", false, "«Und was geschieht mit den Aufnahmen?»"),
    ], ["«überwachen» y «überprüfen» no se separan ni llevan ge-: «Der Platz wird überwacht»."], []),
  ], "Moderás una asamblea de vecinos en Alemania. Tratás de usted. Se vota si poner cámaras en la plaza; le pedís al usuario su opinión y le presentás argumentos contrarios.", "Guten Abend! Sind Sie für oder gegen die Kameras?", "¡Buenas noches! ¿Está a favor o en contra de las cámaras?"),

  unit("tierschutz-b2", "¿Qué les debemos a los animales?", "🐖", "B2", "Debatir la cría de animales, los experimentos y el consumo.", [
    lesson("b2-ts-stall", "El precio de la carne", "Nombrar responsabilidades y contradicciones propias.", "🥩", [
      v("Tiere haben keine Stimme, um sich zu wehren.", "Los animales no tienen voz para defenderse.", "🔇", "Tiere haben keine Stimme, um sich zu wehren. Also müssen wir es tun.", "Los animales no tienen voz para defenderse. Así que tenemos que hacerlo nosotros."),
      v("Billiges Fleisch hat einen hohen Preis.", "La carne barata tiene un precio alto.", "🥩", "Billiges Fleisch hat einen hohen Preis. Nur zahlen ihn andere.", "La carne barata tiene un precio alto. Solo que lo pagan otros."),
      v("Auf Tierversuche ließe sich in vielen Fällen verzichten.", "En muchos casos se podría prescindir de los experimentos con animales.", "🧪", "Auf Tierversuche ließe sich in vielen Fällen verzichten. In der Medizin ist es komplizierter.", "En muchos casos se podría prescindir de los experimentos con animales. En la medicina es más complicado.", "«ließe sich» = Konjunktiv II de «lässt sich»."),
      v("Wir streicheln den Hund und essen das Schwein.", "Acariciamos al perro y nos comemos al chancho.", "🐶", "Wir streicheln den Hund und essen das Schwein. Logisch ist das nicht.", "Acariciamos al perro y nos comemos al chancho. Lógico no es."),
      v("Strengere Regeln treiben die Kosten in die Höhe.", "Reglas más estrictas disparan los costos.", "📈", "Strengere Regeln treiben die Kosten in die Höhe. Davor warnen die Bauern.", "Reglas más estrictas disparan los costos. De eso advierten los productores."),
      v("Ob das den Tieren hilft, sei dahingestellt.", "Si eso ayuda a los animales, está por verse.", "🤔", "Ob das den Tieren hilft, sei dahingestellt. Auf der Packung sieht es gut aus.", "Si eso ayuda a los animales, está por verse. En el envase queda bien."),
    ], [
      cz("Auf Tierversuche ___ sich in vielen Fällen verzichten.", "En muchos casos se podría prescindir de los experimentos con animales.", ["ließe", "lässt es", "ließen", "gelassen"], "ließe", "Posibilidad hipotética: «ließe sich»."),
      cz("Strengere Regeln treiben die Kosten in die ___.", "Reglas más estrictas disparan los costos.", ["Höhe", "Hölle", "Hütte", "Hülle"], "Höhe", "«in die Höhe treiben» = disparar."),
      cz("Ob das den Tieren hilft, ___ dahingestellt.", "Si eso ayuda a los animales, está por verse.", ["sei", "ist es", "wäre", "war"], "sei", "Expresión fija con Konjunktiv I."),
      cz("Tiere haben keine Stimme, ___ sich zu wehren.", "Los animales no tienen voz para defenderse.", ["um", "ohne", "statt", "damit"], "um", "«um … zu»."),
      { kind: "build", es: "La carne barata tiene un precio alto", answer: "Billiges Fleisch hat einen hohen Preis", extra: ["hoher", "Billige", "ein"] },
      { kind: "write", es: "Decí que acariciamos al perro y nos comemos al chancho.", references: ["Wir streicheln den Hund und essen das Schwein", "Den Hund streicheln wir und das Schwein essen wir"] },
      { kind: "dictation", de: "Strengere Regeln treiben die Kosten in die Höhe", es: "Reglas más estrictas disparan los costos" },
      { kind: "speak", de: "Ob das den Tieren hilft, sei dahingestellt", es: "Si eso ayuda a los animales, está por verse" },
    ], "En la góndola de la carne", "Una pareja hace las compras", [
      ["f", "Eva", "Drei Euro für ein ganzes Huhn? Billiges Fleisch hat einen hohen Preis.", "¿Tres euros por un pollo entero? La carne barata tiene un precio alto."],
      ["m", "Max", "Hier steht aber «vom glücklichen Bauernhof».", "Pero acá dice «de la granja feliz»."],
      ["f", "Eva", "Ob das den Tieren hilft, sei dahingestellt.", "Si eso ayuda a los animales, está por verse."],
      ["m", "Max", "Gut, dann nehmen wir das Gemüse. Und unsere Katze?", "Bueno, entonces llevamos verdura. ¿Y nuestra gata?"],
      ["f", "Eva", "Erklär du es ihr.", "Explicáselo vos."],
    ], [
      ch("¿Qué le molesta a Eva?", ["Que el pollo sea tan barato", "Que no haya verdura", "Que sea muy caro", "Que esté vencido"], "«Drei Euro für ein ganzes Huhn?»"),
      ch("¿Qué opina de la frase del envase?", ["Que no garantiza nada", "Que es verdad", "Que es ilegal", "Que es graciosa"], "«sei dahingestellt»"),
      tf("Terminan llevando el pollo.", false, "«dann nehmen wir das Gemüse»"),
    ], ["«verzichten auf» y «sich wehren gegen»: aprendé el verbo siempre con su preposición."], []),
  ], "Sos un/a activista alemán/a por los animales en un puesto en la calle. Tratás de usted. Le preguntás al usuario por sus hábitos y discutís la cría, los precios y los experimentos.", "Guten Tag! Haben Sie kurz Zeit? Wie oft essen Sie Fleisch?", "¡Buen día! ¿Tiene un minuto? ¿Cada cuánto come carne?"),

  unit("pflege-b2", "Cuidar a los mayores", "🧓", "B2", "Hablar del cuidado de los padres, la culpa y las residencias.", [
    lesson("b2-pf-eltern", "¿Quién cuida a papá?", "Plantear una decisión familiar difícil con tacto.", "🤝", [
      v("Mein Vater kommt allein nicht mehr zurecht.", "Mi papá ya no se arregla solo.", "👴", "Mein Vater kommt allein nicht mehr zurecht. Gestern hat er den Herd angelassen.", "Mi papá ya no se arregla solo. Ayer dejó la cocina prendida."),
      v("Ins Heim zu gehen, kommt für ihn nicht infrage.", "Ir a una residencia, para él, está descartado.", "🏠", "Ins Heim zu gehen, kommt für ihn nicht infrage. Er will in seinem Haus bleiben.", "Ir a una residencia, para él, está descartado. Quiere quedarse en su casa."),
      v("Die Pflege bleibt meist an den Töchtern hängen.", "El cuidado suele recaer en las hijas.", "👩", "Die Pflege bleibt meist an den Töchtern hängen. Auch bei uns war das so.", "El cuidado suele recaer en las hijas. En nuestra familia también fue así."),
      v("Ich stoße langsam an meine Grenzen.", "De a poco estoy llegando a mi límite.", "🧱", "Ich stoße langsam an meine Grenzen. Seit Monaten schlafe ich kaum.", "De a poco estoy llegando a mi límite. Hace meses que casi no duermo."),
      v("Es fehlt überall an ausgebildetem Personal.", "En todos lados falta personal capacitado.", "🩺", "Es fehlt überall an ausgebildetem Personal. Die Wartelisten sind lang.", "En todos lados falta personal capacitado. Las listas de espera son largas.", "«es fehlt an» + dativo."),
      v("Hilfe anzunehmen ist kein Zeichen von Schwäche.", "Aceptar ayuda no es señal de debilidad.", "🫱", "Hilfe anzunehmen ist kein Zeichen von Schwäche. Das musste ich erst lernen.", "Aceptar ayuda no es señal de debilidad. Eso lo tuve que aprender."),
    ], [
      cz("Es fehlt überall ___ ausgebildetem Personal.", "En todos lados falta personal capacitado.", ["an", "von", "mit", "für"], "an", "«es fehlt an» + dativo."),
      cz("Mein Vater kommt allein nicht mehr ___.", "Mi papá ya no se arregla solo.", ["zurecht", "zurück", "zusammen", "herein"], "zurecht", "«zurechtkommen» = arreglárselas."),
      cz("Ich stoße langsam ___ meine Grenzen.", "De a poco estoy llegando a mi límite.", ["an", "auf", "in", "über"], "an", "«an seine Grenzen stoßen»."),
      cz("Ins Heim zu gehen, kommt für ihn nicht ___.", "Ir a una residencia, para él, está descartado.", ["infrage", "zustande", "zugute", "abhanden"], "infrage", "«nicht infrage kommen» = estar descartado."),
      { kind: "build", es: "El cuidado suele recaer en las hijas", answer: "Die Pflege bleibt meist an den Töchtern hängen", extra: ["die", "Tochter", "hängt"] },
      { kind: "write", es: "Decí que tu papá ya no se arregla solo.", references: ["Mein Vater kommt allein nicht mehr zurecht", "Mein Vater kommt nicht mehr allein zurecht"] },
      { kind: "dictation", de: "Ich stoße langsam an meine Grenzen", es: "De a poco estoy llegando a mi límite" },
      { kind: "speak", de: "Hilfe anzunehmen ist kein Zeichen von Schwäche", es: "Aceptar ayuda no es señal de debilidad" },
    ], "Hermanos en la cocina", "Una hermana y un hermano", [
      ["f", "Lea", "Papa kommt allein nicht mehr zurecht. Und ich stoße langsam an meine Grenzen.", "Papá ya no se arregla solo. Y yo de a poco estoy llegando a mi límite."],
      ["m", "Jan", "Ins Heim zu gehen, kommt für ihn aber nicht infrage.", "Pero ir a una residencia, para él, está descartado."],
      ["f", "Lea", "Ich weiß. Deshalb habe ich einen Plan gemacht: Du kommst dienstags und am Wochenende.", "Ya sé. Por eso hice un plan: vos venís los martes y los fines de semana."],
      ["m", "Jan", "Ich wohne vierhundert Kilometer entfernt.", "Yo vivo a cuatrocientos kilómetros."],
      ["f", "Lea", "Dann bezahlst du jemanden, der hier wohnt.", "Entonces le pagás a alguien que viva acá."],
    ], [
      ch("¿Qué le pasa a Lea?", ["Está agotada", "Se quiere mudar", "Está enojada con el padre", "Busca trabajo"], "«ich stoße langsam an meine Grenzen»"),
      ch("¿Qué alternativa le da a Jan?", ["Pagar a alguien", "Mudarse con el padre", "Vender la casa", "Llamar todos los días"], "«Dann bezahlst du jemanden, der hier wohnt»"),
      tf("Al padre le gustaría ir a una residencia.", false, "«kommt für ihn aber nicht infrage»"),
    ], ["Un infinitivo con «zu» puede ser sujeto: «Hilfe anzunehmen ist kein Zeichen von Schwäche»."], []),
  ], "Asesorás a familias sobre el cuidado de mayores en Alemania. Tratás de usted, con mucho tacto. Le preguntás al usuario por la situación de un familiar y qué ayuda aceptaría la familia.", "Guten Tag! Um wen machen Sie sich Sorgen?", "¡Buen día! ¿Por quién está preocupado/a?"),
];

const R: Record<string, Lesson> = {
  "glueck-b2": reading("Der Glückspilz", "Leer sobre un hombre que ganó la lotería.", [], [], "Zwei Millionen und ein Garten",
    ["Herr Said gewann vor zehn Jahren zwei Millionen. Im ersten Jahr kaufte er ein Boot, drei Autos und eine Uhr, die er sich nie anzusehen traute. An Luxus gewöhnt man sich erstaunlich schnell, sagt er heute. Nach zwei Jahren war er reich, gelangweilt und stritt mit seinen Brüdern über Geld.", "Dann starb seine Großmutter und hinterließ ihm ihren kleinen Garten. Eigentlich wollte er ihn verkaufen. Stattdessen pflanzte er Tomaten. Sie wurden klein und sauer, aber er schenkte sie stolz allen Nachbarn. Inzwischen hat er Boot und Autos verkauft. Geld allein macht bekanntlich nicht glücklich, sagen die Leute gern. «Stimmt», antwortet Herr Said, «aber es ist angenehmer, das mit Geld herauszufinden.»"],
    ["Hace diez años, el señor Said ganó dos millones. En el primer año se compró un barco, tres autos y un reloj que nunca se animaba a mirar. Al lujo uno se acostumbra asombrosamente rápido, dice hoy. A los dos años era rico, estaba aburrido y se peleaba con sus hermanos por plata.", "Entonces murió su abuela y le dejó su pequeño jardín. En realidad lo quería vender. En lugar de eso plantó tomates. Salieron chicos y ácidos, pero se los regaló orgulloso a todos los vecinos. Mientras tanto vendió el barco y los autos. El dinero solo, como es sabido, no hace feliz, le gusta decir a la gente. «Es cierto», contesta el señor Said, «pero es más agradable descubrirlo con dinero»."],
    [ch("¿Cómo estaba a los dos años de ganar?", ["Rico y aburrido", "Pobre y feliz", "Enfermo", "Casado"], "«reich, gelangweilt»"),
     ch("¿Qué heredó de su abuela?", ["Un jardín", "Una casa", "Un barco", "Un reloj"], "«ihren kleinen Garten»"),
     ch("¿Qué piensa del dicho popular?", ["Que es cierto, pero con ironía", "Que es mentira", "Que no lo entiende", "Que lo inventó su abuela"], "«Stimmt, aber es ist angenehmer …»"),
     tf("Los tomates salieron perfectos.", false, "«Sie wurden klein und sauer»"),
     tf("Vendió los autos.", true, "«hat er Boot und Autos verkauft»"),
     tf("La plata mejoró la relación con sus hermanos.", false, "«stritt mit seinen Brüdern über Geld»")]),
  "ueberwachung-b2": reading("Die Kamera am Marktplatz", "Leer sobre una plaza vigilada.", [], [], "Hundert Augen",
    ["Als der Marktplatz künftig mit Kameras überwacht werden sollte, war die Stadt gespalten. Die einen sagten, wer nichts zu verbergen habe, habe nichts zu befürchten. Die anderen fragten, was mit den Aufnahmen geschehe. Nach langem Streit wurden acht Kameras aufgehängt.", "Ein Jahr später legte die Stadt einen Bericht vor. Die Zahl der Diebstähle war kaum gesunken, nur fanden sie jetzt eine Straße weiter statt. Aufgeklärt wurde immerhin ein Fall: Jemand hatte jede Nacht heimlich die Blumen am Brunnen gegossen. Es war der Bürgermeister, der schlecht schlief. Wer sich beobachtet fühlt, verhält sich anders, sagt man. Er gießt weiter, aber jetzt winkt er dabei."],
    ["Cuando la plaza del mercado iba a ser vigilada con cámaras, la ciudad estaba dividida. Unos decían que quien no tiene nada que ocultar no tiene nada que temer. Los otros preguntaban qué pasaba con las grabaciones. Después de una larga pelea se colgaron ocho cámaras.", "Un año después, la ciudad presentó un informe. La cantidad de robos casi no había bajado, solo que ahora ocurrían una calle más allá. Por lo menos se esclareció un caso: alguien regaba todas las noches, en secreto, las flores de la fuente. Era el intendente, que dormía mal. Quien se siente observado se comporta de otra manera, dicen. Él sigue regando, pero ahora, mientras tanto, saluda."],
    [ch("¿Qué pasó con los robos?", ["Se trasladaron a otra calle", "Desaparecieron", "Se duplicaron", "Se esclarecieron todos"], "«eine Straße weiter»"),
     ch("¿Qué caso se resolvió?", ["Quién regaba las flores", "Quién robaba bicicletas", "Quién rompió la fuente", "Quién pintó la pared"], "«heimlich die Blumen am Brunnen gegossen»"),
     ch("¿Qué cambió en el intendente?", ["Ahora saluda a la cámara", "Dejó de regar", "Renunció", "Duerme mejor"], "«jetzt winkt er dabei»"),
     tf("Toda la ciudad estaba a favor de las cámaras.", false, "«war die Stadt gespalten»"),
     tf("Se colgaron ocho cámaras.", true, "«acht Kameras»"),
     tf("El informe demuestra que las cámaras casi eliminaron el delito.", false, "«kaum gesunken»")]),
  "tierschutz-b2": reading("Das Schwein, das blieb", "Leer sobre un productor que cambió de idea.", [], [], "Ein Schwein namens Karl",
    ["Herr Neumann hielt vierzig Jahre lang Schweine, bis eines Tages eins vom Wagen sprang und nach Hause lief. Drei Kilometer, über zwei Straßen. Seine Enkelin nannte es Karl. Von da an konnte Herr Neumann es nicht mehr verkaufen. «Vorher waren es Schweine», sagt er, «danach war es Karl.»", "Heute hält er weniger Tiere, sie haben mehr Platz, und das Fleisch kostet das Doppelte. Strengere Regeln treiben die Kosten in die Höhe, das weiß er besser als jeder andere. Manche Kunden sind geblieben, andere nicht. Billiges Fleisch habe einen hohen Preis, erklärt er ihnen. Karl liegt meistens in der Sonne. Ob er ahnt, was er ausgelöst hat, sei dahingestellt."],
    ["El señor Neumann crió chanchos durante cuarenta años, hasta que un día uno saltó del camión y volvió corriendo a casa. Tres kilómetros, cruzando dos rutas. Su nieta le puso Karl. Desde entonces, el señor Neumann ya no lo pudo vender. «Antes eran chanchos», dice, «después era Karl».", "Hoy cría menos animales, tienen más lugar y la carne cuesta el doble. Reglas más estrictas disparan los costos; eso lo sabe mejor que nadie. Algunos clientes se quedaron, otros no. La carne barata tiene un precio alto, les explica. Karl está casi siempre echado al sol. Si intuye lo que desencadenó, está por verse."],
    [ch("¿Qué hizo el chancho?", ["Saltó del camión y volvió", "Salvó a la nieta", "Se escondió en el bosque", "Mordió a un cliente"], "«vom Wagen sprang und nach Hause lief»"),
     ch("¿Qué cambió al ponerle nombre?", ["Ya no lo pudo vender", "Subió de precio", "Lo regaló", "Se enfermó"], "«konnte Herr Neumann es nicht mehr verkaufen»"),
     ch("¿Cómo trabaja hoy?", ["Con menos animales y más espacio", "Con más animales", "Ya no cría animales", "Solo vende verdura"], "«weniger Tiere, sie haben mehr Platz»"),
     tf("La carne cuesta lo mismo que antes.", false, "«kostet das Doppelte»"),
     tf("Perdió a una parte de los clientes.", true, "«Manche Kunden sind geblieben, andere nicht»"),
     tf("Karl fue vendido al año siguiente.", false, "«Karl liegt meistens in der Sonne»")]),
  "pflege-b2": reading("Die Mitbewohnerin", "Leer sobre una convivencia poco común.", [], [], "Zimmer gegen Hilfe",
    ["Als Frau Lenz mit einundachtzig allein nicht mehr zurechtkam, stand ihre Familie vor einer schwierigen Entscheidung. Ins Heim zu gehen, kam für sie nicht infrage. Ihre Tochter stieß an ihre Grenzen, und für einen Pflegedienst gab es eine lange Warteliste. Da las der Enkel von einem Projekt: Studierende wohnen günstig bei alten Menschen und helfen im Alltag.", "So zog Pablo ein, vierundzwanzig, Student aus Madrid. Er kauft ein, wechselt Glühbirnen und kocht mittwochs. Pflegen darf und soll er nicht, dafür kommt inzwischen eine Fachkraft. Frau Lenz verbessert seine Hausarbeiten, manchmal bis Mitternacht. Neulich rief die Tochter besorgt an, weil niemand ans Telefon ging. Die beiden waren im Kino gewesen. «Hilfe anzunehmen ist kein Zeichen von Schwäche», sagt Frau Lenz. «Das habe ich Pablo mühsam beigebracht.»"],
    ["Cuando la señora Lenz, con ochenta y un años, ya no se arreglaba sola, su familia estaba ante una decisión difícil. Ir a una residencia, para ella, estaba descartado. Su hija estaba llegando a su límite, y para el servicio de cuidados había una larga lista de espera. Entonces el nieto leyó sobre un proyecto: estudiantes viven barato en casa de gente mayor y ayudan en el día a día.", "Así se mudó Pablo, veinticuatro años, estudiante de Madrid. Hace las compras, cambia lamparitas y cocina los miércoles. No puede ni debe hacer tareas de cuidado; para eso ahora viene una profesional. La señora Lenz le corrige los trabajos de la facultad, a veces hasta la medianoche. Hace poco, la hija llamó preocupada porque nadie atendía el teléfono. Los dos habían ido al cine. «Aceptar ayuda no es señal de debilidad», dice la señora Lenz. «Me costó mucho enseñárselo a Pablo»."],
    [ch("¿Quién descubrió el proyecto?", ["El nieto", "La hija", "Pablo", "El médico"], "«Da las der Enkel von einem Projekt»"),
     ch("¿Qué NO hace Pablo?", ["Tareas de cuidado médico", "Las compras", "Cocinar los miércoles", "Cambiar lamparitas"], "«Pflegen darf und soll er nicht»"),
     ch("¿Por qué nadie atendía el teléfono?", ["Estaban en el cine", "Estaban durmiendo", "No funcionaba", "Estaban en el hospital"], "«Die beiden waren im Kino gewesen»"),
     tf("La ayuda va en una sola dirección.", false, "Ella le corrige los trabajos."),
     tf("Había lugar inmediato en el servicio de cuidados.", false, "«eine lange Warteliste»"),
     tf("Frau Lenz se negaba a ir a una residencia.", true, "«kam für sie nicht infrage»")]),
};

const P: Record<string, Lesson> = {
  "glueck-b2": practice("felicidad y suerte", "Repasar el tema con situaciones nuevas.", [
    pcz("Das Problem lässt sich leicht ___.", "El problema se puede resolver fácilmente.", ["lösen", "gelöst", "zu lösen", "löst"], "lösen", "«sich lassen» + infinitivo."),
    pcz("Ich habe mich ___ den Lärm gewöhnt.", "Me acostumbré al ruido.", ["an", "auf", "mit", "zu"], "an", "«sich gewöhnen an» + acusativo."),
    pcz("Es kommt ___ an, wie viel Zeit wir haben.", "Depende de cuánto tiempo tengamos.", ["darauf", "davon", "daran", "darüber"], "darauf", "«es kommt darauf an»."),
    qz("«Da hast du aber Glück gehabt!» significa…", ["Tuviste suerte", "Fuiste feliz", "Ganaste plata", "Lo hiciste bien"], "Tuviste suerte", "«Glück haben» = tener suerte."),
    { kind: "build", es: "El dinero solo, como es sabido, no hace feliz", answer: "Geld allein macht bekanntlich nicht glücklich", extra: ["Glück", "machen", "bekannt"] },
    { kind: "write", es: "Decí que al lujo uno se acostumbra asombrosamente rápido.", references: ["An Luxus gewöhnt man sich erstaunlich schnell", "Man gewöhnt sich erstaunlich schnell an Luxus"] },
    { kind: "dictation", de: "Ständig glücklich sein zu müssen, macht unglücklich", es: "Tener que ser feliz todo el tiempo hace infeliz" },
    { kind: "speak", de: "Wer dankbar ist, lebt oft zufriedener", es: "Quien es agradecido suele vivir más contento" },
  ], "El diario de gratitud", "Una pareja a la noche", [
    ["f", "Eva", "Ich schreibe jeden Abend drei Dinge auf, für die ich dankbar bin.", "Todas las noches anoto tres cosas por las que estoy agradecida."],
    ["m", "Jan", "Und? Bin ich dabei?", "¿Y? ¿Estoy yo?"],
    ["f", "Eva", "Am Montag standest du auf Platz drei.", "El lunes estabas en el tercer puesto."],
    ["m", "Jan", "Hinter wem?", "¿Detrás de quién?"],
    ["f", "Eva", "Hinter der neuen Matratze und dem Käsekuchen.", "Detrás del colchón nuevo y de la torta de queso."],
  ], [
    ch("¿Qué hace Eva todas las noches?", ["Anota motivos de gratitud", "Lee un libro de autoayuda", "Hace torta", "Llama a su mamá"], "«drei Dinge auf, für die ich dankbar bin»"),
    ch("¿Qué estaba en primer lugar el lunes?", ["El colchón", "Jan", "El trabajo", "La torta"], "«Hinter der neuen Matratze und dem Käsekuchen»"),
    tf("Jan ocupaba el primer puesto.", false, "«auf Platz drei»"),
  ]),
  "ueberwachung-b2": practice("vigilancia y privacidad", "Repasar el debate con situaciones nuevas.", [
    pcz("Die Vorteile müssen gegen die Kosten ___ werden.", "Hay que sopesar las ventajas y los costos.", ["abgewogen", "abwägen", "abzuwägen", "abgewogene"], "abgewogen", "Participio de «abwägen»."),
    pcz("Sie ___ sich in der neuen Stadt sehr allein.", "Se siente muy sola en la ciudad nueva.", ["fühlt", "füllt", "fehlt", "fällt"], "fühlt", "«sich fühlen»."),
    pcz("Hier ___ bald eine Brücke gebaut werden.", "Acá está previsto construir pronto un puente.", ["soll", "hat", "ist", "wurde"], "soll", "Plan: «sollen» + pasiva."),
    qz("¿Qué critica quien rechaza el «Ich habe nichts zu verbergen»?", ["Que la privacidad vale aunque no ocultes nada", "Que todos cometen delitos", "Que las cámaras son caras", "Que la policía no trabaja"], "Que la privacidad vale aunque no ocultes nada", "El argumento confunde privacidad con culpa."),
    { kind: "build", es: "Quien se siente observado se comporta de otra manera", answer: "Wer sich beobachtet fühlt, verhält sich anders", extra: ["beobachten", "ihm", "andere"] },
    { kind: "write", es: "Decí que no está claro qué pasa con las grabaciones.", references: ["Was mit den Aufnahmen geschieht, ist unklar", "Es ist unklar, was mit den Aufnahmen geschieht"] },
    { kind: "dictation", de: "Freiheit und Sicherheit müssen abgewogen werden", es: "Hay que sopesar la libertad y la seguridad" },
    { kind: "speak", de: "Der Platz soll künftig mit Kameras überwacht werden", es: "La plaza va a ser vigilada con cámaras de ahora en más" },
  ], "El timbre con cámara", "Dos vecinos en la escalera", [
    ["m", "Tom", "Warum winken Sie immer meiner Klingel zu, Frau Beck?", "¿Por qué siempre saluda a mi timbre, señora Beck?"],
    ["f", "Frau Beck", "Weil sie eine Kamera hat. Wer sich beobachtet fühlt, verhält sich anders.", "Porque tiene una cámara. Quien se siente observado se comporta de otra manera."],
    ["m", "Tom", "Sie nimmt doch nur auf, wenn jemand klingelt.", "Pero si solo graba cuando alguien toca."],
    ["f", "Frau Beck", "Dann schauen Sie mal nach, wer gestern Ihr Paket gegessen hat.", "Entonces fíjese quién se comió ayer su paquete."],
    ["m", "Tom", "Gegessen?", "¿Se lo comió?"],
  ], [
    ch("¿Por qué saluda Frau Beck al timbre?", ["Tiene una cámara", "Ve mal", "Está contenta", "Busca a Tom"], "«Weil sie eine Kamera hat»"),
    ch("¿Qué insinúa sobre el paquete?", ["Que contenía comida y alguien se la comió", "Que está en su casa", "Que se perdió en el correo", "Que era para ella"], "«wer gestern Ihr Paket gegessen hat»"),
    tf("Según Tom, la cámara graba todo el tiempo.", false, "«nur auf, wenn jemand klingelt»"),
  ]),
  "tierschutz-b2": practice("derechos de los animales", "Repasar el debate con situaciones nuevas.", [
    pcz("Das ___ sich mit etwas Geduld ändern.", "Eso se podría cambiar con algo de paciencia.", ["ließe", "ließen", "lasse es", "gelassen"], "ließe", "«ließe sich» = se podría."),
    pcz("Der Krieg treibt die Preise in die ___.", "La guerra dispara los precios.", ["Höhe", "Hölle", "Hitze", "Hütte"], "Höhe", "«in die Höhe treiben»."),
    pcz("Er wehrt sich ___ die Vorwürfe.", "Se defiende de las acusaciones.", ["gegen", "vor", "an", "um"], "gegen", "«sich wehren gegen» + acusativo."),
    qz("«Ob das stimmt, sei dahingestellt.» El hablante…", ["lo pone en duda", "lo confirma", "lo promete", "lo prohíbe"], "lo pone en duda", "Lo deja abierto, con escepticismo."),
    { kind: "build", es: "Los animales no tienen voz para defenderse", answer: "Tiere haben keine Stimme, um sich zu wehren", extra: ["damit", "kein", "ohne"] },
    { kind: "write", es: "Decí que la carne barata tiene un precio alto.", references: ["Billiges Fleisch hat einen hohen Preis", "Das billige Fleisch hat einen hohen Preis"] },
    { kind: "dictation", de: "Auf Tierversuche ließe sich in vielen Fällen verzichten", es: "En muchos casos se podría prescindir de los experimentos con animales" },
    { kind: "speak", de: "Wir streicheln den Hund und essen das Schwein", es: "Acariciamos al perro y nos comemos al chancho" },
  ], "Cena con sobrina vegana", "Un tío y su sobrina", [
    ["f", "Mia", "Onkel Max, seit drei Wochen esse ich nichts mehr vom Tier.", "Tío Max, hace tres semanas que no como nada de origen animal."],
    ["m", "Max", "Respekt. Und was isst du heute?", "Mis respetos. ¿Y hoy qué comés?"],
    ["f", "Mia", "Nudeln mit Tomaten. Wir streicheln den Hund und essen das Schwein, findest du das logisch?", "Fideos con tomate. Acariciamos al perro y nos comemos al chancho, ¿te parece lógico?"],
    ["m", "Max", "Nein. Aber wehe, du streichelst mein Schnitzel.", "No. Pero ojo con acariciar mi milanesa."],
  ], [
    ch("¿Desde cuándo Mia no come productos animales?", ["Hace tres semanas", "Hace tres años", "Desde ayer", "Desde siempre"], "«seit drei Wochen»"),
    ch("¿Cómo reacciona Max al argumento?", ["Le da la razón, pero sigue comiendo carne", "Se enoja", "Se hace vegano", "No lo entiende"], "«Nein. Aber wehe …»"),
    tf("Max dice que la contradicción le parece lógica.", false, "«findest du das logisch?» – «Nein»"),
  ]),
  "pflege-b2": practice("cuidados", "Repasar decisiones familiares con situaciones nuevas.", [
    pcz("Kommst du mit der neuen Maschine ___?", "¿Te arreglás con la máquina nueva?", ["zurecht", "zurück", "zusammen", "herein"], "zurecht", "«zurechtkommen mit»."),
    pcz("Uns fehlt es ___ Zeit, nicht an Ideen.", "Nos falta tiempo, no ideas.", ["an", "von", "für", "mit"], "an", "«es fehlt jemandem an»."),
    pcz("Ein Umzug kommt für uns nicht ___.", "Una mudanza, para nosotros, está descartada.", ["infrage", "zugute", "zustande", "abhanden"], "infrage", "«nicht infrage kommen»."),
    qz("«Das bleibt wieder an mir hängen!» ¿Qué expresa?", ["Que otra vez le toca a él o ella", "Que algo se cayó", "Que está contento", "Que se quedó encerrado"], "Que otra vez le toca a él o ella", "Queja por un reparto injusto."),
    { kind: "build", es: "En todos lados falta personal capacitado", answer: "Es fehlt überall an ausgebildetem Personal", extra: ["ausgebildetes", "fehlen", "von"] },
    { kind: "write", es: "Decí que aceptar ayuda no es señal de debilidad.", references: ["Hilfe anzunehmen ist kein Zeichen von Schwäche", "Es ist kein Zeichen von Schwäche, Hilfe anzunehmen"] },
    { kind: "dictation", de: "Ins Heim zu gehen, kommt für ihn nicht infrage", es: "Ir a una residencia, para él, está descartado" },
    { kind: "speak", de: "Mein Vater kommt allein nicht mehr zurecht", es: "Mi papá ya no se arregla solo" },
  ], "El andador nuevo", "Un abuelo y su nieta", [
    ["f", "Mia", "Opa, warum steht der Rollator im Keller?", "Abuelo, ¿por qué está el andador en el sótano?"],
    ["m", "Opa", "Der ist für alte Leute.", "Es para viejos."],
    ["f", "Mia", "Du bist neunundachtzig. Hilfe anzunehmen ist kein Zeichen von Schwäche.", "Tenés ochenta y nueve. Aceptar ayuda no es señal de debilidad."],
    ["m", "Opa", "Kann man da eine Hupe anbauen?", "¿Se le puede poner una bocina?"],
    ["f", "Mia", "Sogar eine sehr laute.", "Una muy fuerte, incluso."],
  ], [
    ch("¿Por qué el abuelo no usa el andador?", ["Cree que es para viejos", "Está roto", "Es muy pesado", "Lo perdió"], "«Der ist für alte Leute»"),
    ch("¿Qué podría convencerlo?", ["Una bocina", "Otro color", "Un médico", "Un descuento"], "«Kann man da eine Hupe anbauen?»"),
    tf("El abuelo tiene noventa y ocho años.", false, "«neunundachtzig» = 89"),
  ]),
};

const L: Record<string, Lesson> = {
  "glueck-b2": listening("una entrevista sobre la felicidad", "Seguir una entrevista larga con una investigadora.", "En la radio", "Un periodista y una investigadora", [
    ["m", "Herr Roth", "Frau Lenz, Sie erforschen seit zwanzig Jahren das Glück. Sind Sie glücklich?", "Señora Lenz, usted investiga la felicidad hace veinte años. ¿Es feliz?"],
    ["f", "Frau Lenz", "Meistens zufrieden. Glücklich ist man eher für Augenblicke.", "Casi siempre estoy contenta. Feliz se es más bien por momentos."],
    ["m", "Herr Roth", "Geld allein macht bekanntlich nicht glücklich. Stimmt das?", "El dinero solo, como es sabido, no hace feliz. ¿Es así?"],
    ["f", "Frau Lenz", "Wer zu wenig hat, leidet. Aber an Luxus gewöhnt man sich erstaunlich schnell.", "Quien tiene demasiado poco sufre. Pero al lujo uno se acostumbra asombrosamente rápido."],
    ["m", "Herr Roth", "Was hilft dann wirklich?", "¿Y entonces qué ayuda de verdad?"],
    ["f", "Frau Lenz", "Vor allem andere Menschen. Gute Beziehungen zählen mehr als ein großes Haus.", "Sobre todo, otras personas. Las buenas relaciones cuentan más que una casa grande."],
    ["m", "Herr Roth", "Es gibt unzählige Ratgeber. Nützen die etwas?", "Hay innumerables libros de autoayuda. ¿Sirven de algo?"],
    ["f", "Frau Lenz", "Den Verlagen auf jeden Fall. Ständig glücklich sein zu müssen, macht nämlich unglücklich.", "A las editoriales, seguro. Es que tener que ser feliz todo el tiempo hace infeliz."],
    ["m", "Herr Roth", "Darf man also auch schlechte Laune haben?", "¿O sea que uno puede estar de mal humor?"],
    ["f", "Frau Lenz", "Unbedingt. Sonst merkt man die gute gar nicht.", "Por supuesto. Si no, el bueno ni se nota."],
    ["m", "Herr Roth", "Meine Frau wird sich über diesen Satz freuen.", "Mi mujer se va a alegrar con esa frase."],
    ["f", "Frau Lenz", "Oder Sie. Es kommt darauf an, wer gerade schlechte Laune hat.", "O usted. Depende de quién esté de mal humor en ese momento."],
  ], [
    ch("¿Cómo se describe la investigadora?", ["Contenta casi siempre", "Feliz todo el tiempo", "Infeliz", "Aburrida"], "«Meistens zufrieden»"),
    ch("¿Qué es lo que más ayuda, según ella?", ["Las buenas relaciones", "Una casa grande", "El dinero", "Los libros"], "«Vor allem andere Menschen»"),
    ch("¿A quién le sirven seguro los libros de autoayuda?", ["A las editoriales", "A los lectores", "A los médicos", "A nadie"], "«Den Verlagen auf jeden Fall»"),
    ch("¿Qué opina del mal humor?", ["Que tiene su lugar", "Que hay que evitarlo", "Que es una enfermedad", "Que viene del trabajo"], "«Sonst merkt man die gute gar nicht»"),
    tf("Según ella, tener muy poco dinero no influye.", false, "«Wer zu wenig hat, leidet»"),
    tf("Investiga el tema hace veinte años.", true, "«seit zwanzig Jahren»"),
  ]),
  "ueberwachung-b2": listening("un debate sobre cámaras", "Seguir un debate largo entre una abogada y un político.", "En un debate público", "Un concejal y una abogada", [
    ["m", "Herr Neumann", "Der Bahnhofsplatz soll künftig mit Kameras überwacht werden. Die Bürger wünschen sich das.", "La plaza de la estación va a ser vigilada con cámaras de ahora en más. Los ciudadanos lo quieren."],
    ["f", "Frau Beck", "Manche Bürger. Kameras verhindern kaum Straftaten, helfen aber bei der Aufklärung.", "Algunos ciudadanos. Las cámaras casi no evitan delitos, pero ayudan a esclarecerlos."],
    ["m", "Herr Neumann", "Das ist doch schon etwas!", "¡Pero eso ya es algo!"],
    ["f", "Frau Beck", "Sicher. Nur: Wie lange werden die Bilder gespeichert?", "Claro. Solo que: ¿cuánto tiempo se guardan las imágenes?"],
    ["m", "Herr Neumann", "Drei Tage. Danach werden sie automatisch gelöscht.", "Tres días. Después se borran automáticamente."],
    ["f", "Frau Beck", "Und wer kontrolliert, ob das wirklich geschieht?", "¿Y quién controla que eso pase de verdad?"],
    ["m", "Herr Neumann", "Dafür sind Sie doch da, Frau Beck.", "Para eso está usted, señora Beck."],
    ["f", "Frau Beck", "Mein Vorschlag wäre bessere Beleuchtung. Die kostet weniger und beobachtet niemanden.", "Mi propuesta sería una mejor iluminación. Cuesta menos y no observa a nadie."],
    ["m", "Herr Neumann", "Licht hält keinen Dieb auf.", "La luz no detiene a ningún ladrón."],
    ["f", "Frau Beck", "Eine Kamera auch nicht. Sie filmt ihn nur dabei.", "Una cámara tampoco. Solo lo filma mientras tanto."],
    ["m", "Herr Neumann", "Dann machen wir eben beides: Licht und Kameras.", "Entonces hacemos las dos cosas: luz y cámaras."],
    ["f", "Frau Beck", "Freiheit und Sicherheit müssen abgewogen werden, Herr Neumann, nicht addiert.", "Hay que sopesar la libertad y la seguridad, señor Neumann, no sumarlas."],
  ], [
    ch("¿Qué lugar se quiere vigilar?", ["La plaza de la estación", "Una escuela", "Un parque", "El ayuntamiento"], "«Der Bahnhofsplatz»"),
    ch("¿Cuánto se guardan las imágenes?", ["Tres días", "Treinta días", "Un año", "Tres semanas"], "«Drei Tage»"),
    ch("¿Qué propone Frau Beck?", ["Mejor iluminación", "Más policías", "Más cámaras", "Cerrar la plaza"], "«bessere Beleuchtung»"),
    ch("¿Qué solución ofrece Herr Neumann al final?", ["Luz y cámaras", "Solo luz", "Ninguna de las dos", "Una votación"], "«Dann machen wir eben beides»"),
    tf("Frau Beck admite que las cámaras sirven para algo.", true, "«helfen aber bei der Aufklärung»"),
    tf("La iluminación es más cara que las cámaras, según Frau Beck.", false, "«Die kostet weniger»"),
  ]),
  "tierschutz-b2": listening("una visita a la granja", "Seguir una charla larga con un productor.", "En una granja", "Una periodista y un productor", [
    ["f", "Anna", "Herr Said, wie viele Schweine haben Sie?", "Señor Said, ¿cuántos chanchos tiene?"],
    ["m", "Herr Said", "Zweihundert. Mein Nachbar hat zweitausend.", "Doscientos. Mi vecino tiene dos mil."],
    ["f", "Anna", "Können Sie davon leben?", "¿Puede vivir de eso?"],
    ["m", "Herr Said", "Gerade so. Billiges Fleisch hat einen hohen Preis, aber teures verkauft sich schlecht.", "A duras penas. La carne barata tiene un precio alto, pero la cara se vende mal."],
    ["f", "Anna", "Viele Kunden sagen doch, dass ihnen die Tiere wichtig sind.", "Pero muchos clientes dicen que los animales les importan."],
    ["m", "Herr Said", "Ja, beim Interview. An der Kasse greifen sie zum Sonderangebot.", "Sí, en la entrevista. En la caja agarran la oferta."],
    ["f", "Anna", "Helfen denn strengere Gesetze?", "¿Y ayudan leyes más estrictas?"],
    ["m", "Herr Said", "Strengere Regeln treiben die Kosten in die Höhe. Dann kommt das Fleisch eben aus dem Ausland.", "Reglas más estrictas disparan los costos. Entonces la carne viene del exterior, y listo."],
    ["f", "Anna", "Was würden Sie sich wünschen?", "¿Qué desearía usted?"],
    ["m", "Herr Said", "Dass die Leute weniger Fleisch essen, aber besseres.", "Que la gente coma menos carne, pero mejor."],
    ["f", "Anna", "Das sagt ein Bauer?", "¿Eso lo dice un productor?"],
    ["m", "Herr Said", "Ein Bauer, der seit Jahren Vegetarier ist. Schreiben Sie das bitte nicht.", "Un productor que hace años es vegetariano. No escriba eso, por favor."],
  ], [
    ch("¿Cuántos chanchos tiene Herr Said?", ["Doscientos", "Dos mil", "Veinte", "Doce"], "«Zweihundert»"),
    ch("¿Qué contradicción ve en los clientes?", ["Dicen una cosa y compran otra", "Compran demasiado", "No saben cocinar", "Odian a los animales"], "«An der Kasse greifen sie zum Sonderangebot»"),
    ch("¿Qué efecto teme de reglas más estrictas?", ["Que la carne se importe", "Que baje el precio", "Que haya más clientes", "Que cierren los mercados"], "«aus dem Ausland»"),
    ch("¿Qué desearía él?", ["Menos carne, pero mejor", "Más carne barata", "Más animales", "Menos periodistas"], "«weniger Fleisch essen, aber besseres»"),
    tf("Herr Said gana muchísimo.", false, "«Gerade so»"),
    tf("Herr Said come carne todos los días.", false, "Es vegetariano hace años."),
  ]),
  "pflege-b2": listening("una consulta sobre cuidados", "Seguir un asesoramiento largo y delicado.", "En una oficina de asesoría", "Una asesora y un hijo preocupado", [
    ["f", "Frau Aydin", "Herr Roth, erzählen Sie mir von Ihrer Mutter.", "Señor Roth, cuénteme de su mamá."],
    ["m", "Herr Roth", "Sie ist fünfundachtzig und kommt allein nicht mehr zurecht.", "Tiene ochenta y cinco y ya no se arregla sola."],
    ["f", "Frau Aydin", "Woran merken Sie das?", "¿En qué lo nota?"],
    ["m", "Herr Roth", "Sie vergisst zu essen. Und letzte Woche hat sie mich nach meinem Namen gefragt.", "Se olvida de comer. Y la semana pasada me preguntó cómo me llamo."],
    ["f", "Frau Aydin", "Das tut weh. Wer kümmert sich im Moment um sie?", "Eso duele. ¿Quién se ocupa de ella ahora?"],
    ["m", "Herr Roth", "Ich, vor und nach der Arbeit. Aber ich stoße langsam an meine Grenzen.", "Yo, antes y después del trabajo. Pero de a poco estoy llegando a mi límite."],
    ["f", "Frau Aydin", "Es gibt eine Tagespflege. Dort wäre sie von acht bis vier betreut.", "Hay un centro de día. Ahí estaría atendida de ocho a cuatro."],
    ["m", "Herr Roth", "Sie will nicht weg. Ins Heim zu gehen, kommt für sie nicht infrage.", "No se quiere ir. Ir a una residencia, para ella, está descartado."],
    ["f", "Frau Aydin", "Es ist kein Heim. Abends schläft sie zu Hause.", "No es una residencia. A la noche duerme en su casa."],
    ["m", "Herr Roth", "Ich hätte das Gefühl, sie abzugeben.", "Tendría la sensación de sacármela de encima."],
    ["f", "Frau Aydin", "Hilfe anzunehmen ist kein Zeichen von Schwäche. Besuchen Sie die Gruppe doch einmal gemeinsam.", "Aceptar ayuda no es señal de debilidad. ¿Por qué no visitan juntos el grupo alguna vez?"],
    ["m", "Herr Roth", "Gibt es dort Musik? Beim Singen weiß sie noch jeden Namen.", "¿Hay música ahí? Cuando canta, todavía se sabe todos los nombres."],
  ], [
    ch("¿Qué síntoma le dolió más al hijo?", ["Que le preguntó su nombre", "Que no camina", "Que duerme mucho", "Que no canta más"], "«nach meinem Namen gefragt»"),
    ch("¿Qué horario tiene el centro de día?", ["De ocho a cuatro", "De cuatro a ocho", "Todo el día y la noche", "De nueve a doce"], "«von acht bis vier»"),
    ch("¿Qué siente el hijo ante la propuesta?", ["Culpa", "Alivio total", "Enojo con la asesora", "Indiferencia"], "«das Gefühl, sie abzugeben»"),
    ch("¿Qué aconseja la asesora?", ["Visitar el grupo juntos", "Dejar el trabajo", "Mudarse", "Esperar un año"], "«Besuchen Sie die Gruppe doch einmal gemeinsam»"),
    tf("En el centro de día también se duerme de noche.", false, "«Abends schläft sie zu Hause»"),
    tf("Cuando canta, la madre recuerda los nombres.", true, "«Beim Singen weiß sie noch jeden Namen»"),
  ]),
};

const T: Record<string, Lesson> = {
  "glueck-b2": thema("palabras de la felicidad", "🍀", "Sumar palabras sobre emociones y suerte.", ["Estas palabras aparecen cuando hablás de estar bien."], ["Felicidad."], [
    w("der Glückspilz", "el suertudo", "🍄", "Der Glückspilz hat schon wieder gewonnen.", "El suertudo ganó otra vez."),
    w("der Neid", "la envidia", "💚", "Der Neid verdirbt ihm jeden Urlaub.", "La envidia le arruina todas las vacaciones."),
    w("das Glücksgefühl", "la sensación de felicidad", "✨", "Das Glücksgefühl hielt leider nur kurz an.", "La sensación de felicidad lamentablemente duró poco."),
  ], [
    cz("Der ___ verdirbt ihm jeden Urlaub.", "La envidia le arruina todas las vacaciones.", ["Neid", "Mut", "Fleiß", "Dank"], "Neid", "Querer lo que tiene el otro."),
    cz("Der ___ hat schon wieder gewonnen.", "El suertudo ganó otra vez.", ["Glückspilz", "Pechvogel", "Glückwunsch", "Feigling"], "Glückspilz", "Lo contrario de «Pechvogel»."),
    { kind: "build", es: "La sensación de felicidad lamentablemente duró poco", answer: "Das Glücksgefühl hielt leider nur kurz an", extra: ["halten", "Der", "lange"] },
    { kind: "write", es: "Decí que el suertudo ganó otra vez.", references: ["Der Glückspilz hat schon wieder gewonnen", "Der Glückspilz hat wieder gewonnen"] },
    { kind: "dictation", de: "Der Neid verdirbt ihm jeden Urlaub", es: "La envidia le arruina todas las vacaciones" },
  ], "La rifa", "Dos amigos en una fiesta", [
    ["m", "Max", "Du Glückspilz! Schon der dritte Preis heute.", "¡Suertudo! Ya es el tercer premio de hoy."],
    ["f", "Lea", "Hörst du da etwa Neid in deiner Stimme?", "¿No oís algo de envidia en tu voz?"],
    ["m", "Max", "Ein bisschen. Was hast du gewonnen?", "Un poco. ¿Qué ganaste?"],
    ["f", "Lea", "Einen Regenschirm, einen Regenschirm und einen Regenschirm.", "Un paraguas, un paraguas y un paraguas."],
  ], [
    ch("¿Cuántos premios ganó Lea?", ["Tres", "Uno", "Dos", "Ninguno"], "«der dritte Preis»"),
    ch("¿Qué ganó?", ["Paraguas", "Dinero", "Un viaje", "Libros"], "«Einen Regenschirm …»"),
    tf("Max admite que siente algo de envidia.", true, "«Ein bisschen»"),
  ]),
  "ueberwachung-b2": thema("palabras sobre vigilancia", "🔒", "Sumar palabras sobre privacidad.", ["Estas palabras aparecen en debates sobre seguridad."], ["Vigilancia."], [
    w("die Überwachungskamera", "la cámara de vigilancia", "📹", "Die Überwachungskamera war gar nicht angeschlossen.", "La cámara de vigilancia ni siquiera estaba conectada."),
    w("die Gesichtserkennung", "el reconocimiento facial", "🧑‍💻", "Die Gesichtserkennung verwechselt mich mit meinem Bruder.", "El reconocimiento facial me confunde con mi hermano."),
    w("die Privatsphäre", "la vida privada", "🚪", "Die Privatsphäre endet offenbar am Fenster.", "La vida privada, por lo visto, termina en la ventana."),
  ], [
    cz("Die ___ verwechselt mich mit meinem Bruder.", "El reconocimiento facial me confunde con mi hermano.", ["Gesichtserkennung", "Gesichtscreme", "Anerkennung", "Erkältung"], "Gesichtserkennung", "«Gesicht» + «erkennen»."),
    cz("Die ___ endet offenbar am Fenster.", "La vida privada, por lo visto, termina en la ventana.", ["Privatsphäre", "Atmosphäre", "Privatschule", "Baustelle"], "Privatsphäre", "Tu espacio propio."),
    { kind: "build", es: "La cámara de vigilancia ni siquiera estaba conectada", answer: "Die Überwachungskamera war gar nicht angeschlossen", extra: ["hat", "Der", "anschließen"] },
    { kind: "write", es: "Decí que el reconocimiento facial te confunde con tu hermano.", references: ["Die Gesichtserkennung verwechselt mich mit meinem Bruder", "Mich verwechselt die Gesichtserkennung mit meinem Bruder"] },
    { kind: "dictation", de: "Die Privatsphäre endet offenbar am Fenster", es: "La vida privada, por lo visto, termina en la ventana" },
  ], "El celular bloqueado", "Dos hermanos en el living", [
    ["m", "Tim", "Warum kannst du mein Handy entsperren?", "¿Por qué podés desbloquear mi celular?"],
    ["f", "Mia", "Die Gesichtserkennung verwechselt mich mit dir.", "El reconocimiento facial me confunde con vos."],
    ["m", "Tim", "Wir sehen uns doch gar nicht ähnlich!", "¡Pero si no nos parecemos en nada!"],
    ["f", "Mia", "Dann musst du dein Passwort ändern. Dein Vorname ist nicht sehr kreativ.", "Entonces tenés que cambiar tu contraseña. Tu nombre no es muy creativo."],
  ], [
    ch("¿Cómo desbloqueó Mia el celular en realidad?", ["Adivinó la contraseña", "Con la cara", "Con la huella", "Estaba desbloqueado"], "«Dein Vorname ist nicht sehr kreativ»"),
    ch("¿Qué le aconseja?", ["Cambiar la contraseña", "Comprar otro celular", "Apagar la cámara", "Afeitarse"], "«Dann musst du dein Passwort ändern»"),
    tf("Según Tim, los dos son idénticos.", false, "«gar nicht ähnlich»"),
  ]),
  "tierschutz-b2": thema("palabras sobre animales y ética", "🐄", "Sumar palabras sobre cría y protección.", ["Estas palabras aparecen en debates sobre animales."], ["Animales."], [
    w("die Massentierhaltung", "la cría intensiva", "🏭", "Die Massentierhaltung gerät zunehmend in die Kritik.", "La cría intensiva recibe cada vez más críticas."),
    w("der Tierversuch", "el experimento con animales", "🧪", "Der Tierversuch wurde kurzfristig gestoppt.", "El experimento con animales fue detenido a último momento."),
    w("der Stall", "el establo", "🐄", "Der Stall bietet jetzt doppelt so viel Platz.", "El establo ofrece ahora el doble de espacio."),
  ], [
    cz("Die ___ gerät zunehmend in die Kritik.", "La cría intensiva recibe cada vez más críticas.", ["Massentierhaltung", "Buchhaltung", "Unterhaltung", "Haltestelle"], "Massentierhaltung", "«Masse» + «Tier» + «Haltung»."),
    cz("Der ___ bietet jetzt doppelt so viel Platz.", "El establo ofrece ahora el doble de espacio.", ["Stall", "Stau", "Stamm", "Stahl"], "Stall", "Donde viven vacas y chanchos."),
    { kind: "build", es: "El experimento con animales fue detenido a último momento", answer: "Der Tierversuch wurde kurzfristig gestoppt", extra: ["stoppen", "hat", "werden"] },
    { kind: "write", es: "Decí que el establo ofrece ahora el doble de espacio.", references: ["Der Stall bietet jetzt doppelt so viel Platz", "Jetzt bietet der Stall doppelt so viel Platz"] },
    { kind: "dictation", de: "Die Massentierhaltung gerät zunehmend in die Kritik", es: "La cría intensiva recibe cada vez más críticas" },
  ], "El establo nuevo", "Una inspectora y un productor", [
    ["f", "Frau Lenz", "Der Stall bietet jetzt doppelt so viel Platz. Sehr gut!", "El establo ofrece ahora el doble de espacio. ¡Muy bien!"],
    ["m", "Herr Roth", "Es gibt sogar Musik für die Kühe.", "Hasta hay música para las vacas."],
    ["f", "Frau Lenz", "Und Ihr eigenes Wohnzimmer?", "¿Y su propio living?"],
    ["m", "Herr Roth", "Das ist jetzt halb so groß. Man muss Prioritäten setzen.", "Ahora es la mitad de grande. Hay que fijar prioridades."],
  ], [
    ch("¿Qué tienen ahora las vacas?", ["Más espacio y música", "Un veterinario", "Menos comida", "Un living"], "«doppelt so viel Platz», «Musik für die Kühe»"),
    ch("¿A costa de qué?", ["Del living del productor", "Del jardín", "Del auto", "De la cocina"], "«Das ist jetzt halb so groß»"),
    tf("La inspectora está disconforme.", false, "«Sehr gut!»"),
  ]),
  "pflege-b2": thema("palabras del cuidado", "🩺", "Sumar palabras sobre vejez y cuidados.", ["Estas palabras aparecen cuando una familia organiza cuidados."], ["Cuidados."], [
    w("das Altersheim", "la residencia de mayores", "🏠", "Das Altersheim liegt direkt am Waldrand.", "La residencia de mayores queda justo al borde del bosque."),
    w("die Demenz", "la demencia", "🧠", "Die Demenz schreitet leider weiter fort.", "La demencia lamentablemente sigue avanzando."),
    w("der Rollator", "el andador", "🧓", "Der Rollator passt nicht in den Fahrstuhl.", "El andador no entra en el ascensor."),
  ], [
    cz("Der ___ passt nicht in den Fahrstuhl.", "El andador no entra en el ascensor.", ["Rollator", "Radiator", "Direktor", "Senator"], "Rollator", "Tiene ruedas y ayuda a caminar."),
    cz("Die ___ schreitet leider weiter fort.", "La demencia lamentablemente sigue avanzando.", ["Demenz", "Tendenz", "Konkurrenz", "Existenz"], "Demenz", "Enfermedad que afecta la memoria."),
    { kind: "build", es: "La residencia de mayores queda justo al borde del bosque", answer: "Das Altersheim liegt direkt am Waldrand", extra: ["legt", "der", "Der"] },
    { kind: "write", es: "Decí que el andador no entra en el ascensor.", references: ["Der Rollator passt nicht in den Fahrstuhl", "Der Rollator passt nicht in den Aufzug"] },
    { kind: "dictation", de: "Die Demenz schreitet leider weiter fort", es: "La demencia lamentablemente sigue avanzando" },
  ], "Primera visita", "Una nieta visita a su abuelo", [
    ["f", "Eva", "Gefällt es dir hier, Opa? Das Altersheim liegt direkt am Waldrand.", "¿Te gusta acá, abuelo? La residencia queda justo al borde del bosque."],
    ["m", "Opa", "Es ist schrecklich. Alle hier sind so alt.", "Es horrible. Acá son todos tan viejos."],
    ["f", "Eva", "Und die Frau, die dir gerade zugewinkt hat?", "¿Y la señora que te acaba de saludar?"],
    ["m", "Opa", "Welche? Ach, Hannelore. Mit der spiele ich um vier Karten. Du musst jetzt leider gehen.", "¿Cuál? Ah, Hannelore. Con ella juego a las cartas a las cuatro. Lamentablemente ya te tenés que ir."],
  ], [
    ch("¿De qué se queja el abuelo?", ["De que todos son viejos", "De la comida", "Del bosque", "De su nieta"], "«Alle hier sind so alt»"),
    ch("¿Por qué quiere que Eva se vaya?", ["Tiene una partida de cartas", "Está cansado", "Va a llover", "Está enojado"], "«Mit der spiele ich um vier Karten»"),
    tf("El abuelo la pasa peor de lo que dice.", false, "Al revés: ya tiene amistades y planes."),
  ]),
};

const F = {
  "glueck-b2": { prompt: "Escribí un texto sobre la felicidad: qué papel tienen el dinero, la suerte y las relaciones, qué opinás de los consejos de autoayuda y qué te hace bien a vos.", focus: ["Geld allein macht bekanntlich … / An … gewöhnt man sich", "… lässt sich nicht …", "Es kommt darauf an, …"], minSentences: 7 },
  "ueberwachung-b2": { prompt: "Tu ciudad quiere poner cámaras en una plaza. Escribí una carta de lectores con tu postura, un argumento contrario, tu respuesta y una alternativa.", focus: ["Der Platz soll … werden", "Wer …, … / Was mit … geschieht, ist unklar", "… müssen abgewogen werden"], minSentences: 7 },
  "tierschutz-b2": { prompt: "Escribí un comentario: ¿debería ser más cara la carne? Analizá consumidores, productores y animales, nombrá una contradicción propia y concluí.", focus: ["Billiges Fleisch hat … / Strengere Regeln treiben …", "Auf … ließe sich verzichten", "Ob …, sei dahingestellt"], minSentences: 7 },
  "pflege-b2": { prompt: "Escribile a tu hermano o hermana sobre el cuidado de un familiar: describí la situación, contá cómo estás vos, compará opciones y proponé un plan.", focus: ["… kommt allein nicht mehr zurecht", "… kommt nicht infrage / Ich stoße an …", "Hilfe anzunehmen ist …"], minSentences: 7 },
};

export const PACK_LEBEN_56: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
