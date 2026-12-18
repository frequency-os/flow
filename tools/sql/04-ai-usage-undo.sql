-- Frequency · прибрати лічильник AI (04-ai-usage.sql).
-- Воркер після цього не ламається: рахує приблизно, у пам'яті.
-- Лічильники за всі дні зникнуть — це лише числа, не дані людей.
drop function if exists public.ai_use(text);
drop table if exists private.ai_usage;
