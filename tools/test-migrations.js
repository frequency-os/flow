// Тест разових міграцій Frequency (реєстр MIGRATIONS_ONCE у 27-canvas.js).
// Відкриває зібраний dist/index.html у невидимому Electron і проганяє сценарії:
//   A) «старий пристрій, без входу»: засіваємо localStorage даними до всіх
//      міграцій → старт → ще один load() у тій самій сторінці → перезапуск.
//      Міграції мусять спрацювати РАЗ: після першого старту дані перенесені,
//      а повтори не пишуть у сховище нічого (жодна мітка _v не змінилась).
//   B) «новий пристрій, хмара мовчить»: є сесія, мережі нема, локально порожньо.
//      Жодного запису flowapp_* і жодного прапорця — інакше порожнеча зі свіжою
//      міткою поїде в хмару і затре справжні дані.
//   C) «старий пристрій з даними, хмара мовчить»: те саме, але локально лежать
//      дані до міграцій. Міграції чекають: дані й прапорці не змінюються.
//      Потім «хмара ожила» — відкладені міграції доїжджають самі, без перезапуску.
//   P) «старі проєкти»: блоки «Проєкт» і Кабінет (fin_projects) з 09.10.2026 при старті
//      НЕ переносяться і НЕ стираються — лежать як були; прибирає їх лише людина
//      («Ще → Дані → Старі віджети»), і ця кнопка мусить їх бачити.
//   N) «iPhone: Стерти все → перезапуск»: заглушка Capacitor + Preferences (сховище — у
//      головному процесі, як UserDefaults поза WebView). Звичайний старт після чистки
//      localStorage піднімає дані з Preferences (страховка жива), а після скидання —
//      порожньо і в localStorage, і в Preferences.
//   R1…) «синк з хмарою»: підставна хмара (фальшивий supabase-js, стан — у головному
//      процесі, журнал кожного upsert). Перевіряє, що застосунок САМ, без дії людини,
//      не затирає новіше в хмарі старим зі своєї памʼяті (латки нічної зміни 13.10.2026).
// Запуск з кореня: npm run test:migrations  (спершу npm run build)
// Лише частина сценаріїв: MIG_ONLY=R1,R2 npm run test:migrations
// Код виходу: 0 — усе гаразд, 1 — є порушення, 2 — тайм-аут.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { app, BrowserWindow, session, ipcMain } = require('electron');

const target = process.argv.slice(2).find(a => /\.html$/.test(a))
  || path.join(__dirname, '..', 'dist', 'index.html');
// ключ сесії supabase-js: sb-<проєкт>-auth-token (проєкт — із SB_URL у 02-storage.js)
const SB_TOKEN_KEY = 'sb-mogtitbgvrhzyhxmzvhs-auth-token';
// прапорці реєстру (ті самі імена, що в 27-canvas.js — міняти їх не можна)
const FLAGS = ['space_purge_v1', 'legacy_widgets_purge_v1', 'flowapp_wallet_migrated_v1',
  'flowapp_seedfolders_removed_v1', 'flowapp_agency_purged_v1', 'flowapp_space_removed_v1',
  'flowapp_inbox_chat_v1'];
const WAIT = 6500;   // старт + відкладені кроки (фото в IndexedDB, повтор load() після сесії)

const T0 = Date.now() - 86400000;   // «учора» — щоб перезапис було видно за міткою _v
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
// так само, як wrap() у 02-storage.js: {_v, d:"<JSON-рядок>"}
const W = v => JSON.stringify({ _v: T0, d: JSON.stringify(v) });
// типові дані користувача ДО всіх міграцій
const LEGACY = {
  flowapp_folders_cfg: W({
    work: { c: '#5b8def', emoji: '💼', name: 'Робота' },
    f_proj: { custom: true, name: 'Проєкт', emoji: '🎯', c: '#34c77b', photo: PNG },
    f_agsk_seed: { custom: true, name: 'Агенція', emoji: '🏢' },
    f_agsk_c: { custom: true, name: 'Клієнт', parent: 'f_agsk_seed' },
    pat: { custom: true, name: 'Патерни', emoji: '🧠' },
    f_vision_seed: { custom: true, name: 'Візія', emoji: '🔭' },
    f_inbox: { custom: true, name: 'Вхідні', emoji: '📥' },
    f_space_1: { custom: true, name: 'Простір', emoji: '🧩' },
  }),
  flowapp_folders_order: W(['f_inbox', 'work', 'f_proj', 'f_agsk_seed', 'f_agsk_c', 'pat', 'f_vision_seed', 'f_space_1']),
  flowapp_board: W({
    f_proj: [{ id: 1, type: 'note', text: 'нотатка' }, { id: 2, type: 'kanban', title: 'старий віджет' },
      { id: 12, type: 'project', title: 'Живий', cur: '₴', ops: [{ id: 'pop_l', t: 'in', amount: 50 }] }],
    f_inbox: [{ id: 3, type: 'note', text: 'вхідна' }],
    f_inbox__sp_t1: [{ id: 4, type: 'note', text: 'у темі' }],
    f_agsk_seed: [{ id: 5, type: 'note', text: 'агенція' }],
    pat: [{ id: 6, type: 'note', text: 'патерни' }],
    f_space_1: [{ id: 7, type: 'note', text: 'простір' }],
  }),
  flowapp_envelopes: W([{ id: 'env_agsk_tax', name: 'Податки', ops: [] }, { id: 'e1', name: 'Мрія', ops: [] }]),
  flowapp_debts: W([{ id: 11, name: 'Петро', amount: 100, date: '2026-08-01', note: '' }]),
  flowapp_fin_ops: W([
    { id: 'o1', type: 'in', amount: 100, card: 'c_eur', date: '2026-08-02', label: 'Зарплата' },
    { id: 'o2', type: 'out', amount: 50, card: 'c_uah', date: '2026-08-03', label: 'Їжа' }]),
  flowapp_income_cards: W([{ id: 'c_eur', cur: 'EUR', name: 'Євро' }, { id: 'c_uah', cur: 'UAH', name: 'Гривня' }]),
  flowapp_fx_cfg: W({ rates: { EUR: 48 } }),
  flowapp_spend: W([{ id: 111, amount: 20, label: 'кава', date: '2026-08-10', cat: 'food' }]),
  flowapp_wishes_board: W([{ id: 'w1', img: PNG, cap: 'мрія' }]),
};
// Пристрій, де старі разові міграції вже пройшли, зі старими проєктами (сценарій P):
//   · блок 8  — звичайний «Проєкт», ніколи не переносився;
//   · блок 10 — «Проєкт» у вкладеній сторінці;
//   · блок 20 — колись перенесений у Кабінет (prj_20), копія в блоці розійшлась з Кабінетом.
// Перенесення в Кабінет прибрано 09.10.2026: при старті все це має лишитись байт у байт.
const POSTMIG = Object.assign({ flowtheme: 'dark', theme_flat_default_v1: '1' },
  Object.fromEntries(FLAGS.map(f => [f, '1'])), {
  flowapp_folders_cfg: W({ f_fin: { custom: true, name: 'Фінанси', emoji: '💰', c: '#22c55e' } }),
  flowapp_folders_order: W(['f_fin']),
  flowapp_board: W({ f_fin: [
    { id: 8, type: 'project', title: 'Монтаж', cur: '€', expected: 0, ops: [{ id: 'pop_1', t: 'in', amount: 300, label: 'аванс', date: '2026-08-05' }] },
    { id: 9, type: 'page', title: 'Сторінка', children: [{ id: 10, type: 'project', title: 'Вкладений', cur: '₴', ops: [] }] },
    { id: 20, type: 'project', title: 'Старий', cur: '₴', projId: 'prj_20', expected: 0, unlocked: true, ops: [
      { id: 'pop_a', t: 'in', amount: 100 }, { id: 'pop_del', t: 'out', amount: 40 }, { id: 'pop_new', t: 'in', amount: 70 }] },
  ] }),
  flowapp_fin_projects: W([{ id: 'prj_20', title: 'Старий', cur: '₴', expected: 500, deadline: '', unlocked: false,
    ops: [{ id: 'pop_a', t: 'in', amount: 100 }], delOps: ['pop_del'] }]),
  flowapp_fin_ops: W([{ id: 'o1', type: 'in', amount: 10, card: 'wallet', date: '2026-08-02', label: 'x' }]),
  flowapp_income_cards: W([{ id: 'wallet', name: 'Гаманець', cur: 'UAH' }]),
});
// сесія, яку supabase-js прийме без мережі (термін ще не сплив)
function fakeSession() {
  const now = Math.floor(Date.now() / 1000);
  return JSON.stringify({ access_token: 'test.access.token', token_type: 'bearer', expires_in: 3600,
    expires_at: now + 3600, refresh_token: 'test-refresh',
    user: { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated',
      email: 'migrations@example.test', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' } });
}

const problems = [];
const bad = (scn, msg) => problems.push(scn + ': ' + msg);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];

if (app.dock) app.dock.hide();
app.disableHardwareAcceleration();
// між сценаріями вікон на мить немає — без цього Electron сам закривається з кодом 0
app.on('window-all-closed', () => {});

// порожня сторінка того самого походження (file://), щоб засіяти сховище ДО старту застосунку
const blank = path.join(os.tmpdir(), 'flow-mig-blank-' + process.pid + '.html');
fs.writeFileSync(blank, '<!doctype html><title>seed</title>');

async function makeWin(name, offline, preload) {
  const part = 'mig-' + name + '-' + process.pid;   // без persist: — лише в памʼяті
  const ses = session.fromPartition(part);
  // «хмара мовчить»: будь-який запит у мережу обривається (file:// ходить як завжди)
  if (offline) ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (_d, cb) => cb({ cancel: true }));
  const win = new BrowserWindow({ show: false, width: 375, height: 812,
    webPreferences: Object.assign({ partition: part, contextIsolation: true }, preload ? { preload } : {}) });
  win.webContents.on('console-message', (e) => {
    if (e.level === 'error' && !/Failed to load resource|net::ERR_|fetch|NetworkError|supabase|ServiceWorker|sw\.js/i.test(e.message))
      errors.push(name + ': ' + e.message.slice(0, 200));
  });
  return win;
}
async function seed(win, data) {
  await win.loadFile(blank);
  await win.webContents.executeJavaScript('(d=>{ localStorage.clear(); for(const k in d) localStorage.setItem(k,d[k]); return localStorage.length; })(' + JSON.stringify(data) + ')');
}
async function start(win) { await win.loadFile(target); await sleep(WAIT); }
const snap = win => win.webContents.executeJavaScript(
  '(()=>{ const o={}; Object.keys(localStorage).sort().forEach(k=>o[k]=localStorage.getItem(k)); return o; })()');
const js = (win, code) => win.webContents.executeJavaScript(code);
function diff(a, b) {   // які ключі зʼявились, зникли або змінились (разом із міткою _v)
  const out = [];
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
    if (!(k in a)) out.push('+' + k); else if (!(k in b)) out.push('-' + k); else if (a[k] !== b[k]) out.push('~' + k);
  });
  return out;
}
// «сховище» = ключі flowapp_* (їх несе в хмару window.storage) + прапорці реєстру.
// Мітка власника flowapp___owner — не дані: службова, у хмару й бекап не йде,
// ставиться з першою сесією навіть при мовчазній хмарі (див. sbSetUser у 02-storage.js).
const isStore = x => (/^[+~-]flowapp_/.test(x) && x.slice(1) !== 'flowapp___owner') || FLAGS.includes(x.slice(1));
const dataOf = (s, k) => { try { return JSON.parse(JSON.parse(s['flowapp_' + k]).d); } catch (_) { return null; } };

