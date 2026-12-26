// A2: veterinario, ferretería, niñera, picnic.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("tierarzt-a2", "En el veterinario", "🐕", "A2", "Explicar qué le pasa a tu mascota y entender indicaciones.", [
    lesson("a2-ta-hund", "El perro no come", "Describir síntomas y preguntar qué hacer.", "🩺", [
      v("Mein Hund frisst seit gestern nichts.", "Mi perro no come nada desde ayer.", "🐶", "Mein Hund frisst seit gestern nichts. Ich mache mir Sorgen.", "Mi perro no come nada desde ayer. Estoy preocupado.", "Los animales «fressen»; las personas «essen»."),
      v("Er hat etwas an der Pfote.", "Tiene algo en la pata.", "🐾", "Er hat etwas an der Pfote. Er kann nicht gut laufen.", "Tiene algo en la pata. No puede caminar bien."),
      v("Tut es ihm weh, wenn ich hier drücke?", "¿Le duele si aprieto acá?", "👉", "Tut es ihm weh, wenn ich hier drücke? Er ist ganz ruhig.", "¿Le duele si aprieto acá? Está muy tranquilo."),
      v("Sie müssen die Katze gut festhalten.", "Tiene que sostener bien a la gata.", "🐈", "Sie müssen die Katze gut festhalten. Es dauert nur kurz.", "Tiene que sostener bien a la gata. Dura solo un ratito."),
      v("Geben Sie ihm zweimal am Tag eine Tablette.", "Dele una pastilla dos veces por día.", "💊", "Geben Sie ihm zweimal am Tag eine Tablette. Am besten mit Wurst.", "Dele una pastilla dos veces por día. Lo mejor es con salchicha."),
      v("In einer Woche ist er wieder gesund.", "En una semana ya está sano otra vez.", "💚", "In einer Woche ist er wieder gesund. Er braucht nur Ruhe.", "En una semana ya está sano otra vez. Solo necesita descanso."),
    ], [
      cz("Mein Hund ___ seit gestern nichts.", "Mi perro no come nada desde ayer.", ["frisst", "fressen", "fresse", "fraß"], "frisst", "«seit» + presente: er frisst."),
      cz("Er hat etwas an ___ Pfote.", "Tiene algo en la pata.", ["der", "die", "den", "das"], "der", "Dónde: dativo femenino."),
      cz("Tut es ___ weh, wenn ich hier drücke?", "¿Le duele si aprieto acá?", ["ihm", "ihn", "er", "sein"], "ihm", "«wehtun» + dativo."),
      cz("Geben Sie ihm zweimal ___ Tag eine Tablette.", "Dele una pastilla dos veces por día.", ["am", "im", "um", "zum"], "am", "«zweimal am Tag»."),
      { kind: "build", es: "En una semana ya está sano otra vez", answer: "In einer Woche ist er wieder gesund", extra: ["eine", "krank", "sind"] },
      { kind: "write", es: "Decí que tu perro no come nada desde ayer.", references: ["Mein Hund frisst seit gestern nichts", "Seit gestern frisst mein Hund nichts"] },
      { kind: "dictation", de: "Er hat etwas an der Pfote", es: "Tiene algo en la pata" },
      { kind: "speak", de: "Tut es ihm weh, wenn ich hier drücke", es: "¿Le duele si aprieto acá?" },
    ], "En el consultorio", "Un dueño de perro y la veterinaria", [
      ["m", "Max", "Guten Tag. Mein Hund frisst seit gestern nichts.", "Buen día. Mi perro no come nada desde ayer."],
      ["f", "Frau Lenz", "Und wie läuft er?", "¿Y cómo camina?"],
      ["m", "Max", "Schlecht. Er hat etwas an der Pfote.", "Mal. Tiene algo en la pata."],
      ["f", "Frau Lenz", "Ah, hier ist ein kleines Stück Glas. Gleich ist es weg.", "Ah, acá hay un pedacito de vidrio. Enseguida se lo saco."],
      ["m", "Max", "Schauen Sie, er frisst schon meine Handschuhe!", "¡Mire, ya se está comiendo mis guantes!"],
    ], [
      ch("¿Qué tenía el perro en la pata?", ["Un pedacito de vidrio", "Una piedra", "Una astilla", "Nada"], "«ein kleines Stück Glas»"),
      ch("¿Cómo se sabe que ya está mejor?", ["Come los guantes", "Corre a la puerta", "Se duerme", "Toma agua"], "«er frisst schon meine Handschuhe!»"),
      tf("El perro caminaba bien.", false, "«Schlecht»"),
    ], ["«wehtun» va con dativo: «Mir tut der Fuß weh», «Ihm tut die Pfote weh»."], []),
  ], "Sos veterinario/a en Alemania. Tratás de usted. Le preguntás al usuario qué le pasa a su mascota, desde cuándo, y le das indicaciones simples.", "Guten Tag! Was hat Ihr Tier denn?", "¡Buen día! ¿Qué le pasa a su mascota?"),

  unit("baumarkt-a2", "En la ferretería", "🔨", "A2", "Comprar herramientas y explicar qué querés arreglar.", [
    lesson("a2-bm-regal", "Colgar un estante", "Decir qué necesitás y pedir consejo.", "🔩", [
      v("Ich möchte ein Regal an die Wand hängen.", "Quiero colgar un estante en la pared.", "📚", "Ich möchte ein Regal an die Wand hängen. Was brauche ich dafür?", "Quiero colgar un estante en la pared. ¿Qué necesito para eso?"),
      v("Welche Schrauben sind die richtigen?", "¿Cuáles son los tornillos correctos?", "🔩", "Welche Schrauben sind die richtigen? Hier gibt es hundert verschiedene.", "¿Cuáles son los tornillos correctos? Acá hay cien distintos."),
      v("Kann man bei Ihnen Werkzeug leihen?", "¿Se pueden pedir prestadas herramientas acá?", "🧰", "Kann man bei Ihnen Werkzeug leihen? Ich brauche es nur einen Tag.", "¿Se pueden pedir prestadas herramientas acá? Las necesito solo un día."),
      v("Das Brett ist zu lang.", "La tabla es demasiado larga.", "📏", "Das Brett ist zu lang. Können Sie es kürzer machen?", "La tabla es demasiado larga. ¿La puede acortar?"),
      v("Ich habe die Wand schon gemessen.", "Ya medí la pared.", "📐", "Ich habe die Wand schon gemessen. Sie ist drei Meter breit.", "Ya medí la pared. Tiene tres metros de ancho."),
      v("Das kann ich leider nicht allein machen.", "Lamentablemente no lo puedo hacer solo.", "🤝", "Das kann ich leider nicht allein machen. Hilfst du mir am Samstag?", "Lamentablemente no lo puedo hacer solo. ¿Me ayudás el sábado?"),
    ], [
      cz("Ich möchte ein Regal an ___ Wand hängen.", "Quiero colgar un estante en la pared.", ["die", "der", "den", "das"], "die", "Adónde: acusativo femenino."),
      cz("Ich habe die Wand schon ___.", "Ya medí la pared.", ["gemessen", "messen", "gemesst", "misst"], "gemessen", "messen → gemessen."),
      cz("Das Brett ist ___ lang.", "La tabla es demasiado larga.", ["zu", "sehr viel", "mehr", "als"], "zu", "«zu» + adjetivo = demasiado."),
      cz("Welche Schrauben sind ___ richtigen?", "¿Cuáles son los tornillos correctos?", ["die", "der", "den", "das"], "die", "Plural."),
      { kind: "build", es: "¿Se pueden pedir prestadas herramientas acá?", answer: "Kann man bei Ihnen Werkzeug leihen", extra: ["können", "kaufen", "Sie"] },
      { kind: "write", es: "Decí que la tabla es demasiado larga.", references: ["Das Brett ist zu lang", "Dieses Brett ist zu lang"] },
      { kind: "dictation", de: "Ich habe die Wand schon gemessen", es: "Ya medí la pared" },
      { kind: "speak", de: "Ich möchte ein Regal an die Wand hängen", es: "Quiero colgar un estante en la pared" },
    ], "Pasillo doce", "Una clienta y un vendedor", [
      ["f", "Anna", "Entschuldigung, ich möchte ein Regal an die Wand hängen.", "Disculpe, quiero colgar un estante en la pared."],
      ["m", "Herr Roth", "Ist die Wand aus Holz oder aus Stein?", "¿La pared es de madera o de piedra?"],
      ["f", "Anna", "Das weiß ich nicht. Sie ist weiß.", "No sé. Es blanca."],
      ["m", "Herr Roth", "Hm. Und was kommt auf das Regal?", "Mm. ¿Y qué va a poner en el estante?"],
      ["f", "Anna", "Nur ein Buch: «Reparieren leicht gemacht».", "Solo un libro: «Reparar es fácil»."],
    ], [
      ch("¿Qué no sabe Anna?", ["De qué es la pared", "Qué quiere colgar", "Dónde vive", "Cuánto cuesta"], "«Das weiß ich nicht. Sie ist weiß»"),
      ch("¿Qué va a poner en el estante?", ["Un libro", "Muchas flores", "Una lámpara", "Fotos"], "«Nur ein Buch»"),
      tf("Anna tiene mucha experiencia con arreglos.", false, "Compró un libro para aprender."),
    ], ["«hängen» con movimiento lleva acusativo: «an die Wand». Si ya está colgado, dativo: «an der Wand»."], []),
  ], "Trabajás en una ferretería grande en Alemania. Tratás de usted. Le preguntás al usuario qué quiere arreglar o colgar y le recomendás qué comprar.", "Guten Tag! Kann ich Ihnen helfen?", "¡Buen día! ¿Lo puedo ayudar?"),

  unit("babysitter-a2", "Cuidar a los chicos", "🧸", "A2", "Dar y entender indicaciones para una noche con chicos.", [
    lesson("a2-bs-abend", "A las ocho, a la cama", "Explicar horarios, reglas y números importantes.", "🛏️", [
      v("Könntest du heute auf die Kinder aufpassen?", "¿Podrías cuidar a los chicos hoy?", "🧒", "Könntest du heute auf die Kinder aufpassen? Wir gehen ins Theater.", "¿Podrías cuidar a los chicos hoy? Vamos al teatro.", "«aufpassen auf» + acusativo."),
      v("Sie müssen um acht ins Bett.", "Se tienen que acostar a las ocho.", "🛏️", "Sie müssen um acht ins Bett. Morgen ist Schule.", "Se tienen que acostar a las ocho. Mañana hay escuela."),
      v("Vergiss nicht, ihnen die Zähne zu putzen.", "No te olvides de lavarles los dientes.", "🪥", "Vergiss nicht, ihnen die Zähne zu putzen. Das vergessen sie immer gern.", "No te olvides de lavarles los dientes. Ellos siempre se lo olvidan con gusto."),
      v("Sie wollen immer noch eine Geschichte hören.", "Siempre quieren escuchar un cuento más.", "📖", "Sie wollen immer noch eine Geschichte hören. Eine reicht aber.", "Siempre quieren escuchar un cuento más. Pero con uno alcanza."),
      v("Ruf mich an, wenn etwas passiert.", "Llamame si pasa algo.", "📞", "Ruf mich an, wenn etwas passiert. Meine Nummer liegt auf dem Tisch.", "Llamame si pasa algo. Mi número está en la mesa."),
      v("Die Kleine hat Angst im Dunkeln.", "La más chica le tiene miedo a la oscuridad.", "🌑", "Die Kleine hat Angst im Dunkeln. Lass bitte das Licht an.", "La más chica le tiene miedo a la oscuridad. Dejá la luz prendida, por favor."),
    ], [
      cz("Könntest du heute ___ die Kinder aufpassen?", "¿Podrías cuidar a los chicos hoy?", ["auf", "an", "für", "mit"], "auf", "«aufpassen auf»."),
      cz("Sie müssen um acht ___ Bett.", "Se tienen que acostar a las ocho.", ["ins", "im", "am", "zum"], "ins", "Hacia: «in das» = «ins»."),
      cz("Ruf mich an, ___ etwas passiert.", "Llamame si pasa algo.", ["wenn", "dass", "als", "weil"], "wenn", "Condición: «wenn»."),
      cz("Vergiss nicht, ihnen die Zähne ___ putzen.", "No te olvides de lavarles los dientes.", ["zu", "um", "für", "bei"], "zu", "«vergessen» + «zu» + infinitivo."),
      { kind: "build", es: "La más chica le tiene miedo a la oscuridad", answer: "Die Kleine hat Angst im Dunkeln", extra: ["ist", "Der", "Licht"] },
      { kind: "write", es: "Pedile a un amigo que te llame si pasa algo.", references: ["Ruf mich an, wenn etwas passiert", "Ruf mich bitte an, wenn etwas passiert"] },
      { kind: "dictation", de: "Sie müssen um acht ins Bett", es: "Se tienen que acostar a las ocho" },
      { kind: "speak", de: "Könntest du heute auf die Kinder aufpassen", es: "¿Podrías cuidar a los chicos hoy?" },
    ], "Antes de salir", "Una madre y el niñero", [
      ["f", "Eva", "Danke, dass du auf die Kinder aufpasst! Sie müssen um acht ins Bett.", "¡Gracias por cuidar a los chicos! Se tienen que acostar a las ocho."],
      ["m", "Pablo", "Kein Problem. Haben sie schon gegessen?", "No hay problema. ¿Ya comieron?"],
      ["f", "Eva", "Ja. Aber sie sagen sicher, dass sie noch Hunger haben.", "Sí. Pero seguro que dicen que todavía tienen hambre."],
      ["m", "Pablo", "Und was mache ich dann?", "¿Y entonces qué hago?"],
      ["f", "Eva", "Gib ihnen einen Apfel. Dann haben sie plötzlich keinen Hunger mehr.", "Dales una manzana. Entonces de golpe ya no tienen hambre."],
    ], [
      ch("¿A qué hora se acuestan?", ["A las ocho", "A las siete", "A las nueve", "A las diez"], "«um acht ins Bett»"),
      ch("¿Qué debe ofrecerles Pablo si piden comida?", ["Una manzana", "Chocolate", "Pan", "Helado"], "«Gib ihnen einen Apfel»"),
      tf("Los chicos todavía no comieron.", false, "«Haben sie schon gegessen?» – «Ja»"),
    ], ["El imperativo con «du» pierde la terminación: «Ruf an!», «Gib!», «Vergiss nicht!»."], []),
  ], "Sos una madre o un padre alemán/a que sale de noche. Tuteás (du). El usuario cuida a tus chicos; le explicás horarios y reglas y le preguntás si tiene dudas.", "Hallo! Schön, dass du da bist. Hast du noch Fragen?", "¡Hola! Qué bueno que viniste. ¿Tenés alguna pregunta?"),

  unit("picknick-a2", "Un picnic", "🧺", "A2", "Organizar un picnic, repartir tareas y reaccionar al tiempo.", [
    lesson("a2-pi-decke", "Cada uno trae algo", "Decir qué llevás y qué falta.", "🥪", [
      v("Jeder bringt etwas zu essen mit.", "Cada uno trae algo de comer.", "🥗", "Jeder bringt etwas zu essen mit. Ich mache einen Salat.", "Cada uno trae algo de comer. Yo hago una ensalada."),
      v("Wir treffen uns am See.", "Nos encontramos en el lago.", "🏞️", "Wir treffen uns am See. Dort ist viel Platz.", "Nos encontramos en el lago. Ahí hay mucho lugar."),
      v("Ich kümmere mich um die Getränke.", "Yo me encargo de las bebidas.", "🥤", "Ich kümmere mich um die Getränke. Es wird heiß.", "Yo me encargo de las bebidas. Va a hacer calor."),
      v("Hier im Schatten ist es angenehm.", "Acá a la sombra se está bien.", "🌳", "Hier im Schatten ist es angenehm. Legen wir die Decke hierhin?", "Acá a la sombra se está bien. ¿Ponemos la manta acá?"),
      v("Wir haben die Gabeln zu Hause vergessen.", "Nos olvidamos los tenedores en casa.", "🍴", "Wir haben die Gabeln zu Hause vergessen. Dann essen wir mit den Händen.", "Nos olvidamos los tenedores en casa. Entonces comemos con las manos."),
      v("Es fängt gleich an zu regnen.", "Ya va a empezar a llover.", "🌧️", "Es fängt gleich an zu regnen. Pack schnell alles ein!", "Ya va a empezar a llover. ¡Guardá todo rápido!"),
    ], [
      cz("Ich kümmere mich ___ die Getränke.", "Yo me encargo de las bebidas.", ["um", "für", "auf", "über"], "um", "«sich kümmern um» + acusativo."),
      cz("Jeder ___ etwas zu essen mit.", "Cada uno trae algo de comer.", ["bringt", "bringen", "bringst", "holt"], "bringt", "«jeder» = singular; «mitbringen»."),
      cz("Wir treffen uns ___ See.", "Nos encontramos en el lago.", ["am", "ans", "auf", "zum"], "am", "Junto al lago: «an dem» = «am»."),
      cz("Es fängt gleich an ___ regnen.", "Ya va a empezar a llover.", ["zu", "um", "für", "mit"], "zu", "«anfangen» + «zu» + infinitivo."),
      { kind: "build", es: "Nos olvidamos los tenedores en casa", answer: "Wir haben die Gabeln zu Hause vergessen", extra: ["sind", "nach", "vergisst"] },
      { kind: "write", es: "Decí que vos te encargás de las bebidas.", references: ["Ich kümmere mich um die Getränke", "Um die Getränke kümmere ich mich"] },
      { kind: "dictation", de: "Hier im Schatten ist es angenehm", es: "Acá a la sombra se está bien" },
      { kind: "speak", de: "Jeder bringt etwas zu essen mit", es: "Cada uno trae algo de comer" },
    ], "Repartir tareas", "Dos amigos organizan un picnic", [
      ["m", "Tom", "Wir treffen uns am See. Jeder bringt etwas zu essen mit.", "Nos encontramos en el lago. Cada uno trae algo de comer."],
      ["f", "Lea", "Gut! Ich mache einen Nudelsalat.", "¡Bien! Yo hago una ensalada de fideos."],
      ["m", "Tom", "Jan macht auch einen. Und Eva. Und ich.", "Jan también hace una. Y Eva. Y yo."],
      ["f", "Lea", "Vier Salate? Und wer kümmert sich um die Getränke?", "¿Cuatro ensaladas? ¿Y quién se encarga de las bebidas?"],
      ["m", "Tom", "Äh … am See gibt es viel Wasser.", "Eh… en el lago hay mucha agua."],
    ], [
      ch("¿Qué van a llevar todos?", ["Ensalada de fideos", "Pan", "Torta", "Bebidas"], "«Jan macht auch einen. Und Eva. Und ich»"),
      ch("¿Qué falta?", ["Las bebidas", "Una manta", "Los tenedores", "El lugar"], "«wer kümmert sich um die Getränke?»"),
      tf("El picnic es en el lago.", true, "«Wir treffen uns am See»"),
    ], ["«jeder» siempre va con verbo en singular: «Jeder bringt …», aunque sean muchos."], []),
  ], "Sos un/a amigo/a alemán/a que organiza un picnic. Tuteás (du). Le preguntás al usuario qué trae, dónde se encuentran y qué hacen si llueve.", "Hey! Kommst du am Sonntag zum Picknick?", "¡Ey! ¿Venís el domingo al picnic?"),
];

