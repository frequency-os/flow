#!/usr/bin/env python3
"""Сторож тем: CSS не має посилатися на теми, яких у застосунку нема.

Теми живуть у THEME_META (src/scripts/core/05-spaces.js). Коли тему
перейменували (light → fq-light, 2026), правила html[data-theme="light"]
тихо перестали діяти, але лишились у CSS — і наступні сесії правили їх,
думаючи, що змінюють світлу тему. 02.12.2026 прибрано 81 таку пару
«селектор → оголошення» (доказ: обчислені стилі 2848 елементів не змінились).

Для світлої/темної половини пиши html.t-light / html:not(.t-light) або
html[data-theme="fq-light"]. Коментарі CSS не перевіряються.
"""
import glob
import re
import sys

src = open("src/scripts/core/05-spaces.js", encoding="utf-8").read()
meta = src[src.index("const THEME_META={"):src.index("};", src.index("const THEME_META={"))]
known = set(re.findall(r"'([\w-]+)'\s*:\s*\[", meta))

bad = []
for f in sorted(glob.glob("src/styles/*.css") + glob.glob("src/styles/core/*.css")):
    css = open(f, encoding="utf-8").read()
    css_nc = re.sub(r"/\*.*?\*/", lambda m: "\n" * m.group(0).count("\n"), css, flags=re.S)
    for no, line in enumerate(css_nc.split("\n"), 1):
        for name in re.findall(r'\[data-theme="?([\w-]+)"?\]', line):
            if name not in known:
                bad.append(f"{f}:{no} — data-theme=\"{name}\"")

if bad:
    print(f"   ❌ CSS посилається на теми, яких нема (є лише: {', '.join(sorted(known))}):")
    for b in bad[:20]:
        print("      " + b)
    if len(bad) > 20:
        print(f"      …ще {len(bad) - 20}")
    sys.exit(1)
print(f"   ✅ CSS знає лише справжні теми ({', '.join(sorted(known))})")
