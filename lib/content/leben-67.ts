// B1: reencuentro de la escuela, secretos, alergias, amor a distancia.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  unit("klassentreffen-b1", "Reencuentro de la escuela", "🎓", "B1", "Reencontrarte con excompañeros y comparar vidas.", [
    lesson("b1-kt-wieder", "Veinte años después", "Reconocer a alguien y contar qué fue de tu vida.", "🥂", [
      v("Ich hätte dich fast nicht erkannt.", "Casi no te reconozco.", "😲", "Ich hätte dich fast nicht erkannt. Wo sind deine Locken?", "Casi no te reconozco. ¿Dónde están tus rulos?"),
      v("Du hast dich überhaupt nicht verändert.", "No cambiaste para nada.", "🪞", "Du hast dich überhaupt nicht verändert. Das ist gelogen, aber nett.", "No cambiaste para nada. Es mentira, pero es amable."),
      v("Was ist aus deiner Band geworden?", "¿Qué fue de tu banda?", "🎸", "Was ist aus deiner Band geworden? Sie spielt noch, aber ohne mich.", "¿Qué fue de tu banda? Sigue tocando, pero sin mí.", "«werden aus» + dativo = qué fue de."),
      v("Unsere Wege haben sich nach dem Abitur getrennt.", "Nuestros caminos se separaron después del secundario.", "🌫️", "Unsere Wege haben sich nach dem Abitur getrennt. Dabei wohnen wir in derselben Stadt.", "Nuestros caminos se separaron después del secundario. Y eso que vivimos en la misma ciudad."),
      v("In der Schule saß ich immer hinter dir.", "En la escuela me sentaba siempre atrás tuyo.", "🪑", "In der Schule saß ich immer hinter dir. Ich kenne deinen Rücken sehr gut.", "En la escuela me sentaba siempre atrás tuyo. Conozco muy bien tu espalda."),
      v("Lass uns diesmal in Kontakt bleiben!", "¡Esta vez mantengámonos en contacto!", "📱", "Lass uns diesmal in Kontakt bleiben! Das haben wir letztes Mal auch gesagt.", "¡Esta vez mantengámonos en contacto! Eso dijimos la otra vez también."),
    ], [
      cz("Was ist ___ deiner Band geworden?", "¿Qué fue de tu banda?", ["aus", "von", "mit", "bei"], "aus", "«werden aus»."),
      cz("Ich ___ dich fast nicht erkannt.", "Casi no te reconozco.", ["hätte", "wäre", "würde", "habe"], "hätte", "«fast» + Konjunktiv II: casi pasó."),
      cz("Du hast ___ überhaupt nicht verändert.", "No cambiaste para nada.", ["dich", "dir", "sich", "du"], "dich", "«sich verändern»: acusativo."),
      cz("In der Schule saß ich immer hinter ___.", "En la escuela me sentaba siempre atrás tuyo.", ["dir", "dich", "du", "dein"], "dir", "Dónde: dativo."),
      { kind: "build", es: "Nuestros caminos se separaron después del secundario", answer: "Unsere Wege haben sich nach dem Abitur getrennt", extra: ["Weg", "sind", "uns"] },
      { kind: "write", es: "Proponé mantenerse esta vez en contacto.", references: ["Lass uns diesmal in Kontakt bleiben", "Bleiben wir diesmal in Kontakt"] },
      { kind: "dictation", de: "Was ist aus deiner Band geworden", es: "¿Qué fue de tu banda?" },
      { kind: "speak", de: "Ich hätte dich fast nicht erkannt", es: "Casi no te reconozco" },
    ], "¿Te acordás de mí?", "Dos personas en una fiesta de egresados", [
      ["f", "Eva", "Max! Du hast dich überhaupt nicht verändert!", "¡Max! ¡No cambiaste para nada!"],
      ["m", "Max", "Danke! Ich hätte dich fast nicht erkannt.", "¡Gracias! Casi no te reconozco."],
      ["f", "Eva", "In der Schule saß ich immer hinter dir.", "En la escuela me sentaba siempre atrás tuyo."],
      ["m", "Max", "Bist du sicher? Ich war in Bremen auf der Schule.", "¿Estás segura? Yo fui a la escuela en Bremen."],
      ["f", "Eva", "Dann bist du auf dem falschen Klassentreffen.", "Entonces estás en el reencuentro equivocado."],
    ], [
      ch("¿Qué descubren?", ["Que no fueron a la misma escuela", "Que son primos", "Que son vecinos", "Que se odiaban"], "«Ich war in Bremen auf der Schule»"),
      ch("¿Dónde cree Eva que se sentaba?", ["Detrás de Max", "Al lado de Max", "Delante de Max", "En otra clase"], "«saß ich immer hinter dir»"),
      tf("Max reconoció enseguida a Eva.", false, "«Ich hätte dich fast nicht erkannt»"),
    ], ["«Ich hätte fast …» + participio = casi (pero no pasó): «Ich hätte fast den Zug verpasst»."], []),
  ], "Sos un/a excompañero/a de escuela alemán/a del usuario. Tuteás (du). Se encuentran después de veinte años; le preguntás qué fue de su vida y recuerdan anécdotas.", "Nein, das gibt es doch nicht! Bist du es wirklich?", "¡No, no puede ser! ¿De verdad sos vos?"),

  unit("geheimnis-b1", "No se lo cuentes a nadie", "🤐", "B1", "Contar, guardar y delatar secretos.", [
    lesson("b1-gh-verraten", "Entre nosotros", "Pedir discreción y reaccionar a una indiscreción.", "🔐", [
      v("Das bleibt unter uns, ja?", "Esto queda entre nosotros, ¿sí?", "🤝", "Das bleibt unter uns, ja? Nicht einmal Tom darf es wissen.", "Esto queda entre nosotros, ¿sí? Ni Tom lo puede saber."),
      v("Versprich mir, dass du nichts verrätst!", "¡Prometeme que no vas a contar nada!", "🤞", "Versprich mir, dass du nichts verrätst! Sie soll es selbst sagen.", "¡Prometeme que no vas a contar nada! Lo tiene que decir ella."),
      v("Ich kann schweigen wie ein Grab.", "Soy una tumba.", "🪦", "Ich kann schweigen wie ein Grab. Also, was ist passiert?", "Soy una tumba. A ver, ¿qué pasó?"),
      v("Mir ist es leider herausgerutscht.", "Lamentablemente, se me escapó.", "😳", "Mir ist es leider herausgerutscht. Jetzt weiß es das ganze Büro.", "Lamentablemente, se me escapó. Ahora lo sabe toda la oficina."),
      v("Woher weißt du das überhaupt?", "¿Y vos cómo sabés eso?", "🕵️", "Woher weißt du das überhaupt? Ich habe es nur meiner Schwester erzählt.", "¿Y vos cómo sabés eso? Se lo conté solo a mi hermana."),
      v("Du hättest es mir ruhig sagen können.", "Me lo podrías haber dicho tranquilamente.", "🙁", "Du hättest es mir ruhig sagen können. Ich bin doch deine Freundin.", "Me lo podrías haber dicho tranquilamente. Si soy tu amiga."),
    ], [
      cz("Versprich ___, dass du nichts verrätst!", "¡Prometeme que no vas a contar nada!", ["mir", "mich", "ich", "mein"], "mir", "«versprechen» + dativo."),
      cz("Das bleibt ___ uns, ja?", "Esto queda entre nosotros, ¿sí?", ["unter", "zwischen", "über", "für"], "unter", "Fórmula: «unter uns»."),
      cz("Mir ___ es leider herausgerutscht.", "Lamentablemente, se me escapó.", ["ist", "hat", "bin", "wird"], "ist", "«rutschen»: Perfekt con «sein»."),
      cz("Du hättest es mir ruhig sagen ___.", "Me lo podrías haber dicho tranquilamente.", ["können", "gekonnt", "könntest", "konntest"], "können", "Doble infinitivo."),
      { kind: "build", es: "¿Y vos cómo sabés eso?", answer: "Woher weißt du das überhaupt", extra: ["Wohin", "weiß", "kennst"] },
      { kind: "write", es: "Decí que sos una tumba.", references: ["Ich kann schweigen wie ein Grab", "Ich schweige wie ein Grab"] },
      { kind: "dictation", de: "Versprich mir, dass du nichts verrätst", es: "¡Prometeme que no vas a contar nada!" },
      { kind: "speak", de: "Mir ist es leider herausgerutscht", es: "Lamentablemente, se me escapó" },
    ], "Una tumba con wifi", "Dos amigos en un café", [
      ["f", "Lea", "Das bleibt unter uns, ja? Ich kündige nächste Woche.", "Esto queda entre nosotros, ¿sí? Renuncio la semana que viene."],
      ["m", "Tom", "Ich kann schweigen wie ein Grab.", "Soy una tumba."],
      ["f", "Lea", "Warum tippst du dann gerade?", "¿Y entonces por qué estás escribiendo?"],
      ["m", "Tom", "Nur an Anna. Und Max. Und die Gruppe «Volleyball».", "Solo a Anna. Y a Max. Y al grupo «Vóley»."],
      ["f", "Lea", "Dort ist auch mein Chef!", "¡Ahí también está mi jefe!"],
    ], [
      ch("¿Cuál es el secreto de Lea?", ["Va a renunciar", "Se casa", "Está embarazada", "Se muda"], "«Ich kündige nächste Woche»"),
      ch("¿Por qué es grave lo que hizo Tom?", ["El jefe está en el grupo", "Perdió el celular", "Anna es la jefa", "Mintió"], "«Dort ist auch mein Chef!»"),
      tf("Tom guardó el secreto.", false, "Lo está mandando por mensaje."),
    ], ["«verraten» = contar un secreto o traicionar: er verrät, hat verraten."], []),
  ], "Sos un/a amigo/a alemán/a muy curioso/a. Tuteás (du). Sospechás que el usuario tiene un secreto; insistís con humor, prometés discreción y contás uno tuyo.", "Du siehst aus, als hättest du ein Geheimnis. Erzähl!", "Tenés cara de tener un secreto. ¡Contá!"),

  unit("allergie-b1", "Soy alérgico", "🤧", "B1", "Explicar una alergia, sus síntomas y cuidados.", [
    lesson("b1-al-pollen", "Primavera", "Describir síntomas y avisar en un restaurante.", "🌼", [
      v("Ich reagiere allergisch auf Nüsse.", "Tengo alergia a los frutos secos.", "🥜", "Ich reagiere allergisch auf Nüsse. Schon ein kleines Stück reicht.", "Tengo alergia a los frutos secos. Alcanza con un pedacito."),
      v("Meine Augen jucken und tränen.", "Me pican y me lloran los ojos.", "👁️", "Meine Augen jucken und tränen. Ich weine nicht, es ist nur Frühling.", "Me pican y me lloran los ojos. No lloro, es solo la primavera."),
      v("Sind in dieser Suppe Milchprodukte?", "¿Esta sopa tiene lácteos?", "🍲", "Sind in dieser Suppe Milchprodukte? Ich vertrage sie leider nicht.", "¿Esta sopa tiene lácteos? Lamentablemente, me caen mal."),
      v("Ich vertrage keinen Käse.", "El queso me cae mal.", "🧀", "Ich vertrage keinen Käse. In der Schweiz war das schwierig.", "El queso me cae mal. En Suiza fue complicado.", "«vertragen» = tolerar (comida, remedios)."),
      v("Bei blühenden Bäumen bleibe ich lieber drinnen.", "Con los árboles en flor prefiero quedarme adentro.", "🌳", "Bei blühenden Bäumen bleibe ich lieber drinnen. Mein Hund versteht das nicht.", "Con los árboles en flor prefiero quedarme adentro. Mi perro no lo entiende."),
      v("Die Tabletten machen mich furchtbar müde.", "Las pastillas me dan un sueño terrible.", "💊", "Die Tabletten machen mich furchtbar müde. Dafür niese ich nicht mehr.", "Las pastillas me dan un sueño terrible. A cambio, ya no estornudo."),
    ], [
      cz("Ich reagiere allergisch ___ Nüsse.", "Tengo alergia a los frutos secos.", ["auf", "an", "gegen", "für"], "auf", "«reagieren auf» + acusativo."),
      cz("Ich ___ keinen Käse.", "El queso me cae mal.", ["vertrage", "verstehe", "verbringe", "verpasse"], "vertrage", "Tolerar una comida."),
      cz("Bei ___ Bäumen bleibe ich lieber drinnen.", "Con los árboles en flor prefiero quedarme adentro.", ["blühenden", "blühen", "geblüht", "blühende"], "blühenden", "Participio I + -en (dativo plural)."),
      cz("Die Tabletten machen ___ furchtbar müde.", "Las pastillas me dan un sueño terrible.", ["mich", "mir", "ich", "mein"], "mich", "«jemanden müde machen»."),
      { kind: "build", es: "Me pican y me lloran los ojos", answer: "Meine Augen jucken und tränen", extra: ["Mein", "Ohren", "juckt"] },
      { kind: "write", es: "Preguntá si esta sopa tiene lácteos.", references: ["Sind in dieser Suppe Milchprodukte", "Sind Milchprodukte in dieser Suppe"] },
      { kind: "dictation", de: "Ich reagiere allergisch auf Nüsse", es: "Tengo alergia a los frutos secos" },
      { kind: "speak", de: "Ich vertrage keinen Käse", es: "El queso me cae mal" },
    ], "¿Tiene nueces?", "Una clienta y un mozo", [
      ["f", "Frau Lenz", "Ich reagiere allergisch auf Nüsse. Was können Sie empfehlen?", "Tengo alergia a los frutos secos. ¿Qué me recomienda?"],
      ["m", "Jan", "Die Suppe. Da sind garantiert keine Nüsse drin.", "La sopa. Garantizado que no tiene."],
      ["f", "Frau Lenz", "Und Milchprodukte? Ich vertrage keinen Käse.", "¿Y lácteos? El queso me cae mal."],
      ["m", "Jan", "Dann vielleicht der Salat ohne Käse und ohne Nüsse.", "Entonces quizás la ensalada sin queso y sin nueces."],
      ["f", "Frau Lenz", "Und was bleibt dann übrig?", "¿Y entonces qué queda?"],
      ["m", "Jan", "Ein sehr schöner Teller.", "Un plato muy lindo."],
    ], [
      ch("¿Qué cosas no puede comer Frau Lenz?", ["Frutos secos y queso", "Sopa y pan", "Pescado y huevo", "Solo nueces"], "«allergisch auf Nüsse», «keinen Käse»"),
      ch("¿Cuál es el chiste final?", ["La ensalada queda vacía", "El plato está roto", "El mozo se equivoca", "La cuenta es cara"], "«Ein sehr schöner Teller»"),
      tf("El mozo recomienda primero la sopa.", true, "«Die Suppe»"),
    ], ["«blühend», «lachend»: Participio I como adjetivo, con terminación normal."], []),
  ], "Sos médico/a especialista en alergias en Alemania. Tratás de usted. Le preguntás al usuario qué síntomas tiene, cuándo aparecen, qué comió, y le das indicaciones.", "Guten Tag! Seit wann haben Sie diese Beschwerden?", "¡Buen día! ¿Desde cuándo tiene estos síntomas?"),

  unit("fernbeziehung-b1", "Amor a distancia", "💌", "B1", "Hablar de una relación a distancia y sus rutinas.", [
    lesson("b1-fb-kilometer", "Seiscientos kilómetros", "Contar cómo se ven, qué cuesta y qué esperan.", "🛤️", [
      v("Wir sehen uns nur jedes zweite Wochenende.", "Nos vemos solo un fin de semana por medio.", "📆", "Wir sehen uns nur jedes zweite Wochenende. Mal fahre ich, mal kommt er.", "Nos vemos solo un fin de semana por medio. A veces voy yo, a veces viene él."),
      v("Der Abschied am Bahnhof fällt mir jedes Mal schwer.", "La despedida en la estación me cuesta cada vez.", "🚉", "Der Abschied am Bahnhof fällt mir jedes Mal schwer. Danach esse ich Schokolade.", "La despedida en la estación me cuesta cada vez. Después como chocolate."),
      v("Je länger wir getrennt sind, desto mehr streiten wir.", "Cuanto más tiempo estamos separados, más nos peleamos.", "📉", "Je länger wir getrennt sind, desto mehr streiten wir. Am Telefon klingt alles härter.", "Cuanto más tiempo estamos separados, más nos peleamos. Por teléfono todo suena más duro."),
      v("Einer von uns muss irgendwann umziehen.", "Uno de los dos se va a tener que mudar en algún momento.", "📦", "Einer von uns muss irgendwann umziehen. Nur wer?", "Uno de los dos se va a tener que mudar en algún momento. La pregunta es quién."),
      v("Ich freue mich schon die ganze Woche auf dich.", "Hace toda la semana que tengo ganas de verte.", "🥰", "Ich freue mich schon die ganze Woche auf dich. Hast du die Fahrkarte?", "Hace toda la semana que tengo ganas de verte. ¿Tenés el pasaje?"),
      v("Vertrauen ist wichtiger als tägliche Anrufe.", "La confianza es más importante que las llamadas diarias.", "🤝", "Vertrauen ist wichtiger als tägliche Anrufe. Aber ein paar Anrufe schaden nicht.", "La confianza es más importante que las llamadas diarias. Pero unas llamadas no hacen daño."),
    ], [
      cz("Ich freue mich schon die ganze Woche ___ dich.", "Hace toda la semana que tengo ganas de verte.", ["auf", "über", "an", "für"], "auf", "Futuro: «sich freuen auf»."),
      cz("Je länger wir getrennt sind, ___ mehr streiten wir.", "Cuanto más tiempo estamos separados, más nos peleamos.", ["desto", "als", "sondern", "wie"], "desto", "«je …, desto …»."),
      cz("Der Abschied fällt ___ jedes Mal schwer.", "La despedida me cuesta cada vez.", ["mir", "mich", "ich", "mein"], "mir", "«schwerfallen» + dativo."),
      cz("Wir sehen uns nur jedes ___ Wochenende.", "Nos vemos solo un fin de semana por medio.", ["zweite", "zwei", "zweiten", "zweimal"], "zweite", "«jedes zweite» = uno por medio."),
      { kind: "build", es: "La confianza es más importante que las llamadas diarias", answer: "Vertrauen ist wichtiger als tägliche Anrufe", extra: ["wie", "wichtig", "täglich"] },
      { kind: "write", es: "Decí que uno de ustedes se va a tener que mudar en algún momento.", references: ["Einer von uns muss irgendwann umziehen", "Irgendwann muss einer von uns umziehen"] },
      { kind: "dictation", de: "Ich freue mich schon die ganze Woche auf dich", es: "Hace toda la semana que tengo ganas de verte" },
      { kind: "speak", de: "Wir sehen uns nur jedes zweite Wochenende", es: "Nos vemos solo un fin de semana por medio" },
    ], "La gran sorpresa", "Una pareja habla por teléfono", [
      ["f", "Mia", "Ich habe eine Überraschung! Ich stehe vor deiner Tür in Köln!", "¡Tengo una sorpresa! ¡Estoy delante de tu puerta en Colonia!"],
      ["m", "Pablo", "Oh nein. Ich habe auch eine Überraschung.", "Ay, no. Yo también tengo una sorpresa."],
      ["f", "Mia", "Sag nicht, dass du in Leipzig bist.", "No me digas que estás en Leipzig."],
      ["m", "Pablo", "Doch. Vor deiner Tür. Mit Blumen.", "Sí. Delante de tu puerta. Con flores."],
      ["f", "Mia", "Einer von uns muss irgendwann umziehen.", "Uno de los dos se va a tener que mudar en algún momento."],
    ], [
      ch("¿Qué salió mal?", ["Los dos viajaron a la vez", "Pablo se olvidó", "Se rompió el tren", "Mia perdió la llave"], "«Vor deiner Tür. Mit Blumen»"),
      ch("¿Dónde vive Pablo?", ["En Colonia", "En Leipzig", "En Berlín", "Con Mia"], "«vor deiner Tür in Köln»"),
      tf("Al final se ven ese mismo rato.", false, "Cada uno está en la ciudad del otro."),
    ], ["«sich freuen auf» = algo que va a pasar; «sich freuen über» = algo que ya pasó o está."], []),
  ], "Sos un/a amigo/a alemán/a que tuvo una relación a distancia. Tuteás (du). Le preguntás al usuario cómo hacen, qué les cuesta, y le das consejos con tu experiencia.", "Und, wie läuft es mit euch beiden? Seht ihr euch oft?", "¿Y, cómo les va a ustedes dos? ¿Se ven seguido?"),
];

