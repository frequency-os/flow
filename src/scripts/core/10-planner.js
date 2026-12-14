  /* ============ ПЛАНЕР (День/Тиждень/Місяць/Квартал) ============ */
  const PL_COL={val:'#5b8def',hab:'#34c77b',fin:'#e8843c',skl:'#c77dff',cyan:'#2fb6c4',gold:'#f0b429',rose:'#ff6b9d'};
  const PL_RGB={val:'91,141,239',hab:'52,199,123',fin:'232,132,60',skl:'199,125,255',cyan:'47,182,196',gold:'240,180,41',rose:'255,107,157'};
  const PL_PRIO={1:'#ff5a6a',2:'#f0b429',3:'#5b8def'};
  // ===== Pomodoro фокус-таймер =====
  let plFocusState=null; // {sec, total, timerId, running, label}
  function plFocusToday(){ const p=plData(); if(!p.focus||typeof p.focus!=='object') p.focus={}; const td=plTodayStr();
    if(!p.focus[td]) p.focus[td]={sessions:0, seconds:0}; return p.focus[td]; }
  function plData(){ if(!goalsData.planner) goalsData.planner={scope:'week',tasks:[],blocks:[]};
    const p=goalsData.planner; if(!Array.isArray(p.tasks))p.tasks=[]; if(!p.scope)p.scope='week';
    if(!p.collapsed || typeof p.collapsed!=='object') p.collapsed={inbox:true,sum:true};
    if(!p.matrix || typeof p.matrix!=='object') p.matrix={q1:[],q2:[],q3:[],q4:[]};
    ['q1','q2','q3','q4'].forEach(k=>{ if(!Array.isArray(p.matrix[k])) p.matrix[k]=[]; });
    // міграція: старі плоскі blocks[] → blocksByDay{ 'YYYY-MM-DD':[...] } на сьогодні
    if(!p.blocksByDay || typeof p.blocksByDay!=='object'){ p.blocksByDay={}; }
    if(Array.isArray(p.blocks) && p.blocks.length){
      const td=plTodayStr();
      if(!Array.isArray(p.blocksByDay[td])) p.blocksByDay[td]=[];
      p.blocksByDay[td]=p.blocksByDay[td].concat(p.blocks);
      p.blocks=[]; // спорожнюємо старе поле (лишаємо як [], щоб старий код не падав)
    }
    if(!Array.isArray(p.blocks)) p.blocks=[];
    if(!p.selDate) p.selDate=plTodayStr();
    if(typeof p.dayStart!=='number') p.dayStart=0;
    if(typeof p.dayEnd!=='number') p.dayEnd=24;
    if(!Array.isArray(p.recurring)) p.recurring=[];
    if(!p.recurSkip || typeof p.recurSkip!=='object') p.recurSkip={};
    if(!p.iconStyle) p.iconStyle='5';
    if(!p.calMonth) p.calMonth=plTodayStr().slice(0,7);
    if(!p._blkExpanded || typeof p._blkExpanded!=='object') p._blkExpanded={};
    return p; }
  function plTodayStr(){ return ymdLocal(); }
  // мітки/розрахунки для повторів
  const PL_REPEAT_KEY={daily:'pth.daily', weekdays:'pth.weekdays', weekly:'pth.weekly'};
  const PL_REPEAT_LABEL=new Proxy({}, { get:(t,k)=>PL_REPEAT_KEY[k]?i18n.t(PL_REPEAT_KEY[k]):undefined });   // підпис повтору за мовою
  function plRecurMatchesDay(tpl,ds){
    if(!tpl||!tpl.repeat||!tpl.repeat.type) return false;
    if(tpl.active===false) return false;
    if(ds<tpl.startDate) return false;
    // період місії (41-journal.js): після кінцевої дати блок більше не ставиться
    if(tpl.endDate && ds>tpl.endDate) return false;
    const dow=new Date(ds+'T12:00:00').getDay();
    if(tpl.repeat.type==='daily') return true;
    if(tpl.repeat.type==='weekdays') return dow>=1&&dow<=5;
    if(tpl.repeat.type==='weekly'){ const odow=new Date(tpl.startDate+'T12:00:00').getDay(); return dow===odow; }
    if(tpl.repeat.type==='custom'){ return Array.isArray(tpl.repeat.dows) && tpl.repeat.dows.includes(dow); }
    return false;
  }
  // матеріалізує повторювані шаблони в конкретний день (ідемпотентно)
  function plMaterializeRecurring(ds,list){
    const p=plData();
    if(!p.recurring.length) return;
    const skip=p.recurSkip[ds]||[];
    p.recurring.forEach(tpl=>{
      if(skip.includes(tpl.id)) return;
      if(!plRecurMatchesDay(tpl,ds)) return;
      if(list.some(b=>b.fromRecur===tpl.id)) return;
      list.push({ id:'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), h:tpl.h, endH:tpl.endH, t:tpl.t,
        c:tpl.c, link:tpl.link?Object.assign({},tpl.link):null, tag:tpl.tag, folder:tpl.folder||'', done:false,
        fromRecur:tpl.id, repeatLabel:PL_REPEAT_LABEL[tpl.repeat.type]||'', remindOffset:tpl.remindOffset,
        ...(plWho(tpl)?{who:tpl.who}:{}) });   // «хто виконує» повтору — на кожен його день (шкала часу 2в)
    });
  }
  // блоки конкретного дня
  function plBlocksFor(ds){ const p=plData(); if(!Array.isArray(p.blocksByDay[ds])) p.blocksByDay[ds]=[];
    const list=p.blocksByDay[ds]; plMaterializeRecurring(ds,list); return list; }

  /* ══ Шкала часу, етап 2а (09.12.2026): ОДНЕ правило зайнятості — для ядра (caBusy), шторки блоку й переносу ══
     Блок займає мій час, якщо: не виконаний · виконую я (нема who) · не з тієї самої пари «Обʼєднати» (pair) · не він сам.
     who:'ai'|'team' — «це не мій час» (мітка, нічого не запускає). Повтори з шаблону, ще не записані в день, теж рахуються. */
  function plWho(b){ return b&&(b.who==='ai'||b.who==='team')?b.who:''; }
  function plBusy(ds,h,endH,o){
    o=o||{}; if(plWho(o)) return [];   // нова справа не моя — мого часу не займає
    let L=[]; try{ L=plBlocksDisplay(ds); }catch(_){ L=(plData().blocksByDay||{})[ds]||[]; }
    const self=o.self!=null?String(o.self):'', pair=o.pair?String(o.pair):'';
    return L.filter(b=>b&&!b.done&&!plWho(b)&&(self===''||String(b.id)!==self)&&!(pair&&b.pair===pair)&&h<plBlockEnd(b)&&endH>+b.h);
  }
  /* пара «Обʼєднати» справжня, лише коли в тому самому дні є другий блок з тим самим pair.
     Одинокий pair (партнера видалили, старіша збірка переносила) — нічого не означає: не блокує й не малюється. */
  function plPairMate(ds,b){ if(!b||!b.pair) return null; const L=(plData().blocksByDay||{})[ds]||[];
    return L.find(x=>x&&x!==b&&x.pair===b.pair&&String(x.id)!==String(b.id))||null; }
  // блок змінив час чи день — виходить із «поруч» і з пари (партнер, що лишився сам, теж); для шторки Планера й переносу
  function plUnpair(b,ds){ if(!b) return; delete b.side; if(!b.pair) return; const g=b.pair;
    ((plData().blocksByDay||{})[ds]||[]).forEach(x=>{ if(x&&x.pair===g) delete x.pair; }); delete b.pair; }
  function plNextDs(ds){ const d=new Date(ds+'T12:00:00'); d.setDate(d.getDate()+1); return ymdLocal(d); }
  /* n вільних вікон тієї ж тривалості: крок 15 хв, у годинах розкладу Планера (0–24 = не задано → 08:00–23:00);
     спершу день ds від fromH (сьогодні — не раніше, ніж зараз), потім наступний; вікна не налазять одне на одне */
  function plFreeSlots(ds,dur,fromH,o){
    o=o||{}; const n=o.n||3, p=plData(), td=plTodayStr(), out=[];
    let S=+p.dayStart||0, E=+p.dayEnd||24; if(!(E>S)||(S===0&&E===24)){ S=8; E=23; }
    if(!(dur>0)||dur>E-S) return out;
    for(const d of [ds, plNextDs(ds)]){
      if(d<td) continue;
      let start=d===ds?Math.max(S,+fromH||S):S;
      if(d===td){ const now=new Date(); start=Math.max(start,now.getHours()+now.getMinutes()/60); }
      start=Math.ceil(start*4-1e-9)/4;
      for(let h=start; h+dur<=E+1e-9&&out.length<n; h+=0.25){
        if(!plBusy(d,h,h+dur,{self:o.self}).length){ out.push({ds:d, h, endH:h+dur}); h+=dur-0.25; }
      }
      if(out.length>=n) break;
    }
    return out;
  }

  /* ===== Календар місяця: бюджет годин + сітка днів з закритими (шаблонними) блоками ===== */
  const PL_MONTH_NAMES=i18n.live([],()=>i18n.months('nom'));   // за мовою, переписується при зміні мови
  // клітинки місяця, згруповані по тижнях (Пн-першим) — для табличної сітки
  function plMonthWeeks(ym){
    const [y,m]=ym.split('-').map(Number);
    const first=new Date(y, m-1, 1);
    const daysInMonth=new Date(y, m, 0).getDate();
    let dow=(first.getDay()+6)%7; // Пн=0
    const flat=[]; for(let i=0;i<dow;i++) flat.push(null);
    for(let d=1; d<=daysInMonth; d++) flat.push(y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'));
    while(flat.length%7) flat.push(null);
    const weeks=[]; for(let i=0;i<flat.length;i+=7) weeks.push(flat.slice(i,i+7));
    return weeks;
  }
  // округлення десяткової години до "ГГ:ХХ"
  function plHM(dec){ const h=Math.floor(dec+1e-6); const m=Math.round((dec-h)*60); const hh=(h<10?'0':'')+h; const mm=(m<10?'0':'')+m; return hh+':'+mm; }
  function plHMtoDec(s){ const m=String(s||'').match(/(\d{1,2}):(\d{2})/); if(!m) return null; return (+m[1])+(+m[2])/60; }
  function plDurLabel(fromDec,toDec){ const mins=Math.round((toDec-fromDec)*60); if(mins<60) return mins+' '+i18n.t('pth.min'); const h=Math.floor(mins/60), m=mins%60; return h+' '+i18n.t('pth.h')+(m?' '+m+' '+i18n.t('pth.min'):''); }
  // ===== іконки Планера: 3 перемикні стилі (1 лінія / 3 дуотон / 5 гео) =====
  const PL_ICON_CORE={
    '1':{ // тонка лінія (Feather-style)
      remind:'<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 003.4 0"/>',
      repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
      warn:'<path d="M12 9v4"/><path d="M10.3 3.9L2.5 18a1.5 1.5 0 001.3 2.2h16.4a1.5 1.5 0 001.3-2.2L13.7 3.9a1.5 1.5 0 00-2.6 0z"/><path d="M12 17h.01"/>',
      done:'<polyline points="20 6 9 17 4 12"/>',
      calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      income:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1-3 2.3c0 3 6 1.5 6 4.5 0 1.4-1.3 2.4-3 2.4s-3-1-3-2.4"/>',
      folder:'<path d="M3 7l2-3h5l2 3h9v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>'
    },
    '3':{ // дуотон (контур + акцент)
      remind:'<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><circle cx="12" cy="8" r="2" fill="currentColor" stroke="none"/>',
      repeat:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
      warn:'<path d="M10.3 3.9L2.5 18a1.5 1.5 0 001.3 2.2h16.4a1.5 1.5 0 001.3-2.2L13.7 3.9a1.5 1.5 0 00-2.6 0z"/><path d="M12 10.5v2.8"/><circle cx="12" cy="16.3" r="1.1" fill="currentColor" stroke="none"/>',
      done:'<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.6 2.6L16.3 9"/>',
      calendar:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M3 10h18"/>',
      goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
      income:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/>',
      folder:'<path d="M3 7l2-3h5l2 3h9v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/><path d="M3 7h18"/>'
    },
    '5':{ // мікро-геометрія (поточний)
      remind:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/>',
      repeat:'<path d="M4 12a8 8 0 0113-6"/><path d="M20 12a8 8 0 01-13 6"/><path d="M17 4v2h-2M7 20v-2h2"/>',
      warn:'<path d="M4 18L12 5l8 13z"/><path d="M12 10.5v2.3"/><circle cx="12" cy="15.3" r=".2" fill="currentColor" stroke="currentColor" stroke-width="2"/>',
      done:'<path d="M5 12.5l4.5 4.5L19 7"/>',
      calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
      goal:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
      income:'<path d="M12 4v16M8 8c0-2 2-3 4-3s4 1 4 2.5S14 9 12 9s-4 1-4 2.5S10 14 12 14s4 1 4 3-2 3-4 3"/>',
      folder:'<path d="M3 8l1.5-2.5h5L11 8h10v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/>'
    }
  };
  // іконки, що не залежать від стилю (другорядні, спільні для всіх 3 варіантів)
  const PL_ICONS={
    clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/>',
    inbox:'<path d="M4 5h16v14H4z"/><path d="M4 13h5l1.5 2h3L15 13h5"/>',
    sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2.5"/>',
    trash:'<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
    focus:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2 1.2M10 3h4"/>',
    link:'<path d="M9 15l6-6"/><path d="M8 12l-2.5 2.5a3.5 3.5 0 005 5L13 17"/><path d="M16 12l2.5-2.5a3.5 3.5 0 00-5-5L11 7"/>'
  };
  function plIconStyle(){ const p=plData(); return (p.iconStyle==='1'||p.iconStyle==='3')?p.iconStyle:'5'; }
  // повертає inline-SVG рядок; size — px, cls — додатковий CSS-клас
  function plIco(name,size,cls){
    const core=PL_ICON_CORE[plIconStyle()]||PL_ICON_CORE['5'];
    const body=core[name]||PL_ICONS[name]; if(!body) return '';
    const s=size||12;
    return `<svg class="pl-ico${cls?' '+cls:''}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }

  /* ===== ВКЛАДКА ШЛЯХ: Потік (каскад) + Містки (троси А→Б) ===== */
  // 02.12.2026: було своє правило (рахувало й авто-кроки) — тепер єдине goalPct (41-journal.js)
  function goalPctP(gl){ return goalPct(gl); }
  function renderPath(c){
    const g=goalsData;
    if(g.pathMode!=='flow' && g.pathMode!=='bridge') g.pathMode='flow';
    const seg=`<div class="pth-seg">
      <button class="${g.pathMode==='flow'?'on':''}" data-pmode="flow">${i18n.t('pth.flow')}</button>
      <button class="${g.pathMode==='bridge'?'on':''}" data-pmode="bridge">${i18n.t('pth.bridge')}</button>
    </div>`;
    c.innerHTML = seg + (g.pathMode==='flow' ? pathFlowHtml() : pathBridgeHtml());

    c.querySelectorAll('[data-pmode]').forEach(b=>b.onclick=()=>{ g.pathMode=b.dataset.pmode; saveGoals(); renderGoalsTab(); });
    // розкриття рівнів каскаду
    c.querySelectorAll('[data-flwtog]').forEach(r=>r.onclick=()=>{ r.closest('.flw-lvl').classList.toggle('open'); });
    // тап по А/Б у Містках → редагувати
    c.querySelectorAll('[data-pedit]').forEach(n=>n.onclick=()=>{
      const w=n.dataset.pedit;
      if(w==='a') inputModal({title:i18n.t('pth.aT'), value:g.pointA||'', placeholder:i18n.t('pth.aPh'), onOk:(v)=>{ g.pointA=v; saveGoals(); renderGoalsTab(); }});
      else inputModal({title:i18n.t('pth.bT'), value:g.pointB||'', placeholder:i18n.t('pth.bPh'), onOk:(v)=>{ g.pointB=v; saveGoals(); renderGoalsTab(); }});
    });
    // тап по цілі (в обох режимах) → перейти на вкладку Цілі
    c.querySelectorAll('[data-pgoal]').forEach(el=>el.onclick=()=>{ g.tab='goals'; saveGoals(); renderGoals(); });
    // додати ціль
    const addb=c.querySelector('[data-paddgoal]');
    if(addb) addb.onclick=()=>{ g.tab='goals'; saveGoals(); renderGoals(); setTimeout(()=>{ const nb=document.getElementById('gNewGoal'); if(nb) nb.click(); },80); };
  }

  function pathFlowHtml(){
    const g=goalsData;
    // візія = лист із точки Б (40-year-letter.js); стара місія — поки листа нема
    const LT=ylLetter().text.trim().replace(/\s+/g,' ');
    const visionTxt = LT ? esc(LT.length>140?LT.slice(0,140)+'…':LT) : g.mission&&g.mission.trim()? esc(g.mission) : i18n.t('pth.visionEmpty');
    const aTxt = g.pointA&&g.pointA.trim()? esc(g.pointA) : i18n.t('pth.notSet');
    const bTxt = g.pointB&&g.pointB.trim()? esc(g.pointB) : i18n.t('pth.notSet');
    const goals=g.goals||[];
    const goalsAvg = goals.length? Math.round(goals.reduce((s,x)=>s+goalPctP(x),0)/goals.length):0;
    const doneG = goals.filter(x=>goalPctP(x)>=100).length;

    // рівень А/Б
    const abSub = `<div class="flw-sub"><div class="flw-sub-in">
      <div class="flw-item"><span style="color:var(--owe);font-weight:800">${i18n.t('pth.aL')}</span><span>${aTxt}</span></div>
      <div class="flw-item"><span style="color:var(--owed);font-weight:800">${i18n.t('pth.bL')}</span><span>${bTxt}</span></div>
    </div></div>`;

    // рівень цілей
    const goalsSub = goals.length ? `<div class="flw-sub"><div class="flw-sub-in">${
      goals.map(gl=>{ const p=goalPctP(gl); return `<div class="flw-item ${p>=100?'done':''}" data-pgoal="${esc(gl.id)}"><span class="d"></span><span>${esc(gl.emoji||'🎯')} ${esc(gl.name)} · ${p}%</span></div>`; }).join('')
    }</div></div>` : `<div class="flw-sub"><div class="flw-empty">${i18n.t('pth.noGoals')}</div></div>`;

    // рівень "сьогодні" — денні цілі з усіх goals на сьогодні
    const todayStr=ymdLocal();
    let todayItems=[];
    goals.forEach(gl=>{ const list=(gl.days&&Array.isArray(gl.days[todayStr]))?gl.days[todayStr]:[]; list.forEach(it=>todayItems.push({text:it.text,done:it.done})); });
    const tDone=todayItems.filter(x=>x.done).length;
    const todaySub = todayItems.length ? `<div class="flw-sub"><div class="flw-sub-in">${
      todayItems.map(it=>`<div class="flw-item ${it.done?'done':''}"><span class="d"></span><span>${esc(it.text)}</span></div>`).join('')
    }</div></div>` : `<div class="flw-sub"><div class="flw-empty">${i18n.t('pth.noDayGoals')}</div></div>`;

    return `<div class="flw">
      <div class="flw-lvl">
        <div class="flw-row" data-flwtog><div class="flw-ic l0">🌟</div><div class="flw-tx"><div class="flw-k">${i18n.t('pth.vision')}</div><div class="flw-v">${visionTxt}</div></div><span class="flw-chev">›</span></div>
      </div>
      <div class="flw-lvl">
        <div class="flw-row" data-flwtog><div class="flw-ic l1">🧭</div><div class="flw-tx"><div class="flw-k">${i18n.t('pth.path')}</div><div class="flw-v">${i18n.t('pth.pathSub')}</div></div><span class="flw-chev">›</span></div>
        ${abSub}
      </div>
      <div class="flw-lvl open">
        <div class="flw-row" data-flwtog><div class="flw-ic l2">🎯</div><div class="flw-tx"><div class="flw-k">${i18n.t('pth.yearGoals')}</div><div class="flw-v">${i18n.tp('gl.nGoals',goals.length)} · ${i18n.t('gl.doneN',{n:doneG})}</div></div><span class="flw-meta">${goalsAvg}%</span><span class="flw-chev">›</span></div>
        ${goalsSub}
      </div>
      <div class="flw-lvl">
        <div class="flw-row" data-flwtog><div class="flw-ic l3">📅</div><div class="flw-tx"><div class="flw-k">${i18n.t('lens.today')}</div><div class="flw-v">${i18n.tp('pth.dayGoalsN',todayItems.length)}</div></div><span class="flw-meta">${tDone}/${todayItems.length}</span><span class="flw-chev">›</span></div>
        ${todaySub}
      </div>
    </div>
    <button class="pth-add" data-paddgoal>${i18n.t('gl.newGoal')}</button>`;
  }

  function brdRing(pct){
    const r=15,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(100,pct))/100);
    return `<div class="brd-ring"><svg width="38" height="38" viewBox="0 0 38 38">
      <circle class="rt" cx="19" cy="19" r="15" fill="none" stroke-width="3.5"/>
      <circle class="rf" cx="19" cy="19" r="15" fill="none" stroke-width="3.5" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
      </svg><b>${pct}%</b></div>`;
  }
  function pathBridgeHtml(){
    const g=goalsData;
    const aTxt = g.pointA&&g.pointA.trim()? esc(g.pointA) : i18n.t('pth.tapA');
    const bTxt = g.pointB&&g.pointB.trim()? esc(g.pointB) : i18n.t('pth.tapB');
    const goals=g.goals||[];
    const cables = goals.length ? goals.map(gl=>{
      const p=goalPctP(gl);
      const steps=gl.steps||[]; const sd=steps.filter(s=>s.done).length;
      const meta = steps.length? i18n.t('pth.stepsOf',{a:sd,b:steps.length}) : i18n.t('pth.noSteps');
      return `<div class="brd-cable" data-pgoal="${esc(gl.id)}">
        <div class="brd-cx"><div class="brd-cn">${safeEmoji(gl.emoji,'🎯')} ${esc(gl.name)}</div><div class="brd-cm">${meta}</div></div>
        ${brdRing(p)}
      </div>`;
    }).join('') : `<div class="brd-empty">${i18n.t('pth.noBridges')}</div>`;

    return `<div class="brd">
      <div class="brd-poles">
        <div class="brd-pole a" data-pedit="a"><div class="brd-pl">📍 ${i18n.t('gl.pointA')}</div><div class="brd-pv">${aTxt}</div></div>
        <div class="brd-pole b" data-pedit="b"><div class="brd-pl">🏁 ${i18n.t('gl.pointB')}</div><div class="brd-pv">${bTxt}</div></div>
      </div>
      <div class="brd-span-h">${i18n.t('pth.spanH')}</div>
      ${cables}
    </div>
    <button class="pth-add" data-paddgoal>${i18n.t('pth.newBridge')}</button>`;
  }

  // перемальовує те, що зараз показує справи: «План», Журнал або вкладку Цілей.
  // Старий екран Планера (renderPlanner, #scr-planner) видалено 30.11.2026 — його замінив «План».
  function plRerender(){
    // новий екран «План» (65-plan.js), якщо відкритий
    if(typeof pnIsOpen==='function' && pnIsOpen()){ pnRender(); return; }
    renderGoalsTab();   // сама нічого не робить, якщо вкладки Цілей нема
  }

  // ===== Живий Pomodoro =====
  function plFmtMMSS(s){ const m=Math.floor(s/60), ss=s%60; return (m<10?'0':'')+m+':'+(ss<10?'0':'')+ss; }
  function plStartFocus(){
    if(document.querySelector('.pf-ov')) return;
    const total=25*60;
    plFocusState={ sec:total, total, running:true, timerId:null };
    const ov=document.createElement('div'); ov.className='pf-ov';
    ov.innerHTML=`
      <div class="pf-lab">${plIco('focus',14)} ${i18n.t('pth.focusSess')}</div>
      <div class="pf-ring" id="pfRing" style="--p:0%">
        <div class="pf-time" id="pfTime">25:00</div>
        <div class="pf-sub" id="pfSub">${i18n.t('pth.untilEnd')}</div>
      </div>
      <div class="pf-stats" id="pfStats"></div>
      <div class="pf-btns">
        <button class="pf-btn" id="pfPause">${i18n.t('pth.pause')}</button>
        <button class="pf-btn" id="pfStop">${i18n.t('pth.finish')}</button>
      </div>`;
    document.body.appendChild(ov);
    const tEl=ov.querySelector('#pfTime'), ring=ov.querySelector('#pfRing'),
          sub=ov.querySelector('#pfSub'), stats=ov.querySelector('#pfStats'),
          pauseBtn=ov.querySelector('#pfPause'), stopBtn=ov.querySelector('#pfStop');
    const ft=plFocusToday();
    stats.textContent=i18n.t('pth.todayStats',{n:ft.sessions,m:Math.round(ft.seconds/60)});
    function paint(){
      tEl.textContent=plFmtMMSS(plFocusState.sec);
      ring.style.setProperty('--p', Math.round((plFocusState.total-plFocusState.sec)/plFocusState.total*100)+'%');
    }
    function tick(){
      if(!plFocusState || !plFocusState.running) return;
      plFocusState.sec--;
      if(plFocusState.sec<=0){
        clearInterval(plFocusState.timerId);
        const f=plFocusToday(); f.sessions++; f.seconds+=plFocusState.total; saveGoals();
        try{ window.platform.haptic('heavy'); }catch(_){}
        tEl.textContent='00:00'; ring.style.setProperty('--p','100%'); sub.textContent=i18n.t('pth.sessDone');
        stats.textContent=i18n.t('pth.todayStats',{n:f.sessions,m:Math.round(f.seconds/60)});
        pauseBtn.style.display='none'; stopBtn.textContent=i18n.t('im.ok');
        plFocusState.running=false;
        return;
      }
      paint();
    }
    paint();
    plFocusState.timerId=setInterval(tick,1000);
    pauseBtn.onclick=()=>{
      plFocusState.running=!plFocusState.running;
      pauseBtn.textContent=i18n.t(plFocusState.running?'pth.pause':'pth.resume');
      try{ window.platform.haptic('light'); }catch(_){}
    };
    stopBtn.onclick=()=>{
      if(plFocusState && plFocusState.running && plFocusState.sec<plFocusState.total){
        // зарахувати частковий час
        const f=plFocusToday(); f.seconds+=(plFocusState.total-plFocusState.sec); saveGoals();
      }
      if(plFocusState) clearInterval(plFocusState.timerId);
      plFocusState=null; ov.remove();
      try{ plRerender(); }catch(_){}
    };
  }