const R: Record<string, Lesson> = {
  "tierarzt-a2": reading("Die Katze im Karton", "Leer sobre una gata que odia al veterinario.", [], [], "Mimi will nicht",
    ["Mimi ist eine kleine graue Katze. Sie frisst seit gestern nichts, also ruft Herr Said beim Tierarzt an. Um drei Uhr hat er einen Termin. Aber Mimi sieht die Tasche und läuft weg. Sie sitzt unter dem Bett und kommt nicht heraus.", "Herr Said hat eine Idee. Er stellt einen leeren Karton in den Flur und trinkt ruhig einen Tee. Nach fünf Minuten sitzt Mimi im Karton. Katzen lieben Kartons! Beim Tierarzt ist alles gut: Mimi hat nur zu viel gefressen. Die Nachbarin gibt ihr nämlich auch jeden Tag etwas."],
    ["Mimi es una gata gris chiquita. No come nada desde ayer, así que el señor Said llama al veterinario. A las tres tiene turno. Pero Mimi ve el bolso y se escapa. Está sentada debajo de la cama y no sale.", "El señor Said tiene una idea. Pone una caja vacía en el pasillo y se toma tranquilo un té. A los cinco minutos, Mimi está sentada en la caja. ¡Los gatos aman las cajas! En el veterinario está todo bien: Mimi solo comió demasiado. Es que la vecina también le da algo todos los días."],
    [ch("¿Dónde se esconde Mimi?", ["Debajo de la cama", "En el jardín", "En la cocina", "En el bolso"], "«Sie sitzt unter dem Bett»"),
     ch("¿Cómo la atrapa Herr Said?", ["Con una caja vacía", "Con comida", "Con un juguete", "Con ayuda de la vecina"], "«einen leeren Karton»"),
     ch("¿Qué tenía Mimi?", ["Había comido demasiado", "Una pata lastimada", "Miedo a los perros", "Fiebre"], "«nur zu viel gefressen»"),
     tf("El turno es a las tres.", true, "«Um drei Uhr hat er einen Termin»"),
     tf("La vecina también le da de comer.", true, "«Die Nachbarin gibt ihr nämlich auch jeden Tag etwas»"),
     tf("Mimi entra sola en el bolso.", false, "Entra en la caja; del bolso se escapa.")]),
  "baumarkt-a2": reading("Drei Löcher in der Wand", "Leer sobre un arreglo que se complica.", [], [], "Das Regal von Jan",
    ["Jan möchte ein Regal an die Wand hängen. Er kauft ein Brett, Schrauben und einen Hammer. Zu Hause sieht er: Das Brett ist zu lang. Er fährt zurück in den Baumarkt. Dort macht ein Mann das Brett kürzer. Jetzt ist es zu kurz.", "Am Nachmittag hat Jan drei Löcher in der Wand und kein Regal. Da klingelt seine Nachbarin Frau Beck. Sie hat den Lärm gehört. Frau Beck ist siebzig und hat früher Häuser gebaut. In zehn Minuten hängt das Regal. «Und die drei Löcher?», fragt Jan. Frau Beck lächelt: «Da hängen wir ein Bild davor.»"],
    ["Jan quiere colgar un estante en la pared. Compra una tabla, tornillos y un martillo. En casa ve que la tabla es demasiado larga. Vuelve a la ferretería. Ahí un hombre acorta la tabla. Ahora es demasiado corta.", "A la tarde, Jan tiene tres agujeros en la pared y ningún estante. Entonces toca el timbre su vecina, la señora Beck. Oyó el ruido. La señora Beck tiene setenta años y antes construía casas. En diez minutos el estante está colgado. «¿Y los tres agujeros?», pregunta Jan. La señora Beck sonríe: «Ahí colgamos un cuadro adelante»."],
    [ch("¿Por qué vuelve Jan a la ferretería?", ["La tabla es muy larga", "Le faltan tornillos", "Se rompió el martillo", "Olvidó la plata"], "«Das Brett ist zu lang»"),
     ch("¿Por qué toca el timbre Frau Beck?", ["Oyó el ruido", "Necesita azúcar", "Busca a su gato", "Quiere el martillo"], "«Sie hat den Lärm gehört»"),
     ch("¿Qué hacen con los agujeros?", ["Los tapan con un cuadro", "Los pintan", "Los dejan así", "Llaman a un pintor"], "«Da hängen wir ein Bild davor»"),
     tf("Frau Beck tiene experiencia en construcción.", true, "«hat früher Häuser gebaut»"),
     tf("Jan cuelga el estante solo.", false, "Lo logra con Frau Beck."),
     tf("Hay cinco agujeros en la pared.", false, "«drei Löcher»")]),
  "babysitter-a2": reading("Opa passt auf", "Leer sobre una noche con el abuelo.", [], [], "Wer schläft zuerst?",
    ["Heute passt Opa auf Mia und Tim auf. Die Eltern sind im Theater. Mama hat alles auf einen Zettel geschrieben: Um acht ins Bett, Zähne putzen, eine Geschichte. Opa liest den Zettel und steckt ihn in seine Tasche. Dort findet er ihn nicht mehr.", "Um acht essen die drei Eis. Um neun bauen sie im Wohnzimmer ein Haus aus Decken. Dann liest Opa eine Geschichte, und noch eine, und noch eine. Um halb elf kommen die Eltern nach Hause. Im Haus aus Decken schläft jemand sehr laut. Es ist Opa. Mia und Tim sitzen daneben und lesen ihm leise vor."],
    ["Hoy el abuelo cuida a Mia y a Tim. Los padres están en el teatro. La mamá escribió todo en un papelito: a las ocho a la cama, lavarse los dientes, un cuento. El abuelo lee el papelito y lo mete en su bolso. Ahí ya no lo encuentra más.", "A las ocho, los tres comen helado. A las nueve construyen en el living una casa de mantas. Después el abuelo lee un cuento, y otro más, y otro más. A las diez y media, los padres vuelven a casa. En la casa de mantas alguien duerme haciendo mucho ruido. Es el abuelo. Mia y Tim están sentados al lado y le leen en voz baja."],
    [ch("¿Dónde están los padres?", ["En el teatro", "En el cine", "En el trabajo", "De viaje"], "«Die Eltern sind im Theater»"),
     ch("¿Qué construyen?", ["Una casa de mantas", "Una torre", "Un auto", "Un estante"], "«ein Haus aus Decken»"),
     ch("¿Quién se duerme primero?", ["El abuelo", "Mia", "Tim", "La mamá"], "«Es ist Opa»"),
     tf("Los chicos se acuestan a las ocho.", false, "«Um acht essen die drei Eis»"),
     tf("El abuelo pierde el papelito.", true, "«Dort findet er ihn nicht mehr»"),
     tf("El abuelo lee un solo cuento.", false, "«und noch eine, und noch eine»")]),
  "picknick-a2": reading("Ein Picknick bei Regen", "Leer sobre un plan que cambia por la lluvia.", [], [], "Sonntag am See",
    ["Am Sonntag wollten Eva und ihre Freunde am See essen. Jeder hatte etwas mitgebracht: Brot, Käse, Kuchen und viel Obst. Im Schatten war es angenehm, und alle hatten Hunger. Eva legte die Decke auf das Gras. Dann fing es an zu regnen.", "Alle liefen schnell zum Bahnhof, denn dort gibt es ein Dach. Sie legten die Decke auf den Boden neben Gleis zwei und aßen dort. Die Leute im Zug schauten aus dem Fenster und lachten. Eine alte Frau stieg sogar aus und fragte: «Haben Sie noch ein Stück Kuchen?» Der nächste Zug kam erst in einer Stunde. Es war ein schöner Nachmittag."],
    ["El domingo, Eva y sus amigos querían comer en el lago. Cada uno había traído algo: pan, queso, torta y mucha fruta. A la sombra se estaba bien, y todos tenían hambre. Eva puso la manta sobre el pasto. Entonces empezó a llover.", "Todos corrieron rápido a la estación, porque ahí hay un techo. Pusieron la manta en el piso, al lado del andén dos, y comieron ahí. La gente en el tren miraba por la ventanilla y se reía. Una señora mayor hasta se bajó y preguntó: «¿Les queda un pedazo de torta?». El próximo tren venía recién en una hora. Fue una linda tarde."],
    [ch("¿Adónde corren?", ["A la estación", "A casa", "A un café", "Al auto"], "«liefen schnell zum Bahnhof»"),
     ch("¿Por qué van ahí?", ["Hay un techo", "Quieren viajar", "Buscan a una amiga", "Venden comida"], "«denn dort gibt es ein Dach»"),
     ch("¿Qué pide la señora?", ["Torta", "Queso", "Una manta", "La hora"], "«noch ein Stück Kuchen»"),
     tf("Comieron todo junto al lago.", false, "Empezó a llover y se fueron."),
     tf("La gente del tren se reía.", true, "«und lachten»"),
     tf("El próximo tren venía en diez minutos.", false, "«erst in einer Stunde»")]),
};

