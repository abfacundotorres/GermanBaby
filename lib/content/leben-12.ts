// Contenido C1: clima y energía, sociedad y demografía, mundo laboral, economía global.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Clima y energía
  unit("klima-c1", "Clima y energía", "🌍", "C1", "Hablar de emisiones, energía renovable y economía circular con precisión.", [
    lesson("c1-kl-ziele", "Objetivos climáticos", "Describir metas y causas del cambio climático.", "🌡️", [
      v("die Klimaneutralität", "la neutralidad climática", "⚖️", "Die Klimaneutralität soll bis 2045 erreicht werden.", "La neutralidad climática debe alcanzarse para 2045."),
      v("die Emission", "la emisión", "🏭", "Jede Emission aus der Industrie belastet die Luft.", "Cada emisión de la industria afecta el aire."),
      v("die Dekarbonisierung", "la descarbonización", "🔋", "Die Dekarbonisierung verändert die gesamte Wirtschaft.", "La descarbonización cambia toda la economía."),
      v("das Treibhausgas", "el gas de efecto invernadero", "☁️", "Kohlendioxid ist das wichtigste Treibhausgas.", "El dióxido de carbono es el gas de efecto invernadero más importante."),
      v("der Ressourcenverbrauch", "el consumo de recursos", "📉", "Der Ressourcenverbrauch steigt mit dem Wohlstand.", "El consumo de recursos sube con el bienestar."),
      v("die Kreislaufwirtschaft", "la economía circular", "♻️", "Die Kreislaufwirtschaft will Abfall vermeiden.", "La economía circular quiere evitar residuos."),
    ], [
      cz("Die ___ bedeutet, dass nur so viel Kohlendioxid entsteht, wie wieder gebunden wird.", "La neutralidad climática significa que solo se produce tanto dióxido de carbono como se vuelve a fijar.", ["Klimaneutralität", "Emission", "Dekarbonisierung", "Kreislaufwirtschaft"], "Klimaneutralität", "Equilibrio de emisiones."),
      cz("Kohlendioxid und Methan zählen zu den wichtigsten ___.", "El dióxido de carbono y el metano cuentan entre los gases de efecto invernadero más importantes.", ["Treibhausgasen", "Emissionen", "Ressourcen", "Wirtschaften"], "Treibhausgasen", "Gases que calientan."),
      cz("In der ___ wird jedes Produkt am Ende wieder zum Rohstoff.", "En la economía circular cada producto vuelve a ser materia prima al final.", ["Kreislaufwirtschaft", "Dekarbonisierung", "Klimaneutralität", "Emission"], "Kreislaufwirtschaft", "Sin residuos."),
      cz("Die ___ bedeutet den Abschied von Kohle, Öl und Gas.", "La descarbonización significa el adiós al carbón, al petróleo y al gas.", ["Dekarbonisierung", "Kreislaufwirtschaft", "Klimaneutralität", "Emission"], "Dekarbonisierung", "Sin carbono fósil."),
      { kind: "build", es: "La neutralidad climática debe alcanzarse para 2045", answer: "Die Klimaneutralität soll bis 2045 erreicht werden", extra: ["Emission", "sollen", "verlassen"] },
      { kind: "write", es: "Decí que la economía circular quiere evitar residuos.", references: ["Die Kreislaufwirtschaft will Abfall vermeiden", "Die Kreislaufwirtschaft will Müll vermeiden"] },
      { kind: "dictation", de: "Kohlendioxid ist das wichtigste Treibhausgas", es: "El dióxido de carbono es el gas de efecto invernadero más importante" },
      { kind: "speak", de: "Die Dekarbonisierung verändert die gesamte Wirtschaft", es: "La descarbonización cambia toda la economía" },
    ], "En un debate", "Dos expertos discuten", [
      ["f", "Frau Keller", "Die Klimaneutralität ist ein ehrgeiziges Ziel. Jede Emission zählt.", "La neutralidad climática es una meta ambiciosa. Cada emisión cuenta."],
      ["m", "Herr Said", "Die Dekarbonisierung betrifft alle Branchen. Das Treibhausgas Methan wird oft vergessen.", "La descarbonización afecta a todos los sectores. El gas de efecto invernadero metano suele olvidarse."],
      ["f", "Frau Keller", "Wir müssen den Ressourcenverbrauch senken und die Kreislaufwirtschaft ausbauen.", "Debemos bajar el consumo de recursos y ampliar la economía circular."],
      ["m", "Herr Said", "Genau, sonst bleibt das Ziel Theorie.", "Exacto, si no, la meta queda en teoría."],
    ], [
      ch("¿Cómo califica Frau Keller la meta?", ["Ambiciosa", "Imposible", "Sencilla", "Irrelevante"], "«ehrgeiziges Ziel»"),
      ch("¿Qué gas suele olvidarse?", ["El metano", "El oxígeno", "El helio", "El nitrógeno"], "«Methan»"),
      tf("Herr Said opina que la meta queda en teoría sin economía circular.", true, "«sonst bleibt das Ziel Theorie»"),
    ], ["Estos conceptos aparecen en noticias y debates de clima y en los exámenes de C1."], []),

    lesson("c1-kl-umsetzung", "Medidas concretas", "Hablar de energía y protección de la naturaleza.", "🌬️", [
      v("der Artenschutz", "la protección de especies", "🦉", "Der Artenschutz hat Vorrang vor dem Straßenbau.", "La protección de especies tiene prioridad sobre la construcción de caminos."),
      v("die Windkraftanlage", "el aerogenerador", "🌬️", "Die Windkraftanlage liefert Strom für tausend Haushalte.", "El aerogenerador entrega electricidad a mil hogares."),
      v("die Speichertechnik", "la tecnología de almacenamiento", "🔋", "Die Speichertechnik entscheidet über den Erfolg von Solarstrom.", "La tecnología de almacenamiento decide el éxito de la energía solar."),
      v("der Netzausbau", "la ampliación de la red", "🔌", "Der Netzausbau kommt nur langsam voran.", "La ampliación de la red avanza solo lentamente."),
      v("der Emissionshandel", "el comercio de emisiones", "💱", "Der Emissionshandel setzt einen Preis für Kohlendioxid.", "El comercio de emisiones fija un precio para el dióxido de carbono."),
      v("der Flächenverbrauch", "el consumo de suelo", "🏗️", "Der Flächenverbrauch durch neue Straßen ist hoch.", "El consumo de suelo por nuevos caminos es alto."),
    ], [
      cz("Der ___ schützt bedrohte Tiere und Pflanzen vor dem Aussterben.", "La protección de especies protege animales y plantas amenazados de la extinción.", ["Artenschutz", "Netzausbau", "Emissionshandel", "Flächenverbrauch"], "Artenschutz", "Defensa de la biodiversidad."),
      cz("Die ___ wandelt Wind in Strom um.", "El aerogenerador convierte el viento en electricidad.", ["Windkraftanlage", "Speichertechnik", "Netzausbau", "Emission"], "Windkraftanlage", "Generador eólico."),
      cz("Ohne ___ lässt sich Solarstrom nicht für die Nacht aufbewahren.", "Sin tecnología de almacenamiento no se puede guardar energía solar para la noche.", ["Speichertechnik", "Windkraftanlage", "Artenschutz", "Emissionshandel"], "Speichertechnik", "Guardar energía."),
      cz("Der ___ macht Kohlendioxid zu einem Kostenfaktor für Firmen.", "El comercio de emisiones convierte al dióxido de carbono en un costo para las empresas.", ["Emissionshandel", "Artenschutz", "Netzausbau", "Flächenverbrauch"], "Emissionshandel", "Mercado de permisos."),
      { kind: "build", es: "La ampliación de la red avanza lentamente", answer: "Der Netzausbau kommt nur langsam voran", extra: ["Artenschutz", "kommen", "schnell"] },
      { kind: "write", es: "Decí que el aerogenerador entrega electricidad a mil hogares.", references: ["Die Windkraftanlage liefert Strom für tausend Haushalte", "Die Windkraftanlage versorgt tausend Haushalte mit Strom"] },
      { kind: "dictation", de: "Der Emissionshandel setzt einen Preis für Kohlendioxid", es: "El comercio de emisiones fija un precio para el dióxido de carbono" },
      { kind: "speak", de: "Die Speichertechnik entscheidet über den Erfolg von Solarstrom", es: "La tecnología de almacenamiento decide el éxito de la energía solar" },
    ], "En una asamblea", "Una ingeniera y un concejal hablan", [
      ["f", "Frau Beck", "Die Windkraftanlage liefert viel Strom, aber der Netzausbau kommt nur langsam voran.", "El aerogenerador entrega mucha electricidad, pero la ampliación de la red avanza lento."],
      ["m", "Herr Neumann", "Und der Artenschutz? Vögel sind gefährdet.", "¿Y la protección de especies? Las aves están en peligro."],
      ["f", "Frau Beck", "Die Speichertechnik wird besser. Der Emissionshandel hilft zusätzlich.", "La tecnología de almacenamiento mejora. El comercio de emisiones ayuda además."],
      ["m", "Herr Neumann", "Wir müssen den Flächenverbrauch begrenzen.", "Tenemos que limitar el consumo de suelo."],
    ], [
      ch("¿Qué avanza lentamente?", ["La ampliación de la red", "La construcción de casas", "La protección de aves", "El comercio"], "«Netzausbau kommt nur langsam voran»"),
      ch("¿Qué preocupa a Herr Neumann?", ["Las aves", "El precio", "El ruido", "El turismo"], "«Vögel sind gefährdet»"),
      tf("La tecnología de almacenamiento mejora.", true, "«wird besser»"),
    ], ["Hablar de medidas concretas es lo que distingue un debate C1 de uno B2."], []),
  ], "Sos un/a experto/a alemán/a en energía y clima. Tratás de usted al usuario. Le preguntás qué medidas le parecen más importantes, con vocabulario como Emission, Klimaneutralität o Windkraftanlage, y le corregís con paciencia.", "Guten Tag! Was halten Sie für die wichtigste Maßnahme gegen den Klimawandel?", "¡Buen día! ¿Qué considera la medida más importante contra el cambio climático?"),

  // ───────────────────────── Sociedad
  unit("gesellschaft-c1", "Sociedad y demografía", "👥", "C1", "Analizar el envejecimiento, la integración y la justicia social.", [
    lesson("c1-ge-demografie", "Población e integración", "Describir cambios demográficos e integración.", "📊", [
      v("die Geburtenrate", "la tasa de natalidad", "👶", "Die Geburtenrate in Europa sinkt seit Jahrzehnten.", "La tasa de natalidad en Europa baja desde hace décadas."),
      v("die Bevölkerungsentwicklung", "la evolución de la población", "📈", "Die Bevölkerungsentwicklung stellt den Staat vor Probleme.", "La evolución de la población nos plantea problemas al Estado."),
      v("die Integrationsmaßnahme", "la medida de integración", "🤝", "Die Integrationsmaßnahme umfasst einen Sprachkurs.", "La medida de integración incluye un curso de idioma."),
      v("die Mitgestaltung", "la participación activa", "🚪", "Die Mitgestaltung des Stadtlebens ist ein zentrales Ziel.", "La participación activa en la vida de la ciudad es un objetivo central."),
      v("die Chancengleichheit", "la igualdad de oportunidades", "⚖️", "Chancengleichheit beginnt schon in der Schule.", "La igualdad de oportunidades empieza ya en la escuela."),
      v("die Zivilgesellschaft", "la sociedad civil", "🏘️", "Die Zivilgesellschaft hilft dort, wo der Staat fehlt.", "La sociedad civil ayuda allí donde falta el Estado."),
    ], [
      cz("Die ___ zeigt, wie viele Kinder pro Frau geboren werden.", "La tasa de natalidad muestra cuántos hijos nacen por mujer.", ["Geburtenrate", "Teilhabe", "Zivilgesellschaft", "Chancengleichheit"], "Geburtenrate", "Dato demográfico."),
      cz("Ein Sprachkurs ist die wichtigste ___ für Neuankömmlinge.", "Un curso de idioma es la medida de integración más importante para recién llegados.", ["Integrationsmaßnahme", "Geburtenrate", "Zivilgesellschaft", "Teilhabe"], "Integrationsmaßnahme", "Paso hacia la integración."),
      cz("___ bedeutet, dass alle Kinder die gleichen Möglichkeiten bekommen.", "La igualdad de oportunidades significa que todos los chicos reciben las mismas posibilidades.", ["Chancengleichheit", "Geburtenrate", "Teilhabe", "Zivilgesellschaft"], "Chancengleichheit", "Mismas chances."),
      cz("Die ___ organisiert Hilfe, wenn der Staat nicht ausreicht.", "La sociedad civil organiza ayuda cuando el Estado no alcanza.", ["Zivilgesellschaft", "Geburtenrate", "Teilhabe", "Chancengleichheit"], "Zivilgesellschaft", "Ciudadanos organizados."),
      { kind: "build", es: "La evolución de la población nos plantea problemas", answer: "Die Bevölkerungsentwicklung stellt uns vor Probleme", extra: ["Teilhabe", "stellen", "lösen"] },
      { kind: "write", es: "Decí que la igualdad de oportunidades empieza en la escuela.", references: ["Chancengleichheit beginnt schon in der Schule", "Chancengleichheit beginnt in der Schule"] },
      { kind: "dictation", de: "Die Geburtenrate in Europa sinkt seit Jahrzehnten", es: "La tasa de natalidad en Europa baja desde hace décadas" },
      { kind: "speak", de: "Teilhabe am Arbeitsmarkt ist ein zentrales Ziel", es: "La participación en el mercado laboral es un objetivo central" },
    ], "En una mesa redonda", "Dos sociólogos discuten", [
      ["f", "Frau Roth", "Die Geburtenrate sinkt, die Bevölkerungsentwicklung wird zum Problem.", "La tasa de natalidad baja, la evolución de la población se vuelve un problema."],
      ["m", "Herr Hahn", "Integrationsmaßnahmen wie Sprachkurse sind wichtig für die Teilhabe.", "Medidas de integración como los cursos de idioma son importantes para la participación."],
      ["f", "Frau Roth", "Und die Zivilgesellschaft leistet viel. Chancengleichheit braucht beides.", "Y la sociedad civil hace mucho. La igualdad de oportunidades necesita ambas."],
      ["m", "Herr Hahn", "Ohne Bildung bleibt Teilhabe Theorie.", "Sin educación la participación queda en teoría."],
    ], [
      ch("¿Qué baja?", ["La tasa de natalidad", "La inflación", "El empleo", "Los precios"], "«Geburtenrate sinkt»"),
      ch("¿Qué medidas se mencionan?", ["Cursos de idioma", "Impuestos", "Viajes", "Premios"], "«Sprachkurse»"),
      tf("Según Herr Hahn, sin educación la participación queda en teoría.", true, "«Ohne Bildung bleibt Teilhabe Theorie»"),
    ], ["Hablar de demografía y de sociedad es un clásico de las pruebas escritas de C1."], []),

    lesson("c1-ge-gerechtigkeit", "Justicia y pensiones", "Hablar de pobreza, jubilación y solidaridad.", "💶", [
      v("die Altersarmut", "la pobreza en la vejez", "👵", "Die Altersarmut betrifft vor allem Frauen.", "La pobreza en la vejez afecta sobre todo a mujeres."),
      v("der Generationenvertrag", "el pacto entre generaciones", "🤝", "Der Generationenvertrag finanziert die Renten.", "El pacto entre generaciones financia las jubilaciones."),
      v("die Rentenlücke", "la brecha de jubilación", "📉", "Die Rentenlücke wächst, wenn die Löhne niedrig sind.", "La brecha de jubilación crece cuando los salarios son bajos."),
      v("die Solidargemeinschaft", "la comunidad solidaria", "🫂", "In der Solidargemeinschaft tragen alle einen Teil der Kosten.", "En la comunidad solidaria todos cargan con una parte de los costos."),
      v("die Verteilungsgerechtigkeit", "la justicia distributiva", "⚖️", "Verteilungsgerechtigkeit ist ein Streitthema in jedem Wahlkampf.", "La justicia distributiva es un tema de disputa en cada campaña."),
      v("die Armutsgefährdung", "el riesgo de pobreza", "⚠️", "Die Armutsgefährdung ist bei Alleinerziehenden besonders hoch.", "El riesgo de pobreza es especialmente alto entre padres solos."),
    ], [
      cz("Die ___ trifft Menschen, deren Rente zum Leben nicht reicht.", "La pobreza en la vejez afecta a personas cuya jubilación no alcanza para vivir.", ["Altersarmut", "Geburtenrate", "Teilhabe", "Zivilgesellschaft"], "Altersarmut", "Jubilados pobres."),
      cz("Der ___ besagt, dass die Jungen für die Alten zahlen.", "El pacto entre generaciones dice que los jóvenes pagan por los mayores.", ["Generationenvertrag", "Rentenlücke", "Altersarmut", "Solidargemeinschaft"], "Generationenvertrag", "Principio previsional."),
      cz("In der ___ tragen alle Beitragszahler gemeinsam das Risiko.", "En la comunidad solidaria todos los contribuyentes cargan juntos el riesgo.", ["Solidargemeinschaft", "Rentenlücke", "Altersarmut", "Verteilungsgerechtigkeit"], "Solidargemeinschaft", "Riesgo compartido."),
      cz("Die ___ steigt, wenn Menschen wenig verdienen und kaum sparen.", "El riesgo de pobreza aumenta cuando las personas ganan poco y casi no ahorran.", ["Armutsgefährdung", "Rentenlücke", "Verteilungsgerechtigkeit", "Altersarmut"], "Armutsgefährdung", "Probabilidad de ser pobre."),
      { kind: "build", es: "El pacto entre generaciones financia las jubilaciones", answer: "Der Generationenvertrag finanziert die Renten", extra: ["Altersarmut", "finanzieren", "Rente"] },
      { kind: "write", es: "Decí que la pobreza en la vejez afecta sobre todo a mujeres.", references: ["Die Altersarmut betrifft vor allem Frauen", "Altersarmut betrifft vor allem Frauen"] },
      { kind: "dictation", de: "Die Rentenlücke wächst, wenn die Löhne niedrig sind", es: "La brecha de jubilación crece cuando los salarios son bajos" },
      { kind: "speak", de: "Verteilungsgerechtigkeit ist ein Streitthema in jedem Wahlkampf", es: "La justicia distributiva es un tema de disputa en cada campaña" },
    ], "En un programa de radio", "Un periodista entrevista a una economista", [
      ["m", "Herr Frei", "Frau Ott, droht uns eine Welle der Altersarmut?", "Señora Ott, ¿nos amenaza una ola de pobreza en la vejez?"],
      ["f", "Frau Ott", "Die Rentenlücke wächst. Der Generationenvertrag gerät unter Druck.", "La brecha de jubilación crece. El pacto entre generaciones entra bajo presión."],
      ["m", "Herr Frei", "Und die Solidargemeinschaft? Trägt sie das noch?", "¿Y la comunidad solidaria? ¿Todavía lo soporta?"],
      ["f", "Frau Ott", "Nur mit mehr Verteilungsgerechtigkeit. Die Armutsgefährdung wächst sonst weiter.", "Solo con más justicia distributiva. El riesgo de pobreza crece si no."],
    ], [
      ch("¿Qué crece?", ["La brecha de jubilación", "El ahorro", "La tasa de natalidad", "El empleo"], "«Rentenlücke wächst»"),
      ch("¿Qué entra bajo presión?", ["El pacto entre generaciones", "La bolsa", "El turismo", "Las escuelas"], "«Generationenvertrag gerät unter Druck»"),
      tf("Frau Ott cree que se puede resolver sin más justicia distributiva.", false, "«Nur mit mehr Verteilungsgerechtigkeit»"),
    ], ["Conocer estos términos te permite seguir noticias económicas y políticas sin perderte."], []),
  ], "Sos un/a sociólogo/a alemán/a. Tratás de usted al usuario. Le preguntás cómo ve el futuro de las pensiones y de la integración, con vocabulario como Teilhabe o Generationenvertrag, y le corregís con paciencia.", "Guten Tag! Wie sehen Sie die Zukunft der Gesellschaft? Was beschäftigt Sie am meisten?", "¡Buen día! ¿Cómo ve el futuro de la sociedad? ¿Qué le preocupa más?"),

  // ───────────────────────── Trabajo
  unit("arbeit-c1", "Trabajo moderno", "💼", "C1", "Analizar nuevas formas de trabajo, derechos y equilibrio personal.", [
    lesson("c1-ar-modelle", "Nuevos modelos", "Describir cambios del mundo laboral.", "🖥️", [
      v("die Work-Life-Balance", "el equilibrio trabajo-vida", "⚖️", "Die Work-Life-Balance ist vielen Berufstätigen heute wichtiger als Geld.", "El equilibrio trabajo-vida es hoy más importante que el dinero para muchos."),
      v("die Arbeitsverdichtung", "la intensificación del trabajo", "📈", "Die Arbeitsverdichtung führt zu mehr Stress.", "La intensificación del trabajo lleva a más estrés."),
      v("die Flexibilisierung", "la flexibilización", "🔀", "Die Flexibilisierung der Arbeitszeit hat Vor- und Nachteile.", "La flexibilización del horario tiene ventajas y desventajas."),
      v("die Plattformarbeit", "el trabajo en plataformas", "📱", "Die Plattformarbeit bietet Freiheit, aber wenig Sicherheit.", "El trabajo en plataformas ofrece libertad, pero poca seguridad."),
      v("die Lohnlücke", "la brecha salarial", "💶", "Die Lohnlücke zwischen Männern und Frauen bleibt bestehen.", "La brecha salarial entre hombres y mujeres persiste."),
      v("die Tarifautonomie", "la autonomía de negociación colectiva", "🤝", "Die Tarifautonomie erlaubt Gewerkschaften, Löhne frei auszuhandeln.", "La autonomía de negociación colectiva permite a los sindicatos negociar salarios libremente."),
    ], [
      cz("Die ___ beschreibt das Gleichgewicht zwischen Beruf und Privatleben.", "El equilibrio trabajo-vida describe el balance entre profesión y vida privada.", ["Work-Life-Balance", "Arbeitsverdichtung", "Flexibilisierung", "Plattformarbeit"], "Work-Life-Balance", "Equilibrio."),
      cz("Eine ständige ___ bedeutet, dass in derselben Zeit mehr Arbeit anfällt.", "Una intensificación constante significa que en el mismo tiempo hay más trabajo.", ["Arbeitsverdichtung", "Work-Life-Balance", "Lohnlücke", "Tarifautonomie"], "Arbeitsverdichtung", "Más carga."),
      cz("Bei der ___ arbeiten Kuriere und Fahrer ohne feste Anstellung.", "En el trabajo en plataformas, mensajeros y choferes trabajan sin empleo fijo.", ["Plattformarbeit", "Flexibilisierung", "Lohnlücke", "Work-Life-Balance"], "Plattformarbeit", "Trabajo mediado por apps."),
      cz("Die ___ zeigt, wie viel weniger Frauen im Durchschnitt verdienen.", "La brecha salarial muestra cuánto menos ganan las mujeres en promedio.", ["Lohnlücke", "Tarifautonomie", "Arbeitsverdichtung", "Plattformarbeit"], "Lohnlücke", "Diferencia de ingresos."),
      { kind: "build", es: "La intensificación del trabajo lleva a más estrés", answer: "Die Arbeitsverdichtung führt zu mehr Stress", extra: ["Lohnlücke", "führen", "weniger"] },
      { kind: "write", es: "Decí que la brecha salarial persiste.", references: ["Die Lohnlücke bleibt bestehen", "Die Lohnlücke zwischen Männern und Frauen bleibt bestehen"] },
      { kind: "dictation", de: "Die Plattformarbeit bietet Freiheit, aber wenig Sicherheit", es: "El trabajo en plataformas ofrece libertad, pero poca seguridad" },
      { kind: "speak", de: "Die Flexibilisierung der Arbeitszeit hat Vor- und Nachteile", es: "La flexibilización del horario tiene ventajas y desventajas" },
    ], "En una conferencia", "Dos especialistas debaten", [
      ["f", "Frau Dietz", "Die Work-Life-Balance wird wichtiger. Viele leiden unter Arbeitsverdichtung.", "El equilibrio trabajo-vida se vuelve más importante. Muchos sufren la intensificación del trabajo."],
      ["m", "Herr Roth", "Die Flexibilisierung hilft, aber die Plattformarbeit bringt Unsicherheit.", "La flexibilización ayuda, pero el trabajo en plataformas trae inseguridad."],
      ["f", "Frau Dietz", "Und die Lohnlücke bleibt bestehen.", "Y la brecha salarial persiste."],
      ["m", "Herr Roth", "Die Tarifautonomie der Gewerkschaften könnte hier helfen.", "La autonomía de negociación de los sindicatos podría ayudar aquí."],
    ], [
      ch("¿Qué se vuelve más importante?", ["El equilibrio trabajo-vida", "El sueldo", "El título", "El auto"], "«Work-Life-Balance wird wichtiger»"),
      ch("¿Qué trae el trabajo en plataformas?", ["Inseguridad", "Estabilidad", "Descanso", "Jubilación"], "«Unsicherheit»"),
      tf("La brecha salarial desapareció.", false, "«bleibt bestehen»"),
    ], ["El mundo laboral moderno es un tema constante de textos y discusiones en C1."], []),

    lesson("c1-ar-grenzen", "Límites y presión", "Hablar de disponibilidad y desgaste.", "📵", [
      v("die Entgrenzung", "la difuminación de límites", "🌫️", "Die Entgrenzung von Arbeit und Freizeit belastet viele Menschen.", "La difuminación de límites entre trabajo y ocio agobia a muchas personas."),
      v("die Erreichbarkeit", "la disponibilidad", "📞", "Ständige Erreichbarkeit führt zu Dauerstress.", "La disponibilidad constante lleva a estrés permanente."),
      v("das Sabbatical", "el año sabático", "🏖️", "Nach zehn Jahren nahm sie ein Sabbatical.", "Después de diez años se tomó un año sabático."),
      v("die Vertrauensarbeitszeit", "el horario basado en la confianza", "🤝", "Bei der Vertrauensarbeitszeit entscheidet jeder selbst über seine Stunden.", "Con el horario basado en la confianza cada uno decide sus horas."),
      v("der Leistungsdruck", "la presión por rendir", "📊", "Der Leistungsdruck wächst mit den Zielvorgaben.", "La presión por rendir crece con las metas fijadas."),
      v("die Selbstausbeutung", "la autoexplotación", "🔥", "Selbstausbeutung entsteht oft durch zu hohe eigene Ansprüche.", "La autoexplotación surge a menudo por exigencias propias demasiado altas."),
    ], [
      cz("Ständige ___ per Handy macht Feierabend fast unmöglich.", "La disponibilidad constante por celular hace casi imposible el fin de la jornada.", ["Erreichbarkeit", "Entgrenzung", "Selbstausbeutung", "Leistungsdruck"], "Erreichbarkeit", "Siempre contactable."),
      cz("Mit einem ___ legt man eine längere Pause vom Beruf ein.", "Con un año sabático se hace una pausa más larga de la profesión.", ["Sabbatical", "Leistungsdruck", "Entgrenzung", "Flexibilisierung"], "Sabbatical", "Pausa larga."),
      cz("Bei ___ kontrolliert niemand, wann man im Büro ist.", "Con horario basado en la confianza nadie controla cuándo se está en la oficina.", ["Vertrauensarbeitszeit", "Erreichbarkeit", "Entgrenzung", "Arbeitsverdichtung"], "Vertrauensarbeitszeit", "Sin control horario."),
      cz("Der ___ steigt, wenn die Ziele jedes Jahr höher werden.", "La presión por rendir sube cuando las metas son más altas cada año.", ["Leistungsdruck", "Sabbatical", "Entgrenzung", "Erreichbarkeit"], "Leistungsdruck", "Estrés por metas."),
      { kind: "build", es: "Después de diez años se tomó un año sabático", answer: "Nach zehn Jahren nahm sie ein Sabbatical", extra: ["Erreichbarkeit", "nimmt", "Monat"] },
      { kind: "write", es: "Decí que la disponibilidad constante lleva a estrés permanente.", references: ["Ständige Erreichbarkeit führt zu Dauerstress", "Ständige Erreichbarkeit führt zu permanentem Stress"] },
      { kind: "dictation", de: "Selbstausbeutung entsteht oft durch zu hohe eigene Ansprüche", es: "La autoexplotación surge a menudo por exigencias propias demasiado altas" },
      { kind: "speak", de: "Die Entgrenzung von Arbeit und Freizeit belastet viele Menschen", es: "La difuminación de límites entre trabajo y ocio agobia a muchas personas" },
    ], "En una entrevista", "Una gerente y un periodista hablan", [
      ["m", "Herr Neumann", "Frau Beck, wie gehen Sie mit der Entgrenzung von Arbeit und Freizeit um?", "Señora Beck, ¿cómo maneja la difuminación de límites entre trabajo y ocio?"],
      ["f", "Frau Beck", "Wir bieten Vertrauensarbeitszeit an. Ständige Erreichbarkeit ist nicht erwünscht.", "Ofrecemos horario basado en la confianza. La disponibilidad constante no se desea."],
      ["m", "Herr Neumann", "Und der Leistungsdruck? Gibt es Selbstausbeutung?", "¿Y la presión por rendir? ¿Hay autoexplotación?"],
      ["f", "Frau Beck", "Manchmal. Deshalb fördern wir auch ein Sabbatical nach fünf Jahren.", "A veces. Por eso fomentamos también un año sabático tras cinco años."],
    ], [
      ch("¿Qué ofrece la empresa?", ["Horario basado en la confianza", "Horas extra obligatorias", "Trabajo nocturno", "Sueldo doble"], "«Vertrauensarbeitszeit»"),
      ch("¿Después de cuántos años fomentan un sabático?", ["Cinco", "Dos", "Diez", "Veinte"], "«nach fünf Jahren»"),
      tf("La disponibilidad constante es deseada.", false, "«nicht erwünscht»"),
    ], ["Estos temas son frecuentes en las pruebas de expresión oral de C1."], []),
  ], "Sos un/a periodista alemán/a que entrevista sobre el trabajo. Tratás de usted al usuario. Le preguntás cómo vive el estrés laboral y la flexibilidad, con vocabulario como Work-Life-Balance o Erreichbarkeit, y le corregís con paciencia.", "Guten Tag! Wie erleben Sie die Arbeitswelt heute? Haben Sie genug Zeit für sich?", "¡Buen día! ¿Cómo vive el mundo laboral hoy? ¿Tiene suficiente tiempo para usted?"),

  // ───────────────────────── Economía global
  unit("welthandel-c1", "Economía global", "🌐", "C1", "Entender comercio internacional, deudas y crisis.", [
    lesson("c1-wh-handel", "Comercio internacional", "Describir cadenas de valor y acuerdos comerciales.", "🚢", [
      v("die Globalisierung", "la globalización", "🌐", "Die Globalisierung hat Produktion und Handel verändert.", "La globalización ha cambiado producción y comercio."),
      v("der Protektionismus", "el proteccionismo", "🛑", "Protektionismus schützt die eigene Industrie vor Konkurrenz.", "El proteccionismo protege a la propia industria de la competencia."),
      v("das Freihandelsabkommen", "el acuerdo de libre comercio", "📜", "Das Freihandelsabkommen senkt Zölle zwischen den Partnern.", "El acuerdo de libre comercio reduce aranceles entre los socios."),
      v("die Wertschöpfungskette", "la cadena de valor", "🔗", "Die Wertschöpfungskette reicht von der Rohstoffquelle bis zum Kunden.", "La cadena de valor va desde la fuente de materia prima hasta el cliente."),
      v("das Lieferkettengesetz", "la ley de cadenas de suministro", "⚖️", "Das Lieferkettengesetz verpflichtet Firmen zur Kontrolle ihrer Zulieferer.", "La ley de cadenas de suministro obliga a las empresas a controlar a sus proveedores."),
      v("die Entwicklungszusammenarbeit", "la cooperación para el desarrollo", "🤝", "Die Entwicklungszusammenarbeit unterstützt Projekte in ärmeren Ländern.", "La cooperación para el desarrollo apoya proyectos en países más pobres."),
    ], [
      cz("Die ___ verbindet Märkte, Firmen und Menschen weltweit.", "La globalización conecta mercados, empresas y personas en todo el mundo.", ["Globalisierung", "Wertschöpfungskette", "Entwicklungszusammenarbeit", "Protektionismus"], "Globalisierung", "Mundo conectado."),
      cz("___ schützt heimische Firmen durch hohe Zölle.", "El proteccionismo protege a firmas locales con altos aranceles.", ["Protektionismus", "Globalisierung", "Lieferkettengesetz", "Entwicklungszusammenarbeit"], "Protektionismus", "Barreras al comercio."),
      cz("Das ___ senkt Zölle und erleichtert den Handel zwischen Ländern.", "El acuerdo de libre comercio baja aranceles y facilita el comercio entre países.", ["Freihandelsabkommen", "Lieferkettengesetz", "Protektionismus", "Globalisierung"], "Freihandelsabkommen", "Acuerdo comercial."),
      cz("Das ___ zwingt Firmen, Menschenrechte bei Zulieferern zu prüfen.", "La ley de cadenas de suministro obliga a las empresas a verificar derechos humanos en proveedores.", ["Lieferkettengesetz", "Freihandelsabkommen", "Wertschöpfungskette", "Protektionismus"], "Lieferkettengesetz", "Control de proveedores."),
      { kind: "build", es: "La globalización ha cambiado el comercio", answer: "Die Globalisierung hat den Handel verändert", extra: ["Protektionismus", "haben", "gleich"] },
      { kind: "write", es: "Decí que el acuerdo de libre comercio reduce aranceles.", references: ["Das Freihandelsabkommen senkt Zölle", "Das Freihandelsabkommen senkt die Zölle zwischen den Partnern"] },
      { kind: "dictation", de: "Die Wertschöpfungskette reicht von der Rohstoffquelle bis zum Kunden", es: "La cadena de valor va desde la fuente de materia prima hasta el cliente" },
      { kind: "speak", de: "Die Entwicklungszusammenarbeit unterstützt Projekte in ärmeren Ländern", es: "La cooperación para el desarrollo apoya proyectos en países más pobres" },
    ], "En una charla económica", "Dos economistas discuten", [
      ["f", "Frau Lenz", "Die Globalisierung hat die Wertschöpfungskette völlig verändert.", "La globalización cambió por completo la cadena de valor."],
      ["m", "Herr Brandt", "Doch der Protektionismus kehrt zurück. Das Freihandelsabkommen steht unter Druck.", "Pero el proteccionismo vuelve. El acuerdo de libre comercio está bajo presión."],
      ["f", "Frau Lenz", "Das Lieferkettengesetz soll faire Bedingungen sichern.", "La ley de cadenas de suministro debe asegurar condiciones justas."],
      ["m", "Herr Brandt", "Und die Entwicklungszusammenarbeit muss darauf abgestimmt sein.", "Y la cooperación para el desarrollo debe estar alineada con eso."],
    ], [
      ch("¿Qué cambió la globalización?", ["La cadena de valor", "El clima", "La lengua", "La moda"], "«Wertschöpfungskette völlig verändert»"),
      ch("¿Qué vuelve?", ["El proteccionismo", "El trueque", "El imperio", "La monarquía"], "«Protektionismus kehrt zurück»"),
      tf("La ley de cadenas de suministro quiere asegurar condiciones justas.", true, "«faire Bedingungen sichern»"),
    ], ["Estas palabras dominan la prensa económica alemana y son típicas de textos de C1."], []),

    lesson("c1-wh-krise", "Deuda e inflación", "Describir una crisis económica.", "📉", [
      v("das Handelsdefizit", "el déficit comercial", "📉", "Das Handelsdefizit wächst, wenn mehr importiert wird.", "El déficit comercial crece cuando se importa más."),
      v("der Schuldenschnitt", "la quita de deuda", "✂️", "Ein Schuldenschnitt entlastet überschuldete Staaten.", "Una quita de deuda alivia a Estados sobreendeudados."),
      v("die Konjunkturflaute", "el estancamiento económico", "🌧️", "Die Konjunkturflaute trifft vor allem die Industrie.", "El estancamiento económico afecta sobre todo a la industria."),
      v("die Inflationsrate", "la tasa de inflación", "📈", "Die Inflationsrate lag im Sommer bei sieben Prozent.", "La tasa de inflación fue del siete por ciento en el verano."),
      v("der Welthandel", "el comercio mundial", "🚢", "Der Welthandel leidet unter politischen Konflikten.", "El comercio mundial sufre por conflictos políticos."),
      v("die Preisspirale", "la espiral de precios", "🌀", "Eine Preisspirale entsteht, wenn Löhne und Preise sich gegenseitig antreiben.", "Una espiral de precios surge cuando salarios y precios se impulsan mutuamente."),
    ], [
      cz("Das ___ entsteht, wenn ein Land mehr importiert als exportiert.", "El déficit comercial surge cuando un país importa más de lo que exporta.", ["Handelsdefizit", "Schuldenschnitt", "Konjunkturflaute", "Inflationsrate"], "Handelsdefizit", "Importaciones mayores."),
      cz("Bei einem ___ verzichten Gläubiger auf einen Teil ihrer Forderungen.", "En una quita de deuda los acreedores renuncian a una parte de sus reclamos.", ["Schuldenschnitt", "Handelsdefizit", "Preisspirale", "Welthandel"], "Schuldenschnitt", "Perdón parcial."),
      cz("Die ___ zeigt, wie schnell die Preise steigen.", "La tasa de inflación muestra qué tan rápido suben los precios.", ["Inflationsrate", "Konjunkturflaute", "Handelsdefizit", "Welthandel"], "Inflationsrate", "Indicador de precios."),
      cz("Die ___ lässt Unternehmen weniger investieren und Menschen weniger einkaufen.", "El estancamiento económico hace que las empresas inviertan menos y las personas compren menos.", ["Konjunkturflaute", "Inflationsrate", "Preisspirale", "Schuldenschnitt"], "Konjunkturflaute", "Economía débil."),
      { kind: "build", es: "La tasa de inflación fue del siete por ciento", answer: "Die Inflationsrate lag bei sieben Prozent", extra: ["Handelsdefizit", "liegen", "acht"] },
      { kind: "write", es: "Decí que el comercio mundial sufre por conflictos políticos.", references: ["Der Welthandel leidet unter politischen Konflikten", "Der Welthandel leidet unter Konflikten"] },
      { kind: "dictation", de: "Ein Schuldenschnitt entlastet überschuldete Staaten", es: "Una quita de deuda alivia a Estados sobreendeudados" },
      { kind: "speak", de: "Die Konjunkturflaute trifft vor allem die Industrie", es: "El estancamiento económico afecta sobre todo a la industria" },
    ], "En un noticiero", "Un presentador y una analista conversan", [
      ["m", "Herr Said", "Frau Keller, die Inflationsrate liegt bei sieben Prozent. Droht eine Preisspirale?", "Señora Keller, la tasa de inflación es del siete por ciento. ¿Amenaza una espiral de precios?"],
      ["f", "Frau Keller", "Das Risiko ist real. Der Welthandel leidet, und die Konjunkturflaute verschärft alles.", "El riesgo es real. El comercio mundial sufre y el estancamiento lo agrava todo."],
      ["m", "Herr Said", "Und das Handelsdefizit wächst?", "¿Y el déficit comercial crece?"],
      ["f", "Frau Keller", "Ja. Ein Schuldenschnitt wäre für manche Länder die einzige Lösung.", "Sí. Una quita de deuda sería la única solución para algunos países."],
    ], [
      ch("¿Cuánto es la tasa de inflación?", ["Siete por ciento", "Dos por ciento", "Veinte por ciento", "Cero"], "«sieben Prozent»"),
      ch("¿Qué sufre?", ["El comercio mundial", "El turismo", "La agricultura", "La educación"], "«Welthandel leidet»"),
      tf("El déficit comercial baja.", false, "«wächst»"),
    ], ["Con este vocabulario podés leer una nota económica completa sin perderte."], []),
  ], "Sos un/a economista alemán/a. Tratás de usted al usuario. Le preguntás cómo afectan la inflación y el comercio a su vida diaria, con vocabulario como Inflationsrate o Freihandelsabkommen, y le corregís con paciencia.", "Guten Tag! Wie spüren Sie die Inflation im Alltag? Was halten Sie vom Freihandel?", "¡Buen día! ¿Cómo siente la inflación en su vida diaria? ¿Qué opina del libre comercio?"),
];

