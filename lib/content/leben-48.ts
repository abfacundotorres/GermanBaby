// B2: ciudad sin autos, confianza en la ciencia, arte polémico, moda barata.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("verkehrswende-b2", "Una ciudad con menos autos", "🚲", "B2", "Debatir cómo cambiar el tránsito sin dejar a nadie afuera.", [
    lesson("b2-vw-stadt", "¿Prohibir o convencer?", "Defender alternativas al auto y tomar en serio las objeciones.", "🚦", [
      v("Die Autos stauen sich jeden Morgen bis zum Stadtrand.", "Todas las mañanas los autos hacen cola hasta las afueras.", "🚗", "Die Autos stauen sich jeden Morgen bis zum Stadtrand. Der Bus steht mittendrin.", "Todas las mañanas los autos hacen cola hasta las afueras. El colectivo queda en el medio."),
      v("Der Umstieg gelingt nur mit guten Alternativen.", "El cambio solo funciona con buenas alternativas.", "🔄", "Der Umstieg gelingt nur mit guten Alternativen. Verbote allein reichen nicht.", "El cambio solo funciona con buenas alternativas. Con prohibir no alcanza."),
      v("Radwege wurden jahrzehntelang vernachlässigt.", "Durante décadas se descuidaron las bicisendas.", "🚲", "Radwege wurden jahrzehntelang vernachlässigt. Viele enden einfach im Nichts.", "Durante décadas se descuidaron las bicisendas. Muchas terminan en la nada."),
      v("Die Innenstadt soll weitgehend autofrei werden.", "El centro quedaría en gran parte sin autos.", "🚶", "Die Innenstadt soll weitgehend autofrei werden. Ausgenommen sind nur Busse und Lieferungen.", "El centro quedaría en gran parte sin autos. Las únicas excepciones son los colectivos y los repartos."),
      v("Händler befürchten sinkende Umsätze.", "Los comerciantes temen que bajen las ventas.", "📉", "Händler befürchten sinkende Umsätze. Studien zeigen oft das Gegenteil.", "Los comerciantes temen que bajen las ventas. Los estudios muestran a menudo lo contrario.", "«sinkend» es un participio: ventas «que bajan»."),
      v("Wer auf das Auto angewiesen ist, fühlt sich bestraft.", "Quien depende del auto se siente castigado.", "😠", "Wer auf das Auto angewiesen ist, fühlt sich bestraft. Das muss man ernst nehmen.", "Quien depende del auto se siente castigado. Hay que tomarlo en serio."),
    ], [
      cz("Radwege wurden jahrzehntelang ___.", "Durante décadas se descuidaron las bicisendas.", ["vernachlässigt", "vernachlässigen", "vernachlässigte", "bevorzugt"], "vernachlässigt", "Pasiva en pasado: «wurden» + participio."),
      cz("Händler befürchten ___ Umsätze.", "Los comerciantes temen que bajen las ventas.", ["sinkende", "gesunkene", "sinkenden", "sinkend"], "sinkende", "Participio I + terminación de adjetivo."),
      cz("Wer ___ das Auto angewiesen ist, fühlt sich bestraft.", "Quien depende del auto se siente castigado.", ["auf", "an", "von", "für"], "auf", "«angewiesen sein auf» + acusativo."),
      cz("Die Autos ___ sich jeden Morgen bis zum Stadtrand.", "Todas las mañanas los autos hacen cola hasta las afueras.", ["stauen", "staunen", "stehen", "stoppen"], "stauen", "De «der Stau»; «staunen» es asombrarse."),
      { kind: "build", es: "El cambio solo funciona con buenas alternativas", answer: "Der Umstieg gelingt nur mit guten Alternativen", extra: ["gute", "gelingen", "ohne"] },
      { kind: "write", es: "Decí que el centro debe quedar en gran parte sin autos.", references: ["Die Innenstadt soll weitgehend autofrei werden", "Die Innenstadt soll zum großen Teil autofrei werden"] },
      { kind: "dictation", de: "Radwege wurden jahrzehntelang vernachlässigt", es: "Durante décadas se descuidaron las bicisendas" },
      { kind: "speak", de: "Wer auf das Auto angewiesen ist, fühlt sich bestraft", es: "Quien depende del auto se siente castigado" },
    ], "Audiencia pública", "Una concejala y un comerciante", [
      ["f", "Frau Lenz", "Die Innenstadt soll weitgehend autofrei werden. Was halten Sie davon, Herr Neumann?", "El centro quedaría en gran parte sin autos. ¿Qué le parece, señor Neumann?"],
      ["m", "Herr Neumann", "Wir Händler befürchten sinkende Umsätze. Meine Kunden kommen aus den Dörfern.", "Los comerciantes tememos que bajen las ventas. Mis clientes vienen de los pueblos."],
      ["f", "Frau Lenz", "Deshalb soll der Bus künftig alle zehn Minuten fahren.", "Por eso el colectivo pasaría cada diez minutos."],
      ["m", "Herr Neumann", "Soll! Der Umstieg gelingt nur mit guten Alternativen. Erst der Bus, dann das Verbot.", "¡Pasaría! El cambio solo funciona con buenas alternativas. Primero el colectivo, después la prohibición."],
      ["f", "Frau Lenz", "Diese Reihenfolge kann ich Ihnen zusagen.", "Ese orden se lo puedo prometer."],
    ], [
      ch("¿Qué teme Herr Neumann?", ["Vender menos", "Tener que mudarse", "Que suban los impuestos", "Que haya más ruido"], "«sinkende Umsätze»"),
      ch("¿Qué condición pone?", ["Que primero mejore el colectivo", "Que no haya bicisendas", "Que le den un estacionamiento", "Que se haga un estudio"], "«Erst der Bus, dann das Verbot»"),
      tf("Frau Lenz acepta el orden que él propone.", true, "«Diese Reihenfolge kann ich Ihnen zusagen»"),
    ], ["«soll» en noticias y planes no es obligación: indica lo que está previsto o lo que se dice. «Die Innenstadt soll autofrei werden» = está planeado."], []),
  ], "Sos un/a comerciante alemán/a del centro, en contra de cerrar calles a los autos. Tratás de usted. El usuario defiende el plan; objetás con ejemplos concretos y aceptás buenas propuestas.", "Guten Tag! Und wie sollen meine Kunden bitte ohne Auto zu mir kommen?", "¡Buen día! ¿Y cómo se supone que van a llegar mis clientes sin auto?"),

  unit("wissenschaft-b2", "¿Le creemos a la ciencia?", "🔬", "B2", "Distinguir datos de opiniones y explicar cómo trabaja la ciencia.", [
    lesson("b2-wi-zweifel", "Dudar bien", "Evaluar un estudio y responder a quien generaliza un caso.", "🧪", [
      v("Wissenschaftliche Erkenntnisse sind selten endgültig.", "Los conocimientos científicos rara vez son definitivos.", "🔬", "Wissenschaftliche Erkenntnisse sind selten endgültig. Das ist ihre Stärke.", "Los conocimientos científicos rara vez son definitivos. Esa es su fuerza."),
      v("Viele verwechseln Meinung mit Tatsachen.", "Muchos confunden opinión con hechos.", "🔀", "Viele verwechseln Meinung mit Tatsachen. Im Netz passiert das ständig.", "Muchos confunden opinión con hechos. En internet pasa todo el tiempo."),
      v("Die Studie wurde von unabhängigen Fachleuten geprüft.", "El estudio fue revisado por especialistas independientes.", "✅", "Die Studie wurde von unabhängigen Fachleuten geprüft. Erst dann erschien sie.", "El estudio fue revisado por especialistas independientes. Recién entonces se publicó."),
      v("Aus einem Einzelfall lässt sich nichts ableiten.", "De un caso aislado no se puede deducir nada.", "☝️", "Aus einem Einzelfall lässt sich nichts ableiten. Auch nicht aus dem Ihres Onkels.", "De un caso aislado no se puede deducir nada. Tampoco del de su tío.", "«lässt sich» + infinitivo = se puede (pasiva)."),
      v("Forschende sollten verständlicher kommunizieren.", "Quienes investigan deberían comunicar de forma más clara.", "🗣️", "Forschende sollten verständlicher kommunizieren. Sonst hören nur Fachleute zu.", "Quienes investigan deberían comunicar de forma más clara. Si no, solo escuchan los especialistas."),
      v("Zweifel gehören zur Wissenschaft.", "Las dudas son parte de la ciencia.", "🤔", "Zweifel gehören zur Wissenschaft. Misstrauen gegen alles hilft dagegen nicht.", "Las dudas son parte de la ciencia. Desconfiar de todo, en cambio, no ayuda."),
    ], [
      cz("Die Studie wurde ___ unabhängigen Fachleuten geprüft.", "El estudio fue revisado por especialistas independientes.", ["von", "durch", "bei", "mit"], "von", "Agente de la pasiva: «von» + dativo."),
      cz("Aus einem Einzelfall ___ sich nichts ableiten.", "De un caso aislado no se puede deducir nada.", ["lässt", "lassen", "kann", "gibt"], "lässt", "«sich lassen» + infinitivo."),
      cz("Viele verwechseln Meinung ___ Tatsachen.", "Muchos confunden opinión con hechos.", ["mit", "und", "von", "zu"], "mit", "«verwechseln mit»."),
      cz("Forschende sollten ___ kommunizieren.", "Quienes investigan deberían comunicar de forma más clara.", ["verständlicher", "verständigen", "verständnisvoller", "verstanden"], "verständlicher", "«verständlich» = claro; «verständnisvoll» = comprensivo."),
      { kind: "build", es: "Los conocimientos científicos rara vez son definitivos", answer: "Wissenschaftliche Erkenntnisse sind selten endgültig", extra: ["ist", "Wissenschaftlich", "nie"] },
      { kind: "write", es: "Decí que de un caso aislado no se puede deducir nada.", references: ["Aus einem Einzelfall lässt sich nichts ableiten", "Aus einem Einzelfall kann man nichts ableiten"] },
      { kind: "dictation", de: "Die Studie wurde von unabhängigen Fachleuten geprüft", es: "El estudio fue revisado por especialistas independientes" },
      { kind: "speak", de: "Viele verwechseln Meinung mit Tatsachen", es: "Muchos confunden opinión con hechos" },
    ], "Discusión en la mesa", "Una bióloga y su hermano", [
      ["m", "Tom", "Letztes Jahr hieß es, Kaffee sei schlecht. Jetzt soll er gesund sein. Was stimmt denn nun?", "El año pasado decían que el café era malo. Ahora dicen que es sano. ¿Qué es cierto?"],
      ["f", "Eva", "Wissenschaftliche Erkenntnisse sind selten endgültig. Neue Daten, neues Ergebnis.", "Los conocimientos científicos rara vez son definitivos. Datos nuevos, resultado nuevo."],
      ["m", "Tom", "Opa trank jeden Tag sechs Tassen und wurde neunzig.", "El abuelo tomaba seis tazas por día y llegó a los noventa."],
      ["f", "Eva", "Aus einem Einzelfall lässt sich nichts ableiten.", "De un caso aislado no se puede deducir nada."],
      ["m", "Tom", "Ihr Forschenden solltet verständlicher kommunizieren.", "Ustedes, los que investigan, deberían comunicar de forma más clara."],
      ["f", "Eva", "Da hast du allerdings recht.", "Ahí sí que tenés razón."],
    ], [
      ch("¿Qué confunde a Tom?", ["Que los resultados cambien", "Que Eva tome café", "Que el abuelo viviera tanto", "Que no haya estudios"], "«Was stimmt denn nun?»"),
      ch("¿Con qué crítica está de acuerdo Eva?", ["Con que hay que comunicar mejor", "Con que la ciencia miente", "Con que el café es malo", "Con que sobran estudios"], "«Da hast du allerdings recht»"),
      tf("Para Eva, el caso del abuelo demuestra que el café es sano.", false, "«Aus einem Einzelfall lässt sich nichts ableiten»"),
    ], ["Para dar cuenta de lo que otros dicen sin comprometerte: «Kaffee soll gesund sein», «Es hieß, Kaffee sei schlecht»."], []),
  ], "Sos una persona alemana desconfiada de los estudios científicos. Tratás de usted. Das ejemplos personales y el usuario tiene que explicarte, con paciencia, cómo se evalúa una investigación.", "Heute sagen die Forscher dies, morgen das. Warum sollte ich ihnen glauben?", "Los científicos hoy dicen una cosa y mañana otra. ¿Por qué debería creerles?"),

  unit("kunst-b2", "¿Esto es arte?", "🎨", "B2", "Opinar sobre una obra polémica y sobre la plata pública para la cultura.", [
    lesson("b2-ku-streit", "Una silla vacía", "Describir reacciones ante una obra y discutir su valor.", "🖼️", [
      v("Über Geschmack lässt sich bekanntlich streiten.", "Sobre gustos, ya se sabe, se puede discutir.", "👅", "Über Geschmack lässt sich bekanntlich streiten. Also streiten wir!", "Sobre gustos, ya se sabe, se puede discutir. ¡Entonces discutamos!"),
      v("Das hätte mein Kind auch malen können.", "Eso también lo podría haber pintado mi hijo.", "🖍️", "Das hätte mein Kind auch malen können. Diesen Satz hört man in jedem Museum.", "Eso también lo podría haber pintado mi hijo. Esa frase se oye en todos los museos.", "«hätte … malen können»: dos infinitivos al final."),
      v("Das Werk löst ganz unterschiedliche Reaktionen aus.", "La obra provoca reacciones muy diversas.", "💥", "Das Werk löst ganz unterschiedliche Reaktionen aus. Manche lachen, andere gehen.", "La obra provoca reacciones muy diversas. Algunos se ríen, otros se van."),
      v("Kunst muss nicht jedem gefallen.", "El arte no tiene por qué gustarle a todo el mundo.", "🎨", "Kunst muss nicht jedem gefallen. Sie darf auch stören.", "El arte no tiene por qué gustarle a todo el mundo. También puede molestar."),
      v("Ohne staatliche Förderung müssten viele Theater schließen.", "Sin apoyo del Estado, muchos teatros tendrían que cerrar.", "🎭", "Ohne staatliche Förderung müssten viele Theater schließen. Die Karten decken nur einen Teil der Kosten.", "Sin apoyo del Estado, muchos teatros tendrían que cerrar. Las entradas cubren solo una parte de los costos."),
      v("Der Künstler wollte bewusst provozieren.", "El artista quiso provocar a propósito.", "😈", "Der Künstler wollte bewusst provozieren. Das ist ihm gelungen.", "El artista quiso provocar a propósito. Y lo logró."),
    ], [
      cz("Das hätte mein Kind auch malen ___.", "Eso también lo podría haber pintado mi hijo.", ["können", "gekonnt", "könnte", "kann"], "können", "Modal en Konjunktiv II pasado: doble infinitivo."),
      cz("Das Werk ___ ganz unterschiedliche Reaktionen aus.", "La obra provoca reacciones muy diversas.", ["löst", "lässt", "stellt", "gibt"], "löst", "«auslösen» = provocar, desencadenar."),
      cz("Kunst muss nicht ___ gefallen.", "El arte no tiene por qué gustarle a todo el mundo.", ["jedem", "jeden", "jeder", "jedes"], "jedem", "«gefallen» + dativo."),
      cz("Ohne staatliche Förderung ___ viele Theater schließen.", "Sin apoyo del Estado, muchos teatros tendrían que cerrar.", ["müssten", "mussten", "müssen", "gemusst"], "müssten", "Hipótesis: Konjunktiv II."),
      { kind: "build", es: "El artista quiso provocar a propósito", answer: "Der Künstler wollte bewusst provozieren", extra: ["gewollt", "Die", "provoziert"] },
      { kind: "write", es: "Decí que el arte no tiene por qué gustarle a todo el mundo.", references: ["Kunst muss nicht jedem gefallen", "Kunst muss nicht allen gefallen"] },
      { kind: "dictation", de: "Das Werk löst ganz unterschiedliche Reaktionen aus", es: "La obra provoca reacciones muy diversas" },
      { kind: "speak", de: "Über Geschmack lässt sich bekanntlich streiten", es: "Sobre gustos, ya se sabe, se puede discutir" },
    ], "Frente a la obra", "Dos visitantes en una muestra", [
      ["m", "Jan", "Ein leerer Stuhl. Für achtzigtausend Euro! Das hätte mein Kind auch machen können.", "Una silla vacía. ¡Por ochenta mil euros! Eso también lo podría haber hecho mi hijo."],
      ["f", "Lea", "Hat es aber nicht. Der Künstler wollte bewusst provozieren.", "Pero no lo hizo. El artista quiso provocar a propósito."],
      ["m", "Jan", "Und das bezahlen wir mit unseren Steuern?", "¿Y eso lo pagamos con nuestros impuestos?"],
      ["f", "Lea", "Ohne staatliche Förderung müssten viele Museen schließen.", "Sin apoyo del Estado, muchos museos tendrían que cerrar."],
      ["m", "Jan", "Na gut. Darf ich mich wenigstens setzen?", "Bueno. ¿Al menos me puedo sentar?"],
      ["f", "Lea", "Bloß nicht!", "¡Ni se te ocurra!"],
    ], [
      ch("¿Cuál es la obra?", ["Una silla vacía", "Una banana", "Un cuadro azul", "Una lámpara"], "«Ein leerer Stuhl»"),
      ch("¿Qué critica Jan?", ["El precio y el uso de impuestos", "El color", "El tamaño de la sala", "El horario"], "«Für achtzigtausend Euro!», «mit unseren Steuern?»"),
      tf("Lea deja que Jan se siente en la obra.", false, "«Bloß nicht!»"),
    ], ["«Das hätte ich auch gekonnt» (sin otro verbo) pero «Das hätte ich auch malen können» (con otro verbo, doble infinitivo)."], []),
  ], "Sos curador/a de un museo alemán de arte contemporáneo. Tratás de usted. El usuario duda de una obra; le preguntás qué ve, qué siente, y defendés el arte que incomoda.", "Guten Tag! Sie sehen skeptisch aus. Was stört Sie an dem Werk?", "¡Buen día! Lo/la veo con cara de duda. ¿Qué le molesta de la obra?"),

  unit("mode-b2", "Moda a tres euros", "👕", "B2", "Discutir quién paga el precio real de la ropa barata.", [
    lesson("b2-mo-preis", "El precio de una remera", "Señalar responsabilidades y proponer cambios de consumo.", "🏷️", [
      v("Ein T-Shirt für drei Euro kann nicht fair produziert sein.", "Una remera de tres euros no puede haberse producido de manera justa.", "👕", "Ein T-Shirt für drei Euro kann nicht fair produziert sein. Irgendjemand zahlt den Rest.", "Una remera de tres euros no puede haberse producido de manera justa. Alguien paga el resto."),
      v("Die Näherinnen arbeiten unter schlechten Bedingungen.", "Las costureras trabajan en malas condiciones.", "🧵", "Die Näherinnen arbeiten unter schlechten Bedingungen. Viele haben keinen Vertrag.", "Las costureras trabajan en malas condiciones. Muchas no tienen contrato.", "«unter … Bedingungen» + dativo."),
      v("Viele Kleidungsstücke werden kaum getragen.", "Muchas prendas casi no se usan.", "🧥", "Viele Kleidungsstücke werden kaum getragen. Manche haben noch das Preisschild.", "Muchas prendas casi no se usan. Algunas todavía tienen la etiqueta del precio."),
      v("Die Hersteller weisen jede Verantwortung von sich.", "Los fabricantes niegan toda responsabilidad.", "🙅", "Die Hersteller weisen jede Verantwortung von sich. Sie verweisen auf ihre Lieferanten.", "Los fabricantes niegan toda responsabilidad. Señalan a sus proveedores."),
      v("Verbraucher könnten Druck auf die Marken ausüben.", "Los consumidores podrían ejercer presión sobre las marcas.", "📢", "Verbraucher könnten Druck auf die Marken ausüben. Dazu müssten sie sich zusammentun.", "Los consumidores podrían ejercer presión sobre las marcas. Para eso tendrían que unirse."),
      v("Statt neu zu kaufen, lasse ich vieles ändern.", "En lugar de comprar ropa nueva, mando a arreglar muchas cosas.", "🪡", "Statt neu zu kaufen, lasse ich vieles ändern. Die Schneiderin ist um die Ecke.", "En lugar de comprar ropa nueva, mando a arreglar muchas cosas. La modista está a la vuelta."),
    ], [
      cz("Die Näherinnen arbeiten ___ schlechten Bedingungen.", "Las costureras trabajan en malas condiciones.", ["unter", "in", "bei", "mit"], "unter", "«unter Bedingungen» + dativo."),
      cz("Statt neu ___ kaufen, lasse ich vieles ändern.", "En lugar de comprar ropa nueva, mando a arreglar muchas cosas.", ["zu", "um", "dass", "das"], "zu", "«statt … zu» + infinitivo."),
      cz("Verbraucher könnten Druck auf die Marken ___.", "Los consumidores podrían ejercer presión sobre las marcas.", ["ausüben", "üben", "auslösen", "ausgeben"], "ausüben", "«Druck ausüben» = ejercer presión."),
      cz("Die Hersteller ___ jede Verantwortung von sich.", "Los fabricantes niegan toda responsabilidad.", ["weisen", "wissen", "nehmen", "beweisen"], "weisen", "«etwas von sich weisen»."),
      { kind: "build", es: "Muchas prendas casi no se usan", answer: "Viele Kleidungsstücke werden kaum getragen", extra: ["wird", "tragen", "nie"] },
      { kind: "write", es: "Decí que las costureras trabajan en malas condiciones.", references: ["Die Näherinnen arbeiten unter schlechten Bedingungen", "Die Arbeiterinnen arbeiten unter schlechten Bedingungen"] },
      { kind: "dictation", de: "Die Hersteller weisen jede Verantwortung von sich", es: "Los fabricantes niegan toda responsabilidad" },
      { kind: "speak", de: "Statt neu zu kaufen, lasse ich vieles ändern", es: "En lugar de comprar ropa nueva, mando a arreglar muchas cosas" },
    ], "En el probador", "Una madre y su hijo adolescente", [
      ["m", "Max", "Schau mal, Mama, drei Euro! Ich nehme gleich fünf.", "¡Mirá, mamá, tres euros! Me llevo cinco."],
      ["f", "Frau Beck", "Ein T-Shirt für drei Euro kann nicht fair produziert sein.", "Una remera de tres euros no puede haberse producido de manera justa."],
      ["m", "Max", "Aber das teure für dreißig kommt aus derselben Fabrik!", "¡Pero la cara, de treinta, sale de la misma fábrica!"],
      ["f", "Frau Beck", "Das kann sogar stimmen. Ein hoher Preis ist keine Garantie.", "Puede que hasta sea cierto. Un precio alto no es garantía."],
      ["m", "Max", "Was soll ich dann kaufen?", "¿Entonces qué compro?"],
      ["f", "Frau Beck", "Wie wäre es mit nichts? Zu Hause liegen elf T-Shirts.", "¿Qué tal nada? En casa hay once remeras."],
    ], [
      ch("¿Qué argumento usa Max?", ["La ropa cara puede venir de la misma fábrica", "La ropa barata dura más", "No tiene remeras", "Todos sus amigos compran ahí"], "«kommt aus derselben Fabrik»"),
      ch("¿Qué propone la madre?", ["No comprar nada", "Comprar la cara", "Comprar una sola", "Ir a otro negocio"], "«Wie wäre es mit nichts?»"),
      tf("Según la madre, lo caro siempre es justo.", false, "«Ein hoher Preis ist keine Garantie»"),
    ], ["«lassen» + infinitivo = hacer que otro lo haga: «Ich lasse die Hose ändern», la arregla la modista."], []),
  ], "Sos vocero/a de una marca de ropa barata alemana. Tratás de usted. El usuario te hace una entrevista crítica; te defendés y admitís problemas solo si insiste con argumentos.", "Guten Tag! Unsere Mode ist für alle bezahlbar. Was ist daran falsch?", "¡Buen día! Nuestra moda es accesible para todos. ¿Qué tiene de malo?"),
];

