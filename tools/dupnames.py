#!/usr/bin/env python3
"""Однакові імена всередині core/ — «тиха підміна» функцій.

Усі файли src/scripts/core/ збірка зливає в ОДИН <script>. Усередині одного
скрипта JavaScript дозволяє оголосити `function x` двічі: без помилки
перемагає пізніша, і всі виклики першої тихо йдуть у чужу функцію.
Так 18.11.2026 «Полотно» (61-folder-canvas.js) зламало «Фокус» (fcRender)
і перетягування котика (fcBindDrag), а ще раніше window.ypNearest=… затер
однойменну функцію в 66-year-planner.js. Браузер і scriptcheck.js тут
мовчать, тому шукаємо самі:

  1) одне ім'я верхнього рівня (function / var) — у двох різних файлах;
  2) `window.x = function/стрілка`, коли в core вже є `function x` —
     присвоєння підміняє оголошену функцію (вона ж і є window.x).
     `window.x = x` (просто «виставити назовні») — це нормально;
  3) `function x` двічі в ОДНОМУ файлі — те саме, тільки ближче: так
     09.12.2026 «вигляд блока» затер «вигляд папки» (дві fhLookSheet
     у 36-chats.js), і шторка папки 9 днів не відкривалась.

Верхній рівень у core — відступ рівно 2 пробіли (так оформлено всі файли).
Запуск: python3 tools/dupnames.py. Код виходу 1 — є конфлікти.
"""
import os, re, sys, glob, collections

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CORE = os.path.join(ROOT, 'src', 'scripts', 'core')

FUNC = re.compile(r'^  (?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)')   # лише function: повторний var — не підміна
DECL = re.compile(r'^  (?:async\s+)?(?:function\s*\*?\s*|var\s+)([A-Za-z_$][\w$]*)')
WIN = re.compile(r'\bwindow\.([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)')

decl = collections.defaultdict(list)   # ім'я -> [(файл, рядок)]
wins = []                              # (ім'я, файл, рядок)
for p in sorted(glob.glob(os.path.join(CORE, '*.js'))):
    f = os.path.basename(p)
    for n, line in enumerate(open(p, encoding='utf-8'), 1):
        m = DECL.match(line)
        if m:
            decl[m.group(1)].append((f, n))
        code = line.strip()
        if code.startswith(('//', '/*', '*')):
            continue                   # коментар: там бувають приклади «як НЕ треба»
        code = code.split(' //')[0]    # хвостовий коментар після коду
        for w in WIN.finditer(code):
            wins.append((w.group(1), f, n))

bad = 0
for p in sorted(glob.glob(os.path.join(CORE, '*.js'))):
    f, seen = os.path.basename(p), collections.defaultdict(list)
    for n, line in enumerate(open(p, encoding='utf-8'), 1):
        m = FUNC.match(line)
        if m:
            seen[m.group(1)].append(n)
    for name, rows in sorted(seen.items()):
        if len(rows) > 1:
            bad += 1
            print(f'   ❌ function {name} оголошено двічі в {f} — діє остання, перша тихо зникає: рядки '
                  + ', '.join(map(str, rows)))
for name, where in sorted(decl.items()):
    if len({f for f, _ in where}) > 1:
        bad += 1
        print(f'   ❌ «{name}» оголошено в кількох файлах — пізніший тихо підміняє ранній: '
              + ', '.join(f'{f}:{n}' for f, n in where))
for name, f, n in wins:
    fn = [(df, dn) for df, dn in decl.get(name, [])]
    if fn:
        bad += 1
        print(f'   ❌ window.{name} = … у {f}:{n} підміняє оголошену функцію {name} ('
              + ', '.join(f'{df}:{dn}' for df, dn in fn) + ')')

if bad:
    print('      → дай одній з них інше ім\'я (з префіксом свого файла)')
    sys.exit(1)
print(f'   ✅ {len(decl)} імен верхнього рівня в core — без тихих підмін')
