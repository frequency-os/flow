  /* ═══════════ РЕЄСТР БЛОКІВ (03.12.2026, етапи 1–3 з 5) ═══════════
     Одне місце, де описано кожен блок сторінки папки: ключ, розділ, колір,
     значок і назва двома мовами. Досі блоки жили в трьох списках з різними
     назвами того самого:
       • CATALOG   — меню «＋ Блок» редактора (page-editor/01-palette.js);
       • BS_ITEMS  — Магазин блоків (62-block-store.js);
       • BLOCK_TYPES — блоки СТАРОЇ дошки (23-board.js), лишились у даних людей.

     Етап 1: реєстр описав усі блоки. Етап 2: меню «＋ Блок» більше не має
     свого списку — CATALOG у 01-palette.js будується звідси (BLOCKS, у цьому
     ж порядку: від нього залежить порядок у пошуку меню). Етап 3 — нижче.
     Сторож tools/blockcheck.mjs (npm run check, крок 12) падає, якщо меню,
     Магазин чи стара дошка розійшлися з реєстром.
     Далі: 4 — дії ядра block.add / folder.create (підпапка) через Core.run;
     5 — Флоу збирає папки.

     Значення для меню (uk[0]/uk[1], ic, cat) — ДОСЛІВНО зі старого CATALOG,
     тож на етапі 2 меню не змінилось ані на літеру. en — нові (у меню англійської досі
     не було). shop:true — блок є в Магазині.

     Етап 3 (03.12.2026): Магазин теж бере звідси назву (uk/en) і колір —
     своїх у BS_ITEMS більше нема. Розбіжності, що були, вирішено (рішення
     Ярослава, варіант В): «Скарбничка місії» і «Лічильник місії» — повні,
     бо читають місію; «Календар годин» — коротка, бо й так зрозуміла.
     Колір c — з Магазину: у меню він не видний (меню фарбує значок кольором
     розділу, 08b-rich-text.js pgsCatOf), а в Магазині видний на картці.
     Підпис uk[1]/en[1] — для меню; Магазин має свої тексти s/d/st і емодзі.
     ОДНАКОВИЙ КЛЮЧ — РІЗНИЙ СЕНС: старий task (BLOCK_TYPES) — «ціль з датою»,
     новий task — «задача з галочкою». Тому старі ключі описано окремо нижче.

     Додаєш блок у меню чи Магазин — спершу допиши його сюди, інакше check впаде. */
  const BLOCKS=[
    // ── Флоу AI ──
    { k:'ai',          cat:'ai',     c:'#9b8cff', ic:'spark',    shop:true, uk:['AI-напарник','AI-дія з цією сторінкою'],               en:['AI companion','An AI action on this page'] },
    { k:'weekreview',  cat:'ai',     c:'#9b8cff', ic:'review',   shop:true, uk:['Огляд тижня','AI-підсумок цієї сторінки, перегенерується'], en:['Week review','AI summary of this page, regenerates'] },
    // ── основа ──  (sub:true — стиль тексту: у меню «＋» окремого рядка нема, є чипи «Стиль» у меню блока ⠿ і пошук «/h1», «/маркер»)
    { k:'note',        cat:'base',   c:'#5b8def', ic:'text',     uk:['Текст','Звичайний абзац'],                                  en:['Text','A plain paragraph'] },
    { k:'h1',          cat:'base', sub:true,   c:'#f3f5f8', ic:'h1',       uk:['Заголовок 1','Великий'],                                    en:['Heading 1','Large'] },
    { k:'h2',          cat:'base', sub:true,   c:'#c7cad3', ic:'h2',       uk:['Заголовок 2','Середній'],                                   en:['Heading 2','Medium'] },
    { k:'h3',          cat:'base', sub:true,   c:'#8b93a3', ic:'h3',       uk:['Заголовок 3','Малий'],                                      en:['Heading 3','Small'] },
    { k:'task',        cat:'base', sub:true,   c:'#34c77b', ic:'task',     uk:['Завдання','Задача з галочкою'],                             en:['To-do','A task with a checkbox'] },
    { k:'bullet',      cat:'base', sub:true,   c:'#5b8def', ic:'bullet',   uk:['Маркер','Список з крапками'],                               en:['Bullet','A bulleted list'] },
    { k:'num',         cat:'base', sub:true,   c:'#9b8cff', ic:'num',      uk:['Нумерований','Список 1. 2. 3.'],                            en:['Numbered','A list 1. 2. 3.'] },
    // ── медіа ──
    { k:'photo',       cat:'media',  c:'#ff6b9d', ic:'photo',    uk:['Фото','Картинка з пристрою'],                               en:['Photo','A picture from the device'] },
    { k:'attach',      cat:'media',  c:'#4ecdc4', ic:'clip',     uk:['Вкладення','Посилання, відео, аудіо чи файл — визначає саме'], en:['Attachment','Link, video, audio or file — detected automatically'] },
    { k:'chan',        cat:'media',  c:'#e8843c', ic:'link',     uk:['Канали','Плитки-посилання на твої соцмережі'],                en:['Channels','Link tiles for your social channels'] },
    // ── структура ──
    { k:'page',        cat:'struct', c:'#7c8cff', ic:'pagefile', uk:['Сторінка','Вкладений аркуш'],                               en:['Page','A nested sheet'] },
    { k:'toggle',      cat:'struct', c:'#5b8def', ic:'toggle',   uk:['Тогл','Згортається'],                                       en:['Toggle','Collapses'] },
    { k:'card',        cat:'struct', c:'#7c8cff', ic:'win',      uk:['Картка','Скло / колір / фото / рамка + вкладені блоки'],    en:['Card','Glass / colour / photo / frame + nested blocks'] },
    { k:'subs',        cat:'struct', c:'#f0b429', ic:'subs',     uk:['Підпапки','Стрічка папок цієї папки, як сторіс — «＋» створює нову'], en:['Subfolders','This folder’s folders as stories — “＋” makes a new one'] },
    { k:'fold',        cat:'struct', c:'#f0b429', ic:'folder',   uk:['Папка','Одна папка застосунку в документі — відкрити або створити нову'], en:['Folder','One app folder in the page — open it or make a new one'] },
    { k:'tbl',         cat:'struct', c:'#34c3b0', ic:'table',    shop:true, uk:['Таблиця','Колонки: текст, число, галочка, дата, статус, 🔗 Планер; рядки-дні з графіком'], en:['Table','Columns: text, number, checkbox, date, status, 🔗 Planner; day rows with a chart'] },
    { k:'board',       cat:'struct', c:'#e8843c', ic:'board',    uk:['Дошка','Сітка 12 колонок для віджетів, ресайз за кут'],     en:['Board','A 12-column grid for widgets, resize by the corner'] },
    { k:'divider',     cat:'struct', c:'#8b93a3', ic:'divider',  uk:['Роздільник','Лінія між секціями'],                          en:['Divider','A line between sections'] },
    { k:'code',        cat:'base',   c:'#4ecdc4', ic:'code',     uk:['Код','Моноширинний + копіювати'],                           en:['Code','Monospace + copy'] },   // розділ «Текст», але в загальному списку стоїть тут — як у меню (від цього порядку залежить пошук)
    // ── план і місія ──
    { k:'dtime',       cat:'plan',   c:'#ffd27a', ic:'clock',    shop:true, uk:['Планер папки','День, справи чи місяць цієї папки з Планера'], en:['Folder planner','This folder’s day, tasks or month from the Planner'] },   // один пункт у меню; «Справи» й «Місяць» — вигляди (перемикач у налаштуваннях віджета, 63-widget-sheet.js)
    { k:'dtasks',      cat:'plan',   c:'#34c77b', ic:'checks',   hide:true, uk:['Справи папки','Справи на сьогодні з цією папкою: галочки, ☆, ＋ справа'], en:['Folder tasks','Today’s tasks in this folder: checkboxes, ☆, ＋ task'] },
    { k:'dcal',        cat:'plan',   c:'#7fb0ff', ic:'calendar', hide:true, uk:['Календар папки','Місяць: блоки й події папки, тап — день у Планері'], en:['Folder calendar','A month of the folder’s blocks and events, tap — the day in the Planner'] },
    { k:'dmission',    cat:'plan',   c:'#a99cff', ic:'target',   shop:true, uk:['Ціль папки','Прогрес, звичка, відлік, скарбничка, лічильник чи фото цілі'],  en:['Folder goal','Progress, habit, countdown, savings, counter or photos of a goal'] },   // один пункт у меню; решта — вигляди (перемикач у налаштуваннях віджета, 63-widget-sheet.js)
    { k:'dhabit',      cat:'plan',   c:'#ff8a4c', ic:'flame',    hide:true, uk:['Трекер цілі','Позначка щодня: ланцюг, шлях, сезон, росток, кільце'], en:['Goal tracker','A daily check: chain, path, season, sprout, ring'] },
    { k:'dcount',      cat:'plan',   c:'#9b8cff', ic:'flag',     hide:true, uk:['Відлік до мети','Скільки днів до фінішу місії'],         en:['Days to goal','Days until the mission finish'] },
    { k:'countdown',   cat:'plan',   c:'#5ec8ff', ic:'countdown',shop:true, uk:['Відлік часу','До дати чи від дати: роки … секунди'],     en:['Countdown','To a date or since a date: years … seconds'] },
    { k:'dsave',       cat:'money',  c:'#ffc261', ic:'coin',     hide:true, uk:['Скарбничка місії','Скільки зібрано на місію з цілі, ＋ ₴'], en:['Mission savings jar','How much is saved for the mission, ＋ ₴'] },   // розділ «Гроші», місце в списку — як у меню
    { k:'dcounter',    cat:'plan',   c:'#f0b429', ic:'bars',     hide:true, uk:['Лічильник місії','Будь-яке число з метою: слова, кг, сторінки'], en:['Mission counter','Any number with a target: words, kg, pages'] },
    { k:'dphoto',      cat:'plan',   c:'#ff7a9a', ic:'twin',     hide:true, uk:['Фото-прогрес','Було → стало: перше і останнє фото місії'], en:['Photo progress','Before → after: the first and latest mission photos'] },
    // ── гроші (вікна в Гаманець, 48-widgets.js) ──
    { k:'wgin',        cat:'money',  c:'#22b573', ic:'inc',      hide:true, uk:['Доходи','Дохід цієї папки: тип (основний/додатковий/пасивний), ціль'], en:['Income','This folder’s income: type (main/side/passive), target'] },
    { k:'wgout',       cat:'money',  c:'#ff6a3d', ic:'out',      hide:true, uk:['Витрати','Витрати цієї папки з лімітом на місяць'],      en:['Spending','This folder’s spending with a monthly limit'] },
    { k:'wgwallet',    cat:'money',  c:'#7f8cff', ic:'wallet',   shop:true, uk:['Гроші папки','Баланс, доходи, витрати, гроші місії чи конверти'],     en:['Folder money','Balance, income, spending, mission money or envelopes'] },   // один пункт у меню; решта — вигляди (перемикач у налаштуваннях віджета, 63-widget-sheet.js)
    { k:'wgmission',   cat:'money',  c:'#34c77b', ic:'fin',      hide:true, uk:['Гроші місії','Дохід, бюджет і приз місії цієї папки'],   en:['Mission money','Income, budget and prize of this folder’s mission'] },
    { k:'wgenv',       cat:'money',  c:'#f0a020', ic:'envelope', hide:true, uk:['Конверти й платежі','Сума в конвертах і найближчі рядки Плану'], en:['Envelopes & bills','Money in envelopes and the next Plan rows'] },
    { k:'wgwork',      cat:'money',  c:'#5b8def', ic:'work',     shop:true, uk:['Робота','Години й зароблене за місяць, ＋ години сьогодні'], en:['Work','Hours and earnings this month, ＋ hours today'] },
    { k:'wgworkpanel', cat:'money',  c:'#5b8def', ic:'workcal',  shop:true, uk:['Календар годин','Години → зарплата → конверти: календар місяця і розподіл'], en:['Hours calendar','Hours → salary → envelopes: the month calendar and split'] },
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
  /* ═══ МАЙСТЕРНЯ БЛОКІВ (етап 4а, 03.12.2026, рішення Ярослава — варіант А) ═══
     Blocks.make(k, b, ctx) дописує в рядок b поля блоку k і повертає b. Лише СКЛАД:
     нічого не показує, не зберігає й не вставляє. Склад переїхав сюди з меню
     (applySlash, 03-premium-pack.js) дослівно — меню і дії ядра тепер беруть його звідси.
     Що лишилось у меню, бо потребує людини на екрані: вибір папки (fdPick), шторка
     налаштувань віджета (wdOpenNew), питання до Флоу («Флоу AI»), перемикання вигляду
     Картки й Вкладення при повторному виборі, «одна стрічка Підпапок на сторінку».
       b   — новий рядок {id} чи наявний: його текст, заголовок і вкладені блоки
             зберігаються (так працює «Перетворити на…»);
       ctx — {folderKey}: папка сторінки (для старих «План на день / місяць»).
     null — блок без людини не створити («Флоу AI»). Невідомий ключ стає типом як є —
     так було в меню; ядро пускає сюди лише ключі з реєстру.
     Блоки з даними (wdIs, 48-widgets.js) лягають у дошку віджетів: Blocks.inBoard(k). */
  const blkId=p=> p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const blkNote=()=>({id:blkId('pg'),type:'note',text:''});
  function blkInBoard(k){ try{ return typeof wdIs==='function'&&wdIs(k); }catch(_){ return false; } }
  function blkMake(k,b,ctx){
    k=String(k||''); b=b||{}; ctx=ctx||{};
    if(b.id==null) b.id=blkId('pg');
    if(blkInBoard(k)) return wdShape(b,k);
    if(k==='ai') return null;
    if(k==='fold'){b.type='fold';delete b.text;}
    else if(k==='subs'){b.type='subs';delete b.text;}
    else if(k==='tbl'){   // було tbInit (04-table.js)
      b.type='tbl'; b.title=b.title&&String(b.title).trim()?b.title:'Таблиця'; delete b.text;
      b.cols=[{id:blkId('c'),t:'Назва',ty:'text'},{id:blkId('c'),t:'Статус',ty:'status'},{id:blkId('c'),t:'Дата',ty:'date'}];
      b.rows=[{id:blkId('r'),c:{}},{id:blkId('r'),c:{}},{id:blkId('r'),c:{}}];
    }
    else if(k==='divider'){b.type='divider';}
    else if(k==='db'){b.type='db';b.dbName=b.title||'Нова база';b.view='table';b.cols=[{k:'name',t:'Назва'},{k:'status',t:'Статус'},{k:'note',t:'Нотатка'}];b.rows=[{name:'Запис 1',status:'Нова',note:''}];}
    else if(k==='callout'){b.type='callout';b.emo='💡';}
    else if(k==='toggle'){b.type='toggle';b.open=true;b.children=b.children||[blkNote()];}
    else if(k==='win'){b.type='win';b.open=true;b.h=b.h||140;b.title=b.title||'';delete b.text;b.children=b.children||[blkNote()];}
    else if(k==='task'){b.type='task';if(b.done==null)b.done=false;}
    else if(k==='page'){b.type='page';b.title=b.title||'';b.children=b.children||[];}
    else if(k==='group'){b.type='group';b.title=b.title||'';b.children=b.children||[];}
    else if(k==='photo'){b.type='photo';b.title=b.title||'Фото';}
    else if(k==='link'){b.type='link';b.url=b.url||'';}
    else if(k==='calendar'){b.type='calendar';b.title=b.title||'Календар';b.marks=b.marks||{};
      if(!b.ym){const d=new Date();b.ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}}
    else if(k==='code'){b.type='code';b.text=b.text||'';b.lang=b.lang||'';}
    else if(k==='section'){b.type='section';b.text=b.text||'';}
    else if(k==='weekreview'){b.type='weekreview';b.title=b.title||'Огляд тижня';b.summary=b.summary||'';b.updatedAt=b.updatedAt||null;b.loading=false;}
    else if(k==='file'){b.type='file';b.data='';b.fname='';b.fsize='';}
    else if(k==='chan'){b.type='chan';b.items=Array.isArray(b.items)?b.items:[];}   // «Канали»: плитки-посилання, items:[{url,label}]
    else if(k==='wplanday'||k==='wplanmonth'){
      b.type=k; b.title=(typeof BLOCK_TYPES!=='undefined'&&BLOCK_TYPES[k]&&BLOCK_TYPES[k].title)||'План';
      const f=String(ctx.folderKey||'').split('__sp_')[0]; if(f&&f!=='all') b.pfolder=f;
    }
    else if(k==='prompt'){b.type='prompt';b.title=b.title||'';b.ptext=b.ptext||'';}
    else if(k==='heatmap'){b.type='heatmap';b.title=b.title||'Звичка';b.marks=b.marks||{};}
    else if(k==='tabs'){b.type='tabs';b.title=b.title||'';if(!Array.isArray(b.tabs)||!b.tabs.length)b.tabs=[{name:'Нотатки',text:''}];if(b.ti==null)b.ti=0;}
    else if(k==='accord'){b.type='accord';b.title=b.title||'';if(!Array.isArray(b.secs)||!b.secs.length)b.secs=[{name:'Секція',text:'',open:1}];}
    else if(k==='embed'){b.type='embed';b.title=b.title||'Відео';b.url=b.url||'';b.play=0;}
    else if(k==='audio'){b.type='audio';b.title=b.title||'';b.url=b.url||'';b.name=b.name||'';}
    else if(k==='wfocus'){b.type='wfocus';b.title=b.title||'Фокус';b.mode=b.mode||'work';if(b.end==null)b.end=0;if(b.done==null)b.done=0;b.doneD=b.doneD||'';}
    else if(k==='card'){
      if(b.type!=='card'){   // з інших блоків: скло → скло, цитата/виноска → колір, вікно → вкладені блоки
        const src=b.type; let bg='plain';
        if(src==='glass') bg='glass'; else if(src==='quote'||src==='callout') bg='color';
        const kids=(src==='win'&&Array.isArray(b.children))?b.children:[blkNote()];
        const h=b.h||140, text=(b.text!=null?b.text:''), title=(b.title!=null?b.title:'');
        const accent=(src==='quote'), icon=(src==='callout')?(b.emo||'💡'):'';
        b.type='card'; b.bg=bg; b.accent=accent; b.icon=icon; b.text=text; b.title=title; b.h=h;
        if(bg==='plain'||bg==='photo') b.children=kids; else delete b.children;
        delete b.emo;
      }
    }
    else if(k==='attach'){
      if(b.type!=='attach'){
        const src=b.type; let sub='link';
        if(src==='file') sub='file'; else if(src==='embed') sub='video'; else if(src==='audio') sub='audio';
        b.type='attach'; b.sub=sub; b.url=b.url||''; b.title=b.title||'';
      }
    }
    else if(/^wg/.test(k)&&typeof wgShape==='function'&&wgShape(k,b)){}   // гроші папки (48-widgets.js)
    else if(k==='board'){ b.type='board'; b.children=Array.isArray(b.children)?b.children:[]; }
    else{b.type=k;}
    return b;
  }

  try{
    window.Blocks={
      list: ()=> BLOCKS.slice(),
      get:  (k)=> blkDef(k),
      // назва й підпис мовою інтерфейсу: {n, d}
      name: (k)=>{ const b=blkDef(k); if(!b) return null; const p=b[blkLang()]||b.uk; return {n:p[0], d:p[1]}; },
      old:  (k)=> Object.prototype.hasOwnProperty.call(BLOCKS_OLD,String(k||''))?Object.assign({k:String(k)},BLOCKS_OLD[k]):null,
      // майстерня: склад блоку (див. вище); inBoard — блок з даними, лягає в дошку віджетів
      make: (k,b,ctx)=> blkMake(k,b,ctx),
      inBoard: (k)=> blkInBoard(k)
    };
  }catch(_){}
