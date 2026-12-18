-- Frequency · прибрати лічильник AI (04-ai-usage.sql).
-- Воркер після цього не ламається: дає лише швидку модель і рахує приблизно,
-- у пам'яті. Лічильники за всі дні зникнуть — це лише числа, не дані людей;
-- порції дій у всіх почнуться з нуля. Зникнуть і числа порцій: якщо ти їх
-- міняв, спершу запиши:  select * from private.ai_config;
drop function if exists public.ai_use(text);
drop function if exists public.ai_use(text, integer, integer);   -- попередня чернетка
drop table if exists private.ai_turn;
drop table if exists private.ai_config;
drop table if exists private.ai_usage;