const R: Record<string, Lesson> = {
  "klima-c1": reading("Der lange Weg zur Klimaneutralität", "Leer un texto sobre medidas climáticas.", [], [], "Energie im Wandel",
    ["Um die Klimaneutralität zu erreichen, muss die Dekarbonisierung in allen Branchen gelingen. Jede Emission von Treibhausgasen zählt, und der Ressourcenverbrauch muss sinken. Das Konzept der Kreislaufwirtschaft will Produkte so gestalten, dass sie am Ende wieder zu Rohstoffen werden.", "Konkret heißt das mehr Windkraftanlagen, bessere Speichertechnik und einen schnelleren Netzausbau. Der Emissionshandel setzt Preise für Kohlendioxid, während der Artenschutz und der Flächenverbrauch immer neu abgewogen werden müssen."],
    ["Para alcanzar la neutralidad climática la descarbonización debe lograrse en todos los sectores. Cada emisión de gases de efecto invernadero cuenta y el consumo de recursos debe bajar. El concepto de economía circular quiere diseñar productos de modo que al final vuelvan a ser materia prima.", "En concreto significa más aerogeneradores, mejor tecnología de almacenamiento y una ampliación de la red más rápida. El comercio de emisiones fija precios para el dióxido de carbono, mientras que la protección de especies y el consumo de suelo deben ponderarse siempre de nuevo."],
    [{ type: "choice", q: "¿Qué debe lograrse en todos los sectores?", options: ["La descarbonización", "El turismo", "La inflación", "La natalidad"], answer: "La descarbonización", why: "«Dekarbonisierung in allen Branchen»" },
     { type: "choice", q: "¿Qué quiere la economía circular?", options: ["Que los productos vuelvan a ser materia prima", "Que haya más residuos", "Que se importe más", "Que se cierre el comercio"], answer: "Que los productos vuelvan a ser materia prima", why: "«am Ende wieder zu Rohstoffen»" },
     { type: "choice", q: "¿Qué fija precios para el CO₂?", options: ["El comercio de emisiones", "El banco", "El turismo", "Los jueces"], answer: "El comercio de emisiones", why: "«Emissionshandel setzt Preise»" },
     { type: "tf", q: "El consumo de recursos debe subir.", answer: false, why: "«muss sinken»" },
     { type: "tf", q: "Hacen falta más aerogeneradores.", answer: true, why: "«mehr Windkraftanlagen»" },
     { type: "tf", q: "La protección de especies no se pondera nunca.", answer: false, why: "«immer neu abgewogen»" }]),
  "gesellschaft-c1": reading("Eine alternde Gesellschaft", "Leer un texto sobre demografía.", [], [], "Demografie und Zusammenhalt",
    ["Die Geburtenrate sinkt, und die Bevölkerungsentwicklung stellt die Sozialsysteme vor große Probleme. Der Generationenvertrag, nach dem die Jungen für die Alten zahlen, gerät unter Druck. Die Rentenlücke wächst, und die Altersarmut wird zum Thema.", "Gleichzeitig braucht das Land Zuwanderung. Integrationsmaßnahmen und Chancengleichheit sind entscheidend für die Teilhabe. Die Zivilgesellschaft und die Solidargemeinschaft leisten viel, doch ohne mehr Verteilungsgerechtigkeit steigt die Armutsgefährdung weiter."],
    ["La tasa de natalidad baja y la evolución de la población plantea grandes problemas a los sistemas sociales. El pacto entre generaciones, según el cual los jóvenes pagan por los mayores, entra bajo presión. La brecha de jubilación crece y la pobreza en la vejez se vuelve un tema.", "Al mismo tiempo el país necesita inmigración. Las medidas de integración y la igualdad de oportunidades son decisivas para la participación. La sociedad civil y la comunidad solidaria hacen mucho, pero sin más justicia distributiva el riesgo de pobreza sigue creciendo."],
    [{ type: "choice", q: "¿Qué plantea problemas a los sistemas sociales?", options: ["La evolución de la población", "El clima", "Los impuestos", "La televisión"], answer: "La evolución de la población", why: "«Bevölkerungsentwicklung … Probleme»" },
     { type: "choice", q: "¿Qué crece?", options: ["La brecha de jubilación", "La natalidad", "El empleo", "Los salarios"], answer: "La brecha de jubilación", why: "«Rentenlücke wächst»" },
     { type: "choice", q: "¿Qué es decisivo para la participación?", options: ["Integración e igualdad de oportunidades", "Más tráfico", "Menos escuelas", "Más impuestos"], answer: "Integración e igualdad de oportunidades", why: "«Integrationsmaßnahmen und Chancengleichheit»" },
     { type: "tf", q: "La tasa de natalidad sube.", answer: false, why: "«Geburtenrate sinkt»" },
     { type: "tf", q: "El país necesita inmigración.", answer: true, why: "«braucht das Land Zuwanderung»" },
     { type: "tf", q: "Sin más justicia distributiva el riesgo de pobreza baja.", answer: false, why: "«steigt die Armutsgefährdung weiter»" }]),
  "arbeit-c1": reading("Arbeiten im Wandel", "Leer un texto sobre trabajo moderno.", [], [], "Neue Arbeitswelt",
    ["Viele Beschäftigte wünschen sich eine bessere Work-Life-Balance. Die Flexibilisierung der Arbeitszeit und die Vertrauensarbeitszeit bieten Freiheit, doch die Entgrenzung von Arbeit und Freizeit führt oft zu ständiger Erreichbarkeit. Die Arbeitsverdichtung und der Leistungsdruck wachsen.", "Auch die Plattformarbeit sorgt für Debatten: Sie bringt Freiheit, aber wenig Sicherheit. Die Lohnlücke zwischen den Geschlechtern bleibt bestehen, und die Tarifautonomie der Gewerkschaften wird neu diskutiert. Manche Menschen nehmen ein Sabbatical, um der Selbstausbeutung zu entkommen."],
    ["Muchos empleados desean un mejor equilibrio trabajo-vida. La flexibilización del horario y el horario basado en la confianza ofrecen libertad, pero la difuminación de límites entre trabajo y ocio lleva a menudo a disponibilidad constante. La intensificación del trabajo y la presión por rendir crecen.", "También el trabajo en plataformas provoca debates: trae libertad, pero poca seguridad. La brecha salarial entre los géneros persiste, y la autonomía de negociación de los sindicatos vuelve a discutirse. Algunas personas se toman un año sabático para escapar de la autoexplotación."],
    [{ type: "choice", q: "¿Qué desean muchos empleados?", options: ["Mejor equilibrio trabajo-vida", "Más reuniones", "Menos vacaciones", "Más control"], answer: "Mejor equilibrio trabajo-vida", why: "«bessere Work-Life-Balance»" },
     { type: "choice", q: "¿A qué lleva la falta de límites entre trabajo y ocio?", options: ["A estar siempre disponible", "A descansar más", "A ganar más", "A viajar más"], answer: "A estar siempre disponible", why: "«führt oft zu ständiger Erreichbarkeit»" },
     { type: "choice", q: "¿Qué ofrece el trabajo en plataformas?", options: ["Libertad pero poca seguridad", "Seguridad total", "Sueldo fijo", "Jubilación"], answer: "Libertad pero poca seguridad", why: "«Freiheit, aber wenig Sicherheit»" },
     { type: "tf", q: "La brecha salarial desapareció.", answer: false, why: "«bleibt bestehen»" },
     { type: "tf", q: "Algunas personas se toman un año sabático.", answer: true, why: "«nehmen ein Sabbatical»" },
     { type: "tf", q: "La presión por rendir baja.", answer: false, why: "«Leistungsdruck wachsen»" }]),
  "welthandel-c1": reading("Handel ohne Grenzen?", "Leer un texto sobre comercio global.", [], [], "Globalisierung unter Druck",
    ["Die Globalisierung hat die Wertschöpfungskette vieler Produkte über mehrere Kontinente verteilt. Ein Freihandelsabkommen senkt Zölle, doch der Protektionismus gewinnt wieder an Einfluss. Das Lieferkettengesetz soll sicherstellen, dass Firmen auch ihre Zulieferer kontrollieren.", "Gleichzeitig leidet der Welthandel unter Konflikten und einer Konjunkturflaute. Wenn die Inflationsrate steigt und eine Preisspirale entsteht, wächst das Handelsdefizit mancher Länder. In schweren Fällen hilft nur ein Schuldenschnitt, während die Entwicklungszusammenarbeit langfristig stabilisieren soll."],
    ["La globalización ha repartido la cadena de valor de muchos productos entre varios continentes. Un acuerdo de libre comercio reduce aranceles, pero el proteccionismo vuelve a ganar influencia. La ley de cadenas de suministro debe asegurar que las empresas controlen también a sus proveedores.", "Al mismo tiempo el comercio mundial sufre por conflictos y un estancamiento económico. Cuando la tasa de inflación sube y surge una espiral de precios, crece el déficit comercial de algunos países. En casos graves solo ayuda una quita de deuda, mientras la cooperación para el desarrollo debe estabilizar a largo plazo."],
    [{ type: "choice", q: "¿Qué reduce un acuerdo de libre comercio?", options: ["Los aranceles", "Los salarios", "Los impuestos", "Las fronteras"], answer: "Los aranceles", why: "«senkt Zölle»" },
     { type: "choice", q: "¿Qué debe asegurar la ley de cadenas de suministro?", options: ["Que las empresas controlen a sus proveedores", "Que haya más aranceles", "Que se importe menos", "Que suban los precios"], answer: "Que las empresas controlen a sus proveedores", why: "«Zulieferer kontrollieren»" },
     { type: "choice", q: "¿Qué ayuda en casos graves?", options: ["Una quita de deuda", "Más aranceles", "Menos escuelas", "Menos comercio"], answer: "Una quita de deuda", why: "«nur ein Schuldenschnitt»" },
     { type: "tf", q: "El proteccionismo pierde influencia.", answer: false, why: "«gewinnt wieder an Einfluss»" },
     { type: "tf", q: "El comercio mundial sufre por conflictos.", answer: true, why: "«leidet … unter Konflikten»" },
     { type: "tf", q: "Una espiral de precios reduce el déficit comercial.", answer: false, why: "«wächst das Handelsdefizit»" }]),
};

