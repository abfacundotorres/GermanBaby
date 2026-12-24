// A2: dentista, mercado de pulgas, objetos perdidos, aeropuerto.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("zahnarzt-a2", "En el dentista", "🦷", "A2", "Explicar un dolor de muelas y entender al dentista.", [
    lesson("a2-za-schmerzen", "Me duele una muela", "Decir qué te duele y entender las indicaciones.", "😬", [
      v("Ich habe starke Zahnschmerzen.", "Tengo un fuerte dolor de muelas.", "😣", "Ich habe starke Zahnschmerzen. Ich kann nicht schlafen.", "Tengo un fuerte dolor de muelas. No puedo dormir."),
      v("Seit wann tut der Zahn weh?", "¿Desde cuándo le duele la muela?", "📆", "Seit wann tut der Zahn weh? Seit gestern?", "¿Desde cuándo le duele la muela? ¿Desde ayer?"),
      v("Machen Sie bitte den Mund auf.", "Abra la boca, por favor.", "😮", "Machen Sie bitte den Mund auf. Ich sehe mir den Zahn an.", "Abra la boca, por favor. Voy a mirar la muela."),
      v("Sie haben ein Loch im Zahn.", "Tiene una caries.", "🕳️", "Sie haben ein Loch im Zahn. Es ist zum Glück klein.", "Tiene una caries. Por suerte es chica.", "Literalmente: «tiene un agujero en el diente»."),
      v("Bekomme ich eine Spritze?", "¿Me van a poner una inyección?", "💉", "Bekomme ich eine Spritze? Ich habe ein bisschen Angst.", "¿Me van a poner una inyección? Tengo un poco de miedo."),
      v("Sie dürfen zwei Stunden nichts essen.", "No puede comer nada durante dos horas.", "🚫", "Sie dürfen zwei Stunden nichts essen. Wasser ist kein Problem.", "No puede comer nada durante dos horas. El agua no es problema."),
    ], [
      cz("Ich habe starke ___.", "Tengo un fuerte dolor de muelas.", ["Zahnschmerzen", "Kopfschmerzen", "Bauchschmerzen", "Halsschmerzen"], "Zahnschmerzen", "«der Zahn» + «die Schmerzen»."),
      cz("Seit wann ___ der Zahn weh?", "¿Desde cuándo le duele la muela?", ["tut", "tun", "macht", "hat"], "tut", "«wehtun» se separa: «der Zahn tut weh»."),
      cz("Machen Sie bitte den Mund ___.", "Abra la boca, por favor.", ["auf", "zu", "an", "aus"], "auf", "«aufmachen» = abrir; «zumachen» = cerrar."),
      cz("Sie ___ zwei Stunden nichts essen.", "No puede comer nada durante dos horas.", ["dürfen", "darf", "müssen", "möchten"], "dürfen", "Permiso o prohibición: «dürfen»."),
      { kind: "build", es: "Tiene una caries", answer: "Sie haben ein Loch im Zahn", extra: ["hat", "eine", "Mund"] },
      { kind: "write", es: "Decí que tenés un fuerte dolor de muelas.", references: ["Ich habe starke Zahnschmerzen", "Ich habe sehr starke Zahnschmerzen"] },
      { kind: "dictation", de: "Machen Sie bitte den Mund auf", es: "Abra la boca, por favor" },
      { kind: "speak", de: "Bekomme ich eine Spritze", es: "¿Me van a poner una inyección?" },
    ], "En el consultorio", "Una dentista y un paciente", [
      ["m", "Herr Said", "Guten Tag. Ich habe starke Zahnschmerzen.", "Buen día. Tengo un fuerte dolor de muelas."],
      ["f", "Frau Beck", "Seit wann tut der Zahn weh? Machen Sie bitte den Mund auf.", "¿Desde cuándo le duele la muela? Abra la boca, por favor."],
      ["m", "Herr Said", "Seit drei Tagen. Bekomme ich eine Spritze?", "Desde hace tres días. ¿Me van a poner una inyección?"],
      ["f", "Frau Beck", "Ja. Sie haben ein Loch im Zahn. Danach dürfen Sie zwei Stunden nichts essen.", "Sí. Tiene una caries. Después no puede comer nada durante dos horas."],
    ], [
      ch("¿Desde cuándo le duele?", ["Desde hace tres días", "Desde ayer", "Desde hace un mes", "Desde esta mañana"], "«Seit drei Tagen»"),
      ch("¿Qué encuentra la dentista?", ["Una caries", "Nada", "Un diente roto", "Una infección en el oído"], "«ein Loch im Zahn»"),
      tf("Herr Said puede comer enseguida.", false, "«zwei Stunden nichts essen»"),
    ], ["En alemán la caries se dice de forma muy directa: «ein Loch im Zahn». «Zahn» sirve para diente y para muela."], []),
  ], "Sos un/a dentista alemán/a. Tratás de usted. Preguntás al usuario qué le duele, desde cuándo, y le explicás con frases simples qué vas a hacer.", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿Qué puedo hacer por usted?"),

  unit("flohmarkt-a2", "En el mercado de pulgas", "🏺", "A2", "Preguntar precios y regatear con amabilidad.", [
    lesson("a2-fl-handeln", "Regatear un precio", "Pedir un precio mejor y cerrar la compra.", "🤝", [
      v("Wie viel möchten Sie dafür?", "¿Cuánto quiere por esto?", "💶", "Wie viel möchten Sie dafür? Ich sehe keinen Preis.", "¿Cuánto quiere por esto? No veo ningún precio."),
      v("Das ist mir zu teuer.", "Es demasiado caro para mí.", "😕", "Das ist mir zu teuer. Haben Sie etwas Billigeres?", "Es demasiado caro para mí. ¿Tiene algo más barato?"),
      v("Können Sie mir einen besseren Preis machen?", "¿Puede hacerme un mejor precio?", "🙏", "Können Sie mir einen besseren Preis machen? Ich kaufe zwei.", "¿Puede hacerme un mejor precio? Compro dos."),
      v("Die Vase ist alt, aber sehr schön.", "El florero es viejo, pero muy lindo.", "🏺", "Die Vase ist alt, aber sehr schön. Sie ist von meiner Oma.", "El florero es viejo, pero muy lindo. Es de mi abuela."),
      v("Ich gebe Ihnen zehn Euro dafür.", "Le doy diez euros por esto.", "💵", "Ich gebe Ihnen zehn Euro dafür. Mehr habe ich nicht dabei.", "Le doy diez euros por esto. No traje más."),
      v("Einverstanden, ich nehme sie.", "De acuerdo, me lo llevo.", "🤝", "Einverstanden, ich nehme sie. Hier ist das Geld.", "De acuerdo, me lo llevo. Acá está la plata.", "«sie» porque «die Vase» es femenino; con «der Tisch» sería «ich nehme ihn»."),
    ], [
      cz("Wie viel möchten Sie ___?", "¿Cuánto quiere por esto?", ["dafür", "davon", "damit", "dabei"], "dafür", "«für das» se convierte en «dafür»."),
      cz("Das ist ___ zu teuer.", "Es demasiado caro para mí.", ["mir", "mich", "ich", "mein"], "mir", "«para mí» acá va en dativo: «mir»."),
      cz("Können Sie mir einen ___ Preis machen?", "¿Puede hacerme un mejor precio?", ["besseren", "guten", "besser", "beste"], "besseren", "Comparativo con terminación de acusativo masculino."),
      cz("Ich gebe ___ zehn Euro dafür.", "Le doy diez euros por esto.", ["Ihnen", "Sie", "Ihr", "Ihren"], "Ihnen", "«geben» + persona en dativo."),
      { kind: "build", es: "El florero es viejo, pero muy lindo", answer: "Die Vase ist alt, aber sehr schön", extra: ["Der", "sind", "neu"] },
      { kind: "write", es: "Preguntale al vendedor si puede hacerte un mejor precio.", references: ["Können Sie mir einen besseren Preis machen", "Können Sie einen besseren Preis machen"] },
      { kind: "dictation", de: "Ich gebe Ihnen zehn Euro dafür", es: "Le doy diez euros por esto" },
      { kind: "speak", de: "Das ist mir zu teuer", es: "Es demasiado caro para mí" },
    ], "En un puesto", "Una clienta y un vendedor", [
      ["f", "Lea", "Guten Morgen! Die Vase ist schön. Wie viel möchten Sie dafür?", "¡Buen día! El florero es lindo. ¿Cuánto quiere por esto?"],
      ["m", "Herr Roth", "Zwanzig Euro. Die Vase ist alt, aber sehr schön.", "Veinte euros. El florero es viejo, pero muy lindo."],
      ["f", "Lea", "Das ist mir zu teuer. Ich gebe Ihnen zehn Euro dafür.", "Es demasiado caro para mí. Le doy diez euros por esto."],
      ["m", "Herr Roth", "Sagen wir fünfzehn?", "¿Digamos quince?"],
      ["f", "Lea", "Einverstanden, ich nehme sie.", "De acuerdo, me lo llevo."],
    ], [
      ch("¿Cuánto pide primero el vendedor?", ["Veinte euros", "Diez euros", "Quince euros", "Cincuenta euros"], "«Zwanzig Euro»"),
      ch("¿Cuánto paga Lea al final?", ["Quince euros", "Veinte euros", "Diez euros", "Nada"], "«Sagen wir fünfzehn?»"),
      tf("Lea se va sin comprar nada.", false, "«ich nehme sie»"),
    ], ["En el mercado de pulgas se regatea; en un negocio común de Alemania, casi nunca."], []),
  ], "Sos un/a vendedor/a en un mercado de pulgas en Alemania. Tratás de usted. Ofrecés cosas usadas, decís un precio y regateás con el usuario de buen humor.", "Guten Morgen! Gefällt Ihnen etwas?", "¡Buen día! ¿Le gusta algo?"),

  unit("fundbuero-a2", "Objetos perdidos", "🎒", "A2", "Denunciar algo perdido y describirlo.", [
    lesson("a2-fu-rucksack", "Perdí la mochila", "Decir qué perdiste, dónde y cómo es.", "🔎", [
      v("Ich habe meinen Rucksack verloren.", "Perdí mi mochila.", "🎒", "Ich habe meinen Rucksack verloren. Können Sie mir helfen?", "Perdí mi mochila. ¿Puede ayudarme?"),
      v("Wo haben Sie ihn zuletzt gesehen?", "¿Dónde la vio por última vez?", "👀", "Wo haben Sie ihn zuletzt gesehen? Am Bahnhof?", "¿Dónde la vio por última vez? ¿En la estación?", "«ihn» porque «der Rucksack» es masculino."),
      v("Ich habe ihn im Bus vergessen.", "Me la olvidé en el colectivo.", "🚌", "Ich habe ihn im Bus vergessen. Das war heute Morgen.", "Me la olvidé en el colectivo. Fue esta mañana."),
      v("Er ist schwarz und ziemlich groß.", "Es negra y bastante grande.", "⚫", "Er ist schwarz und ziemlich groß. Er ist fast neu.", "Es negra y bastante grande. Está casi nueva."),
      v("Was war in dem Rucksack?", "¿Qué había en la mochila?", "❓", "Was war in dem Rucksack? War Geld darin?", "¿Qué había en la mochila? ¿Había plata adentro?"),
      v("Hat jemand eine Brille abgegeben?", "¿Alguien entregó unos anteojos?", "👓", "Hat jemand eine Brille abgegeben? Ich habe meine verloren.", "¿Alguien entregó unos anteojos? Perdí los míos."),
    ], [
      cz("Ich habe meinen Rucksack ___.", "Perdí mi mochila.", ["verloren", "verlieren", "verliert", "gefunden"], "verloren", "Participio de «verlieren»."),
      cz("Wo haben Sie ihn zuletzt ___?", "¿Dónde la vio por última vez?", ["gesehen", "sehen", "gekauft", "gehört"], "gesehen", "Participio de «sehen», al final."),
      cz("Er ist schwarz und ___ groß.", "Es negra y bastante grande.", ["ziemlich", "sehr", "nicht", "zu"], "ziemlich", "«ziemlich» = bastante."),
      cz("Hat jemand eine Brille ___?", "¿Alguien entregó unos anteojos?", ["abgegeben", "angezogen", "angerufen", "ausgegeben"], "abgegeben", "«abgeben» = entregar."),
      { kind: "build", es: "Me la olvidé en el colectivo", answer: "Ich habe ihn im Bus vergessen", extra: ["bin", "sie", "vergesse"] },
      { kind: "write", es: "Decí que perdiste tu mochila.", references: ["Ich habe meinen Rucksack verloren", "Ich habe leider meinen Rucksack verloren"] },
      { kind: "dictation", de: "Was war in dem Rucksack", es: "¿Qué había en la mochila?" },
      { kind: "speak", de: "Wo haben Sie ihn zuletzt gesehen", es: "¿Dónde la vio por última vez?" },
    ], "En la oficina de objetos perdidos", "Un joven y una empleada", [
      ["m", "Tom", "Guten Tag. Ich habe meinen Rucksack verloren.", "Buen día. Perdí mi mochila."],
      ["f", "Frau Lenz", "Wo haben Sie ihn zuletzt gesehen?", "¿Dónde la vio por última vez?"],
      ["m", "Tom", "Ich habe ihn im Bus vergessen. Er ist schwarz und ziemlich groß.", "Me la olvidé en el colectivo. Es negra y bastante grande."],
      ["f", "Frau Lenz", "Was war in dem Rucksack?", "¿Qué había en la mochila?"],
      ["m", "Tom", "Ein Buch und meine Brille.", "Un libro y mis anteojos."],
    ], [
      ch("¿Dónde se olvidó Tom la mochila?", ["En el colectivo", "En la escuela", "En el tren", "En un café"], "«im Bus vergessen»"),
      ch("¿Cómo es la mochila?", ["Negra y bastante grande", "Roja y chica", "Azul y nueva", "Verde y vieja"], "«schwarz und ziemlich groß»"),
      tf("En la mochila había unos anteojos.", true, "«Ein Buch und meine Brille»"),
    ], ["Casi todas las ciudades alemanas tienen una oficina de objetos perdidos, y las empresas de transporte suelen tener la suya."], []),
  ], "Sos un/a empleado/a de una oficina de objetos perdidos en Alemania. Tratás de usted. Le preguntás al usuario qué perdió, dónde, cuándo y cómo es.", "Guten Tag! Was haben Sie verloren?", "¡Buen día! ¿Qué perdió?"),

  unit("flughafen-a2", "En el aeropuerto", "✈️", "A2", "Despachar equipaje y resolver el check-in.", [
    lesson("a2-fg-koffer", "En el mostrador", "Despachar una valija, pedir asiento y entender el horario.", "🧳", [
      v("Wo kann ich mein Gepäck aufgeben?", "¿Dónde puedo despachar mi equipaje?", "🧳", "Wo kann ich mein Gepäck aufgeben? Ich fliege nach Madrid.", "¿Dónde puedo despachar mi equipaje? Vuelo a Madrid."),
      v("Haben Sie nur Handgepäck?", "¿Lleva solo equipaje de mano?", "👜", "Haben Sie nur Handgepäck? Dann geht es schnell.", "¿Lleva solo equipaje de mano? Entonces es rápido."),
      v("Ihr Koffer ist leider zu schwer.", "Lamentablemente su valija es demasiado pesada.", "⚖️", "Ihr Koffer ist leider zu schwer. Sie müssen mehr bezahlen.", "Lamentablemente su valija es demasiado pesada. Tiene que pagar más."),
      v("Ich möchte gern am Fenster sitzen.", "Me gustaría sentarme junto a la ventanilla.", "🪟", "Ich möchte gern am Fenster sitzen. Ist noch etwas frei?", "Me gustaría sentarme junto a la ventanilla. ¿Queda algo libre?"),
      v("Der Flug hat eine Stunde Verspätung.", "El vuelo tiene una hora de demora.", "🕐", "Der Flug hat eine Stunde Verspätung. Wir trinken noch einen Kaffee.", "El vuelo tiene una hora de demora. Tomamos otro café."),
      v("Wir steigen um halb neun ein.", "Embarcamos a las ocho y media.", "🛫", "Wir steigen um halb neun ein. Bitte seien Sie pünktlich.", "Embarcamos a las ocho y media. Por favor, sea puntual.", "Ojo: «halb neun» es ocho y media, no nueve y media."),
    ], [
      cz("Wo kann ich mein Gepäck ___?", "¿Dónde puedo despachar mi equipaje?", ["aufgeben", "abholen", "kaufen", "vergessen"], "aufgeben", "Despachar una valija."),
      cz("Ihr Koffer ist leider zu ___.", "Lamentablemente su valija es demasiado pesada.", ["schwer", "leicht", "groß", "alt"], "schwer", "Lo contrario de «leicht»."),
      cz("Ich möchte gern ___ Fenster sitzen.", "Me gustaría sentarme junto a la ventanilla.", ["am", "im", "zum", "ins"], "am", "«an dem» = «am»: al lado de."),
      cz("Der Flug hat eine Stunde ___.", "El vuelo tiene una hora de demora.", ["Verspätung", "Pause", "Zeit", "Arbeit"], "Verspätung", "Demora."),
      { kind: "build", es: "Embarcamos a las ocho y media", answer: "Wir steigen um halb neun ein", extra: ["aus", "acht", "steigt"] },
      { kind: "write", es: "Preguntá dónde podés despachar tu equipaje.", references: ["Wo kann ich mein Gepäck aufgeben", "Wo kann ich meinen Koffer aufgeben"] },
      { kind: "dictation", de: "Der Flug hat eine Stunde Verspätung", es: "El vuelo tiene una hora de demora" },
      { kind: "speak", de: "Ich möchte gern am Fenster sitzen", es: "Me gustaría sentarme junto a la ventanilla" },
    ], "En el mostrador", "Una empleada y un pasajero", [
      ["m", "Herr Neumann", "Guten Morgen. Wo kann ich mein Gepäck aufgeben?", "Buen día. ¿Dónde puedo despachar mi equipaje?"],
      ["f", "Frau Aydin", "Hier bei mir. Oh, Ihr Koffer ist leider zu schwer.", "Acá conmigo. Uy, lamentablemente su valija es demasiado pesada."],
      ["m", "Herr Neumann", "Dann nehme ich das Buch heraus. Ich möchte gern am Fenster sitzen.", "Entonces saco el libro. Me gustaría sentarme junto a la ventanilla."],
      ["f", "Frau Aydin", "Gern. Wir steigen um halb neun ein.", "Con gusto. Embarcamos a las ocho y media."],
    ], [
      ch("¿Qué problema tiene la valija?", ["Es demasiado pesada", "Está rota", "Se perdió", "Es demasiado chica"], "«zu schwer»"),
      ch("¿A qué hora embarcan?", ["A las 8:30", "A las 9:30", "A las 9:00", "A las 8:00"], "«um halb neun»"),
      tf("Herr Neumann quiere ir en la ventanilla.", true, "«am Fenster sitzen»"),
    ], ["«einsteigen» (subir) y «aussteigen» (bajar) se separan: «Wir steigen … ein»."], []),
  ], "Sos un/a empleado/a de una aerolínea en un aeropuerto alemán. Tratás de usted. Hacés el check-in del usuario: destino, equipaje, asiento y horario.", "Guten Morgen! Wohin fliegen Sie heute?", "¡Buen día! ¿Adónde vuela hoy?"),
];

