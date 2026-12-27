# Cómo agregar un pack de contenido (`lib/content/leben-N.ts`)

Orden de niveles usado: A1 → A2 → B1 → B2 (y repite). Plantillas: `leben-33.ts` (A1), `leben-34.ts` (A2), `leben-35.ts` (B1), `leben-36.ts` (B2).

## Flujo
1. Chequeá candidatos: `printf "frase\n..." | node --experimental-strip-types --no-warnings scripts/pack-have.mts | grep -v "^libre"` (YA = ya enseñado, no reutilizar; gloss = glosado, usable como vocab).
2. Escribí `lib/content/leben-N.ts` exportando `PACK_LEBEN_N: Pack`; importalo y sumalo a `PACKS` en `lib/content/leben.ts`.
3. `npm run typecheck`, `npm run preflight`, `npm test` (96 tests).
   - Palabras sin glosar: `python3 scripts/pack-addgloss.py "palabra=traducción" ...` (en A1 mejor reescribir la frase).
   - Conflictos de vocabulario: cambiar la palabra por otra libre.
4. Bullet en `docs/CURRICULO.md`.
5. Commit + push a la rama de trabajo; `bash scripts/pack-smoke.sh > /tmp/smoke.out 2>&1` y esperar `FINISHED` con "Todo en orden.".
6. Deploy: `git push origin HEAD:ccr-e947750e-x6s4gk` (rama por defecto = rama de deploy).

## Estructura de un pack
4 unidades; cada una con 1 lección (6 vocab, 8 ejercicios, diálogo), lectura (6 preguntas), práctica (termina con 1 ejercicio libre), escucha larga (12 líneas, 6 preguntas), temática (3 palabras) y `free` (A2: 4 frases, B1: 6, B2/C1: 7). Los packs A1 dejan `readings/practice/long/thematic/free` vacíos.

## Trampas conocidas
- Ids de unidad únicos en todo el currículo (`grep -ho 'unit("[a-z0-9-]*-b2"' lib/content/*.ts`).
- Cada `de` de vocab (palabras y frases) único en todo el currículo y el trainer.
- Todo diálogo: exactamente dos voces, una "f" y una "m".
- Clozes genéricos («Ich habe ___.») fallan el test de coherencia: hacerlos específicos.
- Las traducciones al español no pueden llevar palabras alemanas; `example.de` debe contener el vocab; en `build`, los tokens extra no pueden aparecer en la respuesta.
- Palabras raras pueden requerir entrada en `tests/spell-ok.txt` (minúsculas, una por línea).
- El smoke es flaky (~50%) en «No me acuerdo»: el script reintenta hasta 3 veces.
- Una unidad con reglas de gramática (`grammar`) va en el tronco (`lib/trunk.ts`); las demás, en una categoría de temas. En C1, además, sumala a `C1_ORDER` (`lib/curriculum.ts`).
- `node scripts/smoke-mic.mjs --url … --wav voz.wav` prueba todo lo que usa el micrófono con Azure simulado (el wav: unos segundos de sonido y después silencio).
