// «Leben in Deutschland» (2): banco y correo, transporte, escuela y vida de barrio. Alemán práctico para B1.
import type { Lesson } from "../curriculum.ts";
import { reading } from "./readings.ts";
import { practice, cz as pcz, qz } from "./practice-a2.ts";
import { listening } from "./long-listening.ts";
import { thema, w } from "./thematic.ts";
import { v, cz, ch, tf, lesson, unit } from "./leben-kit.ts";
import type { Pack } from "./leben.ts";

const U = [
  // ───────────────────────── Banco y correo
  unit("bank-post", "Banco, seguros y correo", "🏦", "B1", "Abrir una cuenta, pagos automáticos, seguros útiles y paquetes: lo que te piden en el banco y en la oficina de correo.", [
    lesson("b1-konto", "Cuenta y pagos", "Entender y usar las palabras de la cuenta corriente alemana: débito, transferencia periódica y cajero.", "🏦", [
      v("das Girokonto", "la cuenta corriente", "🏦", "Für den Lohn brauche ich ein Girokonto.", "Para el sueldo necesito una cuenta corriente."),
      v("die Girocard", "la tarjeta de débito", "💳", "Mit der Girocard kann ich im Laden bezahlen.", "Con la tarjeta de débito puedo pagar en el comercio."),
      v("der Geldautomat", "el cajero automático", "🏧", "Der Geldautomat ist gleich um die Ecke.", "El cajero automático está a la vuelta."),
      v("die IBAN", "el número de cuenta internacional", "🔢", "Bitte geben Sie Ihre IBAN an.", "Indique su número de cuenta internacional, por favor."),
      v("der Dauerauftrag", "la transferencia periódica", "🔁", "Die Miete läuft per Dauerauftrag.", "El alquiler se paga con una transferencia periódica."),
      v("die Lastschrift", "el débito automático", "⚡", "Die Stromrechnung wird per Lastschrift eingezogen.", "La factura de luz se cobra por débito automático."),
      v("der Kontoauszug", "el extracto de cuenta", "📄", "Auf dem Kontoauszug sehe ich jede Zahlung.", "En el extracto veo cada pago."),
      v("die Kontoführungsgebühr", "el costo de mantenimiento de la cuenta", "💶", "Manche Banken verlangen eine Kontoführungsgebühr.", "Algunos bancos piden un costo de mantenimiento."),
      v("das Sparkonto", "la cuenta de ahorro", "🐷", "Auf dem Sparkonto bekomme ich Zinsen.", "En la cuenta de ahorro recibo intereses."),
    ], [
      cz("Die Miete zahle ich per ___.", "El alquiler lo pago con una transferencia periódica.", ["Dauerauftrag", "Lastschrift", "Girocard", "Kontoauszug"], "Dauerauftrag", "Una orden fija que vos programás."),
      cz("Bei einer ___ zieht der Anbieter das Geld selbst ein.", "En un débito automático el proveedor cobra el dinero solo.", ["Lastschrift", "Dauerauftrag", "IBAN", "Geldautomat"], "Lastschrift", "El que cobra es el proveedor."),
      cz("Am ___ hebe ich Bargeld ab.", "En el cajero automático retiro efectivo.", ["Geldautomat", "Kontoauszug", "Sparkonto", "Dauerauftrag"], "Geldautomat", "«abheben» = retirar."),
      cz("Mit der ___ kann ich überall bezahlen.", "Con la tarjeta de débito puedo pagar en todos lados.", ["Girocard", "Kontoführungsgebühr", "Lastschrift", "IBAN"], "Girocard", "La tarjeta de débito alemana."),
      { kind: "build", es: "Acá está mi número de cuenta internacional", answer: "Hier ist meine IBAN", extra: ["mein", "Konto", "sind"] },
      { kind: "write", es: "Preguntá si la cuenta tiene costo de mantenimiento.", references: ["Hat das Konto eine Kontoführungsgebühr", "Gibt es eine Kontoführungsgebühr", "Kostet das Konto eine Kontoführungsgebühr"] },
      { kind: "dictation", de: "Ich möchte ein Girokonto eröffnen", es: "Quisiera abrir una cuenta corriente" },
      { kind: "speak", de: "Wo ist der nächste Geldautomat", es: "¿Dónde está el cajero automático más cercano?" },
    ], "En el banco", "Una empleada ayuda a un cliente nuevo", [
      ["f", "Frau Becker", "Guten Tag. Sie möchten ein Girokonto eröffnen?", "Buenos días. ¿Quiere abrir una cuenta corriente?"],
      ["m", "Herr Alves", "Ja. Gibt es eine Kontoführungsgebühr?", "Sí. ¿Hay costo de mantenimiento?"],
      ["f", "Frau Becker", "Bei uns nicht. Sie bekommen eine Girocard und können am Geldautomaten Geld abheben.", "En nuestro banco no. Recibe una tarjeta de débito y puede retirar dinero en el cajero."],
      ["m", "Herr Alves", "Und die Miete? Kann ich einen Dauerauftrag einrichten?", "¿Y el alquiler? ¿Puedo programar una transferencia periódica?"],
      ["f", "Frau Becker", "Natürlich. Dafür brauche ich die IBAN Ihres Vermieters.", "Por supuesto. Para eso necesito el número de cuenta de su propietario."],
    ], [
      ch("¿Qué quiere abrir el señor Alves?", ["Una cuenta corriente", "Una cuenta de ahorro", "Un seguro", "Un negocio"], "«Girokonto eröffnen»"),
      ch("¿Qué necesita la empleada para la transferencia periódica?", ["El número de cuenta del propietario", "Su pasaporte", "Una foto", "Una carta"], "«IBAN Ihres Vermieters»"),
      tf("En ese banco hay costo de mantenimiento.", false, "«Bei uns nicht»"),
    ], ["En Alemania casi todo se paga por la cuenta: alquiler, luz, teléfono. Conocer estas palabras te permite abrirla y entender cada línea del extracto."]),

    lesson("b1-versicherung", "Seguros y paquetes", "Hablar de seguros de uso común y de cómo retirar o enviar paquetes.", "📦", [
      v("die Haftpflichtversicherung", "el seguro de responsabilidad civil", "🛡️", "Eine Haftpflichtversicherung ist in Deutschland sehr verbreitet.", "El seguro de responsabilidad civil es muy común en Alemania."),
      v("die Hausratversicherung", "el seguro de contenido del hogar", "🏠", "Die Hausratversicherung zahlt bei Einbruch.", "El seguro de contenido paga en caso de robo."),
      v("die Schadensmeldung", "la denuncia de siniestro", "📝", "Die Schadensmeldung schicke ich per E-Mail.", "La denuncia del siniestro la mando por mail."),
      v("der Selbstbehalt", "la franquicia", "💶", "Bei kleinen Schäden zahle ich den Selbstbehalt.", "En daños chicos pago la franquicia."),
      v("die Postfiliale", "la sucursal de correo", "📮", "Die Postfiliale macht um achtzehn Uhr zu.", "La sucursal de correo cierra a las seis de la tarde."),
      v("das Päckchen", "el paquete pequeño", "📦", "Das Päckchen wiegt nur zwei Kilo.", "El paquete pequeño pesa solo dos kilos."),
      v("die Paketstation", "la terminal de paquetes", "🧰", "Ihr Paket liegt in der Paketstation.", "Su paquete está en la terminal de paquetes."),
      v("der Abholschein", "el aviso de retiro", "🧾", "Zeigen Sie bitte den Abholschein.", "Muestre el aviso de retiro, por favor."),
      v("die Sendungsverfolgung", "el seguimiento del envío", "🔎", "Mit der Sendungsverfolgung sehe ich, wo mein Paket ist.", "Con el seguimiento veo dónde está mi paquete."),
    ], [
      cz("Wenn ich bei Freunden etwas kaputt mache, zahlt die ___.", "Si rompo algo en lo de amigos, paga el seguro de responsabilidad civil.", ["Haftpflichtversicherung", "Hausratversicherung", "Sparkonto", "Paketstation"], "Haftpflichtversicherung", "Cubre daños que causás a otros."),
      cz("Bei einem Einbruch hilft die ___.", "En caso de robo ayuda el seguro de contenido del hogar.", ["Hausratversicherung", "Haftpflichtversicherung", "Sendungsverfolgung", "Postfiliale"], "Hausratversicherung", "«Hausrat» = bienes del hogar."),
      cz("Für die Abholung brauche ich den ___.", "Para el retiro necesito el aviso de retiro.", ["Abholschein", "Selbstbehalt", "Kontoauszug", "Dauerauftrag"], "Abholschein", "El papel que te dejaron en el buzón."),
      cz("Mit der ___ sehe ich, wo mein Paket gerade ist.", "Con el seguimiento veo dónde está mi paquete ahora.", ["Sendungsverfolgung", "Schadensmeldung", "Lastschrift", "Haftpflicht"], "Sendungsverfolgung", "«verfolgen» = seguir."),
      { kind: "build", es: "Mi paquete está en la terminal de paquetes", answer: "Mein Paket liegt in der Paketstation", extra: ["Päckchen", "steht", "Postfiliale"] },
      { kind: "write", es: "Preguntá cuánto cuesta enviar un paquete pequeño a Argentina.", references: ["Wie viel kostet ein Päckchen nach Argentinien", "Was kostet ein Päckchen nach Argentinien", "Wie teuer ist ein Päckchen nach Argentinien"] },
      { kind: "dictation", de: "Die Postfiliale ist gleich neben dem Bahnhof", es: "La sucursal de correo está justo al lado de la estación" },
      { kind: "speak", de: "Ich möchte ein Paket abholen", es: "Quisiera retirar un paquete" },
    ], "En el correo", "Un empleado atiende a una clienta que viene por un paquete", [
      ["m", "Herr Vogt", "Guten Tag. Was kann ich für Sie tun?", "Buenos días. ¿En qué puedo ayudarle?"],
      ["f", "Frau Pereira", "Ich habe einen Abholschein im Briefkasten gefunden. Mein Paket ist wohl hier.", "Encontré un aviso de retiro en el buzón. Mi paquete debe estar acá."],
      ["m", "Herr Vogt", "Haben Sie Ihren Ausweis dabei? Dann hole ich es gleich.", "¿Trae su documento? Entonces se lo busco enseguida."],
      ["f", "Frau Pereira", "Ja. Und ich möchte auch ein Päckchen nach Argentinien schicken.", "Sí. Y quisiera además mandar un paquete pequeño a Argentina."],
      ["m", "Herr Vogt", "Das geht. Mit Sendungsverfolgung kostet es etwas mehr.", "Se puede. Con seguimiento cuesta algo más."],
    ], [
      ch("¿Qué encontró la señora en el buzón?", ["Un aviso de retiro", "Una multa", "Una invitación", "Un contrato"], "«Abholschein im Briefkasten»"),
      ch("¿Adónde quiere enviar un paquete pequeño?", ["A Argentina", "A España", "A Austria", "A Francia"], "«nach Argentinien»"),
      tf("El seguimiento del envío no tiene costo extra.", false, "«kostet es etwas mehr»"),
    ], ["En Alemania los paquetes se pierden menos si sabés cómo funciona la terminal y el aviso de retiro. Aprendés también qué seguros usa casi todo el mundo."]),
  ], "Sos un empleado paciente de un banco en Alemania. Atendés al usuario de usted (Sie): preguntás qué necesita (cuenta, tarjeta, transferencia, seguro), explicás los costos y los documentos y confirmás los pasos.", "Guten Tag! Wie kann ich Ihnen helfen?", "¡Buenos días! ¿En qué puedo ayudarle?"),

  // ───────────────────────── Transporte
  unit("verkehr-de", "Moverse en Alemania", "🚆", "B1", "Boletos, abonos, multas, auto y trenes de larga distancia: vocabulario para viajar sin sobresaltos.", [
    lesson("b1-oepnv", "Transporte público y abonos", "Comprar un abono, validar el boleto y entender qué pasa en un control.", "🚇", [
      v("das Deutschlandticket", "el abono nacional mensual", "🎫", "Mit dem Deutschlandticket fahre ich im ganzen Land.", "Con el abono nacional viajo por todo el país."),
      v("die Monatskarte", "el abono mensual", "📆", "Die Monatskarte gilt nur in dieser Stadt.", "El abono mensual vale solo en esta ciudad."),
      v("der Fahrscheinautomat", "la máquina expendedora de boletos", "🎟️", "Der Fahrscheinautomat nimmt auch Karten.", "La máquina de boletos acepta también tarjetas."),
      v("der Entwerter", "la validadora", "🕰️", "Stempeln Sie das Ticket am Entwerter ab.", "Valide el boleto en la validadora."),
      v("die Fahrkartenkontrolle", "el control de boletos", "🕵️", "Bei der Fahrkartenkontrolle zeige ich mein Ticket.", "En el control de boletos muestro mi pasaje."),
      v("das Schwarzfahren", "viajar sin boleto", "🚫", "Schwarzfahren kann teuer werden.", "Viajar sin boleto puede salir caro."),
      v("die Strafgebühr", "la multa (por no tener boleto)", "💸", "Die Strafgebühr beträgt sechzig Euro.", "La multa es de sesenta euros."),
      v("der Fahrgast", "el pasajero", "🧍", "Jeder Fahrgast braucht einen gültigen Fahrschein.", "Cada pasajero necesita un boleto válido."),
      v("die Fahrplanauskunft", "la consulta de horarios", "🕘", "Die Fahrplanauskunft finden Sie in der App.", "La consulta de horarios la encuentra en la aplicación."),
    ], [
      cz("Mit dem ___ darf ich überall in Deutschland Regionalzüge nehmen.", "Con el abono nacional puedo tomar trenes regionales en toda Alemania.", ["Deutschlandticket", "Fahrscheinautomat", "Entwerter", "Strafgebühr"], "Deutschlandticket", "Un abono mensual que vale en todo el país."),
      cz("Vor der Fahrt muss man den Fahrschein am ___ abstempeln.", "Antes del viaje hay que validar el boleto en la validadora.", ["Entwerter", "Fahrgast", "Schwarzfahren", "Deutschlandticket"], "Entwerter", "Sin validar el boleto no vale."),
      cz("Wer ohne Fahrschein fährt, zahlt eine ___.", "Quien viaja sin boleto paga una multa.", ["Strafgebühr", "Monatskarte", "Fahrplanauskunft", "Fahrscheinautomat"], "Strafgebühr", "«Strafe» = castigo."),
      cz("Bei der ___ muss ich mein Ticket zeigen.", "En el control de boletos tengo que mostrar mi pasaje.", ["Fahrkartenkontrolle", "Schwarzfahren", "Entwerter", "Fahrgast"], "Fahrkartenkontrolle", "«Kontrolle» = control."),
      { kind: "build", es: "Compro un abono mensual", answer: "Ich kaufe eine Monatskarte", extra: ["kauft", "ein", "Fahrplan"] },
      { kind: "write", es: "Preguntá dónde está la máquina de boletos.", references: ["Wo ist der Fahrscheinautomat", "Wo finde ich den Fahrscheinautomaten", "Wo steht der Fahrscheinautomat"] },
      { kind: "dictation", de: "Schwarzfahren kostet sechzig Euro", es: "Viajar sin boleto cuesta sesenta euros" },
      { kind: "speak", de: "Gilt das Ticket auch in der Straßenbahn", es: "¿El boleto vale también en el tranvía?" },
    ], "Un control inesperado", "Dos pasajeros hablan después de un control", [
      ["f", "Frau Yilmaz", "Hast du dein Ticket gezeigt? Der Kontrolleur war streng.", "¿Mostraste tu boleto? El controlador estaba severo."],
      ["m", "Herr Kowalski", "Ja, ich habe das Deutschlandticket in der App. Aber mein Handy war fast leer!", "Sí, tengo el abono nacional en la aplicación. ¡Pero mi celular casi no tenía batería!"],
      ["f", "Frau Yilmaz", "Neben mir hat eine Frau Schwarzfahren probiert.", "A mi lado una mujer intentó viajar sin boleto."],
      ["m", "Herr Kowalski", "Das kostet sechzig Euro Strafgebühr. Viel zu teuer.", "Eso cuesta sesenta euros de multa. Demasiado caro."],
      ["f", "Frau Yilmaz", "Ich kaufe immer eine Monatskarte. Dann bin ich ruhig.", "Yo siempre compro un abono mensual. Así estoy tranquila."],
    ], [
      ch("¿Qué boleto tiene Kowalski?", ["El abono nacional", "Un boleto de ida", "Un pasaje de avión", "Ninguno"], "«Deutschlandticket in der App»"),
      ch("¿Cuánto cuesta la multa?", ["60 euros", "10 euros", "100 euros", "5 euros"], "«sechzig Euro Strafgebühr»"),
      tf("La señora Yilmaz nunca compra abono.", false, "«immer eine Monatskarte»"),
    ], ["Los controles son frecuentes y no admiten excusas: quien viaja sin boleto válido paga. Esta lección te da el vocabulario para comprarlo, validarlo y mostrarlo."]),

    lesson("b1-auto-bahn", "Auto, tren y reglas", "Entender las palabras del tránsito, del estacionamiento y de los viajes largos en tren.", "🚗", [
      v("der Parkschein", "el ticket de estacionamiento", "🅿️", "Legen Sie den Parkschein hinter die Scheibe.", "Ponga el ticket detrás del parabrisas."),
      v("das Anwohnerparken", "el estacionamiento para residentes", "🏘️", "Hier ist Anwohnerparken, Sie dürfen nicht stehen.", "Acá es estacionamiento para residentes, no puede quedarse."),
      v("die Kurzparkzone", "la zona de estacionamiento limitado", "⏱️", "In der Kurzparkzone darf man nur zwei Stunden parken.", "En la zona de estacionamiento limitado solo se puede estacionar dos horas."),
      v("die Kfz-Zulassung", "el registro del vehículo", "🚗", "Die Kfz-Zulassung bekommen Sie in der Zulassungsstelle.", "El registro del vehículo se hace en la oficina de matrículas."),
      v("der TÜV", "la inspección técnica", "🔧", "Mein Auto muss zum TÜV.", "Mi auto tiene que pasar la inspección técnica."),
      v("die Umweltplakette", "la oblea ambiental", "🌱", "Ohne Umweltplakette darf man nicht in die Zone.", "Sin la oblea ambiental no se puede entrar a la zona."),
      v("das Fahrverbot", "la prohibición de conducir", "⛔", "Nach dem Unfall bekam er ein Fahrverbot.", "Después del accidente le prohibieron conducir."),
      v("die Bahncard", "la tarjeta de descuentos de tren", "🚄", "Mit der Bahncard fährt man günstiger.", "Con la tarjeta de descuentos se viaja más barato."),
      v("der Anschlusszug", "el tren de conexión", "🔗", "Ich habe meinen Anschlusszug verpasst.", "Perdí mi tren de conexión."),
    ], [
      cz("Legen Sie den ___ hinter die Windschutzscheibe.", "Ponga el ticket de estacionamiento detrás del parabrisas.", ["Parkschein", "Anschlusszug", "Fahrverbot", "TÜV"], "Parkschein", "Sin el ticket visible te multan."),
      cz("Mein Auto muss alle zwei Jahre zum ___.", "Mi auto tiene que ir a la inspección técnica cada dos años.", ["TÜV", "Parkschein", "Entwerter", "Fahrgast"], "TÜV", "Es el control técnico obligatorio."),
      cz("Mit der ___ zahle ich bei Fernzügen weniger.", "Con la tarjeta de descuentos pago menos en trenes de larga distancia.", ["Bahncard", "Umweltplakette", "Kfz-Zulassung", "Kurzparkzone"], "Bahncard", "Una tarjeta que baja el precio de los pasajes."),
      cz("Der Zug hatte Verspätung, deshalb habe ich den ___ verpasst.", "El tren se demoró, por eso perdí el tren de conexión.", ["Anschlusszug", "Parkschein", "Fahrverbot", "TÜV"], "Anschlusszug", "«Anschluss» = conexión."),
      { kind: "build", es: "Sin la oblea ambiental no se puede entrar", answer: "Ohne Umweltplakette darf man nicht hinein", extra: ["kann", "mit", "dürfen"] },
      { kind: "write", es: "Preguntá dónde se hace el registro del auto.", references: ["Wo bekomme ich die Kfz-Zulassung", "Wo mache ich die Kfz-Zulassung", "Wo kann ich mein Auto zulassen"] },
      { kind: "dictation", de: "Hier gilt Anwohnerparken", es: "Acá rige el estacionamiento para residentes" },
      { kind: "speak", de: "Ich habe meinen Anschlusszug verpasst", es: "Perdí mi tren de conexión" },
    ], "Un auto nuevo", "Dos amigos hablan de comprar un auto usado", [
      ["m", "Herr Roth", "Ich habe ein gebrauchtes Auto gekauft. Jetzt brauche ich die Kfz-Zulassung.", "Compré un auto usado. Ahora necesito el registro del vehículo."],
      ["f", "Frau Aydin", "Hat es schon den TÜV bestanden?", "¿Ya pasó la inspección técnica?"],
      ["m", "Herr Roth", "Ja, vor drei Monaten. Die Umweltplakette ist auch dran.", "Sí, hace tres meses. La oblea ambiental también está."],
      ["f", "Frau Aydin", "Parkst du in der Stadt? Dort gibt es viel Anwohnerparken.", "¿Estacionás en la ciudad? Ahí hay mucho estacionamiento para residentes."],
      ["m", "Herr Roth", "Ich habe einen Platz in der Garage. Der Parkschein bleibt zu Hause.", "Tengo lugar en la cochera. El ticket de estacionamiento se queda en casa."],
    ], [
      ch("¿Qué necesita ahora Roth?", ["El registro del vehículo", "Un seguro de salud", "Un pasaporte", "Un pasaje"], "«Kfz-Zulassung»"),
      ch("¿Cuándo pasó el auto la inspección?", ["Hace tres meses", "Mañana", "Hace un año", "Hoy"], "«vor drei Monaten»"),
      tf("Roth no necesita un ticket de estacionamiento porque tiene cochera.", true, "«Platz in der Garage»"),
    ], ["El auto, el estacionamiento y el tren siguen reglas muy precisas. Con estas palabras entendés los carteles y evitás multas."]),
  ], "Sos un empleado de una empresa de transporte público de una ciudad alemana. Atendés al usuario de usted (Sie): le explicás qué boleto le conviene, cómo validarlo, qué pasa si lo perdió y cómo combinar trenes y buses.", "Guten Tag! Wohin möchten Sie fahren?", "¡Buenos días! ¿Adónde quiere ir?"),

  // ───────────────────────── Escuela
  unit("kita-schule", "Hijos, guardería y escuela", "🎒", "B1", "Licencias por hijo, guardería, tipos de escuela y vida escolar: vocabulario de familias con hijos en Alemania.", [
    lesson("b1-kita", "Guardería y licencias", "Hablar de licencias, guardería y escuela inicial.", "👶", [
      v("die Elternzeit", "la licencia parental", "🍼", "Nach der Geburt nimmt sie Elternzeit.", "Después del nacimiento toma licencia parental."),
      v("der Mutterschutz", "la protección de la maternidad", "🤰", "Der Mutterschutz beginnt sechs Wochen vor der Geburt.", "La protección de la maternidad empieza seis semanas antes del parto."),
      v("die Krippe", "la guardería (hasta tres años)", "🍼", "Unser Sohn geht schon in die Krippe.", "Nuestro hijo ya va a la guardería."),
      v("die Kita", "la guardería / jardín de infantes", "🧸", "Die Kita öffnet um sieben Uhr.", "La guardería abre a las siete."),
      v("der Hort", "la guardería extraescolar", "🎨", "Nach der Schule geht sie in den Hort.", "Después de la escuela ella va a la guardería extraescolar."),
      v("die Schulanmeldung", "la inscripción escolar", "📝", "Die Schulanmeldung ist im Herbst.", "La inscripción escolar es en otoño."),
      v("die Einschulung", "el ingreso a primer grado", "🎒", "Zur Einschulung bekommt jedes Kind eine Schultüte.", "En el ingreso a primer grado cada chico recibe una Schultüte."),
      v("die Ganztagsschule", "la escuela de jornada completa", "🏫", "In der Ganztagsschule gibt es auch Mittagessen.", "En la escuela de jornada completa hay también almuerzo."),
      v("der Elternabend", "la reunión de padres", "👨‍👩‍👧", "Morgen ist Elternabend in der Schule.", "Mañana hay reunión de padres en la escuela."),
    ], [
      cz("Nach der Geburt bleibt sie ein Jahr in ___.", "Después del nacimiento se queda un año con licencia parental.", ["Elternzeit", "Einschulung", "Ganztagsschule", "Schulanmeldung"], "Elternzeit", "«Eltern» = padres; «Zeit» = tiempo."),
      cz("Die jüngste Tochter geht schon in die ___.", "La hija menor ya va a la guardería.", ["Krippe", "Einschulung", "Elternabend", "Schulanmeldung"], "Krippe", "Para chicos de pocos años."),
      cz("Zur ___ bekommt jedes Kind eine Schultüte.", "En el ingreso a primer grado cada chico recibe una Schultüte.", ["Einschulung", "Elternzeit", "Krippe", "Mutterschutz"], "Einschulung", "El primer día de primaria."),
      cz("Heute Abend ist ___ in der Schule.", "Esta noche hay reunión de padres en la escuela.", ["Elternabend", "Mutterschutz", "Einschulung", "Hort"], "Elternabend", "Una reunión donde habla el maestro con los padres."),
      { kind: "build", es: "Después de la escuela va a la guardería extraescolar", answer: "Nach der Schule geht er in den Hort", extra: ["gehen", "Krippe", "dem"] },
      { kind: "write", es: "Decí que tu hija va a una escuela de jornada completa.", references: ["Meine Tochter geht in eine Ganztagsschule", "Meine Tochter besucht eine Ganztagsschule"] },
      { kind: "dictation", de: "Die Kita öffnet um sieben Uhr", es: "La guardería abre a las siete" },
      { kind: "speak", de: "Wann ist die Schulanmeldung", es: "¿Cuándo es la inscripción escolar?" },
    ], "Una plaza en la guardería", "Dos madres hablan de la guardería", [
      ["f", "Frau Braun", "Hast du schon einen Platz in der Kita gefunden?", "¿Ya encontraste un lugar en la guardería?"],
      ["m", "Herr Ivanov", "Noch nicht. Ich bleibe bis Juni in Elternzeit.", "Todavía no. Me quedo con licencia parental hasta junio."],
      ["f", "Frau Braun", "Melde dich früh an. Die Wartelisten sind lang.", "Anotate temprano. Las listas de espera son largas."],
      ["m", "Herr Ivanov", "Und die Krippe ab einem Jahr?", "¿Y la guardería a partir de un año?"],
      ["f", "Frau Braun", "Die hat auch einen Platz frei. Morgen ist dort Elternabend.", "También tiene un lugar libre. Mañana hay reunión de padres ahí."],
    ], [
      ch("¿Hasta cuándo está con licencia parental Herr Ivanov?", ["Hasta junio", "Hasta enero", "Hasta agosto", "Hasta diciembre"], "«bis Juni»"),
      ch("¿Cómo son las listas de espera?", ["Largas", "Cortas", "Vacías", "Cerradas"], "«lang»"),
      tf("Mañana hay reunión de padres.", true, "«Morgen ist … Elternabend»"),
    ], ["Los chicos entran a la guardería y a la escuela con reglas distintas a las de otros países. Entender las palabras evita perder plazos y lugares."]),

    lesson("b1-schulalltag", "Vida escolar", "Entender notas del cuaderno, reuniones y excursiones.", "🎓", [
      v("der Klassenlehrer", "el maestro de grado", "👨‍🏫", "Der Klassenlehrer schreibt jeden Monat einen Brief.", "El maestro de grado escribe una carta todos los meses."),
      v("der Elternbeirat", "el consejo de padres", "🤝", "Der Elternbeirat organisiert das Schulfest.", "El consejo de padres organiza la fiesta de la escuela."),
      v("der Schulweg", "el camino a la escuela", "🚸", "Der Schulweg ist ziemlich sicher.", "El camino a la escuela es bastante seguro."),
      v("das Pausenbrot", "el sándwich del recreo", "🥪", "Mein Sohn vergisst oft sein Pausenbrot.", "Mi hijo se olvida seguido su sándwich del recreo."),
      v("die Brotdose", "la lonchera", "🍱", "Die Brotdose steht noch auf dem Tisch.", "La lonchera todavía está sobre la mesa."),
      v("der Schulranzen", "la mochila escolar", "🎒", "Der Schulranzen wiegt zu viel.", "La mochila escolar pesa demasiado."),
      v("die Klassenfahrt", "la excursión de la clase", "🚌", "Die Klassenfahrt dauert drei Tage.", "La excursión de la clase dura tres días."),
      v("die Hausaufgabenbetreuung", "el apoyo para las tareas", "📚", "Die Hausaufgabenbetreuung ist bis fünf Uhr.", "El apoyo para las tareas es hasta las cinco."),
      v("das Entschuldigungsschreiben", "la nota de justificación de ausencia", "✉️", "Bei Krankheit brauchen Sie ein Entschuldigungsschreiben.", "En caso de enfermedad necesita una nota de justificación."),
    ], [
      cz("Bei Krankheit schreibe ich ein ___ für die Schule.", "En caso de enfermedad escribo una nota de justificación para la escuela.", ["Entschuldigungsschreiben", "Pausenbrot", "Klassenfahrt", "Schulweg"], "Entschuldigungsschreiben", "Se entrega al maestro."),
      cz("Die ___ dauert drei Tage und kostet hundert Euro.", "La excursión de la clase dura tres días y cuesta cien euros.", ["Klassenfahrt", "Schulranzen", "Brotdose", "Elternbeirat"], "Klassenfahrt", "Una excursión con alojamiento."),
      cz("In der ___ liegt das Pausenbrot.", "En la lonchera está el sándwich del recreo.", ["Brotdose", "Hausaufgabenbetreuung", "Klassenfahrt", "Schulweg"], "Brotdose", "«Brot» = pan; «Dose» = recipiente."),
      cz("Der ___ plant das Sommerfest mit den Eltern.", "El consejo de padres planea la fiesta de verano con los padres.", ["Elternbeirat", "Klassenlehrer", "Schulweg", "Hort"], "Elternbeirat", "Es una representación de los padres."),
      { kind: "build", es: "La mochila escolar es demasiado pesada", answer: "Der Schulranzen ist zu schwer", extra: ["sind", "leicht", "Brotdose"] },
      { kind: "write", es: "Decí que tu hijo va a la escuela a pie.", references: ["Mein Sohn geht zu Fuß zur Schule", "Mein Sohn läuft zur Schule"] },
      { kind: "dictation", de: "Der Klassenlehrer schreibt jede Woche", es: "El maestro de grado escribe todas las semanas" },
      { kind: "speak", de: "Mein Sohn braucht ein Entschuldigungsschreiben", es: "Mi hijo necesita una nota de justificación" },
    ], "Una nota en el cuaderno", "Un padre y la maestra hablan después de clase", [
      ["f", "Frau Lehmann", "Guten Tag, Herr Okafor. Ihr Sohn hat gestern gefehlt. Haben Sie ein Entschuldigungsschreiben?", "Buenos días, señor Okafor. Su hijo faltó ayer. ¿Tiene una nota de justificación?"],
      ["m", "Herr Okafor", "Ja, hier. Er hatte Fieber. Sein Schulranzen ist auch zu schwer geworden.", "Sí, acá está. Tenía fiebre. Su mochila escolar también se volvió demasiado pesada."],
      ["f", "Frau Lehmann", "Wir sprechen bald im Elternbeirat darüber. Die Klassenfahrt ist nächste Woche.", "Pronto lo hablamos en el consejo de padres. La excursión es la semana próxima."],
      ["m", "Herr Okafor", "Er freut sich schon. Gibt es danach Hausaufgabenbetreuung?", "Está contento. ¿Hay apoyo para las tareas después?"],
      ["f", "Frau Lehmann", "Ja, bis fünf Uhr. Das Mittagessen ist inklusive.", "Sí, hasta las cinco. El almuerzo está incluido."],
    ], [
      ch("¿Por qué faltó el chico?", ["Tenía fiebre", "Perdió el tren", "Era feriado", "Se mudó"], "«Er hatte Fieber»"),
      ch("¿Cuándo es la excursión?", ["La semana próxima", "Ayer", "Hoy", "En un año"], "«nächste Woche»"),
      tf("El apoyo para las tareas dura hasta las cinco.", true, "«bis fünf Uhr»"),
    ], ["La escuela alemana tiene su propio vocabulario cotidiano: lonchera, mochila, nota de justificación, excursión. Lo vas a usar todos los días si tenés hijos."]),
  ], "Sos una maestra amable de una escuela primaria alemana. Atendés al usuario (padre o madre) de usted (Sie): hablás de cómo le va a su hijo, de reuniones, de excursiones y de papeles que debe entregar, y le pedís que confirme.", "Guten Tag! Schön, dass Sie da sind. Worüber möchten Sie sprechen?", "¡Buenos días! Qué bueno que vino. ¿De qué quiere hablar?"),

  // ───────────────────────── Barrio y costumbres
  unit("nachbarschaft", "Barrio, vecinos y costumbres", "🏡", "B1", "Ferias, asociaciones, feriados puente y reglas de convivencia: vocabulario para integrarte en el barrio.", [
    lesson("b1-verein", "Asociaciones y vida de barrio", "Hablar de clubes, ferias y ayuda entre vecinos.", "🤝", [
      v("der Mitgliedsbeitrag", "la cuota de socio", "💶", "Der Mitgliedsbeitrag beträgt zehn Euro im Monat.", "La cuota de socio es de diez euros por mes."),
      v("das Vereinsmitglied", "el socio de una asociación", "🪪", "Jedes Vereinsmitglied zahlt einen kleinen Beitrag.", "Cada socio paga una cuota pequeña."),
      v("der Stammtisch", "la mesa de encuentro regular", "🍺", "Jeden Freitag ist Stammtisch im Gasthaus.", "Todos los viernes hay encuentro en la taberna."),
      v("der Flohmarkt", "la feria de pulgas", "🧸", "Auf dem Flohmarkt habe ich einen Stuhl gekauft.", "En la feria de pulgas compré una silla."),
      v("die Nachbarschaftshilfe", "la ayuda entre vecinos", "🧑‍🤝‍🧑", "Die Nachbarschaftshilfe bringt Älteren das Essen.", "La ayuda entre vecinos lleva comida a los mayores."),
      v("der Schrebergarten", "el huerto en parcela comunitaria", "🌻", "Sie hat einen kleinen Schrebergarten am Stadtrand.", "Tiene un huertito en una parcela comunitaria en las afueras."),
      v("das Kaffeekränzchen", "el café entre amigas", "☕", "Das Kaffeekränzchen findet jeden Dienstag statt.", "El café entre amigas se hace todos los martes."),
      v("die Mitfahrgelegenheit", "el viaje compartido en auto", "🚗", "Ich suche eine Mitfahrgelegenheit nach München.", "Busco un viaje compartido a Múnich."),
      v("die Kehrwoche", "el turno de limpieza del edificio", "🧹", "Diese Woche habe ich Kehrwoche.", "Esta semana me toca la limpieza del edificio.", "Costumbre del sur de Alemania: cada semana un vecino limpia."),
    ], [
      cz("Jeden Freitag treffen wir uns am ___.", "Todos los viernes nos encontramos en la mesa de encuentro.", ["Stammtisch", "Flohmarkt", "Schrebergarten", "Verein"], "Stammtisch", "Un encuentro regular, casi siempre en un bar."),
      cz("Auf dem ___ kaufe ich gern gebrauchte Bücher.", "En la feria de pulgas compro con gusto libros usados.", ["Flohmarkt", "Kaffeekränzchen", "Stammtisch", "Verein"], "Flohmarkt", "Un mercado de segunda mano."),
      cz("Diese Woche habe ich ___ im ganzen Haus.", "Esta semana me toca la limpieza de todo el edificio.", ["Kehrwoche", "Mitfahrgelegenheit", "Nachbarschaftshilfe", "Flohmarkt"], "Kehrwoche", "Cada vecino limpia por turnos."),
      cz("Ich fahre morgen mit einer ___ nach Hamburg.", "Mañana viajo a Hamburgo en un viaje compartido.", ["Mitfahrgelegenheit", "Kehrwoche", "Stammtisch", "Schrebergarten"], "Mitfahrgelegenheit", "Un auto compartido entre varios."),
      { kind: "build", es: "Mi esposa tiene un huerto en una parcela comunitaria", answer: "Meine Frau hat einen Schrebergarten", extra: ["haben", "eine", "Verein"] },
      { kind: "write", es: "Decí que sos socio de un club de fútbol.", references: ["Ich bin Mitglied in einem Fußballverein", "Ich bin Vereinsmitglied in einem Fußballverein", "Ich bin Mitglied in einem Verein für Fußball"] },
      { kind: "dictation", de: "Wir brauchen mehr Nachbarschaftshilfe", es: "Necesitamos más ayuda entre vecinos" },
      { kind: "speak", de: "Wann ist der nächste Flohmarkt", es: "¿Cuándo es la próxima feria de pulgas?" },
    ], "Invitación del barrio", "Una vecina invita a un recién llegado", [
      ["f", "Frau Krause", "Willkommen im Haus! Am Freitag ist Stammtisch im Gasthaus. Kommen Sie doch mit!", "¡Bienvenido al edificio! El viernes hay encuentro en la taberna. ¡Venga con nosotros!"],
      ["m", "Herr Souza", "Gern. Ich kenne noch niemanden hier.", "Con gusto. Todavía no conozco a nadie acá."],
      ["f", "Frau Krause", "Am Samstag ist ein Flohmarkt im Hof. Da lernen Sie viele Nachbarn kennen.", "El sábado hay una feria de pulgas en el patio. Ahí conocerá a muchos vecinos."],
      ["m", "Herr Souza", "Und wer hat diese Woche Kehrwoche?", "¿Y a quién le toca la limpieza del edificio esta semana?"],
      ["f", "Frau Krause", "Ich. Nächste Woche sind Sie dran.", "A mí. La semana próxima le toca a usted."],
    ], [
      ch("¿Cuándo es el encuentro en la taberna?", ["El viernes", "El lunes", "El domingo", "El jueves"], "«Am Freitag»"),
      ch("¿Dónde es la feria de pulgas?", ["En el patio", "En la plaza", "En el parque", "En la escuela"], "«im Hof»"),
      tf("Esta semana le toca limpiar al señor Souza.", false, "«Ich. Nächste Woche sind Sie dran.»"),
    ], ["Para sentirte parte del barrio hay costumbres que se aprenden rápido: ir al Stammtisch, hacer la Kehrwoche, participar en una asociación."]),

    lesson("b1-arbeitsalltag", "Costumbres de trabajo", "Entender feriados puente, excursiones de empresa y otras costumbres laborales.", "🧳", [
      v("der Brückentag", "el día puente", "🌉", "Am Freitag ist ein Brückentag.", "El viernes es un día puente."),
      v("der Betriebsausflug", "la excursión de la empresa", "🚌", "Der Betriebsausflug geht an den See.", "La excursión de la empresa va al lago."),
      v("die Betriebsfeier", "la fiesta de la empresa", "🎉", "Die Betriebsfeier findet im Dezember statt.", "La fiesta de la empresa es en diciembre."),
      v("die Gleitzeit", "el horario flexible", "⏱️", "Bei Gleitzeit kann ich später anfangen.", "Con horario flexible puedo empezar más tarde."),
      v("das Zeitkonto", "la bolsa de horas", "🕰️", "Meine Überstunden gehen auf das Zeitkonto.", "Mis horas extra van a la bolsa de horas."),
      v("der Urlaubsanspruch", "los días de vacaciones que corresponden", "🏖️", "Mein Urlaubsanspruch beträgt dreißig Tage.", "Mis días de vacaciones son treinta."),
      v("die Betriebsvereinbarung", "el acuerdo interno de empresa", "📑", "Die Betriebsvereinbarung regelt das Homeoffice.", "El acuerdo interno regula el trabajo remoto."),
      v("der Urlaubsantrag", "la solicitud de vacaciones", "🌴", "Den Urlaubsantrag gebe ich morgen ab.", "La solicitud de vacaciones la entrego mañana."),
      v("der Feiertagszuschlag", "el adicional por feriado", "💰", "Am Feiertag gibt es einen Feiertagszuschlag.", "En el feriado hay un adicional por feriado."),
    ], [
      cz("Zwischen Feiertag und Wochenende nehmen viele einen ___.", "Entre el feriado y el fin de semana muchos toman un día puente.", ["Brückentag", "Betriebsausflug", "Zeitkonto", "Urlaubsantrag"], "Brückentag", "Un día libre para unir feriado y fin de semana."),
      cz("Bei ___ darf ich meine Arbeitszeit teilweise selbst wählen.", "Con horario flexible puedo elegir en parte mi horario.", ["Gleitzeit", "Urlaubsantrag", "Feiertagszuschlag", "Betriebsfeier"], "Gleitzeit", "Un horario con entrada flexible."),
      cz("Im Dezember gibt es eine ___ mit dem ganzen Team.", "En diciembre hay una fiesta de la empresa con todo el equipo.", ["Betriebsfeier", "Zeitkonto", "Probezeit", "Urlaubsanspruch"], "Betriebsfeier", "Una fiesta organizada por la empresa."),
      cz("Mein ___ liegt bei dreißig Tagen pro Jahr.", "Mis días de vacaciones son treinta por año.", ["Urlaubsanspruch", "Betriebsausflug", "Brückentag", "Urlaubsantrag"], "Urlaubsanspruch", "El derecho a vacaciones."),
      { kind: "build", es: "Entrego mi solicitud de vacaciones mañana", answer: "Ich gebe morgen meinen Urlaubsantrag ab", extra: ["gibt", "Zeitkonto", "heute"] },
      { kind: "write", es: "Contá que tu empresa hace una excursión por año.", references: ["Unsere Firma macht einmal im Jahr einen Betriebsausflug", "Unsere Firma macht jedes Jahr einen Betriebsausflug", "Einmal im Jahr machen wir einen Betriebsausflug"] },
      { kind: "dictation", de: "Meine Überstunden gehen auf das Zeitkonto", es: "Mis horas extra van a la bolsa de horas" },
      { kind: "speak", de: "Am Freitag ist ein Brückentag", es: "El viernes es un día puente" },
    ], "Antes de un puente", "Dos colegas planean la semana", [
      ["f", "Frau Schulz", "Nächsten Freitag ist Brückentag. Kommst du ins Büro?", "El viernes próximo es día puente. ¿Venís a la oficina?"],
      ["m", "Herr Demir", "Nein, ich nehme frei. Mein Urlaubsanspruch ist noch nicht aufgebraucht.", "No, me tomo el día. Mis días de vacaciones todavía no se agotaron."],
      ["f", "Frau Schulz", "Und die Betriebsfeier im Dezember? Bist du dabei?", "¿Y la fiesta de la empresa en diciembre? ¿Venís?"],
      ["m", "Herr Demir", "Klar. Ich gehe auch zum Betriebsausflug. Wir haben Gleitzeit, das passt gut.", "Claro. Voy también a la excursión de la empresa. Tenemos horario flexible, eso viene bien."],
      ["f", "Frau Schulz", "Dann sehen wir uns am Montag.", "Entonces nos vemos el lunes."],
    ], [
      ch("¿Qué hará Herr Demir el viernes?", ["Se tomará el día", "Trabajará", "Viajará a Berlín", "Irá al médico"], "«nehme frei»"),
      ch("¿Cuándo es la fiesta de la empresa?", ["En diciembre", "En junio", "En marzo", "En agosto"], "«im Dezember»"),
      tf("Demir tiene horario flexible.", true, "«Wir haben Gleitzeit»"),
    ], ["En el trabajo alemán hay costumbres propias: días puente, excursiones de empresa, horario flexible. Conocerlas te ayuda a planificar el año."]),
  ], "Sos un vecino simpático de un barrio de una ciudad alemana. Tuteás al usuario (du). Le contás de las asociaciones, las ferias, las costumbres del edificio y del trabajo, y lo invitás a participar.", "Hallo! Du bist neu im Viertel, oder? Schön, dich kennenzulernen!", "¡Hola! Sos nuevo en el barrio, ¿no? ¡Qué bueno conocerte!"),
];

