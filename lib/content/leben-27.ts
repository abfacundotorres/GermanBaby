// B1: aparatos defectuosos, voluntariado, seguros, reclamos de servicio.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("defekt-b1", "Un aparato con falla", "🔧", "B1", "Explicar un defecto, mencionar la garantía y pedir reparación o cambio.", [
    lesson("b1-de-defekt", "Reclamar un defecto", "Describir el problema y pedir una solución.", "📱", [
      v("Mein Handy lässt sich nicht mehr aufladen.", "Mi celular ya no se carga.", "🔋", "Mein Handy lässt sich nicht mehr aufladen. Das Kabel ist neu.", "Mi celular ya no se carga. El cable es nuevo."),
      v("Der Bildschirm ist gesprungen.", "La pantalla está rota.", "📱", "Der Bildschirm ist gesprungen. Das Gerät ist nicht gefallen.", "La pantalla está rota. El aparato no se cayó."),
      v("Ich habe das Gerät erst vor zwei Wochen gekauft.", "Compré el aparato hace solo dos semanas.", "🛒", "Ich habe das Gerät erst vor zwei Wochen gekauft. Hier ist die Rechnung.", "Compré el aparato hace solo dos semanas. Aquí está la factura."),
      v("Die Garantie gilt noch ein Jahr.", "La garantía rige un año más.", "🛡️", "Die Garantie gilt noch ein Jahr. Das steht im Heft.", "La garantía rige un año más. Está en el folleto."),
      v("Ich hätte gern einen Ersatz.", "Quisiera un reemplazo.", "🔁", "Ich hätte gern einen Ersatz. Eine Reparatur dauert zu lange.", "Quisiera un reemplazo. Una reparación tarda demasiado."),
      v("Ich habe alle Daten gesichert.", "Hice una copia de todos mis datos.", "💾", "Ich habe alle Daten gesichert. Sie können das Gerät behalten.", "Hice una copia de todos mis datos. Pueden quedarse con el aparato."),
    ], [
      cz("Mein Handy lässt sich nicht mehr ___.", "Mi celular ya no se carga.", ["aufladen", "essen", "lesen", "tragen"], "aufladen", "Cargar la batería."),
      cz("Der Bildschirm ist ___.", "La pantalla está rota.", ["gesprungen", "gelaufen", "gegessen", "gewaschen"], "gesprungen", "Quebrada."),
      cz("Die ___ gilt noch ein Jahr.", "La garantía rige un año más.", ["Garantie", "Gabel", "Jacke", "Tasche"], "Garantie", "Cobertura del fabricante."),
      cz("Ich hätte gern einen ___.", "Quisiera un reemplazo.", ["Ersatz", "Apfel", "Hund", "Stuhl"], "Ersatz", "Otro igual."),
      { kind: "build", es: "Compré el aparato hace solo dos semanas", answer: "Ich habe das Gerät erst vor zwei Wochen gekauft", extra: ["Du", "hast", "Monaten"] },
      { kind: "write", es: "Decí que hiciste una copia de todos tus datos.", references: ["Ich habe alle Daten gesichert", "Ich habe alle meine Daten gesichert"] },
      { kind: "dictation", de: "Der Bildschirm ist gesprungen", es: "La pantalla está rota" },
      { kind: "speak", de: "Mein Handy lässt sich nicht mehr aufladen", es: "Mi celular ya no se carga" },
    ], "En una tienda de electrónica", "Un cliente y una empleada", [
      ["m", "Herr Roth", "Guten Tag. Mein Handy lässt sich nicht mehr aufladen. Ich habe es erst vor zwei Wochen gekauft.", "Buen día. Mi celular ya no se carga. Lo compré hace solo dos semanas."],
      ["f", "Frau Beck", "Die Garantie gilt noch ein Jahr. Haben Sie die Rechnung?", "La garantía rige un año más. ¿Tiene la factura?"],
      ["m", "Herr Roth", "Ja, hier. Ich hätte gern einen Ersatz. Ich habe alle Daten gesichert.", "Sí, aquí. Quisiera un reemplazo. Hice una copia de todos mis datos."],
      ["f", "Frau Beck", "Das geht. Sie bekommen ein neues Gerät.", "Se puede. Recibirá un aparato nuevo."],
    ], [
      ch("¿Qué problema tiene el celular?", ["No se carga", "No suena", "Se mojó", "Se perdió"], "«nicht mehr aufladen»"),
      ch("¿Cuánto dura aún la garantía?", ["Un año", "Un mes", "Diez años", "Nada"], "«ein Jahr»"),
      tf("Herr Roth quiere un reemplazo.", true, "«einen Ersatz»"),
    ], ["Con la garantía y la factura en mano, en Alemania es normal pedir arreglo o cambio sin discutir."], []),
  ], "Sos un/a empleado/a de una tienda de electrónica alemana. Tratás de usted. Escuchás el reclamo del usuario por un aparato defectuoso, pedís la factura y proponés reparación o cambio.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),

  unit("ehrenamt-b1", "Voluntariado", "🤲", "B1", "Contar tu experiencia como voluntario y por qué vale la pena.", [
    lesson("b1-eh-helfen", "Ayudar a otros", "Hablar de tu trabajo voluntario y lo que aprendiste.", "🐶", [
      v("Ich möchte mich ehrenamtlich engagieren.", "Quiero comprometerme como voluntario.", "🙌", "Ich möchte mich ehrenamtlich engagieren. Ich habe Zeit am Wochenende.", "Quiero comprometerme como voluntario. Tengo tiempo el fin de semana."),
      v("Ich helfe zweimal im Monat im Tierheim.", "Ayudo dos veces al mes en el refugio de animales.", "🐕", "Ich helfe zweimal im Monat im Tierheim. Die Hunde mögen mich.", "Ayudo dos veces al mes en el refugio de animales. Les caigo bien a los perros."),
      v("Die Arbeit ist unbezahlt, aber sinnvoll.", "El trabajo no se paga, pero tiene sentido.", "💛", "Die Arbeit ist unbezahlt, aber sinnvoll. Das motiviert mich.", "El trabajo no se paga, pero tiene sentido. Eso me motiva."),
      v("Ich habe dabei viele neue Leute kennengelernt.", "Conocí a mucha gente nueva así.", "🤝", "Ich habe dabei viele neue Leute kennengelernt. Wir treffen uns auch privat.", "Conocí a mucha gente nueva así. También nos vemos fuera del refugio."),
      v("Man lernt, im Team zu arbeiten.", "Se aprende a trabajar en equipo.", "👥", "Man lernt, im Team zu arbeiten. Das hilft im Beruf.", "Se aprende a trabajar en equipo. Eso ayuda en el trabajo."),
      v("Ich bin seit einem Jahr dabei.", "Hace un año que participo.", "📆", "Ich bin seit einem Jahr dabei. Es macht mir immer noch Freude.", "Hace un año que participo. Todavía me da alegría."),
    ], [
      cz("Ich möchte mich ___ engagieren.", "Quiero comprometerme como voluntario.", ["ehrenamtlich", "täglich", "sofort", "kaum"], "ehrenamtlich", "Sin paga."),
      cz("Ich helfe zweimal im Monat im ___.", "Ayudo dos veces al mes en el refugio de animales.", ["Tierheim", "Keller", "Kino", "Büro"], "Tierheim", "Animales."),
      cz("Die Arbeit ist ___, aber sinnvoll.", "El trabajo no se paga, pero tiene sentido.", ["unbezahlt", "teuer", "laut", "blau"], "unbezahlt", "Sin sueldo."),
      cz("Man lernt, im ___ zu arbeiten.", "Se aprende a trabajar en equipo.", ["Team", "Bett", "Schrank", "Wetter"], "Team", "Grupo."),
      { kind: "build", es: "Conocí a mucha gente nueva así", answer: "Ich habe dabei viele neue Leute kennengelernt", extra: ["Du", "hast", "alte"] },
      { kind: "write", es: "Decí que hace un año que participás.", references: ["Ich bin seit einem Jahr dabei", "Ich bin seit einem Jahr dabei."] },
      { kind: "dictation", de: "Die Arbeit ist unbezahlt, aber sinnvoll", es: "El trabajo no se paga, pero tiene sentido" },
      { kind: "speak", de: "Ich helfe zweimal im Monat im Tierheim", es: "Ayudo dos veces al mes en el refugio de animales" },
    ], "En un club", "Dos amigos hablan de voluntariado", [
      ["f", "Eva", "Ich helfe zweimal im Monat im Tierheim. Ich bin seit einem Jahr dabei.", "Ayudo dos veces al mes en el refugio de animales. Hace un año que participo."],
      ["m", "Jan", "Die Arbeit ist unbezahlt. Warum machst du das?", "El trabajo no se paga. ¿Por qué lo hacés?"],
      ["f", "Eva", "Sie ist sinnvoll. Ich habe dabei viele neue Leute kennengelernt.", "Tiene sentido. Conocí a mucha gente nueva así."],
      ["m", "Jan", "Ich möchte mich auch ehrenamtlich engagieren.", "Yo también quiero comprometerme como voluntario."],
    ], [
      ch("¿Dónde ayuda Eva?", ["En un refugio de animales", "En un hospital", "En una escuela", "En una iglesia"], "«Tierheim»"),
      ch("¿Desde cuándo participa?", ["Desde hace un año", "Desde ayer", "Desde hace diez años", "Nunca"], "«seit einem Jahr»"),
      tf("Eva piensa que la tarea no tiene sentido.", false, "«sinnvoll»"),
    ], ["En Alemania el voluntariado («Ehrenamt») es muy común en clubes, bomberos y refugios."], []),
  ], "Sos un/a amigo/a alemán/a que hace voluntariado. Tuteás (du). Le contás al usuario tu experiencia y le preguntás si quiere sumarse y por qué.", "Hallo! Hast du schon mal ehrenamtlich gearbeitet?", "¡Hola! ¿Alguna vez hiciste trabajo voluntario?"),

  unit("versicherung-b1", "Elegir un seguro", "🛡️", "B1", "Informarte sobre qué cubre un seguro y cómo se paga.", [
    lesson("b1-ve-schutz", "Qué cubre", "Preguntar por cobertura, pago y cancelación.", "📄", [
      v("Ich möchte eine Versicherung abschließen.", "Quiero contratar un seguro.", "✍️", "Ich möchte eine Versicherung abschließen. Es soll nicht teuer sein.", "Quiero contratar un seguro. No debe ser caro."),
      v("Was deckt die Versicherung ab?", "¿Qué cubre el seguro?", "🔍", "Was deckt die Versicherung ab? Ist auch Diebstahl dabei?", "¿Qué cubre el seguro? ¿También incluye robo?"),
      v("Im Schadensfall melde ich mich sofort.", "En caso de siniestro aviso de inmediato.", "🚨", "Im Schadensfall melde ich mich sofort. Die Nummer steht hier.", "En caso de siniestro aviso de inmediato. El número está aquí."),
      v("Der Beitrag wird monatlich abgebucht.", "La cuota se debita todos los meses.", "💶", "Der Beitrag wird monatlich abgebucht. Das ist bequem.", "La cuota se debita todos los meses. Es cómodo."),
      v("Ich möchte den Vertrag kündigen.", "Quiero dar de baja el contrato.", "❌", "Ich möchte den Vertrag kündigen. Wie lange ist die Frist?", "Quiero dar de baja el contrato. ¿Cuánto es el plazo?"),
      v("Es gibt eine Selbstbeteiligung von fünfzig Euro.", "Hay una franquicia de cincuenta euros.", "💰", "Es gibt eine Selbstbeteiligung von fünfzig Euro. Das ist normal.", "Hay una franquicia de cincuenta euros. Es normal."),
    ], [
      cz("Ich möchte eine Versicherung ___.", "Quiero contratar un seguro.", ["abschließen", "abwaschen", "abholen", "abreisen"], "abschließen", "Contratar."),
      cz("Was ___ die Versicherung ab?", "¿Qué cubre el seguro?", ["deckt", "isst", "liest", "kocht"], "deckt", "«abdecken»."),
      cz("Im ___ melde ich mich sofort.", "En caso de siniestro aviso de inmediato.", ["Schadensfall", "Garten", "Urlaub", "Zimmer"], "Schadensfall", "Cuando hay daño."),
      cz("Der Beitrag wird monatlich ___.", "La cuota se debita todos los meses.", ["abgebucht", "abgeholt", "abgesagt", "abgereist"], "abgebucht", "Débito."),
      { kind: "build", es: "Quiero dar de baja el contrato", answer: "Ich möchte den Vertrag kündigen", extra: ["Du", "möchtest", "Auto"] },
      { kind: "write", es: "Preguntá qué cubre el seguro.", references: ["Was deckt die Versicherung ab", "Was deckt die Versicherung ab?"] },
      { kind: "dictation", de: "Der Beitrag wird monatlich abgebucht", es: "La cuota se debita todos los meses" },
      { kind: "speak", de: "Es gibt eine Selbstbeteiligung von fünfzig Euro", es: "Hay una franquicia de cincuenta euros" },
    ], "En una agencia de seguros", "Un cliente y una asesora", [
      ["m", "Herr Said", "Guten Tag. Ich möchte eine Versicherung abschließen. Was deckt sie ab?", "Buen día. Quiero contratar un seguro. ¿Qué cubre?"],
      ["f", "Frau Dietz", "Sie deckt Diebstahl und Wasserschäden ab. Es gibt eine Selbstbeteiligung von fünfzig Euro.", "Cubre robo y daños por agua. Hay una franquicia de cincuenta euros."],
      ["m", "Herr Said", "Und der Beitrag?", "¿Y la cuota?"],
      ["f", "Frau Dietz", "Er wird monatlich abgebucht. Im Schadensfall melden Sie sich sofort.", "Se debita todos los meses. En caso de siniestro avise de inmediato."],
    ], [
      ch("¿Qué cubre el seguro?", ["Robo y daños por agua", "Solo incendio", "Nada", "Viajes"], "«Diebstahl und Wasserschäden»"),
      ch("¿Cuánto es la franquicia?", ["Cincuenta euros", "Cinco euros", "Quinientos euros", "No hay"], "«fünfzig Euro»"),
      tf("La cuota se paga una vez al año.", false, "«monatlich»"),
    ], ["Antes de firmar un seguro conviene preguntar por la franquicia y el plazo de baja."], []),
  ], "Sos un/a asesor/a de seguros alemán/a. Tratás de usted. Explicás al usuario qué cubre un seguro, cuánto cuesta por mes y cómo se da de baja.", "Guten Tag! Für welche Versicherung interessieren Sie sich?", "¡Buen día! ¿Qué seguro le interesa?"),

  unit("servicemangel-b1", "Reclamar un mal servicio", "📣", "B1", "Quejarte con claridad y pedir una compensación razonable.", [
    lesson("b1-sm-klage", "Plantear la queja", "Describir qué salió mal y qué esperás.", "😠", [
      v("Ich bin mit dem Service nicht zufrieden.", "No estoy conforme con el servicio.", "😠", "Ich bin mit dem Service nicht zufrieden. Wir haben lange gewartet.", "No estoy conforme con el servicio. Esperamos mucho."),
      v("Das Essen war kalt.", "La comida estaba fría.", "🥶", "Das Essen war kalt. Der Kellner war unfreundlich.", "La comida estaba fría. El mozo fue antipático."),
      v("Die Rechnung stimmt nicht.", "La cuenta no está bien.", "🧾", "Die Rechnung stimmt nicht. Ein Getränk fehlt auf dem Tisch.", "La cuenta no está bien. Falta una bebida en la mesa."),
      v("Ich habe zu viel bezahlt.", "Pagué de más.", "💶", "Ich habe zu viel bezahlt. Ich möchte das Geld zurück.", "Pagué de más. Quiero que me devuelvan el dinero."),
      v("Ich erwarte eine Entschuldigung.", "Espero una disculpa.", "🙏", "Ich erwarte eine Entschuldigung. Das war nicht in Ordnung.", "Espero una disculpa. Eso no estuvo bien."),
      v("Das war leider kein Einzelfall.", "Lamentablemente no fue un caso aislado.", "📉", "Das war leider kein Einzelfall. Es passiert öfter.", "Lamentablemente no fue un caso aislado. Pasa seguido."),
    ], [
      cz("Ich bin mit dem Service nicht ___.", "No estoy conforme con el servicio.", ["zufrieden", "müde", "kalt", "groß"], "zufrieden", "Conforme."),
      cz("Das Essen war ___.", "La comida estaba fría.", ["kalt", "laut", "rund", "jung"], "kalt", "Temperatura."),
      cz("Die ___ stimmt nicht.", "La cuenta no está bien.", ["Rechnung", "Gabel", "Brille", "Tür"], "Rechnung", "Lo que hay que pagar."),
      cz("Ich erwarte eine ___.", "Espero una disculpa.", ["Entschuldigung", "Tomate", "Wolke", "Tasche"], "Entschuldigung", "Pedir perdón."),
      { kind: "build", es: "Pagué de más", answer: "Ich habe zu viel bezahlt", extra: ["Du", "hast", "wenig"] },
      { kind: "write", es: "Decí que la cuenta no está bien.", references: ["Die Rechnung stimmt nicht", "Die Rechnung stimmt nicht."] },
      { kind: "dictation", de: "Das war leider kein Einzelfall", es: "Lamentablemente no fue un caso aislado" },
      { kind: "speak", de: "Ich bin mit dem Service nicht zufrieden", es: "No estoy conforme con el servicio" },
    ], "En un restaurante", "Una clienta y el encargado", [
      ["f", "Frau Aydin", "Entschuldigung. Ich bin mit dem Service nicht zufrieden. Das Essen war kalt.", "Disculpe. No estoy conforme con el servicio. La comida estaba fría."],
      ["m", "Herr Neumann", "Das tut mir leid. Was möchten Sie?", "Lo siento. ¿Qué desea?"],
      ["f", "Frau Aydin", "Die Rechnung stimmt nicht. Ich habe zu viel bezahlt.", "La cuenta no está bien. Pagué de más."],
      ["m", "Herr Neumann", "Ich korrigiere das sofort und entschuldige mich.", "Lo corrijo enseguida y me disculpo."],
    ], [
      ch("¿Cómo estaba la comida?", ["Fría", "Salada", "Quemada", "Cruda"], "«kalt»"),
      ch("¿Qué está mal en la cuenta?", ["Pagó de más", "Pagó de menos", "Falta una firma", "Nada"], "«zu viel bezahlt»"),
      tf("El encargado ignora la queja.", false, "«korrigiere das sofort»"),
    ], ["En una queja B1 conviene describir el hecho, decir qué esperás y mantener un tono cortés."], []),
  ], "Sos un/a encargado/a de restaurante alemán/a. Tratás de usted. Escuchás la queja del usuario, te disculpás y ofrecés corregir la cuenta.", "Guten Abend! Ist alles in Ordnung?", "¡Buenas noches! ¿Está todo en orden?"),
];

