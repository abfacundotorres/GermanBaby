"use client";

import { useState } from "react";
import {
  addReport, aiAllowance, ACHIEVEMENTS, FEATURES, type Feature, FREEZE_COST, MAX_FREEZES, buyFreeze, currentStreak, backupAgeDays, clearReports, exportProgress, reportsText, importProgress, lastDays, levelFor,
  resetProgress, setSetting, useHydrated, useProgress, xpForLevel,
} from "@/lib/progress";
import { minutesOn } from "@/lib/goal";
import { speak } from "@/lib/speech";
import { AZURE_FREE, azureCost, azureQuotaReached } from "@/lib/pricing";
import { syncNow, useSyncStatus } from "@/lib/sync";
import { sfx } from "@/lib/sfx";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import MicTest from "@/components/MicTest";

const VOICES = [
  ["de-DE-KatjaNeural", "Katja (mujer)"],
  ["de-DE-AmalaNeural", "Amala (mujer)"],
  ["de-DE-ConradNeural", "Conrad (hombre)"],
  ["de-DE-KillianNeural", "Killian (hombre)"],
];
const DAY = ["D", "L", "M", "M", "J", "V", "S"];
const ago = (t: number) => {
  const s = Math.max(0, Math.round((Date.now() - t) / 1000));
  return s < 10 ? "recién" : s < 60 ? `hace ${s} s` : s < 3600 ? `hace ${Math.round(s / 60)} min` : `hace ${Math.round(s / 3600)} h`;
};
const FEATURE_LABEL: Record<Feature, [string, string]> = {
  correct: ["🧠", "Corrección de tus traducciones"],
  chat: ["💬", "Charla con los personajes"],
  practice: ["🎯", "Práctica personalizada de tus errores"],
};
const pct = (n: number, d: number) => `${Math.min(100, Math.round((n / d) * 100))} %`;
const usd = (n: number) => `USD ${(n < 0.1 ? n.toFixed(3) : n.toFixed(2)).replace(".", ",")}`;
const LIMITS: [number, string][] = [[0, "Sin IA"], [20, "20 por día"], [40, "40 por día"], [60, "60 por día"], [100, "100 por día"], [200, "200 por día"], [-1, "Sin límite"]];
const BUDGETS: [number, string][] = [[0, "Sin tope"], [1, "USD 1"], [3, "USD 3"], [5, "USD 5"], [10, "USD 10"], [20, "USD 20"]];

