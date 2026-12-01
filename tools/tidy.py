#!/usr/bin/env python3
"""Прибирання старих робочих копій (git worktree) у .claude/worktrees/.

    npm run tidy                 — лише показати таблицю, нічого не чіпати
    npm run tidy -- --do         — прибрати ВСІ старі (не чіпані DAYS днів)
    npm run tidy -- --do a b     — прибрати лише копії з назвами a, b
    python3 tools/tidy.py --quiet  — для npm run check: один рядок-нагадування

Перед закриттям копії нічого не губиться:
  • свої коміти без гілки (detached HEAD) → мітка archive/worktree/<назва>
    (гілки git worktree remove не видаляє — вони лишаються як були);
  • незакомічені правки → backups/worktrees/<дата>-<назва>/changes.patch
  • нові файли, яких git ще не знає → там само, untracked.tar.gz
Копію, у якій щось мінялось за останню добу, скрипт не закриває НІКОЛИ —
навіть якщо назвати її явно: там, імовірно, зараз працює інша сесія.
"""
import os
import subprocess
import sys
import tarfile
import time

DAYS = 14          # старше — «стара», пропонуємо прибрати
ACTIVE_HOURS = 24  # молодше — «жива», не чіпаємо ніколи


def git(*args, cwd=None, check=True):
    r = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)
    if check and r.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout


def main_root():
    # --git-common-dir з будь-якої копії вказує на .git головної папки.
    common = os.path.abspath(git("rev-parse", "--git-common-dir").strip())
    return os.path.dirname(common)


def worktrees(root):
    out, cur = [], {}
    for line in git("worktree", "list", "--porcelain", cwd=root).splitlines() + [""]:
        if not line:
            if cur:
                out.append(cur)
            cur = {}
            continue
        key, _, val = line.partition(" ")
        cur[key] = val or True
    return out[1:]  # перша — сама головна папка, її не чіпаємо


def dirty_files(path):
    """Шляхи змінених і нових файлів (без ігнорованих)."""
    raw = git("status", "--porcelain", "-z", "--untracked-files=all", cwd=path)
    files, untracked = [], []
    parts = raw.split("\0")
    i = 0
    while i < len(parts):
        p = parts[i]
        if not p:
            i += 1
            continue
        code, name = p[:2], p[3:]
        if code[0] in "RC":  # перейменування: наступний елемент — старе ім'я
            i += 1
        (untracked if code == "??" else files).append(name)
        i += 1
    return files, untracked


def in_main(root, name):
    """Новий файл є і в головній папці за тим самим шляхом? Тоді це розкидана
    копія спільних налаштувань (AGENTS.md, .agents/, .codex/ 28.11 потрапили
    в усі копії), а не робота в цій копії — на її «вік» не впливає.
    Дослівний збіг не вимагаємо: у головній їх потім оновили."""
    return os.path.exists(os.path.join(root, name))


def last_touch(path, files):
    """Остання зміна: найпізніше з часу коміту й часу правки незакомічених файлів."""
    t = int(git("log", "-1", "--format=%ct", cwd=path).strip() or 0)
    for f in files:
        try:
            t = max(t, int(os.path.getmtime(os.path.join(path, f))))
        except OSError:
            pass  # файл видалено — це теж зміна, але часу в нього вже нема
    return t


def describe(root, wt):
    path = wt["worktree"]
    head = wt["HEAD"]
    changed, untracked = dirty_files(path)
    own_new = [f for f in untracked if not in_main(root, f)]
    touch = last_touch(path, changed + own_new)
    age_h = (time.time() - touch) / 3600
    return {
        "name": os.path.basename(path),
        "path": path,
        "head": head,
        "branch": wt.get("branch", "").replace("refs/heads/", "") or None,
        "locked": "locked" in wt,
        "behind": int(git("rev-list", "--count", f"{head}..main", cwd=root).strip()),
        "own": int(git("rev-list", "--count", f"main..{head}", cwd=root).strip()),
        "changed": changed,
        "untracked": untracked,
        "age_h": age_h,
    }


def age_text(h):
    if h < 1:
        return "щойно"
    if h < 48:
        return f"{int(h)} год тому"
    return f"{int(h // 24)} дн тому"


def status(w, here):
    if w["path"] == here:
        return "ти зараз тут"
    if w["locked"]:
        return "замкнена (git worktree lock)"
    if w["age_h"] < ACTIVE_HOURS:
        return "ЖИВА — не чіпати"
    if w["age_h"] >= DAYS * 24:
        return "стара — можна прибрати"
    return "свіжа"


def removable(w, here):
    return w["path"] != here and not w["locked"] and w["age_h"] >= ACTIVE_HOURS


