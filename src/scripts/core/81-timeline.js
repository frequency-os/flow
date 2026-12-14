  /* ═══════════ Шкала часу, етап 2б (09.12.2026): одна шторка конфлікту — «рідке скло», як панель Спарка ═══════════
     tlConflict({t, ds, h, endH, busy, merge, inbox}) → Promise, що віддає вибір людини:
       {act:'move', ds, h, endH} — одне з 3 найближчих вільних вікон (plFreeSlots, 10-planner.js)
       {act:'merge'}             — спільна картка з ОДНИМ блоком (pair)
       {act:'side'}              — свідомо поруч (side)
       {act:'inbox'}             — без часу, у Вхідні
       null                      — «Скасувати» / тап повз / Escape: нічого не змінюється
     busy — блоки, з якими перетин (plBusy). merge:false / inbox:false — сховати кнопку.
     Кличуть: Core.run людини (plan.add / plan.edit, 60-core-actions.js), шторка блоку Планера (15-flow-spot.js),
     «Перенести на інший день» (42-day.js). САМА НІЧОГО НЕ ПИШЕ — лише питає. */
  function tlL(uk,en){ try{ return (window.flowLang&&window.flowLang())==='en'?en:uk; }catch(_){ return uk; } }
  function tlHM(h){ const m=Math.round(h*60)%1440; return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }
  function tlEnd(b){ try{ return plBlockEnd(b); }catch(_){ return +b.endH||(+b.h+1); } }
  function tlDayWord(ds){
    const td=plTodayStr(), tm=plNextDs(td);
    if(ds===td) return tlL('сьогодні','today');
    if(ds===tm) return tlL('завтра','tomorrow');
    const d=new Date(ds+'T12:00:00');
    return tlL(['нд','пн','вт','ср','чт','пт','сб'][d.getDay()]+' '+d.getDate(),['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]+' '+d.getDate());
  }
  // чи можна обʼєднати з цим набором: рівно один блок, не повтор із шаблону, ще не в парі (те саме правило, що caConflict)
  function tlCanMerge(busy){ if(!Array.isArray(busy)||busy.length!==1) return false; const o=busy[0];
    return !!(o&&o.id!=null&&String(o.id).indexOf('disp_')!==0&&!o.fromRecur&&!o.pair); }
  let tlOpen=null;   // одна шторка за раз: друга до відповіді на першу — одразу «Скасувати»
  function tlConflict(o){
    o=o||{};
    if(tlOpen) return Promise.resolve(null);
    return new Promise(resolve=>{
      const busy=Array.isArray(o.busy)?o.busy:[], dur=Math.max(0.25,(+o.endH||0)-(+o.h||0));
      let slots=[]; try{ slots=plFreeSlots(o.ds,dur,+o.h,{self:o.self}); }catch(e){ console.error('plFreeSlots',e); }
      const canMerge=o.merge!==false&&tlCanMerge(busy), canInbox=o.inbox!==false;
      const ov=document.createElement('div'); ov.className='tl-ov'; tlOpen=ov;
      const prevFocus=document.activeElement;
      const name='«'+esc(String(o.t||tlL('Справа','Task')).slice(0,60))+'»';
      const who=busy.slice(0,3).map(b=>'<li><b data-i18n-skip="1">'+esc(String(b.t||'').slice(0,50))+'</b><span>'+tlHM(+b.h)+'–'+tlHM(tlEnd(b))+'</span></li>').join('')
        +(busy.length>3?'<li class="more">+'+(busy.length-3)+'</li>':'');
      ov.innerHTML='<div class="tl-sheet" role="dialog" aria-modal="true" aria-labelledby="tlTtl">'
        +'<div class="tl-grab" aria-hidden="true"></div>'
        +'<div class="tl-h" id="tlTtl">'+tlL('Цей час уже зайнято','This time is taken')+'</div>'
        +'<div class="tl-sub"><span data-i18n-skip="1">'+name+'</span> '+tlHM(+o.h)+'–'+tlHM(+o.endH)+' '+tlL('налазить на','overlaps')+':</div>'
        +'<ul class="tl-busy">'+who+'</ul>'
        +'<div class="tl-lbl">'+tlL('Перенести на вільне вікно','Move to a free slot')+'</div>'
        +(slots.length?'<div class="tl-slots">'+slots.map((s,i)=>'<button class="tl-slot" data-tlslot="'+i+'" aria-label="'+esc(tlDayWord(s.ds))+' '+tlHM(s.h)+'–'+tlHM(s.endH)+'"><small>'+esc(tlDayWord(s.ds))+'</small><b>'+tlHM(s.h)+'</b><small>'+tlL('до ','to ')+tlHM(s.endH)+'</small></button>').join('')+'</div>'
          :'<div class="tl-none">'+tlL('Вільних вікон до кінця завтра нема — постав поруч чи у Вхідні','No free slots until tomorrow night — place it alongside or in the Inbox')+'</div>')
        +'<div class="tl-acts">'
        +(canMerge?'<button class="tl-act" data-tlact="merge"><b>'+tlL('Обʼєднати','Merge')+'</b><small>'+tlL('одна картка: ','one card: ')+'<span data-i18n-skip="1">'+name+' + «'+esc(String(busy[0].t||'').slice(0,40))+'»</span></small></button>':'')
        +'<button class="tl-act" data-tlact="side"><b>'+tlL('Поставити поруч','Place alongside')+'</b><small>'+tlL('дві картки в той самий час','two cards at the same time')+'</small></button>'
        +(canInbox?'<button class="tl-act" data-tlact="inbox"><b>'+tlL('У Вхідні','To Inbox')+'</b><small>'+tlL('без часу — вирішиш потім','no time — decide later')+'</small></button>':'')
        +'</div>'
        +'<button class="tl-cancel" data-tlact="cancel">'+tlL('Скасувати','Cancel')+'</button>'
        +'</div>';
      const done=v=>{ if(!tlOpen) return; tlOpen=null; document.removeEventListener('keydown',onKey,true); ov.remove();
        try{ if(prevFocus&&prevFocus.focus) prevFocus.focus(); }catch(_){} resolve(v); };
      const onKey=e=>{ if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); done(null); } };
      document.addEventListener('keydown',onKey,true);
      ov.addEventListener('click',e=>{
        if(e.target===ov){ done(null); return; }
        const s=e.target.closest('[data-tlslot]'); if(s){ const x=slots[+s.dataset.tlslot]; if(x) done({act:'move', ds:x.ds, h:x.h, endH:x.endH}); return; }
        const a=e.target.closest('[data-tlact]'); if(!a) return;
        const k=a.dataset.tlact; done(k==='cancel'?null:{act:k});
      });
      document.body.appendChild(ov);
      try{ window.platform.haptic('light'); }catch(_){}
      setTimeout(()=>{ const f=ov.querySelector('.tl-slot,.tl-act'); if(f) f.focus(); },30);
    });
  }
  window.tlConflict=tlConflict;

  /* ═══ Шкала часу, етап 3а (14.12.2026): ОДНА розкладка дня для всіх сіток годин ═══
     tlUnits(items) — items: [{id, h, end, ref:блок}] одного дня → «одиниці» для малювання:
       {one:item, h, end, ln, nl}      — окремий блок
       {two:[a,b], h, end, ln, nl}     — пара «Обʼєднати» (pair є в обох) — одна рамка
     ln/nl — номер смуги й скільки смуг у групі блоків, що перетинаються (зокрема «поруч»).
     Кличуть: сітка «Години» Планера (65-plan.js) і день у календарі таблиці (page-editor/04-table.js).
     Лише рахує — нічого не пише й не малює: кожна сітка малює своїми класами. */
  function tlUnits(items){
    const units=[], used=new Set(), list=(items||[]).filter(x=>x&&x.ref);
    list.forEach(b=>{ if(used.has(b.id)) return; used.add(b.id);
      const m=b.ref.pair?list.find(x=>x!==b&&!used.has(x.id)&&x.ref.pair===b.ref.pair):null;
      if(m){ used.add(m.id); const two=[b,m].sort((x,y)=>x.h-y.h); units.push({two, h:Math.min(b.h,m.h), end:Math.max(b.end,m.end)}); }
      else units.push({one:b, h:b.h, end:b.end}); });
    units.sort((x,y)=>x.h-y.h||y.end-x.end);
    let cl=[], clEnd=-1;
    const flush=()=>{ const lanes=[]; cl.forEach(u=>{ let i=lanes.findIndex(e=>e<=u.h+1e-9); if(i<0){ i=lanes.length; lanes.push(0); } lanes[i]=u.end; u.ln=i; }); cl.forEach(u=>{ u.nl=lanes.length; }); cl=[]; };
    units.forEach(u=>{ if(cl.length&&u.h>=clEnd-1e-9){ flush(); clEnd=-1; } cl.push(u); clEnd=Math.max(clEnd,u.end); }); flush();
    return units;
  }
  window.tlUnits=tlUnits;
