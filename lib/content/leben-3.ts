// Vocabulario para hispanohablantes (1): género y plural de los sustantivos, y falsos amigos.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, cg, cs, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const DAS = ["Der", "Die", "Das"];
const art = (sentence: string, es: string, answer: "Der" | "Die" | "Das", why: string, lower = false) => {
  const opts = lower ? DAS.map((x) => x.toLowerCase()) : DAS;
  return cg(sentence, es, opts, lower ? answer.toLowerCase() : answer, why);
};

const U = [
  unit("genus", "El género sin adivinar", "🎯", "B1", "Terminaciones que te dicen el artículo (der, die, das) y las formas del plural: menos memoria, más reglas.", [
    lesson("b1-genus-der", "Casi siempre «der»", "Reconocer los sustantivos masculinos por su terminación y por su tema.", "🔵", [
      v("der Zwilling", "el mellizo / gemelo", "👯", "Mein Zwilling wohnt in Wien.", "Mi mellizo vive en Viena.", "Terminación -ling: siempre der."),
      v("der Sperling", "el gorrión", "🐦", "Auf dem Dach sitzt ein Sperling.", "En el techo hay un gorrión.", "-ling: der."),
      v("der Liebling", "el favorito / querido", "💛", "Unser Hund ist der Liebling der Familie.", "Nuestro perro es el favorito de la familia.", "-ling: der."),
      v("der Optimismus", "el optimismo", "😀", "Mit Optimismus geht vieles leichter.", "Con optimismo muchas cosas son más fáciles.", "-ismus: siempre der."),
      v("der Pessimismus", "el pesimismo", "🌧️", "Sein Pessimismus nervt mich.", "Su pesimismo me molesta.", "-ismus: der."),
      v("der Realismus", "el realismo", "🧭", "Realismus ist hier wichtiger als Träume.", "Acá el realismo importa más que los sueños.", "-ismus: der."),
      v("der Journalismus", "el periodismo", "📰", "Sie studiert Journalismus.", "Estudia periodismo.", "-ismus: der."),
      v("der Mechanismus", "el mecanismo", "⚙️", "Der Mechanismus der Uhr ist sehr alt.", "El mecanismo del reloj es muy viejo.", "-ismus: der."),
    ], [
      art("___ Frühling ist meine liebste Jahreszeit.", "La primavera es mi estación favorita.", "Der", "Estaciones, meses y días: siempre der."),
      art("___ Journalismus fasziniert mich seit Jahren.", "El periodismo me fascina desde hace años.", "Der", "-ismus: der."),
      art("___ Liebling meiner Oma bin ich.", "El favorito de mi abuela soy yo.", "Der", "-ling: der."),
      art("___ BMW ist mir zu teuer.", "El BMW es demasiado caro para mí.", "Der", "Marcas de autos: der (der BMW, der VW).", false),
      { kind: "build", es: "El optimismo ayuda en una crisis", answer: "Der Optimismus hilft in einer Krise", extra: ["Die", "helfen", "Realismus"] },
      { kind: "write", es: "Decí que tu gemelo vive en Berlín.", references: ["Mein Zwilling wohnt in Berlin", "Mein Zwillingsbruder wohnt in Berlin"] },
      { kind: "dictation", de: "Der Mechanismus ist kaputt", es: "El mecanismo está roto" },
      { kind: "speak", de: "Der Frühling ist die schönste Jahreszeit", es: "La primavera es la estación más linda" },
    ], "Un gato favorito", "Dos amigos hablan de sus mascotas", [
      ["f", "Lea", "Der Kater ist der Liebling der ganzen Familie.", "El gato es el favorito de toda la familia."],
      ["m", "Tom", "Und wie lebt er? Draußen oder drinnen?", "¿Y cómo vive? ¿Afuera o adentro?"],
      ["f", "Lea", "Drinnen. Nur im Frühling darf er in den Garten, wegen der Sperlinge.", "Adentro. Solo en primavera puede ir al jardín, por los gorriones."],
      ["m", "Tom", "Du hast zu viel Optimismus. Er fängt sie sicher.", "Tenés demasiado optimismo. Seguro los atrapa."],
    ], [
      ch("¿Quién es el favorito de la familia?", ["El gato", "El perro", "El pájaro", "El hermano"], "«der Liebling der ganzen Familie»"),
      ch("¿Cuándo puede salir al jardín?", ["En primavera", "En invierno", "De noche", "Nunca"], "«im Frühling»"),
      tf("Tom piensa que el gato no atrapará a los gorriones.", false, "«Er fängt sie sicher»"),
    ], ["En español el género suele terminar en -o o -a, pero en alemán se reconoce por la terminación y por el tema. Aprender estas pistas te ahorra memorizar cada palabra por separado."], [
      { title: "Pistas para «der»", body: ["Una palabra es masculina casi siempre si termina en -ling o en -ismus, o si nombra días, meses, estaciones, puntos cardinales o marcas de autos."], table: { head: ["Pista", "Ejemplo", "Español"], rows: [["-ling", "der Liebling", "el favorito"], ["-ismus", "der Optimismus", "el optimismo"], ["días / meses / estaciones", "der Montag, der Mai, der Frühling", "lunes, mayo, primavera"], ["puntos cardinales", "der Norden", "el norte"], ["marcas de autos", "der BMW", "el BMW"]] }, examples: [{ de: "Der Liebling der Familie ist der Hund.", es: "El favorito de la familia es el perro." }] },
    ]),

    lesson("b1-genus-die", "Casi siempre «die»", "Reconocer los sustantivos femeninos por su terminación.", "🔴", [
      v("die Dunkelheit", "la oscuridad", "🌑", "In der Dunkelheit sieht man nichts.", "En la oscuridad no se ve nada.", "-heit: siempre die."),
      v("die Aktivität", "la actividad", "🏃", "Die Aktivität im Verein war groß.", "La actividad en el club fue grande.", "-ität: die."),
      v("die Lektion", "la lección", "📘", "Die erste Lektion war leicht.", "La primera lección fue fácil.", "-ion: die."),
      v("die Fotografie", "la fotografía", "📷", "Fotografie ist ihr Hobby.", "La fotografía es su pasatiempo.", "-ie: die."),
      v("die Philosophie", "la filosofía", "🧠", "Er studiert Philosophie.", "Estudia filosofía.", "-ie: die."),
      v("die Geografie", "la geografía", "🌍", "In Geografie bin ich gut.", "En geografía soy bueno.", "-ie: die."),
      v("die Blamage", "el papelón", "😳", "Der Auftritt war eine Blamage.", "La actuación fue un papelón.", "-age: die."),
      v("die Etage", "el piso (nivel)", "🏢", "Wir wohnen in der dritten Etage.", "Vivimos en el tercer piso.", "-age: die."),
      v("die Mechanik", "la mecánica", "🔩", "Die Mechanik der Uhr ist kompliziert.", "La mecánica del reloj es complicada.", "-ik: die."),
    ], [
      art("___ Zeitung liegt auf dem Tisch.", "El diario está sobre la mesa.", "Die", "-ung: siempre die."),
      art("___ Freundschaft ist mir wichtig.", "La amistad es importante para mí.", "Die", "-schaft: die."),
      art("___ Möglichkeit habe ich nicht gesehen.", "No vi la posibilidad.", "Die", "-keit: die."),
      art("___ Universität liegt im Zentrum.", "La universidad está en el centro.", "Die", "-tät: die."),
      { kind: "build", es: "La oscuridad me da miedo", answer: "Die Dunkelheit macht mir Angst", extra: ["Der", "machen", "Etage"] },
      { kind: "write", es: "Decí que vivís en el segundo piso.", references: ["Ich wohne in der zweiten Etage", "Ich wohne im zweiten Stock"] },
      { kind: "dictation", de: "Die Philosophie ist ein schönes Fach", es: "La filosofía es una linda materia" },
      { kind: "speak", de: "Die Lektion ist heute sehr leicht", es: "La lección es hoy muy fácil" },
    ], "Una clase de fotografía", "Dos amigas hablan de un curso", [
      ["f", "Eva", "Ich mache einen Kurs in Fotografie. Die erste Lektion war gestern.", "Hago un curso de fotografía. La primera lección fue ayer."],
      ["m", "Jan", "Und wie war die Stimmung in der Gruppe? Waren viele da?", "¿Y cómo fue el ambiente en el grupo? ¿Había mucha gente?"],
      ["f", "Eva", "Zehn Leute. Der Kurs ist in der vierten Etage, und ich kam zu spät.", "Diez personas. El curso es en el cuarto piso, y llegué tarde."],
      ["m", "Jan", "Das ist ja kein Wunder, dass der Aufzug kaputt war. Was für eine Blamage!", "No me extraña que el ascensor estuviera roto. ¡Qué papelón!"],
    ], [
      ch("¿Qué curso hace Eva?", ["Fotografía", "Filosofía", "Geografía", "Mecánica"], "«Kurs in Fotografie»"),
      ch("¿En qué piso es el curso?", ["En el cuarto", "En el primero", "En el décimo", "En la planta baja"], "«vierten Etage»"),
      tf("El ascensor funcionaba bien.", false, "«der Aufzug kaputt war»"),
    ], ["Las palabras femeninas tienen terminaciones muy regulares. Si la palabra termina en -ung, -heit, -keit, -schaft, -ion, -tät, -ie o -ik, es casi seguro die."], [
      { title: "Pistas para «die»", body: ["Las terminaciones que más se repiten en femenino son -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik y -age."], table: { head: ["Pista", "Ejemplo", "Español"], rows: [["-ung", "die Zeitung", "el diario"], ["-heit / -keit", "die Dunkelheit, die Möglichkeit", "la oscuridad, la posibilidad"], ["-schaft", "die Freundschaft", "la amistad"], ["-ion / -tät", "die Lektion, die Universität", "la lección, la universidad"], ["-ie / -ik", "die Philosophie, die Mechanik", "la filosofía, la mecánica"]] }, examples: [{ de: "Die Freundschaft ist eine Möglichkeit, die Welt zu sehen.", es: "La amistad es una forma de ver el mundo." }] },
    ]),

    lesson("b1-genus-das", "Casi siempre «das»", "Reconocer los sustantivos neutros por su terminación y por su tema.", "🟢", [
      v("das Büchlein", "el librito", "📗", "Das Büchlein passt in meine Tasche.", "El librito entra en mi bolso.", "-chen / -lein: siempre das."),
      v("das Häuschen", "la casita", "🏡", "Sie wohnen in einem kleinen Häuschen.", "Viven en una casita.", "-chen: das."),
      v("das Fräulein", "la señorita (antiguo)", "👩", "Früher sagte man Fräulein zu jungen Frauen.", "Antes se decía señorita a las mujeres jóvenes.", "-lein: das, aunque sea una mujer."),
      v("das Element", "el elemento", "⚛️", "Wasser ist ein wichtiges Element.", "El agua es un elemento importante.", "-ment: casi siempre das."),
      v("das Geschlecht", "el sexo / género", "⚧️", "Das Geschlecht steht im Ausweis.", "El sexo figura en el documento.", "Ge-: muchas veces das."),
      v("das Gebirge", "la cordillera", "⛰️", "Das Gebirge ist im Winter weiß.", "La cordillera es blanca en invierno.", "Ge-: das."),
      v("das Geheimnis", "el secreto", "🤫", "Das bleibt unser Geheimnis.", "Eso queda como nuestro secreto.", "-nis: casi siempre das."),
    ], [
      art("___ Mädchen spielt im Garten.", "La nena juega en el jardín.", "Das", "-chen: das, aunque sea una chica."),
      art("___ Museum ist am Montag geschlossen.", "El museo está cerrado el lunes.", "Das", "-um: casi siempre das."),
      art("___ Essen ist fertig.", "La comida está lista.", "Das", "Infinitivo como sustantivo: das."),
      art("___ Gold ist teuer.", "El oro es caro.", "Das", "Metales: das (das Gold, das Silber)."),
      { kind: "build", es: "El elemento más importante es el agua", answer: "Das wichtigste Element ist das Wasser", extra: ["Der", "sind", "Gebirge"] },
      { kind: "write", es: "Decí que tu casita está en la montaña.", references: ["Mein Häuschen steht in den Bergen", "Mein Häuschen ist in den Bergen", "Mein Häuschen liegt in den Bergen"] },
      { kind: "dictation", de: "Das Mädchen liest ein Büchlein", es: "La nena lee un librito" },
      { kind: "speak", de: "Das Geheimnis bleibt unter uns", es: "El secreto queda entre nosotros" },
    ], "Una casita en la montaña", "Una pareja habla de su casa de vacaciones", [
      ["f", "Nora", "Unser Häuschen liegt direkt am Gebirge. Das Wetter ist dort schön.", "Nuestra casita está justo al lado de la cordillera. El clima es lindo ahí."],
      ["m", "Ben", "Und das Geheimnis? Wir verraten niemandem, wo es ist.", "¿Y el secreto? No le decimos a nadie dónde está."],
      ["f", "Nora", "Nur das Mädchen von nebenan weiß es. Sie bringt jeden Tag ein Büchlein.", "Solo lo sabe la nena de al lado. Trae todos los días un librito."],
      ["m", "Ben", "Dann ist es ja kein Geheimnis mehr!", "¡Entonces ya no es un secreto!"],
    ], [
      ch("¿Dónde está la casita?", ["Junto a la cordillera", "En la ciudad", "En la playa", "En el campo de golf"], "«direkt am Gebirge»"),
      ch("¿Quién sabe dónde está?", ["La nena de al lado", "Todo el barrio", "El jefe", "Nadie"], "«das Mädchen von nebenan»"),
      tf("El secreto está muy bien guardado.", false, "«kein Geheimnis mehr»"),
    ], ["Las palabras neutras aparecen en terminaciones fijas: los diminutivos -chen y -lein siempre son das, aunque nombren una persona."], [
      { title: "Pistas para «das»", body: ["Casi siempre es das si la palabra termina en -chen o -lein (diminutivos), -ment, -um o -nis, si empieza con Ge-, si es un infinitivo usado como sustantivo, o si nombra un metal."], table: { head: ["Pista", "Ejemplo", "Español"], rows: [["-chen / -lein", "das Häuschen, das Büchlein", "la casita, el librito"], ["-ment / -um", "das Element, das Museum", "el elemento, el museo"], ["-nis", "das Geheimnis", "el secreto"], ["Ge-", "das Gebirge", "la cordillera"], ["infinitivo / metal", "das Essen, das Gold", "la comida, el oro"]] }, examples: [{ de: "Das Mädchen liest das Büchlein.", es: "La nena lee el librito." }] },
    ]),

    lesson("b1-plural", "Formar el plural", "Elegir la forma del plural según el género y la terminación.", "🔢", [], [
      cg("Im Garten stehen drei ___.", "En el jardín hay tres casas.", ["Häuser", "Haus", "Hause", "Häusern"], "Häuser", "Haus → Häuser: -er con diéresis."),
      cg("Die ___ spielen auf dem Spielplatz.", "Los chicos juegan en el parque infantil.", ["Kinder", "Kinde", "Kinden", "Kinds"], "Kinder", "Kind → Kinder: -er."),
      cg("Ich habe zwei ___.", "Tengo dos hermanas.", ["Schwestern", "Schwester", "Schwestere", "Schwesters"], "Schwestern", "Femeninos en -er: plural -n (Schwestern)."),
      cg("In der Stadt gibt es viele ___.", "En la ciudad hay muchos cafés.", ["Cafés", "Café", "Cafén", "Cafére"], "Cafés", "Palabras extranjeras: plural en -s."),
      cg("Die ___ sind heute geschlossen.", "Los museos están cerrados hoy.", ["Museen", "Museums", "Museume", "Museer"], "Museen", "Museum → Museen: -um cambia a -en."),
      cg("Im Regal stehen viele ___.", "En el estante hay muchos libros.", ["Bücher", "Buche", "Buchen", "Bücherer"], "Bücher", "Buch → Bücher: -er con diéresis."),
      { kind: "build", es: "Los profesores tienen muchas ideas", answer: "Die Lehrer haben viele Ideen", extra: ["Lehrers", "hat", "Idee"] },
      { kind: "write", es: "Decí que en tu ciudad hay muchos museos.", references: ["In meiner Stadt gibt es viele Museen", "In meiner Stadt gibt es viele Museen und Cafés"] },
      { kind: "dictation", de: "Die Autos stehen vor den Häusern", es: "Los autos están frente a las casas" },
      { kind: "speak", de: "Die Kinder spielen in den Gärten", es: "Los chicos juegan en los jardines" },
    ], "Una calle de barrio", "Dos vecinos describen la calle", [
      ["f", "Anna", "In unserer Straße gibt es viele Häuser und zwei Cafés.", "En nuestra calle hay muchas casas y dos cafés."],
      ["m", "Paul", "Und viele Kinder. Sie spielen in den Gärten.", "Y muchos chicos. Juegan en los jardines."],
      ["f", "Anna", "Am Ende stehen zwei Museen. Eins ist für Autos.", "Al final hay dos museos. Uno es de autos."],
      ["m", "Paul", "Dann gehen wir einmal mit den Kindern hin.", "Entonces vamos alguna vez con los chicos."],
    ], [
      ch("¿Qué hay en la calle?", ["Casas y cafés", "Bancos y farmacias", "Colegios", "Bosques"], "«viele Häuser und zwei Cafés»"),
      ch("¿Dónde juegan los chicos?", ["En los jardines", "En la calle", "En el museo", "En el café"], "«in den Gärten»"),
      tf("Hay un museo de autos.", true, "«Eins ist für Autos»"),
    ], ["El plural alemán tiene cinco terminaciones: -e, -er, -(e)n, -s y sin cambio. La regla útil: casi todas las palabras femeninas toman -n o -en."], [
      { title: "Cinco formas de plural", body: ["No hay una sola regla, pero hay pistas: casi todos los femeninos toman -(e)n; los masculinos y neutros toman -e o -er; las palabras extranjeras toman -s; y muchos en -er, -el, -en no cambian."], table: { head: ["Forma", "Ejemplo", "Pista"], rows: [["-e (+ diéresis)", "der Tag → die Tage; die Stadt → die Städte", "masculinos y algunos femeninos"], ["-er (+ diéresis)", "das Kind → die Kinder; das Haus → die Häuser", "casi todos neutros"], ["-(e)n", "die Frau → die Frauen; die Schwester → die Schwestern", "casi todos los femeninos"], ["-s", "das Auto → die Autos; das Café → die Cafés", "palabras extranjeras"], ["sin cambio", "der Lehrer → die Lehrer; das Mädchen → die Mädchen", "-er, -el, -en, -chen"]] }, examples: [{ de: "Die Kinder haben zwei Autos und drei Bücher.", es: "Los chicos tienen dos autos y tres libros." }] },
    ]),
  ], "Sos un profesor de alemán paciente. Tuteás al usuario (du). Le das una palabra de la vida diaria y le preguntás qué artículo lleva y cuál es su plural; si se equivoca, le mostrás la pista de terminación que lo habría ayudado.", "Hallo! Ich nenne dir ein Wort. Welcher Artikel passt: der, die oder das? Das Wort ist 'Freundschaft'.", "¡Hola! Te digo una palabra. ¿Qué artículo va: der, die o das? La palabra es «Freundschaft»."),

  unit("falsche-freunde", "Falsos amigos y trampas", "⚠️", "B1", "Palabras que parecen españolas pero significan otra cosa, y otras que se reconocen enseguida: para no caer en la trampa.", [
    lesson("b1-falsche-freunde", "Palabras que engañan", "Reconocer palabras alemanas que se parecen al español o a otra palabra, pero significan otra cosa.", "⚠️", [
      v("das Gift", "el veneno", "☠️", "Dieses Gift ist sehr gefährlich.", "Este veneno es muy peligroso.", "No es un regalo: regalo es «das Geschenk»."),
      v("der Konkurs", "la quiebra", "📉", "Die Firma ging in Konkurs.", "La empresa quebró.", "No es un concurso: concurso es «der Wettbewerb»."),
      v("der Mist", "la basura / la tontería", "🗑️", "Was für ein Mist!", "¡Qué porquería!", "También sirve como exclamación suave."),
      v("der Hut", "el sombrero", "🎩", "Im Sommer trage ich einen Hut.", "En verano uso sombrero.", "No es una cabaña (como «Hütte»)."),
      v("die Mappe", "la carpeta", "📁", "Die Mappe liegt auf dem Schreibtisch.", "La carpeta está sobre el escritorio.", "No es un mapa: mapa es «die Karte»."),
      v("der Kamm", "el peine", "💈", "Ich brauche einen Kamm.", "Necesito un peine.", "No tiene que ver con «cama»."),
      v("der Schmuck", "las joyas / la decoración", "💍", "Sie trägt viel Schmuck.", "Usa muchas joyas.", "Siempre singular."),
      v("der Bote", "el mensajero", "📨", "Der Bote bringt ein Paket.", "El mensajero trae un paquete.", "No es un barco: barco es «das Boot»."),
      v("eventuell", "posiblemente / en su caso", "🤔", "Eventuell komme ich später.", "Posiblemente llegue más tarde.", "Quiere decir «quizás, si se da el caso». No es el inglés «eventually» (al final)."),
    ], [
      cs("Pass auf, das ist ___!", "Cuidado, ¡es veneno!", ["Gift", "Mist", "Schmuck", "Kamm"], "Gift", "«das Gift» = veneno."),
      cs("Wenn die Firma pleite ist, geht sie in ___.", "Si la empresa está arruinada, quiebra.", ["Konkurs", "Mappe", "Hut", "Mist"], "Konkurs", "«der Konkurs» = quiebra."),
      cs("Meine Unterlagen sind in der ___.", "Mis papeles están en la carpeta.", ["Mappe", "Kamm", "Bote", "Mist"], "Mappe", "«die Mappe» = carpeta."),
      cs("Ich komme ___ erst um acht.", "Posiblemente llego recién a las ocho.", ["eventuell", "gelegentlich", "heute", "niemals"], "eventuell", "«eventuell» = posiblemente."),
      { kind: "build", es: "El mensajero trae una carpeta", answer: "Der Bote bringt eine Mappe", extra: ["Boot", "bringen", "einen"] },
      { kind: "write", es: "Decí que la empresa quebró el año pasado.", references: ["Die Firma ging letztes Jahr in Konkurs", "Letztes Jahr ging die Firma in Konkurs", "Die Firma ist letztes Jahr in Konkurs gegangen"] },
      { kind: "dictation", de: "Der Hut liegt neben dem Kamm", es: "El sombrero está junto al peine" },
      { kind: "speak", de: "Eventuell komme ich morgen später", es: "Posiblemente mañana llegue más tarde" },
    ], "Un malentendido", "Dos compañeros de trabajo confunden palabras", [
      ["m", "Tom", "Ich brauche das Gift für die Besprechung.", "Necesito el veneno para la reunión."],
      ["f", "Eva", "Wie bitte? Du meinst das Geschenk, oder?", "¿Cómo? Querés decir el regalo, ¿no?"],
      ["m", "Tom", "Ach so! Ich dachte, Gift heißt Geschenk, wie auf Englisch.", "¡Ah! Pensé que Gift significa regalo, como en inglés."],
      ["f", "Eva", "Im Deutschen ist Gift ein gefährlicher Stoff. Das Geschenk liegt in der Mappe.", "En alemán Gift es una sustancia peligrosa. El regalo está en la carpeta."],
    ], [
      ch("¿Qué entendió mal Tom?", ["Que Gift es regalo", "Que Mappe es mapa", "Que Hut es casa", "Que Kamm es cama"], "«Gift heißt Geschenk»"),
      ch("¿Dónde está el regalo?", ["En la carpeta", "En el correo", "En el auto", "En la casa"], "«liegt in der Mappe»"),
      tf("Eva piensa que Gift es regalo.", false, "«Du meinst das Geschenk, oder?»"),
    ], ["Las palabras que se parecen al español o al inglés pero cambian de sentido son las que más errores generan. Esta lección junta las más comunes."], []),

    lesson("b1-wahre-freunde", "Parecidos útiles", "Reconocer palabras alemanas parecidas al español o al inglés que sí se entienden, y evitar sus trampas.", "🤝", [
      v("die Pension", "la pensión (alojamiento)", "🏠", "Wir übernachten in einer kleinen Pension.", "Pasamos la noche en una pensión chica.", "En Austria también significa jubilación."),
      v("das Boot", "el barco / bote", "⛵", "Das Boot fährt über den See.", "El bote va por el lago.", "No confundir con «der Bote» (mensajero)."),
      v("die Kabine", "la cabina", "🛗", "Die Kabine ist besetzt.", "La cabina está ocupada."),
      v("die Konserve", "la conserva", "🥫", "Wir essen heute Konserven.", "Hoy comemos conservas."),
      v("der Kragen", "el cuello (de prenda)", "👔", "Der Kragen ist zu eng.", "El cuello es demasiado ajustado.", "El cuello del cuerpo es «der Hals»."),
      v("die Pille", "la píldora", "💊", "Sie nimmt jeden Morgen eine Pille.", "Toma una píldora todas las mañanas."),
      v("der Dom", "la catedral", "⛪", "Der Dom in Köln ist weltberühmt.", "La catedral de Colonia es famosa en todo el mundo.", "En español, «domo» sería otra cosa."),
      v("die Tinte", "la tinta", "🖋️", "Die Tinte ist leer.", "La tinta se acabó."),
      v("die Garderobe", "el guardarropa", "🧥", "Geben Sie Ihre Jacke an der Garderobe ab.", "Deje su campera en el guardarropa."),
    ], [
      cs("Im Urlaub schlafen wir in einer kleinen ___.", "De vacaciones dormimos en una pensión chica.", ["Pension", "Kabine", "Konserve", "Garderobe"], "Pension", "«die Pension» = alojamiento chico."),
      cs("Gib bitte deine Jacke an der ___ ab.", "Dejá tu campera en el guardarropa, por favor.", ["Garderobe", "Tinte", "Pille", "Dom"], "Garderobe", "Es el lugar donde se dejan los abrigos."),
      cs("Der ___ in Köln hat zwei Türme.", "La catedral de Colonia tiene dos torres.", ["Dom", "Kragen", "Boot", "Konserve"], "Dom", "«der Dom» = catedral."),
      cs("Mein Stift ist leer, ich brauche neue ___.", "Mi lapicera está vacía, necesito tinta nueva.", ["Tinte", "Kabine", "Pille", "Konserve"], "Tinte", "«die Tinte» = tinta."),
      { kind: "build", es: "El bote va por el lago", answer: "Das Boot fährt über den See", extra: ["Bote", "fahren", "dem"] },
      { kind: "write", es: "Decí que dejás tu campera en el guardarropa.", references: ["Ich gebe meine Jacke an der Garderobe ab", "Meine Jacke gebe ich an der Garderobe ab"] },
      { kind: "dictation", de: "Die Kabine ist leider besetzt", es: "La cabina lamentablemente está ocupada" },
      { kind: "speak", de: "Wir übernachten in einer kleinen Pension", es: "Pasamos la noche en una pensión chica" },
    ], "En la pensión", "Una pareja llega a una pensión", [
      ["m", "Max", "Guten Abend. Wir haben ein Zimmer in Ihrer Pension reserviert.", "Buenas noches. Reservamos una habitación en su pensión."],
      ["f", "Frau Keller", "Herzlich willkommen. Jacken bitte an der Garderobe.", "Bienvenidos. Las camperas, por favor, en el guardarropa."],
      ["m", "Max", "Danke. Gibt es hier auch einen Dom? Wir möchten ihn morgen ansehen.", "Gracias. ¿Hay acá también una catedral? Queremos verla mañana."],
      ["f", "Frau Keller", "Ja, gleich neben dem Hafen. Dort fährt auch ein Boot zur Insel.", "Sí, justo al lado del puerto. Ahí sale también un bote a la isla."],
    ], [
      ch("¿Qué reservaron?", ["Una habitación en una pensión", "Un auto", "Un bote", "Una cena"], "«ein Zimmer in Ihrer Pension»"),
      ch("¿Adónde les recomienda ir mañana?", ["A la catedral", "Al banco", "A la escuela", "Al aeropuerto"], "«einen Dom»"),
      tf("El bote sale desde el puerto.", true, "«neben dem Hafen … ein Boot»"),
    ], ["Hay palabras que se reconocen enseguida pero que tienen una pequeña trampa. Esta lección te muestra cuáles."], []),
  ], "Sos un compañero alemán curioso. Tuteás al usuario (du). Le preguntás qué palabras le resultaron parecidas al español, le mostrás cuáles son falsos amigos y le pedís que arme una frase con cada una.", "Hallo! Kennst du schon ein paar falsche Freunde im Deutschen? Zum Beispiel 'Gift'. Was glaubst du: Was bedeutet das?", "¡Hola! ¿Conocés ya algunos falsos amigos en alemán? Por ejemplo «Gift». ¿Qué creés que significa?"),
];

