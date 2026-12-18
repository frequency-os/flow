#!/usr/bin/env node
// Тест SQL-файлів 04-ai-usage (лічильник AI: поради й дії) і 05-premium-wish
// (список «Хочу Premium») на ЛОКАЛЬНІЙ базі PGlite. Живу базу Supabase не чіпає.
//
// Запуск:
//   PGLITE=/шлях/до/node_modules/@electric-sql/pglite/dist/index.js node tools/test-ai-usage.mjs
// PGlite у залежності проєкту навмисно не додано (версії зафіксовані, CLAUDE.md).
// Поставити поруч, не в проєкт:  npm install @electric-sql/pglite@0.5.10
// Код 0 — усе гаразд; 1 — є провал; 2 — нема PGlite.
//
// Supabase тут підроблено мінімально: схема auth з таблицею users, функції
// auth.uid() і auth.jwt() читають «хто увійшов» із налаштувань сесії, ролі
// anon і authenticated — як у справжній базі.
//
// Чого тест НЕ бачить: справжню одночасність (у PGlite одне з'єднання, тож
// замок від гонки тут не перевірити) і виклик через REST справжнього Supabase.

import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const sql = (name) => readFileSync(join(ROOT, 'tools/sql', name), 'utf8');

let PGlite;
try {
  ({ PGlite } = process.env.PGLITE ? await import(pathToFileURL(process.env.PGLITE).href) : await import('@electric-sql/pglite'));
} catch (_) {
  console.log('⚠️  нема PGlite. Постав поруч (не в проєкт): npm install @electric-sql/pglite@0.5.10');
  console.log('    і запусти: PGLITE=<папка>/node_modules/@electric-sql/pglite/dist/index.js node tools/test-ai-usage.mjs');
  process.exit(2);
}

let pass = 0, fail = 0;
const ok = (cond, name, extra) => {
  if (cond) { pass++; console.log('  ✅ ' + name); }
  else { fail++; console.log('  ❌ ' + name + (extra !== undefined ? ' — ' + JSON.stringify(extra) : '')); }
};

const STUBS = `
  create schema auth;
  create table auth.users (id uuid primary key, created_at timestamptz not null default now());
  create role anon; create role authenticated;
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create function auth.jwt() returns jsonb language sql stable as
    $$ select coalesce(nullif(current_setting('test.jwt', true), ''), '{}')::jsonb $$;
`;
const TODAY = `(now() at time zone 'Europe/Kyiv')::date`;

async function fresh() {
  const db = new PGlite();
  await db.exec(STUBS);
  return db;
}
const U = (n) => '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
async function who(db, uid, jwt) {
  await db.query("select set_config('test.uid', $1, false)", [uid || '']);
  await db.query("select set_config('test.jwt', $1, false)", [jwt || '']);
}
// користувач, зареєстрований daysAgo днів тому (опівдні за Києвом)
async function addUser(db, n, daysAgo) {
  await db.query(
    `insert into auth.users (id, created_at) values ($1,
       (((${TODAY} - $2::int)::timestamp + interval '12 hours') at time zone 'Europe/Kyiv'))`,
    [U(n), daysAgo]);
  return U(n);
}
// готовий рядок лічильника: daysAgo днів тому
async function row(db, uid, daysAgo, cols) {
  const c = { msgs: 0, acts: 0, steps: 0, reqs: 0, voice: 0, ...cols };
  await db.query(
    `insert into private.ai_usage (user_id, day, msgs, acts, steps, reqs, voice) values ($1, ${TODAY} - $2::int, $3, $4, $5, $6, $7)`,
    [uid, daysAgo, c.msgs, c.acts, c.steps, c.reqs, c.voice]);
}
async function use(db, kind, week, welcome) {
  const q = week === undefined ? 'select public.ai_use($1) as r' : 'select public.ai_use($1, $2, $3) as r';
  return (await db.query(q, week === undefined ? [kind] : [kind, week, welcome])).rows[0].r;
}
async function err(fn) { try { await fn(); return {}; } catch (e) { return { code: e.code || '?', message: String(e.message) }; } }
async function code(fn) { return (await err(fn)).code || null; }
async function asRole(db, role, fn) {
  await db.exec('set role ' + role);
  try { return await fn(); } finally { await db.exec('reset role'); }
}
const lastRow = (res) => res[res.length - 1].rows[0];
const one = async (db, q, p) => (await db.query(q, p || [])).rows[0];

