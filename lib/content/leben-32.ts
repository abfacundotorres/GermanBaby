// B2: trabajo remoto, choque cultural, sistema de salud, educación.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("homeoffice-b2", "Trabajo remoto: pros y contras", "🏠", "B2", "Argumentar a favor y en contra del trabajo desde casa.", [
    lesson("b2-ho-abwaegen", "Ventajas y límites", "Ponderar concentración, flexibilidad y contacto personal.", "⚖️", [
      v("Im Homeoffice kann ich konzentrierter arbeiten.", "En casa puedo trabajar con más concentración.", "🏠", "Im Homeoffice kann ich konzentrierter arbeiten. Niemand unterbricht mich.", "En casa puedo trabajar con más concentración. Nadie me interrumpe."),
      v("Die Grenze zwischen Arbeit und Freizeit verschwimmt.", "El límite entre trabajo y tiempo libre se desdibuja.", "🌫️", "Die Grenze zwischen Arbeit und Freizeit verschwimmt. Das belastet viele.", "El límite entre trabajo y tiempo libre se desdibuja. Eso agobia a muchos."),
      v("Viele Firmen setzen auf flexible Arbeitszeiten.", "Muchas empresas apuestan por horarios flexibles.", "🕐", "Viele Firmen setzen auf flexible Arbeitszeiten. Das erhöht die Zufriedenheit.", "Muchas empresas apuestan por horarios flexibles. Eso aumenta la satisfacción."),
      v("Der persönliche Kontakt kommt dabei zu kurz.", "El contacto personal queda relegado.", "🤝", "Der persönliche Kontakt kommt dabei zu kurz. Das merkt man im Team.", "El contacto personal queda relegado. Se nota en el equipo."),
      v("Es kommt darauf an, wie man sich organisiert.", "Depende de cómo uno se organice.", "🗂️", "Es kommt darauf an, wie man sich organisiert. Feste Rituale helfen.", "Depende de cómo uno se organice. Los rituales fijos ayudan."),
      v("Auf Dauer wirkt sich das auf die Teamkultur aus.", "A la larga eso influye en la cultura del equipo.", "🌱", "Auf Dauer wirkt sich das auf die Teamkultur aus. Man muss gegensteuern.", "A la larga eso influye en la cultura del equipo. Hay que contrarrestarlo."),
    ], [
      cz("Im Homeoffice kann ich ___ arbeiten.", "En casa puedo trabajar con más concentración.", ["konzentrierter", "blauer", "süßer", "leiser"], "konzentrierter", "Comparativo."),
      cz("Die Grenze zwischen Arbeit und Freizeit ___.", "El límite entre trabajo y tiempo libre se desdibuja.", ["verschwimmt", "singt", "kocht", "schläft"], "verschwimmt", "Se vuelve borroso."),
      cz("Viele Firmen ___ auf flexible Arbeitszeiten.", "Muchas empresas apuestan por horarios flexibles.", ["setzen", "essen", "waschen", "malen"], "setzen", "«setzen auf»."),
      cz("Der persönliche Kontakt kommt dabei zu ___.", "El contacto personal queda relegado.", ["kurz", "laut", "früh", "kalt"], "kurz", "Expresión fija."),
      { kind: "build", es: "Depende de cómo uno se organice", answer: "Es kommt darauf an, wie man sich organisiert", extra: ["Das", "kommen", "wer"] },
      { kind: "write", es: "Decí que en casa trabajás con más concentración.", references: ["Im Homeoffice kann ich konzentrierter arbeiten", "Zu Hause kann ich konzentrierter arbeiten"] },
      { kind: "dictation", de: "Die Grenze zwischen Arbeit und Freizeit verschwimmt", es: "El límite entre trabajo y tiempo libre se desdibuja" },
      { kind: "speak", de: "Auf Dauer wirkt sich das auf die Teamkultur aus", es: "A la larga eso influye en la cultura del equipo" },
    ], "En un debate", "Dos colegas discuten", [
      ["f", "Frau Dietz", "Im Homeoffice kann ich konzentrierter arbeiten. Aber die Grenze zwischen Arbeit und Freizeit verschwimmt.", "En casa puedo trabajar con más concentración. Pero el límite entre trabajo y tiempo libre se desdibuja."],
      ["m", "Herr Roth", "Der persönliche Kontakt kommt dabei zu kurz. Auf Dauer wirkt sich das auf die Teamkultur aus.", "El contacto personal queda relegado. A la larga eso influye en la cultura del equipo."],
      ["f", "Frau Dietz", "Es kommt darauf an, wie man sich organisiert.", "Depende de cómo uno se organice."],
      ["m", "Herr Roth", "Ja, flexible Arbeitszeiten sind ein großer Vorteil.", "Sí, los horarios flexibles son una gran ventaja."],
    ], [
      ch("¿Qué ventaja menciona Frau Dietz?", ["Más concentración", "Más reuniones", "Menos sueldo", "Más tráfico"], "«konzentrierter»"),
      ch("¿Qué pierde el equipo según Herr Roth?", ["Contacto personal", "Dinero", "Tiempo libre", "Oficinas"], "«persönliche Kontakt»"),
      tf("Ambos rechazan los horarios flexibles.", false, "«großer Vorteil»"),
    ], ["En debates B2 se pondera con «einerseits … andererseits» y con «es kommt darauf an, …»."], []),
  ], "Sos un/a colega alemán/a. Tratás de usted. Debatís con el usuario sobre el trabajo remoto: planteás ventajas y límites y le pedís su postura.", "Guten Tag! Wie sehen Sie das Thema Homeoffice?", "¡Buen día! ¿Cómo ve usted el tema del trabajo remoto?"),

  unit("kulturschock-b2", "Vivir en otro país", "🧳", "B2", "Contar la adaptación a una cultura distinta.", [
    lesson("b2-ks-anpassung", "Adaptarse a algo nuevo", "Hablar de desconcierto, costumbres y adaptación.", "🌍", [
      v("Ich war anfangs ziemlich überfordert.", "Al principio estaba bastante desbordado.", "😵", "Ich war anfangs ziemlich überfordert. Alles war neu.", "Al principio estaba bastante desbordado. Todo era nuevo."),
      v("Man muss sich an neue Gewohnheiten anpassen.", "Hay que adaptarse a nuevas costumbres.", "🔄", "Man muss sich an neue Gewohnheiten anpassen. Das braucht Zeit.", "Hay que adaptarse a nuevas costumbres. Eso lleva tiempo."),
      v("In meinem Heimatland ist das ganz anders.", "En mi país de origen eso es muy distinto.", "🏡", "In meinem Heimatland ist das ganz anders. Dort isst man später.", "En mi país de origen eso es muy distinto. Allá se come más tarde."),
      v("Die Pünktlichkeit hat hier einen hohen Stellenwert.", "La puntualidad tiene aquí un gran peso.", "⏰", "Die Pünktlichkeit hat hier einen hohen Stellenwert. Man sagt rechtzeitig ab.", "La puntualidad tiene aquí un gran peso. Se avisa a tiempo si no se va."),
      v("Mit der Zeit habe ich mich eingelebt.", "Con el tiempo me fui acostumbrando.", "🌤️", "Mit der Zeit habe ich mich eingelebt. Jetzt fühle ich mich wohl.", "Con el tiempo me fui acostumbrando. Ahora me siento cómodo."),
      v("Das war eine wertvolle Erfahrung für mich.", "Fue una experiencia valiosa para mí.", "💎", "Das war eine wertvolle Erfahrung für mich. Ich würde es wieder tun.", "Fue una experiencia valiosa para mí. Lo haría de nuevo."),
    ], [
      cz("Ich war anfangs ziemlich ___.", "Al principio estaba bastante desbordado.", ["überfordert", "gebacken", "gelaufen", "gemalt"], "überfordert", "Demasiado."),
      cz("Man muss sich an neue ___ anpassen.", "Hay que adaptarse a nuevas costumbres.", ["Gewohnheiten", "Gabeln", "Wolken", "Hunde"], "Gewohnheiten", "Costumbres."),
      cz("In meinem ___ ist das ganz anders.", "En mi país de origen eso es muy distinto.", ["Heimatland", "Löffel", "Fenster", "Schuh"], "Heimatland", "Tierra natal."),
      cz("Mit der Zeit habe ich mich ___.", "Con el tiempo me fui acostumbrando.", ["eingelebt", "eingekauft", "eingepackt", "eingeschlafen"], "eingelebt", "Ya me adapté."),
      { kind: "build", es: "La puntualidad tiene aquí un gran peso", answer: "Die Pünktlichkeit hat hier einen hohen Stellenwert", extra: ["Der", "haben", "niedrigen"] },
      { kind: "write", es: "Decí que al principio estabas desbordado.", references: ["Ich war anfangs ziemlich überfordert", "Am Anfang war ich ziemlich überfordert"] },
      { kind: "dictation", de: "Man muss sich an neue Gewohnheiten anpassen", es: "Hay que adaptarse a nuevas costumbres" },
      { kind: "speak", de: "Das war eine wertvolle Erfahrung für mich", es: "Fue una experiencia valiosa para mí" },
    ], "En un café", "Dos amigos conversan sobre mudarse al extranjero", [
      ["m", "Tom", "Ich war anfangs ziemlich überfordert. Man muss sich an neue Gewohnheiten anpassen.", "Al principio estaba bastante desbordado. Hay que adaptarse a nuevas costumbres."],
      ["f", "Lea", "In meinem Heimatland ist das ganz anders. Die Pünktlichkeit hat hier einen hohen Stellenwert.", "En mi país de origen eso es muy distinto. La puntualidad tiene aquí un gran peso."],
      ["m", "Tom", "Mit der Zeit habe ich mich eingelebt.", "Con el tiempo me fui acostumbrando."],
      ["f", "Lea", "Das war eine wertvolle Erfahrung für mich.", "Fue una experiencia valiosa para mí."],
    ], [
      ch("¿Cómo estaba Tom al principio?", ["Desbordado", "Aburrido", "Furioso", "Dormido"], "«überfordert»"),
      ch("¿Qué tiene gran peso para Lea?", ["La puntualidad", "La moda", "La música", "El clima"], "«Pünktlichkeit»"),
      tf("Tom sigue sin adaptarse.", false, "«eingelebt»"),
    ], ["«Sich einleben» describe el proceso de acostumbrarse a un lugar nuevo."], []),
  ], "Sos un/a amigo/a alemán/a que vivió en el extranjero. Tratás de usted. Preguntás al usuario cómo fue su adaptación a otro país y comparás costumbres.", "Hallo! Wie war es für Sie, in ein neues Land zu ziehen?", "¡Hola! ¿Cómo fue para usted mudarse a un país nuevo?"),

  unit("gesundheitswesen-b2", "El sistema de salud", "🏥", "B2", "Debatir problemas y reformas del sistema sanitario.", [
    lesson("b2-gw-reform", "Críticas y reformas", "Describir problemas del sistema y proponer cambios.", "📊", [
      v("Das Gesundheitssystem steht unter Druck.", "El sistema de salud está bajo presión.", "🏥", "Das Gesundheitssystem steht unter Druck. Die Bevölkerung wird älter.", "El sistema de salud está bajo presión. La población envejece."),
      v("Die Wartezeiten sind teilweise sehr lang.", "Las esperas son en parte muy largas.", "⏳", "Die Wartezeiten sind teilweise sehr lang. Das frustriert Patienten.", "Las esperas son en parte muy largas. Eso frustra a los pacientes."),
      v("Eine Reform ist längst überfällig.", "Una reforma está pendiente desde hace tiempo.", "📜", "Eine Reform ist längst überfällig. Darüber sind sich viele einig.", "Una reforma está pendiente desde hace tiempo. Muchos coinciden."),
      v("Es fehlt vor allem an Pflegepersonal.", "Falta sobre todo personal de enfermería.", "👩‍⚕️", "Es fehlt vor allem an Pflegepersonal. Die Arbeit ist sehr anstrengend.", "Falta sobre todo personal de enfermería. El trabajo es muy agotador."),
      v("Die Kosten steigen von Jahr zu Jahr.", "Los costos suben año tras año.", "📈", "Die Kosten steigen von Jahr zu Jahr. Das muss jemand zahlen.", "Los costos suben año tras año. Alguien tiene que pagarlos."),
      v("Prävention könnte langfristig Geld sparen.", "La prevención podría ahorrar dinero a largo plazo.", "🛡️", "Prävention könnte langfristig Geld sparen. Das zeigen Studien.", "La prevención podría ahorrar dinero a largo plazo. Lo muestran estudios."),
    ], [
      cz("Das Gesundheitssystem steht unter ___.", "El sistema de salud está bajo presión.", ["Druck", "Wasser", "Strom", "Hand"], "Druck", "Presión."),
      cz("Die Wartezeiten sind teilweise sehr ___.", "Las esperas son en parte muy largas.", ["lang", "blau", "süß", "leise"], "lang", "No cortas."),
      cz("Eine Reform ist längst ___.", "Una reforma está pendiente desde hace tiempo.", ["überfällig", "überfahren", "überrascht", "überlegt"], "überfällig", "Debió hacerse antes."),
      cz("Es fehlt vor allem an ___.", "Falta sobre todo personal de enfermería.", ["Pflegepersonal", "Tomaten", "Wolken", "Gabeln"], "Pflegepersonal", "Cuidado de enfermos."),
      { kind: "build", es: "Los costos suben año tras año", answer: "Die Kosten steigen von Jahr zu Jahr", extra: ["Der", "steigt", "Monat"] },
      { kind: "write", es: "Decí que la prevención podría ahorrar dinero.", references: ["Prävention könnte langfristig Geld sparen", "Prävention könnte Geld sparen"] },
      { kind: "dictation", de: "Eine Reform ist längst überfällig", es: "Una reforma está pendiente desde hace tiempo" },
      { kind: "speak", de: "Das Gesundheitssystem steht unter Druck", es: "El sistema de salud está bajo presión" },
    ], "En una tertulia", "Una médica y un periodista", [
      ["f", "Dr. Lenz", "Das Gesundheitssystem steht unter Druck. Es fehlt vor allem an Pflegepersonal.", "El sistema de salud está bajo presión. Falta sobre todo personal de enfermería."],
      ["m", "Herr Roth", "Die Wartezeiten sind teilweise sehr lang. Eine Reform ist längst überfällig.", "Las esperas son en parte muy largas. Una reforma está pendiente desde hace tiempo."],
      ["f", "Dr. Lenz", "Prävention könnte langfristig Geld sparen.", "La prevención podría ahorrar dinero a largo plazo."],
      ["m", "Herr Roth", "Das sehe ich auch so.", "Estoy de acuerdo."],
    ], [
      ch("¿Qué falta sobre todo?", ["Personal de enfermería", "Edificios", "Dinero privado", "Medicamentos"], "«Pflegepersonal»"),
      ch("¿Qué podría ahorrar dinero?", ["La prevención", "Las esperas", "Las reformas", "Los impuestos"], "«Prävention»"),
      tf("Herr Roth cree que la reforma no hace falta.", false, "«längst überfällig»"),
    ], ["«Längst überfällig» expresa que algo debió hacerse hace mucho."], []),
  ], "Sos un/a periodista alemán/a. Tratás de usted. Entrevistás al usuario sobre el sistema de salud de su país y lo comparás con el alemán.", "Guten Tag! Wie beurteilen Sie das Gesundheitssystem?", "¡Buen día! ¿Cómo evalúa usted el sistema de salud?"),

  unit("bildung-b2", "Educación y oportunidades", "🏫", "B2", "Debatir sobre desigualdad educativa y propuestas.", [
    lesson("b2-bi-chancen", "Oportunidades en la escuela", "Analizar causas de la desigualdad y plantear soluciones.", "📚", [
      v("Die Bildung entscheidet über die Chancen.", "La educación define las oportunidades.", "🎓", "Die Bildung entscheidet über die Chancen. Das gilt in jedem Land.", "La educación define las oportunidades. Eso vale en todos los países."),
      v("Die Schulen sind oft schlecht ausgestattet.", "Las escuelas suelen estar mal equipadas.", "🏫", "Die Schulen sind oft schlecht ausgestattet. Es fehlen Computer.", "Las escuelas suelen estar mal equipadas. Faltan computadoras."),
      v("Kinder aus ärmeren Familien haben es schwerer.", "Los chicos de familias más pobres la tienen más difícil.", "👧", "Kinder aus ärmeren Familien haben es schwerer. Sie bekommen weniger Förderung.", "Los chicos de familias más pobres la tienen más difícil. Reciben menos apoyo."),
      v("Es braucht mehr individuelle Förderung.", "Hace falta más apoyo individual.", "🎯", "Es braucht mehr individuelle Förderung. Kleine Klassen würden helfen.", "Hace falta más apoyo individual. Cursos pequeños ayudarían."),
      v("Der Lehrermangel verschärft die Lage.", "La falta de docentes agrava la situación.", "👩‍🏫", "Der Lehrermangel verschärft die Lage. Viele Stellen sind unbesetzt.", "La falta de docentes agrava la situación. Muchos puestos están vacantes."),
      v("Chancengleichheit sollte das Ziel sein.", "La igualdad de oportunidades debería ser la meta.", "⚖️", "Chancengleichheit sollte das Ziel sein. Davon profitiert die ganze Gesellschaft.", "La igualdad de oportunidades debería ser la meta. De eso se beneficia toda la sociedad."),
    ], [
      cz("Die Bildung ___ über die Chancen.", "La educación define las oportunidades.", ["entscheidet", "isst", "wäscht", "singt"], "entscheidet", "Define."),
      cz("Die Schulen sind oft schlecht ___.", "Las escuelas suelen estar mal equipadas.", ["ausgestattet", "ausgeschlafen", "ausgezogen", "ausgemacht"], "ausgestattet", "Dotadas."),
      cz("Es braucht mehr individuelle ___.", "Hace falta más apoyo individual.", ["Förderung", "Gabel", "Wolke", "Brille"], "Förderung", "Apoyo."),
      cz("Der Lehrermangel ___ die Lage.", "La falta de docentes agrava la situación.", ["verschärft", "isst", "liest", "kocht"], "verschärft", "Empeorar."),
      { kind: "build", es: "La igualdad de oportunidades debería ser la meta", answer: "Chancengleichheit sollte das Ziel sein", extra: ["Der", "sollen", "kein"] },
      { kind: "write", es: "Decí que los chicos de familias más pobres la tienen más difícil.", references: ["Kinder aus ärmeren Familien haben es schwerer", "Kinder aus ärmeren Familien haben es schwerer."] },
      { kind: "dictation", de: "Die Bildung entscheidet über die Chancen", es: "La educación define las oportunidades" },
      { kind: "speak", de: "Es braucht mehr individuelle Förderung", es: "Hace falta más apoyo individual" },
    ], "En una mesa redonda", "Una docente y un padre debaten", [
      ["f", "Frau Beck", "Die Bildung entscheidet über die Chancen. Aber die Schulen sind oft schlecht ausgestattet.", "La educación define las oportunidades. Pero las escuelas suelen estar mal equipadas."],
      ["m", "Herr Neumann", "Kinder aus ärmeren Familien haben es schwerer. Es braucht mehr individuelle Förderung.", "Los chicos de familias más pobres la tienen más difícil. Hace falta más apoyo individual."],
      ["f", "Frau Beck", "Und der Lehrermangel verschärft die Lage.", "Y la falta de docentes agrava la situación."],
      ["m", "Herr Neumann", "Chancengleichheit sollte das Ziel sein.", "La igualdad de oportunidades debería ser la meta."],
    ], [
      ch("¿Qué define las oportunidades?", ["La educación", "El clima", "La moda", "El tráfico"], "«Bildung»"),
      ch("¿Quiénes la tienen más difícil?", ["Chicos de familias más pobres", "Chicos de familias ricas", "Los docentes", "Los directivos"], "«ärmeren Familien»"),
      tf("Los dos creen que no hay problema.", false, "«verschärft die Lage»"),
    ], ["«Chancengleichheit» es un concepto central en los debates educativos alemanes."], []),
  ], "Sos un/a docente alemán/a. Tratás de usted. Debatís con el usuario sobre desigualdad educativa y pedís su opinión sobre posibles soluciones.", "Guten Tag! Wie sehen Sie die Bildungschancen in Ihrem Land?", "¡Buen día! ¿Cómo ve usted las oportunidades educativas en su país?"),
];

