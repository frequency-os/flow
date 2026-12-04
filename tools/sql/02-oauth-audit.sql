-- ═══════════════════════════════════════════════════════════════════════
-- Frequency · ОГЛЯД: що в базі доступне тому, хто увійшов (ЛИШЕ ЧИТАННЯ)
--
-- Навіщо: замок 02-oauth-lock.sql закриває таблицю user_data. Цей запит
-- показує, чи є в базі ЩЕ щось (інші таблиці, функції), до чого дістався б
-- пропуск стороннього застосунку (конектор Claude), — щоб закрити й це.
--
-- Нічого не змінює. Запускати можна будь-коли й скільки завгодно.
-- Як: Supabase → SQL Editor → New query → вставити ВЕСЬ файл → Run →
-- скопіювати таблицю результатів і кинути Claude.
-- ═══════════════════════════════════════════════════════════════════════

select 'таблиця' as what,
       c.relname::text as name,
       format('rls=%s; увійшов: читати=%s додати=%s змінити=%s стерти=%s; без входу: читати=%s',
              c.relrowsecurity,
              has_table_privilege('authenticated', c.oid, 'select'),
              has_table_privilege('authenticated', c.oid, 'insert'),
              has_table_privilege('authenticated', c.oid, 'update'),
              has_table_privilege('authenticated', c.oid, 'delete'),
              has_table_privilege('anon', c.oid, 'select')) as details
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'public' and c.relkind in ('r', 'v', 'm', 'p')

union all
select 'функція',
       p.proname::text,
       format('security_definer=%s; аргументи=(%s)', p.prosecdef, pg_get_function_identity_arguments(p.oid))
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public' and has_function_privilege('authenticated', p.oid, 'execute')

union all
select 'правило',
       tablename || ' · ' || policyname,
       format('%s %s для %s; using=%s; check=%s', permissive, cmd, roles::text, coalesce(qual, '—'), coalesce(with_check, '—'))
  from pg_policies
 where schemaname = 'public'

 order by 1, 2;