const R: Record<string, Lesson> = {
  "verkehrswende-b2": reading("Sechs Wochen ohne Autos", "Leer sobre una prueba en una calle comercial.", [], [], "Ein Versuch in der Marktstraße",
    ["Die Autos stauten sich jeden Morgen bis zum Stadtrand, und in der Marktstraße verstand man sein eigenes Wort nicht. Also sperrte die Stadt die Straße für sechs Wochen. Die Händler befürchteten sinkende Umsätze und hängten Protestplakate in ihre Fenster.", "Das Ergebnis fiel gemischt aus. Cafés und Buchläden verkauften mehr, weil die Leute länger blieben. Das Möbelhaus dagegen verlor Kunden. Wer auf das Auto angewiesen ist, fühlte sich bestraft, darunter viele ältere Menschen. Die Stadt will die Straße nun weitgehend autofrei machen, aber einen kostenlosen Kleinbus einsetzen. Der Umstieg gelingt nur mit guten Alternativen, heißt es im Bericht. Die Plakate hängen übrigens noch: Auf der Rückseite steht jetzt die Speisekarte."],
    ["Todas las mañanas los autos hacían cola hasta las afueras, y en la Marktstraße uno no oía ni su propia voz. Entonces la ciudad cerró la calle durante seis semanas. Los comerciantes temían que bajaran las ventas y colgaron carteles de protesta en sus vidrieras.", "El resultado fue mixto. Cafés y librerías vendieron más, porque la gente se quedaba más tiempo. La mueblería, en cambio, perdió clientes. Quienes dependen del auto se sintieron castigados, entre ellos muchas personas mayores. Ahora la ciudad quiere dejar la calle en gran parte sin autos, pero poner un minibús gratuito. El cambio solo funciona con buenas alternativas, dice el informe. Los carteles, por cierto, siguen colgados: en el dorso ahora está el menú."],
    [ch("¿A quiénes les fue mejor con la calle cerrada?", ["A cafés y librerías", "A la mueblería", "A todos", "A nadie"], "«Cafés und Buchläden verkauften mehr»"),
     ch("¿Qué agrega la ciudad al plan?", ["Un minibús gratuito", "Un estacionamiento", "Un impuesto", "Más semáforos"], "«einen kostenlosen Kleinbus»"),
     ch("¿Qué pasó con los carteles?", ["Se reutilizaron para el menú", "Los tiraron", "Los prohibieron", "Los vendieron"], "«Auf der Rückseite steht jetzt die Speisekarte»"),
     tf("La prueba duró seis meses.", false, "«für sechs Wochen»"),
     tf("El balance fue totalmente positivo.", false, "«Das Ergebnis fiel gemischt aus»"),
     tf("Entre los afectados había muchas personas mayores.", true, "«darunter viele ältere Menschen»")]),
  "wissenschaft-b2": reading("Schokolade macht schlau", "Leer sobre un titular engañoso.", [], [], "Eine Schlagzeile und ihre Geschichte",
    ["«Schokolade macht schlau!», stand vor einigen Jahren auf vielen Titelseiten. Grundlage war eine Untersuchung mit vierzehn Personen, bezahlt von einem Süßwarenhersteller. Unabhängige Fachleute hatten sie nicht geprüft. Geteilt wurde der Artikel trotzdem hunderttausendfach.", "Die Biologin Anna Lenz benutzt diesen Fall heute im Unterricht. Viele verwechseln Meinung mit Tatsachen, sagt sie, und Werbung mit Forschung. Ihre Schüler sollen drei Fragen stellen: Wer hat bezahlt? Wie viele Personen wurden untersucht? Hat jemand das Ergebnis wiederholt? Zweifel gehören zur Wissenschaft, betont Lenz, aber wer an allem zweifelt, lernt nichts. Am Ende der Stunde gibt es übrigens immer Schokolade. Nur zur Sicherheit."],
    ["«¡El chocolate te hace inteligente!», decían hace algunos años muchas portadas. La base era una investigación con catorce personas, pagada por un fabricante de golosinas. Ningún especialista independiente la había revisado. Aun así, el artículo se compartió cientos de miles de veces.", "La bióloga Anna Lenz usa hoy ese caso en clase. Muchos confunden opinión con hechos, dice, y publicidad con investigación. Sus alumnos tienen que hacer tres preguntas: ¿quién pagó? ¿Cuántas personas se estudiaron? ¿Alguien repitió el resultado? Las dudas son parte de la ciencia, subraya Lenz, pero quien duda de todo no aprende nada. Al final de la clase, por cierto, siempre hay chocolate. Solo por las dudas."],
    [ch("¿Quién pagó la investigación?", ["Un fabricante de golosinas", "Una universidad", "El Estado", "Un diario"], "«bezahlt von einem Süßwarenhersteller»"),
     ch("¿Cuál NO es una de las tres preguntas?", ["¿Qué edad tiene el autor?", "¿Quién pagó?", "¿Cuántas personas se estudiaron?", "¿Alguien repitió el resultado?"], "Las tres preguntas están en el texto; la edad no aparece."),
     ch("¿Qué opina Lenz de dudar de todo?", ["Que así no se aprende nada", "Que es lo ideal", "Que es obligatorio", "Que es peligroso para la salud"], "«wer an allem zweifelt, lernt nichts»"),
     tf("Participaron cuarenta personas.", false, "«mit vierzehn Personen»"),
     tf("El artículo tuvo mucha difusión.", true, "«hunderttausendfach»"),
     tf("Especialistas independientes habían aprobado el estudio.", false, "«Unabhängige Fachleute hatten sie nicht geprüft»")]),
  "kunst-b2": reading("Die Putzfrau und das Kunstwerk", "Leer sobre una obra destruida por error.", [], [], "Ein sauberer Skandal",
    ["In einem kleinen Museum stand ein Werk aus alten Flaschen und Papier. Es löste ganz unterschiedliche Reaktionen aus: Manche sprachen von einem Meisterwerk, andere sagten, das hätte ihr Kind auch machen können. Eines Morgens war es verschwunden. Die neue Reinigungskraft hatte es für Müll gehalten und weggeworfen.", "Die Versicherung tobte, die Presse lachte. Nur der Künstler blieb ruhig. Er habe bewusst provozieren wollen, erklärte er, und niemand habe ehrlicher reagiert als diese Frau. Er lud sie zum Essen ein und stellte danach ihren Besen aus. Über Geschmack lässt sich bekanntlich streiten: Der Besen wurde für das Dreifache verkauft. Die Hälfte des Geldes bekam sie."],
    ["En un museo chico había una obra hecha con botellas viejas y papel. Provocaba reacciones muy diversas: algunos hablaban de una obra maestra; otros decían que también lo podría haber hecho su hijo. Una mañana había desaparecido. La nueva empleada de limpieza la había tomado por basura y la había tirado.", "La aseguradora estaba furiosa, la prensa se reía. Solo el artista mantuvo la calma. Explicó que había querido provocar a propósito y que nadie había reaccionado con más sinceridad que esa mujer. La invitó a comer y después expuso su escoba. Sobre gustos, ya se sabe, se puede discutir: la escoba se vendió por el triple. La mitad del dinero fue para ella."],
    [ch("¿De qué estaba hecha la obra?", ["De botellas y papel", "De escobas", "De madera", "De comida"], "«aus alten Flaschen und Papier»"),
     ch("¿Por qué desapareció?", ["La tiraron por error", "La robaron", "La vendieron", "Se rompió sola"], "«für Müll gehalten und weggeworfen»"),
     ch("¿Cómo reaccionó el artista?", ["Valoró la sinceridad de la mujer", "Pidió que la echaran", "Demandó al museo", "Dejó de trabajar"], "«niemand habe ehrlicher reagiert»"),
     tf("La aseguradora se lo tomó con humor.", false, "«Die Versicherung tobte»"),
     tf("La escoba se vendió más cara que la obra.", true, "«für das Dreifache»"),
     tf("La mujer no recibió nada.", false, "«Die Hälfte des Geldes bekam sie»")]),
  "mode-b2": reading("Ein Jahr ohne neue Kleidung", "Leer sobre un experimento personal.", [], [], "Leas Experiment",
    ["Als Lea ihren Schrank ausräumte, zählte sie hundertzwölf Teile. Viele Kleidungsstücke waren kaum getragen worden, an neun hing noch das Preisschild. Kurz zuvor hatte sie einen Film gesehen, in dem Näherinnen unter schlechten Bedingungen arbeiteten. Sie beschloss, ein Jahr lang nichts Neues zu kaufen.", "Die ersten Wochen fielen ihr schwer, vor allem in der Mittagspause. Statt neu zu kaufen, ließ sie vieles ändern und tauschte mit Freundinnen. Am Ende hatte sie rund achthundert Euro gespart. Die Welt habe sie damit nicht gerettet, gibt Lea zu, solange die Hersteller jede Verantwortung von sich weisen. Verbraucher könnten aber Druck auf die Marken ausüben, und irgendwo müsse man ja anfangen. Zum Beispiel beim eigenen Schrank."],
    ["Cuando Lea vació su armario, contó ciento doce prendas. Muchas casi no se habían usado, y nueve todavía tenían la etiqueta del precio. Poco antes había visto una película en la que costureras trabajaban en malas condiciones. Decidió no comprar nada nuevo durante un año.", "Las primeras semanas le costaron, sobre todo en la pausa del mediodía. En lugar de comprar ropa nueva, mandó a arreglar muchas cosas e intercambió con amigas. Al final había ahorrado unos ochocientos euros. Con eso no salvó el mundo, admite Lea, mientras los fabricantes nieguen toda responsabilidad. Pero los consumidores podrían ejercer presión sobre las marcas, y por algún lado hay que empezar. Por ejemplo, por el propio armario."],
    [ch("¿Cuántas prendas tenía Lea?", ["112", "120", "102", "9"], "«hundertzwölf Teile»"),
     ch("¿Qué la llevó a la decisión?", ["Una película", "Una deuda", "Una amiga", "Una mudanza"], "«hatte sie einen Film gesehen»"),
     ch("¿Cuándo le costaba más?", ["En la pausa del mediodía", "Los domingos", "En vacaciones", "A la noche"], "«vor allem in der Mittagspause»"),
     tf("Ahorró unos ochocientos euros.", true, "«rund achthundert Euro»"),
     tf("Lea cree que su experimento salvó el mundo.", false, "«Die Welt habe sie damit nicht gerettet»"),
     tf("Durante ese año intercambió ropa.", true, "«tauschte mit Freundinnen»")]),
};

