// B2: tutear o tratar de usted, la música, la arquitectura, la falta de tiempo.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("duzen-b2", "¿De vos o de usted?", "🤝", "B2", "Discutir cuándo tutear y qué significa.", [
    lesson("b2-dz-du", "Podemos tutearnos", "Ofrecer, aceptar y rechazar el tuteo con tacto.", "👔", [
      v("Wollen wir uns nicht einfach duzen?", "¿Y si nos tuteamos y listo?", "🙋", "Wollen wir uns nicht einfach duzen? Wir kennen uns seit elf Jahren.", "¿Y si nos tuteamos y listo? Nos conocemos hace once años."),
      v("Das Du bietet immer die ältere Person an.", "El tuteo lo ofrece siempre la persona mayor.", "👵", "Das Du bietet immer die ältere Person an. So habe ich es jedenfalls gelernt.", "El tuteo lo ofrece siempre la persona mayor. Al menos así lo aprendí yo."),
      v("Ich bleibe lieber beim Sie.", "Prefiero que nos sigamos tratando de usted.", "🧐", "Ich bleibe lieber beim Sie. Das ist nicht persönlich gemeint.", "Prefiero que nos sigamos tratando de usted. No es nada personal."),
      v("Die lockere Anrede täuscht über Hierarchien hinweg.", "El trato informal disimula las jerarquías.", "🪜", "Die lockere Anrede täuscht über Hierarchien hinweg. Gekündigt wird trotzdem.", "El trato informal disimula las jerarquías. Te echan igual.", "«hinwegtäuschen über» + acusativo."),
      v("Von Fremden geduzt zu werden, empfinde ich als respektlos.", "Que me tuteen desconocidos me parece una falta de respeto.", "😤", "Von Fremden geduzt zu werden, empfinde ich als respektlos. Sogar mein Kühlschrank duzt mich.", "Que me tuteen desconocidos me parece una falta de respeto. Hasta mi heladera me tutea."),
      v("Irgendwann haben wir stillschweigend gewechselt.", "En algún momento cambiamos sin decir nada.", "🔄", "Irgendwann haben wir stillschweigend gewechselt. Keiner weiß mehr, wer angefangen hat.", "En algún momento cambiamos sin decir nada. Ya nadie sabe quién empezó."),
    ], [
      cz("Ich bleibe lieber ___ Sie.", "Prefiero que nos sigamos tratando de usted.", ["beim", "zum", "vom", "am"], "beim", "«bleiben bei»: seguir con algo."),
      cz("Von Fremden geduzt zu ___, empfinde ich als respektlos.", "Que me tuteen desconocidos me parece una falta de respeto.", ["werden", "sein", "haben", "worden"], "werden", "Infinitivo pasivo."),
      cz("Das Du ___ immer die ältere Person an.", "El tuteo lo ofrece siempre la persona mayor.", ["bietet", "bittet", "bieten", "betet"], "bietet", "«anbieten» = ofrecer."),
      cz("Die lockere Anrede täuscht ___ Hierarchien hinweg.", "El trato informal disimula las jerarquías.", ["über", "von", "auf", "mit"], "über", "«hinwegtäuschen über»."),
      { kind: "build", es: "En algún momento cambiamos sin decir nada", answer: "Irgendwann haben wir stillschweigend gewechselt", extra: ["sind", "wechseln", "Irgendwo"] },
      { kind: "write", es: "Proponé que se tuteen y listo.", references: ["Wollen wir uns nicht einfach duzen", "Wollen wir uns einfach duzen"] },
      { kind: "dictation", de: "Ich bleibe lieber beim Sie", es: "Prefiero que nos sigamos tratando de usted" },
      { kind: "speak", de: "Das Du bietet immer die ältere Person an", es: "El tuteo lo ofrece siempre la persona mayor" },
    ], "Once años de vecinos", "Dos vecinos en el ascensor", [
      ["f", "Frau Beck", "Herr Roth, wollen wir uns nicht einfach duzen?", "Señor Roth, ¿y si nos tuteamos y listo?"],
      ["m", "Herr Roth", "Nach nur elf Jahren? Das kommt etwas plötzlich.", "¿Después de solo once años? Es un poco repentino."],
      ["f", "Frau Beck", "Ich heiße Erika.", "Me llamo Erika."],
      ["m", "Herr Roth", "Angenehm. Ich bleibe lieber beim Sie, Erika.", "Encantado. Prefiero que sigamos de usted, Erika."],
      ["f", "Frau Beck", "Das ist immerhin ein halber Schritt.", "Al menos es medio paso."],
    ], [
      ch("¿Qué propone Frau Beck?", ["Tutearse", "Tomar un café", "Mudarse", "Arreglar el ascensor"], "«wollen wir uns nicht einfach duzen?»"),
      ch("¿Qué solución intermedia usa Herr Roth?", ["Usted con el nombre de pila", "Tuteo con el apellido", "No hablarle", "Hablar en inglés"], "«beim Sie, Erika»"),
      tf("Herr Roth acepta el tuteo con entusiasmo.", false, "«Ich bleibe lieber beim Sie»"),
    ], ["«Hamburger Sie» = nombre de pila + usted: «Erika, können Sie …?»"], []),
  ], "Sos un/a colega alemán/a mayor, muy formal. Tratás de usted. El usuario es nuevo en la empresa; conversan sobre las costumbres de trato y al final decidís si le ofrecés el tuteo o no.", "Guten Tag! Sagen Sie, wie halten Sie es eigentlich mit dem Duzen?", "¡Buen día! Dígame, ¿cómo se maneja usted con el tuteo?"),

  unit("musik-b2", "Una canción pegada", "🎧", "B2", "Describir qué provoca la música y opinar sobre ella.", [
    lesson("b2-mu-lied", "Se me pone la piel de gallina", "Hablar de efectos, gustos y letras.", "🎼", [
      v("Dieses Lied geht mir nicht mehr aus dem Kopf.", "Esta canción no se me va de la cabeza.", "🎵", "Dieses Lied geht mir nicht mehr aus dem Kopf. Es ist Werbung für Käse.", "Esta canción no se me va de la cabeza. Es una publicidad de queso."),
      v("Beim Refrain bekomme ich jedes Mal Gänsehaut.", "Con el estribillo se me pone siempre la piel de gallina.", "🪿", "Beim Refrain bekomme ich jedes Mal Gänsehaut. Dabei verstehe ich kein Wort.", "Con el estribillo se me pone siempre la piel de gallina. Y eso que no entiendo una palabra."),
      v("So eine Stimme lässt sich nicht beschreiben.", "Una voz así no se puede describir.", "🗣️", "So eine Stimme lässt sich nicht beschreiben. Man muss sie gehört haben.", "Una voz así no se puede describir. Hay que haberla oído."),
      v("Der Text ist belanglos, die Melodie umso schöner.", "La letra es intrascendente; la melodía, tanto más linda.", "🎶", "Der Text ist belanglos, die Melodie umso schöner. Man darf eben nicht zuhören.", "La letra es intrascendente; la melodía, tanto más linda. Simplemente no hay que prestar atención."),
      v("Mit dieser Band bin ich groß geworden.", "Con esta banda crecí yo.", "🧒", "Mit dieser Band bin ich groß geworden. Jetzt sind wir zusammen alt.", "Con esta banda crecí yo. Ahora somos viejos juntos."),
      v("Live klingt das alles viel rauer.", "En vivo todo suena mucho más áspero.", "🎤", "Live klingt das alles viel rauer. Und der Sänger vergisst den Text.", "En vivo todo suena mucho más áspero. Y el cantante se olvida la letra."),
    ], [
      cz("Dieses Lied geht mir nicht mehr ___ dem Kopf.", "Esta canción no se me va de la cabeza.", ["aus", "von", "in", "ab"], "aus", "«aus dem Kopf gehen»."),
      cz("So eine Stimme ___ sich nicht beschreiben.", "Una voz así no se puede describir.", ["lässt", "kann", "darf", "muss"], "lässt", "«sich lassen» + infinitivo = se puede."),
      cz("Mit dieser Band bin ich groß ___.", "Con esta banda crecí yo.", ["geworden", "worden", "gewesen", "wurde"], "geworden", "Perfekt de «werden»."),
      cz("Der Text ist belanglos, die Melodie ___ schöner.", "La letra es intrascendente; la melodía, tanto más linda.", ["umso", "sodass", "weder", "als"], "umso", "«umso» + comparativo."),
      { kind: "build", es: "En vivo todo suena mucho más áspero", answer: "Live klingt das alles viel rauer", extra: ["klingen", "rau", "sehr"] },
      { kind: "write", es: "Decí que esta canción no se te va de la cabeza.", references: ["Dieses Lied geht mir nicht mehr aus dem Kopf", "Das Lied geht mir nicht mehr aus dem Kopf"] },
      { kind: "dictation", de: "Beim Refrain bekomme ich jedes Mal Gänsehaut", es: "Con el estribillo se me pone siempre la piel de gallina" },
      { kind: "speak", de: "So eine Stimme lässt sich nicht beschreiben", es: "Una voz así no se puede describir" },
    ], "La canción del queso", "Dos colegas en la oficina", [
      ["m", "Max", "La, la, lecker, Käse für den Bäcker …", "La, la, qué rico, queso para el panadero…"],
      ["f", "Anna", "Max, hör auf! Jetzt habe ich es auch!", "¡Max, pará! ¡Ahora la tengo yo también!"],
      ["m", "Max", "Dieses Lied geht mir nicht mehr aus dem Kopf.", "Esta canción no se me va de la cabeza."],
      ["f", "Anna", "Der Text ist wirklich belanglos.", "La letra es realmente intrascendente."],
      ["m", "Max", "Ich habe trotzdem drei Kilo Käse gekauft.", "Igual compré tres kilos de queso."],
    ], [
      ch("¿Qué canta Max?", ["Una publicidad", "Una ópera", "Una canción infantil", "Un himno"], "Canta sobre queso, como en un aviso."),
      ch("¿Qué prueba que la publicidad funciona?", ["Compró tres kilos de queso", "Anna aplaude", "Suena en la radio", "Ganó un premio"], "«drei Kilo Käse gekauft»"),
      tf("A Anna no se le pega la canción.", false, "«Jetzt habe ich es auch!»"),
    ], ["«sich lassen» + infinitivo = se puede: «Das lässt sich ändern» = eso se puede cambiar."], []),
  ], "Sos conductor/a de un programa de música en la radio alemana. Tratás de usted. Le pedís al usuario que presente una canción importante para él/ella: qué siente, qué dice la letra y qué recuerdo le trae.", "Herzlich willkommen! Welches Lied haben Sie uns heute mitgebracht?", "¡Bienvenido! ¿Qué canción nos trajo hoy?"),

  unit("architektur-b2", "¿Demoler o conservar?", "🏗️", "B2", "Debatir sobre edificios lindos, feos y útiles.", [
    lesson("b2-ar-bau", "El bloque de hormigón", "Defender o criticar un edificio con argumentos.", "🧱", [
      v("Das Gebäude steht seit Jahren leer.", "El edificio está vacío hace años.", "🏚️", "Das Gebäude steht seit Jahren leer. Nur die Tauben zahlen keine Miete.", "El edificio está vacío hace años. Las únicas que no pagan alquiler son las palomas."),
      v("Ein Abriss käme die Stadt teurer als eine Sanierung.", "Demolerlo le saldría a la ciudad más caro que renovarlo.", "💰", "Ein Abriss käme die Stadt teurer als eine Sanierung. Beschlossen wurde er trotzdem.", "Demolerlo le saldría a la ciudad más caro que renovarlo. Igual lo decidieron."),
      v("Was heute als hässlich gilt, ist morgen vielleicht Kult.", "Lo que hoy pasa por feo, mañana quizás sea de culto.", "🕶️", "Was heute als hässlich gilt, ist morgen vielleicht Kult. Bei meiner Tapete warte ich noch.", "Lo que hoy pasa por feo, mañana quizás sea de culto. Con mi empapelado sigo esperando."),
      v("Der Neubau fügt sich schlecht in die Umgebung ein.", "El edificio nuevo no encaja bien en el entorno.", "🧩", "Der Neubau fügt sich schlecht in die Umgebung ein. Er sieht aus wie ein Toaster.", "El edificio nuevo no encaja bien en el entorno. Parece una tostadora."),
      v("Funktional ist er, aber ohne jeden Charme.", "Funcional es, pero sin el menor encanto.", "🧊", "Funktional ist er, aber ohne jeden Charme. Das sagt man auch über meinen Schwager.", "Funcional es, pero sin el menor encanto. Lo mismo se dice de mi cuñado."),
      v("Die Anwohner wurden vor vollendete Tatsachen gestellt.", "A los vecinos los pusieron ante el hecho consumado.", "📢", "Die Anwohner wurden vor vollendete Tatsachen gestellt. Der Bagger kam vor dem Brief.", "A los vecinos los pusieron ante el hecho consumado. La excavadora llegó antes que la carta."),
    ], [
      cz("Ein Abriss ___ die Stadt teurer als eine Sanierung.", "Demolerlo le saldría a la ciudad más caro que renovarlo.", ["käme", "kämen", "kommen", "gekommen"], "käme", "Konjunktiv II de «kommen»."),
      cz("Der Neubau fügt sich schlecht in die Umgebung ___.", "El edificio nuevo no encaja bien en el entorno.", ["ein", "an", "zu", "ab"], "ein", "«sich einfügen in»."),
      cz("Was heute ___ hässlich gilt, ist morgen vielleicht Kult.", "Lo que hoy pasa por feo, mañana quizás sea de culto.", ["als", "wie", "für", "von"], "als", "«gelten als»."),
      cz("Die Anwohner wurden vor vollendete Tatsachen ___.", "A los vecinos los pusieron ante el hecho consumado.", ["gestellt", "gelegt", "gesetzt", "gehängt"], "gestellt", "Expresión fija."),
      { kind: "build", es: "El edificio está vacío hace años", answer: "Das Gebäude steht seit Jahren leer", extra: ["vor", "Jahre", "voll"] },
      { kind: "write", es: "Decí que es funcional, pero sin el menor encanto.", references: ["Funktional ist er, aber ohne jeden Charme", "Er ist funktional, aber ohne jeden Charme"] },
      { kind: "dictation", de: "Was heute als hässlich gilt, ist morgen vielleicht Kult", es: "Lo que hoy pasa por feo, mañana quizás sea de culto" },
      { kind: "speak", de: "Der Neubau fügt sich schlecht in die Umgebung ein", es: "El edificio nuevo no encaja bien en el entorno" },
    ], "La tostadora", "Una vecina y el arquitecto", [
      ["f", "Frau Lenz", "Das Haus sieht aus wie ein Toaster.", "La casa parece una tostadora."],
      ["m", "Herr Said", "Danke. Genau das war die Idee.", "Gracias. Esa era justamente la idea."],
      ["f", "Frau Lenz", "Es fügt sich schlecht in die Umgebung ein.", "No encaja bien en el entorno."],
      ["m", "Herr Said", "Warten Sie ab. Nebenan bauen wir die Kaffeemaschine.", "Espere y verá. Al lado construimos la cafetera."],
    ], [
      ch("¿Con qué compara la vecina el edificio?", ["Con una tostadora", "Con una cafetera", "Con un barco", "Con una caja"], "«wie ein Toaster»"),
      ch("¿Cómo se toma la crítica el arquitecto?", ["Como un elogio", "Se ofende", "Pide disculpas", "Se va"], "«Danke. Genau das war die Idee»"),
      tf("Al lado no se va a construir nada.", false, "«Nebenan bauen wir die Kaffeemaschine»"),
    ], ["«gelten als» + adjetivo o nominativo: «Er gilt als Genie», «Das gilt als normal»."], []),
  ], "Dirigís una reunión vecinal en una ciudad alemana sobre un edificio viejo: ¿demolerlo o renovarlo? Tratás de usted. Le pedís al usuario su postura, argumentos y una propuesta de uso.", "Guten Abend! Es geht um das alte Kaufhaus. Abreißen oder erhalten, was meinen Sie?", "¡Buenas noches! Se trata de la vieja tienda. ¿Demoler o conservar, qué opina?"),

  unit("zeit-b2", "No tengo tiempo", "⏳", "B2", "Reflexionar sobre el apuro y cómo usamos el tiempo.", [
    lesson("b2-ze-eile", "¿Adónde se fue el día?", "Analizar prioridades y excusas.", "🕰️", [
      v("Mir läuft ständig die Zeit davon.", "El tiempo se me escapa todo el tiempo.", "🏃", "Mir läuft ständig die Zeit davon. Montag, Dienstag, Weihnachten.", "El tiempo se me escapa todo el tiempo. Lunes, martes, Navidad."),
      v("Keine Zeit zu haben, gilt inzwischen als Statussymbol.", "No tener tiempo ya pasa por símbolo de estatus.", "⌚", "Keine Zeit zu haben, gilt inzwischen als Statussymbol. Ich bin also sehr wichtig.", "No tener tiempo ya pasa por símbolo de estatus. O sea que soy muy importante."),
      v("Man nimmt sich zu viel auf einmal vor.", "Uno se propone demasiado de una sola vez.", "📋", "Man nimmt sich zu viel auf einmal vor. Und schafft dann nur das Frühstück.", "Uno se propone demasiado de una sola vez. Y después solo llega a hacer el desayuno."),
      v("Trotz aller Technik haben wir weniger Muße als früher.", "A pesar de toda la técnica tenemos menos ocio que antes.", "🤖", "Trotz aller Technik haben wir weniger Muße als früher. Der Staubsauger fährt allein, und wir schauen zu.", "A pesar de toda la técnica tenemos menos ocio que antes. La aspiradora anda sola y nosotros la miramos."),
      v("Ich habe den ganzen Nachmittag vertrödelt.", "Perdí toda la tarde en pavadas.", "🛋️", "Ich habe den ganzen Nachmittag vertrödelt. Es war herrlich.", "Perdí toda la tarde en pavadas. Fue maravilloso."),
      v("Je älter man wird, desto schneller vergehen die Jahre.", "Cuanto más grande se es, más rápido pasan los años.", "🎂", "Je älter man wird, desto schneller vergehen die Jahre. Nur die Montage bleiben gleich lang.", "Cuanto más grande se es, más rápido pasan los años. Solo los lunes siguen durando lo mismo."),
    ], [
      cz("Mir ___ ständig die Zeit davon.", "El tiempo se me escapa todo el tiempo.", ["läuft", "laufe", "laufen", "laufend"], "läuft", "El sujeto es «die Zeit»."),
      cz("Man nimmt ___ zu viel auf einmal vor.", "Uno se propone demasiado de una sola vez.", ["sich", "man", "ihm", "einen"], "sich", "«sich etwas vornehmen»."),
      cz("Trotz ___ Technik haben wir weniger Muße als früher.", "A pesar de toda la técnica tenemos menos ocio que antes.", ["aller", "alle", "allem", "allen"], "aller", "«trotz» + genitivo femenino."),
      cz("Je älter man wird, desto schneller ___ die Jahre.", "Cuanto más grande se es, más rápido pasan los años.", ["vergehen", "vergeht", "vergessen", "begehen"], "vergehen", "Pasar (el tiempo), plural."),
      { kind: "build", es: "Perdí toda la tarde en pavadas", answer: "Ich habe den ganzen Nachmittag vertrödelt", extra: ["bin", "ganze", "der"] },
      { kind: "write", es: "Decí que no tener tiempo ya pasa por símbolo de estatus.", references: ["Keine Zeit zu haben, gilt inzwischen als Statussymbol", "Keine Zeit zu haben gilt als Statussymbol"] },
      { kind: "dictation", de: "Man nimmt sich zu viel auf einmal vor", es: "Uno se propone demasiado de una sola vez" },
      { kind: "speak", de: "Mir läuft ständig die Zeit davon", es: "El tiempo se me escapa todo el tiempo" },
    ], "Buscando fecha", "Dos amigos intentan verse", [
      ["f", "Lea", "Wir müssen uns endlich mal sehen! Wann hast du Zeit?", "¡Nos tenemos que ver de una vez! ¿Cuándo tenés tiempo?"],
      ["m", "Jan", "Warte … Im März. Der siebzehnte, zwischen vier und halb fünf.", "Esperá… En marzo. El diecisiete, entre las cuatro y las cuatro y media."],
      ["f", "Lea", "Mir läuft ständig die Zeit davon. Geht auch April?", "El tiempo se me escapa todo el tiempo. ¿Puede ser abril?"],
      ["m", "Jan", "Schwierig. Was machst du denn jetzt gerade?", "Complicado. ¿Y qué estás haciendo ahora?"],
      ["f", "Lea", "Jetzt? Nichts, ich sitze im Café und suche einen Termin.", "¿Ahora? Nada, estoy en el café buscando una fecha."],
      ["m", "Jan", "Dreh dich mal um.", "Date vuelta."],
    ], [
      ch("¿Qué intentan hacer?", ["Encontrar una fecha para verse", "Reservar un vuelo", "Cambiar una reunión", "Comprar un reloj"], "«Wann hast du Zeit?»"),
      ch("¿Qué revela el final?", ["Están en el mismo café", "Jan mintió", "Lea está enferma", "Es abril"], "«Dreh dich mal um»"),
      tf("Los dos tienen la agenda vacía.", false, "Buscan fecha para marzo o abril."),
    ], ["«je» + comparativo + verbo al final, «desto» + comparativo + verbo: «Je mehr ich plane, desto weniger schaffe ich»."], []),
  ], "Sos periodista y escribís sobre el apuro en la vida moderna. Tratás de usted. Le preguntás al usuario cómo es su día, en qué pierde el tiempo, qué haría con una hora más y si le molesta aburrirse.", "Guten Tag! Haben Sie kurz Zeit? Genau darüber möchte ich nämlich schreiben.", "¡Buen día! ¿Tiene un momento? Es que justo sobre eso quiero escribir."),
];

