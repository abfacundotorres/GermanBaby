// A2: pileta, museo, receta, quedarse afuera sin llaves.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("schwimmbad-a2", "En la pileta", "🏊", "A2", "Comprar la entrada y entender las reglas de la pileta.", [
    lesson("a2-sb-baden", "Una tarde de pileta", "Pedir una entrada, preguntar por el vestuario y las reglas.", "🩱", [
      v("Eine Eintrittskarte für Erwachsene, bitte.", "Una entrada para adultos, por favor.", "🎟️", "Eine Eintrittskarte für Erwachsene, bitte. Und eine für ein Kind.", "Una entrada para adultos, por favor. Y una para un chico."),
      v("Wo kann ich mich umziehen?", "¿Dónde me puedo cambiar?", "🚪", "Wo kann ich mich umziehen? Ich bin zum ersten Mal hier.", "¿Dónde me puedo cambiar? Es la primera vez que vengo."),
      v("Man muss vor dem Schwimmen duschen.", "Hay que ducharse antes de nadar.", "🚿", "Man muss vor dem Schwimmen duschen. Das ist eine Regel.", "Hay que ducharse antes de nadar. Es una regla."),
      v("Ich habe mein Handtuch vergessen.", "Me olvidé la toalla.", "🧖", "Ich habe mein Handtuch vergessen. Hast du zwei?", "Me olvidé la toalla. ¿Tenés dos?"),
      v("Das Wasser ist mir zu kalt.", "El agua está demasiado fría para mí.", "🥶", "Das Wasser ist mir zu kalt. Ich gehe in die Sonne.", "El agua está demasiado fría para mí. Me voy al sol."),
      v("Das Schwimmbad schließt um acht.", "La pileta cierra a las ocho.", "🕗", "Das Schwimmbad schließt um acht. Wir haben noch zwei Stunden.", "La pileta cierra a las ocho. Todavía tenemos dos horas."),
    ], [
      cz("Wo kann ich ___ umziehen?", "¿Dónde me puedo cambiar?", ["mich", "mir", "sich", "dich"], "mich", "«sich umziehen»: ich … mich."),
      cz("Man muss ___ dem Schwimmen duschen.", "Hay que ducharse antes de nadar.", ["vor", "nach", "bei", "mit"], "vor", "Antes de: «vor» + dativo."),
      cz("Ich habe mein ___ vergessen.", "Me olvidé la toalla.", ["Handtuch", "Buch", "Handy", "Geld"], "Handtuch", "Sirve para secarse."),
      cz("Das Schwimmbad ___ um acht.", "La pileta cierra a las ocho.", ["schließt", "schließen", "öffnet", "beginnt"], "schließt", "Lo contrario de «öffnet»."),
      { kind: "build", es: "El agua está demasiado fría para mí", answer: "Das Wasser ist mir zu kalt", extra: ["Der", "mich", "warm"] },
      { kind: "write", es: "Preguntá dónde te podés cambiar.", references: ["Wo kann ich mich umziehen", "Wo kann ich mich hier umziehen"] },
      { kind: "dictation", de: "Man muss vor dem Schwimmen duschen", es: "Hay que ducharse antes de nadar" },
      { kind: "speak", de: "Ich habe mein Handtuch vergessen", es: "Me olvidé la toalla" },
    ], "En la entrada", "Una mujer y el empleado de la caja", [
      ["f", "Lea", "Guten Tag. Eine Eintrittskarte für Erwachsene, bitte.", "Buen día. Una entrada para adultos, por favor."],
      ["m", "Herr Roth", "Fünf Euro. Das Schwimmbad schließt um acht.", "Cinco euros. La pileta cierra a las ocho."],
      ["f", "Lea", "Danke. Wo kann ich mich umziehen?", "Gracias. ¿Dónde me puedo cambiar?"],
      ["m", "Herr Roth", "Dort links. Man muss vor dem Schwimmen duschen.", "Ahí a la izquierda. Hay que ducharse antes de nadar."],
    ], [
      ch("¿Cuánto cuesta la entrada?", ["Cinco euros", "Ocho euros", "Quince euros", "Es gratis"], "«Fünf Euro»"),
      ch("¿Dónde está el vestuario?", ["A la izquierda", "A la derecha", "Arriba", "Afuera"], "«Dort links»"),
      tf("No hace falta ducharse antes.", false, "«Man muss vor dem Schwimmen duschen»"),
    ], ["Muchos verbos de aseo son reflexivos: «sich umziehen», «sich duschen», «sich waschen». Con «ich» va «mich»."], []),
  ], "Sos un/a empleado/a de una pileta pública alemana. Tratás de usted. Le vendés la entrada al usuario y le explicás el horario, el vestuario y las reglas.", "Guten Tag! Eine Karte oder zwei?", "¡Buen día! ¿Una entrada o dos?"),

  unit("museum-a2", "Visitar un museo", "🖼️", "A2", "Pedir descuentos, sumarte a una visita guiada y opinar.", [
    lesson("a2-mu-bilder", "Una visita al museo", "Preguntar por la visita guiada y las reglas, y decir qué te gusta.", "🎨", [
      v("Gibt es eine Ermäßigung für Studenten?", "¿Hay descuento para estudiantes?", "🎓", "Gibt es eine Ermäßigung für Studenten? Ich habe meinen Ausweis dabei.", "¿Hay descuento para estudiantes? Traje mi credencial."),
      v("Wann beginnt die nächste Führung?", "¿Cuándo empieza la próxima visita guiada?", "🗣️", "Wann beginnt die nächste Führung? Wir möchten gern mitgehen.", "¿Cuándo empieza la próxima visita guiada? Nos gustaría sumarnos."),
      v("Darf man hier fotografieren?", "¿Se pueden sacar fotos acá?", "📷", "Darf man hier fotografieren? Ja, aber ohne Blitz.", "¿Se pueden sacar fotos acá? Sí, pero sin flash."),
      v("Die Taschen müssen Sie hier abgeben.", "Los bolsos los tiene que dejar acá.", "👜", "Die Taschen müssen Sie hier abgeben. Das kostet nichts.", "Los bolsos los tiene que dejar acá. No cuesta nada."),
      v("Dieses Bild ist über hundert Jahre alt.", "Este cuadro tiene más de cien años.", "🖼️", "Dieses Bild ist über hundert Jahre alt. Die Farben sind noch sehr stark.", "Este cuadro tiene más de cien años. Los colores todavía son muy intensos."),
      v("Das Bild hier gefällt mir am besten.", "Este cuadro es el que más me gusta.", "❤️", "Das Bild hier gefällt mir am besten. Es ist so ruhig.", "Este cuadro es el que más me gusta. Es tan tranquilo."),
    ], [
      cz("Gibt es eine ___ für Studenten?", "¿Hay descuento para estudiantes?", ["Ermäßigung", "Einladung", "Wohnung", "Prüfung"], "Ermäßigung", "Precio reducido."),
      cz("Wann beginnt die nächste ___?", "¿Cuándo empieza la próxima visita guiada?", ["Führung", "Pause", "Woche", "Stunde"], "Führung", "Visita con guía."),
      cz("___ man hier fotografieren?", "¿Se pueden sacar fotos acá?", ["Darf", "Dürfen", "Muss", "Will"], "Darf", "Pedir permiso: «dürfen»; con «man», «darf»."),
      cz("Das Bild hier gefällt mir ___ besten.", "Este cuadro es el que más me gusta.", ["am", "im", "zum", "vom"], "am", "Superlativo: «am besten»."),
      { kind: "build", es: "Este cuadro tiene más de cien años", answer: "Dieses Bild ist über hundert Jahre alt", extra: ["Dieser", "hat", "Jahr"] },
      { kind: "write", es: "Preguntá si se pueden sacar fotos acá.", references: ["Darf man hier fotografieren", "Darf ich hier fotografieren"] },
      { kind: "dictation", de: "Die Taschen müssen Sie hier abgeben", es: "Los bolsos los tiene que dejar acá" },
      { kind: "speak", de: "Wann beginnt die nächste Führung", es: "¿Cuándo empieza la próxima visita guiada?" },
    ], "En la entrada del museo", "Un estudiante y una empleada", [
      ["m", "Tom", "Guten Tag. Gibt es eine Ermäßigung für Studenten?", "Buen día. ¿Hay descuento para estudiantes?"],
      ["f", "Frau Aydin", "Ja, Sie zahlen nur vier Euro. Die Taschen müssen Sie hier abgeben.", "Sí, paga solo cuatro euros. Los bolsos los tiene que dejar acá."],
      ["m", "Tom", "Gut. Wann beginnt die nächste Führung?", "Bien. ¿Cuándo empieza la próxima visita guiada?"],
      ["f", "Frau Aydin", "In zehn Minuten, hier am Eingang.", "En diez minutos, acá en la entrada."],
    ], [
      ch("¿Cuánto paga Tom?", ["Cuatro euros", "Diez euros", "Catorce euros", "Nada"], "«nur vier Euro»"),
      ch("¿Cuándo empieza la visita guiada?", ["En diez minutos", "En una hora", "A las cuatro", "Mañana"], "«In zehn Minuten»"),
      tf("Tom puede entrar con el bolso.", false, "«müssen Sie hier abgeben»"),
    ], ["«dürfen» es tener permiso y «können» es poder o saber hacer algo. En un museo se pregunta con «Darf man …?»."], []),
  ], "Sos un/a empleado/a de un museo alemán. Tratás de usted. Le explicás al usuario precios, visitas guiadas y reglas, y le preguntás qué cuadro le gusta más.", "Guten Tag! Möchten Sie an einer Führung teilnehmen?", "¡Buen día! ¿Quiere participar de una visita guiada?"),

  unit("rezept-a2", "Seguir una receta", "🧅", "A2", "Entender y explicar los pasos de una receta.", [
    lesson("a2-rz-kuchen", "Tarta de cebolla", "Contar los pasos en orden y decir qué falta.", "👩‍🍳", [
      v("Mir fehlen noch zwei Eier.", "Me faltan dos huevos.", "🥚", "Mir fehlen noch zwei Eier. Kannst du schnell einkaufen?", "Me faltan dos huevos. ¿Podés ir rápido a comprar?", "La persona va en dativo: «mir fehlt / mir fehlen»."),
      v("Zuerst schneidet man die Zwiebeln klein.", "Primero se pican las cebollas.", "🧅", "Zuerst schneidet man die Zwiebeln klein. Das Messer muss gut sein.", "Primero se pican las cebollas. El cuchillo tiene que ser bueno."),
      v("Dann gibt man das Mehl dazu.", "Después se agrega la harina.", "🌾", "Dann gibt man das Mehl dazu. Zweihundert Gramm reichen.", "Después se agrega la harina. Alcanza con doscientos gramos."),
      v("Man muss alles gut umrühren.", "Hay que revolver todo bien.", "🥄", "Man muss alles gut umrühren. Das dauert fünf Minuten.", "Hay que revolver todo bien. Tarda cinco minutos."),
      v("Zum Schluss kommt der Käse darüber.", "Al final se pone el queso por encima.", "🧀", "Zum Schluss kommt der Käse darüber. Ich nehme gern viel Käse.", "Al final se pone el queso por encima. A mí me gusta ponerle mucho queso."),
      v("Der Kuchen kommt für vierzig Minuten in den Ofen.", "La tarta va al horno durante cuarenta minutos.", "⏲️", "Der Kuchen kommt für vierzig Minuten in den Ofen. Danach essen wir.", "La tarta va al horno durante cuarenta minutos. Después comemos."),
    ], [
      cz("___ fehlen noch zwei Eier.", "Me faltan dos huevos.", ["Mir", "Ich", "Mich", "Mein"], "Mir", "«fehlen» + dativo."),
      cz("Dann ___ man das Mehl dazu.", "Después se agrega la harina.", ["gibt", "geben", "trinkt", "isst"], "gibt", "«dazugeben» = agregar; «man» va con él/ella."),
      cz("Man muss alles gut ___.", "Hay que revolver todo bien.", ["umrühren", "umziehen", "aufmachen", "einkaufen"], "umrühren", "Con una cuchara."),
      cz("Der Kuchen kommt in ___ Ofen.", "La tarta va al horno.", ["den", "dem", "der", "das"], "den", "Movimiento: «in» + acusativo."),
      { kind: "build", es: "Primero se pican las cebollas", answer: "Zuerst schneidet man die Zwiebeln klein", extra: ["schneiden", "der", "groß"] },
      { kind: "write", es: "Decí que te faltan dos huevos.", references: ["Mir fehlen noch zwei Eier", "Mir fehlen zwei Eier"] },
      { kind: "dictation", de: "Zum Schluss kommt der Käse darüber", es: "Al final se pone el queso por encima" },
      { kind: "speak", de: "Man muss alles gut umrühren", es: "Hay que revolver todo bien" },
    ], "Una clase de cocina en casa", "Una abuela y su nieto", [
      ["m", "Max", "Oma, wie macht man deinen Zwiebelkuchen?", "Abuela, ¿cómo se hace tu tarta de cebolla?"],
      ["f", "Oma", "Zuerst schneidet man die Zwiebeln klein. Dann gibt man das Mehl dazu.", "Primero se pican las cebollas. Después se agrega la harina."],
      ["m", "Max", "Und der Käse?", "¿Y el queso?"],
      ["f", "Oma", "Zum Schluss kommt der Käse darüber. Der Kuchen kommt für vierzig Minuten in den Ofen.", "Al final se pone el queso por encima. La tarta va al horno durante cuarenta minutos."],
    ], [
      ch("¿Qué se hace primero?", ["Picar las cebollas", "Poner el queso", "Prender el horno", "Agregar la harina"], "«Zuerst schneidet man die Zwiebeln klein»"),
      ch("¿Cuánto tiempo va al horno?", ["Cuarenta minutos", "Catorce minutos", "Cuatro minutos", "Una hora"], "«vierzig Minuten»"),
      tf("El queso se pone al final.", true, "«Zum Schluss kommt der Käse darüber»"),
    ], ["Las recetas orales usan «man» y conectores de orden: «zuerst», «dann», «danach», «zum Schluss». Después del conector va el verbo."], []),
  ], "Sos un/a amigo/a alemán/a que cocina muy bien. Tuteás (du). Le explicás al usuario una receta paso a paso y le pedís que te cuente una suya.", "Hallo! Was kochst du am liebsten?", "¡Hola! ¿Qué es lo que más te gusta cocinar?"),

  unit("schluessel-a2", "Afuera y sin llaves", "🔐", "A2", "Explicar que te quedaste afuera y pedir ayuda.", [
    lesson("a2-sl-tuer", "La puerta se cerró", "Contar qué pasó, buscar otra llave y llamar al cerrajero.", "🚪", [
      v("Ich habe mich ausgesperrt.", "Me quedé afuera sin llaves.", "🔐", "Ich habe mich ausgesperrt. Die Tür ist zu.", "Me quedé afuera sin llaves. La puerta está cerrada."),
      v("Der Schlüssel liegt noch in der Wohnung.", "La llave quedó adentro del departamento.", "🔑", "Der Schlüssel liegt noch in der Wohnung. Ich glaube, auf dem Tisch.", "La llave quedó adentro del departamento. Creo que sobre la mesa."),
      v("Hat der Nachbar einen Ersatzschlüssel?", "¿El vecino tiene una llave de repuesto?", "🧑‍🤝‍🧑", "Hat der Nachbar einen Ersatzschlüssel? Ruf ihn doch an!", "¿El vecino tiene una llave de repuesto? ¡Llamalo!"),
      v("Ich muss den Schlüsseldienst rufen.", "Tengo que llamar al cerrajero.", "📞", "Ich muss den Schlüsseldienst rufen. Das wird teuer.", "Tengo que llamar al cerrajero. Va a salir caro."),
      v("Wie lange dauert es, bis Sie kommen?", "¿Cuánto tardan en venir?", "⏳", "Wie lange dauert es, bis Sie kommen? Ich warte vor dem Haus.", "¿Cuánto tardan en venir? Espero frente a la casa."),
      v("Was kostet das ungefähr?", "¿Cuánto cuesta más o menos?", "💶", "Was kostet das ungefähr? Ich möchte es vorher wissen.", "¿Cuánto cuesta más o menos? Quiero saberlo antes."),
    ], [
      cz("Ich habe ___ ausgesperrt.", "Me quedé afuera sin llaves.", ["mich", "mir", "sich", "dich"], "mich", "«sich aussperren»: ich … mich."),
      cz("Der Schlüssel ___ noch in der Wohnung.", "La llave quedó adentro del departamento.", ["liegt", "legt", "liegen", "geht"], "liegt", "«liegen» = estar (acostado); «legen» = poner."),
      cz("Ich muss den Schlüsseldienst ___.", "Tengo que llamar al cerrajero.", ["rufen", "gerufen", "ruft", "besuchen"], "rufen", "Con «müssen», infinitivo al final."),
      cz("Was kostet das ___?", "¿Cuánto cuesta más o menos?", ["ungefähr", "gestern", "leider", "genau"], "ungefähr", "Aproximadamente."),
      { kind: "build", es: "¿El vecino tiene una llave de repuesto?", answer: "Hat der Nachbar einen Ersatzschlüssel", extra: ["Haben", "ein", "Ist"] },
      { kind: "write", es: "Decí que te quedaste afuera sin llaves.", references: ["Ich habe mich ausgesperrt", "Ich habe mich leider ausgesperrt"] },
      { kind: "dictation", de: "Der Schlüssel liegt noch in der Wohnung", es: "La llave quedó adentro del departamento" },
      { kind: "speak", de: "Wie lange dauert es, bis Sie kommen", es: "¿Cuánto tardan en venir?" },
    ], "Una llamada al cerrajero", "Una joven y un cerrajero", [
      ["f", "Eva", "Guten Abend. Ich habe mich ausgesperrt. Der Schlüssel liegt noch in der Wohnung.", "Buenas noches. Me quedé afuera sin llaves. La llave quedó adentro del departamento."],
      ["m", "Herr Said", "Kein Problem. Ist die Tür nur zu?", "No hay problema. ¿La puerta está solamente cerrada, sin llave?"],
      ["f", "Eva", "Ja. Was kostet das ungefähr? Und wie lange dauert es, bis Sie kommen?", "Sí. ¿Cuánto cuesta más o menos? ¿Y cuánto tardan en venir?"],
      ["m", "Herr Said", "Achtzig Euro. Ich bin in einer halben Stunde da.", "Ochenta euros. Estoy ahí en media hora."],
    ], [
      ch("¿Dónde está la llave?", ["Adentro del departamento", "En el auto", "En la oficina", "Se perdió"], "«noch in der Wohnung»"),
      ch("¿Cuánto cuesta?", ["Ochenta euros", "Dieciocho euros", "Cien euros", "Treinta euros"], "«Achtzig Euro»"),
      tf("El cerrajero llega en media hora.", true, "«in einer halben Stunde»"),
    ], ["Muchas puertas alemanas no tienen picaporte del lado de afuera: si se cierran, no entrás sin llave. Pedí siempre el precio total antes de que venga el cerrajero."], []),
  ], "Sos un/a cerrajero/a alemán/a que atiende el teléfono. Tratás de usted. Le preguntás al usuario qué pasó, la dirección y cómo es la puerta, y le decís el precio.", "Schlüsseldienst, guten Abend! Was ist passiert?", "Cerrajería, ¡buenas noches! ¿Qué pasó?"),
];

