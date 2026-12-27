// Prueba de todo lo que usa el micrófono, con un micrófono simulado y un Azure simulado (sin claves ni red).
// Uso:  npm run build && npx next start -p 3100   y en otra terminal:   node scripts/smoke-mic.mjs --url http://localhost:3100 [--wav voz.wav]
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(require.resolve("playwright", { paths: [execSync("npm root -g", { encoding: "utf8" }).trim()] })); }
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const URL_ = arg("--url", "http://localhost:3100"), wav = arg("--wav");

const failures = [];
const visible = (l, t = 15000) => l.waitFor({ state: "visible", timeout: t }).then(() => true, () => false);
const check = (ok, msg) => { console.log(`${ok ? "✔" : "✘"} ${msg}`); if (!ok) failures.push(msg); };
const browser = await pw.chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", ...(wav ? [`--use-file-for-fake-audio-capture=${wav}`] : []), "--autoplay-policy=no-user-gesture-required"] });
const errors = [];
const RUBRIC = { task: { score: 4, comment: "ok" }, structure: { score: 3, comment: "ok" }, vocab: { score: 3, comment: "ok" }, grammar: { score: 2, comment: "ok" }, coveredPoints: [], missingPoints: [], errors: [], corrected: "Hallo.", feedback: "Bien.", _usage: { input: 1, output: 1, model: "claude-haiku-5-5" } };
let lastAnswer = "";
async function open(init) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ["microphone"] });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  if (init) await page.addInitScript(init);
  await page.route("**/api/rubric", (r) => { lastAnswer = r.request().postDataJSON().answer; return r.fulfill({ json: RUBRIC }); });
  return page;
}

// Azure simulado: habla el protocolo del SDK por WebSocket.
let audioBytes = 0;
async function fakeAzure(page, text) {
  await page.route("**/api/speech-token", (r) => r.fulfill({ json: { token: "t", region: "westeurope" } }));
  await page.routeWebSocket(/speech\.microsoft\.com/, (ws) => {
    let id = "", done = false;
    const send = (path, body) => ws.send(`X-RequestId:${id}\r\nPath:${path}\r\nContent-Type:application/json; charset=utf-8\r\n\r\n${JSON.stringify(body)}`);
    ws.onMessage((m) => {
      if (typeof m === "string") { id = /X-RequestId:\s*(\w+)/i.exec(m)?.[1] ?? id; return; }
      const head = m.readUInt16BE(0), h = m.subarray(2, 2 + head).toString();
      id = /X-RequestId:\s*(\w+)/i.exec(h)?.[1] ?? id;
      const n = m.length - 2 - head;
      audioBytes += n;
      if (n || done) return; // un mensaje vacío marca el final del audio
      done = true;
      const words = text.replace(/[.,]/g, "").split(" ");
      const pa = { AccuracyScore: 90, FluencyScore: 80, CompletenessScore: 100, PronScore: 88 };
      send("turn.start", { context: { serviceTag: "x" } });
      send("speech.phrase", { Id: "1", RecognitionStatus: "Success", Offset: 0, Duration: 20000000, DisplayText: text, Channel: 0, NBest: [{ Confidence: 0.9, Lexical: text, ITN: text, MaskedITN: text, Display: text, PronunciationAssessment: pa, Words: words.map((w, i) => ({ Word: w, Offset: i * 1e6, Duration: 9e5, PronunciationAssessment: { AccuracyScore: 90, ErrorType: "None" }, Phonemes: [{ Phoneme: "a", PronunciationAssessment: { AccuracyScore: 90 } }] })) }] });
      send("speech.endDetected", { Offset: 20000000 });
      send("turn.end", {});
    });
  });
}

async function voz() {
  const page = await open();
  await page.goto(URL_ + "/voz", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "● Grabar" }).click();
  check(await visible(page.getByRole("button", { name: /Terminar/ })), "Mi voz: empieza a grabar");
  await page.waitForTimeout(4200);
  await page.getByRole("button", { name: /Terminar/ }).click();
  check(await visible(page.getByText(/✅ Guardada/)), "Mi voz: guarda la grabación");
  await page.reload({ waitUntil: "networkidle" });
  const played = await page.locator("audio").first().evaluate(async (a) => { a.muted = true; await a.play(); await new Promise((r) => setTimeout(r, 1200)); return a.currentTime; }).catch((e) => String(e));
  check(played > 0.5, `Mi voz: después de recargar, la grabación sigue ahí y se reproduce (${played})`);
  await page.getByRole("button", { name: "Borrar" }).click();
  await page.getByRole("button", { name: /Seguro/ }).click();
  await page.waitForTimeout(500);
  check((await page.locator("audio").count()) === 0, "Mi voz: se puede borrar");
}
async function micTest() {
  const page = await open();
  await fakeAzure(page, "Hallo, ich heiße Anna.");
  await page.goto(URL_ + "/perfil", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Probar el micrófono/ }).click();
  const ok = await visible(page.getByText("El micrófono funciona bien"), 40000);
  check(ok, "Perfil: el probador de micrófono pasa todos los pasos");
  if (!ok) console.log(await page.locator("main").innerText());
}
async function sprechen() {
  const page = await open();
  await fakeAzure(page, "Hallo, ich heiße Anna und ich komme aus Argentinien.");
  await page.goto(URL_ + "/sprechen", { waitUntil: "networkidle" });
  await page.getByText("Presentarte").click();
  await page.click("[aria-label=Grabar]");
  await page.waitForTimeout(3000);
  await page.click("[aria-label=Terminé]").catch(() => {});
  const ok = await visible(page.getByText("Resultado: 12/20"), 20000);
  check(ok, "Expresión oral con Azure: transcribe y puntúa");
  if (!ok) console.log(await page.locator("main").innerText());
}
async function fallback() {
  // Chrome de Android en modo continuo repite lo ya dicho en cada resultado final.
  const page = await open(() => {
    class R { start() { const f = ["ich", "ich heiße", "ich heiße Anna", "ich komme aus Argentinien"]; const res = [];
      f.forEach((t, i) => setTimeout(() => { res.push({ isFinal: true, 0: { transcript: t } }); this.onresult?.({ results: res }); }, 200 * (i + 1))); }
      stop() { setTimeout(() => this.onend?.(), 50); } abort() { this.stop(); } }
    window.SpeechRecognition = R; window.webkitSpeechRecognition = R;
  });
  await page.route("**/api/speech-token", (r) => r.fulfill({ status: 503, json: { error: "x" } }));
  await page.goto(URL_ + "/sprechen", { waitUntil: "networkidle" });
  await page.getByText("Presentarte").click();
  await page.click("[aria-label=Grabar]");
  await page.waitForTimeout(2000);
  await page.click("[aria-label=Terminé]");
  await visible(page.getByText("Resultado: 12/20"));
  check(lastAnswer === "ich heiße Anna ich komme aus Argentinien", `Sin Azure (Android): la transcripción no se repite («${lastAnswer}»)`);
}
await Promise.all([voz(), micTest(), sprechen()]).catch((e) => check(false, String(e)));
await fallback().catch((e) => check(false, String(e)));
check(audioBytes > 32000, `el audio llega a Azure (${audioBytes} bytes)`);
check(errors.length === 0, `sin errores de JavaScript ${errors.join(" | ")}`);
await browser.close();
if (failures.length) { console.error(`\n${failures.length} fallo(s).`); process.exit(1); }
console.log("\nTodo en orden.");