const R: Record<string, Lesson> = {
  "klassentreffen-b1": reading("Der Unsichtbare", "Leer sobre un excompañero que nadie recuerda.", [], [], "Dreißig Leute, ein Rätsel",
    ["Zum Klassentreffen kamen dreißig Leute in das alte Schulgebäude. «Du hast dich überhaupt nicht verändert!», riefen alle durcheinander. In einer Ecke stand ein Mann im grauen Anzug und aß Kartoffelsalat. «Ich hätte dich fast nicht erkannt», sagte Lea vorsichtig zu ihm. Sie hatte keine Ahnung, wer er war.", "Den ganzen Abend erzählte man ihm Geschichten. Er hörte zu, lachte an den richtigen Stellen und tröstete Tom, dessen Firma pleite war. «Was ist eigentlich aus dir geworden?», fragte Lea ihn endlich. «Hausmeister», sagte er. «Hier. Seit neunzehn Jahren. Ich wollte nur abschließen.» Beim nächsten Treffen stand sein Name als erster auf der Liste."],
    ["Al reencuentro vinieron treinta personas al viejo edificio de la escuela. «¡No cambiaste para nada!», gritaban todos a la vez. En un rincón había un hombre de traje gris comiendo ensalada de papa. «Casi no te reconozco», le dijo Lea con cuidado. No tenía ni idea de quién era.", "Toda la noche le contaron historias. Él escuchaba, se reía en los momentos justos y consoló a Tom, cuya empresa había quebrado. «¿Y qué fue de vos, al final?», le preguntó Lea por fin. «Encargado», dijo él. «Acá. Desde hace diecinueve años. Solo quería cerrar». En el reencuentro siguiente, su nombre estaba primero en la lista."],
    [ch("¿Quién era el hombre del traje gris?", ["El encargado de la escuela", "Un excompañero", "Un profesor", "Un periodista"], "«Hausmeister … Hier»"),
     ch("¿Por qué nadie preguntó antes quién era?", ["Les daba vergüenza no reconocerlo", "Lo conocían bien", "No hablaba alemán", "Llegó al final"], "«Sie hatte keine Ahnung, wer er war»"),
     ch("¿Qué le pasó a Tom?", ["Su empresa quebró", "Se divorció", "Se enfermó", "Ganó la lotería"], "«dessen Firma pleite war»"),
     tf("El hombre escuchó con atención a todos.", true, "«Er hörte zu»"),
     tf("Trabaja ahí hace nueve años.", false, "«Seit neunzehn Jahren»"),
     tf("La vez siguiente no lo invitaron.", false, "«als erster auf der Liste»")]),
  "geheimnis-b1": reading("Alle wissen es", "Leer sobre una fiesta sorpresa sin sorpresa.", [], [], "Frau Beck wird sechzig",
    ["Zu Frau Becks sechzigstem Geburtstag plante das Büro eine große Überraschung. «Das bleibt unter uns», sagte der Chef zu jedem einzeln. Leider rutschte es Max schon am Montag heraus, beim Kaffee, direkt vor Frau Beck. «Versprechen Sie mir, dass Sie nichts verraten!», bat er sie. Sie versprach es.", "Am Dienstag erzählte es ihr der Bäcker, am Mittwoch ihre Tochter. Am Freitag lag auf ihrem Schreibtisch aus Versehen die Rechnung für die Torte. Frau Beck schwieg wie ein Grab und übte zu Hause vor dem Spiegel ein überraschtes Gesicht. Am Samstag ging das Licht an, und vierzig Leute riefen «Überraschung!». Frau Beck weinte. «Damit hätte ich nie gerechnet», sagte sie. Es war die beste Vorstellung ihres Lebens."],
    ["Para los sesenta años de la señora Beck, la oficina planeó una gran sorpresa. «Esto queda entre nosotros», le dijo el jefe a cada uno por separado. Lamentablemente, a Max se le escapó el lunes, tomando un café, justo delante de la señora Beck. «¡Prométame que no va a contar nada!», le pidió. Ella lo prometió.", "El martes se lo contó el panadero; el miércoles, su hija. El viernes, por error, estaba en su escritorio la factura de la torta. La señora Beck fue una tumba y en casa practicó delante del espejo una cara de sorpresa. El sábado se prendió la luz y cuarenta personas gritaron: «¡Sorpresa!». La señora Beck lloró. «Jamás me lo habría esperado», dijo. Fue la mejor actuación de su vida."],
    [ch("¿A quién se le escapó primero?", ["A Max", "Al panadero", "A su hija", "Al jefe"], "«rutschte es Max schon am Montag heraus»"),
     ch("¿Qué practicó Frau Beck en casa?", ["Una cara de sorpresa", "Un discurso", "Un baile", "Una canción"], "«ein überraschtes Gesicht»"),
     ch("¿Qué encontró en su escritorio?", ["La factura de la torta", "Un regalo", "Una carta", "Flores"], "«die Rechnung für die Torte»"),
     tf("Frau Beck se enteró recién el sábado.", false, "Lo sabía desde el lunes."),
     tf("Vinieron cuarenta personas.", true, "«vierzig Leute»"),
     tf("Frau Beck reveló que ya lo sabía.", false, "«schwieg wie ein Grab»")]),
  "allergie-b1": reading("Allergisch gegen Montag", "Leer sobre una alergia misteriosa.", [], [], "Immer nur im Büro",
    ["Herr Neumann musste im Büro ständig niesen. Seine Augen juckten und tränten, aber nur montags. Der Arzt testete vierzig Stoffe: Pollen, Nüsse, Katzen, Staub. Nichts. «Vielleicht sind Sie allergisch gegen die Arbeit», scherzte er. Herr Neumann fand das nicht komisch. Die Tabletten machten ihn furchtbar müde, und sein Chef glaubte ihm kein Wort.", "Dann wurde Frau Aydin, die neue Kollegin, neugierig. Sie sah sich an einem Montag alles genau an: den Teppich, die Pflanzen, die Lampen. Schließlich zeigte sie auf den Stuhl. «Wer sitzt hier am Wochenende?», fragte sie. Niemand natürlich, sagte der Chef und wurde rot. In seiner Tasche bewegte sich etwas. Es war Mimi, seine Katze. Sie langweile sich sonntags allein zu Hause, erklärte er leise."],
    ["El señor Neumann tenía que estornudar todo el tiempo en la oficina. Le picaban y le lloraban los ojos, pero solo los lunes. El médico probó cuarenta sustancias: polen, frutos secos, gatos, polvo. Nada. «Quizás sea alérgico al trabajo», bromeó. Al señor Neumann no le pareció gracioso. Las pastillas le daban un sueño terrible, y su jefe no le creía una palabra.", "Entonces la señora Aydin, la colega nueva, sintió curiosidad. Un lunes miró todo con atención: la alfombra, las plantas, las lámparas. Al final señaló la silla. «¿Quién se sienta acá el fin de semana?», preguntó. Nadie, por supuesto, dijo el jefe, y se puso colorado. En su bolso se movió algo. Era Mimi, su gata. Los domingos se aburría sola en casa, explicó en voz baja."],
    [ch("¿Cuándo tenía síntomas Herr Neumann?", ["Solo los lunes en la oficina", "Todos los días", "En primavera", "En su casa"], "«aber nur montags»"),
     ch("¿Qué causaba la alergia?", ["La gata del jefe", "Las plantas", "El polen", "La alfombra"], "«Es war Mimi, seine Katze»"),
     ch("¿Quién resolvió el misterio?", ["Frau Aydin", "El médico", "El jefe", "Herr Neumann"], "«Dann wurde Frau Aydin … neugierig»"),
     tf("El jefe le creyó desde el principio.", false, "«glaubte ihm kein Wort»"),
     tf("Las pastillas le daban sueño.", true, "«machten ihn furchtbar müde»"),
     tf("El jefe llevaba la gata a la oficina los domingos.", true, "«Sie langweile sich sonntags allein zu Hause»")]),
  "fernbeziehung-b1": reading("Genau in der Mitte", "Leer sobre una pareja que se encuentra a mitad de camino.", [], [], "Der Bahnhof von Fulda",
    ["Lea lebte in Hamburg, Jan in München. Sie sahen sich nur jedes zweite Wochenende, und jede Fahrt dauerte sechs Stunden. Der Abschied am Bahnhof fiel beiden schwer. Je länger sie getrennt waren, desto mehr stritten sie, meistens darüber, wer diesmal fahren musste.", "Eines Tages nahm Jan eine Landkarte und suchte die Mitte. Es war Fulda. Von da an trafen sie sich jeden Mittwoch dort, für genau zwei Stunden, im Bahnhofscafé. Die Kellnerin stellte schon den Kuchen hin, wenn der Zug einfuhr. Nach einem Jahr musste endlich einer von ihnen umziehen. Aber wer? Sie warfen eine Münze, und sie blieb auf der Seite stehen. Heute wohnen beide in Fulda. Die Kellnerin war die erste, die es wusste."],
    ["Lea vivía en Hamburgo; Jan, en Múnich. Se veían solo un fin de semana por medio, y cada viaje duraba seis horas. La despedida en la estación les costaba a los dos. Cuanto más tiempo estaban separados, más se peleaban, casi siempre por quién tenía que viajar esa vez.", "Un día Jan agarró un mapa y buscó el medio. Era Fulda. Desde entonces se encontraron ahí todos los miércoles, durante dos horas exactas, en el café de la estación. La moza ya ponía la torta cuando entraba el tren. Después de un año, uno de los dos por fin se tenía que mudar. Pero ¿quién? Tiraron una moneda, y quedó parada de canto. Hoy viven los dos en Fulda. La moza fue la primera en saberlo."],
    [ch("¿Por qué se peleaban?", ["Por quién tenía que viajar", "Por celos", "Por plata", "Por la familia"], "«wer diesmal fahren musste»"),
     ch("¿Qué solución encontró Jan?", ["Encontrarse a mitad de camino", "Separarse", "Comprar un auto", "Llamarse todos los días"], "«suchte die Mitte»"),
     ch("¿Quién se mudó al final?", ["Los dos", "Lea", "Jan", "Ninguno"], "«Heute wohnen beide in Fulda»"),
     tf("Se veían en Fulda los miércoles.", true, "«jeden Mittwoch»"),
     tf("La moneda decidió por Jan.", false, "«blieb auf der Seite stehen»"),
     tf("Cada viaje duraba dos horas.", false, "«sechs Stunden»")]),
};

