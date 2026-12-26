# DankeDonkey: documento de diseño

App web para aprender alemán desde cero (A1), en español rioplatense, con práctica oral corregida fonema por fonema y corrección de gramática y semántica con IA.

## 1. Decisiones tomadas

| Tema | Decisión | Por qué |
|---|---|---|
| Pronunciación | **Azure AI Speech: Pronunciation Assessment** | Puntúa precisión, fluidez, completitud y prosodia, y además cada palabra y fonema. El reconocimiento de voz del navegador solo transcribe. |
| Voz de salida | Azure TTS neural (`de-DE-KatjaNeural`), con la voz del navegador como respaldo | Voz natural; modo lento con SSML (`prosody rate`). |
| Gramática, semántica y conversación | **Claude API** (por defecto `claude-haiku-5-5`, configurable con `CLAUDE_MODEL`) con salida estructurada (Zod) | Explica en español a nivel A1, acepta respuestas alternativas válidas y detecta errores de sentido, no solo de forma. |
| Usuarios | Uno solo; progreso en `localStorage` | Lo más simple para empezar. Migrar a Supabase después no cambia la UI (ver §9). |
| Dónde corre | Vercel, usada desde el celular | Sin PC. La app publicada exige un `ACCESS_CODE` para que nadie más gaste los créditos de Claude y Azure. |
| Stack | Next.js 16 (App Router) + TypeScript, CSS propio | El backend mínimo (rutas API) protege las claves; todo vive en un solo proyecto. |

## 2. Arquitectura

```
Navegador (React)                               Servidor Next.js (rutas API)
───────────────────                             ────────────────────────────
Lección / Repaso / Charla
  │ TTS + micrófono ── SDK Azure Speech ──┐
  │                                       │ token 10 min
  ├─ POST /api/speech-token ──────────────┴──► cambia AZURE_SPEECH_KEY por un token
  ├─ POST /api/correct  {consigna, modelos, respuesta} ──► Claude → {veredicto, errores[], corregida, feedback}
  └─ POST /api/chat     {unidad, historial}             ──► Claude → {corrección, respuesta_de, respuesta_es, sugerencias}
localStorage: XP, racha, lecciones, cajas de repaso, logros
```

- **Las claves nunca llegan al navegador.** Azure entrega un token de corta duración. Claude solo se llama desde el servidor.
- **Sincronización:** el progreso se guarda en Upstash Redis por `/api/sync`, con clave derivada del código de acceso (sin cuentas). El cliente baja y fusiona al abrir (`lib/merge.ts`) y sube 3 s después de cada cambio. Nunca sube antes de bajar ni sube un progreso vacío, y el servidor rechaza con 409 una escritura hecha sobre una versión vieja; el cliente fusiona y reintenta. Lo que solo crece (XP, lecciones, logros, errores) se une; gemas y ajustes los decide la copia más nueva.
- **Acceso:** `proxy.ts` (el antiguo middleware de Next) exige una cookie derivada de `ACCESS_CODE` en todas las páginas y rutas API. Publicada sin ese código, las rutas API responden 503. En local se puede omitir.
- **Camino rápido sin IA:** si la respuesta escrita coincide con una respuesta modelo (sin contar mayúsculas ni puntuación), no se llama a Claude. Dictados, opción múltiple y armado de frases se corrigen localmente.
- **Degradación:** sin Azure, el audio usa la voz del navegador y los ejercicios de hablar se pueden saltear. Sin Claude, la traducción se corrige localmente contra las respuestas modelo.

## 3. Método pedagógico

1. **Input antes que output:** cada palabra entra con una tarjeta (emoji, audio, traducción y una nota de gramática o pronunciación), seguida de reconocimiento (opción múltiple) y después producción (armar, escribir, hablar).
2. **Errores útiles:** un ejercicio fallado vuelve al final de la lección una vez. La precisión cuenta solo el primer intento.
3. **Repaso espaciado (Leitner):** al terminar una lección, su vocabulario entra en la caja 1. Si acertás, sube de caja (intervalos de 1, 3, 7, 16, 35, 80 y 180 días; si te acordás con retraso, el intervalo se alarga hasta el doble); si fallás, baja dos cajas (a la 1 si fallaste 4 veces o más) y se repasa hoy. Lo más atrasado va primero. Tras una pausa larga, «Repartir» deja 25 palabras para hoy y reparte el resto, 25 por día. La lógica vive en `lib/srs.ts` (pura, con pruebas) y la fusión entre dispositivos conserva por palabra la copia repasada más recientemente.
4. **Gramática implícita:** la regla aparece en la tarjeta y en la corrección cuando hace falta (p. ej. `einen` con masculinos en acusativo), no como clase teórica.
5. **Habla desde el día 1:** cada lección tiene 2 o 3 ejercicios orales, con 70/100 como mínimo para aprobar y consejos específicos para hispanohablantes (ü, ö, ch, r, z, w, v…).
6. **Uso real:** cada unidad termina en una charla de rol con un personaje (Lena en Berlín, Max en Múnich, Herr Huber en Viena), que corrige cada turno y sugiere respuestas.

## 4. Tipos de ejercicio

| Tipo | Habilidad | Corrección |
|---|---|---|
| Tarjeta nueva | Input | – |
| Opción múltiple (de↔es) | Reconocimiento | Local |
| ¿Qué escuchaste? | Comprensión auditiva | Local |
| Armar la frase (fichas) | Orden de palabras | Local |
| Dictado | Audio → ortografía | Local, tolerante (ae/oe/ue, 1-2 letras) |
| Traducción libre | Producción escrita | Claude: gramática, artículo/género, orden, vocabulario, ortografía y significado |
| Decilo en voz alta | Pronunciación | Azure: puntaje total y por palabra y fonema, más consejos |
| Charla de rol | Interacción | Claude (gramática y sentido en contexto) + Azure en modo libre |
| Pregunta con explicación | Gramática dirigida | Local (en las lecciones de gramática está escrita a mano; en «Mis errores» la genera Claude) |
| Completar la frase | Gramática en contexto (formas confundibles) | Local |
| Lectura | Comprensión de un texto escrito (con audio y traducción) | Local: opción múltiple, verdadero/falso y dato leído |
| Escucha larga | Comprensión de un diálogo de 4 a 6 líneas con dos voces | Local: opción múltiple, verdadero/falso y dato oído (número, precio, hora) |
| Tarjeta de regla | Gramática explícita | – (se lee y se pasa con «Entendido») |

## 5. Gamificación

Pensada para el celular, con un diseño de juego tipo Duolingo (mecánicas propias, mascota propia). La app se llama **DankeDonkey** (de «danke» y «donkey», burro en inglés).

- **Logo:** burro de perfil en línea azul marino, con la bandera alemana en una oreja. Completo, con el nombre, en la entrada (`public/icons/burro-logo.png`); solo el burro en los íconos, la barra superior y la pestaña (`burro-*.png`, `app/icon.png`, `app/apple-icon.png`). Dentro de la app, `Mascot.tsx` es el mismo burro en versión animada.
- **Camino de lecciones:** nodos en zigzag por unidad, con globo «EMPEZAR» en la lección actual, estrellas en las completadas y candados. Tocar un nodo abre una tarjeta con el objetivo, para no entrar por error.
- **Mascota Donki**, un burrito dibujado en SVG con el estilo del logo (de perfil, trazo azul marino, la bandera en una oreja): cambia de cara y de orejas según el momento (contento, festejando, triste, pensando, dormido), parpadea y mueve las orejas. Acompaña la lección actual en el camino.
- **Corazones:** 5 por lección. Cada error resta uno. Sin corazones se ofrece reintentar la lección: no se pierden XP ni progreso (sin castigo real).
- **Racha de aciertos:** bonus de XP por combo y cartel de «¡Racha de N!» con sonido que sube de tono.
- **Sonido y vibración:** efectos sintetizados con Web Audio (sin archivos) y `navigator.vibrate`. Se pueden apagar en Perfil.
- **Pantalla final:** estrellas que aparecen una a una, contadores animados (XP, precisión, gemas), confeti, aviso de racha de días y de subida de nivel.
- **XP y nivel:** 10 por acierto más bonus de combo (+2 por acierto seguido, hasta +10), 5 por «casi», +5 por pronunciación de 90 o más, +20 por lección y +10 si fue perfecta. Nivel = `floor(sqrt(XP/25)) + 1`.
- **Gemas 💎:** +10 por lección (+5 si fue perfecta) y por cada misión cobrada.
- **Misiones diarias:** ganar 40 XP, completar 1 lección y acertar 15 ejercicios. Al cobrar las tres se abre un cofre con +20 gemas.
- **Racha de días y congelador 🧊:** el congelador cuesta 50 gemas (máximo 2) y salva la racha si falta un solo día.
- **Meta diaria** configurable (20, 50 o 100 XP), anillo en la barra superior y gráfico de la semana en Perfil.
- **Logros:** primera lección, lección perfecta, racha de 3 y 7 días, pronunciación de 90 o más, primera charla, unidad completa.
- **Retomar a la mitad:** el avance de una lección se guarda en el dispositivo al pasar de ejercicio; al volver ofrece «Retomar donde quedé» o empezar de nuevo (vale 7 días).
- **Frase del día** con audio, camino con puntitos, banners de unidad con progreso, «+XP» flotante y animaciones de entrada.
- **Instalable (PWA):** manifiesto e íconos; se agrega a la pantalla de inicio y abre a pantalla completa.

