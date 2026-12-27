// C1: encrucijadas de la vida, trampas del pensamiento, meter la pata, explicar algo complicado.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("lebensweg-c1", "Encrucijadas", "🛤️", "C1", "Hablar de decisiones grandes, dudas y caminos no tomados.", [
    lesson("c1-lw-weg", "El camino que no tomaste", "Contar una decisión y lo que podría haber sido.", "🧭", [
      v("Ich stehe an einer Weggabelung.", "Estoy en una encrucijada.", "🍴", "Ich stehe an einer Weggabelung. Links wird es sicher, rechts wird es interessant.", "Estoy en una encrucijada. A la izquierda es seguro, a la derecha es interesante."),
      v("Der Zug ist abgefahren.", "Ese tren ya pasó.", "🚂", "Der Zug ist abgefahren. Zum Glück gibt es auch Busse.", "Ese tren ya pasó. Por suerte también hay colectivos.", "Figurado: ya es tarde para eso."),
      v("Ich habe alles auf eine Karte gesetzt.", "Me jugué todo a una sola carta.", "🃏", "Ich habe alles auf eine Karte gesetzt. Es war leider eine Speisekarte.", "Me jugué todo a una sola carta. Lamentablemente era un menú.", "«die Karte» = carta de naipes, mapa, menú o entrada."),
      v("Rückblickend war es die beste Entscheidung.", "Mirando hacia atrás, fue la mejor decisión.", "🔙", "Rückblickend war es die beste Entscheidung. Damals habe ich trotzdem drei Tage geweint.", "Mirando hacia atrás, fue la mejor decisión. En su momento igual lloré tres días."),
      v("Was wäre gewesen, wenn ich geblieben wäre?", "¿Qué habría pasado si me hubiera quedado?", "💭", "Was wäre gewesen, wenn ich geblieben wäre? Vermutlich würde ich jetzt fragen, was hinter dem Berg liegt.", "¿Qué habría pasado si me hubiera quedado? Seguramente ahora me preguntaría qué hay detrás de la montaña."),
      v("Ich habe es nie bereut.", "Nunca me arrepentí.", "🌻", "Ich habe es nie bereut. Nur die Frisur von damals.", "Nunca me arrepentí. Solo del peinado de entonces."),
    ], [
      cz("Ich habe alles auf eine ___ gesetzt.", "Me jugué todo a una sola carta.", ["Karte", "Kasse", "Katze", "Kante"], "Karte", "Expresión fija."),
      cz("Was wäre gewesen, wenn ich geblieben ___?", "¿Qué habría pasado si me hubiera quedado?", ["wäre", "hätte", "würde", "war"], "wäre", "«bleiben» forma el perfecto con «sein»."),
      cz("Der Zug ist ___.", "Ese tren ya pasó.", ["abgefahren", "abgefallen", "angefahren", "erfahren"], "abgefahren", "Figurado: ya es tarde."),
      cz("Ich habe es nie ___.", "Nunca me arrepentí.", ["bereut", "bereit", "berührt", "beruhigt"], "bereut", "«bereuen» = arrepentirse de."),
      { kind: "build", es: "Estoy en una encrucijada", answer: "Ich stehe an einer Weggabelung", extra: ["auf", "einem", "liege"] },
      { kind: "write", es: "Decí que, mirando hacia atrás, fue la mejor decisión.", references: ["Rückblickend war es die beste Entscheidung", "Es war rückblickend die beste Entscheidung"] },
      { kind: "dictation", de: "Was wäre gewesen, wenn ich geblieben wäre", es: "¿Qué habría pasado si me hubiera quedado?" },
      { kind: "speak", de: "Rückblickend war es die beste Entscheidung", es: "Mirando hacia atrás, fue la mejor decisión" },
    ], "El reencuentro", "Dos antiguos novios se cruzan en una estación", [
      ["m", "Karl", "Eva? Nach dreißig Jahren! Damals in Lissabon habe ich zwei Stunden auf dich gewartet.", "¿Eva? ¡Después de treinta años! Aquella vez en Lisboa te esperé dos horas."],
      ["f", "Eva", "Ich auch. Am anderen Bahnhof.", "Yo también. En la otra estación."],
      ["m", "Karl", "Was wäre gewesen, wenn wir uns gefunden hätten?", "¿Qué habría pasado si nos hubiéramos encontrado?"],
      ["f", "Eva", "Wir hätten uns bestimmt über den Weg gestritten.", "Seguro que nos habríamos peleado por el camino."],
      ["m", "Karl", "Mein Zug fährt um zehn. Und deiner?", "Mi tren sale a las diez. ¿Y el tuyo?"],
      ["f", "Eva", "Der ist gerade abgefahren. Kaffee?", "Acaba de irse. ¿Un café?"],
    ], [
      ch("¿Por qué no se encontraron en Lisboa?", ["Cada uno esperó en una estación distinta", "Eva no viajó", "Karl llegó tarde", "Se pelearon"], "«Am anderen Bahnhof»"),
      ch("¿Qué hace Eva al final?", ["Lo invita a tomar algo", "Se va corriendo", "Lo reta", "Compra un pasaje"], "«Kaffee?»"),
      tf("Eva cree que habrían sido una pareja sin conflictos.", false, "«Wir hätten uns bestimmt über den Weg gestritten»"),
    ], ["Para hablar del camino no tomado se usa el Konjunktiv II del pasado: «Was wäre gewesen, wenn ich geblieben wäre?». Los verbos que hacen el perfecto con «sein» llevan «wäre»; los demás, «hätte»: «…wenn ich Ja gesagt hätte».", "Si la consecuencia llega hasta hoy, se mezclan los tiempos: «Wenn ich geblieben wäre, würde ich jetzt dort arbeiten»."], []),
  ], "Sos un/a viejo/a amigo/a alemán/a del usuario. Tuteás (du). Te ofrecieron un trabajo en otro continente y tenés que contestar mañana. Dudás de todo, pedís consejo y le preguntás por las grandes decisiones de su vida.", "Gut, dass du da bist. Ich muss mich bis morgen entscheiden, und ich habe seit drei Nächten nicht geschlafen.", "Qué bueno que estés acá. Tengo que decidirme para mañana y hace tres noches que no duermo."),

  unit("denkfallen-c1", "Trampas del pensamiento", "🧠", "C1", "Detectar errores de razonamiento, propios y ajenos.", [
    lesson("c1-df-schluss", "El gallo y el sol", "Señalar un razonamiento defectuoso con cortesía.", "🐓", [
      v("Das ist ein Trugschluss.", "Es una conclusión falsa.", "🪤", "Das ist ein Trugschluss. Der Hahn kräht, aber er macht nicht die Sonne an.", "Es una conclusión falsa. El gallo canta, pero no es el que prende el sol."),
      v("Du vergleichst Äpfel mit Birnen.", "Estás comparando peras con manzanas.", "🍐", "Du vergleichst Äpfel mit Birnen. Und beide mit deinem Exmann.", "Estás comparando peras con manzanas. Y a las dos con tu exmarido."),
      v("Da ist der Wunsch der Vater des Gedankens.", "Ahí el deseo te hace ver lo que querés.", "🌈", "Da ist der Wunsch der Vater des Gedankens. Nein, die Waage ist nicht kaputt.", "Ahí el deseo te hace ver lo que querés. No, la balanza no está rota.", "Refrán: uno cree algo porque quisiera que fuera verdad."),
      v("Einmal ist keinmal.", "Una vez no cuenta.", "1️⃣", "Einmal ist keinmal. Sagt er seit elf Jahren.", "Una vez no cuenta. Lo dice hace once años."),
      v("Ausnahmen bestätigen die Regel.", "La excepción confirma la regla.", "🦩", "Ausnahmen bestätigen die Regel. Der Flamingo im Hühnerstall nickt.", "La excepción confirma la regla. El flamenco del gallinero asiente."),
      v("Das leuchtet mir nicht ein.", "Eso no me cierra.", "💡", "Das leuchtet mir nicht ein. Vielleicht sollte jemand das Licht anmachen.", "Eso no me cierra. Quizás alguien debería prender la luz.", "«einleuchten» + dativo, separable: resultar convincente."),
    ], [
      cz("Du vergleichst Äpfel mit ___.", "Estás comparando peras con manzanas.", ["Birnen", "Bienen", "Bergen", "Bären"], "Birnen", "Expresión fija."),
      cz("Da ist der ___ der Vater des Gedankens.", "Ahí el deseo te hace ver lo que querés.", ["Wunsch", "Wurst", "Wind", "Wald"], "Wunsch", "«der Wunsch» = el deseo."),
      cz("Das leuchtet ___ nicht ein.", "Eso no me cierra.", ["mir", "mich", "ich", "mein"], "mir", "«einleuchten» + dativo."),
      cz("Ausnahmen ___ die Regel.", "La excepción confirma la regla.", ["bestätigen", "bestellen", "bestrafen", "bestehen"], "bestätigen", "«bestätigen» = confirmar."),
      { kind: "build", es: "Ahí el deseo te hace ver lo que querés", answer: "Da ist der Wunsch der Vater des Gedankens", extra: ["dem", "denken", "wünschen"] },
      { kind: "write", es: "Decí que es una conclusión falsa.", references: ["Das ist ein Trugschluss", "Das ist doch ein Trugschluss"] },
      { kind: "dictation", de: "Das leuchtet mir nicht ein", es: "Eso no me cierra" },
      { kind: "speak", de: "Du vergleichst Äpfel mit Birnen", es: "Estás comparando peras con manzanas" },
    ], "La piedra contra los tigres", "Una mujer y su vecino en el jardín", [
      ["m", "Herr Roth", "Dieser Stein hält Tiger fern.", "Esta piedra mantiene alejados a los tigres."],
      ["f", "Mia", "Herr Roth, das ist ein Trugschluss.", "Señor Roth, eso es una conclusión falsa."],
      ["m", "Herr Roth", "Sehen Sie hier irgendwo einen Tiger?", "¿Ve algún tigre por acá?"],
      ["f", "Mia", "Nein.", "No."],
      ["m", "Herr Roth", "Na also. Zwanzig Euro.", "Ahí tiene. Veinte euros."],
      ["f", "Mia", "Hätten Sie auch einen gegen Vertreter?", "¿No tendría también una contra vendedores?"],
    ], [
      ch("¿Cuál es la trampa del argumento?", ["Tampoco habría tigres sin la piedra", "La piedra es falsa", "El tigre está escondido", "El precio es alto"], "En ese jardín nunca hubo tigres."),
      ch("¿Qué insinúa Mia al final?", ["Que quiere que él se vaya", "Que le compra dos", "Que tiene miedo", "Que vio un tigre"], "«einen gegen Vertreter»"),
      tf("Herr Roth acepta que su razonamiento es malo.", false, "«Na also. Zwanzig Euro»"),
    ], ["Para señalar un error de lógica sin pelear, hablá del argumento y no de la persona: «Das leuchtet mir nicht ein» (no me convence) es más suave que «Das ist falsch». «Das ist ein Trugschluss» es claro y neutro.", "Un clásico: que dos cosas pasen juntas («Korrelation») no significa que una cause la otra («Kausalität»). Seguro que lo vas a leer en cualquier debate alemán sobre estudios."], []),
  ], "Sos un/a vendedor/a alemán/a de productos milagrosos. Tratás de usted. Usás argumentos tramposos (todos lo compran, a mi primo le funcionó, solo hoy). El usuario tiene que descubrir la trampa. Si la descubre, lo admitís y probás con otra.", "Guten Tag! Neun von zehn Königen trinken diesen Tee. Und wie alt sind Sie?", "¡Buen día! Nueve de cada diez reyes toman este té. ¿Y usted cuántos años tiene?"),

  unit("fettnapf-c1", "Meter la pata", "🥾", "C1", "Salir con elegancia de una situación incómoda.", [
    lesson("c1-fn-peinlich", "Que me trague la tierra", "Reparar un momento incómodo sin empeorarlo.", "🫢", [
      v("Da bin ich ins Fettnäpfchen getreten.", "Ahí metí la pata.", "🥣", "Da bin ich ins Fettnäpfchen getreten. Mit beiden Schuhen.", "Ahí metí la pata. Con los dos zapatos.", "Literal: «pisé el tarrito de grasa»."),
      v("Ich wäre am liebsten im Boden versunken.", "Hubiera querido que me tragara la tierra.", "🕳️", "Ich wäre am liebsten im Boden versunken. Aber wir waren im neunten Stock.", "Hubiera querido que me tragara la tierra. Pero estábamos en el noveno piso."),
      v("Das ist mir so herausgerutscht.", "Se me escapó.", "🙊", "Das ist mir so herausgerutscht. Eigentlich wollte ich «lecker» sagen.", "Se me escapó. En realidad quería decir «rico»."),
      v("Vergessen wir das Ganze.", "Olvidémonos de todo.", "🧽", "Vergessen wir das Ganze. Den Fleck auf dem Teppich zuerst.", "Olvidémonos de todo. Primero de la mancha de la alfombra."),
      v("Nichts für ungut!", "¡Sin ofender!", "🙏", "Nichts für ungut! Dein Hund hat einfach mehr Talent.", "¡Sin ofender! Es que tu perro tiene más talento.", "Se dice antes o después de algo que podría molestar."),
      v("Wie komme ich da wieder raus?", "¿Y ahora cómo salgo de esta?", "🚪", "Wie komme ich da wieder raus? Die Tür war gemalt.", "¿Y ahora cómo salgo de esta? La puerta estaba pintada."),
    ], [
      cz("Da bin ich ins ___ getreten.", "Ahí metí la pata.", ["Fettnäpfchen", "Schwimmbad", "Badezimmer", "Restaurant"], "Fettnäpfchen", "Expresión fija."),
      cz("Ich wäre am liebsten im Boden ___.", "Hubiera querido que me tragara la tierra.", ["versunken", "versinken", "versenkt", "versungen"], "versunken", "Participio de «versinken»."),
      cz("Das ist ___ so herausgerutscht.", "Se me escapó.", ["mir", "mich", "ich", "mein"], "mir", "Dativo: a mí se me escapó."),
      cz("Nichts für ___!", "¡Sin ofender!", ["ungut", "gut", "schlecht", "umsonst"], "ungut", "Fórmula fija."),
      { kind: "build", es: "¿Y ahora cómo salgo de esta?", answer: "Wie komme ich da wieder raus", extra: ["raus gehen", "wohin", "ihn"] },
      { kind: "write", es: "Decí que metiste la pata.", references: ["Da bin ich ins Fettnäpfchen getreten", "Ich bin ins Fettnäpfchen getreten"] },
      { kind: "dictation", de: "Ich wäre am liebsten im Boden versunken", es: "Hubiera querido que me tragara la tierra" },
      { kind: "speak", de: "Das ist mir so herausgerutscht", es: "Se me escapó" },
    ], "El cuadro", "Un invitado comenta la decoración", [
      ["m", "Herr Klein", "Das Bild ist ja furchtbar. Hat das ein Kind gemalt?", "Ese cuadro es espantoso. ¿Lo pintó un chico?"],
      ["f", "Frau Beck", "Nein. Ich.", "No. Yo."],
      ["m", "Herr Klein", "Da bin ich wohl ins Fettnäpfchen getreten.", "Me parece que metí la pata."],
      ["f", "Frau Beck", "Es ist ein Porträt von Ihnen, Herr Klein. Zum Geburtstag.", "Es un retrato suyo, señor Klein. Para su cumpleaños."],
      ["m", "Herr Klein", "Jetzt, wo Sie es sagen: Die Nase ist sehr gelungen.", "Ahora que lo dice: la nariz está muy lograda."],
    ], [
      ch("¿Quién pintó el cuadro?", ["Frau Beck", "Un chico", "Herr Klein", "Un artista famoso"], "«Nein. Ich»"),
      ch("¿Por qué es doblemente incómodo?", ["El retratado es él y era un regalo", "El cuadro es carísimo", "Lo rompió", "Hay otros invitados"], "«ein Porträt von Ihnen»"),
      tf("Herr Klein intenta arreglarlo con un elogio.", true, "«Die Nase ist sehr gelungen»"),
    ], ["Cuando metés la pata en alemán, admitirlo rápido funciona mejor que explicar mucho: «Entschuldigung, das ist mir so herausgerutscht». Una explicación larga suele abrir un segundo tarrito de grasa.", "«Nichts für ungut» quita filo a un comentario; no sirve como disculpa seria. Para algo grave se dice «Das tut mir aufrichtig leid»."], []),
  ], "Sos el/la anfitrión/a de una cena elegante en Alemania. Tratás de usted. Pasan cosas incómodas (el usuario confunde nombres, rompe algo, critica un plato que hiciste vos). Reaccionás con cortesía helada y le das la oportunidad de salvar la situación.", "Herzlich willkommen! Ach, Sie haben Blumen mitgebracht. Wussten Sie, dass ich allergisch bin?", "¡Bienvenido! Ah, trajo flores. ¿Sabía que soy alérgica?"),

  unit("erklaeren-c1", "Explicar lo difícil", "🧩", "C1", "Hacer comprensible algo complicado para alguien que no sabe nada del tema.", [
    lesson("c1-ek-laie", "Cayó la ficha", "Explicar con comparaciones y comprobar si te entendieron.", "☎️", [
      v("Stellen Sie sich das wie einen Garten vor.", "Imagíneselo como un jardín.", "🌱", "Stellen Sie sich das wie einen Garten vor. Nur dass hier das Unkraut die Miete zahlt.", "Imagíneselo como un jardín. Solo que acá el yuyo paga el alquiler.", "«sich etwas vorstellen wie» + acusativo: una comparación para explicar."),
      v("Vereinfacht gesagt ist es ein Kühlschrank.", "Simplificando, es una heladera.", "🧊", "Vereinfacht gesagt ist es ein Kühlschrank. Weniger vereinfacht kostet er zwei Millionen.", "Simplificando, es una heladera. Sin simplificar, cuesta dos millones."),
      v("Ich verstehe nur Bahnhof.", "No entiendo nada.", "🚉", "Ich verstehe nur Bahnhof. Und der Zug fährt ohne mich.", "No entiendo nada. Y el tren se va sin mí.", "Literal: «solo entiendo estación»."),
      v("Der springende Punkt ist der Preis.", "La clave de la cuestión es el precio.", "🦘", "Der springende Punkt ist der Preis. Er springt leider nur nach oben.", "La clave de la cuestión es el precio. Lamentablemente solo salta para arriba."),
      v("Das würde hier den Rahmen sprengen.", "Eso excedería lo que podemos tratar acá.", "🖼️", "Das würde hier den Rahmen sprengen. Der Elefant übrigens auch.", "Eso excedería lo que podemos tratar acá. El elefante también, por cierto.", "Literal: «haría explotar el marco»."),
      v("Jetzt ist bei mir der Groschen gefallen.", "Ahora me cayó la ficha.", "🪙", "Jetzt ist bei mir der Groschen gefallen. Man hat es bis in die Küche gehört.", "Ahora me cayó la ficha. Se escuchó hasta en la cocina.", "Los teléfonos y las máquinas funcionaban con un «Groschen», una moneda de diez centavos."),
    ], [
      cz("Stellen Sie ___ das wie einen Garten vor.", "Imagíneselo como un jardín.", ["sich", "euch", "dir", "ihm"], "sich", "«sich vorstellen», forma formal."),
      cz("Der ___ Punkt ist der Preis.", "La clave de la cuestión es el precio.", ["springende", "singende", "spritzende", "sprechende"], "springende", "«der springende Punkt» = lo decisivo."),
      cz("Das würde hier den ___ sprengen.", "Eso excedería lo que podemos tratar acá.", ["Rahmen", "Regen", "Raum", "Rücken"], "Rahmen", "Expresión fija."),
      cz("Jetzt ist bei mir der Groschen ___.", "Ahora me cayó la ficha.", ["gefallen", "gefällt", "gefangen", "gefahren"], "gefallen", "Expresión fija."),
      { kind: "build", es: "Simplificando, es una heladera", answer: "Vereinfacht gesagt ist es ein Kühlschrank", extra: ["vereinfachen", "sagen", "einen"] },
      { kind: "write", es: "Decí que no entendés nada (con la estación).", references: ["Ich verstehe nur Bahnhof", "Ich verstehe hier nur Bahnhof"] },
      { kind: "dictation", de: "Stellen Sie sich das wie einen Garten vor", es: "Imagíneselo como un jardín" },
      { kind: "speak", de: "Jetzt ist bei mir der Groschen gefallen", es: "Ahora me cayó la ficha" },
    ], "La nube", "Un nieto le explica algo a su abuela", [
      ["f", "Oma", "Tim, wo genau ist diese Wolke mit deinen Fotos?", "Tim, ¿dónde está exactamente esa nube con tus fotos?"],
      ["m", "Tim", "Vereinfacht gesagt: in einem fremden Keller voller Computer.", "Simplificando: en un sótano ajeno lleno de computadoras."],
      ["f", "Oma", "Und warum gibst du deine Fotos in einen fremden Keller?", "¿Y por qué ponés tus fotos en un sótano ajeno?"],
      ["m", "Tim", "Damit ich sie nicht verliere.", "Para no perderlas."],
      ["f", "Oma", "Ich habe meine in einer Keksdose. Seit 1956.", "Yo tengo las mías en una lata de galletitas. Desde 1956."],
      ["m", "Tim", "Jetzt ist bei mir der Groschen gefallen, Oma.", "Ahora me cayó la ficha a mí, abuela."],
    ], [
      ch("¿Qué es la nube, según Tim?", ["Un sótano con computadoras", "Un programa", "Una lata", "Un satélite"], "«in einem fremden Keller voller Computer»"),
      ch("¿Quién termina aprendiendo algo?", ["Tim", "La abuela", "El vecino", "Nadie"], "«Jetzt ist bei mir der Groschen gefallen, Oma»"),
      tf("La abuela perdió sus fotos.", false, "«in einer Keksdose. Seit 1956»"),
    ], ["Una buena explicación en alemán sigue tres pasos: una comparación («Stellen Sie sich das wie … vor»), una versión simple («Vereinfacht gesagt …») y lo decisivo («Der springende Punkt ist …»).", "Para comprobar sin ofender, preguntá por tu explicación, no por la inteligencia del otro: «Habe ich das verständlich erklärt?» suena mejor que «Haben Sie das verstanden?»."], []),
  ], "Sos una persona alemana muy curiosa de noventa años. Tratás de usted. Le pedís al usuario que te explique algo moderno o de su profesión (qué es una nube de datos, una inversión, un algoritmo). No entendés las palabras técnicas y pedís ejemplos de la vida diaria.", "Junger Mensch, erklären Sie mir das bitte: Mein Enkel hat seine Fotos in einer Wolke. Was macht er, wenn es regnet?", "Joven, explíqueme esto, por favor: mi nieto tiene sus fotos en una nube. ¿Qué hace cuando llueve?"),

];

