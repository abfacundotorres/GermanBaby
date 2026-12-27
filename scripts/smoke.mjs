// Prueba de humo de la interfaz: abre cada pantalla en un Chromium real y recorre los flujos nuevos.
// Uso:  npm run build && npx next start -p 3100   y en otra terminal:   npm run smoke -- --url http://localhost:3100
// Requiere Playwright (npm i -D playwright; npx playwright install chromium). Sin claves: la IA se simula.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const require = createRequire(import.meta.url);
function loadPlaywright() {
  try { return require("playwright"); } catch { /* sigue */ }
  try { return require(require.resolve("playwright", { paths: [execSync("npm root -g", { encoding: "utf8" }).trim()] })); } catch { /* sigue */ }
  console.error("Falta Playwright. Instalalo con:  npm i -D playwright  y después  npx playwright install chromium");
  process.exit(2);
}

const i = process.argv.indexOf("--url");
const URL = i > 0 ? process.argv[i + 1] : "http://localhost:3100";
const { chromium } = loadPlaywright();

const failures = [];
// isVisible() no espera: se espera a que aparezca (hasta 5 s).
const visible = (loc) => loc.waitFor({ state: "visible", timeout: 5000 }).then(() => true, () => false);
const check = (ok, msg) => { console.log(`${ok ? "✔" : "✘"} ${msg}`); if (!ok) failures.push(msg); };

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 400, height: 800 } })).newPage();
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(e.message));

// 1) Todas las pantallas responden.
for (const p of ["/", "/review", "/library", "/words", "/exam", "/mixed", "/glosario", "/perfil", "/nivel", "/progreso", "/schreiben", "/sprechen", "/hoeren", "/temas", "/control", "/echt", "/meta", "/voz", "/preparar"]) {
  const r = await page.goto(URL + p, { waitUntil: "networkidle" });
  check(r?.status() === 200, `${p} responde 200`);
}