async function scenarioA() {
  const S = 'A (без входу)';
  const win = await makeWin('a', false);
  await seed(win, Object.assign({ flowtheme: 'dark' }, LEGACY));
  await start(win);
  const s1 = await snap(win);
  // 1) міграції справді відпрацювали
  FLAGS.forEach(f => { if (!s1[f]) bad(S, 'не виставлено прапорець ' + f); });
  // тема (28.11.2026): стару міграцію theme_flat_default_v1 прибрано — старе ім'я лише ЧИТАЄТЬСЯ
  // як нове (THEME_LEGACY у 05-spaces.js), тож при старті flowtheme не має переписуватись
  if (s1.flowtheme !== 'dark') bad(S, 'тему переписано при старті: ' + s1.flowtheme);
  const cfg = dataOf(s1, 'folders_cfg') || {};
  ['f_agsk_seed', 'f_agsk_c', 'pat', 'f_vision_seed', 'f_inbox', 'f_space_1'].forEach(k => { if (cfg[k]) bad(S, 'папка ' + k + ' лишилась'); });
  if (!cfg.f_proj) bad(S, 'зникла власна папка f_proj');
  else if (String(cfg.f_proj.photo || '').slice(0, 4) !== 'idb:') bad(S, 'фото папки не переїхало в PhotoDB');
  const board = dataOf(s1, 'board') || {};
  const inbox = board.chat_inbox || [];
  if (inbox.length !== 2) bad(S, 'у чаті «Вхідні» ' + inbox.length + ' записів замість 2');
  // legacy_widgets вимкнено 03.10.2026: живі блоки (kanban, project…) на новому пристрої не вирізаються
  if (!(board.f_proj || []).some(b => b.type === 'kanban')) bad(S, 'живий блок kanban вирізано з дошки');
  // перенесення «Проєкт» → Кабінет (fin_projects) прибрано 09.10.2026: блок лишається як був,
  // а fin_projects при старті не зʼявляється — старе прибирає лише людина («Ще → Старі віджети»)
  const lp = (board.f_proj || []).find(b => b.type === 'project');
  const lp0 = dataOf(LEGACY, 'board').f_proj.find(b => b.type === 'project');
  if (!lp) bad(S, 'блок «Проєкт» вирізано з дошки на новому пристрої');
  else if (JSON.stringify(lp) !== JSON.stringify(lp0)) bad(S, 'блок «Проєкт» змінено при старті: ' + JSON.stringify(lp));
  if ('flowapp_fin_projects' in s1) bad(S, 'при старті створено fin_projects — перенесення в Кабінет прибрано 09.10');
  ['f_agsk_seed', 'pat', 'f_space_1', 'f_inbox', 'f_inbox__sp_t1'].forEach(k => { if (board[k]) bad(S, 'дошка ' + k + ' лишилась'); });
  const chats = dataOf(s1, 'chats_v1') || [];
  if (!chats.some(c => c.id === 'inbox')) bad(S, 'нема чату «Вхідні»');
  const ops = dataOf(s1, 'fin_ops') || [];
  if (ops.some(o => !o.envSpend && o.card !== 'wallet')) bad(S, 'операції не в гаманці');
  const o1 = ops.find(o => o.id === 'o1');
  if (!o1 || o1.amount !== 4800) bad(S, 'EUR-операцію не переведено за курсом (' + (o1 && o1.amount) + ')');
  if (!ops.some(o => o.id === 'sp_111')) bad(S, 'стару витрату не перенесено в книгу');
  const env = dataOf(s1, 'envelopes');
  const envArr = Array.isArray(env) ? env : (env && env.d) || [];
  if (envArr.some(e => /^env_agsk_/.test(e.id))) bad(S, 'конверт агенції лишився');
  const debts = dataOf(s1, 'debts');
  const dArr = Array.isArray(debts) ? debts : (debts && debts.d) || [];
  if (!dArr.length || !dArr[0].ops) bad(S, 'борги не переведено на ops');
  const wishes = dataOf(s1, 'wishes_board') || [];
  if (!wishes[0] || String(wishes[0].img).slice(0, 4) !== 'idb:') bad(S, 'фото бажання не переїхало в PhotoDB');
  const rep1 = await js(win, 'window.__migReport||null');
  // ARCH-10: кожен ключ сховища, що зʼявився після старту, має бути в реєстрі FLOW_KEYS
  // (крім службових flowapp___* і прапорців міграцій)
  const reg = await js(win, '(window.FLOW_KEYS||[]).slice()');
  const alien = Object.keys(s1).filter(k => /^flowapp_/.test(k) && !/^flowapp___/.test(k)
    && !FLAGS.includes(k) && !reg.includes(k.slice('flowapp_'.length)));
  if (alien.length) bad(S, 'ключі сховища поза FLOW_KEYS: ' + alien.join(', '));
  // 2) повторний load() у тій самій сторінці (так буває при фокусі й кожні 2 хв)
  await js(win, '(async()=>{ if(typeof window.__load==="function") await window.__load(); })()');
  await sleep(1500);
  const s2 = await snap(win);
  const d12 = diff(s1, s2).filter(isStore);
  if (d12.length) bad(S, 'повторний load() переписав: ' + d12.join(', '));
  // 3) перезапуск застосунку
  await start(win);
  const s3 = await snap(win);
  const all13 = diff(s1, s3), d13 = all13.filter(isStore);
  if (d13.length) bad(S, 'перезапуск переписав: ' + d13.join(', '));
  // сирі ключі без префікса — не сховище (не їдуть у хмару); показуємо, але не валимо тест.
  // Відомий випадок — дзеркала prefCatchup у 33-home-widgets.js (B3, окрема міграція ключів)
  const raw13 = all13.filter(x => !isStore(x));
  if (raw13.length) console.log('   · A: змінились сирі ключі поза сховищем (B3): ' + raw13.join(', '));
  console.log('A (без входу): звіт міграцій =', JSON.stringify(rep1), '· змін при повторі:', d12.length, '· при перезапуску:', d13.length);
  win.destroy();
}

