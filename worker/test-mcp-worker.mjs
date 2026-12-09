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
let privFail = false;          // імітація: база не відповіла саме на ai_privacy_v1
let raceOnce = false;           // імітація: хтось змінив скриньку між читанням і записом воркера
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  sent.push({ url, method: (init.method || "GET").toUpperCase(), headers: init.headers || {}, body: init.body });
  if (url.endsWith("/auth/v1/.well-known/jwks.json")) {
    jwksHits++;
    if (jwksStatus !== 200) return new Response("down", { status: jwksStatus });
    return new Response(JSON.stringify({ keys: [good.pub] }), { status: 200, headers: { "content-type": "application/json" } });
  }
  if (url.startsWith(SB + "/rest/v1/user_data")) {
    if (cloudStatus !== 200) return new Response(JSON.stringify({ message: "x" }), { status: cloudStatus });
    if (privFail && url.includes("ai_privacy_v1")) return new Response(JSON.stringify({ message: "x" }), { status: 503 });
    const tok = String((init.headers || {}).authorization || "").replace(/^Bearer /, "");
    const sub = JSON.parse(Buffer.from(tok.split(".")[1], "base64url").toString()).sub;
    const q = new URL(url).searchParams;
    // «база» віддає рядки того, чий пропуск (RLS), і лише якщо воркер сам попросив саме їх
    const M = (init.method || "GET").toUpperCase();
    if (M === "POST") {
      const b = JSON.parse(init.body);
      if (b.user_id !== sub) return new Response(JSON.stringify({ message: "rls" }), { status: 403 });
      DATA[sub] = DATA[sub] || [];
      if (DATA[sub].some((r) => r.key === b.key)) return new Response(JSON.stringify({ code: "23505" }), { status: 409 });
      const row = { key: b.key, value: b.value, updated_at: b.updated_at };
      DATA[sub].push(row);
      return new Response(JSON.stringify([row]), { status: 201, headers: { "content-type": "application/json" } });
    }
    if (M === "PATCH") {
      const b = JSON.parse(init.body);
      const list = q.get("user_id") === "eq." + sub ? (DATA[sub] || []) : [];
      if (raceOnce) { raceOnce = false; const r0 = list.find((r) => r.key === "mcp_inbox"); if (r0) { r0.value = { v: 1, items: r0.value.items.concat([{ id: "чуже", op: "block.done", args: {} }]) }; r0.updated_at = "2026-12-05T23:59:59.000+00:00"; } }
      const hit = list.filter((r) => "eq." + r.key === q.get("key") && "eq." + r.updated_at === q.get("updated_at"));
      hit.forEach((r) => { r.value = b.value; r.updated_at = b.updated_at; });
      return new Response(JSON.stringify(hit), { status: 200, headers: { "content-type": "application/json" } });
    }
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
check("8 інструментів: 6 «лише читання» + frequency_queue + frequency_do", tools.length === 8 && tools.filter((t) => t.name !== "frequency_do" && t.name !== "frequency_queue").every((t) => t.annotations.readOnlyHint === true && t.annotations.destructiveHint === false && t.title && t.name.length <= 64) && tools.find((t) => t.name === "frequency_do")?.annotations.readOnlyHint === false, tools.map((t) => t.name).join());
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
check("у хмару пішов пропуск ЛЮДИНИ і публічний ключ (3 запити: розділи, фото, перемикачі приватності)", toCloud().length === 3 && toCloud().every((c) => c.headers.authorization === "Bearer " + T && c.headers.apikey === ENV.SUPABASE_ANON));
check("розділи окремо від фото, фото — лише назви", toCloud().some((c) => /key=not\.like\.photo/.test(c.url)) && toCloud().some((c) => /key=like\.photo/.test(c.url)) && toCloud().some((c) => /key=eq\.ai_privacy_v1/.test(c.url)) && /"photos":\[\{"key":"photo:ph_f_1"/.test(r.toolText) && !/base64/.test(r.toolText), r.toolText.slice(0, 200));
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

console.log("\n── Довідник блоків ──");
r = await tool(T, "frequency_blocks");
{ let d = null; try { d = JSON.parse(r.toolText); } catch (_) {}
  check("довідник: 40 блоків реєстру, з назвою й будовою", !r.isError && d && d.blocks.length === 40 && d.blocks.every((b) => b.k && b.name && b.what && b.fields), r.toolText.slice(0, 120));
  check("довідник пояснює нетекстові: таблиця, борги, час папки", d && /cols/.test(d.blocks.find((b) => b.k === "tbl").fields) && /Гаманець/.test(d.blocks.find((b) => b.k === "wgdebt").fields) && d.blocks.find((b) => b.k === "dtime").widget === true);
  check("довідник знає старі блоки з даних", d && d.old.some((o) => o.k === "check" && o.upgrade_to === "task"));
  check("довідник у хмару не ходить", toCloud().length === 0); }
r = await tool(T, "frequency_do", { actions: [{ op: "block.add", args: { folderKey: "f_1", blocks: [{ k: "ai" }] } }] });
check("block.add «Флоу AI» — відмова (створює лише людина)", r.isError && /вид блоку/.test(r.toolText), r.toolText.slice(0, 120));
r = await tool(T, "frequency_do", { actions: [{ op: "block.add", args: { folderKey: "f_1", blocks: [{ k: "nosuch" }] } }] });
check("block.add невідомого виду — відмова", r.isError && /«nosuch» нема/.test(r.toolText), r.toolText.slice(0, 120));
DATA[UA] = DATA[UA].filter((x) => x.key !== "mcp_inbox");

console.log("\n── Скринька доручень (frequency_do) ──");
const inboxOf = (u) => (DATA[u] || []).find((r) => r.key === "mcp_inbox");
r = await tool(T, "frequency_do", { actions: [{ op: "block.add", args: { folderKey: "f_1", blocks: [{ k: "task", text: "Купити квитки" }] } }], note: "проба" });
check("перше доручення: скринька створена (POST), відповідь з id", !r.isError && /"queued":\[\{"id":"c/.test(r.toolText) && inboxOf(UA)?.value.items.length === 1 && toCloud().some((c) => c.method === "POST"), r.toolText.slice(0, 200));
check("доручення лежить як є: op, args, note, час", inboxOf(UA).value.items[0].op === "block.add" && inboxOf(UA).value.items[0].args.blocks[0].text === "Купити квитки" && inboxOf(UA).value.items[0].note === "проба" && !!inboxOf(UA).value.items[0].at);
check("запис іде з пропуском людини і лише на mcp_inbox", toCloud().filter((c) => c.method !== "GET").every((c) => c.headers.authorization === "Bearer " + T && (/key=eq\.mcp_inbox/.test(c.url) || JSON.parse(c.body).key === "mcp_inbox")));
r = await tool(T, "frequency_do", { actions: [{ op: "block.done", args: { folderKey: "f_1", blockId: 1795940787442.9094, done: true } }, { op: "folder.remove", args: { folderKey: "f_2" } }] });
check("друге доручення дописується (PATCH з перевіркою updated_at), числовий id блоку ок", !r.isError && inboxOf(UA).value.items.length === 3 && toCloud().some((c) => c.method === "PATCH" && /updated_at=eq\./.test(c.url)), r.toolText.slice(0, 200));
check("про папку попереджає: застосунок спитає людину", /спитає в людини/.test(r.toolText), r.toolText);
raceOnce = true;
r = await tool(T, "frequency_do", { actions: [{ op: "block.edit", args: { folderKey: "f_1", blockId: "b1", text: "Новий текст" } }] });
check("хтось змінив скриньку між читанням і записом → перечитати, чуже не затерти", !r.isError && inboxOf(UA).value.items.some((x) => x.id === "чуже") && inboxOf(UA).value.items.some((x) => x.op === "block.edit"), JSON.stringify(inboxOf(UA).value.items.map((x) => x.id)));
const n0 = inboxOf(UA).value.items.length;
for (const [bad, why] of [
  [{ op: "board.wipe", args: {} }, "невідома дія"],
  [{ op: "block.edit", args: { folderKey: "f_1", blockId: "b1" } }, "потрібне поле"],
  [{ op: "block.edit", args: { folderKey: "f_1", blockId: "b1", text: "x", user_id: "чужий" } }, "зайві поля"],
  [{ op: "block.edit", args: { folderKey: "f_1", blockId: "b1", text: "я".repeat(4001) } }, "текст до 4000"],
  [{ op: "block.add", args: { folderKey: "f_1", blocks: [{ k: "<script>", text: "x" }] } }, "вид блоку"],
  [{ op: "block.done", args: { folderKey: "f_1", blockId: "b1", done: "так" } }, "true або false"],
  [{ op: "money.expense", args: { amount: -5, label: "x" } }, "більше 0"],
  [{ op: "milestone.add", args: { goalId: "g1", t: "x", ym: "2026-13" } }, "РРРР-ММ"],
  [{ op: "table.row_add", args: { folderKey: "f_1", blockId: "t1", cells: [] } }, "1–20"],
  [{ op: "goal.create", args: JSON.parse('{"name":"x","__proto__":{"polluted":1}}') }, "зайві поля"],
  [{ op: "goal.create", args: { name: "x", constructor: { prototype: { p: 1 } } } }, "зайві поля"],
  [{ op: "constructor", args: {} }, "невідома дія"],
  [{ op: "folder.rename", args: { folderKey: "__proto__", name: "x" } }, "має бути id"],
  [{ op: "folder.rename", args: { folderKey: "f_1\u202e", name: "x" } }, "має бути id"],
  [{ op: "block.done", args: { folderKey: "f_1", blockId: -1, done: true } }, "має бути id"],
  [{ op: "folder.create", args: { name: "x", emoji: "<svg onload=x>" } }, "один емодзі"],
]) {
  r = await tool(T, "frequency_do", { actions: [{ op: "goal.create", args: { name: "добре" } }, bad] });
  check(`криве доручення (${why}) — відмова, нічого не записано, навіть добре поруч`, r.isError && r.toolText.includes(why) && inboxOf(UA).value.items.length === n0, r.toolText.slice(0, 160));
}
r = await tool(T, "frequency_do", { actions: Array.from({ length: 21 }, () => ({ op: "goal.create", args: { name: "x" } })) });
check("понад 20 доручень за раз — відмова", r.isError && inboxOf(UA).value.items.length === n0);
r = await tool(T, "frequency_do", {});
check("без actions — відмова", r.isError);
for (let i = 0; i < 6; i++) await tool(T, "frequency_do", { actions: Array.from({ length: 20 }, (_, j) => ({ op: "goal.create", args: { name: "ціль " + i + "-" + j } })) });
check("скринька тримає лише 100 останніх доручень", inboxOf(UA).value.items.length === 100 && inboxOf(UA).value.items[99].args.name === "ціль 5-19", inboxOf(UA).value.items.length);
{ // важкі доручення: скринька обрізає старі за байтами і не заклинює
  const big = () => ({ op: "block.add", args: { folderKey: "f_1", blocks: Array.from({ length: 12 }, () => ({ k: "note", text: "я".repeat(2000) })) } });
  let okAll = true;
  for (let i = 0; i < 6; i++) { r = await tool(T, "frequency_do", { actions: [big()] }); okAll = okAll && !r.isError; }
  const bytes = new TextEncoder().encode(JSON.stringify(inboxOf(UA).value)).length;
  check("6 важких доручень по ~48 КБ — усі прийнято, скринька ≤180 КБ, старі витіснено", okAll && bytes <= 180000 && /"dropped_old"/.test(r.toolText), bytes + " байт; " + r.toolText.slice(0, 120));
  r = await tool(T, "frequency_do", { actions: Array.from({ length: 4 }, big) });
  check("пачка понад 64 КБ не доходить навіть до скриньки (запит завеликий)", r.status === 413, r.status);
}
cloudStatus = 503;
r = await tool(T, "frequency_do", { actions: [{ op: "goal.create", args: { name: "x" } }] });
check("хмара лежить → чесна помилка, а не «записано»", r.isError && /не відповіла/.test(r.toolText), r.toolText);
cloudStatus = 200;

console.log("\n── Етап А: поля, свої ключі, dry_run, черга ──");
{
  const tl = (await call({ token: T, rpc: { method: "tools/list" } })).j.result.tools;
  const fd = tl.find((t) => t.name === "frequency_do");
  check("схема frequency_do — окремо для кожної дії (anyOf), з обовʼязковими полями", Array.isArray(fd.inputSchema.properties.actions.items.anyOf) && fd.inputSchema.properties.actions.items.anyOf.length === 64
    && fd.inputSchema.properties.actions.items.anyOf.find((x) => x.properties.op.const === "block.add").properties.args.required.join() === "folderKey,blocks");
  check("опис каже про форматування, ліміт і frequency_queue", /\*\*жирний\*\*/.test(fd.description) && /До 20 доручень/.test(fd.description) && /frequency_queue/.test(fd.description));
}
r = await tool(T, "frequency_do", { actions: [{ op: "block.add", args: { folder: "f_1", blocks: [{ k: "note" }] } }] });
check("помилка перелічує ВСІ поля дії одразу", r.isError && /зайві поля «folder»/.test(r.toolText) && /folderKey: потрібне поле/.test(r.toolText) && /Поля block.add: folderKey \(id\), blocks \(масив блоків\), at\? \(ціле число\)/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "block.add", args: { folderKey: "f_1", blocks: [{ k: "note", cols: [] }] } }] });
check("зайве поле блоку — з переліком дозволених для цього виду", r.isError && /блок «note»: зайві поля «cols». Можна: k, text, id/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA] = DATA[UA].filter((x) => x.key !== "mcp_inbox" && x.key !== "mcp_done");
DATA[UA].push({ key: "folders_cfg", value: { f_1: { name: "Одна" } }, updated_at: "2026-12-05T10:00:00+00:00" });
const big1 = { actions: [
  { op: "folder.create", args: { name: "Концерти", key: "f_c_konc1" } },
  { op: "block.add", args: { folderKey: "f_c_konc1", blocks: [{ k: "h1", text: "Грудень" }, { k: "note", text: "**Головне:** квитки" },
    { k: "tbl", id: "pgkonc", title: "Концерти", cols: [{ t: "Місто", ty: "text" }, { t: "Статус", ty: "status" }, { t: "Дата", ty: "date" }], rows: [["Варшава", "Заплановано", "2026-12-20"]] }] } },
  { op: "table.row_add", args: { folderKey: "f_c_konc1", blockId: "pgkonc", cells: ["Краків", "Заплановано", "2026-12-27"] } }] };
r = await tool(T, "frequency_do", { ...big1, dry_run: true });
check("dry_run: пачка «папка + блоки + таблиця» з власними ключами — без застережень і без запису", !r.isError && /"dry_run":true/.test(r.toolText) && !/warnings/.test(r.toolText) && !inboxOf(UA), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "block.edit", args: { folderKey: "f_nema", blockId: "pgx", text: "x" } }], dry_run: true });
check("dry_run: неіснуюча папка й блок — застереження, нічого не записано", /папки f_nema нема/.test(r.toolText) && !inboxOf(UA), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", big1);
check("та сама пачка по-справжньому — у скриньці 3 доручення", !r.isError && inboxOf(UA).value.items.length === 3 && inboxOf(UA).value.items[1].args.blocks[2].cols.length === 3, r.toolText.slice(0, 160));
r = await tool(T, "frequency_queue", {});
check("frequency_queue: усі 3 — queued, з підказкою", !r.isError && (r.toolText.match(/"st":"queued"/g) || []).length === 3 && /hint/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA].push({ key: "mcp_done", value: { v: 1, items: { [inboxOf(UA).value.items[0].id]: { st: "ok", key: "f_c_konc1", msg: "Папку створено" } } }, updated_at: "2026-12-05T10:00:00+00:00" });
const ids3 = inboxOf(UA).value.items.map((x) => x.id);
r = await tool(T, "frequency_queue", { cancel: [ids3[0], ids3[2]] });
check("cancel: виконане не скасовується, те, що чекає, — прибрано з черги", !r.isError && /"cancelled":\["/.test(r.toolText) && r.toolText.includes('"not_cancelled":["' + ids3[0]) && inboxOf(UA).value.items.length === 2 && !inboxOf(UA).value.items.some((x) => x.id === ids3[2]), r.toolText.slice(0, 260));
check("у черзі видно результат зробленого (key)", /"st":"ok"/.test(r.toolText) && /"key":"f_c_konc1"/.test(r.toolText));
DATA[UA] = DATA[UA].filter((x) => x.key !== "mcp_done");
r = await tool(T, "frequency_read", { key: "mcp_done" });
check("mcp_done ще нема — чесне пояснення, а не «закритий»", /Результатів ще нема/.test(r.toolText), r.toolText);
DATA[UA] = DATA[UA].filter((x) => x.key !== "mcp_inbox" && x.key !== "folders_cfg");

console.log("\n── Етап Б: таблиці й пошук ──");
r = await tool(T, "frequency_do", { actions: [
  { op: "table.rename", args: { folderKey: "f_1", blockId: "pgt", title: "Бюджет" } },
  { op: "table.col_add", args: { folderKey: "f_1", blockId: "pgt", t: "Ціна", ty: "num", at: 1 } },
  { op: "table.col_set", args: { folderKey: "f_1", blockId: "pgt", col: 0, t: "Місто" } },
  { op: "table.col_remove", args: { folderKey: "f_1", blockId: "pgt", col: 2 } }], dry_run: true });
check("нові дії таблиці проходять перевірку полів", !r.isError && /"valid":4/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "table.col_add", args: { folderKey: "f_1", blockId: "pgt", t: "x", ty: "money" } }] });
check("невідомий тип колонки — відмова з переліком типів", r.isError && /тип колонки — text, num, check, date, status/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [
  { op: "goal.remove", args: { goalId: "g_1" } },
  { op: "milestone.remove", args: { goalId: "g_1", msId: "ms_1" } },
  { op: "step.remove", args: { goalId: "g_1", stepId: "st_1" } },
  { op: "plan.remove", args: { ds: "2026-12-07", blockId: "b_1" } },
  { op: "money.remove", args: { opId: "1795_ab" } },
  { op: "diary.remove", args: { ds: "2026-12-01" } },
  { op: "goal.move", args: { goalId: "g_1", to: 0 } },
  { op: "step.move", args: { goalId: "g_1", stepId: "st_1", to: 2 } },
  { op: "milestone.move", args: { goalId: "g_1", msId: "ms_1", ym: "2027-02" } },
  { op: "folder.order", args: { folderKey: "f_1", to: 0 } },
  { op: "table.row_move", args: { folderKey: "f_1", blockId: "pgt", row: 3, to: 0 } }], dry_run: true });