const P: Record<string, Lesson> = {
  "tierarzt-a2": practice("mascotas enfermas", "Repasar la visita al veterinario con situaciones nuevas.", [
    pcz("Die Pferde ___ gern Äpfel.", "A los caballos les gusta comer manzanas.", ["fressen", "frisst", "fresse", "gefressen"], "fressen", "Plural: sie fressen."),
    pcz("Mir ___ der Rücken weh.", "Me duele la espalda.", ["tut", "tun", "macht", "hat"], "tut", "«wehtun»: der Rücken tut weh."),
    pcz("Nehmen Sie das dreimal ___ Tag.", "Tómelo tres veces por día.", ["am", "im", "an", "um"], "am", "«am Tag»."),
    qz("Tu gato no quiere la pastilla. ¿Qué te aconsejan?", ["Geben Sie sie ihm mit Wurst.", "Tut es Ihnen weh?", "Er hat eine Pfote.", "Halten Sie den Bus fest."], "Geben Sie sie ihm mit Wurst.", "Esconderla en comida que le guste."),
    { kind: "build", es: "Tiene que sostener bien a la gata", answer: "Sie müssen die Katze gut festhalten", extra: ["muss", "der", "halten"] },
    { kind: "write", es: "Decí que él tiene algo en la pata.", references: ["Er hat etwas an der Pfote", "Er hat etwas an seiner Pfote"] },
    { kind: "dictation", de: "In einer Woche ist er wieder gesund", es: "En una semana ya está sano otra vez" },
    { kind: "speak", de: "Mein Hund frisst seit gestern nichts", es: "Mi perro no come nada desde ayer" },
  ], "En la sala de espera", "Dos dueños de mascotas", [
    ["f", "Frau Beck", "Was hat Ihr Hund denn?", "¿Qué tiene su perro?"],
    ["m", "Herr Neumann", "Er hat meinen Schlüssel gefressen.", "Se comió mi llave."],
    ["f", "Frau Beck", "Oh nein! Tut ihm etwas weh?", "¡Ay, no! ¿Le duele algo?"],
    ["m", "Herr Neumann", "Nein, ihm geht es gut. Aber ich komme nicht in meine Wohnung.", "No, él está bien. Pero yo no puedo entrar a mi departamento."],
  ], [
    ch("¿Qué se comió el perro?", ["Una llave", "Un zapato", "Una pastilla", "Un guante"], "«meinen Schlüssel gefressen»"),
    ch("¿Cuál es el problema del dueño?", ["No puede entrar a su casa", "No tiene plata", "Perdió al perro", "Está enfermo"], "«ich komme nicht in meine Wohnung»"),
    tf("El perro se siente mal.", false, "«ihm geht es gut»"),
  ]),
  "baumarkt-a2": practice("herramientas", "Repasar la ferretería con situaciones nuevas.", [
    pcz("Das Bild hängt an ___ Wand.", "El cuadro está colgado en la pared.", ["der", "die", "den", "das"], "der", "Ya está ahí: dativo."),
    pcz("Die Hose ist ___ kurz.", "El pantalón es demasiado corto.", ["zu", "mehr", "als", "wie"], "zu", "«zu» = demasiado."),
    pcz("Hast du das Zimmer schon ___?", "¿Ya mediste la habitación?", ["gemessen", "messen", "gegessen", "vergessen"], "gemessen", "messen → gemessen; essen → gegessen."),
    qz("Necesitás una herramienta solo un día. ¿Qué preguntás?", ["Kann man bei Ihnen Werkzeug leihen?", "Ist das Brett zu lang?", "Wo hängt das Regal?", "Wer hat die Wand gemessen?"], "Kann man bei Ihnen Werkzeug leihen?", "«leihen» = pedir prestado o prestar."),
    { kind: "build", es: "¿Cuáles son los tornillos correctos?", answer: "Welche Schrauben sind die richtigen", extra: ["Welcher", "ist", "falschen"] },
    { kind: "write", es: "Decí que lamentablemente no lo podés hacer solo.", references: ["Das kann ich leider nicht allein machen", "Ich kann das leider nicht allein machen"] },
    { kind: "dictation", de: "Das Brett ist zu lang", es: "La tabla es demasiado larga" },
    { kind: "speak", de: "Ich habe die Wand schon gemessen", es: "Ya medí la pared" },
  ], "La devolución", "Un cliente y una empleada", [
    ["m", "Max", "Ich möchte diesen Hammer zurückgeben. Er funktioniert nicht.", "Quisiera devolver este martillo. No funciona."],
    ["f", "Frau Aydin", "Ein Hammer? Was ist denn das Problem?", "¿Un martillo? ¿Y cuál es el problema?"],
    ["m", "Max", "Er trifft immer meinen Daumen.", "Siempre me pega en el pulgar."],
    ["f", "Frau Aydin", "Dann empfehle ich Ihnen einen Klebehaken.", "Entonces le recomiendo un gancho adhesivo."],
  ], [
    ch("¿Qué quiere devolver Max?", ["Un martillo", "Una tabla", "Tornillos", "Una lámpara"], "«diesen Hammer»"),
    ch("¿Qué le recomienda la empleada?", ["Un gancho adhesivo", "Otro martillo", "Un curso", "Guantes"], "«einen Klebehaken»"),
    tf("El martillo está roto.", false, "El problema es la puntería de Max."),
  ]),
  "babysitter-a2": practice("cuidar chicos", "Repasar indicaciones con situaciones nuevas.", [
    pcz("Pass gut ___ deine Tasche auf!", "¡Cuidá bien tu bolso!", ["auf", "an", "für", "um"], "auf", "«aufpassen auf»."),
    pcz("Ich habe vergessen, das Fenster ___ schließen.", "Me olvidé de cerrar la ventana.", ["zu", "um", "bei", "an"], "zu", "«vergessen … zu» + infinitivo."),
    pcz("___ mir bitte die Milch!", "¡Dame la leche, por favor!", ["Gib", "Gebe", "Gibst", "Geben"], "Gib", "Imperativo de «geben» con «du»."),
    qz("La nena tiene miedo a la oscuridad. ¿Qué hacés?", ["Ich lasse das Licht an.", "Ich mache das Licht aus.", "Ich gehe ins Theater.", "Ich esse den Apfel."], "Ich lasse das Licht an.", "«anlassen» = dejar prendido."),
    { kind: "build", es: "Siempre quieren escuchar un cuento más", answer: "Sie wollen immer noch eine Geschichte hören", extra: ["will", "ein", "gehört"] },
    { kind: "write", es: "Decí que ellos se tienen que acostar a las ocho.", references: ["Sie müssen um acht ins Bett", "Sie müssen um acht Uhr ins Bett"] },
    { kind: "dictation", de: "Ruf mich an, wenn etwas passiert", es: "Llamame si pasa algo" },
    { kind: "speak", de: "Die Kleine hat Angst im Dunkeln", es: "La más chica le tiene miedo a la oscuridad" },
  ], "La llamada", "El niñero llama a la madre", [
    ["m", "Pablo", "Hallo Eva, alles ist gut. Ich habe nur eine Frage.", "Hola, Eva, está todo bien. Tengo solo una pregunta."],
    ["f", "Eva", "Ja? Schlafen die Kinder?", "¿Sí? ¿Los chicos duermen?"],
    ["m", "Pablo", "Eins schläft. Wie viele Kinder habt ihr?", "Uno duerme. ¿Cuántos chicos tienen?"],
    ["f", "Eva", "Zwei! Schau mal im Schrank.", "¡Dos! Fijate en el placard."],
  ], [
    ch("¿Cuántos chicos duermen?", ["Uno", "Dos", "Ninguno", "Tres"], "«Eins schläft»"),
    ch("¿Dónde sugiere buscar Eva?", ["En el placard", "En el jardín", "Debajo de la cama", "En la cocina"], "«Schau mal im Schrank»"),
    tf("Eva y su pareja tienen dos chicos.", true, "«Zwei!»"),
  ]),
  "picknick-a2": practice("picnics", "Repasar la organización con situaciones nuevas.", [
    pcz("Mein Bruder kümmert sich ___ den Hund.", "Mi hermano se encarga del perro.", ["um", "für", "auf", "mit"], "um", "«sich kümmern um»."),
    pcz("Jedes Kind ___ ein Eis.", "Cada chico recibe un helado.", ["bekommt", "bekommen", "bekommst", "bekomme"], "bekommt", "«jedes» = singular."),
    pcz("Das Baby fängt an ___ weinen.", "El bebé empieza a llorar.", ["zu", "um", "bei", "mit"], "zu", "«anfangen zu»."),
    qz("Ves nubes negras. ¿Qué decís?", ["Es fängt gleich an zu regnen.", "Im Schatten ist es angenehm.", "Wir treffen uns am See.", "Die Gabeln sind neu."], "Es fängt gleich an zu regnen.", "«gleich» = enseguida."),
    { kind: "build", es: "Nos encontramos en el lago", answer: "Wir treffen uns am See", extra: ["euch", "trefft", "in"] },
    { kind: "write", es: "Decí que cada uno trae algo de comer.", references: ["Jeder bringt etwas zu essen mit", "Jeder bringt etwas zum Essen mit"] },
    { kind: "dictation", de: "Ich kümmere mich um die Getränke", es: "Yo me encargo de las bebidas" },
    { kind: "speak", de: "Wir haben die Gabeln zu Hause vergessen", es: "Nos olvidamos los tenedores en casa" },
  ], "El invitado sin invitación", "Una pareja en el parque", [
    ["f", "Lea", "Wo ist die Wurst? Sie war eben noch hier.", "¿Dónde está la salchicha? Recién estaba acá."],
    ["m", "Jan", "Ich habe sie nicht gegessen.", "Yo no me la comí."],
    ["f", "Lea", "Und wem gehört dieser Hund?", "¿Y de quién es este perro?"],
    ["m", "Jan", "Keine Ahnung. Aber er sieht sehr glücklich aus.", "Ni idea. Pero se lo ve muy feliz."],
  ], [
    ch("¿Qué desapareció?", ["La salchicha", "La torta", "La manta", "El pan"], "«Wo ist die Wurst?»"),
    ch("¿Quién se la comió, probablemente?", ["El perro", "Jan", "Lea", "Un chico"], "«er sieht sehr glücklich aus»"),
    tf("El perro es de Jan.", false, "«Keine Ahnung»"),
  ]),
};

