// A2: reservar mesa, mudanza, compras online, gimnasio.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("tisch-a2", "Reservar una mesa", "🍷", "A2", "Reservar en un restaurante y confirmar los datos.", [
    lesson("a2-ti-reserv", "Por teléfono", "Pedir una mesa y dar los datos.", "📞", [
      v("Ich möchte einen Tisch reservieren.", "Quisiera reservar una mesa.", "📅", "Ich möchte einen Tisch reservieren. Für morgen Abend.", "Quisiera reservar una mesa. Para mañana a la noche."),
      v("Für vier Personen, bitte.", "Para cuatro personas, por favor.", "👨‍👩‍👧‍👦", "Für vier Personen, bitte. Zwei davon sind Kinder.", "Para cuatro personas, por favor. Dos de ellas son chicos."),
      v("Haben Sie noch einen Platz am Fenster?", "¿Tiene todavía un lugar junto a la ventana?", "🪟", "Haben Sie noch einen Platz am Fenster? Die Aussicht ist schön.", "¿Tiene todavía un lugar junto a la ventana? La vista es linda."),
      v("Auf welchen Namen?", "¿A nombre de quién?", "📝", "Auf welchen Namen? Bitte buchstabieren Sie.", "¿A nombre de quién? Deletree, por favor."),
      v("Wir kommen um halb acht.", "Llegamos a las siete y media.", "🕢", "Wir kommen um halb acht. Wir sind pünktlich.", "Llegamos a las siete y media. Somos puntuales."),
      v("Wir müssen leider absagen.", "Lamentablemente tenemos que cancelar.", "❌", "Wir müssen leider absagen. Ein Kind ist krank.", "Lamentablemente tenemos que cancelar. Un chico está enfermo."),
    ], [
      cz("Ich möchte einen Tisch ___.", "Quisiera reservar una mesa.", ["reservieren", "waschen", "tragen", "kaufen"], "reservieren", "Reservar."),
      cz("Für vier ___, bitte.", "Para cuatro personas, por favor.", ["Personen", "Hunde", "Tassen", "Autos"], "Personen", "Cantidad de gente."),
      cz("Haben Sie noch einen Platz am ___?", "¿Tiene todavía un lugar junto a la ventana?", ["Fenster", "Tisch", "Hund", "Haus"], "Fenster", "Con vista."),
      cz("Wir kommen um ___ acht.", "Llegamos a las siete y media.", ["halb", "ganz", "viel", "groß"], "halb", "Siete y media."),
      { kind: "build", es: "¿A nombre de quién?", answer: "Auf welchen Namen", extra: ["Wer", "Name", "Uhr"] },
      { kind: "write", es: "Decí que querés reservar una mesa.", references: ["Ich möchte einen Tisch reservieren", "Ich möchte einen Tisch reservieren."] },
      { kind: "dictation", de: "Wir kommen um halb acht", es: "Llegamos a las siete y media" },
      { kind: "speak", de: "Für vier Personen, bitte", es: "Para cuatro personas, por favor" },
    ], "Por teléfono", "Un cliente y una empleada del restaurante", [
      ["m", "Herr Roth", "Guten Tag. Ich möchte einen Tisch reservieren. Für vier Personen, bitte.", "Buen día. Quisiera reservar una mesa. Para cuatro personas, por favor."],
      ["f", "Frau Beck", "Gern. Für wann?", "Con gusto. ¿Para cuándo?"],
      ["m", "Herr Roth", "Für morgen Abend. Haben Sie noch einen Platz am Fenster?", "Para mañana a la noche. ¿Tiene todavía un lugar junto a la ventana?"],
      ["f", "Frau Beck", "Ja. Auf welchen Namen? Wir erwarten Sie um halb acht.", "Sí. ¿A nombre de quién? Los esperamos a las siete y media."],
    ], [
      ch("¿Para cuántas personas es la mesa?", ["Cuatro", "Dos", "Seis", "Diez"], "«vier Personen»"),
      ch("¿Qué lugar quiere?", ["Junto a la ventana", "En la terraza", "En la cocina", "En la barra"], "«am Fenster»"),
      tf("La reserva es para hoy a mediodía.", false, "«morgen Abend»"),
    ], ["En Alemania se reserva por teléfono dando nombre, hora y cantidad de personas."], []),
  ], "Sos un/a empleado/a de un restaurante alemán. Tratás de usted. Atendés el teléfono: preguntás para cuándo, cuántas personas y a nombre de quién es la reserva.", "Restaurant Sonne, guten Tag! Wie kann ich helfen?", "Restaurante Sonne, ¡buen día! ¿En qué puedo ayudar?"),

  unit("umzug-a2", "Mudanza", "📦", "A2", "Organizar una mudanza y avisar el cambio de dirección.", [
    lesson("a2-um-umzug", "Cambiar de casa", "Hablar de cajas, ayuda y camión.", "🚚", [
      v("Wir ziehen nächsten Monat um.", "Nos mudamos el mes próximo.", "🏠", "Wir ziehen nächsten Monat um. Die neue Wohnung ist größer.", "Nos mudamos el mes próximo. El nuevo departamento es más grande."),
      v("Ich brauche Umzugskartons.", "Necesito cajas de mudanza.", "📦", "Ich brauche Umzugskartons. Mindestens dreißig.", "Necesito cajas de mudanza. Por lo menos treinta."),
      v("Wer hilft uns beim Tragen?", "¿Quién nos ayuda a cargar?", "💪", "Wer hilft uns beim Tragen? Das Sofa ist schwer.", "¿Quién nos ayuda a cargar? El sofá es pesado."),
      v("Der Möbelwagen kommt um neun.", "El camión de mudanzas llega a las nueve.", "🚚", "Der Möbelwagen kommt um neun. Wir müssen bereit sein.", "El camión de mudanzas llega a las nueve. Tenemos que estar listos."),
      v("Ich habe meine Adresse geändert.", "Cambié mi dirección.", "📬", "Ich habe meine Adresse geändert. Die Post kommt jetzt an die neue.", "Cambié mi dirección. La correspondencia llega ahora a la nueva."),
      v("Die Wohnung muss sauber sein.", "El departamento tiene que estar limpio.", "🧽", "Die Wohnung muss sauber sein. Der Vermieter kontrolliert sie.", "El departamento tiene que estar limpio. El propietario lo controla."),
    ], [
      cz("Wir ziehen nächsten Monat ___.", "Nos mudamos el mes próximo.", ["um", "ab", "an", "zu"], "um", "«umziehen»."),
      cz("Ich brauche ___.", "Necesito cajas de mudanza.", ["Umzugskartons", "Äpfel", "Schuhe", "Tassen"], "Umzugskartons", "Para embalar."),
      cz("Der ___ kommt um neun.", "El camión de mudanzas llega a las nueve.", ["Möbelwagen", "Hund", "Garten", "Kuchen"], "Möbelwagen", "Transporte."),
      cz("Ich habe meine ___ geändert.", "Cambié mi dirección.", ["Adresse", "Gabel", "Jacke", "Katze"], "Adresse", "Dónde vivís."),
      { kind: "build", es: "¿Quién nos ayuda a cargar?", answer: "Wer hilft uns beim Tragen", extra: ["Was", "helfen", "Kisten"] },
      { kind: "write", es: "Decí que se mudan el mes próximo.", references: ["Wir ziehen nächsten Monat um", "Wir ziehen im nächsten Monat um"] },
      { kind: "dictation", de: "Der Möbelwagen kommt um neun", es: "El camión de mudanzas llega a las nueve" },
      { kind: "speak", de: "Ich brauche Umzugskartons", es: "Necesito cajas de mudanza" },
    ], "En casa", "Dos amigos organizan la mudanza", [
      ["f", "Lea", "Wir ziehen nächsten Monat um. Ich brauche Umzugskartons.", "Nos mudamos el mes próximo. Necesito cajas de mudanza."],
      ["m", "Tom", "Ich helfe dir. Wer hilft uns beim Tragen?", "Te ayudo. ¿Quién nos ayuda a cargar?"],
      ["f", "Lea", "Meine Brüder. Der Möbelwagen kommt um neun.", "Mis hermanos. El camión de mudanzas llega a las nueve."],
      ["m", "Tom", "Gut. Vergiss nicht, die Adresse zu ändern.", "Bien. No te olvides de cambiar la dirección."],
    ], [
      ch("¿Cuándo se mudan?", ["El mes próximo", "Hoy", "Ayer", "El año que viene"], "«nächsten Monat»"),
      ch("¿Quiénes ayudan a cargar?", ["Los hermanos de Lea", "Los vecinos", "Nadie", "La policía"], "«Meine Brüder»"),
      tf("El camión llega a las seis.", false, "«um neun»"),
    ], ["Al mudarte en Alemania tenés que avisar tu nueva dirección a las autoridades."], []),
  ], "Sos un/a amigo/a alemán/a que ayuda con una mudanza. Tuteás (du). Preguntás al usuario cuándo se muda, cuántas cajas tiene y quién lo ayuda.", "Hallo! Wann ziehst du um?", "¡Hola! ¿Cuándo te mudás?"),

  unit("bestellung-a2", "Compras online", "🖱️", "A2", "Hacer un pedido, reclamar una demora y cancelar.", [
    lesson("a2-be-online", "Un pedido por internet", "Hablar de entregas, demoras y devoluciones.", "📲", [
      v("Ich habe online bestellt.", "Compré por internet.", "🛒", "Ich habe online bestellt. Das Paket kommt am Freitag.", "Compré por internet. El paquete llega el viernes."),
      v("Die Lieferung ist noch nicht angekommen.", "La entrega todavía no llegó.", "📦", "Die Lieferung ist noch nicht angekommen. Ich warte seit einer Woche.", "La entrega todavía no llegó. Espero hace una semana."),
      v("Ich möchte die Bestellung stornieren.", "Quiero cancelar el pedido.", "❌", "Ich möchte die Bestellung stornieren. Ich brauche es nicht mehr.", "Quiero cancelar el pedido. Ya no lo necesito."),
      v("Die Ware ist beschädigt.", "La mercadería está dañada.", "💥", "Die Ware ist beschädigt. Der Karton war schon kaputt.", "La mercadería está dañada. La caja ya estaba rota."),
      v("Wo finde ich die Bestellnummer?", "¿Dónde encuentro el número de pedido?", "🔢", "Wo finde ich die Bestellnummer? Ich suche sie in der E-Mail.", "¿Dónde encuentro el número de pedido? Lo busco en el correo."),
      v("Ich schicke die Ware zurück.", "Devuelvo la mercadería.", "↩️", "Ich schicke die Ware zurück. Das Geld bekomme ich zurück.", "Devuelvo la mercadería. Me devuelven el dinero."),
    ], [
      cz("Ich habe ___ bestellt.", "Compré por internet.", ["online", "kalt", "leise", "blau"], "online", "En la web."),
      cz("Die Lieferung ist noch nicht ___.", "La entrega todavía no llegó.", ["angekommen", "abgekocht", "aufgeräumt", "abgewaschen"], "angekommen", "Llegar."),
      cz("Ich möchte die Bestellung ___.", "Quiero cancelar el pedido.", ["stornieren", "essen", "lesen", "tragen"], "stornieren", "Anular."),
      cz("Die ___ ist beschädigt.", "La mercadería está dañada.", ["Ware", "Gabel", "Katze", "Tür"], "Ware", "Producto."),
      { kind: "build", es: "Devuelvo la mercadería", answer: "Ich schicke die Ware zurück", extra: ["Du", "schickt", "Karte"] },
      { kind: "write", es: "Decí que compraste por internet.", references: ["Ich habe online bestellt", "Ich habe im Internet bestellt"] },
      { kind: "dictation", de: "Die Ware ist beschädigt", es: "La mercadería está dañada" },
      { kind: "speak", de: "Ich möchte die Bestellung stornieren", es: "Quiero cancelar el pedido" },
    ], "Por teléfono", "Una clienta llama al servicio de atención", [
      ["f", "Frau Aydin", "Guten Tag. Ich habe online bestellt. Die Lieferung ist noch nicht angekommen.", "Buen día. Compré por internet. La entrega todavía no llegó."],
      ["m", "Herr Neumann", "Haben Sie die Bestellnummer?", "¿Tiene el número de pedido?"],
      ["f", "Frau Aydin", "Ja. Ich möchte die Bestellung stornieren.", "Sí. Quiero cancelar el pedido."],
      ["m", "Herr Neumann", "Kein Problem. Das Geld bekommen Sie zurück.", "No hay problema. Le devolvemos el dinero."],
    ], [
      ch("¿Qué problema tiene Frau Aydin?", ["La entrega no llegó", "El precio", "El color", "El tamaño"], "«noch nicht angekommen»"),
      ch("¿Qué quiere hacer?", ["Cancelar el pedido", "Comprar más", "Cambiar la dirección", "Nada"], "«stornieren»"),
      tf("Le devolverán el dinero.", true, "«Geld bekommen Sie zurück»"),
    ], ["En una compra online siempre se necesita el número de pedido para cualquier reclamo."], []),
  ], "Sos un/a empleado/a de atención al cliente de una tienda online alemana. Tratás de usted. Preguntás al usuario por su número de pedido, escuchás el problema y ofrecés una solución.", "Kundenservice, guten Tag! Wie kann ich Ihnen helfen?", "Atención al cliente, ¡buen día! ¿En qué puedo ayudarle?"),

  unit("fitness-a2", "Anotarse en el gimnasio", "🏋️", "A2", "Preguntar por cuotas y horarios de un gimnasio.", [
    lesson("a2-fi-studio", "Un gimnasio nuevo", "Informarte y anotarte en un gimnasio.", "💪", [
      v("Ich möchte mich im Fitnessstudio anmelden.", "Quiero anotarme en el gimnasio.", "📝", "Ich möchte mich im Fitnessstudio anmelden. Ich habe Zeit am Abend.", "Quiero anotarme en el gimnasio. Tengo tiempo de noche."),
      v("Was kostet die Mitgliedschaft?", "¿Cuánto cuesta la membresía?", "💶", "Was kostet die Mitgliedschaft? Gibt es einen Rabatt für Studenten?", "¿Cuánto cuesta la membresía? ¿Hay descuento para estudiantes?"),
      v("Gibt es einen Probetag?", "¿Hay un día de prueba?", "🧪", "Gibt es einen Probetag? Ich möchte alles ansehen.", "¿Hay un día de prueba? Quiero verlo todo."),
      v("Ich trainiere dreimal pro Woche.", "Entreno tres veces por semana.", "🏃", "Ich trainiere dreimal pro Woche. Das ist genug.", "Entreno tres veces por semana. Es suficiente."),
      v("Wann ist das Studio geöffnet?", "¿Cuándo está abierto el gimnasio?", "🕒", "Wann ist das Studio geöffnet? Ich komme nach der Arbeit.", "¿Cuándo está abierto el gimnasio? Voy después del trabajo."),
      v("Ich brauche ein Handtuch.", "Necesito una toalla.", "🧺", "Ich brauche ein Handtuch. Meins ist zu Hause.", "Necesito una toalla. La mía está en casa."),
    ], [
      cz("Ich möchte mich im Fitnessstudio ___.", "Quiero anotarme en el gimnasio.", ["anmelden", "abwaschen", "abholen", "abreisen"], "anmelden", "Inscribirse."),
      cz("Was kostet die ___?", "¿Cuánto cuesta la membresía?", ["Mitgliedschaft", "Gabel", "Jacke", "Tasche"], "Mitgliedschaft", "Cuota de socio."),
      cz("Ich trainiere ___ pro Woche.", "Entreno tres veces por semana.", ["dreimal", "gestern", "leise", "blau"], "dreimal", "Frecuencia."),
      cz("Wann ist das Studio ___?", "¿Cuándo está abierto el gimnasio?", ["geöffnet", "gelaufen", "gegessen", "gewaschen"], "geöffnet", "Abierto."),
      { kind: "build", es: "¿Hay un día de prueba?", answer: "Gibt es einen Probetag", extra: ["Ist", "Tage", "Woche"] },
      { kind: "write", es: "Decí que entrenás tres veces por semana.", references: ["Ich trainiere dreimal pro Woche", "Ich trainiere dreimal in der Woche"] },
      { kind: "dictation", de: "Wann ist das Studio geöffnet", es: "¿Cuándo está abierto el gimnasio?" },
      { kind: "speak", de: "Was kostet die Mitgliedschaft", es: "¿Cuánto cuesta la membresía?" },
    ], "En la recepción", "Un interesado y una empleada", [
      ["m", "Tom", "Guten Tag. Ich möchte mich im Fitnessstudio anmelden. Was kostet die Mitgliedschaft?", "Buen día. Quiero anotarme en el gimnasio. ¿Cuánto cuesta la membresía?"],
      ["f", "Frau Dietz", "Vierzig Euro im Monat. Es gibt auch einen Probetag.", "Cuarenta euros por mes. También hay un día de prueba."],
      ["m", "Tom", "Wann ist das Studio geöffnet?", "¿Cuándo está abierto el gimnasio?"],
      ["f", "Frau Dietz", "Jeden Tag von sechs bis dreiundzwanzig Uhr.", "Todos los días de seis a veintitrés."],
    ], [
      ch("¿Cuánto cuesta por mes?", ["Cuarenta euros", "Cuatro euros", "Cien euros", "Es gratis"], "«Vierzig Euro»"),
      ch("¿Qué ofrece además?", ["Un día de prueba", "Una toalla gratis", "Clases de baile", "Nada"], "«Probetag»"),
      tf("El gimnasio abre solo los sábados.", false, "«Jeden Tag»"),
    ], ["Muchos gimnasios alemanes tienen contratos con plazo mínimo: conviene preguntar antes de firmar."], []),
  ], "Sos un/a recepcionista de gimnasio alemán/a. Tratás de usted. Informás al usuario sobre la cuota mensual, el día de prueba y los horarios.", "Willkommen im Fitnessstudio! Kann ich helfen?", "¡Bienvenido al gimnasio! ¿Puedo ayudar?"),
];

