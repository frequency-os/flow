/* Перевірка воркера-конектора без Cloudflare і без справжньої хмари.
   Запуск:  node worker/test-mcp-worker.mjs
   Мережу підміняємо: Supabase «грає» цей файл. Ключ підпису робимо тут
   самі — тож можемо випускати і справжні, і підроблені пропуски та
   дивитись, які з них воркер пропустить і ЩО він попросить у хмари.   */
import { pathToFileURL } from "node:url";
import path from "node:path";

const file = path.resolve(process.argv[2] || new URL("./frequency-mcp-worker.js", import.meta.url).pathname);
const worker = (await import(pathToFileURL(file).href)).default;

const SB = "https://test-project.supabase.co";
const SELF = "https://frequency-mcp.example.workers.dev";
const ENV = { SUPABASE_URL: SB, SUPABASE_ANON: "sb_publishable_test", ALLOWED_CLIENTS: "claude-client" };
// Користувачі «бази»: id у справжньому вигляді (UUID), як у Supabase
const UA = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", UBIG = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", UNOBODY = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const UARR = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";
const PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const BIGIMG = "A".repeat(90000);

/* ── Ключі й пропуски ── */
const b64u = (buf) => Buffer.from(buf).toString("base64url");
const mkKey = async (kid) => {
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const jwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
  return { kid, priv: pair.privateKey, pub: { ...jwk, kid, alg: "ES256", use: "sig" } };
};
const good = await mkKey("k1");      // «ключ Supabase»
const evil = await mkKey("k1");      // чужий ключ із тим самим іменем
const now = () => Math.floor(Date.now() / 1000);
const claims = (over = {}) => ({ iss: SB + "/auth/v1", sub: UA, role: "authenticated", aud: "authenticated",
  client_id: "claude-client", iat: now(), exp: now() + 3600, ...over });
async function sign(payload, key = good, header = {}) {
  const h = b64u(JSON.stringify({ alg: "ES256", typ: "JWT", kid: key.kid, ...header }));
  const p = b64u(JSON.stringify(payload));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key.priv, new TextEncoder().encode(h + "." + p));
  return h + "." + p + "." + b64u(sig);
}

/* ── Підмінена хмара ── */
let sent = [];                 // усе, що воркер відправив «назовні»
let cloudStatus = 200;         // чим відповість «база»
let jwksHits = 0;
let jwksStatus = 200;          // чим відповість «Supabase» на прохання дати ключі підпису
const DATA = {                 // що «база» віддала б цьому користувачу після RLS і замка
  [UA]: [{ key: "goals_data", value: { goals: [{ id: 1, name: "Марафон" }] }, updated_at: "2026-12-04T10:00:00+00:00" },
         { key: "board", value: { f_1: [{ type: "note", text: "Нотатка один" }, { type: "photo", src: "data:image/jpeg;base64," + BIGIMG }],
                                  f_2: [{ type: "note", text: "Друга папка" }, { type: "photo", src: "data:image/png;base64," + PNG }] }, updated_at: "2026-12-05T10:00:00+00:00" },
         { key: "photo:ph_f_1", value: "data:image/png;base64," + PNG, updated_at: "2026-12-05T10:00:00+00:00" }],
  [UBIG]: [{ key: "goals_data", value: { a: "я".repeat(80000), b: "ю".repeat(80000) }, updated_at: "2026-12-04T10:00:00+00:00" }],
  [UARR]: [{ key: "fin_ops", value: ["я".repeat(150000)], updated_at: "2026-12-04T10:00:00+00:00" }],
};
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  sent.push({ url, method: (init.method || "GET").toUpperCase(), headers: init.headers || {} });
  if (url.endsWith("/auth/v1/.well-known/jwks.json")) {
    jwksHits++;
    if (jwksStatus !== 200) return new Response("down", { status: jwksStatus });
    return new Response(JSON.stringify({ keys: [good.pub] }), { status: 200, headers: { "content-type": "application/json" } });
  }
  if (url.startsWith(SB + "/rest/v1/user_data")) {
    if (cloudStatus !== 200) return new Response(JSON.stringify({ message: "x" }), { status: cloudStatus });
    const tok = String((init.headers || {}).authorization || "").replace(/^Bearer /, "");
    const sub = JSON.parse(Buffer.from(tok.split(".")[1], "base64url").toString()).sub;
    const q = new URL(url).searchParams;
    // «база» віддає рядки того, чий пропуск (RLS), і лише якщо воркер сам попросив саме їх
    let rows = q.get("user_id") === "eq." + sub ? (DATA[sub] || []) : [];
    const k = q.get("key") || "";
    const like = (pat) => new RegExp("^" + pat.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
    if (k.startsWith("eq.")) rows = rows.filter((r) => r.key === k.slice(3));
    else if (k.startsWith("not.like.")) rows = rows.filter((r) => !like(k.slice(9)).test(r.key));
    else if (k.startsWith("like.")) rows = rows.filter((r) => like(k.slice(5)).test(r.key));
    const cols = (q.get("select") || "").split(",");
    return new Response(JSON.stringify(rows.map((r) => Object.fromEntries(cols.map((c) => [c, r[c]])))),
      { status: 200, headers: { "content-type": "application/json" } });
  }
  return new Response("unexpected", { status: 599 });
};
const toCloud = () => sent.filter((s) => s.url.includes("/rest/v1/"));