const L: Record<string, Lesson> = {
  "tierarzt-a2": listening("un turno para el gato", "Seguir una llamada larga al veterinario.", "Por teléfono", "Una recepcionista y un dueño de gato", [
    ["f", "Frau Beck", "Tierarzt am Park, Beck, guten Tag!", "Veterinaria del Parque, habla Beck, ¡buen día!"],
    ["m", "Tom", "Guten Tag, meine Katze frisst seit zwei Tagen nichts.", "Buen día, mi gata no come nada desde hace dos días."],
    ["f", "Frau Beck", "Wie alt ist sie denn?", "¿Y qué edad tiene?"],
    ["m", "Tom", "Sie ist elf. Und sie schläft sehr viel.", "Tiene once. Y duerme muchísimo."],
    ["f", "Frau Beck", "Katzen schlafen immer viel. Trinkt sie Wasser?", "Los gatos siempre duermen mucho. ¿Toma agua?"],
    ["m", "Tom", "Ja, das schon. Aber sie hat auch etwas an der Pfote.", "Sí, eso sí. Pero además tiene algo en la pata."],
    ["f", "Frau Beck", "Dann kommen Sie bitte heute noch. Geht es um halb fünf?", "Entonces venga hoy mismo, por favor. ¿Puede a las cuatro y media?"],
    ["m", "Tom", "Da arbeite ich noch. Geht es auch um sechs?", "A esa hora todavía trabajo. ¿Podría ser a las seis?"],
    ["f", "Frau Beck", "Ja, sechs Uhr ist frei. Bringen Sie eine Decke mit.", "Sí, a las seis hay lugar. Traiga una manta."],
    ["m", "Tom", "Für die Katze?", "¿Para la gata?"],
    ["f", "Frau Beck", "Ja, dann hat sie weniger Angst. Und Sie bekommen weniger Kratzer.", "Sí, así tiene menos miedo. Y usted se lleva menos rasguños."],
    ["m", "Tom", "Sie kennen meine Katze schon, oder?", "Usted ya conoce a mi gata, ¿no?"],
  ], [
    ch("¿Hace cuánto que no come la gata?", ["Dos días", "Un día", "Una semana", "Once días"], "«seit zwei Tagen»"),
    ch("¿Cuántos años tiene?", ["Once", "Doce", "Dos", "Seis"], "«Sie ist elf»"),
    ch("¿A qué hora es el turno?", ["A las seis", "A las cuatro y media", "A las cinco", "A las once"], "«sechs Uhr ist frei»"),
    ch("¿Qué debe llevar Tom?", ["Una manta", "Comida", "Una pastilla", "Agua"], "«Bringen Sie eine Decke mit»"),
    tf("La gata tampoco toma agua.", false, "«Ja, das schon»"),
    tf("Con la manta, la gata tiene menos miedo.", true, "«dann hat sie weniger Angst»"),
  ]),
  "baumarkt-a2": listening("una mesa hecha en casa", "Seguir un asesoramiento largo en la ferretería.", "En la ferretería", "Un vendedor y una clienta", [
    ["m", "Herr Roth", "Guten Tag! Was möchten Sie bauen?", "¡Buen día! ¿Qué quiere construir?"],
    ["f", "Lea", "Einen Tisch für den Balkon.", "Una mesa para el balcón."],
    ["m", "Herr Roth", "Wie groß soll er sein?", "¿De qué tamaño?"],
    ["f", "Lea", "Ein Meter lang. Ich habe den Balkon schon gemessen.", "Un metro de largo. Ya medí el balcón."],
    ["m", "Herr Roth", "Sehr gut. Dieses Holz hier ist gut für draußen.", "Muy bien. Esta madera de acá es buena para el exterior."],
    ["f", "Lea", "Was kostet das Brett?", "¿Cuánto cuesta la tabla?"],
    ["m", "Herr Roth", "Achtzehn Euro. Sie brauchen zwei.", "Dieciocho euros. Necesita dos."],
    ["f", "Lea", "Und welche Schrauben sind die richtigen?", "¿Y cuáles son los tornillos correctos?"],
    ["m", "Herr Roth", "Diese hier, vier Zentimeter lang. Haben Sie Werkzeug zu Hause?", "Estos de acá, de cuatro centímetros de largo. ¿Tiene herramientas en casa?"],
    ["f", "Lea", "Nein. Kann man bei Ihnen Werkzeug leihen?", "No. ¿Se pueden pedir prestadas herramientas acá?"],
    ["m", "Herr Roth", "Ja, zehn Euro pro Tag. Ein fertiger Tisch kostet übrigens dreißig.", "Sí, diez euros por día. Una mesa terminada, por cierto, cuesta treinta."],
    ["f", "Lea", "Aber dann kann ich nicht sagen, dass ich ihn selbst gebaut habe!", "¡Pero entonces no puedo decir que la hice yo misma!"],
  ], [
    ch("¿Dónde va a ir la mesa?", ["En el balcón", "En la cocina", "En el jardín", "En el living"], "«für den Balkon»"),
    ch("¿Cuántas tablas necesita?", ["Dos", "Una", "Cuatro", "Dieciocho"], "«Sie brauchen zwei»"),
    ch("¿Cuánto cuesta alquilar herramientas por día?", ["Diez euros", "Dieciocho euros", "Treinta euros", "Cuatro euros"], "«zehn Euro pro Tag»"),
    ch("¿Por qué Lea no compra la mesa terminada?", ["Quiere hacerla ella misma", "Es muy fea", "Es más cara", "No entra en el auto"], "«dass ich ihn selbst gebaut habe»"),
    tf("Lea todavía no midió el balcón.", false, "«Ich habe den Balkon schon gemessen»"),
    tf("La mesa terminada sale más barata.", true, "30 euros, contra 36 solo de tablas."),
  ]),
  "babysitter-a2": listening("una niñera nueva", "Seguir una charla larga sobre horarios y reglas.", "En casa de la familia", "Un padre y la niñera", [
    ["m", "Jan", "Komm rein, Anna! Schön, dass du Zeit hast.", "¡Pasá, Anna! Qué bueno que tenés tiempo."],
    ["f", "Anna", "Gern. Wie lange seid ihr weg?", "Con gusto. ¿Hasta cuándo se van?"],
    ["m", "Jan", "Bis elf Uhr. Die Kinder müssen um halb acht ins Bett.", "Hasta las once. Los chicos se tienen que acostar a las siete y media."],
    ["f", "Anna", "Beide zur gleichen Zeit?", "¿Los dos a la misma hora?"],
    ["m", "Jan", "Nein, Max ist schon neun. Er darf bis acht lesen.", "No, Max ya tiene nueve. Puede leer hasta las ocho."],
    ["f", "Anna", "Und Mia?", "¿Y Mia?"],
    ["m", "Jan", "Sie ist vier. Sie hat Angst im Dunkeln, also lass das kleine Licht an.", "Tiene cuatro. Le tiene miedo a la oscuridad, así que dejá prendida la luz chiquita."],
    ["f", "Anna", "Mache ich. Dürfen sie noch fernsehen?", "Dale. ¿Pueden mirar tele todavía?"],
    ["m", "Jan", "Nein, heute nicht mehr. Sie sagen aber, dass sie es dürfen.", "No, hoy ya no. Pero van a decir que sí pueden."],
    ["f", "Anna", "Das kenne ich. Kann ich dich anrufen, wenn etwas passiert?", "Eso ya lo conozco. ¿Te puedo llamar si pasa algo?"],
    ["m", "Jan", "Natürlich. Im Kühlschrank ist noch Pizza für dich.", "Por supuesto. En la heladera hay pizza para vos."],
    ["f", "Anna", "Dann könnt ihr auch bis zwölf wegbleiben!", "¡Entonces se pueden quedar hasta las doce!"],
  ], [
    ch("¿Hasta qué hora salen los padres?", ["Hasta las once", "Hasta las doce", "Hasta las ocho", "Hasta las diez"], "«Bis elf Uhr»"),
    ch("¿Qué puede hacer Max hasta las ocho?", ["Leer", "Mirar tele", "Jugar afuera", "Comer pizza"], "«Er darf bis acht lesen»"),
    ch("¿Cuántos años tiene Mia?", ["Cuatro", "Nueve", "Ocho", "Siete"], "«Sie ist vier»"),
    ch("¿Qué hay en la heladera para Anna?", ["Pizza", "Helado", "Ensalada", "Torta"], "«noch Pizza für dich»"),
    tf("Los chicos pueden mirar tele esta noche.", false, "«Nein, heute nicht mehr»"),
    tf("Hay que apagar todas las luces.", false, "«lass das kleine Licht an»"),
  ]),
  "picknick-a2": listening("los planes para el domingo", "Seguir una charla larga sobre un picnic.", "Por teléfono", "Dos amigos", [
    ["f", "Eva", "Hallo Max! Machen wir am Sonntag ein Picknick?", "¡Hola, Max! ¿Hacemos un picnic el domingo?"],
    ["m", "Max", "Gute Idee! Wo treffen wir uns?", "¡Buena idea! ¿Dónde nos encontramos?"],
    ["f", "Eva", "Um zwölf am See, bei dem großen Baum.", "A las doce en el lago, junto al árbol grande."],
    ["m", "Max", "Gut, dort im Schatten ist es angenehm. Wer kommt noch?", "Bien, ahí a la sombra se está bien. ¿Quién más viene?"],
    ["f", "Eva", "Lea, Tom und die drei Kinder von Jan.", "Lea, Tom y los tres chicos de Jan."],
    ["m", "Max", "Kommt Jan nicht?", "¿Jan no viene?"],
    ["f", "Eva", "Nein, er möchte endlich einmal schlafen.", "No, quiere dormir por una vez en la vida."],
    ["m", "Max", "Das verstehe ich. Was soll ich mitbringen?", "Lo entiendo. ¿Qué llevo?"],
    ["f", "Eva", "Kümmere dich bitte um die Getränke. Ich mache Brote mit Käse.", "Encargate de las bebidas, por favor. Yo hago sándwiches de queso."],
    ["m", "Max", "Und wenn es regnet?", "¿Y si llueve?"],
    ["f", "Eva", "Dann essen wir bei dir. Deine Wohnung ist größer.", "Entonces comemos en tu casa. Tu departamento es más grande."],
    ["m", "Max", "Mit drei Kindern? Ich hoffe auf Sonne!", "¿Con tres chicos? ¡Espero que haya sol!"],
  ], [
    ch("¿Dónde se encuentran?", ["En el lago, junto al árbol", "En la estación", "En lo de Max", "En el parque infantil"], "«am See, bei dem großen Baum»"),
    ch("¿Por qué no viene Jan?", ["Quiere dormir", "Está enfermo", "Trabaja", "Está de viaje"], "«er möchte endlich einmal schlafen»"),
    ch("¿Qué lleva Max?", ["Las bebidas", "Los sándwiches", "La manta", "La fruta"], "«Kümmere dich bitte um die Getränke»"),
    ch("¿Qué pasa si llueve?", ["Comen en lo de Max", "Lo cancelan", "Van a un restaurante", "Comen en el auto"], "«Dann essen wir bei dir»"),
    tf("Se encuentran a las doce.", true, "«Um zwölf am See»"),
    tf("Max está feliz de recibir a los chicos en su casa.", false, "«Ich hoffe auf Sonne!»"),
  ]),
};

