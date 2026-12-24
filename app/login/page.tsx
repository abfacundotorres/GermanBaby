"use client";

import { useState } from "react";

export default function Login() {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    if (res.ok) window.location.href = "/";
    else {
      setError((await res.json().catch(() => ({}))).error ?? "No pude entrar.");
      setBusy(false);
    }
  };

  return (
    <main className="container center stack" style={{ paddingTop: 48 }}>
      <img src="/icons/donki-512.png" alt="" width={200} height={200} style={{ alignSelf: "center" }} />
      <div className="h1">DankeDonkey</div>
      <p className="muted">Escribí tu código de acceso para entrar.</p>
      <input
        className="input"
        type="password"
        inputMode="text"
        autoComplete="current-password"
        placeholder="Código de acceso"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && code && submit()}
      />
      {error && <div className="notice">{error}</div>}
      <button className="btn btn-primary btn-block" disabled={!code || busy} onClick={submit}>
        {busy ? "Entrando…" : "Entrar"}
      </button>
    </main>
  );
}