const R: Record<string, Lesson> = {
  "tisch-a2": reading("Ein Tisch für vier", "Leer sobre una reserva de mesa.", [], [], "Am Telefon",
    ["Herr Roth möchte mit seiner Familie essen gehen. Er ruft im Restaurant an und sagt: Ich möchte einen Tisch reservieren. Für vier Personen, bitte. Die Frau am Telefon fragt: Für wann?", "Er möchte morgen Abend kommen und fragt nach einem Platz am Fenster. Sie sagt: Ja, das geht. Auf welchen Namen? Er sagt: Roth. Sie erwarten ihn um halb acht. Am Ende bedankt sich Herr Roth."],
    ["El señor Roth quiere salir a comer con su familia. Llama al restaurante y dice: quisiera reservar una mesa. Para cuatro personas, por favor. La mujer al teléfono pregunta: ¿para cuándo?", "Quiere ir mañana a la noche y pregunta por un lugar junto a la ventana. Ella dice: sí, se puede. ¿A nombre de quién? Él dice: Roth. Los esperan a las siete y media. Al final el señor Roth agradece."],
    [{ type: "choice", q: "¿Para cuántas personas reserva?", options: ["Cuatro", "Dos", "Seis", "Diez"], answer: "Cuatro", why: "«vier Personen»" },
     { type: "choice", q: "¿Para cuándo es?", options: ["Mañana a la noche", "Hoy", "El domingo", "El mes próximo"], answer: "Mañana a la noche", why: "«morgen Abend»" },
     { type: "choice", q: "¿A qué hora los esperan?", options: ["A las siete y media", "A las ocho", "A las seis", "A mediodía"], answer: "A las siete y media", why: "«halb acht»" },
     { type: "tf", q: "Herr Roth pide un lugar junto a la ventana.", answer: true, why: "«am Fenster»" },
     { type: "tf", q: "La reserva está a nombre de Beck.", answer: false, why: "«Roth»" },
     { type: "tf", q: "El restaurante dice que no se puede.", answer: false, why: "«das geht»" }]),
  "umzug-a2": reading("Der große Umzug", "Leer sobre una mudanza.", [], [], "Am Samstag",
    ["Lea und ihre Familie ziehen nächsten Monat um. Die neue Wohnung ist größer. Sie braucht Umzugskartons, mindestens dreißig. Ihr Freund Tom fragt: Wer hilft uns beim Tragen?", "Ihre Brüder kommen. Der Möbelwagen kommt um neun. Lea hat ihre Adresse schon geändert. Die alte Wohnung muss sauber sein, denn der Vermieter kontrolliert sie. Am Abend sind alle müde, aber glücklich."],
    ["Lea y su familia se mudan el mes próximo. El nuevo departamento es más grande. Necesita cajas de mudanza, por lo menos treinta. Su amigo Tom pregunta: ¿quién nos ayuda a cargar?", "Sus hermanos vienen. El camión de mudanzas llega a las nueve. Lea ya cambió su dirección. El departamento viejo tiene que estar limpio, porque el propietario lo controla. A la noche todos están cansados, pero felices."],
    [{ type: "choice", q: "¿Cuándo se mudan?", options: ["El mes próximo", "Hoy", "Ayer", "El año que viene"], answer: "El mes próximo", why: "«nächsten Monat»" },
     { type: "choice", q: "¿Cuántas cajas necesita Lea?", options: ["Por lo menos treinta", "Tres", "Diez", "Ninguna"], answer: "Por lo menos treinta", why: "«mindestens dreißig»" },
     { type: "choice", q: "¿A qué hora llega el camión?", options: ["A las nueve", "A las seis", "A las doce", "A las tres"], answer: "A las nueve", why: "«um neun»" },
     { type: "tf", q: "El nuevo departamento es más chico.", answer: false, why: "«größer»" },
     { type: "tf", q: "El propietario controla el departamento viejo.", answer: true, why: "«Vermieter kontrolliert»" },
     { type: "tf", q: "Al final todos están felices.", answer: true, why: "«müde, aber glücklich»" }]),
  "bestellung-a2": reading("Das Paket fehlt", "Leer sobre un pedido online.", [], [], "Eine Woche Warten",
    ["Frau Aydin hat online bestellt. Die Lieferung ist noch nicht angekommen. Sie wartet seit einer Woche. Sie ruft den Kundenservice an und nennt ihre Bestellnummer.", "Der Mitarbeiter entschuldigt sich. Frau Aydin möchte die Bestellung stornieren. Das ist kein Problem, sagt er. Das Geld bekommt sie zurück. Sie ist zufrieden und beendet das Gespräch."],
    ["La señora Aydin compró por internet. La entrega todavía no llegó. Espera hace una semana. Llama a atención al cliente y dice su número de pedido.", "El empleado se disculpa. La señora Aydin quiere cancelar el pedido. No hay problema, dice él. Ella recibe el dinero de vuelta. Queda conforme y termina la llamada."],
    [{ type: "choice", q: "¿Qué problema tiene Frau Aydin?", options: ["La entrega no llegó", "El producto es feo", "El precio subió", "No tiene dinero"], answer: "La entrega no llegó", why: "«noch nicht angekommen»" },
     { type: "choice", q: "¿Cuánto espera?", options: ["Una semana", "Un día", "Un año", "Una hora"], answer: "Una semana", why: "«seit einer Woche»" },
     { type: "choice", q: "¿Qué quiere hacer?", options: ["Cancelar el pedido", "Cambiar la dirección", "Comprar más", "Nada"], answer: "Cancelar el pedido", why: "«stornieren»" },
     { type: "tf", q: "Frau Aydin llama al servicio de atención.", answer: true, why: "«Kundenservice»" },
     { type: "tf", q: "No le devolverán el dinero.", answer: false, why: "«Geld bekommt sie zurück»" },
     { type: "tf", q: "Queda conforme.", answer: true, why: "«zufrieden»" }]),
  "fitness-a2": reading("Ein neues Training", "Leer sobre anotarse en un gimnasio.", [], [], "Im Fitnessstudio",
    ["Tom möchte sich im Fitnessstudio anmelden. Er fragt, was die Mitgliedschaft kostet. Sie kostet vierzig Euro im Monat. Es gibt auch einen Probetag, deshalb will Tom zuerst alles ansehen.", "Das Studio ist jeden Tag von sechs bis dreiundzwanzig Uhr geöffnet. Tom möchte dreimal pro Woche trainieren. Er braucht ein Handtuch und eine Sporttasche. Am Samstag kommt er zum Probetag."],
    ["Tom quiere anotarse en el gimnasio. Pregunta cuánto cuesta la membresía. Cuesta cuarenta euros por mes. También hay un día de prueba, por eso Tom quiere primero verlo todo.", "El gimnasio está abierto todos los días de seis a veintitrés. Tom quiere entrenar tres veces por semana. Necesita una toalla y un bolso deportivo. El sábado va al día de prueba."],
    [{ type: "choice", q: "¿Cuánto cuesta la membresía?", options: ["Cuarenta euros por mes", "Cuatro euros", "Cien euros", "Es gratis"], answer: "Cuarenta euros por mes", why: "«vierzig Euro im Monat»" },
     { type: "choice", q: "¿Cuántas veces quiere entrenar por semana?", options: ["Tres", "Una", "Siete", "Ninguna"], answer: "Tres", why: "«dreimal pro Woche»" },
     { type: "choice", q: "¿Cuándo va al día de prueba?", options: ["El sábado", "Hoy", "El lunes", "Nunca"], answer: "El sábado", why: "«Am Samstag»" },
     { type: "tf", q: "El gimnasio cierra a las seis de la tarde.", answer: false, why: "«dreiundzwanzig Uhr»" },
     { type: "tf", q: "Hay un día de prueba.", answer: true, why: "«Probetag»" },
     { type: "tf", q: "Tom necesita una toalla.", answer: true, why: "«Handtuch»" }]),
};