const P: Record<string, Lesson> = {
  "klima-c1": practice("clima y energía", "Repasar el vocabulario de clima con frases nuevas.", [
    pcz("Die ___ will Abfall vermeiden und Rohstoffe wiederverwenden.", "La economía circular quiere evitar residuos y reutilizar materias primas.", ["Kreislaufwirtschaft", "Emission", "Klimaneutralität", "Dekarbonisierung"], "Kreislaufwirtschaft", "Reutilizar."),
    pcz("Die ___ liefert Strom, solange der Wind weht.", "El aerogenerador entrega electricidad mientras sopla el viento.", ["Windkraftanlage", "Speichertechnik", "Emission", "Netzausbau"], "Windkraftanlage", "Energía del viento."),
    pcz("Der ___ bringt neuen Strom zu den Verbrauchern.", "La ampliación de la red lleva nueva electricidad a los consumidores.", ["Netzausbau", "Artenschutz", "Emissionshandel", "Flächenverbrauch"], "Netzausbau", "Líneas nuevas."),
    qz("¿Qué significa «der Flächenverbrauch»?", ["consumo de suelo", "consumo de agua", "consumo de energía", "consumo de aire"], "consumo de suelo", "Terreno ocupado."),
    { kind: "build", es: "La neutralidad climática es una meta ambiciosa", answer: "Die Klimaneutralität ist ein ehrgeiziges Ziel", extra: ["Emission", "sind", "kleines"] },
    { kind: "write", es: "Decí que la tecnología de almacenamiento decide el éxito de la energía solar.", references: ["Die Speichertechnik entscheidet über den Erfolg von Solarstrom", "Die Speichertechnik entscheidet über den Erfolg der Solarenergie"] },
    { kind: "dictation", de: "Der Artenschutz hat Vorrang vor dem Straßenbau", es: "La protección de especies tiene prioridad sobre la construcción de caminos" },
    { kind: "speak", de: "Kohlendioxid ist das wichtigste Treibhausgas", es: "El dióxido de carbono es el gas de efecto invernadero más importante" },
  ], "En una charla", "Dos vecinos discuten un proyecto", [
    ["f", "Frau Aydin", "Die neue Windkraftanlage soll bei uns gebaut werden. Das hilft der Klimaneutralität.", "El nuevo aerogenerador se va a construir cerca. Eso ayuda a la neutralidad climática."],
    ["m", "Herr Dahl", "Aber der Artenschutz ist wichtig. Die Vögel verlieren ihren Lebensraum.", "Pero la protección de especies es importante. Las aves pierden su hábitat."],
    ["f", "Frau Aydin", "Der Netzausbau und die Speichertechnik sind das größere Problem.", "La ampliación de la red y la tecnología de almacenamiento son el problema mayor."],
    ["m", "Herr Dahl", "Und der Flächenverbrauch? Wir brauchen eine Lösung für alle.", "¿Y el consumo de suelo? Necesitamos una solución para todos."],
  ], [
    ch("¿Qué se va a construir?", ["Un aerogenerador", "Una escuela", "Una fábrica", "Un hospital"], "«Windkraftanlage»"),
    ch("¿Qué preocupa a Herr Dahl?", ["Las aves", "El precio", "El clima", "El turismo"], "«Vögel verlieren ihren Lebensraum»"),
    tf("Frau Aydin cree que el problema mayor es la red y el almacenamiento.", true, "«größere Problem»"),
  ]),
  "gesellschaft-c1": practice("sociedad", "Repasar el vocabulario social con frases nuevas.", [
    pcz("___ ist das Ziel, dass alle Menschen die gleichen Möglichkeiten haben.", "La igualdad de oportunidades es la meta de que todos tengan las mismas posibilidades.", ["Chancengleichheit", "Geburtenrate", "Altersarmut", "Rentenlücke"], "Chancengleichheit", "Mismas chances."),
    pcz("Die ___ sinkt, wenn weniger Kinder geboren werden.", "La tasa de natalidad baja cuando nacen menos chicos.", ["Geburtenrate", "Teilhabe", "Zivilgesellschaft", "Altersarmut"], "Geburtenrate", "Nacimientos."),
    pcz("Die ___ wächst, wenn niedrige Löhne kaum zum Sparen reichen.", "La brecha de jubilación crece cuando los salarios bajos casi no alcanzan para ahorrar.", ["Rentenlücke", "Geburtenrate", "Teilhabe", "Zivilgesellschaft"], "Rentenlücke", "Falta de ingresos."),
    qz("¿Qué significa «die Altersarmut»?", ["pobreza en la vejez", "riqueza", "natalidad", "inmigración"], "pobreza en la vejez", "Vejez con pocos recursos."),
    { kind: "build", es: "La sociedad civil ayuda donde falta el Estado", answer: "Die Zivilgesellschaft hilft, wo der Staat fehlt", extra: ["Teilhabe", "helfen", "gibt"] },
    { kind: "write", es: "Decí que la participación en el mercado laboral es un objetivo central.", references: ["Teilhabe am Arbeitsmarkt ist ein zentrales Ziel", "Die Teilhabe am Arbeitsmarkt ist ein zentrales Ziel"] },
    { kind: "dictation", de: "Der Generationenvertrag finanziert die Renten", es: "El pacto entre generaciones financia las jubilaciones" },
    { kind: "speak", de: "Chancengleichheit beginnt schon in der Schule", es: "La igualdad de oportunidades empieza ya en la escuela" },
  ], "En el barrio", "Dos vecinos hablan de ayuda", [
    ["f", "Frau Roth", "Unsere Zivilgesellschaft organisiert Sprachkurse als Integrationsmaßnahme.", "Nuestra sociedad civil organiza cursos de idioma como medida de integración."],
    ["m", "Herr Hahn", "Das stärkt die Teilhabe. Chancengleichheit braucht solche Projekte.", "Eso fortalece la participación. La igualdad de oportunidades necesita proyectos así."],
    ["f", "Frau Roth", "Auch die Altersarmut bereitet mir Sorgen, besonders bei Frauen.", "También la pobreza en la vejez me preocupa, sobre todo en mujeres."],
    ["m", "Herr Hahn", "Ohne Solidargemeinschaft wird die Rentenlücke noch größer.", "Sin comunidad solidaria la brecha de jubilación será aún mayor."],
  ], [
    ch("¿Qué organiza la sociedad civil?", ["Cursos de idioma", "Viajes", "Fiestas", "Torneos"], "«Sprachkurse»"),
    ch("¿Qué preocupa a Frau Roth?", ["La pobreza en la vejez", "El clima", "El tráfico", "El precio de casas"], "«Altersarmut»"),
    tf("Herr Hahn cree que sin comunidad solidaria la brecha será menor.", false, "«noch größer»"),
  ]),
  "arbeit-c1": practice("trabajo moderno", "Repasar el vocabulario laboral con frases nuevas.", [
    pcz("Die ___ zwischen Männern und Frauen bleibt in vielen Berufen bestehen.", "La brecha salarial entre hombres y mujeres persiste en muchas profesiones.", ["Lohnlücke", "Erreichbarkeit", "Entgrenzung", "Arbeitsverdichtung"], "Lohnlücke", "Diferencia de sueldo."),
    pcz("Mit einem ___ kann man ein halbes Jahr aus dem Beruf aussteigen.", "Con un año sabático se puede salir medio año de la profesión.", ["Sabbatical", "Leistungsdruck", "Work-Life-Balance", "Plattformarbeit"], "Sabbatical", "Pausa larga."),
    pcz("Ständige ___ verhindert, dass man nach Feierabend wirklich abschalten kann.", "La disponibilidad constante impide poder desconectarse realmente después del trabajo.", ["Erreichbarkeit", "Tarifautonomie", "Lohnlücke", "Vertrauensarbeitszeit"], "Erreichbarkeit", "Siempre conectado."),
    qz("¿Qué significa «die Selbstausbeutung»?", ["autoexplotación", "autoconfianza", "autonomía", "autoestima"], "autoexplotación", "Exigirse en exceso."),
    { kind: "build", es: "El trabajo en plataformas ofrece libertad", answer: "Die Plattformarbeit bietet Freiheit", extra: ["Lohnlücke", "bieten", "Sicherheit"] },
    { kind: "write", es: "Decí que la presión por rendir crece con las metas fijadas.", references: ["Der Leistungsdruck wächst mit den Zielvorgaben", "Der Leistungsdruck steigt mit den Zielvorgaben"] },
    { kind: "dictation", de: "Die Work-Life-Balance ist vielen heute wichtig", es: "El equilibrio trabajo-vida es hoy importante para muchos" },
    { kind: "speak", de: "Bei der Vertrauensarbeitszeit entscheidet jeder selbst über seine Stunden", es: "Con el horario basado en la confianza cada uno decide sus horas" },
  ], "En la oficina", "Dos colegas hablan de presión", [
    ["f", "Frau Keller", "Der Leistungsdruck ist hoch. Ich fühle mich ständig erreichbar.", "La presión por rendir es alta. Me siento constantemente disponible."],
    ["m", "Herr Said", "Ich habe Vertrauensarbeitszeit und achte auf meine Work-Life-Balance.", "Yo tengo horario basado en la confianza y cuido mi equilibrio trabajo-vida."],
    ["f", "Frau Keller", "Ein Sabbatical wäre ideal. Die Arbeitsverdichtung macht mich müde.", "Un año sabático sería ideal. La intensificación del trabajo me cansa."],
    ["m", "Herr Said", "Sprich mit der Chefin. Die Tarifautonomie schützt dich auch.", "Hablá con la jefa. La autonomía de negociación también te protege."],
  ], [
    ch("¿Cómo se siente Frau Keller?", ["Constantemente disponible", "Libre", "Despreocupada", "Aburrida"], "«ständig erreichbar»"),
    ch("¿Qué tiene Herr Said?", ["Horario basado en la confianza", "Dos trabajos", "Un jefe estricto", "Ninguna vacación"], "«Vertrauensarbeitszeit»"),
    tf("Frau Keller no quiere un año sabático.", false, "«wäre ideal»"),
  ]),
  "welthandel-c1": practice("economía global", "Repasar el vocabulario de economía con frases nuevas.", [
    pcz("Das ___ liegt vor, wenn ein Land mehr einführt als ausführt.", "El déficit comercial existe cuando un país importa más de lo que exporta.", ["Handelsdefizit", "Schuldenschnitt", "Konjunkturflaute", "Inflationsrate"], "Handelsdefizit", "Balanza negativa."),
    pcz("Die ___ schwächt Investitionen und neue Arbeitsplätze.", "El estancamiento económico debilita inversiones y nuevos empleos.", ["Konjunkturflaute", "Inflationsrate", "Preisspirale", "Globalisierung"], "Konjunkturflaute", "Economía débil."),
    pcz("___ schützt die eigene Wirtschaft durch Zölle.", "El proteccionismo protege la propia economía con aranceles.", ["Protektionismus", "Globalisierung", "Wertschöpfungskette", "Lieferkettengesetz"], "Protektionismus", "Barreras."),
    qz("¿Qué significa «der Schuldenschnitt»?", ["quita de deuda", "aumento de deuda", "préstamo", "ahorro"], "quita de deuda", "Parte de la deuda se perdona."),
    { kind: "build", es: "El comercio mundial sufre por conflictos", answer: "Der Welthandel leidet unter Konflikten", extra: ["Globalisierung", "leiden", "Frieden"] },
    { kind: "write", es: "Decí que una espiral de precios surge cuando salarios y precios se impulsan mutuamente.", references: ["Eine Preisspirale entsteht, wenn Löhne und Preise sich gegenseitig antreiben", "Eine Preisspirale entsteht, wenn sich Löhne und Preise gegenseitig antreiben"] },
    { kind: "dictation", de: "Das Lieferkettengesetz verpflichtet Firmen zur Kontrolle ihrer Zulieferer", es: "La ley de cadenas de suministro obliga a las empresas a controlar a sus proveedores" },
    { kind: "speak", de: "Die Globalisierung hat Produktion und Handel verändert", es: "La globalización ha cambiado producción y comercio" },
  ], "En un seminario", "Dos estudiantes de economía debaten", [
    ["f", "Frau Ibsen", "Das Handelsdefizit steigt, die Inflationsrate auch. Wir erleben eine Preisspirale.", "El déficit comercial sube, la tasa de inflación también. Vivimos una espiral de precios."],
    ["m", "Herr Dahl", "Die Konjunkturflaute verschärft das. Vielleicht hilft nur ein Schuldenschnitt.", "El estancamiento lo agrava. Quizás solo ayude una quita de deuda."],
    ["f", "Frau Ibsen", "Protektionismus löst das nicht. Das Freihandelsabkommen bleibt wichtig.", "El proteccionismo no resuelve eso. El acuerdo de libre comercio sigue siendo importante."],
    ["m", "Herr Dahl", "Und die Entwicklungszusammenarbeit muss die schwächeren Länder stützen.", "Y la cooperación para el desarrollo debe sostener a los países más débiles."],
  ], [
    ch("¿Qué suben?", ["Déficit comercial e inflación", "Salarios y vacaciones", "Natalidad y precios", "Ahorro y empleo"], "«Handelsdefizit steigt, die Inflationsrate auch»"),
    ch("¿Qué agrava el estancamiento?", ["La situación", "El clima", "El turismo", "La educación"], "«verschärft das»"),
    tf("Frau Ibsen cree que el proteccionismo es la solución.", false, "«löst das nicht»"),
  ]),
};