const R: Record<string, Lesson> = {
  "homeoffice-b2": reading("Zu Hause arbeiten", "Leer un debate sobre trabajo remoto.", [], [], "Eine Diskussion im Büro",
    ["Frau Dietz sagt, im Homeoffice kann sie konzentrierter arbeiten. Niemand unterbricht sie. Aber sie merkt auch, dass die Grenze zwischen Arbeit und Freizeit verschwimmt. Abends schaut sie noch auf ihr Telefon.", "Herr Roth findet, der persönliche Kontakt kommt dabei zu kurz. Auf Dauer wirkt sich das auf die Teamkultur aus. Beide sind sich einig: Es kommt darauf an, wie man sich organisiert. Flexible Arbeitszeiten sehen sie als großen Vorteil."],
    ["La señora Dietz dice que en casa puede trabajar con más concentración. Nadie la interrumpe. Pero también nota que el límite entre trabajo y tiempo libre se desdibuja. A la noche todavía mira el teléfono.", "El señor Roth opina que el contacto personal queda relegado. A la larga eso influye en la cultura del equipo. Ambos coinciden: depende de cómo uno se organice. Los horarios flexibles los ven como una gran ventaja."],
    [{ type: "choice", q: "¿Qué ventaja ve Frau Dietz?", options: ["Más concentración", "Más reuniones", "Menos trabajo", "Más ruido"], answer: "Más concentración", why: "«konzentrierter»" },
     { type: "choice", q: "¿Qué pasa con el contacto personal según Herr Roth?", options: ["Queda relegado", "Mejora", "Se duplica", "No cambia"], answer: "Queda relegado", why: "«zu kurz»" },
     { type: "choice", q: "¿De qué depende?", options: ["De cómo uno se organice", "Del clima", "Del sueldo", "Del color"], answer: "De cómo uno se organice", why: "«wie man sich organisiert»" },
     { type: "tf", q: "Frau Dietz nota que el límite se desdibuja.", answer: true, why: "«verschwimmt»" },
     { type: "tf", q: "Ambos rechazan los horarios flexibles.", answer: false, why: "«großen Vorteil»" },
     { type: "tf", q: "Nadie interrumpe a Frau Dietz en casa.", answer: true, why: "«Niemand unterbricht sie»" }]),
  "kulturschock-b2": reading("Ein neues Land", "Leer sobre la adaptación a otro país.", [], [], "Ein Gespräch im Café",
    ["Tom ist vor zwei Jahren nach Deutschland gezogen. Anfangs war er ziemlich überfordert. Alles war neu: die Sprache, das Essen, die Regeln. Er sagt, man muss sich an neue Gewohnheiten anpassen.", "Lea kommt aus einem anderen Land. In ihrem Heimatland ist vieles ganz anders. Hier hat die Pünktlichkeit einen hohen Stellenwert. Beide haben sich mit der Zeit eingelebt und sagen: Es war eine wertvolle Erfahrung."],
    ["Tom se mudó a Alemania hace dos años. Al principio estaba bastante desbordado. Todo era nuevo: el idioma, la comida, las reglas. Dice que hay que adaptarse a nuevas costumbres.", "Lea viene de otro país. En su país de origen muchas cosas son muy distintas. Aquí la puntualidad tiene un gran peso. Ambos se fueron acostumbrando con el tiempo y dicen: fue una experiencia valiosa."],
    [{ type: "choice", q: "¿Cuándo se mudó Tom?", options: ["Hace dos años", "Ayer", "Hace diez años", "El mes pasado"], answer: "Hace dos años", why: "«vor zwei Jahren»" },
     { type: "choice", q: "¿Cómo se sentía al principio?", options: ["Desbordado", "Aburrido", "Contento", "Dormido"], answer: "Desbordado", why: "«überfordert»" },
     { type: "choice", q: "¿Qué tiene gran peso en Alemania según Lea?", options: ["La puntualidad", "La moda", "El humor", "El clima"], answer: "La puntualidad", why: "«Pünktlichkeit»" },
     { type: "tf", q: "Para ambos fue una mala experiencia.", answer: false, why: "«wertvolle Erfahrung»" },
     { type: "tf", q: "Con el tiempo ambos se adaptaron.", answer: true, why: "«eingelebt»" },
     { type: "tf", q: "Lea cree que todo es igual que en su país.", answer: false, why: "«ganz anders»" }]),
  "gesundheitswesen-b2": reading("Ein System unter Druck", "Leer sobre problemas del sistema sanitario.", [], [], "Eine Radiosendung",
    ["Das Gesundheitssystem steht unter Druck. Die Bevölkerung wird älter und die Kosten steigen von Jahr zu Jahr. Dr. Lenz erklärt, dass es vor allem an Pflegepersonal fehlt. Die Arbeit ist anstrengend und schlecht bezahlt.", "Die Wartezeiten sind teilweise sehr lang. Herr Roth sagt, eine Reform sei längst überfällig. Dr. Lenz schlägt mehr Prävention vor. Sie könnte langfristig Geld sparen. Am Ende sind sich beide einig, dass etwas passieren muss."],
    ["El sistema de salud está bajo presión. La población envejece y los costos suben año tras año. La doctora Lenz explica que falta sobre todo personal de enfermería. El trabajo es agotador y mal pagado.", "Las esperas son en parte muy largas. El señor Roth dice que una reforma está pendiente desde hace tiempo. La doctora Lenz propone más prevención. Podría ahorrar dinero a largo plazo. Al final ambos coinciden en que hay que hacer algo."],
    [{ type: "choice", q: "¿Qué falta sobre todo?", options: ["Personal de enfermería", "Edificios", "Medicamentos", "Camas"], answer: "Personal de enfermería", why: "«Pflegepersonal»" },
     { type: "choice", q: "¿Qué propone Dr. Lenz?", options: ["Más prevención", "Más esperas", "Menos médicos", "Cerrar hospitales"], answer: "Más prevención", why: "«mehr Prävention»" },
     { type: "choice", q: "¿Qué opina Herr Roth de la reforma?", options: ["Que está pendiente", "Que sobra", "Que es peligrosa", "Que ya se hizo"], answer: "Que está pendiente", why: "«längst überfällig»" },
     { type: "tf", q: "Los costos bajan cada año.", answer: false, why: "«steigen»" },
     { type: "tf", q: "La población envejece.", answer: true, why: "«wird älter»" },
     { type: "tf", q: "Ambos opinan que no hay que hacer nada.", answer: false, why: "«etwas passieren muss»" }]),
  "bildung-b2": reading("Gleiche Chancen für alle?", "Leer sobre desigualdad educativa.", [], [], "Eine Podiumsdiskussion",
    ["Die Bildung entscheidet über die Chancen, sagt Frau Beck. Doch viele Schulen sind schlecht ausgestattet. Herr Neumann ergänzt, dass Kinder aus ärmeren Familien es schwerer haben. Sie bekommen oft weniger Förderung.", "Es braucht mehr individuelle Förderung und kleinere Klassen. Aber der Lehrermangel verschärft die Lage. Viele Stellen bleiben unbesetzt. Beide finden, Chancengleichheit sollte das Ziel sein, denn davon profitiert die ganze Gesellschaft."],
    ["La educación define las oportunidades, dice la señora Beck. Pero muchas escuelas están mal equipadas. El señor Neumann agrega que los chicos de familias más pobres la tienen más difícil. Suelen recibir menos apoyo.", "Hace falta más apoyo individual y cursos más pequeños. Pero la falta de docentes agrava la situación. Muchos puestos quedan vacantes. Ambos opinan que la igualdad de oportunidades debería ser la meta, porque se beneficia toda la sociedad."],
    [{ type: "choice", q: "¿Qué define las oportunidades?", options: ["La educación", "El clima", "La moda", "El tráfico"], answer: "La educación", why: "«Bildung»" },
     { type: "choice", q: "¿Quiénes la tienen más difícil?", options: ["Chicos de familias más pobres", "Chicos de familias ricas", "Los docentes", "Los directivos"], answer: "Chicos de familias más pobres", why: "«ärmeren Familien»" },
     { type: "choice", q: "¿Qué agrava la situación?", options: ["La falta de docentes", "Los exámenes", "Las vacaciones", "Los libros"], answer: "La falta de docentes", why: "«Lehrermangel»" },
     { type: "tf", q: "Los dos piden cursos más pequeños.", answer: true, why: "«kleinere Klassen»" },
     { type: "tf", q: "Las escuelas están bien equipadas.", answer: false, why: "«schlecht ausgestattet»" },
     { type: "tf", q: "Toda la sociedad se beneficia.", answer: true, why: "«ganze Gesellschaft»" }]),
};

