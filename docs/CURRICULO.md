# Currículo de DankeDonkey: alcance, criterios y estado

Compromiso de la app: llevarte de cero a **B2** con una ruta ordenada, repaso espaciado y práctica oral y escrita. C1 queda como extensión (14 unidades), no como promesa. Los números de este documento salen de `npm run report`; si cambian el contenido, se vuelve a correr.

## Qué se logra con cada nivel

Descripciones tomadas de la escala global del Marco Común Europeo (CEFR), resumidas y con la pregunta que más importa: qué podés hacer con la lengua afuera de la app.

| Nivel | Podés… | Con un podcast o un noticiero |
|---|---|---|
| **A1** | Presentarte, preguntar y responder datos personales simples, números, hora, precios, pedir algo en un café. Entendés si te hablan despacio, claro y repitiendo. | No entendés nada de corrido. Solo palabras sueltas. |
| **A2** | Intercambios cotidianos y rutinarios, describir tu entorno y tu pasado, compras, indicaciones, mensajes cortos. Entendés frases y avisos claros sobre temas inmediatos. | Podcasts hechos para aprendices, lentos y con vocabulario controlado. Un podcast normal, no. |
| **B1** | Entender lo esencial de habla clara y estándar sobre temas conocidos (trabajo, estudio, tiempo libre), manejarte en casi cualquier situación de viaje, contar experiencias y dar razones. | Podcasts para aprendices avanzados y programas simples sobre temas familiares, con esfuerzo y repitiendo. Un noticiero real, solo los titulares. |
| **B2** | Entender discursos largos y argumentos complejos si el tema te es razonablemente familiar, la mayoría de los noticieros y de las películas en alemán estándar; conversar con fluidez y espontaneidad sin que sea un esfuerzo para ninguno; escribir textos claros y detallados. | **Sí, un podcast en alemán estándar sobre un tema que conozcas.** Siguen costando: habla muy rápida, regionalismos y dialectos, varias voces pisándose, humor y juegos de palabras, temas técnicos que no conozcas. |
| **C1** (extensión) | Entender textos largos y exigentes y sentidos implícitos, expresarte con fluidez casi sin buscar palabras, usar el idioma con flexibilidad en lo social, académico y profesional. | Casi todo, incluso programas de humor o debates rápidos, con algún tropiezo. |

Lo que el nivel **no** garantiza por sí solo: el B2 se mide con un examen, y entender un podcast depende de cuántas horas de audio real escuchaste. La app entrena el camino; el volumen de escucha propio lo pone cada uno.

## Gramática: qué unidad enseña qué

- **A1** (unidades 1–15, más 8 de ampliación: verbos, cuerpo y salud, casa y cocina, comida y compras, gente y naturaleza, cosas e ideas, adjetivos y palabras pequeñas, con las 235 palabras de A1 que antes eran solo tarjetas del entrenador): presente regular e irregular (`sein`, `haben`), artículos y género, acusativo (`einen / eine`), posesivos, verbos separables, verbo en segunda posición, plural, dativo con preposiciones (`mit`, `zu`, `in`), verbos con cambio de vocal, modales, Perfekt, fonética (Aussprache).
- **A2** (16–24): pasado de los modales, `sein` y `haben`; reflexivos e imperativo; terminaciones del adjetivo; `weil`, `denn`, `deshalb`, `dass`, `wenn`; pronombres en dativo; preposiciones de lugar (dativo y acusativo); comparativo y superlativo; futuro con `werden`, `dürfen`, `sollen`, `würde gern`.
- **B1** (25–35): Präteritum, `als / während / bevor / nachdem`, Plusquamperfekt, Konjunktiv II, oraciones de relativo, Passiv, `obwohl / trotzdem`, `um… zu` y `damit`, infinitivo con `zu`, genitivo, argumentar, verbos con preposición, Konjunktiv II del pasado, conectores.
- **B2** (36–43): Konjunktiv I y discurso indirecto, participios como adjetivos, estilo nominal y registro formal, pasiva avanzada, conectores avanzados, texto de opinión, partículas y expresiones, preparación del examen.

## Estado frente a la referencia (`npm run report`)

| Nivel | Palabras acumuladas (con entrenador) | Meta aproximada | Cobertura |
|---|---|---|---|
| A1 | 659 | 650 | 101 % |
| A2 | 1.392 | 1.300 | 107 % |
| B1 | 2.373 | 2.400 | 99 % |
| B2 | 4.351 | 4.000 | 109 % |

Metas: orden de magnitud de las listas de los exámenes del Goethe-Institut (A1, A2, B1); B2 no tiene lista oficial y 4.000 es una cifra de uso común. Por eso se leen como referencia, no como norma. El entrenador (`/words`, 2.121 palabras) fija el nivel de cada tanda con una línea `## A1`, `## A2`, `## B1` o `## B2` en `lib/content/core-vocab.ts`, y las tandas se ordenan por nivel.

## Brechas, en orden de prioridad