const P: Record<string, Lesson> = {
  "klassentreffen-b1": practice("reencuentros", "Repasar cambios y recuerdos con situaciones nuevas.", [
    pcz("Ich ___ fast den Zug verpasst.", "Casi pierdo el tren.", ["hätte", "wäre", "würde", "hatten"], "hätte", "«fast» + Konjunktiv II."),
    pcz("Was ist ___ dem alten Kino geworden?", "¿Qué fue del cine viejo?", ["aus", "von", "mit", "bei"], "aus", "«werden aus»."),
    pcz("Die Stadt hat ___ sehr verändert.", "La ciudad cambió mucho.", ["sich", "ihr", "sie", "uns"], "sich", "Reflexivo."),
    qz("¿Qué significa «sich aus den Augen verlieren»?", ["Perder el contacto", "Perder la vista", "Enamorarse", "Mirar mal a alguien"], "Perder el contacto", "Expresión fija."),
    { kind: "build", es: "En la escuela me sentaba siempre atrás tuyo", answer: "In der Schule saß ich immer hinter dir", extra: ["dich", "sitze", "vor"] },
    { kind: "write", es: "Decile a alguien que no cambió para nada.", references: ["Du hast dich überhaupt nicht verändert", "Du hast dich gar nicht verändert"] },
    { kind: "dictation", de: "Unsere Wege haben sich nach dem Abitur getrennt", es: "Nuestros caminos se separaron después del secundario" },
    { kind: "speak", de: "Lass uns diesmal in Kontakt bleiben", es: "¡Esta vez mantengámonos en contacto!" },
  ], "El profesor de química", "Una exalumna y su antiguo profesor", [
    ["f", "Anna", "Herr Roth! Erinnern Sie sich an mich?", "¡Señor Roth! ¿Se acuerda de mí?"],
    ["m", "Herr Roth", "Anna! Natürlich. Sie haben das Labor in Brand gesetzt.", "¡Anna! Por supuesto. Usted incendió el laboratorio."],
    ["f", "Anna", "Nur ein bisschen. Und raten Sie, was aus mir geworden ist!", "Solo un poquito. ¡Y adivine qué fue de mí!"],
    ["m", "Herr Roth", "Feuerwehrfrau?", "¿Bombera?"],
    ["f", "Anna", "Chemielehrerin.", "Profesora de química."],
  ], [
    ch("¿Por qué recuerda Herr Roth a Anna?", ["Incendió el laboratorio", "Era la mejor", "Copiaba siempre", "Era su vecina"], "«das Labor in Brand gesetzt»"),
    ch("¿Qué es Anna hoy?", ["Profesora de química", "Bombera", "Médica", "Abogada"], "«Chemielehrerin»"),
    tf("Herr Roth adivina la profesión.", false, "Dice «Feuerwehrfrau»."),
  ]),
  "geheimnis-b1": practice("secretos", "Repasar promesas y deslices con situaciones nuevas.", [
    pcz("Ich habe ___ versprochen, pünktlich zu sein.", "Le prometí a ella ser puntual.", ["ihr", "sie", "ihre", "sich"], "ihr", "«versprechen» + dativo."),
    pcz("Er ___ auf dem Eis ausgerutscht.", "Se resbaló en el hielo.", ["ist", "hat", "wird", "haben"], "ist", "«rutschen» con «sein»."),
    pcz("Ihr hättet uns helfen ___.", "Nos podrían haber ayudado.", ["können", "gekonnt", "könntet", "konntet"], "können", "Doble infinitivo."),
    qz("¿Qué dice alguien que contó algo sin querer?", ["Es ist mir herausgerutscht.", "Das bleibt unter uns.", "Ich schweige wie ein Grab.", "Versprich es mir!"], "Es ist mir herausgerutscht.", "Se le escapó."),
    { kind: "build", es: "Me lo podrías haber dicho tranquilamente", answer: "Du hättest es mir ruhig sagen können", extra: ["mich", "gesagt", "hast"] },
    { kind: "write", es: "Decí que esto queda entre ustedes.", references: ["Das bleibt unter uns", "Das bleibt aber unter uns"] },
    { kind: "dictation", de: "Woher weißt du das überhaupt", es: "¿Y vos cómo sabés eso?" },
    { kind: "speak", de: "Ich kann schweigen wie ein Grab", es: "Soy una tumba" },
  ], "La edad de la abuela", "Un nieto y su abuela", [
    ["m", "Tim", "Oma, wie alt bist du eigentlich?", "Abuela, ¿cuántos años tenés, en realidad?"],
    ["f", "Oma", "Kannst du ein Geheimnis behalten?", "¿Sabés guardar un secreto?"],
    ["m", "Tim", "Ja! Ich kann schweigen wie ein Grab.", "¡Sí! Soy una tumba."],
    ["f", "Oma", "Ich auch, mein Schatz. Ich auch.", "Yo también, mi amor. Yo también."],
  ], [
    ch("¿Qué quiere saber Tim?", ["La edad de la abuela", "Un número de teléfono", "La receta", "Dónde está el abuelo"], "«wie alt bist du eigentlich?»"),
    ch("¿Qué le contesta la abuela, en el fondo?", ["Que no se lo va a decir", "Que tiene ochenta", "Que se olvidó", "Que pregunte después"], "«Ich auch, mein Schatz»"),
    tf("Tim se entera de la edad.", false, "La abuela guarda su propio secreto."),
  ]),
  "allergie-b1": practice("alergias", "Repasar síntomas y comidas con situaciones nuevas.", [
    pcz("Wie hat er ___ die Nachricht reagiert?", "¿Cómo reaccionó a la noticia?", ["auf", "an", "gegen", "für"], "auf", "«reagieren auf»."),
    pcz("Das ___ Kind saß im Sand.", "El nene, riéndose, estaba sentado en la arena.", ["lachende", "lachen", "gelacht", "lachenden"], "lachende", "Participio I como adjetivo."),
    pcz("Mein Magen ___ kein scharfes Essen.", "Mi estómago no tolera la comida picante.", ["verträgt", "versteht", "verbringt", "vergisst"], "verträgt", "«vertragen»."),
    qz("En un restaurante tenés que avisar de tu alergia. ¿Qué decís?", ["Ich reagiere allergisch auf Eier.", "Ich mag Eier sehr.", "Die Eier sind kalt.", "Ich habe Eier gekauft."], "Ich reagiere allergisch auf Eier.", "«allergisch auf» o «gegen»."),
    { kind: "build", es: "Las pastillas me dan un sueño terrible", answer: "Die Tabletten machen mich furchtbar müde", extra: ["mir", "macht", "wach"] },
    { kind: "write", es: "Decí que el queso te cae mal.", references: ["Ich vertrage keinen Käse", "Käse vertrage ich nicht"] },
    { kind: "dictation", de: "Meine Augen jucken und tränen", es: "Me pican y me lloran los ojos" },
    { kind: "speak", de: "Sind in dieser Suppe Milchprodukte", es: "¿Esta sopa tiene lácteos?" },
  ], "La cita y el gato", "Una pareja en su tercera cita", [
    ["f", "Lea", "Weinst du? War der Film so traurig?", "¿Llorás? ¿Tan triste fue la película?"],
    ["m", "Max", "Nein. Ich reagiere allergisch auf Katzen.", "No. Tengo alergia a los gatos."],
    ["f", "Lea", "Aber ich habe vier Katzen!", "¡Pero si yo tengo cuatro gatos!"],
    ["m", "Max", "Ich weiß. Zwei davon sitzen gerade auf mir.", "Ya sé. Dos los tengo encima ahora mismo."],
  ], [
    ch("¿Por qué le lloran los ojos a Max?", ["Por los gatos", "Por la película", "Por el humo", "Por la cebolla"], "«allergisch auf Katzen»"),
    ch("¿Cuántos gatos tiene Lea?", ["Cuatro", "Dos", "Uno", "Tres"], "«vier Katzen»"),
    tf("Max llora de emoción.", false, "«Nein»"),
  ]),
  "fernbeziehung-b1": practice("la distancia", "Repasar parejas y planes con situaciones nuevas.", [
    pcz("Wir freuen uns sehr ___ eure Hochzeit im Mai.", "Tenemos muchas ganas de que llegue su casamiento en mayo.", ["auf", "an", "für", "mit"], "auf", "Algo futuro."),
    pcz("Mathematik ___ mir schon immer schwer.", "Matemática siempre me costó.", ["fiel", "ging", "kam", "lag"], "fiel", "«schwerfallen»."),
    pcz("Ich gehe jeden ___ Tag laufen.", "Salgo a correr un día por medio.", ["zweiten", "zwei", "zweite", "zweimal"], "zweiten", "Acusativo masculino: -en."),
    qz("«Je öfter wir telefonieren, desto …» ¿Cómo sigue?", ["… näher fühle ich mich dir.", "… als wir uns sehen.", "… nah ich bin dir.", "… so nah wie du."], "… näher fühle ich mich dir.", "Comparativo + verbo."),
    { kind: "build", es: "Uno de los dos se va a tener que mudar en algún momento", answer: "Einer von uns muss irgendwann umziehen", extra: ["Eine", "müssen", "irgendwo"] },
    { kind: "write", es: "Decí que se ven solo un fin de semana por medio.", references: ["Wir sehen uns nur jedes zweite Wochenende", "Wir sehen uns nur alle zwei Wochen"] },
    { kind: "dictation", de: "Vertrauen ist wichtiger als tägliche Anrufe", es: "La confianza es más importante que las llamadas diarias" },
    { kind: "speak", de: "Der Abschied am Bahnhof fällt mir jedes Mal schwer", es: "La despedida en la estación me cuesta cada vez" },
  ], "Videollamada congelada", "Una pareja con mala conexión", [
    ["m", "Jan", "Eva, ich muss dir etwas Wichtiges sagen. Ich …", "Eva, te tengo que decir algo importante. Yo…"],
    ["f", "Eva", "Jan? Du stehst still! Hörst du mich?", "¿Jan? ¡Estás congelado! ¿Me oís?"],
    ["m", "Jan", "… und deshalb möchte ich dich heiraten. Was sagst du?", "… y por eso me quiero casar con vos. ¿Qué decís?"],
    ["f", "Eva", "Ich habe nichts gehört! War es wegen der Miete?", "¡No oí nada! ¿Era por el alquiler?"],
  ], [
    ch("¿Qué quería decir Jan?", ["Que se quiere casar", "Que no puede pagar", "Que se muda", "Que está enfermo"], "«möchte ich dich heiraten»"),
    ch("¿Por qué Eva no lo oyó?", ["Se cortó la conexión", "Estaba distraída", "Había ruido", "Se durmió"], "«Du stehst still!»"),
    tf("Eva le contesta que sí.", false, "«Ich habe nichts gehört!»"),
  ]),
};

