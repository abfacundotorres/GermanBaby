// B2: mentiras piadosas, viajes espaciales, ideales de belleza, un idioma que cambia.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("luegen-b2", "¿Siempre la verdad?", "🤥", "B2", "Discutir cuándo una mentira ayuda y cuándo destruye.", [
    lesson("b2-lu-notluege", "Una mentira chiquita", "Matizar entre sinceridad, tacto y engaño.", "🤫", [
      v("Jeder Mensch lügt mehrmals am Tag.", "Todas las personas mienten varias veces por día.", "🤥", "Jeder Mensch lügt mehrmals am Tag. Meist geht es um Kleinigkeiten.", "Todas las personas mienten varias veces por día. En general se trata de pavadas."),
      v("Eine Notlüge kann eine Freundschaft retten.", "Una mentira piadosa puede salvar una amistad.", "🛟", "Eine Notlüge kann eine Freundschaft retten. Sie kann sie aber auch zerstören.", "Una mentira piadosa puede salvar una amistad. Pero también la puede destruir."),
      v("Wer einmal lügt, dem glaubt man nicht.", "A quien miente una vez no se le cree.", "🚫", "Wer einmal lügt, dem glaubt man nicht. Das sagte schon meine Großmutter.", "A quien miente una vez no se le cree. Ya lo decía mi abuela.", "Refrán. «glauben» + dativo: «dem»."),
      v("Sie hat ihm die Wahrheit schonend beigebracht.", "Le dijo la verdad con tacto.", "🕊️", "Sie hat ihm die Wahrheit schonend beigebracht. Er hat es trotzdem schwer genommen.", "Le dijo la verdad con tacto. Igual a él le costó aceptarla."),
      v("Er tat so, als wüsste er von nichts.", "Hizo como si no supiera nada.", "🙄", "Er tat so, als wüsste er von nichts. Sein Gesicht verriet ihn aber.", "Hizo como si no supiera nada. Pero la cara lo delató.", "«so tun, als» + Konjunktiv II; el verbo va justo después de «als»."),
      v("Früher oder später kommt alles ans Licht.", "Tarde o temprano todo sale a la luz.", "💡", "Früher oder später kommt alles ans Licht. Also sag es lieber gleich.", "Tarde o temprano todo sale a la luz. Así que mejor decilo ahora."),
    ], [
      cz("Er tat so, als ___ er von nichts.", "Hizo como si no supiera nada.", ["wüsste", "wusste", "weiß", "wissen"], "wüsste", "Comparación irreal: Konjunktiv II."),
      cz("Wer einmal lügt, ___ glaubt man nicht.", "A quien miente una vez no se le cree.", ["dem", "den", "der", "wem"], "dem", "«glauben» + dativo."),
      cz("Sie hat ihm die Wahrheit schonend ___.", "Le dijo la verdad con tacto.", ["beigebracht", "mitgebracht", "gebracht", "angebracht"], "beigebracht", "«jemandem etwas beibringen»: enseñar o comunicar algo difícil."),
      cz("Früher oder später kommt alles ___ Licht.", "Tarde o temprano todo sale a la luz.", ["ans", "am", "ins", "zum"], "ans", "Dirección: «an das» = «ans»."),
      { kind: "build", es: "Una mentira piadosa puede salvar una amistad", answer: "Eine Notlüge kann eine Freundschaft retten", extra: ["gerettet", "könnte", "Freund"] },
      { kind: "write", es: "Decí que él hizo como si no supiera nada.", references: ["Er tat so, als wüsste er von nichts", "Er tat so, als ob er von nichts wüsste"] },
      { kind: "dictation", de: "Früher oder später kommt alles ans Licht", es: "Tarde o temprano todo sale a la luz" },
      { kind: "speak", de: "Jeder Mensch lügt mehrmals am Tag", es: "Todas las personas mienten varias veces por día" },
    ], "El peinado nuevo", "Dos colegas en la oficina", [
      ["m", "Jan", "Hast du Evas neue Frisur gesehen? Ich habe gesagt, sie sei toll.", "¿Viste el peinado nuevo de Eva? Le dije que era genial."],
      ["f", "Lea", "Und findest du sie toll?", "¿Y te parece genial?"],
      ["m", "Jan", "Überhaupt nicht. Aber eine Notlüge kann eine Freundschaft retten.", "Para nada. Pero una mentira piadosa puede salvar una amistad."],
      ["f", "Lea", "Bis sie dich nach einem Foto fragt.", "Hasta que te pida una foto."],
      ["m", "Jan", "Dann tue ich so, als wäre mein Handy kaputt.", "Entonces hago como si tuviera roto el celular."],
      ["f", "Lea", "Das ist schon die zweite Lüge, Jan.", "Esa ya es la segunda mentira, Jan."],
    ], [
      ch("¿Qué piensa Jan del peinado?", ["No le gusta nada", "Le encanta", "No lo vio", "Le da igual"], "«Überhaupt nicht»"),
      ch("¿Qué señala Lea al final?", ["Que una mentira lleva a otra", "Que Eva ya lo sabe", "Que el celular está roto", "Que Jan tiene razón"], "«Das ist schon die zweite Lüge»"),
      tf("Jan le dijo a Eva lo que pensaba de verdad.", false, "«Ich habe gesagt, sie sei toll» – «Überhaupt nicht»"),
    ], ["«als ob» manda el verbo al final («als ob er nichts wüsste»); «als» solo lo deja en segundo lugar («als wüsste er nichts»)."], []),
  ], "Sos un/a psicólogo/a alemán/a que investiga las mentiras cotidianas. Tratás de usted. Le planteás al usuario dilemas concretos y repreguntás por los límites.", "Guten Tag! Wann haben Sie zuletzt gelogen?", "¡Buen día! ¿Cuándo mintió por última vez?"),

  unit("weltraum-b2", "¿Vale la pena ir al espacio?", "🚀", "B2", "Sopesar costos y beneficios de la exploración espacial.", [
    lesson("b2-wr-kosten", "Millones en órbita", "Argumentar a favor y en contra de los viajes espaciales.", "🛰️", [
      v("Die Raumfahrt verschlingt Milliarden.", "Los viajes espaciales devoran miles de millones.", "💰", "Die Raumfahrt verschlingt Milliarden. Kritiker halten das für Verschwendung.", "Los viajes espaciales devoran miles de millones. Los críticos lo consideran un derroche.", "Ojo: «die Milliarde» = mil millones."),
      v("Dieses Geld würde auf der Erde dringender gebraucht.", "Ese dinero haría más falta en la Tierra.", "🌍", "Dieses Geld würde auf der Erde dringender gebraucht. Zum Beispiel für Schulen.", "Ese dinero haría más falta en la Tierra. Por ejemplo, para escuelas."),
      v("Viele Erfindungen verdanken wir der Raumfahrt.", "Muchos inventos se los debemos a los viajes espaciales.", "💡", "Viele Erfindungen verdanken wir der Raumfahrt. Auch das Wetter lässt sich dank Satelliten besser vorhersagen.", "Muchos inventos se los debemos a los viajes espaciales. También el tiempo se puede pronosticar mejor gracias a los satélites."),
      v("Private Unternehmen drängen ins All.", "Las empresas privadas avanzan hacia el espacio.", "🏢", "Private Unternehmen drängen ins All. Die Regeln hinken hinterher.", "Las empresas privadas avanzan hacia el espacio. Las reglas vienen atrasadas."),
      v("Im Weltall schwebt immer mehr Schrott.", "En el espacio flota cada vez más chatarra.", "🛰️", "Im Weltall schwebt immer mehr Schrott. Schon kleine Teile sind gefährlich.", "En el espacio flota cada vez más chatarra. Hasta los pedazos chicos son peligrosos."),
      v("Ob es dort Leben gibt, bleibt offen.", "Si hay vida ahí, sigue siendo una incógnita.", "👽", "Ob es dort Leben gibt, bleibt offen. Die Suche geht weiter.", "Si hay vida ahí, sigue siendo una incógnita. La búsqueda continúa.", "La pregunta indirecta ocupa la primera posición."),
    ], [
      cz("Viele Erfindungen verdanken wir ___ Raumfahrt.", "Muchos inventos se los debemos a los viajes espaciales.", ["der", "die", "den", "das"], "der", "«jemandem etwas verdanken»: dativo femenino."),
      cz("Dieses Geld ___ auf der Erde dringender gebraucht.", "Ese dinero haría más falta en la Tierra.", ["würde", "wäre", "hätte", "werde"], "würde", "Pasiva en Konjunktiv II: «würde … gebraucht»."),
      cz("___ es dort Leben gibt, bleibt offen.", "Si hay vida ahí, sigue siendo una incógnita.", ["Ob", "Wenn", "Falls", "Dass"], "Ob", "Pregunta indirecta de sí o no."),
      cz("Private Unternehmen drängen ___ All.", "Las empresas privadas avanzan hacia el espacio.", ["ins", "im", "ans", "zum"], "ins", "Dirección: «in das» = «ins»."),
      { kind: "build", es: "En el espacio flota cada vez más chatarra", answer: "Im Weltall schwebt immer mehr Schrott", extra: ["viel", "schweben", "Ins"] },
      { kind: "write", es: "Decí que ese dinero haría más falta en la Tierra.", references: ["Dieses Geld würde auf der Erde dringender gebraucht", "Das Geld würde auf der Erde dringender gebraucht"] },
      { kind: "dictation", de: "Die Raumfahrt verschlingt Milliarden", es: "Los viajes espaciales devoran miles de millones" },
      { kind: "speak", de: "Ob es dort Leben gibt, bleibt offen", es: "Si hay vida ahí, sigue siendo una incógnita" },
    ], "Mirando el cielo", "Una pareja en el balcón", [
      ["f", "Eva", "Siehst du den hellen Punkt dort? Das ist die Raumstation.", "¿Ves ese punto brillante? Es la estación espacial."],
      ["m", "Tom", "Schön teuer. Dieses Geld würde auf der Erde dringender gebraucht.", "Lindo y caro. Ese dinero haría más falta en la Tierra."],
      ["f", "Eva", "Viele Erfindungen verdanken wir der Raumfahrt. Dein Wetterbericht zum Beispiel.", "Muchos inventos se los debemos a los viajes espaciales. Tu pronóstico del tiempo, por ejemplo."],
      ["m", "Tom", "Der gestern Sonne versprochen hat.", "El que ayer prometió sol."],
      ["f", "Eva", "Gut, das war ein schlechtes Beispiel.", "Bueno, ese fue un mal ejemplo."],
    ], [
      ch("¿Qué ven en el cielo?", ["La estación espacial", "Un avión", "La luna", "Un cometa"], "«Das ist die Raumstation»"),
      ch("¿Por qué era malo el ejemplo de Eva?", ["El pronóstico había fallado", "Tom no mira el tiempo", "No tenía relación con el espacio", "Era muy caro"], "«Der gestern Sonne versprochen hat»"),
      tf("Tom cree que ese dinero está bien gastado.", false, "«würde auf der Erde dringender gebraucht»"),
    ], ["Falsos equivalentes: «eine Milliarde» = mil millones; «eine Billion» = un billón (un millón de millones), igual que en español."], []),
  ], "Sos un/a periodista alemán/a que modera un debate sobre viajes espaciales. Tratás de usted. Le pedís al usuario su postura, le das contraargumentos y le pedís ejemplos.", "Guten Abend! Sollten wir Milliarden ausgeben, um ins All zu fliegen?", "¡Buenas noches! ¿Deberíamos gastar miles de millones para viajar al espacio?"),

  unit("schoenheit-b2", "¿Quién decide qué es lindo?", "🪞", "B2", "Analizar ideales de belleza y la presión que generan.", [
    lesson("b2-sc-ideal", "Con filtro o sin filtro", "Explicar de dónde sale la presión estética y cómo tomarla.", "📸", [
      v("Schönheitsideale haben sich ständig gewandelt.", "Los ideales de belleza cambiaron todo el tiempo.", "🔄", "Schönheitsideale haben sich ständig gewandelt. Vor vierhundert Jahren galt helle Haut als vornehm.", "Los ideales de belleza cambiaron todo el tiempo. Hace cuatrocientos años, la piel clara se consideraba distinguida."),
      v("Bearbeitete Bilder setzen junge Menschen unter Druck.", "Las imágenes retocadas presionan a los jóvenes.", "📱", "Bearbeitete Bilder setzen junge Menschen unter Druck. Viele wissen gar nicht, was echt ist.", "Las imágenes retocadas presionan a los jóvenes. Muchos ni siquiera saben qué es real."),
      v("Immer mehr Leute lassen sich operieren.", "Cada vez más gente se opera.", "🏥", "Immer mehr Leute lassen sich operieren. Die Risiken werden oft unterschätzt.", "Cada vez más gente se opera. Los riesgos se subestiman a menudo.", "«sich operieren lassen»: hacerse operar."),
      v("Attraktive Menschen werden oft bevorzugt.", "A la gente atractiva a menudo se la favorece.", "⭐", "Attraktive Menschen werden oft bevorzugt. Das passiert meist unbewusst.", "A la gente atractiva a menudo se la favorece. En general pasa sin darse cuenta."),
      v("Man sollte sich nicht ständig mit anderen vergleichen.", "Uno no debería compararse todo el tiempo con los demás.", "⚖️", "Man sollte sich nicht ständig mit anderen vergleichen. Leichter gesagt als getan!", "Uno no debería compararse todo el tiempo con los demás. ¡Más fácil decirlo que hacerlo!"),
      v("Schönheit liegt im Auge des Betrachters.", "La belleza está en los ojos de quien mira.", "👁️", "Schönheit liegt im Auge des Betrachters. Zum Glück, sagt mein Mann.", "La belleza está en los ojos de quien mira. Por suerte, dice mi marido."),
    ], [
      cz("Bearbeitete Bilder setzen junge Menschen ___ Druck.", "Las imágenes retocadas presionan a los jóvenes.", ["unter", "in", "auf", "über"], "unter", "«jemanden unter Druck setzen»."),
      cz("Immer mehr Leute lassen sich ___.", "Cada vez más gente se opera.", ["operieren", "operiert", "zu operieren", "operierend"], "operieren", "«lassen» + infinitivo sin «zu»."),
      cz("Schönheit liegt im Auge ___ Betrachters.", "La belleza está en los ojos de quien mira.", ["des", "der", "dem", "den"], "des", "Genitivo masculino con -s."),
      cz("Schönheitsideale haben ___ ständig gewandelt.", "Los ideales de belleza cambiaron todo el tiempo.", ["sich", "ihnen", "sie", "uns"], "sich", "«sich wandeln» = transformarse."),
      { kind: "build", es: "A la gente atractiva a menudo se la favorece", answer: "Attraktive Menschen werden oft bevorzugt", extra: ["wird", "bevorzugen", "Attraktiven"] },
      { kind: "write", es: "Decí que uno no debería compararse todo el tiempo con los demás.", references: ["Man sollte sich nicht ständig mit anderen vergleichen", "Man sollte sich nicht dauernd mit anderen vergleichen"] },
      { kind: "dictation", de: "Schönheit liegt im Auge des Betrachters", es: "La belleza está en los ojos de quien mira" },
      { kind: "speak", de: "Bearbeitete Bilder setzen junge Menschen unter Druck", es: "Las imágenes retocadas presionan a los jóvenes" },
    ], "La foto del perfil", "Una madre y su hijo adolescente", [
      ["f", "Frau Beck", "Wer ist denn das auf deinem Profilbild?", "¿Quién es ese de tu foto de perfil?"],
      ["m", "Max", "Ich, Mama. Mit einem kleinen Filter.", "Yo, mamá. Con un filtrito."],
      ["f", "Frau Beck", "Du hast da ja gar keine Nase mehr. Bearbeitete Bilder setzen junge Menschen unter Druck.", "Pero si ahí ya no tenés nariz. Las imágenes retocadas presionan a los jóvenes."],
      ["m", "Max", "Alle machen das. Du färbst dir doch auch die Haare.", "Lo hacen todos. Vos también te teñís el pelo."],
      ["f", "Frau Beck", "Das ist … etwas anderes.", "Eso es… otra cosa."],
      ["m", "Max", "Schönheit liegt im Auge des Betrachters, Mama.", "La belleza está en los ojos de quien mira, mamá."],
    ], [
      ch("¿Qué critica Frau Beck?", ["El filtro de la foto", "El corte de pelo", "La ropa de Max", "Las horas de celular"], "«Bearbeitete Bilder …»"),
      ch("¿Con qué argumento la contradice Max?", ["Ella también cambia su aspecto", "La foto es vieja", "El filtro es gratis", "A nadie le importa"], "«Du färbst dir doch auch die Haare»"),
      tf("Frau Beck tiene una respuesta convincente.", false, "«Das ist … etwas anderes»"),
    ], ["Con las partes del cuerpo, el alemán usa dativo + artículo: «Ich färbe mir die Haare», no «meine Haare»."], []),
  ], "Conducís un podcast alemán sobre autoestima. Tuteás (du). Entrevistás al usuario sobre fotos retocadas, operaciones y comparaciones, y le pedís experiencias y opiniones.", "Hi! Benutzt du Filter, wenn du Fotos postest?", "¡Hola! ¿Usás filtros cuando subís fotos?"),

  unit("sprache-b2", "Un idioma que cambia", "🗣️", "B2", "Debatir anglicismos, jergas y dialectos.", [
    lesson("b2-sw-wandel", "¿Se arruina el alemán?", "Explicar por qué cambian los idiomas y responder a los puristas.", "🔤", [
      v("Sprache verändert sich, ob man will oder nicht.", "El idioma cambia, le guste a uno o no.", "🌊", "Sprache verändert sich, ob man will oder nicht. Goethe schrieb auch anders als wir.", "El idioma cambia, le guste a uno o no. Goethe también escribía distinto que nosotros."),
      v("Englische Begriffe setzen sich immer mehr durch.", "Los términos ingleses se imponen cada vez más.", "🇬🇧", "Englische Begriffe setzen sich immer mehr durch. Im Büro hört man kaum noch etwas anderes.", "Los términos ingleses se imponen cada vez más. En la oficina casi no se oye otra cosa."),
      v("Manche fürchten um die deutsche Sprache.", "Algunos temen por el idioma alemán.", "😟", "Manche fürchten um die deutsche Sprache. Andere halten das für übertrieben.", "Algunos temen por el idioma alemán. A otros les parece exagerado."),
      v("Jugendliche prägen ständig neue Ausdrücke.", "Los adolescentes acuñan expresiones nuevas todo el tiempo.", "🧢", "Jugendliche prägen ständig neue Ausdrücke. Nach einem Jahr sind sie schon peinlich.", "Los adolescentes acuñan expresiones nuevas todo el tiempo. Después de un año ya dan vergüenza."),
      v("Für viele Dinge gibt es gar kein deutsches Wort.", "Para muchas cosas ni siquiera existe una palabra alemana.", "❓", "Für viele Dinge gibt es gar kein deutsches Wort. Oder kennst du eins für «Baby»?", "Para muchas cosas ni siquiera existe una palabra alemana. ¿O conocés una para «bebé»?"),
      v("Dialekte sterben allmählich aus.", "Los dialectos se van extinguiendo de a poco.", "🥨", "Dialekte sterben allmählich aus. Mit meiner Oma verschwindet auch ihr Plattdeutsch.", "Los dialectos se van extinguiendo de a poco. Con mi abuela desaparece también su bajo alemán.", "«aussterben» = extinguirse; forma el pasado con «sein»."),
    ], [
      cz("Englische Begriffe setzen sich immer mehr ___.", "Los términos ingleses se imponen cada vez más.", ["durch", "ein", "hin", "auf"], "durch", "«sich durchsetzen» = imponerse."),
      cz("Sprache verändert sich, ___ man will oder nicht.", "El idioma cambia, le guste a uno o no.", ["ob", "wenn", "dass", "als"], "ob", "«ob … oder nicht»."),
      cz("Manche fürchten ___ die deutsche Sprache.", "Algunos temen por el idioma alemán.", ["um", "vor", "für", "über"], "um", "«fürchten um» = temer por algo valioso."),
      cz("Dialekte sterben ___ aus.", "Los dialectos se van extinguiendo de a poco.", ["allmählich", "alltäglich", "vermutlich", "ausdrücklich"], "allmählich", "Poco a poco."),
      { kind: "build", es: "Los adolescentes acuñan expresiones nuevas todo el tiempo", answer: "Jugendliche prägen ständig neue Ausdrücke", extra: ["Eindrücke", "prägt", "neuen"] },
      { kind: "write", es: "Decí que los términos ingleses se imponen cada vez más.", references: ["Englische Begriffe setzen sich immer mehr durch", "Immer mehr englische Begriffe setzen sich durch"] },
      { kind: "dictation", de: "Dialekte sterben allmählich aus", es: "Los dialectos se van extinguiendo de a poco" },
      { kind: "speak", de: "Sprache verändert sich, ob man will oder nicht", es: "El idioma cambia, le guste a uno o no" },
    ], "Un mail en la oficina", "Un jefe mayor y una empleada joven", [
      ["m", "Herr Neumann", "«Wir challengen das Timing im Meeting.» Was soll das heißen, Lea?", "«Challengeamos el timing en el meeting». ¿Qué quiere decir eso, Lea?"],
      ["f", "Lea", "Dass wir den Zeitplan in der Sitzung besprechen.", "Que hablamos del cronograma en la reunión."],
      ["m", "Herr Neumann", "Und warum schreiben Sie das nicht so?", "¿Y por qué no lo escribe así?"],
      ["f", "Lea", "Englische Begriffe setzen sich immer mehr durch. Sprache verändert sich, ob man will oder nicht.", "Los términos ingleses se imponen cada vez más. El idioma cambia, le guste a uno o no."],
      ["m", "Herr Neumann", "Verändern darf sie sich. Aber verstehen möchte ich sie noch.", "Que cambie. Pero yo todavía quiero entenderlo."],
    ], [
      ch("¿Qué significaba el mail?", ["Hablar del cronograma en la reunión", "Cancelar la reunión", "Hacer un curso de inglés", "Cambiar de oficina"], "«den Zeitplan in der Sitzung besprechen»"),
      ch("¿Qué postura tiene Herr Neumann?", ["Acepta los cambios si se entiende", "Rechaza cualquier cambio", "Solo quiere inglés", "Le da lo mismo"], "«Verändern darf sie sich. Aber verstehen möchte ich sie noch»"),
      tf("El mail era fácil de entender para todos.", false, "«Was soll das heißen?»"),
    ], ["Los verbos ingleses se conjugan como los alemanes regulares: «ich checke, du checkst, gecheckt»."], []),
  ], "Sos lingüista en Alemania y conducís un debate. Tratás de usted. Le preguntás al usuario por los anglicismos, las jergas y los dialectos, y lo comparás con su propio idioma.", "Guten Tag! Stört es Sie, wenn Deutsche ständig englische Wörter benutzen?", "¡Buen día! ¿Le molesta que los alemanes usen todo el tiempo palabras inglesas?"),
];