// ───────────────────────── 04 · лічильник ─────────────────────────
console.log('04-ai-usage.sql — лічильник AI');
{
  const db = await fresh();
  const chk = lastRow(await db.exec(sql('04-ai-usage.sql')));
  ok(Number(chk.functions_named_ai_use) === 1 && chk.anon_can_call === false && chk.signed_in_can_call === true && chk.signed_in_can_read === false,
    'звірка у файлі: одна функція, гість не кличе, людина кличе, таблицю не читає', chk);

  const today = (await one(db, `select ${TODAY}::text as d`)).d;
  const tz = await one(db, `select (timestamptz '2026-12-20 21:59:00+00' at time zone 'Europe/Kyiv')::date::text as a,
                                   (timestamptz '2026-12-20 22:01:00+00' at time zone 'Europe/Kyiv')::date::text as b,
                                   (timestamptz '2026-06-20 20:59:00+00' at time zone 'Europe/Kyiv')::date::text as c,
                                   (timestamptz '2026-06-20 21:01:00+00' at time zone 'Europe/Kyiv')::date::text as e`);
  ok(tz.a === '2026-12-20' && tz.b === '2026-12-21' && tz.c === '2026-06-20' && tz.e === '2026-06-21', 'день міняється опівночі за Києвом, узимку і влітку', tz);

  // ── вхід і види ──
  await who(db, '');
  ok(await code(() => use(db, 'msg')) === '28000', 'без входу — відмова 28000');
  const a = await addUser(db, 1, 0);
  await who(db, a, '{"client_id":"abc"}');
  ok(await code(() => use(db, 'msg')) === '42501', 'пропуск стороннього застосунку (client_id) — відмова 42501');
  await who(db, a, '{"client_id":""}');
  const c1 = await code(() => use(db, 'msg'));
  await who(db, a, '{"client_id":7}');
  const c2 = await code(() => use(db, 'msg'));
  ok(c1 === '42501' && c2 === '42501', 'порожній client_id і client_id-число — теж відмова', { c1, c2 });
  await who(db, a);
  ok((await db.query('select count(*)::int as n from private.ai_usage')).rows[0].n === 0, 'відмови нічого не записали');
  const bad = await err(() => use(db, 'x'.repeat(5000)));
  ok(bad.code === '22023' && bad.message.length < 200, 'невідомий вид — відмова 22023, довгий текст у помилку не йде', { code: bad.code, len: (bad.message || '').length });
  ok(await code(() => use(db, null)) === '22023', 'порожній вид (NULL) — відмова 22023');
  await who(db, U(999));
  ok(await code(() => use(db, 'msg')) === '28000', 'токен є, а акаунта вже нема — відмова 28000');

  // ── порада, крок, голос ──
  await who(db, a);
  let r = await use(db, 'msg');
  ok(r.kind === 'msg' && r.msgs === 1 && r.reqs === 1 && r.acts === 0 && r.steps === 0 && r.voice === 0 && r.day === today, 'порада: msgs 1, reqs 1, день за Києвом', r);
  r = await use(db, 'req');
  ok(r.kind === 'req' && r.msgs === 1 && r.reqs === 2, 'крок агента на швидкій моделі: лише reqs +1', r);
  r = await use(db, 'voice');
  ok(r.voice === 1 && r.reqs === 2 && r.msgs === 1, 'голос: лише voice +1', r);
  r = (await db.query(`select public.ai_use(p_kind => 'msg', p_acts_week => 3, p_acts_welcome => 30) as r`)).rows[0].r;
  ok(r.kind === 'msg' && r.msgs === 2 && r.acts_limit === 30, 'виклик з іменованими параметрами (так кличе REST)', r);

  // ── дія: порції ──
  r = await use(db, 'act');
  ok(r.kind === 'msg' && r.acts === 0 && r.msgs === 3 && r.acts_limit === 0, 'дія без заданих порцій рахується як порада', r);
  r = await use(db, 'act', -5, -5);
  const rn = await use(db, 'act', null, null);
  ok(r.kind === 'msg' && r.acts_limit === 0 && rn.kind === 'msg' && rn.acts_limit === 0, 'відʼємна чи порожня порція = нуль', { r, rn });
  r = await use(db, 'act', 2147483647, 2147483647);
  ok(r.kind === 'act' && r.acts === 1 && r.acts_limit === 2147483647, 'величезна порція нічого не ламає (і дає лише +1)', r);

  const kinds = [];
  for (let i = 0; i < 4; i++) { r = await use(db, 'act', 3, 5); kinds.push(r.kind); }
  ok(kinds.every((k) => k === 'act') && r.acts_used === 5 && r.acts_limit === 5 && r.welcome === true && r.acts === 5,
    'вітальний тиждень: 5 дій із 5 пройшли', r);
  const msgsBefore = r.msgs;
  r = await use(db, 'act', 3, 5);
  ok(r.kind === 'msg' && r.acts === 5 && r.acts_used === 5 && r.msgs === msgsBefore + 1, 'шоста дія стала порадою, acts не зріс', r);

  await who(db, a, '{"is_anonymous":true}');
  const anon = await addUser(db, 50, 0);
  await who(db, anon, '{"is_anonymous":true}');
  r = await use(db, 'act', 3, 30);
  ok(r.kind === 'msg' && r.acts_limit === 0, 'анонімний вхід: дій нема, лише поради', r);

  const b = await addUser(db, 2, 30);
  await who(db, b);
  const kb = [];
  for (let i = 0; i < 4; i++) { r = await use(db, 'act', 3, 30); kb.push(r.kind); }
  ok(kb.join() === 'act,act,act,msg' && r.welcome === false && r.acts_limit === 3 && r.acts_used === 3, 'давній акаунт: 3 дії на тиждень, четверта — порада', { kb, r });

  // ── тижні від дня реєстрації: щодня по одній дії аж до вчора ──
  // у поточний тиждень людини потрапляє (вік % 7) минулих днів + сьогоднішня дія
  const weeks = [];
  let n = 100;
  for (const age of [0, 1, 6, 7, 8, 13, 14, 20, 21, 59]) {
    const u = await addUser(db, n++, age);
    for (let back = 1; back <= age; back++) await row(db, u, back, { acts: 1, reqs: 1 });
    await who(db, u);
    const w = await use(db, 'act', 100, 100);
    const reset = (await one(db, `select (${TODAY} + $1::int)::text as d`, [7 - (age % 7)])).d;
    const good = w.kind === 'act' && w.acts_used === (age % 7) + 1 && w.welcome === (age < 7) && w.acts_reset === reset;
    if (!good) weeks.push({ age, w, reset });
  }
  ok(weeks.length === 0, 'тижні від реєстрації: вік 0, 1, 6, 7, 8, 13, 14, 20, 21, 59 днів — порція й день оновлення правильні', weeks);

  const e = await addUser(db, 5, 7);   // рівно 7 днів: вітальний тиждень щойно скінчився
  for (let back = 1; back <= 6; back++) await row(db, e, back, { acts: 5, reqs: 5 });
  await who(db, e);
  r = await use(db, 'act', 3, 30);
  ok(r.kind === 'act' && r.welcome === false && r.acts_used === 1 && r.acts_limit === 3, 'восьмий день: вітальні дії не йдуть у нову порцію', r);

  const f = await addUser(db, 6, 6);   // шостий день: вітальний тиждень ще триває
  await row(db, f, 3, { acts: 29, reqs: 29 });
  await who(db, f);
  r = await use(db, 'act', 3, 30);
  const r2 = await use(db, 'act', 3, 30);
  ok(r.kind === 'act' && r.welcome === true && r.acts_used === 30 && r2.kind === 'msg', 'сьомий день: рахуються всі дії від реєстрації, 30-та остання', { r, r2 });

  // ── кроки агента на сильній моделі ──
  const s = await addUser(db, 7, 30);
  await who(db, s);
  r = await use(db, 'step', 3, 30);
  ok(r.kind === 'req' && r.steps === 0 && r.reqs === 1, 'крок без жодної дії — це звичайний запит (сильної моделі нема)', r);
  await use(db, 'act', 3, 30);
  const ks = [];
  for (let i = 0; i < 6; i++) { r = await use(db, 'step', 3, 30); ks.push(r.kind); }
  ok(ks.join() === 'step,step,step,step,step,req' && r.steps === 5, 'після однієї дії — 5 кроків на сильній моделі, шостий уже ні', { ks, r });
  await use(db, 'act', 3, 30);
  r = await use(db, 'step', 3, 30);
  ok(r.kind === 'step' && r.steps === 6, 'нова дія дає нові кроки', r);

  const s2 = await addUser(db, 8, 30);
  await row(db, s2, 1, { acts: 1, reqs: 1 });
  await who(db, s2);
  r = await use(db, 'step', 3, 30);
  const s3 = await addUser(db, 9, 30);
  await row(db, s3, 2, { acts: 1, reqs: 1 });
  await who(db, s3);
  const r3 = await use(db, 'step', 3, 30);
  ok(r.kind === 'step' && r3.kind === 'req', 'дія вчора ще дає кроки (хід через північ), дія позавчора — вже ні', { r, r3 });

  // ── права ──
  ok(await code(() => asRole(db, 'authenticated', () => db.query('select * from private.ai_usage'))) === '42501', 'людина напряму таблицю не читає (42501)');
  ok(await code(() => asRole(db, 'authenticated', () => db.query('update private.ai_usage set msgs = 0'))) === '42501', 'людина напряму лічильник не скидає (42501)');
  ok(await code(() => asRole(db, 'anon', () => db.query("select public.ai_use('msg')"))) === '42501', 'гість функцію не кличе (42501)');
  await who(db, a);
  r = await asRole(db, 'authenticated', async () => (await db.query("select public.ai_use('req') as r")).rows[0].r);
  ok(r && r.reqs > 0, 'людина, що увійшла, функцію кличе', r);

  // ── повторний запуск нічого не ламає і не стирає ──
  const before = await one(db, 'select msgs, acts, steps, reqs, voice from private.ai_usage where user_id = $1 and day = $2::date', [a, today]);
  await db.exec(sql('04-ai-usage.sql'));
  const after = await one(db, 'select msgs, acts, steps, reqs, voice from private.ai_usage where user_id = $1 and day = $2::date', [a, today]);
  ok(JSON.stringify(before) === JSON.stringify(after), 'повторний запуск файла лічильники не чіпає', { before, after });

  // ── видалення акаунта забирає рядки ──
  await db.query('delete from auth.users where id = $1', [a]);
  ok((await one(db, 'select count(*)::int as n from private.ai_usage where user_id = $1', [a])).n === 0, 'видалення акаунта забирає його лічильники');

  // ── відкат ──
  await db.exec(sql('04-ai-usage-undo.sql'));
  const left = await one(db, `select (select count(*) from pg_proc where proname = 'ai_use')::int as f, to_regclass('private.ai_usage') is null as gone`);
  ok(left.f === 0 && left.gone === true, 'відкат прибирає функцію й таблицю', left);
}