// ───────────────────────── Lecturas
const R: Record<string, Lesson> = {
  "bank-post": reading("Un paquete y un banco nuevo", "Leer cómo alguien resuelve el banco y el correo en pocos días.", [], [], "Zwei Termine an einem Tag",
    [
      "Am Montag habe ich ein Girokonto eröffnet. Die Mitarbeiterin hat mir die Girocard gegeben und erklärt, wie ein Dauerauftrag funktioniert. Es gibt keine Kontoführungsgebühr, und ich sehe jede Zahlung auf dem Kontoauszug.",
      "Danach bin ich zur Postfiliale gegangen, weil ein Abholschein im Briefkasten lag. Mein Paket war aus Spanien gekommen. Ich habe dem Mann meinen Ausweis gezeigt und konnte es gleich mitnehmen. Mit der Sendungsverfolgung hatte ich schon vorher gesehen, wo es ist.",
    ],
    [
      "El lunes abrí una cuenta corriente. La empleada me dio la tarjeta de débito y me explicó cómo funciona una transferencia periódica. No hay costo de mantenimiento y veo cada pago en el extracto.",
      "Después fui a la sucursal de correo porque había un aviso de retiro en el buzón. Mi paquete había llegado desde España. Le mostré mi documento al señor y pude llevármelo enseguida. Con el seguimiento ya había visto antes dónde estaba.",
    ],
    [
      { type: "choice", q: "¿Qué abrió el lunes?", options: ["Una cuenta corriente", "Una tienda", "Un seguro", "Un sitio web"], answer: "Una cuenta corriente", why: "«ein Girokonto eröffnet»" },
      { type: "choice", q: "¿De dónde vino el paquete?", options: ["De España", "De Italia", "De Francia", "De México"], answer: "De España", why: "«aus Spanien gekommen»" },
      { type: "choice", q: "¿Qué le mostró al empleado?", options: ["Su documento", "Una foto", "El contrato", "Un mapa"], answer: "Su documento", why: "«meinen Ausweis gezeigt»" },
      { type: "tf", q: "La cuenta tiene costo de mantenimiento.", answer: false, why: "«Es gibt keine Kontoführungsgebühr»" },
      { type: "tf", q: "Vio dónde estaba el paquete con el seguimiento.", answer: true, why: "«Mit der Sendungsverfolgung»" },
      { type: "tf", q: "Tuvo que esperar una semana para retirarlo.", answer: false, why: "«gleich mitnehmen»" },
    ]),
  "verkehr-de": reading("Un viaje con abono", "Leer cómo alguien viaja con abono nacional y qué pasa en un control.", [], [], "Mit dem Deutschlandticket unterwegs",
    [
      "Seit dem Frühling habe ich ein Deutschlandticket. Damit fahre ich jeden Tag mit der U-Bahn zur Arbeit und am Wochenende mit dem Regionalzug zu meiner Schwester. Der Fahrscheinautomat ist nicht mehr nötig, denn das Ticket ist in meiner App.",
      "Letzte Woche gab es eine Fahrkartenkontrolle. Ein Mann ohne Fahrschein musste eine Strafgebühr von sechzig Euro zahlen. Er hat gesagt, er habe seinen Anschlusszug verpasst und keine Zeit gehabt, ein Ticket zu kaufen. Das hat dem Kontrolleur nicht gereicht. Ich bin froh, dass ich eine Monatskarte habe.",
    ],
    [
      "Desde la primavera tengo un abono nacional. Con él viajo todos los días en subte al trabajo y los fines de semana en tren regional a lo de mi hermana. La máquina de boletos ya no hace falta, porque el boleto está en mi aplicación.",
      "La semana pasada hubo un control de boletos. Un hombre sin boleto tuvo que pagar una multa de sesenta euros. Dijo que había perdido su tren de conexión y que no tuvo tiempo de comprar un boleto. Al controlador eso no le alcanzó. Me alegra tener un abono mensual.",
    ],
    [
      { type: "choice", q: "¿Cómo va al trabajo?", options: ["En subte", "En auto", "A pie", "En bici"], answer: "En subte", why: "«mit der U-Bahn zur Arbeit»" },
      { type: "choice", q: "¿Cuánto pagó el hombre sin boleto?", options: ["60 euros", "10 euros", "100 euros", "Nada"], answer: "60 euros", why: "«sechzig Euro»" },
      { type: "choice", q: "¿Dónde tiene su boleto el narrador?", options: ["En la aplicación", "En el bolsillo", "En el auto", "En la casa"], answer: "En la aplicación", why: "«in meiner App»" },
      { type: "tf", q: "Los fines de semana viaja a lo de su hermana.", answer: true, why: "«zu meiner Schwester»" },
      { type: "tf", q: "Al controlador le alcanzó la excusa del hombre.", answer: false, why: "«Das hat dem Kontrolleur nicht gereicht»" },
      { type: "tf", q: "Usa mucho la máquina de boletos.", answer: false, why: "«nicht mehr nötig»" },
    ]),
  "kita-schule": reading("El primer día de clases", "Leer cómo una familia vive el ingreso a primer grado.", [], [], "Ein großer Tag",
    [
      "Im September ist unsere Tochter in die Schule gekommen. Die Einschulung war ein großes Fest. Jedes Kind hat eine Schultüte bekommen, und die Eltern haben Fotos gemacht. Die Schulanmeldung hatten wir schon im Herbst davor erledigt.",
      "Jetzt geht sie in die Ganztagsschule, wo es auch Hausaufgabenbetreuung gibt. Am ersten Elternabend hat die Klassenlehrerin den Stundenplan erklärt. Wir haben auch den Elternbeirat gewählt. Ich bin sicher, dass unsere Tochter dort viel lernen wird.",
    ],
    [
      "En septiembre nuestra hija empezó la escuela. El ingreso fue una gran fiesta. Cada chico recibió una Schultüte y los padres sacaron fotos. La inscripción escolar la habíamos hecho ya el otoño anterior.",
      "Ahora va a la escuela de jornada completa, donde hay también apoyo para las tareas. En la primera reunión de padres la maestra explicó el horario de clases. También elegimos el consejo de padres. Estoy seguro de que nuestra hija va a aprender mucho ahí.",
    ],
    [
      { type: "choice", q: "¿Cuándo empezó la escuela?", options: ["En septiembre", "En marzo", "En junio", "En diciembre"], answer: "En septiembre", why: "«Im September»" },
      { type: "choice", q: "¿Qué recibió cada chico?", options: ["Una Schultüte", "Un libro", "Una mochila", "Un diploma"], answer: "Una Schultüte", why: "«Schultüte bekommen»" },
      { type: "choice", q: "¿Qué eligieron en la reunión de padres?", options: ["El consejo de padres", "El menú", "La ropa", "Al director"], answer: "El consejo de padres", why: "«Elternbeirat gewählt»" },
      { type: "tf", q: "La inscripción se hizo el otoño anterior.", answer: true, why: "«im Herbst davor»" },
      { type: "tf", q: "La escuela no tiene apoyo para las tareas.", answer: false, why: "«auch Hausaufgabenbetreuung»" },
      { type: "tf", q: "El narrador duda de que su hija aprenda.", answer: false, why: "«Ich bin sicher»" },
    ]),
  nachbarschaft: reading("Mi primer mes en el barrio", "Leer cómo alguien se integra en su barrio alemán.", [], [], "Neu im Viertel",
    [
      "Vor einem Monat bin ich in ein neues Viertel gezogen. Am Anfang kannte ich niemanden. Dann hat mich eine Nachbarin zum Stammtisch eingeladen, und seitdem gehe ich jeden Freitag hin. Dort habe ich viele Leute kennengelernt.",
      "Am Samstag war ein Flohmarkt im Hof, und ich habe einen alten Tisch gekauft. Diese Woche habe ich zum ersten Mal Kehrwoche. Ich werde auch Mitglied im Verein, denn die Nachbarschaftshilfe gefällt mir. Hier ist es leicht, sich zu Hause zu fühlen.",
    ],
    [
      "Hace un mes me mudé a un barrio nuevo. Al principio no conocía a nadie. Después una vecina me invitó al encuentro regular, y desde entonces voy todos los viernes. Ahí conocí a mucha gente.",
      "El sábado hubo una feria de pulgas en el patio y compré una mesa vieja. Esta semana me toca por primera vez la limpieza del edificio. También me voy a hacer socio de la asociación, porque me gusta la ayuda entre vecinos. Acá es fácil sentirse como en casa.",
    ],
    [
      { type: "choice", q: "¿Quién lo invitó al Stammtisch?", options: ["Una vecina", "Su jefe", "Un amigo", "Un maestro"], answer: "Una vecina", why: "«eine Nachbarin»" },
      { type: "choice", q: "¿Qué compró en la feria?", options: ["Una mesa vieja", "Un libro", "Un abrigo", "Una bici"], answer: "Una mesa vieja", why: "«einen alten Tisch»" },
      { type: "choice", q: "¿Qué le gusta de la asociación?", options: ["La ayuda entre vecinos", "El precio", "La música", "El horario"], answer: "La ayuda entre vecinos", why: "«Nachbarschaftshilfe gefällt mir»" },
      { type: "tf", q: "Al principio conocía a mucha gente.", answer: false, why: "«kannte ich niemanden»" },
      { type: "tf", q: "Esta semana le toca la limpieza del edificio.", answer: true, why: "«Kehrwoche»" },
      { type: "tf", q: "Piensa que es difícil sentirse como en casa.", answer: false, why: "«leicht»" },
    ]),
};

