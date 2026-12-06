  /* ════════ «Зараз» на Огляді (78-now.js, 06.12.2026, варіант А) ════════
     Перше, що видно на Огляді: ОДНА наступна дія великим планом, до трьох ☆ головних справ дня з Плану
     і «N прострочених · розібрати ›». Задум — з огляду «незрозуміло, що робити далі»; макет — у чаті 06.12.
     Нових даних нема — лише читання:
       наступна дія — fcCands() «Фокусу» (55-focus.js): за розкладом зараз → далі сьогодні → пропущені → крок місії;
       ☆ — поле star блоків і справ Плану (65-plan.js), як у «Головне сьогодні»;
       прострочені — блоки минулих 30 днів і справи «на день» з датою до сьогодні, не виконані.
     Пише лише після тапу людини і тими самими шляхами, що й деінде:
       «Почати» / «✓» — fcStart / fcDone «Фокусу» (той самий таймер, досвід і серія);
       ☆-рядок і розбір прострочених — Core.run('plan.done' | 'plan.edit' toDs | 'plan.remove') з «Скасувати».
     Обов'язкового ранкового розбору нема — свідомо (аудит СДВГ 12.10: без бар'єрів і докорів).
     Увечері (з 19:00, година — на пристрої) картка стає «Підсумком дня» — див. nwEveHTML нижче. */

  const NW_T={
    uk:{now:'Наступна дія', focus:'Фокус', start:'Почати', min:'хв', done:'Зроблено', running:'Іде таймер',
      open:'Відкрити', empty:'Що одне зробиш зараз?', pick:'Обрати', starHint:'Познач ☆ до трьох головних у Плані',
      topSub:'головне сьогодні', over:n=>n+' '+pluralUk(n,'прострочена','прострочені','прострочених'), sort:'розібрати',
      odTitle:'Прострочене', odSub:'Що з кожною: ↷ на сьогодні · ✓ уже зроблено · ✕ прибрати',
      odToday:'На сьогодні', odDone:'Зроблено', odDel:'Прибрати', odAll:'Усе на сьогодні', odEmpty:'Усе розібрано 🙌',
      allMoved:n=>'На сьогодні перенесено: '+n, skipped:n=>' · не вийшло: '+n, wait:'Дані ще звіряються — спробуй за хвилину',
      eve:'Підсумок дня', since:h=>'з '+h+':00', back:'← Зараз', eveLink:'🌙 Підсумок дня', doneOf:(a,b)=>'Зроблено '+a+' з '+b,
      notDone:'Не зроблено', tmr:'↷ завтра', restTmr:'↷ Решту на завтра', spent:'Витрачено', perDay:'на день ≈ ', noSpend:'Сьогодні без витрат',
      diaPh:'Один рядок у щоденник…', finish:'Завершити день', finished:'День завершено ✓', night:'Добраніч. Завтра картка знову покаже, що далі.',
      movedTmr:n=>'На завтра: '+n, hourQ:'З котрої години показувати підсумок? (0–23)', hourBad:'Година від 0 до 23', nothing:'Сьогодні в Плані справ не було', more:n=>'і ще '+n},
    en:{now:'Next action', focus:'Focus', start:'Start', min:'min', done:'Done', running:'Timer running',
      open:'Open', empty:'What one thing will you do now?', pick:'Choose', starHint:'Star up to three key tasks in the Plan',
      topSub:'key task today', over:n=>n+' overdue', sort:'sort out',
      odTitle:'Overdue', odSub:'For each: ↷ to today · ✓ already done · ✕ remove',
      odToday:'To today', odDone:'Done', odDel:'Remove', odAll:'All to today', odEmpty:'All sorted 🙌',
      allMoved:n=>'Moved to today: '+n, skipped:n=>' · failed: '+n, wait:'Still syncing — try again in a minute',
      eve:'Day review', since:h=>'from '+h+':00', back:'← Now', eveLink:'🌙 Day review', doneOf:(a,b)=>'Done '+a+' of '+b,
      notDone:'Not done', tmr:'↷ tomorrow', restTmr:'↷ Rest to tomorrow', spent:'Spent', perDay:'a day ≈ ', noSpend:'No spending today',
      diaPh:'One line for the diary…', finish:'Finish the day', finished:'Day finished ✓', night:'Good night. Tomorrow the card will show what’s next.',
      movedTmr:n=>'To tomorrow: '+n, hourQ:'From what hour to show the review? (0–23)', hourBad:'An hour from 0 to 23', nothing:'No Plan tasks today', more:n=>'and '+n+' more'}};
  const nwT=k=>{ let l='uk'; try{ l=(window.flowLang&&window.flowLang())==='en'?'en':'uk'; }catch(_){} return (NW_T[l]||NW_T.uk)[k]; };

  function nwReady(){ try{ return typeof fcReady!=='function'||fcReady(); }catch(_){ return false; } }

  /* ☆ головні на сьогодні — лише читання (без plBlocksFor: той створює порожній масив дня) */
  function nwStars(){
    const td=ymdLocal(), p=plData(), out=[];
    (((p.blocksByDay||{})[td])||[]).forEach(b=>{ if(b&&b.star&&String(b.t||'').trim()) out.push({kind:'b', id:String(b.id), ds:td, t:b.t, done:!!b.done, ref:b}); });
    (p.tasks||[]).forEach(t=>{ try{ if(t&&t.star&&pnTaskOn(t,td)) out.push({kind:'t', id:String(t.id), ds:pnTaskDate(t)||td, t:t.t, done:!!t.done, ref:t}); }catch(_){} });
    return out.slice(0,3);
  }
  /* прострочене: блоки минулих 30 днів (без повторів із шаблону — їх не переносять) і справи «на день» з минулою датою */
  function nwOverdue(){
    const td=ymdLocal(), from=ymdLocal(new Date(Date.now()-30*864e5)), p=plData(), out=[];
    const bbd=p.blocksByDay||{};
    Object.keys(bbd).forEach(ds=>{ if(!(ds<td&&ds>=from)) return;
      // звичку не переносять: її пропуск видно в трекері цілі (блок із link.type 'habit')
      (Array.isArray(bbd[ds])?bbd[ds]:[]).forEach(b=>{ if(b&&!b.done&&!b.fromRecur&&!(b.link&&b.link.type==='habit')&&typeof b.id==='string'&&String(b.t||'').trim()) out.push({kind:'b', ds, id:b.id, t:String(b.t), ref:b}); }); });
    (p.tasks||[]).forEach(t=>{ if(!t||t.done||t.scope!=='day'||t.slotted||t.id==null) return;
      const d=typeof pnTaskDate==='function'?pnTaskDate(t):String(t.date||'');
      if(d){ if(d<td) out.push({kind:'t', ds:d, id:String(t.id), t:String(t.t||''), ref:t}); }
      // справа, швидко записана у «Вхідні» (inbox:true, без дати): ds — день запису, лише для віку
      else if(t.inbox&&String(t.t||'').trim()) out.push({kind:'t', ds:pnInboxDay(t), id:String(t.id), t:String(t.t||''), cap:true, ref:t}); });
    return out.sort((a,b)=>a.ds<b.ds?1:a.ds>b.ds?-1:0);
  }

  let nwMain=null;   // справа, що зараз на картці (для «Почати» / «✓»)
  function nwHTML(){
    const r=typeof fcRun==='function'?fcRun():null;
    let c=null; try{ c=(!r&&nwReady()&&typeof fcCands==='function')?fcCands()[0]||null:null; }catch(_){}
    // розкладу нема — наступною дією стає перша невиконана ☆ справа Плану
    const allStars=nwStars();
    if(!c&&!r){ const s0=allStars.find(s=>!s.done); if(s0) c={kind:'star', s:s0, t:s0.t, sub:'☆ '+nwT('topSub')}; }
    nwMain=c;
    const mainId=c&&c.kind==='block'?String(c.b.id):c&&c.kind==='star'?c.s.id:'';
    const stars=allStars.filter(s=>s.id!==mainId), od=nwOverdue().length;
    const dur=typeof fcDur!=='undefined'?fcDur:15;
    let main;
    if(r) main=`<b class="nw-t">${esc(String(r.t||''))}</b><small class="nw-s">◎ ${esc(nwT('running'))}</small>
      <div class="nw-acts"><button class="nw-go" data-nwfocus>${esc(nwT('open'))}</button></div>`;
    else if(c) main=`<b class="nw-t">${esc(String(c.t||''))}</b>${c.sub?`<small class="nw-s">${esc(String(c.sub))}</small>`:''}
      <div class="nw-acts"><button class="nw-go" data-nwgo>${esc(nwT('start'))} · ${dur} ${esc(nwT('min'))}</button><button class="nw-ok" data-nwdone aria-label="${esc(nwT('done')+': '+String(c.t||''))}">✓</button></div>`;
    else main=`<b class="nw-t">${esc(nwT('empty'))}</b>
      <div class="nw-acts"><button class="nw-go" data-nwfocus>${esc(nwT('pick'))}</button></div>`;
    const starRows=stars.length?`<ul class="nw-top">${stars.map(s=>`<li><button class="nw-st${s.done?' on':''}" data-nwst="${s.kind}:${esc(s.id)}" data-ds="${esc(s.ds)}" aria-pressed="${s.done}" aria-label="${esc((s.done?nwT('done')+': ':'☆ ')+String(s.t||''))}"><i aria-hidden="true">${s.done?'✓':'☆'}</i><span>${esc(String(s.t||''))}</span></button></li>`).join('')}</ul>`
      :`<button class="nw-lnk" data-nwplan>☆ ${esc(nwT('starHint'))} ›</button>`;
    return `<div class="nw-h"><span>${esc(nwT('now'))}</span><button class="nw-fc" data-nwfocus>◎ ${esc(nwT('focus'))}</button></div>
      ${main}${starRows}
      ${od?`<button class="nw-lnk nw-over" data-nwover>${esc(nwT('over')(od))} · ${esc(nwT('sort'))} ›</button>`:''}
      ${new Date().getHours()>=nwEveH()?`<button class="nw-lnk" data-nweve>${esc(nwT('eveLink'))} ›</button>`:''}`;
  }
  /* ── Вечір (06.12.2026, варіант Б): після години H (типово 19) картка стає «Підсумком дня» ──
     Стан — лише цього пристрою (localStorage, як focus_run): година, «← Зараз» на сьогодні, «день завершено».
     Записи — лише після тапу і лише через ядро: plan.edit toDs (на завтра), diary.add (дописує рядок, «Скасувати»). */
  const nwLS=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k)||''; if(v===null) localStorage.removeItem(k); else localStorage.setItem(k,String(v)); }catch(_){ return ''; } };
  function nwEveH(){ const h=parseInt(nwLS('nw_eve_h'),10); return h>=0&&h<=23?h:19; }
  function nwEveOn(){ const td=ymdLocal(); return new Date().getHours()>=nwEveH()&&nwLS('nw_eve_off')!==td; }
  function nwTmr(){ const d=new Date(); d.setDate(d.getDate()+1); return ymdLocal(d); }
  // справи сьогодні — лише читання: блоки дня і справи «на день» (разом із тими, що прийшли з минулих днів)
  function nwDayItems(){
    const td=ymdLocal(), p=plData(), out=[];
    (((p.blocksByDay||{})[td])||[]).forEach(b=>{ if(b&&String(b.t||'').trim()&&b.id!=null) out.push({kind:'b', id:String(b.id), ds:td, t:String(b.t), done:!!b.done, fixed:!!b.fromRecur||typeof b.id!=='string'}); });
    (p.tasks||[]).forEach(t=>{ try{ if(t&&t.id!=null&&pnTaskOn(t,td)) out.push({kind:'t', id:String(t.id), ds:pnTaskDate(t)||td, t:String(t.t||''), done:!!t.done, fixed:false}); }catch(_){} });
    return out;
  }
  function nwDayMoney(){
    let ops=[]; try{ ops=wlDayOps(ymdLocal()).filter(o=>_isRealExpense(o)&&opInBook(o,'personal')); }catch(_){}
    const sum=Math.round(ops.reduce((a,o)=>a+(+o.amount||0),0)*100)/100, by=new Map();
    ops.forEach(o=>{ const c=typeof wlCat==='function'?wlCat(o.cat):null, k=c?wlT(c.uk,c.en):String(o.label||'').slice(0,24)||'—'; by.set(k,(by.get(k)||0)+(+o.amount||0)); });
    let per=0; try{ per=wlCanSpend(wlYm()).perDay||0; }catch(_){}
    return {sum, per, top:[...by.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3)};
  }
  function nwEveHTML(){
    const td=ymdLocal(), items=nwDayItems(), done=items.filter(x=>x.done), open=items.filter(x=>!x.done), m=nwDayMoney();
    const head=`<div class="nw-h"><span>🌙 ${esc(nwT('eve'))} <button class="nw-fc nw-hr" data-nwhour>${esc(nwT('since')(nwEveH()))}</button></span><button class="nw-fc" data-nwback>${esc(nwT('back'))}</button></div>`;
    const sumLine=items.length?`${esc(nwT('doneOf')(done.length,items.length))}`:esc(nwT('nothing'));
    const money=m.sum>0?`<div class="nw-ev-m"><b>${esc(nwT('spent'))} ${esc(wlMoney(m.sum))}</b>${m.per>0?`<small>${esc(nwT('perDay'))}${esc(wlMoney(m.per))}</small>`:''}
        ${m.top.length?`<small>${m.top.map(([k,v])=>esc(k)+' '+esc(wlMoney(v))).join(' · ')}</small>`:''}</div>`
      :`<div class="nw-ev-m"><small>${esc(nwT('noSpend'))}</small></div>`;
    if(nwLS('nw_eve_done')===td)
      return head+`<b class="nw-t">${esc(nwT('finished'))}</b><small class="nw-s">${sumLine}${m.sum>0?' · '+esc(nwT('spent').toLowerCase())+' '+esc(wlMoney(m.sum)):''}</small><p class="nw-ev-n">${esc(nwT('night'))}</p>`;
    const movable=open.filter(x=>!x.fixed);
    return head+`<b class="nw-t">${sumLine}</b>
      ${done.length?`<small class="nw-s">✓ ${done.slice(0,4).map(x=>esc(x.t)).join(' · ')}</small>`:''}
      ${open.length?`<ul class="nw-top">${open.slice(0,4).map(x=>`<li class="nw-ev-r"><span>${esc(x.t)}</span>${x.fixed?'':`<button class="nw-fc" data-nwtmr="${esc(x.id)}" data-ds="${esc(x.ds)}" aria-label="${esc(nwT('tmr')+': '+x.t)}">${esc(nwT('tmr'))}</button>`}</li>`).join('')}</ul>
        ${open.length>4?`<small class="nw-s">${esc(nwT('more')(open.length-4))}</small>`:''}
        ${movable.length>1?`<button class="nw-lnk nw-over" data-nwrest>${esc(nwT('restTmr'))}${movable.length>4?' · '+movable.length:''}</button>`:''}`:''}
      ${money}
      <label class="nw-ev-d"><span class="sr-only">${esc(nwT('diaPh'))}</span><input id="nwDia" maxlength="600" placeholder="${esc(nwT('diaPh'))}" autocomplete="off"></label>
      <div class="nw-acts"><button class="nw-go" data-nwfin>${esc(nwT('finish'))}</button></div>`;
  }
  function nwEveBind(card){
    const on=(sel,fn)=>card.querySelectorAll(sel).forEach(b=>b.onclick=e=>{ e.stopPropagation(); fn(b); });
    on('[data-nwback]',()=>{ nwLS('nw_eve_off',ymdLocal()); nwRender(); });
    on('[data-nwhour]',()=>{ try{ inputModal({title:nwT('hourQ'), value:String(nwEveH()), placeholder:'19', onOk:v=>{
      const h=parseInt(String(v||'').trim(),10); if(!(h>=0&&h<=23)){ try{ plToast(nwT('hourBad')); }catch(_){} return; } nwLS('nw_eve_h',h); nwRender(); }}); }catch(_){} });
    on('[data-nwtmr]',b=>{ if(b.disabled) return; b.disabled=true;
      window.Core.run('plan.edit',{ds:b.dataset.ds, blockId:b.dataset.nwtmr, toDs:nwTmr()}).then(()=>nwRender()).catch(()=>{ b.disabled=false; }); });
    on('[data-nwrest]',async b=>{ if(b.disabled) return; b.disabled=true; let ok=0, bad=0;
      for(const x of nwDayItems().filter(y=>!y.done&&!y.fixed)){   // по одному: кожна дія ядра перевіряє свіжі дані
        let r=null; try{ r=await window.Core.run('plan.edit',{ds:x.ds, blockId:x.id, toDs:nwTmr()},{undo:false, quiet:true}); }catch(_){}
        if(r&&r.ok) ok++; else bad++; }
      try{ plToast(nwT('movedTmr')(ok)+(bad?nwT('skipped')(bad):'')); }catch(_){} nwRender(); });
    on('[data-nwfin]',async b=>{ if(b.disabled) return;
      const inp=card.querySelector('#nwDia'), text=String(inp&&inp.value||'').trim(), day=card.dataset.day||ymdLocal();
      b.disabled=true;
      if(text){ let r=null; try{ r=await window.Core.run('diary.add',{ds:day, text}); }catch(_){}
        if(!(r&&r.ok)){ b.disabled=false; return; } }   // не записалось (дані ще не прочитано) — рядок лишається в полі
      if(inp) inp.value='';   // збережено — чернетку не повертаємо
      nwLS('nw_eve_done',day); nwRender(); });
    const inp=card.querySelector('#nwDia'); if(inp) inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); try{ inp.blur(); }catch(_){} const f=card.querySelector('[data-nwfin]'); if(f) f.click(); } };
  }
  function nwRender(){
    const host=document.getElementById('summaryCard'); if(!host||!host.parentNode) return;
    let card=document.getElementById('nowCard');
    if(!card){ card=document.createElement('section'); card.id='nowCard'; card.className='nw-card'; card.setAttribute('aria-label',nwT('now'));
      host.parentNode.insertBefore(card,host); }
    // поле щоденника не перемальовуємо під пальцями (оновлення раз на хвилину / з ядра)
    const ae=document.activeElement; if(ae&&ae.id==='nwDia'&&card.contains(ae)) return;
    const eve=nwEveOn();
    const draft=(card.querySelector('#nwDia')||{}).value||'';   // набраний, але ще не збережений рядок — не губимо при перемальовуванні
    card.classList.toggle('nw-eve',eve);
    try{ card.innerHTML=eve?nwEveHTML():nwHTML(); }catch(err){ console.error('nwRender',err); card.innerHTML=''; return; }
    card.dataset.day=ymdLocal();   // день, за який показано підсумок (рядок після півночі піде в цей день, а не в новий)
    { const di=card.querySelector('#nwDia'); if(di&&draft) di.value=draft; }
    if(eve) nwEveBind(card); else nwBind(card);
  }
  function nwBind(card){
    const on=(sel,fn)=>card.querySelectorAll(sel).forEach(b=>b.onclick=e=>{ e.stopPropagation(); fn(b); });
    on('[data-nwfocus]',()=>{ try{ openFocus(); }catch(_){} });
    on('[data-nwgo]',()=>{ if(!nwReady()||!nwMain){ try{ plToast(nwT('wait')); }catch(_){} return; }
      try{ if(nwMain.kind==='star'){ const s=nwMain.s;   // ☆ без часу: лише таймер, без нового блоку (інакше справа задвоїлась би)
          if(s.kind==='b') fcStart({kind:'block', b:s.ref}); else fcStartTimer({id:'task:'+s.id, ds:s.ds, recur:'', t:String(s.t||'')}); }
        else fcStart(nwMain); }catch(err){ console.error('nwStart',err); }
      try{ openFocus(); }catch(_){} nwRender(); });
    on('[data-nwdone]',()=>{ if(!nwReady()||!nwMain){ try{ plToast(nwT('wait')); }catch(_){} return; }
      if(nwMain.kind==='star'){ window.Core.run('plan.done',{ds:nwMain.s.ds, blockId:nwMain.s.id, done:true}).then(()=>nwRender()).catch(()=>{}); return; }
      try{ fcDone(nwMain); }catch(err){ console.error('nwDone',err); } nwRender(); });
    on('[data-nwst]',b=>{ const v=b.dataset.nwst, i=v.indexOf(':'), id=v.slice(i+1), done=b.getAttribute('aria-pressed')!=='true';
      window.Core.run('plan.done',{ds:b.dataset.ds, blockId:id, done}).then(()=>nwRender()).catch(()=>{}); });
    on('[data-nwplan]',()=>{ try{ window.goPlan(); }catch(_){} });
    on('[data-nwover]',()=>nwOverdueSheet());
    on('[data-nweve]',()=>{ nwLS('nw_eve_off',null); nwRender(); });
  }

  /* ── шторка «Прострочене» ── */
  function nwOdRow(x){
    const d=typeof jnDateTxt==='function'?jnDateTxt(x.ds):x.ds;
    return `<div class="nw-od" data-k="${x.kind}" data-id="${esc(x.id)}" data-ds="${esc(x.ds)}">
      <span class="nw-od-t"><b>${esc(x.t)}</b><small>${esc(d)}</small></span>
      <button data-nwod="today" aria-label="${esc(nwT('odToday')+': '+x.t)}">↷</button>
      <button data-nwod="done" aria-label="${esc(nwT('odDone')+': '+x.t)}">✓</button>
      <button data-nwod="del" aria-label="${esc(nwT('odDel')+': '+x.t)}">✕</button></div>`;
  }
  function nwOdAct(act,row,opts){
    const ds=row.dataset.ds, id=row.dataset.id, td=ymdLocal();
    if(act==='today') return window.Core.run('plan.edit',{ds, blockId:id, toDs:td},opts);
    if(act==='done') return window.Core.run('plan.done',{ds, blockId:id, done:true},opts);
    return window.Core.run('plan.remove',{ds, blockId:id},opts);
  }
  function nwOverdueSheet(){
    const L=nwOverdue(); if(!L.length){ nwRender(); return; }
    jnOverlay(`<div class="jn-ed-h"><b>${esc(nwT('odTitle'))} · ${L.length}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="dy-fm-sub">${esc(nwT('odSub'))}</small>
      <div class="nw-ods">${L.map(nwOdRow).join('')}</div>
      <div class="jn-ed-foot"><button class="jn-btn" data-nwodall>↷ ${esc(nwT('odAll'))}</button></div>`, ov=>{
      const left=()=>{ const n=ov.querySelectorAll('.nw-od').length, h=ov.querySelector('.jn-ed-h b'); if(h) h.textContent=nwT('odTitle')+' · '+n;
        if(!n){ const box=ov.querySelector('.nw-ods'); if(box) box.innerHTML=`<p class="nw-od-empty">${esc(nwT('odEmpty'))}</p>`; const f=ov.querySelector('.jn-ed-foot'); if(f) f.remove(); }
        nwRender(); };
      ov.querySelectorAll('[data-nwod]').forEach(b=>b.onclick=()=>{ const row=b.closest('.nw-od'); if(!row||row.dataset.busy) return; row.dataset.busy='1';
        nwOdAct(b.dataset.nwod,row).then(r=>{ delete row.dataset.busy; if(r&&r.ok){ row.remove(); left(); } }).catch(()=>{ delete row.dataset.busy; }); });
      const all=ov.querySelector('[data-nwodall]');
      if(all) all.onclick=async()=>{ if(all.disabled) return; all.disabled=true;
        let ok=0, bad=0;
        for(const row of [...ov.querySelectorAll('.nw-od')]){   // по одному: кожна дія ядра перевіряє свіжі дані
          let r=null; try{ r=await nwOdAct('today',row,{undo:false, quiet:true}); }catch(_){}
          if(r&&r.ok){ ok++; row.remove(); } else bad++; }
        all.disabled=false; left();
        try{ plToast(nwT('allMoved')(ok)+(bad?nwT('skipped')(bad):'')); }catch(_){} };
    });
  }

  // оновлення: після змін через ядро, раз на хвилину (справа «зараз» залежить від часу) і коли дані дочитались
  try{ window.Core&&window.Core.onChange&&window.Core.onChange(()=>{ try{ nwRender(); }catch(_){} }); }catch(_){}
  try{ setInterval(()=>{ if(!document.hidden&&document.getElementById('scr-home')?.classList.contains('active')) nwRender(); },60000); }catch(_){}
  try{ let n=0; const w=setInterval(()=>{ n++; if(nwReady()){ clearInterval(w); nwRender(); } else if(n>300) clearInterval(w); },400); }catch(_){}
  try{ window.nwRender=nwRender; }catch(_){}