/* ── Виклики ── */
let rpcId = 0;
async function call({ token, method = "POST", pathName = "/mcp", rpc, raw, env = ENV, headers = {} } = {}) {
  sent = [];
  const h = { "content-type": "application/json", accept: "application/json, text/event-stream", ...headers };
  if (token) h.authorization = "Bearer " + token;
  const body = method === "POST" ? (raw !== undefined ? raw : JSON.stringify({ jsonrpc: "2.0", id: ++rpcId, ...rpc })) : undefined;
  const res = await worker.fetch(new Request(SELF + pathName, { method, headers: h, body }), env);
  const text = await res.text();
  let j = null; try { j = JSON.parse(text); } catch (_) {}
  return { status: res.status, www: res.headers.get("www-authenticate") || "", j, text,
    toolText: j && j.result && j.result.content ? j.result.content[0].text : "", isError: !!(j && j.result && j.result.isError) };
}
const tool = (token, name, args = {}) => call({ token, rpc: { method: "tools/call", params: { name, arguments: args } } });

let pass = 0, fail = 0;
const check = (name, ok, extra = "") => { ok ? pass++ : fail++; console.log(`${ok ? "✅" : "❌"} ${name}${!ok && extra ? " — " + extra : ""}`); };

const T = await sign(claims());

console.log("── Двері ──");
let r = await call({ rpc: { method: "tools/list" } });
check("без пропуску — 401", r.status === 401, r.status);
check("401 каже, де вхід (resource_metadata)", r.www.includes(`resource_metadata="${SELF}/.well-known/oauth-protected-resource/mcp"`), r.www);
check("без пропуску воркер у хмару не ходить взагалі", sent.length === 0, sent.length);

r = await call({ method: "GET", pathName: "/.well-known/oauth-protected-resource/mcp" });
check("візитівка: адреса ресурсу = адреса конектора", r.j && r.j.resource === SELF + "/mcp", r.text);
{ const r0 = await call({ method: "GET", pathName: "/.well-known/oauth-protected-resource" });
  check("візитівка відповідає і за короткою адресою", r0.j && r0.j.resource === SELF + "/mcp", r0.text); }
check("візитівка: вхід через Supabase", r.j && r.j.authorization_servers[0] === SB + "/auth/v1");
check("візитівка підказує, які права просити: лише email (без openid)", r.j && JSON.stringify(r.j.scopes_supported) === '["email"]', JSON.stringify(r.j && r.j.scopes_supported));
{ const r0 = await call({ rpc: { method: "ping" } });
  check("401 теж підказує права (scope), і openid серед них нема", /scope="email"/.test(r0.www) && !/openid/.test(r0.www), r0.www); }

