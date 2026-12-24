"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Step } from "@/lib/session";
import type { ListenQuestion } from "@/lib/curriculum";
import { compareLocal, matchFill, shuffle, tiles } from "@/lib/text";
import { checkFree, countSentences } from "@/lib/freecheck";
import { assessPronunciation, MicError, prewarmSpeech, SpeechNotConfigured, type PronunciationResult } from "@/lib/speech";
import { recordPronunciation, useProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";
import { DialoguePlayer } from "./Dialogue";
import { sfx } from "@/lib/sfx";
import { callAi } from "@/lib/ai";
import { getStudyLevel } from "@/lib/level";
import { AudioButtons } from "./Audio";
import { PronunciationReport } from "./PronunciationReport";
import { GENDER_ES, WordText } from "./WordText";
import { splitArticle, pluralFromNote } from "@/lib/vocab";
import type { CorrectionResult } from "@/app/api/correct/route";
import type { FreeResult } from "@/app/api/free/route";
import type { MistakeCategory, MistakeInput } from "@/lib/mistakes";

export type Status = "ok" | "almost" | "bad" | "skip";
export type Outcome = {
  status: Status;
  title?: string;
  detail?: ReactNode;
  bonusXp?: number;
  achievement?: string;
  aided?: boolean; // salió bien después de ver la respuesta: en el repaso la palabra no avanza
  gaveUp?: boolean; // «no me acuerdo»: se muestra la respuesta, vuelve al final, pero no resta un corazón
  // Para el registro de errores:
  answer?: string;
  expected?: string;
  category?: MistakeCategory;
  mistakes?: MistakeInput[];
};
type Props<S> = { step: S; locked: boolean; onResult: (o: Outcome) => void };

type StepOf<K extends Step["kind"]> = Extract<Step, { kind: K }>;

// ---------------- Tarjeta nueva ----------------
export function Intro({ step }: { step: StepOf<"intro"> }) {
  const v = step.vocab;
  const { voice } = useProgress();
  const { art } = splitArticle(v.de);
  const plural = pluralFromNote(v.note);
  return (
    <div className="stack center">
      <div className="prompt-label">Palabra nueva</div>
      <div className="intro-card stack center" style={{ gap: 8 }}>
        <div className="intro-emoji pop">{v.emoji ?? "🆕"}</div>
        <div className="big-word"><WordText de={v.de} /></div>
        <div className="h2 muted" style={{ margin: 0 }}>{v.es}</div>
        {art && <div className="chip">{art} = {GENDER_ES[art]}{plural ? ` · plural: ${plural}` : ""}</div>}
        <AudioButtons text={v.de} autoPlay size="big" />
      </div>
      {v.example && (
        <div className="card example row" style={{ textAlign: "left" }}>
          <div style={{ flex: 1 }}>
            <div className="prompt-label" style={{ marginBottom: 2 }}>Ejemplo</div>
            <div lang="de"><b>{v.example.de}</b></div>
            <div className="small muted">{v.example.es}</div>
          </div>
          <button className="btn btn-round" aria-label="Escuchar el ejemplo" onClick={() => void speak(v.example!.de, { voice }).catch(() => {})}>🔊</button>
        </div>
      )}
      {v.note && <div className="card small" style={{ textAlign: "left" }}>💡 {v.note}</div>}
    </div>
  );
}

// ---------------- Explicación previa ----------------
export function Explain({ step }: { step: StepOf<"explain"> }) {
  return (
    <div className="stack">
      <div className="prompt-label">Lo que vas a aprender</div>
      <div className="h1" style={{ margin: 0 }}>{step.title}</div>
      <div className="card"><b>Vas a aprender a:</b> {step.goal}</div>
      {step.paras.map((p, i) => <p key={i} style={{ margin: 0 }}>{p}</p>)}
      {step.words.length > 0 && (
        <div className="stack" style={{ gap: 6 }}>
          <div className="prompt-label" style={{ marginBottom: 0 }}>{step.words.length} palabras y frases nuevas</div>
          {step.words.map((w) => (
            <div key={w.de} className="row small" style={{ gap: 8 }}>
              <b style={{ flex: 1 }}><WordText de={w.de} /></b>
              <span className="muted" style={{ flex: 1 }}>{w.es}</span>
            </div>
          ))}
        </div>
      )}
      {step.rules.length > 0 && (
        <div className="card small">📐 <b>Gramática:</b> {step.rules.join(" · ")}</div>
      )}
      <div className="small muted">La lección va así: {step.words.length ? "palabras nuevas → " : ""}práctica → escucha o lectura → mini examen. Al final te dejo un resumen de todo lo que viste.</div>
    </div>
  );
}

// ---------------- Divisor entre partes ----------------
export function Section({ step }: { step: StepOf<"section"> }) {
  return (
    <div className="stack center" style={{ paddingTop: 40 }}>
      <div className="intro-emoji pop">{step.emoji}</div>
      <div className="h1" style={{ margin: 0 }}>{step.title}</div>
      <p className="muted" style={{ margin: 0 }}>{step.text}</p>
    </div>
  );
}

// ---------------- Opción múltiple ----------------
function Options({ options, answer, locked, onPick }: { options: string[]; answer: string; locked: boolean; onPick: (o: string) => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="stack">
      {options.map((o) => {
        const cls = !locked ? (picked === o ? "selected" : "") : o === answer ? "right" : picked === o ? "wrong" : "";
        return (
          <button key={o} className={`option ${cls}`} disabled={locked} onClick={() => { setPicked(o); onPick(o); }}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function Choice({ step, locked, onResult }: Props<StepOf<"choice">>) {
  const v = step.vocab;
  const deToEs = step.direction === "de-es";
  const answer = deToEs ? v.es : v.de;
  return (
    <div className="stack">
      <div className="prompt-label">{deToEs ? "¿Qué significa?" : "¿Cómo se dice en alemán?"}</div>
      <div className="row">
        <div className="big-word" style={{ flex: 1 }} lang={deToEs ? "de" : "es"}>{deToEs ? v.de : v.es}</div>
        {deToEs && <AudioButtons text={v.de} />}
      </div>
      <Options
        options={step.options}
        answer={answer}
        locked={locked}
        onPick={(o) =>
          onResult(o === answer
            ? { status: "ok" }
            : { status: "bad", detail: <>Correcto: <b>{answer}</b></>, answer: o, expected: answer, category: "vocabulario" })
        }
      />
    </div>
  );
}

export function Listen({ step, locked, onResult }: Props<StepOf<"listen">>) {
  return (
    <div className="stack">
      <div className="prompt-label">¿Qué escuchaste?</div>
      <div style={{ margin: "10px 0" }}><AudioButtons text={step.vocab.de} autoPlay size="big" /></div>
      <Options
        options={step.options}
        answer={step.vocab.de}
        locked={locked}
        onPick={(o) =>
          onResult(o === step.vocab.de
            ? { status: "ok", detail: <>«{step.vocab.de}» = {step.vocab.es}</> }
            : { status: "bad", detail: <>Era <b>{step.vocab.de}</b> ({step.vocab.es})</>, answer: o, expected: step.vocab.de, category: "comprensión auditiva" })
        }
      />
    </div>
  );
}

// ---------------- Pares mínimos: escuchar y elegir ----------------
export function Pair({ step, locked, onResult }: Props<StepOf<"pair">>) {
  const [options] = useState(() => shuffle(step.options));
  return (
    <div className="stack">
      <div className="prompt-label">¿Cuál escuchaste?</div>
      <div style={{ margin: "10px 0" }}><AudioButtons text={step.de} autoPlay size="big" /></div>
      <Options
        options={options}
        answer={step.de}
        locked={locked}
        onPick={(o) =>
          onResult(o === step.de
            ? { status: "ok", detail: <>«{step.de}» = {step.es}</> }
            : { status: "bad", detail: <>Era <b>{step.de}</b> ({step.es}). Escuchá la diferencia de nuevo con la tortuga 🐢.</>, answer: o, expected: step.de, category: "pronunciación" })
        }
      />
    </div>
  );
}

// ---------------- Armar la frase ----------------
export function Build({ step, locked, onResult }: Props<StepOf<"build">>) {
  const [bank] = useState(() => shuffle([...tiles(step.answer), ...step.extra]).map((t, i) => ({ t, i })));
  const [chosen, setChosen] = useState<number[]>([]);
  const sentence = chosen.map((i) => bank[i].t).join(" ");
  const check = () => {
    const ok = [step.answer, ...(step.alts ?? [])].some((a) => compareLocal(sentence, a, { ignoreCase: true }) === "correct");
    onResult(ok
      ? { status: "ok" }
      : { status: "bad", detail: <>Correcto: <b>{step.answer}</b></>, answer: sentence, expected: step.answer, category: "orden de palabras" });
  };
  return (
    <div className="stack">
      <div className="prompt-label">Armá la frase en alemán</div>
      <div className="h2">{step.es}</div>
      <div className="tiles answer-line">
        {chosen.map((i) => (
          <button key={i} lang="de" className="tile" disabled={locked} onClick={() => { sfx.tap(); setChosen(chosen.filter((x) => x !== i)); }}>
            {bank[i].t}
          </button>
        ))}
      </div>
      <div className="tiles">
        {bank.map(({ t, i }) => (
          <button key={i} lang="de" className={`tile ${chosen.includes(i) ? "used" : ""}`} disabled={locked} onClick={() => { sfx.tap(); setChosen([...chosen, i]); }}>
            {t}
          </button>
        ))}
      </div>
      {!locked && <button className="btn btn-primary btn-block" disabled={!chosen.length} onClick={check}>Comprobar</button>}
      {!locked && <GiveUp disabled={false} onGiveUp={() => onResult({ status: "bad", gaveUp: true, title: "Así se arma", detail: <>Correcto: <b>{step.answer}</b></>, answer: "", expected: step.answer, category: "orden de palabras" })} />}
    </div>
  );
}

/** «No me acuerdo»: muestra la respuesta sin pasar por la corrección. El ejercicio vuelve al final, pero no resta un corazón. */
function GiveUp({ disabled, onGiveUp }: { disabled: boolean; onGiveUp: () => void }) {
  return (
    <button type="button" className="btn btn-block" disabled={disabled} onClick={onGiveUp} style={{ opacity: 0.85 }}>
      🤷 No me acuerdo · ver la respuesta
    </button>
  );
}

// ---------------- Teclado con umlauts ----------------
function GermanInput({ value, onChange, onSubmit, disabled, placeholder }: { value: string; onChange: (v: string) => void; onSubmit: () => void; disabled: boolean; placeholder: string }) {
  return (
    <div className="stack">
      <input
        className="input"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && value.trim() && onSubmit()}
      />
      <div className="umlauts">
        {["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => (
          <button key={c} type="button" disabled={disabled} onClick={() => onChange(value + c)}>{c}</button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Dictado ----------------
export function Dictation({ step, locked, onResult }: Props<StepOf<"dictation">>) {
  const [value, setValue] = useState("");
  const check = () => {
    const v = compareLocal(value, step.de);
    if (v === "correct") onResult({ status: "ok", detail: <>«{step.de}» = {step.es}</> });
    else if (v === "almost") onResult({ status: "almost", title: "¡Casi!", detail: <>Se escribe: <b>{step.de}</b></>, answer: value, expected: step.de, category: "ortografía" });
    else onResult({ status: "bad", detail: <>Era: <b>{step.de}</b> ({step.es})</>, answer: value, expected: step.de, category: "comprensión auditiva" });
  };
  return (
    <div className="stack">
      <div className="prompt-label">Escribí lo que escuchás</div>
      <div style={{ margin: "10px 0" }}><AudioButtons text={step.de} autoPlay size="big" /></div>
      <GermanInput value={value} onChange={setValue} onSubmit={check} disabled={locked} placeholder="Escribí en alemán…" />
      {!locked && <button className="btn btn-primary btn-block" disabled={!value.trim()} onClick={check}>Comprobar</button>}
      {!locked && <GiveUp disabled={false} onGiveUp={() => onResult({ status: "bad", gaveUp: true, title: "Así se escribe", detail: <>Era: <b>{step.de}</b> ({step.es})</>, answer: "", expected: step.de, category: "ortografía" })} />}
    </div>
  );
}

// ---------------- Traducción libre (corrige Claude) ----------------
function CorrectionDetail({ r, answer }: { r: CorrectionResult; answer: string }) {
  return (
    <div className="stack" style={{ gap: 6 }}>
      <div>{r.feedback}</div>
      {r.corrected && r.corrected.trim() !== answer.trim() && (
        <div>Versión corregida: <b>{r.corrected}</b></div>
      )}
      {r.errors.length > 0 && (
        <ul className="error-list">
          {r.errors.map((e, i) => (
            <li key={i}>
              <span className="tag">{e.category}</span>
              <del>{e.fragment}</del> → <ins>{e.fix}</ins>
              <div className="small muted">{e.explanation}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Write({ step, locked, onResult }: Props<StepOf<"write">>) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const check = async () => {
    const answer = value.trim();
    // Camino rápido: coincide con una respuesta modelo → sin llamar a la IA.
    if (step.references.some((r) => compareLocal(answer, r) === "correct")) {
      onResult({ status: "ok", detail: <>«{answer}» ✓</> });
      return;
    }
    setLoading(true);
    try {
      const r = await callAi<CorrectionResult>("/api/correct", { es: step.es, references: step.references, answer, hint: step.hint, level: getStudyLevel() }, "correct");
      const status: Status = r.verdict === "correct" ? "ok" : r.verdict === "almost" ? "almost" : "bad";
      onResult({
        status,
        title: r.verdict === "correct" ? "¡Correcto!" : r.verdict === "almost" ? "¡Casi!" : "Revisemos",
        detail: <CorrectionDetail r={r} answer={answer} />,
        answer,
        expected: r.corrected || step.references[0],
        category: "significado",
        mistakes: r.errors.map((e) => ({ category: e.category, wrong: e.fragment, right: e.fix, explanation: e.explanation })),
      });
    } catch (e) {
      // Sin IA: comparación local contra las respuestas modelo.
      const local = step.references.map((r) => compareLocal(answer, r));
      const status: Status = local.includes("correct") ? "ok" : local.includes("almost") ? "almost" : "bad";
      onResult({
        status,
        detail: (
          <>
            {status !== "ok" && <>Respuesta esperada: <b>{step.references[0]}</b><br /></>}
            <span className="small muted">(Corrección sin IA: {(e as Error).message})</span>
          </>
        ),
        answer,
        expected: step.references[0],
        category: status === "almost" ? "ortografía" : "gramática",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stack">
      <div className="prompt-label">Traducí al alemán</div>
      <div className="h2">{step.es}</div>
      {step.hint && <div className="muted small">💡 {step.hint}</div>}
      <GermanInput value={value} onChange={setValue} onSubmit={check} disabled={locked || loading} placeholder="Escribí en alemán…" />
      {!locked && (
        <button className="btn btn-primary btn-block" disabled={!value.trim() || loading} onClick={check}>
          {loading ? <><span className="spinner" /> Corrigiendo…</> : "Comprobar"}
        </button>
      )}
      {!locked && (
        <GiveUp disabled={loading} onGiveUp={() => onResult({
          status: "bad", gaveUp: true, title: "Así se dice",
          detail: <>Se dice: <b>{step.references[0]}</b>{step.references.length > 1 && <><br /><span className="small muted">También: {step.references.slice(1, 3).join(" · ")}</span></>}</>,
          answer: "", expected: step.references[0], category: "vocabulario",
        })} />
      )}
    </div>
  );
}

// ---------------- Producción libre (corrige Claude) ----------------

export function FreeWrite({ step, locked, onResult }: Props<StepOf<"free">>) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [self, setSelf] = useState<boolean[]>(() => step.focus.map(() => false));
  const n = countSentences(value);
  const enough = n >= step.minSentences;
  const local = checkFree(value, step.minSentences);
  const blocked = local.blockers.length > 0;

  const check = async () => {
    const answer = value.trim();
    setLoading(true);
    setFailed(null);
    try {
      const r = await callAi<FreeResult>("/api/free", { prompt: step.prompt, focus: step.focus, answer, level: getStudyLevel(), minSentences: step.minSentences }, "correct");
      const status: Status = r.verdict === "correct" && r.usedFocus ? "ok" : r.verdict === "incorrect" ? "bad" : "almost";
      onResult({
        status,
        title: status === "ok" ? "¡Muy bien!" : status === "almost" ? "¡Casi!" : "Revisemos",
        detail: (
          <div className="stack" style={{ gap: 6 }}>
            <CorrectionDetail r={r} answer={answer} />
            {!r.usedFocus && <div className="small">💡 Te faltó usar: {(r.missingFocus?.length ? r.missingFocus : step.focus).join(" · ")}.</div>}
            {r.natural && r.natural.trim() !== answer && <div className="small muted">Otra forma de decirlo: <i>{r.natural}</i></div>}
          </div>
        ),
        answer,
        expected: r.corrected,
        category: "gramática",
        mistakes: r.errors.map((e) => ({ category: e.category, wrong: e.fragment, right: e.fix, explanation: e.explanation })),
      });
    } catch (e) {
      setFailed((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stack">
      <div className="prompt-label">Escribí con tus palabras</div>
      <div className="h2">{step.prompt}</div>
      <div className="muted small">Usá: {step.focus.join(" · ")}. Mínimo {step.minSentences} frases.</div>
      {step.hint && <div className="muted small">💡 {step.hint}</div>}
      <textarea
        className="input"
        style={{ minHeight: 120, resize: "vertical", fontFamily: "inherit" }}
        value={value}
        placeholder="Escribí en alemán…"
        disabled={locked || loading}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        onChange={(e) => setValue(e.target.value)}
      />
      <div className="umlauts">
        {["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => (
          <button key={c} type="button" disabled={locked || loading} onClick={() => setValue(value + c)}>{c}</button>
        ))}
      </div>
      {!locked && (
        <>
          {enough && local.blockers.map((b) => <div key={b} className="small" style={{ color: "var(--bad, #c0392b)" }}>⚠️ {b}</div>)}
          {enough && !blocked && local.tips.map((t) => <div key={t} className="small muted">✏️ {t}</div>)}
          <button className="btn btn-primary btn-block" disabled={!enough || blocked || loading} onClick={check}>
            {loading ? <><span className="spinner" /> Corrigiendo…</> : enough ? "Corregir" : `Faltan frases (${n}/${step.minSentences})`}
          </button>
          {failed && (
            <div className="stack">
              <div className="small muted">No pude corregirlo con IA: {failed}</div>
              <div className="small"><b>Revisalo vos:</b> marcá lo que usaste de verdad.</div>
              {step.focus.map((f, i) => (
                <label key={f} className="small" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={self[i]} onChange={(e) => setSelf(self.map((v, j) => (j === i ? e.target.checked : v)))} /> {f}
                </label>
              ))}
              <button
                className="btn btn-primary"
                onClick={() => {
                  const missing = step.focus.filter((_, i) => !self[i]);
                  onResult({
                    status: "almost",
                    title: missing.length ? "Anotado" : "Anotado: usaste todo",
                    detail: <div className="small">{missing.length ? <>Te faltó usar: {missing.join(" · ")}. </> : null}Sin IA no puedo revisar la gramática: cuenta como «casi».</div>,
                    answer: value.trim(),
                  });
                }}
              >
                Terminar con mi revisión
              </button>
              <button className="btn" onClick={() => onResult({ status: "skip", title: "Ejercicio salteado" })}>Saltear este ejercicio</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ---------------- Hablar (evalúa Azure) ----------------
export const PASS_SCORE = 70;

export function Speak({ step, locked, onResult }: Props<StepOf<"speak">>) {
  const [phase, setPhase] = useState<"idle" | "listening" | "processing">("idle");
  const [level, setLevel] = useState(0);
  const finishRef = useRef<(() => void) | null>(null);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [typing, setTyping] = useState(false);
  useEffect(() => prewarmSpeech(), []);
  // De memoria: el alemán aparece recién después del primer intento.
  const hidden = Boolean(step.recall) && !result && !locked;
  if (typing) return <Write step={{ kind: "write", es: step.es, references: [step.de], vocab: step.vocab }} locked={locked} onResult={onResult} />;

  const record = async () => {
    setPhase("listening");
    setError(null);
    try {
      const r = await assessPronunciation(step.de, {
        onLevel: setLevel,
        onProcessing: () => setPhase("processing"),
        registerFinish: (f) => { finishRef.current = f; },
      });
      setResult(r);
      setAttempts((a) => a + 1);
      const newBadge = recordPronunciation(r.pronScore);
      if (r.pronScore >= PASS_SCORE) {
        onResult({
          status: "ok",
          title: r.pronScore >= 90 ? "Ausgezeichnet! 🎉" : "¡Bien dicho!",
          bonusXp: r.pronScore >= 90 ? 5 : 0,
          achievement: newBadge ? "pron90" : undefined,
          detail: <>Pronunciación: <b>{r.pronScore}/100</b></>,
          aided: Boolean(step.recall) && attempts > 0,
        });
      }
    } catch (e) {
      if (e instanceof SpeechNotConfigured) setNotConfigured(true);
      else {
        setError(e instanceof MicError ? e.message : (e as Error).message || "No pude usar el micrófono.");
      }
    } finally {
      setPhase("idle");
      setLevel(0);
      finishRef.current = null;
    }
  };

  return (
    <div className="stack center">
      <div className="prompt-label">{step.recall ? "¿Cómo se dice en alemán? Decilo de memoria" : "Decilo en voz alta"}</div>
      {hidden ? <div className="big-word">{step.es}</div> : (
        <>
          <div className="big-word" lang="de">{step.de}</div>
          <div className="muted">{step.es}</div>
          <AudioButtons text={step.de} />
        </>
      )}
      {notConfigured ? (
        <div className="notice" style={{ textAlign: "left" }}>
          La evaluación de pronunciación necesita Azure Speech. Configurá <code>AZURE_SPEECH_KEY</code> y{" "}
          <code>AZURE_SPEECH_REGION</code> en <code>.env.local</code> (ver README).
          <div style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => onResult({ status: "skip", title: "Ejercicio salteado" })}>Saltear</button>
          </div>
        </div>
      ) : (
        <>
          <div>
            <button
              className={`btn btn-round btn-mic ${phase === "listening" ? "recording" : ""}`}
              style={phase === "listening" ? { boxShadow: `0 0 0 ${6 + level * 26}px rgba(214,69,61,0.28)` } : undefined}
              onClick={() => (phase === "listening" ? finishRef.current?.() : void record())}
              disabled={phase === "processing" || locked}
              aria-label={phase === "listening" ? "Terminé" : "Grabar"}
            >
              {phase === "processing" ? <span className="spinner" /> : phase === "listening" ? "✓" : "🎤"}
            </button>
          </div>
          <div className="muted small">
            {phase === "listening" ? "Te escucho… se corta solo cuando terminás, o tocá ✓" : phase === "processing" ? "Analizando tu pronunciación…" : "Tocá el micrófono y decí la frase"}
          </div>
        </>
      )}
      {hidden && phase === "idle" && (
        <>
          <button className="btn" onClick={() => setTyping(true)}>⌨️ Prefiero escribirla</button>
          <GiveUp disabled={false} onGiveUp={() => onResult({
            status: "bad", gaveUp: true, title: "Así se dice",
            detail: <>Se dice: <b>{step.de}</b></>, answer: "", expected: step.de, category: "vocabulario",
          })} />
        </>
      )}
      {error && !locked && (
        <div className="notice" style={{ textAlign: "left" }}>
          {error}
          <div style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => onResult({ status: "skip", title: "Ejercicio salteado" })}>Saltear este ejercicio</button>
          </div>
        </div>
      )}
      {result && <PronunciationReport result={result} reference={step.de} />}
      {!locked && result && result.pronScore < PASS_SCORE && (
        <div className="row" style={{ justifyContent: "center" }}>
          <span className="muted small">Necesitás {PASS_SCORE} para aprobar. Escuchá de nuevo y probá otra vez.</span>
          {attempts >= 2 && (
            <button className="btn" onClick={() => onResult({
              status: "almost",
              title: "Seguí practicando",
              detail: <>Último puntaje: {result.pronScore}/100. La anoto en «Mis errores» para practicarla.</>,
              category: "pronunciación",
              answer: result.words.filter((w) => w.score < PASS_SCORE).map((w) => `${w.word} (${w.score})`).join(", ") || result.recognized,
              expected: step.de,
            })}>
              Seguir
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------- Pregunta con explicación (generada por IA) ----------------
export function Quiz({ step, locked, onResult }: Props<StepOf<"quiz">>) {
  return (
    <div className="stack">
      <div className="prompt-label">Elegí la opción correcta</div>
      <div className="h2">{step.question}</div>
      <Options
        options={step.options}
        answer={step.answer}
        locked={locked}
        onPick={(o) =>
          onResult(o === step.answer
            ? { status: "ok", detail: step.explanation }
            : { status: "bad", detail: <>Correcto: <b>{step.answer}</b>. {step.explanation}</>, answer: o, expected: step.answer, category: step.category, mistakes: [{ category: step.category, wrong: o, right: step.answer, explanation: step.explanation }] })
        }
      />
    </div>
  );
}

// ---------------- Regla de gramática ----------------
export function Rule({ step }: { step: StepOf<"rule"> }) {
  const { voice } = useProgress();
  const r = step.rule;
  return (
    <div className="stack">
      <div className="prompt-label">Gramática · {step.n} de {step.total}</div>
      <div className="h2" style={{ margin: 0 }}>{r.title}</div>
      {r.body.map((p, i) => <p key={i} style={{ margin: 0 }}>{p}</p>)}
      {r.table && (
        <div className="table-wrap">
          <table className="gtable">
            <thead><tr>{r.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {r.table.rows.map((row, i) => (
                <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {r.examples?.map((e) => (
        <div key={e.de} className="card row" style={{ padding: 12 }}>
          <div style={{ flex: 1 }}>
            <div lang="de"><b>{e.de}</b></div>
            <div className="small muted">{e.es}</div>
          </div>
          <button className="btn btn-round" aria-label="Escuchar" onClick={() => void speak(e.de, { voice }).catch(() => {})}>🔊</button>
        </div>
      ))}
    </div>
  );
}

// ---------------- Pregunta de comprensión (escucha y lectura) ----------------
function QuestionBlock({ q, locked, onResult, category, placeholder }: { q: ListenQuestion; locked: boolean; onResult: (o: Outcome) => void; category: MistakeCategory; placeholder: string }) {
  const [value, setValue] = useState("");
  const bad = (picked: string, right: string): Outcome => ({
    status: "bad",
    detail: <><b>Correcto: {right}.</b>{q.why ? ` ${q.why}` : ""}</>,
    answer: picked,
    expected: right,
    category,
    mistakes: [{ category, wrong: picked, right, explanation: q.why }],
  });
  const good = (): Outcome => ({ status: "ok", detail: q.why });

  if (q.type === "fill") {
    const check = () => onResult(matchFill(value, q.answers) ? good() : bad(value.trim(), q.answers[0]));
    return (
      <div className="stack">
        <input
          className="input"
          value={value}
          placeholder={q.hint ?? placeholder}
          disabled={locked}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          inputMode="text"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && value.trim() && check()}
        />
        {!locked && <button className="btn btn-primary btn-block" disabled={!value.trim()} onClick={check}>Comprobar</button>}
      </div>
    );
  }
  const options = q.type === "tf" ? ["Verdadero", "Falso"] : q.options;
  const right = q.type === "tf" ? (q.answer ? "Verdadero" : "Falso") : q.answer;
  return <Options options={options} answer={right} locked={locked} onPick={(o) => onResult(o === right ? good() : bad(o, right))} />;
}


// ---------------- Escucha larga: diálogo + preguntas ----------------
export function ListenQ({ step, locked, onResult }: Props<StepOf<"listenq">>) {
  const { question: q, dialogue: d, hints = [] } = step;
  const [answered, setAnswered] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showText, setShowText] = useState(false);
  const report = (o: Outcome) => { setAnswered(true); onResult(o); };
  return (
    <div className="stack">
      <div className="prompt-label">Escucha · pregunta {step.n} de {step.total}</div>
      <div className="small muted">{d.title} · {d.setting}</div>
      <DialoguePlayer dialogue={d} autoPlay={step.n === 1} reveal={locked || answered || showText} />
      {!locked && !answered && (
        <div className="row" style={{ justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
          {hints.length > 0 && <button className="btn" onClick={() => setShowHints((v) => !v)}>💡 Palabras clave</button>}
          <button className="btn" onClick={() => setShowText((v) => !v)} title="Podés leerlo si te cuesta, pero practicás menos la escucha">👁 {showText ? "Ocultar el texto" : "Ver el texto"}</button>
        </div>
      )}
      {showHints && !locked && !answered && (
        <div className="notice small" style={{ textAlign: "left" }}>
          {hints.map((h) => <div key={h.de}><b lang="de">{h.de}</b> = {h.es}</div>)}
        </div>
      )}
      {q.type === "tf" && <div className="prompt-label">¿Verdadero o falso?</div>}
      <div className="h2" style={{ margin: 0 }}>{q.q}</div>
      <QuestionBlock q={q} locked={locked} onResult={report} category="comprensión auditiva" placeholder="Escribí lo que escuchaste…" />
    </div>
  );
}

// ---------------- Lectura: texto + preguntas ----------------
export function ReadQ({ step, locked, onResult }: Props<StepOf<"readq">>) {
  const { reading: r, question: q } = step;
  const { voice } = useProgress();
  const [answered, setAnswered] = useState(false);
  const [translated, setTranslated] = useState(false);
  const report = (o: Outcome) => { setAnswered(true); onResult(o); };
  return (
    <div className="stack">
      <div className="prompt-label">Lectura · pregunta {step.n} de {step.total}</div>
      <div className="card stack" style={{ gap: 10, textAlign: "left" }}>
        <div className="h2" style={{ margin: 0 }} lang="de">{r.title}</div>
        {r.text.map((p, i) => (
          <div key={i}>
            <p lang="de" style={{ margin: 0 }}>{p}</p>
            {(locked || answered || translated) && <p className="small muted" style={{ margin: "4px 0 0" }}>{r.translation[i]}</p>}
          </div>
        ))}
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn" onClick={() => void speak(r.text.join(" "), { voice }).catch(() => {})}>🔊 Escuchar el texto</button>
          {!locked && !answered && <button className="btn" onClick={() => setTranslated((v) => !v)}>🇦🇷 {translated ? "Ocultar traducción" : "Ver traducción"}</button>}
        </div>
      </div>
      {q.type === "tf" && <div className="prompt-label">¿Verdadero o falso?</div>}
      <div className="h2" style={{ margin: 0 }}>{q.q}</div>
      <QuestionBlock q={q} locked={locked} onResult={report} category="significado" placeholder="Escribí tu respuesta…" />
    </div>
  );
}

// ---------------- Completar la frase ----------------
export function Cloze({ step, locked, onResult }: Props<StepOf<"cloze">>) {
  const [picked, setPicked] = useState<string | null>(null);
  const done = locked || picked !== null;
  const category = step.category ?? "gramática";
  const full = step.sentence.replace("___", step.answer);
  const parts = step.sentence.split("___");
  return (
    <div className="stack">
      <div className="prompt-label">Completá la frase</div>
      <div className="h2" lang="de" style={{ margin: 0 }}>
        {parts[0]}<span className="blank">{done ? step.answer : "\u00a0\u00a0\u00a0\u00a0\u00a0"}</span>{parts[1]}
      </div>
      <div className="muted">{step.es}</div>
      {done && <AudioButtons text={full} />}
      <Options
        options={step.options}
        answer={step.answer}
        locked={locked}
        onPick={(o) => {
          setPicked(o);
          onResult(o === step.answer
            ? { status: "ok", detail: step.explanation ?? <span lang="de">{full}</span> }
            : { status: "bad", detail: <>Correcto: <b>{step.answer}</b>. {step.explanation}</>, answer: o, expected: step.answer, category, mistakes: [{ category, wrong: o, right: step.answer, explanation: step.explanation }] });
        }}
      />
    </div>
  );
}
