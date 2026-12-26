// B2: mercado de alquileres, transición energética, turismo, mercado laboral.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("wohnungsmarkt-b2", "El mercado de alquileres", "🏘️", "B2", "Analizar causas y salidas de la crisis de vivienda.", [
    lesson("b2-wm-mieten", "Alquileres en alza", "Describir tendencias y proponer medidas.", "📈", [
      v("Die Mieten sind in den letzten Jahren stark gestiegen.", "Los alquileres subieron mucho en los últimos años.", "📈", "Die Mieten sind in den letzten Jahren stark gestiegen. Das spürt jeder.", "Los alquileres subieron mucho en los últimos años. Lo siente cualquiera."),
      v("Bezahlbarer Wohnraum wird knapp.", "La vivienda accesible escasea.", "🏠", "Bezahlbarer Wohnraum wird knapp. Besonders in Großstädten.", "La vivienda accesible escasea. Sobre todo en las grandes ciudades."),
      v("Viele Menschen ziehen in die Städte.", "Mucha gente se muda a las ciudades.", "🏙️", "Viele Menschen ziehen in die Städte. Dort gibt es Arbeit.", "Mucha gente se muda a las ciudades. Ahí hay trabajo."),
      v("Die Politik muss gegensteuern.", "La política tiene que contrarrestarlo.", "🏛️", "Die Politik muss gegensteuern. Sonst verschärft sich die Lage.", "La política tiene que contrarrestarlo. Si no, la situación se agrava."),
      v("Neubauten allein lösen das Problem nicht.", "Las nuevas construcciones por sí solas no resuelven el problema.", "🏗️", "Neubauten allein lösen das Problem nicht. Sie sind oft zu teuer.", "Las nuevas construcciones por sí solas no resuelven el problema. Suelen ser demasiado caras."),
      v("Eine Mietobergrenze würde Mieter entlasten.", "Un tope al alquiler aliviaría a los inquilinos.", "🧾", "Eine Mietobergrenze würde Mieter entlasten. Vermieter sehen das kritisch.", "Un tope al alquiler aliviaría a los inquilinos. Los propietarios lo ven con recelo."),
    ], [
      cz("Die Mieten sind stark ___.", "Los alquileres subieron mucho.", ["gestiegen", "gesunken", "gegessen", "gesungen"], "gestiegen", "Subir."),
      cz("Bezahlbarer ___ wird knapp.", "La vivienda accesible escasea.", ["Wohnraum", "Himmel", "Strand", "Apfel"], "Wohnraum", "Lugar para vivir."),
      cz("Die Politik muss ___.", "La política tiene que contrarrestarlo.", ["gegensteuern", "einschlafen", "einkaufen", "ausmalen"], "gegensteuern", "Corregir el rumbo."),
      cz("Eine Mietobergrenze würde Mieter ___.", "Un tope al alquiler aliviaría a los inquilinos.", ["entlasten", "belasten", "bestellen", "vergessen"], "entlasten", "Aliviar."),
      { kind: "build", es: "Mucha gente se muda a las ciudades", answer: "Viele Menschen ziehen in die Städte", extra: ["Wenige", "zieht", "Dörfer"] },
      { kind: "write", es: "Decí que la vivienda accesible escasea.", references: ["Bezahlbarer Wohnraum wird knapp", "Bezahlbarer Wohnraum ist knapp"] },
      { kind: "dictation", de: "Neubauten allein lösen das Problem nicht", es: "Las nuevas construcciones por sí solas no resuelven el problema" },
      { kind: "speak", de: "Die Politik muss gegensteuern", es: "La política tiene que contrarrestarlo" },
    ], "En un debate", "Dos expertos discuten", [
      ["f", "Dr. Lenz", "Die Mieten sind in den letzten Jahren stark gestiegen. Bezahlbarer Wohnraum wird knapp.", "Los alquileres subieron mucho en los últimos años. La vivienda accesible escasea."],
      ["m", "Herr Roth", "Viele Menschen ziehen in die Städte. Die Politik muss gegensteuern.", "Mucha gente se muda a las ciudades. La política tiene que contrarrestarlo."],
      ["f", "Dr. Lenz", "Neubauten allein lösen das Problem nicht.", "Las nuevas construcciones por sí solas no resuelven el problema."],
      ["m", "Herr Roth", "Eine Mietobergrenze würde Mieter entlasten.", "Un tope al alquiler aliviaría a los inquilinos."],
    ], [
      ch("¿Qué pasó con los alquileres?", ["Subieron mucho", "Bajaron", "Se congelaron", "Desaparecieron"], "«stark gestiegen»"),
      ch("¿Qué no basta por sí solo?", ["Construir más", "Alquilar", "Vender", "Mudarse"], "«Neubauten allein»"),
      tf("Herr Roth propone un tope al alquiler.", true, "«Mietobergrenze»"),
    ], ["«Entlasten» es lo contrario de «belasten»: aliviar vs. cargar."], []),
  ], "Sos un/a experto/a alemán/a en vivienda. Tratás de usted. Debatís con el usuario sobre alquileres, vivienda accesible y medidas políticas.", "Guten Tag! Wie beurteilen Sie die Lage auf dem Wohnungsmarkt?", "¡Buen día! ¿Cómo evalúa usted la situación del mercado de vivienda?"),

  unit("energie-b2", "Transición energética", "⚡", "B2", "Argumentar sobre energías renovables, costos y dependencia.", [
    lesson("b2-en-wende", "Hacia una energía limpia", "Discutir plazos, costos y dependencias.", "🌬️", [
      v("Die Energiewende ist ein langfristiges Projekt.", "La transición energética es un proyecto a largo plazo.", "🌍", "Die Energiewende ist ein langfristiges Projekt. Sie braucht Geduld.", "La transición energética es un proyecto a largo plazo. Necesita paciencia."),
      v("Erneuerbare Energien gewinnen an Bedeutung.", "Las energías renovables ganan importancia.", "☀️", "Erneuerbare Energien gewinnen an Bedeutung. Sie werden immer billiger.", "Las energías renovables ganan importancia. Son cada vez más baratas."),
      v("Die Abhängigkeit von Importen soll sinken.", "La dependencia de las importaciones debe bajar.", "⛽", "Die Abhängigkeit von Importen soll sinken. Das erhöht die Sicherheit.", "La dependencia de las importaciones debe bajar. Eso aumenta la seguridad."),
      v("Die Kosten tragen am Ende die Verbraucher.", "Los costos los cargan al final los consumidores.", "💶", "Die Kosten tragen am Ende die Verbraucher. Das sorgt für Streit.", "Los costos los cargan al final los consumidores. Eso genera discusión."),
      v("Der Ausbau der Netze dauert zu lange.", "La ampliación de las redes demora demasiado.", "🔌", "Der Ausbau der Netze dauert zu lange. Genehmigungen brauchen Jahre.", "La ampliación de las redes demora demasiado. Los permisos tardan años."),
      v("Speicher sind der Schlüssel für die Zukunft.", "Los sistemas de almacenamiento son clave para el futuro.", "🔋", "Speicher sind der Schlüssel für die Zukunft. Ohne sie fehlt Strom im Winter.", "Los sistemas de almacenamiento son clave para el futuro. Sin ellos falta electricidad en invierno."),
    ], [
      cz("Die Energiewende ist ein ___ Projekt.", "La transición energética es un proyecto a largo plazo.", ["langfristiges", "blaues", "süßes", "leises"], "langfristiges", "A largo plazo."),
      cz("Erneuerbare Energien ___ an Bedeutung.", "Las energías renovables ganan importancia.", ["gewinnen", "essen", "baden", "tragen"], "gewinnen", "«an Bedeutung gewinnen»."),
      cz("Die ___ von Importen soll sinken.", "La dependencia de las importaciones debe bajar.", ["Abhängigkeit", "Gabel", "Wolke", "Brille"], "Abhängigkeit", "Depender de otros."),
      cz("Die Kosten ___ am Ende die Verbraucher.", "Los costos los cargan al final los consumidores.", ["tragen", "essen", "baden", "malen"], "tragen", "Asumir."),
      { kind: "build", es: "Los sistemas de almacenamiento son clave para el futuro", answer: "Speicher sind der Schlüssel für die Zukunft", extra: ["Der", "ist", "Vergangenheit"] },
      { kind: "write", es: "Decí que las energías renovables ganan importancia.", references: ["Erneuerbare Energien gewinnen an Bedeutung", "Erneuerbare Energien werden wichtiger"] },
      { kind: "dictation", de: "Der Ausbau der Netze dauert zu lange", es: "La ampliación de las redes demora demasiado" },
      { kind: "speak", de: "Die Energiewende ist ein langfristiges Projekt", es: "La transición energética es un proyecto a largo plazo" },
    ], "En un programa de radio", "Una ingeniera y un periodista", [
      ["f", "Dr. Lenz", "Die Energiewende ist ein langfristiges Projekt. Erneuerbare Energien gewinnen an Bedeutung.", "La transición energética es un proyecto a largo plazo. Las energías renovables ganan importancia."],
      ["m", "Herr Said", "Die Abhängigkeit von Importen soll sinken. Wer trägt die Kosten?", "La dependencia de las importaciones debe bajar. ¿Quién carga los costos?"],
      ["f", "Dr. Lenz", "Am Ende die Verbraucher. Und der Ausbau der Netze dauert zu lange.", "Al final los consumidores. Y la ampliación de las redes demora demasiado."],
      ["m", "Herr Said", "Speicher sind also der Schlüssel.", "Entonces los sistemas de almacenamiento son la clave."],
    ], [
      ch("¿Qué ganan las renovables?", ["Importancia", "Precio", "Ruido", "Residuos"], "«an Bedeutung»"),
      ch("¿Quién carga los costos?", ["Los consumidores", "El Estado solo", "Las empresas solas", "Nadie"], "«die Verbraucher»"),
      tf("La ampliación de las redes es rápida.", false, "«dauert zu lange»"),
    ], ["«An Bedeutung gewinnen» expresa que algo se vuelve más importante."], []),
  ], "Sos un/a ingeniero/a alemán/a especializado/a en energía. Tratás de usted. Debatís con el usuario sobre la transición energética: plazos, costos y dependencias.", "Guten Tag! Wie sehen Sie die Zukunft der Energieversorgung?", "¡Buen día! ¿Cómo ve usted el futuro del suministro de energía?"),

  unit("tourismus-b2", "Turismo y sus efectos", "🧳", "B2", "Ponderar ventajas y costos del turismo masivo.", [
    lesson("b2-to-folgen", "Beneficios y costos", "Argumentar sobre turismo masivo y sostenible.", "🏖️", [
      v("Der Tourismus bringt Einnahmen, aber auch Probleme.", "El turismo trae ingresos, pero también problemas.", "💰", "Der Tourismus bringt Einnahmen, aber auch Probleme. Beides ist real.", "El turismo trae ingresos, pero también problemas. Ambas cosas son reales."),
      v("Viele Orte leiden unter Überfüllung.", "Muchos lugares sufren por la sobrecarga de gente.", "👥", "Viele Orte leiden unter Überfüllung. Im Sommer ist es kaum auszuhalten.", "Muchos lugares sufren por la sobrecarga de gente. En verano casi no se aguanta."),
      v("Nachhaltiges Reisen wird immer wichtiger.", "Viajar de forma sostenible es cada vez más importante.", "🌱", "Nachhaltiges Reisen wird immer wichtiger. Viele fahren mit dem Zug.", "Viajar de forma sostenible es cada vez más importante. Muchos viajan en tren."),
      v("Die Einheimischen fühlen sich oft verdrängt.", "Los habitantes locales se sienten a menudo desplazados.", "🏠", "Die Einheimischen fühlen sich oft verdrängt. Die Mieten steigen.", "Los habitantes locales se sienten a menudo desplazados. Los alquileres suben."),
      v("Eine Besucherobergrenze könnte Abhilfe schaffen.", "Un límite de visitantes podría aliviar la situación.", "🚧", "Eine Besucherobergrenze könnte Abhilfe schaffen. Manche Orte testen das bereits.", "Un límite de visitantes podría aliviar la situación. Algunos lugares ya lo prueban."),
      v("Es kommt auf einen fairen Ausgleich an.", "Importa lograr un equilibrio justo.", "⚖️", "Es kommt auf einen fairen Ausgleich an. Alle sollen profitieren.", "Importa lograr un equilibrio justo. Todos deberían beneficiarse."),
    ], [
      cz("Der Tourismus bringt ___, aber auch Probleme.", "El turismo trae ingresos, pero también problemas.", ["Einnahmen", "Wolken", "Löffel", "Hunde"], "Einnahmen", "Dinero que entra."),
      cz("Viele Orte leiden unter ___.", "Muchos lugares sufren por la sobrecarga de gente.", ["Überfüllung", "Gabel", "Tasche", "Brille"], "Überfüllung", "Demasiada gente."),
      cz("Nachhaltiges ___ wird immer wichtiger.", "Viajar de forma sostenible es cada vez más importante.", ["Reisen", "Essen", "Baden", "Malen"], "Reisen", "Viajar."),
      cz("Die Einheimischen fühlen sich oft ___.", "Los habitantes locales se sienten a menudo desplazados.", ["verdrängt", "verbrannt", "verkauft", "vergessen"], "verdrängt", "Echados de su lugar."),
      { kind: "build", es: "Importa lograr un equilibrio justo", answer: "Es kommt auf einen fairen Ausgleich an", extra: ["Das", "kommen", "kleinen"] },
      { kind: "write", es: "Decí que muchos lugares sufren por la sobrecarga de gente.", references: ["Viele Orte leiden unter Überfüllung", "Viele Orte leiden unter der Überfüllung"] },
      { kind: "dictation", de: "Eine Besucherobergrenze könnte Abhilfe schaffen", es: "Un límite de visitantes podría aliviar la situación" },
      { kind: "speak", de: "Nachhaltiges Reisen wird immer wichtiger", es: "Viajar de forma sostenible es cada vez más importante" },
    ], "En una mesa redonda", "Una guía y un intendente", [
      ["f", "Frau Beck", "Der Tourismus bringt Einnahmen, aber auch Probleme. Viele Orte leiden unter Überfüllung.", "El turismo trae ingresos, pero también problemas. Muchos lugares sufren por la sobrecarga de gente."],
      ["m", "Herr Neumann", "Die Einheimischen fühlen sich oft verdrängt. Eine Besucherobergrenze könnte Abhilfe schaffen.", "Los habitantes locales se sienten a menudo desplazados. Un límite de visitantes podría aliviar la situación."],
      ["f", "Frau Beck", "Nachhaltiges Reisen wird immer wichtiger.", "Viajar de forma sostenible es cada vez más importante."],
      ["m", "Herr Neumann", "Es kommt auf einen fairen Ausgleich an.", "Importa lograr un equilibrio justo."],
    ], [
      ch("¿Qué trae el turismo?", ["Ingresos y problemas", "Solo ingresos", "Solo problemas", "Nada"], "«Einnahmen … Probleme»"),
      ch("¿Qué podría ayudar?", ["Un límite de visitantes", "Más hoteles", "Más ruido", "Menos trenes"], "«Besucherobergrenze»"),
      tf("Los locales se sienten desplazados.", true, "«verdrängt»"),
    ], ["«Es kommt auf … an» sirve para señalar lo que realmente importa."], []),
  ], "Sos un/a guía turístico/a alemán/a. Tratás de usted. Debatís con el usuario sobre turismo masivo, sostenibilidad y efectos para los habitantes.", "Guten Tag! Wie bewerten Sie den Massentourismus?", "¡Buen día! ¿Cómo evalúa usted el turismo masivo?"),

  unit("arbeitsmarkt-b2", "El mercado laboral", "💼", "B2", "Analizar cambios laborales y educación continua.", [
    lesson("b2-am-wandel", "Un mundo laboral cambiante", "Hablar de nuevos perfiles, formación y digitalización.", "🔄", [
      v("Der Arbeitsmarkt verändert sich rasant.", "El mercado laboral cambia a toda velocidad.", "⚡", "Der Arbeitsmarkt verändert sich rasant. Viele Berufe verschwinden.", "El mercado laboral cambia a toda velocidad. Muchos oficios desaparecen."),
      v("Fachkräfte werden händeringend gesucht.", "Se buscan con urgencia profesionales calificados.", "🔍", "Fachkräfte werden händeringend gesucht. Besonders in der Pflege.", "Se buscan con urgencia profesionales calificados. Sobre todo en cuidados."),
      v("Lebenslanges Lernen wird zur Notwendigkeit.", "Aprender toda la vida se vuelve una necesidad.", "📚", "Lebenslanges Lernen wird zur Notwendigkeit. Wissen veraltet schnell.", "Aprender toda la vida se vuelve una necesidad. El conocimiento envejece rápido."),
      v("Die Digitalisierung schafft neue Berufe.", "La digitalización crea nuevos oficios.", "💻", "Die Digitalisierung schafft neue Berufe. Aber sie ersetzt auch Aufgaben.", "La digitalización crea nuevos oficios. Pero también reemplaza tareas."),
      v("Quereinsteiger bringen frische Perspektiven mit.", "Quienes cambian de rubro aportan perspectivas frescas.", "🔀", "Quereinsteiger bringen frische Perspektiven mit. Firmen schätzen das.", "Quienes cambian de rubro aportan perspectivas frescas. Las empresas lo valoran."),
      v("Eine gute Weiterbildung zahlt sich langfristig aus.", "Una buena capacitación rinde a largo plazo.", "🎓", "Eine gute Weiterbildung zahlt sich langfristig aus. Das zeigt die Erfahrung.", "Una buena capacitación rinde a largo plazo. Lo muestra la experiencia."),
    ], [
      cz("Der Arbeitsmarkt verändert sich ___.", "El mercado laboral cambia a toda velocidad.", ["rasant", "blau", "süß", "leise"], "rasant", "Muy rápido."),
      cz("Fachkräfte werden ___ gesucht.", "Se buscan con urgencia profesionales calificados.", ["händeringend", "gestern", "leise", "blau"], "händeringend", "Con urgencia."),
      cz("Lebenslanges Lernen wird zur ___.", "Aprender toda la vida se vuelve una necesidad.", ["Notwendigkeit", "Wolke", "Gabel", "Tasche"], "Notwendigkeit", "Algo imprescindible."),
      cz("Die Digitalisierung ___ neue Berufe.", "La digitalización crea nuevos oficios.", ["schafft", "isst", "liest", "kocht"], "schafft", "Crear."),
      { kind: "build", es: "Una buena capacitación rinde a largo plazo", answer: "Eine gute Weiterbildung zahlt sich langfristig aus", extra: ["Ein", "zahlen", "kurzfristig"] },
      { kind: "write", es: "Decí que el mercado laboral cambia a toda velocidad.", references: ["Der Arbeitsmarkt verändert sich rasant", "Der Arbeitsmarkt verändert sich schnell"] },
      { kind: "dictation", de: "Lebenslanges Lernen wird zur Notwendigkeit", es: "Aprender toda la vida se vuelve una necesidad" },
      { kind: "speak", de: "Die Digitalisierung schafft neue Berufe", es: "La digitalización crea nuevos oficios" },
    ], "En un seminario", "Un experto y una periodista", [
      ["m", "Herr Roth", "Der Arbeitsmarkt verändert sich rasant. Fachkräfte werden händeringend gesucht.", "El mercado laboral cambia a toda velocidad. Se buscan con urgencia profesionales calificados."],
      ["f", "Frau Dietz", "Lebenslanges Lernen wird zur Notwendigkeit. Die Digitalisierung schafft neue Berufe.", "Aprender toda la vida se vuelve una necesidad. La digitalización crea nuevos oficios."],
      ["m", "Herr Roth", "Quereinsteiger bringen frische Perspektiven mit.", "Quienes cambian de rubro aportan perspectivas frescas."],
      ["f", "Frau Dietz", "Eine gute Weiterbildung zahlt sich langfristig aus.", "Una buena capacitación rinde a largo plazo."],
    ], [
      ch("¿Cómo cambia el mercado laboral?", ["A toda velocidad", "Muy lento", "No cambia", "Retrocede"], "«rasant»"),
      ch("¿Qué se vuelve necesidad?", ["Aprender toda la vida", "Dormir más", "Trabajar menos", "Viajar"], "«Lebenslanges Lernen»"),
      tf("Los profesionales calificados sobran.", false, "«händeringend gesucht»"),
    ], ["«Quereinsteiger» describe a quien cambia de rubro profesional."], []),
  ], "Sos un/a experto/a alemán/a en mercado laboral. Tratás de usted. Debatís con el usuario sobre nuevos perfiles, capacitación continua y digitalización.", "Guten Tag! Wie sehen Sie die Zukunft der Arbeit?", "¡Buen día! ¿Cómo ve usted el futuro del trabajo?"),
];