const bad = async (name, token) => {
  const x = await call({ token, rpc: { method: "tools/list" } });
  check(name + " — 401 invalid_token", x.status === 401 && /error="invalid_token"/.test(x.www) && toCloud().length === 0, `${x.status} ${x.text}`);
};
await bad("сміття замість пропуску", "abc.def.ghi");
await bad("пропуск, підписаний чужим ключем", await sign(claims(), evil));
await bad("прострочений пропуск", await sign(claims({ exp: now() - 5 })));
await bad("пропуск без строку дії", await sign(claims({ exp: undefined })));
await bad("пропуск від іншого проєкту (iss)", await sign(claims({ iss: "https://evil.supabase.co/auth/v1" })));
await bad("пропуск ЗВИЧАЙНОГО входу (без client_id)", await sign(claims({ client_id: undefined })));
await bad("пропуск без користувача", await sign(claims({ sub: "" })));
await bad("пропуск із дивним id користувача", await sign(claims({ sub: "x&select=*" })));
await bad("пропуск, що почне діяти лише за годину (nbf)", await sign(claims({ nbf: now() + 3600 })));
await bad("пропуск із нечисловим nbf", await sign(claims({ nbf: "зараз" })));
await bad("пропуск анонімної ролі", await sign(claims({ role: "anon" })));
await bad("пропуск для іншого отримувача (aud)", await sign(claims({ aud: "someone-else" })));
await bad("пропуск без отримувача (aud)", await sign(claims({ aud: undefined })));
{ // alg=none і HS256: підпис «порожній» або зроблений відкритим ключем
  const p = b64u(JSON.stringify(claims()));
  await bad("пропуск без підпису (alg none)", b64u(JSON.stringify({ alg: "none", kid: "k1" })) + "." + p + ".");
  await bad("пропуск із підписом HS256", b64u(JSON.stringify({ alg: "HS256", kid: "k1" })) + "." + p + "." + b64u("x"));
}
{ // змінили вміст після підпису
  const [h, , s] = T.split(".");
  await bad("пропуск зі зміненим вмістом", h + "." + b64u(JSON.stringify(claims({ sub: UBIG }))) + "." + s);
}
r = await call({ token: await sign(claims({ client_id: "other-app" })), rpc: { method: "tools/list" }, env: { ...ENV, ALLOWED_CLIENTS: "claude-client" } });
check("ALLOWED_CLIENTS: чужий застосунок — 401", r.status === 401, r.status);
r = await call({ token: T, rpc: { method: "tools/list" }, env: { ...ENV, ALLOWED_CLIENTS: "claude-client, x" } });
check("ALLOWED_CLIENTS: наш застосунок проходить", r.status === 200, r.status);
r = await call({ token: T, rpc: { method: "tools/list" }, env: {} });
check("без налаштувань воркер зачинений (500)", r.status === 500, r.status);
r = await call({ token: T, rpc: { method: "tools/list" }, env: { SUPABASE_URL: SB, SUPABASE_ANON: "x" } });
check("без ALLOWED_CLIENTS воркер зачинений (500)", r.status === 500, r.status);
r = await call({ token: T, rpc: { method: "tools/list" }, env: { ...ENV, ALLOWED_CLIENTS: " , " } });
check("порожній ALLOWED_CLIENTS — теж зачинений (500)", r.status === 500, r.status);
r = await call({ token: await sign(claims({ nbf: now() - 10 })), rpc: { method: "tools/list" } });
check("пропуск із nbf у минулому проходить", r.status === 200, r.status);
r = await call({ token: await sign(claims({ aud: ["authenticated", "other"] })), rpc: { method: "ping" } });
check("отримувач списком, де є наш, — проходить", r.status === 200, r.status);

