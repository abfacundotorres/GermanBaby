// C1: contar con suspenso, énfasis en la oración, manías, bajar un cambio.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("erzaehlkunst-c1", "Contar una buena historia", "🏕️", "C1", "Crear suspenso, exagerar con gracia y rematar.", [
    lesson("c1-ez-spannung", "Golpearon desde adentro", "Construir suspenso y cerrar con un remate.", "🔦", [
      v("Und plötzlich war es totenstill.", "Y de pronto hubo un silencio de muerte.", "🌑", "Und plötzlich war es totenstill. Nur mein Magen erzählte weiter.", "Y de pronto hubo un silencio de muerte. Solo mi panza siguió contando."),
      v("Ich traute meinen Augen nicht.", "No podía creer lo que veía.", "👀", "Ich traute meinen Augen nicht. Der Hund trug meine Krawatte.", "No podía creer lo que veía. El perro llevaba mi corbata.", "«trauen» + dativo: confiar en."),
      v("Kaum hatte ich die Tür geschlossen, da klopfte es.", "Apenas había cerrado la puerta, golpearon.", "🚪", "Kaum hatte ich die Tür geschlossen, da klopfte es. Von innen.", "Apenas había cerrado la puerta, golpearon. Desde adentro.", "«kaum» primero → el verbo va segundo; la consecuencia sigue con «da»."),
      v("Lange Rede, kurzer Sinn: Wir haben verloren.", "En resumidas cuentas: perdimos.", "✂️", "Lange Rede, kurzer Sinn: Wir haben verloren. Die lange Rede dauerte zwei Bier.", "En resumidas cuentas: perdimos. El discurso largo duró dos cervezas."),
      v("Du trägst aber dick auf!", "¡Qué exagerado que sos!", "🖌️", "Du trägst aber dick auf! Letzte Woche war der Fisch noch kleiner.", "¡Qué exagerado que sos! La semana pasada, el pescado era más chico.", "«dick auftragen» = cargar las tintas."),
      v("Und wenn sie nicht gestorben sind, dann leben sie noch heute.", "Y colorín colorado, este cuento se ha acabado.", "📕", "Und wenn sie nicht gestorben sind, dann leben sie noch heute. Vermutlich mit Hausratversicherung.", "Y colorín colorado, este cuento se ha acabado. Seguramente con seguro de hogar.", "Final fijo de los cuentos: «y si no murieron, todavía viven»."),
    ], [
      cz("Ich traute meinen ___ nicht.", "No podía creer lo que veía.", ["Augen", "Auge", "Ohr", "Angst"], "Augen", "«trauen» + dativo plural."),
      cz("Kaum ___ ich die Tür geschlossen, da klopfte es.", "Apenas había cerrado la puerta, golpearon.", ["hatte", "war", "habe", "hätte"], "hatte", "Plusquamperfekt: «schließen» con «haben»."),
      cz("Lange Rede, kurzer ___: Wir haben verloren.", "En resumidas cuentas: perdimos.", ["Sinn", "Satz", "Sommer", "Sieg"], "Sinn", "Expresión fija."),
      cz("Du trägst aber ___ auf!", "¡Qué exagerado que sos!", ["dick", "dünn", "groß", "schwer"], "dick", "«dick auftragen» = exagerar."),
      { kind: "build", es: "Y de pronto hubo un silencio de muerte", answer: "Und plötzlich war es totenstill", extra: ["totes", "wurde", "einmal"] },
      { kind: "write", es: "Decí que no podías creer lo que veías.", references: ["Ich traute meinen Augen nicht", "Meinen Augen traute ich nicht"] },
      { kind: "dictation", de: "Kaum hatte ich die Tür geschlossen, da klopfte es", es: "Apenas había cerrado la puerta, golpearon" },
      { kind: "speak", de: "Lange Rede, kurzer Sinn: Wir haben verloren", es: "En resumidas cuentas: perdimos" },
    ], "El oso", "Un tío cuenta una aventura a su sobrina", [
      ["m", "Karl", "Und plötzlich war es totenstill. Vor mir stand ein Bär, drei Meter groß!", "Y de pronto hubo un silencio de muerte. ¡Delante de mí había un oso de tres metros!"],
      ["f", "Lea", "Letztes Jahr waren es zwei Meter.", "El año pasado eran dos metros."],
      ["m", "Karl", "Bären wachsen.", "Los osos crecen."],
      ["f", "Lea", "Du trägst aber dick auf! Und was hast du gemacht?", "¡Qué exagerado que sos! ¿Y qué hiciste?"],
      ["m", "Karl", "Ich sah ihm tief in die Augen und bezahlte den Eintritt.", "Lo miré fijo a los ojos y pagué la entrada."],
    ], [
      ch("¿Dónde estaba el oso en realidad?", ["En el zoológico", "En el bosque", "En un sueño", "En una película"], "«bezahlte den Eintritt»"),
      ch("¿Qué cambia cada año en la historia?", ["El tamaño del oso", "El lugar", "El final", "El animal"], "«Letztes Jahr waren es zwei Meter»"),
      tf("Es la primera vez que Lea oye la historia.", false, "«Letztes Jahr waren es zwei Meter»"),
    ], ["El relato alemán usa el Präteritum como base («es war», «ich ging») y el Plusquamperfekt para lo anterior: «Kaum hatte ich die Tür geschlossen, da klopfte es». Para crear tensión, frases cortas; para describir, largas.", "Al contar algo en voz alta, muchos pasan al presente en el momento clave: «Ich komme also rein, und da steht dieser Bär!»."], []),
  ], "Estás con el usuario alrededor de un fogón en la Selva Negra. Tuteás (du). Empezás una historia de misterio y le pedís que la siga por turnos. Agregás giros, preguntás detalles y protestás si se saltea lo emocionante.", "Es war stockdunkel, und irgendwo knackte ein Ast. Jetzt du: Was passierte dann?", "Estaba oscurísimo y en algún lado crujió una rama. Ahora vos: ¿qué pasó después?"),

  unit("betonung-c1", "Lo importante, primero", "🔦", "C1", "Mover las piezas de la oración para destacar lo que importa.", [
    lesson("c1-bt-vorfeld", "Queso sí", "Elegir qué va primero y qué se niega.", "🎬", [
      v("Recht hat er ja.", "Razón tiene, la verdad.", "⚖️", "Recht hat er ja. Nur glauben will ihm niemand.", "Razón tiene, la verdad. Solo que nadie le quiere creer.", "«Recht haben»: «Recht» pasa al principio y queda destacado."),
      v("Gelesen habe ich es, verstanden nicht.", "Leerlo, lo leí; entenderlo, no.", "📚", "Gelesen habe ich es, verstanden nicht. Unterschrieben leider auch.", "Leerlo, lo leí; entenderlo, no. Firmarlo, por desgracia, también.", "El participio en primer lugar marca el contraste."),
      v("Den Kuchen habe nicht ich gegessen.", "La torta no me la comí yo.", "🍰", "Den Kuchen habe nicht ich gegessen. Die Krümel sind Zufall.", "La torta no me la comí yo. Las migas son casualidad.", "«nicht» va delante de lo que se niega: «nicht ich» = fue otro."),
      v("Was mich stört, ist der Ton.", "Lo que me molesta es el tono.", "🎺", "Was mich stört, ist der Ton. Und dass er aus einer Trompete kommt.", "Lo que me molesta es el tono. Y que salga de una trompeta.", "«Was …, ist …»: anuncia lo importante y lo deja para el final."),
      v("Ausgerechnet heute muss es regnen!", "¡Justo hoy tiene que llover!", "🌧️", "Ausgerechnet heute muss es regnen! Ich heirate im Garten.", "¡Justo hoy tiene que llover! Me caso en el jardín.", "«ausgerechnet» = justo (para peor)."),
      v("Schön ist es nicht, aber es hält.", "Lindo no es, pero aguanta.", "🩹", "Schön ist es nicht, aber es hält. Das gilt für den Stuhl und für Onkel Karl.", "Lindo no es, pero aguanta. Vale para la silla y para el tío Karl."),
    ], [
      cz("Recht ___ er ja.", "Razón tiene, la verdad.", ["hat", "ist", "habe", "macht"], "hat", "«recht haben» = tener razón."),
      cz("___ Kuchen habe nicht ich gegessen.", "La torta no me la comí yo.", ["Den", "Der", "Dem", "Das"], "Den", "Sigue siendo acusativo aunque vaya primero."),
      cz("___ mich stört, ist der Ton.", "Lo que me molesta es el tono.", ["Was", "Das", "Wer", "Dass"], "Was", "«Was …, ist …» = lo que… es…."),
      cz("___ heute muss es regnen!", "¡Justo hoy tiene que llover!", ["Ausgerechnet", "Ausgezeichnet", "Ausverkauft", "Außerdem"], "Ausgerechnet", "= Justo hoy."),
      { kind: "build", es: "Leerlo, lo leí; entenderlo, no", answer: "Gelesen habe ich es, verstanden nicht", extra: ["gelernt", "las", "niemals"] },
      { kind: "write", es: "Decí que razón tiene, la verdad.", references: ["Recht hat er ja", "Recht hat er ja schon"] },
      { kind: "dictation", de: "Schön ist es nicht, aber es hält", es: "Lindo no es, pero aguanta" },
      { kind: "speak", de: "Ausgerechnet heute muss es regnen", es: "¡Justo hoy tiene que llover!" },
    ], "El ensayo", "Una directora y un actor con una sola frase", [
      ["f", "Frau Aydin", "Ihr Satz lautet: «Ich habe den König nicht getötet.» Bitte.", "Su frase es: «Yo no maté al rey». Por favor."],
      ["m", "Ben", "Den König habe nicht ich getötet!", "¡Al rey no lo maté yo!"],
      ["f", "Frau Aydin", "Vorsicht. So klingt es, als wüssten Sie, wer es war.", "Cuidado. Así suena como si supiera quién fue."],
      ["m", "Ben", "Getötet habe ich den König nicht!", "¡Matar, no lo maté!"],
      ["f", "Frau Aydin", "Und jetzt fragt sich das Publikum, was Sie sonst mit ihm gemacht haben.", "Y ahora el público se pregunta qué otra cosa le hizo."],
      ["m", "Ben", "Ausgerechnet ich muss diese Rolle spielen!", "¡Justo a mí me toca este papel!"],
    ], [
      ch("¿Qué sugiere «nicht ich»?", ["Que fue otra persona", "Que el rey vive", "Que él fue culpable", "Que no hay rey"], "«als wüssten Sie, wer es war»"),
      ch("¿Qué sugiere poner «Getötet» primero?", ["Que le hizo otra cosa", "Que está arrepentido", "Que miente", "Que lo mató dos veces"], "«was Sie sonst mit ihm gemacht haben»"),
      tf("Ben está encantado con el papel.", false, "«Ausgerechnet ich muss diese Rolle spielen!»"),
    ], ["En alemán, el primer lugar de la oración es un escenario: lo que ponés ahí se destaca. El verbo sigue siempre segundo, y los casos no cambian: «Den Hund mag ich» (al perro sí que lo quiero), aunque «den Hund» vaya primero.", "El otro lugar fuerte es el final. «Was mich stört, ist der Ton» guarda lo importante para lo último. Y «nicht» se pone justo delante de lo que se niega: «Nicht ich habe angerufen, sondern meine Schwester»."], [{ title: "Cuatro maneras de destacar", body: ["1) Poner la palabra al principio. 2) Poner el participio o el infinitivo al principio, para contrastar. 3) «Was …, ist …». 4) «nicht» delante de la parte negada, con «sondern» para corregir."], examples: [{ de: "Diesen Film habe ich dreimal gesehen.", es: "Esta película la vi tres veces." }, { de: "Kochen kann er, aufräumen nicht.", es: "Cocinar, sabe; ordenar, no." }, { de: "Was mir fehlt, ist Zeit.", es: "Lo que me falta es tiempo." }, { de: "Nicht am Montag, sondern am Dienstag fährt der Zug.", es: "El tren no sale el lunes, sino el martes." }] }]),
  ], "Sos un/a director/a de teatro alemán/a. Tuteás (du). Le das al usuario una frase simple («Ich habe das nicht gesagt») y le pedís que la diga destacando otra parte cada vez, poniéndola al principio. Exagerás las indicaciones y celebrás los aciertos.", "Noch einmal, mit Gefühl! Nicht «Ich mag Käse», sondern: «Käse mag ich!» Und jetzt du!", "¡Otra vez, con sentimiento! No «Me gusta el queso», sino: «¡El queso sí que me gusta!». ¡Ahora vos!"),

  unit("marotten-c1", "Manías", "🧦", "C1", "Hablar de rarezas propias y ajenas con cariño.", [
    lesson("c1-mr-tick", "La taza azul", "Confesar manías y tolerar las ajenas.", "☕", [
      v("Das ist so eine Marotte von mir.", "Es una manía mía.", "🧂", "Das ist so eine Marotte von mir. Ich begrüße jeden Morgen den Toaster.", "Es una manía mía. Todas las mañanas saludo a la tostadora."),
      v("Jedem Tierchen sein Pläsierchen.", "A cada loco con su tema.", "🐛", "Jedem Tierchen sein Pläsierchen. Seines sind Briefmarken mit Kühen.", "A cada loco con su tema. El suyo son las estampillas con vacas.", "Refrán simpático: «a cada bichito, su gustito»."),
      v("Das bringt mich auf die Palme.", "Eso me saca de quicio.", "🌴", "Das bringt mich auf die Palme. Die Aussicht ist übrigens herrlich.", "Eso me saca de quicio. La vista, por cierto, es hermosa.", "Literal: «me sube a la palmera»."),
      v("Ich kann es einfach nicht lassen.", "No puedo dejar de hacerlo.", "🔁", "Ich kann es einfach nicht lassen. Schon wieder habe ich die Bücher nach Farben sortiert.", "No puedo dejar de hacerlo. Otra vez ordené los libros por color."),
      v("Er nimmt es peinlich genau.", "Es de una minuciosidad extrema.", "📐", "Er nimmt es peinlich genau. Sein Rasen hat eine Mittellinie.", "Es de una minuciosidad extrema. Su césped tiene una línea central.", "«peinlich» acá no es «vergonzoso», sino «extremadamente»."),
      v("Daran habe ich mich längst gewöhnt.", "A eso ya me acostumbré hace rato.", "🧘", "Daran habe ich mich längst gewöhnt. Nur der Papagei beschwert sich noch.", "A eso ya me acostumbré hace rato. Solo el loro sigue quejándose.", "«sich gewöhnen an» → «daran»."),
    ], [
      cz("Das bringt mich auf die ___.", "Eso me saca de quicio.", ["Palme", "Bühne", "Straße", "Insel"], "Palme", "Expresión fija."),
      cz("___ habe ich mich längst gewöhnt.", "A eso ya me acostumbré hace rato.", ["Daran", "Darauf", "Damit", "Darum"], "Daran", "«sich gewöhnen an» → «daran»."),
      cz("Er nimmt es peinlich ___.", "Es de una minuciosidad extrema.", ["genau", "genauer", "ganz", "sauber"], "genau", "«es genau nehmen» = ser minucioso."),
      cz("Ich kann es einfach nicht ___.", "No puedo dejar de hacerlo.", ["lassen", "lasse", "gelassen", "lässt"], "lassen", "Modal + infinitivo."),
      { kind: "build", es: "A eso ya me acostumbré hace rato", answer: "Daran habe ich mich längst gewöhnt", extra: ["gewohnt", "Darauf", "mir"] },
      { kind: "write", es: "Decí que es una manía tuya.", references: ["Das ist so eine Marotte von mir", "Das ist eine Marotte von mir"] },
      { kind: "dictation", de: "Ich kann es einfach nicht lassen", es: "No puedo dejar de hacerlo" },
      { kind: "speak", de: "Das bringt mich auf die Palme", es: "Eso me saca de quicio" },
    ], "Las especias", "Dos compañeros de piso en la cocina", [
      ["f", "Mia", "Ole, warum steht der Zimt neben dem Klavier?", "Ole, ¿por qué está la canela al lado del piano?"],
      ["m", "Ole", "Das ist so eine Marotte von mir. Ich sortiere nach Klang.", "Es una manía mía. Ordeno por sonido."],
      ["f", "Mia", "Und der Pfeffer?", "¿Y la pimienta?"],
      ["m", "Ole", "Der ist zu laut. Der wohnt im Bad.", "Es demasiado ruidosa. Vive en el baño."],
      ["f", "Mia", "Jedem Tierchen sein Pläsierchen. Aber meine Zahnbürste riecht nach Curry.", "A cada loco con su tema. Pero mi cepillo de dientes huele a curry."],
    ], [
      ch("¿Con qué criterio ordena Ole las especias?", ["Por su sonido", "Por color", "Por precio", "Por letra"], "«Ich sortiere nach Klang»"),
      ch("¿Qué consecuencia sufre Mia?", ["Su cepillo huele a curry", "No encuentra la sal", "Se le rompió el piano", "No puede cocinar"], "«meine Zahnbürste riecht nach Curry»"),
      tf("La pimienta está al lado del piano.", false, "«Der wohnt im Bad»"),
    ], ["«Marotte», «Tick» y «Macke» nombran una manía. «Marotte» suena cariñoso; «Tick» es neutro y coloquial; «Er hat eine Macke» puede ofender.", "Ojo con «peinlich»: como adjetivo es «vergonzoso, incómodo» («Das ist mir peinlich»), pero delante de «genau» o «sauber» significa «extremadamente»."], []),
  ], "Sos el/la nuevo/a compañero/a de piso alemán/a del usuario y estás lleno/a de manías (ordenás las especias por color, no soportás que alguien toque tu taza). Tuteás (du). Las explicás como si fueran lo más normal y le preguntás por las suyas.", "Schön, dass du einziehst! Eine Kleinigkeit: Bitte nie die blaue Tasse. Niemals.", "¡Qué lindo que te mudes! Un detallecito: nunca la taza azul, por favor. Jamás."),

  unit("entschleunigung-c1", "Bajar un cambio", "🐌", "C1", "Hablar de cansancio, descanso y de no hacer nada sin culpa.", [
    lesson("c1-en-gang", "El caracol estaciona", "Decir que no das más y ponerle un límite al trabajo.", "🛋️", [
      v("Ich laufe auf dem Zahnfleisch.", "No doy más del cansancio.", "🦷", "Ich laufe auf dem Zahnfleisch. Und mein Zahnarzt ist im Urlaub.", "No doy más del cansancio. Y mi dentista está de vacaciones.", "Coloquial. Literal: «camino sobre las encías»."),
      v("Ich muss mal einen Gang runterschalten.", "Tengo que bajar un cambio.", "⚙️", "Ich muss mal einen Gang runterschalten. Sagte die Schnecke und parkte.", "Tengo que bajar un cambio. Dijo el caracol, y estacionó."),
      v("Lass doch mal alle fünfe gerade sein.", "Aflojá un poco y no seas tan estricto.", "🖐️", "Lass doch mal alle fünfe gerade sein. Der Mathelehrer verließ den Raum.", "Aflojá un poco y no seas tan estricto. El profesor de matemática se fue de la sala.", "Literal: «dejá que el cinco sea par». «gerade» = par."),
      v("In der Ruhe liegt die Kraft.", "En la calma está la fuerza.", "🧘", "In der Ruhe liegt die Kraft. Und im Kühlschrank liegt der Pudding.", "En la calma está la fuerza. Y en la heladera está el flan."),
      v("Ich komme zu nichts mehr.", "Ya no me alcanza el tiempo para nada.", "🏃", "Ich komme zu nichts mehr. Außer zu spät.", "Ya no me alcanza el tiempo para nada. Salvo para llegar tarde.", "«zu etwas kommen» = encontrar tiempo para algo; «zu spät kommen» = llegar tarde."),
      v("Das kann bis morgen warten.", "Eso puede esperar hasta mañana.", "🌙", "Das kann bis morgen warten. Morgen wartet schon auf übermorgen.", "Eso puede esperar hasta mañana. Mañana ya está esperando a pasado mañana."),
    ], [
      cz("Ich laufe auf dem ___.", "No doy más del cansancio.", ["Zahnfleisch", "Fußboden", "Rindfleisch", "Zahnarzt"], "Zahnfleisch", "Expresión coloquial fija."),
      cz("Ich muss mal einen ___ runterschalten.", "Tengo que bajar un cambio.", ["Gang", "Gast", "Garten", "Gurt"], "Gang", "«der Gang» = la marcha, el cambio."),
      cz("In der ___ liegt die Kraft.", "En la calma está la fuerza.", ["Ruhe", "Rute", "Reihe", "Rede"], "Ruhe", "Refrán."),
      cz("Ich komme ___ nichts mehr.", "Ya no me alcanza el tiempo para nada.", ["zu", "an", "auf", "mit"], "zu", "«zu etwas kommen» = tener tiempo para."),
      { kind: "build", es: "Eso puede esperar hasta mañana", answer: "Das kann bis morgen warten", extra: ["bei", "wartet", "müssen"] },
      { kind: "write", es: "Decí que tenés que bajar un cambio.", references: ["Ich muss mal einen Gang runterschalten", "Ich muss einen Gang runterschalten"] },
      { kind: "dictation", de: "In der Ruhe liegt die Kraft", es: "En la calma está la fuerza" },
      { kind: "speak", de: "Ich laufe auf dem Zahnfleisch", es: "No doy más del cansancio" },
    ], "Vacaciones urgentes", "Una médica y un paciente con dos teléfonos", [
      ["f", "Frau Winter", "Herr Brandt, Sie müssen einen Gang runterschalten.", "Señor Brandt, tiene que bajar un cambio."],
      ["m", "Herr Brandt", "Gern. Wie lange dauert das? Ich habe um elf einen Termin.", "Con gusto. ¿Cuánto se tarda? A las once tengo una reunión."],
      ["f", "Frau Winter", "Zwei Wochen. Ohne Telefon.", "Dos semanas. Sin teléfono."],
      ["m", "Herr Brandt", "Ohne welches?", "¿Sin cuál?"],
      ["f", "Frau Winter", "Setzen Sie sich ans Fenster und sehen Sie dem Regen zu.", "Siéntese junto a la ventana y mire la lluvia."],
      ["m", "Herr Brandt", "Gibt es davon auch eine Kurzfassung?", "¿Hay también una versión corta?"],
    ], [
      ch("¿Qué le receta la doctora?", ["Dos semanas sin teléfono", "Pastillas", "Más deporte", "Un teléfono nuevo"], "«Zwei Wochen. Ohne Telefon»"),
      ch("¿Qué muestra que Herr Brandt no entendió?", ["Pide una versión corta", "Se duerme", "Se enoja", "Mira la lluvia"], "«Gibt es davon auch eine Kurzfassung?»"),
      tf("Herr Brandt tiene un solo teléfono.", false, "«Ohne welches?»"),
    ], ["Para el cansancio hay una escala: «Ich bin müde» (cansado), «Ich bin erschöpft» (agotado) y, coloquial y expresivo, «Ich laufe auf dem Zahnfleisch» (no doy más).", "«Feierabend» no es solo «el fin de la jornada»: es un derecho cultural. «Das kann bis morgen warten» es una respuesta aceptada en casi cualquier oficina alemana después de las cinco."], []),
  ], "Dirigís una casa de descanso alemana donde está prohibido apurarse. Tratás de usted. El usuario llega estresado y con el celular en la mano. Le explicás las reglas absurdas, le preguntás por su vida diaria y lo convencés de no hacer nada.", "Willkommen. Bitte geben Sie Ihre Uhr ab. Das Frühstück gibt es, wenn es fertig ist.", "Bienvenido. Por favor, entregue su reloj. El desayuno se sirve cuando está listo."),

];

