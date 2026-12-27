"use client";

import Link from "next/link";
import { CAN_DO, GOALS, LEVEL_HOURS, LEVEL_ORDER, daysSince, minutesOn, neededPerDay, project, realPace, startHours } from "@/lib/goal";
import { levelFromProgress, type Level } from "@/lib/level";
import { logPerson, setSetting, useHydrated, useProgress } from "@/lib/progress";

const monthName = (n: number) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + n); return d.toLocaleDateString("es-AR", { month: "short", year: "numeric" }); };
const label = (n: number) => (n === 1 ? "1 mes" : n < 24 ? `${n} meses` : `${(n / 12).toLocaleString("es-AR", { maximumFractionDigits: 1 })} años`);
const ago = (n: number | null) => (n === null ? "Todavía no lo registraste." : n === 0 ? "Última vez: hoy." : `Última vez: hace ${n} ${n === 1 ? "día" : "días"}.`);

export default function MetaPage() {
  const hydrated = useHydrated();
  const p = useProgress();
  if (!hydrated) return <main className="container" />;

  const today = new Date().toLocaleDateString("sv-SE");
  const hours = startHours(p.study, levelFromProgress(p.lessons));
  const pace = realPace(p.study, today);
  const plan = project(hours, p.minutesGoal);
  const real = pace === null ? null : project(hours, pace);
  const exam = p.examGoal;
  const need = exam ? neededPerDay(hours, exam.level, exam.date, today) : null;
  const persona = daysSince(p.lessons, "persona", today);
  const setExam = (e: { level: Level; date: string } | null) => setSetting("examGoal", e);

  return (
    <main className="container stack" style={{ paddingTop: 20 }}>
      <div className="h1">🎯 Mi meta</div>

      <section className="card stack">
        <b>Minutos por día</b>
        <div className="row" style={{ gap: 6 }}>
          {GOALS.map((n) => (
            <button key={n} className="btn" aria-pressed={p.minutesGoal === n} style={{ flex: 1, ...(p.minutesGoal === n ? { background: "var(--primary)", color: "var(--primary-ink)" } : {}) }} onClick={() => setSetting("minutesGoal", n)}>{n}</button>
          ))}
        </div>
        <span className="small muted">{p.minutesGoal === 20 ? "Plan corto: repaso, errores y lección. Sin charla, escritura ni lectura diarias." : p.minutesGoal === 60 ? "Plan completo más un tema a elección." : "Plan completo."}</span>
        <span className="small">Hoy: <b>{minutesOn(p.study, today)} de {p.minutesGoal} min</b>{pace !== null && <> · tu promedio real: <b>{pace} min por día</b></>}</span>
      </section>

      <section className="card stack">
        <b>A dónde te lleva</b>
        <span className="small muted">Con {p.minutesGoal} minutos todos los días sumás unas {Math.round((p.minutesGoal / 60) * 30.4)} horas por mes.</span>
        {plan.map(({ level, months }, i) => (
          <div key={level} className="row" style={{ alignItems: "flex-start", gap: 10 }}>
            <b style={{ width: 30 }}>{level}</b>
            <span style={{ flex: 1 }}>
              <b>{months === 0 ? "✅ Horas cumplidas" : months === null ? "—" : `${label(months)} · ${monthName(months)}`}</b>
              <span className="small muted" style={{ display: "block" }}>{CAN_DO[level]} (~{LEVEL_HOURS[level]} h en total)</span>
              {real && real[i].months !== 0 && <span className="small" style={{ display: "block" }}>A tu ritmo real: {real[i].months === null ? "no llegás" : label(real[i].months!)}</span>}
            </span>
          </div>
        ))}
        <span className="small muted">Son cifras aproximadas, no una promesa. Las horas solas no dan el nivel: también hay que hablar con gente y escuchar alemán real. Si tu nivel actual salió del test, se dan por hechas las horas de los anteriores.</span>
      </section>

      <section className="card stack">
        <b>📅 Una fecha</b>
        <span className="small muted">El examen oficial, o un simulacro completo que te propongas.</span>
        <div className="row" style={{ gap: 8 }}>
          <select className="select" aria-label="Nivel del examen" value={exam?.level ?? "A1"} onChange={(e) => exam && setExam({ ...exam, level: e.target.value as Level })} disabled={!exam}>
            {LEVEL_ORDER.map((l) => <option key={l}>{l}</option>)}
          </select>
          <input className="input" type="date" aria-label="Fecha del examen" min={today} value={exam?.date ?? ""} onChange={(e) => setExam(e.target.value ? { level: exam?.level ?? "A1", date: e.target.value } : null)} />
        </div>
        {exam && (need === null
          ? <span className="small">Esa fecha ya llegó. ¿Cómo te fue? Poné la próxima.</span>
          : <span className="small">Para llegar a {exam.level} hacen falta unos <b>{need} minutos por día</b>. {need <= p.minutesGoal ? "Con tu meta llegás." : need <= 120 ? "Es más que tu meta: subila o corré la fecha." : "No es realista: corré la fecha."}</span>)}
        {exam && <Link href="/exam" className="small" style={{ textDecoration: "underline" }}>Hacer un simulacro</Link>}
      </section>

      <section className="card stack">
        <b>🎙️ Tu voz, una vez por mes</b>
        <span className="small muted">Un minuto hablando, siempre con la misma consigna. Es la prueba más honesta de que avanzás. {ago(daysSince(p.lessons, "voz", today))}</span>
        <Link href="/voz" className="btn btn-block" style={{ textDecoration: "none" }}>Grabar o comparar</Link>
      </section>

      <section className="card stack">
        <b>🧑‍🤝‍🧑 Hablar con una persona</b>
        <span className="small muted">Desde el segundo mes, media hora por semana con un profesor o un intercambio. La app no reemplaza esto. {ago(persona)}</span>
        <Link href="/preparar" className="btn btn-primary btn-block" style={{ textDecoration: "none" }}>Preparar la charla</Link>
        <button className="btn btn-block" disabled={persona === 0} onClick={() => logPerson()}>{persona === 0 ? "✅ Anotado hoy" : "Hoy hablé media hora"}</button>
      </section>
      <Link href="/" className="btn btn-block">Volver</Link>
    </main>
  );
}