const P: Record<string, Lesson> = {
  "homeoffice-b2": practice("remoto", "Repasar el debate sobre trabajo remoto con situaciones nuevas.", [
    pcz("Im Homeoffice kann ich ___ arbeiten.", "En casa puedo trabajar con más concentración.", ["konzentrierter", "blauer", "süßer", "leiser"], "konzentrierter", "Comparativo."),
    pcz("Die Grenze zwischen Arbeit und Freizeit ___.", "El límite entre trabajo y tiempo libre se desdibuja.", ["verschwimmt", "singt", "kocht", "schläft"], "verschwimmt", "Borroso."),
    pcz("Viele Firmen ___ auf flexible Arbeitszeiten.", "Muchas empresas apuestan por horarios flexibles.", ["setzen", "essen", "waschen", "malen"], "setzen", "«setzen auf»."),
    qz("¿Qué significa «Teamkultur»?", ["cultura del equipo", "idioma del equipo", "viaje del equipo", "sueldo del equipo"], "cultura del equipo", "Cómo funciona el grupo."),
    { kind: "build", es: "El contacto personal queda relegado", answer: "Der persönliche Kontakt kommt dabei zu kurz", extra: ["Die", "kommen", "lang"] },
    { kind: "write", es: "Decí que depende de cómo uno se organice.", references: ["Es kommt darauf an, wie man sich organisiert", "Es hängt davon ab, wie man sich organisiert"] },
    { kind: "dictation", de: "Viele Firmen setzen auf flexible Arbeitszeiten", es: "Muchas empresas apuestan por horarios flexibles" },
    { kind: "speak", de: "Auf Dauer wirkt sich das auf die Teamkultur aus", es: "A la larga eso influye en la cultura del equipo" },
  ], "En la pausa del café", "Dos colegas comparan", [
    ["m", "Herr Said", "Im Homeoffice kann ich konzentrierter arbeiten. Aber die Grenze verschwimmt.", "En casa puedo trabajar con más concentración. Pero el límite se desdibuja."],
    ["f", "Frau Lenz", "Viele Firmen setzen auf flexible Arbeitszeiten. Das hilft.", "Muchas empresas apuestan por horarios flexibles. Eso ayuda."],
    ["m", "Herr Said", "Der persönliche Kontakt kommt aber zu kurz.", "Pero el contacto personal queda relegado."],
    ["f", "Frau Lenz", "Es kommt darauf an, wie man sich organisiert.", "Depende de cómo uno se organice."],
  ], [
    ch("¿Qué ventaja ve Herr Said?", ["Más concentración", "Más sueldo", "Menos trabajo", "Más ruido"], "«konzentrierter»"),
    ch("¿Qué ayuda según Frau Lenz?", ["Los horarios flexibles", "Los atascos", "Las multas", "Los viajes"], "«flexible Arbeitszeiten»"),
    tf("Ambos creen que depende de la organización.", true, "«wie man sich organisiert»"),
  ]),
  "kulturschock-b2": practice("adaptación", "Repasar la adaptación a otro país con situaciones nuevas.", [
    pcz("Ich war anfangs ziemlich ___.", "Al principio estaba bastante desbordado.", ["überfordert", "gebacken", "gelaufen", "gemalt"], "überfordert", "Demasiado."),
    pcz("Man muss sich an neue ___ anpassen.", "Hay que adaptarse a nuevas costumbres.", ["Gewohnheiten", "Gabeln", "Wolken", "Hunde"], "Gewohnheiten", "Costumbres."),
    pcz("Mit der Zeit habe ich mich ___.", "Con el tiempo me fui acostumbrando.", ["eingelebt", "eingekauft", "eingepackt", "eingeschlafen"], "eingelebt", "Adaptado."),
    qz("¿Qué significa «Stellenwert»?", ["importancia", "precio", "lugar de trabajo", "tamaño"], "importancia", "Peso que algo tiene."),
    { kind: "build", es: "En mi país de origen eso es muy distinto", answer: "In meinem Heimatland ist das ganz anders", extra: ["Im", "sind", "gleich"] },
    { kind: "write", es: "Decí que fue una experiencia valiosa.", references: ["Das war eine wertvolle Erfahrung für mich", "Es war eine wertvolle Erfahrung"] },
    { kind: "dictation", de: "Die Pünktlichkeit hat hier einen hohen Stellenwert", es: "La puntualidad tiene aquí un gran peso" },
    { kind: "speak", de: "Mit der Zeit habe ich mich eingelebt", es: "Con el tiempo me fui acostumbrando" },
  ], "En una charla", "Una estudiante y un colega", [
    ["f", "Eva", "Ich war anfangs ziemlich überfordert. Man muss sich an neue Gewohnheiten anpassen.", "Al principio estaba bastante desbordada. Hay que adaptarse a nuevas costumbres."],
    ["m", "Jan", "Mit der Zeit habe ich mich eingelebt.", "Con el tiempo me fui acostumbrando."],
    ["f", "Eva", "In meinem Heimatland ist das ganz anders.", "En mi país de origen eso es muy distinto."],
    ["m", "Jan", "Es war eine wertvolle Erfahrung.", "Fue una experiencia valiosa."],
  ], [
    ch("¿Cómo estaba Eva al principio?", ["Desbordada", "Aburrida", "Furiosa", "Dormida"], "«überfordert»"),
    ch("¿Qué dice Jan de su experiencia?", ["Que fue valiosa", "Que fue horrible", "Que fue corta", "Nada"], "«wertvolle Erfahrung»"),
    tf("Jan sigue sin adaptarse.", false, "«eingelebt»"),
  ]),
  "gesundheitswesen-b2": practice("salud", "Repasar el debate sanitario con situaciones nuevas.", [
    pcz("Das Gesundheitssystem steht unter ___.", "El sistema de salud está bajo presión.", ["Druck", "Wasser", "Strom", "Hand"], "Druck", "Presión."),
    pcz("Die Wartezeiten sind teilweise sehr ___.", "Las esperas son en parte muy largas.", ["lang", "blau", "süß", "leise"], "lang", "No cortas."),
    pcz("Eine Reform ist längst ___.", "Una reforma está pendiente desde hace tiempo.", ["überfällig", "überfahren", "überrascht", "überlegt"], "überfällig", "Debió hacerse antes."),
    qz("¿Qué significa «Prävention»?", ["prevención", "enfermedad", "operación", "tratamiento"], "prevención", "Evitar antes de que ocurra."),
    { kind: "build", es: "Falta sobre todo personal de enfermería", answer: "Es fehlt vor allem an Pflegepersonal", extra: ["Das", "fehlen", "wenig"] },
    { kind: "write", es: "Decí que los costos suben año tras año.", references: ["Die Kosten steigen von Jahr zu Jahr", "Die Kosten steigen jedes Jahr"] },
    { kind: "dictation", de: "Die Wartezeiten sind teilweise sehr lang", es: "Las esperas son en parte muy largas" },
    { kind: "speak", de: "Prävention könnte langfristig Geld sparen", es: "La prevención podría ahorrar dinero a largo plazo" },
  ], "En una radio", "Un oyente y una experta", [
    ["m", "Herr Said", "Die Wartezeiten sind teilweise sehr lang. Woran liegt das?", "Las esperas son en parte muy largas. ¿A qué se debe?"],
    ["f", "Dr. Lenz", "Es fehlt vor allem an Pflegepersonal. Das System steht unter Druck.", "Falta sobre todo personal de enfermería. El sistema está bajo presión."],
    ["m", "Herr Said", "Und was hilft?", "¿Y qué ayuda?"],
    ["f", "Dr. Lenz", "Eine Reform ist längst überfällig, und Prävention könnte Geld sparen.", "Una reforma está pendiente desde hace tiempo y la prevención podría ahorrar dinero."],
  ], [
    ch("¿Qué falta sobre todo?", ["Personal de enfermería", "Edificios", "Camas", "Medicamentos"], "«Pflegepersonal»"),
    ch("¿Qué podría ahorrar dinero?", ["La prevención", "Las esperas", "Más hospitales", "Más impuestos"], "«Prävention»"),
    tf("Dr. Lenz cree que no hace falta una reforma.", false, "«längst überfällig»"),
  ]),
  "bildung-b2": practice("educación", "Repasar el debate educativo con situaciones nuevas.", [
    pcz("Die Bildung ___ über die Chancen.", "La educación define las oportunidades.", ["entscheidet", "isst", "wäscht", "singt"], "entscheidet", "Define."),
    pcz("Die Schulen sind oft schlecht ___.", "Las escuelas suelen estar mal equipadas.", ["ausgestattet", "ausgeschlafen", "ausgezogen", "ausgemacht"], "ausgestattet", "Dotadas."),
    pcz("Es braucht mehr individuelle ___.", "Hace falta más apoyo individual.", ["Förderung", "Gabel", "Wolke", "Brille"], "Förderung", "Apoyo."),
    qz("¿Qué significa «Chancengleichheit»?", ["igualdad de oportunidades", "suerte", "juego", "concurso"], "igualdad de oportunidades", "Mismas posibilidades."),
    { kind: "build", es: "La falta de docentes agrava la situación", answer: "Der Lehrermangel verschärft die Lage", extra: ["Die", "verschärfen", "Schüler"] },
    { kind: "write", es: "Decí que los chicos de familias más pobres la tienen más difícil.", references: ["Kinder aus ärmeren Familien haben es schwerer", "Kinder aus ärmeren Familien haben es schwerer."] },
    { kind: "dictation", de: "Chancengleichheit sollte das Ziel sein", es: "La igualdad de oportunidades debería ser la meta" },
    { kind: "speak", de: "Es braucht mehr individuelle Förderung", es: "Hace falta más apoyo individual" },
  ], "En una escuela", "Una directora y un padre", [
    ["f", "Frau Dietz", "Die Schulen sind oft schlecht ausgestattet. Der Lehrermangel verschärft die Lage.", "Las escuelas suelen estar mal equipadas. La falta de docentes agrava la situación."],
    ["m", "Herr Roth", "Kinder aus ärmeren Familien haben es schwerer.", "Los chicos de familias más pobres la tienen más difícil."],
    ["f", "Frau Dietz", "Es braucht mehr individuelle Förderung.", "Hace falta más apoyo individual."],
    ["m", "Herr Roth", "Chancengleichheit sollte das Ziel sein.", "La igualdad de oportunidades debería ser la meta."],
  ], [
    ch("¿Qué agrava la situación?", ["La falta de docentes", "Los exámenes", "Las vacaciones", "Los libros"], "«Lehrermangel»"),
    ch("¿Qué debería ser la meta?", ["La igualdad de oportunidades", "Más tarea", "Menos clases", "Más recreos"], "«Chancengleichheit»"),
    tf("Herr Roth cree que no hay desigualdad.", false, "«haben es schwerer»"),
  ]),
};

