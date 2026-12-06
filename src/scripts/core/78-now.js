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
     Обов'язкового ранкового розбору нема — свідомо (аудит СДВГ 12.10: без бар'єрів і докорів). */

  const NW_T={
    uk:{now:'Наступна дія', focus:'Фокус', start:'Почати', min:'хв', done:'Зроблено', running:'Іде таймер',
      open:'Відкрити', empty:'Що одне зробиш зараз?', pick:'Обрати', starHint:'Познач ☆ до трьох головних у Плані',
      topSub:'головне сьогодні', over:n=>n+' '+pluralUk(n,'прострочена','прострочені','прострочених'), sort:'розібрати',
      odTitle:'Прострочене', odSub:'Що з кожною: ↷ на сьогодні · ✓ уже зроблено · ✕ прибрати',
      odToday:'На сьогодні', odDone:'Зроблено', odDel:'Прибрати', odAll:'Усе на сьогодні', odEmpty:'Усе розібрано 🙌',
      allMoved:n=>'На сьогодні перенесено: '+n, skipped:n=>' · не вийшло: '+n, wait:'Дані ще звіряються — спробуй за хвилину'},
    en:{now:'Next action', focus:'Focus', start:'Start', min:'min', done:'Done', running:'Timer running',
      open:'Open', empty:'What one thing will you do now?', pick:'Choose', starHint:'Star up to three key tasks in the Plan',
      topSub:'key task today', over:n=>n+' overdue', sort:'sort out',
      odTitle:'Overdue', odSub:'For each: ↷ to today · ✓ already done · ✕ remove',
      odToday:'To today', odDone:'Done', odDel:'Remove', odAll:'All to today', odEmpty:'All sorted 🙌',
      allMoved:n=>'Moved to today: '+n, skipped:n=>' · failed: '+n, wait:'Still syncing — try again in a minute'}};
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
      (Array.isArray(bbd[ds])?bbd[ds]:[]).forEach(b=>{ if(b&&!b.done&&!b.fromRecur&&typeof b.id==='string'&&String(b.t||'').trim()) out.push({kind:'b', ds, id:b.id, t:String(b.t)}); }); });
    (p.tasks||[]).forEach(t=>{ if(!t||t.done||t.scope!=='day'||t.slotted||t.id==null) return;
      const d=typeof pnTaskDate==='function'?pnTaskDate(t):String(t.date||''); if(d&&d<td) out.push({kind:'t', ds:d, id:String(t.id), t:String(t.t||'')}); });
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
      ${od?`<button class="nw-lnk nw-over" data-nwover>${esc(nwT('over')(od))} · ${esc(nwT('sort'))} ›</button>`:''}`;
  }
  function nwRender(){
    const host=document.getElementById('summaryCard'); if(!host||!host.parentNode) return;
    let card=document.getElementById('nowCard');
    if(!card){ card=document.createElement('section'); card.id='nowCard'; card.className='nw-card'; card.setAttribute('aria-label',nwT('now'));
      host.parentNode.insertBefore(card,host); }
    try{ card.innerHTML=nwHTML(); }catch(err){ console.error('nwRender',err); card.innerHTML=''; return; }
    nwBind(card);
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
