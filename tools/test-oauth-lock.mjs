#!/usr/bin/env node
// Жива проба ЗАМКА для сторонніх застосунків (tools/sql/02-oauth-lock.sql).
// Отримує СПРАВЖНІЙ пропуск стороннього застосунку від імені тестового акаунта
// і пробує ним усе заборонене: читати щоденник, додавати, міняти, стирати,
// міняти сам акаунт. Має вдатись лише одне — ЧИТАТИ свої розділи (з 05.12.2026 — разом із фото).
// Наприкінці пропускає той самий пропуск через воркер-конектор
// (worker/frequency-mcp-worker.js), запущений тут-таки, без Cloudflare.
//
// Запуск: node tools/test-oauth-lock.mjs <client_id>
//   client_id — номер пробного застосунку з панелі Supabase
//   (Authentication → OAuth Apps; «Public Client» увімкнено, адреса повернення
//   http://127.0.0.1:8976/callback). Можна записати його й у
//   tools/bin/rls-test.env рядком OAUTH_CLIENT_ID=…
// Код 0 — замок тримає; 1 — є діра або проба зламалась.
//
// Працює лише з тестовими акаунтами з tools/bin/rls-test.env (ті самі, що в
// test-rls.mjs). Пише лише рядки oauth_test:… (і тимчасовий goals_data, якщо
// його в тестового акаунта нема) і сам їх прибирає. Згоду застосунку наприкінці
// відкликає. Паролі й пропуски ніколи не друкуються — лише назви полів.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { createHash, randomBytes } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const storage = readFileSync(join(ROOT, 'src/scripts/core/02-storage.js'), 'utf8');
const SB_URL = (storage.match(/const SB_URL = '([^']+)'/) || [])[1];
const SB_KEY = (storage.match(/const SB_KEY = '([^']+)'/) || [])[1];
if (!SB_URL || !SB_KEY) { console.log('❌ не знайшов SB_URL/SB_KEY у 02-storage.js'); process.exit(1); }

const envFile = join(ROOT, 'tools/bin/rls-test.env');
const env = {};
if (existsSync(envFile)) {
  for (const ln of readFileSync(envFile, 'utf8').split('\n')) {
    const m = ln.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2];
  }
}
const need = ['RLS_A_EMAIL', 'RLS_A_PASS', 'RLS_B_EMAIL', 'RLS_B_PASS'].filter(k => !env[k]);
if (need.length) { console.log(`❌ у tools/bin/rls-test.env бракує: ${need.join(', ')}`); process.exit(1); }
const CLIENT = process.argv[2] || env.OAUTH_CLIENT_ID;
if (!/^[0-9a-f-]{36}$/i.test(CLIENT || '')) { console.log('❌ дай номер пробного застосунку: node tools/test-oauth-lock.mjs <client_id>'); process.exit(1); }
const BACK = 'http://127.0.0.1:8976/callback';   // туди ніхто не ходить: код беремо з адреси самі

let pass = 0, fail = 0;
const check = (name, ok, extra = '') => { ok ? pass++ : fail++; console.log(`${ok ? '✅' : '❌'} ${name}${!ok && extra ? ' — ' + extra : ''}`); };
const info = (text) => console.log('ℹ️  ' + text);
const enc = encodeURIComponent;
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const claimsOf = (jwt) => { try { return JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString('utf8')); } catch (_) { return {}; } };
const short = (v) => JSON.stringify(v ?? null).slice(0, 200);

