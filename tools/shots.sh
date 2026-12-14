#!/bin/sh
# Знімки екранів «було → стало»: 12 екранів зібраного dist/index.html у невидимому Electron,
# телефон і ноутбук, дві теми, дві мови (деталі — на початку tools/shots.js).
# Сам нічого не збирає: спершу npm run build. Справжніх даних не бачить (окремий тимчасовий профіль).
#   npm run shots              — усі 72 знімки (~6 хв)
#   npm run shots -- --quick   — 12 знімків телефона у світлій темі (~1 хв)
cd "$(dirname "$0")/.." || exit 1
case " $* " in *.html*) ;; *) [ -f dist/index.html ] || { echo "❌ немає dist/index.html — спершу npm run build"; exit 1; } ;; esac

# Electron — як у smoke.sh: свій node_modules або головної копії репо (для worktree)
E=./node_modules/.bin/electron
if [ ! -x "$E" ]; then
  common=$(git rev-parse --git-common-dir 2>/dev/null) && E="$(cd "$common/.." && pwd)/node_modules/.bin/electron"
fi
[ -x "$E" ] || { echo "❌ не знайдено Electron — запусти npm install"; exit 1; }

exec "$E" tools/shots.js "$@"