## 5b. Estructura de una lección y resumen de lo aprendido

Cada lección se arma en `buildLessonSession` (`lib/session.ts`) y ahora dura unos 37 pasos de media (antes, 23), de lo más guiado a lo menos guiado:

1. **Explicación previa** (`explain`): qué vas a aprender, en qué se diferencia del español (`Lesson.intro`, de `lib/content/intros.ts`), la lista de palabras y las reglas que vienen.
2. **Palabras nuevas** (`intro`): artículo en color según el género (der azul, die rojo, das verde), género y plural, **frase de ejemplo** con audio (`Vocab.example`, de `lib/content/examples.ts`) y nota. Se intercalan con reconocimiento.
3. **A practicar**: los ejercicios de la lección, más cada palabra otra vez y de otras formas: escuchar, escribirla de memoria (con su artículo), dictado y decirla en voz alta.
4. **Escucha o lectura** con preguntas.
5. **Mini examen** (3 a 8 preguntas sin ayudas): palabras en las dos direcciones, escucha, escritura y preguntas de gramática que se reservaron y no aparecieron antes. Se informa el resultado al final.
6. **Resumen: «Lo que aprendiste»** (`components/LessonRecap.tsx`): meta de la lección, explicación, puntos para recordar (`Lesson.summary`), todas las palabras con artículo, traducción, ejemplo y nota, reglas de gramática con sus tablas, el diálogo con traducción y el texto de lectura. Aparece en la pantalla final, se puede reabrir desde la lección en el camino («Ver lo que aprendí», ruta `/resumen/<unidad>/<lección>`) y alimenta el **Glosario** general (`/glosario`), que lista lo ya visto por unidad y se puede buscar.

Tareas de contenido: las frases de ejemplo (`lib/content/examples.ts`) y las explicaciones previas con puntos para recordar (`intros.ts`, `intros-a2.ts`, `intros-b1.ts`, `intros-b2.ts`) están escritas para **todas las unidades, de A1 a B2**: cada lección (también las lecturas y las prácticas extra) empieza con su explicación y cada palabra que no es una oración completa trae su frase de ejemplo. Las frases de ejemplo pasan por la misma prueba de vocabulario que los diálogos (solo palabras enseñadas, glosadas o nombres propios). Las lecturas y prácticas extra se arman al final de `lib/curriculum.ts`, y recién después se les asignan ejemplos e intros.

## 6. Currículo

A1 (14 unidades), A2 (9), B1 (11) y B2 (8). A1:

14 unidades de A1 (las 8 primeras con 3 lecciones y charla de rol; de la 9 en adelante, con escucha larga y gramática):

1. **¡Hallo!**: saludos, presentarse (`heißen`, `kommen aus`, du/Sie), «¿cómo andás?».
2. **Números**: 1-10, la edad (`Ich bin … Jahre alt`; en alemán se *es* de una edad).
3. **En el café**: sustantivos con artículo (der/die/das), pedir (`Ich möchte einen/ein/eine`), pagar.
4. **La familia**: vocabulario, `mein/meine`, `haben` con `einen/eine/keine`.
5. **¿Qué hacés?**: presente regular (ich/du/er/wir/ihr), `gern`, `sein` y `haben`.
6. **Días y horas**: días, la hora (`halb vier`), planes y el verbo en segundo lugar.
7. **En el mercado**: 11-100, cantidades, precios.
8. **Mi día**: rutina, verbos separables (`aufstehen`, `einkaufen`), `zuerst/dann/danach`.

9. **Aussprache** (`lib/content/aussprache.ts`, va después de «Mi día»): los sonidos que el español no tiene. 4 lecciones: ä/ö/ü, ch/sch/sp/st, z/w/v/j y r/-er/ie/ei/eu. Cada una trae palabras con la pista de cómo suenan, **pares mínimos** (ejercicio `pair`: «¿cuál escuchaste?», p. ej. Wein / fein), preguntas sobre el sonido y frases para decir (las evalúa Azure), más una charla con Frau Lang. Desde acá la numeración de las unidades está corrida en +1 respecto de las primeras versiones del documento.
10. **La casa**: ambientes, muebles, describir (`groß`, `klein`, `neu`…), buscar departamento y alquiler, y una lección de gramática sobre el plural.

11. **La ciudad**: lugares y «Es gibt», preguntar el camino, transporte y gramática del dativo (mit, zu, in; zum/zur/im).
12. **Comida y gustos**: comidas, gern/mögen/kein, restaurante y gramática de los verbos que cambian la vocal (essen, nehmen, sprechen, fahren…).
13. **Poder, deber, querer**: können, müssen, wollen, frases de supervivencia («Wie bitte?», «langsamer») y gramática de los modales.
14. **El pasado**: Perfekt con haben (regulares e irregulares) y con sein, `war`, y gramática del participio.
15. **Preparación para el examen**: meses, cumpleaños con ordinales, formularios y deletreo (con el nombre de las letras), anuncios de estación y repaso de casos, orden de la oración y negación.

**Rampa de dificultad (suavizado de los saltos).** Se midió por unidad el vocabulario nuevo, las palabras por frase y por diálogo, y la carga de gramática. Los saltos más duros eran: la unidad 9 (primera con escucha larga y gramática, 30 palabras), A1→A2 (unidad 15), la unidad 18 (aparece `weil`) y A2→B1 (unidades 24 y 26). Se suavizaron así:
- **Diálogos cortos (3 a 6 líneas) en las unidades 1 a 8** (`lib/content/a1-dialogues.ts`), con solo lo enseñado hasta cada lección: la escucha larga se introduce de a poco.
- **Lecturas opcionales** (`lib/content/readings.ts`): una lección «bonus» al final de cada unidad desde la 9. Trae un texto con audio y traducción, 2 a 4 palabras nuevas con tarjeta (entran al repaso espaciado), ejercicios de completar y preguntas de comprensión. No bloquea el avance (`Lesson.bonus`, fuera de `LESSON_ORDER`; se abre al terminar la lección anterior de su unidad).
- **Completar la frase**: ejercicio nuevo. Cada lección con «armar la frase» genera hasta 2 automáticamente: se tapa la palabra que más se parece a un distractor (den/dem, ist/wird…), que es el error típico. Las lecturas traen los suyos escritos a mano.
- **Ayudas en la escucha larga**: «💡 Palabras clave» (vocabulario de la lección que aparece en el diálogo), «👁 Ver el texto» (para leer si cuesta), y 🔊 en cada línea al revelar el texto.
- Los diálogos de arranque de A2 (unidad 15) y B1 (unidad 24) se acortaron a 6 líneas.

Cada unidad nueva sigue este formato: 3 a 4 lecciones de vocabulario, **cada una con una escucha larga**, una **lección de gramática** y la charla de rol. Las unidades 1 a 8 todavía no tienen escucha larga ni lección de gramática.