const R: Record<string, Lesson> = {
  "lebensweg-c1": reading("Zwei Umschläge", "Leer sobre una mujer que guardó una carta sin abrir.", [], [], "Der zweite Brief",
    ["Mit zweiundzwanzig bekam Anna an einem Morgen zwei Briefe. Im ersten bot man ihr eine Stelle in der Bank ihres Onkels an. Den zweiten, vom Theater in Hamburg, öffnete sie nicht. Sie hatte die Stelle in der Bank schon angenommen und wollte nicht wissen, was sie verpasste. Der Umschlag zog mit ihr um, viermal, und lag schließlich unter den Winterdecken.", "An ihrem sechzigsten Geburtstag fand ihn die Enkelin. «Darf ich?», fragte sie und hatte ihn schon aufgerissen. Anna hielt sich die Ohren zu. Es war eine Absage. Man wünsche ihr für ihren weiteren Weg alles Gute. Eine Weile war es still. Dann lachte Anna, bis ihr die Tränen kamen: Achtunddreißig Jahre lang hatte sie einem Leben nachgetrauert, das es nie gegeben hatte. Am Montag darauf meldete sie sich bei der Theatergruppe im Viertel an. Dort nehmen sie jeden."],
    ["A los veintidós años, Anna recibió dos cartas en una misma mañana. En la primera le ofrecían un puesto en el banco de su tío. La segunda, del teatro de Hamburgo, no la abrió. Ya había aceptado el puesto en el banco y no quería saber qué se perdía. El sobre se mudó con ella cuatro veces y terminó debajo de las frazadas de invierno.", "El día que cumplió sesenta, lo encontró la nieta. «¿Puedo?», preguntó, y ya lo había abierto de un tirón. Anna se tapó los oídos. Era un rechazo. Le deseaban lo mejor para su camino. Durante un rato hubo silencio. Después Anna se rió hasta las lágrimas: durante treinta y ocho años había hecho el duelo por una vida que nunca había existido. El lunes siguiente se anotó en el grupo de teatro del barrio. Ahí aceptan a todo el mundo."],
    [
      ch("¿Por qué no abrió la segunda carta?", ["No quería saber qué se perdía", "La perdió", "Creía que era publicidad", "Se lo prohibió su tío"], "«wollte nicht wissen, was sie verpasste»"),
      ch("¿Qué decía la carta?", ["Que la rechazaban", "Que la contrataban", "Que el teatro cerraba", "Que esperara"], "«Es war eine Absage»"),
      ch("¿Qué hizo Anna después?", ["Se sumó a un grupo de teatro", "Renunció al banco", "Se mudó a Hamburgo", "Quemó la carta"], "«meldete sie sich bei der Theatergruppe im Viertel an»"),
      tf("Anna se deprimió al leer la carta.", false, "«Dann lachte Anna»"),
      tf("La nieta esperó el permiso para abrirla.", false, "«hatte ihn schon aufgerissen»"),
      tf("La carta estuvo cerrada 38 años.", true, "«Achtunddreißig Jahre lang»"),
    ]),
  "denkfallen-c1": reading("Die Glückssocken", "Leer sobre un arquero y sus medias.", [], [], "Elf Siege",
    ["Jan hatte beim ersten Sieg der Saison zwei verschiedene Socken getragen, eine grüne und eine gestreifte. Seitdem wusch er sie nicht mehr. Die Mannschaft gewann weiter, und in der Umkleide wurde es einsam um ihn. Der Trainer, ein Mathelehrer, erklärte ihm den Trugschluss. Jan nickte und zog die Socken an. Nach dem elften Sieg trug sogar der Mathelehrer eine grüne.", "Vor dem Finale wusch seine Mutter die Socken, aus Mitleid mit der Straße. Jan war verzweifelt. Er hielt trotzdem jeden Ball, auch den letzten. «Siehst du», sagte die Mutter, «es lag nie an den Socken.» Jan dachte lange nach. Dann bat er sie, ab jetzt vor jedem Spiel zu waschen, und zwar genau um diese Uhrzeit und mit demselben Waschmittel."],
    ["En la primera victoria de la temporada, Jan había usado dos medias distintas, una verde y una rayada. Desde entonces no las lavó más. El equipo siguió ganando, y en el vestuario se fue quedando solo. El entrenador, un profesor de matemática, le explicó la conclusión falsa. Jan asintió y se puso las medias. Después de la undécima victoria, hasta el profesor de matemática llevaba una verde.", "Antes de la final, su madre lavó las medias, por compasión con la cuadra. Jan estaba desesperado. Igual atajó todas las pelotas, también la última. «¿Ves?», dijo la madre, «nunca fue por las medias». Jan lo pensó un buen rato. Después le pidió que de ahora en más lavara antes de cada partido, exactamente a esa hora y con el mismo jabón."],
    [
      ch("¿Por qué Jan no lavaba las medias?", ["Creía que traían suerte", "No tenía lavarropas", "Le gustaba el olor", "Se lo pidió el entrenador"], "Las llevaba en la primera victoria."),
      ch("¿Qué demuestra la final?", ["Que las medias no influían", "Que las medias traían suerte", "Que Jan juega mal", "Que la madre tenía mala suerte"], "«es lag nie an den Socken»"),
      ch("¿Qué aprendió Jan?", ["Nada: cambió una superstición por otra", "Que la lógica gana", "Que hay que lavar siempre", "Que su madre mentía"], "«mit demselben Waschmittel»"),
      tf("El entrenador, a pesar de saber de lógica, también cayó.", true, "«trug sogar der Mathelehrer eine grüne»"),
      tf("El equipo perdió la final.", false, "«Er hielt trotzdem jeden Ball»"),
      tf("La madre lavó las medias por accidente.", false, "«aus Mitleid mit der Straße»"),
    ]),
  "fettnapf-c1": reading("Der falsche Geburtstag", "Leer sobre un discurso en la fiesta equivocada.", [], [], "Saal B",
    ["Ole hatte die Rede für seinen Kollegen drei Wochen lang geübt. Er kam zu spät, riss die Tür auf und legte sofort los. «Du alter Fuchs!», rief er. «Ohne dich wäre unser Leben viel langweiliger!» Achtzig Menschen in Schwarz drehten sich um. Vorn stand kein Kollege, sondern ein Foto mit Blumen. Der Geburtstag war in Saal A.", "Er wäre am liebsten im Boden versunken. Er murmelte eine Entschuldigung und ging rückwärts zur Tür. Da stand in der ersten Reihe eine alte Frau auf. «Bitte bleiben Sie», sagte sie. «Den ganzen Vormittag haben wir gehört, wie fleißig er war. Endlich sagt jemand die Wahrheit.» Also blieb Ole. Er hörte Geschichten über einen Mann, den er nie getroffen hatte, und lachte mit. Zum Geburtstag kam er erst beim Kaffee. Die Rede hielt er dort nicht mehr. Er habe sie, sagte er, schon dem Richtigen gehalten."],
    ["Ole había practicado el discurso para su colega durante tres semanas. Llegó tarde, abrió la puerta de golpe y arrancó de inmediato. «¡Viejo zorro!», gritó. «¡Sin vos, nuestra vida sería mucho más aburrida!». Ochenta personas de negro se dieron vuelta. Adelante no había ningún colega, sino una foto con flores. El cumpleaños era en el salón A.", "Hubiera querido que lo tragara la tierra. Murmuró una disculpa y fue hacia la puerta caminando para atrás. Entonces, en la primera fila, se levantó una mujer mayor. «Quédese, por favor», dijo. «Toda la mañana escuchamos lo trabajador que era. Por fin alguien dice la verdad». Así que Ole se quedó. Escuchó historias de un hombre al que nunca había conocido, y se rió con los demás. Al cumpleaños llegó recién a la hora del café. Allá ya no dio el discurso. Ya se lo había dado, dijo, a la persona indicada."],
    [
      ch("¿Dónde dio Ole el discurso?", ["En un funeral", "En el cumpleaños de su colega", "En una oficina", "En un casamiento"], "«Achtzig Menschen in Schwarz»"),
      ch("¿Cómo reaccionó la mujer mayor?", ["Le pidió que se quedara", "Lo echó", "Lloró", "Llamó a seguridad"], "«Bitte bleiben Sie»"),
      ch("¿Por qué le gustó el discurso?", ["Mostraba al muerto como era", "Era muy formal", "Era corto", "Conocía a Ole"], "«Endlich sagt jemand die Wahrheit»"),
      tf("Ole conocía al difunto.", false, "«einen Mann, den er nie getroffen hatte»"),
      tf("Ole repitió el discurso en el cumpleaños.", false, "«Die Rede hielt er dort nicht mehr»"),
      tf("Ole había practicado bastante.", true, "«drei Wochen lang geübt»"),
    ]),
  "erklaeren-c1": reading("Die Anleitung für Großvater", "Leer sobre un ingeniero que tuvo que escribir para su abuelo.", [], [], "Seite eins",
    ["Herr Said hatte Maschinen entworfen, die auf dem Mars landeten. Seine Anleitungen umfassten vierhundert Seiten, und Fachleute lobten sie. Dann schenkte er seinem Großvater eine Kaffeemaschine und schrieb ihm eine kurze Erklärung, nur zwölf Seiten. Eine Woche später trank der alte Mann noch immer Tee. «Sehr interessant», sagte er. «Vor allem das Kapitel über den Druck.»", "Herr Said strich und strich. Aus zwölf Seiten wurden sechs, dann eine. Es war schwerer als der Mars. Er merkte, dass er manche Wörter seit Jahren benutzte, ohne sie erklären zu können. Schließlich klebte er drei Zettel an die Maschine: «Wasser hier», «Kaffee da», «Knopf». Am Sonntag roch es in der Küche nach Espresso. Der Großvater hatte einen vierten Zettel dazugeklebt: «Zwei Tassen.» Seitdem beginnt jede Anleitung von Herrn Said mit einer Seite, auf der nur steht, für wen sie ist."],
    ["El señor Said había diseñado máquinas que aterrizaban en Marte. Sus manuales tenían cuatrocientas páginas, y los especialistas los elogiaban. Después le regaló a su abuelo una cafetera y le escribió una explicación corta, de solo doce páginas. Una semana más tarde, el viejo seguía tomando té. «Muy interesante», dijo. «Sobre todo el capítulo de la presión».", "El señor Said tachó y tachó. De doce páginas quedaron seis, después una. Fue más difícil que Marte. Se dio cuenta de que usaba algunas palabras hacía años sin poder explicarlas. Al final pegó tres papelitos en la máquina: «Agua acá», «Café ahí», «Botón». El domingo la cocina olía a expreso. El abuelo había agregado un cuarto papelito: «Dos tazas». Desde entonces, todos los manuales del señor Said empiezan con una página que solo dice para quién son."],
    [
      ch("¿Por qué el abuelo seguía tomando té?", ["No entendió las instrucciones", "No le gusta el café", "La máquina estaba rota", "Era más sano"], "Las doce páginas eran demasiado técnicas para él."),
      ch("¿Qué descubrió Herr Said al simplificar?", ["Que no sabía explicar algunas palabras", "Que la máquina era mala", "Que su abuelo era ingeniero", "Que Marte es fácil"], "«ohne sie erklären zu können»"),
      ch("¿Qué agregó el abuelo?", ["Un papelito con una invitación", "Una queja", "Un dibujo", "Una firma"], "«Zwei Tassen»"),
      tf("Simplificar fue más fácil que diseñar para Marte.", false, "«Es war schwerer als der Mars»"),
      tf("Hoy sus manuales empiezan por el lector.", true, "«für wen sie ist»"),
      tf("La versión final tenía doce páginas.", false, "«drei Zettel»"),
    ]),
};

