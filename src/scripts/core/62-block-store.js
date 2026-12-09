  /* ════════ Магазин блоків (62-block-store.js, 18.11.2026) — вітрина «Полиця Pro», будова 3 «без міграції» ════════
     Блоки вже вшиті в застосунок (page-editor/01-palette.js, CATALOG). «Отримати» лише кладе блок у меню «＋ Блок»,
     «Прибрати» — ховає з меню; у папках, де блок уже стоїть, він працює далі (App Store забороняє докачувати код).
     Ключ blocks_got = {v:1, got:[k…], at} — легке налаштування (prefSet: сирий ключ + синк), є у FLOW_KEYS.
     Поки ключа нема — взятими вважаються ВСІ нинішні блоки магазину: це лише рахується, при старті нічого не пишеться.
     Пишеться тільки тапом людини «Отримати»/«Прибрати». Невідомі ключі в got (з новіших версій) не викидаємо.
     Блок із полем since новіше за BS_BASE — «Нове»: у меню нема, поки людина його не візьме. Агент Флоу і шаблони
     створюють блоки як раніше — магазин керує лише меню. Тексти — двома мовами (flowLang). */
  var BS_KEY='blocks_got', BS_BASE='2026-11-18';
  var BS_SPH=[['all','Усе','All'],['ready','Готові папки','Ready folders'],['trk','Трекери','Trackers'],['health','Здоровʼя','Health'],['money','Гроші','Money'],['work','Робота','Work'],['study','Навчання','Study'],['goals','Цілі','Goals'],['home','Дім','Home']];
  /* k → сфери, значок, звʼязок, прев'ю; тексти uk/en: s одне речення, d опис, st три кроки.
     ПРАВИЛО: кожен НОВИЙ запис тут — з since:'РРРР-ММ-ДД' пізніше за BS_BASE. Без since блок у людей, що вже
     тапали «Отримати/Прибрати», мовчки зник би з меню (у їхньому збереженому списку його нема). */
  var BS_ITEMS={
    countdown:{sp:['goals','health','home'],ic:'⏳',pv:'cd',ln:['Сам по собі','Standalone'],
      uk:{s:'До дати чи від дати — роки … секунди',d:'Рахує час до події або від неї: Новий рік, відпустка, «скільки не палю». Цифри тікають щосекунди, три стилі: флип 3D, велике число, кільця.',st:['Назви й обери дату (з часом, «щороку»)','Вибери одиниці: роки … секунди','Дивись, як тікає — у документі й у чаті']},
      en:{s:'To a date or since a date — years … seconds',d:'Counts time to an event or since it: New Year, a trip, days without smoking. Digits tick every second, three styles: 3D flip, big number, rings.',st:['Name it and pick a date (time, yearly)','Choose units: years … seconds','Watch it tick — in documents and chats']}},
    dtime:{sp:['work','study'],ic:'⏱',pv:'time',ln:['Планер','Planner'],
      uk:{s:'День, справи чи місяць папки з Планера',d:'Один блок, три вигляди: «Час» — смуга дня з рискою «зараз», «Справи» — що зробити сьогодні з галочками, «Місяць» — календар справ папки. Вигляд перемикається в налаштуваннях віджета.',st:['Додай у папку','«＋ блок» прямо з віджета','Тиждень — стовпчики по днях']},
      en:{s:'Day, tasks or month of this folder from the Planner',d:'One block, three looks: “Time” — a day strip with a “now” line, “Tasks” — today’s checklist, “Month” — a calendar of the folder’s plan. Switch the look in the widget settings.',st:['Add it to a folder','“+ block” right from the widget','Week view — bars by day']}},
    dmission:{sp:['goals','work'],ic:'🎯',pv:'mis',ln:['Місія','Mission'],
      uk:{s:'Одна ціль — шість виглядів',d:'Прогрес, звичка, відлік до фінішу, скарбничка, лічильник чи фото-прогрес — той самий блок, вигляд міняється в налаштуваннях віджета. Дані беруться з місії, тап — сторінка місії.',st:['Повʼяжи місію','Відмічай віхи — кільце росте','Наступний крок завжди зверху']},
      en:{s:'One goal — six looks',d:'Progress, habit, countdown to the finish, savings, counter or photo progress — one block, the look changes in the widget settings. Data comes from the mission, tap opens the mission page.',st:['Link a mission','Tick milestones — the ring grows','The next step is always on top']}},
    wgwallet:{sp:['money'],ic:'👛',pv:'wallet',ln:['Гаманець','Wallet'],
      uk:{s:'Одні гроші папки — пʼять виглядів',d:'Баланс, доходи, витрати, гроші місії чи конверти — той самий блок, вигляд міняється в налаштуваннях віджета. «−» і «＋» прямо з віджета.',st:['Додай на сторінку','«−» витрата, «＋» дохід','Кільця — як іде місяць']},
      en:{s:'One folder’s money — five looks',d:'Balance, income, spending, mission money or envelopes — one block, the look changes in the widget settings. “−” and “+” right from the widget.',st:['Add it to a page','“−” expense, “+” income','Rings show the month']}},
    wgwork:{sp:['work','money'],ic:'⏱',pv:'work',ln:['Робота','Work'],since:'2026-11-22',
      uk:{s:'Години й зароблене за місяць',d:'Скільки годин відпрацьовано цього місяця і скільки це грошей за твоєю ставкою. «＋ Години» записує сьогоднішню зміну, тап — календар Роботи і зарплата.',st:['Додай у папку','«＋ Години» — запис на сьогодні','Сума за місяць росте сама']},
      en:{s:'Hours and earnings this month',d:'How many hours you worked this month and what that makes at your rate. “+ Hours” logs today’s shift, a tap opens the Work calendar and salary.',st:['Add it to a folder','“+ Hours” logs today','The month total grows by itself']}},
    wgworkpanel:{sp:['work','money'],ic:'🗓',pv:'workpanel',ln:['Робота','Work'],since:'2026-11-22',
      uk:{s:'Години → зарплата → конверти',d:'Місяць клітинками з годинами за кожен день, зарплата і день виплати, а нижче — як зарплата розкладеться по конвертах. Тап по дню записує години.',st:['Тапни день — впиши години','Зарплата рахується сама','Розклади її по конвертах наперед']},
      en:{s:'Hours → salary → envelopes',d:'The month in cells with hours per day, the salary and payday, and below — how the salary splits into envelopes. Tap a day to log hours.',st:['Tap a day, enter hours','The salary adds up by itself','Split it into envelopes ahead']}},
    wgdebt:{sp:['money'],ic:'⚖️',pv:'debt',ln:['Гаманець','Wallet'],
      uk:{s:'Хто кому винен',d:'Хто кому винен, скільки повернуто, і серія «без нових боргів».',st:['Запиши борг','Повертай частинами','Тримай серію правил']},
      en:{s:'Who owes whom',d:'Who owes whom, what’s been repaid, and your “no new debt” streak.',st:['Record a debt','Repay in parts','Keep the rules streak']}},
    tbl:{sp:['work','study','health'],ic:'▦',pv:'tbl',ln:['Планер (колонка)','Planner (column)'],
      uk:{s:'Колонки, статуси, дати, графік',d:'Колонки: текст, число, галочка, дата, статус. Перемикається на Дошку й Календар, рахує «Разом».',st:['Додай — одразу Назва, Статус, Дата','Статус тапом, дата з календаря','Таблиця · Дошка · Календар']},
      en:{s:'Columns, statuses, dates, chart',d:'Columns: text, number, checkbox, date, status. Switches to Board and Calendar, sums totals.',st:['Add — Name, Status, Date are ready','Status by tap, date from a calendar','Table · Board · Calendar']}},
    weekreview:{sp:['study','work','goals'],ic:'✨',pv:'ai',ln:['AI-напарник','AI companion'],
      uk:{s:'Напарник підсумовує сторінку',d:'Напарник читає записи сторінки і пише короткий підсумок. Оновлюється лише за натисканням.',st:['Додай огляд','Натисни «Оновити»','Читай і дій']},
      en:{s:'Your companion sums up the page',d:'Your companion reads the page and writes a short summary. Refreshes only when you tap.',st:['Add the review','Tap “Refresh”','Read and act']}},
    ai:{sp:['study','work'],ic:'🤖',pv:'ai',ln:['AI-напарник','AI companion'],
      uk:{s:'AI-дія з цією сторінкою',d:'Попроси напарника щось зробити з цією сторінкою: підсумувати, розбити на кроки, переписати.',st:['Додай блок','Напиши, що зробити','Прийми або відкинь результат']},
      en:{s:'An AI action on this page',d:'Ask your companion to do something with this page: summarise, split into steps, rewrite.',st:['Add the block','Say what to do','Accept or discard']}}
  };
  /* Назва й колір блоку — з реєстру (core/22a-blocks.js, етап 3 від 03.12.2026): та сама
     назва в меню «＋ Блок» і тут. Свого n і c у BS_ITEMS нема — сторож check (крок 12) стежить.
     Реєстр виконується раніше (22a < 62); якщо його раптом нема — ключ замість назви, не падаємо. */
  Object.keys(BS_ITEMS).forEach(function(k){
    var b=window.Blocks?window.Blocks.get(k):null, it=BS_ITEMS[k];
    it.c=b?b.c:'#9b8cff'; it.uk.n=b?b.uk[0]:k; it.en.n=b?b.en[0]:k;
  });
  /* dhabit (з 08.12.2026) — вигляд «Цілі папки», у Магазині окремого пункту нема. Але вкладка «Трекери» й сторінка «Цілі папки» показують
     п'ять його малюнків — їм потрібні колір, значок і тип прев'ю, тож тримаємо їх тут (лише для bsPv, у список Магазину не входить) */
  var BS_GHOST={dhabit:{c:'#ff8a4c',ic:'🔥',pv:'hab',uk:{n:'Звичка'},en:{n:'Habit'}}};
  var BS_REL={countdown:['dcount','dmission','dcal'],dcal:['dtime','tbl','countdown'],dtime:['dcal','tbl','dmission'],dtasks:['dtime','dcal','dmission'],dmission:['dhabit','dsave','countdown'],dhabit:['dmission','dcounter','dphoto'],dcount:['countdown','dmission'],dsave:['wgin','dmission','wgenv'],dcounter:['dhabit','tbl','dphoto'],dphoto:['dhabit','dcounter','dmission'],wgin:['wgout','dsave','wgwallet'],wgout:['wgin','wgenv','wgdebt'],wgwallet:['wgin','wgout','wgenv'],wgwork:['wgin','wgwallet','dtime'],wgworkpanel:['wgwork','wgenv','wgwallet'],wgmission:['dsave','dmission','wgin'],wgenv:['wgout','wgdebt','wgwallet'],wgdebt:['wgenv','wgout'],tbl:['dcal','dcounter','weekreview'],weekreview:['tbl','dmission'],ai:['weekreview','tbl']};
  function bsLang(){ try{ return (window.flowLang&&window.flowLang())==='en'?'en':'uk'; }catch(_){ return 'uk'; } }
  function bsT(it){ return it[bsLang()]||it.uk; }
  /* «Ще» (29-more-screen.js) і меню блоків малюються ще ДО цього файлу, а функції в збірці «спливають» раніше за var —
     тож поки BS_ITEMS не присвоєно, усе поводиться як «магазину ще нема»: усе взято, нових 0 */
  function bsReady(){ return typeof BS_ITEMS==='object'&&BS_ITEMS!==null; }
  function bsInStore(k){ return bsReady()&&Object.prototype.hasOwnProperty.call(BS_ITEMS,String(k||'')); }
  function bsIsNew(k){ const it=bsReady()?BS_ITEMS[k]:null; return !!(it&&it.since&&String(it.since)>BS_BASE); }
  // збережений вибір; null — людина ще не тапала (тоді все нинішнє взято)
  function bsRaw(){ try{ const v=JSON.parse(localStorage.getItem(BS_KEY)||'null'); return v&&typeof v==='object'&&Array.isArray(v.got)?v:null; }catch(_){ return null; } }
  /* «Планер папки» (dtime) поглинув «Справи» і «Календар» (dtasks, dcal — з 08.12.2026 лише вигляди, з Магазину прибрані):
     хто їх брав, той має й «Планер папки» — інакше такому користувачу нове меню не показало б жодного з трьох (рецензія даних) */
  function bsGot(k){ if(!bsInStore(k)) return true; const r=bsRaw(); if(!r) return !bsIsNew(k); if(r.got.indexOf(k)>=0) return true; if(k==='dtime') return r.got.indexOf('dtasks')>=0||r.got.indexOf('dcal')>=0;
    if(k==='wgwallet') return ['wgin','wgout','wgmission','wgenv'].some(x=>r.got.indexOf(x)>=0);   /* «Гроші папки» поглинули чотири блоки (з 08.12.2026 вони лише вигляди) */
    if(k==='dmission') return ['dhabit','dcount','dsave','dcounter','dphoto'].some(x=>r.got.indexOf(x)>=0);   /* «Ціль папки» поглинула п'ять блоків (з 08.12.2026 вони лише вигляди) */
    return false; }
  function bsNewCount(){ if(!bsReady()) return 0; return Object.keys(BS_ITEMS).filter(k=>bsIsNew(k)&&!bsGot(k)).length; }
  /* «Старі блоки в папках» (09.12.2026, «Ще → Блоки»): ЛИШЕ ЧИТАЄ дошки (boards) і каже, які типи зі старої дошки ще лежать у даних і де.
     Нічого не змінює й не пише. Не рахуємо типи, що в реєстрі стоять «старими», але живі: task (новий сенс), calendar (трекер місії),
     wgmoney (Доходи/Витрати). Оновлюють самі блоки кнопки «Оновити…» на сторінці (02-block-styles.js) — дія людини зі «Скасувати». */
  const BS_OLD_LIVE=['task','calendar','wgmoney'];
  function bsOldScan(){
    const out={};
    const walk=(arr,fk)=>{ (Array.isArray(arr)?arr:[]).forEach(b=>{
      if(!b||typeof b!=='object') return;
      const t=String(b.type||''), d=(window.Blocks&&typeof window.Blocks.old==='function')?window.Blocks.old(t):null;
      if(d&&BS_OLD_LIVE.indexOf(t)<0){ const o=out[t]||(out[t]={k:t,to:d.to||'',n:0,fk:[]}); o.n++; if(o.fk.indexOf(fk)<0) o.fk.push(fk); }
      if(Array.isArray(b.children)) walk(b.children,fk); }); };
    try{ Object.keys(boards||{}).forEach(k=>walk(boards[k],String(k).split('__sp_')[0])); }catch(_){}
    return Object.keys(out).map(k=>out[k]).sort((a,b)=>b.n-a.n);
  }
  function bsOldOpen(){
    const en=bsLang()==='en', L=bsOldScan();
    const nm=k=>{ try{ return (typeof BLOCK_TYPES==='object'&&BLOCK_TYPES[k]&&BLOCK_TYPES[k].title)||k; }catch(_){ return k; } };
    const fn=k=>{ try{ return (folders[k]&&folders[k].name)||k; }catch(_){ return k; } };
    if(!L.length){ flowAlert(en?'No old blocks found in your folders.':'У твоїх папках старих блоків не знайдено.', en?'Old blocks':'Старі блоки'); return; }
    const total=L.reduce((s,x)=>s+x.n,0);
    actionSheet({
      title:en?'Old blocks':'Старі блоки',
      sub:(en?total+' in your folders. Nothing changes on its own — open a block and tap “Upgrade”.':total+' у твоїх папках. Само нічого не змінюється: відкрий блок і тапни «Оновити».'),
      items:L.map(x=>({ ic:'📁', label:nm(x.k)+' · '+x.n,
        sub:(x.to?(en?'can be upgraded':'можна оновити'):(en?'shown as is':'лише показується'))+' — '+x.fk.slice(0,3).map(fn).join(', ')+(x.fk.length>3?'…':''),
        onClick:()=>{ try{ if(folders[x.fk[0]]) goFolder(x.fk[0]); }catch(_){} } })),
      cancel:en?'Close':'Закрити' });
  }
  function bsSet(k,on){
    if(!bsInStore(k)) return;
    if(!bsTrusted()){ bsToast(bsLang()==='en'?'Syncing with the cloud — try again in a moment':'Звіряюсь із хмарою — спробуй за мить'); return false; }
    const r=bsRaw(); let got=r?r.got.filter(x=>typeof x==='string'):Object.keys(BS_ITEMS).filter(x=>!bsIsNew(x));
    got=got.filter(x=>x!==k); if(on) got.push(k);
    try{ prefSet(BS_KEY,JSON.stringify({v:1,got,at:Date.now()})); }catch(_){}
    try{ chHaptic(on?'medium':'select'); }catch(_){}
    bsRedraw();
  }
  // bsGot / bsNewCount / bsOpen — функції верхнього рівня збірки, тож уже доступні як window.* для page-editor і «Ще».
  // НЕ обгортати (window.bsOpen=o=>bsOpen(o)): у глобальній області це той самий запис — вийде безкінечний виклик.
  // значення з хмари прийшло після старту — перемалювати відкриту вітрину
  // на холодному старті сесії ще нема (prefCatchup бачить лише локальне) — доганяємо, коли вона зʼявилась і після звірок
  var bsCatchAt=0;
  function bsCatchup(){ const t=Date.now(); if(t-bsCatchAt<15000) return; bsCatchAt=t; try{ prefCatchup(BS_KEY,()=>bsRedraw()); }catch(_){} }
  bsCatchup();
  try{ document.addEventListener('flowsbready',()=>{ bsCatchAt=0; bsCatchup(); }); document.addEventListener('flowsync',bsCatchup); }catch(_){}
  // поки хмара не звірена (є вхід, а дані ще не довірені) — не пишемо: список цілком затер би вибір з іншого пристрою
  function bsTrusted(){ try{ return typeof window.sbDataTrusted!=='function'||window.sbDataTrusted(); }catch(_){ return true; } }

  /* ── прев'ю з прикладними даними (не дані людини) ── */
  /* вигляди «Трекера цілі» (22.11.2026, 48-widgets.js wdHabLook) — прев'ю з прикладними даними */
  var BS_LOOKS=[['chain','Ланцюг','Chain','Серія днів поспіль','Days in a row'],['path','Шлях','Path','66 днів клітинками, віхи','66 days in cells, milestones'],
    ['grid','Сезон','Season','Сітка тижнів, ритм','Weeks grid, your rhythm'],['plant','Росток','Sprout','Росте з кожним днем','Grows every day'],['ring','Кільце','Ring','Тиждень кільцем, тап — ✓','Week as a ring, tap — ✓']];
  function bsPv(k,sz,lk){
    const it=BS_ITEMS[k]||BS_GHOST[k], t=bsT(it), en=bsLang()==='en', c=it.c, s=sz==='s';
    const h=(a)=>`<span class="bsw-h"><i style="background:${c}"></i>${a||esc(t.n)}</span>`;
    const big=(v,u)=>`<b class="bsw-big">${v}<small>${u||''}</small></b>`, sub=v=>`<small class="bsw-sub">${v}</small>`;
    const bar=p=>`<span class="bsw-bar"><i style="width:${p}%;background:${c}"></i></span>`;
    let x='';
    switch(it.pv){
      case 'cd': x=h()+`<b class="bsw-n">${en?'New Year':'Новий рік'}</b>`+(s?big(44,en?'days':'днів')+sub('02:10:05'):`<span class="bsw-flip">${[['44',en?'days':'дні'],['02',en?'hours':'год'],['10',en?'min':'хв'],['05',en?'sec':'с']].map(u=>`<span><span class="bsw-fd">${u[0].split('').map(d=>`<i>${d}</i>`).join('')}</span><small>${u[1]}</small></span>`).join('')}</span>`); break;
      case 'tasks': x=h()+big(3,en?'tasks':'справи')+(s?sub(en?'Easy run 6 km':'Легкий біг 6 км'):`<span class="bsw-tks"><span class="on"><i style="background:${c}"></i>${en?'Book the hall':'Забронювати зал'}</span><span><i></i>${en?'Easy run 6 km':'Легкий біг 6 км'}</span><span><i></i>${en?'Buy shoes':'Купити кросівки'}</span></span>`); break;
      case 'cal': { let g=''; for(let d=1;d<=30;d++) g+=`<span class="${d===17?'td':d>17?'f':''}">${d}${[3,5,8,13,15,19,21].includes(d)?'<u></u>':''}</span>`;
        x=s?h()+big(17,en?'Nov':'лист')+sub(en?'2 plans · run 18:00':'2 справи · біг 18:00'):h(en?'November':'Листопад')+`<span class="bsw-cal">${g}</span>`; break; }
      case 'time': x=h()+big('2,5',en?'h':'год')+`<span class="bsw-tl"><i style="left:6%;width:12%;background:${c}"></i><i style="left:60%;width:14%;background:${c};opacity:.6"></i><b style="left:48%"></b></span>`+(s?'':sub(en?'18:00 · Easy run 6 km':'18:00 · Легкий біг 6 км')); break;
      case 'mis': x=h()+`<span class="bsw-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="tr"/><circle cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="62 100" style="stroke:${c}"/></svg><b>62%</b></span>`+(s?'':sub(en?'Next: sign up for the race':'Далі: зареєструватись на забіг')); break;
      case 'hab':
        if(lk==='path') x=h()+big(23,'/ 66')+`<span class="bsw-path">${Array.from({length:s?22:44},(_,i)=>`<i style="${i<23?'background:'+c:''}"></i>`).join('')}</span>`;
        else if(lk==='grid'){ let g=''; for(let i=0;i<(s?42:84);i++){ const v=(i*37+11)%10; g+=`<i style="${v>2?'background:'+c+';opacity:'+(v>7?1:v>5?.7:.4):''}"></i>`; }
          x=h()+big('72%',en?'12 weeks':'12 тижнів')+`<span class="bsw-hm${s?' s':''}">${g}</span>`; }
        else if(lk==='plant') x=h()+`<span class="bsw-pl" style="--fc:${c}">${typeof wdPlantSvg==='function'?wdPlantSvg(14):''}<span>${big(14,en?'days':'днів')}${sub(en?'Seedling · bush at 21':'Росток · кущ на 21')}</span></span>`;
        else if(lk==='ring') x=h()+`<span class="bsw-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="tr"/><circle cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="71 100" style="stroke:${c}"/></svg><b>5/7</b></span>`+(s?'':sub(en?'this week · tap the ring':'цього тижня · тап по кільцю'));
        else x=h()+big(12,en?'days':'днів')+`<span class="bsw-d7">${[1,1,1,1,1,0,0].map(o=>`<i style="${o?'background:'+c:''}"></i>`).join('')}</span>`;
        break;
      case 'dcount': x=h()+big(31,en?'days left':'день лишилось')+(s?'':sub(en?'Half marathon · Dec 19':'Півмарафон · 19 грудня')); break;
      case 'save': x=h()+big('8 400',en?'of 12 000 ₴':'з 12 000 ₴')+bar(70)+(s?'':sub(en?'Sneakers · 70%':'Кросівки · 70%')); break;
      case 'cnt': x=h()+`<b class="bsw-n">${en?'Pages in English':'Сторінок англійською'}</b>`+big('214','/ 300')+bar(71); break;
      case 'photo': x=h()+`<span class="bsw-ba"><i style="background:linear-gradient(160deg,#5b4a3a,#2b2420)"></i><i style="background:linear-gradient(160deg,#ffb36b,#c04d8f)"></i></span>`+(s?'':sub(en?'12 photos · 78 days':'12 фото · 78 днів')); break;
      case 'in': x=h()+big('18 500','₴')+bar(74)+sub(en?'target 25 000':'ціль 25 000'); break;
      case 'out': x=h()+big('3 920',en?'of 5 000 ₴':'з 5 000 ₴')+bar(78)+sub(en?'1 080 ₴ left':'лишилось 1 080 ₴'); break;
      case 'wallet': x=h()+big('12 340','₴')+sub(en?'forecast +4 100 by month end':'прогноз +4 100 до кінця місяця'); break;
      case 'work': x=h()+big('14 400','₴')+(s?sub(en?'96 h this month':'96 год за місяць'):`<span class="bsw-d7">${[8,8,6,8,0,0,4].map(v=>`<i style="${v?'background:'+c+';opacity:'+(.35+v/12):''}"></i>`).join('')}</span>`+sub(en?'96 h · payday on the 31st':'96 год · виплата 31-го')); break;
      case 'workpanel': x=h(en?'Hours → salary':'Години → зарплата')+(s?big('96',en?'h':'год')+sub(en?'14 400 ₴ · payday on the 30th':'14 400 ₴ · виплата 30-го'):`<span class="bsw-d7">${[8,8,8,8,0,0,0].map(v=>`<i style="${v?'background:'+c:''}"></i>`).join('')}</span>`+big('14 400','₴')+bar(66)+sub(en?'9 600 into envelopes · 4 800 free':'9 600 у конверти · 4 800 вільно')); break;
      case 'mmoney': x=h()+big('+6 200','₴')+bar(55)+sub(en?'budget 11 000 · prize: trip':'бюджет 11 000 · приз: подорож'); break;
      case 'env': x=h()+big('9 600',en?'₴ in envelopes':'₴ у конвертах')+(s?'':`<span class="bsw-row"><b>${en?'Rent':'Оренда'}</b><span>${en?'Dec 1 · 8 000':'1 груд · 8 000'}</span></span>`); break;
      case 'debt': x=h()+big('−1 200',en?'₴ net':'₴ нетто')+bar(40)+(s?'':sub(en?'🔥 12 days without new debt':'🔥 12 днів без нових боргів')); break;
      case 'tbl': x=s?h()+`<b class="bsw-n">${en?'Workouts':'Тренування'}</b>`+big('44,2','km')+sub(en?'8 rows · 5 done':'8 рядків · 5 готово')
        :h(en?'Workouts':'Тренування')+`<span class="bsw-tbl">${[[en?'Intervals':'Інтервали','17.11','5,2'],[en?'Easy run':'Легкий біг','15.11','7'],[en?'Long run':'Довга','13.11','12']].map(r=>`<span><b>${r[0]}</b><i>${r[1]}</i><em>${r[2]}</em></span>`).join('')}</span>`; break;
      case 'ai': x=h()+`<span class="bsw-ai">${en?'<b>Week:</b> 3 of 4 runs, longest 12 km. Not ticked: “Buy gels”.':'<b>Тиждень:</b> 3 пробіжки з 4, найдовша — 12 км. Не відмічено «Купити гелі».'}</span>`; break;
    }
    return `<div class="bsw bsw-${sz}" aria-hidden="true">${x}</div>`;
  }

  /* ── вітрина ── */
  var bsState={sph:'all',q:'',open:'',look:''};
  function bsBtn(k,big){
    const g=bsGot(k), en=bsLang()==='en';
    return `<button class="bs-get${big?' big':''}${g?' got':''}" data-bsget="${esc(k)}" aria-pressed="${g}">${g?(big?(en?'In menu ✓':'У меню ✓'):'✓'):(en?'Get':'Отримати')}</button>`;
  }
  function bsRow(k){ const it=BS_ITEMS[k], t=bsT(it), en=bsLang()==='en';
    return `<div class="bs-app" role="button" tabindex="0" data-bsopen="${esc(k)}"><span class="bs-ico" style="--c:${it.c}">${it.ic}</span><span class="bs-tx"><b>${esc(t.n)}${bsIsNew(k)?`<span class="bs-new">${en?'NEW':'НОВЕ'}</span>`:''}</b><small>${esc(t.s)}</small></span>${bsBtn(k)}</div>`; }
  function bsHomeHTML(){
    const en=bsLang()==='en', q=bsState.q.trim().toLowerCase(), keys=Object.keys(BS_ITEMS);
    const match=k=>{ const t=bsT(BS_ITEMS[k]); return !q||(t.n+' '+t.s+' '+(BS_ITEMS[k].uk.n)).toLowerCase().includes(q); };
    const sp=bsState.sph, inSp=k=>sp==='all'||BS_ITEMS[k].sp.includes(sp);
    let h=`<div class="bs-chips" role="group">${BS_SPH.map(s=>`<button class="bs-chip${sp===s[0]?' on':''}" data-bssph="${s[0]}">${en?s[2]:s[1]}</button>`).join('')}</div>`;
    if(sp==='trk'&&!q) return h+bsTrkHTML(en);
    if(sp==='ready'&&!q) return h+(typeof rfStoreHTML==='function'?rfStoreHTML(en):'');   // готові папки (68-ready-folders.js)
    if(q||sp!=='all'){ const L=keys.filter(k=>match(k)&&inSp(k));
      return h+(L.length?`<div class="bs-shelf">${L.map(bsRow).join('')}</div>`:`<p class="bs-empty">${en?'Nothing found':'Нічого не знайшлось'}</p>`); }
    // прибрані людиною (не нові) — одразу зверху: сюди веде рядок «Ще N блоків у Магазині» з меню «＋ Блок»
    const off=keys.filter(k=>!bsGot(k)&&!bsIsNew(k));
    if(off.length) h+=`<div class="bs-sh"><b>${en?'Removed from the menu':'Прибрані з меню'}</b></div><div class="bs-shelf">${off.map(bsRow).join('')}</div>`;
    const f=keys.find(k=>bsIsNew(k)&&!bsGot(k))||'countdown', ft=bsT(BS_ITEMS[f]);
    h+=`<button class="bs-feat" data-bsopen="${f}"><span class="bs-eyebrow">${bsIsNew(f)?(en?'New':'Нове'):(en?'Pick of the week':'Вибір тижня')}</span><b>${esc(ft.n)}</b><small>${esc(ft.d)}</small>${bsPv(f,'m')}</button>`;
    [['health',en?'For health':'Для здоровʼя'],['money',en?'Money under control':'Гроші під контролем'],['work',en?'Work & study':'Робота й навчання'],['goals',en?'Goals':'Цілі']].forEach(([s,title])=>{
      const L=keys.filter(k=>BS_ITEMS[k].sp.includes(s)).slice(0,5);
      h+=`<div class="bs-sh"><b>${title}</b><button data-bssph="${s}">${en?'All ›':'Усі ›'}</button></div><div class="bs-shelf">${L.map(bsRow).join('')}</div>`; });
    return h;
  }
  // вкладка «Трекери»: один блок «Ціль папки» і п'ять малюнків звички-трекера (вигляд «Звичка»)
  function bsTrkHTML(en){
    return `<p class="bs-lead">${en?'Link a goal to a folder and mark each day with one tap. One block — six looks (progress, habit, countdown, savings, counter, photo); the habit has five drawings, switch any time.':'Повʼяжи ціль із папкою — і щодня один тап. Один блок — шість виглядів (прогрес, звичка, відлік, скарбничка, лічильник, фото); у звички пʼять малюнків, міняються будь-коли.'}</p>
      <div class="bs-shelf">${bsRow('dmission')}</div>
      <div class="bs-looks">${BS_LOOKS.map(l=>`<button class="bs-look" data-bsopen="dmission" data-bslook="${l[0]}"><span class="bs-lkt"><b>${en?l[2]:l[1]}</b><small>${esc(en?l[4]:l[3])}</small></span>${bsPv('dhabit','s',l[0])}</button>`).join('')}</div>`;
  }
  function bsPageHTML(k){
    const it=BS_ITEMS[k], t=bsT(it), en=bsLang()==='en', g=bsGot(k), sp=BS_SPH.find(s=>s[0]===it.sp[0])||BS_SPH[0];
    const selected=BS_LOOKS.find(l=>l[0]===bsState.look);
    const looks=selected?[selected,...BS_LOOKS.filter(l=>l!==selected)]:BS_LOOKS;
    return `<div class="bs-dh"><span class="bs-ico lg" style="--c:${it.c}">${it.ic}</span><div class="bs-dtx"><h3>${esc(t.n)}</h3><small>${esc(t.s)}</small>
        <div class="bs-acts">${bsBtn(k,true)}${g?`<button class="bs-rm" data-bsrm="${esc(k)}">${en?'Remove from menu':'Прибрати з меню'}</button>`:''}</div></div></div>
      <div class="bs-info"><div><small>${en?'Area':'Сфера'}</small><b>${en?sp[2]:sp[1]}</b></div><div><small>${en?'Linked to':'Звʼязок'}</small><b>${esc(it.ln[en?1:0])}</b></div><div><small>${en?'Sizes':'Розміри'}</small><b>S·M·L</b></div><div><small>${en?'Offline':'Офлайн'}</small><b>✓</b></div></div>
      <div class="bs-sec"><b>${en?'How it looks':'Як виглядає'}</b><small>${en?'Example data':'Приклад, не твої дані'}</small></div>
      <div class="bs-shots">${(k==='dmission'&&bsState.look)?looks.map(l=>`<div class="bs-shot"><small>${en?l[2]:l[1]}</small>${bsPv('dhabit','s',l[0])}</div>`).join('')
        :`<div class="bs-shot"><small>${en?'Small':'Малий'}</small>${bsPv(k,'s')}</div><div class="bs-shot m"><small>${en?'Wide':'Широкий'}</small>${bsPv(k,'m')}</div><div class="bs-shot m"><small>${en?'Large':'Великий'}</small>${bsPv(k,'l')}</div>`}</div>
      <div class="bs-sec"><b>${en?'What it does':'Що робить'}</b></div><p class="bs-desc">${esc(t.d)}</p>
      <div class="bs-sec"><b>${en?'How it works':'Як працює'}</b></div><div class="bs-steps">${t.st.map((s,i)=>`<div><i style="--c:${it.c}">${i+1}</i><span>${esc(s)}</span></div>`).join('')}</div>
      <div class="bs-sec"><b>${en?'Goes well with':'Поєднується з'}</b></div><div class="bs-rel">${(BS_REL[k]||[]).filter(bsInStore).map(r=>`<button data-bsopen="${r}"><span class="bs-ico" style="--c:${BS_ITEMS[r].c}">${BS_ITEMS[r].ic}</span>${esc(bsT(BS_ITEMS[r]).n)}</button>`).join('')}</div>
      <p class="bs-note">${en?'“Get” adds the block to the “+ Block” menu. “Remove” hides it from the menu — where it already stands, it keeps working.':'«Отримати» кладе блок у меню «＋ Блок». «Прибрати» ховає з меню — там, де блок уже стоїть, він працює далі.'}</p>`;
  }
  function bsRedraw(){
    const ov=document.getElementById('bsOv'); if(!ov) return;
    const en=bsLang()==='en', body=ov.querySelector('.bs-body'), y=body.scrollTop;
    const k=bsState.open, page=k&&bsInStore(k);
    ov.querySelector('.bs-title').textContent=page?'':(en?'Block store':'Магазин блоків');
    ov.querySelector('[data-bsback]').textContent=page?(en?'‹ Store':'‹ Магазин'):(en?'‹ Back':'‹ Назад');
    ov.querySelector('.bs-search').hidden=!!page;
    body.innerHTML=page?bsPageHTML(k):bsHomeHTML();
    body.scrollTop=y;
  }
  function bsToast(t){ try{ plToast(t); }catch(_){} }
  function bsOpen(o){
    if(!bsReady()) return;
    o=o||{}; bsState={sph:o.sph||'all',q:'',open:o.k&&bsInStore(o.k)?o.k:'',look:''};
    let ov=document.getElementById('bsOv'); if(ov) ov.remove();
    const en=bsLang()==='en';
    ov=document.createElement('div'); ov.id='bsOv'; ov.className='bs-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('data-i18n-skip','1');
    ov.innerHTML=`<div class="bs-top"><button class="bs-back" data-bsback></button><b class="bs-title"></b><span class="bs-sp"></span><button class="bs-x" data-bsx aria-label="${en?'Close':'Закрити'}">✕</button></div>
      <div class="bs-search"><input type="search" id="bsQ" placeholder="${en?'Blocks, areas, “timer”…':'Блоки, сфери, «таймер»…'}" aria-label="${en?'Search blocks':'Пошук блоків'}"></div>
      <div class="bs-body"></div>`;
    document.body.appendChild(ov);
    const close=()=>{ ov.remove(); };
    ov.addEventListener('click',e=>{
      const t=e.target;
      if(t.closest('[data-bsx]')){ close(); return; }
      if(t.closest('[data-bsback]')){ if(bsState.open){ bsState.open=''; ov.querySelector('.bs-body').scrollTop=0; bsRedraw(); } else close(); return; }
      const g=t.closest('[data-bsget]'); if(g){ e.stopPropagation(); const k=g.dataset.bsget, on=!bsGot(k); if(bsSet(k,on)===false) return; if(on) bsToast(en?'In the “+ Block” menu ✓':'Є в меню «＋ Блок» ✓'); return; }
      const ri=t.closest('[data-rfinst]'); if(ri){ const k=ri.dataset.rfinst; close(); setTimeout(()=>{ try{ rfInstall(k); }catch(err){ console.error('rfInstall',err); } },120); return; }   // готова папка: створити й відкрити
      const rm=t.closest('[data-bsrm]'); if(rm){ if(bsSet(rm.dataset.bsrm,false)===false) return; bsToast(en?'Removed from the menu — still works in folders':'Прибрано з меню — у папках працює далі'); return; }
      const s=t.closest('[data-bssph]'); if(s){ bsState.sph=s.dataset.bssph; bsState.open=''; ov.querySelector('.bs-body').scrollTop=0; bsRedraw(); return; }
      const op=t.closest('[data-bsopen]'); if(op){ bsState.open=op.dataset.bsopen; bsState.look=op.dataset.bslook||''; ov.querySelector('.bs-body').scrollTop=0; bsRedraw(); return; }
    });
    ov.addEventListener('keydown',e=>{ if(e.key==='Escape'){ close(); return; } if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-bsopen]')&&e.target.tagName!=='BUTTON'){ e.preventDefault(); e.target.click(); } });
    ov.querySelector('#bsQ').addEventListener('input',e=>{ bsState.q=e.target.value.slice(0,60); bsRedraw(); });
    bsRedraw();
    setTimeout(()=>{ try{ ov.querySelector('[data-bsback]').focus(); }catch(_){} },30);
  }