const R: Record<string, Lesson> = {
  "defekt-b1": reading("Ein kaputtes Handy", "Leer sobre un reclamo por un celular.", [], [], "In der Elektronikabteilung",
    ["Herr Roth hat sein Handy erst vor zwei Wochen gekauft. Jetzt lässt es sich nicht mehr aufladen. Der Bildschirm ist auch gesprungen, obwohl es nie gefallen ist. Er geht zum Geschäft und zeigt die Rechnung.", "Die Verkäuferin sagt: Die Garantie gilt noch ein Jahr. Herr Roth hätte gern einen Ersatz, denn eine Reparatur dauert lange. Er hat alle Daten gesichert. Am Ende bekommt er ein neues Gerät."],
    ["El señor Roth compró su celular hace solo dos semanas. Ahora ya no se carga. La pantalla también está rota, aunque nunca se cayó. Va a la tienda y muestra la factura.", "La vendedora dice: la garantía rige un año más. El señor Roth quisiera un reemplazo, porque una reparación tarda mucho. Hizo una copia de todos sus datos. Al final recibe un aparato nuevo."],
    [{ type: "choice", q: "¿Cuándo compró el celular?", options: ["Hace dos semanas", "Hace dos años", "Ayer", "Hace diez años"], answer: "Hace dos semanas", why: "«vor zwei Wochen»" },
     { type: "choice", q: "¿Qué muestra en la tienda?", options: ["La factura", "El pasaporte", "Una foto", "Una carta"], answer: "La factura", why: "«Rechnung»" },
     { type: "choice", q: "¿Qué recibe al final?", options: ["Un aparato nuevo", "Nada", "Un cupón", "Una disculpa"], answer: "Un aparato nuevo", why: "«neues Gerät»" },
     { type: "tf", q: "La garantía ya terminó.", answer: false, why: "«noch ein Jahr»" },
     { type: "tf", q: "Herr Roth hizo una copia de sus datos.", answer: true, why: "«Daten gesichert»" },
     { type: "tf", q: "Prefiere una reparación larga.", answer: false, why: "«dauert lange»" }]),
  "ehrenamt-b1": reading("Hilfe fürs Tierheim", "Leer sobre un voluntariado.", [], [], "Zweimal im Monat",
    ["Eva möchte sich ehrenamtlich engagieren, deshalb hilft sie im Tierheim. Sie ist schon seit einem Jahr dabei und kommt zweimal im Monat. Die Arbeit ist unbezahlt, aber sinnvoll, sagt sie. Dabei hat sie viele neue Leute kennengelernt.", "Sie lernt auch, im Team zu arbeiten. Das hilft ihr im Beruf. Ihr Freund Jan hört zu und möchte ebenfalls mitmachen. Am nächsten Wochenende kommt er zum ersten Mal mit."],
    ["Eva quiere comprometerse como voluntaria, por eso ayuda en el refugio de animales. Hace ya un año que participa y va dos veces al mes. El trabajo no se paga, pero tiene sentido, dice. Así conoció a mucha gente nueva.", "También aprende a trabajar en equipo. Eso la ayuda en el trabajo. Su amigo Jan escucha y quiere participar también. El próximo fin de semana viene por primera vez."],
    [{ type: "choice", q: "¿Dónde ayuda Eva?", options: ["En un refugio de animales", "En un hospital", "En una escuela", "En un banco"], answer: "En un refugio de animales", why: "«Tierheim»" },
     { type: "choice", q: "¿Cuántas veces por mes va?", options: ["Dos", "Una", "Diez", "Ninguna"], answer: "Dos", why: "«zweimal im Monat»" },
     { type: "choice", q: "¿Cuándo va Jan por primera vez?", options: ["El próximo fin de semana", "Hoy", "Mañana", "Nunca"], answer: "El próximo fin de semana", why: "«nächsten Wochenende»" },
     { type: "tf", q: "Eva cobra por esta tarea.", answer: false, why: "«unbezahlt»" },
     { type: "tf", q: "Conoció a mucha gente nueva.", answer: true, why: "«neue Leute kennengelernt»" },
     { type: "tf", q: "Jan no quiere participar.", answer: false, why: "«möchte ebenfalls mitmachen»" }]),
  "versicherung-b1": reading("Die richtige Versicherung", "Leer sobre un seguro.", [], [], "Beim Berater",
    ["Herr Said möchte eine Versicherung abschließen. Er fragt: Was deckt sie ab? Die Beraterin sagt: Diebstahl und Wasserschäden. Es gibt eine Selbstbeteiligung von fünfzig Euro.", "Der Beitrag wird monatlich abgebucht. Im Schadensfall muss er sich sofort melden. Herr Said möchte später vielleicht den Vertrag kündigen. Die Beraterin erklärt ihm die Frist."],
    ["El señor Said quiere contratar un seguro. Pregunta: ¿qué cubre? La asesora dice: robo y daños por agua. Hay una franquicia de cincuenta euros.", "La cuota se debita todos los meses. En caso de siniestro debe avisar de inmediato. Quizás más tarde el señor Said quiera dar de baja el contrato. La asesora le explica el plazo."],
    [{ type: "choice", q: "¿Qué cubre el seguro?", options: ["Robo y daños por agua", "Solo viajes", "Nada", "Salud"], answer: "Robo y daños por agua", why: "«Diebstahl und Wasserschäden»" },
     { type: "choice", q: "¿Cuánto es la franquicia?", options: ["Cincuenta euros", "Cinco euros", "Mil euros", "No hay"], answer: "Cincuenta euros", why: "«fünfzig Euro»" },
     { type: "choice", q: "¿Cómo se paga la cuota?", options: ["Se debita por mes", "En efectivo cada año", "No se paga", "Con cheque"], answer: "Se debita por mes", why: "«monatlich abgebucht»" },
     { type: "tf", q: "En caso de siniestro puede esperar.", answer: false, why: "«sofort melden»" },
     { type: "tf", q: "La asesora explica el plazo de baja.", answer: true, why: "«erklärt ihm die Frist»" },
     { type: "tf", q: "El seguro cubre robo.", answer: true, why: "«Diebstahl»" }]),
  "servicemangel-b1": reading("Kalt und falsch berechnet", "Leer sobre una queja en un restaurante.", [], [], "Beim Abendessen",
    ["Frau Aydin isst mit Freunden in einem Restaurant. Das Essen war kalt, und sie ist mit dem Service nicht zufrieden. Am Ende bringt der Kellner die Rechnung. Sie stimmt nicht: Frau Aydin hat zu viel bezahlt.", "Sie spricht mit dem Chef. Sie sagt: Das war leider kein Einzelfall. Sie erwartet eine Entschuldigung. Der Chef entschuldigt sich und korrigiert die Rechnung sofort. Die Gäste bleiben noch ein bisschen."],
    ["La señora Aydin come con amigos en un restaurante. La comida estaba fría y no está conforme con el servicio. Al final el mozo trae la cuenta. No está bien: la señora Aydin pagó de más.", "Habla con el encargado. Dice: lamentablemente no fue un caso aislado. Espera una disculpa. El encargado se disculpa y corrige la cuenta enseguida. Los comensales se quedan un rato más."],
    [{ type: "choice", q: "¿Cómo estaba la comida?", options: ["Fría", "Salada", "Quemada", "Cruda"], answer: "Fría", why: "«kalt»" },
     { type: "choice", q: "¿Qué problema hay con la cuenta?", options: ["Pagó de más", "Pagó de menos", "Faltó una firma", "Nada"], answer: "Pagó de más", why: "«zu viel bezahlt»" },
     { type: "choice", q: "¿Qué hace el encargado?", options: ["Se disculpa y corrige", "La ignora", "Llama a la policía", "Se va"], answer: "Se disculpa y corrige", why: "«entschuldigt sich und korrigiert»" },
     { type: "tf", q: "Frau Aydin está conforme con el servicio.", answer: false, why: "«nicht zufrieden»" },
     { type: "tf", q: "Ella espera una disculpa.", answer: true, why: "«erwartet eine Entschuldigung»" },
     { type: "tf", q: "Los comensales se van enojados.", answer: false, why: "«bleiben noch»" }]),
};