const R: Record<string, Lesson> = {
  "duzen-b2": reading("Ein Du zu viel", "Leer sobre una empresa que impone el tuteo.", [], [], "Ab Montag per Du",
    ["Ab Montag, hieß es in der Mail, seien alle per Du, vom Praktikanten bis zum Vorstand. Herr Neumann, seit einunddreißig Jahren Buchhalter, empfand das als respektlos. Von Fremden geduzt zu werden, sei schlimm genug, sagte er. Aber von Kollegen, die man kenne! Er bleibe lieber beim Sie.", "Man ließ ihn. So wurde Herr Neumann zum einzigen Menschen im Haus, den alle siezten, und bald hielten ihn neue Kollegen für den Direktor. Sie standen auf, wenn er hereinkam. Der eigentliche Direktor, für alle nur der Uwe, wurde dagegen beim Kopierer ständig um Hilfe gebeten. Die lockere Anrede täusche eben über Hierarchien hinweg, dachte er. Am Freitag klopfte er bei Herrn Neumann. «Ich möchte Ihnen gern das Sie anbieten», sagte er. «Gegenseitig.»"],
    ["A partir del lunes, decía el mail, todos se tutearían, desde el pasante hasta el directorio. Al señor Neumann, contador desde hacía treinta y un años, le pareció una falta de respeto. Que lo tutearan desconocidos ya era bastante feo, dijo. ¡Pero colegas que uno conoce! Él prefería seguir de usted.", "Lo dejaron. Así el señor Neumann se convirtió en la única persona de la empresa a la que todos trataban de usted, y pronto los colegas nuevos lo tomaron por el director. Se paraban cuando él entraba. En cambio, al verdadero director, para todos solo Uwe, le pedían ayuda todo el tiempo con la fotocopiadora. Es que el trato informal disimula las jerarquías, pensó. El viernes golpeó a la puerta del señor Neumann. «Quisiera ofrecerle el usted», dijo. «Mutuo»."],
    [ch("¿Qué decidió la empresa?", ["Que todos se tuteen", "Que todos usen traje", "Prohibir el tuteo", "Despedir al contador"], "«seien alle per Du»"),
     ch("¿Por quién tomaban los nuevos a Herr Neumann?", ["Por el director", "Por un pasante", "Por un cliente", "Por el portero"], "«hielten ihn neue Kollegen für den Direktor»"),
     ch("¿Qué quiere el director al final?", ["Que se traten de usted", "Que Neumann se jubile", "Que lo tutee", "Que arregle la fotocopiadora"], "«das Sie anbieten»"),
     tf("Herr Neumann aceptó el cambio.", false, "«Er bleibe lieber beim Sie»"),
     tf("Al director le pedían ayuda con la fotocopiadora.", true, "«beim Kopierer ständig um Hilfe gebeten»"),
     tf("Herr Neumann trabaja ahí hace trece años.", false, "«seit einunddreißig Jahren»")]),
  "musik-b2": reading("Das Lied der Nachbarin", "Leer sobre una melodía que atraviesa la pared.", [], [], "Jeden Abend um sechs",
    ["Jeden Abend um sechs spielte jemand hinter der Wand dasselbe Klavierstück, und jeden Abend blieb dieselbe Stelle hängen. Das Lied ging Tom nicht mehr aus dem Kopf. Er pfiff es unter der Dusche, im Büro, sogar beim Zahnarzt, und immer brach er an genau dieser Stelle ab. Über Geschmack lässt sich bekanntlich streiten, dachte er, aber über das Ende eines Liedes nicht.", "Nach acht Monaten hielt er es nicht mehr aus und klingelte. Eine alte Dame öffnete. «Wie geht es weiter?», fragte er ohne Begrüßung. Sie lächelte. Die letzte Seite der Noten sei 1962 beim Umzug verloren gegangen, sagte sie. Ihr Mann habe es damals auswendig gekonnt. Tom suchte wochenlang in Antiquariaten. Als sie das Stück zum ersten Mal zu Ende spielte, bekam er Gänsehaut. Seitdem ist es um sechs still, und Tom fehlt etwas."],
    ["Todas las noches a las seis alguien tocaba detrás de la pared la misma pieza de piano, y todas las noches se trababa en el mismo lugar. La canción no se le iba de la cabeza a Tom. La silbaba en la ducha, en la oficina, hasta en el dentista, y siempre se cortaba en ese punto exacto. Sobre gustos, como es sabido, se puede discutir, pensaba, pero sobre el final de una canción, no.", "A los ocho meses no aguantó más y tocó el timbre. Abrió una señora mayor. «¿Cómo sigue?», preguntó sin saludar. Ella sonrió. La última página de la partitura se había perdido en la mudanza de 1962, dijo. Su marido, en aquel entonces, se la sabía de memoria. Tom buscó semanas en librerías de viejo. Cuando ella tocó la pieza por primera vez hasta el final, a él se le puso la piel de gallina. Desde entonces, a las seis hay silencio, y a Tom le falta algo."],
    [ch("¿Por qué la pieza se cortaba siempre en el mismo lugar?", ["Faltaba la última página", "El piano estaba roto", "La señora se cansaba", "Él golpeaba la pared"], "«Die letzte Seite der Noten sei … verloren gegangen»"),
     ch("¿Qué hizo Tom para ayudar?", ["Buscó la partitura", "Compró un piano", "Compuso un final", "Llamó a un afinador"], "«suchte wochenlang in Antiquariaten»"),
     ch("¿Cómo se siente Tom al final?", ["Extraña la música", "Está aliviado", "Está enojado", "Se mudó"], "«Tom fehlt etwas»"),
     tf("Tom esperó ocho meses antes de tocar el timbre.", true, "«Nach acht Monaten»"),
     tf("El marido de la señora nunca supo la pieza.", false, "«habe es damals auswendig gekonnt»"),
     tf("La señora sigue tocando todas las noches.", false, "«Seitdem ist es um sechs still»")]),
  "architektur-b2": reading("Der hässlichste Turm", "Leer sobre un edificio odiado que se vuelve famoso.", [], [], "Ein Preis für die Stadt",
    ["Der Rathausturm von 1971 stand seit Jahren leer. Funktional war er nie gewesen, und Charme hatte er auch keinen. Eine Zeitschrift wählte ihn zum hässlichsten Gebäude des Landes. Die Bürgermeisterin wollte ihn abreißen lassen, doch ein Abriss wäre die Stadt teurer gekommen als eine Sanierung. Also geschah vorerst nichts.", "Dann kamen die ersten Touristen. Sie fotografierten den Turm, sich selbst vor dem Turm und den Imbiss neben dem Turm. Was als hässlich gilt, ist manchmal schon morgen Kult. Bald gab es Tassen, Führungen und eine Turmtorte in Betongrau. Als ein Architekt anbot, die Fassade kostenlos zu verschönern, gingen zweitausend Anwohner auf die Straße. «Hände weg von unserem Turm!», stand auf den Plakaten. Der Architekt verstand die Welt nicht mehr. Er hatte ihn 1971 selbst entworfen."],
    ["La torre de la municipalidad, de 1971, estaba vacía hacía años. Funcional nunca había sido, y encanto tampoco tenía. Una revista la eligió como el edificio más feo del país. La intendenta la quería hacer demoler, pero eso le habría salido a la ciudad más caro que una renovación. Así que, por el momento, no pasó nada.", "Entonces llegaron los primeros turistas. Fotografiaban la torre, a sí mismos delante de la torre y el puesto de comidas de al lado de la torre. Lo que pasa por feo a veces ya mañana es de culto. Pronto hubo tazas, visitas guiadas y una torta de la torre en gris hormigón. Cuando un arquitecto ofreció embellecer la fachada gratis, dos mil vecinos salieron a la calle. «¡Saquen las manos de nuestra torre!», decían los carteles. El arquitecto no entendía nada. En 1971 la había diseñado él mismo."],
    [ch("¿Por qué no demolieron la torre?", ["Era demasiado caro", "Era muy linda", "Vivía gente", "Lo prohibió la ley"], "«teurer gekommen als eine Sanierung»"),
     ch("¿Qué la hizo famosa?", ["Su fealdad", "Su altura", "Un crimen", "Una película"], "«zum hässlichsten Gebäude des Landes»"),
     ch("¿Quién ofreció embellecerla?", ["El arquitecto original", "La intendenta", "Un turista", "Una revista"], "«Er hatte ihn 1971 selbst entworfen»"),
     tf("Los vecinos apoyaron el embellecimiento.", false, "«Hände weg von unserem Turm!»"),
     tf("El arquitecto cobraba una fortuna.", false, "«kostenlos»"),
     tf("Se vendían recuerdos de la torre.", true, "«Tassen, Führungen und eine Turmtorte»")]),
  "zeit-b2": reading("Die gewonnene Stunde", "Leer sobre un hombre que ahorra tiempo.", [], [], "Herr Said wird effizient",
    ["Herrn Said lief ständig die Zeit davon. Also begann er zu sparen. Er kaufte einen Wasserkocher, der drei Minuten schneller war, aß im Stehen und hörte Hörbücher in doppelter Geschwindigkeit. Nach einem Monat hatte er ausgerechnet, dass er täglich eine ganze Stunde gewann. Trotz aller Technik wusste er nur nicht, wo sie geblieben war.", "Am ersten Sonntag im November suchte er sie. Er setzte sich ohne Handy auf eine Bank am Fluss. Nach fünf Minuten wurde er unruhig, nach zehn zählte er Enten. Neben ihm saß ein altes Paar und vertrödelte den Nachmittag, offensichtlich mit großer Erfahrung. «Haben Sie es eilig?», fragte die Frau. «Eigentlich nicht», sagte Herr Said und erschrak über den Satz. Als es dunkel wurde, saß er immer noch dort. Der Wasserkocher steht heute im Keller."],
    ["Al señor Said el tiempo se le escapaba constantemente. Así que empezó a ahorrar. Compró una pava eléctrica tres minutos más rápida, comía parado y escuchaba audiolibros a doble velocidad. Al mes había calculado que ganaba una hora entera por día. A pesar de toda la técnica, lo único que no sabía era adónde había ido a parar.", "El primer domingo de noviembre la buscó. Se sentó sin celular en un banco junto al río. A los cinco minutos se puso inquieto; a los diez contaba patos. A su lado había una pareja mayor que perdía la tarde en pavadas, evidentemente con mucha experiencia. «¿Está apurado?», preguntó la mujer. «En realidad, no», dijo el señor Said, y se asustó de la frase. Cuando oscureció, seguía sentado ahí. La pava eléctrica hoy está en el sótano."],
    [ch("¿Cuánto tiempo ganaba por día, según sus cuentas?", ["Una hora", "Tres minutos", "Un mes", "Diez minutos"], "«täglich eine ganze Stunde»"),
     ch("¿Qué hizo ese domingo?", ["Se sentó junto al río sin celular", "Trabajó", "Compró un reloj", "Visitó a la familia"], "«ohne Handy auf eine Bank am Fluss»"),
     ch("¿Qué simboliza la pava en el sótano?", ["Que dejó de obsesionarse con ahorrar tiempo", "Que se rompió", "Que se mudó", "Que no toma té"], "Ya no la necesita."),
     tf("Desde el primer minuto estuvo tranquilo en el banco.", false, "«Nach fünf Minuten wurde er unruhig»"),
     tf("Escuchaba audiolibros a doble velocidad.", true, "«in doppelter Geschwindigkeit»"),
     tf("La pareja mayor estaba muy apurada.", false, "«vertrödelte den Nachmittag»")]),
};