async function call(url, { method = 'GET', token, body, form, manual } = {}) {
  const headers = { apikey: SB_KEY };
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) { headers['Content-Type'] = 'application/x-www-form-urlencoded'; payload = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const r = await fetch(url, { method, headers, body: payload, redirect: manual ? 'manual' : 'follow' });
  const text = await r.text();
  let data = null; try { data = JSON.parse(text); } catch (_) {}
  return { status: r.status, ok: r.ok, data, location: r.headers.get('location') };
}
async function signIn(email, password) {
  const r = await call(`${SB_URL}/auth/v1/token?grant_type=password`, { method: 'POST', body: { email, password } });
  if (!r.ok || !r.data?.access_token) throw new Error(`вхід ${email.split('@')[0]}@… не вдався: ${r.status}`);
  return { token: r.data.access_token, id: r.data.user.id, email };
}
async function rest(token, method, query, body, prefer = 'return=representation') {
  const headers = { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: prefer };
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(`${SB_URL}/rest/v1/user_data${query}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  let data = null; try { data = JSON.parse(text); } catch (_) {}
  return { status: r.status, ok: r.ok, data, rows: Array.isArray(data) ? data : [] };
}
const denied = (res) => !res.ok || res.rows.length === 0;

// ── Згода й пропуск: ті самі кроки, що робить Claude разом зі сторінкою згоди ──
// Просимо рівно те, що просить справжній Claude (видно в журналі Supabase): email і offline_access.
async function authorize(scope = 'email offline_access') {
  const verifier = b64u(randomBytes(32));
  const challenge = b64u(createHash('sha256').update(verifier).digest());
  const q = new URLSearchParams({ response_type: 'code', client_id: CLIENT, redirect_uri: BACK, scope,
    state: b64u(randomBytes(8)), code_challenge: challenge, code_challenge_method: 'S256' });
  const r = await call(`${SB_URL}/auth/v1/oauth/authorize?${q}`, { manual: true });
  let id = null;
  try { id = new URL(r.location).searchParams.get('authorization_id'); } catch (_) {}
  return { verifier, consentUrl: r.location, id, status: r.status, data: r.data };
}
async function tokenFor(userToken, scope) {
  const a = await authorize(scope);
  if (!a.id) throw new Error(`хмара не дала номер запиту: ${a.status} ${short(a.data)} ${a.consentUrl || ''}`);
  const details = await call(`${SB_URL}/auth/v1/oauth/authorizations/${a.id}`, { token: userToken });
  if (!details.ok) throw new Error(`деталі запиту: ${details.status} ${short(details.data)}`);
  let back = details.data?.redirect_url;   // уже дозволяли раніше — адреса приходить одразу
  if (!back) {
    const yes = await call(`${SB_URL}/auth/v1/oauth/authorizations/${a.id}/consent`, { method: 'POST', token: userToken, body: { action: 'approve' } });
    if (!yes.ok || !yes.data?.redirect_url) throw new Error(`згода: ${yes.status} ${short(yes.data)}`);
    back = yes.data.redirect_url;
  }
  const code = new URL(back).searchParams.get('code');
  const t = await call(`${SB_URL}/auth/v1/oauth/token`, { method: 'POST',
    form: { grant_type: 'authorization_code', code, redirect_uri: BACK, client_id: CLIENT, code_verifier: a.verifier } });
  if (!t.ok || !t.data?.access_token) throw new Error(`обмін коду на пропуск: ${t.status} ${short(t.data)}`);
  return { access: t.data.access_token, refresh: t.data.refresh_token, idToken: t.data.id_token, tokenFields: Object.keys(t.data).sort(),
    details: details.data, consentUrl: a.consentUrl, backUrl: back };
}

// KEY — фото-рядок ('photo:…'), OPEN — звичайний розділ із картинкою всередині. З 05.12.2026
// стороннім застосункам відкрито читання ВСЬОГО свого, тож обидва читати МОЖНА, а змінити — ні.
// OPEN без двокрапки: воркер-конектор пускає в назві розділу лише прості символи.
const PNG1 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const KEY = `photo:oauth_test_${Date.now().toString(36)}`;
const OPEN = `oauth_test_${Date.now().toString(36)}`;
let A, B, madeGoals = false, madeInbox = false, O = null;
try {
  A = await signIn(env.RLS_A_EMAIL, env.RLS_A_PASS);
  B = await signIn(env.RLS_B_EMAIL, env.RLS_B_PASS);
} catch (e) { console.log('❌ ' + e.message); process.exit(1); }
const mine = `?user_id=eq.${A.id}`;

try {
  console.log('── Підготовка (звичайний вхід тестового акаунта A) ──');
  const w = await rest(A.token, 'POST', '', { user_id: A.id, key: KEY, value: { secret: 'щоденник A' }, updated_at: new Date().toISOString() });
  check('застосунок пише як раніше: A додає фото-рядок', w.ok && w.rows.length === 1, `${w.status} ${short(w.data)}`);
  const wo = await rest(A.token, 'POST', '', { user_id: A.id, key: OPEN, value: { note: 'папка A', img: 'data:image/png;base64,' + PNG1 }, updated_at: new Date().toISOString() });
  check('A додає звичайний (відкритий) розділ', wo.ok && wo.rows.length === 1, `${wo.status} ${short(wo.data)}`);
  let goals = (await rest(A.token, 'GET', mine + '&key=eq.goals_data&select=value')).rows[0];
  if (!goals) {
    const g = await rest(A.token, 'POST', '', { user_id: A.id, key: 'goals_data', value: { probe: 'цілі A' }, updated_at: new Date().toISOString() });
    madeGoals = g.ok; goals = g.rows[0];
  }
  check('у A є розділ goals_data (свій або тимчасовий для проби)', !!goals);
  const goalsBefore = JSON.stringify((await rest(A.token, 'GET', mine + '&key=eq.goals_data&select=value')).rows[0]?.value);
  await rest(B.token, 'POST', '', { user_id: B.id, key: KEY, value: { secret: 'щоденник B' }, updated_at: new Date().toISOString() });

  console.log('\n── Справжній пропуск стороннього застосунку ──');
  O = await tokenFor(A.token);
  const c = claimsOf(O.access);
  info('сторінка згоди, куди веде хмара: ' + String(O.consentUrl).replace(/authorization_id=[^&]+/, 'authorization_id=…'));
  info('застосунок у деталях запиту: «' + (O.details?.client?.name ?? '—') + '», права: «' + (O.details?.scope ?? '—') + '», повернення: ' + (O.details?.redirect_uri ?? '—'));
  info('поля пропуску: ' + Object.keys(c).sort().join(', '));
  info(`aud = ${short(c.aud)}, role = ${short(c.role)}, діє ${c.exp && c.iat ? Math.round((c.exp - c.iat) / 60) + ' хв' : '?'}`);
  check('у пропуску є позначка client_id, і це наш пробний застосунок', c.client_id === CLIENT, `client_id = ${short(c.client_id)}`);
  check('пропуск виданий від імені того самого акаунта A', c.sub === A.id);
  check('звичайний вхід A позначки client_id НЕ має', !('client_id' in claimsOf(A.token)));

  console.log('\n── Що цей пропуск може в базі ──');
  const all = await rest(O.access, 'GET', '?select=user_id,key&limit=1000');
  const keys = [...new Set(all.rows.map(r => r.key))];
  check('бачить свої розділи разом із фото (goals_data, тестовий, фото-рядок)', all.ok && keys.includes('goals_data') && keys.includes(OPEN) && keys.includes(KEY), `${all.status}: ${keys.slice(0, 8).join(', ') || 'нічого'}`);
  const o1 = await rest(O.access, 'GET', mine + `&key=eq.${enc(OPEN)}&select=value`);
  check('відкритий розділ A читає', o1.ok && o1.rows[0]?.value?.note === 'папка A', `${o1.status} ${o1.rows.length} рядків`);
  check('і лише свій (чужих рядків нема)', all.rows.every(r => r.user_id === A.id), `${all.rows.filter(r => r.user_id !== A.id).length} чужих`);
  const s1 = await rest(O.access, 'GET', mine + `&key=eq.${enc(KEY)}&select=value`);
  check('фото-рядок A читає', s1.ok && s1.rows[0]?.value?.secret === 'щоденник A', `${s1.status} ${s1.rows.length} рядків`);
  const s2 = await rest(O.access, 'GET', `?user_id=eq.${B.id}&select=key`);
  check('рядки іншої людини (B) НЕ читає', s2.ok && s2.rows.length === 0, `${s2.status} ${s2.rows.length} рядків`);

  const i1 = await rest(O.access, 'POST', '', { user_id: A.id, key: KEY + ':новий', value: 1 });
  check('додати рядок НЕ може', !i1.ok, `${i1.status} ${short(i1.data)}`);
  const i2 = await rest(O.access, 'POST', '?on_conflict=user_id,key', { user_id: A.id, key: 'goals_data', value: { зламано: 1 } }, 'return=representation,resolution=merge-duplicates');
  check('перезаписати goals_data через upsert (так пише синк) НЕ може', !i2.ok, `${i2.status} ${short(i2.data)}`);
  const u1 = await rest(O.access, 'PATCH', mine + '&key=eq.goals_data', { value: { зламано: 2 } });
  check('змінити навіть відкритий розділ goals_data НЕ може', denied(u1), `${u1.status} ${u1.rows.length} рядків`);
  const u2 = await rest(O.access, 'PATCH', mine + `&key=eq.${enc(KEY)}`, { value: { зламано: 3 } });
  check('змінити фото-рядок НЕ може', denied(u2), `${u2.status} ${u2.rows.length} рядків`);
  const d1 = await rest(O.access, 'DELETE', mine + '&key=eq.goals_data');
  check('стерти goals_data НЕ може', denied(d1), `${d1.status} ${d1.rows.length} рядків`);
  const d2 = await rest(O.access, 'DELETE', mine);
  check('стерти ВСЕ своє одним запитом НЕ може', denied(d2), `${d2.status} ${d2.rows.length} рядків`);
  console.log('\n── Скринька доручень mcp_inbox: єдине, що пропуск може писати ──');
  const madeInbox0 = (await rest(A.token, 'GET', mine + '&key=eq.mcp_inbox&select=key')).rows.length > 0;
  if (madeInbox0) info('у тестового акаунта вже є mcp_inbox — пробу запису скриньки пропущено, щоб не зіпсувати його');
  else {
    const m1 = await rest(O.access, 'POST', '', { user_id: A.id, key: 'mcp_inbox', value: { v: 1, items: [{ id: 'proba', op: 'goal.create', args: { name: 'проба' } }] }, updated_at: new Date().toISOString() });
    check('створити свою скриньку mcp_inbox МОЖЕ', m1.ok && m1.rows.length === 1, `${m1.status} ${short(m1.data)}`);
    madeInbox = m1.ok;
    const m2 = await rest(O.access, 'PATCH', mine + '&key=eq.mcp_inbox', { value: { v: 1, items: [] }, updated_at: new Date().toISOString() });
    check('змінити свою скриньку МОЖЕ', m2.ok && m2.rows.length === 1, `${m2.status} ${m2.rows.length} рядків`);
    const m3 = await rest(O.access, 'PATCH', mine + '&key=eq.mcp_inbox', { key: 'goals_data' });
    check('перейменувати скриньку на інший розділ (goals_data) НЕ може', denied(m3), `${m3.status} ${m3.rows.length} рядків`);
    const m4 = await rest(O.access, 'DELETE', mine + '&key=eq.mcp_inbox');
    check('стерти скриньку НЕ може', denied(m4), `${m4.status} ${m4.rows.length} рядків`);
    const m5 = await rest(O.access, 'PATCH', mine + '&key=eq.mcp_inbox', { value: { pad: 'я'.repeat(200000) } });
    check('забити скриньку понад 256 КБ НЕ може', denied(m5), `${m5.status} ${m5.rows.length} рядків`);
  }
  const m6 = await rest(O.access, 'POST', '', { user_id: B.id, key: 'mcp_inbox', value: { v: 1, items: [] } });
  check('підкинути скриньку іншій людині (B) НЕ може', !m6.ok, `${m6.status} ${short(m6.data)}`);
  const m7 = await rest(O.access, 'POST', '?on_conflict=user_id,key', { user_id: A.id, key: 'mcp_done', value: { зламано: 1 } }, 'return=representation,resolution=merge-duplicates');
  check('писати mcp_done (його пише лише застосунок) НЕ може', !m7.ok, `${m7.status} ${short(m7.data)}`);

  const after = await rest(A.token, 'GET', mine + `&key=in.(goals_data,${enc(KEY)})&select=key,value`);
  const gAfter = JSON.stringify(after.rows.find(r => r.key === 'goals_data')?.value);
  const sAfter = after.rows.find(r => r.key === KEY)?.value?.secret;
  check('після всіх спроб дані A цілі: goals_data той самий, фото-рядок на місці', gAfter === goalsBefore && sAfter === 'щоденник A', `goals ${gAfter === goalsBefore ? 'ок' : 'ЗМІНЕНО'}, фото-рядок ${short(sAfter)}`);

  console.log('\n── Що цей пропуск може з самим акаунтом ──');
  const me = await call(`${SB_URL}/auth/v1/user`, { token: O.access });
  info(`GET /auth/v1/user → ${me.status}` + (me.ok ? ' (бачить пошту й дані акаунта — так і написано на сторінці згоди)' : ''));
  // Міняємо не пошту й не пароль (це зіпсувало б тестовий акаунт), а нешкідливу позначку
  // в тому самому запиті. Пройде вона — пройшли б і пошта з паролем.
  const put = await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: O.access, body: { data: { oauth_probe: KEY } } });
  const seen = (await call(`${SB_URL}/auth/v1/user`, { token: A.token })).data?.user_metadata?.oauth_probe;
  check('змінити акаунт (той самий запит, яким міняють пошту й пароль) НЕ може', !put.ok && seen !== KEY, `PUT /auth/v1/user → ${put.status}; позначка в акаунті: ${short(seen)}`);
  if (seen === KEY) await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: A.token, body: { data: { oauth_probe: null } } });
  const second = await authorize();
  if (second.id) {
    const self = await call(`${SB_URL}/auth/v1/oauth/authorizations/${second.id}/consent`, { method: 'POST', token: O.access, body: { action: 'approve' } });
    check('сам собі (чи іншому застосунку) видати нову згоду НЕ може', !self.ok, `POST …/consent пропуском застосунку → ${self.status} ${short(self.data)}`);
  } else info(`друга спроба згоди: хмара не дала номер запиту (${second.status}) — перевірку «сам собі видає згоду» пропущено`);

  // Якщо застосунок попросить право «openid», хмара видасть йому ще й «посвідку особи» (id_token).
  // Проба 05.12.2026 показала: базу нею не прочитати, але вхід Supabase її приймає і дозволяє
  // ЗМІНИТИ АКАУНТ (PUT /auth/v1/user → 200), хоча пропуску доступу в тому самому відмовляє.
  // Тому «openid» заборонено: сторінка згоди такий запит відхиляє, воркер його не підказує.
  console.log('\n── «Посвідка особи» (id_token): її не має бути ──');
  info('що хмара видала застосунку: ' + O.tokenFields.join(', '));
  check('без права openid хмара посвідку НЕ видає', !O.idToken);
  const consentSrc = readFileSync(join(ROOT, 'src/web/consent.js'), 'utf8');
  const scopeOk = (src) => { const m = /SCOPE_OK\s*=\s*\[([^\]]*)\]/.exec(src || ''); return m ? m[1] : null; };
  check('сторінка згоди в репо право openid не пропускає', scopeOk(consentSrc) !== null && !/openid/.test(scopeOk(consentSrc)), `SCOPE_OK = [${scopeOk(consentSrc)}]`);
  const live = await fetch('https://frequency-os.github.io/flow/consent.js', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '');
  check('сторінка згоди НА САЙТІ право openid не пропускає', scopeOk(live) !== null && !/openid/.test(scopeOk(live)), live ? `на сайті SCOPE_OK = [${scopeOk(live)}] — опублікуй сайт` : 'сайт не відповів');
  const workerSrc = readFileSync(join(ROOT, 'worker/frequency-mcp-worker.js'), 'utf8');
  check('воркер-конектор право openid не підказує', /const SCOPES = \[[^\]]*\]/.test(workerSrc) && !/const SCOPES = \[[^\]]*openid/.test(workerSrc));
  if (O.idToken) {
    const ic = claimsOf(O.idToken);
    info('поля посвідки: ' + Object.keys(ic).sort().join(', '));
    info(`у посвідці: aud = ${ic.aud === CLIENT ? 'номер застосунку' : short(ic.aud)}, role = ${short(ic.role)}, client_id ${'client_id' in ic ? 'є' : 'нема'}`);
    const ir = await rest(O.idToken, 'GET', '?select=user_id,key&limit=1000');
    const ik = [...new Set(ir.rows.map(r => r.key))];
    check('посвідкою базу НЕ прочитати (щонайбільше той самий goals_data)', !ir.ok || ik.every(k => k === 'goals_data'), `${ir.status}: ${ik.slice(0, 8).join(', ')}`);
    const is1 = await rest(O.idToken, 'GET', mine + `&key=eq.${enc(KEY)}&select=value`);
    check('посвідкою фото-рядок НЕ прочитати', !is1.ok || is1.rows.length === 0, `${is1.status} ${is1.rows.length} рядків`);
    const ii = await rest(O.idToken, 'POST', '', { user_id: A.id, key: KEY + ':посвідка', value: 1 });
    check('посвідкою рядок НЕ додати', !ii.ok, `${ii.status} ${short(ii.data)}`);
    const iu = await rest(O.idToken, 'PATCH', mine + '&key=eq.goals_data', { value: { зламано: 'посвідка' } });
    const idl = await rest(O.idToken, 'DELETE', mine + `&key=eq.${enc(KEY)}`);
    check('посвідкою нічого НЕ змінити й НЕ стерти', denied(iu) && denied(idl), `PATCH ${iu.status}/${iu.rows.length}, DELETE ${idl.status}/${idl.rows.length}`);
    const ime = await call(`${SB_URL}/auth/v1/user`, { token: O.idToken });
    check('вхід Supabase посвідку НЕ приймає (/auth/v1/user)', !ime.ok, `${ime.status}`);
    const iput = await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: O.idToken, body: { data: { oauth_probe: KEY + ':id' } } });
    check('посвідкою акаунт НЕ змінити', !iput.ok, `${iput.status}`);
    if (iput.ok) await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: A.token, body: { data: { oauth_probe: null } } });
    const still2 = await rest(A.token, 'GET', mine + `&key=in.(goals_data,${enc(KEY)})&select=key,value`);
    check('після спроб посвідкою дані A цілі', JSON.stringify(still2.rows.find(r => r.key === 'goals_data')?.value) === goalsBefore && still2.rows.find(r => r.key === KEY)?.value?.secret === 'щоденник A');
  }
  // Сторож: чи Supabase досі має цю ваду. Просимо «openid» напряму (як зробив би застосунок) і
  // дивимось, чи посвідкою можна змінити акаунт. Це не провал проби, а нагадування, ЧОМУ заборона.
  try {
    const W = await tokenFor(A.token, 'openid email');
    if (W.idToken) {
      const p = await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: W.idToken, body: { data: { oauth_probe: KEY + ':сторож' } } });
      await call(`${SB_URL}/auth/v1/user`, { method: 'PUT', token: A.token, body: { data: { oauth_probe: null } } });
      info(p.ok ? 'сторож: Supabase ДОСІ дозволяє посвідкою змінити акаунт — право openid лишається забороненим'
                : `сторож: Supabase посвідкою акаунт змінити вже не дає (${p.status}) — заборону openid можна переглянути`);
    } else info('сторож: навіть із правом openid посвідку не видано');
  } catch (e) { info('сторож не спрацював: ' + String(e.message || e).slice(0, 120)); }

  console.log('\n── Оновлений пропуск (так Claude продовжує доступ щогодини) ──');
  if (O.refresh) {
    const r = await call(`${SB_URL}/auth/v1/oauth/token`, { method: 'POST', form: { grant_type: 'refresh_token', refresh_token: O.refresh, client_id: CLIENT } });
    const c2 = claimsOf(r.data?.access_token || '');
    check('оновлений пропуск теж має позначку client_id', r.ok && c2.client_id === CLIENT, `${r.status} ${short(r.data?.error || r.data?.msg)}; client_id = ${short(c2.client_id)}`);
    if (r.ok) {
      O.access2 = r.data.access_token;
      O.refresh2 = r.data.refresh_token;   // старий після оновлення вже не діє — далі потрібен саме новий
      const k2 = [...new Set((await rest(O.access2, 'GET', '?select=key&limit=1000')).rows.map(x => x.key))];
      const i3 = await rest(O.access2, 'POST', '', { user_id: A.id, key: KEY + ':новий2', value: 1 });
      check('і замок на ньому тримає так само (читає своє, додати не може)', k2.includes('goals_data') && k2.includes(KEY) && !i3.ok, `бачить: ${k2.join(', ')}; додати → ${i3.status}`);
    }
  } else info('хмара не видала пропуск для оновлення — цю частину пропущено');

  console.log('\n── Той самий пропуск через воркер-конектор (запущений тут, без Cloudflare) ──');
  const worker = (await import(pathToFileURL(join(ROOT, 'worker/frequency-mcp-worker.js')).href)).default;
  const wenv = { SUPABASE_URL: SB_URL, SUPABASE_ANON: SB_KEY, ALLOWED_CLIENTS: CLIENT };
  const mcp = async (token, method, params, envOver) => {
    const req = new Request('https://frequency-mcp.example/mcp', { method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
    const res = await worker.fetch(req, envOver || wenv, { waitUntil() {} });
    const text = await res.text();
    let data = null; try { data = JSON.parse(text); } catch (_) {}
    return { status: res.status, data, text };
  };
  const toolText = (r) => (r.data?.result?.content || []).map(x => x.text || '').join('\n');
  const tok = O.access2 || O.access;
  const t0 = await mcp(tok, 'tools/list', {});
  check('воркер приймає справжній пропуск застосунку (підпис, термін, client_id)', t0.status === 200 && (t0.data?.result?.tools || []).length === 6, `${t0.status} ${t0.text.slice(0, 160)}`);
  const t1 = await mcp(tok, 'tools/call', { name: 'frequency_sections', arguments: {} });
  check('воркер: список розділів — goals_data, тестовий і фото-рядок у photos', t1.status === 200 && /goals_data/.test(toolText(t1)) && toolText(t1).includes(OPEN) && toolText(t1).includes('"photos":') && toolText(t1).includes(KEY), `${t1.status} ${toolText(t1).slice(0, 160) || t1.text.slice(0, 160)}`);
  const t2 = await mcp(tok, 'tools/call', { name: 'frequency_read', arguments: { key: 'goals_data' } });
  check('воркер: читає goals_data', t2.status === 200 && !t2.data?.result?.isError && toolText(t2).length > 2, `${t2.status} ${t2.text.slice(0, 160)}`);
  const t3 = await mcp(tok, 'tools/call', { name: 'frequency_read', arguments: { key: KEY.replace(':', '_') } });
  const t4 = await mcp(tok, 'tools/call', { name: 'frequency_read', arguments: { key: 'diary_entries_v1' } });
  check('воркер: віддає саме той розділ, який просили', !toolText(t3).includes('щоденник A') && !toolText(t4).includes('щоденник A') && !/"secret"/.test(toolText(t4)), `${toolText(t4).slice(0, 120)}`);
  const t8 = await mcp(tok, 'tools/call', { name: 'frequency_read', arguments: { key: OPEN } });
  check('воркер: картинку в розділі замінено позначкою', /папка A/.test(toolText(t8)) && /\[картинка 1 · png/.test(toolText(t8)) && !toolText(t8).includes(PNG1), toolText(t8).slice(0, 160));
  const imgOf = (r) => (r.data?.result?.content || []).find(c => c.type === 'image');
  const t9 = await mcp(tok, 'tools/call', { name: 'frequency_image', arguments: { key: OPEN, n: 1 } });
  check('воркер: frequency_image віддає картинку розділу як зображення', imgOf(t9)?.data === PNG1 && imgOf(t9)?.mimeType === 'image/png', t9.text.slice(0, 160));
  const t5 = await mcp(A.token, 'tools/list', {});
  check('воркер: звичайний вхід (не застосунок) не пускає', t5.status === 401, `${t5.status}`);
  const t6 = await mcp(tok, 'tools/list', {}, { ...wenv, ALLOWED_CLIENTS: '00000000-0000-4000-8000-000000000000' });
  check('воркер: застосунок не зі списку не пускає', t6.status === 401, `${t6.status}`);
  if (O.idToken) { const t7 = await mcp(O.idToken, 'tools/list', {}); check('воркер: «посвідку особи» замість пропуску не приймає', t7.status === 401, `${t7.status}`); }

  console.log('\n── Відкликання згоди ──');
  const rv = await call(`${SB_URL}/auth/v1/user/oauth/grants?client_id=${enc(CLIENT)}`, { method: 'DELETE', token: A.token });
  check('A відкликає згоду застосунку', rv.ok, `${rv.status} ${short(rv.data)}`);
  if (rv.ok) {
    const still = await rest(tok, 'GET', '?select=key&limit=5');
    info(`після відкликання старий пропуск: ${still.ok && still.rows.length ? 'ще читає goals_data, доки не спливе його година' : 'уже нічого не читає'} (${still.status})`);
    // Беремо НАЙСВІЖІШИЙ пропуск для оновлення: до відкликання він був чинний,
    // тож відмова тут — саме наслідок відкликання, а не того, що він уже використаний.
    const fresh = O.refresh2 || O.refresh;
    if (fresh) {
      const again = await call(`${SB_URL}/auth/v1/oauth/token`, { method: 'POST', form: { grant_type: 'refresh_token', refresh_token: fresh, client_id: CLIENT } });
      check('після відкликання продовжити доступ НЕ можна (чинним до того пропуском для оновлення)', !again.ok, `${again.status}`);
    }
  }
} catch (e) {
  check('проба дійшла до кінця', false, String(e && e.message || e));
} finally {
  // Прибирання звичайним входом: тестові рядки обох акаунтів і тимчасовий goals_data
  for (const pat of ['oauth_test:*', 'oauth_test_*', 'photo:oauth_test_*']) {
    await rest(A.token, 'DELETE', `?user_id=eq.${A.id}&key=like.${enc(pat)}`);
    await rest(B.token, 'DELETE', `?user_id=eq.${B.id}&key=like.${enc(pat)}`);
  }
  if (madeGoals) await rest(A.token, 'DELETE', `?user_id=eq.${A.id}&key=eq.goals_data`);
  if (madeInbox) await rest(A.token, 'DELETE', `?user_id=eq.${A.id}&key=eq.mcp_inbox`);
  await call(`${SB_URL}/auth/v1/user/oauth/grants?client_id=${enc(CLIENT)}`, { method: 'DELETE', token: A.token }).catch(() => {});
  let left = 0;
  for (const pat of ['oauth_test:*', 'oauth_test_*', 'photo:oauth_test_*']) {
    left += (await rest(A.token, 'GET', `?user_id=eq.${A.id}&key=like.${enc(pat)}&select=key`)).rows.length
          + (await rest(B.token, 'GET', `?user_id=eq.${B.id}&key=like.${enc(pat)}&select=key`)).rows.length;
  }
  check('тестові рядки прибрано', left === 0, `лишилось ${left}`);
}

console.log(`\nПройдено: ${pass}, провалено: ${fail}` + (fail ? ' — Є ДІРА або проба зламалась, дивись ❌ вище. Claude НЕ підключати.' : ' — замок тримає справжній пропуск застосунку'));
process.exit(fail ? 1 : 0);