check("видалення й порядок: 11 нових дій проходять перевірку полів", !r.isError && /"valid":11/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "plan.remove", args: { ds: "2026-13-40", blockId: "b_1" } }] });
check("plan.remove: невірний день — відмова «день РРРР-ММ-ДД»", r.isError && /день РРРР-ММ-ДД/.test(r.toolText), r.toolText.slice(0, 200));
// 07.12.2026: відмітка звички цілі (Карта звичок) і перенос зі «Вхідних» (plan.edit toDs уже в довіднику)
r = await tool(T, "frequency_do", { actions: [
  { op: "habit.log", args: { goalId: "g_1", ds: "2026-12-06", done: true } },
  { op: "habit.log", args: { goalId: "g_1", ds: "2026-12-05", done: false } },
  { op: "plan.edit", args: { ds: "2026-12-04", blockId: "t_1", toDs: "2026-12-07" } }], dry_run: true });
check("habit.log (ставити й знімати) і перенос зі Вхідних: поля проходять перевірку", !r.isError && /"valid":3/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "habit.log", args: { goalId: "g_1", ds: "2026-13-40", done: true } }] });
check("habit.log: невірний день — відмова «день РРРР-ММ-ДД»", r.isError && /день РРРР-ММ-ДД/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "habit.log", args: { goalId: "g_1", ds: "2026-12-06" } }] });
check("habit.log: без done — відмова", r.isError, r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "goal.remove", args: { goalId: "__proto__" } }] });
check("goal.remove: службова назва замість id — відмова", r.isError, r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [
  { op: "goal.create", args: { name: "Подушка", key: "g_c_podushka" } },
  { op: "milestone.add", args: { goalId: "g_c_podushka", t: "Перші 500", ym: "2027-01" } },
  { op: "money.expense", args: { amount: 120, label: "Кава", cur: "UAH", cat: "snack", date: "2026-12-05", acc: "acc_1" } },
  { op: "money.income", args: { amount: 900, label: "Зарплата", cur: "EUR", date: "2026-12-01" } },
  { op: "diary.add", args: { text: "Підсумок дня" } },
  { op: "money.start_set", args: { amount: 920 } }], dry_run: true });
