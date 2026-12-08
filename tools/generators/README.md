# Generadores de contenido B2

Scripts de Python con los que se armaron las tandas de vocabulario B2 (`lib/content/b2-part*.ts` y `b2*-extras.ts`) a partir de especificaciones escritas a mano (`specs*/`). Están acá para no perderlos: si querés otra tanda o corregir una existente, partí de estos.

## Qué hay
- `gen.py` … `gen7.py`: un generador por tanda (1 a 10 del B2 ampliado). Cada uno lee su carpeta `specsN/` y escribe dos archivos TypeScript (`b2-partNN.ts` y `b2X-extras.ts`).
- `specs*/`: una unidad por archivo `.py` que define `U` (ver el esquema abajo).
- `plan5.py` a `plan7.py`: planes de qué palabras del entrenador entran en cada tanda.
- `trad.py`: diccionario de traducciones que se usó para corregir las consignas de escribir y armar.

## Importante: son de un solo uso
Cada generador **consume** las líneas de palabras del entrenador (`lib/content/core-vocab.ts`, sección `## B2`, hoy vacía) y **sobrescribe** sus archivos de salida. Volver a correr uno viejo falla («FALTA en B2: …») o pisa contenido ya corregido a mano. Usalos como plantilla, no como paso de la compilación.

## Cómo hacer una tanda nueva
1. Copiá `gen7.py` a `gen8.py` y cambiá `specs7` por `specs8`, la lista `order` y los nombres de salida.
2. Escribí las unidades en `specs8/<nombre>.py`.
3. `python3 tools/generators/gen8.py --dry` para probar sin escribir.
4. Importá los archivos nuevos en `lib/curriculum.ts` (unidades, lecturas, práctica, libre, temático) y en `lib/content/free-prompts.ts`, como están las tandas 9 y 10.
5. Agregá las palabras nuevas a `lib/gloss.ts` (`npm run preflight` imprime el esqueleto) y corré `npm test`.

## Esquema de una unidad (`U`)
- `lessons`: lista de `{id, title, words, cloze, write, speak, dlg}`.
  - `words`: palabras con `_` en lugar de espacios.
  - `cloze`: `(frase_con_hueco, traducción_es, [correcta, d1, d2, d3][, lema])`.
  - `write`: `(ES, DE)`. **La consigna va en español primero** (un error anterior fue ponerla al revés).
- `reading`, `practice` (`build=(es, respuesta, extras)`), `free`, `them`, `long`.

## Reglas que los tests ya hacen cumplir
Idioma de cada campo, voces de los diálogos, distractores que se delatan o son sinónimos, ejercicios repetidos y ortografía (`tests/coherence.test.ts`, `tests/content.test.ts`, `tests/spell-ok.txt`).
