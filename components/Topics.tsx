"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TOPIC_PREV, UNITS, getUnit, isTrunk, lessonKey, type Unit } from "@/lib/curriculum";
import { levelFromProgress, type Level } from "@/lib/level";
import { isUnlocked, useHydrated, useProgress, type Progress } from "@/lib/progress";
import { TOPIC_CATEGORIES, TOPIC_GATE } from "@/lib/trunk";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];
const topicsOf = (level: Level) => UNITS.filter((u) => !isTrunk(u.id) && (u.level ?? "A1") === level);
const coreOf = (u: Unit) => u.lessons.filter((l) => !l.bonus);
const isDone = (p: Progress, u: Unit) => coreOf(u).every((l) => p.lessons[lessonKey(u.id, l.id)]);
/** Se abren todos juntos, al terminar la unidad del camino que da la base del nivel. */
const isOpen = (p: Progress, level: Level) => topicsOf(level).some((u) => p.lessons[TOPIC_PREV[lessonKey(u.id, coreOf(u)[0].id)]]);

/** Tarjeta al final de cada nivel del camino. */
export function TopicsCard({ level }: { level: Level }) {
  const p = useProgress();
  const topics = topicsOf(level);
  const done = topics.filter((u) => isDone(p, u)).length;
  return (
    <Link href={`/temas?nivel=${level}`} className="card row" style={{ textDecoration: "none", color: "inherit", textAlign: "left", marginTop: 24 }}>
      <span style={{ fontSize: 30 }}>🧭</span>
      <span style={{ flex: 1 }}>
        <b>Temas de {level} · {done}/{topics.length}</b>
        <span className="small muted" style={{ display: "block" }}>
          {isOpen(p, level) ? "Opcionales: elegí los que te interesen." : `Opcionales. Se abren al terminar «${getUnit(TOPIC_GATE[level])!.title}».`}
        </span>
      </span>
      <span>›</span>
    </Link>
  );
}

function Topic({ unit, p }: { unit: Unit; p: Progress }) {
  const core = coreOf(unit);
  const done = core.filter((l) => p.lessons[lessonKey(unit.id, l.id)]).length;
  const chat = Boolean(p.lessons[lessonKey(unit.id, core[0].id)]);
  return (
    <details className="card" style={{ padding: 12 }}>
      <summary className="row" style={{ cursor: "pointer", listStyle: "none" }}>
        <span style={{ fontSize: 26 }}>{done === core.length ? "✅" : unit.emoji}</span>
        <span style={{ flex: 1 }}>
          <b>{unit.title}</b>
          <span className="small muted" style={{ display: "block" }}>{unit.description}</span>
        </span>
        <span className="small muted">{done > 0 && done < core.length ? `${done}/${core.length} ` : ""}▾</span>
      </summary>
      <div className="stack" style={{ gap: 6, marginTop: 10 }}>
        {unit.lessons.map((l) => {
          const key = lessonKey(unit.id, l.id);
          const label = <>{p.lessons[key] ? "✓" : isUnlocked(p, key) ? l.icon ?? l.vocab[0]?.emoji ?? "★" : "🔒"} {l.title}</>;
          return isUnlocked(p, key)
            ? <Link key={key} href={`/lesson/${key}`} className="btn btn-block" style={{ textDecoration: "none" }}>{label}</Link>
            : <span key={key} className="small muted">{label}</span>;
        })}
        {chat
          ? <Link href={`/chat/${unit.id}`} className="btn btn-block" style={{ textDecoration: "none" }}>💬 Charla: {unit.chat.title}</Link>
          : <span className="small muted">🔒 Charla: {unit.chat.title}</span>}
      </div>
    </details>
  );
}

/** Pantalla «Temas»: todo lo opcional, por nivel y por interés. */
export default function Topics() {
  const hydrated = useHydrated();
  const p = useProgress();
  const [picked, setPicked] = useState<Level | null>(null);
  const [cat, setCat] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("nivel");
    if (LEVELS.includes(q as Level)) setPicked(q as Level);
  }, []);

  if (!hydrated) return <main className="container" />;
  const level = picked ?? levelFromProgress(p.lessons);
  const topics = topicsOf(level);
  const cats = TOPIC_CATEGORIES.filter((c) => topics.some((u) => c.units.includes(u.id)));
  const active = cats.find((c) => c.id === cat);
  const shown = active ? topics.filter((u) => active.units.includes(u.id)) : topics;
  const pill = (on: boolean) => ({ minHeight: 40, padding: "6px 12px", fontSize: 14, ...(on ? { background: "var(--primary)", color: "var(--primary-ink)", borderColor: "var(--primary)" } : {}) });

  return (
    <main className="container stack" style={{ paddingTop: 20 }}>
      <div className="h1">🧭 Temas</div>
      <p className="muted" style={{ margin: 0 }}>Son opcionales y van en el orden que quieras. Suman palabras, lectura, escucha y charlas sobre lo que te interese.</p>
      <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
        {LEVELS.map((lv) => <button key={lv} className="btn" aria-pressed={lv === level} style={pill(lv === level)} onClick={() => { setPicked(lv); setCat(null); }}>{lv}</button>)}
      </div>
      {!isOpen(p, level) && <div className="notice">🔒 Los temas de {level} se abren al terminar «{getUnit(TOPIC_GATE[level])!.title}» en el camino: con esa base ya los vas a entender.</div>}
      <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
        <button className="btn" aria-pressed={!active} style={pill(!active)} onClick={() => setCat(null)}>Todos</button>
        {cats.map((c) => <button key={c.id} className="btn" aria-pressed={c === active} style={pill(c === active)} onClick={() => setCat(c.id)}>{c.emoji} {c.label}</button>)}
      </div>
      <div className="small muted">{shown.filter((u) => isDone(p, u)).length} de {shown.length} hechos</div>
      <div className="stack" style={{ gap: 8 }}>
        {shown.map((u) => <Topic key={u.id} unit={u} p={p} />)}
      </div>
    </main>
  );
}