const R: Record<string, Lesson> = {
  "schwimmbad-a2": reading("Ein heißer Samstag", "Leer sobre una salida a la pileta.", [], [], "Lea und das Handtuch",
    ["Am Samstag ist es sehr heiß. Lea und Tom fahren mit dem Rad ins Schwimmbad. An der Kasse kaufen sie zwei Karten für Erwachsene und zahlen zehn Euro.", "Nach dem Umziehen merkt Lea: Sie hat ihr Handtuch vergessen. Zum Glück hat Tom zwei dabei. Das Wasser ist Tom zuerst zu kalt, aber nach fünf Minuten möchte er nicht mehr raus. Das Schwimmbad schließt um acht, und die beiden gehen als Letzte."],
    ["El sábado hace mucho calor. Lea y Tom van en bicicleta a la pileta. En la caja compran dos entradas para adultos y pagan diez euros.", "Después de cambiarse, Lea se da cuenta: se olvidó la toalla. Por suerte, Tom trajo dos. Al principio el agua está demasiado fría para Tom, pero a los cinco minutos ya no quiere salir. La pileta cierra a las ocho, y ellos dos son los últimos en irse."],
    [ch("¿Cómo van a la pileta?", ["En bicicleta", "En auto", "En colectivo", "A pie"], "«mit dem Rad»"),
     ch("¿Cuánto pagan los dos?", ["Diez euros", "Cinco euros", "Dos euros", "Ocho euros"], "«zahlen zehn Euro»"),
     ch("¿Qué se olvidó Lea?", ["La toalla", "El dinero", "El celular", "Las llaves"], "«ihr Handtuch vergessen»"),
     tf("Tom trajo dos toallas.", true, "«hat Tom zwei dabei»"),
     tf("Tom sale enseguida del agua.", false, "«möchte er nicht mehr raus»"),
     tf("Se van temprano.", false, "«gehen als Letzte»")]),
  "museum-a2": reading("Sonntag im Museum", "Leer sobre una visita al museo.", [], [], "Das kleine Bild",
    ["Tom ist Student und bekommt im Museum eine Ermäßigung. Er gibt seine Tasche ab und geht mit einer Gruppe zur Führung. Eine Frau erzählt viel über die Bilder. Fotografieren darf man, aber ohne Blitz.", "Alle stehen vor einem großen, berühmten Bild. Tom gefällt aber ein kleines Bild in der Ecke am besten. Es ist über hundert Jahre alt und zeigt eine Straße im Regen. Am Ende kauft er eine Karte mit diesem Bild und schickt sie seiner Oma."],
    ["Tom es estudiante y en el museo le hacen un descuento. Deja su bolso y va con un grupo a la visita guiada. Una mujer cuenta mucho sobre los cuadros. Se pueden sacar fotos, pero sin flash.", "Todos están parados frente a un cuadro grande y famoso. Pero a Tom el que más le gusta es un cuadro chico en el rincón. Tiene más de cien años y muestra una calle bajo la lluvia. Al final compra una postal con ese cuadro y se la manda a su abuela."],
    [ch("¿Por qué paga menos Tom?", ["Es estudiante", "Es domingo", "Va con un grupo", "Conoce a la guía"], "«ist Student»"),
     ch("¿Qué cuadro le gusta más?", ["Uno chico en el rincón", "El más grande", "El más famoso", "Ninguno"], "«ein kleines Bild in der Ecke»"),
     ch("¿Qué muestra el cuadro?", ["Una calle bajo la lluvia", "Un jardín", "Una mujer", "El mar"], "«eine Straße im Regen»"),
     tf("Se pueden sacar fotos con flash.", false, "«ohne Blitz»"),
     tf("El cuadro tiene más de cien años.", true, "«über hundert Jahre alt»"),
     tf("Le manda una postal a su abuela.", true, "«schickt sie seiner Oma»")]),
  "rezept-a2": reading("Omas Zwiebelkuchen", "Leer una receta contada como historia.", [], [], "Max kocht allein",
    ["Max möchte Omas Zwiebelkuchen machen. Zuerst schneidet er die Zwiebeln klein und muss dabei weinen. Dann gibt er Mehl und Butter dazu und rührt alles gut um. Aber etwas fehlt: Er hat keine Eier!", "Er geht zu seiner Nachbarin, und sie gibt ihm drei. Zum Schluss kommt der Käse darüber, und der Kuchen kommt für vierzig Minuten in den Ofen. Am Abend essen Max und die Nachbarin zusammen. Er ist nicht so gut wie bei Oma, aber fast."],
    ["Max quiere hacer la tarta de cebolla de la abuela. Primero pica las cebollas y mientras tanto llora. Después agrega harina y manteca y revuelve todo bien. Pero falta algo: ¡no tiene huevos!", "Va a lo de su vecina, y ella le da tres. Al final pone el queso por encima, y la tarta va al horno durante cuarenta minutos. A la noche, Max y la vecina comen juntos. No está tan buena como la de la abuela, pero casi."],
    [ch("¿Qué le falta a Max?", ["Huevos", "Queso", "Harina", "Manteca"], "«Er hat keine Eier!»"),
     ch("¿Quién lo ayuda?", ["Su vecina", "Su abuela", "Un amigo", "Nadie"], "«Er geht zu seiner Nachbarin»"),
     ch("¿Cuántos huevos recibe?", ["Tres", "Dos", "Cuatro", "Uno"], "«sie gibt ihm drei»"),
     tf("Max llora mientras corta las cebollas.", true, "«muss dabei weinen»"),
     tf("Max come solo.", false, "«essen Max und die Nachbarin zusammen»"),
     tf("La tarta le sale mejor que a la abuela.", false, "«nicht so gut wie bei Oma»")]),
  "schluessel-a2": reading("Nur kurz zum Müll", "Leer sobre alguien que se queda afuera.", [], [], "Eva vor der Tür",
    ["Eva bringt am Abend nur kurz den Müll nach unten. Da fällt die Tür zu. Der Schlüssel liegt noch in der Wohnung, und das Handy auch. Eva steht ohne Jacke im Treppenhaus.", "Sie klingelt bei ihrem Nachbarn Herrn Neumann. Er hat leider keinen Ersatzschlüssel, aber ein Telefon. Eva ruft den Schlüsseldienst und fragt zuerst nach dem Preis. Nach einer halben Stunde ist die Tür wieder offen. Am nächsten Tag gibt sie Herrn Neumann einen Ersatzschlüssel."],
    ["A la noche, Eva baja un momento a sacar la basura. Entonces la puerta se cierra. La llave quedó adentro del departamento, y el celular también. Eva está en la escalera del edificio, sin campera.", "Toca el timbre en lo de su vecino, el señor Neumann. Lamentablemente él no tiene una llave de repuesto, pero sí un teléfono. Eva llama al cerrajero y primero pregunta el precio. Media hora después, la puerta está abierta otra vez. Al día siguiente le da al señor Neumann una llave de repuesto."],
    [ch("¿Para qué salió Eva?", ["Para sacar la basura", "Para comprar", "Para trabajar", "Para pasear"], "«bringt … den Müll nach unten»"),
     ch("¿Qué tiene Herr Neumann?", ["Un teléfono", "Una llave de repuesto", "Una campera", "Una escalera"], "«aber ein Telefon»"),
     ch("¿Qué pregunta primero Eva al cerrajero?", ["El precio", "Su nombre", "La hora", "La dirección"], "«fragt zuerst nach dem Preis»"),
     tf("Eva tiene el celular en la mano.", false, "«und das Handy auch»"),
     tf("La puerta se abre después de media hora.", true, "«Nach einer halben Stunde»"),
     tf("Ahora Herr Neumann tiene una llave de repuesto.", true, "«gibt sie Herrn Neumann einen Ersatzschlüssel»")]),
};

