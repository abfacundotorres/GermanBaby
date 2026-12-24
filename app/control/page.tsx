"use client";

import { useState } from "react";
import Link from "next/link";
import { getLesson } from "@/lib/curriculum";
import { buildControl, controlState, CONTROL_EVERY, weakLessons, type ControlItem } from "@/lib/checkpoint";
import { completeLesson, creditWord, markDid, reviewItem, useHydrated, useProgress } from "@/lib/progress";
import { LessonPlayer } from "@/components/LessonPlayer";

export default function ControlPage() {
  const hydrated = useHydrated();
  const p = useProgress();
  const [run, setRun] = useState<{ items: ControlItem[]; key: string } | null>(null);
  const [weak, setWeak] = useState<string[] | null>(null);
  if (!hydrated) return <main className="container" />;

  if (run) {
    return (
      <LessonPlayer
        steps={run.items.map((i) => i.step)}
        title="Control"
        source="review"
        onStepResult={(step, result) => {
          if (!("vocab" in step) || !step.vocab) return;
          // Una palabra fallada vuelve al repaso; una acertada solo cuenta si ya le tocaba.
          if (result === "bad") reviewItem(step.vocab.de, "bad"); else if (result === "ok") creditWord(step.vocab.de);
        }}
        recap={weak && (
          <div className="card stack" style={{ textAlign: "left", gap: 8 }}>
            {weak.length === 0 ? <b>Todo esto lo tenés firme.</b> : <>
              <b>Lo que conviene mirar de nuevo</b>
              {weak.map((k) => {
                const [u, l] = k.split("/");
                const f = getLesson(u, l);
                return f && <Link key={k} href={`/resumen/${k}`} className="small" style={{ textDecoration: "underline" }}>{f.unit.emoji} {f.unit.title} · {f.lesson.title}</Link>;
              })}
              <span className="small muted">Los ejercicios que fallaste vuelven solos en el plan desde mañana, y las palabras, en el repaso.</span>
            </>}
          </div>
        )}
        onFinish={({ accuracy, results }) => {
          setWeak(weakLessons(run.items, results.filter((r) => !r.ok).map((r) => r.step)));
          const { stars } = completeLesson(run.key, accuracy, [], false);
          markDid("control");
          return { extraXp: 20, stars };
        }}
      />
    );
  }

  const st = controlState(p.lessons);
  const past = Object.entries(p.lessons).filter(([k]) => k.startsWith("control/")).sort((a, b) => (a[1].completedAt < b[1].completedAt ? 1 : -1));
  return (
    <main className="container center stack" style={{ paddingTop: 30 }}>
      <div className="mascot">🧪</div>
      <div className="h1">Control</div>
      <p className="muted">Unos 15 ejercicios de lecciones viejas, casi todos de escribir, armar o decir. Es para ver qué te quedó, no para aprobar: lo que falles vuelve al plan.</p>
      {st.count >= 5
        ? <button className="btn btn-primary btn-block" onClick={() => setRun({ items: buildControl(p.lessons), key: st.key })}>Empezar</button>
        : <p className="muted small">Se activa con 5 lecciones hechas.</p>}
      <p className="muted small">{st.due ? "Ya te toca uno." : `El próximo te toca en ${st.missing} ${st.missing === 1 ? "lección" : "lecciones"} (cada ${CONTROL_EVERY}), pero podés hacerlo cuando quieras.`}</p>
      {past.length > 0 && (
        <div className="card stack" style={{ textAlign: "left", gap: 6 }}>
          <b>Tus controles</b>
          {past.slice(0, 8).map(([k, v]) => (
            <div key={k} className="row small" style={{ justifyContent: "space-between" }}>
              <span>{new Date(v.completedAt).toLocaleDateString("es-AR")} · con {k.slice(8)} lecciones</span><b>{Math.round(v.bestAccuracy * 100)} %</b>
            </div>
          ))}
        </div>
      )}
      <Link href="/" className="btn btn-block">Volver</Link>
    </main>
  );
}