check("етап 1: key цілі, валюта, категорія, дата, diary.add, start_set — поля проходять", !r.isError && /"valid":6/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "money.expense", args: { amount: 5, label: "x", cur: "uah" } }] });
check("валюта малими літерами — відмова", r.isError && /три великі літери/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "goal.create", args: { name: "x", key: "g_m_1" } }] });
check("чужий формат ключа цілі — відмова", r.isError && /g_c_/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [
  { op: "plan.add", args: { t: "Зал", ds: "2026-12-07", h: 19.5, endH: 21 } },
  { op: "plan.add", args: { t: "Подзвонити", goalId: "g_1", size: "S" } },
  { op: "plan.done", args: { ds: "2026-12-07", blockId: "b_1", done: true } },
  { op: "plan.edit", args: { ds: "2026-12-07", blockId: "b_1", t: "Зал і сауна", toDs: "2026-12-08" } }], dry_run: true });
check("етап 2: plan.add / done / edit — поля проходять", !r.isError && /"valid":4/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "plan.add", args: { t: "x", h: 25 } }] });
check("plan.add: година 25 — відмова", r.isError && /година 0–24/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [
  { op: "envelope.create", args: { name: "Подушка", emoji: "🛟", goal: 30000 } },
  { op: "envelope.edit", args: { envId: "env_1", name: "Подушка безпеки", goal: 0 } },
  { op: "envelope.remove", args: { envId: "env_2" } },
  { op: "envelope.link_goal", args: { envId: "env_1", goalId: "g_1" } },
  { op: "account.create", args: { name: "Готівка", kind: "spend" } },
  { op: "money.transfer", args: { from: "main", to: "acc_1", amount: 2000, fee: 30 } }], dry_run: true });