const R: Record<string, Lesson> = {
  "erzaehlkunst-c1": reading("Der Geschichtenverkäufer", "Leer sobre un hombre que vendía finales.", [], [], "Der letzte Satz fehlt",
    ["Auf dem Markt von Bremen saß ein Mann, der Geschichten ohne Ende verkaufte. Für einen Euro erzählte er so spannend, dass die Leute ihren Fisch vergaßen. Kurz vor dem Höhepunkt hielt er inne und trank Wasser. Der Schluss koste zehn Euro, sagte er freundlich. Fast alle bezahlten. Kaum hatte jemand bezahlt, da beugte er sich vor und flüsterte ihm etwas ins Ohr.", "Eines Tages verglichen zwei Kunden ihre Schlüsse. Bei der einen hatte die Königin den Koch geheiratet, beim anderen war sie mit einem Zirkus davongezogen. Empört stellten sie den Mann zur Rede. Er sei kein Betrüger, sagte er, er sehe sich die Menschen nur genau an. «Sie sahen einsam aus und Sie gelangweilt.» Die beiden schwiegen. Dann fragte die Frau, ob es auch einen Schluss für zwei Personen gebe. Den, sagte der Mann, müssten sie selbst erzählen. Er kostete nichts."],
    ["En el mercado de Bremen se sentaba un hombre que vendía historias sin final. Por un euro contaba con tanto suspenso que la gente se olvidaba del pescado. Justo antes del clímax se detenía y tomaba agua. El final costaba diez euros, decía con amabilidad. Casi todos pagaban. Apenas alguien pagaba, él se inclinaba y le susurraba algo al oído.", "Un día, dos clientes compararon sus finales. En el de ella, la reina se había casado con el cocinero; en el de él, se había ido con un circo. Indignados, le pidieron explicaciones al hombre. Que no era un estafador, dijo, que solo miraba bien a las personas. «Usted parecía sola, y usted, aburrido». Los dos se quedaron callados. Después la mujer preguntó si había también un final para dos personas. Ese, dijo el hombre, lo tenían que contar ellos mismos. No costaba nada."],
    [
      ch("¿Cuál era el negocio del hombre?", ["Cobrar por los finales", "Vender pescado", "Vender libros", "Leer la mano"], "«Der Schluss koste zehn Euro»"),
      ch("¿Por qué los finales eran distintos?", ["Los adaptaba a cada persona", "Se los olvidaba", "Mentía por diversión", "Los copiaba mal"], "«er sehe sich die Menschen nur genau an»"),
      ch("¿Qué sugiere el final?", ["Que los dos clientes pueden empezar algo juntos", "Que van a la policía", "Que se pelean", "Que abren un circo"], "«einen Schluss für zwei Personen»"),
      tf("Casi nadie quería pagar los diez euros.", false, "«Fast alle bezahlten»"),
      tf("El hombre admite que es un estafador.", false, "«Er sei kein Betrüger»"),
      tf("El final para dos era gratis.", true, "«Er kostete nichts»"),
    ]),
  "betonung-c1": reading("Der Satz an der Wand", "Leer sobre una frase que cada uno leía distinto.", [], [], "Geliebt habe ich nur dich",
    ["Eines Morgens stand an der Hauswand gegenüber: «Geliebt habe ich nur dich.» Das ganze Haus diskutierte. Geliebt, das klinge nach Vergangenheit, fand Frau Lenz, also sei es vorbei. Nur dich, widersprach der Student aus dem zweiten Stock, das sei doch das Wichtige. Herrn Roth störte vor allem die Farbe. Ausgerechnet Rosa.", "Niemand wusste, für wen der Satz war, und so begann jeder, ihn ein wenig für sich zu nehmen. Die Briefträgerin lächelte, wenn sie vorbeiging. Ein Paar im Erdgeschoss, das sich seit Wochen anschwieg, sah man abends wieder zusammen auf dem Balkon. Im Mai kamen die Maler. Frau Lenz stellte sich vor die Wand, die Arme ausgebreitet. Bezahlt habe man sie, sagten die Männer, für die ganze Fassade. Sie strichen alles, nur diesen Streifen nicht. Vergessen, stand später auf der Rechnung, habe man ihn nicht."],
    ["Una mañana apareció en la pared de enfrente: «Amar, solo te amé a vos». Todo el edificio discutía. Amar en pasado, eso suena a terminado, opinó la señora Lenz, así que se acabó. Solo a vos, contradijo el estudiante del segundo piso, eso es lo importante. Al señor Roth le molestaba sobre todo el color. Justo rosa.", "Nadie sabía para quién era la frase, y así cada uno empezó a tomarla un poco para sí. La cartera sonreía al pasar. A una pareja de la planta baja, que hacía semanas que no se hablaba, se la vio de nuevo junta en el balcón por las noches. En mayo vinieron los pintores. La señora Lenz se paró delante de la pared con los brazos abiertos. Les habían pagado, dijeron los hombres, por toda la fachada. Pintaron todo, menos esa franja. Olvidar, decía después en la factura, no se la habían olvidado."],
    [
      ch("¿Por qué Frau Lenz piensa que el amor terminó?", ["Por el participio destacado", "Por el color", "Por la fecha", "Porque conocía al autor"], "«das klinge nach Vergangenheit»"),
      ch("¿Qué efecto tuvo la frase en la pareja?", ["Se reconciliaron", "Se mudaron", "Se separaron", "La borraron"], "«wieder zusammen auf dem Balkon»"),
      ch("¿Qué quiere decir la frase de la factura?", ["Que dejaron la franja a propósito", "Que faltó pintura", "Que cobraron de más", "Que se la olvidaron"], "«Vergessen […] habe man ihn nicht»"),
      tf("Se supo enseguida quién la había escrito.", false, "Nadie sabía ni siquiera para quién era."),
      tf("A Herr Roth le molestaba el color.", true, "«Ausgerechnet Rosa»"),
      tf("Los pintores pintaron toda la fachada sin excepción.", false, "«nur diesen Streifen nicht»"),
    ]),
  "marotten-c1": reading("Der Mann mit den sieben Uhren", "Leer sobre un vecino obsesionado con la hora.", [], [], "Fünf vor zwölf",
    ["Herr Klein trug sieben Uhren, vier links und drei rechts, und alle gingen ein wenig anders. Die Kinder im Haus hielten ihn für verrückt, die Erwachsenen für pünktlich. Fragte man ihn nach der Zeit, dann nannte er höflich alle sieben und bat um Geduld für den Durchschnitt. Die Leute lernten, ihn nicht zu fragen, wenn sie einen Zug erreichen mussten.", "Erst die neue Nachbarin fragte, warum. Er zeigte sie ihr eine nach der anderen. Diese habe seinem Vater gehört, jene seiner ersten Frau, die kleine einem Freund, der nach Chile gegangen sei. Er habe es nicht übers Herz gebracht, eine davon in die Schublade zu legen. «Sie gehen alle falsch», sagte sie. Das wisse er, sagte Herr Klein. Er trage sie auch nicht wegen der Zeit. Zum Geburtstag schenkte ihm das Haus eine achte. Sie geht richtig, und er stellt sie jeden Morgen ein wenig vor, damit sie sich nicht allein fühlt."],
    ["El señor Klein llevaba siete relojes, cuatro a la izquierda y tres a la derecha, y todos andaban un poco distinto. Los chicos del edificio lo tenían por loco; los adultos, por puntual. Si le preguntaban la hora, decía amablemente las siete y pedía paciencia para el promedio. La gente aprendió a no preguntarle cuando tenía que alcanzar un tren.", "Recién la vecina nueva le preguntó por qué. Él se los fue mostrando uno por uno. Este había sido de su padre; aquel, de su primera mujer; el chiquito, de un amigo que se había ido a Chile. No había tenido corazón para guardar uno en el cajón. «Todos andan mal», dijo ella. Ya lo sabía, dijo el señor Klein. Es que no los llevaba por la hora. Para el cumpleaños, el edificio le regaló un octavo. Anda bien, y todas las mañanas él lo adelanta un poquito para que no se sienta solo."],
    [
      ch("¿Por qué lleva siete relojes?", ["Son recuerdos de personas queridas", "Colecciona relojes caros", "Quiere ser puntual", "Los vende"], "«Diese habe seinem Vater gehört»"),
      ch("¿Quién fue la primera en preguntarle el motivo?", ["La vecina nueva", "Un chico", "Su mujer", "El portero"], "«Erst die neue Nachbarin fragte, warum»"),
      ch("¿Por qué adelanta el octavo reloj?", ["Para que ande mal como los demás", "Porque atrasa", "Para llegar antes", "Porque es viejo"], "«damit sie sich nicht allein fühlt»"),
      tf("Los relojes marcaban todos la misma hora.", false, "«alle gingen ein wenig anders»"),
      tf("Herr Klein no sabía que andaban mal.", false, "«Das wisse er»"),
      tf("Un amigo suyo se fue a Chile.", true, "«einem Freund, der nach Chile gegangen sei»"),
    ]),
  "entschleunigung-c1": reading("Der langsamste Zug", "Leer sobre un tren que llegaba tarde a propósito.", [], [], "Ankunft: irgendwann",
    ["Die alte Strecke sollte geschlossen werden, weil der Zug für vierzig Kilometer drei Stunden brauchte. Kein Mensch fuhr mehr mit. Da änderte die Schaffnerin ein einziges Wort auf dem Plakat. Aus «Regionalzug» wurde «Langsamzug». Darunter schrieb sie: «Ankunft: irgendwann. Kein Netz, keine Durchsagen, Suppe um eins.» Der Preis wurde verdoppelt.", "Im ersten Monat kamen zwölf Leute, im Herbst musste man reservieren. Manager in teuren Anzügen starrten aus dem Fenster und entdeckten Kühe. Ein Mann schlief vier Fahrten lang und bedankte sich danach unter Tränen. Dann modernisierte die Bahn die Strecke, aus Dankbarkeit. Der Zug hätte jetzt nur noch vierzig Minuten gebraucht. Die Schaffnerin sprach lange mit dem Lokführer. Seitdem hält der Zug zweimal auf freier Strecke, offiziell wegen der Kühe."],
    ["Iban a cerrar la línea vieja, porque el tren tardaba tres horas en hacer cuarenta kilómetros. Ya no viajaba nadie. Entonces la guarda cambió una sola palabra del cartel. De «Tren regional» pasó a «Tren lento». Abajo escribió: «Llegada: en algún momento. Sin señal, sin anuncios, sopa a la una». El precio se duplicó.", "El primer mes vinieron doce personas; en otoño había que reservar. Gerentes de trajes caros miraban por la ventana y descubrían vacas. Un hombre durmió cuatro viajes seguidos y después dio las gracias entre lágrimas. Entonces la empresa ferroviaria modernizó la línea, por gratitud. El tren habría tardado ahora solo cuarenta minutos. La guarda habló un largo rato con el maquinista. Desde entonces, el tren para dos veces en medio del campo, oficialmente por las vacas."],
    [
      ch("¿Cómo salvó la guarda la línea?", ["Vendió la lentitud como una ventaja", "Bajó el precio", "Consiguió un tren nuevo", "Escribió al ministro"], "«Aus «Regionalzug» wurde «Langsamzug»»"),
      ch("¿Qué problema trajo la modernización?", ["El tren iba demasiado rápido", "Era muy cara", "Asustó a las vacas", "Cerró la línea"], "«nur noch vierzig Minuten»"),
      ch("¿Por qué para el tren de verdad?", ["Para tardar más", "Por las vacas", "Por la sopa", "Por fallas"], "La guarda lo arregló con el maquinista; lo de las vacas es la excusa oficial."),
      tf("El nuevo pasaje costaba más.", true, "«Der Preis wurde verdoppelt»"),
      tf("En el tren había buena señal.", false, "«Kein Netz»"),
      tf("Al principio viajaba muchísima gente.", false, "«Im ersten Monat kamen zwölf Leute»"),
    ]),
};

