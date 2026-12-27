"use client";

import Link from "next/link";
import { useMemo } from "react";
import { LESSON_ORDER, TOPIC_PREV, UNITS, getUnit } from "@/lib/curriculum";
import { pickChatUnit } from "@/lib/chatplan";
import { PLAN_MISTAKES } from "@/lib/replay";
import { LISTENING } from "@/lib/content/listening";
import { LIBRARY } from "@/lib/content/library";
import { SPEAKING } from "@/lib/content/speaking";
import { WRITING } from "@/lib/content/writing";
import { levelFromProgress } from "@/lib/level";
import { minutesOn, reminders } from "@/lib/goal";
import { controlState, realState } from "@/lib/checkpoint";
import { aiAllowance, backupAgeDays, planMistakes, todayQuota, useProgress } from "@/lib/progress";
import { useSyncStatus } from "@/lib/sync";

const ORDER = ["A1", "A2", "B1", "B2", "C1"] as const;
type Lv = (typeof ORDER)[number];

/** Elemento del nivel pedido (o del más cercano hacia arriba); rota por día. */
function pick<T extends { level: string }>(items: T[], level: Lv, day: number): T | undefined {
  for (let i = ORDER.indexOf(level); i < ORDER.length; i++) {
    const pool = items.filter((x) => x.level === ORDER[i]);
    if (pool.length) return pool[day % pool.length];
  }
  return items.length ? items[day % items.length] : undefined;
}

type Step = { id: string; ico: string; title: string; sub: string; min: number; href: string; done: boolean };

/**
 * «Hoy»: un plan de 30 a 40 minutos. Siempre: repaso, errores de días anteriores y una lección nueva
 * (o el control, cada 15 lecciones; o solo repaso, si hay demasiadas palabras atrasadas).
 * Además rota cada cuatro días escribir, leer, hablar en monólogo y escuchar; hay charla todos los días menos el del monólogo.
 */
