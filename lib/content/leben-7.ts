// Contenido C1: literatura y análisis, método científico, economía y finanzas, ética y filosofía.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Literatura
  unit("literatur-c1", "Literatura: analizar un texto", "📖", "C1", "Narrador, perspectiva, verso y metáfora: las herramientas para hablar de un texto literario con precisión.", [
    lesson("c1-lit-erzaehlen", "Cómo se cuenta una historia", "Analizar la estructura narrativa de un texto.", "🖋️", [
      v("der Erzähler", "el narrador", "🎙️", "Der Erzähler kennt die Gedanken aller Figuren.", "El narrador conoce los pensamientos de todos los personajes.", "Femenino: die Erzählerin."),
      v("die Erzählperspektive", "la perspectiva narrativa", "👁️", "Die Erzählperspektive prägt, was der Leser erfährt.", "La perspectiva narrativa define lo que el lector sabe."),
      v("der Handlungsstrang", "el hilo argumental", "🧵", "Ein Handlungsstrang endet im Süden, der andere im Norden.", "Un hilo argumental termina en el sur, el otro en el norte."),
      v("der Spannungsbogen", "el arco de tensión", "📈", "Ein guter Spannungsbogen hält den Leser bis zur letzten Seite.", "Un buen arco de tensión mantiene al lector hasta la última página."),
      v("die Pointe", "el remate / giro final", "🎯", "Die Pointe der Geschichte überrascht jeden.", "El giro final de la historia sorprende a todos."),
      v("der Schauplatz", "el escenario", "🏙️", "Der Schauplatz des Romans ist eine Kleinstadt.", "El escenario de la novela es un pueblo chico."),
    ], [
      cz("Der ___ erzählt in der ersten Person und kennt nur seine eigene Sicht.", "El narrador cuenta en primera persona y conoce solo su propia mirada.", ["Erzähler", "Schauplatz", "Handlungsstrang", "Spannungsbogen"], "Erzähler", "Voz que cuenta."),
      cz("Die ___ bestimmt, aus wessen Sicht die Geschichte erzählt wird.", "La perspectiva narrativa determina desde quién se cuenta la historia.", ["Erzählperspektive", "Pointe", "Strophe", "Metapher"], "Erzählperspektive", "Punto de vista."),
      cz("Am Ende bringt die ___ alles zusammen und überrascht den Leser.", "Al final el giro final une todo y sorprende al lector.", ["Pointe", "Gattung", "Schauplatz", "Erzähler"], "Pointe", "Remate."),
      cz("Der ___ führt von der Einleitung bis zum Höhepunkt der Geschichte.", "El arco de tensión lleva de la introducción al clímax de la historia.", ["Spannungsbogen", "Schauplatz", "Handlungsstrang", "Reim"], "Spannungsbogen", "Estructura."),
      { kind: "build", es: "La novela tiene dos hilos argumentales", answer: "Der Roman hat zwei Handlungsstränge", extra: ["Pointe", "haben", "Erzähler"] },
      { kind: "write", es: "Decí que el escenario de la novela es una ciudad chica.", references: ["Der Schauplatz des Romans ist eine Kleinstadt", "Der Schauplatz des Romans ist eine kleine Stadt"] },
      { kind: "dictation", de: "Die Erzählperspektive prägt, was der Leser erfährt", es: "La perspectiva narrativa define lo que el lector sabe" },
      { kind: "speak", de: "Ein guter Spannungsbogen hält den Leser bis zum Schluss", es: "Un buen arco de tensión mantiene al lector hasta el final" },
    ], "En un club de lectura", "Dos lectores comentan una novela", [
      ["f", "Frau Lenz", "Der Erzähler weiß in diesem Roman alles. Die Erzählperspektive ist sehr offen.", "El narrador en esta novela lo sabe todo. La perspectiva narrativa es muy abierta."],
      ["m", "Herr Brandt", "Mir gefällt der Spannungsbogen. Zwei Handlungsstränge laufen parallel.", "A mí me gusta el arco de tensión. Dos hilos argumentales corren en paralelo."],
      ["f", "Frau Lenz", "Und die Pointe am Schluss? Sie hat mich völlig überrascht.", "¿Y el giro final? Me sorprendió por completo."],
      ["m", "Herr Brandt", "Der Schauplatz, eine Küstenstadt, passt perfekt zur Stimmung.", "El escenario, una ciudad costera, calza perfecto con el clima."],
    ], [
      ch("¿Cómo es la perspectiva narrativa?", ["Muy abierta", "Cerrada", "Confusa", "Ausente"], "«sehr offen»"),
      ch("¿Cuántos hilos argumentales hay?", ["Dos", "Uno", "Tres", "Cinco"], "«Zwei Handlungsstränge»"),
      tf("El final no sorprendió a Frau Lenz.", false, "«völlig überrascht»"),
    ], ["Con estas palabras podés hablar de un libro como lo haría un crítico: es el vocabulario de las reseñas y de los exámenes C1."], []),

    lesson("c1-lit-lyrik", "Poesía y lenguaje figurado", "Analizar un poema: forma, voz y recursos.", "🎶", [
      v("das lyrische Ich", "el yo lírico", "💭", "Das lyrische Ich spricht von seiner Sehnsucht.", "El yo lírico habla de su nostalgia.", "No es el autor, sino la voz del poema."),
      v("die Strophe", "la estrofa", "📜", "Das Gedicht besteht aus vier Strophen.", "El poema consta de cuatro estrofas."),
      v("der Reim", "la rima", "🎵", "Der Reim gibt dem Gedicht einen festen Klang.", "La rima le da al poema un sonido firme."),
      v("das Versmaß", "la métrica", "📏", "Das Versmaß dieses Gedichts ist sehr regelmäßig.", "La métrica de este poema es muy regular."),
      v("das Sprachbild", "la imagen figurada (metáfora)", "🌊", "Mit dem Sprachbild vom Meer beschreibt sie das Leben.", "Con la imagen del mar describe la vida."),
      v("die Gattung", "el género literario", "🗂️", "Lyrik, Epik und Dramatik sind die drei Gattungen.", "Lírica, épica y dramática son los tres géneros."),
    ], [
      cz("Das lyrische ___ drückt Gefühle aus, ist aber nicht der Dichter selbst.", "El yo lírico expresa sentimientos, pero no es el poeta.", ["Ich", "Versmaß", "Erzähler", "Schauplatz"], "Ich", "Voz del poema."),
      cz("Das Gedicht hat drei ___ mit je vier Zeilen.", "El poema tiene tres estrofas de cuatro versos cada una.", ["Strophen", "Gattungen", "Metaphern", "Pointen"], "Strophen", "Unidad de verso."),
      cz("Ein ___ wiederholt Klänge am Ende der Zeilen.", "Una rima repite sonidos al final de los versos.", ["Reim", "Spannungsbogen", "Handlungsstrang", "Schauplatz"], "Reim", "Rima."),
      cz("Das ___ vom Fluss steht für den Lauf des Lebens.", "La imagen figurada del río representa el curso de la vida.", ["Sprachbild", "Strophe", "Gattung", "Pointe"], "Sprachbild", "Lenguaje figurado."),
      { kind: "build", es: "El poema consta de cuatro estrofas", answer: "Das Gedicht besteht aus vier Strophen", extra: ["Reim", "bestehen", "Gattung"] },
      { kind: "write", es: "Decí que la rima le da un sonido firme al poema.", references: ["Der Reim gibt dem Gedicht einen festen Klang", "Der Reim verleiht dem Gedicht einen festen Klang"] },
      { kind: "dictation", de: "Lyrik, Epik und Dramatik sind die drei Gattungen", es: "Lírica, épica y dramática son los tres géneros" },
      { kind: "speak", de: "Das lyrische Ich spricht von seiner Sehnsucht", es: "El yo lírico habla de su nostalgia" },
    ], "En una clase de literatura", "Una docente analiza un poema", [
      ["f", "Frau Dietz", "Wer spricht in diesem Gedicht? Das lyrische Ich oder der Dichter?", "¿Quién habla en este poema? ¿El yo lírico o el poeta?"],
      ["m", "Herr Roth", "Das lyrische Ich. Es erzählt von seiner Sehnsucht in vier Strophen.", "El yo lírico. Cuenta su nostalgia en cuatro estrofas."],
      ["f", "Frau Dietz", "Und welches Bild benutzt es? Eine Metapher?", "¿Y qué imagen usa? ¿Una metáfora?"],
      ["m", "Herr Roth", "Ja, das Meer steht für die Ferne. Der Reim verstärkt den Klang.", "Sí, el mar representa la lejanía. La rima refuerza el sonido."],
    ], [
      ch("¿Cuántas estrofas tiene el poema?", ["Cuatro", "Dos", "Seis", "Ocho"], "«vier Strophen»"),
      ch("¿Qué representa el mar?", ["La lejanía", "La alegría", "El miedo", "La familia"], "«für die Ferne»"),
      tf("Según Herr Roth, habla el poeta mismo.", false, "«Das lyrische Ich»"),
    ], ["Distinguir «lyrisches Ich» de «Dichter» es un clásico de los exámenes y de la clase de literatura alemana."], []),
  ], "Sos un profesor de literatura alemán. Tuteás al usuario (du). Le pedís que analice un texto o poema con vocabulario como Erzählperspektive, Metapher o lyrisches Ich, y le corregís con paciencia.", "Hallo! Welches Buch hast du zuletzt gelesen? Wer erzählt und aus welcher Perspektive?", "¡Hola! ¿Qué libro leíste últimamente? ¿Quién cuenta y desde qué perspectiva?"),

  // ───────────────────────── Ciencia
  unit("forschung-c1", "Método científico", "🔬", "C1", "Grupos de control, correlación y causalidad, replicación: leer y discutir un estudio con rigor.", [
    lesson("c1-fo-studie", "Leer un estudio", "Entender y criticar los resultados de un estudio.", "📊", [
      v("die Kontrollgruppe", "el grupo de control", "🧪", "Die Kontrollgruppe erhielt nur ein Placebo.", "El grupo de control recibió solo un placebo."),
      v("die Korrelation", "la correlación", "📈", "Eine Korrelation beweist noch keine Ursache.", "Una correlación todavía no prueba una causa."),
      v("der Kausalzusammenhang", "la relación causal", "➡️", "Ein Kausalzusammenhang lässt sich nur im Experiment nachweisen.", "Una relación causal solo puede demostrarse en un experimento."),
      v("die Signifikanz", "la significancia", "⭐", "Die Signifikanz des Ergebnisses ist hoch.", "La significancia del resultado es alta."),
      v("die Replikation", "la replicación", "🔁", "Eine Replikation prüft, ob andere dasselbe Ergebnis finden.", "Una replicación verifica si otros encuentran el mismo resultado."),
      v("die Fehlerquote", "la tasa de error", "⚠️", "Die Fehlerquote lag bei zwei Prozent.", "La tasa de error fue del dos por ciento."),
    ], [
      cz("Die ___ bekommt keine Behandlung und dient dem Vergleich.", "El grupo de control no recibe tratamiento y sirve de comparación.", ["Kontrollgruppe", "Replikation", "Fehlerquote", "Signifikanz"], "Kontrollgruppe", "Grupo de comparación."),
      cz("Zwischen Eis und Sonnenbrand besteht eine ___, aber Eis ist nicht die Ursache.", "Entre el helado y la quemadura solar hay una correlación, pero el helado no es la causa.", ["Korrelation", "Kausalzusammenhang", "Replikation", "Methodik"], "Korrelation", "Relación estadística."),
      cz("Erst eine ___ zeigt, ob das Ergebnis verlässlich ist.", "Recién una replicación muestra si el resultado es confiable.", ["Replikation", "Fehlerquote", "Kontrollgruppe", "Strophe"], "Replikation", "Repetir el estudio."),
      cz("Eine hohe ___ bedeutet, dass der Zufall unwahrscheinlich ist.", "Una alta significancia significa que el azar es improbable.", ["Signifikanz", "Metapher", "Pointe", "Kausalität"], "Signifikanz", "Probabilidad."),
      { kind: "build", es: "Una correlación todavía no prueba una causa", answer: "Eine Korrelation beweist noch keine Ursache", extra: ["Kausalität", "beweisen", "keinen"] },
      { kind: "write", es: "Decí que la tasa de error fue del dos por ciento.", references: ["Die Fehlerquote lag bei zwei Prozent", "Die Fehlerquote betrug zwei Prozent"] },
      { kind: "dictation", de: "Die Kontrollgruppe erhielt nur ein Placebo", es: "El grupo de control recibió solo un placebo" },
      { kind: "speak", de: "Ein Kausalzusammenhang lässt sich nur im Experiment nachweisen", es: "Una relación causal solo puede demostrarse en un experimento" },
    ], "En un seminario", "Dos investigadores discuten un estudio", [
      ["f", "Frau Keller", "Die Studie zeigt eine Korrelation, aber keine Kausalität.", "El estudio muestra una correlación, pero no causalidad."],
      ["m", "Herr Amir", "Die Kontrollgruppe fehlt. Ohne sie bleibt das Ergebnis schwach.", "Falta el grupo de control. Sin él el resultado queda débil."],
      ["f", "Frau Keller", "Die Signifikanz ist hoch, aber eine Replikation wäre nötig.", "La significancia es alta, pero haría falta una replicación."],
      ["m", "Herr Amir", "Und die Fehlerquote ist mit zwei Prozent akzeptabel.", "Y la tasa de error, con el dos por ciento, es aceptable."],
    ], [
      ch("¿Qué muestra el estudio?", ["Una correlación sin causalidad", "Una causa clara", "Un fracaso total", "Nada"], "«Korrelation, aber keine Kausalität»"),
      ch("¿Qué falta según Herr Amir?", ["El grupo de control", "El presupuesto", "El título", "Los autores"], "«Die Kontrollgruppe fehlt»"),
      tf("La tasa de error es muy alta.", false, "«zwei Prozent akzeptabel»"),
    ], ["Estas palabras son la base de la lectura crítica de ciencia, un tema muy frecuente en C1."], []),

    lesson("c1-fo-methode", "Método y datos", "Describir cómo se obtuvieron y se analizaron los datos.", "🧮", [
      v("die Methodik", "la metodología", "🛠️", "Die Methodik der Arbeit ist klar beschrieben.", "La metodología del trabajo está claramente descripta."),
      v("die Datenerhebung", "la recolección de datos", "📋", "Die Datenerhebung dauerte ein ganzes Jahr.", "La recolección de datos duró un año entero."),
      v("das Peer-Review", "la revisión por pares", "👥", "Nach dem Peer-Review wurde der Artikel veröffentlicht.", "Después de la revisión por pares el artículo fue publicado."),
      v("das Konfidenzintervall", "el intervalo de confianza", "📐", "Das Konfidenzintervall zeigt die Unsicherheit der Schätzung.", "El intervalo de confianza muestra la incertidumbre de la estimación."),
      v("die Variable", "la variable", "🔢", "Die abhängige Variable wurde zweimal gemessen.", "La variable dependiente se midió dos veces."),
      v("der Mittelwert", "el promedio", "➗", "Der Mittelwert liegt bei zweiundvierzig.", "El promedio es de cuarenta y dos."),
    ], [
      cz("Die ___ beschreibt, wie die Forscher vorgegangen sind.", "La metodología describe cómo procedieron los investigadores.", ["Methodik", "Variable", "Pointe", "Kontrollgruppe"], "Methodik", "Cómo se hizo."),
      cz("Bei der ___ wurden zweitausend Personen befragt.", "En la recolección de datos se encuestó a dos mil personas.", ["Datenerhebung", "Peer-Review", "Metapher", "Strophe"], "Datenerhebung", "Obtener datos."),
      cz("Beim ___ prüfen Fachleute den Artikel vor der Veröffentlichung.", "En la revisión por pares, especialistas examinan el artículo antes de publicarlo.", ["Peer-Review", "Methodik", "Variable", "Signifikanz"], "Peer-Review", "Control de calidad."),
      cz("Der ___ aller Messwerte beträgt dreißig.", "El promedio de todas las mediciones es treinta.", ["Mittelwert", "Konfidenzintervall", "Fehlerquote", "Gattung"], "Mittelwert", "Promedio."),
      { kind: "build", es: "La recolección de datos duró un año", answer: "Die Datenerhebung dauerte ein Jahr", extra: ["Methodik", "dauern", "Monat"] },
      { kind: "write", es: "Decí que el promedio es de cuarenta y dos.", references: ["Der Mittelwert liegt bei zweiundvierzig", "Der Mittelwert beträgt zweiundvierzig", "Der Mittelwert ist zweiundvierzig"] },
      { kind: "dictation", de: "Die Methodik der Arbeit ist klar beschrieben", es: "La metodología del trabajo está claramente descripta" },
      { kind: "speak", de: "Das Konfidenzintervall zeigt die Unsicherheit der Schätzung", es: "El intervalo de confianza muestra la incertidumbre de la estimación" },
    ], "Antes de publicar", "Dos autores revisan su artículo", [
      ["f", "Frau Ibsen", "Die Methodik ist beschrieben. Jetzt fehlt die Datenerhebung im Detail.", "La metodología está descripta. Ahora falta la recolección de datos en detalle."],
      ["m", "Herr Dahl", "Der Mittelwert und das Konfidenzintervall stehen in der Tabelle.", "El promedio y el intervalo de confianza están en la tabla."],
      ["f", "Frau Ibsen", "Die abhängige Variable ist klar definiert, oder?", "La variable dependiente está claramente definida, ¿no?"],
      ["m", "Herr Dahl", "Ja. Nun schicken wir alles zum Peer-Review.", "Sí. Ahora mandamos todo a revisión por pares."],
    ], [
      ch("¿Qué falta describir?", ["La recolección de datos", "La portada", "El autor", "El presupuesto"], "«fehlt die Datenerhebung»"),
      ch("¿Dónde están el promedio y el intervalo?", ["En la tabla", "En la portada", "En el prólogo", "En el apéndice"], "«in der Tabelle»"),
      tf("Mandan el artículo a revisión por pares.", true, "«zum Peer-Review»"),
    ], ["Con este vocabulario ya podés leer un artículo científico y entender cómo se llegó a sus conclusiones."], []),
  ], "Sos un investigador alemán que charla con el usuario sobre un estudio. Tuteás al usuario (du). Le preguntás por el método, el grupo de control y la significancia y le explicás con paciencia las palabras nuevas.", "Hallo! Du hast eine Studie gelesen. Gab es eine Kontrollgruppe?", "¡Hola! Leíste un estudio. ¿Había un grupo de control?"),

  // ───────────────────────── Finanzas
  unit("finanzen-c1", "Economía y finanzas", "💹", "C1", "Tasas de interés, tipo de cambio, balanza comercial y deuda: leer una página de economía sin perderse.", [
    lesson("c1-fi-geld", "Dinero y precios", "Hablar de política monetaria, ahorro y tipos de cambio.", "💶", [
      v("der Leitzins", "la tasa de interés de referencia", "🏦", "Die Zentralbank erhöht den Leitzins.", "El banco central sube la tasa de referencia."),
      v("der Wechselkurs", "el tipo de cambio", "💱", "Der Wechselkurs des Euro schwankt täglich.", "El tipo de cambio del euro oscila a diario."),
      v("die Kaufkraft", "el poder adquisitivo", "🛒", "Durch die Inflation sinkt die Kaufkraft.", "Con la inflación baja el poder adquisitivo."),
      v("die Sparquote", "la tasa de ahorro", "🐖", "Die Sparquote deutscher Haushalte ist hoch.", "La tasa de ahorro de los hogares alemanes es alta."),
      v("der Aktienmarkt", "el mercado de acciones", "📊", "Der Aktienmarkt reagierte nervös auf die Nachricht.", "El mercado de acciones reaccionó nervioso a la noticia."),
      v("die Deflation", "la deflación", "📉", "Bei Deflation fallen die Preise auf breiter Front.", "En la deflación los precios caen de forma generalizada."),
    ], [
      cz("Die Zentralbank senkt den ___, um die Wirtschaft anzuregen.", "El banco central baja la tasa de referencia para estimular la economía.", ["Leitzins", "Wechselkurs", "Aktienmarkt", "Sparquote"], "Leitzins", "Instrumento monetario."),
      cz("Bei hoher Inflation sinkt die ___ der Menschen.", "Con alta inflación baja el poder adquisitivo de la gente.", ["Kaufkraft", "Sparquote", "Handelsbilanz", "Deflation"], "Kaufkraft", "Poder de compra."),
      cz("Der ___ bestimmt, wie viel Euro man für einen Dollar bekommt.", "El tipo de cambio determina cuántos euros se obtienen por un dólar.", ["Wechselkurs", "Leitzins", "Aktienmarkt", "Kaufkraft"], "Wechselkurs", "Cambio de moneda."),
      cz("Bei einer ___ fallen die Preise, und Unternehmen investieren weniger.", "En una deflación los precios caen y las empresas invierten menos.", ["Deflation", "Inflation", "Konjunktur", "Rezession"], "Deflation", "Caída de precios."),
      { kind: "build", es: "El banco central sube la tasa de referencia", answer: "Die Zentralbank erhöht den Leitzins", extra: ["Wechselkurs", "erhöhen", "senkt"] },
      { kind: "write", es: "Decí que la tasa de ahorro de los hogares es alta.", references: ["Die Sparquote der Haushalte ist hoch", "Die Sparquote der Privathaushalte ist hoch", "Die Sparquote deutscher Haushalte ist hoch"] },
      { kind: "dictation", de: "Der Wechselkurs des Euro schwankt täglich", es: "El tipo de cambio del euro oscila a diario" },
      { kind: "speak", de: "Durch die Inflation sinkt die Kaufkraft", es: "Con la inflación baja el poder adquisitivo" },
    ], "En una tertulia económica", "Dos analistas comentan la situación", [
      ["f", "Frau Beck", "Die Zentralbank erhöht den Leitzins, um die Inflation zu bremsen.", "El banco central sube la tasa de referencia para frenar la inflación."],
      ["m", "Herr Said", "Das drückt den Aktienmarkt, stärkt aber den Wechselkurs.", "Eso presiona el mercado de acciones, pero fortalece el tipo de cambio."],
      ["f", "Frau Beck", "Für die Kaufkraft der Haushalte ist es eher gut.", "Para el poder adquisitivo de los hogares es más bien bueno."],
      ["m", "Herr Said", "Und die Sparquote steigt, weil Sparen sich wieder lohnt.", "Y la tasa de ahorro sube, porque ahorrar vale la pena de nuevo."],
    ], [
      ch("¿Por qué sube la tasa de referencia?", ["Para frenar la inflación", "Para bajar el sueldo", "Para ahorrar papel", "Para ayudar a la bolsa"], "«um die Inflation zu bremsen»"),
      ch("¿Qué pasa con el mercado de acciones?", ["Es presionado", "Sube mucho", "Cierra", "Desaparece"], "«drückt den Aktienmarkt»"),
      tf("La tasa de ahorro baja.", false, "«Sparquote steigt»"),
    ], ["La prensa económica repite estos términos a diario: dominarlos permite seguir noticias de bancos y mercados."], []),

    lesson("c1-fi-handel", "Comercio y deuda", "Hablar de comercio exterior y finanzas públicas.", "🚢", [
      v("die Handelsbilanz", "la balanza comercial", "⚖️", "Die Handelsbilanz Deutschlands ist positiv.", "La balanza comercial de Alemania es positiva."),
      v("die Staatsverschuldung", "la deuda pública", "🏛️", "Die Staatsverschuldung belastet künftige Generationen.", "La deuda pública pesa sobre las generaciones futuras."),
      v("der Exportüberschuss", "el superávit exportador", "📦", "Der Exportüberschuss wird oft kritisiert.", "El superávit exportador es criticado a menudo."),
      v("das Handelsabkommen", "el acuerdo comercial", "🤝", "Das Handelsabkommen senkt die Zölle.", "El acuerdo comercial baja los aranceles."),
      v("die Zentralbank", "el banco central", "🏦", "Die Zentralbank steuert die Geldmenge.", "El banco central controla la masa monetaria."),
      v("die Staatsanleihe", "el bono del Estado", "📜", "Eine Staatsanleihe ist ein Kredit an den Staat.", "Un bono del Estado es un préstamo al Estado."),
    ], [
      cz("Die ___ vergleicht Exporte und Importe eines Landes.", "La balanza comercial compara exportaciones e importaciones de un país.", ["Handelsbilanz", "Staatsanleihe", "Sparquote", "Methodik"], "Handelsbilanz", "Comercio exterior."),
      cz("Eine hohe ___ schränkt den Spielraum des Staates ein.", "Una alta deuda pública limita el margen del Estado.", ["Staatsverschuldung", "Handelsbilanz", "Kaufkraft", "Deflation"], "Staatsverschuldung", "Finanzas públicas."),
      cz("Ein ___ senkt oder streicht Zölle zwischen Ländern.", "Un acuerdo comercial baja o elimina aranceles entre países.", ["Handelsabkommen", "Leitzins", "Aktienmarkt", "Exportüberschuss"], "Handelsabkommen", "Pacto de comercio."),
      cz("Mit einer ___ leiht man dem Staat Geld.", "Con un bono del Estado se le presta dinero al Estado.", ["Staatsanleihe", "Kontrollgruppe", "Handelsbilanz", "Zentralbank"], "Staatsanleihe", "Deuda pública."),
      { kind: "build", es: "La balanza comercial de Alemania es positiva", answer: "Die Handelsbilanz Deutschlands ist positiv", extra: ["Staatsanleihe", "sind", "negativ"] },
      { kind: "write", es: "Decí que el acuerdo comercial baja los aranceles.", references: ["Das Handelsabkommen senkt die Zölle", "Das Handelsabkommen senkt die Zolltarife"] },
      { kind: "dictation", de: "Die Zentralbank steuert die Geldmenge", es: "El banco central controla la masa monetaria" },
      { kind: "speak", de: "Die Staatsverschuldung belastet künftige Generationen", es: "La deuda pública pesa sobre las generaciones futuras" },
    ], "En una conferencia", "Dos economistas debaten sobre comercio", [
      ["f", "Frau Ott", "Der Exportüberschuss zeigt, dass die Handelsbilanz stark ist.", "El superávit exportador muestra que la balanza comercial es fuerte."],
      ["m", "Herr Sahin", "Aber die Staatsverschuldung wächst. Das ist ein Risiko.", "Pero la deuda pública crece. Eso es un riesgo."],
      ["f", "Frau Ott", "Ein neues Handelsabkommen könnte helfen. Auch die Zentralbank spielt eine Rolle.", "Un nuevo acuerdo comercial podría ayudar. El banco central también cumple un papel."],
      ["m", "Herr Sahin", "Staatsanleihen bleiben beliebt, solange das Vertrauen stimmt.", "Los bonos del Estado siguen siendo populares mientras la confianza se mantenga."],
    ], [
      ch("¿Qué muestra el superávit exportador?", ["Una balanza comercial fuerte", "Una crisis", "Un déficit", "Una deflación"], "«Handelsbilanz stark»"),
      ch("¿Qué crece, según Herr Sahin?", ["La deuda pública", "El ahorro", "El empleo", "El tipo de cambio"], "«Staatsverschuldung wächst»"),
      tf("Los bonos pierden popularidad.", false, "«bleiben beliebt»"),
    ], ["Con esto ya podés leer la sección de economía de un diario alemán y entender qué está en juego."], []),
  ], "Sos un analista financiero alemán. Tuteás al usuario (du). Le preguntás qué opina de la inflación, el ahorro o el comercio exterior y le explicás los términos económicos con ejemplos cortos.", "Hallo! Wie wirkt sich die Inflation auf deine Kaufkraft aus?", "¡Hola! ¿Cómo afecta la inflación a tu poder adquisitivo?"),

  // ───────────────────────── Ética
  unit("ethik-c1", "Ética y filosofía", "⚖️", "C1", "Moral, deber, libre albedrío y responsabilidad: vocabulario para discutir ideas y dilemas.", [
    lesson("c1-et-prinzipien", "Principios éticos", "Hablar de moral, deber y dignidad.", "🧭", [
      v("die Moral", "la moral", "🧭", "Die Moral einer Gesellschaft ändert sich mit der Zeit.", "La moral de una sociedad cambia con el tiempo."),
      v("die Tugend", "la virtud", "🌟", "Ehrlichkeit gilt als wichtige Tugend.", "La honestidad se considera una virtud importante."),
      v("der Utilitarismus", "el utilitarismo", "📊", "Der Utilitarismus fragt nach dem größten Nutzen für die meisten.", "El utilitarismo pregunta por el mayor beneficio para la mayoría."),
      v("der kategorische Imperativ", "el imperativo categórico", "📜", "Der kategorische Imperativ verlangt allgemeingültige Regeln.", "El imperativo categórico exige reglas de validez universal."),
      v("die Menschenwürde", "la dignidad humana", "🕊️", "Die Menschenwürde ist unantastbar.", "La dignidad humana es inviolable."),
      v("die Willensfreiheit", "el libre albedrío", "🔓", "Philosophen streiten über die Willensfreiheit.", "Los filósofos discuten sobre el libre albedrío."),
    ], [
      cz("Ehrlichkeit ist für viele die wichtigste ___.", "La honestidad es para muchos la virtud más importante.", ["Tugend", "Moral", "Pflicht", "Würde"], "Tugend", "Cualidad moral."),
      cz("Der ___ misst Handlungen am Nutzen für möglichst viele.", "El utilitarismo mide las acciones por el beneficio para tantos como sea posible.", ["Utilitarismus", "Determinismus", "Relativismus", "Egoismus"], "Utilitarismus", "Filosofía moral."),
      cz("Die ___ steht im ersten Artikel des Grundgesetzes.", "La dignidad humana figura en el primer artículo de la ley fundamental.", ["Menschenwürde", "Willensfreiheit", "Tugend", "Moral"], "Menschenwürde", "Valor central."),
      cz("Ohne ___ wären Entscheidungen nur Reflexe.", "Sin libre albedrío las decisiones serían solo reflejos.", ["Willensfreiheit", "Menschenwürde", "Verantwortungsethik", "Kausalität"], "Willensfreiheit", "Debate filosófico."),
      { kind: "build", es: "La dignidad humana es inviolable", answer: "Die Menschenwürde ist unantastbar", extra: ["Tugend", "sind", "antastbar"] },
      { kind: "write", es: "Decí que la honestidad es una virtud importante.", references: ["Ehrlichkeit ist eine wichtige Tugend", "Ehrlichkeit gilt als wichtige Tugend"] },
      { kind: "dictation", de: "Der kategorische Imperativ verlangt allgemeingültige Regeln", es: "El imperativo categórico exige reglas de validez universal" },
      { kind: "speak", de: "Philosophen streiten über die Willensfreiheit", es: "Los filósofos discuten sobre el libre albedrío" },
    ], "En un seminario de filosofía", "Dos estudiantes discuten un texto", [
      ["f", "Frau Lenz", "Der kategorische Imperativ verlangt, dass eine Regel für alle gelten kann.", "El imperativo categórico exige que una regla pueda valer para todos."],
      ["m", "Herr Brandt", "Der Utilitarismus fragt dagegen nur nach dem Nutzen.", "El utilitarismo, en cambio, solo pregunta por el beneficio."],
      ["f", "Frau Lenz", "Für mich bleibt die Menschenwürde der Maßstab.", "Para mí la dignidad humana sigue siendo la medida."],
      ["m", "Herr Brandt", "Und ohne Willensfreiheit wäre Moral sinnlos.", "Y sin libre albedrío la moral no tendría sentido."],
    ], [
      ch("¿Qué exige el imperativo categórico?", ["Que una regla pueda valer para todos", "Que se obedezca al jefe", "Que se busque placer", "Que no haya reglas"], "«für alle gelten kann»"),
      ch("¿Qué es la medida para Frau Lenz?", ["La dignidad humana", "El beneficio", "El mercado", "La tradición"], "«Menschenwürde der Maßstab»"),
      tf("Herr Brandt dice que sin libre albedrío la moral no tendría sentido.", true, "«wäre Moral sinnlos»"),
    ], ["Estas palabras aparecen en textos de opinión, discursos y exámenes: son la base del debate de ideas en alemán."], []),

    lesson("c1-et-streit", "Debates y dilemas", "Discutir conceptos éticos y conflictos de valores.", "🧩", [
      v("der Determinismus", "el determinismo", "⛓️", "Der Determinismus bestreitet, dass wir frei entscheiden.", "El determinismo niega que decidamos libremente."),
      v("der Relativismus", "el relativismo", "🌐", "Der Relativismus hält Werte für kulturabhängig.", "El relativismo considera que los valores dependen de la cultura."),
      v("die Verantwortungsethik", "la ética de la responsabilidad", "🏋️", "Die Verantwortungsethik bewertet Handlungen nach ihren Folgen.", "La ética de la responsabilidad evalúa las acciones según sus consecuencias."),
      v("die Gesinnungsethik", "la ética de la convicción", "💡", "Für die Gesinnungsethik zählt allein die Absicht.", "Para la ética de la convicción cuenta solo la intención."),
      v("der Pflichtenkonflikt", "el conflicto de deberes", "⚔️", "Ein Arzt gerät leicht in einen Pflichtenkonflikt.", "Un médico entra fácilmente en un conflicto de deberes."),
      v("die Selbstsucht", "el egoísmo", "🪞", "Die Selbstsucht steht oft im Gegensatz zur Gemeinschaft.", "El egoísmo suele oponerse a la comunidad."),
    ], [
      cz("Der ___ behauptet, dass alles durch frühere Ursachen festgelegt ist.", "El determinismo afirma que todo está fijado por causas anteriores.", ["Determinismus", "Relativismus", "Egoismus", "Utilitarismus"], "Determinismus", "Sin libertad."),
      cz("Nach dem ___ gibt es keine universellen Werte.", "Según el relativismo no hay valores universales.", ["Relativismus", "Determinismus", "Pflichtenkonflikt", "Egoismus"], "Relativismus", "Valores relativos."),
      cz("Die ___ fragt: Was sind die Folgen meiner Tat?", "La ética de la responsabilidad pregunta: ¿cuáles son las consecuencias de mi acto?", ["Verantwortungsethik", "Gesinnungsethik", "Tugend", "Moral"], "Verantwortungsethik", "Mira las consecuencias."),
      cz("Bei einem ___ muss man zwischen zwei Pflichten wählen.", "En un conflicto de deberes hay que elegir entre dos obligaciones.", ["Pflichtenkonflikt", "Egoismus", "Relativismus", "Determinismus"], "Pflichtenkonflikt", "Dilema moral."),
      { kind: "build", es: "El egoísmo suele oponerse a la comunidad", answer: "Die Selbstsucht steht oft im Gegensatz zur Gemeinschaft", extra: ["Relativismus", "stehen", "Moral"] },
      { kind: "write", es: "Decí que el relativismo considera los valores dependientes de la cultura.", references: ["Der Relativismus hält Werte für kulturabhängig", "Der Relativismus hält Werte für kulturell bedingt"] },
      { kind: "dictation", de: "Ein Arzt gerät leicht in einen Pflichtenkonflikt", es: "Un médico entra fácilmente en un conflicto de deberes" },
      { kind: "speak", de: "Die Verantwortungsethik bewertet Handlungen nach ihren Folgen", es: "La ética de la responsabilidad evalúa las acciones según sus consecuencias" },
    ], "Una discusión de ética", "Dos colegas debaten un caso difícil", [
      ["f", "Frau Dietz", "Ein Arzt hat einen Pflichtenkonflikt: Schweigepflicht oder Warnung.", "Un médico tiene un conflicto de deberes: secreto profesional o advertencia."],
      ["m", "Herr Roth", "Die Gesinnungsethik zählt die Absicht, die Verantwortungsethik die Folgen.", "La ética de la convicción cuenta la intención, la ética de la responsabilidad las consecuencias."],
      ["f", "Frau Dietz", "Der Relativismus würde sagen, es hängt von der Kultur ab.", "El relativismo diría que depende de la cultura."],
      ["m", "Herr Roth", "Das ist zu bequem. Egoismus darf nie die einzige Antwort sein.", "Eso es demasiado cómodo. El egoísmo nunca debe ser la única respuesta."],
    ], [
      ch("¿Qué conflicto tiene el médico?", ["Secreto profesional o advertencia", "Sueldo o vacaciones", "Casa o auto", "Ciudad o campo"], "«Schweigepflicht oder Warnung»"),
      ch("¿Qué cuenta la ética de la convicción?", ["La intención", "Las consecuencias", "El dinero", "La ley"], "«zählt die Absicht»"),
      tf("Herr Roth acepta el relativismo como respuesta cómoda.", false, "«zu bequem»"),
    ], ["Cuando alguien plantea un dilema, estas palabras permiten argumentar con precisión y ubicar cada postura."], []),
  ], "Sos un filósofo alemán que charla con el usuario sobre dilemas morales. Tuteás al usuario (du). Le planteás un caso (por ejemplo: ¿mentir para proteger a alguien?) y le pedís que argumente con vocabulario ético.", "Hallo! Darf man lügen, um jemanden zu schützen? Was sagt die Verantwortungsethik?", "¡Hola! ¿Se puede mentir para proteger a alguien? ¿Qué dice la ética de la responsabilidad?"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  "literatur-c1": reading("Wie liest man einen Roman?", "Leer un texto sobre cómo analizar una novela.", [], [], "Lesen mit Analyse",
    [
      "Wer einen Roman analysiert, fragt zuerst nach dem Erzähler und der Erzählperspektive. Weiß der Erzähler alles, oder sieht man die Welt nur durch die Augen einer Figur? Danach untersucht man den Schauplatz, die Handlungsstränge und den Spannungsbogen.",
      "Auch die Sprache verdient Aufmerksamkeit. Eine Metapher kann ein ganzes Bild des Lebens zeichnen, und die Pointe verändert manchmal die Bedeutung der ganzen Geschichte. In der Lyrik achtet man außerdem auf Strophe, Reim und Versmaß und fragt, wer als lyrisches Ich spricht.",
    ],
    [
      "Quien analiza una novela pregunta primero por el narrador y la perspectiva narrativa. ¿El narrador lo sabe todo, o se ve el mundo solo a través de los ojos de un personaje? Después se examina el escenario, los hilos argumentales y el arco de tensión.",
      "También el lenguaje merece atención. Una metáfora puede dibujar toda una imagen de la vida, y el giro final a veces cambia el sentido de toda la historia. En la lírica se presta atención además a estrofa, rima y métrica y se pregunta quién habla como yo lírico.",
    ],
    [
      { type: "choice", q: "¿Qué se pregunta primero al analizar una novela?", options: ["Por el narrador y la perspectiva", "Por el precio", "Por el autor", "Por el título"], answer: "Por el narrador y la perspectiva", why: "«zuerst nach dem Erzähler und der Erzählperspektive»" },
      { type: "choice", q: "¿Qué puede cambiar el sentido de toda la historia?", options: ["El giro final", "La portada", "El prólogo", "El índice"], answer: "El giro final", why: "«die Pointe verändert … die Bedeutung»" },
      { type: "choice", q: "¿A qué se presta atención en la lírica?", options: ["Estrofa, rima y métrica", "Solo al autor", "Al número de páginas", "Al precio"], answer: "Estrofa, rima y métrica", why: "«Strophe, Reim und Versmaß»" },
      { type: "tf", q: "Un narrador siempre lo sabe todo.", answer: false, why: "«oder sieht man die Welt nur durch die Augen einer Figur?»" },
      { type: "tf", q: "Una metáfora puede dibujar toda una imagen de la vida.", answer: true, why: "«ein ganzes Bild des Lebens»" },
      { type: "tf", q: "Al analizar poesía se ignora quién habla.", answer: false, why: "«wer als lyrisches Ich spricht»" },
    ]),
  "forschung-c1": reading("Vorsicht bei Studien", "Leer un texto sobre cómo leer estudios con cuidado.", [], [], "Korrelation ist nicht Kausalität",
    [
      "Nachrichten über neue Studien klingen oft eindeutig, doch bei genauem Hinsehen ist Vorsicht nötig. Eine Korrelation zeigt nur, dass zwei Dinge gemeinsam auftreten, nicht dass das eine das andere verursacht. Echte Kausalität lässt sich meist nur mit einer Kontrollgruppe nachweisen.",
      "Wichtig sind außerdem die Methodik, die Datenerhebung und die Signifikanz der Ergebnisse. Eine Replikation durch andere Forscher erhöht das Vertrauen, und das Peer-Review filtert grobe Fehler. Wer so liest, wird Schlagzeilen künftig kritischer prüfen.",
    ],
    [
      "Las noticias sobre nuevos estudios suenan a menudo concluyentes, pero mirando de cerca hace falta cautela. Una correlación solo muestra que dos cosas aparecen juntas, no que una cause la otra. La verdadera causalidad suele poder demostrarse solo con un grupo de control.",
      "Importan además la metodología, la recolección de datos y la significancia de los resultados. Una replicación por otros investigadores aumenta la confianza, y la revisión por pares filtra errores graves. Quien lee así examinará los titulares de forma más crítica en el futuro.",
    ],
    [
      { type: "choice", q: "¿Qué muestra una correlación?", options: ["Que dos cosas aparecen juntas", "Que una causa la otra", "Que todo es falso", "Que no hay datos"], answer: "Que dos cosas aparecen juntas", why: "«gemeinsam auftreten»" },
      { type: "choice", q: "¿Qué se necesita para demostrar causalidad?", options: ["Un grupo de control", "Un titular", "Una opinión", "Un sondeo"], answer: "Un grupo de control", why: "«Kontrollgruppe nachweisen»" },
      { type: "choice", q: "¿Qué aumenta la confianza en un resultado?", options: ["Una replicación", "Un título largo", "Una tapa", "Un resumen"], answer: "Una replicación", why: "«Replikation … erhöht das Vertrauen»" },
      { type: "tf", q: "Las noticias sobre estudios son siempre concluyentes.", answer: false, why: "«Vorsicht nötig»" },
      { type: "tf", q: "La revisión por pares filtra errores graves.", answer: true, why: "«filtert grobe Fehler»" },
      { type: "tf", q: "Quien lee así será menos crítico.", answer: false, why: "«kritischer prüfen»" },
    ]),
  "finanzen-c1": reading("Warum steigt der Leitzins?", "Leer un texto de explicación económica.", [], [], "Zinsen, Preise, Märkte",
    [
      "Wenn die Inflation steigt, sinkt die Kaufkraft der Menschen. Die Zentralbank reagiert dann oft mit einer Erhöhung des Leitzinses. Kredite werden teurer, die Nachfrage sinkt, und die Preise steigen langsamer. Das kann den Aktienmarkt belasten, stärkt aber den Wechselkurs.",
      "Auch der Staat ist betroffen: Höhere Zinsen verteuern die Staatsverschuldung, weil neue Staatsanleihen höhere Zinsen zahlen müssen. Die Sparquote steigt dagegen, denn Sparen lohnt sich wieder. Eine ausgeglichene Handelsbilanz und Handelsabkommen sollen die Wirtschaft zusätzlich stabilisieren.",
    ],
    [
      "Cuando la inflación sube, baja el poder adquisitivo de la gente. El banco central reacciona entonces a menudo con un aumento de la tasa de referencia. Los créditos se encarecen, la demanda baja y los precios suben más despacio. Eso puede presionar al mercado de acciones, pero fortalece el tipo de cambio.",
      "También el Estado se ve afectado: tasas más altas encarecen la deuda pública, porque los nuevos bonos del Estado deben pagar intereses más altos. La tasa de ahorro, en cambio, sube, porque ahorrar vale la pena otra vez. Una balanza comercial equilibrada y los acuerdos comerciales deben estabilizar además la economía.",
    ],
    [
      { type: "choice", q: "¿Qué sucede con la inflación alta?", options: ["Baja el poder adquisitivo", "Suben los sueldos", "Baja la deuda", "Cierran los bancos"], answer: "Baja el poder adquisitivo", why: "«sinkt die Kaufkraft»" },
      { type: "choice", q: "¿Cómo reacciona el banco central?", options: ["Sube la tasa de referencia", "Baja la tasa", "Imprime más dinero", "Cierra"], answer: "Sube la tasa de referencia", why: "«Erhöhung des Leitzinses»" },
      { type: "choice", q: "¿Qué pasa con la tasa de ahorro?", options: ["Sube", "Baja", "Se mantiene", "Desaparece"], answer: "Sube", why: "«Sparquote steigt»" },
      { type: "tf", q: "Los créditos se abaratan con tasas más altas.", answer: false, why: "«Kredite werden teurer»" },
      { type: "tf", q: "La deuda pública se encarece con tasas más altas.", answer: true, why: "«verteuern die Staatsverschuldung»" },
      { type: "tf", q: "Los acuerdos comerciales no tienen efecto económico.", answer: false, why: "«stabilisieren»" },
    ]),
  "ethik-c1": reading("Wie entscheidet man richtig?", "Leer un texto sobre decisiones morales.", [], [], "Ein moralisches Dilemma",
    [
      "Stellen Sie sich einen Arzt vor, der einem Patienten die Wahrheit sagen soll. Nach dem kategorischen Imperativ müsste er immer die Wahrheit sagen, denn eine Regel muss für alle gelten. Der Utilitarismus würde dagegen fragen, was den größten Nutzen für die meisten bringt.",
      "Die Verantwortungsethik betont die Folgen, die Gesinnungsethik die Absicht. Der Relativismus meint, dass alles von der Kultur abhängt. Kritiker erwidern: Die Menschenwürde und die Willensfreiheit setzen Grenzen, und Egoismus darf kein Maßstab sein. Ein Pflichtenkonflikt bleibt trotzdem schwer zu lösen.",
    ],
    [
      "Imaginen un médico que debe decirle la verdad a un paciente. Según el imperativo categórico debería decir siempre la verdad, pues una regla debe valer para todos. El utilitarismo, en cambio, preguntaría qué trae el mayor beneficio para la mayoría.",
      "La ética de la responsabilidad destaca las consecuencias, la ética de la convicción la intención. El relativismo opina que todo depende de la cultura. Los críticos replican: la dignidad humana y el libre albedrío ponen límites, y el egoísmo no puede ser una medida. Un conflicto de deberes sigue siendo difícil de resolver.",
    ],
    [
      { type: "choice", q: "¿Qué dice el imperativo categórico del médico?", options: ["Que diga siempre la verdad", "Que mienta", "Que se calle", "Que renuncie"], answer: "Que diga siempre la verdad", why: "«immer die Wahrheit sagen»" },
      { type: "choice", q: "¿Qué pregunta el utilitarismo?", options: ["Qué trae mayor beneficio a la mayoría", "Qué dice la ley", "Qué piensa el paciente", "Qué cuesta menos"], answer: "Qué trae mayor beneficio a la mayoría", why: "«größten Nutzen für die meisten»" },
      { type: "choice", q: "¿Qué destaca la ética de la responsabilidad?", options: ["Las consecuencias", "La intención", "El dinero", "La tradición"], answer: "Las consecuencias", why: "«betont die Folgen»" },
      { type: "tf", q: "El relativismo cree que todo depende de la cultura.", answer: true, why: "«dass alles von der Kultur abhängt»" },
      { type: "tf", q: "Los críticos aceptan el egoísmo como medida.", answer: false, why: "«Egoismus darf kein Maßstab sein»" },
      { type: "tf", q: "Un conflicto de deberes es fácil de resolver.", answer: false, why: "«bleibt trotzdem schwer»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  "literatur-c1": practice("literatura", "Repasar el análisis literario con frases nuevas.", [
    pcz("Die ___ der Geschichte kam völlig unerwartet.", "El giro final de la historia fue totalmente inesperado.", ["Pointe", "Strophe", "Gattung", "Metapher"], "Pointe", "Remate."),
    pcz("Das Gedicht besteht aus fünf ___.", "El poema consta de cinco estrofas.", ["Strophen", "Gattungen", "Reimen", "Perspektiven"], "Strophen", "Unidad de verso."),
    pcz("Der ___ kennt als einziger die Wahrheit.", "El narrador es el único que conoce la verdad.", ["Erzähler", "Schauplatz", "Spannungsbogen", "Reim"], "Erzähler", "Voz narrativa."),
    qz("¿Qué es una «Metapher»?", ["una imagen figurada", "una rima", "un capítulo", "un escenario"], "una imagen figurada", "Lenguaje figurado."),
    { kind: "build", es: "El yo lírico habla de su nostalgia", answer: "Das lyrische Ich spricht von seiner Sehnsucht", extra: ["Erzähler", "sprechen", "Gattung"] },
    { kind: "write", es: "Decí que el escenario de la novela es una ciudad costera.", references: ["Der Schauplatz des Romans ist eine Küstenstadt", "Der Schauplatz des Romans ist eine Stadt an der Küste"] },
    { kind: "dictation", de: "Die Erzählperspektive prägt den ganzen Roman", es: "La perspectiva narrativa marca toda la novela" },
    { kind: "speak", de: "Ein guter Spannungsbogen hält den Leser fest", es: "Un buen arco de tensión mantiene al lector atrapado" },
  ], "Después de la clase", "Dos compañeros comparan notas", [
    ["f", "Eva", "Ich habe den Roman gelesen. Der Erzähler ist unzuverlässig.", "Leí la novela. El narrador no es confiable."],
    ["m", "Jan", "Dann ist die Erzählperspektive entscheidend.", "Entonces la perspectiva narrativa es decisiva."],
    ["f", "Eva", "Ja, und die Pointe am Ende bricht den Spannungsbogen auf.", "Sí, y el giro final rompe el arco de tensión."],
    ["m", "Jan", "Das erkläre ich morgen im Referat.", "Eso lo explico mañana en la exposición."],
  ], [
    ch("¿Cómo es el narrador?", ["No confiable", "Honesto", "Ausente", "Joven"], "«unzuverlässig»"),
    ch("¿Qué es decisivo?", ["La perspectiva narrativa", "El título", "El precio", "El tamaño"], "«Dann ist die Erzählperspektive entscheidend»"),
    tf("Jan explicará el tema mañana.", true, "«morgen im Referat»"),
  ]),
  "forschung-c1": practice("método científico", "Repasar el vocabulario de investigación con frases nuevas.", [
    pcz("Die ___ zeigt, was ohne Behandlung passiert.", "El grupo de control muestra qué pasa sin tratamiento.", ["Kontrollgruppe", "Methodik", "Variable", "Replikation"], "Kontrollgruppe", "Comparación."),
    pcz("Die ___ liegt bei fünf Prozent.", "La tasa de error es del cinco por ciento.", ["Fehlerquote", "Kausalität", "Signifikanz", "Peer-Review"], "Fehlerquote", "Error."),
    pcz("Der ___ wurde aus allen Werten berechnet.", "El promedio se calculó con todos los valores.", ["Mittelwert", "Reim", "Konfidenzintervall", "Strophe"], "Mittelwert", "Promedio."),
    qz("¿Qué significa «Replikation»?", ["repetir un estudio", "borrar datos", "inventar datos", "publicar un libro"], "repetir un estudio", "Verificación."),
    { kind: "build", es: "La revisión por pares es obligatoria", answer: "Das Peer-Review ist Pflicht", extra: ["Kontrollgruppe", "sind", "Variable"] },
    { kind: "write", es: "Decí que la metodología está claramente descripta.", references: ["Die Methodik ist klar beschrieben", "Die Methodik ist deutlich beschrieben"] },
    { kind: "dictation", de: "Die Datenerhebung dauerte drei Monate", es: "La recolección de datos duró tres meses" },
    { kind: "speak", de: "Die Signifikanz des Ergebnisses ist hoch", es: "La significancia del resultado es alta" },
  ], "En el laboratorio", "Dos investigadores revisan sus datos", [
    ["f", "Frau Keller", "Die Fehlerquote ist niedrig, die Signifikanz hoch.", "La tasa de error es baja, la significancia alta."],
    ["m", "Herr Amir", "Aber wir brauchen noch eine Replikation.", "Pero necesitamos todavía una replicación."],
    ["f", "Frau Keller", "Die Kontrollgruppe war groß genug.", "El grupo de control era suficientemente grande."],
    ["m", "Herr Amir", "Gut. Dann beginnen wir mit dem Peer-Review.", "Bien. Entonces empezamos con la revisión por pares."],
  ], [
    ch("¿Cómo es la tasa de error?", ["Baja", "Alta", "Imposible de saber", "Cero"], "«niedrig»"),
    ch("¿Qué necesitan todavía?", ["Una replicación", "Un título", "Un permiso", "Un auto"], "«eine Replikation»"),
    tf("El grupo de control era chico.", false, "«groß genug»"),
  ]),
  "finanzen-c1": practice("economía y finanzas", "Repasar el vocabulario económico con frases nuevas.", [
    pcz("Wenn der ___ steigt, werden Kredite teurer.", "Cuando sube la tasa de referencia, los créditos se encarecen.", ["Leitzins", "Wechselkurs", "Aktienmarkt", "Sparquote"], "Leitzins", "Efecto en créditos."),
    pcz("Die ___ zeigt, ob ein Land mehr exportiert als importiert.", "La balanza comercial muestra si un país exporta más de lo que importa.", ["Handelsbilanz", "Kaufkraft", "Staatsanleihe", "Deflation"], "Handelsbilanz", "Comercio."),
    pcz("Die ___ sinkt, wenn die Preise schneller steigen als die Löhne.", "El poder adquisitivo baja cuando los precios suben más rápido que los sueldos.", ["Kaufkraft", "Sparquote", "Handelsbilanz", "Zentralbank"], "Kaufkraft", "Poder de compra."),
    qz("¿Qué es una «Staatsanleihe»?", ["un préstamo al Estado", "una moneda", "un impuesto", "una ley"], "un préstamo al Estado", "Bono público."),
    { kind: "build", es: "La deuda pública crece cada año", answer: "Die Staatsverschuldung wächst jedes Jahr", extra: ["Handelsbilanz", "wachsen", "Monat"] },
    { kind: "write", es: "Decí que el tipo de cambio oscila a diario.", references: ["Der Wechselkurs schwankt täglich", "Der Wechselkurs schwankt jeden Tag"] },
    { kind: "dictation", de: "Die Zentralbank steuert die Geldmenge", es: "El banco central controla la masa monetaria" },
    { kind: "speak", de: "Die Sparquote steigt, weil Sparen sich lohnt", es: "La tasa de ahorro sube porque ahorrar vale la pena" },
  ], "En una radio", "Dos comentaristas hablan de economía", [
    ["f", "Frau Beck", "Der Leitzins steigt, und die Staatsverschuldung wird teurer.", "La tasa de referencia sube y la deuda pública se vuelve más cara."],
    ["m", "Herr Said", "Gleichzeitig verbessert sich die Handelsbilanz.", "Al mismo tiempo mejora la balanza comercial."],
    ["f", "Frau Beck", "Für die Kaufkraft bleibt die Lage schwierig.", "Para el poder adquisitivo la situación sigue siendo difícil."],
    ["m", "Herr Said", "Immerhin steigt die Sparquote.", "Al menos sube la tasa de ahorro."],
  ], [
    ch("¿Qué se encarece?", ["La deuda pública", "El pan", "El alquiler", "El transporte"], "«Staatsverschuldung wird teurer»"),
    ch("¿Qué mejora?", ["La balanza comercial", "El clima", "El tránsito", "La educación"], "«Handelsbilanz»"),
    tf("La situación del poder adquisitivo es fácil.", false, "«schwierig»"),
  ]),
  "ethik-c1": practice("ética", "Repasar el vocabulario ético con frases nuevas.", [
    pcz("Die ___ ist nach dem Grundgesetz unantastbar.", "La dignidad humana es, según la ley fundamental, inviolable.", ["Menschenwürde", "Tugend", "Moral", "Willensfreiheit"], "Menschenwürde", "Valor constitucional."),
    pcz("Der ___ fragt nach dem größten Nutzen.", "El utilitarismo pregunta por el mayor beneficio.", ["Utilitarismus", "Relativismus", "Determinismus", "Egoismus"], "Utilitarismus", "Filosofía."),
    pcz("Ein ___ entsteht, wenn zwei Pflichten kollidieren.", "Un conflicto de deberes surge cuando dos obligaciones chocan.", ["Pflichtenkonflikt", "Egoismus", "Relativismus", "Determinismus"], "Pflichtenkonflikt", "Dilema."),
    qz("¿Qué significa «Relativismus»?", ["los valores dependen del contexto", "todo es igual", "nada importa", "solo cuenta la ley"], "los valores dependen del contexto", "Posición filosófica."),
    { kind: "build", es: "La ética de la responsabilidad evalúa las consecuencias", answer: "Die Verantwortungsethik bewertet die Folgen", extra: ["Gesinnungsethik", "bewerten", "Absicht"] },
    { kind: "write", es: "Decí que la honestidad es una virtud.", references: ["Ehrlichkeit ist eine Tugend", "Ehrlichkeit ist eine wichtige Tugend"] },
    { kind: "dictation", de: "Der Determinismus bestreitet die freie Entscheidung", es: "El determinismo niega la decisión libre" },
    { kind: "speak", de: "Die Willensfreiheit ist umstritten", es: "El libre albedrío es discutido" },
  ], "Una charla de café", "Dos amigos conversan de filosofía", [
    ["f", "Lea", "Glaubst du an die Willensfreiheit oder an den Determinismus?", "¿Creés en el libre albedrío o en el determinismo?"],
    ["m", "Tom", "Ich denke, die Verantwortungsethik passt besser zu freien Menschen.", "Pienso que la ética de la responsabilidad calza mejor con personas libres."],
    ["f", "Lea", "Und der Relativismus? Gilt Moral überall gleich?", "¿Y el relativismo? ¿La moral vale igual en todos lados?"],
    ["m", "Tom", "Die Menschenwürde sollte überall gelten.", "La dignidad humana debería valer en todos lados."],
  ], [
    ch("¿Qué le pregunta Lea?", ["Si cree en el libre albedrío", "Cuánto cuesta algo", "Dónde vive", "Qué hora es"], "«an die Willensfreiheit oder an den Determinismus»"),
    ch("¿Qué debería valer en todos lados?", ["La dignidad humana", "La moda", "El precio", "La suerte"], "«Menschenwürde sollte überall gelten»"),
    tf("Tom piensa que la moral vale solo en un país.", false, "«überall gelten»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  "literatur-c1": listening("una charla de club de lectura", "Seguir una conversación larga sobre un libro.", "Hablar de un libro", "Dos lectores charlan sobre una novela", [
    ["f", "Frau Lenz", "Ich habe gestern den Roman beendet. Der Schauplatz hat mich sofort gefesselt.", "Terminé ayer la novela. El escenario me atrapó enseguida."],
    ["m", "Herr Brandt", "Eine Hafenstadt, oder? Die Atmosphäre ist wirklich dicht.", "Una ciudad portuaria, ¿no? El clima es realmente denso."],
    ["f", "Frau Lenz", "Genau. Und der Erzähler ist ein Fischer, der nur seine Sicht kennt.", "Exacto. Y el narrador es un pescador que conoce solo su mirada."],
    ["m", "Herr Brandt", "Das macht die Erzählperspektive eng, aber intensiv.", "Eso hace la perspectiva narrativa estrecha pero intensa."],
    ["f", "Frau Lenz", "Es gibt zwei Handlungsstränge, die sich am Ende treffen.", "Hay dos hilos argumentales que se encuentran al final."],
    ["m", "Herr Brandt", "Der Spannungsbogen ist klug gebaut. Man will immer weiterlesen.", "El arco de tensión está construido con inteligencia. Uno siempre quiere seguir leyendo."],
    ["f", "Frau Lenz", "Und die Pointe? Ich habe sie überhaupt nicht erwartet.", "¿Y el giro final? No lo esperaba para nada."],
    ["m", "Herr Brandt", "Sie verändert die ganze Bedeutung des Titels.", "Cambia todo el significado del título."],
    ["f", "Frau Lenz", "Die Metapher vom Meer als Gedächtnis fand ich besonders schön.", "La metáfora del mar como memoria me pareció especialmente linda."],
    ["m", "Herr Brandt", "Sprachlich erinnert es mich an Lyrik. Es gibt fast Strophen.", "Por el lenguaje me recuerda la poesía. Casi hay estrofas."],
    ["f", "Frau Lenz", "Gehört das noch zur Gattung Roman?", "¿Eso todavía pertenece al género novela?"],
    ["m", "Herr Brandt", "Ja, aber mit lyrischen Mitteln. Das macht es besonders.", "Sí, pero con recursos líricos. Eso lo hace especial."],
  ], [
    ch("¿Qué le atrapó a Frau Lenz?", ["El escenario", "El precio", "El autor", "La portada"], "«Der Schauplatz hat mich sofort gefesselt»"),
    ch("¿Quién es el narrador?", ["Un pescador", "Un médico", "Una docente", "Un juez"], "«ein Fischer»"),
    ch("¿Qué cambia el giro final?", ["El significado del título", "El nombre del autor", "El lugar", "La fecha"], "«Bedeutung des Titels»"),
    ch("¿Qué metáfora destaca?", ["El mar como memoria", "El fuego como pasión", "El río como tiempo", "El viento como libertad"], "«Meer als Gedächtnis»"),
    tf("La novela tiene tres hilos argumentales.", false, "«zwei Handlungsstränge»"),
    tf("Herr Brandt dice que usa recursos líricos.", true, "«mit lyrischen Mitteln»"),
  ]),
  "forschung-c1": listening("un debate sobre un estudio", "Seguir una conversación larga sobre un estudio científico.", "Evaluar un estudio", "Dos investigadores analizan un artículo", [
    ["f", "Frau Keller", "Ich habe die Studie gelesen. Die Methodik ist sauber beschrieben.", "Leí el estudio. La metodología está descripta con claridad."],
    ["m", "Herr Amir", "Wie war die Datenerhebung? Wie viele Personen wurden befragt?", "¿Cómo fue la recolección de datos? ¿A cuántas personas se encuestó?"],
    ["f", "Frau Keller", "Zweitausend. Es gab eine Kontrollgruppe mit fünfhundert Personen.", "Dos mil. Hubo un grupo de control con quinientas personas."],
    ["m", "Herr Amir", "Das ist gut. Und die Signifikanz?", "Eso es bueno. ¿Y la significancia?"],
    ["f", "Frau Keller", "Sehr hoch. Aber die Autoren behaupten Kausalität, nicht nur Korrelation.", "Muy alta. Pero los autores afirman causalidad, no solo correlación."],
    ["m", "Herr Amir", "Das ist gewagt. Ein Experiment würde das stützen.", "Eso es arriesgado. Un experimento lo respaldaría."],
    ["f", "Frau Keller", "Sie haben auch ein Konfidenzintervall angegeben.", "También indicaron un intervalo de confianza."],
    ["m", "Herr Amir", "Gut. Der Mittelwert liegt wo?", "Bien. ¿Dónde está el promedio?"],
    ["f", "Frau Keller", "Bei zweiundvierzig. Die Fehlerquote beträgt zwei Prozent.", "En cuarenta y dos. La tasa de error es del dos por ciento."],
    ["m", "Herr Amir", "Das ist akzeptabel. Gab es ein Peer-Review?", "Es aceptable. ¿Hubo revisión por pares?"],
    ["f", "Frau Keller", "Ja, aber eine Replikation fehlt noch.", "Sí, pero todavía falta una replicación."],
    ["m", "Herr Amir", "Dann bleibe ich skeptisch, bis andere das bestätigen.", "Entonces sigo escéptico hasta que otros lo confirmen."],
  ], [
    ch("¿A cuántas personas se encuestó?", ["Dos mil", "Doscientas", "Quinientas", "Diez mil"], "«Zweitausend»"),
    ch("¿De cuántas personas era el grupo de control?", ["Quinientas", "Cien", "Mil", "Dos mil"], "«fünfhundert»"),
    ch("¿Qué afirman los autores?", ["Causalidad", "Nada", "Solo correlación", "Un fracaso"], "«Kausalität»"),
    ch("¿Qué falta todavía?", ["Una replicación", "Una portada", "Un prólogo", "Una traducción"], "«eine Replikation fehlt»"),
    tf("La tasa de error es del dos por ciento.", true, "«zwei Prozent»"),
    tf("Herr Amir acepta todo sin dudas.", false, "«bleibe ich skeptisch»"),
  ]),
  "finanzen-c1": listening("una charla sobre economía", "Seguir una conversación larga sobre tasas y comercio.", "Inflación y tasas", "Dos colegas hablan de la coyuntura", [
    ["f", "Frau Ott", "Die Zentralbank hat den Leitzins schon wieder erhöht.", "El banco central volvió a subir la tasa de referencia."],
    ["m", "Herr Sahin", "Das war zu erwarten. Die Inflation lässt die Kaufkraft sinken.", "Era de esperar. La inflación hace bajar el poder adquisitivo."],
    ["f", "Frau Ott", "Der Aktienmarkt hat nervös reagiert, aber der Euro ist gestiegen.", "El mercado de acciones reaccionó nervioso, pero el euro subió."],
    ["m", "Herr Sahin", "Ein starker Wechselkurs bremst die Exporte allerdings.", "Un tipo de cambio fuerte frena sin embargo las exportaciones."],
    ["f", "Frau Ott", "Trotzdem ist die Handelsbilanz noch positiv.", "Aun así la balanza comercial sigue siendo positiva."],
    ["m", "Herr Sahin", "Wegen des Exportüberschusses wird Deutschland oft kritisiert.", "Por el superávit exportador Alemania es criticada a menudo."],
    ["f", "Frau Ott", "Die Staatsverschuldung wird mit höheren Zinsen teurer.", "La deuda pública se encarece con tasas más altas."],
    ["m", "Herr Sahin", "Neue Staatsanleihen müssen mehr zahlen.", "Los nuevos bonos del Estado deben pagar más."],
    ["f", "Frau Ott", "Immerhin steigt die Sparquote, weil Sparen sich wieder lohnt.", "Al menos sube la tasa de ahorro, porque ahorrar vale la pena de nuevo."],
    ["m", "Herr Sahin", "Und ein Handelsabkommen mit Asien könnte Zölle senken.", "Y un acuerdo comercial con Asia podría bajar aranceles."],
    ["f", "Frau Ott", "Eine Deflation wäre das größere Risiko.", "Una deflación sería el riesgo mayor."],
    ["m", "Herr Sahin", "Stimmt. Dann wäre die Lage wirklich schwierig.", "Es cierto. Entonces la situación sería realmente difícil."],
  ], [
    ch("¿Qué hizo el banco central?", ["Subió la tasa de referencia", "La bajó", "Cerró", "Imprimió billetes"], "«Leitzins … erhöht»"),
    ch("¿Cómo reaccionó el mercado de acciones?", ["Nervioso", "Eufórico", "Cerrado", "Estable"], "«nervös»"),
    ch("¿Qué se encarece con tasas altas?", ["La deuda pública", "El pan", "El alquiler", "El transporte"], "«Staatsverschuldung … teurer»"),
    ch("¿Qué podría bajar los aranceles?", ["Un acuerdo comercial", "Un impuesto", "Una ley", "Una huelga"], "«Handelsabkommen»"),
    tf("La balanza comercial sigue siendo positiva.", true, "«noch positiv»"),
    tf("Para Frau Ott la inflación es el riesgo mayor.", false, "«Eine Deflation wäre das größere Risiko»"),
  ]),
  "ethik-c1": listening("una charla sobre dilemas", "Seguir una conversación larga sobre ética.", "Un caso difícil", "Dos amigos debaten un dilema", [
    ["f", "Lea", "Stell dir vor, ein Arzt weiß etwas über einen Patienten, das andere gefährdet.", "Imaginate un médico que sabe algo de un paciente que pone en peligro a otros."],
    ["m", "Tom", "Das ist ein klassischer Pflichtenkonflikt: Schweigepflicht gegen Schutz.", "Es un clásico conflicto de deberes: secreto profesional contra protección."],
    ["f", "Lea", "Nach dem kategorischen Imperativ müsste er die Regel einhalten.", "Según el imperativo categórico tendría que cumplir la regla."],
    ["m", "Tom", "Der Utilitarismus würde sagen: Warnen bringt den größten Nutzen.", "El utilitarismo diría: advertir trae el mayor beneficio."],
    ["f", "Lea", "Die Verantwortungsethik fragt nach den Folgen der Entscheidung.", "La ética de la responsabilidad pregunta por las consecuencias de la decisión."],
    ["m", "Tom", "Die Gesinnungsethik zählt dagegen nur die gute Absicht.", "La ética de la convicción, en cambio, cuenta solo la buena intención."],
    ["f", "Lea", "Der Relativismus sagt, es hängt von der Kultur ab. Das ist mir zu einfach.", "El relativismo dice que depende de la cultura. Eso me resulta demasiado simple."],
    ["m", "Tom", "Mir auch. Die Menschenwürde sollte überall der Maßstab sein.", "A mí también. La dignidad humana debería ser la medida en todas partes."],
    ["f", "Lea", "Und die Willensfreiheit? Ohne sie wäre Verantwortung sinnlos.", "¿Y el libre albedrío? Sin él la responsabilidad no tendría sentido."],
    ["m", "Tom", "Der Determinismus würde das bestreiten, aber ich bin skeptisch.", "El determinismo lo negaría, pero soy escéptico."],
    ["f", "Lea", "Zum Glück ist Egoismus selten eine gute Antwort.", "Por suerte el egoísmo rara vez es una buena respuesta."],
    ["m", "Tom", "Dann gibt es wohl keine einfache Lösung, nur gute Argumente.", "Entonces no habrá una solución simple, solo buenos argumentos."],
  ], [
    ch("¿Qué conflicto describe Lea?", ["Secreto profesional contra protección", "Sueldo contra tiempo", "Ciudad contra campo", "Casa contra auto"], "«Schweigepflicht gegen Schutz»"),
    ch("¿Qué diría el utilitarismo?", ["Advertir trae el mayor beneficio", "Callar siempre", "No hacer nada", "Esperar"], "«Warnen bringt den größten Nutzen»"),
    ch("¿Qué debería ser la medida según Tom?", ["La dignidad humana", "El dinero", "La moda", "El azar"], "«Menschenwürde … Maßstab»"),
    ch("¿Qué niega el determinismo?", ["La libertad de decidir", "La ley", "El pasado", "El tiempo"], "«würde das bestreiten»"),
    tf("Lea cree que el relativismo explica todo.", false, "«mir zu einfach»"),
    tf("Tom concluye que no hay una solución simple.", true, "«keine einfache Lösung»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  "literatur-c1": thema("épocas y formas", "📚", "Sumar términos de historia literaria y narrativa.", ["Para hablar de literatura también se usan términos de épocas y de formas narrativas."], ["Épocas y formas."], [
    w("die Novelle", "la novela corta", "📘", "Die Novelle erzählt ein einzelnes Ereignis.", "La novela corta cuenta un solo acontecimiento."),
    w("der Bildungsroman", "la novela de formación", "🌱", "Der Bildungsroman folgt der Entwicklung einer Figur.", "La novela de formación sigue el desarrollo de un personaje."),
    w("die Romantik", "el Romanticismo", "🌙", "Die Romantik betont Gefühl und Natur.", "El Romanticismo destaca el sentimiento y la naturaleza."),
    w("der Ich-Erzähler", "el narrador en primera persona", "🙋", "Der Ich-Erzähler berichtet von eigenen Erlebnissen.", "El narrador en primera persona relata vivencias propias."),
    w("die Vorausdeutung", "la prolepsis (anticipo)", "🔮", "Eine Vorausdeutung kündigt das Ende schon an.", "Una anticipación anuncia ya el final."),
  ], [
    cz("Die ___ erzählt meist ein einziges besonderes Ereignis.", "La novela corta cuenta generalmente un único acontecimiento especial.", ["Novelle", "Romantik", "Strophe", "Gattung"], "Novelle", "Forma narrativa corta."),
    cz("Die ___ ist eine Epoche mit Gefühl und Sehnsucht.", "El Romanticismo es una época de sentimiento y nostalgia.", ["Romantik", "Novelle", "Pointe", "Vorausdeutung"], "Romantik", "Época literaria."),
    cz("Ein ___ erzählt von sich selbst.", "Un narrador en primera persona cuenta sobre sí mismo.", ["Ich-Erzähler", "Schauplatz", "Reim", "Spannungsbogen"], "Ich-Erzähler", "Voz narrativa."),
    { kind: "build", es: "La novela de formación sigue al personaje", answer: "Der Bildungsroman folgt der Figur", extra: ["Novelle", "folgen", "Reim"] },
    { kind: "write", es: "Decí que el Romanticismo destaca la naturaleza.", references: ["Die Romantik betont die Natur", "Die Romantik betont Gefühl und Natur"] },
  ], "En la biblioteca", "Dos estudiantes preparan un examen", [
    ["f", "Eva", "Für die Prüfung muss ich Novelle und Bildungsroman unterscheiden.", "Para el examen tengo que distinguir novela corta y novela de formación."],
    ["m", "Jan", "Und die Romantik gehört auch dazu, mit ihrem Gefühl für Natur.", "Y el Romanticismo también entra, con su sentimiento por la naturaleza."],
    ["f", "Eva", "Ein Ich-Erzähler macht das alles intensiver.", "Un narrador en primera persona lo vuelve todo más intenso."],
  ], [
    ch("¿Qué debe distinguir Eva?", ["Novela corta y novela de formación", "Dos poemas", "Dos autores", "Dos libros de cocina"], "«Novelle und Bildungsroman»"),
    tf("Según Jan el Romanticismo ignora la naturaleza.", false, "«Gefühl für Natur»"),
    ch("¿Qué vuelve más intenso el relato?", ["Un narrador en primera persona", "Un título corto", "Una portada", "Un epílogo"], "«Ich-Erzähler»"),
  ]),
  "forschung-c1": thema("estudios clínicos", "💊", "Sumar términos de estudios con personas.", ["Los estudios clínicos usan palabras propias que aparecen en las noticias sobre medicamentos."], ["Estudios clínicos."], [
    w("die Doppelblindstudie", "el estudio doble ciego", "🙈", "In der Doppelblindstudie wissen weder Ärzte noch Patienten Bescheid.", "En el estudio doble ciego ni médicos ni pacientes saben qué se aplica."),
    w("der Placeboeffekt", "el efecto placebo", "💊", "Der Placeboeffekt kann Beschwerden lindern.", "El efecto placebo puede aliviar molestias."),
    w("die Langzeitstudie", "el estudio a largo plazo", "⏳", "Die Langzeitstudie läuft seit zwanzig Jahren.", "El estudio a largo plazo dura hace veinte años."),
    w("der Ausreißer", "el valor atípico", "📍", "Ein einzelner Ausreißer verzerrt den Mittelwert.", "Un solo valor atípico distorsiona el promedio."),
    w("die Fachzeitschrift", "la revista especializada", "📰", "Das Ergebnis erschien in einer Fachzeitschrift.", "El resultado apareció en una revista especializada."),
  ], [
    cz("Beim ___ wirkt allein der Glaube an die Behandlung.", "En el efecto placebo actúa solo la creencia en el tratamiento.", ["Placeboeffekt", "Ausreißer", "Mittelwert", "Kontrollgruppe"], "Placeboeffekt", "Efecto psicológico."),
    cz("Die ___ beobachtet Menschen über viele Jahre.", "El estudio a largo plazo observa a personas durante muchos años.", ["Langzeitstudie", "Fachzeitschrift", "Doppelblindstudie", "Methodik"], "Langzeitstudie", "Seguimiento."),
    cz("Ein ___ weicht stark von den anderen Werten ab.", "Un valor atípico se aparta mucho de los demás valores.", ["Ausreißer", "Mittelwert", "Placeboeffekt", "Reim"], "Ausreißer", "Dato extremo."),
    { kind: "build", es: "El resultado apareció en una revista especializada", answer: "Das Ergebnis erschien in einer Fachzeitschrift", extra: ["Langzeitstudie", "erscheinen", "Doppelblindstudie"] },
    { kind: "write", es: "Decí que el efecto placebo puede aliviar molestias.", references: ["Der Placeboeffekt kann Beschwerden lindern", "Der Placeboeffekt kann Beschwerden verringern"] },
  ], "En una clínica", "Dos médicos hablan de un ensayo", [
    ["f", "Frau Dietz", "Das ist eine Doppelblindstudie. Niemand weiß, wer das Placebo bekommt.", "Es un estudio doble ciego. Nadie sabe quién recibe el placebo."],
    ["m", "Herr Roth", "Ein Ausreißer hat den Mittelwert verfälscht.", "Un valor atípico distorsionó el promedio."],
    ["f", "Frau Dietz", "Die Ergebnisse stehen bald in einer Fachzeitschrift.", "Los resultados saldrán pronto en una revista especializada."],
  ], [
    ch("¿Qué tipo de estudio es?", ["Doble ciego", "Descriptivo", "Histórico", "Social"], "«Doppelblindstudie»"),
    tf("Un valor atípico distorsionó el promedio.", true, "«Ausreißer … Mittelwert»"),
    ch("¿Dónde saldrán los resultados?", ["En una revista especializada", "En un diario", "En un libro", "En la radio"], "«Fachzeitschrift»"),
  ]),
  "finanzen-c1": thema("política monetaria", "💴", "Sumar vocabulario de política monetaria.", ["Cuando el banco central actúa, usa palabras precisas que aparecen en cada noticia económica."], ["Política monetaria."], [
    w("die Geldpolitik", "la política monetaria", "💴", "Die Geldpolitik beeinflusst die Zinsen.", "La política monetaria influye en las tasas."),
    w("die Preisstabilität", "la estabilidad de precios", "⚖️", "Die Zentralbank sichert die Preisstabilität.", "El banco central garantiza la estabilidad de precios."),
    w("die Zinswende", "el cambio de rumbo en las tasas", "🔄", "Die Zinswende kam nach Jahren niedriger Zinsen.", "El cambio de rumbo en las tasas llegó tras años de intereses bajos."),
  ], [
    cz("Die ___ der Zentralbank bestimmt die Höhe der Zinsen.", "La política monetaria del banco central determina el nivel de las tasas.", ["Geldpolitik", "Preisstabilität", "Zinswende", "Handelsbilanz"], "Geldpolitik", "Política del banco central."),
    cz("Ziel der Zentralbank ist die ___ im Euroraum.", "El objetivo del banco central es la estabilidad de precios en la zona euro.", ["Preisstabilität", "Geldpolitik", "Zinswende", "Kaufkraft"], "Preisstabilität", "Meta monetaria."),
    cz("Nach der ___ stiegen die Zinsen deutlich.", "Después del cambio de rumbo las tasas subieron claramente.", ["Zinswende", "Geldpolitik", "Preisstabilität", "Deflation"], "Zinswende", "Cambio de ciclo."),
    { kind: "build", es: "La política monetaria influye en las tasas", answer: "Die Geldpolitik beeinflusst die Zinsen", extra: ["Zinswende", "beeinflussen", "Preise"] },
    { kind: "write", es: "Decí que el banco central garantiza la estabilidad de precios.", references: ["Die Zentralbank sichert die Preisstabilität", "Die Zentralbank gewährleistet die Preisstabilität"] },
  ], "En una charla bancaria", "Dos empleados hablan del cambio de rumbo", [
    ["f", "Frau Beck", "Die Zinswende hat die Geldpolitik stark verändert.", "El cambio de rumbo en las tasas cambió mucho la política monetaria."],
    ["m", "Herr Said", "Das Ziel bleibt die Preisstabilität.", "El objetivo sigue siendo la estabilidad de precios."],
    ["f", "Frau Beck", "Ja, auch wenn das für Kreditnehmer schwierig ist.", "Sí, aunque eso sea difícil para los tomadores de crédito."],
  ], [
    ch("¿Qué cambió?", ["La política monetaria", "El clima", "El deporte", "La moda"], "«Geldpolitik stark verändert»"),
    ch("¿Cuál sigue siendo el objetivo?", ["La estabilidad de precios", "El empleo", "El comercio", "La deuda"], "«Preisstabilität»"),
    tf("Es fácil para los tomadores de crédito.", false, "«schwierig»"),
  ]),
  "ethik-c1": thema("actitudes y virtudes", "🤲", "Sumar palabras sobre actitudes morales.", ["Para describir cómo actúan las personas hacen falta palabras sobre actitudes, altruismo y compasión."], ["Actitudes morales."], [
    w("der Altruismus", "el altruismo", "🤲", "Altruismus bedeutet, anderen ohne Gegenleistung zu helfen.", "El altruismo significa ayudar a otros sin esperar nada a cambio."),
    w("das Menschenbild", "la imagen del ser humano", "🧑", "Jede Ethik hat ein bestimmtes Menschenbild.", "Toda ética tiene una determinada imagen del ser humano."),
    w("das Mitgefühl", "la compasión", "💞", "Mitgefühl gehört zu den wichtigsten Tugenden.", "La compasión es una de las virtudes más importantes."),
  ], [
    cz("___ bedeutet, anderen zu helfen, ohne etwas zu erwarten.", "El altruismo significa ayudar a otros sin esperar nada.", ["Altruismus", "Egoismus", "Relativismus", "Determinismus"], "Altruismus", "Ayuda desinteresada."),
    cz("Jede Ethik hat ein bestimmtes ___.", "Toda ética tiene una determinada imagen del ser humano.", ["Menschenbild", "Mitgefühl", "Versmaß", "Mittelwert"], "Menschenbild", "Concepción del hombre."),
    cz("Mit ___ versteht man den Schmerz anderer.", "Con compasión se comprende el dolor de otros.", ["Mitgefühl", "Menschenbild", "Egoismus", "Moral"], "Mitgefühl", "Empatía."),
    { kind: "build", es: "La compasión es una virtud importante", answer: "Mitgefühl ist eine wichtige Tugend", extra: ["Altruismus", "sind", "Moral"] },
    { kind: "write", es: "Decí que el altruismo es ayudar sin esperar algo a cambio.", references: ["Altruismus bedeutet, ohne Gegenleistung zu helfen", "Altruismus heißt, anderen ohne Gegenleistung zu helfen"] },
  ], "Una charla de voluntarios", "Dos voluntarios hablan de sus motivos", [
    ["f", "Frau Ott", "Für mich zählt Altruismus mehr als Anerkennung.", "Para mí el altruismo cuenta más que el reconocimiento."],
    ["m", "Herr Sahin", "Mein Menschenbild beruht auf Mitgefühl.", "Mi imagen del ser humano se basa en la compasión."],
    ["f", "Frau Ott", "Dann passen wir gut zusammen im Team.", "Entonces encajamos bien en el equipo."],
  ], [
    ch("¿Qué cuenta más para Frau Ott?", ["El altruismo", "El reconocimiento", "El dinero", "La fama"], "«Altruismus mehr als Anerkennung»"),
    ch("¿En qué se basa el Menschenbild de Herr Sahin?", ["En la compasión", "En el dinero", "En la tradición", "En el azar"], "«Mitgefühl»"),
    tf("Los dos creen que encajan mal.", false, "«passen wir gut zusammen»"),
  ]),
};

const F = {
  "literatur-c1": { prompt: "Escribí una breve reseña de un libro o poema que conozcas: quién narra o habla, qué recursos usa y qué te pareció.", focus: ["Erzähler, Erzählperspektive o lyrisches Ich", "Spannungsbogen, Pointe o Metapher", "Gattung, Strophe o Reim"], minSentences: 6 },
  "forschung-c1": { prompt: "Resumí críticamente un estudio que hayas leído o imaginado: método, grupo de control y qué se puede o no concluir.", focus: ["Methodik, Datenerhebung o Kontrollgruppe", "Korrelation o Kausalität", "Signifikanz, Replikation o Peer-Review"], minSentences: 6 },
  "finanzen-c1": { prompt: "Explicá cómo afecta la inflación y la subida de tasas a la vida de una familia y a la economía de un país.", focus: ["Leitzins, Inflation o Kaufkraft", "Wechselkurs, Aktienmarkt o Sparquote", "Handelsbilanz, Staatsverschuldung o Handelsabkommen"], minSentences: 6 },
  "ethik-c1": { prompt: "Presentá un dilema moral y argumentá con dos posturas éticas distintas; decidí cuál te convence más.", focus: ["kategorischer Imperativ, Utilitarismus o Menschenwürde", "Verantwortungsethik o Gesinnungsethik", "Pflichtenkonflikt, Relativismus o Willensfreiheit"], minSentences: 6 },
};

export const PACK_LEBEN_7: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