const P: Record<string, Lesson> = {
  "erzaehlkunst-c1": practice("la narración", "Repasar los recursos de un buen relato con situaciones nuevas.", [
      pcz("Kaum ___ sie angekommen, da begann es zu schneien.", "Apenas había llegado, empezó a nevar.", ["war", "hatte", "ist", "wäre"], "war", "«ankommen» con «sein»."),
      pcz("Er traute ___ Ohren nicht.", "No podía creer lo que oía.", ["seinen", "seine", "seiner", "seinem"], "seinen", "Dativo plural."),
      pcz("Mein Opa trägt gern dick ___.", "A mi abuelo le gusta exagerar.", ["auf", "an", "ein", "ab"], "auf", "«auftragen» separable."),
      qz("Contaste una historia larguísima y querés cerrarla en una frase. ¿Cómo empezás?", ["Lange Rede, kurzer Sinn:", "Kaum hatte ich angefangen,", "Es war einmal", "Unter uns gesagt,"], "Lange Rede, kurzer Sinn:", "= En resumidas cuentas."),
      { kind: "build", es: "No podía creer lo que veía", answer: "Ich traute meinen Augen nicht", extra: ["mein", "trauen", "Ohren"] },
      { kind: "write", es: "Contá que de pronto hubo un silencio de muerte.", references: ["Und plötzlich war es totenstill", "Plötzlich war es totenstill"] },
      { kind: "dictation", de: "Lange Rede, kurzer Sinn: Wir haben verloren", es: "En resumidas cuentas: perdimos" },
      { kind: "speak", de: "Und plötzlich war es totenstill", es: "Y de pronto hubo un silencio de muerte" },
    ], "El cuento antes de dormir", "Un padre intenta dormir a su hija", [
      ["m", "Tom", "…und wenn sie nicht gestorben sind, dann leben sie noch heute.", "…y colorín colorado, este cuento se ha acabado."],
      ["f", "Mia", "Und der Drache?", "¿Y el dragón?"],
      ["m", "Tom", "Der Drache ist nach Hause geflogen.", "El dragón se fue volando a su casa."],
      ["f", "Mia", "Aber der Prinz hatte ihm doch das Haus weggenommen!", "¡Pero si el príncipe le había quitado la casa!"],
      ["m", "Tom", "Lange Rede, kurzer Sinn: Morgen kommt der Anwalt des Drachen. Gute Nacht.", "En resumidas cuentas: mañana viene el abogado del dragón. Buenas noches."],
    ], [
      ch("¿Qué falla encuentra Mia?", ["El dragón ya no tenía casa", "El príncipe no existe", "El cuento es corto", "El dragón murió"], "«hatte ihm doch das Haus weggenommen»"),
      ch("¿Cómo sale Tom del paso?", ["Promete un abogado para el dragón", "Cuenta todo de nuevo", "Apaga la luz sin decir nada", "Llama a la madre"], "«Morgen kommt der Anwalt des Drachen»"),
      tf("Mia ya se había dormido.", false, "«Und der Drache?»"),
    ]),
  "betonung-c1": practice("el énfasis", "Repasar cómo se destaca una parte de la oración con situaciones nuevas.", [
      pcz("___ Mann habe ich noch nie gesehen.", "A este hombre no lo vi nunca.", ["Diesen", "Dieser", "Diesem", "Dieses"], "Diesen", "Acusativo, aunque vaya primero."),
      pcz("Was mir fehlt, ___ ein Kaffee.", "Lo que me falta es un café.", ["ist", "sind", "hat", "es"], "ist", "Singular: «ein Kaffee»."),
      pcz("Nicht ich, ___ mein Bruder hat angerufen.", "No fui yo, sino mi hermano el que llamó.", ["sondern", "aber", "oder", "denn"], "sondern", "Corrección después de una negación."),
      qz("Querés decir que la que rompió el vaso fue otra persona. ¿Qué frase elegís?", ["Das Glas habe nicht ich zerbrochen.", "Zerbrochen habe ich das Glas.", "Ich habe das Glas zerbrochen.", "Ausgerechnet das Glas ist schön."], "Das Glas habe nicht ich zerbrochen.", "«nicht» delante de «ich»."),
      { kind: "build", es: "Lindo no es, pero aguanta", answer: "Schön ist es nicht, aber es hält", extra: ["schöner", "halten", "haltbar"] },
      { kind: "write", es: "Decí que lo que te molesta es el tono.", references: ["Was mich stört, ist der Ton", "Was mich daran stört, ist der Ton"] },
      { kind: "dictation", de: "Den Kuchen habe nicht ich gegessen", es: "La torta no me la comí yo" },
      { kind: "speak", de: "Recht hat er ja", es: "Razón tiene, la verdad" },
    ], "El regalo de aniversario", "Una pareja en la cocina", [
      ["f", "Eva", "Vergessen hast du ihn also nicht, unseren Hochzeitstag?", "¿Así que olvidarte, no te olvidaste de nuestro aniversario?"],
      ["m", "Paul", "Vergessen nicht. Verwechselt.", "Olvidarme, no. Confundirme."],
      ["f", "Eva", "Womit denn?", "¿Con qué?"],
      ["m", "Paul", "Mit dem Zahnarzttermin. Die Blumen hat er übrigens gemocht.", "Con el turno del dentista. Las flores, por cierto, le gustaron."],
    ], [
      ch("¿Quién recibió las flores?", ["El dentista", "Eva", "La secretaria", "Nadie"], "«Die Blumen hat er übrigens gemocht»"),
      ch("¿Qué hizo Paul con la fecha?", ["La confundió", "La olvidó", "La anotó", "La inventó"], "«Vergessen nicht. Verwechselt»"),
      tf("Eva recibió su ramo a tiempo.", false, "Las flores fueron para el dentista."),
    ]),
  "marotten-c1": practice("las manías", "Repasar cómo se habla de rarezas con situaciones nuevas.", [
      pcz("Hast du dich an den Lärm ___?", "¿Te acostumbraste al ruido?", ["gewöhnt", "gewohnt", "gewöhnen", "gewonnen"], "gewöhnt", "«sich gewöhnen» → «gewöhnt»."),
      pcz("Seine Pfeiferei bringt ___ auf die Palme.", "Su silbido me saca de quicio.", ["mich", "mir", "ich", "mein"], "mich", "Acusativo."),
      pcz("Mit der Rechnung nimmt sie es ___.", "Con la cuenta es minuciosa.", ["genau", "genaue", "genauer", "genaues"], "genau", "«es genau nehmen»: invariable."),
      qz("Tu amigo colecciona cucharas ajenas y a vos te da igual. ¿Qué decís?", ["Jedem Tierchen sein Pläsierchen.", "Das bringt mich auf die Palme.", "Ausgerechnet heute!", "Da lege ich Einspruch ein."], "Jedem Tierchen sein Pläsierchen.", "Tolerancia simpática."),
      { kind: "build", es: "Eso me saca de quicio", answer: "Das bringt mich auf die Palme", extra: ["bringe", "mir", "Palmen"] },
      { kind: "write", es: "Decí que a eso ya te acostumbraste hace rato.", references: ["Daran habe ich mich längst gewöhnt", "Ich habe mich längst daran gewöhnt"] },
      { kind: "dictation", de: "Er nimmt es peinlich genau", es: "Es de una minuciosidad extrema" },
      { kind: "speak", de: "Jedem Tierchen sein Pläsierchen", es: "A cada loco con su tema" },
    ], "La primera cita", "Dos personas en un restaurante", [
      ["m", "Tom", "Stört es dich, wenn ich die Pommes nach Länge ordne?", "¿Te molesta si ordeno las papas fritas por largo?"],
      ["f", "Anna", "Kommt darauf an. Von links nach rechts?", "Depende. ¿De izquierda a derecha?"],
      ["m", "Tom", "Natürlich.", "Por supuesto."],
      ["f", "Anna", "Endlich ein vernünftiger Mensch. Ich mache das mit den Erbsen.", "Por fin una persona sensata. Yo lo hago con las arvejas."],
    ], [
      ch("¿Qué manía tiene Tom?", ["Ordenar las papas por largo", "Contar las arvejas", "Comer rápido", "Limpiar los cubiertos"], "«die Pommes nach Länge ordne»"),
      ch("¿Cómo reacciona Anna?", ["Encantada: tiene una parecida", "Se va", "Se burla", "Se enoja"], "«Endlich ein vernünftiger Mensch»"),
      tf("A Anna le da lo mismo el sentido del orden.", false, "«Von links nach rechts?»"),
    ]),
  "entschleunigung-c1": practice("el descanso", "Repasar cómo se habla de cansancio y límites con situaciones nuevas.", [
      pcz("Vor lauter Arbeit komme ich nicht ___ Lesen.", "Con tanto trabajo no me da el tiempo para leer.", ["zum", "zur", "am", "im"], "zum", "«zu» + «dem» + infinitivo sustantivado."),
      pcz("Schalte mal einen Gang ___!", "¡Bajá un cambio!", ["runter", "rüber", "rein", "raus"], "runter", "«runterschalten» es separable."),
      pcz("Nach der Messe ___ das ganze Team auf dem Zahnfleisch.", "Después de la feria, todo el equipo no daba más.", ["lief", "läufst", "laufen", "gelaufen"], "lief", "Präteritum de «laufen», 3.ª persona."),
      qz("Son las ocho de la noche y tu jefe manda un mail sin urgencia. ¿Qué pensás?", ["Das kann bis morgen warten.", "Mein aufrichtiges Beileid.", "Da ist nichts dran.", "Ich traute meinen Augen nicht."], "Das kann bis morgen warten.", "No es urgente."),
      { kind: "build", es: "En la calma está la fuerza", answer: "In der Ruhe liegt die Kraft", extra: ["den", "liege", "ruhig"] },
      { kind: "write", es: "Decí que ya no te alcanza el tiempo para nada.", references: ["Ich komme zu nichts mehr", "Ich komme einfach zu nichts mehr"] },
      { kind: "dictation", de: "Ich muss mal einen Gang runterschalten", es: "Tengo que bajar un cambio" },
      { kind: "speak", de: "Das kann bis morgen warten", es: "Eso puede esperar hasta mañana" },
    ], "La hamaca", "Un matrimonio en el jardín", [
      ["f", "Helga", "Was machst du da?", "¿Qué hacés ahí?"],
      ["m", "Karl", "Nichts.", "Nada."],
      ["f", "Helga", "Das hast du gestern schon gemacht.", "Eso ya lo hiciste ayer."],
      ["m", "Karl", "Ich bin nicht fertig geworden.", "No llegué a terminar."],
    ], [
      ch("¿Qué está haciendo Karl?", ["Nada", "El jardín", "Un trámite", "La comida"], "«Nichts»"),
      ch("¿Cómo justifica que sigue?", ["Dice que no terminó ayer", "Dice que está enfermo", "Le echa la culpa a Helga", "Promete parar"], "«Ich bin nicht fertig geworden»"),
      tf("Karl ya había descansado el día anterior.", true, "«Das hast du gestern schon gemacht»"),
    ]),
};

