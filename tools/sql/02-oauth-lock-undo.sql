-- ═══════════════════════════════════════════════════════════════════════
-- Frequency · ПРИБРАТИ замок для сторонніх застосунків (відкат 02-oauth-lock.sql)
--
-- УВАГА: без замка пропуск стороннього застосунку (конектор Claude) може все,
-- що можеш ти сам: читати всі розділи, міняти й стирати. Тому СПЕРШУ вимкни
-- Authentication → OAuth Server (або видали запис «Claude» в OAuth Apps),
-- і лише потім запускай цей файл.
--
-- Даних у user_data файл не чіпає. Старі правила «лише свої рядки» лишаються.
-- ═══════════════════════════════════════════════════════════════════════

begin;
drop policy if exists "oauth lock: select" on public.user_data;
drop policy if exists "oauth lock: insert" on public.user_data;
drop policy if exists "oauth lock: update" on public.user_data;
drop policy if exists "oauth lock: delete" on public.user_data;
commit;

-- Перевірка: має бути 0
select count(*) as oauth_lock_left
  from pg_policies
 where schemaname = 'public' and tablename = 'user_data' and policyname like 'oauth lock:%';