async function scenarioP() {
  const S = 'P (старі проєкти на місці)';
  const win = await makeWin('p', false);
  await seed(win, POSTMIG);
  await start(win);
  const s1 = await snap(win);
  // при старті нічого не переноситься і не стирається: обидва ключі — байт у байт як були
  if (s1.flowapp_fin_projects !== POSTMIG.flowapp_fin_projects) bad(S, 'fin_projects змінено при старті: ' + String(s1.flowapp_fin_projects).slice(0, 200));
  if (s1.flowapp_board !== POSTMIG.flowapp_board) bad(S, 'дошку зі старими блоками «Проєкт» переписано при старті');
  const board = (dataOf(s1, 'board') || {}).f_fin || [];
  const b8 = board.find(x => x.id === 8), b20 = board.find(x => x.id === 20);
  const b10 = ((board.find(x => x.id === 9) || {}).children || [])[0];
  if (!b8 || !b10 || !b20) bad(S, 'блок «Проєкт» зник з дошки');
  else {
    if ('projId' in b8 || 'projId' in b10) bad(S, 'блок «Проєкт» отримав projId — перенесення в Кабінет прибрано 09.10');
    const ids20 = (b20.ops || []).map(o => o.id).join(',');
    if (ids20 !== 'pop_a,pop_del,pop_new') bad(S, 'рухи старого блоку змінено: ' + ids20);
  }
  const fp = dataOf(s1, 'fin_projects') || [];
  if (fp.length !== 1 || !fp[0] || fp[0].id !== 'prj_20' || fp[0].expected !== 500) bad(S, 'Кабінет змінено: ' + JSON.stringify(fp).slice(0, 200));
  // прибирає лише людина: кнопка «Ще → Дані → Старі віджети» (48-widgets.js) мусить усе це бачити
  const old = await js(win, '(typeof wgOldScan==="function") ? wgOldScan() : null');
  if (!old) bad(S, 'немає wgOldScan — нічим прибрати старі віджети');
  else if ((old.by || {}).project !== 3 || old.pj !== 1) bad(S, '«Старі віджети» бачать не все: ' + JSON.stringify(old));
  // повторний load() і перезапуск нічого не переписують
  await js(win, '(async()=>{ if(typeof window.__load==="function") await window.__load(); })()');
  await sleep(1500);
  const s2 = await snap(win);
  const d12 = diff(s1, s2).filter(isStore);
  if (d12.length) bad(S, 'повторний load() переписав: ' + d12.join(', '));
  await start(win);
  const s3 = await snap(win);
  const d13 = diff(s1, s3).filter(isStore);
  if (d13.length) bad(S, 'перезапуск переписав: ' + d13.join(', '));
  console.log(S + ': проєктів у Кабінеті ' + fp.length + ' · старих блоків ' + ((old && old.by && old.by.project) || 0) + ' · змін при повторі: ' + d12.length + ' · при перезапуску: ' + d13.length);
  win.destroy();
}

// ── iPhone: заглушка Capacitor + Preferences ──
// Preferences живе тут, у головному процесі (як UserDefaults поза WebView): переживає
// перезапуск сторінки і не чиститься разом із localStorage — саме так, як на телефоні.
const NP = new Map();
ipcMain.handle('mig-np', (_e, op, o) => {
  if (op === 'get') return { value: NP.has(o.key) ? NP.get(o.key) : null };
  if (op === 'set') { NP.set(o.key, String(o.value)); return null; }
  if (op === 'remove') { NP.delete(o.key); return null; }
  if (op === 'keys') return { keys: [...NP.keys()] };
  if (op === 'clear') { NP.clear(); return null; }
  return null;
});
const nativePreload = path.join(os.tmpdir(), 'flow-mig-native-' + process.pid + '.js');
fs.writeFileSync(nativePreload, `const { contextBridge, ipcRenderer } = require('electron');
const call = (op, o) => ipcRenderer.invoke('mig-np', op, o || {});
contextBridge.exposeInMainWorld('Capacitor', { isNative: true, isNativePlatform: () => true, getPlatform: () => 'ios',
  Plugins: { Preferences: { get: o => call('get', o), set: o => call('set', o), remove: o => call('remove', o),
    keys: () => call('keys'), clear: () => call('clear') } } });`);
const MARK = 'WIPE_TEST_MARKER';

async function scenarioN() {
  const S = 'N (iPhone: Стерти все → перезапуск)';
  const win = await makeWin('n', true, nativePreload);
  const own = () => [...NP.keys()].filter(k => k.indexOf('flowapp_') === 0);
  const inPrefs = () => [...NP.values()].some(v => v.indexOf(MARK) >= 0);
  const inLocal = s => Object.keys(s).some(k => String(s[k]).indexOf(MARK) >= 0);
  await seed(win, POSTMIG);
  await start(win);   // nativeBoot засіває Preferences тим, що лежить локально
  // запис людини: місія в цілях (через сам застосунок → localStorage + Preferences)
  await js(win, '(async()=>{ goalsData.mission=' + JSON.stringify(MARK) + '; saveGoals(); await new Promise(r=>setTimeout(r,1200)); return 1; })()');
  const native = await js(win, '!!window.FLOW_NATIVE');
  if (!native || !inPrefs()) { bad(S, 'сценарій не відтворено: FLOW_NATIVE=' + native + ', маркер у Preferences=' + inPrefs()); win.destroy(); return; }
  // 1) страховка жива: iOS вичистив localStorage — звичайний старт піднімає все з Preferences
  await seed(win, {});
  await start(win);
  const s1 = await snap(win);
  if (!inLocal(s1)) bad(S, 'страховку зламано: після чистки localStorage дані не повернулись з Preferences');
  if (!(dataOf(s1, 'folders_cfg') || {}).f_fin) bad(S, 'страховку зламано: папка f_fin не повернулась з Preferences');
  // 2) «Стерти все» (бекап уже «збережено») → застосунок сам перезапускається
  let atReload = null;
  const reloaded = new Promise(r => {
    win.webContents.once('did-start-loading', () => { atReload = own(); });
    win.webContents.once('did-finish-load', () => r(true));
    setTimeout(() => r(false), 15000);
  });
  const ret = await js(win, 'window.flowFactoryReset({wipeCloud:false, backupConfirmed:true})');
  if (!ret || !ret.ok) bad(S, 'скидання не пройшло: ' + JSON.stringify(ret));
  if (!(await reloaded)) bad(S, 'після скидання застосунок не перезапустився');
  if (atReload && atReload.length) bad(S, 'перезапуск почався, а в Preferences ще лежить: ' + atReload.join(', '));
  await sleep(WAIT);
  const s2 = await snap(win);
  if (inLocal(s2)) bad(S, 'після скидання маркер повернувся в localStorage');
  if (inPrefs()) bad(S, 'після скидання маркер лишився в Preferences');
  if ((dataOf(s2, 'folders_cfg') || {}).f_fin || s2.flowapp_fin_projects || NP.has('flowapp_fin_projects')) bad(S, 'після скидання повернулись старі дані (f_fin / fin_projects)');
  if (s2.__flow_wipe_np__) bad(S, 'мітку скидання не знято на першому старті');
  // 3) ще один звичайний перезапуск: стерте не воскресає і далі
  await start(win);
  const s3 = await snap(win);
  if (inLocal(s3) || inPrefs()) bad(S, 'другий перезапуск повернув стерте');
  console.log(S + ': до скидання в Preferences маркер є · на момент перезапуску flowapp_ у Preferences: ' + (atReload ? atReload.length : '?') +
    ' · після: маркер у localStorage=' + inLocal(s2) + ', у Preferences=' + inPrefs() + ' · ключів Preferences після: ' + own().length);
  win.destroy();
}

