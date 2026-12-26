// B1: medio ambiente cotidiano, problemas de alquiler, cambios y garantía, reseñas de películas.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("umwelt-b1", "Cuidar el medio ambiente", "🌱", "B1", "Hablar de hábitos ecológicos y proponer acciones concretas.", [
    lesson("b1-um-alltag", "Hábitos ecológicos", "Contar qué hacés y qué se debería hacer.", "♻️", [
      v("Der Klimawandel betrifft uns alle.", "El cambio climático nos afecta a todos.", "🌍", "Der Klimawandel betrifft uns alle. Wir müssen handeln.", "El cambio climático nos afecta a todos. Tenemos que actuar."),
      v("Jeder kann einen Beitrag leisten.", "Cada uno puede hacer su aporte.", "🤝", "Jeder kann einen Beitrag leisten. Schon kleine Schritte helfen.", "Cada uno puede hacer su aporte. Ya los pasos pequeños ayudan."),
      v("Wir sollten weniger Plastik verwenden.", "Deberíamos usar menos plástico.", "🛍️", "Wir sollten weniger Plastik verwenden. Eine Stofftasche reicht.", "Deberíamos usar menos plástico. Una bolsa de tela alcanza."),
      v("Das ist auf lange Sicht nicht tragbar.", "A largo plazo eso no es sostenible.", "⏳", "Das ist auf lange Sicht nicht tragbar. Die Preise steigen.", "A largo plazo eso no es sostenible. Los precios suben."),
      v("Ich fahre lieber mit dem Fahrrad.", "Prefiero ir en bicicleta.", "🚲", "Ich fahre lieber mit dem Fahrrad. Das ist gesund.", "Prefiero ir en bicicleta. Es sano."),
      v("Wir sollten Energie sparen.", "Deberíamos ahorrar energía.", "💡", "Wir sollten Energie sparen. Das Licht kann aus sein.", "Deberíamos ahorrar energía. La luz puede estar apagada."),
    ], [
      cz("Der Klimawandel ___ uns alle.", "El cambio climático nos afecta a todos.", ["betrifft", "isst", "geht", "liest"], "betrifft", "«betreffen»."),
      cz("Jeder kann einen ___ leisten.", "Cada uno puede hacer su aporte.", ["Beitrag", "Schrank", "Garten", "Tisch"], "Beitrag", "Aporte."),
      cz("Wir sollten weniger ___ verwenden.", "Deberíamos usar menos plástico.", ["Plastik", "Wasser", "Brot", "Zeit"], "Plastik", "Material."),
      cz("Ich fahre ___ mit dem Fahrrad.", "Prefiero ir en bicicleta.", ["lieber", "kaum", "nie", "morgen"], "lieber", "Preferencia."),
      { kind: "build", es: "Deberíamos ahorrar energía", answer: "Wir sollten Energie sparen", extra: ["Ihr", "sollen", "Plastik"] },
      { kind: "write", es: "Decí que cada uno puede hacer su aporte.", references: ["Jeder kann einen Beitrag leisten", "Jeder kann seinen Beitrag leisten"] },
      { kind: "dictation", de: "Das ist auf lange Sicht nicht tragbar", es: "A largo plazo eso no es sostenible" },
      { kind: "speak", de: "Der Klimawandel betrifft uns alle", es: "El cambio climático nos afecta a todos" },
    ], "En una charla", "Dos amigos hablan de ecología", [
      ["f", "Eva", "Der Klimawandel betrifft uns alle. Jeder kann einen Beitrag leisten.", "El cambio climático nos afecta a todos. Cada uno puede hacer su aporte."],
      ["m", "Jan", "Stimmt. Ich fahre lieber mit dem Fahrrad.", "Es cierto. Yo prefiero ir en bicicleta."],
      ["f", "Eva", "Wir sollten auch weniger Plastik verwenden.", "También deberíamos usar menos plástico."],
      ["m", "Jan", "Ja, das ist auf lange Sicht nicht tragbar.", "Sí, a largo plazo eso no es sostenible."],
    ], [
      ch("¿Qué prefiere Jan?", ["Ir en bicicleta", "Ir en auto", "Ir a pie", "Ir en bus"], "«mit dem Fahrrad»"),
      ch("¿Qué deberían usar menos?", ["Plástico", "Agua", "Luz", "Papel"], "«weniger Plastik»"),
      tf("Eva piensa que nadie puede aportar.", false, "«Jeder kann einen Beitrag leisten»"),
    ], ["Para opinar sobre ecología en B1 usá «sollten» para proponer y «auf lange Sicht» para argumentar."], []),
  ], "Sos un/a amigo/a alemán/a preocupado/a por el medio ambiente. Tuteás (du). Preguntás qué hace el usuario por el planeta y proponés acciones simples.", "Hallo! Was machst du für die Umwelt?", "¡Hola! ¿Qué hacés por el medio ambiente?"),

  unit("mieten-b1", "Problemas de alquiler", "🏠", "B1", "Reclamar defectos y negociar con el propietario.", [
    lesson("b1-mi-maengel", "Defectos y reclamos", "Pedir una reparación o una rebaja del alquiler.", "🛠️", [
      v("Die Wohnung hat Mängel.", "El departamento tiene defectos.", "🏚️", "Die Wohnung hat Mängel. Das Dach ist undicht.", "El departamento tiene defectos. El techo tiene goteras."),
      v("Der Vermieter muss das reparieren.", "El propietario debe repararlo.", "🔧", "Der Vermieter muss das reparieren. So steht es im Vertrag.", "El propietario debe repararlo. Así dice el contrato."),
      v("Ich möchte die Miete mindern.", "Quisiera reducir el alquiler.", "💶", "Ich möchte die Miete mindern. Die Heizung geht nicht.", "Quisiera reducir el alquiler. La calefacción no anda."),
      v("Ich habe die Kaution bezahlt.", "Pagué el depósito.", "💰", "Ich habe die Kaution bezahlt. Ich habe die Quittung.", "Pagué el depósito. Tengo el recibo."),
      v("Ich habe den Mangel schriftlich gemeldet.", "Informé el defecto por escrito.", "📝", "Ich habe den Mangel schriftlich gemeldet. Es gab keine Antwort.", "Informé el defecto por escrito. No hubo respuesta."),
      v("Wann kommt der Handwerker?", "¿Cuándo viene el técnico?", "👷", "Wann kommt der Handwerker? Ich warte seit Tagen.", "¿Cuándo viene el técnico? Espero hace días."),
    ], [
      cz("Die Wohnung hat ___.", "El departamento tiene defectos.", ["Mängel", "Gäste", "Bäume", "Hunde"], "Mängel", "Defectos."),
      cz("Der Vermieter muss das ___.", "El propietario debe repararlo.", ["reparieren", "essen", "lesen", "waschen"], "reparieren", "Arreglar."),
      cz("Ich möchte die Miete ___.", "Quisiera reducir el alquiler.", ["mindern", "essen", "lesen", "waschen"], "mindern", "Reducir."),
      cz("Ich habe die ___ bezahlt.", "Pagué el depósito.", ["Kaution", "Gabel", "Jacke", "Tasche"], "Kaution", "Depósito."),
      { kind: "build", es: "¿Cuándo viene el técnico?", answer: "Wann kommt der Handwerker", extra: ["Wer", "kommen", "Hausmeister"] },
      { kind: "write", es: "Decí que informaste el defecto por escrito.", references: ["Ich habe den Mangel schriftlich gemeldet", "Ich habe den Mangel schriftlich gemeldet."] },
      { kind: "dictation", de: "Der Vermieter muss das reparieren", es: "El propietario debe repararlo" },
      { kind: "speak", de: "Ich möchte die Miete mindern", es: "Quisiera reducir el alquiler" },
    ], "Una llamada", "Un inquilino y una propietaria", [
      ["m", "Herr Said", "Guten Tag, Frau Keller. Die Wohnung hat Mängel. Die Heizung funktioniert nicht richtig.", "Buen día, señora Keller. El departamento tiene defectos. La calefacción no funciona bien."],
      ["f", "Frau Keller", "Haben Sie den Mangel schriftlich gemeldet?", "¿Informó el defecto por escrito?"],
      ["m", "Herr Said", "Ja. Wann kommt der Handwerker? Sonst möchte ich die Miete mindern.", "Sí. ¿Cuándo viene el técnico? Si no, quisiera reducir el alquiler."],
      ["f", "Frau Keller", "Er kommt am Mittwoch. Ich bitte um Geduld.", "Viene el miércoles. Pido paciencia."],
    ], [
      ch("¿Qué problema tiene el departamento?", ["La calefacción no funciona bien", "El techo", "Las ventanas", "El baño"], "«Heizung»"),
      ch("¿Cuándo viene el técnico?", ["El miércoles", "Hoy", "El lunes", "El viernes"], "«am Mittwoch»"),
      tf("Herr Said ya redujo el alquiler.", false, "«möchte … mindern»"),
    ], ["En Alemania se debe avisar al propietario por escrito antes de reducir el alquiler."], []),
  ], "Sos un/a propietario/a alemán/a. Tratás de usted. El usuario reclama un defecto; preguntás si lo informó por escrito y proponés una fecha de reparación.", "Guten Tag! Was kann ich für Sie tun?", "¡Buen día! ¿Qué puedo hacer por usted?"),

  unit("umtausch-b1", "Cambios y garantía", "🧾", "B1", "Cambiar o devolver un producto defectuoso y hacer valer la garantía.", [
    lesson("b1-ut-garantie", "Reclamar un producto", "Pedir un cambio o un arreglo con el comprobante.", "🛒", [
      v("Die Ware ist defekt.", "La mercadería está defectuosa.", "📦", "Die Ware ist defekt. Der Bildschirm bleibt schwarz.", "La mercadería está defectuosa. La pantalla queda negra."),
      v("Ich möchte das Gerät umtauschen.", "Quisiera cambiar el aparato.", "🔄", "Ich möchte das Gerät umtauschen. Es funktioniert nicht.", "Quisiera cambiar el aparato. No funciona."),
      v("Ich habe den Kassenbon nicht mehr.", "Ya no tengo el ticket.", "🧾", "Ich habe den Kassenbon nicht mehr. Ich habe aber die Karte.", "Ya no tengo el ticket. Pero tengo la tarjeta."),
      v("Die Garantie läuft noch.", "La garantía sigue vigente.", "🛡️", "Die Garantie läuft noch. Sie gilt zwei Jahre.", "La garantía sigue vigente. Vale dos años."),
      v("Ich verlange eine Reparatur oder einen Ersatz.", "Exijo una reparación o un reemplazo.", "🔧", "Ich verlange eine Reparatur oder einen Ersatz. Das ist mein Recht.", "Exijo una reparación o un reemplazo. Es mi derecho."),
      v("Ich möchte das Geld zurück.", "Quisiera que me devuelvan el dinero.", "💶", "Ich möchte das Geld zurück. Ich bin nicht zufrieden.", "Quisiera que me devuelvan el dinero. No estoy conforme."),
    ], [
      cz("Die Ware ist ___.", "La mercadería está defectuosa.", ["defekt", "frisch", "billig", "neu"], "defekt", "Roto."),
      cz("Ich möchte das Gerät ___.", "Quisiera cambiar el aparato.", ["umtauschen", "essen", "lesen", "waschen"], "umtauschen", "Cambiar."),
      cz("Die ___ läuft noch.", "La garantía sigue vigente.", ["Garantie", "Gabel", "Jacke", "Tasche"], "Garantie", "Cobertura."),
      cz("Ich ___ eine Reparatur oder einen Ersatz.", "Exijo una reparación o un reemplazo.", ["verlange", "esse", "lese", "wasche"], "verlange", "Pedir."),
      { kind: "build", es: "Ya no tengo el ticket", answer: "Ich habe den Kassenbon nicht mehr", extra: ["Du", "hast", "Garantie"] },
      { kind: "write", es: "Pedí que te devuelvan el dinero.", references: ["Ich möchte das Geld zurück", "Ich möchte mein Geld zurück"] },
      { kind: "dictation", de: "Die Garantie läuft noch", es: "La garantía sigue vigente" },
      { kind: "speak", de: "Die Ware ist defekt", es: "La mercadería está defectuosa" },
    ], "En la tienda", "Un cliente y una vendedora", [
      ["m", "Herr Roth", "Guten Tag. Die Ware ist defekt. Ich möchte das Gerät umtauschen.", "Buen día. La mercadería está defectuosa. Quisiera cambiar el aparato."],
      ["f", "Frau Beck", "Haben Sie den Kassenbon?", "¿Tiene el ticket?"],
      ["m", "Herr Roth", "Leider nicht mehr, aber die Garantie läuft noch.", "Lamentablemente ya no, pero la garantía sigue vigente."],
      ["f", "Frau Beck", "Mit der Karte geht es. Ich gebe Ihnen einen Ersatz.", "Con la tarjeta se puede. Le doy un reemplazo."],
    ], [
      ch("¿Qué problema tiene el aparato?", ["Está defectuoso", "Es viejo", "Es caro", "Es grande"], "«defekt»"),
      ch("¿Qué no tiene el cliente?", ["El ticket", "La garantía", "El aparato", "La tarjeta"], "«Kassenbon»"),
      tf("La vendedora le da un reemplazo.", true, "«einen Ersatz»"),
    ], ["En la UE tenés garantía legal de dos años: pedí reparación o reemplazo."], []),
  ], "Sos un/a vendedor/a alemán/a. Tratás de usted. El usuario trae un producto defectuoso; pedís el ticket, revisás la garantía y ofrecés reparar o cambiar.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buen día! ¿En qué puedo ayudarle?"),

  unit("film-b1", "Opinar sobre una película", "🎬", "B1", "Recomendar o criticar una película con razones.", [
    lesson("b1-fi-kritik", "Reseñas breves", "Dar tu opinión sobre una película o un libro.", "🍿", [
      v("Der Film ist sehenswert.", "La película vale la pena.", "🎬", "Der Film ist sehenswert. Die Bilder sind schön.", "La película vale la pena. Las imágenes son hermosas."),
      v("Ich würde ihn weiterempfehlen.", "Se la recomendaría a otros.", "👍", "Ich würde ihn weiterempfehlen. Besonders am Wochenende.", "Se la recomendaría a otros. Especialmente el fin de semana."),
      v("Die Schauspieler waren überzeugend.", "Los actores fueron convincentes.", "🎭", "Die Schauspieler waren überzeugend. Besonders die Hauptrolle.", "Los actores fueron convincentes. Especialmente el papel principal."),
      v("Das Ende war vorhersehbar.", "El final era previsible.", "🔮", "Das Ende war vorhersehbar. Ich wusste es früh.", "El final era previsible. Lo supe temprano."),
      v("Das Buch hat mich gefesselt.", "El libro me atrapó.", "📖", "Das Buch hat mich gefesselt. Ich konnte nicht aufhören.", "El libro me atrapó. No podía parar."),
      v("Die Kritik war sehr positiv.", "La crítica fue muy positiva.", "📰", "Die Kritik war sehr positiv. Alle loben den Film.", "La crítica fue muy positiva. Todos elogian la película."),
    ], [
      cz("Der Film ist ___.", "La película vale la pena.", ["sehenswert", "essbar", "tragbar", "trinkbar"], "sehenswert", "Vale verla."),
      cz("Ich würde ihn ___.", "Se la recomendaría a otros.", ["weiterempfehlen", "weiteressen", "weiterlesen", "weiterlaufen"], "weiterempfehlen", "Recomendar."),
      cz("Die Schauspieler waren ___.", "Los actores fueron convincentes.", ["überzeugend", "essbar", "tragbar", "billig"], "überzeugend", "Creíbles."),
      cz("Das Ende war ___.", "El final era previsible.", ["vorhersehbar", "essbar", "tragbar", "trinkbar"], "vorhersehbar", "Se sabía."),
      { kind: "build", es: "El libro me atrapó", answer: "Das Buch hat mich gefesselt", extra: ["Der", "haben", "dich"] },
      { kind: "write", es: "Decí que la crítica fue muy positiva.", references: ["Die Kritik war sehr positiv", "Die Kritik war sehr positiv."] },
      { kind: "dictation", de: "Die Schauspieler waren überzeugend", es: "Los actores fueron convincentes" },
      { kind: "speak", de: "Der Film ist sehenswert", es: "La película vale la pena" },
    ], "Después del cine", "Dos amigos comentan", [
      ["f", "Eva", "Der Film ist sehenswert. Die Schauspieler waren überzeugend.", "La película vale la pena. Los actores fueron convincentes."],
      ["m", "Jan", "Ja, aber das Ende war vorhersehbar.", "Sí, pero el final era previsible."],
      ["f", "Eva", "Die Kritik war sehr positiv. Ich würde ihn weiterempfehlen.", "La crítica fue muy positiva. Se la recomendaría a otros."],
      ["m", "Jan", "Das sehe ich auch so.", "Yo opino igual."],
    ], [
      ch("¿Qué elogia Eva?", ["A los actores", "El final", "El precio", "La música"], "«Schauspieler»"),
      ch("¿Qué critica Jan?", ["El final previsible", "Los actores", "La música", "La duración"], "«vorhersehbar»"),
      tf("La crítica fue negativa.", false, "«sehr positiv»"),
    ], ["Una buena reseña B1: una opinión, una razón y una recomendación."], []),
  ], "Sos un/a amigo/a alemán/a cinéfilo/a. Tuteás (du). Preguntás qué película o libro vio el usuario, pedís su opinión con razones y le preguntás si lo recomienda.", "Hallo! Welchen Film hast du zuletzt gesehen?", "¡Hola! ¿Qué película viste últimamente?"),
];

