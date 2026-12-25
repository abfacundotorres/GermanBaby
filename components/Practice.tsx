"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";

const TOOLS = [
  { href: "/meta", ico: "🎯", name: "Mi meta" },
  { href: "/voz", ico: "🎙️", name: "Mi voz" },
  { href: "/temas", ico: "🧭", name: "Temas" },
  { href: "/schreiben", ico: "✍️", name: "Escribir" },
  { href: "/sprechen", ico: "🗣️", name: "Hablar" },
  { href: "/hoeren", ico: "🎧", name: "Escuchar" },
  { href: "/library", ico: "📖", name: "Leer" },
  { href: "/words", ico: "📚", name: "Palabras" },
  { href: "/echt", ico: "🌍", name: "Alemán real" },
  { href: "/control", ico: "🧪", name: "Control" },
  { href: "/exam", ico: "📝", name: "Simulacros" },
  { href: "/progreso", ico: "📊", name: "Mi nivel" },
];

/** «Practicar»: atajos a todo lo que no es el camino de lecciones (el plan diario vive en «Hoy»). */
export default function Practice() {
  const p = useProgress();
  const started = Object.keys(p.lessons).length > 0;

  return (
    <section className="stack" style={{ marginBottom: 12 }}>
      {!started && (
        <Link href="/nivel" className="card row" style={{ textDecoration: "none", color: "inherit", textAlign: "left" }}>
          <span style={{ fontSize: 28 }}>🎯</span>
          <span style={{ flex: 1 }}>
            <b>¿Ya sabés algo de alemán?</b>
            <span className="small muted" style={{ display: "block" }}>Hacé el test de nivel y empezá donde corresponde.</span>
          </span>
          <span>›</span>
        </Link>
      )}
      <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="btn" style={{ flex: "1 1 30%", textDecoration: "none" }}>
            {t.ico} {t.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
