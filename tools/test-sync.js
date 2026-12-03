// Стенд «два пристрої» для синку Frequency.
// В одному невидимому Electron — два вікна, кожне зі своїм розділом памʼяті
// (partition): поводяться як два окремі телефони одного акаунта. Справжню хмару
// Supabase замінює фейкова (tools/sync-fake-cloud.js) у головному процесі: обидва
// «телефони» бачать ті самі рядки, а тест може вимкнути пристрою мережу,
// «заморозити» його запис, зсунути годинник чи вбити вкладку без pagehide.
// Уся мережа тестових вікон заблокована — до бойової бази стенд не дістане.
//
// Сценарії S0–S9 перевіряють РЕЗУЛЬТАТ («обидві правки живі», «видалене не
// повернулось»), а не реалізацію. Відомі баги main — у реєстрі KNOWN (xfail):
// жовті, не валять. Коли баг полагоджено, сценарій стає xpass — прибери його з
// KNOWN у тому самому коміті, і тест далі стерегтиме це місце (храповик).
//
// Запуск з кореня:  npm run test:sync [-- /шлях/до/dist] [--only S2,S3] [--strict] [--show] [--verbose]
//   шлях — тека зі збіркою (або її index.html); без нього — dist/ цього репо
//   --only    лише названі сценарії;  --strict  xfail теж валить;
//   --show    видимі вікна поруч (A ліворуч, B праворуч);  --verbose  уся стрічка запитів
// Код виходу: 0 — усе, крім відомих xfail, гаразд; 1 — неочікуване (регресія, новий
// провал у відомому сценарії, або відомий баг зник — xpass); 2 — тайм-аут; 3 — зламано сам стенд.
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { app, BrowserWindow, session } = require('electron');
const { createCloud, writePreload } = require('./sync-fake-cloud');

// ── аргументи ──
const argv = process.argv.slice(2);
const opt = { only: null, strict: false, show: false, verbose: false, target: null };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--strict') opt.strict = true;
  else if (a === '--show') opt.show = true;
  else if (a === '--verbose') opt.verbose = true;
  else if (a === '--only') opt.only = String(argv[++i] || '').split(',').filter(Boolean);
  else if (a.indexOf('--only=') === 0) opt.only = a.slice(7).split(',').filter(Boolean);
  else if (a[0] !== '-' && !opt.target) opt.target = a;
}
const CALLER = process.env.FLOW_SYNC_CWD || process.cwd();
let target = opt.target ? path.resolve(CALLER, opt.target) : path.join(__dirname, '..', 'dist');
if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
if (!fs.existsSync(target)) { console.log('❌ нема збірки: ' + target + ' — спершу npm run build'); process.exit(3); }

// ── реєстр відомих багів main (xfail) ──
// why — якою має бути КОЖНА причина провалу. Інша причина у відомому сценарії = нова поломка (fail).
// Прогін на main 2fd8e53 (14.10.2026, двічі поспіль, однаково): усі десять — червоні саме з тієї
// причини, яку передбачав розбір синку 13.10.2026; стенд справний (T4, S0, S1, S5b зелені).
// 15.10.2026 (інтеграція night/sync-all): S6 зелений — виправлено SYNC-A3 (night/sync-fixes);
// S1.btn зелений — кнопку «Синхронізувати зараз» повернула night/sync-settings (SYNC-A5).
// S7: латка SYNC-A4 прибрала застарілу копію B, і стала видимою давня втрата від SYNC-A1 —
// A пише всю дошку без «S7-B0», бо перед правкою не взяв свіже з хмари (як у S2/S4).
const KNOWN = {
  // 29.11.2026: порожньо. Звірка перед записом ('board' — feat/board-merge, 'chats_v1' — feat/chats-merge)
  // і правка «в польоті» в sbGet прибрали всі відомі баги стенду: S2, S3a, S3b, S4, S5, S7, S8, S9.
};

// прапорці разових міграцій (ті самі, що в tools/test-migrations.js): пристрій «уже пройшов» їх
const FLAGS = ['space_purge_v1', 'legacy_widgets_purge_v1', 'flowapp_wallet_migrated_v1',
  'flowapp_seedfolders_removed_v1', 'flowapp_agency_purged_v1', 'flowapp_space_removed_v1',
  'flowapp_inbox_chat_v1'];
const LOCAL_SEED = Object.assign({ flowtheme: 'dark', theme_flat_default_v1: '1' }, Object.fromEntries(FLAGS.map(f => [f, '1'])));
// шум, що не є поломкою коду (як у smoke.js)
const NOISE = /Failed to load resource|net::ERR_|ServiceWorker|service worker|sw\.js|supabase|fetch|NetworkError|Load failed|favicon/i;
const MARK_RE = /\bS\d+[a-z]?-[A-Z0-9]+\b/g;

const sleep = ms => new Promise(r => setTimeout(r, ms));
// запис у хмару: upsert або умовний update (звірка перед записом для 'board', S2, 29.11.2026)
const isWrite = x => x.op === 'upsert' || x.op === 'update';
class HarnessError extends Error {}
const harness = msg => { throw new HarnessError(msg); };

if (app.dock && !opt.show) app.dock.hide();
app.disableHardwareAcceleration();
// свій тимчасовий профіль Electron: стенд не торкається ні ~/Library/Application Support/Electron,
// ні справжнього профілю Frequency (вікна однаково живуть у partition без persist: — лише в памʼяті)
const UD = fs.mkdtempSync(path.join(os.tmpdir(), 'flow-sync-ud-'));
app.setPath('userData', UD);
app.on('window-all-closed', () => {});

const cloud = createCloud();
const PRE = writePreload();
const blank = path.join(os.tmpdir(), 'flow-sync-blank-' + process.pid + '.html');
fs.writeFileSync(blank, '<!doctype html><title>seed</title>');
// прибрати за собою тимчасові файли — на будь-якому виході
function done(code) {
  for (const f of [blank, PRE]) { try { fs.unlinkSync(f); } catch (_) {} }
  try { fs.rmSync(UD, { recursive: true, force: true }); } catch (_) {}
  app.exit(code);
}

// ── засів хмари: акаунт, у якого вже є три власні папки, дошки, чат ──
function seedCloud(uid) {
  const T = Date.now() - 3600000;   // «годину тому»
  const data = {
    folders_cfg: {
      f_s1: { custom: true, name: 'S-Один', emoji: '1️⃣', c: '#5b8def' },
      f_s2: { custom: true, name: 'S-Два', emoji: '2️⃣', c: '#34c77b' },
      f_s3: { custom: true, name: 'S-Три', emoji: '3️⃣', c: '#e8843c' },
    },
    folders_order: ['work', 'f_s1', 'f_s2', 'f_s3'],
    board: {
      // 104 — чекліст: normalizeBlocks кладе пункти як {id,text,done}, а jsonb у хмарі — {done,id,text}.
      // Без нього стенд не ловив «наївний» відбиток (без сортування ключів і нормалізації), 29.11.2026
      f_s1: [{ id: 101, type: 'note', text: 'n1' }, { id: 103, type: 'note', text: 'S5-BLK' },
        { id: 104, type: 'check', title: 'Чек', items: [{ id: 1041, text: 'пункт', done: false }] }],
      f_s2: [{ id: 202, type: 'note', text: 'n2' }],
      f_s3: [{ id: 301, type: 'note', text: 'n3' }],
      chat_inbox: [],
      chat_c_s1: [{ id: 501, type: 'note', text: 'S5-REC', by: 'me' }],
    },
    chats_v1: [
      { id: 'inbox', name: 'Вхідні', emoji: '📥', c: '#6a7dff', members: ['me'], folders: [], at: T, pinned: false },
      { id: 'c_s1', name: 'Чат S5', emoji: '💬', c: '#34c77b', members: ['me'], folders: [], at: T, pinned: false },
    ],
    // щоденники (S12): один зошит із записом, якого торкаються обидва пристрої
    diary_books_v1: { books: [{ id: 'bk_s1', name: 'S-Зошит', emoji: '📖', color: '#34c77b' }],
      entries: { bk_s1: [{ id: 'e_old', text: 'S12-OLD', ts: T }, { id: 'e_keep', text: 'S12-KEEP', ts: T + 1 }] } },
    // ментор папки (S13): у f_s1 уже є розмова, f_s2 — ще без ментора
    ai_mentor_v1: { f_s1: { role: 'Тренер', know: '', sum: '', at: T, msgs: [{ role: 'user', content: 'S13-OLD', applied: false, declined: false }] } },
    // Гаманець (S14, 03.12.2026): старий запис, який A видалить, і запис, який мусить жити; рахунок і налаштування
    fin_ops: [{ id: 'op_old', type: 'out', amount: 10, label: 'S14-OLD', date: '2026-12-01', card: 'wallet' },
      { id: 'op_keep', type: 'in', amount: 1000, label: 'S14-KEEP', date: '2026-12-01', card: 'wallet' }],
    fin_accounts: [{ id: 'main', name: 'Картка', kind: 'spend', emoji: '' }],
    wl_prefs: { pay: 0, keep: 0, quick: [75, 150, 500], acc: '', remind: '', quiet: '' },
    folders_deleted_v1: { reset: 0, ids: {} },
    income_cards: [{ id: 'wallet', name: 'Гаманець', cur: 'UAH' }],
    folderview: 'gallery',
    // давно видалена фіча «ручний десктопний режим»: у хмарі справжніх акаунтів лежить 0
    // (migForceLayoutOff у 27-canvas.js дописує його на кожному новому пристрої)
    forcedesktop: 0,
    forcemobile: 0,
    spaces_map_v2: {},
    active_space_map_v2: {},
  };
  cloud.seed(uid, data, T);
  return data;
}