const L: Record<string, Lesson> = {
  "erzaehlkunst-c1": listening("una escritora de policiales", "Seguir una entrevista larga sobre cómo se crea suspenso.", "En una librería", "Un periodista entrevista a una autora de policiales", [
      ["m", "Herr Said", "Frau Winter, in Ihrem neuen Krimi weiß man ab Seite eins, wer der Mörder ist.", "Señora Winter, en su nuevo policial se sabe desde la página uno quién es el asesino."],
      ["f", "Frau Winter", "Ja. Nur der Kommissar weiß es nicht. Er ist mit ihm befreundet.", "Sí. El único que no lo sabe es el comisario. Es amigo de él."],
      ["m", "Herr Said", "Ist das nicht langweilig?", "¿No es aburrido?"],
      ["f", "Frau Winter", "Im Gegenteil. Überraschung dauert eine Sekunde. Spannung dauert dreihundert Seiten.", "Al contrario. La sorpresa dura un segundo. El suspenso dura trescientas páginas."],
      ["m", "Herr Said", "Woran erkennt man eine schlechte Geschichte?", "¿En qué se reconoce una mala historia?"],
      ["f", "Frau Winter", "Der Erzähler findet sie spannender als die Zuhörer. Wie mein Onkel mit seiner Knieoperation.", "El que la cuenta la encuentra más interesante que los que escuchan. Como mi tío con su operación de rodilla."],
      ["m", "Herr Said", "Haben Sie einen Trick für den Alltag?", "¿Tiene un truco para la vida diaria?"],
      ["f", "Frau Winter", "Fangen Sie so spät wie möglich an. Niemand muss wissen, was Sie gefrühstückt haben.", "Empiece lo más tarde posible. Nadie necesita saber qué desayunó."],
      ["m", "Herr Said", "Es sei denn, das Frühstück war vergiftet.", "A menos que el desayuno estuviera envenenado."],
      ["f", "Frau Winter", "Sehen Sie, Sie können es ja!", "¿Ve? ¡Si usted sabe hacerlo!"],
      ["m", "Herr Said", "Verraten Sie uns das Ende Ihres Buches?", "¿Nos cuenta el final de su libro?"],
      ["f", "Frau Winter", "Der Kommissar kündigt. Den Rest müssen Sie bezahlen.", "El comisario renuncia. El resto lo tiene que pagar."],
    ], [
      ch("¿Qué tiene de especial su novela?", ["El lector conoce al asesino desde el principio", "No tiene asesino", "No tiene final", "Es autobiográfica"], "«weiß man ab Seite eins, wer der Mörder ist»"),
      ch("¿Qué diferencia hace entre sorpresa y suspenso?", ["La duración", "El precio", "El género", "El idioma"], "«Überraschung dauert eine Sekunde»"),
      ch("¿Qué consejo da para contar algo?", ["Empezar lo más tarde posible", "Contar todos los detalles", "Hablar rápido", "Reírse primero"], "«Fangen Sie so spät wie möglich an»"),
      ch("¿Para qué menciona a su tío?", ["Como ejemplo de mala historia", "Como modelo del asesino", "Porque es médico", "Porque es su editor"], "«Wie mein Onkel mit seiner Knieoperation»"),
      tf("El comisario sospecha enseguida de su amigo.", false, "«Nur der Kommissar weiß es nicht»"),
      tf("La autora cuenta el final completo.", false, "«Den Rest müssen Sie bezahlen»"),
    ]),
  "betonung-c1": listening("un asesor de frases", "Seguir una conversación larga sobre cómo cambia un titular.", "En la redacción de un diario", "Una jefa de redacción corrige titulares con un practicante", [
      ["f", "Frau Beck", "Jan, lies mir deine Überschrift vor.", "Jan, leeme tu titular."],
      ["m", "Jan", "«Der Bürgermeister hat gestern den Park eröffnet.»", "«El intendente inauguró ayer el parque»."],
      ["f", "Frau Beck", "Das stimmt. Aber es schläft. Was ist das Wichtige?", "Es correcto. Pero está dormido. ¿Qué es lo importante?"],
      ["m", "Jan", "Dass er dreißig Jahre dafür gebraucht hat.", "Que tardó treinta años en hacerlo."],
      ["f", "Frau Beck", "Dann stell es nach vorn.", "Entonces ponelo adelante."],
      ["m", "Jan", "«Dreißig Jahre hat es gedauert: Der Park ist offen.»", "«Tardó treinta años: el parque está abierto»."],
      ["f", "Frau Beck", "Schon wach. Und was fanden die Leute daran komisch?", "Ya se despertó. ¿Y qué le pareció gracioso a la gente?"],
      ["m", "Jan", "Eröffnet hat er ihn, hineingekommen ist er nicht. Das Tor klemmte.", "Inaugurarlo, lo inauguró; entrar, no entró. El portón estaba trabado."],
      ["f", "Frau Beck", "Jan! Das ist deine Überschrift!", "¡Jan! ¡Ese es tu titular!"],
      ["m", "Jan", "Ist das nicht unhöflich?", "¿No es descortés?"],
      ["f", "Frau Beck", "Es ist wahr, kurz und in der richtigen Reihenfolge.", "Es verdad, es corto y está en el orden correcto."],
      ["m", "Jan", "Dann schreibe ich es so. Gelernt habe ich heute jedenfalls etwas.", "Entonces lo escribo así. Aprender, al menos hoy aprendí algo."],
    ], [
      ch("¿Qué problema tenía el primer titular?", ["Era correcto pero aburrido", "Era falso", "Era muy largo", "Tenía un error"], "«Das stimmt. Aber es schläft»"),
      ch("¿Qué pone Jan al principio en la segunda versión?", ["La cantidad de años", "El nombre del intendente", "El parque", "La fecha"], "«Dreißig Jahre hat es gedauert»"),
      ch("¿Qué le pasó al intendente en la inauguración?", ["No pudo entrar", "Se cayó", "Llegó tarde", "Se olvidó del discurso"], "«hineingekommen ist er nicht»"),
      ch("¿Por qué aprueba Frau Beck el titular final?", ["Es verdadero, corto y ordenado", "Es amable", "Es más largo", "Lo pidió el intendente"], "«wahr, kurz und in der richtigen Reihenfolge»"),
      tf("El parque se construyó en un año.", false, "«dreißig Jahre»"),
      tf("Jan duda por cortesía.", true, "«Ist das nicht unhöflich?»"),
    ]),
  "marotten-c1": listening("una pareja con reglas", "Seguir una conversación larga sobre convivir con las manías del otro.", "En un programa de radio", "Un conductor entrevista a una mujer casada hace cincuenta años", [
      ["m", "Herr Neumann", "Frau Lenz, fünfzig Jahre verheiratet. Hat Ihr Mann Marotten?", "Señora Lenz, cincuenta años de casada. ¿Su marido tiene manías?"],
      ["f", "Frau Lenz", "Er zählt Treppenstufen. Laut. Auch im Kino.", "Cuenta escalones. En voz alta. También en el cine."],
      ["m", "Herr Neumann", "Bringt Sie das nicht auf die Palme?", "¿Eso no la saca de quicio?"],
      ["f", "Frau Lenz", "Die ersten zehn Jahre schon. Dann habe ich angefangen mitzuzählen.", "Los primeros diez años, sí. Después empecé a contar con él."],
      ["m", "Herr Neumann", "Und haben Sie auch eine Marotte?", "¿Y usted también tiene una manía?"],
      ["f", "Frau Lenz", "Ich? Nein. Ich falte nur die Plastiktüten zu kleinen Dreiecken.", "¿Yo? No. Solo doblo las bolsas de plástico en triangulitos."],
      ["m", "Herr Neumann", "Alle?", "¿Todas?"],
      ["f", "Frau Lenz", "Es sind inzwischen elftausend. Mein Mann hat dafür ein Regal gebaut.", "Ya son once mil. Mi marido construyó un estante para guardarlas."],
      ["m", "Herr Neumann", "Das ist ja eine richtige Liebeserklärung.", "Eso sí que es una declaración de amor."],
      ["f", "Frau Lenz", "Jeder kann einen schönen Menschen lieben. Aber seine Marotten? Das dauert.", "A una persona linda la puede querer cualquiera. Pero ¿sus manías? Eso lleva tiempo."],
      ["m", "Herr Neumann", "Was wäre Ihr Rat an junge Paare?", "¿Qué consejo les daría a las parejas jóvenes?"],
      ["f", "Frau Lenz", "Fragt nicht: Kann ich das ändern? Fragt: Kann ich mitzählen?", "No pregunten: ¿puedo cambiar esto? Pregunten: ¿puedo contar con él?"],
    ], [
      ch("¿Qué manía tiene el marido?", ["Cuenta escalones en voz alta", "Dobla bolsas", "Construye estantes", "Va mucho al cine"], "«Er zählt Treppenstufen. Laut»"),
      ch("¿Cómo resolvió ella la molestia?", ["Se puso a contar también", "Se separó", "Lo hizo callar", "Dejó el cine"], "«Dann habe ich angefangen mitzuzählen»"),
      ch("¿Qué hace ella con las bolsas?", ["Las dobla en triángulos", "Las tira", "Las vende", "Las cuenta"], "«zu kleinen Dreiecken»"),
      ch("¿Qué demuestra el estante?", ["Que él también acepta la manía de ella", "Que él es carpintero", "Que falta lugar", "Que están peleados"], "«Das ist ja eine richtige Liebeserklärung»"),
      tf("La manía del marido nunca le molestó.", false, "«Die ersten zehn Jahre schon»"),
      tf("Al principio, ella niega tener manías.", true, "«Ich? Nein»"),
    ]),
  "entschleunigung-c1": listening("un curso para no hacer nada", "Seguir una conversación larga sobre lo difícil que es parar.", "En un pueblo de montaña", "Una periodista participa de un curso de no hacer nada", [
      ["f", "Frau Beck", "Herr Roth, Sie unterrichten Nichtstun. Dauert der Kurs lange?", "Señor Roth, usted enseña a no hacer nada. ¿El curso es largo?"],
      ["m", "Herr Roth", "Drei Tage. Am ersten Tag schaffen die meisten vier Minuten.", "Tres días. El primer día, la mayoría aguanta cuatro minutos."],
      ["f", "Frau Beck", "Und dann?", "¿Y después?"],
      ["m", "Herr Roth", "Dann räumen sie auf. Einer hat meine Garage gestrichen.", "Después se ponen a ordenar. Uno me pintó el garaje."],
      ["f", "Frau Beck", "Warum fällt uns das so schwer?", "¿Por qué nos cuesta tanto?"],
      ["m", "Herr Roth", "Weil wir glauben, Pausen müsse man sich verdienen. Aber atmen Sie nur nach Leistung?", "Porque creemos que las pausas hay que ganárselas. Pero ¿usted respira solo según su rendimiento?"],
      ["f", "Frau Beck", "Ist Lesen erlaubt?", "¿Se puede leer?"],
      ["m", "Herr Roth", "Am dritten Tag. Vorher suchen die Leute nur nach Tipps.", "El tercer día. Antes, la gente solo busca consejos."],
      ["f", "Frau Beck", "Was haben Sie früher gemacht?", "¿A qué se dedicaba antes?"],
      ["m", "Herr Roth", "Ich war Unternehmensberater. Ich habe Firmen gezeigt, wie man Pausen streicht.", "Era asesor de empresas. Les mostraba a las firmas cómo eliminar las pausas."],
      ["f", "Frau Beck", "Und jetzt verkaufen Sie sie zurück.", "Y ahora se las vende de vuelta."],
      ["m", "Herr Roth", "Ja, aber in aller Ruhe.", "Sí, pero con toda la calma."],
    ], [
      ch("¿Qué le cuesta a la gente el primer día?", ["Estar más de cuatro minutos sin hacer nada", "Levantarse temprano", "Hablar", "Subir la montaña"], "«schaffen die meisten vier Minuten»"),
      ch("¿Qué hizo uno de los participantes?", ["Pintó el garaje", "Se escapó", "Durmió tres días", "Escribió un libro"], "«Einer hat meine Garage gestrichen»"),
      ch("¿Por qué se puede leer recién el tercer día?", ["Antes solo buscan consejos", "No hay libros", "Está oscuro", "Es una prueba"], "«Vorher suchen die Leute nur nach Tipps»"),
      ch("¿Qué ironía tiene su carrera?", ["Antes eliminaba pausas y ahora las vende", "Nunca trabajó", "Odia la montaña", "Era pintor"], "«Und jetzt verkaufen Sie sie zurück»"),
      tf("Él cree que el descanso hay que ganárselo.", false, "Lo critica: «atmen Sie nur nach Leistung?»"),
      tf("El curso dura tres días.", true, "«Drei Tage»"),
    ]),
};