const R: Record<string, Lesson> = {
  "zahnarzt-a2": reading("Beim Zahnarzt", "Leer sobre una visita al dentista.", [], [], "Ein Loch im Zahn",
    ["Herr Said hat seit drei Tagen starke Zahnschmerzen. In der Nacht kann er nicht schlafen. Am Montag ruft er in der Praxis an und bekommt einen Termin um elf.", "Die Zahnärztin sieht sich den Zahn an und findet ein kleines Loch. Herr Said hat ein bisschen Angst und bekommt eine Spritze. Danach tut nichts mehr weh. Er darf zwei Stunden nichts essen, aber er ist sehr froh."],
    ["El señor Said tiene desde hace tres días un fuerte dolor de muelas. A la noche no puede dormir. El lunes llama al consultorio y consigue un turno a las once.", "La dentista mira la muela y encuentra una caries chica. El señor Said tiene un poco de miedo y le ponen una inyección. Después ya no le duele nada. No puede comer nada durante dos horas, pero está muy contento."],
    [ch("¿A qué hora es el turno?", ["A las once", "A las tres", "A las dos", "A las nueve"], "«einen Termin um elf»"),
     ch("¿Qué encuentra la dentista?", ["Una caries chica", "Un diente roto", "Nada", "Dos caries grandes"], "«ein kleines Loch»"),
     ch("¿Cuánto tiempo no puede comer?", ["Dos horas", "Tres días", "Todo el día", "Media hora"], "«zwei Stunden nichts essen»"),
     tf("Herr Said duerme bien a la noche.", false, "«kann er nicht schlafen»"),
     tf("Le ponen una inyección.", true, "«bekommt eine Spritze»"),
     tf("Al final todavía le duele mucho.", false, "«Danach tut nichts mehr weh»")]),
  "flohmarkt-a2": reading("Sonntag auf dem Flohmarkt", "Leer sobre una compra en el mercado de pulgas.", [], [], "Eine Vase für Oma",
    ["Lea geht am Sonntag gern auf den Flohmarkt. Sie sucht ein Geschenk für ihre Oma. An einem Stand sieht sie eine Vase. Sie ist alt, aber sehr schön.", "Der Verkäufer möchte zwanzig Euro. Das ist Lea zu teuer. Sie fragt nach einem besseren Preis und gibt ihm am Ende fünfzehn Euro. Zu Hause sieht ihre Mutter die Vase und lacht: Die Oma hat genau die gleiche!"],
    ["A Lea le gusta ir los domingos al mercado de pulgas. Busca un regalo para su abuela. En un puesto ve un florero. Es viejo, pero muy lindo.", "El vendedor quiere veinte euros. Para Lea es demasiado caro. Pide un mejor precio y al final le da quince euros. En casa su madre ve el florero y se ríe: ¡la abuela tiene exactamente el mismo!"],
    [ch("¿Para quién es el regalo?", ["Para su abuela", "Para su madre", "Para una amiga", "Para ella misma"], "«ein Geschenk für ihre Oma»"),
     ch("¿Qué compra Lea?", ["Un florero", "Un libro", "Una lámpara", "Una silla"], "«eine Vase»"),
     ch("¿Cuánto paga?", ["Quince euros", "Veinte euros", "Diez euros", "Cinco euros"], "«am Ende fünfzehn Euro»"),
     tf("El florero es nuevo.", false, "«Sie ist alt»"),
     tf("Lea va al mercado el domingo.", true, "«am Sonntag»"),
     tf("La abuela ya tiene uno igual.", true, "«genau die gleiche»")]),
  "fundbuero-a2": reading("Der schwarze Rucksack", "Leer sobre una mochila perdida.", [], [], "Zum Glück gefunden",
    ["Tom hat seinen Rucksack im Bus vergessen. Der Rucksack ist schwarz und ziemlich groß. Ein Buch und eine Brille waren darin. Am Nachmittag geht Tom zum Fundbüro.", "Frau Lenz fragt, wo er ihn zuletzt gesehen hat. Dann sucht sie im Regal. Eine Frau hat am Mittag einen schwarzen Rucksack abgegeben. Tom macht ihn auf: Das Buch ist da, und die Brille auch. Er ist sehr glücklich."],
    ["Tom se olvidó la mochila en el colectivo. La mochila es negra y bastante grande. Adentro había un libro y unos anteojos. A la tarde Tom va a la oficina de objetos perdidos.", "La señora Lenz pregunta dónde la vio por última vez. Después busca en el estante. Una mujer entregó al mediodía una mochila negra. Tom la abre: el libro está, y los anteojos también. Está muy feliz."],
    [ch("¿Dónde quedó la mochila?", ["En el colectivo", "En la escuela", "En el tren", "En casa"], "«im Bus vergessen»"),
     ch("¿Cuándo va Tom a la oficina?", ["A la tarde", "A la mañana", "A la noche", "Al día siguiente"], "«Am Nachmittag»"),
     ch("¿Quién entregó la mochila?", ["Una mujer", "El chofer", "Un nene", "Un policía"], "«Eine Frau»"),
     tf("La mochila es roja.", false, "«schwarz»"),
     tf("Faltan los anteojos.", false, "«und die Brille auch»"),
     tf("Tom recupera la mochila.", true, "«Tom macht ihn auf»")]),
  "flughafen-a2": reading("Ein langer Morgen", "Leer sobre una espera en el aeropuerto.", [], [], "Der Flug nach Madrid",
    ["Herr Neumann fliegt heute nach Madrid. Um sieben ist er am Flughafen und möchte sein Gepäck aufgeben. Aber sein Koffer ist zu schwer. Er nimmt zwei Bücher heraus, und dann ist alles gut.", "Er bekommt einen Platz am Fenster. Leider hat der Flug eine Stunde Verspätung. Herr Neumann trinkt einen Kaffee und liest eines von den Büchern. Jetzt ist er froh, dass er sie nicht im Koffer hat."],
    ["El señor Neumann vuela hoy a Madrid. A las siete está en el aeropuerto y quiere despachar su equipaje. Pero su valija es demasiado pesada. Saca dos libros, y entonces está todo bien.", "Le dan un lugar junto a la ventanilla. Lamentablemente el vuelo tiene una hora de demora. El señor Neumann toma un café y lee uno de los libros. Ahora está contento de no tenerlos en la valija."],
    [ch("¿Adónde vuela Herr Neumann?", ["A Madrid", "A Berlín", "A Viena", "A Roma"], "«nach Madrid»"),
     ch("¿Qué saca de la valija?", ["Dos libros", "Los zapatos", "Una campera", "Una botella"], "«zwei Bücher»"),
     ch("¿Cuánta demora tiene el vuelo?", ["Una hora", "Media hora", "Dos horas", "Ninguna"], "«eine Stunde Verspätung»"),
     tf("Tiene un lugar junto a la ventanilla.", true, "«einen Platz am Fenster»"),
     tf("Llega al aeropuerto a las nueve.", false, "«Um sieben»"),
     tf("Durante la espera, lee.", true, "«liest eines von den Büchern»")]),
};

