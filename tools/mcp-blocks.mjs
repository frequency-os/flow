#!/usr/bin/env node
/* Довідник блоків для конектора Claude (05.12.2026, етап 2 запису).

   Claude читає папки як JSON і бачить {"type":"wgdebt"} чи {"type":"dtime"} —
   без довідника він лише здогадується, що це. Цей скрипт збирає довідник із
   ТОГО САМОГО реєстру, з якого будується меню «＋ Блок» (core/22a-blocks.js),
   і вписує його у воркер між мітками @blocks:start / @blocks:end — воркер
   вставляють у Cloudflare одним файлом, тож окремого JSON поруч бути не може.

   Запуск:
     node tools/mcp-blocks.mjs          — перевірка: довідник у воркері свіжий? (крок 13 npm run check)
     node tools/mcp-blocks.mjs --write  — переписати довідник у воркері

   Що звідки:
     • назви, підписи, розділи, «є в Магазині» — реєстр BLOCKS (22a-blocks.js);
     • старі блоки, що лежать у даних людей, — BLOCKS_OLD;
     • які блоки є віджетами з даними застосунку — WD_META (48-widgets.js);
     • з яких полів складається блок у даних — SHAPE нижче (руками: це будова
       даних, її не видно з реєстру). Новий блок без SHAPE не валить перевірку,
       але отримує загальний опис — скрипт про це попереджає. */
import fs from "node:fs";
import vm from "node:vm";

const SRC = "src/scripts/";
const WORKER = "worker/frequency-mcp-worker.js";

// Той самий розбір літерала, що в tools/blockcheck.mjs: рахуємо дужки, оминаючи рядки й коментарі.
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

/* Будова блоку в даних (board → папка → [блоки]). Звірено з Blocks.make (22a-blocks.js),
   04-table.js, 05-fold.js і справжніми даними 05.12.2026. */
const TXT = "text — текст; оформлення лише такими позначками: **жирний**, *курсив*, ~~закреслений~~, ==маркер==, [посилання](https://…) (HTML показується як є)";
const SHAPE = {
  note: TXT, h1: TXT, h2: TXT, h3: TXT, bullet: TXT, num: TXT, code: TXT + "; lang — мова коду",
  task: "text — задача; done — true/false (галочка; можна задати при block.add); prio — 'none'|'low'|'mid'|'high'; subs — [підзадачі]",
  photo: "title; data — картинка (у frequency_read — позначка «[картинка N]», показати — frequency_image)",
  attach: "sub — 'link'|'video'|'audio'|'file'; url; title",
  chan: "items — [{url, label}], до 8 плиток-посилань на соцмережі; label порожній = назва платформи з адреси",
  page: "title; children — [вкладені блоки]",
  toggle: "text — заголовок; open — розгорнуто; children — [вкладені блоки]",
  card: "bg — 'plain'|'glass'|'color'|'photo'; title; text; icon; children — [вкладені блоки] (для plain/photo)",
  subs: "без полів: показує підпапки цієї папки (folders_cfg, де parent = ця папка)",
  fold: "folder — id папки з folders_cfg, яку показує блок",
  tbl: "title; cols — [{id, t: назва, ty: 'text'|'num'|'check'|'date'|'status'|'plan'}]; rows — [{id, c: {<id колонки>: значення}}]. " +
       "При block.add: {k:'tbl', id?:'pg…', title, cols:[{t, ty}], rows:[['клітинка', …]]} — рядки як масиви текстів у порядку колонок; " +
       "status — 'Заплановано'|'У роботі'|'Готово'; mode 'days' — рядки-дні місяця ym, значення в days {'РРРР-ММ-ДД': {<id колонки>: значення}}",
  board: "wboard — true; children — [віджети з gw/gh (розмір у сітці 12 колонок), sz, period]",
  divider: "без полів",
  tabs: "title; tabs — [{name, text}]; ti — відкрита вкладка",
  weekreview: "summary — AI-підсумок; updatedAt",
  ai: "AI-дія; створює лише людина в застосунку",
  countdown: "віджет: дата відліку в налаштуваннях блоку",
};
const WG = "вікно в Гаманець (wgShape, 48-widgets.js): показує гроші папки (Гаманець, конверти, борги, роботу); сам блок зберігає лише вигляд (bg) і налаштування";
const WIDGET_ADD = " Додати: block.add з цим k — ляже в дошку віджетів папки (створиться, якщо її нема).";
const WIDGET = "віджет у дошці (board.children): показує дані застосунку (цілі, план, гроші) — сам блок зберігає лише розмір і налаштування";

function build() {
  const REG = lit("core/22a-blocks.js", "const BLOCKS=[");
  const OLD = lit("core/22a-blocks.js", "const BLOCKS_OLD={");
  const WD = lit("core/48-widgets.js", "const WD_META={");
  const warn = [];
  const blocks = REG.map((b) => {
    const widget = Object.prototype.hasOwnProperty.call(WD, b.k);
    const wg = /^wg/.test(b.k);
    if (!SHAPE[b.k] && !widget && !wg) warn.push(b.k);
    return {
      k: b.k, cat: b.cat, name: b.uk[0], what: b.uk[1], en: b.en[0],
      fields: SHAPE[b.k] || (widget ? WIDGET + WIDGET_ADD : wg ? WG : "type = " + b.k),
      ...(widget ? { widget: true } : {}),
      ...(b.k === "ai" ? { add: false } : {}),
    };
  });
  const old = Object.entries(OLD).map(([k, v]) => ({ k, upgrade_to: v.to || null, ...(v.note ? { note: v.note } : {}) }));
  return { data: { blocks, old }, warn };
}

