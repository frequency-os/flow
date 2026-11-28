  /* ════════ Фініш ранку → 2 хвилини з мрією (Z3, 28.11.2026) ════════
     Після «День зараховано» в Ранку: екран «Ранок зараховано» (серія + що зроблено сьогодні),
     а під ним — тиха візуалізація по фото мрій (ritEnterMoment, 06-wishes.js):
       • починає з «мрії дня» (visFocusWish, 69-vis-session.js — та сама, що й у колоді);
       • під назвою мрії — твоє речення: «Я — людина, яка…» з сьогоднішнього ранку,
         або «Чому я цього хочу» (w.desc), або «Результат» (w.woop.res);
       • записи «Мій голос» тихо грають фоном — кнопка ♪ вимикає.
     Вручну чи само — обирає людина: відкривається сама за 3 с, будь-який дотик відлік зупиняє;
     «Не показувати після ранку» — прапорець MOODS.m.noFinVis (moods_v1, 58-moods.js),
     а не ritual_board: стара Mac-збірка переписує ritual_board цілком і стерла б вибір.
     День зараховує той, хто кличе (ritualBind), — цей екран у ранок нічого не пише. */
  const RFIN_T={
    uk:{title:'Ранок зараховано', streak:n=>'Серія '+n+' '+(n===1?'день':(n>=2&&n<=4?'дні':'днів')),
      best:'Це твій рекорд', bestWas:b=>'Найкраща серія — '+b, none:'Сьогодні без кроків — і це теж ранок.',
      now:'А тепер — 2 хвилини з мрією.', auto:s=>'Відкриється сама за '+s+' с.', go:'Дивитись зараз', skip:'Не сьогодні',
      off:'Не показувати після ранку', on:'Показувати після ранку знову', offNote:'Після ранку візуалізація сама не відкривається.',
      vis:'Візуалізація по фото', done:'Готово', noPhoto:'Додай фото мрії в Карту бажань — і після ранку тут буде 2 хвилини з нею.',
      label:'2 хвилини з мрією', hint:'Ти вже там. Своїми очима: що бачиш, що чуєш, що відчуваєш?', finish:'Готово', iam:'Я — людина, яка '},
    en:{title:'Morning counted', streak:n=>n+'-day streak',
      best:'Your best so far', bestWas:b=>'Best streak — '+b, none:'No steps today — that is still a morning.',
      now:'Now — 2 minutes with your dream.', auto:s=>'Opens by itself in '+s+' s.', go:'Watch now', skip:'Not today',
      off:'Don’t show after the morning', on:'Show after the morning again', offNote:'Visualization does not open by itself after the morning.',
      vis:'Photo visualization', done:'Done', noPhoto:'Add a dream photo to your Vision board — then you get 2 minutes with it here after the morning.',
      label:'2 minutes with your dream', hint:'You are already there. Through your own eyes: what do you see, hear, feel?', finish:'Done', iam:'I am a person who '}
  };
  function rfT(){ return RFIN_T[(typeof ritEn==='function'&&ritEn())?'en':'uk']; }

  // твоє речення для мрії: сьогоднішнє «Я — людина, яка…» лише для мрії дня, решті — їхнє «чому» чи «результат»
  function rfQuote(w, focusId, iam){
    if(!w) return '';
    if(w.id===focusId && iam) return iam;
    const why=String(w.desc||'').trim(); if(why) return why;
    return String((w.woop&&w.woop.res)||'').trim();
  }
  function rfIam(d){
    const t=String((d&&d.j1)||'').trim(); if(!t) return '';
    return /^(я|i)\b/i.test(t)?t:(rfT().iam+t.replace(/^…\s*/,''));
  }
  function rfHasPhotos(){ return Array.isArray(wishes)&&wishes.some(w=>(w.type==='video')?!!w.thumb:!!w.img); }

  function ritFinishVis(){
    const T=rfT(), fw=(typeof visFocusWish==='function')?visFocusWish():null;
    const d=ritWithCtx('m',()=>ritDay(ritDs(0))), iam=rfIam(d);
    ritEnterMoment({seconds:120, label:T.label, hint:T.hint, doneLabel:T.finish, voice:true,
      startId:fw&&fw.id, quoteOf:w=>rfQuote(w, fw&&fw.id, iam),
      emptyMsg:T.noPhoto,
      onDone:()=>{ ritWithCtx('m',()=>{ const d2=ritDay(ritDs(0)); if(!d2.vis){ d2.vis=1; ritSaveToday(); } }); try{ ritualRerender(); }catch(_){} }});
  }

  let rfTimer=null;
  function ritFinishScreen(){
    const T=rfT();
    const old=document.getElementById('ritFin'); if(old) old.remove();
    if(rfTimer){ clearInterval(rfTimer); rfTimer=null; }
    const {st,done}=ritWithCtx('m',()=>{ const d=ritDay(ritDs(0));
      return {st:ritStreak(), done:ritSteps().filter(s=>ritStepDone(s,d)).map(s=>ritMeta(s))}; });
    const photos=rfHasPhotos();
    const off=!!(typeof MOODS==='object'&&MOODS&&MOODS.m&&MOODS.m.noFinVis);
    const ov=document.createElement('div'); ov.className='rfin'; ov.id='ritFin';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-labelledby','rfinT');
    document.body.appendChild(ov);
    let left=3;   // секунд до самостійного відкриття
    const stop=()=>{ if(rfTimer){ clearInterval(rfTimer); rfTimer=null; } };
    const close=()=>{ stop(); ov.remove(); };
    const draw=()=>{
      const auto=photos&&!off&&rfTimer;
      const card=!photos
        ? `<div class="rfin-card"><span class="rfin-txt">${esc(T.noPhoto)}</span>
             <button type="button" class="rfin-go" data-rf="done">${esc(T.done)}</button></div>`
        : off
        ? `<div class="rfin-card"><span class="rfin-txt">${esc(T.offNote)}</span>
             <div class="rfin-row"><button type="button" class="rfin-go" data-rf="go">${esc(T.vis)}</button>
               <button type="button" class="rfin-sk" data-rf="done">${esc(T.done)}</button></div>
             <button type="button" class="rfin-lnk" data-rf="on">${esc(T.on)}</button></div>`
        : `<div class="rfin-card"><span class="rfin-txt"><b>${esc(T.now)}</b>${auto?' <span class="rfin-cd">'+esc(T.auto(left))+'</span>':''}</span>
             <div class="rfin-row"><button type="button" class="rfin-go" data-rf="go">${esc(T.go)}</button>
               <button type="button" class="rfin-sk" data-rf="done">${esc(T.skip)}</button></div>
             <button type="button" class="rfin-lnk" data-rf="off">${esc(T.off)}</button></div>`;
      const rec=st.s>1&&st.s>=st.best;
      ov.innerHTML=`<div class="rfin-in">
          <div class="rfin-ring" aria-hidden="true">${st.s}</div>
          <h2 class="rfin-t" id="rfinT">${esc(T.title)}</h2>
          <span class="rfin-s">${esc(T.streak(st.s))} · ${esc(rec?T.best:T.bestWas(st.best))}</span>
          <ul class="rfin-list">${done.length?done.map(m=>`<li><span aria-hidden="true">✓</span>${esc(m.t)}</li>`).join(''):`<li class="none">${esc(T.none)}</li>`}</ul>
          ${card}
        </div>`;
      ov.querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.rf;
        if(k==='go'){ close(); ritFinishVis(); }
        else if(k==='done'){ close(); try{ plToast('🔥 '+(ritEn()?'Day in the streak':'День у стріку')); }catch(_){} }
        else if(k==='off'||k==='on'){ stop();
          const m=Object.assign({},MOODS.m); if(k==='off') m.noFinVis=1; else delete m.noFinVis;
          MOODS.m=m; try{ saveMoods(); }catch(_){}
          close(); ritFinishScreen(); }
      });
    };
    // будь-який дотик чи клавіша — людина тут, сама вирішить; відлік зупиняємо
    ov.addEventListener('pointerdown',()=>{ if(rfTimer){ stop(); draw(); } },true);
    ov.addEventListener('keydown',e=>{ if(e.key==='Escape'){ close(); return; } if(rfTimer){ stop(); draw(); } },true);
    if(photos&&!off){
      rfTimer=setInterval(()=>{ left--; if(left<=0){ close(); ritFinishVis(); return; } draw(); },1000);
    }
    draw();
    try{ const g=ov.querySelector('.rfin-go'); if(g) g.focus({preventScroll:true}); }catch(_){}
  }
  window.ritFinishScreen=ritFinishScreen;