const R: Record<string, Lesson> = {
  "umwelt-b1": reading("Ein Beitrag für die Umwelt", "Leer sobre hábitos ecológicos.", [], [], "Kleine Schritte",
    ["Eva und Jan sprechen über den Klimawandel. Er betrifft uns alle, sagt Eva. Jeder kann einen Beitrag leisten. Jan fährt lieber mit dem Fahrrad als mit dem Auto. Das ist gesund und gut für die Luft.", "Eva findet, wir sollten weniger Plastik verwenden und Energie sparen. Jan sagt: Das ist auf lange Sicht nicht tragbar, wenn alle so viel Müll machen. Am Ende kaufen beide eine Stofftasche und nehmen sie jeden Tag mit."],
    ["Eva y Jan hablan del cambio climático. Nos afecta a todos, dice Eva. Cada uno puede hacer su aporte. Jan prefiere ir en bicicleta que en auto. Es sano y bueno para el aire.", "Eva opina que deberíamos usar menos plástico y ahorrar energía. Jan dice: a largo plazo no es sostenible si todos producen tanta basura. Al final ambos compran una bolsa de tela y la llevan todos los días."],
    [{ type: "choice", q: "¿De qué hablan?", options: ["Del cambio climático", "Del trabajo", "De la comida", "De los viajes"], answer: "Del cambio climático", why: "«Klimawandel»" },
     { type: "choice", q: "¿Qué prefiere Jan?", options: ["La bicicleta", "El auto", "El bus", "Caminar"], answer: "La bicicleta", why: "«lieber mit dem Fahrrad»" },
     { type: "choice", q: "¿Qué compran al final?", options: ["Una bolsa de tela", "Un auto", "Una bicicleta", "Plástico"], answer: "Una bolsa de tela", why: "«Stofftasche»" },
     { type: "tf", q: "Eva cree que nadie puede aportar.", answer: false, why: "«Jeder kann einen Beitrag leisten»" },
     { type: "tf", q: "Jan cree que producir basura es sostenible.", answer: false, why: "«nicht tragbar»" },
     { type: "tf", q: "La bicicleta es sana.", answer: true, why: "«gesund»" }]),
  "mieten-b1": reading("Ärger mit der Wohnung", "Leer un reclamo de alquiler.", [], [], "Die Heizung fehlt",
    ["Herr Said wohnt seit einem Jahr in einer Wohnung. Die Wohnung hat Mängel: Die Heizung funktioniert nicht richtig, und im Bad gibt es Feuchtigkeit. Er hat die Mängel schriftlich gemeldet. Es gab keine Antwort.", "Er ruft Frau Keller an und fragt: Wann kommt der Handwerker? Sonst möchte ich die Miete mindern. Frau Keller verspricht, dass er am Mittwoch kommt. Herr Said bleibt höflich, aber er bleibt auch bei seinem Recht."],
    ["El señor Said vive desde hace un año en un departamento. El departamento tiene defectos: la calefacción no funciona bien y en el baño hay humedad. Informó los defectos por escrito. No hubo respuesta.", "Llama a la señora Keller y pregunta: ¿cuándo viene el técnico? Si no, quisiera reducir el alquiler. La señora Keller promete que viene el miércoles. El señor Said se mantiene cortés, pero también firme en su derecho."],
    [{ type: "choice", q: "¿Qué defectos tiene el departamento?", options: ["Calefacción y humedad", "Techo y puerta", "Ventanas y piso", "Cocina y balcón"], answer: "Calefacción y humedad", why: "«Heizung … Feuchtigkeit»" },
     { type: "choice", q: "¿Cuándo viene el técnico?", options: ["El miércoles", "Hoy", "El lunes", "El viernes"], answer: "El miércoles", why: "«am Mittwoch»" },
     { type: "choice", q: "¿Qué amenaza hacer Herr Said?", options: ["Reducir el alquiler", "Mudarse", "Llamar a un abogado", "Ir a la policía"], answer: "Reducir el alquiler", why: "«Miete mindern»" },
     { type: "tf", q: "Herr Said informó por escrito.", answer: true, why: "«schriftlich gemeldet»" },
     { type: "tf", q: "Frau Keller se niega a ayudar.", answer: false, why: "«verspricht»" },
     { type: "tf", q: "Herr Said es descortés.", answer: false, why: "«bleibt höflich»" }]),
  "umtausch-b1": reading("Ein defektes Gerät", "Leer un reclamo de producto.", [], [], "Mit oder ohne Kassenbon",
    ["Herr Roth hat ein neues Gerät gekauft. Die Ware ist defekt: Der Bildschirm bleibt schwarz. Er geht ins Geschäft und sagt: Ich möchte das Gerät umtauschen. Die Verkäuferin fragt nach dem Kassenbon.", "Leider hat Herr Roth den Kassenbon nicht mehr. Aber die Garantie läuft noch, und er hat die Karte. Die Verkäuferin gibt ihm einen Ersatz. Er bedankt sich und geht zufrieden nach Hause."],
    ["El señor Roth compró un aparato nuevo. La mercadería está defectuosa: la pantalla queda negra. Va a la tienda y dice: quisiera cambiar el aparato. La vendedora pide el ticket.", "Lamentablemente el señor Roth ya no tiene el ticket. Pero la garantía sigue vigente y tiene la tarjeta. La vendedora le da un reemplazo. Él agradece y se va contento a casa."],
    [{ type: "choice", q: "¿Qué problema tiene el aparato?", options: ["La pantalla queda negra", "Está roto el cable", "No enciende nunca", "Es lento"], answer: "La pantalla queda negra", why: "«Bildschirm bleibt schwarz»" },
     { type: "choice", q: "¿Qué no tiene Herr Roth?", options: ["El ticket", "La garantía", "La tarjeta", "El aparato"], answer: "El ticket", why: "«Haben Sie den Kassenbon?» — «Leider nicht mehr»" },
     { type: "choice", q: "¿Qué recibe al final?", options: ["Un reemplazo", "Dinero", "Un vale", "Nada"], answer: "Un reemplazo", why: "«Ersatz»" },
     { type: "tf", q: "La garantía ya no vale.", answer: false, why: "«läuft noch»" },
     { type: "tf", q: "Herr Roth se va enojado.", answer: false, why: "«zufrieden»" },
     { type: "tf", q: "La vendedora pide el ticket.", answer: true, why: "«fragt nach dem Kassenbon»" }]),
  "film-b1": reading("Ein Abend im Kino", "Leer una reseña oral.", [], [], "Sehenswert oder nicht?",
    ["Eva und Jan kommen aus dem Kino. Eva sagt: Der Film ist sehenswert. Die Schauspieler waren überzeugend, besonders die Hauptrolle. Die Kritik war sehr positiv, und sie würde ihn weiterempfehlen.", "Jan ist nicht ganz so begeistert. Er sagt: Das Ende war vorhersehbar. Er hat das Buch gelesen, und das Buch hat ihn mehr gefesselt. Trotzdem meint er, dass der Film einen Besuch wert ist."],
    ["Eva y Jan salen del cine. Eva dice: la película vale la pena. Los actores fueron convincentes, especialmente el papel principal. La crítica fue muy positiva y ella se la recomendaría a otros.", "Jan no está tan entusiasmado. Dice: el final era previsible. Leyó el libro y el libro lo atrapó más. Aun así opina que vale la pena ver la película."],
    [{ type: "choice", q: "¿Qué elogia Eva?", options: ["A los actores", "El final", "El precio", "La música"], answer: "A los actores", why: "«Die Schauspieler waren überzeugend»" },
     { type: "choice", q: "¿Qué critica Jan?", options: ["El final previsible", "A los actores", "El sonido", "El precio"], answer: "El final previsible", why: "«vorhersehbar»" },
     { type: "choice", q: "¿Qué lo atrapó más?", options: ["El libro", "La película", "La música", "La crítica"], answer: "El libro", why: "«das Buch … gefesselt»" },
     { type: "tf", q: "La crítica fue negativa.", answer: false, why: "«sehr positiv»" },
     { type: "tf", q: "Eva recomendaría la película.", answer: true, why: "«weiterempfehlen»" },
     { type: "tf", q: "Jan cree que no vale la pena verla.", answer: false, why: "«einen Besuch wert»" }]),
};