const R: Record<string, Lesson> = {
  genus: reading("Un diccionario sin dudas", "Leer una pequeña historia sobre cómo alguien aprende los artículos con reglas.", [], [], "Die Regeln helfen",
    [
      "Lena lernt seit einem Jahr Deutsch. Am Anfang hat sie jeden Artikel einzeln gelernt: der Tisch, die Lampe, das Buch. Das war mühsam. Dann hat ihr Lehrer ihr einige Regeln gezeigt: Wörter auf -ung, -heit und -keit sind immer feminin, Wörter auf -ling und -ismus sind maskulin, und alle Verkleinerungen auf -chen sind neutral.",
      "Seitdem rät sie nicht mehr. Wenn sie ein neues Wort sieht, schaut sie zuerst auf die Endung. Bei der Zeitung, der Freundschaft und der Möglichkeit weiß sie sofort: die. Bei dem Frühling und dem Optimismus: der. Bei dem Häuschen: das. Nur bei wenigen Wörtern muss sie noch nachschlagen, und das stört sie nicht mehr.",
    ],
    [
      "Lena aprende alemán desde hace un año. Al principio aprendía cada artículo por separado: der Tisch, die Lampe, das Buch. Era agotador. Después su profesor le mostró algunas reglas: las palabras en -ung, -heit y -keit son siempre femeninas, las palabras en -ling y -ismus son masculinas, y todos los diminutivos en -chen son neutros.",
      "Desde entonces ya no adivina. Cuando ve una palabra nueva, mira primero la terminación. En Zeitung, Freundschaft y Möglichkeit sabe enseguida: die. En Frühling y Optimismus: der. En Häuschen: das. Solo con pocas palabras todavía tiene que buscar, y ya no le molesta.",
    ],
    [
      { type: "choice", q: "¿Desde cuándo aprende Lena alemán?", options: ["Desde hace un año", "Desde hace una semana", "Desde hace diez años", "Desde ayer"], answer: "Desde hace un año", why: "«seit einem Jahr»" },
      { type: "choice", q: "¿Qué terminaciones son siempre femeninas?", options: ["-ung, -heit, -keit", "-ling, -ismus", "-chen", "-um"], answer: "-ung, -heit, -keit", why: "«auf -ung, -heit und -keit … feminin»" },
      { type: "choice", q: "¿Qué hace Lena ante una palabra nueva?", options: ["Mira la terminación", "Adivina", "Pregunta a todos", "La ignora"], answer: "Mira la terminación", why: "«schaut sie zuerst auf die Endung»" },
      { type: "tf", q: "Los diminutivos en -chen son neutros.", answer: true, why: "«Verkleinerungen auf -chen sind neutral»" },
      { type: "tf", q: "Lena todavía aprende cada artículo uno por uno.", answer: false, why: "«rät sie nicht mehr»" },
      { type: "tf", q: "Con pocas palabras todavía tiene que buscar.", answer: true, why: "«muss sie noch nachschlagen»" },
    ]),
  "falsche-freunde": reading("Un viaje y sus malentendidos", "Leer un viaje en el que tres palabras casi arruinan el día.", [], [], "Ein Missverständnis nach dem anderen",
    [
      "Tom und Sara machen Urlaub in Österreich. Im Hotel sagt Tom zur Kellnerin, er brauche eine Mappe von der Stadt. Sie versteht nicht: Eine Mappe ist für Papiere und keine Landkarte. Sara lacht und erklärt, dass er die Karte meint.",
      "Später kaufen sie im Laden einen Hut und eine Konserve. Tom will ein Geschenk für seine Mutter und sagt „Gift“. Die Verkäuferin schaut ihn erschrocken an. Zum Glück erklärt Sara noch einmal, dass „Gift“ im Deutschen ein gefährlicher Stoff ist und dass man „Geschenk“ sagt, wenn man etwas schenkt. Am Abend lachen alle drei zusammen.",
    ],
    [
      "Tom y Sara están de vacaciones en Austria. En el hotel Tom le dice a la camarera que necesita una Mappe de la ciudad. Ella no entiende: una Mappe es una carpeta para papeles, no un mapa. Sara se ríe y explica que él se refiere a la Karte.",
      "Más tarde compran en una tienda un sombrero y una conserva. Tom quiere un regalo para su madre y dice «Gift». La vendedora lo mira asustada. Por suerte Sara explica de nuevo que «Gift» en alemán significa veneno y que «Geschenk» es la palabra para regalo. A la noche los tres se ríen juntos.",
    ],
    [
      { type: "choice", q: "¿Adónde viajan Tom y Sara?", options: ["A Austria", "A España", "A Suiza", "A Italia"], answer: "A Austria", why: "«Urlaub in Österreich»" },
      { type: "choice", q: "¿Qué quiso decir Tom con «Mappe»?", options: ["Mapa", "Carpeta", "Tarjeta", "Mapamundi"], answer: "Mapa", why: "«er die Karte meint»" },
      { type: "choice", q: "¿Qué quería comprar para su madre?", options: ["Un regalo", "Un veneno", "Un sombrero", "Una conserva"], answer: "Un regalo", why: "«ein Geschenk für seine Mutter»" },
      { type: "tf", q: "Gift significa regalo en alemán.", answer: false, why: "«Gift» es veneno: «ein gefährlicher Stoff»" },
      { type: "tf", q: "La vendedora se asusta.", answer: true, why: "«schaut ihn erschrocken an»" },
      { type: "tf", q: "Al final todos se ríen.", answer: true, why: "«lachen alle drei zusammen»" },
    ]),
};

