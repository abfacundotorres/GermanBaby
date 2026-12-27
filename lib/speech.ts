"use client";

// Voz con Azure AI Speech desde el navegador.
// La clave nunca llega al cliente: /api/speech-token entrega un token de 10 min.

import { getProgress, recordStt, recordTts } from "./progress";
import { startCapture, type CaptureEnd } from "./capture";
import { pcmToWav } from "./pcm";
import { clipKey, getClip, putClip } from "./audiocache";
import { azureQuotaReached } from "./pricing";
import { basicAssessment, joinTranscripts } from "./text";

type SDK = typeof import("microsoft-cognitiveservices-speech-sdk");

let sdkPromise: Promise<SDK> | null = null;
const loadSdk = () => (sdkPromise ??= import("microsoft-cognitiveservices-speech-sdk"));

let tokenCache: { token: string; region: string; expires: number } | null = null;

export class SpeechNotConfigured extends Error {}

/** ¿Se acabó este mes la cuota gratuita de Azure (voz y/o micrófono)? Estimado con lo que registró esta app. */
export const azureQuota = () => azureQuotaReached(getProgress().meter);

// ---------------- Respaldo: reconocimiento del navegador (sin Azure) ----------------
// Se usa cuando Azure no responde o se acabó su cuota gratuita. Solo da la transcripción: se compara palabra
// por palabra con la frase (sin fonemas ni fluidez) y el resultado queda marcado como «basic».

type BrowserRecognition = {
  lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
};
const browserRecognitionCtor = (): (new () => BrowserRecognition) | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => BrowserRecognition; webkitSpeechRecognition?: new () => BrowserRecognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};
export const canBrowserListen = () => browserRecognitionCtor() !== null;

/** Escucha con el reconocimiento del navegador. Termina por silencio, con el botón «listo» o al llegar al tope. */
function listenBrowser(opts: { maxSeconds: number; continuous: boolean }, hooks: RecordHooks): Promise<{ text: string; seconds: number; ended: CaptureEnd }> {
  const Ctor = browserRecognitionCtor();
  if (!Ctor) return Promise.reject(new Error("Este navegador no tiene reconocimiento de voz."));
  return new Promise((resolve, reject) => {
    const rec = new Ctor();
    rec.lang = "de-DE";
    rec.continuous = opts.continuous;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    const parts: string[] = [];
    const t0 = Date.now();
    let ended: CaptureEnd = "manual";
    let failed: Error | null = null;
    const timer = setTimeout(() => { ended = "max"; rec.stop(); }, opts.maxSeconds * 1000);
    rec.onresult = (e) => {
      for (let i = 0; i < e.results.length; i++) if (e.results[i].isFinal) parts[i] = e.results[i][0].transcript.trim();
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") failed = new MicError("denied", "El navegador no dejó usar el micrófono para reconocer voz.");
      else if (e.error !== "no-speech" && e.error !== "aborted") failed = new Error(`El reconocimiento del navegador falló (${e.error}).`);
    };
    rec.onend = () => {
      clearTimeout(timer);
      hooks.onProcessing?.();
      if (failed) reject(failed);
      else resolve({ text: joinTranscripts(parts), seconds: (Date.now() - t0) / 1000, ended });
    };
    hooks.registerFinish?.(() => { try { rec.stop(); } catch { /* ya terminó */ } });
    try { rec.start(); } catch (e) { clearTimeout(timer); reject(e as Error); }
  });
}

type TokenInfo = { token: string; region: string; expires: number };
let tokenInflight: Promise<TokenInfo> | null = null;
async function getToken(): Promise<TokenInfo> {
  if (tokenCache && tokenCache.expires > Date.now()) return tokenCache;
  return (tokenInflight ??= fetchToken().finally(() => { tokenInflight = null; }));
}

async function fetchToken(): Promise<TokenInfo> {
  const res = await fetch("/api/speech-token", { method: "POST" });
  if (res.status === 503) throw new SpeechNotConfigured("Azure Speech no está configurado.");
  if (!res.ok) throw new Error(`No pude obtener el token de voz (${res.status}).`);
  const { token, region } = await res.json();
  tokenCache = { token, region, expires: Date.now() + 9 * 60 * 1000 };
  return tokenCache;
}

