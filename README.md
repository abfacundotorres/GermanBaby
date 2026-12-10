# 🫏 DankeDonkey

Aprendé alemán desde cero jugando con Donki, el burrito alemán: lecciones cortas, voz nativa, **corrección de pronunciación fonema por fonema** (Azure) y **corrección de gramática y semántica** (Claude), más charlas de rol con personajes.

El diseño completo está en [docs/DISENO.md](docs/DISENO.md).

## Usarla desde el celular (sin PC)

La app se publica en Vercel, que es gratis para uso personal, y después la abrís desde el navegador del celular o la instalás como app. Todo se puede hacer desde el teléfono.

### 1. Conseguí las claves
- **Claude:** entrá a https://platform.claude.com, creá una cuenta, cargá algo de saldo y generá una clave en *API Keys*. Anotá la clave, que empieza con `sk-ant-`.
- **Azure Speech:** entrá a https://portal.azure.com, creá un recurso **Speech** con el plan gratuito **F0**, y en *Keys and Endpoint* copiá una clave y la región (por ejemplo `brazilsouth`).
- **Código de acceso:** inventá una frase **larga, de 16 caracteres o más**, que solo vos sepas. Evita que otra persona use tus claves si encuentra el link. Además hay un límite de intentos fallidos (8 cada 15 minutos por IP), pero un código largo sigue siendo la defensa principal.

### 2. Publicala
1. Entrá a https://vercel.com y registrate con tu cuenta de GitHub.
2. *Add New → Project* y elegí el repositorio `GermanBaby`.
3. Si la rama de trabajo todavía no está en `main`, en *Branch* elegí `ccr-e947750e-x6s4gk`. Más adelante conviene pasarla a `main`.
4. En *Environment Variables* agregá:

| Nombre | Valor |
|---|---|
| `ACCESS_CODE` | tu código de acceso |
| `ANTHROPIC_API_KEY` | la clave de Claude |
| `AZURE_SPEECH_KEY` | la clave de Azure |
| `AZURE_SPEECH_REGION` | la región, por ejemplo `brazilsouth` |
| `CLAUDE_MODEL` | opcional. Por defecto `claude-haiku-5-5` (el más barato). Si las explicaciones te parecen flojas, probá `claude-sonnet-5-5` o `claude-opus-5-5` |

5. *Deploy*. Al terminar te da una dirección tipo `germanbaby-xxxx.vercel.app`.

### 3. Instalala en el celular
- **iPhone (Safari):** abrí la dirección, tocá *Compartir* y después *Agregar a pantalla de inicio*.
- **Android (Chrome):** menú ⋮ y después *Instalar app*.

La primera vez te pide el código de acceso. El micrófono funciona porque Vercel usa HTTPS.

### 4. Guardar el progreso en la nube (recomendado)
Sin esto, tu progreso vive solo en el navegador del celular y Safari puede borrarlo si no abrís la app por una semana.
1. En Vercel, abrí tu proyecto, andá a la pestaña **Storage** y creá una base **Upstash Redis** (el plan gratuito alcanza). Conectala al proyecto: Vercel agrega solo las variables de entorno.
2. Si te pide los nombres, la app lee `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`, o también `KV_REST_API_URL` y `KV_REST_API_TOKEN`. Si Vercel usó otros nombres, creá estas a mano con los valores «REST» de la base.
3. Hacé un nuevo deploy (*Deployments → Redeploy*) para que tome las variables.
4. Abrí la app y mirá *Perfil → Sincronización*: tiene que decir «Guardado en la nube». Desde ahí el avance se guarda solo y se recupera en otro dispositivo (con el mismo código de acceso).

La clave donde se guarda tu progreso se deriva de tu código de acceso. Si lo cambiás, empezás con un progreso nuevo en la nube. Nota: esta función se probó con un servicio falso, no con Upstash real, y los pasos de Vercel están escritos de memoria; si algún nombre no coincide, avisame.

### Si tarda en responder
La grabación corta sola unos 0,7 segundos después de que dejás de hablar, o al instante si tocás ✓. Debajo del puntaje aparece «⏱ Azure respondió en X s», que es lo que tarda Azure en analizar. Si la grabación rápida te da problemas, apagala en *Perfil → Grabación rápida*.

### Si el micrófono no funciona
Entrá a *Perfil → Probar el micrófono*: revisa paso a paso qué falla y te dice cómo arreglarlo. En Android, además del permiso de Chrome para el sitio, el teléfono tiene que permitirle el micrófono a Chrome (*Ajustes → Apps → Chrome → Permisos*).

### Importante
- **Sin `ACCESS_CODE`, la publicada rechaza todas las llamadas a Claude y Azure** (devuelve un error 503). Es a propósito, para que nadie gaste tu saldo.
- **Sin la nube del paso 4, el progreso vive solo en el navegador del celular.** Si borrás los datos del sitio o abrís la app desde otro navegador, empezás de cero. En *Perfil → Copia de seguridad* podés copiar tu progreso a tus notas y restaurarlo.
- **Azure no puede cobrarte por sorpresa:** la app estima la cuota gratuita del mes y, al llegar al 97 %, deja de llamar a Azure. La voz usa la del navegador y el micrófono pasa a un modo básico (compara palabras, sin puntaje por fonema). Lo mismo pasa si Azure no responde. Usá el nivel **Gratis (F0)** al crear el recurso Speech: sin cuota restante, rechaza llamadas en vez de cobrar.
- **Cuidá el gasto de Claude**, que es lo único que cuesta (con Haiku, menos de USD 1 por mes):
  - Cargá saldo prepago y **dejá apagada la recarga automática**: cuando se acaba, la API deja de responder y no te cobra de más.
  - En *Perfil → Uso de IA y gasto* ves cuánto gastaste y elegís un límite diario y un tope mensual. Al llegar a uno, la app sigue funcionando sin IA.
  - Es una estimación con precios de lista: la cifra real está en la consola de Claude.

