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
          c("¿Qué solución intermedia se sugiere?", ["Un modelo flexible, probado por sector", "Prohibir el modelo", "Imponerlo a todos", "Eliminarlo en tres años"], "«flexibel … branchenspezifisch»."),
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
  {
    id: "c1-6",
    level: "C1",
    title: "Simulacro C1 · 6",
    lesen: [
      {
        title: "Nachhaltiges Reisen: Zwischen Anspruch und Wirklichkeit",
        text: [
          "Immer mehr Reisende wollen nachhaltig unterwegs sein. Veranstalter werben mit klimaneutralen Flügen, Unterkünften aus regionalen Baustoffen und Ausflügen, die Einheimischen zugutekommen sollen. Die Nachfrage ist real: Umfragen zufolge gibt eine Mehrheit der Befragten an, bei der Buchung auf Umweltaspekte zu achten.",
          "Zwischen Anspruch und Verhalten klafft jedoch eine Lücke. Wenn es um die tatsächliche Entscheidung geht, setzen sich häufig Preis und Bequemlichkeit durch, und der Langstreckenflug bleibt für viele der Höhepunkt des Jahres. Ausgleichszahlungen, mit denen sich Emissionen angeblich neutralisieren lassen, beruhigen das Gewissen, verändern das Reiseverhalten aber kaum und stehen zudem methodisch in der Kritik.",
          "Auch die Zielregionen sind gespalten. Der Tourismus sichert Arbeitsplätze und Einkommen, überlastet aber vielerorts Wasserversorgung, Verkehr und Wohnungsmarkt. Wo Einheimische kaum noch Wohnraum finden, weil Ferienwohnungen lukrativer sind, schlägt die Stimmung gegen Besucher um. Einzelne Städte begrenzen deshalb die Zahl der Übernachtungen oder erheben Gebühren für Tagesgäste.",
          "Wirksam wäre wohl ein Bündel aus Maßnahmen: bessere Bahnverbindungen, Preise, die die tatsächlichen Umweltkosten abbilden, und eine Verteilung der Gäste über das Jahr und über weniger bekannte Orte. Das erfordert Verzicht, vor allem aber politischen Mut, denn kein Reiseziel möchte als erstes seine Gäste verprellen.",
        ],
        questions: [
          c("¿Qué dicen las encuestas sobre los viajeros?", ["Que una mayoría afirma tener en cuenta el medio ambiente al reservar", "Que nadie se interesa por el clima", "Que prefieren solo vuelos largos", "Que no reservan"], "«Mehrheit ... Umweltaspekte»."),
          c("¿Qué ocurre cuando llega el momento de decidir?", ["Suelen imponerse el precio y la comodidad", "Siempre gana el ambiente", "Se cancela el viaje", "Se elige el tren"], "«Preis und Bequemlichkeit»."),
          c("¿Cómo valora el texto los pagos de compensación?", ["Tranquilizan la conciencia pero casi no cambian el comportamiento", "Resuelven el problema", "Son obligatorios", "Son gratuitos"], "«beruhigen das Gewissen»."),
          tf("Según el texto, las regiones de destino están unánimemente a favor del turismo masivo.", false, "«Auch die Zielregionen sind gespalten»."),
          c("¿Por qué cambia el ánimo de los residentes en algunos lugares?", ["Porque los alquileres turísticos encarecen o quitan la vivienda", "Porque llueve más", "Porque hay menos visitantes", "Porque cierran los museos"], "«Wohnraum ... Ferienwohnungen lukrativer»."),
          c("¿Qué medidas toman algunas ciudades?", ["Limitan las noches de alojamiento o cobran tasas a los visitantes de un día", "Prohíben los trenes", "Regalan entradas", "Cierran hoteles"], "«Zahl der Übernachtungen ... Gebühren»."),
          c("¿Qué haría falta, según el texto, además del sacrificio?", ["Coraje político", "Más publicidad", "Más vuelos", "Menos trenes"], "«politischen Mut»."),
        ],
      },
      {
        title: "Gastbeitrag: Digitale Verwaltung",
        text: [
          "Wer einen Pass beantragen oder ein Auto anmelden will, steht in vielen Ländern noch immer in der Warteschlange. Die digitale Verwaltung soll das ändern, doch ihre Einführung verläuft zäh. Das liegt weniger an der Technik als an Zuständigkeiten: Wenn drei Behörden an einem Vorgang beteiligt sind, genügt es nicht, ein Formular ins Netz zu stellen, es müssen auch die Abläufe dahinter vereinfacht werden.",
          "Wichtig ist außerdem, dass niemand ausgeschlossen wird. Wer keinen Internetzugang hat oder mit digitalen Verfahren nicht zurechtkommt, braucht weiterhin einen persönlichen Weg. Ein Staat, der nur noch online erreichbar ist, verschärft bestehende Ungleichheiten, statt sie abzubauen.",
        ],
        questions: [
          c("¿Por qué avanza lentamente la administración digital?", ["Más por las competencias entre organismos que por la técnica", "Porque falta internet en todo el país", "Porque nadie la quiere", "Porque es ilegal"], "«weniger an der Technik als an Zuständigkeiten»."),
          c("¿Qué hace falta además de un formulario en línea?", ["Simplificar los procesos de fondo", "Más papel", "Más ventanillas", "Menos funcionarios"], "«Abläufe dahinter vereinfacht»."),
          tf("El autor propone eliminar toda atención presencial.", false, "«braucht weiterhin einen persönlichen Weg»."),
          c("¿Qué riesgo ve en un Estado solo accesible en línea?", ["Agrava las desigualdades existentes", "Reduce los impuestos", "Mejora la atención", "Acelera todos los trámites"], "«verschärft bestehende Ungleichheiten»."),
          c("¿Qué debe seguir existiendo para quienes no usan lo digital?", ["Un camino personal de atención", "Solo el correo", "Nada", "Solo una aplicación"], "«persönlichen Weg»."),
          c("¿Qué condiciones menciona para quien no se maneja con trámites en línea?", ["No tener acceso a internet o no arreglárselas con lo digital", "Tener mucho dinero", "Vivir en el extranjero", "Ser funcionario"], "«keinen Internetzugang ... nicht zurechtkommt»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Interview: Schlaf und Leistung",
        setting: "Una moderadora entrevista a un médico del sueño sobre cómo influye el descanso en el rendimiento",
        lines: [
          { who: "f", name: "Moderatorin", de: "Herr Dr. Kramer, viele Menschen schlafen weniger, als sie sollten, und halten das für unproblematisch. Stimmt das?" },
          { who: "m", name: "Dr. Kramer", de: "Nur zum Teil. Kurzfristig kann man mit wenig Schlaf funktionieren, doch die Leistung leidet messbar, und vor allem merken die Betroffenen selbst es kaum." },
          { who: "f", name: "Moderatorin", de: "Woran leidet die Leistung konkret?" },
          { who: "m", name: "Dr. Kramer", de: "An Konzentration, Gedächtnis und Urteilsvermögen. Wer chronisch zu wenig schläft, trifft schlechtere Entscheidungen und reagiert gereizter, ohne dass ihm das auffällt." },
          { who: "f", name: "Moderatorin", de: "Hilft es, am Wochenende nachzuschlafen?" },
          { who: "m", name: "Dr. Kramer", de: "Nur begrenzt. Ein langer Schlaf am Sonntag kann die Müdigkeit lindern, gleicht aber ein dauerhaftes Defizit nicht aus und bringt den Rhythmus durcheinander." },
          { who: "f", name: "Moderatorin", de: "Was raten Sie also?" },
          { who: "m", name: "Dr. Kramer", de: "Regelmäßige Zeiten, abends weniger Bildschirmlicht und ein kühles, dunkles Zimmer. Das klingt banal, ist aber wirksamer als jedes Mittel aus der Apotheke." },
          { who: "f", name: "Moderatorin", de: "Und wenn man trotzdem nicht einschlafen kann?" },
          { who: "m", name: "Dr. Kramer", de: "Dann sollte man nicht liegen bleiben und grübeln, sondern kurz aufstehen und etwas Ruhiges tun. Hält das Problem über Wochen an, gehört es in ärztliche Hände." },
        ],
        questions: [
          c("¿Qué dice el médico sobre dormir poco a corto plazo?", ["Se puede funcionar, pero el rendimiento cae de forma medible", "Es completamente inofensivo", "Mejora la memoria", "Es obligatorio"], "«Leistung leidet messbar»."),
          c("¿Qué notan los afectados?", ["Casi no lo notan ellos mismos", "Lo notan enseguida", "Lo notan solo los médicos", "Nunca ocurre"], "«merken die Betroffenen selbst es kaum»."),
          c("¿Qué capacidades se resienten?", ["Concentración, memoria y juicio", "Fuerza y velocidad", "Vista y oído", "Apetito"], "«Konzentration, Gedächtnis und Urteilsvermögen»."),
          tf("Según el médico, dormir mucho el domingo compensa por completo un déficit prolongado.", false, "«gleicht ... nicht aus»."),
          c("¿Qué consejos da?", ["Horarios regulares, menos luz de pantalla y un cuarto fresco y oscuro", "Tomar café de noche", "Dormir con la tele", "Entrenar tarde"], "«Regelmäßige Zeiten ... dunkles Zimmer»."),
          c("¿Qué hacer si no se logra dormir?", ["Levantarse un rato y hacer algo tranquilo", "Quedarse pensando", "Tomar más café", "Mirar el celular"], "«kurz aufstehen und etwas Ruhiges tun»."),
          c("¿Cuándo hay que consultar a un médico?", ["Si el problema dura semanas", "Nunca", "Solo en vacaciones", "Si se duerme un día mal"], "«über Wochen»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí una carta de lectores en respuesta a un artículo que propone prohibir los teléfonos celulares en las escuelas. Referite al artículo, presentá tu postura con al menos dos argumentos, tratá una objeción y proponé una solución intermedia.",
      focus: ["Bezug auf den Artikel", "klare Position mit zwei Argumenten", "Gegenargument mit Entkräftung", "Vorschlag für eine Kompromisslösung (Konjunktiv II, Nominalstil)"],
      minSentences: 10,
      hint: "Abrí citando el artículo, desarrollá tus argumentos, respondé a una objeción y cerrá con una propuesta concreta.",
    },
  },
  {
    id: "c1-7",
    level: "C1",
    title: "Simulacro C1 · 7",
    lesen: [
      {
        title: "Mehrsprachigkeit als Chance",
        text: [
          "Lange galt es als Nachteil, wenn Kinder mit zwei Sprachen aufwachsen: Man befürchtete, sie würden beide schlechter lernen. Die Forschung hat dieses Vorurteil weitgehend widerlegt. Zwar beherrschen mehrsprachige Kinder in jeder Sprache zunächst oft weniger Wörter, wenn man jede einzeln misst, doch ihr Gesamtwortschatz ist in der Regel größer, und sie wechseln flexibel zwischen den Sprachen.",
          "Hinzu kommen Vorteile, die über die Sprache hinausreichen. Mehrsprachige Menschen müssen ständig entscheiden, welche Sprache sie gerade verwenden, und trainieren dadurch ihre Aufmerksamkeit. Es gibt Hinweise darauf, dass sich im Alter geistiger Abbau bei ihnen später bemerkbar macht, wenngleich die Ergebnisse nicht ganz einheitlich sind und sich nicht von anderen Faktoren wie Bildung trennen lassen.",
          "Dass Mehrsprachigkeit dennoch nicht überall geschätzt wird, hat weniger mit Wissenschaft als mit Prestige zu tun. Englisch oder Französisch gelten als Bildungsgut, während Herkunftssprachen von Zuwanderern im Schulalltag oft unsichtbar bleiben. Wer die Familiensprache abwertet, nimmt Kindern jedoch ein Stück ihrer Identität und verschenkt ein Potenzial, das später dringend gebraucht wird.",
          "Schulen können viel tun: Herkunftssprachen im Unterricht sichtbar machen, zweisprachige Angebote ausbauen und Lehrkräfte entsprechend ausbilden. Dabei geht es nicht darum, die Landessprache zu vernachlässigen, sondern darum, sie als Teil eines größeren Repertoires zu verstehen.",
        ],
        questions: [
          c("¿Qué se temía antiguamente de la crianza bilingüe?", ["Que los niños aprendieran peor ambas lenguas", "Que no hablaran", "Que olvidaran a sus padres", "Que se aburrieran"], "«beide schlechter lernen»."),
          c("¿Qué muestra la investigación sobre el vocabulario total?", ["Suele ser mayor en los niños bilingües", "Es siempre menor", "Es idéntico", "No se puede medir"], "«Gesamtwortschatz ... größer»."),
          c("¿Qué entrena el elegir constantemente la lengua?", ["La atención", "La fuerza", "La vista", "El apetito"], "«trainieren ... Aufmerksamkeit»."),
          tf("El texto afirma que está comprobado de forma unánime que el bilingüismo retrasa el deterioro mental.", false, "«nicht ganz einheitlich»."),
          c("¿A qué se debe, según el texto, que el plurilingüismo no se valore en todas partes?", ["Más al prestigio que a la ciencia", "A una ley", "A la falta de libros", "A la tecnología"], "«weniger mit Wissenschaft als mit Prestige»."),
          c("¿Qué pierde un niño cuando se desvaloriza su lengua familiar?", ["Parte de su identidad", "Su nombre", "Sus amigos", "Su escuela"], "«Stück ihrer Identität»."),
          c("¿Qué proponen para las escuelas?", ["Hacer visibles las lenguas de origen y ampliar ofertas bilingües", "Quitar la lengua del país", "Prohibir el inglés", "Cerrar clases"], "«Herkunftssprachen ... sichtbar»."),
        ],
      },
      {
        title: "Kommentar: Bargeld",
        text: [
          "Immer häufiger heißt es, Bargeld sei ein Auslaufmodell. Wer mit Karte oder Smartphone bezahlt, ist schneller, und für Händler sinken die Kosten für Zählen und Transport. Trotzdem wäre es voreilig, das Bargeld abzuschaffen. Es funktioniert ohne Strom und ohne Netz, es erlaubt Menschen ohne Konto die Teilnahme am Alltag, und es schützt vor einer vollständigen Überwachung aller Zahlungen. Eine Gesellschaft, die ausschließlich digital bezahlt, macht sich von wenigen Anbietern abhängig und verliert eine Rückfalloption, wenn Systeme ausfallen. Sinnvoller wäre es, die Wahlfreiheit zu bewahren und das Bezahlen mit Bargeld überall zu ermöglichen.",
        ],
        questions: [
          c("¿Qué ventaja del pago digital reconoce el texto?", ["Es más rápido y abarata costos al comercio", "Es anónimo", "Funciona sin red", "No necesita banco"], "«schneller ... Kosten ... sinken»."),
          c("¿Qué ventaja del efectivo menciona?", ["Funciona sin electricidad ni red", "Es más moderno", "Es más rápido", "Genera intereses"], "«ohne Strom und ohne Netz»."),
          c("¿Para quién es especialmente importante el efectivo según el autor?", ["Para quienes no tienen cuenta bancaria", "Para los turistas", "Para los bancos", "Para los jóvenes"], "«Menschen ohne Konto»."),
          tf("El autor defiende abolir el efectivo de inmediato.", false, "«voreilig, das Bargeld abzuschaffen»."),
          c("¿Qué riesgo ve en una sociedad exclusivamente digital?", ["Depender de pocos proveedores y perder una opción de respaldo", "Gastar demasiado papel", "Perder clientes", "Cobrar impuestos"], "«wenige Anbieter ... Rückfalloption»."),
          c("¿Qué propone al final?", ["Preservar la libertad de elegir y permitir el efectivo en todos lados", "Prohibir las tarjetas", "Cobrar por el efectivo", "Eliminar el comercio"], "«Wahlfreiheit zu bewahren»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Gespräch: Lernen aus der Ferne",
        setting: "Una conductora conversa con una pedagoga sobre las experiencias de la enseñanza a distancia",
        lines: [
          { who: "f", name: "Moderatorin", de: "Frau Professor Neumann, seit der Pandemie wird viel über das Lernen aus der Ferne gesprochen. Was hat man daraus gelernt?" },
          { who: "m", name: "Prof. Neumann", de: "Vor allem, dass es sehr auf die Voraussetzungen ankommt. Wer ein eigenes Zimmer, ein Gerät und Unterstützung zu Hause hatte, kam gut zurecht; andere sind abgehängt worden." },
          { who: "f", name: "Moderatorin", de: "Heißt das, Fernunterricht verstärkt Ungleichheit?" },
          { who: "m", name: "Prof. Neumann", de: "Er kann sie verstärken, wenn man ihn unvorbereitet einsetzt. Gut geplant, kann er aber auch Chancen eröffnen, etwa für Schüler in abgelegenen Regionen." },
          { who: "f", name: "Moderatorin", de: "Welche Rolle spielen die Lehrkräfte dabei?" },
          { who: "m", name: "Prof. Neumann", de: "Eine zentrale. Technik ersetzt keine Beziehung. Kinder lernen besser, wenn jemand ihre Fortschritte sieht und rückmeldet, und das gelingt online nur mit zusätzlichem Aufwand." },
          { who: "f", name: "Moderatorin", de: "Und für Erwachsene, etwa bei der Weiterbildung?" },
          { who: "m", name: "Prof. Neumann", de: "Dort sind die Erfahrungen überwiegend positiv, weil Selbstorganisation vorhanden ist. Trotzdem fehlt vielen der Austausch, und die Abbruchquoten sind höher als in Präsenzkursen." },
          { who: "f", name: "Moderatorin", de: "Was empfehlen Sie für die Zukunft?" },
          { who: "m", name: "Prof. Neumann", de: "Eine Mischung: Präsenz für das, was Beziehung braucht, digital für das, was Flexibilität verlangt. Und vor allem Geräte und Schulung für alle, damit niemand zurückbleibt." },
        ],
        questions: [
          c("¿De qué depende que la enseñanza a distancia funcione?", ["De las condiciones previas de cada estudiante", "Solo del docente", "Solo de internet", "Del clima"], "«Voraussetzungen»."),
          c("¿Qué puede hacer la enseñanza a distancia mal planificada?", ["Reforzar la desigualdad", "Eliminarla", "Mejorar todo", "Ahorrar dinero"], "«Ungleichheit verstärken»."),
          c("¿A quiénes puede abrir oportunidades si está bien planificada?", ["A estudiantes de regiones apartadas", "A los docentes", "A los padres", "A las editoriales"], "«abgelegenen Regionen»."),
          c("¿Por qué es central el papel de los docentes?", ["Porque la tecnología no reemplaza la relación y la devolución", "Porque cobran más", "Porque eligen el software", "Porque graban las clases"], "«Technik ersetzt keine Beziehung»."),
          c("¿Cómo son las experiencias con adultos en formación?", ["En su mayoría positivas, pero con más abandono", "Todas negativas", "Idénticas a las de niños", "Inexistentes"], "«überwiegend positiv ... Abbruchquoten»."),
          tf("La profesora recomienda reemplazar toda la presencialidad por clases en línea.", false, "«Eine Mischung»."),
          c("¿Qué debe garantizarse para que nadie quede atrás?", ["Dispositivos y capacitación para todos", "Solo conexión", "Más tarea", "Menos clases"], "«Geräte und Schulung für alle»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un artículo de opinión para un diario regional: ¿debería haber una cuota de contenidos locales en las plataformas de streaming? Presentá tu postura, argumentá con ejemplos, tratá una objeción y proponé una medida concreta.",
      focus: ["klare These", "Argumente mit Beispielen", "Gegenargument mit Entkräftung", "konkreter Vorschlag (Konjunktiv II, Passiv, Nominalstil)"],
      minSentences: 10,
      hint: "Estructurá en tesis, argumentos con ejemplo, objeción con respuesta y propuesta final; variá conectores y estructuras.",
    },
  },
];
