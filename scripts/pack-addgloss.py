#!/usr/bin/env python3
# Uso (desde cualquier carpeta): python3 scripts/pack-addgloss.py "palabra=traducción" ...
# Agrega entradas a lib/gloss-leben.ts (ignora las que ya existen).
import os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(root, "lib", "gloss-leben.ts")
s = open(p, encoding="utf-8").read()
for a in sys.argv[1:]:
    k, v = a.split("=", 1)
    if f"  {k}: " in s:
        continue
    s = s.replace("= {};", "= {\n};", 1) if "= {};" in s else s
    s = s.replace("\n};", f'\n  {k}: "{v}",\n}};', 1)
open(p, "w", encoding="utf-8").write(s)