async function scenarioSilent(name, S, seedData, revive) {
  const win = await makeWin(name, true);
  await seed(win, seedData);
  const before = await snap(win);
  await win.loadFile(target);
  // supabase-js кілька разів повторює запит, тож «хмара не відповіла» стає відомо не одразу
  for (let i = 0; i < 30; i++) { if (await js(win, 'window.__sbCloudOk===false')) break; await sleep(1000); }
  // ще один load() уже при відомо мовчазній хмарі — так буває при фокусі чи кроці раз на 2 хв;
  // чекаємо його до кінця (точкові запити теж повторюються)
  await js(win, '(async()=>{ if(typeof window.__load==="function") await window.__load().catch(()=>{}); })()');
  await sleep(1500);
  const st = await js(win, '({user:!!(window.sbUser&&window.sbUser()), cloudOk:window.__sbCloudOk, ready:window.__sbReady, rep:window.__migReport||null})');
  if (!st.user) bad(S, 'сценарій не відтворено: сесію не підхоплено');
  if (st.cloudOk !== false) bad(S, 'сценарій не відтворено: хмара не «мовчить» (__sbCloudOk=' + st.cloudOk + ')');
  const after = await snap(win);
  const d = diff(before, after).filter(isStore);
  if (d.length) bad(S, 'записано у сховище: ' + d.join(', '));
  console.log(S + ': сесія=' + st.user + ' хмара=' + st.cloudOk + ' · звіт =', JSON.stringify(st.rep), '· записів:', d.length);
  if (revive) {
    // «хмара ожила»: довіра зʼявилась — відкладені міграції мусять доїхати самі
    // (через подію 'flowsbready' → load()), без перезапуску застосунку
    await js(win, 'window.sbDataTrusted=()=>true; document.dispatchEvent(new CustomEvent("flowsbready")); 1');
    let rep = null;
    for (let i = 0; i < 40; i++) { rep = await js(win, 'window.__migReport||null'); if (rep && rep.trusted) break; await sleep(1000); }
    await sleep(1500);
    const s2 = await snap(win);
    const miss = FLAGS.filter(f => !s2[f]);
    if (!rep || !rep.trusted) bad(S, 'після відновлення довіри міграції так і не запустились');
    else if (miss.length) bad(S, 'після відновлення довіри не виставлено: ' + miss.join(', '));
    if ((dataOf(s2, 'folders_cfg') || {}).f_inbox) bad(S, 'після відновлення довіри папка f_inbox лишилась');
    console.log(S + ' → довіра відновилась: звіт =', JSON.stringify(rep && { trusted: rep.trusted, ran: rep.ran.length, failed: rep.failed }));
  }
  win.destroy();
}