// ── пристрій ──
const READY_OK = `!!(window.__FAKE_SB && window.__sbReady && window.sbUser && window.sbUser() && window.__sbCloudOk===true
  && window.storeKeyReady && storeKeyReady('board') && storeKeyReady('chats_v1') && window.__migReport && window.__migReport.trusted
  && typeof loadInFlight!=='undefined' && loadInFlight===null)`;
// хмара мовчить: сесія є, читання впало, load() відпрацював і відклав міграції
const READY_SILENT = `!!(window.__FAKE_SB && window.__sbReady && window.sbUser && window.sbUser() && window.__sbCloudOk===false
  && window.__migReport && typeof loadInFlight!=='undefined' && loadInFlight===null)`;

async function makeDevice(c, name, o) {
  o = o || {};
  const part = 'sync-' + c.scn + '-' + name + '-' + process.pid;   // без persist: — лише в памʼяті
  const ses = session.fromPartition(part);
  ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] }, (d, cb) => {
    if (/supabase\.co/.test(d.url)) c.harnessNotes.push(name + ' потягнувся в справжню хмару: ' + d.url.slice(0, 80));
    else c.net.push(name + ': ' + d.url.slice(0, 100));
    cb({ cancel: true });
  });
  const win = new BrowserWindow({ show: opt.show, x: name === 'A' ? 0 : 400, y: 0, width: 375, height: 812,
    title: c.scn + ' · ' + name,
    webPreferences: { partition: part, preload: PRE, contextIsolation: false, backgroundThrottling: false } });
  const wc = win.webContents;
  const d = cloud.attach(wc.id, { name, scn: c.scn, uid: c.uid, clock: o.clock || 0 });
  let crashing = false;
  wc.on('console-message', e => {
    if (e.level !== 'error') return;
    if (NOISE.test(e.message)) return;
    c.consoleErr.push(name + ': ' + e.message.slice(0, 200));
  });
  wc.on('render-process-gone', (_e, x) => { if (!crashing) c.consoleErr.push(name + ': вкладка впала (' + x.reason + ')'); });
  const js = code => wc.executeJavaScript(code);
  const loadAndWait = fn => new Promise((res, rej) => {
    const t = setTimeout(() => rej(new HarnessError(name + ': сторінка не завантажилась за 15 с')), 15000);
    wc.once('did-finish-load', () => { clearTimeout(t); res(); });
    fn();
  });
  const dev = {
    name, win, wc, d, js,
    async seedLocal() {
      await win.loadFile(blank);
      await js('(d=>{ localStorage.clear(); for(const k in d) localStorage.setItem(k,d[k]); return 1; })(' + JSON.stringify(LOCAL_SEED) + ')');
    },
    async ready(silent) {
      const cond = silent ? READY_SILENT : READY_OK;
      for (let i = 0; i < 60; i++) {
        if (await js(cond).catch(() => false)) { await dev.quiet(); return; }
        await sleep(250);
      }
      const st = await js(`({fake:!!window.__FAKE_SB, ready:window.__sbReady, user:!!(window.sbUser&&window.sbUser()), cloudOk:window.__sbCloudOk,
        board:window.storeKeyReady&&storeKeyReady('board'), mig:window.__migReport&&window.__migReport.trusted})`).catch(e => String(e));
      harness(name + ': не готовий за 15 с ' + JSON.stringify(st));
    },
    // «тиша»: 800 мс без запитів цього пристрою
    async quiet(ms) {
      ms = ms || 800;
      for (let i = 0; i < 40; i++) {
        const last = cloud.log(c.scn).filter(x => x.dev === name).pop();
        if (!last || Date.now() - (cloud.t0 + last.t) >= ms) return;
        await sleep(150);
      }
    },
    async boot() { await loadAndWait(() => win.loadFile(target)); await dev.ready(); },
    // правка тексту блока — так само робить редактор (setTxt + saveBoard)
    async edit(folder, id, mark) {
      const r = await js(`(()=>{ const b=(boards[${JSON.stringify(folder)}]||[]).find(x=>String(x.id)===${JSON.stringify(String(id))});
        if(!b) return 'nobl'; b.text=(b.text||'')+' '+${JSON.stringify(mark)}; saveBoard(); return 'ok'; })()`);
      if (r !== 'ok') harness(name + ': нема блока ' + folder + '/' + id + ' для правки ' + mark);
    },
    // друк у відкритому документі: фокус у блоці + подія input (слухач редактора зберігає)
    async typeInDoc(folder, id, mark, open) {
      const r = await js(`(async()=>{
        if(${!!open}){ goFolder(${JSON.stringify(folder)}); await new Promise(r=>setTimeout(r,400)); }
        const el=document.querySelector('#pgEditor [data-edit="${id}"]'); if(!el) return 'noel';
        el.focus(); if(document.activeElement!==el) return 'nofocus';
        el.textContent=el.textContent+' '+${JSON.stringify(mark)};
        el.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:${JSON.stringify(mark)}}));
        return 'ok'; })()`);
      if (r !== 'ok') harness(name + ': друк у документі ' + folder + '/' + id + ' не вдався (' + r + ')');
    },
    async flush() {
      return js(`(async()=>{ await new Promise(r=>setTimeout(r,20)); await window.sbFlushWrites(); return window.__flowSync.sbPending; })()`);
    },
    pull() { return js(`(async()=>{ return await window.sbPullAndLoad(); })()`); },          // без паузи 30 с і без перевірки фокусу
    tick() { return js(`(async()=>{ await window.sbPullFresh(); return 1; })()`); },         // шлях «повернення / 2 хв»
    visible(on) {
      return js(`(()=>{ const s=(k,v)=>Object.defineProperty(document,k,{configurable:true,get:()=>v});
        s('visibilityState',${on ? "'visible'" : "'hidden'"}); s('hidden',${!on}); document.dispatchEvent(new Event('visibilitychange')); return 1; })()`);
    },
    async hideShow() { await dev.visible(false); await sleep(50); await dev.visible(true); },
    winFocus() { return js(`window.dispatchEvent(new Event('focus')), 1`); },
    async offline(on) { cloud.offline(d, on); await js(`window.dispatchEvent(new Event(${on ? "'offline'" : "'online'"})), 1`); },
    // вкладку вбито без pagehide (як WebContent на iOS), потім старт із тим самим сховищем
    async crash(after) {
      await sleep(800);
      crashing = true;
      const gone = new Promise(r => wc.once('render-process-gone', r));
      wc.forcefullyCrashRenderer();
      await gone; crashing = false;
      if (after) await after();
      await loadAndWait(() => wc.reload());
      await dev.ready();
    },
    async restart(silent) { await loadAndWait(() => wc.reload()); await dev.ready(silent); },
    has(mark, v) {
      v = v || 'boards';
      return js(`({ mem: JSON.stringify(${v}).includes(${JSON.stringify(mark)}),
        local: String(localStorage.getItem('flowapp_board')||'').includes(${JSON.stringify(mark)}) })`);
    },
  };
  c.devs.push(dev);
  return dev;
}