const P: Record<string, Lesson> = {
  "verkehrswende-b2": practice("tránsito y ciudad", "Repasar el debate del tránsito con situaciones nuevas.", [
    pcz("Die ___ Preise machen vielen Sorgen.", "Los precios que suben preocupan a muchos.", ["steigenden", "gestiegene", "steigende", "steigend"], "steigenden", "Participio I + plural con artículo: -en."),
    pcz("Ältere Menschen sind oft ___ Hilfe angewiesen.", "Las personas mayores suelen depender de ayuda.", ["auf", "an", "von", "zu"], "auf", "«angewiesen auf»."),
    pcz("Die Brücke ___ nächstes Jahr fertig werden.", "El puente estaría terminado el año que viene.", ["soll", "sollen", "sollst", "gesollt"], "soll", "Plan previsto: «soll»."),
    qz("¿Qué significa «Radwege wurden vernachlässigt»?", ["Nadie se ocupó de ellas", "Se construyeron muchas", "Se prohibieron", "Se pintaron"], "Nadie se ocupó de ellas", "«vernachlässigen» = descuidar."),
    { kind: "build", es: "Los comerciantes temen que bajen las ventas", answer: "Händler befürchten sinkende Umsätze", extra: ["steigende", "befürchtet", "Umsatz"] },
    { kind: "write", es: "Decí que el cambio solo funciona con buenas alternativas.", references: ["Der Umstieg gelingt nur mit guten Alternativen", "Nur mit guten Alternativen gelingt der Umstieg"] },
    { kind: "dictation", de: "Die Innenstadt soll weitgehend autofrei werden", es: "El centro quedaría en gran parte sin autos" },
    { kind: "speak", de: "Die Autos stauen sich jeden Morgen bis zum Stadtrand", es: "Todas las mañanas los autos hacen cola hasta las afueras" },
  ], "Dos maneras de ir al trabajo", "Una pareja en el desayuno", [
    ["f", "Eva", "Fahr doch mit dem Rad. Die Autos stauen sich jeden Morgen bis zum Stadtrand.", "Andá en bici. Todas las mañanas los autos hacen cola hasta las afueras."],
    ["m", "Tom", "Der Radweg endet mitten auf der Kreuzung. Er wurde jahrzehntelang vernachlässigt.", "La bicisenda termina en medio del cruce. La descuidaron durante décadas."],
    ["f", "Eva", "Ich fahre dort jeden Tag. Man muss nur gut aufpassen.", "Yo paso por ahí todos los días. Solo hay que tener cuidado."],
    ["m", "Tom", "Genau das ist das Problem: Es sollte auch ohne Mut funktionieren.", "Justo ese es el problema: tendría que funcionar también sin ser valiente."],
  ], [
    ch("¿Por qué Tom no va en bici?", ["La bicisenda le parece peligrosa", "No tiene bici", "Le queda lejos", "Prefiere caminar"], "«Der Radweg endet mitten auf der Kreuzung»"),
    ch("¿Qué reclama Tom?", ["Que andar en bici no exija valentía", "Que haya más autos", "Que Eva deje la bici", "Que cierren el cruce"], "«Es sollte auch ohne Mut funktionieren»"),
    tf("Eva evita ese cruce.", false, "«Ich fahre dort jeden Tag»"),
  ]),
  "wissenschaft-b2": practice("ciencia y datos", "Repasar cómo evaluar información con situaciones nuevas.", [
    pcz("Das Problem ___ sich leicht lösen.", "El problema se puede resolver fácilmente.", ["lässt", "lassen", "kann", "wird"], "lässt", "«sich lassen» + infinitivo = se puede."),
    pcz("Der Artikel wurde ___ einer Studentin geschrieben.", "El artículo fue escrito por una estudiante.", ["von", "durch", "aus", "bei"], "von", "Persona agente: «von»."),
    pcz("Ich habe dich mit deinem Bruder ___.", "Te confundí con tu hermano.", ["verwechselt", "gewechselt", "verändert", "verwechseln"], "verwechselt", "«verwechseln mit»."),
    qz("Alguien dice: «Mein Opa rauchte und wurde 95. Rauchen schadet also nicht.» ¿Cómo respondés?", ["Aus einem Einzelfall lässt sich nichts ableiten.", "Das hätte mein Opa auch gekonnt.", "Die Studie ist endgültig.", "Forschende rauchen selten."], "Aus einem Einzelfall lässt sich nichts ableiten.", "Un caso no prueba una regla."),
    { kind: "build", es: "Las dudas son parte de la ciencia", answer: "Zweifel gehören zur Wissenschaft", extra: ["zum", "gehört", "die"] },
    { kind: "write", es: "Decí que muchos confunden opinión con hechos.", references: ["Viele verwechseln Meinung mit Tatsachen", "Viele Menschen verwechseln Meinung mit Tatsachen"] },
    { kind: "dictation", de: "Forschende sollten verständlicher kommunizieren", es: "Quienes investigan deberían comunicar de forma más clara" },
    { kind: "speak", de: "Aus einem Einzelfall lässt sich nichts ableiten", es: "De un caso aislado no se puede deducir nada" },
  ], "En la redacción", "Una editora y un periodista joven", [
    ["m", "Pablo", "Ich habe eine tolle Schlagzeile: «Frühaufsteher leben länger!»", "Tengo un titular genial: «¡Los madrugadores viven más!»."],
    ["f", "Frau Aydin", "Wurde die Studie von unabhängigen Fachleuten geprüft?", "¿El estudio fue revisado por especialistas independientes?"],
    ["m", "Pablo", "Äh … Es war eine Umfrage in einer Bäckerei.", "Eh… Fue una encuesta en una panadería."],
    ["f", "Frau Aydin", "Dann schreiben Sie: «Wer früh aufsteht, bekommt frische Brötchen.»", "Entonces escriba: «Quien madruga consigue pancitos frescos»."],
  ], [
    ch("¿De dónde salían los datos?", ["De una encuesta en una panadería", "De una universidad", "De un hospital", "De un libro"], "«eine Umfrage in einer Bäckerei»"),
    ch("¿Qué opina Frau Aydin?", ["Que los datos no alcanzan", "Que es una gran noticia", "Que hay que publicarla hoy", "Que falta una foto"], "Propone un titular que solo dice lo evidente."),
    tf("El estudio había sido revisado.", false, "«Äh … Es war eine Umfrage»"),
  ]),
  "kunst-b2": practice("arte", "Repasar el debate sobre arte con situaciones nuevas.", [
    pcz("Du hättest mich anrufen ___.", "Me podrías haber llamado.", ["können", "gekonnt", "könntest", "kannst"], "können", "Doble infinitivo."),
    pcz("Der Film hat eine Debatte ___.", "La película desencadenó un debate.", ["ausgelöst", "gelöst", "auslösen", "aufgelöst"], "ausgelöst", "«auslösen» → «ausgelöst»."),
    pcz("Das neue Logo gefällt ___ Kunden nicht.", "El logo nuevo no les gusta a los clientes.", ["den", "die", "der", "das"], "den", "«gefallen» + dativo plural."),
    qz("«Er habe provozieren wollen, erklärte der Künstler.» ¿Por qué dice «habe»?", ["Reproduce lo que dijo otro", "Es una orden", "Es un deseo del autor", "Es futuro"], "Reproduce lo que dijo otro", "Estilo indirecto: Konjunktiv I."),
    { kind: "build", es: "Eso también lo podría haber pintado mi hijo", answer: "Das hätte mein Kind auch malen können", extra: ["gemalt", "hat", "könnte"] },
    { kind: "write", es: "Decí que sin apoyo del Estado muchos teatros tendrían que cerrar.", references: ["Ohne staatliche Förderung müssten viele Theater schließen", "Viele Theater müssten ohne staatliche Förderung schließen"] },
    { kind: "dictation", de: "Der Künstler wollte bewusst provozieren", es: "El artista quiso provocar a propósito" },
    { kind: "speak", de: "Kunst muss nicht jedem gefallen", es: "El arte no tiene por qué gustarle a todo el mundo" },
  ], "Un regalo difícil", "Una pareja y un cuadro", [
    ["f", "Lea", "Meine Tante hat uns ein Bild geschenkt. Selbst gemalt.", "Mi tía nos regaló un cuadro. Pintado por ella."],
    ["m", "Max", "Es löst … starke Gefühle aus.", "Provoca… sentimientos fuertes."],
    ["f", "Lea", "Kunst muss nicht jedem gefallen. Aber wo hängen wir es auf?", "El arte no tiene por qué gustarle a todo el mundo. Pero ¿dónde lo colgamos?"],
    ["m", "Max", "Im Keller. Und wenn sie kommt, im Flur.", "En el sótano. Y cuando venga, en el pasillo."],
  ], [
    ch("¿Quién pintó el cuadro?", ["La tía de Lea", "Max", "Un artista famoso", "Lea"], "«Meine Tante … Selbst gemalt»"),
    ch("¿Qué propone Max?", ["Colgarlo en el pasillo solo cuando venga la tía", "Venderlo", "Devolverlo", "Colgarlo en el living"], "«Und wenn sie kommt, im Flur»"),
    tf("A Max le encanta el cuadro.", false, "Es una respuesta diplomática: lo quiere en el sótano."),
  ]),
  "mode-b2": practice("moda", "Repasar el debate de la moda con situaciones nuevas.", [
    pcz("___ zu jammern, sollten wir handeln.", "En lugar de quejarnos, deberíamos actuar.", ["Statt", "Ohne", "Um", "Trotz"], "Statt", "«statt … zu» + infinitivo."),
    pcz("Ich ___ meine Schuhe reparieren.", "Mando a arreglar mis zapatos.", ["lasse", "lässt", "mache", "gelassen"], "lasse", "«lassen» + infinitivo: lo hace otro."),
    pcz("Unter ___ Umständen würde ich das tun.", "Bajo ninguna circunstancia lo haría.", ["keinen", "keine", "keiner", "keinem"], "keinen", "«unter» + dativo plural."),
    qz("«Die Firma weist jede Schuld von sich» significa que la empresa…", ["niega tener culpa", "acepta la culpa", "pide perdón", "echa a los culpables"], "niega tener culpa", "«etwas von sich weisen» = rechazar."),
    { kind: "build", es: "Los consumidores podrían ejercer presión sobre las marcas", answer: "Verbraucher könnten Druck auf die Marken ausüben", extra: ["konnten", "über", "der"] },
    { kind: "write", es: "Decí que muchas prendas casi no se usan.", references: ["Viele Kleidungsstücke werden kaum getragen", "Viele Kleider werden kaum getragen"] },
    { kind: "dictation", de: "Die Näherinnen arbeiten unter schlechten Bedingungen", es: "Las costureras trabajan en malas condiciones" },
    { kind: "speak", de: "Ein T-Shirt für drei Euro kann nicht fair produziert sein", es: "Una remera de tres euros no puede haberse producido de manera justa" },
  ], "En lo de la modista", "Un cliente y la modista", [
    ["m", "Herr Said", "Können Sie diese Jacke retten? Statt neu zu kaufen, lasse ich lieber vieles ändern.", "¿Puede salvar esta campera? En lugar de comprar ropa nueva, prefiero mandar a arreglar muchas cosas."],
    ["f", "Frau Beck", "Das ist gute Arbeit. Von wann ist sie?", "Es un buen trabajo. ¿De cuándo es?"],
    ["m", "Herr Said", "Von 1974. Sie gehörte meinem Vater.", "De 1974. Era de mi padre."],
    ["f", "Frau Beck", "Heute hält eine Jacke zwei Winter. Diese hier schafft noch zwanzig.", "Hoy una campera dura dos inviernos. Esta aguanta veinte más."],
  ], [
    ch("¿De quién era la campera?", ["Del padre de Herr Said", "De su hijo", "De un amigo", "De la modista"], "«Sie gehörte meinem Vater»"),
    ch("¿Qué opina la modista de la ropa actual?", ["Que dura poco", "Que es más linda", "Que es cara", "Que es más abrigada"], "«Heute hält eine Jacke zwei Winter»"),
    tf("La modista aconseja tirar la campera.", false, "«Diese hier schafft noch zwanzig»"),
  ]),
};

