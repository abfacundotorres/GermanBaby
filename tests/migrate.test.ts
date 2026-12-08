import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { migrate, SCHEMA_VERSION, versionOf } from "../lib/migrate.ts";

const v1 = () => JSON.parse(readFileSync(new URL("./fixtures/progress-v1.json", import.meta.url), "utf8"));

test("migración: un progreso sin versión se lleva a la actual sin perder datos", () => {
  const raw = v1();
  assert.equal(versionOf(raw), 1);
  const m = migrate(raw, "2026-01-01") as typeof raw;
  assert.equal(m.version, SCHEMA_VERSION);
  assert.equal(m.xp, 1340);
  assert.equal(m.gems, 85);
  assert.deepEqual(m.history, raw.history);
  assert.deepEqual(m.lessons, raw.lessons);
  assert.deepEqual(m.daily.did, []);
  assert.deepEqual(m.reports, []);
  assert.deepEqual(m.srs.Hallo, { box: 3, due: "2025-10-05" });
});

test("migración: los items de repaso mal formados pasan a caja válida y vencen hoy", () => {
  const m = migrate(v1(), "2026-01-01") as { srs: Record<string, { box: number; due: string }> };
  assert.deepEqual(m.srs.danke, { box: 2, due: "2026-01-01" });
  assert.deepEqual(m.srs.Tisch, { box: 1, due: "2026-01-01" });
});

test("migración: es idempotente y no toca datos de una versión más nueva", () => {
  const once = migrate(v1(), "2026-01-01");
  assert.deepEqual(migrate(once, "2027-05-05"), once);
  const future = { ...v1(), version: SCHEMA_VERSION + 3, campoNuevo: { a: 1 } };
  const m = migrate(future, "2026-01-01") as typeof future;
  assert.equal(m.version, SCHEMA_VERSION + 3);
  assert.deepEqual(m.campoNuevo, { a: 1 });
  assert.deepEqual(m.srs.danke, 2, "no reescribe lo que no conoce");
});

test("progreso real de la versión 1: carga y sigue funcionando", async () => {
  const store = new Map<string, string>();
  Object.assign(globalThis, {
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
    window: { addEventListener() {}, removeEventListener() {} },
  });
  const { importProgress, getProgress, reviewItem, dueItems, exportProgress } = await import("../lib/progress.ts");
  assert.ok(importProgress(JSON.stringify(v1()), "replace"));
  const p = getProgress();
  assert.equal(p.version, SCHEMA_VERSION);
  assert.equal(p.xp, 1340);
  assert.ok(dueItems(p).includes("Tisch"));
  reviewItem("Hallo", true);
  assert.equal(getProgress().srs.Hallo.box, 4);
  assert.equal(JSON.parse(exportProgress()).version, SCHEMA_VERSION);
});