// ── контекст сценарію ──
let uidN = 0;
function makeCtx(scn) {
  const c = { scn, uid: '00000000-0000-4000-8000-' + String(++uidN).padStart(12, '0'), devs: [], checks: {}, order: [],
    consoleErr: [], net: [], harnessNotes: [], t0: Date.now() };
  c.check = id => { if (!c.checks[id]) { c.checks[id] = { id, fails: [], warns: [], notes: [] }; c.order.push(id); } return c.checks[id]; };
  c.fail = (id, msg) => c.check(id).fails.push(msg);
  c.warn = (id, msg) => c.check(id).warns.push(msg);
  c.note = (id, msg) => c.check(id).notes.push(msg);
  // два «телефони»: локально лише прапорці (дані приходять із хмари), старт паралельно
  c.boot = async (o) => {
    o = o || {};
    seedCloud(c.uid);
    c.seeded = JSON.parse(cloud.snapshot(c.uid)).map(([k, x]) => [k, JSON.stringify(x.value)]);   // хмара до старту
    const A = await makeDevice(c, 'A', o.A), B = await makeDevice(c, 'B', o.B);
    await Promise.all([A.seedLocal(), B.seedLocal()]);
    c.bootAt = Date.now();
    await Promise.all([A.boot(), B.boot()]);
    return { A, B };
  };
  // звести обидва пристрої: двічі по колу «відправити → перечитати»
  c.settle = async () => {
    for (let r = 0; r < 2; r++) for (const d of c.devs) { await d.flush(); await d.pull(); }
    for (const d of c.devs) {
      let idle = false;
      for (let i = 0; i < 25 && !idle; i++) {
        idle = await d.js(`(window.__flowSync.sbPending||0)===0 && !localStorage.getItem('flowapp___sb_outbox')`);
        if (!idle) { await sleep(200); await d.flush(); }
      }
      if (!idle) c.warn(c.order[0] || c.scn, d.name + ': черга/кошик не спорожніли за 5 с');
    }
  };
  // де є мітка: хмара (ключ key) і памʼять кожного пристрою (змінна v)
  c.where = async (mark, key, v) => {
    key = key || 'board'; v = v || 'boards';
    const at = [];
    if (JSON.stringify(cloud.get(c.uid, key) === undefined ? null : cloud.get(c.uid, key)).includes(mark)) at.push('хмара');
    for (const d of c.devs) if ((await d.has(mark, v)).mem) at.push(d.name);
    return at;
  };
  c.all = () => ['хмара'].concat(c.devs.map(d => d.name));
  // кожна мітка мусить бути всюди
  c.mustHave = async (id, marks, key, v) => {
    for (const m of marks) {
      const at = await c.where(m, key, v);
      const miss = c.all().filter(x => !at.includes(x));
      if (miss.length) c.fail(id, 'втрачено «' + m + '»: ' + miss.join(', '));
    }
  };
  // жодної мітки ніде
  c.mustLack = async (id, marks, key, v) => {
    for (const m of marks) {
      const at = await c.where(m, key, v);
      if (at.length) c.fail(id, 'воскресло «' + m + '»: ' + at.join(', '));
    }
  };
  return c;
}

// ═══════════════════════ СЦЕНАРІЇ ═══════════════════════

// T4 «Припущення стенду» — іде ПЕРШИМ і сам. Якщо хоч одне не тримається, сценарії
// не запускаються (код 3): інакше зламаний стенд виглядав би як баг синку.
//   (а) preload підмінив supabase ДО sbInit, сесія — фейкова, у справжню хмару ніхто не йде;
//   (б) невидиме вікно звітує «видиме» (backgroundThrottling:false) — інакше visInterval не стартує;
//   (в) localStorage переживає вбиту вкладку (forcefullyCrashRenderer + reload) — на цьому стоїть S3b;
//   (г) глобальні імена застосунку, якими користуються сценарії, на місці (перейменували → тут видно, що саме);
//   (д) контрольний S1 — окремим рядком нижче.
const GLOBALS = ['boards', 'saveBoard', 'chats', 'chatCreate', 'chatDelete', 'confirmSheet', 'folders', 'saveFolders',
  'folderDelete', 'goFolder', 'goMore', 'spacesMap', 'saveSpacesMeta', 'switchSpace', 'homeFolderView', 'setFolderView',
  'loadInFlight', 'storeKeyReady', 'sbFlushWrites', 'sbPullAndLoad', 'sbPullFresh', 'sbUser'];
async function T4(c) {
  c.check('T4');
  const { A } = await c.boot();   // boot → ready() уже чекає __FAKE_SB, сесію і прочитану хмару
  const a = await A.js(`({ fake: window.__FAKE_SB === true, uid: sbUser() && sbUser().id })`);
  if (!a.fake) harness('(а) preload не підмінив supabase — стенд говорив би зі справжньою хмарою');
  if (a.uid !== c.uid) harness('(а) сесія не фейкова: ' + a.uid);
  if (c.harnessNotes.length) harness('(а) ' + c.harnessNotes.join('; '));
  c.note('T4', '(а) фейкова хмара підхопилась до sbInit, у мережу — жодного запиту: так');
  const v = await A.js(`({ vs: document.visibilityState, hidden: document.hidden })`);
  if (v.vs === 'visible' && !v.hidden) c.note('T4', '(б) невидиме вікно звітує «visible»: так');
  else c.warn('T4', '(б) невидиме вікно звітує «' + v.vs + '» — visInterval (01-base.js) у стенді не стартує');
  const mark = 't4-' + Date.now();
  await A.js(`localStorage.setItem('__t4_mark', ${JSON.stringify(mark)}), 1`);
  await A.crash();
  const kept = await A.js(`localStorage.getItem('__t4_mark')`);
  if (kept !== mark) harness('(в) localStorage не пережив вбиту вкладку — S3b неможливий у такому вигляді');
  await A.js(`localStorage.removeItem('__t4_mark'), 1`);
  c.note('T4', '(в) localStorage пережив вбиту вкладку (без pagehide) і перезапуск: так');
  const miss = await A.js('[' + GLOBALS.map(n => `typeof ${n}==='undefined'?${JSON.stringify(n)}:''`).join(',') + '].filter(Boolean)');
  if (miss.length) harness('(г) у застосунку нема імен, якими користуються сценарії: ' + miss.join(', ') + ' — онови tools/test-sync.js');
  c.note('T4', '(г) ' + GLOBALS.length + ' глобальних імен застосунку видно з тесту: так');
}