const P: Record<string, Lesson> = {
  "duzen-b2": practice("el trato", "Repasar tuteo y distancia con situaciones nuevas.", [
    pcz("Niemand möchte gern unterbrochen ___.", "A nadie le gusta que lo interrumpan.", ["werden", "sein", "haben", "worden"], "werden", "Infinitivo pasivo."),
    pcz("Bleiben wir ___ unserem Plan!", "¡Sigamos con nuestro plan!", ["bei", "zu", "von", "an"], "bei", "«bleiben bei»."),
    pcz("Schöne Worte täuschen nicht ___ die Probleme hinweg.", "Las palabras lindas no tapan los problemas.", ["über", "von", "auf", "mit"], "über", "«hinwegtäuschen über»."),
    qz("Tu jefa te ofrece tutearte y preferís no hacerlo. ¿Qué es lo más diplomático?", ["Das ist nett, aber ich bleibe lieber beim Sie.", "Auf keinen Fall!", "Du bist mir zu alt.", "Das Du bietet man nicht an."], "Das ist nett, aber ich bleibe lieber beim Sie.", "Agradece y rechaza con tacto."),
    { kind: "build", es: "El tuteo lo ofrece siempre la persona mayor", answer: "Das Du bietet immer die ältere Person an", extra: ["alte", "der", "bittet"] },
    { kind: "write", es: "Decí que preferís que se sigan tratando de usted.", references: ["Ich bleibe lieber beim Sie", "Ich würde lieber beim Sie bleiben"] },
    { kind: "dictation", de: "Irgendwann haben wir stillschweigend gewechselt", es: "En algún momento cambiamos sin decir nada" },
    { kind: "speak", de: "Wollen wir uns nicht einfach duzen", es: "¿Y si nos tuteamos y listo?" },
  ], "En la mueblería sueca", "Un cliente mayor y una vendedora joven", [
    ["f", "Mia", "Hallo! Suchst du etwas Bestimmtes?", "¡Hola! ¿Buscás algo en particular?"],
    ["m", "Herr Neumann", "Kennen wir uns, junge Frau?", "¿Nos conocemos, señorita?"],
    ["f", "Mia", "Nein, aber hier duzen wir alle.", "No, pero acá tuteamos a todos."],
    ["m", "Herr Neumann", "Gut. Dann trägst du mir jetzt den Schrank zum Auto.", "Bueno. Entonces ahora me llevás el armario al auto."],
  ], [
    ch("¿Por qué lo tutea la vendedora?", ["Es costumbre del negocio", "Lo conoce", "Está enojada", "Es su nieta"], "«hier duzen wir alle»"),
    ch("¿Cómo aprovecha Herr Neumann la confianza?", ["Le pide que cargue el armario", "Pide un descuento", "Se va", "La invita a cenar"], "«trägst du mir jetzt den Schrank»"),
    tf("Se conocían de antes.", false, "«Nein»"),
  ]),
  "musik-b2": practice("la música", "Repasar gustos y efectos con situaciones nuevas.", [
    pcz("Das Problem ___ sich leicht lösen.", "El problema se puede resolver fácilmente.", ["lässt", "kann", "darf", "muss"], "lässt", "«sich lassen» + infinitivo."),
    pcz("Je leiser er sprach, ___ aufmerksamer wurden alle.", "Cuanto más bajo hablaba, más atentos se ponían todos.", ["umso", "so", "als", "sodass"], "umso", "«je …, umso …»."),
    pcz("Ihr Blick ging mir nicht ___ dem Sinn.", "Su mirada no se me iba de la mente.", ["aus", "von", "in", "ab"], "aus", "«aus dem Sinn gehen»."),
    qz("¿Qué quiere decir «Der Text ist belanglos»?", ["Que la letra no tiene importancia", "Que la letra es larga", "Que la letra es triste", "Que falta la letra"], "Que la letra no tiene importancia", "«belanglos» = intrascendente."),
    { kind: "build", es: "Con esta banda crecí yo", answer: "Mit dieser Band bin ich groß geworden", extra: ["habe", "diese", "worden"] },
    { kind: "write", es: "Decí que una voz así no se puede describir.", references: ["So eine Stimme lässt sich nicht beschreiben", "So eine Stimme kann man nicht beschreiben"] },
    { kind: "dictation", de: "Der Text ist belanglos, die Melodie umso schöner", es: "La letra es intrascendente; la melodía, tanto más linda" },
    { kind: "speak", de: "Dieses Lied geht mir nicht mehr aus dem Kopf", es: "Esta canción no se me va de la cabeza" },
  ], "Nuestra canción", "Una pareja en el auto", [
    ["f", "Eva", "Hör mal, unser Lied! Von unserer Hochzeit!", "¡Escuchá, nuestra canción! ¡La de nuestro casamiento!"],
    ["m", "Tom", "Da bekomme ich jedes Mal Gänsehaut.", "Con esta se me pone siempre la piel de gallina."],
    ["f", "Eva", "Weißt du eigentlich, worum es im Text geht?", "¿Y vos sabés de qué trata la letra?"],
    ["m", "Tom", "Um Liebe natürlich!", "¡De amor, por supuesto!"],
    ["f", "Eva", "Um eine Scheidung. Ich habe es gestern übersetzt.", "De un divorcio. Ayer la traduje."],
  ], [
    ch("¿De qué trata la canción?", ["De un divorcio", "De un casamiento", "De un viaje", "De un auto"], "«Um eine Scheidung»"),
    ch("¿Por qué no lo sabían?", ["No entendían el idioma", "Nunca la habían oído", "No tiene letra", "Se cortaba la radio"], "«Ich habe es gestern übersetzt»"),
    tf("La canción sonó en su casamiento.", true, "«Von unserer Hochzeit!»"),
  ]),
  "architektur-b2": practice("edificios", "Repasar argumentos sobre edificios con situaciones nuevas.", [
    pcz("Er gilt ___ bester Koch der Stadt.", "Pasa por ser el mejor cocinero de la ciudad.", ["als", "wie", "für", "von"], "als", "«gelten als»."),
    pcz("Ein neues Auto ___ uns zu teuer.", "Un auto nuevo nos saldría demasiado caro.", ["käme", "kämen", "kommen", "gekommen"], "käme", "«jemanden teuer kommen»."),
    pcz("Die neue Kollegin hat sich gut ___.", "La colega nueva se integró bien.", ["eingefügt", "einfügen", "ausgeführt", "verfügt"], "eingefügt", "«sich einfügen»."),
    qz("Te enterás de la obra cuando ya empezó. ¿Cómo lo decís?", ["Wir wurden vor vollendete Tatsachen gestellt.", "Wir wurden rechtzeitig gefragt.", "Der Neubau fügt sich gut ein.", "Das Haus steht leer."], "Wir wurden vor vollendete Tatsachen gestellt.", "Ante el hecho consumado."),
    { kind: "build", es: "Lo que hoy pasa por feo, mañana quizás sea de culto", answer: "Was heute als hässlich gilt, ist morgen vielleicht Kult", extra: ["Wer", "wie", "gestern"] },
    { kind: "write", es: "Decí que el edificio está vacío hace años.", references: ["Das Gebäude steht seit Jahren leer", "Seit Jahren steht das Gebäude leer"] },
    { kind: "dictation", de: "Funktional ist er, aber ohne jeden Charme", es: "Funcional es, pero sin el menor encanto" },
    { kind: "speak", de: "Ein Abriss käme die Stadt teurer als eine Sanierung", es: "Demolerlo le saldría a la ciudad más caro que renovarlo" },
  ], "Sin ventanas", "Una compradora y un agente inmobiliario", [
    ["f", "Lea", "Das Haus hat ja gar keine Fenster!", "¡Pero la casa no tiene ninguna ventana!"],
    ["m", "Herr Roth", "Der Architekt gilt als sehr konsequent.", "El arquitecto pasa por ser muy coherente."],
    ["f", "Lea", "Und wie sieht man hinaus?", "¿Y cómo se mira para afuera?"],
    ["m", "Herr Roth", "Gar nicht. So wird man auch nicht vom Neubau nebenan gestört.", "No se mira. Así tampoco molesta el edificio nuevo de al lado."],
  ], [
    ch("¿Qué tiene de raro la casa?", ["No tiene ventanas", "No tiene puerta", "Está torcida", "Es redonda"], "«gar keine Fenster»"),
    ch("¿Qué «ventaja» menciona Herr Roth?", ["No se ve el edificio de al lado", "Es barata", "Es cálida", "Es silenciosa"], "«nicht vom Neubau nebenan gestört»"),
    tf("Herr Roth admite que es un error.", false, "Lo presenta como coherencia."),
  ]),
  "zeit-b2": practice("el tiempo", "Repasar prioridades y apuro con situaciones nuevas.", [
    pcz("Ich habe ___ vorgenommen, früher aufzustehen.", "Me propuse levantarme más temprano.", ["mir", "mich", "sich", "ich"], "mir", "«sich etwas vornehmen»: dativo."),
    pcz("Trotz ___ Mühe hat es nicht geklappt.", "A pesar de todo el esfuerzo, no salió.", ["aller", "alle", "allem", "allen"], "aller", "Genitivo femenino."),
    pcz("Die Ferien sind viel zu schnell ___.", "Las vacaciones pasaron demasiado rápido.", ["vergangen", "vergessen", "gegangen", "begangen"], "vergangen", "«vergehen»: Partizip II."),
    qz("¿Qué significa «den Tag vertrödeln»?", ["Pasarlo sin hacer nada útil", "Planificarlo bien", "Trabajar todo el día", "Olvidar la fecha"], "Pasarlo sin hacer nada útil", "Perder el tiempo."),
    { kind: "build", es: "Cuanto más grande se es, más rápido pasan los años", answer: "Je älter man wird, desto schneller vergehen die Jahre", extra: ["als", "Jahr", "alt"] },
    { kind: "write", es: "Decí que perdiste toda la tarde en pavadas.", references: ["Ich habe den ganzen Nachmittag vertrödelt", "Den ganzen Nachmittag habe ich vertrödelt"] },
    { kind: "dictation", de: "Trotz aller Technik haben wir weniger Muße als früher", es: "A pesar de toda la técnica tenemos menos ocio que antes" },
    { kind: "speak", de: "Keine Zeit zu haben, gilt inzwischen als Statussymbol", es: "No tener tiempo ya pasa por símbolo de estatus" },
  ], "El curso de gestión del tiempo", "Una instructora y un alumno", [
    ["f", "Frau Aydin", "Willkommen im Kurs! Sie sind zwei Stunden zu spät.", "¡Bienvenido al curso! Llega dos horas tarde."],
    ["m", "Max", "Deshalb bin ich ja hier.", "Por eso mismo vengo."],
    ["f", "Frau Aydin", "Der Kurs ist gerade zu Ende.", "El curso acaba de terminar."],
    ["m", "Max", "Wunderbar! Dann habe ich zwei Stunden gespart.", "¡Maravilloso! Entonces me ahorré dos horas."],
  ], [
    ch("¿Por qué necesita Max el curso?", ["Siempre llega tarde", "Quiere un título", "Se aburre", "Lo manda el jefe"], "«Deshalb bin ich ja hier»"),
    ch("¿Cómo ve Max la situación?", ["Como un ahorro", "Como un fracaso", "Como una injusticia", "Como un problema"], "«zwei Stunden gespart»"),
    tf("Max participó de todo el curso.", false, "Llegó cuando terminaba."),
  ]),
};

