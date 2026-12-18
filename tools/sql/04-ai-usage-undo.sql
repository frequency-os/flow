-- Frequency · прибрати лічильник AI (04-ai-usage.sql).
-- Воркер після цього не ламається: дає лише швидку модель і рахує приблизно,
-- у пам'яті. Лічильники за всі дні зникнуть — це лише числа, не дані людей;
-- порції дій у всіх почнуться з нуля.
drop function if exists public.ai_use(text, integer, integer);
drop function if exists public.ai_use(text);               -- перша чернетка
drop table if exists private.ai_usage;