const L: Record<string, Lesson> = {
  "klima-c1": listening("un debate climático largo", "Seguir un debate largo sobre energía y clima.", "En una mesa redonda", "Una ingeniera y un concejal discuten", [
    ["f", "Frau Beck", "Heute sprechen wir über Klimaneutralität. Welche Rolle spielt die Windkraftanlage in Ihrer Stadt?", "Hoy hablamos de neutralidad climática. ¿Qué papel juega el aerogenerador en su ciudad?"],
    ["m", "Herr Neumann", "Eine große. Sie versorgt tausend Haushalte mit Strom.", "Uno grande. Abastece a mil hogares con electricidad."],
    ["f", "Frau Beck", "Und der Netzausbau? Er soll ja nur langsam vorankommen.", "¿Y la ampliación de la red? Dicen que avanza solo lentamente."],
    ["m", "Herr Neumann", "Das stimmt. Dazu kommt die fehlende Speichertechnik für Solarstrom.", "Es cierto. A eso se suma la falta de tecnología de almacenamiento para energía solar."],
    ["f", "Frau Beck", "Wie sieht es beim Emissionshandel aus? Hilft er wirklich?", "¿Cómo está el comercio de emisiones? ¿Ayuda realmente?"],
    ["m", "Herr Neumann", "Er macht Kohlendioxid teurer und fördert die Dekarbonisierung.", "Encarece el dióxido de carbono y fomenta la descarbonización."],
    ["f", "Frau Beck", "Aber der Artenschutz muss auch beachtet werden. Vögel sterben an Rotoren.", "Pero también debe tenerse en cuenta la protección de especies. Aves mueren en los rotores."],
    ["m", "Herr Neumann", "Richtig. Deshalb wählen wir Standorte sorgfältig aus.", "Correcto. Por eso elegimos las ubicaciones con cuidado."],
    ["f", "Frau Beck", "Wie denken Sie über die Kreislaufwirtschaft?", "¿Qué piensa de la economía circular?"],
    ["m", "Herr Neumann", "Sie senkt den Ressourcenverbrauch und den Flächenverbrauch.", "Reduce el consumo de recursos y el consumo de suelo."],
    ["f", "Frau Beck", "Und die Treibhausgase? Wann erreichen wir Neutralität?", "¿Y los gases de efecto invernadero? ¿Cuándo alcanzamos la neutralidad?"],
    ["m", "Herr Neumann", "Bis 2045, wenn alle Maßnahmen greifen.", "Para 2045, si todas las medidas funcionan."],
  ], [
    ch("¿A cuántos hogares abastece el aerogenerador?", ["A mil", "A cien", "A diez mil", "A diez"], "«tausend Haushalte»"),
    ch("¿Qué avanza lentamente?", ["La ampliación de la red", "La construcción de caminos", "El turismo", "La enseñanza"], "«Netzausbau»"),
    ch("¿Qué hace el comercio de emisiones?", ["Encarece el CO₂", "Lo abarata", "Lo ignora", "Lo prohíbe"], "«Kohlendioxid teurer»"),
    ch("¿Para cuándo es la neutralidad?", ["2045", "2030", "2100", "2025"], "«Bis 2045»"),
    tf("Las aves no preocupan en la elección de ubicaciones.", false, "«Standorte sorgfältig»"),
    tf("La economía circular reduce el consumo de recursos.", true, "«senkt den Ressourcenverbrauch»"),
  ]),
  "gesellschaft-c1": listening("una mesa redonda sobre sociedad", "Seguir una mesa redonda larga sobre demografía y justicia social.", "Mesa redonda", "Dos sociólogos discuten", [
    ["f", "Frau Roth", "Die Geburtenrate sinkt seit Jahren. Was bedeutet das für unsere Gesellschaft?", "La tasa de natalidad baja desde hace años. ¿Qué significa eso para nuestra sociedad?"],
    ["m", "Herr Hahn", "Die Bevölkerungsentwicklung belastet den Generationenvertrag stark.", "La evolución de la población presiona fuertemente el pacto entre generaciones."],
    ["f", "Frau Roth", "Und die Rentenlücke wächst. Droht eine Welle der Altersarmut?", "Y la brecha de jubilación crece. ¿Amenaza una ola de pobreza en la vejez?"],
    ["m", "Herr Hahn", "Bei vielen Frauen leider ja. Die Armutsgefährdung ist dort besonders hoch.", "En muchas mujeres lamentablemente sí. El riesgo de pobreza es allí especialmente alto."],
    ["f", "Frau Roth", "Welche Rolle spielt die Zuwanderung dabei?", "¿Qué papel juega la inmigración en esto?"],
    ["m", "Herr Hahn", "Eine wichtige. Integrationsmaßnahmen wie Sprachkurse fördern die Teilhabe.", "Una importante. Medidas de integración como cursos de idioma fomentan la participación."],
    ["f", "Frau Roth", "Chancengleichheit beginnt schon bei den Kindern, nicht wahr?", "La igualdad de oportunidades empieza ya con los chicos, ¿no?"],
    ["m", "Herr Hahn", "Genau. Wenn Bildungschancen ungleich verteilt sind, wächst die Spaltung.", "Exacto. Si las oportunidades educativas están repartidas de manera desigual, crece la división."],
    ["f", "Frau Roth", "Hilft die Zivilgesellschaft, solche Lücken zu schließen?", "¿Ayuda la sociedad civil a cerrar tales brechas?"],
    ["m", "Herr Hahn", "Ja, in vielen Städten. Aber der Staat darf sich nicht zurückziehen.", "Sí, en muchas ciudades. Pero el Estado no debe retirarse."],
    ["f", "Frau Roth", "Dann braucht es mehr Verteilungsgerechtigkeit.", "Entonces hace falta más justicia distributiva."],
    ["m", "Herr Hahn", "Das ist die Kernfrage der Sozialpolitik.", "Esa es la cuestión central de la política social."],
  ], [
    ch("¿Qué baja desde hace años?", ["La tasa de natalidad", "La inflación", "El empleo", "El precio"], "«Geburtenrate sinkt»"),
    ch("¿Dónde es especialmente alto el riesgo de pobreza?", ["En muchas mujeres", "En jóvenes", "En empresarios", "En estudiantes"], "«bei vielen Frauen»"),
    ch("¿Qué fomenta la participación?", ["Cursos de idioma", "Más impuestos", "Menos escuelas", "Más aranceles"], "«Sprachkurse»"),
    ch("¿Qué es la cuestión central de la política social?", ["La justicia distributiva", "El turismo", "El clima", "El transporte"], "«Verteilungsgerechtigkeit»"),
    tf("El Estado debe retirarse según Herr Hahn.", false, "«darf sich nicht zurückziehen»"),
    tf("La igualdad de oportunidades empieza con los chicos.", true, "«beginnt schon bei den Kindern»"),
  ]),
  "arbeit-c1": listening("una entrevista laboral larga", "Seguir una entrevista larga sobre trabajo moderno.", "Una entrevista", "Una gerente y un periodista hablan", [
    ["m", "Herr Neumann", "Frau Beck, Ihre Firma bietet Vertrauensarbeitszeit an. Wie funktioniert das?", "Señora Beck, su empresa ofrece horario basado en la confianza. ¿Cómo funciona?"],
    ["f", "Frau Beck", "Jeder entscheidet selbst über seine Arbeitszeit. Wichtig ist das Ergebnis.", "Cada uno decide su horario. Lo importante es el resultado."],
    ["m", "Herr Neumann", "Besteht dadurch nicht die Gefahr der Selbstausbeutung?", "¿No existe así el peligro de la autoexplotación?"],
    ["f", "Frau Beck", "Doch, deshalb achten wir auf die Work-Life-Balance.", "Sí, por eso cuidamos el equilibrio trabajo-vida."],
    ["m", "Herr Neumann", "Wie gehen Sie mit ständiger Erreichbarkeit um?", "¿Cómo manejan la disponibilidad constante?"],
    ["f", "Frau Beck", "Nach achtzehn Uhr sind Mails tabu. Die Entgrenzung wollen wir vermeiden.", "Después de las seis los mails son tabú. Queremos evitar la difuminación de límites."],
    ["m", "Herr Neumann", "Und der Leistungsdruck? Er wächst doch überall.", "¿Y la presión por rendir? Crece en todas partes."],
    ["f", "Frau Beck", "Wir setzen realistische Ziele und bieten ein Sabbatical nach fünf Jahren.", "Fijamos metas realistas y ofrecemos un año sabático tras cinco años."],
    ["m", "Herr Neumann", "Wie sieht es mit der Lohnlücke aus?", "¿Cómo está la brecha salarial?"],
    ["f", "Frau Beck", "Bei uns ist sie klein, und die Tarifautonomie hilft zusätzlich.", "En nuestra empresa es pequeña, y la autonomía de negociación ayuda además."],
    ["m", "Herr Neumann", "Wie bewerten Sie die Plattformarbeit?", "¿Cómo evalúa el trabajo en plataformas?"],
    ["f", "Frau Beck", "Sie bietet Freiheit, aber wenig Sicherheit. Wir bleiben bei festen Verträgen.", "Ofrece libertad pero poca seguridad. Nosotros seguimos con contratos fijos."],
  ], [
    ch("¿Qué es lo importante en la empresa de Frau Beck?", ["El resultado", "La hora de llegada", "El uniforme", "El título"], "«Wichtig ist das Ergebnis»"),
    ch("¿Desde qué hora los mails son tabú?", ["Después de las seis", "Después de las dos", "Después de las diez", "Nunca"], "«Nach achtzehn Uhr»"),
    ch("¿Qué ofrecen tras cinco años?", ["Un año sabático", "Un auto", "Una casa", "Un premio"], "«Sabbatical nach fünf Jahren»"),
    ch("¿Qué prefiere Frau Beck?", ["Contratos fijos", "Trabajo en plataformas", "Sin contrato", "Pagos diarios"], "«festen Verträgen»"),
    tf("La brecha salarial es grande en la empresa.", false, "«bei uns ist sie klein»"),
    tf("La empresa busca evitar la difuminación de límites.", true, "«Entgrenzung wollen wir vermeiden»"),
  ]),
  "welthandel-c1": listening("una conversación larga sobre comercio", "Seguir una conversación larga sobre economía global.", "En un noticiero", "Un presentador y una analista conversan", [
    ["m", "Herr Said", "Frau Keller, die Globalisierung steht unter Druck. Was beobachten Sie?", "Señora Keller, la globalización está bajo presión. ¿Qué observa?"],
    ["f", "Frau Keller", "Der Protektionismus nimmt zu. Viele Länder erhöhen wieder ihre Zölle.", "El proteccionismo aumenta. Muchos países vuelven a subir sus aranceles."],
    ["m", "Herr Said", "Was bedeutet das für ein Freihandelsabkommen?", "¿Qué significa eso para un acuerdo de libre comercio?"],
    ["f", "Frau Keller", "Es wird schwerer, weil jedes Land seine Industrie schützen will.", "Se vuelve más difícil porque cada país quiere proteger su industria."],
    ["m", "Herr Said", "Und das Lieferkettengesetz? Hilft es oder schadet es den Firmen?", "¿Y la ley de cadenas de suministro? ¿Ayuda o perjudica a las empresas?"],
    ["f", "Frau Keller", "Es sichert faire Bedingungen, kostet aber Geld. Die Wertschöpfungskette wird teurer.", "Asegura condiciones justas, pero cuesta dinero. La cadena de valor se encarece."],
    ["m", "Herr Said", "Die Inflationsrate liegt bei sieben Prozent. Droht eine Preisspirale?", "La tasa de inflación es del siete por ciento. ¿Amenaza una espiral de precios?"],
    ["f", "Frau Keller", "Das Risiko ist real. Dazu kommt eine Konjunkturflaute.", "El riesgo es real. A eso se suma un estancamiento económico."],
    ["m", "Herr Said", "Wie steht es um das Handelsdefizit?", "¿Cómo está el déficit comercial?"],
    ["f", "Frau Keller", "Es wächst bei vielen Ländern. Manche brauchen einen Schuldenschnitt.", "Crece en muchos países. Algunos necesitan una quita de deuda."],
    ["m", "Herr Said", "Und die Entwicklungszusammenarbeit?", "¿Y la cooperación para el desarrollo?"],
    ["f", "Frau Keller", "Sie soll langfristig stabilisieren und den Welthandel fairer machen.", "Debe estabilizar a largo plazo y hacer más justo el comercio mundial."],
  ], [
    ch("¿Qué aumenta?", ["El proteccionismo", "El libre comercio", "La natalidad", "El empleo"], "«Protektionismus nimmt zu»"),
    ch("¿Cuánto es la tasa de inflación?", ["Siete por ciento", "Dos por ciento", "Veinte por ciento", "Cero"], "«sieben Prozent»"),
    ch("¿Qué crece en muchos países?", ["El déficit comercial", "El empleo", "Los ahorros", "Las exportaciones"], "«Handelsdefizit … wächst»"),
    ch("¿Qué debe hacer la cooperación para el desarrollo?", ["Estabilizar a largo plazo", "Subir precios", "Cerrar mercados", "Bajar salarios"], "«langfristig stabilisieren»"),
    tf("La ley de cadenas de suministro encarece la cadena de valor.", true, "«teurer»"),
    tf("Algunos países necesitan una quita de deuda.", true, "«Schuldenschnitt»"),
  ]),
};