// ───────────────────────── Prácticas
const P: Record<string, Lesson> = {
  "bank-post": practice("banco y correo", "Repasar el vocabulario de banco, seguros y correo con frases nuevas.", [
    pcz("Ich bezahle die Internetrechnung per ___.", "Pago la factura de internet con débito automático.", ["Lastschrift", "Abholschein", "Päckchen", "Sparkonto"], "Lastschrift", "El proveedor cobra solo."),
    pcz("Auf dem ___ steht jede Zahlung der letzten Wochen.", "En el extracto está cada pago de las últimas semanas.", ["Kontoauszug", "Selbstbehalt", "Abholschein", "Päckchen"], "Kontoauszug", "El documento del banco con los movimientos."),
    pcz("Bei einem kleinen Schaden zahle ich den ___ selbst.", "En un daño chico pago yo la franquicia.", ["Selbstbehalt", "Abholschein", "Girocard", "Dauerauftrag"], "Selbstbehalt", "La parte que no cubre el seguro."),
    qz("¿Qué significa «der Abholschein»?", ["el aviso de retiro", "el extracto", "la multa", "la tarjeta"], "el aviso de retiro", "«abholen» = retirar."),
    { kind: "build", es: "Mi paquete llega mañana a la terminal", answer: "Mein Paket kommt morgen zur Paketstation", extra: ["Päckchen", "kommen", "Postfiliale"] },
    { kind: "write", es: "Decí que querés cerrar tu cuenta de ahorro.", references: ["Ich möchte mein Sparkonto kündigen", "Ich möchte mein Sparkonto schließen", "Ich will mein Sparkonto auflösen"] },
    { kind: "dictation", de: "Die Haftpflichtversicherung zahlt den Schaden", es: "El seguro de responsabilidad civil paga el daño" },
    { kind: "speak", de: "Ich habe meine Girocard verloren", es: "Perdí mi tarjeta de débito" },
  ], "Una tarjeta perdida", "Un cliente llama al banco", [
    ["m", "Herr Wolf", "Ich habe meine Girocard verloren. Können Sie sie sperren?", "Perdí mi tarjeta de débito. ¿Puede bloquearla?"],
    ["f", "Frau Becker", "Natürlich. Nennen Sie mir bitte Ihre IBAN.", "Por supuesto. Dígame su número de cuenta, por favor."],
    ["m", "Herr Wolf", "Sie lautet DE zwölf. Wann bekomme ich eine neue?", "Es DE doce. ¿Cuándo recibo una nueva?"],
    ["f", "Frau Becker", "In einer Woche per Post. Bis dahin sehen Sie alle Zahlungen im Kontoauszug.", "En una semana por correo. Hasta entonces ve todos los pagos en el extracto."],
    ["m", "Herr Wolf", "Danke. Dann zahle ich die Miete per Dauerauftrag wie immer.", "Gracias. Entonces pago el alquiler con transferencia periódica como siempre."],
  ], [
    ch("¿Qué perdió el señor Wolf?", ["La tarjeta de débito", "El pasaporte", "Las llaves", "El celular"], "«Girocard verloren»"),
    ch("¿Cuándo recibe una nueva?", ["En una semana", "Mañana", "En un año", "Hoy"], "«In einer Woche»"),
    tf("Wolf cambiará el pago del alquiler.", false, "«wie immer»"),
  ]),
  "verkehr-de": practice("moverse", "Repasar el vocabulario de transporte con frases nuevas.", [
    pcz("Ohne gültigen Fahrschein zahlt man eine ___.", "Sin boleto válido se paga una multa.", ["Strafgebühr", "Monatskarte", "Bahncard", "Parkschein"], "Strafgebühr", "Es la multa por no tener boleto."),
    pcz("Am ___ kaufe ich ein Ticket für den Bus.", "En la máquina de boletos compro un pasaje para el bus.", ["Fahrscheinautomat", "Entwerter", "Anschlusszug", "TÜV"], "Fahrscheinautomat", "Una máquina para comprar boletos."),
    pcz("Die Straße ist wegen einer Baustelle ___.", "La calle está cortada por una obra.", ["gesperrt", "abgestempelt", "verspätet", "bewilligt"], "gesperrt", "«sperren» = cortar/bloquear."),
    qz("¿Qué significa «der Anschlusszug»?", ["el tren de conexión", "el boleto", "la estación", "el abono"], "el tren de conexión", "«Anschluss» = conexión."),
    { kind: "build", es: "Mi auto tiene que ir a la inspección técnica", answer: "Mein Auto muss zum TÜV", extra: ["müssen", "Parkschein", "Anschlusszug"] },
    { kind: "write", es: "Preguntá si el abono vale también en el tranvía.", references: ["Gilt die Monatskarte auch in der Straßenbahn", "Gilt das Ticket auch in der Straßenbahn", "Gilt das Deutschlandticket auch in der Straßenbahn"] },
    { kind: "dictation", de: "Der Zug hat zehn Minuten Verspätung", es: "El tren tiene diez minutos de demora" },
    { kind: "speak", de: "Ich brauche eine Fahrplanauskunft", es: "Necesito una consulta de horarios" },
  ], "Una conexión perdida", "Dos viajeros esperan en una estación", [
    ["f", "Frau Meier", "Mein Anschlusszug ist weg. Der erste Zug hatte Verspätung.", "Mi tren de conexión se fue. El primer tren tuvo demora."],
    ["m", "Herr Park", "Zeigen Sie Ihre Fahrkarte am Schalter, dann bekommen Sie einen neuen Zug.", "Muestre su pasaje en la boletería y le dan otro tren."],
    ["f", "Frau Meier", "Und die Bahncard? Zählt sie auch?", "¿Y la tarjeta de descuentos? ¿Cuenta también?"],
    ["m", "Herr Park", "Ja, Sie behalten den Rabatt. Die nächste Fahrt ist in einer halben Stunde.", "Sí, conserva el descuento. El próximo viaje es en media hora."],
    ["f", "Frau Meier", "Gut, dann trinke ich einen Kaffee.", "Bien, entonces tomo un café."],
  ], [
    ch("¿Qué perdió la señora Meier?", ["El tren de conexión", "Su maleta", "Su pasaje", "Su abono"], "«Anschlusszug ist weg»"),
    ch("¿Cuándo sale el próximo?", ["En media hora", "Mañana", "En diez minutos", "En dos horas"], "«in einer halben Stunde»"),
    tf("Pierde el descuento de su tarjeta.", false, "«behalten den Rabatt»"),
  ]),
  "kita-schule": practice("escuela", "Repasar el vocabulario de escuela y familia con frases nuevas.", [
    pcz("Mein Sohn kommt nächstes Jahr in die ___.", "Mi hijo entra el año que viene a la escuela de jornada completa.", ["Ganztagsschule", "Krippe", "Elternzeit", "Mutterschutz"], "Ganztagsschule", "Una escuela con almuerzo y actividades."),
    pcz("Ich nehme ein Jahr ___ für das Baby.", "Me tomo un año de licencia parental para el bebé.", ["Elternzeit", "Einschulung", "Hort", "Klassenfahrt"], "Elternzeit", "Una licencia para cuidar a los hijos."),
    pcz("Der ___ organisiert das Sommerfest der Schule.", "El consejo de padres organiza la fiesta de verano de la escuela.", ["Elternbeirat", "Klassenlehrer", "Schulweg", "Brotdose"], "Elternbeirat", "Representa a los padres."),
    qz("¿Qué significa «das Pausenbrot»?", ["el sándwich del recreo", "la mochila", "la tarea", "la nota"], "el sándwich del recreo", "«Pause» = recreo; «Brot» = pan."),
    { kind: "build", es: "El maestro de grado nos explica el horario", answer: "Der Klassenlehrer erklärt uns den Stundenplan", extra: ["erklären", "Elternabend", "dem"] },
    { kind: "write", es: "Decí que tu hija tiene una excursión de tres días.", references: ["Meine Tochter hat eine Klassenfahrt von drei Tagen", "Meine Tochter hat eine dreitägige Klassenfahrt", "Meine Tochter fährt drei Tage auf Klassenfahrt"] },
    { kind: "dictation", de: "Die Krippe öffnet um sieben Uhr", es: "La guardería abre a las siete" },
    { kind: "speak", de: "Mein Kind braucht einen Platz im Hort", es: "Mi hijo necesita un lugar en la guardería extraescolar" },
  ], "Una conversación con la maestra", "Una madre y una maestra se encuentran", [
    ["f", "Frau Lehmann", "Ihre Tochter schreibt jeden Tag besser. Sie ist ein fleißiges Kind.", "Su hija escribe mejor cada día. Es una chica aplicada."],
    ["m", "Herr Santos", "Danke. Am Elternabend möchte ich noch etwas zum Schulweg sagen.", "Gracias. En la reunión de padres quisiera decir algo sobre el camino a la escuela."],
    ["f", "Frau Lehmann", "Gern. Der Elternbeirat plant auch eine Klassenfahrt im Sommer.", "Con gusto. El consejo de padres planea además una excursión en verano."],
    ["m", "Herr Santos", "Sehr gut. Wird dann noch ein Entschuldigungsschreiben gebraucht?", "Muy bien. ¿Hará falta después una nota de justificación?"],
    ["f", "Frau Lehmann", "Nur bei Krankheit. Alles andere melden Sie vorher an.", "Solo en caso de enfermedad. Todo lo demás se avisa antes."],
  ], [
    ch("¿Cómo escribe la hija?", ["Mejor cada día", "Peor", "Igual", "No escribe"], "«schreibt jeden Tag besser»"),
    ch("¿Cuándo es la excursión?", ["En verano", "En invierno", "Mañana", "Ayer"], "«im Sommer»"),
    tf("Siempre hace falta una nota de justificación.", false, "«Nur bei Krankheit»"),
  ]),
  nachbarschaft: practice("barrio y costumbres", "Repasar el vocabulario de barrio y costumbres con frases nuevas.", [
    pcz("Wer im Verein ist, zahlt einen ___.", "Quien está en la asociación paga una cuota de socio.", ["Mitgliedsbeitrag", "Flohmarkt", "Stammtisch", "Brückentag"], "Mitgliedsbeitrag", "«Mitglied» = socio; «Beitrag» = cuota."),
    pcz("Wir treffen uns jeden Dienstag zum ___.", "Nos encontramos todos los martes para el café entre amigas.", ["Kaffeekränzchen", "Betriebsausflug", "Flohmarkt", "Brückentag"], "Kaffeekränzchen", "Un encuentro para tomar café y charlar."),
    pcz("Für Arbeit am Feiertag gibt es einen ___.", "Por trabajar en un feriado hay un adicional.", ["Feiertagszuschlag", "Urlaubsantrag", "Betriebsfeier", "Kehrwoche"], "Feiertagszuschlag", "Un pago extra por trabajar en feriado."),
    qz("¿Qué significa «der Brückentag»?", ["el día puente", "el feriado nacional", "el domingo", "el día de pago"], "el día puente", "«Brücke» = puente."),
    { kind: "build", es: "Este año el feriado cae un domingo", answer: "Dieses Jahr fällt der Feiertag auf einen Sonntag", extra: ["Samstag", "fallen", "ein"] },
    { kind: "write", es: "Decí que querés ir al Stammtisch el viernes.", references: ["Ich möchte am Freitag zum Stammtisch gehen", "Am Freitag möchte ich zum Stammtisch gehen", "Ich will am Freitag zum Stammtisch gehen"] },
    { kind: "dictation", de: "Unsere Firma hat Gleitzeit", es: "Nuestra empresa tiene horario flexible" },
    { kind: "speak", de: "Ich suche eine Mitfahrgelegenheit nach Köln", es: "Busco un viaje compartido a Colonia" },
  ], "Un puente largo", "Dos colegas planean el fin de semana largo", [
    ["f", "Frau Schulz", "Am Donnerstag ist Feiertag. Machst du am Freitag einen Brückentag?", "El jueves es feriado. ¿Te tomás el viernes de puente?"],
    ["m", "Herr Demir", "Ja, ich fahre mit einer Mitfahrgelegenheit nach Hamburg.", "Sí, viajo a Hamburgo en un viaje compartido."],
    ["f", "Frau Schulz", "Und das Zeitkonto? Hast du genug Stunden?", "¿Y la bolsa de horas? ¿Tenés suficientes horas?"],
    ["m", "Herr Demir", "Ja, ich habe viele Überstunden gesammelt.", "Sí, junté muchas horas extra."],
    ["f", "Frau Schulz", "Dann viel Spaß!", "Entonces, ¡que te diviertas!"],
  ], [
    ch("¿Cuándo es el feriado?", ["El jueves", "El lunes", "El domingo", "El sábado"], "«Am Donnerstag ist Feiertag»"),
    ch("¿Adónde viaja Demir?", ["A Hamburgo", "A Berlín", "A Múnich", "A Viena"], "«nach Hamburg»"),
    tf("Demir no tiene horas acumuladas.", false, "«viele Überstunden gesammelt»"),
  ]),
};