const P: Record<string, Lesson> = {
  "zahnarzt-a2": practice("dentista", "Repasar la visita al dentista con situaciones nuevas.", [
    pcz("Mein Zahn ___ seit gestern weh.", "Me duele la muela desde ayer.", ["tut", "tun", "macht", "ist"], "tut", "«Mein Zahn» (él) → «tut … weh»."),
    pcz("Sie haben ein ___ im Zahn.", "Tiene una caries.", ["Loch", "Messer", "Bild", "Stück"], "Loch", "Agujero."),
    pcz("Bekomme ich ___ Spritze?", "¿Me van a poner una inyección?", ["eine", "einen", "ein", "einer"], "eine", "«die Spritze», acusativo femenino."),
    qz("¿Qué quiere decir la dentista con «Machen Sie bitte den Mund auf»?", ["que abras la boca", "que cierres la boca", "que no hables", "que te laves los dientes"], "que abras la boca", "«aufmachen» = abrir."),
    { kind: "build", es: "No puede comer nada durante dos horas", answer: "Sie dürfen zwei Stunden nichts essen", extra: ["darf", "Tage", "etwas"] },
    { kind: "write", es: "Preguntá si te van a poner una inyección.", references: ["Bekomme ich eine Spritze", "Bekomme ich jetzt eine Spritze"] },
    { kind: "dictation", de: "Seit wann tut der Zahn weh", es: "¿Desde cuándo le duele la muela?" },
    { kind: "speak", de: "Ich habe starke Zahnschmerzen", es: "Tengo un fuerte dolor de muelas" },
  ], "Una llamada al consultorio", "Una paciente y un empleado", [
    ["m", "Herr Roth", "Zahnarztpraxis Beck, guten Morgen.", "Consultorio dental Beck, buen día."],
    ["f", "Eva", "Guten Morgen. Ich habe starke Zahnschmerzen. Haben Sie heute einen Termin?", "Buen día. Tengo un fuerte dolor de muelas. ¿Tienen un turno hoy?"],
    ["m", "Herr Roth", "Seit wann tut der Zahn weh?", "¿Desde cuándo le duele la muela?"],
    ["f", "Eva", "Seit gestern Abend.", "Desde anoche."],
    ["m", "Herr Roth", "Dann kommen Sie bitte um vier.", "Entonces venga a las cuatro, por favor."],
  ], [
    ch("¿Desde cuándo le duele a Eva?", ["Desde anoche", "Desde hace una semana", "Desde hoy", "Desde hace tres días"], "«Seit gestern Abend»"),
    ch("¿A qué hora puede ir?", ["A las cuatro", "A las diez", "A las dos", "Mañana"], "«um vier»"),
    tf("Hoy no hay turnos.", false, "«kommen Sie bitte um vier»"),
  ]),
  "flohmarkt-a2": practice("mercado de pulgas", "Repasar el regateo con situaciones nuevas.", [
    pcz("Die Lampe ist ___ zu teuer.", "La lámpara es demasiado cara para mí.", ["mir", "mich", "ich", "meine"], "mir", "Dativo: para mí."),
    pcz("Ich gebe Ihnen fünf Euro ___.", "Le doy cinco euros por esto.", ["dafür", "damit", "davon", "daran"], "dafür", "«für das» → «dafür»."),
    pcz("Der Tisch ist schön, ich nehme ___.", "La mesa es linda, me la llevo.", ["ihn", "sie", "es", "er"], "ihn", "«der Tisch» → acusativo «ihn»."),
    qz("El vendedor pide 30 euros y te parece mucho. ¿Qué decís?", ["Können Sie mir einen besseren Preis machen?", "Einverstanden, ich nehme sie.", "Haben Sie nur Handgepäck?", "Die Vase ist alt."], "Können Sie mir einen besseren Preis machen?", "Pedir un mejor precio con amabilidad."),
    { kind: "build", es: "¿Cuánto quiere por esto?", answer: "Wie viel möchten Sie dafür", extra: ["Wie viele", "möchte", "mir"] },
    { kind: "write", es: "Decí que es demasiado caro para vos.", references: ["Das ist mir zu teuer", "Das ist zu teuer für mich"] },
    { kind: "dictation", de: "Die Vase ist alt, aber sehr schön", es: "El florero es viejo, pero muy lindo" },
    { kind: "speak", de: "Können Sie mir einen besseren Preis machen", es: "¿Puede hacerme un mejor precio?" },
  ], "Una lámpara vieja", "Un cliente y una vendedora", [
    ["m", "Jan", "Wie viel möchten Sie für die Lampe?", "¿Cuánto quiere por la lámpara?"],
    ["f", "Frau Lenz", "Dreißig Euro. Sie funktioniert sehr gut.", "Treinta euros. Funciona muy bien."],
    ["m", "Jan", "Das ist mir zu teuer. Können Sie mir einen besseren Preis machen?", "Es demasiado caro para mí. ¿Puede hacerme un mejor precio?"],
    ["f", "Frau Lenz", "Gut, fünfundzwanzig. Das ist mein letztes Wort.", "Bueno, veinticinco. Es mi última palabra."],
    ["m", "Jan", "Einverstanden, ich nehme sie.", "De acuerdo, me la llevo."],
  ], [
    ch("¿Qué compra Jan?", ["Una lámpara", "Una mesa", "Un florero", "Una bicicleta"], "«für die Lampe»"),
    ch("¿Cuánto paga?", ["Veinticinco euros", "Treinta euros", "Veinte euros", "Cinco euros"], "«fünfundzwanzig»"),
    tf("La lámpara no funciona.", false, "«funktioniert sehr gut»"),
  ]),
  "fundbuero-a2": practice("objetos perdidos", "Repasar cómo denunciar algo perdido con situaciones nuevas.", [
    pcz("Ich habe ___ Brille verloren.", "Perdí mis anteojos.", ["meine", "meinen", "mein", "meiner"], "meine", "«die Brille» (singular en alemán), acusativo femenino."),
    pcz("Ich ___ ihn im Zug vergessen.", "Me la olvidé en el tren.", ["habe", "bin", "hat", "werde"], "habe", "«vergessen» forma el pasado con «haben»."),
    pcz("Hat ___ einen Schlüssel abgegeben?", "¿Alguien entregó una llave?", ["jemand", "etwas", "niemand", "man"], "jemand", "Alguien."),
    qz("¿Qué significa «zuletzt»?", ["por última vez", "por primera vez", "casi nunca", "enseguida"], "por última vez", "Viene de «letzt-», último."),
    { kind: "build", es: "Es negra y bastante grande", answer: "Er ist schwarz und ziemlich groß", extra: ["Es", "sind", "klein"] },
    { kind: "write", es: "Preguntá si alguien entregó unos anteojos.", references: ["Hat jemand eine Brille abgegeben", "Hat jemand meine Brille abgegeben"] },
    { kind: "dictation", de: "Ich habe ihn im Bus vergessen", es: "Me la olvidé en el colectivo" },
    { kind: "speak", de: "Ich habe meinen Rucksack verloren", es: "Perdí mi mochila" },
  ], "Los anteojos", "Una señora y un empleado", [
    ["f", "Frau Aydin", "Guten Tag. Hat jemand eine Brille abgegeben?", "Buen día. ¿Alguien entregó unos anteojos?"],
    ["m", "Herr Neumann", "Heute haben wir drei Brillen. Wie sieht Ihre aus?", "Hoy tenemos tres anteojos. ¿Cómo son los suyos?"],
    ["f", "Frau Aydin", "Sie ist rot und ziemlich klein.", "Son rojos y bastante chicos."],
    ["m", "Herr Neumann", "Ist es diese hier?", "¿Son estos?"],
    ["f", "Frau Aydin", "Ja! Vielen Dank!", "¡Sí! ¡Muchas gracias!"],
  ], [
    ch("¿Qué perdió Frau Aydin?", ["Los anteojos", "La mochila", "Las llaves", "El teléfono"], "«eine Brille»"),
    ch("¿Cómo son?", ["Rojos y bastante chicos", "Negros y grandes", "Azules", "Muy viejos"], "«rot und ziemlich klein»"),
    tf("Frau Aydin encuentra sus anteojos.", true, "«Ja! Vielen Dank!»"),
  ]),
  "flughafen-a2": practice("aeropuerto", "Repasar el check-in con situaciones nuevas.", [
    pcz("Der Zug fährt um ___ neun ab.", "El tren sale a las ocho y media.", ["halb", "Viertel", "ganz", "nach"], "halb", "«halb neun» = 8:30: media hora antes de las nueve."),
    pcz("Wir steigen jetzt ___.", "Ahora embarcamos.", ["ein", "aus", "auf", "an"], "ein", "«einsteigen» = subir."),
    pcz("Ich möchte ___ Koffer aufgeben.", "Quiero despachar mi valija.", ["meinen", "mein", "meine", "meinem"], "meinen", "«der Koffer», acusativo."),
    qz("Tu vuelo tiene «eine Stunde Verspätung». ¿Qué pasa?", ["sale una hora más tarde", "sale una hora antes", "dura una hora", "fue cancelado"], "sale una hora más tarde", "«Verspätung» = demora."),
    { kind: "build", es: "Lamentablemente su valija es demasiado pesada", answer: "Ihr Koffer ist leider zu schwer", extra: ["Ihre", "sind", "leicht"] },
    { kind: "write", es: "Decí que te gustaría sentarte junto a la ventanilla.", references: ["Ich möchte gern am Fenster sitzen", "Ich möchte am Fenster sitzen"] },
    { kind: "dictation", de: "Haben Sie nur Handgepäck", es: "¿Lleva solo equipaje de mano?" },
    { kind: "speak", de: "Wo kann ich mein Gepäck aufgeben", es: "¿Dónde puedo despachar mi equipaje?" },
  ], "Una demora", "Una pasajera y un empleado", [
    ["f", "Lea", "Entschuldigung, wann steigen wir ein?", "Disculpe, ¿cuándo embarcamos?"],
    ["m", "Herr Said", "Der Flug hat leider eine Stunde Verspätung. Wir steigen um halb zehn ein.", "Lamentablemente el vuelo tiene una hora de demora. Embarcamos a las nueve y media."],
    ["f", "Lea", "Oh. Kann ich dann noch einen Kaffee trinken?", "Uy. ¿Entonces puedo tomar un café todavía?"],
    ["m", "Herr Said", "Natürlich. Haben Sie nur Handgepäck?", "Por supuesto. ¿Lleva solo equipaje de mano?"],
    ["f", "Lea", "Ja, nur diese Tasche.", "Sí, solo este bolso."],
  ], [
    ch("¿A qué hora embarcan?", ["A las 9:30", "A las 10:30", "A las 10:00", "A las 8:30"], "«um halb zehn»"),
    ch("¿Qué equipaje lleva Lea?", ["Solo un bolso", "Dos valijas", "Una mochila grande", "Nada"], "«nur diese Tasche»"),
    tf("El vuelo sale a horario.", false, "«eine Stunde Verspätung»"),
  ]),
};