export default function Today() {
  const p = useProgress();
  const day = Math.floor(Date.now() / 86400000);
  const did = p.daily.did ?? [];
  const { left: due, fresh, overloaded } = todayQuota(p);
  const control = controlState(p.lessons).due;
  // El alemán real ocupa el lugar de la lectura o la escucha del día, una vez por semana.
  const real = realState(p.lessons, new Date().toLocaleDateString("sv-SE")).due;
  const todayStr = new Date().toLocaleDateString("sv-SE");
  const remind = reminders(p.lessons, todayStr);
  const minutes = minutesOn(p.study, todayStr);
  const goal = p.minutesGoal;
  const mistakes = Math.min(planMistakes(p).length, PLAN_MISTAKES);
  const turn = day % 4; // 0 escribir, 1 leer, 2 hablar, 3 escuchar
  const chatDay = turn !== 2 && aiAllowance(p).limit !== 0;
  const topicsOpen = Object.values(TOPIC_PREV).some((k) => p.lessons[k]);
  const started = Object.keys(p.lessons).length > 0;
  const sync = useSyncStatus();
  const age = backupAgeDays();
  // Sin nube activa, un aviso suave si hace más de 14 días que no se guarda una copia.
  // La nube está configurada pero falla: avisar si hace más de un día que no sincroniza.
  const syncFailing = started && sync.state === "offline" && (sync.at === null || Date.now() - sync.at > 24 * 3600 * 1000);
  const warnBackup = started && sync.state !== "ok" && sync.state !== "syncing" && sync.state !== "starting" && (age === null || age >= 14);

  const steps = useMemo<Step[]>(() => {
    const lv: Lv = levelFromProgress(p.lessons);
    const out: Step[] = [];
    const chatId = pickChatUnit(p.lessons, day);
    const chatUnit = chatId ? getUnit(chatId) : undefined;
    if (due > 0 || did.includes("review"))
      out.push({ id: "review", ico: "🔁", title: due > 0 ? `Repasá ${due} palabra${due === 1 ? "" : "s"}` : "Repaso hecho", sub: due > 20 ? "Reconocer, escribir y decir, en 2 tandas" : "Reconocer, escribir y decir", min: Math.max(2, Math.ceil(due / 3)), href: "/review", done: due === 0 });
    if (mistakes > 0 || did.includes("mistakes"))
      out.push({ id: "mistakes", ico: "🎯", title: did.includes("mistakes") ? "Errores repasados" : `Rehacé ${mistakes} error${mistakes === 1 ? "" : "es"}`, sub: "Lo que fallaste en días anteriores", min: 3, href: did.includes("mistakes") ? "/practice" : "/practice?plan=1", done: did.includes("mistakes") });
    const controlToday = control || did.includes("control");
    if (controlToday)
      out.push({ id: "control", ico: "🧪", title: "Control", sub: "Qué te quedó de las lecciones viejas", min: 9, href: "/control", done: did.includes("control") });
    // Con el repaso desbordado o un control pendiente, hoy no se suma lección; igual se puede abrir desde el camino.
    const skipLesson = (overloaded || controlToday) && p.daily.lessons === 0;
    const key = skipLesson ? undefined : LESSON_ORDER.find((k) => !p.lessons[k]);
    if (key) {
      const [uid, lid] = key.split("/");
      const unit = UNITS.find((u) => u.id === uid);
      const lesson = unit?.lessons.find((l) => l.id === lid);
      out.push({ id: "lesson", ico: "📘", title: lesson ? lesson.title : "Próxima lección", sub: unit ? `Lección nueva · ${unit.title}` : "Lección nueva", min: 12, href: `/lesson/${uid}/${lid}`, done: p.daily.lessons > 0 });
    }
    if (remind.voice || did.includes("voz"))
      out.push({ id: "voz", ico: "🎙️", title: "Grabá tu minuto del mes", sub: "Para comparar con el mes que viene", min: 2, href: "/voz", done: did.includes("voz") });
    if (goal <= 20) return out; // plan corto: lo que no conviene saltear
    if (chatUnit && (chatDay || did.includes("chat")))
      out.push({ id: "chat", ico: "💬", title: `Charla: ${chatUnit.chat.title}`, sub: "Cuatro respuestas, con palabras que estás repasando", min: 5, href: `/chat/${chatUnit.id}`, done: did.includes("chat") });
    if (turn === 0 || turn === 2) {
      const write = turn === 0;
      const task = write ? pick(WRITING, lv, day) : pick(SPEAKING, lv, day);
      if (task) out.push({ id: write ? "write" : "speak", ico: task.emoji, title: task.title, sub: write ? "Escribir y que te corrija la IA" : "Hablar y que te puntúe la IA", min: 8, href: write ? "/schreiben" : "/sprechen", done: did.includes(write ? "write" : "speak") });
    } else if (real || did.includes("echt")) {
      out.push({ id: "echt", ico: "🌍", title: "Alemán real", sub: "Un video o podcast y unas frases tuyas", min: 15, href: "/echt", done: did.includes("echt") });
    } else {
      const read = turn === 1;
      const item = read ? pick(LIBRARY, lv, day) : pick(LISTENING, lv, day);
      if (item) out.push({ id: read ? "read" : "listen", ico: item.emoji, title: item.topic, sub: read ? "Lectura con preguntas" : "Escucha libre", min: 6, href: read ? "/library" : "/hoeren", done: did.includes(read ? "read" : "listen") });
    }
    if (goal >= 60 && topicsOpen && !overloaded)
      out.push({ id: "topic", ico: "🧭", title: "Un tema a elección", sub: "El que más te interese", min: 12, href: "/temas", done: p.daily.lessons > 1 });
    return out;
  }, [p.lessons, p.daily.lessons, did.join(","), due, overloaded, control, real, remind.voice, goal, topicsOpen, mistakes, chatDay, turn, day]);

  if (!started || steps.length === 0) return null;
  const left = steps.filter((s) => !s.done);
  const mins = left.reduce((a, s) => a + s.min, 0);

  return (
    <section className="card stack" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <b>📅 Tu plan de hoy</b>
        <span className="small muted">{left.length === 0 ? "¡Completo! 🎉" : `${steps.length - left.length}/${steps.length} · unos ${mins} min`}</span>
      </div>
      <Link href="/meta" className="row small" style={{ gap: 8, textDecoration: "none", color: "inherit" }}>
        <div className="progress" style={{ height: 8, flex: 1 }}><div style={{ width: `${Math.min(100, (minutes / goal) * 100)}%` }} /></div>
        <span>{minutes >= goal ? "✅ " : ""}{minutes} de {goal} min</span>
      </Link>
      <span className="small muted">🔊 Decí todo en voz alta, también lo que escribís.</span>
      {steps.map((s) => (
        <Link key={s.id} href={s.href} className="row" style={{ textDecoration: "none", color: "inherit", textAlign: "left", gap: 10, opacity: s.done ? 0.55 : 1 }}>
          <span style={{ fontSize: 24 }}>{s.done ? "✅" : s.ico}</span>
          <span style={{ flex: 1 }}>
            <b style={{ display: "block", textDecoration: s.done ? "line-through" : "none" }}>{s.title}</b>
            <span className="small muted">{s.sub} · ~{s.min} min</span>
          </span>
          <span>›</span>
        </Link>
      ))}
      {overloaded && p.daily.lessons === 0 && (
        <div className="small muted">Hoy va sin lección nueva: {fresh > 0 ? `tenés ${fresh} palabras vencidas y ` : ""}sumar más haría que se te olviden. Si igual querés, abrila desde el camino.</div>
      )}
      {steps.length > 0 && steps.every((x) => x.done) && minutes < goal && (
        <span className="small">Terminaste el plan y te quedan {goal - minutes} min: hacé <Link href="/practice" style={{ textDecoration: "underline" }}>práctica</Link>, <Link href="/hoeren" style={{ textDecoration: "underline" }}>escuchá</Link> o seguí con otra lección del camino.</span>
      )}
      {remind.person && <Link href="/preparar" className="small" style={{ textDecoration: "underline", color: "inherit" }}>🧑‍🤝‍🧑 Esta semana todavía no hablaste con una persona: preparar una charla</Link>}
      {topicsOpen && !overloaded && <Link href="/temas" className="small" style={{ textDecoration: "underline", color: "inherit" }}>🧭 ¿Querés más? Elegí un tema que te interese</Link>}
      <Link href="/perfil#avisos" className="small muted" style={{ textDecoration: "underline" }}>🚩 Anotar algo que no anduvo o no se entendió</Link>
      {syncFailing && (
        <Link href="/perfil" className="small" style={{ textDecoration: "none", color: "var(--warn, #b45309)" }}>
          ⚠️ No se pudo sincronizar con la nube{sync.at ? ` desde hace más de un día` : ""}. Tu progreso sigue en este dispositivo; tocá para revisar o guardar una copia.
        </Link>
      )}
      {warnBackup && (
        <Link href="/perfil" className="small muted" style={{ textDecoration: "none" }}>
          💾 {age === null ? "Todavía no guardaste una copia de tu progreso." : `Hace ${age} días que no guardás una copia.`} Tocá para guardar un archivo.
        </Link>
      )}
    </section>
  );
}
