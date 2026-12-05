/* ════════ Frequency · сторінка згоди (consent.html) ════════
   Сюди Supabase приводить людину, коли сторонній застосунок (конектор Claude)
   просить доступ до її Frequency: в адресі приходить ?authorization_id=…
   Сторінка показує, ХТО просить і ЩО отримає, і чекає одного з двох рішень.

   Чого тут навмисно нема:
   · жодного секрету — лише той самий публічний ключ, що й у застосунку;
   · жодного innerHTML — усе, що прийшло з хмари (назва застосунку, пошта),
     пишеться як звичайний текст;
   · жодного запису в дані Frequency — сторінка лише каже хмарі «так» чи «ні».

   Що саме зможе читати пропуск, вирішує НЕ ця сторінка, а замок у базі
   (tools/sql/02-oauth-lock.sql). Списки «Зможе читати / Не зможе» нижче мають
   збігатися з тим файлом: відкрив у замку новий розділ — допиши його тут. */
(function () {
  'use strict';

  // Ті самі адреса й публічний ключ, що в src/scripts/core/02-storage.js —
  // тому вхід у Frequency в цьому браузері спільний: увійшов у застосунку —
  // увійшов і тут (і навпаки).
  var SB_URL = 'https://mogtitbgvrhzyhxmzvhs.supabase.co';
  var SB_KEY = 'sb_publishable_T7L_IuX2intaDOUrU7H94w_fVBdKQfD';

  var KEEP_KEY = 'fq_consent_request';   // номер запиту на час походу до Google
  var KEEP_MS = 15 * 60 * 1000;
  var ID_RE = /^[A-Za-z0-9_-]{8,128}$/;  // номер іде в адресу запиту — лише безпечні знаки
  // Куди дозволено повернути людину з кодом доступу. Назву застосунку може
  // написати будь-хто, а адресу повернення — ні, тому довіряємо адресі.
  var BACK_OK = ['https://claude.ai', 'https://claude.com'];
  // Чого запит може просити понад дані (те, що на картці названо «пошта й ім'я»).
  // Права «openid» тут навмисно НЕМА. З ним хмара видає застосунку ще й «посвідку особи»
  // (id_token), а нею, на відміну від звичайного пропуску, вхід Supabase дозволяє змінити
  // акаунт (пошту, пароль) — знайдено живою пробою 05.12.2026 (tools/test-oauth-lock.mjs).
  // Без «openid» посвідку не видають. Не повертати його сюди, доки проба не покаже інше.
  // «offline_access» («лишатись підключеним») Claude дописує до запиту сам. Перевірено тією ж пробою:
  // з ним хмара видає рівно те саме, що й без нього (пропуск доступу і пропуск для оновлення), посвідки нема.
  var SCOPE_OK = ['email', 'profile', 'offline_access'];
  var ARM_MS = 1000;                     // кнопка «так» оживає за секунду після появи
  // Адреса цієї сторінки для повернення з Google — завжди однакова,
  // хоч би як її відкрили (GitHub Pages віддає і /consent, і /consent.html).
  var PAGE = location.origin + location.pathname.replace(/\/consent(\.html)?\/?$/, '/consent.html');

  var TEXT = {
    uk: {
      page: 'Доступ до Frequency',
      app: 'Застосунок',
      title: function (n) { return n + ' просить доступ до твого Frequency'; },
      can: 'Зможе читати',
      canList: ['цілі, план і задачі по днях', 'папки (з картинками в них), щоденник, Гаманець і чати з Флоу', 'пошту й ім’я цього акаунта'],
      cannot: 'Не зможе',
      cannotList: ['нічого змінити чи стерти', 'бачити окремо збережені фото'],
      note: function (n) { return 'Прочитане потрапляє у твою розмову з ' + n + '.'; },
      onlyYou: 'Дозволяй, лише якщо саме ти щойно підключаєш Frequency.',
      account: 'Акаунт: ',
      allow: 'Дозволити читання',
      deny: 'Відмовити',
      checking: 'Перевіряємо запит…',
      signTitle: 'Увійди, щоб вирішити',
      signText: 'Застосунок просить доступ до твого Frequency. Увійди, щоб побачити, хто просить і що саме отримає.',
      signBtn: 'Увійти через Google',
      signFail: 'Вхід не почався. Спробуй ще раз.',
      emptyTitle: 'Тут вирішують про доступ',
      emptyText: 'Цю сторінку відкриває Claude, коли ти підключаєш до нього Frequency. Почни підключення в Claude, і вона відкриється сама.',
      openApp: 'Відкрити Frequency',
      cloudTitle: 'Хмара не відповіла',
      cloudText: 'Нічого не змінилось. Спробуй ще раз.',
      retry: 'Спробувати ще раз',
      goneTitle: 'Цей запит уже недійсний',
      goneText: 'Нічого не змінилось. Почни підключення в Claude ще раз.',
      saveFail: 'Не знаємо, чи рішення дійшло до хмари. Спробуй ще раз.',
      strangeTitle: 'Цьому запиту не довіряємо',
      strangeText: 'Він веде не до Claude або просить більше, ніж ми дозволяємо. Доступ не надано.',
      againTitle: 'Доступ уже надано раніше',
      againText: 'Цей застосунок уже читає твої дані у Frequency. Продовжуй, лише якщо саме ти щойно підключаєш Frequency.',
      againGo: 'Продовжити',
      againStop: 'Зупинити',
      stoppedTitle: 'Зупинено',
      stoppedText: 'Нічого не змінилось. Цю вкладку можна закрити.',
      backTitle: function (n) { return n ? 'Повертаємо до ' + n + '…' : 'Повертаємо…'; },
      backLink: 'Перейти вручну',
      framedTitle: 'Відкрий цю сторінку окремо',
      framedText: 'Про доступ можна вирішувати лише у власній вкладці браузера.'
    },
    en: {
      page: 'Access to Frequency',
      app: 'An app',
      title: function (n) { return n + ' is asking for access to your Frequency'; },
      can: 'Can read',
      canList: ['goals, plan and tasks by day', 'folders (with images inside them), diary, Wallet and Flow chats', 'this account’s email and name'],
      cannot: 'Cannot',
      cannotList: ['change or delete anything', 'see separately stored photos'],
      note: function (n) { return 'What it reads becomes part of your conversation with ' + n + '.'; },
      onlyYou: 'Allow only if you are the one connecting Frequency right now.',
      account: 'Account: ',
      allow: 'Allow reading',
      deny: 'Deny',
      checking: 'Checking the request…',
      signTitle: 'Sign in to decide',
      signText: 'An app is asking for access to your Frequency. Sign in to see who is asking and what it will get.',
      signBtn: 'Sign in with Google',
      signFail: 'Sign-in did not start. Try again.',
      emptyTitle: 'Access is decided here',
      emptyText: 'Claude opens this page when you connect Frequency to it. Start the connection in Claude and this page will open by itself.',
      openApp: 'Open Frequency',
      cloudTitle: 'The cloud did not respond',
      cloudText: 'Nothing has changed. Try again.',
      retry: 'Try again',
      goneTitle: 'This request is no longer valid',
      goneText: 'Nothing has changed. Start the connection in Claude again.',
      saveFail: 'We cannot tell whether the decision reached the cloud. Try again.',
      strangeTitle: 'We do not trust this request',
      strangeText: 'It does not lead back to Claude or asks for more than we allow. No access was given.',
      againTitle: 'Access was already given',
      againText: 'This app already reads your Frequency data. Continue only if you are the one connecting Frequency right now.',
      againGo: 'Continue',
      againStop: 'Stop',
      stoppedTitle: 'Stopped',
      stoppedText: 'Nothing has changed. You can close this tab.',
      backTitle: function (n) { return n ? 'Taking you back to ' + n + '…' : 'Taking you back…'; },
      backLink: 'Go manually',
      framedTitle: 'Open this page on its own',
      framedText: 'Access can only be decided in its own browser tab.'
    }
  };

  // Сховище браузера може бути вимкнене — тоді вже саме слово localStorage
  // кидає помилку. Тому й дістаємо його всередині try.
  function read(kind, key) { try { return window[kind].getItem(key); } catch (_) { return null; } }
  function write(kind, key, val) { try { window[kind].setItem(key, val); } catch (_) {} }

  // Мова й тема — як у застосунку (lang_pref і flowtheme у 01-base.js / 05-spaces.js).
  var lang = read('localStorage', 'lang_pref');
  if (lang !== 'uk' && lang !== 'en') lang = /^en\b/i.test(navigator.language || '') ? 'en' : 'uk';
  var T = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = T.page;
  if (/(^|-)light$/.test(String(read('localStorage', 'flowtheme') || ''))) {
    document.documentElement.classList.add('light');
  }

  var card = document.getElementById('card');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function paint(nodes) {
    armed = null; clearTimeout(armTimer);
    while (card.firstChild) card.removeChild(card.firstChild);
    card.appendChild(el('div', 'brand', 'Frequency'));
    nodes.forEach(function (n) { if (n) card.appendChild(n); });
  }
  function button(text, main, onClick) {
    var b = el('button', main ? 'main' : '', text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function list(items) {
    var ul = el('ul');
    items.forEach(function (s) { ul.appendChild(el('li', '', s)); });
    return ul;
  }
  function message(title, text, btn) {
    var nodes = [el('h1', '', title)];
    if (text) nodes.push(el('p', '', text));
    if (btn) { var box = el('div', 'btns'); box.appendChild(btn); nodes.push(box); }
    paint(nodes);
  }

  // ── Номер запиту: з адреси, а після походу до Google — із пам'яті вкладки ──
  function requestId() {
    var id = null;
    try { id = new URLSearchParams(location.search).get('authorization_id'); } catch (_) {}
    if (id && ID_RE.test(id)) return id;
    try {
      var kept = JSON.parse(read('sessionStorage', KEEP_KEY) || 'null');
      if (kept && ID_RE.test(String(kept.id)) && Date.now() - kept.at < KEEP_MS) return String(kept.id);
    } catch (_) {}
    return null;
  }
  function forget() { try { window.sessionStorage.removeItem(KEEP_KEY); } catch (_) {} }

  var aid = requestId();
  var sb = null;
  var busy = false;

  // flowType 'pkce': після Google в адресі приходить одноразовий код, а не самі
  // пропуски, і підсунуте посилання з чужим пропуском (#access_token=…) бібліотека
  // відкидає. Місце, де лежить вхід, те саме, що в застосунку.
  function cloud() {
    if (!sb) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce' } });
    return sb;
  }

  // ── Кнопка «так» оживає не одразу ──
  // Чужа сторінка може попросити «клацни двічі» й між кліками підсунути цю
  // вкладку — другий клік упав би на «Дозволити». Тому кнопка вмикається за
  // секунду після появи і знову чекає секунду щоразу, як до вкладки повертаються.
  // Вмикає її лише таймер, а не подія, — тож застрягти вимкненою вона не може.
  var armed = null, armTimer = 0;
  function arm(btn) {
    armed = btn; btn.disabled = true;
    clearTimeout(armTimer);
    armTimer = setTimeout(function () { if (armed === btn && !busy) btn.disabled = false; }, ARM_MS);
  }
  function rearm() { if (armed && armed.isConnected && !busy) arm(armed); }
  document.addEventListener('visibilitychange', rearm);
  window.addEventListener('focus', rearm);

  // Назва застосунку приходить із хмари — показуємо її як текст і не довшою за 40 знаків.
  function appName(details) {
    var n = details && details.client && details.client.name;
    n = typeof n === 'string' ? n.replace(/\s+/g, ' ').trim().slice(0, 40) : '';
    return n || T.app;
  }

  // Переходимо лише на адреси зі списку BACK_OK. Усе інше — стоп.
  function safeUrl(raw) {
    try {
      var u = new URL(String(raw));
      if (BACK_OK.indexOf(u.origin) >= 0) return u.href;
    } catch (_) {}
    return null;
  }
  function showStrange() { forget(); message(T.strangeTitle, T.strangeText); }
  function leave(raw, name) {
    var url = safeUrl(raw);
    if (!url) { showStrange(); return; }
    forget();
    var a = el('a', 'btn', T.backLink);
    a.href = url;
    a.rel = 'noreferrer';
    message(T.backTitle(name), '', a);
    location.assign(url);
  }

  function showEmpty() {
    var a = el('a', 'btn', T.openApp);
    a.href = './';
    message(T.emptyTitle, T.emptyText, a);
  }
  function showCloudError() { message(T.cloudTitle, T.cloudText, button(T.retry, true, start)); }
  function showGone() { forget(); message(T.goneTitle, T.goneText); }

  function showSignIn(problem) {
    var btn = button(T.signBtn, true, async function () {
      if (busy) return;
      busy = true; btn.disabled = true;
      write('sessionStorage', KEEP_KEY, JSON.stringify({ id: aid, at: Date.now() }));
      var failed = false;
      try {
        var r = await cloud().auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: PAGE }
        });
        failed = !!(r && r.error);
      } catch (_) { failed = true; }
      if (failed) { busy = false; showSignIn(T.signFail); }
      // Вдалось — браузер уже йде до Google; кнопку лишаємо вимкненою.
    });
    var box = el('div', 'btns'); box.appendChild(btn);
    paint([el('h1', '', T.signTitle), el('p', '', T.signText),
           problem ? el('div', 'err', problem) : null, box]);
  }

  function account(email) {
    var acc = el('div', 'acc', T.account);
    acc.appendChild(el('b', '', String(email).slice(0, 120)));
    return acc;
  }

  function showConsent(details, fallbackEmail) {
    var name = appName(details);
    var email = (details.user && details.user.email) || fallbackEmail || '';
    // Ще до кнопок: запит має вести до Claude і не просити зайвого,
    // а людина — бачити, про який акаунт ідеться.
    var asks = String(details.scope || '').split(/\s+/).filter(Boolean);
    if (!safeUrl(details.redirect_uri) || asks.some(function (x) { return SCOPE_OK.indexOf(x) < 0; })) { showStrange(); return; }
    if (!email) { showCloudError(); return; }
    var err = el('div', 'err'); err.hidden = true;
    var allow, deny;

    async function decide(yes) {
      if (busy) return;
      busy = true; allow.disabled = deny.disabled = true; err.hidden = true;
      var res = null;
      try {
        var api = cloud().auth.oauth;
        // skipBrowserRedirect: адресу повернення перевіряємо самі (safeUrl), а не йдемо наосліп.
        res = yes ? await api.approveAuthorization(aid, { skipBrowserRedirect: true })
                  : await api.denyAuthorization(aid, { skipBrowserRedirect: true });
      } catch (_) { res = null; }
      busy = false;
      if (res && !res.error && res.data && res.data.redirect_url) { leave(res.data.redirect_url, name); return; }
      var st = res && res.error && res.error.status;
      if (st === 401 || st === 403) { showSignIn(); return; }
      if (st === 400 || st === 404 || st === 410) { showGone(); return; }
      err.textContent = T.saveFail; err.hidden = false;
      allow.disabled = deny.disabled = false;
    }

    allow = button(T.allow, true, function () { decide(true); });
    deny = button(T.deny, false, function () { decide(false); });
    var box = el('div', 'btns'); box.appendChild(allow); box.appendChild(deny);

    paint([
      el('h1', '', T.title(name)),
      el('h2', '', T.can), list(T.canList),
      el('h2', '', T.cannot), list(T.cannotList),
      el('div', 'note', T.note(name) + ' ' + T.onlyYou),
      account(email), err, box
    ]);
    arm(allow);
  }

  // Цьому застосунку вже дозволяли раніше: хмара одразу дає адресу повернення.
  // Самі туди не йдемо — посилання на цю сторінку міг надіслати хтось інший.
  function showAgain(url, email) {
    var go = button(T.againGo, true, function () { if (!busy && !go.disabled) leave(url, null); });
    var stop = button(T.againStop, false, function () { forget(); message(T.stoppedTitle, T.stoppedText); });
    var box = el('div', 'btns'); box.appendChild(go); box.appendChild(stop);
    paint([el('h1', '', T.againTitle), el('p', '', T.againText), email ? account(email) : null, box]);
    arm(go);
  }

  async function start() {
    busy = false;
    // Чужа сторінка могла б показати цю всередині себе й підсунути кнопку
    // «Дозволити» під інший малюнок. У рамці рішень не приймаємо.
    if (window.top !== window.self) { message(T.framedTitle, T.framedText); return; }
    if (!aid) { showEmpty(); return; }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') { showCloudError(); return; }
    message(T.checking);

    var session = null;
    try {
      var s = await cloud().auth.getSession();
      if (s.error) throw s.error;
      session = s.data && s.data.session;
    } catch (_) { showCloudError(); return; }
    if (!session) { showSignIn(); return; }

    var res = null;
    try { res = await cloud().auth.oauth.getAuthorizationDetails(aid); } catch (_) { res = null; }
    if (!res) { showCloudError(); return; }
    if (res.error) {
      var st = res.error.status;
      if (res.error.name === 'AuthSessionMissingError' || st === 401) { showSignIn(); return; }
      if (st >= 400 && st < 500) { showGone(); return; }
      showCloudError(); return;
    }
    var data = res.data || {};
    if (!data.authorization_id) {
      if (!data.redirect_url) showCloudError();
      else if (!safeUrl(data.redirect_url)) showStrange();
      else showAgain(data.redirect_url, session.user && session.user.email);
      return;
    }
    showConsent(data, session.user && session.user.email);
  }

  // Повернення кнопкою «Назад» зі збереженої копії сторінки — перевіряємо все наново.
  window.addEventListener('pageshow', function (e) { if (e.persisted) start(); });
  start();
})();