Con esto A1 queda completo: 14 unidades, 51 lecciones y unas 300 palabras.

**A2** (`Unit.level = "A2"`, en `lib/content/a2-part*.ts`): el camino muestra un cartel «Nivel A2» y el kicker de cada unidad dice el nivel. Los diálogos son más largos (hasta 8 líneas) y cada unidad tiene una lección de gramática. Las llamadas a Claude (corrección, charla, práctica) usan el nivel de la unidad (`lib/level.ts`).

16. **Contar el pasado**: disculparse y dar razones (konnte, musste, wollte, war, hatte), vor/seit/früher, años (1990, 2016), estudios; gramática del pasado corto.
17. **Cuerpo y salud**: partes del cuerpo y `weh tun`, el médico, verbos reflexivos; gramática de reflexivos e imperativo (du/ihr/Sie).
18. **Ropa y compras**: ropa, colores, talles y opinión; gramática de la terminación de los adjetivos.

19. **Razones y opiniones**: weil/denn/deshalb, dass, wenn y frecuencia (immer, oft, manchmal, nie); gramática del verbo al final.
20. **Regalos y dativo**: mir/dir/ihm/ihr/uns, helfen/gefallen, regalar con meiner/meinem, fiestas e invitaciones; gramática de los pronombres y verbos con dativo.
21. **Dónde y adónde**: auf, unter, neben, vor, hinter, zwischen, an, in; stehen/stellen, liegen/legen, hängen; gramática de ¿dónde? (dativo) y ¿adónde? (acusativo).
22. **Comparar y viajar**: comparativo y superlativo (als, so… wie, am liebsten), el clima y el hotel.
23. **Trabajo y planes**: profesiones, buscar trabajo, futuro con `werden`, `dürfen`/`sollen` y `würde gern`.
24. **Preparación para el examen A2**: teléfono, correos y cartas, acordar una cita y un repaso general (dónde va el verbo, casos y preposiciones).

**B1** (`Unit.level = "B1"`, en `lib/content/b1-part*.ts`): el cartel de nivel y las llamadas a Claude ya lo reconocen. Estructuras más complejas y diálogos de hasta 8 líneas. En el contenido B1 se cuida la coherencia de las reglas: p. ej. `um… zu` con el mismo sujeto y `damit` con sujetos distintos.

25. **Contar una historia**: Präteritum regular e irregular; als/wenn/während/bevor/nachdem y el Plusquamperfekt.
26. **Deseos y consejos**: Konjunktiv II (hätte, wäre, würde, könnte, solltest), consejos y pedidos corteses.
27. **Describir con relativos**: oraciones de relativo (sujeto, objeto, dativo, con preposición), «was» y «jemand, der».
28. **La voz pasiva**: Passiv de presente y pasado, con modales, y estados con sein + participio (carteles).

29. **Contrastes y metas**: `obwohl`/`trotzdem`, `um… zu` y `damit`, el infinitivo con `zu` (`ohne… zu`, `statt… zu`).
30. **Posesión y causas**: el genitivo y `wessen`, `wegen`/`trotz`/`statt`/`während` + genitivo, y las terminaciones de los adjetivos en dativo y genitivo.
31. **Opinar y argumentar**: dar y defender una opinión, `einerseits… andererseits`, `zwar… aber`, `außerdem`, y preguntas indirectas con `ob`.
32. **Preparación para el examen B1**: reclamos, carta formal, resumir un texto y repaso de B1. En el camino va al final de B1 (después de las unidades 33 a 35, en `lib/content/b1-part5.ts`); conserva su id `pruefung-b1`.
33. **Verbos con preposición** (`praeposition-verben`): warten auf, denken an, sich freuen auf/über, sich interessieren für, träumen von, teilnehmen an, abhängen von…; preguntar y responder con `worauf / darauf`, `auf wen`, y `darauf, dass / zu`.
34. **Si hubiera…** (`konjunktiv-vergangenheit`): Konjunktiv II del pasado (`hätte / wäre` + participio), condiciones que no se dieron, lamentos y reproches (`du hättest… sollen`).
35. **Conectores** (`konnektoren`): `falls`, `je… desto`, `entweder… oder`, `weder… noch`, `indem`, `sodass` / `so… dass`, `daher`, `sondern` frente a `aber`, `sowohl… als auch`, `nicht nur… sondern auch`, `dagegen`.

**B2** (`Unit.level = "B2"`, en `lib/content/b2-part*.ts`): el cartel de nivel y las llamadas a Claude lo reconocen (`lib/level.ts`). Mismo formato que B1 (3 lecciones de vocabulario con escucha, una de gramática, charla de rol, lectura y práctica extra), con textos más formales y abstractos.

36. **Discurso indirecto** (`indirekte-rede`): Konjunktiv I (`er sei`, `sie habe`, `er komme`, `es gebe`), cuándo pasa al Konjunktiv II (`sie hätten`), tiempos, preguntas con `ob` y pedidos con `solle` / `bitten… zu`, y fórmulas de periodismo (`laut`, `angeblich`, `es heißt`).
37. **Participios como adjetivos** (`partizipien`): Partizip I (`das lachende Kind`), Partizip II (`das gekaufte Auto`) y participios ampliados (`das von meinem Vater gekaufte Auto`).
38. **Lenguaje formal** (`nominalstil`): nominalización (`-ung`, infinitivo sustantivado), combinaciones verbo + sustantivo (`eine Entscheidung treffen`, `zur Verfügung stehen`) y preposiciones con genitivo (`aufgrund`, `infolge`, `angesichts`, `mithilfe`, `im Rahmen`).
39. **Pasiva avanzada** (`passiv-plus`): la pasiva en todos los tiempos (`ist gebaut worden`), pasiva sin sujeto y con dativo (`Mir wurde geholfen`) y alternativas (`man`, `sich lassen`, `sein + zu`, `-bar`).

40. **Conectores avanzados** (`konnektoren-b2`): condiciones (`sofern`, `solange`, `es sei denn`, `vorausgesetzt, dass`, `je nachdem`), causa y consecuencia (`da`, `zumal`, `nämlich`, `folglich`, `somit`, `infolgedessen`) y contraste (`wohingegen`, `dennoch`, `allerdings`, `jedoch`, `immerhin`, `hingegen`), con su efecto sobre el orden del verbo.
41. **Texto de opinión** (`meinungstext`): introducción, argumentos con ejemplos, `dafür / dagegen spricht`, objeciones (`man könnte einwenden`, `zwar… doch`) y conclusión (`abschließend lässt sich sagen`), y el Konjunktiv II para suavizar.
42. **Registro y estilo** (`register`): carta o correo formal (`hiermit`, `anbei`, `ich wäre Ihnen dankbar, wenn…`), partículas del habla (`doch`, `mal`, `ja`, `halt`, `eben`, `denn`) y expresiones cotidianas (`die Daumen drücken`, `das kommt darauf an`, `ich verstehe nur Bahnhof`).
43. **Preparación para el examen B2** (`pruefung-b2`): presentar un tema, describir una gráfica (`steigen`, `sinken`, `der Anteil`, `um… Prozent`), carta del lector y repaso de B2.

**C1** (`Unit.level = "C1"`, en `lib/content/c1-part1.ts` a `c1-part6.ts`): 14 unidades, ordenadas de lo más cercano a B2 a lo más abstracto (`C1_ORDER` en `lib/curriculum.ts`). Cada una tiene 2 o 3 lecciones con escucha larga, una de gramática, charla de rol, lectura (`readings-c1.ts`) y práctica extra (`practice-c1.ts`) con producción libre. Las frases de vocabulario son oraciones completas, así que casi no hay ejemplos por palabra (solo en las lecturas). La unidad 44 es un **puente**: textos más largos (diálogos de 8 líneas) y vocabulario abstracto con la gramática de B2.

