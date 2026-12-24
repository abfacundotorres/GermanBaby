// A1: los vecinos, la oficina, la bicicleta, la Navidad.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("nachbar-a1", "Mis vecinos", "🏘️", "A1", "Saludar a los vecinos y pedir algo prestado.", [
    lesson("a1-nb-haus", "¿Quién vive al lado?", "Presentarte en el edificio y pedir ayuda.", "👋", [
      v("Ich wohne jetzt hier im Haus.", "Ahora vivo acá en el edificio.", "🏠", "Ich wohne jetzt hier im Haus. Ich heiße Pablo.", "Ahora vivo acá en el edificio. Me llamo Pablo."),
      v("Meine Nachbarin ist sehr nett.", "Mi vecina es muy amable.", "😊", "Meine Nachbarin ist sehr nett. Sie hat zwei Katzen.", "Mi vecina es muy amable. Tiene dos gatos."),
      v("Haben Sie vielleicht ein Ei?", "¿No tendría un huevo?", "🥚", "Haben Sie vielleicht ein Ei? Ich mache einen Kuchen.", "¿No tendría un huevo? Estoy haciendo una torta."),
      v("Er wohnt über uns.", "Él vive arriba de nosotros.", "⬆️", "Er wohnt über uns. Er hat ein Klavier.", "Él vive arriba de nosotros. Tiene un piano."),
      v("Kommen Sie doch herein!", "¡Pase, por favor!", "🚪", "Kommen Sie doch herein! Möchten Sie einen Tee?", "¡Pase, por favor! ¿Quiere un té?"),
      v("Wir sind neu hier.", "Somos nuevos acá.", "📦", "Wir sind neu hier. Wie heißen Sie?", "Somos nuevos acá. ¿Cómo se llama usted?"),
    ], [
      cz("Er wohnt ___ uns.", "Él vive arriba de nosotros.", ["über", "unter", "neben", "mit"], "über", "Arriba de: «über»."),
      cz("Meine Nachbarin ___ sehr nett.", "Mi vecina es muy amable.", ["ist", "sind", "bin", "hat"], "ist", "sie ist."),
      cz("Haben Sie vielleicht ___ Ei?", "¿No tendría un huevo?", ["ein", "eine", "einen", "einer"], "ein", "«das Ei»: ein."),
      cz("Ich wohne jetzt hier ___ Haus.", "Ahora vivo acá en el edificio.", ["im", "am", "in", "ins"], "im", "«in dem» = «im»."),
      { kind: "build", es: "Somos nuevos acá", answer: "Wir sind neu hier", extra: ["seid", "alt", "ihr"] },
      { kind: "write", es: "Decí que tu vecina es muy amable.", references: ["Meine Nachbarin ist sehr nett", "Meine Nachbarin ist sehr freundlich"] },
      { kind: "dictation", de: "Er wohnt über uns", es: "Él vive arriba de nosotros" },
      { kind: "speak", de: "Haben Sie vielleicht ein Ei", es: "¿No tendría un huevo?" },
    ], "En la puerta", "Un vecino nuevo y una vecina", [
      ["m", "Pablo", "Guten Tag! Ich wohne jetzt hier im Haus.", "¡Buen día! Ahora vivo acá en el edificio."],
      ["f", "Frau Beck", "Oh, schön! Kommen Sie doch herein!", "¡Oh, qué lindo! ¡Pase, por favor!"],
      ["m", "Pablo", "Danke. Haben Sie vielleicht ein Ei?", "Gracias. ¿No tendría un huevo?"],
      ["f", "Frau Beck", "Ja, natürlich. Was kochen Sie?", "Sí, por supuesto. ¿Qué cocina?"],
      ["m", "Pablo", "Ein Ei.", "Un huevo."],
    ], [
      ch("¿Qué necesita Pablo?", ["Un huevo", "Leche", "Un té", "Una llave"], "«Haben Sie vielleicht ein Ei?»"),
      ch("¿Qué va a cocinar?", ["Un huevo", "Una torta", "Una sopa", "Pescado"], "«Was kochen Sie?» – «Ein Ei»"),
      tf("Pablo vive hace mucho en el edificio.", false, "«Ich wohne jetzt hier im Haus»"),
    ], ["Con «vielleicht» un pedido suena más amable: «Haben Sie vielleicht …?»"], []),
  ], "Sos un/a vecino/a alemán/a. Tratás de usted. El usuario es nuevo en el edificio; hablás despacio, te presentás y le preguntás de dónde es y dónde vive.", "Hallo! Sind Sie neu hier?", "¡Hola! ¿Es nuevo/a acá?"),

  unit("buero-a1", "En la oficina", "🖥️", "A1", "Hablar de tu escritorio, tus compañeros y la pausa.", [
    lesson("a1-bu-pause", "Pausa a las diez", "Decir dónde trabajás, con quién y cuándo parás.", "☕", [
      v("Mein Büro ist im dritten Stock.", "Mi oficina está en el tercer piso.", "🏢", "Mein Büro ist im dritten Stock. Es ist sehr klein.", "Mi oficina está en el tercer piso. Es muy chica."),
      v("Mein Computer ist langsam.", "Mi computadora es lenta.", "🐌", "Mein Computer ist langsam. Ich brauche einen neuen.", "Mi computadora es lenta. Necesito una nueva."),
      v("Um zehn machen wir Pause.", "A las diez hacemos una pausa.", "☕", "Um zehn machen wir Pause. Dann trinken wir Kaffee.", "A las diez hacemos una pausa. Entonces tomamos café."),
      v("Meine Chefin heißt Frau Roth.", "Mi jefa se llama señora Roth.", "👩‍💼", "Meine Chefin heißt Frau Roth. Sie ist oft in Berlin.", "Mi jefa se llama señora Roth. Está seguido en Berlín."),
      v("Ich schreibe viele E-Mails.", "Escribo muchos mails.", "📧", "Ich schreibe viele E-Mails. Jeden Tag zwanzig!", "Escribo muchos mails. ¡Veinte por día!"),
      v("Freitags gehe ich früh nach Hause.", "Los viernes me voy temprano a casa.", "🏃", "Freitags gehe ich früh nach Hause. Das ist schön.", "Los viernes me voy temprano a casa. Es lindo."),
    ], [
      cz("Mein Büro ist ___ dritten Stock.", "Mi oficina está en el tercer piso.", ["im", "am", "in", "ins"], "im", "Pisos: «im ersten, zweiten, dritten Stock»."),
      cz("Um zehn ___ wir Pause.", "A las diez hacemos una pausa.", ["machen", "macht", "mache", "machst"], "machen", "wir → -en."),
      cz("Ich schreibe ___ E-Mails.", "Escribo muchos mails.", ["viele", "viel", "sehr", "vieler"], "viele", "Plural: «viele»."),
      cz("Freitags gehe ich früh ___ Hause.", "Los viernes me voy temprano a casa.", ["nach", "zu", "in", "am"], "nach", "Hacia casa: «nach Hause»."),
      { kind: "build", es: "Mi computadora es lenta", answer: "Mein Computer ist langsam", extra: ["Meine", "schnell", "sind"] },
      { kind: "write", es: "Decí que tu oficina está en el tercer piso.", references: ["Mein Büro ist im dritten Stock", "Mein Büro ist in der dritten Etage"] },
      { kind: "dictation", de: "Um zehn machen wir Pause", es: "A las diez hacemos una pausa" },
      { kind: "speak", de: "Freitags gehe ich früh nach Hause", es: "Los viernes me voy temprano a casa" },
    ], "Café a las diez", "Dos compañeros de oficina", [
      ["f", "Lea", "Mein Computer ist heute so langsam!", "¡Mi computadora hoy es tan lenta!"],
      ["m", "Tom", "Meiner auch. Machen wir eine Pause?", "La mía también. ¿Hacemos una pausa?"],
      ["f", "Lea", "Es ist erst neun, Tom.", "Son recién las nueve, Tom."],
      ["m", "Tom", "Ja, und ich habe schon zwei E-Mails!", "Sí, ¡y ya tengo dos mails!"],
    ], [
      ch("¿Qué hora es?", ["Las nueve", "Las diez", "Las doce", "Las ocho"], "«Es ist erst neun»"),
      ch("¿Qué quiere hacer Tom?", ["Una pausa", "Un mail", "Ir a casa", "Una llamada"], "«Machen wir eine Pause?»"),
      tf("La computadora de Lea funciona rápido.", false, "«so langsam!»"),
    ], ["«freitags» = todos los viernes; «am Freitag» = este viernes (o los viernes)."], []),
  ], "Sos un/a compañero/a de oficina alemán/a. Tuteás (du). Hablás despacio, le preguntás al usuario qué hace en el trabajo, cuándo hace pausa y cómo es su jefe.", "Guten Morgen! Möchtest du auch einen Kaffee?", "¡Buen día! ¿Querés un café también?"),

  unit("fahrrad-a1", "En bicicleta", "🚲", "A1", "Hablar de tu bici y de andar por la ciudad.", [
    lesson("a1-fr-rad", "Mi bici roja", "Decir adónde vas en bici y qué le pasa.", "🚴", [
      v("Ich fahre mit dem Fahrrad zur Arbeit.", "Voy en bici al trabajo.", "🚴", "Ich fahre mit dem Fahrrad zur Arbeit. Das ist gesund.", "Voy en bici al trabajo. Es sano."),
      v("Mein Fahrrad ist rot.", "Mi bicicleta es roja.", "🔴", "Mein Fahrrad ist rot. Es ist schon alt.", "Mi bicicleta es roja. Ya es vieja."),
      v("Das Licht am Fahrrad ist kaputt.", "La luz de la bici está rota.", "🔦", "Das Licht am Fahrrad ist kaputt. Kannst du mir helfen?", "La luz de la bici está rota. ¿Me podés ayudar?"),
      v("Du fährst zu schnell!", "¡Vas demasiado rápido!", "💨", "Du fährst zu schnell! Warte bitte!", "¡Vas demasiado rápido! ¡Esperá, por favor!"),
      v("Wo ist mein Helm?", "¿Dónde está mi casco?", "⛑️", "Wo ist mein Helm? Ohne ihn fahre ich nicht.", "¿Dónde está mi casco? Sin él no ando."),
      v("Am Sonntag fahren wir zum See.", "El domingo vamos al lago.", "🏞️", "Am Sonntag fahren wir zum See. Opa kommt auch mit.", "El domingo vamos al lago. El abuelo también viene."),
    ], [
      cz("Ich fahre ___ dem Fahrrad zur Arbeit.", "Voy en bici al trabajo.", ["mit", "in", "auf", "bei"], "mit", "Medio de transporte: «mit» + dativo."),
      cz("Du ___ zu schnell!", "¡Vas demasiado rápido!", ["fährst", "fahrst", "fahren", "fahre"], "fährst", "du fährst: a → ä."),
      cz("Das Licht am Fahrrad ist ___.", "La luz de la bici está rota.", ["kaputt", "gesund", "schnell", "nett"], "kaputt", "Roto: «kaputt»."),
      cz("Am Sonntag fahren wir ___ See.", "El domingo vamos al lago.", ["zum", "zur", "nach", "im"], "zum", "«zu dem» = «zum»."),
      { kind: "build", es: "Mi bicicleta es roja", answer: "Mein Fahrrad ist rot", extra: ["Meine", "blau", "sind"] },
      { kind: "write", es: "Decí que vas en bici al trabajo.", references: ["Ich fahre mit dem Fahrrad zur Arbeit", "Ich fahre mit dem Rad zur Arbeit"] },
      { kind: "dictation", de: "Du fährst zu schnell", es: "¡Vas demasiado rápido!" },
      { kind: "speak", de: "Wo ist mein Helm", es: "¿Dónde está mi casco?" },
    ], "Un paseo con Opa", "Una nieta y su abuelo", [
      ["f", "Mia", "Opa, du fährst zu schnell!", "¡Abuelo, vas demasiado rápido!"],
      ["m", "Opa", "Nein, du bist zu langsam!", "¡No, vos sos demasiado lenta!"],
      ["f", "Mia", "Mein Fahrrad ist alt.", "Mi bicicleta es vieja."],
      ["m", "Opa", "Ich bin auch alt!", "¡Yo también soy viejo!"],
    ], [
      ch("¿Quién va rápido?", ["El abuelo", "Mia", "Los dos", "Nadie"], "«Opa, du fährst zu schnell!»"),
      ch("¿Cómo es la bicicleta de Mia?", ["Vieja", "Nueva", "Roja", "Grande"], "«Mein Fahrrad ist alt»"),
      tf("El abuelo dice que él también es viejo.", true, "«Ich bin auch alt!»"),
    ], ["Medios de transporte: «mit dem Bus», «mit dem Fahrrad», «mit der Bahn». Pero: «zu Fuß»."], []),
  ], "Sos un/a amigo/a alemán/a que ama andar en bici. Tuteás (du). Hablás despacio, le preguntás al usuario si tiene bici, adónde va y lo invitás a un paseo.", "Hallo! Hast du ein Fahrrad?", "¡Hola! ¿Tenés bicicleta?"),

  unit("weihnachten-a1", "Navidad", "🎄", "A1", "Desear felices fiestas y hablar de regalos y comida.", [
    lesson("a1-wn-baum", "Feliz Navidad", "Contar cómo festejás y saludar.", "🎁", [
      v("Ich wünsche dir frohe Weihnachten!", "¡Te deseo feliz Navidad!", "🎄", "Ich wünsche dir frohe Weihnachten! Und viele Grüße an deine Familie.", "¡Te deseo feliz Navidad! Y muchos saludos a tu familia."),
      v("Wir haben einen großen Baum.", "Tenemos un árbol grande.", "🌲", "Wir haben einen großen Baum. Er steht im Wohnzimmer.", "Tenemos un árbol grande. Está en el living."),
      v("Das Geschenk ist für dich.", "El regalo es para vos.", "🎁", "Das Geschenk ist für dich. Mach es auf!", "El regalo es para vos. ¡Abrilo!"),
      v("Die ganze Familie kommt zu uns.", "Toda la familia viene a casa.", "👨‍👩‍👧‍👦", "Die ganze Familie kommt zu uns. Wir sind zwölf.", "Toda la familia viene a casa. Somos doce."),
      v("Oma macht immer Kartoffelsalat.", "La abuela siempre hace ensalada de papas.", "🥔", "Oma macht immer Kartoffelsalat. Er schmeckt so gut!", "La abuela siempre hace ensalada de papas. ¡Es tan rica!"),
      v("Bei uns ist Weihnachten im Sommer.", "En mi país, la Navidad es en verano.", "☀️", "Bei uns ist Weihnachten im Sommer. Es ist sehr heiß.", "En mi país, la Navidad es en verano. Hace mucho calor."),
    ], [
      cz("Ich wünsche ___ frohe Weihnachten!", "¡Te deseo feliz Navidad!", ["dir", "dich", "du", "dein"], "dir", "«wünschen» + dativo."),
      cz("Das Geschenk ist für ___.", "El regalo es para vos.", ["dich", "dir", "du", "dein"], "dich", "«für» + acusativo."),
      cz("Wir haben einen ___ Baum.", "Tenemos un árbol grande.", ["großen", "großer", "großes", "groß"], "großen", "Acusativo masculino: -en."),
      cz("Die ganze Familie kommt ___ uns.", "Toda la familia viene a casa.", ["zu", "nach", "in", "auf"], "zu", "A lo de una persona: «zu»."),
      { kind: "build", es: "En mi país, la Navidad es en verano", answer: "Bei uns ist Weihnachten im Sommer", extra: ["Winter", "wir", "am"] },
      { kind: "write", es: "Deseá feliz Navidad.", references: ["Ich wünsche dir frohe Weihnachten", "Frohe Weihnachten"] },
      { kind: "dictation", de: "Das Geschenk ist für dich", es: "El regalo es para vos" },
      { kind: "speak", de: "Die ganze Familie kommt zu uns", es: "Toda la familia viene a casa" },
    ], "El regalo de Oma", "Una abuela y su nieto", [
      ["f", "Oma", "Frohe Weihnachten, Max! Das Geschenk ist für dich.", "¡Feliz Navidad, Max! El regalo es para vos."],
      ["m", "Max", "Danke, Oma! Ist es ein Pullover?", "¡Gracias, abuela! ¿Es un pulóver?"],
      ["f", "Oma", "Woher weißt du das?", "¿Cómo lo sabés?"],
      ["m", "Max", "Es ist jedes Jahr ein Pullover!", "¡Todos los años es un pulóver!"],
    ], [
      ch("¿Qué es el regalo?", ["Un pulóver", "Un libro", "Un juego", "Una bicicleta"], "«Ist es ein Pullover?»"),
      ch("¿Cómo lo adivina Max?", ["Siempre le regala lo mismo", "Lo vio antes", "Lo abrió", "Se lo dijeron"], "«Es ist jedes Jahr ein Pullover!»"),
      tf("El regalo es para la abuela.", false, "«Das Geschenk ist für dich»"),
    ], ["En Alemania los regalos se abren en general el 24 a la noche, el «Heiligabend»."], []),
  ], "Sos un/a amigo/a alemán/a. Tuteás (du). Es Navidad; hablás despacio, le preguntás al usuario cómo festeja, qué come y qué regalos hay.", "Frohe Weihnachten! Was machst du heute?", "¡Feliz Navidad! ¿Qué hacés hoy?"),
];

export const PACK_LEBEN_61: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