const P: Record<string, Lesson> = {
  "schwimmbad-a2": practice("pileta", "Repasar la visita a la pileta con situaciones nuevas.", [
    pcz("Die Kinder ziehen ___ schnell um.", "Los chicos se cambian rápido.", ["sich", "mich", "uns", "sie"], "sich", "Tercera persona: «sich»."),
    pcz("Nach ___ Schwimmen habe ich immer Hunger.", "Después de nadar siempre tengo hambre.", ["dem", "der", "das", "den"], "dem", "«nach» + dativo; «das Schwimmen» es neutro."),
    pcz("Die Suppe ist ___ zu heiß.", "La sopa está demasiado caliente para mí.", ["mir", "mich", "ich", "meine"], "mir", "Para mí: dativo."),
    qz("En un cartel dice «Bitte vor dem Schwimmen duschen». ¿Qué tenés que hacer?", ["Ducharte antes de nadar", "Ducharte después de nadar", "No ducharte", "Traer una toalla"], "Ducharte antes de nadar", "«vor» = antes de."),
    { kind: "build", es: "Me olvidé la toalla", answer: "Ich habe mein Handtuch vergessen", extra: ["bin", "meine", "vergesse"] },
    { kind: "write", es: "Pedí una entrada para adultos.", references: ["Eine Eintrittskarte für Erwachsene, bitte", "Eine Karte für Erwachsene, bitte"] },
    { kind: "dictation", de: "Das Schwimmbad schließt um acht", es: "La pileta cierra a las ocho" },
    { kind: "speak", de: "Wo kann ich mich umziehen", es: "¿Dónde me puedo cambiar?" },
  ], "Al lado del agua", "Dos amigos en la pileta", [
    ["f", "Eva", "Komm rein, Jan!", "¡Metete, Jan!"],
    ["m", "Jan", "Nein danke. Das Wasser ist mir zu kalt.", "No, gracias. El agua está demasiado fría para mí."],
    ["f", "Eva", "Nach zwei Minuten ist es warm!", "¡A los dos minutos está calentita!"],
    ["m", "Jan", "Das sagst du immer. Außerdem habe ich mein Handtuch vergessen.", "Siempre decís lo mismo. Además, me olvidé la toalla."],
  ], [
    ch("¿Por qué no se mete Jan?", ["El agua está fría para él", "No sabe nadar", "Está enfermo", "La pileta está cerrada"], "«mir zu kalt»"),
    ch("¿Qué se olvidó?", ["La toalla", "La entrada", "Las llaves", "El dinero"], "«mein Handtuch vergessen»"),
    tf("Eva ya está en el agua.", true, "«Komm rein, Jan!»"),
  ]),
  "museum-a2": practice("museo", "Repasar la visita al museo con situaciones nuevas.", [
    pcz("Hier ___ man nicht essen.", "Acá no se puede comer.", ["darf", "dürfen", "muss", "möchte"], "darf", "Prohibición: «darf … nicht»."),
    pcz("Von allen Farben gefällt mir Blau ___ besten.", "De todos los colores, el azul es el que más me gusta.", ["am", "im", "zum", "beim"], "am", "Superlativo."),
    pcz("___ Haus ist sehr alt.", "Esta casa es muy vieja.", ["Dieses", "Dieser", "Diese", "Diesen"], "Dieses", "«das Haus» → «dieses Haus»."),
    qz("Querés saber si pagás menos por ser estudiante. ¿Qué preguntás?", ["Gibt es eine Ermäßigung?", "Gibt es eine Führung?", "Darf man fotografieren?", "Wo ist der Ausgang?"], "Gibt es eine Ermäßigung?", "«Ermäßigung» = descuento."),
    { kind: "build", es: "Los bolsos los tiene que dejar acá", answer: "Die Taschen müssen Sie hier abgeben", extra: ["muss", "Der", "nehmen"] },
    { kind: "write", es: "Preguntá cuándo empieza la próxima visita guiada.", references: ["Wann beginnt die nächste Führung", "Um wie viel Uhr beginnt die nächste Führung"] },
    { kind: "dictation", de: "Dieses Bild ist über hundert Jahre alt", es: "Este cuadro tiene más de cien años" },
    { kind: "speak", de: "Darf man hier fotografieren", es: "¿Se pueden sacar fotos acá?" },
  ], "Frente a un cuadro", "Dos amigos opinan", [
    ["f", "Lea", "Das Bild hier gefällt mir am besten.", "Este cuadro es el que más me gusta."],
    ["m", "Jan", "Wirklich? Ich sehe nur drei blaue Linien.", "¿En serio? Yo solo veo tres líneas azules."],
    ["f", "Lea", "Das ist das Meer!", "¡Es el mar!"],
    ["m", "Jan", "Ach so. Darf man hier fotografieren? Meine Tochter malt genau so.", "Ah, claro. ¿Se pueden sacar fotos acá? Mi hija pinta igualito."],
  ], [
    ch("¿Qué ve Jan en el cuadro?", ["Tres líneas azules", "Un barco", "Una casa", "Un perro"], "«nur drei blaue Linien»"),
    ch("¿Qué es para Lea?", ["El mar", "El cielo", "Una calle", "Un jardín"], "«Das ist das Meer!»"),
    tf("A Lea no le gusta el cuadro.", false, "«gefällt mir am besten»"),
  ]),
  "rezept-a2": practice("recetas", "Repasar los pasos de una receta con situaciones nuevas.", [
    pcz("___ fehlt noch das Salz.", "Me falta la sal.", ["Mir", "Mich", "Ich", "Meine"], "Mir", "«fehlen» + dativo."),
    pcz("Zuerst ___ man das Gemüse.", "Primero se lava la verdura.", ["wäscht", "waschen", "wasche", "gewaschen"], "wäscht", "«man» va con tercera persona: «wäscht»."),
    pcz("Die Pizza kommt in ___ Ofen.", "La pizza va al horno.", ["den", "dem", "der", "das"], "den", "Hacia adentro: acusativo."),
    qz("¿Cuál es el orden correcto?", ["zuerst – dann – zum Schluss", "zum Schluss – zuerst – dann", "dann – zum Schluss – zuerst", "zuerst – zum Schluss – dann"], "zuerst – dann – zum Schluss", "Primero, después, al final."),
    { kind: "build", es: "Después se agrega la harina", answer: "Dann gibt man das Mehl dazu", extra: ["geben", "der", "Zuerst"] },
    { kind: "write", es: "Decí que hay que revolver todo bien.", references: ["Man muss alles gut umrühren", "Du musst alles gut umrühren"] },
    { kind: "dictation", de: "Mir fehlen noch zwei Eier", es: "Me faltan dos huevos" },
    { kind: "speak", de: "Der Kuchen kommt für vierzig Minuten in den Ofen", es: "La tarta va al horno durante cuarenta minutos" },
  ], "Panqueques", "Dos compañeros de piso cocinan", [
    ["m", "Tom", "Ich mache Pfannkuchen. Aber mir fehlen noch zwei Eier.", "Hago panqueques. Pero me faltan dos huevos."],
    ["f", "Lea", "Im Kühlschrank sind noch drei.", "En la heladera quedan tres."],
    ["m", "Tom", "Super. Und jetzt? Kommt die Milch dazu?", "Genial. ¿Y ahora? ¿Se agrega la leche?"],
    ["f", "Lea", "Ja, und man muss alles gut umrühren.", "Sí, y hay que revolver todo bien."],
  ], [
    ch("¿Qué cocina Tom?", ["Panqueques", "Una sopa", "Una pizza", "Tarta de cebolla"], "«Pfannkuchen»"),
    ch("¿Cuántos huevos hay en la heladera?", ["Tres", "Dos", "Ninguno", "Seis"], "«noch drei»"),
    tf("La receta lleva leche.", true, "«Kommt die Milch dazu?» – «Ja»"),
  ]),
  "schluessel-a2": practice("sin llaves", "Repasar cómo pedir ayuda con situaciones nuevas.", [
    pcz("Das Handy ___ auf dem Tisch.", "El celular está sobre la mesa.", ["liegt", "legt", "liegen", "gelegt"], "liegt", "«liegen» = estar; «legen» = poner."),
    pcz("Wir haben ___ ausgesperrt.", "Nos quedamos afuera sin llaves.", ["uns", "sich", "mich", "euch"], "uns", "wir → uns."),
    pcz("Ich warte hier, ___ du kommst.", "Espero acá hasta que vengas.", ["bis", "seit", "vor", "nach"], "bis", "Hasta que."),
    qz("¿Qué es un «Ersatzschlüssel»?", ["una llave de repuesto", "una puerta nueva", "un cerrajero", "una llave rota"], "una llave de repuesto", "«Ersatz» = repuesto, reemplazo."),
    { kind: "build", es: "Tengo que llamar al cerrajero", answer: "Ich muss den Schlüsseldienst rufen", extra: ["der", "müssen", "gerufen"] },
    { kind: "write", es: "Preguntá cuánto cuesta más o menos.", references: ["Was kostet das ungefähr", "Wie viel kostet das ungefähr"] },
    { kind: "dictation", de: "Ich habe mich ausgesperrt", es: "Me quedé afuera sin llaves" },
    { kind: "speak", de: "Hat der Nachbar einen Ersatzschlüssel", es: "¿El vecino tiene una llave de repuesto?" },
  ], "En la escalera", "Un joven y su vecina", [
    ["m", "Jan", "Guten Abend, Frau Beck. Ich habe mich ausgesperrt.", "Buenas noches, señora Beck. Me quedé afuera sin llaves."],
    ["f", "Frau Beck", "Schon wieder? Kommen Sie rein!", "¿Otra vez? ¡Pase!"],
    ["m", "Jan", "Danke. Haben Sie noch meinen Ersatzschlüssel?", "Gracias. ¿Todavía tiene mi llave de repuesto?"],
    ["f", "Frau Beck", "Natürlich, er liegt in der Küche. Möchten Sie einen Tee?", "Por supuesto, está en la cocina. ¿Quiere un té?"],
  ], [
    ch("¿Quién tiene la llave de repuesto?", ["Frau Beck", "Jan", "El cerrajero", "Nadie"], "«er liegt in der Küche»"),
    ch("¿Qué le ofrece Frau Beck?", ["Un té", "Un café", "Una sopa", "Plata"], "«Möchten Sie einen Tee?»"),
    tf("Es la primera vez que le pasa a Jan.", false, "«Schon wieder?»"),
  ]),
};

