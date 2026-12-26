// Extras de la biblioteca y la escucha libre: 3 lecturas y 2 escuchas de C1, y 6 escuchas de A1 (LISTENING_A1B).
// Se suman al final de library.ts y listening.ts.

import type { ListenQuestion, DialogueLine, Speaker } from "../curriculum.ts";
import type { LibraryText } from "./library.ts";
import type { ListenPiece } from "./listening.ts";

const L = (who: Speaker, name: string, de: string, es: string): DialogueLine => ({ who, name, de, es });
const c = (q: string, options: string[], why: string): ListenQuestion => ({ type: "choice", q, options, answer: options[0], why });
const tf = (q: string, answer: boolean, why: string): ListenQuestion => ({ type: "tf", q, answer, why });
const fi = (q: string, answers: string[], why: string): ListenQuestion => ({ type: "fill", q, answers, hint: "un número", why });

export const LIBRARY_C: LibraryText[] = [
  {
    id: "vergessenwerden", level: "C1", emoji: "🕳️", topic: "El derecho al olvido en internet",
    reading: {
      title: "Das Recht auf Vergessenwerden",
      text: [
        "Was einmal im Internet steht, bleibt oft jahrelang auffindbar. Ein Zeitungsartikel über einen Rechtsstreit, ein Foto aus der Jugend oder ein unbedachter Kommentar können Jahre später noch auftauchen, wenn jemand den Namen der betroffenen Person in eine Suchmaschine eingibt. Für viele Menschen ist das eine Belastung, vor allem dann, wenn die Informationen veraltet oder nur eingeschränkt zutreffend sind.",
        "Aus diesem Grund haben europäische Gerichte ein sogenanntes Recht auf Vergessenwerden anerkannt. Es erlaubt Betroffenen, unter bestimmten Voraussetzungen zu verlangen, dass Suchmaschinen Verweise auf bestimmte Seiten aus den Ergebnislisten entfernen. Die Seiten selbst bleiben dabei bestehen; gelöscht wird lediglich der bequeme Weg dorthin. Dennoch greift diese Regelung tief in die Interessen mehrerer Beteiligter ein.",
        "Befürworter betonen, dass Menschen eine zweite Chance verdienen. Wer vor zwanzig Jahren einen Fehler gemacht hat, sollte nicht für immer an ihm gemessen werden, zumal sich Bewerber heute häufig vorab im Netz über Personen informieren. Der Schutz der Privatsphäre, so ihr Argument, darf nicht davon abhängen, ob eine Information technisch noch zugänglich ist.",
        "Kritiker halten dagegen, dass das Recht die Meinungs- und Pressefreiheit gefährde. Wenn berechtigte Berichte schwerer zu finden sind, wird es für Journalisten und die Öffentlichkeit mühsamer, Zusammenhänge nachzuvollziehen. Zudem entscheiden zunächst private Unternehmen darüber, welche Anträge berechtigt sind, obwohl es sich um eine Abwägung handelt, die man eigentlich Gerichten zutrauen würde.",
        "In der Praxis wird deshalb jeder Fall einzeln geprüft. Berücksichtigt werden unter anderem die Art der Information, die Rolle der Person im öffentlichen Leben und die Zeit, die seit dem Ereignis vergangen ist. Ein Politiker, dessen Entscheidungen noch heute von Bedeutung sind, hat geringere Aussichten auf Erfolg als eine Privatperson, über die nur einmal am Rande berichtet wurde.",
        "Ein weiteres Problem betrifft die Reichweite. Gilt das Recht nur für Suchanfragen innerhalb Europas, bleiben die Verweise außerhalb der Union sichtbar; wollte man sie weltweit entfernen, könnten andere Staaten ihre eigenen Maßstäbe durchsetzen und damit Informationen unterdrücken. Das Gleichgewicht zwischen Persönlichkeitsschutz und Informationsfreiheit bleibt daher eine Dauerbaustelle, an der Gesetzgeber und Gerichte weiterarbeiten werden.",
      ],
      translation: [
        "Lo que alguna vez está en internet suele seguir pudiéndose encontrar durante años. Un artículo de diario sobre un litigio, una foto de la juventud o un comentario irreflexivo pueden aparecer años después, si alguien escribe el nombre de la persona afectada en un buscador. Para muchas personas esto es una carga, sobre todo cuando la información está desactualizada o solo es válida en parte.",
        "Por eso los tribunales europeos reconocieron un llamado derecho al olvido. Permite a los afectados exigir, bajo ciertas condiciones, que los buscadores quiten de las listas de resultados los enlaces a determinadas páginas. Las páginas mismas siguen existiendo; lo único que se borra es el camino cómodo hacia ellas. Aun así, esta regulación interviene hondo en los intereses de varias partes.",
        "Los defensores subrayan que las personas merecen una segunda oportunidad. Quien cometió un error hace veinte años no debería ser medido por él para siempre, tanto más cuanto que hoy los candidatos suelen informarse de antemano sobre las personas en la red. La protección de la privacidad, según su argumento, no puede depender de si una información sigue siendo técnicamente accesible.",
        "Los críticos replican que el derecho pone en peligro la libertad de expresión y de prensa. Si los informes legítimos son más difíciles de encontrar, resulta más trabajoso para periodistas y público reconstruir los contextos. Además, deciden primero empresas privadas qué solicitudes son legítimas, aunque se trata de una ponderación que en realidad se confiaría a los tribunales.",
        "En la práctica, por eso, cada caso se examina por separado. Se consideran, entre otras cosas, el tipo de información, el papel de la persona en la vida pública y el tiempo transcurrido desde el hecho. Un político cuyas decisiones siguen siendo relevantes hoy tiene menos posibilidades de éxito que un particular sobre quien se informó una sola vez de pasada.",
        "Otro problema se refiere al alcance. Si el derecho rige solo para las búsquedas dentro de Europa, los enlaces siguen visibles fuera de la Unión; si se quisiera quitarlos en todo el mundo, otros Estados podrían imponer sus propios criterios y así suprimir información. El equilibrio entre protección de la personalidad y libertad de información sigue siendo, por eso, una obra permanente en la que legisladores y tribunales seguirán trabajando.",
      ],
      questions: [
        c("¿Qué elimina exactamente el derecho al olvido en los buscadores?", ["Los enlaces en las listas de resultados, no las páginas", "Las páginas completas", "Los nombres de los usuarios", "Los comentarios de los lectores"], "«gelöscht wird lediglich der bequeme Weg dorthin»."),
        c("¿Qué argumento dan los defensores?", ["Que las personas merecen una segunda oportunidad", "Que internet es peligroso", "Que los diarios deberían cobrar", "Que los buscadores son ilegales"], "«eine zweite Chance verdienen»."),
        c("¿Qué temen los críticos?", ["Un daño a la libertad de expresión y de prensa", "Que suba el precio de internet", "Que haya menos buscadores", "Que se prohíban las fotos"], "«Meinungs- und Pressefreiheit gefährde»."),
        c("¿Por qué es problemático que decidan empresas privadas?", ["Porque es una ponderación que parecería propia de los tribunales", "Porque cobran por decidir", "Porque tardan años", "Porque no conocen internet"], "«Abwägung ... Gerichten zutrauen»."),
        c("¿Quién tiene menos posibilidades de éxito con su solicitud?", ["Un político cuyas decisiones siguen siendo relevantes", "Una persona que apareció una vez en un diario", "Un estudiante", "Un jubilado"], "«Ein Politiker ... geringere Aussichten»."),
        tf("Según el texto, el derecho solo rige dentro de Europa y por eso los enlaces siguen visibles fuera de la Unión.", true, "«Verweise außerhalb der Union sichtbar»."),
        c("¿Cómo califica el texto el equilibrio entre privacidad e información?", ["Como una obra permanente", "Como un asunto resuelto", "Como una moda", "Como un problema menor"], "«Dauerbaustelle»."),
      ],
    },
  },
  {
    id: "pflege-zukunft", level: "C1", emoji: "🏥", topic: "El futuro del cuidado de mayores",
    reading: {
      title: "Wer pflegt uns morgen?",
      text: [
        "Die Gesellschaft altert, und mit ihr wächst der Bedarf an Pflege. Schon heute fehlen in vielen Ländern Fachkräfte, und die Prognosen deuten darauf hin, dass sich die Lücke in den kommenden Jahrzehnten vergrößern wird. Der Beruf gilt als körperlich und seelisch anstrengend, die Bezahlung als zu niedrig, und viele Beschäftigte verlassen die Branche nach wenigen Jahren wieder.",
        "Ein Teil der Pflege wird von Angehörigen geleistet, meist von Frauen, die ihren Beruf einschränken oder aufgeben. Dieses Modell stößt an Grenzen: Familien sind kleiner geworden, Kinder wohnen oft weit entfernt, und viele Pflegende fühlen sich überfordert. Politiker sprechen gern von der Würde des Alters, doch zwischen Sonntagsreden und tatsächlicher Finanzierung klafft häufig eine Lücke.",
        "Technische Lösungen werden daher mit Hoffnung betrachtet. Sensoren erkennen Stürze, Roboter heben Patienten an, und digitale Dokumentation soll Zeit sparen. Fachleute mahnen jedoch, dass Technik die menschliche Zuwendung nicht ersetzen kann. Wo Maschinen Routinearbeiten übernehmen, bleibt im besten Fall mehr Zeit für Gespräche; im schlechtesten Fall dient sie nur dazu, noch mehr Personal einzusparen.",
        "Auch die Anwerbung ausländischer Pflegekräfte wird diskutiert. Sie kann kurzfristig Engpässe lindern, wirft aber Fragen auf: Fehlt das Personal dann in den Herkunftsländern, und werden die Neuankömmlinge fair behandelt und angemessen eingearbeitet? Eine Politik, die nur die Lücken stopft, ohne die Arbeitsbedingungen zu verbessern, wird das Problem lediglich verlagern.",
        "Entscheidend dürfte sein, den Beruf attraktiver zu machen. Dazu gehören bessere Löhne, verlässliche Dienstpläne, Aufstiegsmöglichkeiten und eine Wertschätzung, die sich nicht in Applaus erschöpft. Wer heute Pflegekräfte gewinnen will, muss ihnen zeigen, dass ihre Arbeit nicht nur gebraucht, sondern auch gerecht entlohnt wird.",
        "Schließlich stellt sich die Frage der Finanzierung. Pflege ist teuer, und ob sie über Beiträge, Steuern oder private Vorsorge bezahlt wird, ist eine politische Entscheidung mit erheblichen Verteilungswirkungen. Es wäre ehrlicher, diese Debatte offen zu führen, statt sie weiter zu vertagen, denn jeder Aufschub verteuert die Lösung, die ohnehin unausweichlich ist.",
      ],
      translation: [
        "La sociedad envejece y con ella crece la necesidad de cuidados. Ya hoy faltan profesionales en muchos países, y los pronósticos indican que la brecha se ampliará en las próximas décadas. La profesión se considera física y mentalmente agotadora, el pago demasiado bajo, y muchos empleados dejan el sector después de pocos años.",
        "Una parte de los cuidados la prestan familiares, casi siempre mujeres, que reducen o abandonan su trabajo. Este modelo llega a sus límites: las familias se achicaron, los hijos suelen vivir lejos y muchos cuidadores se sienten desbordados. Los políticos hablan con gusto de la dignidad de la vejez, pero entre los discursos de domingo y la financiación real suele abrirse una brecha.",
        "Por eso las soluciones técnicas se miran con esperanza. Los sensores detectan caídas, los robots levantan pacientes y la documentación digital debería ahorrar tiempo. Los especialistas advierten, sin embargo, que la tecnología no puede reemplazar la atención humana. Donde las máquinas asumen las tareas rutinarias, en el mejor de los casos queda más tiempo para conversar; en el peor, solo sirve para ahorrar todavía más personal.",
        "También se discute la contratación de personal extranjero. A corto plazo puede aliviar cuellos de botella, pero plantea preguntas: ¿falta entonces el personal en los países de origen? ¿Se trata con justicia a los recién llegados y se los capacita adecuadamente? Una política que solo tapa agujeros sin mejorar las condiciones de trabajo no hará más que trasladar el problema.",
        "Lo decisivo será hacer la profesión más atractiva. Eso incluye mejores salarios, horarios confiables, posibilidades de ascenso y una valoración que no se agote en aplausos. Quien hoy quiera ganar cuidadores debe mostrarles que su trabajo no solo se necesita, sino que también se remunera de forma justa.",
        "Por último, surge la cuestión de la financiación. Los cuidados son caros, y que se paguen con aportes, impuestos o previsión privada es una decisión política con efectos distributivos considerables. Sería más honesto llevar este debate abiertamente en lugar de seguir postergándolo, porque cada aplazamiento encarece la solución, que de todos modos es inevitable.",
      ],
      questions: [
        c("¿Por qué muchos empleados dejan el sector?", ["Es agotador y está mal pagado", "Hay demasiados pacientes felices", "Hay demasiada tecnología", "No hay horarios"], "«anstrengend ... zu niedrig»."),
        c("¿Qué límite tiene el cuidado por parte de familiares?", ["Familias más chicas, hijos lejos y cuidadores desbordados", "Falta de interés", "Prohibición legal", "Costos de transporte"], "«Familien sind kleiner geworden»."),
        c("¿Qué advierten los especialistas sobre la tecnología?", ["Que no puede reemplazar la atención humana", "Que es peligrosa", "Que es demasiado cara", "Que no funciona"], "«menschliche Zuwendung nicht ersetzen»."),
        c("¿Qué riesgo ve el texto en contratar personal extranjero sin mejorar las condiciones?", ["Solo se traslada el problema", "Sube el desempleo", "Baja la calidad del idioma", "Se cierran hospitales"], "«lediglich verlagern»."),
        c("¿Qué hace falta para que la profesión sea atractiva?", ["Mejores sueldos, horarios confiables y ascenso", "Más publicidad", "Más aplausos", "Menos pacientes"], "«bessere Löhne, verlässliche Dienstpläne»."),
        tf("El texto propone postergar el debate sobre la financiación.", false, "«offen zu führen, statt ... zu vertagen»."),
        c("¿Qué pasa con cada aplazamiento según el texto?", ["Encarece la solución", "La hace innecesaria", "La abarata", "La vuelve voluntaria"], "«verteuert die Lösung»."),
      ],
    },
  },
  {
    id: "ehrenamt-staat", level: "C1", emoji: "🤝", topic: "Voluntariado y responsabilidad del Estado",
    reading: {
      title: "Ehrenamt: Stütze oder Ersatz?",
      text: [
        "Millionen Menschen engagieren sich ehrenamtlich: in der Feuerwehr, in Sportvereinen, in der Flüchtlingshilfe oder bei der Tafel. Ohne ihre unbezahlte Arbeit würden viele Angebote nicht existieren, und die Gesellschaft wäre ärmer, nicht nur materiell, sondern auch im Zusammenhalt. Politiker aller Parteien loben das Ehrenamt bei jeder Gelegenheit als Rückgrat der Demokratie.",
        "Gerade dieses Lob weckt jedoch Misstrauen. Kritiker fragen, ob der Staat Aufgaben auf Freiwillige abwälzt, für die er eigentlich selbst zuständig wäre. Wenn Bibliotheken, Schwimmbäder oder Beratungsstellen nur noch durch Ehrenamtliche geöffnet bleiben, erscheint Engagement weniger als freie Entscheidung denn als Notbehelf. Ehrenamt ersetzt dann stillschweigend, was durch Steuern finanziert werden müsste.",
        "Befürworter widersprechen: Bürgerschaftliches Engagement sei kein Sparmodell, sondern Ausdruck von Selbstbestimmung. Viele Initiativen entstehen gerade dort, wo staatliche Angebote fehlen oder zu schwerfällig sind, und sie können flexibel auf Bedürfnisse reagieren. Entscheidend sei, dass der Staat die Rahmenbedingungen schaffe, statt die Verantwortung abzugeben. Ein Verein, der ein Dorffest organisiert oder Nachhilfe für Kinder anbietet, erfüllt oft Wünsche, die weder eine Behörde noch ein Unternehmen im Blick hätte, und stärkt dabei das Gefühl, gemeinsam etwas bewegen zu können.",
        "Dazu gehört, dass Ehrenamtliche nicht überfordert werden. Wer Menschen in Krisen begleitet oder Hilfsgüter organisiert, braucht Schulungen, Ansprechpartner und gegebenenfalls Entlastung durch hauptamtliche Kräfte. Ohne solche Strukturen verlieren Vereine ihre Aktiven, und das Engagement erlischt, sobald die Begeisterung der Gründer nachlässt.",
        "Hinzu kommt ein Gerechtigkeitsproblem. Wer sich unbezahlt engagiert, muss es sich leisten können; Menschen mit wenig Zeit oder Geld sind unter den Freiwilligen oft unterrepräsentiert. Dadurch drohen Angebote an den Bedürfnissen jener vorbeizugehen, die sie am dringendsten bräuchten, weil ihre Perspektive in den Gremien fehlt.",
        "Eine tragfähige Lösung dürfte daher in einer klaren Arbeitsteilung liegen: Der Staat sichert die Grundversorgung und finanziert Strukturen, das Ehrenamt ergänzt sie und bringt Nähe, Ideen und Menschlichkeit ein. Solange diese Rollen verschwimmen, wird das Lob für die Freiwilligen auf Dauer hohl klingen.",
      ],
      translation: [
        "Millones de personas se comprometen de forma voluntaria: en los bomberos, en clubes deportivos, en la ayuda a refugiados o en los bancos de alimentos. Sin su trabajo no remunerado muchas ofertas no existirían y la sociedad sería más pobre, no solo materialmente, sino también en cohesión. Políticos de todos los partidos elogian el voluntariado en cada ocasión como columna vertebral de la democracia.",
        "Justamente ese elogio despierta, sin embargo, desconfianza. Los críticos preguntan si el Estado traslada a voluntarios tareas de las que en realidad sería responsable. Cuando bibliotecas, piscinas o centros de asesoramiento se mantienen abiertos solo gracias a voluntarios, el compromiso parece menos una decisión libre que un recurso de emergencia. El voluntariado reemplaza entonces tácitamente lo que debería financiarse con impuestos.",
        "Los defensores lo niegan: el compromiso ciudadano no sería un modelo de ahorro, sino expresión de autodeterminación. Muchas iniciativas surgen justo donde faltan las ofertas estatales o son demasiado lentas, y pueden reaccionar con flexibilidad a las necesidades. Lo decisivo sería que el Estado cree el marco en lugar de ceder la responsabilidad. Una asociación que organiza una fiesta de pueblo u ofrece apoyo escolar a niños cumple a menudo deseos que ni una autoridad ni una empresa tendrían en la mira, y refuerza así la sensación de poder mover algo en conjunto.",
        "Eso incluye que los voluntarios no se vean desbordados. Quien acompaña a personas en crisis u organiza ayuda material necesita capacitación, interlocutores y, llegado el caso, alivio por parte de personal rentado. Sin tales estructuras, las asociaciones pierden a sus activos y el compromiso se apaga en cuanto decae el entusiasmo de los fundadores.",
        "A eso se suma un problema de justicia. Quien se compromete sin cobrar tiene que poder permitírselo; las personas con poco tiempo o dinero suelen estar subrepresentadas entre los voluntarios. Así, las ofertas corren el riesgo de pasar de largo ante las necesidades de quienes más las necesitarían, porque su perspectiva falta en los órganos de decisión.",
        "Una solución sostenible estaría, por eso, en una clara división del trabajo: el Estado asegura la provisión básica y financia las estructuras; el voluntariado las complementa y aporta cercanía, ideas y humanidad. Mientras estos papeles se difuminen, el elogio a los voluntarios sonará a la larga hueco.",
      ],
      questions: [
        c("¿Qué rol le asignan los políticos al voluntariado?", ["El de columna vertebral de la democracia", "El de un negocio", "El de un lujo", "El de un problema"], "«Rückgrat der Demokratie»."),
        c("¿Qué sospechan los críticos?", ["Que el Estado traslada a voluntarios tareas que le corresponden", "Que los voluntarios cobran", "Que hay demasiados voluntarios", "Que los clubes se cierran"], "«Aufgaben auf Freiwillige abwälzt»."),
        c("¿Cómo ven los defensores el compromiso ciudadano?", ["Como expresión de autodeterminación, no como modelo de ahorro", "Como un trabajo pago", "Como una obligación", "Como una moda"], "«Ausdruck von Selbstbestimmung»."),
        c("¿Qué necesitan los voluntarios para no verse desbordados?", ["Capacitación, interlocutores y alivio de personal rentado", "Más aplausos", "Menos tareas pero sin ayuda", "Un contrato fijo"], "«Schulungen, Ansprechpartner»."),
        c("¿Cuál es el problema de justicia que se menciona?", ["Quien tiene poco tiempo o dinero suele estar subrepresentado", "Los voluntarios cobran de más", "Hay demasiados hombres", "Los jóvenes no participan"], "«unterrepräsentiert»."),
        tf("El texto propone que el Estado se retire por completo de la provisión básica.", false, "«Der Staat sichert die Grundversorgung»."),
        c("¿Qué riesgo corre el elogio si los roles se difuminan?", ["Sonar hueco a la larga", "Volverse obligatorio", "Costar más", "Ser ilegal"], "«hohl klingen»."),
      ],
    },
  },
];