async function speechConfig() {
  const sdk = await loadSdk();
  const { token, region } = await getToken();
  const cfg = sdk.SpeechConfig.fromAuthorizationToken(token, region);
  cfg.speechRecognitionLanguage = "de-DE";
  return { sdk, cfg };
}

/** Carga el SDK y el token con anticipación para que el toque en el micrófono responda enseguida. */
export function prewarmSpeech() {
  void loadSdk();
  void getToken().catch(() => {});
}

// ---------------- Micrófono ----------------

export type MicErrorKind = "insecure" | "unsupported" | "denied" | "notfound" | "busy" | "other";
export class MicError extends Error {
  constructor(public kind: MicErrorKind, message: string, public raw?: string) {
    super(message);
  }
}

/**
 * Pide el micrófono. Hay que llamarla DENTRO del toque del usuario y antes de cualquier espera de red:
 * en Android e iOS el permiso y el audio se pueden bloquear si llegan después de una espera.
 */
export async function getMic(): Promise<MediaStream> {
  if (typeof window === "undefined" || !window.isSecureContext) {
    throw new MicError("insecure", "El micrófono solo funciona con una conexión segura (https).");
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new MicError("unsupported", "Este navegador no permite usar el micrófono. Probá con Chrome.");
  }
  // Si el permiso ya está bloqueado, el navegador ni siquiera vuelve a preguntar: avisamos cómo desbloquearlo.
  const blockedMsg =
    "El micrófono está bloqueado. En Android: Ajustes del teléfono → Apps → Chrome → Permisos → Micrófono → Permitir. Y en Chrome: ⋮ → Configuración → Configuración de sitios → Micrófono → permitilo para este sitio.";
  try {
    const perm = await navigator.permissions?.query({ name: "microphone" as PermissionName });
    if (perm?.state === "denied") throw new MicError("denied", blockedMsg, "permission-denied");
  } catch (e) {
    if (e instanceof MicError) throw e; // el navegador no informa el estado: seguimos
  }
  try {
    return await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
  } catch (e) {
    const name = (e as DOMException)?.name ?? "";
    if (name === "NotSupportedError") {
      throw new MicError("unsupported", "El navegador no pudo pedir el permiso del micrófono. Abrí la app en Chrome (no dentro de otra app) y probá de nuevo.", name);
    }
    if (name === "NotAllowedError" || name === "SecurityError" || name === "PermissionDeniedError") {
      throw new MicError("denied", blockedMsg, name);
    }
    if (name === "NotFoundError" || name === "OverconstrainedError") throw new MicError("notfound", "No encuentro un micrófono en este dispositivo.", name);
    if (name === "NotReadableError" || name === "AbortError") throw new MicError("busy", "Otra app está usando el micrófono. Cerrala y probá de nuevo.", name);
    throw new MicError("other", `No pude abrir el micrófono (${name || (e as Error)?.message || "error desconocido"}).`, name);
  }
}

const stopMic = (stream: MediaStream) => stream.getTracks().forEach((t) => t.stop());

// ---------------- Voz de salida (TTS) ----------------

const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

let currentAudio: HTMLAudioElement | null = null;
let playGen = 0; // se incrementa al detener, para cortar secuencias en curso

/** Reproduce el clip. Con `untilEnd` espera a que termine; si no, vuelve cuando empieza. */
async function playBlob(blob: Blob, untilEnd = false) {
  currentAudio?.pause();
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  currentAudio = audio;
  const ended = new Promise<void>((resolve) => {
    audio.onended = audio.onerror = audio.onpause = () => { URL.revokeObjectURL(url); resolve(); };
  });
  await audio.play();
  if (untilEnd) await ended;
}

/** Velocidad: false = normal, true = lento, "fast" = rápido. */
export type SpeakSpeed = boolean | "fast";
const RATE = (s: SpeakSpeed) => (s === "fast" ? "+15%" : s ? "-35%" : "-5%");