const L: Record<string, Lesson> = {
  "zahnarzt-a2": listening("una consulta larga con la dentista", "Seguir una conversación larga en el consultorio dental.", "En el consultorio", "Una dentista y un paciente", [
    ["f", "Frau Beck", "Guten Tag, Herr Said. Was kann ich für Sie tun?", "Buen día, señor Said. ¿Qué puedo hacer por usted?"],
    ["m", "Herr Said", "Ich habe starke Zahnschmerzen. Hier links.", "Tengo un fuerte dolor de muelas. Acá a la izquierda."],
    ["f", "Frau Beck", "Seit wann tut der Zahn weh?", "¿Desde cuándo le duele la muela?"],
    ["m", "Herr Said", "Seit Freitag. Kaltes Wasser ist ganz schlimm.", "Desde el viernes. El agua fría es lo peor."],
    ["f", "Frau Beck", "Machen Sie bitte den Mund auf. Ja, ich sehe es.", "Abra la boca, por favor. Sí, ya lo veo."],
    ["m", "Herr Said", "Was ist es?", "¿Qué es?"],
    ["f", "Frau Beck", "Sie haben ein Loch im Zahn. Es ist zum Glück klein.", "Tiene una caries. Por suerte es chica."],
    ["m", "Herr Said", "Bekomme ich eine Spritze?", "¿Me van a poner una inyección?"],
    ["f", "Frau Beck", "Ja, dann tut es nicht weh. Es dauert zwanzig Minuten.", "Sí, así no duele. Dura veinte minutos."],
    ["m", "Herr Said", "Und darf ich danach essen?", "¿Y después puedo comer?"],
    ["f", "Frau Beck", "Nein, Sie dürfen zwei Stunden nichts essen.", "No, no puede comer nada durante dos horas."],
    ["m", "Herr Said", "Gut. Dann esse ich heute Abend eine Suppe.", "Bien. Entonces esta noche tomo una sopa."],
  ], [
    ch("¿Desde cuándo le duele?", ["Desde el viernes", "Desde el lunes", "Desde hoy", "Desde hace un mes"], "«Seit Freitag»"),
    ch("¿Qué es lo peor?", ["El agua fría", "El café", "El pan", "Hablar"], "«Kaltes Wasser»"),
    ch("¿Cuánto dura el tratamiento?", ["Veinte minutos", "Dos horas", "Una hora", "Cinco minutos"], "«zwanzig Minuten»"),
    ch("¿Qué va a comer a la noche?", ["Una sopa", "Una pizza", "Carne", "Nada"], "«eine Suppe»"),
    tf("La caries es muy grande.", false, "«zum Glück klein»"),
    tf("Le van a poner una inyección.", true, "«Ja, dann tut es nicht weh»"),
  ]),
  "flohmarkt-a2": listening("un regateo largo", "Seguir un regateo largo en el mercado de pulgas.", "En un puesto", "Una clienta y un vendedor", [
    ["m", "Herr Roth", "Guten Morgen! Suchen Sie etwas?", "¡Buen día! ¿Busca algo?"],
    ["f", "Lea", "Ja, ein Geschenk für meine Oma.", "Sí, un regalo para mi abuela."],
    ["m", "Herr Roth", "Vielleicht diese Vase? Die Vase ist alt, aber sehr schön.", "¿Quizás este florero? El florero es viejo, pero muy lindo."],
    ["f", "Lea", "Stimmt. Wie viel möchten Sie dafür?", "Es cierto. ¿Cuánto quiere por esto?"],
    ["m", "Herr Roth", "Vierundzwanzig Euro.", "Veinticuatro euros."],
    ["f", "Lea", "Oh, das ist mir zu teuer. Ich gebe Ihnen zehn Euro dafür.", "Uy, es demasiado caro para mí. Le doy diez euros por esto."],
    ["m", "Herr Roth", "Zehn? Nein, das geht nicht. Zwanzig.", "¿Diez? No, no puede ser. Veinte."],
    ["f", "Lea", "Und wenn ich auch das Buch nehme? Können Sie mir einen besseren Preis machen?", "¿Y si me llevo también el libro? ¿Puede hacerme un mejor precio?"],
    ["m", "Herr Roth", "Gut. Beides zusammen für achtzehn.", "Bueno. Los dos juntos por dieciocho."],
    ["f", "Lea", "Einverstanden, ich nehme sie. Und das Buch natürlich auch.", "De acuerdo, me lo llevo. Y el libro también, claro."],
    ["m", "Herr Roth", "Brauchen Sie eine Tasche?", "¿Necesita una bolsa?"],
    ["f", "Lea", "Nein danke, ich habe eine dabei.", "No, gracias, traje una."],
  ], [
    ch("¿Para quién busca un regalo?", ["Para su abuela", "Para su madre", "Para un amigo", "Para su hija"], "«für meine Oma»"),
    ch("¿Cuánto pide primero el vendedor?", ["24 euros", "42 euros", "20 euros", "18 euros"], "«Vierundzwanzig»: primero la unidad, después la decena."),
    ch("¿Qué más se lleva Lea?", ["Un libro", "Una lámpara", "Una bolsa", "Una silla"], "«auch das Buch»"),
    ch("¿Cuánto paga por todo?", ["Dieciocho euros", "Diez euros", "Veinte euros", "Ochenta euros"], "«Beides zusammen für achtzehn»"),
    tf("El vendedor acepta los diez euros.", false, "«Nein, das geht nicht»"),
    tf("Lea trajo su propia bolsa.", true, "«ich habe eine dabei»"),
  ]),
  "fundbuero-a2": listening("una denuncia larga en objetos perdidos", "Seguir una conversación larga sobre una mochila perdida.", "En la oficina de objetos perdidos", "Un joven y una empleada", [
    ["f", "Frau Lenz", "Guten Tag. Was haben Sie verloren?", "Buen día. ¿Qué perdió?"],
    ["m", "Tom", "Ich habe meinen Rucksack verloren.", "Perdí mi mochila."],
    ["f", "Frau Lenz", "Wo haben Sie ihn zuletzt gesehen?", "¿Dónde la vio por última vez?"],
    ["m", "Tom", "Ich habe ihn im Bus vergessen. In der Linie sieben.", "Me la olvidé en el colectivo. En la línea siete."],
    ["f", "Frau Lenz", "Wann war das?", "¿Cuándo fue?"],
    ["m", "Tom", "Heute Morgen um acht.", "Esta mañana a las ocho."],
    ["f", "Frau Lenz", "Wie sieht er aus?", "¿Cómo es?"],
    ["m", "Tom", "Er ist schwarz und ziemlich groß.", "Es negra y bastante grande."],
    ["f", "Frau Lenz", "Was war in dem Rucksack?", "¿Qué había en la mochila?"],
    ["m", "Tom", "Ein Buch, eine Flasche Wasser und meine Brille.", "Un libro, una botella de agua y mis anteojos."],
    ["f", "Frau Lenz", "Einen Moment. Ist es dieser hier?", "Un momento. ¿Es esta?"],
    ["m", "Tom", "Ja, das ist er! Vielen Dank!", "¡Sí, es esa! ¡Muchas gracias!"],
  ], [
    ch("¿En qué línea viajaba Tom?", ["La siete", "La ocho", "La uno", "La diez"], "«In der Linie sieben»"),
    ch("¿Cuándo perdió la mochila?", ["Esta mañana a las ocho", "Ayer a la noche", "Al mediodía", "El lunes"], "«Heute Morgen um acht»"),
    ch("¿Cómo es la mochila?", ["Negra y bastante grande", "Negra y chica", "Roja y grande", "Azul y nueva"], "«schwarz und ziemlich groß»"),
    ch("¿Qué NO había en la mochila?", ["Un teléfono", "Un libro", "Unos anteojos", "Una botella de agua"], "«Ein Buch, eine Flasche Wasser und meine Brille»"),
    tf("Tom la perdió en el tren.", false, "«im Bus»"),
    tf("La mochila aparece.", true, "«Ja, das ist er!»"),
  ]),
  "flughafen-a2": listening("un check-in largo", "Seguir una conversación larga en el mostrador del aeropuerto.", "En el aeropuerto", "Una empleada y un pasajero", [
    ["f", "Frau Aydin", "Guten Morgen! Wohin fliegen Sie heute?", "¡Buen día! ¿Adónde vuela hoy?"],
    ["m", "Herr Neumann", "Nach Madrid. Wo kann ich mein Gepäck aufgeben?", "A Madrid. ¿Dónde puedo despachar mi equipaje?"],
    ["f", "Frau Aydin", "Hier bei mir. Ist das Ihr Koffer?", "Acá conmigo. ¿Esa es su valija?"],
    ["m", "Herr Neumann", "Ja, der blaue.", "Sí, la azul."],
    ["f", "Frau Aydin", "Fünfundzwanzig Kilo. Ihr Koffer ist leider zu schwer.", "Veinticinco kilos. Lamentablemente su valija es demasiado pesada."],
    ["m", "Herr Neumann", "Oh nein. Wie viel darf ich haben?", "Ay, no. ¿Cuánto puedo llevar?"],
    ["f", "Frau Aydin", "Dreiundzwanzig Kilo.", "Veintitrés kilos."],
    ["m", "Herr Neumann", "Dann nehme ich die Schuhe heraus. So, jetzt ist es gut.", "Entonces saco los zapatos. Listo, ahora está bien."],
    ["f", "Frau Aydin", "Perfekt. Fenster oder Gang?", "Perfecto. ¿Ventanilla o pasillo?"],
    ["m", "Herr Neumann", "Ich möchte gern am Fenster sitzen.", "Me gustaría sentarme junto a la ventanilla."],
    ["f", "Frau Aydin", "Gern. Der Flug hat eine Stunde Verspätung. Wir steigen um halb neun ein.", "Con gusto. El vuelo tiene una hora de demora. Embarcamos a las ocho y media."],
    ["m", "Herr Neumann", "Kein Problem. Vielen Dank!", "No hay problema. ¡Muchas gracias!"],
  ], [
    ch("¿De qué color es la valija?", ["Azul", "Roja", "Negra", "Verde"], "«der blaue»"),
    ch("¿Cuánto pesa la valija al principio?", ["25 kilos", "52 kilos", "23 kilos", "20 kilos"], "«Fünfundzwanzig Kilo»"),
    ch("¿Qué saca de la valija?", ["Los zapatos", "Los libros", "Una campera", "Una botella"], "«die Schuhe»"),
    ch("¿A qué hora embarcan?", ["A las 8:30", "A las 9:30", "A las 9:00", "A las 7:30"], "«um halb neun»"),
    tf("Herr Neumann elige el pasillo.", false, "«am Fenster sitzen»"),
    tf("El vuelo está demorado.", true, "«eine Stunde Verspätung»"),
  ]),
};