const P: Record<string, Lesson> = {
  "defekt-b1": practice("defecto", "Repasar reclamos por defectos con situaciones nuevas.", [
    pcz("Der Bildschirm ist ___.", "La pantalla está rota.", ["gesprungen", "gelaufen", "gegessen", "gewaschen"], "gesprungen", "Quebrada."),
    pcz("Die ___ gilt noch ein Jahr.", "La garantía rige un año más.", ["Garantie", "Gabel", "Jacke", "Tasche"], "Garantie", "Cobertura."),
    pcz("Ich hätte gern einen ___.", "Quisiera un reemplazo.", ["Ersatz", "Apfel", "Hund", "Stuhl"], "Ersatz", "Otro igual."),
    qz("¿Qué significa «sichern» en «Daten sichern»?", ["hacer copia de seguridad", "borrar", "vender", "perder"], "hacer copia de seguridad", "Guardar copia."),
    { kind: "build", es: "La pantalla está rota", answer: "Der Bildschirm ist gesprungen", extra: ["Die", "sind", "neu"] },
    { kind: "write", es: "Decí que compraste el aparato hace dos semanas.", references: ["Ich habe das Gerät erst vor zwei Wochen gekauft", "Ich habe das Gerät vor zwei Wochen gekauft"] },
    { kind: "dictation", de: "Die Garantie gilt noch ein Jahr", es: "La garantía rige un año más" },
    { kind: "speak", de: "Ich hätte gern einen Ersatz", es: "Quisiera un reemplazo" },
  ], "En el servicio técnico", "Una clienta y un técnico", [
    ["f", "Lea", "Mein Handy lässt sich nicht mehr aufladen. Die Garantie gilt noch.", "Mi celular ya no se carga. La garantía todavía rige."],
    ["m", "Herr Roth", "Haben Sie die Rechnung dabei?", "¿Trae la factura?"],
    ["f", "Lea", "Ja, hier. Ich hätte gern einen Ersatz.", "Sí, aquí. Quisiera un reemplazo."],
    ["m", "Herr Roth", "Das ist möglich. Haben Sie die Daten gesichert?", "Es posible. ¿Hizo copia de los datos?"],
  ], [
    ch("¿Qué problema tiene el celular?", ["No se carga", "No suena", "Se mojó", "Se perdió"], "«nicht mehr aufladen»"),
    ch("¿Qué quiere Lea?", ["Un reemplazo", "Un reembolso", "Una disculpa", "Nada"], "«Ersatz»"),
    tf("El técnico pide los datos guardados.", true, "«Daten gesichert»"),
  ]),
  "ehrenamt-b1": practice("voluntariado", "Repasar voluntariado con situaciones nuevas.", [
    pcz("Ich möchte mich ___ engagieren.", "Quiero comprometerme como voluntario.", ["ehrenamtlich", "täglich", "sofort", "kaum"], "ehrenamtlich", "Sin paga."),
    pcz("Die Arbeit ist ___, aber sinnvoll.", "El trabajo no se paga, pero tiene sentido.", ["unbezahlt", "teuer", "laut", "blau"], "unbezahlt", "Sin sueldo."),
    pcz("Man lernt, im ___ zu arbeiten.", "Se aprende a trabajar en equipo.", ["Team", "Bett", "Schrank", "Wetter"], "Team", "Grupo."),
    qz("¿Qué significa «sinnvoll»?", ["con sentido", "muy caro", "ruidoso", "pesado"], "con sentido", "Útil."),
    { kind: "build", es: "Hace un año que participo", answer: "Ich bin seit einem Jahr dabei", extra: ["Du", "bist", "Monat"] },
    { kind: "write", es: "Decí que ayudás dos veces al mes en el refugio.", references: ["Ich helfe zweimal im Monat im Tierheim", "Ich helfe zweimal pro Monat im Tierheim"] },
    { kind: "dictation", de: "Ich habe dabei viele neue Leute kennengelernt", es: "Conocí a mucha gente nueva así" },
    { kind: "speak", de: "Ich möchte mich ehrenamtlich engagieren", es: "Quiero comprometerme como voluntario" },
  ], "En una reunión", "Una coordinadora y un voluntario", [
    ["f", "Frau Lenz", "Willkommen! Sie möchten sich ehrenamtlich engagieren?", "¡Bienvenido! ¿Quiere comprometerse como voluntario?"],
    ["m", "Herr Said", "Ja. Die Arbeit ist unbezahlt, aber sinnvoll.", "Sí. El trabajo no se paga, pero tiene sentido."],
    ["f", "Frau Lenz", "Man lernt, im Team zu arbeiten. Wir treffen uns zweimal im Monat.", "Se aprende a trabajar en equipo. Nos juntamos dos veces al mes."],
    ["m", "Herr Said", "Das passt gut. Ich bin gern dabei.", "Eso viene bien. Participo con gusto."],
  ], [
    ch("¿Cuántas veces por mes se juntan?", ["Dos", "Una", "Diez", "Ninguna"], "«zweimal im Monat»"),
    ch("¿Cómo es el trabajo?", ["No pagado pero con sentido", "Bien pagado", "Aburrido", "Peligroso"], "«unbezahlt, aber sinnvoll»"),
    tf("Herr Said participa con gusto.", true, "«gern dabei»"),
  ]),
  "versicherung-b1": practice("seguro", "Repasar seguros con situaciones nuevas.", [
    pcz("Ich möchte eine Versicherung ___.", "Quiero contratar un seguro.", ["abschließen", "abwaschen", "abholen", "abreisen"], "abschließen", "Contratar."),
    pcz("Im ___ melde ich mich sofort.", "En caso de siniestro aviso de inmediato.", ["Schadensfall", "Garten", "Urlaub", "Zimmer"], "Schadensfall", "Cuando hay daño."),
    pcz("Der Beitrag wird ___ abgebucht.", "La cuota se debita por mes.", ["monatlich", "gestern", "kalt", "leise"], "monatlich", "Cada mes."),
    qz("¿Qué significa «kündigen»?", ["dar de baja", "firmar", "comprar", "pagar"], "dar de baja", "Terminar un contrato."),
    { kind: "build", es: "¿Qué cubre el seguro?", answer: "Was deckt die Versicherung ab", extra: ["Wer", "decken", "Frist"] },
    { kind: "write", es: "Decí que querés dar de baja el contrato.", references: ["Ich möchte den Vertrag kündigen", "Ich möchte den Vertrag kündigen."] },
    { kind: "dictation", de: "Es gibt eine Selbstbeteiligung von fünfzig Euro", es: "Hay una franquicia de cincuenta euros" },
    { kind: "speak", de: "Ich möchte eine Versicherung abschließen", es: "Quiero contratar un seguro" },
  ], "En la agencia", "Una clienta y un asesor", [
    ["f", "Frau Beck", "Ich möchte eine Versicherung abschließen. Was deckt sie ab?", "Quiero contratar un seguro. ¿Qué cubre?"],
    ["m", "Herr Roth", "Diebstahl und Feuer. Der Beitrag wird monatlich abgebucht.", "Robo e incendio. La cuota se debita por mes."],
    ["f", "Frau Beck", "Und im Schadensfall?", "¿Y en caso de siniestro?"],
    ["m", "Herr Roth", "Sie melden sich sofort bei uns.", "Nos avisa de inmediato."],
  ], [
    ch("¿Qué cubre el seguro?", ["Robo e incendio", "Solo agua", "Nada", "Viajes"], "«Diebstahl und Feuer»"),
    ch("¿Cómo se paga la cuota?", ["Por mes", "Por año", "Nunca", "En efectivo"], "«monatlich»"),
    tf("En caso de siniestro hay que avisar rápido.", true, "«sofort»"),
  ]),
  "servicemangel-b1": practice("queja", "Repasar quejas con situaciones nuevas.", [
    pcz("Ich bin mit dem Service nicht ___.", "No estoy conforme con el servicio.", ["zufrieden", "müde", "kalt", "groß"], "zufrieden", "Conforme."),
    pcz("Die ___ stimmt nicht.", "La cuenta no está bien.", ["Rechnung", "Gabel", "Brille", "Tür"], "Rechnung", "Lo que hay que pagar."),
    pcz("Ich erwarte eine ___.", "Espero una disculpa.", ["Entschuldigung", "Tomate", "Wolke", "Tasche"], "Entschuldigung", "Pedir perdón."),
    qz("¿Qué significa «Einzelfall»?", ["caso aislado", "regla", "ejemplo", "error"], "caso aislado", "Una sola vez."),
    { kind: "build", es: "La comida estaba fría", answer: "Das Essen war kalt", extra: ["Der", "waren", "heiß"] },
    { kind: "write", es: "Decí que pagaste de más.", references: ["Ich habe zu viel bezahlt", "Ich habe zu viel gezahlt"] },
    { kind: "dictation", de: "Ich erwarte eine Entschuldigung", es: "Espero una disculpa" },
    { kind: "speak", de: "Die Rechnung stimmt nicht", es: "La cuenta no está bien" },
  ], "En un hotel", "Una huésped y el recepcionista", [
    ["f", "Frau Dietz", "Ich bin mit dem Service nicht zufrieden. Das Zimmer war schmutzig.", "No estoy conforme con el servicio. El cuarto estaba sucio."],
    ["m", "Herr Neumann", "Das tut mir leid. Was kann ich tun?", "Lo siento. ¿Qué puedo hacer?"],
    ["f", "Frau Dietz", "Die Rechnung stimmt nicht. Ich erwarte eine Entschuldigung.", "La cuenta no está bien. Espero una disculpa."],
    ["m", "Herr Neumann", "Selbstverständlich. Ich korrigiere die Rechnung.", "Por supuesto. Corrijo la cuenta."],
  ], [
    ch("¿Cómo estaba el cuarto?", ["Sucio", "Frío", "Pequeño", "Caro"], "«schmutzig»"),
    ch("¿Qué espera la huésped?", ["Una disculpa", "Un regalo", "Otra habitación", "Nada"], "«Entschuldigung»"),
    tf("El recepcionista corrige la cuenta.", true, "«korrigiere die Rechnung»"),
  ]),
};