const R: Record<string, Lesson> = {
  "wohnungsmarkt-b2": reading("Wohnen wird teurer", "Leer sobre la crisis de vivienda.", [], [], "Ein Streitgespräch",
    ["Die Mieten sind in den letzten Jahren stark gestiegen. Dr. Lenz erklärt, dass bezahlbarer Wohnraum knapp wird, besonders in Großstädten. Viele Menschen ziehen in die Städte, weil es dort Arbeit gibt.", "Herr Roth sagt, die Politik muss gegensteuern. Neubauten allein lösen das Problem nicht, denn sie sind oft zu teuer. Er schlägt eine Mietobergrenze vor, die Mieter entlasten würde. Vermieter sehen das kritisch."],
    ["Los alquileres subieron mucho en los últimos años. La doctora Lenz explica que la vivienda accesible escasea, sobre todo en las grandes ciudades. Mucha gente se muda a las ciudades porque allí hay trabajo.", "El señor Roth dice que la política tiene que contrarrestarlo. Las nuevas construcciones por sí solas no resuelven el problema, porque suelen ser demasiado caras. Propone un tope al alquiler, que aliviaría a los inquilinos. Los propietarios lo ven con recelo."],
    [{ type: "choice", q: "¿Qué pasó con los alquileres?", options: ["Subieron mucho", "Bajaron", "Se congelaron", "Desaparecieron"], answer: "Subieron mucho", why: "«stark gestiegen»" },
     { type: "choice", q: "¿Por qué la gente se muda a las ciudades?", options: ["Hay trabajo", "Hay playas", "Hay menos ruido", "Hay más sol"], answer: "Hay trabajo", why: "«dort Arbeit»" },
     { type: "choice", q: "¿Qué propone Herr Roth?", options: ["Un tope al alquiler", "Más impuestos", "Menos ciudades", "Más autos"], answer: "Un tope al alquiler", why: "«Mietobergrenze»" },
     { type: "tf", q: "Las nuevas construcciones resuelven todo.", answer: false, why: "«allein lösen das Problem nicht»" },
     { type: "tf", q: "Los propietarios están a favor del tope.", answer: false, why: "«sehen das kritisch»" },
     { type: "tf", q: "La vivienda accesible escasea.", answer: true, why: "«dass bezahlbarer Wohnraum knapp wird»" }]),
  "energie-b2": reading("Strom für morgen", "Leer sobre la transición energética.", [], [], "Eine Radiodebatte",
    ["Die Energiewende ist ein langfristiges Projekt, sagt Dr. Lenz. Erneuerbare Energien gewinnen an Bedeutung und werden immer billiger. Die Abhängigkeit von Importen soll sinken, denn das erhöht die Sicherheit.", "Herr Said fragt nach den Kosten. Am Ende tragen sie die Verbraucher. Außerdem dauert der Ausbau der Netze zu lange, weil Genehmigungen Jahre brauchen. Beide sind sich einig: Speicher sind der Schlüssel für die Zukunft."],
    ["La transición energética es un proyecto a largo plazo, dice la doctora Lenz. Las energías renovables ganan importancia y son cada vez más baratas. La dependencia de las importaciones debe bajar, porque eso aumenta la seguridad.", "El señor Said pregunta por los costos. Al final los cargan los consumidores. Además la ampliación de las redes demora demasiado, porque los permisos tardan años. Ambos coinciden: los sistemas de almacenamiento son clave para el futuro."],
    [{ type: "choice", q: "¿Qué tipo de proyecto es la transición?", options: ["A largo plazo", "De un día", "De una semana", "Secreto"], answer: "A largo plazo", why: "«langfristiges Projekt»" },
     { type: "choice", q: "¿Quién carga los costos?", options: ["Los consumidores", "Nadie", "El Estado solo", "Las empresas solas"], answer: "Los consumidores", why: "«die Verbraucher»" },
     { type: "choice", q: "¿Qué es clave según ambos?", options: ["El almacenamiento", "El carbón", "Las importaciones", "El petróleo"], answer: "El almacenamiento", why: "«Speicher»" },
     { type: "tf", q: "Las renovables son cada vez más caras.", answer: false, why: "«immer billiger»" },
     { type: "tf", q: "Los permisos son rápidos.", answer: false, why: "«weil Genehmigungen Jahre brauchen»" },
     { type: "tf", q: "Menos importaciones dan más seguridad.", answer: true, why: "«erhöht die Sicherheit»" }]),
  "tourismus-b2": reading("Zu viele Touristen?", "Leer sobre turismo masivo.", [], [], "Eine Podiumsdiskussion",
    ["Der Tourismus bringt Einnahmen, aber auch Probleme, sagt Frau Beck. Viele Orte leiden unter Überfüllung. Im Sommer ist es kaum auszuhalten. Die Einheimischen fühlen sich oft verdrängt, denn die Mieten steigen.", "Herr Neumann meint, eine Besucherobergrenze könnte Abhilfe schaffen. Einige Orte testen das schon. Beide sagen, nachhaltiges Reisen wird immer wichtiger. Es kommt auf einen fairen Ausgleich an, damit alle profitieren."],
    ["El turismo trae ingresos, pero también problemas, dice la señora Beck. Muchos lugares sufren por la sobrecarga de gente. En verano casi no se aguanta. Los habitantes locales se sienten a menudo desplazados, porque los alquileres suben.", "El señor Neumann opina que un límite de visitantes podría aliviar la situación. Algunos lugares ya lo prueban. Ambos dicen que viajar de forma sostenible es cada vez más importante. Importa lograr un equilibrio justo, para que todos se beneficien."],
    [{ type: "choice", q: "¿Qué sufren muchos lugares?", options: ["Sobrecarga de gente", "Falta de turistas", "Falta de agua", "Mucho frío"], answer: "Sobrecarga de gente", why: "«Überfüllung»" },
     { type: "choice", q: "¿Por qué se sienten desplazados los locales?", options: ["Suben los alquileres", "Bajan los sueldos", "Hay más escuelas", "Hay menos trenes"], answer: "Suben los alquileres", why: "«Mieten steigen»" },
     { type: "choice", q: "¿Qué podría aliviar la situación?", options: ["Un límite de visitantes", "Más publicidad", "Más hoteles", "Menos trenes"], answer: "Un límite de visitantes", why: "«Besucherobergrenze»" },
     { type: "tf", q: "Algunos lugares ya prueban el límite.", answer: true, why: "«testen das schon»" },
     { type: "tf", q: "El turismo solo trae problemas.", answer: false, why: "«Einnahmen»" },
     { type: "tf", q: "Piden un equilibrio justo.", answer: true, why: "«fairen Ausgleich»" }]),
  "arbeitsmarkt-b2": reading("Die Zukunft der Arbeit", "Leer sobre cambios laborales.", [], [], "Ein Seminar",
    ["Der Arbeitsmarkt verändert sich rasant. Herr Roth sagt, viele Berufe verschwinden, während Fachkräfte händeringend gesucht werden, besonders in der Pflege. Die Digitalisierung schafft neue Berufe, ersetzt aber auch Aufgaben.", "Frau Dietz betont, lebenslanges Lernen wird zur Notwendigkeit, denn Wissen veraltet schnell. Quereinsteiger bringen frische Perspektiven mit. Eine gute Weiterbildung zahlt sich langfristig aus, sagt sie zum Schluss."],
    ["El mercado laboral cambia a toda velocidad. El señor Roth dice que muchos oficios desaparecen, mientras se buscan con urgencia profesionales calificados, sobre todo en cuidados. La digitalización crea nuevos oficios, pero también reemplaza tareas.", "La señora Dietz subraya que aprender toda la vida se vuelve una necesidad, porque el conocimiento envejece rápido. Quienes cambian de rubro aportan perspectivas frescas. Una buena capacitación rinde a largo plazo, dice al final."],
    [{ type: "choice", q: "¿Cómo cambia el mercado laboral?", options: ["A toda velocidad", "Muy lento", "No cambia", "Retrocede"], answer: "A toda velocidad", why: "«rasant»" },
     { type: "choice", q: "¿Dónde faltan sobre todo profesionales?", options: ["En cuidados", "En deportes", "En arte", "En turismo"], answer: "En cuidados", why: "«in der Pflege»" },
     { type: "choice", q: "¿Qué aportan quienes cambian de rubro?", options: ["Perspectivas frescas", "Problemas", "Retrasos", "Nada"], answer: "Perspectivas frescas", why: "«frische Perspektiven»" },
     { type: "tf", q: "La digitalización solo elimina tareas.", answer: false, why: "«schafft neue Berufe»" },
     { type: "tf", q: "El conocimiento envejece rápido.", answer: true, why: "«veraltet schnell»" },
     { type: "tf", q: "La capacitación no sirve a largo plazo.", answer: false, why: "«zahlt sich langfristig aus»" }]),
};

