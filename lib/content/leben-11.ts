// Contenido C1: arte y arquitectura, derecho, lengua y sociedad, psicología.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Arte y arquitectura
  unit("kunst-c1", "Arte y arquitectura", "🏛️", "C1", "Describir una obra, una exposición y un edificio con vocabulario preciso.", [
    lesson("c1-ku-werk", "Hablar de una obra", "Describir una obra y una exposición.", "🖼️", [
      v("der Pinselstrich", "la pincelada", "🖌️", "Der Pinselstrich des Malers ist kräftig und schnell.", "La pincelada del pintor es fuerte y rápida."),
      v("die Bildkomposition", "la composición de la imagen", "🧩", "Die Bildkomposition lenkt den Blick auf die Mitte.", "La composición de la imagen dirige la mirada al centro."),
      v("die Vernissage", "la inauguración de una muestra", "🥂", "Zur Vernissage kamen mehr als hundert Gäste.", "A la inauguración vinieron más de cien invitados."),
      v("das Exponat", "la pieza expuesta", "🗿", "Jedes Exponat trägt ein kleines Schild mit Erklärung.", "Cada pieza expuesta lleva un cartelito con explicación."),
      v("der Kunstkritiker", "el crítico de arte", "✍️", "Der Kunstkritiker lobte die Ausstellung in der Zeitung.", "El crítico de arte elogió la muestra en el diario.", "Femenino: die Kunstkritikerin."),
      v("die Schaffensphase", "el período creativo", "🎨", "In seiner späten Schaffensphase malte er nur noch in Blau.", "En su período creativo tardío pintó solo en azul."),
    ], [
      cz("Die ___ lenkt den Blick des Betrachters auf die Mitte des Bildes.", "La composición dirige la mirada del espectador al centro del cuadro.", ["Bildkomposition", "Vernissage", "Schaffensphase", "Kunstkritiker"], "Bildkomposition", "Cómo se organiza la imagen."),
      cz("Zur ___ lud das Museum alle Freunde der Kunst ein.", "A la inauguración el museo invitó a todos los amigos del arte.", ["Vernissage", "Bildkomposition", "Schaffensphase", "Pinselstrich"], "Vernissage", "Apertura de una muestra."),
      cz("Der ___ schrieb eine scharfe Kritik über die neue Ausstellung.", "El crítico de arte escribió una crítica dura sobre la nueva muestra.", ["Kunstkritiker", "Pinselstrich", "Vernissage", "Exponat"], "Kunstkritiker", "Quien evalúa."),
      cz("Jedes ___ wird in einer Vitrine gezeigt und erklärt.", "Cada pieza expuesta se muestra y explica en una vitrina.", ["Exponat", "Pinselstrich", "Vernissage", "Schaffensphase"], "Exponat", "Objeto de la muestra."),
      { kind: "build", es: "La pincelada del pintor es fuerte", answer: "Der Pinselstrich des Malers ist kräftig", extra: ["Vernissage", "sind", "schwach"] },
      { kind: "write", es: "Decí que a la inauguración vinieron más de cien invitados.", references: ["Zur Vernissage kamen mehr als hundert Gäste", "Zur Vernissage sind mehr als hundert Gäste gekommen"] },
      { kind: "dictation", de: "Die Bildkomposition lenkt den Blick auf die Mitte", es: "La composición de la imagen dirige la mirada al centro" },
      { kind: "speak", de: "In seiner späten Schaffensphase malte er nur noch Blau", es: "En su período creativo tardío pintó solo azul" },
    ], "En el museo", "Dos visitantes comentan una muestra", [
      ["f", "Frau Dietz", "Die Vernissage war voll. Der Kunstkritiker lobte die Bildkomposition.", "La inauguración estuvo llena. El crítico de arte elogió la composición."],
      ["m", "Herr Roth", "Mir gefällt der kräftige Pinselstrich. Er zeigt die späte Schaffensphase.", "A mí me gusta la pincelada fuerte. Muestra el período creativo tardío."],
      ["f", "Frau Dietz", "Jedes Exponat hat eine genaue Erklärung. Das ist sehr hilfreich.", "Cada pieza expuesta tiene una explicación precisa. Eso es muy útil."],
      ["m", "Herr Roth", "Ja, so versteht man auch die Entwicklung des Malers.", "Sí, así se entiende también la evolución del pintor."],
    ], [
      ch("¿Qué elogió el crítico?", ["La composición", "El precio", "El marco", "La entrada"], "«lobte die Bildkomposition»"),
      ch("¿Qué muestra la pincelada fuerte?", ["El período creativo tardío", "La infancia del pintor", "Un error", "El clima"], "«späte Schaffensphase»"),
      tf("Las piezas expuestas no tienen explicación.", false, "«genaue Erklärung»"),
    ], ["Con este vocabulario podés escribir una reseña de una muestra, tema típico de redacción en C1."], []),

    lesson("c1-ku-bauen", "Edificios y patrimonio", "Hablar de arquitectura y conservación.", "🏰", [
      v("der Grundriss", "la planta (plano)", "📐", "Der Grundriss des Hauses ist ein einfaches Rechteck.", "La planta de la casa es un rectángulo simple."),
      v("das Bauwerk", "la obra arquitectónica", "🏗️", "Das Bauwerk stammt aus dem zwölften Jahrhundert.", "La obra arquitectónica es del siglo doce."),
      v("der Baustil", "el estilo arquitectónico", "🏛️", "Der Baustil der Kirche ist gotisch.", "El estilo arquitectónico de la iglesia es gótico."),
      v("die Denkmalpflege", "la conservación del patrimonio", "🛡️", "Die Denkmalpflege achtet auf den Erhalt alter Häuser.", "La conservación del patrimonio vela por mantener las casas antiguas."),
      v("das Wahrzeichen", "el símbolo de una ciudad", "🗼", "Der Turm ist das Wahrzeichen der Stadt.", "La torre es el símbolo de la ciudad."),
      v("restaurieren", "restaurar", "🔧", "Man will das alte Rathaus sorgfältig restaurieren.", "Se quiere restaurar con cuidado el viejo ayuntamiento."),
    ], [
      cz("Der ___ zeigt die Aufteilung der Räume auf einem Plan.", "La planta muestra la distribución de los ambientes en un plano.", ["Grundriss", "Baustil", "Pinselstrich", "Wahrzeichen"], "Grundriss", "Plano de una vivienda."),
      cz("Der ___ der Kathedrale ist typisch für das Mittelalter.", "El estilo arquitectónico de la catedral es típico de la Edad Media.", ["Baustil", "Grundriss", "Pinselstrich", "Exponat"], "Baustil", "Corriente arquitectónica."),
      cz("Die ___ schützt Gebäude, die für die Geschichte wichtig sind.", "La conservación del patrimonio protege edificios importantes para la historia.", ["Denkmalpflege", "Vernissage", "Schaffensphase", "Bildkomposition"], "Denkmalpflege", "Cuidado de monumentos."),
      cz("Die Brücke ist das ___ der Stadt und erscheint auf jeder Postkarte.", "El puente es el símbolo de la ciudad y aparece en cada postal.", ["Wahrzeichen", "Exponat", "Grundriss", "Baustil"], "Wahrzeichen", "Símbolo local."),
      { kind: "build", es: "El estilo de la iglesia es gótico", answer: "Der Baustil der Kirche ist gotisch", extra: ["Grundriss", "sind", "romanisch"] },
      { kind: "write", es: "Decí que la torre es el símbolo de la ciudad.", references: ["Der Turm ist das Wahrzeichen der Stadt", "Der Turm ist das Wahrzeichen dieser Stadt"] },
      { kind: "dictation", de: "Das Bauwerk stammt aus dem zwölften Jahrhundert", es: "La obra arquitectónica es del siglo doce" },
      { kind: "speak", de: "Man will das alte Rathaus sorgfältig restaurieren", es: "Se quiere restaurar con cuidado el viejo ayuntamiento" },
    ], "En una visita guiada", "Una guía explica un edificio", [
      ["f", "Frau Lenz", "Dieses Bauwerk stammt aus dem Mittelalter. Der Baustil ist gotisch.", "Esta obra arquitectónica es de la Edad Media. El estilo es gótico."],
      ["m", "Herr Brandt", "Der Grundriss ist ein Kreuz, nicht wahr?", "La planta es una cruz, ¿no?"],
      ["f", "Frau Lenz", "Genau. Die Denkmalpflege will das Dach restaurieren.", "Exacto. La conservación del patrimonio quiere restaurar el techo."],
      ["m", "Herr Brandt", "Der Turm ist ja das Wahrzeichen der ganzen Stadt.", "La torre es el símbolo de toda la ciudad."],
    ], [
      ch("¿De qué época es la obra?", ["De la Edad Media", "Del siglo veinte", "De la antigüedad", "Del futuro"], "«Mittelalter»"),
      ch("¿Qué forma tiene la planta?", ["Una cruz", "Un círculo", "Un cuadrado", "Un triángulo"], "«ein Kreuz»"),
      tf("La torre es el símbolo de la ciudad.", true, "«Wahrzeichen der ganzen Stadt»"),
    ], ["Estas palabras aparecen en folletos turísticos, audioguías y artículos culturales."], []),
  ], "Sos un/a guía de museo alemán. Tuteás al usuario (du). Le pedís que describa una obra o un edificio con vocabulario como Pinselstrich, Baustil o Grundriss, y le ayudás con precisión.", "Hallo! Welches Kunstwerk oder Gebäude gefällt dir besonders? Wie würdest du es beschreiben?", "¡Hola! ¿Qué obra o edificio te gusta especialmente? ¿Cómo lo describirías?"),

  // ───────────────────────── Derecho
  unit("recht-c1", "Derecho y justicia", "⚖️", "C1", "Entender y describir un proceso, una demanda y los derechos básicos.", [
    lesson("c1-re-grundlagen", "Conceptos del derecho", "Entender la base de un caso legal.", "📜", [
      v("die Rechtsgrundlage", "la base legal", "📚", "Die Rechtsgrundlage der Entscheidung steht im Gesetz.", "La base legal de la decisión está en la ley."),
      v("die Beweislage", "la situación probatoria", "⚖️", "Die Beweislage ist für den Kläger günstig.", "La situación probatoria es favorable para el demandante."),
      v("der Kläger", "el demandante", "🧑‍💼", "Der Kläger verlangt eine Entschädigung.", "El demandante exige una indemnización.", "Femenino: die Klägerin."),
      v("der Schadenersatz", "la indemnización por daños", "💶", "Der Schadenersatz deckt die Kosten der Reparatur.", "La indemnización cubre los costos de la reparación."),
      v("die Verfassungsbeschwerde", "el recurso de amparo constitucional", "🏛️", "Er reichte eine Verfassungsbeschwerde in Karlsruhe ein.", "Presentó un recurso de amparo en Karlsruhe."),
      v("der Freispruch", "la absolución", "🕊️", "Der Freispruch des Angeklagten überraschte alle.", "La absolución del acusado sorprendió a todos."),
    ], [
      cz("Die ___ ist günstig, weil es klare Beweise gibt.", "La situación probatoria es favorable porque hay pruebas claras.", ["Beweislage", "Rechtsgrundlage", "Verfassungsbeschwerde", "Freispruch"], "Beweislage", "Estado de las pruebas."),
      cz("Der ___ geht vor Gericht, weil er sich benachteiligt fühlt.", "El demandante va a los tribunales porque se siente perjudicado.", ["Kläger", "Freispruch", "Schadenersatz", "Beweislast"], "Kläger", "Quien presenta la demanda."),
      cz("Als ___ bekam sie eine Summe für die kaputte Maschine.", "Como indemnización recibió una suma por la máquina rota.", ["Schadenersatz", "Kläger", "Freispruch", "Rechtsgrundlage"], "Schadenersatz", "Dinero por un daño."),
      cz("Nach dem ___ konnte der Angeklagte den Saal frei verlassen.", "Tras la absolución, el acusado pudo salir libremente de la sala.", ["Freispruch", "Beweislast", "Rechtsgrundlage", "Verfassungsbeschwerde"], "Freispruch", "Veredicto."),
      { kind: "build", es: "La situación probatoria es favorable", answer: "Die Beweislage ist günstig", extra: ["Freispruch", "sind", "schlecht"] },
      { kind: "write", es: "Decí que la indemnización cubre los costos de la reparación.", references: ["Der Schadenersatz deckt die Kosten der Reparatur", "Der Schadenersatz deckt die Reparaturkosten"] },
      { kind: "dictation", de: "Die Rechtsgrundlage der Entscheidung steht im Gesetz", es: "La base legal de la decisión está en la ley" },
      { kind: "speak", de: "Er reichte eine Verfassungsbeschwerde ein", es: "Presentó un recurso de amparo constitucional" },
    ], "En una consulta", "Una abogada explica un caso", [
      ["f", "Frau Beck", "Die Rechtsgrundlage ist klar. Die Beweislast liegt bei Ihnen als Kläger.", "La base legal es clara. La carga de la prueba recae en usted como demandante."],
      ["m", "Herr Neumann", "Und wenn ich gewinne? Bekomme ich Schadenersatz?", "¿Y si gano? ¿Recibo una indemnización?"],
      ["f", "Frau Beck", "Ja, für die Reparaturkosten. Notfalls reichen wir eine Verfassungsbeschwerde ein.", "Sí, por los costos de reparación. En última instancia presentamos un recurso de amparo."],
      ["m", "Herr Neumann", "Und im Strafprozess? Gibt es da einen Freispruch?", "¿Y en el juicio penal? ¿Habrá absolución?"],
    ], [
      ch("¿Quién tiene la carga de la prueba?", ["El demandante", "El juez", "El abogado contrario", "Nadie"], "«bei Ihnen als Kläger»"),
      ch("¿Por qué le pagarían?", ["Por los costos de reparación", "Por un viaje", "Por un regalo", "Por un premio"], "«Reparaturkosten»"),
      tf("La abogada dice que la base legal no es clara.", false, "«Die Rechtsgrundlage ist klar»"),
    ], ["Estos términos aparecen en noticias judiciales y en textos del examen de C1."], []),

    lesson("c1-re-verfahren", "Un proceso judicial", "Describir las etapas de un proceso.", "🏛️", [
      v("Klage erheben", "presentar una demanda", "📝", "Er will gegen die Firma Klage erheben.", "Quiere presentar una demanda contra la empresa."),
      v("Berufung einlegen", "apelar", "🔁", "Der Anwalt will gegen das Urteil Berufung einlegen.", "El abogado quiere apelar contra la sentencia."),
      v("Schadenersatz fordern", "reclamar una indemnización", "💶", "Sie will wegen des Unfalls Schadenersatz fordern.", "Quiere reclamar una indemnización por el accidente."),
      v("verstoßen", "infringir", "🚫", "Niemand darf gegen das Gesetz verstoßen.", "Nadie debe infringir la ley."),
      v("die Zeugenaussage", "el testimonio", "🗣️", "Die Zeugenaussage entlastet den Angeklagten.", "El testimonio favorece al acusado."),
      v("Recht sprechen", "impartir justicia", "👨‍⚖️", "Die Richter müssen unabhängig Recht sprechen.", "Los jueces deben impartir justicia de manera independiente."),
    ], [
      cz("Wer sich ungerecht behandelt fühlt, kann vor Gericht eine ___ erheben.", "Quien se siente tratado injustamente puede presentar una demanda ante el tribunal.", ["Klage", "Zeugenaussage", "Berufung", "Rechtsgrundlage"], "Klage", "Primer paso."),
      cz("Gegen das Urteil legte der Anwalt ___ ein.", "Contra la sentencia el abogado presentó una apelación.", ["Berufung", "Klage", "Zeugenaussage", "Freispruch"], "Berufung", "Segunda instancia."),
      cz("Die wichtige ___ half dem Gericht bei der Entscheidung.", "El importante testimonio ayudó al tribunal en la decisión.", ["Zeugenaussage", "Berufung", "Klage", "Beweislast"], "Zeugenaussage", "Declaración de un testigo."),
      cz("Wer gegen das Gesetz ___, muss mit einer Strafe rechnen.", "Quien infringe la ley debe contar con una pena.", ["verstößt", "erhebt", "fordert", "legt"], "verstößt", "Verbo: infringir."),
      { kind: "build", es: "Quiere presentar una demanda contra la empresa", answer: "Er will gegen die Firma Klage erheben", extra: ["Berufung", "wollen", "Zeuge"] },
      { kind: "write", es: "Decí que nadie debe infringir la ley.", references: ["Niemand darf gegen das Gesetz verstoßen", "Keiner darf gegen das Gesetz verstoßen"] },
      { kind: "dictation", de: "Die Zeugenaussage entlastet den Angeklagten", es: "El testimonio favorece al acusado" },
      { kind: "speak", de: "Die Richter müssen unabhängig Recht sprechen", es: "Los jueces deben impartir justicia de manera independiente" },
    ], "Después del juicio", "Un abogado y su cliente hablan", [
      ["m", "Herr Said", "Das Urteil ist enttäuschend. Ich möchte Berufung einlegen.", "La sentencia es decepcionante. Quisiera apelar."],
      ["f", "Frau Keller", "Wir können Klage erheben und zusätzlich Schadenersatz fordern.", "Podemos presentar una demanda y además reclamar una indemnización."],
      ["m", "Herr Said", "Die Zeugenaussage hat mir geholfen, oder nicht?", "El testimonio me ayudó, ¿no?"],
      ["f", "Frau Keller", "Ja, aber der Gegner hat nicht gegen das Gesetz verstoßen.", "Sí, pero la contraparte no infringió la ley."],
    ], [
      ch("¿Qué quiere hacer Herr Said?", ["Apelar", "Pagar", "Viajar", "Retirarse"], "«Berufung einlegen»"),
      ch("¿Qué le ayudó?", ["El testimonio", "El juez", "El precio", "La prensa"], "«Zeugenaussage»"),
      tf("Según Frau Keller, el contrario infringió la ley.", false, "«nicht gegen das Gesetz verstoßen»"),
    ], ["Conocer las etapas de un proceso te permite entender la prensa judicial alemana."], []),
  ], "Sos un/a abogado/a alemán/a. Tratás de usted al usuario. Le pedís que explique un caso con vocabulario como Klage erheben, Berufung einlegen o Schadenersatz, y le corregís con paciencia.", "Guten Tag! Worum geht es in Ihrem Fall? Wer ist der Kläger, und was fordert er?", "¡Buen día! ¿De qué se trata su caso? ¿Quién es el demandante y qué reclama?"),

  // ───────────────────────── Lengua y sociedad
  unit("sprache-c1", "Lengua y sociedad", "🗣️", "C1", "Hablar del cambio lingüístico, los préstamos y las políticas del idioma.", [
    lesson("c1-sp-wandel", "El cambio de la lengua", "Describir cómo evoluciona una lengua.", "📈", [
      v("der Sprachwandel", "el cambio lingüístico", "🔄", "Der Sprachwandel ist ein natürlicher Prozess.", "El cambio lingüístico es un proceso natural."),
      v("die Mundart", "el habla regional", "🏔️", "In den Alpen spricht man oft noch Mundart.", "En los Alpes se habla todavía a menudo el habla regional."),
      v("das Lehnwort", "el préstamo lingüístico", "📥", "Das Wort „Kindergarten“ ist ein Lehnwort im Englischen.", "La palabra «Kindergarten» es un préstamo en inglés."),
      v("der Anglizismus", "el anglicismo", "🇬🇧", "Viele Anglizismen sind inzwischen im Alltag normal.", "Muchos anglicismos son ya normales en la vida diaria."),
      v("die Sprachpolitik", "la política lingüística", "🏛️", "Die Sprachpolitik entscheidet über Schulfächer und Ämter.", "La política lingüística decide sobre materias escolares y oficinas."),
      v("der Fachjargon", "la jerga técnica", "🧑‍🔬", "Der Fachjargon der Ärzte ist für Laien schwer.", "La jerga técnica de los médicos es difícil para los legos."),
    ], [
      cz("Der ___ verändert Wörter und Grammatik über Jahrzehnte.", "El cambio lingüístico modifica palabras y gramática a lo largo de décadas.", ["Sprachwandel", "Fachjargon", "Lehnwort", "Mundart"], "Sprachwandel", "Evolución."),
      cz("Im Dorf spricht man noch die alte ___.", "En el pueblo se habla todavía el habla regional antigua.", ["Mundart", "Sprachpolitik", "Fachjargon", "Sprachwandel"], "Mundart", "Dialecto."),
      cz("Wörter wie „Computer“ sind ___ aus dem Englischen.", "Palabras como «Computer» son préstamos del inglés.", ["Lehnwörter", "Mundarten", "Sprachwandel", "Fachjargon"], "Lehnwörter", "Palabras prestadas."),
      cz("Die ___ legt fest, welche Sprachen in der Schule gelehrt werden.", "La política lingüística establece qué idiomas se enseñan en la escuela.", ["Sprachpolitik", "Mundart", "Lehnwort", "Fachjargon"], "Sprachpolitik", "Decisiones estatales."),
      { kind: "build", es: "El cambio lingüístico es un proceso natural", answer: "Der Sprachwandel ist ein natürlicher Prozess", extra: ["Mundart", "sind", "künstlich"] },
      { kind: "write", es: "Decí que muchos anglicismos ya son normales en la vida diaria.", references: ["Viele Anglizismen sind inzwischen im Alltag normal", "Viele Anglizismen sind mittlerweile im Alltag normal"] },
      { kind: "dictation", de: "Der Fachjargon der Ärzte ist für Laien schwer", es: "La jerga técnica de los médicos es difícil para los legos" },
      { kind: "speak", de: "Der Sprachwandel ist ein natürlicher Prozess", es: "El cambio lingüístico es un proceso natural" },
    ], "En un seminario", "Dos lingüistas discuten", [
      ["f", "Frau Ibsen", "Der Sprachwandel lässt sich nicht aufhalten. Neue Lehnwörter kommen ständig dazu.", "El cambio lingüístico no se puede detener. Constantemente se suman nuevos préstamos."],
      ["m", "Herr Dahl", "Viele Anglizismen sind schon normal. Auch der Fachjargon wird öffentlich.", "Muchos anglicismos ya son normales. También la jerga técnica se vuelve pública."],
      ["f", "Frau Ibsen", "Und die Mundart? Sie verschwindet in manchen Regionen.", "¿Y el habla regional? Desaparece en algunas regiones."],
      ["m", "Herr Dahl", "Die Sprachpolitik könnte sie gezielt fördern.", "La política lingüística podría promoverla con intención."],
    ], [
      ch("¿Qué no se puede detener?", ["El cambio lingüístico", "El tren", "La lluvia", "El comercio"], "«lässt sich nicht aufhalten»"),
      ch("¿Qué podría promover el habla regional?", ["La política lingüística", "El turismo", "El clima", "La moda"], "«Sprachpolitik»"),
      tf("Según el diálogo, el habla regional desaparece en algunas regiones.", true, "«verschwindet»"),
    ], ["Hablar de la lengua misma es un tema frecuente en discusiones y redacciones de C1."], []),

    lesson("c1-sp-sprecher", "Hablantes y lengua materna", "Hablar de plurilingüismo e identidad.", "🌍", [
      v("die Wortschöpfung", "la creación de palabras", "🆕", "Die Wortschöpfung „Sprachbild“ erklärt sich von selbst.", "La creación de palabras «Sprachbild» se explica sola."),
      v("die Rechtschreibreform", "la reforma ortográfica", "✏️", "Die Rechtschreibreform brachte neue Regeln für ß.", "La reforma ortográfica trajo nuevas reglas para la ß."),
      v("die Muttersprache", "la lengua materna", "👩‍👧", "Seine Muttersprache ist Spanisch, aber er lebt in Wien.", "Su lengua materna es el español, pero vive en Viena."),
      v("das Sprachgefühl", "el sentido del idioma", "👂", "Mit gutem Sprachgefühl erkennt man falsche Satzmelodien sofort.", "Con buen sentido del idioma uno reconoce enseguida las entonaciones falsas."),
      v("zweisprachig", "bilingüe", "🔀", "Die Kinder wachsen zweisprachig auf.", "Los chicos crecen bilingües."),
      v("aussterben", "extinguirse", "🦕", "Manche Sprachen werden bald aussterben.", "Algunas lenguas se extinguirán pronto."),
    ], [
      cz("Die ___ führte 1996 neue Regeln für das Schreiben ein.", "La reforma ortográfica introdujo en 1996 nuevas reglas para escribir.", ["Rechtschreibreform", "Wortschöpfung", "Muttersprache", "Sprachgefühl"], "Rechtschreibreform", "Cambio de reglas."),
      cz("In der ___ denkt man meist am schnellsten und träumt auch darin.", "En la lengua materna uno suele pensar más rápido y también sueña en ella.", ["Muttersprache", "Wortschöpfung", "Rechtschreibreform", "Mundart"], "Muttersprache", "Primer idioma."),
      cz("Ein feines ___ hilft, auch ungewöhnliche Sätze richtig zu bauen.", "Un fino sentido del idioma ayuda a armar correctamente incluso oraciones inusuales.", ["Sprachgefühl", "Rechtschreibreform", "Wortschöpfung", "Sprachpolitik"], "Sprachgefühl", "Intuición."),
      cz("Viele kleine Sprachen werden in den nächsten Jahrzehnten ___.", "Muchas lenguas pequeñas se extinguirán en las próximas décadas.", ["aussterben", "wachsen", "schreiben", "sprechen"], "aussterben", "Desaparecer."),
      { kind: "build", es: "Los chicos crecen bilingües", answer: "Die Kinder wachsen zweisprachig auf", extra: ["Mundart", "wächst", "dreisprachig"] },
      { kind: "write", es: "Decí que algunas lenguas están en riesgo de extinguirse.", references: ["Manche Sprachen drohen auszusterben", "Einige Sprachen drohen auszusterben"] },
      { kind: "dictation", de: "Seine Muttersprache ist Spanisch, aber er lebt in Wien", es: "Su lengua materna es el español, pero vive en Viena" },
      { kind: "speak", de: "Ein gutes Sprachgefühl erkennt falsche Satzmelodien sofort", es: "Un buen sentido del idioma reconoce enseguida entonaciones falsas" },
    ], "En una charla", "Dos amigos hablan de idiomas", [
      ["f", "Frau Roth", "Meine Muttersprache ist Spanisch, aber meine Kinder wachsen zweisprachig auf.", "Mi lengua materna es el español, pero mis chicos crecen bilingües."],
      ["m", "Herr Hahn", "Dann haben sie sicher ein gutes Sprachgefühl.", "Entonces seguro tienen un buen sentido del idioma."],
      ["f", "Frau Roth", "Ja, aber manche Mundarten drohen auszusterben. Das macht mir Sorgen.", "Sí, pero algunas hablas regionales están en riesgo de extinguirse. Eso me preocupa."],
      ["m", "Herr Hahn", "Zum Glück gibt es immer neue Wortschöpfungen, die die Sprache beleben.", "Por suerte siempre hay nuevas creaciones de palabras que dan vida al idioma."],
    ], [
      ch("¿Cuál es la lengua materna de Frau Roth?", ["Español", "Alemán", "Inglés", "Francés"], "«Muttersprache ist Spanisch»"),
      ch("¿Cómo crecen sus hijos?", ["Bilingües", "Monolingües", "Sin idioma", "En inglés"], "«zweisprachig»"),
      tf("A Frau Roth le preocupa que algunas hablas se extingan.", true, "«macht mir Sorgen»"),
    ], ["Hablar de tu propia lengua materna y de plurilingüismo es un tema recurrente en conversaciones C1."], []),
  ], "Sos un/a lingüista alemán/a. Tuteás al usuario (du). Le preguntás por su lengua materna, qué idiomas habla y cómo cambia el lenguaje, con vocabulario como Sprachwandel o Mundart, y le corregís con paciencia.", "Hallo! Welche Muttersprache hast du? Wie hat sich deine Sprache in den letzten Jahren verändert?", "¡Hola! ¿Cuál es tu lengua materna? ¿Cómo cambió tu idioma en los últimos años?"),

  // ───────────────────────── Psicología
  unit("psychologie-c1", "Psicología y bienestar", "🧠", "C1", "Hablar de estrés, autoestima y formas de lidiar con las dificultades.", [
    lesson("c1-ps-stress", "Estrés y resiliencia", "Describir cómo se vive y se supera el estrés.", "🛡️", [
      v("das Selbstwertgefühl", "la autoestima", "💪", "Ein stabiles Selbstwertgefühl schützt vor Kritik.", "Una autoestima estable protege de las críticas."),
      v("die Widerstandskraft", "la capacidad de resistencia", "🌱", "Widerstandskraft hilft Menschen, schwere Krisen zu überstehen.", "La capacidad de resistencia ayuda a las personas a superar crisis duras."),
      v("das Unterbewusstsein", "el subconsciente", "💭", "Vieles geschieht im Unterbewusstsein, ohne dass wir es merken.", "Muchas cosas ocurren en el subconsciente sin que lo notemos."),
      v("der Stressor", "el factor de estrés", "⚡", "Lärm ist ein häufiger Stressor im Büro.", "El ruido es un factor de estrés frecuente en la oficina."),
      v("die Bewältigungsstrategie", "la estrategia de afrontamiento", "🧭", "Eine gute Bewältigungsstrategie senkt den Druck.", "Una buena estrategia de afrontamiento baja la presión."),
      v("die Achtsamkeit", "la atención plena", "🧘", "Achtsamkeit hilft, im Moment zu bleiben.", "La atención plena ayuda a quedarse en el momento."),
    ], [
      cz("Ein starkes ___ macht Menschen weniger abhängig von Lob.", "Una autoestima fuerte hace a las personas menos dependientes del elogio.", ["Selbstwertgefühl", "Resilienz", "Unterbewusstsein", "Stressor"], "Selbstwertgefühl", "Valor de uno mismo."),
      cz("Durch ___ erholen sich Menschen schneller von Rückschlägen.", "Con capacidad de resistencia las personas se recuperan más rápido de los reveses.", ["Widerstandskraft", "Selbstwertgefühl", "Achtsamkeit", "Unterbewusstsein"], "Widerstandskraft", "Fuerza interior."),
      cz("Ein ständiger ___ wie Zeitdruck macht auf Dauer krank.", "Un factor de estrés constante como la presión del tiempo enferma a la larga.", ["Stressor", "Resilienz", "Unterbewusstsein", "Selbstwertgefühl"], "Stressor", "Causa de estrés."),
      cz("Mit der richtigen ___ lernt man, Druck abzubauen.", "Con la estrategia de afrontamiento correcta uno aprende a descargar la presión.", ["Bewältigungsstrategie", "Achtsamkeit", "Resilienz", "Stressor"], "Bewältigungsstrategie", "Método para afrontar."),
      { kind: "build", es: "La capacidad de resistencia ayuda a superar crisis duras", answer: "Widerstandskraft hilft, schwere Krisen zu überstehen", extra: ["Stressor", "helfen", "leichte"] },
      { kind: "write", es: "Decí que el ruido es un factor de estrés frecuente en la oficina.", references: ["Lärm ist ein häufiger Stressor im Büro", "Lärm ist ein häufiger Stressor im Büro."] },
      { kind: "dictation", de: "Achtsamkeit hilft, im Moment zu bleiben", es: "La atención plena ayuda a quedarse en el momento" },
      { kind: "speak", de: "Ein stabiles Selbstwertgefühl schützt vor Kritik", es: "Una autoestima estable protege de las críticas" },
    ], "En una charla", "Dos colegas hablan de estrés", [
      ["f", "Frau Dietz", "Der größte Stressor im Büro ist für mich der Zeitdruck.", "El mayor factor de estrés en la oficina para mí es la presión del tiempo."],
      ["m", "Herr Roth", "Eine gute Bewältigungsstrategie hilft. Ich übe Achtsamkeit jeden Morgen.", "Una buena estrategia de afrontamiento ayuda. Yo practico atención plena cada mañana."],
      ["f", "Frau Dietz", "Ich glaube, Resilienz ist wichtiger als Talent.", "Creo que la resiliencia es más importante que el talento."],
      ["m", "Herr Roth", "Und ein gutes Selbstwertgefühl natürlich.", "Y una buena autoestima, por supuesto."],
    ], [
      ch("¿Cuál es el mayor factor de estrés de Frau Dietz?", ["La presión del tiempo", "El ruido", "El jefe", "El viaje"], "«Zeitdruck»"),
      ch("¿Qué practica Herr Roth?", ["Atención plena", "Natación", "Cocina", "Pintura"], "«Achtsamkeit»"),
      tf("Frau Dietz cree que la resiliencia es menos importante que el talento.", false, "«wichtiger als Talent»"),
    ], ["El tema del estrés y del bienestar mental aparece seguido en las pruebas orales de C1."], []),

    lesson("c1-ps-wachstum", "Crecer y reflexionar", "Hablar de crecimiento personal y límites.", "🌟", [
      v("der Perfektionismus", "el perfeccionismo", "🎯", "Perfektionismus kann sehr anstrengend sein.", "El perfeccionismo puede ser muy agotador."),
      v("die Selbstreflexion", "la autorreflexión", "🪞", "Selbstreflexion hilft, eigene Fehler zu erkennen.", "La autorreflexión ayuda a reconocer los propios errores."),
      v("sich abgrenzen", "poner límites", "🚧", "Man muss sich abgrenzen können, um gesund zu bleiben.", "Hay que poder poner límites para mantenerse sano."),
      v("über seinen Schatten springen", "superar los propios límites", "🏃", "Manchmal muss man über seinen Schatten springen.", "A veces hay que superar los propios límites."),
      v("an Krisen wachsen", "crecer con las crisis", "🌳", "Viele Menschen können an Krisen wachsen.", "Muchas personas pueden crecer con las crisis."),
      v("verarbeiten", "procesar", "🔄", "Er muss das Erlebnis erst verarbeiten.", "Primero tiene que procesar la experiencia."),
    ], [
      cz("___ führt dazu, dass man nie zufrieden ist mit der eigenen Arbeit.", "El perfeccionismo lleva a no estar nunca satisfecho con el propio trabajo.", ["Perfektionismus", "Selbstreflexion", "Resilienz", "Achtsamkeit"], "Perfektionismus", "Querer que todo sea perfecto."),
      cz("Durch ___ kann man aus Fehlern lernen.", "Mediante la autorreflexión uno puede aprender de los errores.", ["Selbstreflexion", "Perfektionismus", "Resilienz", "Stressor"], "Selbstreflexion", "Mirarse a uno mismo."),
      cz("Wer sich nicht ___ kann, wird von anderen schnell überfordert.", "Quien no puede poner límites es rápidamente sobrepasado por otros.", ["abgrenzen", "wachsen", "springen", "verarbeiten"], "abgrenzen", "Decir basta."),
      cz("Nach dem Unfall musste sie das Erlebnis lange ___.", "Después del accidente tuvo que procesar durante mucho tiempo la experiencia.", ["verarbeiten", "abgrenzen", "wachsen", "springen"], "verarbeiten", "Elaborar internamente."),
      { kind: "build", es: "Hay que poder poner límites", answer: "Man muss sich abgrenzen können", extra: ["Perfektionismus", "kann", "wachsen"] },
      { kind: "write", es: "Decí que a veces hay que superar los propios límites.", references: ["Manchmal muss man über seinen Schatten springen", "Manchmal muss man über den eigenen Schatten springen"] },
      { kind: "dictation", de: "Selbstreflexion hilft, eigene Fehler zu erkennen", es: "La autorreflexión ayuda a reconocer los propios errores" },
      { kind: "speak", de: "Viele Menschen können an Krisen wachsen", es: "Muchas personas pueden crecer con las crisis" },
    ], "En una sesión", "Una psicóloga habla con un paciente", [
      ["f", "Frau Ott", "Ihr Perfektionismus macht Sie müde. Sie müssen sich abgrenzen.", "Su perfeccionismo lo cansa. Tiene que poner límites."],
      ["m", "Herr Frei", "Ich weiß, aber das fällt mir schwer. Ich muss das Erlebnis erst verarbeiten.", "Lo sé, pero me cuesta. Primero tengo que procesar la experiencia."],
      ["f", "Frau Ott", "Selbstreflexion hilft dabei. Man kann an Krisen wachsen.", "La autorreflexión ayuda en eso. Se puede crecer con las crisis."],
      ["m", "Herr Frei", "Dann muss ich wohl über meinen Schatten springen.", "Entonces tendré que superar mis propios límites."],
    ], [
      ch("¿Qué cansa al paciente?", ["Su perfeccionismo", "Su trabajo", "El tráfico", "El clima"], "«Perfektionismus macht Sie müde»"),
      ch("¿Qué debe hacer?", ["Poner límites", "Viajar", "Mudarse", "Dormir más"], "«sich abgrenzen»"),
      tf("La psicóloga dice que no se puede crecer con las crisis.", false, "«an Krisen wachsen»"),
    ], ["Estas expresiones son útiles para hablar de uno mismo con precisión en un examen oral."], []),
  ], "Sos un/a psicólogo/a alemán/a. Tratás de usted al usuario. Le preguntás cómo maneja el estrés y qué estrategias usa, con vocabulario como Resilienz o Achtsamkeit, y le corregís con paciencia.", "Guten Tag! Was belastet Sie zurzeit am meisten? Welche Bewältigungsstrategie nutzen Sie?", "¡Buen día! ¿Qué lo agobia más ahora? ¿Qué estrategia de afrontamiento usa?"),
];