const R: Record<string, Lesson> = {
  "luegen-b2": reading("Der Pullover von Tante Anna", "Leer sobre una mentira que duró años.", [], [], "Zwölf Jahre Höflichkeit",
    ["Zum Geburtstag bekam Tom von seiner Tante einen selbst gestrickten Pullover, orange mit grünen Punkten. Er tat so, als wäre er begeistert. Eine Notlüge, mehr nicht. Im nächsten Jahr kam der zweite Pullover, dann der dritte. Bei jedem Besuch zog Tom einen davon an und schwitzte.", "Nach zwölf Jahren brachte ihm seine Frau die Wahrheit schonend bei: Er müsse etwas sagen. Früher oder später komme ohnehin alles ans Licht. Tom nahm seinen Mut zusammen. Die Tante schwieg lange. Dann seufzte sie erleichtert. «Gott sei Dank», sagte sie. «Ich hasse Stricken. Aber du hast dich immer so gefreut!»"],
    ["Para su cumpleaños, Tom recibió de su tía un pulóver tejido por ella, naranja con puntos verdes. Hizo como si estuviera encantado. Una mentira piadosa, nada más. Al año siguiente llegó el segundo pulóver, después el tercero. En cada visita, Tom se ponía uno y transpiraba.", "Después de doce años, su mujer le dijo la verdad con tacto: tenía que decir algo. Tarde o temprano todo sale a la luz de todos modos. Tom juntó coraje. La tía se quedó callada un rato largo. Después suspiró aliviada. «Gracias a Dios», dijo. «Odio tejer. ¡Pero vos siempre te ponías tan contento!»."],
    [ch("¿Cómo era el pulóver?", ["Naranja con puntos verdes", "Verde con rayas", "Azul", "Blanco y negro"], "«orange mit grünen Punkten»"),
     ch("¿Quién lo convenció de hablar?", ["Su mujer", "Su tía", "Un amigo", "Nadie"], "«brachte ihm seine Frau die Wahrheit schonend bei»"),
     ch("¿Cuál es la ironía final?", ["La tía odiaba tejer", "La tía ya no veía bien", "Los pulóveres eran comprados", "Tom extraña los pulóveres"], "«Ich hasse Stricken»"),
     tf("A Tom le encantaban los pulóveres.", false, "«Er tat so, als wäre er begeistert»"),
     tf("La situación duró doce años.", true, "«Nach zwölf Jahren»"),
     tf("La tía se ofendió.", false, "«Dann seufzte sie erleichtert»")]),
  "weltraum-b2": reading("Eine Schraube auf Reisen", "Leer sobre la chatarra espacial.", [], [], "Gefährlicher Müll",
    ["Im Weltall schwebt immer mehr Schrott: alte Satelliten, Teile von Raketen, sogar ein verlorener Handschuh. Eine Schraube von wenigen Zentimetern kann dort großen Schaden anrichten, denn sie ist um ein Vielfaches schneller als eine Gewehrkugel. Deshalb muss die Raumstation gelegentlich ausweichen.", "Seit private Unternehmen ins All drängen, wächst das Problem. Kritiker sagen, das Geld würde auf der Erde dringender gebraucht. Doch ganz ohne Satelliten gäbe es keine Navigation und keinen zuverlässigen Wetterbericht. Fachleute fordern deshalb klare Regeln: Wer etwas hinaufschickt, soll es auch wieder herunterholen. «Das ist wie im Kindergarten», sagt eine Ingenieurin. «Erst aufräumen, dann weiterspielen.»"],
    ["En el espacio flota cada vez más chatarra: satélites viejos, partes de cohetes, hasta un guante perdido. Un tornillo de pocos centímetros puede causar ahí un gran daño, porque es muchas veces más rápido que una bala. Por eso la estación espacial de vez en cuando tiene que esquivar.", "Desde que las empresas privadas avanzan hacia el espacio, el problema crece. Los críticos dicen que el dinero haría más falta en la Tierra. Pero sin ningún satélite no habría navegación ni un pronóstico del tiempo confiable. Por eso los especialistas reclaman reglas claras: quien manda algo para arriba tiene que volver a bajarlo. «Es como en el jardín de infantes», dice una ingeniera. «Primero ordenar, después seguir jugando»."],
    [ch("¿Por qué es peligroso un tornillo en el espacio?", ["Por su velocidad", "Por su peso", "Por su temperatura", "Por su material"], "«um ein Vielfaches schneller als eine Gewehrkugel»"),
     ch("¿Qué se perdería sin satélites?", ["La navegación y buenos pronósticos", "La electricidad", "Los aviones", "Los libros"], "«keine Navigation und keinen zuverlässigen Wetterbericht»"),
     ch("¿Qué regla piden los especialistas?", ["Que cada uno retire lo que manda", "Que no viaje nadie", "Que pague el Estado", "Que solo vuelen robots"], "«Wer etwas hinaufschickt, soll es auch wieder herunterholen»"),
     tf("La estación espacial nunca necesita moverse.", false, "«muss die Raumstation gelegentlich ausweichen»"),
     tf("Las empresas privadas agravaron el problema.", true, "«Seit private Unternehmen ins All drängen, wächst das Problem»"),
     tf("La ingeniera propone abandonar el espacio.", false, "«Erst aufräumen, dann weiterspielen»")]),
  "schoenheit-b2": reading("Das Foto ohne Filter", "Leer sobre una modelo que cambió de rumbo.", [], [], "Annas echtes Gesicht",
    ["Anna verdiente mit perfekten Bildern viel Geld. Jeden Morgen verbrachte sie zwei Stunden damit, ihr Gesicht am Computer zu glätten. Dann schrieb ihr ein vierzehnjähriges Mädchen: «Ich möchte mich operieren lassen, damit ich so aussehe wie du.» Anna konnte an diesem Abend nicht schlafen. Sie sah ja selbst nicht so aus.", "Am nächsten Tag stellte sie zwei Fotos nebeneinander ins Netz, eins mit und eins ohne Bearbeitung. Bearbeitete Bilder setzten junge Menschen unter Druck, schrieb sie dazu, und sie habe mitgemacht. Tausende gratulierten, drei Werbepartner kündigten. Heute verdient sie weniger und schläft besser. Schönheitsideale haben sich ständig gewandelt, sagt sie. Warum also nicht noch einmal?"],
    ["Anna ganaba mucha plata con imágenes perfectas. Todas las mañanas pasaba dos horas alisando su cara en la computadora. Entonces le escribió una chica de catorce años: «Quiero operarme para verme como vos». Esa noche, Anna no pudo dormir. Si ella misma no se veía así.", "Al día siguiente subió a internet dos fotos, una al lado de la otra, una con retoque y otra sin. Las imágenes retocadas presionan a los jóvenes, escribió, y ella había participado de eso. Miles la felicitaron, tres anunciantes rompieron el contrato. Hoy gana menos y duerme mejor. Los ideales de belleza cambiaron todo el tiempo, dice. ¿Por qué no una vez más?"],
    [ch("¿Qué la hizo reaccionar?", ["El mensaje de una chica", "Una enfermedad", "Un artículo", "Una pelea con su jefe"], "«schrieb ihr ein vierzehnjähriges Mädchen»"),
     ch("¿Qué publicó?", ["Dos fotos, con y sin retoque", "Un video", "Una carta a los anunciantes", "Una foto de la chica"], "«zwei Fotos nebeneinander»"),
     ch("¿Qué consecuencia negativa tuvo?", ["Perdió tres anunciantes", "Perdió a todos sus seguidores", "Tuvo que pagar una multa", "Se quedó sin casa"], "«drei Werbepartner kündigten»"),
     tf("Anna se veía en la vida real igual que en sus fotos.", false, "«Sie sah ja selbst nicht so aus»"),
     tf("Reconoce que tuvo parte de responsabilidad.", true, "«sie habe mitgemacht»"),
     tf("Hoy gana más que antes.", false, "«Heute verdient sie weniger»")]),
  "sprache-b2": reading("Omas Wörterbuch", "Leer sobre una abuela que aprende jerga juvenil.", [], [], "Ein Heft voller Wörter",
    ["Jugendliche prägen ständig neue Ausdrücke, und Frau Lenz, achtundsiebzig, versteht ihren Enkel nicht mehr. Statt sich zu beschweren, hat sie ein Heft gekauft. Links schreibt sie seine Wörter auf, rechts die Bedeutung. Manche fürchten um die deutsche Sprache, sagt sie, aber in ihrer Jugend habe man über Jazz genauso geschimpft.", "Eines Tages wollte der Enkel auch ein Heft. Seine Oma benutzt nämlich Wörter aus ihrem Dialekt, die er nie gehört hatte. Dialekte sterben allmählich aus, das weiß er aus der Schule. Nun tauschen die beiden jeden Sonntag drei Wörter. Neulich begrüßte Frau Lenz den Pfarrer mit einem Ausdruck aus dem linken Teil ihres Heftes. Er bat höflich um eine Übersetzung."],
    ["Los adolescentes acuñan expresiones nuevas todo el tiempo, y la señora Lenz, de setenta y ocho años, ya no entiende a su nieto. En lugar de quejarse, se compró un cuaderno. A la izquierda anota las palabras de él; a la derecha, el significado. Algunos temen por el idioma alemán, dice, pero en su juventud se protestaba igual por el jazz.", "Un día, el nieto también quiso un cuaderno. Es que su abuela usa palabras de su dialecto que él nunca había oído. Los dialectos se van extinguiendo de a poco, eso lo sabe de la escuela. Ahora los dos intercambian tres palabras todos los domingos. Hace poco, la señora Lenz saludó al cura con una expresión de la parte izquierda de su cuaderno. Él pidió amablemente una traducción."],
    [ch("¿Qué hizo Frau Lenz al no entender a su nieto?", ["Se compró un cuaderno", "Se quejó en la escuela", "Le prohibió hablar así", "Hizo un curso"], "«hat sie ein Heft gekauft»"),
     ch("¿Qué aprende el nieto?", ["Palabras del dialecto de la abuela", "Inglés", "Jazz", "A cocinar"], "«Wörter aus ihrem Dialekt»"),
     ch("¿Qué pasó con el cura?", ["No entendió el saludo", "Se ofendió y se fue", "Contestó en jerga", "Le regaló un libro"], "«Er bat höflich um eine Übersetzung»"),
     tf("Frau Lenz cree que antes nadie criticaba a los jóvenes.", false, "«in ihrer Jugend habe man über Jazz genauso geschimpft»"),
     tf("Intercambian palabras los domingos.", true, "«jeden Sonntag drei Wörter»"),
     tf("Usó con el cura una palabra de su dialecto.", false, "Era de la parte izquierda, la de su nieto.")]),
};