// ── ПІДСТАВНА ХМАРА (сценарії R) ──
// Замість мережі — фальшивий window.supabase, який preload кладе ДО скриптів сторінки:
// loadSupabaseLib (02-storage.js) бере готовий window.supabase і бібліотеку не вантажить.
// Уміє рівно те, що кличе 02-storage.js: from('user_data').select/eq/not/like/in/order/range/
// maybeSingle/upsert/delete і auth.getSession/onAuthStateChange/signOut/setSession.
// Стан хмари живе тут, у головному процесі (переживає перезапуск сторінки), а кожен upsert
// лягає в журнал writes — так видно, ЩО саме застосунок сам відправив у хмару.
const CLOUDS = {};     // назва → { rows:{key:{value,updated_at}}, writes:[], sessionDelay, offline }
const CLOUD_OF = {};   // id webContents → назва хмари
const CLOUD_USER = { id: '00000000-0000-4000-8000-0000000000c1', email: 'sync@example.test' };
const likeRe = p => new RegExp('^' + String(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$');
function cloudQuery(c, st) {
  if (c.offline) return { data: null, error: { message: 'хмара мовчить (тест)' } };
  const match = key => st.filters.every(([op, col, v]) => {
    if (col !== 'key') return true;            // user_id — акаунт у тесті один
    if (op === 'eq') return key === v;
    if (op === 'in') return v.includes(key);
    if (op === 'like') return likeRe(v).test(key);
    if (op === 'notlike') return !likeRe(v).test(key);
    return true;
  });
  if (st.op === 'upsert') {
    st.rows.forEach(r => { c.rows[r.key] = { value: r.value, updated_at: r.updated_at };
      c.writes.push({ key: r.key, value: r.value, at: r.updated_at }); });
    return { data: null, error: null };
  }
  if (st.op === 'delete') { Object.keys(c.rows).filter(match).forEach(k => { delete c.rows[k]; }); return { data: null, error: null }; }
  if (st.op === 'update') {
    // умовний запис (звірка перед записом, S2): лише рядки, що пройшли фільтр ключа І eq updated_at
    const ua = st.filters.find(f => f[0] === 'eq' && f[1] === 'updated_at');
    const hit = Object.keys(c.rows).filter(match).filter(k => !ua || c.rows[k].updated_at === ua[2]);
    hit.forEach(k => { c.rows[k] = { value: st.vals.value, updated_at: st.vals.updated_at };
      c.writes.push({ key: k, value: st.vals.value, at: st.vals.updated_at }); });
    if (!st.cols) return { data: null, error: null };
    const cols = String(st.cols).split(',').map(s => s.trim()).filter(Boolean);
    return { data: hit.map(k => Object.fromEntries(cols.map(x => [x, x === 'key' ? k : c.rows[k][x]]))), error: null };
  }
  const cols = String(st.cols || '').split(',').map(s => s.trim()).filter(Boolean);
  const out = Object.keys(c.rows).filter(match).sort().map(k => {
    const r = { key: k, value: c.rows[k].value, updated_at: c.rows[k].updated_at }, o = {};
    cols.forEach(x => { o[x] = r[x]; }); return o;
  });
  if (st.single) return { data: out[0] || null, error: null };
  if (st.range) return { data: out.slice(st.range[0], st.range[1] + 1), error: null };
  return { data: out, error: null };
}
ipcMain.on('fc', (e, op, arg) => {
  const c = CLOUDS[CLOUD_OF[e.sender.id]];
  if (!c) { e.returnValue = op === 'cfg' ? null : { data: null, error: { message: 'нема хмари' } }; return; }
  if (op === 'cfg') { e.returnValue = { sessionDelay: c.sessionDelay || 30, user: CLOUD_USER }; return; }
  e.returnValue = cloudQuery(c, arg);
});
const cloudPreload = path.join(os.tmpdir(), 'flow-mig-cloud-' + process.pid + '.js');
fs.writeFileSync(cloudPreload, `const { ipcRenderer } = require('electron');
const call = (op, a) => ipcRenderer.sendSync('fc', op, a);
const cfg = call('cfg');
const wait = ms => new Promise(r => setTimeout(r, ms));
function qb(){
  const st = { op:'select', cols:'', filters:[], single:false, range:null, rows:null };
  const b = {
    select(c){ if(st.op==='select'||st.op==='update') st.cols=c; return b; },
    eq(c,v){ st.filters.push(['eq',c,v]); return b; },
    not(c,o,v){ st.filters.push(['not'+o,c,v]); return b; },
    like(c,v){ st.filters.push(['like',c,v]); return b; },
    in(c,v){ st.filters.push(['in',c,[].concat(v)]); return b; },
    order(){ return b; },
    range(a,z){ st.range=[a,z]; return b; },
    maybeSingle(){ st.single=true; return b; },
    upsert(rows){ st.op='upsert'; st.rows=JSON.parse(JSON.stringify([].concat(rows))); return b; },
    update(vals){ st.op='update'; st.vals=JSON.parse(JSON.stringify(vals)); return b; },
    delete(){ st.op='delete'; return b; },
    then(ok, no){ return wait(20).then(()=>call('q', st)).then(ok, no); }
  };
  return b;
}
if(cfg){
  const session = () => ({ access_token:'test.access.token', user: cfg.user });
  window.supabase = { createClient: () => ({
    from: () => qb(),
    auth: {
      getSession: () => wait(cfg.sessionDelay).then(() => ({ data:{ session: session() } })),
      onAuthStateChange: () => ({ data:{ subscription:{ unsubscribe(){} } } }),
      signOut: async () => ({ error:null }),
      setSession: async () => ({ data:{ session: session() }, error:null })
    } }) };
}`);
async function makeCloudWin(name, cloud) {
  const part = 'mig-' + name + '-' + process.pid;
  const ses = session.fromPartition(part);
  ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (_d, cb) => cb({ cancel: true }));
  // contextIsolation:false — підставний window.supabase з preload має бути видно сторінці
  const win = new BrowserWindow({ show: false, width: 375, height: 812,
    webPreferences: { partition: part, contextIsolation: false, sandbox: false, preload: cloudPreload } });
  CLOUDS[name] = Object.assign({ rows: {}, writes: [], sessionDelay: 30, offline: false }, cloud || {});
  CLOUD_OF[win.webContents.id] = name;
  win.webContents.on('console-message', (e) => {
    if (e.level === 'error' && !/Failed to load resource|net::ERR_|fetch|NetworkError|supabase|ServiceWorker|sw\.js/i.test(e.message))
      errors.push(name + ': ' + e.message.slice(0, 200));
  });
  return win;
}
// локальна копія {_v,d} → рядок хмари (як sbToCloud у 02-storage.js); службові flowapp___* не їдуть
function cloudRowsFrom(seedObj, ts) {
  const rows = {};
  Object.keys(seedObj).forEach(k => {
    if (k.indexOf('flowapp_') !== 0 || k.indexOf('flowapp___') === 0) return;
    let d; try { d = JSON.parse(seedObj[k]).d; } catch (_) { return; }
    let v; try { v = JSON.parse(d); if (typeof v === 'string') v = d; } catch (_) { v = d; }
    rows[k.slice(8)] = { value: v, updated_at: new Date(ts).toISOString() };
  });
  return rows;
}
const cloudVal = (name, key) => { const r = CLOUDS[name].rows[key]; return r ? JSON.stringify(r.value) : ''; };
const ymdLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

/* R1 · NEW-1: нагадування планера в load() не пишуть стару памʼять поверх свіжої хмари
   і не показуються вдруге. Блок планера «Дзвінок» настав, а телефон (інший пристрій)
   щоразу присилає goals_data, де в блоку нема прапорця remindFired. Досі load() перевіряв
   нагадування ДО того, як прочитаний goals_data лягав у памʼять: ставив прапорець у старій
   памʼяті й saveGoals() відправляв її в хмару — справа з телефона зникала, нагадування
   вискакувало ще раз. */
async function scenarioR1() {
  const S = 'R1 (нагадування планера проти новішої хмари)';
  const today = ymdLocal(new Date());
  const goals = { goals: [], mission: '', planner: { scope: 'week', tasks: [{ id: 't_old', t: 'стара справа' }], blocks: [],
    blocksByDay: { [today]: [{ id: 'blk1', t: 'Дзвінок', h: 10, remindAt: new Date(Date.now() - 2 * 3600e3).toISOString() }] } } };
  const local = Object.assign({}, POSTMIG, { flowapp_goals_data: W(goals) });
  const win = await makeCloudWin('r1', { rows: cloudRowsFrom(local, T0) });
  await seed(win, local);
  await start(win);
  // показані нагадування рахуємо самі (і шторок не відкриваємо)
  await js(win, 'window.__alerts=[]; window.flowAlert=function(m){ window.__alerts.push(String(m)); }; 1');
  const C = CLOUDS.r1;
  // телефон двічі присилає новіший goals_data: блок без прапорця + своя нова справа
  for (const tid of ['t_phone1', 't_phone2']) {
    const g = JSON.parse(JSON.stringify(C.rows.goals_data.value));
    (g.planner.blocksByDay[today] || []).forEach(b => { delete b.remindFired; });
    g.planner.tasks.push({ id: tid, t: 'з телефона' });
    C.rows.goals_data = { value: g, updated_at: new Date(Date.now() + 1000).toISOString() };
    C.writes = [];
    await sleep(1100);   // мітка «з телефона» вже в минулому — як у справжній хмарі
    await js(win, '(async()=>{ await window.sbPullAndLoad(); return 1; })()');
    await sleep(1500);   // черга відправки — 500 мс
    const stale = C.writes.filter(w => w.key === 'goals_data' && JSON.stringify(w.value).indexOf(tid) < 0);
    if (stale.length) bad(S, 'після зміни з телефона (' + tid + ') у хмару сам пішов goals_data без неї — справу з телефона затерто');
    if (cloudVal('r1', 'goals_data').indexOf(tid) < 0) bad(S, 'у хмарі зникла справа ' + tid);
  }
  const mem = await js(win, 'JSON.stringify(goalsData.planner.tasks.map(t=>t.id))');
  if (mem.indexOf('t_phone2') < 0) bad(S, 'у памʼяті нема справи з телефона: ' + mem);
  const again = await js(win, 'window.__alerts.filter(m=>m.indexOf("Дзвінок")>=0).length');
  if (again) bad(S, 'нагадування «Дзвінок» показано ще раз (' + again + ') після оновлення з хмари');
  console.log(S + ': повторних показів ' + again + ' · справи в памʼяті ' + mem);
  win.destroy();
}

/* R2 · NEW-2: автозапис до перевірки сесії не робить стару локальну копію «новішою» за хмару.
   Учорашнє нагадування задачі настало, поки застосунок був закритий. На старті перший load()
   іде раніше, ніж supabase-js підтвердив сесію (тут — затримка 2 с), і checkDueReminders
   ставить прапорець і зберігає дошку. Досі цей автозапис отримував мітку «зараз»: після входу
   стара дошка вважалась новішою за хмару, ранкова нотатка з ноута не показувалась, а перша ж
   ручна правка відправляла стару дошку в хмару. */
async function scenarioR2() {
  const S = 'R2 (автозапис до сесії проти новішої хмари)';
  const task = { id: 'tk1', type: 'task', title: 'Податки', text: '', due: '', done: false, prio: 'none',
    remindAt: new Date(Date.now() - 12 * 3600e3).toISOString() };
  const local = Object.assign({}, POSTMIG, { flowapp_board: W({ f_fin: [task] }) });
  const rows = cloudRowsFrom(local, T0);
  // ноут уранці дописав нотатку — у хмарі дошка новіша за локальну
  rows.board = { value: { f_fin: [task, { id: 'n_laptop', type: 'note', text: 'з ноута', title: '' }] },
    updated_at: new Date(Date.now() - 3600e3).toISOString() };
  const win = await makeCloudWin('r2', { rows, sessionDelay: 2000 });
  await seed(win, local);
  await start(win);
  const st = await js(win, '({user:!!(window.sbUser&&window.sbUser()), ok:window.__sbCloudOk})');
  if (!st.user || st.ok !== true) bad(S, 'сценарій не відтворено: сесія=' + st.user + ', хмара=' + st.ok);
  const mem = await js(win, 'JSON.stringify(boards.f_fin||[])');
  if (mem.indexOf('n_laptop') < 0) bad(S, 'після входу на екрані стара дошка — нотатки з ноута нема');
  // автоправка не губиться: прапорець ставиться вже на свіжих даних і доходить у хмару
  // (інакше нагадування вискакувало б на кожному старті)
  if (!/"id":"tk1"[^}]*"remindFired":true/.test(cloudVal('r2', 'board'))) bad(S, 'прапорець нагадування tk1 не дійшов у хмару');
  // людина щось править — уся дошка йде в хмару
  CLOUDS.r2.writes = [];
  await js(win, 'saveBoard(); 1');
  await sleep(1500);
  if (cloudVal('r2', 'board').indexOf('n_laptop') < 0) bad(S, 'перша ручна правка затерла в хмарі нотатку з ноута');
  console.log(S + ': нотатка з ноута в памʼяті=' + (mem.indexOf('n_laptop') >= 0) + ' · у хмарі після правки=' + (cloudVal('r2', 'board').indexOf('n_laptop') >= 0));
  win.destroy();
}

