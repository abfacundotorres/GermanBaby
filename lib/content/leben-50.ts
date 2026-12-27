// A2: vecinos y paquetes, alquilar un auto, clases de baile, la plaza.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("paket-a2", "Un paquete en lo del vecino", "📦", "A2", "Pedir favores a los vecinos y retirar un paquete.", [
    lesson("a2-pk-nachbar", "¿Tiene mi paquete?", "Preguntar por un paquete, pedir un favor y avisar de una fiesta.", "🚪", [
      v("Haben Sie ein Paket für mich angenommen?", "¿Recibió un paquete para mí?", "📦", "Haben Sie ein Paket für mich angenommen? Auf dem Zettel steht Ihr Name.", "¿Recibió un paquete para mí? En el papelito figura su nombre."),
      v("Ich war den ganzen Tag bei der Arbeit.", "Estuve todo el día en el trabajo.", "💼", "Ich war den ganzen Tag bei der Arbeit. Niemand war zu Hause.", "Estuve todo el día en el trabajo. No había nadie en casa."),
      v("Könnten Sie meine Blumen gießen?", "¿Me podría regar las plantas?", "🌷", "Könnten Sie meine Blumen gießen? Ich bin eine Woche weg.", "¿Me podría regar las plantas? Me voy una semana."),
      v("Klingeln Sie einfach bei mir.", "Toque el timbre en mi casa, nomás.", "🔔", "Klingeln Sie einfach bei mir. Ich bin abends immer da.", "Toque el timbre en mi casa, nomás. A la noche siempre estoy."),
      v("Wir feiern heute Abend ein bisschen.", "Esta noche festejamos un poco.", "🎉", "Wir feiern heute Abend ein bisschen. Möchten Sie auch kommen?", "Esta noche festejamos un poco. ¿Quiere venir también?"),
      v("Sie haben mir sehr geholfen.", "Me ayudó mucho.", "😊", "Sie haben mir sehr geholfen. Kann ich auch etwas für Sie tun?", "Me ayudó mucho. ¿Yo también puedo hacer algo por usted?", "«helfen» + dativo: mir."),
    ], [
      cz("Haben Sie ein Paket für mich ___?", "¿Recibió un paquete para mí?", ["angenommen", "annehmen", "genommen", "angekommen"], "angenommen", "«annehmen» → «angenommen»; «angekommen» viene de «ankommen»."),
      cz("Ich war den ___ Tag bei der Arbeit.", "Estuve todo el día en el trabajo.", ["ganzen", "ganze", "ganzes", "ganz"], "ganzen", "Acusativo masculino con «den»: -en."),
      cz("___ Sie meine Blumen gießen?", "¿Me podría regar las plantas?", ["Könnten", "Könntest", "Konnten", "Müssen"], "Könnten", "Pedido cortés: Konjunktiv II."),
      cz("Klingeln Sie einfach bei ___.", "Toque el timbre en mi casa, nomás.", ["mir", "mich", "ich", "mein"], "mir", "«bei» + dativo."),
      { kind: "build", es: "Esta noche festejamos un poco", answer: "Wir feiern heute Abend ein bisschen", extra: ["feiert", "morgen", "viel"] },
      { kind: "write", es: "Decí que estuviste todo el día en el trabajo.", references: ["Ich war den ganzen Tag bei der Arbeit", "Ich war den ganzen Tag auf der Arbeit"] },
      { kind: "dictation", de: "Sie haben mir sehr geholfen", es: "Me ayudó mucho" },
      { kind: "speak", de: "Haben Sie ein Paket für mich angenommen", es: "¿Recibió un paquete para mí?" },
    ], "En la puerta de al lado", "Un vecino y una vecina", [
      ["m", "Tom", "Guten Abend, Frau Aydin. Haben Sie ein Paket für mich angenommen?", "Buenas noches, señora Aydin. ¿Recibió un paquete para mí?"],
      ["f", "Frau Aydin", "Ja, zwei sogar! Waren Sie nicht zu Hause?", "¡Sí, dos incluso! ¿No estaba en casa?"],
      ["m", "Tom", "Nein, ich war den ganzen Tag bei der Arbeit. Das ist sehr nett von Ihnen.", "No, estuve todo el día en el trabajo. Es muy amable de su parte."],
      ["f", "Frau Aydin", "Gern. Könnten Sie nächste Woche meine Blumen gießen?", "Con gusto. ¿La semana que viene me podría regar las plantas?"],
      ["m", "Tom", "Natürlich!", "¡Por supuesto!"],
    ], [
      ch("¿Cuántos paquetes tiene Frau Aydin?", ["Dos", "Uno", "Tres", "Ninguno"], "«Ja, zwei sogar!»"),
      ch("¿Qué le pide ella a Tom?", ["Que le riegue las plantas", "Que le abra la puerta", "Que le preste plata", "Que baje la música"], "«meine Blumen gießen»"),
      tf("Tom estuvo en casa todo el día.", false, "«den ganzen Tag bei der Arbeit»"),
    ], ["Para pedir un favor con cortesía: «Könnten Sie …?» o «Könntest du …?» + infinitivo al final."], []),
  ], "Sos un/a vecino/a alemán/a. Tratás de usted. Tenés un paquete del usuario, charlás un poco en la puerta y le pedís un favor.", "Guten Abend! Suchen Sie Ihr Paket?", "¡Buenas noches! ¿Busca su paquete?"),

  unit("mietwagen-a2", "Alquilar un auto", "🚙", "A2", "Alquilar un auto, revisar daños y entender condiciones.", [
    lesson("a2-mw-auto", "Las llaves, por favor", "Preguntar por el seguro, el tanque y la devolución.", "🔑", [
      v("Ich möchte ein Auto mieten.", "Quisiera alquilar un auto.", "🚙", "Ich möchte ein Auto mieten. Ich brauche es für drei Tage.", "Quisiera alquilar un auto. Lo necesito por tres días."),
      v("Ist die Versicherung im Preis inbegriffen?", "¿El seguro está incluido en el precio?", "🛡️", "Ist die Versicherung im Preis inbegriffen? Oder kostet sie extra?", "¿El seguro está incluido en el precio? ¿O se paga aparte?"),
      v("Ich brauche einen Kindersitz.", "Necesito una sillita para chicos.", "👶", "Ich brauche einen Kindersitz. Meine Tochter ist zwei.", "Necesito una sillita para chicos. Mi hija tiene dos años."),
      v("Das Auto hat hier einen Kratzer.", "El auto tiene un rayón acá.", "🔍", "Das Auto hat hier einen Kratzer. Schreiben Sie das bitte auf.", "El auto tiene un rayón acá. Anótelo, por favor."),
      v("Muss ich das Auto vollgetankt zurückgeben?", "¿Tengo que devolver el auto con el tanque lleno?", "⛽", "Muss ich das Auto vollgetankt zurückgeben? Wo ist die nächste Tankstelle?", "¿Tengo que devolver el auto con el tanque lleno? ¿Dónde está la estación de servicio más cercana?"),
      v("Wo kann ich das Auto zurückgeben?", "¿Dónde puedo devolver el auto?", "🅿️", "Wo kann ich das Auto zurückgeben? Mein Flug geht sehr früh.", "¿Dónde puedo devolver el auto? Mi vuelo sale muy temprano."),
    ], [
      cz("Ich brauche ___ Kindersitz.", "Necesito una sillita para chicos.", ["einen", "ein", "eine", "einem"], "einen", "«der Kindersitz», acusativo."),
      cz("Ist die Versicherung ___ Preis inbegriffen?", "¿El seguro está incluido en el precio?", ["im", "in", "am", "zum"], "im", "«in dem» = «im»."),
      cz("Das Auto hat hier einen ___.", "El auto tiene un rayón acá.", ["Kratzer", "Koffer", "Fahrer", "Führerschein"], "Kratzer", "De «kratzen», rascar o rayar."),
      cz("Wo kann ich das Auto ___?", "¿Dónde puedo devolver el auto?", ["zurückgeben", "zurückgegeben", "gebe zurück", "ausgeben"], "zurückgeben", "Con «kann», infinitivo al final."),
      { kind: "build", es: "¿Tengo que devolver el auto con el tanque lleno?", answer: "Muss ich das Auto vollgetankt zurückgeben", extra: ["müssen", "leer", "den"] },
      { kind: "write", es: "Decí que querés alquilar un auto.", references: ["Ich möchte ein Auto mieten", "Ich will ein Auto mieten"] },
      { kind: "dictation", de: "Das Auto hat hier einen Kratzer", es: "El auto tiene un rayón acá" },
      { kind: "speak", de: "Ist die Versicherung im Preis inbegriffen", es: "¿El seguro está incluido en el precio?" },
    ], "En el mostrador", "Una clienta y el empleado", [
      ["f", "Lea", "Guten Tag, ich möchte ein Auto mieten.", "Buen día, quisiera alquilar un auto."],
      ["m", "Herr Said", "Gern. Wie lange brauchen Sie es?", "Con gusto. ¿Por cuánto tiempo lo necesita?"],
      ["f", "Lea", "Bis Sonntag. Ist die Versicherung im Preis inbegriffen?", "Hasta el domingo. ¿El seguro está incluido en el precio?"],
      ["m", "Herr Said", "Ja. Aber der Kindersitz kostet zehn Euro extra.", "Sí. Pero la sillita para chicos cuesta diez euros más."],
      ["f", "Lea", "Den brauche ich nicht. Mein Sohn ist achtzehn.", "No la necesito. Mi hijo tiene dieciocho."],
    ], [
      ch("¿Hasta cuándo necesita el auto?", ["Hasta el domingo", "Hasta el lunes", "Diez días", "Un día"], "«Bis Sonntag»"),
      ch("¿Qué se paga aparte?", ["La sillita", "El seguro", "La nafta", "Nada"], "«der Kindersitz kostet zehn Euro extra»"),
      tf("Lea alquila también la sillita.", false, "«Den brauche ich nicht»"),
    ], ["Antes de salir, revisá el auto y pedí que anoten cada daño: «Schreiben Sie das bitte auf»."], []),
  ], "Trabajás en una empresa de alquiler de autos en Alemania. Tratás de usted. Le preguntás al usuario qué auto necesita, por cuánto tiempo, y le explicás seguro, tanque y devolución.", "Guten Tag! Haben Sie reserviert?", "¡Buen día! ¿Hizo una reserva?"),

  unit("tanzen-a2", "Clases de baile", "💃", "A2", "Anotarte en un curso y reírte de tus errores.", [
    lesson("a2-tz-kurs", "Un, dos, tres", "Preguntar por un curso y pedir disculpas al bailar.", "🕺", [
      v("Ich möchte tanzen lernen.", "Quiero aprender a bailar.", "💃", "Ich möchte tanzen lernen. Im Juni ist eine Hochzeit.", "Quiero aprender a bailar. En junio hay un casamiento."),
      v("Braucht man einen Partner?", "¿Hace falta tener pareja?", "👫", "Braucht man einen Partner? Ich komme allein.", "¿Hace falta tener pareja? Voy solo."),
      v("Der Kurs ist für Anfänger.", "El curso es para principiantes.", "🔰", "Der Kurs ist für Anfänger. Sie müssen nichts können.", "El curso es para principiantes. No tiene que saber nada."),
      v("Ich bin dir auf den Fuß getreten.", "Te pisé.", "🦶", "Ich bin dir auf den Fuß getreten. Tut es weh?", "Te pisé. ¿Te duele?", "Literalmente: te pisé en el pie. La persona va en dativo: dir."),
      v("Noch einmal von Anfang an!", "¡Otra vez desde el principio!", "🔁", "Noch einmal von Anfang an! Eins, zwei, drei!", "¡Otra vez desde el principio! ¡Uno, dos, tres!"),
      v("Du tanzt schon viel besser als letzte Woche.", "Ya bailás mucho mejor que la semana pasada.", "📈", "Du tanzt schon viel besser als letzte Woche. Hast du geübt?", "Ya bailás mucho mejor que la semana pasada. ¿Practicaste?"),
    ], [
      cz("Ich möchte tanzen ___.", "Quiero aprender a bailar.", ["lernen", "lerne", "gelernt", "zu lernen"], "lernen", "Dos infinitivos seguidos, sin «zu»."),
      cz("Der Kurs ist für ___.", "El curso es para principiantes.", ["Anfänger", "Anfang", "Kinder", "Lehrer"], "Anfänger", "De «anfangen», empezar."),
      cz("Ich bin ___ auf den Fuß getreten.", "Te pisé.", ["dir", "dich", "du", "dein"], "dir", "A quién le pasa: dativo."),
      cz("Du tanzt schon viel besser ___ letzte Woche.", "Ya bailás mucho mejor que la semana pasada.", ["als", "wie", "von", "dass"], "als", "Comparativo + «als»."),
      { kind: "build", es: "¿Hace falta tener pareja?", answer: "Braucht man einen Partner", extra: ["ein", "brauchen", "ich"] },
      { kind: "write", es: "Decí que querés aprender a bailar.", references: ["Ich möchte tanzen lernen", "Ich will tanzen lernen"] },
      { kind: "dictation", de: "Noch einmal von Anfang an", es: "¡Otra vez desde el principio!" },
      { kind: "speak", de: "Du tanzt schon viel besser als letzte Woche", es: "Ya bailás mucho mejor que la semana pasada" },
    ], "La primera clase", "Dos principiantes", [
      ["m", "Jan", "Oh, Entschuldigung! Ich bin dir auf den Fuß getreten.", "¡Uy, perdón! Te pisé sin querer el pie."],
      ["f", "Eva", "Kein Problem. Der Kurs ist für Anfänger.", "No hay problema. El curso es para principiantes."],
      ["m", "Jan", "Warum möchtest du tanzen lernen?", "¿Por qué querés aprender a bailar?"],
      ["f", "Eva", "Meine Schwester heiratet. Und du?", "Se casa mi hermana. ¿Y vos?"],
      ["m", "Jan", "Mein Arzt hat gesagt, ich brauche Bewegung.", "Mi médico me dijo que necesito moverme."],
    ], [
      ch("¿Por qué quiere bailar Eva?", ["Se casa su hermana", "Se lo dijo el médico", "Es profesora", "Le regalaron el curso"], "«Meine Schwester heiratet»"),
      ch("¿Qué le hizo Jan a Eva?", ["La pisó", "La empujó", "La invitó a comer", "Le tiró agua"], "«Ich bin dir auf den Fuß getreten»"),
      tf("Los dos bailan muy bien.", false, "«Der Kurs ist für Anfänger»"),
    ], ["«lernen» lleva otro infinitivo sin «zu»: «tanzen lernen», «schwimmen lernen», «kochen lernen»."], []),
  ], "Sos profesor/a de baile en Alemania. Tuteás (du). Recibís al usuario en su primera clase, le preguntás por qué quiere aprender y lo animás cuando se equivoca.", "Hallo! Hast du schon einmal getanzt?", "¡Hola! ¿Ya bailaste alguna vez?"),

  unit("spielplatz-a2", "En la plaza con chicos", "🛝", "A2", "Charlar con otros padres y poner reglas a los chicos.", [
    lesson("a2-sp-kinder", "¡Ahora le toca a él!", "Hablar de los hijos y resolver una pelea chica.", "🧒", [
      v("Wie alt ist Ihre Tochter?", "¿Cuántos años tiene su hija?", "👧", "Wie alt ist Ihre Tochter? Sie spricht schon so gut!", "¿Cuántos años tiene su hija? ¡Ya habla tan bien!"),
      v("Mein Sohn möchte auch mal schaukeln.", "Mi hijo también quiere hamacarse.", "👦", "Mein Sohn möchte auch mal schaukeln. Er wartet schon lange.", "Mi hijo también quiere hamacarse. Ya hace rato que espera."),
      v("Ihr müsst euch abwechseln.", "Se tienen que turnar.", "🔄", "Ihr müsst euch abwechseln. Zuerst Max, dann Mia.", "Se tienen que turnar. Primero Max, después Mia.", "Con «ihr», el reflexivo es «euch»."),
      v("Pass auf, du fällst sonst runter!", "¡Cuidado, que te vas a caer!", "⚠️", "Pass auf, du fällst sonst runter! Komm langsam zurück.", "¡Cuidado, que te vas a caer! Volvé despacio."),
      v("Er ist hingefallen und weint.", "Se cayó y está llorando.", "😢", "Er ist hingefallen und weint. Hast du ein Pflaster?", "Se cayó y está llorando. ¿Tenés una curita?"),
      v("Wollen wir uns morgen wieder hier treffen?", "¿Nos encontramos mañana de nuevo acá?", "👋", "Wollen wir uns morgen wieder hier treffen? Die Kinder spielen so schön.", "¿Nos encontramos mañana de nuevo acá? Los chicos juegan tan lindo."),
    ], [
      cz("Ihr müsst ___ abwechseln.", "Se tienen que turnar.", ["euch", "sich", "ihr", "uns"], "euch", "ihr → euch."),
      cz("Er ___ hingefallen und weint.", "Se cayó y está llorando.", ["ist", "hat", "wird", "war"], "ist", "«hinfallen» forma el pasado con «sein»."),
      cz("Pass auf, du ___ sonst runter!", "¡Cuidado, que te vas a caer!", ["fällst", "fällt", "fallen", "falle"], "fällst", "fallen: du fällst."),
      cz("Mein Sohn möchte auch mal ___.", "Mi hijo también quiere hamacarse.", ["schaukeln", "schaukelt", "geschaukelt", "schlafen"], "schaukeln", "Con «möchte», infinitivo al final."),
      { kind: "build", es: "¿Nos encontramos mañana de nuevo acá?", answer: "Wollen wir uns morgen wieder hier treffen", extra: ["euch", "wollt", "gestern"] },
      { kind: "write", es: "Preguntale a una mujer cuántos años tiene su hija.", references: ["Wie alt ist Ihre Tochter", "Wie alt ist denn Ihre Tochter"] },
      { kind: "dictation", de: "Er ist hingefallen und weint", es: "Se cayó y está llorando" },
      { kind: "speak", de: "Ihr müsst euch abwechseln", es: "Se tienen que turnar" },
    ], "Junto a la hamaca", "Una madre y un padre", [
      ["m", "Herr Roth", "Entschuldigung, mein Sohn möchte auch mal schaukeln.", "Disculpe, mi hijo también quiere hamacarse."],
      ["f", "Frau Beck", "Natürlich. Mia, ihr müsst euch abwechseln!", "Por supuesto. ¡Mia, se tienen que turnar!"],
      ["m", "Herr Roth", "Danke. Wie alt ist Ihre Tochter?", "Gracias. ¿Cuántos años tiene su hija?"],
      ["f", "Frau Beck", "Vier. Und Ihr Sohn?", "Cuatro. ¿Y su hijo?"],
      ["m", "Herr Roth", "Auch vier. Wollen wir uns morgen wieder hier treffen?", "También cuatro. ¿Nos encontramos mañana de nuevo acá?"],
    ], [
      ch("¿Qué quiere hacer el nene?", ["Hamacarse", "Irse a casa", "Comer", "Jugar a la pelota"], "«mein Sohn möchte auch mal schaukeln»"),
      ch("¿Cuántos años tienen los chicos?", ["Los dos tienen cuatro", "Cuatro y seis", "Tres y cuatro", "Los dos tienen cinco"], "«Vier» – «Auch vier»"),
      tf("Frau Beck no quiere que Mia comparta.", false, "«ihr müsst euch abwechseln!»"),
    ], ["«sonst» avisa de una consecuencia: «Pass auf, du fällst sonst runter!»."], []),
  ], "Sos padre o madre en una plaza de juegos alemana. Tratás de usted. Charlás con el usuario sobre los chicos, la edad, el jardín y proponés volver a encontrarse.", "Hallo! Ist das Ihr Kind dort auf der Rutsche?", "¡Hola! ¿Ese que está en el tobogán es su hijo/a?"),
];

