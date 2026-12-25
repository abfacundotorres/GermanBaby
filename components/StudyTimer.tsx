"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { addStudy } from "@/lib/progress";

const STUDY = /^\/(lesson|resumen|review|practice|chat|schreiben|sprechen|hoeren|library|words|exam|mixed|control|echt|voz|glosario)(\/|$)/;
const TICK = 5; // s
const IDLE = 90_000; // sin tocar nada este tiempo, se deja de contar (una lectura o una escucha larga entran)
const FLUSH = 60; // s

/** Mide los minutos de estudio de verdad: pantalla de estudio, visible y con actividad reciente. */
export default function StudyTimer() {
  const path = usePathname();
  const studying = STUDY.test(path);
  useEffect(() => {
    if (!studying) return;
    let last = Date.now(), pending = 0;
    const touch = () => { last = Date.now(); };
    const flush = () => { if (pending) { const n = pending; pending = 0; addStudy(n); } };
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible" || Date.now() - last > IDLE) return flush();
      pending += TICK;
      if (pending >= FLUSH) flush();
    }, TICK * 1000);
    const events = ["pointerdown", "keydown", "scroll", "input"] as const;
    events.forEach((e) => window.addEventListener(e, touch, { passive: true, capture: true }));
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", flush);
    return () => {
      clearInterval(timer);
      events.forEach((e) => window.removeEventListener(e, touch, { capture: true }));
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", flush);
      flush();
    };
  }, [studying]);
  return null;
}
