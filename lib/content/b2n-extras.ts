// B2 ampliado (b2-part15.ts): lectura, práctica, vocabulario temático y escucha larga de las 3 unidades nuevas
// (handeln, geschehen, wahren). Todo es «bonus».

import type { Lesson } from "../curriculum.ts";
import type { FreePrompt } from "./free-prompts.ts";
import { reading } from "./readings.ts";
import { practice, cz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";

/** Clave: id de la unidad. */
export const READINGS_B2N: Record<string, Lesson> = {
  "handeln-b2": reading(
    "Un banco de alimentos",
    "Leer cómo trabaja un banco de alimentos y qué hace cada voluntario.",
    [], [],
    "Helfen im Viertel",
    [
      "Im Stadtteil gibt es einen Verein, der Lebensmittel verteilt. Viele Menschen wollen sich beteiligen, und manche wollen bei der Planung mitwirken. Wer sich anschließt, muss sich zuerst erkundigen, welche Aufgaben es gibt. Einige entschließen sich schnell, andere befassen sich lange mit der Frage. Der Verein beschäftigt zwei Mitarbeiter, die den Betrieb aufrechterhalten. Neue Helfer müssen sich Wissen aneignen: Sie lernen, die Kühlräume zu bedienen und Waren richtig zu betrachten. Die Helfer führen ihre Aufgaben sorgfältig aus und müssen jede Lieferung bewerten. Der Verein will sicherstellen, dass kein Essen verloren geht.",
      "Manchmal gibt es Probleme. Wenn ein Gerät ausfällt, muss ein Techniker die Störung beheben. Der Leiter will den Hunger zwar nicht beseitigen, aber er kann ihn lindern. Die Helfer müssen auch ruhig reagieren, wenn Kunden Wünsche haben. Es ist nicht leicht, alle zu befriedigen. Mit Humor und Geduld bewahren sie ihre Ruhe. Wer einmal schlecht behandelt wurde, kann sich dort befreit fühlen. Manche Besucher suchen den Verein sogar regelmäßig auf. Der Verein dient als Treffpunkt, und das Team beherrscht auch schwierige Gespräche. Es will Konflikte mildern und neue Spenden auffangen, wenn eine Firma ausfällt. Der Leiter konfrontiert Politiker mit den Zahlen.",
    ],
    [
      "En el barrio hay una asociación que reparte alimentos. Mucha gente quiere participar, y algunos quieren colaborar en la planificación. Quien se suma tiene que informarse primero sobre qué tareas hay. Algunos se deciden rápido, otros se ocupan mucho tiempo de la cuestión. La asociación emplea a dos empleados, que mantienen el funcionamiento. Los nuevos ayudantes tienen que adquirir conocimientos: aprenden a manejar las cámaras frías y a observar bien la mercadería. Los ayudantes llevan a cabo sus tareas con cuidado y tienen que evaluar cada entrega. La asociación quiere asegurar que no se pierda comida.",
      "A veces hay problemas. Cuando un aparato falla, un técnico tiene que solucionar la avería. El responsable no puede eliminar el hambre, pero puede aliviarla. Los ayudantes también tienen que reaccionar con calma cuando los clientes tienen pedidos. No es fácil satisfacer a todos. Con humor y paciencia conservan la calma. Quien alguna vez fue maltratado puede sentirse allí liberado. Algunos visitantes incluso acuden a la asociación con regularidad. La asociación sirve de lugar de encuentro, y el equipo domina también las conversaciones difíciles. Quiere atenuar conflictos y amortiguar donaciones nuevas cuando una empresa deja de aportar. El responsable confronta a los políticos con las cifras.",
    ],
    [
      { type: "choice", q: "¿Qué reparte la asociación?", options: ["Ropa", "Libros", "Alimentos", "Dinero"], answer: "Alimentos", why: "«Lebensmittel verteilt»" },
      { type: "choice", q: "¿Cuántos empleados tiene la asociación?", options: ["Dos", "Uno", "Cinco", "Diez"], answer: "Dos", why: "«zwei Mitarbeiter»" },
      { type: "choice", q: "¿Qué debe hacer un técnico cuando un aparato falla?", options: ["Comprar uno nuevo", "Solucionar la avería", "Cerrar el local", "Esperar"], answer: "Solucionar la avería", why: "«muss ein Techniker die Störung beheben»" },
      { type: "choice", q: "¿Para qué sirve la asociación además?", options: ["Como escuela", "Como hospital", "Como tienda", "Como lugar de encuentro"], answer: "Como lugar de encuentro", why: "«dient als Treffpunkt»" },
      { type: "tf", q: "El responsable puede eliminar el hambre del todo.", answer: false, why: "«nicht beseitigen, aber … lindern»" },
      { type: "tf", q: "Los ayudantes mantienen la calma con humor y paciencia.", answer: true, why: "«Mit Humor und Geduld bewahren sie ihre Ruhe»" },
    ],
  ),
  "geschehen-b2": reading(
    "Un viaje con obstáculos",
    "Leer un relato de viaje en el que todo sale distinto de lo planeado.",
    [], [],
    "Eine Reise mit Hindernissen",
    [
      "Wir wollten früh am Morgen aufbrechen, doch ein Stau hat uns aufgehalten. Am Grenzübergang durften wir nicht einreisen, weil uns ein Papier fehlte. Wir mussten es noch einholen. Es drohte ein langer Aufenthalt. Das Hotel hinterließ eine Nachricht: Das Abendessen müsse abgesagt werden. Auch das Fest, das man auf der Terrasse abhalten wollte, fiel wegen des Regens aus. Den Ausflug wollten wir später nachholen, wenn der Regen zurückgehen würde. Aus den Gesprächen ergab sich bald ein klares Bild: Die Reise stand unter keinem guten Stern.",
      "Am nächsten Tag stellte sich heraus, dass der Fehler bei der Agentur lag. Es erwies sich, dass das Formular veraltet war. Das hatte sich auf die ganze Planung ausgewirkt. Die Agentur wollte sich mit besserem Service wieder etablieren und erstrebte ein gutes Zeugnis. Eine Entschuldigung sollte erscheinen. Wir konnten die Regeln nicht einschränken, aber wir wollten die Rechnung anfechten. Ein Anwalt versprach, den Vorwurf der Agentur zu entkräften. Auch die Zeitung wollte den Fall anprangern. Das Gesetz begünstigt Reisende, und eine Prüfung erfordert Geduld. Wir hoffen, dass sich das neue System bewähren wird.",
    ],
    [
      "Queríamos partir temprano a la mañana, pero un embotellamiento nos demoró. En el paso fronterizo no nos dejaron ingresar, porque nos faltaba un papel. Todavía teníamos que gestionarlo. Amenazaba una larga estadía. El hotel dejó un mensaje: la cena debía cancelarse. También la fiesta que se quería celebrar en la terraza se suspendió por la lluvia. La excursión queríamos recuperarla más tarde, cuando la lluvia disminuyera. De las conversaciones resultó pronto un cuadro claro: el viaje no tenía buena estrella.",
      "Al día siguiente resultó que el error estaba en la agencia. Se vio que el formulario estaba desactualizado. Eso había repercutido en toda la planificación. La agencia quería volver a establecerse con mejor servicio y aspiraba a una buena evaluación. Debía publicarse una disculpa. No podíamos limitar las reglas, pero queríamos impugnar la factura. Un abogado prometió desvirtuar la acusación de la agencia. También el diario quería denunciar el caso. La ley favorece a los viajeros, y un examen requiere paciencia. Esperamos que el nuevo sistema pruebe su valor.",
    ],
    [
      { type: "choice", q: "¿Qué los demoró por la mañana?", options: ["La lluvia", "Una huelga", "Un embotellamiento", "Un accidente"], answer: "Un embotellamiento", why: "«ein Stau hat uns aufgehalten»" },
      { type: "choice", q: "¿Por qué no pudieron ingresar?", options: ["Les faltaba un papel", "No tenían dinero", "Era feriado", "Estaba cerrado"], answer: "Les faltaba un papel", why: "«weil uns ein Papier fehlte»" },
      { type: "choice", q: "¿Dónde estaba el error según el texto?", options: ["En el hotel", "En la aduana", "En el tren", "En la agencia"], answer: "En la agencia", why: "«der Fehler bei der Agentur lag»" },
      { type: "choice", q: "¿Qué quieren impugnar?", options: ["La visa", "La factura", "El hotel", "El horario"], answer: "La factura", why: "«die Rechnung anfechten»" },
      { type: "tf", q: "La fiesta en la terraza se celebró.", answer: false, why: "«fiel wegen des Regens aus»" },
      { type: "tf", q: "La ley favorece a los viajeros.", answer: true, why: "«Das Gesetz begünstigt Reisende»" },
    ],
  ),
  "wahren-b2": reading(
    "Un día en el museo del castillo",
    "Leer sobre un museo en un castillo antiguo, sus exposiciones y su premio anual.",
    [], [],
    "Das Schloss und sein Museum",
    [
      "Im Schloss auf dem Hügel gibt es ein Museum. Die Gäste dürfen das Schloss besichtigen, aber sie sollen die Bilder nicht anfassen. Wer sich gut auskennen will, soll sich den Plan einprägen und bei Fragen einen Führer hinzuziehen. Der Führer bezieht sich auf alte Quellen und stützt sich auf Bücher. Er hilft, sich die Geschichte zu vergegenwärtigen, und er lässt keine wichtige Zeit aus. Das Museum stellt seltene Bilder aus und befördert Gäste mit einem kleinen Bus vom Bahnhof zum Schloss.",
      "Jedes Jahr will das Museum einen Preis verleihen, und der Verein vergibt auch einen Auftrag für neue Ausstellungen. Wer dem Verein angehört, hat Zugang zu den Archiven. Der Preisträger verkörpert den Mut der Region. Das Thema soll alle angehen. Die Region ist dünn besiedelt, und kleine Museen müssen mit großen Häusern konkurrieren. Der Hagel hat das Dach beschädigt, aber man will das Gebäude behalten. Man will sich nicht mit wenig begnügen und sich den Plänen für einen Abriss widersetzen. Viele sehnen sich nach einem neuen Aufschwung. Wer dazugehören will, kann dem Verein beitreten.",
    ],
    [
      "En el castillo de la colina hay un museo. Los visitantes pueden recorrer el castillo, pero no deben tocar los cuadros. Quien quiera ubicarse bien debe grabarse el plano y consultar a un guía ante preguntas. El guía se refiere a fuentes antiguas y se apoya en libros. Ayuda a hacerse presente la historia y no omite ninguna época importante. El museo exhibe cuadros raros y transporta a los visitantes con un ómnibus pequeño de la estación al castillo.",
      "Cada año el museo quiere otorgar un premio, y la asociación también adjudica un encargo para nuevas exposiciones. Quien pertenece a la asociación tiene acceso a los archivos. El premiado encarna el coraje de la región. El tema debe incumbir a todos. La región es poco poblada, y los museos chicos tienen que competir con las grandes casas. El granizo dañó el techo, pero se quiere conservar el edificio. No se quiere uno conformar con poco y se opone a los planes de demolición. Muchos anhelan un nuevo auge. Quien quiera formar parte puede unirse a la asociación.",
    ],
    [
      { type: "choice", q: "¿Qué no deben hacer los visitantes?", options: ["Sacar fotos", "Hablar", "Comer", "Tocar los cuadros"], answer: "Tocar los cuadros", why: "«sollen die Bilder nicht anfassen»" },
      { type: "choice", q: "¿Cómo llegan los visitantes del tren al castillo?", options: ["A pie", "Con un ómnibus pequeño", "En taxi", "En bicicleta"], answer: "Con un ómnibus pequeño", why: "«mit einem kleinen Bus»" },
      { type: "choice", q: "¿Qué dañó el granizo?", options: ["El jardín", "El techo", "Los cuadros", "La puerta"], answer: "El techo", why: "«das Dach beschädigt»" },
      { type: "choice", q: "¿Cómo es la región?", options: ["Muy poblada", "Poco poblada", "Rica", "Fría"], answer: "Poco poblada", why: "«dünn besiedelt»" },
      { type: "tf", q: "El guía se apoya en libros antiguos.", answer: true, why: "«stützt sich auf Bücher»" },
      { type: "tf", q: "El museo no quiere conservar el edificio.", answer: false, why: "«will das Gebäude behalten»" },
    ],
  ),
};

export const PRACTICE_B2N: Record<string, Lesson> = {
  "handeln-b2": practice(
    "actuar y resolver",
    "Repasar verbos de participar, manejar y resolver con frases nuevas.",
    [
      cz("Sie will sich in der Gemeinde stärker ___.", "Quiere participar más en la comunidad.", ["aufsuchen", "bewerten", "beteiligen", "dienen"], "beteiligen", "«sich beteiligen» = participar."),
      cz("Nach dem Sturm musste man die Schäden schnell ___.", "Después de la tormenta había que solucionar los daños rápido.", ["aufrechterhalten", "betrachten", "aneignen", "beheben"], "beheben", "«beheben» = solucionar (una falla)."),
      cz("Der Chef will ___, dass alle die Regeln kennen.", "El jefe quiere asegurar que todos conozcan las reglas.", ["bewahren", "lindern", "bedienen", "sicherstellen"], "sicherstellen", "«sicherstellen» = asegurar."),
      qz("¿Qué verbo significa «dominar»?", ["beherrschen", "mildern", "aufsuchen", "konfrontieren"], "beherrschen", "«beherrschen» = dominar."),
      qz("¿Cuál oración es correcta?", ["Ich erkundige mir nach dem Preis.", "Ich erkundige mich nach dem Preis.", "Ich erkundige mich für den Preis.", "Ich erkundige mich bei Preis."], "Ich erkundige mich nach dem Preis.", "«sich erkundigen nach + dativo»; reflexivo con «mich»."),
      { kind: "build", es: "Wir müssen sicherstellen, dass alle kommen", answer: "Wir müssen sicherstellen, dass alle kommen", extra: ["können", "wollen", "gehen"] },
      { kind: "write", es: "Quiero participar en el proyecto.", references: ["Ich will mich am Projekt beteiligen"] },
      { kind: "dictation", de: "Die Feuerwehr konnte die Frau befreien", es: "Los bomberos pudieron liberar a la mujer" },
      { kind: "speak", de: "Ich habe mich dafür entschlossen", es: "Me decidí por eso" },
    ],
    "Un proyecto",
    "Dos colegas empiezan un proyecto",
    [
      ["f", "Mia", "Ich habe mich entschlossen, bei dem Projekt mitzuwirken.", "Me decidí a colaborar en el proyecto."],
      ["m", "Ben", "Gut. Du musst dich mit dem Plan befassen. Ich erkundige mich beim Chef.", "Bien. Tenés que ocuparte del plan. Yo me informo con el jefe."],
      ["f", "Mia", "Wir müssen die Aufgaben genau ausführen und Fehler beheben.", "Tenemos que llevar a cabo las tareas con precisión y solucionar los errores."],
      ["m", "Ben", "Genau. Wir sollten schnell reagieren und die Kunden befriedigen.", "Exacto. Deberíamos reaccionar rápido y satisfacer a los clientes."],
      ["f", "Mia", "Dann fangen wir morgen an.", "Entonces empezamos mañana."],
    ],
    [
      { type: "choice", q: "¿Con quién se informa Ben?", options: ["Con Mia", "Con el jefe", "Con un cliente", "Con un técnico"], answer: "Con el jefe", why: "«erkundige mich beim Chef»" },
      { type: "choice", q: "¿Qué tienen que hacer con los errores?", options: ["Ignorarlos", "Ocultarlos", "Solucionarlos", "Contarlos"], answer: "Solucionarlos", why: "«Fehler beheben»" },
      { type: "tf", q: "Mia todavía no se decidió.", answer: false, why: "«Ich habe mich entschlossen»" },
    ],
  ),
  "geschehen-b2": practice(
    "plazos y resultados",
    "Repasar verbos de plazos, resultados y límites con frases nuevas.",
    [
      cz("Wegen der Krankheit musste er den Termin ___.", "Por la enfermedad tuvo que cancelar la cita.", ["einholen", "einreisen", "hinterlassen", "absagen"], "absagen", "«absagen» = cancelar."),
      cz("Die Hitze kann sich negativ auf die Ernte ___.", "El calor puede repercutir negativamente en la cosecha.", ["etablieren", "bewähren", "auswirken", "einreisen"], "auswirken", "«sich auswirken» = repercutir."),
      cz("Der Bericht soll nächste Woche ___.", "El informe debe publicarse la semana próxima.", ["erscheinen", "abhalten", "abweichen", "entkräften"], "erscheinen", "«erscheinen» = publicarse."),
      qz("¿Qué verbo significa «impugnar»?", ["nachholen", "anfechten", "aufhalten", "drohen"], "anfechten", "«anfechten» = impugnar."),
      qz("¿Cuál oración es correcta?", ["Er will die Prüfung ablegt.", "Er will die Prüfung ablegen.", "Er will die Prüfung zu ablegen.", "Er will die Prüfung ablegen zu."], "Er will die Prüfung ablegen.", "Con «will» el verbo va en infinitivo, al final."),
      { kind: "build", es: "Wir müssen den Verbrauch einschränken", answer: "Wir müssen den Verbrauch einschränken", extra: ["dürfen", "kann", "wollen"] },
      { kind: "write", es: "El resultado resultó correcto.", references: ["Das Ergebnis hat sich als richtig erwiesen"] },
      { kind: "dictation", de: "Die Reform wird sich auf die Preise auswirken", es: "La reforma va a repercutir en los precios" },
      { kind: "speak", de: "Wir wollen früh aufbrechen", es: "Queremos partir temprano" },
    ],
    "Un cambio de plan",
    "Dos colegas hablan de una reunión cancelada",
    [
      ["f", "Eva", "Die Sitzung wurde abgesagt. Wir müssen sie nachholen.", "La reunión fue cancelada. Tenemos que recuperarla."],
      ["m", "Karl", "Es hat sich herausgestellt, dass der Saal fehlt. Wir sollten ein Angebot einholen.", "Resultó que falta el salón. Deberíamos recabar una oferta."],
      ["f", "Eva", "Die Verzögerung kann sich auf den Plan auswirken. Wir dürfen nicht vom Zeitplan abweichen.", "La demora puede repercutir en el plan. No podemos desviarnos del cronograma."],
      ["m", "Karl", "Genau. Wir wollen die Sitzung im Mai abhalten.", "Exacto. Queremos celebrar la reunión en mayo."],
      ["f", "Eva", "Dann ist alles geklärt.", "Entonces todo está aclarado."],
    ],
    [
      { type: "choice", q: "¿Qué falta?", options: ["El jefe", "El salón", "El dinero", "El papel"], answer: "El salón", why: "«dass der Saal fehlt»" },
      { type: "choice", q: "¿Cuándo quieren celebrar la reunión?", options: ["En enero", "En julio", "En mayo", "En marzo"], answer: "En mayo", why: "«im Mai abhalten»" },
      { type: "tf", q: "La reunión se hizo como estaba previsto.", answer: false, why: "«wurde abgesagt»" },
    ],
  ),
  "wahren-b2": practice(
    "conocer y pertenecer",
    "Repasar verbos de conocimiento, pertenencia y premios con frases nuevas.",
    [
      cz("Er will einem Sportverein ___.", "Quiere pertenecer a un club deportivo.", ["angehen", "angehören", "ausstellen", "vergeben"], "angehören", "«angehören» = pertenecer."),
      cz("Die Stadt will das alte Gebäude ___: Es ist ein Schatz.", "La ciudad quiere conservar el edificio viejo: es un tesoro.", ["ausrotten", "konkurrieren", "behalten", "befördern"], "behalten", "«behalten» = quedarse con / conservar."),
      cz("Man sollte einen Fachmann ___, bevor man entscheidet.", "Conviene consultar a un especialista antes de decidir.", ["verleihen", "besichtigen", "verkörpern", "hinzuziehen"], "hinzuziehen", "«hinzuziehen» = consultar."),
      qz("¿Qué verbo significa «otorgar» (un premio)?", ["verleihen", "auslassen", "aufspüren", "begnügen"], "verleihen", "«verleihen» = otorgar."),
      qz("¿Cuál oración es correcta?", ["Er gehört den Verein an.", "Er gehört dem Verein an.", "Er gehört im Verein an.", "Er gehört an dem Verein."], "Er gehört dem Verein an.", "«angehören + dativo»: «dem Verein»."),
      { kind: "build", es: "Die Kinder sollen sich gut benehmen", answer: "Die Kinder sollen sich gut benehmen", extra: ["soll", "dürfen", "schlecht"] },
      { kind: "write", es: "Quiere formar parte del grupo.", references: ["Er will zur Gruppe dazugehören"] },
      { kind: "dictation", de: "Das Museum will einen Preis verleihen", es: "El museo quiere otorgar un premio" },
      { kind: "speak", de: "Ich habe mir den Plan eingeprägt", es: "Me grabé el plano" },
    ],
    "Una visita",
    "Dos amigas recorren un castillo",
    [
      ["f", "Uta", "Ich kenne mich hier aus. Wir wollen das Schloss besichtigen.", "Me ubico acá. Queremos visitar el castillo."],
      ["m", "Veit", "Die Bilder darf man nicht anfassen. Man muss sich benehmen.", "Los cuadros no se pueden tocar. Hay que comportarse."],
      ["f", "Uta", "Wir ziehen einen Führer hinzu. Er verkörpert die Geschichte des Hauses.", "Consultamos a un guía. Él encarna la historia de la casa."],
      ["m", "Veit", "Das Museum will einen Preis verleihen. Es muss mit anderen konkurrieren.", "El museo quiere otorgar un premio. Tiene que competir con otros."],
      ["f", "Uta", "Das Thema geht uns alle an.", "El tema nos incumbe a todos."],
    ],
    [
      { type: "choice", q: "¿Qué no se puede hacer con los cuadros?", options: ["Mirarlos", "Fotografiarlos", "Comprarlos", "Tocarlos"], answer: "Tocarlos", why: "«nicht anfassen»" },
      { type: "choice", q: "¿A quién consultan?", options: ["A un guía", "A un policía", "A un médico", "A un vecino"], answer: "A un guía", why: "«einen Führer hinzu»" },
      { type: "tf", q: "El museo no tiene que competir con otros.", answer: false, why: "«muss mit anderen konkurrieren»" },
    ],
  ),
};

export const FREE_PROMPTS_B2N: Record<string, FreePrompt> = {
  "handeln-b2": { prompt: "Contá cómo participaste en un proyecto o grupo: cómo te decidiste, qué aprendiste, qué problema tuviste que solucionar y cómo lo resolviste.", focus: ["sich beteiligen, mitwirken oder sich entschließen", "beheben, sicherstellen oder aufrechterhalten", "reagieren, bewerten oder befriedigen"], minSentences: 5 },
  "geschehen-b2": { prompt: "Contá un viaje o un proyecto que no salió como estaba planeado: qué lo demoró, qué se canceló o recuperó, qué resultó distinto y qué consecuencias tuvo.", focus: ["aufhalten, absagen oder nachholen", "sich herausstellen, sich erweisen oder sich ergeben", "sich auswirken, einschränken oder anfechten"], minSentences: 5 },
  "wahren-b2": { prompt: "Contá una visita a un museo o a un lugar histórico: qué querías visitar, qué no se podía tocar, a quién consultaste, qué premio o grupo conocés y con quién compite ese lugar.", focus: ["besichtigen, anfassen oder hinzuziehen", "angehören, dazugehören oder konkurrieren", "verleihen, vergeben oder ausstellen"], minSentences: 5 },
};

export const THEMATIC_B2N: Record<string, Lesson> = {
  "handeln-b2": thema(
    "conectores del discurso",
    "🔗",
    "Relacionar ideas con conectores como einerseits, andererseits, hinsichtlich, sodass, sofern y ungeachtet.",
    [
      "«Einerseits … andererseits» presenta dos lados de una misma cuestión: «Einerseits ist es teuer, andererseits spart man Zeit».",
      "«Sodass» introduce una consecuencia («de modo que»); «sofern» introduce una condición («siempre que»); «hinsichtlich» y «ungeachtet» van con genitivo.",
    ],
    [
      "«Hinsichtlich + genitivo» = con respecto a: «hinsichtlich der Kosten».",
      "«Ungeachtet + genitivo» = sin tener en cuenta: «ungeachtet der Warnung».",
      "Tras «sodass» y «sofern» el verbo conjugado va al final de la oración.",
    ],
    [
      w("einerseits", "por un lado", "1️⃣", "Einerseits ist es schön.", "Por un lado es lindo."),
      w("andererseits", "por otro lado", "2️⃣", "Andererseits ist es auch teuer.", "Por otro lado también es caro."),
      w("hinsichtlich", "con respecto a", "🔍", "Hinsichtlich der Kosten gibt es keine Probleme.", "Con respecto a los costos no hay problemas."),
      w("sodass", "de modo que", "➡️", "Es regnet, sodass wir drinnen bleiben.", "Llueve, de modo que nos quedamos adentro."),
      w("sofern", "siempre que", "🔐", "Wir kommen, sofern es nicht regnet.", "Vamos, siempre que no llueva."),
      w("ungeachtet", "sin tener en cuenta", "🚫", "Ungeachtet der Kritik machte er weiter.", "Sin tener en cuenta las críticas, siguió.")
    ],
    [
      cz("___ möchte ich ins Ausland ziehen, andererseits will ich bei meiner Familie bleiben.", "Por un lado quiero mudarme al exterior, por otro quiero quedarme con mi familia.", ["Einerseits", "Hinsichtlich", "Sofern", "Ungeachtet"], "Einerseits", "«einerseits» = por un lado."),
      cz("Wir fahren morgen, ___ das Wetter es erlaubt.", "Viajamos mañana, siempre que el clima lo permita.", ["sodass", "hinsichtlich", "andererseits", "sofern"], "sofern", "«sofern» = siempre que."),
      { kind: "write", es: "con respecto a", references: ["hinsichtlich"] },
      { kind: "write", es: "sin tener en cuenta", references: ["ungeachtet"] },
    ],
    "Una decisión",
    "Dos amigas deciden si compran un auto",
    [
      ["f", "Lina", "Einerseits ist ein Auto praktisch, andererseits ist es teuer.", "Por un lado un auto es práctico, por otro es caro."],
      ["m", "Moni", "Hinsichtlich der Kosten bin ich unsicher. Ungeachtet der Preise brauche ich es für die Arbeit.", "Con respecto a los costos estoy insegura. Sin tener en cuenta los precios lo necesito para trabajar."],
      ["f", "Lina", "Ich helfe dir, sofern du es willst. Du sparst Geld, sodass du bald zahlen kannst.", "Te ayudo, siempre que quieras. Ahorrás plata, de modo que pronto podés pagar."],
      ["m", "Moni", "Danke. Dann entscheide ich mich nächste Woche.", "Gracias. Entonces decido la semana próxima."],
      ["f", "Lina", "Gut, ruf mich an.", "Bien, llamame."],
    ],
    [
      { type: "choice", q: "¿Por qué necesita Moni el auto?", options: ["Para viajar", "Para vender", "Para pasear", "Para el trabajo"], answer: "Para el trabajo", why: "«brauche ich es für die Arbeit»" },
      { type: "choice", q: "¿Cuándo decide Moni?", options: ["Hoy", "La semana próxima", "Mañana", "El mes que viene"], answer: "La semana próxima", why: "«nächste Woche»" },
      { type: "tf", q: "Lina ayuda sin ninguna condición.", answer: false, why: "«sofern du es willst»" },
    ],
  ),
  "geschehen-b2": thema(
    "documentos y legado",
    "📄",
    "Hablar de documentos, favores y obras con sustantivos como Fahrerlaubnis, Gefälligkeit, Gehör, Ablaufdatum, Gedankengut, Konstrukt y Lebenswerk.",
    [
      "Estos sustantivos aparecen en trámites y en reflexiones sobre una vida: la «Fahrerlaubnis» (permiso de conducir) y el «Ablaufdatum» (fecha de vencimiento) son datos prácticos.",
      "La «Gefälligkeit» es un favor; el «Gehör» es el oído, y «Gehör finden» significa que alguien te escucha.",
    ],
    [
      "«Gedankengut» = conjunto de ideas de un grupo o época.",
      "«Konstrukt» = construcción mental o teórica.",
      "«Lebenswerk» = la obra principal de una persona a lo largo de su vida.",
    ],
    [
      w("die Fahrerlaubnis", "el permiso de conducir", "🚗", "Er hat keine Fahrerlaubnis.", "No tiene permiso de conducir."),
      w("die Gefälligkeit", "el favor", "🤲", "Das ist nur eine Gefälligkeit.", "Eso es solo un favor."),
      w("das Gehör", "el oído", "👂", "Sein Gehör ist sehr gut.", "Su oído es muy bueno."),
      w("das Ablaufdatum", "la fecha de vencimiento", "📅", "Das Ablaufdatum steht auf der Packung.", "La fecha de vencimiento está en el paquete."),
      w("das Gedankengut", "el pensamiento (ideario)", "💭", "Solches Gedankengut ist gefährlich.", "Ese tipo de ideario es peligroso."),
      w("das Konstrukt", "la construcción (abstracta)", "🏗️", "Das ist ein theoretisches Konstrukt.", "Es una construcción teórica."),
      w("das Lebenswerk", "la obra de toda una vida", "🏛️", "Das Museum ist sein Lebenswerk.", "El museo es la obra de su vida.")
    ],
    [
      cz("Mit achtzehn kann man die ___ machen und Auto fahren.", "A los dieciocho se puede sacar el permiso de conducir y manejar.", ["Fahrerlaubnis", "Gefälligkeit", "Gehör", "Konstrukt"], "Fahrerlaubnis", "«Fahrerlaubnis» = el permiso de conducir."),
      cz("Das ___ der Milch ist morgen: Danach sollte man sie nicht mehr trinken.", "La fecha de vencimiento de la leche es mañana: después no conviene tomarla.", ["Lebenswerk", "Ablaufdatum", "Gedankengut", "Gehör"], "Ablaufdatum", "«Ablaufdatum» = la fecha de vencimiento."),
      { kind: "write", es: "favor", references: ["Gefälligkeit"] },
      { kind: "write", es: "oído", references: ["Gehör"] },
    ],
    "Un homenaje",
    "Dos amigos hablan de un escritor",
    [
      ["f", "Lola", "Das Buch ist sein Lebenswerk. Sein Gedankengut hat viele geprägt.", "El libro es la obra de su vida. Su pensamiento marcó a muchos."],
      ["m", "Fritz", "Er fand Gehör bei den jungen Leuten. Das Konstrukt seiner Theorie ist klar.", "Fue escuchado por los jóvenes. La construcción de su teoría es clara."],
      ["f", "Lola", "Er hat mir einmal eine Gefälligkeit erwiesen. Ich brauchte meine Fahrerlaubnis zurück.", "Una vez me hizo un favor. Necesitaba recuperar mi permiso de conducir."],
      ["m", "Fritz", "Die Ehrung hat kein Ablaufdatum. Sein Name bleibt.", "El homenaje no tiene fecha de vencimiento. Su nombre queda."],
      ["f", "Lola", "Das stimmt.", "Es verdad."],
    ],
    [
      { type: "choice", q: "¿Qué es el libro para el escritor?", options: ["Un hobby", "Un favor", "La obra de su vida", "Un permiso"], answer: "La obra de su vida", why: "«sein Lebenswerk»" },
      { type: "choice", q: "¿Quién lo escuchó?", options: ["Los políticos", "Los jóvenes", "Los bancos", "Los vecinos"], answer: "Los jóvenes", why: "«Gehör bei den jungen Leuten»" },
      { type: "tf", q: "El homenaje tiene fecha de vencimiento.", answer: false, why: "«kein Ablaufdatum»" },
    ],
  ),
  "wahren-b2": thema(
    "regiones y expresiones",
    "🗺️",
    "Usar expresiones sueltas como dünn besiedelt, Mittelmaß, Sachgebiet, Stimmungsbild, Unterfangen, Europäische Union, sich sehnen y außer Acht lassen.",
    [
      "Estas expresiones aparecen en textos sobre política y sociedad: «dünn besiedelt» describe una región con poca gente, y la «Europäische Union» es la unión de estados europeos.",
      "El «Stimmungsbild» es un panorama de opinión; el «Unterfangen» es una empresa difícil o arriesgada.",
    ],
    [
      "«Mittelmaß» = nivel medio, sin destacarse; suele tener un matiz negativo.",
      "«Sachgebiet» = área temática: «auf dem Sachgebiet Recht».",
      "«außer Acht lassen» = dejar de lado, no tener en cuenta algo importante.",
    ],
    [
      w("dünn besiedelt", "poco poblado", "🏞️", "Die Gegend ist dünn besiedelt.", "La zona está poco poblada."),
      w("außer Acht lassen", "dejar de lado", "🙈", "Man darf diesen Punkt nicht außer Acht lassen.", "No se debe dejar de lado este punto."),
      w("das Mittelmaß", "la mediocridad", "➖", "Er gibt sich nicht mit Mittelmaß zufrieden.", "No se conforma con la mediocridad."),
      w("das Sachgebiet", "el área temática", "📚", "Er ist Experte auf diesem Sachgebiet.", "Es experto en esta área."),
      w("das Stimmungsbild", "el panorama de opinión", "📊", "Die Umfrage liefert ein Stimmungsbild.", "La encuesta da un panorama de opinión."),
      w("das Unterfangen", "la empresa (acción arriesgada)", "🧗", "Das ist ein riskantes Unterfangen.", "Es una empresa arriesgada."),
      w("die Europäische Union", "la Unión Europea", "🇪🇺", "Die Europäische Union hat viele Mitglieder.", "La Unión Europea tiene muchos miembros."),
      w("sich sehnen", "anhelar", "💭", "Wir sehnen uns nach Ruhe.", "Anhelamos tranquilidad.")
    ],
    [
      cz("Das Land ist ___: Auf einem Quadratkilometer leben nur wenige Menschen.", "El país es poco poblado: en un kilómetro cuadrado viven pocas personas.", ["Mittelmaß", "Sachgebiet", "Unterfangen", "dünn besiedelt"], "dünn besiedelt", "«dünn besiedelt» = poco poblado."),
      cz("Die ___ hat ihren Sitz in Brüssel.", "La Unión Europea tiene su sede en Bruselas.", ["Europäische Union", "Stimmungsbild", "Mittelmaß", "Sachgebiet"], "Europäische Union", "«Europäische Union» = la Unión Europea."),
      { kind: "write", es: "anhelar", references: ["sich sehnen"] },
      { kind: "write", es: "mediocridad", references: ["Mittelmaß"] },
    ],
    "Un debate",
    "Dos colegas hablan de una consulta sobre un tema europeo",
    [
      ["f", "Mara", "Die Umfrage ist ein Stimmungsbild. Sie betrifft das Sachgebiet Umwelt.", "La encuesta es un panorama de opinión. Afecta al área del medio ambiente."],
      ["m", "Nils", "Wir dürfen die Regionen nicht außer Acht lassen. Dünn besiedelte Gebiete brauchen Hilfe.", "No podemos dejar de lado las regiones. Las zonas poco pobladas necesitan ayuda."],
      ["f", "Mara", "Die Europäische Union plant ein großes Unterfangen. Mittelmaß reicht nicht.", "La Unión Europea planea una gran empresa. La mediocridad no alcanza."],
      ["m", "Nils", "Viele sehnen sich nach klaren Regeln. Das Projekt hat Zukunft.", "Muchos anhelan reglas claras. El proyecto tiene futuro."],
      ["f", "Mara", "Hoffentlich.", "Ojalá."],
    ],
    [
      { type: "choice", q: "¿Qué es la encuesta?", options: ["Una ley", "Una multa", "Un panorama de opinión", "Un plan"], answer: "Un panorama de opinión", why: "«ein Stimmungsbild»" },
      { type: "choice", q: "¿Qué zonas necesitan ayuda?", options: ["Las grandes ciudades", "Las costas", "Las poco pobladas", "Las islas"], answer: "Las poco pobladas", why: "«Dünn besiedelte Gebiete brauchen Hilfe»" },
      { type: "tf", q: "Según Mara, la mediocridad alcanza.", answer: false, why: "«Mittelmaß reicht nicht»" },
    ],
  ),
};

export const LONG_B2N: Record<string, Lesson> = {
  "handeln-b2": listening(
    "una entrevista de voluntariado",
    "Seguir una entrevista en la que se pregunta cómo participar en un voluntariado y qué se sabe hacer.",
    "La entrevista",
    "Una coordinadora entrevista a un candidato para un voluntariado en un banco de alimentos",
    [
      ["f", "Frau Hartmann", "Guten Tag, Herr Kuhn. Möchten Sie sich an unserem Projekt beteiligen?", "Buenos días, Herr Kuhn. ¿Quiere participar en nuestro proyecto?"],
      ["m", "Herr Kuhn", "Ja. Ich habe mich schon erkundigt und mich für die Arbeit entschlossen.", "Sí. Ya me informé y me decidí por el trabajo."],
      ["f", "Frau Hartmann", "Was haben Sie sich dafür angeeignet?", "¿Qué aprendió para ello?"],
      ["m", "Herr Kuhn", "Ich beherrsche den Umgang mit Kühlräumen und kann die Geräte bedienen.", "Domino el trabajo con cámaras frías y sé manejar los aparatos."],
      ["f", "Frau Hartmann", "Können Sie bei der Planung mitwirken?", "¿Puede colaborar en la planificación?"],
      ["m", "Herr Kuhn", "Gern. Ich will mich mit dem Budget befassen und die Arbeit ausführen.", "Con gusto. Quiero ocuparme del presupuesto y llevar a cabo el trabajo."],
      ["f", "Frau Hartmann", "Wie reagieren Sie, wenn ein Gerät ausfällt?", "¿Cómo reacciona si un aparato falla?"],
      ["m", "Herr Kuhn", "Ruhig. Ich versuche, die Störung zu beheben, und bewahre meine Ruhe.", "Con calma. Intento solucionar la falla y conservo la calma."],
      ["f", "Frau Hartmann", "Einerseits brauchen wir Tempo, andererseits Sorgfalt. Wir müssen sicherstellen, dass kein Essen verloren geht.", "Por un lado necesitamos rapidez, por otro cuidado. Tenemos que asegurar que no se pierda comida."],
      ["m", "Herr Kuhn", "Das verstehe ich. Ich will auch die Wünsche der Kunden befriedigen.", "Lo entiendo. También quiero satisfacer los deseos de los clientes."],
      ["f", "Frau Hartmann", "Sehr gut. Hinsichtlich der Arbeitszeiten gibt es etwas Spielraum.", "Muy bien. Con respecto a los horarios hay algo de margen."],
      ["m", "Herr Kuhn", "Ungeachtet der Uhrzeit komme ich gern.", "Sin importar la hora, vengo con gusto."],
      ["f", "Frau Hartmann", "Dann beginnen Sie morgen, sofern Sie die Papiere mitbringen.", "Entonces empieza mañana, siempre que traiga los papeles."],
      ["m", "Herr Kuhn", "Natürlich. Ich suche gleich noch das Büro auf.", "Por supuesto. Ahora mismo paso también por la oficina."],
    ],
    [
      { type: "choice", q: "¿Qué sabe manejar Herr Kuhn?", options: ["Los autos", "Los aparatos y las cámaras frías", "Las computadoras", "Los barcos"], answer: "Los aparatos y las cámaras frías", why: "«Kühlräumen … Geräte bedienen»" },
      { type: "choice", q: "¿De qué quiere ocuparse?", options: ["Del tránsito", "De los menús", "De la limpieza", "Del presupuesto"], answer: "Del presupuesto", why: "«mit dem Budget befassen»" },
      { type: "choice", q: "¿Cómo reacciona cuando un aparato falla?", options: ["Con enojo", "Con pánico", "Con calma", "Con indiferencia"], answer: "Con calma", why: "«Ruhig»" },
      { type: "choice", q: "¿Qué tienen que asegurar?", options: ["Que todos cobren", "Que no se pierda comida", "Que haya música", "Que llegue gente"], answer: "Que no se pierda comida", why: "«dass kein Essen verloren geht»" },
      { type: "choice", q: "¿Con qué condición empieza mañana?", options: ["Que pague", "Que traiga los papeles", "Que venga con alguien", "Que avise"], answer: "Que traiga los papeles", why: "«sofern Sie die Papiere mitbringen»" },
      { type: "tf", q: "Hay algo de margen con los horarios.", answer: true, why: "«etwas Spielraum»" },
      { type: "tf", q: "Herr Kuhn no quiere satisfacer a los clientes.", answer: false, why: "«Ich will auch die Wünsche der Kunden befriedigen»" },
    ],
  ),
  "geschehen-b2": listening(
    "una charla sobre un viaje con problemas",
    "Seguir una charla en una agencia sobre un viaje que salió mal y qué se puede reclamar.",
    "En la agencia",
    "Una empleada de una agencia de viajes conversa con un cliente sobre un viaje con problemas",
    [
      ["f", "Frau Weber", "Guten Tag, Herr Dietz. Wie war Ihre Reise, und was hat Sie unterwegs aufgehalten?", "Buenos días, Herr Dietz. ¿Cómo fue su viaje y qué lo demoró en el camino?"],
      ["m", "Herr Dietz", "Ein Stau. Wir wollten früh aufbrechen, aber wir kamen spät an der Grenze an.", "Un embotellamiento. Queríamos partir temprano, pero llegamos tarde a la frontera."],
      ["f", "Frau Weber", "Konnten Sie einreisen?", "¿Pudieron ingresar?"],
      ["m", "Herr Dietz", "Erst nach Stunden. Wir mussten ein Papier einholen.", "Recién después de horas. Tuvimos que gestionar un papel."],
      ["f", "Frau Weber", "Und das Hotel?", "¿Y el hotel?"],
      ["m", "Herr Dietz", "Es hat das Abendessen abgesagt. Das Fest ließ sich nicht abhalten.", "Canceló la cena. La fiesta no pudo celebrarse."],
      ["f", "Frau Weber", "Wollen Sie den Ausflug nachholen?", "¿Quiere recuperar la excursión?"],
      ["m", "Herr Dietz", "Vielleicht. Es hat sich herausgestellt, dass der Fehler bei Ihnen lag.", "Quizás. Resultó que el error estaba de su lado."],
      ["f", "Frau Weber", "Das wird sich auf unsere Rechnung auswirken. Wir wollen den Schaden begrenzen.", "Eso va a repercutir en nuestra factura. Queremos limitar el daño."],
      ["m", "Herr Dietz", "Ich will die Rechnung anfechten. Mein Anwalt kann den Vorwurf entkräften.", "Quiero impugnar la factura. Mi abogado puede desvirtuar la acusación."],
      ["f", "Frau Weber", "Das Gesetz begünstigt Reisende. Eine Entschuldigung soll erscheinen.", "La ley favorece a los viajeros. Debe publicarse una disculpa."],
      ["m", "Herr Dietz", "Gut. Hoffentlich bewährt sich das neue System.", "Bien. Ojalá el nuevo sistema pruebe su valor."],
      ["f", "Frau Weber", "Ich hoffe es auch. Wir wollen uns wieder etablieren.", "Yo también lo espero. Queremos volver a establecernos."],
      ["m", "Herr Dietz", "Dann hinterlasse ich meine Adresse.", "Entonces dejo mi dirección."],
    ],
    [
      { type: "choice", q: "¿Qué demoró a Herr Dietz?", options: ["La lluvia", "Un embotellamiento", "Una huelga", "Un accidente"], answer: "Un embotellamiento", why: "«Ein Stau»" },
      { type: "choice", q: "¿Qué tuvo que gestionar en la frontera?", options: ["Un seguro", "Un pasaje", "Una reserva", "Un papel"], answer: "Un papel", why: "«ein Papier einholen»" },
      { type: "choice", q: "¿Qué canceló el hotel?", options: ["El desayuno", "El cuarto", "La excursión", "La cena"], answer: "La cena", why: "«das Abendessen abgesagt»" },
      { type: "choice", q: "¿Dónde estaba el error?", options: ["En el hotel", "En la frontera", "En el tren", "En la agencia"], answer: "En la agencia", why: "«der Fehler bei Ihnen lag»" },
      { type: "choice", q: "¿Qué quiere hacer con la factura?", options: ["Pagarla", "Ignorarla", "Impugnarla", "Venderla"], answer: "Impugnarla", why: "«Rechnung anfechten»" },
      { type: "tf", q: "La ley favorece a los viajeros.", answer: true, why: "«begünstigt Reisende»" },
      { type: "tf", q: "Herr Dietz deja su dirección.", answer: true, why: "«hinterlasse ich meine Adresse»" },
    ],
  ),
  "wahren-b2": listening(
    "una charla en el museo",
    "Seguir una charla con un guía de museo sobre la visita, las obras, el club y el premio anual.",
    "En el museo",
    "Un guía de museo conversa con una visitante sobre el castillo y el premio anual",
    [
      ["m", "Herr Lang", "Guten Tag, Frau Berg. Kennen Sie sich in unserem Museum schon aus, und möchten Sie das Schloss besichtigen?", "Buenos días, Frau Berg. ¿Ya se ubica en nuestro museo y quiere recorrer el castillo?"],
      ["f", "Frau Berg", "Ja gern. Ich habe mir den Plan eingeprägt. Darf man die Bilder anfassen?", "Sí, con gusto. Me grabé el plano. ¿Se pueden tocar los cuadros?"],
      ["m", "Herr Lang", "Nein, bitte nicht. Es soll nichts beschädigt werden.", "No, por favor. No debe dañarse nada."],
      ["f", "Frau Berg", "Worauf beziehen sich Ihre Informationen?", "¿En qué se basan sus informaciones?"],
      ["m", "Herr Lang", "Wir stützen uns auf alte Quellen. Bei Fragen ziehen wir Experten hinzu.", "Nos apoyamos en fuentes antiguas. Ante preguntas consultamos a expertos."],
      ["f", "Frau Berg", "Stellen Sie seltene Bilder aus?", "¿Exhiben cuadros raros?"],
      ["m", "Herr Lang", "Ja, und wir wollen jedes Jahr einen Preis verleihen. Der Preisträger verkörpert den Mut der Region.", "Sí, y queremos otorgar cada año un premio. El premiado encarna el coraje de la región."],
      ["f", "Frau Berg", "Wer gehört zu Ihrem Verein?", "¿Quién pertenece a su asociación?"],
      ["m", "Herr Lang", "Viele Bürger gehören dem Verein an. Wer dazugehören will, ist willkommen.", "Muchos ciudadanos pertenecen a la asociación. Quien quiera formar parte es bienvenido."],
      ["f", "Frau Berg", "Das Museum muss doch mit großen Häusern konkurrieren.", "El museo tiene que competir con las grandes casas."],
      ["m", "Herr Lang", "Ja. Die Region ist dünn besiedelt. Wir wollen uns nicht mit Mittelmaß begnügen.", "Sí. La región es poco poblada. No queremos conformarnos con la mediocridad."],
      ["f", "Frau Berg", "Ist es ein schwieriges Unterfangen?", "¿Es una empresa difícil?"],
      ["m", "Herr Lang", "Ja, aber die Stadt kommt uns entgegen. Sie will das Dach reparieren, das der Hagel beschädigt hat.", "Sí, pero la ciudad nos viene al encuentro. Quiere reparar el techo que dañó el granizo."],
      ["f", "Frau Berg", "Das freut mich. Ich komme wieder.", "Me alegra. Voy a volver."],
    ],
    [
      { type: "choice", q: "¿Qué se grabó Frau Berg?", options: ["El nombre", "La hora", "El plano", "El precio"], answer: "El plano", why: "«den Plan eingeprägt»" },
      { type: "choice", q: "¿En qué se apoya el museo?", options: ["En fuentes antiguas", "En encuestas", "En libros nuevos", "En fotos"], answer: "En fuentes antiguas", why: "«alte Quellen»" },
      { type: "choice", q: "¿Qué encarna el premiado?", options: ["El dinero", "La fama", "La edad", "El coraje de la región"], answer: "El coraje de la región", why: "«den Mut der Region»" },
      { type: "choice", q: "¿Cómo es la región?", options: ["Muy poblada", "Poco poblada", "Rica", "Fría"], answer: "Poco poblada", why: "«dünn besiedelt»" },
      { type: "choice", q: "¿Qué dañó el techo?", options: ["El viento", "El fuego", "El granizo", "La nieve"], answer: "El granizo", why: "«das der Hagel beschädigt hat»" },
      { type: "tf", q: "Se pueden tocar los cuadros.", answer: false, why: "«bitte nicht»" },
      { type: "tf", q: "Frau Berg va a volver.", answer: true, why: "«Ich komme wieder»" },
    ],
  ),
};