// 2) Test de nivel: se puede recorrer hasta el resultado.
await page.goto(URL + "/nivel", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Empezar" }).click();
let done = false;
for (let n = 0; n < 40 && !done; n++) {
  await page.locator("main button.card").first().click();
  await page.getByRole("button", { name: "Siguiente" }).click();
  done = (await page.getByText("Tu nivel").count()) > 0;
}
check(done, "el test de nivel llega al resultado");

// 3) Escritura con rúbrica (la IA se simula): se ve el puntaje.
await page.route("**/api/rubric", (r) => r.fulfill({ json: {
  task: { score: 4, comment: "ok" }, structure: { score: 3, comment: "ok" }, vocab: { score: 3, comment: "ok" }, grammar: { score: 2, comment: "ok" },
  coveredPoints: [], missingPoints: [], errors: [], corrected: "Hallo.", feedback: "Bien.", _usage: { input: 1, output: 1, model: "claude-haiku-5-5" },
} }));
await page.goto(URL + "/schreiben", { waitUntil: "networkidle" });
await page.getByText("Presentarte").click();
await page.fill("textarea", "Ich heiße Anna und ich komme aus Argentinien. Ich wohne in Buenos Aires und ich bin zwanzig Jahre alt. Ich spiele gern Fußball.");
await page.getByRole("button", { name: "Corregir" }).click();
check(await visible(page.getByText("Resultado: 12/20")), "la escritura muestra 12/20 con la rúbrica simulada");

// 4) Oral sin micrófono: avisa en vez de romperse.
await page.goto(URL + "/sprechen", { waitUntil: "networkidle" });
await page.getByText("Presentarte").click();
await page.click("[aria-label=Grabar]");
check(await visible(page.locator(".notice").first()), "sin micrófono, /sprechen muestra un aviso");

// 5) Escucha libre: abre una pieza con varias voces y preguntas.
await page.goto(URL + "/hoeren", { waitUntil: "networkidle" });
await page.getByText("Cena en el departamento compartido").click();
await page.getByRole("button", { name: "Entendido" }).click();
await page.waitForTimeout(500);
check(await visible(page.getByRole("button", { name: "Jonas" }).or(page.getByRole("button", { name: "Lena" })).first()), "la escucha de tres voces muestra preguntas");

// 6) Biblioteca: abre un texto y muestra opciones.
await page.goto(URL + "/library", { waitUntil: "networkidle" });
await page.getByText("Reparieren statt wegwerfen").click();
await page.getByRole("button", { name: "Entendido" }).click();
check(await visible(page.locator("button.option").first()), "la biblioteca abre un texto con preguntas");

// 7) «No me acuerdo»: en una lección con escritura se puede ver la respuesta sin corrección.
let gaveUp = false;
// Las opciones se contestan bien cuando se puede (así no se agotan los corazones). Si aparece antes un ejercicio
// de hablar (sin micrófono no se puede pasar) o se acaban los corazones, se empieza de nuevo: el orden es al azar.
const PAIRS = [["Hallo", "Hola"], ["Guten Morgen", "Buenos días"], ["Guten Tag", "Buen día / Buenas tardes"], ["Guten Abend", "Buenas noches (al llegar)"], ["Tschüss", "Chau"], ["Auf Wiedersehen", "Adiós / Hasta luego (formal)"]];
for (let attempt = 0; attempt < 8 && !gaveUp; attempt++) {
  await page.goto(URL + "/lesson/hallo/gruesse", { waitUntil: "networkidle" });
  for (let n = 0; n < 60 && !gaveUp; n++) {
    if (await page.getByText("No me acuerdo").count()) {
      await page.getByText("No me acuerdo").click({ timeout: 3000 }).catch(() => {});
      gaveUp = await visible(page.getByText(/Así se (escribe|dice|arma)/));
      break;
    }
    const next = page.getByRole("button", { name: /continuar|entendido|siguiente|empezar|ver el texto/i }).first();
    if (await page.getByText("Sin corazones").count()) break;
    if (await next.count()) await next.click({ timeout: 1500 }).catch(() => {});
    else if (await page.locator("button.option").count()) {
      const shown = await page.locator(".step-in").innerText();
      const options = await page.locator("button.option").allInnerTexts();
      const right = options.findIndex((o) => PAIRS.some(([de, es]) => (o.trim() === de && shown.includes(es)) || (o.trim() === es && shown.includes(de))));
      await page.locator("button.option").nth(Math.max(right, 0)).click({ timeout: 1500 }).catch(() => {});
    } else if (await page.getByLabel("Grabar").count()) break;
    await page.waitForTimeout(100);
  }
}
check(gaveUp, "«No me acuerdo» muestra la respuesta correcta");

// 8b) El simulacro de C1 está en la lista.
await page.goto(URL + "/exam", { waitUntil: "networkidle" });
check((await visible(page.getByText("Simulacro C1 · 2"))) && (await visible(page.getByText("Simulacro A1 · 1"))), "la lista de simulacros incluye A1 y C1");

// 8) Simulacro: recorre las cuatro partes; sin micrófono se puede entregar sin la oral.
await page.goto(URL + "/exam", { waitUntil: "networkidle" });
await page.getByText("Simulacro A2 · 3").click();
await page.getByRole("button", { name: /Siguiente: escucha/ }).click();
await page.getByRole("button", { name: /Siguiente: escritura/ }).click();
await page.fill("textarea", "Hallo Paul. Ich habe jetzt eine neue Wohnung in der Stadt. Sie hat drei Zimmer und einen Balkon. Die Küche ist leider klein. Kommst du am Samstag zu mir? Ich koche für dich.");
await page.getByRole("button", { name: /Entregar y ver el resultado/ }).click();
const oral = await visible(page.getByText(/Hablá en alemán/));
await page.getByRole("button", { name: /Entregar sin la parte oral/ }).click();
check(oral && (await visible(page.getByText(/no entregada/))), "el simulacro pasa por la parte oral y muestra el resultado");

// 8c) Mi nivel: muestra los cinco niveles con sus condiciones.
await page.goto(URL + "/progreso", { waitUntil: "networkidle" });
check((await visible(page.getByText("Mi nivel").first())) && (await page.getByText(/^C1/).count()) > 0, "«Mi nivel» muestra los niveles");

// 9) Inicio: la sección Practicar está.
await page.goto(URL + "/", { waitUntil: "networkidle" });
check(await visible(page.getByText("Escribir").first()), "el inicio muestra los atajos de práctica");

// 9b) Plan de hoy con progreso guardado: errores de ayer, charla y repaso que pide escribir o decir.
await page.evaluate(() => {
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const iso = (n) => day(n).toISOString(), ymd = (n) => day(n).toLocaleDateString("sv-SE");
  localStorage.setItem("germanbaby.progress.v1", JSON.stringify({
    version: 2, xp: 50, updatedAt: Date.now(),
    lessons: { "hallo/gruesse": { stars: 2, bestAccuracy: 0.8, completedAt: iso(-2) } },
    srs: { "Guten Morgen": { box: 4, due: ymd(-1) }, "Tschüss": { box: 3, due: ymd(0) } },
    mistakes: [{ id: "m1", at: iso(-1), source: "lesson", category: "gramática", wrong: "Ich heißt Ana", right: "Ich heiße Ana", prompt: "Me llamo Ana" }],
  }));
});
await page.goto(URL + "/", { waitUntil: "networkidle" });
check((await visible(page.getByText("Rehacé 1 error"))) && (await visible(page.getByText(/^Temas de A1/).first())), "el plan de hoy trae los errores de ayer y el camino termina en los temas");
await page.getByText("Rehacé 1 error").click();
check(await visible(page.getByText(/cuál es la forma correcta/)), "los errores del plan se abren directo en el ejercicio");
await page.goto(URL + "/review", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Repasar 2 palabras/ }).click();
check(await visible(page.getByText(/Traducí al alemán|Decilo de memoria/).first()), "una palabra avanzada se repasa escribiendo o hablando");
await page.route("**/api/chat", (r) => r.fulfill({ json: { correction: { hasErrors: false, corrected: "", explanation: "", errors: [] }, reply_de: "Schön!", reply_es: "¡Qué lindo!", used_targets: ["Tschüss"], suggestions: [], _usage: { input: 1, output: 1, model: "claude-haiku-5-5" } } }));
await page.goto(URL + "/chat/hallo", { waitUntil: "networkidle" });
for (let n = 0; n < 4; n++) { await page.fill("input.input", "Tschüss!"); await page.getByRole("button", { name: "➤" }).click(); await page.waitForFunction((k) => document.querySelectorAll(".bubble.bot").length >= k && !document.querySelector(".bubble .spinner"), n + 2); }
check((await visible(page.getByText("Charla de hoy hecha"))) && (await visible(page.getByText("✅ Tschüss"))), "la charla corta se completa y marca las palabras usadas");
check(await page.evaluate(() => { const p = JSON.parse(localStorage.getItem("germanbaby.progress.v1")); return p.daily.did.includes("chat") && p.srs["Tschüss"].box === 4; }), "usar una palabra vencida en la charla cuenta como repaso");