// S0 «Тиша на старті»: два нові телефони заходять в акаунт — ніхто нічого не пише в хмару
async function S0(c) {
  c.check('S0');
  await c.boot();
  await sleep(3000);
  await c.settle();
  const ups = cloud.log(c.scn).filter(isWrite);
  const seedMap = Object.fromEntries(c.seeded);
  ups.forEach(u => (u.vals || []).forEach(s => {
    const k = s.slice(0, s.indexOf(':'));
    const now = JSON.stringify(cloud.get(c.uid, k));
    if (!(k in seedMap)) c.fail('S0', 'старт без дії людини створив ключ «' + k + '» у хмарі (' + u.dev + ')');
    else if (now !== seedMap[k]) c.fail('S0', 'старт без дії людини змінив ключ «' + k + '» у хмарі (' + u.dev + ')');
    else c.warn('S0', 'зайвий запис того самого значення зі свіжою міткою: ' + k + ' (' + u.dev + ')');
  }));
  const after = Object.fromEntries(JSON.parse(cloud.snapshot(c.uid)).map(([k, x]) => [k, JSON.stringify(x.value)]));
  Object.keys(seedMap).forEach(k => { if (after[k] !== seedMap[k]) c.fail('S0', 'значення «' + k + '» у хмарі не таке, як засіяне'); });
  c.note('S0', 'записів у хмару при старті: ' + ups.length);
}

// S1 (контроль) «A правка → B бачить»; S1.btn — кнопка «↻ Синхронізувати» на «Ще» (SYNC-A5)
async function S1(c) {
  c.check('S1');
  const { A, B } = await c.boot();
  await A.edit('f_s1', 101, 'S1-A'); await A.flush();
  if (!JSON.stringify(cloud.get(c.uid, 'board')).includes('S1-A')) harness('правка A не дійшла в хмару');
  await B.hideShow();   // повернення до застосунку: на свіжому старті пауза 30 с не заважає
  let seen = false;
  for (let i = 0; i < 20 && !seen; i++) { seen = (await B.has('S1-A')).mem; if (!seen) await sleep(250); }
  if (!seen) c.fail('S1', 'B після повернення не бачить правки A «S1-A»');
  // ⚠: відкритий документ показує свіже
  const dom = await B.js(`(async()=>{ goFolder('f_s1'); await new Promise(r=>setTimeout(r,400));
    const el=document.querySelector('#pgEditor [data-edit="101"]'); return el ? el.textContent : null; })()`);
  if (dom == null) c.warn('S1', 'не знайшов блок 101 у документі B');
  else if (!dom.includes('S1-A')) c.warn('S1', 'DOM документа B не оновився після пулу');
  // S1.btn: людина з входом бачить кнопку ручного синку
  c.check('S1.btn');
  const btn = await B.js(`(async()=>{ goMore(); await new Promise(r=>setTimeout(r,400));
    const b=document.querySelector('[data-acc-sync]'); return !!(b && b.offsetParent!==null); })()`);
  if (!btn) c.fail('S1.btn', 'на екрані «Ще» нема кнопки «↻ Синхронізувати» (людина з входом)');
}

// S2 «A і B правлять різні папки (один ключ board)» → обидві правки живі
async function S2(c) {
  c.check('S2');
  const { A, B } = await c.boot();
  await B.tick();                                   // успішний пул: sbLastPull = зараз
  await A.edit('f_s1', 101, 'S2-A'); await A.flush();
  await B.hideShow();                               // повернення в межах 30 с
  if (!(await B.has('S2-A')).mem) c.warn('S2', 'B повернувся, але пул пропущено (пауза 30 с) — B не бачить S2-A');
  await B.edit('f_s2', 202, 'S2-B'); await B.flush();
  await c.settle();
  await c.mustHave('S2', ['S2-A', 'S2-B']);
}

// S3 «Офлайн-кошик»: офлайн-правка A + свіжа правка B; (a) у A повернулась мережа, (b) вкладку A вбито
async function S3(c, variant) {
  const id = 'S3' + variant;
  c.check(id);
  const { A, B } = await c.boot();
  await A.offline(true);
  await A.edit('f_s1', 101, 'S3-A'); await A.flush();
  if (!(await A.js(`String(localStorage.getItem('flowapp___sb_outbox')||'').includes('S3-A')`))) harness('офлайн-правка A не лягла в кошик');
  await sleep(1500);
  await B.edit('f_s2', 202, 'S3-B'); await B.flush();
  if (variant === 'a') {
    await A.offline(false);
    let sent = false;
    for (let i = 0; i < 40 && !sent; i++) { sent = cloud.log(c.scn).some(x => x.dev === 'A' && isWrite(x) && x.res === 'ok'); if (!sent) await sleep(200); }
    if (!sent) harness('A з мережею так і не відправив кошик за 8 с');
  } else {
    const tc = Date.now() - cloud.t0;
    await A.crash(async () => { cloud.offline(A.d, false); });
    if (!(await A.has('S3-A')).mem) c.fail(id, 'одразу після перезапуску A не бачить своєї офлайн-правки «S3-A»');
    c.tc = tc;
  }
  await c.settle();
  // кошик пережив вбиту вкладку: після перезапуску A таки відправив свою офлайн-правку
  if (variant === 'b' && !cloud.log(c.scn).some(x => x.dev === 'A' && isWrite(x) && x.res === 'ok' && x.t >= c.tc
    && (x.vals || []).join(' ').includes('S3-A'))) c.fail(id, 'після перезапуску A так і не відправив офлайн-правку «S3-A» (кошик загубився?)');
  await c.mustHave(id, ['S3-A', 'S3-B']);
}

// S4 «Курсор у тексті + правка на іншому пристрої» → обидві правки живі, текст під пальцями не зник
async function S4(c) {
  c.check('S4');
  const { A, B } = await c.boot();
  await B.typeInDoc('f_s2', 202, 'S4-B1', true);
  await B.flush();
  await A.edit('f_s1', 101, 'S4-A'); await A.flush();
  await B.winFocus(); await sleep(1000); await B.tick();   // «повернувся до вікна» (Mac) і крок «2 хв»
  if (!(await B.has('S4-A')).mem) c.warn('S4', 'B з курсором у тексті не перечитав хмару — не бачить S4-A');
  const under = await B.js(`(()=>{ const a=document.activeElement; return { edit: a&&a.dataset?a.dataset.edit:null, text: a?a.textContent:'' }; })()`);
  if (under.edit !== '202') c.fail('S4', 'фокус перескочив з блока, де друкує людина (тепер: ' + under.edit + ')');
  else if (!under.text.includes('S4-B1')) c.fail('S4', 'під пальцями зник уже надрукований текст «S4-B1»');
  await B.typeInDoc('f_s2', 202, 'S4-B2', false);
  await B.flush();
  await B.js(`document.activeElement && document.activeElement.blur(), 1`);
  await c.settle();
  await c.mustHave('S4', ['S4-A', 'S4-B1', 'S4-B2']);
}

// S5 «Видалення не воскресає»: A видаляє чат і блок, «застарілий» B створює новий чат і пише
async function S5(c) {
  c.check('S5');
  const { A, B } = await c.boot();
  await A.js(`confirmSheet=o=>o.onOk(); chatDelete('c_s1'); boards.f_s1=boards.f_s1.filter(b=>b.id!==103); saveBoard(); 1`);
  await A.flush();
  if (JSON.stringify(cloud.get(c.uid, 'chats_v1')).includes('c_s1')) harness('A не видалив чат c_s1 у хмарі');
  await B.js(`chatCreate({name:'S5-NEW'}), 1`);
  await B.edit('f_s2', 202, 'S5-B'); await B.flush();
  await c.settle(); await c.settle();
  await c.mustLack('S5', ['c_s1'], 'chats_v1', 'chats');
  await c.mustLack('S5', ['S5-REC', 'S5-BLK']);
  await c.mustHave('S5', ['S5-NEW'], 'chats_v1', 'chats');
  await c.mustHave('S5', ['S5-B']);
}