check("етап 3: конверти, рахунок, переказ — поля проходять", !r.isError && /"valid":6/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "money.transfer", args: { from: "main", to: "acc_1", amount: 10, fee: -1 } }] });
check("переказ: відʼємна комісія — відмова", r.isError && /число від 0/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA].push({ key: "folders_cfg", value: { f_1: { name: "Подорожі" }, f_2: { name: "Робота" } }, updated_at: "2026-12-05T10:00:00+00:00" });
r = await tool(T, "frequency_search", { query: "друга" });
check("пошук знаходить текст блоку: папка, id, уривок", !r.isError && /"folderKey":"f_2"/.test(r.toolText) && /"folder":"Робота"/.test(r.toolText) && /Друга папка/.test(r.toolText) && !/base64/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_search", { query: "подорож" });
check("пошук знаходить назву папки", /"match":"назва папки"/.test(r.toolText) && /Подорожі/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_search", { query: "x" });
check("закороткий запит — відмова", r.isError);
DATA[UA] = DATA[UA].filter((x) => x.key !== "folders_cfg");

console.log("\n── Пакет А: розділи, закриті людиною (AI і приватність) ──");
DATA[UA].push({ key: "fin_ops", value: [{ id: "o1", amount: 5 }], updated_at: "2026-12-06T10:00:00+00:00" },
  { key: "ai_privacy_v1", value: { off: false, consent: 2, deny: { finance: true, photos: true } }, updated_at: "2026-12-06T10:00:00+00:00" });
r = await tool(T, "frequency_sections");
check("закриті розділи не видно в sections (fin_ops, фото) і названо, що закрито", !/"fin_ops"/.test(r.toolText) && !/photo:ph_f_1/.test(r.toolText) && /closed_by_person/.test(r.toolText) && /goals_data/.test(r.toolText), r.toolText.slice(0, 300));
r = await tool(T, "frequency_read", { key: "fin_ops" });
check("читання закритого розділу — відмова з поясненням", r.isError && /закрила від ШІ/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_image", { key: "photo:ph_f_1" });
check("фото закрито — картинку не віддає", r.isError && /Фото/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "money.expense", args: { amount: 5, label: "x" } }] });
check("запис у закритий розділ — відмова, нічого не записано", r.isError && /Фінанси/.test(r.toolText) && !inboxOf(UA), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "goal.create", args: { name: "x" } }], dry_run: true });
check("відкритий розділ працює далі", !r.isError, r.toolText.slice(0, 200));
DATA[UA].push({ key: "moods_v1", value: { "2026-12-01": 4 }, updated_at: "2026-12-06T10:00:00+00:00" });
DATA[UA] = DATA[UA].map((x) => x.key === "goals_data" ? { ...x, value: { goals: [{ id: 1, name: "Марафон", money: { envId: "e1", sum: 900 }, budget: { hWeek: 3, money: 500 } }] } } : x);
r = await tool(T, "frequency_read", { key: "goals_data" });
check("Фінанси закрито: goals_data без грошей цілей (назва лишилась)", !r.isError && /Марафон/.test(r.toolText) && !/900|500|envId/.test(r.toolText) && /hWeek/.test(r.toolText), r.toolText.slice(0, 300));
DATA[UA] = DATA[UA].map((x) => x.key === "ai_privacy_v1" ? { ...x, value: { deny: { diary: true } } } : x);
r = await tool(T, "frequency_read", { key: "moods_v1" });
check("Щоденник закрито: настрої (moods_v1) теж закрито", r.isError && /Щоденник/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA] = DATA[UA].map((x) => x.key === "ai_privacy_v1" ? { ...x, value: { off: true, deny: {} } } : x);
r = await tool(T, "frequency_read", { key: "goals_data" });
check("ШІ вимкнено повністю — читання відмова", r.isError && /вимкнула ШІ/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_sections");
check("ШІ вимкнено — sections лише пояснення, без розділів", /вимкнула ШІ/.test(r.toolText) && !/goals_data/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "goal.create", args: { name: "x" } }] });
check("ШІ вимкнено — доручення не приймаються", r.isError && /вимкнула ШІ/.test(r.toolText) && !inboxOf(UA), r.toolText.slice(0, 200));
r = await tool(T, "frequency_blocks");
check("ШІ вимкнено — довідник блоків (без даних людини) працює", !r.isError, r.toolText.slice(0, 100));
DATA[UA] = DATA[UA].map((x) => x.key === "ai_privacy_v1" ? { ...x, value: { deny: { diary: true } } } : x);
privFail = true;
r = await tool(T, "frequency_read", { key: "fin_ops" });
check("перемикачі не прочиталися (503) — закрито все (fail-closed)", r.isError && /закрила від ШІ/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_read", { key: "board", part: "f_1" });
check("…а незакриваний розділ читається", !r.isError, r.toolText.slice(0, 200));
privFail = false;
DATA[UA] = DATA[UA].map((x) => x.key === "goals_data" ? { ...x, value: { goals: [{ id: 1, name: "Марафон" }] } } : x);
DATA[UA] = DATA[UA].filter((x) => x.key !== "fin_ops" && x.key !== "ai_privacy_v1" && x.key !== "moods_v1");

console.log("\n── Пакет 3 огляду Гаманця: fin_summary і нові дії (09.12.2026) ──");
DATA[UA].push(
  { key: "main_cur", value: "EUR", updated_at: "2026-12-09T10:00:00+00:00" },
  { key: "fin_accounts", value: [{ id: "main", name: "Картка", kind: "spend", start: { EUR: { a: 308.13, d: "2026-12-02", src: ["start_cur_x1"] } } }, { id: "acc_cash", name: "Готівка", kind: "spend" }], updated_at: "2026-12-09T10:00:00+00:00" },
  { key: "fin_ops", value: [
    { id: "start_cur_x1", _tr: true, cur: "EUR", date: "2026-12-02", type: "in", label: "Стартовий залишок", amount: 308.13 },
    { id: "a1", date: "2026-12-06", type: "out", label: "Програш", amount: 264.79, cat: "gamble" },
    { id: "a2", date: "2026-12-06", type: "out", label: "Продукти", amount: 18.19, cat: "food" },
    { id: "a3", date: "2026-12-07", type: "out", label: "без кат", amount: 5 },
    { id: "xf1o", type: "out", amount: 100, date: "2026-12-06", _tr: true, _xfer: "xf1", label: "→ Готівка" },
    { id: "xf1i", type: "in", amount: 100, date: "2026-12-06", _tr: true, _xfer: "xf1", acc: "acc_cash", label: "← Картка" },
    { id: "adj1", type: "in", amount: 3, date: "2026-12-07", _tr: true, _adj: true, label: "Звірка балансу" },
    { id: "u1", type: "in", amount: 1000, cur: "UAH", date: "2026-12-05", label: "гривні" }], updated_at: "2026-12-09T10:00:00+00:00" },
  { key: "envelopes", value: [{ id: "e1", name: "Подушка", goal: 5000, ops: [] }], updated_at: "2026-12-09T10:00:00+00:00" },
  { key: "wl_prefs", value: { lim: { food: 25 } }, updated_at: "2026-12-09T10:00:00+00:00" });
r = await tool(T, "frequency_fin_summary", { month: "2026-12" });
{ let j = null; try { j = JSON.parse(r.toolText); } catch (_) {}
  const main = j && j.accounts.find((a) => a.id === "main"), cash = j && j.accounts.find((a) => a.id === "acc_cash"), food = j && j.month.categories.find((c) => c.cat === "food");
  check("fin_summary: старт рахується раз (тінь не вдруге), переказ і звірка — не дохід/витрата",
    !!j && main.balance === Math.round((308.13 - 264.79 - 18.19 - 5 - 100 + 3) * 100) / 100 && cash.balance === 100 && j.month.income === 0 && j.month.expense === 287.98 && main.start.amount === 308.13, r.toolText.slice(0, 300));
  check("fin_summary: категорії, ліміт і ризикові; «без категорії» окремо; гривні — окремий баланс",
    !!j && food.limit === 25 && food.pct === 73 && j.month.risky === 264.79 && j.month.categories.some((c) => c.cat === null && c.spent === 5) && j.other_currencies[0].cur === "UAH" && j.other_currencies[0].balance === 1000, r.toolText.slice(0, 300)); }
r = await tool(T, "frequency_fin_summary", { month: "2026-13" });
check("fin_summary: кривий місяць — відмова", r.isError);
r = await tool(T, "frequency_do", { actions: [
  { op: "money.edit", args: { opId: "a3", cat: "food", amount: 6 } }, { op: "transfer.remove", args: { xferId: "xf1" } },
  { op: "envelope.op_remove", args: { envId: "e1", eopId: "eop1" } }, { op: "budget.set", args: { cat: "gamble", limit: 0 } },
  { op: "category.create", args: { name: "Кафе", risk: false } }, { op: "money.start_set", args: { amount: 300, cur: "EUR", date: "2026-12-01" } },
  { op: "money.start_remove", args: { cur: "UAH" } }], dry_run: true });
check("нові дії Гаманця проходять перевірку полів (dry_run)", !r.isError, r.toolText.slice(0, 300));
r = await tool(T, "frequency_do", { actions: [{ op: "budget.set", args: { cat: "food" } }], dry_run: true });
check("budget.set без limit — відмова з переліком полів", r.isError && /limit/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA].push({ key: "ai_privacy_v1", value: { deny: { finance: true } }, updated_at: "2026-12-09T10:00:00+00:00" });
r = await tool(T, "frequency_fin_summary", {});
check("fin_summary: «Фінанси» закрито — відмова", r.isError && /Фінанси/.test(r.toolText), r.toolText.slice(0, 200));
r = await tool(T, "frequency_do", { actions: [{ op: "budget.set", args: { cat: "food", limit: 10 } }] });
check("budget.set / category.create теж під перемикачем «Фінанси»", r.isError && /Фінанси/.test(r.toolText), r.toolText.slice(0, 200));
DATA[UA] = DATA[UA].filter((x) => !["main_cur", "fin_accounts", "fin_ops", "envelopes", "wl_prefs", "ai_privacy_v1"].includes(x.key));

console.log("\n── Побажання 09.12: вкладки, звичка, повтори, правки цілі, вигляд папки, вкладені блоки ──");
{
  const keep = DATA[UA].slice();
  DATA[UA] = DATA[UA].filter((x) => !["folders_cfg", "goals_data", "home_tabs_v1", "ai_privacy_v1"].includes(x.key));
  DATA[UA].push(
    { key: "folders_cfg", value: { f_1: { name: "Подорожі" }, f_2: { name: "Робота" }, f_3: { name: "Квитки", parent: "f_1" }, f_4: { name: "Англійська" } }, updated_at: "2026-12-09T10:00:00+00:00" },
    // prefSet пише рядком — воркер має розуміти і рядок, і масив
    { key: "home_tabs_v1", value: JSON.stringify([{ id: "tw1", name: "Робота", emoji: "💼", at: 1 }, { id: "tcold", name: "Стара", at: 2 }]), updated_at: "2026-12-09T10:00:00+00:00" },
    { key: "goals_data", value: { goals: [{ id: "g_1", name: "Англійська", ms: [{ id: "ms_1", ym: "2026-12", t: "A2" }], folderKey: "f_4" }, { id: "g_2", name: "Марафон", ms: [] }],
      planner: { recurring: [{ id: "rt_c_1", t: "Зал", h: 19, endH: 20 }, { id: "rt_m_g_1", t: "Англійська" }] } }, updated_at: "2026-12-09T10:00:00+00:00" });
  const before = JSON.stringify(inboxOf(UA) || null);
  const all13 = [
    { op: "tab.create", args: { name: "Навчання", emoji: "📚", pin: true, key: "tcnavch" } },
    { op: "tab.rename", args: { tabId: "tw1", name: "Робота 2027" } },
    { op: "tab.order", args: { tabId: "tw1", to: 1 } },
    { op: "folder.tab", args: { folderKey: "f_4", tabId: "tcnavch" } },
    { op: "folder.tab", args: { folderKey: "f_2" } },
    { op: "tab.remove", args: { tabId: "tw1" } },
    { op: "habit.set", args: { goalId: "g_1", name: "15 хв англійська", start: "2026-12-01" } },
    { op: "plan.recur_add", args: { t: "Англійська", h: 7.5, endH: 8, dows: [1, 3, 5], goalId: "g_1" } },
    { op: "plan.recur_remove", args: { recurId: "rt_c_1" } },
    { op: "goal.edit", args: { goalId: "g_2", name: "Марафон 2027", emoji: "🏃", due: "2027-10-01", main: true } },
    { op: "goal.folder", args: { goalId: "g_2", folderKey: "f_2" } },
    { op: "milestone.edit", args: { goalId: "g_1", msId: "ms_1", t: "A2 — іспит" } },
    { op: "folder.style", args: { folderKey: "f_1", color: "#5b8def", icon: "fo-plane" } },
    { op: "block.add", args: { folderKey: "f_1", blocks: [
      { k: "toggle", text: "Що взяти", children: [{ k: "task", text: "Паспорт", done: false }, { k: "bullet", text: "Зарядка" }] },
      { k: "page", title: "Маршрут", children: [{ k: "h2", text: "День 1" }, { k: "note", text: "Львів" }, { k: "divider" }] },
      { k: "card", title: "Бюджет", bg: "plain", children: [{ k: "note", text: "до 20 000" }] }] } }];
  r = await tool(T, "frequency_do", { actions: all13, dry_run: true });
  check("dry_run: 14 доручень нових дій — поля гаразд, застережень нема, нічого не записано", !r.isError && /"valid":14/.test(r.toolText) && !/warnings/.test(r.toolText) && JSON.stringify(inboxOf(UA) || null) === before, r.toolText.slice(0, 400));
  r = await tool(T, "frequency_do", { actions: [
    { op: "tab.rename", args: { tabId: "tnema", name: "x" } },
    { op: "folder.tab", args: { folderKey: "f_3", tabId: "tw1" } },
    { op: "habit.set", args: { goalId: "g_nema", name: "x" } },
    { op: "milestone.edit", args: { goalId: "g_1", msId: "ms_nema", t: "x" } },
    { op: "plan.recur_remove", args: { recurId: "rt_m_g_1" } },
    { op: "plan.recur_remove", args: { recurId: "rt_nema" } },
    { op: "goal.folder", args: { goalId: "g_2", folderKey: "f_4" } },
    { op: "tab.create", args: { name: "x", key: "tcold" } }], dry_run: true });
  const t = r.toolText;
  check("dry_run: застереження — нема вкладки, підпапка, нема цілі, нема кроку, розклад цілі, нема повтору, папка чужої цілі, зайнятий ключ вкладки",
    /1: вкладки tnema нема/.test(t) && /2: папка f_3 — підпапка/.test(t) && /3: цілі g_nema нема/.test(t) && /4: кроку \(віхи\) ms_nema нема/.test(t) &&
    /5: це розклад цілі/.test(t) && /6: повтору rt_nema нема/.test(t) && /7: папка f_4 уже привʼязана/.test(t) && /8: ключ вкладки tcold уже зайнятий/.test(t), t.slice(0, 700));
  { // стеля повторів: ≤3 від ШІ на день тижня (наявні 2 у понеділок + пачка з двох)
    const gd = DATA[UA].find((x) => x.key === "goals_data"), was = JSON.stringify(gd.value);
    gd.value.planner.recurring.push({ id: "rt_c_a", t: "А", h: 6, endH: 7, repeat: { type: "custom", dows: [1, 2] }, _src: "claude" },
      { id: "rt_ai_b", t: "Б", h: 9, endH: 10, repeat: { type: "custom", dows: [1] }, _src: "ai" },
      { id: "rt_c_off", t: "Вимкнений", h: 9, endH: 10, repeat: { type: "custom", dows: [1] }, _src: "claude", active: false },
      { id: "rt_h", t: "Людини", h: 9, endH: 10, repeat: { type: "custom", dows: [1] } });
    r = await tool(T, "frequency_do", { actions: [
      { op: "plan.recur_add", args: { t: "В", h: 12, endH: 13, dows: [1, 3] } },
      { op: "plan.recur_add", args: { t: "Г", h: 14, endH: 15, dows: [1] } },
      { op: "plan.recur_add", args: { t: "Д", h: 14, endH: 15, dows: [3] } }], dry_run: true });
    check("dry_run: стеля 3 повтори від ШІ на день тижня — третій у понеділок проходить, четвертий ні (вимкнені й людські не рахуються)",
      !/1: на дні/.test(r.toolText) && /2: на дні тижня 1 уже 3 повтори/.test(r.toolText) && !/3: на дні/.test(r.toolText), r.toolText.slice(0, 400));
    gd.value = JSON.parse(was);
  }
  const many = []; for (let i = 0; i < 7; i++) many.push({ op: "tab.create", args: { name: "В" + i } });
  r = await tool(T, "frequency_do", { actions: many, dry_run: true });
  check("dry_run: понад 8 вкладок — застереження", /понад 8/.test(r.toolText), r.toolText.slice(0, 300));
  const bad = [
    ["tab.create", { name: "x", key: "tc_Bad" }, /tc і малі/],
    ["tab.order", { tabId: "tw1" }, /to: потрібне поле/],
    ["plan.recur_add", { t: "x", h: 7, endH: 8, dows: [7] }, /0–6/],
    ["plan.recur_add", { t: "x", h: 7, endH: 8, dows: [1, 1] }, /без повторів/],
    ["plan.recur_add", { t: "x", h: 7, endH: 8, dows: "пн" }, /0–6/],
    ["folder.style", { folderKey: "f_1", color: "#123456" }, /колір папки — один із/],
    ["folder.style", { folderKey: "f_1", icon: "fo-unicorn" }, /іконка папки — одна з/],
    ["folder.style", { folderKey: "f_1" }, /хоча б одне з полів: color, icon/],
    ["goal.edit", { goalId: "g_1" }, /хоча б одне з полів: name, emoji, due, main/],
    ["goal.edit", { goalId: "g_1", due: "01.10.2027" }, /РРРР-ММ-ДД/],
    ["habit.set", { goalId: "g_1" }, /name: потрібне поле/],
    ["milestone.edit", { goalId: "g_1", msId: "ms_1", t: "x".repeat(81) }, /текст до 80/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "toggle", children: [{ k: "tbl" }] }] }, /усередині можна лише/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "toggle", children: [{ k: "toggle", children: [{ k: "note" }] }] }] }, /усередині можна лише/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "page", children: [{ k: "note", children: [] }] }] }, /зайві поля «children»/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "page", children: [{ k: "note", done: true }] }] }, /зайві поля «done»/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "card", bg: "glass", children: [{ k: "note" }] }] }, /bg plain/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "note", children: [{ k: "note" }] }] }, /зайві поля «children»/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "page", children: [] }] }, /1–20 вкладених/],
    ["block.add", { folderKey: "f_1", blocks: [{ k: "page", children: Array.from({ length: 21 }, () => ({ k: "note" })) }] }, /1–20 вкладених/],
  ];
  for (const [op, args, re] of bad) {
    r = await tool(T, "frequency_do", { actions: [{ op, args }] });
    check(op + " " + JSON.stringify(args).slice(0, 70) + " — відмова", r.isError && re.test(r.toolText) && JSON.stringify(inboxOf(UA) || null) === before, r.toolText.slice(0, 250));
  }
  r = await tool(T, "frequency_do", { actions: all13 });
  const its = (inboxOf(UA) && inboxOf(UA).value.items) || [];
  const last = its.slice(-14);
  check("запис: 14 нових доручень лягли в скриньку з тими самими op і полями", !r.isError && last.length === 14 && last.every((x, i) => x.op === all13[i].op && JSON.stringify(x.args) === JSON.stringify(all13[i].args)), r.toolText.slice(0, 300));
  check("tab.remove і plan.recur_remove — з позначкою «застосунок спитає»", /ask|спитає/.test(r.toolText), r.toolText.slice(0, 400));
  r = await call({ token: T, rpc: { method: "tools/list" } });
  const doTool = (r.j && r.j.result && r.j.result.tools || []).find((x) => x.name === "frequency_do");
  const sch = JSON.stringify(doTool || {});
  check("схема frequency_do: нові дії, children, дні тижня, палітра", ["tab.create", "tab.rename", "tab.order", "tab.remove", "folder.tab", "habit.set", "plan.recur_add", "plan.recur_remove", "goal.edit", "goal.folder", "milestone.edit", "folder.style"].every((o) => sch.includes('"' + o + '"')) && sch.includes('"children"') && sch.includes('"uniqueItems":true') && sch.includes("#2dd4bf") && sch.includes("fo-shield"), sch.length);
  DATA[UA] = keep;
}