const P: Record<string, Lesson> = {
  "wohnungsmarkt-b2": practice("alquileres", "Repasar la crisis de vivienda con situaciones nuevas.", [
    pcz("Die Mieten sind stark ___.", "Los alquileres subieron mucho.", ["gestiegen", "gesunken", "gegessen", "gesungen"], "gestiegen", "Subir."),
    pcz("Bezahlbarer ___ wird knapp.", "La vivienda accesible escasea.", ["Wohnraum", "Himmel", "Strand", "Apfel"], "Wohnraum", "Lugar para vivir."),
    pcz("Die Politik muss ___.", "La política tiene que contrarrestarlo.", ["gegensteuern", "einschlafen", "einkaufen", "ausmalen"], "gegensteuern", "Corregir."),
    qz("¿Qué significa «Mietobergrenze»?", ["tope de alquiler", "alquiler barato", "contrato", "garantía"], "tope de alquiler", "Máximo permitido."),
    { kind: "build", es: "Las nuevas construcciones por sí solas no resuelven el problema", answer: "Neubauten allein lösen das Problem nicht", extra: ["Der", "löst", "kein"] },
    { kind: "write", es: "Decí que mucha gente se muda a las ciudades.", references: ["Viele Menschen ziehen in die Städte", "Viele ziehen in die Städte"] },
    { kind: "dictation", de: "Eine Mietobergrenze würde Mieter entlasten", es: "Un tope al alquiler aliviaría a los inquilinos" },
    { kind: "speak", de: "Bezahlbarer Wohnraum wird knapp", es: "La vivienda accesible escasea" },
  ], "En un foro", "Una inquilina y un propietario", [
    ["f", "Frau Aydin", "Die Mieten sind stark gestiegen. Bezahlbarer Wohnraum wird knapp.", "Los alquileres subieron mucho. La vivienda accesible escasea."],
    ["m", "Herr Neumann", "Neubauten allein lösen das Problem nicht. Das sehe ich auch so.", "Las nuevas construcciones por sí solas no resuelven el problema. Yo también lo veo así."],
    ["f", "Frau Aydin", "Die Politik muss gegensteuern.", "La política tiene que contrarrestarlo."],
    ["m", "Herr Neumann", "Aber eine Mietobergrenze sehe ich kritisch.", "Pero un tope al alquiler lo veo con recelo."],
  ], [
    ch("¿Qué escasea?", ["La vivienda accesible", "El agua", "El trabajo", "El tiempo"], "«Wohnraum wird knapp»"),
    ch("¿Qué ve con recelo Herr Neumann?", ["El tope al alquiler", "Construir", "Alquilar", "Mudarse"], "«Mietobergrenze … kritisch»"),
    tf("Frau Aydin cree que nadie debe actuar.", false, "«Die Politik muss gegensteuern»"),
  ]),
  "energie-b2": practice("energía", "Repasar la transición energética con situaciones nuevas.", [
    pcz("Die Energiewende ist ein ___ Projekt.", "La transición energética es un proyecto a largo plazo.", ["langfristiges", "blaues", "süßes", "leises"], "langfristiges", "A largo plazo."),
    pcz("Erneuerbare Energien ___ an Bedeutung.", "Las energías renovables ganan importancia.", ["gewinnen", "essen", "baden", "tragen"], "gewinnen", "Crecer en importancia."),
    pcz("Die Kosten ___ am Ende die Verbraucher.", "Los costos los cargan al final los consumidores.", ["tragen", "essen", "baden", "malen"], "tragen", "Asumir."),
    qz("¿Qué significa «Speicher»?", ["almacenamiento", "medidor", "cable", "factura"], "almacenamiento", "Guardar energía."),
    { kind: "build", es: "La ampliación de las redes demora demasiado", answer: "Der Ausbau der Netze dauert zu lange", extra: ["Die", "dauern", "kurz"] },
    { kind: "write", es: "Decí que la dependencia de las importaciones debe bajar.", references: ["Die Abhängigkeit von Importen soll sinken", "Die Abhängigkeit von Importen muss sinken"] },
    { kind: "dictation", de: "Speicher sind der Schlüssel für die Zukunft", es: "Los sistemas de almacenamiento son clave para el futuro" },
    { kind: "speak", de: "Erneuerbare Energien gewinnen an Bedeutung", es: "Las energías renovables ganan importancia" },
  ], "En una conferencia", "Dos ingenieros conversan", [
    ["m", "Herr Said", "Die Energiewende ist ein langfristiges Projekt. Der Ausbau der Netze dauert zu lange.", "La transición energética es un proyecto a largo plazo. La ampliación de las redes demora demasiado."],
    ["f", "Dr. Lenz", "Ja. Aber erneuerbare Energien gewinnen an Bedeutung.", "Sí. Pero las energías renovables ganan importancia."],
    ["m", "Herr Said", "Und wer trägt die Kosten?", "¿Y quién carga los costos?"],
    ["f", "Dr. Lenz", "Am Ende die Verbraucher.", "Al final los consumidores."],
  ], [
    ch("¿Qué demora demasiado?", ["La ampliación de las redes", "El almuerzo", "El viaje", "El pago"], "«Ausbau der Netze»"),
    ch("¿Quién carga los costos?", ["Los consumidores", "Nadie", "Los jueces", "Los turistas"], "«die Verbraucher»"),
    tf("Dr. Lenz niega que las renovables crezcan.", false, "«gewinnen an Bedeutung»"),
  ]),
  "tourismus-b2": practice("turismo", "Repasar el turismo con situaciones nuevas.", [
    pcz("Der Tourismus bringt ___, aber auch Probleme.", "El turismo trae ingresos, pero también problemas.", ["Einnahmen", "Wolken", "Löffel", "Hunde"], "Einnahmen", "Dinero que entra."),
    pcz("Viele Orte leiden unter ___.", "Muchos lugares sufren por la sobrecarga de gente.", ["Überfüllung", "Gabel", "Tasche", "Brille"], "Überfüllung", "Demasiada gente."),
    pcz("Die Einheimischen fühlen sich oft ___.", "Los habitantes locales se sienten a menudo desplazados.", ["verdrängt", "verbrannt", "verkauft", "vergessen"], "verdrängt", "Desplazados."),
    qz("¿Qué significa «Besucherobergrenze»?", ["límite de visitantes", "entrada gratis", "tarifa", "mapa"], "límite de visitantes", "Máximo de gente."),
    { kind: "build", es: "Viajar de forma sostenible es cada vez más importante", answer: "Nachhaltiges Reisen wird immer wichtiger", extra: ["Nachhaltige", "werden", "weniger"] },
    { kind: "write", es: "Decí que importa lograr un equilibrio justo.", references: ["Es kommt auf einen fairen Ausgleich an", "Es kommt auf einen gerechten Ausgleich an"] },
    { kind: "dictation", de: "Eine Besucherobergrenze könnte Abhilfe schaffen", es: "Un límite de visitantes podría aliviar la situación" },
    { kind: "speak", de: "Viele Orte leiden unter Überfüllung", es: "Muchos lugares sufren por la sobrecarga de gente" },
  ], "En una oficina de turismo", "Una funcionaria y un hotelero", [
    ["f", "Frau Beck", "Viele Orte leiden unter Überfüllung. Die Einheimischen fühlen sich verdrängt.", "Muchos lugares sufren por la sobrecarga de gente. Los habitantes locales se sienten desplazados."],
    ["m", "Herr Neumann", "Der Tourismus bringt aber Einnahmen.", "Pero el turismo trae ingresos."],
    ["f", "Frau Beck", "Eine Besucherobergrenze könnte Abhilfe schaffen.", "Un límite de visitantes podría aliviar la situación."],
    ["m", "Herr Neumann", "Es kommt auf einen fairen Ausgleich an.", "Importa lograr un equilibrio justo."],
  ], [
    ch("¿Qué sufren muchos lugares?", ["Sobrecarga de gente", "Falta de turistas", "Falta de agua", "Mucho frío"], "«Überfüllung»"),
    ch("¿Qué podría aliviar la situación?", ["Un límite de visitantes", "Más publicidad", "Más hoteles", "Menos trenes"], "«Besucherobergrenze»"),
    tf("Herr Neumann ignora los ingresos del turismo.", false, "«Einnahmen»"),
  ]),
  "arbeitsmarkt-b2": practice("mercado laboral", "Repasar el mercado laboral con situaciones nuevas.", [
    pcz("Der Arbeitsmarkt verändert sich ___.", "El mercado laboral cambia a toda velocidad.", ["rasant", "blau", "süß", "leise"], "rasant", "Muy rápido."),
    pcz("Lebenslanges Lernen wird zur ___.", "Aprender toda la vida se vuelve una necesidad.", ["Notwendigkeit", "Wolke", "Gabel", "Tasche"], "Notwendigkeit", "Imprescindible."),
    pcz("Die Digitalisierung ___ neue Berufe.", "La digitalización crea nuevos oficios.", ["schafft", "isst", "liest", "kocht"], "schafft", "Crear."),
    qz("¿Qué significa «Quereinsteiger»?", ["quien cambia de rubro", "pasante", "jubilado", "desempleado"], "quien cambia de rubro", "Entra desde otro campo."),
    { kind: "build", es: "Se buscan con urgencia profesionales calificados", answer: "Fachkräfte werden händeringend gesucht", extra: ["Fachkraft", "wird", "gefunden"] },
    { kind: "write", es: "Decí que una buena capacitación rinde a largo plazo.", references: ["Eine gute Weiterbildung zahlt sich langfristig aus", "Eine gute Weiterbildung lohnt sich langfristig"] },
    { kind: "dictation", de: "Der Arbeitsmarkt verändert sich rasant", es: "El mercado laboral cambia a toda velocidad" },
    { kind: "speak", de: "Quereinsteiger bringen frische Perspektiven mit", es: "Quienes cambian de rubro aportan perspectivas frescas" },
  ], "En una feria de empleo", "Una reclutadora y un candidato", [
    ["f", "Frau Dietz", "Der Arbeitsmarkt verändert sich rasant. Fachkräfte werden händeringend gesucht.", "El mercado laboral cambia a toda velocidad. Se buscan con urgencia profesionales calificados."],
    ["m", "Herr Said", "Ich bin Quereinsteiger. Ich habe eine Weiterbildung gemacht.", "Soy de otro rubro. Hice una capacitación."],
    ["f", "Frau Dietz", "Quereinsteiger bringen frische Perspektiven mit.", "Quienes cambian de rubro aportan perspectivas frescas."],
    ["m", "Herr Said", "Lebenslanges Lernen ist für mich eine Notwendigkeit.", "Aprender toda la vida es para mí una necesidad."],
  ], [
    ch("¿Qué se busca con urgencia?", ["Profesionales calificados", "Turistas", "Vendedores de autos", "Médicos jubilados"], "«Fachkräfte … gesucht»"),
    ch("¿Qué es Herr Said?", ["Alguien que cambia de rubro", "Un estudiante", "Un jubilado", "Un turista"], "«Quereinsteiger»"),
    tf("Frau Dietz desvaloriza a los que cambian de rubro.", false, "«frische Perspektiven»"),
  ]),
};

