// Simulacros B1 (6) y B2 (6): lectura, escucha y escritura con textos propios (no son materiales oficiales).
// La respuesta correcta va primera en `c`; la pantalla mezcla las opciones.

import type { ListenQuestion } from "../curriculum.ts";
import type { Exam } from "./exams.ts";

const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const EXAMS_BX: Exam[] = [
  {
    id: "b1-6",
    level: "B1",
    title: "Simulacro B1 · 6",
    lesen: [
      {
        title: "Ein Jahr ohne Auto",
        text: [
          "Vor einem Jahr hat Familie Berger ihr Auto verkauft. Die Entscheidung fiel ihnen nicht leicht, denn sie wohnen am Stadtrand und die Kinder gehen in zwei verschiedene Schulen. Aber das Auto stand die meiste Zeit vor dem Haus, und die Versicherung kostete jeden Monat mehr.",
          "Heute fahren die Eltern mit dem Rad zur Arbeit, die Kinder nehmen den Bus. Für große Einkäufe leihen sie sich bei Bedarf ein Auto von einem Verleih in der Nähe. Das kommt etwa zweimal im Monat vor. Insgesamt sparen sie nach eigenen Angaben rund dreihundert Euro im Monat.",
          "Vater Berger gibt zu, dass der Winter anstrengend war. Wenn es früh dunkel wird und regnet, fährt man nicht gern Fahrrad. Trotzdem möchte die Familie nicht zurück: Sie fühlen sich fitter, und die Kinder sind selbständiger geworden.",
        ],
        questions: [
          c("¿Por qué vendieron el auto?", ["Casi siempre estaba parado y el seguro costaba cada vez más", "Se rompió", "Se mudaron al centro", "Les robaron"], "«stand die meiste Zeit vor dem Haus»."),
          c("¿Cómo van ahora los padres al trabajo?", ["En bicicleta", "En auto compartido", "En tren", "A pie"], "«mit dem Rad zur Arbeit»."),
          fi("¿Cuántas veces por mes alquilan un auto, aproximadamente?", ["2", "zwei", "zweimal"], "«etwa zweimal im Monat»."),
          fi("¿Cuántos euros ahorran por mes, aproximadamente?", ["300", "dreihundert"], "«rund dreihundert Euro im Monat»."),
          tf("Para el padre, el invierno fue fácil.", false, "«der Winter anstrengend war»."),
          c("¿Qué mejoró según la familia?", ["Se sienten más en forma y los chicos son más independientes", "Tienen más tiempo", "Ganan más plata", "Viven más cerca"], "«fitter, und die Kinder sind selbständiger»."),
        ],
      },
      {
        title: "Eine E-Mail an den Vermieter",
        text: [
          "Sehr geehrter Herr Kramer, ich schreibe Ihnen, weil in meiner Wohnung seit zwei Wochen der Wasserhahn in der Küche tropft. Ich habe schon versucht, ihn selbst zu reparieren, aber leider ohne Erfolg. Das Wasser läuft auch nachts, und die Rechnung wird dadurch höher.",
          "Außerdem funktioniert die Steckdose im Wohnzimmer nicht mehr. Wenn es möglich ist, würde ich gern einen Handwerker einladen, der beide Probleme an einem Tag löst. Ich bin am Dienstag und Donnerstag nach siebzehn Uhr zu Hause. Bitte geben Sie mir Bescheid, welcher Termin Ihnen passt. Mit freundlichen Grüßen, Anna Costa",
        ],
        questions: [
          c("¿Qué problema hay en la cocina?", ["La canilla gotea", "No hay luz", "La heladera no enfría", "El horno no funciona"], "«der Wasserhahn in der Küche tropft»."),
          tf("Anna logró arreglar la canilla sola.", false, "«ohne Erfolg»."),
          c("¿Qué otro problema menciona?", ["Un enchufe no funciona", "Falta calefacción", "Hay humedad", "La puerta no cierra"], "«die Steckdose im Wohnzimmer nicht mehr»."),
          c("¿Cuándo está en casa?", ["Martes y jueves después de las cinco", "Lunes por la mañana", "Los fines de semana", "Todo el día"], "«am Dienstag und Donnerstag nach siebzehn Uhr»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Ein Gespräch über das Wochenende",
        setting: "Zwei Kollegen sprechen am Montag über das Wochenende",
        lines: [
          { who: "f", name: "Nina", de: "Hallo Tom! Du siehst gut erholt aus. Wie war dein Wochenende?" },
          { who: "m", name: "Tom", de: "Sehr schön. Wir sind am Samstag in die Berge gefahren, obwohl der Wetterbericht Regen angekündigt hatte." },
          { who: "f", name: "Nina", de: "Und? Hat es geregnet?" },
          { who: "m", name: "Tom", de: "Nur am Vormittag. Als wir oben waren, kam die Sonne heraus, und wir konnten auf dem Gipfel essen." },
          { who: "f", name: "Nina", de: "Wie schön! Ich habe das ganze Wochenende zu Hause gearbeitet. Ich musste einen Bericht fertig schreiben." },
          { who: "m", name: "Tom", de: "Schon wieder? Du solltest wirklich mehr Pausen machen. An deiner Stelle würde ich nächstes Wochenende auch rausfahren." },
          { who: "f", name: "Nina", de: "Vielleicht. Wenn ich Zeit hätte, würde ich sofort mitkommen. Aber der Chef erwartet den Bericht bis Mittwoch." },
          { who: "m", name: "Tom", de: "Dann gib ihn früher ab, damit du frei hast. Ich fahre am Samstag um acht los." },
          { who: "f", name: "Nina", de: "Gut, ich überlege es mir. Schick mir bitte die genaue Uhrzeit." },
          { who: "m", name: "Tom", de: "Mach ich. Und bring Wanderschuhe mit, nicht diese Sandalen!" },
        ],
        questions: [
          c("¿Adónde fue Tom el sábado?", ["A la montaña", "Al lago", "A la ciudad", "Al campo"], "«in die Berge gefahren»."),
          tf("Llovió todo el día.", false, "«Nur am Vormittag»."),
          c("¿Qué hizo Nina el fin de semana?", ["Trabajó en un informe", "Salió de excursión", "Visitó a su familia", "Descansó"], "«einen Bericht fertig schreiben»."),
          c("¿Hasta cuándo tiene que entregar el informe?", ["Hasta el miércoles", "Hasta el viernes", "Hasta el lunes", "Hasta mañana"], "«bis Mittwoch»."),
          c("¿A qué hora sale Tom el sábado?", ["A las ocho", "A las siete", "A las nueve", "A las diez"], "«um acht los»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un mail a un amigo alemán: contale que te mudaste a una ciudad nueva por trabajo. Describí qué te gusta y qué no, qué te falta de tu ciudad anterior y invitalo a visitarte. Usá por lo menos un «obwohl», un «weil» y un condicional.",
      focus: ["informelle Anrede und Schluss", "obwohl / weil richtig verwendet", "Konjunktiv II (Wenn du kämst, würde ich …)", "Einladung mit Vorschlag"],
      minSentences: 8,
      hint: "Ich bin umgezogen, weil … Obwohl die Stadt schön ist, vermisse ich … Wenn du Zeit hättest, könntest du …",
    },
  },
  {
    id: "b2-6",
    level: "B2",
    title: "Simulacro B2 · 6",
    lesen: [
      {
        title: "Wohnen in der Stadt: ein knappes Gut",
        text: [
          "In den meisten deutschen Großstädten sind die Mieten in den vergangenen zehn Jahren deutlich gestiegen. Als Ursachen nennen Fachleute vor allem den Zuzug, aber auch die geringe Bautätigkeit: Obwohl die Nachfrage seit Jahren wächst, werden weniger Wohnungen gebaut, als nötig wären. Genehmigungsverfahren dauern lange, und Bauland ist knapp.",
          "Die Politik reagiert mit Mietbegrenzungen und Förderprogrammen. Befürworter argumentieren, dass solche Maßnahmen Menschen mit geringem Einkommen schützen. Kritiker wenden ein, dass Preisgrenzen den Neubau eher bremsen, weil sich Investitionen weniger lohnen. Zudem könne es passieren, dass Eigentümer ihre Wohnungen gar nicht mehr vermieten.",
          "Einig sind sich beide Seiten darin, dass vor allem mehr Wohnraum nötig ist. Strittig bleibt, ob der Staat selbst bauen oder lieber private Bauherren unterstützen sollte. Ein Kompromiss könnte darin bestehen, Verfahren zu beschleunigen und gleichzeitig verbindliche Anteile für günstigen Wohnraum festzulegen.",
        ],
        questions: [
          c("¿Qué causas mencionan los expertos para el aumento de los alquileres?", ["La llegada de gente nueva y la poca construcción", "La inflación únicamente", "La baja de salarios", "Los turistas"], "«den Zuzug, aber auch die geringe Bautätigkeit»."),
          c("¿Qué dificulta construir más?", ["Trámites largos y poco terreno", "Falta de albañiles", "Leyes ambientales", "Materiales caros"], "«Genehmigungsverfahren dauern lange, und Bauland ist knapp»."),
          tf("Los defensores de los límites dicen que protegen a quienes tienen ingresos bajos.", true, "«Menschen mit geringem Einkommen schützen»."),
          c("¿Qué objeción plantean los críticos?", ["Los topes frenan la construcción nueva", "Los topes son ilegales", "Los alquileres bajan demasiado", "Los topes cuestan mucho al Estado"], "«Preisgrenzen den Neubau eher bremsen»."),
          c("¿En qué coinciden ambas posturas?", ["En que hace falta más vivienda", "En que hay que prohibir alquilar", "En que el Estado no debe intervenir", "En que los alquileres deben subir"], "«mehr Wohnraum nötig ist»."),
          c("¿Qué solución intermedia se propone?", ["Acelerar trámites y fijar cuotas de vivienda económica", "Construir solo vivienda estatal", "Eliminar los topes", "Subir los impuestos"], "«Verfahren zu beschleunigen»."),
        ],
      },
      {
        title: "Der Wert des Ehrenamts",
        text: [
          "Rund ein Drittel der Menschen in Deutschland engagiert sich ehrenamtlich: im Sportverein, bei der Feuerwehr, in der Flüchtlingshilfe oder in der Nachbarschaft. Würde man diese Arbeit bezahlen müssen, wären die Kosten enorm. Dennoch klagen viele Vereine, dass es immer schwieriger werde, Nachwuchs zu finden.",
          "Als Gründe werden unter anderem die zunehmende Berufstätigkeit und die höhere Mobilität genannt. Wer häufig umzieht, bindet sich seltener an einen Verein. Hinzu kommt, dass viele Jüngere lieber kurzfristige Projekte unterstützen, statt sich dauerhaft zu verpflichten.",
          "Einige Gemeinden versuchen gegenzusteuern, indem sie Engagement stärker würdigen, etwa durch Ehrenamtskarten mit Vergünstigungen. Ob dies genügt, ist umstritten. Soziologen betonen, dass Anerkennung wichtiger sei als Geld: Menschen engagieren sich vor allem dann, wenn sie spüren, dass ihr Beitrag gebraucht wird.",
        ],
        questions: [
          c("¿Qué fracción de las personas hace trabajo voluntario?", ["Un tercio", "La mitad", "Un décimo", "Un cuarto"], "«ein Drittel der Menschen»."),
          c("¿De qué se quejan muchos clubes?", ["De que cuesta encontrar relevo", "De falta de dinero", "De mala fama", "De demasiadas reglas"], "«Nachwuchs zu finden»."),
          c("¿Qué razones se mencionan?", ["Más trabajo y mayor movilidad", "Menos tiempo libre únicamente", "Falta de interés en deportes", "Leyes nuevas"], "«Berufstätigkeit und die höhere Mobilität»."),
          tf("Muchos jóvenes prefieren proyectos cortos a compromisos permanentes.", true, "«kurzfristige Projekte»."),
        ],
      },
    ],
    hoeren: [
      {
        title: "Interview: Mehrsprachigkeit",
        setting: "Una periodista entrevista a una lingüista sobre el aprendizaje de idiomas",
        lines: [
          { who: "f", name: "Moderatorin", de: "Frau Dr. Keller, viele Eltern fragen sich, ob zwei Sprachen Kinder überfordern. Was sagen Sie dazu?" },
          { who: "m", name: "Dr. Keller", de: "Das ist ein weit verbreiteter Mythos. Kinder können mehrere Sprachen gleichzeitig lernen, ohne dass ihre Entwicklung darunter leidet." },
          { who: "f", name: "Moderatorin", de: "Heißt das, dass es nie zu spät ist, eine Sprache zu lernen?" },
          { who: "m", name: "Dr. Keller", de: "Nicht ganz. Kinder haben beim Aussprechen Vorteile, Erwachsene dafür beim systematischen Lernen. Wichtig ist vor allem regelmäßiger Kontakt zur Sprache." },
          { who: "f", name: "Moderatorin", de: "Was raten Sie Eltern, die zu Hause eine andere Sprache sprechen als die Umgebung?" },
          { who: "m", name: "Dr. Keller", de: "Dass sie ruhig bei ihrer Muttersprache bleiben. Wer mit Kindern in einer Sprache spricht, in der er sich unsicher fühlt, gibt weniger Wortschatz weiter." },
          { who: "f", name: "Moderatorin", de: "Und wie lange dauert es, bis ein Erwachsener eine Fremdsprache fließend spricht?" },
          { who: "m", name: "Dr. Keller", de: "Das hängt von der Motivation ab, aber mit zwei bis drei Jahren intensiver Praxis kommen viele zu einem guten Niveau." },
          { who: "f", name: "Moderatorin", de: "Praxis heißt also nicht nur Grammatik?" },
          { who: "m", name: "Dr. Keller", de: "Genau. Wer nur Regeln lernt, spricht später kaum. Man muss die Sprache hören, lesen und vor allem benutzen, auch wenn man Fehler macht." },
        ],
        questions: [
          c("¿Qué dice sobre el mito de la sobrecarga?", ["Que es un mito: los chicos aprenden varios idiomas sin problema", "Que es verdad", "Que depende de la escuela", "Que solo vale para adultos"], "«weit verbreiteter Mythos»."),
          c("¿Qué ventaja tienen los niños?", ["La pronunciación", "La gramática", "La escritura", "El vocabulario"], "«beim Aussprechen Vorteile»."),
          c("¿Qué aconseja a los padres que hablan otra lengua en casa?", ["Mantener su lengua materna", "Hablar solo el idioma local", "Mezclar idiomas", "Callar"], "«bei ihrer Muttersprache bleiben»."),
          c("¿Por qué no conviene hablar en un idioma que uno domina poco?", ["Se transmite menos vocabulario", "Es ilegal", "Cansa a los niños", "Causa errores graves"], "«gibt weniger Wortschatz weiter»."),
          fi("¿Cuántos años de práctica intensa mencionan como mínimo?", ["2", "zwei"], "«zwei bis drei Jahren»."),
          tf("La investigadora piensa que alcanza con aprender reglas.", false, "«Wer nur Regeln lernt, spricht später kaum»."),
        ],
      },
    ],
    schreiben: {
      prompt: "Escribí un comentario para un foro: una ciudad quiere prohibir los autos en el centro los fines de semana. Presentá tu postura, discutí argumentos a favor y en contra, respondé a una objeción y proponé una solución intermedia. Usá conectores como «zwar … aber», «dennoch» y «sofern», y una forma de pasivo.",
      focus: ["klare These in der Einleitung", "Pro- und Kontra-Argumente mit Konnektoren (zwar … aber, dennoch, sofern)", "Passiv oder Passiversatz", "Kompromissvorschlag im Schluss"],
      minSentences: 10,
      hint: "Tesis, argumentos, objeción con respuesta y propuesta final; variá los conectores y usá al menos un pasivo.",
    },
  },
];