const L: Record<string, Lesson> = {
  "klassentreffen-b1": listening("organizar un reencuentro", "Seguir una llamada larga entre excompañeros.", "Por teléfono", "Dos excompañeros organizan el encuentro", [
    ["f", "Lea", "Hallo Tom, hier ist Lea Kurz. Aus der zehnten Klasse.", "Hola, Tom, soy Lea Kurz. De décimo."],
    ["m", "Tom", "Lea! Wir haben uns ja völlig aus den Augen verloren.", "¡Lea! Si nos perdimos el rastro por completo."],
    ["f", "Lea", "Ich organisiere ein Klassentreffen. Am zwölften Juni.", "Estoy organizando un reencuentro. El doce de junio."],
    ["m", "Tom", "Schon zwanzig Jahre? Wie viele kommen?", "¿Ya veinte años? ¿Cuántos vienen?"],
    ["f", "Lea", "Bis jetzt achtzehn. Fünf finde ich einfach nicht.", "Hasta ahora, dieciocho. A cinco no los encuentro de ninguna manera."],
    ["m", "Tom", "Was ist eigentlich aus Jan Weber geworden?", "¿Y qué fue de Jan Weber?"],
    ["f", "Lea", "Der ist jetzt Pfarrer in Norwegen.", "Ahora es pastor en Noruega."],
    ["m", "Tom", "Jan? Der hat doch immer mein Pausengeld gestohlen!", "¿Jan? ¡Si siempre me robaba la plata del recreo!"],
    ["f", "Lea", "Er hat mir geschrieben, dass er sich entschuldigen will.", "Me escribió que quiere pedir perdón."],
    ["m", "Tom", "Nach zwanzig Jahren? Mit Zinsen?", "¿Después de veinte años? ¿Con intereses?"],
    ["f", "Lea", "Er bringt Lachs für alle mit. Also, kommst du?", "Trae salmón para todos. Entonces, ¿venís?"],
    ["m", "Tom", "Für Lachs verzeihe ich fast alles.", "Por salmón perdono casi todo."],
  ], [
    ch("¿Cuándo es el reencuentro?", ["El 12 de junio", "El 2 de julio", "El 20 de junio", "El 12 de enero"], "«Am zwölften Juni»"),
    ch("¿A cuántos no logra ubicar Lea?", ["A cinco", "A dieciocho", "A veinte", "A ninguno"], "«Fünf finde ich einfach nicht»"),
    ch("¿Qué es hoy Jan Weber?", ["Pastor", "Pescador", "Policía", "Cocinero"], "«Pfarrer in Norwegen»"),
    ch("¿Qué hacía Jan en la escuela?", ["Le robaba plata a Tom", "Le hacía la tarea", "Se dormía", "Tocaba en una banda"], "«mein Pausengeld gestohlen»"),
    tf("Tom y Lea se veían seguido.", false, "«völlig aus den Augen verloren»"),
    tf("Tom acepta ir.", true, "«Für Lachs verzeihe ich fast alles»"),
  ]),
  "geheimnis-b1": listening("un secreto familiar", "Seguir una charla larga entre hermanos.", "En la cocina de los padres", "Dos hermanos adultos", [
    ["f", "Anna", "Max, ich muss dir etwas erzählen. Es geht um Papa.", "Max, te tengo que contar algo. Es sobre papá."],
    ["m", "Max", "Ist er krank?", "¿Está enfermo?"],
    ["f", "Anna", "Nein. Versprich mir, dass du nichts verrätst!", "No. ¡Prometeme que no vas a contar nada!"],
    ["m", "Max", "Versprochen. Ich kann schweigen wie ein Grab.", "Prometido. Soy una tumba."],
    ["f", "Anna", "Papa geht jeden Donnerstag gar nicht zum Schach.", "Papá los jueves no va para nada a ajedrez."],
    ["m", "Max", "Sondern? Woher weißt du das überhaupt?", "¿Y entonces? ¿Y vos cómo sabés eso?"],
    ["f", "Anna", "Ich habe ihn gesehen. In einem Tanzstudio.", "Lo vi. En una academia de baile."],
    ["m", "Max", "Papa? Tanzen? Mit wem?", "¿Papá? ¿Bailar? ¿Con quién?"],
    ["f", "Anna", "Mit einem Lehrer. Er lernt Tango, für die goldene Hochzeit.", "Con un profesor. Está aprendiendo tango para las bodas de oro."],
    ["m", "Max", "Oh. Das ist ja wunderbar. Und Mama ahnt nichts?", "Oh. Qué maravilla. ¿Y mamá no sospecha nada?"],
    ["f", "Anna", "Nein. Und jetzt kommt das Beste: Mama geht dienstags auch nicht zum Yoga.", "No. Y ahora viene lo mejor: mamá los martes tampoco va a yoga."],
    ["m", "Max", "Sag nicht, dass sie denselben Lehrer hat!", "¡No me digas que tiene el mismo profesor!"],
  ], [
    ch("¿Qué cree la familia que hace el padre los jueves?", ["Jugar al ajedrez", "Bailar", "Nadar", "Trabajar"], "«gar nicht zum Schach»"),
    ch("¿Qué hace en realidad?", ["Aprende tango", "Ve a otra mujer", "Juega a las cartas", "Estudia"], "«Er lernt Tango»"),
    ch("¿Para qué ocasión?", ["Las bodas de oro", "Un cumpleaños", "Un concurso", "Un viaje"], "«für die goldene Hochzeit»"),
    ch("¿Qué insinúa Anna sobre la madre?", ["Que también toma clases de baile", "Que lo sabe todo", "Que está enferma", "Que está enojada"], "«Mama geht dienstags auch nicht zum Yoga»"),
    tf("El padre está enfermo.", false, "«Ist er krank?» – «Nein»"),
    tf("Anna vio al padre con sus propios ojos.", true, "«Ich habe ihn gesehen»"),
  ]),
  "allergie-b1": listening("una consulta por alergia", "Seguir una consulta médica larga.", "En el consultorio", "Una médica y un paciente", [
    ["f", "Frau Aydin", "Guten Tag, Herr Said. Welche Beschwerden haben Sie?", "Buen día, señor Said. ¿Qué síntomas tiene?"],
    ["m", "Herr Said", "Meine Augen jucken und tränen, und ich niese ständig.", "Me pican y me lloran los ojos, y estornudo todo el tiempo."],
    ["f", "Frau Aydin", "Seit wann geht das so?", "¿Desde cuándo está así?"],
    ["m", "Herr Said", "Seit Ende März. Draußen ist es am schlimmsten.", "Desde fines de marzo. Afuera es peor."],
    ["f", "Frau Aydin", "Das klingt nach Heuschnupfen. Hatten Sie das früher schon?", "Suena a alergia al polen. ¿Ya la tuvo antes?"],
    ["m", "Herr Said", "Nein, noch nie. In Kairo hatte ich nie Probleme.", "No, nunca. En El Cairo nunca tuve problemas."],
    ["f", "Frau Aydin", "Wir machen einen Test. Reagieren Sie allergisch auf Medikamente?", "Hacemos un test. ¿Es alérgico a algún medicamento?"],
    ["m", "Herr Said", "Nicht dass ich wüsste.", "No que yo sepa."],
    ["f", "Frau Aydin", "Gut. Waschen Sie abends Ihre Haare und schlafen Sie bei geschlossenem Fenster.", "Bien. Lávese el pelo a la noche y duerma con la ventana cerrada."],
    ["m", "Herr Said", "Und was kann ich noch tun?", "¿Y qué más puedo hacer?"],
    ["f", "Frau Aydin", "Meiden Sie Wiesen und blühende Bäume. Was sind Sie eigentlich von Beruf?", "Evite los pastos y los árboles en flor. ¿Y a qué se dedica usted?"],
    ["m", "Herr Said", "Gärtner.", "Soy jardinero."],
  ], [
    ch("¿Desde cuándo tiene síntomas?", ["Desde fines de marzo", "Desde mayo", "Desde hace un año", "Desde ayer"], "«Seit Ende März»"),
    ch("¿Qué sospecha la médica?", ["Alergia al polen", "Un resfrío", "Alergia a un remedio", "Gripe"], "«Das klingt nach Heuschnupfen»"),
    ch("¿Qué le aconseja para la noche?", ["Lavarse el pelo y cerrar la ventana", "Tomar té", "Dormir afuera", "Ducharse con agua fría"], "«Waschen Sie abends Ihre Haare …»"),
    ch("¿Por qué es complicado seguir el consejo?", ["Es jardinero", "Viaja mucho", "No tiene ventana", "Trabaja de noche"], "«Gärtner»"),
    tf("Ya tenía alergia en El Cairo.", false, "«hatte ich nie Probleme»"),
    tf("Le van a hacer un test.", true, "«Wir machen einen Test»"),
  ]),
  "fernbeziehung-b1": listening("consejos por radio", "Seguir un consultorio sentimental largo.", "En la radio", "Una locutora y un oyente", [
    ["f", "Frau Beck", "Sie sind auf Sendung! Mit wem spreche ich?", "¡Está al aire! ¿Con quién hablo?"],
    ["m", "Tom", "Mit Tom aus Bremen. Meine Freundin wohnt in Wien.", "Con Tom, de Bremen. Mi novia vive en Viena."],
    ["f", "Frau Beck", "Das ist weit. Wie oft sehen Sie sich?", "Es lejos. ¿Cada cuánto se ven?"],
    ["m", "Tom", "Einmal im Monat. Der Abschied fällt mir jedes Mal schwer.", "Una vez por mes. La despedida me cuesta cada vez."],
    ["f", "Frau Beck", "Und wie bleiben Sie in Kontakt?", "¿Y cómo se mantienen en contacto?"],
    ["m", "Tom", "Wir telefonieren jeden Abend. Aber dann streiten wir oft.", "Hablamos por teléfono todas las noches. Pero entonces nos peleamos seguido."],
    ["f", "Frau Beck", "Worüber denn?", "¿Y por qué?"],
    ["m", "Tom", "Über das Telefonieren. Sie findet es zu lang, ich zu kurz.", "Por las llamadas. A ella le parecen largas; a mí, cortas."],
    ["f", "Frau Beck", "Vertrauen ist wichtiger als tägliche Anrufe. Versuchen Sie es mal mit Briefen!", "La confianza es más importante que las llamadas diarias. ¡Pruebe con cartas!"],
    ["m", "Tom", "Mit Briefen? Auf Papier?", "¿Con cartas? ¿En papel?"],
    ["f", "Frau Beck", "Ja. Einen Brief liest man zehnmal. Einen Anruf vergisst man.", "Sí. Una carta se lee diez veces. Una llamada se olvida."],
    ["m", "Tom", "Danke, das mache ich. Kann ich Sie morgen wieder anrufen?", "Gracias, lo voy a hacer. ¿La puedo llamar mañana de nuevo?"],
  ], [
    ch("¿Dónde vive la novia de Tom?", ["En Viena", "En Bremen", "En Berlín", "En Zúrich"], "«wohnt in Wien»"),
    ch("¿Cada cuánto se ven?", ["Una vez por mes", "Todos los fines de semana", "Una vez por año", "Cada dos semanas"], "«Einmal im Monat»"),
    ch("¿Por qué se pelean?", ["Por la duración de las llamadas", "Por celos", "Por dinero", "Por la mudanza"], "«Sie findet es zu lang, ich zu kurz»"),
    ch("¿Qué aconseja la locutora?", ["Escribir cartas", "Llamar más", "Separarse", "Mudarse"], "«Versuchen Sie es mal mit Briefen!»"),
    tf("Las despedidas no le cuestan.", false, "«fällt mir jedes Mal schwer»"),
    tf("El pedido final muestra que a Tom le encanta llamar.", true, "«Kann ich Sie morgen wieder anrufen?»"),
  ]),
};

