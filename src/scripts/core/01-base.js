
  /* приглушуємо службові попередження pdf.js (не впливають на читання) */
  (function(){
    try{
      const _w=console.warn, _e=console.error;
      const mute=s=>{ s=String(s||''); return s.indexOf('fake worker')>=0 || s.indexOf('workerSrc')>=0 || s.indexOf('Deprecated API')>=0; };
      console.warn=function(){ try{ if(mute(arguments[0])) return; }catch(_){ } return _w.apply(console,arguments); };
      console.error=function(){ try{ if(mute(arguments[0])) return; }catch(_){ } return _e.apply(console,arguments); };
    }catch(_){}
  })();
  /* ── Service Worker: офлайн + швидкий повторний старт ──
     На localhost не реєструємо без ?sw=1 — інакше дев-цикл
     «правка → збірка → перезавантаження» показував би кеш на крок позаду. */
  (function(){
    try{
      if(!('serviceWorker' in navigator)) return;
      if(location.protocol!=='https:' && location.protocol!=='http:') return; // file:// (Electron) — не треба
      const dev=(location.hostname==='localhost'||location.hostname==='127.0.0.1');
      if(dev && !/[?&]sw=1/.test(location.search)) return;
      window.addEventListener('load', ()=>{
        navigator.serviceWorker.register('sw.js')
          .then(reg=>{ try{ reg.update(); }catch(_){} }) // з кожним стартом — перевірка свіжої збірки
          .catch(()=>{});
      });
    }catch(_){}
  })();

  /* ── Рукописний шрифт Caveat — ліниво, ПІСЛЯ першого кадру ──
     ≈235 КБ тексту, а потрібен лише для «Карти бажань» у темі «Плоска» і стилю
     «рукопис» у редакторі. Вбудований в index.html, він розбирався на кожному
     старті раніше за перший екран. Тепер лежить поруч (fonts-caveat.css, його
     кладе build.py з src/web, офлайн — sw.js), а до завантаження діє cursive. */
  (function(){
    try{
      const go=()=>{
        if(document.getElementById('fontCaveat')) return;
        const l=document.createElement('link');
        l.id='fontCaveat'; l.rel='stylesheet'; l.href='fonts-caveat.css';
        document.head.appendChild(l);
      };
      const later=()=>requestAnimationFrame(()=>setTimeout(go,0));
      if(document.readyState==='complete') later(); else window.addEventListener('load', later, {once:true});
    }catch(_){}
  })();

  /* ── Таймер, що спить, поки застосунок сховано ──
     Вічні setInterval (лічильник НР, котик, віджети, фокус-таймери) будили
     телефон у фоні щосекунди — батарея і зайва робота, якої ніхто не бачить.
     Тут інтервал зупиняється на document.hidden і вмикається при поверненні;
     now:true — одразу один тік, щоб екран не показував застарілий час.
     Годиться лише там, де тік рахує від годинника (Date.now), а не «сек--». */
  function visInterval(fn, ms, o){
    let id=null;
    const run=()=>{ try{ fn(); }catch(e){ console.error('visInterval',e); } };
    const on=()=>{ if(id==null) id=setInterval(run, ms); };
    const off=()=>{ if(id!=null){ clearInterval(id); id=null; } };
    const vis=()=>{ if(document.hidden){ off(); return; } if(o&&o.now) run(); on(); };
    document.addEventListener('visibilitychange', vis);
    if(!document.hidden) on();
    return { stop(){ off(); document.removeEventListener('visibilitychange', vis); } };
  }
  window.visInterval = visInterval;

  /* ============ ХЕЛПЕРИ ДАТ: локальний час, не UTC ============
     toISOString() дає UTC: в Амстердамі між 00:00 і 02:00 «сьогодні» = вчора.
     Всюди, де треба «сьогодні/поточний місяць» — тільки ці функції. */
  function ymdLocal(d){ d = d instanceof Date ? d : new Date();
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function ymLocal(d){ return ymdLocal(d).slice(0,7); }
  window.ymdLocal = ymdLocal; window.ymLocal = ymLocal;

  /* ============ СПІЛЬНІ ХЕЛПЕРИ ТЕКСТУ Й ЧИСЕЛ ============
     Раніше жили в 18-debts.js, а кличе їх пів програми (~20 файлів) —
     тепер тут, щоб не залежати від модуля боргів. Поведінку не міняти. */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function fmt(n){ return Number(n).toLocaleString('uk-UA',{maximumFractionDigits:2}); }

  /* Відмінювання за українськими правилами:
     pluralUk(1,'картка','картки','карток') → 'картка', pluralUk(5,…) → 'карток'.
     Одне місце на всю апку — раніше форми зашивались руками в кожному екрані. */
  function pluralUk(n, one, few, many){
    n = Math.abs(+n||0); const t = n%100, d = n%10;
    if(t>=11 && t<=14) return many;
    if(d===1) return one;
    if(d>=2 && d<=4) return few;
    return many;
  }
  window.pluralUk = pluralUk;

  /* Значок (емодзі) для папки, цілі, виноски. Його часто пише модель, а
     рядок з моделі може бути отруєний: замість «📁» прийде HTML з кодом,
     який потім вставиться в сторінку. Значок — це 1–2 символи-картинки
     (з ZWJ-склейками й прапорцями), тож усе довше за 16 знаків або з
     «HTML-символами» відкидаємо і ставимо запасний значок. */
  function safeEmoji(s, def){
    const t = String(s==null?'':s).trim();
    if(t && t.length<=16 && !/[<>&"'`=\\/\s]/.test(t)) return t;
    return def==null ? '' : def;
  }
  window.safeEmoji = safeEmoji;

  /* Колір із даних (папка, чат, ціль, конверт) іде просто в style="…".
     Його теж може написати модель або принести хмара, і рядок на кшталт
     «red"><img …>» вийшов би за межі атрибута. Пропускаємо лише те, що
     справді буває кольором у нас: #hex, rgb()/rgba() з числами і var(--…). */
  function safeColor(c, def){
    const t = String(c==null?'':c).trim();
    if(/^#[0-9a-f]{3,8}$/i.test(t) || /^rgba?\([\d\s.,%\/]+\)$/i.test(t) || /^var\(--[\w-]+\)$/.test(t)) return t;
    return def==null ? '' : def;
  }
  window.safeColor = safeColor;

  /* ── ДИЗАЙН-СИСТЕМА (09.12.2026): оболонка блока і порожній стан ──
     Вигляд — у styles/core/54-ds-block.css. Тут лише розмітка, без даних.
     УВАГА: ic, body, sum, act — уже готовий безпечний HTML (той, хто кличе,
     сам робить esc()); title, meta, menuLabel — простий текст, екрануємо тут.
     o = {ic, title, meta, menuAttr:'data-x="id"', menuLabel, body, sum, act:'<button…>', cls, color, nohd}
     nohd — «Показувати назву» вимкнено: назву чує лише VoiceOver, ⋯ лишається */
  function fqBlock(o){
    o = o || {};
    const col = o.color ? safeColor(o.color, '') : '';
    const dots = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>';
    return '<section class="fq-block'+(o.cls?' '+esc(o.cls):'')+'"'+(col?' style="--fq-acc:'+col+'"':'')+'>'
      + '<header class="fq-bh">'
      +   (o.ic ? '<span class="fq-bi" aria-hidden="true">'+o.ic+'</span>' : '')
      +   '<b class="fq-bt'+(o.nohd?' fq-sr':'')+'" data-i18n-skip="1">'+esc(o.title)+'</b>'
      +   (o.meta ? '<small class="fq-bm">'+esc(o.meta)+'</small>' : '')
      +   (o.menuAttr ? '<button class="fq-bmore" '+o.menuAttr+' aria-label="'+esc(o.menuLabel||'Дії з блоком')+'">'+dots+'</button>' : '')
      + '</header>'
      + '<div class="fq-bb">'+(o.body||'')+'</div>'
      + ((o.sum||o.act) ? '<footer class="fq-bf"><span class="fq-sum">'+(o.sum||'')+'</span>'+(o.act||'')+'</footer>' : '')
      + '</section>';
  }
  /* порожній стан: коротка підказка + РІВНО одна дія. btnAttr — атрибут дії (data-…="id") */
  function fqEmpty(text, btnLabel, btnAttr){
    return '<div class="fq-empty"><p>'+esc(text)+'</p>'+(btnLabel?'<button type="button" '+(btnAttr||'')+'>'+esc(btnLabel)+'</button>':'')+'</div>';
  }
  window.fqBlock = fqBlock; window.fqEmpty = fqEmpty;

  /* ============ РЕЄСТР КЛЮЧІВ СХОВИЩА — єдине джерело правди ============
     Новий ключ додаєш ТУТ (і за потреби версію в SCHEMAS).
     Звідси беруться prefetchAll на старті та перше перенесення в нативне
     сховище iPhone (бекап натомість бере всі ключі з префіксом flowapp_).
     Раніше списки велись руками у 2 місцях і розійшлися: модуль «Робота»
     (work_sessions/work_cfg/work_extras/work_blocks) та канвас-простори
     взагалі не потрапляли в бекап. */
  window.FLOW_KEYS = [
    'ui_mode','ai_endpoint','ai_chat','ai_memory','ai_prompts','ai_privacy_v1',
    'ai_mentor_v1',   // ментор папки: історія й роль для кожної папки (11-ai-flow.js, 30.11.2026)
    'ai_threads_v1',  // чати Спарка: окремі розмови поруч із «Загальним» (11-ai-flow.js, 05.12.2026)
    'folders_cfg','folders_order','folder_widgets','switcher_style',
    'spaces_map_v2','active_space_map_v2',
    'goals_data','values_state','wishes_board',
    'envelopes','debts','fin_ops','fin_recurring',
    'fin_accounts',   // рахунки Гаманця: «Картка», «Готівка», «Скарбничка» (08-finance.js; 01.12.2026). НЕ income_cards: стара ensureCards його перезаписує
    'fin_books',      // книги Гаманця = групи рахунків: «Особисте», «Агенція» (08-finance.js; 01.12.2026)
    'wl_prefs',       // налаштування Гаманця: до зарплати, «не чіпати», швидкі суми, рахунок витрати (46-wallet.js, prefSet; 01.12.2026)
    'fin_projects',   // проєкти Кабінету «Фінанси» (08-finance.js); блок «Проєкт» — вікно в них
    'world_game',     // стан гри «Мій світ» (38-world.js gameLoad/gameSave; misto.html пише лише його, цілком)
    'main_cur',       // головна валюта акаунта (08-finance.js setMainCur, prefSet; 09.10.2026)
    'fin_curs',       // додаткові баланси в інших валютах — список кодів (46-wallet.js, prefSet; 09.10.2026)
    'fin_fs',         // крок майстра «Новий старт», зарплата з кроку 3, «пройдено» (52-fresh-start.js, prefSet; 10.10.2026)
    'fin_tomb',       // «надгробки» обнулення фінансів: id стертого, щоб інший пристрій їх не повернув (51-money-reset.js; 10.10.2026)
    'income_cards','fx_cfg','spend',
    'work_sessions','work_cfg','work_extras','work_blocks',
    'board','customboards','blockusage',
    'spaceview','spacewide','spacecanvas','spacecanvaszoom',
    'readerCfg',
    'patterns_chains','patterns_score','patterns_transform',
    'vision_v1','custom_avatar_v1','diary_entries_v1','diary_insights_v1','diary_books_v1','upgrade_profile_v1',
    'lang_pref','i18n_content_cache',
    'chats_v1',
    'home_tabs_v1',   // свої вкладки Огляду: назва й емодзі (36-chats.js, prefSet; 21.11.2026)
    'home_tabs_del',  // надгробки видалених вкладок Огляду {id:час}, щоб злиття їх не воскрешало (36-chats.js)
    'folders_deleted_v1',   // «надгробки» видалених папок — щоб інший пристрій не повернув їх (04-folders-nav.js)
    /* Звірка 30.09.2026 (ARCH-10): ці ключі модулі давно пишуть через
       window.storage / prefSet, але в реєстр вони не потрапили — отже, їх
       не засівав у Preferences npSeed (iPhone) і інспектор бачив «чужими». */
    'flowPgCovers',                                      // обкладинки сторінок (08-w-projects-hub.js)
    'wish_active_days_v1','wish_price','home_glass_on',  // 06-wishes.js (досі додавались на льоту)
    'ritual_board','collage_board',                      // 06-wishes.js (теж на льоту)
    // легкі налаштування (prefSet у 02-storage.js — сирий ключ + копія тут)
    'flowtheme','flowprotheme','flowcardskin','folderview','homewidgets','hometab','homeov',
    'folderopts',                                        // розмір/порядок/фото плиток папок (16-dashboard.js, 06.10.2026)
    'htabs_view',                                        // вигляд вкладок Огляду: шторка вниз чи свайп (36-chats.js, 21.11.2026)
    'ai_win_mode','ai_win_w','ai_chats_col',             // вікно Спарка на ноутбуці: режим, ширина панелі, колонка чатів (15-flow-spot.js, 05.12.2026)
    'htab_chats_off','hometab_start',                    // «Сховати Чати» і вкладка при запуску (36-chats.js, 05.12.2026)
    'blocks_got',                                        // магазин блоків: які блоки взято в меню «＋ Блок» (62-block-store.js, 18.11.2026)
    'sidebarcol','spacefull','fx_mode','fx_say','ai_pet','ai_name','hero_look','ai_voice','pet_hidden','pet_pos','pet_sleep',
    'forcedesktop','forcemobile'                         // фічу видалено; у сховищі лишається '0'
  ];
  /* ── СИРІ КЛЮЧІ localStorage (без префікса flowapp_) — опис, не реєстр сховища ──
     FLOW_KEYS вище — це ключі window.storage: у localStorage вони лежать як
     'flowapp_'+ключ (обгортка {_v,d}) і їдуть у хмару. Усе нижче пишеться
     напряму localStorage.setItem і в хмару САМЕ не потрапляє:
       • дзеркала prefSet — тема, вкладки, пет тощо: сирий ключ читається
         синхронно до першого малювання, копія flowapp_* — для хмари. Задумано.
       • 'lang_pref', 'i18n_content_cache' — стоять у FLOW_KEYS, але пишуться
         СИРИМИ: 'flowapp_lang_pref' не існує, тож npSeed їх не бачить.
       • B3 — дублікати даних без префікса: prefCatchup у 33-home-widgets.js
         копіює цілі 'goals_data', 'fin_ops', 'diary_entries_v1' у сирі ключі
         (подвійне місце в ~5 МБ localStorage). Прибрати — окремою міграцією
         ключів (перейменування/видалення тут навмисно НЕ робимо).
       • прапорці міграцій: 'space_purge_v1', 'legacy_widgets_purge_v1',
         'theme_flat_default_v1' — сирі; 'flowapp_*_v1' (wallet_migrated,
         seedfolders_removed, space_removed, inbox_chat тощо) — з
         префіксом, але це НЕ дані: див. MIGRATIONS_ONCE у 27-canvas.js.
       • службові з префіксом: 'flowapp___sb_outbox', 'flowapp___ph_push',
         'flowapp___ph_ts', 'flowapp___seeded' (Preferences), 'flowapp___owner'
         (чиї локальні дані — див. sbSetUser у 02-storage.js),
         'flowapp___held_keep_<час>_<ключ>' (резерв спірного зі звірки 'u', до 3) і
         'flowapp___held_wipe_<час>_<ключ>' (місцеве, на яке лягло порожнє з хмари, до 6),
         'flowapp___held_merge_<час>_<ключ>' (хмарна версія папки, правленої на двох пристроях, до 4) і
         'flowapp___sb_base_<ключ>' (база звірки перед записом: мітка + відбитки папок) —
         див. sbKeepHeld у 02-storage.js; у хмару не їдуть, назва без «backup», щоб
         purgeDisposable їх не стирав першими.
       • 'rit_auto', 'fd_*', 'pet3d*' модулі додають у FLOW_KEYS на льоту, але
         пишуть СИРИМИ — запис у реєстрі для них нічого не дає.
       • ai_endpoint — у FLOW_KEYS (prefSet шле в хмару), але НАВМИСНО без prefCatchup
         (02.12.2026): адреса ШІ на Mac може бути локальною для розробки, на телефоні
         вона зламала б Флоу. Інший пристрій її не застосовує.
       • лише цей пристрій: ai_agent, ai_dev, ai_usage, ai_brief_ds, ai_week_ds,
         pet3d, pet3d_fx, pet_say_i, rit_auto, rrail_cfg, pg_wide, fd_isl, fd_wake,
         fd_tts, fd_tts_voice, fd26t, flow_dev, dev_translate_content,
         flowPgLastBlock, flowPgRecentBlocks, flowPageThemeChoice, __flow_snapshot__,
         __flow_wipe_idb__, __flow_wipe_np__ (мітка скидання для npHydrate), __devtest. */
  window.FLOW_RAW_KEYS = ['dia_keep_voice', 'voice_par',   // лише цей пристрій: «Зберегти й голос» у Щоденнику (22-diary.js) і чи дає пристрій писати звук разом із розпізнаванням (14a-voice.js)
    'envfill_ask_ym',   // лише цей пристрій: «раз на місяць» пропозиції наповнити конверти (46-wallet.js)
    'lang_pref','i18n_content_cache','goals_data','fin_ops','diary_entries_v1',
    'space_purge_v1','legacy_widgets_purge_v1','theme_flat_default_v1',
    'ai_agent','ai_dev','ai_usage','ai_brief_ds','ai_week_ds','pet3d','pet3d_fx','pet_say_i','rit_auto',
    'rrail_cfg','pg_wide','fd_isl','fd_wake','fd_tts','fd_tts_voice','fd26t','flow_dev','dev_translate_content',
    'flowPgLastBlock','flowPgRecentBlocks','flowPageThemeChoice','__flow_snapshot__','__flow_wipe_idb__','__flow_wipe_np__','__devtest','flow_yr_mx_open','flow_fl_review','flow_fs'];

  /* ═══════════════════════════════════════════════════════════════════
     I18N: перемикач мови UI (uk/en) + переклад контенту в dev-режимі
     ═══════════════════════════════════════════════════════════════════
     Підхід: не переписуємо кожну render-функцію на t('key'). Замість
     цього тримаємо словник фраз укр→eng (I18N_DICT) і після кожного
     рендеру проходимо по DOM, підміняючи ТОЧНІ збіги системних рядків.
     Це безпечно для контенту користувача (папки/нотатки) — їхній текст
     довільний і просто не матиме збігів у словнику.
     Розширення словника: дописуй пари в I18N_DICT нижче, нічого іншого
     міняти не треба — застосується автоматично при наступному проході. */
  (function(){
    function getLang(){ try{ return localStorage.getItem('lang_pref')||'uk'; }catch(_){ return 'uk'; } }
    function setLang(l){ try{ localStorage.setItem('lang_pref', l); }catch(_){} window.__flowLang=l; i18nApply(); document.dispatchEvent(new CustomEvent('flowlangchange',{detail:{lang:l}})); }
    window.__flowLang = getLang();
    window.flowLang = getLang;
    window.flowSetLang = setLang;

    // ---- словник: 'укр рядок' -> 'English string' -----------------
    // Наповнюється поступово, екран за екраном. Ключі — точний текст,
    // який реально є в DOM (без зайвих пробілів).
    const I18N_DICT = {
      'Розмір на компʼютері':'Desktop size', 'Розмір на телефоні':'Phone size',
      'Широкий':'Wide', 'Малий':'Small', 'Великий':'Large', 'Тип доходу':'Income type',
      'Загальні':'General', 'Доходи':'Income', 'Витрати':'Spending',
      'Назва':'Name', 'Валюта':'Currency', 'Дата':'Date', 'Фон':'Background',
      'Скло':'Glass', 'Матове':'Frosted', 'Колір':'Color',
      'Ціль на місяць':'Monthly target', 'Ліміт на місяць':'Monthly limit',
      'Гаманець':'Wallet', 'Робота':'Work', 'Гроші місії':'Mission money',
      'Конверти й платежі':'Envelopes & bills', 'Борги й правила':'Debts & rules', 'Місія':'Mission',
      'Спершу збережи або скасуй зміни':'Save or cancel your changes first',
      'Знайти папку':'Find a folder',
      'Папок не знайдено':'No folders found', 'Потребують уваги':'Need attention',
      // «Ще → Про застосунок»: прев'ю «Що таке Frequency» (54-intro.js)
      'Що таке Frequency':'What is Frequency', 'коротка екскурсія: навіщо це і як допомагає рости':'a short tour: why it exists and how it helps you grow',
      // нижня навігація
      'Огляд':'Overview', 'Планер':'Planner', 'Гроші':'Money', 'Проєкти':'Projects', 'Ще':'More', 'Щоденник':'Diary', 'Карта бажань':'Wish map', 'вигляд, дані, приватність і решта':'look, data, privacy and the rest',
      // Щоденник: вкладка й обкладинка щоденника (22-diary.js, 16.11.2026)
      '📚 Щоденники':'📚 Journals', '‹ Щоденники':'‹ Journals', '+ Новий щоденник':'+ New journal', 'Створити щоденник':'Create journal',
      'Додати запис':'Add entry', 'Усі':'All', 'Перший запис — у полі зверху.':'First entry goes in the field above.',
      // редизайн «Запису» (30.11.2026)
      'інше питання':'another question',
      'Щоденник дня — на вкладці «Запис». Тут — окремі щоденники під свої теми: вдячність, ідеї, сни. Щоденник можна покласти в папку — тоді ментор папки його читатиме.':'Your daily journal is on the “Write” tab. Here are separate journals for your own topics: gratitude, ideas, dreams. Put a journal in a folder and the folder mentor will read it.',
      'Новий запис у щоденник':'New journal entry', 'Полиця щоденників':'Journal shelf', 'Попередній місяць':'Previous month', 'Наступний місяць':'Next month', 'Повний аналіз тижня':'Full week analysis', 'Оновити аналіз тижня':'Update week analysis', 'Минулі тижні':'Past weeks',   // підписи вкладок «Запис/Огляд/Щоденники» — у 22-diary.js (diaLabels): загальні слова тут перекладали б і назви папок людини
      'Як минув день? Що вдалось, що зачепило…':'How was your day? What went well, what stayed with you…',
      'Розказати голосом':'Tell it by voice', 'Зберігається само':'Saves automatically', 'Попередні дні':'Earlier days',
      'Цього дня в інших щоденниках':'This day in other journals', 'Настрій дня':'Mood of the day', 'Запис за день':'Entry for the day',
      'Тут будуть попередні дні — щойно зʼявиться перший запис.':'Earlier days will show up here after your first entry.',
      'Січень':'January', 'Лютий':'February', 'Березень':'March', 'Квітень':'April', 'Травень':'May', 'Червень':'June',
      'Липень':'July', 'Серпень':'August', 'Вересень':'September', 'Жовтень':'October', 'Листопад':'November', 'Грудень':'December',
      // профіль / шторка налаштувань
      '✨ Відкрити AI Core':'✨ Open AI Core', '⚙️ AI-проксі':'⚙️ AI proxy', '🌓 Змінити тему':'🌓 Switch theme',
      '⚙️ Всі налаштування':'⚙️ All settings', 'Гість':'Guest', 'Користувач':'User',
      // canvas bar (тайтли)
      'Вийти з повного екрана':'Exit fullscreen', 'Тапни, щоб перейти':'Tap to jump',
      'Вийти з полотна':'Exit canvas', 'Зменшити':'Zoom out', 'Скинути на 100%':'Reset to 100%',
      'Збільшити':'Zoom in', 'Вписати все':'Fit all', 'Зібрати все в стрічку':'Tidy into a row',
      'Стиль полотна':'Canvas style', 'Прилипання до сітки':'Snap to grid',
      // dev-режим
      'Вийти з режиму розробника?':'Exit developer mode?', '⚙️ Режим розробника':'⚙️ Developer mode',
      'Повернутись до звичайного AI Core.':'Return to the normal AI Core.', 'Вийти':'Exit', 'Увійти':'Enter',
      // загальні кнопки
      'Зберегти':'Save', 'Скасувати':'Cancel', 'Видалити':'Delete', 'Готово':'Done',
      // коротке меню піднятого блока (03-premium-pack.js, 21.10.2026)
      'Дублювати':'Duplicate', 'Перетворити на…':'Turn into…', 'Ще…':'More…',
      // повне меню блока: перенос (01.12.2026)
      'Вгору':'Move up', 'Вниз':'Move down', 'На початок':'Move to top', 'В кінець':'Move to bottom',
      'Блок уже нагорі':'Already at the top', 'Блок уже внизу':'Already at the bottom',
      'Копія в іншу папку…':'Copy to another folder…', 'Перенести в папку…':'Move to folder…', 'Перенести в папку':'Move to folder',
      'Редагувати':'Edit', 'Додати':'Add', 'Назад':'Back', 'Закрити':'Close',
      'Так':'Yes', 'Ні':'No', 'Підтвердити':'Confirm',
      // ── дашборд ──
      'твоя система вибору хвилі':'your wave-choice system', 'ЗАГАЛЬНИЙ ПРОГРЕС':'OVERALL PROGRESS',
      'КАРТА БАЖАНЬ':'WISH MAP', 'ПАПКИ':'FOLDERS', 'активних':'active', 'Налаштування':'Settings',
      // ── Планер ──
      'плани · горизонт · квадрати':'plans · horizon · squares', 'день · тиждень · місяць':'day · week · month', 'AI-асистент':'AI assistant',
      '📅 Плани':'📅 Plans', '🎯 Горизонт':'🎯 Horizon', 'День':'Day', 'Тиждень':'Week', 'Місяць':'Month',
      '📥 Без дня':'📥 No day', '+ задача':'+ task', '+ Нова задача':'+ New task',
      'Все має свій день ✨':'Everything has its day ✨',
      'Тапни день на карті — задача ляже туди ↓':'Tap a day on the map — the task lands there ↓',
      '🗺 Карта тижня':'🗺 Week map', '✅ По фокусах':'✅ By focus', 'Ревʼю тижня':'Weekly review', 'Почати':'Start',
      'Поки порожньо. Додай першу задачу тижня.':'Empty for now. Add the week\'s first task.',
      'Немає постійних блоків. Додай перший — розставиться одразу на весь місяць.':'No recurring blocks yet. Add one — it fills the whole month at once.',
      '🔒 Постійні блоки місяця':'🔒 Recurring monthly blocks', '+ додати шаблон':'+ add template',
      'Новий постійний блок':'New recurring block', 'Що робитимеш?':'What will you do?',
      'Дні тижня':'Days of week', '— без цілі —':'— no goal —', 'Ціль':'Goal', 'Скасувати':'Cancel',
      'Тап на день — відкриє розклад і форму додавання блоку. 🔒 — є закриті шаблонні блоки.':'Tap a day to open the schedule and add a block. 🔒 — recurring template blocks.',
      'Робочий день:':'Working day:', 'год/день · тисни ⚙':'h/day · tap ⚙', 'Вільно':'Free', 'Блоки':'Blocks',
      'Бюджет ·':'Budget ·', 'Налаштувати години дня':'Set day hours',
      // ── Фінанси ──
      'фінансовий центр':'financial center', 'курс офлайн':'rate offline',
      'ВІЛЬНО ДО ЗАРПЛАТИ':'FREE UNTIL PAYDAY', 'Дохід':'Income', 'Витрата':'Expense', 'Переказ':'Transfer',
      'Конверти':'Envelopes', 'КОНВЕРТИ':'ENVELOPES', 'ПЛАН МІСЯЦЯ':'MONTH PLAN', 'план місяця':'month plan',
      'Картка':'Card', 'головна':'main', 'ГОЛОВНА':'MAIN', 'Робота · ЗП':'Work · Salary',
      'Загальний баланс':'Total balance', 'Новий':'New', '‹ Папки':'‹ Folders',
      // папка: кружечки, фільтри і Флоу під обкладинкою (36-chats.js, 18.11.2026)
      'Усе':'All', 'Завдання':'Tasks', 'Нотатки':'Notes', 'Фото':'Photos', 'Підпапка':'Subfolder',
      'Підсумок від AI Core':'Summary from AI Core', 'AI Core · підсумок папки':'AI Core · folder summary', 'AI Core читає папку…':'AI Core is reading the folder…',
      'AI Core пропонує — ти вирішуєш':'AI Core suggests — you decide', 'Спитати AI Core про папку':'Ask AI Core about this folder', 'AI Core з фокусом на цю папку':'AI Core, focused on this folder', 'Відповіді нема. Спробуй ще раз.':'No answer. Try again.',
      'Оновити':'Refresh', 'Спробувати ще':'Try again',
      // «Мій рік» у Журналі (57-my-plan.js)
      'Точка Б':'Point B', 'ким ти будеш через рік':'who you will be in a year', 'Цілі':'Goals', 'Календар року':'Year calendar',
      'Нова ціль':'New goal', 'Ким ти будеш через рік?':'Who will you be in a year?', 'Написати':'Write', 'Змінити':'Edit',
      'Кілька речень про себе через рік: як минає день, що вже є, що змінилось. Це твоя точка Б.':'A few sentences about yourself a year from now: how your day goes, what you have, what changed. This is your point B.',
      'тапни плитку — відкриється ціль':'tap a tile to open the goal', 'почни з однієї':'start with one', 'великі кроки по чвертях':'big steps by quarter',
      'Тут стануть кроки':'Your steps will go here', 'Додай ціль і розбий її на 3–4 великі кроки — вони розкладуться по чвертях року.':'Add a goal and split it into 3–4 big steps — they will spread across the quarters.',
      'Усі квартали і таблиця ›':'All quarters and table ›', '‹ Мій рік':'‹ My year', 'Мій рік':'My year', '‹ Огляд року':'‹ Year overview', 'Огляд року':'Year overview', 'зараз':'now', 'кроків нема':'no steps',
      'Одна сторінка: точка Б, 1–3 цілі і великі кроки по чвертях року.':'One page: point B, 1–3 goals and big steps by quarter.',
      'Розписати рік':'Plan my year', 'Відкрити план':'Open plan', 'Покроково з підказками':'Step by step with hints',
      'Точку Б ще не написано':'Point B is not written yet', 'На цей квартал кроків нема':'No steps for this quarter',
      'Січ–Бер':'Jan–Mar', 'Кві–Чер':'Apr–Jun', 'Лип–Вер':'Jul–Sep', 'Жов–Гру':'Oct–Dec',
    };

    // ---- другий рівень: окремі слова (дні тижня, місяці) --------------
    // Ці слова часто йдуть усередині складених рядків, які повністю
    // під I18N_DICT не підпадають (напр. "Тиждень · 27–2 сер",
    // "3 дн до 31.07"). Заміна йде по межах слова (юнікод), тож
    // випадковий збіг всередині довільного тексту користувача
    // малоймовірний — але саме для контенту користувача повний захист
    // дає лише те, що ця секція вмикається тільки коли lang_pref='en'
    // разом з рештою системного UI, а не в dev-перекладі контенту.
    const I18N_WORDS = [
      // дні тижня (короткі)
      ['Пн','Mon'],['Вт','Tue'],['Ср','Wed'],['Чт','Thu'],['Пт','Fri'],['Сб','Sat'],['Нд','Sun'],
      // дні тижня (повні)
      ['Понеділок','Monday'],['Вівторок','Tuesday'],['Середа','Wednesday'],['Четвер','Thursday'],
      ["П'ятниця",'Friday'],['Пятниця','Friday'],['Субота','Saturday'],['Неділя','Sunday'],
      // місяці (короткі, 3 літери)
      ['Січ','Jan'],['Лют','Feb'],['Бер','Mar'],['Кві','Apr'],['Тра','May'],['Чер','Jun'],
      ['Лип','Jul'],['Сер','Aug'],['Вер','Sep'],['Жов','Oct'],['Лис','Nov'],['Гру','Dec'],
      // місяці (повні, називний)
      ['Січень','January'],['Лютий','February'],['Березень','March'],['Квітень','April'],
      ['Травень','May'],['Червень','June'],['Липень','July'],['Серпень','August'],
      ['Вересень','September'],['Жовтень','October'],['Листопад','November'],['Грудень','December'],
      // місяці (родовий відмінок — «27 липня»)
      ['Січня','January'],['Лютого','February'],['Березня','March'],['Квітня','April'],
      ['Травня','May'],['Червня','June'],['Липня','July'],['Серпня','August'],
      ['Вересня','September'],['Жовтня','October'],['Листопада','November'],['Грудня','December'],
      // фінансова/планерна лексика всередині складених рядків
      ['Гроші','Money'],['карток','cards'],['картки','cards'],['картка','card'],
      ['конверти','envelopes'],['Конверти','Envelopes'],['задач','tasks'],['задачі','tasks'],
      ['задача','task'],['тижня','week'],['тижні','week'],['місяця','month'],['днів','days'],
      ['дні','days'],['дн','d'],
    ].sort((a,b)=>b[0].length-a[0].length) // довші рядки — першими, щоб не ламати коротшими підрядками
     // регулярки будуємо один раз: i18nApply бігає по DOM після кожної зміни
     // (лічильник НР тікає щосекунди), і ~70 new RegExp на кожен вузол їли батарею
     .map(([uk,en])=>{ try{ return [new RegExp('(?<![\\p{L}\\p{N}])'+uk.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','gu'), en]; }catch(_){ return null; } })
     .filter(Boolean);

    // Пословний шар за замовчуванням ВИМКНЕНО (аудит 14.12.2026): він калічив дані користувача —
    // «Бігати 30 днів» → «Бігати 30 days», «План місяця» → «План month» — а виграш мізерний (+2 рядки
    // українською на 12 екранах). Увімкнути для перевірки: i18nWords(true). Українська ніколи не страждала:
    // шар працює лише при lang_pref='en'.
    let WORDS_ON=false; try{ WORDS_ON = localStorage.getItem('i18n_words')==='1'; }catch(_){}
    window.i18nWords=function(on){ WORDS_ON=!!on; try{ localStorage.setItem('i18n_words',on?'1':'0'); }catch(_){} };
    function wordLevelTranslate(text){
      if(!WORDS_ON) return text;
      let out=text;
      for(let i=0;i<I18N_WORDS.length;i++) out = out.replace(I18N_WORDS[i][0], I18N_WORDS[i][1]);
      return out;
    }

    // Мережевий автопереклад (POST <воркер>/translate) прибрано 25.09.2026:
    // такого маршруту у воркері ніколи не було, кожен запит падав, невдачі не
    // кешувались, і в режимі EN застосунок безкінечно смикав спільний воркер
    // (щосекунди, бо лічильник НР міняє DOM). Чого нема у словнику — лишається
    // українським; повернемо, лише коли /translate справді з'явиться у воркері.

    // Теги, чий текст — це ДАНІ, а не підпис: textarea/input віддають його
    // як value (а oninput одразу зберігає), <option> без value — як значення
    // select, script/style — код. Переклад тут переписав би дані користувача.
    const I18N_NO_TOUCH = { TEXTAREA:1, INPUT:1, SCRIPT:1, STYLE:1 };

    // атрибути, які теж перекладаємо (title/placeholder/aria-label)
    function translateNode(node){
      if(node.nodeType===3){
        const t=node.nodeValue, key=t.trim();
        if(!key) return;
        if(I18N_DICT[key]!==undefined){ node.nodeValue = t.replace(key, I18N_DICT[key]); return; }
        const wl = wordLevelTranslate(t);
        if(wl!==t){ node.nodeValue = wl; }
        return;
      }
      if(node.nodeType!==1) return;
      if(node.hasAttribute && node.hasAttribute('data-i18n-skip')) return; // явно виключені зони (контент користувача)
      // Гарантія «переклад лише показує, а не переписує»: усе, що редагується
      // (contenteditable — журнал, сторінки; поля вводу), не чіпаємо взагалі.
      // Звідти текст читають назад і зберігають (редактори беруть innerHTML),
      // тож «три дні» перетворилось би на «три days» назавжди.
      if(I18N_NO_TOUCH[node.tagName] || node.isContentEditable) return;
      if(node.tagName==='OPTION' && !node.hasAttribute('value')) return;
      ['title','placeholder','aria-label'].forEach(a=>{
        const v=node.getAttribute && node.getAttribute(a);
        if(v && I18N_DICT[v]!==undefined) node.setAttribute(a, I18N_DICT[v]);
      });
      for(let c=node.firstChild;c;c=c.nextSibling) translateNode(c);
    }
    function i18nApply(){
      if(getLang()!=='en') return;
      try{ translateNode(document.body); }catch(_){}
    }
    window.i18nApply = i18nApply;

    // Чи вузол у зоні, куди переклад не заходить (повний обхід зупиняється
    // на таких предках сам; точковому треба перевірити їх явно).
    function i18nBlocked(node){
      const el = node.nodeType===1 ? node : node.parentElement;
      if(!el || !el.isConnected) return true;
      if(el.isContentEditable || el.closest('[data-i18n-skip],textarea,script,style')) return true;
      const opt = el.closest('option'); if(opt && !opt.hasAttribute('value')) return true;
      return false;
    }
    // після кожної зміни DOM (рендери екранів) — тихо доперекладаємо ЛИШЕ змінене.
    // Раніше кожна мутація запускала обхід усього body (~1500 елементів), а
    // лічильник НР міняє текст щосекунди — тобто повний обхід DOM щосекунди.
    let raf=null, pend=new Set();
    const flush=()=>{
      raf=null;
      const list=[...pend]; pend.clear();
      if(getLang()!=='en') return;
      list.forEach(n=>{ try{ if(!i18nBlocked(n)) translateNode(n); }catch(_){} });
      mo.takeRecords();   // наші ж заміни тексту — не привід для ще одного проходу
    };
    const mo = new MutationObserver(muts=>{
      if(getLang()!=='en') return;
      muts.forEach(m=>{
        if(m.type==='childList') m.addedNodes.forEach(n=>pend.add(n));
        else pend.add(m.target);   // characterData — сам текст; attributes — елемент із title/placeholder
      });
      if(!raf && pend.size) raf = requestAnimationFrame(flush);
    });
    document.addEventListener('DOMContentLoaded', function(){
      try{ mo.observe(document.body, {childList:true, subtree:true, characterData:true,
        attributes:true, attributeFilter:['title','placeholder','aria-label']}); }catch(_){}
      i18nApply();
    });
  })();

  /* ═══ DEV-РЕЖИМ: переклад КОНТЕНТУ КОРИСТУВАЧА (папки/нотатки/тощо) ═══
     На відміну від i18nApply() вище (тільки системний UI), це для
     довільного тексту, який пише сам користувач. Працює лише коли
     увімкнено dev-режим власника (aiDevOn, 12-ai-agent.js) І lang_pref==='en'.
     Кешується у storage за хешем оригіналу — повторно не перекладаємо. */
  (function(){
    function contentTranslateOn(){
      try{ return aiDevOn() && localStorage.getItem('lang_pref')==='en' && localStorage.getItem('dev_translate_content')==='1'; }catch(_){ return false; }
    }
    window.flowContentTranslateOn = contentTranslateOn;
    function hash(s){ let h=0; for(let i=0;i<s.length;i++){ h=(h*31 + s.charCodeAt(i))|0; } return 'h'+h; }
    function cacheGet(){ try{ return JSON.parse(localStorage.getItem('i18n_content_cache')||'{}'); }catch(_){ return {}; } }

    // Публічний хелпер: переклад одного шматка тексту користувача з кешем.
    // Використання в render-функціях (тільки там, де показуємо контент
    // користувача): const label = await flowTranslateContent(folder.title);
    window.flowTranslateContent = async function(text){
      const src = (text==null?'':String(text));
      if(!src.trim() || !contentTranslateOn()) return src;
      const cache = cacheGet();
      const key = hash(src);
      if(cache[key] && cache[key].src===src) return cache[key].en;
      // У мережу не ходимо: маршруту /translate у воркері нема (див. i18n вище),
      // тож кожен виклик лише марно смикав би воркер. Повертаємо оригінал.
      return src;
    };
  })();

  /* ============ ГЛОБАЛЬНИЙ ЛОВЕЦЬ ПОМИЛОК ============
     У WebView на телефоні немає консолі — помилки зникали безслідно.
     Тримаємо останні 30 у window.__flowErrors; подивитись: flowErrors(). */
  (function(){
    window.__flowErrors = [];
    function push(kind,msg,src,line){
      try{
        window.__flowErrors.push({ t:Date.now(), kind, msg:String(msg==null?'':msg).slice(0,300), src:src?String(src).slice(-60):'', line:line||0 });
        if(window.__flowErrors.length>30) window.__flowErrors.shift();
        document.dispatchEvent(new CustomEvent('flowerror',{ detail:window.__flowErrors[window.__flowErrors.length-1] }));
      }catch(_){}
    }
    window.addEventListener('error', e=>push('error', e && e.message, e && e.filename, e && e.lineno));
    window.addEventListener('unhandledrejection', e=>push('promise', (e && e.reason && e.reason.message) || (e && e.reason)));
    window.flowErrors = function(){ return window.__flowErrors.slice(); };
  })();