44. **Puente a C1** (`bruecke-c1`): sociedad, trabajo y clima con pasiva con modal, Konjunktiv I y II, `sich lassen` y conectores que enlazan ideas (`dadurch`, `demnach`).
45. **Lenguaje académico** (`akademisch`): `zufolge`, `gemäß`, `anhand`, `hinsichtlich`, `bezüglich`, `anlässlich`, `mittels`; `demnach`, `mithin`, `insofern… als`; `belegen`, `darlegen`, `hinweisen auf`.
46. **Concesiones y matices** (`konzessiv`): `obgleich`, `wenngleich`, `auch wenn`, `selbst wenn` + Konjunktiv II, `so sehr… auch`, `gleichwohl`, `nichtsdestotrotz`, `zwar… doch`, `mag… aber`.
47. **Irrealidad** (`irrealis`): `als ob` / `als` + Konjunktiv II, deseos irreales (`Wenn ich nur…`, `Hätte ich doch…`), `beinahe`, `ohne dass`, `anstatt dass`.
48. **Relativos avanzados** (`relativ-plus`): `dessen` / `deren`, `wer` / `was` / `wo`, el relativo de toda la oración, relativo con preposición y genitivo.
49. **Formación de palabras** (`wortbildung`): sufijos de sustantivos con su género (`-keit`, `-heit`, `-ung`, `-schaft`, `-tum`), de adjetivos (`-bar`, `-los`, `-voll`, `-reich`, `-sam`) y prefijos de verbos (`ver-`, `zer-`, `ent-`, `miss-`).
50. **Locuciones verbales** (`funktionsverben`): `in Betracht ziehen`, `zur Sprache bringen`, `unter Beweis stellen`, `Stellung beziehen`, `in Kraft treten`, `in Angriff nehmen`.
51. **Suposiciones** (`vermutung`): modales subjetivos (`muss`, `dürfte`, `kann nicht`, `soll`, `will`), infinitivo perfecto y adverbios (`wohl`, `offenbar`, `anscheinend`).
52. **Expresiones idiomáticas** (`redewendungen-c1`): `auf der Hand liegen`, `den Nagel auf den Kopf treffen`, `ins Wasser fallen`, `Glück im Unglück`, `ein Kinderspiel`, `Ende gut, alles gut`.
53. **Debatir con matices** (`diskussion-c1`): fórmulas para señalar, reconocer, rechazar y matizar (`Zugegeben`, `Dem muss ich widersprechen`, `Ich stimme dem nur bedingt zu`) y para ordenar un argumento.
54. **Resumir y analizar textos** (`textanalyse`): `behandeln`, `eine These vertreten`, `sich stützen auf`, `gegliedert in`; adjetivos de valoración (`schlüssig`, `einseitig`, `sachlich`).
55. **Medios de comunicación** (`medien-c1`): prensa, noticias falsas, redes; `mehr… als` + oración, `gelten als`, `sich (genitivo) bewusst sein`, `es besteht die Gefahr, dass…`.
56. **Tecnología y datos** (`technik-c1`): IA, ética y protección de datos; `sein / bleiben + zu + infinitivo`, `ein Recht darauf, zu…`, `hängt davon ab, ob`.
57. **Preparación para el examen C1** (`pruefung-c1`): presentar un tema, ensayo argumentativo, correspondencia formal y repaso de C1. Va al final de C1.

**Escuchas largas (B1 a C1)** (`lib/content/long-listening.ts`): 17 lecciones extra («bonus», id `escucha-larga`) con un diálogo de 14 a 16 líneas y 7 preguntas (opción múltiple, verdadero/falso y datos oídos como números u horas). Van al final de unidades de B1 (`erzaehlen`, `passiv`, `meinung`, `konjunktiv-vergangenheit`, `relativ`, `konnektoren`), de B2 (`indirekte-rede`, `nominalstil`, `meinungstext`, `register`, `konnektoren-b2`) y de C1 (`diskussion-c1`, `bruecke-c1`, `konzessiv`, `medien-c1`, `technik-c1`, `pruefung-c1`), después de la práctica. Usan solo palabras ya enseñadas o de `GLOSS`; la prueba permite 12 a 20 líneas para estas lecciones (el resto, 3 a 8).

Con esto el currículo tiene 61 unidades (14 de A1 más la de pronunciación, 9 de A2, 11 de B1, 10 de B2 y 14 de C1, más dos de pronunciación avanzada: una en A2 y otra en B1), unas 270 lecciones del camino principal más 34 lecturas opcionales y 28 prácticas extra de A2 a B2, unas 160 escuchas largas y unas 1.000 palabras. B2 queda completo en lo básico; lo que sigue serían unidades de C1 o más práctica y escuchas más largas.

**Vocabulario temático (B2 y C1)** (`lib/content/thematic.ts`): 33 lecciones extra («bonus», id `wortschatz`) que suman campo léxico a unidades que son sobre todo de estructura. Cada una trae 12 o 13 palabras con frase de ejemplo, 8 ejercicios (completar, falsos amigos, armar, escribir, decir, dictado) y un diálogo de 8 líneas con 4 preguntas. En B2: salud y sistema médico (`partizipien`), derecho, contratos y alquiler (`nominalstil`), economía y empresas (`passiv-plus`), medio ambiente y energía (`konnektoren-b2`). En C1: historia alemana del siglo XX (`irrealis`), medicina: diagnóstico y tratamiento (`vermutung`), política y elecciones (`diskussion-c1`), finanzas personales (`funktionsverben`). Una segunda tanda de 6 lecciones más cortas (10 palabras, 6 ejercicios, diálogo de 6 líneas) cubre educación (`indirekte-rede`), vivienda y mudanza (`meinungstext`), trámites (`register`) y viajes (`pruefung-b2`) en B2, y arte y cultura (`relativ-plus`) y ciencia (`wortbildung`) en C1; con esto todo B2 tiene lección temática. Una tercera tanda, con el mismo formato corto, cubre en C1 sociedad y migración (`bruecke-c1`), psicología y bienestar (`akademisch`), trabajo y derechos laborales (`konzessiv`), sentimientos y carácter (`redewendungen-c1`), delito e investigación (`textanalyse`) y deporte (`pruefung-c1`); y una cuarta tanda cierra C1 con publicidad y consumo (`medien-c1`) y vida digital cotidiana (`technik-c1`), que eligen ángulos distintos de los que ya tratan esas unidades. Con esto las 22 lecciones temáticas cubren todo B2 y C1. B1 tiene sus propias 11 lecciones, aún más cortas (8 palabras, 5 ejercicios, diálogo de 5 líneas) y con temas cotidianos: infancia y escuela, pasatiempos, familia, servicios de la ciudad, mascotas, fiestas, comida, naturaleza, accidentes, reparaciones en casa y oficina (`THEMATIC_B1` en `lib/content/thematic.ts`). Los diálogos están escritos en registro hablado (partículas, ironía, réplicas cortas) en vez de pregunta y respuesta; es el modelo para los diálogos nuevos. La explicación previa y el resumen van en el mismo archivo, no en `intros*.ts`.

**Simulacros de examen** (`/exam`, `lib/content/exams.ts`, `components/ExamRunner.tsx`, `lib/examhistory.ts`): pruebas con el formato de un examen de A2, B1, B2 o C1 —comprensión lectora, auditiva y expresión escrita— y textos propios, no materiales oficiales. No usan el reproductor de lecciones: no hay corazones, ayudas ni traducción, las respuestas se corrigen recién al final y cada audio se puede escuchar dos veces (con voz sintética). La escritura se corrige con `/api/free` al nivel del simulacro; si la IA no responde, el total cuenta solo lectura y escucha. El resultado trae el puntaje por parte, una lectura aproximada del nivel (referencia de aprobación: 60 %) y las preguntas falladas con la respuesta correcta. El historial se guarda solo en el dispositivo (`localStorage`, sin sincronizar) y completar un simulacro da 30 XP. Hay 14 simulacros (2 de A1 y 3 por nivel de A2 a C1; A1: 7 a 8 preguntas de lectura y 5 de escucha; A2: 8 a 10 preguntas de lectura y 5 a 6 de escucha; B1: 10 a 11 y 6; B2: 11 y 6; C1: 12 y 6; una consigna de escritura cada uno); la prueba valida que las preguntas estén bien armadas. **Sin evaluar todavía:** la expresión oral, que no tiene puntaje automático.