export default function Perfil() {
  const hydrated = useHydrated();
  const [remark, setRemark] = useState("");
  const p = useProgress();
  const [msg, setMsg] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [backup, setBackup] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [replaceAll, setReplaceAll] = useState(false);
  const [, bump] = useState(0);
  const sync = useSyncStatus();

  if (!hydrated) return <main className="container" />;

  const level = levelFor(p.xp);
  const from = xpForLevel(level);
  const to = xpForLevel(level + 1);
  const week = lastDays(p, 7);
  const maxMin = Math.max(...week.map((d) => minutesOn(p.study, d.date)), p.minutesGoal);
  const lessonsDone = Object.keys(p.lessons).filter((k) => !/^(control|echt|voz|persona)\//.test(k)).length;
  const ai = aiAllowance(p);
  const monthNow = new Date().toLocaleDateString("sv-SE").slice(0, 7);
  const m = p.ai.month === monthNow ? p.ai : { monthCalls: 0, monthIn: 0, monthOut: 0, monthCost: 0, unpriced: false, model: p.ai.model };
  const note = (t: string) => { setMsg(t); setTimeout(() => setMsg(null), 2500); };

  const buy = () => {
    const r = buyFreeze();
    if (r === "ok") { sfx.coin(); note("🧊 ¡Congelador comprado!"); }
    else if (r === "max") note(`Ya tenés el máximo (${MAX_FREEZES}).`);
    else note(`Te faltan ${FREEZE_COST - p.gems} 💎.`);
  };

  const copy = async () => {
    const text = exportProgress();
    setBackup(text);
    try {
      await navigator.clipboard.writeText(text);
      note("Copiado. Guardalo en tus notas.");
    } catch {
      note("Seleccioná el texto y copialo a mano.");
    }
  };

  const restore = (text = backup) => {
    if (importProgress(text.trim(), replaceAll ? "replace" : "merge")) { note(replaceAll ? "✅ Progreso reemplazado." : "✅ Copia fusionada con tu progreso."); setBackup(""); }
    else note("Ese texto no es una copia válida.");
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `dankedonkey-${new Date().toLocaleDateString("sv-SE")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    bump((n) => n + 1);
    note("Archivo guardado.");
  };

  const upload = async (f: File | undefined) => {
    if (!f) return;
    try { restore(await f.text()); } catch { note("No pude leer el archivo."); }
  };

  // Limpia las cachés del navegador y recarga con la versión más nueva del sitio. No toca el progreso.
  const update = async () => {
    setUpdating(true);
    try {
      if ("serviceWorker" in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
      if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k);
    } catch { /* igual recarga */ }
    window.location.replace(`/perfil?v=${Date.now()}`);
  };

  const logout = async () => {
    await fetch("/api/login", { method: "DELETE" });
    window.location.href = "/login";
  };

  return (
    <main className="container stack">
      {msg && <div className="toast">{msg}</div>}
      <section className="card center stack" style={{ gap: 6 }}>
        <Mascot mood="happy" size={110} />
        <div className="h1" style={{ margin: 0 }}>Nivel {level}</div>
        <div className="muted small">{p.xp - from}/{to - from} XP para el nivel {level + 1}</div>
        <div className="progress big" style={{ width: "100%" }}><div style={{ width: `${((p.xp - from) / (to - from)) * 100}%` }} /></div>
      </section>

      <Link href="/progreso" className="card row" style={{ textDecoration: "none", color: "inherit", textAlign: "left" }}>
        <span style={{ fontSize: 28 }}>📊</span>
        <span style={{ flex: 1 }}><b>Mi nivel</b><span className="small muted" style={{ display: "block" }}>Cuánto completaste de cada nivel, de A1 a C1.</span></span>
        <span>›</span>
      </Link>

      <div className="grid2 keep">
        <div className="card center"><div className="h2">🔥 {currentStreak(p)}</div><div className="muted small">Racha actual (mejor: {p.stats.bestStreak})</div></div>
        <div className="card center"><div className="h2">⭐ {p.xp}</div><div className="muted small">XP total</div></div>
        <div className="card center"><div className="h2">📘 {lessonsDone}</div><div className="muted small">Lecciones completas</div></div>
        <div className="card center"><div className="h2">🎤 {p.stats.spoken}</div><div className="muted small">Frases pronunciadas</div></div>
      </div>

      <section className="card">
        <div className="h2">Esta semana</div>
        <div className="week">
          {week.map((d) => ({ date: d.date, min: minutesOn(p.study, d.date) })).map((d, i) => (
            <div key={d.date} className="col">
              <span className="muted">{d.min || ""}</span>
              <div className={`bar ${d.min ? "" : "empty"}`} style={{ height: `${Math.max(4, (d.min / maxMin) * 72)}px`, background: d.min >= p.minutesGoal ? "var(--ok)" : undefined }} />
              <span className={i === 6 ? "today" : "muted"}>{DAY[new Date(d.date + "T12:00:00").getDay()]}</span>
            </div>
          ))}
        </div>
        <div className="muted small" style={{ marginTop: 8 }}>Minutos de estudio. Verde = meta cumplida ({p.minutesGoal} min).</div>
      </section>

      <section className="card">
        <div className="row">
          <div style={{ fontSize: 36 }}>🧊</div>
          <div style={{ flex: 1 }}>
            <b>Congelador de racha</b>
            <div className="muted small">Si faltás un día, salva tu racha. Tenés {p.freezes}/{MAX_FREEZES}.</div>
          </div>
          <button className="btn btn-claim" style={{ animation: "none" }} onClick={buy} disabled={p.gems < FREEZE_COST || p.freezes >= MAX_FREEZES}>
            {FREEZE_COST} 💎
          </button>
        </div>
        <div className="muted small" style={{ marginTop: 6 }}>Tenés 💎 {p.gems}. Ganás gemas al terminar lecciones y cobrar misiones.</div>
      </section>

      <section>
        <div className="h2">Logros</div>
        <div className="grid2">
          {Object.entries(ACHIEVEMENTS).map(([id, a]) => {
            const has = p.achievements.includes(id);
            return (
              <div key={id} className="card row" style={{ opacity: has ? 1 : 0.45, padding: 12 }}>
                <span style={{ fontSize: 28 }}>{has ? a.emoji : "🔒"}</span>
                <div><b>{a.title}</b><div className="muted small">{a.desc}</div></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card">
        <div className="h2">Ajustes</div>
        <label className="switch">
          <span>🔊 Sonidos y vibración</span>
          <input type="checkbox" checked={p.sound} onChange={(e) => setSetting("sound", e.target.checked)} style={{ width: 24, height: 24 }} />
        </label>
        <Link href="/meta" className="switch" style={{ textDecoration: "none", color: "inherit" }}>
          <span>🎯 Mi meta</span>
          <span className="muted">{p.minutesGoal} min por día ›</span>
        </Link>
        <label className="switch">
          <span>⚡ Grabación rápida<div className="muted small">Corta apenas dejás de hablar. Si falla, apagala.</div></span>
          <input type="checkbox" checked={p.fastMic} onChange={(e) => setSetting("fastMic", e.target.checked)} style={{ width: 24, height: 24 }} />
        </label>
        <MicTest />
        <label className="switch">
          <span>🗣️ Voz</span>
          <select className="select" value={p.voice} onChange={(e) => { setSetting("voice", e.target.value); void speak("Hallo! Ich bin Donki.", { voice: e.target.value }).catch(() => {}); }}>
            {VOICES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
      </section>

      <section className="card stack" style={{ gap: 8 }}>
        <div className="h2" style={{ margin: 0 }}>🤖 Uso de IA y gasto</div>
        <div className="small">
          <b>Hoy:</b> {ai.callsToday}{ai.limit > 0 ? ` de ${ai.limit}` : ""} usos{ai.limit === 0 ? " (IA desactivada)" : ai.limit < 0 ? " (sin límite)" : ""}
        </div>
        {ai.limit > 0 && (
          <div className="progress" style={{ height: 10 }}><div style={{ width: `${Math.min(100, (ai.callsToday / ai.limit) * 100)}%`, background: ai.callsToday >= ai.limit ? "var(--bad)" : undefined }} /></div>
        )}
        <div className="small">
          <b>Este mes:</b> {m.monthCalls} usos · {m.monthIn.toLocaleString("es-AR")} tokens de entrada · {m.monthOut.toLocaleString("es-AR")} de salida
        </div>
        <div className="h2" style={{ margin: 0 }}>≈ {usd(m.monthCost)}{ai.budget > 0 ? ` de ${usd(ai.budget)}` : ""}</div>
        {ai.budget > 0 && (
          <div className="progress" style={{ height: 10 }}><div style={{ width: `${Math.min(100, (m.monthCost / ai.budget) * 100)}%`, background: m.monthCost >= ai.budget ? "var(--bad)" : undefined }} /></div>
        )}
        {m.unpriced && <div className="notice small">Usaste un modelo sin precio conocido: el gasto real es mayor que el mostrado.</div>}
        <label className="switch">
          <span>Límite diario</span>
          <select className="select" value={p.aiDailyLimit} onChange={(e) => setSetting("aiDailyLimit", Number(e.target.value))}>
            {LIMITS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="switch">
          <span>Tope mensual</span>
          <select className="select" value={p.aiMonthlyBudget} onChange={(e) => setSetting("aiMonthlyBudget", Number(e.target.value))}>
            {BUDGETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <div className="muted small">
          Al llegar a un tope, la app sigue funcionando sin IA: las traducciones se corrigen comparando con respuestas modelo, y la charla y la práctica personalizada se pausan.
          Son estimaciones con precios de lista{m.model ? ` (modelo: ${m.model})` : ""}: la cifra real está en la consola de Claude. El tope que no se puede pasar es el saldo prepago sin recarga automática.
        </div>
      </section>

      <section className="card stack" style={{ gap: 10 }}>
        <div className="h2" style={{ margin: 0 }}>📊 ¿En qué se gasta?</div>
        <div className="muted small">Este mes, según lo que registró esta app en este dispositivo.</div>
        {(() => {
          const claudeTotal = FEATURES.reduce((t, f) => t + p.meter.claude[f].cost, 0);
          const az = azureCost(p.meter);
          const total = claudeTotal + az.stt + az.tts;
          return (
            <>
              <div className="small"><b>Claude</b> (las explicaciones y la charla; es lo único que cobra):</div>
              {FEATURES.map((f) => {
                const m = p.meter.claude[f];
                return (
                  <div key={f} className="row small" style={{ alignItems: "flex-start" }}>
                    <span style={{ flex: 1 }}>{FEATURE_LABEL[f][0]} {FEATURE_LABEL[f][1]}<div className="muted">{m.calls} {m.calls === 1 ? "uso" : "usos"} · {(m.input + m.output).toLocaleString("es-AR")} tokens</div></span>
                    <b>{usd(m.cost)}</b>
                  </div>
                );
              })}
              <div className="small"><b>Azure Speech</b> (gratis hasta su cuota mensual):</div>
              {(azureQuotaReached(p.meter).tts || azureQuotaReached(p.meter).stt) && (
                <div className="notice small">
                  Llegaste a la cuota gratuita de Azure de este mes ({[azureQuotaReached(p.meter).tts && "voz", azureQuotaReached(p.meter).stt && "micrófono"].filter(Boolean).join(" y ")}).
                  La app dejó de llamarlo para no generar cargos: la voz y el micrófono usan el navegador (sin puntaje por fonema) hasta el mes que viene.
                </div>
              )}
              <div className="row small" style={{ alignItems: "flex-start" }}>
                <span style={{ flex: 1 }}>🔊 Voz: cuando el burrito te habla<div className="muted">{p.meter.ttsPlays} {p.meter.ttsPlays === 1 ? "reproducción" : "reproducciones"} · {p.meter.ttsChars.toLocaleString("es-AR")} de {AZURE_FREE.ttsChars.toLocaleString("es-AR")} caracteres gratis ({pct(p.meter.ttsChars, AZURE_FREE.ttsChars)})</div></span>
                <b>{usd(az.tts)}</b>
              </div>
              <div className="row small" style={{ alignItems: "flex-start" }}>
                <span style={{ flex: 1 }}>🎤 Micrófono: te escucha y puntúa tu pronunciación<div className="muted">{p.meter.sttAttempts} {p.meter.sttAttempts === 1 ? "intento" : "intentos"} · {(p.meter.sttSeconds / 60).toFixed(1)} de {AZURE_FREE.sttSeconds / 60} min gratis ({pct(p.meter.sttSeconds, AZURE_FREE.sttSeconds)})</div></span>
                <b>{usd(az.stt)}</b>
              </div>
              <div className="small"><b>Gratis siempre:</b></div>
              <div className="row small"><span style={{ flex: 1 }}>🔔 Sonidos de acierto y error, y vibración<div className="muted">Los genera tu celular</div></span><b>USD 0</b></div>
              <div className="row small"><span style={{ flex: 1 }}>☁️ Vercel y guardado en la nube<div className="muted">En sus planes gratuitos</div></span><b>USD 0</b></div>
              <div className="row" style={{ borderTop: "2px solid var(--border)", paddingTop: 8 }}>
                <b style={{ flex: 1 }}>Total estimado del mes</b>
                <b className="h2" style={{ margin: 0 }}>{usd(total)}</b>
              </div>
              {p.meter.unpriced && <div className="notice small">Usaste un modelo sin precio conocido: el gasto real es mayor.</div>}
              <div className="muted small">
                Azure fuera de su cuota gratuita se estima con precios aproximados que no pude confirmar. La cifra real de Claude está en su consola y la de Azure en el portal de Azure.
              </div>
            </>
          );
        })()}
      </section>

      <section className="card stack" style={{ gap: 8 }}>
        <div className="h2" style={{ margin: 0 }}>☁️ Sincronización</div>
        {sync.state === "unconfigured" ? (
          <div className="notice small">
            La nube no está configurada: tu progreso vive solo en este celular y puede perderse. Para activarla seguí el paso «Guardar el progreso en la nube» del README.
          </div>
        ) : (
          <>
            <div className="small">
              {sync.state === "ok" && sync.at ? <>✅ Guardado en la nube · {ago(sync.at)}</> : null}
              {sync.state === "syncing" || sync.state === "starting" ? <>⏳ Sincronizando…</> : null}
              {sync.state === "offline" ? <>⚠️ Sin conexión con la nube. Se reintenta solo cuando hagas algo.{sync.at ? ` Último guardado: ${ago(sync.at)}.` : ""}</> : null}
            </div>
            <div className="muted small">Tu avance se guarda solo y se recupera en otro dispositivo, o si el navegador borra los datos del sitio. Entrás con el mismo código de acceso.</div>
            <button className="btn btn-block" onClick={() => void syncNow()} disabled={sync.state === "syncing"}>🔄 Sincronizar ahora</button>
          </>
        )}
      </section>

      <section className="card stack">
        <div className="h2" style={{ margin: 0 }}>Copia de seguridad</div>
        <div className="muted small">
          Tu progreso vive en este navegador. Si borrás los datos del sitio, lo perdés. Guardá un archivo de vez en cuando.
          {(() => { const d = backupAgeDays(); return d === null ? " Todavía no guardaste ninguna copia desde este dispositivo." : ` Última copia: ${d === 0 ? "hoy" : `hace ${d} día${d === 1 ? "" : "s"}`}.`; })()}
        </div>
        <div className="grid2">
          <button className="btn" onClick={download}>💾 Guardar archivo</button>
          <label className="btn" style={{ textAlign: "center", cursor: "pointer" }}>
            📂 Cargar archivo
            <input type="file" accept="application/json,.json" style={{ display: "none" }} onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
        </div>
        <textarea className="input" value={backup} onChange={(e) => setBackup(e.target.value)} placeholder="Acá aparece la copia, o pegá una para restaurar" />
        <div className="grid2">
          <button className="btn" onClick={copy}>📋 Copiar progreso</button>
          <button className="btn" onClick={() => restore()} disabled={!backup.trim()}>♻️ Restaurar</button>
        </div>
        <label className="muted small" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input type="checkbox" checked={replaceAll} onChange={(e) => setReplaceAll(e.target.checked)} />
          Reemplazar todo en vez de fusionar (por defecto se suma a lo que ya tenés y no se pierde nada)
        </label>
      </section>

      <section className="card stack" id="avisos">
        <div className="h2" style={{ margin: 0 }}>🚩 Avisos ({p.reports.length})</div>
        <div className="muted small">Lo que marcaste mientras estudiabas, tus notas y los errores de la IA. Al final de la semana, copialos y pasámelos para corregir todo junto.</div>
        <textarea className="input" rows={2} value={remark} placeholder="Anotá algo confuso, aburrido o que no anduvo…" onChange={(e) => setRemark(e.target.value)} />
        <button className="btn" disabled={!remark.trim()} onClick={() => { addReport("nota", "nota", remark.trim()); setRemark(""); note("Anotado."); }}>➕ Agregar nota</button>
        {p.reports.length > 0 && (
          <div className="grid2">
            <button className="btn" onClick={async () => { try { await navigator.clipboard.writeText(reportsText(p)); note("Copiado."); } catch { setBackup(reportsText(p)); note("Copialo a mano del cuadro de abajo."); } }}>📋 Copiar</button>
            <button className="btn" onClick={() => { clearReports(); note("Avisos borrados."); }}>🗑️ Borrar</button>
          </div>
        )}
      </section>

      <section className="stack">
        <button className="btn btn-block" onClick={update} disabled={updating}>{updating ? "Actualizando…" : "🔄 Buscar actualización"}</button>
        <button className="btn btn-block" onClick={logout}>Cerrar sesión</button>
        {confirmReset ? (
          <div className="card stack">
            <b>¿Borrar todo el progreso?</b>
            <div className="muted small">No se puede deshacer.</div>
            <div className="grid2">
              <button className="btn btn-bad" onClick={() => { resetProgress(); void syncNow({ allowPristine: true }); setConfirmReset(false); note("Progreso borrado."); }}>Sí, borrar</button>
              <button className="btn" onClick={() => setConfirmReset(false)}>Cancelar</button>
            </div>
          </div>
        ) : (
          <button className="btn btn-block" style={{ color: "var(--bad)" }} onClick={() => setConfirmReset(true)}>Borrar progreso</button>
        )}
      </section>
    </main>
  );
}