const T: Record<string, Lesson> = {
  "erzaehlkunst-c1": thema("palabras de los cuentos", "🐉", "Sumar palabras sobre narrar y exagerar.", ["Estas palabras aparecen en reseñas, bares y fogones."], ["Narrar."], [
    w("das Seemannsgarn", "el cuento de marineros (exagerado)", "⚓", "Das Seemannsgarn war so lang, dass man daraus Pullover strickte.", "El cuento de marineros era tan largo que con él se tejían pulóveres."),
    w("der Erzählfaden", "el hilo del relato", "🧶", "Der Erzählfaden riss, als das Essen kam.", "El hilo del relato se cortó cuando llegó la comida."),
    w("die Rückblende", "el salto al pasado (en un relato)", "⏪", "Die Rückblende zeigte ihn mit Haaren.", "El salto al pasado lo mostraba con pelo."),
  ], [
      cz("Der ___ riss, als das Essen kam.", "El hilo del relato se cortó cuando llegó la comida.", ["Erzählfaden", "Regenbogen", "Schneemann", "Einkaufswagen"], "Erzählfaden", "«der Faden» = el hilo."),
      cz("Die ___ zeigte ihn mit Haaren.", "El salto al pasado lo mostraba con pelo.", ["Rückblende", "Rückkehr", "Rückseite", "Rückfahrt"], "Rückblende", "En cine y literatura."),
      { kind: "build", es: "El salto al pasado lo mostraba con pelo", answer: "Die Rückblende zeigte ihn mit Haaren", extra: ["ihm", "zeigen", "ohne"] },
      { kind: "write", es: "Decí que el hilo del relato se cortó cuando llegó la comida.", references: ["Der Erzählfaden riss, als das Essen kam", "Als das Essen kam, riss der Erzählfaden"] },
      { kind: "dictation", de: "Das Seemannsgarn war so lang, dass man daraus Pullover strickte", es: "El cuento de marineros era tan largo que con él se tejían pulóveres" },
    ], "La ballena", "Un viejo marinero en un bar", [
      ["m", "Ole", "Der Wal schluckte das Schiff. Wir lebten zwei Jahre in ihm.", "La ballena se tragó el barco. Vivimos dos años adentro."],
      ["f", "Anna", "Das ist Seemannsgarn, Ole.", "Es un cuento de marineros, Ole."],
      ["m", "Ole", "Und wie erklärst du dir dann meinen Fischgeruch?", "¿Y entonces cómo te explicás mi olor a pescado?"],
      ["f", "Anna", "Du arbeitest auf dem Fischmarkt.", "Trabajás en el mercado de pescado."],
    ], [
      ch("¿Qué afirma Ole?", ["Que vivió dentro de una ballena", "Que pescó una ballena", "Que se hundió su barco", "Que vio una sirena"], "«Wir lebten zwei Jahre in ihm»"),
      ch("¿Cómo explica Anna el olor?", ["Por su trabajo", "Por la ballena", "Por la cena", "Por el puerto"], "«Du arbeitest auf dem Fischmarkt»"),
      tf("Anna le cree.", false, "«Das ist Seemannsgarn»"),
    ]),
  "betonung-c1": thema("palabras del estilo", "✒️", "Sumar palabras sobre cómo suena un texto.", ["Estas palabras aparecen en talleres de escritura y diarios."], ["Escribir con intención."], [
    w("die Wortwahl", "la elección de palabras", "🎯", "Die Wortwahl rettete den Brief, die Handschrift nicht.", "La elección de palabras salvó la carta; la letra, no."),
    w("die Titelzeile", "el titular", "🗞️", "Die Titelzeile war wach, der Artikel schlief.", "El titular estaba despierto; el artículo dormía."),
    w("die Satzmelodie", "la entonación", "🎼", "Die Satzmelodie klang nach Frage, gemeint war ein Befehl.", "La entonación sonaba a pregunta, pero era una orden."),
  ], [
      cz("Die ___ war wach, der Artikel schlief.", "El titular estaba despierto; el artículo dormía.", ["Titelzeile", "Schlange", "Mahlzeit", "Schublade"], "Titelzeile", "La línea del título en un diario."),
      cz("Die ___ rettete den Brief, die Handschrift nicht.", "La elección de palabras salvó la carta; la letra, no.", ["Wortwahl", "Bundestagswahl", "Wartezeit", "Wohnung"], "Wortwahl", "«wählen» = elegir."),
      { kind: "build", es: "La entonación sonaba a pregunta, pero era una orden", answer: "Die Satzmelodie klang nach Frage, gemeint war ein Befehl", extra: ["klingen", "einen", "meinte"] },
      { kind: "write", es: "Decí que el titular estaba despierto y el artículo dormía.", references: ["Die Titelzeile war wach, der Artikel schlief", "Wach war die Titelzeile, der Artikel schlief"] },
      { kind: "dictation", de: "Die Wortwahl rettete den Brief, die Handschrift nicht", es: "La elección de palabras salvó la carta; la letra, no" },
    ], "El chiste", "Dos amigos en un ascensor", [
      ["m", "Max", "Kommt ein Pferd in eine Bar …", "Entra un caballo a un bar…"],
      ["f", "Lea", "Die Pointe kenne ich schon.", "El remate ya lo conozco."],
      ["m", "Max", "Welche denn?", "¿Cuál?"],
      ["f", "Lea", "Dass du sie immer vergisst.", "Que siempre te lo olvidás."],
    ], [
      ch("¿Qué le pasa siempre a Max?", ["Se olvida del remate", "Se ríe antes", "Cuenta otro chiste", "Se baja antes"], "«Dass du sie immer vergisst»"),
      ch("¿Quién entra al bar en el chiste?", ["Un caballo", "Un perro", "Un cura", "Un marinero"], "«Kommt ein Pferd in eine Bar»"),
      tf("Lea oye el chiste por primera vez.", false, "«Die Pointe kenne ich schon»"),
    ]),
  "marotten-c1": thema("palabras de las rarezas", "🦄", "Sumar palabras sobre gente particular.", ["Estas palabras aparecen en familias, oficinas y novelas."], ["Ser distinto."], [
    w("die Marotte", "la manía", "🥄", "Die Marotte kostet ihn jährlich vierzig Löffel.", "La manía le cuesta cuarenta cucharas por año."),
    w("der Kauz", "el tipo raro (y querible)", "🦉", "Der Kauz im Erdgeschoss spielt nur bei Gewitter Geige.", "El tipo raro de la planta baja toca el violín solo cuando hay tormenta.", ""),
    w("die Eigenart", "la particularidad", "🫖", "Die Eigenart des Hauses ist, dass die Küche oben liegt.", "La particularidad de la casa es que la cocina está arriba."),
  ], [
      cz("Der ___ im Erdgeschoss spielt nur bei Gewitter Geige.", "El tipo raro de la planta baja toca el violín solo cuando hay tormenta.", ["Kauz", "Kohl", "Kork", "Kamm"], "Kauz", "También es un pájaro: el mochuelo."),
      cz("Die ___ des Hauses ist, dass die Küche oben liegt.", "La particularidad de la casa es que la cocina está arriba.", ["Eigenart", "Eile", "Eiche", "Einfahrt"], "Eigenart", "Lo propio y distintivo de algo."),
      { kind: "build", es: "La manía le cuesta cuarenta cucharas por año", answer: "Die Marotte kostet ihn jährlich vierzig Löffel", extra: ["kosten", "ihr", "Löffeln"] },
      { kind: "write", es: "Decí que el tipo raro toca el violín solo cuando hay tormenta.", references: ["Der Kauz spielt nur bei Gewitter Geige", "Nur bei Gewitter spielt der Kauz Geige"] },
      { kind: "dictation", de: "Der Kauz im Erdgeschoss spielt nur bei Gewitter Geige", es: "El tipo raro de la planta baja toca el violín solo cuando hay tormenta" },
    ], "El jefe y las plantas", "Dos colegas nuevos hablan en voz baja", [
      ["f", "Lea", "Der Chef redet mit den Pflanzen.", "El jefe habla con las plantas."],
      ["m", "Jan", "Er ist ein Kauz, aber ein netter.", "Es un tipo raro, pero simpático."],
      ["f", "Lea", "Er hat den Kaktus gerade befördert.", "Acaba de ascender al cactus."],
      ["m", "Jan", "Moment. Das war meine Stelle!", "Un momento. ¡Ese puesto era mío!"],
    ], [
      ch("¿A quién ascendió el jefe?", ["Al cactus", "A Jan", "A Lea", "A nadie"], "«den Kaktus gerade befördert»"),
      ch("¿Por qué deja de reírse Jan?", ["El puesto era para él", "Le gustan los cactus", "Lo escuchó el jefe", "Tiene alergia"], "«Das war meine Stelle!»"),
      tf("Al principio, Jan habla bien del jefe.", true, "«ein Kauz, aber ein netter»"),
    ]),
  "entschleunigung-c1": thema("palabras del descanso", "🛶", "Sumar palabras sobre parar y tomar aire.", ["Estas palabras aparecen en revistas y conversaciones de domingo."], ["Descansar."], [
    w("die Verschnaufpause", "la pausa para tomar aire", "😮‍💨", "Die Verschnaufpause dauerte von Mai bis Oktober.", "La pausa para tomar aire duró de mayo a octubre."),
    w("der Tapetenwechsel", "el cambio de aire", "🖼️", "Der Tapetenwechsel führte ihn bis ins Nachbarzimmer.", "El cambio de aire lo llevó hasta la habitación de al lado."),
    w("das Nickerchen", "la siestita", "😴", "Das Nickerchen endete im falschen Bundesland.", "La siestita terminó en el estado federado equivocado."),
  ], [
      cz("Der ___ führte ihn bis ins Nachbarzimmer.", "El cambio de aire lo llevó hasta la habitación de al lado.", ["Tapetenwechsel", "Reifenwechsel", "Geldwechsel", "Wecker"], "Tapetenwechsel", "Literal: «cambio de empapelado»."),
      cz("Das ___ endete im falschen Bundesland.", "La siestita terminó en el estado federado equivocado.", ["Nickerchen", "Mädchen", "Brötchen", "Märchen"], "Nickerchen", "De «einnicken» = cabecear, dormirse."),
      { kind: "build", es: "La pausa para tomar aire duró de mayo a octubre", answer: "Die Verschnaufpause dauerte von Mai bis Oktober", extra: ["dauern", "im", "Oktobers"] },
      { kind: "write", es: "Decí que la siestita terminó en el estado federado equivocado.", references: ["Das Nickerchen endete im falschen Bundesland", "Im falschen Bundesland endete das Nickerchen"] },
      { kind: "dictation", de: "Der Tapetenwechsel führte ihn bis ins Nachbarzimmer", es: "El cambio de aire lo llevó hasta la habitación de al lado" },
    ], "En el tren", "Una guarda despierta a un pasajero", [
      ["f", "Frau Aydin", "Junger Mann, Endstation.", "Joven, fin del recorrido."],
      ["m", "Ben", "Schon? Ich habe nur ein Nickerchen gemacht. Wo sind wir?", "¿Ya? Solo me eché una siestita. ¿Dónde estamos?"],
      ["f", "Frau Aydin", "In Prag.", "En Praga."],
      ["m", "Ben", "Ich wollte nach Potsdam. Eine Station.", "Yo iba a Potsdam. Una estación."],
      ["f", "Frau Aydin", "Sehen Sie es als Tapetenwechsel.", "Tómelo como un cambio de aire."],
    ], [
      ch("¿Qué le pasó a Ben?", ["Se durmió y se pasó", "Perdió el tren", "Subió sin boleto", "Le robaron"], "«Ich habe nur ein Nickerchen gemacht»"),
      ch("¿Adónde quería ir?", ["A Potsdam", "A Praga", "A Berlín", "A Viena"], "«Ich wollte nach Potsdam»"),
      tf("Ben tenía un viaje largo por delante.", false, "«Eine Station»"),
    ]),
};

