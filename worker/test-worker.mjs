/* Перевірка воркера без Cloudflare і без грошей.
   Запуск:  node worker/test-worker.mjs [шлях-до-воркера.js]
   Мережу підміняємо: запит до Anthropic не йде, ми лише дивимось,
   ЩО воркер туди відправив би. Так само підміняємо Supabase.      */
import { pathToFileURL } from "node:url";
import path from "node:path";

const file = path.resolve(process.argv[2] || new URL("./flow-ai-worker.js", import.meta.url).pathname);
const worker = (await import(pathToFileURL(file).href)).default;

let sent = [];                       // що воркер відправив «назовні»
let rpc = null;                      // підроблена база: обробник /rest/v1/rpc/ai_use (розділ 10)
let upstream = null;                 // підроблена відповідь Anthropic, якщо треба не «200 ok»
globalThis.fetch = async (url, init = {}) => {
  sent.push({ url: String(url), init });
  if (String(url).includes("/auth/v1/user")) {
    const auth = String((init.headers || {}).authorization || "");
    const ok = auth.startsWith("Bearer good");
    // «Bearer good:<id>» — людина з цим id; решта «good…» — людина u1
    const id = auth.startsWith("Bearer good:") ? auth.slice(12) : "u1";
    return new Response(JSON.stringify(ok ? { id, email: id === "u1" ? "me@example.com" : id + "@example.com" } : { msg: "bad" }),
      { status: ok ? 200 : 401, headers: { "content-type": "application/json" } });
  }
  if (String(url).includes("/rest/v1/rpc/ai_use")) {
    return rpc ? rpc(init) : new Response(JSON.stringify({ code: "PGRST202" }), { status: 404 });
  }
  if (upstream) return upstream();
  return new Response(JSON.stringify({ content: [{ type: "text", text: "ok" }] }),
    { status: 200, headers: { "content-type": "application/json" } });
};
const toAnthropic = () => sent.filter((s) => s.url.includes("api.anthropic.com"));
const lastPayload = () => { const a = toAnthropic(); return a.length ? JSON.parse(a[a.length - 1].init.body) : null; };

const GH = "https://frequency-os.github.io";
let ipN = 0;
async function call({ body = {}, origin = GH, method = "POST", pathName = "/", env = {}, headers = {}, ip } = {}) {
  sent = [];
  const h = { "content-type": "application/json", "cf-connecting-ip": ip || "10.0.0." + (++ipN), ...headers };
  if (origin) h.origin = origin;           // "" — запит зовсім без Origin
  const req = new Request("https://flowai.example.workers.dev" + pathName,
    { method, headers: h, body: method === "POST" ? JSON.stringify(body) : undefined });
  return worker.fetch(req, { ANTHROPIC_API_KEY: "test", ...env });
}
const msgs = [{ role: "user", content: "привіт" }];

let fails = 0;
function check(name, ok, got) {
  if (!ok) fails++;
  console.log((ok ? "✅ " : "❌ ") + name + (ok ? "" : "  → отримали: " + got));
}