const T: Record<string, Lesson> = {
  "tierarzt-a2": thema("palabras de mascotas", "🐾", "Sumar palabras sobre perros y gatos.", ["Estas palabras aparecen cuando tenés una mascota."], ["Mascotas."], [
    w("das Halsband", "el collar", "📿", "Das Halsband ist zu eng.", "El collar está demasiado apretado."),
    w("die Pfote", "la pata", "🐾", "Die Pfote ist schmutzig.", "La pata está sucia."),
    w("das Kaninchen", "el conejo", "🐇", "Das Kaninchen hat lange Ohren.", "El conejo tiene orejas largas."),
  ], [
    cz("Das ___ ist zu eng.", "El collar está demasiado apretado.", ["Halsband", "Handtuch", "Fahrrad", "Hemd"], "Halsband", "«Hals» = cuello."),
    cz("Die ___ ist schmutzig.", "La pata está sucia.", ["Pfote", "Pfanne", "Pause", "Post"], "Pfote", "El «pie» de perros y gatos."),
    { kind: "build", es: "El conejo tiene orejas largas", answer: "Das Kaninchen hat lange Ohren", extra: ["Der", "haben", "Augen"] },
    { kind: "write", es: "Decí que el collar está demasiado apretado.", references: ["Das Halsband ist zu eng", "Das Halsband ist viel zu eng"] },
    { kind: "dictation", de: "Die Pfote ist schmutzig", es: "La pata está sucia" },
  ], "Un perro limpio", "Una madre y su hijo", [
    ["f", "Mama", "Max, die Pfote ist schmutzig. Der Hund bleibt draußen!", "Max, la pata está sucia. ¡El perro se queda afuera!"],
    ["m", "Max", "Aber Mama, nur eine Pfote ist schmutzig.", "Pero mamá, solo una pata está sucia."],
    ["f", "Mama", "Und die anderen drei?", "¿Y las otras tres?"],
    ["m", "Max", "Die habe ich mit deinem Handtuch geputzt.", "Esas las limpié con tu toalla."],
  ], [
    ch("¿Cuántas patas están sucias todavía?", ["Una", "Tres", "Cuatro", "Ninguna"], "«nur eine Pfote ist schmutzig»"),
    ch("¿Con qué limpió Max las otras?", ["Con la toalla de su mamá", "Con papel", "Con agua", "Con su remera"], "«mit deinem Handtuch»"),
    tf("La mamá deja entrar al perro.", false, "«Der Hund bleibt draußen!»"),
  ]),
  "baumarkt-a2": thema("palabras de la ferretería", "🪚", "Sumar palabras sobre herramientas.", ["Estas palabras aparecen cuando arreglás algo."], ["Herramientas."], [
    w("die Säge", "la sierra", "🪚", "Die Säge ist sehr scharf.", "La sierra es muy filosa."),
    w("der Dübel", "el taco (para pared)", "🔩", "Der Dübel passt nicht in das Loch.", "El taco no entra en el agujero."),
    w("der Klebehaken", "el gancho adhesivo", "🪝", "Der Klebehaken hält nur leichte Sachen.", "El gancho adhesivo sostiene solo cosas livianas."),
  ], [
    cz("Die ___ ist sehr scharf.", "La sierra es muy filosa.", ["Säge", "Seife", "Suppe", "Seite"], "Säge", "Sirve para cortar madera."),
    cz("Der ___ passt nicht in das Loch.", "El taco no entra en el agujero.", ["Dübel", "Pinsel", "Koffer", "Teppich"], "Dübel", "Va en la pared, antes del tornillo."),
    { kind: "build", es: "El gancho adhesivo sostiene solo cosas livianas", answer: "Der Klebehaken hält nur leichte Sachen", extra: ["schwere", "halten", "Die"] },
    { kind: "write", es: "Decí que la sierra es muy filosa.", references: ["Die Säge ist sehr scharf", "Diese Säge ist sehr scharf"] },
    { kind: "dictation", de: "Der Dübel passt nicht in das Loch", es: "El taco no entra en el agujero" },
  ], "Se cayó el espejo", "Una pareja en el baño", [
    ["m", "Tom", "Was war das für ein Lärm?", "¿Qué fue ese ruido?"],
    ["f", "Eva", "Der Spiegel. Der Klebehaken hält nur leichte Sachen.", "El espejo. El gancho adhesivo sostiene solo cosas livianas."],
    ["m", "Tom", "Steht das auf der Packung?", "¿Eso dice en el paquete?"],
    ["f", "Eva", "Ja. Ganz groß und in Rot.", "Sí. Bien grande y en rojo."],
  ], [
    ch("¿Qué se cayó?", ["El espejo", "La lámpara", "El estante", "Tom"], "«Der Spiegel»"),
    ch("¿Por qué se cayó?", ["Pesaba demasiado para el gancho", "Lo empujó Eva", "La pared era vieja", "Hubo viento"], "«hält nur leichte Sachen»"),
    tf("El aviso del paquete era difícil de ver.", false, "«Ganz groß und in Rot»"),
  ]),
  "babysitter-a2": thema("palabras para la noche con chicos", "🌙", "Sumar palabras sobre chicos y sueño.", ["Estas palabras aparecen cuando acostás a un chico."], ["Chicos."], [
    w("das Kuscheltier", "el peluche", "🧸", "Das Kuscheltier muss mit ins Bett.", "El peluche tiene que ir también a la cama."),
    w("der Schnuller", "el chupete", "👶", "Der Schnuller ist schon wieder weg.", "El chupete desapareció otra vez."),
    w("das Nachtlicht", "la luz de noche", "🌙", "Das Nachtlicht sieht aus wie ein Mond.", "La luz de noche parece una luna."),
  ], [
    cz("Das ___ muss mit ins Bett.", "El peluche tiene que ir también a la cama.", ["Kuscheltier", "Fenster", "Auto", "Klavier"], "Kuscheltier", "«kuscheln» = acurrucarse, mimosear."),
    cz("Der ___ ist schon wieder weg.", "El chupete desapareció otra vez.", ["Schnuller", "Schlüssel", "Schirm", "Schuh"], "Schnuller", "Lo usan los bebés."),
    { kind: "build", es: "La luz de noche parece una luna", answer: "Das Nachtlicht sieht aus wie ein Mond", extra: ["Der", "als", "sehen"] },
    { kind: "write", es: "Decí que el chupete desapareció otra vez.", references: ["Der Schnuller ist schon wieder weg", "Der Schnuller ist wieder weg"] },
    { kind: "dictation", de: "Das Kuscheltier muss mit ins Bett", es: "El peluche tiene que ir también a la cama" },
  ], "Falta alguien", "Un padre y su hija", [
    ["m", "Papa", "Schlaf jetzt, Mia. Es ist schon spät.", "Dormí ahora, Mia. Ya es tarde."],
    ["f", "Mia", "Das Kuscheltier muss mit ins Bett.", "El peluche tiene que venir también a la cama."],
    ["m", "Papa", "Welches? Hier sind schon zehn.", "¿Cuál? Acá ya hay diez."],
    ["f", "Mia", "Der Hase. Die anderen können ohne ihn nicht schlafen.", "El conejo. Los otros no pueden dormir sin él."],
  ], [
    ch("¿Cuántos peluches hay ya en la cama?", ["Diez", "Uno", "Tres", "Ninguno"], "«Hier sind schon zehn»"),
    ch("¿Cuál falta?", ["El conejo", "El oso", "El perro", "El elefante"], "«Der Hase»"),
    tf("Mia ya está dormida.", false, "Pide otro peluche."),
  ]),
  "picknick-a2": thema("palabras del picnic", "🧺", "Sumar palabras sobre comer al aire libre.", ["Estas palabras aparecen en un picnic."], ["Picnic."], [
    w("die Picknickdecke", "la manta de picnic", "🧺", "Die Picknickdecke ist noch nass.", "La manta de picnic todavía está mojada."),
    w("die Ameise", "la hormiga", "🐜", "Die Ameise trägt ein Stück Brot.", "La hormiga lleva un pedazo de pan."),
    w("die Wespe", "la avispa", "🐝", "Die Wespe sitzt auf dem Kuchen.", "La avispa está sobre la torta."),
  ], [
    cz("Die ___ trägt ein Stück Brot.", "La hormiga lleva un pedazo de pan.", ["Ameise", "Anzeige", "Adresse", "Apotheke"], "Ameise", "Insecto chiquito y fuerte."),
    cz("Die ___ sitzt auf dem Kuchen.", "La avispa está sobre la torta.", ["Wespe", "Woche", "Wurst", "Wolke"], "Wespe", "Es amarilla y negra, y pica."),
    { kind: "build", es: "La manta de picnic todavía está mojada", answer: "Die Picknickdecke ist noch nass", extra: ["Der", "trocken", "sind"] },
    { kind: "write", es: "Decí que la avispa está sobre la torta.", references: ["Die Wespe sitzt auf dem Kuchen", "Die Wespe ist auf dem Kuchen"] },
    { kind: "dictation", de: "Die Ameise trägt ein Stück Brot", es: "La hormiga lleva un pedazo de pan" },
  ], "Sin moverse", "Dos amigos en el pasto", [
    ["f", "Lea", "Beweg dich nicht! Die Wespe sitzt auf dem Kuchen.", "¡No te muevas! La avispa está sobre la torta."],
    ["m", "Max", "Auf meinem Stück?", "¿Sobre mi pedazo?"],
    ["f", "Lea", "Ja, auf dem großen mit Schokolade.", "Sí, sobre el grande, el de chocolate."],
    ["m", "Max", "Dann nehme ich dein Stück.", "Entonces agarro el tuyo."],
  ], [
    ch("¿Dónde está la avispa?", ["Sobre el pedazo de Max", "Sobre Lea", "En el vaso", "En la manta"], "«Auf meinem Stück?» – «Ja»"),
    ch("¿Qué hace Max?", ["Quiere el pedazo de Lea", "Sale corriendo", "Mata la avispa", "Guarda la torta"], "«Dann nehme ich dein Stück»"),
    tf("La torta es de chocolate.", true, "«mit Schokolade»"),
  ]),
};