const R: Record<string, Lesson> = {
  "paket-a2": reading("Das Paket ohne Namen", "Leer sobre un paquete que pasa de puerta en puerta.", [], [], "Ein Paket im Haus",
    ["Am Montag war Tom den ganzen Tag bei der Arbeit. Abends lag ein Zettel vor seiner Tür: «Ihr Paket ist beim Nachbarn.» Aber bei welchem? Der Name war nicht zu lesen. Tom klingelte bei Frau Aydin. «Haben Sie ein Paket für mich angenommen?» Nein, aber sie hatte Tee gemacht.", "Im zweiten Stock wohnte ein Student. Er hatte kein Paket, aber er brauchte Hilfe mit einem Schrank. Im dritten Stock feierte eine Familie, und Tom bekam Kuchen. Um elf Uhr war er wieder zu Hause, ohne Paket. Es stand neben seiner Tür. Tom wohnt seit fünf Jahren im Haus. Jetzt kennt er endlich seine Nachbarn."],
    ["El lunes, Tom estuvo todo el día en el trabajo. A la noche había un papelito delante de su puerta: «Su paquete está en lo del vecino». Pero ¿en lo de cuál? El nombre no se podía leer. Tom tocó el timbre en lo de la señora Aydin. «¿Recibió un paquete para mí?». No, pero había hecho té.", "En el segundo piso vivía un estudiante. No tenía ningún paquete, pero necesitaba ayuda con un armario. En el tercer piso festejaba una familia, y a Tom le dieron torta. A las once estaba otra vez en casa, sin paquete. Estaba al lado de su puerta. Tom vive en el edificio desde hace cinco años. Ahora por fin conoce a sus vecinos."],
    [ch("¿Por qué no sabía dónde estaba el paquete?", ["El nombre no se podía leer", "No había papelito", "Se lo llevaron", "Era de otro"], "«Der Name war nicht zu lesen»"),
     ch("¿Qué pasó en el tercer piso?", ["Le dieron torta", "Ayudó con un armario", "Tomó té", "Nadie abrió"], "«Tom bekam Kuchen»"),
     ch("¿Dónde estaba el paquete?", ["Al lado de su puerta", "En lo del estudiante", "En el correo", "En lo de Frau Aydin"], "«Es stand neben seiner Tür»"),
     tf("Tom se mudó hace un mes.", false, "«seit fünf Jahren»"),
     tf("El estudiante necesitaba ayuda.", true, "«er brauchte Hilfe mit einem Schrank»"),
     tf("Antes, Tom conocía bien a todos.", false, "«Jetzt kennt er endlich seine Nachbarn»")]),
  "mietwagen-a2": reading("Das falsche Auto", "Leer sobre una confusión en un estacionamiento.", [], [], "Zwei weiße Autos",
    ["Eva und Jan wollten im Urlaub ein Auto mieten. Es war klein und weiß, und die Versicherung war im Preis inbegriffen. Am ersten Tag sind sie an einen Strand gefahren. Dort standen viele Autos. Am Abend sind sie eingestiegen und losgefahren.", "Nach zwanzig Minuten hat Jan gesagt: «Seit wann haben wir einen Kindersitz?» Eva hat angehalten. Auf dem Sitz lag auch ein kleiner Teddy. Sie waren im falschen Auto! Der Schlüssel hatte trotzdem funktioniert. Sie sind schnell zurückgefahren. Am Strand wartete eine Familie neben dem anderen weißen Auto. Das Kind hat nicht geweint. Es hat nur gefragt: «Wo war mein Teddy?»"],
    ["Eva y Jan querían alquilar un auto en las vacaciones. Era chico y blanco, y el seguro estaba incluido en el precio. El primer día fueron a una playa. Ahí había muchos autos. A la noche se subieron y arrancaron.", "Después de veinte minutos, Jan dijo: «¿Desde cuándo tenemos una sillita para chicos?». Eva paró. En el asiento había también un osito. ¡Estaban en el auto equivocado! La llave había funcionado igual. Volvieron rápido. En la playa esperaba una familia al lado del otro auto blanco. El nene no lloró. Solo preguntó: «¿Dónde estuvo mi osito?»."],
    [ch("¿Cómo era el auto?", ["Chico y blanco", "Grande y rojo", "Viejo y azul", "Negro"], "«Es war klein und weiß»"),
     ch("¿Qué notó Jan?", ["Que había una sillita", "Que faltaba nafta", "Que había un rayón", "Que no andaba la radio"], "«Seit wann haben wir einen Kindersitz?»"),
     ch("¿Qué preguntó el nene?", ["Dónde estuvo su osito", "Quiénes eran", "Cuándo comían", "Dónde estaba el mar"], "«Wo war mein Teddy?»"),
     tf("La llave no abría el otro auto.", false, "«Der Schlüssel hatte trotzdem funktioniert»"),
     tf("Volvieron a la playa.", true, "«Sie sind schnell zurückgefahren»"),
     tf("Se dieron cuenta enseguida.", false, "«Nach zwanzig Minuten»")]),
  "tanzen-a2": reading("Der schlechteste Tänzer", "Leer sobre alguien que aprende a bailar.", [], [], "Herr Neumann tanzt",
    ["Herr Neumann ist siebzig und möchte tanzen lernen. Seine Frau hat früher gern getanzt, aber er hat immer gesagt: «Ich kann das nicht.» Jetzt geht er jeden Dienstag heimlich in einen Kurs für Anfänger. Zu Hause sagt er, er geht schwimmen.", "Am Anfang war er der schlechteste Tänzer im Kurs. Er ist allen auf die Füße getreten. «Noch einmal von Anfang an!», hat die Lehrerin gerufen. Nach drei Monaten war es viel besser. An ihrem Geburtstag hat Herr Neumann Musik angemacht und seiner Frau die Hand gegeben. Sie hat gelacht: «Endlich! Ich wusste es schon lange. Dein Handtuch war immer trocken.»"],
    ["El señor Neumann tiene setenta años y quiere aprender a bailar. A su mujer antes le gustaba bailar, pero él siempre decía: «No sé hacerlo». Ahora va todos los martes en secreto a un curso para principiantes. En casa dice que va a nadar.", "Al principio era el peor bailarín del curso. Pisó a todos. «¡Otra vez desde el principio!», gritaba la profesora. Después de tres meses iba mucho mejor. En el cumpleaños de su mujer, el señor Neumann puso música y le dio la mano. Ella se rió: «¡Por fin! Lo sabía hace rato. Tu toalla estaba siempre seca»."],
    [ch("¿Qué dice en casa Herr Neumann?", ["Que va a nadar", "Que va a trabajar", "Que va al médico", "La verdad"], "«Zu Hause sagt er, er geht schwimmen»"),
     ch("¿Cuándo baila con su mujer?", ["En el cumpleaños de ella", "En una boda", "En Navidad", "En el curso"], "«An ihrem Geburtstag»"),
     ch("¿Cómo lo descubrió ella?", ["La toalla estaba seca", "Lo siguió", "Se lo dijo la profesora", "Vio los zapatos"], "«Dein Handtuch war immer trocken»"),
     tf("Desde el principio bailaba bien.", false, "«der schlechteste Tänzer im Kurs»"),
     tf("El curso es los martes.", true, "«jeden Dienstag»"),
     tf("La mujer se enojó.", false, "«Sie hat gelacht»")]),
  "spielplatz-a2": reading("Der blaue Eimer", "Leer sobre una pelea en la plaza.", [], [], "Zwei Kinder, ein Eimer",
    ["Mia und Max sitzen im Sandkasten. Beide wollen den blauen Eimer. «Der gehört mir!», ruft Mia. «Nein, mir!», ruft Max. Die Eltern kommen. «Ihr müsst euch abwechseln», sagt der Vater von Mia. «Max war zuerst da», sagt die Mutter von Max. «Nein, Mia!» Jetzt sprechen die Eltern sehr laut.", "Nach fünf Minuten sind die Eltern richtig böse. Da kommt ein kleiner Junge und nimmt den Eimer. «Der ist von mir», sagt er leise. Alle sind still. Mia und Max spielen schon lange auf der Rutsche. Der Vater von Mia wird rot. «Wollen wir uns morgen wieder hier treffen?», fragt er. «Gern», sagt die Mutter von Max. «Aber wir bringen zwei Eimer mit.»"],
    ["Mia y Max están en el arenero. Los dos quieren el balde azul. «¡Es mío!», grita Mia. «¡No, mío!», grita Max. Vienen los padres. «Se tienen que turnar», dice el padre de Mia. «Max llegó primero», dice la madre de Max. «¡No, Mia!». Ahora los padres hablan muy fuerte.", "Después de cinco minutos, los padres están enojados en serio. Entonces viene un nene chiquito y agarra el balde. «Es mío», dice bajito. Todos se callan. Mia y Max juegan hace rato en el tobogán. El padre de Mia se pone colorado. «¿Nos encontramos mañana de nuevo acá?», pregunta. «Con gusto», dice la madre de Max. «Pero traemos dos baldes»."],
    [ch("¿Qué quieren los dos chicos?", ["El balde azul", "La hamaca", "Un helado", "La pelota"], "«Beide wollen den blauen Eimer»"),
     ch("¿De quién es el balde?", ["De otro nene", "De Mia", "De Max", "De los padres"], "«Der ist von mir», dice el nene chiquito"),
     ch("¿Quiénes siguen peleando?", ["Los padres", "Los chicos", "Los vecinos", "Nadie"], "«sind die Eltern richtig böse»"),
     tf("Mia y Max ya juegan juntos en el tobogán.", true, "«spielen schon lange auf der Rutsche»"),
     tf("Los padres no quieren volver a verse.", false, "«Gern»"),
     tf("La próxima vez llevan dos baldes.", true, "«wir bringen zwei Eimer mit»")]),
};