const F = {
  "erzaehlkunst-c1": { prompt: "Contá una anécdota como si estuvieras en un fogón: empezá lo más tarde posible, creá un silencio, exagerá algo y cerrá con un remate de una frase.", focus: ["Kaum hatte / war …, da …", "Ich traute meinen Augen nicht", "Lange Rede, kurzer Sinn"], minSentences: 7 },
  "betonung-c1": { prompt: "Escribí sobre algo que te molesta de tu ciudad y destacá lo importante cambiando el orden: al menos una frase con el objeto primero, una con el participio primero y una con «Was …, ist …».", focus: ["Was mich stört, ist …", "Den / Die / Das … habe ich …", "Gesehen habe ich …, aber …"], minSentences: 7 },
  "marotten-c1": { prompt: "Describí a alguien que conozcas por sus manías: cuáles son, cuál te saca de quicio, a cuál te acostumbraste y cuál extrañarías si no estuviera.", focus: ["Er / Sie kann es nicht lassen, … zu …", "Das bringt mich auf die Palme", "Daran habe ich mich längst gewöhnt"], minSentences: 7 },
  "entschleunigung-c1": { prompt: "Describí un día perfecto sin hacer nada útil: qué dejarías para mañana, qué regla romperías, qué te diría tu conciencia y cómo terminaría.", focus: ["Das kann bis morgen warten", "einen Gang runterschalten", "alle fünfe gerade sein lassen"], minSentences: 7 },
};

export const PACK_LEBEN_85: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