// ───────────────────────── Escuchas largas
const L: Record<string, Lesson> = {
  "bank-post": listening("un banco y un paquete", "Seguir una conversación larga sobre cómo abrir una cuenta y retirar un paquete.", "Un día de trámites", "Dos amigos repasan un día de trámites", [
    ["f", "Ines", "Na, wie war dein Tag? Du wolltest doch zur Bank und zur Post.", "¿Y? ¿Cómo estuvo tu día? Ibas al banco y al correo."],
    ["m", "Luca", "Anstrengend, aber gut. Ich habe mein Girokonto eröffnet und eine Girocard bekommen.", "Agotador, pero bien. Abrí mi cuenta corriente y recibí una tarjeta de débito."],
    ["f", "Ines", "Gibt es dort eine Kontoführungsgebühr?", "¿Hay costo de mantenimiento ahí?"],
    ["m", "Luca", "Nein, zum Glück nicht. Und ich habe gleich einen Dauerauftrag für die Miete eingerichtet.", "No, por suerte no. Y armé enseguida una transferencia periódica para el alquiler."],
    ["f", "Ines", "Sehr gut. Und das Paket? Hat es geklappt?", "Muy bien. ¿Y el paquete? ¿Salió bien?"],
    ["m", "Luca", "Fast. Ich hatte den Abholschein, aber meinen Ausweis vergessen.", "Casi. Tenía el aviso de retiro, pero me olvidé el documento."],
    ["f", "Ines", "Oh nein! Und dann?", "¡Ay, no! ¿Y entonces?"],
    ["m", "Luca", "Der Mann in der Postfiliale war nett. Morgen kann ich es mit Ausweis abholen.", "El señor del correo fue amable. Mañana puedo retirarlo con el documento."],
    ["f", "Ines", "Gut, dass du die Sendungsverfolgung benutzt hast. So wusstest du, dass es da ist.", "Menos mal que usaste el seguimiento. Así sabías que estaba ahí."],
    ["m", "Luca", "Ja. Dafür habe ich noch eine Frage: Soll ich eine Haftpflichtversicherung abschließen?", "Sí. Tengo además una pregunta: ¿debería contratar un seguro de responsabilidad civil?"],
    ["f", "Ines", "Unbedingt. Das haben fast alle hier, und es ist günstig.", "Sin dudas. Casi todos acá lo tienen, y es barato."],
    ["m", "Luca", "Dann frage ich morgen bei der Bank nach.", "Entonces pregunto mañana en el banco."],
  ], [
    ch("¿Qué abrió Luca?", ["Una cuenta corriente", "Una tienda", "Un seguro", "Un gimnasio"], "«Girokonto eröffnet»"),
    ch("¿Qué se olvidó?", ["El documento", "El aviso de retiro", "La tarjeta", "El celular"], "«meinen Ausweis vergessen»"),
    ch("¿Cuándo puede retirar el paquete?", ["Mañana", "Hoy", "En un mes", "Nunca"], "«Morgen kann ich es … abholen»"),
    ch("¿Qué seguro le recomienda Ines?", ["El de responsabilidad civil", "El de salud", "El de viaje", "El de auto"], "«Haftpflichtversicherung»"),
    tf("La cuenta tiene costo de mantenimiento.", false, "«Nein, zum Glück nicht»"),
    tf("Luca usó el seguimiento del envío.", true, "«die Sendungsverfolgung benutzt»"),
  ]),
  "verkehr-de": listening("un viaje demorado", "Seguir una conversación larga sobre una conexión perdida y un abono.", "Perdí el tren", "Dos amigos hablan de un viaje complicado", [
    ["m", "Jan", "Du kommst spät. Was ist passiert?", "Llegás tarde. ¿Qué pasó?"],
    ["f", "Selin", "Mein Zug hatte Verspätung, und ich habe den Anschlusszug verpasst.", "Mi tren tuvo demora y perdí el tren de conexión."],
    ["m", "Jan", "Hast du eine Bahncard? Dann bekommst du eine Erstattung.", "¿Tenés tarjeta de descuentos? Entonces te devuelven dinero."],
    ["f", "Selin", "Ja, ich habe sie. Ich muss nur die Fahrkarte aufheben.", "Sí, la tengo. Solo tengo que guardar el pasaje."],
    ["m", "Jan", "Und wie bist du dann hergekommen?", "¿Y entonces cómo viniste?"],
    ["f", "Selin", "Mit dem Schienenersatzverkehr. Ein Bus hat uns zur nächsten Station gebracht.", "Con el servicio de reemplazo. Un bus nos llevó a la estación siguiente."],
    ["m", "Jan", "Wie praktisch. Ich hätte Schwarzfahren probiert, so teuer ist der Bus.", "Qué práctico. Yo habría probado viajar sin boleto, tan caro es el bus."],
    ["f", "Selin", "Mach das lieber nicht. Die Strafgebühr ist hoch, und es gibt oft eine Kontrolle.", "Mejor no lo hagas. La multa es alta y hay seguido control."],
    ["m", "Jan", "Stimmt. Ich kaufe mir ein Deutschlandticket. Das ist günstiger.", "Es cierto. Me compro un abono nacional. Es más barato."],
    ["f", "Selin", "Gute Idee. Die App zeigt dir sogar die Fahrplanauskunft.", "Buena idea. La aplicación te muestra incluso la consulta de horarios."],
    ["m", "Jan", "Dann laden wir sie gleich runter und planen die Rückreise.", "Entonces la bajamos ya y planeamos el regreso."],
    ["f", "Selin", "Einverstanden. Aber zuerst brauche ich einen Kaffee.", "De acuerdo. Pero primero necesito un café."],
  ], [
    ch("¿Qué perdió Selin?", ["El tren de conexión", "Su maleta", "Su abono", "Su documento"], "«Anschlusszug verpasst»"),
    ch("¿Cómo llegó entonces?", ["Con el servicio de reemplazo en bus", "A pie", "En taxi", "En bici"], "«Schienenersatzverkehr»"),
    ch("¿Qué va a comprar Jan?", ["Un abono nacional", "Un auto", "Una bici", "Un pasaje de avión"], "«Deutschlandticket»"),
    ch("¿Qué necesita Selin primero?", ["Un café", "Un taxi", "Un mapa", "Un seguro"], "«einen Kaffee»"),
    tf("Jan recomienda viajar sin boleto.", false, "«Mach das lieber nicht»"),
    tf("Selin tiene una tarjeta de descuentos.", true, "«Ja, ich habe sie»"),
  ]),
  "kita-schule": listening("la primera reunión de padres", "Seguir una conversación larga sobre la escuela de los hijos.", "Después de la reunión", "Dos padres hablan después de una reunión", [
    ["f", "Marta", "Der Elternabend war lang, aber interessant, oder?", "La reunión de padres fue larga, pero interesante, ¿no?"],
    ["m", "Karl", "Ja. Der Klassenlehrer hat viel über die Klassenfahrt erzählt.", "Sí. El maestro de grado contó mucho de la excursión."],
    ["f", "Marta", "Sie dauert vier Tage und kostet zweihundert Euro. Ich finde das teuer.", "Dura cuatro días y cuesta doscientos euros. Me parece caro."],
    ["m", "Karl", "Der Elternbeirat sagte, man kann einen Zuschuss beantragen.", "El consejo de padres dijo que se puede pedir un subsidio."],
    ["f", "Marta", "Gut zu wissen. Und was ist mit dem Schulweg? Er ist an der Hauptstraße.", "Bueno saberlo. ¿Y qué pasa con el camino a la escuela? Está sobre la avenida."],
    ["m", "Karl", "Es gibt eine Ampel und einen Lotsen. Unsere Tochter geht mit Freunden.", "Hay un semáforo y un guía. Nuestra hija va con amigos."],
    ["f", "Marta", "Vergisst sie nicht wieder die Brotdose?", "¿No se vuelve a olvidar la lonchera?"],
    ["m", "Karl", "Doch, jeden zweiten Tag. Wir legen sie jetzt in den Schulranzen.", "Sí, un día por medio. Ahora la ponemos en la mochila escolar."],
    ["f", "Marta", "Und die Hausaufgabenbetreuung? Ist sie wirklich gut?", "¿Y el apoyo para las tareas? ¿Es realmente bueno?"],
    ["m", "Karl", "Ja, bis fünf Uhr. Danach holen wir sie ab.", "Sí, hasta las cinco. Después la pasamos a buscar."],
    ["f", "Marta", "Dann können wir beide arbeiten. Perfekt.", "Entonces los dos podemos trabajar. Perfecto."],
    ["m", "Karl", "Genau. Nur das Entschuldigungsschreiben dürfen wir nicht vergessen.", "Exacto. Solo no podemos olvidarnos de la nota de justificación."],
  ], [
    ch("¿Cuánto cuesta la excursión?", ["200 euros", "50 euros", "100 euros", "500 euros"], "«zweihundert Euro»"),
    ch("¿Cómo va la hija a la escuela?", ["Con amigos", "En bus", "En auto", "Sola en bici"], "«mit Freunden»"),
    ch("¿Hasta qué hora hay apoyo para las tareas?", ["Hasta las cinco", "Hasta las dos", "Hasta las nueve", "Hasta las doce"], "«bis fünf Uhr»"),
    ch("¿Qué no deben olvidar?", ["La nota de justificación", "El pasaporte", "El almuerzo", "El dinero"], "«Entschuldigungsschreiben»"),
    tf("La excursión dura un día.", false, "«vier Tage»"),
    tf("Se puede pedir un subsidio para la excursión.", true, "«Zuschuss beantragen»"),
  ]),
  nachbarschaft: listening("integrarse en el barrio", "Seguir una conversación larga sobre costumbres de barrio y de trabajo.", "Una invitación", "Dos vecinos conversan en la escalera", [
    ["f", "Hanna", "Hallo, Tarek! Kommst du am Freitag zum Stammtisch?", "¡Hola, Tarek! ¿Venís el viernes al Stammtisch?"],
    ["m", "Tarek", "Ich weiß nicht. Am Montag ist Feiertag, und ich überlege, einen Brückentag zu machen.", "No sé. El lunes es feriado y estoy pensando en tomarme un día puente."],
    ["f", "Hanna", "Dann hast du ein langes Wochenende. Fährst du weg?", "Entonces tenés un fin de semana largo. ¿Viajás?"],
    ["m", "Tarek", "Ja, mit einer Mitfahrgelegenheit nach Dresden. Ich war noch nie dort.", "Sí, en un viaje compartido a Dresde. Nunca estuve ahí."],
    ["f", "Hanna", "Schön! Aber denk dran: Diese Woche hast du Kehrwoche.", "¡Qué lindo! Pero acordate: esta semana te toca la limpieza del edificio."],
    ["m", "Tarek", "Oh, danke für die Erinnerung. Das mache ich noch heute.", "Ah, gracias por recordármelo. Lo hago hoy mismo."],
    ["f", "Hanna", "Und am Samstag ist der Flohmarkt. Ich suche einen Schreibtisch.", "Y el sábado es la feria de pulgas. Busco un escritorio."],
    ["m", "Tarek", "Da komme ich mit. Ich brauche eine Lampe.", "Voy con vos. Necesito una lámpara."],
    ["f", "Hanna", "Bist du eigentlich schon im Verein?", "Por cierto, ¿ya sos socio de la asociación?"],
    ["m", "Tarek", "Noch nicht. Aber die Nachbarschaftshilfe interessiert mich.", "Todavía no. Pero la ayuda entre vecinos me interesa."],
    ["f", "Hanna", "Dann sprich doch Frau Krause an. Sie leitet das Ganze.", "Entonces hablale a la señora Krause. Ella dirige todo."],
    ["m", "Tarek", "Mache ich. Bis Freitag!", "Lo hago. ¡Hasta el viernes!"],
  ], [
    ch("¿Adónde viaja Tarek?", ["A Dresde", "A Berlín", "A Viena", "A Colonia"], "«nach Dresden»"),
    ch("¿Qué le toca esta semana?", ["La limpieza del edificio", "La reunión de padres", "El control médico", "El examen"], "«Kehrwoche»"),
    ch("¿Qué busca Hanna en la feria?", ["Un escritorio", "Una lámpara", "Una bici", "Un libro"], "«einen Schreibtisch»"),
    ch("¿Quién dirige la ayuda entre vecinos?", ["Frau Krause", "Hanna", "Tarek", "El propietario"], "«Frau Krause … leitet»"),
    tf("Tarek ya es socio de la asociación.", false, "«Noch nicht»"),
    tf("El lunes es feriado.", true, "«Am Montag ist Feiertag»"),
  ]),
};