const L: Record<string, Lesson> = {
  "verkehrswende-b2": listening("un debate sobre el centro", "Seguir un debate largo sobre un centro sin autos.", "En la radio local", "Una urbanista y un transportista", [
    ["m", "Herr Roth", "Frau Lenz, Sie wollen die Autos aus der Stadt werfen. Wovon soll ich leben?", "Señora Lenz, usted quiere echar a los autos de la ciudad. ¿De qué voy a vivir yo?"],
    ["f", "Frau Lenz", "Niemand wird hinausgeworfen. Die Innenstadt soll weitgehend autofrei werden, Lieferungen bleiben erlaubt.", "No se echa a nadie. El centro quedaría en gran parte sin autos; los repartos siguen permitidos."],
    ["m", "Herr Roth", "Aber nur bis elf Uhr. Das schaffe ich nie.", "Pero solo hasta las once. No llego nunca."],
    ["f", "Frau Lenz", "Heute stehen Sie doch auch im Stau, oder?", "Hoy también está en el embotellamiento, ¿no?"],
    ["m", "Herr Roth", "Natürlich. Die Autos stauen sich jeden Morgen bis zum Stadtrand.", "Por supuesto. Todas las mañanas los autos hacen cola hasta las afueras."],
    ["f", "Frau Lenz", "Eben. Mit weniger Privatautos wären Sie schneller fertig.", "Exacto. Con menos autos particulares, usted terminaría antes."],
    ["m", "Herr Roth", "Mag sein. Und die Krankenschwester, die um fünf anfängt? Da fährt kein Bus.", "Puede ser. ¿Y la enfermera que empieza a las cinco? A esa hora no hay colectivo."],
    ["f", "Frau Lenz", "Ein guter Punkt. Wer auf das Auto angewiesen ist, soll eine Ausnahme bekommen.", "Buen punto. Quien depende del auto recibiría una excepción."],
    ["m", "Herr Roth", "Und wer entscheidet das?", "¿Y quién lo decide?"],
    ["f", "Frau Lenz", "Das ist ehrlich gesagt noch offen.", "La verdad, eso todavía no está definido."],
    ["m", "Herr Roth", "Sehen Sie! Erst planen, dann sperren.", "¿Ve? Primero planificar, después cerrar."],
    ["f", "Frau Lenz", "Einverstanden. Kommen Sie nächste Woche zu unserer Sitzung und planen Sie mit.", "De acuerdo. Venga la semana que viene a nuestra reunión y planifique con nosotros."],
  ], [
    ch("¿Hasta qué hora se podrían hacer repartos?", ["Hasta las once", "Hasta las cinco", "Todo el día", "Hasta las siete"], "«Aber nur bis elf Uhr»"),
    ch("¿Qué ventaja tendría Herr Roth, según Frau Lenz?", ["Terminaría antes", "Ganaría más por viaje", "Pagaría menos impuestos", "Trabajaría de noche"], "«wären Sie schneller fertig»"),
    ch("¿Qué ejemplo da Herr Roth?", ["Una enfermera que empieza a las cinco", "Un médico rural", "Una maestra", "Un panadero"], "«die Krankenschwester, die um fünf anfängt»"),
    ch("¿Qué queda sin definir?", ["Quién decide las excepciones", "Qué calles se cierran", "Cuánto cuesta el colectivo", "La fecha de la reunión"], "«Das ist … noch offen»"),
    tf("Los repartos quedarían prohibidos del todo.", false, "«Lieferungen bleiben erlaubt»"),
    tf("Frau Lenz invita a Herr Roth a participar.", true, "«planen Sie mit»"),
  ]),
  "wissenschaft-b2": listening("una entrevista sobre estudios", "Seguir una entrevista larga con una investigadora.", "En un podcast", "Un periodista y una investigadora", [
    ["m", "Herr Neumann", "Frau Aydin, warum vertrauen viele Menschen der Forschung nicht?", "Señora Aydin, ¿por qué mucha gente no confía en la investigación?"],
    ["f", "Frau Aydin", "Weil sie Sicherheit erwarten. Wissenschaftliche Erkenntnisse sind aber selten endgültig.", "Porque esperan certezas. Pero los conocimientos científicos rara vez son definitivos."],
    ["m", "Herr Neumann", "Das klingt nach einer Ausrede.", "Suena a excusa."],
    ["f", "Frau Aydin", "Im Gegenteil. Wer seine Meinung nie ändert, forscht nicht, sondern glaubt.", "Al contrario. Quien nunca cambia de opinión no investiga: cree."],
    ["m", "Herr Neumann", "Woran erkenne ich eine gute Studie?", "¿Cómo reconozco un buen estudio?"],
    ["f", "Frau Aydin", "Sie wurde von unabhängigen Fachleuten geprüft, und man weiß, wer sie bezahlt hat.", "Fue revisado por especialistas independientes, y se sabe quién lo pagó."],
    ["m", "Herr Neumann", "Und wenn mein Nachbar sagt, bei ihm habe ein Tee geholfen?", "¿Y si mi vecino dice que a él lo ayudó un té?"],
    ["f", "Frau Aydin", "Das freut mich für ihn. Aus einem Einzelfall lässt sich aber nichts ableiten.", "Me alegro por él. Pero de un caso aislado no se puede deducir nada."],
    ["m", "Herr Neumann", "Haben Sie selbst schon einmal falsch gelegen?", "¿Usted misma se equivocó alguna vez?"],
    ["f", "Frau Aydin", "Vor sechs Jahren, und zwar gründlich. Ein Student hat den Fehler gefunden.", "Hace seis años, y a fondo. Un estudiante encontró el error."],
    ["m", "Herr Neumann", "Das muss peinlich gewesen sein.", "Debe haber sido vergonzoso."],
    ["f", "Frau Aydin", "Einen Abend lang. Heute leitet er mein Labor.", "Durante una noche. Hoy él dirige mi laboratorio."],
  ], [
    ch("¿Por qué desconfía la gente, según Frau Aydin?", ["Porque espera certezas", "Porque hay pocos estudios", "Porque no lee", "Porque los científicos mienten"], "«Weil sie Sicherheit erwarten»"),
    ch("¿Qué distingue a un buen estudio?", ["Revisión independiente y financiación transparente", "Que tenga muchas páginas", "Que salga en la tele", "Que confirme lo que uno piensa"], "«geprüft», «wer sie bezahlt hat»"),
    ch("¿Quién descubrió el error de Frau Aydin?", ["Un estudiante", "Un periodista", "Su jefe", "Ella misma"], "«Ein Student hat den Fehler gefunden»"),
    ch("¿Qué hace hoy esa persona?", ["Dirige su laboratorio", "Dejó la ciencia", "Trabaja en un diario", "Estudia en otro país"], "«Heute leitet er mein Labor»"),
    tf("El té del vecino demuestra que funciona.", false, "«Aus einem Einzelfall lässt sich aber nichts ableiten»"),
    tf("Para Frau Aydin, cambiar de opinión es una debilidad.", false, "«Wer seine Meinung nie ändert, forscht nicht»"),
  ]),
  "kunst-b2": listening("una visita guiada polémica", "Seguir una discusión larga en una muestra.", "En el museo", "Una guía y un visitante", [
    ["f", "Frau Beck", "Hier sehen Sie das bekannteste Werk der Ausstellung: «Nichts Nummer vier».", "Acá ven la obra más conocida de la muestra: «Nada número cuatro»."],
    ["m", "Herr Said", "Das ist eine weiße Wand.", "Es una pared blanca."],
    ["f", "Frau Beck", "Richtig. Das Werk löst ganz unterschiedliche Reaktionen aus.", "Correcto. La obra provoca reacciones muy diversas."],
    ["m", "Herr Said", "Bei mir Ärger. Das hätte mein Kind auch malen können.", "En mí, enojo. Eso también lo podría haber pintado mi hijo."],
    ["f", "Frau Beck", "Der Künstler wollte bewusst provozieren. Offenbar mit Erfolg.", "El artista quiso provocar a propósito. Al parecer, con éxito."],
    ["m", "Herr Said", "Was hat das gekostet?", "¿Cuánto costó?"],
    ["f", "Frau Beck", "Der Stadt nichts. Eine Sammlerin hat es uns geschenkt.", "A la ciudad, nada. Nos lo regaló una coleccionista."],
    ["m", "Herr Said", "Und der Rest des Hauses?", "¿Y el resto de la casa?"],
    ["f", "Frau Beck", "Zu sechzig Prozent öffentliches Geld. Ohne staatliche Förderung müssten viele Museen schließen.", "Un sesenta por ciento es dinero público. Sin apoyo del Estado, muchos museos tendrían que cerrar."],
    ["m", "Herr Said", "Ich verstehe es trotzdem nicht. Was soll ich denn fühlen?", "Igual no lo entiendo. ¿Qué se supone que tengo que sentir?"],
    ["f", "Frau Beck", "Sie stehen seit zehn Minuten davor und reden darüber. Bei den Blumenbildern waren Sie nach drei Sekunden weg.", "Hace diez minutos que está parado enfrente, hablando de ella. De los cuadros de flores se fue a los tres segundos."],
    ["m", "Herr Said", "Hm. Das ist jetzt ärgerlich, aber Sie haben recht.", "Mmm. Me da rabia, pero tiene razón."],
  ], [
    ch("¿Cómo es la obra?", ["Una pared blanca", "Un cuadro de flores", "Una silla", "Una foto"], "«eine weiße Wand»"),
    ch("¿Cuánto le costó a la ciudad?", ["Nada", "Sesenta mil euros", "La mitad", "No se sabe"], "«Der Stadt nichts»"),
    ch("¿Qué parte del museo se paga con dinero público?", ["El 60 %", "El 16 %", "Todo", "Nada"], "«Zu sechzig Prozent»"),
    ch("¿Con qué argumento convence la guía al visitante?", ["Con que la obra lo tuvo diez minutos hablando", "Con el precio", "Con la fama del artista", "Con la opinión de la prensa"], "«Sie stehen seit zehn Minuten davor»"),
    tf("La obra fue un regalo.", true, "«Eine Sammlerin hat es uns geschenkt»"),
    tf("El visitante miró mucho tiempo los cuadros de flores.", false, "«nach drei Sekunden weg»"),
  ]),
  "mode-b2": listening("una entrevista incómoda", "Seguir una entrevista larga con el vocero de una marca.", "En la televisión", "Una periodista y un vocero", [
    ["f", "Frau Lenz", "Herr Roth, Ihr günstigstes T-Shirt kostet drei Euro. Wie ist das möglich?", "Señor Roth, su remera más barata cuesta tres euros. ¿Cómo es posible?"],
    ["m", "Herr Roth", "Durch große Mengen und wenig Werbung.", "Por las grandes cantidades y la poca publicidad."],
    ["f", "Frau Lenz", "Kritiker sagen, ein T-Shirt für drei Euro könne nicht fair produziert sein.", "Los críticos dicen que una remera de tres euros no puede haberse producido de manera justa."],
    ["m", "Herr Roth", "Unsere Lieferanten unterschreiben klare Regeln.", "Nuestros proveedores firman reglas claras."],
    ["f", "Frau Lenz", "Und wer kontrolliert sie?", "¿Y quién las controla?"],
    ["m", "Herr Roth", "Die Lieferanten berichten uns einmal im Jahr.", "Los proveedores nos informan una vez por año."],
    ["f", "Frau Lenz", "Sie kontrollieren sich also selbst. Die Näherinnen arbeiten nachweislich unter schlechten Bedingungen.", "O sea que se controlan solos. Está probado que las costureras trabajan en malas condiciones."],
    ["m", "Herr Roth", "Das sind Einzelfälle. Dafür sind wir nicht verantwortlich.", "Son casos aislados. Nosotros no somos responsables de eso."],
    ["f", "Frau Lenz", "Alle Hersteller weisen jede Verantwortung von sich. Wer trägt sie dann?", "Todos los fabricantes niegan toda responsabilidad. ¿Entonces quién la tiene?"],
    ["m", "Herr Roth", "Auch die Kunden. Teurere Mode wird nicht gekauft.", "También los clientes. La ropa más cara no se compra."],
    ["f", "Frau Lenz", "Zwanzig Cent mehr pro Stück würden den Lohn dort verdoppeln. Wären Sie dazu bereit?", "Veinte centavos más por prenda duplicarían el sueldo allá. ¿Estaría dispuesto?"],
    ["m", "Herr Roth", "Diese Frage müsste ich … intern klären.", "Esa pregunta la tendría que… aclarar internamente."],
  ], [
    ch("¿Cómo explica Herr Roth el precio?", ["Grandes cantidades y poca publicidad", "Tela de mala calidad", "Ayuda del Estado", "Fábricas propias"], "«Durch große Mengen und wenig Werbung»"),
    ch("¿Qué problema tiene el control?", ["Lo hacen los propios proveedores", "Es demasiado caro", "Se hace todos los días", "Lo hace la periodista"], "«Sie kontrollieren sich also selbst»"),
    ch("¿A quién más responsabiliza Herr Roth?", ["A los clientes", "Al gobierno", "A la prensa", "A las costureras"], "«Auch die Kunden»"),
    ch("¿Qué lograrían veinte centavos más, según la periodista?", ["Duplicar el sueldo", "Mejorar la tela", "Pagar la publicidad", "Abrir otra fábrica"], "«würden den Lohn dort verdoppeln»"),
    tf("Herr Roth responde con claridad a la última pregunta.", false, "«Diese Frage müsste ich … intern klären»"),
    tf("Herr Roth habla de casos aislados.", true, "«Das sind Einzelfälle»"),
  ]),
};