const L: Record<string, Lesson> = {
  "schwimmbad-a2": listening("una consulta larga en la pileta", "Seguir una conversación larga en la caja de la pileta.", "En la pileta", "Una madre y un empleado", [
    ["f", "Frau Aydin", "Guten Tag. Eine Eintrittskarte für Erwachsene, bitte. Und zwei für Kinder.", "Buen día. Una entrada para adultos, por favor. Y dos para chicos."],
    ["m", "Herr Roth", "Wie alt sind die Kinder?", "¿Cuántos años tienen los chicos?"],
    ["f", "Frau Aydin", "Vier und neun.", "Cuatro y nueve."],
    ["m", "Herr Roth", "Bis fünf Jahre ist es kostenlos. Das macht acht Euro.", "Hasta los cinco años es gratis. Son ocho euros."],
    ["f", "Frau Aydin", "Schön! Wo kann ich mich umziehen?", "¡Qué bien! ¿Dónde me puedo cambiar?"],
    ["m", "Herr Roth", "Die Treppe runter und dann rechts.", "Bajando la escalera y después a la derecha."],
    ["f", "Frau Aydin", "Ist das Wasser warm?", "¿El agua está tibia?"],
    ["m", "Herr Roth", "Für Kinder ja, dreißig Grad. Aber man muss vor dem Schwimmen duschen.", "Para los chicos sí, treinta grados. Pero hay que ducharse antes de nadar."],
    ["f", "Frau Aydin", "Oh nein, ich habe mein Handtuch vergessen!", "¡Ay, no, me olvidé la toalla!"],
    ["m", "Herr Roth", "Sie können hier eins leihen. Das kostet zwei Euro.", "Puede alquilar una acá. Cuesta dos euros."],
    ["f", "Frau Aydin", "Gern. Und wie lange ist heute offen?", "Con gusto. ¿Y hasta qué hora está abierto hoy?"],
    ["m", "Herr Roth", "Das Schwimmbad schließt um acht.", "La pileta cierra a las ocho."],
  ], [
    ch("¿Quién entra gratis?", ["El chico de cuatro años", "El chico de nueve años", "Los dos chicos", "Nadie"], "«Bis fünf Jahre ist es kostenlos»"),
    ch("¿Dónde está el vestuario?", ["Abajo a la derecha", "Arriba a la izquierda", "Al lado de la caja", "Afuera"], "«Die Treppe runter und dann rechts»"),
    ch("¿A qué temperatura está el agua de los chicos?", ["Treinta grados", "Trece grados", "Veinte grados", "Ocho grados"], "«dreißig Grad»"),
    ch("¿Cuánto cuesta la toalla?", ["Dos euros", "Ocho euros", "Cinco euros", "Nada"], "«Das kostet zwei Euro»"),
    tf("Frau Aydin trajo su toalla.", false, "«mein Handtuch vergessen»"),
    tf("Hoy cierran a las ocho.", true, "«schließt um acht»"),
  ]),
  "museum-a2": listening("una visita larga al museo", "Seguir una conversación larga en un museo.", "En el museo", "Un visitante y una guía", [
    ["m", "Tom", "Guten Tag. Wann beginnt die nächste Führung?", "Buen día. ¿Cuándo empieza la próxima visita guiada?"],
    ["f", "Frau Lenz", "Um halb drei. Haben Sie schon eine Karte?", "A las dos y media. ¿Ya tiene entrada?"],
    ["m", "Tom", "Noch nicht. Gibt es eine Ermäßigung für Studenten?", "Todavía no. ¿Hay descuento para estudiantes?"],
    ["f", "Frau Lenz", "Ja, sechs Euro statt zehn. Die Führung ist kostenlos.", "Sí, seis euros en vez de diez. La visita guiada es gratis."],
    ["m", "Tom", "Super. Darf man hier fotografieren?", "Genial. ¿Se pueden sacar fotos acá?"],
    ["f", "Frau Lenz", "Ja, aber bitte ohne Blitz. Die Taschen müssen Sie hier abgeben.", "Sí, pero por favor sin flash. Los bolsos los tiene que dejar acá."],
    ["m", "Tom", "Kein Problem.", "No hay problema."],
    ["f", "Frau Lenz", "So, hier beginnen wir. Dieses Bild ist über hundert Jahre alt.", "Bueno, empezamos acá. Este cuadro tiene más de cien años."],
    ["m", "Tom", "Wer ist die Frau auf dem Bild?", "¿Quién es la mujer del cuadro?"],
    ["f", "Frau Lenz", "Das ist die Schwester des Malers.", "Es la hermana del pintor."],
    ["m", "Tom", "Sie sieht traurig aus. Aber das Bild hier gefällt mir am besten.", "Se la ve triste. Pero este cuadro es el que más me gusta."],
    ["f", "Frau Lenz", "Mir auch! Kommen Sie, wir gehen weiter.", "¡A mí también! Venga, seguimos."],
  ], [
    ch("¿A qué hora empieza la visita?", ["A las 2:30", "A las 3:30", "A las 3:00", "A las 2:00"], "«Um halb drei»"),
    ch("¿Cuánto paga un estudiante?", ["Seis euros", "Diez euros", "Tres euros", "Nada"], "«sechs Euro statt zehn»"),
    ch("¿Quién es la mujer del cuadro?", ["La hermana del pintor", "La madre del pintor", "Una reina", "Nadie lo sabe"], "«die Schwester des Malers»"),
    ch("¿Cómo se la ve?", ["Triste", "Contenta", "Enojada", "Cansada"], "«Sie sieht traurig aus»"),
    tf("La visita guiada cuesta seis euros.", false, "«Die Führung ist kostenlos»"),
    tf("Se pueden sacar fotos sin flash.", true, "«ohne Blitz»"),
  ]),
  "rezept-a2": listening("una receta larga por teléfono", "Seguir una receta completa explicada por teléfono.", "Por teléfono", "Una abuela y su nieto", [
    ["m", "Max", "Hallo Oma! Ich möchte deinen Zwiebelkuchen machen. Hast du Zeit?", "¡Hola, abuela! Quiero hacer tu tarta de cebolla. ¿Tenés tiempo?"],
    ["f", "Oma", "Natürlich! Was hast du zu Hause?", "¡Por supuesto! ¿Qué tenés en casa?"],
    ["m", "Max", "Zwiebeln, Mehl, Butter und Käse. Mir fehlen noch zwei Eier.", "Cebollas, harina, manteca y queso. Me faltan dos huevos."],
    ["f", "Oma", "Dann geh erst einkaufen. Du brauchst auch Milch.", "Entonces andá primero a comprar. También necesitás leche."],
    ["m", "Max", "Gut. Und wie geht es dann?", "Bien. ¿Y cómo sigue?"],
    ["f", "Oma", "Zuerst schneidet man die Zwiebeln klein. Ein Kilo!", "Primero se pican las cebollas. ¡Un kilo!"],
    ["m", "Max", "Ein Kilo? Da muss ich ja weinen!", "¿Un kilo? ¡Voy a llorar!"],
    ["f", "Oma", "Das gehört dazu. Dann gibt man das Mehl dazu, und man muss alles gut umrühren.", "Es parte de la receta. Después se agrega la harina, y hay que revolver todo bien."],
    ["m", "Max", "Und wann kommt der Käse?", "¿Y cuándo va el queso?"],
    ["f", "Oma", "Zum Schluss kommt der Käse darüber.", "Al final se pone el queso por encima."],
    ["m", "Max", "Wie lange bleibt der Kuchen im Ofen?", "¿Cuánto tiempo queda la tarta en el horno?"],
    ["f", "Oma", "Vierzig Minuten. Und bring mir morgen ein Stück!", "Cuarenta minutos. ¡Y mañana traeme una porción!"],
  ], [
    ch("¿Qué tiene que comprar Max?", ["Huevos y leche", "Harina y queso", "Cebollas", "Manteca y sal"], "«Mir fehlen noch zwei Eier», «auch Milch»"),
    ch("¿Cuántas cebollas lleva?", ["Un kilo", "Dos kilos", "Medio kilo", "Dos cebollas"], "«Ein Kilo!»"),
    ch("¿Qué va al final?", ["El queso", "La harina", "La leche", "Las cebollas"], "«Zum Schluss kommt der Käse darüber»"),
    ch("¿Qué pide la abuela?", ["Una porción", "Una foto", "La receta", "Un kilo de cebollas"], "«bring mir morgen ein Stück»"),
    tf("Max ya tiene queso.", true, "«Butter und Käse»"),
    tf("La tarta queda una hora en el horno.", false, "«Vierzig Minuten»"),
  ]),
  "schluessel-a2": listening("una llamada larga al cerrajero", "Seguir una llamada larga y anotar precio, dirección y demora.", "Por teléfono", "Una joven y un cerrajero", [
    ["m", "Herr Said", "Schlüsseldienst Said, guten Abend!", "Cerrajería Said, ¡buenas noches!"],
    ["f", "Eva", "Guten Abend. Ich habe mich ausgesperrt.", "Buenas noches. Me quedé afuera sin llaves."],
    ["m", "Herr Said", "Haben Sie den Schlüssel verloren?", "¿Perdió la llave?"],
    ["f", "Eva", "Nein, der Schlüssel liegt noch in der Wohnung.", "No, la llave quedó adentro del departamento."],
    ["m", "Herr Said", "Hat der Nachbar einen Ersatzschlüssel?", "¿El vecino tiene una llave de repuesto?"],
    ["f", "Eva", "Leider nicht. Was kostet das ungefähr?", "Lamentablemente no. ¿Cuánto cuesta más o menos?"],
    ["m", "Herr Said", "Bis zehn Uhr abends achtzig Euro. Danach hundertzwanzig.", "Hasta las diez de la noche, ochenta euros. Después, ciento veinte."],
    ["f", "Eva", "Jetzt ist es halb zehn. Wie lange dauert es, bis Sie kommen?", "Ahora son las nueve y media. ¿Cuánto tarda en venir?"],
    ["m", "Herr Said", "Zwanzig Minuten. Wie ist die Adresse?", "Veinte minutos. ¿Cuál es la dirección?"],
    ["f", "Eva", "Gartenstraße fünf, im dritten Stock.", "Calle Garten 5, en el tercer piso."],
    ["m", "Herr Said", "Gut. Haben Sie einen Ausweis dabei?", "Bien. ¿Tiene un documento encima?"],
    ["f", "Eva", "Nein, der liegt auch in der Wohnung!", "¡No, también quedó adentro del departamento!"],
  ], [
    ch("¿Cuánto cuesta antes de las diez?", ["Ochenta euros", "Ciento veinte euros", "Dieciocho euros", "Veinte euros"], "«Bis zehn Uhr abends achtzig Euro»"),
    ch("¿Qué hora es?", ["Las 9:30", "Las 10:30", "Las 10:00", "Las 8:30"], "«halb zehn»"),
    ch("¿Cuánto tarda el cerrajero?", ["Veinte minutos", "Media hora", "Diez minutos", "Dos horas"], "«Zwanzig Minuten»"),
    ch("¿Dónde vive Eva?", ["En el tercer piso", "En el quinto piso", "En la planta baja", "En el segundo piso"], "«im dritten Stock»"),
    tf("Eva perdió la llave en la calle.", false, "«liegt noch in der Wohnung»"),
    tf("El documento de Eva está adentro.", true, "«der liegt auch in der Wohnung»"),
  ]),
};