const L: Record<string, Lesson> = {
  "homeoffice-b2": listening("un debate largo sobre trabajo remoto", "Seguir un debate largo sobre trabajo desde casa.", "En una reunión de equipo", "Dos colegas debaten", [
    ["f", "Frau Dietz", "Herr Roth, wie finden Sie das Homeoffice?", "Señor Roth, ¿qué le parece el trabajo remoto?"],
    ["m", "Herr Roth", "Es hat Vorteile. Ich spare den Weg zur Arbeit.", "Tiene ventajas. Me ahorro el camino al trabajo."],
    ["f", "Frau Dietz", "Ich kann konzentrierter arbeiten. Niemand unterbricht mich.", "Yo puedo trabajar con más concentración. Nadie me interrumpe."],
    ["m", "Herr Roth", "Das stimmt. Aber der persönliche Kontakt kommt zu kurz.", "Es cierto. Pero el contacto personal queda relegado."],
    ["f", "Frau Dietz", "Dafür gibt es Videokonferenzen.", "Para eso hay videoconferencias."],
    ["m", "Herr Roth", "Sie ersetzen kein echtes Gespräch.", "No reemplazan una conversación real."],
    ["f", "Frau Dietz", "Auch die Grenze zwischen Arbeit und Freizeit verschwimmt.", "También el límite entre trabajo y tiempo libre se desdibuja."],
    ["m", "Herr Roth", "Ja, man arbeitet abends noch weiter.", "Sí, uno sigue trabajando de noche."],
    ["f", "Frau Dietz", "Viele Firmen setzen auf flexible Arbeitszeiten.", "Muchas empresas apuestan por horarios flexibles."],
    ["m", "Herr Roth", "Das ist gut, wenn man klare Regeln hat.", "Eso es bueno si uno tiene reglas claras."],
    ["f", "Frau Dietz", "Es kommt darauf an, wie man sich organisiert.", "Depende de cómo uno se organice."],
    ["m", "Herr Roth", "Auf Dauer wirkt sich das aber auf die Teamkultur aus.", "A la larga eso influye en la cultura del equipo."],
  ], [
    ch("¿Qué ahorra Herr Roth en casa?", ["El camino al trabajo", "El sueldo", "El almuerzo", "El teléfono"], "«Weg zur Arbeit»"),
    ch("¿Qué no reemplazan las videoconferencias?", ["Una conversación real", "Un sueldo", "Un contrato", "Un correo"], "«kein echtes Gespräch»"),
    ch("¿Qué se desdibuja?", ["El límite entre trabajo y tiempo libre", "El camino", "El idioma", "El precio"], "«Grenze … verschwimmt»"),
    ch("¿De qué depende todo?", ["De cómo uno se organice", "Del clima", "Del jefe", "De la hora"], "«wie man sich organisiert»"),
    tf("Frau Dietz trabaja con más concentración en casa.", true, "«konzentrierter»"),
    tf("Herr Roth no ve ninguna ventaja.", false, "«Es hat Vorteile»"),
  ]),
  "kulturschock-b2": listening("una charla larga sobre adaptación", "Seguir una charla larga sobre vivir en otro país.", "En un café", "Dos amigos conversan", [
    ["f", "Lea", "Tom, wie war dein erstes Jahr in Deutschland?", "Tom, ¿cómo fue tu primer año en Alemania?"],
    ["m", "Tom", "Anfangs war ich ziemlich überfordert.", "Al principio estaba bastante desbordado."],
    ["f", "Lea", "Was war am schwierigsten?", "¿Qué fue lo más difícil?"],
    ["m", "Tom", "Die Bürokratie und die Sprache.", "La burocracia y el idioma."],
    ["f", "Lea", "Bei mir war es die Pünktlichkeit.", "A mí me costó la puntualidad."],
    ["m", "Tom", "Ja, sie hat hier einen hohen Stellenwert.", "Sí, aquí tiene un gran peso."],
    ["f", "Lea", "In meinem Heimatland ist das ganz anders.", "En mi país de origen eso es muy distinto."],
    ["m", "Tom", "Man muss sich an neue Gewohnheiten anpassen.", "Hay que adaptarse a nuevas costumbres."],
    ["f", "Lea", "Wann hast du dich eingelebt?", "¿Cuándo te acostumbraste?"],
    ["m", "Tom", "Nach etwa einem Jahr. Mit der Zeit wurde es leichter.", "Después de un año más o menos. Con el tiempo se hizo más fácil."],
    ["f", "Lea", "Würdest du es wieder tun?", "¿Lo harías de nuevo?"],
    ["m", "Tom", "Sofort. Das war eine wertvolle Erfahrung für mich.", "Enseguida. Fue una experiencia valiosa para mí."],
  ], [
    ch("¿Qué fue lo más difícil para Tom?", ["La burocracia y el idioma", "La comida", "El clima", "La música"], "«Bürokratie und die Sprache»"),
    ch("¿Qué le costó a Lea?", ["La puntualidad", "El idioma", "La comida", "El clima"], "«die Pünktlichkeit»"),
    ch("¿Cuánto tardó Tom en acostumbrarse?", ["Un año", "Un día", "Diez años", "Nunca"], "«etwa einem Jahr»"),
    ch("¿Qué haría Tom de nuevo?", ["Mudarse", "Quedarse", "Callarse", "Nada"], "«Sofort»"),
    tf("Tom se acostumbró de un día para otro.", false, "«nach etwa einem Jahr»"),
    tf("Para Tom fue una experiencia valiosa.", true, "«wertvolle Erfahrung»"),
  ]),
  "gesundheitswesen-b2": listening("una entrevista larga sobre salud", "Seguir una entrevista larga sobre el sistema de salud.", "En un estudio de radio", "Una médica y un periodista", [
    ["m", "Herr Roth", "Dr. Lenz, wie steht es um das Gesundheitssystem?", "Doctora Lenz, ¿cómo está el sistema de salud?"],
    ["f", "Dr. Lenz", "Es steht unter Druck.", "Está bajo presión."],
    ["m", "Herr Roth", "Woran liegt das?", "¿A qué se debe?"],
    ["f", "Dr. Lenz", "Die Bevölkerung wird älter, und die Kosten steigen von Jahr zu Jahr.", "La población envejece y los costos suben año tras año."],
    ["m", "Herr Roth", "Was fehlt am meisten?", "¿Qué falta más?"],
    ["f", "Dr. Lenz", "Es fehlt vor allem an Pflegepersonal.", "Falta sobre todo personal de enfermería."],
    ["m", "Herr Roth", "Und die Patienten?", "¿Y los pacientes?"],
    ["f", "Dr. Lenz", "Die Wartezeiten sind teilweise sehr lang.", "Las esperas son en parte muy largas."],
    ["m", "Herr Roth", "Ist eine Reform nötig?", "¿Hace falta una reforma?"],
    ["f", "Dr. Lenz", "Sie ist längst überfällig.", "Está pendiente desde hace tiempo."],
    ["m", "Herr Roth", "Was würden Sie als Erstes tun?", "¿Qué haría usted primero?"],
    ["f", "Dr. Lenz", "Mehr in Prävention investieren. Das könnte langfristig Geld sparen.", "Invertir más en prevención. Eso podría ahorrar dinero a largo plazo."],
  ], [
    ch("¿Por qué sube el costo?", ["La población envejece", "Hay menos médicos jóvenes", "Hay más farmacias", "Hay más vacunas"], "«Bevölkerung wird älter»"),
    ch("¿Qué falta más?", ["Personal de enfermería", "Edificios", "Camas", "Medicamentos"], "«Pflegepersonal»"),
    ch("¿Cómo son las esperas?", ["En parte muy largas", "Siempre cortas", "Inexistentes", "Iguales"], "«teilweise sehr lang»"),
    ch("¿Qué haría primero Dr. Lenz?", ["Invertir en prevención", "Cerrar hospitales", "Subir impuestos", "Nada"], "«Prävention»"),
    tf("Dr. Lenz dice que la reforma sobra.", false, "«längst überfällig»"),
    tf("La prevención podría ahorrar dinero.", true, "«Geld sparen»"),
  ]),
  "bildung-b2": listening("una mesa redonda larga sobre educación", "Seguir una mesa redonda larga sobre oportunidades educativas.", "En una escuela", "Una docente y un padre", [
    ["f", "Frau Beck", "Die Bildung entscheidet über die Chancen im Leben.", "La educación define las oportunidades en la vida."],
    ["m", "Herr Neumann", "Aber nicht alle Kinder haben gleiche Voraussetzungen.", "Pero no todos los chicos tienen las mismas condiciones."],
    ["f", "Frau Beck", "Richtig. Kinder aus ärmeren Familien haben es schwerer.", "Correcto. Los chicos de familias más pobres la tienen más difícil."],
    ["m", "Herr Neumann", "Sie bekommen zu Hause weniger Unterstützung.", "Reciben menos apoyo en casa."],
    ["f", "Frau Beck", "Hinzu kommt: Die Schulen sind oft schlecht ausgestattet.", "A eso se suma: las escuelas suelen estar mal equipadas."],
    ["m", "Herr Neumann", "Und es gibt zu wenige Lehrer.", "Y hay muy pocos docentes."],
    ["f", "Frau Beck", "Der Lehrermangel verschärft die Lage.", "La falta de docentes agrava la situación."],
    ["m", "Herr Neumann", "Was könnte helfen?", "¿Qué podría ayudar?"],
    ["f", "Frau Beck", "Es braucht mehr individuelle Förderung.", "Hace falta más apoyo individual."],
    ["m", "Herr Neumann", "Kleinere Klassen wären ein Anfang.", "Cursos más pequeños serían un comienzo."],
    ["f", "Frau Beck", "Ja. Chancengleichheit sollte das Ziel sein.", "Sí. La igualdad de oportunidades debería ser la meta."],
    ["m", "Herr Neumann", "Davon profitiert die ganze Gesellschaft.", "De eso se beneficia toda la sociedad."],
  ], [
    ch("¿Quiénes la tienen más difícil?", ["Chicos de familias más pobres", "Chicos de familias ricas", "Los docentes", "Los directivos"], "«ärmeren Familien»"),
    ch("¿Qué agrava la situación?", ["La falta de docentes", "Los exámenes", "Las vacaciones", "Los libros"], "«Lehrermangel»"),
    ch("¿Qué sería un comienzo?", ["Cursos más pequeños", "Más tareas", "Menos recreos", "Más exámenes"], "«kleinere Klassen»"),
    ch("¿Qué debería ser la meta?", ["La igualdad de oportunidades", "Más competencia", "Menos escuelas", "Más tarea"], "«Chancengleichheit»"),
    tf("Las escuelas están bien equipadas.", false, "«schlecht ausgestattet»"),
    tf("Toda la sociedad se beneficiaría.", true, "«ganze Gesellschaft»"),
  ]),
};