const R: Record<string, Lesson> = {
  "kunst-c1": reading("Warum Kunst Räume verändert", "Leer un texto sobre arte y arquitectura.", [], [], "Kunst und Baukultur",
    ["Wer eine Ausstellung besucht, achtet meist auf das einzelne Exponat. Der Kunstkritiker dagegen fragt, wie die Bildkomposition die Wirkung steuert und welche Schaffensphase des Künstlers sich im Pinselstrich zeigt. Bei der Vernissage werden diese Fragen oft zum ersten Mal öffentlich diskutiert.", "Ähnliches gilt für Gebäude. Ein Bauwerk wird nicht nur nach seinem Grundriss beurteilt, sondern auch nach seinem Baustil und seiner Rolle für die Stadt. Viele Wahrzeichen müssen aufwendig restauriert werden, und die Denkmalpflege entscheidet, wie weit man dabei gehen darf."],
    ["Quien visita una muestra suele fijarse en cada pieza expuesta. El crítico de arte, en cambio, pregunta cómo la composición dirige el efecto y qué período creativo del artista se muestra en la pincelada. En la inauguración estas preguntas suelen discutirse públicamente por primera vez.", "Algo similar vale para los edificios. Una obra arquitectónica no se juzga solo por su planta, sino también por su estilo y su papel para la ciudad. Muchos símbolos deben restaurarse con gran esfuerzo, y la conservación del patrimonio decide hasta dónde se puede llegar."],
    [{ type: "choice", q: "¿Qué pregunta el crítico de arte?", options: ["Cómo la composición dirige el efecto", "Cuánto cuesta la entrada", "Cuántos visitantes hay", "Quién pagó la muestra"], answer: "Cómo la composición dirige el efecto", why: "«wie die Bildkomposition die Wirkung steuert»" },
     { type: "choice", q: "¿Dónde se discuten estas preguntas por primera vez?", options: ["En la inauguración", "En casa", "En la escuela", "En el tren"], answer: "En la inauguración", why: "«Bei der Vernissage»" },
     { type: "choice", q: "¿Quién decide cuánto se puede restaurar?", options: ["La conservación del patrimonio", "El turista", "El pintor", "El vecino"], answer: "La conservación del patrimonio", why: "«die Denkmalpflege entscheidet»" },
     { type: "tf", q: "Un edificio se juzga solo por su planta.", answer: false, why: "«nicht nur nach seinem Grundriss»" },
     { type: "tf", q: "La pincelada puede mostrar un período creativo.", answer: true, why: "«Schaffensphase … im Pinselstrich»" },
     { type: "tf", q: "Los símbolos de ciudades nunca se restauran.", answer: false, why: "«müssen aufwendig restauriert werden»" }]),
  "recht-c1": reading("Wie ein Prozess abläuft", "Leer un texto sobre un proceso judicial.", [], [], "Vom Streit zum Urteil",
    ["Wer sich ungerecht behandelt fühlt, kann Klage erheben. Dann prüft das Gericht die Rechtsgrundlage und die Beweislast. Der Kläger muss zeigen, dass ein Schaden entstanden ist, und kann Schadenersatz fordern. Wichtige Hinweise liefern oft die Zeugenaussage und andere Beweise.", "Nach dem Urteil kann die unterlegene Seite Berufung einlegen. In besonders ernsten Fällen bleibt auch eine Verfassungsbeschwerde. Die Richter sollen unabhängig Recht sprechen, und niemand darf gegen das Gesetz verstoßen, ohne Folgen zu tragen."],
    ["Quien se siente tratado injustamente puede presentar una demanda. Entonces el tribunal examina la base legal y la carga de la prueba. El demandante debe mostrar que se produjo un daño y puede reclamar una indemnización. Indicios importantes los dan a menudo el testimonio y otras pruebas.", "Tras la sentencia, la parte perdedora puede apelar. En casos especialmente graves queda también un recurso de amparo. Los jueces deben impartir justicia de forma independiente, y nadie debe infringir la ley sin asumir las consecuencias."],
    [{ type: "choice", q: "¿Qué examina el tribunal primero?", options: ["La base legal y la carga de la prueba", "El precio del juicio", "La ropa del acusado", "La opinión pública"], answer: "La base legal y la carga de la prueba", why: "«prüft das Gericht die Rechtsgrundlage und die Beweislast»" },
     { type: "choice", q: "¿Qué puede hacer la parte perdedora?", options: ["Apelar", "Pagar", "Callar", "Huir"], answer: "Apelar", why: "«Berufung einlegen»" },
     { type: "choice", q: "¿Qué puede reclamar el demandante?", options: ["Una indemnización", "Un viaje", "Un premio", "Un cargo"], answer: "Una indemnización", why: "«Schadenersatz fordern»" },
     { type: "tf", q: "El demandante debe mostrar que hubo un daño.", answer: true, why: "«dass ein Schaden entstanden ist»" },
     { type: "tf", q: "Los jueces deben depender del gobierno.", answer: false, why: "«unabhängig Recht sprechen»" },
     { type: "tf", q: "Infringir la ley no tiene consecuencias.", answer: false, why: "«ohne Folgen zu tragen»" }]),
  "sprache-c1": reading("Wie Sprachen sich verändern", "Leer un texto sobre cambio lingüístico.", [], [], "Sprache lebt",
    ["Der Sprachwandel ist ein natürlicher Prozess. Neue Lehnwörter und Anglizismen kommen ständig dazu, und der Fachjargon verbreitet sich über das Internet. Gleichzeitig verschwindet in manchen Regionen die Mundart, weil immer mehr Kinder zweisprachig oder in der Standardsprache aufwachsen.", "Die Sprachpolitik versucht, kleine Sprachen zu schützen, die auszusterben drohen. Eine Rechtschreibreform kann die Schreibweise vereinfachen, doch das Sprachgefühl der Sprecher ändert sich oft langsamer als die Regeln. Auch neue Wortschöpfungen zeigen, wie lebendig eine Muttersprache bleibt."],
    ["El cambio lingüístico es un proceso natural. Constantemente se suman nuevos préstamos y anglicismos, y la jerga técnica se difunde por internet. Al mismo tiempo, en algunas regiones desaparece el habla regional porque cada vez más chicos crecen bilingües o en la lengua estándar.", "La política lingüística intenta proteger lenguas pequeñas que están en riesgo de extinguirse. Una reforma ortográfica puede simplificar la escritura, pero el sentido del idioma de los hablantes cambia a menudo más lento que las reglas. También las nuevas creaciones de palabras muestran lo viva que sigue una lengua materna."],
    [{ type: "choice", q: "¿Cómo se difunde la jerga técnica?", options: ["Por internet", "Por correo", "Por radio", "Por tren"], answer: "Por internet", why: "«über das Internet»" },
     { type: "choice", q: "¿Por qué desaparece el habla regional?", options: ["Más chicos crecen bilingües o en el estándar", "Hay menos escuelas", "Hace más calor", "Hay más tránsito"], answer: "Más chicos crecen bilingües o en el estándar", why: "«zweisprachig oder in der Standardsprache»" },
     { type: "choice", q: "¿Qué intenta proteger la política lingüística?", options: ["Lenguas pequeñas", "Grandes empresas", "El turismo", "Los bosques"], answer: "Lenguas pequeñas", why: "«kleine Sprachen zu schützen»" },
     { type: "tf", q: "El sentido del idioma cambia más rápido que las reglas.", answer: false, why: "«ändert sich oft langsamer»" },
     { type: "tf", q: "El cambio lingüístico es un proceso natural.", answer: true, why: "«natürlicher Prozess»" },
     { type: "tf", q: "Las nuevas creaciones de palabras muestran que la lengua está viva.", answer: true, why: "«wie lebendig»" }]),
  "psychologie-c1": reading("Stark durch Krisen", "Leer un texto sobre resiliencia.", [], [], "Resilienz im Alltag",
    ["Viele Menschen kennen den Stressor Zeitdruck. Wer ein stabiles Selbstwertgefühl hat und eine gute Bewältigungsstrategie, übersteht solche Phasen besser. Man nennt diese innere Stärke Resilienz. Auch Achtsamkeit kann helfen, weil sie Gedanken aus dem Unterbewusstsein sichtbar macht.", "Ein Hindernis ist oft der Perfektionismus. Er verlangt mehr, als man leisten kann. Mit Selbstreflexion lernt man, sich abzugrenzen und manchmal über den eigenen Schatten zu springen. Wer Erlebnisse verarbeitet, kann an Krisen wachsen."],
    ["Muchas personas conocen la presión del tiempo como factor de estrés. Quien tiene una autoestima estable y una buena estrategia de afrontamiento supera mejor esas fases. Esa fuerza interior se llama resiliencia. También la atención plena puede ayudar, porque hace visibles pensamientos del subconsciente.", "Un obstáculo es a menudo el perfeccionismo. Exige más de lo que uno puede rendir. Con autorreflexión se aprende a poner límites y a veces a superar los propios límites. Quien procesa sus experiencias puede crecer con las crisis."],
    [{ type: "choice", q: "¿Qué se llama resiliencia?", options: ["La fuerza interior para superar fases duras", "Un deporte", "Un medicamento", "Un trabajo"], answer: "La fuerza interior para superar fases duras", why: "«innere Stärke Resilienz»" },
     { type: "choice", q: "¿Qué obstáculo se menciona?", options: ["El perfeccionismo", "El dinero", "El clima", "El tráfico"], answer: "El perfeccionismo", why: "«Hindernis … Perfektionismus»" },
     { type: "choice", q: "¿Qué hace visible la atención plena?", options: ["Pensamientos del subconsciente", "Deudas", "Ruidos", "Colores"], answer: "Pensamientos del subconsciente", why: "«Gedanken aus dem Unterbewusstsein»" },
     { type: "tf", q: "El perfeccionismo exige menos de lo que se puede rendir.", answer: false, why: "«mehr, als man leisten kann»" },
     { type: "tf", q: "Con autorreflexión se aprende a poner límites.", answer: true, why: "«sich abzugrenzen»" },
     { type: "tf", q: "Se puede crecer con las crisis.", answer: true, why: "«an Krisen wachsen»" }]),
};

