"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { minutesOn } from "@/lib/goal";
import { currentStreak, levelFor, useProgress } from "@/lib/progress";

export function GoalRing({ value, goal }: { value: number; goal: number }) {
  const pct = Math.min(1, value / goal);
  const r = 12;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" viewBox="0 0 30 30" aria-label={`Meta de hoy: ${value} de ${goal} minutos`}>
      <circle cx="15" cy="15" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="4" />
      <circle
        cx="15" cy="15" r={r} fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 15 15)"
        style={{ transition: "stroke-dashoffset 0.6s" }}
      />
      {pct >= 1 && <text x="15" y="19.5" textAnchor="middle" fontSize="12">✓</text>}
    </svg>
  );
}

export default function TopBar() {
  const p = useProgress();
  const path = usePathname();
  if (path.startsWith("/login")) return null;
  const minutes = minutesOn(p.study, new Date().toLocaleDateString("sv-SE"));
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand-mini">
          <img src="/icons/donki-face.png" alt="" width={40} height={40} /> <span>DankeDonkey</span>
        </Link>
        <span className="stat-chip chip-fire" title="Racha de días">🔥 {currentStreak(p)}</span>
        <span className="stat-chip chip-gem" title="Gemas">💎 {p.gems}</span>
        <Link href="/perfil" className="stat-chip chip-xp" title="Nivel">Lv {levelFor(p.xp)}</Link>
        <Link href="/meta" aria-label="Mi meta" style={{ display: "flex" }}><GoalRing value={minutes} goal={p.minutesGoal} /></Link>
      </div>
    </header>
  );
}