## Puesta en marcha en una PC

Requisitos: [Node 20 o superior](https://nodejs.org) y Git.

```bash
git clone --branch ccr-e947750e-x6s4gk https://github.com/abfacundotorres/GermanBaby.git
cd GermanBaby
npm install
cp .env.example .env.local   # en Windows (cmd): copy .env.example .env.local
# editá .env.local y pegá tus claves
npm run check                # prueba tus claves reales y te dice qué falla
npm run dev                  # http://localhost:3000
```

`npm run check` hace una llamada mínima a Claude (una fracción de centavo), pide un audio de prueba a Azure y, si la configuraste, prueba la nube. El micrófono funciona en `localhost` sin HTTPS.

### Claves

| Variable | Dónde se consigue |
|---|---|
| `ANTHROPIC_API_KEY` | https://platform.claude.com → API Keys |
| `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` | Portal de Azure → crear recurso **Speech** (el nivel F0 es gratis) → «Keys and Endpoint» |
| `CLAUDE_MODEL` (opcional) | Por defecto `claude-haiku-5-5` (el más barato). Con `claude-sonnet-5-5` o `claude-opus-5-5` las explicaciones pueden ser mejores, pero cuestan mucho más. |
| `ACCESS_CODE` (recomendado) | Código para entrar. Obligatorio al publicar. En local se puede omitir. |

La app funciona sin claves, con menos funciones: el audio usa la voz del navegador, los ejercicios de hablar se pueden saltear y la traducción se corrige comparando con respuestas modelo.

**Micrófono:** el navegador solo lo permite en `localhost` o con HTTPS.

## Probar el contenido con el bot

`npm run bot` resuelve las lecciones por la interfaz (con las respuestas del propio currículo) y avisa si alguna no se puede terminar, si una respuesta correcta se marca mal o si falta el resumen final. Corre la app en otra terminal (`npm run dev`) y, la primera vez, instalá Playwright: `npm i -D playwright` y `npx playwright install chromium`. Variantes: `npm run bot -- --practice`, `--unit cafe`, `--lesson cafe/bestellen` o `--all`. Si la app tiene `ACCESS_CODE`, pasalo con `--code` o con la variable `BOT_ACCESS_CODE`. Comprueba que el contenido es coherente y resoluble, no la corrección del alemán.

`npm run smoke` es la prueba de humo de la interfaz: abre las 12 pantallas en un Chromium real, recorre el test de nivel, la escritura con rúbrica (con la IA simulada), la expresión oral sin micrófono, la escucha de tres voces y la biblioteca, y falla si hay un error de JavaScript. Necesita la app corriendo (`npm run build` y `npx next start -p 3100`) y Playwright; el CI de GitHub la corre en cada push. Uso: `npm run smoke -- --url http://localhost:3100`.

## Estructura

```
app/
  page.tsx                     mapa de unidades, repaso, logros
  lesson/[unitId]/[lessonId]   lección
  review/                      repaso espaciado
  mixed/                       repaso mezclado de varias unidades (sin IA)
  words/                       entrenador de vocabulario por frecuencia (sin IA)
  library/                     biblioteca de lecturas graduadas, A1 a C1 (sin IA)
  progreso/                    «Mi nivel»: cuánto completaste de cada nivel, A1 a C1
  nivel/                       test de nivel inicial (hasta 75 preguntas A1–C1 con escucha, adaptativo, sin IA) con salto opcional
  schreiben/                   escritura con rúbrica (24 consignas A1–C1, corrige /api/rubric)
  sprechen/                    expresión oral: monólogos grabados, Azure mide la voz y /api/rubric puntúa el contenido
  hoeren/                      escucha libre: monólogos y conversaciones de tres voces, a tres velocidades (sin IA)
  exam/                        simulacros tipo examen A1 a C1: lectura, escucha, escritura y oral
  chat/[unitId]                charla de rol
  api/speech-token             clave Azure → token de 10 min
  api/correct                  corrección de traducciones (Claude)
  api/chat                     turno de conversación (Claude)
  api/practice                 práctica personalizada de errores (Claude)
  api/free                     corrección de la producción libre (Claude)
  api/rubric                   puntuación con rúbrica de escritura y expresión oral (Claude)
  api/sync                     progreso en la nube (Upstash Redis)
  api/login                    código de acceso, con límite de intentos
scripts/                       check.mjs (prueba tus claves) y solve-lessons.mjs (el bot)
proxy.ts                       exige el código de acceso en todo
components/                    ejercicios, reporte de pronunciación, reproductor de lecciones
lib/
  curriculum.ts, content/      contenido de A1 a C1 (agregar lecciones acá)
  session.ts                   arma la secuencia de ejercicios
  progress.ts                  XP, racha, logros, cajas de Leitner (localStorage)
  speech.ts                    Azure: TTS (con caché de audio), reconocimiento, pronunciación
  audiocache.ts                caché de audio en IndexedDB
  ratelimit.ts                 límite de intentos de login
  level.ts                     nivel (A1 a C1) para las llamadas a Claude
  gloss.ts                     glosario de palabras sueltas de los diálogos
  ai.ts                        todas las llamadas a Claude, con topes de gasto
  capture.ts, vad.ts, pcm.ts   micrófono y corte automático al terminar de hablar
  sync.ts, merge.ts            sincronización con la nube
  phonemeTips.ts               consejos de pronunciación para hispanohablantes
  claude.ts                    cliente de Claude con salida estructurada
```
