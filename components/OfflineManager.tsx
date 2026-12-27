"use client";

import { useEffect, useState } from "react";
import { LESSON_ORDER } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

const ROUTES = ["/", "/review", "/preparar", "/schreiben", "/sprechen", "/hoeren", "/library", "/words", "/exam", "/mixed", "/glosario", "/progreso", "/perfil", "/practice", "/temas", "/control", "/echt", "/meta", "/voz"];

/** Registra el service worker, guarda las pantallas principales y las próximas lecciones, y avisa cuando no hay conexión. */
export default function OfflineManager() {
  const p = useProgress();
  const [offline, setOffline] = useState(false);
  const next = LESSON_ORDER.filter((k) => !p.lessons[k]).slice(0, 6).map((k) => `/lesson/${k}`);
  const nextKey = next.join("|");

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    let cancelled = false;
    navigator.serviceWorker.register("/sw.js").then(() => navigator.serviceWorker.ready).then((reg) => {
      if (cancelled || !navigator.onLine) return;
      // Una vez por día alcanza para renovar las copias.
      const day = new Date().toISOString().slice(0, 10);
      const urls = [...ROUTES, ...(nextKey ? nextKey.split("|") : [])];
      const stamp = `dd-warm-${day}-${urls.length}`;
      try { if (localStorage.getItem("dd-warm") === stamp) return; localStorage.setItem("dd-warm", stamp); } catch {}
      reg.active?.postMessage({ type: "warm", urls });
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [nextKey]);

  if (!offline) return null;
  return (
    <div role="status" style={{ position: "sticky", top: 0, zIndex: 50, background: "#fde8c8", color: "#5a3a00", textAlign: "center", padding: "6px 12px", fontSize: 13, fontWeight: 700 }}>
      📴 Sin conexión: las lecciones y el repaso funcionan; la voz con IA y las correcciones necesitan internet.
    </div>
  );
}