const L: Record<string, Lesson> = {
  "wohnungsmarkt-b2": listening("un debate largo sobre alquileres", "Seguir un debate largo sobre vivienda.", "En un estudio de radio", "Una experta y un periodista", [
    ["m", "Herr Roth", "Dr. Lenz, was ist auf dem Wohnungsmarkt los?", "Doctora Lenz, ¿qué pasa en el mercado de vivienda?"],
    ["f", "Dr. Lenz", "Die Mieten sind in den letzten Jahren stark gestiegen.", "Los alquileres subieron mucho en los últimos años."],
    ["m", "Herr Roth", "Woran liegt das?", "¿A qué se debe?"],
    ["f", "Dr. Lenz", "Viele Menschen ziehen in die Städte, aber es wird zu wenig gebaut.", "Mucha gente se muda a las ciudades, pero se construye muy poco."],
    ["m", "Herr Roth", "Also mehr bauen?", "¿Entonces construir más?"],
    ["f", "Dr. Lenz", "Neubauten allein lösen das Problem nicht. Sie sind oft zu teuer.", "Las nuevas construcciones por sí solas no resuelven el problema. Suelen ser demasiado caras."],
    ["m", "Herr Roth", "Was könnte helfen?", "¿Qué podría ayudar?"],
    ["f", "Dr. Lenz", "Die Politik muss gegensteuern, zum Beispiel mit einer Mietobergrenze.", "La política tiene que contrarrestarlo, por ejemplo con un tope al alquiler."],
    ["m", "Herr Roth", "Das würde Mieter entlasten.", "Eso aliviaría a los inquilinos."],
    ["f", "Dr. Lenz", "Ja, aber Vermieter sehen das kritisch.", "Sí, pero los propietarios lo ven con recelo."],
    ["m", "Herr Roth", "Wird bezahlbarer Wohnraum also noch knapper?", "¿La vivienda accesible escaseará entonces todavía más?"],
    ["f", "Dr. Lenz", "Ohne Gegenmaßnahmen ja.", "Sin medidas contrarias, sí."],
  ], [
    ch("¿Qué pasó con los alquileres?", ["Subieron mucho", "Bajaron", "Se congelaron", "Desaparecieron"], "«stark gestiegen»"),
    ch("¿Por qué no basta construir?", ["Es muy caro", "Es ilegal", "No hay terrenos", "Nadie quiere"], "«zu teuer»"),
    ch("¿Qué medida menciona la experta?", ["Un tope al alquiler", "Más impuestos", "Menos ciudades", "Más autos"], "«Mietobergrenze»"),
    ch("¿Qué opinan los propietarios?", ["Lo ven con recelo", "Les encanta", "No opinan", "Lo ignoran"], "«kritisch»"),
    tf("Sin medidas, escasea más la vivienda accesible.", true, "«Ohne Gegenmaßnahmen ja»"),
    tf("Dr. Lenz cree que alcanza con construir.", false, "«allein lösen … nicht»"),
  ]),
  "energie-b2": listening("una entrevista larga sobre energía", "Seguir una entrevista larga sobre transición energética.", "En un estudio de radio", "Una ingeniera y un periodista", [
    ["m", "Herr Said", "Dr. Lenz, wie weit ist die Energiewende?", "Doctora Lenz, ¿cuánto avanzó la transición energética?"],
    ["f", "Dr. Lenz", "Sie ist ein langfristiges Projekt. Wir stehen am Anfang.", "Es un proyecto a largo plazo. Estamos al principio."],
    ["m", "Herr Said", "Gewinnen erneuerbare Energien an Bedeutung?", "¿Ganan importancia las energías renovables?"],
    ["f", "Dr. Lenz", "Ja, und sie werden immer billiger.", "Sí, y son cada vez más baratas."],
    ["m", "Herr Said", "Was ist das Ziel?", "¿Cuál es el objetivo?"],
    ["f", "Dr. Lenz", "Die Abhängigkeit von Importen soll sinken.", "La dependencia de las importaciones debe bajar."],
    ["m", "Herr Said", "Und was kostet das?", "¿Y cuánto cuesta?"],
    ["f", "Dr. Lenz", "Die Kosten tragen am Ende die Verbraucher.", "Los costos los cargan al final los consumidores."],
    ["m", "Herr Said", "Was bremst den Fortschritt?", "¿Qué frena el progreso?"],
    ["f", "Dr. Lenz", "Der Ausbau der Netze dauert zu lange.", "La ampliación de las redes demora demasiado."],
    ["m", "Herr Said", "Und die Lösung?", "¿Y la solución?"],
    ["f", "Dr. Lenz", "Speicher sind der Schlüssel für die Zukunft.", "Los sistemas de almacenamiento son clave para el futuro."],
  ], [
    ch("¿Cómo describe la transición?", ["Un proyecto a largo plazo", "Un proyecto terminado", "Un proyecto fracasado", "Un proyecto secreto"], "«langfristiges Projekt»"),
    ch("¿Qué objetivo menciona?", ["Bajar la dependencia de importaciones", "Subir impuestos", "Cerrar fábricas", "Cortar la luz"], "«Abhängigkeit von Importen»"),
    ch("¿Qué frena el progreso?", ["La ampliación lenta de las redes", "El clima", "La gente", "El dinero"], "«Ausbau der Netze»"),
    ch("¿Cuál es la clave del futuro?", ["El almacenamiento", "El carbón", "El gas", "Los autos"], "«Speicher»"),
    tf("Los consumidores cargan los costos.", true, "«die Verbraucher»"),
    tf("Las renovables son cada vez más caras.", false, "«immer billiger»"),
  ]),
  "tourismus-b2": listening("una mesa redonda larga sobre turismo", "Seguir una mesa redonda larga sobre turismo masivo.", "En una mesa redonda", "Una guía y un intendente", [
    ["f", "Frau Beck", "Der Tourismus bringt Einnahmen, aber auch Probleme.", "El turismo trae ingresos, pero también problemas."],
    ["m", "Herr Neumann", "Welche Probleme sehen Sie vor allem?", "¿Qué problemas ve usted sobre todo?"],
    ["f", "Frau Beck", "Viele Orte leiden unter Überfüllung.", "Muchos lugares sufren por la sobrecarga de gente."],
    ["m", "Herr Neumann", "Und für die Bewohner?", "¿Y para los habitantes?"],
    ["f", "Frau Beck", "Die Einheimischen fühlen sich oft verdrängt, weil die Mieten steigen.", "Los habitantes locales se sienten a menudo desplazados, porque los alquileres suben."],
    ["m", "Herr Neumann", "Was schlagen Sie vor?", "¿Qué propone?"],
    ["f", "Frau Beck", "Eine Besucherobergrenze könnte Abhilfe schaffen.", "Un límite de visitantes podría aliviar la situación."],
    ["m", "Herr Neumann", "Funktioniert das schon irgendwo?", "¿Ya funciona en algún lado?"],
    ["f", "Frau Beck", "Einige Orte testen das bereits.", "Algunos lugares ya lo prueban."],
    ["m", "Herr Neumann", "Und was ist mit nachhaltigem Reisen?", "¿Y qué hay del viaje sostenible?"],
    ["f", "Frau Beck", "Es wird immer wichtiger. Viele fahren mit dem Zug.", "Es cada vez más importante. Muchos viajan en tren."],
    ["m", "Herr Neumann", "Am Ende kommt es auf einen fairen Ausgleich an.", "Al final importa lograr un equilibrio justo."],
  ], [
    ch("¿Qué sufren muchos lugares?", ["Sobrecarga de gente", "Falta de turistas", "Falta de agua", "Mucho frío"], "«Überfüllung»"),
    ch("¿Por qué se sienten desplazados los locales?", ["Suben los alquileres", "Bajan los sueldos", "Hay más escuelas", "Hay menos trenes"], "«Mieten steigen»"),
    ch("¿Qué propone Frau Beck?", ["Un límite de visitantes", "Más hoteles", "Más publicidad", "Menos trenes"], "«Besucherobergrenze»"),
    ch("¿Cómo viajan muchos?", ["En tren", "En helicóptero", "En barco", "A pie"], "«mit dem Zug»"),
    tf("Algunos lugares ya prueban el límite.", true, "«testen das bereits»"),
    tf("El turismo solo trae problemas.", false, "«Einnahmen»"),
  ]),
  "arbeitsmarkt-b2": listening("un seminario largo sobre trabajo", "Seguir un seminario largo sobre el futuro del trabajo.", "En un seminario", "Un experto y una periodista", [
    ["f", "Frau Dietz", "Herr Roth, wie verändert sich der Arbeitsmarkt?", "Señor Roth, ¿cómo cambia el mercado laboral?"],
    ["m", "Herr Roth", "Er verändert sich rasant. Viele Berufe verschwinden.", "Cambia a toda velocidad. Muchos oficios desaparecen."],
    ["f", "Frau Dietz", "Aber es gibt auch Chancen, oder?", "Pero también hay oportunidades, ¿no?"],
    ["m", "Herr Roth", "Ja. Fachkräfte werden händeringend gesucht, besonders in der Pflege.", "Sí. Se buscan con urgencia profesionales calificados, sobre todo en cuidados."],
    ["f", "Frau Dietz", "Welche Rolle spielt die Digitalisierung?", "¿Qué papel juega la digitalización?"],
    ["m", "Herr Roth", "Sie schafft neue Berufe, ersetzt aber auch Aufgaben.", "Crea nuevos oficios, pero también reemplaza tareas."],
    ["f", "Frau Dietz", "Was heißt das für die Menschen?", "¿Qué significa eso para la gente?"],
    ["m", "Herr Roth", "Lebenslanges Lernen wird zur Notwendigkeit.", "Aprender toda la vida se vuelve una necesidad."],
    ["f", "Frau Dietz", "Und wer wechselt die Branche?", "¿Y quién cambia de rubro?"],
    ["m", "Herr Roth", "Quereinsteiger bringen frische Perspektiven mit.", "Quienes cambian de rubro aportan perspectivas frescas."],
    ["f", "Frau Dietz", "Lohnt sich eine Weiterbildung?", "¿Vale la pena una capacitación?"],
    ["m", "Herr Roth", "Ja, sie zahlt sich langfristig aus.", "Sí, rinde a largo plazo."],
  ], [
    ch("¿Cómo cambia el mercado laboral?", ["A toda velocidad", "Muy lento", "No cambia", "Retrocede"], "«rasant»"),
    ch("¿Dónde faltan profesionales?", ["En cuidados", "En deportes", "En arte", "En turismo"], "«in der Pflege»"),
    ch("¿Qué hace la digitalización?", ["Crea oficios y reemplaza tareas", "Solo elimina", "Solo crea", "Nada"], "«schafft … ersetzt»"),
    ch("¿Qué aportan quienes cambian de rubro?", ["Perspectivas frescas", "Problemas", "Retrasos", "Nada"], "«frische Perspektiven»"),
    tf("Una buena capacitación rinde a largo plazo.", true, "«zahlt sich langfristig aus»"),
    tf("Ningún oficio desaparece.", false, "«Berufe verschwinden»"),
  ]),
};