const P: Record<string, Lesson> = {
  "luegen-b2": practice("mentiras y verdades", "Repasar matices de la sinceridad con situaciones nuevas.", [
    pcz("Sie redet, als ___ sie die Chefin.", "Habla como si fuera la jefa.", ["wäre", "war", "ist", "sein"], "wäre", "Comparación irreal: Konjunktiv II."),
    pcz("Wer Hilfe braucht, ___ helfen wir gern.", "A quien necesita ayuda, con gusto lo ayudamos.", ["dem", "den", "der", "wer"], "dem", "«helfen» + dativo."),
    pcz("Mein Opa hat mir das Schwimmen ___.", "Mi abuelo me enseñó a nadar.", ["beigebracht", "gelernt", "mitgebracht", "unterrichten"], "beigebracht", "«jemandem etwas beibringen» = enseñar."),
    qz("¿Qué es una «Notlüge»?", ["Una mentira para no herir a alguien", "Una mentira para robar", "Un error sin intención", "Un secreto de Estado"], "Una mentira para no herir a alguien", "Mentira por necesidad o cortesía."),
    { kind: "build", es: "A quien miente una vez no se le cree", answer: "Wer einmal lügt, dem glaubt man nicht", extra: ["den", "Wem", "glauben"] },
    { kind: "write", es: "Decí que ella le dijo la verdad a él con tacto.", references: ["Sie hat ihm die Wahrheit schonend beigebracht", "Sie hat ihm schonend die Wahrheit beigebracht"] },
    { kind: "dictation", de: "Er tat so, als wüsste er von nichts", es: "Hizo como si no supiera nada" },
    { kind: "speak", de: "Eine Notlüge kann eine Freundschaft retten", es: "Una mentira piadosa puede salvar una amistad" },
  ], "La torta desaparecida", "Una madre y su hijo", [
    ["f", "Frau Aydin", "Max, wo ist der Kuchen für Oma?", "Max, ¿dónde está la torta para la abuela?"],
    ["m", "Max", "Welcher Kuchen? Ich weiß von nichts.", "¿Qué torta? No sé nada."],
    ["f", "Frau Aydin", "Früher oder später kommt alles ans Licht. In deinem Fall früher: Du hast Sahne im Gesicht.", "Tarde o temprano todo sale a la luz. En tu caso, temprano: tenés crema en la cara."],
    ["m", "Max", "Das ist … Zahnpasta.", "Es… pasta de dientes."],
    ["f", "Frau Aydin", "Mit Erdbeeren?", "¿Con frutillas?"],
  ], [
    ch("¿Qué delata a Max?", ["La crema en la cara", "El plato en la pieza", "Un testigo", "El olor"], "«Du hast Sahne im Gesicht»"),
    ch("¿Qué excusa da?", ["Que es pasta de dientes", "Que fue el perro", "Que la torta estaba fea", "Que la abuela ya comió"], "«Das ist … Zahnpasta»"),
    tf("Max admite enseguida lo que hizo.", false, "«Ich weiß von nichts»"),
  ]),
  "weltraum-b2": practice("viajes espaciales", "Repasar el debate espacial con situaciones nuevas.", [
    pcz("Diesen Erfolg verdanke ich ___ Lehrern.", "Este éxito se lo debo a mis profesores.", ["meinen", "meine", "meiner", "meines"], "meinen", "«verdanken» + dativo plural."),
    pcz("___ er kommt, wissen wir noch nicht.", "Si viene, todavía no lo sabemos.", ["Ob", "Wenn", "Falls", "Als"], "Ob", "Pregunta indirecta."),
    pcz("Mit mehr Personal ___ schneller gearbeitet.", "Con más personal se trabajaría más rápido.", ["würde", "wäre", "hätte", "werde"], "würde", "Pasiva hipotética."),
    qz("¿Cuánto es «eine Milliarde»?", ["Mil millones", "Un millón", "Un billón", "Cien millones"], "Mil millones", "«Milliarde» = 1.000.000.000."),
    { kind: "build", es: "Muchos inventos se los debemos a los viajes espaciales", answer: "Viele Erfindungen verdanken wir der Raumfahrt", extra: ["die", "Dank", "uns"] },
    { kind: "write", es: "Decí que en el espacio flota cada vez más chatarra.", references: ["Im Weltall schwebt immer mehr Schrott", "Im All schwebt immer mehr Schrott"] },
    { kind: "dictation", de: "Private Unternehmen drängen ins All", es: "Las empresas privadas avanzan hacia el espacio" },
    { kind: "speak", de: "Dieses Geld würde auf der Erde dringender gebraucht", es: "Ese dinero haría más falta en la Tierra" },
  ], "La clase de ciencias", "Un profesor y una alumna", [
    ["m", "Herr Roth", "Ob es dort Leben gibt, bleibt offen. Fragen?", "Si hay vida ahí, sigue siendo una incógnita. ¿Preguntas?"],
    ["f", "Mia", "Und wenn sie uns längst gefunden haben?", "¿Y si ellos nos encontraron hace rato?"],
    ["m", "Herr Roth", "Warum sollten sie sich dann nicht melden?", "¿Y entonces por qué no se comunicarían?"],
    ["f", "Mia", "Vielleicht haben sie unsere Nachrichten gesehen.", "Quizás vieron nuestros noticieros."],
  ], [
    ch("¿Qué insinúa Mia?", ["Que los extraterrestres nos evitan", "Que no hay vida en otro lado", "Que las noticias son falsas", "Que quiere ser astronauta"], "«Vielleicht haben sie unsere Nachrichten gesehen»"),
    ch("¿Qué afirma el profesor sobre la vida en otros lugares?", ["Que no se sabe", "Que existe", "Que es imposible", "Que ya se encontró"], "«bleibt offen»"),
    tf("Mia habla con ironía.", true, "Sugiere que nuestras noticias los espantaron."),
  ]),
  "schoenheit-b2": practice("belleza", "Repasar la presión estética con situaciones nuevas.", [
    pcz("Mein Chef setzt mich ständig unter ___.", "Mi jefe me presiona todo el tiempo.", ["Druck", "Drucker", "Eindruck", "Ausdruck"], "Druck", "«unter Druck setzen»."),
    pcz("Ich ___ mir morgen die Haare schneiden.", "Mañana me corto el pelo (en la peluquería).", ["lasse", "mache", "werde", "gehe"], "lasse", "Lo hace otro: «lassen»."),
    pcz("Bei gleicher Qualifikation werden Frauen ___.", "A igual calificación se favorece a las mujeres.", ["bevorzugt", "bevorzugen", "bevorzugte", "bezogen"], "bevorzugt", "Pasiva: participio."),
    qz("«Leichter gesagt als getan» significa que algo…", ["suena fácil, pero cuesta", "ya está hecho", "es fácil de verdad", "no se debe decir"], "suena fácil, pero cuesta", "Más fácil decirlo que hacerlo."),
    { kind: "build", es: "Cada vez más gente se opera", answer: "Immer mehr Leute lassen sich operieren", extra: ["lässt", "operiert", "viele"] },
    { kind: "write", es: "Decí que las imágenes retocadas presionan a los jóvenes.", references: ["Bearbeitete Bilder setzen junge Menschen unter Druck", "Bearbeitete Bilder setzen junge Leute unter Druck"] },
    { kind: "dictation", de: "Attraktive Menschen werden oft bevorzugt", es: "A la gente atractiva a menudo se la favorece" },
    { kind: "speak", de: "Schönheitsideale haben sich ständig gewandelt", es: "Los ideales de belleza cambiaron todo el tiempo" },
  ], "Primera cana", "Una pareja frente al espejo", [
    ["m", "Tom", "Ein graues Haar! Das ist der Anfang vom Ende.", "¡Una cana! Es el principio del fin."],
    ["f", "Lea", "Mir gefällt es. Schönheit liegt im Auge des Betrachters.", "A mí me gusta. La belleza está en los ojos de quien mira."],
    ["m", "Tom", "Soll ich mir die Haare färben lassen?", "¿Me hago teñir el pelo?"],
    ["f", "Lea", "Wegen einem Haar? Reiß es einfach aus!", "¿Por un pelo? ¡Arrancátelo y listo!"],
    ["m", "Tom", "Es waren schon sieben.", "Ya eran siete."],
  ], [
    ch("¿Qué le preocupa a Tom?", ["Las canas", "Las arrugas", "El peso", "La ropa"], "«Ein graues Haar!»"),
    ch("¿Qué descubre Lea al final?", ["Que Tom ya se arrancó varias", "Que Tom se tiñe", "Que ella también tiene canas", "Que Tom bromea"], "«Es waren schon sieben»"),
    tf("A Lea le disgusta la cana.", false, "«Mir gefällt es»"),
  ]),
  "sprache-b2": practice("cambios del idioma", "Repasar el debate sobre el idioma con situaciones nuevas.", [
    pcz("Am Ende hat sich die bessere Idee ___.", "Al final se impuso la mejor idea.", ["durchgesetzt", "durchsetzen", "eingesetzt", "umgesetzt"], "durchgesetzt", "«sich durchsetzen»."),
    pcz("Viele Arbeiter fürchten ___ ihre Stelle.", "Muchos obreros temen por su puesto.", ["um", "vor", "an", "auf"], "um", "Temer por algo que podés perder."),
    pcz("Die Dinosaurier ___ vor Millionen Jahren ausgestorben.", "Los dinosaurios se extinguieron hace millones de años.", ["sind", "haben", "werden", "wurden"], "sind", "«aussterben» con «sein»."),
    qz("«Jugendliche prägen neue Ausdrücke.» ¿Qué hacen?", ["Crean y difunden expresiones", "Prohíben expresiones", "Traducen expresiones", "Olvidan expresiones"], "Crean y difunden expresiones", "«prägen» = acuñar, marcar."),
    { kind: "build", es: "Algunos temen por el idioma alemán", answer: "Manche fürchten um die deutsche Sprache", extra: ["vor", "der", "deutschen"] },
    { kind: "write", es: "Decí que para muchas cosas ni siquiera existe una palabra alemana.", references: ["Für viele Dinge gibt es gar kein deutsches Wort", "Es gibt für viele Dinge gar kein deutsches Wort"] },
    { kind: "dictation", de: "Englische Begriffe setzen sich immer mehr durch", es: "Los términos ingleses se imponen cada vez más" },
    { kind: "speak", de: "Jugendliche prägen ständig neue Ausdrücke", es: "Los adolescentes acuñan expresiones nuevas todo el tiempo" },
  ], "En una panadería de Múnich", "Una clienta del norte y un panadero", [
    ["f", "Eva", "Guten Tag, zwei Brötchen, bitte.", "Buen día, dos pancitos, por favor."],
    ["m", "Herr Said", "Bei uns heißen die Semmeln.", "Acá les decimos de otra manera."],
    ["f", "Eva", "Und in Berlin Schrippen. Ich dachte, Dialekte sterben allmählich aus?", "Y en Berlín, de otra más. Pensé que los dialectos se iban extinguiendo de a poco."],
    ["m", "Herr Said", "Bei uns nicht. Ich komme aus Ägypten und sage auch Semmel.", "Acá no. Yo soy de Egipto y también le digo así."],
  ], [
    ch("¿Sobre qué hablan?", ["Sobre cómo se llama el pan en cada región", "Sobre el precio del pan", "Sobre una receta", "Sobre un viaje"], "«Semmeln», «Schrippen», «Brötchen»"),
    ch("¿De dónde es el panadero?", ["De Egipto", "De Múnich", "De Berlín", "De Austria"], "«Ich komme aus Ägypten»"),
    tf("El panadero adoptó la palabra local.", true, "«sage auch Semmel»"),
  ]),
};