// 9c) Control, alemán real, repaso desbordado y avisos.
await page.evaluate(() => {
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const lessons = {};
  for (const [u, ls] of Object.entries({ hallo: ["gruesse", "vorstellen", "wie-gehts"], cafe: ["getraenke", "bestellen", "bezahlen"] })) for (const l of ls) lessons[`${u}/${l}`] = { stars: 2, bestAccuracy: 0.8, completedAt: day(-20).toISOString() };
  const p = JSON.parse(localStorage.getItem("germanbaby.progress.v1"));
  p.lessons = lessons;
  p.srs = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`palabra ${i}`, { box: 2, due: day(-1).toLocaleDateString("sv-SE") }]));
  localStorage.setItem("germanbaby.progress.v1", JSON.stringify(p));
});
await page.goto(URL + "/", { waitUntil: "networkidle" });
check((await visible(page.getByText("Repasá 40 palabras"))) && (await visible(page.getByText(/Hoy va sin lección nueva/))), "con 60 palabras vencidas el plan pide repasar y no suma lección");
await page.goto(URL + "/echt", { waitUntil: "networkidle" });
const link = await page.getByRole("link", { name: /Abrir/ }).getAttribute("href");
await page.getByRole("button", { name: /Ya lo escuché/ }).click();
check(link?.startsWith("https://") && (await visible(page.getByText("Escribí con tus palabras"))), "alemán real enlaza un programa y después pide escribir");
await page.goto(URL + "/perfil", { waitUntil: "networkidle" });
await page.getByPlaceholder(/Anotá algo confuso/).fill("prueba");
await page.getByRole("button", { name: /Agregar nota/ }).click();
check(await visible(page.getByText("🚩 Avisos (1)")), "el perfil guarda la nota");