/* R3 · SYNC-A4: свіже з хмари лягає в локальну копію з міткою хмари.
   Ноут бачив новішу дошку з хмари лише в памʼяті, а в localStorage лежала стара. Наступний
   старт без мережі (або перша секунда до сесії) оживляв стару дошку, і перша ж правка
   ставила їй свіжу мітку — після появи мережі вона затирала хмару. Тепер після читання
   копія = хмарне з міткою хмари; а там, де локальна копія новіша, — не чіпаємо. */
async function scenarioR3() {
  const S = 'R3 (свіже з хмари в локальну копію)';
  const at = ts => v => JSON.stringify({ _v: ts, d: JSON.stringify(v) });
  const LOCAL_NEW = Date.now() - 600e3;   // goals_data тут правили 10 хв тому — новіше за хмару
  // F1 (рецензія злиттів 16.10): у резерві звірки 'u' вже лежать три спірні правки людини
  const HELD_U = [1, 2, 3].map(i => 'flowapp___held_keep_' + (T0 + i) + '_board');
  const local = Object.assign({}, POSTMIG, {
    flowapp_board: W({ f_fin: [{ id: 'n_old', type: 'note', text: 'стара', title: '' }] }),
    flowapp_goals_data: at(LOCAL_NEW)({ goals: [], mission: 'локальна місія', planner: { tasks: [], blocks: [] } }),
    flowapp_envelopes: W([{ id: 'e_loc', name: 'Мрія', ops: [] }]),
    flowapp_wishes_board: W([{ id: 'w_loc', cap: 'мрія' }]),
    // F1: місцева копія >1 МБ — у резерв не влізе
    flowapp_debts: W([{ id: 'd_big', name: 'Петро', amount: 100, date: '2026-08-01', note: 'x'.repeat(1100000) }]),
    /* F4 (рецензія 9da3b34): новий iPhone гостем — заводські папки лягли з міткою 0 (SYNC-1).
       Копія Є (has), але мітка 0: після входу її треба освіжити хмарним, а не пропускати. */
    flowapp_folders_cfg: JSON.stringify({ _v: 0, d: JSON.stringify({ work: { c: '#6a7dff', emoji: '💼', name: 'Робота' } }) }),
    flowapp_folders_order: JSON.stringify({ _v: 0, d: JSON.stringify(['work']) }) },
    Object.fromEntries(HELD_U.map(k => [k, JSON.stringify({ at: '2026-10-15T00:00:00Z', key: 'board', value: '{"u":1}' })])));
  const rows = cloudRowsFrom(local, T0);
  // F4: ключ, якого на цьому пристрої нема, — хмарна копія не має сама лягати в localStorage
  rows.values_state = { value: { f4_only_cloud: 1 }, updated_at: new Date(Date.now() - 3600e3).toISOString() };
  const CLOUD_TS = Date.now() - 3600e3;
  rows.board = { value: { f_fin: [{ id: 'n_old', type: 'note', text: 'стара', title: '' },
    { id: 'n_cloud', type: 'note', text: 'з телефона', title: '' }] }, updated_at: new Date(CLOUD_TS).toISOString() };
  rows.goals_data = { value: { goals: [], mission: 'стара хмарна', planner: { tasks: [], blocks: [] } },
    updated_at: new Date(T0 - 86400000).toISOString() };
  // F4: справжні папки акаунта — у хмарі
  rows.folders_cfg = { value: { f_fin: { custom: true, name: 'Фінанси', emoji: '💰', c: '#22c55e' },
    f_cloud: { custom: true, name: 'З хмари', emoji: '☁️', c: '#5b8def' } }, updated_at: new Date(CLOUD_TS).toISOString() };
  rows.folders_order = { value: ['f_fin', 'f_cloud'], updated_at: new Date(CLOUD_TS).toISOString() };
  // «Почати фінанси з нуля» на телефоні: у хмарі fin_ops — порожній список, новіший за місцевий
  rows.fin_ops = { value: [], updated_at: new Date(CLOUD_TS).toISOString() };
  ['envelopes', 'wishes_board', 'debts'].forEach(k => { rows[k] = { value: [], updated_at: new Date(CLOUD_TS).toISOString() }; });
  const win = await makeCloudWin('r3', { rows });
  await seed(win, local);
  await start(win);
  const s1 = await snap(win);
  let b; try { b = JSON.parse(s1.flowapp_board); } catch (_) { b = {}; }
  const okBoard = b._v === CLOUD_TS && String(b.d).indexOf('n_cloud') >= 0;
  if (!okBoard) bad(S, 'після читання хмари локальна копія дошки стара (мітка ' + b._v + ', хмара ' + CLOUD_TS + ')');
  let g; try { g = JSON.parse(s1.flowapp_goals_data); } catch (_) { g = {}; }
  if (g._v !== LOCAL_NEW || String(g.d).indexOf('локальна місія') < 0) bad(S, 'новішу локальну копію goals_data перебито старим хмарним');
  if (CLOUDS.r3.writes.some(w => w.key === 'board')) bad(S, 'дошка сама поїхала назад у хмару (' + CLOUDS.r3.writes.filter(w => w.key === 'board').length + ')');
  /* Рецензія (2): порожнє з хмари законно лягає поверх (скидання фінансів), але непорожня
     місцева копія не зникає безслідно — лежить у резерві (sbKeepHeld), звідки її можна повернути */
  let fo; try { fo = JSON.parse(s1.flowapp_fin_ops); } catch (_) { fo = {}; }
  if (fo._v !== CLOUD_TS || fo.d !== '[]') bad(S, 'порожній fin_ops з хмари не ліг у локальну копію (скидання фінансів не дійшло): ' + String(s1.flowapp_fin_ops).slice(0, 80));
  const held = Object.keys(s1).filter(k => k.indexOf('flowapp___held_') === 0 && /_fin_ops$/.test(k));
  const heldOk = held.some(k => String(s1[k]).indexOf('o1') >= 0);
  if (!heldOk) bad(S, 'непорожню місцеву fin_ops замінено порожньою з хмари без резерву (sbKeepHeld): ' + (held.join(',') || 'резерву нема'));
  /* F1: порожнє з хмари має свій резерв і не витісняє спірних правок звірки 'u' */
  const lostU = HELD_U.filter(k => !(k in s1));
  if (lostU.length) bad(S, 'порожнє з хмари витіснило з резерву спірні правки звірки \'u\': ' + lostU.length + ' з 3');
  const wipeHeld = Object.keys(s1).filter(k => k.indexOf('flowapp___held_wipe_') === 0);
  // ліміт 6: одне скидання фінансів обнуляє 4 списки — жоден не має витіснятись тим самим скиданням
  if (wipeHeld.length < 1 || wipeHeld.length > 6) bad(S, 'резерв «порожнє з хмари» (flowapp___held_wipe_*) має 1–6 записів, а є ' + wipeHeld.length);
  /* F1: місцева копія не влізла в резерв (>1 МБ) — її не перезаписуємо */
  let db; try { db = JSON.parse(s1.flowapp_debts); } catch (_) { db = {}; }
  const bigKept = db._v === T0 && String(db.d).indexOf('d_big') >= 0;
  if (!bigKept) bad(S, 'місцеву debts (>1 МБ, у резерв не влізла) перезаписано порожньою з хмари: мітка ' + db._v);
  /* F4: ключ, якого локально не було, сам у localStorage не лягає */
  if ('flowapp_values_state' in s1) bad(S, 'новий пристрій поклав у localStorage ключ, якого тут не було (values_state): ' + String(s1.flowapp_values_state).slice(0, 80));
  // наступний старт без мережі — на екрані те, що людина вже бачила, а не тижнева копія
  CLOUDS.r3.offline = true;
  await start(win);
  const mem = await js(win, 'JSON.stringify((boards.f_fin||[]).map(x=>x.id))');
  if (mem.indexOf('n_cloud') < 0) bad(S, 'старт без мережі оживив стару дошку: ' + mem);
  /* F4: копію з міткою 0 після входу освіжено хмарним — офлайн-старт бачить хмарні папки,
     а ручна правка без мережі потім не затирає хмарний folders_cfg заводським */
  let fc; try { fc = JSON.parse(s1.flowapp_folders_cfg); } catch (_) { fc = {}; }
  const fcFresh = fc._v === CLOUD_TS && String(fc.d).indexOf('f_cloud') >= 0;
  if (!fcFresh) bad(S, 'заводська копія folders_cfg (мітка 0) після входу не освіжена хмарним: мітка ' + fc._v);
  const fMem = await js(win, 'JSON.stringify(Object.keys(folders))');
  if (fMem.indexOf('f_cloud') < 0) bad(S, 'старт без мережі показав заводські папки замість хмарних: ' + fMem);
  await js(win, `(()=>{ folders.f_new={ key:'f_new', c:'#5b8def', emoji:'📁', name:'Нова', custom:true, widgets:[] };
    order.push('f_new'); saveFolders(); return 1; })()`);
  await sleep(800);
  CLOUDS.r3.offline = false;
  await js(win, 'window.dispatchEvent(new Event("online")); 1');
  // черга повторює відправку з паузою — чекаємо, доки кошик спорожніє (до 20 с)
  for (let i = 0; i < 40; i++) { if (!(await js(win, "localStorage.getItem('flowapp___sb_outbox')||''")).includes('folders_cfg')) break; await sleep(500); }
  const fCloud = cloudVal('r3', 'folders_cfg');
  if (fCloud.indexOf('f_cloud') < 0) bad(S, 'ручна правка після офлайн-старту затерла хмарні папки: ' + fCloud.slice(0, 120));
  console.log(S + ': копія дошки з міткою хмари=' + okBoard + ' · новіша локальна goals_data ціла=' + (g._v === LOCAL_NEW) + ' · офлайн-старт бачить ' + mem + ' · fin_ops у резерві=' + heldOk +
    ' · резерв \'u\' цілий=' + (HELD_U.length - lostU.length) + '/3 · резерв порожнього=' + wipeHeld.length + ' · debts >1 МБ ціла=' + bigKept +
    ' · values_state не закешовано=' + !('flowapp_values_state' in s1) + ' · folders_cfg з міткою 0 освіжено=' + fcFresh +
    ' · офлайн-папки ' + fMem + ' · хмарні папки після правки цілі=' + (fCloud.indexOf('f_cloud') >= 0) + (fCloud.indexOf('f_new') >= 0 ? ' (+f_new)' : ''));
  win.destroy();
}