const P: Record<string, Lesson> = {
  "paket-a2": practice("vecinos", "Repasar favores entre vecinos con situaciones nuevas.", [
    pcz("Wir waren das ___ Wochenende zu Hause.", "Estuvimos en casa todo el fin de semana.", ["ganze", "ganzen", "ganzer", "ganz"], "ganze", "«das Wochenende»: neutro, -e."),
    pcz("___ du mir bitte helfen?", "¿Me podrías ayudar, por favor?", ["Könntest", "Könnten", "Könnte", "Konntest"], "Könntest", "Con «du»: -est."),
    pcz("Mein Schlüssel ist bei ___ Nachbarin.", "Mi llave está en lo de la vecina.", ["der", "die", "den", "das"], "der", "«bei» + dativo femenino."),
    qz("Tu vecino te cuidó las plantas. ¿Qué le decís?", ["Das ist sehr nett von Ihnen!", "Klingeln Sie bitte nicht!", "Ich war bei der Arbeit.", "Wo ist mein Paket?"], "Das ist sehr nett von Ihnen!", "Agradecés."),
    { kind: "build", es: "Toque el timbre en mi casa, nomás", answer: "Klingeln Sie einfach bei mir", extra: ["mich", "klingelt", "mit"] },
    { kind: "write", es: "Preguntale a un vecino si te podría regar las plantas.", references: ["Könnten Sie meine Blumen gießen", "Könnten Sie bitte meine Blumen gießen"] },
    { kind: "dictation", de: "Haben Sie ein Paket für mich angenommen", es: "¿Recibió un paquete para mí?" },
    { kind: "speak", de: "Wir feiern heute Abend ein bisschen", es: "Esta noche festejamos un poco" },
  ], "Un poco de ruido", "Una vecina joven avisa de una fiesta", [
    ["f", "Lea", "Guten Tag, Herr Neumann. Wir feiern heute Abend ein bisschen.", "Buen día, señor Neumann. Esta noche festejamos un poco."],
    ["m", "Herr Neumann", "Wird es laut?", "¿Va a haber ruido?"],
    ["f", "Lea", "Ein bisschen. Klingeln Sie einfach bei mir, wenn es Sie stört.", "Un poco. Si le molesta, toque el timbre en mi casa, nomás."],
    ["m", "Herr Neumann", "Und wenn ich tanzen möchte?", "¿Y si tengo ganas de bailar?"],
    ["f", "Lea", "Dann auch!", "¡Entonces también!"],
  ], [
    ch("¿Para qué habla Lea con el vecino?", ["Para avisarle de una fiesta", "Para pedirle un paquete", "Para quejarse", "Para pedirle plata"], "«Wir feiern heute Abend ein bisschen»"),
    ch("¿Qué le interesa a Herr Neumann?", ["Bailar", "Dormir", "Comer torta", "Llamar a la policía"], "«Und wenn ich tanzen möchte?»"),
    tf("Lea lo deja venir.", true, "«Dann auch!»"),
  ]),
  "mietwagen-a2": practice("alquiler de autos", "Repasar el alquiler con situaciones nuevas.", [
    pcz("Das Zimmer hat ___ Balkon.", "La habitación tiene un balcón.", ["einen", "ein", "eine", "einem"], "einen", "«der Balkon», acusativo."),
    pcz("Ich muss das Buch bis Freitag ___.", "Tengo que devolver el libro para el viernes.", ["zurückgeben", "zurückgegeben", "zurückkommen", "ausgeben"], "zurückgeben", "Devolver una cosa."),
    pcz("Ist das Frühstück ___ Preis inbegriffen?", "¿El desayuno está incluido en el precio?", ["im", "am", "beim", "zum"], "im", "«im Preis inbegriffen»."),
    qz("Ves un rayón antes de salir. ¿Qué hacés?", ["Ich sage es sofort.", "Ich fahre schnell weg.", "Ich wasche das Auto.", "Ich sage nichts."], "Ich sage es sofort.", "Si no, después te lo cobran."),
    { kind: "build", es: "¿Dónde puedo devolver el auto?", answer: "Wo kann ich das Auto zurückgeben", extra: ["Wann", "den", "gebe"] },
    { kind: "write", es: "Decí que necesitás una sillita para chicos.", references: ["Ich brauche einen Kindersitz", "Ich brauche noch einen Kindersitz"] },
    { kind: "dictation", de: "Ich möchte ein Auto mieten", es: "Quisiera alquilar un auto" },
    { kind: "speak", de: "Das Auto hat hier einen Kratzer", es: "El auto tiene un rayón acá" },
  ], "La devolución", "Un cliente y una empleada", [
    ["m", "Max", "Guten Tag, ich möchte das Auto zurückgeben.", "Buen día, quiero devolver el auto."],
    ["f", "Frau Lenz", "Danke. Ist es vollgetankt?", "Gracias. ¿Tiene el tanque lleno?"],
    ["m", "Max", "Oh, das habe ich vergessen.", "Uy, me olvidé."],
    ["f", "Frau Lenz", "Die Tankstelle ist gleich um die Ecke. Bei uns kostet es das Doppelte.", "La estación de servicio está acá a la vuelta. Con nosotros cuesta el doble."],
    ["m", "Max", "Dann bin ich in fünf Minuten zurück!", "¡Entonces vuelvo en cinco minutos!"],
  ], [
    ch("¿Qué se olvidó Max?", ["Cargar nafta", "La llave", "El pasaporte", "La hora"], "«Ist es vollgetankt?» – «das habe ich vergessen»"),
    ch("¿Por qué va a la estación de servicio?", ["Es más barato", "Está más lejos", "Quiere comer", "Necesita aire"], "«Bei uns kostet es das Doppelte»"),
    tf("La estación queda lejos.", false, "«gleich um die Ecke»"),
  ]),
  "tanzen-a2": practice("clases de baile", "Repasar el baile con situaciones nuevas.", [
    pcz("Meine Kinder ___ schwimmen lernen.", "Mis hijos quieren aprender a nadar.", ["wollen", "will", "wollt", "gewollt"], "wollen", "Plural."),
    pcz("Mein Bruder ist größer ___ ich.", "Mi hermano es más alto que yo.", ["als", "wie", "von", "so"], "als", "Comparativo + «als»."),
    pcz("Der Hund ist ___ auf den Fuß getreten.", "El perro me pisó.", ["mir", "mich", "ich", "mein"], "mir", "Dativo: a mí."),
    qz("Un curso dice «für Anfänger». ¿Para quién es?", ["Para gente sin experiencia", "Para profesionales", "Solo para chicos", "Solo para parejas"], "Para gente sin experiencia", "«Anfänger» = principiante."),
    { kind: "build", es: "El curso es para principiantes", answer: "Der Kurs ist für Anfänger", extra: ["Das", "mit", "sind"] },
    { kind: "write", es: "Preguntá si hace falta tener pareja.", references: ["Braucht man einen Partner", "Brauche ich einen Partner"] },
    { kind: "dictation", de: "Ich bin dir auf den Fuß getreten", es: "Te pisé" },
    { kind: "speak", de: "Ich möchte tanzen lernen", es: "Quiero aprender a bailar" },
  ], "Practicar en la cocina", "Una pareja ensaya", [
    ["f", "Lea", "Noch einmal von Anfang an! Eins, zwei, drei …", "¡Otra vez desde el principio! Uno, dos, tres…"],
    ["m", "Tom", "Warte, wo ist links?", "Esperá, ¿dónde es la izquierda?"],
    ["f", "Lea", "Dort, wo der Kühlschrank steht!", "¡Ahí, donde está la heladera!"],
    ["m", "Tom", "Und wo ist links, wenn wir auf der Hochzeit sind?", "¿Y dónde es la izquierda cuando estemos en la boda?"],
  ], [
    ch("¿Dónde practican?", ["En la cocina", "En la escuela de baile", "En el parque", "En la boda"], "«wo der Kühlschrank steht»"),
    ch("¿Qué confunde a Tom?", ["La izquierda y la derecha", "La música", "Los números", "La hora"], "«wo ist links?»"),
    tf("Practican para una boda.", true, "«wenn wir auf der Hochzeit sind»"),
  ]),
  "spielplatz-a2": practice("plaza de juegos", "Repasar la plaza con situaciones nuevas.", [
    pcz("Kinder, wascht ___ bitte die Hände!", "¡Chicos, lávense las manos, por favor!", ["euch", "sich", "ihr", "dich"], "euch", "ihr → euch."),
    pcz("Meine Oma ___ gestern hingefallen.", "Mi abuela se cayó ayer.", ["ist", "hat", "wird", "sind"], "ist", "«hinfallen» con «sein»."),
    pcz("Zieh eine Jacke an, dir wird ___ kalt.", "Ponete una campera, si no, te va a dar frío.", ["sonst", "dann", "denn", "auch"], "sonst", "Si no: «sonst»."),
    qz("Dos chicos quieren la misma hamaca. ¿Qué decís?", ["Ihr müsst euch abwechseln.", "Wie alt seid ihr?", "Er ist hingefallen.", "Wir treffen uns morgen."], "Ihr müsst euch abwechseln.", "Uno primero, después el otro."),
    { kind: "build", es: "Mi hijo también quiere hamacarse", answer: "Mein Sohn möchte auch mal schaukeln", extra: ["Meine", "möchtest", "schaukelt"] },
    { kind: "write", es: "Decí que él se cayó y está llorando.", references: ["Er ist hingefallen und weint", "Er ist hingefallen und er weint"] },
    { kind: "dictation", de: "Pass auf, du fällst sonst runter", es: "¡Cuidado, que te vas a caer!" },
    { kind: "speak", de: "Wollen wir uns morgen wieder hier treffen", es: "¿Nos encontramos mañana de nuevo acá?" },
  ], "Una curita mágica", "Una abuela y un nene", [
    ["m", "Max", "Aua! Mein Knie!", "¡Ay! ¡Mi rodilla!"],
    ["f", "Oma", "Bist du hingefallen? Komm, ich habe ein Pflaster.", "¿Te caíste? Vení, tengo una curita."],
    ["m", "Max", "Das grüne mit dem Tiger, bitte.", "La verde con el tigre, por favor."],
    ["f", "Oma", "Und jetzt?", "¿Y ahora?"],
    ["m", "Max", "Jetzt kann ich wieder schaukeln. Schneller als vorher!", "Ahora puedo hamacarme otra vez. ¡Más rápido que antes!"],
  ], [
    ch("¿Qué le duele a Max?", ["La rodilla", "La mano", "La cabeza", "La panza"], "«Mein Knie!»"),
    ch("¿Qué curita elige?", ["La del tigre", "La roja", "La más grande", "Ninguna"], "«Das grüne mit dem Tiger»"),
    tf("Max quiere irse a casa.", false, "«Jetzt kann ich wieder schaukeln»"),
  ]),
};