// 9d) Mi meta: proyección, minutos medidos, registro de charla con una persona y fecha.
await page.goto(URL + "/meta", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "40", exact: true }).click();
check((await visible(page.getByText(/unas 20 horas por mes/))) && (await visible(page.getByText(/5 meses/).first())), "la meta de 40 minutos muestra a dónde lleva");
await page.getByRole("button", { name: "Hoy hablé media hora" }).click();
check(await visible(page.getByText(/Hoy: 3\d de 40 min/)), "la charla con una persona suma al día");
await page.getByLabel("Fecha del examen").fill("2099-01-01");
check(await visible(page.getByText("Con tu meta llegás")), "la fecha de examen calcula los minutos necesarios");
await page.goto(URL + "/library", { waitUntil: "networkidle" });
await page.waitForTimeout(5600);
await page.goto(URL + "/", { waitUntil: "networkidle" });
check(await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("germanbaby.progress.v1")).study)[0] >= 1805), "el contador mide el tiempo de estudio");

// 9e) Preparar la charla: elegir tema, ver el machete, practicar y anotar lo que no salió (la IA se simula).
await page.route("**/api/phrase", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ de: "Mein Akku ist leer.", note: "«der Akku» = la batería.", _usage: { input: 1, output: 1, model: "x" } }) }));
await page.goto(URL + "/preparar", { waitUntil: "networkidle" });
await page.getByLabel("Buscar tema").fill("hotel");
await page.getByRole("button", { name: /Frases para el hotel/ }).click();
check((await visible(page.getByText("Ich habe ein Zimmer reserviert.").first())) && (await visible(page.getByText("Lo que te pueden preguntar"))), "el tema elegido muestra frases y preguntas");
await page.getByRole("button", { name: /Practicar en voz alta/ }).click();
check(await visible(page.getByText("Frases para decir")), "la práctica de la charla empieza");
await page.goto(URL + "/preparar?tema=hotel-phrasen", { waitUntil: "networkidle" });
await page.getByLabel("Lo que quisiste decir, en español").fill("Me quedé sin batería");
await page.getByRole("button", { name: /Cómo se dice/ }).click();
await page.getByRole("button", { name: "Guardar en mi repaso" }).click();
check((await visible(page.getByText(/Guardada/))) && (await page.evaluate(() => { const p = JSON.parse(localStorage.getItem("germanbaby.progress.v1")); return p.own["Mein Akku ist leer."].es === "Me quedé sin batería" && p.srs["Mein Akku ist leer."].box === 1; })), "lo que no supiste decir entra al repaso");
await page.evaluate(() => { const k = "germanbaby.progress.v1", p = JSON.parse(localStorage.getItem(k)); p.srs = { "Mein Akku ist leer.": { box: 1, due: "2020-01-01" } }; localStorage.setItem(k, JSON.stringify(p)); });
await page.goto(URL + "/review", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Repasar 1 palabra/ }).click();
check((await visible(page.getByText(/Me quedé sin batería|Mein Akku ist leer/).first())), "la frase propia vuelve en el repaso");

check(pageErrors.length === 0, `sin errores de JavaScript (${pageErrors.length})`);
await browser.close();
if (failures.length) { console.error(`\n${failures.length} fallo(s).`); process.exit(1); }
console.log("\nTodo en orden.");
