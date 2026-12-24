// A1: el lago, la ciudad, buscar las llaves, el circo.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("see-a1", "Un día en el lago", "🛶", "A1", "Pasear en bote, comer y mirar el agua.", [
    lesson("a1-se-boot", "En el bote", "Alquilar un bote y decir qué ves.", "🚣", [
      v("Wir mieten heute ein Boot.", "Hoy alquilamos un bote.", "🚣", "Wir mieten heute ein Boot. Kannst du rudern?", "Hoy alquilamos un bote. ¿Sabés remar?"),
      v("Der See ist groß und blau.", "El lago es grande y azul.", "🌊", "Der See ist groß und blau. Dort ist eine kleine Insel.", "El lago es grande y azul. Ahí hay una isla chiquita."),
      v("Siehst du die Enten?", "¿Ves los patos?", "🦆", "Siehst du die Enten? Sie haben Hunger.", "¿Ves los patos? Tienen hambre."),
      v("Wir sitzen unter einem Baum.", "Estamos sentados abajo de un árbol.", "🌳", "Wir sitzen unter einem Baum. Hier ist es nicht so heiß.", "Estamos sentados abajo de un árbol. Acá no hace tanto calor."),
      v("Mein Hut liegt im Wasser!", "¡Mi sombrero está en el agua!", "👒", "Mein Hut liegt im Wasser! Der Wind war zu stark.", "¡Mi sombrero está en el agua! El viento era muy fuerte."),
      v("Eine Stunde kostet zwölf Euro.", "Una hora cuesta doce euros.", "⏱️", "Eine Stunde kostet zwölf Euro. Das Boot ist gelb.", "Una hora cuesta doce euros. El bote es amarillo."),
    ], [
      cz("Wir mieten heute ___ Boot.", "Hoy alquilamos un bote.", ["ein", "eine", "einen", "einem"], "ein", "«das Boot»: ein."),
      cz("___ du die Enten?", "¿Ves los patos?", ["Siehst", "Sehe", "Sieht", "Seht"], "Siehst", "du siehst (e → ie)."),
      cz("Wir sitzen unter ___ Baum.", "Estamos sentados abajo de un árbol.", ["einem", "einen", "ein", "eine"], "einem", "Dónde: dativo."),
      cz("Der See ___ groß und blau.", "El lago es grande y azul.", ["ist", "sind", "bin", "bist"], "ist", "er ist."),
      { kind: "build", es: "¡Mi sombrero está en el agua!", answer: "Mein Hut liegt im Wasser", extra: ["Meine", "ins", "liegen"] },
      { kind: "write", es: "Decí que hoy alquilan un bote.", references: ["Wir mieten heute ein Boot", "Heute mieten wir ein Boot"] },
      { kind: "dictation", de: "Eine Stunde kostet zwölf Euro", es: "Una hora cuesta doce euros" },
      { kind: "speak", de: "Siehst du die Enten", es: "¿Ves los patos?" },
    ], "¿Quién rema?", "Una pareja en un bote", [
      ["f", "Lea", "Der See ist groß und blau. So schön!", "El lago es grande y azul. ¡Qué lindo!"],
      ["m", "Jan", "Ja. Und ich bin müde. Rudere du, bitte!", "Sí. Y yo estoy cansado. ¡Remá vos, por favor!"],
      ["f", "Lea", "Ich? Nein, ich sehe die Enten an.", "¿Yo? No, yo miro los patos."],
      ["m", "Jan", "Wer rudert dann?", "¿Y entonces quién rema?"],
      ["f", "Lea", "Der Wind!", "¡El viento!"],
    ], [
      ch("¿Quién está cansado?", ["Jan", "Lea", "Los dos", "Nadie"], "«Und ich bin müde»"),
      ch("¿Qué mira Lea?", ["Los patos", "Un libro", "La isla", "El reloj"], "«ich sehe die Enten an»"),
      tf("Lea quiere remar.", false, "«Ich? Nein»"),
    ], ["«der See» = el lago; «die See» = el mar. ¡El artículo cambia el significado!"], []),
  ], "Alquilás botes en un lago alemán. Tratás de usted. Hablás despacio, le preguntás al usuario cuántas personas son, cuánto tiempo quieren y si saben nadar.", "Guten Tag! Möchten Sie ein Boot mieten?", "¡Buen día! ¿Quiere alquilar un bote?"),

  unit("stadt-a1", "Un paseo por la ciudad", "🏙️", "A1", "Decir qué hay en tu ciudad y dónde queda.", [
    lesson("a1-st-platz", "En el centro", "Describir la ciudad y ubicar lugares.", "🗺️", [
      v("Meine Stadt ist klein, aber schön.", "Mi ciudad es chica, pero linda.", "🏘️", "Meine Stadt ist klein, aber schön. Alle kennen alle.", "Mi ciudad es chica, pero linda. Todos conocen a todos."),
      v("Hier gibt es viele Brücken.", "Acá hay muchos puentes.", "🌉", "Hier gibt es viele Brücken. Ich zähle zehn!", "Acá hay muchos puentes. ¡Cuento diez!"),
      v("Das Rathaus ist sehr alt.", "La municipalidad es muy vieja.", "🏛️", "Das Rathaus ist sehr alt. Die Uhr geht falsch.", "La municipalidad es muy vieja. El reloj anda mal."),
      v("Der Markt ist neben der Kirche.", "El mercado está al lado de la iglesia.", "⛪", "Der Markt ist neben der Kirche. Dort kaufe ich Obst.", "El mercado está al lado de la iglesia. Ahí compro fruta."),
      v("Am Abend sind die Straßen leer.", "De noche las calles están vacías.", "🌙", "Am Abend sind die Straßen leer. Nur eine Katze ist da.", "De noche las calles están vacías. Solo hay un gato."),
      v("Wir gehen zu Fuß ins Zentrum.", "Vamos caminando al centro.", "🚶", "Wir gehen zu Fuß ins Zentrum. Es ist nicht weit.", "Vamos caminando al centro. No es lejos."),
    ], [
      cz("Hier ___ es viele Brücken.", "Acá hay muchos puentes.", ["gibt", "geben", "gebe", "gibst"], "gibt", "«es gibt» = hay."),
      cz("Der Markt ist neben ___ Kirche.", "El mercado está al lado de la iglesia.", ["der", "die", "den", "das"], "der", "Dónde: dativo femenino."),
      cz("Wir gehen ___ Fuß ins Zentrum.", "Vamos caminando al centro.", ["zu", "mit", "bei", "an"], "zu", "«zu Fuß» = caminando."),
      cz("Am Abend ___ die Straßen leer.", "De noche las calles están vacías.", ["sind", "ist", "seid", "bin"], "sind", "Plural: sind."),
      { kind: "build", es: "Mi ciudad es chica, pero linda", answer: "Meine Stadt ist klein, aber schön", extra: ["Mein", "sind", "oder"] },
      { kind: "write", es: "Decí que acá hay muchos puentes.", references: ["Hier gibt es viele Brücken", "Es gibt hier viele Brücken"] },
      { kind: "dictation", de: "Das Rathaus ist sehr alt", es: "La municipalidad es muy vieja" },
      { kind: "speak", de: "Wir gehen zu Fuß ins Zentrum", es: "Vamos caminando al centro" },
    ], "Una ciudad muy chica", "Un vecino le muestra el pueblo a una visita", [
      ["m", "Tom", "Das ist mein Zentrum: Rathaus, Kirche, Markt.", "Este es mi centro: municipalidad, iglesia, mercado."],
      ["f", "Eva", "Schön! Und was gibt es noch?", "¡Lindo! ¿Y qué más hay?"],
      ["m", "Tom", "Einen Bäcker und eine Brücke.", "Un panadero y un puente."],
      ["f", "Eva", "Und dann?", "¿Y después?"],
      ["m", "Tom", "Dann kommt schon die nächste Stadt.", "Después ya viene la próxima ciudad."],
    ], [
      ch("¿Qué hay en el centro?", ["Municipalidad, iglesia y mercado", "Un cine y un museo", "Tres puentes", "Un hotel"], "«Rathaus, Kirche, Markt»"),
      ch("¿Cómo es la ciudad de Tom?", ["Muy chica", "Muy grande", "Muy cara", "Muy nueva"], "«Dann kommt schon die nächste Stadt»"),
      tf("Hay un panadero.", true, "«Einen Bäcker»"),
    ], ["«es gibt» + acusativo sirve para singular y plural: «Es gibt einen Park», «Es gibt viele Parks»."], []),
  ], "Sos turista alemán/a y visitás la ciudad del usuario. Tratás de usted. Hablás despacio y le preguntás qué hay para ver, dónde queda y si se puede ir caminando.", "Entschuldigung, wohnen Sie hier? Was gibt es in dieser Stadt?", "Disculpe, ¿vive acá? ¿Qué hay en esta ciudad?"),

  unit("suche-a1", "¿Dónde están mis llaves?", "🔑", "A1", "Buscar cosas y decir dónde están.", [
    lesson("a1-su-schluessel", "Abajo del sillón", "Usar auf, unter, in y neben para encontrar algo.", "🔦", [
      v("Mein Schlüssel ist nicht da.", "Mi llave no está.", "🔑", "Mein Schlüssel ist nicht da. Ich suche schon eine Stunde.", "Mi llave no está. Ya la busco hace una hora."),
      v("Ist er vielleicht in der Jacke?", "¿Estará en la campera?", "🧥", "Ist er vielleicht in der Jacke? Nein, dort ist nur ein Bonbon.", "¿Estará en la campera? No, ahí hay solo un caramelo."),
      v("Deine Brille liegt auf dem Tisch.", "Tus anteojos están sobre la mesa.", "👓", "Deine Brille liegt auf dem Tisch. Siehst du sie nicht?", "Tus anteojos están sobre la mesa. ¿No los ves?", "«die Brille» es singular en alemán."),
      v("Unter dem Sofa ist nur eine Socke.", "Abajo del sillón hay solo una media.", "🧦", "Unter dem Sofa ist nur eine Socke. Und viel Staub.", "Abajo del sillón hay solo una media. Y mucho polvo."),
      v("Ich finde mein Handy nicht.", "No encuentro mi celular.", "📱", "Ich finde mein Handy nicht. Kannst du mich anrufen?", "No encuentro mi celular. ¿Me podés llamar?"),
      v("Da ist er ja!", "¡Ahí está!", "🎉", "Da ist er ja! Der Schlüssel war im Kühlschrank.", "¡Ahí está! La llave estaba en la heladera."),
    ], [
      cz("Deine Brille liegt auf ___ Tisch.", "Tus anteojos están sobre la mesa.", ["dem", "der", "den", "das"], "dem", "«der Tisch», dónde: dem."),
      cz("Ich finde ___ Handy nicht.", "No encuentro mi celular.", ["mein", "meine", "meinen", "meiner"], "mein", "«das Handy»: mein."),
      cz("Ist er vielleicht in ___ Jacke?", "¿Estará en la campera?", ["der", "die", "den", "das"], "der", "«die Jacke», dónde: der."),
      cz("Mein Schlüssel ist ___ da.", "Mi llave no está.", ["nicht", "kein", "keine", "nichts"], "nicht", "«da» se niega con «nicht»."),
      { kind: "build", es: "Abajo del sillón hay solo una media", answer: "Unter dem Sofa ist nur eine Socke", extra: ["das", "Auf", "ein"] },
      { kind: "write", es: "Decí que no encontrás tu celular.", references: ["Ich finde mein Handy nicht", "Mein Handy finde ich nicht"] },
      { kind: "dictation", de: "Deine Brille liegt auf dem Tisch", es: "Tus anteojos están sobre la mesa" },
      { kind: "speak", de: "Mein Schlüssel ist nicht da", es: "Mi llave no está" },
    ], "Los anteojos del abuelo", "Un abuelo y su nieta", [
      ["m", "Opa", "Mia, wo ist meine Brille?", "Mia, ¿dónde están mis anteojos?"],
      ["f", "Mia", "Nicht auf dem Tisch und nicht unter dem Sofa.", "Sobre la mesa no, y abajo del sillón tampoco."],
      ["m", "Opa", "Ohne Brille finde ich sie nie!", "¡Sin anteojos no los encuentro nunca!"],
      ["f", "Mia", "Opa, sie ist auf deiner Nase.", "Abuelo, los tenés en la nariz."],
      ["m", "Opa", "Da ist sie ja! Danke!", "¡Ahí están! ¡Gracias!"],
    ], [
      ch("¿Qué busca el abuelo?", ["Sus anteojos", "Su llave", "Su celular", "Su media"], "«wo ist meine Brille?»"),
      ch("¿Dónde estaban?", ["En su nariz", "Sobre la mesa", "En la heladera", "Abajo del sillón"], "«auf deiner Nase»"),
      tf("Mia los encuentra.", true, "Se lo dice al abuelo."),
    ], ["Dónde está algo → dativo: auf dem Tisch, unter dem Bett, in der Tasche."], []),
  ], "Vivís con el usuario en Alemania y siempre perdés cosas. Tuteás (du). Hablás despacio, le preguntás dónde están tus llaves, tus anteojos y tu celular, y buscás donde te dice.", "Hilfe! Ich finde meinen Schlüssel nicht. Hast du ihn gesehen?", "¡Auxilio! No encuentro mi llave. ¿La viste?"),

  unit("zirkus-a1", "En el circo", "🎪", "A1", "Contar qué ves y qué te gusta de un show.", [
    lesson("a1-zi-clown", "El payaso y el elefante", "Describir qué hacen los artistas.", "🤡", [
      v("Der Clown hat eine rote Nase.", "El payaso tiene la nariz roja.", "🤡", "Der Clown hat eine rote Nase. Seine Schuhe sind riesig.", "El payaso tiene la nariz roja. Sus zapatos son enormes."),
      v("Die Frau tanzt auf einem Pferd.", "La mujer baila arriba de un caballo.", "🐎", "Die Frau tanzt auf einem Pferd. Das ist fantastisch!", "La mujer baila arriba de un caballo. ¡Es fantástico!"),
      v("Alle Kinder lachen laut.", "Todos los chicos se ríen fuerte.", "😂", "Alle Kinder lachen laut. Oma lacht auch.", "Todos los chicos se ríen fuerte. La abuela también se ríe."),
      v("Ich habe ein bisschen Angst.", "Tengo un poco de miedo.", "😨", "Ich habe ein bisschen Angst. Der Mann steht sehr hoch!", "Tengo un poco de miedo. ¡El hombre está parado muy alto!"),
      v("Der Zauberer hat meine Uhr!", "¡El mago tiene mi reloj!", "🎩", "Der Zauberer hat meine Uhr! Wie macht er das?", "¡El mago tiene mi reloj! ¿Cómo lo hace?"),
      v("In der Pause kaufen wir Popcorn.", "En el intervalo compramos pochoclo.", "🍿", "In der Pause kaufen wir Popcorn. Eine große Tüte, bitte!", "En el intervalo compramos pochoclo. ¡Una bolsa grande, por favor!"),
    ], [
      cz("Der Clown hat eine ___ Nase.", "El payaso tiene la nariz roja.", ["rote", "roter", "rotes", "roten"], "rote", "Femenino con «eine»: -e."),
      cz("Die Frau tanzt auf ___ Pferd.", "La mujer baila arriba de un caballo.", ["einem", "einen", "ein", "eine"], "einem", "«das Pferd», dónde: einem."),
      cz("Alle Kinder ___ laut.", "Todos los chicos se ríen fuerte.", ["lachen", "lacht", "lache", "lachst"], "lachen", "sie (plural) → -en."),
      cz("Ich ___ ein bisschen Angst.", "Tengo un poco de miedo.", ["habe", "bin", "hat", "ist"], "habe", "«Angst haben» = tener miedo."),
      { kind: "build", es: "En el intervalo compramos pochoclo", answer: "In der Pause kaufen wir Popcorn", extra: ["die", "kauft", "Im"] },
      { kind: "write", es: "Decí que tenés un poco de miedo.", references: ["Ich habe ein bisschen Angst", "Ich habe etwas Angst"] },
      { kind: "dictation", de: "Der Clown hat eine rote Nase", es: "El payaso tiene la nariz roja" },
      { kind: "speak", de: "Alle Kinder lachen laut", es: "Todos los chicos se ríen fuerte" },
    ], "El gran mago", "Un mago y una espectadora", [
      ["m", "Max", "Guten Abend! Ich brauche eine Uhr.", "¡Buenas noches! Necesito un reloj."],
      ["f", "Frau Beck", "Hier, nehmen Sie meine Uhr.", "Tome, use mi reloj."],
      ["m", "Max", "Eins, zwei, drei: Sie ist weg!", "Uno, dos, tres: ¡desapareció!"],
      ["f", "Frau Beck", "Super! Und jetzt zurück, bitte.", "¡Genial! Y ahora devuélvamelo, por favor."],
      ["m", "Max", "Das lerne ich nächste Woche.", "Eso lo aprendo la semana que viene."],
    ], [
      ch("¿Qué necesita el mago?", ["Un reloj", "Un sombrero", "Un caballo", "Una moneda"], "«Ich brauche eine Uhr»"),
      ch("¿Qué problema hay al final?", ["No sabe hacerlo aparecer", "Se cayó", "No hay luz", "Está enfermo"], "«Das lerne ich nächste Woche»"),
      tf("El reloj vuelve enseguida.", false, "El mago todavía no aprendió esa parte."),
    ], ["«Angst haben», «Hunger haben», «Durst haben»: sin artículo, como en español."], []),
  ], "Trabajás en un circo alemán. Tuteás (du). Hablás despacio, le preguntás al usuario qué le gusta más: los payasos, los caballos o el mago, y de qué tiene miedo.", "Hallo und willkommen im Zirkus! Bist du zum ersten Mal hier?", "¡Hola y bienvenido al circo! ¿Es la primera vez que venís?"),
];

export const PACK_LEBEN_69: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