const P: Record<string, Lesson> = {
  "umwelt-b1": practice("ecología", "Repasar frases de ecología con situaciones nuevas.", [
    pcz("Jeder kann einen ___ leisten.", "Cada uno puede hacer su aporte.", ["Beitrag", "Schrank", "Garten", "Tisch"], "Beitrag", "Aporte."),
    pcz("Wir sollten weniger ___ verwenden.", "Deberíamos usar menos plástico.", ["Plastik", "Wasser", "Brot", "Zeit"], "Plastik", "Material."),
    pcz("Ich ___ meinen Müll.", "Separo mi basura.", ["trenne", "esse", "lese", "wasche"], "trenne", "Separar."),
    qz("¿Qué significa «tragbar»?", ["sostenible", "pesado", "caro", "viejo"], "sostenible", "Aceptable a largo plazo."),
    { kind: "build", es: "Prefiero ir en bicicleta", answer: "Ich fahre lieber mit dem Fahrrad", extra: ["Du", "fährst", "Auto"] },
    { kind: "write", es: "Decí que el cambio climático nos afecta a todos.", references: ["Der Klimawandel betrifft uns alle", "Der Klimawandel betrifft alle"] },
    { kind: "dictation", de: "Wir sollten Energie sparen", es: "Deberíamos ahorrar energía" },
    { kind: "speak", de: "Das ist auf lange Sicht nicht tragbar", es: "A largo plazo eso no es sostenible" },
  ], "En casa", "Una pareja habla de ecología", [
    ["f", "Lea", "Wir sollten weniger Plastik verwenden und Energie sparen.", "Deberíamos usar menos plástico y ahorrar energía."],
    ["m", "Tom", "Ich trenne schon meinen Müll. Und ich fahre lieber mit dem Fahrrad.", "Yo ya separo mi basura. Y prefiero ir en bicicleta."],
    ["f", "Lea", "Jeder kann einen Beitrag leisten.", "Cada uno puede hacer su aporte."],
    ["m", "Tom", "Genau. Das ist auf lange Sicht wichtig.", "Exacto. A largo plazo es importante."],
  ], [
    ch("¿Qué hace ya Tom?", ["Separa su basura", "Usa plástico", "Compra más", "Viaja en avión"], "«trenne schon meinen Müll»"),
    ch("¿Qué prefiere?", ["Ir en bicicleta", "Ir en auto", "Ir en bus", "Ir a pie"], "«mit dem Fahrrad»"),
    tf("Lea piensa que nadie puede aportar.", false, "«Jeder kann»"),
  ]),
  "mieten-b1": practice("alquiler", "Repasar frases de alquiler con situaciones nuevas.", [
    pcz("Die Wohnung hat ___.", "El departamento tiene defectos.", ["Mängel", "Gäste", "Bäume", "Hunde"], "Mängel", "Defectos."),
    pcz("Ich möchte die Miete ___.", "Quisiera reducir el alquiler.", ["mindern", "essen", "lesen", "waschen"], "mindern", "Reducir."),
    pcz("Ich habe die ___ bezahlt.", "Pagué el depósito.", ["Kaution", "Gabel", "Jacke", "Tasche"], "Kaution", "Depósito."),
    qz("¿Qué significa «Handwerker»?", ["técnico", "vecino", "dueño", "cartero"], "técnico", "Arregla cosas."),
    { kind: "build", es: "El propietario debe repararlo", answer: "Der Vermieter muss das reparieren", extra: ["Die", "müssen", "Mieter"] },
    { kind: "write", es: "Decí que informaste el defecto por escrito.", references: ["Ich habe den Mangel schriftlich gemeldet", "Ich habe den Mangel schriftlich gemeldet."] },
    { kind: "dictation", de: "Wann kommt der Handwerker", es: "¿Cuándo viene el técnico?" },
    { kind: "speak", de: "Die Wohnung hat Mängel", es: "El departamento tiene defectos" },
  ], "En la oficina del propietario", "Una inquilina y un propietario", [
    ["f", "Frau Aydin", "Die Wohnung hat Mängel. Das Dach ist undicht.", "El departamento tiene defectos. El techo tiene goteras."],
    ["m", "Herr Brandt", "Haben Sie den Mangel schriftlich gemeldet?", "¿Informó el defecto por escrito?"],
    ["f", "Frau Aydin", "Ja. Der Vermieter muss das reparieren. Sonst möchte ich die Miete mindern.", "Sí. El propietario debe repararlo. Si no, quisiera reducir el alquiler."],
    ["m", "Herr Brandt", "Der Handwerker kommt morgen.", "El técnico viene mañana."],
  ], [
    ch("¿Qué problema tiene el departamento?", ["El techo tiene goteras", "No hay calefacción", "Es ruidoso", "Es chico"], "«Dach ist undicht»"),
    ch("¿Cuándo viene el técnico?", ["Mañana", "Hoy", "El lunes", "En una semana"], "«morgen»"),
    tf("Frau Aydin no informó el defecto.", false, "«Ja»"),
  ]),
  "umtausch-b1": practice("garantía", "Repasar frases de cambio con situaciones nuevas.", [
    pcz("Die Ware ist ___.", "La mercadería está defectuosa.", ["defekt", "frisch", "billig", "neu"], "defekt", "Roto."),
    pcz("Die ___ läuft noch.", "La garantía sigue vigente.", ["Garantie", "Gabel", "Jacke", "Tasche"], "Garantie", "Cobertura."),
    pcz("Ich möchte das Gerät ___.", "Quisiera cambiar el aparato.", ["umtauschen", "essen", "lesen", "waschen"], "umtauschen", "Cambiar."),
    qz("¿Qué significa «Ersatz»?", ["reemplazo", "regalo", "precio", "plazo"], "reemplazo", "Cosa nueva en lugar de la rota."),
    { kind: "build", es: "Quisiera que me devuelvan el dinero", answer: "Ich möchte das Geld zurück", extra: ["Du", "willst", "Kasse"] },
    { kind: "write", es: "Decí que ya no tenés el ticket.", references: ["Ich habe den Kassenbon nicht mehr", "Ich habe den Kassenbon leider nicht mehr"] },
    { kind: "dictation", de: "Ich verlange eine Reparatur oder einen Ersatz", es: "Exijo una reparación o un reemplazo" },
    { kind: "speak", de: "Die Ware ist defekt", es: "La mercadería está defectuosa" },
  ], "En la tienda", "Una clienta y un vendedor", [
    ["f", "Frau Lenz", "Die Ware ist defekt. Ich möchte das Geld zurück.", "La mercadería está defectuosa. Quisiera que me devuelvan el dinero."],
    ["m", "Herr Neumann", "Haben Sie den Kassenbon?", "¿Tiene el ticket?"],
    ["f", "Frau Lenz", "Ja, hier. Die Garantie läuft noch.", "Sí, aquí. La garantía sigue vigente."],
    ["m", "Herr Neumann", "Dann gebe ich Ihnen einen Ersatz oder das Geld.", "Entonces le doy un reemplazo o el dinero."],
  ], [
    ch("¿Qué pide la clienta?", ["Su dinero de vuelta", "Un descuento", "Una disculpa", "Otro color"], "«Geld zurück»"),
    ch("¿Qué le ofrece el vendedor?", ["Un reemplazo o el dinero", "Solo un vale", "Nada", "Un descuento"], "«Ersatz oder das Geld»"),
    tf("La clienta no tiene el ticket.", false, "«Ja, hier»"),
  ]),
  "film-b1": practice("reseñas", "Repasar frases de reseña con situaciones nuevas.", [
    pcz("Der Film ist ___.", "La película vale la pena.", ["sehenswert", "essbar", "tragbar", "trinkbar"], "sehenswert", "Vale verla."),
    pcz("Das Ende war ___.", "El final era previsible.", ["vorhersehbar", "essbar", "tragbar", "trinkbar"], "vorhersehbar", "Se sabía."),
    pcz("Die Schauspieler waren ___.", "Los actores fueron convincentes.", ["überzeugend", "essbar", "tragbar", "billig"], "überzeugend", "Creíbles."),
    qz("¿Qué significa «fesseln»?", ["atrapar", "romper", "ver", "perder"], "atrapar", "Mantener la atención."),
    { kind: "build", es: "Se la recomendaría a otros", answer: "Ich würde ihn weiterempfehlen", extra: ["Wir", "würden", "Buch"] },
    { kind: "write", es: "Decí que el libro te atrapó.", references: ["Das Buch hat mich gefesselt", "Das Buch hat mich sehr gefesselt"] },
    { kind: "dictation", de: "Die Kritik war sehr positiv", es: "La crítica fue muy positiva" },
    { kind: "speak", de: "Der Film ist sehenswert", es: "La película vale la pena" },
  ], "Después de la función", "Dos amigas comentan", [
    ["f", "Lea", "Das Buch hat mich gefesselt. Der Film ist sehenswert.", "El libro me atrapó. La película vale la pena."],
    ["m", "Tom", "Die Schauspieler waren überzeugend, aber das Ende war vorhersehbar.", "Los actores fueron convincentes, pero el final era previsible."],
    ["f", "Lea", "Ich würde ihn trotzdem weiterempfehlen.", "Igual se la recomendaría a otros."],
    ["m", "Tom", "Ich auch. Die Kritik war sehr positiv.", "Yo también. La crítica fue muy positiva."],
  ], [
    ch("¿Qué atrapó a Lea?", ["El libro", "La película", "La música", "La crítica"], "«Das Buch hat mich gefesselt»"),
    ch("¿Qué critica Tom?", ["El final previsible", "Los actores", "El sonido", "El precio"], "«vorhersehbar»"),
    tf("Ambas recomiendan la película.", true, "«Ich auch»"),
  ]),
};