const L: Record<string, Lesson> = {
  "paket-a2": listening("una charla entre vecinos", "Seguir una conversación larga en la puerta.", "En el edificio", "Una vecina nueva y un vecino", [
    ["f", "Eva", "Guten Abend! Ich bin Eva aus dem dritten Stock.", "¡Buenas noches! Soy Eva, del tercer piso."],
    ["m", "Herr Said", "Ah, die neue Nachbarin! Herzlich willkommen.", "¡Ah, la vecina nueva! Bienvenida."],
    ["f", "Eva", "Danke. Haben Sie vielleicht ein Paket für mich angenommen?", "Gracias. ¿Quizás recibió un paquete para mí?"],
    ["m", "Herr Said", "Ja, ein sehr schweres. Sind da Steine drin?", "Sí, uno muy pesado. ¿Tiene piedras adentro?"],
    ["f", "Eva", "Nein, Bücher. Ich war den ganzen Tag bei der Arbeit.", "No, libros. Estuve todo el día en el trabajo."],
    ["m", "Herr Said", "Kein Problem. Klingeln Sie einfach bei mir. Ich bin immer zu Hause.", "No hay problema. Toque el timbre en mi casa, nomás. Siempre estoy en casa."],
    ["f", "Eva", "Das ist sehr nett von Ihnen. Kann ich auch etwas für Sie tun?", "Es muy amable de su parte. ¿Yo también puedo hacer algo por usted?"],
    ["m", "Herr Said", "Ja, im August fahre ich weg. Könnten Sie meine Blumen gießen?", "Sí, en agosto me voy. ¿Me podría regar las plantas?"],
    ["f", "Eva", "Gern. Wie viele sind es?", "Con gusto. ¿Cuántas son?"],
    ["m", "Herr Said", "Zweiunddreißig.", "Treinta y dos."],
    ["f", "Eva", "Oh. Dann brauche ich vielleicht Hilfe.", "Uy. Entonces quizás necesite ayuda."],
    ["m", "Herr Said", "Meine Schwester kommt auch. Aber sie spricht nur mit den Rosen.", "También viene mi hermana. Pero ella solo les habla a las rosas."],
  ], [
    ch("¿En qué piso vive Eva?", ["En el tercero", "En el primero", "En el segundo", "En el cuarto"], "«aus dem dritten Stock»"),
    ch("¿Qué hay en el paquete?", ["Libros", "Piedras", "Plantas", "Ropa"], "«Nein, Bücher»"),
    ch("¿Cuándo se va Herr Said?", ["En agosto", "Mañana", "En abril", "El fin de semana"], "«im August fahre ich weg»"),
    ch("¿Cuántas plantas tiene?", ["32", "23", "12", "30"], "«Zweiunddreißig»"),
    tf("Eva es nueva en el edificio.", true, "«die neue Nachbarin»"),
    tf("Herr Said casi nunca está en casa.", false, "«Ich bin immer zu Hause»"),
  ]),
  "mietwagen-a2": listening("un alquiler en el aeropuerto", "Seguir una conversación larga al alquilar un auto.", "En el aeropuerto", "Una empleada y un cliente", [
    ["m", "Pablo", "Guten Tag! Ich möchte ein Auto mieten.", "¡Buen día! Quisiera alquilar un auto."],
    ["f", "Frau Beck", "Gern. Haben Sie Ihren Führerschein dabei?", "Con gusto. ¿Tiene la licencia de conducir?"],
    ["m", "Pablo", "Ja, hier. Wir sind vier Personen und haben viel Gepäck.", "Sí, acá está. Somos cuatro personas y tenemos mucho equipaje."],
    ["f", "Frau Beck", "Dann nehmen Sie lieber das große. Fünfzig Euro pro Tag.", "Entonces mejor lleve el grande. Cincuenta euros por día."],
    ["m", "Pablo", "Ist die Versicherung im Preis inbegriffen?", "¿El seguro está incluido en el precio?"],
    ["f", "Frau Beck", "Ja. Brauchen Sie noch etwas?", "Sí. ¿Necesita algo más?"],
    ["m", "Pablo", "Ich brauche einen Kindersitz. Meine Tochter ist drei.", "Necesito una sillita para chicos. Mi hija tiene tres años."],
    ["f", "Frau Beck", "Kein Problem, der ist kostenlos.", "No hay problema, es gratis."],
    ["m", "Pablo", "Muss ich das Auto vollgetankt zurückgeben?", "¿Tengo que devolver el auto con el tanque lleno?"],
    ["f", "Frau Beck", "Ja, bitte. Am Montag bis zwölf Uhr.", "Sí, por favor. El lunes hasta las doce."],
    ["m", "Pablo", "Moment, das Auto hat hier einen Kratzer.", "Un momento, el auto tiene un rayón acá."],
    ["f", "Frau Beck", "Gut, dass Sie es sagen. Ich mache ein Foto.", "Qué bueno que lo dice. Saco una foto."],
  ], [
    ch("¿Cuántas personas viajan?", ["Cuatro", "Tres", "Dos", "Cinco"], "«Wir sind vier Personen»"),
    ch("¿Cuánto cuesta por día?", ["50 euros", "15 euros", "40 euros", "500 euros"], "«Fünfzig Euro pro Tag»"),
    ch("¿Cuándo tiene que devolverlo?", ["El lunes hasta las doce", "El domingo a la noche", "El lunes a las dos", "Mañana"], "«Am Montag bis zwölf Uhr»"),
    ch("¿Qué hace la empleada con el rayón?", ["Saca una foto", "Lo arregla", "Lo cobra", "No le importa"], "«Ich mache ein Foto»"),
    tf("La sillita se paga aparte.", false, "«der ist kostenlos»"),
    tf("Pablo tiene la licencia encima.", true, "«Ja, hier»"),
  ]),
  "tanzen-a2": listening("información sobre un curso de baile", "Seguir una llamada larga a una escuela de baile.", "Por teléfono", "Un interesado y la profesora", [
    ["f", "Frau Aydin", "Tanzschule Aydin, guten Tag!", "Escuela de baile Aydin, ¡buen día!"],
    ["m", "Max", "Hallo! Ich möchte tanzen lernen. Haben Sie noch Plätze?", "¡Hola! Quiero aprender a bailar. ¿Le quedan lugares?"],
    ["f", "Frau Aydin", "Ja, im Kurs am Mittwoch. Der Kurs ist für Anfänger.", "Sí, en el curso de los miércoles. El curso es para principiantes."],
    ["m", "Max", "Perfekt. Braucht man einen Partner?", "Perfecto. ¿Hace falta tener pareja?"],
    ["f", "Frau Aydin", "Nein, wir wechseln immer. So lernt man schneller.", "No, siempre cambiamos. Así se aprende más rápido."],
    ["m", "Max", "Wie lange dauert der Kurs?", "¿Cuánto dura el curso?"],
    ["f", "Frau Aydin", "Acht Wochen, immer von sieben bis halb neun.", "Ocho semanas, siempre de siete a ocho y media."],
    ["m", "Max", "Und was kostet das?", "¿Y cuánto cuesta?"],
    ["f", "Frau Aydin", "Neunzig Euro. Für Studenten sechzig.", "Noventa euros. Para estudiantes, sesenta."],
    ["m", "Max", "Ich bin Student. Welche Schuhe brauche ich?", "Soy estudiante. ¿Qué zapatos necesito?"],
    ["f", "Frau Aydin", "Bequeme, aber keine Sportschuhe.", "Cómodos, pero no zapatillas."],
    ["m", "Max", "Gut. Ich sage schon jetzt Entschuldigung für alle Füße!", "Bien. ¡Ya desde ahora pido perdón por todos los pies!"],
  ], [
    ch("¿Qué día es el curso?", ["Los miércoles", "Los martes", "Los viernes", "Los sábados"], "«im Kurs am Mittwoch»"),
    ch("¿Cuánto dura el curso?", ["Ocho semanas", "Tres meses", "Una semana", "Seis semanas"], "«Acht Wochen»"),
    ch("¿Cuánto paga Max?", ["60 euros", "90 euros", "16 euros", "80 euros"], "«Für Studenten sechzig»"),
    ch("¿Qué zapatos conviene llevar?", ["Cómodos, no zapatillas", "Zapatillas", "Botas", "Ninguno"], "«Bequeme, aber keine Sportschuhe»"),
    tf("Hay que ir con pareja.", false, "«Nein, wir wechseln immer»"),
    tf("Max cree que va a pisar a otros.", true, "«Entschuldigung für alle Füße!»"),
  ]),
  "spielplatz-a2": listening("una tarde en la plaza", "Seguir una conversación larga entre dos padres.", "En la plaza", "Una madre y un padre", [
    ["f", "Lea", "Hallo! Wie alt ist Ihre Tochter?", "¡Hola! ¿Cuántos años tiene su hija?"],
    ["m", "Herr Roth", "Mia ist fünf. Und das ist Ihr Sohn dort oben?", "Mia tiene cinco. ¿Y ese de allá arriba es su hijo?"],
    ["f", "Lea", "Ja, das ist Max. Max, pass auf, du fällst sonst runter!", "Sí, es Max. ¡Max, cuidado, que te vas a caer!"],
    ["m", "Herr Roth", "Er ist sehr mutig.", "Es muy valiente."],
    ["f", "Lea", "Zu mutig! Letzte Woche ist er hingefallen. Wir waren drei Stunden im Krankenhaus.", "¡Demasiado! La semana pasada se cayó. Estuvimos tres horas en el hospital."],
    ["m", "Herr Roth", "Oje. Geht es ihm besser?", "Ay. ¿Está mejor?"],
    ["f", "Lea", "Ja, alles gut. Geht Mia schon in die Schule?", "Sí, todo bien. ¿Mia ya va a la escuela?"],
    ["m", "Herr Roth", "Nein, erst im September. Sie freut sich sehr.", "No, recién en septiembre. Tiene muchas ganas."],
    ["f", "Lea", "Max auch! In welche Schule kommt sie?", "¡Max también! ¿A qué escuela va?"],
    ["m", "Herr Roth", "In die Schule am Park.", "A la escuela junto al parque."],
    ["f", "Lea", "Max auch! Wollen wir uns morgen wieder hier treffen?", "¡Max también! ¿Nos encontramos mañana de nuevo acá?"],
    ["m", "Herr Roth", "Gern! Sehen Sie, die beiden sind schon Freunde.", "¡Con gusto! Mire, los dos ya son amigos."],
  ], [
    ch("¿Cuántos años tiene Mia?", ["Cinco", "Cuatro", "Seis", "Tres"], "«Mia ist fünf»"),
    ch("¿Qué pasó la semana pasada?", ["Max se cayó", "Mia se enfermó", "Llovió", "Cerró la plaza"], "«Letzte Woche ist er hingefallen»"),
    ch("¿Cuándo empieza Mia la escuela?", ["En septiembre", "Mañana", "En agosto", "Ya empezó"], "«erst im September»"),
    ch("¿Qué tienen en común los chicos?", ["Van a la misma escuela", "Son primos", "Tienen el mismo médico", "Viven en la misma casa"], "«In die Schule am Park» – «Max auch!»"),
    tf("Max es muy miedoso.", false, "«Er ist sehr mutig»"),
    tf("Quieren volver a encontrarse.", true, "«Gern!»"),
  ]),
};

