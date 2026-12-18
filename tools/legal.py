#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Юридичні сторінки сайту з текстів docs/legal.

Джерело — Markdown у docs/legal/ (його й правимо). Цей скрипт робить із нього
чотири самодостатні сторінки в src/web/, звідки їх публікує tools/deploy.sh:

    privacy-policy.uk.md → privacy.html        support.uk.md → support.html
    privacy-policy.en.md → privacy-en.html     support.en.md → support-en.html

Запуск:
    python3 tools/legal.py                 — зібрати сторінки в src/web/
    python3 tools/legal.py --draft <тека>  — чернетка для перегляду (з плашкою)
    python3 tools/legal.py --check         — лише сказати, чи сторінки свіжі

Запобіжник: доки в тексті є «[ЗАПОВНИТИ: …]» чи «[ПЕРЕВІРИТИ: …]», у src/web/
нічого не пишемо — усе з src/web/ їде на сайт, а недописана політика там
гірша, ніж її відсутність. Подивитись чернетку можна через --draft.

Сторінка не тягне нічого ззовні: без скриптів, шрифтів і картинок із мережі.
Розуміємо лише ту розмітку, яка є в наших текстах: заголовки #/##/###,
абзаци, списки «- », таблиці, **жирний**, [посилання](адреса) і лінію «---».
"""
import html
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs', 'legal')
WEB = os.path.join(ROOT, 'src', 'web')

# джерело, сторінка, мова, та сама сторінка іншою мовою, сусідня сторінка
PAGES = [
    ('privacy-policy.uk.md', 'privacy.html', 'uk', 'privacy-en.html', 'support.html'),
    ('privacy-policy.en.md', 'privacy-en.html', 'en', 'privacy.html', 'support-en.html'),
    ('support.uk.md', 'support.html', 'uk', 'support-en.html', 'privacy.html'),
    ('support.en.md', 'support-en.html', 'en', 'support.html', 'privacy-en.html'),
]
WORDS = {
    'uk': {'other': 'English', 'privacy': 'Політика приватності', 'support': 'Підтримка',
           'draft': 'ЧЕРНЕТКА — не опубліковано: у тексті є незаповнені місця'},
    'en': {'other': 'Українською', 'privacy': 'Privacy Policy', 'support': 'Support',
           'draft': 'DRAFT — not published: the text still has unfilled places'},
}
TODO = re.compile(r'\[(?:ЗАПОВНИТИ|ПЕРЕВІРИТИ)[^\]]*\]', re.S)

# Кольори — ті самі, що в темах застосунку й на сторінці згоди (src/web/consent.html).
CSS = """
:root{--bg:#f2f2f7;--card:#ffffff;--text:#1c1c1e;--muted:#6e6e73;--line:#e5e5ea;--accent:#5856d6;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#000000;--card:#1c1c1e;--text:#f5f5f7;--muted:#98989f;--line:#2c2c2e;--accent:#7d7aff;color-scheme:dark}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:17px/1.55 -apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,'Segoe UI',Roboto,sans-serif;
  padding:calc(20px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) calc(40px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left))}