const L: Record<string, Lesson> = {
  "defekt-b1": listening("un reclamo largo por un aparato", "Seguir un reclamo largo en una tienda.", "En la tienda", "Un cliente y una empleada", [
    ["m", "Herr Roth", "Guten Tag. Ich habe ein Problem mit meinem Handy.", "Buen día. Tengo un problema con mi celular."],
    ["f", "Frau Beck", "Guten Tag. Was ist denn los?", "Buen día. ¿Qué pasa?"],
    ["m", "Herr Roth", "Es lässt sich nicht mehr aufladen.", "Ya no se carga."],
    ["f", "Frau Beck", "Wann haben Sie das Gerät gekauft?", "¿Cuándo compró el aparato?"],
    ["m", "Herr Roth", "Erst vor zwei Wochen. Hier ist die Rechnung.", "Hace solo dos semanas. Aquí está la factura."],
    ["f", "Frau Beck", "Danke. Die Garantie gilt noch ein Jahr.", "Gracias. La garantía rige un año más."],
    ["m", "Herr Roth", "Der Bildschirm ist auch gesprungen.", "La pantalla también está rota."],
    ["f", "Frau Beck", "Ist das Gerät gefallen?", "¿Se cayó el aparato?"],
    ["m", "Herr Roth", "Nein, nie. Ich hätte gern einen Ersatz.", "No, nunca. Quisiera un reemplazo."],
    ["f", "Frau Beck", "Eine Reparatur dauert etwa eine Woche. Ein Ersatz geht auch.", "Una reparación tarda una semana. Un reemplazo también se puede."],
    ["m", "Herr Roth", "Ich habe alle Daten gesichert. Dann nehme ich den Ersatz.", "Hice una copia de todos mis datos. Entonces tomo el reemplazo."],
    ["f", "Frau Beck", "Gut. Bitte unterschreiben Sie hier.", "Bien. Firme aquí, por favor."],
  ], [
    ch("¿Cuándo compró el celular?", ["Hace dos semanas", "Hace dos años", "Ayer", "Hace diez días"], "«vor zwei Wochen»"),
    ch("¿Cuánto tarda una reparación?", ["Una semana", "Un día", "Un mes", "Un año"], "«eine Woche»"),
    ch("¿Qué elige Herr Roth?", ["El reemplazo", "La reparación", "El reembolso", "Nada"], "«Ersatz»"),
    ch("¿Qué debe hacer al final?", ["Firmar", "Pagar", "Esperar", "Llamar"], "«unterschreiben»"),
    tf("El aparato se cayó.", false, "«Nein, nie»"),
    tf("Herr Roth hizo copia de sus datos.", true, "«Daten gesichert»"),
  ]),
  "ehrenamt-b1": listening("una charla larga sobre voluntariado", "Seguir una charla larga sobre trabajo voluntario.", "En un café", "Dos amigos conversan", [
    ["m", "Jan", "Eva, was machst du am Wochenende?", "Eva, ¿qué hacés el fin de semana?"],
    ["f", "Eva", "Ich helfe im Tierheim. Ich komme zweimal im Monat.", "Ayudo en el refugio de animales. Voy dos veces al mes."],
    ["m", "Jan", "Wie lange machst du das schon?", "¿Hace cuánto lo hacés?"],
    ["f", "Eva", "Seit einem Jahr. Ich bin gern dabei.", "Desde hace un año. Participo con gusto."],
    ["m", "Jan", "Die Arbeit ist doch unbezahlt, oder?", "El trabajo no se paga, ¿no?"],
    ["f", "Eva", "Ja, aber sie ist sinnvoll.", "Sí, pero tiene sentido."],
    ["m", "Jan", "Was gefällt dir daran?", "¿Qué te gusta de eso?"],
    ["f", "Eva", "Ich habe viele neue Leute kennengelernt.", "Conocí a mucha gente nueva."],
    ["m", "Jan", "Und was lernst du dort?", "¿Y qué aprendés allí?"],
    ["f", "Eva", "Man lernt, im Team zu arbeiten. Das hilft im Beruf.", "Se aprende a trabajar en equipo. Eso ayuda en el trabajo."],
    ["m", "Jan", "Ich möchte mich auch ehrenamtlich engagieren.", "Yo también quiero comprometerme como voluntario."],
    ["f", "Eva", "Komm am Samstag mit. Wir freuen uns.", "Vení el sábado. Nos alegramos."],
  ], [
    ch("¿Dónde ayuda Eva?", ["En el refugio de animales", "En un hospital", "En una escuela", "En un banco"], "«Tierheim»"),
    ch("¿Desde cuándo?", ["Desde hace un año", "Desde ayer", "Desde hace diez años", "Nunca"], "«seit einem Jahr»"),
    ch("¿Qué aprende en equipo?", ["A trabajar juntos", "A cocinar", "A conducir", "A cantar"], "«im Team zu arbeiten»"),
    ch("¿Cuándo invita a Jan?", ["El sábado", "Hoy", "El lunes", "Nunca"], "«am Samstag»"),
    tf("El trabajo se paga bien.", false, "«unbezahlt»"),
    tf("Jan quiere sumarse.", true, "«auch ehrenamtlich»"),
  ]),
  "versicherung-b1": listening("una consulta larga de seguros", "Seguir una consulta larga en una agencia de seguros.", "En la agencia", "Un cliente y una asesora", [
    ["f", "Frau Dietz", "Guten Tag, Herr Said. Wie kann ich helfen?", "Buen día, señor Said. ¿Cómo puedo ayudar?"],
    ["m", "Herr Said", "Ich möchte eine Versicherung abschließen.", "Quiero contratar un seguro."],
    ["f", "Frau Dietz", "Für die Wohnung oder für das Auto?", "¿Para el departamento o para el auto?"],
    ["m", "Herr Said", "Für die Wohnung. Was deckt sie ab?", "Para el departamento. ¿Qué cubre?"],
    ["f", "Frau Dietz", "Diebstahl, Feuer und Wasserschäden.", "Robo, incendio y daños por agua."],
    ["m", "Herr Said", "Gibt es eine Selbstbeteiligung?", "¿Hay franquicia?"],
    ["f", "Frau Dietz", "Ja, fünfzig Euro pro Schaden.", "Sí, cincuenta euros por siniestro."],
    ["m", "Herr Said", "Wie hoch ist der Beitrag?", "¿Cuánto es la cuota?"],
    ["f", "Frau Dietz", "Zehn Euro im Monat. Er wird monatlich abgebucht.", "Diez euros por mes. Se debita todos los meses."],
    ["m", "Herr Said", "Und wenn ich den Vertrag kündigen möchte?", "¿Y si quiero dar de baja el contrato?"],
    ["f", "Frau Dietz", "Dann gilt eine Frist von drei Monaten.", "Entonces rige un plazo de tres meses."],
    ["m", "Herr Said", "Gut. Ich überlege es mir bis morgen.", "Bien. Lo pienso hasta mañana."],
  ], [
    ch("¿Qué quiere asegurar?", ["El departamento", "El auto", "Un viaje", "Una moto"], "«für die Wohnung»"),
    ch("¿Cuánto es la franquicia?", ["Cincuenta euros", "Cinco euros", "Mil euros", "No hay"], "«fünfzig Euro»"),
    ch("¿Cuánto es la cuota mensual?", ["Diez euros", "Cien euros", "Un euro", "Gratis"], "«Zehn Euro»"),
    ch("¿Cuál es el plazo de baja?", ["Tres meses", "Un día", "Un año", "No hay"], "«drei Monaten»"),
    tf("Herr Said decide hoy mismo.", false, "«bis morgen»"),
    tf("El seguro cubre robo.", true, "«Diebstahl»"),
  ]),
  "servicemangel-b1": listening("una queja larga en un restaurante", "Seguir una queja larga con el encargado.", "En un restaurante", "Una clienta y el encargado", [
    ["f", "Frau Aydin", "Entschuldigung, kann ich Sie kurz sprechen?", "Disculpe, ¿puedo hablar con usted un momento?"],
    ["m", "Herr Neumann", "Natürlich. Was ist passiert?", "Por supuesto. ¿Qué pasó?"],
    ["f", "Frau Aydin", "Ich bin mit dem Service nicht zufrieden.", "No estoy conforme con el servicio."],
    ["m", "Herr Neumann", "Das tut mir leid. Was war das Problem?", "Lo siento. ¿Cuál fue el problema?"],
    ["f", "Frau Aydin", "Das Essen war kalt, und wir haben lange gewartet.", "La comida estaba fría y esperamos mucho."],
    ["m", "Herr Neumann", "Das ist ärgerlich. Das passiert uns selten.", "Es molesto. Esto nos pasa raramente."],
    ["f", "Frau Aydin", "Das war leider kein Einzelfall. Ich war schon einmal hier.", "Lamentablemente no fue un caso aislado. Ya estuve aquí una vez."],
    ["m", "Herr Neumann", "Das nehme ich ernst. Was erwarten Sie?", "Lo tomo en serio. ¿Qué espera?"],
    ["f", "Frau Aydin", "Eine Entschuldigung. Und die Rechnung stimmt nicht.", "Una disculpa. Y la cuenta no está bien."],
    ["m", "Herr Neumann", "Sie haben zu viel bezahlt? Ich korrigiere das sofort.", "¿Pagó de más? Lo corrijo enseguida."],
    ["f", "Frau Aydin", "Danke. Das ist fair.", "Gracias. Es justo."],
    ["m", "Herr Neumann", "Das Dessert geht aufs Haus. Entschuldigung noch einmal.", "El postre va por cuenta de la casa. Disculpas otra vez."],
  ], [
    ch("¿Cuál fue el problema?", ["Comida fría y espera larga", "Mucha gente", "Mala música", "Un precio alto"], "«kalt … lange gewartet»"),
    ch("¿Qué más reclama?", ["La cuenta", "La mesa", "El menú", "La luz"], "«Rechnung stimmt nicht»"),
    ch("¿Qué ofrece el encargado?", ["El postre gratis", "Un descuento del 100%", "Nada", "Otra mesa"], "«Dessert geht aufs Haus»"),
    ch("¿Qué espera Frau Aydin primero?", ["Una disculpa", "Dinero", "Un regalo", "Otra comida"], "«Entschuldigung»"),
    tf("Era la primera vez de Frau Aydin en el lugar.", false, "«schon einmal hier»"),
    tf("El encargado corrige la cuenta.", true, "«korrigiere das sofort»"),
  ]),
};

