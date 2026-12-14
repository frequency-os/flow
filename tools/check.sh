#!/bin/sh
# Перевірка здоров'я проєкту.
cd "$(dirname "$0")/.." || exit 1
TMP=$(mktemp -d); bad=0
say(){ case "$2" in OK) echo "   ✅ $1";; *) echo "   ❌ $1 — $2"; bad=$((bad+1));; esac; }

echo "1) Синтаксис JS (кожен файл src/ окремо):"
for f in src/scripts/*.js; do
  [ -e "$f" ] || continue
  say "$(basename "$f")" "$(./tools/jscheck.sh "$f")"
done
for d in src/scripts/*/; do
  [ -d "$d" ] || continue
  cat "$d"*.js > "$TMP/j.js"
  say "$(basename "$d")/ (усі частини разом)" "$(./tools/jscheck.sh "$TMP/j.js")"
done
for f in src/vendor/*.js; do
  [ -e "$f" ] || continue
  say "vendor/$(basename "$f")" "$(./tools/jscheck.sh "$f")"
done

echo "2) Збірка:"
# Без пайпа в sed: інакше код помилки збірки губився, і далі перевірявся СТАРИЙ dist.
python3 tools/build.py > "$TMP/build.log" 2>&1; built=$?
sed 's/^/   /' "$TMP/build.log"
if [ "$built" != 0 ]; then
  echo "   ❌ збірка не вдалась — далі не перевіряю: dist/ лишився старий"
  rm -rf "$TMP"; echo "\nПроблем: $((bad+1))"; exit 1
fi

echo "3) Синтаксис так, як його бачить браузер (кожен <script> з dist/index.html по черзі):"
# Крок 1 розбирає файли як тіло функції й пропускає, наприклад, return на
# верхньому рівні. Тут — справжній розбір скрипта + конфлікти імен між блоками.
if command -v node >/dev/null 2>&1; then
  node tools/scriptcheck.js dist/index.html || bad=$((bad+1))
else
  echo "   ❌ немає Node — поставити: brew install node"; bad=$((bad+1))
fi
# Усередині ОДНОГО <script> браузер дозволяє оголосити функцію двічі — мовчки
# перемагає пізніша. Core — один <script>, тож шукаємо такі імена самі.
echo "   однакові імена всередині core/ (тиха підміна функцій):"
python3 tools/dupnames.py || bad=$((bad+1))

echo "4) Автономність (чи потрібен інтернет, щоб застосунок відкрився):"
# Дивимось лише на теги, які браузер вантажить САМ при відкритті сторінки.
# Вбудовані відео (YouTube) і програвач SoundCloud не рахуємо: вони за визначенням
# потребують мережі і вантажаться лише коли ти сам натиснеш «грати» / «Слухати».
ext=$(grep -oE '<(script|link|img|iframe)[^>]*(src|href)="https?://[^"]*"' dist/index.html \
      | grep -vE 'youtube\.com|youtu\.be|vimeo\.com|w\.soundcloud\.com/player' | sort -u)
if [ -z "$ext" ]; then
  echo "   ✅ жодного зовнішнього завантаження при старті"
else
  echo "   ❌ тягне з мережі при старті:"; echo "$ext" | sed 's/^/      /'; bad=$((bad+1))
fi
for f in jszip.min.js pdf.min.js supabase.min.js; do
  if [ -f "dist/vendor/$f" ]; then echo "   ✅ vendor/$f на місці"
  else echo "   ❌ vendor/$f відсутній — запусти ./tools/build-vendor.sh"; bad=$((bad+1)); fi
done

echo "5) Що змінилось відносно оригіналу (original/index11.html):"
if [ -f original/index11.html ]; then
  echo "   рядків додано/прибрано: $(diff original/index11.html dist/index.html | grep -c '^[<>]')"
else
  echo "   (еталона нема на цьому Mac — крок пропущено; з 04.09.2026 він лежить поза git)"
fi

echo "6) Карта коду (CODEMAP.md):"
if out=$(python3 tools/codemap.py --check 2>&1); then
  echo "   ✅ $out"
else
  echo "   ❌ $out"; bad=$((bad+1))
fi

echo "7) Дати (toISOString().slice(0,10) — це день за UTC, вночі в Україні він ще «вчора»):"
# Вартовий, щоб баг «галочка на завтра» не повернувся. Де справді потрібен UTC —
# допиши в рядок коментар // utc-ok, і перевірка його пропустить.
utc=$(grep -rnE 'toISOString\(\)\.(slice|substr|substring)\(0, *10\)' src/scripts | grep -v 'utc-ok')
if [ -z "$utc" ]; then
  echo "   ✅ усі дні рахуються за місцевим часом (ymdLocal)"
else
  echo "   ❌ UTC-дата замість місцевої — заміни на ymdLocal(d) або познач // utc-ok:"
  echo "$utc" | sed 's/^/      /'; bad=$((bad+1))
fi

echo "8) Збірка для iOS (dist-ios/ без dev-коду і без 'unsafe-eval'):"
# Сам dist-ios не збирає: python3 tools/build.py --ios. Нема теки — крок пропускається.
./tools/check-ios.sh || bad=$((bad+1))

echo "9) Секрети (gitleaks: ключі, токени, паролі в історії git і в незакомічених правках):"
# Репо публічне: забутий ключ видно всьому світу. Правила й винятки — .gitleaks.toml.
GL=tools/bin/gitleaks
if [ ! -x "$GL" ]; then
  echo "   (gitleaks нема на цьому Mac — крок пропущено; як поставити — tools/bin/.gitignore)"
else
  if "$GL" git . --redact --no-banner --log-level error -v > "$TMP/gl.log" 2>&1 \
     && "$GL" git . --pre-commit --redact --no-banner --log-level error -v >> "$TMP/gl.log" 2>&1; then
    echo "   ✅ ні в історії, ні в незакомічених правках секретів нема"
  else
    echo "   ❌ знайдено щось схоже на секрет (значення приховано):"
    grep -E "RuleID|File|Line|Commit" "$TMP/gl.log" | sed 's/^/      /'; bad=$((bad+1))
  fi
  # Хук перед комітом — та сама перевірка для кожного коміту. Ставимо/оновлюємо копію.
  HOOK=.git/hooks/pre-commit
  if [ -d .git/hooks ] && ! cmp -s tools/git-pre-commit.sh "$HOOK"; then
    if [ -e "$HOOK" ] && ! grep -q gitleaks "$HOOK"; then
      echo "   ⚠️  .git/hooks/pre-commit уже є і він не наш — не чіпаю"
    else
      cp tools/git-pre-commit.sh "$HOOK" && chmod +x "$HOOK" && echo "   ✅ хук перед комітом встановлено"
    fi
  fi
fi

echo "11) Теми в CSS (правила для тем, яких нема, тихо не діють):"
python3 tools/themecheck.py || bad=$((bad+1))

echo "12) Реєстр блоків (меню «＋ Блок», Магазин і стара дошка — з одного опису):"
node tools/blockcheck.mjs || bad=$((bad+1))

echo "13) Довідник блоків для конектора Claude (worker/frequency-mcp-worker.js — з того самого реєстру):"
node tools/mcp-blocks.mjs || bad=$((bad+1))

echo "14) Переклади (i18n: множина, ключі uk = en, кожен i18n.t('…') має запис):"
node tools/i18n-check.js || bad=$((bad+1))

echo "15) Старт з AI Core: розбір фрази «4 євро за каву» (tools/test-start-core.js):"
node tools/test-start-core.js || bad=$((bad+1))

echo "10) Робочі копії (git worktree) — нагадування, перевірку не валить:"
# Старі копії тримають старий код: сесія чи прев'ю звідти показують «не ту» програму.
python3 tools/tidy.py --quiet || echo "   (не вдалось порахувати копії — пропущено)"

rm -rf "$TMP"
# Код виходу важливий: за ним deploy.sh вирішує, чи можна публікувати.
[ "$bad" = 0 ] && { echo "\nВсе гаразд."; exit 0; }
echo "\nПроблем: $bad"; exit 1