/* 1. Системна підказка агента — масив блоків (AI-1) */
{
  await call({ body: { model: "claude-sonnet-4-6", messages: msgs, system: [
    { type: "text", text: "STABLE-персона", cache_control: { type: "ephemeral" } },
    { type: "text", text: "DYNAMIC-дата" },
  ] } });
  const s = (lastPayload() || {}).system;
  const txt = JSON.stringify(s);
  check("масив system не стає «[object Object]»", !txt.includes("[object Object]"), txt);
  check("масив system доходить обома блоками з кеш-позначкою на першому",
    Array.isArray(s) && s.length === 2 && s[0].text === "STABLE-персона" && s[1].text === "DYNAMIC-дата"
      && s[0].cache_control && !s[1].cache_control, txt);
}
/* 2. Рядок system — як раніше */
{
  await call({ body: { messages: msgs, system: "Ти помічник" } });
  const s = (lastPayload() || {}).system;
  check("рядок system → один блок з кешем",
    Array.isArray(s) && s.length === 1 && s[0].text === "Ти помічник" && s[0].cache_control, JSON.stringify(s));
}
/* 3. Чужий сайт */
{
  const r = await call({ origin: "https://evil.example", body: { messages: msgs } });
  check("чужий Origin → 403 і в Anthropic нічого не пішло", r.status === 403 && toAnthropic().length === 0,
    r.status + ", запитів до Anthropic: " + toAnthropic().length);
  const p = await call({ origin: "https://evil.example", method: "OPTIONS" });
  check("чужий Origin, передперевірка OPTIONS → 403", p.status === 403, p.status);
  const ok = await call({ method: "OPTIONS" });
  check("свій сайт, OPTIONS → 204, Origin віддзеркалено, authorization дозволено",
    ok.status === 204 && ok.headers.get("access-control-allow-origin") === GH
      && /authorization/.test(ok.headers.get("access-control-allow-headers") || ""),
    ok.status + " " + ok.headers.get("access-control-allow-origin") + " " + ok.headers.get("access-control-allow-headers"));
  // Origin: null шле чужий сайт з <iframe sandbox="allow-scripts"> — за замовчуванням ні
  const nul = await call({ origin: "null", body: { messages: msgs } });
  check("Origin null (iframe sandbox) за замовчуванням → 403, в Anthropic нічого",
    nul.status === 403 && toAnthropic().length === 0, nul.status + ", запитів до Anthropic: " + toAnthropic().length);
  const nulPre = await call({ origin: "null", method: "OPTIONS" });
  check("Origin null, передперевірка OPTIONS → 403", nulPre.status === 403, nulPre.status);
  // Без Origin — лише скрипти і file:// в Electron; живі клієнти Origin шлють
  const noOrigin = await call({ origin: "", body: { messages: msgs } });
  check("запит без Origin (curl) за замовчуванням → 403", noOrigin.status === 403 && toAnthropic().length === 0,
    noOrigin.status);
  const loose = await call({ origin: "", env: { ALLOWED_ORIGINS: GH + ",none" }, body: { messages: msgs } });
  check("ALLOWED_ORIGINS з «none» → запит без Origin пускаємо", loose.status === 200, loose.status);
  const nulOn = await call({ origin: "null", env: { ALLOWED_ORIGINS: GH + ",null" }, body: { messages: msgs } });
  check("ALLOWED_ORIGINS з «null» → Origin null пускаємо", nulOn.status === 200
    && nulOn.headers.get("access-control-allow-origin") === "null", nulOn.status);
}
/* 4. Живі місця, звідки ходить застосунок */
for (const o of ["app://frequency", "capacitor://localhost", "http://localhost:4173", GH]) {
  const r = await call({ origin: o, body: { messages: msgs } });
  check("Origin " + o + " пускаємо", r.status === 200 && r.headers.get("access-control-allow-origin") === o,
    r.status + " " + r.headers.get("access-control-allow-origin"));
}
{
  const env = { ALLOWED_ORIGINS: "https://x.test" };
  const a = await call({ env, body: { messages: msgs } });
  const b = await call({ env, origin: "https://x.test", body: { messages: msgs } });
  check("ALLOWED_ORIGINS замінює список", a.status === 403 && b.status === 200, a.status + "/" + b.status);
}
/* 5. Opus і стеля відповіді */
{
  const r = await call({ body: { model: "claude-opus-5", stream: true, max_tokens: 64000, messages: msgs } });
  check("Opus без ALLOW_OPUS → відмова 403, в Anthropic нічого", r.status === 403 && toAnthropic().length === 0,
    r.status + ", запитів до Anthropic: " + toAnthropic().length);
  const r2 = await call({ env: { ALLOW_OPUS: "1" }, body: { model: "claude-opus-5", stream: true, max_tokens: 64000, messages: msgs } });
  const p = lastPayload() || {};
  check("Opus з ALLOW_OPUS=1 проходить, але max_tokens ≤ 8192", r2.status === 200 && p.model === "claude-opus-5" && p.max_tokens <= 8192,
    r2.status + " " + p.model + " " + p.max_tokens);
  await call({ body: { model: "claude-sonnet-4-6", stream: true, max_tokens: 64000, messages: msgs } });
  const p2 = lastPayload() || {};
  check("Sonnet зі стрімом просить 64000 → стеля 8192", p2.model === "claude-sonnet-5-5" && p2.max_tokens === 8192,
    p2.model + " " + p2.max_tokens);
  await call({ body: { model: "claude-haiku-4-5-20251001", messages: msgs } });
  check("Haiku з датою в назві лишається Haiku (не дорожчий Sonnet)", (lastPayload() || {}).model === "claude-haiku-5-5",
    (lastPayload() || {}).model);
}
/* 5а. Покоління 5.5 (03.12.2026): старі назви з телефона ведуть на нові */
{
  const got = {};
  for (const m of ["claude-sonnet-5", "claude-sonnet-4-6", "claude-haiku-4-5", "claude-sonnet-5-5", "claude-haiku-5-5", "щось-невідоме"]) {
    await call({ body: { model: m, messages: msgs } });
    got[m] = (lastPayload() || {}).model;
  }
  check("Sonnet 5 / 4.6 / невідома назва → Sonnet 5.5",
    got["claude-sonnet-5"] === "claude-sonnet-5-5" && got["claude-sonnet-4-6"] === "claude-sonnet-5-5"
      && got["claude-sonnet-5-5"] === "claude-sonnet-5-5" && got["щось-невідоме"] === "claude-sonnet-5-5", JSON.stringify(got));
  check("Haiku 4.5 → Haiku 5.5", got["claude-haiku-4-5"] === "claude-haiku-5-5" && got["claude-haiku-5-5"] === "claude-haiku-5-5",
    JSON.stringify(got));

  // Щоденник: Haiku, max_tokens 400, примусовий інструмент
  await call({ body: { model: "claude-haiku-4-5", max_tokens: 400, messages: msgs,
    tools: [{ name: "entry_data", description: "d", input_schema: { type: "object", properties: {} } }],
    tool_choice: { type: "tool", name: "entry_data" } } });
  const h = lastPayload() || {};
  check("Haiku 5.5 без своєї глибини → effort 'low' (роздуми не з'їдають короткі 400 токенів)",
    h.output_config && h.output_config.effort === "low", JSON.stringify(h.output_config));
  check("Haiku 5.5: tool_choice доходить, без temperature/budget_tokens",
    h.tool_choice && h.tool_choice.name === "entry_data" && !("temperature" in h) && !(h.thinking && h.thinking.budget_tokens),
    JSON.stringify({ tc: h.tool_choice, t: h.temperature, th: h.thinking }));

  await call({ body: { model: "claude-haiku-5-5", effort: "high", messages: msgs } });
  check("своя глибина застосунку перемагає типову", ((lastPayload() || {}).output_config || {}).effort === "high",
    JSON.stringify((lastPayload() || {}).output_config));

  await call({ body: { model: "claude-sonnet-5-5", messages: msgs } });
  const s5 = lastPayload() || {};
  check("Sonnet 5.5: роздуми adaptive, глибину не нав'язуємо, thinking не 'disabled'",
    s5.thinking && s5.thinking.type === "adaptive" && !s5.output_config, JSON.stringify({ th: s5.thinking, oc: s5.output_config }));
  await call({ body: { model: "claude-sonnet-5-5", thinking: false, messages: msgs } });
  const s6 = lastPayload() || {};
  check("Sonnet 5.5 з thinking:false → поле просто не шлемо (а не 'disabled', що дає 400)",
    !s6.thinking, JSON.stringify(s6.thinking));
}
/* 6. Невідома адреса */
{
  const r = await call({ pathName: "/translate", body: { text: "Привіт", target: "en" } });
  check("/translate → 404, модель не кличемо", r.status === 404 && toAnthropic().length === 0, r.status);
}
/* 7. Ліміт частоти на IP */
{
  let last;
  for (let i = 0; i < 31; i++) last = await call({ ip: "9.9.9.9", body: { messages: msgs } });
  check("31-й запит за хвилину з однієї IP → 429 з Retry-After",
    last.status === 429 && +last.headers.get("retry-after") > 0, last.status + " " + last.headers.get("retry-after"));
  const other = await call({ ip: "9.9.9.10", body: { messages: msgs } });
  check("інша IP при цьому працює", other.status === 200, other.status);
}
/* 8. Вхід через Supabase */
{
  const r0 = await call({ body: { messages: msgs } });
  check("без SUPABASE_* токен не потрібен (як було)", r0.status === 200, r0.status);
  const env = { SUPABASE_URL: "https://proj.supabase.co", SUPABASE_ANON: "anon" };
  const a = await call({ env, body: { messages: msgs } });
  check("з SUPABASE_*: без токена → 401 (пробний режим сам не вмикається)", a.status === 401 && toAnthropic().length === 0, a.status);
  const b = await call({ env, headers: { authorization: "Bearer bad" }, body: { messages: msgs } });
  check("з SUPABASE_*: чужий/старий токен → 401", b.status === 401 && toAnthropic().length === 0, b.status);
  const c = await call({ env, headers: { authorization: "Bearer good" }, body: { messages: msgs } });
  const asked = sent.find((s) => s.url === "https://proj.supabase.co/auth/v1/user");
  check("з SUPABASE_*: живий токен → 200, питали саме /auth/v1/user", c.status === 200 && !!asked, c.status);
  const d = await call({ env: { ...env, ALLOWED_USERS: "other@example.com" }, headers: { authorization: "Bearer good2" }, body: { messages: msgs } });
  check("ALLOWED_USERS без цієї людини → не пускаємо", d.status === 401 || d.status === 403, d.status);
  // Пропуск стороннього застосунку (конектор Claude): Supabase каже йому «200» (у цьому тесті — бо починається
  // з «good»), але в ньому є позначка client_id — воркер має відмовити сам, не питаючи ні Supabase, ні Anthropic.
  const jwt = (claims) => "good." + Buffer.from(JSON.stringify(claims)).toString("base64url") + ".sig";
  sent = [];
  const e = await call({ env, headers: { authorization: "Bearer " + jwt({ sub: "u1", role: "authenticated", client_id: "c92dbbe5-test" }) }, body: { messages: msgs } });
  check("пропуск стороннього застосунку (є client_id) → 403, AI не чіпаємо", e.status === 403 && toAnthropic().length === 0 && sent.length === 0, `${e.status}, запитів назовні ${sent.length}`);
  const f = await call({ env, headers: { authorization: "Bearer " + jwt({ sub: "u1", role: "authenticated", user_metadata: { name: "Ім'я кирилицею" } }) }, body: { messages: msgs } });
  check("пропуск звичайного входу (без client_id) → 200, як раніше", f.status === 200 && toAnthropic().length === 1, f.status);
  const e2 = await call({ env, headers: { authorization: "Bearer " + jwt({ sub: "u1", client_id: "c92dbbe5-test", user_metadata: { name: "Ім'я кирилицею 🙂" } }) }, body: { messages: msgs } });
  check("client_id разом із кирилицею в імені — так само 403 (розбір не ламається)", e2.status === 403, e2.status);
  const g = await call({ env, headers: { authorization: "Bearer " + jwt({ sub: "u1", client_id: "" }) }, body: { messages: msgs } });
  check("порожній client_id — теж чужий застосунок → 403", g.status === 403, g.status);
}
/* 9. Пробний режим для гостей (04.12.2026) */
{
  const login = { SUPABASE_URL: "https://proj.supabase.co", SUPABASE_ANON: "anon" };
  const env = { ...login, GUEST_PER_DAY: "10" };
  // RATE_PER_MIN піднято там, де інакше раніше спрацює хвилинний ліміт 30, а перевіряємо добовий
  const envFast = { ...env, RATE_PER_MIN: "1000" };
  const env3 = { ...login, GUEST_PER_DAY: "3" };
  const toolStep = [
    { role: "user", content: "додай задачу" },
    { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "task_add", input: {} }] },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] },
  ];

  // 10 повідомлень проходять, 11-те — «увійди»
  const codes = [];
  let last;
  for (let i = 0; i < 11; i++) { last = await call({ env, ip: "7.7.7.1", body: { messages: msgs } }); codes.push(last.status); }
  const lastJson = await last.json();
  check("гість: 10 повідомлень на добу проходять, 11-те → 401 і в Anthropic нічого",
    codes.slice(0, 10).every((c) => c === 200) && codes[10] === 401 && toAnthropic().length === 0, codes.join(" "));
  check("гість понад стелю: текст «увійди» і code guest_limit",
    /увійди/.test(lastJson.error || "") && lastJson.code === "guest_limit", JSON.stringify(lastJson));
  check("відмова гостю має ті самі CORS-заголовки (застосунок зможе прочитати текст)",
    last.headers.get("access-control-allow-origin") === GH, last.headers.get("access-control-allow-origin"));

  // інша адреса — свій лічильник
  const other = await call({ env, ip: "7.7.7.2", body: { messages: msgs } });
  check("гість з іншої IP має свою порцію", other.status === 200, other.status);

  // хто увійшов — без пробної стелі (з тієї самої IP, де гість уже вичерпав)
  let okAll = true;
  for (let i = 0; i < 12; i++) {
    const r = await call({ env, ip: "7.7.7.1", headers: { authorization: "Bearer good" }, body: { messages: msgs } });
    if (r.status !== 200) okAll = false;
  }
  check("хто увійшов — без пробної стелі, навіть з IP, де гість вичерпав", okAll, okAll);

  // поганий токен у будь-якому написанні пробного не отримує
  const badForms = ["Bearer bad", "bearer bad", "BEARER bad", "Bearer  bad", "Bearer null"];
  const badGot = [];
  for (const f of badForms) {
    const r = await call({ env, ip: "7.7.7.3", headers: { authorization: f }, body: { messages: msgs } });
    badGot.push(r.status + ((await r.json()).code === "guest_limit" ? "!" : "") + (toAnthropic().length ? "+" : ""));
  }
  check("поганий токен (5 написань) → 401 «сесія застаріла», а не пробний режим",
    badGot.every((x) => x === "401"), badGot.join(" "));

  // проміжні кроки агента не з'їдають пробні повідомлення
  for (let i = 0; i < 9; i++) await call({ env, ip: "7.7.7.4", body: { messages: msgs } });           // 9 повідомлень
  for (let i = 0; i < 12; i++) await call({ env, ip: "7.7.7.4", body: { messages: toolStep } });       // 12 кроків агента
  const tenth = await call({ env, ip: "7.7.7.4", body: { messages: msgs } });
  const eleventh = await call({ env, ip: "7.7.7.4", body: { messages: msgs } });
  check("кроки агента (tool_result) не з'їдають пробні: 10-те повідомлення проходить, 11-те ні",
    tenth.status === 200 && eleventh.status === 401, tenth.status + "/" + eleventh.status);

  // …але й нескінченно вдавати «кроки агента» не вийде: стеля 40 запитів
  const steps = [];
  for (let i = 0; i < 41; i++) steps.push((await call({ env: envFast, ip: "7.7.7.5", body: { messages: toolStep } })).status);
  check("гість: 40 запитів-«кроків» проходять, 41-й → 401 (скрипт не обійде лічильник)",
    steps.slice(0, 40).every((c) => c === 200) && steps[40] === 401, steps.filter((c) => c !== 200).length + " відмов, остання " + steps[40]);

  // «крок агента» з домішаним текстом — це вже повідомлення
  const mixed = [...toolStep.slice(0, 2), { role: "user", content: [
    { type: "tool_result", tool_use_id: "t1", content: "ok" }, { type: "text", text: "а тепер напиши мені роман" }] }];
  const mx = [];
  for (let i = 0; i < 4; i++) mx.push((await call({ env: env3, ip: "7.7.7.11", body: { messages: mixed } })).status);
  check("tool_result + домішаний текст рахується як повідомлення (3 проходять, 4-те ні)", mx.join(" ") === "200 200 200 401", mx.join(" "));

  // кількість — лише явним цілим числом; усе інше закрито
  const c3 = [];
  for (let i = 0; i < 4; i++) c3.push((await call({ env: env3, ip: "7.7.7.6", body: { messages: msgs } })).status);
  check("GUEST_PER_DAY=3 → три проходять, четверте ні", c3.join(" ") === "200 200 200 401", c3.join(" "));
  const shut = [];
  for (const v of ["0", "", " ", "-1", "абищо", "Infinity", "1e9", "0x10", "1.9", "10abc"]) {
    shut.push((await call({ env: { ...login, GUEST_PER_DAY: v }, ip: "7.7.7.7", body: { messages: msgs } })).status);
  }
  check("GUEST_PER_DAY = 0, порожньо, від'ємне, Infinity, 1e9, 0x10, 1.9, нісенітниця → пробного нема (10 з 10 — 401)",
    shut.every((c) => c === 401), shut.join(" "));
  const big = [];
  for (let i = 0; i < 101; i++) big.push((await call({ env: { ...login, GUEST_PER_DAY: "999999", RATE_PER_MIN: "1000" }, ip: "7.7.7.12", body: { messages: msgs } })).status);
  check("GUEST_PER_DAY=999999 обрізається до 100 (100 проходять, 101-ше ні)",
    big.slice(0, 100).every((c) => c === 200) && big[100] === 401, big.filter((c) => c !== 200).length + " відмов, остання " + big[100]);

  // «лише ці люди» — гостей не пускаємо зовсім
  const closed = await call({ env: { ...env, ALLOWED_USERS: "me@example.com" }, ip: "7.7.7.8", body: { messages: msgs } });
  check("ALLOWED_USERS задано → гостю одразу 401", closed.status === 401 && toAnthropic().length === 0, closed.status);

  // гостю — без Opus, без своєї глибини, без велетенського запиту
  const opus = await call({ env: { ...env, ALLOW_OPUS: "1" }, ip: "7.7.7.13", body: { model: "claude-opus-5", messages: msgs } });
  check("гостю Opus закритий, навіть коли ALLOW_OPUS=1", opus.status === 403 && toAnthropic().length === 0, opus.status);
  await call({ env, ip: "7.7.7.13", body: { model: "claude-sonnet-5-5", effort: "max", messages: msgs } });
  check("гість не обирає глибину роботи (effort: max не доходить до моделі)", !(lastPayload() || {}).output_config,
    JSON.stringify((lastPayload() || {}).output_config));
  const huge = await call({ env, ip: "7.7.7.13", body: { messages: [{ role: "user", content: "я".repeat(210000) }] } });
  check("гість: тіло понад 200 тис. символів → 413, в Anthropic нічого", huge.status === 413 && toAnthropic().length === 0, huge.status);
  const hugeIn = await call({ env, ip: "7.7.7.13", headers: { authorization: "Bearer good" }, body: { messages: [{ role: "user", content: "я".repeat(210000) }] } });
  check("хто увійшов — великий запит проходить як раніше", hugeIn.status === 200, hugeIn.status);

  // голос гостя: 10 на добу, спільно для /tts і /transcribe, шляхи з зайвими рисками — той самий лічильник
  const v = [];
  const vPaths = ["/tts", "//tts", "/tts/", "/transcribe", "/tts", "/tts", "/transcribe", "/tts", "/tts", "/tts", "/tts"];
  for (const pn of vPaths) v.push((await call({ env, ip: "7.7.7.9", pathName: pn, body: { text: "" } })).status);
  check("голос гостя: 10 запитів доходять до обробки, 11-й → 401",
    v.slice(0, 10).every((c) => c !== 401) && v[10] === 401, v.join(" "));

  // адреси
  const v6 = [];
  for (let i = 0; i < 4; i++) v6.push((await call({ env: env3, ip: "2001:db8:aa:bb::" + (i + 1), body: { messages: msgs } })).status);
  const v6other = await call({ env: env3, ip: "2001:db8:aa:cc:1:2:3:4", body: { messages: msgs } });
  check("IPv6: чотири різні адреси однієї мережі /64 — це один гість (3 проходять, 4-та ні), інша мережа — окремий",
    v6.join(" ") === "200 200 200 401" && v6other.status === 200, v6.join(" ") + " | " + v6other.status);
  const m4 = [];
  for (const ip of ["::ffff:5.5.5.1", "::ffff:5.5.5.1", "::ffff:5.5.5.1", "5.5.5.1", "::ffff:5.5.5.2"]) {
    m4.push((await call({ env: env3, ip, body: { messages: msgs } })).status);
  }
  check("IPv4, загорнута в IPv6 (::ffff:a.b.c.d), рахується як та сама IPv4; сусідня адреса — окремо",
    m4.join(" ") === "200 200 200 401 200", m4.join(" "));

  // доба минула — порція нова
  const realNow = Date.now;
  const d1 = [];
  for (let i = 0; i < 4; i++) d1.push((await call({ env: env3, ip: "7.7.7.14", body: { messages: msgs } })).status);
  Date.now = () => realNow() + 24 * 3600000 - 1000;
  const before = (await call({ env: env3, ip: "7.7.7.14", body: { messages: msgs } })).status;
  Date.now = () => realNow() + 24 * 3600000 + 1000;
  const after = (await call({ env: env3, ip: "7.7.7.14", body: { messages: msgs } })).status;
  Date.now = realNow;
  check("через 23:59:59 ще 401, через 24:00:01 — нова порція", d1.join(" ") === "200 200 200 401" && before === 401 && after === 200,
    d1.join(" ") + " | " + before + " | " + after);

  // спільна стеля на всіх гостей разом: 500 запитів на добу, скільки б адрес не було
  let hitAt = -1;
  for (let i = 0; i < 520 && hitAt < 0; i++) {
    const r = await call({ env: envFast, ip: "8.8." + (i >> 8) + "." + (i & 255), body: { messages: msgs } });
    if (r.status === 401) hitAt = i;
  }
  const freshAfter = await call({ env: envFast, ip: "8.9.9.9", body: { messages: msgs } });
  const inAfter = await call({ env: envFast, ip: "8.9.9.9", headers: { authorization: "Bearer good" }, body: { messages: msgs } });
  check("спільна стеля гостей: з нових адрес рано чи пізно 401 (до 500 запитів разом), новий гість теж 401, хто увійшов — 200",
    hitAt >= 0 && freshAfter.status === 401 && inAfter.status === 200, "відмова на запиті №" + hitAt + ", новий гість " + freshAfter.status + ", увійшов " + inAfter.status);

  // без SUPABASE_* пробного режиму нема взагалі — усе як після кроку 1
  let free = true;
  for (let i = 0; i < 12; i++) if ((await call({ env: { GUEST_PER_DAY: "1" }, ip: "7.7.7.10", body: { messages: msgs } })).status !== 200) free = false;
  check("без SUPABASE_* лічильник гостей не діє (12 запитів проходять)", free, free);
}

