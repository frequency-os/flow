-- ═══════════════════════════════════════════════════════════════════
-- Frequency · СПИСОК «ХОЧУ PREMIUM», 18.12.2026
-- ЧЕРНЕТКА: у живій базі НЕ запущено. Запускає лише Ярослав, після «так».
--
-- Навіщо: рішення 18.12 (бриф, розділ 18) — запуск безкоштовний, оплата
-- в січні. Коли безкоштовні дії AI Core скінчились, людина бачить картку
-- з кнопкою «Хочу Premium». Кнопка ставить тут одну позначку. Так власник
-- знає, скільки людей готові платити, ще до того, як оплату збудовано.
--
-- Що додає:
--   • private.premium_wish — рядок «людина + коли натиснула». Більше нічого:
--     ні пошти, ні тексту. Хто це — видно лише через auth.users у панелі.
--   • public.want_premium(p_on) — поставити позначку (true, типово) або
--     зняти її (false: людина передумала). Повертає {on, since}.
--
-- Чому таблиця закрита і функція SECURITY DEFINER (виняток, свідомо):
--   список — справа власника, людям він не потрібен. Через функцію людина
--   може лише поставити чи зняти ВЛАСНУ позначку (auth.uid()); чужих не
--   бачить і не чіпає. search_path = '' — від підміни таблиць.
--
-- Сторонні застосунки (конектор Claude, пропуск із client_id) — відмова.
-- Видалення акаунта забирає й позначку (on delete cascade).
--
-- Як власнику подивитись (SQL Editor, лише читання):
--   select count(*) from private.premium_wish;
--   select date_trunc('day', at) as day, count(*) from private.premium_wish group by 1 order by 1;
--
-- Гарантії: user_data не чіпає; усе в одній транзакції; можна запускати
-- повторно; прибрати — 05-premium-wish-undo.sql.
--
-- Перед запуском у живій базі: дописати позначку в політику приватності
-- (docs/legal/privacy-policy.*.md) — там її ще нема.
-- Перевірка: tools/test-ai-usage.mjs (локальна база PGlite, живу не чіпає).
-- ═══════════════════════════════════════════════════════════════════

begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.premium_wish (
  user_id uuid        primary key references auth.users (id) on delete cascade,
  at      timestamptz not null default now()
);

alter table private.premium_wish enable row level security;   -- правил нема = через API не видно нікому
revoke all on private.premium_wish from public, anon, authenticated;

create or replace function public.want_premium(p_on boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid   uuid := auth.uid();
  since timestamptz;
begin
  if uid is null then
    raise exception 'want_premium: потрібен вхід' using errcode = '28000';
  end if;
  -- пропуск стороннього застосунку має поле client_id (навіть порожнє) — відмова, як у 03-delete-account.sql
  if (auth.jwt() ->> 'client_id') is not null then
    raise exception 'want_premium: лише для самого Frequency' using errcode = '42501';
  end if;

  if coalesce(p_on, true) then
    insert into private.premium_wish (user_id) values (uid)
    on conflict (user_id) do nothing;                         -- повторне натискання дати не міняє
    select w.at into since from private.premium_wish w where w.user_id = uid;
    return jsonb_build_object('on', true, 'since', since);
  end if;

  delete from private.premium_wish w where w.user_id = uid;
  return jsonb_build_object('on', false, 'since', null);
end
$$;

revoke all on function public.want_premium(boolean) from public, anon;
grant execute on function public.want_premium(boolean) to authenticated;

commit;

-- ── Звірка після запуску (лише читання) ──
select
  has_function_privilege('anon', 'public.want_premium(boolean)', 'execute')           as anon_can_call,       -- має бути false
  has_function_privilege('authenticated', 'public.want_premium(boolean)', 'execute')  as signed_in_can_call,  -- має бути true
  has_table_privilege('authenticated', 'private.premium_wish', 'select')              as signed_in_can_read;  -- має бути false