// S5b (контроль) надгробки папок: A видаляє папку, «застарілий» B перейменовує іншу
async function S5b(c) {
  c.check('S5b');
  const { A, B } = await c.boot();
  const ok = await A.js(`folderDelete('f_s3')`);
  if (!ok) harness('folderDelete не спрацював');
  await A.flush();
  await B.js(`folders.f_s1.name='S5-REN'; saveFolders(); 1`); await B.flush();
  await c.settle(); await c.settle();
  for (const d of c.devs) {
    const st = await d.js(`({ f3: !!folders.f_s3, ren: !!(folders.f_s1 && folders.f_s1.name==='S5-REN') })`);
    if (st.f3) c.fail('S5b', 'воскресла видалена папка f_s3: ' + d.name);
    if (!st.ren) c.fail('S5b', 'втрачено перейменування «S5-REN»: ' + d.name);
  }
  if (!JSON.stringify(cloud.get(c.uid, 'folders_cfg')).includes('S5-REN')) c.fail('S5b', 'втрачено перейменування «S5-REN»: хмара');
  if ((cloud.get(c.uid, 'folders_cfg') || {}).f_s3) c.warn('S5b', 'f_s3 лишилась у хмарному folders_cfg (читання її однаково відкидає)');
}

// S6 «Налаштування доходять»: вигляд папок і тема папки з A видно на B після перезапуску, і B не затирає теми A
async function S6(c) {
  c.check('S6');
  const { A, B } = await c.boot();
  await A.js(`setFolderView('rows'); 1`);
  await A.js(`spacesMap['f_s1']=[{id:'main',name:'S-Один',emoji:'1️⃣',color:'#7c9cf5'},{id:'t6',name:'S6-TOPIC',emoji:'🏖',color:'#34c77b'}]; saveSpacesMeta(); 1`);
  await A.flush();
  if (cloud.get(c.uid, 'folderview') !== 'rows' || !JSON.stringify(cloud.get(c.uid, 'spaces_map_v2')).includes('S6-TOPIC'))
    harness('налаштування A не дійшли в хмару: ' + JSON.stringify([cloud.get(c.uid, 'folderview'), cloud.get(c.uid, 'spaces_map_v2')]));
  await B.restart();
  await c.settle();
  const st = await B.js(`({ view: homeFolderView, topic: JSON.stringify(spacesMap).includes('S6-TOPIC') })`);
  if (st.view !== 'rows') c.fail('S6', 'вигляд папок з A не дійшов на B після перезапуску (B: ' + st.view + ')');
  if (!st.topic) c.fail('S6', 'тема папки «S6-TOPIC» з A не дійшла на B після перезапуску');
  await B.js(`goFolder('f_s2'); switchSpace('main'); 1`); await B.flush();
  await c.settle();
  if (!JSON.stringify(cloud.get(c.uid, 'spaces_map_v2')).includes('S6-TOPIC')) c.fail('S6', 'B перемкнув тему іншої папки і затер у хмарі тему «S6-TOPIC»');
}

// S7 «Старт без мережі після чужої правки»: B бачив правку A, перезапустився офлайн, дописав своє
async function S7(c) {
  c.check('S7');
  const { A, B } = await c.boot();
  await B.edit('f_s2', 202, 'S7-B0'); await B.flush();    // у B є власна (тепер уже стара) локальна копія
  await A.edit('f_s1', 101, 'S7-A'); await A.flush();
  await B.pull();
  if (!(await B.has('S7-A')).mem) harness('B після пулу не бачить S7-A — сценарій не відтворено');
  if (!(await B.has('S7-A')).local) c.warn('S7', 'свіже з хмари не лягло в локальну копію B (діагностика SYNC-A4)');
  cloud.offline(B.d, true);
  await B.restart(true);
  if (!(await B.has('S7-A')).mem) c.fail('S7', 'після офлайн-перезапуску B не бачить правки A «S7-A», яку вже показував');
  await B.edit('f_s2', 202, 'S7-B1'); await B.flush();
  await B.offline(false);
  await c.settle();
  await c.mustHave('S7', ['S7-A', 'S7-B0', 'S7-B1']);
}

// S8 «Запис у польоті»: поки upsert A ще летить, B пише, а A перечитує
async function S8(c) {
  c.check('S8');
  const { A, B } = await c.boot();
  cloud.hold(A.d, ['upsert', 'update']);
  await A.edit('f_s1', 101, 'S8-A');
  await A.js(`window.sbFlushWrites(), 1`);                 // не чекаємо — запит «летить»
  await sleep(100);
  await B.edit('f_s2', 202, 'S8-B'); await B.flush();
  await A.pull();
  if (!(await A.has('S8-A')).mem) c.fail('S8', 'поки запис A летить, пул прибрав з екрана A його ж правку «S8-A»');
  const n = await cloud.release(A.d);
  if (!n) harness('у A не було «замороженого» запису');
  await sleep(300);
  await c.settle();
  await c.mustHave('S8', ['S8-A', 'S8-B']);
}

// S9 «Годинник B відстає на 10 хв» → свіжу правку B бачать і не затирають
async function S9(c, serverTs) {
  const id = serverTs ? 'S9s' : 'S9';
  c.check(id);
  if (serverTs) cloud.mode(c.uid, 'server');
  const { A, B } = await c.boot({ B: { clock: -600000 } });
  await A.edit('f_s1', 101, 'S9-A'); await A.flush();
  await B.pull();
  if (!(await B.has('S9-A')).mem) harness('B після пулу не бачить S9-A — сценарій не відтворено');
  await sleep(1000);
  await B.edit('f_s2', 202, 'S9-B'); await B.flush();
  await A.pull();
  if (!(await A.has('S9-B')).mem) c.warn(id, 'A після пулу не бачить свіжої правки B «S9-B» (мітка B «старша»)');
  await A.edit('f_s1', 101, 'S9-A2'); await A.flush();
  await c.settle();
  await c.mustHave(id, ['S9-B', 'S9-A2']);
}

const PREFLIGHT = ['T4', c => T4(c)];
// S2b «Одну й ту саму папку правлять обидва» (різні блоки, B ще не дочитав A) → етап 1 зводить
// цілою папкою: на екрані лишається версія B, а версія A — у резерві B (held_keep), не зникла мовчки
async function S2b(c) {
  c.check('S2b');
  const { A, B } = await c.boot();
  await B.tick();                                   // успішний пул: наступне повернення в межах 30 с пул пропустить
  await A.edit('f_s1', 101, 'S2b-A'); await A.flush();
  await B.hideShow();
  await B.edit('f_s1', 103, 'S2b-B'); await B.flush();
  await c.settle();
  await c.mustHave('S2b', ['S2b-B']);
  const kept = await B.js(`Object.keys(localStorage).filter(k=>k.indexOf('flowapp___held_merge_')===0).some(k=>String(localStorage.getItem(k)).includes('S2b-A'))`);
  const shown = (await c.where('S2b-A')).length;
  if (!kept && !shown) c.fail('S2b', 'правка A «S2b-A» зникла мовчки: ні на екрані, ні в резерві B');
}

// S10 «Обрив між спробами звірки» (рецензія 29.11): A зводить свою правку з чужою, а друга
// спроба запису обривається (мережа / нова сесія після повернення на екран). Повтор не сміє
// повернути в хмару стару копію чужої папки: база мусить лишатись тією, з якої виросла черга
async function S10(c) {
  c.check('S10');
  const { A, B } = await c.boot();
  await B.edit('f_s2', 202, 'S10-B'); await B.flush();
  await A.js(`(()=>{ const f=window.__boardApplyRemote; let once=false;
    window.__boardApplyRemote=function(){ const r=f.apply(this,arguments); if(!once){ once=true; window.__testOffline(true); } return r; }; return 1; })()`);
  await A.edit('f_s1', 101, 'S10-A'); await A.flush();
  await A.js(`window.__testOffline(false), 1`);
  await A.flush();                                   // повтор кошика: те, що лежить у черзі
  await c.settle();
  await c.mustHave('S10', ['S10-A', 'S10-B']);
}

