// A1: el aeropuerto, la farmacia, el correo, la música.
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("flughafen-a1", "En el aeropuerto", "✈️", "A1", "Encontrar la puerta, mostrar el pasaporte y hablar del vuelo.", [
    lesson("a1-fh-flug", "Volamos a Berlín", "Hablar de un vuelo y del equipaje.", "🧳", [
      v("Wir fliegen heute nach Berlin.", "Hoy volamos a Berlín.", "✈️", "Wir fliegen heute nach Berlin. Ich bin so froh!", "Hoy volamos a Berlín. ¡Estoy tan contento!"),
      v("Hier ist mein Pass.", "Acá está mi pasaporte.", "🛂", "Hier ist mein Pass. Brauchen Sie auch das Ticket?", "Acá está mi pasaporte. ¿También necesita el pasaje?"),
      v("Ich habe nur einen Koffer.", "Tengo solo una valija.", "🧳", "Ich habe nur einen Koffer. Er ist klein.", "Tengo solo una valija. Es chica."),
      v("Das Flugzeug ist sehr groß.", "El avión es muy grande.", "🛫", "Das Flugzeug ist sehr groß. Wo sitzen wir?", "El avión es muy grande. ¿Dónde nos sentamos?"),
      v("Ich sitze gern am Fenster.", "Me gusta sentarme en la ventanilla.", "🪟", "Ich sitze gern am Fenster. Und du?", "Me gusta sentarme en la ventanilla. ¿Y a vos?"),
      v("Mein Bruder wartet am Ausgang.", "Mi hermano espera en la salida.", "🚪", "Mein Bruder wartet am Ausgang. Er hat ein Auto.", "Mi hermano espera en la salida. Tiene auto."),
    ], [
      cz("Wir fliegen heute ___ Berlin.", "Hoy volamos a Berlín.", ["nach", "in", "zu", "auf"], "nach", "Con ciudades: «nach»."),
      cz("Ich habe nur ___ Koffer.", "Tengo solo una valija.", ["einen", "ein", "eine", "einer"], "einen", "«der Koffer», acusativo."),
      cz("Ich ___ gern am Fenster.", "Me gusta sentarme en la ventanilla.", ["sitze", "sitzt", "sitzen", "sitz"], "sitze", "ich → -e."),
      cz("Hier ist ___ Pass.", "Acá está mi pasaporte.", ["mein", "meine", "meinen", "ich"], "mein", "«der Pass»: mein."),
      { kind: "build", es: "Mi hermano espera en la salida", answer: "Mein Bruder wartet am Ausgang", extra: ["Meine", "warten", "im"] },
      { kind: "write", es: "Decí que tenés solo una valija.", references: ["Ich habe nur einen Koffer", "Ich habe nur diesen Koffer"] },
      { kind: "dictation", de: "Wir fliegen heute nach Berlin", es: "Hoy volamos a Berlín" },
      { kind: "speak", de: "Ich sitze gern am Fenster", es: "Me gusta sentarme en la ventanilla" },
    ], "En el mostrador", "Una empleada y un viajero", [
      ["f", "Frau Aydin", "Guten Morgen! Ihren Pass, bitte.", "¡Buen día! Su pasaporte, por favor."],
      ["m", "Pablo", "Hier ist mein Pass. Ich habe nur einen Koffer.", "Acá está mi pasaporte. Tengo solo una valija."],
      ["f", "Frau Aydin", "Gut. Sitzen Sie gern am Fenster?", "Bien. ¿Le gusta sentarse en la ventanilla?"],
      ["m", "Pablo", "Ja, bitte! Dann sehe ich Berlin.", "¡Sí, por favor! Así veo Berlín."],
    ], [
      ch("¿Cuántas valijas tiene Pablo?", ["Una", "Dos", "Tres", "Ninguna"], "«nur einen Koffer»"),
      ch("¿Dónde se quiere sentar?", ["En la ventanilla", "Adelante", "En el pasillo", "Atrás"], "«am Fenster?» – «Ja, bitte!»"),
      tf("Pablo vuela a Berlín.", true, "«Dann sehe ich Berlin»"),
    ], ["Con ciudades y casi todos los países se usa «nach»: nach Berlin, nach Spanien."], []),
  ], "Trabajás en un aeropuerto alemán. Tratás de usted. Hablás despacio, le pedís al usuario el pasaporte y le preguntás adónde vuela y cuántas valijas tiene.", "Guten Tag! Wohin fliegen Sie heute?", "¡Buen día! ¿Adónde vuela hoy?"),

  unit("apotheke-a1", "En la farmacia", "💊", "A1", "Decir qué te duele y pedir algo para sentirte mejor.", [
    lesson("a1-ap-kopf", "Algo para la tos", "Pedir un remedio y entender cuándo tomarlo.", "🤒", [
      v("Ich brauche etwas gegen Kopfschmerzen.", "Necesito algo para el dolor de cabeza.", "🤕", "Ich brauche etwas gegen Kopfschmerzen. Haben Sie Tabletten?", "Necesito algo para el dolor de cabeza. ¿Tiene pastillas?"),
      v("Meine Tochter ist krank.", "Mi hija está enferma.", "🤒", "Meine Tochter ist krank. Sie ist fünf.", "Mi hija está enferma. Tiene cinco años."),
      v("Seit wann sind Sie krank?", "¿Desde cuándo está enfermo?", "📅", "Seit wann sind Sie krank? Seit gestern?", "¿Desde cuándo está enfermo? ¿Desde ayer?"),
      v("Nehmen Sie eine Tablette am Abend.", "Tome una pastilla a la noche.", "🌙", "Nehmen Sie eine Tablette am Abend. Und trinken Sie viel Tee.", "Tome una pastilla a la noche. Y tome mucho té."),
      v("Mein Hals tut weh.", "Me duele la garganta.", "😖", "Mein Hals tut weh. Ich kann nicht gut sprechen.", "Me duele la garganta. No puedo hablar bien."),
      v("Bleiben Sie heute im Bett.", "Quédese hoy en la cama.", "🛏️", "Bleiben Sie heute im Bett. Morgen ist es besser.", "Quédese hoy en la cama. Mañana va a estar mejor."),
    ], [
      cz("Ich brauche etwas ___ Kopfschmerzen.", "Necesito algo para el dolor de cabeza.", ["gegen", "mit", "von", "nach"], "gegen", "En alemán, un remedio es «contra» algo."),
      cz("Mein Hals ___ weh.", "Me duele la garganta.", ["tut", "tun", "macht", "ist"], "tut", "«wehtun» = doler."),
      cz("Meine Tochter ___ krank.", "Mi hija está enferma.", ["ist", "hat", "sind", "bin"], "ist", "«krank sein»."),
      cz("___ Sie heute im Bett.", "Quédese hoy en la cama.", ["Bleiben", "Bleibt", "Bleibe", "Bleibst"], "Bleiben", "Imperativo con «Sie»."),
      { kind: "build", es: "¿Desde cuándo está enfermo?", answer: "Seit wann sind Sie krank", extra: ["bist", "wo", "haben"] },
      { kind: "write", es: "Decí que te duele la garganta.", references: ["Mein Hals tut weh", "Mir tut der Hals weh"] },
      { kind: "dictation", de: "Bleiben Sie heute im Bett", es: "Quédese hoy en la cama" },
      { kind: "speak", de: "Ich brauche etwas gegen Kopfschmerzen", es: "Necesito algo para el dolor de cabeza" },
    ], "Un té y a la cama", "Un cliente y la farmacéutica", [
      ["m", "Tom", "Guten Tag. Mein Hals tut weh.", "Buen día. Me duele la garganta."],
      ["f", "Frau Beck", "Seit wann sind Sie krank?", "¿Desde cuándo está enfermo?"],
      ["m", "Tom", "Seit gestern. Ich bin sehr müde.", "Desde ayer. Estoy muy cansado."],
      ["f", "Frau Beck", "Nehmen Sie eine Tablette am Abend und bleiben Sie im Bett.", "Tome una pastilla a la noche y quédese en la cama."],
    ], [
      ch("¿Qué le duele a Tom?", ["La garganta", "La cabeza", "El pie", "La espalda"], "«Mein Hals tut weh»"),
      ch("¿Cuándo tiene que tomar la pastilla?", ["A la noche", "A la mañana", "Al mediodía", "Ahora mismo"], "«am Abend»"),
      tf("Tom está enfermo hace una semana.", false, "«Seit gestern»"),
    ], ["Para lo que empezó antes y sigue, usá «seit» + presente: «Ich bin seit gestern krank»."], []),
  ], "Sos farmacéutico/a en Alemania. Tratás de usted. Hablás despacio, le preguntás al usuario qué le duele y desde cuándo, y le das un consejo simple.", "Guten Tag! Was fehlt Ihnen?", "¡Buen día! ¿Qué le pasa?"),

  unit("post-a1", "En el correo", "✉️", "A1", "Mandar una carta, una postal o un paquete.", [
    lesson("a1-po-brief", "Una postal para Oma", "Comprar estampillas y mandar algo.", "📮", [
      v("Ich schreibe eine Postkarte.", "Escribo una postal.", "✍️", "Ich schreibe eine Postkarte. Sie ist für meine Oma.", "Escribo una postal. Es para mi abuela."),
      v("Eine Briefmarke, bitte.", "Una estampilla, por favor.", "🏷️", "Eine Briefmarke, bitte. Was kostet sie?", "Una estampilla, por favor. ¿Cuánto cuesta?"),
      v("Der Brief geht nach Spanien.", "La carta va a España.", "🇪🇸", "Der Brief geht nach Spanien. Meine Freundin wohnt dort.", "La carta va a España. Mi amiga vive ahí."),
      v("Das Paket ist sehr schwer.", "El paquete es muy pesado.", "📦", "Das Paket ist sehr schwer. Da sind Bücher drin.", "El paquete es muy pesado. Tiene libros adentro."),
      v("Wann kommt der Brief an?", "¿Cuándo llega la carta?", "📬", "Wann kommt der Brief an? Morgen?", "¿Cuándo llega la carta? ¿Mañana?", "«ankommen» se separa: «kommt … an»."),
      v("Die Post schließt um sechs.", "El correo cierra a las seis.", "🕕", "Die Post schließt um sechs. Wir haben noch Zeit.", "El correo cierra a las seis. Todavía tenemos tiempo."),
    ], [
      cz("Ich schreibe ___ Postkarte.", "Escribo una postal.", ["eine", "ein", "einen", "einer"], "eine", "«die Postkarte»: femenino."),
      cz("Wann kommt der Brief ___?", "¿Cuándo llega la carta?", ["an", "auf", "mit", "aus"], "an", "«ankommen» = llegar."),
      cz("Der Brief geht ___ Spanien.", "La carta va a España.", ["nach", "von", "aus", "um"], "nach", "Hacia un país: «nach»."),
      cz("Die Post ___ um sechs.", "El correo cierra a las seis.", ["schließt", "schließe", "schließen", "öffnen"], "schließt", "Singular: -t."),
      { kind: "build", es: "El paquete es muy pesado", answer: "Das Paket ist sehr schwer", extra: ["Die", "sind", "leicht"] },
      { kind: "write", es: "Preguntá cuándo llega la carta.", references: ["Wann kommt der Brief an", "Wann kommt mein Brief an"] },
      { kind: "dictation", de: "Ich schreibe eine Postkarte", es: "Escribo una postal" },
      { kind: "speak", de: "Eine Briefmarke, bitte", es: "Una estampilla, por favor" },
    ], "En la ventanilla", "Una clienta y el empleado", [
      ["f", "Anna", "Guten Tag! Der Brief geht nach Spanien.", "¡Buen día! La carta va a España."],
      ["m", "Herr Roth", "Gut. Eine Briefmarke kostet ein Euro zwanzig.", "Bien. Una estampilla cuesta un euro con veinte."],
      ["f", "Anna", "Hier, bitte. Wann kommt der Brief an?", "Acá tiene. ¿Cuándo llega la carta?"],
      ["m", "Herr Roth", "Am Freitag oder am Montag.", "El viernes o el lunes."],
    ], [
      ch("¿Para dónde es la carta?", ["Para España", "Para Berlín", "Para Italia", "Para Francia"], "«nach Spanien»"),
      ch("¿Cuándo llega?", ["El viernes o el lunes", "Mañana", "Hoy", "El domingo"], "«Am Freitag oder am Montag»"),
      tf("Anna manda un paquete.", false, "«Der Brief …»"),
    ], ["Los verbos separables parten en dos: «ankommen» → «Der Brief kommt morgen an»."], []),
  ], "Trabajás en el correo alemán. Tratás de usted. Hablás despacio, le preguntás al usuario qué quiere mandar y adónde, y le decís el precio.", "Guten Tag! Ein Brief oder ein Paket?", "¡Buen día! ¿Una carta o un paquete?"),

  unit("musik-a1", "Mi música", "🎵", "A1", "Hablar de canciones, instrumentos y gustos.", [
    lesson("a1-mu-lied", "Mi canción favorita", "Decir qué música te gusta y qué tocás.", "🎸", [
      v("Ich höre jeden Tag Musik.", "Escucho música todos los días.", "🎧", "Ich höre jeden Tag Musik. Im Bus und zu Hause.", "Escucho música todos los días. En el colectivo y en casa."),
      v("Das ist mein Lieblingslied.", "Esta es mi canción favorita.", "💿", "Das ist mein Lieblingslied. Ich höre es immer.", "Esta es mi canción favorita. La escucho siempre."),
      v("Sie spielt sehr gut Gitarre.", "Ella toca muy bien la guitarra.", "🎸", "Sie spielt sehr gut Gitarre. Er spielt Klavier.", "Ella toca muy bien la guitarra. Él toca el piano.", "Con instrumentos no se usa artículo: «Gitarre spielen»."),
      v("Wir singen zusammen in der Küche.", "Cantamos juntos en la cocina.", "🎤", "Wir singen zusammen in der Küche. Das macht Spaß.", "Cantamos juntos en la cocina. Es divertido."),
      v("Die Musik ist zu laut!", "¡La música está demasiado fuerte!", "🔊", "Die Musik ist zu laut! Das Baby schläft.", "¡La música está demasiado fuerte! El bebé duerme."),
      v("Kannst du gut tanzen?", "¿Sabés bailar bien?", "💃", "Kannst du gut tanzen? Ich leider nicht.", "¿Sabés bailar bien? Yo, lamentablemente, no."),
    ], [
      cz("Sie ___ sehr gut Gitarre.", "Ella toca muy bien la guitarra.", ["spielt", "spiele", "macht", "singt"], "spielt", "Tocar un instrumento: «spielen»."),
      cz("Kannst du gut ___?", "¿Sabés bailar bien?", ["tanzen", "tanzt", "tanze", "getanzt"], "tanzen", "Con «können», infinitivo al final."),
      cz("Die Musik ist ___ laut!", "¡La música está demasiado fuerte!", ["zu", "viel", "mehr", "auf"], "zu", "«zu» = demasiado."),
      cz("Das ist ___ Lieblingslied.", "Esta es mi canción favorita.", ["mein", "meine", "meinen", "ich"], "mein", "«das Lied»: mein."),
      { kind: "build", es: "Cantamos juntos en la cocina", answer: "Wir singen zusammen in der Küche", extra: ["singt", "die", "allein"] },
      { kind: "write", es: "Decí que escuchás música todos los días.", references: ["Ich höre jeden Tag Musik", "Jeden Tag höre ich Musik"] },
      { kind: "dictation", de: "Das ist mein Lieblingslied", es: "Esta es mi canción favorita" },
      { kind: "speak", de: "Sie spielt sehr gut Gitarre", es: "Ella toca muy bien la guitarra" },
    ], "Una noche en casa", "Dos vecinos", [
      ["m", "Herr Said", "Guten Abend, Lea. Die Musik ist zu laut!", "Buenas noches, Lea. ¡La música está demasiado fuerte!"],
      ["f", "Lea", "Oh, Entschuldigung! Das ist mein Lieblingslied.", "¡Uy, perdón! Es mi canción favorita."],
      ["m", "Herr Said", "Das ist auch mein Lieblingslied! Kann ich hier tanzen?", "¡También la mía! ¿Puedo bailar acá?"],
      ["f", "Lea", "Ja, kommen Sie!", "¡Sí, pase!"],
    ], [
      ch("¿Qué problema hay al principio?", ["La música está fuerte", "Hace frío", "La puerta está cerrada", "Es muy tarde"], "«Die Musik ist zu laut!»"),
      ch("¿Qué quiere hacer Herr Said?", ["Bailar", "Dormir", "Cocinar", "Llamar a la policía"], "«Kann ich hier tanzen?»"),
      tf("A Herr Said no le gusta la canción.", false, "«Das ist auch mein Lieblingslied!»"),
    ], ["«Lieblings-» se pega a cualquier sustantivo: Lieblingslied, Lieblingsfilm, Lieblingsessen."], []),
  ], "Sos un/a amigo/a alemán/a que ama la música. Tuteás (du). Hablás despacio y le preguntás al usuario qué música escucha, si toca un instrumento y si baila.", "Hallo! Welche Musik hörst du gern?", "¡Hola! ¿Qué música te gusta escuchar?"),
];

export const PACK_LEBEN_57: Pack = { units: U, readings: {}, practice: {}, long: {}, thematic: {}, free: {} };
