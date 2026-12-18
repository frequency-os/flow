/* ═══════════════════════════════════════════════════════════════
   Flow AI Worker — проксі між застосунком і Anthropic + голос
   ═══════════════════════════════════════════════════════════════
   Живе в Cloudflare Workers. Застосунок ніколи не звертається до
   Anthropic напряму: ключ лежить тут і в браузер не потрапляє.

   Три адреси (решта — 404):
     POST /            — розмова з моделлю (з інструментами, стрімом)
     POST /transcribe  — голос у текст (Whisper через Workers AI)
     POST /tts         — текст у голос

   Оновлено 25.09.2026: замок (Origin, ліміт, Opus, вхід Supabase) і
   правильна системна підказка агента. Подробиці — у worker/README.md.
   04.12.2026: пробний режим для гостей (вмикає змінна GUEST_PER_DAY).
   ═══════════════════════════════════════════════════════════════ */

/* ── Моделі ──────────────────────────────────────────────────────
   Застосунок сам обирає модель під задачу (див. aiPickModel).
   Тут ми лише перевіряємо, що назва дозволена, і підміняємо
   застарілі назви на актуальні — щоб не правити застосунок.      */

const MODEL_ALIAS = {
  // Sonnet 4.6 → Sonnet 5: новіша модель, і водночас ДЕШЕВША
  // ($2/$10 за млн замість $3/$15). Міняти застосунок не треба.
  // 03.12.2026: усе покоління 5 → 5.5. Застосунок на телефоні ще може
  // просити старі назви — воркер сам веде їх на нові, оновлювати
  // застосунок для цього не треба.
  //   Sonnet 5 → Sonnet 5.5: та сама ціна ($2/$10), новіша модель.
  //   Haiku 4.5 → Haiku 5.5: у 10 разів дешевша ($0.10/$0.50 замість $1/$5).
  "claude-sonnet-4-6": "claude-sonnet-5-5",
  "claude-sonnet-5":   "claude-sonnet-5-5",
  // Щотижневе зведення щоденника просить Haiku з датою в назві.
  // Без цього рядка назва «невідома» і запит мовчки йшов у дорожчий Sonnet.
  "claude-haiku-4-5-20251001": "claude-haiku-5-5",
  "claude-haiku-4-5":          "claude-haiku-5-5",
};

const MODELS = {
  // thinking: 'adaptive' — модель сама вирішує, скільки думати.
  //           null — модель цього не вміє (старіше покоління).
  // effort   — чи приймає output_config.effort
  // defEffort — глибина, коли застосунок свою не попросив (null — не задаємо)
  // maxOut   — стеля відповіді
  "claude-opus-5":     { thinking: "adaptive", effort: true, defEffort: null,  maxOut: 64000 },
  "claude-sonnet-5-5": { thinking: "adaptive", effort: true, defEffort: null,  maxOut: 64000 },
  // Haiku 5.5, на відміну від 4.5, думає завжди, навіть не просячи.
  // Роздуми рахуються в max_tokens — на коротких запитах (400–500) вони
  // з'їли б саму відповідь. Тому за замовчуванням 'low': модель думає
  // мало або зовсім ні. Примусовий інструмент (tool_choice) і так іде без роздумів.
  "claude-haiku-5-5":  { thinking: "adaptive", effort: true, defEffort: "low", maxOut: 64000 },
};
const MODEL_DEFAULT = "claude-sonnet-5-5";

const EFFORTS = ["low", "medium", "high", "xhigh", "max"];

/* Opus — найдорожча модель ($25 за млн вихідних токенів). Застосунок
   її не просить, тож за замовчуванням вона зачинена: інакше будь-хто
   з адресою воркера ганяв би її за наш рахунок. Відчинити — змінна
   ALLOW_OPUS=1. */
const OPUS_MODELS = ["claude-opus-5"];

/* Стеля відповіді для будь-якої моделі. Застосунок просить 2048;
   8192 вистачає на довгий план. Раніше зі стрімом дозволялось 64000 —
   це близько $1.6 за один запит Opus. */
const MAX_TOKENS_CAP = 8192;

/* ── Замок: хто може кликати воркер ─────────────────────────────
   Адреса воркера лежить у публічному репо, а платимо ми. Тому:
   1) пускаємо лише сторінки зі списку (Origin);
   2) рахуємо запити з кожної IP-адреси;
   3) за бажання — вимагаємо вхід у застосунок (Supabase).

   Список Origin можна замінити змінною ALLOWED_ORIGINS (через кому).
   «:*» у кінці — будь-який порт. «null» — сторінка, відкрита з диска
   (file://). «none» — дозволити запити зовсім без Origin (curl).
   Чесне застереження: Origin легко підробити скриптом. Це замок від
   чужих САЙТІВ; від скриптів — ліміт частоти і вхід Supabase.

   «null» і «none» за замовчуванням НЕ пускаємо. «null» шле будь-який
   чужий сайт, якщо сховає запит у <iframe sandbox="allow-scripts"> —
   тоді список сайтів нічого не вартий. Живі клієнти свій Origin мають:
   сайт — github.io, десктоп — app://frequency (desktop/main.js, перевірено
   25.09), iOS — capacitor://localhost; усі кличуть воркер через fetch POST,
   а він Origin шле завжди. Без Origin приходить лише збірка, відкрита з
   диска в Electron, і скрипти. Треба для перевірки — додай «null» чи
   «none» у ALLOWED_ORIGINS.                                          */
const ORIGINS_DEFAULT = [
  "https://frequency-os.github.io", // сайт (GitHub Pages)
  "app://frequency",                // десктоп (Electron, desktop/main.js)
  "capacitor://localhost",          // iOS-обгортка
  "http://localhost:*",             // локальна перевірка dist/
  "http://127.0.0.1:*",
];

function originAllowed(origin, env) {
  const list = env.ALLOWED_ORIGINS
    ? String(env.ALLOWED_ORIGINS).split(",").map((s) => s.trim()).filter(Boolean)
    : ORIGINS_DEFAULT;
  if (list.includes("*")) return true;
  // Чужий САЙТ у браузері завжди має Origin — його відсіє список нижче.
  // Без Origin приходять не-сайти; їх пускає слово «none» у списку.
  if (!origin) return list.includes("none");
  return list.some((p) => p.endsWith(":*")
    ? origin === p.slice(0, -2) || origin.startsWith(p.slice(0, -1))
    : origin === p);
}