// ───────────────────────── Vocabulario temático
const T: Record<string, Lesson> = {
  "bank-post": thema("pagos y correo", "✉️", "Ampliar el vocabulario de pagos, seguros y correo.", ["Palabras que aparecen en cartas del banco y del correo: la zona postal, el aviso de entrega, la cuenta en rojo, el recibo de pago."], ["Pagos y correo."], [
    w("der Nachsendeauftrag", "el pedido de reenvío de correo", "📬", "Mit dem Nachsendeauftrag kommt die Post zur neuen Adresse.", "Con el pedido de reenvío el correo llega a la dirección nueva."),
    w("die Zustellung", "la entrega", "🚚", "Die Zustellung erfolgt morgen.", "La entrega es mañana."),
    w("die Benachrichtigung", "el aviso", "🔔", "Ich habe eine Benachrichtigung bekommen.", "Recibí un aviso."),
    w("die Postleitzahl", "el código postal", "🔢", "Wie lautet Ihre Postleitzahl?", "¿Cuál es su código postal?"),
    w("der Dispo", "el descubierto de la cuenta", "📉", "Mein Konto ist im Dispo.", "Mi cuenta está en descubierto."),
    w("der Überweisungsbeleg", "el comprobante de transferencia", "🧾", "Den Überweisungsbeleg drucke ich aus.", "El comprobante de transferencia lo imprimo."),
    w("die Rechtsschutzversicherung", "el seguro de protección jurídica", "⚖️", "Die Rechtsschutzversicherung zahlt den Anwalt.", "El seguro de protección jurídica paga al abogado."),
    w("die Versicherungsnummer", "el número de póliza", "🔖", "Bitte nennen Sie Ihre Versicherungsnummer.", "Indique su número de póliza, por favor."),
  ], [
    cz("Beim Umzug richte ich einen ___ ein.", "En la mudanza armo un pedido de reenvío de correo.", ["Nachsendeauftrag", "Überweisungsbeleg", "Dispo", "Postleitzahl"], "Nachsendeauftrag", "Para que el correo viaje a tu dirección nueva."),
    cz("Mein Konto ist im ___, ich muss einzahlen.", "Mi cuenta está en descubierto, tengo que depositar.", ["Dispo", "Beleg", "Zustellung", "Benachrichtigung"], "Dispo", "Un descubierto permitido por el banco."),
    cz("Ohne ___ kommt der Brief nicht an.", "Sin código postal la carta no llega.", ["Postleitzahl", "Rechtsschutzversicherung", "Dispo", "Versicherungsnummer"], "Postleitzahl", "Los números de la zona."),
    { kind: "build", es: "Indique su número de póliza", answer: "Nennen Sie bitte Ihre Versicherungsnummer", extra: ["nennt", "Postleitzahl", "Ihren"] },
    { kind: "write", es: "Decí que recibiste un aviso del correo.", references: ["Ich habe eine Benachrichtigung von der Post bekommen", "Ich habe eine Benachrichtigung von der Post erhalten"] },
  ], "Un cambio de dirección", "Una pareja prepara su mudanza", [
    ["f", "Frau Roth", "Hast du den Nachsendeauftrag schon eingerichtet?", "¿Ya armaste el pedido de reenvío?"],
    ["m", "Herr Neumann", "Noch nicht. Ich brauche die neue Postleitzahl.", "Todavía no. Necesito el código postal nuevo."],
    ["f", "Frau Roth", "Sie steht auf dem Mietvertrag. Die Zustellung beginnt dann nächste Woche.", "Está en el contrato de alquiler. La entrega empieza entonces la semana próxima."],
  ], [
    ch("¿Qué necesita Herr Neumann?", ["El código postal nuevo", "Un seguro", "Un auto", "Un celular"], "«die neue Postleitzahl»"),
    tf("La entrega empieza hoy.", false, "«nächste Woche»"),
    ch("¿Dónde está el código postal?", ["En el contrato de alquiler", "En el celular", "En el banco", "En la puerta"], "«steht auf dem Mietvertrag»"),
  ]),
  "verkehr-de": thema("tráfico y multas", "🚦", "Ampliar el vocabulario de tránsito, bicicletas y multas.", ["En Alemania el tránsito y la bicicleta tienen sus propias reglas. Estas palabras te sirven para entender carteles, multas y avisos."], ["Tránsito y bicicleta."], [
    w("das Lastenrad", "la bicicleta de carga", "🚲", "Mit dem Lastenrad bringt sie die Kinder zur Kita.", "Con la bicicleta de carga lleva a los chicos a la guardería."),
    w("die Fahrradwerkstatt", "el taller de bicicletas", "🔧", "In der Fahrradwerkstatt wechseln sie den Reifen.", "En el taller de bicicletas cambian el neumático."),
    w("der Radweg", "la ciclovía", "🚴", "Auf dem Radweg darf man nicht parken.", "En la ciclovía no se puede estacionar."),
    w("die Verwarnung", "la advertencia (con multa leve)", "⚠️", "Für das Falschparken gab es eine Verwarnung.", "Por estacionar mal hubo una advertencia con multa leve."),
    w("der Bußgeldbescheid", "la notificación de multa", "✉️", "Der Bußgeldbescheid kam heute mit der Post.", "La notificación de multa llegó hoy por correo."),
    w("die Winterreifen", "los neumáticos de invierno", "❄️", "Im Winter braucht man Winterreifen.", "En invierno se necesitan neumáticos de invierno."),
    w("die Fahrgemeinschaft", "el grupo que comparte auto", "🚙", "Wir fahren in einer Fahrgemeinschaft zur Arbeit.", "Vamos al trabajo en un auto compartido."),
    w("die Gepäckaufbewahrung", "la consigna de equipaje", "🧳", "Die Gepäckaufbewahrung ist am Bahnhof.", "La consigna de equipaje está en la estación."),
  ], [
    cz("Auf dem ___ darf kein Auto stehen.", "En la ciclovía no puede haber ningún auto.", ["Radweg", "Lastenrad", "Zebrastreifen", "Fahrgemeinschaft"], "Radweg", "«Rad» = bicicleta; «Weg» = camino."),
    cz("Im Winter brauche ich ___ für mein Auto.", "En invierno necesito neumáticos de invierno para mi auto.", ["Winterreifen", "Bußgeldbescheid", "Fahrradwerkstatt", "Gepäckaufbewahrung"], "Winterreifen", "Neumáticos especiales para el frío."),
    cz("Ich habe einen ___ in der Post gefunden.", "Encontré una notificación de multa en el correo.", ["Bußgeldbescheid", "Lastenrad", "Radweg", "Winterreifen"], "Bußgeldbescheid", "La carta oficial de la multa."),
    { kind: "build", es: "La consigna de equipaje está en la estación", answer: "Die Gepäckaufbewahrung ist am Bahnhof", extra: ["sind", "im", "Radweg"] },
    { kind: "write", es: "Decí que vas al trabajo en bicicleta.", references: ["Ich fahre mit dem Fahrrad zur Arbeit", "Ich fahre mit dem Rad zur Arbeit"] },
  ], "Una multa", "Dos colegas hablan de una multa", [
    ["m", "Herr Weber", "Ich habe einen Bußgeldbescheid bekommen. Vierzig Euro!", "Recibí una notificación de multa. ¡Cuarenta euros!"],
    ["f", "Frau Aydin", "Warum denn? Hast du auf dem Radweg geparkt?", "¿Por qué? ¿Estacionaste en la ciclovía?"],
    ["m", "Herr Weber", "Ja, nur kurz. Jetzt fahre ich lieber in einer Fahrgemeinschaft.", "Sí, solo un momento. Ahora prefiero viajar en auto compartido."],
  ], [
    ch("¿Cuánto es la multa?", ["40 euros", "4 euros", "140 euros", "400 euros"], "«Vierzig Euro»"),
    tf("Weber estacionó en la ciclovía.", true, "«auf dem Radweg geparkt»"),
    ch("¿Qué prefiere hacer ahora?", ["Viajar en auto compartido", "Ir a pie", "Comprar un auto", "Tomar un taxi"], "«in einer Fahrgemeinschaft»"),
  ]),
  "kita-schule": thema("escuelas y estudios", "🎓", "Ampliar el vocabulario de tipos de escuela y caminos de estudio.", ["El sistema escolar alemán tiene varios caminos después de la primaria. Conocer los nombres evita confusiones cuando hay que elegir."], ["Escuelas y caminos de estudio."], [
    w("die Gesamtschule", "la escuela integrada", "🏫", "Die Gesamtschule bietet mehrere Abschlüsse an.", "La escuela integrada ofrece varios títulos."),
    w("die Realschule", "la escuela de nivel medio", "🏫", "Nach der Realschule beginnt oft eine Ausbildung.", "Después de la escuela de nivel medio muchas veces empieza una formación profesional."),
    w("die Hauptschule", "la escuela básica secundaria", "🏫", "Die Hauptschule endet nach der neunten Klasse.", "La escuela básica secundaria termina después del noveno año."),
    w("das Gymnasium", "el colegio preuniversitario", "🏛️", "Das Gymnasium führt zum Abitur.", "El colegio preuniversitario lleva al Abitur."),
    w("das Abitur", "el bachillerato", "🎓", "Mit dem Abitur kann man studieren.", "Con el bachillerato se puede estudiar en la universidad."),
    w("die Schulpflicht", "la escolaridad obligatoria", "📚", "In Deutschland gilt die Schulpflicht.", "En Alemania rige la escolaridad obligatoria."),
    w("die Nachhilfe", "las clases particulares", "🧮", "Meine Tochter bekommt Nachhilfe in Mathe.", "Mi hija recibe clases particulares de matemática."),
    w("die Auszubildende", "la aprendiz (de formación profesional)", "🔧", "Die Auszubildende lernt im Betrieb und in der Schule.", "La aprendiz estudia en la empresa y en la escuela."),
  ], [
    cz("Wer studieren will, macht meistens das ___.", "Quien quiere estudiar en la universidad suele hacer el bachillerato.", ["Abitur", "Nachhilfe", "Schulpflicht", "Hauptschule"], "Abitur", "El examen final que habilita a la universidad."),
    cz("Mein Sohn braucht ___ in Englisch.", "Mi hijo necesita clases particulares de inglés.", ["Nachhilfe", "Schulpflicht", "Abitur", "Gesamtschule"], "Nachhilfe", "Una ayuda extra, normalmente paga."),
    cz("Das ___ führt direkt zum Abitur.", "El colegio preuniversitario lleva directamente al Abitur.", ["Gymnasium", "Hauptschule", "Nachhilfe", "Schulpflicht"], "Gymnasium", "Es el camino más corto a la universidad."),
    { kind: "build", es: "En Alemania hay escolaridad obligatoria", answer: "In Deutschland gibt es Schulpflicht", extra: ["Gymnasium", "geben", "den"] },
    { kind: "write", es: "Decí que tu hija va al colegio preuniversitario.", references: ["Meine Tochter geht aufs Gymnasium", "Meine Tochter geht auf das Gymnasium", "Meine Tochter besucht das Gymnasium"] },
  ], "Después de la primaria", "Dos padres hablan de la elección de escuela", [
    ["f", "Frau Braun", "Nach der Grundschule gibt es mehrere Wege. Wohin soll Max gehen?", "Después de la primaria hay varios caminos. ¿Adónde debería ir Max?"],
    ["m", "Herr Kuhn", "Er will studieren, also das Gymnasium. Dann macht er das Abitur.", "Quiere estudiar, entonces el colegio preuniversitario. Después hace el Abitur."],
    ["f", "Frau Braun", "Und wenn es schwer wird? Dann gibt es immer noch Nachhilfe.", "¿Y si se vuelve difícil? Siempre queda lo de las clases particulares."],
  ], [
    ch("¿Qué quiere hacer Max?", ["Estudiar", "Viajar", "Trabajar ya", "Descansar"], "«Er will studieren»"),
    tf("Si se pone difícil no hay ninguna ayuda.", false, "«gibt es immer noch Nachhilfe»"),
    ch("¿Qué examen hace al final?", ["El Abitur", "El TÜV", "El Attest", "El Entwerter"], "«das Abitur»"),
  ]),
  nachbarschaft: thema("Alemania cotidiana", "🇩🇪", "Ampliar el vocabulario de costumbres, ahorro y tiempo libre.", ["Palabras que los alemanes usan todo el tiempo pero no aparecen en un diccionario básico: la vuelta de domingo, la fiesta de patio, el nombre del vecino."], ["Costumbres y tiempo libre."], [
    w("der Sperrmülltag", "el día de recolección de voluminosos", "🛋️", "Am Sperrmülltag stehen alte Möbel auf der Straße.", "El día de recolección de voluminosos hay muebles viejos en la calle."),
    w("die Gartenlaube", "la casilla de jardín", "🏡", "In der Gartenlaube trinken wir Tee.", "En la casilla del jardín tomamos té."),
    w("das Stadtfest", "la fiesta de la ciudad", "🎪", "Das Stadtfest ist jedes Jahr im Juli.", "La fiesta de la ciudad es todos los años en julio."),
    w("die Fußgängerzone", "la zona peatonal", "🚶", "In der Fußgängerzone gibt es viele Cafés.", "En la zona peatonal hay muchos cafés."),
    w("der Wochenmarkt", "el mercado semanal", "🥕", "Auf dem Wochenmarkt kaufe ich Gemüse.", "En el mercado semanal compro verduras."),
    w("die Anwohnerversammlung", "la asamblea de vecinos", "📣", "Bei der Anwohnerversammlung geht es um den Lärm.", "En la asamblea de vecinos se habla del ruido."),
    w("der Sonntagsspaziergang", "el paseo de domingo", "🚶‍♀️", "Der Sonntagsspaziergang gehört zur Familie.", "El paseo de domingo es parte de la familia."),
    w("das Vereinsheim", "la sede del club", "🏠", "Im Vereinsheim feiern wir den Sieg.", "En la sede del club festejamos la victoria."),
  ], [
    cz("In der ___ darf kein Auto fahren.", "En la zona peatonal no puede circular ningún auto.", ["Fußgängerzone", "Gartenlaube", "Stadtfest", "Wochenmarkt"], "Fußgängerzone", "«Fußgänger» = peatón."),
    cz("Jeden Samstag gehe ich auf den ___.", "Todos los sábados voy al mercado semanal.", ["Wochenmarkt", "Sonntagsspaziergang", "Vereinsheim", "Stadtfest"], "Wochenmarkt", "Un mercado con puestos una vez por semana."),
    cz("Bei der ___ geht es um den Lärm im Viertel.", "En la asamblea de vecinos se habla del ruido en el barrio.", ["Anwohnerversammlung", "Gartenlaube", "Fußgängerzone", "Sperrmülltag"], "Anwohnerversammlung", "Una reunión de los que viven en la zona."),
    { kind: "build", es: "El paseo de domingo es una tradición", answer: "Der Sonntagsspaziergang ist eine Tradition", extra: ["sind", "Wochenmarkt", "ein"] },
    { kind: "write", es: "Decí que la fiesta de la ciudad es en julio.", references: ["Das Stadtfest ist im Juli", "Das Stadtfest findet im Juli statt"] },
  ], "Un domingo típico", "Dos amigos planean el domingo", [
    ["f", "Frau Köhler", "Gehen wir am Sonntag zum Stadtfest?", "¿Vamos el domingo a la fiesta de la ciudad?"],
    ["m", "Herr Said", "Gern. Danach machen wir den Sonntagsspaziergang durch die Fußgängerzone.", "Con gusto. Después hacemos el paseo de domingo por la zona peatonal."],
    ["f", "Frau Köhler", "Und am Samstag kaufen wir auf dem Wochenmarkt ein.", "Y el sábado compramos en el mercado semanal."],
  ], [
    ch("¿Adónde van el domingo?", ["A la fiesta de la ciudad", "Al banco", "A la escuela", "Al hospital"], "«zum Stadtfest»"),
    tf("El sábado compran en el mercado semanal.", true, "«auf dem Wochenmarkt»"),
    ch("¿Dónde hacen el paseo?", ["En la zona peatonal", "En el sótano", "En el auto", "En la escuela"], "«durch die Fußgängerzone»"),
  ]),
};