const P: Record<string, Lesson> = {
  "lebensweg-c1": practice("las decisiones", "Repasar caminos y arrepentimientos con situaciones nuevas.", [
      pcz("Wenn wir früher gegangen ___, hätten wir den Bus bekommen.", "Si hubiéramos salido antes, habríamos alcanzado el colectivo.", ["wären", "hätten", "würden", "waren"], "wären", "«gehen» con «sein» → «wären»."),
      pcz("Sie setzte alles auf eine ___.", "Se jugó todo a una sola carta.", ["Karte", "Kasse", "Katze", "Küste"], "Karte", "Expresión fija."),
      pcz("Er hat den Umzug nie ___.", "Nunca se arrepintió de la mudanza.", ["bereut", "bereit", "berichtet", "bereist"], "bereut", "«bereuen» + acusativo, sin preposición."),
      qz("Un amigo quiere inscribirse en un curso que cerró ayer. ¿Qué le decís?", ["Der Zug ist abgefahren.", "Ich habe es nie bereut.", "Das bleibt unter uns.", "Damit komme ich zum Schluss."], "Der Zug ist abgefahren.", "Ya es tarde."),
      { kind: "build", es: "Nunca me arrepentí", answer: "Ich habe es nie bereut", extra: ["bin", "bereuen", "ihm"] },
      { kind: "write", es: "Decí que estás en una encrucijada.", references: ["Ich stehe an einer Weggabelung", "Jetzt stehe ich an einer Weggabelung"] },
      { kind: "dictation", de: "Rückblickend war es die beste Entscheidung", es: "Mirando hacia atrás, fue la mejor decisión" },
      { kind: "speak", de: "Was wäre gewesen, wenn ich geblieben wäre", es: "¿Qué habría pasado si me hubiera quedado?" },
    ], "El tatuaje", "Un hijo le muestra algo a su madre", [
      ["m", "Tim", "Mama, ich habe es nie bereut, dich als Mutter zu haben.", "Mamá, nunca me arrepentí de tenerte de madre."],
      ["f", "Helga", "Was hast du angestellt?", "¿Qué hiciste?"],
      ["m", "Tim", "Rückblickend hätte ich vielleicht das Wort prüfen sollen.", "Mirando hacia atrás, quizás tendría que haber revisado la palabra."],
      ["f", "Helga", "Auf deinem Arm steht «Freihiet».", "En el brazo te dice «libretad»."],
      ["m", "Tim", "Der Zug ist abgefahren.", "Ese tren ya pasó."],
    ], [
      ch("¿Qué salió mal?", ["El tatuaje tiene un error", "El tatuaje es muy grande", "Se rompió el brazo", "Perdió el tren"], "«Auf deinem Arm steht «Freihiet»»"),
      ch("¿Cómo sospecha Helga que pasó algo?", ["Por el halago inesperado", "Por un ruido", "Por una foto", "Porque la llamaron"], "«Was hast du angestellt?»"),
      tf("Tim cree que todavía se puede corregir.", false, "«Der Zug ist abgefahren»"),
    ]),
  "denkfallen-c1": practice("los razonamientos", "Repasar cómo se discute un argumento con situaciones nuevas.", [
      pcz("Dein Argument leuchtet ___ ein.", "Tu argumento nos convence.", ["uns", "wir", "unser", "unsere"], "uns", "«einleuchten» + dativo."),
      pcz("Das eine hat mit dem anderen nichts zu ___.", "Una cosa no tiene nada que ver con la otra.", ["tun", "machen", "gehen", "haben"], "tun", "«zu tun haben mit»."),
      pcz("Der Hahn kräht, also geht die Sonne auf: ein typischer ___.", "El gallo canta, entonces sale el sol: una típica conclusión falsa.", ["Trugschluss", "Anschluss", "Verschluss", "Beschluss"], "Trugschluss", "«trügen» = engañar."),
      qz("Tu primo dice que va a ganar la lotería porque lo soñó. ¿Qué le decís?", ["Da ist der Wunsch der Vater des Gedankens.", "Einmal ist keinmal.", "Ich habe es nie bereut.", "Darf ich kurz ausholen?"], "Da ist der Wunsch der Vater des Gedankens.", "Cree lo que le gustaría que pasara."),
      { kind: "build", es: "La excepción confirma la regla", answer: "Ausnahmen bestätigen die Regel", extra: ["der", "Ausnahme", "bestätigt"] },
      { kind: "write", es: "Decile a alguien que está comparando peras con manzanas.", references: ["Du vergleichst Äpfel mit Birnen", "Da vergleichst du Äpfel mit Birnen"] },
      { kind: "dictation", de: "Das ist ein Trugschluss", es: "Es una conclusión falsa" },
      { kind: "speak", de: "Einmal ist keinmal", es: "Una vez no cuenta" },
    ], "La dieta", "Una doctora y su paciente", [
      ["m", "Herr Klein", "Mein Großvater hat geraucht und wurde sechsundneunzig.", "Mi abuelo fumaba y llegó a los noventa y seis."],
      ["f", "Frau Winter", "Ausnahmen bestätigen die Regel.", "La excepción confirma la regla."],
      ["m", "Herr Klein", "Mein Onkel auch.", "Mi tío también."],
      ["f", "Frau Winter", "Hat er auch geraucht?", "¿También fumaba?"],
      ["m", "Herr Klein", "Nein, er ist sechsundneunzig. Er war Gärtner.", "No, tiene noventa y seis. Era jardinero."],
      ["f", "Frau Winter", "Dann pflanzen Sie etwas, Herr Klein.", "Entonces plante algo, señor Klein."],
    ], [
      ch("¿Qué quiere justificar Herr Klein?", ["Seguir fumando", "Hacer dieta", "Mudarse", "Dejar el jardín"], "«Mein Großvater hat geraucht»"),
      ch("¿Qué le aconseja la doctora?", ["Plantar algo", "Fumar menos", "Visitar al tío", "Dormir más"], "«Dann pflanzen Sie etwas»"),
      tf("El tío de Herr Klein también fumaba.", false, "«Hat er auch geraucht?» «Nein»"),
    ]),
  "fettnapf-c1": practice("las situaciones incómodas", "Repasar cómo se sale de un papelón con situaciones nuevas.", [
      pcz("Der Name ist ___ einfach herausgerutscht.", "El nombre se le escapó (a ella).", ["ihr", "sie", "ihre", "ihren"], "ihr", "Dativo."),
      pcz("Er ist schon wieder ins Fettnäpfchen ___.", "Volvió a meter la pata.", ["getreten", "gefallen", "tritt", "treten"], "getreten", "Participio de «treten»."),
      pcz("Sie wäre am ___ im Boden versunken.", "Ella hubiera querido que la tragara la tierra.", ["liebsten", "lieber", "besten", "liebste"], "liebsten", "Superlativo de «gern»."),
      qz("Le dijiste a un amigo que baila como un armario. ¿Cómo suavizás?", ["Nichts für ungut!", "Mein aufrichtiges Beileid.", "Da ist nichts dran.", "Einmal ist keinmal."], "Nichts für ungut!", "= ¡Sin ofender!"),
      { kind: "build", es: "Hubiera querido que me tragara la tierra", answer: "Ich wäre am liebsten im Boden versunken", extra: ["den", "versinken", "hätte"] },
      { kind: "write", es: "Proponé que se olviden de todo.", references: ["Vergessen wir das Ganze", "Vergessen wir einfach das Ganze"] },
      { kind: "dictation", de: "Da bin ich ins Fettnäpfchen getreten", es: "Ahí metí la pata" },
      { kind: "speak", de: "Wie komme ich da wieder raus", es: "¿Y ahora cómo salgo de esta?" },
    ], "La futura abuela", "Una visita en una casa ajena", [
      ["m", "Tom", "Ihr Bart steht Ihnen gut!", "¡Le queda bien la barba!"],
      ["f", "Helga", "Das ist ein Schal, junger Mann.", "Es una bufanda, joven."],
      ["m", "Tom", "Entschuldigung! Ich habe meine Brille verloren.", "¡Perdón! Perdí los anteojos."],
      ["f", "Helga", "Sie liegt in der Suppe.", "Están en la sopa."],
      ["m", "Tom", "Vergessen wir das Ganze. Was gibt es als Nachtisch?", "Olvidémonos de todo. ¿Qué hay de postre?"],
    ], [
      ch("¿Con qué confundió Tom la bufanda?", ["Con una barba", "Con un gato", "Con un sombrero", "Con una sopa"], "«Ihr Bart steht Ihnen gut!»"),
      ch("¿Dónde estaban los anteojos?", ["En la sopa", "En el postre", "En el bolsillo", "En el auto"], "«Sie liegt in der Suppe»"),
      tf("Tom se va avergonzado.", false, "«Was gibt es als Nachtisch?»"),
    ]),
  "erklaeren-c1": practice("las explicaciones", "Repasar cómo se aclara algo con situaciones nuevas.", [
      pcz("Stell ___ das Netz wie eine Straße vor.", "Imaginate la red como una calle.", ["dir", "dich", "du", "sich"], "dir", "«sich etwas vorstellen»: con «du», dativo «dir»."),
      pcz("___ gesagt: Es ist kaputt.", "Simplificando: está roto.", ["Vereinfacht", "Vereinfachen", "Einfachheit", "Vereinfache"], "Vereinfacht", "Participio + «gesagt»."),
      pcz("Endlich ist bei ihr der ___ gefallen.", "Por fin le cayó la ficha.", ["Groschen", "Knochen", "Kuchen", "Kragen"], "Groschen", "Expresión fija."),
      qz("En tu presentación te preguntan algo larguísimo de contestar. ¿Qué decís?", ["Das würde hier den Rahmen sprengen.", "Ich verstehe nur Bahnhof.", "Das bleibt unter uns.", "Nichts für ungut!"], "Das würde hier den Rahmen sprengen.", "Excede el tema, lo decís con elegancia."),
      { kind: "build", es: "La clave de la cuestión es el precio", answer: "Der springende Punkt ist der Preis", extra: ["springen", "Punkte", "dem"] },
      { kind: "write", es: "Decí, simplificando, que es una heladera.", references: ["Vereinfacht gesagt ist es ein Kühlschrank", "Es ist, vereinfacht gesagt, ein Kühlschrank"] },
      { kind: "dictation", de: "Das würde hier den Rahmen sprengen", es: "Eso excedería lo que podemos tratar acá" },
      { kind: "speak", de: "Ich verstehe nur Bahnhof", es: "No entiendo nada" },
    ], "El mecánico", "Una clienta en un taller", [
      ["m", "Ole", "Die Lambdasonde liefert falsche Werte an das Steuergerät.", "La sonda lambda le manda valores erróneos a la unidad de control."],
      ["f", "Eva", "Ich verstehe nur Bahnhof.", "No entiendo nada."],
      ["m", "Ole", "Stellen Sie sich vor, das Auto hat Schnupfen und riecht nichts.", "Imagínese que el auto está resfriado y no huele nada."],
      ["f", "Eva", "Ach so! Und was kostet das Taschentuch?", "¡Ah! ¿Y cuánto cuesta el pañuelo?"],
      ["m", "Ole", "Dreihundert Euro.", "Trescientos euros."],
    ], [
      ch("¿Con qué compara Ole la falla?", ["Con un resfrío", "Con un pañuelo", "Con un tren", "Con una estación"], "«das Auto hat Schnupfen»"),
      ch("¿Qué muestra la pregunta de Eva?", ["Que entendió la comparación", "Que está resfriada", "Que no entendió nada", "Que quiere irse"], "«was kostet das Taschentuch?»"),
      tf("La primera explicación fue clara para Eva.", false, "«Ich verstehe nur Bahnhof»"),
    ]),
};

