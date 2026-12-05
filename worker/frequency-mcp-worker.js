/* ═══════════════════════════════════════════════════════════════════
   Frequency MCP Worker — конектор для Claude (ЛИШЕ ЧИТАННЯ)
   ═══════════════════════════════════════════════════════════════════
   Живе в Cloudflare Workers ОКРЕМО від flow-ai-worker.js: зламається
   цей — ШІ у застосунку працює далі, і навпаки.

   Що він робить: Claude питає «які розділи є у Frequency?» — воркер
   передає запит у хмару Supabase від імені людини, що натиснула
   «Дозволити» на сторінці згоди, і повертає відповідь.

   Чого він НЕ робить:
     • не зберігає жодного секрету — ні паролів, ні секретних ключів;
     • нічого не пише: у хмару йдуть лише запити GET;
     • не вирішує, чиї рядки віддати — це робить база (правила RLS і
       замок tools/sql/02-oauth-lock.sql). Діра тут ≠ діра в даних.

   Адреси (решта — 404):
     POST /mcp                                   — розмова з Claude (MCP)
     GET  /.well-known/oauth-protected-resource  — «візитівка»: де входити

   Змінні в Cloudflare (Settings → Variables), усі три ОБОВ'ЯЗКОВІ й
   НЕ секретні (без будь-якої воркер зачинений — відповідає 500):
     SUPABASE_URL    — адреса проєкту, як SB_URL у 02-storage.js
     SUPABASE_ANON   — публічний ключ, як SB_KEY у 02-storage.js
     ALLOWED_CLIENTS — client_id застосунків через кому (наш запис
                       «Claude» з Supabase → OAuth Apps). Пропуски
                       будь-яких інших застосунків воркер не приймає.

   04.12.2026 — перша версія (етап «живий вхід»). Перевірка без
   Cloudflare: node worker/test-mcp-worker.mjs
   ═══════════════════════════════════════════════════════════════════ */

const SERVER_INFO = { name: "frequency", title: "Frequency", version: "0.2.0" };
// Версії «мови» MCP, які розуміємо; попросили іншу — відповідаємо найновішою з наших.
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26"];
// Які права Claude має просити при вході. Без цієї підказки він міг би попросити все, що вміє
// Supabase (телефон, «офлайн-доступ»), а сторінка згоди таке відхиляє (src/web/consent.js, SCOPE_OK).
// «openid» просити НЕ можна: з ним Supabase видає ще й id_token, яким можна змінити акаунт
// (жива проба 05.12.2026); сторінка згоди такий запит відхиляє.
const SCOPES = ["email"];
const MAX_BODY = 64 * 1024;          // запит від Claude — кілька сотень байтів; більше = щось не те
const MAX_RESULT = 100 * 1000;       // стеля відповіді інструмента в символах (Claude приймає ≈150 тис.)
const JWKS_TTL_MS = 10 * 60 * 1000;  // скільки пам'ятати ключі перевірки підпису
const JWKS_FORCE_MIN_MS = 60 * 1000; // позачергово перечитувати ключі — не частіше, ніж раз на хвилину
const JWKS_RETRY_MS = 5 * 1000;      // Supabase не віддав ключі — наступна спроба не раніше ніж за 5 с
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/* ── Інструменти ─────────────────────────────────────────────────────
   З 05.12.2026 база відкриває конектору ВСІ розділи людини, разом із фото
   (tools/sql/02-oauth-lock.sql). Усі три інструменти лише читають
   (readOnlyHint) і не мають доступу ні до чого, крім Frequency
   (openWorldHint:false). Що саме відкрито — вирішує база, а не цей список.

   Картинки. У розділах вони лежать як «data:image/…;base64,…» — для Claude
   це десятки тисяч беззмістовних літер, які витісняють справжній текст
   (05.12.2026: у board перші 98 тис. символів зі 100 тис. — одна картинка).
   Тому frequency_read замінює кожну на коротку позначку, а саму картинку
   віддає frequency_image — як справжнє зображення, яке Claude бачить. */