console.log("\n── Ключі підпису (JWKS) ──");
{ // вигаданий kid не має перетворювати кожен запит на похід до Supabase
  const before = jwksHits;
  for (let i = 0; i < 20; i++) await call({ token: await sign(claims(), good, { kid: "нема-такого-" + i }), rpc: { method: "tools/list" } });
  check("20 запитів із вигаданим kid — щонайбільше 1 позачерговий похід по ключі", jwksHits - before <= 1, jwksHits - before);
}
jwksStatus = 503;
r = await call({ token: T, rpc: { method: "tools/list" } });
check("Supabase не віддає ключі, але вони є в пам'яті — дійсний пропуск працює", r.status === 200, r.status);
{ // «холодний» воркер (ще без ключів у пам'яті) і Supabase лежить: 503, а не «пропуск зіпсований»
  const SB2 = "https://cold-project.supabase.co";
  const t2 = await sign(claims({ iss: SB2 + "/auth/v1" }));
  const before = jwksHits;
  r = await call({ token: t2, rpc: { method: "tools/list" }, env: { ...ENV, SUPABASE_URL: SB2 } });
  check("ключів нема й дістати не вдалось → 503 (не 401)", r.status === 503 && !r.www, `${r.status} ${r.www}`);
  for (let i = 0; i < 10; i++) await call({ token: t2, rpc: { method: "tools/list" }, env: { ...ENV, SUPABASE_URL: SB2 } });
  check("поки Supabase лежить, воркер не довбає його кожним запитом", jwksHits - before <= 1, jwksHits - before);
}
jwksStatus = 200;
r = await call({ token: T, rpc: { method: "tools/list" } });   // повернутись на основний проєкт: ключі перечитаються
check("після аварії воркер знову бере ключі й працює", r.status === 200, r.status);