**Biblioteca de lecturas** (`/library`, `lib/content/library.ts`): textos graduados de A1 a C1, independientes del currículo, cada uno con traducción párrafo a párrafo y 5 preguntas (opción múltiple, verdadero/falso y datos leídos). Se leen y se responden con el mismo reproductor de lecciones (`readq`); terminarlos da XP y estrellas, y se guardan como `library/<id>`. Para sumar un texto basta una entrada nueva en `LIBRARY`; la prueba valida la traducción, las preguntas y el largo mínimo según el nivel. Hay 8 textos (2 de A2, 3 de B1 y 3 de B2). Se entra desde Repaso.

**Entrenador de vocabulario** (`/words`, `lib/content/core-vocab.ts`, `buildCoreSession` en `lib/session.ts`): palabras de uso muy frecuente que el currículo no enseña como palabra suelta, escritas como líneas `alemán|español|ejemplo|traducción` y estudiadas en orden, de a 10. Cada sesión muestra cada palabra con su ejemplo, un reconocimiento cada dos y, al final, escuchar y escribir cada una; al terminar entran al repaso espaciado (`learnWords` en `lib/progress.ts`) sin cambiar el formato del progreso: una palabra está «aprendida» si tiene entrada en `srs`. Las del entrenador se repasan entre ellas (`unitId: "core"`), así las opciones no mezclan palabras sueltas con frases del currículo. La prueba exige que no se repitan, que no estén ya enseñadas y que el ejemplo use la palabra. Hay 2.121 palabras. Una línea `## A1`, `## A2`, `## B1` o `## B2` fija el nivel de las que siguen (`level` en cada entrada), y las tandas se ordenan por nivel; el informe `npm run report` mide la cobertura contra una referencia aproximada de vocabulario acumulado. Sigue faltando sobre todo B2. Es el hueco más grande para llegar a B2: la app enseña unas 1.800 palabras distintas y leer con soltura pide 4.000 o 5.000.

**Corrección de la producción libre:** antes de llamar a Claude, `lib/freecheck.ts` revisa el texto sin IA: frena si parece escrito en español, si hay frases repetidas o si son demasiado cortas, y avisa descuidos de forma (mayúscula inicial, punto final, «¿» y «¡»). Claude recibe además la cantidad de frases pedidas, marca como «incorrect» un texto que no responde a la consigna y devuelve en `missingFocus` qué estructuras faltaron, para decirlo con precisión. Si la IA no está disponible (sin clave, tope alcanzado o error), el ejercicio ofrece una autoevaluación: se tildan las estructuras usadas y cuenta como «casi», en vez de solo poder saltearlo.

**Diálogos de B1 a C1 reescritos:** los 137 diálogos de B1, B2 y C1 (lecciones, prácticas y escuchas largas) se reescribieron en registro hablado: situaciones concretas, réplicas cortas, partículas y humor, en vez de la lista de frases del vocabulario en forma de pregunta y respuesta. Conservan la estructura que practica cada lección y traen preguntas de comprensión nuevas. Las palabras que no estaban enseñadas se sumaron a `GLOSS`. Después se reescribieron con el mismo criterio los 36 diálogos de A2, con 6 líneas y 3 preguntas cada uno y sin pasar de la gramática de A2. Los de A1 no se tocaron.

**Práctica extra (A2 y B1)** (`lib/content/practice-a2.ts`, `practice-b1.ts`): una lección opcional («bonus», 🎯) al final de cada una de las unidades de A2, B1 y B2, después de la lectura. No enseña vocabulario nuevo, repasa lo de la unidad con frases nuevas: 3 «completar la frase» y una pregunta de «¿cuál es correcta?», un «armar la frase», 2 o 3 **producciones escritas en situaciones** («decile a la vendedora que…», con varias respuestas válidas), una frase para decir en voz alta y una **escucha nueva** de 6 líneas con 4 preguntas. Se abre al terminar la última lección principal de la unidad (`BONUS_PREV` ya no encadena las bonus entre sí). Se agrega al camino con el mismo mecanismo que las lecturas.

El contenido vive en `lib/curriculum.ts` y `lib/content/`. Agregar una lección es agregar datos, no código.

**Escucha larga** (`Lesson.dialogue`, `components/Dialogue.tsx`): un diálogo de 4 a 6 líneas con dos voces (Katja y Conrad). Cada pregunta es un ejercicio calificado (corazones, XP y registro de errores como «comprensión auditiva»); el texto y la traducción aparecen recién al responder. `speakDialogue` (`lib/speech.ts`) reproduce línea por línea y prepara la siguiente mientras suena la actual, de a una por vez para no saturar el plan gratuito de Azure; cada línea pasa por el caché de audio. **Lección de gramática** (`Lesson.grammar`): tarjetas de regla con tabla y ejemplos con audio, y después ejercicios escritos a mano. Las pruebas de `tests/content.test.ts` validan todo el contenido (opciones, fichas, respuestas, largo de los diálogos).

## 7. Costos (uso personal, 1 hora diaria o menos)

Lo único que se paga es Claude. Azure Speech (en el plan gratuito F0) y Vercel (plan Hobby) deberían costar USD 0. Las cifras de abajo son **estimaciones**, no mediciones con la API real.

| Modelo (`CLAUDE_MODEL`) | Por hora | Por mes |
|---|---|---|
| `claude-haiku-5-5` (por defecto) | ~USD 0,013 | menos de USD 1 |
| `claude-sonnet-5-5` | ~USD 0,25 | ~USD 8 |
| `claude-opus-5-5` | ~USD 0,50 | ~USD 15 (hasta ~USD 35 en el peor caso) |

Supuestos por hora: 3 lecciones, 8 correcciones que requieren IA, 25 turnos de charla y 1 práctica personalizada. La charla es ~75 % del gasto. Lo más incierto es cuántos tokens de razonamiento usa el modelo, porque también se cobran.

**Cómo se controla el gasto:**
1. **Haiku por defecto**, que es unas 40 veces más barato que Opus.
2. **Saldo prepago sin recarga automática** en la consola de Claude: es el único tope que no se puede pasar.
3. **Límite diario de usos de IA** (por defecto 60) y **tope mensual en dólares** (por defecto USD 3), configurables en Perfil. Todas las llamadas pasan por `lib/ai.ts`, que los aplica antes de pedirle nada al servidor. Si se llega a un tope, las traducciones se corrigen sin IA y la charla y la práctica personalizada se pausan.
4. **Contador de gasto** en Perfil: el servidor devuelve los tokens de cada respuesta y `lib/pricing.ts` los convierte a dólares con precios de lista. Es una estimación; la cifra real está en la consola de Claude.

**Desglose por servicio:** Perfil → «¿En qué se gasta?» muestra, para el mes, los usos y el costo de cada función de Claude (corrección, charla, práctica), los caracteres de voz y los minutos de micrófono de Azure contra su cuota gratuita, y que los sonidos y Vercel no cuestan. Lo de Azure fuera de la cuota se estima con precios aproximados que no pude confirmar.

**Azure (plan gratuito F0):** el uso previsto es de 2 a 3 horas de micrófono por mes (el plan incluye 5) y ~105.000 caracteres de voz por mes (incluye 500.000). La evaluación de pronunciación básica se factura como reconocimiento de voz estándar, así que descuenta de las mismas 5 horas gratis (esto surge de la documentación de Microsoft según una búsqueda; no pude abrir la página original). Azure cobra aparte los complementos «enhanced» (prosodia, gramática, vocabulario, tema); la app no los pide. Con el plan F0 no debería haber cargos: al agotarse la cuota, Azure rechaza las llamadas hasta el mes siguiente. Verificalo en la página de precios de Azure.

## 8. Errores y práctica dirigida

Cada error de una lección, del repaso o de una charla se guarda en el navegador (máximo 150) con su categoría: gramática, artículo/género, orden de palabras, vocabulario, ortografía, significado, pronunciación o comprensión auditiva. En «Mis errores» se ven agrupados por categoría y hay dos formas de practicarlos:

- **Repetir lo que fallé:** vuelve a mostrar los ejercicios, sin IA, y acertar uno lo marca como resuelto. Si el error no tiene el ejercicio original guardado (errores de la charla o secundarios), se arma uno con lo registrado: una pregunta «¿cuál es la forma correcta?», un dictado o una frase para decir en voz alta. Cada error también se puede descartar a mano con «✓ Ya lo sé».
- **Práctica personalizada:** `/api/practice` le manda a Claude los errores recientes y el vocabulario ya estudiado. Claude detecta uno o dos patrones y arma 3 ejercicios de cada tipo (armar frase, traducir y pregunta con explicación) con frases nuevas. Si se termina con 80 % o más de acierto, los errores enviados se marcan como resueltos.

- **Repaso mezclado** (`/mixed`, `buildMixedSession` en `lib/session.ts`): 15 ejercicios al azar de las unidades con lecciones hechas, tomados en ronda (uno por unidad) para que ninguna domine. Usa los ejercicios escritos de cada lección (armar, completar, elegir, escribir, dictado, pares mínimos y hasta 2 de hablar), «completar la frase» automáticos y palabras sueltas. No usa IA ni la producción libre. Se entra desde Repaso y se activa con 2 unidades o más.

Además, cada lección incluye hasta 2 palabras vencidas de lecciones anteriores, y una palabra que fallás en una lección vuelve a la caja 1 del repaso espaciado (en el repaso baja dos cajas).

**Reconocer y producir** (`lib/srs.ts`, `lib/session.ts`): en las cajas 1 y 2 el repaso pide reconocer (elegir, escuchar); desde la caja 3 (`RECOGNIZE_MAX`) pide escribir la palabra o decirla de memoria viendo solo el español. Un acierto de elegir no pasa de la caja 3. Un «casi» o un acierto después de ver la respuesta no sube ni baja (`holdItem`).

## 9. Auditoría y próximos pasos

Última auditoría: revisión del código, pruebas de seguridad con peticiones reales, validación automática del contenido (24 lecciones, 141 palabras, sin duplicados que vuelvan ambiguas las opciones) y capturas en claro y oscuro. Pruebas automáticas con `npm test` (comparación de texto y precios).

**Micrófono:** `lib/speech.ts` pide el permiso dentro del toque (antes de cualquier espera de red) y le da a Azure el audio ya capturado (`fromStreamInput`). **Grabación rápida** (activa por defecto, se apaga en Perfil): `lib/capture.ts` captura el audio con un AudioWorklet, lo pasa a PCM de 16 kHz (`lib/pcm.ts`) y `lib/vad.ts` detecta cuándo dejaste de hablar (700 ms de silencio); en ese momento se le cierra el flujo a Azure, que responde enseguida en vez de esperar su propio silencio. También se puede terminar tocando ✓. Si el navegador no soporta AudioWorklet se usa el modo compatible, con los silencios de Azure reducidos. El tiempo de audio que se mide para la cuota gratuita es exacto en modo rápido (bytes enviados). Perfil → «Probar el micrófono» revisa paso a paso (https, permiso, acceso, nivel de sonido y reconocimiento de Azure) para diagnosticar fallas desde el propio celular.

**Estructura completa en A1 y A2:** `lib/content/practice-a1.ts` suma una práctica extra (bonus) a las unidades 1 a 15 de A1 (Mi día, La casa, La ciudad, Comida y gustos, Poder deber querer, El pasado y la preparación del examen), con escucha nueva, completar la frase, traducciones, frases para decir y una consigna de producción libre corregida por Claude (`FREE_PROMPTS_A1`, que se suma a `FREE_PROMPTS`). `lib/content/long-listening-a2.ts` agrega una escucha larga (12 a 13 líneas y 6 preguntas) a cada una de las 9 unidades de A2 (infancia, consulta médica, comprar una campera, llegar tarde, elegir un regalo, amoblar un cuarto, reservar un hotel, entrevista de trabajo y fijar una cita). Las explicaciones previas están en `intros.ts`. `lib/content/thematic-a2.ts` suma además una lección de vocabulario temático (bonus `wortschatz`) a cada unidad de A2: vida y biografía, la farmacia, de compras, sentimientos, fiestas, la casa y el edificio, viajar, la oficina y correo, banco y trámites; cada una con 8 palabras con ejemplo, ejercicios y un diálogo con 3 preguntas. Las palabras que ya estaban en el entrenador se movieron a estas lecciones. `practice-a1.ts` cubre ya las unidades 1 a 15 de A1 (salvo la de pronunciación), y `lib/content/long-listening-a1.ts` suma una escucha larga (12 líneas y 6 preguntas) a las unidades 9 a 15: ver un departamento, preguntar el camino, pedir en un restaurante, organizar un fin de semana, contar la semana y dar datos personales. Con esto A1, A2, B1, B2 y C1 tienen la misma estructura de unidad (lecciones, lectura, práctica con producción libre y escucha larga), y el vocabulario temático empieza en A2.

**Mi nivel** (`/progreso`, `lib/levelprogress.ts`): una pantalla que mide, para cada nivel de A1 a C1, qué parte de lo que la app ofrece en él completaste: lecciones del camino, palabras aprendidas (las que están en el repaso espaciado), lectura y escucha (palabras y minutos de las lecciones completadas, la biblioteca y la escucha libre), mejor resultado de simulacro y promedio de escritura y oral con rúbrica. Un nivel se da por completo con ocho condiciones: el camino entero, la meta de palabras (`WORD_GOAL`), 70 % de la lectura y de la escucha del camino más la biblioteca (lo hecho en temas también suma), repaso sostenido, dos simulacros con 70 % o más, y tres consignas de escritura y tres de oral con 12/20 de promedio. Es una función pura (`levelStats`) con pruebas en `tests/levelprogress.test.ts`. Se entra desde Perfil y desde los atajos del inicio.

**Pronunciación II y III** (`lib/content/aussprache2.ts`, explicaciones en `intros-aussprache.ts`): dos unidades que siguen a la de sonidos básicos. «Aussprache II» (A2, después de la última unidad de A2): vocal larga y corta con pares mínimos (Miete/Mitte, Ofen/offen), el final de sílaba (b, d, g = p, t, k) con los grupos «pf» y «kn», y el acento de la palabra (separables, compuestos, prefijos y terminaciones). «Aussprache III» (B1, antes del examen B1): la melodía de la oración (preguntas, listas, contrastes), las sílabas débiles (-e, -en, -er) y las pausas entre palabras. Cada lección trae pares mínimos o preguntas, frases para decir con Azure, dictado y escritura. Azure evalúa la pronunciación, pero la melodía no se puntúa: la parte de entonación se practica y se explica.

**Gramática de B2 (unidades 41 y 42):** `lib/content/b2-part5.ts` suma «Orden de las palabras» (dativo y acusativo con pronombres, tiempo-causa-modo-lugar y «nicht», el primer lugar de la oración) e «Infinitivo y futuro» (brauchen/scheinen/pflegen/drohen/versprechen + zu, um/ohne/statt… zu frente a damit/ohne dass, futuro I y II). Cada una tiene 3 lecciones, una de reglas con 12 ejercicios, charla de rol y explicaciones previas en `intros-b2.ts`; no tienen lecciones bonus. Se insertan en el camino antes de «Registro y estilo».