const T: Record<string, Lesson> = {
  "wohnungsmarkt-b2": thema("palabras de vivienda", "🔑", "Sumar palabras de política de vivienda.", ["Estas palabras aparecen en debates sobre alquileres."], ["Vivienda."], [
    w("die Mietpreisbremse", "el freno a los precios de alquiler", "🛑", "Die Mietpreisbremse gilt nur in Großstädten.", "El freno a los precios de alquiler rige solo en grandes ciudades."),
    w("die Wohnraumknappheit", "la escasez de vivienda", "📉", "Die Wohnraumknappheit verschärft sich.", "La escasez de vivienda se agrava."),
    w("der Leerstand", "las viviendas vacías", "🏚️", "Der Leerstand ist auf dem Land höher.", "En el campo hay más viviendas vacías."),
  ], [
    cz("Die ___ gilt nur in Großstädten.", "El freno a los precios de alquiler rige solo en grandes ciudades.", ["Mietpreisbremse", "Wohnraumknappheit", "Leerstand", "Gabel"], "Mietpreisbremse", "Regulación."),
    cz("Der ___ ist auf dem Land höher.", "En el campo hay más viviendas vacías.", ["Leerstand", "Mietpreisbremse", "Wohnraumknappheit", "Suppe"], "Leerstand", "Sin ocupar."),
    { kind: "build", es: "La escasez de vivienda se agrava", answer: "Die Wohnraumknappheit verschärft sich", extra: ["Der", "verschärfen", "mildert"] },
    { kind: "write", es: "Decí que en el campo hay más viviendas vacías. (con «Leerstand»)", references: ["Der Leerstand ist auf dem Land höher", "Der Leerstand ist auf dem Land größer"] },
    { kind: "dictation", de: "Die Mietpreisbremse gilt nur in Großstädten", es: "El freno a los precios de alquiler rige solo en grandes ciudades" },
  ], "En un foro", "Dos analistas", [
    ["f", "Dr. Lenz", "Die Mietpreisbremse gilt nur in Großstädten. Die Wohnraumknappheit verschärft sich.", "El freno a los precios de alquiler rige solo en grandes ciudades. La escasez de vivienda se agrava."],
    ["m", "Herr Roth", "Der Leerstand ist auf dem Land höher.", "En el campo hay más viviendas vacías."],
    ["f", "Dr. Lenz", "Ein Widerspruch, den man lösen muss.", "Una contradicción que hay que resolver."],
  ], [
    ch("¿Dónde rige el freno?", ["En grandes ciudades", "En el campo", "En todo el país", "En ningún lado"], "«nur in Großstädten»"),
    ch("¿Dónde hay más viviendas vacías?", ["En el campo", "En el centro", "En el aeropuerto", "En el banco"], "«auf dem Land»"),
    tf("La escasez de vivienda se agrava.", true, "«verschärft sich»"),
  ]),
  "energie-b2": thema("palabras de energía", "🔆", "Sumar palabras de suministro energético.", ["Estas palabras aparecen en debates sobre energía."], ["Energía."], [
    w("die Stromversorgung", "el suministro eléctrico", "🔌", "Die Stromversorgung ist stabil.", "El suministro eléctrico es estable."),
    w("das Windrad", "el aerogenerador", "🌬️", "Das Windrad dreht sich bei jedem Wind.", "El aerogenerador gira con cualquier viento."),
    w("der Energiemix", "la matriz energética", "🔀", "Der Energiemix wird jedes Jahr grüner.", "La matriz energética es cada año más verde."),
  ], [
    cz("Die ___ ist stabil.", "El suministro eléctrico es estable.", ["Stromversorgung", "Windrad", "Energiemix", "Gabel"], "Stromversorgung", "Que haya luz."),
    cz("Der ___ wird jedes Jahr grüner.", "La matriz energética es cada año más verde.", ["Energiemix", "Stromversorgung", "Windrad", "Suppe"], "Energiemix", "Combinación de fuentes."),
    { kind: "build", es: "El aerogenerador gira con cualquier viento", answer: "Das Windrad dreht sich bei jedem Wind", extra: ["Der", "drehen", "Schnee"] },
    { kind: "write", es: "Decí que el suministro eléctrico es estable.", references: ["Die Stromversorgung ist stabil", "Die Stromversorgung ist sicher"] },
    { kind: "dictation", de: "Der Energiemix wird jedes Jahr grüner", es: "La matriz energética es cada año más verde" },
  ], "En una central", "Dos técnicos conversan", [
    ["m", "Herr Said", "Die Stromversorgung ist stabil. Das Windrad dreht sich bei jedem Wind.", "El suministro eléctrico es estable. El aerogenerador gira con cualquier viento."],
    ["f", "Dr. Lenz", "Der Energiemix wird jedes Jahr grüner.", "La matriz energética es cada año más verde."],
    ["m", "Herr Said", "Das ist erfreulich.", "Eso es alentador."],
  ], [
    ch("¿Cómo es el suministro eléctrico?", ["Estable", "Inestable", "Inexistente", "Caro"], "«stabil»"),
    ch("¿Qué es cada año más verde?", ["La matriz energética", "El bosque", "El auto", "El precio"], "«Energiemix»"),
    tf("Herr Said lo ve alentador.", true, "«erfreulich»"),
  ]),
  "tourismus-b2": thema("palabras de turismo", "🗺️", "Sumar palabras de la industria turística.", ["Estas palabras aparecen en debates sobre viajes."], ["Turismo."], [
    w("die Touristensteuer", "la tasa turística", "💶", "Die Touristensteuer beträgt zwei Euro pro Nacht.", "La tasa turística es de dos euros por noche."),
    w("die Übernachtungszahlen", "las cifras de pernoctes", "📊", "Die Übernachtungszahlen steigen jedes Jahr.", "Las cifras de pernoctes suben cada año."),
    w("die Saisonarbeit", "el trabajo de temporada", "🏖️", "Die Saisonarbeit ist oft befristet.", "El trabajo de temporada suele ser temporal."),
  ], [
    cz("Die ___ beträgt zwei Euro pro Nacht.", "La tasa turística es de dos euros por noche.", ["Touristensteuer", "Übernachtungszahlen", "Saisonarbeit", "Gabel"], "Touristensteuer", "Impuesto para visitantes."),
    cz("Die ___ steigen jedes Jahr.", "Las cifras de pernoctes suben cada año.", ["Übernachtungszahlen", "Touristensteuer", "Saisonarbeit", "Suppe"], "Übernachtungszahlen", "Estadística."),
    { kind: "build", es: "El trabajo de temporada suele ser temporal", answer: "Die Saisonarbeit ist oft befristet", extra: ["Der", "sind", "dauerhaft"] },
    { kind: "write", es: "Decí que las cifras de pernoctes suben cada año.", references: ["Die Übernachtungszahlen steigen jedes Jahr", "Die Übernachtungszahlen steigen jährlich"] },
    { kind: "dictation", de: "Die Touristensteuer beträgt zwei Euro pro Nacht", es: "La tasa turística es de dos euros por noche" },
  ], "En el ayuntamiento", "Dos funcionarios repasan cifras", [
    ["f", "Frau Beck", "Die Übernachtungszahlen steigen jedes Jahr.", "Las cifras de pernoctes suben cada año."],
    ["m", "Herr Neumann", "Die Touristensteuer beträgt zwei Euro pro Nacht. Die Saisonarbeit ist oft befristet.", "La tasa turística es de dos euros por noche. El trabajo de temporada suele ser temporal."],
    ["f", "Frau Beck", "Das müssen wir im Blick behalten.", "Eso tenemos que tenerlo en cuenta."],
  ], [
    ch("¿Cuánto es la tasa turística?", ["Dos euros por noche", "Veinte euros", "Nada", "Cien euros"], "«zwei Euro pro Nacht»"),
    ch("¿Qué suben cada año?", ["Las cifras de pernoctes", "Los sueldos", "Las lluvias", "Los trenes"], "«Übernachtungszahlen»"),
    tf("El trabajo de temporada es siempre permanente.", false, "«befristet»"),
  ]),
  "arbeitsmarkt-b2": thema("palabras de empleo", "🧩", "Sumar palabras del mercado laboral.", ["Estas palabras aparecen en debates sobre trabajo."], ["Empleo."], [
    w("die Fachkräftelücke", "la brecha de profesionales calificados", "🕳️", "Die Fachkräftelücke wächst weiter.", "La brecha de profesionales calificados sigue creciendo."),
    w("die Weiterbildungspflicht", "la obligación de capacitarse", "📘", "Die Weiterbildungspflicht gilt für alle Pflegekräfte.", "La obligación de capacitarse rige para todo el personal de cuidados."),
    w("die Quereinsteigerin", "la persona que cambia de rubro", "🔀", "Die Quereinsteigerin lernt schnell.", "La persona que cambia de rubro aprende rápido."),
  ], [
    cz("Die ___ wächst weiter.", "La brecha de profesionales calificados sigue creciendo.", ["Fachkräftelücke", "Weiterbildungspflicht", "Quereinsteigerin", "Gabel"], "Fachkräftelücke", "Faltan especialistas."),
    cz("Die ___ lernt schnell.", "La persona que cambia de rubro aprende rápido.", ["Quereinsteigerin", "Fachkräftelücke", "Weiterbildungspflicht", "Suppe"], "Quereinsteigerin", "Viene de otro campo."),
    { kind: "build", es: "La brecha de profesionales calificados sigue creciendo", answer: "Die Fachkräftelücke wächst weiter", extra: ["Der", "wachsen", "schrumpft"] },
    { kind: "write", es: "Decí que la persona que cambia de rubro aprende rápido.", references: ["Die Quereinsteigerin lernt schnell", "Die Quereinsteigerin lernt sehr schnell"] },
    { kind: "dictation", de: "Die Weiterbildungspflicht gilt für alle Pflegekräfte", es: "La obligación de capacitarse rige para todo el personal de cuidados" },
  ], "En una feria de empleo", "Una reclutadora y un colega", [
    ["f", "Frau Dietz", "Die Fachkräftelücke wächst weiter.", "La brecha de profesionales calificados sigue creciendo."],
    ["m", "Herr Roth", "Die Weiterbildungspflicht gilt für alle Pflegekräfte. Die Quereinsteigerin lernt schnell.", "La obligación de capacitarse rige para todo el personal de cuidados. La persona que cambia de rubro aprende rápido."],
    ["f", "Frau Dietz", "Dann stellen wir sie ein.", "Entonces la contratamos."],
  ], [
    ch("¿Qué sigue creciendo?", ["La brecha de profesionales", "El sueldo", "El clima", "El turismo"], "«Fachkräftelücke»"),
    ch("¿Cómo aprende la persona que cambia de rubro?", ["Rápido", "Lento", "Nada", "Mal"], "«lernt schnell»"),
    tf("Frau Dietz decide contratarla.", true, "«stellen wir sie ein»"),
  ]),
};