const P: Record<string, Lesson> = {
  "kunst-c1": practice("arte y arquitectura", "Repasar el vocabulario de arte con frases nuevas.", [
    pcz("Die ___ lenkt den Blick auf den Hintergrund des Gemäldes.", "La composición dirige la mirada al fondo de la pintura.", ["Bildkomposition", "Vernissage", "Schaffensphase", "Wahrzeichen"], "Bildkomposition", "Estructura visual."),
    pcz("Der ___ eines Hauses zeigt die Anordnung der Zimmer.", "La planta de una casa muestra la disposición de los cuartos.", ["Grundriss", "Pinselstrich", "Kunstkritiker", "Exponat"], "Grundriss", "Plano."),
    pcz("Die alte Brücke soll sorgfältig ___ werden.", "El viejo puente debe restaurarse con cuidado.", ["restauriert", "gemalt", "gelesen", "gegessen"], "restauriert", "Verbo pasivo."),
    qz("¿Qué significa «das Wahrzeichen»?", ["símbolo de una ciudad", "plano de una casa", "cuadro viejo", "crítica de arte"], "símbolo de una ciudad", "Monumento representativo."),
    { kind: "build", es: "La conservación del patrimonio protege viejos edificios", answer: "Die Denkmalpflege schützt alte Gebäude", extra: ["Vernissage", "schützen", "neue"] },
    { kind: "write", es: "Decí que la composición dirige la mirada al centro.", references: ["Die Bildkomposition lenkt den Blick auf die Mitte", "Die Bildkomposition lenkt den Blick zur Mitte"] },
    { kind: "dictation", de: "Zur Vernissage kamen mehr als hundert Gäste", es: "A la inauguración vinieron más de cien invitados" },
    { kind: "speak", de: "Der Baustil der Kirche ist gotisch", es: "El estilo arquitectónico de la iglesia es gótico" },
  ], "En una galería", "Dos visitantes charlan", [
    ["f", "Frau Aydin", "Die Bildkomposition ist sehr streng. Man sieht die Schaffensphase des Malers.", "La composición es muy rigurosa. Se ve el período creativo del pintor."],
    ["m", "Herr Dahl", "Das Exponat im Eingang ist mein Favorit. Es ist ein Wahrzeichen der Sammlung.", "La pieza expuesta de la entrada es mi favorita. Es un símbolo de la colección."],
    ["f", "Frau Aydin", "Der Kunstkritiker nennt es sogar das beste Werk der Vernissage.", "El crítico de arte lo llama incluso la mejor obra de la inauguración."],
    ["m", "Herr Dahl", "Dann müssen wir die Denkmalpflege fragen, ob man es restaurieren darf.", "Entonces tenemos que preguntar a la conservación del patrimonio si se puede restaurar."],
  ], [
    ch("¿Cómo es la composición?", ["Muy rigurosa", "Muy suave", "Confusa", "Vacía"], "«sehr streng»"),
    ch("¿Cuál es la obra favorita de Herr Dahl?", ["La pieza de la entrada", "El cuadro grande", "El autorretrato", "La escultura"], "«Exponat im Eingang»"),
    tf("El crítico no opinó sobre la obra.", false, "«nennt es sogar das beste Werk»"),
  ]),
  "recht-c1": practice("derecho", "Repasar el vocabulario jurídico con frases nuevas.", [
    pcz("Wer gegen das Gesetz ___, kann bestraft werden.", "Quien infringe la ley puede ser castigado.", ["verstößt", "erhebt", "legt", "fordert"], "verstößt", "Verbo."),
    pcz("Der ___ verlangt Entschädigung für den Unfall.", "El demandante exige indemnización por el accidente.", ["Kläger", "Freispruch", "Richter", "Zeuge"], "Kläger", "Quien demanda."),
    pcz("Gegen das Urteil legte sie ___ ein.", "Contra la sentencia presentó apelación.", ["Berufung", "Klage", "Rechtsgrundlage", "Zeugenaussage"], "Berufung", "Instancia superior."),
    qz("¿Qué significa «der Schadenersatz»?", ["indemnización por daños", "castigo", "juicio", "absolución"], "indemnización por daños", "Dinero por un daño."),
    { kind: "build", es: "Los jueces deben impartir justicia de manera independiente", answer: "Die Richter müssen unabhängig Recht sprechen", extra: ["Kläger", "dürfen", "abhängig"] },
    { kind: "write", es: "Decí que la carga de la prueba recae en el demandante.", references: ["Die Beweislast liegt beim Kläger", "Die Beweislast liegt bei dem Kläger"] },
    { kind: "dictation", de: "Die Zeugenaussage entlastet den Angeklagten", es: "El testimonio favorece al acusado" },
    { kind: "speak", de: "Er will gegen die Firma Klage erheben", es: "Quiere presentar una demanda contra la empresa" },
  ], "En el tribunal", "Dos juristas hablan de un caso", [
    ["f", "Frau Beck", "Der Kläger will Klage erheben, weil die Firma gegen das Gesetz verstoßen hat.", "El demandante quiere presentar una demanda porque la empresa infringió la ley."],
    ["m", "Herr Neumann", "Dann liegt die Beweislast bei ihm. Die Zeugenaussage wird entscheiden.", "Entonces la carga de la prueba recae en él. El testimonio decidirá."],
    ["f", "Frau Beck", "Und wenn er verliert, kann er Berufung einlegen.", "Y si pierde, puede apelar."],
    ["m", "Herr Neumann", "Ja, aber Schadenersatz bekommt er nur bei einem klaren Urteil.", "Sí, pero la indemnización la recibe solo con una sentencia clara."],
  ], [
    ch("¿Por qué quiere demandar?", ["La empresa infringió la ley", "Perdió dinero en el casino", "Su vecino se mudó", "Lo despidieron por error"], "«gegen das Gesetz verstoßen»"),
    ch("¿Qué decidirá?", ["El testimonio", "El clima", "La prensa", "El precio"], "«Zeugenaussage»"),
    tf("Con una pérdida el demandante no puede apelar.", false, "«Berufung einlegen»"),
  ]),
  "sprache-c1": practice("lengua y sociedad", "Repasar el vocabulario de lengua con frases nuevas.", [
    pcz("Der ___ verändert die Sprache langsam, aber stetig.", "El cambio lingüístico modifica la lengua lento pero constante.", ["Sprachwandel", "Fachjargon", "Lehnwort", "Mundart"], "Sprachwandel", "Evolución."),
    pcz("___ sind Wörter aus dem Englischen.", "Los anglicismos son palabras del inglés.", ["Anglizismen", "Mundarten", "Strophen", "Gattungen"], "Anglizismen", "Palabras inglesas."),
    pcz("Manche Sprachen drohen ___.", "Algunas lenguas están en riesgo de extinguirse.", ["auszusterben", "aufzuwachen", "einzukaufen", "abzusagen"], "auszusterben", "Desaparecer."),
    qz("¿Qué significa «zweisprachig»?", ["bilingüe", "mudo", "plurilingüe", "extranjero"], "bilingüe", "Dos idiomas."),
    { kind: "build", es: "La política lingüística decide sobre materias escolares", answer: "Die Sprachpolitik entscheidet über Schulfächer", extra: ["Mundart", "entscheiden", "Ämter"] },
    { kind: "write", es: "Decí que su lengua materna es el español.", references: ["Seine Muttersprache ist Spanisch", "Ihre Muttersprache ist Spanisch"] },
    { kind: "dictation", de: "Die Rechtschreibreform brachte neue Regeln für ß", es: "La reforma ortográfica trajo nuevas reglas para la ß" },
    { kind: "speak", de: "Ein gutes Sprachgefühl erkennt falsche Satzmelodien sofort", es: "Un buen sentido del idioma reconoce enseguida entonaciones falsas" },
  ], "En una charla", "Dos amigos hablan de dialectos", [
    ["f", "Frau Roth", "In unserem Dorf spricht man noch Mundart. Aber die Kinder wachsen zweisprachig auf.", "En nuestro pueblo se habla todavía el habla regional. Pero los chicos crecen bilingües."],
    ["m", "Herr Hahn", "Der Sprachwandel ist eben unaufhaltsam. Viele Anglizismen kommen dazu.", "El cambio lingüístico es imparable. Se suman muchos anglicismos."],
    ["f", "Frau Roth", "Die Sprachpolitik sollte kleine Sprachen schützen.", "La política lingüística debería proteger las lenguas pequeñas."],
    ["m", "Herr Hahn", "Sonst drohen sie auszusterben.", "Si no, están en riesgo de extinguirse."],
  ], [
    ch("¿Qué se habla todavía en el pueblo?", ["El habla regional", "Inglés", "Latín", "Francés"], "«noch Mundart»"),
    ch("¿Qué debería hacer la política lingüística?", ["Proteger lenguas pequeñas", "Prohibir dialectos", "Cerrar escuelas", "Vender libros"], "«kleine Sprachen schützen»"),
    tf("Herr Hahn cree que el cambio lingüístico se puede detener.", false, "«unaufhaltsam»"),
  ]),
  "psychologie-c1": practice("psicología", "Repasar el vocabulario de psicología con frases nuevas.", [
    pcz("Mit ___ übersteht man auch schwere Zeiten besser.", "Con resiliencia se superan mejor incluso tiempos duros.", ["Resilienz", "Stressor", "Perfektionismus", "Unterbewusstsein"], "Resilienz", "Fuerza interior."),
    pcz("Ein starker ___ lässt kaum Fehler zu.", "Un perfeccionismo muy marcado casi no admite errores.", ["Perfektionismus", "Selbstwertgefühl", "Resilienz", "Stressor"], "Perfektionismus", "Querer perfección."),
    pcz("Wer Stress nicht ___ kann, wird auf Dauer krank.", "Quien no puede procesar el estrés se enferma a la larga.", ["verarbeiten", "wachsen", "springen", "abgrenzen"], "verarbeiten", "Elaborar."),
    qz("¿Qué significa «sich abgrenzen»?", ["poner límites", "crecer", "dormir", "viajar"], "poner límites", "Decir que no."),
    { kind: "build", es: "Muchas personas pueden crecer con las crisis", answer: "Viele Menschen können an Krisen wachsen", extra: ["Stressor", "kann", "springen"] },
    { kind: "write", es: "Decí que la atención plena ayuda a quedarse en el momento.", references: ["Achtsamkeit hilft, im Moment zu bleiben", "Achtsamkeit hilft, im Hier und Jetzt zu bleiben"] },
    { kind: "dictation", de: "Ein stabiles Selbstwertgefühl schützt vor Kritik", es: "Una autoestima estable protege de las críticas" },
    { kind: "speak", de: "Manchmal muss man über seinen Schatten springen", es: "A veces hay que superar los propios límites" },
  ], "En una consulta", "Una paciente habla con su psicólogo", [
    ["f", "Frau Aydin", "Ich leide unter Perfektionismus. Ich kann mich schlecht abgrenzen.", "Sufro de perfeccionismo. Me cuesta poner límites."],
    ["m", "Herr Brandt", "Selbstreflexion und Achtsamkeit können helfen.", "La autorreflexión y la atención plena pueden ayudar."],
    ["f", "Frau Aydin", "Ich muss wohl über meinen Schatten springen.", "Supongo que tengo que superar mis propios límites."],
    ["m", "Herr Brandt", "Genau. So können Sie an der Krise wachsen.", "Exacto. Así puede crecer con la crisis."],
  ], [
    ch("¿De qué sufre la paciente?", ["De perfeccionismo", "De insomnio", "De dolor de cabeza", "De miedo a volar"], "«Perfektionismus»"),
    ch("¿Qué le recomienda el psicólogo?", ["Autorreflexión y atención plena", "Más trabajo", "Viajar", "Dormir más"], "«Selbstreflexion und Achtsamkeit»"),
    tf("El psicólogo cree que no se puede crecer con la crisis.", false, "«an der Krise wachsen»"),
  ]),
};

