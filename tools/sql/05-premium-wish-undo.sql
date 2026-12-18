-- Frequency · прибрати список «Хочу Premium» (05-premium-wish.sql).
-- Позначки зникнуть. Застосунок після цього не ламається: кнопка покаже,
-- що зберегти бажання не вдалося.
-- Список зникає БЕЗПОВОРОТНО. Спершу запиши, скільки в ньому людей:
--   select count(*) from private.premium_wish;
drop function if exists public.want_premium(boolean);
drop table if exists private.premium_wish;