/* R4 · SYNC-A3 + NEW-5 + S7: легкі налаштування (prefSet/prefCatchup) після входу читаються з хмари.
   Досі prefCatchup питав сховище один раз — на розборі скриптів, коли сесії ще нема, — і бачив
   лише локальну копію. На телефоні вибрали € і додали тему в папці, на ноуті змінили вигляд
   героя й обкладинку — інший пристрій цього не бачив, а перша ж його правка (перейменувати
   тему, поставити обкладинку іншій папці) відправляла в хмару ВЕСЬ свій старий ключ. */
async function scenarioR4() {
  const S = 'R4 (налаштування з хмари після входу)';
  const pw = (ts, raw) => JSON.stringify({ _v: ts, d: raw });   // як лягає prefSet: сирий рядок у d
  const LOC = { main_cur: 'UAH', spaces_map_v2: JSON.stringify({ f_fin: [{ id: 'main', name: 'Головний' }] }),
    folderopts: JSON.stringify({ size: 'm', sort: 'manual', covers: 1 }), hero_look: JSON.stringify({ mia: { outfit: 'logo' } }),
    flowPgCovers: JSON.stringify({ f_fin: { g: 1 } }),
    // Рецензія (1): тема їде між пристроями, а вкладка Огляду й місце котика — свої для пристрою
    flowtheme: 'dark', hometab: 'chats', pet_pos: JSON.stringify({ x: 10, y: 20 }) };
  const local = Object.assign({}, POSTMIG);
  Object.keys(LOC).forEach(k => { local[k] = LOC[k]; local['flowapp_' + k] = pw(T0, LOC[k]); });
  const rows = cloudRowsFrom(POSTMIG, T0);
  const at = new Date(Date.now() - 3600e3).toISOString();
  const CLOUD = { main_cur: 'EUR',
    spaces_map_v2: { f_fin: [{ id: 'main', name: 'Головний' }, { id: 'ph', name: 'Тема з телефона' }] },
    folderopts: { size: 'l', sort: 'name', covers: 1 }, hero_look: { mia: { outfit: 'hoodie' } },
    flowPgCovers: { f_fin: { g: 2 }, chat_x: { g: 3 } },
    flowtheme: 'studio-light', hometab: 'spheres', pet_pos: { x: 200, y: 300 } };
  Object.keys(CLOUD).forEach(k => { rows[k] = { value: CLOUD[k], updated_at: at }; });
  const win = await makeCloudWin('r4', { rows });
  await seed(win, local);
  await start(win);
  const C = CLOUDS.r4;
  const got = await js(win, `JSON.stringify({ cur: mainCur(), raw: localStorage.getItem('main_cur'),
    sp: (spacesMap.f_fin||[]).map(s=>s.id), fo: folderOpts.size, hero: localStorage.getItem('hero_look'),
    cov: window.__pgCovers && window.__pgCovers.get('f_fin'), caught: !!(window.prefsCaught && window.prefsCaught()),
    theme: localStorage.getItem('flowtheme'), htab: localStorage.getItem('hometab'), pet: localStorage.getItem('pet_pos') })`);
  const g = JSON.parse(got);
  if (g.theme !== 'studio-light') bad(S, 'тема лишилась місцевою: ' + g.theme + ' (у хмарі studio-light)');
  if (g.htab !== 'chats') bad(S, 'вкладку Огляду цього пристрою перебито хмарною: ' + g.htab);
  if (String(g.pet).indexOf('"x":10') < 0) bad(S, 'місце котика цього пристрою перебито хмарним: ' + g.pet);
  if (g.cur !== 'EUR') bad(S, 'головна валюта лишилась місцевою: ' + g.cur + ' (у хмарі EUR)');
  if (g.sp.indexOf('ph') < 0) bad(S, 'тема з телефона не видна: ' + g.sp.join(','));
  if (g.fo !== 'l') bad(S, 'вигляд папок лишився місцевим: ' + g.fo);
  if (String(g.hero).indexOf('hoodie') < 0) bad(S, 'вигляд героя лишився місцевим: ' + g.hero);
  if (!g.cov || g.cov.g !== 2) bad(S, 'обкладинка папки лишилась місцевою: ' + JSON.stringify(g.cov));
  // зарплата Роботи чекає на звірку налаштувань — після load() з хмарою ворота мусять відчинитись
  if (!g.caught) bad(S, 'налаштування не позначено звіреними (prefsCaught) — зарплата Роботи не запишеться');
  // старт сам нічого з цього не відправляє — інакше стара копія лягла б поверх хмари
  const self = C.writes.filter(w => w.key in CLOUD).map(w => w.key);
  if (self.length) bad(S, 'старт сам відправив у хмару: ' + self.join(', '));
  // людина правит інше — у хмару йде ключ уже на основі хмарного
  await js(win, `(()=>{ activeSpaceMap.f_fin='main'; saveSpacesMeta(); window.__pgCovers.set('f_new',{g:0}); return 1; })()`);
  await sleep(1500);
  if (cloudVal('r4', 'spaces_map_v2').indexOf('"ph"') < 0) bad(S, 'правка на цьому пристрої затерла в хмарі тему з телефона');
  if (cloudVal('r4', 'flowPgCovers').indexOf('chat_x') < 0 || cloudVal('r4', 'flowPgCovers').indexOf('"g":2') < 0)
    bad(S, 'нова обкладинка затерла в хмарі обкладинки з іншого пристрою: ' + cloudVal('r4', 'flowPgCovers'));
  // інший пристрій змінив вигляд папок уже після старту — пул («↻», фокус) підхоплює й налаштування
  C.rows.folderopts = { value: { size: 's', sort: 'manual', covers: 1 }, updated_at: new Date(Date.now() + 1000).toISOString() };
  await sleep(1100);
  await js(win, '(async()=>{ await window.sbPullAndLoad(); return 1; })()');
  await sleep(300);
  const fo2 = await js(win, 'folderOpts.size');
  if (fo2 !== 's') bad(S, 'після пулу вигляд папок не оновився: ' + fo2);
  const pet2 = await js(win, "localStorage.getItem('pet_pos')+' '+localStorage.getItem('hometab')");
  if (pet2.indexOf('"x":10') < 0 || pet2.indexOf('chats') < 0) bad(S, 'після пулу котик/вкладка Огляду прийшли з хмари: ' + pet2);
  console.log(S + ': ' + got + ' · після пулу folderopts=' + fo2 + ' · сам відправив: ' + (self.join(',') || '—'));
  win.destroy();
}