/* Ліміт частоти: лічильник на IP у пам'яті воркера. Cloudflare тримає
   кілька копій воркера, і кожна рахує сама, тож ліміт приблизний, але
   цикл «тисяча запитів підряд» він зупиняє. Один хід агента — до 6
   запитів, тож 30 на хвилину людині не заважають. Розмова і голос
   рахуються окремо, щоб озвучка не з'їдала ліміт розмови.          */
const RATE_WINDOW_MS = 60000;
const RATE_PER_MIN_DEFAULT = 30;
const rateHits = new Map();

/* Ключ лічильника за адресою. IPv4 — як є. IPv6 — лише перша половина
   (мережа /64): одному дому чи серверу провайдер дає цілу таку мережу,
   тобто мільярди адрес. Якби рахували кожну окремо, скрипт міняв би
   адресу на кожен запит і жодного ліміту не помічав. */
function ipKey(ip) {
  ip = String(ip || "?").trim().toLowerCase();
  if (!ip.includes(":")) return ip;
  // «::ffff:1.2.3.4» — це IPv4, загорнута в IPv6: рахуємо як звичайну IPv4
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip);
  if (mapped) return mapped[1];
  const [head, tail] = ip.split("::");
  const h = head ? head.split(":") : [];
  const t = tail ? tail.split(":") : [];
  const full = tail === undefined ? h : h.concat(Array(Math.max(0, 8 - h.length - t.length)).fill("0"), t);
  return full.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, "")).join(":") + "::/64";
}

function rateWait(ip, kind, env) {
  const limit = +env.RATE_PER_MIN || RATE_PER_MIN_DEFAULT;
  const now = Date.now();
  const key = kind + ":" + ip;
  let e = rateHits.get(key);
  if (!e || now - e.t0 >= RATE_WINDOW_MS) {
    e = { t0: now, n: 0 };
    rateHits.set(key, e);
  }
  e.n++;
  // прибирання, щоб пам'ять не росла від тисяч різних адрес
  if (rateHits.size > 5000) {
    for (const [k, v] of rateHits) if (now - v.t0 >= RATE_WINDOW_MS) rateHits.delete(k);
  }
  return e.n > limit ? Math.max(1, Math.ceil((e.t0 + RATE_WINDOW_MS - now) / 1000)) : 0;
}

/* Вхід через Supabase — вмикається лише коли задані SUPABASE_URL і
   SUPABASE_ANON. Застосунок шле «Authorization: Bearer <токен сесії>»,
   ми питаємо Supabase, чи токен живий. Перевірений токен пам'ятаємо
   5 хвилин, щоб не питати на кожен крок агента. Повертає { ok, tok, id,
   email } або { status, error }.
   ALLOWED_USERS (необов'язково) — пошти або id через кому: тоді
   пускаємо лише цих людей, а не будь-кого, хто увійшов через Google. */
const AUTH_TTL_MS = 5 * 60000;
const authSeen = new Map();

/* Пропуск СТОРОННЬОГО застосунку (конектор Claude, вхід через сторінку згоди) має
   позначку client_id; пропуск звичайного входу у Frequency її не має (звірено живою
   пробою 05.12.2026, tools/test-oauth-lock.mjs). Supabase на /auth/v1/user відповідає
   «200» обом, тож без цієї перевірки сторонній застосунок отримав би повний доступ до AI
   (як людина, що увійшла: усі моделі, 30 запитів на хвилину) і обходив би ALLOWED_USERS. Підпис тут не перевіряємо, і це безпечно: позначка лише ЗАЧИНЯЄ
   двері. Хто її допише — закриє їх собі; хто зітре — зламає підпис, і Supabase
   нижче відповість «сесія застаріла». */
function isThirdPartyToken(tok) {
  try {
    const parts = String(tok).split(".");
    if (parts.length !== 3) return false;
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const claims = JSON.parse(atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4)));
    return !!claims && typeof claims === "object" && claims.client_id !== undefined && claims.client_id !== null;
  } catch (_) {
    return false;
  }
}

async function authProblem(request, env) {
  const m = /^Bearer\s+(\S+)/i.exec(request.headers.get("authorization") || "");
  if (!m) return { status: 401, error: "Щоб користуватись AI, увійди в застосунок (Ще → Акаунт)" };
  const tok = m[1];
  if (isThirdPartyToken(tok)) return { status: 403, error: "AI відкритий лише із самого Frequency, а не для підключених застосунків" };
  const now = Date.now();
  const seen = authSeen.get(tok);
  if (seen && seen.exp > now) return { ok: true, tok, id: seen.id, email: seen.email };
  let r;
  try {
    r = await fetch(String(env.SUPABASE_URL).replace(/\/+$/, "") + "/auth/v1/user", {
      headers: { apikey: env.SUPABASE_ANON, authorization: "Bearer " + tok },
    });
  } catch (_) {
    return { status: 503, error: "Не вдалося перевірити вхід: Supabase не відповів" };
  }
  if (!r.ok) return { status: 401, error: "Сесія застаріла — увійди в застосунок ще раз" };
  const u = await r.json().catch(() => null);
  const id = String((u && u.id) || "").toLowerCase();
  const email = String((u && u.email) || "").toLowerCase();
  if (env.ALLOWED_USERS) {
    const allow = String(env.ALLOWED_USERS).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (![id, email].filter(Boolean).some((w) => allow.includes(w))) return { status: 403, error: "Цьому акаунту AI не відкрито" };
  }
  if (authSeen.size > 1000) authSeen.clear();
  authSeen.set(tok, { exp: now + AUTH_TTL_MS, id, email });
  return { ok: true, tok, id, email };
}