**Práctica ampliada (A1–B2, todo desde la pantalla de Repaso):**
- **Test de nivel** (`/nivel`, `lib/content/placement.ts`): 75 preguntas de opción múltiple (15 por nivel: 12 de gramática y vocabulario y 3 de escucha, en los puestos 3, 6 y 9). Las de escucha reproducen una frase con la voz sintética y se elige qué significa (hasta 3 reproducciones; hay un botón para saltearlas si no se oye). Cada nivel se cierra apenas se aprueba (10 aciertos) o ya no se puede aprobar (6 errores), y si la escucha sale muy por debajo el resultado lo avisa. La prueba se corta al primer nivel desaprobado; recomienda por dónde empezar. `skipBefore` marca como hechas (1 estrella, sin XP ni gemas) las lecciones anteriores y `undoSkip` lo deshace mientras no se hayan rehecho. No mide expresión.
- **Escritura con rúbrica** (`/schreiben`, `lib/content/writing.ts`, `app/api/rubric`): 24 consignas (A1–C1) con tipo de texto, registro (du/Sie), puntos de contenido, largo y pista. Claude puntúa de 0 a 5 consigna, estructura, vocabulario y gramática, devuelve los puntos que faltaron, los errores y el texto corregido. Historial en `lib/writinghistory.ts` (solo en el dispositivo).
- **Expresión oral** (`/sprechen`, `lib/content/speaking.ts`, `assessSpeech` en `lib/speech.ts`): 20 monólogos (A1–C1). Reconocimiento continuo con Azure y evaluación de pronunciación sin guion; se corta con ✓, con 6 s de silencio o al llegar al tope, y si Azure no cierra la sesión en 15 s se sigue con lo reconocido. El contenido se puntúa con `/api/rubric` (`spoken: true`, que no penaliza puntuación ni ortografía de la transcripción).
- **Escucha libre** (`/hoeren`, `lib/content/listening.ts`): 4 monólogos y 4 conversaciones de tres voces (A2–C1) (`f`, `m` y la tercera `f2`/`m2`: Amala y Killian). El reproductor de diálogos de toda la app tiene velocidad lenta (🐢), normal (▶) y rápida (⚡, +15 %, `SpeakSpeed`).
- **Parte oral del simulacro:** tras la escritura, `ExamRunner` propone una consigna oral del nivel (`SPEAKING`, fija por simulacro), la graba con `assessSpeech` y la puntúa con `/api/rubric`. El puntaje oral es 70 % contenido (rúbrica sobre 20) y 30 % voz (promedio de fluidez y precisión de Azure), entra en el total y se guarda en el historial (`sprechen`). Se puede entregar sin ella.
- **«No me acuerdo»:** en los ejercicios de escribir, dictado y armar la frase, un botón muestra la respuesta sin pasar por la corrección (`GiveUp` en `components/Exercises.tsx`, `gaveUp` en `Outcome`). Cuenta como error (el ejercicio vuelve al final y queda en «Mis errores») pero no resta un corazón.
- **Informe de pronunciación** (`components/PronunciationReport.tsx`): cada palabra es un botón que la reproduce sola; la lista «Para practicar» suma 🔊 y 🐢 (lento), el puntaje y los sonidos más flojos. Con la frase de referencia (`reference`, en los ejercicios de decir), `alignWords` (`lib/text.ts`) compara lo que reconoció Azure con lo que había que decir y muestra tachado lo que escuchó y en verde lo que correspondía, o qué palabra faltó o sobró.
- **Escucharte:** en la grabación rápida (la de por defecto) `assessPronunciation` y `assessSpeech` juntan el audio y lo devuelven como WAV en `audio` (`pcmToWav`, `lib/pcm.ts`). El informe ofrece «▶ Escuchá tu voz» y «🔊 Escuchá el modelo» para comparar. El audio vive solo en memoria mientras ves el informe: no se guarda ni se envía a ningún lado. En el modo compatible no hay audio propio.
- **Nota sobre opciones:** en los datos de la biblioteca y de la escucha libre la respuesta correcta va primera; las pantallas mezclan las opciones al armar los pasos. Quien agregue una pantalla nueva que muestre esas preguntas tiene que mezclarlas también (`shuffle` de `lib/text.ts`).

**Pendiente, por prioridad:**
1. **Probar con claves y un celular real.** Nada de Claude ni de Azure se probó contra los servicios reales. Hay que verificar en particular:
   - Qué devuelve Azure para alemán: no pude confirmar que `de-DE` soporte puntaje por fonema (alfabeto IPA) ni evaluación de prosodia. Si no los soporta, el detalle por sonido queda vacío y los consejos se eligen por las letras de la palabra.
   - Que el audio se reproduzca solo al abrir un ejercicio en iPhone. Safari puede bloquear audio que no nace de un toque.
2. ~~Guardar el progreso fuera del celular.~~ Hecho (ver §2): sincronización con Upstash Redis. Falta probarla con un Upstash real; hasta ahora se probó con un servicio falso. Limitaciones conocidas: «Borrar progreso» en un dispositivo no borra la copia de otro que ya la tiene, y dos dispositivos usados a la vez pueden perder las gemas del que guardó primero.
3. ~~Guardar el audio ya generado.~~ Hecho: `lib/audiocache.ts` guarda en IndexedDB el MP3 de cada frase (voz + velocidad + texto, hasta 400 clips). Una frase repetida no gasta caracteres de Azure ni espera. Cambio de comportamiento: ahora el audio empieza cuando Azure terminó de sintetizar la frase completa (antes se reproducía en streaming); en frases cortas es imperceptible, pero conviene confirmarlo en el celular.
4. ~~Limitar los intentos de `/login`.~~ Hecho (`lib/ratelimit.ts`): 8 fallos cada 15 minutos por IP y 40 por hora en total devuelven 429. Usa Upstash si está conectado; si no, la memoria de cada instancia de Vercel, que no se comparte y se reinicia, así que es un freno parcial hasta activar la nube. El tope global también puede bloquearte a vos durante una hora si alguien insiste. Igual conviene un código largo.
5. **Más lecciones de gramática explícita** (casos, preposiciones, modales). El test de nivel ya existe (`/nivel`, §9 «Práctica ampliada»); falta una versión con escucha.
6. **Ajustar el umbral de pronunciación** (hoy 70/100) con uso real: puede ser demasiado exigente para un principiante.
7. ~~Accesibilidad.~~ Hecho en lo básico: el texto alemán de tarjetas, fichas y ejemplos lleva `lang="de"`, y la corrección se anuncia con `aria-live`. Falta revisar el contraste y el uso con lector de pantalla de punta a punta.
8. ~~Integración continua.~~ `.github/workflows/ci.yml` corre tipos, pruebas y `build` en cada push.

## 10. Auditoría del contenido

- **Resolución de punta a punta:** el bot `scripts/solve-lessons.mjs` (`npm run bot`) recorre las lecciones por la interfaz con un navegador de tamaño de celular, respondiendo cada ejercicio con la respuesta del currículo. Lee del propio navegador la cola de pasos que la app guarda para «retomar donde quedé», así sabe la respuesta de cada paso, incluidos los de escuchar (opción múltiple y dictado) y los de decir en voz alta (los saltea). Comprueba que se llega a la pantalla final sin perder ningún corazón y que aparecen el mini examen y el resumen «Lo que aprendiste». No es parte de `npm test`: necesita la app corriendo y Playwright (`npm i -D playwright` y `npx playwright install chromium`). Uso: `npm run bot` (una lección por unidad), `-- --practice`, `-- --unit <id>`, `-- --lesson <unidad/lección>` o `-- --all`.
- **Vocabulario enseñado antes de usarse:** `tests/content.test.ts` exige que toda palabra de un diálogo o de un ejercicio escrito (dictado, hablar, armar, traducir) esté enseñada antes (vocabulario, notas con alemán entre «», tablas de gramática), figure en el glosario `lib/gloss.ts` (se muestra al revelar el diálogo) o sea un nombre propio. Los adjetivos con terminación y los números compuestos se aceptan por regla.
- **Órdenes de palabras válidos:** los ejercicios de armar frases admiten los órdenes alternativos más naturales (`alts`), por ejemplo «Gestern habe ich gekocht» e «Ich habe gestern gekocht».
- **Revisión del alemán:** se leyó todo el texto alemán de las 27 unidades buscando errores de forma, de caso y de naturalidad; se corrigieron `steht ein Regal und ein Tisch` (→ `stehen`) y un pedido poco natural de la unidad 9.
- **Relectura de A2 y B1 (17 unidades):** se volvió a leer todo el alemán de A2 y B1 (vocabulario y notas, tablas de gramática, ejercicios, diálogos, lecturas y prompts de charla) buscando errores de forma, caso, orden del verbo y naturalidad. No se encontró ningún error claro. Detalles dudosos que quedaron anotados: «Doch! Das darf gemacht werden» (unidad 27, más natural sería «Das ist erlaubt»); «Er sagte, dass ich im Bett bleiben soll» (unidad 24, mezcla presente con Präteritum, aceptable en el habla); y que la regla de adjetivos de A2 dice «-e / -en» sin mencionar aún el dativo, que se ve en la unidad 29.
- **Práctica extra:** las 20 lecciones pasan `npm test` (palabras enseñadas o glosadas, opciones, fichas) y el bot las resuelve de punta a punta por la interfaz sin perder corazones. Las respuestas escritas se probaron con la corrección local (sin Claude).
- **Auditoría de las unidades 32 a 42 y de las 28 prácticas (revisión propia):** se encontró y corrigió lo siguiente. (1) **82 ejercicios de práctica repetían frases ya vistas en la unidad** (completar, armar, escribir y hablar), contra lo que decía este documento: se reemplazaron por frases nuevas y un chequeo automático confirma que ya no hay repeticiones. (2) **Distractores que también eran válidos** (p. ej. «käme» o «ist» en el discurso indirecto, «soll» con «man», «kann» con «sich lösen»): se cambiaron los distractores o se aclaró el enunciado (por ejemplo «(Konjunktiv I)»). (3) La regla del Konjunktiv I decía que coincide con el presente en «ich/wir/sie», sin avisar que «sein» es la excepción. (4) Dos frases poco naturales: «Im Fall, dass…» (ahora «Im Falle eines Regens») y «Man spricht ja Deutsch in der Anleitung» (ahora «Die Anleitung ist ja auf Deutsch geschrieben»). (5) Las respuestas «verdadero/falso» están sesgadas: 107 falsas contra 73 verdaderas; no se tocó.
- **Auditoría de las unidades 1 a 31 (revisión propia):** se releyó todo el alemán de A1 (unidades 1 a 14) y se revisaron los distractores de todos los quizzes y «completar» de A1, A2 y B1 (unos 270). No se encontraron errores de alemán en A1. Se corrigieron 13 distractores que también eran válidos o que dejaban dudas sobre el sentido pedido (por ejemplo `Weil` en «___ ich Zeit habe, koche ich gern», `sollst` en un consejo con «du», `am` en «Ich bin ___ Park», `Passt's`), se agregaron aclaraciones como «(si)» o «(aunque)» donde la oración sola admitía dos conjunciones, y se reescribió un saludo poco natural («Tschüss! Guten Tag!»).
- **Límites de esta auditoría:** las pruebas y el bot verifican que el contenido es coherente y resoluble; la corrección del alemán depende de las relecturas descritas arriba.