const L: Record<string, Lesson> = {
  "duzen-b2": listening("un debate sobre el tuteo", "Seguir una discusión larga entre dos posturas.", "En la radio", "Una empresaria y un lingüista", [
    ["f", "Frau Lenz", "In meiner Firma duzen sich seit zwei Jahren alle.", "En mi empresa se tutean todos desde hace dos años."],
    ["m", "Herr Said", "Und hat sich dadurch etwas verändert?", "¿Y eso cambió algo?"],
    ["f", "Frau Lenz", "Natürlich! Die Leute kommen mit ihren Ideen direkt zu mir.", "¡Por supuesto! La gente viene directamente a mí con sus ideas."],
    ["m", "Herr Said", "Auch mit ihrer Kritik?", "¿También con sus críticas?"],
    ["f", "Frau Lenz", "Hm. Damit eher selten.", "Mmm. Con eso, más bien rara vez."],
    ["m", "Herr Said", "Sehen Sie. Die lockere Anrede täuscht über Hierarchien hinweg.", "¿Ve? El trato informal disimula las jerarquías."],
    ["f", "Frau Lenz", "Aber das Sie schafft doch künstliche Distanz.", "Pero el usted crea una distancia artificial."],
    ["m", "Herr Said", "Distanz kann auch schützen. Ein «Sie Idiot» sagt man seltener.", "La distancia también puede proteger. «Usted es un idiota» se dice menos."],
    ["f", "Frau Lenz", "Was empfehlen Sie also?", "¿Qué recomienda, entonces?"],
    ["m", "Herr Said", "Niemanden zwingen. Wer beim Sie bleiben will, darf das.", "No obligar a nadie. Quien quiera seguir de usted, que pueda."],
    ["f", "Frau Lenz", "Einverstanden. Wollen wir uns dann duzen? Ich bin Petra.", "De acuerdo. ¿Entonces nos tuteamos? Soy Petra."],
    ["m", "Herr Said", "Sehr freundlich, Frau Lenz. Ich denke darüber nach.", "Muy amable, señora Lenz. Lo voy a pensar."],
  ], [
    ch("¿Qué cambió en la empresa, según Frau Lenz?", ["La gente trae ideas", "Hay más peleas", "Nadie trabaja", "Bajaron los sueldos"], "«mit ihren Ideen direkt zu mir»"),
    ch("¿Qué es lo que casi nadie le lleva?", ["Críticas", "Ideas", "Café", "Facturas"], "«Damit eher selten»"),
    ch("¿Qué ventaja le ve Herr Said al usted?", ["Protege", "Es más corto", "Es moderno", "Es más divertido"], "«Distanz kann auch schützen»"),
    ch("¿Qué recomienda él?", ["No obligar a nadie", "Tutear a todos", "Prohibir el tuteo", "Usar solo apellidos"], "«Niemanden zwingen»"),
    tf("Al final, él acepta tutearse enseguida.", false, "«Ich denke darüber nach»"),
    tf("Frau Lenz cree que el usted crea distancia.", true, "«künstliche Distanz»"),
  ]),
  "musik-b2": listening("una científica de la música", "Seguir una entrevista larga sobre canciones pegadizas.", "En un podcast", "Un periodista y una investigadora", [
    ["m", "Herr Neumann", "Frau Aydin, warum gehen uns manche Lieder nicht aus dem Kopf?", "Señora Aydin, ¿por qué algunas canciones no se nos van de la cabeza?"],
    ["f", "Frau Aydin", "Sie sind einfach gebaut und überraschen an einer Stelle.", "Tienen una estructura simple y sorprenden en un punto."],
    ["m", "Herr Neumann", "Hilft es, sie zu verdrängen?", "¿Sirve de algo reprimirlas?"],
    ["f", "Frau Aydin", "Im Gegenteil. Hören Sie das Lied einmal ganz bis zum Schluss.", "Al contrario. Escuche la canción una vez entera, hasta el final."],
    ["m", "Herr Neumann", "Warum bis zum Schluss?", "¿Por qué hasta el final?"],
    ["f", "Frau Aydin", "Weil das Gehirn unfertige Dinge ungern loslässt.", "Porque al cerebro no le gusta soltar las cosas sin terminar."],
    ["m", "Herr Neumann", "Und woher kommt die Gänsehaut beim Refrain?", "¿Y de dónde viene la piel de gallina en el estribillo?"],
    ["f", "Frau Aydin", "Oft aus der Erinnerung. Mit manchen Liedern sind wir groß geworden.", "Muchas veces, del recuerdo. Con algunas canciones crecimos."],
    ["m", "Herr Neumann", "Lässt sich ein Hit also berechnen?", "Entonces, ¿se puede calcular un éxito?"],
    ["f", "Frau Aydin", "Nur im Nachhinein. Vorher irren sich alle, ich auch.", "Solo a posteriori. Antes se equivocan todos, yo también."],
    ["m", "Herr Neumann", "Welches Lied haben Sie gerade im Kopf?", "¿Qué canción tiene ahora en la cabeza?"],
    ["f", "Frau Aydin", "Die Melodie Ihrer Sendung. Seit drei Tagen. Vielen Dank auch.", "La melodía de su programa. Hace tres días. Muchísimas gracias."],
  ], [
    ch("¿Cómo son las canciones pegadizas?", ["Simples, con una sorpresa", "Muy largas", "Siempre tristes", "Sin letra"], "«einfach gebaut und überraschen an einer Stelle»"),
    ch("¿Qué consejo da?", ["Escucharla entera", "No pensar en ella", "Cantar otra", "Dormir"], "«einmal ganz bis zum Schluss»"),
    ch("¿De dónde viene muchas veces la piel de gallina?", ["De los recuerdos", "Del volumen", "Del frío", "De la letra"], "«Oft aus der Erinnerung»"),
    ch("¿Qué tiene ella en la cabeza?", ["La melodía del programa", "Un himno", "Nada", "Una publicidad"], "«Die Melodie Ihrer Sendung»"),
    tf("Un éxito se puede calcular de antemano.", false, "«Nur im Nachhinein»"),
    tf("Ella también se equivoca al pronosticar.", true, "«irren sich alle, ich auch»"),
  ]),
  "architektur-b2": listening("una asamblea de vecinos", "Seguir un debate largo sobre un edificio.", "En una reunión vecinal", "Una arquitecta y un vecino", [
    ["m", "Herr Roth", "Das alte Kaufhaus steht seit neun Jahren leer. Weg damit!", "La vieja tienda está vacía hace nueve años. ¡Que la saquen!"],
    ["f", "Frau Beck", "Ein Abriss käme uns teurer als eine Sanierung.", "Demolerla nos saldría más caro que renovarla."],
    ["m", "Herr Roth", "Aber schauen Sie es sich doch an! Es ist ein grauer Kasten.", "¡Pero mírela! Es un cajón gris."],
    ["f", "Frau Beck", "Was heute als hässlich gilt, ist morgen vielleicht Kult.", "Lo que hoy pasa por feo, mañana quizás sea de culto."],
    ["m", "Herr Roth", "Morgen bin ich tot. Was soll denn hinein?", "Mañana estoy muerto. ¿Y qué va a ir adentro?"],
    ["f", "Frau Beck", "Unten eine Bibliothek, oben dreißig Wohnungen.", "Abajo una biblioteca, arriba treinta departamentos."],
    ["m", "Herr Roth", "Bezahlbare? Oder wieder nur für Reiche?", "¿Accesibles? ¿O de nuevo solo para ricos?"],
    ["f", "Frau Beck", "Die Hälfte ist für Familien mit kleinem Einkommen.", "La mitad es para familias de bajos ingresos."],
    ["m", "Herr Roth", "Hm. Und diesmal werden wir vorher gefragt?", "Mmm. ¿Y esta vez nos preguntan antes?"],
    ["f", "Frau Beck", "Deshalb sitzen wir hier. Niemand wird vor vollendete Tatsachen gestellt.", "Por eso estamos acá. A nadie se lo pone ante el hecho consumado."],
    ["m", "Herr Roth", "Gut. Aber bitte streichen Sie den Kasten wenigstens gelb.", "Bueno. Pero por favor, al menos píntelo de amarillo."],
    ["f", "Frau Beck", "Gelb? Dann sieht er aus wie Käse.", "¿De amarillo? Va a parecer un queso."],
  ], [
    ch("¿Qué quiere al principio Herr Roth?", ["Demoler el edificio", "Comprarlo", "Conservarlo gris", "Vivir ahí"], "«Weg damit!»"),
    ch("¿Qué argumento económico da Frau Beck?", ["Renovar es más barato", "El terreno no vale nada", "El Estado paga todo", "Hay un comprador"], "«teurer als eine Sanierung»"),
    ch("¿Qué habrá en la planta baja?", ["Una biblioteca", "Una tienda", "Un café", "Departamentos"], "«Unten eine Bibliothek»"),
    ch("¿Qué condición pone Herr Roth al final?", ["Que lo pinten de amarillo", "Que sea más bajo", "Que haya cocheras", "Que le den un departamento"], "«den Kasten wenigstens gelb»"),
    tf("Todos los departamentos serán de lujo.", false, "«Die Hälfte ist für Familien mit kleinem Einkommen»"),
    tf("Los vecinos participan antes de la decisión.", true, "«Deshalb sitzen wir hier»"),
  ]),
  "zeit-b2": listening("un experto en aburrirse", "Seguir una entrevista larga sobre el ocio.", "En la radio", "Una periodista y un filósofo", [
    ["f", "Anna", "Herr Said, Sie fordern mehr Langeweile. Ist das Ihr Ernst?", "Señor Said, usted reclama más aburrimiento. ¿Lo dice en serio?"],
    ["m", "Herr Said", "Vollkommen. Die besten Ideen kommen beim Nichtstun.", "Completamente. Las mejores ideas llegan cuando no se hace nada."],
    ["f", "Anna", "Aber mir läuft doch ständig die Zeit davon!", "¡Pero si a mí el tiempo se me escapa todo el tiempo!"],
    ["m", "Herr Said", "Weil Sie sich zu viel auf einmal vornehmen. Was stand heute auf Ihrer Liste?", "Porque se propone demasiado de una sola vez. ¿Qué había hoy en su lista?"],
    ["f", "Anna", "Neunzehn Punkte. Geschafft habe ich vier.", "Diecinueve puntos. Hice cuatro."],
    ["m", "Herr Said", "Dann schreiben Sie morgen vier auf.", "Entonces mañana anote cuatro."],
    ["f", "Anna", "Und was ist mit den anderen fünfzehn?", "¿Y qué pasa con los otros quince?"],
    ["m", "Herr Said", "Davon erledigt sich die Hälfte von selbst.", "La mitad se resuelve sola."],
    ["f", "Anna", "Haben Menschen früher wirklich mehr Muße gehabt?", "¿Antes la gente tenía de verdad más ocio?"],
    ["m", "Herr Said", "Nicht unbedingt. Aber sie haben sich nicht dafür geschämt.", "No necesariamente. Pero no se avergonzaban de eso."],
    ["f", "Anna", "Was machen Sie nach diesem Gespräch?", "¿Qué hace después de esta charla?"],
    ["m", "Herr Said", "Ich habe drei Termine, zwei Vorträge und einen Zug. Fragen Sie nicht.", "Tengo tres reuniones, dos conferencias y un tren. No pregunte."],
  ], [
    ch("¿Qué defiende Herr Said?", ["El aburrimiento", "Las listas largas", "La puntualidad", "La tecnología"], "«mehr Langeweile»"),
    ch("¿Cuántas tareas hizo Anna hoy?", ["Cuatro", "Diecinueve", "Quince", "Ninguna"], "«Geschafft habe ich vier»"),
    ch("¿Qué dice de la gente de antes?", ["No se avergonzaba del ocio", "Trabajaba menos", "Era más feliz", "Dormía más"], "«haben sich nicht dafür geschämt»"),
    ch("¿Qué contradicción muestra el final?", ["Él mismo está sobrecargado", "No le gusta hablar", "Odia los trenes", "Está jubilado"], "«drei Termine, zwei Vorträge und einen Zug»"),
    tf("Recomienda anotar más tareas.", false, "«schreiben Sie morgen vier auf»"),
    tf("Cree que muchas tareas se resuelven solas.", true, "«die Hälfte von selbst»"),
  ]),
};

