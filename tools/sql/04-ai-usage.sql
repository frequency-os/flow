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
-- Що додає (усе в закритій схемі private):
--   • ai_usage  — рядок «людина × день»:
--       msgs  — поради (нові повідомлення людини на швидкій моделі),
--       acts  — дії (нові повідомлення людини на сильній моделі),
--       steps — кроки агента на сильній моделі всередині дії,
--       reqs  — усі запити розмови (хід агента — кілька запитів),
--       voice — голос.
--     Лише числа: ні тексту, ні того, про що питали.
--   • ai_turn   — рядок на людину: скільки кроків лишилось у поточній дії.
--   • ai_config — один рядок із числами порцій (див. нижче).
--   • public.ai_use(p_kind) — «+1 і скажи, скільки вже». Кличе воркер із
--     токеном людини.
--
-- Числа порцій лежать у базі, а не приходять параметрами. Функцію може
-- викликати й сама людина (публічний ключ і власний токен у неї є), тому
-- все, що приходить у виклику, — це слова людини, а не воркера. Єдине,
-- що вона обирає, — вид запиту; скільки їй можна, вирішує рядок ai_config.
--
--   Подивитись:  select * from private.ai_config;
--   Змінити:     update private.ai_config set acts_week = 5;
--     advice_day     порад на день;
--     acts_week      дій на тиждень;
--     acts_welcome   дій на перший тиждень після реєстрації (тримати
--                    невеликим: новий акаунт — нова вітальна порція);
--     voice_day      голосових запитів на день;
--     strong_day_all спільна стеля: скільки запитів до сильної моделі на
--                    день від усіх людей разом. Понад неї дії стають
--                    порадами всім — це запобіжник для гаманця.
--   Стартові числа — з рішення 18.12; у брифі вони названі стартовими.
--
-- Види (p_kind) і що повертається в полі kind:
--   'msg'   порада. Завжди 'msg'. Закриває поточну дію: кроків більше нема.
--   'act'   дія. Порція скінчилась або досягнуто спільної стелі —
--           рахується як порада і повертається 'msg': воркер дає швидку
--           модель.
--   'step'  наступний крок агента на сильній моделі. Кожна зарахована дія
--           дає 5 кроків на 30 хвилин (хід агента — до 6 запитів: перший і
--           є дія). Кроків нема — повертається 'req', воркер дає швидку.
--   'req'   крок агента на швидкій моделі.
--   'voice' голос.
--
-- Порція дій: тижні рахуються від дня реєстрації людини (за Києвом).
--   Перші 7 днів — вітальна порція на весь цей тиждень, далі кожні
--   наступні 7 днів — тижнева. У відповіді є acts_reset — день, коли
--   порція оновиться (щоб показати людині).
--   Чому не «понеділок–неділя»: тоді людина, що зареєструвалась у неділю,
--   мала б вітальну порцію, порцію за один день і ще одну з понеділка.
--
-- Що може людина, викликавши функцію напряму:
--   • витратити ВЛАСНУ порцію порад, дій чи голосу — так, і тільки;
--   • збільшити собі порцію, скинути чи зменшити лічильник — ні;
--   • прочитати чи змінити чужий рядок — ні;
--   • дізнатись про інших — лише «так/ні», чи досягнуто спільної стелі.
--
-- Чому функція SECURITY DEFINER (виняток із правила, свідомо):
--   Якби таблиця була відкрита людині через RLS «лише свої рядки», людина
--   могла б сама переписати собі msgs = 0 і обійти ліміт. Тому таблиці
--   закриті повністю (схема private, жодних прав), а єдині двері — ця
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
-- Анонімний вхід (якщо його колись увімкнуть): дій нема, лише поради.
--
-- Відомий залишок: людина може видалити акаунт і зареєструватись знову
-- (або завести другу пошту) — і отримає нову вітальну порцію. Обмежують
-- це підтвердження пошти при реєстрації, розмір вітальної порції і
-- спільна стеля strong_day_all.
--
-- День рахуємо за Києвом: «завтра знову» має означати північ людини.
-- Старі рядки (старші за 60 днів) прибираються самі, зрідка.
-- Видалення акаунта забирає й рядки (on delete cascade).
--
-- Гарантії:
--  • user_data і її правила файл НЕ чіпає;
--  • усе в одній транзакції: впаде посередині — не зміниться нічого;
--  • можна запускати повторно — нічого не задвоїться, змінені числа
--    порцій не скинуться; якщо раніше запускали першу чернетку, файл сам
--    додасть колонки й замінить стару функцію;
--  • прибрати: 04-ai-usage-undo.sql. Воркер без цієї функції не ламається:
--    він тоді дає лише швидку модель і рахує приблизно, у пам'яті.
--
-- Перед запуском у живій базі: дописати лічильник у політику приватності
-- (docs/legal/privacy-policy.*.md) — там його ще нема; перевірити в
-- Supabase, що вхід поштою вимагає підтвердження, а анонімний вимкнено.
--
-- Перевірка: tools/test-ai-usage.mjs (локальна база PGlite, живу не чіпає;
-- там же — справжній воркер проти цього файла).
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