/* R5 · Рецензія (3): обкладинки на старті без сесії — злиття, як до латки S7.
   Без сесії prefCatchup бачить лише збережену копію (flowapp_flowPgCovers). Досі (до 14.10)
   її зливали з сирою копією flowPgCovers — сира перемагала; латка S7 почала брати збережене
   цілим, і обкладинки, що жили лише в сирій копії, зникали з екрана. Після входу хмарне,
   як і раніше, береться цілим (R4). */
async function scenarioR5() {
  const S = 'R5 (обкладинки на старті без сесії)';
  const win = await makeWin('r5', true);
  await seed(win, Object.assign({}, POSTMIG, {
    flowPgCovers: JSON.stringify({ f_raw: { g: 1 }, f_both: { g: 5 } }),
    flowapp_flowPgCovers: JSON.stringify({ _v: T0, d: JSON.stringify({ f_st: { g: 2 }, f_both: { g: 9 } }) }) }));
  await start(win);
  const got = JSON.parse(await js(win, `JSON.stringify(['f_raw','f_st','f_both'].map(k=>{ const c=window.__pgCovers&&window.__pgCovers.get(k); return c?c.g:null; }))`));
  if (got[0] !== 1) bad(S, 'обкладинка лише з сирої копії зникла: f_raw=' + got[0]);
  if (got[1] !== 2) bad(S, 'обкладинка зі збереженої копії не прийшла: f_st=' + got[1]);
  if (got[2] !== 5) bad(S, 'спірну обкладинку взято не з сирої копії: f_both=' + got[2] + ' (мало бути 5)');
  console.log(S + ': f_raw/f_st/f_both = ' + got.join('/'));
  win.destroy();
  /* F2 (рецензія злиттів 16.10): ПІСЛЯ входу — теж злиття, по id сторінки. Ноут поставив
     обкладинку f_lap, телефон за 2 хв — f_ph (і змінив спільну f_both). Хмарне для того самого
     id перемагає, а сторінки, що є лише тут, не губляться. */
  const S2 = 'R5 (обкладинки після входу — злиттям)';
  const LOCV = JSON.stringify({ f_lap: { g: 1 }, f_both: { g: 5 } });
  const w2 = await makeCloudWin('r5b', { rows: Object.assign(cloudRowsFrom(POSTMIG, T0), {
    flowPgCovers: { value: { f_ph: { g: 3 }, f_both: { g: 7 } }, updated_at: new Date(Date.now() - 60e3).toISOString() } }) });
  await seed(w2, Object.assign({}, POSTMIG, { flowPgCovers: LOCV,
    flowapp_flowPgCovers: JSON.stringify({ _v: Date.now() - 180e3, d: LOCV }) }));
  await start(w2);
  const got2 = JSON.parse(await js(w2, `JSON.stringify(['f_lap','f_ph','f_both'].map(k=>{ const c=window.__pgCovers&&window.__pgCovers.get(k); return c?c.g:null; }))`));
  if (got2[0] !== 1) bad(S2, 'після входу зникла обкладинка, що є лише на цьому пристрої: f_lap=' + got2[0]);
  if (got2[1] !== 3) bad(S2, 'обкладинка з іншого пристрою не прийшла: f_ph=' + got2[1]);
  if (got2[2] !== 7) bad(S2, 'для тієї самої сторінки перемогло не хмарне: f_both=' + got2[2] + ' (мало бути 7)');
  console.log(S2 + ': f_lap/f_ph/f_both = ' + got2.join('/'));
  w2.destroy();
}

const ONLY = String(process.env.MIG_ONLY || '').split(',').map(s => s.trim()).filter(Boolean);
app.whenReady().then(async () => {
  const timer = setTimeout(() => { console.log('❌ тайм-аут 180 с'); app.exit(2); }, 180000);
  // сценарії незалежні (кожен у своєму розділі памʼяті) — ганяємо паралельно, щоб вкластись у час
  const guard = (S, p) => p.catch(e => bad(S, 'виняток: ' + (e && e.stack || e)));
  const all = {
    A: () => scenarioA(),
    P: () => scenarioP(),
    N: () => scenarioN(),
    D: () => scenarioSilent('d', 'D (проєкти, хмара мовчить)', Object.assign({ [SB_TOKEN_KEY]: fakeSession() }, POSTMIG)),
    B: () => scenarioSilent('b', 'B (новий пристрій, хмара мовчить)', { [SB_TOKEN_KEY]: fakeSession() }),
    // «старий» пристрій уже пройшов перехід теми 01.09 — вона поза реєстром (див. 05-spaces.js)
    C: () => scenarioSilent('c', 'C (дані є, хмара мовчить)',
      Object.assign({ [SB_TOKEN_KEY]: fakeSession(), flowtheme: 'desk-dark', theme_flat_default_v1: '1' }, LEGACY), true),
    R1: () => scenarioR1(),
    R2: () => scenarioR2(),
    R3: () => scenarioR3(),
    R4: () => scenarioR4(),
    R5: () => scenarioR5(),
  };
  await Promise.all(Object.keys(all).filter(k => !ONLY.length || ONLY.includes(k)).map(k => guard(k, all[k]())));
  clearTimeout(timer);
  try { fs.unlinkSync(blank); } catch (_) {}
  try { fs.unlinkSync(nativePreload); } catch (_) {}
  try { fs.unlinkSync(cloudPreload); } catch (_) {}
  errors.slice(0, 15).forEach(m => console.log('   ⚠ консоль: ' + m));
  problems.forEach(p => console.log('   ✗ ' + p));
  console.log(problems.length ? '\n❌ Міграції: проблем ' + problems.length : '\n✅ Міграції: чисто');
  app.exit(problems.length ? 1 : 0);
});