const T: Record<string, Lesson> = {
  "verkehrswende-b2": thema("palabras del tránsito", "🚚", "Sumar palabras sobre política de transporte.", ["Estas palabras aparecen en debates sobre transporte."], ["Transporte."], [
    w("die Verkehrswende", "la transformación del transporte", "🔄", "Die Verkehrswende kommt nur langsam voran.", "La transformación del transporte avanza muy de a poco."),
    w("der Lieferverkehr", "el tránsito de reparto", "🚚", "Der Lieferverkehr hat stark zugenommen.", "El tránsito de reparto aumentó mucho."),
    w("die Feinstaubbelastung", "la contaminación por partículas finas", "🌫️", "Die Feinstaubbelastung ist an der Kreuzung am höchsten.", "La contaminación por partículas finas es máxima en el cruce."),
  ], [
    cz("Der ___ hat stark zugenommen.", "El tránsito de reparto aumentó mucho.", ["Lieferverkehr", "Lieferant", "Fußgänger", "Fahrplan"], "Lieferverkehr", "Paquetes y camionetas."),
    cz("Die ___ kommt nur langsam voran.", "La transformación del transporte avanza muy de a poco.", ["Verkehrswende", "Verkehrsregel", "Baustelle", "Haltestelle"], "Verkehrswende", "«Wende» = giro, cambio."),
    { kind: "build", es: "La contaminación por partículas finas es máxima en el cruce", answer: "Die Feinstaubbelastung ist an der Kreuzung am höchsten", extra: ["die", "hoch", "auf"] },
    { kind: "write", es: "Decí que el tránsito de reparto aumentó mucho.", references: ["Der Lieferverkehr hat stark zugenommen", "Der Lieferverkehr ist stark gestiegen"] },
    { kind: "dictation", de: "Die Verkehrswende kommt nur langsam voran", es: "La transformación del transporte avanza muy de a poco" },
  ], "Cuarto paquete del día", "Dos vecinos en la puerta", [
    ["f", "Frau Beck", "Schon wieder ein Lieferwagen auf dem Radweg! Der Lieferverkehr hat stark zugenommen.", "¡Otra vez una camioneta de reparto en la bicisenda! El tránsito de reparto aumentó mucho."],
    ["m", "Herr Said", "Und die Verkehrswende kommt nur langsam voran.", "Y la transformación del transporte avanza muy de a poco."],
    ["f", "Frau Beck", "Für wen ist das Paket eigentlich?", "¿Y para quién es el paquete?"],
    ["m", "Herr Said", "Für Sie.", "Para usted."],
  ], [
    ch("¿De qué se queja Frau Beck?", ["De una camioneta en la bicisenda", "Del ruido", "De un vecino", "De una multa"], "«ein Lieferwagen auf dem Radweg»"),
    ch("¿Cuál es la ironía?", ["El paquete es para ella", "El conductor es su hijo", "Ella no usa la bici", "La calle está cerrada"], "«Für Sie»"),
    tf("Según Herr Said, el cambio va rápido.", false, "«nur langsam»"),
  ]),
  "wissenschaft-b2": thema("palabras de la investigación", "🧫", "Sumar palabras sobre método científico.", ["Estas palabras aparecen en textos de divulgación."], ["Investigación."], [
    w("der Versuchsaufbau", "el diseño del experimento", "🧪", "Der Versuchsaufbau war von Anfang an falsch.", "El diseño del experimento estaba mal desde el principio."),
    w("die Fehlerquelle", "la fuente de error", "⚠️", "Die größte Fehlerquelle ist der Mensch.", "La mayor fuente de error es el ser humano."),
    w("das Fachgebiet", "la especialidad", "📚", "Das gehört nicht zu meinem Fachgebiet.", "Eso no pertenece a mi especialidad."),
  ], [
    cz("Der ___ war von Anfang an falsch.", "El diseño del experimento estaba mal desde el principio.", ["Versuchsaufbau", "Aufzug", "Feierabend", "Zeuge"], "Versuchsaufbau", "Cómo está armado el experimento."),
    cz("Das gehört nicht zu meinem ___.", "Eso no pertenece a mi especialidad.", ["Fachgebiet", "Wohngebiet", "Fachmann", "Schulfach"], "Fachgebiet", "Área en la que uno es experto."),
    { kind: "build", es: "La mayor fuente de error es el ser humano", answer: "Die größte Fehlerquelle ist der Mensch", extra: ["große", "den", "sind"] },
    { kind: "write", es: "Decí que eso no pertenece a tu especialidad.", references: ["Das gehört nicht zu meinem Fachgebiet", "Das ist nicht mein Fachgebiet"] },
    { kind: "dictation", de: "Der Versuchsaufbau war von Anfang an falsch", es: "El diseño del experimento estaba mal desde el principio" },
  ], "Plantas que crecen con música", "Dos colegas en el laboratorio", [
    ["m", "Jan", "Pflanzen mit Musik wachsen doppelt so schnell!", "¡Las plantas con música crecen el doble de rápido!"],
    ["f", "Anna", "Wo standen die Pflanzen ohne Musik?", "¿Dónde estaban las plantas sin música?"],
    ["m", "Jan", "Im Keller. Da war es ruhig.", "En el sótano. Ahí había silencio."],
    ["f", "Anna", "Und dunkel. Der Versuchsaufbau war von Anfang an falsch, Jan.", "Y oscuridad. El diseño del experimento estaba mal desde el principio, Jan."],
  ], [
    ch("¿Qué error tuvo el experimento?", ["Las otras plantas estaban a oscuras", "La música era fea", "Faltaba agua", "Había pocas plantas"], "«Und dunkel»"),
    ch("¿Qué creía haber demostrado Jan?", ["Que la música hace crecer las plantas", "Que el sótano es húmedo", "Que las plantas necesitan luz", "Que el silencio ayuda"], "«Pflanzen mit Musik wachsen doppelt so schnell!»"),
    tf("Anna acepta el resultado.", false, "«Der Versuchsaufbau war … falsch»"),
  ]),
  "kunst-b2": thema("palabras del mundo del arte", "🖼️", "Sumar palabras sobre el mercado del arte.", ["Estas palabras aparecen en notas sobre arte."], ["Mundo del arte."], [
    w("das Meisterwerk", "la obra maestra", "🏆", "Das Meisterwerk hing jahrelang in einer Küche.", "La obra maestra estuvo años colgada en una cocina."),
    w("die Fälschung", "la falsificación", "🕵️", "Die Fälschung fiel niemandem auf.", "Nadie se dio cuenta de la falsificación."),
    w("der Kunstsammler", "el coleccionista de arte", "🎩", "Ein Kunstsammler bot sofort eine Million.", "Un coleccionista de arte ofreció enseguida un millón."),
  ], [
    cz("Die ___ fiel niemandem auf.", "Nadie se dio cuenta de la falsificación.", ["Fälschung", "Ausstellung", "Farbe", "Förderung"], "Fälschung", "De «falsch»."),
    cz("Das ___ hing jahrelang in einer Küche.", "La obra maestra estuvo años colgada en una cocina.", ["Meisterwerk", "Handwerk", "Netzwerk", "Stockwerk"], "Meisterwerk", "«Meister» + «Werk»."),
    { kind: "build", es: "Un coleccionista de arte ofreció enseguida un millón", answer: "Ein Kunstsammler bot sofort eine Million", extra: ["einen", "bat", "Millionen"] },
    { kind: "write", es: "Decí que nadie se dio cuenta de la falsificación.", references: ["Die Fälschung fiel niemandem auf", "Niemandem fiel die Fälschung auf"] },
    { kind: "dictation", de: "Das Meisterwerk hing jahrelang in einer Küche", es: "La obra maestra estuvo años colgada en una cocina" },
  ], "El cuadro de la abuela", "Dos hermanos hablan del cuadro", [
    ["f", "Lea", "Omas Bild ist echt! Ein Kunstsammler bot sofort eine Million.", "¡El cuadro de la abuela es auténtico! Un coleccionista de arte ofreció enseguida un millón."],
    ["m", "Tom", "Das Meisterwerk hing jahrelang in der Küche, direkt über dem Herd!", "¡La obra maestra estuvo años colgada en la cocina, justo encima de las hornallas!"],
    ["f", "Lea", "Und was machen wir jetzt?", "¿Y qué hacemos ahora?"],
    ["m", "Tom", "Das sagen wir ihr. Sie hält es seit vierzig Jahren für eine Fälschung.", "Se lo decimos. Hace cuarenta años que ella cree que es una falsificación."],
  ], [
    ch("¿Dónde estuvo colgado el cuadro?", ["En la cocina", "En un museo", "En el sótano", "En el dormitorio"], "«in der Küche, direkt über dem Herd»"),
    ch("¿Qué creía la abuela?", ["Que era una falsificación", "Que valía un millón", "Que era de Tom", "Que era feo"], "«für eine Fälschung»"),
    tf("El cuadro resultó ser auténtico.", true, "«Omas Bild ist echt!»"),
  ]),
  "mode-b2": thema("palabras de la industria textil", "🧵", "Sumar palabras sobre ropa y trabajo.", ["Estas palabras aparecen en notas sobre la industria de la ropa."], ["Industria textil."], [
    w("die Textilindustrie", "la industria textil", "🏭", "Die Textilindustrie verbraucht enorme Mengen Wasser.", "La industria textil consume enormes cantidades de agua."),
    w("der Hungerlohn", "el sueldo de miseria", "💸", "Für einen Hungerlohn arbeiten sie zwölf Stunden.", "Por un sueldo de miseria trabajan doce horas."),
    w("der Altkleidercontainer", "el contenedor de ropa usada", "📦", "Der Altkleidercontainer quillt schon über.", "El contenedor de ropa usada ya desborda."),
  ], [
    cz("Für einen ___ arbeiten sie zwölf Stunden.", "Por un sueldo de miseria trabajan doce horas.", ["Hungerlohn", "Mindestlohn", "Urlaub", "Vertrag"], "Hungerlohn", "No alcanza ni para comer."),
    cz("Der ___ quillt schon über.", "El contenedor de ropa usada ya desborda.", ["Altkleidercontainer", "Kleiderbügel", "Kühlschrank", "Fahrstuhl"], "Altkleidercontainer", "Ahí se deja la ropa vieja."),
    { kind: "build", es: "La industria textil consume enormes cantidades de agua", answer: "Die Textilindustrie verbraucht enorme Mengen Wasser", extra: ["gebraucht", "Menge", "der"] },
    { kind: "write", es: "Decí que por un sueldo de miseria trabajan doce horas.", references: ["Für einen Hungerlohn arbeiten sie zwölf Stunden", "Sie arbeiten zwölf Stunden für einen Hungerlohn"] },
    { kind: "dictation", de: "Der Altkleidercontainer quillt schon über", es: "El contenedor de ropa usada ya desborda" },
  ], "Bolsas en la vereda", "Dos vecinos frente al contenedor", [
    ["f", "Eva", "Der Altkleidercontainer quillt schon über. Wohin mit der Tüte?", "El contenedor de ropa usada ya desborda. ¿Dónde dejo la bolsa?"],
    ["m", "Jan", "Was ist denn drin?", "¿Y qué hay adentro?"],
    ["f", "Eva", "Sieben Pullover, fast neu.", "Siete pulóveres, casi nuevos."],
    ["m", "Jan", "Moment. Der grüne sieht aus, als wäre er genau meine Größe!", "Un momento. ¡El verde parece ser justo de mi talle!"],
  ], [
    ch("¿Qué problema tiene Eva?", ["El contenedor está lleno", "No tiene ropa", "Perdió una bolsa", "Compró de más comida"], "«quillt schon über»"),
    ch("¿Qué quiere hacer Jan?", ["Quedarse con el pulóver verde", "Vender la ropa", "Tirar la bolsa", "Llamar a la ciudad"], "«genau meine Größe!»"),
    tf("Los pulóveres están muy gastados.", false, "«fast neu»"),
  ]),
};