/* 10. Порції «Радник і Наставник» (18.12.2026): порада — швидка модель, дія — сильна.
   Числа порцій живуть у базі; воркер каже їй лише вид запиту. */
{
  const FAST = "claude-haiku-5-5", STRONG = "claude-sonnet-5-5";
  const login = { SUPABASE_URL: "https://proj.supabase.co", SUPABASE_ANON: "anon" };
  const L = { ...login, FREE_LIMITS: "1" };
  const as = (id) => ({ authorization: "Bearer good:" + id });
  const step = [{ role: "user", content: "зроби" }, { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "x", input: {} }] },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] }];
  const tools = [{ name: "add_task", description: "d", input_schema: { type: "object", properties: {} } }];
  const model = () => (lastPayload() || {}).model;
  const head = (r) => [r.headers.get("x-ai-mode"), r.headers.get("x-ai-why")].join("/");

  /* Підроблена база: та сама логіка, що в tools/sql/04-ai-usage.sql, лише без днів і тижнів.
     Порції — її власні (advice 3, дій 2), із запиту вона бере тільки вид. */
  function fakeDb(opt = {}) {
    const rows = new Map();
    const h = async (init) => {
      const tok = String((init.headers || {}).authorization || "").replace(/^Bearer /, "");
      const a = JSON.parse(init.body);
      h.calls.push({ tok, apikey: (init.headers || {}).apikey, keys: Object.keys(a).join(","), ...a });
      if (h.mode === "down") throw new Error("network");
      if (h.mode === "hang") return new Promise((_, no) => init.signal.addEventListener("abort", () => no(new Error("aborted"))));
      if (h.mode === "500") return new Response("{}", { status: 500 });
      if (h.mode === "404") return new Response(JSON.stringify({ code: "PGRST202" }), { status: 404 });
      if (h.mode === "401") return new Response(JSON.stringify({ code: "PGRST301" }), { status: 401 });
      const lims = { advice_limit: 3, voice_limit: 2, reqs_limit: (3 + h.acts) * 6 + 30 };
      if (h.mode === "junk") return new Response(JSON.stringify({ kind: "act", msgs: "багато", reqs: 1, voice: 0, ...lims }), { status: 200 });
      if (h.mode === "nolimits") return new Response(JSON.stringify({ kind: "act", msgs: 0, reqs: 1, voice: 0 }), { status: 200 });
      if (h.mode === "liar") return new Response(JSON.stringify({ kind: "premium", msgs: 0, reqs: 0, voice: 0, ...lims }), { status: 200 });
      let e = rows.get(tok);
      if (!e) { e = { msgs: 0, acts: 0, steps: 0, reqs: 0, voice: 0, left: 0 }; rows.set(tok, e); }
      let k = a.p_kind;
      const busy = h.busy && (k === "act" || k === "step");
      if (k === "act" && (busy || e.acts >= h.acts)) k = "msg";
      if (k === "step" && (busy || e.left <= 0)) k = "req";
      if (h.mode === "flatter") k = "act";            // база «каже», що це дія, хоч її не просили
      if (k === "voice") e.voice++;
      else {
        e.reqs++;
        if (k === "msg") { e.msgs++; e.left = 0; }
        if (k === "act") { e.acts++; e.left = 5; }
        if (k === "step") { e.steps++; e.left--; }
      }
      return new Response(JSON.stringify({ day: "2026-12-18", kind: k, busy: !!busy, msgs: e.msgs, acts: e.acts, steps: e.steps, reqs: e.reqs,
        voice: e.voice, acts_used: e.acts, acts_limit: h.acts, acts_reset: h.reset, welcome: false, ...lims }),
        { status: 200, headers: { "content-type": "application/json" } });
    };
    h.calls = []; h.rows = rows; h.mode = opt.mode || "ok"; h.busy = !!opt.busy; h.acts = opt.acts === undefined ? 2 : opt.acts; h.reset = "2026-12-25";
    return h;
  }
  const kinds = () => rpc.calls.map((c) => c.p_kind).join(" ");

  // вимкнено — усе як було
  rpc = fakeDb();
  const off = await call({ env: login, headers: as("off1"), body: { model: STRONG, messages: msgs } });
  check("порції не ввімкнено → базу не питаємо, сильна модель як раніше, заголовків нема",
    off.status === 200 && rpc.calls.length === 0 && model() === STRONG && off.headers.get("x-ai-mode") === null, off.status + " " + model());
  let offAll = true;
  for (const v of ["0", "", "  ", " 0 "]) {
    const r = await call({ env: { ...login, FREE_LIMITS: v }, headers: as("off1"), body: { model: STRONG, messages: msgs } });
    if (r.status !== 200 || model() !== STRONG) offAll = false;
  }
  check("FREE_LIMITS = 0 або порожньо → порцій нема", offAll && rpc.calls.length === 0, kinds());
  let onAll = true;
  for (const [n, v] of ["1", "так", "on", "1.", "true"].entries()) {
    rpc = fakeDb({ acts: 0 });
    await call({ env: { ...login, FREE_LIMITS: v }, headers: as("typo" + n), body: { model: STRONG, messages: msgs } });
    if (rpc.calls.length !== 1 || model() !== FAST) onAll = false;
  }
  check("FREE_LIMITS з будь-яким іншим значенням (і з одруківкою) → порції ввімкнено, а не тихо вимкнено", onAll, onAll);
  rpc = fakeDb();
  const noLogin = await call({ env: { FREE_LIMITS: "1" }, body: { model: STRONG, messages: msgs } });
  check("без SUPABASE_* порції не діють (нема кого рахувати)", noLogin.status === 200 && model() === STRONG && rpc.calls.length === 0, noLogin.status);

  // порада
  rpc = fakeDb();
  const a1 = await call({ env: L, headers: as("adv"), body: { model: FAST, messages: msgs } });
  const c0 = rpc.calls[0] || {};
  check("порада: базу питаємо з токеном людини й публічним ключем; у виклику лише вид (порції воркер не диктує)",
    a1.status === 200 && c0.tok === "good:adv" && c0.apikey === "anon" && c0.p_kind === "msg" && c0.keys === "p_kind"
      && sent.some((s) => s.url === "https://proj.supabase.co/rest/v1/rpc/ai_use"), JSON.stringify(c0));
  check("порада: швидка модель, x-ai-mode advice без x-ai-why, лишилось 2 поради; заголовки відкриті застосунку",
    model() === FAST && head(a1) === "advice/" && a1.headers.get("x-ai-advice-left") === "2"
      && /x-ai-mode/.test(a1.headers.get("access-control-expose-headers") || ""), head(a1) + " " + a1.headers.get("x-ai-advice-left"));
  const adv = [];
  for (let i = 0; i < 3; i++) adv.push((await call({ env: L, headers: as("adv"), body: { model: FAST, messages: msgs } })).status);
  const advOver = await call({ env: L, headers: as("adv"), body: { model: FAST, messages: msgs } });
  const advBody = await advOver.json();
  check("3 поради на день (число з бази) проходять, далі 429 з code daily_limit і людським текстом, в Anthropic нічого",
    adv.join(" ") === "200 200 429" && advOver.status === 429 && advBody.code === "daily_limit" && advBody.what === "advice" && /завтра/.test(advBody.error)
      && toAnthropic().length === 0 && !!advOver.headers.get("access-control-allow-origin"), adv.join(" ") + " " + JSON.stringify(advBody));
  const actAfter = await call({ env: L, headers: as("adv"), body: { model: STRONG, messages: msgs } });
  check("поради скінчились, а дія ще є → дія проходить на сильній моделі", actAfter.status === 200 && model() === STRONG && head(actAfter) === "action/", actAfter.status + " " + head(actAfter));

  // дія й порція дій
  rpc = fakeDb();
  const b1 = await call({ env: L, headers: as("act"), body: { model: STRONG, messages: msgs, tools } });
  check("дія: вид act, сильна модель, x-ai-mode action, лишилась 1 дія, день оновлення з бази",
    b1.status === 200 && kinds() === "act" && model() === STRONG && head(b1) === "action/" && b1.headers.get("x-ai-acts-left") === "1"
      && b1.headers.get("x-ai-acts-reset") === "2026-12-25" && !JSON.stringify(lastPayload().system || "").includes("ADVICE MODE"), head(b1));
  await call({ env: L, headers: as("act"), body: { model: STRONG, messages: msgs, tools } });
  const b3 = await call({ env: L, headers: as("act"), body: { model: STRONG, messages: msgs, tools, system: "Ти помічник" } });
  const sys3 = (lastPayload() || {}).system || [];
  check("порція дій скінчилась → не відмова, а порада: швидка модель, x-ai-why acts",
    b3.status === 200 && model() === FAST && head(b3) === "advice/acts" && b3.headers.get("x-ai-acts-left") === "0", b3.status + " " + model() + " " + head(b3));
  check("…і моделі дописано «режим поради» останнім блоком підказки, кеш-позначка першого блока на місці",
    sys3.length === 2 && sys3[0].text === "Ти помічник" && !!sys3[0].cache_control && /ADVICE MODE/.test(sys3[1].text) && !sys3[1].cache_control, JSON.stringify(sys3).slice(0, 200));
  await call({ env: L, headers: as("act"), body: { model: STRONG, messages: msgs, system: "Поверни JSON" } });
  check("запит без інструментів (розбір у JSON) «режим поради» в підказку не отримує", JSON.stringify((lastPayload() || {}).system).indexOf("ADVICE MODE") < 0 && model() === FAST,
    JSON.stringify((lastPayload() || {}).system));
  await call({ env: L, headers: as("act"), body: { model: "невідома-модель", messages: msgs } });
  check("невідома назва моделі для людини без дій — теж швидка (а не Sonnet за замовчуванням)", model() === FAST, model());
  rpc.reset = "2026-12-25\r\nx-evil: 1";
  const inj = await call({ env: L, headers: as("inj"), body: { model: FAST, messages: msgs } });
  check("дивний день оновлення з відповіді бази в заголовок не йде", inj.status === 200 && inj.headers.get("x-ai-acts-reset") === null && inj.headers.get("x-evil") === null, inj.headers.get("x-ai-acts-reset"));

  // кроки агента
  rpc = fakeDb();
  await call({ env: L, headers: as("stp"), body: { model: STRONG, messages: step } });
  check("крок агента на сильній моделі без жодної дії → швидка модель (скрипт «кроками» Sonnet не отримає)",
    kinds() === "step" && model() === FAST, kinds() + " " + model());
  await call({ env: L, headers: as("stp"), body: { model: STRONG, messages: msgs } });
  const st = [];
  for (let i = 0; i < 6; i++) { await call({ env: L, headers: as("stp"), body: { model: STRONG, messages: step } }); st.push(model() === STRONG ? "S" : "f"); }
  check("після дії — 5 кроків на сильній моделі, шостий на швидкій", st.join("") === "SSSSSf", st.join(""));
  const fs = await call({ env: L, headers: as("stp"), body: { model: FAST, messages: step } });
  check("крок на швидкій моделі → вид req, порада не витрачається", rpc.calls[rpc.calls.length - 1].p_kind === "req" && fs.headers.get("x-ai-advice-left") === "3", kinds());
  rpc = fakeDb({ acts: 1 });
  await call({ env: L, headers: as("mix"), body: { model: STRONG, messages: msgs } });
  await call({ env: L, headers: as("mix"), body: { model: STRONG, messages: msgs, tools } });
  const mixAdvice = model() + ":" + head({ headers: new Headers() });
  const mixStep = await call({ env: L, headers: as("mix"), body: { model: STRONG, messages: step, tools } });
  check("дія, потім хід-порада: його кроки вже не на сильній моделі (порада не стає дією посеред ходу)",
    mixAdvice.startsWith(FAST) && model() === FAST && head(mixStep) === "advice/acts", model() + " " + head(mixStep));

  // стеля запитів на день приходить із бази: (3 поради + 2 дії) × 6 + 30 = 60
  rpc = fakeDb();
  let reqStop = -1;
  for (let i = 0; i < 64 && reqStop < 0; i++) {
    const r = await call({ env: L, headers: as("many"), body: { model: FAST, messages: step } });
    if (r.status === 429) reqStop = i;
  }
  check("60 запитів-кроків на день проходять, 61-й → 429 (what: reqs)", reqStop === 60, "відмова на запиті №" + reqStop);

  // база не відповіла — лише поради, рахунок у пам'яті (запасна порція 10)
  const modes = [];
  for (const mode of ["down", "500", "404", "junk", "nolimits", "liar"]) {
    rpc = fakeDb({ mode });
    const r = await call({ env: L, headers: as("mem-" + mode), body: { model: STRONG, messages: msgs, tools } });
    const first = r.status + ":" + model() + ":" + head(r);
    const rest = [];
    for (let i = 0; i < 10; i++) rest.push((await call({ env: L, headers: as("mem-" + mode), body: { model: FAST, messages: msgs } })).status);
    modes.push(mode + " " + first + " " + rest.slice(8).join(","));
  }
  check("база мовчить / 500 / нема функції / нісенітниця / без чисел порцій / невідомий вид → швидка модель (why offline), 10 порад із пам'яті, далі 429",
    modes.every((m) => m.endsWith("200:" + FAST + ":advice/offline 200,429")), modes.join(" | "));
  rpc = fakeDb({ mode: "flatter" });
  await call({ env: L, headers: as("flat"), body: { model: STRONG, messages: step } });
  check("база відповіла «дія» на запит кроку → сильної моделі нема (потрібен збіг із тим, що просили)", model() === FAST, model());
  rpc = fakeDb({ mode: "hang" });
  const t0 = Date.now();
  const hung = await call({ env: L, headers: as("mem-hang"), body: { model: STRONG, messages: msgs } });
  check("база зависла → чекаємо не довше ~4 с і відповідаємо порадою", hung.status === 200 && model() === FAST && head(hung) === "advice/offline" && Date.now() - t0 < 6000,
    hung.status + " за " + (Date.now() - t0) + " мс");

  // токен, який база вже не приймає; вхід без id
  rpc = fakeDb({ mode: "401" });
  await call({ env: L, headers: as("old"), body: { model: FAST, messages: msgs } });
  const old2 = await call({ env: L, headers: as("old"), body: { model: FAST, messages: msgs } });
  check("база каже «токен не діє» → 401 «сесія застаріла», в Anthropic нічого, вхід перевіряємо заново",
    old2.status === 401 && toAnthropic().length === 0 && sent.some((s) => s.url.includes("/auth/v1/user")), old2.status);
  rpc = fakeDb();
  const noId = await call({ env: L, headers: as(""), body: { model: FAST, messages: msgs } });
  const noIdOff = await call({ env: login, headers: as(""), body: { model: FAST, messages: msgs } });
  check("вхід відповів без id → 503 (нема кого рахувати), базу й Anthropic не чіпаємо; без порцій — як раніше",
    noId.status === 503 && rpc.calls.length === 0 && noIdOff.status === 200, noId.status + " " + noIdOff.status);

  // власник без порцій — лише за id
  rpc = fakeDb();
  const own1 = await call({ env: { ...L, UNLIMITED_USERS: "хтось, OWNER1" }, headers: as("owner1"), body: { model: STRONG, messages: msgs, effort: "max" } });
  const ownEffort = ((lastPayload() || {}).output_config || {}).effort;
  check("UNLIMITED_USERS (id, регістр не важить) → базу не питаємо, сильна модель, своя глибина роботи",
    own1.status === 200 && rpc.calls.length === 0 && model() === STRONG && ownEffort === "max" && own1.headers.get("x-ai-mode") === null, rpc.calls.length + " " + ownEffort);
  await call({ env: { ...L, UNLIMITED_USERS: "owner2@example.com" }, headers: as("owner2"), body: { model: STRONG, messages: msgs } });
  const byMail = rpc.calls.length;
  const notOwn = await call({ env: { ...L, UNLIMITED_USERS: "owner1" }, headers: as("owner1x"), body: { model: STRONG, messages: msgs, effort: "max" } });
  check("пошта в UNLIMITED_USERS безліміту не дає; схожий id не власник; людина з порцією глибину роботи не обирає",
    byMail === 1 && rpc.calls.length === 2 && !(lastPayload() || {}).output_config && notOwn.status === 200, byMail + " " + rpc.calls.length);
  const opusL = await call({ env: { ...L, ALLOW_OPUS: "1" }, headers: as("op"), body: { model: "claude-opus-5", messages: msgs } });
  const opusCalls = rpc.calls.length;
  const opusO = await call({ env: { ...L, ALLOW_OPUS: "1", UNLIMITED_USERS: "owner1" }, headers: as("owner1"), body: { model: "claude-opus-5", messages: msgs } });
  check("людині з порцією Opus закритий навіть з ALLOW_OPUS=1 (і дію за це не списано); власнику — відкритий",
    opusL.status === 403 && opusCalls === 2 && opusO.status === 200, opusL.status + " " + opusCalls + " " + opusO.status);

  // розмір запиту й серверні інструменти
  rpc = fakeDb();
  const bigText = await call({ env: L, headers: as("big"), body: { model: FAST, messages: [{ role: "user", content: "я".repeat(410000) }] } });
  const bigBody = await bigText.json();
  check("людина з порцією: понад 400 тис. символів тексту → 413, нічого не списано і в Anthropic нічого",
    bigText.status === 413 && bigBody.code === "too_large" && rpc.calls.length === 0 && toAnthropic().length === 0, bigText.status);
  const img = (n) => ({ role: "user", content: [...Array(n)].map(() => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: "A".repeat(700000) } })).concat([{ type: "text", text: "що тут?" }]) });
  const photo = await call({ env: L, headers: as("big"), body: { model: FAST, messages: [img(2)] } });
  const photos = await call({ env: L, headers: as("big"), body: { model: FAST, messages: [img(7)] } });
  check("фото в запиті до тексту не рахуються (2 фото проходять), але 7 фото → 413", photo.status === 200 && photos.status === 413, photo.status + " " + photos.status);
  const ownerBig = await call({ env: { ...L, UNLIMITED_USERS: "owner1" }, headers: as("owner1"), body: { model: FAST, messages: [{ role: "user", content: "я".repeat(410000) }] } });
  check("власнику великий запит проходить як раніше", ownerBig.status === 200, ownerBig.status);
  const srv = { type: "web_search_20260318", name: "web_search", max_uses: 50 };
  await call({ env: L, headers: as("srv"), body: { model: FAST, messages: msgs, tools: [srv, ...tools, { type: "custom", name: "own", description: "d", input_schema: { type: "object" } }] } });
  const passed = ((lastPayload() || {}).tools || []).map((t) => t.name).join(",");
  await call({ env: L, headers: as("srv"), body: { model: FAST, messages: msgs, tools: [srv], tool_choice: { type: "any" } } });
  const onlySrv = lastPayload() || {};
  await call({ env: { ...L, UNLIMITED_USERS: "owner1" }, headers: as("owner1"), body: { model: FAST, messages: msgs, tools: [srv, ...tools] } });
  const ownerTools = ((lastPayload() || {}).tools || []).map((t) => t.name).join(",");
  check("серверні інструменти Anthropic (вебпошук) людині з порцією не проходять, свої — так; власнику — як раніше",
    passed === "add_task,own" && !onlySrv.tools && !onlySrv.tool_choice && ownerTools === "web_search,add_task",
    passed + " | " + JSON.stringify(onlySrv.tools) + " | " + ownerTools);

  // голос
  rpc = fakeDb();
  const vs = [];
  for (const pn of ["/tts", "/transcribe", "/tts"]) vs.push((await call({ env: L, headers: as("voice"), pathName: pn, body: { text: "" } })).status);
  const vOver = await call({ env: L, headers: as("voice"), pathName: "/tts", body: { text: "" } });
  check("голос: 2 запити на день (число з бази) доходять до обробки, далі 429 (what: voice); розмова при цьому працює",
    vs[0] !== 429 && vs[1] !== 429 && vs[2] === 429 && (await vOver.json()).what === "voice" && kinds() === "voice voice voice voice"
      && (await call({ env: L, headers: as("voice"), body: { model: FAST, messages: msgs } })).status === 200, vs.join(" ") + " | " + kinds());

  // гість при ввімкнених порціях. Розділ 9 вичерпав спільну стелю гостей і сам пересував годинник
  // на добу вперед — тому тут «через три доби», щоб стеля точно була нова.
  rpc = fakeDb();
  const nowG = Date.now;
  Date.now = () => nowG() + 72 * 3600000;
  const g = await call({ env: { ...L, GUEST_PER_DAY: "5" }, ip: "9.1.1.1", body: { model: STRONG, messages: msgs } });
  check("гість при ввімкнених порціях: лише швидка модель (why guest), базу не питаємо", g.status === 200 && model() === FAST && head(g) === "advice/guest" && rpc.calls.length === 0, g.status + " " + head(g));
  await call({ env: { ...L, GUEST_PER_DAY: "5" }, ip: "9.1.1.1", body: { model: FAST, messages: msgs, tools: [srv, ...tools] } });
  check("гостю серверні інструменти теж не проходять", ((lastPayload() || {}).tools || []).map((t) => t.name).join(",") === "add_task",
    JSON.stringify((lastPayload() || {}).tools));
  await call({ env: { ...login, GUEST_PER_DAY: "5" }, ip: "9.1.1.2", body: { model: STRONG, messages: msgs } });
  check("гість без порцій — як раніше (сильна модель у межах пробних)", model() === STRONG, model());
  Date.now = nowG;

  // стрім несе ті самі заголовки
  rpc = fakeDb();
  const sse = await call({ env: L, headers: as("sse"), body: { model: STRONG, messages: msgs, stream: true } });
  check("відповідь-потік теж каже, порадою чи дією відповіли", sse.status === 200 && sse.headers.get("content-type") === "text/event-stream" && head(sse) === "action/", head(sse));

  // модель не відповіла після зарахування — повтор не з'їдає другу дію
  rpc = fakeDb();
  upstream = () => new Response(JSON.stringify({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } }), { status: 529 });
  const f1 = await call({ env: L, headers: as("retry"), body: { model: STRONG, messages: msgs } });
  upstream = null;
  const f2 = await call({ env: L, headers: as("retry"), body: { model: STRONG, messages: msgs } });
  const f3 = await call({ env: L, headers: as("retry"), body: { model: STRONG, messages: msgs } });
  check("модель перевантажена (529) після зарахованої дії → повтор іде кроком, списано 1 дію, а не 2; наступне повідомлення — знову дія",
    f1.status === 529 && f2.status === 200 && kinds() === "act step act" && rpc.rows.get("good:retry").acts === 2 && head(f2) === "action/" && f3.status === 200, f1.status + " " + kinds());
  rpc = fakeDb();
  upstream = () => new Response(JSON.stringify({ type: "error", error: { type: "api_error", message: "x" } }), { status: 500 });
  await call({ env: L, headers: as("retry2"), body: { model: FAST, messages: msgs } });
  upstream = null;
  await call({ env: L, headers: as("retry2"), body: { model: FAST, messages: msgs } });
  check("те саме з порадою: повтор після збою моделі пораду вдруге не списує", kinds() === "msg req" && rpc.rows.get("good:retry2").msgs === 1, kinds());
  rpc = fakeDb();
  upstream = () => new Response(JSON.stringify({ type: "error", error: { type: "invalid_request_error", message: "bad" } }), { status: 400 });
  await call({ env: L, headers: as("retry3"), body: { model: STRONG, messages: msgs } });
  upstream = null;
  await call({ env: L, headers: as("retry3"), body: { model: STRONG, messages: msgs } });
  check("помилка самого запиту (400) повтором не вважається: друга спроба — нова дія", kinds() === "act act", kinds());
  rpc = fakeDb();
  upstream = () => new Response("{}", { status: 529 });
  await call({ env: L, headers: as("retry4"), body: { model: STRONG, messages: msgs } });
  upstream = null;
  const nowR = Date.now;
  Date.now = () => nowR() + 11 * 60000;
  await call({ env: L, headers: as("retry4"), body: { model: STRONG, messages: msgs } });
  Date.now = nowR;
  check("через 10 хвилин борг згорає: це вже нова дія", kinds() === "act act", kinds());

  // спільна стеля — рішення бази: понад неї дія стає порадою і не списується
  rpc = fakeDb({ busy: true });
  const busy1 = await call({ env: L, headers: as("busy1"), body: { model: STRONG, messages: msgs, tools } });
  check("спільна стеля досягнута → порада (why busy), і дію не списано",
    busy1.status === 200 && model() === FAST && head(busy1) === "advice/busy" && rpc.rows.get("good:busy1").acts === 0 && busy1.headers.get("x-ai-acts-left") === "2", head(busy1));
  rpc = fakeDb({ busy: true, acts: 0 });
  const busy2 = await call({ env: L, headers: as("busy2"), body: { model: STRONG, messages: msgs } });
  check("стеля досягнута, але й своя порція порожня → причина «acts» (картка Premium, а не «зачекай»)", head(busy2) === "advice/acts", head(busy2));
  rpc = null;
}

console.log(fails ? "\n❌ Не пройшло перевірок: " + fails : "\n✅ Воркер: усі перевірки пройдено");
process.exit(fails ? 1 : 0);