const L: Record<string, Lesson> = {
  "umwelt-b1": listening("una charla ecológica larga", "Seguir una charla larga sobre medio ambiente.", "Una charla", "Dos amigos hablan de hábitos", [
    ["f", "Eva", "Hast du den Bericht über den Klimawandel gelesen?", "¿Leíste el informe sobre el cambio climático?"],
    ["m", "Jan", "Ja. Er betrifft uns alle.", "Sí. Nos afecta a todos."],
    ["f", "Eva", "Jeder kann einen Beitrag leisten. Was machst du?", "Cada uno puede hacer su aporte. ¿Qué hacés vos?"],
    ["m", "Jan", "Ich fahre lieber mit dem Fahrrad. Und du?", "Yo prefiero ir en bicicleta. ¿Y vos?"],
    ["f", "Eva", "Ich trenne meinen Müll und spare Energie.", "Yo separo mi basura y ahorro energía."],
    ["m", "Jan", "Wir sollten auch weniger Plastik verwenden.", "También deberíamos usar menos plástico."],
    ["f", "Eva", "Genau. Ich nehme immer eine Stofftasche mit.", "Exacto. Yo siempre llevo una bolsa de tela."],
    ["m", "Jan", "Das ist gut. Auf lange Sicht ist das sehr wichtig.", "Eso es bueno. A largo plazo es muy importante."],
    ["f", "Eva", "Ja, sonst ist es nicht tragbar.", "Sí, si no, no es sostenible."],
    ["m", "Jan", "Sollen wir eine Gruppe in der Nachbarschaft gründen?", "¿Fundamos un grupo en el barrio?"],
    ["f", "Eva", "Gute Idee. Wir treffen uns am Samstag.", "Buena idea. Nos juntamos el sábado."],
    ["m", "Jan", "Einverstanden. Ich bringe Kuchen mit.", "De acuerdo. Llevo una torta."],
  ], [
    ch("¿De qué hablan?", ["Del cambio climático", "Del trabajo", "De deportes", "De comida"], "«Klimawandel»"),
    ch("¿Qué prefiere Jan?", ["La bicicleta", "El auto", "El bus", "Caminar"], "«lieber mit dem Fahrrad»"),
    ch("¿Qué lleva Eva siempre?", ["Una bolsa de tela", "Una botella", "Un paraguas", "Una bicicleta"], "«Stofftasche»"),
    ch("¿Qué proponen?", ["Fundar un grupo en el barrio", "Cambiar de casa", "Viajar", "Hacer una huelga"], "«Gruppe in der Nachbarschaft»"),
    tf("Se juntarán el domingo.", false, "«am Samstag»"),
    tf("Jan llevará torta.", true, "«Ich bringe Kuchen mit»"),
  ]),
  "mieten-b1": listening("una conversación de alquiler larga", "Seguir una conversación larga sobre un defecto.", "Una llamada", "Un inquilino y una propietaria", [
    ["m", "Herr Said", "Guten Tag, Frau Keller. Ich rufe wegen der Wohnung an.", "Buen día, señora Keller. Llamo por el departamento."],
    ["f", "Frau Keller", "Guten Tag. Gibt es ein Problem?", "Buen día. ¿Hay un problema?"],
    ["m", "Herr Said", "Ja, die Wohnung hat Mängel. Die Heizung funktioniert nicht.", "Sí, el departamento tiene defectos. La calefacción no funciona."],
    ["f", "Frau Keller", "Haben Sie den Mangel schriftlich gemeldet?", "¿Informó el defecto por escrito?"],
    ["m", "Herr Said", "Ja, vor zwei Wochen. Es gab keine Antwort.", "Sí, hace dos semanas. No hubo respuesta."],
    ["f", "Frau Keller", "Das tut mir leid. Ich habe die Mail nicht gesehen.", "Lo siento. No vi el mail."],
    ["m", "Herr Said", "Der Vermieter muss das reparieren. Wann kommt der Handwerker?", "El propietario debe repararlo. ¿Cuándo viene el técnico?"],
    ["f", "Frau Keller", "Am Mittwoch. Ich bitte um Geduld.", "El miércoles. Pido paciencia."],
    ["m", "Herr Said", "Sonst möchte ich die Miete mindern.", "Si no, quisiera reducir el alquiler."],
    ["f", "Frau Keller", "Das verstehe ich. Ich rufe den Handwerker sofort an.", "Lo entiendo. Llamo al técnico enseguida."],
    ["m", "Herr Said", "Danke. Ich habe auch die Kaution bezahlt, falls das wichtig ist.", "Gracias. También pagué el depósito, por si es importante."],
    ["f", "Frau Keller", "Das ist in Ordnung. Wir lösen das.", "Está bien. Lo resolvemos."],
  ], [
    ch("¿Qué problema tiene el departamento?", ["La calefacción no funciona", "El techo", "El agua", "Las ventanas"], "«Heizung»"),
    ch("¿Cuándo informó el defecto?", ["Hace dos semanas", "Ayer", "Hoy", "Hace un año"], "«vor zwei Wochen»"),
    ch("¿Cuándo viene el técnico?", ["El miércoles", "Hoy", "El lunes", "El viernes"], "«Mittwoch»"),
    ch("¿Qué amenaza hacer Herr Said?", ["Reducir el alquiler", "Mudarse", "Llamar a un abogado", "Nada"], "«Miete mindern»"),
    tf("Frau Keller vio el mail.", false, "«nicht gesehen»"),
    tf("Herr Said pagó el depósito.", true, "«Kaution bezahlt»"),
  ]),
  "umtausch-b1": listening("un reclamo de producto largo", "Seguir un reclamo de producto largo.", "En la tienda", "Un cliente y una vendedora", [
    ["m", "Herr Roth", "Guten Tag. Ich habe vor einem Monat dieses Gerät gekauft.", "Buen día. Hace un mes compré este aparato."],
    ["f", "Frau Beck", "Guten Tag. Was ist das Problem?", "Buen día. ¿Cuál es el problema?"],
    ["m", "Herr Roth", "Die Ware ist defekt. Der Bildschirm bleibt schwarz.", "La mercadería está defectuosa. La pantalla queda negra."],
    ["f", "Frau Beck", "Das tut mir leid. Haben Sie den Kassenbon?", "Lo siento. ¿Tiene el ticket?"],
    ["m", "Herr Roth", "Leider nicht mehr. Aber die Garantie läuft noch.", "Lamentablemente ya no. Pero la garantía sigue vigente."],
    ["f", "Frau Beck", "Haben Sie die Karte oder die Rechnung?", "¿Tiene la tarjeta o la factura?"],
    ["m", "Herr Roth", "Ich habe die Karte. Hier ist sie.", "Tengo la tarjeta. Aquí está."],
    ["f", "Frau Beck", "Gut. Ich sehe den Kauf. Was möchten Sie?", "Bien. Veo la compra. ¿Qué desea?"],
    ["m", "Herr Roth", "Ich verlange eine Reparatur oder einen Ersatz.", "Exijo una reparación o un reemplazo."],
    ["f", "Frau Beck", "Ich gebe Ihnen einen Ersatz. Das geht schneller.", "Le doy un reemplazo. Es más rápido."],
    ["m", "Herr Roth", "Das ist sehr nett von Ihnen.", "Es muy amable de su parte."],
    ["f", "Frau Beck", "Gern geschehen. Unterschreiben Sie bitte hier.", "De nada. Firme aquí, por favor."],
  ], [
    ch("¿Qué problema tiene el aparato?", ["La pantalla queda negra", "No carga", "Es lento", "Está roto"], "«Bildschirm bleibt schwarz»"),
    ch("¿Qué no tiene Herr Roth?", ["El ticket", "La tarjeta", "La garantía", "El aparato"], "«Leider hat Herr Roth den Kassenbon nicht mehr»"),
    ch("¿Qué solución recibe?", ["Un reemplazo", "Dinero", "Una reparación", "Nada"], "«Ersatz»"),
    ch("¿Qué debe hacer al final?", ["Firmar", "Pagar", "Llamar", "Esperar"], "«Unterschreiben»"),
    tf("La garantía ya venció.", false, "«läuft noch»"),
    tf("La vendedora le da un reemplazo.", true, "«gebe Ihnen einen Ersatz»"),
  ]),
  "film-b1": listening("una charla de cine larga", "Seguir una charla larga sobre una película.", "Una charla", "Dos amigos salen del cine", [
    ["f", "Eva", "Und? Wie fandest du den Film?", "¿Y? ¿Qué te pareció la película?"],
    ["m", "Jan", "Er ist sehenswert. Die Bilder waren schön.", "Vale la pena. Las imágenes fueron hermosas."],
    ["f", "Eva", "Die Schauspieler waren überzeugend, besonders die Hauptrolle.", "Los actores fueron convincentes, especialmente el papel principal."],
    ["m", "Jan", "Stimmt. Aber das Ende war vorhersehbar.", "Es cierto. Pero el final era previsible."],
    ["f", "Eva", "Wirklich? Ich fand es überraschend.", "¿En serio? A mí me pareció sorprendente."],
    ["m", "Jan", "Ich habe das Buch gelesen. Es hat mich gefesselt.", "Leí el libro. Me atrapó."],
    ["f", "Eva", "Dann ist der Film vielleicht schwächer.", "Entonces la película quizás es más débil."],
    ["m", "Jan", "Ja, ein bisschen. Aber die Kritik war sehr positiv.", "Sí, un poco. Pero la crítica fue muy positiva."],
    ["f", "Eva", "Ich würde ihn weiterempfehlen.", "Yo se la recomendaría a otros."],
    ["m", "Jan", "Ich auch, besonders am Wochenende.", "Yo también, especialmente el fin de semana."],
    ["f", "Eva", "Sollen wir noch etwas trinken?", "¿Tomamos algo más para beber?"],
    ["m", "Jan", "Gern. Ich lade dich ein.", "Con gusto. Te invito."],
  ], [
    ch("¿Cómo fueron las imágenes?", ["Hermosas", "Oscuras", "Aburridas", "Confusas"], "«schön»"),
    ch("¿Qué critica Jan?", ["El final previsible", "Los actores", "El sonido", "El precio"], "«vorhersehbar»"),
    ch("¿Qué leyó Jan?", ["El libro", "La crítica", "El guion", "Una reseña"], "«das Buch gelesen»"),
    ch("¿Qué hacen después?", ["Toman algo", "Van a casa", "Ven otra película", "Cenan"], "«etwas trinken»"),
    tf("La crítica fue negativa.", false, "«sehr positiv»"),
    tf("Eva recomendaría la película.", true, "«weiterempfehlen»"),
  ]),
};