const L: Record<string, Lesson> = {
  "kunst-c1": listening("una visita a una muestra", "Seguir una visita larga a una muestra y un edificio.", "Una visita guiada", "Una guía y un visitante conversan", [
    ["f", "Frau Lenz", "Willkommen zur Führung. Heute sehen wir die Ausstellung und das alte Bauwerk daneben.", "Bienvenido a la visita guiada. Hoy vemos la muestra y la antigua obra arquitectónica al lado."],
    ["m", "Herr Brandt", "Danke. Ich interessiere mich vor allem für die Bildkomposition und den Pinselstrich.", "Gracias. Me interesa sobre todo la composición y la pincelada."],
    ["f", "Frau Lenz", "Dann beginnen wir mit dem ersten Exponat. Es stammt aus der späten Schaffensphase des Künstlers.", "Entonces empezamos con la primera pieza. Es del período creativo tardío del artista."],
    ["m", "Herr Brandt", "Der Pinselstrich wirkt sehr frei. War das eine Absicht?", "La pincelada parece muy libre. ¿Fue intencional?"],
    ["f", "Frau Lenz", "Ja, der Kunstkritiker nannte ihn mutig. Die Vernissage war ein großer Erfolg.", "Sí, el crítico de arte lo llamó audaz. La inauguración fue un gran éxito."],
    ["m", "Herr Brandt", "Und das Gebäude? Welcher Baustil ist das?", "¿Y el edificio? ¿Qué estilo arquitectónico es?"],
    ["f", "Frau Lenz", "Gotik. Der Grundriss ist ein Kreuz, wie bei vielen Kirchen.", "Gótico. La planta es una cruz, como en muchas iglesias."],
    ["m", "Herr Brandt", "Wird es gerade restauriert? Ich sehe ein Gerüst.", "¿Lo están restaurando ahora? Veo un andamio."],
    ["f", "Frau Lenz", "Ja, die Denkmalpflege prüft jeden Stein. Das dauert Jahre.", "Sí, la conservación del patrimonio revisa cada piedra. Lleva años."],
    ["m", "Herr Brandt", "Der Turm ist ja das Wahrzeichen der Stadt. Man darf ihn nicht beschädigen.", "La torre es el símbolo de la ciudad. No se debe dañar."],
    ["f", "Frau Lenz", "Genau. Deshalb arbeiten Fachleute sehr vorsichtig.", "Exacto. Por eso los especialistas trabajan con mucho cuidado."],
    ["m", "Herr Brandt", "Vielen Dank. Das war eine sehr interessante Führung.", "Muchas gracias. Fue una visita muy interesante."],
  ], [
    ch("¿Qué le interesa al visitante?", ["La composición y la pincelada", "El precio", "El jardín", "La tienda"], "«Bildkomposition und den Pinselstrich»"),
    ch("¿Qué estilo tiene el edificio?", ["Gótico", "Barroco", "Moderno", "Romano"], "«Gotik»"),
    ch("¿Qué forma tiene la planta?", ["Una cruz", "Un círculo", "Un cuadrado", "Un triángulo"], "«Kreuz»"),
    ch("¿Quién revisa cada piedra?", ["La conservación del patrimonio", "El visitante", "El pintor", "El crítico"], "«Denkmalpflege»"),
    tf("La inauguración fue un fracaso.", false, "«großer Erfolg»"),
    tf("La torre es el símbolo de la ciudad.", true, "«Wahrzeichen der Stadt»"),
  ]),
  "recht-c1": listening("una consulta jurídica larga", "Seguir una consulta legal larga.", "En la oficina de la abogada", "Una abogada y su cliente hablan", [
    ["m", "Herr Said", "Guten Tag, Frau Keller. Ich möchte gegen meinen Vermieter Klage erheben.", "Buen día, señora Keller. Quisiera presentar una demanda contra mi propietario."],
    ["f", "Frau Keller", "Guten Tag. Erzählen Sie bitte, was passiert ist.", "Buen día. Cuénteme por favor qué pasó."],
    ["m", "Herr Said", "Das Dach hat ein Leck. Er hat nichts repariert und gegen den Vertrag verstoßen.", "El techo tiene una filtración. No reparó nada e infringió el contrato."],
    ["f", "Frau Keller", "Gibt es Zeugen? Eine Zeugenaussage wäre sehr hilfreich.", "¿Hay testigos? Un testimonio sería muy útil."],
    ["m", "Herr Said", "Ja, meine Nachbarin hat alles gesehen. Sie hat auch Fotos gemacht.", "Sí, mi vecina vio todo. También sacó fotos."],
    ["f", "Frau Keller", "Gut. Die Beweislast liegt bei Ihnen als Kläger, aber die Fotos helfen.", "Bien. La carga de la prueba recae en usted como demandante, pero las fotos ayudan."],
    ["m", "Herr Said", "Kann ich Schadenersatz fordern? Mein Sofa ist nass geworden.", "¿Puedo reclamar una indemnización? Mi sofá se mojó."],
    ["f", "Frau Keller", "Ja, die Rechtsgrundlage dafür steht im Mietrecht.", "Sí, la base legal para eso está en el derecho de alquileres."],
    ["m", "Herr Said", "Und wenn das Gericht gegen mich entscheidet?", "¿Y si el tribunal decide en mi contra?"],
    ["f", "Frau Keller", "Dann können wir Berufung einlegen. Bei einer Grundrechtsverletzung bleibt auch eine Verfassungsbeschwerde.", "Entonces podemos apelar. Ante una violación de derechos fundamentales queda también un recurso de amparo."],
    ["m", "Herr Said", "Gut, dann machen wir das. Wie lange dauert ein Verfahren?", "Bien, entonces lo hacemos. ¿Cuánto dura un proceso?"],
    ["f", "Frau Keller", "Etwa ein Jahr. Ich bereite alles vor.", "Aproximadamente un año. Yo preparo todo."],
  ], [
    ch("¿Contra quién quiere demandar?", ["Contra su propietario", "Contra su jefe", "Contra un vecino", "Contra el banco"], "«gegen meinen Vermieter»"),
    ch("¿Qué problema hay en la casa?", ["Una filtración en el techo", "Falta de agua", "Ruido", "Un robo"], "«Leck»"),
    ch("¿Quién vio todo?", ["La vecina", "Un policía", "Un amigo", "Un periodista"], "«meine Nachbarin»"),
    ch("¿Cuánto dura aproximadamente un proceso?", ["Un año", "Una semana", "Un día", "Diez años"], "«ein Jahr»"),
    tf("La carga de la prueba recae en el propietario.", false, "«bei Ihnen als Kläger»"),
    tf("Si el tribunal decide en contra, se puede apelar.", true, "«Berufung einlegen»"),
  ]),
  "sprache-c1": listening("una charla larga sobre lengua", "Seguir una charla larga sobre la lengua y sus cambios.", "Una charla sobre idiomas", "Una lingüista y un estudiante hablan", [
    ["f", "Frau Ibsen", "Heute sprechen wir über den Sprachwandel. Was fällt Ihnen dazu ein?", "Hoy hablamos del cambio lingüístico. ¿Qué se le ocurre?"],
    ["m", "Herr Dahl", "Vor allem die vielen Anglizismen. Ich höre sie überall.", "Sobre todo los muchos anglicismos. Los oigo en todas partes."],
    ["f", "Frau Ibsen", "Richtig. Aber das war schon immer so. Viele Lehnwörter sind sehr alt.", "Correcto. Pero siempre fue así. Muchos préstamos son muy antiguos."],
    ["m", "Herr Dahl", "Und was ist mit der Mundart? In meinem Dorf spricht kaum noch jemand so.", "¿Y qué pasa con el habla regional? En mi pueblo casi nadie la habla ya."],
    ["f", "Frau Ibsen", "Das ist leider typisch. Manche Dialekte drohen auszusterben.", "Eso es lamentablemente típico. Algunos dialectos están en riesgo de extinguirse."],
    ["m", "Herr Dahl", "Kann die Sprachpolitik etwas dagegen tun?", "¿Puede la política lingüística hacer algo contra eso?"],
    ["f", "Frau Ibsen", "Ja, durch Schulen und Medien. Aber auch Familien spielen eine große Rolle.", "Sí, a través de escuelas y medios. Pero también las familias juegan un gran papel."],
    ["m", "Herr Dahl", "Meine Kinder wachsen zweisprachig auf. Das scheint ihnen zu helfen.", "Mis hijos crecen bilingües. Eso parece ayudarles."],
    ["f", "Frau Ibsen", "Natürlich. Ein gutes Sprachgefühl entsteht in beiden Sprachen.", "Por supuesto. Un buen sentido del idioma surge en ambas lenguas."],
    ["m", "Herr Dahl", "Und was ist mit dem Fachjargon? Er verwirrt mich oft.", "¿Y qué pasa con la jerga técnica? Muchas veces me confunde."],
    ["f", "Frau Ibsen", "Das ist normal. Neue Wortschöpfungen kommen ständig dazu.", "Es normal. Constantemente se suman nuevas creaciones de palabras."],
    ["m", "Herr Dahl", "Vielen Dank, das war sehr aufschlussreich.", "Muchas gracias, fue muy esclarecedor."],
  ], [
    ch("¿Qué oye Herr Dahl en todas partes?", ["Anglicismos", "Dialectos", "Latín", "Canciones"], "«Anglizismen»"),
    ch("¿Qué pasa con el habla regional en su pueblo?", ["Casi nadie la habla", "Se enseña en la escuela", "Es obligatoria", "Es nueva"], "«kaum noch jemand»"),
    ch("¿Cómo crecen sus hijos?", ["Bilingües", "Monolingües", "En francés", "Sin lenguaje"], "«zweisprachig»"),
    ch("¿Qué confunde a Herr Dahl?", ["La jerga técnica", "El tiempo", "La música", "El tráfico"], "«Fachjargon»"),
    tf("Según Frau Ibsen, los préstamos siempre existieron.", true, "«schon immer so»"),
    tf("Frau Ibsen opina que la política lingüística no puede hacer nada.", false, "«durch Schulen und Medien»"),
  ]),
  "psychologie-c1": listening("una sesión larga", "Seguir una sesión larga con un psicólogo.", "En el consultorio", "Un psicólogo y una paciente hablan", [
    ["m", "Herr Brandt", "Guten Tag, Frau Aydin. Wie geht es Ihnen heute?", "Buen día, señora Aydin. ¿Cómo está hoy?"],
    ["f", "Frau Aydin", "Nicht gut. Der Stressor in der Arbeit wird immer größer.", "Mal. El factor de estrés en el trabajo es cada vez mayor."],
    ["m", "Herr Brandt", "Welche Bewältigungsstrategie haben Sie bisher versucht?", "¿Qué estrategia de afrontamiento ha intentado hasta ahora?"],
    ["f", "Frau Aydin", "Sport und Achtsamkeit. Aber mein Perfektionismus macht alles schwer.", "Deporte y atención plena. Pero mi perfeccionismo lo complica todo."],
    ["m", "Herr Brandt", "Das verstehe ich. Sie müssen lernen, sich abzugrenzen.", "Lo entiendo. Tiene que aprender a poner límites."],
    ["f", "Frau Aydin", "Aber das fällt mir schwer. Ich verarbeite Konflikte sehr langsam.", "Pero me cuesta. Proceso los conflictos muy lento."],
    ["m", "Herr Brandt", "Selbstreflexion kann Ihnen helfen. Notieren Sie abends, was Sie belastet.", "La autorreflexión puede ayudarle. Anote por la noche qué le pesa."],
    ["f", "Frau Aydin", "Und wenn mein Selbstwertgefühl leidet?", "¿Y si mi autoestima sufre?"],
    ["m", "Herr Brandt", "Dann hilft Resilienz. Man kann sie trainieren.", "Entonces ayuda la resiliencia. Se puede entrenar."],
    ["f", "Frau Aydin", "Ich muss wohl über meinen Schatten springen.", "Supongo que tengo que superar mis propios límites."],
    ["m", "Herr Brandt", "Genau. Viele Menschen können an Krisen wachsen.", "Exacto. Muchas personas pueden crecer con las crisis."],
    ["f", "Frau Aydin", "Das macht mir Mut. Danke, Herr Brandt.", "Eso me da ánimo. Gracias, señor Brandt."],
  ], [
    ch("¿Qué crece en el trabajo?", ["El factor de estrés", "El sueldo", "El equipo", "La oficina"], "«Stressor … wird immer größer»"),
    ch("¿Qué hace la paciente para afrontarlo?", ["Deporte y atención plena", "Viaja", "Duerme mucho", "Toma café"], "«Sport und Achtsamkeit»"),
    ch("¿Qué le sugiere anotar?", ["Qué la afecta", "Qué come", "Qué compra", "Qué lee"], "«was Sie belastet»"),
    ch("¿Qué se puede entrenar según el psicólogo?", ["La resiliencia", "La altura", "La memoria de números", "La velocidad"], "«Resilienz. Man kann sie trainieren»"),
    tf("La paciente procesa los conflictos rápido.", false, "«sehr langsam»"),
    tf("El psicólogo dice que se puede crecer con las crisis.", true, "«an Krisen wachsen»"),
  ]),
};