// S11 «Два пристрої правлять різні чати» (ключ chats_v1, S5-подібний корінь): A перейменовує
// один чат, «застарілий» B — інший. Список чатів пишеться цілим, тож без звірки один затирав іншого
async function S11(c) {
  c.check('S11');
  const { A, B } = await c.boot();
  await B.tick();
  await A.js(`(()=>{ const x=chats.find(c=>c.id==='c_s1'); x.name='S11-A'; saveChats(); return 1; })()`); await A.flush();
  await B.hideShow();
  await B.js(`(()=>{ const x=chats.find(c=>c.id==='inbox'); x.name='S11-B'; saveChats(); return 1; })()`); await B.flush();
  await c.settle();
  await c.mustHave('S11', ['S11-A', 'S11-B'], 'chats_v1', 'chats');
}

// S12 «Два пристрої пишуть в один щоденник» (ключ diary_books_v1, 29.11.2026): A додає запис і
// видаляє старий, «застарілий» B додає свій запис у той самий зошит. Ключ пишеться цілим, тож без
// звірки новіша копія затирала записи іншого пристрою, а видалений запис воскресав
async function S12(c) {
  c.check('S12');
  const { A, B } = await c.boot();
  await B.tick();
  await A.js(`(()=>{ const a=diaBooks.entries.bk_s1; a.push({id:'e_a',text:'S12-A',ts:Date.now()});
    diaBooks.entries.bk_s1=a.filter(e=>e.id!=='e_old'); saveDiaBooks(); return 1; })()`); await A.flush();
  if (JSON.stringify(cloud.get(c.uid, 'diary_books_v1')).includes('S12-OLD')) harness('A не видалив запис e_old у хмарі');
  await B.hideShow();
  await B.js(`(()=>{ diaBooks.entries.bk_s1.push({id:'e_b',text:'S12-B',ts:Date.now()}); saveDiaBooks(); return 1; })()`); await B.flush();
  await c.settle(); await c.settle();
  await c.mustHave('S12', ['S12-A', 'S12-B', 'S12-KEEP'], 'diary_books_v1', 'diaBooks');
  await c.mustLack('S12', ['S12-OLD'], 'diary_books_v1', 'diaBooks');
}

// S12b «Зошит видалено, а в нього дописали»: A видаляє зошит, «застарілий» B дописує в нього запис.
// Чуже не губимо (як «я видалив, там правили» у папок): зошит повертається разом із новим записом,
// інакше запис лежав би в даних, але жоден екран його не показав би (сирота)
async function S12b(c) {
  c.check('S12b');
  const { A, B } = await c.boot();
  await B.tick();
  await A.js(`(()=>{ diaBooks.books=diaBooks.books.filter(b=>b.id!=='bk_s1'); delete diaBooks.entries.bk_s1; saveDiaBooks(); return 1; })()`); await A.flush();
  if (JSON.stringify(cloud.get(c.uid, 'diary_books_v1')).includes('S-Зошит')) harness('A не видалив зошит bk_s1 у хмарі');
  await B.hideShow();
  await B.js(`(()=>{ diaBooks.entries.bk_s1.push({id:'e_b2',text:'S12-B2',ts:Date.now()}); saveDiaBooks(); return 1; })()`); await B.flush();
  await c.settle(); await c.settle();
  await c.mustHave('S12b', ['S12-B2', 'S-Зошит'], 'diary_books_v1', 'diaBooks');
  for (const d of c.devs) {
    const orphan = await d.js(`Object.keys(diaBooks.entries).filter(k=>!diaBooks.books.some(b=>String(b.id)===k)).length`);
    if (orphan) c.fail('S12b', d.name + ': записи без зошита (' + orphan + ') — їх не видно на жодному екрані');
  }
}

// S13 «Ментори двох папок на двох пристроях» (ai_mentor_v1, 30.11.2026): A пише ментору f_s1,
// «застарілий» B — ментору f_s2. Ключ пишеться цілим — без звірки один затирав іншого.
// Плюс: загальний чат Флоу не змінюється від того, що відкривали ментора
async function S13(c) {
  c.check('S13');
  const { A, B } = await c.boot();
  const say = (fk, mark) => `(async()=>{ const before=JSON.stringify(aiChatMsgs);
    if(!(await aiMentorEnter(${JSON.stringify(fk)}))) return 'noenter';
    aiChatMsgs.push({role:'user',content:${JSON.stringify(mark)}},{role:'assistant',content:'ok'}); aiChatSave(); aiMentorExit();
    return JSON.stringify(aiChatMsgs)===before ? 'ok' : 'general-changed'; })()`;
  await B.tick();
  const ra = await A.js(say('f_s1', 'S13-A')); await A.flush();
  await B.hideShow();
  const rb = await B.js(say('f_s2', 'S13-B')); await B.flush();
  if (ra !== 'ok') c.fail('S13', 'A: ' + ra);
  if (rb !== 'ok') c.fail('S13', 'B: ' + rb);
  await c.settle(); await c.settle();
  for (const d of c.devs) await d.js(`(async()=>{ await aiMentorEnter('f_s1'); aiMentorExit(); return 1; })()`);   // повторне відкриття — свіже читання
  await c.mustHave('S13', ['S13-A', 'S13-B', 'S13-OLD'], 'ai_mentor_v1', 'aiMentors');
  if (JSON.stringify(cloud.get(c.uid, 'ai_chat') || null).includes('S13-')) c.fail('S13', 'розмова ментора потрапила в загальний чат ai_chat');
}

// S14 «Гаманець на двох пристроях» (fin_ops, fin_accounts, wl_prefs — 03.12.2026): A записує каву, видаляє
// старий запис, додає рахунок і ставить «Без витрат»; «застарілий» B записує обід і змінює «до зарплати».
// Ключі писались цілими — без звірки той, хто писав останнім, затирав записи й налаштування іншого
async function S14(c) {
  c.check('S14');
  const { A, B } = await c.boot();
  await B.tick();
  await A.js(`(()=>{ finOps=finOps.filter(o=>o.id!=='op_old'); finOps.push({id:'op_a',type:'out',amount:75,label:'S14-A',date:ymdLocal(),card:'wallet'}); saveFinOps();
    accounts.push({id:'acc_s14',name:'S14-ACC',kind:'save',emoji:''}); saveAccounts(); wlPrefSave({quiet:'2099-01-01'}); return 1; })()`); await A.flush();
  if (JSON.stringify(cloud.get(c.uid, 'fin_ops')).includes('S14-OLD')) harness('A не видалив op_old у хмарі');
  await B.hideShow();
  await B.js(`(()=>{ finOps.push({id:'op_b',type:'out',amount:200,label:'S14-B',date:ymdLocal(),card:'wallet'}); saveFinOps(); wlPrefSave({pay:15}); return 1; })()`); await B.flush();
  await c.settle(); await c.settle();
  await c.mustHave('S14', ['S14-A', 'S14-B', 'S14-KEEP'], 'fin_ops', 'finOps');
  await c.mustLack('S14', ['S14-OLD'], 'fin_ops', 'finOps');
  await c.mustHave('S14', ['S14-ACC'], 'fin_accounts', 'accounts');
  const cp = cloud.get(c.uid, 'wl_prefs'), P = typeof cp === 'string' ? JSON.parse(cp) : cp;
  if (!P || P.pay !== 15 || P.quiet !== '2099-01-01') c.fail('S14', 'налаштування в хмарі: ' + JSON.stringify(P) + ' — мали бути обидва: pay 15 і quiet');
  for (const d of c.devs) {
    const p = await d.js(`(()=>{ const p=wlPrefs(); return {pay:p.pay, quiet:p.quiet}; })()`);
    if (p.pay !== 15 || p.quiet !== '2099-01-01') c.fail('S14', d.name + ': налаштування ' + JSON.stringify(p));
  }
}

