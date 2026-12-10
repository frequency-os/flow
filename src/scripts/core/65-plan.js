  /* ═══════════ «План» (65-plan.js, 19.11.2026) ═══════════
     Новий екран планування замість старого Планера. Зверху період День · Тиждень · Місяць · Рік,
     на Дні — вигляд Головне · Години · Квадрат, внизу — поле Флоу. Вибраний дизайн «Два ряди»,
     світла тема — «Ранкове скло», темна — «Нічне скло» (42-plan.css).
     ДАНІ НЕ НОВІ: усе читається з plData() (10-planner.js) — tasks, blocksByDay, matrix.
     Нові необовʼязкові поля: star (у Головному), q (клітинка квадрата 1–4), folder у справ без часу.
     Нема поля — означає «не вибрано», тож старі записи працюють без міграції. Пишемо лише після дії людини. */
  const PN_TXT={
    uk:{now:'Зараз',nowDone:'Зроблено',nowStart:'Почати',nowMin:'хв',nowRest:'Ще головне сьогодні',nowOf:(d,n)=>d+' з '+n+' зроблено',
      nowRun:'Іде таймер',nowOpen:'Відкрити Фокус',nowWait:'Дані ще звіряються — спробуй за хвилину',nowStar:'Познач ☆ до трьох головних справ дня — у «Головне».',nowAll:'На сьогодні все зроблено. Можна відпочити або додати справу.',
      nowNone:'На сьогодні справ нема. Додай одну — і вона стане тут головною.',nowPlan:'Решта — у Плані',nowOther:'Цей вигляд — лише для сьогодні.',
      day:'День',week:'Тиждень',month:'Місяць',year:'Рік',main:'Головне',hours:'Години',quad:'Квадрат',
      today:'Сьогодні',top:'Головне сьогодні',topDay:'Головне',rest:'Решта',noTop:'Познач до трьох головних справ — торкнись ☆ біля справи.',
      suggest:'Пропоную',empty:'На цей день справ нема.',add:'Нова справа…',free:'Не розписано',freeNone:'Усе розписано по годинах.',
      tapHour:'Торкнись години, щоб додати справу',q1:'Зараз',q2:'Запланувати',q3:'Делегувати',q4:'Відпустити',
      q1s:'важливо · терміново',q2s:'важливо · не горить',q3s:'терміново · не важливо',q4s:'можна не робити',
      unsorted:'Не розібрано',unsortedHint:'торкнись справи, щоб покласти в квадрат',weekTasks:'Справи тижня',days:'Дні',
      daysHint:'торкнись дня',monthDone:'Зроблено за місяць',yearSoon:'План року',yearSoonTx:'Тут буде все розписано: Точка Б, цілі року і місяці. Робимо окремим кроком.',
      flow:'Скажи напарнику…',flowDay:'Розпиши мені день',flowQuad:'Розклади мої справи по квадратах',flowWeek:'Сплануй мені тиждень',flowMonth:'Що головне цього місяця?',
      starOn:'У головне',starOff:'Прибрати з головного',starMax:'Головних уже три — спершу прибери одну',putQ:'Покласти в квадрат',qNone:'Прибрати з квадрата',
      folder:'Папка',noFolder:'Без папки',toHour:'Поставити на час',details:'Час і деталі',del:'Видалити',deleted:'Справу видалено',
      old:'зі старого квадрата',of:'з',wk:'Тиждень',from:'з',move:'Перенести на інший день',moveQ:'На який день?',
      inbox:'Вхідні',inboxHead:'Розібрати',inboxAll:'Усе розібрано',inboxHint:'Сюди переїжджає все, що не встиг. Кожну справу — кудись: сьогодні, завтра, на дату або відпусти.',
      inboxCap:'Записати думку чи справу…',inboxAdd:'Додати',inboxOld:'Давно · вирішити: робиш чи відпускаєш?',inboxNew:'Свіжі · розбери ввечері',
      inboxBack:'Планер',inboxToday:'Сьогодні',inboxTom:'Завтра',inboxDone:'Зроблено',inboxAllToday:'Усе на сьогодні',inboxMoved:n=>'На сьогодні перенесено: '+n,inboxSkipped:n=>' · не вийшло: '+n,inboxDate:'На дату',inboxDrop:'Відпустити',inboxEmpty:'Вхідні порожні',inboxEmptySub:'Все розібрано. План на сьогодні чистий.',
      inboxNote:'Щоденні звички сюди не потрапляють — пропуск видно в трекері.',inboxNoGoal:'Без цілі',inboxPickGoal:'Ціль ›',inboxGoalQ:'До якої цілі ця справа?',inboxNoGoals:'Ще нема цілей — створи першу в «Моїх цілях».',inboxRel:'Відпущені',inboxRelHint:'Відпущене лежить тут 7 днів — можна повернути.',inboxRestore:'Повернути',inboxRelLeft:n=>n<=0?'сьогодні востаннє':'ще '+n+' '+pluralUk(n,'день','дні','днів'),inboxEmptyIn:'Спершу напиши, що записати',
      inboxAge:n=>n<=0?'сьогодні':n>=pnInboxOld()?n+' '+pluralUk(n,'день','дні','днів')+' — вирішити':n+' '+pluralUk(n,'день','дні','днів')},
    en:{now:'Now',nowDone:'Done',nowStart:'Start',nowMin:'min',nowRest:'Other key tasks today',nowOf:(d,n)=>d+' of '+n+' done',
      nowRun:'Timer running',nowOpen:'Open Focus',nowWait:'Still syncing — try again in a minute',nowStar:'Star up to three key tasks for the day — in Focus.',nowAll:'Everything for today is done. Rest, or add a task.',
      nowNone:'Nothing planned for today. Add one task and it becomes your focus here.',nowPlan:'The rest is in the Plan',nowOther:'This view is for today only.',
      day:'Day',week:'Week',month:'Month',year:'Year',main:'Focus',hours:'Hours',quad:'Matrix',
      today:'Today',top:'Today’s focus',topDay:'Focus',rest:'Everything else',noTop:'Mark up to three key tasks — tap ☆ next to a task.',
      suggest:'Suggested',empty:'Nothing planned for this day.',add:'New task…',free:'Not scheduled',freeNone:'Everything has a time.',
      tapHour:'Tap an hour to add a task',q1:'Do now',q2:'Schedule',q3:'Delegate',q4:'Let go',
      q1s:'important · urgent',q2s:'important · not urgent',q3s:'urgent · not important',q4s:'can skip',
      unsorted:'Not sorted',unsortedHint:'tap a task to place it',weekTasks:'This week',days:'Days',
      daysHint:'tap a day',monthDone:'Done this month',yearSoon:'Year plan',yearSoonTx:'Your point B, yearly goals and months will live here. Coming as a separate step.',
      flow:'Ask your companion…',flowDay:'Plan my day',flowQuad:'Sort my tasks into the matrix',flowWeek:'Plan my week',flowMonth:'What matters most this month?',
      starOn:'Add to focus',starOff:'Remove from focus',starMax:'You already have three — remove one first',putQ:'Put in the matrix',qNone:'Remove from matrix',
      folder:'Folder',noFolder:'No folder',toHour:'Give it a time',details:'Time and details',del:'Delete',deleted:'Task deleted',
      old:'from the old matrix',of:'of',wk:'Week',from:'since',move:'Move to another day',moveQ:'Which day?',
      inbox:'Inbox',inboxHead:'To sort',inboxAll:'All sorted',inboxHint:'Whatever you did not get to lands here. Give each item a place: today, tomorrow, a date, or let it go.',
      inboxCap:'Jot down a thought or a task…',inboxAdd:'Add',inboxOld:'Old · decide: do it or let it go?',inboxNew:'Recent · sort it tonight',
      inboxBack:'Planner',inboxToday:'Today',inboxTom:'Tomorrow',inboxDone:'Done',inboxAllToday:'All to today',inboxMoved:n=>'Moved to today: '+n,inboxSkipped:n=>' · failed: '+n,inboxDate:'Pick date',inboxDrop:'Let go',inboxEmpty:'Inbox is empty',inboxEmptySub:'All sorted. Today’s plan is clear.',
      inboxNote:'Daily habits never land here — a miss shows in the tracker.',inboxNoGoal:'No goal',inboxPickGoal:'Goal ›',inboxGoalQ:'Which goal is this for?',inboxNoGoals:'No goals yet — create one in My goals.',inboxRel:'Let go',inboxRelHint:'Things you let go stay here for 7 days — you can bring them back.',inboxRestore:'Bring back',inboxRelLeft:n=>n<=0?'last day':n+(n===1?' day':' days')+' left',inboxEmptyIn:'Write something first',
      inboxAge:n=>n<=0?'today':n>=pnInboxOld()?n+' days — decide':n+(n===1?' day':' days')}
  };
  const PN_DOW={uk:['Пн','Вт','Ср','Чт','Пт','Сб','Нд'],en:['Mo','Tu','We','Th','Fr','Sa','Su']};
  const PN_DOWL={uk:['Понеділок','Вівторок','Середа','Четвер','Пʼятниця','Субота','Неділя'],en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']};
  const PN_MON={uk:['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'],
    en:['January','February','March','April','May','June','July','August','September','October','November','December']};
  const PN_MONG={uk:['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],en:PN_MON.en};
  const PN_QC={1:'#ff453a',2:'#30c48d',3:'#ff9f0a',4:'#8e8e93'};
  const PN_FC=['#ff6b5a','#34c77b','#f0b429','#5b8def','#c77dff','#2fb6c4','#ff6b9d'];
  const PN_ICO={
    tray:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13l2.2-7.2A2 2 0 0 1 7.1 4.4h9.8a2 2 0 0 1 1.9 1.4L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 13h5l1.3 2.4h5.4L16 13h5"/></svg>',
    star:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    starF:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    grid:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    folder:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 7l2-3h5l2 3h9v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    cal:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    trash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    tick:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3l2.3 2.3 4.7-5"/></svg>',
    spark:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/></svg>',
    mic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
    prev:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>'
  };
  function pnLang(){ try{ return (window.flowLang&&window.flowLang())==='en'?'en':'uk'; }catch(_){ return 'uk'; } }
  function pnT(k){ const L=PN_TXT[pnLang()]; return (L&&L[k]!=null)?L[k]:PN_TXT.uk[k]; }

  // стан екрана — лише цього пристрою (який період і вигляд відкрито), у дані не пишеться
  let pnPer='day', pnView='now', pnDs='', pnYm='';
  try{ const u=JSON.parse(localStorage.getItem('pn_ui')||'{}');
    if(['day','week','month','year'].includes(u.per)) pnPer=u.per;
    // до 06.12.2026 «Зараз» не було: старий збережений вигляд не перебиває нового першого (u.v2 — вибір уже після нього)
    if(['now','main','hours','quad'].includes(u.view)&&u.v2) pnView=u.view; }catch(_){}
  function pnRemember(){ try{ localStorage.setItem('pn_ui',JSON.stringify({per:pnPer==='inbox'?pnBack:pnPer,view:pnView,v2:1})); }catch(_){} }
  /* налаштування «Вхідні» — лише цього пристрою (як pn_ui): показувати кнопку і з якого дня справа «давно» */
  let pnBack='day';   // куди повертає «‹» зі Вхідних
  function pnInboxOn(){ try{ return localStorage.getItem('pn_inbox_on')!=='0'; }catch(_){ return true; } }
  function pnInboxOld(){ try{ const n=parseInt(localStorage.getItem('pn_inbox_old'),10); return [3,7,14].includes(n)?n:7; }catch(_){ return 7; } }

  function pnToday(){ return ymdLocal(); }
  function pnDay(){ return pnDs||pnToday(); }
  function pnAdd(ds,n){ const d=new Date(ds+'T12:00:00'); d.setDate(d.getDate()+n); return ymdLocal(d); }
  function pnMon(ds){ const d=new Date(ds+'T12:00:00'); return pnAdd(ds,-((d.getDay()+6)%7)); }
  function pnDowI(ds){ return (new Date(ds+'T12:00:00').getDay()+6)%7; }
  function pnHM(h){ const m=Math.round((+h||0)*60); return Math.floor(m/60)%24+':'+String(m%60).padStart(2,'0'); }
  function pnEnd(b){ return (typeof plBlockEnd==='function')?plBlockEnd(b):((+b.h||0)+1); }
  // блоки дня лише для читання (без створення порожнього масиву в даних) — для тижня, місяця, року
  function pnRaw(ds){ const p=plData(); const L=p.blocksByDay&&p.blocksByDay[ds]; return Array.isArray(L)?L.filter(Boolean):[]; }

  function pnFolder(k){ try{ return (k&&typeof folders!=='undefined'&&folders[k])?folders[k]:null; }catch(_){ return null; } }
  function pnFolderColor(k){
    const f=pnFolder(k); if(!f) return '';
    if(f.color&&typeof safeColor==='function'){ const c=safeColor(f.color,''); if(c) return c; }
    let h=0; String(k).split('').forEach(ch=>{ h=(h*31+ch.charCodeAt(0))|0; }); return PN_FC[Math.abs(h)%PN_FC.length];
  }

  /* Усі справи дня одним списком: блоки з часом + (лише сьогодні) справи без часу.
     kind 'b' — блок з blocksByDay, 't' — справа з tasks (scope 'day', ще не поставлена на час). */
  /* Етап 3 (19.11.2026): у справи без часу є необовʼязкова дата t.date.
     Нема дати — «на сьогодні», як було (старі справи не чіпаємо). Невиконана з минулого дня
     показується на сьогодні з позначкою «з …» — лише показ, дата в даних лишається. */
  function pnTaskDate(t){ return t&&/^\d{4}-\d{2}-\d{2}$/.test(t.date||'')?t.date:''; }
  function pnTaskOn(t,ds){
    if(!t||t.scope!=='day'||t.slotted) return null;
    const d=pnTaskDate(t), td=pnToday();
    if(d===ds) return {from:''};
    // Вхідні (07.12.2026): справа без дати з inbox:true і прострочена невиконана живуть лише у вкладці «Вхідні»,
    // на «Сьогодні» їх більше не тягнемо (раніше тягнули з міткою «з 4 гру»)
    if(t.inbox&&!d) return null;
    if(ds===td&&!d) return {from:''};
    return null;
  }
  // день, коли справу записали у Вхідні: з її id «t_<мс>_…» (дати в неї нема, а вік рахувати треба)
  function pnInboxDay(t){ const m=/^t_(\d{10,})/.exec(String(t&&t.id||'')); return m?ymdLocal(new Date(+m[1])):pnToday(); }
  function pnItems(ds){
    const p=plData(), out=[];
    plBlocksFor(ds).forEach(b=>{ if(b) out.push({kind:'b',ref:b,id:String(b.id),t:b.t||'',done:!!b.done,folder:b.folder||'',h:+b.h||0,end:pnEnd(b)}); });
    (p.tasks||[]).forEach(t=>{ const on=pnTaskOn(t,ds); if(on) out.push({kind:'t',ref:t,id:String(t.id),t:t.t||'',done:!!t.done,folder:t.folder||'',h:null,prio:+t.p||2,from:on.from}); });
    return out;
  }
  // лише читання (Тиждень, Місяць, Рік): блоки дня без створення масиву + справи з цією датою
  function pnDayRead(ds){
    if(ds===pnToday()) return pnItems(ds);
    const out=pnRaw(ds).map(b=>({done:!!b.done,folder:b.folder||''}));
    (plData().tasks||[]).forEach(t=>{ if(pnTaskOn(t,ds)) out.push({done:!!t.done,folder:t.folder||''}); });
    return out;
  }
  function pnFind(ds,kind,id){ return pnItems(ds).find(x=>x.kind===kind&&x.id===String(id)); }

  function pnChip(it){
    const f=pnFolder(it.folder); if(!f) return '';
    return `<button class="pn-fchip" style="--fc:${pnFolderColor(it.folder)}" data-pnfold="${esc(it.folder)}">${esc(f.name||pnT('folder'))}</button>`;
  }
  function pnCheck(it){ return `<button class="pn-chk" data-pnchk="${it.kind}:${esc(it.id)}" aria-pressed="${it.done}" aria-label="${esc(it.t)}"><i>${PN_ICO.tick}</i></button>`; }
  function pnStarBtn(it){ return `<button class="pn-star${it.ref.star?' on':''}" data-pnstar="${it.kind}:${esc(it.id)}" aria-label="${esc(it.ref.star?pnT('starOff'):pnT('starOn'))}">${it.ref.star?PN_ICO.starF:PN_ICO.star}</button>`; }
  function pnMeta(it){
    const tm=it.h!=null?`<span>${pnHM(it.h)}–${pnHM(Math.min(it.end,24))}</span>`:'';
    const fr=it.from?`<span class="pn-from">${esc(pnT('from'))} ${esc(pnShort(it.from))}</span>`:'';
    // чіп цілі (66-year-planner.js, етап 9): справа з goalId або блок з link.goalId
    let gch=''; try{ gch=typeof ypGoalChip==='function'?ypGoalChip(ypItemGoalId(it)):''; }catch(_){}
    // розмір кроку S/L біля чіпа цілі (66-year-planner.js, 28.11.2026) — лише справи-кроки цілей
    try{ if(gch&&it.kind!=='b'&&it.ref.goalId&&typeof ypSzTag==='function') gch+=ypSzTag(it.ref); }catch(_){}
    const ch=gch+pnChip(it); return (ch||tm||fr)?`<span class="pn-meta">${ch}${tm}${fr}</span>`:'';
  }
  function pnRow(it,big){
    return `<div class="pn-row${big?' pn-big pn-glass':''}${it.done?' done':''}">${pnCheck(it)}
      <div class="pn-tx"><button class="pn-tl" data-pnopen="${it.kind}:${esc(it.id)}"><span class="pn-t">${esc(it.t)}</span></button>${pnMeta(it)}</div>${pnStarBtn(it)}</div>`;
    // назва і мітка папки — дві окремі кнопки: кнопка в кнопці недопустима, браузер виносив мітку з назви в рядок
  }

  /* ─── День ─── */
  function pnMainHTML(ds){
    const all=pnItems(ds).sort((a,b)=>(a.h==null?99:a.h)-(b.h==null?99:b.h));
    if(!all.length) return `<div class="pn-empty pn-glass">${esc(pnT('empty'))}</div>${pnAddHTML(ds)}`;
    const top=all.filter(x=>x.ref.star).slice(0,3);
    let html=`<div class="pn-lbl"><span>${esc(ds===pnToday()?pnT('top'):pnT('topDay'))}</span><span>${top.filter(x=>x.done).length}/${top.length||0}</span></div>`;
    if(top.length) html+=`<div class="pn-hero">${top.map(x=>pnRow(x,true)).join('')}</div>`;
    else {
      const sug=all.filter(x=>!x.done&&x.prio===1).slice(0,3);
      html+=`<div class="pn-hint pn-glass">${esc(pnT('noTop'))}</div>`;
      if(sug.length) html+=`<div class="pn-lbl"><span>${esc(pnT('suggest'))}</span></div><div class="pn-hero">${sug.map(x=>pnRow(x,true)).join('')}</div>`;
    }
    const rest=all.filter(x=>!x.ref.star);
    if(rest.length) html+=`<div class="pn-lbl"><span>${esc(pnT('rest'))}</span><span>${rest.length}</span></div><div class="pn-list pn-glass">${rest.map(x=>pnRow(x,false)).join('')}</div>`;
    return html+pnAddHTML(ds);
  }
  /* ─── «Зараз» у Планері (06.12.2026, варіант А «Одна дія»: полотно JgazY7YsTwzsik55pMy16B) ───
     ОДНА ЛОГІКА з карткою «Зараз» на Огляді (78-now.js, nwHTML) — рішення Ярослава «Б»: обидва місця
     завжди показують ту саму наступну дію і роблять ті самі дії:
       наступна дія — fcCands()[0] «Фокусу» (55-focus.js: блок зараз → далі → пропущені → крок місії),
       розкладу нема — перша невиконана ☆ справа дня; іде таймер «Фокусу» — його справа;
       «Почати · N хв» — fcStart / fcStartTimer (той самий таймер, досвід і серія), «Зроблено» — fcDone
       або Core.run('plan.done') для ☆ справи без часу. Нових даних нема; пише лише тап людини.
     Під карткою — решта ☆ головних дня (до 3), звичайними рядками Плану з галочкою. */
  function pnNowStars(ds){ return pnItems(ds).filter(x=>x.ref.star).slice(0,3); }
  function pnNowPick(ds){
    const run=typeof fcRun==='function'?fcRun():null;
    if(run) return {run};
    let c=null; try{ c=((typeof fcReady!=='function'||fcReady())&&typeof fcCands==='function')?fcCands()[0]||null:null; }catch(_){}
    if(!c){ const s0=pnNowStars(ds).find(x=>!x.done); if(s0) c={kind:'star', s:s0, t:s0.t}; }
    return {c};
  }
  let pnNowC=null;
  function pnNowHTML(ds){
    if(ds!==pnToday()) return `<div class="pn-hint pn-glass">${esc(pnT('nowOther'))}</div>`+pnMainHTML(ds);
    const pk=pnNowPick(ds), c=pk.c||null; pnNowC=c;
    const mainId=c&&c.kind==='block'?String(c.b.id):c&&c.kind==='star'?c.s.id:'';
    const stars=pnNowStars(ds), rest=stars.filter(x=>x.id!==mainId), dur=typeof fcDur!=='undefined'?fcDur:15;
    let html='';
    if(pk.run) html+=`<section class="pn-nx pn-glass" aria-label="${esc(pnT('now'))}">
        <span class="pn-nx-s">◎ ${esc(pnT('nowRun'))}</span>
        <b class="pn-nx-t">${esc(String(pk.run.t||''))}</b>
        <div class="pn-nx-act"><button type="button" class="pn-nx-do" data-pnfocus>${esc(pnT('nowOpen'))}</button></div></section>`;
    else if(c) html+=`<section class="pn-nx pn-glass" aria-label="${esc(pnT('now'))}">
        ${c.kind==='star'?pnMeta(c.s):(c.sub?`<span class="pn-nx-s">${esc(String(c.sub))}</span>`:'')}
        <b class="pn-nx-t">${esc(String(c.t||''))}</b>
        <div class="pn-nx-act">
          <button type="button" class="pn-nx-do" data-pnnowgo>${esc(pnT('nowStart'))} · ${dur} ${esc(pnT('nowMin'))}</button>
          <button type="button" class="pn-nx-later" data-pnnowdone>${esc(pnT('nowDone'))}</button>
        </div></section>`;
    else html+=`<div class="pn-hint pn-glass">${esc(pnItems(ds).some(x=>!x.done)?pnT('nowStar'):pnItems(ds).length?pnT('nowAll'):pnT('nowNone'))}</div>`;
    if(rest.length) html+=`<div class="pn-lbl"><span>${esc(pnT('nowRest'))}</span><span class="pn-sm">${esc(pnT('nowOf')(stars.filter(x=>x.done).length,stars.length))}</span></div>
      <div class="pn-list pn-glass">${rest.map(x=>pnRow(x,false)).join('')}</div>`;
    else if(c&&!stars.length) html+=`<p class="pn-nx-note">${esc(pnT('nowStar'))}</p>`;
    html+=`<button type="button" class="pn-nx-plan" data-pnview="main">${esc(pnT('nowPlan'))}</button>`;
    return html+pnAddHTML(ds);
  }
  function pnNowWait(){ try{ plToast(pnT('nowWait')); }catch(_){} }
  function pnNowGo(){
    const c=pnNowC; if(!c||(typeof fcReady==='function'&&!fcReady())) return pnNowWait();
    try{ if(c.kind==='star'){ const s=c.s;   // ☆ без часу: лише таймер, без нового блоку — як на Огляді (інакше справа задвоїлась би)
        if(s.kind==='b') fcStart({kind:'block', b:s.ref}); else fcStartTimer({id:'task:'+s.id, ds:pnToday(), recur:'', t:String(s.t||'')}); }
      else fcStart(c); }catch(err){ console.error('pnNowGo',err); }
    try{ openFocus(); }catch(_){} pnRender();
  }
  function pnNowDone(){
    const c=pnNowC; if(!c||(typeof fcReady==='function'&&!fcReady())) return pnNowWait();
    if(c.kind==='star'){ window.Core.run('plan.done',{ds:pnToday(), blockId:c.s.id, done:true}).then(()=>pnRender()).catch(()=>{}); return; }
    try{ fcDone(c); }catch(err){ console.error('pnNowDone',err); } pnRender();
  }
  function pnShort(ds){ const d=new Date(ds+'T12:00:00'), L=pnLang(); return L==='en'?PN_MON.en[d.getMonth()].slice(0,3)+' '+d.getDate():d.getDate()+' '+PN_MONG.uk[d.getMonth()].slice(0,4)+'.'; }
  function pnAddHTML(ds){
    return `<div class="pn-add pn-glass"><span>＋</span><input id="pnAddIn" type="text" enterkeyhint="done" maxlength="200" placeholder="${esc(pnT('add'))}" aria-label="${esc(pnT('add'))}"></div>`;
  }
  function pnHoursHTML(ds){
    const p=plData(), its=pnItems(ds), free=its.filter(x=>x.kind==='t'&&!x.done), timed=its.filter(x=>x.kind==='b');
    let S=Math.max(0,Math.min(7,...timed.map(b=>Math.floor(b.h)))), E=Math.min(24,Math.max(22,...timed.map(b=>Math.ceil(b.end))));
    if(p.dayEnd>0&&p.dayEnd<=24&&p.dayEnd>E) E=p.dayEnd;
    const H=48;
    let html=`<div class="pn-lbl"><span>${esc(pnT('free'))}</span><span>${free.length}</span></div>`;
    html+=free.length?`<div class="pn-tray">${free.map(x=>`<button class="pn-glass" style="--fc:${pnFolderColor(x.folder)||'var(--pn-tx3)'}" data-pnopen="t:${esc(x.id)}">${esc(x.t)}</button>`).join('')}</div>`
      :`<div class="pn-note">${esc(pnT('freeNone'))}</div>`;
    let hrs=''; for(let h=S;h<E;h++) hrs+=`<button class="pn-hr" data-pnhour="${h}" aria-label="${pnHM(h)}"><span>${String(h).padStart(2,'0')}</span></button>`;
    /* шкала часу 2в (09.12.2026): «Обʼєднати» — одна скляна рамка з двома рядками (у кожного своя галочка);
       блоки, що перетинаються (зокрема «поруч»), стають смугами поруч, а не лягають один на одного;
       «хто виконує» Claude чи команда — пунктирна рамка й мітка. */
    const whoTag=b=>{ const w=plWho(b.ref); return w?`<em class="pn-who-t">${w==='ai'?'✦ Claude':esc(pnLang()==='en'?'👥 Team':'👥 Команда')}</em>`:''; };
    const units=[], used=new Set();
    timed.forEach(b=>{ if(used.has(b.id)) return; used.add(b.id);
      const m=b.ref.pair?timed.find(x=>x!==b&&!used.has(x.id)&&x.ref.pair===b.ref.pair):null;
      if(m){ used.add(m.id); const two=[b,m].sort((x,y)=>x.h-y.h); units.push({two, h:Math.min(b.h,m.h), end:Math.max(b.end,m.end)}); }
      else units.push({one:b, h:b.h, end:b.end}); });
    units.sort((x,y)=>x.h-y.h||y.end-x.end);
    let cl=[], clEnd=-1;
    const flush=()=>{ const lanes=[]; cl.forEach(u=>{ let i=lanes.findIndex(e=>e<=u.h+1e-9); if(i<0){ i=lanes.length; lanes.push(0); } lanes[i]=u.end; u.ln=i; }); cl.forEach(u=>{ u.nl=lanes.length; }); cl=[]; };
    units.forEach(u=>{ if(cl.length&&u.h>=clEnd-1e-9){ flush(); clEnd=-1; } cl.push(u); clEnd=Math.max(clEnd,u.end); }); flush();
    const blk=units.map(u=>{
      const lane=u.nl>1?' pn-lane':'', pos=`--ln:${u.ln};--nl:${u.nl};`;
      if(u.one){ const b=u.one, c=pnFolderColor(b.folder)||'var(--pn-acc)';
        const top=(b.h-S)*H+2, ht=Math.max(26,(Math.min(b.end,E)-b.h)*H-4);
        return `<div class="pn-blk${b.done?' done':''}${plWho(b.ref)?' pn-who':''}${lane}" style="top:${top}px;height:${ht}px;--fc:${c};${pos}">${pnCheck(b)}<button class="pn-tx" data-pnopen="b:${esc(b.id)}"><span class="pn-t">${esc(b.t)}</span><small>${pnHM(b.h)}–${pnHM(Math.min(b.end,24))}${whoTag(b)}</small></button></div>`; }
      const a0=u.two[0], c=pnFolderColor(a0.folder)||'var(--pn-acc)', top=(u.h-S)*H+2, ht=Math.max(78,(Math.min(u.end,E)-u.h)*H-4);
      return `<div class="pn-blk pn-pair${lane}" style="top:${top}px;height:${ht}px;--fc:${c};${pos}" role="group" aria-label="${esc(pnLang()==='en'?'Together':'Разом')}">`
        +u.two.map((b,i)=>`<div class="pn-prow${b.done?' done':''}">${pnCheck(b)}<button class="pn-tx" data-pnopen="b:${esc(b.id)}"><span class="pn-t">${esc(b.t)}</span><small>${pnHM(b.h)}–${pnHM(Math.min(b.end,24))}${whoTag(b)}${i===0?`<em class="pn-pair-t" aria-hidden="true">${esc(pnLang()==='en'?'together':'разом')}</em>`:''}</small></button></div>`).join('')
        +`</div>`; }).join('');
    let now=''; if(ds===pnToday()){ const d=new Date(), h=d.getHours()+d.getMinutes()/60; if(h>=S&&h<=E) now=`<div class="pn-now" style="top:${(h-S)*H}px"></div>`; }
    return html+`<div class="pn-lbl"><span>${esc(pnT('hours'))}</span><span class="pn-sm">${esc(pnT('tapHour'))}</span></div><div class="pn-tl" style="height:${(E-S)*H}px" data-pnstart="${S}">${hrs}${blk}${now}</div>`;
  }
  function pnQuadHTML(ds){
    const p=plData(), its=pnItems(ds);
    const cells=[1,2,3,4].map(k=>{
      const mine=its.filter(x=>+x.ref.q===k), old=((p.matrix&&p.matrix['q'+k])||[]).filter(Boolean);
      const n=mine.length+old.filter(o=>!o.done).length;
      return `<div class="pn-q pn-glass" style="--qc:${PN_QC[k]}"><h4>${esc(pnT('q'+k))}<i>${n}</i></h4><p>${esc(pnT('q'+k+'s'))}</p>
        ${mine.map(x=>`<button class="pn-it${x.done?' done':''}" data-pnopen="${x.kind}:${esc(x.id)}">${esc(x.t)}</button>`).join('')}
        ${old.map(o=>`<button class="pn-it old${o.done?' done':''}" data-pnmx="q${k}:${esc(o.id)}" title="${esc(pnT('old'))}">${esc(o.t||'')}</button>`).join('')}</div>`;
    }).join('');
    const un=its.filter(x=>!x.done&&!(+x.ref.q>=1&&+x.ref.q<=4));
    return `<div class="pn-quad">${cells}</div>`+(un.length?`<div class="pn-lbl"><span>${esc(pnT('unsorted'))}</span><span>${un.length}</span></div><div class="pn-note">${esc(pnT('unsortedHint'))}</div>
      <div class="pn-list pn-glass">${un.map(x=>pnRow(x,false)).join('')}</div>`:'');
  }

  /* ─── Тиждень · Місяць · Рік ─── */
  /* ─── Тиждень: години й ємність (07.12.2026, крок 2 «одного планера», частина 1 — лише перегляд) ─── */
  let pnWkView='goals', pnWkSel='', pnWkProp=null, pnWkPropMon='', pnWkRev=false;
  function pnWkColor(id){ try{ const g=jnGoalById(id); return g?safeColor(g.color,'#8e8e93'):'#8e8e93'; }catch(_){ return '#8e8e93'; } }
  function pnWkCapHTML(){
    const C=window.Capacity; if(!C) return '';
    const L=pnLang(), en=L==='en', hh=en?' h':' год', st=C.weekStats(pnDay()), td=pnToday();
    if(st.cap===null&&!st.goals.length) return `<button class="pn-cap pn-cap-set" data-pncap>${esc(en?'Set your goal hours ›':'Задай свої години на цілі ›')}</button>`;
    if(pnWkProp&&pnWkPropMon!==st.mon){ pnWkProp=null; }
    const prop=pnWkProp||[], sel=(pnWkSel&&st.days.some(d=>d.ds===pnWkSel))?pnWkSel:(st.days.find(d=>d.today)||st.days[0]).ds;
    const U=14, free=st.cap!==null?Math.max(0,st.cap-st.planned-prop.length):null;
    const chips=`<div class="pn-wk-chips">${free!==null?`<span>${esc(en?'Free ':'Вільно ')}${free}${hh}</span>`:''}<span>${esc(en?'Done ':'Зроблено ')}${st.done}${hh}</span></div>`;
    const seg=`<div class="pn-chips" role="group">${[['goals',en?'By goals':'За цілями'],['hours',en?'By hours':'По годинах']].map(([k,t])=>`<button class="${pnWkView===k?'on':''}" data-pnwkvw="${k}" aria-pressed="${pnWkView===k}">${esc(t)}</button>`).join('')}</div>`;
    let body;
    if(pnWkView==='goals'){
      body=`<div class="pn-wk-cols pn-glass">${st.days.map((d,i)=>{
        const segs=Object.keys(d.byGoal).map(id=>`<i style="height:${d.byGoal[id]*U}px;background:${pnWkColor(id)};opacity:${d.past?.55:1}"></i>`).join('')
          +prop.filter(p=>p.ds===d.ds).map(p=>`<i class="pn-wk-p" style="height:${U}px;background:${pnWkColor(p.goalId)}"></i>`).join('');
        return `<button class="pn-wk-col${d.ds===sel?' sel':''}${d.today?' td':''}" data-pnwkd="${d.ds}" aria-label="${esc(PN_DOW[L][i]+' '+(+d.ds.slice(8))+': '+d.planned+hh)}"><span class="pn-wk-in">${d.norm!=null?`<u style="bottom:${d.norm*U}px"></u>`:''}<span class="pn-wk-st${d.over?' over':''}">${segs}</span></span><b>${PN_DOW[L][i]}</b></button>`; }).join('')}</div>`;
    }else{
      body=`<div class="pn-list pn-glass">${st.days.map((d,i)=>{
        const bl=((plData().blocksByDay||{})[d.ds]||[]).filter(b=>b&&typeof b.h==='number'&&typeof b.endH==='number'&&b.endH>b.h);
        const strip=bl.map(b=>`<i style="left:${Math.max(0,(b.h-8)/14*100)}%;width:${Math.max(2,(b.endH-b.h)/14*100)}%;background:${b.link&&b.link.goalId!=null?pnWkColor(String(b.link.goalId)):'var(--pn-tx3)'};opacity:${(b.done||d.past)?.55:1}"></i>`).join('')
          +prop.filter(p=>p.ds===d.ds).map(p=>`<i class="pn-wk-p" style="left:${Math.max(0,(p.h-8)/14*100)}%;width:${100/14}%;background:${pnWkColor(p.goalId)}"></i>`).join('');
        return `<button class="pn-wk-row${d.ds===sel?' sel':''}${d.today?' td':''}" data-pnwkd="${d.ds}"><span class="pn-dn">${PN_DOW[L][i]}<b>${+d.ds.slice(8)}</b></span><span class="pn-wk-tl">${strip}</span><span class="pn-ct${d.over?' over':''}">${d.planned}${d.norm!=null?'/'+d.norm:''}</span></button>`; }).join('')}</div>`;
    }
    const goalsH=st.goals.length?`<div class="pn-list pn-glass">${st.goals.map(g=>{ const a=g.planned+prop.filter(p=>p.goalId===g.id).length, c=pnWkColor(g.id);
      return `<div class="pn-wk-g"><span class="pn-dot" style="background:${c}"></span><span class="pn-wk-gn">${esc(g.name)}</span><span class="pn-wk-bar"><i style="width:${Math.min(100,a/g.target*100)}%;background:${c}"></i></span><em class="${a>g.target?'over':a>=g.target?'ok':''}">${a}/${g.target}${hh}</em></div>`; }).join('')}</div>`:'';
    const mvs=C.moveSuggest(pnDay());
    const over=st.days.filter(d=>d.over&&d.ds>=td).map(d=>{ const m=mvs.find(x=>x.ds===d.ds);
      return `<div class="pn-wk-over"><span>${esc(pnShort(d.ds)+': '+(en?'overloaded by ':'перевантаження на ')+d.over+hh)}</span>`
        +(m?`<button data-pnwkmv="${esc(m.ds+'|'+m.blockId)}">${esc((en?'Move “':'Перенести «')+m.name.slice(0,26)+(en?'” to ':'» на ')+pnShort(m.toDs)+' '+m.h+':00')}</button>`:'')+`</div>`; }).join('');
    const sd=st.days.find(d=>d.ds===sel);
    const sb=((plData().blocksByDay||{})[sel]||[]).filter(b=>b&&b.link&&b.link.goalId!=null&&b.link.type!=='habit'&&typeof b.h==='number').sort((a,b)=>a.h-b.h);
    const detail=`<div class="pn-list pn-glass"><div class="pn-wk-dh"><b>${esc(pnShort(sel))}</b><span>${sd.planned}${sd.norm!=null?' / '+sd.norm:''}${hh}</span><button data-pngo="${sel}">${esc(en?'Open day ›':'Відкрити день ›')}</button></div>`
      +(sb.length?sb.map(b=>`<div class="pn-wk-b${b.done?' done':''}"><span class="pn-dot" style="background:${pnWkColor(String(b.link.goalId))}"></span><span>${esc(b.t||'')}</span><small>${b.h}:00–${b.endH}:00</small></div>`).join(''):`<div class="pn-wk-b"><small>${esc(en?'No goal blocks this day':'У цей день блоків цілей нема')}</small></div>`)+`</div>`;
    const deficit=st.goals.some(g=>g.planned<g.target);
    const act=prop.length
      ?`<div class="pn-wk-prop pn-glass"><b>${esc(en?'Proposal: +'+prop.length+hh:'Пропозиція: +'+prop.length+hh)}</b><small>${esc(prop.map(p=>pnShort(p.ds)+' '+p.h+':00 · '+p.name).join('  ·  '))}</small><div class="pn-wk-pa"><button class="p" data-pnwkok>${esc(en?'Accept':'Прийняти')}</button><button data-pnwkclose>${esc(en?'Close':'Закрити')}</button></div></div>`
      :(deficit?`<button class="pn-wk-auto" data-pnwkauto>${esc(en?'Plan from goals':'Розписати з цілей')}</button>`:'');
    const rev=`<button class="pn-wk-revb" data-pnwkrev aria-expanded="${pnWkRev}">${esc(pnWkRev?(en?'Hide summary':'Сховати підсумок'):(en?'Week summary':'Підсумок тижня'))}</button>`
      +(pnWkRev?`<div class="pn-wk-rev pn-glass"><b>${esc((en?'Done ':'Зроблено ')+st.done+(en?' of ':' з ')+st.planned+hh)}${st.planned?' · '+Math.round(st.done/st.planned*100)+'%':''}</b>${st.goals.map(g=>`<div class="pn-wk-g"><span class="pn-dot" style="background:${pnWkColor(g.id)}"></span><span class="pn-wk-gn">${esc(g.name)}</span><em>${g.done}/${g.planned}${hh}</em></div>`).join('')}</div>`:'');
    return `<div class="pn-wk">${chips}${seg}${body}${act}${goalsH}${over}${detail}${rev}</div>`;
  }
  function pnWeekHTML(){
    const p=plData(), mon=pnMon(pnDay()), td=pnToday(), L=pnLang();
    let html=pnWkCapHTML();
    const wt=(p.tasks||[]).filter(t=>t&&t.scope==='week'&&!t.slotted);
    if(wt.length) html+=`<div class="pn-lbl"><span>${esc(pnT('weekTasks'))}</span><span>${wt.filter(t=>t.done).length}/${wt.length}</span></div>
      <div class="pn-list pn-glass">${wt.map(t=>{ const it={kind:'w',ref:t,id:String(t.id),t:t.t||'',done:!!t.done,folder:t.folder||'',h:null};
        return `<div class="pn-row${it.done?' done':''}">${pnCheck(it)}<span class="pn-tx"><span class="pn-t">${esc(it.t)}</span>${pnMeta(it)}</span></div>`; }).join('')}</div>`;
    const rows=[0,1,2,3,4,5,6].map(i=>{
      const ds=pnAdd(mon,i), bl=pnDayRead(ds);
      const dn=bl.filter(b=>b.done).length;
      const bars=bl.slice(0,12).map(b=>`<i style="background:${pnFolderColor(b.folder)||'var(--pn-acc)'};opacity:${b.done?1:.4}"></i>`).join('');
      return `<button class="pn-wd${ds===td?' today':''}" data-pngo="${ds}"><span class="pn-dn">${PN_DOW[L][i]}<b>${+ds.slice(8)}</b></span><span class="pn-bars">${bars}</span><span class="pn-ct">${bl.length?dn+'/'+bl.length:'—'}</span></button>`;
    }).join('');
    return html+`<div class="pn-lbl"><span>${esc(pnT('days'))}</span><span class="pn-sm">${esc(pnT('daysHint'))}</span></div><div class="pn-list pn-glass">${rows}</div>`;
  }
  /* Місяць: підсумок годин, перевантажені дні, години за цілями проти бюджету. Лише читання (Capacity.monthStats). */
  function pnMonCapHTML(ym){
    const C=window.Capacity; if(!C) return '';
    const en=pnLang()==='en', hh=en?' h':' год', st=C.monthStats(ym), f1=x=>{ const v=String(Math.round(x*2)/2); return en?v:v.replace('.',','); };
    if(st.cap===null&&!st.goals.length&&!st.planned) return `<button class="pn-cap pn-cap-set" data-pncap>${esc(en?'Set your goal hours ›':'Задай свої години на цілі ›')}</button>`;
    const free=st.cap!==null?Math.max(0,st.cap-st.planned):null;
    const chips=`<div class="pn-wk-chips">${free!==null?`<span>${esc(en?'Free ':'Вільно ')}${f1(free)}${hh}</span>`:''}<span>${esc(en?'Planned ':'Розписано ')}${f1(st.planned)}${hh}</span>${st.overDays?`<span class="pn-mo-over">${esc(en?'Overloaded: ':'Перевантажено: ')}${st.overDays} ${esc(en?(st.overDays===1?'day':'days'):pluralUk(st.overDays,'день','дні','днів'))}</span>`:''}</div>`;
    const rows=st.goals.map(g=>{ const w=g.target?Math.min(100,Math.round(g.planned/g.target*100)):0;
      return `<div class="pn-mo-g"><span class="pn-mo-gn"><i style="background:${pnWkColor(g.id)}"></i>${esc(g.name)}</span><span class="pn-yb"><i style="width:${w}%;background:${pnWkColor(g.id)}"></i></span><small>${f1(g.planned)} / ${f1(g.target)}${hh}</small></div>`; }).join('');
    const legend=`<div class="pn-mo-leg"><span><i class="l1"></i>${esc(en?'room':'є запас')}</span><span><i class="l2"></i>${esc(en?'almost full':'майже повно')}</span><span><i class="l3"></i>${esc(en?'over':'перевантаження')}</span></div>`;
    return chips+(rows?`<div class="pn-glass pn-mo-gl">${rows}</div>`:'')+legend;
  }
  function pnMonthHTML(){
    const ym=pnYm||pnToday().slice(0,7), y=+ym.slice(0,4), m=+ym.slice(5,7), L=pnLang(), td=pnToday();
    const first=ym+'-01', lead=pnDowI(first), days=new Date(y,m,0).getDate();
    let cells='', all=0, done=0; const hm=window.Capacity?window.Capacity.monthStats(ym):null;   // теплова карта: колір дня = години / норма
    for(let i=0;i<lead;i++) cells+='<span></span>';
    for(let d=1;d<=days;d++){
      const ds=ym+'-'+String(d).padStart(2,'0'), bl=pnDayRead(ds);
      all+=bl.length; done+=bl.filter(b=>b.done).length;
      const dots=bl.slice(0,3).map(b=>`<i style="background:${pnFolderColor(b.folder)||'var(--pn-acc)'}"></i>`).join('');
      const hl=hm&&hm.days[d-1]?hm.days[d-1].load:0;
      cells+=`<button class="${ds===td?'td':''}${hl?' l'+hl:''}" data-pngo="${ds}"><span>${d}</span><em>${dots}</em></button>`;
    }
    let goalsH=''; try{ goalsH=typeof ypPlanMonthHTML==='function'?ypPlanMonthHTML(ym):''; }catch(_){}   // віхи й гроші цілей місяця (етап 9)
    return goalsH+pnMonCapHTML(ym)+`<div class="pn-cal pn-glass"><div class="pn-calh">${PN_DOW[L].map(d=>`<span>${d}</span>`).join('')}</div><div class="pn-calg">${cells}</div></div>
      <div class="pn-lbl"><span>${esc(pnT('monthDone'))}</span><span>${done} ${esc(pnT('of'))} ${all}</span></div>
      <div class="pn-bar pn-glass"><i style="width:${all?Math.round(done/all*100):0}%"></i></div>`;
  }
  function pnYearHTML(){
    const p=plData(), y=+(pnYm||pnToday()).slice(0,4), cur=pnToday().slice(0,7), L=pnLang();
    const stat={}, add=(k,done)=>{ stat[k]=stat[k]||[0,0]; if(done) stat[k][0]++; stat[k][1]++; };
    Object.keys(p.blocksByDay||{}).forEach(ds=>{ if(ds.slice(0,4)!==String(y)) return; pnRaw(ds).forEach(b=>add(ds.slice(0,7),!!b.done)); });
    (p.tasks||[]).forEach(t=>{ const d=pnTaskDate(t); if(t&&t.scope==='day'&&!t.slotted&&d.slice(0,4)===String(y)) add(d.slice(0,7),!!t.done); });
    const ys=window.Capacity?window.Capacity.yearStats(y):null, en=L==='en', f1=x=>{ const v=String(Math.round(x*2)/2); return en?v:v.replace('.',','); };
    const tiles=PN_MON[L].map((nm,i)=>{ const k=y+'-'+String(i+1).padStart(2,'0'), s=stat[k]||[0,0], mo=ys?ys.months[i]:null;
      const hrs=mo&&mo.planned>0, pct=hrs&&mo.cap?Math.min(100,Math.round(mo.planned/mo.cap*100)):(s[1]?Math.round(s[0]/s[1]*100):0);
      const lab=hrs?f1(mo.planned)+(en?' h':' год'):(s[1]?s[0]+'/'+s[1]:'');
      return `<button class="pn-glass${k===cur?' on':''}${mo&&mo.overDays?' ov':''}" data-pnym="${k}"><span>${esc(nm.slice(0,3))}</span><span class="pn-yb"><i style="width:${pct}%"></i></span><small>${lab}${mo&&mo.overDays?' ⚠'+mo.overDays:''}</small>${(()=>{ try{ return typeof ypPlanYearMs==='function'?ypPlanYearMs(k):''; }catch(_){ return ''; } })()}</button>`; }).join('');
    // замість заглушки «окремим кроком» — цілі року з «Мого року» (66-year-planner.js, етап 9)
    let foot=''; try{ foot=typeof ypPlanYearFoot==='function'?ypPlanYearFoot():''; }catch(_){}
    // дорожня карта: рядок на ціль, 12 клітинок-місяців; насиченість = години / (бюджет цілі на місяць або найбільший місяць)
    const rm=ys?ys.goals.filter(g=>g.byMonth.some(h=>h>0)||g.weekH>0).map(g=>{ const mx=Math.max(g.weekH?g.weekH*4.35:0,...g.byMonth,1);
      return `<div class="pn-rm-r"><span class="pn-mo-gn"><i style="background:${pnWkColor(g.id)}"></i>${esc(g.name)}</span><div class="pn-rm-c">${g.byMonth.map((h,i)=>`<button data-pnym="${y}-${String(i+1).padStart(2,'0')}" aria-label="${esc(PN_MON[L][i])}: ${f1(h)}" style="--c:${pnWkColor(g.id)};--a:${h>0?Math.max(.18,Math.min(1,h/mx)):0}"></button>`).join('')}</div></div>`; }).join(''):'';
    const road=rm?`<div class="pn-lbl"><span>${esc(en?'Goals by month':'Цілі за місяцями')}</span><span class="pn-sm">${esc(en?'hours':'години')}</span></div><div class="pn-glass pn-rm">${rm}</div>`:'';
    return `<div class="pn-yr">${tiles}</div>`+road+(foot||`<div class="pn-soon pn-glass"><b>${esc(pnT('yearSoon'))}</b>${esc(pnT('yearSoonTx'))}</div>`);
  }

  /* ─── Шапка і каркас ─── */
  function pnRing(ds){
    const its=pnItems(ds), d=its.filter(x=>x.done).length, n=its.length, C=2*Math.PI*16;
    return `<div class="pn-ring" aria-label="${d}/${n}"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/><circle class="pn-ring-v" cx="20" cy="20" r="16" stroke-dasharray="${C}" stroke-dashoffset="${n?C*(1-d/n):C}"/></svg><i>${d}/${n}</i></div>`;
  }
  function pnHead(){
    const L=pnLang(), ds=pnDay();
    if(pnPer==='inbox'){ const n=pnInboxList().length;
      return [pnT('inboxHead'), n?n+' '+(L==='en'?(n===1?'item':'items'):pluralUk(n,'справа','справи','справ')):pnT('inboxAll')]; }
    if(pnPer==='day'){ const d=new Date(ds+'T12:00:00');
      return [ds===pnToday()?pnT('today')+' · '+PN_DOWL[L][pnDowI(ds)]:PN_DOWL[L][pnDowI(ds)], L==='en'?PN_MON.en[d.getMonth()]+' '+d.getDate():d.getDate()+' '+PN_MONG.uk[d.getMonth()]]; }
    if(pnPer==='week'){ const mon=pnMon(ds), sun=pnAdd(mon,6), a=new Date(mon+'T12:00:00'), b=new Date(sun+'T12:00:00');
      const mn=L==='en'?PN_MON.en:PN_MONG.uk;
      return [pnT('wk'), a.getMonth()===b.getMonth()?a.getDate()+'–'+b.getDate()+' '+mn[b.getMonth()]:a.getDate()+' '+mn[a.getMonth()]+' – '+b.getDate()+' '+mn[b.getMonth()]]; }
    const ym=pnYm||pnToday().slice(0,7);
    if(pnPer==='month') return [ym.slice(0,4), PN_MON[L][+ym.slice(5,7)-1]];
    return [pnT('yearSoon'), ym.slice(0,4)];
  }
  /* ─── Вхідні (07.12.2026) ───
     НІЧОГО НЕ ПЕРЕНОСИМО при старті: «Вхідні» = прострочені справи й блоки (їх уже рахує nwOverdue, 78-now.js)
     плюс справи, швидко записані сюди (inbox:true, без дати). Пишемо лише після дії людини, через ядро:
     «Сьогодні/Завтра/На дату» — plan.edit toDs, «Відпустити» — plan.release (архів на 7 днів), «Ціль» — plan.link (усі з «Скасувати»). */
  function pnInboxList(){
    let L=[]; try{ L=(typeof nwOverdue==='function'?nwOverdue():[]).slice(); }catch(e){ console.error('pnInboxList',e); }
    return L.sort((a,b)=>a.ds<b.ds?-1:a.ds>b.ds?1:0);   // найстаріші зверху
  }
  function pnDaysBetween(a,b){ return Math.max(0,Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5)); }
  function pnInboxGoal(x){
    const r=x.ref||{}, gid=x.kind==='b'?(r.link&&r.link.goalId):r.goalId; let g=null;
    try{ g=gid!=null&&gid!==''&&typeof jnGoalById==='function'?jnGoalById(gid):null; }catch(_){}
    const lk=x.kind==='b'&&r.link?r.link:null, locked=!!(lk&&(lk.type==='habit'||lk.type==='fin'||Object.keys(lk).some(k=>k!=='type'&&k!=='goalId'&&k!=='goalName')));   // привʼязка до кроку чи грошей — ціль тут не міняють
    return {has:!!(g&&g.name), locked, name:g&&g.name?String(g.name):pnT('inboxNoGoal'), color:g?safeColor(g.color,'#8e8e93'):'#8e8e93'};
  }
  function pnInboxRow(x){
    const n=pnDaysBetween(x.ds,pnToday()), old=n>=pnInboxOld(), g=pnInboxGoal(x);
    return `<div class="pn-ib pn-glass${old?' old':''}" data-pnibrow="${x.kind}:${esc(x.id)}" data-ds="${esc(x.ds)}">
      <div class="pn-ib-t"><span class="pn-dot" style="background:${g.color}"></span><b>${esc(x.t)}</b><span class="pn-ib-age">${esc(pnT('inboxAge')(n))}</span></div>
      <small class="pn-ib-s">${g.locked?`<span>${esc(g.name)}</span>`:`<button class="pn-ib-gb${g.has?'':' none'}" data-pnib="goal">${esc(g.has?g.name:pnT('inboxPickGoal'))}</button>`} · ${esc(pnT('from'))} ${esc(pnShort(x.ds))}</small>
      <div class="pn-ib-a"><button class="p" data-pnib="today">${esc(pnT('inboxToday'))}</button><button data-pnib="tom">${esc(pnT('inboxTom'))}</button><button data-pnib="date">${esc(pnT('inboxDate'))}</button><button class="ok" data-pnib="done" aria-label="${esc(pnT('inboxDone')+': '+x.t)}">✓</button><button class="x" data-pnib="drop" aria-label="${esc(pnT('inboxDrop')+': '+x.t)}">✕</button></div></div>`;
  }
  /* Відпущені: planner.released, лишаються 7 днів. Показуємо лише свіжі; чистить їх дія plan.release. */
  function pnRelList(){
    let L=[]; try{ L=plData().released; }catch(_){}
    const cut=pnAdd(pnToday(),-7); if(!Array.isArray(L)) return [];
    return L.filter(r=>r&&r.x&&r.x.id!=null&&typeof r.at==='string'&&r.at>=cut).sort((a,b)=>a.at<b.at?1:-1);
  }
  function pnRelHTML(){
    const L=pnRelList(); if(!L.length) return '';
    const td=pnToday();
    return `<details class="pn-rel pn-glass"><summary>${esc(pnT('inboxRel'))} · ${L.length}</summary><p class="pn-rel-h">${esc(pnT('inboxRelHint'))}</p>`+L.map(r=>{
      const left=7-pnDaysBetween(r.at,td);
      return `<div class="pn-rel-r" data-pnrelrow="${esc(String(r.x.id))}"><span class="pn-rel-t"><b>${esc(String(r.x.t||''))}</b><small>${esc(pnT('inboxRelLeft')(left))}</small></span><button data-pnrel>${esc(pnT('inboxRestore'))}</button></div>`; }).join('')+`</details>`;
  }
  function pnInboxLink(row,gid){
    if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
    const [k,id]=pnSplit(row.dataset.pnibrow), ds=row.dataset.ds; void k;
    Promise.resolve(window.Core.run('plan.link',{ds,blockId:id,goalId:gid})).then(()=>{ if(pnPer==='inbox'&&pnIsOpen()) pnRender(); }).catch(()=>{});
  }
  function pnInboxGoalSheet(row){
    const goals=(goalsData.goals||[]).filter(g=>g&&g.name&&(typeof jnStatus!=='function'||jnStatus(g)!=='archive'));
    if(!goals.length){ plToast(pnT('inboxNoGoals')); return; }
    const has=!row.querySelector('.pn-ib-gb.none');
    const items=goals.map(g=>({ic:'target', label:String(g.name), onClick:()=>pnInboxLink(row,String(g.id||g.name))}));
    if(has) items.push({ic:'x', label:pnT('inboxNoGoal'), onClick:()=>pnInboxLink(row,'')});
    actionSheet({title:pnT('inboxGoalQ'), sub:(row.querySelector('.pn-ib-t b')||{}).textContent||'', items, cancel:pnLang()==='en'?'Cancel':'Скасувати'});
  }
  function pnInboxHTML(){
    const L=pnInboxList(), td=pnToday(), old=L.filter(x=>pnDaysBetween(x.ds,td)>=pnInboxOld()), fresh=L.filter(x=>pnDaysBetween(x.ds,td)<pnInboxOld());
    const cap=`<div class="pn-add pn-glass"><input id="pnIbIn" maxlength="200" placeholder="${esc(pnT('inboxCap'))}" aria-label="${esc(pnT('inboxCap'))}"><button class="pn-ib-go" data-pnibadd>${esc(pnT('inboxAdd'))}</button></div>`;
    let list=L.length>1?`<button class="pn-ib-all" data-pnibtoday>↷ ${esc(pnT('inboxAllToday'))} · ${L.length}</button>`:'';
    if(old.length) list+=`<div class="pn-ib-g old">${esc(pnT('inboxOld'))}</div>`+old.map(pnInboxRow).join('');
    if(fresh.length) list+=`<div class="pn-ib-g">${esc(pnT('inboxNew'))}</div>`+fresh.map(pnInboxRow).join('');
    if(!L.length) list=`<div class="pn-empty pn-glass pn-ib-empty"><b>${esc(pnT('inboxEmpty'))}</b><span>${esc(pnT('inboxEmptySub'))}</span></div>`;
    return `<p class="pn-hint pn-ib-hint">${esc(pnT('inboxHint'))}</p>${cap}<div class="pn-ib-list">${list}</div>${pnRelHTML()}<p class="pn-ib-note">${esc(pnT('inboxNote'))}</p>`;
  }
  function pnInboxAdd(v){
    v=String(v||'').trim().slice(0,200);
    if(!v){ const i=document.getElementById('pnIbIn'); if(i){ i.placeholder=pnT('inboxEmptyIn'); try{ i.focus({preventScroll:true}); }catch(_){} } return; }
    const p=plData();
    p.tasks.push({id:'t_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),scope:'day',t:v,c:'val',p:2,tag:'',done:false,open:false,subs:[],inbox:true});
    pnSave(); pnRender(); try{ if(typeof nwRender==='function') nwRender(); }catch(_){}
    const i=document.getElementById('pnIbIn'); if(i) try{ i.focus({preventScroll:true}); }catch(_){}
  }
  function pnInboxAct(act,row,toDs){
    if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
    const [k,id]=pnSplit(row.dataset.pnibrow), ds=row.dataset.ds; void k;
    const run=act==='drop'?window.Core.run('plan.release',{ds,blockId:id}):act==='done'?window.Core.run('plan.done',{ds,blockId:id,done:true}):window.Core.run('plan.edit',{ds,blockId:id,toDs});
    Promise.resolve(run).then(()=>{ if(pnPer==='inbox'&&pnIsOpen()) pnRender(); }).catch(()=>{});
  }
  function pnStrip(){
    const ds=pnDay(), mon=pnMon(ds), td=pnToday(), L=pnLang();
    return `<div class="pn-strip"><button class="pn-nav" data-pnstep="-7" aria-label="‹">${PN_ICO.prev}</button>${[0,1,2,3,4,5,6].map(i=>{ const d=pnAdd(mon,i);
      return `<button class="${d===ds?'on':''}${d===td?' td':''}" data-pngo="${d}">${PN_DOW[L][i]}<b>${+d.slice(8)}</b></button>`; }).join('')}<button class="pn-nav" data-pnstep="7" aria-label="›">${PN_ICO.next}</button></div>`;
  }
  function pnFlowHint(){
    if(pnPer==='week') return pnT('flowWeek'); if(pnPer==='month'||pnPer==='year') return pnT('flowMonth');
    return pnView==='hours'?pnT('flowDay'):pnView==='quad'?pnT('flowQuad'):'';
  }
  /* «Вільно N год на цілі» / «Перевантаження на N год» / посилання задати норму (79-capacity.js) */
  function pnCapLine(ds){
    const C=window.Capacity; if(!C) return '';
    const f=C.free(ds), en=pnLang()==='en';
    if(f===null) return `<button class="pn-cap pn-cap-set" data-pncap>${esc(en?'Set your goal hours ›':'Задай свої години на цілі ›')}</button>`;
    const w=Math.abs(f)+(en?' h':' год');
    return f<0?`<button class="pn-cap pn-cap-over" data-pncap>${esc(en?'Overloaded by '+w:'Перевантаження на '+w)}</button>`
              :`<button class="pn-cap" data-pncap>${esc(en?w+' free for goals':'Вільно '+w+' на цілі')}</button>`;
  }
  function pnRender(){
    const box=document.getElementById('pnBody'); if(!box) return;
    if(pnPer==='inbox'&&!pnInboxOn()) pnPer=pnBack||'day';   // вимкнули в налаштуваннях, поки було відкрито
    const [sm,bg]=pnHead();
    let ibN=0; try{ ibN=pnInboxList().length; }catch(_){}
    const per=['day','week','month','year'].map(k=>`<button class="${pnPer===k?'on':''}" data-pnper="${k}" aria-pressed="${pnPer===k}">${esc(pnT(k))}</button>`).join('');
    const ibBtn=pnInboxOn()?`<button class="pn-ibbtn pn-glass${ibN?' has':''}" data-pnibopen aria-label="${esc(pnT('inbox')+': '+ibN)}">${PN_ICO.tray}<b>${ibN}</b></button>`:'';
    const bar=pnPer==='inbox'
      ?`<div class="pn-tools"><button class="pn-ibback pn-glass" data-pnibclose aria-label="${esc(pnT('inboxBack'))}">${PN_ICO.prev}<span>${esc(pnT('inboxBack'))}</span></button></div>`
      :`<div class="pn-tools"><div class="pn-seg pn-glass" role="group">${per}</div>${ibBtn}</div>`;
    const views=['now','main','hours','quad'].map(k=>`<button class="${pnView===k?'on':''}" data-pnview="${k}" aria-pressed="${pnView===k}">${esc(pnT(k))}</button>`).join('');
    const nav=(pnPer==='month'||pnPer==='year')?`<div class="pn-mnav"><button data-pnmstep="-1" aria-label="‹">${PN_ICO.prev}</button><button data-pnmstep="1" aria-label="›">${PN_ICO.next}</button></div>`:'';
    let body='';
    try{
      if(pnPer==='day') body=pnView==='hours'?pnHoursHTML(pnDay()):pnView==='quad'?pnQuadHTML(pnDay()):pnView==='now'?pnNowHTML(pnDay()):pnMainHTML(pnDay());
      else if(pnPer==='week') body=pnWeekHTML(); else if(pnPer==='month') body=pnMonthHTML(); else if(pnPer==='inbox') body=pnInboxHTML(); else body=pnYearHTML();
    }catch(e){ console.error('pnRender',e); body=''; }
    const hint=pnFlowHint();
    box.innerHTML=`${bar}
      <div class="pn-top"><div><small>${esc(sm)}</small><strong>${esc(bg)}</strong>${pnPer==='day'?pnCapLine(pnDay()):''}</div>${pnPer==='day'?pnRing(pnDay()):nav}</div>
      ${pnPer==='day'?pnStrip()+`<div class="pn-chips" role="group">${views}</div>`:''}
      ${body}<div class="pn-pad"></div>`;
    // поле Флоу живе в body, а не в екрані: у .screen є анімація з transform, і position:fixed рахувався б від екрана
    let fb=document.getElementById('pnFlow');
    if(!fb){ fb=document.createElement('button'); fb.id='pnFlow'; fb.className='pn-flow pn-glass'; fb.type='button'; document.body.appendChild(fb); fb.onclick=pnFlowOpen; }
    fb.innerHTML=`<span class="pn-sp">${PN_ICO.spark}</span><em>${esc(hint?'«'+hint+'»':pnT('flow'))}</em>${PN_ICO.mic}`;
    pnBind(box);
  }

  /* ─── Дії ─── */
  function pnSave(){ try{ saveGoals(); }catch(_){} }
  function pnSplit(v){ const i=String(v).indexOf(':'); return [v.slice(0,i), v.slice(i+1)]; }
  function pnToggleDone(kind,id){
    const ds=pnDay();
    if(kind==='b'){ dyComplete(id,ds); pnRender(); return; }   // блок: та сама логіка, що й у старому Планері (XP, нагадування, звʼязки)
    const t=(plData().tasks||[]).find(x=>x&&String(x.id)===String(id)); if(!t) return;
    t.done=!t.done; pnSave(); pnRender();
  }
  function pnToggleStar(kind,id){
    const it=pnFind(pnDay(),kind,id); if(!it) return;
    if(!it.ref.star){ const n=pnItems(pnDay()).filter(x=>x.ref.star).length; if(n>=3){ try{ plToast(pnT('starMax')); }catch(_){} return; } it.ref.star=true; }
    else delete it.ref.star;
    pnSave(); pnRender();
  }
  function pnFolderSheet(it){
    const keys=(typeof folders!=='undefined')?Object.keys(folders).filter(k=>folders[k]):[];
    const items=[{ic:PN_ICO.folder,label:pnT('noFolder'),onClick:()=>{ it.ref.folder=''; pnSave(); pnRender(); }}]
      .concat(keys.slice(0,40).map(k=>({ic:`<span class="pn-dot" style="background:${pnFolderColor(k)}"></span>`,label:String(folders[k].name||pnT('folder')),primary:it.ref.folder===k,
        onClick:()=>{ it.ref.folder=k; pnSave(); pnRender(); }})));
    actionSheet({title:pnT('folder'),sub:it.t,items});
  }
  function pnQuadSheet(it){
    const items=[1,2,3,4].map(k=>({ic:`<span class="pn-dot" style="background:${PN_QC[k]}"></span>`,label:pnT('q'+k),sub:pnT('q'+k+'s'),primary:+it.ref.q===k,
      onClick:()=>{ it.ref.q=k; pnSave(); pnRender(); }}));
    if(+it.ref.q) items.push({ic:PN_ICO.grid,label:pnT('qNone'),onClick:()=>{ delete it.ref.q; pnSave(); pnRender(); }});
    actionSheet({title:pnT('putQ'),sub:it.t,items});
  }
  function pnOpen(kind,id){
    const ds=pnDay(), it=pnFind(ds,kind,id); if(!it) return;
    const items=[
      {ic:it.ref.star?PN_ICO.starF:PN_ICO.star,label:it.ref.star?pnT('starOff'):pnT('starOn'),onClick:()=>pnToggleStar(kind,id)},
      {ic:PN_ICO.grid,label:pnT('putQ'),sub:+it.ref.q?pnT('q'+it.ref.q):'',onClick:()=>pnQuadSheet(it)},
      {ic:PN_ICO.folder,label:pnT('folder'),sub:(pnFolder(it.folder)||{}).name||pnT('noFolder'),onClick:()=>pnFolderSheet(it)}
    ];
    if(kind==='b') items.push({ic:PN_ICO.clock,label:pnT('details'),onClick:()=>{ try{ dyMenu(it.ref,ds); }catch(e){ console.error('pnOpen',e); } }});
    else {
      if(!it.done) items.push({ic:PN_ICO.cal,label:pnT('move'),sub:pnTaskDate(it.ref)?pnShort(pnTaskDate(it.ref)):pnT('today'),onClick:()=>{
        try{ dyDayPicker(pnT('moveQ'),it.t,ds,pnTaskDate(it.ref)||pnToday(),target=>{ it.ref.date=target; pnSave(); pnRender(); try{ plToast('📅 '+pnShort(target)); }catch(_){} }); }catch(e){ console.error('pnMove',e); } }});
      if(it.ref.goalId&&typeof ypSizeSheet==='function') items.push({ic:`<b class="yp-szic">${ypSz(it.ref).toUpperCase()}</b>`,label:(typeof ypT==='function'?ypT('Розмір','Size'):'Розмір'),sub:ypSzLabel(ypSz(it.ref)),onClick:()=>ypSizeSheet(it.ref,pnRender)});
      if(!it.done) items.push({ic:PN_ICO.clock,label:pnT('toHour'),onClick:()=>{ dyTaskToDay(it.id,ds);
        const b=plBlocksFor(ds).find(x=>x&&String(x.fromTask)===it.id); if(b){ if(it.ref.folder) b.folder=it.ref.folder; if(it.ref.star) b.star=true; if(it.ref.q) b.q=it.ref.q; pnSave(); } pnRender(); }});
      items.push({ic:PN_ICO.trash,label:pnT('del'),danger:true,onClick:()=>{ const p=plData(); p.tasks=(p.tasks||[]).filter(x=>!(x&&String(x.id)===it.id)); pnSave(); pnRender(); try{ plToast(pnT('deleted')); }catch(_){} }});
    }
    actionSheet({title:it.t,sub:it.h!=null?pnHM(it.h)+'–'+pnHM(Math.min(it.end,24)):'',items});
  }
  function pnAddTask(v){
    v=String(v||'').trim().slice(0,200); if(!v) return;
    const p=plData();
    p.tasks.push({id:'t_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),scope:'day',t:v,date:pnDay(),c:'val',p:2,tag:'',done:false,open:false,subs:[]});
    pnSave(); pnRender();
    // фокус одразу, у тому ж обробнику: інакше швидко надруковане зникає, а iPhone ховає клавіатуру
    const i=document.getElementById('pnAddIn'); if(i) try{ i.focus({preventScroll:true}); }catch(_){}
  }
  function pnFlowOpen(){
    try{ flowSpotOpen(); const h=pnFlowHint(); if(h) setTimeout(()=>{ const i=document.getElementById('fsInput'); if(i&&!i.value) i.value=h; },60); }
    catch(e){ console.error('pnFlow',e); }
  }
  function pnBind(c){
    const on=(sel,fn)=>c.querySelectorAll(sel).forEach(el=>el.onclick=e=>{ e.stopPropagation(); fn(el,e); });
    on('[data-pnwkvw]',el=>{ pnWkView=el.dataset.pnwkvw; pnRender(); });
    on('[data-pnwkd]',el=>{ pnWkSel=el.dataset.pnwkd; pnRender(); });
    on('[data-pnwkauto]',()=>{ const C=window.Capacity; const r=C?C.suggest(pnDay()):[];
      if(!r.length){ try{ plToast(pnLang()==='en'?'No free hours left this week':'Для цього тижня вільних годин не лишилось'); }catch(_){} return; }
      pnWkProp=r; pnWkPropMon=C.weekStats(pnDay()).mon; pnRender(); });
    on('[data-pnwkok]',async el=>{ const C=window.Capacity, prop=pnWkProp; if(!C||!prop||!prop.length||el.disabled) return;
      if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
      const key=a=>a.map(x=>x.ds+'|'+x.h+'|'+x.goalId).join(';');
      if(key(C.suggest(pnDay()))!==key(prop)){   // поки пропозиція висіла, години змінились (інший пристрій, інша правка) — показуємо свіжу
        pnWkProp=C.suggest(pnDay()); if(!pnWkProp.length) pnWkProp=null; pnRender();
        try{ plToast(pnLang()==='en'?'The plan changed — check the new proposal':'План змінився — перевір нову пропозицію'); }catch(_){} return; }
      el.disabled=true; const undos=[]; let bad=0, hrs=0;
      for(const x of prop){   // по одному: кожна дія ядра сама перевіряє зайнятий час і свіжі дані
        let r=null; try{ r=await window.Core.run('plan.add',{t:x.name,ds:x.ds,h:x.h,endH:x.endH,goalId:x.goalId},{undo:false,quiet:true,wantUndo:true}); }catch(_){}
        if(r&&r.ok){ hrs+=(x.endH-x.h); if(typeof r.undo==='function') undos.push(r.undo); } else bad++; }
      pnWkProp=null; pnRender();
      const en=pnLang()==='en', n=undos.length;
      if(n&&typeof flowUndoToast==='function') flowUndoToast((en?'Added to the Planner: ':'Додано в План: ')+hrs+(en?' h':' год')+(bad?(en?' · skipped: ':' · не вийшло: ')+bad:''),
        ()=>{ undos.slice().reverse().forEach(f=>{ try{ f(); }catch(_){} }); pnRender(); }, 8000);
      else if(bad){ try{ plToast(en?'Nothing was added':'Нічого не додано'); }catch(_){} } });
    on('[data-pnwkmv]',async el=>{ const C=window.Capacity; if(!C) return; const [ds,bid]=String(el.dataset.pnwkmv).split('|');
      const m=C.moveSuggest(pnDay()).find(x=>x.ds===ds&&x.blockId===bid); if(!m){ pnRender(); return; }
      if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
      try{ await window.Core.run('plan.edit',{ds:m.ds,blockId:m.blockId,toDs:m.toDs,h:m.h,endH:m.endH}); }catch(_){}
      pnRender(); });
    on('[data-pnwkclose]',()=>{ pnWkProp=null; pnRender(); });
    on('[data-pnwkrev]',()=>{ pnWkRev=!pnWkRev; pnRender(); });
    on('[data-pncap]',()=>{ try{ if(window.openCapacitySheet) window.openCapacitySheet(); }catch(e){ console.error('pncap',e); } });
    on('[data-pnibopen]',()=>{ if(pnPer!=='inbox') pnBack=pnPer; pnPer='inbox'; pnRender(); pnTop(); });
    on('[data-pnibclose]',()=>{ pnPer=pnBack||'day'; pnRender(); pnTop(); });
    on('[data-pnper]',el=>{ pnPer=el.dataset.pnper; if(pnPer==='month'||pnPer==='year') pnYm=pnDay().slice(0,7); pnRemember(); pnRender(); pnTop(); });
    on('[data-pnib]',el=>{ const row=el.closest('[data-pnibrow]'); if(!row) return; const a=el.dataset.pnib;
      if(a==='today') pnInboxAct('edit',row,pnToday());
      else if(a==='tom') pnInboxAct('edit',row,pnAdd(pnToday(),1));
      else if(a==='drop') pnInboxAct('drop',row);
      else if(a==='done') pnInboxAct('done',row);
      else if(a==='goal') pnInboxGoalSheet(row);
      else { const t=(row.querySelector('.pn-ib-t b')||{}).textContent||'';
        try{ dyDayPicker(pnT('moveQ'),t,pnToday(),pnToday(),target=>pnInboxAct('edit',row,target)); }catch(e){ console.error('pnIbDate',e); } } });
    on('[data-pnibtoday]',async el=>{ if(el.disabled) return; if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
      el.disabled=true; let ok=0, bad=0, why='';
      for(const row of [...c.querySelectorAll('[data-pnibrow]')]){   // по одному: кожна дія ядра перевіряє свіжі дані
        const [,id]=pnSplit(row.dataset.pnibrow); let r=null;
        try{ r=await window.Core.run('plan.edit',{ds:row.dataset.ds,blockId:id,toDs:pnToday()},{undo:false,quiet:true}); }catch(_){}
        if(r&&r.ok) ok++; else { bad++; if(!why&&r&&r.why) why=String(r.why); } }
      // перша причина відмови (напр. «вже є така сама — не дублюю», аудит 09.12 п.1.4), а не лише число
      try{ plToast(pnT('inboxMoved')(ok)+(bad?pnT('inboxSkipped')(bad)+(why?' — '+why:''):'')); }catch(_){}
      pnRender(); });
    on('[data-pnrel]',el=>{ const row=el.closest('[data-pnrelrow]'); if(!row) return; if(!window.Core||(typeof nwReady==='function'&&!nwReady())){ pnNowWait(); return; }
      Promise.resolve(window.Core.run('plan.unrelease',{blockId:row.dataset.pnrelrow})).then(()=>{ if(pnPer==='inbox'&&pnIsOpen()) pnRender(); }).catch(()=>{}); });
    on('[data-pnibadd]',()=>{ const i=document.getElementById('pnIbIn'); pnInboxAdd(i?i.value:''); });
    { const i=c.querySelector('#pnIbIn'); if(i) i.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); pnInboxAdd(i.value); } }); }
    on('[data-pnview]',el=>{ pnView=el.dataset.pnview; pnRemember(); pnRender(); pnTop(); });
    on('[data-pngo]',el=>{ const d=el.dataset.pngo; pnDs=d===pnToday()?'':d; pnPer='day'; pnRemember(); pnRender(); });
    on('[data-pnstep]',el=>{ const d=pnAdd(pnDay(),+el.dataset.pnstep); pnDs=d===pnToday()?'':d; pnRender(); });
    on('[data-pnmstep]',el=>{ const ym=pnYm||pnToday().slice(0,7), st=+el.dataset.pnmstep;
      const d=new Date(+ym.slice(0,4), +ym.slice(5,7)-1+(pnPer==='year'?12*st:st), 1); pnYm=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); pnRender(); });
    on('[data-pnym]',el=>{ pnYm=el.dataset.pnym; pnPer='month'; pnRemember(); pnRender(); });
    on('[data-pnchk]',el=>{ const [k,id]=pnSplit(el.dataset.pnchk);
      if(k==='w'){ const t=(plData().tasks||[]).find(x=>x&&String(x.id)===id); if(t){ t.done=!t.done; pnSave(); pnRender(); } return; }
      pnToggleDone(k,id); });
    on('[data-pnnowgo]',()=>pnNowGo());
    on('[data-pnnowdone]',()=>pnNowDone());
    on('[data-pnfocus]',()=>{ try{ openFocus(); }catch(_){} });
    on('[data-pnstar]',el=>{ const [k,id]=pnSplit(el.dataset.pnstar); pnToggleStar(k,id); });
    on('[data-pnopen]',el=>{ const [k,id]=pnSplit(el.dataset.pnopen); pnOpen(k,id); });
    on('[data-pnmx]',el=>{ const [k,id]=pnSplit(el.dataset.pnmx); const p=plData(), m=(p.matrix[k]||[]).find(x=>x&&String(x.id)===id); if(m){ m.done=!m.done; pnSave(); pnRender(); } });
    try{ if(typeof ypPlanBind==='function') ypPlanBind(c,()=>pnRender()); }catch(_){}   // ціль у «Плані» (етап 9)
    on('[data-pnfold]',el=>{ try{ goFolder(el.dataset.pnfold); }catch(e){ console.error('pnFolder',e); } });
    on('[data-pnhour]',el=>{ const q=plData(), old=q.selDate; q.selDate=pnDay(); try{ plBlockSheet(null,+el.dataset.pnhour); } finally{ q.selDate=old; } });
    const a=c.querySelector('#pnAddIn'); if(a) a.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); pnAddTask(a.value); } });
    if(pnPer==='day'&&pnView==='hours'){ const tl=c.querySelector('.pn-tl'); if(tl){ const S=+tl.dataset.pnstart||0, h=new Date().getHours();
      setTimeout(()=>{ try{ const y=tl.getBoundingClientRect().top+document.body.scrollTop+Math.max(0,h-1-S)*48-120; if(pnDay()===pnToday()) document.body.scrollTop=Math.max(0,y); }catch(_){} },0); } }
  }
  function pnTop(){ try{ window.scrollTo(0,0); document.body.scrollTop=0; }catch(_){} }
  function pnIsOpen(){ const s=document.getElementById('scr-plan'); return !!(s&&s.classList.contains('active')); }

  // keepDay=true — відкрити день, вибраний у даних Планера (так ведуть старі входи з Флоу)
  function goPlan(keepDay){ try{
    const p=plData();
    pnDs=(keepDay&&p.selDate&&p.selDate!==pnToday())?p.selDate:'';
    if(pnPer==='inbox') pnPer=pnBack||'day';   // Вхідні відкриває лише кнопка (або goPlanInbox)
    if(keepDay) pnPer='day';
    pnYm=''; pnRender(); show('scr-plan'); pnTop();
  }catch(e){ console.error('goPlan',e); } }
  /* Відкрити Планер на потрібній вкладці й дні. Через нього ведуть старі входи «Журналу» (goJournal у 41-journal.js).
     per: 'day'|'week'|'month'|'year'; ds — день 'YYYY-MM-DD' (для місяця й року — його місяць). */
  function goPlanAt(per,ds){ try{
    const okDs=/^\d{4}-\d{2}-\d{2}$/.test(ds||'');
    pnPer=(per==='week'||per==='month'||per==='year')?per:'day';
    pnDs=(okDs&&ds!==pnToday())?ds:'';
    pnYm=okDs?ds.slice(0,7):'';
    pnRender(); show('scr-plan'); pnTop();
  }catch(e){ console.error('goPlanAt',e); } }
  // дані підтягнулись з хмари — якщо План відкритий, перемальовуємо
  try{ document.addEventListener('flowsync',()=>{ if(pnIsOpen()) pnRender(); }); }catch(_){}
  try{ window.Core&&window.Core.onChange&&window.Core.onChange(()=>{ if(pnIsOpen()) pnRender(); }); }catch(_){}   // «Скасувати» з тосту ядра теж перемальовує План
  /* 19.11.2026: кнопка «Журнал» у нижній панелі й бічному меню стала «Планер» і веде сюди (id лишились navJournal /
     data-dnav="journal" — на них спирається підсвітка в show()). Журнал героя відкривається з віджетів і посилань (goJournal).
     Цей файл іде після 41-journal.js, тож обробник тут перекриває старий. */
  { const nj=document.getElementById('navJournal'); if(nj) nj.onclick=()=>goPlan(); }
  { const dj=document.querySelector('.dsb-i[data-dnav="journal"]'); if(dj) dj.onclick=()=>goPlan(); }
  function goPlanInbox(){ if(!pnInboxOn()){ goPlan(); return; } if(pnPer!=='inbox') pnBack=pnPer; goPlan(); pnPer='inbox'; pnRender(); }
  try{ window.goPlanInbox=goPlanInbox; window.pnInboxOn=pnInboxOn; window.pnInboxOld=pnInboxOld; window.goPlan=goPlan; window.goPlanAt=goPlanAt; window.pnRender=pnRender; window.pnIsOpen=pnIsOpen; }catch(_){}