const T: Record<string, Lesson> = {
  "duzen-b2": thema("palabras del trato", "🎩", "Sumar palabras sobre formas de tratar.", ["Estas palabras aparecen al hablar de confianza y distancia."], ["Trato."], [
    w("das Duzen", "el tuteo", "👋", "Das Duzen am Arbeitsplatz ist Geschmackssache.", "El tuteo en el trabajo es cuestión de gustos."),
    w("die Förmlichkeit", "la formalidad", "🎩", "Die Förmlichkeit verschwand mit dem zweiten Glas.", "La formalidad desapareció con la segunda copa."),
    w("der Umgangston", "el tono de trato", "🗯️", "Der Umgangston in der Küche ist rau, aber herzlich.", "El trato en la cocina es áspero, pero cordial."),
  ], [
    cz("Das ___ am Arbeitsplatz ist Geschmackssache.", "El tuteo en el trabajo es cuestión de gustos.", ["Duzen", "Dutzend", "Sitzen", "Putzen"], "Duzen", "Decirse «du»."),
    cz("Die ___ verschwand mit dem zweiten Glas.", "La formalidad desapareció con la segunda copa.", ["Förmlichkeit", "Fröhlichkeit", "Freundlichkeit", "Öffentlichkeit"], "Förmlichkeit", "«förmlich» = formal."),
    { kind: "build", es: "El trato en la cocina es áspero, pero cordial", answer: "Der Umgangston in der Küche ist rau, aber herzlich", extra: ["die", "sondern", "rauer"] },
    { kind: "write", es: "Decí que el tuteo en el trabajo es cuestión de gustos.", references: ["Das Duzen am Arbeitsplatz ist Geschmackssache", "Duzen am Arbeitsplatz ist Geschmackssache"] },
    { kind: "dictation", de: "Die Förmlichkeit verschwand mit dem zweiten Glas", es: "La formalidad desapareció con la segunda copa" },
  ], "La multa", "Una policía y un conductor", [
    ["m", "Tom", "Ach komm, drück mal ein Auge zu!", "¡Ay, dale, hacé la vista gorda!"],
    ["f", "Frau Lenz", "Haben Sie mich gerade geduzt?", "¿Me acaba de tutear?"],
    ["m", "Tom", "Ich wollte nur etwas Förmlichkeit abbauen.", "Solo quería bajar un poco la formalidad."],
    ["f", "Frau Lenz", "Gern. Du zahlst jetzt achtzig Euro.", "Con gusto. Ahora me pagás ochenta euros."],
  ], [
    ch("¿Qué quiere Tom?", ["Que no le haga la multa", "Una dirección", "Un café", "Su nombre"], "«drück mal ein Auge zu!»"),
    ch("¿Cómo reacciona la policía?", ["Lo tutea y le cobra igual", "Se ofende y se va", "Perdona la multa", "Lo detiene"], "«Du zahlst jetzt achtzig Euro»"),
    tf("El tuteo le sirvió a Tom.", false, "Paga igual."),
  ]),
  "musik-b2": thema("palabras de la música", "🎚️", "Sumar palabras sobre canciones.", ["Estas palabras aparecen al comentar una canción."], ["Canciones."], [
    w("der Ohrwurm", "la canción pegadiza", "🐛", "Der Ohrwurm quält mich seit dem Frühstück.", "La canción pegadiza me tortura desde el desayuno."),
    w("die Klangfarbe", "el timbre", "🎨", "Die Klangfarbe ihrer Stimme erinnert an Karamell.", "El timbre de su voz hace pensar en caramelo."),
    w("der Jubelruf", "el grito de júbilo", "📣", "Der Jubelruf kam ausgerechnet in der leisesten Stelle.", "El grito de júbilo llegó justo en la parte más suave."),
  ], [
    cz("Der ___ quält mich seit dem Frühstück.", "La canción pegadiza me tortura desde el desayuno.", ["Ohrwurm", "Ohrring", "Regenwurm", "Bücherwurm"], "Ohrwurm", "«Ohr» + «Wurm»: se mete en el oído."),
    cz("Die ___ ihrer Stimme erinnert an Karamell.", "El timbre de su voz hace pensar en caramelo.", ["Klangfarbe", "Haarfarbe", "Wandfarbe", "Hautfarbe"], "Klangfarbe", "Color del sonido."),
    { kind: "build", es: "El grito de júbilo llegó justo en la parte más suave", answer: "Der Jubelruf kam ausgerechnet in der leisesten Stelle", extra: ["leise", "die", "lautesten"] },
    { kind: "write", es: "Decí que la canción pegadiza te tortura desde el desayuno.", references: ["Der Ohrwurm quält mich seit dem Frühstück", "Seit dem Frühstück quält mich der Ohrwurm"] },
    { kind: "dictation", de: "Die Klangfarbe ihrer Stimme erinnert an Karamell", es: "El timbre de su voz hace pensar en caramelo" },
  ], "Al médico por una canción", "Una paciente y un médico", [
    ["f", "Lea", "Herr Doktor, ich habe seit drei Wochen einen Ohrwurm.", "Doctor, hace tres semanas que tengo una canción pegada."],
    ["m", "Herr Roth", "Welchen denn? Summen Sie mal!", "¿Cuál es? ¡Tararéela un poco!"],
    ["f", "Lea", "Da-da-da, Käse für den Bäcker …", "Da-da-da, queso para el panadero…"],
    ["m", "Herr Roth", "Oh nein. Gehen Sie bitte. Das ist ansteckend.", "Ay, no. Váyase, por favor. Es contagioso."],
  ], [
    ch("¿Qué problema tiene Lea?", ["Una canción pegada", "Dolor de oído", "Sordera", "Tos"], "«einen Ohrwurm»"),
    ch("¿Por qué la echa el médico?", ["Se le pega la canción", "Llega tarde", "Canta mal", "Es viernes"], "«Das ist ansteckend»"),
    tf("Hace tres días que la tiene.", false, "«seit drei Wochen»"),
  ]),
  "architektur-b2": thema("palabras de arquitectura", "🏢", "Sumar palabras sobre edificios.", ["Estas palabras aparecen cuando se discute una obra."], ["Edificios."], [
    w("die Bausünde", "el adefesio arquitectónico", "🙈", "Die Bausünde steht direkt neben dem Dom.", "El adefesio está justo al lado de la catedral."),
    w("der Betonklotz", "el mamotreto de hormigón", "🧱", "Der Betonklotz wirft Schatten bis ins Nachbardorf.", "El mamotreto de hormigón da sombra hasta el pueblo vecino."),
    w("die Dachterrasse", "la terraza", "🌇", "Die Dachterrasse ist nur für den Vorstand.", "La terraza es solo para el directorio."),
  ], [
    cz("Die ___ ist nur für den Vorstand.", "La terraza es solo para el directorio.", ["Dachterrasse", "Tiefgarage", "Rolltreppe", "Baustelle"], "Dachterrasse", "«Dach» + «Terrasse»."),
    cz("Die ___ steht direkt neben dem Dom.", "El adefesio está justo al lado de la catedral.", ["Bausünde", "Baustelle", "Bauleitung", "Baumwolle"], "Bausünde", "«Bau» + «Sünde» (pecado)."),
    { kind: "build", es: "El mamotreto de hormigón da sombra hasta el pueblo vecino", answer: "Der Betonklotz wirft Schatten bis ins Nachbardorf", extra: ["Licht", "im", "werfen"] },
    { kind: "write", es: "Decí que el adefesio está justo al lado de la catedral.", references: ["Die Bausünde steht direkt neben dem Dom", "Direkt neben dem Dom steht die Bausünde"] },
    { kind: "dictation", de: "Die Dachterrasse ist nur für den Vorstand", es: "La terraza es solo para el directorio" },
  ], "La mejor vista", "Una guía y un turista", [
    ["m", "Pablo", "Warum wohnen Sie ausgerechnet in diesem Betonklotz?", "¿Por qué vive justo en ese mamotreto de hormigón?"],
    ["f", "Frau Aydin", "Wegen der schönsten Aussicht der Stadt.", "Por la vista más linda de la ciudad."],
    ["m", "Pablo", "Sieht man von dort den Dom?", "¿Desde ahí se ve la catedral?"],
    ["f", "Frau Aydin", "Ja. Und als Einzige sehe ich den Betonklotz nicht.", "Sí. Y soy la única que no ve el mamotreto."],
  ], [
    ch("¿Por qué vive ahí Frau Aydin?", ["Por la vista", "Por el precio", "Por el trabajo", "Por la familia"], "«Wegen der schönsten Aussicht»"),
    ch("¿Cuál es la gracia de la respuesta?", ["Desde adentro no se ve el edificio feo", "La catedral es fea", "No hay ventanas", "Vive en la catedral"], "«sehe ich den Betonklotz nicht»"),
    tf("Desde su casa se ve la catedral.", true, "«Ja»"),
  ]),
  "zeit-b2": thema("palabras del apuro", "🐌", "Sumar palabras sobre ritmo y descanso.", ["Estas palabras aparecen cuando falta (o sobra) tiempo."], ["Ritmo."], [
    w("die Hektik", "el ajetreo", "🌪️", "Die Hektik beginnt bei uns schon vor dem Wecker.", "El ajetreo en casa empieza ya antes del despertador."),
    w("der Müßiggang", "la holganza", "🛌", "Der Müßiggang ist angeblich aller Laster Anfang.", "La holganza es, supuestamente, el comienzo de todos los vicios."),
    w("der Zeitfresser", "el devorador de tiempo", "👾", "Der Zeitfresser Nummer eins passt in jede Hosentasche.", "El devorador de tiempo número uno entra en cualquier bolsillo."),
  ], [
    cz("Die ___ beginnt bei uns schon vor dem Wecker.", "El ajetreo en casa empieza ya antes del despertador.", ["Hektik", "Technik", "Grammatik", "Klinik"], "Hektik", "Apuro, corridas."),
    cz("Der ___ Nummer eins passt in jede Hosentasche.", "El devorador de tiempo número uno entra en cualquier bolsillo.", ["Zeitfresser", "Zeitungsleser", "Zeitraum", "Taschenrechner"], "Zeitfresser", "«Zeit» + «fressen»."),
    { kind: "build", es: "La holganza es, supuestamente, el comienzo de todos los vicios", answer: "Der Müßiggang ist angeblich aller Laster Anfang", extra: ["alle", "Ende", "das"] },
    { kind: "write", es: "Decí que el ajetreo en casa empieza ya antes del despertador.", references: ["Die Hektik beginnt bei uns schon vor dem Wecker", "Bei uns beginnt die Hektik schon vor dem Wecker"] },
    { kind: "dictation", de: "Der Zeitfresser Nummer eins passt in jede Hosentasche", es: "El devorador de tiempo número uno entra en cualquier bolsillo" },
  ], "Siete horas por día", "Un hijo y su madre", [
    ["f", "Eva", "Tim, dein Handy sagt: sieben Stunden am Tag!", "Tim, tu celular dice: ¡siete horas por día!"],
    ["m", "Tim", "Das ist gar nicht viel. Und deins?", "No es tanto. ¿Y el tuyo?"],
    ["f", "Eva", "Meins? Das ist kaputt.", "¿El mío? Está roto."],
    ["m", "Tim", "Hier steht: acht Stunden. Rezepte und Katzen.", "Acá dice: ocho horas. Recetas y gatos."],
    ["f", "Eva", "Das war Arbeit!", "¡Eso era trabajo!"],
  ], [
    ch("¿Quién usa más el celular?", ["Eva", "Tim", "Los dos igual", "Nadie"], "«acht Stunden» frente a «sieben»"),
    ch("¿Qué excusa da Eva primero?", ["Que está roto", "Que es de otro", "Que trabaja", "Que es viejo"], "«Das ist kaputt»"),
    tf("El celular de Eva no funciona.", false, "Era una excusa."),
  ]),
};