const T: Record<string, Lesson> = {
  "umwelt-b1": thema("palabras de ecología", "🌿", "Sumar palabras de ecología.", ["Estas palabras aparecen en cualquier charla ambiental."], ["Ecología."], [
    w("die Müllvermeidung", "la reducción de basura", "🗑️", "Die Müllvermeidung beginnt zu Hause.", "La reducción de basura empieza en casa."),
    w("die Umweltbelastung", "la carga ambiental", "🌡️", "Die Umweltbelastung ist hoch.", "La carga ambiental es alta."),
    w("die Energiesparlampe", "la lámpara de bajo consumo", "💡", "Die Energiesparlampe spart Strom.", "La lámpara de bajo consumo ahorra electricidad."),
  ], [
    cz("Die ___ beginnt zu Hause.", "La reducción de basura empieza en casa.", ["Müllvermeidung", "Umweltbelastung", "Energiesparlampe", "Gabel"], "Müllvermeidung", "Menos basura."),
    cz("Die ___ spart Strom.", "La lámpara de bajo consumo ahorra electricidad.", ["Energiesparlampe", "Müllvermeidung", "Umweltbelastung", "Brille"], "Energiesparlampe", "Lámpara."),
    { kind: "build", es: "La carga ambiental es mala", answer: "Die Umweltbelastung ist schlecht", extra: ["Das", "sind", "gut"] },
    { kind: "write", es: "Decí que la reducción de basura empieza en casa.", references: ["Die Müllvermeidung beginnt zu Hause", "Die Müllvermeidung beginnt zu Hause."] },
    { kind: "dictation", de: "Die Energiesparlampe spart Strom", es: "La lámpara de bajo consumo ahorra electricidad" },
  ], "En casa", "Dos vecinos conversan", [
    ["f", "Frau Dietz", "Die Müllvermeidung beginnt zu Hause.", "La reducción de basura empieza en casa."],
    ["m", "Herr Roth", "Die Energiesparlampe spart Strom, aber die Umweltbelastung ist noch hoch.", "La lámpara de bajo consumo ahorra electricidad, pero la carga ambiental sigue siendo alta."],
    ["f", "Frau Dietz", "Wir müssen mehr tun.", "Tenemos que hacer más."],
  ], [
    ch("¿Dónde empieza la reducción de basura?", ["En casa", "En la escuela", "En la fábrica", "En el parque"], "«zu Hause»"),
    ch("¿Cómo es la carga ambiental?", ["Todavía alta", "Muy baja", "Nula", "Desconocida"], "«die Umweltbelastung ist noch hoch»"),
    tf("La lámpara no ahorra electricidad.", false, "«spart Strom»"),
  ]),
  "mieten-b1": thema("palabras de alquiler", "🔑", "Sumar palabras de alquiler.", ["Estas palabras aparecen en cualquier contrato de alquiler."], ["Alquiler."], [
    w("die Mängelanzeige", "el aviso de defectos", "📋", "Die Mängelanzeige liegt beim Vermieter.", "El aviso de defectos está en manos del propietario."),
    w("der Mietrückstand", "la deuda de alquiler", "📉", "Der Mietrückstand wächst.", "La deuda de alquiler crece."),
    w("die Schönheitsreparatur", "la reparación estética", "🎨", "Die Schönheitsreparatur zahlt der Mieter.", "La reparación estética la paga el inquilino."),
  ], [
    cz("Die ___ liegt beim Vermieter.", "El aviso de defectos está en manos del propietario.", ["Mängelanzeige", "Mietrückstand", "Schönheitsreparatur", "Gabel"], "Mängelanzeige", "Aviso."),
    cz("Der ___ wächst.", "La deuda de alquiler crece.", ["Mietrückstand", "Mängelanzeige", "Schönheitsreparatur", "Brief"], "Mietrückstand", "Deuda."),
    { kind: "build", es: "La reparación estética la paga el inquilino", answer: "Die Schönheitsreparatur zahlt der Mieter", extra: ["Das", "zahlen", "Vermieter"] },
    { kind: "write", es: "Decí que el aviso de defectos está en manos del propietario.", references: ["Die Mängelanzeige liegt beim Vermieter", "Die Mängelanzeige liegt beim Vermieter."] },
    { kind: "dictation", de: "Der Mietrückstand wächst", es: "La deuda de alquiler crece" },
  ], "En la oficina", "Dos empleados comentan", [
    ["f", "Frau Keller", "Die Mängelanzeige liegt beim Vermieter.", "El aviso de defectos está en manos del propietario."],
    ["m", "Herr Said", "Und der Mietrückstand wächst. Die Schönheitsreparatur zahlt der Mieter.", "Y la deuda de alquiler crece. La reparación estética la paga el inquilino."],
    ["f", "Frau Keller", "Das müssen wir klären.", "Tenemos que aclararlo."],
  ], [
    ch("¿Dónde está el aviso de defectos?", ["En manos del propietario", "En la oficina", "En casa", "En el banco"], "«beim Vermieter»"),
    ch("¿Qué crece?", ["La deuda de alquiler", "El alquiler", "El depósito", "El ruido"], "«Mietrückstand wächst»"),
    tf("La reparación estética la paga el propietario.", false, "«der Mieter»"),
  ]),
  "umtausch-b1": thema("palabras de garantía", "🧾", "Sumar palabras de garantía.", ["Estas palabras aparecen al reclamar un producto."], ["Garantía."], [
    w("die Gewährleistung", "la garantía legal", "🛡️", "Die Gewährleistung gilt zwei Jahre.", "La garantía legal vale dos años."),
    w("der Kaufbeleg", "el comprobante de compra", "🧾", "Der Kaufbeleg ist wichtig.", "El comprobante de compra es importante."),
    w("das Rückgaberecht", "el derecho de devolución", "↩️", "Das Rückgaberecht gilt vierzehn Tage.", "El derecho de devolución es de catorce días."),
  ], [
    cz("Die ___ gilt zwei Jahre.", "La garantía legal vale dos años.", ["Gewährleistung", "Kaufbeleg", "Rückgaberecht", "Gabel"], "Gewährleistung", "Garantía."),
    cz("Der ___ ist wichtig.", "El comprobante de compra es importante.", ["Kaufbeleg", "Gewährleistung", "Rückgaberecht", "Brief"], "Kaufbeleg", "Comprobante."),
    { kind: "build", es: "El derecho de devolución es de catorce días", answer: "Das Rückgaberecht beträgt vierzehn Tage", extra: ["Der", "betragen", "Jahre"] },
    { kind: "write", es: "Decí que el comprobante de compra es importante.", references: ["Der Kaufbeleg ist wichtig", "Der Kaufbeleg ist wichtig."] },
    { kind: "dictation", de: "Die Gewährleistung gilt zwei Jahre", es: "La garantía legal vale dos años" },
  ], "En la tienda", "Dos vendedores hablan", [
    ["f", "Frau Beck", "Der Kaufbeleg ist wichtig.", "El comprobante de compra es importante."],
    ["m", "Herr Neumann", "Die Gewährleistung gilt zwei Jahre. Das Rückgaberecht gilt vierzehn Tage.", "La garantía legal vale dos años. El derecho de devolución es de catorce días."],
    ["f", "Frau Beck", "Das erkläre ich den Kunden.", "Eso se lo explico a los clientes."],
  ], [
    ch("¿Cuánto vale la garantía legal?", ["Dos años", "Un año", "Seis meses", "Diez años"], "«zwei Jahre»"),
    ch("¿Cuánto es el derecho de devolución?", ["Catorce días", "Un mes", "Una semana", "Un año"], "«vierzehn Tage»"),
    tf("El comprobante no importa.", false, "«wichtig»"),
  ]),
  "film-b1": thema("palabras de cine", "🎞️", "Sumar palabras de cine.", ["Estas palabras aparecen al hablar de películas."], ["Cine."], [
    w("die Filmkritik", "la crítica de cine", "📰", "Die Filmkritik lobt den Film.", "La crítica de cine elogia la película."),
    w("der Hauptdarsteller", "el actor principal", "🎭", "Der Hauptdarsteller spielt sehr gut.", "El actor principal actúa muy bien."),
    w("das Drehbuch", "el guion", "📝", "Das Drehbuch ist spannend.", "El guion es apasionante."),
  ], [
    cz("Die ___ lobt den Film.", "La crítica de cine elogia la película.", ["Filmkritik", "Hauptdarsteller", "Drehbuch", "Gabel"], "Filmkritik", "Reseña."),
    cz("Das ___ ist spannend.", "El guion es apasionante.", ["Drehbuch", "Hauptdarsteller", "Filmkritik", "Brille"], "Drehbuch", "Texto de la película."),
    { kind: "build", es: "El actor principal actúa muy bien", answer: "Der Hauptdarsteller spielt sehr gut", extra: ["Die", "spielen", "schlecht"] },
    { kind: "write", es: "Decí que el guion es apasionante.", references: ["Das Drehbuch ist spannend", "Das Drehbuch ist spannend."] },
    { kind: "dictation", de: "Die Filmkritik lobt den Film", es: "La crítica de cine elogia la película" },
  ], "En el cine", "Dos amigos comentan", [
    ["f", "Eva", "Der Hauptdarsteller spielt sehr gut.", "El actor principal actúa muy bien."],
    ["m", "Jan", "Das Drehbuch ist spannend, und die Filmkritik lobt den Film.", "El guion es apasionante y la crítica de cine elogia la película."],
    ["f", "Eva", "Dann lohnt es sich.", "Entonces vale la pena."],
  ], [
    ch("¿Cómo actúa el actor principal?", ["Muy bien", "Mal", "Regular", "Poco"], "«sehr gut»"),
    ch("¿Cómo es el guion?", ["Apasionante", "Aburrido", "Largo", "Corto"], "«spannend»"),
    tf("La crítica critica la película.", false, "«lobt»"),
  ]),
};

