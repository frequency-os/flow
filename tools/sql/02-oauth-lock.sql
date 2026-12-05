-- ═══════════════════════════════════════════════════════════════════════
-- Frequency · ЗАМОК ДЛЯ СТОРОННІХ ЗАСТОСУНКІВ (конектор Claude), 04.12.2026
--
-- Навіщо: коли ти натискаєш «Дозволити» на сторінці згоди, Supabase видає
-- сторонньому застосунку (Claude) пропуск від ТВОГО імені. Без цього файлу
-- такий пропуск міг би все, що можеш ти: читати щоденник, міняти й стирати.
-- Цей файл каже базі: «пропуск стороннього застосунку —
--   • НЕ може нічого додати, змінити чи видалити;
--   • може ЧИТАТИ усі твої розділи, КРІМ фото (рядки 'photo:…')».
--   (05.12.2026 Ярослав вирішив «роби все»: до того читати можна було
--   лише goals_data.)
--
-- Як база їх розрізняє: у пропуску стороннього застосунку є поле client_id
-- (хто саме просив доступ). У пропуску звичайного входу у Frequency цього
-- поля НЕМА (звірено 04.12.2026 на тестовому акаунті) — тому сам застосунок
-- цей замок не зачіпає взагалі.
--
-- Як це зроблено: «обмежувальні» правила (AS RESTRICTIVE). Вони не дають
-- нових прав, а лише ЗВУЖУЮТЬ наявні: рядок проходить, якщо дозволяють і
-- старі правила «лише свої рядки», і ці нові. Старі правила файл НЕ чіпає.
-- Правила без «to …» — діють на всі ролі, а не лише на «authenticated»:
-- якщо Supabase колись видасть сторонньому пропуску іншу роль, замок усе
-- одно спрацює.
--
-- Що відкрито: цілі й план, папки, щоденник, Гаманець, чати з Флоу,
-- налаштування — усе, що застосунок кладе в хмару. Закрито лише фото, що
-- лежать окремими рядками 'photo:…'. УВАГА: частина картинок (фото-блоки й
-- обкладинки в папках, аватарка) лежить base64 усередині звичайних розділів
-- (board, custom_avatar_v1) — їх конектор побачить; сторінка згоди так і пише. Ключів доступу в user_data нема: ключ
-- моделі живе на воркері Флоу, а ai_endpoint — це лише адреса.
--
-- ЧОГО ЦЕЙ ФАЙЛ НЕ ЗАКРИВАЄ (перевірити наживо на тестовому акаунті, перш
-- ніж додавати запис «Claude» в OAuth Apps): сам вхід Supabase (зміна пошти
-- чи пароля стороннім пропуском), інші таблиці й функції бази — їх показує
-- 02-oauth-audit.sql.
--
-- Гарантії:
--  • даних у user_data файл не змінює — лише додає 4 правила;
--  • можна запускати повторно — нічого не задвоїться;
--  • прибрати: 02-oauth-lock-undo.sql.
--
-- Як запускати: Supabase → SQL Editor → New query → вставити ВЕСЬ файл → Run.
-- ЗАПУСКАТИ ДО того, як вмикати Authentication → OAuth Server.
-- Після запуску: npm run test:rls — має бути зелений (застосунок пише як раніше).
--
-- Звузити назад до списку: у правилі «oauth lock: select» замінити умову
-- на key in ('goals_data', …) і запустити файл знову.
-- ═══════════════════════════════════════════════════════════════════════

begin;

-- 1) Читати — лише розділи зі списку
drop policy if exists "oauth lock: select" on public.user_data;
create policy "oauth lock: select" on public.user_data
  as restrictive for select
  using (
    (select auth.jwt() ->> 'client_id') is null      -- звичайний вхід: без змін
    or key not like 'photo:%'                        -- сторонній застосунок: усе, крім фото
  );

-- 2) Додавати — лише звичайний вхід
drop policy if exists "oauth lock: insert" on public.user_data;
create policy "oauth lock: insert" on public.user_data
  as restrictive for insert
  with check ( (select auth.jwt() ->> 'client_id') is null );

-- 3) Змінювати — лише звичайний вхід
drop policy if exists "oauth lock: update" on public.user_data;
create policy "oauth lock: update" on public.user_data
  as restrictive for update
  using      ( (select auth.jwt() ->> 'client_id') is null )
  with check ( (select auth.jwt() ->> 'client_id') is null );

-- 4) Видаляти — лише звичайний вхід
drop policy if exists "oauth lock: delete" on public.user_data;
create policy "oauth lock: delete" on public.user_data
  as restrictive for delete
  using ( (select auth.jwt() ->> 'client_id') is null );

commit;

-- Перевірка (лише читання): має бути 4 рядки з permissive = RESTRICTIVE,
-- а старі правила «лише свої рядки» — на місці, як були.
select policyname, permissive, cmd, roles, qual, with_check
  from pg_policies
 where schemaname = 'public' and tablename = 'user_data'
 order by permissive, cmd;