export const LISTENING_A1B: ListenPiece[] = [
  {
    id: "a1-steckbrief", level: "A1", kind: "monolog", emoji: "🪪", topic: "Una persona se presenta",
    dialogue: {
      title: "Ich stelle mich vor", setting: "Una mujer se presenta ante su clase de alemán",
      lines: [
        L("f", "Eva", "Hallo! Ich heiße Eva und ich komme aus Österreich.", "¡Hola! Me llamo Eva y soy de Austria."),
        L("f", "Eva", "Ich wohne in Wien. Ich bin vierzig Jahre alt.", "Vivo en Viena. Tengo cuarenta años."),
        L("f", "Eva", "Ich habe einen Bruder und eine Schwester. Meine Eltern wohnen auch in Wien.", "Tengo un hermano y una hermana. Mis padres también viven en Viena."),
        L("f", "Eva", "Ich arbeite in einem Büro. Am Wochenende koche ich gern.", "Trabajo en una oficina. El fin de semana me gusta cocinar."),
        L("f", "Eva", "Ich lerne Spanisch. Freut mich!", "Estoy aprendiendo español. ¡Mucho gusto!"),
      ],
      questions: [
        c("¿De dónde es Eva?", ["De Austria", "De Alemania", "De Argentina", "De España"], "«aus Österreich»."),
        c("¿Dónde vive?", ["En Viena", "En Berlín", "En Madrid", "En Colonia"], "«Ich wohne in Wien»."),
        c("¿Cuántos años tiene?", ["Cuarenta", "Catorce", "Cuarenta y cinco", "Treinta"], "«vierzig Jahre alt»."),
        tf("Eva tiene dos hermanas.", false, "«einen Bruder und eine Schwester»."),
        c("¿Qué le gusta hacer el fin de semana?", ["Cocinar", "Jugar al fútbol", "Dormir", "Trabajar"], "«koche ich gern»."),
      ],
    },
  },
  {
    id: "a1-supermarkt", level: "A1", kind: "dreier", emoji: "🛒", topic: "En el mercado",
    dialogue: {
      title: "Auf dem Markt", setting: "Dos clientas compran en un puesto de frutas",
      lines: [
        L("m", "Verkäufer", "Guten Tag! Was möchten Sie?", "¡Buen día! ¿Qué desea?"),
        L("f", "Frau Klein", "Ich nehme ein Kilo Äpfel und zwei Kilo Tomaten.", "Llevo un kilo de manzanas y dos kilos de tomates."),
        L("m", "Verkäufer", "Gern. Die Äpfel sind sehr gut heute.", "Con gusto. Las manzanas están muy buenas hoy."),
        L("f2", "Frau Huber", "Was kosten die Tomaten?", "¿Cuánto cuestan los tomates?"),
        L("m", "Verkäufer", "Ein Kilo kostet zwei Euro.", "Un kilo cuesta dos euros."),
        L("f2", "Frau Huber", "Das ist billig! Ich nehme auch zwei Kilo.", "¡Es barato! Yo también llevo dos kilos."),
        L("m", "Verkäufer", "Das macht vier Euro. Und für Sie, Frau Klein, macht es acht Euro.", "Son cuatro euros. Y para usted, señora Klein, son ocho euros."),
        L("f", "Frau Klein", "Hier sind zehn Euro. Stimmt so!", "Tome diez euros. ¡Quédese con el cambio!"),
      ],
      questions: [
        c("¿Qué compra Frau Klein?", ["Manzanas y tomates", "Solo tomates", "Pan y leche", "Café"], "«Äpfel und ... Tomaten»."),
        fi("¿Cuánto cuesta un kilo de tomates (euros)?", ["2", "zwei"], "«zwei Euro»."),
        tf("Frau Huber piensa que los tomates son caros.", false, "«Das ist billig!»."),
        fi("¿Cuántos euros paga Frau Klein en total, según el vendedor?", ["8", "acht"], "«acht Euro»."),
        c("¿Qué dice Frau Klein con «Stimmt so»?", ["Que se quede con el cambio", "Que está bien el precio", "Que quiere más", "Que no tiene dinero"], "«Stimmt so» = quedate con el cambio."),
      ],
    },
  },
  {
    id: "a1-wochenende", level: "A1", kind: "dreier", emoji: "📅", topic: "Planes para el fin de semana",
    dialogue: {
      title: "Was machen wir am Samstag?", setting: "Tres amigos planean el sábado",
      lines: [
        L("f", "Lena", "Hallo, Tom! Hallo, Mia! Habt ihr am Samstag Zeit?", "¡Hola, Tom! ¡Hola, Mia! ¿Tienen tiempo el sábado?"),
        L("m", "Tom", "Am Samstag habe ich Zeit. Was machen wir?", "El sábado tengo tiempo. ¿Qué hacemos?"),
        L("f2", "Mia", "Leider nicht. Am Samstag arbeite ich bis drei Uhr.", "Lamentablemente no. El sábado trabajo hasta las tres."),
        L("f", "Lena", "Dann gehen wir um vier Uhr ins Kino. Geht das?", "Entonces vamos al cine a las cuatro. ¿Va bien?"),
        L("f2", "Mia", "Ja, super! Und danach essen wir Pizza.", "¡Sí, genial! Y después comemos pizza."),
        L("m", "Tom", "Gut. Ich koche am Abend nicht. Bis Samstag!", "Bien. A la noche no cocino. ¡Hasta el sábado!"),
      ],
      questions: [
        c("¿Hasta qué hora trabaja Mia el sábado?", ["Hasta las tres", "Hasta las cuatro", "Hasta las cinco", "Hasta las dos"], "«bis drei Uhr»."),
        c("¿A qué hora van al cine?", ["A las cuatro", "A las tres", "A las seis", "A las ocho"], "«um vier Uhr ins Kino»."),
        c("¿Qué comen después?", ["Pizza", "Sopa", "Pescado", "Torta"], "«essen wir Pizza»."),
        tf("Tom no tiene tiempo el sábado.", false, "«Am Samstag habe ich Zeit»."),
        c("¿Quién propone ir al cine?", ["Lena", "Tom", "Mia", "Nadie"], "Lena: «Dann gehen wir … ins Kino»."),
      ],
    },
  },
  {
    id: "a1-bahnhof-ansage", level: "A1", kind: "monolog", emoji: "🚉", topic: "Un anuncio en la estación",
    dialogue: {
      title: "Achtung am Bahnhof", setting: "Un anuncio por altoparlante en la estación",
      lines: [
        L("f", "Ansage", "Achtung, bitte! Der Zug nach Berlin fährt um zehn Uhr dreißig auf Gleis drei ab.", "¡Atención, por favor! El tren a Berlín sale a las 10:30 de la vía tres."),
        L("f", "Ansage", "Der Zug nach Wien fährt um elf Uhr auf Gleis fünf ab.", "El tren a Viena sale a las 11:00 de la vía cinco."),
        L("f", "Ansage", "Der Zug nach Köln ist heute nicht pünktlich. Er kommt um zwölf Uhr.", "El tren a Colonia hoy no está puntual. Llega a las 12:00."),
        L("f", "Ansage", "Der Zug nach München fährt um dreizehn Uhr auf Gleis zwei ab.", "El tren a Múnich sale a las 13:00 de la vía dos."),
        L("f", "Ansage", "Danke, dass Sie mit uns fahren. Auf Wiedersehen!", "Gracias por viajar con nosotros. ¡Hasta luego!"),
      ],
      questions: [
        c("¿A qué hora sale el tren a Berlín?", ["A las diez y media", "A las once", "A las doce", "A las diez"], "«zehn Uhr dreißig»."),
        c("¿De qué vía sale el tren a Viena?", ["De la vía cinco", "De la vía tres", "De la vía cuatro", "De la vía siete"], "«Gleis fünf»."),
        tf("El tren a Colonia llega puntual.", false, "«nicht pünktlich»."),
        c("¿A qué hora llega el tren a Colonia?", ["A las doce", "A las once", "A las diez", "A las tres"], "«um zwölf Uhr»."),
        c("¿De qué vía sale el tren a Múnich?", ["De la vía dos", "De la vía tres", "De la vía cinco", "De la vía ocho"], "«Gleis zwei»."),
      ],
    },
  },
  {
    id: "a1-arztpraxis", level: "A1", kind: "dreier", emoji: "🩺", topic: "En el consultorio",
    dialogue: {
      title: "In der Arztpraxis", setting: "Un paciente habla con la recepcionista y después con la doctora",
      lines: [
        L("f", "Empfang", "Guten Tag! Wie heißen Sie, bitte?", "¡Buen día! ¿Cómo se llama, por favor?"),
        L("m", "Herr Klein", "Ich heiße Klein. Mein Kopf tut weh.", "Me llamo Klein. Me duele la cabeza."),
        L("f", "Empfang", "Bitte warten Sie. Die Ärztin kommt gleich.", "Por favor espere. La doctora viene enseguida."),
        L("f2", "Ärztin", "Guten Tag, Herr Klein. Was tut weh?", "Buen día, señor Klein. ¿Qué le duele?"),
        L("m", "Herr Klein", "Mein Kopf und mein Hals tun weh. Ich habe Durst.", "Me duelen la cabeza y la garganta. Tengo sed."),
        L("f2", "Ärztin", "Trinken Sie viel Tee und Wasser. Und kommen Sie am Freitag wieder.", "Tome mucho té y agua. Y vuelva el viernes."),
      ],
      questions: [
        c("¿Qué le duele a Herr Klein?", ["La cabeza y la garganta", "El pie", "La espalda", "El estómago"], "«Kopf und Hals»."),
        c("¿Qué debe tomar?", ["Té y agua", "Café", "Leche", "Jugo"], "«Tee und Wasser»."),
        tf("Debe volver el lunes.", false, "«am Freitag wieder»."),
        c("¿Quién le dice que espere?", ["La recepcionista", "La doctora", "Un amigo", "Nadie"], "«Bitte warten Sie» (Empfang)."),
        tf("Herr Klein tiene sed.", true, "«Ich habe Durst»."),
      ],
    },
  },
  {
    id: "a1-wetter-woche", level: "A1", kind: "monolog", emoji: "⛅", topic: "El tiempo de la semana",
    dialogue: {
      title: "Das Wetter heute", setting: "Un pronóstico corto en la radio",
      lines: [
        L("m", "Sprecher", "Guten Morgen! Heute ist Montag. Es ist sonnig, aber am Morgen noch kühl.", "¡Buen día! Hoy es lunes. Está soleado, pero a la mañana todavía hace fresco."),
        L("m", "Sprecher", "Am Nachmittag ist es warm. Es gibt keinen Regen.", "A la tarde hace calor. No hay lluvia."),
        L("m", "Sprecher", "Morgen ist es windig, und am Mittwoch regnet es. Nehmen Sie einen Regenschirm mit!", "Mañana hay viento y el miércoles llueve. ¡Lleve un paraguas!"),
        L("m", "Sprecher", "Am Donnerstag und am Freitag ist es wieder sonnig und warm.", "El jueves y el viernes vuelve a estar soleado y cálido."),
        L("m", "Sprecher", "Einen schönen Tag!", "¡Que tenga un lindo día!"),
      ],
      questions: [
        c("¿Cómo está el tiempo hoy?", ["Soleado", "Lluvioso", "Ventoso", "Con nieve"], "«sonnig»."),
        c("¿Cómo es el tiempo mañana?", ["Ventoso", "Soleado", "Lluvioso", "Frío"], "«Morgen ist es windig»."),
        c("¿Qué día llueve?", ["El miércoles", "El martes", "El lunes", "El viernes"], "«am Mittwoch regnet es»."),
        tf("Recomiendan llevar un paraguas.", true, "«Nehmen Sie einen Regenschirm mit»."),
        tf("El jueves vuelve el sol.", true, "«am Donnerstag ... sonnig»."),
      ],
    },
  },
];