const F = {
  "duzen-b2": { prompt: "¿Tutear en el trabajo, sí o no? Escribí un comentario: compará las costumbres de tu país con las alemanas, mencioná ventajas y desventajas y tu conclusión.", focus: ["geduzt werden / sich duzen", "beim Sie bleiben", "… täuscht darüber hinweg, dass …"], minSentences: 7 },
  "musik-b2": { prompt: "Presentá una canción que signifique mucho para vos: cómo suena, de qué trata la letra, qué te provoca y con qué momento de tu vida la relacionás.", focus: ["geht mir nicht aus dem Kopf", "Mit … bin ich groß geworden", "Je …, umso … / lässt sich"], minSentences: 7 },
  "architektur-b2": { prompt: "En tu ciudad quieren demoler un edificio viejo y feo. Escribí una carta al diario: tu postura, dos argumentos, una objeción y una propuesta.", focus: ["gelten als", "… käme die Stadt teurer als …", "sich einfügen / vor vollendete Tatsachen stellen"], minSentences: 7 },
  "zeit-b2": { prompt: "¿Por qué nadie tiene tiempo? Escribí un texto: describí el problema, un ejemplo tuyo, posibles causas y qué cambiarías.", focus: ["Je …, desto …", "sich etwas vornehmen", "Trotz … / vergehen"], minSentences: 7 },
};

export const PACK_LEBEN_72: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
