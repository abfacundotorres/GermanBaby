// Seis escuchas libres más de A2 (3 monólogos y 3 conversaciones de tres voces). Se suman al final de listening.ts.

import type { ListenQuestion, DialogueLine, Speaker } from "../curriculum.ts";
import type { ListenPiece } from "./listening.ts";

const L = (who: Speaker, name: string, de: string, es: string): DialogueLine => ({ who, name, de, es });
const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const LISTENING_A2B: ListenPiece[] = [
  {
    id: "a2-woche-bericht", level: "A2", kind: "monolog", emoji: "📅", topic: "Una semana ocupada",
    dialogue: {
      title: "Meine Woche", setting: "Julia le cuenta a una amiga cómo fue su semana",
      lines: [
        L("f", "Julia", "Diese Woche war ziemlich anstrengend. Am Montag musste ich bis acht Uhr im Büro bleiben.", "Esta semana fue bastante agotadora. El lunes tuve que quedarme en la oficina hasta las ocho."),
        L("f", "Julia", "Am Dienstag habe ich meine Mutter besucht, weil sie Geburtstag hatte. Wir haben zusammen Kuchen gegessen.", "El martes visité a mi mamá porque cumplía años. Comimos torta juntas."),
        L("f", "Julia", "Am Mittwoch bin ich mit dem Fahrrad zur Arbeit gefahren, aber es hat geregnet. Ich war ganz nass.", "El miércoles fui al trabajo en bicicleta, pero llovió. Estaba toda mojada."),
        L("f", "Julia", "Am Donnerstag war ich beim Arzt. Zum Glück war ich nicht ernsthaft krank, nur erkältet.", "El jueves estuve en el médico. Por suerte no estaba gravemente enferma, solo resfriada."),
        L("f", "Julia", "Am Freitag hatte ich endlich frei. Am Wochenende werde ich nichts tun und lange schlafen.", "El viernes por fin tuve libre. El fin de semana no voy a hacer nada y voy a dormir mucho."),
      ],
      questions: [
        c("¿Hasta qué hora se quedó Julia en la oficina el lunes?", ["Hasta las ocho", "Hasta las seis", "Hasta las diez", "Hasta las cinco"], "«bis acht Uhr»."),
        c("¿Por qué visitó a su mamá el martes?", ["Porque cumplía años", "Porque estaba enferma", "Porque se mudaba", "Porque tenía una fiesta"], "«weil sie Geburtstag hatte»."),
        c("¿Cómo fue al trabajo el miércoles?", ["En bicicleta", "En auto", "En tren", "A pie"], "«mit dem Fahrrad»."),
        tf("El jueves el médico dijo que Julia estaba gravemente enferma.", false, "«nur erkältet»."),
        c("¿Qué va a hacer el fin de semana?", ["Nada, y dormir mucho", "Viajar", "Visitar a su mamá", "Trabajar"], "«nichts tun und lange schlafen»."),
      ],
    },
  },
  {
    id: "a2-umzug-geschichte", level: "A2", kind: "monolog", emoji: "📦", topic: "Una mudanza",
    dialogue: {
      title: "Wir sind umgezogen", setting: "Tom cuenta cómo fue su mudanza",
      lines: [
        L("m", "Tom", "Vor zwei Wochen sind wir in eine neue Wohnung umgezogen. Sie ist größer und heller als die alte.", "Hace dos semanas nos mudamos a un departamento nuevo. Es más grande y luminoso que el viejo."),
        L("m", "Tom", "Am Samstag haben meine Freunde uns geholfen. Wir haben alle Möbel in den dritten Stock getragen, denn der Aufzug war kaputt.", "El sábado nos ayudaron mis amigos. Llevamos todos los muebles al tercer piso, porque el ascensor estaba roto."),
        L("m", "Tom", "Das Sofa steht jetzt vor dem Fenster, und der Fernseher hängt an der Wand. Die Bücher liegen noch in den Kisten.", "El sofá está ahora frente a la ventana y el televisor cuelga de la pared. Los libros todavía están en las cajas."),
        L("m", "Tom", "Der Nachbar ist sehr nett. Er hat uns einen Kuchen gebracht und gefragt, ob wir Hilfe brauchen.", "El vecino es muy amable. Nos trajo una torta y preguntó si necesitábamos ayuda."),
        L("m", "Tom", "Nächste Woche möchte ich alle Freunde zu einer Party einladen. Dann sehen sie endlich unsere neue Wohnung.", "La semana que viene quiero invitar a todos mis amigos a una fiesta. Así por fin ven nuestro departamento nuevo."),
      ],
      questions: [
        c("¿Hace cuánto se mudaron?", ["Hace dos semanas", "Hace dos días", "Hace un mes", "Hace un año"], "«Vor zwei Wochen»."),
        c("¿Por qué subieron los muebles a pie?", ["Porque el ascensor estaba roto", "Porque no había ascensor", "Porque era un día de lluvia", "Porque querían hacer ejercicio"], "«der Aufzug war kaputt»."),
        c("¿Dónde está el televisor?", ["Colgado de la pared", "Frente a la ventana", "En una caja", "Sobre el sofá"], "«hängt an der Wand»."),
        tf("El vecino fue antipático.", false, "«sehr nett»."),
        fi("¿En qué piso viven?", ["3", "drei", "dritten"], "«in den dritten Stock»."),
      ],
    },
  },
  {
    id: "a2-wetterbericht", level: "A2", kind: "monolog", emoji: "🌦️", topic: "El pronóstico del tiempo",
    dialogue: {
      title: "Das Wetter am Wochenende", setting: "Un locutor lee el pronóstico del fin de semana",
      lines: [
        L("m", "Sprecher", "Und jetzt das Wetter. Am Samstag ist es im Norden bewölkt, und am Nachmittag regnet es.", "Y ahora el tiempo. El sábado estará nublado en el norte y por la tarde lloverá."),
        L("m", "Sprecher", "Im Süden scheint die Sonne, es ist wärmer als im Norden. Die Temperaturen liegen bei zwanzig Grad.", "En el sur brillará el sol y hará más calor que en el norte. Las temperaturas rondarán los veinte grados."),
        L("m", "Sprecher", "Am Sonntag wird es überall kälter. Nachts sinken die Temperaturen auf fünf Grad.", "El domingo hará más frío en todas partes. De noche las temperaturas bajarán a cinco grados."),
        L("m", "Sprecher", "Im Osten kann es sogar schneien, aber nur in den Bergen. Im Westen bleibt es trocken.", "En el este puede incluso nevar, pero solo en las montañas. En el oeste seguirá seco."),
        L("m", "Sprecher", "Nehmen Sie am Wochenende also eine warme Jacke und einen Regenschirm mit. Schönen Tag noch!", "Lleve entonces el fin de semana una campera abrigada y un paraguas. ¡Que tenga un buen día!"),
      ],
      questions: [
        c("¿Qué tiempo hará el sábado en el norte?", ["Nublado y lluvia por la tarde", "Sol", "Nieve", "Tormenta"], "«bewölkt ... regnet es»."),
        fi("¿Cuántos grados habrá en el sur el sábado?", ["20", "zwanzig"], "«zwanzig Grad»."),
        c("¿Cómo será el domingo?", ["Más frío en todas partes", "Más caluroso", "Igual que el sábado", "Con mucho sol"], "«überall kälter»."),
        tf("En el oeste va a nevar.", false, "«Im Westen bleibt es trocken»."),
        c("¿Qué recomienda el locutor llevar?", ["Una campera abrigada y un paraguas", "Un traje de baño", "Anteojos de sol", "Botas de goma solamente"], "«warme Jacke und einen Regenschirm»."),
      ],
    },
  },
  {
    id: "a2-bahnhof-info", level: "A2", kind: "dreier", emoji: "🚉", topic: "Información en la estación",
    dialogue: {
      title: "Auskunft am Bahnhof", setting: "Dos amigas piden información sobre un tren en la ventanilla",
      lines: [
        L("f", "Lena", "Guten Tag. Wir möchten nach München fahren. Wann fährt der nächste Zug?", "Buen día. Queremos ir a Múnich. ¿Cuándo sale el próximo tren?"),
        L("m", "Beamter", "Um 14:10 Uhr von Gleis fünf. Er ist schnell, aber auch etwas teurer als der Regionalzug.", "A las 14:10 desde la vía cinco. Es rápido, pero también algo más caro que el regional."),
        L("f2", "Eva", "Wie viel kostet die Fahrkarte für zwei Personen?", "¿Cuánto cuesta el pasaje para dos personas?"),
        L("m", "Beamter", "Hundertzwanzig Euro hin und zurück. Mit der Bahncard bekommen Sie fünfzig Prozent Rabatt.", "Ciento veinte euros ida y vuelta. Con la Bahncard tienen un cincuenta por ciento de descuento."),
        L("f", "Lena", "Wir haben leider keine Bahncard. Müssen wir umsteigen?", "Lamentablemente no tenemos Bahncard. ¿Tenemos que hacer trasbordo?"),
        L("m", "Beamter", "Nein, der Zug fährt direkt. Sie kommen um 17:30 Uhr in München an.", "No, el tren va directo. Llegan a Múnich a las 17:30."),
        L("f2", "Eva", "Perfekt. Dann nehmen wir zwei Fahrkarten, bitte.", "Perfecto. Entonces llevamos dos pasajes, por favor."),
      ],
      questions: [
        c("¿A qué hora sale el tren?", ["14:10", "14:30", "17:30", "15:10"], "«Um 14:10 Uhr»."),
        c("¿Desde qué vía sale?", ["Vía cinco", "Vía tres", "Vía diez", "Vía uno"], "«Gleis fünf»."),
        fi("¿Cuántos euros cuesta el pasaje de ida y vuelta para dos personas?", ["120", "hundertzwanzig"], "«Hundertzwanzig Euro»."),
        tf("Las amigas tienen una Bahncard.", false, "«keine Bahncard»."),
        c("¿A qué hora llegan a Múnich?", ["17:30", "14:10", "16:00", "18:30"], "«um 17:30 Uhr»."),
      ],
    },
  },
  {
    id: "a2-geburtstag-planung", level: "A2", kind: "dreier", emoji: "🎂", topic: "Organizar un cumpleaños",
    dialogue: {
      title: "Eine Überraschung für Oma", setting: "Tres hermanos planean el cumpleaños de su abuela",
      lines: [
        L("f", "Mia", "Am Sonntag wird Oma siebzig. Was schenken wir ihr?", "El domingo la abuela cumple setenta. ¿Qué le regalamos?"),
        L("m", "Paul", "Ihr gefallen Blumen. Aber wir haben ihr schon letztes Jahr Blumen geschenkt.", "Le gustan las flores. Pero ya el año pasado le regalamos flores."),
        L("f2", "Nora", "Wie wäre es mit einem Fotoalbum? Ich kann Bilder aus dem Urlaub aussuchen.", "¿Qué tal un álbum de fotos? Puedo elegir imágenes de las vacaciones."),
        L("m", "Paul", "Gute Idee! Ich bringe die Bilder zum Drucken, und du klebst sie ein.", "¡Buena idea! Yo llevo las imágenes a imprimir y vos las pegás."),
        L("f", "Mia", "Ich kümmere mich um den Kuchen. Er soll um vier Uhr fertig sein.", "Yo me encargo de la torta. Tiene que estar lista a las cuatro."),
        L("f2", "Nora", "Und wer lädt die Gäste ein? Wir brauchen mindestens zehn Personen.", "¿Y quién invita a los invitados? Necesitamos al menos diez personas."),
        L("m", "Paul", "Das mache ich. Ich schreibe ihnen heute noch eine Nachricht.", "Eso lo hago yo. Hoy mismo les escribo un mensaje."),
      ],
      questions: [
        c("¿Cuántos años cumple la abuela?", ["Setenta", "Sesenta", "Ochenta", "Setenta y cinco"], "«siebzig»."),
        c("¿Qué regalo eligen?", ["Un álbum de fotos", "Flores", "Un libro", "Chocolate"], "«Fotoalbum»."),
        c("¿Quién se encarga de la torta?", ["Mia", "Paul", "Nora", "La abuela"], "«Ich kümmere mich um den Kuchen» (Mia)."),
        fi("¿A qué hora debe estar lista la torta? (hora)", ["4", "vier"], "«um vier Uhr»."),
        tf("Paul va a invitar a los invitados.", true, "«Das mache ich» (Paul)."),
      ],
    },
  },
  {
    id: "a2-restaurant-problem", level: "A2", kind: "dreier", emoji: "🍽️", topic: "Un problema en el restaurante",
    dialogue: {
      title: "Die Suppe ist kalt", setting: "Dos amigos cenan y uno se queja con el mozo",
      lines: [
        L("m", "Max", "Entschuldigung, die Suppe ist leider kalt. Könnten Sie sie bitte warm machen?", "Disculpe, la sopa está fría, lamentablemente. ¿Podría calentarla, por favor?"),
        L("f", "Kellnerin", "Oh, das tut mir leid. Ich bringe Ihnen sofort eine neue Suppe.", "Ay, lo siento. Enseguida le traigo una sopa nueva."),
        L("f2", "Eva", "Und mein Salat? Ich habe ihn vor zwanzig Minuten bestellt.", "¿Y mi ensalada? La pedí hace veinte minutos."),
        L("f", "Kellnerin", "Der Koch macht ihn gerade. Er kommt in fünf Minuten, versprochen.", "El cocinero la está preparando. Llega en cinco minutos, prometido."),
        L("m", "Max", "Danke. Und bringen Sie uns bitte noch zwei Mineralwasser.", "Gracias. Y tráiganos por favor también dos aguas minerales."),
        L("f2", "Eva", "Wenn das Essen gut ist, bleiben wir noch ein bisschen und nehmen einen Nachtisch.", "Si la comida está buena, nos quedamos un rato más y pedimos postre."),
        L("f", "Kellnerin", "Gern. Für die Wartezeit bekommen Sie den Nachtisch von uns.", "Con gusto. Por la espera, el postre va por cuenta de la casa."),
      ],
      questions: [
        c("¿Qué problema tiene Max con la sopa?", ["Está fría", "Está salada", "Está muy picante", "Es muy poca"], "«die Suppe ist kalt»."),
        c("¿Hace cuánto Eva pidió la ensalada?", ["Veinte minutos", "Cinco minutos", "Una hora", "Diez minutos"], "«vor zwanzig Minuten»."),
        c("¿Qué piden además?", ["Dos aguas minerales", "Dos cafés", "Una botella de vino", "Dos jugos"], "«zwei Mineralwasser»."),
        tf("La mesera dice que no pueden hacer nada.", false, "Ofrece una sopa nueva."),
        c("¿Qué les ofrece la mesera por la espera?", ["El postre gratis", "Un descuento del diez por ciento", "Un café", "Nada"], "«den Nachtisch von uns»."),
      ],
    },
  },
];
