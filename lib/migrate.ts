// Versión del formato del progreso y migraciones. Lógica pura (sin navegador) para probarla con `npm test`.
//
// Cuando cambie la forma de los datos guardados:
//   1. subí SCHEMA_VERSION,
//   2. agregá en MIGRATIONS el paso «desde la versión anterior»,
//   3. sumá una copia de ejemplo en tests/fixtures/ (la versión vieja) y comprobá que migra.
// Los datos de versiones futuras (de otro dispositivo con la app más nueva) no se tocan ni se degradan.

export const SCHEMA_VERSION = 2;

type Raw = Record<string, unknown>;
const isObj = (v: unknown): v is Raw => typeof v === "object" && v !== null && !Array.isArray(v);

/** Pasos por versión de origen: MIGRATIONS[1] lleva de la 1 a la 2. */
const MIGRATIONS: Record<number, (r: Raw, today: string) => Raw> = {
  // v1 → v2: aparecen daily.did, reports y, en el repaso, lapses/last; los items de repaso mal formados se normalizan.
  1: (r, today) => {
    const out: Raw = { ...r };
    if (isObj(out.daily)) out.daily = { ...out.daily, did: Array.isArray(out.daily.did) ? out.daily.did : [] };
    if (!Array.isArray(out.reports)) out.reports = [];
    if (isObj(out.srs)) {
      const srs: Raw = {};
      for (const [k, v] of Object.entries(out.srs)) {
        if (isObj(v) && typeof v.box === "number" && typeof v.due === "string") srs[k] = v;
        else srs[k] = { box: typeof v === "number" ? Math.max(1, Math.min(7, v)) : 1, due: today };
      }
      out.srs = srs;
    }
    return out;
  },
};

/** Versión que declara un dato guardado (sin número = 1, la primera). */
export const versionOf = (raw: Raw) => (typeof raw.version === "number" && raw.version >= 1 ? Math.floor(raw.version) : 1);

/** Lleva un progreso guardado a la versión actual. Si ya es más nuevo, lo devuelve igual. */
export function migrate(raw: Raw, today: string): Raw {
  let v = versionOf(raw);
  const original = v;
  let out: Raw = { ...raw };
  while (v < SCHEMA_VERSION) {
    out = MIGRATIONS[v]?.(out, today) ?? out;
    v++;
  }
  out.version = Math.max(original, SCHEMA_VERSION);
  return out;
}