const T: Record<string, Lesson> = {
  "kunst-c1": thema("el mundo del arte", "🎭", "Sumar palabras del mundo del arte y de la conservación.", ["Los medios culturales usan estas palabras con frecuencia."], ["Mundo del arte."], [
    w("der Denkmalschutz", "la protección de monumentos", "🏛️", "Der Denkmalschutz verbietet Änderungen an der Fassade.", "La protección de monumentos prohíbe cambios en la fachada."),
    w("die Schirmherrschaft", "el patrocinio de honor", "🎗️", "Die Schirmherrschaft der Ausstellung übernimmt der Bürgermeister.", "El patrocinio de honor de la muestra lo asume el intendente."),
    w("der Kurator", "el curador", "🧑‍🎨", "Der Kurator wählt die Werke für die Ausstellung aus.", "El curador elige las obras para la muestra.", "Femenino: die Kuratorin."),
    w("die Bauweise", "el método constructivo", "🧱", "Die Bauweise des Hauses ist sehr traditionell.", "El método constructivo de la casa es muy tradicional."),
    w("die Installation", "la instalación artística", "💡", "Die Installation füllt den ganzen Raum aus.", "La instalación artística llena todo el espacio."),
  ], [
    cz("Der ___ wählt die Werke für eine Ausstellung aus.", "El curador elige las obras para una muestra.", ["Kurator", "Denkmalschutz", "Schirmherrschaft", "Bauweise"], "Kurator", "Responsable de la selección."),
    cz("Der ___ verbietet, dass man an der Fassade etwas verändert.", "La protección de monumentos prohíbe que se cambie algo en la fachada.", ["Denkmalschutz", "Kurator", "Installation", "Bauweise"], "Denkmalschutz", "Ley de conservación."),
    cz("Die ___ füllt den ganzen Raum aus und fordert die Besucher heraus.", "La instalación artística llena todo el espacio y desafía a los visitantes.", ["Installation", "Bauweise", "Schirmherrschaft", "Kurator"], "Installation", "Obra espacial."),
    { kind: "build", es: "El curador elige las obras", answer: "Der Kurator wählt die Werke aus", extra: ["Denkmalschutz", "Die", "wählen"] },
    { kind: "write", es: "Decí que el método constructivo de la casa es tradicional.", references: ["Die Bauweise des Hauses ist sehr traditionell", "Die Bauweise des Hauses ist traditionell"] },
  ], "En la sala de muestras", "Dos curadores conversan", [
    ["f", "Frau Dietz", "Der Kurator hat die Installation sehr mutig gestaltet.", "El curador diseñó la instalación artística con mucha audacia."],
    ["m", "Herr Roth", "Der Denkmalschutz erlaubt hier kaum Änderungen. Die Bauweise ist historisch.", "La protección de monumentos casi no permite cambios acá. El método constructivo es histórico."],
    ["f", "Frau Dietz", "Die Schirmherrschaft übernimmt die Stadt.", "El patrocinio de honor lo asume la ciudad."],
  ], [
    ch("¿Quién diseñó la instalación?", ["El curador", "El alcalde", "El visitante", "El crítico"], "«Der Kurator hat die Installation»"),
    ch("¿Qué limita los cambios?", ["La protección de monumentos", "El presupuesto", "El tiempo", "El clima"], "«Der Denkmalschutz erlaubt hier kaum Änderungen»"),
    tf("La ciudad asume el patrocinio de honor.", true, "«Schirmherrschaft übernimmt die Stadt»"),
  ]),
  "recht-c1": thema("la sala de audiencias", "👨‍⚖️", "Sumar palabras del tribunal.", ["En las noticias judiciales aparecen estas palabras."], ["Tribunal."], [
    w("der Gerichtssaal", "la sala de audiencias", "🏛️", "Im Gerichtssaal herrscht absolute Ruhe.", "En la sala de audiencias reina absoluta calma."),
    w("die Rechtsfrage", "la cuestión jurídica", "❓", "Die Rechtsfrage ist noch nicht geklärt.", "La cuestión jurídica todavía no está aclarada."),
    w("der Rechtsweg", "la vía judicial", "🛤️", "Er beschreitet den Rechtsweg bis zum Ende.", "Recorre la vía judicial hasta el final."),
    w("die Gerichtskosten", "las costas judiciales", "💶", "Die Gerichtskosten trägt die unterlegene Seite.", "Las costas judiciales las asume la parte perdedora."),
    w("die Mediation", "la mediación", "🤝", "Eine Mediation ist oft billiger als ein Prozess.", "Una mediación suele ser más barata que un proceso."),
  ], [
    cz("Im ___ herrscht während der Verhandlung Ruhe.", "En la sala de audiencias reina calma durante la audiencia.", ["Gerichtssaal", "Rechtsweg", "Mediation", "Gerichtskosten"], "Gerichtssaal", "Lugar del juicio."),
    cz("Eine ___ ist oft billiger und schneller als ein Prozess.", "Una mediación suele ser más barata y rápida que un proceso.", ["Mediation", "Rechtsfrage", "Rechtsweg", "Gerichtssaal"], "Mediation", "Acuerdo mediado."),
    cz("Die ___ trägt am Ende die Seite, die verliert.", "Las costas judiciales las asume al final la parte que pierde.", ["Gerichtskosten", "Mediation", "Rechtsfrage", "Gerichtssaal"], "Gerichtskosten", "Costos del juicio."),
    { kind: "build", es: "La cuestión jurídica todavía no está aclarada", answer: "Die Rechtsfrage ist noch nicht geklärt", extra: ["Mediation", "sind", "bereits"] },
    { kind: "write", es: "Decí que recorre la vía judicial hasta el final.", references: ["Er beschreitet den Rechtsweg bis zum Ende", "Er geht den Rechtsweg bis zum Ende"] },
  ], "Ante un conflicto", "Dos abogados se cruzan", [
    ["f", "Frau Beck", "Die Rechtsfrage ist noch nicht geklärt. Der Rechtsweg dauert lang.", "La cuestión jurídica todavía no está aclarada. La vía judicial es larga."],
    ["m", "Herr Neumann", "Eine Mediation wäre billiger. Die Gerichtskosten sind hoch.", "Una mediación sería más barata. Las costas judiciales son altas."],
    ["f", "Frau Beck", "Im Gerichtssaal entscheidet am Ende nur das Urteil.", "En la sala de audiencias al final decide solo la sentencia."],
  ], [
    ch("¿Qué sería más barato?", ["Una mediación", "Un juicio", "Una apelación", "Un viaje"], "«Mediation wäre billiger»"),
    ch("¿Cómo son las costas judiciales?", ["Altas", "Bajas", "Nulas", "Desconocidas"], "«Gerichtskosten sind hoch»"),
    tf("La cuestión jurídica está aclarada.", false, "«noch nicht geklärt»"),
  ]),
  "sprache-c1": thema("estudios de lengua", "📚", "Sumar palabras de lingüística y sociedad.", ["En textos sobre lengua aparecen estas palabras."], ["Lingüística."], [
    w("die Sprachbarriere", "la barrera idiomática", "🚧", "Die Sprachbarriere erschwert den Alltag im Ausland.", "La barrera idiomática dificulta la vida diaria en el exterior."),
    w("die Sprachgemeinschaft", "la comunidad lingüística", "👥", "Die Sprachgemeinschaft entscheidet, welche Wörter bleiben.", "La comunidad lingüística decide qué palabras permanecen."),
    w("der Sprachgebrauch", "el uso del idioma", "🗨️", "Der Sprachgebrauch unterscheidet sich zwischen Jung und Alt.", "El uso del idioma difiere entre jóvenes y mayores."),
    w("zitieren", "citar", "❝", "Man muss Quellen korrekt zitieren.", "Hay que citar correctamente las fuentes."),
    w("sich einbürgern", "afincarse (una palabra)", "📥", "Manche Wörter bürgern sich schnell ein.", "Algunas palabras se afincan rápido."),
  ], [
    cz("Die ___ kann Menschen im Ausland stark verunsichern.", "La barrera idiomática puede inquietar mucho a las personas en el exterior.", ["Sprachbarriere", "Sprachgemeinschaft", "Sprachgebrauch", "Wortschöpfung"], "Sprachbarriere", "Obstáculo al hablar."),
    cz("Die ___ prägt über Jahrzehnte, welche Wörter üblich werden.", "La comunidad lingüística determina durante décadas qué palabras se vuelven habituales.", ["Sprachgemeinschaft", "Sprachbarriere", "Mundart", "Lehnwort"], "Sprachgemeinschaft", "Grupo de hablantes."),
    cz("Zwischen Generationen unterscheidet sich der ___ deutlich.", "Entre generaciones el uso del idioma difiere claramente.", ["Sprachgebrauch", "Sprachwandel", "Fachjargon", "Gattung"], "Sprachgebrauch", "Cómo se habla."),
    { kind: "build", es: "Hay que citar correctamente las fuentes", answer: "Man muss Quellen korrekt zitieren", extra: ["Sprachbarriere", "kann", "falsch"] },
    { kind: "write", es: "Decí que algunas palabras se afincan rápido.", references: ["Manche Wörter bürgern sich schnell ein", "Einige Wörter bürgern sich schnell ein"] },
  ], "En una charla", "Dos estudiantes de filología hablan", [
    ["f", "Frau Roth", "Die Sprachbarriere ist im Ausland am größten. Der Sprachgebrauch ist anders.", "La barrera idiomática es más grande en el exterior. El uso del idioma es otro."],
    ["m", "Herr Hahn", "Aber die Sprachgemeinschaft entscheidet, welche Wörter sich einbürgern.", "Pero la comunidad lingüística decide qué palabras se afincan."],
    ["f", "Frau Roth", "Und man muss immer korrekt zitieren.", "Y siempre hay que citar correctamente."],
  ], [
    ch("¿Dónde es mayor la barrera idiomática?", ["En el exterior", "En casa", "En la escuela", "En el cine"], "«im Ausland»"),
    ch("¿Quién decide qué palabras se afincan?", ["La comunidad lingüística", "El gobierno", "Los turistas", "Los diarios"], "«Sprachgemeinschaft entscheidet»"),
    tf("Hay que citar con cuidado.", true, "«korrekt zitieren»"),
  ]),
  "psychologie-c1": thema("bienestar mental", "🧘", "Sumar palabras del bienestar emocional.", ["En textos de bienestar y psicología aparecen estas palabras."], ["Bienestar."], [
    w("das Nervenkostüm", "la fortaleza de nervios", "🧵", "Ein starkes Nervenkostüm hilft im Beruf.", "Una buena fortaleza de nervios ayuda en la profesión."),
    w("den Kopf freibekommen", "despejar la cabeza", "🌬️", "Beim Spaziergang kann ich den Kopf freibekommen.", "En el paseo puedo despejar la cabeza."),
    w("sich Mut machen", "darse ánimo", "💬", "Vor der Prüfung muss ich mir Mut machen.", "Antes del examen tengo que darme ánimo."),
    w("in sich gehen", "reflexionar sobre uno mismo", "🔍", "Nach dem Streit ging er in sich.", "Después de la pelea reflexionó sobre sí mismo."),
    w("das Verhaltensmuster", "el patrón de conducta", "🔁", "Ein altes Verhaltensmuster lässt sich schwer ändern.", "Un viejo patrón de conducta es difícil de cambiar."),
  ], [
    cz("Ein starkes ___ hilft in stressigen Berufen.", "Una buena fortaleza de nervios ayuda en profesiones estresantes.", ["Nervenkostüm", "Verhaltensmuster", "Selbstwertgefühl", "Unterbewusstsein"], "Nervenkostüm", "Resistencia emocional."),
    cz("Ein altes ___ ändert man nur mit Geduld.", "Un viejo patrón de conducta se cambia solo con paciencia.", ["Verhaltensmuster", "Nervenkostüm", "Selbstwertgefühl", "Resilienz"], "Verhaltensmuster", "Costumbre mental."),
    { kind: "build", es: "Después de la pelea reflexionó sobre sí mismo", answer: "Nach dem Streit ging er in sich", extra: ["Mut", "geht", "Muster"] },
    { kind: "write", es: "Decí que en el paseo podés despejar la cabeza.", references: ["Beim Spaziergang kann ich den Kopf freibekommen", "Beim Spazierengehen kann ich den Kopf freibekommen"] },
    { kind: "dictation", de: "Vor der Prüfung muss ich mir Mut machen", es: "Antes del examen tengo que darme ánimo" },
  ], "Antes de un examen", "Dos amigos se animan", [
    ["f", "Eva", "Vor der Prüfung muss ich mir Mut machen. Mein Nervenkostüm ist dünn.", "Antes del examen tengo que darme ánimo. Mi fortaleza de nervios es frágil."],
    ["m", "Jan", "Geh spazieren, um den Kopf freizubekommen. Danach kannst du in dich gehen.", "Salí a caminar para despejar la cabeza. Después podés reflexionar."],
    ["f", "Eva", "Ja, ich muss mein altes Verhaltensmuster ändern.", "Sí, tengo que cambiar mi viejo patrón de conducta."],
  ], [
    ch("¿Cómo es la fortaleza de nervios de Eva?", ["Frágil", "Fuerte", "Perfecta", "Inexistente"], "«dünn»"),
    ch("¿Qué le aconseja Jan?", ["Caminar para despejar la cabeza", "Dormir", "Comer", "Viajar"], "«spazieren, um den Kopf freizubekommen»"),
    tf("Eva quiere cambiar un viejo patrón de conducta.", true, "«altes Verhaltensmuster ändern»"),
  ]),
};