const T: Record<string, Lesson> = {
  "paket-a2": thema("palabras de los paquetes", "📮", "Sumar palabras sobre envíos.", ["Estas palabras aparecen cuando recibís paquetes."], ["Paquetes."], [
    w("der Paketbote", "el repartidor de paquetes", "🚚", "Der Paketbote kommt meistens gegen Mittag.", "El repartidor de paquetes viene casi siempre cerca del mediodía."),
    w("der Aufkleber", "la etiqueta autoadhesiva", "🏷️", "Der Aufkleber klebt schief auf dem Paket.", "La etiqueta autoadhesiva está torcida en el paquete."),
    w("das Paketband", "la cinta de embalar", "📦", "Das Paketband liegt in der Schublade.", "La cinta de embalar está en el cajón."),
  ], [
    cz("Der ___ klebt schief auf dem Paket.", "La etiqueta autoadhesiva está torcida en el paquete.", ["Aufkleber", "Kühlschrank", "Balkon", "Nachbar"], "Aufkleber", "De «kleben», pegar."),
    cz("Das ___ liegt in der Schublade.", "La cinta de embalar está en el cajón.", ["Paketband", "Paket", "Handtuch", "Heft"], "Paketband", "Sirve para cerrar la caja."),
    { kind: "build", es: "El repartidor de paquetes viene casi siempre cerca del mediodía", answer: "Der Paketbote kommt meistens gegen Mittag", extra: ["Die", "nie", "kommen"] },
    { kind: "write", es: "Decí que la etiqueta autoadhesiva está torcida en el paquete.", references: ["Der Aufkleber klebt schief auf dem Paket", "Auf dem Paket klebt der Aufkleber schief"] },
    { kind: "dictation", de: "Das Paketband liegt in der Schublade", es: "La cinta de embalar está en el cajón" },
  ], "¿De quién será?", "Una pareja y un paquete", [
    ["f", "Lea", "Ein Paket! Wer ist der Absender?", "¡Un paquete! ¿Quién es el remitente?"],
    ["m", "Tom", "Der Absender steht oben links: Tante Anna.", "El remitente está arriba a la izquierda: la tía Anna."],
    ["f", "Lea", "Oh nein. Schon wieder Socken?", "Ay, no. ¿Otra vez medias?"],
    ["m", "Tom", "Nein, dieses Jahr sind es Handschuhe!", "No, ¡este año son guantes!"],
  ], [
    ch("¿Quién mandó el paquete?", ["La tía Anna", "El vecino", "Una tienda", "La abuela"], "«Tante Anna»"),
    ch("¿Qué hay adentro?", ["Guantes", "Medias", "Libros", "Chocolate"], "«dieses Jahr sind es Handschuhe!»"),
    tf("Otros años la tía mandó medias.", true, "«Schon wieder Socken?»"),
  ]),
  "mietwagen-a2": thema("palabras del auto alquilado", "🧭", "Sumar palabras sobre el auto.", ["Estas palabras aparecen cuando alquilás un auto."], ["Auto alquilado."], [
    w("der Mietwagen", "el auto de alquiler", "🚙", "Der Mietwagen steht auf Platz vierzehn.", "El auto de alquiler está en el lugar catorce."),
    w("das Navi", "el GPS", "🧭", "Das Navi spricht leider nur Italienisch.", "El GPS lamentablemente habla solo italiano."),
    w("der Scheibenwischer", "el limpiaparabrisas", "🌧️", "Der Scheibenwischer macht komische Geräusche.", "El limpiaparabrisas hace ruidos raros."),
  ], [
    cz("Das ___ spricht leider nur Italienisch.", "El GPS lamentablemente habla solo italiano.", ["Navi", "Kind", "Buch", "Radio"], "Navi", "Te dice por dónde ir."),
    cz("Der ___ macht komische Geräusche.", "El limpiaparabrisas hace ruidos raros.", ["Scheibenwischer", "Kindersitz", "Schlüssel", "Spiegel"], "Scheibenwischer", "Se usa cuando llueve."),
    { kind: "build", es: "El auto de alquiler está en el lugar catorce", answer: "Der Mietwagen steht auf Platz vierzehn", extra: ["vierzig", "Das", "stehen"] },
    { kind: "write", es: "Decí que el limpiaparabrisas hace ruidos raros.", references: ["Der Scheibenwischer macht komische Geräusche", "Der Scheibenwischer macht ein komisches Geräusch"] },
    { kind: "dictation", de: "Das Navi spricht leider nur Italienisch", es: "El GPS lamentablemente habla solo italiano" },
  ], "Perdidos", "Una pareja en el auto", [
    ["m", "Jan", "Was hat das Navi gesagt?", "¿Qué dijo el GPS?"],
    ["f", "Eva", "Keine Ahnung. Das Navi spricht leider nur Italienisch.", "Ni idea. El GPS lamentablemente habla solo italiano."],
    ["m", "Jan", "Dann fragen wir den Mann dort.", "Entonces le preguntamos a ese hombre."],
    ["f", "Eva", "Jan, wir sind in Italien.", "Jan, estamos en Italia."],
  ], [
    ch("¿Cuál es el problema del GPS?", ["Habla italiano", "No anda", "Se perdió", "No tiene mapa"], "«spricht leider nur Italienisch»"),
    ch("¿Dónde están?", ["En Italia", "En Alemania", "En Austria", "En España"], "«wir sind in Italien»"),
    tf("Preguntarle al hombre resuelve el problema del idioma.", false, "Él también va a hablar italiano."),
  ]),
  "tanzen-a2": thema("palabras del baile", "🎵", "Sumar palabras sobre baile.", ["Estas palabras aparecen en una escuela de baile."], ["Baile."], [
    w("der Tanzschuh", "el zapato de baile", "👠", "Der linke Tanzschuh ist zu eng.", "El zapato de baile izquierdo me queda apretado."),
    w("der Takt", "el compás", "🥁", "Der Takt ist bei diesem Lied einfach.", "El compás de esta canción es fácil."),
    w("die Tanzfläche", "la pista de baile", "🪩", "Die Tanzfläche ist noch ganz leer.", "La pista de baile está todavía totalmente vacía."),
  ], [
    cz("Die ___ ist noch ganz leer.", "La pista de baile está todavía totalmente vacía.", ["Tanzfläche", "Flasche", "Straße", "Tasche"], "Tanzfläche", "Ahí se baila."),
    cz("Der ___ ist bei diesem Lied einfach.", "El compás de esta canción es fácil.", ["Takt", "Text", "Titel", "Tag"], "Takt", "Uno, dos, tres…"),
    { kind: "build", es: "El zapato de baile izquierdo me queda apretado", answer: "Der linke Tanzschuh ist zu eng", extra: ["rechte", "Die", "sind"] },
    { kind: "write", es: "Decí que la pista de baile está todavía totalmente vacía.", references: ["Die Tanzfläche ist noch ganz leer", "Die Tanzfläche ist noch leer"] },
    { kind: "dictation", de: "Der Takt ist bei diesem Lied einfach", es: "El compás de esta canción es fácil" },
  ], "¿Quién empieza?", "Dos invitados en una fiesta", [
    ["f", "Eva", "Die Tanzfläche ist noch ganz leer.", "La pista de baile está todavía totalmente vacía."],
    ["m", "Max", "Niemand möchte der Erste sein.", "Nadie quiere ser el primero."],
    ["f", "Eva", "Komm! Der Takt ist bei diesem Lied einfach.", "¡Vení! El compás de esta canción es fácil."],
    ["m", "Max", "Gut, aber pass auf deine Füße auf!", "Bueno, ¡pero cuidá tus pies!"],
  ], [
    ch("¿Por qué está vacía la pista?", ["Nadie quiere ser el primero", "No hay música", "Es muy tarde", "Está sucia"], "«Niemand möchte der Erste sein»"),
    ch("¿Qué le advierte Max?", ["Que cuide sus pies", "Que no sabe la letra", "Que está cansado", "Que se va pronto"], "«pass auf deine Füße auf!»"),
    tf("Max acepta bailar.", true, "«Gut, aber …»"),
  ]),
  "spielplatz-a2": thema("palabras de la plaza", "🪣", "Sumar palabras sobre juegos y chicos.", ["Estas palabras aparecen en una plaza de juegos."], ["Plaza."], [
    w("die Schaukel", "la hamaca", "🛝", "Die Schaukel ist gerade frei.", "La hamaca está libre ahora."),
    w("der Sandkasten", "el arenero", "🏖️", "Der Sandkasten liegt im Schatten.", "El arenero está a la sombra."),
    w("der Kinderwagen", "el cochecito", "👶", "Der Kinderwagen passt nicht durch die Tür.", "El cochecito no pasa por la puerta."),
  ], [
    cz("Der ___ passt nicht durch die Tür.", "El cochecito no pasa por la puerta.", ["Kinderwagen", "Sandkasten", "Apfel", "Brief"], "Kinderwagen", "Ahí va el bebé."),
    cz("Die ___ ist gerade frei.", "La hamaca está libre ahora.", ["Schaukel", "Schule", "Suppe", "Straße"], "Schaukel", "Va y viene."),
    { kind: "build", es: "El arenero está a la sombra", answer: "Der Sandkasten liegt im Schatten", extra: ["Die", "Sonne", "am"] },
    { kind: "write", es: "Decí que la hamaca está libre ahora.", references: ["Die Schaukel ist gerade frei", "Die Schaukel ist jetzt frei"] },
    { kind: "dictation", de: "Der Kinderwagen passt nicht durch die Tür", es: "El cochecito no pasa por la puerta" },
  ], "¿Para quién es la hamaca?", "Una nena y su abuelo", [
    ["f", "Mia", "Opa, die Schaukel ist gerade frei!", "¡Abuelo, la hamaca está libre ahora!"],
    ["m", "Opa", "Dann lauf schnell, bevor jemand kommt.", "Entonces corré rápido antes de que venga alguien."],
    ["f", "Mia", "Nein, die ist für dich!", "¡No, es para vos!"],
    ["m", "Opa", "Für mich? Na gut. Aber nicht zu hoch!", "¿Para mí? Bueno. ¡Pero no demasiado alto!"],
  ], [
    ch("¿Para quién quiere la hamaca Mia?", ["Para su abuelo", "Para ella", "Para un amigo", "Para el perro"], "«die ist für dich!»"),
    ch("¿Qué pide el abuelo?", ["No ir muy alto", "Ir más rápido", "Irse a casa", "Un helado"], "«Aber nicht zu hoch!»"),
    tf("El abuelo se niega.", false, "«Na gut»"),
  ]),
};

