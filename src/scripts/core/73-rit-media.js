  /* ════════ «Медіа ранку»: Мій голос · Відео (Z4, 28.11.2026) ════════
     Одна шторка на два роди медіа, які раніше жили дрібно в ранку:
       • Мій голос — записи себе з майбутнього (RIT.mix у ritual_board): слухати, перейменувати,
         прибрати і «♪ у візуалізації» — грає фоном у «Моменті» після ранку (72-rit-finish.js).
         Прапорець — m.vis (false = вимкнено); старі записи без поля вважаються увімкненими.
       • Відео — полиця посилань (RIT.links): обкладинка YouTube, тап відкриває, ⋯ — назва / прибрати.
     Сама нічого нового не вигадує: запис — ritRecord('mix'), посилання — ritAddLink, меню — ritLinkMenu
     (усе в 06-wishes.js). Голос пишеться до 60 с (межа в ritRecord): base64 у синхронізованому ключі. */
  const RMS_T={
    uk:{title:'Медіа ранку', voice:'Мій голос', video:'Відео', close:'Закрити',
      vHint:'Записи себе з майбутнього. Позначені ♪ тихо грають під час візуалізації після ранку.',
      vEmpty:'Ще нема записів. Скажи 30–60 секунд від себе, який уже там: що ти бачиш, як живеш, що відчуваєш.',
      inVis:'♪ у візуалізації', rec:'Записати голос · до 60 с', stop:'Зупинити запис', play:'Слухати', pause:'Пауза',
      rename:'Перейменувати', del:'Прибрати запис', delQ:'Прибрати запис?', delSub:'Його не буде на жодному пристрої. Повернути не вийде.',
      name:'Назва запису', namePh:'Напр. Я через рік — біля моря', more:'Дії із записом',
      viHint:'Відео, які повертають у стан «я вже там». YouTube, Instagram, TikTok — посиланням.',
      viEmpty:'Полиця порожня — додай перше відео.', add:'＋ Посилання', vmore:'Дії з відео'},
    en:{title:'Morning media', voice:'My voice', video:'Video', close:'Close',
      vHint:'Recordings of your future self. The ones marked ♪ play softly during the visualization after the morning.',
      vEmpty:'No recordings yet. Speak for 30–60 seconds as the you who is already there: what you see, how you live, what you feel.',
      inVis:'♪ in visualization', rec:'Record voice · up to 60 s', stop:'Stop recording', play:'Play', pause:'Pause',
      rename:'Rename', del:'Remove recording', delQ:'Remove this recording?', delSub:'It will be gone on every device. This can’t be undone.',
      name:'Recording name', namePh:'E.g. Me in a year — by the sea', more:'Recording actions',
      viHint:'Videos that bring you back to “I’m already there”. YouTube, Instagram, TikTok — as a link.',
      viEmpty:'The shelf is empty — add your first video.', add:'＋ Link', vmore:'Video actions'}
  };
  function rmsT(){ return RMS_T[(typeof ritEn==='function'&&ritEn())?'en':'uk']; }

  function ritMediaSheet(tab){
    const T=rmsT();
    const old=document.getElementById('ritMedia'); if(old) old.remove();
    let cur=tab==='video'?'video':'voice', playing='';
    const ov=document.createElement('div'); ov.className='asheet rms'; ov.id='ritMedia';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label',T.title);
    ov.innerHTML='<div class="asheet-in"></div>';
    document.body.appendChild(ov);
    const box=ov.firstChild;
    const close=()=>{ if(playing){ try{ ritStopAll(); }catch(_){} } window.__rmsRedraw=null; ov.remove(); };
    ov.addEventListener('click',e=>{ if(e.target===ov) close(); });
    const stopPlay=()=>{ try{ ritStopAll(); }catch(_){} playing=''; };
    const play=m=>{ stopPlay();
      try{ ritAudio=new Audio(m.a); playing=m.id;
        ritAudio.onended=()=>{ playing=''; draw(); };
        ritAudio.play().catch(()=>{ playing=''; draw(); }); }catch(_){ playing=''; } };
    const wave=id=>{ let h=0; const s=String(id||''); for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0;
      // «хвиля» для вигляду: стала для кожного запису, справжню амплітуду не рахуємо
      return Array.from({length:22},(_,i)=>{ h=(h*1103515245+12345)>>>0; return 4+(h>>>24)%11; }); };
    const draw=()=>{
      const mix=RIT.mix.filter(m=>m&&/^data:audio\//.test(String(m.a||''))), links=RIT.links||[], live=!!ritRec;
      const tabs=[['voice',T.voice+' · '+mix.length],['video',T.video+' · '+links.length]].map(([k,l])=>
        `<button type="button" role="tab" class="rms-tab ${k===cur?'on':''}" data-rmt="${k}" aria-selected="${k===cur?'true':'false'}">${esc(l)}</button>`).join('');
      let body='';
      if(cur==='voice'){
        const rows=mix.map(m=>{ const on=playing===m.id, iv=m.vis!==false;
          return `<div class="rms-v">
            <button type="button" class="rms-pl ${on?'on':''}" data-rmp="${esc(m.id)}" aria-label="${esc((on?T.pause:T.play)+': '+(m.label||''))}">${on?'II':'▶'}</button>
            <span class="rms-vt"><b>${esc(m.label||'')}</b><span class="rms-w" aria-hidden="true">${wave(m.id).map((h,i)=>`<i style="height:${h}px"${on&&i<9?' class="on"':''}></i>`).join('')}</span></span>
            <span class="rms-vr"><small>${esc(fmtDur(m.dur||0))}</small>
              <button type="button" class="rms-vis ${iv?'on':''}" data-rmv="${esc(m.id)}" aria-pressed="${iv?'true':'false'}">${esc(T.inVis)}</button></span>
            <button type="button" class="rms-mn" data-rmm="${esc(m.id)}" aria-label="${esc(T.more)}">⋯</button>
          </div>`; }).join('');
        body=`<p class="rms-hint">${esc(T.vHint)}</p>
          ${rows||`<p class="rms-empty">${esc(T.vEmpty)}</p>`}
          <button type="button" class="rms-rec ${live?'live':''}" data-rmr="1"><span class="dot" aria-hidden="true"></span>${live?esc(T.stop)+' <span class="rit-rectm">● '+esc(fmtDur(ritRecSec))+'</span>':esc(T.rec)}</button>`;
      } else {
        const cards=links.map(l=>{ const id=ytId(l.url), dom=String(l.url||'').replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
          return `<div class="rms-vc">
            <button type="button" class="rms-th ${id?'':'none'}" data-rml="${esc(l.id)}" ${id?`style="background-image:url('https://img.youtube.com/vi/${id}/hqdefault.jpg')"`:''} aria-label="${esc(l.title||dom)}"><span aria-hidden="true">▶</span></button>
            <span class="rms-vi"><b>${esc(l.title||dom)}</b><small>${esc(dom)}</small></span>
            <button type="button" class="rms-mn sm" data-rmlm="${esc(l.id)}" aria-label="${esc(T.vmore)}">⋯</button>
          </div>`; }).join('');
        body=`<p class="rms-hint">${esc(T.viHint)}</p>
          ${links.length?'':`<p class="rms-empty">${esc(T.viEmpty)}</p>`}
          <div class="rms-grid">${cards}<button type="button" class="rms-add" data-rma="1">${esc(T.add)}</button></div>`;
      }
      box.innerHTML=`<div class="asheet-grip"></div>
        <div class="rms-h"><b>${esc(T.title)}</b><button type="button" class="rsh-x" data-rmx="1" aria-label="${esc(T.close)}">✕</button></div>
        <div class="rms-tabs" role="tablist">${tabs}</div>${body}`;
      const $a=q=>box.querySelectorAll(q), find=id=>RIT.mix.find(x=>x.id===id);
      box.querySelector('[data-rmx]').onclick=close;
      $a('[data-rmt]').forEach(b=>b.onclick=()=>{ cur=b.dataset.rmt; draw(); });
      $a('[data-rmp]').forEach(b=>b.onclick=()=>{ const m=find(b.dataset.rmp); if(!m) return;
        if(playing===m.id) stopPlay(); else play(m); draw(); });
      $a('[data-rmv]').forEach(b=>b.onclick=()=>{ const m=find(b.dataset.rmv); if(!m) return;
        if(m.vis===false) delete m.vis; else m.vis=false; saveRitual(); draw(); });
      $a('[data-rmm]').forEach(b=>b.onclick=()=>{ const m=find(b.dataset.rmm); if(!m) return;
        actionSheet({title:m.label||T.voice, items:[
          {ic:'edit', label:T.rename, onClick:()=>inputModal({title:T.name, value:m.label||'', placeholder:T.namePh,
            onOk:v=>{ const t=String(v||'').trim().slice(0,60); if(t){ m.label=t; saveRitual(); draw(); } }})},
          {ic:'trash', label:T.del, danger:true, onClick:()=>confirmSheet({title:T.delQ, sub:T.delSub, okLabel:T.del,
            onOk:()=>{ if(playing===m.id) stopPlay(); RIT.mix=RIT.mix.filter(x=>x!==m); saveRitual(); try{ ritualRerender(); }catch(_){} draw(); }})}
        ]}); });
      const rb=box.querySelector('[data-rmr]'); if(rb) rb.onclick=()=>{ stopPlay(); ritWithCtx('m',()=>ritRecord('mix')); };
      $a('[data-rml]').forEach(b=>b.onclick=()=>{ const l=(RIT.links||[]).find(x=>x.id===b.dataset.rml); if(!l) return;
        try{ window.platform.openLink(l.url); }catch(_){ try{ const u=safeHref(l.url); if(u) window.open(u,'_blank','noopener'); }catch(__){} } });
      $a('[data-rmlm]').forEach(b=>b.onclick=()=>ritLinkMenu(b.dataset.rmlm));
      const ad=box.querySelector('[data-rma]'); if(ad) ad.onclick=ritAddLink;
    };
    // запис іде асинхронно, а меню посилань пише через ritualRerender — перемальовуємось разом із ранком
    window.__rmsRedraw=()=>{ if(document.getElementById('ritMedia')) draw(); };
    draw();
  }
  window.ritMediaSheet=ritMediaSheet;