const F = {
  "kunst-c1": { prompt: "Escribí una reseña breve de una exposición o de un edificio que conozcas: describí la obra, el estilo y qué opinás.", focus: ["Bildkomposition / Pinselstrich / Exponat", "Baustil / Grundriss / Wahrzeichen", "Denkmalpflege / restaurieren / Kunstkritiker"], minSentences: 6 },
  "recht-c1": { prompt: "Describí un caso legal ficticio: quién demanda, qué reclama, qué pruebas hay y qué puede pasar después de la sentencia.", focus: ["Klage erheben / Kläger / Schadenersatz fordern", "Beweislast / Zeugenaussage / Rechtsgrundlage", "Berufung einlegen / Verfassungsbeschwerde"], minSentences: 6 },
  "sprache-c1": { prompt: "Escribí un texto breve sobre tu lengua materna y cómo cambió: préstamos, dialectos y bilingüismo.", focus: ["Sprachwandel / Anglizismus / Lehnwort", "Mundart / aussterben / Sprachpolitik", "Muttersprache / zweisprachig / Sprachgefühl"], minSentences: 6 },
  "psychologie-c1": { prompt: "Escribí un texto breve sobre cómo manejás el estrés y qué te ayuda a crecer con las dificultades.", focus: ["Stressor / Bewältigungsstrategie / Achtsamkeit", "Resilienz / Selbstwertgefühl / Perfektionismus", "sich abgrenzen / verarbeiten / an Krisen wachsen"], minSentences: 6 },
};

export const PACK_LEBEN_11: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