1. **Vocabulario.** Cubierto en lo esencial: el entrenador tiene unas 3.640 palabras (522 de ellas de C1, vocabulario de registro culto y escrito) y la cobertura acumulada (`npm run report`) es A1 93 %, A2 99 %, B1 95 % y B2 106 % contra las metas; C1 no tiene meta de referencia. Lo que queda son unas 30–40 palabras por nivel en A1 y A2 y unas 130 en B1; las candidatas comunes ya están casi agotadas, así que conviene un método nuevo (lista de frecuencia real o temas puntuales).
2. **Input.** 41 lecturas de unidad, 212 de la biblioteca (54 de A1, 25 de A2, 52 de B1, 78 de B2 y 3 de C1), 33 escuchas largas de unidad y 47 escuchas libres (12 monólogos y 20 conversaciones de tres voces, de A1 a C1, a velocidad lenta, normal o rápida). Volumen acumulado de lectura (lecciones y biblioteca): A1 1.002, A2 3.068, B1 8.018 y B2 20.120 (medido: lecciones + biblioteca) y C1 1.802 palabras, contra los 1.000, 3.000, 8.000 y 20.000 del criterio; y unos 144 minutos de escucha en total. A1, A2, B1 y B2 ya cumplen el criterio de lectura; B2 tiene escucha larga en todas sus unidades.
3. **Expresión escrita.** Un ejercicio libre por unidad más 24 consignas con rúbrica (A1–C1) (`/schreiben`, cuatro criterios de 0 a 5). Falta sumar consignas.
4. **Expresión oral.** 20 monólogos A1–C1 (`/sprechen`): Azure mide fluidez y precisión y la rúbrica puntúa el contenido. Los simulacros incluyen una cuarta parte oral opcional (consigna del nivel, 70 % contenido y 30 % voz).
5. **Medición.** 34 simulacros (6 de A1, 8 de A2, 6 de B1, 6 de B2 y 8 de C1) con lectura, escucha y escritura, y un test de nivel inicial (`/nivel`, hasta 75 preguntas de gramática, vocabulario y escucha (15 por nivel, adaptativo), sin expresión). El test de nivel incluye 3 preguntas de escucha por nivel; no mide expresión.
6. **Habla.** Pronunciación con Azure (la unidad de sonidos básicos de A1 más dos de pronunciación avanzada, en A2 y B1) y charla de rol con Claude; ninguno probado en vivo. Es lo primero que hay que validar con uso real.

## Criterio de «nivel completo» (propuesto)

El camino obligatorio es corto (`lib/trunk.ts`) y trae la gramática, pero no alcanza solo para la meta de palabras: el resto sale de los temas opcionales y del entrenador. «Mi nivel» pide 650 palabras de A1, 650 de A2, 1.100 de B1, 1.600 de B2 y 900 de C1 (esta última, cifra propia).

La app lo mide en `/progreso` («Mi nivel») sobre lo que ofrece en cada nivel; las cifras de abajo son la referencia de contenido, no del alumno.

Un nivel se da por completo cuando cumple todo:

- Vocabulario acumulado ≥ 95 % de la meta (currículo + entrenador).
- Todas las estructuras de la lista de arriba, con lección, ejercicios y práctica extra.
- Volumen de lectura acumulado: A1 1.000, A2 3.000, B1 8.000, B2 20.000 palabras.
- Escucha: diálogos, escuchas largas y, desde B1, monólogos.
- Dos simulacros distintos del nivel resueltos con el 70 % o más (`/exam`).
- Escritura y oral: tres consignas de cada una con 12/20 de promedio o más (las que ofrezca el nivel, si son menos).
- Repaso sostenido: al menos el 60 % de las palabras aprendidas del nivel en la caja 3 o más del repaso espaciado y no más del 15 % vencidas.
- `npm test` y `npm run bot -- --all` en verde.

**Lecciones bonus de B2 de estructura.** Las unidades `satzbau-b2` e `infinitiv-futur` tienen ahora lectura, práctica (con producción libre), escucha larga y vocabulario temático (tránsito y multas; propósitos y proyectos), en `lib/content/b2-extras.ts`. Las palabras de esas lecciones no pueden repetir las del entrenador (`core-vocab.ts`) ni las de otras lecciones.

## Ampliación de A1 (piloto)

Meta: pasar de ~19 h a ~40 h de primera pasada, para que terminar A1 equivalga a saber A1. Restricción descubierta: casi todo el vocabulario temático ya está asignado al entrenador o a lecciones de A2 en adelante, y no puede repetirse. Por eso la ampliación suma práctica e input sobre lo ya enseñado, usa `lib/gloss.ts`, y las lecciones temáticas nuevas se arman solo con palabras libres (`npm run lexicon -- free`).

