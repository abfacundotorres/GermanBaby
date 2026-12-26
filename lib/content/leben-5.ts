// Gramática de B2 que faltaba: conectores dobles, pasiva de estado y con modales, Konjunktiv II del pasado y «lassen».
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Conectores dobles
  unit("zweiteilig", "Conectores dobles", "⚖️", "B2", "Pares como «je… desto» o «weder… noch» que unen dos ideas y hacen el texto más preciso.", [
    lesson("b2-zt-steigern", "Cuanto más… más…", "Usar je… desto, sowohl… als auch y weder… noch.", "📈", [
      v("je … desto", "cuanto más… más…", "📈", "Je mehr ich übe, desto besser spreche ich.", "Cuanto más practico, mejor hablo.", "Después de «je» el verbo va al final; después de «desto» sigue el orden normal con el verbo en segundo lugar."),
      v("sowohl … als auch", "tanto… como…", "🤝", "Sie spricht sowohl Deutsch als auch Spanisch.", "Habla tanto alemán como español."),
      v("weder … noch", "ni… ni…", "🚫", "Er hat weder Zeit noch Lust.", "No tiene ni tiempo ni ganas.", "No lleva «nicht» ni «kein» en la misma frase."),
    ], [
      cz("Je länger ich warte, ___ nervöser werde ich.", "Cuanto más espero, más nervioso me pongo.", ["desto", "als", "noch", "oder"], "desto", "«je… desto» pide comparativos en ambas partes."),
      cz("Er mag sowohl Kaffee ___ auch Tee.", "Le gusta tanto el café como el té.", ["als", "noch", "desto", "aber"], "als", "«sowohl… als auch»."),
      cz("Sie hat weder Geld ___ Zeit für eine Reise.", "No tiene ni dinero ni tiempo para un viaje.", ["noch", "als", "desto", "oder"], "noch", "«weder… noch»."),
      cz("Je mehr man liest, ___ mehr lernt man.", "Cuanto más se lee, más se aprende.", ["desto", "weder", "sowohl", "entweder"], "desto", "«je mehr… desto mehr»."),
      { kind: "build", es: "Cuanto más practico, mejor hablo", answer: "Je mehr ich übe, desto besser spreche ich", extra: ["weder", "noch", "sowohl"] },
      { kind: "write", es: "Decí que no tenés ni tiempo ni ganas.", references: ["Ich habe weder Zeit noch Lust", "Ich habe weder Lust noch Zeit"] },
      { kind: "dictation", de: "Sie spricht sowohl Deutsch als auch Spanisch", es: "Habla tanto alemán como español" },
      { kind: "speak", de: "Je länger ich warte, desto nervöser werde ich", es: "Cuanto más espero, más nervioso me pongo" },
    ], "Un estudiante de idiomas", "Dos compañeros hablan de aprender idiomas", [
      ["f", "Frau Noll", "Je mehr ich übe, desto leichter wird Deutsch.", "Cuanto más practico, más fácil se vuelve el alemán."],
      ["m", "Herr Brandt", "Ich habe weder Zeit noch Geduld. Ich übe nur im Zug.", "No tengo ni tiempo ni paciencia. Solo practico en el tren."],
      ["f", "Frau Noll", "Das reicht schon. Ich lese sowohl Zeitungen als auch Romane.", "Eso ya alcanza. Leo tanto diarios como novelas."],
      ["m", "Herr Brandt", "Je länger ich zuhöre, desto mehr verstehe ich.", "Cuanto más escucho, más entiendo."],
    ], [
      ch("¿Qué le falta a Herr Brandt?", ["Tiempo y paciencia", "Dinero", "Un libro", "Un diccionario"], "«weder Zeit noch Geduld»"),
      ch("¿Dónde practica?", ["En el tren", "En casa", "En el trabajo", "En el parque"], "«im Zug»"),
      tf("Frau Noll lee solo novelas.", false, "«sowohl Zeitungen als auch Romane»"),
    ], ["Los conectores dobles se aprenden como un par: si usás uno, siempre aparece el otro."], []),

    lesson("b2-zt-wahl", "Elegir y sumar", "Usar entweder… oder, nicht nur… sondern auch y zwar… aber.", "🔀", [
      v("entweder … oder", "o… o…", "🔀", "Wir fahren entweder mit dem Zug oder mit dem Bus.", "Viajamos o en tren o en colectivo.", "Después de «entweder» el verbo sigue en segundo lugar si ocupa la primera posición."),
      v("nicht nur … sondern auch", "no solo… sino también…", "➕", "Sie ist nicht nur klug, sondern auch freundlich.", "No solo es inteligente, sino también amable."),
      v("zwar … aber", "es cierto que… pero…", "↔️", "Das Auto ist zwar teuer, aber sehr gut.", "El auto es caro, es verdad, pero muy bueno."),
    ], [
      cz("Du musst dich entweder jetzt entscheiden ___ gar nicht.", "Tenés que decidirte o ahora o nunca.", ["oder", "sondern", "noch", "als"], "oder", "«entweder… oder»."),
      cz("Er ist nicht nur Arzt, ___ auch Musiker.", "No solo es médico, sino también músico.", ["sondern", "aber", "noch", "oder"], "sondern", "«nicht nur… sondern auch»."),
      cz("Das Essen ist ___ gut, aber teuer.", "La comida es buena, es verdad, pero cara.", ["zwar", "weder", "entweder", "je"], "zwar", "«zwar… aber» concede un punto."),
      cz("Wir bleiben nicht nur zu Hause, ___ gehen auch spazieren.", "No solo nos quedamos en casa, sino que también salimos a pasear.", ["sondern", "oder", "noch", "desto"], "sondern", "«nicht nur… sondern auch»."),
      { kind: "build", es: "Vamos o en tren o en colectivo", answer: "Wir fahren entweder mit dem Zug oder mit dem Bus", extra: ["weder", "noch", "sondern"] },
      { kind: "write", es: "Decí que la casa es chica, es verdad, pero linda.", references: ["Das Haus ist zwar klein, aber schön", "Das Haus ist zwar klein, aber sehr schön"] },
      { kind: "dictation", de: "Sie ist nicht nur klug, sondern auch freundlich", es: "No solo es inteligente, sino también amable" },
      { kind: "speak", de: "Das Auto ist zwar teuer, aber sehr gut", es: "El auto es caro, es verdad, pero muy bueno" },
    ], "Una elección difícil", "Dos amigos eligen un viaje", [
      ["f", "Mia", "Wir fahren entweder nach Wien oder nach Zürich.", "Viajamos o a Viena o a Zúrich."],
      ["m", "Ben", "Wien ist zwar billig, aber das Wetter ist schlecht.", "Viena es barata, es verdad, pero el clima es malo."],
      ["f", "Mia", "Zürich ist nicht nur teuer, sondern auch klein.", "Zúrich no solo es cara, sino también chica."],
      ["m", "Ben", "Dann nehmen wir Wien und packen den Regenschirm ein.", "Entonces vamos a Viena y llevamos el paraguas."],
    ], [
      ch("¿Qué ciudades consideran?", ["Viena y Zúrich", "Berlín y Hamburgo", "Roma y París", "Bonn y Köln"], "«nach Wien oder nach Zürich»"),
      ch("¿Cuál es el problema de Viena?", ["El clima", "El precio", "La distancia", "El idioma"], "«das Wetter ist schlecht»"),
      tf("Deciden ir a Zúrich.", false, "«Dann nehmen wir Wien»"),
    ], ["Estos pares sirven para decidir, comparar y conceder: son básicos en un texto de opinión."], []),

    lesson("b2-zt-abwaegen", "Sopesar ventajas y desventajas", "Usar einerseits… andererseits y los pares de contraste para argumentar.", "⚖️", [
      v("einerseits … andererseits", "por un lado… por otro…", "⚖️", "Einerseits möchte ich reisen, andererseits fehlt mir das Geld.", "Por un lado quiero viajar, por otro me falta plata.", "Después de «andererseits» el verbo va en segundo lugar."),
      v("teils … teils", "en parte… en parte…", "🌗", "Das Wetter war teils sonnig, teils regnerisch.", "El clima fue en parte soleado, en parte lluvioso."),
    ], [
      cz("___ ist die Stadt schön, andererseits ist sie sehr laut.", "Por un lado la ciudad es linda, por otro es muy ruidosa.", ["Einerseits", "Entweder", "Weder", "Zwar"], "Einerseits", "«einerseits… andererseits»."),
      cz("Das Buch war teils lustig, ___ traurig.", "El libro fue en parte divertido, en parte triste.", ["teils", "weder", "je", "nur"], "teils", "«teils… teils»."),
      cz("Einerseits mag ich Berlin, ___ ist es mir zu groß.", "Por un lado me gusta Berlín, por otro me parece demasiado grande.", ["andererseits", "entweder", "teils", "sondern"], "andererseits", "«andererseits» cierra el par."),
      cz("Das Wetter war ___ kalt, teils nass.", "El clima fue en parte frío, en parte húmedo.", ["teils", "weder", "je", "entweder"], "teils", "«teils… teils»."),
      { kind: "build", es: "Por un lado quiero viajar, por otro me falta plata", answer: "Einerseits möchte ich reisen, andererseits fehlt mir das Geld", extra: ["teils", "weder", "noch"] },
      { kind: "write", es: "Decí que el clima fue en parte soleado, en parte lluvioso.", references: ["Das Wetter war teils sonnig, teils regnerisch", "Das Wetter war teils sonnig, teils verregnet"] },
      { kind: "dictation", de: "Einerseits möchte ich reisen, andererseits fehlt mir Geld", es: "Por un lado quiero viajar, por otro me falta plata" },
      { kind: "speak", de: "Das Wetter war teils sonnig, teils regnerisch", es: "El clima fue en parte soleado, en parte lluvioso" },
    ], "Un trabajo nuevo", "Dos colegas hablan de una oferta", [
      ["f", "Frau Roth", "Einerseits ist das Gehalt gut, andererseits ist der Weg weit.", "Por un lado el sueldo es bueno, por otro el camino es largo."],
      ["m", "Herr Said", "Die Arbeit ist teils spannend, teils langweilig.", "El trabajo es en parte interesante, en parte aburrido."],
      ["f", "Frau Roth", "Ich mache eine Liste mit Vorteilen und Nachteilen.", "Hago una lista de ventajas y desventajas."],
      ["m", "Herr Said", "Gute Idee. Dann entscheiden wir mit klarem Kopf.", "Buena idea. Entonces decidimos con la cabeza clara."],
    ], [
      ch("¿Cómo es el sueldo?", ["Bueno", "Malo", "Igual al actual", "No se sabe"], "«das Gehalt gut»"),
      ch("¿Qué hará Frau Roth?", ["Una lista de ventajas y desventajas", "Renunciar", "Pedir aumento", "Cambiar de ciudad"], "«Liste mit Vorteilen und Nachteilen»"),
      tf("El trabajo les parece solo aburrido.", false, "«teils spannend, teils langweilig»"),
    ], ["En un texto de opinión, estos pares muestran que ves los dos lados antes de decidir."], [
      { title: "Pares que organizan un argumento", body: ["Cada par funciona como una bisagra: el primer elemento abre la idea y el segundo la cierra. No se pueden usar sueltos."], table: { head: ["Par", "Función", "Ejemplo"], rows: [["je… desto", "proporción", "Je mehr, desto besser."], ["sowohl… als auch", "sumar", "sowohl Tee als auch Kaffee"], ["weder… noch", "negar dos cosas", "weder Zeit noch Geld"], ["entweder… oder", "elegir", "entweder heute oder morgen"], ["nicht nur… sondern auch", "ampliar", "nicht nur klug, sondern auch nett"], ["zwar… aber", "conceder", "zwar teuer, aber gut"], ["einerseits… andererseits", "contrastar", "einerseits Geld, andererseits Zeit"]] } },
    ]),
  ], "Sos un compañero de debate alemán. Tuteás al usuario (du). Le planteás un tema y le pedís que dé su opinión usando pares como «einerseits… andererseits» o «je… desto»; si se equivoca, lo corregís.", "Hallo! Sollte man in der Großstadt oder auf dem Land leben? Antworte mit 'einerseits … andererseits'.", "¡Hola! ¿Conviene vivir en la gran ciudad o en el campo? Respondé con «einerseits… andererseits»."),

  // ───────────────────────── Pasiva de estado y con modales
  unit("zustandspassiv", "Pasiva: estado y modales", "🔧", "B2", "«Das Büro ist geöffnet» (estado) frente a «Das Büro wird geöffnet» (proceso), y la pasiva con modales: «muss repariert werden».", [
    lesson("b2-zp-zustand", "Estado: sein + participio", "Distinguir un estado resultante (sein + Partizip II) de la acción (werden + Partizip II).", "🚪", [
      v("ist geöffnet", "está abierto", "🚪", "Das Museum ist bis 18 Uhr geöffnet.", "El museo está abierto hasta las 18.", "Es un estado; la acción sería «wird geöffnet»."),
      v("ist geschlossen", "está cerrado", "🔒", "Am Sonntag ist die Bank geschlossen.", "El domingo el banco está cerrado."),
      v("ist vergriffen", "está agotado (libro)", "📚", "Das Buch ist leider vergriffen.", "El libro lamentablemente está agotado."),
    ], [
      cz("Die Tür ___ schon geschlossen.", "La puerta ya está cerrada.", ["ist", "wird", "wurde", "hat"], "ist", "Estado resultante: sein + participio."),
      cz("Um acht Uhr ___ die Tür geschlossen.", "A las ocho se cierra la puerta.", ["wird", "ist", "hat", "war"], "wird", "Proceso: werden + participio."),
      cz("Das Geschäft ___ von Montag bis Samstag geöffnet.", "El negocio está abierto de lunes a sábado.", ["ist", "wird", "hat", "wurde"], "ist", "Estado: sein + participio."),
      cz("Zuerst ___ das Fenster geöffnet, dann der Raum gelüftet.", "Primero se abre la ventana, después se ventila el cuarto.", ["wird", "ist", "hat", "war"], "wird", "Secuencia de acciones: werden."),
      { kind: "build", es: "El museo está abierto hasta las seis", answer: "Das Museum ist bis sechs Uhr geöffnet", extra: ["wird", "geöffnet", "wurde"].filter((x) => x !== "geöffnet").concat(["war"]) },
      { kind: "write", es: "Decí que el banco está cerrado el domingo.", references: ["Am Sonntag ist die Bank geschlossen", "Die Bank ist am Sonntag geschlossen"] },
      { kind: "dictation", de: "Das Buch ist leider vergriffen", es: "El libro lamentablemente está agotado" },
      { kind: "speak", de: "Das Museum ist bis achtzehn Uhr geöffnet", es: "El museo está abierto hasta las dieciocho" },
    ], "En la ventanilla", "Una clienta pregunta por el horario", [
      ["f", "Frau Keller", "Entschuldigung, ist die Bibliothek schon geöffnet?", "Disculpe, ¿la biblioteca ya está abierta?"],
      ["m", "Herr Wolf", "Nein, sie wird erst um neun Uhr geöffnet.", "No, recién se abre a las nueve."],
      ["f", "Frau Keller", "Und ist das Buch noch da?", "¿Y el libro todavía está?"],
      ["m", "Herr Wolf", "Leider nicht. Es ist vergriffen.", "Lamentablemente no. Está agotado."],
    ], [
      ch("¿A qué hora se abre la biblioteca?", ["A las nueve", "A las ocho", "A las diez", "A las doce"], "«um neun Uhr geöffnet»"),
      ch("¿Qué pasa con el libro?", ["Está agotado", "Está en préstamo", "Está roto", "Está en otra sala"], "«vergriffen»"),
      tf("La biblioteca ya está abierta.", false, "«erst um neun Uhr»"),
    ], ["Con «sein» ves el resultado; con «werden» ves el proceso. Es una de las diferencias que más se confunden."], []),

    lesson("b2-zp-vorgang", "Proceso y resultado", "Usar werden y sein con participio para contar qué se hace y cómo queda.", "🛠️", [
      v("ist vorbereitet", "está preparado", "🧰", "Das Zimmer ist für die Gäste vorbereitet.", "El cuarto está preparado para los invitados."),
      v("ist erledigt", "está resuelto", "✅", "Die Sache ist endlich erledigt.", "El asunto por fin está resuelto."),
      v("ist repariert worden", "fue reparado", "🔧", "Das Auto ist gestern repariert worden.", "El auto fue reparado ayer.", "Perfecto de la pasiva: sein + participio + worden."),
    ], [
      cz("Der Tisch ___ schon gedeckt.", "La mesa ya está puesta.", ["ist", "wird", "wurde", "hat"], "ist", "Resultado: sein."),
      cz("Gerade ___ der Tisch gedeckt.", "Justo ahora se pone la mesa.", ["wird", "ist", "hat", "war"], "wird", "Acción en curso: werden."),
      cz("Das Fenster ist gestern repariert ___.", "La ventana fue reparada ayer.", ["worden", "geworden", "wurde", "werden"], "worden", "Pasiva en perfecto: «worden»."),
      cz("Der Antrag ___ bereits bearbeitet.", "La solicitud ya está procesada.", ["ist", "wird", "wurde", "hat"], "ist", "Estado: sein + participio."),
      { kind: "build", es: "El auto fue reparado ayer", answer: "Das Auto ist gestern repariert worden", extra: ["wurde", "geworden", "wird"] },
      { kind: "write", es: "Decí que el asunto por fin está resuelto.", references: ["Die Sache ist endlich erledigt", "Die Sache ist endlich erledigt worden"] },
      { kind: "dictation", de: "Das Zimmer ist für die Gäste vorbereitet", es: "El cuarto está preparado para los invitados" },
      { kind: "speak", de: "Das Auto ist gestern repariert worden", es: "El auto fue reparado ayer" },
    ], "Antes de la visita", "Dos compañeros preparan una visita", [
      ["f", "Frau Dietz", "Ist das Zimmer schon vorbereitet?", "¿El cuarto ya está preparado?"],
      ["m", "Herr Roth", "Ja, es ist gestern aufgeräumt worden. Nur der Tisch wird noch gedeckt.", "Sí, ayer fue ordenado. Solo falta poner la mesa."],
      ["f", "Frau Dietz", "Und die Heizung? Sie ist doch kaputt.", "¿Y la calefacción? Está rota."],
      ["m", "Herr Roth", "Sie ist heute früh repariert worden. Alles ist erledigt.", "Se arregló hoy temprano. Todo está resuelto."],
    ], [
      ch("¿Cuándo se ordenó el cuarto?", ["Ayer", "Hoy", "La semana pasada", "Mañana"], "«gestern aufgeräumt worden»"),
      ch("¿Qué falta hacer?", ["Poner la mesa", "Limpiar", "Arreglar la luz", "Comprar comida"], "«der Tisch wird noch gedeckt»"),
      tf("La calefacción sigue rota.", false, "«heute früh repariert worden»"),
    ], ["En el perfecto de la pasiva aparece «worden», no «geworden»: es un detalle que se evalúa seguido."], []),

    lesson("b2-zp-modal", "Pasiva con modales", "Formar frases como «muss repariert werden» o «kann gelöst werden».", "⚙️", [
      v("muss repariert werden", "tiene que ser reparado", "🔧", "Die Heizung muss repariert werden.", "La calefacción tiene que ser reparada."),
      v("kann gelöst werden", "puede resolverse", "🧩", "Das Problem kann gelöst werden.", "El problema puede resolverse."),
      v("darf nicht vergessen werden", "no debe olvidarse", "⚠️", "Die Frist darf nicht vergessen werden.", "El plazo no debe olvidarse."),
      v("soll gebaut werden", "se debe construir", "🏗️", "Hier soll eine Schule gebaut werden.", "Aquí se debe construir una escuela."),
    ], [
      cz("Das Dach muss bald repariert ___.", "El techo tiene que ser reparado pronto.", ["werden", "worden", "wird", "geworden"], "werden", "Modal + participio + werden (infinitivo)."),
      cz("Die Aufgabe kann leicht gelöst ___.", "La tarea se puede resolver fácil.", ["werden", "worden", "wurde", "ist"], "werden", "Modal + participio + werden."),
      cz("Das darf nicht vergessen ___.", "Eso no debe olvidarse.", ["werden", "worden", "ist", "wird"], "werden", "Modal + participio + werden."),
      cz("Die Brücke ___ nächstes Jahr gebaut werden.", "El puente se debe construir el año próximo.", ["soll", "wird", "ist", "hat"], "soll", "«sollen» expresa un plan."),
      { kind: "build", es: "La calefacción tiene que ser reparada", answer: "Die Heizung muss repariert werden", extra: ["worden", "wird", "ist"] },
      { kind: "write", es: "Decí que el problema puede resolverse.", references: ["Das Problem kann gelöst werden", "Das Problem kann gelöst werden."] },
      { kind: "dictation", de: "Die Frist darf nicht vergessen werden", es: "El plazo no debe olvidarse" },
      { kind: "speak", de: "Hier soll eine Schule gebaut werden", es: "Aquí se debe construir una escuela" },
    ], "Una reunión de vecinos", "Dos vecinos hablan de arreglos", [
      ["f", "Frau Lenz", "Die Straße muss repariert werden. Das Loch wird immer größer.", "La calle tiene que ser reparada. El pozo es cada vez más grande."],
      ["m", "Herr Brandt", "Und hier soll ein Spielplatz gebaut werden.", "Y acá se debe construir un parque infantil."],
      ["f", "Frau Lenz", "Das kann sicher gelöst werden, wenn alle mitmachen.", "Eso seguro se puede resolver si todos participan."],
      ["m", "Herr Brandt", "Die Frist darf aber nicht vergessen werden.", "Pero el plazo no debe olvidarse."],
    ], [
      ch("¿Qué tiene que ser reparado?", ["La calle", "El techo", "La escuela", "La plaza"], "«Die Straße muss repariert werden»"),
      ch("¿Qué se debe construir?", ["Un parque infantil", "Un banco", "Una escuela", "Un museo"], "«Spielplatz gebaut werden»"),
      tf("Herr Brandt dice que el plazo no importa.", false, "«Die Frist darf aber nicht vergessen werden»"),
    ], ["Con un modal la pasiva termina en «werden» al final: Modal + participio + werden."], [
      { title: "Pasiva: tres formas", body: ["Presente: wird repariert. Perfecto: ist repariert worden. Con modal: muss repariert werden. El participio siempre va antes del verbo final."], table: { head: ["Forma", "Estructura", "Ejemplo"], rows: [["Presente", "werden + participio", "Das Auto wird repariert."], ["Perfecto", "sein + participio + worden", "Das Auto ist repariert worden."], ["Con modal", "modal + participio + werden", "Das Auto muss repariert werden."], ["Estado", "sein + participio", "Das Auto ist repariert."]] } },
    ]),
  ], "Sos un compañero alemán que repasa la pasiva. Tuteás al usuario (du). Le describís una escena (un cuarto, un auto, una calle) y le pedís que diga qué está hecho y qué hay que hacer, usando sein, werden y modales con participio.", "Hallo! Schau dir ein Zimmer an: Das Fenster ist kaputt. Was muss gemacht werden?", "¡Hola! Mirá un cuarto: la ventana está rota. ¿Qué hay que hacer?"),

  // ───────────────────────── Konjunktiv II del pasado
  unit("konj2-vergangenheit", "Lo que pudo haber sido", "🕰️", "B2", "«Hätte» y «wäre» con participio para hablar de lo que no ocurrió, y con modales para reproches y arrepentimientos.", [
    lesson("b2-k2-konjunktiv", "Hätte y wäre + participio", "Formar el Konjunktiv II del pasado con hätte o wäre.", "🕰️", [
      v("wäre gekommen", "habría venido", "🚶", "Wenn er Zeit gehabt hätte, wäre er gekommen.", "Si hubiera tenido tiempo, habría venido.", "Verbos de movimiento y cambio de estado usan «wäre»."),
      v("hätte gewusst", "habría sabido", "💡", "Wenn ich das gewusst hätte, hätte ich angerufen.", "Si lo hubiera sabido, habría llamado.", "La mayoría de los verbos usa «hätte»."),
    ], [
      cz("Wenn ich Zeit gehabt hätte, ___ ich gekommen.", "Si hubiera tenido tiempo, habría venido.", ["wäre", "hätte", "würde", "bin"], "wäre", "«kommen» usa «sein»: wäre gekommen."),
      cz("Wenn er das gewusst ___, hätte er angerufen.", "Si lo hubiera sabido, habría llamado.", ["hätte", "wäre", "würde", "hat"], "hätte", "«wissen» usa «haben»: hätte gewusst."),
      cz("Sie ___ gern geblieben, aber der Zug fuhr.", "Se habría quedado con gusto, pero el tren salió.", ["wäre", "hätte", "würde", "ist"], "wäre", "«bleiben» usa «sein»."),
      cz("Wir ___ mehr gelernt, wenn wir Zeit gehabt hätten.", "Habríamos aprendido más si hubiéramos tenido tiempo.", ["hätten", "wären", "würden", "sind"], "hätten", "«lernen» usa «haben»."),
      { kind: "build", es: "Si lo hubiera sabido, habría llamado", answer: "Wenn ich das gewusst hätte, hätte ich angerufen", extra: ["wäre", "wüsste", "würde"] },
      { kind: "write", es: "Decí que habrías venido si hubieras tenido tiempo.", references: ["Wenn ich Zeit gehabt hätte, wäre ich gekommen", "Ich wäre gekommen, wenn ich Zeit gehabt hätte"] },
      { kind: "dictation", de: "Wenn er Zeit gehabt hätte, wäre er gekommen", es: "Si hubiera tenido tiempo, habría venido" },
      { kind: "speak", de: "Wenn ich das gewusst hätte, hätte ich angerufen", es: "Si lo hubiera sabido, habría llamado" },
    ], "Una fiesta perdida", "Dos amigos hablan de una fiesta", [
      ["f", "Lea", "Warum bist du nicht gekommen? Die Party war toll!", "¿Por qué no viniste? ¡La fiesta estuvo genial!"],
      ["m", "Tom", "Wenn ich das gewusst hätte, wäre ich gekommen.", "Si lo hubiera sabido, habría venido."],
      ["f", "Lea", "Ich habe dir doch eine Nachricht geschickt!", "¡Pero te mandé un mensaje!"],
      ["m", "Tom", "Wenn mein Handy nicht kaputt gewesen wäre, hätte ich sie gesehen.", "Si mi celular no hubiera estado roto, lo habría visto."],
    ], [
      ch("¿Por qué Tom no fue a la fiesta?", ["No supo de la invitación", "Estaba enfermo", "Tenía trabajo", "No quería"], "«Wenn ich das gewusst hätte»"),
      ch("¿Qué le pasó a su celular?", ["Estaba roto", "Estaba apagado", "Lo perdió", "Sin batería"], "«kaputt gewesen»"),
      tf("Lea no le mandó ningún mensaje.", false, "«Ich habe dir doch eine Nachricht geschickt»"),
    ], ["El Konjunktiv II del pasado usa el auxiliar del perfecto (haben o sein) en forma de Konjunktiv II más el participio."], []),

    lesson("b2-k2-modal", "Hätte con modales", "Usar hätte + infinitivo + modal para reproches y consejos tardíos.", "💬", [
      v("hätte anrufen sollen", "debería haber llamado", "📞", "Ich hätte früher anrufen sollen.", "Debería haber llamado antes.", "Con modal el orden es: hätte + infinitivo + modal en infinitivo."),
      v("hätte kommen können", "podría haber venido", "🚪", "Er hätte gestern kommen können.", "Podría haber venido ayer."),
      v("hätte bleiben müssen", "tendría que haberse quedado", "🛑", "Sie hätte zu Hause bleiben müssen.", "Tendría que haberse quedado en casa."),
    ], [
      cz("Du ___ mich anrufen sollen.", "Deberías haberme llamado.", ["hättest", "wärst", "würdest", "hast"], "hättest", "«hättest» + infinitivo + sollen."),
      cz("Er hätte früher aufstehen ___.", "Tendría que haberse levantado antes.", ["müssen", "gemusst", "muss", "musste"], "müssen", "Infinitivo doble: hätte + infinitivo + müssen."),
      cz("Wir ___ pünktlich losfahren sollen.", "Deberíamos haber salido a horario.", ["hätten", "wären", "würden", "sind"], "hätten", "«hätten» + infinitivo + sollen."),
      cz("Sie hätte mehr lernen ___.", "Podría haber estudiado más.", ["können", "gekonnt", "kann", "konnte"], "können", "Infinitivo doble con «können»."),
      { kind: "build", es: "Debería haber llamado antes", answer: "Ich hätte früher anrufen sollen", extra: ["wäre", "gesollt", "rufen"] },
      { kind: "write", es: "Decí que él podría haber venido ayer.", references: ["Er hätte gestern kommen können", "Gestern hätte er kommen können"] },
      { kind: "dictation", de: "Du hättest mich anrufen sollen", es: "Deberías haberme llamado" },
      { kind: "speak", de: "Ich hätte früher anrufen sollen", es: "Debería haber llamado antes" },
    ], "Un reproche", "Dos amigos hablan de un error", [
      ["f", "Eva", "Du hättest mir sagen sollen, dass du kommst.", "Deberías haberme dicho que venías."],
      ["m", "Jan", "Ich weiß. Ich hätte früher anrufen müssen.", "Ya sé. Tendría que haber llamado antes."],
      ["f", "Eva", "Wir hätten zusammen essen können.", "Podríamos haber comido juntos."],
      ["m", "Jan", "Das nächste Mal klappt es besser.", "La próxima vez sale mejor."],
    ], [
      ch("¿Qué le reprocha Eva a Jan?", ["No avisó que venía", "Llegó tarde", "No trajo nada", "Se fue temprano"], "«hättest mir sagen sollen»"),
      ch("¿Qué podrían haber hecho juntos?", ["Comer", "Viajar", "Estudiar", "Trabajar"], "«zusammen essen können»"),
      tf("Jan niega su error.", false, "«Ich weiß»"),
    ], ["En el infinitivo doble, el modal va en infinitivo, no en participio: «anrufen sollen», nunca «anrufen gesollt»."], []),

    lesson("b2-k2-bedauern", "Arrepentimientos y sorpresas", "Expresar arrepentimiento, sorpresa y comparación con lo que no ocurrió.", "😮", [
      v("wäre gern geblieben", "se habría quedado con gusto", "🏠", "Ich wäre gern länger geblieben.", "Me habría quedado más tiempo con gusto."),
      v("hätte nicht gedacht", "no habría pensado", "🤯", "Das hätte ich nicht gedacht!", "¡Eso no lo habría pensado!"),
      v("wäre besser gewesen", "habría sido mejor", "👍", "Es wäre besser gewesen, früher zu gehen.", "Habría sido mejor irse antes."),
    ], [
      cz("Das ___ ich nie gedacht!", "¡Eso nunca lo habría pensado!", ["hätte", "wäre", "würde", "habe"], "hätte", "«denken» usa «haben»."),
      cz("Es ___ besser gewesen, nichts zu sagen.", "Habría sido mejor no decir nada.", ["wäre", "hätte", "würde", "ist"], "wäre", "«sein» usa «sein» en el pasado."),
      cz("Ich wäre gern ___, aber ich musste arbeiten.", "Me habría quedado con gusto, pero tuve que trabajar.", ["geblieben", "bleiben", "geblieb", "bliebe"], "geblieben", "Participio de «bleiben»."),
      cz("Mit etwas mehr Zeit ___ wir es geschafft.", "Con un poco más de tiempo lo habríamos logrado.", ["hätten", "wären", "würden", "sind"], "hätten", "«schaffen» usa «haben»."),
      { kind: "build", es: "Eso no lo habría pensado", answer: "Das hätte ich nicht gedacht", extra: ["wäre", "gedenkt", "dachte"] },
      { kind: "write", es: "Decí que habría sido mejor irse antes.", references: ["Es wäre besser gewesen, früher zu gehen", "Es wäre besser gewesen, früher zu gehen."] },
      { kind: "dictation", de: "Ich wäre gern länger geblieben", es: "Me habría quedado más tiempo con gusto" },
      { kind: "speak", de: "Das hätte ich nicht gedacht", es: "Eso no lo habría pensado" },
    ], "Después de las vacaciones", "Dos amigos cuentan su viaje", [
      ["f", "Mia", "Das Wetter war traumhaft. Ich wäre gern länger geblieben.", "El clima fue de ensueño. Me habría quedado más tiempo con gusto."],
      ["m", "Ben", "Das hätte ich nicht gedacht. Du hasst doch das Meer.", "Eso no lo habría pensado. Si odiás el mar."],
      ["f", "Mia", "Früher ja. Es wäre ein Fehler gewesen, nicht zu fahren.", "Antes sí. Habría sido un error no viajar."],
      ["m", "Ben", "Dann nehmen wir nächstes Jahr beide Urlaub.", "Entonces el año próximo nos tomamos los dos vacaciones."],
    ], [
      ch("¿Cómo fue el clima?", ["De ensueño", "Malo", "Frío", "Húmedo"], "«traumhaft»"),
      ch("¿Qué no habría pensado Ben?", ["Que a Mia le gustara el mar", "Que lloviera", "Que fuera caro", "Que viajara sola"], "«Du hasst doch das Meer»"),
      tf("Mia cree que viajar fue un error.", false, "«ein Fehler gewesen, nicht zu fahren»"),
    ], ["Estas frases son comunes en conversaciones y en el examen oral: sirven para lamentar, sorprenderse o comparar."], [
      { title: "Konjunktiv II del pasado", body: ["Auxiliar en Konjunktiv II (hätte / wäre) + participio. Con modales: hätte + infinitivo + modal en infinitivo."], table: { head: ["Idea", "Estructura", "Ejemplo"], rows: [["Condición irreal", "hätte/wäre + participio", "Wenn ich gewusst hätte, wäre ich gekommen."], ["Reproche", "hätte + infinitivo + sollen", "Du hättest anrufen sollen."], ["Posibilidad perdida", "hätte + infinitivo + können", "Er hätte kommen können."], ["Arrepentimiento", "wäre gern + participio", "Ich wäre gern geblieben."]] } },
    ]),
  ], "Sos un amigo alemán que habla de cosas del pasado que no ocurrieron. Tuteás al usuario (du). Le preguntás qué habría hecho en cierta situación y le pedís que responda con «hätte» o «wäre» y un participio.", "Hallo! Was hättest du letztes Wochenende gemacht, wenn das Wetter schön gewesen wäre?", "¡Hola! ¿Qué habrías hecho el fin de semana pasado si el clima hubiera sido lindo?"),

  // ───────────────────────── Lassen
  unit("lassen-plus", "Los usos de «lassen»", "🔁", "B2", "Dejar, mandar a hacer y «se puede» con un solo verbo: lassen, sich lassen y sus combinaciones.", [
    lesson("b2-lassen-erlauben", "Lassen: dejar", "Usar lassen con el sentido de dejar, permitir o abandonar.", "🔓", [
      v("liegen lassen", "dejar (olvidado)", "📎", "Ich habe meinen Schirm im Zug liegen lassen.", "Dejé mi paraguas en el tren."),
      v("stehen lassen", "dejar (parado)", "🚗", "Er hat das Auto in der Garage stehen lassen.", "Dejó el auto en el garaje."),
      v("gehen lassen", "dejar ir", "🚶", "Lass ihn bitte gehen!", "¡Dejalo ir, por favor!"),
      v("fallen lassen", "dejar caer", "💥", "Sie hat die Tasse fallen lassen.", "Dejó caer la taza."),
    ], [
      cz("Ich habe den Schlüssel auf dem Tisch ___ lassen.", "Dejé la llave sobre la mesa.", ["liegen", "legen", "gelegen", "liege"], "liegen", "«liegen lassen» = dejar olvidado."),
      cz("Er hat die Tasse ___ lassen.", "Dejó caer la taza.", ["fallen", "gefallen", "fiel", "fällt"], "fallen", "«fallen lassen» = dejar caer."),
      cz("Lass mich bitte in Ruhe ___.", "Dejame en paz, por favor.", ["arbeiten", "gearbeitet", "arbeitet", "arbeite"], "arbeiten", "«lassen» + infinitivo sin «zu»."),
      cz("Wir haben die Kinder draußen spielen ___.", "Dejamos a los chicos jugar afuera.", ["lassen", "gelassen", "ließen", "lasst"], "lassen", "Infinitivo doble en la oración subordinada."),
      { kind: "build", es: "Dejé mi paraguas en el tren", answer: "Ich habe meinen Schirm im Zug liegen lassen", extra: ["gelassen", "legen", "stehen"] },
      { kind: "write", es: "Decí que dejaste caer la taza.", references: ["Ich habe die Tasse fallen lassen", "Ich habe die Tasse fallen lassen."] },
      { kind: "dictation", de: "Er hat das Auto in der Garage stehen lassen", es: "Dejó el auto en el garaje" },
      { kind: "speak", de: "Lass ihn bitte gehen", es: "Dejalo ir, por favor" },
    ], "En la estación", "Dos viajeros hablan de un olvido", [
      ["f", "Frau Roth", "Ich habe meinen Schirm im Zug liegen lassen.", "Dejé mi paraguas en el tren."],
      ["m", "Herr Hahn", "Dann rufen Sie beim Fundbüro an. Lassen Sie sich nicht entmutigen.", "Entonces llame a objetos perdidos. No se desanime."],
      ["f", "Frau Roth", "Und wenn ihn niemand gefunden hat?", "¿Y si nadie lo encontró?"],
      ["m", "Herr Hahn", "Dann kaufen Sie einen neuen. Nehmen Sie es leicht.", "Entonces compre uno nuevo. Tómelo con calma."],
    ], [
      ch("¿Qué dejó Frau Roth en el tren?", ["Su paraguas", "Su valija", "Su celular", "Su billetera"], "«meinen Schirm im Zug liegen lassen»"),
      ch("¿Adónde le sugieren llamar?", ["A objetos perdidos", "A la policía", "A un taxi", "A su casa"], "«Fundbüro»"),
      tf("Herr Hahn le aconseja desesperarse.", false, "«nehmen Sie es leicht»"),
    ], ["«Lassen» como verbo principal con infinitivo no lleva «zu»: es un verbo modal en la práctica."], []),

    lesson("b2-lassen-machen", "Mandar a hacer", "Usar lassen para pedirle a otro que haga algo por vos.", "✂️", [
      v("reparieren lassen", "mandar a reparar", "🔧", "Ich muss mein Fahrrad reparieren lassen.", "Tengo que mandar a reparar mi bicicleta."),
      v("schneiden lassen", "hacerse cortar", "✂️", "Morgen lasse ich mir die Haare schneiden.", "Mañana me hago cortar el pelo.", "Con el pronombre en dativo: «mir die Haare schneiden lassen»."),
      v("reservieren lassen", "hacer reservar", "📖", "Wir lassen einen Tisch reservieren.", "Hacemos reservar una mesa."),
      v("bringen lassen", "hacer traer", "📦", "Ich lasse mir die Pizza bringen.", "Me hago traer la pizza."),
    ], [
      cz("Ich lasse mein Auto in der Werkstatt ___.", "Mando a reparar mi auto en el taller.", ["reparieren", "repariert", "repariere", "zu reparieren"], "reparieren", "«lassen» + infinitivo."),
      cz("Sie lässt sich die Haare ___.", "Se hace cortar el pelo.", ["schneiden", "geschnitten", "schneidet", "zu schneiden"], "schneiden", "«sich lassen» + infinitivo."),
      cz("Wir ___ uns das Essen nach Hause bringen.", "Nos hacemos traer la comida a casa.", ["lassen", "lassen sich", "ließ", "lasse"], "lassen", "«lassen» conjugado."),
      cz("Er hat sein Handy ___ lassen.", "Mandó a reparar su celular.", ["reparieren", "repariert", "repariere", "reparierte"], "reparieren", "Perfecto con infinitivo doble: «hat reparieren lassen»."),
      { kind: "build", es: "Tengo que mandar a reparar mi bicicleta", answer: "Ich muss mein Fahrrad reparieren lassen", extra: ["repariert", "gelassen", "will"] },
      { kind: "write", es: "Decí que mañana te hacés cortar el pelo.", references: ["Morgen lasse ich mir die Haare schneiden", "Ich lasse mir morgen die Haare schneiden"] },
      { kind: "dictation", de: "Wir lassen einen Tisch reservieren", es: "Hacemos reservar una mesa" },
      { kind: "speak", de: "Ich lasse mir die Pizza bringen", es: "Me hago traer la pizza" },
    ], "Antes del fin de semana", "Dos compañeros organizan el sábado", [
      ["f", "Frau Beck", "Ich lasse morgen mein Auto reparieren und mir die Haare schneiden.", "Mañana mando a reparar mi auto y me hago cortar el pelo."],
      ["m", "Herr Wolf", "Und der Tisch fürs Abendessen? Soll ich ihn reservieren lassen?", "¿Y la mesa para la cena? ¿La hago reservar?"],
      ["f", "Frau Beck", "Ja, bitte. Und lass dir das Essen nicht bringen, wir gehen aus.", "Sí, por favor. Y no te hagas traer la comida, salimos."],
      ["m", "Herr Wolf", "Einverstanden. Ich rufe gleich an.", "De acuerdo. Llamo enseguida."],
    ], [
      ch("¿Qué hará Frau Beck mañana?", ["Mandar a reparar el auto y cortarse el pelo", "Viajar", "Cocinar", "Estudiar"], "«Auto reparieren und mir die Haare schneiden»"),
      ch("¿Qué hará Herr Wolf?", ["Hacer reservar una mesa", "Cocinar", "Comprar pan", "Cancelar todo"], "«Soll ich ihn reservieren lassen?»"),
      tf("Cenan en casa con comida a domicilio.", false, "«wir gehen aus»"),
    ], ["«Lassen» + infinitivo también se usa cuando otro hace algo por vos: una persona (peluquero, mecánico) lo hace, pero la orden es tuya."], []),

    lesson("b2-lassen-sich", "Sich lassen: «se puede»", "Usar sich lassen + infinitivo como alternativa a la pasiva con «können».", "🧩", [
      v("sich lösen lassen", "poder resolverse", "🧩", "Das Problem lässt sich lösen.", "El problema puede resolverse.", "Equivale a «kann gelöst werden»."),
      v("sich vermeiden lassen", "poder evitarse", "🚧", "Dieser Fehler lässt sich vermeiden.", "Este error puede evitarse."),
      v("sich erklären lassen", "poder explicarse / hacerse explicar", "🗣️", "Das lässt sich leicht erklären.", "Eso se puede explicar fácil."),
      v("sich ändern lassen", "poder cambiarse", "🔄", "Der Plan lässt sich nicht mehr ändern.", "El plan ya no se puede cambiar."),
    ], [
      cz("Das Problem ___ sich leicht lösen.", "El problema se puede resolver fácil.", ["lässt", "lässt sich", "lasse", "gelassen"], "lässt", "«sich lassen»: el pronombre ya está en la frase."),
      cz("Dieser Fehler lässt sich ___.", "Este error puede evitarse.", ["vermeiden", "vermieden", "vermeidet", "zu vermeiden"], "vermeiden", "«sich lassen» + infinitivo."),
      cz("Der Plan ___ sich nicht mehr ändern.", "El plan ya no se puede cambiar.", ["lässt", "lasst", "lasse", "ließ"], "lässt", "Tercera persona: «lässt»."),
      cz("Das ___ sich schnell erklären.", "Eso se puede explicar rápido.", ["lässt", "lassen", "lass", "gelassen"], "lässt", "Singular: «lässt»."),
      { kind: "build", es: "El problema puede resolverse", answer: "Das Problem lässt sich lösen", extra: ["lassen", "kann", "gelöst"] },
      { kind: "write", es: "Decí que este error puede evitarse.", references: ["Dieser Fehler lässt sich vermeiden", "Dieser Fehler lässt sich vermeiden."] },
      { kind: "dictation", de: "Das lässt sich leicht erklären", es: "Eso se puede explicar fácil" },
      { kind: "speak", de: "Der Plan lässt sich nicht mehr ändern", es: "El plan ya no se puede cambiar" },
    ], "Un problema técnico", "Dos técnicos hablan de una avería", [
      ["f", "Frau Dietz", "Dieser Fehler lässt sich leicht vermeiden.", "Este error puede evitarse fácil."],
      ["m", "Herr Roth", "Und das Problem? Lässt es sich heute lösen?", "¿Y el problema? ¿Se puede resolver hoy?"],
      ["f", "Frau Dietz", "Ja, aber der Plan lässt sich nicht mehr ändern.", "Sí, pero el plan ya no se puede cambiar."],
      ["m", "Herr Roth", "Das lässt sich später klären. Erst die Reparatur.", "Eso se puede aclarar después. Primero la reparación."],
    ], [
      ch("¿Qué se puede evitar fácil?", ["El error", "El costo", "La reunión", "El viaje"], "«Fehler lässt sich leicht vermeiden»"),
      ch("¿Qué ya no se puede cambiar?", ["El plan", "El precio", "La fecha", "El jefe"], "«Plan lässt sich nicht mehr ändern»"),
      tf("Herr Roth quiere discutir antes de reparar.", false, "«Erst die Reparatur»"),
    ], ["«Sich lassen + infinitivo» es una forma más natural y compacta que «kann… werden»; aparece en prensa y en textos formales."], [
      { title: "Los tres usos de «lassen»", body: ["Con sentido propio (dejar), para mandar a hacer algo y para decir que algo «se puede» hacer. El infinitivo siempre va sin «zu»."], table: { head: ["Uso", "Ejemplo", "Significado"], rows: [["dejar", "Er lässt das Auto stehen.", "Lo deja parado."], ["mandar a hacer", "Ich lasse das Auto reparieren.", "Lo mando a reparar."], ["«se puede»", "Das lässt sich lösen.", "Eso puede resolverse."]] } },
    ]),
  ], "Sos un compañero alemán que repasa «lassen». Tuteás al usuario (du). Le describís una situación (pelo, auto, olvido, problema) y le pedís que diga qué haría con «lassen» en cada uso.", "Hallo! Dein Auto ist kaputt. Was machst du? Benutze 'lassen'.", "¡Hola! Tu auto está roto. ¿Qué hacés? Usá «lassen»."),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  zweiteilig: reading("Dos lados de una decisión", "Leer un texto lleno de conectores dobles.", [], [], "Stadt oder Land?",
    [
      "Lena überlegt, ob sie in der Stadt bleiben oder aufs Land ziehen soll. Einerseits hat sie in der Stadt sowohl ihre Arbeit als auch ihre Freunde. Andererseits ist die Wohnung zwar zentral, aber sehr laut und teuer. Je länger sie darüber nachdenkt, desto unsicherer wird sie.",
      "Auf dem Land ist das Leben nicht nur ruhiger, sondern auch billiger. Dafür gibt es dort weder Kino noch große Geschäfte. Ihr Bruder meint: Entweder du probierst es aus oder du bleibst unglücklich. Am Ende entscheidet sie sich für ein Probejahr: teils in der Stadt, teils im Dorf.",
    ],
    [
      "Lena piensa si se queda en la ciudad o se muda al campo. Por un lado, en la ciudad tiene tanto su trabajo como sus amigos. Por otro, el departamento es céntrico, es verdad, pero muy ruidoso y caro. Cuanto más lo piensa, más insegura se siente.",
      "En el campo la vida no solo es más tranquila, sino también más barata. A cambio no hay ni cine ni grandes comercios. Su hermano dice: o lo probás o seguís infeliz. Al final se decide por un año de prueba: en parte en la ciudad, en parte en el pueblo.",
    ],
    [
      { type: "choice", q: "¿Qué tiene Lena en la ciudad?", options: ["Trabajo y amigos", "Un auto", "Una casa propia", "Su familia"], answer: "Trabajo y amigos", why: "«sowohl ihre Arbeit als auch ihre Freunde»" },
      { type: "choice", q: "¿Cómo es el departamento?", options: ["Céntrico pero ruidoso y caro", "Chico y barato", "Grande y tranquilo", "Lejano"], answer: "Céntrico pero ruidoso y caro", why: "«zentral, aber sehr laut und teuer»" },
      { type: "choice", q: "¿Qué decide Lena al final?", options: ["Un año de prueba", "Quedarse siempre", "Mudarse ya", "Viajar"], answer: "Un año de prueba", why: "«Probejahr»" },
      { type: "tf", q: "En el campo hay cine.", answer: false, why: "«weder Kino noch große Geschäfte»" },
      { type: "tf", q: "Cuanto más piensa, más segura está.", answer: false, why: "«desto unsicherer»" },
      { type: "tf", q: "Su hermano le aconseja probar.", answer: true, why: "«Entweder du probierst es aus…»" },
    ]),
  zustandspassiv: reading("Un edificio en obras", "Leer un texto con pasiva de estado, de proceso y con modales.", [], [], "Das Haus im Umbau",
    [
      "Das alte Rathaus wird seit Monaten umgebaut. Das Dach ist schon repariert worden, und die Fenster sind neu eingebaut. Im Moment wird die Fassade gestrichen. Der Haupteingang ist deshalb gesperrt.",
      "Bis zum Herbst muss noch viel gemacht werden. Die Heizung soll erneuert werden, und der Aufzug kann erst danach gebaut werden. Die Bürger dürfen aber nicht vergessen werden: Ihr Amt ist in einem Container neben dem Haus geöffnet.",
    ],
    [
      "El viejo ayuntamiento está en obras desde hace meses. El techo ya fue reparado y las ventanas están recién instaladas. Ahora se pinta la fachada. Por eso la entrada principal está cerrada al paso.",
      "Hasta el otoño todavía hay que hacer mucho. La calefacción se debe renovar y el ascensor recién se puede construir después. Pero a los vecinos no se los debe olvidar: su oficina está abierta en un contenedor junto al edificio.",
    ],
    [
      { type: "choice", q: "¿Qué se hace ahora?", options: ["Se pinta la fachada", "Se repara el techo", "Se construye el ascensor", "Se cambia la calefacción"], answer: "Se pinta la fachada", why: "«wird die Fassade gestrichen»" },
      { type: "choice", q: "¿Por qué está cerrada la entrada?", options: ["Por la pintura", "Por una huelga", "Por una fiesta", "Por el clima"], answer: "Por la pintura", why: "«deshalb gesperrt»" },
      { type: "choice", q: "¿Dónde atienden a los vecinos?", options: ["En un contenedor", "En la plaza", "En otro edificio", "No atienden"], answer: "En un contenedor", why: "«in einem Container … geöffnet»" },
      { type: "tf", q: "El techo todavía no fue reparado.", answer: false, why: "«ist schon repariert worden»" },
      { type: "tf", q: "El ascensor se construye antes de la calefacción.", answer: false, why: "«erst danach gebaut werden»" },
      { type: "tf", q: "Hasta el otoño queda mucho por hacer.", answer: true, why: "«Bis zum Herbst»" },
    ]),
  "konj2-vergangenheit": reading("Una historia con «si hubiera…»", "Leer un texto con Konjunktiv II del pasado.", [], [], "Wenn ich das gewusst hätte",
    [
      "Peter erzählt von seinem Studium. Wenn er früher Deutsch gelernt hätte, wäre er schon vor drei Jahren nach Berlin gezogen. Er hätte damals die Chance gehabt, aber er hat sie nicht genutzt. Heute denkt er: Das hätte ich nicht gedacht, dass ich so viel Zeit verliere.",
      "Seine Schwester sagt: Du hättest einfach anfangen sollen. Es wäre besser gewesen, jeden Tag zu üben. Peter nickt. Er wäre gern früher gegangen, aber jetzt freut er sich auf seinen neuen Kurs. Und er verspricht sich: Das nächste Mal fange ich sofort an.",
    ],
    [
      "Peter cuenta sobre sus estudios. Si hubiera aprendido alemán antes, se habría mudado a Berlín hace tres años. En ese momento tenía la oportunidad, pero no la aprovechó. Hoy piensa: no habría pensado que perdería tanto tiempo.",
      "Su hermana dice: deberías haber empezado sin más. Habría sido mejor practicar todos los días. Peter asiente. Se habría ido con gusto antes, pero ahora se alegra de su nuevo curso. Y se promete: la próxima vez empiezo enseguida.",
    ],
    [
      { type: "choice", q: "¿Cuándo se habría mudado Peter a Berlín?", options: ["Hace tres años", "Hace un año", "El mes pasado", "Mañana"], answer: "Hace tres años", why: "«schon vor drei Jahren»" },
      { type: "choice", q: "¿Qué le reprocha su hermana?", options: ["No haber empezado", "Haberse mudado", "Haber viajado", "Haber estudiado de más"], answer: "No haber empezado", why: "«hättest einfach anfangen sollen»" },
      { type: "choice", q: "¿Qué hace Peter ahora?", options: ["Va a empezar un curso", "Viaja", "Renuncia", "Se muda"], answer: "Va a empezar un curso", why: "«neuen Kurs»" },
      { type: "tf", q: "Peter aprovechó la oportunidad.", answer: false, why: "«nicht genutzt»" },
      { type: "tf", q: "Su hermana cree que practicar a diario habría sido mejor.", answer: true, why: "«jeden Tag zu üben»" },
      { type: "tf", q: "Peter promete empezar tarde la próxima vez.", answer: false, why: "«sofort an»" },
    ]),
  "lassen-plus": reading("Un día lleno de «lassen»", "Leer un texto con los tres usos de «lassen».", [], [], "Ein Tag mit Aufgaben",
    [
      "Anna hat viel zu tun. Morgens lässt sie das Auto in der Werkstatt reparieren und das Fenster ersetzen. Dann lässt sie sich beim Friseur die Haare schneiden. Mittags hat sie ihren Schirm im Café liegen lassen und muss zurückgehen.",
      "Am Abend kocht sie nicht selbst, sondern lässt sich eine Pizza bringen. Ihr Mann fragt: Lässt sich das Problem mit dem Auto lösen? Sie antwortet: Ja, aber der Termin lässt sich nicht mehr ändern. Dann lässt sie den Tag ausklingen.",
    ],
    [
      "Anna tiene mucho que hacer. A la mañana manda a reparar el auto en el taller y a reemplazar la ventana. Después se hace cortar el pelo en la peluquería. Al mediodía dejó su paraguas en el café y tiene que volver.",
      "A la noche no cocina ella, sino que se hace traer una pizza. Su marido pregunta: ¿se puede resolver el problema del auto? Ella responde: sí, pero la cita ya no se puede cambiar. Después deja que el día termine.",
    ],
    [
      { type: "choice", q: "¿Qué hace Anna con el auto?", options: ["Lo manda a reparar", "Lo vende", "Lo lava", "Lo presta"], answer: "Lo manda a reparar", why: "«lässt sie das Auto in der Werkstatt reparieren»" },
      { type: "choice", q: "¿Dónde dejó el paraguas?", options: ["En un café", "En el auto", "En el tren", "En la peluquería"], answer: "En un café", why: "«im Café liegen lassen»" },
      { type: "choice", q: "¿Qué cena?", options: ["Una pizza que le traen", "Una ensalada", "Algo que cocina", "Nada"], answer: "Una pizza que le traen", why: "«lässt sich eine Pizza bringen»" },
      { type: "tf", q: "Anna se corta el pelo ella misma.", answer: false, why: "«lässt sich … schneiden»" },
      { type: "tf", q: "La cita ya no se puede cambiar.", answer: true, why: "«lässt sich nicht mehr ändern»" },
      { type: "tf", q: "Anna olvidó el paraguas en el auto.", answer: false, why: "«im Café»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  zweiteilig: practice("conectores dobles", "Repasar conectores dobles con frases nuevas.", [
    pcz("Er ist nicht nur freundlich, ___ auch hilfsbereit.", "No solo es amable, sino también servicial.", ["sondern", "aber", "noch", "desto"], "sondern", "«nicht nur… sondern auch»."),
    pcz("Wir haben weder Brot ___ Käse.", "No tenemos ni pan ni queso.", ["noch", "oder", "als", "desto"], "noch", "«weder… noch»."),
    pcz("Je früher du anfängst, ___ schneller bist du fertig.", "Cuanto antes empezás, más rápido terminás.", ["desto", "sondern", "noch", "als"], "desto", "«je… desto»."),
    qz("¿Cuál es correcta?", ["Sie spricht sowohl Deutsch als auch Spanisch.", "Sie spricht sowohl Deutsch noch Spanisch.", "Sie spricht entweder Deutsch als auch Spanisch.", "Sie spricht weder Deutsch als auch Spanisch."], "Sie spricht sowohl Deutsch als auch Spanisch.", "«sowohl… als auch»."),
    { kind: "build", es: "No solo es inteligente, sino también simpático", answer: "Er ist nicht nur klug, sondern auch sympathisch", extra: ["weder", "noch", "oder"] },
    { kind: "write", es: "Decí que la ciudad es linda, es verdad, pero cara.", references: ["Die Stadt ist zwar schön, aber teuer", "Die Stadt ist zwar schön, aber sehr teuer"] },
    { kind: "dictation", de: "Entweder du kommst mit oder du bleibst hier", es: "O venís o te quedás acá" },
    { kind: "speak", de: "Einerseits ist es schön, andererseits teuer", es: "Por un lado es lindo, por otro caro" },
  ], "Una oferta de trabajo", "Dos amigos hablan de una oferta", [
    ["f", "Eva", "Einerseits ist der Job gut bezahlt, andererseits ist er weit weg.", "Por un lado el trabajo está bien pago, por otro queda lejos."],
    ["m", "Jan", "Ich würde entweder zusagen oder noch verhandeln.", "Yo o aceptaría o negociaría todavía."],
    ["f", "Eva", "Je mehr ich nachdenke, desto unsicherer werde ich.", "Cuanto más pienso, más insegura me siento."],
    ["m", "Jan", "Er ist nicht nur gut bezahlt, sondern auch sicher.", "No solo está bien pago, sino que también es seguro."],
    ["f", "Eva", "Stimmt. Ich schlafe eine Nacht darüber.", "Es cierto. Lo consulto con la almohada."],
  ], [
    ch("¿Cómo es el trabajo en cuanto al sueldo?", ["Bien pago", "Mal pago", "Sin sueldo", "Igual al actual"], "«gut bezahlt»"),
    ch("¿Qué hará Eva?", ["Consultarlo con la almohada", "Aceptar ya", "Rechazar", "Pedir aumento"], "«eine Nacht darüber»"),
    tf("Jan piensa que el trabajo no es seguro.", false, "«sondern auch sicher»"),
  ]),
  zustandspassiv: practice("pasiva de estado y modales", "Repasar la pasiva de estado y con modales con frases nuevas.", [
    pcz("Die Tür ___ geschlossen.", "La puerta está cerrada.", ["ist", "wird", "wurde", "hat"], "ist", "Estado: sein."),
    pcz("Das Haus ___ gerade gestrichen.", "La casa se está pintando ahora.", ["wird", "ist", "hat", "war"], "wird", "Proceso: werden."),
    pcz("Die Rechnung muss heute bezahlt ___.", "La factura tiene que ser pagada hoy.", ["werden", "worden", "wird", "ist"], "werden", "Modal + werden."),
    qz("¿Cuál es el perfecto correcto?", ["Das Auto ist repariert worden.", "Das Auto ist repariert geworden.", "Das Auto hat repariert worden.", "Das Auto wird repariert worden."], "Das Auto ist repariert worden.", "Perfecto pasivo: sein + participio + worden."),
    { kind: "build", es: "La factura tiene que ser pagada hoy", answer: "Die Rechnung muss heute bezahlt werden", extra: ["worden", "wird", "ist"] },
    { kind: "write", es: "Decí que el museo está cerrado el lunes.", references: ["Das Museum ist am Montag geschlossen", "Am Montag ist das Museum geschlossen"] },
    { kind: "dictation", de: "Das Problem kann sofort gelöst werden", es: "El problema puede resolverse enseguida" },
    { kind: "speak", de: "Die Tür ist schon geschlossen", es: "La puerta ya está cerrada" },
  ], "En la oficina", "Dos compañeros revisan pendientes", [
    ["f", "Frau Lenz", "Ist die Rechnung schon bezahlt?", "¿La factura ya está pagada?"],
    ["m", "Herr Brandt", "Nein, sie muss heute noch bezahlt werden.", "No, tiene que ser pagada hoy."],
    ["f", "Frau Lenz", "Und der Drucker? Er wird gerade repariert, oder?", "¿Y la impresora? La están reparando, ¿no?"],
    ["m", "Herr Brandt", "Ja, aber das Büro ist bereits geschlossen.", "Sí, pero la oficina ya está cerrada."],
  ], [
    ch("¿Qué tiene que pasar hoy?", ["Pagar la factura", "Comprar papel", "Cambiar la impresora", "Cerrar el banco"], "«muss heute noch bezahlt werden»"),
    ch("¿Qué están haciendo con la impresora?", ["La reparan", "La compran", "La venden", "La limpian"], "«wird gerade repariert»"),
    tf("La oficina todavía está abierta.", false, "«bereits geschlossen»"),
  ]),
  "konj2-vergangenheit": practice("Konjunktiv II del pasado", "Repasar el Konjunktiv II del pasado con frases nuevas.", [
    pcz("Wenn es nicht geregnet ___, wären wir spazieren gegangen.", "Si no hubiera llovido, habríamos salido a pasear.", ["hätte", "wäre", "würde", "ist"], "hätte", "«regnen» usa «haben»."),
    pcz("Wenn er pünktlich gewesen ___, hätte er den Zug erreicht.", "Si hubiera sido puntual, habría alcanzado el tren.", ["wäre", "hätte", "würde", "ist"], "wäre", "«sein» usa «sein»."),
    pcz("Du hättest mir helfen ___.", "Deberías haberme ayudado.", ["sollen", "gesollt", "soll", "sollte"], "sollen", "Infinitivo doble."),
    qz("¿Cuál es correcta?", ["Ich wäre gern geblieben.", "Ich hätte gern geblieben.", "Ich bin gern geblieben worden.", "Ich würde gern geblieben."], "Ich wäre gern geblieben.", "«bleiben» usa «sein»."),
    { kind: "build", es: "Deberías haberme ayudado", answer: "Du hättest mir helfen sollen", extra: ["wärst", "gesollt", "wolltest"] },
    { kind: "write", es: "Decí que si hubieras sabido, habrías venido.", references: ["Wenn ich das gewusst hätte, wäre ich gekommen", "Wenn ich es gewusst hätte, wäre ich gekommen"] },
    { kind: "dictation", de: "Es wäre besser gewesen, früher zu gehen", es: "Habría sido mejor irse antes" },
    { kind: "speak", de: "Das hätte ich nicht gedacht", es: "Eso no lo habría pensado" },
  ], "Un examen perdido", "Dos compañeros hablan del examen", [
    ["f", "Lea", "Wenn ich mehr gelernt hätte, wäre ich nicht durchgefallen.", "Si hubiera estudiado más, no habría reprobado."],
    ["m", "Tom", "Du hättest früher anfangen sollen.", "Deberías haber empezado antes."],
    ["f", "Lea", "Ich weiß. Es wäre klüger gewesen, jeden Tag zu üben.", "Ya sé. Habría sido más inteligente practicar todos los días."],
    ["m", "Tom", "Nächstes Mal klappt es sicher besser.", "La próxima vez seguro sale mejor."],
  ], [
    ch("¿Qué le pasó a Lea?", ["Reprobó", "Aprobó", "Faltó", "Cambió de curso"], "«durchgefallen»"),
    ch("¿Qué le aconseja Tom?", ["Haber empezado antes", "Rendirse", "Cambiar de materia", "Faltar"], "«früher anfangen sollen»"),
    tf("Lea cree que estudió suficiente.", false, "«mehr gelernt hätte»"),
  ]),
  "lassen-plus": practice("lassen", "Repasar «lassen» con frases nuevas.", [
    pcz("Sie ___ ihr Fahrrad reparieren.", "Manda a reparar su bicicleta.", ["lässt", "lässt sich", "lasse", "gelassen"], "lässt", "«lassen» conjugado."),
    pcz("Er hat den Schlüssel im Auto liegen ___.", "Dejó la llave en el auto.", ["lassen", "gelassen", "ließ", "lässt"], "lassen", "Infinitivo doble."),
    pcz("Das Problem ___ sich leicht lösen.", "El problema se puede resolver fácil.", ["lässt", "lassen", "lasse", "ließ"], "lässt", "«sich lassen» + infinitivo."),
    qz("¿Cuál es correcta?", ["Ich lasse mir die Haare schneiden.", "Ich lasse mich die Haare schneiden.", "Ich schneide lassen die Haare.", "Ich lassen mir schneiden die Haare."], "Ich lasse mir die Haare schneiden.", "«sich + dativo» con «lassen»."),
    { kind: "build", es: "El plan ya no se puede cambiar", answer: "Der Plan lässt sich nicht mehr ändern", extra: ["lassen", "kann", "geändert"] },
    { kind: "write", es: "Decí que mandás a reparar tu celular.", references: ["Ich lasse mein Handy reparieren", "Ich lasse mein Handy reparieren."] },
    { kind: "dictation", de: "Er hat die Tasse fallen lassen", es: "Dejó caer la taza" },
    { kind: "speak", de: "Das lässt sich leicht erklären", es: "Eso se puede explicar fácil" },
  ], "Un taller", "Un cliente habla con el mecánico", [
    ["f", "Frau Aydin", "Ich möchte mein Auto reparieren lassen.", "Quisiera mandar a reparar mi auto."],
    ["m", "Herr Frei", "Was ist kaputt? Lässt sich der Fehler leicht finden?", "¿Qué está roto? ¿La falla se encuentra fácil?"],
    ["f", "Frau Aydin", "Ich glaube schon. Ich habe das Licht an gelassen.", "Creo que sí. Dejé la luz prendida."],
    ["m", "Herr Frei", "Dann lässt sich das schnell lösen. Kommen Sie morgen.", "Entonces se puede resolver rápido. Venga mañana."],
  ], [
    ch("¿Qué quiere hacer la clienta?", ["Mandar a reparar el auto", "Venderlo", "Lavarlo", "Comprar uno nuevo"], "«reparieren lassen»"),
    ch("¿Qué dejó prendido?", ["La luz", "La radio", "El motor", "El aire"], "«das Licht an gelassen»"),
    tf("El mecánico dice que no tiene arreglo.", false, "«lässt sich das schnell lösen»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  zweiteilig: listening("una charla con pares", "Seguir una conversación larga con conectores dobles.", "Mudarse o quedarse", "Dos amigos hablan de una mudanza", [
    ["f", "Lea", "Ich weiß nicht, ob ich nach Hamburg ziehen soll.", "No sé si debería mudarme a Hamburgo."],
    ["m", "Tom", "Einerseits ist das eine tolle Chance, andererseits kennst du dort niemanden.", "Por un lado es una gran oportunidad, por otro no conocés a nadie ahí."],
    ["f", "Lea", "Genau. Je länger ich überlege, desto weniger weiß ich.", "Exacto. Cuanto más pienso, menos sé."],
    ["m", "Tom", "Die Stadt hat sowohl Strand als auch Kultur.", "La ciudad tiene tanto playa como cultura."],
    ["f", "Lea", "Das stimmt. Aber die Wohnungen sind zwar schön, aber sehr teuer.", "Es cierto. Pero los departamentos son lindos, es verdad, pero muy caros."],
    ["m", "Tom", "Du hast weder viel Geld noch viel Zeit zum Suchen.", "No tenés ni mucha plata ni mucho tiempo para buscar."],
    ["f", "Lea", "Ja. Entweder ich finde schnell etwas oder ich bleibe hier.", "Sí. O encuentro algo rápido o me quedo acá."],
    ["m", "Tom", "Deine Firma bietet nicht nur ein gutes Gehalt, sondern auch Hilfe bei der Wohnung.", "Tu empresa ofrece no solo un buen sueldo, sino también ayuda con el departamento."],
    ["f", "Lea", "Das habe ich vergessen! Dann wird es leichter.", "¡Eso lo olvidé! Entonces se vuelve más fácil."],
    ["m", "Tom", "Siehst du? Je mehr du fragst, desto mehr Möglichkeiten gibt es.", "¿Ves? Cuanto más preguntás, más posibilidades hay."],
    ["f", "Lea", "Das Wetter ist dort teils schön, teils schlecht, hört man.", "El clima ahí es en parte lindo, en parte malo, dicen."],
    ["m", "Tom", "Wie überall. Entscheide dich bald und ruf mich an.", "Como en todos lados. Decidite pronto y llamame."],
  ], [
    ch("¿Adónde podría mudarse Lea?", ["A Hamburgo", "A Berlín", "A Viena", "A Zúrich"], "«nach Hamburg ziehen»"),
    ch("¿Qué ofrece su empresa además del sueldo?", ["Ayuda con el departamento", "Un auto", "Más vacaciones", "Un curso"], "«Hilfe bei der Wohnung»"),
    ch("¿Cómo son los departamentos?", ["Lindos pero caros", "Baratos y feos", "Chicos y baratos", "Grandes y baratos"], "«schön, aber sehr teuer»"),
    ch("¿Qué le falta a Lea?", ["Plata y tiempo", "Ganas", "Amigos", "Trabajo"], "«weder viel Geld noch viel Zeit»"),
    tf("Tom le pide que decida pronto.", true, "«Entscheide dich bald»"),
    tf("La ciudad no tiene playa.", false, "«sowohl Strand als auch Kultur»"),
  ]),
  zustandspassiv: listening("una obra en el barrio", "Seguir una conversación larga con pasiva de estado, proceso y modales.", "Obras en la calle", "Dos vecinos hablan de las obras", [
    ["f", "Frau Keller", "Die Straße ist seit Montag gesperrt. Wissen Sie, warum?", "La calle está cortada desde el lunes. ¿Sabe por qué?"],
    ["m", "Herr Wolf", "Sie wird gerade neu asphaltiert. Das muss vor dem Winter gemacht werden.", "Se está asfaltando de nuevo. Eso tiene que hacerse antes del invierno."],
    ["f", "Frau Keller", "Und wann ist alles fertig?", "¿Y cuándo estará todo listo?"],
    ["m", "Herr Wolf", "Im Oktober soll die Arbeit erledigt sein.", "En octubre el trabajo debería estar terminado."],
    ["f", "Frau Keller", "Die Bushaltestelle wurde auch verlegt, oder?", "La parada de colectivo también se cambió de lugar, ¿no?"],
    ["m", "Herr Wolf", "Ja, sie ist jetzt neben der Schule. Der neue Fahrplan ist schon gedruckt worden.", "Sí, ahora está junto a la escuela. El nuevo horario ya fue impreso."],
    ["f", "Frau Keller", "Und mein Parkplatz? Er ist doch reserviert.", "¿Y mi lugar para estacionar? Está reservado."],
    ["m", "Herr Wolf", "Leider ist er gesperrt. Das Auto muss weggebracht werden.", "Lamentablemente está bloqueado. El auto tiene que ser retirado."],
    ["f", "Frau Keller", "Das darf nicht vergessen werden! Wohin?", "¡Eso no debe olvidarse! ¿Adónde?"],
    ["m", "Herr Wolf", "Zur Garage am Platz. Sie ist bis spät geöffnet.", "A la cochera de la plaza. Está abierta hasta tarde."],
    ["f", "Frau Keller", "Gut. Dann wird das Problem noch heute gelöst.", "Bien. Entonces el problema se resuelve hoy mismo."],
    ["m", "Herr Wolf", "Ich helfe Ihnen. Nach der Arbeit ist alles erledigt.", "Yo la ayudo. Después del trabajo todo queda resuelto."],
  ], [
    ch("¿Qué pasa con la calle?", ["Está cortada por obras", "Está abierta", "Está sucia", "Está inundada"], "«gesperrt»"),
    ch("¿Cuándo debe estar terminado el trabajo?", ["En octubre", "En enero", "En marzo", "Mañana"], "«Im Oktober»"),
    ch("¿Dónde está la nueva parada?", ["Junto a la escuela", "Junto al banco", "En la plaza", "Frente al museo"], "«neben der Schule»"),
    ch("¿Adónde lleva Frau Keller el auto?", ["A la cochera de la plaza", "Al taller", "A su casa", "A la policía"], "«Garage am Platz»"),
    tf("El lugar de estacionar sigue disponible.", false, "«Leider ist er gesperrt»"),
    tf("Herr Wolf ofrece ayuda.", true, "«Ich helfe Ihnen»"),
  ]),
  "konj2-vergangenheit": listening("una charla de arrepentimientos", "Seguir una conversación larga con Konjunktiv II del pasado.", "Un viaje que no fue", "Dos amigos hablan de un viaje cancelado", [
    ["f", "Mia", "Wenn ich früher gebucht hätte, wären wir nach Spanien geflogen.", "Si hubiera reservado antes, habríamos volado a España."],
    ["m", "Ben", "Wir hätten es früher planen sollen. Jetzt sind alle Flüge ausgebucht.", "Deberíamos haberlo planeado antes. Ahora todos los vuelos están llenos."],
    ["f", "Mia", "Ich wäre so gern ans Meer gefahren.", "Me habría encantado ir al mar."],
    ["m", "Ben", "Wir hätten auch einfach mit dem Zug fahren können.", "También podríamos haber ido en tren."],
    ["f", "Mia", "Das hätte ich nicht gemacht. Die Fahrt dauert zu lange!", "Eso no lo habría hecho. ¡El viaje dura demasiado!"],
    ["m", "Ben", "Es wäre besser gewesen, schon im Januar zu suchen.", "Habría sido mejor buscar ya en enero."],
    ["f", "Mia", "Hätte ich nur nicht so lange gewartet!", "¡Ojalá no hubiera esperado tanto!"],
    ["m", "Ben", "Hätten wir doch gleich ein Hotel genommen.", "Si al menos hubiéramos tomado un hotel enseguida."],
    ["f", "Mia", "Dann wären wir jetzt schon unterwegs.", "Entonces ya estaríamos en camino."],
    ["m", "Ben", "Ich hätte dir das Geld geliehen, wenn du gefragt hättest.", "Te habría prestado la plata si hubieras preguntado."],
    ["f", "Mia", "Das hätte ich nie angenommen. Aber danke.", "Eso nunca lo habría aceptado. Pero gracias."],
    ["m", "Ben", "Dann fahren wir im Herbst. Dieses Mal buchen wir sofort.", "Entonces viajamos en otoño. Esta vez reservamos enseguida."],
  ], [
    ch("¿Por qué no viajaron?", ["Los vuelos están llenos", "Estaban enfermos", "Les faltó plata", "Hizo mal tiempo"], "«alle Flüge ausgebucht»"),
    ch("¿Adónde habrían ido?", ["A España", "A Italia", "A Francia", "A Grecia"], "«nach Spanien geflogen»"),
    ch("¿Qué alternativa propone Ben?", ["Ir en tren", "Ir en auto", "Quedarse", "Ir en colectivo"], "«mit dem Zug fahren können»"),
    ch("¿Cuándo planean viajar?", ["En otoño", "En invierno", "Mañana", "Nunca"], "«im Herbst»"),
    tf("Mia habría aceptado dinero prestado.", false, "«Das hätte ich nie angenommen»"),
    tf("Ben dice que habría sido mejor buscar en enero.", true, "«besser gewesen, schon im Januar zu suchen»"),
  ]),
  "lassen-plus": listening("un día de tareas", "Seguir una conversación larga con «lassen».", "Cosas para delegar", "Dos amigos organizan el fin de semana", [
    ["f", "Lea", "Ich lasse mein Fahrrad reparieren, weil das Licht nicht geht.", "Mando a reparar mi bicicleta porque la luz no anda."],
    ["m", "Tom", "Ich kann das Problem selbst lösen. Es lässt sich leicht beheben.", "Yo puedo resolver el problema. Se arregla fácil."],
    ["f", "Lea", "Nein danke, ich lasse das lieber machen.", "No, gracias, prefiero mandarlo a hacer."],
    ["m", "Tom", "Wie du willst. Ich lasse mir heute die Haare schneiden.", "Como quieras. Yo hoy me hago cortar el pelo."],
    ["f", "Lea", "Und dein Schlüssel? Hast du ihn schon wieder liegen lassen?", "¿Y tu llave? ¿La dejaste otra vez?"],
    ["m", "Tom", "Ja, im Café. Ich lasse ihn mir bringen.", "Sí, en el café. Me la hago traer."],
    ["f", "Lea", "Das lässt sich einrichten. Ich bringe ihn dir mit.", "Eso se puede arreglar. Te la llevo."],
    ["m", "Tom", "Danke. Dann kann ich heute noch den Tisch reservieren lassen.", "Gracias. Entonces hoy todavía puedo hacer reservar la mesa."],
    ["f", "Lea", "Für wie viele Leute lassen wir reservieren?", "¿Para cuánta gente hacemos reservar?"],
    ["m", "Tom", "Für sechs. Lass uns pünktlich sein.", "Para seis. Seamos puntuales."],
    ["f", "Lea", "Und lass die Kamera nicht fallen!", "¡Y no dejes caer la cámara!"],
    ["m", "Tom", "Keine Sorge. Ich lasse nichts mehr liegen.", "Tranquila. No dejo nada más olvidado."],
  ], [
    ch("¿Qué manda a reparar Lea?", ["Su bicicleta", "Su auto", "Su celular", "Su reloj"], "«Fahrrad reparieren»"),
    ch("¿Qué hace Tom hoy?", ["Se corta el pelo", "Viaja", "Cocina", "Estudia"], "«Haare schneiden»"),
    ch("¿Dónde dejó su llave Tom?", ["En el café", "En el auto", "En casa", "En el tren"], "«im Café»"),
    ch("¿Para cuántas personas reservan?", ["Seis", "Dos", "Diez", "Tres"], "«Für sechs»"),
    tf("Tom quiere que Lea no deje caer la cámara.", false, "Lea se lo pide a Tom"),
    tf("Lea acepta que Tom repare su bicicleta.", false, "«ich lasse das lieber machen»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  zweiteilig: thema("pares para argumentar", "🔖", "Sumar pares formales de argumentación.", ["Para un texto de opinión no alcanza con «aber»: hay pares que muestran que ves la situación con más matices."], ["Pares para argumentar."], [
    w("mal … mal", "a veces… a veces…", "🔁", "Das Wetter ist mal sonnig, mal regnerisch.", "El clima es a veces soleado, a veces lluvioso."),
    w("zum einen … zum anderen", "por un lado… por otro…", "⚖️", "Zum einen ist es billig, zum anderen praktisch.", "Por un lado es barato, por otro práctico."),
    w("je … umso", "cuanto más… tanto más…", "📈", "Je größer die Stadt, umso höher die Mieten.", "Cuanto más grande la ciudad, tanto más altos los alquileres."),
  ], [
    cz("Das Wetter ist ___ warm, mal kalt.", "El clima es a veces cálido, a veces frío.", ["mal", "weder", "je", "nur"], "mal", "«mal… mal»."),
    cz("Zum einen ist es billig, ___ anderen praktisch.", "Por un lado es barato, por otro práctico.", ["zum", "zur", "beim", "im"], "zum", "«zum einen… zum anderen»."),
    cz("Je mehr Zeit, ___ besser.", "Cuanto más tiempo, tanto mejor.", ["umso", "entweder", "weder", "sondern"], "umso", "«je… umso»."),
    { kind: "build", es: "Cuanto más grande la ciudad, tanto más altos los alquileres", answer: "Je größer die Stadt, umso höher die Mieten", extra: ["weder", "noch", "desto"] },
    { kind: "write", es: "Decí que el clima es a veces soleado, a veces lluvioso.", references: ["Das Wetter ist mal sonnig, mal regnerisch", "Das Wetter ist mal sonnig, mal verregnet"] },
  ], "Dos opiniones", "Dos compañeros discuten sobre una ciudad", [
    ["f", "Frau Roth", "Zum einen ist die Stadt schön, zum anderen sehr teuer.", "Por un lado la ciudad es linda, por otro muy cara."],
    ["m", "Herr Neumann", "Je größer sie wird, umso höher die Preise.", "Cuanto más grande se vuelve, tanto más altos los precios."],
    ["f", "Frau Roth", "Das Wetter ist dort mal gut, mal schlecht.", "El clima ahí es a veces bueno, a veces malo."],
  ], [
    ch("¿Cómo es la ciudad?", ["Linda pero cara", "Fea y barata", "Chica y barata", "Grande y vacía"], "«schön, … sehr teuer»"),
    tf("Los precios bajan cuanto más grande es la ciudad.", false, "«umso höher»"),
    ch("¿Cómo es el clima?", ["A veces bueno, a veces malo", "Siempre malo", "Siempre bueno", "Frío"], "«mal gut, mal schlecht»"),
  ]),
  zustandspassiv: thema("carteles y estados", "🪧", "Reconocer estados que aparecen en carteles y avisos.", ["En carteles, avisos y anuncios se usa mucho la pasiva de estado: es corta y señala el resultado."], ["Estados en avisos."], [
    w("ist gesperrt", "está cortado / bloqueado", "⛔", "Die Straße ist wegen Bauarbeiten gesperrt.", "La calle está cortada por obras."),
    w("ist reserviert", "está reservado", "🪑", "Dieser Tisch ist reserviert.", "Esta mesa está reservada."),
    w("ist besetzt", "está ocupado", "🚻", "Das Bad ist gerade besetzt.", "El baño está ocupado ahora."),
    w("ist ausverkauft", "está agotado (entradas)", "🎟️", "Das Konzert ist leider ausverkauft.", "Las entradas del concierto lamentablemente están agotadas."),
    w("ist verspätet", "viene con demora", "🚆", "Der Zug ist zehn Minuten verspätet.", "El tren viene con diez minutos de demora."),
    w("ist gebucht", "está reservado (viaje)", "✈️", "Der Flug ist schon gebucht.", "El vuelo ya está reservado."),
    w("ist abgesagt", "está cancelado", "❌", "Das Treffen ist abgesagt.", "La reunión está cancelada."),
    w("ist verschoben", "está postergado", "📅", "Der Termin ist auf Montag verschoben.", "El turno está postergado para el lunes."),
  ], [
    cz("Der Zug ist zehn Minuten ___.", "El tren tiene diez minutos de demora.", ["verspätet", "gesperrt", "besetzt", "gebucht"], "verspätet", "«ist verspätet»."),
    cz("Das Bad ist gerade ___.", "El baño está ocupado ahora.", ["besetzt", "verspätet", "ausverkauft", "abgesagt"], "besetzt", "«ist besetzt»."),
    cz("Das Konzert ist ___, es gibt keine Karten mehr.", "El concierto está agotado, ya no hay entradas.", ["ausverkauft", "gesperrt", "verschoben", "gebucht"], "ausverkauft", "«ist ausverkauft»."),
    { kind: "build", es: "La reunión está cancelada", answer: "Das Treffen ist abgesagt", extra: ["wird", "verschoben", "gesperrt"].filter((x) => x !== "verschoben").concat(["war"]) },
    { kind: "write", es: "Decí que esta mesa está reservada.", references: ["Dieser Tisch ist reserviert", "Der Tisch ist reserviert"] },
  ], "En el teatro", "Dos amigos hablan de entradas", [
    ["f", "Lea", "Das Konzert ist leider ausverkauft.", "Las entradas del concierto lamentablemente están agotadas."],
    ["m", "Tom", "Dann ist das Treffen am Samstag vielleicht abgesagt?", "¿Entonces la reunión del sábado quizás está cancelada?"],
    ["f", "Lea", "Nein, es ist nur verschoben. Der Raum ist schon gebucht.", "No, solo está postergada. La sala ya está reservada."],
  ], [
    ch("¿Cómo está el concierto?", ["Agotado", "Cancelado", "Cerrado", "Gratis"], "«ausverkauft»"),
    tf("La reunión está cancelada.", false, "«nur verschoben»"),
    ch("¿Qué ya está reservado?", ["La sala", "El vuelo", "La mesa", "El hotel"], "«Der Raum ist schon gebucht»"),
  ]),
  "konj2-vergangenheit": thema("casi pasó", "😅", "Hablar de lo que estuvo a punto de pasar o de lo que uno no esperaba.", ["Para contar anécdotas hay frases hechas con Konjunktiv II del pasado: «casi», «ojalá hubiera», «no lo habría pensado»."], ["Anécdotas en pasado irreal."], [
    w("hätte gern gewusst", "me habría gustado saber", "🔍", "Das hätte ich gern gewusst.", "Eso me habría gustado saber."),
    w("hätte fast verpasst", "casi perdí", "🚆", "Ich hätte den Zug fast verpasst.", "Casi pierdo el tren."),
    w("wäre fast gestürzt", "casi se cayó", "🚲", "Er wäre fast vom Fahrrad gestürzt.", "Casi se cae de la bicicleta."),
    w("hätte nie gedacht", "nunca habría pensado", "🤯", "Das hätte ich nie gedacht.", "Eso nunca lo habría pensado."),
  ], [
    cz("Ich ___ den Bus fast verpasst.", "Casi pierdo el colectivo.", ["hätte", "wäre", "würde", "habe"], "hätte", "«verpassen» usa «haben»."),
    cz("Er ___ fast gestürzt.", "Casi se cae.", ["wäre", "hätte", "würde", "ist"], "wäre", "«stürzen» usa «sein»."),
    cz("Das ___ ich nie gedacht.", "Eso nunca lo habría pensado.", ["hätte", "wäre", "würde", "habe"], "hätte", "«denken» usa «haben»."),
    { kind: "build", es: "Casi pierdo el tren", answer: "Ich hätte den Zug fast verpasst", extra: ["wäre", "verpassen", "habe"] },
    { kind: "write", es: "Decí que eso me habría gustado saber.", references: ["Das hätte ich gern gewusst", "Das hätte ich gern gewusst."] },
  ], "Una anécdota", "Dos amigos cuentan una anécdota", [
    ["f", "Eva", "Ich hätte den Zug fast verpasst!", "¡Casi pierdo el tren!"],
    ["m", "Jan", "Er wäre doch pünktlich gewesen, oder?", "Habría llegado a horario, ¿no?"],
    ["f", "Eva", "Das hätte ich nie gedacht, aber er hatte Verspätung.", "Eso nunca lo habría pensado, pero tenía demora."],
  ], [
    ch("¿Qué casi pasó?", ["Casi pierde el tren", "Casi se cae", "Casi llega tarde al trabajo", "Casi pierde un vuelo"], "«den Zug fast verpasst»"),
    ch("¿Qué tenía el tren?", ["Demora", "Retraso de un día", "Nada", "Cancelación"], "«Verspätung»"),
    tf("Eva esperaba la demora.", false, "«nie gedacht»"),
  ]),
  "lassen-plus": thema("lassen: más usos", "🔗", "Sumar usos más elevados de «lassen».", ["Algunos verbos con «lassen» son muy comunes en la vida diaria y en textos: dejar a cargo, abandonar, comprometerse."], ["Otros usos de «lassen»."], [
    w("überlassen", "dejar a cargo / ceder", "🤲", "Ich überlasse dir die Entscheidung.", "Te dejo la decisión."),
    w("zurücklassen", "dejar atrás", "🚪", "Er musste sein Gepäck zurücklassen.", "Tuvo que dejar su equipaje atrás."),
    w("sich einlassen auf", "meterse en / involucrarse", "🌊", "Sie lässt sich auf ein Abenteuer ein.", "Se mete en una aventura.", "Se construye con «auf» + acusativo."),
    w("machen lassen", "mandar a hacer", "🧑‍🔧", "Das lasse ich machen.", "Eso lo mando a hacer."),
    w("sich beweisen lassen", "poder demostrarse", "📐", "Das lässt sich leicht beweisen.", "Eso puede demostrarse fácil."),
  ], [
    cz("Ich ___ dir die Wahl.", "Te dejo la elección.", ["überlasse", "überlässt", "überlassen", "überließ"], "überlasse", "«überlassen» con «ich»."),
    cz("Er musste sein Auto ___.", "Tuvo que dejar su auto atrás.", ["zurücklassen", "zurückgelassen", "zurücklässt", "zurücklasse"], "zurücklassen", "Con «müssen»: infinitivo."),
    cz("Das ___ sich leicht beweisen.", "Eso puede demostrarse fácil.", ["lässt", "lassen", "lasse", "ließ"], "lässt", "«sich beweisen lassen»."),
    { kind: "build", es: "Te dejo la decisión", answer: "Ich überlasse dir die Entscheidung", extra: ["überlässt", "lassen", "ließ"] },
    { kind: "write", es: "Decí que eso lo mandás a hacer.", references: ["Das lasse ich machen", "Das lasse ich machen."] },
  ], "Una decisión", "Dos socios hablan de una decisión", [
    ["f", "Frau Ibsen", "Ich überlasse dir die Entscheidung.", "Te dejo la decisión."],
    ["m", "Herr Dahl", "Das lässt sich nicht so schnell beweisen. Ich lasse mich ungern darauf ein.", "Eso no se puede demostrar tan rápido. No me gusta meterme en eso."],
    ["f", "Frau Ibsen", "Dann lassen wir es prüfen. Das lasse ich machen.", "Entonces lo hacemos revisar. Eso lo mando a hacer."],
  ], [
    ch("¿Qué le deja Frau Ibsen a Herr Dahl?", ["La decisión", "El auto", "El dinero", "El cargo"], "«die Entscheidung»"),
    tf("Herr Dahl se mete con gusto en el asunto.", false, "«ungern»"),
    ch("¿Qué harán con el asunto?", ["Hacerlo revisar", "Ignorarlo", "Cancelarlo", "Venderlo"], "«lassen wir es prüfen»"),
  ]),
};

const F = {
  zweiteilig: { prompt: "Escribí sobre una decisión difícil (mudarte, cambiar de trabajo, un viaje) mostrando los dos lados con conectores dobles.", focus: ["einerseits… andererseits o zum einen… zum anderen", "je… desto o weder… noch", "nicht nur… sondern auch o entweder… oder"], minSentences: 5 },
  zustandspassiv: { prompt: "Describí una casa o un local en obras: qué ya está hecho, qué se está haciendo y qué hay que hacer.", focus: ["sein + Partizip II (ist gesperrt, ist geöffnet…)", "werden + Partizip II (wird repariert…)", "Modalverb + Partizip II + werden (muss gemacht werden…)"], minSentences: 5 },
  "konj2-vergangenheit": { prompt: "Contá algo que no salió como querías y qué habrías hecho distinto.", focus: ["hätte/wäre + Partizip II", "hätte + Infinitiv + sollen/können/müssen", "Das hätte ich nicht gedacht / Es wäre besser gewesen…"], minSentences: 5 },
  "lassen-plus": { prompt: "Contá un día de tareas: qué dejaste, qué mandaste a hacer y qué problemas se pueden resolver.", focus: ["liegen lassen o fallen lassen", "reparieren lassen o schneiden lassen", "sich lösen lassen o sich ändern lassen"], minSentences: 5 },
};

export const PACK_LEBEN_5: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