const F = {
  "wohnungsmarkt-b2": { prompt: "Escribí tu postura sobre la crisis de vivienda: causas, quiénes sufren más y qué medidas propondrías.", focus: ["Die Mieten sind stark gestiegen / Bezahlbarer Wohnraum wird knapp", "Viele Menschen ziehen in die Städte / Neubauten allein lösen das Problem nicht", "Die Politik muss gegensteuern / Eine Mietobergrenze würde Mieter entlasten"], minSentences: 7 },
  "energie-b2": { prompt: "Escribí tu opinión sobre la transición energética: avances, costos, dependencia y qué hace falta para que funcione.", focus: ["Die Energiewende ist ein langfristiges Projekt / Erneuerbare Energien gewinnen an Bedeutung", "Die Abhängigkeit von Importen soll sinken / Die Kosten tragen am Ende die Verbraucher", "Der Ausbau der Netze dauert zu lange / Speicher sind der Schlüssel für die Zukunft"], minSentences: 7 },
  "tourismus-b2": { prompt: "Escribí tu opinión sobre el turismo masivo: beneficios, perjuicios para los locales y medidas posibles.", focus: ["Der Tourismus bringt Einnahmen, aber auch Probleme / Viele Orte leiden unter Überfüllung", "Die Einheimischen fühlen sich oft verdrängt / Eine Besucherobergrenze könnte Abhilfe schaffen", "Nachhaltiges Reisen wird immer wichtiger / Es kommt auf einen fairen Ausgleich an"], minSentences: 7 },
  "arbeitsmarkt-b2": { prompt: "Escribí un comentario sobre el futuro del trabajo: cambios, digitalización, capacitación y quién gana o pierde.", focus: ["Der Arbeitsmarkt verändert sich rasant / Fachkräfte werden händeringend gesucht", "Die Digitalisierung schafft neue Berufe / Lebenslanges Lernen wird zur Notwendigkeit", "Quereinsteiger bringen frische Perspektiven mit / Eine gute Weiterbildung zahlt sich langfristig aus"], minSentences: 7 },
};

export const PACK_LEBEN_36: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
