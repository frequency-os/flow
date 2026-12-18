-- ═══════════════════════════════════════════════════════════════════════
-- Frequency · ЛІЧИЛЬНИК AI НА ДЕНЬ, 18.12.2026
--
-- Навіщо: безкоштовна людина, що увійшла, має денну порцію AI (рішення
-- 18.12: запуск на сайті безкоштовно). Воркер мусить знати, скільки вона
-- вже витратила СЬОГОДНІ. Рахувати в пам'яті воркера чесно не вийде:
-- копій воркера кілька, і після перезапуску рахунок з нуля. Тому рахує
-- база — вона одна на всіх.
--
-- Що додає:
--   • private.ai_usage — рядок «людина × день»: msgs (повідомлення людини),
--     reqs (усі запити розмови, бо хід агента — кілька запитів), voice
--     (голос). Лише числа: ні тексту, ні того, про що питали.
--   • public.ai_use(p_kind) — «+1 і скажи, скільки вже». Кличе воркер
--     із токеном людини. Повертає {day, msgs, reqs, voice, all}, де all —
--     усі запити всіх людей сьогодні (для спільної стелі).
--
-- Чому функція SECURITY DEFINER (виняток із правила, свідомо):
--   Якби таблиця була відкрита людині через RLS «лише свої рядки», людина
--   могла б сама переписати собі msgs = 0 і обійти ліміт. Тому таблиця
--   закрита повністю (схема private, жодних прав), а єдині двері — ця
--   функція. Вона вміє лише одне: додати 1 ТОМУ, хто кличе (auth.uid()),
--   і прочитати свої ж числа. Чужий рядок, зменшення, видалення — неможливі.
--   Найгірше, що людина може зробити, викликавши її напряму, — витратити
--   власну порцію.
--   search_path = '' — щоб ніхто не підсунув свою таблицю з тим самим іменем.
--
-- Сторонні застосунки (конектор Claude): пропуск із client_id функцію не
-- кличе — відмова (так само, як воркер не пускає їх до AI).
--
-- День рахуємо за Києвом: «завтра знову» має означати північ людини.
-- Старі рядки (старші за 60 днів) прибираються самі, зрідка.
-- Видалення акаунта забирає й рядки (on delete cascade).
--
-- Гарантії:
--  • user_data і її правила файл НЕ чіпає;
--  • можна запускати повторно — нічого не задвоїться;
--  • прибрати: 04-ai-usage-undo.sql. Воркер без цієї функції не ламається:
--    він тоді рахує приблизно, у пам'яті (див. worker/flow-ai-worker.js).
-- ═══════════════════════════════════════════════════════════════════════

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
create index if not exists ai_usage_day_idx on private.ai_usage (day);

alter table private.ai_usage enable row level security;   -- правил нема = через API не видно нікому
revoke all on private.ai_usage from public, anon, authenticated;

create or replace function public.ai_use(p_kind text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  d   date := (now() at time zone 'Europe/Kyiv')::date;
  r   private.ai_usage;
  tot bigint;
begin
  if uid is null then
    raise exception 'ai_use: потрібен вхід' using errcode = '28000';
  end if;
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'ai_use: лише для самого Frequency' using errcode = '42501';
  end if;
  if p_kind is null or p_kind not in ('msg', 'req', 'voice') then
    raise exception 'ai_use: невідомий вид %', p_kind using errcode = '22023';
  end if;

  insert into private.ai_usage as u (user_id, day, msgs, reqs, voice)
  values (uid, d,
          (p_kind = 'msg')::int,
          (p_kind in ('msg', 'req'))::int,
          (p_kind = 'voice')::int)
  on conflict (user_id, day) do update
     set msgs  = u.msgs  + excluded.msgs,
         reqs  = u.reqs  + excluded.reqs,
         voice = u.voice + excluded.voice
  returning u.* into r;

  select coalesce(sum(a.reqs + a.voice), 0) into tot
    from private.ai_usage a where a.day = d;

  -- прибирання: приблизно раз на 200 викликів, рядки старші за 60 днів
  if random() < 0.005 then
    delete from private.ai_usage a where a.day < d - 60;
  end if;

  return jsonb_build_object('day', d, 'msgs', r.msgs, 'reqs', r.reqs, 'voice', r.voice, 'all', tot);
end
$$;

revoke all on function public.ai_use(text) from public, anon;
grant execute on function public.ai_use(text) to authenticated;

-- ── Звірка після запуску (лише читання) ──
select
  (select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.proname = 'ai_use')                          as function_exists,
  has_function_privilege('anon', 'public.ai_use(text)', 'execute')                 as anon_can_call,      -- має бути false
  has_function_privilege('authenticated', 'public.ai_use(text)', 'execute')        as signed_in_can_call, -- має бути true
  has_table_privilege('authenticated', 'private.ai_usage', 'select')               as signed_in_can_read; -- має бути false
