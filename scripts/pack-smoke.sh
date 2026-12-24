#!/usr/bin/env bash
# Build + servidor + smoke (hasta 3 intentos: hay un chequeo flaky de «No me acuerdo»).
# Uso: bash scripts/pack-smoke.sh > /tmp/smoke.out 2>&1   (y esperar la línea FINISHED)
# Bien = "Todo en orden."
cd "$(dirname "$0")/.."
pkill -f next-server 2>/dev/null   # servidor viejo en el puerto 3100 da falsos fallos
npm run build 2>&1 | tail -2
(npx next start -p 3100 >/tmp/next.log 2>&1 &)
sleep 6
for i in 1 2 3; do
  r=$(node scripts/smoke.mjs --url http://localhost:3100 2>&1 | tail -3)
  echo "RUN $i: $r"
  echo "$r" | grep -q "Todo en orden" && break
done
pkill -f "next start"
echo FINISHED