const L: Record<string, Lesson> = {
  "luegen-b2": listening("una entrevista sobre la mentira", "Seguir una entrevista larga con una psicóloga.", "En un podcast", "Un periodista y una psicóloga", [
    ["m", "Herr Roth", "Frau Aydin, stimmt es, dass jeder Mensch mehrmals am Tag lügt?", "Señora Aydin, ¿es cierto que todas las personas mienten varias veces por día?"],
    ["f", "Frau Aydin", "Das hängt davon ab, was Sie Lüge nennen. Ist «Mir geht es gut» eine?", "Depende de a qué le llame mentira. ¿«Estoy bien» es una?"],
    ["m", "Herr Roth", "Wenn es nicht stimmt, schon.", "Si no es verdad, sí."],
    ["f", "Frau Aydin", "Dann haben Sie heute sicher auch schon gelogen.", "Entonces seguro que hoy usted también mintió."],
    ["m", "Herr Roth", "Erwischt. Ab wann ist eine Lüge denn gefährlich?", "Me descubrió. ¿A partir de cuándo es peligrosa una mentira?"],
    ["f", "Frau Aydin", "Wenn sie nur dem nützt, der lügt. Eine Notlüge schützt dagegen oft den anderen.", "Cuando le sirve solo a quien miente. Una mentira piadosa, en cambio, muchas veces protege al otro."],
    ["m", "Herr Roth", "Sollte man einem Kranken die Wahrheit sagen?", "¿Habría que decirle la verdad a un enfermo?"],
    ["f", "Frau Aydin", "Ja, aber man kann sie ihm schonend beibringen. Und man sollte fragen, wie viel er wissen will.", "Sí, pero se le puede decir con tacto. Y habría que preguntarle cuánto quiere saber."],
    ["m", "Herr Roth", "Und Kinder? Mein Sohn tut immer so, als wüsste er von nichts.", "¿Y los chicos? Mi hijo siempre hace como si no supiera nada."],
    ["f", "Frau Aydin", "Das ist sogar ein gutes Zeichen. Zum Lügen muss man sich in andere hineinversetzen können.", "Hasta es una buena señal. Para mentir hay que poder ponerse en el lugar del otro."],
    ["m", "Herr Roth", "Soll ich ihn also loben?", "¿O sea que lo tengo que felicitar?"],
    ["f", "Frau Aydin", "Lieber nicht. Aber Sie können sich heimlich freuen.", "Mejor no. Pero se puede alegrar en secreto."],
  ], [
    ch("¿Cuándo es peligrosa una mentira, según la psicóloga?", ["Cuando solo beneficia a quien miente", "Siempre", "Cuando la dice un chico", "Cuando es corta"], "«Wenn sie nur dem nützt, der lügt»"),
    ch("¿Qué aconseja con un enfermo?", ["Preguntarle cuánto quiere saber", "No decirle nada", "Decirle todo de golpe", "Hablar solo con la familia"], "«man sollte fragen, wie viel er wissen will»"),
    ch("¿Por qué es buena señal que un chico mienta?", ["Muestra que entiende lo que piensa el otro", "Muestra que es valiente", "Significa que duerme bien", "Quiere decir que lee mucho"], "«sich in andere hineinversetzen können»"),
    ch("¿Qué debe hacer el padre?", ["Alegrarse sin decirlo", "Felicitarlo", "Castigarlo", "Mentirle también"], "«Sie können sich heimlich freuen»"),
    tf("Para el periodista, «Estoy bien» puede ser mentira.", true, "«Wenn es nicht stimmt, schon»"),
    tf("La psicóloga condena todas las mentiras por igual.", false, "Distingue la mentira piadosa de la que solo beneficia a quien miente."),
  ]),
  "weltraum-b2": listening("un debate sobre el espacio", "Seguir un debate largo sobre costos y beneficios.", "En la radio", "Una ingeniera y un político", [
    ["m", "Herr Neumann", "Die Raumfahrt verschlingt Milliarden, während bei uns Brücken gesperrt werden.", "Los viajes espaciales devoran miles de millones mientras acá se cierran puentes."],
    ["f", "Frau Lenz", "Wissen Sie, womit man heute erkennt, dass eine Brücke sich bewegt? Mit Satelliten.", "¿Sabe con qué se detecta hoy que un puente se mueve? Con satélites."],
    ["m", "Herr Neumann", "Satelliten, gut. Aber muss unbedingt jemand zum Mars fliegen?", "Satélites, bien. Pero ¿hace falta sí o sí que alguien vuele a Marte?"],
    ["f", "Frau Lenz", "Unbedingt nicht. Roboter sind billiger und beschweren sich seltener.", "Sí o sí, no. Los robots son más baratos y se quejan menos."],
    ["m", "Herr Neumann", "Da sind wir uns ja einig!", "¡Entonces estamos de acuerdo!"],
    ["f", "Frau Lenz", "Nicht ganz. Menschen begeistern. Nach jedem Flug wollen mehr junge Leute Technik studieren.", "No del todo. Las personas entusiasman. Después de cada vuelo, más jóvenes quieren estudiar algo técnico."],
    ["m", "Herr Neumann", "Und was halten Sie davon, dass private Unternehmen ins All drängen?", "¿Y qué opina de que las empresas privadas avancen hacia el espacio?"],
    ["f", "Frau Lenz", "Das senkt die Preise, aber niemand räumt auf. Im Weltall schwebt immer mehr Schrott.", "Baja los precios, pero nadie ordena. En el espacio flota cada vez más chatarra."],
    ["m", "Herr Neumann", "Wer müsste das regeln?", "¿Quién tendría que regularlo?"],
    ["f", "Frau Lenz", "Alle Staaten gemeinsam. Der wichtigste Vertrag stammt aus dem Jahr 1967.", "Todos los Estados juntos. El tratado más importante es del año 1967."],
    ["m", "Herr Neumann", "Da war ich noch im Kindergarten.", "Yo todavía estaba en el jardín de infantes."],
    ["f", "Frau Lenz", "Und seitdem ist einiges passiert, unten wie oben.", "Y desde entonces pasaron unas cuantas cosas, abajo y arriba."],
  ], [
    ch("¿Para qué ejemplo cotidiano sirven los satélites, según Frau Lenz?", ["Para vigilar puentes", "Para pagar impuestos", "Para lavar autos", "Para enseñar idiomas"], "«dass eine Brücke sich bewegt? Mit Satelliten»"),
    ch("¿Por qué defiende los vuelos con personas?", ["Porque entusiasman a los jóvenes", "Porque son más baratos", "Porque son más seguros", "Porque los robots fallan"], "«Menschen begeistern»"),
    ch("¿Qué crítica hace a las empresas privadas?", ["Nadie retira la chatarra", "Suben los precios", "No contratan jóvenes", "Vuelan poco"], "«niemand räumt auf»"),
    ch("¿De cuándo es el tratado principal?", ["De 1967", "De 1976", "De 1957", "De 1997"], "«aus dem Jahr 1967»"),
    tf("Frau Lenz cree que es imprescindible mandar gente a Marte.", false, "«Unbedingt nicht»"),
    tf("Las empresas privadas abarataron los vuelos.", true, "«Das senkt die Preise»"),
  ]),
  "schoenheit-b2": listening("una consulta en la clínica", "Seguir una conversación larga con un cirujano.", "En una clínica", "Un cirujano y una paciente", [
    ["m", "Herr Said", "Guten Tag, Frau Beck. Was möchten Sie ändern lassen?", "Buen día, señora Beck. ¿Qué quiere que le cambiemos?"],
    ["f", "Frau Beck", "Meine Nase. Seit dreißig Jahren stört sie mich.", "La nariz. Hace treinta años que me molesta."],
    ["m", "Herr Said", "Haben Sie Probleme beim Atmen?", "¿Tiene problemas para respirar?"],
    ["f", "Frau Beck", "Nein, nur beim Blick in den Spiegel.", "No, solo al mirarme al espejo."],
    ["m", "Herr Said", "Warum gerade jetzt?", "¿Por qué justo ahora?"],
    ["f", "Frau Beck", "Ich bewerbe mich um eine neue Stelle. Attraktive Menschen werden oft bevorzugt.", "Me postulo a un puesto nuevo. A la gente atractiva a menudo se la favorece."],
    ["m", "Herr Said", "Das stimmt leider. Aber eine Operation ist keine Bewerbung. Es gibt Risiken.", "Lamentablemente es cierto. Pero una operación no es una postulación. Hay riesgos."],
    ["f", "Frau Beck", "Immer mehr Leute lassen sich operieren, und Sie raten mir ab?", "Cada vez más gente se opera, ¿y usted me lo desaconseja?"],
    ["m", "Herr Said", "Ich rate Ihnen, drei Monate zu warten. Wer dann noch will, dem helfe ich gern.", "Le aconsejo que espere tres meses. A quien después todavía quiera, lo ayudo con gusto."],
    ["f", "Frau Beck", "Und wie viele kommen wieder?", "¿Y cuántos vuelven?"],
    ["m", "Herr Said", "Etwa die Hälfte. Die andere Hälfte schickt mir Urlaubsfotos.", "Más o menos la mitad. La otra mitad me manda fotos de vacaciones."],
    ["f", "Frau Beck", "Mit der alten Nase?", "¿Con la nariz de siempre?"],
  ], [
    ch("¿Qué quiere operarse Frau Beck?", ["La nariz", "Los ojos", "La boca", "Las orejas"], "«Meine Nase»"),
    ch("¿Por qué lo quiere ahora?", ["Busca trabajo", "Se casa", "Tiene dolores", "Cumple años"], "«Ich bewerbe mich um eine neue Stelle»"),
    ch("¿Qué le aconseja el médico?", ["Esperar tres meses", "Operarse mañana", "Cambiar de médico", "Hacer dieta"], "«drei Monate zu warten»"),
    ch("¿Cuántos vuelven después de la espera?", ["Más o menos la mitad", "Todos", "Un tercio", "Ninguno"], "«Etwa die Hälfte»"),
    tf("Frau Beck tiene problemas para respirar.", false, "«Nein, nur beim Blick in den Spiegel»"),
    tf("El médico niega que el aspecto influya en el trabajo.", false, "«Das stimmt leider»"),
  ]),
  "sprache-b2": listening("una charla con una lingüista", "Seguir una entrevista larga sobre los cambios del idioma.", "En la radio", "Un oyente y una lingüista", [
    ["m", "Herr Roth", "Ich rufe an, weil ich mich ärgere. Unser Deutsch geht kaputt!", "Llamo porque estoy enojado. ¡Nuestro alemán se arruina!"],
    ["f", "Frau Aydin", "Woran merken Sie das?", "¿En qué lo nota?"],
    ["m", "Herr Roth", "Überall «Sale», «Meeting», «Feedback». Englische Begriffe setzen sich immer mehr durch.", "En todos lados «sale», «meeting», «feedback». Los términos ingleses se imponen cada vez más."],
    ["f", "Frau Aydin", "Stört Sie auch das Wort «Fenster»?", "¿También le molesta la palabra «ventana»?"],
    ["m", "Herr Roth", "Natürlich nicht, das ist Deutsch.", "Por supuesto que no, eso es alemán."],
    ["f", "Frau Aydin", "Es kommt aus dem Lateinischen. Die Römer haben es mitgebracht.", "Viene del latín. Lo trajeron los romanos."],
    ["m", "Herr Roth", "Das ist aber lange her.", "Pero eso fue hace mucho."],
    ["f", "Frau Aydin", "Eben. In tausend Jahren ist «Meeting» vielleicht ein altes deutsches Wort.", "Exacto. En mil años, «meeting» quizás sea una vieja palabra alemana."],
    ["m", "Herr Roth", "Und meine Enkelin? Die versteht kein Plattdeutsch mehr.", "¿Y mi nieta? Ya no entiende bajo alemán."],
    ["f", "Frau Aydin", "Das ist schade. Dialekte sterben allmählich aus, wenn man sie nicht spricht. Sprechen Sie es denn mit ihr?", "Es una pena. Los dialectos se van extinguiendo de a poco si no se hablan. ¿Usted lo habla con ella?"],
    ["m", "Herr Roth", "Ähm, eigentlich nicht.", "Eh, en realidad no."],
    ["f", "Frau Aydin", "Dann fangen Sie heute Abend an. Das hilft mehr als jeder Anruf.", "Entonces empiece esta noche. Ayuda más que cualquier llamada."],
  ], [
    ch("¿De qué se queja Herr Roth?", ["De las palabras inglesas", "Del volumen de la radio", "De los profesores", "De las ventanas"], "«Überall «Sale», «Meeting» …»"),
    ch("¿Para qué menciona Frau Aydin la palabra «ventana»?", ["Para mostrar que también es un préstamo", "Porque hace frío", "Para corregir su pronunciación", "Porque es inglesa"], "«Es kommt aus dem Lateinischen»"),
    ch("¿Quién ya no entiende bajo alemán?", ["Su nieta", "Su mujer", "La lingüista", "Él mismo"], "«meine Enkelin»"),
    ch("¿Qué le aconseja?", ["Hablar el dialecto con ella", "Llamar más seguido", "Prohibir el inglés", "Escribir una carta"], "«Dann fangen Sie heute Abend an»"),
    tf("Herr Roth habla el dialecto con su nieta.", false, "«eigentlich nicht»"),
    tf("La lingüista cree que «meeting» podría volverse una palabra alemana.", true, "«In tausend Jahren …»"),
  ]),
};

