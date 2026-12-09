  /* ════════ «Журнал героя» (41-journal.js): персонаж, ресурси, тиждень і журнал місій ════════
     Екран scr-journal стоїть у нижній панелі на місці «Гроші» (Гаманець — чипом на Огляді).
     Місія = звичайна ціль з goals_data (09-goals.js) з НЕОБОВʼЯЗКОВИМИ полями — старі цілі працюють як є:
       role:'main'|'side'|'wait'   status:'active'|'pause'|'archive'
       from, to — рівень «зараз» і «мета» (текст)
       sched:{dows:[0..6], min, h, start:'YYYY-MM-DD', end:'YYYY-MM-DD'|'', plan:true|false}
       budget:{hWeek, money}   reward:{t, sum}
     Рівні місії — це наявні віхи gl.ms {id, ym, t, done} + необовʼязкова точна дата due:'YYYY-MM-DD'
     (тому вони видні й у «Дорозі року»). Розклад ставить у Планер ОДИН повторюваний шаблон rt_m_<id>
     (link habit → goalId), plCompleteBlock закриває день у трекері цілі.
     Герой — goalsData.hero {name, cls, energy:{ds:0..100}}. Новий ключ сховища не потрібен.
     Усі записи — лише після дії людини (кнопка «Зберегти», вибір у шторці). */

  const JN_COLORS=['#3ec7b4','#c48cff','#6fd39a','#ff7a59','#5b8def','#f0b429','#ff6b9d'];
  const JN_DOW=['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
  const JN_DOW_ORDER=[1,2,3,4,5,6,0];
  const JN_MON=['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
  const JN_CLASSES=['Підприємець','Спортсмен','Студент','Творець','Батьки','Дослідник'];
  const JN_XP_LVL=500;
  let jnShowArchive=false;

  function jnEl(id){ return document.getElementById(id); }
  function jnMoney(n){ return money(n); }
  function jnHm(h){ const m=Math.round((+h||0)*60); return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }
  function jnDateTxt(ds){ if(!/^\d{4}-\d{2}-\d{2}$/.test(ds||'')) return ''; return (+ds.slice(8))+' '+JN_MON[+ds.slice(5,7)-1]; }
  function jnHero(){ if(!goalsData.hero||typeof goalsData.hero!=='object') goalsData.hero={}; return goalsData.hero; }
  function jnRole(gl){ return gl.role==='main'||gl.role==='wait'?gl.role:'side'; }
  function jnStatus(gl){ return gl.status==='pause'||gl.status==='archive'?gl.status:'active'; }
  function jnLevels(gl){
    return ylGoalMs(gl).slice().sort((a,b)=>String(a.due||a.ym+'-99').localeCompare(String(b.due||b.ym+'-99')));
  }
  /* Відсоток місії — ОДНЕ правило (12.10.2026, «тестовий місяць»):
     1) число мети: «зараз → мета» — обидва числа (260 з 1000 = 26%; зі стартом numStart — шлях від старту);
        numSrc 'in_month' | 'in_all' — «зараз» = скільки доходів записано до місії (+1 за кожен продаж);
     2) рівні (віхи) — частка взятих;
     3) кроки — БЕЗ авто-позначок «✅ День закрито» (то журнал днів, а не крок: через них англійська мала 100% за 1 день);
     4) нічого з цього, але є розклад — ритм місяця: виконані справи з запланованих до сьогодні. */
  function jnNumOf(v){ const s=String(v==null?'':v).replace(/[\s\u00a0]/g,'').replace(',','.'); return /^-?\d+(\.\d+)?$/.test(s)?+s:null; }
  function jnNumIncome(gl){ return gl&&(gl.numSrc==='in_month'||gl.numSrc==='in_all'); }
  function jnNum(gl){
    if(!gl) return null; const to=jnNumOf(gl.to); if(to===null) return null;
    let cur;
    if(jnNumIncome(gl)){ const ym=ymdLocal().slice(0,7);
      cur=(finOps||[]).filter(o=>o&&o.type==='in'&&!o._tr&&String(o.goalId||'')===String(gl.id)&&(gl.numSrc==='in_all'||String(o.date||'').slice(0,7)===ym)).length; }
    else { cur=jnNumOf(gl.from); if(cur===null) return null; }
    // старт: збережений numStart; для старих місій без нього — 0, якщо мета більша (для «90 → 80 кг» без старту відсоток не вгадуємо)
    const st0=jnNumIncome(gl)?0:jnNumOf(gl.numStart), start=st0!==null?st0:(cur<=to?0:null);
    if(start===null||start===to) return null;
    return { cur, to, start, pct:Math.max(0,Math.min(100,Math.round((cur-start)/(to-start)*100))) };
  }
  function jnRhythm(gl, ym){
    ym=ym||ymdLocal().slice(0,7); const td=ymdLocal(); let plan=0, done=0;
    const dim=new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate();
    for(let d=1; d<=dim; d++){ const ds=ym+'-'+String(d).padStart(2,'0'); if(ds>td) break;
      jnDayBlocks(ds).forEach(b=>{ if(jnBlockGoal(b)===String(gl.id)){ plan++; if(b.done) done++; } }); }
    return {plan, done};
  }
  // чи є в місії що міряти (число, рівні, кроки, розклад) — інакше старі екрани беруть gl.progress
  function jnHasMeasure(gl){ return !!gl&&(!!jnNum(gl)||jnLevels(gl).length>0||(gl.steps||[]).some(s=>s&&!s.auto)||!!(gl.sched&&Array.isArray(gl.sched.dows)&&gl.sched.dows.length)); }
  function jnPct(gl){
    const n=jnNum(gl); if(n) return n.pct;
    const lv=jnLevels(gl); if(lv.length) return Math.round(lv.filter(m=>m.done).length/lv.length*100);
    const st=(gl.steps||[]).filter(s=>s&&!s.auto); if(st.length) return Math.round(st.filter(s=>s.done).length/st.length*100);
    if(gl.sched&&Array.isArray(gl.sched.dows)&&gl.sched.dows.length){ const r=jnRhythm(gl); if(r.plan) return Math.round(r.done/r.plan*100); }
    return 0;
  }
  /* ЄДИНЕ правило відсотка цілі (02.12.2026, ядро). Досі їх було чотири: старий
     goalPctP (рахував і авто-кроки), «лише кроки» в Карті бажань, сирий gl.progress
     у шапці «Плану на рік» і jnPct — одна ціль показувала 40% і 0% на різних екранах.
     Є що міряти — jnPct; нема — старе ручне gl.progress (його вже ніхто не пише,
     лишилось у давніх даних). Завжди 0…100. Ядро віддає її як Core.goalPct. */
  function goalPct(gl){
    if(!gl) return 0;
    const p=jnHasMeasure(gl)?jnPct(gl):(+gl.progress||0);
    return Math.max(0,Math.min(100,Math.round(p)||0));
  }
  // підпис шляху місії: число мети — «260 з 1000», інакше «A2 → B2» (уже екрановано)
  function jnPathTxt(gl){
    const n=jnNum(gl); if(n) return esc(String(n.cur))+' з '+esc(String(n.to))+(gl.numSrc==='in_month'?' цього місяця':'');
    return (gl.from||gl.to)?esc(gl.from||'?')+' → '+esc(gl.to||'?'):'';
  }
  // «Оновити число» (12.10.2026): нове «зараз» для місії з числом мети — ± або ввести; пишеться лише тапом «Зберегти»
  function jnNumSheet(gl, after){
    const n=jnNum(gl); if(!n||jnNumIncome(gl)) return;
    jnOverlay(`<div class="jn-ed-h"><b>${esc(String(gl.name||'Місія').slice(0,40))}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="mo-note">Скільки зараз? Мета — ${esc(String(n.to))}. Було ${esc(String(n.cur))}.</small>
      <div class="jn-num"><button data-jnnm="-1" aria-label="Мінус 1">−</button><input id="jnNumV" type="number" inputmode="decimal" value="${esc(String(n.cur))}" aria-label="Скільки зараз"><button data-jnnm="1" aria-label="Плюс 1">＋</button></div>
      <div class="jn-ed-foot"><button class="jn-btn" data-jnnok>Зберегти</button></div>`, ov=>{
      const inp=ov.querySelector('#jnNumV');
      ov.querySelectorAll('[data-jnnm]').forEach(b=>b.onclick=()=>{ const v=jnNumOf(inp.value); inp.value=String((v===null?n.cur:v)+(+b.dataset.jnnm)); });
      ov.querySelector('[data-jnnok]').onclick=()=>{
        const v=jnNumOf(inp.value); if(v===null){ plToast('Вкажи число'); return; }
        const g=(goalsData.goals||[]).find(x=>x&&x.id===gl.id);   // поки шторка відкрита, синк міг підмінити goalsData
        if(!g){ ov.remove(); plToast('Місію змінили на іншому пристрої'); return; }
        const was=jnNumOf(g.from); g.from=String(v).slice(0,30); saveGoals(); ov.remove();
        try{ jnRender(); }catch(_){} if(after) try{ after(); }catch(_){}
        plToast('✓ '+String(v)+' з '+String(n.to)+(was!==null&&v>was?' · +'+String(Math.round((v-was)*100)/100):''));
      };
    });
  }
  // віху взято / знято — разом із датою, коли взято (для «+3 дні» запізнення в «Році»)
  function jnMsSetDone(m, v){ if(!m) return; m.done=!!v; if(m.done){ if(!/^\d{4}-\d{2}-\d{2}$/.test(m.doneAt||'')) m.doneAt=ymdLocal(); } else delete m.doneAt; }

  /* блоки дня БЕЗ розгортання повторюваних у памʼять (читання нічого не змінює) */
  function jnDayBlocks(ds){
    const out=[];
    try{
      const p=plData(), saved=Array.isArray(p.blocksByDay[ds])?p.blocksByDay[ds]:[];
      saved.forEach(b=>{ if(b) out.push(b); });
      const skip=(p.recurSkip&&p.recurSkip[ds])||[];
      (p.recurring||[]).forEach(t=>{
        if(skip.includes(t.id)||!plRecurMatchesDay(t,ds)||saved.some(b=>b&&b.fromRecur===t.id)) return;
        out.push({id:'v_'+t.id, h:t.h, endH:t.endH, t:t.t, link:t.link, done:false, fromRecur:t.id, virtual:true});
      });
    }catch(_){}
    return out.sort((a,b)=>(+a.h||0)-(+b.h||0));
  }
  function jnBlockGoal(b){ return (b&&b.link&&b.link.goalId)?String(b.link.goalId):''; }

  /* досвід: віхи ×100, кроки ×20, дні трекера ×10, виконані блоки місії в Планері ×15 */
  function jnXP(gl){
    let xp=0;
    xp+=jnLevels(gl).filter(m=>m.done).length*100;
    xp+=(gl.steps||[]).filter(s=>s&&s.done&&!s.auto).length*20;
    xp+=gl.track?Object.keys(gl.track).filter(k=>gl.track[k]).length*10:0;
    try{ const by=plData().blocksByDay||{}; Object.keys(by).forEach(ds=>{ (by[ds]||[]).forEach(b=>{ if(b&&b.done&&jnBlockGoal(b)===(gl.id||gl.name)) xp+=15; }); }); }catch(_){}
    return xp;
  }
  function jnHeroXP(){ return (goalsData.goals||[]).reduce((s,gl)=>s+jnXP(gl),0)+Math.max(0,+(jnHero().bonusXp)||0); }   // + медалі правил (47-rules.js)

  /* «День у русі» — ОДНЕ правило для Огляду (картка Карти бажань) і серії Журналу (12.10.2026):
     запис у Щоденнику, дотик до Карти бажань або хоч одна закрита справа дня.
     Раніше Огляд рахував лише Щоденник і Карту, а Журнал — лише справи, тож після місяця
     роботи Огляд показував «за місяць поки жодного дня». Нове місце, де треба «чи був день», — кличе це. */
  function dayInMotion(ds){
    try{ const e=diaryEntries[ds]; if(e&&e.text&&String(e.text).trim()) return true; }catch(_){}
    try{ if(typeof wishActiveDays!=='undefined'&&wishActiveDays&&wishActiveDays[ds]) return true; }catch(_){}
    try{ return jnDayBlocks(ds).some(b=>b&&b.done); }catch(_){ return false; }
  }
  function jnStreak(){
    let n=0; const d=new Date();
    if(!dayInMotion(ymdLocal(d))) d.setDate(d.getDate()-1);   // сьогодні ще не в русі — рахуємо від учора
    for(let i=0;i<366;i++){ if(!dayInMotion(ymdLocal(d))) break; n++; d.setDate(d.getDate()-1); }
    return n;
  }
  function jnWeek(){
    const now=new Date(), dow=(now.getDay()+6)%7, mon=new Date(now); mon.setDate(now.getDate()-dow);
    const out=[]; for(let i=0;i<7;i++){ const d=new Date(mon); d.setDate(mon.getDate()+i); out.push(ymdLocal(d)); } return out;
  }

  /* напарник поруч із героєм (09.10.2026): кружечок у кутку фото й « + імʼя» — ти й він на одному рівні.
     Вимкнений на екрані напарник («Показувати на екрані») тут теж не показується. */
  function jnAvatar(){
    try{ if(typeof customAvatar==='string'&&customAvatar) return `<img src="${safeImg(customAvatar)}" alt="">`; }catch(_){}
    const u=window.sbUser&&window.sbUser(), pic=u&&u.user_metadata&&u.user_metadata.avatar_url;
    if(pic) return `<img src="${safeImg(pic)}" alt="">`;
    return esc((jnName()||'Г').trim().charAt(0).toUpperCase());
  }
  function jnName(){
    const h=jnHero(); if(h.name) return String(h.name);
    const u=window.sbUser&&window.sbUser(); const n=u&&u.user_metadata&&u.user_metadata.full_name;
    return n?String(n).split(' ')[0]:'Герой';
  }


  /* ── Вигляд «Сторіс» (09.10.2026): кружечки місій, велика картка найближчої справи, свято «Зроблено» ── */
  let jnFocus='';   // id блоку, який людина вибрала великою карткою (лише в памʼяті)
  /* 09.10.2026: Планер переїхав у Журнал — плаваючий перемикач День · Тиждень · Місяць · Рік (варіант C).
     Стан вкладки лише в памʼяті екрана, у сховище не пишеться. */
  let jnTab='day', jnDayDs='';

  // фото місії — фото мрії з Карти бажань, привʼязаної до цієї цілі; інакше '' (фон кольору місії)
  function jnMissionPhoto(gl){
    try{
      const w=(wishes||[]).find(x=>x&&x.goalId&&String(x.goalId)===String(gl.id)&&(x.type==='video'?x.thumb:x.img));
      if(!w) return '';
      return safeImg(w.type==='video'?w.thumb:w.img)||'';
    }catch(_){ return ''; }
  }
  /* точка фокусу фото місії (24.11.2026): та сама мрія, що в jnMissionPhoto → її w.focus (wishFocus*, 06-wishes.js).
     Повертає готовий шматок style лише з чисел — '' якщо точки нема (тоді фото по центру, як було). */
  function jnMissionFocus(gl,kind){
    try{ const w=(wishes||[]).find(x=>x&&x.goalId&&String(x.goalId)===String(gl.id)&&(x.type==='video'?x.thumb:x.img));
      return w?(kind==='obj'?wishFocusObj(w):wishFocusBg(w)):''; }catch(_){ return ''; }
  }
  function jnGoalById(id){ return (goalsData.goals||[]).find(g=>g&&String(g.id||g.name)===String(id))||null; }

  /* 09.12.2026: екрана Журналу нема — перемальовувати нічого. Лишено порожньою, бо її ще кличуть зі старих місць (після правок у цілях, фінансах тощо). */
  function jnRender(){}
  // прокручується body (html — overflow:hidden), тож скидаємо всі три
  function jnTop(){ try{ window.scrollTo(0,0); document.body.scrollTop=0; const s=jnEl('scr-journal'); if(s) s.scrollTop=0; }catch(_){} }
  // force='year' — підсвітити «Рік», коли відкрито Горизонт
  function jnFloatRender(force){
    const f=jnEl('jnFloat'); if(!f) return;
    const cur=force||jnTab;
    const tabs=[['day','День'],['week','Тиждень'],['month','Місяць'],['year','Рік']];
    f.innerHTML=tabs.map(([k,l])=>`<button data-jntab="${k}"${cur===k?' class="on" aria-pressed="true"':''}>${l}</button>`).join('');
    f.querySelectorAll('[data-jntab]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.jntab;
      // «Рік» — сторінка «Мій рік» (57-my-plan.js); детальна «База цілей» (45-year.js) — кнопкою в ній
      if(k==='day'&&jnTab==='day'){ jnDayDs=''; }
      if(k==='year'&&jnTab==='year'){ mrDetail=false; }   // повторний тап «Рік» — назад до «Мого року»
      const sj=jnEl('scr-journal'), inJ=sj&&sj.classList.contains('active');
      jnTab=k; if(inJ) jnRender(); else goJournal(); jnTop();
    });
  }

  /* «Зроблено»: та сама функція Планера, що й галочка в ньому (plCompleteBlock — звичка/крок/дохід).
     Повторюваний блок, якого ще нема в дні, Планер створює тим самим plBlocksFor — як при відкритті дня. */
  function jnToggleBlock(b){
    const p=plData(), old=p.selDate, td=plTodayStr(); let real=null;
    p.selDate=td;
    try{
      const list=plBlocksFor(td);
      real=b.fromRecur&&b.virtual?list.find(x=>x.fromRecur===b.fromRecur):list.find(x=>x.id===b.id);
      if(real) plCompleteBlock(real.id);
    }catch(err){ console.error('jnToggleBlock',err); }
    finally{ p.selDate=old; }
    // plCompleteBlock зберіг уже з сьогоднішнім selDate — зберігаємо ще раз, щоб у сховищі був день, який людина дивилась у Планері
    if(real){ try{ saveGoals(); plRerender(); }catch(_){} }
    return real;
  }



  function jnHeroSheet(){
    const h=jnHero();
    jnOverlay(`<div class="jn-ed-h"><b>Твій герой</b><button data-jnx aria-label="Закрити">✕</button></div>
      <div class="jn-ed-av"><span class="jn-av big">${jnAvatar()}</span><small>Фото міняється в «Ще → Профіль»</small></div>
      <label class="jn-f"><span>Імʼя</span><input id="jnHName" maxlength="40" value="${esc(h.name||'')}" placeholder="${esc(jnName())}"></label>
      <div class="jn-f"><span>Клас</span><div class="jn-chips" id="jnHCls">${JN_CLASSES.map(c=>`<button class="jn-chip${h.cls===c?' on':''}" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
      <div class="jn-ed-foot"><button class="jn-btn" data-jnsave>Зберегти</button></div>`, ov=>{
      let cls=h.cls||'';
      ov.querySelectorAll('#jnHCls [data-v]').forEach(b=>b.onclick=()=>{ cls=(cls===b.dataset.v)?'':b.dataset.v; ov.querySelectorAll('#jnHCls [data-v]').forEach(x=>x.classList.toggle('on',x.dataset.v===cls)); });
      ov.querySelector('[data-jnsave]').onclick=()=>{
        h.name=String(ov.querySelector('#jnHName').value||'').trim().slice(0,40); h.cls=cls;
        saveGoals(); ov.remove(); jnRender(); };
    });
  }

  /* спільна повноекранна шторка редакторів */
  function jnOverlay(html, bind){
    const old=document.querySelector('.jn-ov'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='jn-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML=`<div class="jn-ed">${html}</div>`;
    document.body.appendChild(ov);
    ov.onclick=e=>{ if(e.target===ov) ov.remove(); };
    const x=ov.querySelector('[data-jnx]'); if(x) x.onclick=()=>ov.remove();
    bind(ov);
    return ov;
  }

  /* розклад місії → один повторюваний шаблон Планера (rt_m_<id>) */
  // невиконані блоки шаблону від сьогодні вперед (як вимикач шаблону в Планері, але минуле не чіпаємо)
  function jnClearFuture(tplId){
    const p=plData(), td=ymdLocal();
    Object.keys(p.blocksByDay||{}).forEach(ds=>{
      if(ds<td||!Array.isArray(p.blocksByDay[ds])) return;
      p.blocksByDay[ds]=p.blocksByDay[ds].filter(b=>!(b&&b.fromRecur===tplId&&!b.done));
    });
  }
  // інші шаблони Планера цієї цілі (напр. rt_ai_* з AI-старту)
  function jnOtherTpls(gl){
    try{ return (plData().recurring||[]).filter(t=>t&&t.id!=='rt_m_'+gl.id&&t.link&&String(t.link.goalId)===String(gl.id)); }catch(_){ return []; }
  }
  function jnTplDows(t){
    const r=t&&t.repeat||{};
    if(r.type==='daily') return [0,1,2,3,4,5,6];
    if(r.type==='weekdays') return [1,2,3,4,5];
    if(r.type==='weekly'&&t.startDate) return [new Date(t.startDate+'T12:00:00').getDay()];
    return Array.isArray(r.dows)?r.dows.map(Number).filter(x=>x>=0&&x<=6):[];
  }
  function jnSyncRecur(gl, adoptIds, adoptActive){
    const p=plData(); if(!Array.isArray(p.recurring)) p.recurring=[];
    // розклад, що його переймає місія, — старі шаблони геть разом із їхніми ще не виконаними блоками
    (adoptIds||[]).forEach(aid=>{ if(aid==='rt_m_'+gl.id) return; p.recurring=p.recurring.filter(t=>!(t&&t.id===aid)); jnClearFuture(aid); });
    const id='rt_m_'+gl.id, i=p.recurring.findIndex(t=>t&&t.id===id), prev=i>=0?p.recurring[i]:null;
    const sig=t=>t?[t.h,t.endH,(t.repeat&&t.repeat.dows||[]).join(','),t.startDate,t.endDate||''].join('|'):'';
    const sc=gl.sched;
    const on=!!(sc&&Array.isArray(sc.dows)&&sc.dows.length&&sc.plan!==false&&jnStatus(gl)==='active'&&jnRole(gl)!=='wait');
    if(!on){ if(i>=0){ p.recurring.splice(i,1); jnClearFuture(id); } return; }
    const h=Math.min(23.75,Math.max(0,+sc.h||18)), endH=Math.min(24,h+Math.max(5,+sc.min||45)/60);
    const tpl={id, h, endH, t:String(gl.name||'Місія').slice(0,60), c:gl.color||'', tag:'', folder:gl.folderKey||'',
      link:{type:'habit', goalId:gl.id, goalName:String(gl.name||'')},
      repeat:{type:'custom', dows:sc.dows.map(Number).filter(d=>d>=0&&d<=6)},
      startDate:sc.start||ymdLocal(), endDate:sc.end||'',
      // вимкнений людиною в Планері шаблон Журнал знову не вмикає
      active:prev?prev.active!==false:(adoptActive===false?false:true)};
    // змінились дні/час/період — розставлені раніше невиконані блоки переставляться за новим розкладом
    if(prev&&sig(prev)!==sig(tpl)) jnClearFuture(id);
    if(i>=0) p.recurring[i]=Object.assign(prev,tpl); else p.recurring.push(tpl);
  }

  // opts.after — що робити після «Зберегти» (майстер «Старт гри» повертається на крок 4, а не закривається)
  function jnEditor(gl, opts){
    const isNew=!gl;
    const others=gl?jnOtherTpls(gl):[];
    const adopt=(gl&&!gl.sched&&others.length===1&&/^rt_ai_/.test(String(others[0].id)))?others:[];
    const othersKeep=others.length-adopt.length;
    const sc=(gl&&gl.sched)||(adopt[0]?{dows:jnTplDows(adopt[0]), h:+adopt[0].h||18, min:Math.round(((+adopt[0].endH||(+adopt[0].h+1))-(+adopt[0].h||0))*60)||45, start:adopt[0].startDate||'', end:adopt[0].endDate||''}:{});
    const d={ name:gl?gl.name:'', emoji:gl?gl.emoji:'🎯', color:gl?gl.color:JN_COLORS[(goalsData.goals||[]).length%JN_COLORS.length],
      role:gl?jnRole(gl):((goalsData.goals||[]).some(g=>jnRole(g)==='main'&&jnStatus(g)!=='archive')?'side':'main'),
      status:gl?jnStatus(gl):'active', from:gl?gl.from||'':'', to:gl?gl.to||'':'', numSrc:gl&&jnNumIncome(gl)?gl.numSrc:'',
      levels:gl?jnLevels(gl).map(m=>({id:m.id,t:m.t,due:m.due||'',ym:m.ym,done:!!m.done})):[],
      startIds:gl?jnLevels(gl).map(m=>m.id):[],
      dows:Array.isArray(sc.dows)?sc.dows.slice():[], min:+sc.min||45, h:typeof sc.h==='number'?sc.h:18,
      start:sc.start||ymdLocal(), end:sc.end||'', plan:sc.plan!==false,
      hWeek:(gl&&gl.budget&&+gl.budget.hWeek)||'', money:(gl&&gl.budget&&+gl.budget.money)||'',
      rt:(gl&&gl.reward&&gl.reward.t)||'', rs:(gl&&gl.reward&&+gl.reward.sum)||'', rc:(gl&&gl.reward&&typeof pzCur==='function'?pzCur(gl):'')||mainCur(), re:(gl&&gl.reward&&gl.reward.emoji)||'', rl:(gl&&gl.reward&&gl.reward.lv)||'', folderKey:gl?gl.folderKey||null:null };
    const seg=(name,opts,val)=>`<div class="jn-seg" data-seg="${name}">${opts.map(([v,l])=>`<button class="${val===v?'on':''}" data-v="${v}">${l}</button>`).join('')}</div>`;
    const lvRow=(m,i)=>`<div class="jn-lv${m.done?' done':''}" data-i="${i}"><button class="jn-lv-ck" data-lvck="${i}" aria-label="Досягнуто">${m.done?'✓':''}</button>
      <input value="${esc(m.t)}" data-lvt="${i}" maxlength="80" placeholder="Рівень, напр. B1"><input type="date" value="${esc(m.due)}" data-lvd="${i}">
      <button class="jn-lv-x" data-lvx="${i}" aria-label="Прибрати рівень">✕</button></div>`;
    const folderTxt=()=>d.folderKey&&folders[d.folderKey]?safeEmoji(folders[d.folderKey].emoji,'📁')+' '+esc(folders[d.folderKey].name||'Папка'):'без папки';
    jnOverlay(`<div class="jn-ed-h"><b>${isNew?'Нова місія':'Місія'}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <div class="jn-row"><input class="jn-emo" id="jnEmo" maxlength="16" value="${esc(d.emoji||'🎯')}" aria-label="Емодзі"><input class="jn-name" id="jnName" maxlength="80" value="${esc(d.name)}" placeholder="Напр. Англійська B2"></div>
      <div class="jn-colors" id="jnColors">${JN_COLORS.map(c=>`<button style="--c:${c}" class="${c===d.color?'on':''}" data-c="${c}" aria-label="Колір"></button>`).join('')}</div>
      <div class="jn-f"><span>Роль</span>${seg('role',[['main','Головна'],['side','Побічна'],['wait','Чекає']],d.role)}</div>
      <div class="jn-f"><span>Стан</span>${seg('status',[['active','Активна'],['pause','Пауза'],['archive','Архів']],d.status)}</div>
      <div class="jn-f"><span>Зараз → мета</span><div class="jn-row"><input id="jnFrom" maxlength="30" value="${esc(d.from)}" placeholder="A2"><span class="jn-arr">→</span><input id="jnTo" maxlength="30" value="${esc(d.to)}" placeholder="B2"></div></div>
      <div class="jn-f"><span>Як рухається «зараз»</span><select id="jnNumSrc"><option value="">вписую сам (кнопка «оновити»)</option><option value="in_month"${d.numSrc==='in_month'?' selected':''}>+1 за кожен дохід до місії · за місяць</option><option value="in_all"${d.numSrc==='in_all'?' selected':''}>+1 за кожен дохід до місії · за весь час</option></select></div>
      <div class="jn-f"><span>Рівні</span><div id="jnLvls">${d.levels.map(lvRow).join('')}</div><button class="jn-mini" data-lvadd>+ Рівень</button></div>
      <div class="jn-f"><span>Дні</span><div class="jn-chips" id="jnDows">${JN_DOW_ORDER.map(x=>`<button class="jn-chip${d.dows.includes(x)?' on':''}" data-v="${x}">${JN_DOW[x]}</button>`).join('')}</div></div>
      <div class="jn-row3"><label class="jn-f"><span>О котрій</span><input type="time" id="jnTime" value="${jnHm(d.h)}"></label>
        <label class="jn-f"><span>Хвилин</span><input type="number" id="jnMin" min="5" max="600" step="5" value="${d.min}"></label></div>
      <div class="jn-row3"><label class="jn-f"><span>Від</span><input type="date" id="jnStart" value="${esc(d.start)}"></label>
        <label class="jn-f"><span>До</span><input type="date" id="jnEnd" value="${esc(d.end)}"></label></div>
      ${adopt.length?`<div class="jn-note">Розклад узято з AI-старту в Планері. Після «Зберегти» він стане розкладом місії, а старий шаблон заміниться ним (без дублів).</div>`:''}
      ${othersKeep>0?`<div class="jn-note">У Планері вже є ${othersKeep} ${pluralUk(othersKeep,'розклад','розклади','розкладів')} цієї цілі — Журнал їх не чіпає. Якщо задаси дні тут, у ці дні може бути два блоки.</div>`:''}
      <label class="jn-check"><input type="checkbox" id="jnPlan"${d.plan?' checked':''}> Ставити в Планер у ці дні</label>
      <div class="jn-row3"><label class="jn-f"><span>Годин / тиждень</span><input type="number" id="jnHW" min="0" max="168" step="0.5" value="${esc(String(d.hWeek))}" placeholder="авто"></label>
        <label class="jn-f"><span>${curSym()} / місяць</span><input type="number" id="jnMoney" min="0" step="100" value="${esc(String(d.money))}" placeholder="0"></label></div>
      <div class="jn-f pz-ed"><span>🎁 Приз за місію</span>
        <div class="jn-row"><input class="jn-emo" id="jnRE" maxlength="4" value="${esc(d.re)}" placeholder="🎁" aria-label="Емодзі призу"><input class="jn-name" id="jnRT" maxlength="60" value="${esc(d.rt)}" placeholder="Що отримаєш: поїздка, річ…"></div></div>
      <div class="jn-row3"><label class="jn-f"><span id="jnRSl">Ціна, ${esc(curSym(d.rc))}</span><input type="number" id="jnRS" min="0" step="100" value="${esc(String(d.rs))}" placeholder="0"></label>
        ${(typeof wlCurList==='function'&&wlCurList().length)?`<label class="jn-f"><span>Валюта</span><select id="jnRC"${gl&&typeof pzSaved==='function'&&pzSaved(gl)>0?' disabled title="У скарбничці вже є гроші"':''}>${[mainCur()].concat(wlCurList()).map(c=>`<option value="${c}"${c===d.rc?' selected':''}>${esc(curSym(c))} ${esc((CUR_LIST[c]||{}).n||c)}</option>`).join('')}</select></label>`:''}
        <label class="jn-f"><span>Коли забрати</span><select id="jnRL" class="pz-sel"><option value="">уся місія</option>${d.levels.filter(m=>m.id).map(m=>`<option value="${esc(m.id)}"${String(d.rl)===String(m.id)?' selected':''}>рівень: ${esc(String(m.t).slice(0,30))}</option>`).join('')}</select></label></div>
      <div class="jn-f"><span>Папка</span><button class="jn-mini" data-jnfold>${folderTxt()}</button></div>
      <div class="jn-ed-foot">
        ${isNew?'':`<button class="jn-btn ghost" data-jngoals>Кроки й трекер</button><button class="jn-btn danger" data-jndel>Видалити</button>`}
        <button class="jn-btn" data-jnsave>Зберегти</button></div>`, ov=>{
      const q=s=>ov.querySelector(s);
      { const rc=q('#jnRC'); if(rc) rc.onchange=()=>{ const l=q('#jnRSl'); if(l) l.textContent='Ціна, '+curSym(rc.value); }; }   // валюта призу
      // поля, які перемальовуються, спершу забирають введене
      const pull=()=>{ ov.querySelectorAll('[data-lvt]').forEach(i=>{ const m=d.levels[+i.dataset.lvt]; if(m) m.t=i.value; });
        ov.querySelectorAll('[data-lvd]').forEach(i=>{ const m=d.levels[+i.dataset.lvd]; if(m) m.due=i.value; }); };
      const bindLv=()=>{
        ov.querySelectorAll('[data-lvck]').forEach(b=>b.onclick=()=>{ pull(); const m=d.levels[+b.dataset.lvck]; if(m){ m.done=!m.done; drawLv(); } });
        ov.querySelectorAll('[data-lvx]').forEach(b=>b.onclick=()=>{ pull(); d.levels.splice(+b.dataset.lvx,1); drawLv(); });
      };
      const drawLv=()=>{ q('#jnLvls').innerHTML=d.levels.map(lvRow).join(''); bindLv(); };
      bindLv();
      q('[data-lvadd]').onclick=()=>{ pull(); d.levels.push({id:'',t:'',due:'',done:false}); drawLv(); const ins=ov.querySelectorAll('[data-lvt]'); if(ins.length) ins[ins.length-1].focus(); };
      ov.querySelectorAll('.jn-seg').forEach(sg=>sg.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
        d[sg.dataset.seg]=b.dataset.v; sg.querySelectorAll('[data-v]').forEach(x=>x.classList.toggle('on',x===b)); }));
      ov.querySelectorAll('#jnColors [data-c]').forEach(b=>b.onclick=()=>{ d.color=b.dataset.c; ov.querySelectorAll('#jnColors [data-c]').forEach(x=>x.classList.toggle('on',x===b)); });
      ov.querySelectorAll('#jnDows [data-v]').forEach(b=>b.onclick=()=>{ const v=+b.dataset.v, i=d.dows.indexOf(v);
        if(i>=0) d.dows.splice(i,1); else d.dows.push(v); b.classList.toggle('on',i<0); });
      q('[data-jnfold]').onclick=()=>pickFolderForGoal(k=>{ d.folderKey=k||null; const b=q('[data-jnfold]'); if(b) b.innerHTML=folderTxt(); });
      if(!isNew){
        q('[data-jngoals]').onclick=()=>{ ov.remove(); try{ goGoals(); }catch(_){} };
        q('[data-jndel]').onclick=()=>{ const c0=(goalsData.goals||[]).find(x=>x&&x.id===gl.id);
          // місію з грошима в скарбничці призу не видаляємо: гроші лишились би в конверті без власника
          // перевіряємо і без c0.reward: старша збірка на іншому пристрої могла затерти приз, а конверт із грошима лишився (знаходиться за goalId)
          if(c0&&typeof pzSaved==='function'&&pzSaved(c0)>0){ const pe=pzEnv(c0), pn=(c0.reward&&c0.reward.t)||(pe&&pe.name)||'приз';
            actionSheet({title:'Спершу поверни гроші зі скарбнички', sub:'У скарбничці «'+String(pn)+'» лежить '+money(pzSaved(c0))+'. Поверни їх у Гаманець — тоді місію можна видалити.', items:[{ic:'refresh', label:'Відкрити скарбничку', onClick:()=>{ ov.remove(); if(c0.reward&&String(c0.reward.t||'').trim()) pzJarSheet(c0); else { try{ goEnvelopes(); }catch(_){} } }}]}); return; }
          // так само — гроші в конверті цілі («Мій рік», 57-my-plan.js): спершу повернути в Гаманець
          if(c0&&typeof mrSaved==='function'&&mrSaved(c0)>0){ const me=mrEnv(c0);
            actionSheet({title:'Спершу поверни гроші з конверта цілі', sub:'У конверті «'+String((me&&me.name)||c0.name||'ціль')+'» лежить '+money(mrSaved(c0))+'. Поверни їх у Гаманець — тоді місію можна видалити.', items:[{ic:'refresh', label:'Відкрити ціль', onClick:()=>{ ov.remove(); mrGoalPage(c0); }}]}); return; }
          confirmSheet({title:'Видалити місію «'+String(gl.name||'').slice(0,40)+'»?',
          sub:'Зникнуть її рівні, кроки й трекер, а з Планера — невиконані блоки місії від сьогодні. Виконані лишаться. Можна натомість перенести в архів.',
          okLabel:'Видалити', onOk:()=>{
            const cur=(goalsData.goals||[]).find(x=>x&&x.id===gl.id);
            if(!cur){ ov.remove(); jnRender(); try{ plToast('Місію вже змінили або прибрали на іншому пристрої'); }catch(_){} return; }
            try{ mrUnlinkWishes(cur); }catch(_){}   // усі мрії цілі (і wishId, і фото з «Мого року») знову вільні
            const p=plData(), ids=['rt_m_'+cur.id].concat(jnOtherTpls(cur).filter(t=>/^rt_ai_/.test(String(t.id))).map(t=>t.id));
            p.recurring=(p.recurring||[]).filter(t=>!(t&&ids.includes(t.id))); ids.forEach(jnClearFuture);
            goalsData.goals=goalsData.goals.filter(x=>!(x&&x.id===cur.id));
            saveGoals(); ov.remove(); jnRender(); try{ renderGoals(); }catch(_){} try{ plToast('Місію видалено'); }catch(_){} }}); };
      }
      q('[data-jnsave]').onclick=()=>{
        pull();
        const name=String(q('#jnName').value||'').trim().slice(0,80);
        if(!name){ q('#jnName').focus(); try{ plToast('Дай місії назву'); }catch(_){} return; }
        const tm=String(q('#jnTime').value||'18:00').split(':');
        // поки редактор був відкритий, синк з хмарою міг підмінити goalsData — беремо свіжу ціль за id
        const cur=gl?(goalsData.goals||[]).find(x=>x&&x.id===gl.id):null;
        if(gl&&!cur){ ov.remove(); jnRender(); try{ plToast('Місію змінили на іншому пристрої — відкрий її ще раз'); }catch(_){} return; }
        const g=cur||{ id:'g_m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5), steps:[], track:{}, days:{}, open:true, ms:[] };
        g.name=name; g.emoji=safeEmoji(q('#jnEmo').value,'🎯'); g.color=safeColor(d.color,JN_COLORS[0]);
        if(d.role==='main') (goalsData.goals||[]).forEach(x=>{ if(x!==g&&jnRole(x)==='main') x.role='side'; });
        g.role=d.role; g.status=d.status;
        g.from=String(q('#jnFrom').value||'').trim().slice(0,30); g.to=String(q('#jnTo').value||'').trim().slice(0,30);
        { const ns=String(q('#jnNumSrc')&&q('#jnNumSrc').value||''); if(ns==='in_month'||ns==='in_all') g.numSrc=ns; else delete g.numSrc;
          // старт числа — лише для нової місії: відсоток іде від нього («120 → 260 з 1000» = 16%); старим місіям старт не вигадуємо
          if(isNew&&!g.numSrc){ const f=jnNumOf(g.from), t=jnNumOf(g.to); if(f!==null&&t!==null&&f!==t) g.numStart=f; } }
        const endV=String(q('#jnEnd').value||''), ymNow=/^\d{4}-\d{2}-\d{2}$/.test(endV)?endV.slice(0,7):ymdLocal().slice(0,7), keep=Array.isArray(g.ms)?g.ms.filter(m=>!(m&&typeof m==='object'&&/^\d{4}-\d{2}$/.test(m.ym||''))||(m&&m.id&&!d.startIds.includes(m.id)&&!d.levels.some(x=>x.id===m.id))):[];
        g.ms=keep.concat(d.levels.filter(m=>String(m.t||'').trim()).map((m,i)=>{
          const due=/^\d{4}-\d{2}-\d{2}$/.test(m.due||'')?m.due:'';
          const old=Array.isArray(g.ms)?g.ms.find(x=>x&&x.id&&x.id===m.id):null;
          return Object.assign(old||{}, { id:m.id||('ms_m_'+Date.now()+'_'+i+'_'+Math.random().toString(36).slice(2,5)),
            ym:due?due.slice(0,7):(m.ym||ymNow), t:String(m.t).trim().slice(0,80), done:!!m.done, due,
            // дата «взято» — лише в момент, коли віху позначили зараз; стара взята віха без дати лишається без неї (запізнення не вгадуємо)
            doneAt:m.done?(old&&old.done?(/^\d{4}-\d{2}-\d{2}$/.test(old.doneAt||'')?old.doneAt:''):ymdLocal()):'' });
        }));
        g.sched={ dows:d.dows.slice().sort(), min:Math.min(600,Math.max(5,+q('#jnMin').value||45)),
          h:Math.min(23.75,Math.max(0,(+tm[0]||0)+(+tm[1]||0)/60)),
          start:/^\d{4}-\d{2}-\d{2}$/.test(q('#jnStart').value)?q('#jnStart').value:ymdLocal(),
          end:/^\d{4}-\d{2}-\d{2}$/.test(q('#jnEnd').value)?q('#jnEnd').value:'', plan:!!q('#jnPlan').checked };
        const hw=+q('#jnHW').value, mo=+q('#jnMoney').value;
        g.budget={ hWeek:hw>0?Math.min(168,hw):Math.round(g.sched.dows.length*g.sched.min/60*4)/4, money:mo>0?Math.round(mo):0 };
        const rt=String(q('#jnRT').value||'').trim().slice(0,60), rs=+q('#jnRS').value;
        const rlv=String(q('#jnRL')&&q('#jnRL').value||''), rem=String(q('#jnRE')&&q('#jnRE').value||'').trim();
        const oldR=g.reward&&typeof g.reward==='object'?g.reward:null;
        // приз із грошима в скарбничці не зникає, доки їх не повернути (поля envId/claimed зберігаємо)
        let pzKeep=false;
        if(!rt&&oldR&&typeof pzSaved==='function'&&pzSaved(g)>0){ pzKeep=true; }
        else g.reward=rt?Object.assign({},oldR||{},{ t:rt, sum:rs>0?Math.round(rs):0, emoji:rem?safeEmoji(rem,'🎁'):'', lv:(g.ms||[]).some(m=>m&&String(m.id)===rlv)?rlv:'' }):null;
        // валюта призу (етап 3 валют): лише поки скарбничка порожня — інакше гроші опинились би в чужому балансі
        if(g.reward){ const sel=q('#jnRC'); if(sel&&!sel.disabled){ const c=sel.value; if(c&&curOk(c)&&c!==mainCur()) g.reward.cur=c; else delete g.reward.cur;
          try{ const pe=pzEnv(g); if(pe&&!(pe.ops||[]).length){ if(g.reward.cur) pe.cur=g.reward.cur; else delete pe.cur; } }catch(_){} } }
        // назва/ціна призу → його конверт у Фінансах
        try{ const e=g.reward&&typeof pzEnv==='function'?pzEnv(g):null; if(e){ e.name=String(g.reward.t).slice(0,60); e.goal=+g.reward.sum||0; e.emoji=safeEmoji(g.reward.emoji,'🎁'); saveEnvelopes(); } }catch(_){}
        g.folderKey=d.folderKey&&folders[d.folderKey]?d.folderKey:null;
        if(isNew){ if(!Array.isArray(goalsData.goals)) goalsData.goals=[]; goalsData.goals.push(g); }
        const willOn=g.sched.dows.length&&g.sched.plan&&g.status==='active'&&g.role!=='wait';
        jnSyncRecur(g, willOn?adopt.map(t=>t.id):[], (willOn&&adopt[0]&&adopt[0].active===false)?false:undefined);
        saveGoals(); ov.remove(); jnRender(); try{ renderGoals(); }catch(_){}
        try{ plToast(pzKeep?'Збережено, але приз лишився: спершу поверни гроші зі скарбнички':(isNew?'Місію додано':'Збережено')); }catch(_){}
        if(opts&&typeof opts.after==='function') setTimeout(()=>{ try{ opts.after(); }catch(_){} },300);
      };
    });
  }

  /* ─── СТАРТ ГРИ: 5 кроків, усе вводить людина (жодних прикладів і заготовок) ───
     Кожен крок пише лише після «Далі». Пройдений старт запамʼятовується (hero.started) і сам ніколи не скидається.
     20.10.2026: окрему картку «Почни гру» прибрано — майстер відкривається кнопкою «Покроково» з картки «Мій рік» (57-my-plan.js). */
  function jnStart(step){
    step=Math.min(5,Math.max(1,+step||1));
    const h=jnHero(), L=ylLetter(), p=plData();
    let bal=null, ops=0; try{ ops=walletOps().length; bal=walletBalance(); }catch(_){}
    const signedIn=!!(window.sbUser&&window.sbUser());
    const finReady=signedIn&&!!(window.storeKeyReady&&window.storeKeyReady('fin_ops'));
    const hours=(a,b,v)=>{ let o=''; a=Math.min(a,v); b=Math.max(b,v); for(let x=a;x<=b;x++) o+=`<option value="${x}"${x===v?' selected':''}>${String(x).padStart(2,'0')}:00</option>`; return o; };
    const act=(goalsData.goals||[]).filter(g=>g&&g.id&&jnStatus(g)!=='archive');
    let body='';
    if(step===1) body=`<b class="jn-q">Куди ти йдеш?</b>
      <p class="jn-p">Напиши, як виглядає твоє життя в точці Б, — як лист собі в майбутнє. Своїми словами: з цього листа виростуть місії.</p>
      <textarea id="jsLetter" rows="7" maxlength="2000" placeholder="Через рік я…">${esc(L.text)}</textarea>
      <label class="jn-f"><span>До якої дати</span><input type="date" id="jsDate" value="${esc(ylDate(L))}"></label>`;
    else if(step===2) body=`<b class="jn-q">Хто ти в грі</b>
      <div class="jn-ed-av"><span class="jn-av big">${jnAvatar()}</span><small>Фото — у «Ще → Профіль»</small></div>
      <label class="jn-f"><span>Імʼя героя</span><input id="jsName" maxlength="40" value="${esc(h.name||'')}" placeholder="Як тебе звати в грі"></label>
      <div class="jn-f"><span>Клас</span><div class="jn-chips" id="jsCls">${JN_CLASSES.map(c=>`<button class="jn-chip${h.cls===c?' on':''}" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`;
    else if(step===3) body=`<b class="jn-q">З чим стартуєш</b>
      <p class="jn-p">Твої справжні ресурси. Нічого не підставляємо — лише те, що введеш.</p>
      ${curLocked()||!finReady?'':`<div class="jn-f"><span>Головна валюта</span><div class="jn-chips" id="jsCur">${Object.keys(CUR_LIST).map(k=>`<button class="jn-chip${k===mainCur()?' on':''}" data-cur="${k}">${CUR_LIST[k].s} ${CUR_LIST[k].n}</button>`).join('')}</div></div>`}
      ${ops?`<div class="jn-note">У Гаманці вже є записи: зараз <b>${jnMoney(bal)}</b>. Стартовий залишок не потрібен.</div>`
        :finReady?`<label class="jn-f"><span>Скільки зараз на рахунку, ${curSym()}</span><input type="number" id="jsBal" min="0" step="100" inputmode="decimal" placeholder="Напр. 12000"></label>`
        :signedIn?`<div class="jn-note">Гаманець ще звіряється з хмарою. Суму можна буде додати в Гаманці — так нічого не задвоїться.</div>`
        :`<div class="jn-note">Без входу в акаунт стартову суму краще внести в Гаманці після входу — інакше вона може задвоїтись із записами акаунта.</div>`}
      <label class="jn-f"><span>Скільки годин на тиждень маєш на місії</span><input type="number" id="jsHW" min="0" max="112" step="0.5" value="${h.hWeek?esc(String(h.hWeek)):''}" placeholder="Напр. 10"></label>
      <div class="jn-row3"><label class="jn-f"><span>День починається</span><select id="jsDS">${hours(4,12,+p.dayStart||0)}</select></label>
        <label class="jn-f"><span>і закінчується</span><select id="jsDE">${hours(16,24,+p.dayEnd||24)}</select></label></div>`;
    else if(step===4) body=`<b class="jn-q">Твої місії</b>
      <p class="jn-p">Флоу може розкласти лист на місії — ти переглянеш і підтвердиш кожну. Або додай свої вручну. Одна — головна.</p>
      ${act.length?act.map(g=>`<div class="jn-mini-m" style="--c:${safeColor(g.color,'#3ec7b4')}"><span>${safeEmoji(g.emoji,'🎯')}</span><b>${esc(g.name||'Місія')}</b><u>${jnRole(g)==='main'?'головна':jnRole(g)==='wait'?'чекає':''}</u></div>`).join(''):'<div class="jn-note">Місій ще нема.</div>'}
      <div class="jn-row3"><button class="jn-btn ghost" data-jsai>Розкласти лист з Флоу</button><button class="jn-btn ghost" data-jsadd>+ Місія вручну</button></div>`;
    else body=`<b class="jn-q">Готово до старту</b>
      <div class="jn-sum"><span>Герой</span><b>${esc(h.name||jnName())}${h.cls?' · '+esc(h.cls):''}</b>
        <span>Точка Б</span><b>${L.text.trim()?'до '+esc(ylDateTxt(ylDate(L))):'не задано'}</b>
        <span>Гаманець</span><b>${bal===null?'—':jnMoney(bal)}</b>
        <span>На місії</span><b>${h.hWeek?esc(String(h.hWeek))+' год / тиждень':'не задано'}</b>
        <span>Місій</span><b>${act.length}</b></div>
      <p class="jn-p">Після старту все зберігається: дні, місії, гроші й енергія лишаються в історії. Скинути можна лише вручну в «Налаштуваннях гри».</p>`;
    const snap=()=>{ try{ return JSON.stringify([goalsData.letter||null, h.name||'', h.cls||'', h.hWeek||0, h.started||'', p.dayStart, p.dayEnd]); }catch(_){ return ''; } };
    const before=snap();
    jnOverlay(`<div class="jn-ed-h"><b>Старт гри</b><button data-jnx aria-label="Закрити">✕</button></div>
      <div class="jn-steps">${[1,2,3,4,5].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>
      <span class="jn-k">Крок ${step}/5</span>${body}
      <div class="jn-ed-foot">${step>1?'<button class="jn-btn ghost" data-jnback>Назад</button>':''}<button class="jn-btn" data-jnnext>${step===5?'Почати гру':'Далі'}</button></div>`, ov=>{
      const q=x=>ov.querySelector(x);
      let cls=h.cls||'';
      ov.querySelectorAll('#jsCur [data-cur]').forEach(b=>b.onclick=()=>{ setMainCur(b.dataset.cur);   // вибір людини на старті гри
        ov.querySelectorAll('#jsCur [data-cur]').forEach(x=>x.classList.toggle('on',x===b));
        const lb=ov.querySelector('#jsBal'); if(lb&&lb.previousElementSibling) lb.previousElementSibling.textContent='Скільки зараз на рахунку, '+curSym(); });
      ov.querySelectorAll('#jsCls [data-v]').forEach(b=>b.onclick=()=>{ cls=(cls===b.dataset.v)?'':b.dataset.v; ov.querySelectorAll('#jsCls [data-v]').forEach(x=>x.classList.toggle('on',x.dataset.v===cls)); });
      const ai=q('[data-jsai]'); if(ai) ai.onclick=()=>{ h.startStep=4; saveGoals(); ov.remove(); window.__jnStartBack=Date.now(); try{ aiStartSheet(); }catch(e){ console.error('aiStart',e); } };   // aiApplyDraft поверне на крок 4
      const ad=q('[data-jsadd]'); if(ad) ad.onclick=()=>{ h.startStep=4; saveGoals(); ov.remove(); jnEditor(null,{after:()=>jnStart(4)}); };   // після «Зберегти» — назад у крок 4
      const bk=q('[data-jnback]'); if(bk) bk.onclick=()=>jnStart(step-1);
      q('[data-jnnext]').onclick=()=>{
        if(step===1){
          const text=String(q('#jsLetter').value||'').trim().slice(0,2000);
          if(!text){ q('#jsLetter').focus(); try{ plToast('Напиши хоч кілька речень про точку Б'); }catch(_){} return; }
          const dv=String(q('#jsDate').value||'');
          goalsData.letter={ text, date:/^\d{4}-\d{2}-\d{2}$/.test(dv)?dv:ylDate(L), wishId:L.wishId||'' };
        } else if(step===2){
          h.name=String(q('#jsName').value||'').trim().slice(0,40); h.cls=cls;
        } else if(step===3){
          const hw=+(q('#jsHW')&&q('#jsHW').value); h.hWeek=hw>0?Math.min(112,hw):0;
          const ds=+q('#jsDS').value, de=+q('#jsDE').value; if(de>ds){ p.dayStart=ds; p.dayEnd=de; }
          const bi=q('#jsBal'), amount=bi?parseFloat(String(bi.value||'').replace(',','.')):0;
          // стартовий залишок — лише в прочитаний і порожній Гаманець (інакше задвоїли б хмарні записи)
          if(amount>0 && window.sbUser && window.sbUser() && window.storeKeyReady && window.storeKeyReady('fin_ops') && !walletOps().length){
            try{ const r=startSet(mainCur(), amount); if(r&&r.why) plToast('Стартовий залишок не записано: '+r.why+' Додай його потім у Гаманці.'); }   // поле рахунку, один на валюту (08-finance.js, 08.12.2026)
            catch(e){ console.error('start balance',e); }
          }
        } else if(step===5){
          h.started=ymdLocal(); delete h.startStep;
          saveGoals(); ov.remove(); jnRender(); try{ plToast('Гру почато — успіхів, '+jnName()+'!'); }catch(_){} return;
        }
        h.startStep=step+1;
        if(snap()!==before) saveGoals();   // нічого не змінилось — не перезаписуємо ключ цілком (крок лишиться в памʼяті)
        jnStart(step+1);
      };
    });
  }

  /* ─── НАЛАШТУВАННЯ ГРИ: нічого не скидається саме; лише ці дві дії і лише рукою ─── */
  function jnSettings(){
    actionSheet({title:'Налаштування гри', sub:'Історія днів, місії, гроші й лист не скидаються ніколи — лише те, що вибереш тут.', items:[
      {ic:'refresh', label:'Пройти старт ще раз', sub:'Нічого не видаляє — лише відкриває кроки старту', onClick:()=>jnStart(1)},
      {ic:'edit', label:'Герой: імʼя і клас', onClick:jnHeroSheet},
      {ic:'book', label:'Правила гри', sub:'Що вмикається саме: трекер, серія, скарбничка, зарплата', onClick:()=>{ if(typeof rlBook==='function') rlBook(); }},
      {ic:'wallet', label:'Шаблон зарплати', sub:'Як розкладати дохід по конвертах', onClick:()=>{ if(typeof rlSalaryTpl==='function') rlSalaryTpl(); }},
      {ic:'trash', label:'Скинути налаштування гри', sub:'Герой і бюджет годин; місії та історія лишаються', danger:true, onClick:()=>confirmSheet({
        title:'Скинути налаштування гри?', sub:'Скинуться імʼя героя, клас, бюджет годин і позначка старту. Місії, рівні, історія днів, енергія, гроші й лист лишаються.',
        okLabel:'Скинути', onOk:()=>{ const h=jnHero(); delete h.name; delete h.cls; delete h.hWeek; delete h.started; delete h.startStep; saveGoals(); jnRender(); try{ plToast('Налаштування гри скинуто'); }catch(_){} }})}
    ]});
  }



  // opts: {tab:'day'|'week'|'month', ds:'YYYY-MM-DD'} — так сюди ведуть старі входи в Планер (goPlanner)
  /* 09.12.2026 (крок 4 «одного планера»): екран «Журнал героя» більше не відкривається — усі старі входи
     (goJournal з віджетів, Флоу, нотаток) ведуть у Планер на ту саму вкладку й день. Сам код екрана ще
     лежить нижче і буде прибраний окремим комітом; помічники jn* (goalPct, jnGoalById…) лишаються. */
  function goJournal(opts){ try{
    const o=(opts&&typeof opts==='object')?opts:{};
    if(typeof window.goPlanAt==='function') window.goPlanAt(o.tab||'day',o.ds||'');
    else if(typeof window.goPlan==='function') window.goPlan();
  }catch(e){ console.error('goJournal',e); } }
  { const nj=document.getElementById('navJournal'); if(nj) nj.onclick=goJournal; }
  { const dj=document.querySelector('.dsb-i[data-dnav="journal"]'); if(dj) dj.onclick=goJournal; }
  // дані підтягнулись з хмари — Журнал, якщо відкритий, перемальовується
  try{ document.addEventListener('flowsync',()=>{ const s=document.getElementById('scr-journal'); if(s&&s.classList.contains('active')) jnRender(); }); }catch(_){}
  try{ window.goJournal=goJournal; window.jnRender=jnRender; }catch(_){}