const T: Record<string, Lesson> = {
  "schwimmbad-a2": thema("palabras de la pileta", "🛟", "Sumar palabras de la pileta.", ["Estas palabras aparecen en cualquier pileta."], ["Pileta."], [
    w("der Bademeister", "el bañero", "🛟", "Der Bademeister passt auf die Kinder auf.", "El bañero cuida a los chicos."),
    w("die Rutsche", "el tobogán", "🛝", "Die Rutsche ist fünfzig Meter lang.", "El tobogán tiene cincuenta metros de largo."),
    w("die Badehose", "la malla (de varón)", "🩳", "Meine Badehose ist noch nass.", "Mi malla todavía está mojada."),
  ], [
    cz("Der ___ passt auf die Kinder auf.", "El bañero cuida a los chicos.", ["Bademeister", "Kellner", "Fahrer", "Verkäufer"], "Bademeister", "Trabaja al lado del agua."),
    cz("Meine ___ ist noch nass.", "Mi malla todavía está mojada.", ["Badehose", "Tasche", "Jacke", "Mütze"], "Badehose", "Para nadar."),
    { kind: "build", es: "El tobogán tiene cincuenta metros de largo", answer: "Die Rutsche ist fünfzig Meter lang", extra: ["Der", "hat", "kurz"] },
    { kind: "write", es: "Decí que tu malla todavía está mojada.", references: ["Meine Badehose ist noch nass", "Meine Badehose ist immer noch nass"] },
    { kind: "dictation", de: "Der Bademeister passt auf die Kinder auf", es: "El bañero cuida a los chicos" },
  ], "En el borde", "Una madre y su hijo", [
    ["m", "Max", "Mama, die Rutsche ist fünfzig Meter lang! Darf ich?", "¡Mamá, el tobogán tiene cincuenta metros de largo! ¿Puedo?"],
    ["f", "Frau Beck", "Ja, der Bademeister passt auf die Kinder auf.", "Sí, el bañero cuida a los chicos."],
    ["m", "Max", "Super! Und danach möchte ich ein Eis.", "¡Genial! Y después quiero un helado."],
  ], [
    ch("¿Cuánto mide el tobogán?", ["Cincuenta metros", "Quince metros", "Cinco metros", "Cien metros"], "«fünfzig Meter lang»"),
    ch("¿Qué quiere Max después?", ["Un helado", "Una pizza", "Ir a casa", "Dormir"], "«ein Eis»"),
    tf("La madre lo deja ir al tobogán.", true, "«Ja, der Bademeister passt … auf»"),
  ]),
  "museum-a2": thema("palabras del museo", "🏛️", "Sumar palabras del museo.", ["Estas palabras aparecen en un museo."], ["Museo."], [
    w("der Audioguide", "la audioguía", "🎧", "Der Audioguide kostet drei Euro extra.", "La audioguía cuesta tres euros aparte."),
    w("der Rundgang", "el recorrido", "🚶", "Der Rundgang dauert eine Stunde.", "El recorrido dura una hora."),
    w("die Statue", "la estatua", "🗿", "Die Statue steht im Garten.", "La estatua está en el jardín."),
  ], [
    cz("Der ___ dauert eine Stunde.", "El recorrido dura una hora.", ["Rundgang", "Audioguide", "Eingang", "Unterricht"], "Rundgang", "Caminar por todas las salas."),
    cz("Die ___ steht im Garten.", "La estatua está en el jardín.", ["Statue", "Bank", "Blume", "Lampe"], "Statue", "Figura de piedra o metal."),
    { kind: "build", es: "La audioguía cuesta tres euros aparte", answer: "Der Audioguide kostet drei Euro extra", extra: ["Die", "kosten", "dreißig"] },
    { kind: "write", es: "Decí que el recorrido dura una hora.", references: ["Der Rundgang dauert eine Stunde", "Der Rundgang dauert ungefähr eine Stunde"] },
    { kind: "dictation", de: "Die Statue steht im Garten", es: "La estatua está en el jardín" },
  ], "Antes de entrar", "Una pareja planea la visita", [
    ["f", "Eva", "Der Rundgang dauert eine Stunde. Nehmen wir einen Audioguide?", "El recorrido dura una hora. ¿Tomamos una audioguía?"],
    ["m", "Tom", "Der Audioguide kostet drei Euro extra. Ich lese lieber.", "La audioguía cuesta tres euros aparte. Yo prefiero leer."],
    ["f", "Eva", "Schau mal, die Statue steht im Garten!", "¡Mirá, la estatua está en el jardín!"],
    ["m", "Tom", "Das ist keine Statue. Das ist eine alte Bank!", "Eso no es una estatua. ¡Es un banco viejo!"],
  ], [
    ch("¿Cuánto dura el recorrido?", ["Una hora", "Tres horas", "Media hora", "Todo el día"], "«eine Stunde»"),
    ch("¿Qué hay realmente en el jardín, según Tom?", ["Un banco viejo", "Una estatua", "Un auto", "Un cuadro"], "«eine alte Bank»"),
    tf("Tom quiere una audioguía.", false, "«Ich lese lieber»"),
  ]),
  "rezept-a2": thema("palabras para hornear", "🥣", "Sumar palabras de la cocina.", ["Estas palabras aparecen en casi todas las recetas de horno."], ["Hornear."], [
    w("die Schüssel", "el bol", "🥣", "Die Schüssel ist zu klein.", "El bol es demasiado chico."),
    w("der Teig", "la masa", "🫓", "Der Teig muss eine Stunde ruhen.", "La masa tiene que descansar una hora."),
    w("das Backblech", "la asadera", "🍪", "Das Backblech ist noch heiß.", "La asadera todavía está caliente."),
  ], [
    cz("Der ___ muss eine Stunde ruhen.", "La masa tiene que descansar una hora.", ["Teig", "Käse", "Löffel", "Ofen"], "Teig", "Harina, agua, huevos…"),
    cz("Das ___ ist noch heiß.", "La asadera todavía está caliente.", ["Backblech", "Messer", "Wasser", "Essen"], "Backblech", "La chapa que va al horno."),
    { kind: "build", es: "El bol es demasiado chico", answer: "Die Schüssel ist zu klein", extra: ["Der", "sind", "groß"] },
    { kind: "write", es: "Decí que la masa tiene que descansar una hora.", references: ["Der Teig muss eine Stunde ruhen", "Der Teig muss noch eine Stunde ruhen"] },
    { kind: "dictation", de: "Das Backblech ist noch heiß", es: "La asadera todavía está caliente" },
  ], "Pizza casera", "Dos amigos en la cocina", [
    ["f", "Lea", "Der Teig muss eine Stunde ruhen.", "La masa tiene que descansar una hora."],
    ["m", "Jan", "Eine Stunde? Ich habe jetzt Hunger!", "¿Una hora? ¡Yo tengo hambre ahora!"],
    ["f", "Lea", "Vorsicht, das Backblech ist noch heiß!", "¡Cuidado, la asadera todavía está caliente!"],
    ["m", "Jan", "Au! Das habe ich gemerkt.", "¡Ay! Ya me di cuenta."],
  ], [
    ch("¿Cuánto tiene que descansar la masa?", ["Una hora", "Diez minutos", "Un día", "Nada"], "«eine Stunde ruhen»"),
    ch("¿Qué le pasa a Jan?", ["Se quema con la asadera", "Se corta", "Se duerme", "Rompe el bol"], "«Au! Das habe ich gemerkt»"),
    tf("Jan tiene hambre.", true, "«Ich habe jetzt Hunger!»"),
  ]),
  "schluessel-a2": thema("palabras de la puerta", "🚪", "Sumar palabras sobre puertas y llaves.", ["Estas palabras aparecen cuando tenés un problema con la puerta."], ["Puertas y llaves."], [
    w("das Türschloss", "la cerradura", "🔒", "Das Türschloss ist kaputt.", "La cerradura está rota."),
    w("der Türgriff", "el picaporte", "🚪", "Außen hat die Tür keinen Türgriff.", "Del lado de afuera la puerta no tiene picaporte."),
    w("die Haustür", "la puerta de calle", "🏠", "Die Haustür ist nachts immer zu.", "La puerta de calle está siempre cerrada a la noche."),
  ], [
    cz("Das ___ ist kaputt.", "La cerradura está rota.", ["Türschloss", "Fenster", "Telefon", "Licht"], "Türschloss", "Ahí entra la llave."),
    cz("Die ___ ist nachts immer zu.", "La puerta de calle está siempre cerrada a la noche.", ["Haustür", "Bibliothek", "Schule", "Küche"], "Haustür", "La entrada del edificio."),
    { kind: "build", es: "La cerradura está rota", answer: "Das Türschloss ist kaputt", extra: ["Der", "sind", "neu"] },
    { kind: "write", es: "Decí que la puerta de calle está siempre cerrada a la noche.", references: ["Die Haustür ist nachts immer zu", "Nachts ist die Haustür immer zu"] },
    { kind: "dictation", de: "Außen hat die Tür keinen Türgriff", es: "Del lado de afuera la puerta no tiene picaporte" },
  ], "Departamento nuevo", "Una inquilina y el encargado", [
    ["m", "Herr Neumann", "Die Haustür ist nachts immer zu. Hier sind zwei Schlüssel.", "La puerta de calle está siempre cerrada a la noche. Acá tiene dos llaves."],
    ["f", "Lea", "Danke. Und warum hat die Tür außen keinen Türgriff?", "Gracias. ¿Y por qué la puerta no tiene picaporte del lado de afuera?"],
    ["m", "Herr Neumann", "Das ist hier normal. Vergessen Sie nie den Schlüssel!", "Acá es normal. ¡Nunca se olvide la llave!"],
    ["f", "Lea", "Gut, dann bekommt meine Freundin einen.", "Bien, entonces una se la doy a mi amiga."],
  ], [
    ch("¿Cuántas llaves recibe Lea?", ["Dos", "Una", "Tres", "Ninguna"], "«zwei Schlüssel»"),
    ch("¿Qué va a hacer con una de las llaves?", ["Dársela a su amiga", "Dejarla en la puerta", "Devolverla", "Tirarla"], "«dann bekommt meine Freundin einen»"),
    tf("A la noche la puerta de calle queda abierta.", false, "«nachts immer zu»"),
  ]),
};