// S14b «Повтори id стерто на іншому пристрої» (рецензія 03.12.2026): два записи з тим самим id (Date.now() в одну
// мілісекунду) видаляє A, «застарілий» B записує обід. Перерахунок ключів після кожного видалення пропускав другий
// повтор — він лишався в памʼяті B і воскресав у хмарі наступним записом
async function S14b(c) {
  c.check('S14b');
  const { A, B } = await c.boot();
  await A.js(`(()=>{ finOps.push({id:'op_dup',type:'out',amount:1,label:'S14b-D1',date:'2026-12-02',card:'wallet'},{id:'op_dup',type:'out',amount:2,label:'S14b-D2',date:'2026-12-02',card:'wallet'}); saveFinOps(); return 1; })()`); await A.flush();
  await c.settle();
  await c.mustHave('S14b', ['S14b-D1', 'S14b-D2'], 'fin_ops', 'finOps');
  await B.tick();
  await A.js(`(()=>{ finOps=finOps.filter(o=>o.id!=='op_dup'); saveFinOps(); return 1; })()`); await A.flush();
  await B.hideShow();
  await B.js(`(()=>{ finOps.push({id:'op_b2',type:'out',amount:200,label:'S14b-B',date:ymdLocal(),card:'wallet'}); saveFinOps(); return 1; })()`); await B.flush();
  await c.settle(); await c.settle();
  await c.mustHave('S14b', ['S14b-B', 'S14-KEEP'], 'fin_ops', 'finOps');
  await c.mustLack('S14b', ['S14b-D1', 'S14b-D2'], 'fin_ops', 'finOps');
}

// SG «сторож бази»: щойно після старту відбиток кожної незміненої папки в памʼяті = відбитку бази.
// Інакше (нормалізація, порядок ключів jsonb) кожна папка «змінена» — злиття виродиться в «моє перемагає»
async function SG(c) {
  c.check('SG');
  const { A } = await c.boot();
  const r = await A.js(`(()=>{ const b=JSON.parse(localStorage.getItem('flowapp___sb_base_board')||'null'); if(!b) return {nobase:1};
    const bad=Object.keys(b.h).filter(k=>Object.prototype.hasOwnProperty.call(boards,k)&&window.__sbFolderHash(boards[k])!==b.h[k]);
    const miss=Object.keys(boards).filter(k=>!(k in b.h)); return {bad, miss, n:Object.keys(b.h).length}; })()`);
  const rc = await A.js(`(()=>{ const b=JSON.parse(localStorage.getItem('flowapp___sb_base_chats_v1')||'null'); if(!b) return {nobase:1};
    const bad=chats.filter(x=>Object.prototype.hasOwnProperty.call(b.h,String(x.id))&&window.__sbChatHash(x)!==b.h[String(x.id)]).map(x=>x.id);
    return {bad, n:Object.keys(b.h).length}; })()`);
  const rd = await A.js(`(()=>{ const b=JSON.parse(localStorage.getItem('flowapp___sb_base_diary_books_v1')||'null'); if(!b) return {nobase:1};
    const f=window.__sbDiaFlat(diaBooks); const bad=Object.keys(f).filter(k=>Object.prototype.hasOwnProperty.call(b.h,k)&&window.__sbPlainHash(f[k])!==b.h[k]);
    const miss=Object.keys(f).filter(k=>!(k in b.h)); return {bad, miss, n:Object.keys(b.h).length}; })()`);
  const rm = await A.js(`(async()=>{ await aiMentorLoad(); const b=JSON.parse(localStorage.getItem('flowapp___sb_base_ai_mentor_v1')||'null'); if(!b) return {nobase:1};
    const bad=Object.keys(aiMentors).filter(k=>Object.prototype.hasOwnProperty.call(b.h,k)&&window.__sbFolderHash(aiMentorSer(k))!==b.h[k]); return {bad}; })()`);
  const rw = await A.js(`(()=>{ const b=JSON.parse(localStorage.getItem('flowapp___sb_base_fin_ops')||'null'); if(!b) return {nobase:1};
    const K=window.__sbListKeys(finOps); const bad=K.filter((k,i)=>Object.prototype.hasOwnProperty.call(b.h,k)&&window.__sbPlainHash(finOps[i])!==b.h[k]);
    const miss=K.filter(k=>!(k in b.h)); return {bad, miss}; })()`);
  if (rw.nobase) c.fail('SG', 'після старту з хмарою нема бази звірки записів Гаманця flowapp___sb_base_fin_ops');
  else if (rw.bad.length || rw.miss.length) c.fail('SG', 'запис Гаманця ≠ бази: ' + rw.bad.concat(rw.miss).join(', '));
  if (rm.nobase) c.fail('SG', 'після читання ментора нема бази звірки flowapp___sb_base_ai_mentor_v1');
  else if (rm.bad.length) c.fail('SG', 'відбиток незміненого ментора ≠ бази: ' + rm.bad.join(', '));
  if (rd.nobase) c.fail('SG', 'після старту з хмарою нема бази звірки щоденників flowapp___sb_base_diary_books_v1');
  else if (rd.bad.length || rd.miss.length) c.fail('SG', 'цеглинка щоденника ≠ бази: ' + rd.bad.concat(rd.miss).join(', '));
  if (rc.nobase) c.fail('SG', 'після старту з хмарою нема бази звірки чатів flowapp___sb_base_chats_v1');
  else if (rc.bad.length) c.fail('SG', 'відбиток незміненого чату ≠ бази: ' + rc.bad.join(', '));
  if (r.nobase) c.fail('SG', 'після старту з хмарою нема бази звірки flowapp___sb_base_board');
  else {
    if (r.bad.length) c.fail('SG', 'відбиток незміненої папки ≠ бази: ' + r.bad.join(', ') + ' — злиття виродиться в «моє перемагає»');
    if (!r.n) c.fail('SG', 'база порожня');
  }
}

const SCENARIOS = [
  ['S0', c => S0(c)], ['S1', c => S1(c)], ['S2', c => S2(c)], ['S2b', c => S2b(c)], ['S3a', c => S3(c, 'a')], ['S3b', c => S3(c, 'b')],
  ['S4', c => S4(c)], ['S5', c => S5(c)], ['S5b', c => S5b(c)], ['S6', c => S6(c)], ['S7', c => S7(c)],
  ['S8', c => S8(c)], ['S9', c => S9(c, false)], ['S10', c => S10(c)], ['S11', c => S11(c)], ['S12', c => S12(c)], ['S12b', c => S12b(c)], ['S13', c => S13(c)], ['S14', c => S14(c)], ['S14b', c => S14b(c)], ['SG', c => SG(c)], ['S9s', c => S9(c, true), { info: true }],
];

// ═══════════════════════ ЗАПУСК І ВЕРДИКТ ═══════════════════════
function timeline(c) {
  const fmt = iso => iso ? String(iso).slice(11, 23) : '—';
  return cloud.log(c.scn).filter(x => opt.verbose || x.op !== 'select')
    .map(x => {
      const t = ((cloud.t0 + x.t - c.bootAt) / 1000).toFixed(2);
      const marks = [...new Set(((x.vals || []).join(' ').match(MARK_RE) || []))];
      return '      +' + t + 'с ' + x.dev + ' ' + x.op + ' ' + x.keys.filter(Boolean).join(',') + ' → ' + x.res
        + (isWrite(x) ? ' (мітка ' + fmt(x.ts) + ' UTC' + (x.cond ? '; умова ' + fmt(x.cond) : '') + (marks.length ? '; несе ' + marks.join(' ') : '') + ')' : '');
    });
}
function classify(ck, info) {
  const k = KNOWN[ck.id];
  if (ck.harness) return 'harness';
  if (info) return 'info';
  if (!ck.fails.length) return k ? 'xpass' : 'pass';
  if (k && ck.fails.every(f => k.why.test(f))) return 'xfail';
  return 'fail';
}