const L: Record<string, Lesson> = {
  "lebensweg-c1": listening("una mujer que cambió de vida", "Seguir una entrevista larga sobre empezar de nuevo.", "En un faro", "Un periodista visita a una exabogada", [
      ["m", "Herr Said", "Frau Lenz, Sie waren Anwältin in Frankfurt. Jetzt leben Sie auf einem Leuchtturm.", "Señora Lenz, usted era abogada en Fráncfort. Ahora vive en un faro."],
      ["f", "Frau Lenz", "Der Weg zur Arbeit hat sich von einer Stunde auf neunzig Stufen verkürzt.", "El viaje al trabajo se acortó de una hora a noventa escalones."],
      ["m", "Herr Said", "Wann haben Sie sich entschieden?", "¿Cuándo se decidió?"],
      ["f", "Frau Lenz", "In einer Sitzung über Bürostühle. Sie dauerte vier Stunden.", "En una reunión sobre sillas de oficina. Duró cuatro horas."],
      ["m", "Herr Said", "Was hat Ihre Familie gesagt?", "¿Qué dijo su familia?"],
      ["f", "Frau Lenz", "Mein Bruder meinte, ich setze alles auf eine Karte. Er hatte recht.", "Mi hermano dijo que me jugaba todo a una sola carta. Tenía razón."],
      ["m", "Herr Said", "Hatten Sie nie Zweifel?", "¿Nunca tuvo dudas?"],
      ["f", "Frau Lenz", "Im ersten Winter jede Nacht. Ich habe sogar die Bürostühle vermisst.", "El primer invierno, todas las noches. Hasta extrañé las sillas de oficina."],
      ["m", "Herr Said", "Und warum sind Sie geblieben?", "¿Y por qué se quedó?"],
      ["f", "Frau Lenz", "Im März kam ein Fischer und bedankte sich für das Licht. In Frankfurt hatte sich nie jemand bedankt.", "En marzo vino un pescador y me agradeció la luz. En Fráncfort nunca nadie me había agradecido."],
      ["m", "Herr Said", "Was raten Sie Leuten, die an einer Weggabelung stehen?", "¿Qué les aconseja a los que están en una encrucijada?"],
      ["f", "Frau Lenz", "Fragen Sie nicht, was sicherer ist. Fragen Sie, worüber Sie sich in zehn Jahren ärgern würden.", "No pregunten qué es más seguro. Pregúntense qué les daría bronca dentro de diez años."],
    ], [
      ch("¿Cuándo tomó la decisión?", ["En una reunión interminable", "En unas vacaciones", "Al ganar un juicio", "En un sueño"], "«In einer Sitzung über Bürostühle»"),
      ch("¿Cómo fue el primer invierno?", ["Lleno de dudas", "Muy feliz", "Muy corto", "Lo pasó en Fráncfort"], "«Im ersten Winter jede Nacht»"),
      ch("¿Qué la convenció de quedarse?", ["El agradecimiento de un pescador", "El sueldo", "Su hermano", "La vista"], "«bedankte sich für das Licht»"),
      ch("¿Qué pregunta recomienda hacerse?", ["Qué lamentarías en diez años", "Qué es más seguro", "Qué opina la familia", "Cuánto se gana"], "«worüber Sie sich in zehn Jahren ärgern würden»"),
      tf("Ahora tarda más en llegar al trabajo.", false, "«von einer Stunde auf neunzig Stufen verkürzt»"),
      tf("Su hermano le había advertido el riesgo.", true, "«ich setze alles auf eine Karte»"),
    ]),
  "denkfallen-c1": listening("un juego sobre nuestros errores", "Seguir una conversación larga sobre cómo nos engañamos.", "En un programa de radio", "Una matemática pone a prueba a un conductor", [
      ["f", "Frau Aydin", "Ich werfe eine Münze. Fünfmal kam Kopf. Was kommt jetzt?", "Tiro una moneda. Cinco veces salió cara. ¿Qué sale ahora?"],
      ["m", "Herr Neumann", "Zahl natürlich. Die ist längst überfällig.", "Ceca, por supuesto. Hace rato que le toca."],
      ["f", "Frau Aydin", "Die Münze hat kein Gedächtnis, Herr Neumann.", "La moneda no tiene memoria, señor Neumann."],
      ["m", "Herr Neumann", "Aber es fühlt sich so an!", "¡Pero se siente así!"],
      ["f", "Frau Aydin", "Genau davon leben die Casinos.", "De eso justamente viven los casinos."],
      ["m", "Herr Neumann", "Stellen Sie mir noch eine Frage. Diesmal passe ich auf.", "Hágame otra pregunta. Esta vez voy a prestar atención."],
      ["f", "Frau Aydin", "Halten Sie sich für einen besseren Autofahrer als die meisten?", "¿Se considera mejor conductor que la mayoría?"],
      ["m", "Herr Neumann", "Selbstverständlich.", "Desde luego."],
      ["f", "Frau Aydin", "Das sagen fast alle. Und das kann rechnerisch kaum stimmen.", "Eso dicen casi todos. Y matemáticamente difícilmente pueda ser cierto."],
      ["m", "Herr Neumann", "Vielleicht haben Sie nur gute Fahrer gefragt.", "A lo mejor solo les preguntó a buenos conductores."],
      ["f", "Frau Aydin", "Sehr gut! Das wäre tatsächlich ein möglicher Fehler. Sie lernen schnell.", "¡Muy bien! De hecho, ese sería un error posible. Aprende rápido."],
      ["m", "Herr Neumann", "Sehen Sie? Ich bin eben überdurchschnittlich.", "¿Ve? Es que estoy por encima del promedio."],
    ], [
      ch("¿Qué error comete Herr Neumann con la moneda?", ["Cree que «le toca» salir a la ceca", "Cree que está cargada", "Cuenta mal", "No conoce la moneda"], "«Die ist längst überfällig»"),
      ch("¿Qué quiere decir que la moneda no tiene memoria?", ["Que cada tiro es independiente", "Que es nueva", "Que se olvidó", "Que es de un casino"], "Lo anterior no influye en el próximo tiro."),
      ch("¿Por qué no pueden tener razón casi todos los conductores?", ["No todos pueden ser mejores que la mayoría", "Porque mienten", "Porque no tienen auto", "Porque manejan poco"], "«das kann rechnerisch kaum stimmen»"),
      ch("¿Qué objeción inteligente hace él?", ["Que quizás la muestra era parcial", "Que la pregunta es ofensiva", "Que no maneja", "Que no hay datos"], "«Vielleicht haben Sie nur gute Fahrer gefragt»"),
      tf("Al final, Herr Neumann se vuelve modesto.", false, "«Ich bin eben überdurchschnittlich»"),
      tf("Los casinos aprovechan esta sensación.", true, "«Genau davon leben die Casinos»"),
    ]),
  "fettnapf-c1": listening("consejos de un mayordomo", "Seguir una entrevista larga con alguien que vio todos los papelones.", "En un hotel de lujo", "Una periodista entrevista a un jefe de camareros jubilado", [
      ["f", "Frau Lenz", "Herr Brandt, vierzig Jahre im Grand Hotel. Was war der peinlichste Moment?", "Señor Brandt, cuarenta años en el Grand Hotel. ¿Cuál fue el momento más incómodo?"],
      ["m", "Herr Brandt", "Ich habe einer Königin die Garderobe gezeigt. Und sie darin eingeschlossen.", "Le mostré el guardarropa a una reina. Y la dejé encerrada adentro."],
      ["f", "Frau Lenz", "Um Himmels willen! Wie lange?", "¡Santo cielo! ¿Cuánto tiempo?"],
      ["m", "Herr Brandt", "Bis zum Dessert. Alle dachten, sie sei beleidigt gegangen.", "Hasta el postre. Todos pensaron que se había ido ofendida."],
      ["f", "Frau Lenz", "Und wie kamen Sie da wieder raus?", "¿Y cómo salió de esa?"],
      ["m", "Herr Brandt", "Sie meinen, wie kam sie da raus? Sie klopfte. Sehr höflich.", "¿Quiere decir cómo salió ella? Golpeó la puerta. Con mucha educación."],
      ["f", "Frau Lenz", "Hat sie sich beschwert?", "¿Se quejó?"],
      ["m", "Herr Brandt", "Nein. Sie sagte, es sei die ruhigste Stunde ihres Jahres gewesen.", "No. Dijo que había sido la hora más tranquila de su año."],
      ["f", "Frau Lenz", "Was sollte man tun, wenn man ins Fettnäpfchen tritt?", "¿Qué hay que hacer cuando uno mete la pata?"],
      ["m", "Herr Brandt", "Einmal entschuldigen. Nicht fünfmal. Sonst muss der andere Sie trösten.", "Pedir disculpas una vez. No cinco. Si no, el otro tiene que consolarlo a usted."],
      ["f", "Frau Lenz", "Und wenn jemand anderes hineintritt?", "¿Y si la mete otra persona?"],
      ["m", "Herr Brandt", "Dann lässt man eine Gabel fallen. Alle schauen auf die Gabel.", "Entonces uno deja caer un tenedor. Todos miran el tenedor."],
    ], [
      ch("¿Qué le pasó a la reina?", ["Quedó encerrada en el guardarropa", "Se cayó", "Perdió la corona", "Se fue ofendida"], "«sie darin eingeschlossen»"),
      ch("¿Cómo lo tomó ella?", ["Le encantó la tranquilidad", "Se quejó al dueño", "No volvió más", "Lloró"], "«die ruhigste Stunde ihres Jahres»"),
      ch("¿Por qué conviene disculparse una sola vez?", ["Para no cargar al otro con tu culpa", "Para ahorrar tiempo", "Porque nadie escucha", "Por protocolo"], "«Sonst muss der andere Sie trösten»"),
      ch("¿Para qué sirve dejar caer un tenedor?", ["Para distraer a los demás", "Para pedir otro", "Para llamar al mozo", "Para hacer una broma"], "«Alle schauen auf die Gabel»"),
      tf("Los invitados sabían dónde estaba la reina.", false, "«Alle dachten, sie sei beleidigt gegangen»"),
      tf("Herr Brandt sigue trabajando en el hotel.", false, "Es un jefe de camareros jubilado."),
    ]),
  "erklaeren-c1": listening("la profesora que explica todo con comida", "Seguir una conversación larga sobre cómo enseñar.", "En una sala de profesores", "Un profesor principiante pide consejo a una colega con experiencia", [
      ["m", "Ben", "Frau Winter, meine Klasse schläft. Gestern sogar der Hamster.", "Señora Winter, mi clase se duerme. Ayer hasta el hámster."],
      ["f", "Frau Winter", "Was haben Sie denn erklärt?", "¿Y qué explicó?"],
      ["m", "Ben", "Den Aufbau der Erde. Kern, Mantel, Kruste.", "La estructura de la Tierra. Núcleo, manto, corteza."],
      ["f", "Frau Winter", "Bringen Sie morgen ein Ei mit. Schale, Eiweiß, Eigelb.", "Mañana lleve un huevo. Cáscara, clara, yema."],
      ["m", "Ben", "Das ist genial einfach. Ist das nicht zu ungenau?", "Es de una sencillez genial. ¿No es demasiado inexacto?"],
      ["f", "Frau Winter", "Jeder Vergleich hinkt. Der springende Punkt ist, dass man ihn versteht.", "Toda comparación renguea. Lo decisivo es que se entienda."],
      ["m", "Ben", "Und wann sage ich, wo der Vergleich hinkt?", "¿Y cuándo digo dónde renguea la comparación?"],
      ["f", "Frau Winter", "Gleich danach. Fragen Sie die Kinder: Was ist bei der Erde anders als beim Ei?", "Enseguida. Pregúnteles a los chicos: ¿qué tiene la Tierra de distinto con el huevo?"],
      ["m", "Ben", "Dann denken sie selbst weiter.", "Entonces siguen pensando solos."],
      ["f", "Frau Winter", "Eben. Wer nur zuhört, vergisst. Wer widerspricht, lernt.", "Exacto. El que solo escucha se olvida. El que contradice aprende."],
      ["m", "Ben", "Und wenn der Hamster trotzdem schläft?", "¿Y si el hámster igual se duerme?"],
      ["f", "Frau Winter", "Hamster sind nachtaktiv, Ben. Das ist nicht Ihre Schuld.", "Los hámsters son nocturnos, Ben. No es culpa suya."],
    ], [
      ch("¿Con qué se puede comparar la Tierra?", ["Con un huevo", "Con una torta", "Con un hámster", "Con una naranja"], "«Schale, Eiweiß, Eigelb»"),
      ch("¿Qué objeción tiene Ben?", ["Que la comparación es inexacta", "Que es cara", "Que ensucia", "Que ya la usó"], "«Ist das nicht zu ungenau?»"),
      ch("¿Qué hay que hacer después de comparar?", ["Buscar las diferencias con los chicos", "Cambiar de tema", "Tomar un examen", "Comer el huevo"], "«Was ist bei der Erde anders als beim Ei?»"),
      ch("¿Quién aprende más, según Frau Winter?", ["El que contradice", "El que escucha callado", "El que copia", "El que duerme"], "«Wer widerspricht, lernt»"),
      tf("Para ella, hay comparaciones perfectas.", false, "«Jeder Vergleich hinkt»"),
      tf("El hámster duerme de día por naturaleza.", true, "«Hamster sind nachtaktiv»"),
    ]),
};

