"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { UNITS, lessonKey, type Unit } from "@/lib/curriculum";
import { TOPIC_CATEGORIES } from "@/lib/trunk";
import { daysSince } from "@/lib/goal";
import { levelFromProgress, type Level } from "@/lib/level";
import { RESCUE, prepSteps, prepare, type Phrase } from "@/lib/prepare";
import type { Step } from "@/lib/session";
import { addOwnPhrase, logPerson, removeOwnPhrase, useHydrated, useProgress, type Progress } from "@/lib/progress";
import { normalize } from "@/lib/text";
import { callAi } from "@/lib/ai";
import { AudioButtons } from "@/components/Audio";
import { LessonPlayer } from "@/components/LessonPlayer";
import type { PhraseResult } from "@/app/api/phrase/route";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];
const levelOf = (u: Unit): Level => u.level ?? "A1";
const started = (p: Progress, u: Unit) => u.lessons.some((l) => p.lessons[lessonKey(u.id, l.id)]);
const pill = (on: boolean) => ({ minHeight: 40, padding: "6px 12px", fontSize: 14, ...(on ? { background: "var(--primary)", color: "var(--primary-ink)", borderColor: "var(--primary)" } : {}) });
const fold = (t: string) => normalize(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function Line({ p }: { p: Phrase }) {
  return (
    <div className="row" style={{ gap: 10, alignItems: "center" }}>
      <span style={{ flex: 1 }}><b lang="de">{p.de}</b><span className="small muted" style={{ display: "block" }}>{p.es}</span></span>
      <AudioButtons text={p.de} />
    </div>
  );
}

/** Después de la charla: lo que quisiste decir y no te salió. Se guarda como frase propia y entra al repaso. */
function NotSaid({ topic, level }: { topic: string; level: Level }) {
  const p = useProgress();
  const [es, setEs] = useState("");
  const [de, setDe] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const own = Object.entries(p.own).filter(([, o]) => !o.off).sort((a, b) => (a[1].at < b[1].at ? 1 : -1));

  const ask = async () => {
    setBusy(true); setMsg(""); setNote("");
    try {
      const r = await callAi<PhraseResult>("/api/phrase", { es: es.trim(), topic, level }, "correct");
      setDe(r.de); setNote(r.note);
    } catch (e) {
      setMsg(`No pude buscarla (${(e as Error).message}). Escribila vos y guardala igual.`);
    }
    setBusy(false);
  };
  const save = () => {
    if (!addOwnPhrase(de, es)) return;
    setEs(""); setDe(""); setNote(""); setMsg("✅ Guardada: entra en tu repaso desde mañana.");
  };

  return (
    <section className="card stack" style={{ gap: 10 }}>
      <b>📝 Lo que no supiste decir</b>
      <span className="small muted">Anotá en español lo que quisiste decir y no te salió. Es lo que más te conviene repasar.</span>
      <input className="input" aria-label="Lo que quisiste decir, en español" placeholder="Ej.: me quedé sin batería" maxLength={160} value={es} onChange={(e) => { setEs(e.target.value); setMsg(""); }} />
      <button className="btn btn-block" disabled={!es.trim() || busy} onClick={() => void ask()}>{busy ? <span className="spinner" /> : "¿Cómo se dice? (IA)"}</button>
      <input className="input" lang="de" aria-label="La frase en alemán" placeholder="La frase en alemán" maxLength={160} value={de} onChange={(e) => setDe(e.target.value)} />
      {note && <span className="small muted">💡 {note}</span>}
      <button className="btn btn-primary btn-block" disabled={!es.trim() || !de.trim() || busy} onClick={save}>Guardar en mi repaso</button>
      {msg && <span className="small" role="status">{msg}</span>}
      {own.length > 0 && (
        <details>
          <summary className="small" style={{ cursor: "pointer" }}>Mis frases ({own.length})</summary>
          <div className="stack" style={{ gap: 8, marginTop: 8 }}>
            {own.map(([d, o]) => (
              <div key={d} className="row" style={{ gap: 8 }}>
                <div style={{ flex: 1 }}><Line p={{ de: d, es: o.es }} /></div>
                <button className="btn" style={{ minHeight: 40, padding: "6px 10px" }} aria-label={`Borrar «${d}»`} onClick={() => removeOwnPhrase(d)}>✕</button>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

export default function PrepararPage() {
  const hydrated = useHydrated();
  const p = useProgress();
  const [picked, setPicked] = useState<Level | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [unitId, setUnitId] = useState<string | null>(null);
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [practiced, setPracticed] = useState(false);
  const all = useMemo(() => UNITS.filter((u) => prepare(u.id)), []);

  // El tema va en la dirección: al volver de la charla con la IA se sigue donde estabas.
  useEffect(() => {
    const read = () => { setUnitId(new URLSearchParams(window.location.search).get("tema")); setSteps(null); };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const choose = (id: string | null) => {
    window.history.pushState(null, "", id ? `/preparar?tema=${id}` : "/preparar");
    setUnitId(id); setPracticed(false); window.scrollTo(0, 0);
  };

  if (!hydrated) return <main className="container" />;
  const prep = unitId ? prepare(unitId) : null;
  const today = new Date().toLocaleDateString("sv-SE");
  const persona = daysSince(p.lessons, "persona", today);

  if (prep && steps) {
    return (
      <LessonPlayer
        steps={steps}
        title={`Charla: ${prep.unit.title}`}
        level={levelOf(prep.unit)}
        source="practice"
        onExit={() => { setSteps(null); window.scrollTo(0, 0); }}
        onFinish={() => { setPracticed(true); return { extraXp: 15 }; }}
      />
    );
  }

  if (prep) {
    const { unit, phrases, questions } = prep;
    return (
      <main className="container stack" style={{ paddingTop: 20 }}>
        <div className="h1">{unit.emoji} {unit.title}</div>
        <p className="muted" style={{ margin: 0 }}>Unos 10 minutos antes de hablar. Lo de abajo te sirve de machete durante la charla.</p>
        <button className={`btn btn-block ${practiced ? "" : "btn-primary"}`} onClick={() => { setSteps(prepSteps(prep)); window.scrollTo(0, 0); }}>{practiced ? "✅ Practicar otra vez" : "1. Practicar en voz alta (~7 min)"}</button>
        <Link href={`/chat/${unit.id}`} className={`btn btn-block ${practiced ? "btn-primary" : ""}`} style={{ textDecoration: "none" }}>2. Ensayar la charla con la IA (~3 min)</Link>
        <section className="card stack" style={{ gap: 12 }}>
          <b>🗣️ Para decir</b>
          {phrases.map((x) => <Line key={x.de} p={x} />)}
        </section>
        <section className="card stack" style={{ gap: 12 }}>
          <b>👂 Lo que te pueden preguntar</b>
          {questions.map(({ q, reply }) => (
            <div key={q.de} className="stack" style={{ gap: 4 }}>
              <Line p={q} />
              <span className="small">{reply ? <>Una respuesta posible: <span lang="de">{reply.de}</span> <span className="muted">({reply.es})</span></> : "Pensá qué contestarías vos."}</span>
            </div>
          ))}
        </section>
        <section className="card stack" style={{ gap: 12 }}>
          <b>🛟 Si te trabás</b>
          {RESCUE.map((x) => <Line key={x.de} p={x} />)}
        </section>
        <section className="card stack" style={{ gap: 10 }}>
          <b>3. Después de hablar con la persona</b>
          <button className="btn btn-block" disabled={persona === 0} onClick={() => logPerson()}>{persona === 0 ? "✅ Anotado hoy" : "Hoy hablé media hora"}</button>
        </section>
        <NotSaid topic={unit.title} level={levelOf(unit)} />
        <button className="btn btn-block" onClick={() => choose(null)}>Elegir otro tema</button>
      </main>
    );
  }

  const level = picked ?? levelFromProgress(p.lessons);
  const q = fold(query);
  const cats = TOPIC_CATEGORIES.filter((c) => all.some((u) => levelOf(u) === level && c.units.includes(u.id)));
  const active = cats.find((c) => c.id === cat);
  // Buscando se mira en todos los niveles; primero lo que ya estudiaste.
  const list = all
    .filter((u) => (q ? fold(`${u.title} ${u.description}`).includes(q) : levelOf(u) === level && (!active || active.units.includes(u.id))))
    .sort((a, b) => Number(started(p, b)) - Number(started(p, a)));

  return (
    <main className="container stack" style={{ paddingTop: 20 }}>
      <div className="h1">🧑‍🤝‍🧑 Preparar la charla</div>
      <p className="muted" style={{ margin: 0 }}>Para antes de hablar con una persona: elegí de qué van a hablar y en 10 minutos tenés frases, preguntas probables y una práctica. Después anotás lo que no te salió y entra en tu repaso.</p>
      <input className="input" type="search" aria-label="Buscar tema" placeholder="Buscar: viaje, trabajo, médico…" value={query} onChange={(e) => setQuery(e.target.value)} />
      {!q && (
        <>
          <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
            {LEVELS.map((lv) => <button key={lv} className="btn" aria-pressed={lv === level} style={pill(lv === level)} onClick={() => { setPicked(lv); setCat(null); }}>{lv}</button>)}
          </div>
          <select className="select" aria-label="Tipo de tema" value={active?.id ?? ""} onChange={(e) => setCat(e.target.value || null)}>
            <option value="">Todos los temas</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
          </select>
        </>
      )}
      <div className="stack" style={{ gap: 8 }}>
        {list.map((u) => (
          <button key={u.id} className="card row" style={{ padding: 12, textAlign: "left" }} onClick={() => choose(u.id)}>
            <span style={{ fontSize: 26 }}>{u.emoji}</span>
            <span style={{ flex: 1 }}>
              <b>{u.title}</b>{q && <span className="tag" style={{ marginLeft: 6 }}>{levelOf(u)}</span>}{started(p, u) && <span className="tag" style={{ marginLeft: 6 }}>ya lo viste</span>}
              <span className="small muted" style={{ display: "block" }}>{u.description}</span>
            </span>
            <span>›</span>
          </button>
        ))}
        {list.length === 0 && <div className="muted">No encontré ese tema. Probá con una palabra más general.</div>}
      </div>
      <NotSaid topic="" level={level} />
      <Link href="/" className="btn btn-block">Volver</Link>
    </main>
  );
}