// спільне число: стеля внеску однієї людини й округлення
{
  const db = await fresh();
  await db.exec(sql('04-ai-usage.sql'));
  const loud = await addUser(db, 1, 30), quiet = await addUser(db, 2, 30), third = await addUser(db, 3, 30);
  await who(db, quiet);
  let r = await use(db, 'msg');
  ok(r.all === 0 && r.reqs === 1, 'поки запитів менше сотні, спільне число — 0 (чужу активність не видно)', r);
  await row(db, loud, 0, { reqs: 100000, voice: 100000 });
  r = await use(db, 'msg');
  ok(r.all === 300, 'одна людина зі 100 000 запитів додає в спільне число лише 300', r);
  await row(db, third, 0, { reqs: 99 });
  r = await use(db, 'msg');
  ok(r.all === 400, 'спільне число округлено до сотень (300 + 99 + 3 = 402 → 400)', r);
  await row(db, quiet, 1, { reqs: 5000 });
  r = await use(db, 'msg');
  ok(r.all === 400, 'вчорашні запити в сьогоднішнє спільне число не йдуть', r);
}

// прибирання старих рядків: старе зникає, свіже лишається
{
  const db = await fresh();
  await db.exec(sql('04-ai-usage.sql'));
  const u = await addUser(db, 1, 90), v = await addUser(db, 2, 90);
  await row(db, v, 61, { msgs: 4, reqs: 4 });
  await row(db, v, 60, { msgs: 3, reqs: 3 });
  await row(db, v, 1, { acts: 2, reqs: 2 });
  await who(db, u);
  let calls = 0, oldGone = false;
  while (calls < 6000 && !oldGone) {
    for (let i = 0; i < 100; i++) await db.query("select public.ai_use('req')");
    calls += 100;
    oldGone = (await one(db, `select count(*)::int as n from private.ai_usage where user_id = $1 and day < ${TODAY} - 60`, [v])).n === 0;
  }
  const kept = await one(db, `select count(*)::int as n from private.ai_usage where user_id = $1`, [v]);
  const mine = await one(db, `select reqs from private.ai_usage where user_id = $1 and day = ${TODAY}`, [u]);
  ok(oldGone && kept.n === 2 && mine.reqs === calls, 'прибирання: рядок за 61 день зник, за 60 днів і вчорашній лишились (' + calls + ' викликів)', { oldGone, kept, mine, calls });
}

