// A2: frases útiles para situaciones reales (compras, tren, departamento, fiestas).
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Compras
  unit("einkaufen-phrasen", "Frases para comprar", "🛒", "A2", "Preguntar dónde está algo, el precio y cómo pagar: las frases que usás en el super y en el negocio.", [
    lesson("a2-ek-fragen", "Preguntar y decidir", "Preguntar por productos y precios.", "🛒", [
      v("Wo finde ich die Milch?", "¿Dónde encuentro la leche?", "🥛", "Wo finde ich die Milch? Im Regal links.", "¿Dónde encuentro la leche? En la góndola de la izquierda."),
      v("Haben Sie noch Brot?", "¿Tiene pan todavía?", "🍞", "Haben Sie noch Brot? Ja, ganz frisch.", "¿Tiene pan todavía? Sí, bien fresco."),
      v("Was kostet das Kilo?", "¿Cuánto cuesta el kilo?", "⚖️", "Was kostet das Kilo? Drei Euro.", "¿Cuánto cuesta el kilo? Tres euros."),
      v("Ich nehme das.", "Me llevo eso.", "👍", "Ich nehme das. Danke schön.", "Me llevo eso. Muchas gracias."),
      v("Das ist zu teuer.", "Eso es demasiado caro.", "💸", "Das ist zu teuer. Haben Sie etwas Billigeres?", "Eso es demasiado caro. ¿Tiene algo más barato?"),
      v("Das war's.", "Eso es todo.", "✅", "Das war's, danke.", "Eso es todo, gracias."),
    ], [
      cz("___ finde ich die Butter?", "¿Dónde encuentro la manteca?", ["Wo", "Was", "Wer", "Wie"], "Wo", "«Wo» pregunta por el lugar."),
      cz("Das ist zu ___, ich nehme das andere.", "Eso es demasiado caro, me llevo el otro.", ["teuer", "frisch", "gut", "klein"], "teuer", "«zu teuer» = demasiado caro."),
      cz("Ich nehme das. ___ war's, danke.", "Me llevo eso. Eso es todo, gracias.", ["Das", "Wo", "Was", "Ich"], "Das", "«Das war's» = eso es todo."),
      cz("Was ___ das Kilo Äpfel?", "¿Cuánto cuesta el kilo de manzanas?", ["kostet", "nimmt", "findet", "macht"], "kostet", "«kostet» = cuesta."),
      { kind: "build", es: "¿Dónde encuentro la leche?", answer: "Wo finde ich die Milch", extra: ["Was", "kostet", "Brot"] },
      { kind: "write", es: "Decí que te llevás eso.", references: ["Ich nehme das", "Das nehme ich"] },
      { kind: "dictation", de: "Was kostet das Kilo", es: "¿Cuánto cuesta el kilo?" },
      { kind: "speak", de: "Das ist zu teuer", es: "Eso es demasiado caro" },
    ], "En el supermercado", "Un cliente pregunta a una empleada", [
      ["m", "Herr Lenz", "Entschuldigung, wo finde ich den Käse?", "Disculpe, ¿dónde encuentro el queso?"],
      ["f", "Frau Roth", "Da hinten, links neben dem Brot.", "Allá atrás, a la izquierda, junto al pan."],
      ["m", "Herr Lenz", "Was kostet das Kilo? Das ist zu teuer.", "¿Cuánto cuesta el kilo? Eso es demasiado caro."],
      ["f", "Frau Roth", "Dann nehmen Sie den hier. Der ist im Angebot.", "Entonces lleve este. Está en oferta."],
    ], [
      ch("¿Dónde está el queso?", ["Atrás, junto al pan", "Cerca de la caja", "En la entrada", "Afuera"], "«Da hinten, links neben dem Brot»"),
      ch("¿Qué le parece al cliente el primer queso?", ["Demasiado caro", "Demasiado feo", "Demasiado chico", "Demasiado viejo"], "«zu teuer»"),
      tf("El segundo queso está en oferta.", true, "«im Angebot»"),
    ], ["Con tres frases ya manejás casi todo en un negocio: dónde, cuánto y me lo llevo."], []),

    lesson("a2-ek-zahlen", "Pagar", "Pagar en la caja y pedir comprobantes.", "💳", [
      v("Kann ich mit Karte zahlen?", "¿Puedo pagar con tarjeta?", "💳", "Kann ich mit Karte zahlen? Ja, natürlich.", "¿Puedo pagar con tarjeta? Sí, por supuesto."),
      v("Bar oder mit Karte?", "¿Efectivo o con tarjeta?", "💶", "Bar oder mit Karte? Mit Karte, bitte.", "¿Efectivo o con tarjeta? Con tarjeta, por favor."),
      v("Stimmt so.", "Quédese con el vuelto.", "🪙", "Stimmt so. Danke und einen schönen Tag!", "Quédese con el vuelto. ¡Gracias y que tenga un buen día!"),
      v("Den Kassenzettel, bitte.", "El ticket, por favor.", "🧾", "Den Kassenzettel, bitte. Ich brauche ihn.", "El ticket, por favor. Lo necesito."),
      v("Ich brauche eine Tüte.", "Necesito una bolsa.", "🛍️", "Ich brauche eine Tüte. Was kostet sie?", "Necesito una bolsa. ¿Cuánto cuesta?"),
      v("Darf es sonst noch etwas sein?", "¿Algo más?", "❓", "Darf es sonst noch etwas sein? Nein, danke.", "¿Algo más? No, gracias."),
    ], [
      cz("Kann ich mit ___ zahlen?", "¿Puedo pagar con tarjeta?", ["Karte", "Tüte", "Brot", "Milch"], "Karte", "«mit Karte zahlen»."),
      cz("Bar ___ mit Karte?", "¿Efectivo o con tarjeta?", ["oder", "und", "aber", "weil"], "oder", "«oder» = o."),
      cz("Stimmt ___. Der Rest ist für Sie.", "Quédese con el vuelto. El resto es para usted.", ["so", "wie", "was", "wo"], "so", "«Stimmt so»."),
      cz("Darf es ___ noch etwas sein?", "¿Algo más?", ["sonst", "nicht", "bitte", "schon"], "sonst", "«sonst noch etwas»."),
      { kind: "build", es: "Necesito una bolsa", answer: "Ich brauche eine Tüte", extra: ["Karte", "braucht", "kostet"] },
      { kind: "write", es: "Preguntá si podés pagar con tarjeta.", references: ["Kann ich mit Karte zahlen", "Kann ich mit Karte bezahlen"] },
      { kind: "dictation", de: "Den Kassenzettel, bitte", es: "El ticket, por favor" },
      { kind: "speak", de: "Kann ich mit Karte zahlen", es: "¿Puedo pagar con tarjeta?" },
    ], "En la caja", "Una clienta paga", [
      ["f", "Frau Aydin", "Guten Tag. Das macht zwölf Euro. Bar oder mit Karte?", "Buen día. Son doce euros. ¿Efectivo o con tarjeta?"],
      ["m", "Herr Frei", "Kann ich mit Karte zahlen? Und ich brauche eine Tüte.", "¿Puedo pagar con tarjeta? Y necesito una bolsa."],
      ["f", "Frau Aydin", "Natürlich. Darf es sonst noch etwas sein?", "Por supuesto. ¿Algo más?"],
      ["m", "Herr Frei", "Nein, danke. Den Kassenzettel, bitte.", "No, gracias. El ticket, por favor."],
    ], [
      ch("¿Cuánto es el total?", ["Doce euros", "Dos euros", "Veinte euros", "Cinco euros"], "«zwölf Euro»"),
      ch("¿Cómo quiere pagar el cliente?", ["Con tarjeta", "En efectivo", "Con cheque", "No paga"], "«mit Karte zahlen»"),
      tf("El cliente no necesita ticket.", false, "«Den Kassenzettel, bitte»"),
    ], ["En Alemania se sigue pagando mucho en efectivo, así que preguntar «¿con tarjeta?» es muy común."], []),
  ], "Sos un vendedor amable de un supermercado alemán. Tuteás al usuario solo si él te tutea (si no, Sie). Le hacés preguntas simples (¿Qué desea? ¿Bar oder Karte?) y esperás frases cortas.", "Guten Tag! Kann ich Ihnen helfen? Was möchten Sie kaufen?", "¡Buen día! ¿Puedo ayudarlo? ¿Qué desea comprar?"),

  // ───────────────────────── Tren
  unit("bahn-phrasen", "Frases para viajar en tren", "🚆", "A2", "Horarios, andenes, transbordos y problemas: lo que hay que decir en la estación y en el tren.", [
    lesson("a2-bh-fahren", "Preguntar por el viaje", "Pedir información sobre horarios y andenes.", "🚆", [
      v("Wann fährt der nächste Zug?", "¿Cuándo sale el próximo tren?", "🕒", "Wann fährt der nächste Zug? In zehn Minuten.", "¿Cuándo sale el próximo tren? En diez minutos."),
      v("Von welchem Gleis fährt der Zug?", "¿De qué andén sale el tren?", "🚉", "Von welchem Gleis fährt der Zug? Von Gleis fünf.", "¿De qué andén sale el tren? Del andén cinco."),
      v("Muss ich umsteigen?", "¿Tengo que hacer transbordo?", "🔄", "Muss ich umsteigen? Ja, in Köln.", "¿Tengo que hacer transbordo? Sí, en Colonia."),
      v("Wie lange dauert die Fahrt?", "¿Cuánto dura el viaje?", "⏳", "Wie lange dauert die Fahrt? Etwa zwei Stunden.", "¿Cuánto dura el viaje? Unas dos horas."),
      v("Einmal hin und zurück.", "Uno de ida y vuelta.", "🎟️", "Einmal hin und zurück, bitte.", "Uno de ida y vuelta, por favor."),
      v("Ich möchte nach Köln.", "Quisiera ir a Colonia.", "📍", "Ich möchte nach Köln. Wie komme ich dahin?", "Quisiera ir a Colonia. ¿Cómo llego?"),
    ], [
      cz("Wann ___ der nächste Zug?", "¿Cuándo sale el próximo tren?", ["fährt", "läuft", "macht", "nimmt"], "fährt", "«fahren» para trenes."),
      cz("Von welchem ___ fährt der Zug nach Berlin?", "¿De qué andén sale el tren a Berlín?", ["Gleis", "Bahnhof", "Bus", "Tag"], "Gleis", "«Gleis» = andén."),
      cz("Muss ich ___? Ja, in Köln.", "¿Tengo que hacer transbordo? Sí, en Colonia.", ["umsteigen", "ankommen", "bleiben", "warten"], "umsteigen", "«umsteigen» = hacer transbordo."),
      cz("Einmal hin und ___, bitte.", "Uno de ida y vuelta, por favor.", ["zurück", "weg", "hier", "dort"], "zurück", "«hin und zurück» = ida y vuelta."),
      { kind: "build", es: "¿Cuándo sale el próximo tren?", answer: "Wann fährt der nächste Zug", extra: ["Wie", "kommt", "Gleis"] },
      { kind: "write", es: "Decí que querés ir a Colonia.", references: ["Ich möchte nach Köln", "Ich will nach Köln"] },
      { kind: "dictation", de: "Muss ich umsteigen", es: "¿Tengo que hacer transbordo?" },
      { kind: "speak", de: "Einmal hin und zurück, bitte", es: "Uno de ida y vuelta, por favor" },
    ], "En la ventanilla", "Un viajero pide información", [
      ["m", "Herr Neumann", "Guten Tag. Ich möchte nach Köln. Wann fährt der nächste Zug?", "Buen día. Quisiera ir a Colonia. ¿Cuándo sale el próximo tren?"],
      ["f", "Frau Beck", "Um zehn Uhr, von Gleis fünf. Sie müssen in Bonn umsteigen.", "A las diez, del andén cinco. Tiene que hacer transbordo en Bonn."],
      ["m", "Herr Neumann", "Wie lange dauert die Fahrt?", "¿Cuánto dura el viaje?"],
      ["f", "Frau Beck", "Etwa zwei Stunden. Einmal hin und zurück?", "Unas dos horas. ¿Uno de ida y vuelta?"],
    ], [
      ch("¿A qué hora sale el tren?", ["A las diez", "A las ocho", "A las doce", "A las dos"], "«Um zehn Uhr»"),
      ch("¿Dónde hay que hacer transbordo?", ["En Bonn", "En Berlín", "En Colonia", "En Viena"], "«in Bonn umsteigen»"),
      tf("El viaje dura cinco horas.", false, "«Etwa zwei Stunden»"),
    ], ["Estas frases las vas a usar casi sin pensar: son las que más se repiten en cualquier estación."], []),

    lesson("a2-bh-stoerung", "Problemas y asientos", "Hablar de demoras, asientos libres y tickets.", "🪑", [
      v("Der Zug hat Verspätung.", "El tren tiene demora.", "⏰", "Der Zug hat Verspätung. Wir warten.", "El tren tiene demora. Esperamos."),
      v("Der Zug fällt aus.", "El tren se cancela.", "❌", "Der Zug fällt aus. Wir nehmen den Bus.", "El tren se cancela. Tomamos el colectivo."),
      v("Ich habe den Zug verpasst.", "Perdí el tren.", "😩", "Ich habe den Zug verpasst. Was jetzt?", "Perdí el tren. ¿Y ahora?"),
      v("Ist dieser Platz frei?", "¿Está libre este asiento?", "🪑", "Ist dieser Platz frei? Ja, bitte.", "¿Está libre este asiento? Sí, por favor."),
      v("Wo kann ich ein Ticket kaufen?", "¿Dónde puedo comprar un boleto?", "🎫", "Wo kann ich ein Ticket kaufen? Am Automaten.", "¿Dónde puedo comprar un boleto? En la máquina."),
      v("Gute Fahrt!", "¡Buen viaje!", "🛤️", "Gute Fahrt! Und schreib mir bitte.", "¡Buen viaje! Y escribime, por favor."),
    ], [
      cz("Der Zug hat zwanzig Minuten ___.", "El tren tiene veinte minutos de demora.", ["Verspätung", "Gleis", "Platz", "Fahrt"], "Verspätung", "«Verspätung haben»."),
      cz("Ich habe den Zug ___.", "Perdí el tren.", ["verpasst", "gefahren", "gekauft", "gesehen"], "verpasst", "«verpassen» = perder (un tren)."),
      cz("Ist dieser ___ frei?", "¿Está libre este asiento?", ["Platz", "Zug", "Preis", "Tag"], "Platz", "«Platz» = asiento."),
      cz("Wo kann ich ein ___ kaufen?", "¿Dónde puedo comprar un boleto?", ["Ticket", "Gleis", "Zug", "Bahnhof"], "Ticket", "«Ticket» = boleto."),
      { kind: "build", es: "Perdí el tren", answer: "Ich habe den Zug verpasst", extra: ["Verspätung", "bin", "fahre"] },
      { kind: "write", es: "Preguntá si el asiento está libre.", references: ["Ist dieser Platz frei", "Ist der Platz frei", "Ist hier noch frei"] },
      { kind: "dictation", de: "Der Zug hat Verspätung", es: "El tren tiene demora" },
      { kind: "speak", de: "Wo kann ich ein Ticket kaufen", es: "¿Dónde puedo comprar un boleto?" },
    ], "En el andén", "Dos viajeros esperan", [
      ["f", "Frau Roth", "Entschuldigung, der Zug hat Verspätung, oder?", "Disculpe, el tren tiene demora, ¿no?"],
      ["m", "Herr Hahn", "Ja, zwanzig Minuten. Und der nächste fällt aus.", "Sí, veinte minutos. Y el próximo se cancela."],
      ["f", "Frau Roth", "Ich habe leider keinen Fahrschein. Wo kann ich ein Ticket kaufen?", "Lamentablemente no tengo boleto. ¿Dónde puedo comprar uno?"],
      ["m", "Herr Hahn", "Dort am Automaten. Gute Fahrt!", "Allá en la máquina. ¡Buen viaje!"],
    ], [
      ch("¿Cuánta demora tiene el tren?", ["Veinte minutos", "Dos horas", "Cinco minutos", "Un día"], "«zwanzig Minuten»"),
      ch("¿Dónde puede comprar el boleto?", ["En la máquina", "En el tren", "En el banco", "En el correo"], "«am Automaten»"),
      tf("El próximo tren sale a horario.", false, "«fällt aus»"),
    ], ["Cuando algo sale mal en el tren, estas frases te sacan del apuro."], []),
  ], "Sos un empleado de la estación de trenes. Tuteás o tratás de usted según cómo te hable el usuario. Le preguntás adónde quiere ir y le das horarios y andenes con frases cortas.", "Guten Tag! Wohin möchten Sie fahren?", "¡Buen día! ¿Adónde quiere viajar?"),

  // ───────────────────────── Departamento
  unit("wohnung-phrasen", "Frases para el departamento", "🏠", "A2", "Preguntar por un departamento y avisar cuando algo no funciona.", [
    lesson("a2-wp-suchen", "Buscar un departamento", "Preguntar por alquiler, muebles y fecha de mudanza.", "🔑", [
      v("Ist die Wohnung noch frei?", "¿El departamento todavía está libre?", "🔑", "Ist die Wohnung noch frei? Ja, seit gestern.", "¿El departamento todavía está libre? Sí, desde ayer."),
      v("Wie hoch ist die Miete?", "¿De cuánto es el alquiler?", "💶", "Wie hoch ist die Miete? Sechshundert Euro.", "¿De cuánto es el alquiler? Seiscientos euros."),
      v("Ist die Küche möbliert?", "¿La cocina está amueblada?", "🍳", "Ist die Küche möbliert? Ja, alles ist da.", "¿La cocina está amueblada? Sí, todo está."),
      v("Wann kann ich einziehen?", "¿Cuándo puedo mudarme?", "📦", "Wann kann ich einziehen? Ab dem ersten Mai.", "¿Cuándo puedo mudarme? Desde el uno de mayo."),
      v("Ich möchte die Wohnung besichtigen.", "Quisiera ver el departamento.", "👀", "Ich möchte die Wohnung besichtigen. Geht morgen?", "Quisiera ver el departamento. ¿Se puede mañana?"),
      v("Gibt es einen Balkon?", "¿Hay balcón?", "🌿", "Gibt es einen Balkon? Ja, nach Süden.", "¿Hay balcón? Sí, hacia el sur."),
    ], [
      cz("Wie ___ ist die Miete?", "¿De cuánto es el alquiler?", ["hoch", "groß", "alt", "lang"], "hoch", "«Wie hoch ist die Miete?»"),
      cz("Ist die Küche ___?", "¿La cocina está amueblada?", ["möbliert", "frei", "kalt", "neu"], "möbliert", "«möbliert» = amueblada."),
      cz("Wann kann ich ___?", "¿Cuándo puedo mudarme?", ["einziehen", "essen", "lesen", "fahren"], "einziehen", "«einziehen» = mudarse a."),
      cz("Gibt es ___ Balkon?", "¿Hay balcón?", ["einen", "ein", "eine", "einer"], "einen", "«Balkon» es masculino: acusativo «einen»."),
      { kind: "build", es: "¿El departamento todavía está libre?", answer: "Ist die Wohnung noch frei", extra: ["Wie", "hoch", "Miete"] },
      { kind: "write", es: "Preguntá de cuánto es el alquiler.", references: ["Wie hoch ist die Miete", "Wie viel kostet die Miete"] },
      { kind: "dictation", de: "Wann kann ich einziehen", es: "¿Cuándo puedo mudarme?" },
      { kind: "speak", de: "Ich möchte die Wohnung besichtigen", es: "Quisiera ver el departamento" },
    ], "Una visita", "Un interesado habla con la propietaria", [
      ["m", "Herr Said", "Guten Tag. Ist die Wohnung noch frei?", "Buen día. ¿El departamento todavía está libre?"],
      ["f", "Frau Keller", "Ja. Die Miete ist sechshundert Euro. Die Küche ist möbliert.", "Sí. El alquiler es de seiscientos euros. La cocina está amueblada."],
      ["m", "Herr Said", "Gibt es einen Balkon? Und wann kann ich einziehen?", "¿Hay balcón? ¿Y cuándo puedo mudarme?"],
      ["f", "Frau Keller", "Ja, einen kleinen. Ab dem ersten Mai.", "Sí, uno chico. Desde el uno de mayo."],
    ], [
      ch("¿Cuánto es el alquiler?", ["Seiscientos euros", "Cien euros", "Mil euros", "Trescientos euros"], "«sechshundert Euro»"),
      ch("¿Qué hay en la cocina?", ["Muebles", "Nada", "Un horno roto", "Un lavarropas"], "«möbliert»"),
      tf("Hay un balcón grande.", false, "«einen kleinen»"),
    ], ["Estas preguntas se hacen por teléfono o por mail antes de ir a ver el lugar: te ahorran viajes."], []),

    lesson("a2-wp-probleme", "Cuando algo no funciona", "Avisar de fallas y pedir un arreglo.", "🛠️", [
      v("Die Heizung funktioniert nicht.", "La calefacción no funciona.", "🔥", "Die Heizung funktioniert nicht. Es ist kalt.", "La calefacción no funciona. Hace frío."),
      v("Das Licht geht nicht.", "La luz no anda.", "💡", "Das Licht geht nicht. Haben Sie eine Kerze?", "La luz no anda. ¿Tiene una vela?"),
      v("Das Wasser ist kalt.", "El agua está fría.", "🚿", "Das Wasser ist kalt. Seit gestern.", "El agua está fría. Desde ayer."),
      v("Der Fahrstuhl ist kaputt.", "El ascensor está roto.", "🛗", "Der Fahrstuhl ist kaputt. Ich gehe zu Fuß.", "El ascensor está roto. Voy a pie."),
      v("Können Sie das reparieren?", "¿Puede repararlo?", "🔧", "Können Sie das reparieren? Heute noch?", "¿Puede repararlo? ¿Hoy mismo?"),
      v("Wann kommt der Techniker?", "¿Cuándo viene el técnico?", "👷", "Wann kommt der Techniker? Morgen früh.", "¿Cuándo viene el técnico? Mañana temprano."),
    ], [
      cz("Die Heizung ___ nicht.", "La calefacción no funciona.", ["funktioniert", "kommt", "macht", "geht"], "funktioniert", "«funktionieren» = funcionar."),
      cz("Das Licht ___ nicht.", "La luz no anda.", ["geht", "kommt", "nimmt", "hat"], "geht", "«gehen» también = andar."),
      cz("Der Fahrstuhl ist ___.", "El ascensor está roto.", ["kaputt", "frei", "warm", "teuer"], "kaputt", "«kaputt» = roto."),
      cz("Können Sie das ___?", "¿Puede repararlo?", ["reparieren", "kaufen", "essen", "sehen"], "reparieren", "«reparieren» = reparar."),
      { kind: "build", es: "La calefacción no funciona", answer: "Die Heizung funktioniert nicht", extra: ["geht", "Licht", "kaputt"] },
      { kind: "write", es: "Preguntá cuándo viene el técnico.", references: ["Wann kommt der Techniker", "Wann kommt der Handwerker"] },
      { kind: "dictation", de: "Das Wasser ist kalt", es: "El agua está fría" },
      { kind: "speak", de: "Können Sie das reparieren", es: "¿Puede repararlo?" },
    ], "Una llamada", "Un inquilino llama al propietario", [
      ["m", "Herr Frei", "Guten Tag, hier Frei. Die Heizung funktioniert nicht.", "Buen día, habla Frei. La calefacción no funciona."],
      ["f", "Frau Ott", "Das tut mir leid. Seit wann?", "Lo lamento. ¿Desde cuándo?"],
      ["m", "Herr Frei", "Seit gestern. Und das Wasser ist kalt. Können Sie das reparieren?", "Desde ayer. Y el agua está fría. ¿Puede repararlo?"],
      ["f", "Frau Ott", "Ja. Der Techniker kommt morgen früh.", "Sí. El técnico viene mañana temprano."],
    ], [
      ch("¿Qué no funciona?", ["La calefacción", "La luz", "El ascensor", "El teléfono"], "«Die Heizung funktioniert nicht»"),
      ch("¿Desde cuándo?", ["Desde ayer", "Desde hoy", "Desde hace un mes", "Desde siempre"], "«Seit gestern»"),
      tf("El técnico viene hoy a la noche.", false, "«morgen früh»"),
    ], ["Llamá por teléfono o escribí un mail corto: casi siempre se resuelve en uno o dos días."], []),
  ], "Sos un/a propietario/a alemán que atiende consultas de inquilinos. Tratás de usted al usuario. Le preguntás qué problema tiene y le contestás con frases cortas.", "Guten Tag! Was kann ich für Sie tun? Gibt es ein Problem in der Wohnung?", "¡Buen día! ¿Qué puedo hacer por usted? ¿Hay un problema en el departamento?"),

  // ───────────────────────── Fiestas
  unit("feste-phrasen", "Frases para fiestas y deseos", "🎄", "A2", "Desear lo mejor en Navidad, Año Nuevo y cumpleaños, invitar y agradecer.", [
    lesson("a2-fe-wuensche", "Deseos en las fiestas", "Felicitar en las fiestas más importantes.", "🎉", [
      v("Frohe Weihnachten!", "¡Feliz Navidad!", "🎄", "Frohe Weihnachten! Wir sehen uns bald.", "¡Feliz Navidad! Nos vemos pronto."),
      v("Frohes neues Jahr!", "¡Feliz año nuevo!", "🥂", "Frohes neues Jahr! Alles Gute!", "¡Feliz año nuevo! ¡Todo lo mejor!"),
      v("Guten Rutsch!", "¡Que empieces bien el año!", "🎆", "Guten Rutsch! Bis nächstes Jahr!", "¡Que empieces bien el año! ¡Hasta el año que viene!"),
      v("Schöne Feiertage!", "¡Felices fiestas!", "🕯️", "Schöne Feiertage! Genieß die Zeit.", "¡Felices fiestas! Disfrutá el tiempo."),
      v("Frohe Ostern!", "¡Felices Pascuas!", "🐣", "Frohe Ostern! Viel Spaß mit den Eiern.", "¡Felices Pascuas! Que te diviertas con los huevos."),
      v("Gesundes neues Jahr!", "¡Un año nuevo con salud!", "🍀", "Gesundes neues Jahr! Bleib gesund.", "¡Un año nuevo con salud! Mantenete sano."),
    ], [
      cz("___ Weihnachten! Wir sehen uns bald.", "¡Feliz Navidad! Nos vemos pronto.", ["Frohe", "Guten", "Froher", "Guter"], "Frohe", "«Frohe Weihnachten»."),
      cz("Guten ___! Bis nächstes Jahr.", "¡Que empieces bien el año! Hasta el año próximo.", ["Rutsch", "Tag", "Abend", "Morgen"], "Rutsch", "«Guten Rutsch»."),
      cz("Frohes ___ Jahr! Alles Gute.", "¡Feliz año nuevo! Todo lo mejor.", ["neues", "alte", "gute", "schöne"], "neues", "«Frohes neues Jahr»."),
      cz("Frohe ___! Viel Spaß mit den Eiern.", "¡Felices Pascuas! Que te diviertas con los huevos.", ["Ostern", "Weihnachten", "Feiertage", "Sommer"], "Ostern", "Pascua."),
      { kind: "build", es: "¡Feliz Navidad!", answer: "Frohe Weihnachten", extra: ["Frohes", "Jahr", "Ostern"] },
      { kind: "write", es: "Deseá un feliz año nuevo.", references: ["Frohes neues Jahr", "Ein frohes neues Jahr", "Frohes Neues"] },
      { kind: "dictation", de: "Schöne Feiertage", es: "¡Felices fiestas!" },
      { kind: "speak", de: "Frohes neues Jahr", es: "¡Feliz año nuevo!" },
    ], "A fin de año", "Dos vecinos se saludan", [
      ["f", "Frau Lenz", "Frohe Weihnachten, Herr Brandt! Schöne Feiertage!", "¡Feliz Navidad, señor Brandt! ¡Felices fiestas!"],
      ["m", "Herr Brandt", "Danke, Frau Lenz. Und guten Rutsch!", "Gracias, señora Lenz. ¡Y que empiece bien el año!"],
      ["f", "Frau Lenz", "Frohes neues Jahr! Bleiben Sie gesund.", "¡Feliz año nuevo! Manténgase sano."],
      ["m", "Herr Brandt", "Gesundes neues Jahr auch für Sie!", "¡Un año nuevo con salud también para usted!"],
    ], [
      ch("¿Qué fiesta se menciona primero?", ["Navidad", "Pascuas", "Cumpleaños", "Carnaval"], "«Frohe Weihnachten»"),
      ch("¿Qué se desea al despedirse?", ["Que empiece bien el año", "Buen viaje", "Buen provecho", "Buenas noches"], "«guten Rutsch»"),
      tf("Los dos vecinos se desean salud.", true, "«Gesundes neues Jahr»"),
    ], ["Estas frases se usan a fin de año con vecinos, colegas y amigos: son parte del saludo en esas fechas."], []),

    lesson("a2-fe-einladen", "Invitar y agradecer", "Invitar a una fiesta y agradecer después.", "🎁", [
      v("Wir feiern zusammen.", "Festejamos juntos.", "🥳", "Wir feiern zusammen. Komm um sieben!", "Festejamos juntos. ¡Vení a las siete!"),
      v("Ich lade dich ein.", "Te invito.", "💌", "Ich lade dich ein. Es gibt Kuchen.", "Te invito. Hay torta."),
      v("Danke für die Einladung.", "Gracias por la invitación.", "🙏", "Danke für die Einladung. Ich komme gern.", "Gracias por la invitación. Voy con gusto."),
      v("Was schenkst du?", "¿Qué regalás?", "🎁", "Was schenkst du? Ich weiß es noch nicht.", "¿Qué regalás? Todavía no lo sé."),
      v("Bring bitte etwas mit.", "Traé algo, por favor.", "🍰", "Bring bitte etwas mit. Zum Beispiel Salat.", "Traé algo, por favor. Por ejemplo ensalada."),
      v("Es war ein schöner Abend.", "Fue una linda noche.", "🌙", "Es war ein schöner Abend. Danke!", "Fue una linda noche. ¡Gracias!"),
    ], [
      cz("Ich ___ dich zur Feier ein.", "Te invito a la fiesta.", ["lade", "sehe", "gehe", "mache"], "lade", "«einladen»: ich lade ein."),
      cz("Danke für die ___.", "Gracias por la invitación.", ["Einladung", "Feier", "Kuchen", "Tür"], "Einladung", "«Einladung» = invitación."),
      cz("Was ___ du zum Geburtstag?", "¿Qué regalás para el cumpleaños?", ["schenkst", "kaufst", "nimmst", "gibst"], "schenkst", "«schenken» = regalar."),
      cz("Es war ein schöner ___.", "Fue una linda noche.", ["Abend", "Tag", "Jahr", "Monat"], "Abend", "«schöner Abend»."),
      { kind: "build", es: "Te invito a la fiesta", answer: "Ich lade dich zur Feier ein", extra: ["lädt", "Geschenk", "gehe"] },
      { kind: "write", es: "Agradecé por la invitación.", references: ["Danke für die Einladung", "Vielen Dank für die Einladung"] },
      { kind: "dictation", de: "Bring bitte etwas mit", es: "Traé algo, por favor" },
      { kind: "speak", de: "Es war ein schöner Abend", es: "Fue una linda noche" },
    ], "Una fiesta", "Dos amigos organizan una fiesta", [
      ["f", "Eva", "Wir feiern am Samstag. Ich lade dich ein.", "El sábado festejamos. Te invito."],
      ["m", "Jan", "Danke für die Einladung. Was schenkst du Lea?", "Gracias por la invitación. ¿Qué le regalás a Lea?"],
      ["f", "Eva", "Ein Buch. Bring bitte etwas zu essen mit.", "Un libro. Traé algo de comer, por favor."],
      ["m", "Jan", "Gern. Es wird bestimmt ein schöner Abend.", "Con gusto. Seguro será una linda noche."],
    ], [
      ch("¿Cuándo es la fiesta?", ["El sábado", "El domingo", "El lunes", "Mañana"], "«am Samstag»"),
      ch("¿Qué pide Eva?", ["Que traiga algo de comer", "Que traiga música", "Que no venga", "Que traiga flores"], "«etwas zu essen mit»"),
      tf("Jan no acepta la invitación.", false, "«Gern»"),
    ], ["Si te invitan, agradecer y ofrecerte a traer algo es lo más natural."], []),
  ], "Sos un amigo alemán que organiza una fiesta. Tuteás al usuario (du). Le preguntás si viene y qué puede traer; esperás frases cortas y simples.", "Hallo! Ich mache am Samstag eine Feier. Kommst du? Was bringst du mit?", "¡Hola! El sábado hago una fiesta. ¿Venís? ¿Qué traés?"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  "einkaufen-phrasen": reading("Einkaufen am Samstag", "Leer una escena de compras sencilla.", [], [], "Im Supermarkt",
    [
      "Am Samstag geht Anna einkaufen. Sie braucht Brot, Käse und Milch. Im Supermarkt fragt sie: Wo finde ich die Milch? Eine Frau zeigt ihr das Regal. Das Brot ist frisch. Der Käse ist im Angebot.",
      "An der Kasse fragt die Verkäuferin: Bar oder mit Karte? Anna zahlt mit Karte. Sie braucht auch eine Tüte. Den Kassenzettel nimmt sie mit. Dann geht sie nach Hause und macht das Frühstück.",
    ],
    [
      "El sábado Anna va de compras. Necesita pan, queso y leche. En el supermercado pregunta: ¿dónde encuentro la leche? Una señora le muestra la góndola. El pan está fresco. El queso está en oferta.",
      "En la caja la vendedora pregunta: ¿efectivo o con tarjeta? Anna paga con tarjeta. También necesita una bolsa. El ticket se lo lleva. Después va a su casa y prepara el desayuno.",
    ],
    [
      { type: "choice", q: "¿Cuándo va Anna de compras?", options: ["El sábado", "El lunes", "El domingo", "Mañana"], answer: "El sábado", why: "«Am Samstag»" },
      { type: "choice", q: "¿Qué necesita?", options: ["Pan, queso y leche", "Carne y vino", "Frutas", "Pescado"], answer: "Pan, queso y leche", why: "«Brot, Käse und Milch»" },
      { type: "choice", q: "¿Cómo paga?", options: ["Con tarjeta", "En efectivo", "Con cheque", "No paga"], answer: "Con tarjeta", why: "«zahlt mit Karte»" },
      { type: "tf", q: "El queso está en oferta.", answer: true, why: "«im Angebot»" },
      { type: "tf", q: "Anna no necesita una bolsa.", answer: false, why: "«Sie braucht auch eine Tüte»" },
      { type: "tf", q: "Después de comprar, Anna se queda en el super.", answer: false, why: "«geht sie nach Hause»" },
    ]),
  "bahn-phrasen": reading("Mit dem Zug nach Köln", "Leer un relato sencillo de viaje en tren.", [], [], "Eine Reise mit Verspätung",
    [
      "Tim möchte nach Köln fahren. Am Bahnhof fragt er: Wann fährt der nächste Zug? Der Zug fährt um zehn Uhr von Gleis fünf. Tim muss in Bonn umsteigen. Die Fahrt dauert zwei Stunden.",
      "Aber der Zug hat zwanzig Minuten Verspätung. Tim wartet auf dem Bahnsteig. Er kauft am Automaten ein Ticket: einmal hin und zurück. Im Zug fragt er: Ist dieser Platz frei? Dann ruft ein Mann: Gute Fahrt!",
    ],
    [
      "Tim quiere ir a Colonia. En la estación pregunta: ¿cuándo sale el próximo tren? El tren sale a las diez del andén cinco. Tim tiene que hacer transbordo en Bonn. El viaje dura dos horas.",
      "Pero el tren tiene veinte minutos de demora. Tim espera en el andén. Compra en la máquina un boleto: uno de ida y vuelta. En el tren pregunta: ¿está libre este asiento? Entonces un hombre grita: ¡buen viaje!",
    ],
    [
      { type: "choice", q: "¿Adónde quiere ir Tim?", options: ["A Colonia", "A Berlín", "A Viena", "A Zúrich"], answer: "A Colonia", why: "«nach Köln»" },
      { type: "choice", q: "¿De qué andén sale el tren?", options: ["Del cinco", "Del uno", "Del diez", "Del tres"], answer: "Del cinco", why: "«Gleis fünf»" },
      { type: "choice", q: "¿Cuánta demora tiene?", options: ["Veinte minutos", "Un día", "Una hora", "Nada"], answer: "Veinte minutos", why: "«zwanzig Minuten Verspätung»" },
      { type: "tf", q: "Tim compra un boleto de ida solamente.", answer: false, why: "«einmal hin und zurück»" },
      { type: "tf", q: "Tim tiene que hacer transbordo en Bonn.", answer: true, why: "«in Bonn umsteigen»" },
      { type: "tf", q: "El viaje dura cinco horas.", answer: false, why: "«zwei Stunden»" },
    ]),
  "wohnung-phrasen": reading("Eine neue Wohnung", "Leer un relato sencillo de búsqueda de departamento.", [], [], "Die Wohnungssuche",
    [
      "Lara sucht eine Wohnung. Sie ruft an und fragt: Ist die Wohnung noch frei? Wie hoch ist die Miete? Die Miete ist sechshundert Euro. Die Wohnung ist möbliert, und es gibt einen kleinen Balkon.",
      "Lara besichtigt die Wohnung am Dienstag. Sie ist schön, aber die Heizung funktioniert nicht. Der Vermieter sagt: Der Techniker kommt morgen. Lara kann ab dem ersten Mai einziehen. Sie unterschreibt den Vertrag.",
    ],
    [
      "Lara busca un departamento. Llama y pregunta: ¿el departamento todavía está libre? ¿De cuánto es el alquiler? El alquiler es de seiscientos euros. El departamento está amueblado y hay un pequeño balcón.",
      "Lara va a ver el departamento el martes. Es lindo, pero la calefacción no funciona. El propietario dice: el técnico viene mañana. Lara puede mudarse desde el uno de mayo. Firma el contrato.",
    ],
    [
      { type: "choice", q: "¿Cuánto es el alquiler?", options: ["Seiscientos euros", "Mil euros", "Doscientos euros", "Cuatrocientos euros"], answer: "Seiscientos euros", why: "«sechshundert Euro»" },
      { type: "choice", q: "¿Qué no funciona?", options: ["La calefacción", "La luz", "El agua", "El ascensor"], answer: "La calefacción", why: "«die Heizung funktioniert nicht»" },
      { type: "choice", q: "¿Cuándo puede mudarse?", options: ["Desde el uno de mayo", "Mañana", "Nunca", "El martes"], answer: "Desde el uno de mayo", why: "«ab dem ersten Mai»" },
      { type: "tf", q: "Lara ve el departamento el martes.", answer: true, why: "«am Dienstag»" },
      { type: "tf", q: "No hay balcón.", answer: false, why: "«einen kleinen Balkon»" },
      { type: "tf", q: "Lara no firma el contrato.", answer: false, why: "«unterschreibt den Vertrag»" },
    ]),
  "feste-phrasen": reading("Weihnachten und Silvester", "Leer un texto sencillo sobre las fiestas de fin de año.", [], [], "Feiern im Winter",
    [
      "Im Dezember feiert man in Deutschland Weihnachten. Die Familie sitzt zusammen und isst. Es gibt Geschenke und Kerzen. Man sagt: Frohe Weihnachten! Auch die Nachbarn wünschen sich schöne Feiertage.",
      "Am letzten Tag des Jahres feiert man Silvester. Um Mitternacht gibt es ein Feuerwerk. Man sagt: Guten Rutsch! und Frohes neues Jahr! Viele Freunde laden sich ein und feiern zusammen. Es ist immer ein schöner Abend.",
    ],
    [
      "En diciembre se festeja la Navidad en Alemania. La familia se sienta junta y come. Hay regalos y velas. Se dice: ¡Feliz Navidad! También los vecinos se desean felices fiestas.",
      "El último día del año se festeja Nochevieja. A medianoche hay fuegos artificiales. Se dice: ¡que empiece bien el año! y ¡feliz año nuevo! Muchos amigos se invitan y festejan juntos. Siempre es una linda noche.",
    ],
    [
      { type: "choice", q: "¿Qué se festeja en diciembre?", options: ["La Navidad", "Pascuas", "El Carnaval", "El verano"], answer: "La Navidad", why: "«Weihnachten»" },
      { type: "choice", q: "¿Qué hay a medianoche en Nochevieja?", options: ["Fuegos artificiales", "Una torta", "Un desfile", "Una cena"], answer: "Fuegos artificiales", why: "«Feuerwerk»" },
      { type: "choice", q: "¿Qué se dice al despedirse a fin de año?", options: ["Guten Rutsch", "Guten Appetit", "Gute Nacht", "Gute Reise"], answer: "Guten Rutsch", why: "«Guten Rutsch!»" },
      { type: "tf", q: "En Navidad hay regalos y velas.", answer: true, why: "«Geschenke und Kerzen»" },
      { type: "tf", q: "Nochevieja es en julio.", answer: false, why: "«letzten Tag des Jahres»" },
      { type: "tf", q: "Los amigos festejan solos, sin invitarse.", answer: false, why: "«laden sich ein»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  "einkaufen-phrasen": practice("compras", "Repasar las frases de compras con situaciones nuevas.", [
    pcz("Kann ich mit ___ zahlen?", "¿Puedo pagar con tarjeta?", ["Karte", "Tüte", "Brot", "Kasse"], "Karte", "«mit Karte zahlen»."),
    pcz("Das ist zu ___.", "Eso es demasiado caro.", ["teuer", "frisch", "klein", "kalt"], "teuer", "«zu teuer»."),
    pcz("Wo ___ ich die Eier?", "¿Dónde encuentro los huevos?", ["finde", "nehme", "zahle", "gebe"], "finde", "«finden»."),
    qz("¿Qué significa «Stimmt so»?", ["quédese con el vuelto", "está mal", "es caro", "no hay más"], "quédese con el vuelto", "Propina."),
    { kind: "build", es: "Me llevo eso, gracias", answer: "Ich nehme das, danke", extra: ["Ich", "nimmt", "Tüte"].filter((x) => x !== "Ich").concat(["finde"]) },
    { kind: "write", es: "Pedí el ticket.", references: ["Den Kassenzettel, bitte", "Den Kassenzettel bitte"] },
    { kind: "dictation", de: "Darf es sonst noch etwas sein", es: "¿Algo más?" },
    { kind: "speak", de: "Ich brauche eine Tüte", es: "Necesito una bolsa" },
  ], "En el mercado", "Dos personas compran frutas", [
    ["f", "Frau Dietz", "Was kostet das Kilo Äpfel?", "¿Cuánto cuesta el kilo de manzanas?"],
    ["m", "Herr Roth", "Drei Euro. Ich habe auch Birnen.", "Tres euros. También tengo peras."],
    ["f", "Frau Dietz", "Ich nehme zwei Kilo Äpfel. Das war's.", "Me llevo dos kilos de manzanas. Eso es todo."],
    ["m", "Herr Roth", "Sechs Euro, bitte. Bar oder mit Karte?", "Seis euros, por favor. ¿Efectivo o con tarjeta?"],
  ], [
    ch("¿Cuánto cuesta el kilo de manzanas?", ["Tres euros", "Seis euros", "Diez euros", "Un euro"], "«Drei Euro»"),
    ch("¿Cuántos kilos lleva?", ["Dos", "Uno", "Cinco", "Tres"], "«zwei Kilo»"),
    tf("Herr Roth no tiene peras.", false, "«auch Birnen»"),
  ]),
  "bahn-phrasen": practice("tren", "Repasar las frases del tren con situaciones nuevas.", [
    pcz("Wann ___ der Bus nach Berlin?", "¿Cuándo sale el colectivo a Berlín?", ["fährt", "nimmt", "läuft", "macht"], "fährt", "«fahren»."),
    pcz("Ich habe den Zug ___.", "Perdí el tren.", ["verpasst", "gesehen", "genommen", "gemacht"], "verpasst", "«verpassen»."),
    pcz("Wo kann ich ein Ticket ___?", "¿Dónde puedo comprar un boleto?", ["kaufen", "essen", "lesen", "sehen"], "kaufen", "«kaufen»."),
    qz("¿Qué significa «umsteigen»?", ["hacer transbordo", "viajar", "perder", "comprar"], "hacer transbordo", "Cambiar de tren."),
    { kind: "build", es: "El tren tiene demora", answer: "Der Zug hat Verspätung", extra: ["Der", "fährt", "Gleis"].filter((x) => x !== "Der").concat(["fällt"]) },
    { kind: "write", es: "Preguntá cuánto dura el viaje.", references: ["Wie lange dauert die Fahrt", "Wie lange dauert die Reise"] },
    { kind: "dictation", de: "Von welchem Gleis fährt der Zug", es: "¿De qué andén sale el tren?" },
    { kind: "speak", de: "Gute Fahrt", es: "¡Buen viaje!" },
  ], "En el andén", "Dos viajeros hablan de su viaje", [
    ["f", "Frau Neumann", "Von welchem Gleis fährt der Zug nach Hamburg?", "¿De qué andén sale el tren a Hamburgo?"],
    ["m", "Herr Amir", "Von Gleis drei. Aber er hat Verspätung.", "Del andén tres. Pero tiene demora."],
    ["f", "Frau Neumann", "Muss ich umsteigen?", "¿Tengo que hacer transbordo?"],
    ["m", "Herr Amir", "Nein, er fährt direkt. Gute Fahrt!", "No, va directo. ¡Buen viaje!"],
  ], [
    ch("¿De qué andén sale el tren?", ["Del tres", "Del cinco", "Del uno", "Del nueve"], "«Gleis drei»"),
    ch("¿Cómo es el viaje?", ["Directo", "Con transbordo", "Con dos cambios", "En colectivo"], "«direkt»"),
    tf("El tren sale a horario.", false, "«Verspätung»"),
  ]),
  "wohnung-phrasen": practice("departamento", "Repasar las frases del departamento con situaciones nuevas.", [
    pcz("Wie hoch ist die ___?", "¿De cuánto es el alquiler?", ["Miete", "Küche", "Tür", "Wand"], "Miete", "«Miete» = alquiler."),
    pcz("Die Heizung ___ nicht.", "La calefacción no funciona.", ["funktioniert", "kommt", "isst", "liest"], "funktioniert", "«funktionieren»."),
    pcz("Der Fahrstuhl ist ___.", "El ascensor está roto.", ["kaputt", "hoch", "gut", "weiß"], "kaputt", "«kaputt»."),
    qz("¿Qué significa «einziehen»?", ["mudarse a un lugar", "pagar", "romper", "limpiar"], "mudarse a un lugar", "Entrar a vivir."),
    { kind: "build", es: "La luz no anda", answer: "Das Licht geht nicht", extra: ["Die", "kaputt", "funktioniert"].filter((x) => x !== "Die").concat(["ist"]) },
    { kind: "write", es: "Preguntá si hay balcón.", references: ["Gibt es einen Balkon", "Gibt es einen Balkon?"] },
    { kind: "dictation", de: "Wann kommt der Techniker", es: "¿Cuándo viene el técnico?" },
    { kind: "speak", de: "Ist die Küche möbliert", es: "¿La cocina está amueblada?" },
  ], "Una mudanza", "Dos amigos se mudan", [
    ["f", "Lea", "Ich ziehe am Samstag ein. Die Küche ist möbliert.", "Me mudo el sábado. La cocina está amueblada."],
    ["m", "Tom", "Gibt es einen Fahrstuhl?", "¿Hay ascensor?"],
    ["f", "Lea", "Ja, aber er ist kaputt. Der Techniker kommt morgen.", "Sí, pero está roto. El técnico viene mañana."],
    ["m", "Tom", "Dann helfe ich dir mit den Kisten.", "Entonces te ayudo con las cajas."],
  ], [
    ch("¿Cuándo se muda Lea?", ["El sábado", "El lunes", "Hoy", "El martes"], "«am Samstag»"),
    ch("¿Qué está roto?", ["El ascensor", "La luz", "La calefacción", "La puerta"], "«Fahrstuhl … kaputt»"),
    tf("Tom no quiere ayudar.", false, "«helfe ich dir»"),
  ]),
  "feste-phrasen": practice("fiestas", "Repasar las frases de fiestas con situaciones nuevas.", [
    pcz("Frohe ___!", "¡Feliz Navidad!", ["Weihnachten", "Ostern", "Geburtstag", "Feiertage"], "Weihnachten", "Deseo navideño."),
    pcz("Ich ___ dich zu meiner Feier ein.", "Te invito a mi fiesta.", ["lade", "gehe", "sehe", "koche"], "lade", "«einladen»."),
    pcz("Danke für die ___!", "¡Gracias por la invitación!", ["Einladung", "Feier", "Kerze", "Tür"], "Einladung", "«Einladung»."),
    qz("¿Qué significa «Guten Rutsch»?", ["que empieces bien el año", "buen provecho", "buenas noches", "buen viaje"], "que empieces bien el año", "Deseo de fin de año."),
    { kind: "build", es: "¡Felices fiestas!", answer: "Schöne Feiertage", extra: ["Frohe", "Weihnachten", "Jahr"] },
    { kind: "write", es: "Decí que fue una linda noche.", references: ["Es war ein schöner Abend", "Das war ein schöner Abend"] },
    { kind: "dictation", de: "Wir feiern zusammen", es: "Festejamos juntos" },
    { kind: "speak", de: "Bring bitte etwas mit", es: "Traé algo, por favor" },
  ], "Una cena", "Dos vecinos organizan una cena", [
    ["f", "Frau Ibsen", "Ich lade Sie zum Essen ein. Wir feiern zusammen.", "La invito a comer. Festejamos juntos."],
    ["m", "Herr Dahl", "Danke für die Einladung. Soll ich etwas mitbringen?", "Gracias por la invitación. ¿Debo traer algo?"],
    ["f", "Frau Ibsen", "Bringen Sie bitte einen Salat mit.", "Traiga una ensalada, por favor."],
    ["m", "Herr Dahl", "Gern. Frohe Feiertage!", "Con gusto. ¡Felices fiestas!"],
  ], [
    ch("¿Qué le pide Frau Ibsen?", ["Una ensalada", "Una torta", "Vino", "Música"], "«einen Salat»"),
    ch("¿Qué le dice Herr Dahl al final?", ["Felices fiestas", "Buen viaje", "Buen provecho", "Hasta nunca"], "«Frohe Feiertage»"),
    tf("Herr Dahl rechaza la invitación.", false, "«Danke für die Einladung»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  "einkaufen-phrasen": listening("una compra más larga", "Seguir una conversación larga en el supermercado.", "Una compra grande", "Una clienta y una vendedora conversan", [
    ["f", "Frau Aydin", "Guten Morgen. Ich brauche Brot, Käse und Milch. Wo finde ich das?", "Buen día. Necesito pan, queso y leche. ¿Dónde lo encuentro?"],
    ["m", "Herr Frei", "Das Brot ist hier vorn. Käse und Milch sind im Regal links.", "El pan está acá adelante. El queso y la leche están en la góndola de la izquierda."],
    ["f", "Frau Aydin", "Danke. Haben Sie noch Brötchen? Ich möchte sechs.", "Gracias. ¿Tiene panecillos todavía? Quiero seis."],
    ["m", "Herr Frei", "Ja, ganz frisch. Sonst noch etwas?", "Sí, bien frescos. ¿Algo más?"],
    ["f", "Frau Aydin", "Was kostet das Kilo Äpfel?", "¿Cuánto cuesta el kilo de manzanas?"],
    ["m", "Herr Frei", "Drei Euro. Heute sind sie im Angebot.", "Tres euros. Hoy están en oferta."],
    ["f", "Frau Aydin", "Dann nehme ich zwei Kilo. Ist das zu viel für die Tüte?", "Entonces me llevo dos kilos. ¿Es demasiado para la bolsa?"],
    ["m", "Herr Frei", "Nein, das geht. Ich brauche noch eine zweite Tüte für den Käse.", "No, está bien. Todavía necesito una segunda bolsa para el queso."],
    ["f", "Frau Aydin", "Gut. Das war's. Was macht das zusammen?", "Bien. Eso es todo. ¿Cuánto es todo junto?"],
    ["m", "Herr Frei", "Das macht fünfzehn Euro. Bar oder mit Karte?", "Son quince euros. ¿Efectivo o con tarjeta?"],
    ["f", "Frau Aydin", "Kann ich mit Karte zahlen? Und den Kassenzettel, bitte.", "¿Puedo pagar con tarjeta? Y el ticket, por favor."],
    ["m", "Herr Frei", "Natürlich. Danke und einen schönen Tag!", "Por supuesto. ¡Gracias y que tenga un lindo día!"],
  ], [
    ch("¿Qué necesita la clienta?", ["Pan, queso y leche", "Carne y vino", "Fruta solamente", "Pescado"], "«Brot, Käse und Milch»"),
    ch("¿Cuántos panecillos quiere?", ["Seis", "Dos", "Diez", "Cuatro"], "«sechs»"),
    ch("¿Cuánto es el total?", ["Quince euros", "Cinco euros", "Veinte euros", "Tres euros"], "«fünfzehn Euro»"),
    ch("¿Cómo paga?", ["Con tarjeta", "En efectivo", "Con cheque", "No paga"], "«mit Karte»"),
    tf("Las manzanas no están en oferta.", false, "«im Angebot»"),
    tf("La clienta pide el ticket.", true, "«den Kassenzettel, bitte»"),
  ]),
  "bahn-phrasen": listening("un viaje con problemas", "Seguir una conversación larga con un problema de viaje.", "Un tren cancelado", "Un viajero habla con una empleada", [
    ["m", "Herr Neumann", "Entschuldigung, ich möchte nach Köln. Wann fährt der nächste Zug?", "Disculpe, quisiera ir a Colonia. ¿Cuándo sale el próximo tren?"],
    ["f", "Frau Beck", "Der Zug um zehn Uhr fällt leider aus. Der nächste fährt um elf.", "El tren de las diez lamentablemente se cancela. El próximo sale a las once."],
    ["m", "Herr Neumann", "Oh nein. Ich habe einen Termin um zwei Uhr.", "Ay no. Tengo una cita a las dos."],
    ["f", "Frau Beck", "Die Fahrt dauert zwei Stunden. Sie sind rechtzeitig in Köln.", "El viaje dura dos horas. Llegará a tiempo a Colonia."],
    ["m", "Herr Neumann", "Muss ich umsteigen?", "¿Tengo que hacer transbordo?"],
    ["f", "Frau Beck", "Ja, in Bonn. Der Zug fährt von Gleis drei.", "Sí, en Bonn. El tren sale del andén tres."],
    ["m", "Herr Neumann", "Wo kann ich ein Ticket kaufen?", "¿Dónde puedo comprar un boleto?"],
    ["f", "Frau Beck", "Hier am Schalter oder am Automaten. Einmal hin und zurück?", "Acá en la ventanilla o en la máquina. ¿Uno de ida y vuelta?"],
    ["m", "Herr Neumann", "Ja, bitte. Hier ist meine Karte.", "Sí, por favor. Acá está mi tarjeta."],
    ["f", "Frau Beck", "Danke. Der Zug hat vielleicht Verspätung. Warten Sie bitte am Gleis.", "Gracias. Quizás el tren tenga demora. Espere en el andén, por favor."],
    ["m", "Herr Neumann", "Kein Problem. Ist der Platz im Zug reserviert?", "No hay problema. ¿El asiento en el tren está reservado?"],
    ["f", "Frau Beck", "Nein, aber es sind viele Plätze frei. Gute Fahrt!", "No, pero hay muchos asientos libres. ¡Buen viaje!"],
  ], [
    ch("¿Qué pasa con el tren de las diez?", ["Se cancela", "Sale a horario", "Tiene demora", "Cambia de andén"], "«fällt leider aus»"),
    ch("¿A qué hora sale el próximo tren?", ["A las once", "A las doce", "A las nueve", "A las dos"], "«um elf»"),
    ch("¿Dónde debe hacer transbordo?", ["En Bonn", "En Berlín", "En Viena", "En Zúrich"], "«in Bonn»"),
    ch("¿Cómo paga el boleto?", ["Con tarjeta", "En efectivo", "Con cheque", "No lo paga"], "«meine Karte»"),
    tf("El señor tiene una cita a las tres.", false, "«um ein Uhr»"),
    tf("Hay muchos asientos libres en el tren.", true, "«viele Plätze frei»"),
  ]),
  "wohnung-phrasen": listening("una visita a un departamento", "Seguir una conversación larga sobre un departamento.", "La visita", "Un interesado y una propietaria hablan", [
    ["m", "Herr Said", "Guten Tag, ich komme wegen der Wohnung. Ist sie noch frei?", "Buen día, vengo por el departamento. ¿Todavía está libre?"],
    ["f", "Frau Keller", "Ja, gern. Kommen Sie herein. Das ist die Küche.", "Sí, con gusto. Pase. Esta es la cocina."],
    ["m", "Herr Said", "Ist die Küche möbliert? Es gibt einen Herd, oder?", "¿La cocina está amueblada? Hay una cocina, ¿no?"],
    ["f", "Frau Keller", "Ja, alles ist da. Das Wohnzimmer ist hier, und das Schlafzimmer ist links.", "Sí, todo está. El living está acá y el dormitorio a la izquierda."],
    ["m", "Herr Said", "Gibt es einen Balkon? Ich rauche gern draußen.", "¿Hay balcón? Me gusta fumar afuera."],
    ["f", "Frau Keller", "Ja, einen kleinen Balkon. Er geht nach Süden.", "Sí, un balcón chico. Da al sur."],
    ["m", "Herr Said", "Wie hoch ist die Miete?", "¿De cuánto es el alquiler?"],
    ["f", "Frau Keller", "Sechshundert Euro, mit Heizung. Aber die Heizung funktioniert heute nicht.", "Seiscientos euros, con calefacción. Pero la calefacción hoy no funciona."],
    ["m", "Herr Said", "Können Sie das reparieren? Es ist ziemlich kalt.", "¿Puede repararlo? Hace bastante frío."],
    ["f", "Frau Keller", "Ja, der Techniker kommt morgen früh. Wann möchten Sie einziehen?", "Sí, el técnico viene mañana temprano. ¿Cuándo quiere mudarse?"],
    ["m", "Herr Said", "Ab dem ersten Mai wäre gut.", "Desde el uno de mayo estaría bien."],
    ["f", "Frau Keller", "Das passt. Ich schicke Ihnen den Vertrag per Post.", "Está bien. Le mando el contrato por correo."],
  ], [
    ch("¿Qué hay en la cocina?", ["Todo lo necesario", "Nada", "Solo una mesa", "Un horno roto"], "«alles ist da»"),
    ch("¿Cómo es el balcón?", ["Chico y hacia el sur", "Grande y al norte", "No hay", "Cerrado"], "«kleinen Balkon … nach Süden»"),
    ch("¿Cuánto es el alquiler?", ["Seiscientos euros", "Trescientos euros", "Mil euros", "Cien euros"], "«Sechshundert Euro»"),
    ch("¿Cuándo quiere mudarse?", ["Desde el uno de mayo", "Hoy", "Mañana", "El año que viene"], "«Ab dem ersten Mai»"),
    tf("La calefacción funciona hoy.", false, "«funktioniert heute nicht»"),
    tf("El técnico viene mañana temprano.", true, "«morgen früh»"),
  ]),
  "feste-phrasen": listening("una conversación de fiestas", "Seguir una conversación larga sobre las fiestas.", "Planes de invierno", "Dos amigas hablan de las fiestas", [
    ["f", "Eva", "Bald ist Weihnachten. Was machst du dieses Jahr?", "Pronto es Navidad. ¿Qué hacés este año?"],
    ["m", "Jan", "Ich feiere mit meiner Familie. Wir essen zusammen und machen Geschenke.", "Festejo con mi familia. Comemos juntos y hacemos regalos."],
    ["f", "Eva", "Was schenkst du deiner Mutter?", "¿Qué le regalás a tu mamá?"],
    ["m", "Jan", "Ein Buch und eine Kerze. Und du?", "Un libro y una vela. ¿Y vos?"],
    ["f", "Eva", "Ich lade Freunde ein. Wir feiern am Abend zusammen.", "Invito a amigos. Festejamos juntos a la noche."],
    ["m", "Jan", "Das klingt schön. Soll ich etwas mitbringen?", "Suena lindo. ¿Debo traer algo?"],
    ["f", "Eva", "Ja, bring bitte einen Salat mit.", "Sí, traé una ensalada, por favor."],
    ["m", "Jan", "Gern. Und zu Silvester? Gehst du auf eine Party?", "Con gusto. ¿Y en Nochevieja? ¿Vas a una fiesta?"],
    ["f", "Eva", "Ja, bei Freunden. Um Mitternacht gibt es ein Feuerwerk.", "Sí, en lo de unos amigos. A medianoche hay fuegos artificiales."],
    ["m", "Jan", "Schön! Dann sage ich schon jetzt: Frohe Weihnachten und guten Rutsch!", "¡Lindo! Entonces te digo ya: ¡Feliz Navidad y que empieces bien el año!"],
    ["f", "Eva", "Danke, dir auch. Frohes neues Jahr!", "Gracias, igual para vos. ¡Feliz año nuevo!"],
    ["m", "Jan", "Es war ein schönes Gespräch. Bis bald!", "Fue una linda charla. ¡Hasta pronto!"],
  ], [
    ch("¿Con quién festeja Lea la Navidad?", ["Con su familia", "Con amigos", "Sola", "Con colegas"], "«mit meiner Familie»"),
    ch("¿Qué regala Lea a su mamá?", ["Un libro y una vela", "Una torta", "Una bufanda", "Flores"], "«ein Buch und eine Kerze»"),
    ch("¿Qué debe traer Lea a la fiesta de Eva?", ["Una ensalada", "Una torta", "Vino", "Música"], "«einen Salat»"),
    ch("¿Qué hay a medianoche en Nochevieja?", ["Fuegos artificiales", "Una cena", "Un concierto", "Nada"], "«Feuerwerk»"),
    tf("Eva festeja sola.", false, "«Ich lade Freunde ein»"),
    tf("Las amigas se desean un feliz año nuevo.", true, "«Frohes neues Jahr»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  "einkaufen-phrasen": thema("en el super", "🧺", "Sumar palabras del supermercado.", ["Para moverte en un super alemán te sirven estas palabras de carteles y secciones."], ["Palabras del super."], [
    w("die Frischetheke", "el mostrador de frescos", "🥩", "An der Frischetheke gibt es Wurst und Fleisch.", "En el mostrador de frescos hay fiambre y carne."),
    w("der Einkaufszettel", "la lista de compras", "📝", "Ich schreibe einen Einkaufszettel.", "Escribo una lista de compras."),
    w("die Selbstbedienung", "el autoservicio", "🛒", "Hier ist Selbstbedienung.", "Acá es autoservicio."),
    w("die Obsttheke", "la sección de frutas", "🍎", "An der Obsttheke kaufe ich Birnen.", "En la sección de frutas compro peras."),
    w("die Kühltruhe", "el congelador de exhibición", "🧊", "Das Eis liegt in der Kühltruhe.", "El helado está en el congelador de exhibición."),
    w("der Pfandautomat", "la máquina de devolución", "🥤", "Am Pfandautomaten gibt man Flaschen zurück.", "En la máquina de devolución se devuelven botellas."),
  ], [
    cz("Ich schreibe einen ___, damit ich nichts vergesse.", "Escribo una lista de compras para no olvidar nada.", ["Einkaufszettel", "Pfandautomat", "Kühltruhe", "Frischetheke"], "Einkaufszettel", "Lista."),
    cz("An der ___ bekomme ich frische Wurst.", "En el mostrador de frescos consigo fiambre fresco.", ["Frischetheke", "Kühltruhe", "Obsttheke", "Selbstbedienung"], "Frischetheke", "Frescos."),
    cz("Das Eis ist in der ___.", "El helado está en el congelador de exhibición.", ["Kühltruhe", "Obsttheke", "Frischetheke", "Selbstbedienung"], "Kühltruhe", "Congelados."),
    { kind: "build", es: "Escribo una lista de compras", answer: "Ich schreibe einen Einkaufszettel", extra: ["Kühltruhe", "schreibt", "Tüte"] },
    { kind: "write", es: "Decí que comprás peras en la sección de frutas.", references: ["An der Obsttheke kaufe ich Birnen", "Ich kaufe Birnen an der Obsttheke"] },
  ], "En el super", "Dos vecinos se encuentran", [
    ["f", "Frau Lenz", "Haben Sie einen Einkaufszettel? Ich vergesse immer etwas.", "¿Tiene lista de compras? Yo siempre me olvido de algo."],
    ["m", "Herr Brandt", "Ja. Heute kaufe ich Wurst an der Frischetheke und Eis in der Kühltruhe.", "Sí. Hoy compro fiambre en el mostrador de frescos y helado en el congelador."],
    ["f", "Frau Lenz", "Und die Flaschen? Am Pfandautomaten?", "¿Y las botellas? ¿En la máquina de devolución?"],
  ], [
    ch("¿Qué compra Herr Brandt en el mostrador de frescos?", ["Fiambre", "Pan", "Leche", "Frutas"], "«Wurst an der Frischetheke»"),
    tf("Frau Lenz nunca olvida nada.", false, "«Ich vergesse immer etwas»"),
    ch("¿Dónde se devuelven las botellas?", ["En la máquina de devolución", "En la caja", "En la salida", "En la entrada"], "«am Pfandautomaten»"),
  ]),
  "bahn-phrasen": thema("en la estación", "🚉", "Sumar palabras de estaciones y transportes.", ["En una estación alemana verás estas palabras en carteles y avisos."], ["Palabras de la estación."], [
    w("der Fahrausweis", "el boleto (formal)", "🎫", "Bitte zeigen Sie Ihren Fahrausweis.", "Por favor, muestre su boleto."),
    w("der Schaffner", "el guarda / controlador", "🧑‍✈️", "Der Schaffner kontrolliert die Fahrkarten.", "El controlador revisa los boletos."),
    w("die Rolltreppe", "la escalera mecánica", "🪜", "Die Rolltreppe fährt nach oben.", "La escalera mecánica sube."),
    w("der Fahrstuhl", "el ascensor", "🛗", "Der Fahrstuhl bringt uns zum Gleis.", "El ascensor nos lleva al andén."),
    w("die Unterführung", "el pasaje subterráneo", "🚇", "Durch die Unterführung kommt man zum Gleis drei.", "Por el pasaje subterráneo se llega al andén tres."),
  ], [
    cz("Der ___ kontrolliert im Zug die Fahrkarten.", "El controlador revisa los boletos en el tren.", ["Schaffner", "Fahrstuhl", "Unterführung", "Rolltreppe"], "Schaffner", "Controlador."),
    cz("Mit der ___ fahre ich nach oben.", "Con la escalera mecánica subo.", ["Rolltreppe", "Unterführung", "Schaffner", "Fahrausweis"], "Rolltreppe", "Escalera."),
    cz("Durch die ___ komme ich zu den Gleisen.", "Por el pasaje subterráneo llego a los andenes.", ["Unterführung", "Rolltreppe", "Schaffner", "Fahrausweis"], "Unterführung", "Paso inferior."),
    { kind: "build", es: "Por favor, muestre su boleto", answer: "Bitte zeigen Sie Ihren Fahrausweis", extra: ["Schaffner", "zeige", "Gleis"] },
    { kind: "write", es: "Decí que el ascensor lleva al andén.", references: ["Der Fahrstuhl bringt uns zum Gleis", "Der Fahrstuhl fährt zum Gleis"] },
  ], "En la estación", "Dos viajeros buscan el andén", [
    ["f", "Frau Roth", "Wo ist Gleis fünf? Mit der Rolltreppe?", "¿Dónde está el andén cinco? ¿Con la escalera mecánica?"],
    ["m", "Herr Hahn", "Nein, durch die Unterführung. Oder mit dem Fahrstuhl.", "No, por el pasaje subterráneo. O con el ascensor."],
    ["f", "Frau Roth", "Danke. Der Schaffner will bestimmt meinen Fahrausweis sehen.", "Gracias. Seguro el controlador quiere ver mi boleto."],
  ], [
    ch("¿Cómo se llega al andén cinco?", ["Por el pasaje o con el ascensor", "Por la ventana", "Con la escalera", "En bicicleta"], "«durch die Unterführung. Oder mit dem Fahrstuhl»"),
    tf("Frau Roth no tiene boleto.", false, "«meinen Fahrausweis»"),
    ch("¿Quién controla los boletos?", ["El controlador", "El jefe", "El banco", "El conductor"], "«Der Schaffner»"),
  ]),
  "wohnung-phrasen": thema("el edificio", "🏢", "Sumar palabras de la casa y el edificio.", ["En un edificio alemán hay espacios comunes con nombres propios."], ["Palabras del edificio."], [
    w("die Einzimmerwohnung", "el monoambiente", "🛏️", "Ich suche eine Einzimmerwohnung.", "Busco un monoambiente."),
    w("das Treppenhaus", "la escalera (del edificio)", "🪜", "Im Treppenhaus ist es dunkel.", "En la escalera del edificio está oscuro."),
    w("der Abstellraum", "el trastero", "📦", "Im Abstellraum stehen die Fahrräder.", "En el trastero están las bicicletas."),
    w("die Gegensprechanlage", "el portero eléctrico", "🔔", "Ich spreche über die Gegensprechanlage.", "Hablo por el portero eléctrico."),
    w("der Hausflur", "el pasillo de entrada", "🚪", "Im Hausflur liegt die Post.", "En el pasillo de entrada está el correo."),
  ], [
    cz("Ich suche eine ___ mit Küche.", "Busco un monoambiente con cocina.", ["Einzimmerwohnung", "Gegensprechanlage", "Treppenhaus", "Hausflur"], "Einzimmerwohnung", "Una sola habitación."),
    cz("Im ___ steht mein altes Fahrrad.", "En el trastero está mi vieja bicicleta.", ["Abstellraum", "Hausflur", "Treppenhaus", "Gegensprechanlage"], "Abstellraum", "Cuarto de guardado."),
    cz("Über die ___ spricht man mit dem Besuch.", "Por el portero eléctrico se habla con la visita.", ["Gegensprechanlage", "Hausflur", "Treppenhaus", "Einzimmerwohnung"], "Gegensprechanlage", "Intercomunicador."),
    { kind: "build", es: "Busco un monoambiente", answer: "Ich suche eine Einzimmerwohnung", extra: ["Treppenhaus", "sucht", "Küche"] },
    { kind: "write", es: "Decí que en la escalera hace frío.", references: ["Im Treppenhaus ist es kalt", "Im Treppenhaus ist es sehr kalt"] },
  ], "Una mudanza", "Dos amigos descargan cajas", [
    ["f", "Lea", "Ich ziehe in eine Einzimmerwohnung. Das Treppenhaus ist eng.", "Me mudo a un monoambiente. La escalera del edificio es angosta."],
    ["m", "Tom", "Wohin kommen die Kartons? In den Abstellraum?", "¿Adónde van las cajas? ¿Al trastero?"],
    ["f", "Lea", "Ja. Und klingle bitte an der Gegensprechanlage, wenn du da bist.", "Sí. Y tocá el timbre en el portero eléctrico cuando llegues."],
  ], [
    ch("¿Qué tipo de departamento es?", ["Monoambiente", "Casa", "Duplex", "Ático"], "«Einzimmerwohnung»"),
    ch("¿Adónde van las cajas?", ["Al trastero", "Al balcón", "A la cocina", "Al auto"], "«Abstellraum»"),
    tf("La escalera del edificio es ancha.", false, "«eng»"),
  ]),
  "feste-phrasen": thema("costumbres de invierno", "🕯️", "Sumar palabras de las fiestas alemanas.", ["En diciembre y en Pascua verás estas palabras en tiendas, mercados y casas."], ["Costumbres de fiestas."], [
    w("der Adventskranz", "la corona de adviento", "🕯️", "Auf dem Tisch steht ein Adventskranz.", "Sobre la mesa hay una corona de adviento."),
    w("der Weihnachtsmarkt", "el mercado navideño", "🎪", "Auf dem Weihnachtsmarkt trinken wir Glühwein.", "En el mercado navideño tomamos vino caliente."),
    w("der Glühwein", "el vino caliente", "🍷", "Der Glühwein ist heiß und süß.", "El vino caliente es caliente y dulce."),
    w("die Plätzchen", "las galletitas navideñas", "🍪", "Wir backen Plätzchen für Weihnachten.", "Horneamos galletitas para Navidad."),
    w("der Lebkuchen", "el pan de especias", "🍯", "Der Lebkuchen schmeckt nach Zimt.", "El pan de especias sabe a canela."),
    w("das Osterei", "el huevo de Pascua", "🥚", "Die Kinder suchen ein Osterei.", "Los chicos buscan un huevo de Pascua."),
    w("der Nikolaus", "San Nicolás", "🎅", "Der Nikolaus bringt kleine Geschenke.", "San Nicolás trae regalos pequeños."),
  ], [
    cz("Auf dem ___ trinkt man Glühwein.", "En el mercado navideño se toma vino caliente.", ["Weihnachtsmarkt", "Adventskranz", "Osterei", "Nikolaus"], "Weihnachtsmarkt", "Mercado típico."),
    cz("Zu Weihnachten backen wir ___.", "En Navidad horneamos galletitas.", ["Plätzchen", "Eier", "Kerzen", "Bücher"], "Plätzchen", "Galletitas."),
    cz("Im Advent steht ein ___ auf dem Tisch.", "En adviento hay una corona de adviento sobre la mesa.", ["Adventskranz", "Osterei", "Nikolaus", "Glühwein"], "Adventskranz", "Decoración."),
    { kind: "build", es: "El vino caliente es caliente y dulce", answer: "Der Glühwein ist heiß und süß", extra: ["Lebkuchen", "sind", "kalt"] },
    { kind: "write", es: "Decí que los chicos buscan un huevo de Pascua.", references: ["Die Kinder suchen ein Osterei", "Die Kinder suchen Ostereier"] },
  ], "En el mercado", "Dos amigos pasean por el mercado", [
    ["f", "Eva", "Auf dem Weihnachtsmarkt gibt es Glühwein und Lebkuchen.", "En el mercado navideño hay vino caliente y pan de especias."],
    ["m", "Jan", "Ich nehme einen Glühwein und Plätzchen für zu Hause.", "Yo me llevo un vino caliente y galletitas para casa."],
    ["f", "Eva", "Am sechsten Dezember kommt der Nikolaus.", "El seis de diciembre viene San Nicolás."],
  ], [
    ch("¿Qué hay en el mercado navideño?", ["Vino caliente y pan de especias", "Helado y pizza", "Café y pan", "Jugo y torta"], "«Glühwein und Lebkuchen»"),
    ch("¿Cuándo viene San Nicolás?", ["El seis de diciembre", "El uno de enero", "En Pascua", "El veinte de enero"], "«sechsten Dezember»"),
    tf("Jan se lleva galletitas.", true, "«Plätzchen»"),
  ]),
};

const F = {
  "einkaufen-phrasen": { prompt: "Escribí un diálogo corto en el supermercado: preguntás dónde está algo, el precio y cómo pagás.", focus: ["Wo finde ich …? / Haben Sie … noch?", "Was kostet …? / Das ist zu teuer", "Kann ich mit Karte zahlen? / Ich brauche eine Tüte"], minSentences: 4 },
  "bahn-phrasen": { prompt: "Escribí un diálogo corto en la estación: preguntás horario, andén y si hay transbordo.", focus: ["Wann fährt der nächste Zug?", "Von welchem Gleis? / Muss ich umsteigen?", "Einmal hin und zurück / Der Zug hat Verspätung"], minSentences: 4 },
  "wohnung-phrasen": { prompt: "Escribí un mensaje para un propietario: preguntás por un departamento y avisás de un problema.", focus: ["Ist die Wohnung noch frei? / Wie hoch ist die Miete?", "Ist die Küche möbliert? / Gibt es einen Balkon?", "Die Heizung funktioniert nicht / Wann kommt der Techniker?"], minSentences: 4 },
  "feste-phrasen": { prompt: "Escribí una invitación corta a una fiesta y una respuesta agradeciendo.", focus: ["Ich lade dich ein / Wir feiern zusammen", "Danke für die Einladung / Bring bitte etwas mit", "Frohe Weihnachten / Guten Rutsch / Es war ein schöner Abend"], minSentences: 4 },
};

export const PACK_LEBEN_8: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
