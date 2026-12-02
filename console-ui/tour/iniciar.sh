#!/usr/bin/env bash
# Sobe o que faltar do console (backend :7001 e interface :5174) e abre o tour guiado.
# Uso: console-ui/tour/iniciar.sh            o tour inteiro
#      console-ui/tour/iniciar.sh --ato 4    começa num ato
# Ao sair, derruba só o que ele mesmo subiu.
set -euo pipefail
raiz="$(cd "$(dirname "$0")/../.." && pwd)"
logs="${TMPDIR:-/tmp}"
pids=()
trap 'for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done' EXIT

no_ar() { curl -s -o /dev/null "$1"; }
esperar() {
  for _ in $(seq 1 90); do no_ar "$1" && return 0; sleep 1; done
  echo "$1 não respondeu em 90 s; veja os logs em $logs/iam-*.log" >&2
  exit 1
}

if ! no_ar http://localhost:7001/cenario; then
  cd "$raiz/backend"
  if [ ! -f console/cp.txt ] || [ ! -d console/target/classes ]; then
    echo "compilando o backend (só na primeira vez)…"
    mvn -q install -DskipTests
    mvn -q -pl console dependency:build-classpath -Dmdep.outputFile=cp.txt
  fi
  echo "subindo o backend do console na 7001…"
  java -cp "iam-core/target/classes:console/target/classes:$(cat console/cp.txt)" poo.console.Main \
    >"$logs/iam-console.log" 2>&1 &
  pids+=($!)
fi

cd "$raiz/console-ui"
[ -d node_modules ] || { echo "rode antes: cd console-ui && pnpm install" >&2; exit 1; }
if ! no_ar http://localhost:5174; then
  echo "subindo a interface na 5174…"
  node_modules/.bin/vite --port 5174 --strictPort >"$logs/iam-console-ui.log" 2>&1 &
  pids+=($!)
fi

esperar http://localhost:7001/cenario
esperar http://localhost:5174
echo "tour no ar: → avança · ← refaz o ato · R recomeça · H esconde o cartão · feche a janela para sair"
node tour/tour.mjs "$@"