const P: Record<string, Lesson> = {
  "tisch-a2": practice("reserva", "Repasar la reserva con situaciones nuevas.", [
    pcz("Ich möchte einen Tisch ___.", "Quisiera reservar una mesa.", ["reservieren", "waschen", "tragen", "kaufen"], "reservieren", "Reservar."),
    pcz("Für sechs ___, bitte.", "Para seis personas, por favor.", ["Personen", "Hunde", "Tassen", "Autos"], "Personen", "Gente."),
    pcz("Wir kommen um ___ neun.", "Llegamos a las ocho y media.", ["halb", "ganz", "viel", "groß"], "halb", "Y media."),
    qz("¿Qué significa «absagen»?", ["cancelar", "confirmar", "llegar", "pedir"], "cancelar", "Decir que no."),
    { kind: "build", es: "Lamentablemente tenemos que cancelar", answer: "Wir müssen leider absagen", extra: ["Ihr", "müsst", "zusagen"] },
    { kind: "write", es: "Preguntá si hay un lugar junto a la ventana.", references: ["Haben Sie noch einen Platz am Fenster", "Haben Sie noch einen Platz am Fenster?"] },
    { kind: "dictation", de: "Auf welchen Namen", es: "¿A nombre de quién?" },
    { kind: "speak", de: "Für vier Personen, bitte", es: "Para cuatro personas, por favor" },
  ], "En el restaurante", "Una pareja y una mozo", [
    ["m", "Jan", "Guten Abend. Wir haben einen Tisch reserviert. Für sechs Personen.", "Buenas noches. Reservamos una mesa. Para seis personas."],
    ["f", "Frau Beck", "Auf welchen Namen?", "¿A nombre de quién?"],
    ["m", "Jan", "Jan Roth. Wir kommen um halb neun.", "Jan Roth. Llegamos a las ocho y media."],
    ["f", "Frau Beck", "Ja, ich sehe es. Bitte folgen Sie mir.", "Sí, lo veo. Síganme, por favor."],
  ], [
    ch("¿Para cuántas personas es la mesa?", ["Seis", "Dos", "Cuatro", "Diez"], "«sechs Personen»"),
    ch("¿A qué hora llegan?", ["A las ocho y media", "A las seis", "A las diez", "A mediodía"], "«halb neun»"),
    tf("La mozo no encuentra la reserva.", false, "«ich sehe es»"),
  ]),
  "umzug-a2": practice("mudanza", "Repasar la mudanza con situaciones nuevas.", [
    pcz("Wir ziehen nächste Woche ___.", "Nos mudamos la semana próxima.", ["um", "ab", "an", "zu"], "um", "«umziehen»."),
    pcz("Ich brauche viele ___.", "Necesito muchas cajas.", ["Kartons", "Äpfel", "Schuhe", "Tassen"], "Kartons", "Para embalar."),
    pcz("Der ___ kommt am Morgen.", "El camión de mudanzas llega por la mañana.", ["Möbelwagen", "Hund", "Garten", "Kuchen"], "Möbelwagen", "Transporte."),
    qz("¿Qué significa «tragen»?", ["cargar", "comer", "dormir", "romper"], "cargar", "Llevar con las manos."),
    { kind: "build", es: "Cambié mi dirección", answer: "Ich habe meine Adresse geändert", extra: ["Du", "hast", "Name"] },
    { kind: "write", es: "Decí que el departamento tiene que estar limpio.", references: ["Die Wohnung muss sauber sein", "Die Wohnung muss sauber sein."] },
    { kind: "dictation", de: "Wer hilft uns beim Tragen", es: "¿Quién nos ayuda a cargar?" },
    { kind: "speak", de: "Wir ziehen nächsten Monat um", es: "Nos mudamos el mes próximo" },
  ], "En la escalera", "Dos vecinos conversan", [
    ["m", "Herr Said", "Wir ziehen nächste Woche um. Ich brauche viele Kartons.", "Nos mudamos la semana próxima. Necesito muchas cajas."],
    ["f", "Frau Lenz", "Ich habe noch zehn. Der Möbelwagen kommt am Morgen?", "Todavía tengo diez. ¿El camión de mudanzas viene por la mañana?"],
    ["m", "Herr Said", "Ja. Wer hilft uns beim Tragen?", "Sí. ¿Quién nos ayuda a cargar?"],
    ["f", "Frau Lenz", "Mein Sohn kann kommen.", "Mi hijo puede venir."],
  ], [
    ch("¿Cuándo se mudan?", ["La semana próxima", "Hoy", "Ayer", "El año que viene"], "«nächste Woche»"),
    ch("¿Cuántas cajas tiene Frau Lenz?", ["Diez", "Una", "Cien", "Ninguna"], "«zehn»"),
    tf("El hijo de Frau Lenz puede ayudar.", true, "«Mein Sohn kann kommen»"),
  ]),
  "bestellung-a2": practice("pedido", "Repasar compras online con situaciones nuevas.", [
    pcz("Ich habe ___ bestellt.", "Compré por internet.", ["online", "kalt", "leise", "blau"], "online", "En la web."),
    pcz("Ich möchte die Bestellung ___.", "Quiero cancelar el pedido.", ["stornieren", "essen", "lesen", "tragen"], "stornieren", "Anular."),
    pcz("Die ___ ist beschädigt.", "La mercadería está dañada.", ["Ware", "Gabel", "Katze", "Tür"], "Ware", "Producto."),
    qz("¿Qué significa «zurückschicken»?", ["devolver", "recibir", "abrir", "pagar"], "devolver", "Enviar de vuelta."),
    { kind: "build", es: "La entrega todavía no llegó", answer: "Die Lieferung ist noch nicht angekommen", extra: ["Der", "sind", "schon"] },
    { kind: "write", es: "Preguntá dónde encontrás el número de pedido.", references: ["Wo finde ich die Bestellnummer", "Wo finde ich die Bestellnummer?"] },
    { kind: "dictation", de: "Ich schicke die Ware zurück", es: "Devuelvo la mercadería" },
    { kind: "speak", de: "Die Ware ist beschädigt", es: "La mercadería está dañada" },
  ], "En la sucursal", "Un cliente y una empleada", [
    ["m", "Herr Roth", "Ich habe online bestellt. Die Ware ist beschädigt.", "Compré por internet. La mercadería está dañada."],
    ["f", "Frau Dietz", "Das tut mir leid. Haben Sie die Bestellnummer?", "Lo siento. ¿Tiene el número de pedido?"],
    ["m", "Herr Roth", "Ja. Ich schicke die Ware zurück.", "Sí. Devuelvo la mercadería."],
    ["f", "Frau Dietz", "Gut. Das Geld bekommen Sie zurück.", "Bien. Le devolvemos el dinero."],
  ], [
    ch("¿Qué problema tiene la mercadería?", ["Está dañada", "Es muy cara", "Es del color equivocado", "Llegó tarde"], "«beschädigt»"),
    ch("¿Qué hará Herr Roth?", ["Devolverla", "Tirarla", "Venderla", "Regalarla"], "«zurück»"),
    tf("Le devolverán el dinero.", true, "«Geld bekommen Sie zurück»"),
  ]),
  "fitness-a2": practice("gimnasio", "Repasar el gimnasio con situaciones nuevas.", [
    pcz("Ich möchte mich im Fitnessstudio ___.", "Quiero anotarme en el gimnasio.", ["anmelden", "abwaschen", "abholen", "abreisen"], "anmelden", "Inscribirse."),
    pcz("Was kostet die ___?", "¿Cuánto cuesta la membresía?", ["Mitgliedschaft", "Gabel", "Jacke", "Tasche"], "Mitgliedschaft", "Cuota de socio."),
    pcz("Ich trainiere ___ pro Woche.", "Entreno dos veces por semana.", ["zweimal", "gestern", "leise", "blau"], "zweimal", "Frecuencia."),
    qz("¿Qué significa «Probetag»?", ["día de prueba", "día libre", "día festivo", "día de pago"], "día de prueba", "Día para probar."),
    { kind: "build", es: "Necesito una toalla", answer: "Ich brauche ein Handtuch", extra: ["Du", "braucht", "Tasche"] },
    { kind: "write", es: "Preguntá cuándo está abierto el gimnasio.", references: ["Wann ist das Studio geöffnet", "Wann ist das Studio geöffnet?"] },
    { kind: "dictation", de: "Gibt es einen Probetag", es: "¿Hay un día de prueba?" },
    { kind: "speak", de: "Ich trainiere zweimal pro Woche", es: "Entreno dos veces por semana" },
  ], "En el gimnasio", "Una clienta y un entrenador", [
    ["f", "Lea", "Ich möchte mich im Fitnessstudio anmelden. Gibt es einen Probetag?", "Quiero anotarme en el gimnasio. ¿Hay un día de prueba?"],
    ["m", "Herr Roth", "Ja, am Samstag. Die Mitgliedschaft kostet vierzig Euro.", "Sí, el sábado. La membresía cuesta cuarenta euros."],
    ["f", "Lea", "Ich trainiere zweimal pro Woche. Ich brauche ein Handtuch.", "Entreno dos veces por semana. Necesito una toalla."],
    ["m", "Herr Roth", "Das bekommen Sie hier.", "Eso lo consigue aquí."],
  ], [
    ch("¿Cuándo es el día de prueba?", ["El sábado", "Hoy", "El lunes", "Nunca"], "«am Samstag»"),
    ch("¿Cuánto cuesta la membresía?", ["Cuarenta euros", "Cuatro euros", "Cien euros", "Gratis"], "«vierzig Euro»"),
    tf("Lea entrena cinco veces por semana.", false, "«zweimal»"),
  ]),
};