def free_tag(root, base, head):
    """Мітка archive/... ; якщо вже є на ТОМУ Ж коміті — використати її."""
    name, n = base, 1
    while True:
        r = subprocess.run(["git", "rev-parse", "-q", "--verify", f"refs/tags/{name}^{{commit}}"],
                           cwd=root, capture_output=True, text=True)
        if r.returncode != 0:
            return name, False
        if r.stdout.strip() == head:
            return name, True
        n += 1
        name = f"{base}-{n}"


def archive_and_remove(root, w):
    print(f"\n▸ {w['name']}")
    stamp = time.strftime("%Y%m%d-%H%M")
    bdir = os.path.join(root, "backups", "worktrees", f"{stamp}-{w['name']}")

    # 1) Свої коміти без гілки — інакше після закриття їх не знайти.
    if w["own"] and not w["branch"]:
        tag, existed = free_tag(root, f"archive/worktree/{w['name']}", w["head"])
        if not existed:
            git("tag", tag, w["head"], cwd=root)
        print(f"   мітка {tag} → {w['head'][:7]}" + (" (вже була)" if existed else ""))
    elif w["branch"]:
        print(f"   гілка {w['branch']} лишається як є")

    # 2) Незакомічене — у латку й архів. Порожнє не пишемо.
    if w["changed"] or w["untracked"]:
        os.makedirs(bdir, exist_ok=True)
        with open(os.path.join(bdir, "info.txt"), "w") as f:
            f.write(f"копія: {w['path']}\nкоміт: {w['head']}\nгілка: {w['branch'] or '(без гілки)'}\n"
                    f"остання зміна: {age_text(w['age_h'])}\n"
                    "повернути: git apply changes.patch ; tar xzf untracked.tar.gz\n")
        if w["changed"]:
            patch = git("diff", "--binary", "HEAD", cwd=w["path"])
            with open(os.path.join(bdir, "changes.patch"), "w") as f:
                f.write(patch)
        if w["untracked"]:
            with tarfile.open(os.path.join(bdir, "untracked.tar.gz"), "w:gz") as t:
                for name in w["untracked"]:
                    t.add(os.path.join(w["path"], name), arcname=name)
        print(f"   незакомічене ({len(w['changed'])} змін, {len(w['untracked'])} нових) → "
              f"{os.path.relpath(bdir, root)}/")

    # 3) Лише тепер закриваємо. --force: правки вже збережені вище.
    git("worktree", "remove", "--force", w["path"], cwd=root)
    print("   ✅ копію закрито")


def main():
    args = sys.argv[1:]
    quiet = "--quiet" in args
    do = "--do" in args
    names = [a for a in args if not a.startswith("--")]

    root = main_root()
    here = os.path.abspath(git("rev-parse", "--show-toplevel").strip())
    ws = [describe(root, w) for w in worktrees(root)]
    stale = [w for w in ws if removable(w, here) and w["age_h"] >= DAYS * 24]

    if quiet:  # для npm run check: нагадати, але не валити перевірку
        if stale:
            print(f"   ⚠️  старих робочих копій: {len(stale)} (не чіпали {DAYS}+ днів) — "
                  "подивись: npm run tidy")
        else:
            print(f"   ✅ робочих копій: {len(ws)}, старих (>{DAYS} дн) нема")
        return 0

    if not ws:
        print("Робочих копій нема — лише головна папка. Прибирати нічого.")
        return 0

    print(f"Робочі копії (головна папка: {root})\n")
    print(f"{'назва':28} {'відстає':>7} {'свої':>5} {'незбер.':>7}  {'зміна':14} стан")
    for w in ws:
        dirty = len(w["changed"]) + len(w["untracked"])
        print(f"{w['name'][:28]:28} {w['behind']:>7} {w['own']:>5} {dirty:>7}  "
              f"{age_text(w['age_h']):14} {status(w, here)}")

    if not do:
        print(f"\nНічого не змінено. Прибрати старі: npm run tidy -- --do"
              f"\nАбо конкретні: npm run tidy -- --do <назва> <назва>")
        return 0

    if names:
        by = {w["name"]: w for w in ws}
        unknown = [n for n in names if n not in by]
        if unknown:
            print(f"\n❌ нема таких копій: {', '.join(unknown)}")
            return 1
        pick = [by[n] for n in names]
        blocked = [w for w in pick if not removable(w, here)]
        for w in blocked:
            print(f"\n⛔ {w['name']}: {status(w, here)} — пропускаю")
        pick = [w for w in pick if removable(w, here)]
    else:
        pick = stale

    if not pick:
        print("\nНема що прибирати.")
        return 0
    for w in pick:
        archive_and_remove(root, w)
    git("worktree", "prune", cwd=root)
    print("\nГотово. Сесії застосунку, що жили в цих копіях, можна архівувати в бічній панелі.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
