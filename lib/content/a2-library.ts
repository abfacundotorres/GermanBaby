// Ocho lecturas más de A2 para la biblioteca (temas nuevos). Se suman al final de library.ts.

import type { ListenQuestion } from "../curriculum.ts";
import type { LibraryText } from "./library.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const LIBRARY_A2B: LibraryText[] = [
  {
    id: "a2-flohmarkt", level: "A2", emoji: "🧺", topic: "El mercado de pulgas",
    reading: {
      title: "Auf dem Flohmarkt",
      text: [
        "Jeden ersten Sonntag im Monat gibt es auf dem Marktplatz einen Flohmarkt. Lena geht gern dorthin, weil sie dort alte Bücher und schöne Lampen findet. Die Dinge sind oft billiger als im Geschäft, und man kann den Preis besprechen.",
        "Heute sucht sie einen kleinen Tisch für ihren Balkon. Ein Mann verkauft einen runden Tisch aus Holz. Er kostet zwanzig Euro, aber Lena fragt: «Geht es auch für fünfzehn?» Der Mann lächelt und sagt ja.",
        "Danach kauft sie noch zwei Tassen und ein Buch. Sie hat jetzt zu viele Taschen, deshalb ruft sie ihren Bruder an. Er kommt mit dem Auto und hilft ihr, den Tisch nach Hause zu bringen. Zum Dank lädt sie ihn zum Kaffee ein.",
      ],
      translation: [
        "Todos los primeros domingos del mes hay una feria de pulgas en la plaza del mercado. A Lena le gusta ir porque ahí encuentra libros viejos y lindas lámparas. Las cosas suelen ser más baratas que en la tienda y se puede hablar del precio.",
        "Hoy busca una mesita para su balcón. Un hombre vende una mesa redonda de madera. Cuesta veinte euros, pero Lena pregunta: «¿Puede ser por quince?». El hombre sonríe y dice que sí.",
        "Después compra también dos tazas y un libro. Ahora tiene demasiadas bolsas, por eso llama a su hermano. Él viene en auto y la ayuda a llevar la mesa a casa. Como agradecimiento, ella lo invita a tomar un café.",
      ],
      questions: [
        c("¿Cuándo hay feria de pulgas?", ["El primer domingo del mes", "Todos los sábados", "El último domingo", "Una vez al año"], "«Jeden ersten Sonntag im Monat»."),
        c("¿Qué busca Lena hoy?", ["Una mesita para el balcón", "Una lámpara", "Un libro", "Una silla"], "«einen kleinen Tisch für ihren Balkon»."),
        fi("¿Cuántos euros paga por la mesa al final?", ["15", "fünfzehn"], "«Geht es auch für fünfzehn?» ... ja."),
        c("¿Por qué llama a su hermano?", ["Tiene demasiadas bolsas", "Quiere invitarlo a la feria", "Perdió su billetera", "Está cansada"], "«zu viele Taschen»."),
        tf("Lena le agradece invitándolo a un café.", true, "«Zum Dank lädt sie ihn zum Kaffee ein»."),
      ],
    },
  },
  {
    id: "a2-fahrrad-lernen", level: "A2", emoji: "🚲", topic: "Aprender a andar en bici",
    reading: {
      title: "Mit dreißig auf dem Fahrrad",
      text: [
        "Paula ist dreißig Jahre alt und kann nicht Fahrrad fahren. Als Kind hatte sie keins, und später hatte sie keine Zeit. Jetzt wohnt sie in einer Stadt mit vielen Radwegen, und alle ihre Kollegen fahren mit dem Rad zur Arbeit.",
        "Deshalb hat sie einen Kurs für Erwachsene gemacht. Am Anfang hatte sie große Angst und ist zweimal hingefallen. Zum Glück hat sie sich nichts gebrochen. Die Lehrerin war sehr geduldig und hat ihr jede Woche neue Tipps gegeben.",
        "Nach vier Wochen konnte Paula endlich alleine fahren. Sie war so stolz, dass sie ihrer Mutter ein Foto geschickt hat. Nächsten Monat möchte sie mit einer Freundin einen kleinen Ausflug machen.",
      ],
      translation: [
        "Paula tiene treinta años y no sabe andar en bicicleta. De chica no tenía una, y más tarde no tuvo tiempo. Ahora vive en una ciudad con muchas ciclovías y todos sus colegas van en bici al trabajo.",
        "Por eso hizo un curso para adultos. Al principio tenía mucho miedo y se cayó dos veces. Por suerte no se quebró nada. La maestra fue muy paciente y le dio nuevos consejos cada semana.",
        "Después de cuatro semanas Paula por fin pudo andar sola. Estaba tan orgullosa que le mandó una foto a su mamá. El mes que viene quiere hacer una pequeña excursión con una amiga.",
      ],
      questions: [
        c("¿Por qué Paula no sabía andar en bici?", ["De chica no tenía y después no tuvo tiempo", "Tenía miedo de los autos", "Estaba enferma", "Nunca le interesó"], "«keins ... keine Zeit»."),
        c("¿Qué hizo Paula para aprender?", ["Un curso para adultos", "Le pidió a su hermano", "Practicó sola", "Miró videos"], "«Kurs für Erwachsene»."),
        fi("¿Cuántas veces se cayó al principio?", ["2", "zwei", "zweimal"], "«zweimal hingefallen»."),
        fi("¿Cuántas semanas tardó en poder andar sola?", ["4", "vier"], "«Nach vier Wochen»."),
        tf("Paula se quebró un brazo.", false, "«Zum Glück hat sie sich nichts gebrochen»."),
      ],
    },
  },
  {
    id: "a2-erster-schnee", level: "A2", emoji: "❄️", topic: "El primer día de nieve",
    reading: {
      title: "Der erste Schnee",
      text: [
        "Heute Morgen hat Lena aus dem Fenster geschaut und war überrascht: Alles war weiß! Es hat in der Nacht geschneit, und die Straße ist ganz glatt. Im Radio sagt der Sprecher, dass es heute viel Stau gibt, weil die Autos langsam fahren müssen.",
        "Lena zieht warme Kleidung an: Stiefel, Handschuhe, eine Mütze und einen Schal. Sie nimmt nicht das Fahrrad, sondern den Bus. An der Haltestelle trifft sie ihre Nachbarin. Beide warten zehn Minuten, weil der Bus Verspätung hat.",
        "Am Nachmittag sind die Kinder im Park und bauen einen Schneemann. Lena macht ein Foto und schickt es ihrer Mutter. Dann trinkt sie zu Hause einen heißen Tee. Sie mag den Winter, denn er ist kalt, aber auch sehr schön.",
      ],
      translation: [
        "Esta mañana Lena miró por la ventana y se sorprendió: ¡todo estaba blanco! Nevó durante la noche y la calle está totalmente resbaladiza. En la radio el locutor dice que hoy hay mucho embotellamiento porque los autos tienen que ir despacio.",
        "Lena se pone ropa abrigada: botas, guantes, un gorro y una bufanda. No toma la bici sino el colectivo. En la parada se encuentra con su vecina. Las dos esperan diez minutos porque el colectivo viene con retraso.",
        "A la tarde los chicos están en el parque y hacen un muñeco de nieve. Lena saca una foto y se la manda a su mamá. Después, en casa, toma un té caliente. Le gusta el invierno, porque es frío pero también muy lindo.",
      ],
      questions: [
        c("¿Qué vio Lena por la ventana?", ["Todo blanco por la nieve", "Lluvia", "Sol", "Niebla"], "«Alles war weiß»."),
        c("¿Por qué hay embotellamiento?", ["Los autos tienen que ir despacio", "Hay una obra", "Hubo un accidente", "Hay una huelga"], "«langsam fahren müssen»."),
        c("¿Cómo va Lena al trabajo?", ["En colectivo", "En bicicleta", "En auto", "A pie"], "«nicht das Fahrrad, sondern den Bus»."),
        fi("¿Cuántos minutos esperan en la parada?", ["10", "zehn"], "«zehn Minuten»."),
        tf("Los chicos hacen un muñeco de nieve.", true, "«bauen einen Schneemann»."),
      ],
    },
  },
  {
    id: "a2-balkongarten", level: "A2", emoji: "🌱", topic: "Un huerto en el balcón",
    reading: {
      title: "Tomaten vom Balkon",
      text: [
        "Tom wohnt im vierten Stock und hat keinen Garten. Trotzdem hat er auf seinem Balkon ein kleines Gemüsebeet. Dort wachsen Tomaten, Karotten und ein paar Kräuter. Er hat im Frühling alles selbst gepflanzt.",
        "Jeden Morgen gießt er die Pflanzen, bevor er zur Arbeit geht. Im Sommer braucht er dafür mehr Wasser, weil es heiß ist. Wenn es regnet, hat er weniger Arbeit. Seine Nachbarin gibt ihm manchmal Tipps, denn sie hat viel Erfahrung.",
        "Im August kann er endlich die ersten Tomaten ernten. Sie schmecken viel besser als die aus dem Supermarkt. Er macht daraus einen Salat und lädt die Nachbarin zum Essen ein. Nächstes Jahr möchte er noch mehr Gemüse pflanzen.",
      ],
      translation: [
        "Tom vive en el cuarto piso y no tiene jardín. Aun así tiene en su balcón una pequeña huerta. Ahí crecen tomates, zanahorias y unas hierbas. Plantó todo él mismo en primavera.",
        "Todas las mañanas riega las plantas antes de ir al trabajo. En verano necesita más agua para eso, porque hace calor. Cuando llueve, tiene menos trabajo. Su vecina le da a veces consejos, porque tiene mucha experiencia.",
        "En agosto por fin puede cosechar los primeros tomates. Saben mucho mejor que los del supermercado. Con ellos hace una ensalada e invita a la vecina a comer. El año que viene quiere plantar aún más verduras.",
      ],
      questions: [
        c("¿Dónde vive Tom?", ["En el cuarto piso", "En una casa con jardín", "En la planta baja", "En el campo"], "«im vierten Stock»."),
        c("¿Qué crece en su balcón?", ["Tomates, zanahorias y hierbas", "Flores", "Papas", "Frutillas"], "«Tomaten, Karotten und ein paar Kräuter»."),
        c("¿Cuándo riega las plantas?", ["Todas las mañanas", "Los domingos", "De noche", "Solo cuando llueve"], "«Jeden Morgen»."),
        tf("La vecina le da consejos.", true, "«gibt ihm manchmal Tipps»."),
        c("¿Qué hace con los primeros tomates?", ["Una ensalada para él y su vecina", "Los vende", "Una salsa", "Los regala a su madre"], "«macht daraus einen Salat»."),
      ],
    },
  },
  {
    id: "a2-hund-nachbar", level: "A2", emoji: "🐕", topic: "Pasear al perro del vecino",
    reading: {
      title: "Ein Hund für die Woche",
      text: [
        "Herr Berger ist siebzig Jahre alt und hat einen Hund. Er heißt Max und ist sehr groß. Diese Woche ist Herr Berger krank und kann nicht mit ihm spazieren gehen. Deshalb fragt er seine junge Nachbarin Mia.",
        "Mia hat Zeit und mag Hunde, also sagt sie sofort ja. Zweimal am Tag geht sie mit Max in den Park. Morgens läuft er gern schnell, und abends will er nur langsam gehen. Manchmal trifft sie andere Hundebesitzer und unterhält sich mit ihnen.",
        "Nach einer Woche ist Herr Berger wieder gesund. Er bedankt sich bei Mia mit einem Kuchen. Max ist traurig, weil er Mia jetzt jeden Tag vermisst. Deshalb hat Mia versprochen, ihn jeden Samstag zu besuchen.",
      ],
      translation: [
        "El señor Berger tiene setenta años y tiene un perro. Se llama Max y es muy grande. Esta semana el señor Berger está enfermo y no puede salir a pasear con él. Por eso le pregunta a su joven vecina Mia.",
        "Mia tiene tiempo y le gustan los perros, así que dice que sí enseguida. Dos veces al día va con Max al parque. Por la mañana le gusta correr rápido y por la tarde solo quiere caminar despacio. A veces se cruza con otros dueños de perros y charla con ellos.",
        "Después de una semana el señor Berger se recupera. Le agradece a Mia con una torta. Max está triste porque ahora extraña a Mia todos los días. Por eso Mia prometió visitarlo todos los sábados.",
      ],
      questions: [
        c("¿Por qué el señor Berger no puede pasear al perro?", ["Está enfermo", "Está de viaje", "Trabaja mucho", "Se mudó"], "«Herr Berger ist krank»."),
        fi("¿Cuántas veces por día pasea Mia al perro?", ["2", "zwei", "zweimal"], "«Zweimal am Tag»."),
        c("¿Cómo camina Max por la tarde?", ["Despacio", "Rápido", "Corre", "No camina"], "«abends will er nur langsam gehen»."),
        c("¿Cómo le agradece el señor Berger a Mia?", ["Con una torta", "Con dinero", "Con flores", "Con un libro"], "«mit einem Kuchen»."),
        tf("Mia le prometió visitar a Max todos los sábados.", true, "«jeden Samstag zu besuchen»."),
      ],
    },
  },
  {
    id: "a2-zahnarzt", level: "A2", emoji: "🦷", topic: "La cita con el dentista",
    reading: {
      title: "Beim Zahnarzt",
      text: [
        "Max hat seit zwei Tagen Zahnschmerzen. Er hat Angst vor dem Zahnarzt, aber die Schmerzen werden schlimmer. Deshalb ruft er in der Praxis an. Die Frau am Telefon sagt, dass heute noch ein Termin um halb vier frei ist.",
        "In der Praxis muss Max zuerst ein Formular ausfüllen. Dann wartet er zwanzig Minuten im Wartezimmer. Der Zahnarzt ist sehr nett und erklärt alles genau. Er sagt, dass der Zahn ein Loch hat und gefüllt werden muss.",
        "Das dauert nur eine halbe Stunde. Max spürt fast nichts, weil er eine Spritze bekommt. Danach darf er zwei Stunden nichts essen. Zum Abschied sagt der Arzt: «Putzen Sie jeden Abend die Zähne, dann kommen Sie nicht so schnell wieder.»",
      ],
      translation: [
        "Max tiene desde hace dos días dolor de muelas. Le tiene miedo al dentista, pero los dolores empeoran. Por eso llama al consultorio. La mujer del teléfono dice que hoy todavía hay un turno libre a las tres y media.",
        "En el consultorio Max primero tiene que completar un formulario. Después espera veinte minutos en la sala de espera. El dentista es muy amable y explica todo con detalle. Dice que la muela tiene un agujero y hay que arreglarla.",
        "Eso dura solo media hora. Max casi no siente nada porque le ponen una inyección. Después no puede comer nada durante dos horas. Al despedirse el médico dice: «Lávese los dientes todas las noches y así no volverá tan pronto».",
      ],
      questions: [
        c("¿Desde cuándo le duele la muela a Max?", ["Desde hace dos días", "Desde ayer", "Desde hace una semana", "Desde hoy"], "«seit zwei Tagen»."),
        c("¿A qué hora es el turno?", ["A las tres y media", "A las cuatro", "A las dos", "A las tres"], "«halb vier»."),
        fi("¿Cuántos minutos espera en la sala de espera?", ["20", "zwanzig"], "«zwanzig Minuten»."),
        c("¿Qué tiene la muela?", ["Un agujero", "Una grieta", "Una infección", "Nada"], "«ein Loch»."),
        tf("Después del tratamiento puede comer enseguida.", false, "«zwei Stunden nichts essen»."),
      ],
    },
  },
  {
    id: "a2-videoanruf", level: "A2", emoji: "📱", topic: "Una videollamada con la abuela",
    reading: {
      title: "Oma am Bildschirm",
      text: [
        "Jeden Sonntag telefoniert Nora mit ihrer Oma. Früher haben sie nur gesprochen, aber seit einem Jahr benutzen sie ein Video. Die Oma wohnt weit weg, in einem kleinen Dorf im Süden. Nora wohnt seit drei Jahren in der Stadt.",
        "Am Anfang war es nicht leicht, denn Oma hatte noch nie einen Computer. Nora hat ihr geholfen und alles langsam erklärt. Jetzt kann Oma die Kamera selbst einschalten und sogar Fotos schicken. Sie ist sehr stolz darauf.",
        "Beim Gespräch zeigt Nora ihre neue Wohnung und die Pflanzen auf dem Balkon. Oma erzählt vom Garten und vom Wetter. Danach sagen sie sich: «Bis nächsten Sonntag!» Beide freuen sich schon auf das nächste Mal.",
      ],
      translation: [
        "Todos los domingos Nora habla por teléfono con su abuela. Antes solo hablaban, pero desde hace un año usan video. La abuela vive lejos, en un pueblito del sur. Nora vive en la ciudad desde hace tres años.",
        "Al principio no fue fácil, porque la abuela nunca había tenido una computadora. Nora la ayudó y le explicó todo despacio. Ahora la abuela puede encender sola la cámara e incluso mandar fotos. Está muy orgullosa.",
        "En la charla Nora muestra su departamento nuevo y las plantas del balcón. La abuela cuenta del jardín y del clima. Después se dicen: «¡Hasta el domingo que viene!». Las dos ya esperan la próxima vez.",
      ],
      questions: [
        c("¿Cuándo hablan Nora y su abuela?", ["Todos los domingos", "Todos los días", "Los lunes", "Una vez al mes"], "«Jeden Sonntag»."),
        c("¿Desde cuándo usan video?", ["Desde hace un año", "Desde hace tres años", "Desde ayer", "Desde hace un mes"], "«seit einem Jahr»."),
        c("¿Dónde vive la abuela?", ["En un pueblito del sur", "En la ciudad", "En el norte", "En el extranjero"], "«kleinen Dorf im Süden»."),
        tf("La abuela ya sabía usar la computadora.", false, "«noch nie einen Computer»."),
        c("¿Qué le muestra Nora a su abuela?", ["Su departamento y las plantas", "Su trabajo", "Su auto", "Sus amigos"], "«neue Wohnung und die Pflanzen»."),
      ],
    },
  },
  {
    id: "a2-parkkonzert", level: "A2", emoji: "🎶", topic: "Un concierto en el parque",
    reading: {
      title: "Musik unter freiem Himmel",
      text: [
        "Im Sommer gibt es im Stadtpark jeden Freitag ein kostenloses Konzert. Es beginnt um sieben Uhr abends und dauert zwei Stunden. Die Musiker kommen aus der Stadt oder aus der Umgebung. Man muss nicht bezahlen, aber man darf etwas in den Hut legen.",
        "Viele Familien bringen Decken und etwas zu essen mit. Man sitzt auf der Wiese, isst und hört Musik. Die Kinder spielen in der Nähe, und manche tanzen. Wenn es regnet, wird das Konzert in die Halle neben dem Park verlegt.",
        "Am letzten Freitag hat eine Gruppe Lieder aus den Siebzigerjahren gespielt. Das Publikum war begeistert und hat laut mitgesungen. Zum Schluss gab es viel Applaus. Alle gingen glücklich nach Hause und wollten am nächsten Freitag wiederkommen.",
      ],
      translation: [
        "En verano hay en el parque de la ciudad todos los viernes un concierto gratuito. Empieza a las siete de la tarde y dura dos horas. Los músicos son de la ciudad o de los alrededores. No hace falta pagar, pero se puede dejar algo en el sombrero.",
        "Muchas familias traen mantas y algo para comer. Uno se sienta en el pasto, come y escucha música. Los chicos juegan cerca y algunos bailan. Si llueve, el concierto se traslada al salón junto al parque.",
        "El viernes pasado un grupo tocó canciones de los años setenta. El público estaba entusiasmado y cantó fuerte. Al final hubo mucho aplauso. Todos volvieron contentos a casa y querían regresar el viernes siguiente.",
      ],
      questions: [
        c("¿Cuándo hay concierto en el parque?", ["Todos los viernes del verano", "Todos los sábados", "Una vez al mes", "Todos los días"], "«jeden Freitag»."),
        c("¿A qué hora empieza?", ["A las siete de la tarde", "A las ocho", "A las cinco", "A las seis"], "«um sieben Uhr abends»."),
        fi("¿Cuántas horas dura el concierto?", ["2", "zwei"], "«zwei Stunden»."),
        tf("Hay que pagar entrada.", false, "«kostenloses Konzert»."),
        c("¿Qué pasa si llueve?", ["Se traslada al salón junto al parque", "Se cancela", "Se hace otro día", "Se hace igual en el parque"], "«in die Halle neben dem Park verlegt»."),
      ],
    },
  },
];