const T: Record<string, Lesson> = {
  "luegen-b2": thema("palabras de la mentira", "🎭", "Sumar palabras sobre engaños.", ["Estas palabras aparecen cuando alguien no dice toda la verdad."], ["Mentiras."], [
    w("die Halbwahrheit", "la verdad a medias", "🌗", "Eine Halbwahrheit ist oft schlimmer als eine Lüge.", "Una verdad a medias suele ser peor que una mentira."),
    w("der Lügendetektor", "el detector de mentiras", "📈", "Der Lügendetektor misst nur die Aufregung.", "El detector de mentiras mide solo los nervios."),
    w("das Schuldgefühl", "el sentimiento de culpa", "😣", "Das Schuldgefühl ließ sie nicht schlafen.", "El sentimiento de culpa no la dejaba dormir."),
  ], [
    cz("Eine ___ ist oft schlimmer als eine Lüge.", "Una verdad a medias suele ser peor que una mentira.", ["Halbwahrheit", "Halbzeit", "Wahrheit", "Mehrheit"], "Halbwahrheit", "Cierto, pero incompleto."),
    cz("Der ___ misst nur die Aufregung.", "El detector de mentiras mide solo los nervios.", ["Lügendetektor", "Kalender", "Blutdruck", "Rauchmelder"], "Lügendetektor", "Aparato que se ve en las películas policiales."),
    { kind: "build", es: "El sentimiento de culpa no la dejaba dormir", answer: "Das Schuldgefühl ließ sie nicht schlafen", extra: ["ihr", "lassen", "geschlafen"] },
    { kind: "write", es: "Decí que una verdad a medias suele ser peor que una mentira.", references: ["Eine Halbwahrheit ist oft schlimmer als eine Lüge", "Eine Halbwahrheit ist häufig schlimmer als eine Lüge"] },
    { kind: "dictation", de: "Der Lügendetektor misst nur die Aufregung", es: "El detector de mentiras mide solo los nervios" },
  ], "El auto rayado", "Una pareja en el garaje", [
    ["m", "Max", "Ich habe dein Auto gewaschen!", "¡Te lavé el auto!"],
    ["f", "Eva", "Wie lieb! Und warum schaust du so?", "¡Qué dulce! ¿Y por qué ponés esa cara?"],
    ["m", "Max", "Na ja, das war nur eine Halbwahrheit. Gewaschen und … gegen die Mauer gefahren.", "Bueno, era solo una verdad a medias. Lo lavé y… lo choqué contra la pared."],
    ["f", "Eva", "Danke, dass du es sagst. Dein Schuldgefühl war übrigens lauter als der Knall.", "Gracias por decirlo. Tu sentimiento de culpa, por cierto, hizo más ruido que el golpe."],
  ], [
    ch("¿Qué ocultaba Max?", ["Que chocó el auto", "Que no lo lavó", "Que lo vendió", "Que perdió la llave"], "«gegen die Mauer gefahren»"),
    ch("¿Qué insinúa Eva al final?", ["Que ya lo sabía", "Que está furiosa", "Que no le cree", "Que quiere otro auto"], "Había oído el golpe: «lauter als der Knall»."),
    tf("Max termina diciendo toda la verdad.", true, "«Danke, dass du es sagst»"),
  ]),
  "weltraum-b2": thema("palabras del espacio", "🛰️", "Sumar palabras sobre astronáutica.", ["Estas palabras aparecen en noticias sobre el espacio."], ["Espacio."], [
    w("die Schwerelosigkeit", "la ingravidez", "🧑‍🚀", "In der Schwerelosigkeit schrumpfen die Muskeln.", "En la ingravidez los músculos se achican."),
    w("die Umlaufbahn", "la órbita", "🔄", "Die Umlaufbahn liegt vierhundert Kilometer über uns.", "La órbita está a cuatrocientos kilómetros sobre nosotros."),
    w("der Satellit", "el satélite", "🛰️", "Der Satellit liefert täglich neue Daten.", "El satélite envía datos nuevos todos los días."),
  ], [
    cz("In der ___ schrumpfen die Muskeln.", "En la ingravidez los músculos se achican.", ["Schwerelosigkeit", "Schwierigkeit", "Arbeitslosigkeit", "Geschwindigkeit"], "Schwerelosigkeit", "Sin peso: flotás."),
    cz("Die ___ liegt vierhundert Kilometer über uns.", "La órbita está a cuatrocientos kilómetros sobre nosotros.", ["Umlaufbahn", "Autobahn", "Straßenbahn", "Umleitung"], "Umlaufbahn", "Camino alrededor de la Tierra."),
    { kind: "build", es: "El satélite envía datos nuevos todos los días", answer: "Der Satellit liefert täglich neue Daten", extra: ["neuen", "Das", "liefern"] },
    { kind: "write", es: "Decí que en la ingravidez los músculos se achican.", references: ["In der Schwerelosigkeit schrumpfen die Muskeln", "Die Muskeln schrumpfen in der Schwerelosigkeit"] },
    { kind: "dictation", de: "Die Umlaufbahn liegt vierhundert Kilometer über uns", es: "La órbita está a cuatrocientos kilómetros sobre nosotros" },
  ], "Preguntas a una astronauta", "Un chico y una astronauta en una escuela", [
    ["m", "Max", "Wie schläft man in der Schwerelosigkeit?", "¿Cómo se duerme en la ingravidez?"],
    ["f", "Frau Lenz", "Im Schlafsack an der Wand. Sonst schwebt man nachts gegen die Kollegen.", "En una bolsa de dormir en la pared. Si no, de noche uno flota y choca con los colegas."],
    ["m", "Max", "Und was haben Sie am meisten vermisst?", "¿Y qué fue lo que más extrañó?"],
    ["f", "Frau Lenz", "Regen. Und dass Sachen liegen bleiben, wo man sie hinlegt.", "La lluvia. Y que las cosas se queden donde uno las deja."],
  ], [
    ch("¿Por qué duermen sujetos a la pared?", ["Para no flotar y chocar", "Porque no hay camas", "Por el frío", "Por el ruido"], "«Sonst schwebt man nachts gegen die Kollegen»"),
    ch("¿Qué extrañó la astronauta?", ["La lluvia", "La comida", "La tele", "El auto"], "«Regen»"),
    tf("En la ingravidez las cosas se quedan donde las dejás.", false, "Eso era justo lo que extrañaba."),
  ]),
  "schoenheit-b2": thema("palabras sobre el aspecto", "💄", "Sumar palabras sobre belleza y presión.", ["Estas palabras aparecen en debates sobre el aspecto físico."], ["Aspecto."], [
    w("der Schönheitswahn", "la obsesión por la belleza", "🌀", "Der Schönheitswahn macht manche regelrecht krank.", "La obsesión por la belleza enferma a algunos, literalmente."),
    w("die Falte", "la arruga", "👵", "Jede Falte erzählt eine Geschichte.", "Cada arruga cuenta una historia."),
    w("das Schönheitsideal", "el ideal de belleza", "🗿", "Das Schönheitsideal hält sich hartnäckig.", "El ideal de belleza persiste con terquedad."),
  ], [
    cz("Jede ___ erzählt eine Geschichte.", "Cada arruga cuenta una historia.", ["Falte", "Falle", "Farbe", "Fahrt"], "Falte", "Aparece con los años; también es un pliegue de la ropa."),
    cz("Der ___ macht manche regelrecht krank.", "La obsesión por la belleza enferma a algunos, literalmente.", ["Schönheitswahn", "Schönheitssalon", "Winterschlaf", "Urlaub"], "Schönheitswahn", "«Wahn» = locura, obsesión."),
    { kind: "build", es: "El ideal de belleza persiste con terquedad", answer: "Das Schönheitsideal hält sich hartnäckig", extra: ["halten", "Der", "ihn"] },
    { kind: "write", es: "Decí que cada arruga cuenta una historia.", references: ["Jede Falte erzählt eine Geschichte", "Jede Falte erzählt ihre Geschichte"] },
    { kind: "dictation", de: "Der Schönheitswahn macht manche regelrecht krank", es: "La obsesión por la belleza enferma a algunos, literalmente" },
  ], "Crema milagrosa", "Una vendedora y un cliente", [
    ["f", "Anna", "Mit dieser Creme verschwindet jede Falte!", "¡Con esta crema desaparecen todas las arrugas!"],
    ["m", "Herr Neumann", "Diese hier ist von meiner Hochzeit. Die behalte ich.", "Esta es de mi boda. Esa me la quedo."],
    ["f", "Anna", "Und die auf der Stirn?", "¿Y la de la frente?"],
    ["m", "Herr Neumann", "Drei Kinder. Jede Falte erzählt eine Geschichte.", "Tres hijos. Cada arruga cuenta una historia."],
  ], [
    ch("¿Qué vende Anna?", ["Una crema antiarrugas", "Un perfume", "Un traje", "Un espejo"], "«Mit dieser Creme verschwindet jede Falte!»"),
    ch("¿Con qué relaciona Herr Neumann la arruga de la frente?", ["Con sus hijos", "Con el sol", "Con el trabajo", "Con su boda"], "«Drei Kinder»"),
    tf("Herr Neumann quiere borrar sus arrugas.", false, "«Die behalte ich»"),
  ]),
  "sprache-b2": thema("palabras sobre el idioma", "📖", "Sumar palabras sobre lengua.", ["Estas palabras aparecen en debates sobre el idioma."], ["Idioma."], [
    w("die Jugendsprache", "la jerga juvenil", "🧢", "Die Jugendsprache ändert sich jedes Jahr.", "La jerga juvenil cambia todos los años."),
    w("das Fremdwort", "la palabra extranjera", "🌐", "Das Fremdwort klingt klüger, als es ist.", "La palabra extranjera suena más inteligente de lo que es."),
    w("der Wortstamm", "la raíz de la palabra", "🌳", "Der Wortstamm verrät oft die Bedeutung.", "La raíz de la palabra suele revelar el significado."),
  ], [
    cz("Das ___ klingt klüger, als es ist.", "La palabra extranjera suena más inteligente de lo que es.", ["Fremdwort", "Vorwort", "Sprichwort", "Passwort"], "Fremdwort", "«fremd» = ajeno, extranjero."),
    cz("Der ___ verrät oft die Bedeutung.", "La raíz de la palabra suele revelar el significado.", ["Wortstamm", "Wortschatz", "Baumstamm", "Stammgast"], "Wortstamm", "La parte que se repite en una familia de palabras."),
    { kind: "build", es: "La jerga juvenil cambia todos los años", answer: "Die Jugendsprache ändert sich jedes Jahr", extra: ["jeden", "ändern", "Der"] },
    { kind: "write", es: "Decí que la raíz de la palabra suele revelar el significado.", references: ["Der Wortstamm verrät oft die Bedeutung", "Oft verrät der Wortstamm die Bedeutung"] },
    { kind: "dictation", de: "Das Fremdwort klingt klüger, als es ist", es: "La palabra extranjera suena más inteligente de lo que es" },
  ], "Un padre moderno", "Un padre y su hija adolescente", [
    ["m", "Tom", "Mia, das Essen ist voll cool, oder?", "Mia, la comida está recopada, ¿no?"],
    ["f", "Mia", "Papa, bitte. Das sagt seit Jahren niemand mehr.", "Papá, por favor. Eso no lo dice nadie hace años."],
    ["m", "Tom", "Die Jugendsprache ändert sich jedes Jahr! Was sagt man denn heute?", "¡La jerga juvenil cambia todos los años! ¿Y qué se dice hoy?"],
    ["f", "Mia", "Wenn ich es dir verrate, müssen wir morgen etwas Neues erfinden.", "Si te lo digo, mañana tenemos que inventar algo nuevo."],
  ], [
    ch("¿Por qué Mia no le enseña la palabra nueva?", ["Perdería la gracia si la usa él", "No la sabe", "Está enojada por la comida", "Es una mala palabra"], "«müssen wir morgen etwas Neues erfinden»"),
    ch("¿Qué intenta hacer Tom?", ["Hablar como los jóvenes", "Corregir a su hija", "Aprender inglés", "Cocinar mejor"], "«voll cool, oder?»"),
    tf("La expresión de Tom está de moda.", false, "«Das sagt seit Jahren niemand mehr»"),
  ]),
};