/* ── Пробний режим для гостей ─────────────────────────────────
   Діє лише разом із вимогою входу (SUPABASE_URL + SUPABASE_ANON) і
   лише коли явно задано GUEST_PER_DAY (ціле число 1…100). Нема змінної,
   «0», порожньо чи нісенітниця — пробного нема: без токена одразу 401.
   Задано ALLOWED_USERS («лише ці люди») — гостей не пускаємо зовсім.

   Гість — той, хто не прислав токена сесії. Йому дозволено кілька
   повідомлень на добу; далі — 401 «увійди, щоб продовжити». Так нова
   людина встигає спробувати Флоу, а скрипт із підробленим Origin
   отримує крихти, а не 30 запитів на хвилину.

   Рахуємо на кожну адресу (див. ipKey) за 24 години:
     msgs  — повідомлення людини (стеля N);
     reqs  — усі запити розмови (стеля N×4: хід агента — це кілька
             запитів; саме ця стеля чесна, бо «проміжний крок» скрипт
             підробить, а запит — ні);
     voice — голосові запити (стеля N).
   І одну спільну стелю на всіх гостей разом (GUEST_ALL_PER_DAY), щоб
   сума не залежала від кількості адрес.

   Гостю, крім того: Opus закритий завжди, глибину роботи (effort) не
   обирає, тіло запиту — не більше GUEST_BODY_MAX (щоб не слав книжку
   на вхід моделі за наш рахунок).

   Чесно: лічильники живуть у пам'яті воркера, як і ліміт частоти. Копій
   воркера кілька, кожна рахує сама, після перезапуску — з нуля. Тобто
   «10» означає «приблизно 10». Потрібна точність — сховище KV.      */
const GUEST_WINDOW_MS = 24 * 3600000;
const GUEST_PER_DAY_MAX = 100;
const GUEST_CAP = { msgs: 1, reqs: 4, voice: 1 }; // множники до N
const GUEST_ALL_PER_DAY = 500;       // запитів на добу від усіх гостей разом
const GUEST_BODY_MAX = 200000;       // символів у тілі запиту розмови (звичайний хід агента — 40–80 тис.)
const GUEST_AUDIO_MAX = 1500000;     // байтів аудіо для розпізнавання (~1,5 хв)
const GUEST_IPS_MAX = 20000;         // більше адрес за добу не пам'ятаємо — новим гостям відмова
const GUEST_OVER_TEXT = "Пробні повідомлення на сьогодні скінчились — увійди в застосунок (Ще → Акаунт), щоб продовжити";
const guestHits = new Map();
let guestAll = { t0: 0, n: 0 };
let guestSwept = 0;

function guestPerDay(env) {
  if (env.ALLOWED_USERS) return 0;
  const raw = String(env.GUEST_PER_DAY === undefined || env.GUEST_PER_DAY === null ? "" : env.GUEST_PER_DAY).trim();
  if (!/^\d{1,6}$/.test(raw)) return 0; // лише ціле число; решта — закрито, а не відкрито
  return Math.min(+raw, GUEST_PER_DAY_MAX);
}

/* Рахує одну дію гостя. Повертає true, якщо стелю перейдено. */
function guestOver(ip, what, perDay) {
  const now = Date.now();
  // прибирання прострочених — не частіше ніж раз на хвилину
  if (guestHits.size > 5000 && now - guestSwept >= 60000) {
    guestSwept = now;
    for (const [k, v] of guestHits) if (now - v.t0 >= GUEST_WINDOW_MS) guestHits.delete(k);
  }
  let e = guestHits.get(ip);
  if (!e || now - e.t0 >= GUEST_WINDOW_MS) {
    if (!e && guestHits.size >= GUEST_IPS_MAX) return true; // пам'ять повна — закрито, а не відкрито
    e = { t0: now, msgs: 0, reqs: 0, voice: 0 };
    guestHits.set(ip, e);
  }
  e[what]++;
  if (e[what] > perDay * GUEST_CAP[what]) return true;
  // спільна стеля: кожен запит гостя (розмова чи голос), повідомлення окремо не рахуємо
  if (what !== "msgs") {
    if (now - guestAll.t0 >= GUEST_WINDOW_MS) guestAll = { t0: now, n: 0 };
    if (++guestAll.n > GUEST_ALL_PER_DAY) return true;
  }
  return false;
}

/* Нове повідомлення людини чи проміжний крок агента? Крок агента —
   це коли останнім у розмові йдуть САМІ результати інструментів
   (tool_result). Домішаний текст — уже нове повідомлення. Питання
   можна сховати й у самому результаті, тому справжня стеля — reqs. */
function isNewUserMessage(messages) {
  const last = Array.isArray(messages) && messages.length ? messages[messages.length - 1] : null;
  if (!last || last.role !== "user" || !Array.isArray(last.content)) return true;
  return !(last.content.length && last.content.every((b) => b && b.type === "tool_result"));
}

/* ── Порції для тих, хто увійшов: «Радник і Наставник» (18.12.2026) ──
   Рішення з брифу (розділ 18): порада AI Core безкоштовна — швидка
   модель і денна порція; дія за людину — сильна модель і кілька дій на
   тиждень (більше в перший тиждень після реєстрації).

   Вмикається лише разом із вимогою входу (SUPABASE_URL + SUPABASE_ANON)
   і змінною FREE_LIMITS (будь-що, крім порожнього й «0»). Нема змінної —
   порцій нема, усе як було.
     UNLIMITED_USERS — id людей через кому, яким порцій нема (власник).
                       Саме id, не пошта: пошту можна зайняти.

   Рахує і вирішує база, а не воркер: функція ai_use
   (tools/sql/04-ai-usage.sql), яку кличемо з токеном самої людини. Числа
   порцій теж лежать у базі (private.ai_config) — тут їх нема навмисно:
   функцію може викликати й сама людина, тож вірити числам із виклику не
   можна. Воркер каже лише вид запиту й слухає, чим його зараховано:
     нове повідомлення + швидка модель  → 'msg'  (порада);
     нове повідомлення + сильна модель  → 'act'  (дія) або 'msg', якщо
                                          порція скінчилась чи досягнуто
                                          спільної стелі;
     крок агента + сильна модель        → 'step' або 'req', якщо кроків
                                          у цій дії вже нема;
     крок агента + швидка модель        → 'req'.
   Сильну модель воркер дає, лише коли сам просив 'act' чи 'step' і база
   відповіла тим самим. Інакше — швидку, а застосунку каже про це
   заголовками відповіді:
     x-ai-mode         advice | action — чим відповіли;
     x-ai-why          чому не дія, хоч просили: acts (порція скінчилась),
                       busy (спільна стеля), offline (база не відповіла),
                       guest (гість);
     x-ai-acts-left, x-ai-acts-reset, x-ai-advice-left — скільки лишилось.
   Застосунок за цим у ході-пораді нічого не записує і показує картку
   «Хочу Premium». Запис робить сам застосунок на пристрої людини, тож
   заборонити його воркер не може; він лише дописує моделі в підказку,
   щоб не кликала інструменти запису (ADVICE_NOTE).

   База не відповіла чи функції ще нема — рахуємо приблизно в пам'яті
   (запасні числа нижче) і сильну модель НЕ даємо: інакше ліміт дій
   обнулявся б із кожною копією воркера. Збій бази = «лише поради».

   Запит до моделі впав (перевантаження, тайм-аут) уже після того, як дію
   зараховано, — наступну спробу тієї ж людини рахуємо кроком, а не новою
   дією (пам'ять воркера, 10 хвилин): повтор не з'їдає порцію двічі.

   Людині з порцією, як і гостю: Opus закритий, глибину роботи не обирає,
   серверні інструменти Anthropic (вебпошук тощо) не проходять, тексту в
   запиті — не більше LIMITED_TEXT_MAX. Інакше одна «порада» коштувала б
   як сотня.

   Гість (без токена) при ввімкнених порціях отримує лише швидку модель:
   інакше вийти з акаунта означало б отримати кращий AI.               */
