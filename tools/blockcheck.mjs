#!/usr/bin/env node
/* Сторож реєстру блоків (core/22a-blocks.js, 03.12.2026).

   Блоки описані в кількох місцях: реєстр, меню «＋ Блок» (CATALOG),
   Магазин блоків (BS_ITEMS) і стара дошка (BLOCK_TYPES). Досі вони тихо
   розходились: той самий блок мав різні назви й кольори, а новий блок
   міг потрапити в меню, але не в Магазин. Цей скрипт падає, якщо:
     • у меню є блок, якого нема в реєстрі (чи навпаки), або назва, підпис,
       колір, значок чи розділ у меню не ті, що в реєстрі;
     • Магазин має блок без позначки shop:true у реєстрі (чи навпаки);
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
let REG, OLD, MENU, SHOP, BOARD;
try {
  REG = lit("core/22a-blocks.js", "const BLOCKS=[");
  OLD = lit("core/22a-blocks.js", "const BLOCKS_OLD={");
  MENU = lit("page-editor/01-palette.js", "var CATALOG=[");
  SHOP = lit("core/62-block-store.js", "var BS_ITEMS={");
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

// 1. Меню = реєстр, поле в поле
const menuKeys = new Set();
for (const m of MENU) {
  menuKeys.add(m.k);
  const b = reg.get(m.k);
  if (!b) { bad.push(`меню має «${m.k}», а реєстр — ні (допиши в core/22a-blocks.js)`); continue; }
  const want = { t: b.uk[0], d: b.uk[1], c: b.c, ic: b.ic, cat: b.cat };
  for (const f of Object.keys(want))
    if (m[f] !== want[f]) bad.push(`«${m.k}»: у меню ${f}=${JSON.stringify(m[f])}, у реєстрі ${JSON.stringify(want[f])}`);
}
for (const k of reg.keys()) if (!menuKeys.has(k)) bad.push(`реєстр має «${k}», а меню — ні`);

// 2. Магазин = блоки реєстру з shop:true
const shopKeys = new Set(Object.keys(SHOP));
for (const k of shopKeys) {
  const b = reg.get(k);
  if (!b) bad.push(`Магазин має «${k}», а реєстр — ні`);
  else if (!b.shop) bad.push(`«${k}» є в Магазині, але в реєстрі без shop:true`);
}
for (const [k, b] of reg) if (b.shop && !shopKeys.has(k)) bad.push(`«${k}» у реєстрі з shop:true, а в Магазині нема`);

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
console.log(`   ✅ реєстр блоків: ${reg.size} у меню = реєстр, ${shopKeys.size} у Магазині, ` +
  `${Object.keys(OLD).length} старих ключів описано`);