const IMG_RE = /^data:(image\/(?:png|jpeg|jpg|gif|webp));base64,([A-Za-z0-9+/=]+)$/;
const MAX_IMAGE = 5 * 1000 * 1000;   // стеля одного зображення (символів base64) — більше Claude не прийме
const KEY_RE = /^(?:photo:)?[A-Za-z0-9_.-]{1,64}$/;

const TOOLS = [
  {
    name: "frequency_sections",
    title: "Розділи Frequency",
    description:
      "Список розділів даних користувача у застосунку Frequency і час останньої зміни кожного, " +
      "а також окремо збережені фото (photos — ключі photo:…, їх показує frequency_image). " +
      "Почни з нього, щоб дізнатись назви розділів.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "Розділи Frequency", readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "frequency_read",
    title: "Прочитати розділ Frequency",
    description:
      "Вміст одного розділу Frequency у форматі JSON. Головні розділи: goals_data — цілі й місії " +
      "(кроки, бюджети, винагороди), план і задачі по днях; board — папки та їхні блоки (нотатки, " +
      "списки, трекери; назви папок — у folders_cfg); chats_v1 — чати; diary_entries_v1 і " +
      "diary_books_v1 — щоденник; fin_ops, fin_accounts, envelopes, debts — Гаманець; wishes_board і " +
      "vision_v1 — карта бажань; work_sessions — робочі години. Повний перелік дає frequency_sections. " +
      "Картинки всередині замінено позначками «[картинка N …]» — подивитись: frequency_image. " +
      "Завеликий розділ повертається переліком частин — тоді читай частинами через part " +
      "(для board part = id папки, наприклад f_1794749955948). Лише читання.",
    inputSchema: {
      type: "object",
      properties: {
        key: { type: "string", description: "Назва розділу, наприклад goals_data або board" },
        part: { type: "string", description: "Необовʼязково: одна частина розділу (для board — id папки з folders_cfg)" },
      },
      required: ["key"],
      additionalProperties: false,
    },
    annotations: { title: "Прочитати розділ Frequency", readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "frequency_image",
    title: "Показати картинку з Frequency",
    description:
      "Повертає картинку з Frequency як зображення, яке ти бачиш. Або окреме фото: key = photo:… " +
      "(список дає frequency_sections), або N-та картинка всередині розділу: key = board і n = номер " +
      "з позначки «[картинка N …]» у frequency_read. Лише читання.",
    inputSchema: {
      type: "object",
      properties: {
        key: { type: "string", description: "photo:… або назва розділу, наприклад board" },
        n: { type: "integer", minimum: 1, description: "Номер картинки в розділі (для photo:… не потрібен)" },
      },
      required: ["key"],
      additionalProperties: false,
    },
    annotations: { title: "Показати картинку з Frequency", readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
];

/* Обхід значення в одному й тому самому порядку (ключі обʼєкта — як прийшли з бази),
   тож «картинка 3» у frequency_read і frequency_image — та сама. onImg повертає заміну. */
function walkImages(v, onImg) {
  if (typeof v === "string") { const m = IMG_RE.exec(v); return m ? onImg(m[1], m[2]) : v; }
  if (Array.isArray(v)) return v.map((x) => walkImages(x, onImg));
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) o[k] = walkImages(v[k], onImg); return o; }
  return v;
}
function stripImages(value, key) {
  let n = 0;
  const out = walkImages(value, (mime, b64) => {
    n++;
    const kb = Math.round((b64.length * 3) / 4 / 1024);
    return "[картинка " + n + " · " + mime.slice(6) + " · " + kb + " КБ — frequency_image key=" + key + " n=" + n + "]";
  });
  return { value: out, count: n };
}
function findImage(value, want) {
  let n = 0, hit = null;
  walkImages(value, (mime, b64) => { n++; if (n === want) hit = { mime, b64 }; return ""; });
  return hit;
}

const json = (obj, status = 200, headers = {}) =>
  new Response(obj === null ? null : JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

const b64uToBytes = (s) => {
  const bin = atob(String(s).replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "="));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const b64uToJson = (s) => JSON.parse(new TextDecoder().decode(b64uToBytes(s)));

/* ── Перевірка пропуску ───────────────────────────────────────────────
   Пропуск (JWT) підписаний приватним ключем Supabase; відкриту половину
   ключа Supabase роздає всім. Перевіряємо підпис самі — без неї воркер
   віддавав би Claude «200 OK» на прострочений пропуск, і той не знав би,
   що час просити новий. */
let jwksCache = { url: "", keys: [], at: 0, forcedAt: 0, triedAt: 0 };
async function jwksKeys(sbUrl, force) {
  const url = sbUrl + "/auth/v1/.well-known/jwks.json";
  if (jwksCache.url !== url) jwksCache = { url, keys: [], at: 0, forcedAt: 0, triedAt: 0 };
  const now = Date.now(), have = jwksCache.keys.length > 0;
  if (have && !force && now - jwksCache.at < JWKS_TTL_MS) return jwksCache.keys;
  // Невідомий kid просить перечитати ключі. Без цієї межі будь-хто без входу вигаданим kid
  // перетворював би КОЖЕН свій запит на наш запит до Supabase.
  if (have && force && now - jwksCache.forcedAt < JWKS_FORCE_MIN_MS) return jwksCache.keys;
  // Supabase щойно не відповів — не довбати його кожним запитом.
  if (now - jwksCache.triedAt < JWKS_RETRY_MS) { if (have) return jwksCache.keys; throw new Error("jwks: зачекати"); }
  jwksCache.triedAt = now;
  if (force) jwksCache.forcedAt = now;
  try {
    const r = await fetch(url, { headers: { accept: "application/json" } });
    if (!r.ok) throw new Error("jwks " + r.status);
    const j = await r.json();
    const keys = Array.isArray(j.keys) ? j.keys : [];
    if (!keys.length) throw new Error("jwks порожній");
    jwksCache.keys = keys; jwksCache.at = now;
  } catch (e) {
    // Коротка аварія Supabase: старі ключі кращі за відмову всім. Ключів нема зовсім — помилка вище.
    if (!have) throw e;
  }
  return jwksCache.keys;
}

// Повертає { claims }, { error: 'чому ні' } або { unavailable: true } (не змогли дістати ключі
// перевірки — це НЕ провина пропуску). Жодних винятків назовні.
async function verifyToken(token, env, sbUrl) {
  try {
    const parts = String(token).split(".");
    if (parts.length !== 3) return { error: "не схоже на пропуск" };
    const head = b64uToJson(parts[0]);
    // Лише ES256. «none» і HS256 відкидаємо: з HS256 підпис можна було б зробити відкритим ключем.
    if (head.alg !== "ES256") return { error: "непідтримуваний підпис" };
    const find = (keys) => keys.find((k) => k.kid === head.kid && k.kty === "EC" && k.crv === "P-256");
    let jwk;
    try {
      jwk = find(await jwksKeys(sbUrl, false));
      if (!jwk) jwk = find(await jwksKeys(sbUrl, true));   // Supabase міг змінити ключ — перечитати (не частіше раз на хвилину)
    } catch (_) { return { unavailable: true }; }
    if (!jwk) return { error: "невідомий ключ підпису" };
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y },
      { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key,
      b64uToBytes(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
    if (!ok) return { error: "підпис не збігається" };

    const c = b64uToJson(parts[1]);
    const now = Math.floor(Date.now() / 1000);
    if (typeof c.exp !== "number" || c.exp <= now) return { error: "пропуск прострочений" };
    if (c.nbf !== undefined && !(typeof c.nbf === "number" && c.nbf <= now + 30)) return { error: "пропуск ще не діє" };
    if (c.iss !== sbUrl + "/auth/v1") return { error: "пропуск видав хтось інший" };
    // Для кого пропуск: Supabase пише «authenticated» (звірено живою пробою 05.12.2026, tools/test-oauth-lock.mjs).
    const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
    if (!aud.includes("authenticated")) return { error: "пропуск призначений не для цієї хмари" };
    if (c.role !== "authenticated" || typeof c.sub !== "string" || !UUID_RE.test(c.sub)) return { error: "пропуск без користувача" };
    // Приймаємо лише пропуски СТОРОННЬОГО застосунку (є client_id): саме їх тримає замок у базі.
    // Пропуск звичайного входу має повні права — йому тут не місце.
    if (!c.client_id || typeof c.client_id !== "string") return { error: "це пропуск звичайного входу, а не конектора" };
    const allow = String(env.ALLOWED_CLIENTS || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!allow.includes(c.client_id)) return { error: "цей застосунок не в списку дозволених" };
    return { claims: c };
  } catch (_) {
    return { error: "пропуск не читається" };
  }
}

/* ── Хмара ───────────────────────────────────────────────────────────
   ЄДИНЕ місце, де воркер звертається до даних. Метод завжди GET.
   Чиї рядки віддати, вирішує база (RLS). Але воркер і сам просить ЛИШЕ рядки
   власника пропуску (user_id): якщо в базі колись з'явиться правило для
   спільних даних, чужий розділ не приїде до Claude під виглядом «твого». */
async function cloudGet(ctx, query) {
  const { env, sbUrl, token } = ctx;
  const r = await fetch(sbUrl + "/rest/v1/user_data" + query + "&user_id=eq." + ctx.claims.sub, {
    method: "GET",
    headers: { apikey: env.SUPABASE_ANON, authorization: "Bearer " + token, accept: "application/json" },
  });
  let rows = null;
  try { rows = await r.json(); } catch (_) {}
  return { ok: r.ok, status: r.status, rows: Array.isArray(rows) ? rows : [] };
}

const toolText = (text, isError = false) => ({ content: [{ type: "text", text }], isError });
const cloudFail = (res) => toolText("Хмара Frequency не відповіла (код " + res.status + "). Спробуй пізніше.", true);
const badKey = () => toolText("Потрібна назва розділу з frequency_sections, наприклад goals_data або photo:….", true);

async function readRow(ctx, key) {
  const res = await cloudGet(ctx, "?select=value,updated_at&key=eq." + encodeURIComponent(key) + "&limit=1");
  return res;
}

async function callTool(name, args, ctx) {
  const key = args && typeof args.key === "string" ? args.key.trim() : "";
  if (name === "frequency_sections") {
    const res = await cloudGet(ctx, "?select=key,updated_at&key=not.like.photo:*&order=key");
    if (res.status === 401) return { expired: true };
    if (!res.ok) return cloudFail(res);
    const ph = await cloudGet(ctx, "?select=key,updated_at&key=like.photo:*&order=key&limit=500");
    if (ph.status === 401) return { expired: true };
    const sections = res.rows.map((r) => ({ key: r.key, updated_at: r.updated_at }));
    const photos = ph.ok ? ph.rows.map((r) => ({ key: r.key, updated_at: r.updated_at })) : [];
    if (!sections.length && !photos.length) return toolText("Відкритих розділів нема: або у Frequency ще порожньо, або доступ до розділів не надано.");
    let text = JSON.stringify({ sections, photos });
    if (text.length > MAX_RESULT) text = text.slice(0, MAX_RESULT) + "\n…[обрізано]";
    return toolText(text);
  }
  if (name === "frequency_read") {
    // Назва розділу — лише прості символи: вона йде в адресу запиту до бази.
    if (!KEY_RE.test(key)) return badKey();
    if (key.startsWith("photo:")) return toolText("Це фото — подивитись його можна через frequency_image з key=" + key + ".", true);
    const part = args && typeof args.part === "string" ? args.part : "";
    const res = await readRow(ctx, key);
    if (res.status === 401) return { expired: true };
    if (!res.ok) return cloudFail(res);
    if (!res.rows.length) return toolText("Розділу «" + key + "» нема або він закритий для конектора.");
    const row = res.rows[0];
    let value = row.value;
    if (part) {
      if (!value || typeof value !== "object" || Array.isArray(value) || !Object.prototype.hasOwnProperty.call(value, part)) {
        return toolText("У розділі «" + key + "» нема частини «" + part.slice(0, 80) + "». Частини — ключі верхнього рівня (для board — id папок із folders_cfg).", true);
      }
      value = value[part];
    }
    const st = stripImages(value, key);
    const out = { key, updated_at: row.updated_at, value: st.value };
    if (part) out.part = part;
    if (st.count) out.images = st.count;
    let text = JSON.stringify(out);
    if (text.length > MAX_RESULT) {
      // Завеликий обʼєкт — краще перелік частин, ніж обрізаний JSON, який не розібрати.
      if (!part && st.value && typeof st.value === "object" && !Array.isArray(st.value)) {
        const parts = Object.keys(st.value).map((k) => ({ part: k, chars: JSON.stringify(st.value[k]).length }));
        return toolText(JSON.stringify({ key, updated_at: row.updated_at, too_big: text.length,
          hint: "Розділ завеликий — читай частинами: frequency_read з key=" + key + " і part=<назва частини>.", parts }));
      }
      text = text.slice(0, MAX_RESULT) + "\n…[обрізано: показано перші " + MAX_RESULT + " символів із " + text.length + "]";
    }
    return toolText(text);
  }
  if (name === "frequency_image") {
    if (!KEY_RE.test(key)) return badKey();
    const n = args && Number.isInteger(args.n) ? args.n : 1;
    if (n < 1 || n > 10000) return toolText("n — номер картинки з позначки «[картинка N …]», від 1.", true);
    const res = await readRow(ctx, key);
    if (res.status === 401) return { expired: true };
    if (!res.ok) return cloudFail(res);
    if (!res.rows.length) return toolText("Розділу чи фото «" + key + "» нема або він закритий для конектора.");
    const img = findImage(res.rows[0].value, key.startsWith("photo:") ? 1 : n);
    if (!img) return toolText("У «" + key + "» нема картинки номер " + n + ".", true);
    if (img.b64.length > MAX_IMAGE) return toolText("Картинка завелика, щоб показати (" + Math.round(img.b64.length / 1e6) + " МБ).", true);
    const mime = img.mime === "image/jpg" ? "image/jpeg" : img.mime;
    return { content: [{ type: "image", data: img.b64, mimeType: mime },
      { type: "text", text: "Картинка " + (key.startsWith("photo:") ? key : key + " №" + n) + " · " + mime }], isError: false };
  }
  return null;   // невідомий інструмент
}

/* ── MCP: один запит JSON-RPC → одна відповідь ────────────────────── */
const rpcResult = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id: id === undefined ? null : id, error: { code, message } });

async function handleRpc(msg, ctx) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcError(msg && msg.id, -32600, "Invalid Request");
  }
  const isNote = msg.id === undefined || msg.id === null;   // сповіщення: відповіді не чекають
  if (isNote) return null;
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params && msg.params.protocolVersion;
      return rpcResult(msg.id, {
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
        instructions:
          "Конектор до застосунку Frequency: цілі й план, папки, щоденник, Гаманець, чати й фото користувача. Лише читання: " +
          "змінити чи додати щось у Frequency через нього не можна — чесно скажи про це, якщо попросять.",
      });
    }
    case "ping":
      return rpcResult(msg.id, {});
    case "tools/list":
      return rpcResult(msg.id, { tools: TOOLS });
    case "tools/call": {
      const p = msg.params || {};
      let out;
      // Дані з дивною будовою (напр. JSON, вкладений на десятки тисяч рівнів) не мають валити воркер у 500.
      try { out = await callTool(p.name, p.arguments, ctx); }
      catch (_) { out = toolText("Не вдалося прочитати: дані мають незвичну будову.", true); }
      if (out === null) return rpcError(msg.id, -32602, "Unknown tool: " + String(p.name).slice(0, 80));
      if (out.expired) return { expired: true };
      return rpcResult(msg.id, out);
    }
    default:
      return rpcError(msg.id, -32601, "Method not found");
  }
}