const FAST_MODEL = "claude-haiku-5-5";
const AI_USE_TIMEOUT_MS = 4000;
const MEM_LIMITS = { advice: 10, voice: 20, reqs: 90 };  // запасні числа, коли база мовчить
const MEM_USERS_MAX = 20000;
const OWED_MS = 10 * 60000;          // скільки пам'ятаємо «зараховано, а модель не відповіла»
const LIMITED_RAW_MAX = 8000000;     // символів у тілі запиту разом із фото
const LIMITED_TEXT_MAX = 400000;     // символів без фото (звичайний хід агента — 40–80 тис.)
const LIMITED_IMAGES_MAX = 6;
const LIMITED_AUDIO_MAX = 6000000;   // байтів аудіо для розпізнавання
const LIMIT_TEXT = {
  advice: "Поради на сьогодні скінчились — нові будуть завтра",
  reqs: "На сьогодні запитів до AI забагато — продовжимо завтра",
  voice: "Голос на сьогодні вичерпано — продовжимо завтра",
};
const ADVICE_NOTE = "РЕЖИМ ПОРАДИ / ADVICE MODE. У цьому ході не викликай інструменти, які щось записують, змінюють чи видаляють у даних людини; читати дані можна. "
  + "Поясни по кроках, що саме варто зробити, щоб людина зробила це сама. Не стверджуй, що щось записано чи змінено. "
  + "Do not call tools that write, change or delete the person's data in this turn; reading is fine. Explain step by step what to do so the person can do it themselves. Never claim that something was saved or changed.";
const memUse = new Map();            // запасний лічильник: людина → числа за день
const owed = new Map();              // людина → { kind, exp }: зараховано, але модель не відповіла

function limitsOn(env) {
  if (!(env.SUPABASE_URL && env.SUPABASE_ANON)) return false;
  const v = String(env.FREE_LIMITS === undefined || env.FREE_LIMITS === null ? "" : env.FREE_LIMITS).trim();
  return v !== "" && v !== "0"; // одруківка у значенні = увімкнено, а не «тихо вимкнено»
}

function isUnlimited(me, env) {
  if (!env.UNLIMITED_USERS || !me || !me.id) return false;
  return String(env.UNLIMITED_USERS).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes(me.id);
}

/* Питає базу: «+1 цього виду — і скільки вже?». Повертає відповідь бази,
   { stale: true } (токен уже не діє) або null (база не відповіла як слід). */