const T: Record<string, Lesson> = {
  "lebensweg-c1": thema("palabras de las decisiones", "🎲", "Sumar palabras sobre rumbos y cambios.", ["Estas palabras aparecen en biografías y charlas largas."], ["Decidir."], [
    w("die Torschlusspanik", "el pánico a que se haga tarde", "⏰", "Die Torschlusspanik packte ihn beim letzten Croissant.", "El pánico a que se hiciera tarde lo agarró con la última medialuna."),
    w("der Sinneswandel", "el cambio de parecer", "🔄", "Der Sinneswandel kam, als sie den Preis sah.", "El cambio de parecer llegó cuando vio el precio."),
    w("das Hamsterrad", "la rueda del hámster (la rutina sin salida)", "🐹", "Das Hamsterrad dreht sich weiter, auch wenn der Hamster kündigt.", "La rueda del hámster sigue girando, aunque el hámster renuncie."),
  ], [
      cz("Der ___ kam, als sie den Preis sah.", "El cambio de parecer llegó cuando vio el precio.", ["Sinneswandel", "Klimawandel", "Spaziergang", "Sonnenaufgang"], "Sinneswandel", "«der Wandel» = el cambio."),
      cz("Die ___ packte ihn beim letzten Croissant.", "El pánico a que se hiciera tarde lo agarró con la última medialuna.", ["Torschlusspanik", "Pünktlichkeit", "Tankstelle", "Turnhalle"], "Torschlusspanik", "Literal: pánico a que cierren la puerta."),
      { kind: "build", es: "La rueda del hámster sigue girando, aunque el hámster renuncie", answer: "Das Hamsterrad dreht sich weiter, auch wenn der Hamster kündigt", extra: ["drehen", "hamstern", "den"] },
      { kind: "write", es: "Decí que el cambio de parecer llegó cuando ella vio el precio.", references: ["Der Sinneswandel kam, als sie den Preis sah", "Als sie den Preis sah, kam der Sinneswandel"] },
      { kind: "dictation", de: "Die Torschlusspanik packte ihn beim letzten Croissant", es: "El pánico a que se hiciera tarde lo agarró con la última medialuna" },
    ], "Cuarenta velas", "Dos amigos en un cumpleaños", [
      ["m", "Ole", "Ich werde vierzig und kann noch nicht einmal jonglieren.", "Cumplo cuarenta y ni siquiera sé hacer malabares."],
      ["f", "Lea", "Ist das Torschlusspanik?", "¿Es pánico a que se haga tarde?"],
      ["m", "Ole", "Nein. Ich habe mich beim Zirkus beworben.", "No. Me postulé en el circo."],
      ["f", "Lea", "Und?", "¿Y?"],
      ["m", "Ole", "Sie suchen einen Buchhalter.", "Buscan un contador."],
    ], [
      ch("¿Qué ironía hay en la respuesta del circo?", ["Le ofrecen un trabajo de oficina", "Lo quieren de payaso", "Está cerrado", "Lo creen muy joven"], "«Sie suchen einen Buchhalter»"),
      ch("¿Qué lamenta Ole?", ["No saber hacer malabares", "No tener torta", "No tener hijos", "No saber cocinar"], "«noch nicht einmal jonglieren»"),
      tf("Ole cumple cincuenta.", false, "«Ich werde vierzig»"),
    ]),
  "denkfallen-c1": thema("palabras de la mente", "🌀", "Sumar palabras sobre ideas buenas, malas y torcidas.", ["Estas palabras aparecen en debates y sobremesas."], ["Pensar mejor."], [
    w("der Geistesblitz", "la idea repentina", "⚡", "Der Geistesblitz kam unter der Dusche und floss mit dem Schaum davon.", "La idea repentina llegó en la ducha y se fue con la espuma."),
    w("die Schnapsidee", "la idea disparatada", "🍾", "Die Schnapsidee hat inzwischen acht Filialen.", "La idea disparatada ya tiene ocho sucursales."),
    w("das Bauchgefühl", "la corazonada", "🫃", "Das Bauchgefühl war diesmal nur Hunger.", "La corazonada esta vez era solo hambre."),
  ], [
      cz("Die ___ hat inzwischen acht Filialen.", "La idea disparatada ya tiene ocho sucursales.", ["Schnapsidee", "Schulklasse", "Schublade", "Schokolade"], "Schnapsidee", "Idea que solo se le ocurre a alguien con unas copas de más."),
      cz("Das ___ war diesmal nur Hunger.", "La corazonada esta vez era solo hambre.", ["Bauchgefühl", "Bauwerk", "Badezimmer", "Bargeld"], "Bauchgefühl", "Lo que uno «siente en la panza»."),
      { kind: "build", es: "La idea disparatada ya tiene ocho sucursales", answer: "Die Schnapsidee hat inzwischen acht Filialen", extra: ["haben", "Filiale", "den"] },
      { kind: "write", es: "Decí que la corazonada esta vez era solo hambre.", references: ["Das Bauchgefühl war diesmal nur Hunger", "Diesmal war das Bauchgefühl nur Hunger"] },
      { kind: "dictation", de: "Das Bauchgefühl war diesmal nur Hunger", es: "La corazonada esta vez era solo hambre" },
    ], "La sociedad comercial", "Dos amigos charlan en un bar", [
      ["m", "Paul", "Anna, ich hatte einen Geistesblitz: Sandalen für Schlangen.", "Anna, tuve una idea repentina: sandalias para serpientes."],
      ["f", "Anna", "Paul, das ist eine Schnapsidee.", "Paul, es una idea disparatada."],
      ["m", "Paul", "Eben! Niemand macht es. Der Markt ist völlig frei!", "¡Justamente! Nadie lo hace. ¡El mercado está totalmente libre!"],
      ["f", "Anna", "Hast du dich gefragt, warum?", "¿Te preguntaste por qué?"],
    ], [
      ch("¿Qué quiere vender Paul?", ["Calzado para serpientes", "Serpientes", "Aguardiente", "Sandalias para turistas"], "«Sandalen für Schlangen»"),
      ch("¿Qué trampa hay en su argumento?", ["Que nadie lo haga no prueba que sea buena idea", "Es muy caro", "Ya existe", "Anna lo inventó antes"], "«Hast du dich gefragt, warum?»"),
      tf("A Anna le parece una gran idea.", false, "«das ist eine Schnapsidee»"),
    ]),
  "fettnapf-c1": thema("palabras del papelón", "😳", "Sumar palabras sobre la vergüenza y cómo se nota.", ["Estas palabras aparecen en anécdotas de cenas y oficinas."], ["Pasar vergüenza."], [
    w("das Fettnäpfchen", "la metida de pata", "🥣", "Das Fettnäpfchen findet mich auch im Dunkeln.", "La metida de pata me encuentra hasta en la oscuridad."),
    w("das Fremdschämen", "la vergüenza ajena", "🫣", "Das Fremdschämen begann bei seinem ersten Tanzschritt.", "La vergüenza ajena empezó con su primer paso de baile."),
    w("die Schamesröte", "el rubor de vergüenza", "🍅", "Die Schamesröte passte perfekt zu ihrem Kleid.", "El rubor de vergüenza combinaba perfecto con su vestido."),
  ], [
      cz("Das ___ begann bei seinem ersten Tanzschritt.", "La vergüenza ajena empezó con su primer paso de baile.", ["Fremdschämen", "Frühstück", "Fernsehen", "Schwimmen"], "Fremdschämen", "Pasar vergüenza por lo que hace otro."),
      cz("Die ___ passte perfekt zu ihrem Kleid.", "El rubor de vergüenza combinaba perfecto con su vestido.", ["Schamesröte", "Karotte", "Schokolade", "Krawatte"], "Schamesröte", "«die Scham» + «die Röte»."),
      { kind: "build", es: "La metida de pata me encuentra hasta en la oscuridad", answer: "Das Fettnäpfchen findet mich auch im Dunkeln", extra: ["mir", "dunkel", "ins"] },
      { kind: "write", es: "Decí que el rubor de vergüenza combinaba perfecto con su vestido (de ella).", references: ["Die Schamesröte passte perfekt zu ihrem Kleid", "Zu ihrem Kleid passte die Schamesröte perfekt"] },
      { kind: "dictation", de: "Das Fremdschämen begann bei seinem ersten Tanzschritt", es: "La vergüenza ajena empezó con su primer paso de baile" },
    ], "La canción del jefe", "Dos colegas en una fiesta", [
      ["f", "Mia", "Der Chef singt. Mach etwas!", "El jefe está cantando. ¡Hacé algo!"],
      ["m", "Jan", "Fremdschämen ist keine Krankheit, Mia.", "La vergüenza ajena no es una enfermedad, Mia."],
      ["f", "Mia", "Er widmet das Lied gerade dir.", "Te está dedicando la canción a vos."],
      ["m", "Jan", "Lass sofort eine Gabel fallen.", "Dejá caer un tenedor ya mismo."],
    ], [
      ch("¿Qué cambia la actitud de Jan?", ["Que la canción sea para él", "Que Mia se vaya", "Que el jefe pare", "Que se rompa algo"], "«Er widmet das Lied gerade dir»"),
      ch("¿Para qué pide que caiga un tenedor?", ["Para distraer a todos", "Para comer", "Para aplaudir", "Para despertar a alguien"], "«Lass sofort eine Gabel fallen»"),
      tf("Desde el principio, Jan se siente incómodo.", false, "«Fremdschämen ist keine Krankheit»"),
    ]),
  "erklaeren-c1": thema("palabras de las explicaciones", "📖", "Sumar palabras sobre especialistas y principiantes.", ["Estas palabras aparecen en manuales, charlas y consultorios."], ["Explicar bien."], [
    w("das Fachchinesisch", "la jerga incomprensible", "🥡", "Das Fachchinesisch des Arztes bedeutete nur: Schnupfen.", "La jerga incomprensible del médico solo quería decir: resfrío."),
    w("der Laie", "el lego (no especialista)", "🙋", "Der Laie stellte die einzige gute Frage.", "El lego hizo la única pregunta buena."),
    w("die Faustregel", "la regla práctica", "✊", "Die Faustregel lautet: erst Stecker prüfen, dann weinen.", "La regla práctica es: primero revisar el enchufe, después llorar."),
  ], [
      cz("Der ___ stellte die einzige gute Frage.", "El lego hizo la única pregunta buena.", ["Laie", "Löwe", "Lehrling", "Lohn"], "Laie", "El que no es especialista."),
      cz("Die ___ lautet: erst Stecker prüfen, dann weinen.", "La regla práctica es: primero revisar el enchufe, después llorar.", ["Faustregel", "Fahrkarte", "Feuerwehr", "Fensterscheibe"], "Faustregel", "Literal: «regla del puño»."),
      { kind: "build", es: "La jerga incomprensible del médico solo quería decir: resfrío", answer: "Das Fachchinesisch des Arztes bedeutete nur: Schnupfen", extra: ["ärztlich", "bedeuten", "die"] },
      { kind: "write", es: "Decí que el lego hizo la única pregunta buena.", references: ["Der Laie stellte die einzige gute Frage", "Die einzige gute Frage stellte der Laie"] },
      { kind: "dictation", de: "Die Faustregel lautet: erst Stecker prüfen, dann weinen", es: "La regla práctica es: primero revisar el enchufe, después llorar" },
    ], "El vino", "Un sommelier atiende a una clienta", [
      ["m", "Max", "Dieser Wein hat Noten von nassem Holz, Leder und Abschied.", "Este vino tiene notas de madera mojada, cuero y despedida."],
      ["f", "Lea", "Das ist Fachchinesisch. Schmeckt er?", "Eso es jerga incomprensible. ¿Es rico?"],
      ["m", "Max", "Die Faustregel lautet: Beim dritten Glas schmeckt jeder.", "La regla práctica es: a la tercera copa, todos son ricos."],
      ["f", "Lea", "Dann fange ich gleich mit dem dritten an.", "Entonces empiezo directamente por la tercera."],
    ], [
      ch("¿Qué quiere saber Lea?", ["Si el vino es rico", "De dónde viene", "Cuánto cuesta", "Qué madera es"], "«Schmeckt er?»"),
      ch("¿Qué dice la regla práctica de Max?", ["A la tercera copa, todo vino gusta", "El vino caro es mejor", "Hay que oler primero", "No hay que mezclar"], "«Beim dritten Glas schmeckt jeder»"),
      tf("A Lea le encanta el lenguaje técnico.", false, "«Das ist Fachchinesisch»"),
    ]),
};