main{max-width:720px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:24px 20px;overflow-wrap:anywhere}
nav{max-width:720px;margin:0 auto 14px;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:15px}
nav .home{margin-right:auto;font-weight:700;text-decoration:none;color:var(--text)}
a{color:var(--accent)}
h1{font-size:28px;line-height:1.2;margin:0 0 14px}
h2{font-size:21px;line-height:1.25;margin:30px 0 10px}
h3{font-size:18px;margin:24px 0 8px}
p{margin:0 0 14px}
ul{margin:0 0 14px;padding-left:22px}
li{margin:0 0 8px}
hr{border:0;border-top:1px solid var(--line);margin:24px 0}
.tw{overflow-x:auto;margin:0 0 14px}
table{border-collapse:collapse;width:100%;font-size:15px}
/* у комірках слова не рвемо посеред: вузька таблиця на телефоні гортається вбік усередині .tw */
th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top;overflow-wrap:normal;word-break:normal}
th{color:var(--muted);font-weight:600}
.todo{background:#ffd60a;color:#1c1c1e;border-radius:4px;padding:0 4px}
.draft{max-width:720px;margin:0 auto 14px;background:#ffd60a;color:#1c1c1e;border-radius:12px;padding:10px 14px;font-weight:600}
@media (max-width:480px){main{padding:20px 16px;border-radius:16px}h1{font-size:24px}table{font-size:14px}th,td{padding:7px 8px}}
"""


def inline(text):
    """Жирний, посилання й позначки незаповненого — усе інше лише екрануємо."""
    out, pos = [], 0
    pat = re.compile(r'\*\*(.+?)\*\*|\[([^\]\[]+)\]\(([^)\s]+)\)|(\[(?:ЗАПОВНИТИ|ПЕРЕВІРИТИ)[^\]]*\])', re.S)
    for m in pat.finditer(text):
        out.append(html.escape(text[pos:m.start()], quote=False))
        if m.group(1) is not None:
            out.append('<strong>' + inline(m.group(1)) + '</strong>')
        elif m.group(2) is not None:
            url = m.group(3)
            # лише https і свої сторінки поруч — жодних javascript:, data: тощо
            if not re.match(r'^(https://[^\s"<>]+|[a-z0-9-]+\.html)$', url):
                sys.exit('Недозволена адреса посилання: ' + url)
            ext = ' rel="noopener noreferrer"' if url.startswith('https://') else ''
            out.append('<a href="%s"%s>%s</a>' % (html.escape(url, quote=True), ext, html.escape(m.group(2), quote=False)))
        else:
            out.append('<mark class="todo">' + html.escape(m.group(4), quote=False) + '</mark>')
        pos = m.end()
    out.append(html.escape(text[pos:], quote=False))
    return ''.join(out)


def cells(row):
    return [c.strip() for c in row.strip().strip('|').split('|')]


def body(md):
    """Markdown → HTML. Повертає (заголовок сторінки, розмітка)."""
    lines = md.replace('\r\n', '\n').split('\n')
    out, title, i, n = [], '', 0, len(lines)
    while i < n:
        ln = lines[i]
        if not ln.strip():
            i += 1
            continue
        h = re.match(r'^(#{1,3})\s+(.*)$', ln)
        if h:
            lvl = len(h.group(1))
            if lvl == 1 and not title:
                title = h.group(2).strip()
            out.append('<h%d>%s</h%d>' % (lvl, inline(h.group(2).strip()), lvl))
            i += 1
        elif ln.strip() == '---':
            out.append('<hr>')
            i += 1
        elif ln.lstrip().startswith('|'):
            rows = []
            while i < n and lines[i].lstrip().startswith('|'):
                rows.append(lines[i])
                i += 1
            head, rest = cells(rows[0]), rows[1:]
            if rest and re.match(r'^[\s|:-]+$', rest[0]):
                rest = rest[1:]
            t = ['<div class="tw"><table><thead><tr>'] + ['<th>%s</th>' % inline(c) for c in head] + ['</tr></thead><tbody>']
            for r in rest:
                t.append('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in cells(r)) + '</tr>')
            out.append(''.join(t) + '</tbody></table></div>')
        elif ln.startswith('- '):
            items = []
            while i < n and (lines[i].startswith('- ') or (items and lines[i].startswith('  ') and lines[i].strip())):
                if lines[i].startswith('- '):
                    items.append(lines[i][2:].strip())
                else:
                    items[-1] += ' ' + lines[i].strip()
                i += 1
            out.append('<ul>' + ''.join('<li>%s</li>' % inline(x) for x in items) + '</ul>')
        else:
            par = []
            while i < n and lines[i].strip() and not re.match(r'^(#{1,3}\s|- |\|)', lines[i]) and lines[i].strip() != '---':
                par.append(lines[i].strip())
                i += 1
            # короткі рядки-адреса («Yaroslav Kril / Словаччина / Пошта: …») лишаємо стовпчиком
            short = len(par) > 1 and all(len(x) < 60 for x in par) and not any(x.endswith(('.', ':', ',')) for x in par[:-1])
            out.append('<p>' + ('<br>' if short else ' ').join(inline(x) for x in par) + '</p>')
    return title, '\n'.join(out)


def page(src, lang, other, sibling, draft):
    md = io.open(os.path.join(SRC, src), encoding='utf-8').read()
    title, content = body(md)
    w = WORDS[lang]
    sib = w['support'] if sibling.startswith('support') else w['privacy']
    banner = '<div class="draft">%s</div>\n' % html.escape(w['draft']) if draft else ''
    return ('<!doctype html>\n<html lang="%s">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<meta name="referrer" content="no-referrer">\n'
            '<!-- Зібрано з docs/legal/%s скриптом tools/legal.py. Руками не правити: зміни текст там і запусти npm run legal. -->\n'
            '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src \'self\'; base-uri \'none\'; form-action \'none\'">\n'
            '<title>%s</title>\n<link rel="icon" href="icon-192.png">\n<style>%s</style>\n</head>\n<body>\n'
            '<nav><a class="home" href="./">Frequency</a><a href="%s">%s</a><a href="%s" lang="%s">%s</a></nav>\n%s<main>\n%s\n</main>\n</body>\n</html>\n'
            ) % (lang, src, html.escape(title, quote=False), CSS, sibling, html.escape(sib),
                 other, 'en' if lang == 'uk' else 'uk', html.escape(w['other']), banner, content)


def todos():
    found = []
    for src, _, _, _, _ in PAGES:
        md = io.open(os.path.join(SRC, src), encoding='utf-8').read()
        for m in TODO.finditer(md):
            line = md.count('\n', 0, m.start()) + 1
            found.append('%s:%d  %s' % (src, line, ' '.join(m.group(0).split())[:90]))
    return found


def main(argv):
    draft_dir = None
    if '--draft' in argv:
        k = argv.index('--draft')
        if k + 1 >= len(argv):
            sys.exit('Після --draft вкажи теку для чернетки.')
        draft_dir = os.path.abspath(argv[k + 1])
        if draft_dir == WEB:
            sys.exit('Чернетку не кладемо в src/web/ — звідти все їде на сайт.')
    left = todos()
    if '--check' in argv:
        if left:
            print('⚠️  юридичні сторінки не зібрано: у docs/legal ще %d незаповнених місць' % len(left))
            return 0
        stale = [out for src, out, lang, other, sib in PAGES
                 if not os.path.exists(os.path.join(WEB, out))
                 or io.open(os.path.join(WEB, out), encoding='utf-8').read() != page(src, lang, other, sib, False)]
        if stale:
            print('❌ юридичні сторінки відстали від docs/legal: %s — запусти: npm run legal' % ', '.join(stale))
            return 1
        print('✅ юридичні сторінки свіжі')
        return 0
    if left and not draft_dir:
        print('Сторінки НЕ зібрано: у текстах є незаповнені місця (%d):' % len(left))
        for x in left:
            print('  ' + x)
        print('Заповни їх у docs/legal/ або подивись чернетку: python3 tools/legal.py --draft <тека>')
        return 1
    dest = draft_dir or WEB
    os.makedirs(dest, exist_ok=True)
    for src, out, lang, other, sib in PAGES:
        text = page(src, lang, other, sib, bool(draft_dir) and bool(left))
        io.open(os.path.join(dest, out), 'w', encoding='utf-8').write(text)
        print('%s → %s (%.1f KB)' % (src, os.path.join(os.path.relpath(dest, ROOT), out), len(text.encode('utf-8')) / 1024.0))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