const T: Record<string, Lesson> = {
  "klassentreffen-b1": thema("palabras del reencuentro", "🏫", "Sumar palabras sobre la época escolar.", ["Estas palabras aparecen entre excompañeros."], ["Excompañeros."], [
    w("das Klassenfoto", "la foto del curso", "📸", "Das Klassenfoto von damals ist mir peinlich.", "La foto del curso de aquella época me da vergüenza."),
    w("der Mitschüler", "el compañero de clase", "🧑‍🎓", "Der Mitschüler von links ist heute Minister.", "El compañero de la izquierda es hoy ministro."),
    w("der Schulfreund", "el amigo de la escuela", "👬", "Der Schulfreund meines Vaters kommt jeden Sommer.", "El amigo de la escuela de mi padre viene todos los veranos."),
  ], [
    cz("Der ___ von links ist heute Minister.", "El compañero de la izquierda es hoy ministro.", ["Mitschüler", "Mitarbeiter", "Mittwoch", "Mitbewohner"], "Mitschüler", "Va a la misma clase."),
    cz("Das ___ von damals ist mir peinlich.", "La foto del curso de aquella época me da vergüenza.", ["Klassenfoto", "Klassenzimmer", "Fotoalbum", "Kaufhaus"], "Klassenfoto", "«Klasse» + «Foto»."),
    { kind: "build", es: "El amigo de la escuela de mi padre viene todos los veranos", answer: "Der Schulfreund meines Vaters kommt jeden Sommer", extra: ["mein", "Vater", "jedes"] },
    { kind: "write", es: "Decí que la foto del curso de aquella época te da vergüenza.", references: ["Das Klassenfoto von damals ist mir peinlich", "Mir ist das Klassenfoto von damals peinlich"] },
    { kind: "dictation", de: "Der Mitschüler von links ist heute Minister", es: "El compañero de la izquierda es hoy ministro" },
  ], "La foto en la pared", "Una hija y su padre", [
    ["f", "Mia", "Papa, wer ist der mit der Brille auf dem Klassenfoto?", "Papá, ¿quién es el de anteojos en la foto del curso?"],
    ["m", "Tom", "Das bin ich.", "Soy yo."],
    ["f", "Mia", "Und warum schauen alle zu dir?", "¿Y por qué te miran todos?"],
    ["m", "Tom", "Ich hatte gerade gesagt, dass die Kamera brennt.", "Es que acababa de decir que se prendía fuego la cámara."],
  ], [
    ch("¿Quién es el de anteojos?", ["El papá de Mia", "El profesor", "Un tío", "Un ministro"], "«Das bin ich»"),
    ch("¿Por qué lo miran todos?", ["Dijo que la cámara se incendiaba", "Se cayó", "Cantó", "Estaba llorando"], "«dass die Kamera brennt»"),
    tf("Todos miran a la cámara.", false, "«warum schauen alle zu dir?»"),
  ]),
  "geheimnis-b1": thema("palabras de secretos", "🗝️", "Sumar palabras sobre contar y callar.", ["Estas palabras aparecen cuando alguien habla de más."], ["Secretos."], [
    w("die Überraschungsparty", "la fiesta sorpresa", "🎉", "Die Überraschungsparty war nur für ihn keine Überraschung.", "La fiesta sorpresa no fue sorpresa solo para él."),
    w("die Plaudertasche", "el charlatán", "🗣️", "Die Plaudertasche in unserer Familie ist mein Onkel.", "El charlatán de nuestra familia es mi tío."),
    w("der Tratsch", "el chusmerío", "👂", "Der Tratsch im Treppenhaus beginnt um acht.", "El chusmerío en la escalera empieza a las ocho."),
  ], [
    cz("Der ___ im Treppenhaus beginnt um acht.", "El chusmerío en la escalera empieza a las ocho.", ["Tratsch", "Quatsch", "Deutschkurs", "Kitsch"], "Tratsch", "Hablar de los demás."),
    cz("Die ___ in unserer Familie ist mein Onkel.", "El charlatán de nuestra familia es mi tío.", ["Plaudertasche", "Handtasche", "Hosentasche", "Flasche"], "Plaudertasche", "«plaudern» = charlar."),
    { kind: "build", es: "La fiesta sorpresa no fue sorpresa solo para él", answer: "Die Überraschungsparty war nur für ihn keine Überraschung", extra: ["ihm", "nicht", "waren"] },
    { kind: "write", es: "Decí que el charlatán de su familia es tu tío.", references: ["Die Plaudertasche in unserer Familie ist mein Onkel", "Mein Onkel ist die Plaudertasche in unserer Familie"] },
    { kind: "dictation", de: "Der Tratsch im Treppenhaus beginnt um acht", es: "El chusmerío en la escalera empieza a las ocho" },
  ], "La vecina informada", "Dos vecinos en la escalera", [
    ["m", "Herr Neumann", "Frau Lenz, ich mag keinen Tratsch.", "Señora Lenz, no me gusta el chusmerío."],
    ["f", "Frau Lenz", "Ich auch nicht! Aber haben Sie das von Herrn Roth gehört?", "¡A mí tampoco! Pero ¿oyó lo del señor Roth?"],
    ["m", "Herr Neumann", "Nein. Und ich will es auch nicht wissen.", "No. Y tampoco lo quiero saber."],
    ["f", "Frau Lenz", "Gut, dann nicht. Schönen Tag!", "Bueno, entonces no. ¡Buen día!"],
    ["m", "Herr Neumann", "Warten Sie! Was denn?", "¡Espere! ¿Qué cosa?"],
  ], [
    ch("¿Sobre quién hay un chisme?", ["Sobre Herr Roth", "Sobre Frau Lenz", "Sobre el portero", "Sobre Herr Neumann"], "«das von Herrn Roth»"),
    ch("¿Qué hace al final Herr Neumann?", ["Pregunta igual", "Se va", "Se enoja", "Llama a Herr Roth"], "«Warten Sie! Was denn?»"),
    tf("A Herr Neumann de verdad no le interesa.", false, "Termina preguntando."),
  ]),
  "allergie-b1": thema("palabras de alergias", "🌾", "Sumar palabras sobre síntomas.", ["Estas palabras aparecen en el médico y en la farmacia."], ["Alergias."], [
    w("der Heuschnupfen", "la alergia al polen", "🤧", "Der Heuschnupfen beginnt bei mir im März.", "La alergia al polen me empieza en marzo."),
    w("der Ausschlag", "el sarpullido", "🔴", "Der Ausschlag ist nach zwei Tagen verschwunden.", "El sarpullido desapareció a los dos días."),
    w("das Nasenspray", "el aerosol nasal", "👃", "Das Nasenspray hilft nur ein paar Stunden.", "El aerosol nasal ayuda solo unas horas."),
  ], [
    cz("Der ___ ist nach zwei Tagen verschwunden.", "El sarpullido desapareció a los dos días.", ["Ausschlag", "Ausflug", "Vorschlag", "Ausgang"], "Ausschlag", "Manchas rojas en la piel."),
    cz("Der ___ beginnt bei mir im März.", "La alergia al polen me empieza en marzo.", ["Heuschnupfen", "Handschuh", "Winterschlaf", "Regenbogen"], "Heuschnupfen", "«Heu» + «Schnupfen»."),
    { kind: "build", es: "El aerosol nasal ayuda solo unas horas", answer: "Das Nasenspray hilft nur ein paar Stunden", extra: ["helfen", "Der", "Stunde"] },
    { kind: "write", es: "Decí que el sarpullido desapareció a los dos días.", references: ["Der Ausschlag ist nach zwei Tagen verschwunden", "Nach zwei Tagen ist der Ausschlag verschwunden"] },
    { kind: "dictation", de: "Der Heuschnupfen beginnt bei mir im März", es: "La alergia al polen me empieza en marzo" },
  ], "Rojo para el examen", "Un alumno y su madre", [
    ["m", "Tim", "Mama, ich habe einen Ausschlag! Ich kann nicht zur Schule.", "¡Mamá, tengo un sarpullido! No puedo ir a la escuela."],
    ["f", "Eva", "Zeig mal. Der geht mit Wasser weg.", "A ver. Este se va con agua."],
    ["m", "Tim", "Wirklich? Ein Wunder!", "¿En serio? ¡Un milagro!"],
    ["f", "Eva", "Nein, mein roter Lippenstift.", "No, mi lápiz labial rojo."],
  ], [
    ch("¿Qué quería evitar Tim?", ["Ir a la escuela", "Bañarse", "Comer verdura", "Ir al médico"], "«Ich kann nicht zur Schule»"),
    ch("¿Con qué se hizo el sarpullido?", ["Con lápiz labial", "Con tomate", "Con marcador", "Con pintura"], "«mein roter Lippenstift»"),
    tf("Tim está realmente enfermo.", false, "Se pintó con el lápiz labial."),
  ]),
  "fernbeziehung-b1": thema("palabras del amor a distancia", "💞", "Sumar palabras sobre extrañarse.", ["Estas palabras aparecen cuando la pareja vive lejos."], ["Lejos y cerca."], [
    w("das Wiedersehen", "el reencuentro", "🤗", "Das Wiedersehen am Gleis dauert immer zehn Minuten.", "El reencuentro en el andén dura siempre diez minutos."),
    w("der Liebesbrief", "la carta de amor", "💌", "Der Liebesbrief kam zwei Wochen nach der Trennung an.", "La carta de amor llegó dos semanas después de la separación."),
    w("der Videoanruf", "la videollamada", "📹", "Der Videoanruf ersetzt keine Umarmung.", "La videollamada no reemplaza un abrazo."),
  ], [
    cz("Der ___ ersetzt keine Umarmung.", "La videollamada no reemplaza un abrazo.", ["Videoanruf", "Notruf", "Beruf", "Einkauf"], "Videoanruf", "«Video» + «Anruf»."),
    cz("Das ___ am Gleis dauert immer zehn Minuten.", "El reencuentro en el andén dura siempre diez minutos.", ["Wiedersehen", "Fernsehen", "Aussehen", "Versehen"], "Wiedersehen", "Volver a verse."),
    { kind: "build", es: "La carta de amor llegó dos semanas después de la separación", answer: "Der Liebesbrief kam zwei Wochen nach der Trennung an", extra: ["vor", "die", "Woche"] },
    { kind: "write", es: "Decí que la videollamada no reemplaza un abrazo.", references: ["Der Videoanruf ersetzt keine Umarmung", "Ein Videoanruf ersetzt keine Umarmung"] },
    { kind: "dictation", de: "Das Wiedersehen am Gleis dauert immer zehn Minuten", es: "El reencuentro en el andén dura siempre diez minutos" },
  ], "Correo lento", "Dos exnovios se cruzan", [
    ["f", "Anna", "Max, gestern kam ein Liebesbrief von dir an.", "Max, ayer llegó una carta de amor tuya."],
    ["m", "Max", "Den habe ich vor drei Jahren geschickt!", "¡Esa la mandé hace tres años!"],
    ["f", "Anna", "Er war wirklich schön. Schade.", "Era muy linda, de verdad. Qué lástima."],
    ["m", "Max", "Warte auf den nächsten. Der kommt in zwei Jahren.", "Esperá la próxima. Llega en dos años."],
  ], [
    ch("¿Cuándo mandó Max la carta?", ["Hace tres años", "Ayer", "Hace dos semanas", "Hace un mes"], "«vor drei Jahren»"),
    ch("¿Qué le pareció la carta a Anna?", ["Linda", "Ridícula", "Larga", "Triste"], "«Er war wirklich schön»"),
    tf("El correo fue rápido.", false, "Tardó tres años."),
  ]),
};