const P: Record<string, Lesson> = {
  genus: practice("el género", "Repasar las pistas de género y plural con frases nuevas.", [
    pcz("___ Wohnung ist im vierten Stock.", "El departamento está en el cuarto piso.", ["Die", "Der", "Das", "Den"], "Die", "-ung: die."),
    pcz("Wir treffen uns ___ Mai.", "Nos encontramos en mayo.", ["im", "in der", "am", "ins"], "im", "Meses: siempre der; «in dem Mai» = «im Mai»."),
    pcz("___ Optimismus tut gut.", "El optimismo hace bien.", ["Der", "Die", "Das", "Den"], "Der", "-ismus: der."),
    qz("¿Qué artículo lleva «Gesundheit»?", ["die", "der", "das", "den"], "die", "-heit: siempre die."),
    { kind: "build", es: "La casita está en la montaña", answer: "Das Häuschen steht in den Bergen", extra: ["Der", "stehen", "Haus"] },
    { kind: "write", es: "Decí que el diario llega todos los días.", references: ["Die Zeitung kommt jeden Tag", "Die Zeitung kommt täglich"] },
    { kind: "dictation", de: "Die Kinder sehen die Autos", es: "Los chicos ven los autos" },
    { kind: "speak", de: "Die Freundschaft ist mir wichtig", es: "La amistad es importante para mí" },
  ], "Un repaso de géneros", "Dos compañeros repasan para un examen", [
    ["f", "Lisa", "Welcher Artikel passt zu Zeitung?", "¿Qué artículo va con Zeitung?"],
    ["m", "Jan", "Die. Wörter auf -ung sind feminin.", "Die. Las palabras en -ung son femeninas."],
    ["f", "Lisa", "Und zu Häuschen? Und zu Optimismus?", "¿Y con Häuschen? ¿Y con Optimismus?"],
    ["m", "Jan", "Das und der. -chen ist neutral und -ismus ist maskulin.", "Das y der. -chen es neutro y -ismus es masculino."],
    ["f", "Lisa", "Super. Das war leicht!", "Genial. ¡Fue fácil!"],
  ], [
    ch("¿Qué artículo va con Zeitung?", ["die", "der", "das", "den"], "«Die»"),
    ch("¿Qué terminación es neutra?", ["-chen", "-ismus", "-ung", "-heit"], "«-chen ist neutral»"),
    tf("Lisa dice que fue difícil.", false, "«Das war leicht!»"),
  ]),
  "falsche-freunde": practice("falsos amigos", "Repasar los falsos amigos con frases nuevas.", [
    pcz("Auf dem Tisch liegt eine ___ mit Papieren.", "Sobre la mesa hay una carpeta con papeles.", ["Mappe", "Gift", "Hut", "Kamm"], "Mappe", "«die Mappe» = carpeta."),
    pcz("Der ___ trägt Briefe und Pakete.", "El mensajero lleva cartas y paquetes.", ["Bote", "Boot", "Hut", "Mist"], "Bote", "«der Bote» = mensajero."),
    pcz("Am Hafen liegt ein großes ___.", "En el puerto hay un barco grande.", ["Boot", "Bote", "Gift", "Kamm"], "Boot", "«das Boot» = barco."),
    qz("¿Qué significa «Gift»?", ["veneno", "regalo", "cartera", "joya"], "veneno", "«das Gift» = veneno."),
    { kind: "build", es: "Posiblemente voy a llegar tarde", answer: "Eventuell komme ich später", extra: ["kommt", "früher", "Gift"] },
    { kind: "write", es: "Decí que usás un sombrero en verano.", references: ["Im Sommer trage ich einen Hut", "Ich trage im Sommer einen Hut"] },
    { kind: "dictation", de: "Die Firma ist in Konkurs gegangen", es: "La empresa quebró" },
    { kind: "speak", de: "Ich brauche einen Kamm", es: "Necesito un peine" },
  ], "Compras en un viaje", "Dos amigos compran recuerdos", [
    ["f", "Hanna", "Schau, dieser Hut ist schön. Und der Schmuck auch!", "Mirá, este sombrero es lindo. ¡Y las joyas también!"],
    ["m", "Ali", "Ich suche ein Geschenk für meine Mutter. Nicht Gift, bitte!", "Busco un regalo para mi mamá. ¡No Gift, por favor!"],
    ["f", "Hanna", "Gift ist ein gefährlicher Stoff. Du meinst Geschenk.", "Gift es una sustancia peligrosa. Querés decir Geschenk."],
    ["m", "Ali", "Genau. Eventuell nehme ich den Hut.", "Exacto. Posiblemente me quede con el sombrero."],
  ], [
    ch("¿Qué busca Ali?", ["Un regalo para su madre", "Un sombrero para sí", "Un veneno", "Una carpeta"], "«ein Geschenk für meine Mutter»"),
    ch("¿Qué significa Gift?", ["Veneno", "Regalo", "Sombrero", "Bote"], "«Gift ist ein gefährlicher Stoff»"),
    tf("Ali está seguro de comprar el sombrero.", false, "«Eventuell»"),
  ]),
};

