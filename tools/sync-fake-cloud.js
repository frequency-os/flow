// Фейкова хмара Supabase для стенду «два пристрої» (tools/test-sync.js).
// Фейк (fake) — підробка, яка відповідає так само, як справжня хмара, але
// живе тут, у головному процесі Electron, і нікуди в мережу не ходить.
//
// Як вона підміняє справжню: 02-storage.js (loadSupabaseLib) бере бібліотеку
// з window.supabase, якщо та вже є. Preload (текст нижче, PRELOAD) ставить туди
// тонкий будівник запитів ДО старту сторінки. Кожен запит летить сюди через
// ipc (міжпроцесний звʼязок): обидва «телефони» бачать ту саму таблицю.
//
// Що вміє (по пристрою): офлайн, затримка, «заморозка» запиту (hold → застосовується
// лише в момент release, як запит, що дійшов до сервера пізно), зсув годинника.
// Мітка updated_at: 'client' (як шле код застосунку) або 'server' (час сервера).
// Незнайомий метод бібліотеки — помилка СТЕНДУ з ясною причиною, а не тиха зелень.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { ipcMain } = require('electron');

const sleep = ms => new Promise(r => setTimeout(r, ms));
// jsonb у Postgres не зберігає порядок ключів обʼєкта: коротші спершу, далі побайтово
function jsonbOrder(v) {
  if (Array.isArray(v)) return v.map(jsonbOrder);
  if (v && typeof v === 'object') {
    const out = {};
    Object.keys(v).sort((a, b) => (Buffer.byteLength(a) - Buffer.byteLength(b)) || Buffer.compare(Buffer.from(a), Buffer.from(b)))
      .forEach(k => { out[k] = jsonbOrder(v[k]); });
    return out;
  }
  return v;
}
const likeRe = p => new RegExp('^' + String(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 's');

function createCloud(opts) {
  opts = opts || {};
  const DB = new Map();     // uid → Map(key → { value, updated_at, by, n })
  const DEV = new Map();    // webContents.id → пристрій
  const LOG = [];           // журнал усіх запитів (для часової стрічки на провалі)
  const HARNESS = [];       // помилки стенду, які застосунок проковтнув би у своїх try/catch («сценарій/пристрій: що»)
  const MODE = new Map();   // uid → 'client' | 'server' (звідки мітка updated_at)
  const t0 = Date.now();
  const jsonbSort = opts.jsonbOrder !== false;

  const table = uid => { if (!DB.has(uid)) DB.set(uid, new Map()); return DB.get(uid); };
  const keysOf = r => (Array.isArray(r.rows) ? r.rows : r.rows ? [r.rows] : []).map(x => x && x.key)
    .concat(r.f.filter(f => f[0] === 'eq' && f[1] === 'key').map(f => f[2]));
  function log(dev, r, res, extra) {
    LOG.push(Object.assign({ t: Date.now() - t0, scn: dev.scn, dev: dev.name, op: r.op, keys: keysOf(r), res }, extra || {}));
  }
  // для часової стрічки: з якою міткою і яким вмістом пішов запис
  function upInfo(r) {
    if (r.op === 'update') return { ts: r.vals && r.vals.updated_at, vals: ['(умовно) ' + JSON.stringify(r.vals && r.vals.value)], cond: (r.f.find(f => f[0] === 'eq' && f[1] === 'updated_at') || [])[2] };
    if (r.op !== 'upsert') return null;
    const rows = Array.isArray(r.rows) ? r.rows : [r.rows];
    return { ts: rows.map(x => x && x.updated_at)[0], vals: rows.map(x => x && (x.key + ':' + JSON.stringify(x.value))) };
  }
  function match(row, f) {
    const [op, c] = f;
    if (op === 'eq') return row[c] === f[2];
    if (op === 'like') return likeRe(f[2]).test(String(row[c]));
    if (op === 'not') { if (f[2] !== 'like') throw new Error('фейк supabase: not(' + f[2] + ') — допиши tools/sync-fake-cloud.js'); return !likeRe(f[3]).test(String(row[c])); }
    if (op === 'in') return Array.isArray(f[2]) && f[2].includes(row[c]);
    throw new Error('фейк supabase: фільтр ' + op + ' — допиши tools/sync-fake-cloud.js');
  }
  function rowsFor(dev, r) {
    // RLS: фільтр user_id чужого акаунта нічого не повертає
    const uidF = r.f.find(f => f[0] === 'eq' && f[1] === 'user_id');
    if (!uidF || uidF[2] !== dev.uid) return [];
    return [...table(dev.uid).entries()].map(([key, x]) => ({ user_id: dev.uid, key, value: x.value, updated_at: x.updated_at }))
      .filter(row => r.f.every(f => match(row, f)));
  }
  function apply(dev, r) {
    if (r.table !== 'user_data') return { data: null, error: { message: 'фейк: нема таблиці ' + r.table } };
    if (r.op === 'select') {
      let rows = rowsFor(dev, r);
      if (r.order) rows.sort((a, b) => (a[r.order[0]] < b[r.order[0]] ? -1 : a[r.order[0]] > b[r.order[0]] ? 1 : 0) * (r.order[1] ? 1 : -1));
      if (r.range) rows = rows.slice(r.range[0], r.range[1] + 1);
      const cols = (r.cols || '*') === '*' ? null : r.cols.split(',').map(s => s.trim());
      rows = rows.map(row => cols ? Object.fromEntries(cols.map(c => [c, row[c]])) : row);
      rows = JSON.parse(JSON.stringify(rows));
      if (r.single) {
        if (rows.length > 1) return { data: null, error: { code: 'PGRST116', message: 'більше одного рядка' } };
        return { data: rows[0] || null, error: null };
      }
      return { data: rows, error: null };
    }
    if (r.op === 'upsert') {
      const rows = Array.isArray(r.rows) ? r.rows : [r.rows];
      if (rows.some(x => !x || x.user_id !== dev.uid)) return { data: null, error: { code: '42501', message: 'RLS: чужий user_id' } };
      const tb = table(dev.uid);
      rows.forEach(x => {
        const prev = tb.get(x.key);
        const value = jsonbSort ? jsonbOrder(JSON.parse(JSON.stringify(x.value))) : JSON.parse(JSON.stringify(x.value));
        const updated_at = MODE.get(dev.uid) === 'server' ? new Date().toISOString() : x.updated_at;
        tb.set(x.key, { value, updated_at, by: dev.name, n: (prev ? prev.n : 0) + 1 });
      });
      return { data: null, error: null };
    }
    if (r.op === 'update') {
      // умовний запис (звірка перед записом, S2): оновлює лише рядки, що пройшли ВСІ фільтри
      // (зокрема eq updated_at); .select(cols) після update — повернути оновлені рядки
      if (r.vals && r.vals.user_id && r.vals.user_id !== dev.uid) return { data: null, error: { code: '42501', message: 'RLS: чужий user_id' } };
      const tb = table(dev.uid);
      const hit = rowsFor(dev, r);
      const updated_at = MODE.get(dev.uid) === 'server' ? new Date().toISOString() : (r.vals && r.vals.updated_at);
      hit.forEach(row => {
        const prev = tb.get(row.key);
        const value = jsonbSort ? jsonbOrder(JSON.parse(JSON.stringify(r.vals.value))) : JSON.parse(JSON.stringify(r.vals.value));
        tb.set(row.key, { value, updated_at, by: dev.name, n: (prev ? prev.n : 0) + 1 });
      });
      if (!r.cols) return { data: null, error: null };
      const cols = r.cols === '*' ? null : r.cols.split(',').map(s => s.trim());
      const out = hit.map(row => { const x = Object.assign({}, row, { updated_at }); return cols ? Object.fromEntries(cols.map(c => [c, x[c]])) : x; });
      return { data: JSON.parse(JSON.stringify(out)), error: null };
    }
    if (r.op === 'insert') {
      // POST без on_conflict (скринька конектора пише mcp_done уперше): рядок уже є → 23505, як у Postgres
      const x = r.rows;
      if (!x || Array.isArray(x) || x.user_id !== dev.uid) return { data: null, error: { code: '42501', message: 'RLS: чужий user_id' } };
      const tb = table(dev.uid);
      if (tb.has(x.key)) return { data: null, error: { code: '23505', message: 'duplicate key value violates unique constraint' } };
      const value = jsonbSort ? jsonbOrder(JSON.parse(JSON.stringify(x.value))) : JSON.parse(JSON.stringify(x.value));
      const updated_at = MODE.get(dev.uid) === 'server' ? new Date().toISOString() : x.updated_at;
      tb.set(x.key, { value, updated_at, by: dev.name, n: 1 });
      return { data: JSON.parse(JSON.stringify([{ user_id: dev.uid, key: x.key, value, updated_at }])), error: null };
    }
    if (r.op === 'delete') {
      const tb = table(dev.uid);
      rowsFor(dev, r).forEach(row => tb.delete(row.key));
      return { data: null, error: null };
    }
    return { data: null, error: { message: 'фейк: невідома дія ' + r.op } };
  }
  async function handle(dev, r) {
    if (!dev) { HARNESS.push('?/?: запит від незареєстрованого вікна'); return { data: null, error: { message: 'фейк: хто це?' } }; }
    if (dev.offline) {
      await sleep(dev.latency);
      log(dev, r, 'offline', upInfo(r));
      return { data: null, error: { message: 'TypeError: Failed to fetch (тест: офлайн)' } };
    }
    if (dev.hold.includes(r.op)) {
      log(dev, r, 'held', upInfo(r));
      return new Promise(res => dev.held.push({ r, res }));
    }
    await sleep(dev.latency);
    let out;
    try { out = apply(dev, r); } catch (e) { HARNESS.push(dev.scn + '/' + dev.name + ': ' + e.message); out = { data: null, error: { message: e.message } }; }
    log(dev, r, out.error ? 'error' : 'ok', upInfo(r));
    return out;
  }

  ipcMain.on('fsb-cfg', e => {
    const d = DEV.get(e.sender.id);
    e.returnValue = d ? { dev: d.name, uid: d.uid, email: d.email, clock: d.clock } : {};
  });
  ipcMain.on('fsb-clock', (e, off) => { const d = DEV.get(e.sender.id); if (d) d.clock = +off || 0; });
  // сторінка сама «рве мережу» в точно потрібну мить (S10: між спробами звірки перед записом)
  ipcMain.on('fsb-offline', (e, on) => { const d = DEV.get(e.sender.id); if (d) d.offline = !!on; });
  ipcMain.on('fsb-harness', (e, msg) => { const d = DEV.get(e.sender.id); HARNESS.push((d ? d.scn + '/' + d.name : '?') + ': ' + msg); });
  ipcMain.handle('fsb', (e, r) => handle(DEV.get(e.sender.id), r));

  return {
    // зареєструвати вікно як пристрій (до першого завантаження сторінки)
    attach(wcId, o) {
      const d = { name: o.name, scn: o.scn, uid: o.uid, email: o.email || (o.uid + '@sync.test'), clock: +o.clock || 0,
        offline: false, latency: o.latency == null ? 40 : o.latency, hold: [], held: [] };
      DEV.set(wcId, d);
      return d;
    },
    dev(scn, name) { return [...DEV.values()].find(d => d.scn === scn && d.name === name) || null; },
    seed(uid, data, ts) {
      const tb = table(uid);
      const at = new Date(ts || Date.now()).toISOString();
      Object.keys(data).forEach(k => tb.set(k, { value: jsonbSort ? jsonbOrder(data[k]) : data[k], updated_at: at, by: 'seed', n: 1 }));
    },
    get(uid, key) { const x = table(uid).get(key); return x ? JSON.parse(JSON.stringify(x.value)) : undefined; },
    ts(uid, key) { const x = table(uid).get(key); return x ? Date.parse(x.updated_at) : 0; },
    row(uid, key) { const x = table(uid).get(key); return x ? Object.assign({}, x) : null; },
    snapshot(uid) { return JSON.stringify([...table(uid).entries()].sort((a, b) => a[0] < b[0] ? -1 : 1)); },
    offline(d, on) { d.offline = !!on; },
    hold(d, ops) { d.hold = ops.slice(); },
    async release(d) {
      d.hold = [];
      const q = d.held.splice(0);
      for (const h of q) {
        let out; try { out = apply(d, h.r); } catch (e) { HARNESS.push(d.scn + '/' + d.name + ': ' + e.message); out = { data: null, error: { message: e.message } }; }
        log(d, h.r, 'released', upInfo(h.r));
        h.res(out);
      }
      return q.length;
    },
    mode(uid, m) { MODE.set(uid, m === 'server' ? 'server' : 'client'); },
    log(scn) { return LOG.filter(x => !scn || x.scn === scn); },
    harness() { return HARNESS.slice(); },
    t0,
  };
}

// Preload «телефона»: виконується в тому самому світі, що й сторінка
// (contextIsolation:false), до першого скрипта застосунку.
const PRELOAD = `
const { ipcRenderer } = require('electron');
const CFG = ipcRenderer.sendSync('fsb-cfg') || {};
(function(){
  // годинник пристрою: зсув Date.now (від нього всі мітки синку)
  const realNow = Date.now.bind(Date);
  let off = +CFG.clock || 0;
  Date.now = () => realNow() + off;
  window.__testClock = { get: () => off,
    set(ms){ off = +ms || 0; ipcRenderer.send('fsb-clock', off); },
    advance(ms){ off += +ms || 0; ipcRenderer.send('fsb-clock', off); } };
})();
(function(){
  if (!CFG.dev) return;
  const harness = msg => { try { ipcRenderer.send('fsb-harness', msg); } catch (_) {} };
  window.__testOffline = on => ipcRenderer.send('fsb-offline', !!on);
  function Q(table){
    const r = { table, op: null, cols: null, f: [], order: null, range: null, single: false, rows: null, opts: null, vals: null };
    let p = null;
    const api = {
      select(c){ if (!r.op) r.op = 'select'; r.cols = c || '*'; return px; },
      upsert(rows, o){ r.op = 'upsert'; r.rows = rows; r.opts = o || {}; return px; },
      update(vals){ r.op = 'update'; r.vals = vals; return px; },
      delete(){ r.op = 'delete'; return px; },
      eq(c, v){ r.f.push(['eq', c, v]); return px; },
      like(c, v){ r.f.push(['like', c, v]); return px; },
      not(c, op, v){ r.f.push(['not', c, op, v]); return px; },
      in(c, arr){ r.f.push(['in', c, arr]); return px; },
      order(c, o){ r.order = [c, !(o && o.ascending === false)]; return px; },
      range(a, b){ r.range = [a, b]; return px; },
      limit(n){ r.range = [0, Math.max(1, +n || 1) - 1]; return px; },   // читання мітки скидання (02-storage.js, RESET_KEY)
      maybeSingle(){ r.single = true; return px; },
      then(ok, no){ if (!p) p = ipcRenderer.invoke('fsb', JSON.parse(JSON.stringify(r))); return p.then(ok, no); },
      catch(no){ return api.then(undefined, no); },
    };
    const px = new Proxy(api, { get(t, k){
      if (typeof k !== 'string' || k in t) return t[k];
      const msg = 'фейк supabase: нема .' + k + ' — допиши tools/sync-fake-cloud.js';
      harness(msg); throw new Error(msg);
    } });
    return px;
  }
  const session = CFG.uid ? { access_token: 'fake.' + CFG.dev, refresh_token: 'fake', token_type: 'bearer',
    expires_at: Math.floor(Date.now() / 1000) + 86400,
    user: { id: CFG.uid, email: CFG.email, aud: 'authenticated', user_metadata: {} } } : null;
  const auth = {
    getSession: async () => ({ data: { session }, error: null }),
    onAuthStateChange(){ return { data: { subscription: { unsubscribe(){} } } }; },
    signOut: async () => ({ error: null }),
    setSession: async () => ({ data: { session }, error: null }),
    signInWithOAuth: async () => { harness('signInWithOAuth у тесті'); return { error: { message: 'OAuth вимкнено в тесті' } }; },
  };
  window.supabase = { createClient(){ window.__FAKE_SB = true; return { auth, from: Q }; } };

  // Прямі запити REST повз бібліотеку (14.12.2026). Скринька конектора Claude (77-mcp-inbox.js, mcRest)
  // читає й пише user_data через fetch — підміна window.supabase її не бачила, запит ішов на справжню
  // адресу, і T4 зупиняв увесь стенд. Тут той самий запит перекладається у формат фейкової хмари:
  // GET → select, PATCH → умовний update, POST → insert (409, якщо рядок уже є). Решта fetch — як була
  // (її далі скасовує webRequest у test-sync.js). Незнайомий параметр чи метод — помилка СТЕНДУ.
  const REST = '/rest/v1/user_data';
  const realFetch = window.fetch ? window.fetch.bind(window) : null;
  const reply = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body, text: async () => JSON.stringify(body) });
  const bad = msg => { msg = 'фейк REST: ' + msg + ' — допиши tools/sync-fake-cloud.js'; harness(msg); return Promise.reject(new TypeError(msg)); };
  window.fetch = function(url, o){
    const u = String((url && url.url) || url), i = u.indexOf(REST);
    if (i < 0) return realFetch.apply(this, arguments);
    o = o || {};
    const m = String(o.method || 'GET').toUpperCase();
    const r = { table: 'user_data', op: null, cols: null, f: [], order: null, range: null, single: false, rows: null, opts: null, vals: null };
    const qs = u.slice(i + REST.length).replace(/^[?]/, '');
    for (const pair of (qs ? qs.split('&') : [])) {
      const eq = pair.indexOf('=');
      const k = decodeURIComponent(pair.slice(0, eq)), v = decodeURIComponent(pair.slice(eq + 1));
      if (k === 'select') r.cols = v;
      else if (k === 'limit') r.range = [0, Math.max(1, +v || 1) - 1];
      else if (v.indexOf('eq.') === 0) r.f.push(['eq', k, v.slice(3)]);
      else return bad('параметр ' + k + '=' + v);
    }
    let body = null;
    try { body = o.body ? JSON.parse(o.body) : null; } catch (_) { return bad('тіло запиту не JSON'); }
    if (m === 'GET') { r.op = 'select'; r.cols = r.cols || '*'; }
    else if (m === 'PATCH') { r.op = 'update'; r.vals = body; r.cols = '*'; }
    else if (m === 'POST') { r.op = 'insert'; r.rows = body; }
    else return bad('метод ' + m);
    return ipcRenderer.invoke('fsb', JSON.parse(JSON.stringify(r))).then(out => {
      if (out && out.error) {
        if (String(out.error.message || '').indexOf('Failed to fetch') >= 0) throw new TypeError(out.error.message);
        return reply(out.error.code === '23505' ? 409 : out.error.code === '42501' ? 403 : 400, { message: out.error.message });
      }
      return reply(m === 'POST' ? 201 : 200, (out && out.data) || []);
    });
  };
})();
`;

function writePreload() {
  const f = path.join(os.tmpdir(), 'flow-sync-preload-' + process.pid + '.js');
  fs.writeFileSync(f, PRELOAD);
  return f;
}

module.exports = { createCloud, writePreload };