const F = {
  "bank-post": { prompt: "Contá cómo abrirías una cuenta en Alemania o qué pasó la última vez que retiraste un paquete: qué documentos, qué dijeron y qué costó.", focus: ["Girokonto, Girocard o Dauerauftrag", "Abholschein, Paketstation o Sendungsverfolgung", "Haftpflichtversicherung o Selbstbehalt"], minSentences: 4 },
  "verkehr-de": { prompt: "Describí cómo te movés en una ciudad o cómo te moverías en Alemania: qué boleto usás, qué pasó en un control o qué tren tomás.", focus: ["Deutschlandticket, Monatskarte o Fahrkartenkontrolle", "Parkschein, TÜV o Kfz-Zulassung", "Bahncard, Anschlusszug o Verspätung"], minSentences: 4 },
  "kita-schule": { prompt: "Contá cómo sería la escuela o la guardería de un hijo (real o imaginario) en Alemania: qué tipo de escuela, qué papeles y qué reunión.", focus: ["Krippe, Kita o Ganztagsschule", "Einschulung, Schulanmeldung o Elternabend", "Klassenlehrer, Klassenfahrt o Entschuldigungsschreiben"], minSentences: 4 },
  nachbarschaft: { prompt: "Contá cómo te integrarías en un barrio alemán: qué asociación, qué feria y qué costumbres de trabajo.", focus: ["Verein, Stammtisch o Flohmarkt", "Kehrwoche o Nachbarschaftshilfe", "Brückentag, Gleitzeit o Betriebsausflug"], minSentences: 4 },
};

export const PACK_LEBEN_2: Pack = { units: U, readings: R, practice: P, long: L, thematic: T, free: F };