const F = {
  "lebensweg-c1": { prompt: "Contá una gran decisión de tu vida: entre qué opciones dudabas, qué elegiste, qué habría pasado si hubieras elegido lo otro y cómo lo ves hoy.", focus: ["Ich stand an einer Weggabelung", "Wenn ich … hätte / wäre, …", "Rückblickend"], minSentences: 7 },
  "denkfallen-c1": { prompt: "Contá una vez que creíste algo con total seguridad y estabas equivocado: por qué te parecía lógico, cuál era la trampa y cómo te diste cuenta.", focus: ["Das war ein Trugschluss", "Das leuchtete mir ein, weil …", "Da war der Wunsch der Vater des Gedankens"], minSentences: 7 },
  "fettnapf-c1": { prompt: "Contá la peor metida de pata de tu vida (o inventala): dónde fue, qué dijiste, qué cara pusieron los demás y cómo saliste de la situación.", focus: ["Ich wäre am liebsten im Boden versunken", "Das ist mir so herausgerutscht", "Nichts für ungut"], minSentences: 7 },
  "erklaeren-c1": { prompt: "Explicale a un abuelo alemán algo de tu trabajo o de tu hobby: usá una comparación de la vida diaria, la versión simple, lo decisivo y dónde falla la comparación.", focus: ["Stellen Sie sich das wie … vor", "Vereinfacht gesagt", "Der springende Punkt ist, dass …"], minSentences: 7 },
};

export const PACK_LEBEN_84: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