| Entrega | Horas estimadas | Estado |
|---|---|---|
| Lectura en las 8 unidades iniciales (hallo a alltag) | +1 | hecho |
| Escucha larga en esas 8 unidades | +2 | hecho |
| «Práctica 2» (repaso mezclado) en las 14 unidades base | +3 | hecho (14 de 14) |
| Lectura, práctica y escucha larga (bonus) en las 8 unidades ampliadas (verben2 a woerter; lib/content/a1x-*.ts) | +24 lecciones, ~2,5 h | hecho (8 de 8) |
| A2 ampliado: 5 unidades nuevas (haushalt, verkehr, kueche3, koerper3, natur2; lib/content/a2-part6.ts y a2x-extras.ts) con 133 palabras del entrenador pasadas a lecciones y 45 más en vocabulario temático; más lectura, práctica y escucha larga | A2 pasa de 17,6 a 24,5 h | hecho |
| A2 ampliado (2): 5 unidades más (schule2, freizeit2, charakter, kommunikation, adverbien; lib/content/a2-part7.ts y a2y-extras.ts), 139 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura, práctica y escucha larga | A2 pasa de 24,5 a 31,7 h | hecho |
| A2 ampliado (3): 3 unidades más (bewegung2, alltag2, eigenschaften2; lib/content/a2-part8.ts y a2z-extras.ts), 76 palabras del entrenador a lecciones y 24 a vocabulario temático, con lectura, práctica y escucha larga. Con esto el entrenador de A2 quedó vacío | A2 pasa de 31,7 a 35,8 h | hecho |
| Producción A2: +8 consignas de escritura (15), +6 orales (12) y +2 simulacros (5; lib/content/exams-a2x.ts) | sin horas contadas en report:time | hecho |
| B1 ampliado (1): 5 unidades (beruf2, argumente, wohlbefinden, gesellschaft2, reisen2; lib/content/b1-part6.ts y b1x-extras.ts), 122 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura, práctica y escucha larga (quedan 529 en el entrenador de B1) | B1 pasa de 22,8 a 29,7 h | hecho |
| B1 ampliado (2): 5 unidades más (einkauf3, umwelt2, medienwelt, beziehung2, bildung2; lib/content/b1-part7.ts y b1y-extras.ts), 124 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura, práctica y escucha larga (quedan 360 en el entrenador de B1) | B1 pasa de 29,7 a 36,6 h | hecho |
| B1 ampliado (3): 5 unidades más (freizeit3, regeln2, wirtschaft2, urteil2, gesundheit3; lib/content/b1-part8.ts y b1z-extras.ts), 132 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura, práctica y escucha larga (quedan 183 en el entrenador de B1) | B1 pasa de 36,6 a 43,5 h | hecho |
| B1 ampliado (4): 5 unidades más (wandel, wahrheit2, verwaltung, adjektive3, adjektive4; lib/content/b1-part9.ts y b1w-extras.ts), 135 palabras del entrenador a lecciones y 48 a vocabulario temático, con lectura, práctica y escucha larga. El entrenador de B1 quedó vacío | B1 pasa de 43,5 a 50,5 h | hecho |
| B2 ampliado (1): 5 unidades de vocabulario (wirtschaft-b2, staat-b2, wissen-b2, klima-b2, kultur-b2; lib/content/b2-part6.ts y b2w-extras.ts), 135 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura (160+ palabras), práctica con producción libre y escucha larga (quedan 1.542 en el entrenador de B2) | B2 pasa de 24,3 a 31,3 h | hecho |
| B2 ampliado (2): 5 unidades más (verkehr-b2, technik-b2, kueche-sport-b2, gefuehle-b2, arbeit-b2; lib/content/b2-part7.ts y b2v-extras.ts), 135 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura (170+ palabras), práctica con producción libre y escucha larga (quedan 1.362 en el entrenador de B2) | B2 pasa de 31,3 a 38,6 h | hecho |
| B2 ampliado (3): 5 unidades más (rede-b2, vertrag-b2, sozial-b2, recht-b2, daten-b2; lib/content/b2-part8.ts y b2u-extras.ts), 135 palabras del entrenador a lecciones y 45 a vocabulario temático, con lectura (165+ palabras), práctica con producción libre y escucha larga (quedan 1.182 en el entrenador de B2). Ya no quedan sustantivos concretos: lo que resta es abstracto (verbos, adjetivos, adverbios y sustantivos de ideas) | B2 pasa de 38,6 a 45,9 h | hecho |
| Auditoría de B2 (tandas 6 a 8): 37 correcciones de distractores ambiguos, frases poco naturales y preguntas de comprensión; las 10 lecturas cortas de las unidades de gramática pasan a 160+ palabras, 2 párrafos y 6 o 7 preguntas | B2 pasa de 45,9 a 46,4 h | hecho |
| B2 ampliado (4): 5 unidades más de adjetivos y adverbios en pares de contraste por campo semántico (bewerten-b2, charakter-b2, zeitlich-b2, ausmass-b2, risiko-b2; lib/content/b2-part9.ts y b2t-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 46,4 a 53,7 h | hecho |
| B2 ampliado (5): 5 unidades más de verbos por campo semántico (entscheiden-b2, wandel-b2, ordnung-b2, spannung-b2, mitteilen-b2; lib/content/b2-part10.ts y b2s-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 53,7 a 61,2 h | hecho |
| B2 ampliado (6): 5 unidades más de sustantivos abstractos (werte-b2, markt-b2, reform-b2, krise-b2, argument-b2; lib/content/b2-part11.ts y b2r-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 61,2 a 68,6 h | hecho |
| B2 ampliado (7): 5 unidades más de verbos por campo semántico (ziel-b2, umgang-b2, info-b2, ressource-b2, prozess-b2; lib/content/b2-part12.ts y b2q-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 68,6 a 75,9 h | hecho |
| B2 ampliado (8): 5 unidades de adjetivos y adverbios por campo semántico (urteil-b2, grad-b2, haltung-b2, gesellschaft-b2, zukunft-b2; lib/content/b2-part13.ts y b2p-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 75,9 a 83,3 h | hecho |
| B2 ampliado (9): 5 unidades de sustantivos por campo semántico (wirkung-b2, regel-b2, gruppe-b2, sicht-b2, zustand-b2; lib/content/b2-part14.ts y b2o-extras.ts). Las 180 palabras salieron del entrenador de B2 | B2 pasa de 83,3 a 90,7 h | hecho |
| B2 ampliado (10): 3 unidades con los verbos, conectores y palabras sueltas que quedaban (handeln-b2, geschehen-b2, wahren-b2; lib/content/b2-part15.ts y b2n-extras.ts). Con esta tanda el entrenador de B2 queda vacío. Además se corrigieron 107 ejercicios de escritura de B2 que mostraban la consigna en alemán | B2 pasa de 90,7 a 95,1 h | hecho |
| Producción B1 y B2: +8 consignas de escritura y +8 orales por nivel (lib/content/production-b.ts) y +2 simulacros por nivel (lib/content/exams-b.ts) | sin horas contadas en report:time | hecho |
| Producción C1: +14 consignas de escritura y +14 orales (lib/content/production-c.ts, 16 y 16 en total) y +4 simulacros (lib/content/exams-c.ts, 7 en total) | sin horas contadas en report:time | hecho |
| Refuerzo A1: tercera práctica opcional («practica3») en las 8 primeras unidades, lección «ß, ng, pf y el abecedario» en Aussprache, +6 escuchas libres y +2 simulacros (lib/content/a1-boost.ts, c1-extra.ts, exams-a1b.ts) | sin horas contadas en report:time | hecho |
| Refuerzo A1 (2): práctica extra («practica2»/«practica3») en las 14 unidades A1 restantes (lib/content/a1-boost2.ts) | sin horas contadas en report:time | hecho |
| Refuerzo A2: auditoría de las 1.567 frases alemanas (2 retoques), «Práctica 2» de gramática en 8 unidades (a2-boost.ts), +8 escrituras y +8 orales (production-a2.ts), +6 escuchas libres (a2-listening.ts) y +2 simulacros (exams-a2b.ts) | sin horas contadas en report:time | hecho |
| Refuerzo A2 (2): «Práctica 2» en las 14 unidades restantes (a2-boost2.ts), +8 lecturas (a2-library.ts), 2 lecciones de pronunciación (diptongos y «h», en aussprache2.ts) y un simulacro puente desde A1 (a2-puente, exams-a2b.ts) | sin horas contadas en report:time | hecho |
| Refuerzo B1/B2: «Práctica 2» en 16 unidades de gramática difícil (b-boost.ts), 6 consignas de escritura y 6 de habla (production-bx.ts), 4 escuchas libres (b-listening.ts) y 2 simulacros (b1-6, b2-6, exams-b2extra.ts) | sin horas contadas en report:time | hecho |
| Refuerzo C1: «Práctica 2» en las 14 unidades (c-boost.ts), 4 consignas de escritura y 4 de habla (production-cx.ts), 4 escuchas libres (c-listening.ts) y el simulacro c1-8 (exams-c8.ts) | sin horas contadas en report:time | hecho |
| Lectura y escucha C1: +3 lecturas de biblioteca y +2 escuchas libres (lib/content/c1-extra.ts) | sin horas contadas en report:time | hecho |
| 38 lecturas de biblioteca A1 y 15 escuchas libres | +3,5 | hecho |
| 5 lecciones temáticas con palabras nuevas (pasatiempos, profesiones, clima, cuerpo, mensajes) | +1,5 | hecho |
| 20 consignas de escritura y 20 de oral con rúbrica (A1) | +3 | hecho |
| 2 simulacros más (4 de A1) | +1,5 | hecho; falta el repaso obligatorio con SRS |

## Herramientas para escribir contenido

- `npm run lexicon -- unit <id>`: palabras ya enseñadas hasta esa unidad (más glosario), para escribir dentro de las reglas desde el principio.
- `npm run lexicon -- check <id> "texto"`: palabras de un texto que faltan enseñar o glosar.
- `npm run lexicon -- free "der Hund" ...`: si una palabra de vocabulario nuevo está libre (no repite lecciones ni el entrenador).
- `npm run preflight`: todas las reglas de vocabulario y ortografía en una pasada, con un esqueleto listo para `lib/gloss.ts`. Es lo que conviene correr antes de `npm test`.
- `npm run report:time`: horas estimadas de primera pasada por nivel.
- `tests/spell.test.ts` (en el CI): un corrector hunspell alemán (`nspell` + `dictionary-de`, solo en desarrollo) marca palabras no reconocidas. Las revisadas a mano y correctas (nombres, anglicismos, compuestos raros) viven en `tests/spell-ok.txt`.

**Resultado de la ampliación de A1.** 23 unidades y 85 lecciones base (antes 15 y 55). Primera pasada estimada: ~33 h por `npm run report:time`, más ~4 h de consignas, simulacros y escuchas libres que esa cuenta no incluye. Las 235 palabras de A1 que eran solo tarjetas del entrenador pasaron a lecciones con ejercicios y diálogo; en el entrenador quedó una sola (`das Restaurant`).


## Vida en Alemania, vocabulario para hispanohablantes y alemán real (B1–B2)

Paquetes en `lib/content/leben-1.ts` … `leben-6.ts` (cada uno exporta un `Pack`; `leben.ts` los une y `curriculum.ts` los conecta; helpers en `leben-kit.ts`; glosas en `lib/gloss-leben.ts`). Cada unidad trae sus lecciones base y las cuatro bonus (`lesen`, `practica`, `escucha-larga`, `wortschatz`) más una consigna de escritura libre.

- **Vida en Alemania (B1):** trámites (`behoerden`), alquiler (`wohnen-de`), salud (`gesundheit-de`), banco y correo (`bank-post`), transporte (`verkehr-de`), escuela (`kita-schule`), barrio (`nachbarschaft`).
- **Vocabulario para hispanohablantes:** género y plural por terminaciones (`genus`) y falsos amigos (`falsche-freunde`), ambos B1; combinaciones fijas verbo+sustantivo (`kollokationen`) y verbos con preposición, parte 2 (`verben-praep2`), ambos B2.
- **Alemán real (B2):** lengua coloquial y partículas (`umgangssprache`) y variantes de Alemania, Austria y Suiza (`regionen`).

- **Gramática B2 que faltaba (`leben-5.ts`):** conectores dobles (`zweiteilig`), pasiva de estado y con modales (`zustandspassiv`), Konjunktiv II del pasado (`konj2-vergangenheit`) y los usos de «lassen» (`lassen-plus`).
- **Cultura y actualidad (`leben-6.ts`, B2):** historia desde 1945 (`geschichte-de`), sostenibilidad (`nachhaltig-de`), mundo laboral (`arbeit-de`), medios y desinformación (`desinformation`), política y Europa (`politik-de`).
- **Contenido C1 (`leben-7.ts`):** literatura (`literatur-c1`), método científico (`forschung-c1`), economía y finanzas (`finanzen-c1`), ética y filosofía (`ethik-c1`); entran antes del simulacro de C1.
- **Contenido C1 (`leben-11.ts`):** arte y arquitectura (`kunst-c1`), derecho (`recht-c1`), lengua y sociedad (`sprache-c1`), psicología (`psychologie-c1`).
- **Contenido C1 (`leben-12.ts`):** clima y energía (`klima-c1`), sociedad y demografía (`gesellschaft-c1`), trabajo moderno (`arbeit-c1`), economía global (`welthandel-c1`).
- **Contenido B1 (`leben-13.ts`):** mails (`email-b1`), planear y ponerse de acuerdo (`planen-b1`), exposiciones (`vortrag-b1`), contar experiencias (`erlebnis-b1`).
- **Contenido B2 (`leben-14.ts`):** debate (`diskussion-b2`), describir gráficos (`grafik-b2`), cartas de lectores y reclamos (`leserbrief-b2`), mediación (`vermitteln-b2`).
- **Contenido A1 (`leben-15.ts`):** frases de supervivencia — pedir ayuda (`verstehen-a1`), café (`cafe-a1`), indicaciones (`weg-a1`); se insertan antes del simulacro de A1.
- **Contenido B1 (`leben-16.ts`):** postulación (`bewerbung-b1`), viajes con problemas (`reise-b1`), opinar con matices (`meinung-b1`), llamadas (`telefon-b1`).
- **Contenido B2 (`leben-17.ts`):** objeciones matizadas (`einwand-b2`), informes (`bericht-b2`), rechazos formales (`absage-b2`), consultas por escrito (`nachfrage-b2`).
- **Contenido A2 (`leben-18.ts`):** charla casual (`smalltalk-a2`), curso de idiomas (`kurs-a2`), correo y paquetes (`post-a2`), hobbies (`freizeit-a2`).
- **Contenido B1 (`leben-19.ts`):** medio ambiente (`umwelt-b1`), problemas de alquiler (`mieten-b1`), cambios y garantía (`umtausch-b1`), reseñas de cine (`film-b1`).
- **Contenido B2 (`leben-20.ts`):** lectura crítica de noticias (`medien-kritik-b2`), negociar el sueldo (`gehalt-b2`), dar y recibir feedback (`feedback-b2`).
- **Contenido A1 (`leben-21.ts`):** mi familia (`familie-a1`), en el restaurante (`essen-a1`), comprar ropa (`preis-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-22.ts`):** el tiempo y la ropa (`wetter-a2`), preparar las vacaciones (`urlaub-a2`), tareas del hogar (`haushalt-a2`), invitaciones (`einladung-a2`); cada una con lección, lectura, práctica, escucha larga, vocabulario temático y escritura libre.
- **Contenido B1 (`leben-23.ts`):** conflictos con vecinos (`nachbarn-b1`), formación continua (`weiterbildung-b1`), equilibrio y salud (`wohlbefinden-b1`), derechos del pasajero (`fahrgast-b1`).
- **Contenido B2 (`leben-24.ts`):** negociar condiciones (`verhandlung-b2`), leer estudios y datos (`studie-b2`), urbanismo y vecinos (`stadt-b2`), gestión de crisis de un proyecto (`projektkrise-b2`).
- **Contenido A1 (`leben-25.ts`):** mi día (`tagesablauf-a1`), no me siento bien (`arzt-a1`), mi casa (`wohnung-a1`), lo que me gusta (`hobby-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-26.ts`):** problemas con la tarjeta (`bankkarte-a2`), buscar un departamento (`wohnungssuche-a2`), en la farmacia (`apotheke-a2`), entrevista de trabajo (`vorstellung-a2`).
- **Contenido B1 (`leben-27.ts`):** un aparato con falla (`defekt-b1`), voluntariado (`ehrenamt-b1`), elegir un seguro (`versicherung-b1`), reclamar un mal servicio (`servicemangel-b1`).
- **Contenido B2 (`leben-28.ts`):** renunciar con elegancia (`kuendigung-b2`), IA y protección de datos (`ki-ethik-b2`), consumo responsable (`konsum-b2`), presentar una propuesta (`konzept-b2`).
- **Contenido A1 (`leben-29.ts`):** en el supermercado (`markt-a1`), en la estación (`zug-a1`), mi cumpleaños (`geburtstag-a1`), una llamada (`anruf-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-30.ts`):** reservar una mesa (`tisch-a2`), mudanza (`umzug-a2`), compras online (`bestellung-a2`), anotarse en el gimnasio (`fitness-a2`).
- **Contenido B1 (`leben-31.ts`):** llamar a un técnico (`handwerker-b1`), buscar una pasantía (`praktikum-b1`), organizar un evento (`fest-b1`), sin conexión a internet (`internet-b1`).
- **Contenido B2 (`leben-32.ts`):** trabajo remoto (`homeoffice-b2`), vivir en otro país (`kulturschock-b2`), el sistema de salud (`gesundheitswesen-b2`), educación y oportunidades (`bildung-b2`).
- **Contenido A1 (`leben-33.ts`):** probarse ropa (`kleidung-a1`), en la biblioteca (`buecherei-a1`), hacer deporte (`sport-a1`), mi pieza (`zimmer-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-34.ts`):** en la peluquería (`friseur-a2`), ir al cine (`kino-a2`), reparar la bicicleta (`fahrrad-a2`), tren cancelado (`ausfall-a2`).
- **Contenido B1 (`leben-35.ts`):** reunión de padres (`elternabend-b1`), comer con conciencia (`ernaehrung-b1`), planear una excursión (`ausflug-b1`), moverse por la ciudad (`mobilitaet-b1`).
- **Contenido B2 (`leben-36.ts`):** mercado de alquileres (`wohnungsmarkt-b2`), transición energética (`energie-b2`), turismo y sus efectos (`tourismus-b2`), el mercado laboral (`arbeitsmarkt-b2`).
- **Contenido A1 (`leben-37.ts`):** mi mascota (`haustier-a1`), en el colectivo (`bus-a1`), en el parque (`park-a1`), cocinar en casa (`kochen-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-38.ts`):** en el dentista (`zahnarzt-a2`), en el mercado de pulgas (`flohmarkt-a2`), objetos perdidos (`fundbuero-a2`), en el aeropuerto (`flughafen-a2`).
- **Contenido B1 (`leben-39.ts`):** sacar el registro (`fuehrerschein-b1`), llamar a emergencias (`notfall-b1`), adoptar un animal (`tierheim-b1`), menos celular (`handyzeit-b1`).
- **Contenido B2 (`leben-40.ts`):** efectivo o tarjeta (`bargeld-b2`), soledad en la ciudad (`einsamkeit-b2`), el poder de la publicidad (`werbung-b2`), comida a la basura (`lebensmittel-b2`).
- **Contenido A1 (`leben-41.ts`):** en la panadería (`baeckerei-a1`), en el hotel (`hotel-a1`), mi fin de semana (`wochenende-a1`), un regalo (`geschenk-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-42.ts`):** en la pileta (`schwimmbad-a2`), visitar un museo (`museum-a2`), seguir una receta (`rezept-a2`), afuera y sin llaves (`schluessel-a2`).
- **Contenido B1 (`leben-43.ts`):** tándem de idiomas (`tandem-b1`), compartir departamento (`wg-b1`), invitado a una boda (`hochzeit-b1`), una huerta propia (`garten-b1`).
- **Contenido B2 (`leben-44.ts`):** la semana de cuatro días (`viertagewoche-b2`), ¿campo o ciudad? (`landleben-b2`), jóvenes y mayores (`generationen-b2`), deporte y negocio (`profisport-b2`).
- **Contenido A1 (`leben-45.ts`):** mi trabajo (`beruf-a1`), en taxi (`taxi-a1`), el tiempo (`wetter-a1`), visita en casa (`besuch-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-46.ts`):** en la óptica (`optiker-a2`), de camping (`camping-a2`), en el lavadero (`waschsalon-a2`), la computadora no anda (`computer-a2`).
- **Contenido B1 (`leben-47.ts`):** varados en la ruta (`panne-b1`), internado (`krankenhaus-b1`), amigos de verdad (`freundschaft-b1`), cantar en un coro (`chor-b1`).
- **Contenido B2 (`leben-48.ts`):** una ciudad con menos autos (`verkehrswende-b2`), ¿le creemos a la ciencia? (`wissenschaft-b2`), ¿esto es arte? (`kunst-b2`), moda a tres euros (`mode-b2`).
- **Contenido A1 (`leben-49.ts`):** en el restaurante (`restaurant-a1`), en la playa (`strand-a1`), en el curso de alemán (`deutschkurs-a1`), el desayuno (`fruehstueck-a1`); entran antes del simulacro de A1.
- **Contenido A2 (`leben-50.ts`):** un paquete en lo del vecino (`paket-a2`), alquilar un auto (`mietwagen-a2`), clases de baile (`tanzen-a2`), en la plaza con chicos (`spielplatz-a2`).
- **Contenido B1 (`leben-51.ts`):** llegar a fin de mes (`sparen-b1`), pintar el living (`renovieren-b1`), grupo de teatro (`theater-b1`), caminata en la montaña (`wandern-b1`).
- **Contenido B2 (`leben-52.ts`):** ¿siempre la verdad? (`luegen-b2`), viajes espaciales (`weltraum-b2`), ideales de belleza (`schoenheit-b2`), un idioma que cambia (`sprache-b2`).
- **Contenido A1 (`leben-53.ts`):** en el zoológico (`zoo-a1`), en el supermercado (`supermarkt-a1`), película en casa (`filmabend-a1`), en el jardín (`garten-a1`).
- **Contenido A2 (`leben-54.ts`):** en el veterinario (`tierarzt-a2`), en la ferretería (`baumarkt-a2`), cuidar a los chicos (`babysitter-a2`), un picnic (`picknick-a2`).
- **Contenido B1 (`leben-55.ts`):** nervios antes del examen (`pruefungsangst-b1`), curso de cocina (`kochkurs-b1`), el partido del domingo (`fussball-b1`), malas costumbres (`gewohnheiten-b1`).
- **Contenido B2 (`leben-56.ts`):** ¿qué nos hace felices? (`glueck-b2`), cámaras por todos lados (`ueberwachung-b2`), ¿qué les debemos a los animales? (`tierschutz-b2`), cuidar a los mayores (`pflege-b2`).
- **Contenido A1 (`leben-57.ts`):** en el aeropuerto (`flughafen-a1`), en la farmacia (`apotheke-a1`), en el correo (`post-a1`), mi música (`musik-a1`).
- **Contenido A2 (`leben-58.ts`):** un día de nieve (`winter-a2`), visita a la granja (`bauernhof-a2`), un recital (`konzert-a2`), una torta de cumpleaños (`backen-a2`).
- **Contenido B1 (`leben-59.ts`):** dormir mal (`schlaf-b1`), pelearse y arreglarse (`streit-b1`), extrañar (`heimweh-b1`), un trabajo extra (`nebenjob-b1`).
- **Contenido B2 (`leben-60.ts`):** ¿de qué nos podemos reír? (`humor-b2`), mañana empiezo (`aufschieben-b2`), cuando falta el agua (`wasser-b2`), lo que recordamos (`erinnerung-b2`).
- **Contenido A1 (`leben-61.ts`):** mis vecinos (`nachbar-a1`), en la oficina (`buero-a1`), en bicicleta (`fahrrad-a1`), Navidad (`weihnachten-a1`).
- **Contenido A2 (`leben-62.ts`):** fotos viejas (`fotos-a2`), ¿en qué tacho va? (`muelltrennung-a2`), noche de juegos (`spieleabend-a2`), se cortó la luz (`stromausfall-a2`).
- **Contenido B1 (`leben-63.ts`):** cuando era chico (`kindheit-b1`), ropa con historia (`secondhand-b1`), en la comisaría (`polizei-b1`), un bebé en casa (`baby-b1`).
- **Contenido B2 (`leben-64.ts`):** toco madera (`aberglaube-b2`), ¿cómo se llama? (`namen-b2`), un poco de silencio (`stille-b2`), hay que animarse (`mut-b2`).
- **Contenido A1 (`leben-65.ts`):** en la escuela (`schule-a1`), en la heladería (`eis-a1`), en la pileta (`schwimmbad-a1`), zapatos nuevos (`schuhe-a1`).
- **Contenido A2 (`leben-66.ts`):** en la biblioteca (`bibliothek-a2`), un asado (`grillen-a2`), en la florería (`blumen-a2`), el tren nocturno (`nachtzug-a2`).
- **Contenido B1 (`leben-67.ts`):** reencuentro de la escuela (`klassentreffen-b1`), no se lo cuentes a nadie (`geheimnis-b1`), soy alérgico (`allergie-b1`), amor a distancia (`fernbeziehung-b1`).
- **Contenido B2 (`leben-68.ts`):** ¿para qué juntás eso? (`sammeln-b2`), me contaron que… (`geruechte-b2`), qué casualidad (`zufall-b2`), nunca está listo (`perfektion-b2`).
- **Contenido A1 (`leben-69.ts`):** un día en el lago (`see-a1`), un paseo por la ciudad (`stadt-a1`), ¿dónde están mis llaves? (`suche-a1`), en el circo (`zirkus-a1`).
- **Contenido A2 (`leben-70.ts`):** hoy no voy a trabajar (`krankmeldung-a2`), en la feria (`markt-a2`), salir a correr (`joggen-a2`), fin de año (`silvester-a2`).
- **Contenido B1 (`leben-71.ts`):** se terminó (`trennung-b1`), sin carne, gracias (`vegan-b1`), la casa de la abuela (`erbe-b1`), ¡era una oferta! (`schnaeppchen-b1`).
- **Contenido B2 (`leben-72.ts`):** ¿de vos o de usted? (`duzen-b2`), una canción pegada (`musik-b2`), ¿demoler o conservar? (`architektur-b2`), no tengo tiempo (`zeit-b2`).
- **Contenido A1 (`leben-73.ts`):** todos los colores (`farben-a1`), armar la valija (`koffer-a1`), una fiesta en casa (`party-a1`), en la isla (`insel-a1`).
- **Contenido A2 (`leben-74.ts`):** se me rompió el celular (`handy-a2`), visita guiada (`stadtfuehrung-a2`), ir de pesca (`angeln-a2`), una fiesta sorpresa (`geburtstag-a2`).
- **Contenido B1 (`leben-75.ts`):** me olvido de todo (`vergesslich-b1`), ¿me lo prestás? (`leihen-b1`), un hobby raro (`hobby-b1`), cambiamos de casa (`haustausch-b1`).
- **Contenido B2 (`leben-76.ts`):** ¿qué es el lujo? (`luxus-b2`), ¿de dónde sos? (`heimat-b2`), un nivel más (`spielen-b2`), querer llegar (`ehrgeiz-b2`).
- **Contenido A1 (`leben-77.ts`):** en el castillo (`burg-a1`), viajar en barco (`schiff-a1`), hacemos pizza (`pizza-a1`), llega la primavera (`fruehling-a1`).
- **Contenido A2 (`leben-78.ts`):** buscar huevos (`ostern-a2`), no se mueve nada (`stau-a2`), pedimos comida (`lieferdienst-a2`), un día para relajarse (`wellness-a2`).
- **Contenido B1 (`leben-79.ts`):** ¿y si ganamos? (`lotto-b1`), el primer amor (`erste-liebe-b1`), grabamos un podcast (`podcast-b1`), cosas de abuelos (`grosseltern-b1`).
- **Contenido B2 (`leben-80.ts`):** ¿en quién confiás? (`vertrauen-b2`), despedirse (`abschied-b2`), vivir en varios idiomas (`mehrsprachig-b2`), robots en casa (`roboter-b2`).
- **Contenido A2 (`leben-8.ts`):** frases para situaciones reales — compras (`einkaufen-phrasen`), tren (`bahn-phrasen`), departamento (`wohnung-phrasen`), fiestas y deseos (`feste-phrasen`); entran antes del simulacro de A2.
- **Contenido A2 (`leben-9.ts`):** médico y farmacia (`arzt-phrasen`), trámites, correo y banco (`amt-phrasen`), restaurante (`restaurant-phrasen`), conocer gente y teléfono (`telefon-phrasen`).
- **Contenido A2 (`leben-10.ts`):** ropa (`kleidung-phrasen`), hotel (`hotel-phrasen`), citas y planes (`verabredung-phrasen`), trabajo (`arbeit-phrasen`).
- **Contenido C1 (`leben-81.ts`):** leer entre líneas (`zwischentoene-c1`), criticar con tacto (`diplomatie-c1`), asumir errores con modales en pasado irreal (`verantwortung-c1`), pronósticos y Futur II (`prognosen-c1`).
- **Contenido C1 (`leben-82.ts`):** el duelo (`trost-c1`), discutir sin ganar (`rechthaben-c1`), chismes (`klatsch-c1`), dilemas (`gewissen-c1`).
- **Contenido C1 (`leben-83.ts`):** hablar en público (`rede-c1`), reclamar a una oficina (`einspruch-c1`), verbos separables e inseparables con dos sentidos (`umfahren-c1`), presión del grupo (`gruppe-c1`).
- **Contenido C1 (`leben-84.ts`):** encrucijadas (`lebensweg-c1`), trampas del pensamiento (`denkfallen-c1`), meter la pata (`fettnapf-c1`), explicar lo difícil (`erklaeren-c1`).
- **Contenido C1 (`leben-85.ts`):** contar historias (`erzaehlkunst-c1`), énfasis y orden de la oración (`betonung-c1`), manías (`marotten-c1`), bajar un cambio (`entschleunigung-c1`).

Para sumar otro paquete: crear `leben-N.ts` que exporte `PACK_LEBEN_N` y agregarlo a `PACKS` en `leben.ts`. Los contenidos solo los revisé yo y los tests; no hubo revisión de un hablante nativo.
