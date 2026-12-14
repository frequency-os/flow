#!/usr/bin/env python3
"""Скільки українських рядків інтерфейсу ще не переведено — звіт по файлах (не валить check).

Рахує рядки коду з кирилицею в лапках/тегах, які не є коментарем і не містять
виклику i18n.*, ні пари двомовних помічників (T/mrT/scsT/wdTT/caL/moT/fcT, en?…:…).
Це ОЦІНКА для планування: у промптах моделі, назвах даних і dev-коді теж є кирилиця.
Запуск: python3 tools/i18n-todo.py [кількість файлів]
"""
import os, re, sys, glob
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
cy = re.compile('[А-Яа-яІіЇїЄєʼ]')
quoted = re.compile(r"['\"`>][^'\"`<]*[А-Яа-яІіЇїЄє]")
pairs = re.compile(r"i18n\.|\bT\(|mrT\(|scsT\(|wdTT\(|caL\(|moT\(|fcT\(|\ben\s*\?|tdEn\(\)|data-i18n")
rows = []
files = glob.glob(os.path.join(ROOT, 'src/scripts/core/*.js')) + glob.glob(os.path.join(ROOT, 'src/scripts/*.js'))
for p in files:
    if os.path.basename(p).startswith('00a-i18n-uk'): continue   # сам словник української
    n = 0
    for l in open(p, encoding='utf-8'):
        st = l.strip()
        if st.startswith(('//', '/*', '*')) or not cy.search(l) or not quoted.search(l) or pairs.search(l):
            continue
        n += 1
    if n: rows.append((n, os.path.relpath(p, ROOT)))
rows.sort(reverse=True)
top = int(sys.argv[1]) if len(sys.argv) > 1 else 25
print('Не переведено (оцінка, рядків коду): %d у %d файлах' % (sum(r[0] for r in rows), len(rows)))
for n, f in rows[:top]:
    print('%5d  %s' % (n, f))
