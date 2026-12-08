  /* ════════ Гаманець: аналітика (08.12.2026, пакет 2 огляду Гаманця) ════════
     Місячні ліміти категорій (80 % і 100 %), «Ризикові витрати» (старі патерни: сума за місяць і днів без них),
     «Запас» (на скільки днів вистачить грошей за середніми витратами), тижневий звіт (категорії, порівняння з минулим
     тижнем, «Подушка»), розбір витрат без категорії, «Готівка».
     При старті НІЧОГО не пише — лише рахує з fin_ops / envelopes / wl_prefs. Пише тільки тапом людини:
     wl_prefs (ліміти, ризикові, свої категорії (до 5) — wlPrefSave, 46-wallet.js), op.cat при розборі (з перевіркою довіри)
     і через ядро (account.create, money.transfer). Гроші — лише головна валюта, як і підсумки місяця. */
  function wiDay(ds){ return new Date(ds+'T12:00:00'); }
  function wiAdd(ds,n){ const d=wiDay(ds); d.setDate(d.getDate()+n); return ymdLocal(d); }
  function wiGap(a,b){ return Math.round((wiDay(b)-wiDay(a))/864e5); }
  const wiSum=L=>Math.round(L.reduce((s,o)=>s+(+o.amount||0),0)*100)/100;
  // справжні витрати головної валюти за дні [from…to] (як підсумки місяця: з конверта — так; поповнення конверта, переказ, звірка — ні)
  function wiExp(from,to){ return (finOps||[]).filter(o=>o&&_isRealExpense(o)&&String(o.date||'')>=from&&String(o.date||'')<=to); }
  function wiCatOk(o){ return !!(o&&o.cat&&wlCat(o.cat)); }

  /* ── ліміти категорій: wl_prefs.lim = {ключ: сума на місяць} ── */
  function wiLims(){ try{ return wlPrefs().lim||{}; }catch(_){ return {}; } }
  function wiCatSpent(k,ym){ return wiSum(wlMonthOps(ym).filter(o=>_isRealExpense(o)&&o.cat===k)); }
  // після запису витрати (ядро money.expense, витрата з конверта): перейшли 80 % чи 100 % — сказати один раз
  function wiLimitCheck(op){
    try{
      if(!op||op.type!=='out'||!op.cat||!_isRealExpense(op)) return;
      const lim=+wiLims()[op.cat]; if(!(lim>0)) return;
      const ym=String(op.date||'').slice(0,7), after=wiCatSpent(op.cat,ym), before=after-(+op.amount||0), nm=wlCatName(op.cat);
      let msg='';
      if(before<lim&&after>=lim) msg=wlT('Ліміт «'+nm+'» на місяць вичерпано: '+wlMoney(after)+' з '+wlMoney(lim)+(after>lim?' · понад на '+wlMoney(after-lim):''),
        '“'+nm+'” monthly limit reached: '+wlMoney(after)+' of '+wlMoney(lim));
      else if(before<lim*0.8&&after>=lim*0.8) msg=wlT('«'+nm+'»: уже '+Math.round(after/lim*100)+'% ліміту — '+wlMoney(after)+' з '+wlMoney(lim)+', лишилось '+wlMoney(lim-after),
        '“'+nm+'”: '+Math.round(after/lim*100)+'% of the limit used');
      if(msg) setTimeout(()=>{ try{ plToast(msg); }catch(_){} },1600);   // після тосту «Записано · Скасувати»
    }catch(e){ console.error('wiLimitCheck',e); }
  }
  window.wiLimitCheck=wiLimitCheck;

  /* ── ризикові витрати (старі патерни) ── */
  function wiRiskKeys(){ return wlCatsAll().filter(c=>wlCatRisk(c.k)).map(c=>c.k); }
  function wiRisk(ym){
    const keys=wiRiskKeys(), isR=o=>_isRealExpense(o)&&keys.includes(o.cat);
    const mo=wlMonthOps(ym).filter(isR), by={};
    mo.forEach(o=>{ by[o.cat]=(by[o.cat]||0)+(+o.amount||0); });
    const last=(finOps||[]).filter(o=>o&&isR(o)).map(o=>String(o.date||'')).filter(Boolean).sort().pop()||'';
    return {keys, sum:wiSum(mo), n:mo.length, by, last, without:last?Math.max(0,wiGap(last,ymdLocal())):null};
  }

  /* ── «Запас»: що є зараз / середні витрати на день за останні до 30 днів ── */
  function wiStock(){
    const td=ymdLocal(), from=wiAdd(td,-29);
    const first=(finOps||[]).filter(o=>o&&_isRealExpense(o)).map(o=>String(o.date||'')).filter(Boolean).sort()[0]||'';
    let have=0; try{ have=(booksOn()?bookBalance('personal'):walletBalance())+Math.max(0,envTotalSaved()); }catch(_){}   // як «Є зараз» на картці
    if(!first) return {have, perDay:0, span:0, days:null};
    const span=Math.max(1,Math.min(30,wiGap(first>from?first:from,td)+1)), spent=wiSum(wiExp(from,td)), perDay=spent/span;
    return {have, perDay, span, spent, days:perDay>0?Math.floor(Math.max(0,have)/perDay):null};
  }

  /* ── тиждень: пн…нд; offset 0 — цей, 1 — минулий ── */
  function wiWeek(offset){ const td=ymdLocal(), dow=(wiDay(td).getDay()+6)%7, mon=wiAdd(td,-dow-7*(offset||0)); return {from:mon, to:wiAdd(mon,6), dow}; }
  function wiByCat(L){ const m=new Map(); L.forEach(o=>{ const k=wiCatOk(o)?o.cat:'_none'; m.set(k,(m.get(k)||0)+(+o.amount||0)); }); return m; }
  function wiCatLabel(k){ if(k==='_none') return wlT('Без категорії','Uncategorized'); const c=wlCat(k); return c?safeEmoji(c.e,'🏷')+' '+wlT(c.uk,c.en):k; }
  // «Подушка»: конверт чи рахунок-накопичення з такою назвою (чи ціллю)
  function wiCushion(){
    const re=/подушк|cushion|emergency/i;
    const e=(envelopes||[]).find(x=>x&&re.test(String(x.name||''))&&!envCur(x));
    if(e) return {name:String(e.name||''), have:envSaved(e), goal:+e.goal||0, kind:'env', id:e.id,
      week:(f,t)=>wiSum((e.ops||[]).filter(o=>o&&o.t==='in'&&String(o.date||'')>=f&&String(o.date||'')<=t))-wiSum((e.ops||[]).filter(o=>o&&o.t==='out'&&String(o.date||'')>=f&&String(o.date||'')<=t))};
    try{ const a=accList().find(x=>x&&!x.ghost&&x.kind==='save'&&(re.test(String(x.name||''))||(x.goal&&re.test(String(x.goal.name||'')))));
      if(a) return {name:String(a.name||''), have:accBalance(a.id), goal:a.goal?+a.goal.amt:0, kind:'acc', id:a.id,
        week:(f,t)=>walletOps().filter(o=>!o._startF&&accOf(o)===a.id&&String(o.date||'')>=f&&String(o.date||'')<=t).reduce((s,o)=>s+(o.type==='in'?+o.amount||0:-(+o.amount||0)),0)}; }catch(_){}
    return null;
  }

  /* ── витрати місяця без категорії (записані до 08.12 чи Боргами/Роботою) ── */
  function wiUncat(ym){ return wlMonthOps(ym).filter(o=>_isRealExpense(o)&&!wiCatOk(o)); }

  /* ════ HTML: плитки на екрані Гаманця ════ */
  function wiHTML(){
    try{
      const ym=wlYm(), w0=wiWeek(0), w1=wiWeek(1);
      const t0=wiSum(wiExp(w0.from,ymdLocal())), t1=wiSum(wiExp(w1.from,wiAdd(w1.from,w0.dow)));   // минулий тиждень — за ті ж дні
      const dlt=t1>0?Math.round((t0-t1)/t1*100):null;
      const st=wiStock(), rk=wiRisk(ym), un=wiUncat(ym), lims=wiLims();
      let h=`<div class="wi-row">
        <button class="wi-t" data-wiweek><small>${esc(wlT('Цей тиждень','This week'))}</small><b>${esc(wlMoney(t0))}</b><em>${dlt===null?esc(wlT('звіт ›','report ›')):esc((dlt>0?'↑ ':dlt<0?'↓ ':'= ')+Math.abs(dlt)+'% '+wlT('до минулого','vs last'))}</em></button>
        <button class="wi-t" data-wistock><small>${esc(wlT('Запас','Runway'))}</small><b>${st.days===null?'—':esc(st.days+' '+pluralUk(st.days,'день','дні','днів'))}</b><em>${st.perDay>0?esc('≈ '+wlMoney(st.perDay)+wlT('/день','/day')):esc(wlT('мало записів','not enough data'))}</em></button>
        <button class="wi-t risk${rk.sum>0?' on':''}" data-wirisk><small>${esc(wlT('Ризикові','Risky'))}</small><b>${esc(wlMoney(rk.sum))}</b><em>${rk.without===null?esc(un.length?wlT('розбери витрати без категорії','sort uncategorized first'):wlT('жодної — так тримати','none so far')):esc(rk.without+' '+pluralUk(rk.without,'день','дні','днів')+wlT(' без них',' without'))}</em></button>
      </div>`;
      const L=Object.keys(lims).filter(k=>wlCat(k));
      if(L.length){
        h+=`<div class="wl-sec"><span>${esc(wlT('Ліміти категорій','Category limits'))}</span><button data-wicats>${esc(wlT('налаштувати ›','edit ›'))}</button></div><div class="wi-lims">`+
          L.map(k=>{ const lim=+lims[k], sp=wiCatSpent(k,ym), p=lim>0?sp/lim:0, cls=p>=1?' over':p>=0.8?' warn':'';
            return `<div class="wi-lim${cls}"><span>${esc(wiCatLabel(k))}</span><span class="wi-bar" aria-hidden="true"><i style="width:${Math.min(100,Math.round(p*100))}%"></i></span><b>${esc(wlMoney(sp))} / ${esc(wlMoney(lim))}</b></div>`; }).join('')+`</div>`;
      } else h+=`<button class="wl-link" data-wicats>${esc(wlT('Задати ліміти категорій на місяць ›','Set monthly category limits ›'))}</button>`;
      if(un.length) h+=`<button class="wi-un" data-wiun><span>🏷</span><span><b>${esc(un.length+' '+pluralUk(un.length,'витрата','витрати','витрат')+wlT(' без категорії',' uncategorized'))}</b><small>${esc(wlT('розібрати — тоді видно ліміти й ризикові','sort them to see limits and risky spending'))}</small></span><i aria-hidden="true">›</i></button>`;
      return h;
    }catch(e){ console.error('wiHTML',e); return ''; }
  }
  function wiBind(c){
    const on=(sel,fn)=>c.querySelectorAll(sel).forEach(b=>b.onclick=fn);
    on('[data-wiweek]',()=>wiWeekSheet()); on('[data-wistock]',()=>wiStockSheet()); on('[data-wirisk]',()=>wiRiskSheet());
    on('[data-wicats]',()=>wiCatsSheet()); on('[data-wiun]',()=>wiUncatSheet());
  }

  /* ════ Шторки ════ */
  function wiWeekSheet(){
    const w0=wiWeek(0), w1=wiWeek(1), td=ymdLocal();
    const A=wiByCat(wiExp(w0.from,td)), B=wiByCat(wiExp(w1.from,w1.to)), Bs=wiByCat(wiExp(w1.from,wiAdd(w1.from,w0.dow)));
    const keys=[...new Set([...A.keys(),...B.keys()])].sort((x,y)=>(A.get(y)||0)-(A.get(x)||0)||(B.get(y)||0)-(B.get(x)||0));
    const tA=[...A.values()].reduce((s,v)=>s+v,0), tB=[...B.values()].reduce((s,v)=>s+v,0), tBs=[...Bs.values()].reduce((s,v)=>s+v,0);
    const arrow=(a,b)=>b>0?(a>b?'↑ '+Math.round((a-b)/b*100)+'%':a<b?'↓ '+Math.round((b-a)/b*100)+'%':'='):(a>0?wlT('нове','new'):'');
    const cu=wiCushion(), rk=wiRisk(wlYm()), rkW=wiSum(wiExp(w0.from,td).filter(o=>rk.keys.includes(o.cat)));
    const cuHTML=cu?(()=>{ const p=cu.goal>0?Math.max(0,Math.min(100,Math.round(cu.have/cu.goal*100))):0, wk=Math.round(cu.week(w0.from,td)*100)/100;
        return `<div class="wi-cu"><div class="wi-cu-h"><span>💰 ${esc(cu.name)}</span><b>${esc(wlMoney(cu.have))}${cu.goal?' / '+esc(wlMoney(cu.goal)):''}</b></div>
          ${cu.goal?`<span class="wi-bar" aria-hidden="true"><i style="width:${p}%"></i></span>`:''}
          <small>${esc((cu.goal?p+'% · ':'')+(wk>0?wlT('цього тижня +','this week +')+wlMoney(wk):wk<0?wlT('цього тижня −','this week −')+wlMoney(-wk):wlT('цього тижня без поповнень','no top-ups this week')))}</small></div>`; })()
      :`<div class="wi-cu"><small>${esc(wlT('Створи конверт «Подушка» (запас на 3–6 місяців) — тут буде видно, як він росте.','Create a “Cushion” envelope to track it here.'))}</small></div>`;
    jnOverlay(`<div class="jn-ed-h"><b>${esc(wlT('Тиждень','Week'))} · ${esc(jnDateTxt(w0.from))} – ${esc(jnDateTxt(w0.to))}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <div class="wi-wk-top"><div><small>${esc(wlT('Цей тиждень','This week'))}</small><b>${esc(wlMoney(tA))}</b></div><div><small>${esc(wlT('Минулий за ті ж дні','Last week, same days'))}</small><b>${esc(wlMoney(tBs))}</b></div><div><small>${esc(wlT('Минулий увесь','Last week, total'))}</small><b>${esc(wlMoney(tB))}</b></div></div>
      <div class="wl-sec"><span>${esc(wlT('За категоріями','By category'))}</span><span class="wl-hist-s">${esc(wlT('цей · минулий','this · last'))}</span></div>
      ${keys.length?`<div class="wi-wk">${keys.map(k=>{ const a=Math.round((A.get(k)||0)*100)/100, b=Math.round((B.get(k)||0)*100)/100;
        return `<div class="wi-wk-r${rk.keys.includes(k)?' risk':''}"><span>${esc(wiCatLabel(k))}</span><b>${esc(wlMoney(a))}</b><small>${esc(wlMoney(b))}</small><em>${esc(arrow(a,b))}</em></div>`; }).join('')}</div>`
        :`<div class="dy-empty"><span>${esc(wlT('За два тижні витрат нема.','No spending in two weeks.'))}</span></div>`}
      ${rk.keys.length?`<small class="mo-note">${esc(wlT('Ризикові цього тижня: ','Risky this week: ')+wlMoney(rkW)+(rk.without===null?'':' · '+rk.without+' '+pluralUk(rk.without,'день','дні','днів')+wlT(' без них',' without')))}</small>`:''}
      <div class="wl-sec"><span>${esc(wlT('Подушка','Cushion'))}</span></div>${cuHTML}`, ()=>{});
  }
  function wiStockSheet(){
    const s=wiStock(), until=s.days!==null?wiAdd(ymdLocal(),s.days):'';
    actionSheet({title:wlT('Запас','Runway')+(s.days!==null?' · '+s.days+' '+pluralUk(s.days,'день','дні','днів'):''),
      sub:s.perDay>0?wlT('Є зараз '+wlMoney(s.have)+' (з конвертами). Середні витрати за '+s.span+' '+pluralUk(s.span,'день','дні','днів')+' — '+wlMoney(s.perDay)+' на день. На такому темпі грошей вистачить приблизно до '+jnDateTxt(until)+'.',
          'You have '+wlMoney(s.have)+'. Average spend '+wlMoney(s.perDay)+'/day over '+s.span+' days — enough until about '+until+'.')
        :wlT('Запиши кілька витрат — тоді порахую, на скільки днів вистачить грошей.','Record a few expenses first.'),
      items:[{ic:'target', label:wlT('Тижневий звіт','Weekly report'), onClick:()=>wiWeekSheet()}]});
  }
  function wiRiskSheet(){
    const ym=wlYm(), rk=wiRisk(ym), y=+ym.slice(0,4), m=+ym.slice(5,7), prev=m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0'), rp=wiRisk(prev);
    const lines=rk.keys.map(k=>wiCatLabel(k)+': '+wlMoney(rk.by[k]||0)).join(' · ');
    actionSheet({title:wlT('Ризикові витрати · ','Risky spending · ')+MO_NAMES[m-1].toLowerCase()+' · '+wlMoney(rk.sum),
      sub:(rk.keys.length?lines:wlT('Жодна категорія не позначена ризиковою.','No category is marked risky.'))
        +(rk.without===null?wlT(' · ще жодної такої витрати',' · none yet'):wlT(' · без них уже ',' · ')+rk.without+' '+pluralUk(rk.without,'день','дні','днів')+(rk.without?'':wlT(' (сьогодні була)',' (today)')))
        +(rp.sum>0?wlT(' · минулого місяця '+wlMoney(rp.sum),' · last month '+wlMoney(rp.sum)):''),
      items:[{ic:'edit', label:wlT('Які категорії ризикові','Which categories are risky'), sub:wlT('старі патерни, від яких відходиш','old patterns you are leaving behind'), onClick:()=>wiRiskPick()},
        {ic:'target', label:wlT('Ліміт на ризикові','Limit for risky'), sub:wlT('напр. €0 — і застосунок скаже на першій же витраті','e.g. 0 to be warned at once'), onClick:()=>wiCatsSheet()}]});
  }
  function wiRiskPick(){
    const keys=wiRiskKeys();
    actionSheet({title:wlT('Ризикові категорії','Risky categories'), sub:wlT('Тап — позначити чи зняти. Їх сума й «днів без» — на плитці.','Tap to toggle.'),
      items:wlCatsAll().map(c=>({ic:keys.includes(c.k)?'target':'plus', label:safeEmoji(c.e,'🏷')+' '+wlT(c.uk,c.en)+(keys.includes(c.k)?wlT(' · ризикова',' · risky'):''),
        onClick:()=>{ const nk=keys.includes(c.k)?keys.filter(x=>x!==c.k):keys.concat(c.k); if(wlPrefSave({risk:nk})===false) return; try{ renderFinance(); }catch(_){} wiRiskPick(); }}))});
  }
  // категорії: ліміт, ризикова, свої (до 6)
  function wiCatsSheet(){
    const lims=wiLims(), ym=wlYm(), cats=wlCatsAll();
    const P=wlPrefs(), custom=P.cats||[];
    actionSheet({title:wlT('Категорії й ліміти','Categories & limits'), sub:wlT('Ліміт — на місяць, діє щомісяця, доки не зміниш. Попереджу на 80 % і 100 %.','Monthly limit; warns at 80% and 100%.'),
      items:cats.map(c=>{ const lim=+lims[c.k]||0, sp=wiCatSpent(c.k,ym);
        return {ic:lim?'target':'plus', label:safeEmoji(c.e,'🏷')+' '+wlT(c.uk,c.en)+(wlCatRisk(c.k)?' · ⚠':''), sub:(lim?wlMoney(sp)+' / '+wlMoney(lim):wlT('без ліміту','no limit'))+(sp&&!lim?' · '+wlMoney(sp)+wlT(' цього місяця',' this month'):''),
          onClick:()=>wiCatMenu(c.k)}; })
        .concat(custom.length<5?[{ic:'plus', label:wlT('＋ Своя категорія','＋ Own category'), onClick:()=>wiCatNew()}]:[])});
  }
  function wiCatMenu(k){
    const c=wlCat(k); if(!c) return; const lim=+wiLims()[k]||0, risk=wlCatRisk(k);
    const items=[{ic:'edit', label:lim?wlT('Змінити ліміт · ','Change limit · ')+wlMoney(lim):wlT('Задати ліміт на місяць','Set a monthly limit'), onClick:()=>inputModal({title:wlT('Ліміт «'+c.uk+'» на місяць, '+curSym()+' (0 — прибрати)','Monthly limit, '+curSym()+' (0 — off)'), value:lim?String(lim):'', placeholder:'300', onOk:v=>{
        const n=Math.round(parseFloat(String(v||'0').replace(/\s/g,'').replace(',','.'))||0); if(!(n>=0&&n<1e7)){ plToast(wlT('Вкажи суму','Enter an amount')); return; }
        const L=Object.assign({},wiLims()); if(n>0) L[k]=n; else delete L[k];
        if(Object.keys(L).length>12){ plToast(wlT('Лімітів уже 12 — прибери якийсь','Too many limits')); return; }
        if(wlPrefSave({lim:L})===false) return; try{ renderFinance(); }catch(_){} plToast(n?wlT('Ліміт «'+c.uk+'»: '+wlMoney(n)+' на місяць','Limit set'):wlT('Ліміт прибрано','Limit removed')); }})},
      {ic:risk?'refresh':'target', label:risk?wlT('Зняти позначку «ризикова»','Unmark risky'):wlT('Позначити ризиковою','Mark as risky'), sub:wlT('старий патерн — рахувати окремо й лічити дні без','old pattern — counted separately'), onClick:()=>{
        const keys=wiRiskKeys(), nk=risk?keys.filter(x=>x!==k):keys.concat(k); if(wlPrefSave({risk:nk})===false) return; try{ renderFinance(); }catch(_){} }}];
    if(c.custom) items.push({ic:'trash', label:wlT('Прибрати категорію','Remove category'), sub:wlT('записи лишаться, але покажуться як «Інше»','entries stay, shown as Other'), danger:true, onClick:()=>confirmSheet({title:wlT('Прибрати «'+c.uk+'»?','Remove?'), okLabel:wlT('Прибрати','Remove'), onOk:()=>{
      const P=wlPrefs(), L=Object.assign({},P.lim||{}); delete L[k];
      if(wlPrefSave({cats:(P.cats||[]).filter(x=>x.k!==k), lim:L, ...(Array.isArray(P.risk)?{risk:P.risk.filter(x=>x!==k)}:{})})===false) return; try{ renderFinance(); }catch(_){} }})});
    actionSheet({title:safeEmoji(c.e,'🏷')+' '+wlT(c.uk,c.en), items});
  }
  function wiCatNew(after){
    inputModal({title:wlT('Назва категорії (до 12 літер)','Category name (≤12)'), placeholder:wlT('Напр. Кафе','E.g. Cafe'), emoji:true, onOk:(v,em)=>{
      const n=String(v||'').replace(/[\r\n\t]+/g,' ').trim().slice(0,12); if(!n) return;
      if(wlCatKey(n)){ plToast(wlT('Така категорія вже є','Already exists')); return; }
      const P=wlPrefs(); if((P.cats||[]).length>=5){ plToast(wlT('Своїх категорій уже 5','Already 5 own categories')); return; }
      const k='c_'+Date.now().toString(36).slice(-6)+Math.random().toString(36).slice(2,4);
      if(wlPrefSave({cats:(P.cats||[]).concat({k, e:em?String(em).slice(0,4):'🏷', n})})===false) return;
      try{ renderFinance(); }catch(_){} plToast(wlT('Категорію «'+n+'» додано','Category added')); if(typeof after==='function') after(k); }});
  }
  /* розбір витрат без категорії: здогадка з підпису — один тап «✓», або свій вибір. Пише op.cat (дія людини, після звірки з хмарою). */
  function wiUncatSheet(){
    const ym=wlYm(), L=wiUncat(ym).slice().reverse().slice(0,40);
    if(!L.length){ plToast(wlT('Усі витрати місяця вже з категорією','All sorted')); try{ renderFinance(); }catch(_){} return; }
    const guess=L.map(o=>wlCatGuess(o.label)), nG=guess.filter(Boolean).length;
    jnOverlay(`<div class="jn-ed-h"><b>${esc(wlT('Без категорії · ','Uncategorized · ')+L.length)}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="dy-fm-sub">${esc(wlT('Тап по запису — вибрати категорію. «✓» — погодитись із підказкою.','Tap to pick a category; ✓ accepts the hint.'))}</small>
      ${nG>1?`<button class="mo-set" data-wiuall>${esc(wlT('Погодитись з усіма підказками · '+nG,'Accept all hints · '+nG))}</button>`:''}
      <div class="wi-un-l">${L.map((o,i)=>`<div class="wi-un-r"><button class="wi-un-b" data-wiupick="${i}"><b>${esc(String(o.label||'—'))}</b><small>${esc(jnDateTxt(String(o.date||''))+' · −'+wlMoney(+o.amount||0))}</small></button>${guess[i]?`<button class="wi-un-g" data-wiuok="${i}" aria-label="${esc(wlT('Погодитись: ','Accept: ')+wlCatName(guess[i]))}">✓ ${esc(wiCatLabel(guess[i]))}</button>`:''}</div>`).join('')}</div>`, ov=>{
      const set=(pairs)=>{
        if(!accTrusted()){ plToast(wlT('Гаманець ще звіряється з хмарою — спробуй за хвилину','Still syncing')); return false; }
        // той самий обʼєкт, якщо він ще в масиві; інакше (масив перечитано синком) — за id, і лише якщо id є й один (рецензія 09.12)
        let n=0; pairs.forEach(([o,k])=>{ let q=(finOps||[]).includes(o)?o:null;
          if(!q&&o&&o.id!=null&&String(o.id)!==''){ const hs=(finOps||[]).filter(x=>x&&String(x.id)===String(o.id)); if(hs.length===1) q=hs[0]; }
          if(q&&!wiCatOk(q)&&wlCat(k)){ q.cat=k; n++; } });
        if(n){ saveFinOps(); try{ renderFinance(); }catch(_){} }
        return n; };
      ov.querySelectorAll('[data-wiuok]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.wiuok; if(set([[L[i],guess[i]]])!==false){ ov.remove(); wiUncatSheet(); } });
      ov.querySelectorAll('[data-wiupick]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.wiupick;
        actionSheet({title:String(L[i].label||'')+' · −'+wlMoney(+L[i].amount||0), items:wlCatsAll().map(c=>({ic:'target', label:safeEmoji(c.e,'🏷')+' '+wlT(c.uk,c.en), onClick:()=>{ if(set([[L[i],c.k]])!==false){ ov.remove(); wiUncatSheet(); } }}))}); });
      // «усі» — спершу свіжі записи з хмари (видалене на іншому пристрої не повернеться через нашу правку); далі ті самі записи за id
      { const all=ov.querySelector('[data-wiuall]'); if(all) all.onclick=async ()=>{ all.disabled=true;
        if(!(await wiPull())){ all.disabled=false; return; }
        const n=set(L.map((o,i)=>[{id:o.id},guess[i]]).filter(p=>p[1]&&p[0].id!=null)); if(n!==false){ ov.remove(); plToast(wlT('Розібрано: ','Sorted: ')+n); wiUncatSheet(); } }; }
    });
  }

  /* ════ «Готівка»: рахунок видно одразу; зняття = переказ + комісія (ядро money.transfer) ════ */
  // свіжі дані з хмари перед правкою, яку інший пристрій міг щойно зробити по-своєму (як «Звірити баланс»); гість — без пулу
  async function wiPull(){
    try{ if(window.sbUser&&window.sbUser()&&typeof window.sbPullAndLoad==='function'){ const ok=await window.sbPullAndLoad(); if(!ok){ plToast(wlT('Хмара не відповіла — нічого не змінено. Перевір звʼязок.','Cloud did not answer — nothing changed.')); return false; } } }
    catch(_){ plToast(wlT('Хмара не відповіла — нічого не змінено.','Cloud did not answer.')); return false; }
    return true;
  }
  function wiCashAcc(){ try{ return accList().find(a=>a&&!a.ghost&&/^(готівка|cash)$/i.test(String(a.name||'').trim()))||null; }catch(_){ return null; } }
  async function wiCashCreate(then){
    if(!(await wiPull())) return;   // інший пристрій міг щойно створити «Готівку» — тоді не дублюємо
    { const c=wiCashAcc(); if(c){ try{ renderFinance(); }catch(_){} if(typeof then==='function') then(c.id); return; } }
    window.Core.run('account.create',{name:wlT('Готівка','Cash'), kind:'spend'},{undo:false}).then(r=>{ try{ renderFinance(); }catch(_){} if(r&&r.ok&&typeof then==='function') then(r.key); }).catch(e=>console.error('cash create',e));
  }
  function wiWithdraw(){
    const go=cashId=>{
      const from=(()=>{ try{ return wlDefAcc(bookActive()); }catch(_){ return 'main'; } })(), fa=accById(from)||{name:''};
      inputModal({title:wlT('Зняти готівку з «'+fa.name+'», '+curSym(),'Withdraw cash, '+curSym()), placeholder:'100', onOk:v=>{
        const amount=Math.round(parseFloat(String(v||'').replace(/\s/g,'').replace(',','.'))*100)/100; if(!(amount>0)){ plToast(wlT('Вкажи суму','Enter an amount')); return; }
        inputModal({title:wlT('Комісія банку, '+curSym()+' (0 — без комісії)','Bank fee (0 — none)'), value:'0', placeholder:'0', onOk:f=>{
          const fee=Math.round((parseFloat(String(f||'0').replace(/\s/g,'').replace(',','.'))||0)*100)/100; if(!(fee>=0)){ plToast(wlT('Вкажи суму','Enter an amount')); return; }
          window.Core.run('money.transfer',{from, to:cashId, amount, fee}).then(()=>{ try{ renderFinance(); }catch(_){} }).catch(e=>console.error('withdraw',e)); }}); }});
    };
    const c=wiCashAcc(); if(c){ go(c.id); return; }
    wiCashCreate(id=>{ const c2=wiCashAcc(); go(c2?c2.id:id); });
  }
  window.wiWithdraw=wiWithdraw;