const T: Record<string, Lesson> = {
  "zahnarzt-a2": thema("palabras del dentista", "🪥", "Sumar palabras del consultorio dental.", ["Estas palabras aparecen en el dentista."], ["Dentista."], [
    w("die Füllung", "el arreglo (de una caries)", "🦷", "Die Füllung hält viele Jahre.", "El arreglo dura muchos años."),
    w("die Zahnseide", "el hilo dental", "🧵", "Ich benutze jeden Abend Zahnseide.", "Uso hilo dental todas las noches."),
    w("der Backenzahn", "la muela", "😬", "Mein Backenzahn tut weh.", "Me duele la muela."),
  ], [
    cz("Die ___ hält viele Jahre.", "El arreglo dura muchos años.", ["Füllung", "Zahnseide", "Spritze", "Praxis"], "Füllung", "Tapa el agujero de la caries."),
    cz("Mein ___ tut weh.", "Me duele la muela.", ["Backenzahn", "Kopf", "Bauch", "Hals"], "Backenzahn", "Diente de atrás."),
    { kind: "build", es: "Uso hilo dental todas las noches", answer: "Ich benutze jeden Abend Zahnseide", extra: ["jede", "benutzt", "Morgen"] },
    { kind: "write", es: "Decí que te duele la muela.", references: ["Mein Backenzahn tut weh", "Mir tut ein Backenzahn weh"] },
    { kind: "dictation", de: "Die Füllung hält viele Jahre", es: "El arreglo dura muchos años" },
  ], "Después del turno", "Dos amigos conversan", [
    ["f", "Eva", "Mein Backenzahn tut weh. Ich habe jetzt eine Füllung.", "Me duele la muela. Ahora tengo un arreglo."],
    ["m", "Jan", "Keine Sorge. Die Füllung hält viele Jahre.", "No te preocupes. El arreglo dura muchos años."],
    ["f", "Eva", "Ja, und ab heute benutze ich jeden Abend Zahnseide!", "¡Sí, y desde hoy uso hilo dental todas las noches!"],
  ], [
    ch("¿Qué tiene Eva ahora?", ["Un arreglo", "Un diente nuevo", "Fiebre", "Un turno para mañana"], "«ich habe jetzt eine Füllung»"),
    ch("¿Qué va a usar todas las noches?", ["Hilo dental", "Una crema", "Un remedio", "Nada"], "«jeden Abend Zahnseide»"),
    tf("Según Jan, el arreglo dura poco.", false, "«hält viele Jahre»"),
  ]),
  "flohmarkt-a2": thema("palabras del mercado de pulgas", "🎶", "Sumar palabras del mercado de pulgas.", ["Estas palabras aparecen en los puestos de cosas usadas."], ["Mercado de pulgas."], [
    w("der Trödel", "los cachivaches", "📦", "Im Keller liegt viel Trödel.", "En el sótano hay muchos cachivaches."),
    w("die Schallplatte", "el disco de vinilo", "🎶", "Die Schallplatte ist von 1975.", "El disco de vinilo es de 1975."),
    w("das Porzellan", "la porcelana", "🍶", "Das Porzellan ist sehr alt.", "La porcelana es muy vieja."),
  ], [
    cz("Im Keller liegt viel ___.", "En el sótano hay muchos cachivaches.", ["Trödel", "Porzellan", "Papier", "Geld"], "Trödel", "Cosas viejas de poco valor."),
    cz("Das ___ ist sehr alt.", "La porcelana es muy vieja.", ["Porzellan", "Haus", "Buch", "Bild"], "Porzellan", "Material de tazas finas."),
    { kind: "build", es: "La porcelana es muy vieja", answer: "Das Porzellan ist sehr alt", extra: ["Die", "sind", "neu"] },
    { kind: "write", es: "Decí que en el sótano hay muchos cachivaches.", references: ["Im Keller liegt viel Trödel", "Im Keller ist viel Trödel"] },
    { kind: "dictation", de: "Das Porzellan ist sehr alt", es: "La porcelana es muy vieja" },
  ], "Ordenando el sótano", "Una pareja prepara un puesto", [
    ["f", "Lea", "Im Keller liegt viel Trödel. Wir können alles verkaufen!", "En el sótano hay muchos cachivaches. ¡Podemos vender todo!"],
    ["m", "Tom", "Gute Idee. Aber die Schallplatte ist von meinem Vater. Die bleibt hier.", "Buena idea. Pero el disco de vinilo es de mi padre. Ese se queda acá."],
    ["f", "Lea", "Und die Teller? Das Porzellan ist sehr alt.", "¿Y los platos? La porcelana es muy vieja."],
    ["m", "Tom", "Die Teller verkaufen wir.", "Los platos los vendemos."],
  ], [
    ch("¿Qué no quiere vender Tom?", ["El disco de vinilo", "Los platos", "La mesa", "Los libros"], "«Die bleibt hier»"),
    ch("¿Dónde están los cachivaches?", ["En el sótano", "En la cocina", "En el jardín", "En el auto"], "«Im Keller»"),
    tf("Van a vender los platos.", true, "«Die Teller verkaufen wir»"),
  ]),
  "fundbuero-a2": thema("palabras de objetos perdidos", "🔑", "Sumar palabras sobre cosas perdidas y encontradas.", ["Estas palabras aparecen cuando perdés o encontrás algo."], ["Objetos perdidos."], [
    w("der Schlüsselbund", "el manojo de llaves", "🔑", "Mein Schlüsselbund ist weg.", "Mi manojo de llaves no está."),
    w("der Geldbeutel", "la billetera", "👛", "Der Geldbeutel lag auf der Straße.", "La billetera estaba en la calle."),
    w("der Finderlohn", "la recompensa", "🎁", "Der Finderlohn beträgt zwanzig Euro.", "La recompensa es de veinte euros."),
  ], [
    cz("Mein ___ ist weg.", "Mi manojo de llaves no está.", ["Schlüsselbund", "Geldbeutel", "Rucksack", "Koffer"], "Schlüsselbund", "Varias llaves juntas."),
    cz("Der ___ beträgt zwanzig Euro.", "La recompensa es de veinte euros.", ["Finderlohn", "Preis", "Geldbeutel", "Eintritt"], "Finderlohn", "Lo que recibe quien encuentra algo."),
    { kind: "build", es: "La billetera estaba en la calle", answer: "Der Geldbeutel lag auf der Straße", extra: ["Die", "liegt", "im"] },
    { kind: "write", es: "Decí que tu manojo de llaves no está.", references: ["Mein Schlüsselbund ist weg", "Mein Schlüsselbund ist nicht da"] },
    { kind: "dictation", de: "Der Geldbeutel lag auf der Straße", es: "La billetera estaba en la calle" },
  ], "Un hallazgo", "Dos vecinos conversan", [
    ["m", "Jan", "Ist das dein Geldbeutel? Der Geldbeutel lag auf der Straße.", "¿Esta es tu billetera? La billetera estaba en la calle."],
    ["f", "Eva", "Ja! Vielen Dank! Und mein Schlüsselbund ist auch weg.", "¡Sí! ¡Muchas gracias! Y mi manojo de llaves tampoco está."],
    ["m", "Jan", "Der hängt an deiner Tür. Bekomme ich jetzt einen Finderlohn?", "Está colgado en tu puerta. ¿Ahora me toca una recompensa?"],
    ["f", "Eva", "Klar, einen Kaffee!", "Claro, ¡un café!"],
  ], [
    ch("¿Dónde estaba la billetera?", ["En la calle", "En la puerta", "En el auto", "En un café"], "«lag auf der Straße»"),
    ch("¿Dónde están las llaves?", ["En la puerta", "En la calle", "En la billetera", "En la oficina"], "«hängt an deiner Tür»"),
    tf("La recompensa de Jan es un café.", true, "«Klar, einen Kaffee!»"),
  ]),
  "flughafen-a2": thema("palabras del aeropuerto", "🛂", "Sumar palabras del aeropuerto.", ["Estas palabras aparecen antes de subir al avión."], ["Aeropuerto."], [
    w("die Bordkarte", "la tarjeta de embarque", "🎫", "Die Bordkarte ist auf meinem Handy.", "La tarjeta de embarque está en mi celular."),
    w("die Sicherheitskontrolle", "el control de seguridad", "🛂", "Die Sicherheitskontrolle dauert heute lange.", "El control de seguridad tarda mucho hoy."),
    w("der Fensterplatz", "el asiento de ventanilla", "💺", "Der Fensterplatz ist leider schon besetzt.", "Lamentablemente el asiento de ventanilla ya está ocupado."),
  ], [
    cz("Die ___ ist auf meinem Handy.", "La tarjeta de embarque está en mi celular.", ["Bordkarte", "Adresse", "Rechnung", "Musik"], "Bordkarte", "La mostrás para subir al avión."),
    cz("Die ___ dauert heute lange.", "El control de seguridad tarda mucho hoy.", ["Sicherheitskontrolle", "Reise", "Pause", "Arbeit"], "Sicherheitskontrolle", "Revisan tu equipaje de mano."),
    { kind: "build", es: "La tarjeta de embarque está en mi celular", answer: "Die Bordkarte ist auf meinem Handy", extra: ["Der", "mein", "sind"] },
    { kind: "write", es: "Decí que el control de seguridad tarda mucho hoy.", references: ["Die Sicherheitskontrolle dauert heute lange", "Die Sicherheitskontrolle dauert heute sehr lange"] },
    { kind: "dictation", de: "Der Fensterplatz ist leider schon besetzt", es: "Lamentablemente el asiento de ventanilla ya está ocupado" },
  ], "Antes del vuelo", "Una pareja en el aeropuerto", [
    ["m", "Tom", "Wo ist deine Bordkarte?", "¿Dónde está tu tarjeta de embarque?"],
    ["f", "Lea", "Die Bordkarte ist auf meinem Handy. Komm, die Sicherheitskontrolle dauert heute lange.", "La tarjeta de embarque está en mi celular. Vení, el control de seguridad tarda mucho hoy."],
    ["m", "Tom", "Bekomme ich den Fensterplatz?", "¿Me toca a mí el asiento de ventanilla?"],
    ["f", "Lea", "Nein, der Fensterplatz ist leider schon besetzt. Dort sitze ich!", "No, lamentablemente el asiento de ventanilla ya está ocupado. ¡Ahí me siento yo!"],
  ], [
    ch("¿Dónde tiene Lea la tarjeta de embarque?", ["En el celular", "En el bolso", "En casa", "En la valija"], "«auf meinem Handy»"),
    ch("¿Quién se sienta en la ventanilla?", ["Lea", "Tom", "Nadie", "Otro pasajero"], "«Dort sitze ich!»"),
    tf("Hoy el control de seguridad es rápido.", false, "«dauert heute lange»"),
  ]),
};

