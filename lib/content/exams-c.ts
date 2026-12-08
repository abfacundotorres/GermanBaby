// Simulacros C1 (4 y 5): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });

export const EXAMS_C: Exam[] = [
  {
    id: "c1-4",
    level: "C1",
    title: "Simulacro C1 · 4",
    lesen: [
      {
        title: "Die Viertagewoche auf dem Prüfstand",
        text: [
          "In mehreren Ländern wurde die Viertagewoche bei vollem Lohnausgleich in groß angelegten Pilotprojekten erprobt. Die Ergebnisse fallen auf den ersten Blick ermutigend aus: Viele Beschäftigte berichten von weniger Erschöpfung und einer besseren Vereinbarkeit von Beruf und Familie, und die Zahl der Krankmeldungen ging in einigen Betrieben zurück. Auch die Unternehmen zeigten sich überwiegend zufrieden, da Umsatz und Produktivität im Durchschnitt stabil blieben.",
          "Bei genauerem Hinsehen relativiert sich das Bild jedoch. An den Pilotprojekten nahmen überwiegend Firmen teil, die ohnehin aufgeschlossen für neue Arbeitsmodelle waren; ob sich die Resultate auf Branchen übertragen lassen, in denen Kunden jederzeit erreichbar sein müssen, etwa im Gesundheitswesen oder im Einzelhandel, ist ungeklärt. Hinzu kommt, dass manche Beschäftigte die gewonnene Freizeit mit einer höheren Arbeitsdichte bezahlen: Wer dieselbe Aufgabenmenge in vier statt fünf Tagen bewältigen muss, erlebt den Zeitgewinn nicht selten als zusätzlichen Druck.",
          "Gewerkschaften sehen in der Viertagewoche dennoch eine Chance, den technischen Fortschritt gerecht zu verteilen. Arbeitgeberverbände warnen dagegen vor steigenden Kosten und einem verschärften Fachkräftemangel, wenn weniger Arbeitsstunden zur Verfügung stehen. Ein Kompromiss könnte darin bestehen, das Modell flexibel zu gestalten und branchenspezifisch zu erproben, statt es flächendeckend vorzuschreiben.",
          "Entscheidend dürfte am Ende weniger die Zahl der Arbeitstage sein als die Frage, wie Arbeit organisiert wird. Wo Abläufe verschlankt und unnötige Besprechungen gestrichen werden, kann eine kürzere Woche gelingen. Wo sie dagegen lediglich dieselbe Arbeit zusammenpresst, droht sie die Beschäftigten zu überfordern, statt sie zu entlasten.",
        ],
        questions: [
          c("¿Qué informan muchos empleados en los proyectos piloto?", ["Menos agotamiento y mejor conciliación con la familia", "Más horas extra", "Menos sueldo", "Más viajes"], "«weniger Erschöpfung … Vereinbarkeit von Beruf und Familie»."),
          c("¿Cómo evolucionaron la facturación y la productividad?", ["Se mantuvieron estables en promedio", "Cayeron mucho", "Se duplicaron", "No se midieron"], "«Umsatz und Produktivität … stabil»."),
          c("¿Por qué relativiza el texto los resultados?", ["Participaron sobre todo empresas ya abiertas a nuevos modelos", "Los datos eran falsos", "Fueron muy pocos días", "Solo participaron bancos"], "«überwiegend Firmen … aufgeschlossen»."),
          tf("Según el texto, está claro que los resultados valen para el sector de la salud.", false, "«ist ungeklärt»."),
          c("¿Qué riesgo individual menciona?", ["Más presión por mayor densidad de trabajo", "Perder el empleo", "Cobrar menos", "Trabajar el fin de semana"], "«höhere Arbeitsdichte … zusätzlichen Druck»."),
          c("¿Qué temen las asociaciones de empleadores?", ["Costos más altos y más escasez de personal calificado", "Menos huelgas", "Menos clientes", "Más inmigración"], "«steigende Kosten … Fachkräftemangel»."),
          c("¿Qué compromiso se sugiere?", ["Un modelo flexible, probado por sector", "Prohibir el modelo", "Imponerlo a todos", "Eliminarlo en tres años"], "«flexibel … branchenspezifisch»."),
        ],
      },
      {
        title: "Kommentar: Bäume in der Stadt",
        text: [
          "Wenn Städte heißer werden, rückt eine alte Lösung in den Blick: Bäume. Sie spenden Schatten, kühlen die Luft durch Verdunstung und binden Staub. Doch ausgerechnet dort, wo sie am dringendsten gebraucht würden, in dicht bebauten Quartieren, fehlt der Platz, und bestehende Bäume leiden unter Trockenheit und versiegeltem Boden. Eine Stadt, die es ernst meint, muss deshalb mehr tun, als Pflanzaktionen zu feiern: Sie muss Flächen entsiegeln, Regenwasser speichern und Pflege langfristig finanzieren. Ein gepflanzter Baum ist noch kein gerettetes Stadtklima.",
        ],
        questions: [
          c("¿Qué ventajas de los árboles menciona el texto?", ["Dan sombra, enfrían el aire y retienen polvo", "Bajan el precio de las casas", "Producen ruido", "Reducen el tránsito"], "«Schatten … Verdunstung … Staub»."),
          c("¿Dónde faltan más los árboles?", ["En los barrios densamente construidos", "En los parques", "En el campo", "En las plazas"], "«dicht bebauten Quartieren»."),
          c("¿Qué debería hacer una ciudad comprometida según el autor?", ["Quitar pavimento, almacenar agua de lluvia y financiar el cuidado", "Solo plantar más", "Cortar árboles viejos", "Prohibir los autos"], "«entsiegeln … speichern … Pflege … finanzieren»."),
          tf("Para el autor, plantar un árbol alcanza para resolver el problema climático de la ciudad.", false, "«noch kein gerettetes Stadtklima»."),
          c("¿Cuál es la postura del autor sobre las campañas de plantación?", ["Insuficientes si no se acompañan de medidas de fondo", "Totalmente inútiles", "Perfectas", "Demasiado caras"], "«mehr tun, als Pflanzaktionen zu feiern»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Interview: Mikroplastik",
        setting: "Una moderadora entrevista a una investigadora sobre el microplástico en el medio ambiente",
        lines: [
          { who: "f", name: "Moderatorin", de: "Frau Dr. Brandt, Mikroplastik wurde inzwischen fast überall nachgewiesen. Wie besorgniserregend ist das?" },
          { who: "m", name: "Dr. Brandt", de: "Der Nachweis allein sagt noch wenig über die Gefahr. Entscheidend sind Menge, Größe und chemische Zusammensetzung der Partikel, und dazu gibt es bisher erstaunlich wenig belastbare Daten." },
          { who: "f", name: "Moderatorin", de: "Heißt das, man kann Entwarnung geben?" },
          { who: "m", name: "Dr. Brandt", de: "Keineswegs. Es heißt nur, dass wir die Risiken noch nicht seriös beziffern können. Das Vorsorgeprinzip spricht dafür, den Eintrag schon jetzt zu verringern." },
          { who: "f", name: "Moderatorin", de: "Woher stammt das Mikroplastik hauptsächlich?" },
          { who: "m", name: "Dr. Brandt", de: "Zum großen Teil aus dem Abrieb von Reifen und aus Textilien, weniger aus Kosmetika, wie oft angenommen wird. Das verschiebt die Verantwortung von einzelnen Produkten hin zu ganzen Systemen." },
          { who: "f", name: "Moderatorin", de: "Was kann der Einzelne tun?" },
          { who: "m", name: "Dr. Brandt", de: "Wenig, wenn man es isoliert betrachtet. Hilfreich wäre, Kleidung seltener bei hohen Temperaturen zu waschen, doch die großen Hebel liegen bei Herstellern und Gesetzgebern, etwa bei Filtern in Waschmaschinen." },
          { who: "f", name: "Moderatorin", de: "Sehen Sie dafür politischen Willen?" },
          { who: "m", name: "Dr. Brandt", de: "Allmählich. Einige Länder haben Grenzwerte angekündigt. Entscheidend wird sein, dass sie überprüfbar sind und nicht bloß Absichtserklärungen bleiben." },
        ],
        questions: [
          c("¿Qué dice la investigadora sobre la detección del microplástico?", ["Por sí sola dice poco sobre el peligro", "Prueba que es muy peligroso", "Demuestra que es inofensivo", "No es posible detectarlo"], "«Der Nachweis allein sagt noch wenig»."),
          c("¿De qué dependen los riesgos?", ["De cantidad, tamaño y composición química", "Solo del color", "Solo del precio", "De la estación del año"], "«Menge, Größe und chemische Zusammensetzung»."),
          tf("Según ella, se puede dar por terminada la preocupación.", false, "«Keineswegs»."),
          c("¿Qué principio justifica reducir el ingreso de microplástico ya?", ["El principio de precaución", "El principio de mercado", "El principio de herencia", "El principio de igualdad"], "«Vorsorgeprinzip»."),
          c("¿De dónde proviene sobre todo el microplástico?", ["Del desgaste de neumáticos y de textiles", "De los cosméticos", "De los juguetes", "De los envases de comida"], "«Reifen und Textilien»."),
          c("¿Dónde están las palancas más grandes según ella?", ["En fabricantes y legisladores", "En los consumidores", "En los turistas", "En las escuelas"], "«bei Herstellern und Gesetzgebern»."),
          c("¿Qué condición pone para los límites anunciados?", ["Que sean verificables y no solo declaraciones de intención", "Que sean más bajos", "Que sean secretos", "Que sean voluntarios"], "«überprüfbar … nicht bloß Absichtserklärungen»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un comentario para un diario: una ciudad estudia cerrar el centro histórico a los automóviles privados los fines de semana. Presentá tu postura, discutí ventajas y riesgos para vecinos y comercios, tratá una objeción importante con una respuesta y proponé condiciones concretas para que la medida funcione.",
      focus: ["klare Position in der Einleitung", "Abwägung von Vorteilen und Risiken", "Gegenargument mit Entkräftung", "konkrete Bedingungen (Konjunktiv II, Passiv, Nominalstil)"],
      minSentences: 10,
      hint: "Ordená tu texto: tesis, razones, objeción con respuesta y propuesta final; buscá variedad de estructuras y conectores.",
    },
  },
  {
    id: "c1-5",
    level: "C1",
    title: "Simulacro C1 · 5",
    lesen: [
      {
        title: "Wie das Internet die Sprache verändert",
        text: [
          "Sprache hat sich immer gewandelt, doch kaum ein Medium hat ihren Alltag so schnell verändert wie das Internet. Kurznachrichten, Kommentarspalten und Sprachnachrichten haben eine Schreibweise hervorgebracht, die zwischen gesprochener und geschriebener Sprache liegt: Sätze werden verkürzt, Abkürzungen und Emojis ersetzen Gefühlsbeschreibungen, und Satzzeichen übernehmen neue Funktionen. Ein Punkt am Ende einer kurzen Antwort kann plötzlich kühl oder verärgert wirken, obwohl er grammatisch vollkommen korrekt ist.",
          "Sprachpuristen beklagen darin einen Verfall. Linguisten sehen es nüchterner: Menschen passen ihre Ausdrucksweise seit jeher an Situation und Gesprächspartner an, und wer im Netz salopp schreibt, beherrscht deshalb nicht automatisch weniger Grammatik. Empirische Untersuchungen legen sogar nahe, dass viele Jugendliche sehr bewusst zwischen Registern wechseln, also in der Schule anders schreiben als im Gruppenchat.",
          "Problematisch wird es dort, wo dieser Wechsel nicht gelingt. Wer nie lernt, formelle Texte zu verfassen, stößt im Berufsleben schnell an Grenzen. Die Schule steht deshalb vor einer doppelten Aufgabe: Sie muss die Kreativität der Netzsprache ernst nehmen und zugleich vermitteln, wann welcher Ton angemessen ist.",
          "Auf lange Sicht werden einige Neuerungen verschwinden, andere sich festsetzen. Welche, lässt sich schwer vorhersagen; sicher ist nur, dass Sprache nie fertig ist.",
        ],
        questions: [
          c("¿Qué forma de escritura surgió con internet?", ["Una escritura intermedia entre lo hablado y lo escrito", "Una escritura solo formal", "Una escritura sin palabras", "Una escritura solo con imágenes"], "«zwischen gesprochener und geschriebener Sprache»."),
          c("¿Qué ejemplo da sobre los signos de puntuación?", ["Un punto final puede parecer frío o molesto", "La coma ya no existe", "El signo de exclamación es obligatorio", "Los paréntesis son ilegales"], "«kühl oder verärgert»."),
          c("¿Qué opinan los lingüistas según el texto?", ["Lo ven con más sobriedad: la gente adapta su lenguaje a cada situación", "Creen que el idioma muere", "Piden prohibir los emojis", "No opinan"], "«sehen es nüchterner»."),
          tf("Según estudios, muchos jóvenes cambian conscientemente de registro.", true, "«sehr bewusst zwischen Registern wechseln»."),
          c("¿Cuándo se vuelve problemático?", ["Cuando no se logra cambiar al registro formal", "Cuando se usa el chat", "Cuando se escribe rápido", "Cuando se leen noticias"], "«wo dieser Wechsel nicht gelingt»."),
          c("¿Cuál es la doble tarea de la escuela?", ["Tomar en serio la creatividad y enseñar qué tono corresponde", "Prohibir el chat y castigar", "Ignorar internet y enseñar solo gramática", "Evaluar emojis"], "«doppelten Aufgabe»."),
          tf("El autor asegura qué innovaciones se mantendrán.", false, "«lässt sich schwer vorhersagen»."),
        ],
      },
      {
        title: "Kommentar: Wahlrecht ab 16?",
        text: [
          "Die Forderung, das Wahlalter auf sechzehn Jahre zu senken, begegnet meist denselben Einwänden: Jugendliche seien politisch zu unreif. Das Argument überzeugt kaum, denn auch Erwachsene wählen aus sehr unterschiedlichen Motiven, ohne dass jemand ihre Reife prüfen würde. Stichhaltiger ist die Frage, ob Politik für junge Menschen greifbar genug ist. Wer mit sechzehn wählen darf, braucht Schulen, die politische Bildung nicht als Randthema behandeln, und Parteien, die Jugendliche ernst nehmen. Ohne diese Voraussetzungen bliebe das Wahlrecht ein Symbol; mit ihnen könnte es zu einem Lernort der Demokratie werden.",
          "Ob man sich dafür oder dagegen entscheidet, sollte sich daher weniger am Alter orientieren als an den Bedingungen, unter denen politische Teilhabe gelingt.",
        ],
        questions: [
          c("¿Cuál es la objeción más frecuente contra el voto a los 16?", ["Que los jóvenes son políticamente inmaduros", "Que cuesta demasiado", "Que no existe interés", "Que viven lejos"], "«politisch zu unreif»."),
          c("¿Qué opina el autor de esa objeción?", ["Que casi no convence", "Que es perfecta", "Que es una broma", "Que es una ley"], "«überzeugt kaum»."),
          c("¿Qué argumento considera más sólido?", ["Si la política es lo bastante accesible para los jóvenes", "Si votan más mujeres", "Si hay más urnas", "Si baja el costo"], "«greifbar genug»."),
          c("¿Qué hace falta según el texto?", ["Escuelas con educación política seria y partidos que tomen en serio a los jóvenes", "Más impuestos", "Menos elecciones", "Votar por internet"], "«Schulen … politische Bildung … Parteien»."),
          tf("Para el autor la edad es el único criterio decisivo.", false, "«weniger am Alter … als an den Bedingungen»."),
          c("¿Qué podría ser el derecho al voto con esas condiciones?", ["Un lugar de aprendizaje de la democracia", "Un riesgo", "Un castigo", "Una moda"], "«Lernort der Demokratie»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Gespräch: Wissenschaft verständlich erklären",
        setting: "Una conductora conversa con un físico que divulga ciencia sobre cómo explicar temas complejos al público",
        lines: [
          { who: "f", name: "Moderatorin", de: "Herr Professor Lenz, Sie erklären komplizierte Physik in Fernsehsendungen. Wo liegt die größte Schwierigkeit?" },
          { who: "m", name: "Prof. Lenz", de: "Darin, zu vereinfachen, ohne zu verfälschen. Jede Vereinfachung lässt etwas weg, und man muss entscheiden, was sich weglassen lässt, ohne den Kern zu zerstören." },
          { who: "f", name: "Moderatorin", de: "Setzen Sie dabei auf Bilder und Vergleiche?" },
          { who: "m", name: "Prof. Lenz", de: "Ja, aber mit Vorsicht. Ein guter Vergleich öffnet die Tür zum Verständnis, ein schlechter erzeugt Missverständnisse, die schwer wieder auszuräumen sind." },
          { who: "f", name: "Moderatorin", de: "Kritiker werfen der Wissenschaftskommunikation vor, sie sei bloß Unterhaltung." },
          { who: "m", name: "Prof. Lenz", de: "Dieser Vorwurf trifft manchmal zu. Wenn Spannung wichtiger wird als Genauigkeit, leidet die Glaubwürdigkeit. Unterhaltsam darf es sein, solange die Aussagen belegbar bleiben." },
          { who: "f", name: "Moderatorin", de: "Wie gehen Sie mit Unsicherheit um, wenn die Forschung selbst noch nicht weiß, was stimmt?" },
          { who: "m", name: "Prof. Lenz", de: "Indem ich sie offen benenne. Ich halte es für ein Zeichen von Seriosität, zu sagen: Das wissen wir noch nicht. Menschen verkraften Unsicherheit besser, als man vermutet." },
          { who: "f", name: "Moderatorin", de: "Was raten Sie jungen Forschenden?" },
          { who: "m", name: "Prof. Lenz", de: "Früh zu üben, ihre Arbeit in einfachen Worten zu erklären. Wer das kann, versteht sie meist auch selbst besser." },
        ],
        questions: [
          c("¿Cuál es la mayor dificultad según el profesor?", ["Simplificar sin falsear", "Conseguir dinero", "Hablar en televisión", "Aprender física"], "«zu vereinfachen, ohne zu verfälschen»."),
          c("¿Qué dice de las comparaciones?", ["Una buena abre la puerta a la comprensión; una mala crea malentendidos", "Son siempre buenas", "Nunca ayudan", "Son aburridas"], "«öffnet die Tür … Missverständnisse»."),
          c("¿Cuándo se resiente la credibilidad?", ["Cuando el suspenso importa más que la exactitud", "Cuando se usa humor", "Cuando se habla lento", "Cuando se cita a otros"], "«Spannung wichtiger … als Genauigkeit»."),
          tf("El profesor cree que la ciencia divulgada nunca puede ser entretenida.", false, "«Unterhaltsam darf es sein»."),
          c("¿Cómo trata la incertidumbre?", ["La nombra abiertamente", "La oculta", "La exagera", "La evita"], "«offen benenne»."),
          c("¿Qué consejo da a los jóvenes investigadores?", ["Practicar pronto cómo explicar su trabajo con palabras simples", "Escribir solo en inglés", "Evitar la prensa", "Publicar menos"], "«früh zu üben … einfachen Worten»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí una toma de posición para un foro sobre educación: se debate si la escuela debería dedicar horas obligatorias a enseñar a evaluar críticamente la información en internet. Presentá tu postura, argumentá con al menos dos razones y un ejemplo, discutí una objeción y cerrá con una recomendación concreta.",
      focus: ["klare These", "mindestens zwei Argumente mit Beispiel", "Gegenargument mit Entkräftung", "Schlussfolgerung mit konkreter Empfehlung (Konjunktiv II, Passiv, Nominalstil)"],
      minSentences: 10,
      hint: "Estructurá tu texto en tesis, argumentos con ejemplo, objeción con respuesta y recomendación; variá las estructuras y usá conectores precisos.",
    },
  },
];