const L: Record<string, Lesson> = {
  "tisch-a2": listening("una reserva larga por teléfono", "Seguir una reserva larga en un restaurante.", "Por teléfono", "Un cliente y una empleada", [
    ["f", "Frau Beck", "Restaurant Sonne, guten Tag!", "Restaurante Sonne, ¡buen día!"],
    ["m", "Herr Roth", "Guten Tag. Ich möchte einen Tisch reservieren.", "Buen día. Quisiera reservar una mesa."],
    ["f", "Frau Beck", "Gern. Für wann?", "Con gusto. ¿Para cuándo?"],
    ["m", "Herr Roth", "Für morgen Abend, bitte.", "Para mañana a la noche, por favor."],
    ["f", "Frau Beck", "Für wie viele Personen?", "¿Para cuántas personas?"],
    ["m", "Herr Roth", "Für vier Personen. Haben Sie noch einen Platz am Fenster?", "Para cuatro personas. ¿Tiene todavía un lugar junto a la ventana?"],
    ["f", "Frau Beck", "Moment bitte. Ja, das geht.", "Un momento. Sí, se puede."],
    ["m", "Herr Roth", "Wunderbar. Wir kommen um halb acht.", "Maravilloso. Llegamos a las siete y media."],
    ["f", "Frau Beck", "Auf welchen Namen?", "¿A nombre de quién?"],
    ["m", "Herr Roth", "Roth, R wie Rosa, O, T, H.", "Roth, R de Rosa, O, T, H."],
    ["f", "Frau Beck", "Danke, Herr Roth. Wir erwarten Sie.", "Gracias, señor Roth. Lo esperamos."],
    ["m", "Herr Roth", "Danke, bis morgen!", "Gracias, ¡hasta mañana!"],
  ], [
    ch("¿Para cuándo reserva?", ["Mañana a la noche", "Hoy", "El domingo", "El mes próximo"], "«morgen Abend»"),
    ch("¿Para cuántas personas?", ["Cuatro", "Dos", "Seis", "Diez"], "«vier Personen»"),
    ch("¿Qué lugar pide?", ["Junto a la ventana", "En la terraza", "En la barra", "En la cocina"], "«am Fenster»"),
    ch("¿A qué hora llegan?", ["A las siete y media", "A las ocho", "A las seis", "A mediodía"], "«halb acht»"),
    tf("Dice su apellido letra por letra.", true, "«R wie Rosa»"),
    tf("El restaurante no tiene lugar.", false, "«das geht»"),
  ]),
  "umzug-a2": listening("una charla larga sobre la mudanza", "Seguir una charla larga sobre una mudanza.", "En casa", "Dos amigos organizan", [
    ["m", "Tom", "Lea, wann ziehst du um?", "Lea, ¿cuándo te mudás?"],
    ["f", "Lea", "Nächsten Monat. Ich habe schon viel zu tun.", "El mes próximo. Ya tengo mucho por hacer."],
    ["m", "Tom", "Brauchst du Umzugskartons?", "¿Necesitás cajas de mudanza?"],
    ["f", "Lea", "Ja, mindestens dreißig.", "Sí, por lo menos treinta."],
    ["m", "Tom", "Ich habe zehn. Wer hilft dir beim Tragen?", "Yo tengo diez. ¿Quién te ayuda a cargar?"],
    ["f", "Lea", "Meine Brüder kommen. Das Sofa ist sehr schwer.", "Vienen mis hermanos. El sofá es muy pesado."],
    ["m", "Tom", "Wann kommt der Möbelwagen?", "¿Cuándo llega el camión de mudanzas?"],
    ["f", "Lea", "Um neun Uhr am Samstag.", "A las nueve del sábado."],
    ["m", "Tom", "Hast du deine Adresse schon geändert?", "¿Ya cambiaste tu dirección?"],
    ["f", "Lea", "Ja. Die Post kommt dann direkt in die neue Wohnung.", "Sí. La correspondencia llega directo al nuevo departamento."],
    ["m", "Tom", "Und die alte Wohnung?", "¿Y el departamento viejo?"],
    ["f", "Lea", "Sie muss sauber sein. Der Vermieter kontrolliert sie.", "Tiene que estar limpio. El propietario lo controla."],
  ], [
    ch("¿Cuándo se muda Lea?", ["El mes próximo", "Hoy", "Ayer", "El año que viene"], "«Nächsten Monat»"),
    ch("¿Cuántas cajas necesita?", ["Por lo menos treinta", "Tres", "Diez", "Ninguna"], "«mindestens dreißig»"),
    ch("¿Quiénes ayudan a cargar?", ["Sus hermanos", "Sus vecinos", "Nadie", "La policía"], "«Meine Brüder»"),
    ch("¿A qué hora llega el camión?", ["A las nueve", "A las seis", "A las doce", "A las tres"], "«um neun Uhr»"),
    tf("El departamento viejo tiene que estar limpio.", true, "«sauber sein»"),
    tf("Lea no cambió su dirección.", false, "«Ja»"),
  ]),
  "bestellung-a2": listening("una llamada larga de reclamo", "Seguir una llamada larga sobre un pedido online.", "Por teléfono", "Una clienta y un empleado", [
    ["m", "Herr Neumann", "Kundenservice, guten Tag!", "Atención al cliente, ¡buen día!"],
    ["f", "Frau Aydin", "Guten Tag. Ich habe online bestellt.", "Buen día. Compré por internet."],
    ["m", "Herr Neumann", "Wie kann ich helfen?", "¿Cómo puedo ayudar?"],
    ["f", "Frau Aydin", "Die Lieferung ist noch nicht angekommen.", "La entrega todavía no llegó."],
    ["m", "Herr Neumann", "Haben Sie die Bestellnummer?", "¿Tiene el número de pedido?"],
    ["f", "Frau Aydin", "Ja, sie steht in der E-Mail. Eins, zwei, drei, vier.", "Sí, está en el correo. Uno, dos, tres, cuatro."],
    ["m", "Herr Neumann", "Danke. Ich sehe es. Seit wann warten Sie?", "Gracias. Lo veo. ¿Desde cuándo espera?"],
    ["f", "Frau Aydin", "Seit einer Woche.", "Desde hace una semana."],
    ["m", "Herr Neumann", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
    ["f", "Frau Aydin", "Ich möchte die Bestellung stornieren.", "Quiero cancelar el pedido."],
    ["m", "Herr Neumann", "Kein Problem. Das Geld bekommen Sie in fünf Tagen zurück.", "No hay problema. Le devolvemos el dinero en cinco días."],
    ["f", "Frau Aydin", "Danke. Auf Wiederhören!", "Gracias. ¡Hasta luego!"],
  ], [
    ch("¿Qué problema tiene Frau Aydin?", ["La entrega no llegó", "El producto es feo", "El precio subió", "No tiene dinero"], "«noch nicht angekommen»"),
    ch("¿Desde cuándo espera?", ["Desde hace una semana", "Desde ayer", "Desde hace un año", "Desde hoy"], "«seit einer Woche»"),
    ch("¿Qué decide?", ["Cancelar el pedido", "Esperar", "Cambiar la dirección", "Comprar más"], "«stornieren»"),
    ch("¿Cuándo le devuelven el dinero?", ["En cinco días", "Hoy", "En un año", "Nunca"], "«in fünf Tagen»"),
    tf("El número de pedido está en el correo.", true, "«steht in der E-Mail»"),
    tf("El empleado se niega a ayudar.", false, "«Kein Problem»"),
  ]),
  "fitness-a2": listening("una consulta larga en el gimnasio", "Seguir una consulta larga en un gimnasio.", "En la recepción", "Un interesado y una empleada", [
    ["f", "Frau Dietz", "Willkommen im Fitnessstudio! Kann ich helfen?", "¡Bienvenido al gimnasio! ¿Puedo ayudar?"],
    ["m", "Tom", "Ja, ich möchte mich anmelden.", "Sí, quiero anotarme."],
    ["f", "Frau Dietz", "Sehr gern. Haben Sie schon trainiert?", "Con gusto. ¿Ya entrenó antes?"],
    ["m", "Tom", "Ja, ich trainiere dreimal pro Woche.", "Sí, entreno tres veces por semana."],
    ["f", "Frau Dietz", "Dann passt unser Programm gut.", "Entonces nuestro programa viene bien."],
    ["m", "Tom", "Was kostet die Mitgliedschaft?", "¿Cuánto cuesta la membresía?"],
    ["f", "Frau Dietz", "Vierzig Euro im Monat.", "Cuarenta euros por mes."],
    ["m", "Tom", "Gibt es einen Probetag?", "¿Hay un día de prueba?"],
    ["f", "Frau Dietz", "Ja, am Samstag. Er ist kostenlos.", "Sí, el sábado. Es gratis."],
    ["m", "Tom", "Wann ist das Studio geöffnet?", "¿Cuándo está abierto el gimnasio?"],
    ["f", "Frau Dietz", "Jeden Tag von sechs bis dreiundzwanzig Uhr.", "Todos los días de seis a veintitrés."],
    ["m", "Tom", "Super. Ich brauche noch ein Handtuch.", "Genial. Todavía necesito una toalla."],
  ], [
    ch("¿Cuánto cuesta la membresía?", ["Cuarenta euros por mes", "Cuatro euros", "Cien euros", "Es gratis"], "«Vierzig Euro»"),
    ch("¿Cuándo es el día de prueba?", ["El sábado", "Hoy", "El lunes", "Nunca"], "«am Samstag»"),
    ch("¿Cuántas veces por semana entrena Tom?", ["Tres", "Una", "Siete", "Ninguna"], "«dreimal»"),
    ch("¿Qué necesita todavía?", ["Una toalla", "Un casco", "Un auto", "Un libro"], "«Handtuch»"),
    tf("El día de prueba es gratis.", true, "«kostenlos»"),
    tf("El gimnasio cierra a las seis de la tarde.", false, "«dreiundzwanzig Uhr»"),
  ]),
};

const T: Record<string, Lesson> = {
  "tisch-a2": thema("palabras del restaurante", "🍽️", "Sumar palabras de restaurante.", ["Estas palabras aparecen en una reserva."], ["Restaurante."], [
    w("das Tagesgericht", "el plato del día", "🍲", "Das Tagesgericht ist heute Fisch.", "El plato del día hoy es pescado."),
    w("der Stammgast", "el cliente habitual", "🙂", "Der Stammgast sitzt am Fenster.", "El cliente habitual se sienta junto a la ventana."),
    w("die Tischnummer", "el número de mesa", "🔢", "Die Tischnummer steht auf der Karte.", "El número de mesa figura en la tarjeta."),
  ], [
    cz("Das ___ ist heute Fisch.", "El plato del día hoy es pescado.", ["Tagesgericht", "Stammgast", "Tischnummer", "Gabel"], "Tagesgericht", "Menú del día."),
    cz("Der ___ sitzt am Fenster.", "El cliente habitual se sienta junto a la ventana.", ["Stammgast", "Tagesgericht", "Tischnummer", "Suppe"], "Stammgast", "Viene siempre."),
    { kind: "build", es: "El número de mesa figura en la tarjeta", answer: "Die Tischnummer steht auf der Karte", extra: ["Der", "stehen", "Tür"] },
    { kind: "write", es: "Decí que el plato del día es pescado.", references: ["Das Tagesgericht ist Fisch", "Das Tagesgericht ist heute Fisch"] },
    { kind: "dictation", de: "Der Stammgast sitzt am Fenster", es: "El cliente habitual se sienta junto a la ventana" },
  ], "En el restaurante", "Dos mozos comentan", [
    ["f", "Frau Beck", "Das Tagesgericht ist heute Fisch.", "El plato del día hoy es pescado."],
    ["m", "Herr Neumann", "Der Stammgast sitzt am Fenster. Die Tischnummer steht auf der Karte.", "El cliente habitual se sienta junto a la ventana. El número de mesa figura en la tarjeta."],
    ["f", "Frau Beck", "Gut, dann bringe ich das Essen.", "Bien, entonces llevo la comida."],
  ], [
    ch("¿Cuál es el plato del día?", ["Pescado", "Carne", "Sopa", "Pasta"], "«Fisch»"),
    ch("¿Dónde se sienta el cliente habitual?", ["Junto a la ventana", "En la barra", "Afuera", "En la cocina"], "«am Fenster»"),
    tf("La mozo se va sin llevar la comida.", false, "«bringe ich das Essen»"),
  ]),
  "umzug-a2": thema("palabras de mudanza", "🧰", "Sumar palabras de mudanza.", ["Estas palabras aparecen al mudarse."], ["Mudanza."], [
    w("der Umzugstermin", "la fecha de la mudanza", "📮", "Der Umzugstermin ist am dreißigsten Juni.", "La fecha de la mudanza es el treinta de junio."),
    w("die Umzugshilfe", "la ayuda de mudanza", "🤝", "Die Umzugshilfe kommt am Samstag.", "La ayuda de mudanza llega el sábado."),
    w("das Klebeband", "la cinta adhesiva", "🧷", "Das Klebeband liegt in der Küche.", "La cinta adhesiva está en la cocina."),
  ], [
    cz("Der ___ ist am dreißigsten Juni.", "La fecha de la mudanza es el treinta de junio.", ["Umzugstermin", "Umzugshilfe", "Klebeband", "Gabel"], "Umzugstermin", "Cuándo es."),
    cz("Das ___ liegt in der Küche.", "La cinta adhesiva está en la cocina.", ["Klebeband", "Umzugstermin", "Umzugshilfe", "Suppe"], "Klebeband", "Para cerrar cajas."),
    { kind: "build", es: "La ayuda de mudanza llega el sábado", answer: "Die Umzugshilfe kommt am Samstag", extra: ["Der", "kommen", "Montag"] },
    { kind: "write", es: "Decí que la cinta adhesiva está en la cocina.", references: ["Das Klebeband liegt in der Küche", "Das Klebeband liegt in der Küche."] },
    { kind: "dictation", de: "Der Umzugstermin ist am dreißigsten Juni", es: "La fecha de la mudanza es el treinta de junio" },
  ], "En casa", "Dos amigos empacan", [
    ["f", "Lea", "Das Klebeband liegt in der Küche.", "La cinta adhesiva está en la cocina."],
    ["m", "Tom", "Die Umzugshilfe kommt am Samstag. Der Umzugstermin ist am dreißigsten Juni.", "La ayuda de mudanza llega el sábado. La fecha de la mudanza es el treinta de junio."],
    ["f", "Lea", "Gut, dann sind wir bereit.", "Bien, entonces estamos listos."],
  ], [
    ch("¿Dónde está la cinta adhesiva?", ["En la cocina", "En el baño", "En el auto", "En el garaje"], "«in der Küche»"),
    ch("¿Cuándo llega la ayuda?", ["El sábado", "Hoy", "El lunes", "Nunca"], "«am Samstag»"),
    tf("Están listos.", true, "«bereit»"),
  ]),
  "bestellung-a2": thema("palabras de compras online", "📬", "Sumar palabras de compras por internet.", ["Estas palabras aparecen en pedidos online."], ["Online."], [
    w("die Bestellbestätigung", "la confirmación del pedido", "✅", "Die Bestellbestätigung kommt per E-Mail.", "La confirmación del pedido llega por correo."),
    w("die Versandkosten", "los gastos de envío", "💶", "Die Versandkosten betragen vier Euro.", "Los gastos de envío son cuatro euros."),
    w("die Rückgabefrist", "el plazo de devolución", "⏳", "Die Rückgabefrist beträgt vierzehn Tage.", "El plazo de devolución es de catorce días."),
  ], [
    cz("Die ___ kommt per E-Mail.", "La confirmación del pedido llega por correo.", ["Bestellbestätigung", "Versandkosten", "Rückgabefrist", "Gabel"], "Bestellbestätigung", "Comprobante."),
    cz("Die ___ beträgt vierzehn Tage.", "El plazo de devolución es de catorce días.", ["Rückgabefrist", "Bestellbestätigung", "Versandkosten", "Suppe"], "Rückgabefrist", "Tiempo para devolver."),
    { kind: "build", es: "Los gastos de envío son cuatro euros", answer: "Die Versandkosten betragen vier Euro", extra: ["Der", "beträgt", "zehn"] },
    { kind: "write", es: "Decí que el plazo de devolución es de catorce días.", references: ["Die Rückgabefrist beträgt vierzehn Tage", "Die Rückgabefrist beträgt vierzehn Tage."] },
    { kind: "dictation", de: "Die Bestellbestätigung kommt per E-Mail", es: "La confirmación del pedido llega por correo" },
  ], "Por teléfono", "Dos colegas hablan", [
    ["f", "Lea", "Die Bestellbestätigung kommt per E-Mail.", "La confirmación del pedido llega por correo."],
    ["m", "Tom", "Die Versandkosten betragen vier Euro. Die Rückgabefrist beträgt vierzehn Tage.", "Los gastos de envío son cuatro euros. El plazo de devolución es de catorce días."],
    ["f", "Lea", "Das ist fair.", "Es justo."],
  ], [
    ch("¿Cuánto son los gastos de envío?", ["Cuatro euros", "Un euro", "Cien euros", "Gratis"], "«vier Euro»"),
    ch("¿Cuántos días dura el plazo de devolución?", ["Catorce", "Dos", "Cien", "Uno"], "«vierzehn Tage»"),
    tf("Lea cree que es justo.", true, "«fair»"),
  ]),
  "fitness-a2": thema("palabras de deporte", "🏆", "Sumar palabras del gimnasio.", ["Estas palabras aparecen en un gimnasio."], ["Gimnasio."], [
    w("die Sporttasche", "el bolso deportivo", "👜", "Die Sporttasche steht im Flur.", "El bolso deportivo está en el pasillo."),
    w("das Probetraining", "el entrenamiento de prueba", "🧪", "Das Probetraining ist kostenlos.", "El entrenamiento de prueba es gratis."),
    w("die Kursgebühr", "la tarifa del curso", "💶", "Die Kursgebühr wird monatlich bezahlt.", "La tarifa del curso se paga por mes."),
  ], [
    cz("Die ___ steht im Flur.", "El bolso deportivo está en el pasillo.", ["Sporttasche", "Probetraining", "Kursgebühr", "Gabel"], "Sporttasche", "Para llevar ropa."),
    cz("Das ___ ist kostenlos.", "El entrenamiento de prueba es gratis.", ["Probetraining", "Sporttasche", "Kursgebühr", "Suppe"], "Probetraining", "Para probar."),
    { kind: "build", es: "La tarifa del curso se paga por mes", answer: "Die Kursgebühr wird monatlich bezahlt", extra: ["Der", "werden", "jährlich"] },
    { kind: "write", es: "Decí que el entrenamiento de prueba es gratis.", references: ["Das Probetraining ist kostenlos", "Das Probetraining ist kostenlos."] },
    { kind: "dictation", de: "Die Sporttasche steht im Flur", es: "El bolso deportivo está en el pasillo" },
  ], "En el gimnasio", "Dos amigos conversan", [
    ["m", "Tom", "Die Sporttasche steht im Flur.", "El bolso deportivo está en el pasillo."],
    ["f", "Lea", "Das Probetraining ist kostenlos. Die Kursgebühr wird monatlich bezahlt.", "El entrenamiento de prueba es gratis. La tarifa del curso se paga por mes."],
    ["m", "Tom", "Dann probiere ich es aus.", "Entonces lo pruebo."],
  ], [
    ch("¿Dónde está el bolso?", ["En el pasillo", "En el auto", "En el baño", "En la cocina"], "«im Flur»"),
    ch("¿Cuándo se paga la tarifa?", ["Por mes", "Por año", "Nunca", "Hoy"], "«monatlich»"),
    tf("Tom prueba el gimnasio.", true, "«probiere ich es aus»"),
  ]),
};

const F = {
  "tisch-a2": { prompt: "Escribí una llamada para reservar una mesa: cuándo, para cuántas personas, qué lugar y a nombre de quién.", focus: ["Ich möchte einen Tisch reservieren / Für vier Personen, bitte", "Haben Sie noch einen Platz am Fenster?", "Auf welchen Namen? / Wir kommen um halb acht"], minSentences: 4 },
  "umzug-a2": { prompt: "Escribí sobre tu mudanza: cuándo, qué necesitás, quién ayuda y qué trámite hacés (dirección).", focus: ["Wir ziehen nächsten Monat um / Ich brauche Umzugskartons", "Wer hilft uns beim Tragen? / Der Möbelwagen kommt um …", "Ich habe meine Adresse geändert"], minSentences: 4 },
  "bestellung-a2": { prompt: "Escribí un mensaje de reclamo por una compra online: qué pasó con la entrega o con el producto y qué querés hacer.", focus: ["Ich habe online bestellt / Die Lieferung ist noch nicht angekommen", "Die Ware ist beschädigt", "Ich möchte die Bestellung stornieren / Ich schicke die Ware zurück"], minSentences: 4 },
  "fitness-a2": { prompt: "Escribí tu consulta a un gimnasio: querés anotarte, preguntás el costo, el día de prueba y el horario, y contás cuánto entrenás.", focus: ["Ich möchte mich im Fitnessstudio anmelden / Was kostet die Mitgliedschaft?", "Gibt es einen Probetag? / Wann ist das Studio geöffnet?", "Ich trainiere … pro Woche"], minSentences: 4 },
};

export const PACK_LEBEN_30: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
