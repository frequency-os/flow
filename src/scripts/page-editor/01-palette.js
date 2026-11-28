
/* ═══════════ РЕДАКТОР СТОРІНКИ «Студія блоків» — читає/пише реальні boards Flow ═══════════ */
(function(){
  /* «Студія»: категорії + преміальні лінійні іконки (feather-стиль) */
  var PGS_CATS=[
    /* 28.11.2026 (макет «Панель блоків», варіант Б): розділи за тим, ЗВІДКИ блок бере дані.
       «Звʼязки» (17 блоків купою) → «Планер» і «Гроші»; «Папки» — у «Будову». c — колір розділу:
       значки фарбуються ним, а не кожен своїм (світлі #f3f5f8 у заголовків губились на паперовій темі). */
    {id:'base',   t:'Текст',  ic:'text',     c:'#7c8cff'},
    {id:'struct', t:'Будова', ic:'win',      c:'#2bb5aa'},
    {id:'media',  t:'Медіа',  ic:'photo',    c:'#ff6b9d'},
    {id:'plan',   t:'Планер', ic:'calendar', c:'#e8a317'},
    {id:'money',  t:'Гроші',  ic:'wallet',   c:'#2fb36d'},
    {id:'ai',     t:'Флоу',   ic:'spark',    c:'#a48cff'},
  ];
  function pgsCatOf(i){ for(var j=0;j<PGS_CATS.length;j++) if(PGS_CATS[j].id===i.cat) return PGS_CATS[j]; return PGS_CATS[0]; }
  var CATALOG=[
    {cat:'ai', k:'ai',   t:'Флоу AI',     d:'AI-дія з цією сторінкою', c:'#9b8cff', ic:'spark'},
    {cat:'ai', k:'weekreview', t:'Огляд тижня', d:'AI-підсумок цієї сторінки, перегенерується', c:'#9b8cff', ic:'review'},
    {cat:'base', k:'note', t:'Текст',       d:'Звичайний абзац',      c:'#5b8def', ic:'text'},
    {cat:'base', k:'h1',   t:'Заголовок 1', d:'Великий',              c:'#f3f5f8', ic:'h1'},
    {cat:'base', k:'h2',   t:'Заголовок 2', d:'Середній',             c:'#c7cad3', ic:'h2'},
    {cat:'base', k:'h3',   t:'Заголовок 3', d:'Малий',                c:'#8b93a3', ic:'h3'},
    {cat:'base', k:'task', t:'Завдання',    d:'Задача з галочкою',    c:'#34c77b', ic:'task'},
    {cat:'base', k:'bullet',t:'Маркер',     d:'Список з крапками',    c:'#5b8def', ic:'bullet'},
    {cat:'base', k:'num',  t:'Нумерований', d:'Список 1. 2. 3.',      c:'#9b8cff', ic:'num'},
    {cat:'media', k:'photo',t:'Фото',        d:'Картинка з пристрою',  c:'#ff6b9d', ic:'photo'},
    {cat:'media', k:'attach',t:'Вкладення',  d:'Посилання, відео, аудіо чи файл — визначає саме', c:'#4ecdc4', ic:'clip'},
    {cat:'struct',k:'page', t:'Сторінка',  d:'Вкладений аркуш',      c:'#7c8cff', ic:'pagefile'},
    {cat:'struct',k:'toggle',t:'Тогл',      d:'Згортається',          c:'#5b8def', ic:'toggle'},
    {cat:'struct',k:'card', t:'Картка',    d:'Скло / колір / фото / рамка + вкладені блоки', c:'#7c8cff', ic:'win'},
    {cat:'struct',k:'subs', t:'Підпапки', d:'Стрічка папок цієї папки, як сторіс — «＋» створює нову', c:'#f0b429', ic:'subs'},
    {cat:'struct',k:'fold', t:'Папка',     d:'Одна папка застосунку в документі — відкрити або створити нову', c:'#f0b429', ic:'folder'},
    {cat:'struct',k:'tbl',  t:'Таблиця',   d:'Колонки: текст, число, галочка, дата, статус, 🔗 Планер; рядки-дні з графіком', c:'#4ecdc4', ic:'table'},
    {cat:'struct',k:'board', t:'Дошка',   d:'Сітка 12 колонок для віджетів, ресайз за кут', c:'#e8843c', ic:'board'},
    {cat:'struct',k:'divider',t:'Роздільник',d:'Лінія між секціями',  c:'#8b93a3', ic:'divider'},
    {cat:'base',k:'code',   t:'Код',        d:'Моноширинний + копіювати', c:'#4ecdc4', ic:'code'},
    /* ═══ Дані (core/48-widgets.js, 10.10.2026) — вікна в місію, трекер і Планер; лягають у дошку віджетів S/M/L.
       «План на день / місяць» (wplanday/wplanmonth) з меню прибрано — їх заміняє «Час папки»; старі блоки малюються як були. ═══ */
    {cat:'plan',k:'dtime',    t:'Час папки',    d:'Блоки Планера цієї папки: день, тиждень, місяць', c:'#5b8def', ic:'clock'},
    {cat:'plan',k:'dtasks',   t:'Справи папки', d:'Справи на сьогодні з цією папкою: галочки, ☆, ＋ справа', c:'#34c77b', ic:'checks'},
    {cat:'plan',k:'dcal',     t:'Календар папки', d:'Місяць: блоки й події папки, тап — день у Планері', c:'#ff9a4d', ic:'calendar'},
    {cat:'plan',k:'dmission', t:'Місія папки', d:'Прогрес місії, наступний крок, дедлайн',        c:'#34c77b', ic:'target'},
    {cat:'plan',k:'dhabit',   t:'Трекер цілі', d:'Позначка щодня: ланцюг, шлях, сезон, росток, кільце',  c:'#e8843c', ic:'flame'},
    {cat:'plan',k:'dcount',   t:'Відлік до мети', d:'Скільки днів до фінішу місії',               c:'#9b8cff', ic:'flag'},
    {cat:'plan',k:'countdown',t:'Відлік часу',    d:'До дати чи від дати: роки … секунди',          c:'#5ec8ff', ic:'countdown'},   /* 17.11.2026: старий блок «Відлік» — тепер віджет (48-widgets.js tmHTML) */
    {cat:'money',k:'dsave',    t:'Скарбничка місії', d:'Скільки зібрано на місію з цілі, ＋ ₴',      c:'#34c77b', ic:'coin'},
    {cat:'plan',k:'dcounter', t:'Лічильник місії', d:'Будь-яке число з метою: слова, кг, сторінки', c:'#f0b429', ic:'bars'},
    {cat:'plan',k:'dphoto',   t:'Фото-прогрес',   d:'Було → стало: перше і останнє фото місії',  c:'#ff7a9c', ic:'twin'},
    /* гроші цієї папки — вікна в Гаманець (48-widgets.js) */
    {cat:'money',  k:'wgin',     t:'Доходи',        d:'Дохід цієї папки: тип (основний/додатковий/пасивний), ціль', c:'#34c77b', ic:'inc'},
    {cat:'money',  k:'wgout',    t:'Витрати',       d:'Витрати цієї папки з лімітом на місяць',  c:'#ff7a59', ic:'out'},
    {cat:'money',  k:'wgwallet', t:'Гаманець',      d:'Баланс, прогноз місяця, кільця, − / ＋',   c:'#7f8cff', ic:'wallet'},
    {cat:'money',  k:'wgmission',t:'Гроші місії',   d:'Дохід, бюджет і приз місії цієї папки',   c:'#34c77b', ic:'fin'},
    {cat:'money',  k:'wgenv',    t:'Конверти й платежі', d:'Сума в конвертах і найближчі рядки Плану', c:'#f0b429', ic:'envelope'},
    {cat:'money',  k:'wgwork',   t:'Робота',        d:'Години й зароблене за місяць, ＋ години сьогодні', c:'#5b8def', ic:'work'},   /* 22.11.2026: плитка з Гаманця — у Магазин блоків */
    {cat:'money',  k:'wgworkpanel', t:'Робота: календар годин', d:'Години → зарплата → конверти: календар місяця і розподіл', c:'#5b8def', ic:'workcal'},
    {cat:'money',  k:'wgdebt',   t:'Борги й правила', d:'Хто кому винен, серія, дисципліна',     c:'#ff4d6d', ic:'contacts'},
    /* ═══ PREMIUM PACK V1 ═══ */
    {cat:'struct',k:'tabs',   t:'Таби',      d:'Кілька вкладок в одному блоці', c:'#9b8cff', ic:'tabs'},
  ];
  /* синоніми UA/EN/транслітом для пошуку в палітрі (SPECblocksv2 §3.2) */
  var PGS_SYN={
    task:['todo','to-do','задача','чек','check','checkbox'],
    note:['text','текст','параграф','paragraph','абзац'],
    h1:['heading','заголовок','title'], h2:['heading','заголовок'], h3:['heading','заголовок'],
    bullet:['list','список','ul','маркований'],
    num:['numbered','нумерований','ol'],
    photo:['image','img','картинка','фото','picture'],
    attach:['file','video','audio','link','посилання','відео','аудіо','файл','youtube','mp3','вкладення'],
    page:['subpage','page','сторінка'],
    fold:['folder','папка','папку','тека','каталог'],
    subs:['subfolders','підпапки','підпапка','папки','стрічка папок','сторіс','stories'],
    tbl:['table','таблиця','таблица','база','database','spreadsheet','список','трекер','журнал'],
    toggle:['collapse','тогл','дропдаун','accordion','акордеон'],
    card:['window','вікно','glass','скло','callout','виноска','quote','цитата','box','рамка','картка'],
    divider:['hr','лінія','separator','роздільник'],
    db:['database','база','таблиця','table','board','дошка'],
    code:['code','код','snippet'],
    countdown:['timer','таймер','відлік','deadline','дедлайн'],
    tabs:['tabs','вкладки','таби'],
    heatmap:['heatmap','хітмапа','calendar','активність'],
    wgin:['дохід','гроші','income','money','заробіток'], wgout:['витрати','гроші','expense','money'], wgwallet:['гаманець','баланс','wallet','гроші'],
    wgworkpanel:['робота','календар','години','зарплата','конверти','розподіл','work','hours','salary','payday'],
    wgwork:['робота','години','зміна','зарплата','ставка','work','hours','salary','shift'],
    wgmission:['місія','гроші','бюджет'], wgenv:['конверт','платежі','план'], wgdebt:['борги','правила','debt'],
    wfocus:['focus','фокус','pomodoro','помодоро'],
    dmission:['місія','ціль','прогрес','mission','goal','progress','дедлайн','віджет','дані'],
    dhabit:['звичка','трекер','серія','habit','streak','позначка','галочка','віджет','дані'],
    dtime:['час','план','планер','день','тиждень','місяць','time','planner','schedule','календар','віджет','дані'],
    dtasks:['справи','задачі','сьогодні','план','галочка','todo','tasks','today','plan','віджет','дані'],
    dcal:['календар','місяць','дата','подія','події','дні','calendar','event','month','планер','віджет','дані'],
    ai:['ai','ші','штучний','флоу']
  };
  /* видалені з палітри Акордеон/Секція/Промт/Папку(group), і зведені в Картку/Вкладення типи —
     їхній рендер і applySlash-кейси навмисно лишені нижче незмінними: старі сторінки читаються як і раніше (SPECblocksv2 §3.1) */
  var PGS_ICONS={
    /* 28.11.2026: свій значок кожному блоку (раніше 7 грошових — один конверт, 5 — один календар) */
    spark:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 16v4M17 18h4" stroke-linecap="round"/>',
    review:'<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" stroke-linecap="round"/>',
    clip:'<path d="M15.5 7.5l-7 7a2.5 2.5 0 0 0 3.5 3.5l7.5-7.5a4.5 4.5 0 0 0-6.4-6.4L5.6 11.6a6.5 6.5 0 0 0 9.2 9.2L19 16.5" stroke-linecap="round" stroke-linejoin="round"/>',
    subs:'<path d="M3 9a1.5 1.5 0 0 1 1.5-1.5H8l2 2h9.5A1.5 1.5 0 0 1 21 11v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" stroke-linejoin="round"/><path d="M6 4.5h4.5l1.5 1.5h6" stroke-linecap="round" stroke-linejoin="round"/>',
    table:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9.5h18M3 14.5h18M9 9.5v10" stroke-linecap="round"/>',
    board:'<rect x="3.5" y="3.5" width="7" height="8" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.8"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.8"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.8"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round" stroke-linejoin="round"/>',
    checks:'<path d="M4 7l2 2 3.5-3.5M4 15l2 2 3.5-3.5M12.5 8h7.5M12.5 16h7.5" stroke-linecap="round" stroke-linejoin="round"/>',
    flame:'<path d="M12 3c2.5 3.5 6 5.8 6 10.5a6 6 0 0 1-12 0c0-2.6 1.4-4.6 2.8-6 .7 1.8 1.7 2.8 3 3.1C11.6 8.4 11.4 5.6 12 3z" stroke-linecap="round" stroke-linejoin="round"/>',
    flag:'<path d="M5 21V4M5 4.5h11l-2 4 2 4H5" stroke-linecap="round" stroke-linejoin="round"/>',
    coin:'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.4-.9-1.5-1.5-2.8-1.5-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8.9 2.8 2.1-1.2 2-2.8 2c-1.3 0-2.4-.6-2.8-1.5M12 6v1.7M12 16.3V18" stroke-linecap="round"/>',
    bars:'<path d="M5 20v-6M10 20V9M15 20v-9M20 20V5" stroke-linecap="round"/>',
    twin:'<rect x="2.5" y="5.5" width="8" height="13" rx="2"/><rect x="13.5" y="5.5" width="8" height="13" rx="2"/><path d="M10.5 12h3" stroke-linecap="round"/>',
    inc:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14" stroke-linecap="round" stroke-linejoin="round"/>',
    out:'<path d="M12 20V9M7.5 13.5L12 9l4.5 4.5M5 4h14" stroke-linecap="round" stroke-linejoin="round"/>',
    wallet:'<path d="M4 7.5V18a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9.5a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2 2 2 0 0 1 2-2h11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="14" r="1.2" fill="currentColor" stroke="none"/>',
    work:'<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 13h18" stroke-linecap="round"/>',
    workcal:'<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4" stroke-linecap="round"/><path d="M12 12.5v3l2 1.2" stroke-linecap="round" stroke-linejoin="round"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    win:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9.5h18" stroke-linecap="round"/><path d="M6.5 13h8M6.5 16h5" stroke-linecap="round" opacity=".65"/>',
    text:'<path d="M4 7V5h16v2M12 5v14M9 19h6" stroke-linecap="round"/>',
    promptB:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M6 8l4 4-4 4M12 16h6" stroke-linecap="round" stroke-linejoin="round"/>',
    /* ═══ PREMIUM PACK V1 ═══ */
    tabs:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M3 11h18M8 7V4h5v3" stroke-linecap="round"/>',
    accord:'<rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="12" width="18" height="8" rx="1.5"/><path d="M17 6.5l1.5 1 1.5-1" stroke-linecap="round" stroke-linejoin="round"/>',
    embed:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/>',
    audioW:'<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 8v8" stroke-linecap="round"/>',
    heatmap:'<rect x="3" y="3" width="4" height="4" rx="1"/><rect x="10" y="3" width="4" height="4" rx="1"/><rect x="17" y="3" width="4" height="4" rx="1"/><rect x="3" y="10" width="4" height="4" rx="1" fill="currentColor" stroke="none"/><rect x="10" y="10" width="4" height="4" rx="1" fill="currentColor" stroke="none"/><rect x="17" y="10" width="4" height="4" rx="1"/><rect x="3" y="17" width="4" height="4" rx="1"/><rect x="10" y="17" width="4" height="4" rx="1" fill="currentColor" stroke="none"/><rect x="17" y="17" width="4" height="4" rx="1"/>',
    chartW:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3" stroke-linecap="round"/>',
    wfocus:'<circle cx="12" cy="13" r="8"/><path d="M12 13l3-3M12 3v2M9 3h6" stroke-linecap="round"/>',
    h1:'<path d="M4 6v12M12 6v12M4 12h8M17 18V9l-3 2" stroke-linecap="round" stroke-linejoin="round"/>',
    h2:'<path d="M4 6v12M12 6v12M4 12h8M16 18c0-2 4-3 4-6a2 2 0 0 0-4 0" stroke-linecap="round" stroke-linejoin="round"/>',
    h3:'<path d="M4 6v12M12 6v12M4 12h8M16 10a2 2 0 1 1 3 1.5a2 2 0 1 1-3 1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    task:'<path d="M9 11.5l2.5 2.5L17 8" stroke-linecap="round" stroke-linejoin="round"/><rect x="3.5" y="3.5" width="17" height="17" rx="4"/>',
    bullet:'<path d="M9 6h11M9 12h11M9 18h11" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
    num:'<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M4 16h2a1 1 0 0 1 0 2l-2 2h3" stroke-linecap="round" stroke-linejoin="round"/>',
    toggle:'<path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>',
    quote:'<path d="M6 17h3l2-4V7H5v6h3zM14 17h3l2-4V7h-6v6h3z" stroke-linejoin="round"/>',
    glass:'<rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity=".12" stroke="none"/><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 9h10M7 13h6" stroke-linecap="round" opacity=".7"/>',
    callout:'<path d="M9 18h6M10 21h4M12 3a7 7 0 0 0-4 12c.6.5 1 1.4 1 2h6c0-.6.4-1.5 1-2a7 7 0 0 0-4-12z" stroke-linecap="round" stroke-linejoin="round"/>',
    divider:'<path d="M3 12h18" stroke-linecap="round"/>',
    db:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke-linecap="round"/>',
    progress:'<rect x="3" y="9.5" width="18" height="5" rx="2.5"/><rect x="3" y="9.5" width="11" height="5" rx="2.5" fill="currentColor" stroke="none"/>',
    countdown:'<circle cx="12" cy="13" r="8"/><path d="M12 13V9.5M9.5 2.5h5" stroke-linecap="round"/>',
    fin:'<path d="M12 2v20M17 6H9.5a3.2 3.2 0 0 0 0 6.4h5a3.2 3.2 0 0 1 0 6.4H6.5" stroke-linecap="round" stroke-linejoin="round"/>',
    calendar:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 10h18M8 2.5v4M16 2.5v4" stroke-linecap="round"/>',
    pult:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" stroke-linecap="round"/><path d="M1.5 14h5M9.5 8h5M17.5 16h5" stroke-linecap="round"/>',
    pipe:'<path d="M4 20V9M10 20V4M16 20v-8M22 20H2" stroke-linecap="round"/>',
    project:'<rect x="3" y="6.5" width="18" height="14" rx="3"/><path d="M8.5 6.5V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12h18" stroke-linecap="round"/>',
    kanban:'<rect x="3" y="3" width="5.4" height="18" rx="1.6"/><rect x="9.4" y="3" width="5.4" height="12" rx="1.6"/><rect x="15.8" y="3" width="5.2" height="8" rx="1.6"/>',
    contacts:'<circle cx="9" cy="8" r="3.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke-linecap="round"/><path d="M16 4.5a3.8 3.8 0 0 1 0 7.4M18 20c0-2.3-1-4.3-2.5-5.5" stroke-linecap="round"/>',
    caseline:'<path d="M5.5 3v18" stroke-linecap="round"/><circle cx="5.5" cy="6.5" r="1.8" fill="currentColor" stroke="none"/><circle cx="5.5" cy="13.5" r="1.8" fill="currentColor" stroke="none"/><path d="M10.5 6.5h10M10.5 13.5h7.5M10.5 19.5h5" stroke-linecap="round"/>',
    code:'<path d="M9 8 5 12l4 4M15 8l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/>',
    section:'<path d="M3 12h5M16 12h5M10 12h4" stroke-linecap="round"/>',
    pbar:'<rect x="3" y="9" width="18" height="6" rx="3"/><rect x="3" y="9" width="10" height="6" rx="3" fill="currentColor" stroke="none"/>',
    file:'<path d="M14 3v5h5M14 3H6a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V8z" stroke-linejoin="round"/>',
    habits:'<path d="M20 6 9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>',
    phub:'<path d="M3 7.5 5 4h6l2 3.5M3 7.5h18v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" stroke-linejoin="round"/>',
    ptracker:'<path d="M3 7.5 5 4h6l2 3.5M3 7.5h18v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" stroke-linejoin="round"/><path d="M9 14h6" stroke-linecap="round"/>',
    decision:'<path d="M12 21v-8M12 13C12 9.5 8.5 9 6.5 6M12 13c0-3.5 3.5-4 5.5-7" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8.5 6.5 6 9 6.8M19 8.5 17.5 6 15 6.8" stroke-linecap="round" stroke-linejoin="round"/>',
    journal:'<path d="M5 4h11l3 3v13H5z" stroke-linejoin="round"/><path d="M8 10h8M8 14h8M8 18h5" stroke-linecap="round"/>',
    portal:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c3 2.4 3 14.6 0 17M3.5 12h17" stroke-linecap="round"/>',
    envelope:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6" stroke-linecap="round" stroke-linejoin="round"/>',
    stack:'<rect x="6.5" y="3.5" width="13" height="15" rx="2.5"/><path d="M4.5 7.5v11a2.5 2.5 0 0 0 2.5 2.5h9" stroke-linecap="round"/>',
    tline:'<path d="M3 12h18M7 12V8M12 12v-2M17 12V7" stroke-linecap="round"/><circle cx="7" cy="15.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="15.5" r="1.4" fill="currentColor" stroke="none"/>',
    fest:'<path d="M12 3l7 15c-4.5 2.5-9.5 2.5-14 0z" stroke-linejoin="round"/><path d="M12 3c1.5 1.5 1.5 3.5 0 5" stroke-linecap="round"/>',
    photo:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21" stroke-linecap="round" stroke-linejoin="round"/>',
    link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 19" stroke-linecap="round" stroke-linejoin="round"/>',
    pagefile:'<path d="M6 2.5h8l4.5 4.5V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z" stroke-linejoin="round"/><path d="M14 2.5V7h4.5M8.5 12h7M8.5 16h5" stroke-linecap="round"/>',
    folder:'<path d="M3 6.5a1.5 1.5 0 0 1 1.5-1.5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-12z" stroke-linejoin="round"/>'
  };
  function pgsIc(k){ return '<svg viewBox="0 0 24 24">'+(PGS_ICONS[k]||PGS_ICONS.text)+'</svg>'; }

  function bridge(){ return window.__flowPageBridge||null; }
  var editor=document.getElementById('pgEditor');
  var scr=document.getElementById('scr-page');
  var uid=function(){ return 'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

  // нормалізація блока Flow → редактор розуміє
  function txtOf(b){ return b.text!=null?b.text:(b.title!=null?b.title:''); }
  function setTxt(b,v){ if(b.type==='note'||b.type==='task'||b.type==='bullet'||b.type==='num'||b.type==='quote'||b.type==='glass'||b.type==='callout'||b.type==='toggle'||b.type==='h1'||b.type==='h2'||b.type==='h3'){ b.text=v; } else { b.title=v; } }

  function locate(id,arr,parent){
    arr=arr||bridge().getBlocks();
    for(var i=0;i<arr.length;i++){
      if(String(arr[i].id)===String(id))return{block:arr[i],arr:arr,idx:i,parent:parent||null};
      if(arr[i].children){var r=locate(id,arr[i].children,arr[i]);if(r)return r;}
    }
    return null;
  }
  function save(){ var b=bridge(); if(b) b.save(); }

  // ── moveBlock: єдина точка переміщення блоків (SPECblocksv2 §2.1) ──
  // position: 'before' | 'after' | 'inside' | 'left' | 'right' (left/right — створюють/розширюють колонки, §4.1)
  function moveBlock(id,targetId,position){
    if(!id||!targetId||id===targetId) return null;
    var src=locate(id); if(!src) return null;
    var isDesc=src.block.children && locate(targetId,src.block.children);
    if(isDesc) return null; // не можна перенести блок усередину власного нащадка
    if(position==='left'||position==='right') return moveBlockSide(src,targetId,position);
    var block=src.block, fromArr=src.arr, fromIdx=src.idx;
    fromArr.splice(fromIdx,1);
    var t0=locate(targetId);
    if(!t0){ fromArr.splice(fromIdx,0,block); return null; } // ціль зникла — відкат
    var toArr,toIdx;
    if(position==='inside'){
      t0.block.children=t0.block.children||[];
      if(t0.block.type==='toggle') t0.block.open=true;
      if(t0.block.type==='board'){ if(block.gw==null)block.gw=4; if(block.gh==null)block.gh=2; }
      toArr=t0.block.children; toIdx=toArr.length; toArr.push(block);
    } else {
      toArr=t0.arr; toIdx=(position==='after')?t0.idx+1:t0.idx;
      toArr.splice(toIdx,0,block);
    }
    return {block:block,fromArr:fromArr,fromIdx:fromIdx,toArr:toArr,toIdx:toIdx};
  }
  function snapshotArr(arr){ return JSON.parse(JSON.stringify(arr)); }
  function restoreArr(arr,snap){ arr.length=0; for(var i=0;i<snap.length;i++) arr.push(snap[i]); }
