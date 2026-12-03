#!/usr/bin/env node
/* Сторож реєстру блоків (core/22a-blocks.js, 03.12.2026).

   Блоки описані в кількох місцях: реєстр, меню «＋ Блок» (CATALOG),
   Магазин блоків (BS_ITEMS) і стара дошка (BLOCK_TYPES). Досі вони тихо
   розходились: той самий блок мав різні назви й кольори, а новий блок
   міг потрапити в меню, але не в Магазин. З етапу 2 (03.12.2026) меню
   свого списку не має — будується з реєстру. Цей скрипт падає, якщо:
     • меню знову отримало власний список замість реєстру;
     • у блоку реєстру нема кольору чи значка, або його розділ не існує
       в меню (PGS_CATS) — такий блок тихо опинився б у «Тексті»;
     • Магазин має блок без позначки shop:true у реєстрі (чи навпаки);
     • Магазин знову має власну назву (n) чи колір (c) замість реєстру
       (етап 3, 03.12.2026) — або перестав брати їх з window.Blocks;
     • стара дошка має ключ, не описаний ні серед нових, ні серед старих;
     • старий блок «оновлюється» на блок, якого нема;
     • у блоку нема назви й підпису обома мовами.

   Запуск: node tools/blockcheck.mjs   (крок 12 у npm run check)
   Списки читаємо прямо з src — як літерали, без запуску застосунку. */
import fs from "node:fs";
import vm from "node:vm";

const SRC = "src/scripts/";

/* Витягнути літерал [...] чи {...}, що йде одразу після маркера.
   Рахуємо дужки, пропускаючи рядки й коментарі — значення на кшталт
   '«＋» створює' чи '1. 2. 3.' не збивають лічбу. */
function lit(file, marker) {
  const s = fs.readFileSync(SRC + file, "utf8");
  const i = s.indexOf(marker);
  if (i < 0) throw new Error(`у ${file} нема «${marker}»`);
  const j = i + marker.length - 1;
  const open = s[j], close = open === "[" ? "]" : "}";
  let depth = 0, q = null;
  for (let k = j; k < s.length; k++) {
    const c = s[k];
    if (q) { if (c === "\\") { k++; continue; } if (c === q) q = null; continue; }
    if (c === "/" && s[k + 1] === "*") { k = s.indexOf("*/", k + 2) + 1; continue; }
    if (c === "/" && s[k + 1] === "/") { k = s.indexOf("\n", k); continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) return vm.runInNewContext("(" + s.slice(j, k + 1) + ")");
  }
  throw new Error(`у ${file} не закрито «${marker}»`);
}

const bad = [];
let REG, OLD, CATS, SHOP, BOARD, PALETTE, STORE;
try {
  REG = lit("core/22a-blocks.js", "const BLOCKS=[");
  OLD = lit("core/22a-blocks.js", "const BLOCKS_OLD={");
  CATS = lit("page-editor/01-palette.js", "var PGS_CATS=[");
  PALETTE = fs.readFileSync(SRC + "page-editor/01-palette.js", "utf8");
  SHOP = lit("core/62-block-store.js", "var BS_ITEMS={");
  STORE = fs.readFileSync(SRC + "core/62-block-store.js", "utf8");
  BOARD = lit("core/23-board.js", "const BLOCK_TYPES={");
} catch (e) {
  console.log("   ❌ не вдалося прочитати списки блоків: " + e.message);
  process.exit(1);
}

const reg = new Map();
for (const b of REG) {
  if (reg.has(b.k)) bad.push(`реєстр: ключ «${b.k}» двічі`);
  reg.set(b.k, b);
  for (const lang of ["uk", "en"]) {
    const p = b[lang];
    if (!Array.isArray(p) || p.length !== 2 || !p.every((x) => typeof x === "string" && x.trim()))
      bad.push(`реєстр: «${b.k}» без назви й підпису мовою ${lang}`);
  }
}

// 1. Меню будується з реєстру, а не зі свого списку
if (/var\s+CATALOG\s*=\s*\[/.test(PALETTE))
  bad.push("меню (01-palette.js) знову має свій список CATALOG=[…] — бери блоки з реєстру");
if (!/var\s+CATALOG\s*=\s*\(window\.Blocks\?window\.Blocks\.list\(\)/.test(PALETTE))
  bad.push("меню (01-palette.js) не будує CATALOG з window.Blocks.list()");
const catIds = new Set(CATS.map((c) => c.id));
for (const b of reg.values()) {
  if (!catIds.has(b.cat)) bad.push(`«${b.k}»: розділу «${b.cat}» нема в меню (PGS_CATS)`);
  for (const f of ["c", "ic"]) if (typeof b[f] !== "string" || !b[f]) bad.push(`«${b.k}»: нема поля ${f}`);
}

// 2. Магазин = блоки реєстру з shop:true
const shopKeys = new Set(Object.keys(SHOP));
for (const k of shopKeys) {
  const b = reg.get(k);
  if (!b) bad.push(`Магазин має «${k}», а реєстр — ні`);
  else if (!b.shop) bad.push(`«${k}» є в Магазині, але в реєстрі без shop:true`);
}
for (const [k, b] of reg) if (b.shop && !shopKeys.has(k)) bad.push(`«${k}» у реєстрі з shop:true, а в Магазині нема`);
for (const [k, it] of Object.entries(SHOP)) {
  if ("c" in it) bad.push(`Магазин: «${k}» має свій колір c — колір береться з реєстру`);
  for (const lang of ["uk", "en"])
    if (it[lang] && "n" in it[lang]) bad.push(`Магазин: «${k}» має свою назву ${lang}.n — назва береться з реєстру`);
}
if (!/window\.Blocks\.get\(k\)/.test(STORE) || !/it\.uk\.n\s*=/.test(STORE) || !/it\.c\s*=/.test(STORE))
  bad.push("Магазин (62-block-store.js) не бере назву й колір з window.Blocks");

// 3. Стара дошка: кожен ключ описано
for (const k of Object.keys(BOARD))
  if (!reg.has(k) && !Object.prototype.hasOwnProperty.call(OLD, k))
    bad.push(`стара дошка має «${k}», а реєстр не знає ні нового, ні старого такого`);

// 4. Старі блоки оновлюються лише на наявні нові
for (const [k, o] of Object.entries(OLD))
  if (o.to && !reg.has(o.to)) bad.push(`старий «${k}» оновлюється на «${o.to}», якого нема в реєстрі`);

if (bad.length) {
  console.log(`   ❌ реєстр блоків розійшовся з меню / Магазином / старою дошкою (${bad.length}):`);
  for (const b of bad.slice(0, 25)) console.log("      " + b);
  if (bad.length > 25) console.log(`      …ще ${bad.length - 25}`);
  process.exit(1);
}
console.log(`   ✅ реєстр блоків: меню будується з реєстру (${reg.size}), ${shopKeys.size} у Магазині (назва й колір з реєстру), ` +
  `${Object.keys(OLD).length} старих ключів описано`);
