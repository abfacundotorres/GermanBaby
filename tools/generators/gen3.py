# -*- coding: utf-8 -*-
# Genera lib/content/b2-part11.ts y lib/content/b2r-extras.ts desde specs/*.py y mueve palabras del entrenador.
import json, sys, importlib.util, os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
SPEC_DIR = os.path.dirname(os.path.abspath(__file__)) + "/specs3"
DRY = "--dry" in sys.argv

def load(p):
    s = importlib.util.spec_from_file_location("m", p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.U

order = ["werte", "markt", "reform", "krise", "argument"]
units = [load(f"{SPEC_DIR}/{n}.py") for n in order if os.path.exists(f"{SPEC_DIR}/{n}.py")]

# --- entrenador ---
cv = open(f"{ROOT}/lib/content/core-vocab.ts", encoding="utf-8").read().split("\n")
b2s = next(i for i, l in enumerate(cv) if l.startswith("## B2"))
b2e = next((i for i in range(b2s + 1, len(cv)) if cv[i].startswith("## ")), len(cv))
idx = {}
for i in range(b2s + 1, b2e):
    p = cv[i].split("|")
    if len(p) >= 4:
        idx[p[0]] = (i, p)
        if p[0].split(' ',1)[0] in ('der','die','das'): idx[p[0].split(' ',1)[1]] = (i, p)
used = set()

def vobj(de, emoji=None):
    if de not in idx: raise SystemExit(f"FALTA en B2: {de}")
    i, p = idx[de]; used.add(i)
    d = {"de": p[0], "es": p[1], "ex": (p[2], p[3])}
    return d

J = lambda o: json.dumps(o, ensure_ascii=False)
def pos(key, n=4): return sum(ord(c) for c in key) % n
def place(ans, wrong, key):
    opts = list(wrong); opts.insert(pos(key, len(wrong) + 1), ans); return opts

def lemma_for(ans, words):
    a = ans.lower()
    for w in words:
        wl = w.lower()
        if a == wl or a.startswith(wl[:max(4, len(wl) - 2)]): return w
    return None

def cz_ts(c, words, es_of):
    sent, es, opts = c[0], c[1], c[2]
    ans = opts[0]; shuffled = place(ans, opts[1:], sent)
    lem = c[3] if len(c) > 3 else lemma_for(ans, words)
    if lem is None or lem not in es_of: expl = f"«{ans}»."
    else: expl = f"«{lem}» = {es_of[lem]}."
    assert sent.count("___") == 1, sent
    return f'cz({J(sent)}, {J(es)}, {J(shuffled)}, {J(ans)}, {J(expl)})'

def q_ts(q, key):
    if q[0] == "c":
        _, text, opts, why = q; ans = opts[0]; sh = place(ans, opts[1:], text)
        return f'{{ type: "choice", q: {J(text)}, options: {J(sh)}, answer: {J(ans)}, why: {J(why)} }}'
    if q[0] == "t":
        return f'{{ type: "tf", q: {J(q[1])}, answer: {"true" if q[2] else "false"}, why: {J(q[3])} }}'
    if q[0] == "f":
        return f'{{ type: "fill", q: {J(q[1])}, answers: {J(q[2])}, hint: {J(q[3])}, why: {J(q[4])} }}'
    raise ValueError(q)

def lines_ts(lines, ind):
    return "\n".join(f'{ind}[{J(a)}, {J(b)}, {J(c)}, {J(d)}],' for a, b, c, d in lines)

# ---------- unidades ----------
out = ['// B2 ampliado (4): sustantivos abstractos por campos semánticos: valores, mercado, reformas, crisis, argumentos.',
       '// Las palabras vienen del entrenador de B2: pasaron a lecciones para practicarlas con ejercicios y diálogos.', '',
       'import type { Unit, HandExercise } from "../curriculum.ts";', '',
       'type Cloze = Extract<HandExercise, { kind: "cloze" }>;',
       'const cz = (sentence: string, es: string, options: string[], answer: string, explanation: string): Cloze => ({ kind: "cloze", sentence, es, options, answer, explanation, category: "vocabulario" });', '',
       'export const UNITS_B2_PART11: Unit[] = [']
for U in units:
    ch = U["chat"]
    out += ['  {', f'    id: {J(U["id"])},', f'    title: {J(U["title"])},', f'    emoji: {J(U["emoji"])},', '    level: "B2",', f'    description: {J(U["desc"])},',
            '    chat: {', f'      title: {J(ch[0])},', f'      scenario: {J(ch[1])},', f'      opener: {J(ch[2])},', f'      openerEs: {J(ch[3])},', '    },', '    lessons: [']
    for L in U["lessons"]:
        words = L["words"].split()
        assert len(words) == 9, (L["id"], len(words))
        vs = [vobj(w) for w in words]
        es_of = {v["de"].split(" ",1)[-1]: v["es"] for v in vs}
        vocab = ",\n          ".join(f'{{ de: {J(v["de"])}, es: {J(v["es"])}, example: {{ de: {J(v["ex"][0])}, es: {J(v["ex"][1])} }} }}' for v in vs)
        goal = "Usar " + ", ".join(words[:-1]) + " y " + words[-1] + "."
        ex = [cz_ts(c, words, es_of) for c in L["cloze"]]
        ex.append(f'{{ kind: "write", es: {J(L["write"][0])}, references: {J([L["write"][1]])} }}')
        ex.append(f'{{ kind: "speak", de: {J(L["speak"][0])}, es: {J(L["speak"][1])} }}')
        dt, st, dl, dq = L["dlg"]
        dls = ",\n            ".join(f'{{ who: {J(a)}, name: {J(b)}, de: {J(c)}, es: {J(d)} }}' for a, b, c, d in dl)
        dqs = ",\n            ".join(q_ts(q, 0) for q in dq)
        out += ['      {', f'        id: {J(L["id"])},', f'        title: {J(L["title"])},', f'        goal: {J(goal)},', f'        vocab: [{vocab}],',
                '        exercises: [', "          " + ",\n          ".join(ex) + ",", '        ],',
                '        dialogue: {', f'          title: {J(dt)},', f'          setting: {J(st)},', '          lines: [', "            " + dls + ",", '          ],',
                '          questions: [', "            " + dqs + ",", '          ],', '        },', '      },']
    out += ['    ],', '  },']
out.append('];')
open(f"{ROOT}/lib/content/b2-part11.ts", "w", encoding="utf-8").write("\n".join(out) + "\n")

# ---------- extras ----------
E = ['// B2 ampliado (b2-part11.ts): lectura, práctica, vocabulario temático y escucha larga de las 5 unidades nuevas',
     '// (valores, mercado, reformas, crisis, argumentos). Todo es «bonus».', '',
     'import type { Lesson } from "../curriculum.ts";', 'import type { FreePrompt } from "./free-prompts.ts";', 'import { reading } from "./readings.ts";',
     'import { practice, cz, qz } from "./practice-a2.ts";', 'import { listening } from "./long-listening.ts";', 'import { thema, w } from "./thematic.ts";', '']
R, P, F, T, LO = [], [], [], [], []
for U in units:
    uid = U["id"]; r = U["reading"]
    R.append(f'  {J(uid)}: reading(\n    {J(r["title"])},\n    {J(r["goal"])},\n    [], [],\n    {J(r["de"])},\n    [\n' + "\n".join(f'      {J(t)},' for t in r["text"]) + '\n    ],\n    [\n' + "\n".join(f'      {J(t)},' for t in r["tr"]) + '\n    ],\n    [\n' + "\n".join(f'      {q_ts(q, 0)},' for q in r["q"]) + '\n    ],\n  ),')
    p = U["practice"]
    pex = [f'cz({J(c[0])}, {J(c[1])}, {J(place(c[2][0], c[2][1:], c[0]))}, {J(c[2][0])}, {J(c[3])})' for c in p["cloze"]]
    m = p["qz_mean"]; ok = p["qz_ok"]
    pex.append(f'qz({J(m[0])}, {J(place(m[1][0], m[1][1:], m[0]))}, {J(m[1][0])}, {J(m[2])})')
    pex.append(f'qz({J(ok[0])}, {J(place(ok[1][0], ok[1][1:], ok[0]))}, {J(ok[1][0])}, {J(ok[2])})')
    b = p["build"]; pex.append(f'{{ kind: "build", es: {J(b[0])}, answer: {J(b[1])}, extra: {J(b[2])} }}')
    pex.append(f'{{ kind: "write", es: {J(p["write"][0])}, references: {J(p["write"][1])} }}')
    pex.append(f'{{ kind: "dictation", de: {J(p["dict"][0])}, es: {J(p["dict"][1])} }}')
    pex.append(f'{{ kind: "speak", de: {J(p["speak"][0])}, es: {J(p["speak"][1])} }}')
    P.append(f'  {J(uid)}: practice(\n    {J(p["topic"])},\n    {J(p["goal"])},\n    [\n' + "\n".join(f'      {e},' for e in pex) + f'\n    ],\n    {J(p["dtitle"])},\n    {J(p["setting"])},\n    [\n{lines_ts(p["lines"], "      ")}\n    ],\n    [\n' + "\n".join(f'      {q_ts(q, 0)},' for q in p["q"]) + '\n    ],\n  ),')
    fr = U["free"]
    F.append(f'  {J(uid)}: {{ prompt: {J(fr["prompt"])}, focus: {J(fr["focus"])}, minSentences: 5 }},')
    t = U["them"]
    ws = []
    for de, emoji in t["words"]:
        v = vobj(de); ws.append(f'      w({J(v["de"])}, {J(v["es"])}, {J(emoji)}, {J(v["ex"][0])}, {J(v["ex"][1])})')
    twords = [de for de, _ in t["words"]]; es_of = {de: idx[de][1][1] for de in twords}
    tex = [cz_ts(c, twords, es_of) for c in t["cloze"]] + [f'{{ kind: "write", es: {J(a)}, references: {J(b)} }}' for a, b in t["write"]]
    T.append(f'  {J(uid)}: thema(\n    {J(t["title"])},\n    {J(t["emoji"])},\n    {J(t["goal"])},\n    [\n' + "\n".join(f'      {J(s)},' for s in t["intro"]) + '\n    ],\n    [\n' + "\n".join(f'      {J(s)},' for s in t["notes"]) + '\n    ],\n    [\n' + ",\n".join(ws) + '\n    ],\n    [\n' + "\n".join(f'      {e},' for e in tex) + f'\n    ],\n    {J(t["dtitle"])},\n    {J(t["setting"])},\n    [\n{lines_ts(t["lines"], "      ")}\n    ],\n    [\n' + "\n".join(f'      {q_ts(q, 0)},' for q in t["q"]) + '\n    ],\n  ),')
    lg = U["long"]
    LO.append(f'  {J(uid)}: listening(\n    {J(lg["title"])},\n    {J(lg["goal"])},\n    {J(lg["dtitle"])},\n    {J(lg["setting"])},\n    [\n{lines_ts(lg["lines"], "      ")}\n    ],\n    [\n' + "\n".join(f'      {q_ts(q, 0)},' for q in lg["q"]) + '\n    ],\n  ),')
E += ['/** Clave: id de la unidad. */', 'export const READINGS_B2R: Record<string, Lesson> = {'] + R + ['};', '', 'export const PRACTICE_B2R: Record<string, Lesson> = {'] + P + ['};', '', 'export const FREE_PROMPTS_B2R: Record<string, FreePrompt> = {'] + F + ['};', '', 'export const THEMATIC_B2R: Record<string, Lesson> = {'] + T + ['};', '', 'export const LONG_B2R: Record<string, Lesson> = {'] + LO + ['};']
open(f"{ROOT}/lib/content/b2r-extras.ts", "w", encoding="utf-8").write("\n".join(E) + "\n")

# ---------- borrar del entrenador ----------
if not DRY:
    keep = [l for i, l in enumerate(cv) if i not in used]
    open(f"{ROOT}/lib/content/core-vocab.ts", "w", encoding="utf-8").write("\n".join(keep))
print("unidades:", len(units), "palabras movidas:", len(used))