const F = {
  "schwimmbad-a2": { prompt: "Escribí un mensaje a un amigo para ir a la pileta: cuándo van, cuánto cuesta, qué hay que llevar y a qué hora cierra.", focus: ["Wir gehen am … ins Schwimmbad", "Eine Eintrittskarte kostet … / Vergiss dein Handtuch nicht!", "Man muss … / Das Schwimmbad schließt um …"], minSentences: 4 },
  "museum-a2": { prompt: "Escribí sobre una visita a un museo: qué preguntaste en la entrada, qué viste y qué te gustó más.", focus: ["Gibt es eine Ermäßigung …? / Wann beginnt die nächste Führung?", "Darf man hier fotografieren?", "Das Bild ist über … Jahre alt / … gefällt mir am besten"], minSentences: 4 },
  "rezept-a2": { prompt: "Escribí una receta simple: qué necesitás y los pasos en orden.", focus: ["Mir fehlt / fehlen noch …", "Zuerst schneidet man … / Dann gibt man … dazu", "Man muss alles gut umrühren / Zum Schluss …"], minSentences: 4 },
  "schluessel-a2": { prompt: "Escribí un mensaje a tu vecino: te quedaste afuera, dónde está la llave, qué necesitás y dónde esperás.", focus: ["Ich habe mich ausgesperrt / Der Schlüssel liegt noch in der Wohnung", "Hast du / Haben Sie einen Ersatzschlüssel?", "Ich muss den Schlüsseldienst rufen / Ich warte …"], minSentences: 4 },
};

export const PACK_LEBEN_42: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
