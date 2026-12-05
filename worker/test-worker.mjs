/* Перевірка воркера без Cloudflare і без грошей.
   Запуск:  node worker/test-worker.mjs [шлях-до-воркера.js]
   Мережу підміняємо: запит до Anthropic не йде, ми лише дивимось,
   ЩО воркер туди відправив би. Так само підміняємо Supabase.      */
import { pathToFileURL } from "node:url";
import path from "node:path";

const file = path.resolve(process.argv[2] || new URL("./flow-ai-worker.js", import.meta.url).pathname);
const worker = (await import(pathToFileURL(file).href)).default;

let sent = [];                       // що воркер відправив «назовні»
globalThis.fetch = async (url, init = {}) => {
  sent.push({ url: String(url), init });
  if (String(url).includes("/auth/v1/user")) {
    const ok = String((init.headers || {}).authorization || "").startsWith("Bearer good");
    return new Response(JSON.stringify(ok ? { id: "u1", email: "me@example.com" } : { msg: "bad" }),
      { status: ok ? 200 : 401, headers: { "content-type": "application/json" } });
  }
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

console.log(fails ? "\n❌ Не пройшло перевірок: " + fails : "\n✅ Воркер: усі перевірки пройдено");
process.exit(fails ? 1 : 0);