const L: Record<string, Lesson> = {
  genus: listening("una conversación sobre artículos", "Seguir una conversación larga sobre cómo recordar el género.", "Trucos para los artículos", "Dos estudiantes comparan sus trucos", [
    ["f", "Ida", "Ich verwechsle immer noch die Artikel. Hast du einen Trick?", "Todavía confundo los artículos. ¿Tenés algún truco?"],
    ["m", "Noel", "Ja. Ich schaue immer auf die Endung. Die Endung verrät den Artikel.", "Sí. Siempre miro la terminación. La terminación delata el artículo."],
    ["f", "Ida", "Zum Beispiel?", "¿Por ejemplo?"],
    ["m", "Noel", "Alle Wörter auf -ung und -heit sind feminin. Also die Zeitung, die Gesundheit.", "Todas las palabras en -ung y -heit son femeninas. O sea die Zeitung, die Gesundheit."],
    ["f", "Ida", "Und bei Frühling oder Optimismus?", "¿Y con Frühling u Optimismus?"],
    ["m", "Noel", "Da hilft -ling und -ismus: das sind alle maskulin.", "Ahí ayudan -ling y -ismus: todas esas son masculinas."],
    ["f", "Ida", "Und neutrale Wörter? Gibt es dafür auch Endungen?", "¿Y las palabras neutras? ¿Hay también terminaciones para eso?"],
    ["m", "Noel", "Ja: -chen, -lein, -ment, -um. Zum Beispiel das Häuschen, das Dokument, das Museum.", "Sí: -chen, -lein, -ment, -um. Por ejemplo das Häuschen, das Dokument, das Museum."],
    ["f", "Ida", "Und beim Plural? Das ist doch auch schwierig.", "¿Y en el plural? Eso también es difícil."],
    ["m", "Noel", "Feminine Wörter nehmen meistens -n oder -en: die Frau, die Frauen.", "Las palabras femeninas toman casi siempre -n o -en: die Frau, die Frauen."],
    ["f", "Ida", "Und Wörter aus anderen Sprachen? Das Auto?", "¿Y las palabras de otros idiomas? ¿Das Auto?"],
    ["m", "Noel", "Die bekommen meist ein -s. Also die Autos, die Cafés.", "Esas suelen recibir una s final. Por ejemplo los autos y los cafés."],
  ], [
    ch("¿Qué mira Noel para saber el artículo?", ["La terminación", "El tamaño", "El color", "El tema"], "«Ich schaue immer auf die Endung»"),
    ch("¿Qué artículo llevan las palabras en -ung?", ["die", "der", "das", "den"], "«-ung … feminin»"),
    ch("¿Qué terminación es masculina?", ["-ling", "-chen", "-ung", "-heit"], "«-ling und -ismus … maskulin»"),
    ch("¿Cómo forman el plural casi todos los femeninos?", ["Con -n o -en", "Con -s", "Con -er", "Sin cambio"], "«-n oder -en»"),
    tf("Las palabras de otros idiomas suelen llevar -s en plural.", true, "«meist ein -s»"),
    tf("Noel no usa ningún truco.", false, "«Ja. Ich schaue immer auf die Endung»"),
  ]),
  "falsche-freunde": listening("malentendidos entre idiomas", "Seguir una conversación larga sobre palabras que engañan.", "Palabras traicioneras", "Dos amigos comparan falsos amigos", [
    ["m", "Leo", "Weißt du, was mir gestern passiert ist? Ich habe zu meiner Chefin gesagt, die Firma sei im Konkurs.", "¿Sabés lo que me pasó ayer? Le dije a mi jefa que la empresa estaba en Konkurs."],
    ["f", "Maya", "Und? Ist sie wirklich pleite?", "¿Y? ¿Realmente está en quiebra?"],
    ["m", "Leo", "Nein! Ich wollte sagen, dass sie an einem Wettbewerb teilnimmt. Das Wort heißt Wettbewerb, nicht Konkurs.", "¡No! Quería decir que participa en un concurso. La palabra es Wettbewerb, no Konkurs."],
    ["f", "Maya", "Das ist typisch. Mir ist das mit Gift passiert.", "Jaja, qué típico. A mí me pasó con Gift."],
    ["m", "Leo", "Mit Gift? Wie denn?", "¿Con Gift? ¿Cómo?"],
    ["f", "Maya", "Ich habe meiner Tante ein Gift zum Geburtstag versprochen. Sie hat mich sehr komisch angeschaut.", "Le prometí a mi tía un Gift para su cumpleaños. Me miró muy raro."],
    ["m", "Leo", "Zum Glück wusste sie, dass du Ausländerin bist.", "Menos mal que sabía que sos extranjera."],
    ["f", "Maya", "Ja. Aber ich habe seitdem eine Liste in meiner Mappe: Mappe, Boot, Bote, Hut, Gift.", "Sí. Pero desde entonces tengo una lista en mi carpeta: Mappe, Boot, Bote, Hut, Gift."],
    ["m", "Leo", "Gute Idee. Ich schreibe auch eine. Eventuell lerne ich so schneller.", "Buena idea. Yo también escribo una. Posiblemente aprenda así más rápido."],
    ["f", "Maya", "Und wenn du unsicher bist, frag einfach nach.", "Y si no estás seguro, preguntá nomás."],
    ["m", "Leo", "Mache ich. Fehler gehören dazu.", "Lo hago. Los errores forman parte."],
    ["f", "Maya", "Genau. Und über manche kann man sogar lachen.", "Exacto. Y de algunos hasta se puede reír."],
  ], [
    ch("¿Qué quiso decir Leo con Konkurs?", ["Que participa en un concurso", "Que está en quiebra", "Que está de vacaciones", "Que cerró"], "«an einem Wettbewerb teilnimmt»"),
    ch("¿Qué palabra confundió Maya?", ["Gift", "Hut", "Mappe", "Boot"], "«mit Gift passiert»"),
    ch("¿Qué tiene Maya en su carpeta?", ["Una lista de falsos amigos", "Un mapa", "Un regalo", "Una foto"], "«eine Liste in meiner Mappe»"),
    ch("¿Qué hará Leo?", ["Escribir su propia lista", "Dejar de estudiar", "Cambiar de trabajo", "Viajar"], "«Ich schreibe auch eine»"),
    tf("La empresa de Leo estaba realmente en quiebra.", false, "«Nein!»"),
    tf("Maya recomienda preguntar cuando hay duda.", true, "«frag einfach nach»"),
  ]),
};