async function runOne([scn, fn, meta]) {
  const c = makeCtx(scn);
  try { await fn(c); }
  catch (e) {
    const id = c.order[0] || scn;
    c.check(id).harness = (e instanceof HarnessError ? '' : 'виняток: ') + (e && (e instanceof HarnessError ? e.message : e.stack) || e);
  }
  cloud.harness().filter(h => h.indexOf(scn + '/') === 0 || h.indexOf('?/') === 0).forEach(h => { c.check(c.order[0] || scn).harness = h; });
  if (c.harnessNotes.length) c.check(c.order[0] || scn).harness = c.harnessNotes.join('; ');
  if (c.consoleErr.length) c.fail(c.order[0] || scn, 'помилки консолі: ' + c.consoleErr.slice(0, 3).join(' | '));
  if (c.net.length) c.warn(c.order[0] || scn, 'спроби мережі (заблоковано): ' + c.net.slice(0, 3).join(' | '));
  c.devs.forEach(d => { try { d.win.destroy(); } catch (_) {} });
  return { c, meta: meta || {} };
}

app.whenReady().then(async () => {
  const timer = setTimeout(() => { console.log('❌ тайм-аут 240 с'); done(2); }, 240000);
  console.log('Стенд «два пристрої»: ' + target);
  const list = SCENARIOS.filter(s => !opt.only || opt.only.some(o => s[0] === o || (s[0].indexOf(o) === 0 && /^[a-z]$/.test(s[0].slice(o.length)))));
  if (!list.length) { console.log('❌ --only: нема таких сценаріїв'); done(3); return; }
  // спершу T4 — сам; зламаний стенд = сценарії не запускаються
  const results = [await runOne(PREFLIGHT)];
  if (results[0].c.checks.T4.harness) list.length = 0;
  // далі пачками по 3 сценарії (6 вікон), щоб не з'їсти памʼять
  for (let i = 0; i < list.length; i += 3) results.push(...await Promise.all(list.slice(i, i + 3).map(runOne)));
  clearTimeout(timer);

  const ICON = { pass: '✓', fail: '✗', xfail: '✗', xpass: '✅', harness: '⛔', info: 'ℹ' };
  const LABEL = { pass: '', fail: ' РЕГРЕСІЯ', xfail: ' (відомий баг)', xpass: ' ВІДОМИЙ БАГ ЗНИК', harness: ' СТЕНД', info: ' довідка' };
  const count = { pass: 0, fail: 0, xfail: 0, xpass: 0, harness: 0, info: 0 };
  const yellow = [];
  console.log('');
  for (const { c, meta } of results) {
    for (const id of c.order) {
      const ck = c.checks[id];
      const st = classify(ck, meta.info);
      count[st]++;
      const bug = KNOWN[id] ? KNOWN[id].bug : (BUGS[id] || '');
      const lab = st === 'info' ? LABEL.info + (ck.fails.length ? ' (провал)' : ' (пройшов)') : LABEL[st];
      console.log(ICON[st] + ' ' + id + lab + ' — ' + (TITLE[id] || '') + (KNOWN[id] ? ' · ловить ' + bug : bug ? ' · стереже: ' + bug : ''));
      if (ck.harness) console.log('      ⛔ ' + ck.harness);
      ck.fails.forEach(f => console.log('      ✗ ' + f));
      ck.warns.forEach(w => console.log('      ⚠ ' + w));
      ck.notes.forEach(n => console.log('      · ' + n));
      if (st === 'xpass') console.log('      ✅ ' + id + ' зелений — прибери його з KNOWN у tools/test-sync.js');
      if ((st === 'fail' || st === 'xfail' || st === 'harness' || opt.verbose || (st === 'info' && ck.fails.length)) && id === c.order[0]) {
        const tl = timeline(c);
        if (tl.length) { console.log('      часова стрічка (від старту пристроїв):'); tl.forEach(l => console.log(l)); }
      }
      if (st === 'xfail') yellow.push(id + ' → ' + KNOWN[id].bug);
    }
  }
  console.log('\nПідсумок: ✓ ' + count.pass + ' · ✗ регресій ' + count.fail + ' · відомих багів (xfail) ' + count.xfail
    + ' · зниклих багів (xpass) ' + count.xpass + ' · зламаний стенд ' + count.harness);
  if (yellow.length) console.log('Відомі баги main, які стенд відтворює: ' + yellow.join(', '));
  console.log('У реєстрі KNOWN: ' + Object.keys(KNOWN).length + ' — коли латка робить сценарій зеленим, прибирай його звідти.');
  let code = 0;
  if (count.harness) code = 3;
  else if (count.fail || count.xpass || (opt.strict && count.xfail)) code = 1;
  console.log(code === 0 ? '\n✅ Синк двох пристроїв: нових поломок нема' : code === 3 ? '\n⛔ Синк двох пристроїв: зламано сам стенд' : '\n❌ Синк двох пристроїв: є неочікуване');
  done(code);
});

// назви сценаріїв і баги, які вони ловлять (для звіту)
const TITLE = {
  T4: 'припущення стенду: фейк до sbInit, видимість, вбита вкладка, глобальні імена',
  S0: 'тиша на старті: два нові телефони нічого не пишуть у хмару',
  S1: 'контроль: A правка → B бачить після повернення',
  'S1.btn': 'кнопка «↻ Синхронізувати» на «Ще»',
  S2: 'A і B правлять різні папки → обидві правки живі',
  S2b: 'A і B правлять ОДНУ папку → версія B на екрані, версія A в резерві, нічого не зникло мовчки',
  S3a: 'офлайн-кошик A + правка B, мережа повернулась → обидві живі',
  S3b: 'офлайн-кошик A + правка B, вкладку A вбито → обидві живі',
  S4: 'курсор у тексті на B + правка на A → обидві живі, текст під пальцями цілий',
  S5: 'видалений чат і блок не воскресають від «застарілого» B',
  S5b: 'контроль: надгробки папок',
  S6: 'налаштування (вигляд, теми) доходять на B і B їх не затирає',
  S7: 'старт без мережі після чужої правки → правка A жива',
  S8: 'запис у польоті: A не втрачає своєї правки, хмара не розходиться з екраном',
  S9: 'годинник B відстає на 10 хв → правку B не затирають',
  S9s: 'те саме, але мітку ставить сервер (чи допоможе тригер/rpc)',
  S10: 'обрив між спробами звірки → повтор не повертає в хмару стару чужу папку',
  S11: 'A і B правлять різні чати → обидві зміни живі (chats_v1)',
  S12b: 'A видаляє зошит, B дописує в нього → зошит повертається з новим записом, сиріт нема',
  S13: 'A і B пишуть менторам різних папок → обидві розмови живі, загальний чат не змінився (ai_mentor_v1)',
  S14b: 'Гаманець: два записи з однаковим id стерто на A — на «застарілому» B не воскресають, обід B живий',
  S14: 'Гаманець: кава з A й обід з B живі, видалений запис не воскресає, рахунок і обидва налаштування дійшли (fin_ops, fin_accounts, wl_prefs)',
  S12: 'A і B пишуть в один щоденник → обидва записи живі, видалений не воскресає (diary_books_v1)',
  SG: 'сторож бази: відбиток незміненої папки після старту = відбиток бази',
};
const BUGS = { T4: 'сам стенд', S0: 'SYNC-2 / зникання папок 24.09', S1: 'базовий синк A→B', S5b: 'надгробки folders_deleted_v1',
  'S1.btn': 'SYNC-A5', S2: 'SYNC-A1', S2b: 'SYNC-A1 (етап 1: цілою папкою)', SG: 'звірка перед записом', S10: 'звірка перед записом (рецензія)', S11: 'звірка перед записом · chats_v1', S12: 'звірка перед записом · diary_books_v1', S12b: 'звірка перед записом · diary_books_v1 (сироти)', S13: 'звірка перед записом · ai_mentor_v1', S14: 'звірка перед записом · Гаманець', S14b: 'звірка перед записом · Гаманець (повтори id)', S3a: 'SYNC-A2', S3b: 'SYNC-A2', S4: 'SYNC-A1', S5: 'SYNC-A7', S6: 'SYNC-A3', S7: 'SYNC-A4 · SYNC-A1', S8: 'SYNC-A2', S9: 'SYNC-A8', S9s: 'SYNC-A8' };