const F = {
  "verkehrswende-b2": { prompt: "Escribí una carta de lectores sobre un plan para sacar los autos del centro: tu postura, las objeciones de otros, a quién afecta y qué condiciones pondrías.", focus: ["Die Innenstadt soll … werden / … wurden jahrzehntelang vernachlässigt", "Händler befürchten … / Wer auf … angewiesen ist, …", "Der Umstieg gelingt nur, wenn …"], minSentences: 7 },
  "wissenschaft-b2": { prompt: "Escribí un comentario sobre la confianza en la ciencia: por qué hay dudas, un ejemplo de noticia engañosa, cómo reconocer un buen estudio y qué deberían mejorar quienes investigan.", focus: ["Wissenschaftliche Erkenntnisse sind … / Zweifel gehören zu …", "Viele verwechseln … mit … / Aus einem Einzelfall lässt sich …", "Forschende sollten …"], minSentences: 7 },
  "kunst-b2": { prompt: "Escribí una reseña de una obra que te sorprendió o molestó: describila, contá las reacciones, tu opinión y si debería financiarse con dinero público.", focus: ["Das Werk löst … aus / Der Künstler wollte …", "Das hätte … auch … können / Über Geschmack lässt sich …", "Ohne staatliche Förderung müssten …"], minSentences: 7 },
  "mode-b2": { prompt: "Escribí un artículo sobre la ropa barata: quién paga el precio real, qué responsabilidad tienen marcas y clientes, y qué cambiarías en tu propio consumo.", focus: ["Ein … für … Euro kann nicht … sein", "Die Hersteller weisen … von sich / unter schlechten Bedingungen", "Statt … zu …, lasse ich … / Verbraucher könnten …"], minSentences: 7 },
};

export const PACK_LEBEN_48: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