/** Pide el audio a Azure (sin reproducirlo) y devuelve el MP3. */
async function synthesize(text: string, voice: string, slow: SpeakSpeed): Promise<Blob> {
  if (azureQuota().tts) throw new Error("Se acabó la cuota gratuita de voz de Azure este mes."); // speak() cae a la voz del navegador
  const { sdk, cfg } = await speechConfig();
  const synth = new sdk.SpeechSynthesizer(cfg, null as unknown as import("microsoft-cognitiveservices-speech-sdk").AudioConfig);
  const ssml =
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="de-DE">` +
    `<voice name="${voice}"><prosody rate="${RATE(slow)}">${escapeXml(text)}</prosody></voice></speak>`;
  return new Promise<Blob>((resolve, reject) => {
    synth.speakSsmlAsync(
      ssml,
      (r) => {
        synth.close();
        if (r.reason === sdk.ResultReason.SynthesizingAudioCompleted && r.audioData.byteLength > 0) {
          recordTts(text.length);
          resolve(new Blob([r.audioData], { type: "audio/mpeg" }));
        } else reject(new Error(r.errorDetails || "Azure no devolvió audio."));
      },
      (e) => {
        synth.close();
        reject(new Error(e));
      },
    );
  });
}

/** Audio de una frase: del caché del dispositivo o, si no está, de Azure (y lo guarda). */
async function getAudio(text: string, voice: string, slow: SpeakSpeed): Promise<Blob> {
  const key = clipKey(voice, slow, text);
  const cached = await getClip(key);
  if (cached) return cached;
  const blob = await synthesize(text, voice, slow);
  void putClip(key, blob);
  return blob;
}

function browserSpeak(text: string, slow: SpeakSpeed, untilEnd = false) {
  return new Promise<void>((resolve) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = slow === "fast" ? 1.2 : slow ? 0.6 : 0.95;
    u.onend = u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
    // Algunos navegadores no avisan cuando terminan (o no tienen voz alemana): no quedarse esperando.
    setTimeout(resolve, untilEnd ? 1500 + text.length * 110 : 0);
  });
}

export async function speak(text: string, opts: { slow?: boolean; voice?: string } = {}) {
  const voice = opts.voice ?? "de-DE-KatjaNeural";
  const slow = !!opts.slow;
  playGen++;
  try {
    await playBlob(await getAudio(text, voice, slow));
  } catch (err) {
    // Sin Azure (o sin red): voz del navegador como respaldo.
    if (typeof window !== "undefined" && "speechSynthesis" in window) return browserSpeak(text, slow);
    throw err;
  }
}

export const DIALOGUE_VOICES = { f: "de-DE-KatjaNeural", m: "de-DE-ConradNeural", f2: "de-DE-AmalaNeural", m2: "de-DE-KillianNeural" } as const;

/** Corta lo que esté sonando, incluida una secuencia de diálogo. */
export function stopSpeaking() {
  playGen++;
  currentAudio?.pause();
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/**
 * Reproduce un diálogo línea por línea con la voz de cada personaje. Mientras suena una línea
 * se prepara la siguiente (de a una por vez, para no saturar el plan gratuito de Azure).
 * Termina cuando acaba el diálogo o cuando se llama a stopSpeaking().
 */
export async function speakDialogue(
  lines: { text: string; who: keyof typeof DIALOGUE_VOICES }[],
  opts: { slow?: SpeakSpeed; onLine?: (i: number) => void } = {},
) {
  const slow = opts.slow ?? false;
  const gen = ++playGen;
  currentAudio?.pause();
  let azure = true;
  const prepare = (i: number) =>
    getAudio(lines[i].text, DIALOGUE_VOICES[lines[i].who], slow).catch(() => null);
  let next: Promise<Blob | null> | null = prepare(0);
  for (let i = 0; i < lines.length; i++) {
    const blob = await next;
    if (gen !== playGen) return;
    next = i + 1 < lines.length && azure ? prepare(i + 1) : null;
    opts.onLine?.(i);
    if (blob) await playBlob(blob, true).catch((e) => { if ((e as Error).name === "NotAllowedError") throw e; });
    else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      azure = false;
      await browserSpeak(lines[i].text, slow, true);
    } else return;
    if (gen !== playGen) return;
    if (!azure && i + 1 < lines.length) next = Promise.resolve(null);
    await new Promise((r) => setTimeout(r, 350)); // pausa entre personajes
    if (gen !== playGen) return;
  }
  opts.onLine?.(-1);
}

// ---------------- Evaluación de pronunciación ----------------

export type PhonemeScore = { phoneme: string; score: number };
export type WordScore = {
  word: string;
  score: number;
  errorType: string; // None | Mispronunciation | Omission | Insertion | ...
  phonemes: PhonemeScore[];
};
export type PronunciationResult = {
  recognized: string;
  pronScore: number;
  accuracy: number;
  fluency: number;
  completeness: number;
  prosody?: number;
  words: WordScore[];
  /** Cómo se grabó y cuánto tardó Azure en responder desde que se cortó el audio (ms). */
  mode?: "rapido" | "compatible";
  latencyMs?: number;
  endReason?: CaptureEnd;
  /** Tu grabación (solo en memoria, no se guarda): para escucharte y comparar. Solo en la grabación rápida. */
  audio?: Blob;
  /** Puntaje básico sin Azure (solo palabras, sin fonemas ni fluidez): por cuota agotada o porque Azure no respondió. */
  basic?: "cuota" | "sin-azure";
};

/** Ganchos de la interfaz durante una grabación. */
export type RecordHooks = {
  onLevel?: (level: number) => void; // volumen de 0 a 1, para animar el botón
  onProcessing?: () => void; // dejó de grabar: Azure está analizando
  registerFinish?: (finish: () => void) => void; // para el botón «listo»
};

type RawWord = {
  Word: string;
  PronunciationAssessment?: { AccuracyScore?: number; ErrorType?: string };
  Phonemes?: { Phoneme?: string; PronunciationAssessment?: { AccuracyScore?: number } }[];
};

/**
 * Graba una frase por el micrófono y la compara con `referenceText`.
 * Con referenceText vacío hace evaluación libre (sin guion), útil en la charla.
 */
export async function assessPronunciation(referenceText: string, hooks: RecordHooks = {}): Promise<PronunciationResult> {
  // 1) El micrófono se pide ya, dentro del toque; el token y el SDK se cargan en paralelo.
  const overQuota = azureQuota().stt;
  const cfgPromise = overQuota ? null : speechConfig();
  cfgPromise?.catch(() => {});
  const stream = await getMic();
  const started = Date.now();
  let sent = false;
  let secondsSent: number | null = null; // en modo rápido es exacto: bytes de audio enviados
  try {
    let azure: Awaited<ReturnType<typeof speechConfig>> | null = null;
    if (cfgPromise) {
      try { azure = await cfgPromise; } catch (e) { if (!canBrowserListen()) throw e; }
    } else if (!canBrowserListen()) {
      throw new Error("Se acabó la cuota gratuita del micrófono de Azure este mes y este navegador no tiene reconocimiento propio.");
    }
    if (!azure) {
      stopMic(stream);
      const r = await listenBrowser({ maxSeconds: 15, continuous: false }, hooks);
      if (!r.text) throw new Error("No te escuché bien. Acercate al micrófono y probá de nuevo.");
      return { recognized: r.text, fluency: 0, ...basicAssessment(referenceText, r.text), mode: "compatible", basic: overQuota ? "cuota" : "sin-azure" };
    }
    const { sdk, cfg } = azure;
    sent = true;
    if (getProgress().fastMic !== false) {
      try {
        const r = await recognizeFast(sdk, cfg, stream, referenceText, hooks);
        secondsSent = r.seconds;
        return r.result;
      } catch (e) {
        if (!(e instanceof FastUnavailable)) throw e;
        // Sin AudioWorklet: seguimos con el modo compatible.
      }
    }
    return await recognize(sdk, cfg, stream, referenceText, hooks);
  } finally {
    stopMic(stream);
    if (sent) recordStt(secondsSent ?? (Date.now() - started) / 1000);
  }
}

class FastUnavailable extends Error {}
type SpeechCfg = import("microsoft-cognitiveservices-speech-sdk").SpeechConfig;
type Recognizer = import("microsoft-cognitiveservices-speech-sdk").SpeechRecognizer;
type RecognitionResult = import("microsoft-cognitiveservices-speech-sdk").SpeechRecognitionResult;

function setupAssessment(sdk: SDK, recognizer: Recognizer, referenceText: string) {
  const pa = new sdk.PronunciationAssessmentConfig(
    referenceText,
    sdk.PronunciationAssessmentGradingSystem.HundredMark,
    sdk.PronunciationAssessmentGranularity.Phoneme,
    Boolean(referenceText), // detectar omisiones/inserciones solo si hay guion
  );
  pa.phonemeAlphabet = "IPA";
  // Sin evaluación de prosodia: la app no la muestra y Azure parece cobrarla aparte (complemento «enhanced»).
  pa.applyTo(recognizer);
}

function toPronunciationResult(sdk: SDK, result: RecognitionResult): PronunciationResult {
  if (result.reason === sdk.ResultReason.NoMatch) {
    throw new Error("No te escuché bien. Acercate al micrófono y probá de nuevo.");
  }
  if (result.reason !== sdk.ResultReason.RecognizedSpeech) {
    throw new Error(result.errorDetails || "El reconocimiento falló.");
  }
  const json = JSON.parse(result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult));
  const best = json?.NBest?.[0] ?? {};
  const pa0 = best.PronunciationAssessment ?? {};
  const words: WordScore[] = ((best.Words ?? []) as RawWord[]).map((w) => ({
    word: w.Word,
    score: w.PronunciationAssessment?.AccuracyScore ?? 0,
    errorType: w.PronunciationAssessment?.ErrorType ?? "None",
    phonemes: (w.Phonemes ?? []).map((ph) => ({
      phoneme: ph.Phoneme ?? "?",
      score: ph.PronunciationAssessment?.AccuracyScore ?? 0,
    })),
  }));
  return {
    recognized: result.text,
    pronScore: Math.round(pa0.PronScore ?? 0),
    accuracy: Math.round(pa0.AccuracyScore ?? 0),
    fluency: Math.round(pa0.FluencyScore ?? 0),
    completeness: Math.round(pa0.CompletenessScore ?? 0),
    prosody: pa0.ProsodyScore != null ? Math.round(pa0.ProsodyScore) : undefined,
    words,
  };
}

/**
 * Modo rápido: capturamos el audio nosotros, detectamos cuándo dejaste de hablar y le cerramos el
 * flujo a Azure en ese momento, para que responda enseguida en vez de esperar su silencio largo.
 */
async function recognizeFast(
  sdk: SDK,
  cfg: SpeechCfg,
  stream: MediaStream,
  referenceText: string,
  hooks: RecordHooks,
): Promise<{ result: PronunciationResult; seconds: number }> {
  const push = sdk.AudioInputStream.createPushStream(sdk.AudioStreamFormat.getWaveFormatPCM(16000, 16, 1));
  const recognizer = new sdk.SpeechRecognizer(cfg, sdk.AudioConfig.fromStreamInput(push));
  setupAssessment(sdk, recognizer, referenceText);

  let endedAt = 0;
  let endReason: CaptureEnd | undefined;
  const chunks: ArrayBuffer[] = [];
  const resultPromise = new Promise<RecognitionResult>((resolve, reject) => recognizer.recognizeOnceAsync(resolve, (e) => reject(new Error(e))));
  resultPromise.catch(() => {});

  let capture;
  try {
    capture = await startCapture(
      stream,
      {
        onPcm: (b) => { chunks.push(b); push.write(b); },
        onLevel: hooks.onLevel,
        onEnd: (reason) => {
          endedAt = Date.now();
          endReason = reason;
          push.close(); // Azure recibe el final del audio y devuelve el resultado
          hooks.onProcessing?.();
        },
      },
      { silenceMs: 700, initialSilenceMs: 6000, maxMs: 12000 },
    );
  } catch {
    push.close();
    recognizer.close();
    throw new FastUnavailable();
  }
  hooks.registerFinish?.(() => capture.finish());

  try {
    const res = await resultPromise;
    const result = toPronunciationResult(sdk, res);
    result.mode = "rapido";
    result.latencyMs = endedAt ? Date.now() - endedAt : undefined;
    result.endReason = endReason;
    result.audio = pcmToWav(chunks);
    return { result, seconds: capture.bytes / 32000 };
  } finally {
    capture.stop();
    recognizer.close();
  }
}

/** Modo compatible: el SDK captura el micrófono y Azure decide cuándo terminaste (más lento). */
async function recognize(sdk: SDK, cfg: SpeechCfg, stream: MediaStream, referenceText: string, hooks: RecordHooks): Promise<PronunciationResult> {
  // Azure espera menos silencio antes de cerrar la frase.
  cfg.setProperty(sdk.PropertyId.SpeechServiceConnection_EndSilenceTimeoutMs, "700");
  cfg.setProperty(sdk.PropertyId.SpeechServiceConnection_InitialSilenceTimeoutMs, "6000");
  const recognizer = new sdk.SpeechRecognizer(cfg, sdk.AudioConfig.fromStreamInput(stream));
  setupAssessment(sdk, recognizer, referenceText);
  // Aquí no hay forma de cortar antes: el botón «listo» no hace nada.
  hooks.registerFinish?.(() => {});
  const result = await new Promise<RecognitionResult>((resolve, reject) =>
    recognizer.recognizeOnceAsync(resolve, (e) => reject(new Error(e))),
  ).finally(() => recognizer.close());
  const out = toPronunciationResult(sdk, result);
  out.mode = "compatible";
  return out;
}

// ---------------- Probador de micrófono ----------------

export type DiagStep = { label: string; ok: boolean | null; detail?: string }; // ok null = en curso

/** Revisa paso por paso qué falla con el micrófono y lo cuenta en castellano. */
export async function diagnoseMic(report: (steps: DiagStep[]) => void): Promise<void> {
  const steps: DiagStep[] = [];
  const set = (i: number, st: DiagStep) => {
    steps[i] = st;
    report([...steps]);
  };
  let i = 0;

  set(i++, { label: "Conexión segura (https)", ok: window.isSecureContext, detail: window.isSecureContext ? undefined : "Abrí la app con https." });
  const hasApi = Boolean(navigator.mediaDevices?.getUserMedia);
  set(i++, { label: "El navegador permite usar el micrófono", ok: hasApi, detail: hasApi ? undefined : "Probá con Chrome actualizado." });
  if (!hasApi) return;

  try {
    const perm = await navigator.permissions.query({ name: "microphone" as PermissionName });
    set(i++, {
      label: "Permiso del sitio",
      ok: perm.state !== "denied",
      detail: perm.state === "granted" ? "Permitido" : perm.state === "prompt" ? "Todavía no te lo pidió (te lo va a preguntar ahora)" : "BLOQUEADO: habilitalo en la configuración de sitios de Chrome",
    });
  } catch {
    set(i++, { label: "Permiso del sitio", ok: null, detail: "Este navegador no informa el estado; sigo igual." });
  }

  // Acceso al micrófono
  set(i, { label: "Acceso al micrófono (aceptá el permiso si te lo pide)", ok: null });
  let stream: MediaStream;
  try {
    stream = await getMic();
    const track = stream.getAudioTracks()[0];
    set(i++, { label: "Acceso al micrófono", ok: true, detail: track?.label || "micrófono por defecto" });
  } catch (e) {
    set(i++, { label: "Acceso al micrófono", ok: false, detail: `${(e as Error).message}${(e as MicError).raw ? ` [${(e as MicError).raw}]` : ""}` });
    return;
  }

  try {
    // Nivel de audio: ¿llega sonido de verdad?
    set(i, { label: "Sonido captado: hablá ahora durante 3 segundos", ok: null });
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    await ctx.resume();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const buf = new Uint8Array(analyser.fftSize);
    let peak = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 3000) {
      analyser.getByteTimeDomainData(buf);
      let max = 0;
      for (const v of buf) max = Math.max(max, Math.abs(v - 128));
      peak = Math.max(peak, Math.round((max / 128) * 100));
      await new Promise((r) => setTimeout(r, 50));
    }
    const state = ctx.state;
    await ctx.close();
    set(i++, {
      label: "Sonido captado",
      ok: peak >= 4,
      detail: peak >= 4 ? `Nivel máximo ${peak}/100 (audio: ${state})` : `No llega sonido (nivel ${peak}/100, audio: ${state}). Revisá que el micrófono no esté silenciado o tapado.`,
    });

    // Captura rápida: ¿llega audio por el AudioWorklet?
    set(i, { label: "Captura rápida", ok: null });
    try {
      let bytes = 0;
      const cap = await startCapture(stream, { onPcm: (b) => (bytes += b.byteLength), onEnd: () => {} }, { silenceMs: 60000, maxMs: 60000 });
      await new Promise((r) => setTimeout(r, 1200));
      cap.stop();
      set(i++, { label: "Captura rápida", ok: bytes > 0, detail: bytes > 0 ? `Funciona: ${(bytes / 32000).toFixed(1)} s de audio capturado` : "No llegó audio: se usará el modo compatible (más lento)." });
    } catch {
      set(i++, { label: "Captura rápida", ok: true, detail: "Este navegador no la soporta: se usará el modo compatible (más lento)." });
    }

    // Azure: el mismo camino que usa la app
    stopMic(stream);
    set(i, { label: "Azure te entiende: decí «Hallo, ich heiße…» y tu nombre; se corta solo cuando terminás", ok: null });
    const r = await assessPronunciation("");
    set(i++, {
      label: "Azure te entiende",
      ok: r.basic ? false : true,
      detail: r.basic ? `Azure no se usó (${r.basic === "cuota" ? "cuota gratuita agotada" : "no respondió"}); el navegador escuchó: «${r.recognized}». Funciona en modo básico, sin puntaje por fonema.` : `Escuchó: «${r.recognized}» · modo ${r.mode === "rapido" ? "rápido" : "compatible"}${r.latencyMs != null ? ` · Azure respondió ${(r.latencyMs / 1000).toFixed(1)} s después de que terminaste` : ""}`,
    });
  } catch (e) {
    set(i++, { label: "Azure te entiende", ok: false, detail: (e as Error).message });
  } finally {
    stopMic(stream);
  }
}

// ---------------- Expresión oral: monólogo libre ----------------

export type SpeechResult = {
  transcript: string;
  seconds: number; // duración de la grabación
  wordsPerMinute: number;
  accuracy: number;
  fluency: number;
  pronScore: number;
  words: WordScore[];
  endReason: CaptureEnd;
  audio?: Blob; // tu grabación, solo en memoria
  basic?: "cuota" | "sin-azure"; // sin Azure: solo transcripción (sin fonemas ni fluidez)
};

/**
 * Graba un monólogo (hasta `maxSeconds`) con reconocimiento continuo y evaluación de pronunciación sin guion.
 * Se corta con el botón «listo», con un silencio largo o al llegar al tope.
 */
export async function assessSpeech(maxSeconds: number, hooks: RecordHooks = {}): Promise<SpeechResult> {
  const overQuota = azureQuota().stt;
  const cfgPromise = overQuota ? null : speechConfig();
  cfgPromise?.catch(() => {});
  const stream = await getMic();
  let secondsSent = 0;
  let sent = false;
  try {
    let azure: Awaited<ReturnType<typeof speechConfig>> | null = null;
    if (cfgPromise) {
      try { azure = await cfgPromise; } catch (e) { if (!canBrowserListen()) throw e; }
    } else if (!canBrowserListen()) {
      throw new Error("Se acabó la cuota gratuita del micrófono de Azure este mes y este navegador no tiene reconocimiento propio.");
    }
    if (!azure) {
      stopMic(stream);
      const r = await listenBrowser({ maxSeconds, continuous: true }, hooks);
      if (!r.text) throw new Error("No te escuché bien. Acercate al micrófono y probá de nuevo.");
      const n = r.text.split(/\s+/).length;
      return {
        transcript: r.text, seconds: Math.round(r.seconds), wordsPerMinute: r.seconds > 0 ? Math.round((n / r.seconds) * 60) : 0,
        accuracy: 0, fluency: 0, pronScore: 0, words: [], endReason: r.ended, basic: overQuota ? "cuota" : "sin-azure",
      };
    }
    const { sdk, cfg } = azure;
    sent = true;
    const push = sdk.AudioInputStream.createPushStream(sdk.AudioStreamFormat.getWaveFormatPCM(16000, 16, 1));
    const recognizer = new sdk.SpeechRecognizer(cfg, sdk.AudioConfig.fromStreamInput(push));
    setupAssessment(sdk, recognizer, "");

    let stopWaiting: () => void = () => {};
    const chunks: ArrayBuffer[] = [];
    const parts: string[] = [];
    const words: WordScore[] = [];
    let accSum = 0, fluSum = 0, pronSum = 0, n = 0;
    recognizer.recognized = (_s, e) => {
      if (e.result.reason !== sdk.ResultReason.RecognizedSpeech || !e.result.text) return;
      try {
        const json = JSON.parse(e.result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult));
        const best = json?.NBest?.[0] ?? {};
        const pa = best.PronunciationAssessment ?? {};
        const ws = ((best.Words ?? []) as RawWord[]).map((w): WordScore => ({
          word: w.Word,
          score: w.PronunciationAssessment?.AccuracyScore ?? 0,
          errorType: w.PronunciationAssessment?.ErrorType ?? "None",
          phonemes: (w.Phonemes ?? []).map((ph) => ({ phoneme: ph.Phoneme ?? "?", score: ph.PronunciationAssessment?.AccuracyScore ?? 0 })),
        }));
        const k = Math.max(ws.length, 1);
        accSum += (pa.AccuracyScore ?? 0) * k; fluSum += (pa.FluencyScore ?? 0) * k; pronSum += (pa.PronScore ?? 0) * k; n += k;
        words.push(...ws);
      } catch { /* el texto igual cuenta */ }
      parts.push(e.result.text);
    };

    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    const done = new Promise<void>((resolve, reject) => {
      // Si al cortar el audio Azure no cierra la sesión en 15 s, seguimos con lo reconocido hasta ahora.
      stopWaiting = () => { closeTimer = setTimeout(resolve, 15000); };
      recognizer.sessionStopped = () => resolve();
      recognizer.canceled = (_s, e) => (e.reason === sdk.CancellationReason.Error ? reject(new Error(e.errorDetails || "El reconocimiento falló.")) : resolve());
    });
    done.catch(() => {});
    await new Promise<void>((res, rej) => recognizer.startContinuousRecognitionAsync(res, (e) => rej(new Error(e))));

    let endReason: CaptureEnd = "manual";
    let capture;
    try {
      capture = await startCapture(
        stream,
        {
          onPcm: (b) => { chunks.push(b); push.write(b); },
          onLevel: hooks.onLevel,
          onEnd: (reason) => { endReason = reason; push.close(); stopWaiting(); hooks.onProcessing?.(); },
        },
        { silenceMs: 6000, initialSilenceMs: 10000, maxMs: maxSeconds * 1000 },
      );
    } catch {
      push.close();
      await new Promise<void>((r) => recognizer.stopContinuousRecognitionAsync(() => r(), () => r()));
      recognizer.close();
      throw new Error("Este navegador no permite la grabación larga. Probá con Chrome.");
    }
    hooks.registerFinish?.(() => capture.finish());
    try {
      await done;
      clearTimeout(closeTimer);
      await new Promise<void>((r) => recognizer.stopContinuousRecognitionAsync(() => r(), () => r()));
    } finally {
      clearTimeout(closeTimer);
      secondsSent = capture.bytes / 32000;
      capture.stop();
      recognizer.close();
    }
    const transcript = parts.join(" ").trim();
    if (!transcript) throw new Error("No te escuché bien. Acercate al micrófono y probá de nuevo.");
    const nWords = transcript.split(/\s+/).length;
    return {
      transcript,
      seconds: Math.round(secondsSent),
      wordsPerMinute: secondsSent > 0 ? Math.round((nWords / secondsSent) * 60) : 0,
      accuracy: n ? Math.round(accSum / n) : 0,
      fluency: n ? Math.round(fluSum / n) : 0,
      pronScore: n ? Math.round(pronSum / n) : 0,
      words,
      endReason,
      audio: pcmToWav(chunks),
    };
  } finally {
    stopMic(stream);
    if (sent) recordStt(secondsSent);
  }
}