const F = {
  "zahnarzt-a2": { prompt: "Escribí qué le decís al dentista: qué te duele, desde cuándo, si tenés miedo y qué querés preguntar.", focus: ["Ich habe starke Zahnschmerzen / Mein Zahn tut seit … weh", "Bekomme ich eine Spritze?", "Darf ich danach essen? / Wie lange dauert es?"], minSentences: 4 },
  "flohmarkt-a2": { prompt: "Escribí un regateo en un mercado de pulgas: qué te gusta, cuánto cuesta, qué ofrecés y si lo comprás.", focus: ["Wie viel möchten Sie dafür? / Das ist mir zu teuer", "Können Sie mir einen besseren Preis machen? / Ich gebe Ihnen … Euro dafür", "Einverstanden, ich nehme ihn / sie / es"], minSentences: 4 },
  "fundbuero-a2": { prompt: "Escribí un mensaje a la oficina de objetos perdidos: qué perdiste, dónde, cuándo y cómo es.", focus: ["Ich habe meinen / meine / mein … verloren", "Ich habe ihn / sie / es im Bus vergessen", "Er / Sie / Es ist … und ziemlich … / Hat jemand … abgegeben?"], minSentences: 4 },
  "flughafen-a2": { prompt: "Escribí qué decís en el mostrador del aeropuerto: adónde volás, qué equipaje llevás, dónde querés sentarte y qué preguntás sobre el horario.", focus: ["Ich fliege nach … / Wo kann ich mein Gepäck aufgeben?", "Ich habe nur Handgepäck / Ich möchte gern am Fenster sitzen", "Hat der Flug Verspätung? / Wann steigen wir ein?"], minSentences: 4 },
};

export const PACK_LEBEN_38: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