const T: Record<string, Lesson> = {
  "homeoffice-b2": thema("palabras del trabajo flexible", "🧑‍💻", "Sumar palabras del trabajo flexible.", ["Estas palabras aparecen al hablar de modelos de trabajo."], ["Trabajo flexible."], [
    w("die Zeiterfassung", "el registro de horas", "⏱️", "Die Zeiterfassung läuft digital.", "El registro de horas es digital."),
    w("die Arbeitsplatzausstattung", "el equipamiento del puesto", "🖥️", "Die Arbeitsplatzausstattung bezahlt die Firma.", "El equipamiento del puesto lo paga la empresa."),
    w("die Präsenzpflicht", "la obligación de presencia", "🏢", "Die Präsenzpflicht wurde gelockert.", "La obligación de presencia se flexibilizó."),
  ], [
    cz("Die ___ läuft digital.", "El registro de horas es digital.", ["Zeiterfassung", "Arbeitsplatzausstattung", "Präsenzpflicht", "Gabel"], "Zeiterfassung", "Control de horas."),
    cz("Die ___ wurde gelockert.", "La obligación de presencia se flexibilizó.", ["Präsenzpflicht", "Zeiterfassung", "Arbeitsplatzausstattung", "Suppe"], "Präsenzpflicht", "Estar en la oficina."),
    { kind: "build", es: "El equipamiento del puesto lo paga la empresa", answer: "Die Arbeitsplatzausstattung bezahlt die Firma", extra: ["Der", "bezahlen", "Kunde"] },
    { kind: "write", es: "Decí que el registro de horas es digital.", references: ["Die Zeiterfassung läuft digital", "Die Zeiterfassung ist digital"] },
    { kind: "dictation", de: "Die Präsenzpflicht wurde gelockert", es: "La obligación de presencia se flexibilizó" },
  ], "En recursos humanos", "Una responsable y un empleado", [
    ["f", "Frau Dietz", "Die Zeiterfassung läuft digital. Die Präsenzpflicht wurde gelockert.", "El registro de horas es digital. La obligación de presencia se flexibilizó."],
    ["m", "Herr Said", "Und die Arbeitsplatzausstattung?", "¿Y el equipamiento del puesto?"],
    ["f", "Frau Dietz", "Die bezahlt die Firma.", "Lo paga la empresa."],
  ], [
    ch("¿Cómo es el registro de horas?", ["Digital", "A mano", "Inexistente", "Semanal"], "«digital»"),
    ch("¿Quién paga el equipamiento?", ["La empresa", "El empleado", "El Estado", "Nadie"], "«Firma»"),
    tf("La obligación de presencia es más estricta que antes.", false, "«gelockert»"),
  ]),
  "kulturschock-b2": thema("palabras de integración", "🌐", "Sumar palabras de adaptación cultural.", ["Estas palabras aparecen al vivir en otro país."], ["Integración."], [
    w("die Eingewöhnung", "la adaptación inicial", "🌱", "Die Eingewöhnung dauert oft Monate.", "La adaptación inicial suele durar meses."),
    w("die Heimfahrt", "el viaje de regreso a casa", "🛫", "Die Heimfahrt ist im Dezember geplant.", "El viaje de regreso a casa está planeado para diciembre."),
    w("der Kulturvergleich", "la comparación cultural", "🌍", "Der Kulturvergleich ist spannend.", "La comparación cultural es fascinante."),
  ], [
    cz("Die ___ dauert oft Monate.", "La adaptación inicial suele durar meses.", ["Eingewöhnung", "Heimfahrt", "Kulturvergleich", "Gabel"], "Eingewöhnung", "Acostumbrarse."),
    cz("Der ___ ist spannend.", "La comparación cultural es fascinante.", ["Kulturvergleich", "Eingewöhnung", "Heimfahrt", "Suppe"], "Kulturvergleich", "Comparar culturas."),
    { kind: "build", es: "El viaje de regreso a casa está planeado para diciembre", answer: "Die Heimfahrt ist im Dezember geplant", extra: ["Der", "sind", "Januar"] },
    { kind: "write", es: "Decí que la adaptación inicial suele durar meses.", references: ["Die Eingewöhnung dauert oft Monate", "Die Eingewöhnung dauert meistens Monate"] },
    { kind: "dictation", de: "Der Kulturvergleich ist spannend", es: "La comparación cultural es fascinante" },
  ], "En una charla", "Dos amigos extranjeros", [
    ["f", "Lea", "Die Eingewöhnung dauert oft Monate.", "La adaptación inicial suele durar meses."],
    ["m", "Tom", "Der Kulturvergleich ist spannend. Meine Heimfahrt ist im Dezember geplant.", "La comparación cultural es fascinante. Mi viaje de regreso a casa está planeado para diciembre."],
    ["f", "Lea", "Dann wirst du viel erzählen.", "Entonces vas a contar mucho."],
  ], [
    ch("¿Cuánto suele durar la adaptación?", ["Meses", "Un día", "Una hora", "Nada"], "«Monate»"),
    ch("¿Cuándo es el viaje de regreso?", ["En diciembre", "En enero", "Hoy", "Nunca"], "«im Dezember»"),
    tf("Tom aburre a Lea.", false, "«spannend»"),
  ]),
  "gesundheitswesen-b2": thema("palabras sanitarias", "🩺", "Sumar palabras del sistema sanitario.", ["Estas palabras aparecen en debates sobre salud."], ["Sanidad."], [
    w("die Pflegekraft", "el/la profesional de enfermería", "👩‍⚕️", "Die Pflegekraft arbeitet im Schichtdienst.", "El/la profesional de enfermería trabaja por turnos."),
    w("die Eigenbeteiligung", "la participación en el costo", "💶", "Die Eigenbeteiligung beträgt zehn Euro.", "La participación en el costo es de diez euros."),
    w("die Versorgungslücke", "la brecha de atención", "🕳️", "Die Versorgungslücke ist auf dem Land besonders groß.", "La brecha de atención es especialmente grande en el campo."),
  ], [
    cz("Die ___ arbeitet im Schichtdienst.", "El/la profesional de enfermería trabaja por turnos.", ["Pflegekraft", "Eigenbeteiligung", "Versorgungslücke", "Gabel"], "Pflegekraft", "Cuida pacientes."),
    cz("Die ___ beträgt zehn Euro.", "La participación en el costo es de diez euros.", ["Eigenbeteiligung", "Pflegekraft", "Versorgungslücke", "Suppe"], "Eigenbeteiligung", "Parte que paga el paciente."),
    { kind: "build", es: "La brecha de atención es grande en el campo", answer: "Die Versorgungslücke ist auf dem Land groß", extra: ["Der", "sind", "Stadt"] },
    { kind: "write", es: "Decí que la participación en el costo es de diez euros.", references: ["Die Eigenbeteiligung beträgt zehn Euro", "Die Eigenbeteiligung ist zehn Euro"] },
    { kind: "dictation", de: "Die Pflegekraft arbeitet im Schichtdienst", es: "El/la profesional de enfermería trabaja por turnos" },
  ], "En una consulta", "Una paciente y un administrativo", [
    ["f", "Frau Aydin", "Die Eigenbeteiligung beträgt zehn Euro?", "¿La participación en el costo es de diez euros?"],
    ["m", "Herr Neumann", "Ja. Die Pflegekraft arbeitet im Schichtdienst, deshalb gibt es morgens mehr Termine.", "Sí. El/la profesional de enfermería trabaja por turnos, por eso hay más citas por la mañana."],
    ["f", "Frau Aydin", "Verstehe. Auf dem Land ist die Versorgungslücke ein Problem.", "Entiendo. En el campo la brecha de atención es un problema."],
  ], [
    ch("¿Cuánto es la participación en el costo?", ["Diez euros", "Cien euros", "Un euro", "Es gratis"], "«zehn Euro»"),
    ch("¿Dónde es mayor la brecha de atención?", ["En el campo", "En el centro", "En el aeropuerto", "En el banco"], "«auf dem Land»"),
    tf("La profesional de enfermería trabaja por turnos.", true, "«Schichtdienst»"),
  ]),
  "bildung-b2": thema("palabras educativas", "🧮", "Sumar palabras de política educativa.", ["Estas palabras aparecen en debates sobre educación."], ["Educación."], [
    w("die Schulreform", "la reforma escolar", "📜", "Die Schulreform wird seit Jahren diskutiert.", "La reforma escolar se discute desde hace años."),
    w("die Bildungslücke", "la brecha educativa", "🕳️", "Die Bildungslücke wächst in manchen Regionen.", "La brecha educativa crece en algunas regiones."),
    w("die Betreuungsquote", "la tasa de atención", "📊", "Die Betreuungsquote liegt bei achtzig Prozent.", "La tasa de atención ronda el ochenta por ciento."),
  ], [
    cz("Die ___ wird seit Jahren diskutiert.", "La reforma escolar se discute desde hace años.", ["Schulreform", "Bildungslücke", "Betreuungsquote", "Gabel"], "Schulreform", "Cambio del sistema."),
    cz("Die ___ liegt bei achtzig Prozent.", "La tasa de atención ronda el ochenta por ciento.", ["Betreuungsquote", "Schulreform", "Bildungslücke", "Suppe"], "Betreuungsquote", "Estadística."),
    { kind: "build", es: "La brecha educativa crece en algunas regiones", answer: "Die Bildungslücke wächst in manchen Regionen", extra: ["Der", "wachsen", "allen"] },
    { kind: "write", es: "Decí que la reforma escolar se discute desde hace años.", references: ["Die Schulreform wird seit Jahren diskutiert", "Die Schulreform wird seit Jahren besprochen"] },
    { kind: "dictation", de: "Die Betreuungsquote liegt bei achtzig Prozent", es: "La tasa de atención ronda el ochenta por ciento" },
  ], "En el Ministerio", "Dos funcionarios repasan cifras", [
    ["f", "Frau Beck", "Die Schulreform wird seit Jahren diskutiert.", "La reforma escolar se discute desde hace años."],
    ["m", "Herr Neumann", "Die Betreuungsquote liegt bei achtzig Prozent. Die Bildungslücke wächst in manchen Regionen.", "La tasa de atención ronda el ochenta por ciento. La brecha educativa crece en algunas regiones."],
    ["f", "Frau Beck", "Dann müssen wir handeln.", "Entonces tenemos que actuar."],
  ], [
    ch("¿Cuánto es la tasa de atención?", ["Ochenta por ciento", "Diez por ciento", "Cien por ciento", "Cero"], "«achtzig Prozent»"),
    ch("¿Qué crece en algunas regiones?", ["La brecha educativa", "La escuela", "El presupuesto", "La reforma"], "«Bildungslücke»"),
    tf("Frau Beck cree que hay que actuar.", true, "«müssen wir handeln»"),
  ]),
};