const F = {
  "paket-a2": { prompt: "Escribí una nota para tu vecino: tiene tu paquete. Explicá por qué no estabas, cuándo podés pasar, agradecé y ofrecé algo a cambio.", focus: ["Haben Sie ein Paket für mich angenommen?", "Ich war den ganzen Tag …", "Sie haben mir sehr geholfen / Könnte ich …?"], minSentences: 4 },
  "mietwagen-a2": { prompt: "Escribí un mail para alquilar un auto: para cuándo, cuántas personas, qué necesitás y dos preguntas sobre las condiciones.", focus: ["Ich möchte ein Auto mieten", "Wir sind … Personen und brauchen …", "Ist … im Preis inbegriffen? / Wo kann ich …?"], minSentences: 4 },
  "tanzen-a2": { prompt: "Contale a un amigo sobre tu primera clase de baile (real o inventada): cuándo fue, con quién bailaste, qué salió mal y si vas a volver.", focus: ["Ich möchte … lernen", "Ich bin … auf den Fuß getreten", "Ich tanze schon besser als …"], minSentences: 4 },
  "spielplatz-a2": { prompt: "Escribí sobre una tarde en la plaza: quién estaba, a qué jugaron, qué pasó y cuándo vuelven.", focus: ["Die Kinder haben … gespielt", "… ist hingefallen / … müssen sich abwechseln", "Morgen treffen wir uns wieder …"], minSentences: 4 },
};

export const PACK_LEBEN_50: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