const T: Record<string, Lesson> = {
  genus: thema("más palabras con pista", "🔍", "Sumar sustantivos abstractos con terminaciones de género claras.", ["Estas palabras abstractas siguen las mismas pistas: su terminación te dice el artículo. Son muy útiles en textos formales."], ["Más palabras con terminaciones claras."], [
    w("der Kapitalismus", "el capitalismo", "💼", "Der Kapitalismus ist ein Wirtschaftssystem.", "El capitalismo es un sistema económico."),
    w("der Sozialismus", "el socialismo", "🚩", "Der Sozialismus war lange ein Streitthema.", "El socialismo fue mucho tiempo un tema de disputa."),
    w("der Organismus", "el organismo", "🧬", "Der Organismus braucht Wasser.", "El organismo necesita agua."),
    w("die Nation", "la nación", "🏳️", "Jede Nation hat ihre eigene Geschichte.", "Cada nación tiene su propia historia."),
    w("die Kommunikation", "la comunicación", "💬", "Gute Kommunikation hilft im Team.", "Una buena comunicación ayuda en el equipo."),
    w("die Zivilisation", "la civilización", "🏛️", "Die Zivilisation entstand am Fluss.", "La civilización surgió junto al río."),
    w("die Kreativität", "la creatividad", "🎨", "Kreativität braucht Freiheit.", "La creatividad necesita libertad."),
    w("die Harmonie", "la armonía", "☯️", "In der Gruppe herrscht Harmonie.", "En el grupo reina la armonía."),
  ], [
    art("___ Kapitalismus hat Vor- und Nachteile.", "El capitalismo tiene ventajas y desventajas.", "Der", "-ismus: der."),
    art("___ Kommunikation ist im Beruf wichtig.", "La comunicación es importante en el trabajo.", "Die", "-ion: die."),
    art("___ Kreativität hilft bei der Arbeit.", "La creatividad ayuda en el trabajo.", "Die", "-tät: die."),
    { kind: "build", es: "La civilización surgió junto al río", answer: "Die Zivilisation entstand am Fluss", extra: ["Der", "entstehen", "Nation"] },
    { kind: "write", es: "Decí que la buena comunicación es importante.", references: ["Gute Kommunikation ist wichtig", "Die gute Kommunikation ist wichtig"] },
  ], "En clase de historia", "Dos estudiantes repasan vocabulario", [
    ["f", "Rosa", "Wie lautet der Artikel zu Kapitalismus?", "¿Cuál es el artículo de Kapitalismus?"],
    ["m", "Jonas", "Der. Wörter auf -ismus sind maskulin. Und Nation?", "Der. Las palabras en -ismus son masculinas. ¿Y Nation?"],
    ["f", "Rosa", "Die. Wörter auf -ion sind feminin.", "Die. Las palabras en -ion son femeninas."],
  ], [
    ch("¿Qué artículo lleva Kapitalismus?", ["der", "die", "das", "den"], "«Der»"),
    tf("-ion es una terminación masculina.", false, "«-ion sind feminin»"),
    ch("¿Qué artículo lleva Nation?", ["die", "der", "das", "den"], "«Die»"),
  ]),
  "falsche-freunde": thema("más trampas y parecidos", "🔎", "Sumar más palabras que engañan o que se reconocen.", ["Palabras que se parecen a otras ya conocidas y que conviene separar: la rodilla y la rueda, el barco y el bote."], ["Más trampas y parecidos."], [
    w("der Kasten", "la caja", "📦", "Der Kasten steht im Keller.", "La caja está en el sótano.", "No es «casto»."),
    w("die Bücherei", "la biblioteca (pública)", "📚", "In der Bücherei kann man Bücher ausleihen.", "En la biblioteca pública se pueden pedir libros prestados.", "No es una librería: librería es «die Buchhandlung»."),
    w("die Metzgerei", "la carnicería", "🥩", "In der Metzgerei kaufe ich Wurst.", "En la carnicería compro fiambre.", "No es una metalurgia."),
    w("die Chemie", "la química", "⚗️", "Chemie ist ein schweres Fach.", "La química es una materia difícil."),
    w("die Biologie", "la biología", "🧫", "In Biologie lernen wir über Pflanzen.", "En biología aprendemos sobre plantas."),
    w("die Elektronik", "la electrónica", "🔌", "Die Elektronik im Auto ist kompliziert.", "La electrónica del auto es complicada."),
    w("die Gymnastik", "la gimnasia", "🤸", "Jeden Morgen mache ich Gymnastik.", "Todas las mañanas hago gimnasia."),
    w("die Religion", "la religión", "🕊️", "Religion ist ein Schulfach.", "La religión es una materia escolar."),
  ], [
    cs("In der ___ kaufe ich Wurst und Fleisch.", "En la carnicería compro fiambre y carne.", ["Metzgerei", "Bücherei", "Elektronik", "Chemie"], "Metzgerei", "«die Metzgerei» = carnicería."),
    cs("Ich leihe mir Bücher in der ___ aus.", "Pido libros prestados en la biblioteca pública.", ["Bücherei", "Metzgerei", "Gymnastik", "Religion"], "Bücherei", "«die Bücherei» = biblioteca."),
    cs("Jeden Morgen mache ich zehn Minuten ___.", "Todas las mañanas hago diez minutos de gimnasia.", ["Gymnastik", "Chemie", "Biologie", "Elektronik"], "Gymnastik", "«die Gymnastik» = gimnasia."),
    { kind: "build", es: "La caja está en el sótano", answer: "Der Kasten steht im Keller", extra: ["Die", "stehen", "Mappe"] },
    { kind: "write", es: "Decí que la química es una materia difícil.", references: ["Chemie ist ein schweres Fach", "Chemie ist ein schwieriges Fach"] },
  ], "En la escuela", "Dos estudiantes hablan de materias", [
    ["f", "Lilly", "Hast du heute Chemie oder Biologie?", "¿Hoy tenés química o biología?"],
    ["m", "Max", "Biologie. Danach Gymnastik in der Halle.", "Biología. Después gimnasia en el gimnasio."],
    ["f", "Lilly", "Dann gehe ich vorher noch in die Bücherei.", "Entonces antes voy a la biblioteca."],
  ], [
    ch("¿Qué tiene Max hoy?", ["Biología y gimnasia", "Química y religión", "Electrónica", "Historia"], "«Biologie … Gymnastik»"),
    tf("Lilly va a la carnicería.", false, "«in die Bücherei»"),
    ch("¿Dónde es la gimnasia?", ["En el gimnasio", "En el aula", "En la biblioteca", "En el patio"], "«in der Halle»"),
  ]),
};

const F = {
  genus: { prompt: "Escribí frases con seis sustantivos de distinto género (der, die, das) y explicá en cada una cuál pista de terminación te indicó el artículo.", focus: ["-ung / -heit / -keit / -schaft (die)", "-ling / -ismus (der)", "-chen / -lein / -ment / -um (das)"], minSentences: 6 },
  "falsche-freunde": { prompt: "Contá una situación (real o inventada) donde confundiste una palabra alemana por parecerse al español o al inglés, y aclarás qué significa realmente.", focus: ["Gift, Konkurs, Mappe o Boot", "Bote, Kamm, Hut o Schmuck", "eventuell, Pension o Dom"], minSentences: 4 },
};

export const PACK_LEBEN_3: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
