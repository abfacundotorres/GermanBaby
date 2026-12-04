// Simulacros B1 (4 y 5) y B2 (4 y 5): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const EXAMS_B: Exam[] = [
  {
    id: "b1-4",
    level: "B1",
    title: "Simulacro B1 · 4",
    lesen: [
      {
        title: "Mein Weg zum Radfahren",
        text: [
          "Lange Zeit bin ich jeden Morgen mit dem Auto zur Arbeit gefahren, obwohl ich nur sieben Kilometer entfernt wohne. Im Stau habe ich oft eine halbe Stunde verloren, und einen Parkplatz zu finden war fast noch schwieriger. Im Frühling hat mir dann eine Kollegin vorgeschlagen, es einmal mit dem Fahrrad zu versuchen. Ich war skeptisch, weil ich seit Jahren nicht mehr geradelt war.",
          "Inzwischen fahre ich seit acht Monaten fast jeden Tag mit dem Rad, und ich möchte es nicht mehr anders haben. Ich bin meistens schneller als früher, ich spare viel Geld, und ich fühle mich fitter. Natürlich ist es bei Regen nicht angenehm, aber dafür habe ich eine gute Jacke gekauft. Mein Tipp: Fangt langsam an und fahrt am Anfang nur an schönen Tagen.",
        ],
        questions: [
          c("¿Qué problema tenía antes con el auto?", ["Perdía tiempo en el tránsito y le costaba estacionar", "Era muy caro de reparar", "Vivía muy lejos", "No tenía licencia"], "«Stau» y «Parkplatz»."),
          tf("El autor vive a más de veinte kilómetros del trabajo.", false, "«nur sieben Kilometer»."),
          c("¿Quién le sugirió probar la bicicleta?", ["Una colega", "Su jefe", "Su pareja", "Un vecino"], "«eine Kollegin»."),
          fi("¿Hace cuántos meses anda casi todos los días en bicicleta?", ["8", "acht"], "«seit acht Monaten»."),
          c("¿Qué ventaja NO menciona?", ["Que es más seguro", "Que ahorra dinero", "Que se siente más en forma", "Que suele ser más rápido"], "No habla de seguridad."),
          c("¿Qué consejo da?", ["Empezar de a poco y solo con buen tiempo", "Comprar una bicicleta eléctrica", "Dejar el auto en casa", "Salir siempre temprano"], "«Fangt langsam an»."),
        ],
      },
      {
        title: "Aushang im Treppenhaus",
        text: [
          "Liebe Mieterinnen und Mieter, am Donnerstag, den 14. März, wird zwischen 8 und 14 Uhr das Wasser im ganzen Haus abgestellt, da die Leitungen im Keller erneuert werden. Bitte füllen Sie rechtzeitig Wasser in Flaschen oder Eimer, wenn Sie es brauchen. Die Toiletten im Erdgeschoss können nicht benutzt werden. Falls die Arbeiten länger dauern, informieren wir Sie an der Haustür. Bei Fragen erreichen Sie den Hausmeister, Herrn Kaya, unter der Nummer 0170 5551234. Vielen Dank für Ihr Verständnis. Die Hausverwaltung",
        ],
        questions: [
          c("¿Por qué se corta el agua?", ["Se renuevan las cañerías del sótano", "Hay una fuga en la calle", "Se limpia el tanque", "Es una avería"], "«Leitungen im Keller erneuert»."),
          fi("¿A qué hora termina el corte previsto?", ["14", "vierzehn"], "«zwischen 8 und 14 Uhr»."),
          tf("Se puede usar el baño de la planta baja.", false, "«können nicht benutzt werden»."),
          c("¿Qué pasa si los trabajos duran más?", ["Avisarán en la puerta de entrada", "Llamarán a cada vecino", "Mandarán un mail", "No dirán nada"], "«an der Haustür»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Beim Arzt: ein Termin",
        setting: "Una paciente llama al consultorio para pedir un turno",
        lines: [
          { who: "f", name: "Praxis", de: "Praxis Dr. Berger, guten Tag. Was kann ich für Sie tun?" },
          { who: "m", name: "Herr Dietz", de: "Guten Tag, hier ist Dietz. Ich hätte gern einen Termin, ich habe seit drei Tagen starke Rückenschmerzen." },
          { who: "f", name: "Praxis", de: "Kommen Sie schon einmal zu uns, Herr Dietz? Ich finde Sie nicht im System." },
          { who: "m", name: "Herr Dietz", de: "Nein, ich bin erst vor zwei Wochen aus Hamburg hierher gezogen." },
          { who: "f", name: "Praxis", de: "Dann bringen Sie bitte Ihre Versichertenkarte mit und kommen etwas früher, damit wir Ihre Daten aufnehmen können." },
          { who: "m", name: "Herr Dietz", de: "Gut. Wann hätten Sie einen freien Termin? Am besten heute noch." },
          { who: "f", name: "Praxis", de: "Heute ist leider nichts mehr frei. Morgen um zehn Uhr fünfzehn könnte ich Ihnen anbieten." },
          { who: "m", name: "Herr Dietz", de: "Morgen Vormittag habe ich eine Besprechung. Geht auch nachmittags?" },
          { who: "f", name: "Praxis", de: "Um sechzehn Uhr dreißig wäre noch etwas frei. Sollen wir das eintragen?" },
          { who: "m", name: "Herr Dietz", de: "Ja, bitte. Und was soll ich bis dahin gegen die Schmerzen tun?" },
          { who: "f", name: "Praxis", de: "Bewegen Sie sich ruhig weiter, bleiben Sie nicht den ganzen Tag liegen. Wärme kann helfen, aber nehmen Sie keine Tabletten, ohne mit dem Arzt zu sprechen." },
        ],
        questions: [
          c("¿Qué problema tiene Herr Dietz?", ["Dolor de espalda desde hace tres días", "Fiebre", "Dolor de cabeza", "Una herida"], "«seit drei Tagen starke Rückenschmerzen»."),
          tf("Herr Dietz ya es paciente del consultorio.", false, "«erst vor zwei Wochen … hierher gezogen»."),
          c("¿Qué debe llevar?", ["La tarjeta del seguro", "Un análisis", "Una radiografía", "El documento de identidad"], "«Versichertenkarte»."),
          c("¿Por qué no acepta el turno de la mañana?", ["Tiene una reunión", "Está de viaje", "Trabaja de noche", "Le queda lejos"], "«eine Besprechung»."),
          c("¿Qué turno acuerdan?", ["Mañana a las 16.30", "Hoy a las 10.15", "Mañana a las 10.15", "Pasado mañana"], "«sechzehn Uhr dreißig»."),
          c("¿Qué consejo le da la asistente?", ["Seguir moviéndose y no tomar pastillas sin consultar", "Quedarse en cama", "Tomar analgésicos", "No moverse nada"], "«Bewegen Sie sich ruhig weiter»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un mail a un compañero de trabajo: no podés ir a la fiesta de la oficina del viernes. Explicá por qué, proponé otra ocasión para verse y pedí que lo disculpe con el resto del equipo.",
      focus: ["Entschuldigung und Begründung", "Vorschlag für einen anderen Termin", "weil / deshalb / damit"],
      minSentences: 6,
      hint: "Mail informal: saludo, motivo, propuesta y cierre amistoso.",
    },
  },
  {
    id: "b1-5",
    level: "B1",
    title: "Simulacro B1 · 5",
    lesen: [
      {
        title: "Ein Jahr im Ausland",
        text: [
          "Als ich mit neunzehn für ein Jahr nach Irland gegangen bin, dachte ich, mein Englisch sei schon ziemlich gut. Schon am ersten Tag habe ich gemerkt, dass ich fast nichts verstand, weil alle so schnell und mit starkem Akzent sprachen. Ich habe mich anfangs oft allein gefühlt und überlegt, ob ich nicht nach Hause fliegen sollte.",
          "Geholfen hat mir eine Gastfamilie, die sehr geduldig war. Abends haben wir zusammen gekocht und über alles Mögliche geredet. Nach drei Monaten habe ich plötzlich bemerkt, dass ich sogar im Traum Englisch sprach. Heute bin ich froh, dass ich geblieben bin. Ich habe nicht nur die Sprache gelernt, sondern auch gesehen, dass ich Schwierigkeiten allein lösen kann.",
        ],
        questions: [
          c("¿Qué pensaba de su inglés al llegar?", ["Que ya era bastante bueno", "Que era muy malo", "Que era perfecto", "No pensaba nada"], "«schon ziemlich gut»."),
          c("¿Por qué no entendía casi nada?", ["Hablaban rápido y con fuerte acento", "Hablaban en irlandés", "Había mucho ruido", "No prestaba atención"], "«so schnell und mit starkem Akzent»."),
          tf("Al principio pensó en volver a casa.", true, "«ob ich nicht nach Hause fliegen sollte»."),
          c("¿Qué lo ayudó?", ["Una familia anfitriona paciente", "Un curso intensivo", "Un diccionario", "Amigos de su país"], "«Gastfamilie, die sehr geduldig war»."),
          fi("¿Cuántos meses pasaron hasta que soñó en inglés?", ["3", "drei"], "«Nach drei Monaten»."),
          c("¿Qué aprendió además del idioma?", ["Que puede resolver dificultades solo", "A cocinar", "A viajar", "A ahorrar"], "«Schwierigkeiten allein lösen»."),
        ],
      },
      {
        title: "Fitnessstudio: Angebot",
        text: [
          "Neu im Stadtzentrum: das Fitnessstudio „Aktiv“! Im Mai zahlen Neukunden keine Anmeldegebühr und nur 19 Euro im Monat statt 29 Euro. Der Vertrag läuft sechs Monate und verlängert sich nicht automatisch. Im Preis enthalten sind alle Geräte, die Sauna und zwei Kurse pro Woche. Getränke und Handtücher kosten extra. Montags bis freitags sind wir von 7 bis 22 Uhr da, am Wochenende von 9 bis 18 Uhr. Eine kostenlose Probestunde können Sie online buchen.",
        ],
        questions: [
          fi("¿Cuántos euros por mes pagan los clientes nuevos en mayo?", ["19", "neunzehn"], "«nur 19 Euro im Monat»."),
          tf("El contrato se renueva solo después de seis meses.", false, "«verlängert sich nicht automatisch»."),
          c("¿Qué NO está incluido en el precio?", ["Las toallas", "La sauna", "Los aparatos", "Dos clases por semana"], "«Getränke und Handtücher kosten extra»."),
          c("¿Cómo se reserva la clase de prueba?", ["En línea", "Por teléfono", "En el local", "Por carta"], "«online buchen»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Ein Gespräch über das Wochenende",
        setting: "Dos colegas hablan de sus planes para el fin de semana",
        lines: [
          { who: "f", name: "Nina", de: "Hallo Tim, hast du am Wochenende schon etwas vor?" },
          { who: "m", name: "Tim", de: "Eigentlich wollte ich wandern gehen, aber die Wettervorhersage ist schlecht. Am Samstag soll es den ganzen Tag regnen." },
          { who: "f", name: "Nina", de: "Dann komm doch mit zur Ausstellung im Stadtmuseum. Sie ist nur noch bis Sonntag geöffnet." },
          { who: "m", name: "Tim", de: "Was wird denn gezeigt?" },
          { who: "f", name: "Nina", de: "Fotografien aus dem Alltag der Stadt in den Fünfzigerjahren. Meine Schwester hat sie schon gesehen und war begeistert." },
          { who: "m", name: "Tim", de: "Klingt spannend. Was kostet der Eintritt?" },
          { who: "f", name: "Nina", de: "Acht Euro, für Studenten nur fünf. Hast du noch deinen Ausweis?" },
          { who: "m", name: "Tim", de: "Ja, der gilt noch bis Ende des Jahres. Wann treffen wir uns?" },
          { who: "f", name: "Nina", de: "Um drei Uhr vor dem Museum? Danach können wir im Café gegenüber einen Kuchen essen." },
          { who: "m", name: "Tim", de: "Abgemacht. Und wenn das Wetter am Sonntag besser wird, gehe ich trotzdem noch wandern." },
          { who: "f", name: "Nina", de: "Gute Idee. Viel Spaß dabei, und bis Samstag!" },
        ],
        questions: [
          c("¿Por qué Tim duda de su plan de excursión?", ["El pronóstico es malo", "Está cansado", "Está enfermo", "No tiene con quién ir"], "«Wettervorhersage ist schlecht»."),
          c("¿Qué le propone Nina?", ["Ir a una exposición en el museo", "Ir al cine", "Quedarse en casa", "Ir de compras"], "«Ausstellung im Stadtmuseum»."),
          tf("La exposición sigue abierta después del domingo.", false, "«nur noch bis Sonntag geöffnet»."),
          fi("¿Cuánto cuesta la entrada para estudiantes, en euros?", ["5", "fünf"], "«für Studenten nur fünf»."),
          c("¿Dónde se encuentran?", ["Frente al museo, a las tres", "En el café, a las cuatro", "En la estación", "En casa de Nina"], "«um drei Uhr vor dem Museum»."),
          c("¿Qué hará Tim el domingo si mejora el clima?", ["Irá a caminar", "Irá al museo otra vez", "Se quedará en casa", "Visitará a su hermana"], "«gehe ich trotzdem noch wandern»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un comentario en el sitio de tu ciudad: ¿debería la ciudad cerrar una calle del centro a los autos los fines de semana? Dá tu opinión con dos argumentos y un ejemplo.",
      focus: ["klare Meinung", "zwei Argumente mit weil / denn / deshalb", "ein Beispiel"],
      minSentences: 6,
      hint: "Postura, dos argumentos con conectores, un ejemplo y cierre.",
    },
  },
  {
    id: "b2-4",
    level: "B2",
    title: "Simulacro B2 · 4",
    lesen: [
      {
        title: "Die Vier-Tage-Woche auf dem Prüfstand",
        text: [
          "Seit einigen Jahren erproben Unternehmen in mehreren Ländern die Vier-Tage-Woche bei gleichem Lohn. Die ersten Ergebnisse stimmen viele Befürworter zuversichtlich: Die Beschäftigten melden weniger Stress, weniger Krankheitstage und eine höhere Zufriedenheit. Etliche Firmen berichten zudem, dass die Produktivität kaum gesunken, in einzelnen Fällen sogar gestiegen sei, weil Besprechungen gekürzt und Abläufe gestrafft wurden.",
          "Kritiker halten dem entgegen, dass sich die Ergebnisse nicht beliebig übertragen lassen. In Büros mit klar planbaren Aufgaben sei die verkürzte Woche leichter umzusetzen als in Krankenhäusern, Schulen oder im Handwerk, wo Anwesenheit unmittelbar zur Leistung gehört. Dort bedeute eine kürzere Woche entweder zusätzliches Personal oder längere Arbeitstage, was die erhoffte Entlastung wieder aufzehren könne. Zudem fürchten manche Arbeitgeber höhere Kosten, die sie an Kunden weitergeben müssten.",
          "Arbeitsforscher raten deshalb zu differenzierten Lösungen. Statt einer starren Vorgabe für alle könne man flexible Modelle erproben, bei denen Beschäftigte die Arbeitszeit in Absprache mit dem Team verteilen. Entscheidend sei, die Ergebnisse systematisch zu messen: nicht nur die Produktivität, sondern auch Gesundheit, Zufriedenheit und Kundenservice. Erst auf dieser Grundlage lasse sich seriös beurteilen, ob die Vier-Tage-Woche eine Ausnahme für bestimmte Branchen oder ein Modell für die Breite sein kann.",
        ],
        questions: [
          c("¿Qué informan los empleados en las primeras pruebas?", ["Menos estrés y menos días de enfermedad", "Más estrés", "Más horas extras", "Menor salario"], "«weniger Stress, weniger Krankheitstage»."),
          c("¿Por qué la productividad casi no bajó en algunas empresas?", ["Se acortaron reuniones y se agilizaron procesos", "Se contrató más gente", "Se bajaron los objetivos", "Se pagó más"], "«Besprechungen gekürzt und Abläufe gestrafft»."),
          tf("Según los críticos, la semana corta es igual de fácil en todos los sectores.", false, "«lassen sich nicht beliebig übertragen»."),
          c("¿Qué ocurriría en hospitales o escuelas con una semana más corta?", ["Haría falta más personal o jornadas más largas", "Nada cambiaría", "Se cerrarían", "Bajarían los costos"], "«zusätzliches Personal oder längere Arbeitstage»."),
          c("¿Qué temen algunos empleadores?", ["Costos más altos que pasarían a los clientes", "Perder clientes", "Menos personal", "Más reclamos"], "«höhere Kosten … an Kunden weitergeben»."),
          c("¿Qué proponen los investigadores?", ["Modelos flexibles y medir los resultados con criterios amplios", "Prohibir el modelo", "Imponerlo a todos", "Esperar diez años"], "«flexible Modelle … systematisch zu messen»."),
          tf("Los expertos piden medir solo la productividad.", false, "«nicht nur die Produktivität»."),
          c("¿Qué se podrá evaluar con esos datos?", ["Si es una excepción sectorial o un modelo general", "Cuánto cuesta cada empleado", "Si hay que subir salarios", "Cuándo hacer vacaciones"], "«Ausnahme … oder ein Modell für die Breite»."),
        ],
      },
      {
        title: "Künstliche Intelligenz in der Schule",
        text: [
          "Sprachmodelle schreiben Aufsätze, lösen Matheaufgaben und erklären Geschichtsdaten. Für Lehrkräfte stellt sich die Frage, wie sie damit umgehen sollen. Verbote erscheinen wenig aussichtsreich, denn die Programme sind auf jedem Handy verfügbar. Manche Schulen setzen deshalb darauf, die Aufgaben zu verändern: weniger Reproduktion von Wissen, mehr Begründen, Vergleichen und Bewerten, also Tätigkeiten, bei denen eine Maschine allein nicht genügt.",
          "Skeptiker weisen darauf hin, dass Lernende ohne eigenes Üben kaum Fertigkeiten aufbauen. Wer sich jeden Text vorformulieren lasse, verliere die Fähigkeit, Gedanken selbst zu ordnen. Befürworter entgegnen, dass sich dieser Effekt vermeiden lasse, wenn die Programme als Gesprächspartner genutzt werden, die Fragen stellen und Fehler aufzeigen. Einig sind sich beide Seiten darin, dass Schülerinnen und Schüler lernen müssen, Antworten kritisch zu prüfen, da Sprachmodelle gelegentlich überzeugend klingende Fehler produzieren.",
        ],
        questions: [
          c("¿Por qué las prohibiciones parecen poco prometedoras?", ["Los programas están en cualquier celular", "Son ilegales", "Son caros", "Los docentes los aprueban"], "«auf jedem Handy verfügbar»."),
          c("¿Qué cambian algunas escuelas?", ["Las tareas: menos reproducir, más fundamentar y comparar", "Los horarios", "Los libros", "Los exámenes orales"], "«Aufgaben zu verändern»."),
          tf("Los escépticos creen que sin práctica propia no se desarrollan habilidades.", true, "«ohne eigenes Üben kaum Fertigkeiten»."),
          c("¿En qué coinciden ambas posturas?", ["En que hay que aprender a verificar las respuestas", "En que hay que prohibir la herramienta", "En que reemplaza a los docentes", "En que nunca se equivoca"], "«Antworten kritisch zu prüfen»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Interview: Digitale Kompetenz",
        setting: "Una moderadora conversa con un pedagogo sobre educación digital",
        lines: [
          { who: "f", name: "Moderatorin", de: "Herr Professor Brandt, Kinder wachsen heute mit Bildschirmen auf. Müssen Schulen darauf reagieren?" },
          { who: "m", name: "Prof. Brandt", de: "Unbedingt, aber nicht mit mehr Geräten, sondern mit einem klaren pädagogischen Konzept. Ein Tablet allein verbessert den Unterricht nicht." },
          { who: "f", name: "Moderatorin", de: "Was sollten Kinder denn konkret lernen?" },
          { who: "m", name: "Prof. Brandt", de: "Erstens, Quellen zu bewerten: Woher kommt eine Information, wer hat sie veröffentlicht, mit welcher Absicht? Zweitens, Daten zu schützen. Und drittens, Maß zu halten." },
          { who: "f", name: "Moderatorin", de: "Wie erreicht man Letzteres bei Zehnjährigen?" },
          { who: "m", name: "Prof. Brandt", de: "Vor allem durch Vorbilder. Wenn Erwachsene beim Essen ständig aufs Handy schauen, helfen noch so gute Regeln wenig." },
          { who: "f", name: "Moderatorin", de: "Manche fordern ein Handyverbot bis zum Alter von vierzehn Jahren." },
          { who: "m", name: "Prof. Brandt", de: "Das ist gut gemeint, aber schwer durchsetzbar. Besser sind altersgerechte Regeln und gemeinsame Absprachen in Familie und Schule." },
          { who: "f", name: "Moderatorin", de: "Und was sagen Sie Eltern, die sich überfordert fühlen?" },
          { who: "m", name: "Prof. Brandt", de: "Dass sie nicht alles wissen müssen. Wichtig ist, im Gespräch zu bleiben und Interesse zu zeigen, statt nur zu kontrollieren." },
        ],
        questions: [
          c("¿Qué dice sobre los dispositivos en la escuela?", ["Un tablet solo no mejora la clase; hace falta un concepto pedagógico", "Hacen falta más aparatos", "Hay que eliminarlos", "Mejoran todo"], "«Ein Tablet allein verbessert den Unterricht nicht»."),
          c("¿Qué es lo primero que deberían aprender los chicos?", ["Evaluar las fuentes", "Programar", "Escribir rápido", "Usar redes"], "«Quellen zu bewerten»."),
          c("¿Cómo se enseña a moderar el uso?", ["Sobre todo con el ejemplo de los adultos", "Con castigos", "Con aplicaciones de control", "Con exámenes"], "«durch Vorbilder»."),
          tf("El profesor apoya una prohibición general del celular hasta los 14 años.", false, "«gut gemeint, aber schwer durchsetzbar»."),
          c("¿Qué prefiere en lugar de una prohibición?", ["Reglas adecuadas a la edad y acuerdos compartidos", "Ninguna regla", "Una ley nacional", "Controles estrictos"], "«altersgerechte Regeln und gemeinsame Absprachen»."),
          c("¿Qué consejo da a los padres desbordados?", ["Mantener el diálogo y mostrar interés", "Controlar todo", "Prohibir todo", "Delegar en la escuela"], "«im Gespräch zu bleiben»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí una carta de lectores: un diario publicó que en tu ciudad se quiere obligar a las empresas a ofrecer teletrabajo al menos dos días por semana. Presentá tu postura, discutí ventajas y riesgos y proponé una solución equilibrada.",
      focus: ["klare These in der Einleitung", "Abwägung von Vor- und Nachteilen", "Gegenargument mit Entkräftung", "konkreter Lösungsvorschlag (Konjunktiv II, Passiv)"],
      minSentences: 10,
      hint: "Tesis, razones, objeción con respuesta y propuesta final; variá las estructuras.",
    },
  },
  {
    id: "b2-5",
    level: "B2",
    title: "Simulacro B2 · 5",
    lesen: [
      {
        title: "Wer zahlt für den Klimaschutz?",
        text: [
          "Dass der Ausstoß von Treibhausgasen sinken muss, bestreitet in der Debatte kaum noch jemand. Umstritten ist vielmehr, wer die Kosten trägt. Eine CO2-Abgabe auf Heizöl, Benzin und Gas verteuert das Leben für alle, trifft aber Haushalte mit geringem Einkommen besonders hart, weil sie einen größeren Teil ihres Geldes für Energie ausgeben. Viele Ökonomen empfehlen daher, die Einnahmen an die Bürger zurückzugeben, etwa als pauschale Pro-Kopf-Auszahlung.",
          "Das Argument lautet: Wer wenig verbraucht, bekommt am Ende mehr zurück, als er bezahlt hat, und hat zugleich einen Anreiz, sparsam zu bleiben. Kritiker wenden ein, dass eine solche Rückzahlung die Lenkungswirkung abschwäche, weil das Geld ja wieder in den Konsum fließen könne. Außerdem seien nicht alle Betroffenen gleich: Wer auf dem Land ohne Bus und Bahn lebe, könne dem höheren Preis kaum ausweichen und bekomme dennoch nur den Durchschnittsbetrag.",
          "Eine zweite Frage betrifft die Wirtschaft. Industriebetriebe, die im internationalen Wettbewerb stehen, warnen vor einer Abwanderung, wenn die Energiekosten hierzulande stärker steigen als anderswo. Als Antwort wird ein Ausgleich an den Grenzen diskutiert, bei dem importierte Waren nach ihrem CO2-Gehalt belastet würden. Das wäre allerdings verwaltungsaufwendig und könnte Handelsstreitigkeiten auslösen. Ein Patentrezept gibt es offenbar nicht; wahrscheinlich wird es auf eine Kombination mehrerer Instrumente hinauslaufen.",
        ],
        questions: [
          c("¿Sobre qué se discute realmente en el debate?", ["Quién paga los costos", "Si hay que reducir emisiones", "Si el clima cambia", "Qué gas se usa"], "«Umstritten ist … wer die Kosten trägt»."),
          c("¿Por qué afecta más a hogares de bajos ingresos?", ["Gastan una parte mayor de su dinero en energía", "Consumen más", "Tienen casas más grandes", "No reciben ayuda"], "«größeren Teil ihres Geldes für Energie»."),
          c("¿Qué recomiendan muchos economistas?", ["Devolver lo recaudado a los ciudadanos con un pago por persona", "Eliminar el impuesto", "Subirlo", "Dárselo a las empresas"], "«Pro-Kopf-Auszahlung»."),
          tf("Con ese sistema, quien consume poco puede recibir más de lo que pagó.", true, "«bekommt am Ende mehr zurück»."),
          c("¿Qué objetan los críticos de la devolución?", ["Debilita el efecto orientador porque el dinero vuelve al consumo", "Es muy cara", "Es injusta con los ricos", "Es ilegal"], "«Lenkungswirkung abschwäche»."),
          c("¿Por qué el campo es un caso especial?", ["Sin transporte público es difícil evitar el aumento", "Hay menos ingresos", "Hay más impuestos", "Hay menos energía"], "«ohne Bus und Bahn … kaum ausweichen»."),
          c("¿Qué temen las empresas industriales?", ["Que la producción se traslade al exterior", "Quedarse sin clientes", "Subas salariales", "Más burocracia"], "«Abwanderung»."),
          tf("El texto concluye que existe una solución sencilla.", false, "«Ein Patentrezept gibt es offenbar nicht»."),
        ],
      },
      {
        title: "Bürgerbeteiligung in der Stadtplanung",
        text: [
          "Immer mehr Städte binden ihre Einwohner in Planungsentscheidungen ein, sei es durch Versammlungen, Online-Umfragen oder sogenannte Bürgerräte, deren Mitglieder per Los bestimmt werden. Der Vorteil liegt auf der Hand: Entscheidungen, die gemeinsam erarbeitet wurden, finden meist breitere Akzeptanz, und lokales Wissen fließt in die Planung ein.",
          "Dem stehen Einwände gegenüber. Wer sich beteiligt, ist oft nicht repräsentativ: Meist melden sich besser gebildete, ältere und besonders betroffene Anwohner, während Jüngere oder Menschen mit wenig Zeit fehlen. Zudem verlängern Beteiligungsverfahren die Planung. Gelingen können sie nur, wenn von Anfang an klar ist, worüber tatsächlich entschieden wird und was die Verwaltung mit den Ergebnissen macht; sonst wächst die Enttäuschung statt des Vertrauens.",
        ],
        questions: [
          c("¿Cómo se eligen los miembros de los consejos ciudadanos?", ["Por sorteo", "Por voto", "Por mérito", "Por designación"], "«per Los bestimmt»."),
          c("¿Qué ventaja se menciona?", ["Mayor aceptación y conocimiento local", "Menores costos", "Planificación más rápida", "Menos reuniones"], "«breitere Akzeptanz … lokales Wissen»."),
          tf("Los participantes suelen representar a toda la población.", false, "«oft nicht repräsentativ»."),
          c("¿Qué condición es necesaria para que funcione?", ["Que quede claro qué se decide y qué hará la administración con los resultados", "Que participe todo el mundo", "Que no haya críticas", "Que sea online"], "«klar … worüber … entschieden wird»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Podiumsdiskussion: Wohnraum",
        setting: "Una moderadora debate con una arquitecta sobre la escasez de vivienda",
        lines: [
          { who: "f", name: "Moderatorin", de: "Herr Lorenz, Wohnraum ist in vielen Städten knapp. Wo liegt Ihrer Ansicht nach das Kernproblem?" },
          { who: "m", name: "Herr Lorenz", de: "Als Stadtplaner sehe ich das Kernproblem darin, dass zu wenig gebaut wird, wo die Nachfrage am größten ist, nämlich in den Zentren." },
          { who: "f", name: "Moderatorin", de: "Woran liegt das?" },
          { who: "m", name: "Herr Lorenz", de: "An Grundstückspreisen, langen Genehmigungsverfahren und zum Teil an Widerstand der Nachbarschaft gegen höhere Gebäude." },
          { who: "f", name: "Moderatorin", de: "Würden Sie also Vorschriften lockern?" },
          { who: "m", name: "Herr Lorenz", de: "Teilweise. Man könnte Abstandsregeln überprüfen und Dachgeschosse leichter ausbauen lassen. Bei Brandschutz und Energieeffizienz würde ich aber keine Abstriche machen." },
          { who: "f", name: "Moderatorin", de: "Und was ist mit Neubauten am Stadtrand?" },
          { who: "m", name: "Herr Lorenz", de: "Sie lösen das Problem nicht, wenn Verkehrsanbindung und Infrastruktur fehlen. Dann entstehen Schlafstädte, und die Pendler stehen im Stau." },
          { who: "f", name: "Moderatorin", de: "Wie bewerten Sie Mietobergrenzen?" },
          { who: "m", name: "Herr Lorenz", de: "Als kurzfristige Entlastung vertretbar, als Dauerlösung nicht. Entscheidend ist ein größeres Angebot." },
        ],
        questions: [
          c("¿Cuál es el problema central según Herr Lorenz?", ["Se construye poco donde la demanda es mayor", "Hay demasiadas viviendas vacías", "Los alquileres son bajos", "No hay arquitectos"], "«zu wenig gebaut, wo die Nachfrage am größten ist»."),
          c("¿Qué causas menciona?", ["Precios del suelo, trámites largos y resistencia vecinal", "La falta de materiales", "El clima", "Los impuestos"], "«Grundstückspreisen, … Genehmigungsverfahren … Widerstand»."),
          tf("Propone flexibilizar también las normas de protección contra incendios.", false, "«Bei Brandschutz … keine Abstriche»."),
          c("¿Qué problema traen las construcciones en las afueras sin infraestructura?", ["Ciudades dormitorio y tránsito", "Mayores alquileres", "Falta de espacio", "Ruido"], "«Schlafstädte … Stau»."),
          c("¿Cómo valora los topes a los alquileres?", ["Aceptables a corto plazo, no como solución permanente", "Excelentes siempre", "Inútiles", "Perjudiciales siempre"], "«kurzfristige Entlastung vertretbar»."),
          c("¿Qué considera decisivo?", ["Una mayor oferta de viviendas", "Más controles", "Menos impuestos", "Más vigilancia"], "«ein größeres Angebot»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un artículo de opinión: tu municipio quiere limitar el alquiler turístico de corta duración para recuperar viviendas para residentes. Presentá tu postura, evaluá ventajas y efectos secundarios y proponé una regulación equilibrada.",
      focus: ["klare These", "Abwägung von Interessen", "Gegenargument mit Entkräftung", "konkreter Vorschlag (Konjunktiv II, Passiv, Nominalstil)"],
      minSentences: 10,
      hint: "Tesis, argumentos, objeción con respuesta y propuesta; cuidá la variedad de estructuras.",
    },
  },
];
