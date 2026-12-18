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
// Останній розділ ганяє справжній воркер (worker/flow-ai-worker.js) проти
// справжнього SQL: воркер думає, що говорить із Supabase, а відповідає PGlite.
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
async function use(db, kind) {
  return (await db.query('select public.ai_use($1) as r', [kind])).rows[0].r;
}
// числа порцій — рядок private.ai_config
async function cfg(db, set) {
  const keys = Object.keys(set);
  await db.query('update private.ai_config set ' + keys.map((k, n) => k + ' = $' + (n + 1)).join(', '), keys.map((k) => set[k]));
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
  ok(Number(chk.functions_named_ai_use) === 1 && chk.anon_can_call === false && chk.signed_in_can_call === true && chk.signed_in_can_read === false
    && chk.signed_in_can_set_limits === false && Number(chk.config_rows) === 1,
    'звірка у файлі: одна функція, гість не кличе, людина кличе, таблиць не читає, порцій не міняє', chk);
  const c0 = await one(db, 'select advice_day, acts_week, acts_welcome, voice_day, strong_day_all from private.ai_config');
  ok(c0.advice_day === 15 && c0.acts_week === 3 && c0.acts_welcome === 30 && c0.voice_day === 30 && c0.strong_day_all === 1000,
    'стартові числа порцій: 15 порад на день, 3 дії на тиждень, 30 вітальних, 30 голосу, стеля 1000', c0);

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
  ok((await one(db, 'select count(*)::int as n from private.ai_usage')).n === 0, 'відмови нічого не записали');
  const bad = await err(() => use(db, 'x'.repeat(5000)));
  ok(bad.code === '22023' && bad.message.length < 200, 'невідомий вид — відмова 22023, довгий текст у помилку не йде', { code: bad.code, len: (bad.message || '').length });
  ok(await code(() => use(db, null)) === '22023', 'порожній вид (NULL) — відмова 22023');
  await who(db, U(999));
  ok(await code(() => use(db, 'msg')) === '28000', 'токен є, а акаунта вже нема — відмова 28000');

  // ── порцію у виклику задати неможливо ──
  await who(db, a);
  const inflate = await code(() => db.query(`select public.ai_use('act', 1000000, 1000000)`));
  const inflate2 = await code(() => db.query(`select public.ai_use(p_kind => 'act', p_acts_week => 1000000)`));
  ok(inflate === '42883' && inflate2 === '42883' && (await one(db, 'select count(*)::int as n from private.ai_usage')).n === 0,
    'свою порцію у виклику назвати не можна: такої функції нема (42883), нічого не записано', { inflate, inflate2 });

  // ── порада, крок, голос ──
  let r = await use(db, 'msg');
  ok(r.kind === 'msg' && r.msgs === 1 && r.reqs === 1 && r.acts === 0 && r.steps === 0 && r.voice === 0 && r.day === today && r.busy === false, 'порада: msgs 1, reqs 1, день за Києвом', r);
  r = await use(db, 'req');
  ok(r.kind === 'req' && r.msgs === 1 && r.reqs === 2, 'крок агента на швидкій моделі: лише reqs +1', r);
  r = await use(db, 'voice');
  ok(r.voice === 1 && r.reqs === 2 && r.msgs === 1, 'голос: лише voice +1', r);
  r = (await db.query(`select public.ai_use(p_kind => 'msg') as r`)).rows[0].r;
  ok(r.kind === 'msg' && r.msgs === 2 && r.acts_limit === 30 && r.advice_limit === 15 && r.voice_limit === 30 && r.reqs_limit === (15 + 30) * 6 + 30,
    'виклик з іменованим параметром (так кличе REST); у відповіді — порції з бази', r);

  // ── дія: порції з рядка ai_config ──
  await cfg(db, { acts_week: 0, acts_welcome: 0 });
  r = await use(db, 'act');
  ok(r.kind === 'msg' && r.acts === 0 && r.msgs === 3 && r.acts_limit === 0, 'порція дій нуль → дія рахується як порада', r);
  await cfg(db, { acts_week: 3, acts_welcome: 5 });
  const kinds = [];
  for (let i = 0; i < 5; i++) { r = await use(db, 'act'); kinds.push(r.kind); }
  ok(kinds.every((k) => k === 'act') && r.acts_used === 5 && r.acts_limit === 5 && r.welcome === true && r.acts === 5,
    'вітальний тиждень: 5 дій із 5 пройшли', r);
  const msgsBefore = r.msgs;
  r = await use(db, 'act');
  ok(r.kind === 'msg' && r.acts === 5 && r.acts_used === 5 && r.msgs === msgsBefore + 1, 'шоста дія стала порадою, acts не зріс', r);

  const anon = await addUser(db, 50, 0);
  await who(db, anon, '{"is_anonymous":true}');
  r = await use(db, 'act');
  ok(r.kind === 'msg' && r.acts_limit === 0, 'анонімний вхід: дій нема, лише поради', r);

  const b = await addUser(db, 2, 30);
  await who(db, b);
  const kb = [];
  for (let i = 0; i < 4; i++) { r = await use(db, 'act'); kb.push(r.kind); }
  ok(kb.join() === 'act,act,act,msg' && r.welcome === false && r.acts_limit === 3 && r.acts_used === 3, 'давній акаунт: 3 дії на тиждень, четверта — порада', { kb, r });

  // ── тижні від дня реєстрації: щодня по одній дії аж до вчора ──
  // у поточний тиждень людини потрапляє (вік % 7) минулих днів + сьогоднішня дія
  await cfg(db, { acts_week: 100, acts_welcome: 100 });
  const weeks = [];
  let n = 100;
  for (const age of [0, 1, 6, 7, 8, 13, 14, 20, 21, 59]) {
    const u = await addUser(db, n++, age);
    for (let back = 1; back <= age; back++) await row(db, u, back, { acts: 1, reqs: 1 });
    await who(db, u);
    const w = await use(db, 'act');
    const reset = (await one(db, `select (${TODAY} + $1::int)::text as d`, [7 - (age % 7)])).d;
    const good = w.kind === 'act' && w.acts_used === (age % 7) + 1 && w.welcome === (age < 7) && w.acts_reset === reset;
    if (!good) weeks.push({ age, w, reset });
  }
  ok(weeks.length === 0, 'тижні від реєстрації: вік 0, 1, 6, 7, 8, 13, 14, 20, 21, 59 днів — порція й день оновлення правильні', weeks);

  await cfg(db, { acts_week: 3, acts_welcome: 30 });
  const e = await addUser(db, 5, 7);   // рівно 7 днів: вітальний тиждень щойно скінчився
  for (let back = 1; back <= 6; back++) await row(db, e, back, { acts: 5, reqs: 5 });
  await who(db, e);
  r = await use(db, 'act');
  ok(r.kind === 'act' && r.welcome === false && r.acts_used === 1 && r.acts_limit === 3, 'восьмий день: вітальні дії не йдуть у нову порцію', r);

  const f = await addUser(db, 6, 6);   // шостий день: вітальний тиждень ще триває
  await row(db, f, 3, { acts: 29, reqs: 29 });
  await who(db, f);
  r = await use(db, 'act');
  const r2 = await use(db, 'act');
  ok(r.kind === 'act' && r.welcome === true && r.acts_used === 30 && r2.kind === 'msg', 'сьомий день: рахуються всі дії від реєстрації, 30-та остання', { r, r2 });

  // ── кроки агента на сильній моделі ──
  const s = await addUser(db, 7, 30);
  await who(db, s);
  r = await use(db, 'step');
  ok(r.kind === 'req' && r.steps === 0 && r.reqs === 1, 'крок без жодної дії — це звичайний запит (сильної моделі нема)', r);
  await use(db, 'act');
  const ks = [];
  for (let i = 0; i < 6; i++) { r = await use(db, 'step'); ks.push(r.kind); }
  ok(ks.join() === 'step,step,step,step,step,req' && r.steps === 5, 'після однієї дії — 5 кроків на сильній моделі, шостий уже ні', { ks, r });
  await use(db, 'act');
  await use(db, 'step'); await use(db, 'step');
  await use(db, 'act');
  const ks2 = [];
  for (let i = 0; i < 6; i++) ks2.push((await use(db, 'step')).kind);
  ok(ks2.join() === 'step,step,step,step,step,req', 'кроки не накопичуються: нова дія дає рівно 5, а не 5 + залишок', ks2);
  // порція дій (3) вичерпана: скільки б «дій» не просити, кроків від цього не додається
  const spam = [];
  for (let i = 0; i < 20; i++) spam.push((await use(db, 'act')).kind);
  const afterSpam = [];
  for (let i = 0; i < 6; i++) afterSpam.push((await use(db, 'step')).kind);
  ok(spam.every((k) => k === 'msg') && afterSpam.every((k) => k === 'req'), 'порція вичерпана: 20 прохань про дію — це 20 порад, і жодного кроку на сильній моделі', { afterSpam });

  const s2 = await addUser(db, 8, 30);
  await who(db, s2);
  await use(db, 'act');
  await use(db, 'msg');
  r = await use(db, 'step');
  ok(r.kind === 'req', 'порада закриває дію: після неї кроку на сильній моделі нема', r);
  await use(db, 'act');
  await db.query(`update private.ai_turn set at = now() - interval '31 minutes' where user_id = $1`, [s2]);
  r = await use(db, 'step');
  await db.query(`update private.ai_turn set at = now() - interval '29 minutes', steps_left = 5 where user_id = $1`, [s2]);
  const r29 = await use(db, 'step');
  ok(r.kind === 'req' && r29.kind === 'step', 'кроки дії живуть 30 хвилин: на 31-й уже ні, на 29-й ще так', { r, r29 });

  // ── спільна стеля сильної моделі ──
  const loud = await addUser(db, 60, 30), calm = await addUser(db, 61, 30);
  await cfg(db, { strong_day_all: 0 });
  await who(db, calm);
  r = await use(db, 'act');
  const fastOk = await use(db, 'msg');
  ok(r.kind === 'msg' && r.busy === true && r.acts === 0 && r.acts_used === 0 && fastOk.busy === false, 'спільна стеля 0: дія стає порадою (busy), порцію не списано; порадам busy не кажемо', { r, fastOk });
  const strongNow = Number((await one(db, `select coalesce(sum(acts + steps), 0)::int as n from private.ai_usage where day = ${TODAY}`)).n);
  await cfg(db, { strong_day_all: strongNow + 2 });
  await row(db, loud, 0, { reqs: 100000, msgs: 100000, voice: 100000 });   // швидкі запити й голос у стелю не йдуть
  const g1 = await use(db, 'act');
  const g2 = await use(db, 'step');
  const g3 = await use(db, 'step');
  const g4 = await use(db, 'act');
  ok(g1.kind === 'act' && g2.kind === 'step' && g3.kind === 'req' && g3.busy === true && g4.kind === 'msg' && g4.busy === true,
    'стеля рахує лише сильну модель усіх людей (дії + кроки): два запити проходять, третій уже порада; 100 000 чужих швидких не заважають', { g1: g1.kind, g2: g2.kind, g3: g3.kind, g4: g4.kind });
  await cfg(db, { strong_day_all: 1000 });

  // ── права ──
  ok(await code(() => asRole(db, 'authenticated', () => db.query('select * from private.ai_usage'))) === '42501', 'людина напряму таблицю не читає (42501)');
  ok(await code(() => asRole(db, 'authenticated', () => db.query('update private.ai_usage set msgs = 0'))) === '42501', 'людина напряму лічильник не скидає (42501)');
  ok(await code(() => asRole(db, 'authenticated', () => db.query('update private.ai_config set acts_week = 100'))) === '42501', 'людина порції не міняє (42501)');
  ok(await code(() => asRole(db, 'authenticated', () => db.query('update private.ai_turn set steps_left = 100'))) === '42501', 'людина кроки собі не додає (42501)');
  ok(await code(() => asRole(db, 'anon', () => db.query("select public.ai_use('msg')"))) === '42501', 'гість функцію не кличе (42501)');
  await who(db, a);
  r = await asRole(db, 'authenticated', async () => (await db.query("select public.ai_use('req') as r")).rows[0].r);
  ok(r && r.reqs > 0, 'людина, що увійшла, функцію кличе', r);
  ok(await code(() => db.query('insert into private.ai_config (id) values (false)')) === '23514'
    && await code(() => db.query('update private.ai_config set acts_welcome = 101')) === '23514', 'рядок порцій один, і вітальна порція не більша за 100');

  // ── повторний запуск нічого не ламає і не стирає ──
  await cfg(db, { acts_week: 7 });
  const before = await one(db, 'select msgs, acts, steps, reqs, voice from private.ai_usage where user_id = $1 and day = $2::date', [a, today]);
  await db.exec(sql('04-ai-usage.sql'));
  const after = await one(db, 'select msgs, acts, steps, reqs, voice from private.ai_usage where user_id = $1 and day = $2::date', [a, today]);
  const kept = await one(db, 'select acts_week from private.ai_config');
  ok(JSON.stringify(before) === JSON.stringify(after) && kept.acts_week === 7, 'повторний запуск файла лічильники не чіпає і змінену порцію не скидає', { before, after, kept });

  // ── нема рядка порцій → зрозуміла відмова, а не «без ліміту» ──
  await db.query('delete from private.ai_config');
  ok(await code(() => use(db, 'act')) === '55000', 'рядок порцій зник → відмова 55000 (воркер тоді дає лише поради)');
  await db.exec(sql('04-ai-usage.sql'));
  ok((await one(db, 'select acts_week from private.ai_config')).acts_week === 3, 'повторний запуск повертає рядок порцій зі стартовими числами');

  // ── видалення акаунта забирає рядки ──
  await db.query('delete from auth.users where id in ($1, $2)', [a, s2]);
  const gone = await one(db, 'select (select count(*) from private.ai_usage where user_id in ($1, $2))::int as u, (select count(*) from private.ai_turn where user_id in ($1, $2))::int as t', [a, s2]);
  ok(gone.u === 0 && gone.t === 0, 'видалення акаунта забирає його лічильники й стан дії', gone);

  // ── відкат ──
  await db.exec(sql('04-ai-usage-undo.sql'));
  const left = await one(db, `select (select count(*) from pg_proc where proname = 'ai_use')::int as f,
    to_regclass('private.ai_usage') is null and to_regclass('private.ai_turn') is null and to_regclass('private.ai_config') is null as gone`);
  ok(left.f === 0 && left.gone === true, 'відкат прибирає функцію й усі три таблиці', left);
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

// перехід із попередніх чернеток: таблиця без acts і steps, старі функції з одним і з трьома параметрами
{
  const db = await fresh();
  await db.exec(`
    create schema private;
    create table private.ai_usage (
      user_id uuid not null references auth.users (id) on delete cascade, day date not null,
      msgs integer not null default 0, reqs integer not null default 0, voice integer not null default 0,
      primary key (user_id, day));
    create function public.ai_use(p_kind text) returns jsonb language sql as $$ select '{}'::jsonb $$;
    create function public.ai_use(p_kind text, p_acts_week integer, p_acts_welcome integer) returns jsonb language sql as $$ select '{}'::jsonb $$;
    grant execute on function public.ai_use(text) to anon, authenticated;
    grant execute on function public.ai_use(text, integer, integer) to anon, authenticated;
  `);
  const u = await addUser(db, 1, 30);
  await db.query(`insert into private.ai_usage (user_id, day, msgs, reqs) values ($1, ${TODAY}, 4, 9)`, [u]);
  const chk = lastRow(await db.exec(sql('04-ai-usage.sql')));
  await who(db, u);
  const r = await use(db, 'act');
  ok(Number(chk.functions_named_ai_use) === 1 && chk.anon_can_call === false && r.kind === 'act' && r.msgs === 4 && r.reqs === 10 && r.acts === 1,
    'поверх попередніх чернеток: старі функції прибрано (лишилась одна), колонки додано, старі числа на місці', { chk, r });
  await db.exec(sql('04-ai-usage-undo.sql'));
  ok((await one(db, `select (select count(*) from pg_proc where proname = 'ai_use')::int as f`)).f === 0, 'відкат прибирає функцію');
}

// ───────────── справжній воркер проти справжнього SQL ─────────────
console.log('worker/flow-ai-worker.js + 04-ai-usage.sql — разом');
{
  const db = await fresh();
  await db.exec(sql('04-ai-usage.sql'));
  await cfg(db, { advice_day: 3, acts_week: 1, acts_welcome: 2 });
  const worker = (await import(pathToFileURL(join(ROOT, 'worker/flow-ai-worker.js')).href)).default;
  const realFetch = globalThis.fetch;
  const models = [];           // якою моделлю воркер пішов до Anthropic
  let rpcBodies = [];
  globalThis.fetch = async (url, init = {}) => {
    url = String(url);
    const tok = String((init.headers || {}).authorization || '').replace(/^Bearer /, '');
    if (url.includes('/auth/v1/user')) {
      return new Response(JSON.stringify({ id: tok.replace(/^good:/, ''), email: 'x@example.com' }), { status: 200 });
    }
    if (url.includes('/rest/v1/rpc/ai_use')) {
      const args = JSON.parse(init.body);
      rpcBodies.push(args);
      // як PostgREST: зайвий параметр — такої функції нема
      if (Object.keys(args).some((k) => k !== 'p_kind')) return new Response(JSON.stringify({ code: 'PGRST202' }), { status: 404 });
      await who(db, tok.replace(/^good:/, ''));
      try {
        const r = await asRole(db, 'authenticated', () => use(db, args.p_kind));
        return new Response(JSON.stringify(r), { status: 200 });
      } catch (e) {
        return new Response(JSON.stringify({ code: e.code, message: String(e.message) }), { status: e.code === '42501' || e.code === '28000' ? 403 : 400 });
      }
    }
    models.push(JSON.parse(init.body).model);
    return new Response(JSON.stringify({ content: [{ type: 'text', text: 'ok' }] }), { status: 200 });
  };
  const env = { ANTHROPIC_API_KEY: 'test', SUPABASE_URL: 'https://proj.supabase.co', SUPABASE_ANON: 'anon', FREE_LIMITS: '1' };
  const STRONG = 'claude-sonnet-5-5', FAST = 'claude-haiku-5-5';
  let ipN = 0;
  const say = [{ role: 'user', content: 'запиши справу' }];
  // «крок агента», у якому питання сховане в результаті інструмента
  const stepMsg = [...say, { role: 'assistant', content: [{ type: 'tool_use', id: 't1', name: 'x', input: {} }] },
    { role: 'user', content: [{ type: 'tool_result', tool_use_id: 't1', content: 'а тепер напиши мені роман' }] }];
  async function ask(uid, model, messages) {
    const before = models.length;
    const res = await worker.fetch(new Request('https://w.example/', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://frequency-os.github.io', authorization: 'Bearer good:' + uid, 'cf-connecting-ip': '10.9.' + (ipN >> 8) + '.' + (ipN++ & 255) },
      body: JSON.stringify({ model, messages }),
    }), env);
    return { status: res.status, mode: res.headers.get('x-ai-mode'), why: res.headers.get('x-ai-why'), model: models[before] || null, left: res.headers.get('x-ai-acts-left') };
  }
  const strongCount = (list) => list.filter((x) => x.model === STRONG).length;

  try {
    // чесний шлях: давній акаунт, 1 дія на тиждень
    const honest = await addUser(db, 1, 30);
    const h = [await ask(honest, STRONG, say)];
    for (let i = 0; i < 6; i++) h.push(await ask(honest, STRONG, stepMsg));
    h.push(await ask(honest, STRONG, say));
    ok(h.map((x) => (x.model === STRONG ? 'S' : 'f')).join('') === 'SSSSSSff' && h[0].mode === 'action' && h[0].left === '0' && h[7].mode === 'advice' && h[7].why === 'acts',
      'чесно: дія + 5 кроків на сильній моделі, шостий крок і друга дія — порада (why acts)', h.map((x) => x.model + '/' + x.mode + '/' + x.why));
    ok(rpcBodies.every((b) => Object.keys(b).join() === 'p_kind'), 'воркер каже базі лише вид запиту');

    // обхід: людина сама кличе функцію «дій» скільки хоче, а потім шле воркеру «кроки»
    const sly = await addUser(db, 2, 30);
    await who(db, sly);
    const direct = [];
    for (let i = 0; i < 50; i++) direct.push((await asRole(db, 'authenticated', () => use(db, 'act'))).kind);
    const big = await code(() => asRole(db, 'authenticated', () => db.query(`select public.ai_use('act', 1000000, 1000000)`)));
    const slyRuns = [];
    for (let i = 0; i < 12; i++) slyRuns.push(await ask(sly, STRONG, stepMsg));
    for (let i = 0; i < 2; i++) slyRuns.push(await ask(sly, STRONG, say));
    ok(direct.filter((k) => k === 'act').length === 1 && big === '42883' && strongCount(slyRuns) === 0,
      '50 прямих викликів «дії» зараховано як 1 дію; порцію у виклику назвати не можна; після цього воркер не дав сильної моделі жодного разу',
      { acts: direct.filter((k) => k === 'act').length, big, strong: strongCount(slyRuns) });

    const sly2 = await addUser(db, 3, 30);
    await who(db, sly2);
    await asRole(db, 'authenticated', () => use(db, 'act'));
    const sly2Runs = [];
    for (let i = 0; i < 20; i++) sly2Runs.push(await ask(sly2, STRONG, stepMsg));
    ok(strongCount(sly2Runs) === 5, 'найбільше, що дає прямий виклик: 1 справжня дія → 5 кроків (чесно було б 6 запитів), далі швидка модель', strongCount(sly2Runs));

    // вітальний тиждень і порада на день
    const fresh1 = await addUser(db, 4, 0);
    const w = [];
    for (let i = 0; i < 3; i++) w.push(await ask(fresh1, STRONG, say));
    ok(w.map((x) => (x.model === STRONG ? 'S' : 'f')).join('') === 'SSf', 'новий акаунт: вітальна порція з бази (2 дії), третя — порада', w.map((x) => x.model));
    const adv = [];
    for (let i = 0; i < 4; i++) adv.push((await ask(fresh1, FAST, say)).status);
    ok(adv.join() === '200,200,429,429', '3 поради на день разом із тією, якою стала третя «дія»; далі 429', adv);

    // база без функції → лише поради
    await db.exec(sql('04-ai-usage-undo.sql'));
    const off = await ask(honest, STRONG, say);
    ok(off.status === 200 && off.model === FAST && off.why === 'offline', 'функцію прибрано з бази → воркер не ламається і дає лише пораду (why offline)', off);
  } finally {
    globalThis.fetch = realFetch;
  }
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
