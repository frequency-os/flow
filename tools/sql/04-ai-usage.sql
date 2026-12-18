-- ═══════════════════════════════════════════════════════════════════
-- Frequency · ЛІЧИЛЬНИК AI: ПОРАДИ Й ДІЇ, 18.12.2026
-- ЧЕРНЕТКА: у живій базі НЕ запущено. Запускає лише Ярослав, після «так».
--
-- Навіщо: рішення 18.12 (бриф, розділ 18) — запуск на сайті безкоштовно,
-- підписка «Радник і Наставник»: порада AI Core безкоштовна (швидка
-- модель, денна порція), дія за людину (сильна модель) — кілька на
-- тиждень і більше в перший тиждень після реєстрації. Воркер мусить
-- знати, скільки людина вже витратила. Рахувати в пам'яті воркера чесно
-- не вийде: копій воркера кілька, і після перезапуску рахунок з нуля.
-- Тому рахує база — вона одна на всіх.
--
-- Що додає:
--   • private.ai_usage — рядок «людина × день»:
--       msgs  — поради (нові повідомлення людини на швидкій моделі),
--       acts  — дії (нові повідомлення людини на сильній моделі),
--       steps — кроки агента на сильній моделі всередині дії,
--       reqs  — усі запити розмови (хід агента — кілька запитів),
--       voice — голос.
--     Лише числа: ні тексту, ні того, про що питали.
--   • public.ai_use(p_kind, p_acts_week, p_acts_welcome) — «+1 і скажи,
--     скільки вже». Кличе воркер із токеном людини.
--
-- Види (p_kind) і що повертається в полі kind:
--   'msg'   порада. Завжди 'msg'.
--   'act'   дія. Якщо порція дій скінчилась — рахується як порада і
--           повертається 'msg': воркер тоді дає швидку модель.
--   'step'  наступний крок агента на сильній моделі. Дозволено до 5 кроків
--           на кожну зараховану дію (хід агента — до 6 запитів: перший і є
--           дія). Кроків більше, ніж заслужено, — повертається 'req', і
--           воркер дає швидку модель. Без цього скрипт слав би «кроки» на
--           сильній моделі, не витрачаючи жодної дії.
--   'req'   крок агента на швидкій моделі.
--   'voice' голос.
--
-- Порція дій: тижні рахуються від дня реєстрації людини (за Києвом).
--   Перші 7 днів — вітальна порція p_acts_welcome на весь цей тиждень.
--   Далі кожні наступні 7 днів — порція p_acts_week. У відповіді є
--   acts_reset — день, коли порція оновиться (щоб показати людині).
--   Чому не «понеділок–неділя»: тоді людина, що зареєструвалась у неділю,
--   мала б вітальну порцію, порцію за один день і ще одну з понеділка.
--   Порції приходять параметрами, бо їх задає воркер (змінні оточення),
--   і міняти їх можна без SQL.
--
-- Що може людина, викликавши функцію напряму (публічний ключ і власний
-- токен у неї є):
--   • витратити ВЛАСНУ порцію порад, дій чи кроків — так;
--   • скинути, зменшити чи прочитати чужий рядок — ні;
--   • отримати сильну модель — ні: модель обирає воркер за СВОЇМ викликом
--     зі СВОЇМИ порціями, а не за тим, що назвала людина;
--   • роздути спільне число all, щоб закрити AI всім, — обмежено: внесок
--     однієї людини в all не більший за 300 на день, скільки б вона не
--     кликала. Лишається властивість будь-якої спільної стелі: багато
--     акаунтів разом можуть її вичерпати. Тому воркер на спільній стелі
--     має переходити на швидку модель, а не відмовляти всім;
--   • підглянути чужу активність через all — ні: число віддається
--     округленим до сотень.
--
-- Чому функція SECURITY DEFINER (виняток із правила, свідомо):
--   Якби таблиця була відкрита людині через RLS «лише свої рядки», людина
--   могла б сама переписати собі msgs = 0 і обійти ліміт. Тому таблиця
--   закрита повністю (схема private, жодних прав), а єдині двері — ця
--   функція. Вона вміє лише одне: додати 1 ТОМУ, хто кличе (auth.uid()),
--   і прочитати свої ж числа. Чужий рядок, зменшення, видалення — неможливі.
--   search_path = '' — щоб ніхто не підсунув свою таблицю з тим самим іменем.
--
-- Одночасні виклики: перед читанням лічильника функція бере замок на цю
-- людину до кінця виклику. Без нього десять запитів-дій, надісланих в одну
-- мить, усі побачили б «порція ще є» і пройшли б.
--
-- Сторонні застосунки (конектор Claude): пропуск із client_id функцію не
-- кличе — відмова (так само, як воркер не пускає їх до AI).
-- Анонімний вхід (якщо його колись увімкнуть): дій нема, лише поради —
-- інакше кожен новий анонімний акаунт давав би нову вітальну порцію.
--
-- Відомий залишок: людина може видалити акаунт і зареєструватись знову
-- (або завести другу пошту) — і отримає нову вітальну порцію. Обмежує це
-- підтвердження пошти при реєстрації й розмір самої порції.
--
-- День рахуємо за Києвом: «завтра знову» має означати північ людини.
-- Старі рядки (старші за 60 днів) прибираються самі, зрідка.
-- Видалення акаунта забирає й рядки (on delete cascade).
--
-- Гарантії:
--  • user_data і її правила файл НЕ чіпає;
--  • усе в одній транзакції: впаде посередині — не зміниться нічого;
--  • можна запускати повторно — нічого не задвоїться; якщо раніше
--    запускали першу чернетку (без дій), файл сам додасть колонки
--    і замінить стару функцію ai_use(text);
--  • прибрати: 04-ai-usage-undo.sql. Воркер без цієї функції не ламається:
--    він тоді дає лише швидку модель і рахує приблизно, у пам'яті.
--
-- Перед запуском у живій базі: дописати лічильник у політику приватності
-- (docs/legal/privacy-policy.*.md) — там його ще нема.
--
-- Перевірка: tools/test-ai-usage.mjs (локальна база PGlite, живу не чіпає).
-- Чого тест не бачить: справжню одночасність (у PGlite одне з'єднання) і
-- виклик через REST справжнього Supabase — це перевіряється наживо двома
-- тестовими акаунтами після запуску.
-- ═══════════════════════════════════════════════════════════════════

begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.ai_usage (
  user_id uuid    not null references auth.users (id) on delete cascade,
  day     date    not null,
  msgs    integer not null default 0,
  reqs    integer not null default 0,
  voice   integer not null default 0,
  primary key (user_id, day)
);
alter table private.ai_usage add column if not exists acts  integer not null default 0;
alter table private.ai_usage add column if not exists steps integer not null default 0;
create index if not exists ai_usage_day_idx on private.ai_usage (day);

alter table private.ai_usage enable row level security;   -- правил нема = через API не видно нікому
revoke all on private.ai_usage from public, anon, authenticated;

drop function if exists public.ai_use(text);               -- перша чернетка: один параметр

create or replace function public.ai_use(
  p_kind         text,
  p_acts_week    integer default 0,
  p_acts_welcome integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid     uuid  := auth.uid();
  claims  jsonb := auth.jwt();
  d       date  := (now() at time zone 'Europe/Kyiv')::date;
  kind    text  := p_kind;
  born    date;          -- день реєстрації за Києвом
  age     integer;       -- скільки днів акаунту
  welcome boolean;       -- чи ще триває вітальний тиждень
  a_from  date;          -- початок поточного тижня людини
  a_lim   integer;       -- порція дій на цей тиждень
  a_used  bigint;        -- скільки з неї вже витрачено
  s_left  bigint;        -- скільки кроків на сильній моделі ще заслужено
  r       private.ai_usage;
  tot     bigint;
begin
  if uid is null then
    raise exception 'ai_use: потрібен вхід' using errcode = '28000';
  end if;
  -- пропуск стороннього застосунку має поле client_id (навіть порожнє) — відмова, як у 03-delete-account.sql
  if (claims ->> 'client_id') is not null then
    raise exception 'ai_use: лише для самого Frequency' using errcode = '42501';
  end if;
  if kind is null or kind not in ('msg', 'act', 'step', 'req', 'voice') then
    raise exception 'ai_use: невідомий вид %', left(coalesce(p_kind, '(порожньо)'), 20) using errcode = '22023';
  end if;

  select (u.created_at at time zone 'Europe/Kyiv')::date into born
    from auth.users u where u.id = uid;
  if born is null then
    raise exception 'ai_use: акаунта вже нема' using errcode = '28000';
  end if;

  -- замок на цю людину до кінця виклику: одночасні виклики стають у чергу
  perform pg_advisory_xact_lock(7104, hashtext(uid::text));

  age     := greatest(d - born, 0);
  welcome := age < 7;
  a_from  := born + 7 * (age / 7);
  a_lim   := greatest(coalesce(case when welcome then p_acts_welcome else p_acts_week end, 0), 0);
  if (claims ->> 'is_anonymous') = 'true' then
    a_lim := 0;
  end if;

  select coalesce(sum(a.acts), 0) into a_used
    from private.ai_usage a where a.user_id = uid and a.day >= a_from;

  -- порція дій скінчилась → це порада
  if kind = 'act' and a_used >= a_lim then
    kind := 'msg';
  end if;

  -- крок на сильній моделі — лише всередині зарахованої дії: до 5 на дію,
  -- рахуємо за вчора й сьогодні (хід агента може перейти через північ)
  if kind = 'step' then
    select coalesce(sum(a.acts), 0) * 5 - coalesce(sum(a.steps), 0) into s_left
      from private.ai_usage a where a.user_id = uid and a.day >= d - 1;
    if s_left <= 0 then
      kind := 'req';
    end if;
  end if;

  insert into private.ai_usage as u (user_id, day, msgs, acts, steps, reqs, voice)
  values (uid, d,
          (kind = 'msg')::int,
          (kind = 'act')::int,
          (kind = 'step')::int,
          (kind in ('msg', 'act', 'step', 'req'))::int,
          (kind = 'voice')::int)
  on conflict (user_id, day) do update
     set msgs  = u.msgs  + excluded.msgs,
         acts  = u.acts  + excluded.acts,
         steps = u.steps + excluded.steps,
         reqs  = u.reqs  + excluded.reqs,
         voice = u.voice + excluded.voice
  returning u.* into r;

  if kind = 'act' then a_used := a_used + 1; end if;

  -- спільне число за сьогодні: внесок однієї людини — не більше 300
  select coalesce(sum(least(a.reqs::bigint + a.voice::bigint, 300)), 0) into tot
    from private.ai_usage a where a.day = d;

  -- прибирання: приблизно раз на 200 викликів, рядки старші за 60 днів
  if random() < 0.005 then
    delete from private.ai_usage a where a.day < d - 60;
  end if;

  return jsonb_build_object(
    'day', d, 'kind', kind,
    'msgs', r.msgs, 'acts', r.acts, 'steps', r.steps, 'reqs', r.reqs, 'voice', r.voice,
    'acts_used', a_used, 'acts_limit', a_lim, 'acts_reset', a_from + 7, 'welcome', welcome,
    'all', (tot / 100) * 100);                              -- округлено до сотень: чужу активність не видно
end
$$;

revoke all on function public.ai_use(text, integer, integer) from public, anon;
grant execute on function public.ai_use(text, integer, integer) to authenticated;

commit;

-- ── Звірка після запуску (лише читання) ──
select
  (select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.proname = 'ai_use')                                        as functions_named_ai_use,  -- має бути 1
  has_function_privilege('anon', 'public.ai_use(text, integer, integer)', 'execute')             as anon_can_call,           -- має бути false
  has_function_privilege('authenticated', 'public.ai_use(text, integer, integer)', 'execute')    as signed_in_can_call,      -- має бути true
  has_table_privilege('authenticated', 'private.ai_usage', 'select')                             as signed_in_can_read;      -- має бути false