async function aiUse(env, tok, kind) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), AI_USE_TIMEOUT_MS);
  try {
    const r = await fetch(String(env.SUPABASE_URL).replace(/\/+$/, "") + "/rest/v1/rpc/ai_use", {
      method: "POST",
      headers: { apikey: env.SUPABASE_ANON, authorization: "Bearer " + tok, "content-type": "application/json" },
      body: JSON.stringify({ p_kind: kind }),
      signal: ctl.signal,
    });
    if (r.status === 401) return { stale: true };
    if (!r.ok) return null;
    const u = await r.json();
    const num = (x) => Number.isInteger(x) && x >= 0;
    if (!u || typeof u !== "object" || !["msg", "act", "step", "req", "voice"].includes(u.kind)) return null;
    if (![u.msgs, u.reqs, u.voice, u.advice_limit, u.voice_limit, u.reqs_limit].every(num)) return null;
    return u;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* Запасний лічильник у пам'яті. Дій і кроків на сильній моделі тут нема
   зовсім: 'act' рахується порадою, 'step' — звичайним запитом. */
function memCount(key, kind) {
  const day = new Date().toISOString().slice(0, 10);
  const lim = { advice_limit: MEM_LIMITS.advice, voice_limit: MEM_LIMITS.voice, reqs_limit: MEM_LIMITS.reqs, mem: true };
  let e = memUse.get(key);
  if (!e || e.day !== day) {
    if (!e && memUse.size >= MEM_USERS_MAX) {
      for (const [k, v] of memUse) if (v.day !== day) memUse.delete(k);
      // пам'ять повна — закрито, а не відкрито
      if (memUse.size >= MEM_USERS_MAX) return { kind: "req", msgs: 1e9, reqs: 1e9, voice: 1e9, ...lim };
    }
    e = { day, msgs: 0, reqs: 0, voice: 0 };
    memUse.set(key, e);
  }
  const as = kind === "voice" ? "voice" : (kind === "msg" || kind === "act") ? "msg" : "req";
  if (as === "voice") e.voice++;
  else { e.reqs++; if (as === "msg") e.msgs++; }
  return { kind: as, msgs: e.msgs, reqs: e.reqs, voice: e.voice, ...lim };
}

async function countUse(env, me, kind) {
  const u = await aiUse(env, me.tok, kind);
  if (u && u.stale) return u;
  return u || memCount(me.id, kind);
}

function limitBody(what) {
  return { error: LIMIT_TEXT[what], code: "daily_limit", what };
}

function oweLater(key, kind) {
  if (owed.size >= MEM_USERS_MAX) owed.clear();
  owed.set(key, { kind, exp: Date.now() + OWED_MS });
}

/* Скільки в запиті фото і скільки символів вони займають (base64). */
function imageWeight(body) {
  let n = 0, chars = 0;
  const walk = (c, depth) => {
    if (!Array.isArray(c) || depth > 3) return;
    for (const b of c) {
      if (!b || typeof b !== "object") continue;
      if (b.type === "image" && b.source && typeof b.source.data === "string") { n++; chars += b.source.data.length; }
      else if (b.type === "tool_result") walk(b.content, depth + 1);
    }
  };
  for (const m of Array.isArray(body.messages) ? body.messages : []) walk(m && m.content, 0);
  return { n, chars };
}

/* Свої інструменти застосунку — так; серверні інструменти Anthropic
   (у них є поле type, відмінне від «custom») — ні: вони тарифікуються окремо. */
function ownTools(tools) {
  return tools.filter((t) => t && typeof t === "object" && (t.type === undefined || t.type === "custom"));
}

/* ── Голос ────────────────────────────────────────────────────── */
/* Голос ElevenLabs за замовчуванням. Замінюється змінною
   ELEVENLABS_VOICE_ID, якщо вона задана. */
/* Голос ElevenLabs за замовчуванням — «George» із їхнього ж
   швидкого старту: вбудований, доступний безкоштовним акаунтам.
   Тримаємо саме ID, бо читання переліку голосів вимагає окремого
   права (voices_read), якого в ключі може не бути — і тоді все
   падало з 401 ще до синтезу. */
const EL11_VOICE_DEFAULT = "JBFqnCBsd6RMkjVDRZzb";

const TTS_VOICES = ["uk-UA-OstapNeural", "uk-UA-PolinaNeural", "en-US-AvaMultilingualNeural", "ru-RU-DmitryNeural"];

/* Скільки чекати на модель, перш ніж здатися. Довгі агентні ходи
   з думанням бувають повільні, але вічно висіти теж не можна. */
const UPSTREAM_TIMEOUT_MS = 180000;

export default {
  async fetch(request, env) {
    env = env || {};
    /* CORS: замість «*» віддзеркалюємо лише дозволену сторінку —
       тоді браузер на чужому сайті не прочитає відповідь. */
    const origin = request.headers.get("origin") || "";
    const originOk = originAllowed(origin, env);
    const cors = {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      // authorization — для токена сесії Supabase (див. authProblem)
      "Access-Control-Allow-Headers": "content-type, authorization, x-flow-key",
      // щоб застосунок прочитав, порадою чи дією відповів воркер (див. «Порції»)
      "Access-Control-Expose-Headers": "x-ai-mode, x-ai-why, x-ai-acts-left, x-ai-acts-reset, x-ai-advice-left",
      "Vary": "Origin",
    };
    if (originOk && origin) cors["Access-Control-Allow-Origin"] = origin;
    const json = (obj, status = 200, extra) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "content-type": "application/json", ...(extra || {}) } });

    if (!originOk) return json({ error: "Цій сторінці не дозволено звертатись до воркера" }, 403);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "POST only" }, 405);

    /* Явні адреси. Раніше будь-який шлях (напр. /translate, якого тут
       нема) провалювався в розмову з моделлю. Тепер — чесне 404, і
       такі запити не з'їдають ліміт частоти. «//tts» від зайвої
       скісної риски в адресі теж розуміємо. */
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
    const kind = path === "/" ? "chat" : (path === "/transcribe" || path === "/tts") ? "voice" : "";
    if (!kind) return json({ error: "Невідома адреса воркера: " + path }, 404);

    const ip = ipKey(request.headers.get("cf-connecting-ip"));
    const wait = rateWait(ip, kind, env);
    if (wait) {
      return json({ error: "Забагато запитів. Спробуй за " + wait + " с" }, 429, { "Retry-After": String(wait) });
    }

    /* Вхід. Є токен — перевіряємо його (чужий чи старий → 401, пробного
       за таке не даємо). Нема токена — це гість: пускаємо в межах пробної
       порції, якщо вона ввімкнена; інакше — «увійди». code — щоб застосунок
       колись показав власну шторку з кнопкою «Увійти», а не лише текст. */
    let guestN = 0;
    let me = null; // хто увійшов: { tok, id, email }
    if (env.SUPABASE_URL && env.SUPABASE_ANON) {
      const hasToken = /^Bearer\s+\S+/i.test(request.headers.get("authorization") || "");
      const perDay = hasToken ? 0 : guestPerDay(env);
      if (perDay) {
        guestN = perDay;
        if (guestOver(ip, kind === "voice" ? "voice" : "reqs", perDay)) {
          return json({ error: GUEST_OVER_TEXT, code: "guest_limit" }, 401);
        }
      } else {
        const au = await authProblem(request, env);
        if (!au.ok) return json({ error: au.error }, au.status);
        me = au;
      }
    }

    /* Порції «Радник і Наставник» — див. розділ «Порції» вище */
    const limOn = limitsOn(env);
    const limited = !!(limOn && me && !isUnlimited(me, env));
    if (limited && !me.id) return json({ error: "Не вдалося перевірити вхід: Supabase не назвав акаунт" }, 503);
    const stale = () => {
      authSeen.delete(me.tok);
      return json({ error: "Сесія застаріла — увійди в застосунок ще раз" }, 401);
    };
    if (limited && kind === "voice") {
      const u = await countUse(env, me, "voice");
      if (u.stale) return stale();
      if (u.voice > u.voice_limit) return json(limitBody("voice"), 429);
    }

    /* ── Старий пароль FLOW_SECRET ─────────────────────────────────
       Лишився для сумісності. Справжнім захистом він не є: щоб
       застосунок його слав, пароль довелось би покласти в публічний
       код. Справжній замок — вхід Supabase вище.                   */
    if (env.FLOW_SECRET) {
      const given = request.headers.get("x-flow-key") || "";
      if (given !== env.FLOW_SECRET) {
        return json({ error: "Невірний або відсутній ключ доступу (x-flow-key)" }, 401);
      }
    }

    /* ═══ ГОЛОС → ТЕКСТ ═══ */
    if (path === "/transcribe") {
      try {
        if (!env.AI) return json({ text: "", error: "Workers AI binding (AI) не підключений" }, 500);
        let bytes, sttLang = "uk";
        const ct = request.headers.get("content-type") || "";
        if (ct.includes("application/json")) {
          const body = await request.json();
          if (body.lang === "en") sttLang = "en";   // мова застосунку (14a-voice.js); старі клієнти не шлють — українська
          const b64 = body.audio_b64 || "";
          if (!b64) return json({ text: "", error: "Порожнє аудіо" }, 400);
          const bin = atob(b64);
          bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        } else {
          const buf = await request.arrayBuffer();
          bytes = new Uint8Array(buf);
        }
        if (!bytes || bytes.length < 800) return json({ text: "", error: "Порожнє аудіо" }, 400);
        if (limited && bytes.length > LIMITED_AUDIO_MAX) {
          return json({ text: "", error: "Запис задовгий — спробуй коротший", code: "too_large" }, 413);
        }
        if (guestN && bytes.length > GUEST_AUDIO_MAX) {
          return json({ text: "", error: "Запис задовгий для пробного режиму — увійди в застосунок (Ще → Акаунт)", code: "guest_limit" }, 413);
        }
        const b64in = base64FromBytes(bytes);
        let out;
        try {
          out = await env.AI.run("@cf/openai/whisper-large-v3-turbo", { audio: b64in, language: sttLang });
        } catch (_) {
          out = await env.AI.run("@cf/openai/whisper", { audio: [...bytes] });
        }
        const text = String((out && (out.text || out.transcription)) || "").trim();
        return json({ text });
      } catch (e) {
        return json({ text: "", error: String((e && e.message) || e) }, 500);
      }
    }

    /* ═══ ТЕКСТ → ГОЛОС ═══
       Через офіційний Azure Speech. Раніше тут був реверс приватного
       ендпоінта Edge Read Aloud — він дозволяє запити з домашніх адрес
       і МОВЧКИ відмовляє дата-центрам (перевірено: з Mac приходить
       15 КБ звуку, з воркера — нуль при тих самих токені й голосі).
       Полагодити це в коді неможливо, тому шлях офіційний.

       Потрібні змінні: AZURE_SPEECH_KEY і AZURE_SPEECH_REGION.
       Без них повертаємо зрозумілу відмову — застосунок сам перейде
       на системний голос. */
    if (path === "/tts") {
      try {
        const body = await request.json();
        // емодзі не озвучуємо (09.12.2026): і ElevenLabs, і Edge інакше читають їх назви вголос
        const text = String(body.text || "")
          .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\u20E3]/gu, " ")
          .replace(/\s{2,}/g, " ").replace(/\s+([,.!?])/g, "$1").trim().slice(0, 800);
        if (!text) return json({ error: "порожній text" }, 400);

        const rate = /^[+-]\d{1,3}%$/.test(body.rate || "") ? body.rate : "+6%";
        const pitch = /^[+-]\d{1,3}(Hz|%)$/.test(body.pitch || "") ? body.pitch : "+0Hz";

        /* ── ElevenLabs ────────────────────────────────────────────
           Стоїть першим, бо реєстрація без картки — а Azure блокує
           створення акаунтів. Безкоштовно 10 тис. символів на місяць:
           на короткі репліки помічника вистачає, на довгі тексти ні.
           Коли ліміт вичерпано, ElevenLabs віддає 401/429 — і ми
           чесно повертаємо помилку, після чого застосунок бере
           системний голос. Тобто озвучка не зникає, лише спрощується. */
        /* Ім'я змінної люди пишуть по-різному, а помилка «ключа немає»
           виглядає однаково. Приймаємо всі розумні варіанти. */
        const el11Key = env.ELEVENLABS_KEY || env.ELEVEN_LABS_KEY
          || env.ELEVENLABS_API_KEY || env.XI_API_KEY || "";

        if (el11Key) {
          /* Вибір голосу.
             Безкоштовним акаунтам ElevenLabs дозволяє через API лише
             ВБУДОВАНІ голоси (voice_type=default). Голоси з бібліотеки
             повертають 402 «paid_plan_required» — на цьому ми й стояли.
             Тому за замовчуванням беремо перший вбудований. */
          let voiceId = env.ELEVENLABS_VOICE_ID || EL11_VOICE_DEFAULT;
          let why = "";

          if (!voiceId) {
            const lv = await fetch(
              "https://api.elevenlabs.io/v2/voices?voice_type=default&page_size=20",
              { headers: { "xi-api-key": el11Key } }
            );
            if (lv.ok) {
              const list = await lv.json().catch(() => null);
              const vs = (list && list.voices) || [];
              voiceId = (vs[0] && vs[0].voice_id) || "";
              if (!voiceId) why = "перелік вбудованих голосів порожній";
            } else {
              why = "HTTP " + lv.status + " " + (await lv.text().catch(() => "")).slice(0, 120);
            }
          }
          if (!voiceId) {
            return json({ error: "ElevenLabs: не вдалося визначити голос", причина: why || "невідома" }, 502);
          }

          const r11 = await fetch(
            "https://api.elevenlabs.io/v1/text-to-speech/" + voiceId + "?output_format=mp3_44100_128",
            {
              method: "POST",
              headers: { "xi-api-key": el11Key, "content-type": "application/json" },
              body: JSON.stringify({
                text,
                // flash — швидша й дешевша за символами, 32 мови разом з українською
                model_id: env.ELEVENLABS_MODEL || "eleven_flash_v2_5",
                voice_settings: { stability: 0.4, similarity_boost: 0.75 },
              }),
            }
          );
          if (!r11.ok) {
            const d = (await r11.text().catch(() => "")).slice(0, 250);
            /* 402 на конкретному голосі означає «цей голос платний».
               Не здаємось: беремо перший вбудований і пробуємо ще раз. */
            /* Раніше тут стояло ще й !env.ELEVENLABS_VOICE_ID — тобто запасний
               шлях НЕ спрацьовував саме тоді, коли голос заданий вручну і
               виявився платним. А це якраз найчастіший випадок. */
            if (r11.status === 402) {
              const lv = await fetch(
                "https://api.elevenlabs.io/v2/voices?voice_type=default&page_size=20",
                { headers: { "xi-api-key": el11Key } }
              );
              const list = lv.ok ? await lv.json().catch(() => null) : null;
              const fromApi = ((list && list.voices) || []).map((v) => v.voice_id);
              // перелік може бути недоступний (ключ без права voices_read) —
              // тоді пробуємо вбудований, відомий наперед
              const alt = fromApi.concat([EL11_VOICE_DEFAULT]).filter((id) => id && id !== voiceId)[0];
              if (alt) {
                const r2 = await fetch(
                  "https://api.elevenlabs.io/v1/text-to-speech/" + alt + "?output_format=mp3_44100_128",
                  {
                    method: "POST",
                    headers: { "xi-api-key": el11Key, "content-type": "application/json" },
                    body: JSON.stringify({
                      text,
                      model_id: env.ELEVENLABS_MODEL || "eleven_flash_v2_5",
                      voice_settings: { stability: 0.4, similarity_boost: 0.75 },
                    }),
                  }
                );
                if (r2.ok) {
                  const mp3b = await r2.arrayBuffer();
                  if (mp3b && mp3b.byteLength >= 400) {
                    return new Response(mp3b, {
                      status: 200,
                      headers: { ...cors, "content-type": "audio/mpeg", "cache-control": "no-store",
                                 "X-TTS-Engine": "elevenlabs", "X-TTS-Voice": alt },
                    });
                  }
                }
              }
            }
            return json({
              error: "ElevenLabs: HTTP " + r11.status,
              відповідь: d,
              голос: voiceId,
              підказка: r11.status === 402
                ? "цей голос доступний лише платним акаунтам — потрібен вбудований (voice_type=default)"
                : undefined,
            }, 502);
          }
          const mp3 = await r11.arrayBuffer();
          if (!mp3 || mp3.byteLength < 400) return json({ error: "ElevenLabs повернув порожнє аудіо" }, 502);
          return new Response(mp3, {
            status: 200,
            headers: { ...cors, "content-type": "audio/mpeg", "cache-control": "no-store", "X-TTS-Engine": "elevenlabs" },
          });
        }

        if (!env.AZURE_SPEECH_KEY || !env.AZURE_SPEECH_REGION) {
          return json({
            error: "Нейронний голос не налаштований: додай ELEVENLABS_KEY",
          }, 503);
        }

        const voice = TTS_VOICES.includes(body.voice) ? body.voice : "uk-UA-OstapNeural";
        const lang = voice.slice(0, 5);

        const ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='" + lang + "'>"
          + "<voice name='" + voice + "'>"
          + "<prosody pitch='" + pitch + "' rate='" + rate + "'>" + xmlEsc(text) + "</prosody>"
          + "</voice></speak>";

        const r = await fetch(
          "https://" + env.AZURE_SPEECH_REGION + ".tts.speech.microsoft.com/cognitiveservices/v1",
          {
            method: "POST",
            headers: {
              "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY,
              "Content-Type": "application/ssml+xml",
              "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
              "User-Agent": "Frequency",
            },
            body: ssml,
          }
        );

        if (!r.ok) {
          const detail = (await r.text().catch(() => "")).slice(0, 200);
          return json({ error: "Azure TTS: HTTP " + r.status + (detail ? " · " + detail : "") }, 502);
        }

        const mp3 = await r.arrayBuffer();
        if (!mp3 || mp3.byteLength < 400) return json({ error: "Azure TTS повернув порожнє аудіо" }, 502);

        return new Response(mp3, {
          status: 200,
          headers: { ...cors, "content-type": "audio/mpeg", "cache-control": "no-store", "X-TTS-Engine": "azure" },
        });
      } catch (e) {
        return json({ error: String((e && e.message) || e) }, 502);
      }
    }

    /* ═══ РОЗМОВА З МОДЕЛЛЮ ═══ */
    try {
      if (!env.ANTHROPIC_API_KEY) {
        return json({ error: "На воркері не заданий ANTHROPIC_API_KEY" }, 500);
      }

      let body;
      if (guestN) {
        const raw = await request.text();
        if (raw.length > GUEST_BODY_MAX) {
          return json({ error: "Запит завеликий для пробного режиму — увійди в застосунок (Ще → Акаунт)", code: "guest_limit" }, 413);
        }
        body = JSON.parse(raw);
      } else if (limited) {
        const raw = await request.text();
        const big = { error: "Запит завеликий — скороти текст або прибери частину фото", code: "too_large" };
        if (raw.length > LIMITED_RAW_MAX) return json(big, 413);
        body = JSON.parse(raw);
        const img = imageWeight(body);
        if (img.n > LIMITED_IMAGES_MAX || raw.length - img.chars > LIMITED_TEXT_MAX) return json(big, 413);
      } else {
        body = await request.json();
      }
      const wantStream = !!body.stream;

      /* Гість: нове повідомлення людини з'їдає одне пробне. Проміжні
         кроки агента (відповіді інструментів) — ні, їх стримує reqs. */
      if (guestN && isNewUserMessage(body.messages) && guestOver(ip, "msgs", guestN)) {
        return json({ error: GUEST_OVER_TEXT, code: "guest_limit" }, 401);
      }

      /* Модель: підміняємо застарілу назву, перевіряємо дозвіл */
      let model = String(body.model || "");
      if (MODEL_ALIAS[model]) model = MODEL_ALIAS[model];
      if (!MODELS[model]) model = MODEL_DEFAULT;
      if (OPUS_MODELS.includes(model) && (guestN || limited || String(env.ALLOW_OPUS || "") !== "1")) {
        return json({ error: "Opus на цьому воркері вимкнений (відкрити — змінна ALLOW_OPUS=1)", model }, 403);
      }

      /* Порції: порада чи дія. Сильну модель даємо лише на зараховану
         дію ('act') чи її крок ('step'); решта — швидка. */
      const aiHead = {};   // заголовки для застосунку
      let why = "";        // чому не дія, хоч просили сильну модель
      let counted = "";    // чим зараховано: щоб повтор після збою моделі не рахувати двічі
      if (limited) {
        const strong = model !== FAST_MODEL;
        const isNew = isNewUserMessage(body.messages);
        const debt = owed.get(me.id);
        owed.delete(me.id);
        const redo = isNew && debt && debt.exp > Date.now() ? debt.kind : "";
        let want = isNew ? (strong ? "act" : "msg") : (strong ? "step" : "req");
        if (redo === "act" && want === "act") want = "step";
        else if (redo && want === "msg") want = "req";
        const u = await countUse(env, me, want);
        if (u.stale) return stale();
        if (u.reqs > u.reqs_limit) return json(limitBody("reqs"), 429);
        if (u.kind === "msg" && u.msgs > u.advice_limit) return json(limitBody("advice"), 429);
        // дія — лише коли самі просили дію чи крок і база відповіла тим самим
        const action = (want === "act" || want === "step") && u.kind === want;
        const hasActs = Number.isInteger(u.acts_limit) && Number.isInteger(u.acts_used);
        const actsLeft = hasActs ? Math.max(0, u.acts_limit - u.acts_used) : 0;
        if (strong && !action) {
          model = FAST_MODEL;
          why = u.mem ? "offline" : (u.busy === true && (!isNew || actsLeft > 0)) ? "busy" : "acts";
        }
        if (isNew) counted = (u.kind === "act" || (redo === "act" && u.kind === "step")) ? "act" : "msg";
        aiHead["x-ai-mode"] = action ? "action" : "advice";
        if (why) aiHead["x-ai-why"] = why;
        aiHead["x-ai-advice-left"] = String(Math.max(0, u.advice_limit - u.msgs));
        if (hasActs) aiHead["x-ai-acts-left"] = String(actsLeft);
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(u.acts_reset || ""))) aiHead["x-ai-acts-reset"] = u.acts_reset;
      } else if (limOn && guestN) {
        if (model !== FAST_MODEL) { model = FAST_MODEL; why = "guest"; }
        aiHead["x-ai-mode"] = "advice";
        if (why) aiHead["x-ai-why"] = why;
      }
      const caps = MODELS[model];

      /* Стеля відповіді. Колись тут стояло жорстке 4096 — довгі плани
         обривались на півслові; потім зі стрімом дозволялось 64000 —
         це вже дірка в гаманці. Тепер: не більше MAX_TOKENS_CAP. */
      const asked = +body.max_tokens || 2048;
      const ceiling = Math.min(caps.maxOut, MAX_TOKENS_CAP);
      const maxTok = Math.min(Math.max(asked, 256), ceiling);

      const payload = {
        model,
        max_tokens: maxTok,
        messages: Array.isArray(body.messages) ? body.messages : [],
      };

      /* ── Кешування підказки ──────────────────────────────────────
         Системна підказка й опис 14 інструментів однакові з ходу в
         хід, але досі летіли в модель щоразу заново. Позначаємо їх
         як кешовані: повторне читання коштує близько десятої частини
         ціни. В агентному циклі, де ходів буває 3-5, це помітно.

         Агент шле підказку вже готовими блоками: незмінна частина з
         позначкою кешу + свіжа (дата, контекст). Раніше воркер робив з
         масиву String(...) і модель отримувала «[object Object],[object
         Object]» замість персони, правил і сьогоднішньої дати. Тепер
         масив проходить як є (лише текстові блоки), рядок — як раніше. */
      if (Array.isArray(body.system)) {
        const blocks = body.system
          .filter((b) => b && b.type === "text" && typeof b.text === "string" && b.text)
          .map((b) => (b.cache_control
            ? { type: "text", text: b.text, cache_control: b.cache_control }
            : { type: "text", text: b.text }));
        if (blocks.length) payload.system = blocks;
      } else if (body.system) {
        payload.system = [{
          type: "text",
          text: String(body.system),
          cache_control: { type: "ephemeral" },
        }];
      }

      const toolsIn = Array.isArray(body.tools) ? ((limited || guestN) ? ownTools(body.tools) : body.tools) : [];
      if (toolsIn.length) {
        const tools = toolsIn.map((t) => ({ ...t }));
        // кеш-межа ставиться на ОСТАННІЙ інструмент — так у кеш
        // потрапляє весь їх перелік разом
        tools[tools.length - 1] = {
          ...tools[tools.length - 1],
          cache_control: { type: "ephemeral" },
        };
        payload.tools = tools;
      }
      if (body.tool_choice && (payload.tools || !(limited || guestN))) payload.tool_choice = body.tool_choice;

      /* Просили дію, а буде порада: кажемо моделі нічого не записувати.
         Лише в розмові з інструментами — запитам без них (розбір запису
         щоденника в JSON тощо) стороння вказівка зіпсувала б формат. */
      if (why && payload.tools) {
        payload.system = (payload.system || []).concat([{ type: "text", text: ADVICE_NOTE }]);
      }

      /* ── Думання ─────────────────────────────────────────────────
         Найбільша зміна. Модель сама вирішує, скільки міркувати над
         задачею. Саме це відрізняє «склав список» від «побачив
         закономірність» — тобто рівно те, що потрібно для пошуку
         патернів у щоденнику й для складання плану дня.

         Вмикаємо лише там, де модель це вміє. Застосунок повертає
         блоки думання назад у розмову (conv.push з усім content),
         тому агентний цикл від цього не ламається.                 */
      if (caps.thinking === "adaptive" && body.thinking !== false) {
        payload.thinking = { type: "adaptive" };
      }

      /* Глибина роботи. Застосунок може попросити свою; за
         замовчуванням не задаємо нічого — це те саме, що 'high'. */
      if (!guestN && !limited && caps.effort && EFFORTS.includes(body.effort)) {
        payload.output_config = { effort: body.effort };
      } else if (caps.defEffort) {
        payload.output_config = { effort: caps.defEffort };
      }

      if (wantStream) payload.stream = true;

      /* ── Запит до Anthropic ── */
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), UPSTREAM_TIMEOUT_MS);
      let r;
      try {
        r = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify(payload),
          signal: ctl.signal,
        });
      } catch (e) {
        clearTimeout(timer);
        if (counted) oweLater(me.id, counted);
        if (e && e.name === "AbortError") {
          return json({ error: "Модель не відповіла за " + Math.round(UPSTREAM_TIMEOUT_MS / 1000) + " с" }, 504, aiHead);
        }
        throw e;
      }
      clearTimeout(timer);
      // зараховано, а модель перевантажена чи впала — наступну спробу не рахуємо вдруге
      if (counted && (r.status === 429 || r.status >= 500)) oweLater(me.id, counted);

      if (wantStream && r.ok && r.body) {
        return new Response(r.body, {
          status: r.status,
          headers: { ...cors, ...aiHead, "content-type": "text/event-stream", "cache-control": "no-cache" },
        });
      }

      const data = await r.json();

      /* ── Зрозуміла помилка ───────────────────────────────────────
         Раніше застосунок показував голе «HTTP 400» — і шукати
         причину не було де. Тепер віддаємо те, що сказала Anthropic:
         скінчились кошти, невідома модель, задовгий запит тощо.     */
      if (!r.ok) {
        const msg = (data && data.error && data.error.message) || ("HTTP " + r.status);
        return json({ error: msg, type: (data && data.error && data.error.type) || null, model }, r.status, aiHead);
      }

      return json(data, r.status, aiHead);
    } catch (e) {
      return json({ error: String((e && e.message) || e) }, 500);
    }
  },
};

function base64FromBytes(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function xmlEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
