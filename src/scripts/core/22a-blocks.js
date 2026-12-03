  /* ═══════════ РЕЄСТР БЛОКІВ (03.12.2026, етапи 1–2 з 5) ═══════════
     Одне місце, де описано кожен блок сторінки папки: ключ, розділ, колір,
     значок і назва двома мовами. Досі блоки жили в трьох списках з різними
     назвами того самого:
       • CATALOG   — меню «＋ Блок» редактора (page-editor/01-palette.js);
       • BS_ITEMS  — Магазин блоків (62-block-store.js);
       • BLOCK_TYPES — блоки СТАРОЇ дошки (23-board.js), лишились у даних людей.

     Етап 1: реєстр описав усі блоки. Етап 2: меню «＋ Блок» більше не має
     свого списку — CATALOG у 01-palette.js будується звідси (BLOCKS, у цьому
     ж порядку: від нього залежить порядок у пошуку меню). Магазин ще має свій
     список. Сторож tools/blockcheck.mjs (npm run check, крок 12) падає, якщо
     Магазин чи стара дошка розійшлися з реєстром.
     Далі: 2 — меню читає звідси; 3 — Магазин читає звідси; 4 — дії ядра
     block.add / folder.create (підпапка) через Core.run; 5 — Флоу збирає папки.

     Значення для меню (uk[0]/uk[1], c, ic, cat) — ДОСЛІВНО зі старого CATALOG,
     тож на етапі 2 меню не змінилось ані на літеру. en — нові (у меню англійської досі
     не було). shop:true — блок є в Магазині.

     РОЗБІЖНОСТІ меню ↔ Магазин, що існують уже зараз (вирішити на етапі 3):
       назва: dsave «Скарбничка місії» ↔ «Скарбничка»; dcounter «Лічильник місії» ↔
              «Лічильник»; wgworkpanel «Робота: календар годин» ↔ «Календар годин»;
              wgout «Витрати» ↔ en «Spending»;
       колір: dtime, dcal, dmission, dhabit, dsave, dphoto, wgin, wgout, wgenv, tbl
              (Магазин має свої, меню — свої; значки там емодзі, тут лінійні).
     ОДНАКОВИЙ КЛЮЧ — РІЗНИЙ СЕНС: старий task (BLOCK_TYPES) — «ціль з датою»,
     новий task — «задача з галочкою». Тому старі ключі описано окремо нижче.

     Додаєш блок у меню чи Магазин — спершу допиши його сюди, інакше check впаде. */
  const BLOCKS=[
    // ── Флоу AI ──
    { k:'ai',          cat:'ai',     c:'#9b8cff', ic:'spark',    shop:true, uk:['Флоу AI','AI-дія з цією сторінкою'],               en:['Flow AI','An AI action on this page'] },
    { k:'weekreview',  cat:'ai',     c:'#9b8cff', ic:'review',   shop:true, uk:['Огляд тижня','AI-підсумок цієї сторінки, перегенерується'], en:['Week review','AI summary of this page, regenerates'] },
    // ── основа ──
    { k:'note',        cat:'base',   c:'#5b8def', ic:'text',     uk:['Текст','Звичайний абзац'],                                  en:['Text','A plain paragraph'] },
    { k:'h1',          cat:'base',   c:'#f3f5f8', ic:'h1',       uk:['Заголовок 1','Великий'],                                    en:['Heading 1','Large'] },
    { k:'h2',          cat:'base',   c:'#c7cad3', ic:'h2',       uk:['Заголовок 2','Середній'],                                   en:['Heading 2','Medium'] },
    { k:'h3',          cat:'base',   c:'#8b93a3', ic:'h3',       uk:['Заголовок 3','Малий'],                                      en:['Heading 3','Small'] },
    { k:'task',        cat:'base',   c:'#34c77b', ic:'task',     uk:['Завдання','Задача з галочкою'],                             en:['To-do','A task with a checkbox'] },
    { k:'bullet',      cat:'base',   c:'#5b8def', ic:'bullet',   uk:['Маркер','Список з крапками'],                               en:['Bullet','A bulleted list'] },
    { k:'num',         cat:'base',   c:'#9b8cff', ic:'num',      uk:['Нумерований','Список 1. 2. 3.'],                            en:['Numbered','A list 1. 2. 3.'] },
    // ── медіа ──
    { k:'photo',       cat:'media',  c:'#ff6b9d', ic:'photo',    uk:['Фото','Картинка з пристрою'],                               en:['Photo','A picture from the device'] },
    { k:'attach',      cat:'media',  c:'#4ecdc4', ic:'clip',     uk:['Вкладення','Посилання, відео, аудіо чи файл — визначає саме'], en:['Attachment','Link, video, audio or file — detected automatically'] },
    // ── структура ──
    { k:'page',        cat:'struct', c:'#7c8cff', ic:'pagefile', uk:['Сторінка','Вкладений аркуш'],                               en:['Page','A nested sheet'] },
    { k:'toggle',      cat:'struct', c:'#5b8def', ic:'toggle',   uk:['Тогл','Згортається'],                                       en:['Toggle','Collapses'] },
    { k:'card',        cat:'struct', c:'#7c8cff', ic:'win',      uk:['Картка','Скло / колір / фото / рамка + вкладені блоки'],    en:['Card','Glass / colour / photo / frame + nested blocks'] },
    { k:'subs',        cat:'struct', c:'#f0b429', ic:'subs',     uk:['Підпапки','Стрічка папок цієї папки, як сторіс — «＋» створює нову'], en:['Subfolders','This folder’s folders as stories — “＋” makes a new one'] },
    { k:'fold',        cat:'struct', c:'#f0b429', ic:'folder',   uk:['Папка','Одна папка застосунку в документі — відкрити або створити нову'], en:['Folder','One app folder in the page — open it or make a new one'] },
    { k:'tbl',         cat:'struct', c:'#4ecdc4', ic:'table',    shop:true, uk:['Таблиця','Колонки: текст, число, галочка, дата, статус, 🔗 Планер; рядки-дні з графіком'], en:['Table','Columns: text, number, checkbox, date, status, 🔗 Planner; day rows with a chart'] },
    { k:'board',       cat:'struct', c:'#e8843c', ic:'board',    uk:['Дошка','Сітка 12 колонок для віджетів, ресайз за кут'],     en:['Board','A 12-column grid for widgets, resize by the corner'] },
    { k:'divider',     cat:'struct', c:'#8b93a3', ic:'divider',  uk:['Роздільник','Лінія між секціями'],                          en:['Divider','A line between sections'] },
    { k:'code',        cat:'base',   c:'#4ecdc4', ic:'code',     uk:['Код','Моноширинний + копіювати'],                           en:['Code','Monospace + copy'] },   // розділ «Текст», але в загальному списку стоїть тут — як у меню (від цього порядку залежить пошук)
    // ── план і місія ──
    { k:'dtime',       cat:'plan',   c:'#5b8def', ic:'clock',    shop:true, uk:['Час папки','Блоки Планера цієї папки: день, тиждень, місяць'], en:['Folder time','This folder’s Planner blocks: day, week, month'] },
    { k:'dtasks',      cat:'plan',   c:'#34c77b', ic:'checks',   shop:true, uk:['Справи папки','Справи на сьогодні з цією папкою: галочки, ☆, ＋ справа'], en:['Folder tasks','Today’s tasks in this folder: checkboxes, ☆, ＋ task'] },
    { k:'dcal',        cat:'plan',   c:'#ff9a4d', ic:'calendar', shop:true, uk:['Календар папки','Місяць: блоки й події папки, тап — день у Планері'], en:['Folder calendar','A month of the folder’s blocks and events, tap — the day in the Planner'] },
    { k:'dmission',    cat:'plan',   c:'#34c77b', ic:'target',   shop:true, uk:['Місія папки','Прогрес місії, наступний крок, дедлайн'],  en:['Folder mission','Mission progress, next step, deadline'] },
    { k:'dhabit',      cat:'plan',   c:'#e8843c', ic:'flame',    shop:true, uk:['Трекер цілі','Позначка щодня: ланцюг, шлях, сезон, росток, кільце'], en:['Goal tracker','A daily check: chain, path, season, sprout, ring'] },
    { k:'dcount',      cat:'plan',   c:'#9b8cff', ic:'flag',     shop:true, uk:['Відлік до мети','Скільки днів до фінішу місії'],         en:['Days to goal','Days until the mission finish'] },
    { k:'countdown',   cat:'plan',   c:'#5ec8ff', ic:'countdown',shop:true, uk:['Відлік часу','До дати чи від дати: роки … секунди'],     en:['Countdown','To a date or since a date: years … seconds'] },
    { k:'dsave',       cat:'money',  c:'#34c77b', ic:'coin',     shop:true, uk:['Скарбничка місії','Скільки зібрано на місію з цілі, ＋ ₴'], en:['Mission savings jar','How much is saved for the mission, ＋ ₴'] },   // розділ «Гроші», місце в списку — як у меню
    { k:'dcounter',    cat:'plan',   c:'#f0b429', ic:'bars',     shop:true, uk:['Лічильник місії','Будь-яке число з метою: слова, кг, сторінки'], en:['Mission counter','Any number with a target: words, kg, pages'] },
    { k:'dphoto',      cat:'plan',   c:'#ff7a9c', ic:'twin',     shop:true, uk:['Фото-прогрес','Було → стало: перше і останнє фото місії'], en:['Photo progress','Before → after: the first and latest mission photos'] },
    // ── гроші (вікна в Гаманець, 48-widgets.js) ──
    { k:'wgin',        cat:'money',  c:'#34c77b', ic:'inc',      shop:true, uk:['Доходи','Дохід цієї папки: тип (основний/додатковий/пасивний), ціль'], en:['Income','This folder’s income: type (main/side/passive), target'] },
    { k:'wgout',       cat:'money',  c:'#ff7a59', ic:'out',      shop:true, uk:['Витрати','Витрати цієї папки з лімітом на місяць'],      en:['Spending','This folder’s spending with a monthly limit'] },
    { k:'wgwallet',    cat:'money',  c:'#7f8cff', ic:'wallet',   shop:true, uk:['Гаманець','Баланс, прогноз місяця, кільця, − / ＋'],     en:['Wallet','Balance, month forecast, rings, − / ＋'] },
    { k:'wgmission',   cat:'money',  c:'#34c77b', ic:'fin',      shop:true, uk:['Гроші місії','Дохід, бюджет і приз місії цієї папки'],   en:['Mission money','Income, budget and prize of this folder’s mission'] },
    { k:'wgenv',       cat:'money',  c:'#f0b429', ic:'envelope', shop:true, uk:['Конверти й платежі','Сума в конвертах і найближчі рядки Плану'], en:['Envelopes & bills','Money in envelopes and the next Plan rows'] },
    { k:'wgwork',      cat:'money',  c:'#5b8def', ic:'work',     shop:true, uk:['Робота','Години й зароблене за місяць, ＋ години сьогодні'], en:['Work','Hours and earnings this month, ＋ hours today'] },
    { k:'wgworkpanel', cat:'money',  c:'#5b8def', ic:'workcal',  shop:true, uk:['Робота: календар годин','Години → зарплата → конверти: календар місяця і розподіл'], en:['Work: hours calendar','Hours → salary → envelopes: the month calendar and split'] },
    { k:'wgdebt',      cat:'money',  c:'#ff4d6d', ic:'contacts', shop:true, uk:['Борги й правила','Хто кому винен, серія, дисципліна'],    en:['Debts & rules','Who owes whom, streak, discipline'] },
    // ── преміум-пакет ──
    { k:'tabs',        cat:'struct', c:'#9b8cff', ic:'tabs',     uk:['Таби','Кілька вкладок в одному блоці'],                     en:['Tabs','Several tabs in one block'] },
  ];

  /* Блоки СТАРОЇ дошки (BLOCK_TYPES, 23-board.js): нових таких не створюють,
     але вони лежать у даних людей і показуються. to — на який новий блок їх
     оновлює кнопка «Оновити до нових блоків» (лише дія людини, a85ddb4);
     to:'' — оновлення нема, блок лише показується. Ключі, що збігаються з
     новими (note, photo, h1…), тут не повторюємо, крім task — там інший сенс. */
  const BLOCKS_OLD={
    check:{to:'task'}, list:{to:'bullet'}, numlist:{to:'num'}, bento:{to:'note'},   // bento розпадається на кілька нових
    wplanday:{to:'dtime'}, wplanmonth:{to:'dtime'},                                  // «Замінити на «Час папки»»
    task:{to:'', note:'старе «Ціль з датою» — не те саме, що новий task'},
    table:{to:''}, link:{to:''}, head:{to:''}, quick:{to:''}, quote:{to:''}, calendar:{to:''},
    callout:{to:''}, group:{to:''}, book:{to:''}, heatmap:{to:''}, accord:{to:''}, embed:{to:''},
    audio:{to:''}, wfocus:{to:''}, wgmoney:{to:''}
  };

  function blkLang(){ try{ return (window.flowLang&&window.flowLang())==='en'?'en':'uk'; }catch(_){ return 'uk'; } }
  function blkDef(k){ k=String(k||''); for(let i=0;i<BLOCKS.length;i++){ if(BLOCKS[i].k===k) return BLOCKS[i]; } return null; }
  try{
    window.Blocks={
      list: ()=> BLOCKS.slice(),
      get:  (k)=> blkDef(k),
      // назва й підпис мовою інтерфейсу: {n, d}
      name: (k)=>{ const b=blkDef(k); if(!b) return null; const p=b[blkLang()]||b.uk; return {n:p[0], d:p[1]}; },
      old:  (k)=> Object.prototype.hasOwnProperty.call(BLOCKS_OLD,String(k||''))?Object.assign({k:String(k)},BLOCKS_OLD[k]):null
    };
  }catch(_){}