export const LISTENING_C: ListenPiece[] = [
  {
    id: "vierte-gewalt", level: "C1", kind: "monolog", emoji: "📺", topic: "Periodismo y confianza",
    dialogue: {
      title: "Qualitätsjournalismus in der Krise?", setting: "Un periodista veterano da una charla ante estudiantes de periodismo",
      lines: [
        L("m", "Journalist", "Liebe Studierende, man hört oft, der Journalismus stecke in einer Vertrauenskrise. Ich halte diese Diagnose für berechtigt, aber unvollständig, denn das Problem ist weniger ein Mangel an Information als ein Mangel an Orientierung.", "Queridos estudiantes, se oye a menudo que el periodismo está en una crisis de confianza. Considero que ese diagnóstico es justificado pero incompleto, porque el problema es menos una falta de información que una falta de orientación."),
        L("m", "Journalist", "Wer heute eine Nachricht liest, begegnet ihr meist nicht in der Zeitung, sondern in einem Strom aus Beiträgen, in dem Recherche, Meinung und Werbung nebeneinanderstehen. Der Unterschied wird für viele Leser unsichtbar.", "Quien hoy lee una noticia no la encuentra casi nunca en el diario, sino en un flujo de contenidos en el que investigación, opinión y publicidad quedan lado a lado. La diferencia se vuelve invisible para muchos lectores."),
        L("m", "Journalist", "Daraus folgt eine Pflicht für uns: Wir müssen offenlegen, wie wir arbeiten. Woher stammen unsere Informationen, was ist belegt, was ist Vermutung, und wo irren wir? Fehler einzugestehen kostet Ansehen, aber das Verschweigen kostet mehr.", "De ahí se deriva una obligación para nosotros: tenemos que transparentar cómo trabajamos. ¿De dónde salen nuestras informaciones, qué está probado, qué es conjetura y dónde nos equivocamos? Admitir errores cuesta prestigio, pero ocultarlos cuesta más."),
        L("m", "Journalist", "Gleichzeitig hat sich das Geschäftsmodell verschoben. Anzeigenerlöse brechen weg, und viele Redaktionen versuchen, mit Klicks zu überleben. Das verführt dazu, Empörung zu belohnen und Differenzierung zu bestrafen, und es untergräbt genau das, was Qualität ausmacht.", "Al mismo tiempo, el modelo de negocio se desplazó. Los ingresos por avisos se derrumban y muchas redacciones intentan sobrevivir con clics. Eso tienta a premiar la indignación y castigar los matices, y socava justamente lo que constituye la calidad."),
        L("m", "Journalist", "Eine Lösung sehe ich in Abonnements und in öffentlich geförderten Projekten, solange die Unabhängigkeit gewahrt bleibt. Das ist kein Allheilmittel, aber es verschiebt die Anreize vom schnellen Klick zum verlässlichen Inhalt.", "Veo una solución en suscripciones y en proyectos con apoyo público, mientras se preserve la independencia. No es una panacea, pero desplaza los incentivos del clic rápido al contenido confiable."),
        L("m", "Journalist", "Und noch etwas: Das Publikum ist nicht bloß Opfer. Wer Nachrichten teilt, ohne sie zu lesen, trägt Verantwortung. Medienkompetenz ist deshalb keine Nebensache, sondern eine Voraussetzung dafür, dass freie Presse überhaupt wirken kann.", "Y algo más: el público no es solo víctima. Quien comparte noticias sin leerlas tiene responsabilidad. La competencia mediática no es, por eso, un asunto secundario, sino una condición para que la prensa libre pueda siquiera actuar."),
      ],
      questions: [
        c("¿Cómo califica el periodista el diagnóstico de la crisis de confianza?", ["Justificado pero incompleto", "Totalmente falso", "Exagerado", "Obsoleto"], "«berechtigt, aber unvollständig»."),
        c("¿Qué problema ve más que la falta de información?", ["Una falta de orientación", "Una falta de periodistas", "Una falta de papel", "Una falta de tiempo"], "«Mangel an Orientierung»."),
        c("¿Qué debería hacer el periodismo según él?", ["Transparentar cómo trabaja y admitir errores", "Publicar menos", "Ocultar las fuentes", "Evitar las opiniones"], "«offenlegen, wie wir arbeiten»."),
        c("¿Qué efecto tiene vivir de los clics?", ["Se premia la indignación y se castiga el matiz", "Mejora la calidad", "Baja el precio", "Aumenta la privacidad"], "«Empörung zu belohnen»."),
        c("¿Qué solución propone?", ["Suscripciones y proyectos con apoyo público, con independencia", "Más publicidad", "Cerrar redacciones", "Prohibir las redes"], "«Abonnements ... öffentlich geförderten»."),
        tf("Según el periodista, el público no tiene ninguna responsabilidad.", false, "«trägt Verantwortung»."),
      ],
    },
  },
  {
    id: "mobilitaet-debatte", level: "C1", kind: "dreier", emoji: "🚆", topic: "Debate sobre el transporte público gratuito",
    dialogue: {
      title: "Nulltarif im Nahverkehr?", setting: "Una moderadora conduce un debate entre un economista y una concejala sobre el transporte público gratuito",
      lines: [
        L("f", "Moderatorin", "Guten Abend. Mehrere Städte erwägen, den öffentlichen Nahverkehr kostenlos anzubieten. Frau Hartmann, Sie sind dafür.", "Buenas noches. Varias ciudades piensan ofrecer el transporte público gratis. Señora Hartmann, usted está a favor."),
        L("f2", "Frau Hartmann", "Ja, weil der Nahverkehr eine Grundleistung ist wie Straßen oder Schulen. Wenn wir ihn kostenlos machen, entlasten wir Haushalte mit geringem Einkommen und bringen mehr Menschen aus dem Auto in Bus und Bahn.", "Sí, porque el transporte público es un servicio básico como las calles o las escuelas. Si lo hacemos gratis, aliviamos a los hogares de bajos ingresos y sacamos a más gente del auto hacia el bus y el tren."),
        L("m", "Professor Maurer", "Das Ziel teile ich, an der Wirkung zweifle ich. Studien zeigen, dass vor allem Menschen umsteigen, die zuvor zu Fuß gingen oder Rad fuhren, nicht Autofahrer. Zudem fehlt das Geld für Ausbau und Betrieb, wenn die Fahrscheine wegfallen.", "Comparto el objetivo, pero dudo del efecto. Los estudios muestran que cambian sobre todo quienes antes iban a pie o en bicicleta, no los automovilistas. Además falta dinero para ampliar y operar el servicio si desaparecen los pasajes."),
        L("f2", "Frau Hartmann", "Deshalb müsste der Ausbau parallel erfolgen, finanziert über eine Abgabe für Unternehmen oder eine Maut in der Innenstadt. Ein günstiges Angebot nützt wenig, wenn Busse selten fahren.", "Por eso la ampliación tendría que hacerse en paralelo, financiada con un tributo a las empresas o un peaje en el centro. Una oferta barata sirve poco si los buses pasan poco."),
        L("f", "Moderatorin", "Herr Maurer, wäre das für Sie ein gangbarer Weg?", "Profesor Maurer, ¿sería para usted un camino viable?"),
        L("m", "Professor Maurer", "Teilweise. Mir wäre eine Staffelung lieber: kostenlos für Kinder, Rentner und Geringverdiener, für alle anderen moderate Preise, dafür dichtere Takte und mehr Linien. So bleibt die Finanzierung stabil, und das Angebot wird tatsächlich besser.", "En parte. Preferiría una escala: gratis para niños, jubilados y personas de bajos ingresos, y precios moderados para los demás, pero con frecuencias más densas y más líneas. Así la financiación se mantiene estable y la oferta realmente mejora."),
        L("f2", "Frau Hartmann", "Das wäre ein Kompromiss, mit dem ich leben könnte, sofern die Verwaltung dadurch nicht komplizierter wird. Entscheidend ist, dass wir Mobilität als Teil der Daseinsvorsorge begreifen und nicht als Geschäft.", "Ese sería un punto medio con el que podría vivir, siempre que la administración no se complique por eso. Lo decisivo es que entendamos la movilidad como parte de los servicios públicos esenciales y no como un negocio."),
      ],
      questions: [
        c("¿Qué argumento da la concejala a favor de la gratuidad?", ["Es un servicio básico que alivia a hogares de bajos ingresos", "Es más barato para el Estado", "Reduce los impuestos", "Elimina los buses"], "«Grundleistung ... geringem Einkommen»."),
        c("¿De qué duda el economista?", ["Del efecto: cambian sobre todo peatones y ciclistas", "Del objetivo", "De la seguridad", "De la puntualidad"], "«zu Fuß ... Rad fuhren»."),
        c("¿Qué problema de financiación señala?", ["Sin pasajes falta dinero para ampliar y operar", "Los buses son muy caros", "Hay demasiados choferes", "Los impuestos bajan"], "«fehlt das Geld ... Fahrscheine wegfallen»."),
        c("¿Cómo propone financiar la ampliación la concejala?", ["Con un tributo a empresas o un peaje en el centro", "Con donaciones", "Con publicidad", "Con préstamos privados"], "«Abgabe für Unternehmen ... Maut»."),
        c("¿Qué alternativa prefiere el economista?", ["Una escala: gratis para algunos y precios moderados para los demás", "Gratis para todos", "Más caro para todos", "Eliminar líneas"], "«Staffelung»."),
        tf("La concejala rechaza por completo cualquier acuerdo intermedio.", false, "«Kompromiss, mit dem ich leben könnte»."),
      ],
    },
  },
];