console.log("\n── Лише читання ──");
// Проганяємо все, що вміє воркер, і дивимось на КОЖЕН його запит назовні.
const all = [];
const orig = globalThis.fetch;
globalThis.fetch = async (u, i = {}) => { all.push({ url: String(u), method: (i.method || "GET").toUpperCase() }); return orig(u, i); };
await tool(T, "frequency_sections"); await tool(T, "frequency_read", { key: "goals_data" });
await tool(T, "frequency_read", { key: "board", part: "f_1" }); await tool(T, "frequency_image", { key: "photo:ph_f_1" });
await call({ token: T, rpc: { method: "initialize", params: {} } }); await call({ token: T, rpc: { method: "tools/list" } });
globalThis.fetch = orig;
check("читальні інструменти й розмова — лише GET", all.length >= 2 && all.every((x) => x.method === "GET"), all.map((x) => x.method).join());
check("воркер ходить лише до нашого Supabase", all.every((x) => x.url.startsWith(SB + "/")), all.map((x) => x.url).join(" "));
check("у цих викликах по ключі підпису не ходили (взято з пам'яті)", all.every((x) => !x.url.includes("jwks")), all.map((x) => x.url).join(" "));
const src = (await import("node:fs")).readFileSync(file, "utf8");
const writes = [...src.matchAll(/method:\s*["'](POST|PATCH|PUT|DELETE)["']/g)].map((m) => m[1]);
check("у коді воркера запис лише POST/PATCH (без PUT і DELETE) і лише в inboxWrite", writes.length === 2 && writes.every((m) => m === "POST" || m === "PATCH") && src.indexOf('method: "PATCH"') > src.indexOf("async function inboxWrite") && src.indexOf('method: "POST"') > src.indexOf("async function inboxWrite") && src.indexOf('method: "POST"') < src.indexOf("const toolText"), writes.join());
check("ключ запису — константа mcp_inbox, не з запиту", /key=eq\." \+ INBOX_KEY/.test(src) && /key: INBOX_KEY/.test(src));

console.log(`\nРазом: ${pass} ✅  ${fail} ❌`);
process.exit(fail ? 1 : 0);