const T: Record<string, Lesson> = {
  "defekt-b1": thema("palabras de reclamos técnicos", "🔌", "Sumar palabras de aparatos y reparaciones.", ["Estas palabras aparecen al reclamar por un aparato."], ["Aparatos."], [
    w("das Ladekabel", "el cable de carga", "🔌", "Das Ladekabel ist zu kurz.", "El cable de carga es demasiado corto."),
    w("die Datensicherung", "la copia de seguridad", "💾", "Die Datensicherung dauert zehn Minuten.", "La copia de seguridad lleva diez minutos."),
    w("das Ersatzteil", "el repuesto", "⚙️", "Das Ersatzteil kommt nächste Woche.", "El repuesto llega la semana próxima."),
  ], [
    cz("Das ___ ist zu kurz.", "El cable de carga es demasiado corto.", ["Ladekabel", "Ersatzteil", "Datensicherung", "Gabel"], "Ladekabel", "Para cargar."),
    cz("Die ___ dauert zehn Minuten.", "La copia de seguridad lleva diez minutos.", ["Datensicherung", "Ladekabel", "Ersatzteil", "Suppe"], "Datensicherung", "Backup."),
    { kind: "build", es: "El repuesto llega la semana próxima", answer: "Das Ersatzteil kommt nächste Woche", extra: ["Der", "kommen", "gestern"] },
    { kind: "write", es: "Decí que el cable de carga es demasiado corto.", references: ["Das Ladekabel ist zu kurz", "Das Ladekabel ist zu kurz."] },
    { kind: "dictation", de: "Die Datensicherung dauert zehn Minuten", es: "La copia de seguridad lleva diez minutos" },
  ], "En el taller", "Dos personas hablan", [
    ["f", "Lea", "Das Ladekabel ist zu kurz.", "El cable de carga es demasiado corto."],
    ["m", "Herr Roth", "Das Ersatzteil kommt nächste Woche. Die Datensicherung dauert zehn Minuten.", "El repuesto llega la semana próxima. La copia de seguridad lleva diez minutos."],
    ["f", "Lea", "Gut, dann komme ich wieder.", "Bien, entonces vuelvo."],
  ], [
    ch("¿Cómo es el cable?", ["Demasiado corto", "Demasiado largo", "Roto", "Nuevo"], "«zu kurz»"),
    ch("¿Cuándo llega el repuesto?", ["La semana próxima", "Hoy", "Ayer", "Nunca"], "«nächste Woche»"),
    tf("Lea vuelve más tarde.", true, "«komme ich wieder»"),
  ]),
  "ehrenamt-b1": thema("palabras de compromiso", "🤲", "Sumar palabras de voluntariado.", ["Estas palabras aparecen al hablar de ayudar."], ["Voluntariado."], [
    w("die Freiwilligenarbeit", "el trabajo voluntario", "🙌", "Die Freiwilligenarbeit macht mir Freude.", "El trabajo voluntario me da alegría."),
    w("der Einsatzort", "el lugar de trabajo voluntario", "📍", "Der Einsatzort liegt am Stadtrand.", "El lugar de trabajo voluntario queda en las afueras."),
    w("die Aufwandsentschädigung", "el reembolso de gastos", "💶", "Die Aufwandsentschädigung beträgt dreißig Euro.", "El reembolso de gastos es de treinta euros."),
  ], [
    cz("Die ___ macht mir Freude.", "El trabajo voluntario me da alegría.", ["Freiwilligenarbeit", "Aufwandsentschädigung", "Einsatzort", "Gabel"], "Freiwilligenarbeit", "Ayudar sin sueldo."),
    cz("Der ___ liegt am Stadtrand.", "El lugar de trabajo voluntario queda en las afueras.", ["Einsatzort", "Freiwilligenarbeit", "Aufwandsentschädigung", "Suppe"], "Einsatzort", "Dónde se ayuda."),
    { kind: "build", es: "El reembolso de gastos es de treinta euros", answer: "Die Aufwandsentschädigung beträgt dreißig Euro", extra: ["Der", "betragen", "zehn"] },
    { kind: "write", es: "Decí que el trabajo voluntario te da alegría.", references: ["Die Freiwilligenarbeit macht mir Freude", "Die Freiwilligenarbeit macht mir Freude."] },
    { kind: "dictation", de: "Der Einsatzort liegt am Stadtrand", es: "El lugar de trabajo voluntario queda en las afueras" },
  ], "En el refugio", "Dos voluntarios conversan", [
    ["f", "Eva", "Die Freiwilligenarbeit macht mir Freude.", "El trabajo voluntario me da alegría."],
    ["m", "Jan", "Der Einsatzort liegt am Stadtrand. Die Aufwandsentschädigung beträgt dreißig Euro.", "El lugar de trabajo voluntario queda en las afueras. El reembolso de gastos es de treinta euros."],
    ["f", "Eva", "Das hilft bei den Fahrtkosten.", "Eso ayuda con los gastos del viaje."],
  ], [
    ch("¿Dónde queda el lugar?", ["En las afueras", "En el centro", "En el campo", "En otra ciudad"], "«Stadtrand»"),
    ch("¿Cuánto es el reembolso?", ["Treinta euros", "Diez euros", "Cien euros", "Nada"], "«dreißig Euro»"),
    tf("El reembolso ayuda con el viaje.", true, "«Fahrtkosten»"),
  ]),
  "versicherung-b1": thema("palabras de seguros", "📑", "Sumar palabras de contratos de seguro.", ["Estas palabras aparecen al contratar un seguro."], ["Seguros."], [
    w("die Deckungssumme", "la suma asegurada", "🔢", "Die Deckungssumme steht auf dem Vertrag.", "La suma asegurada figura en el contrato."),
    w("die Vertragsbedingung", "la condición del contrato", "📜", "Die Vertragsbedingung ist klar formuliert.", "La condición del contrato está bien formulada."),
    w("der Versicherungsschutz", "la cobertura del seguro", "🛡️", "Der Versicherungsschutz gilt weltweit.", "La cobertura del seguro rige en todo el mundo."),
  ], [
    cz("Die ___ steht auf dem Vertrag.", "La suma asegurada figura en el contrato.", ["Deckungssumme", "Vertragsbedingung", "Versicherungsschutz", "Gabel"], "Deckungssumme", "Monto cubierto."),
    cz("Der ___ gilt weltweit.", "La cobertura del seguro rige en todo el mundo.", ["Versicherungsschutz", "Deckungssumme", "Vertragsbedingung", "Suppe"], "Versicherungsschutz", "Protección."),
    { kind: "build", es: "La condición del contrato está bien formulada", answer: "Die Vertragsbedingung ist klar formuliert", extra: ["Der", "sind", "unklar"] },
    { kind: "write", es: "Decí que la cobertura rige en todo el mundo.", references: ["Der Versicherungsschutz gilt weltweit", "Der Versicherungsschutz gilt weltweit."] },
    { kind: "dictation", de: "Die Deckungssumme steht auf dem Vertrag", es: "La suma asegurada figura en el contrato" },
  ], "En la agencia", "Dos colegas leen un contrato", [
    ["f", "Frau Dietz", "Die Deckungssumme steht auf dem Vertrag.", "La suma asegurada figura en el contrato."],
    ["m", "Herr Said", "Die Vertragsbedingung ist klar formuliert. Der Versicherungsschutz gilt weltweit.", "La condición del contrato está bien formulada. La cobertura del seguro rige en todo el mundo."],
    ["f", "Frau Dietz", "Dann können wir unterschreiben.", "Entonces podemos firmar."],
  ], [
    ch("¿Dónde figura la suma asegurada?", ["En el contrato", "En la puerta", "En el celular", "En la calle"], "«auf dem Vertrag»"),
    ch("¿Dónde rige la cobertura?", ["En todo el mundo", "Solo en Alemania", "Solo en la casa", "En ningún lado"], "«weltweit»"),
    tf("Pueden firmar.", true, "«unterschreiben»"),
  ]),
  "servicemangel-b1": thema("palabras de servicio", "📞", "Sumar palabras de atención al cliente.", ["Estas palabras aparecen al quejarse por un servicio."], ["Servicio."], [
    w("die Kulanz", "la buena voluntad comercial", "🤝", "Die Kulanz der Firma war groß.", "La buena voluntad comercial de la empresa fue grande."),
    w("die Gutschrift", "el crédito a favor", "💳", "Die Gutschrift kommt per E-Mail.", "El crédito a favor llega por correo electrónico."),
    w("die Antwortzeit", "el tiempo de respuesta", "⏳", "Die Antwortzeit betrug eine Woche.", "El tiempo de respuesta fue de una semana."),
  ], [
    cz("Die ___ der Firma war groß.", "La buena voluntad comercial de la empresa fue grande.", ["Kulanz", "Gutschrift", "Antwortzeit", "Gabel"], "Kulanz", "Ceder al cliente."),
    cz("Die ___ betrug eine Woche.", "El tiempo de respuesta fue de una semana.", ["Antwortzeit", "Kulanz", "Gutschrift", "Suppe"], "Antwortzeit", "Cuánto tardaron en contestar."),
    { kind: "build", es: "El crédito a favor llega por correo electrónico", answer: "Die Gutschrift kommt per E-Mail", extra: ["Der", "kommen", "Post"] },
    { kind: "write", es: "Decí que el tiempo de respuesta fue de una semana.", references: ["Die Antwortzeit betrug eine Woche", "Die Antwortzeit war eine Woche"] },
    { kind: "dictation", de: "Die Kulanz der Firma war groß", es: "La buena voluntad comercial de la empresa fue grande" },
  ], "Por teléfono", "Dos colegas comentan", [
    ["f", "Lea", "Die Antwortzeit betrug eine Woche.", "El tiempo de respuesta fue de una semana."],
    ["m", "Tom", "Die Kulanz der Firma war groß. Die Gutschrift kommt per E-Mail.", "La buena voluntad comercial de la empresa fue grande. El crédito a favor llega por correo electrónico."],
    ["f", "Lea", "Dann bin ich zufrieden.", "Entonces estoy conforme."],
  ], [
    ch("¿Cuánto tardaron en responder?", ["Una semana", "Un minuto", "Un año", "Nada"], "«eine Woche»"),
    ch("¿Cómo llega el crédito?", ["Por correo electrónico", "Por carta", "En persona", "No llega"], "«per E-Mail»"),
    tf("Lea queda conforme.", true, "«zufrieden»"),
  ]),
};