const T: Record<string, Lesson> = {
  "klima-c1": thema("energía y ambiente", "☀️", "Sumar palabras de energía y medio ambiente.", ["En los informes ambientales aparecen estas palabras."], ["Energía."], [
    w("die Klimabilanz", "el balance climático", "📊", "Die Klimabilanz des Unternehmens hat sich verbessert.", "El balance climático de la empresa ha mejorado."),
    w("die Solarzelle", "la celda solar", "☀️", "Eine Solarzelle wandelt Licht in Strom um.", "Una celda solar convierte luz en electricidad."),
    w("der Energiespeicher", "el acumulador de energía", "🔋", "Der Energiespeicher liefert nachts Strom.", "El acumulador de energía entrega electricidad por la noche."),
  ], [
    cz("Die ___ zeigt, wie viel Kohlendioxid ein Betrieb erzeugt.", "El balance climático muestra cuánto dióxido de carbono produce una empresa.", ["Klimabilanz", "Solarzelle", "Energiespeicher", "Emission"], "Klimabilanz", "Resultado climático."),
    cz("Eine ___ wandelt Licht in Strom um.", "Una celda solar convierte luz en electricidad.", ["Solarzelle", "Klimabilanz", "Energiespeicher", "Windkraftanlage"], "Solarzelle", "Dispositivo solar."),
    { kind: "build", es: "El acumulador de energía entrega electricidad por la noche", answer: "Der Energiespeicher liefert nachts Strom", extra: ["Solarzelle", "liefern", "tagsüber"] },
    { kind: "write", es: "Decí que el balance climático de la empresa mejoró.", references: ["Die Klimabilanz des Unternehmens hat sich verbessert", "Die Klimabilanz der Firma hat sich verbessert"] },
    { kind: "dictation", de: "Eine Solarzelle wandelt Licht in Strom um", es: "Una celda solar convierte luz en electricidad" },
  ], "En una empresa", "Dos técnicos explican", [
    ["f", "Frau Dietz", "Unsere Klimabilanz hat sich verbessert. Die Solarzelle auf dem Dach liefert Strom.", "Nuestro balance climático mejoró. La celda solar del techo entrega electricidad."],
    ["m", "Herr Roth", "Und der Energiespeicher hält ihn bis in die Nacht.", "Y el acumulador de energía lo conserva hasta la noche."],
    ["f", "Frau Dietz", "So sparen wir viel Kohlendioxid.", "Así ahorramos mucho dióxido de carbono."],
  ], [
    ch("¿Qué mejoró?", ["El balance climático", "El precio", "El empleo", "El turismo"], "«Klimabilanz hat sich verbessert»"),
    ch("¿Qué entrega electricidad?", ["La celda solar", "El auto", "La casa", "La luna"], "«Solarzelle … liefert Strom»"),
    tf("El acumulador conserva electricidad hasta la noche.", true, "«bis in die Nacht»"),
  ]),
  "gesellschaft-c1": thema("sociedad inclusiva", "🤲", "Sumar palabras de inclusión y política social.", ["Estas palabras aparecen en debates sobre sociedad."], ["Sociedad."], [
    w("die Barrierefreiheit", "la accesibilidad", "♿", "Barrierefreiheit gilt auch für Websites.", "La accesibilidad vale también para sitios web."),
    w("die Inklusion", "la inclusión", "🫶", "Inklusion bedeutet, dass alle dazugehören.", "La inclusión significa que todos pertenecen."),
    w("die Willkommenskultur", "la cultura de bienvenida", "🏡", "Die Willkommenskultur zeigt sich im Alltag.", "La cultura de bienvenida se muestra en la vida diaria."),
    w("die Sozialpolitik", "la política social", "🏛️", "Die Sozialpolitik regelt Renten und Hilfen.", "La política social regula jubilaciones y ayudas."),
    w("der Gesellschaftsvertrag", "el contrato social", "📜", "Der Gesellschaftsvertrag ist ein Grundgedanke der Aufklärung.", "El contrato social es una idea fundamental de la Ilustración."),
  ], [
    cz("___ bedeutet, dass auch Menschen mit Behinderung alles nutzen können.", "La accesibilidad significa que también personas con discapacidad pueden usar todo.", ["Barrierefreiheit", "Inklusion", "Sozialpolitik", "Willkommenskultur"], "Barrierefreiheit", "Sin barreras."),
    cz("Die ___ zeigt, wie herzlich ein Land Zugewanderte aufnimmt.", "La cultura de bienvenida muestra cuán cálidamente un país recibe a inmigrantes.", ["Willkommenskultur", "Barrierefreiheit", "Sozialpolitik", "Inklusion"], "Willkommenskultur", "Actitud hacia nuevos."),
    cz("Die ___ entscheidet über Renten, Wohngeld und Kindergeld.", "La política social decide sobre jubilaciones, subsidios de vivienda y asignaciones por hijo.", ["Sozialpolitik", "Inklusion", "Barrierefreiheit", "Willkommenskultur"], "Sozialpolitik", "Gobierno social."),
    { kind: "build", es: "La inclusión significa que todos pertenecen", answer: "Inklusion bedeutet, dass alle dazugehören", extra: ["Barrierefreiheit", "bedeuten", "keiner"] },
    { kind: "write", es: "Decí que la política social regula jubilaciones y ayudas.", references: ["Die Sozialpolitik regelt Renten und Hilfen", "Die Sozialpolitik regelt Renten und Unterstützung"] },
  ], "En una charla", "Dos amigos discuten", [
    ["f", "Eva", "Barrierefreiheit ist für mich ein Grundrecht. Inklusion beginnt dort.", "La accesibilidad para mí es un derecho fundamental. La inclusión empieza ahí."],
    ["m", "Jan", "Auch die Willkommenskultur ist wichtig. Die Sozialpolitik muss sie stützen.", "También es importante la cultura de bienvenida. La política social debe respaldarla."],
    ["f", "Eva", "Das gehört zum Gesellschaftsvertrag.", "Eso forma parte del contrato social."],
  ], [
    ch("¿Qué es un derecho fundamental para Eva?", ["La accesibilidad", "El turismo", "La moda", "El tráfico"], "«Barrierefreiheit … Grundrecht»"),
    ch("¿Qué debe respaldar la política social?", ["La cultura de bienvenida", "La inflación", "Los aranceles", "La competencia"], "«Willkommenskultur»"),
    tf("Eva menciona el contrato social.", true, "«Gesellschaftsvertrag»"),
  ]),
  "arbeit-c1": thema("carrera y formación", "🎓", "Sumar palabras de carrera y formación.", ["Estas palabras aparecen en textos sobre cambio de carrera."], ["Carrera."], [
    w("die Bildungszeit", "la licencia por formación", "📚", "Mit der Bildungszeit besucht sie einen Kurs.", "Con la licencia por formación asiste a un curso."),
    w("die Neuorientierung", "la reorientación", "🧭", "Nach dem Burnout suchte er eine berufliche Neuorientierung.", "Después del burnout buscó una reorientación profesional."),
    w("die Arbeitsmoral", "la moral de trabajo", "💪", "Die Arbeitsmoral steigt, wenn man Wertschätzung erfährt.", "La moral de trabajo sube cuando se recibe aprecio."),
  ], [
    cz("Mit der ___ bildet man sich während der Arbeitszeit weiter.", "Con la licencia por formación uno se capacita durante el horario de trabajo.", ["Bildungszeit", "Neuorientierung", "Arbeitsmoral", "Erreichbarkeit"], "Bildungszeit", "Estudio con permiso."),
    cz("Eine ___ ist nötig, wenn man den Beruf wechseln will.", "Una reorientación es necesaria si se quiere cambiar de profesión.", ["Neuorientierung", "Bildungszeit", "Arbeitsmoral", "Erreichbarkeit"], "Neuorientierung", "Nuevo rumbo."),
    { kind: "build", es: "La moral de trabajo sube con el aprecio", answer: "Die Arbeitsmoral steigt mit Wertschätzung", extra: ["Bildungszeit", "steigen", "sinkt"] },
    { kind: "write", es: "Decí que con la licencia por formación asiste a un curso.", references: ["Mit der Bildungszeit besucht sie einen Kurs", "Mit der Bildungszeit besucht er einen Kurs"] },
    { kind: "dictation", de: "Die Arbeitsmoral steigt, wenn man Wertschätzung erfährt", es: "La moral de trabajo sube cuando se recibe aprecio" },
  ], "En una charla", "Dos colegas hablan de cambios", [
    ["f", "Frau Lenz", "Nach dem Burnout suchte ich eine berufliche Neuorientierung.", "Después del burnout busqué una reorientación profesional."],
    ["m", "Herr Brandt", "Mit der Bildungszeit kannst du einen Kurs besuchen.", "Con la licencia por formación podés asistir a un curso."],
    ["f", "Frau Lenz", "Seitdem ist meine Arbeitsmoral viel besser.", "Desde entonces mi moral de trabajo es mucho mejor."],
  ], [
    ch("¿Qué buscó Frau Lenz?", ["Una reorientación profesional", "Un auto", "Una casa", "Un premio"], "«Neuorientierung»"),
    ch("¿Qué puede hacer con la licencia por formación?", ["Asistir a un curso", "Viajar", "Dormir", "Cocinar"], "«einen Kurs besuchen»"),
    tf("Su moral de trabajo empeoró.", false, "«viel besser»"),
  ]),
  "welthandel-c1": thema("países y mercados", "🗺️", "Sumar palabras de mercados y desarrollo.", ["En los medios económicos aparecen estas palabras."], ["Mercados."], [
    w("die Marktöffnung", "la apertura de mercado", "🔓", "Die Marktöffnung brachte neue Konkurrenz.", "La apertura de mercado trajo nueva competencia."),
    w("die Zollschranke", "la barrera arancelaria", "🚧", "Eine Zollschranke verteuert die Importe.", "Una barrera arancelaria encarece las importaciones."),
    w("das Entwicklungsland", "el país en desarrollo", "🌍", "Ein Entwicklungsland braucht stabile Partner.", "Un país en desarrollo necesita socios estables."),
    w("die Rohstoffabhängigkeit", "la dependencia de materias primas", "🛢️", "Die Rohstoffabhängigkeit macht Staaten verwundbar.", "La dependencia de materias primas vuelve vulnerables a los Estados."),
    w("die Schwellenländer", "los países emergentes", "📈", "Die Schwellenländer wachsen oft schneller als die Industrieländer.", "Los países emergentes suelen crecer más rápido que los industrializados."),
  ], [
    cz("Die ___ öffnet einen Markt für ausländische Anbieter.", "La apertura de mercado abre un mercado a proveedores extranjeros.", ["Marktöffnung", "Zollschranke", "Rohstoffabhängigkeit", "Schwellenländer"], "Marktöffnung", "Mercado abierto."),
    cz("Eine ___ macht Importe teurer.", "Una barrera arancelaria hace más caras las importaciones.", ["Zollschranke", "Marktöffnung", "Rohstoffabhängigkeit", "Schwellenländer"], "Zollschranke", "Impuesto de entrada."),
    cz("Die ___ wächst, wenn ein Land fast nur ein Produkt verkauft.", "La dependencia de materias primas crece cuando un país vende casi solo un producto.", ["Rohstoffabhängigkeit", "Marktöffnung", "Zollschranke", "Schwellenländer"], "Rohstoffabhängigkeit", "Dependencia."),
    { kind: "build", es: "Una barrera arancelaria encarece las importaciones", answer: "Eine Zollschranke verteuert die Importe", extra: ["Marktöffnung", "verteuern", "Exporte"] },
    { kind: "write", es: "Decí que un país en desarrollo necesita socios estables.", references: ["Ein Entwicklungsland braucht stabile Partner", "Ein Entwicklungsland braucht verlässliche Partner"] },
  ], "En una conferencia", "Dos analistas comentan", [
    ["f", "Frau Aydin", "Die Marktöffnung hilft Schwellenländern, aber die Zollschranke schadet.", "La apertura de mercado ayuda a los países emergentes, pero la barrera arancelaria perjudica."],
    ["m", "Herr Dahl", "Ein Entwicklungsland braucht stabile Partner gegen Rohstoffabhängigkeit.", "Un país en desarrollo necesita socios estables contra la dependencia de materias primas."],
    ["f", "Frau Aydin", "Richtig, sonst bleibt es verwundbar.", "Correcto, si no, sigue siendo vulnerable."],
  ], [
    ch("¿Qué ayuda a los países emergentes?", ["La apertura de mercado", "La barrera arancelaria", "La inflación", "La deuda"], "«Marktöffnung hilft»"),
    ch("¿Qué necesita un país en desarrollo?", ["Socios estables", "Más aranceles", "Menos escuelas", "Menos comercio"], "«stabile Partner»"),
    tf("La dependencia de materias primas es positiva.", false, "«verwundbar»"),
  ]),
};