const F = {
  "luegen-b2": { prompt: "Escribí un texto sobre la sinceridad: ¿hay que decir siempre la verdad? Contá un caso, separá la mentira piadosa del engaño y cerrá con tu postura.", focus: ["Eine Notlüge kann … / Wer einmal lügt, …", "Er/Sie tat so, als …", "jemandem etwas schonend beibringen / Früher oder später …"], minSentences: 7 },
  "weltraum-b2": { prompt: "Escribí un comentario sobre la inversión en viajes espaciales: un argumento a favor, uno en contra, el papel de las empresas privadas y tu conclusión.", focus: ["Die Raumfahrt verschlingt … / Dieses Geld würde … gebraucht", "Viele … verdanken wir …", "Ob …, bleibt offen / Private Unternehmen …"], minSentences: 7 },
  "schoenheit-b2": { prompt: "Escribí un artículo sobre los ideales de belleza: cómo cambiaron, qué papel tienen las imágenes retocadas, a quién afectan y qué se podría hacer.", focus: ["Schönheitsideale haben sich … gewandelt", "… setzen junge Menschen unter Druck / Immer mehr Leute lassen sich …", "Man sollte sich nicht … / Schönheit liegt …"], minSentences: 7 },
  "sprache-b2": { prompt: "Escribí una carta de lectores sobre las palabras inglesas en el alemán (o en el español): ejemplos, qué temen algunos, qué contestarías y cuál es tu opinión.", focus: ["Englische Begriffe setzen sich … durch", "Manche fürchten um … / Für viele Dinge gibt es …", "Sprache verändert sich, ob man will oder nicht"], minSentences: 7 },
};

export const PACK_LEBEN_52: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
