"use client";

import { useState } from "react";
import Link from "next/link";
import { REAL_SOURCES, REAL_TASKS, type RealSource } from "@/lib/content/echt";
import { realState } from "@/lib/checkpoint";
import { levelFromProgress, type Level } from "@/lib/level";
import { addStudy, completeLesson, markDid, useHydrated, useProgress } from "@/lib/progress";
import { LessonPlayer } from "@/components/LessonPlayer";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

export default function EchtPage() {
  const hydrated = useHydrated();
  const p = useProgress();
  const [picked, setPicked] = useState<Level | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [heard, setHeard] = useState<{ source: RealSource; level: Level } | null>(null);
  if (!hydrated) return <main className="container" />;

  const today = new Date().toLocaleDateString("sv-SE");
  const { times } = realState(p.lessons, today);
  const level = picked ?? levelFromProgress(p.lessons);

  if (heard) {
    const tasks = REAL_TASKS[heard.level];
    return (
      <LessonPlayer
        steps={[{ kind: "free", ...tasks[times % tasks.length] }]}
        title={heard.source.name}
        level={heard.level}
        source="practice"
        onFinish={({ accuracy }) => {
          const { unlocked } = completeLesson(`echt/${today}`, accuracy, [], false);
          markDid("echt");
          addStudy(10 * 60); // lo que escuchaste afuera, que el contador no ve
          return { extraXp: 20, achievements: unlocked };
        }}
      />
    );
  }

  const list = REAL_SOURCES.filter((s) => s.levels.includes(level));
  const suggested = list[times % list.length];
  const active = list.find((s) => s.id === open) ?? suggested;
  return (
    <main className="container stack" style={{ paddingTop: 20 }}>
      <div className="h1">🌍 Alemán real</div>
      <p className="muted" style={{ margin: 0 }}>Todo el audio de la app es voz sintética, clara y pareja. Acá hay gente de verdad: entender la mitad ya está bien. Una vez por semana alcanza.</p>
      <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
        {LEVELS.map((lv) => (
          <button key={lv} className="btn" aria-pressed={lv === level} style={{ minHeight: 40, padding: "6px 12px", fontSize: 14, ...(lv === level ? { background: "var(--primary)", color: "var(--primary-ink)" } : {}) }} onClick={() => { setPicked(lv); setOpen(null); }}>{lv}</button>
        ))}
      </div>
      {list.map((s) => (
        <section key={s.id} className="card stack" style={{ gap: 10 }}>
          <button className="row" style={{ background: "none", border: 0, font: "inherit", color: "inherit", padding: 0, textAlign: "left", cursor: "pointer" }} onClick={() => setOpen(s.id)} aria-expanded={s === active}>
            <span style={{ fontSize: 28 }}>{s.emoji}</span>
            <span style={{ flex: 1 }}><b>{s.name}</b>{s === suggested && <span className="tag" style={{ marginLeft: 6 }}>para esta semana</span>}<span className="small muted" style={{ display: "block" }}>{s.by} · {s.what}</span></span>
          </button>
          {s === active && (
            <>
              <ol className="small" style={{ margin: 0, paddingLeft: 20 }}>
                <li>Escuchá 5 a 10 minutos <b>sin</b> leer nada. Anotá lo que pesques.</li>
                <li>Repetí el mismo tramo con subtítulos en alemán o con el texto, si hay.</li>
                <li>Volvé acá y escribí unas frases sobre eso.</li>
              </ol>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-block" style={{ textDecoration: "none" }}>▶ Abrir {s.name}</a>
              <button className="btn btn-primary btn-block" onClick={() => setHeard({ source: s, level })}>Ya lo escuché: escribir</button>
            </>
          )}
        </section>
      ))}
      <p className="small muted">Son programas ajenos a la app: se abren afuera y necesitan internet. {times > 0 && `Ya lo hiciste ${times} ${times === 1 ? "vez" : "veces"}.`}</p>
      <Link href="/" className="btn btn-block">Volver</Link>
    </main>
  );
}