// перехід із першої чернетки: таблиця без acts і steps, функція з одним параметром
{
  const db = await fresh();
  await db.exec(`
    create schema private;
    create table private.ai_usage (
      user_id uuid not null references auth.users (id) on delete cascade, day date not null,
      msgs integer not null default 0, reqs integer not null default 0, voice integer not null default 0,
      primary key (user_id, day));
    create function public.ai_use(p_kind text) returns jsonb language sql as $$ select '{}'::jsonb $$;
    grant execute on function public.ai_use(text) to anon, authenticated;
  `);
  const u = await addUser(db, 1, 30);
  await db.query(`insert into private.ai_usage (user_id, day, msgs, reqs) values ($1, ${TODAY}, 4, 9)`, [u]);
  const chk = lastRow(await db.exec(sql('04-ai-usage.sql')));
  await who(db, u);
  const r = await use(db, 'act', 3, 30);
  ok(Number(chk.functions_named_ai_use) === 1 && chk.anon_can_call === false && r.kind === 'act' && r.msgs === 4 && r.reqs === 10 && r.acts === 1,
    'поверх першої чернетки: стара функція замінена, колонки додані, старі числа на місці', { chk, r });
  await db.exec(sql('04-ai-usage-undo.sql'));
  const left = await one(db, `select (select count(*) from pg_proc where proname = 'ai_use')::int as f`);
  ok(left.f === 0, 'відкат прибирає й стару функцію, якщо вона лишилась', left);
}