const F = {
  "homeoffice-b2": { prompt: "Escribí tu postura sobre el trabajo remoto: ventajas, límites, impacto en el equipo y de qué depende.", focus: ["Im Homeoffice kann ich konzentrierter arbeiten / Viele Firmen setzen auf flexible Arbeitszeiten", "Die Grenze zwischen Arbeit und Freizeit verschwimmt / Der persönliche Kontakt kommt zu kurz", "Es kommt darauf an, wie man sich organisiert / Auf Dauer wirkt sich das auf die Teamkultur aus"], minSentences: 7 },
  "kulturschock-b2": { prompt: "Escribí sobre tu experiencia (real o imaginada) de adaptación a otro país: al principio, costumbres, comparación y balance.", focus: ["Ich war anfangs ziemlich überfordert / Man muss sich an neue Gewohnheiten anpassen", "In meinem Heimatland ist das ganz anders / Die Pünktlichkeit hat hier einen hohen Stellenwert", "Mit der Zeit habe ich mich eingelebt / Das war eine wertvolle Erfahrung für mich"], minSentences: 7 },
  "gesundheitswesen-b2": { prompt: "Escribí tu opinión sobre el sistema de salud: problemas, causas, qué falta y qué reformas propondrías.", focus: ["Das Gesundheitssystem steht unter Druck / Die Wartezeiten sind teilweise sehr lang", "Es fehlt vor allem an Pflegepersonal / Die Kosten steigen von Jahr zu Jahr", "Eine Reform ist längst überfällig / Prävention könnte langfristig Geld sparen"], minSentences: 7 },
  "bildung-b2": { prompt: "Escribí un comentario sobre desigualdad educativa: causas, quiénes la sufren y qué soluciones propondrías.", focus: ["Die Bildung entscheidet über die Chancen / Die Schulen sind oft schlecht ausgestattet", "Kinder aus ärmeren Familien haben es schwerer / Der Lehrermangel verschärft die Lage", "Es braucht mehr individuelle Förderung / Chancengleichheit sollte das Ziel sein"], minSentences: 7 },
};

export const PACK_LEBEN_32: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