const F = {
  "defekt-b1": { prompt: "Escribí un reclamo por un aparato defectuoso: qué compraste y cuándo, qué falla, que está en garantía y qué pedís (reparación o cambio).", focus: ["Ich habe das Gerät erst vor … gekauft / Mein Handy lässt sich nicht mehr aufladen", "Die Garantie gilt noch …", "Ich hätte gern einen Ersatz / Ich habe alle Daten gesichert"], minSentences: 6 },
  "ehrenamt-b1": { prompt: "Escribí sobre un trabajo voluntario que hacés o te gustaría hacer: dónde, con qué frecuencia, qué aprendés y por qué vale la pena.", focus: ["Ich möchte mich ehrenamtlich engagieren / Ich helfe zweimal im Monat …", "Die Arbeit ist unbezahlt, aber sinnvoll", "Man lernt, im Team zu arbeiten / Ich habe dabei … kennengelernt"], minSentences: 6 },
  "versicherung-b1": { prompt: "Escribí una consulta a una aseguradora: qué querés asegurar, qué preguntás sobre cobertura, franquicia y cuota, y cómo se da de baja.", focus: ["Ich möchte eine Versicherung abschließen / Was deckt die Versicherung ab?", "Es gibt eine Selbstbeteiligung von … / Der Beitrag wird monatlich abgebucht", "Im Schadensfall melde ich mich sofort / Ich möchte den Vertrag kündigen"], minSentences: 6 },
  "servicemangel-b1": { prompt: "Escribí una queja por un mal servicio: qué pasó, qué salió mal con la cuenta, qué esperás y por qué no fue un caso aislado.", focus: ["Ich bin mit dem Service nicht zufrieden / Das Essen war kalt", "Die Rechnung stimmt nicht / Ich habe zu viel bezahlt", "Ich erwarte eine Entschuldigung / Das war leider kein Einzelfall"], minSentences: 6 },
};

export const PACK_LEBEN_27: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