// ───────────────────────── 05 · «Хочу Premium» ─────────────────────────
console.log('05-premium-wish.sql — список «Хочу Premium»');
{
  const db = await fresh();
  const chk = lastRow(await db.exec(sql('05-premium-wish.sql')));
  ok(chk.anon_can_call === false && chk.signed_in_can_call === true && chk.signed_in_can_read === false, 'звірка у файлі: гість не кличе, людина кличе, список не читає', chk);

  const want = async (on) => (await db.query(on === undefined ? 'select public.want_premium() as r' : 'select public.want_premium($1) as r', on === undefined ? [] : [on])).rows[0].r;
  await who(db, '');
  ok(await code(() => want()) === '28000', 'без входу — відмова 28000');
  const a = await addUser(db, 1, 3), b = await addUser(db, 2, 3);
  await who(db, a, '{"client_id":"abc"}');
  const c1 = await code(() => want());
  await who(db, a, '{"client_id":""}');
  const c2 = await code(() => want());
  ok(c1 === '42501' && c2 === '42501', 'пропуск стороннього застосунку (і з порожнім client_id) — відмова 42501', { c1, c2 });

  await who(db, a);
  const r1 = await want();
  const r2 = await want();
  ok(r1.on === true && !!r1.since && r1.since === r2.since, 'позначка ставиться один раз, повторне натискання дати не міняє', { r1, r2 });
  await who(db, b);
  await want(true);
  const off = await want(false);
  const n = await one(db, 'select count(*)::int as n, bool_and(user_id = $1) as only_a from private.premium_wish', [a]);
  ok(off.on === false && n.n === 1 && n.only_a === true, 'зняти можна лише свою позначку, чужа лишається', { off, n });
  const again = await want(null);
  ok(again.on === true, 'порожній параметр (NULL) = поставити позначку', again);
  await want(false);

  ok(await code(() => asRole(db, 'authenticated', () => db.query('select * from private.premium_wish'))) === '42501', 'людина список не читає (42501)');
  ok(await code(() => asRole(db, 'anon', () => db.query('select public.want_premium()'))) === '42501', 'гість функцію не кличе (42501)');

  await db.exec(sql('05-premium-wish.sql'));
  ok((await one(db, 'select count(*)::int as n from private.premium_wish')).n === 1, 'повторний запуск файла позначок не стирає');
  await db.query('delete from auth.users where id = $1', [a]);
  ok((await one(db, 'select count(*)::int as n from private.premium_wish')).n === 0, 'видалення акаунта забирає позначку');

  await db.exec(sql('05-premium-wish-undo.sql'));
  const left = await one(db, `select (select count(*) from pg_proc where proname = 'want_premium')::int as f, to_regclass('private.premium_wish') is null as gone`);
  ok(left.f === 0 && left.gone === true, 'відкат прибирає функцію й таблицю', left);
}

console.log('\nРазом: ' + pass + ' ✅, ' + fail + ' ❌');
process.exit(fail ? 1 : 0);