const F = {
  "klassentreffen-b1": { prompt: "Escribile un mail a un excompañero que no ves hace años: quién sos, un recuerdo en común, qué fue de tu vida y proponé encontrarse.", focus: ["Unsere Wege haben sich getrennt", "In der Schule … / Was ist aus … geworden?", "Lass uns …"], minSentences: 6 },
  "geheimnis-b1": { prompt: "Contá una vez que se descubrió un secreto (real o inventado): cuál era, quién lo contó, cómo reaccionaron y qué aprendiste.", focus: ["Ich hatte versprochen, dass …", "Es ist … herausgerutscht", "… hätte es mir sagen können"], minSentences: 6 },
  "allergie-b1": { prompt: "Te invitaron a comer. Escribí un mail: agradecé, explicá qué alergia o intolerancia tenés, qué síntomas te da, qué podés comer y ofrecé llevar algo.", focus: ["Ich reagiere allergisch auf …", "Ich vertrage … nicht", "Ich könnte … mitbringen"], minSentences: 6 },
  "fernbeziehung-b1": { prompt: "¿Funcionan las relaciones a distancia? Escribí tu opinión en un foro: ventajas, problemas, un ejemplo y un consejo.", focus: ["Je …, desto …", "… fällt mir schwer", "Vertrauen ist wichtiger als …"], minSentences: 6 },
};

export const PACK_LEBEN_67: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
