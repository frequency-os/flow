#!/bin/sh
# Стенд «два пристрої»: два вікна-«телефони» одного акаунта і фейкова хмара.
# Сценарії S0–S9: чи не затирає один пристрій правки іншого. Відомі баги main —
# жовті (xfail), не валять. Код 0 — нових поломок нема, 1 — неочікуване,
# 2 — тайм-аут, 3 — зламано сам стенд. Сам нічого не збирає: спершу npm run build.
# Можна прогнати на будь-якій збірці: ./tools/test-sync.sh /шлях/до/dist [--only S2,S3] [--strict] [--show] [--verbose]
# (або npm run test:sync -- /шлях/до/dist). Без шляху — dist/ цього репо.
# відносний шлях до збірки рахуємо від того, звідки запустили (npm сам переходить у корінь — тоді INIT_CWD)
if [ -n "$npm_lifecycle_event" ] && [ -n "$INIT_CWD" ]; then FLOW_SYNC_CWD=$INIT_CWD; else FLOW_SYNC_CWD=$(pwd); fi
export FLOW_SYNC_CWD
cd "$(dirname "$0")/.." || exit 1
# шлях до збірки — перший аргумент без «-» (крім значення після --only); без нього — dist/ цього репо
T=""; prev=""
for a in "$@"; do
  case "$a" in -*) ;; *) [ "$prev" != "--only" ] && [ -z "$T" ] && T="$a";; esac
  prev="$a"
done
if [ -z "$T" ]; then
  [ -f dist/index.html ] || { echo "❌ немає dist/index.html — спершу npm run build"; exit 1; }
fi
# Electron — як у smoke.sh: свій node_modules або головної копії репо (для worktree)
E=./node_modules/.bin/electron
if [ ! -x "$E" ]; then
  common=$(git rev-parse --git-common-dir 2>/dev/null) && E="$(cd "$common/.." && pwd)/node_modules/.bin/electron"
fi
[ -x "$E" ] || { echo "❌ не знайдено Electron — запусти npm install"; exit 1; }
exec "$E" tools/test-sync.js "$@"