create table if not exists private.ai_turn (
  user_id    uuid        primary key references auth.users (id) on delete cascade,
  steps_left integer     not null default 0,
  at         timestamptz not null default now()
);

create table if not exists private.ai_config (
  id             boolean primary key default true check (id),      -- рядок лише один
  advice_day     integer not null default 15   check (advice_day     between 0 and 500),
  acts_week      integer not null default 3    check (acts_week      between 0 and 100),
  acts_welcome   integer not null default 30   check (acts_welcome   between 0 and 100),
  voice_day      integer not null default 30   check (voice_day      between 0 and 300),
  strong_day_all integer not null default 1000 check (strong_day_all between 0 and 1000000)
);
insert into private.ai_config (id) values (true) on conflict (id) do nothing;

-- правил нема = через API не видно нікому
alter table private.ai_usage  enable row level security;
alter table private.ai_turn   enable row level security;
alter table private.ai_config enable row level security;
revoke all on private.ai_usage, private.ai_turn, private.ai_config from public, anon, authenticated;

drop function if exists public.ai_use(text, integer, integer);   -- попередні чернетки
drop function if exists public.ai_use(text);

create function public.ai_use(p_kind text)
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
  cfg     private.ai_config;
  born    date;          -- день реєстрації за Києвом
  age     integer;       -- скільки днів акаунту
  welcome boolean;       -- чи ще триває вітальний тиждень
  a_from  date;          -- початок поточного тижня людини
  a_lim   integer;       -- порція дій на цей тиждень
  a_used  bigint;        -- скільки з неї вже витрачено
  busy    boolean := false;  -- спільну стелю сильної моделі досягнуто
  s_all   bigint;
  t       private.ai_turn;
  r       private.ai_usage;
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

  select c.* into cfg from private.ai_config c where c.id;
  if not found then
    raise exception 'ai_use: нема рядка з порціями (private.ai_config)' using errcode = '55000';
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
  a_lim   := case when welcome then cfg.acts_welcome else cfg.acts_week end;
  if (claims ->> 'is_anonymous') = 'true' then
    a_lim := 0;
  end if;

  select coalesce(sum(a.acts), 0) into a_used
    from private.ai_usage a where a.user_id = uid and a.day >= a_from;

  -- спільна стеля сильної моделі: рахуємо лише тоді, коли її просять
  if kind in ('act', 'step') then
    select coalesce(sum(a.acts::bigint + a.steps::bigint), 0) into s_all
      from private.ai_usage a where a.day = d;
    busy := s_all >= cfg.strong_day_all;
  end if;

  -- порція дій скінчилась або спільна стеля → це порада
  if kind = 'act' and (busy or a_used >= a_lim) then
    kind := 'msg';
  end if;

  -- крок на сильній моделі — лише всередині зарахованої дії
  if kind = 'step' then
    select x.* into t from private.ai_turn x where x.user_id = uid;
    if busy or not found or t.steps_left <= 0 or t.at < now() - interval '30 minutes' then
      kind := 'req';
    end if;
  end if;

  if kind = 'act' then
    insert into private.ai_turn as x (user_id, steps_left, at) values (uid, 5, now())
    on conflict (user_id) do update set steps_left = 5, at = now();   -- саме 5, а не «плюс 5»: кроки не накопичуються
  elsif kind = 'step' then
    update private.ai_turn x set steps_left = x.steps_left - 1 where x.user_id = uid;
  elsif kind = 'msg' then
    update private.ai_turn x set steps_left = 0 where x.user_id = uid;   -- порада закриває дію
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

  -- прибирання: приблизно раз на 200 викликів, рядки старші за 60 днів
  if random() < 0.005 then
    delete from private.ai_usage a where a.day < d - 60;
  end if;

  return jsonb_build_object(
    'day', d, 'kind', kind, 'busy', busy,
    'msgs', r.msgs, 'acts', r.acts, 'steps', r.steps, 'reqs', r.reqs, 'voice', r.voice,
    'acts_used', a_used, 'acts_limit', a_lim, 'acts_reset', a_from + 7, 'welcome', welcome,
    'advice_limit', cfg.advice_day, 'voice_limit', cfg.voice_day,
    'reqs_limit', (cfg.advice_day + a_lim) * 6 + 30);       -- хід агента — до 6 запитів
end
$$;

revoke all on function public.ai_use(text) from public, anon;
grant execute on function public.ai_use(text) to authenticated;

commit;

-- ── Звірка після запуску (лише читання) ──
select
  (select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.proname = 'ai_use')                       as functions_named_ai_use,  -- має бути 1
  has_function_privilege('anon', 'public.ai_use(text)', 'execute')              as anon_can_call,           -- має бути false
  has_function_privilege('authenticated', 'public.ai_use(text)', 'execute')     as signed_in_can_call,      -- має бути true
  has_table_privilege('authenticated', 'private.ai_usage', 'select')            as signed_in_can_read,      -- має бути false
  has_table_privilege('authenticated', 'private.ai_config', 'update')           as signed_in_can_set_limits, -- має бути false
  (select count(*) from private.ai_config)                                      as config_rows;             -- має бути 1