// Тіло запиту читаємо шматками й зупиняємось на межі: заголовок content-length можна
// не надіслати або підробити, тож вірити йому не можна. null = завелике.
async function readBody(request, max) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    n += value.byteLength;
    if (n > max) { try { await reader.cancel(); } catch (_) {} return null; }
    chunks.push(value);
  }
  const all = new Uint8Array(n);
  let at = 0;
  for (const c of chunks) { all.set(c, at); at += c.byteLength; }
  return new TextDecoder().decode(all);
}

export default {
  async fetch(request, env) {
    env = env || {};
    const url = new URL(request.url);
    const self = url.origin;
    // Адреса «візитівки» за RFC 9728: шлях ресурсу (/mcp) дописується в кінець.
    const metaUrl = self + "/.well-known/oauth-protected-resource/mcp";

    const anyClient = String(env.ALLOWED_CLIENTS || "").split(",").some((s) => s.trim());
    if (!env.SUPABASE_URL || !env.SUPABASE_ANON || !anyClient) {
      // Без налаштувань не вгадуємо й не працюємо «якось»: зачинено. ALLOWED_CLIENTS теж обов'язкова:
      // інакше конектором міг би користуватись будь-який застосунок, зареєстрований у проєкті.
      return json({ error: "Воркер не налаштовано: задай SUPABASE_URL, SUPABASE_ANON і ALLOWED_CLIENTS" }, 500);
    }
    const sbUrl = String(env.SUPABASE_URL).replace(/\/+$/, "");

    // «Візитівка»: Claude читає її після відмови 401, щоб дізнатись, де входити.
    if (url.pathname === "/.well-known/oauth-protected-resource" || url.pathname === "/.well-known/oauth-protected-resource/mcp") {
      if (request.method !== "GET") return json({ error: "method not allowed" }, 405, { allow: "GET" });
      return json({
        resource: self + "/mcp",
        authorization_servers: [sbUrl + "/auth/v1"],
        bearer_methods_supported: ["header"],
        scopes_supported: SCOPES,
        resource_name: "Frequency",
      }, 200, { "cache-control": "public, max-age=300" });
    }

    if (url.pathname !== "/mcp") return json({ error: "not found" }, 404);
    // Потоку подій (GET) і сесій (DELETE) нема: кожен запит самодостатній.
    if (request.method !== "POST") return json({ error: "method not allowed" }, 405, { allow: "POST" });

    // Двері: без дійсного пропуску — 401 і підказка, де вхід. Так вимагає Claude.
    const deny = (why, hadToken) => json({ error: "unauthorized", message: why }, 401, {
      "www-authenticate": "Bearer " + (hadToken ? 'error="invalid_token", ' : "") + 'scope="' + SCOPES.join(" ") + '", resource_metadata="' + metaUrl + '"',
    });
    const m = /^Bearer\s+(\S+)$/i.exec(request.headers.get("authorization") || "");
    if (!m) return deny("Потрібен вхід", false);
    const token = m[1];
    const v = await verifyToken(token, env, sbUrl);
    // Не змогли дістати ключі перевірки — це наша (чи Supabase) біда, а не пропуску: 503, а не 401.
    // Інакше Claude вирішив би, що пропуск зіпсований, і погнав людину входити заново.
    if (v.unavailable) return json({ error: "unavailable", message: "Вхід тимчасово не перевіряється. Спробуй за хвилину." }, 503, { "retry-after": "10" });
    if (v.error) return deny(v.error, true);

    // Тіло запиту: невелике і лише JSON
    const len = +(request.headers.get("content-length") || 0);
    if (len > MAX_BODY) return json(rpcError(null, -32600, "Request too large"), 413);
    let raw = "";
    try { raw = await readBody(request, MAX_BODY); } catch (_) { raw = ""; }
    if (raw === null) return json(rpcError(null, -32600, "Request too large"), 413);
    let msg;
    try { msg = JSON.parse(raw); } catch (_) { return json(rpcError(null, -32700, "Parse error"), 400); }
    if (Array.isArray(msg)) return json(rpcError(null, -32600, "Batch requests are not supported"), 400);

    const out = await handleRpc(msg, { env, sbUrl, token, claims: v.claims });
    if (out === null) return new Response(null, { status: 202 });       // сповіщення прийнято
    if (out.expired) return deny("пропуск більше не дійсний", true);    // база відмовила — хай Claude оновить пропуск
    return json(out);
  },
};