const F = {
  "umwelt-b1": { prompt: "Escribí qué hacés por el medio ambiente y qué se debería hacer: tus hábitos, una propuesta y una razón a largo plazo.", focus: ["Der Klimawandel betrifft uns alle / Jeder kann einen Beitrag leisten", "Ich fahre lieber … / Ich trenne meinen Müll", "Wir sollten … / Das ist auf lange Sicht nicht tragbar"], minSentences: 6 },
  "mieten-b1": { prompt: "Escribí un mensaje a tu propietario: describí un defecto, contá que lo informaste y pedí una solución o una rebaja.", focus: ["Die Wohnung hat Mängel", "Ich habe den Mangel schriftlich gemeldet", "Wann kommt der Handwerker? / Ich möchte die Miete mindern"], minSentences: 6 },
  "umtausch-b1": { prompt: "Escribí un diálogo en una tienda: explicás que el producto está defectuoso, mencionás la garantía y pedís cambio o reparación.", focus: ["Die Ware ist defekt / Ich möchte das Gerät umtauschen", "Ich habe den Kassenbon nicht mehr / Die Garantie läuft noch", "Ich verlange eine Reparatur oder einen Ersatz"], minSentences: 6 },
  "film-b1": { prompt: "Escribí una reseña breve de una película o libro: tu opinión, un elogio, una crítica y si lo recomendás.", focus: ["Der Film ist sehenswert / Das Buch hat mich gefesselt", "Die Schauspieler waren überzeugend / Das Ende war vorhersehbar", "Ich würde ihn weiterempfehlen"], minSentences: 6 },
};

export const PACK_LEBEN_19: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
