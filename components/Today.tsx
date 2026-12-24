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
import { aiAllowance, backupAgeDays, dueItems, planMistakes, useProgress } from "@/lib/progress";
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
 * «Hoy»: un plan corto (unos 30 minutos). Siempre: repaso, errores de días anteriores y una lección nueva.
 * Además rota cada cuatro días escribir, leer, hablar en monólogo y escuchar; hay charla todos los días menos el del monólogo.
 */
export default function Today() {
  const p = useProgress();
  const day = Math.floor(Date.now() / 86400000);
  const did = p.daily.did ?? [];
  const due = dueItems(p).length;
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
      out.push({ id: "review", ico: "🔁", title: due > 0 ? `Repasá ${due} palabra${due === 1 ? "" : "s"}` : "Repaso hecho", sub: "Reconocer, escribir y decir", min: Math.min(6, Math.max(2, Math.ceil(due / 2))), href: "/review", done: did.includes("review") });
    if (mistakes > 0 || did.includes("mistakes"))
      out.push({ id: "mistakes", ico: "🎯", title: did.includes("mistakes") ? "Errores repasados" : `Rehacé ${mistakes} error${mistakes === 1 ? "" : "es"}`, sub: "Lo que fallaste en días anteriores", min: 3, href: did.includes("mistakes") ? "/practice" : "/practice?plan=1", done: did.includes("mistakes") });
    const key = LESSON_ORDER.find((k) => !p.lessons[k]);
    if (key) {
      const [uid, lid] = key.split("/");
      const unit = UNITS.find((u) => u.id === uid);
      const lesson = unit?.lessons.find((l) => l.id === lid);
      out.push({ id: "lesson", ico: "📘", title: lesson ? lesson.title : "Próxima lección", sub: unit ? `Lección nueva · ${unit.title}` : "Lección nueva", min: 12, href: `/lesson/${uid}/${lid}`, done: p.daily.lessons > 0 });
    }
    if (chatUnit && (chatDay || did.includes("chat")))
      out.push({ id: "chat", ico: "💬", title: `Charla: ${chatUnit.chat.title}`, sub: "Cuatro respuestas, con palabras que estás repasando", min: 5, href: `/chat/${chatUnit.id}`, done: did.includes("chat") });
    if (turn === 0 || turn === 2) {
      const write = turn === 0;
      const task = write ? pick(WRITING, lv, day) : pick(SPEAKING, lv, day);
      if (task) out.push({ id: write ? "write" : "speak", ico: task.emoji, title: task.title, sub: write ? "Escribir y que te corrija la IA" : "Hablar y que te puntúe la IA", min: 8, href: write ? "/schreiben" : "/sprechen", done: did.includes(write ? "write" : "speak") });
    } else {
      const read = turn === 1;
      const item = read ? pick(LIBRARY, lv, day) : pick(LISTENING, lv, day);
      if (item) out.push({ id: read ? "read" : "listen", ico: item.emoji, title: item.topic, sub: read ? "Lectura con preguntas" : "Escucha libre", min: 6, href: read ? "/library" : "/hoeren", done: did.includes(read ? "read" : "listen") });
    }
    return out;
  }, [p.lessons, p.daily.lessons, did.join(","), due, mistakes, chatDay, turn, day]);

  if (!started || steps.length === 0) return null;
  const left = steps.filter((s) => !s.done);
  const mins = left.reduce((a, s) => a + s.min, 0);

  return (
    <section className="card stack" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <b>📅 Tu plan de hoy</b>
        <span className="small muted">{left.length === 0 ? "¡Completo! 🎉" : `${steps.length - left.length}/${steps.length} · unos ${mins} min`}</span>
      </div>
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
      {topicsOpen && <Link href="/temas" className="small" style={{ textDecoration: "underline", color: "inherit" }}>🧭 ¿Querés más? Elegí un tema que te interese</Link>}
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