console.log("\n── Розмова ──");
r = await call({ token: T, rpc: { method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "0" } } } });
check("initialize: та сама версія, що просили", r.status === 200 && r.j.result.protocolVersion === "2025-06-18" && r.j.result.serverInfo.name === "frequency", r.text);
r = await call({ token: T, rpc: { method: "initialize", params: { protocolVersion: "1999-01-01" } } });
check("initialize: невідома версія → наша найновіша", r.j.result.protocolVersion === "2025-11-25", r.text);
r = await call({ token: T, raw: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) });
check("сповіщення → 202 без тіла", r.status === 202 && r.text === "", `${r.status}`);
r = await call({ token: T, rpc: { method: "ping" } });
check("ping", r.status === 200 && r.j.result && Object.keys(r.j.result).length === 0);
r = await call({ token: T, rpc: { method: "tools/list" } });
const tools = (r.j.result && r.j.result.tools) || [];
check("3 інструменти, усі «лише читання»", tools.length === 3 && tools.every((t) => t.annotations.readOnlyHint === true && t.annotations.destructiveHint === false && t.title && t.name.length <= 64), tools.map((t) => t.name).join());
r = await call({ token: T, rpc: { method: "resources/list" } });
check("невідомий метод → помилка -32601", r.j && r.j.error && r.j.error.code === -32601, r.text);
r = await call({ token: T, raw: "{не json" });
check("зламаний JSON → 400", r.status === 400, r.status);
r = await call({ token: T, raw: JSON.stringify([{ jsonrpc: "2.0", id: 1, method: "ping" }]) });
check("пачка запитів → 400", r.status === 400, r.status);
r = await call({ token: T, raw: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping", pad: "x".repeat(70000) }) });
check("завеликий запит → 413", r.status === 413, r.status);
{ // 5 МБ потоком без content-length: воркер має обірвати читання на межі, а не дочитати все
  let pulled = 0;
  const big = new ReadableStream({ pull(c) { if (pulled >= 5 * 1024 * 1024) return c.close(); pulled += 16384; c.enqueue(new Uint8Array(16384).fill(120)); } });
  const res = await worker.fetch(new Request(SELF + "/mcp", { method: "POST", duplex: "half", body: big,
    headers: { authorization: "Bearer " + T, "content-type": "application/json" } }), ENV);
  check("5 МБ потоком без довжини → 413, прочитано не більше ~100 КБ", res.status === 413 && pulled < 200 * 1024, `${res.status}, прочитано ${pulled}`);
}
r = await call({ token: T, method: "GET" });
check("GET /mcp → 405", r.status === 405, r.status);
r = await call({ token: T, pathName: "/", rpc: { method: "ping" } });
check("інша адреса → 404", r.status === 404, r.status);

console.log("\n── Інструменти ──");
r = await tool(T, "frequency_sections");
check("список розділів", !r.isError && /"key":"goals_data"/.test(r.toolText) && !/"value"/.test(r.toolText), r.toolText);
check("у хмару пішов пропуск ЛЮДИНИ і публічний ключ", toCloud().length === 2 && toCloud().every((c) => c.headers.authorization === "Bearer " + T && c.headers.apikey === ENV.SUPABASE_ANON));
check("розділи окремо від фото, фото — лише назви", /key=not\.like\.photo/.test(toCloud()[0].url) && /key=like\.photo/.test(toCloud()[1].url) && /"photos":\[\{"key":"photo:ph_f_1"/.test(r.toolText) && !/base64/.test(r.toolText), r.toolText.slice(0, 200));
check("воркер просить лише рядки власника пропуску (user_id)", toCloud()[0].url.endsWith("&user_id=eq." + UA), toCloud()[0].url);
r = await tool(T, "frequency_read", { key: "goals_data" });
check("читання розділу", !r.isError && /Марафон/.test(r.toolText), r.toolText.slice(0, 80));
r = await tool(T, "frequency_read", { key: "diary_entries_v1" });
check("закритий розділ: «нема або закритий», без помилки", !r.isError && /нема або він закритий/.test(r.toolText), r.toolText);
for (const k of ["photo:", "photo:../x", "goals_data&user_id=neq.x", "../auth", "", "a b", "x".repeat(65)]) {
  r = await tool(T, "frequency_read", { key: k });
  check(`дивна назва розділу ${JSON.stringify(k.slice(0, 24))} — відмова, у хмару не йдемо`, r.isError && toCloud().length === 0, r.toolText);
}
r = await tool(T, "frequency_read", {});
check("без назви розділу — відмова", r.isError && toCloud().length === 0);
r = await tool(T, "frequency_delete_everything");
check("невідомий інструмент → помилка -32602", r.j && r.j.error && r.j.error.code === -32602, r.text);
r = await tool(await sign(claims({ sub: UBIG })), "frequency_read", { key: "goals_data" });
check("завеликий обʼєкт → перелік частин замість обрізаного JSON", !r.isError && /"too_big"/.test(r.toolText) && /"part":"a"/.test(r.toolText) && /"part":"b"/.test(r.toolText) && r.toolText.length < 2000, r.toolText.slice(0, 200));
r = await tool(await sign(claims({ sub: UBIG })), "frequency_read", { key: "goals_data", part: "b" });
check("частину великого розділу читає цілою", !r.isError && /"part":"b"/.test(r.toolText) && (r.toolText.match(/ю/g) || []).length === 80000, r.toolText.length);
r = await tool(await sign(claims({ sub: UARR })), "frequency_read", { key: "fin_ops" });
check("великий список (не обʼєкт) обрізається до 100 тис. символів", r.toolText.length < 100200 && /обрізано/.test(r.toolText), r.toolText.length);

console.log("\n── Картинки ──");
r = await tool(T, "frequency_read", { key: "board" });
check("картинки в розділі замінено позначками, текст папок цілий", !r.isError && /Нотатка один/.test(r.toolText) && /Друга папка/.test(r.toolText) && !/base64/.test(r.toolText) && /\[картинка 1 · jpeg · 66 КБ — frequency_image key=board n=1\]/.test(r.toolText) && /\[картинка 2 · png/.test(r.toolText) && /"images":2/.test(r.toolText), r.toolText.slice(0, 300));
check("розділ з картинкою на 90 тис. символів — відповідь коротка", r.toolText.length < 1000, r.toolText.length);
r = await tool(T, "frequency_read", { key: "board", part: "f_2" });
check("одна папка (part)", !r.isError && /Друга папка/.test(r.toolText) && !/Нотатка один/.test(r.toolText) && /"part":"f_2"/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_read", { key: "board", part: "f_нема" });
check("неіснуюча папка — зрозуміла помилка", r.isError && /нема частини/.test(r.toolText), r.toolText);
r = await tool(T, "frequency_read", { key: "photo:ph_f_1" });
check("фото через frequency_read → підказка про frequency_image", r.isError && /frequency_image/.test(r.toolText), r.toolText);
const imgOf = (r) => ((r.j && r.j.result && r.j.result.content) || []).find((c) => c.type === "image");
r = await tool(T, "frequency_image", { key: "board", n: 2 });
check("frequency_image: картинка з розділу як зображення", !r.isError && imgOf(r) && imgOf(r).data === PNG && imgOf(r).mimeType === "image/png", r.text.slice(0, 200));
r = await tool(T, "frequency_image", { key: "board", n: 1 });
check("frequency_image: та сама нумерація, що в позначках (1 = jpeg)", imgOf(r) && imgOf(r).mimeType === "image/jpeg" && imgOf(r).data === BIGIMG);
r = await tool(T, "frequency_image", { key: "photo:ph_f_1" });
check("frequency_image: окреме фото photo:…", !r.isError && imgOf(r) && imgOf(r).data === PNG, r.text.slice(0, 200));
r = await tool(T, "frequency_image", { key: "board", n: 3 });
check("frequency_image: нема такого номера — помилка", r.isError && /нема картинки/.test(r.toolText), r.toolText);
r = await tool(T, "frequency_image", { key: "goals_data&x=1" });
check("frequency_image: дивна назва — відмова, у хмару не йдемо", r.isError && toCloud().length === 0, r.toolText);
r = await tool(await sign(claims({ sub: UNOBODY })), "frequency_sections");
check("порожній акаунт — зрозуміла відповідь", !r.isError && /Відкритих розділів нема/.test(r.toolText), r.toolText);

cloudStatus = 401;
r = await tool(T, "frequency_sections");
check("база каже «пропуск недійсний» → Claude отримує 401 (оновить пропуск)", r.status === 401 && /invalid_token/.test(r.www), r.status);
cloudStatus = 503;
r = await tool(T, "frequency_sections");
check("база лежить → помилка інструмента, а не «порожньо»", r.status === 200 && r.isError && /не відповіла/.test(r.toolText), r.toolText);
cloudStatus = 200;

console.log("\n── Лише читання ──");
// Проганяємо все, що вміє воркер, і дивимось на КОЖЕН його запит назовні.
const all = [];
const orig = globalThis.fetch;
globalThis.fetch = async (u, i = {}) => { all.push({ url: String(u), method: (i.method || "GET").toUpperCase() }); return orig(u, i); };
await tool(T, "frequency_sections"); await tool(T, "frequency_read", { key: "goals_data" });
await tool(T, "frequency_read", { key: "board", part: "f_1" }); await tool(T, "frequency_image", { key: "photo:ph_f_1" });
await call({ token: T, rpc: { method: "initialize", params: {} } }); await call({ token: T, rpc: { method: "tools/list" } });
globalThis.fetch = orig;
check("усі запити воркера назовні — лише GET", all.length >= 2 && all.every((x) => x.method === "GET"), all.map((x) => x.method).join());
check("воркер ходить лише до нашого Supabase", all.every((x) => x.url.startsWith(SB + "/")), all.map((x) => x.url).join(" "));
check("у цих викликах по ключі підпису не ходили (взято з пам'яті)", all.every((x) => !x.url.includes("jwks")), all.map((x) => x.url).join(" "));
const src = (await import("node:fs")).readFileSync(file, "utf8");
check("у коді воркера нема методів запису до хмари", !/method:\s*["'](POST|PATCH|PUT|DELETE)["']/.test(src));

console.log(`\nРазом: ${pass} ✅  ${fail} ❌`);
process.exit(fail ? 1 : 0);