const START = "/* @blocks:start — НЕ правити руками: node tools/mcp-blocks.mjs --write */";
const END = "/* @blocks:end */";
function render(data) {
  return START + "\nconst BLOCKS_INFO = " + JSON.stringify(data) + ";\n" + END;
}

let built;
try { built = build(); } catch (e) { console.log("   ❌ довідник блоків: " + e.message); process.exit(1); }
const want = render(built.data);
const src = fs.readFileSync(WORKER, "utf8");
const a = src.indexOf(START.slice(0, 18)), b = src.indexOf(END);
if (a < 0 || b < 0) { console.log("   ❌ у воркері нема міток @blocks:start / @blocks:end"); process.exit(1); }
const have = src.slice(a, b + END.length);

if (process.argv.includes("--write")) {
  fs.writeFileSync(WORKER, src.slice(0, a) + want + src.slice(b + END.length));
  console.log(`   ✅ довідник записано у воркер: ${built.data.blocks.length} блоків, ${built.data.old.length} старих`);
} else if (have !== want) {
  console.log("   ❌ довідник блоків у воркері відстав від реєстру — запусти: node tools/mcp-blocks.mjs --write");
  process.exit(1);
} else {
  console.log(`   ✅ довідник блоків у воркері свіжий (${built.data.blocks.length} блоків)`);
}
/* Дії скриньки: воркер (OPS) і застосунок (MCP_OPS, core/77-mcp-inbox.js) мають знати ті самі
   дії з тими самими полями — інакше Claude клав би доручення, які застосунок відкидає (чи навпаки). */
{
  const app = fs.readFileSync(SRC + "core/77-mcp-inbox.js", "utf8");
  const wk = {}, ap = {};
  for (const m of src.matchAll(/"([a-z]+\.[a-z_]+)":\s*\{\s*d:\s*"(?:[^"\\]|\\.)*",\s*f:\s*\{([^}]*)\}/g)) wk[m[1]] = [...m[2].matchAll(/(\w+):/g)].map((x) => x[1]).sort().join(",");
  for (const m of app.matchAll(/'([a-z]+\.[a-z_]+)':\{([^}]*)\}/g)) ap[m[1]] = [...m[2].matchAll(/(\w+):/g)].map((x) => x[1]).sort().join(",");
  const all = [...new Set([...Object.keys(wk), ...Object.keys(ap)])].sort();
  const diff = all.filter((k) => wk[k] !== ap[k]);
  if (!Object.keys(wk).length || !Object.keys(ap).length) { console.log("   ❌ не знайшов списків дій у воркері чи в 77-mcp-inbox.js"); process.exit(1); }
  if (diff.length) { console.log("   ❌ дії скриньки розійшлися (воркер ≠ застосунок): " + diff.map((k) => k + " [" + (wk[k] || "—") + " | " + (ap[k] || "—") + "]").join("; ")); process.exit(1); }
  console.log(`   ✅ дії скриньки однакові у воркері й застосунку (${all.length})`);
}
/* Палітра й іконки папок (folder.style, 09.12.2026): воркер перевіряє доручення тими самими списками,
   що й застосунок (FOLDER_COLORS і ICON_ALL у core/04-folders-nav.js) — інакше Claude чув би «так», а застосунок відмовляв. */
{
  const nav = fs.readFileSync(SRC + "core/04-folders-nav.js", "utf8");
  const list = (txt, re) => { const m = txt.match(re); return m ? [...m[1].matchAll(/['"](#[0-9a-fA-F]{6}|fo-[a-z]+)['"]/g)].map((x) => x[1].toLowerCase()).join(",") : ""; };
  const aC = list(nav, /const FOLDER_COLORS=\[([^\]]*)\]/), wC = list(src, /const FOLDER_COLORS = \[([^\]]*)\]/);
  const aI = list(nav, /const ICON_ALL=\[([\s\S]*?)\n\s*\];/), wI = list(src, /const FOLDER_ICONS = \[([^\]]*)\]/);
  if (!aC || !aI || aC !== wC || aI !== wI) { console.log("   ❌ кольори чи іконки папок у воркері розійшлися з 04-folders-nav.js"); process.exit(1); }
  const dC = (src.match(/"folder\.style":[^\n]*/) || [""])[0];
  if (!aC.split(",").every((c) => dC.includes(c)) || !aI.split(",").every((c) => dC.includes(c))) { console.log("   ❌ опис folder.style у воркері не перелічує всі кольори й іконки"); process.exit(1); }
  console.log(`   ✅ кольори (${aC.split(",").length}) та іконки (${aI.split(",").length}) папок однакові у воркері й застосунку`);
}
if (built.warn.length) console.log("   ⚠️  без опису будови (SHAPE у tools/mcp-blocks.mjs): " + built.warn.join(", "));
