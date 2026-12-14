  /* ════════ Планер · День «Стрічка» (42-day.js, етап 5 Журналу героя, 09.10.2026) ════════
     Вкладка «День» Планера: тиждень, справи за часом (колір = місія), проміжки «вільно ＋»,
     меню справи (зроблено / змінити / на завтра / видалити) і «＋ З місій».
     Записи — тими самими функціями Планера (plBlocksFor, plBlockSheet, plCompleteBlock) і в ті самі
     поля goals_data.planner; нових ключів нема. Старі частини дня (матриця, «Вхідні», перенесення,
     підсумок, фокус) з екрана прибрано, їхні дані лежать як були. */

  const DY_DOW=i18n.live([],()=>i18n.dows('short'));   // за мовою, переписується при зміні мови
  const DY_MIN_GAP=0.5;   // проміжки коротші за 30 хв не показуємо

  function dyGoal(b){ const id=b&&b.link&&b.link.goalId; if(!id) return null;
    return (goalsData.goals||[]).find(g=>g&&String(g.id||g.name)===String(id))||null; }
  function dyColor(b){ const g=dyGoal(b); return g?safeColor(g.color,'#3ec7b4'):''; }
  function dyAddDays(ds,n){ const d=new Date(ds+'T12:00:00'); d.setDate(d.getDate()+n); return ymdLocal(d); }
  // звідки починати вільний час: сьогодні — від «зараз», інакше — від початку дня (0 → 07:00, щоб не показувати ніч)
  function dyCursorStart(ds){
    const p=plData(), H0=p.dayStart>0?p.dayStart:7;
    if(ds!==plTodayStr()) return H0;
    const n=new Date(), now=n.getHours()+Math.ceil(n.getMinutes()/5)*5/60;
    return Math.max(H0,now);
  }
  function dyDayEnd(){ const p=plData(); return (p.dayEnd>0&&p.dayEnd<=24)?p.dayEnd:24; }



  // стрічка одного дня: справи за часом, лінія «зараз», проміжки «вільно ＋» (лише HTML; привʼязка — dyBind)
  /* ── Сітка дня по годинах (10.10.2026, замість «стрічки»): блоки на своїх годинах, минулі теж,
     тап по порожній годині — нова справа (data-dyadd), по справі — її меню (data-dyblk), ✓ (data-dydone).
     Ті самі data-атрибути, що в стрічці, тож dyBind не змінився. Лише HTML. ── */
  const DY_HP=52, DW_HP=40;   // висота години, px: день · тиждень
  // сітка в межах свого вікна: на сьогодні — одразу до поточної години (без цього довелося б гортати від 7:00)
  // екран ще може бути прихований (рендер іде до show()) — тоді прокрутка не спрацює; ставимо її на наступні кадри
  function dyGridScroll(c){ const go=()=>c.querySelectorAll('.dg-wrap[data-dgnow]').forEach(w=>{ if(w.dataset.dgdone) return; try{ w.scrollTop=+w.dataset.dgnow||0; if(w.clientHeight) w.dataset.dgdone='1'; }catch(_){} });
    go(); requestAnimationFrame(go); setTimeout(go,120); setTimeout(go,400); }
  function dyDayTitle(ds){
    const today=plTodayStr(), d=new Date(ds+'T12:00:00');
    return ds===today?'Сьогодні':ds===dyAddDays(today,1)?'Завтра':ds===dyAddDays(today,-1)?'Вчора':DY_DOW[(d.getDay()+6)%7]+', '+d.getDate()+' '+JN_MON[d.getMonth()];
  }

  /* привʼязка стрічки дня ds (за замовчуванням — день Планера). opt.onDone(b) — свій «Зроблено» (Журнал показує свято) */
  function dyBind(c,ds,opt){
    const p=plData(); ds=ds||p.selDate||plTodayStr();
    // id може бути «віртуальним» повторюваним (v_… з Журналу, disp_… з тижня) — тоді шукаємо створений Планером блок за шаблоном
    const find=id=>{ const L=plBlocksFor(ds); let b=L.find(x=>String(x.id)===String(id));
      if(!b){ const m=String(id).match(/^(?:v_|disp_)(.+)$/); if(m) b=L.find(x=>x.fromRecur===m[1]); } return b; };
    c.querySelectorAll('[data-dydone]').forEach(el=>el.onclick=e=>{ e.stopPropagation(); const b=find(el.dataset.dydone); if(!b) return;
      if(opt&&opt.onDone&&!b.done) opt.onDone(b); else dyComplete(b.id,ds); });
    c.querySelectorAll('[data-dyblk]').forEach(el=>el.onclick=()=>{ const b=find(el.dataset.dyblk); if(b) dyMenu(b,ds); });
    // шторка нової справи бере день із selDate при відкритті — ставимо ds на мить
    c.querySelectorAll('[data-dyadd]').forEach(el=>el.onclick=()=>{ const q=plData(), old=q.selDate; q.selDate=ds; try{ plBlockSheet(null,+el.dataset.dyadd); } finally{ q.selDate=old; } });
    c.querySelectorAll('[data-dyfrom]').forEach(f=>f.onclick=()=>dyFromMissions(ds));
    dyGridScroll(c);
  }

  function dyNewId(){ return 'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,6); }
  function dyDropReminder(b){ try{ if(reminderTimers['pl_'+b.id]){ clearTimeout(reminderTimers['pl_'+b.id]); delete reminderTimers['pl_'+b.id]; } }catch(_){} }
  // прибрати блок із дня (шукаємо за id — дані могли оновитись із хмари, поки відкрите меню);
  // повторюваний — ще й пропуск цього дня, щоб Планер не створив його знову. Повертає прибраний блок або null.
  function dyRemove(id,ds){
    const p=plData(), list=plBlocksFor(ds), i=list.findIndex(x=>String(x.id)===String(id)); if(i<0) return null;
    const b=list.splice(i,1)[0];
    if(b.done){ try{ plUncompleteEffects(b,ds); }catch(_){} }   // зроблена справа зникла — знімаємо її слід у цілі/трекері
    // задача тижня повертається в список, лише якщо її справу так і не зробили
    if(b.fromTask&&!b.done){ const t=p.tasks.find(x=>x.id===b.fromTask); if(t) t.slotted=false; }
    if(b.fromRecur){ if(!Array.isArray(p.recurSkip[ds])) p.recurSkip[ds]=[]; if(!p.recurSkip[ds].includes(b.fromRecur)) p.recurSkip[ds].push(b.fromRecur); }
    dyDropReminder(b);
    return b;
  }
  /* «Зроблено» для справи будь-якого дня: plCompleteBlock працює з днем у selDate — ставимо його на мить
     і повертаємо (та сама схема, що й у Журналі), потім зберігаємо ще раз з правильним selDate */
  function dyComplete(id,ds){
    const p=plData(), old=p.selDate;
    if(old===ds){ plCompleteBlock(id); return; }
    p.selDate=ds;
    try{ plCompleteBlock(id); }catch(err){ console.error('dyComplete',err); }
    finally{ p.selDate=old; }
    saveGoals(); plRerender();
  }
  // перенести справу на інший день (той самий час); повторювана — лише цей раз, нагадування — разом зі справою
  /* over (шкала часу, етап 2б, 09.12.2026) — відповідь шторки конфлікту (81-timeline.js):
     {ok, h, endH} — інше вільне вікно · {ok, mark:'side'|'merge'}. Без over — спершу перевірка перетину на новому дні. */
  function dyMoveTo(id,ds,target,over){
    over=over||{};
    if(over.ok&&over.h!=null&&target===ds){   // вільне вікно випало на той самий день — це просто новий час, через ядро
      Promise.resolve(window.Core.run('plan.edit',{ds, blockId:String(id), h:over.h, endH:over.endH})).then(()=>plRerender()).catch(()=>{}); return; }
    if(!target||target===ds) return;
    if(!over.ok&&typeof tlConflict==='function'){
      const b0=plBlocksFor(ds).find(x=>String(x.id)===String(id));
      if(b0){ const e0=plBlockEnd(b0), busy=plBusy(target,+b0.h,e0,{who:b0.who});
        if(busy.length){
          tlConflict({t:b0.t, ds:target, h:+b0.h, endH:e0, busy}).then(ch=>{
            if(!ch) return;
            if(ch.act==='move') dyMoveTo(id,ds,ch.ds,{ok:1, h:ch.h, endH:ch.endH});
            else if(ch.act==='inbox') Promise.resolve(window.Core.run('plan.to_inbox',{ds, blockId:String(id)})).then(()=>plRerender()).catch(()=>{});
            else dyMoveTo(id,ds,target,{ok:1, mark:ch.act});
          });
          return;
        } } }
    const old=dyRemove(id,ds); if(!old){ plRerender(); return; }
    plUnpair(old,ds);   // пішов зі свого часу — пара й «поруч» лишаються там
    const copy=Object.assign({},old,{id:dyNewId(),done:false,remindAt:null,remindFired:false});
    delete copy.fromRecur; delete copy.repeatLabel;
    if(over.h!=null){ copy.h=over.h; copy.endH=over.endH; }
    if(over.mark==='side') copy.side=true;
    if(over.mark==='merge'){ const bz=plBusy(target,+copy.h,plBlockEnd(copy),{});
      if(bz.length===1&&String(bz[0].id).indexOf('disp_')!==0&&!bz[0].fromRecur&&!plPairMate(target,bz[0])){ const g='g_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); copy.pair=g; bz[0].pair=g; }
      else copy.side=true; }
    // справа із задачі тижня лишається привʼязаною до неї (dyRemove тимчасово повернув задачу в список)
    if(copy.fromTask){ const t=plData().tasks.find(x=>x.id===copy.fromTask); if(t) t.slotted=true; else delete copy.fromTask; }
    if(copy.remindOffset!=null){ try{ copy.remindAt=new Date(new Date(target+'T00:00:00').getTime()+Math.round(copy.h*3600000)-copy.remindOffset*60000).toISOString(); plScheduleReminder(copy); }catch(_){} }
    plBlocksFor(target).push(copy);
    saveGoals(); plRerender();
    const td=new Date(target+'T12:00:00');
    plToast('→ «'+(old.t||'Справа')+'» '+(target===dyAddDays(ds,1)?'завтра':DY_DOW[(td.getDay()+6)%7]+', '+td.getDate()+' '+JN_MON[td.getMonth()])+' о '+plHM(copy.h));
  }
  // шторка вибору дня: сім днів тижня, де лежить base, + наступний понеділок
  function dyDayPicker(title,sub,base,skip,onPick){
    const mon=dyMonday(base), today=plTodayStr(), days=[0,1,2,3,4,5,6].map(i=>dyAddDays(mon,i)), nx=dyAddDays(mon,7);
    jnOverlay(`<div class="jn-ed-h"><b>${esc(title)}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="dy-fm-sub">${esc(sub)}</small>
      <div class="dy-pick">${days.map((d,i)=>`<button data-dypick="${d}" aria-label="${DY_DOW[i]} ${+d.slice(8)} ${JN_MON[+d.slice(5,7)-1]}"${d===skip?' disabled':''} class="${d===today?'today':''}"><small>${DY_DOW[i]}</small><b>${+d.slice(8)}</b></button>`).join('')}</div>
      <div class="dy-pick-nav"><button data-dypick="${nx}">Наступний понеділок, ${+nx.slice(8)} ${JN_MON[+nx.slice(5,7)-1]}</button></div>`, ov=>{
      ov.querySelectorAll('[data-dypick]').forEach(el=>el.onclick=()=>{ ov.remove(); onPick(el.dataset.dypick); });
    });
  }
  function dyPickDay(b,ds){
    dyDayPicker('На який день?','«'+(b.t||'Справа')+'» о '+plHM(b.h)+' — час лишиться той самий.',ds,ds,target=>dyMoveTo(b.id,ds,target));
  }
  function dyMenu(b,ds,opt){
    const g=dyGoal(b), items=[], week=!!(opt&&opt.week);
    items.push({ic:'target', label:b.done?'Зняти позначку «зроблено»':'Зроблено', primary:!b.done, onClick:()=>dyComplete(b.id,ds)});
    // підпункти блоку (49-calendar.js): чекліст цього дня
    { const sc=typeof subCount==='function'?subCount(b):{n:0,d:0}; items.push({ic:'plus', label:'Підпункти', sub:sc.n?sc.d+' з '+sc.n+' зроблено':'розбити справу на кроки', onClick:()=>subSheet(ds,b.id)}); }
    // шторка бере день один раз при відкритті — ставимо його на мить і повертаємо, щоб «День» не зсувався
    items.push({ic:'edit', label:'Змінити', sub:'назва, час, місія', onClick:()=>{ const p=plData(), old=p.selDate; p.selDate=ds; try{ plEditBlock(b.id); } finally{ p.selDate=old; } }});
    if(!b.done) items.push(week
      ? {ic:'calendar', label:'На інший день', sub:b.fromRecur?'лише цей раз — розклад лишається':'час лишиться той самий', onClick:()=>dyPickDay(b,ds)}
      : {ic:'calendar', label:'Перенести на завтра', sub:b.fromRecur?'лише цей раз — розклад лишається':'', onClick:()=>dyMoveTo(b.id,ds,dyAddDays(ds,1))});
    items.push({ic:'trash', label:'Видалити', danger:true, sub:b.fromRecur?'лише з цього дня':'', onClick:()=>{
      const sub=(b.fromRecur?'Зникне лише з цього дня, розклад лишиться.':'Справа зникне з цього дня.')+(b.done&&g?' Позначка «зроблено» в місії теж зніметься.':'');
      confirmSheet({title:'Видалити «'+(b.t||'справу')+'»?', sub, okLabel:'Видалити', onOk:()=>{
        dyRemove(b.id,ds); saveGoals(); plRerender(); }}); }});
    actionSheet({title:b.t||'Справа', sub:(g?(g.name||'Місія')+' · ':'')+plHM(b.h)+'–'+plHM(Math.min(plBlockEnd(b),24)), items});
  }

  // перший вільний проміжок довжиною dur від курсора дня
  function dyFreeSlot(ds,dur){
    const bl=plBlocksFor(ds).slice().sort((a,b)=>(+a.h||0)-(+b.h||0));
    let cur=dyCursorStart(ds); const H1=dyDayEnd();
    for(const b of bl){ if(b.h-cur>=dur-1e-6) break; cur=Math.max(cur,plBlockEnd(b)); }
    cur=Math.round(cur*12)/12;
    return cur+dur<=H1+1e-6?cur:null;
  }
  function dyFromMissions(ds){
    const ms=(goalsData.goals||[]).filter(g=>g&&g.id&&jnStatus(g)==='active'&&jnRole(g)!=='wait')
      .sort((a,b)=>(jnRole(a)==='main'?0:1)-(jnRole(b)==='main'?0:1));
    if(!ms.length){
      actionSheet({title:'Ще нема місій', sub:'Створи першу ціль у «Моїх цілях» — тоді її справи можна брати в день.',
        items:[{ic:'target', label:'До моїх цілей', primary:true, onClick:()=>{ try{ window.goYearPlan?window.goYearPlan():goJournal(); }catch(_){} }}]});
      return;
    }
    jnOverlay(`<div class="jn-ed-h"><b>Взяти з місій</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="dy-fm-sub">Тапни місію — справа стане в перший вільний час. Час потім можна змінити.</small>
      <div class="dy-fm">${ms.map(g=>{
        const nx=jnLevels(g).find(m=>!m.done), min=Math.max(15,Math.min(240,+(g.sched&&g.sched.min)||45));
        return `<button class="dy-fm-i" data-dyfm="${esc(g.id)}" data-min="${min}" style="--c:${safeColor(g.color,'#3ec7b4')}">
          <span class="dy-ic">${safeEmoji(g.emoji,'🎯')}</span>
          <span class="dy-tx"><b>${esc(g.name||'Місія')}</b><small>${nx?'далі: '+esc(nx.t)+' · ':''}${min} хв</small></span><i>＋</i></button>`; }).join('')}</div>`, ov=>{
      ov.querySelectorAll('[data-dyfm]').forEach(el=>el.onclick=()=>{
        const g=ms.find(x=>String(x.id)===el.dataset.dyfm); if(!g) return;
        const dur=(+el.dataset.min||45)/60, h=dyFreeSlot(ds,dur);
        if(h===null){ plToast('Нема вільних '+plDurLabel(0,dur)+' до кінця дня'); return; }
        const link={type:'habit', goalId:g.id, goalName:g.name||''};
        plBlocksFor(ds).push({id:dyNewId(), h, endH:h+dur, t:g.name||'Місія', c:'val', link, tag:plLinkTag(link), folder:(g.folderKey&&folders[g.folderKey])?g.folderKey:'', done:false});
        saveGoals(); ov.remove(); plRerender();
        try{ window.platform.haptic('light'); }catch(_){}
        plToast('📅 «'+(g.name||'Місія')+'» о '+plHM(h));
      });
    });
  }

  /* ════════ Планер · Тиждень (етап 6): бюджет годин місій + теплова карта днів + справи вибраного дня ════════
     Вибраний тиждень і день живуть лише в памʼяті екрана (dyWk), у сховище не пишуться.
     Години: довжина справ, привʼязаних до місії; минулі й майбутні повторювані рахуються без запису (plBlocksDisplay). */
  const dyWk={mon:'', sel:''};
  function dyMonday(ds){ const d=new Date(ds+'T12:00:00'); return dyAddDays(ds,-((d.getDay()+6)%7)); }
  /* сітка тижня: 7 колонок × години, як Календар на iPhone. Показує й «віртуальні» повторювані (plBlocksDisplay —
     лише читання); у день справа записується, коли людина її торкнеться (dyWeekFind → plBlocksFor). */
  function dyWeekFind(ds,id){
    const v=plBlocksDisplay(ds).find(x=>String(x.id)===String(id)); if(!v) return null;
    const list=plBlocksFor(ds); return list.find(x=>String(x.id)===String(id))||(v.fromRecur?list.find(x=>x.fromRecur===v.fromRecur):null);
  }

  /* ── Задачі тижня (старі p.tasks scope 'week'): список без дня → «Поставити в день» стає справою дня.
     Блок можна сховати: p.collapsed.wkTasks (у goals_data, тож однаково на всіх пристроях). ── */
  function dyTaskToDay(id,target){
    const p=plData(), t=p.tasks.find(x=>String(x.id)===String(id)); if(!t||t.done||t.slotted) return;
    const h=dyFreeSlot(target,1);
    if(h===null){ plToast('Цього дня нема вільної години — обери інший'); return; }
    plBlocksFor(target).push({id:dyNewId(), h, endH:h+1, t:t.t||'Задача', c:t.c||'val', tag:t.tag||'', folder:'', fromTask:t.id, done:false});
    t.slotted=true; saveGoals(); plRerender();
    const d=new Date(target+'T12:00:00');
    plToast('📅 «'+(t.t||'Задача')+'» — '+DY_DOW[(d.getDay()+6)%7]+', '+d.getDate()+' '+JN_MON[d.getMonth()]+' о '+plHM(h));
  }
