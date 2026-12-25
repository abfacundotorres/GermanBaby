"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { completeLesson, markDid } from "@/lib/progress";
import { deleteRecording, listRecordings, saveRecording, type Recording } from "@/lib/recordings";

const MAX = 60;

function Item({ r, onDelete }: { r: Recording; onDelete: () => void }) {
  const [url, setUrl] = useState<string>();
  const [sure, setSure] = useState(false);
  useEffect(() => { const u = URL.createObjectURL(r.blob); setUrl(u); return () => URL.revokeObjectURL(u); }, [r.blob]);
  const date = new Date(r.at);
  const ext = r.blob.type.includes("mp4") ? "m4a" : "webm";
  return (
    <div className="card stack" style={{ gap: 8 }}>
      <b>{date.toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })} · {r.seconds} s</b>
      <audio controls src={url} style={{ width: "100%" }} />
      <div className="row small" style={{ gap: 16 }}>
        <a href={url} download={`mi-voz-${date.toLocaleDateString("sv-SE")}.${ext}`} style={{ textDecoration: "underline" }}>Descargar</a>
        <button className="muted" style={{ background: "none", border: 0, font: "inherit", textDecoration: "underline", cursor: "pointer" }} onClick={() => (sure ? onDelete() : setSure(true))}>{sure ? "¿Seguro? Tocá de nuevo para borrar" : "Borrar"}</button>
      </div>
    </div>
  );
}

export default function VozPage() {
  const [items, setItems] = useState<Recording[]>([]);
  const [left, setLeft] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);

  const reload = () => listRecordings().then(setItems).catch(() => setError("Este navegador no deja guardar grabaciones (¿modo privado?)."));
  useEffect(() => {
    alive.current = true;
    void reload();
    return () => { alive.current = false; if (rec.current?.state === "recording") rec.current.stop(); };
  }, []);
  useEffect(() => {
    if (left === null) return;
    if (left <= 0) { if (rec.current?.state === "recording") rec.current.stop(); return; }
    const t = setTimeout(() => setLeft((n) => (n === null ? null : n - 1)), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const start = async () => {
    setError(null);
    setSaved(false);
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const s = stream;
      const chunks: Blob[] = [];
      const r = new MediaRecorder(s);
      const t0 = Date.now();
      r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      r.onstop = async () => {
        s.getTracks().forEach((t) => t.stop());
        if (!alive.current) return; // salió de la pantalla: se descarta
        setLeft(null);
        const seconds = Math.round((Date.now() - t0) / 1000);
        if (seconds < 3) { setError("Fue muy corta: no la guardé."); return; }
        try {
          await saveRecording({ id: String(t0), at: t0, seconds, blob: new Blob(chunks, { type: r.mimeType }) });
          completeLesson(`voz/${new Date().toLocaleDateString("sv-SE")}`, 1, [], false);
          markDid("voz");
          setSaved(true);
          await reload();
        } catch { setError("No se pudo guardar la grabación en este dispositivo."); }
      };
      rec.current = r;
      r.start();
      setLeft(MAX);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      setError("No pude usar el micrófono. Revisá el permiso en Perfil → Probar el micrófono.");
    }
  };

  const recording = left !== null;
  return (
    <main className="container stack" style={{ paddingTop: 20 }}>
      <div className="h1">🎙️ Mi voz</div>
      <div className="card stack">
        <b>Siempre la misma consigna</b>
        <span>Presentate y contá cómo es tu día. En alemán, sin leer y sin preparar.</span>
        <span className="small muted">Hasta un minuto. Si al principio son tres frases y mucho silencio, está perfecto: es tu punto de partida.</span>
        <button className={`btn btn-block ${recording ? "btn-bad" : "btn-primary"}`} onClick={() => (recording ? rec.current?.stop() : void start())}>
          {recording ? `■ Terminar (quedan ${left} s)` : "● Grabar"}
        </button>
        {saved && <span className="small">✅ Guardada. La próxima, dentro de un mes.</span>}
        {error && <div className="notice">{error}</div>}
      </div>
      {items.length > 1 && <div className="h2">Compará la primera con la última</div>}
      {items.map((r) => <Item key={r.id} r={r} onDelete={() => void deleteRecording(r.id).then(reload).catch(() => setError("No se pudo borrar."))} />)}
      <p className="small muted">Las grabaciones quedan solo en este dispositivo: no se suben ni entran en la copia de seguridad. Si te importa una, descargala.</p>
      <Link href="/meta" className="btn btn-block">Volver a mi meta</Link>
    </main>
  );
}