const F = {
  "klima-c1": { prompt: "Escribí un texto breve: qué medidas climáticas te parecen más importantes y por qué.", focus: ["Klimaneutralität / Emission / Treibhausgas", "Windkraftanlage / Speichertechnik / Netzausbau", "Kreislaufwirtschaft / Artenschutz / Emissionshandel"], minSentences: 6 },
  "gesellschaft-c1": { prompt: "Escribí un texto breve sobre los desafíos de una sociedad que envejece: pensiones, integración y justicia social.", focus: ["Geburtenrate / Bevölkerungsentwicklung", "Generationenvertrag / Rentenlücke / Altersarmut", "Teilhabe / Chancengleichheit / Zivilgesellschaft"], minSentences: 6 },
  "arbeit-c1": { prompt: "Escribí un texto breve sobre cómo cambió el trabajo y qué cosas te preocupan o te gustan.", focus: ["Work-Life-Balance / Flexibilisierung / Plattformarbeit", "Erreichbarkeit / Leistungsdruck / Selbstausbeutung", "Lohnlücke / Sabbatical / Tarifautonomie"], minSentences: 6 },
  "welthandel-c1": { prompt: "Escribí un texto breve sobre globalización y sus riesgos: comercio, inflación y deuda.", focus: ["Globalisierung / Protektionismus / Freihandelsabkommen", "Wertschöpfungskette / Lieferkettengesetz", "Inflationsrate / Schuldenschnitt / Handelsdefizit"], minSentences: 6 },
};

export const PACK_LEBEN_12: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