## Camino y temas

- **Camino** (`lib/trunk.ts`, `TRUNK`): 83 unidades con toda la gramática, la pronunciación, lo básico para arreglarse y los exámenes. Es lo único que se abre en fila (`LESSON_ORDER`).
- **Temas** (`/temas`, `components/Topics.tsx`): las demás unidades, por nivel y por interés. Se abren todos juntos al terminar la unidad de `TOPIC_GATE` de su nivel. Dentro de un tema, las lecciones van en orden (`TOPIC_PREV`).
- Lo ya hecho nunca se cierra, y quien venía por el camino largo sigue en la próxima lección del camino corto (lo comprueba `tests/plan.test.ts`).
- Una unidad nueva va en `TRUNK` o en una categoría de `TOPIC_CATEGORIES`; si falta, falla el test.

## Plan de hoy y modo sin conexión

- **Mi meta** (`/meta`, `lib/goal.ts`): 20, 40 (por defecto) o 60 minutos por día, que cambian el largo del plan. `StudyTimer` mide el estudio real (`progress.study`, segundos por día): pantalla de estudio, visible y con actividad en los últimos 90 s. Proyecta los meses hasta cada nivel con horas aproximadas (A1 100, A2 200, B1 400, B2 600, C1 800), con la meta y con el promedio real. También guarda una fecha de examen y las charlas con personas (`lessons["persona/<fecha>"]`).
- **Mi voz** (`/voz`, `lib/recordings.ts`): un minuto por mes con la misma consigna. El audio queda solo en el dispositivo.
- **Repaso a medida** (`lib/checkpoint.ts`, `reviewQuota`): la meta diaria es lo vencido, con tope de 30 palabras, en tandas de 20. Con más de 45 en un día, el tope sube a 40 y el plan no propone lección nueva (se puede abrir igual). Las que fallás vuelven pero no alargan la meta. En el repaso y la práctica no hay corazones.
- **Control** (`/control`): cada 15 lecciones hechas, unos 15 ejercicios de lecciones de hace dos semanas o más, casi todos de producir. Ese día va en lugar de la lección. Lo fallado vuelve al plan y al repaso. Se guarda en `lessons["control/<n>"]`.
- **Alemán real** (`/echt`, `lib/content/echt.ts`): una vez por semana, desde la octava lección, un programa externo por nivel y una producción escrita corregida. Se guarda en `lessons["echt/<fecha>"]`. Los videos enlazan a búsquedas para que no se rompan.
- **Avisos** (Perfil): junta ejercicios y turnos de charla marcados, notas propias y los errores de la IA, que se anotan solos.
- **Hoy** (`components/Today.tsx`): entre 30 y 40 minutos. Todos los días: repaso (si hay palabras vencidas), errores de días anteriores (si hay, hasta 6) y la próxima lección. Rotan cada cuatro días escribir, leer, hablar en monólogo y escuchar. Hay charla corta todos los días menos el del monólogo. Los pasos se marcan en `progress.daily.did` (`markDid`), que viaja con la sincronización y se reinicia cada día.
- **Errores en el plan** (`lib/replay.ts`, `plannedMistakes`): entran los de días anteriores, primero los más viejos. Las palabras sueltas no, porque ya vuelven en el repaso. `/practice?plan=1` abre directo los ejercicios; acertar uno lo resuelve.
- **Charla del día** (`lib/chatplan.ts`): rota entre las últimas 10 unidades empezadas y propone hasta 4 palabras cortas en repaso. El servidor le pide a Claude que lleve la escena hacia ellas y que informe cuáles se usaron bien (`used_targets`, con un control mínimo contra lo que escribió el alumno). Si la palabra estaba vencida, cuenta como repaso. Se completa con 4 respuestas.
- **Sin conexión** (`public/sw.js` + `components/OfflineManager.tsx`): service worker que guarda los archivos estáticos (primero la copia) y las páginas (primero la red; sin red, la última copia). Una vez por día, y solo en producción, precarga las pantallas principales y las próximas 6 lecciones. `/api/*` nunca se guarda: la IA y la voz de Azure necesitan internet, y un aviso lo indica. Para invalidar copias viejas, subí `VERSION` en `sw.js`.

## Copia de seguridad

En `/perfil`: «Guardar archivo» descarga un `.json` con el progreso y los historiales de simulacros y de escritura/oral; «Cargar archivo» (o pegar el texto) lo restaura. Restaurar **fusiona** por defecto con lo que hay en el dispositivo (`mergeProgress`; los historiales se unen por consigna y fecha), así no se pierde nada de ninguno de los dos lados; la casilla «Reemplazar todo» reemplaza en lugar de fusionar. El perfil muestra cuántos días pasaron desde la última copia, y «Hoy» avisa si pasaron 14 días o más sin guardar una y la nube no está activa.

## Avisos de ejercicios, versión de datos, patrones y generadores

- **Avisos** (`addReport` en `lib/progress.ts`): notas sueltas desde `/perfil`, turnos marcados en la charla y errores de la IA (hasta 300, sin duplicar); viajan con el progreso y la nube. En `/perfil` se copian como texto para corregirlos en lote. Los ejercicios no tienen botón de reporte: quien está aprendiendo no puede saber si el contenido está mal, así que eso lo cubren los tests y la revisión.
- **Versión del formato** (`lib/migrate.ts`, `SCHEMA_VERSION`): el progreso guarda su versión; al cargar o restaurar se migra paso a paso. Datos de una versión más nueva no se tocan. Para cambiar el formato: subir la versión, agregar el paso en `MIGRATIONS` y sumar una copia de ejemplo en `tests/fixtures/` (hoy `progress-v1.json`, probada en `tests/migrate.test.ts`).
- **Errores que se repiten** (`lib/patterns.ts`, en `/practice`): sin IA, detecta la misma confusión (p. ej. «dem» por «den», 3 veces o más) o una categoría que concentra el 35 % de los errores, y deja practicarlos.
- **Generadores de contenido** (`tools/generators/`, con su README): los scripts y las especificaciones con que se armaron las tandas de B2; son de un solo uso, sirven de plantilla.