const F = {
  "tierarzt-a2": { prompt: "Escribí un mail al veterinario: decí qué animal tenés, qué le pasa, desde cuándo, y pedí un turno.", focus: ["Mein Hund / Meine Katze …", "seit gestern / seit zwei Tagen", "Ich möchte einen Termin …"], minSentences: 4 },
  "baumarkt-a2": { prompt: "Contá algo que querés arreglar o construir en casa: qué es, qué necesitás, cuánto mide y quién te ayuda.", focus: ["Ich möchte … an die Wand hängen / bauen", "Ich brauche …", "Das kann ich (nicht) allein machen"], minSentences: 4 },
  "babysitter-a2": { prompt: "Escribí un papelito para la persona que cuida a los chicos: a qué hora se acuestan, qué pueden hacer, qué no, y cuándo llamarte.", focus: ["Sie müssen um … ins Bett", "Vergiss nicht, … zu …", "Ruf mich an, wenn …"], minSentences: 4 },
  "picknick-a2": { prompt: "Escribí un mensaje para invitar a tus amigos a un picnic: cuándo, dónde, quién trae qué y qué hacen si llueve.", focus: ["Wir treffen uns am …", "Jeder bringt … mit / Wer kümmert sich um …?", "Wenn es regnet, …"], minSentences: 4 },
};

export const PACK_LEBEN_54: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
