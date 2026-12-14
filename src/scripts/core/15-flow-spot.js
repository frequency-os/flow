  /* ════════ ФЛОУ-СПОТ: міні-простір поверх поточного екрана ════════ */
  let spotRec=null;
  function spotCtx(){
    const scr=(document.querySelector('.screen.active')||{}).id||'scr-home';
    const br=window.__flowPageBridge;
    if(scr==='scr-page'||scr==='scr-channel'){
      let nm=''; try{ nm=br&&br.folderName()||''; }catch(_){}
      return {key:'page',label:'📁 '+(nm||'Простір'),canWrite:!!br};
    }
    if(/^scr-(finance|debts|spend|work)$/.test(scr)) return {key:'fin',label:'💰 Гроші'};
    if(scr==='scr-planner') return {key:'plan',label:'📅 Планер'};
    if(scr==='scr-goals') return {key:'goals',label:'🎯 Цілі'};
    if(scr==='scr-projects') return {key:'projects',label:'🚀 Проєкти'};
    return {key:'home',label:'🏠 Огляд'};
  }
  function spotChips(key){
    if(key==='page') return ['Додай план на тиждень','Зроби таблицю витрат','Додай чекліст на завтра'];
    if(key==='fin') return ['Куди пішли гроші?','Скільки можу відкласти?','Постав блок на бюджет'];
    if(key==='plan') return ['Заповни мій день','Встав перерву 30 хв','Що встигну сьогодні?'];
    if(key==='goals') return ['Розбий ціль на кроки','Що головне цього тижня?'];
    if(key==='projects') return ['Який проєкт зараз просідає?','Наступний крок по проєкту','Розбий проєкт на кроки'];
    return ['Що зараз головне?','План на сьогодні','Додай блок у планер'];
  }
  function flowSpotEl(){
    let el=document.getElementById('flowSpot');
    if(el) return el;
    el=document.createElement('div'); el.id='flowSpot';
    /* Спрощене віконце (новий вигляд, 05.12.2026). Ярослав: «забитий всім і нічого не понятно… треба,
       щоб він розумів, що він у цій папці, щоб можна було спілкуватись, додати файли, розказати чи написати».
       Тому тут лишилось: хто (тап — змінити помічника) і що він бачить · весь чат · закрити;
       унизу — «+» (файл чи фото), поле, один мікрофон, надіслати. «Сон» переїхав у меню «⋯» вікна ШІ,
       «виклик голосом» — туди ж (кнопку з 42-voice-island.js ховає 24-glass.css). */
    const en=(window.flowLang&&window.flowLang())==='en';
    const T=(uk,e)=>en?e:uk;
    el.innerHTML=`<div class="fs-head">
        <button class="fs-who" id="fsPick" title="${T('Змінити помічника','Change helper')}" aria-label="${T('Змінити помічника','Change helper')}"><span class="fs-pet" id="fsPet"></span><span class="fs-wt"><span class="fs-nm" id="fsNm"></span><span class="fs-ctx" id="fsCtx"></span></span></button>
        <button class="fs-x" id="fsFull" title="${T('Відкрити весь чат','Open full chat')}" aria-label="${T('Відкрити весь чат','Open full chat')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg></button>
        <button class="fs-x" id="fsX" title="${T('Закрити','Close')}" aria-label="${T('Закрити','Close')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="fs-body" id="fsBody"></div>
      <div class="fs-chips" id="fsChips"></div>
      <div class="fs-in">
        <button class="fs-add" id="fsAdd" title="${T('Додати файл або фото','Add a file or photo')}" aria-label="${T('Додати файл або фото','Add a file or photo')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        <input id="fsInput" placeholder="${T('Напиши або скажи…','Type or say…')}" autocomplete="off">
        <button class="fs-mic" id="fsMic" title="${T('Говорити','Speak')}" aria-label="${T('Говорити','Speak')}">${AI_SVG.mic}</button>
        <button class="fs-send" id="fsSend" title="${T('Надіслати','Send')}" aria-label="${T('Надіслати','Send')}">↑</button></div>`;
    document.body.appendChild(el);
    el.querySelector('#fsX').onclick=()=>flowSpotClose();
    el.querySelector('#fsPick').onclick=()=>{ flowSpotClose(); setTimeout(()=>{ if(window.petPickerSheet) window.petPickerSheet(); },120); };
    el.querySelector('#fsFull').onclick=()=>{ const c=spotCtx(); flowSpotClose(); setTimeout(()=>spotOpenFull(c),120); };
    // файли й фото вміє весь чат («+» там: фото, документ, промти) — тому «+» веде туди й одразу відкриває вибір
    el.querySelector('#fsAdd').onclick=()=>{ const c=spotCtx(); flowSpotClose();
      setTimeout(()=>Promise.resolve(spotOpenFull(c)).then(()=>setTimeout(()=>{ try{ if(document.getElementById('aiScr')&&!document.getElementById('aiPlus')) aiPlusSheet(); }catch(e){ console.error('spot plus',e); } },350)),120); };
    el.querySelector('#fsSend').onclick=()=>flowSpotSend(el.querySelector('#fsInput').value);
    el.querySelector('#fsInput').addEventListener('keydown',e=>{ if(e.key==='Enter') flowSpotSend(e.target.value); });
    el.querySelector('#fsMic').onclick=()=>spotMicToggle();
    return el;
  }
  // рядок під іменем: простими словами, що помічник зараз бачить
  function spotCtxLine(ctx){
    const en=(window.flowLang&&window.flowLang())==='en';
    if(ctx.key==='page'){
      let nm=''; try{ nm=window.__flowPageBridge.folderName()||''; }catch(_){}
      return nm?(en?'Sees folder “'+nm+'”':'Бачить папку «'+nm+'»'):(en?'Sees this page':'Бачить цю сторінку');
    }
    const names={fin:['Гаманець','Wallet'], plan:['Планер','Planner'], goals:['Цілі','Goals'], projects:['Проєкти','Projects'], home:['Огляд','Home']};
    const n=names[ctx.key]||names.home;
    return en?'Sees: '+n[1]:'Бачить: '+n[0];
  }
  /* «Весь чат» з віконця: у папці — чат САМЕ ЦІЄЇ папки (ментор, окрема історія, 11-ai-flow.js),
     на інших екранах — загальний чат. */
  function spotOpenFull(ctx){
    try{
      if(ctx&&ctx.key==='page'){
        let fk=''; try{ fk=String(window.__flowPageBridge.curKey()||'').split('__sp_')[0]; }catch(_){}
        if(fk&&typeof folders==='object'&&folders[fk]){
          // не через aiMentorOpen: той першого разу одразу питає «роль ментора» — зайвий крок, коли людина
          // просто хоче поговорити про папку. Роль лишається у смузі ментора зверху розмови.
          if(document.getElementById('aiScr')) aiClose();
          return aiMentorEnter(fk).then(ok=>{
            if(!ok){ try{ plToast(aiBusy?aiName()+' ще відповідає — за мить':'Хмара ще звіряється — спробуй за мить'); }catch(_){} return false; }
            // поки читалось сховище, людина могла піти з папки чи відкрити загальний чат іншою кнопкою —
            // тоді ментора вимикаємо: інакше на екрані був би один чат, а повідомлення йшли б в інший
            let nowFk=''; try{ nowFk=String(window.__flowPageBridge.curKey()||'').split('__sp_')[0]; }catch(_){}
            // curKey() памʼятає останню папку й після виходу з неї, тож ще звіряємо сам екран (spotCtx)
            let onPage=false; try{ const c=spotCtx(); onPage=!!c&&c.key==='page'; }catch(_){}
            if(!onPage||nowFk!==fk||document.getElementById('aiScr')){ try{ aiMentorExit(); }catch(_){} return false; }
            aiChatSheet(); return true;
          }).catch(e=>{ console.error('spotOpenFull',e);
            try{ plToast(flowLang()==='en'?'Could not open the folder chat. Try again.':'Не вдалося відкрити чат папки. Спробуй ще раз.'); }catch(_){}
            return false; });
        }
      }
      aiChatSheet();
    }catch(e){ console.error('spotOpenFull',e); }
  }
  function flowSpotToggle(){ document.body.classList.contains('spot-open')?flowSpotClose():flowSpotOpen(); }
  function flowSpotOpen(){
    try{ fcSayHide(); }catch(_){}
    const el=flowSpotEl(); const p=FLOW_PETS[petCur()]; const ctx=spotCtx();
    el.querySelector('#fsPet').innerHTML=petSVG(petCur(),32);
    el.querySelector('#fsNm').textContent=p.name;
    el.querySelector('#fsCtx').textContent=spotCtxLine(ctx);   // словами: «Бачить папку «Ремонт»»
    // без імені в полі: «Скажи »+ім'я+«у» давало «Міау», «Ліраy» (аудит СДВГ, 12.10.2026); тепер просто «Напиши або скажи…»
    el.querySelector('#fsInput').placeholder=((window.flowLang&&window.flowLang())==='en')?'Type or say…':'Напиши або скажи…';
    const ch=el.querySelector('#fsChips');
    ch.innerHTML=spotChips(ctx.key).slice(0,2).map(c=>`<span class="fs-chip">${c}</span>`).join('');   // дві підказки, не три
    ch.querySelectorAll('.fs-chip').forEach(c=>c.onclick=()=>flowSpotSend(c.textContent));
    document.body.classList.add('spot-open');
    spotRender();   // одразу те, що вже в пам'яті; а коли сховище прочитане — остаточна історія (та сама, що у великому чаті)
    aiChatLoad().then(()=>{ if(document.body.classList.contains('spot-open')) spotRender(); }).catch(()=>{});
    setTimeout(()=>{ try{ el.querySelector('#fsInput').focus(); }catch(_){} },250);
  }
  function flowSpotClose(){ document.body.classList.remove('spot-open'); if(spotRec){ try{ spotRec.stop(); }catch(_){} } }
  /* ШКІРА МІНІВІКНА (07.12.2026, крок Г-2 «один Спарк»). Раніше тут була власна flowSpotSend з окремою
     історією spotMsgs і окремим викликом моделі. Тепер мінівікно — лише інша шкіра двигуна aiEngineSend:
     та сама історія aiChatMsgs, ті самі шторки, ліміт змін і «Скасувати», той самий aiBusy (два вікна
     не відповідають одночасно). Блоки на сторінку папки додає агент (folder_build), тож FLOW_PAGE не потрібен. */
  function spotRender(){
    const body=document.querySelector('#flowSpot #fsBody'); if(!body) return;
    const en=(window.flowLang&&window.flowLang())==='en';
    const msgs=aiChatMsgs.filter(m=>!(m.role==='assistant'&&m.streaming)).slice(-4);   // остання пара-дві реплік, не вся історія
    let h=msgs.map(m=>{
      if(m.role==='user') return `<div class="fs-msg u">${esc(m.content)}</div>`;
      const pr=m.folderPrivate?{text:aiStreamText(m.content)}:aiParseBlocks(m.content);
      let s='';
      // слід дій і картки (день, цілі, гаманець, папка) мають кнопки лише у великому чаті — тут тільки вказівка туди
      if(m.trace&&m.trace.steps&&m.trace.steps.length) s+=`<div class="fs-done">⚡ ${aiPlz(m.trace.steps.length,'крок','кроки','кроків')}</div>`;
      s+=`<div class="fs-msg">${aiMD(pr.text)}</div>`;
      if(m.fcard||m.gcard||m.dcard||m.wcard||m.widgets||(m.trace&&m.trace.steps&&m.trace.steps.length)) s+=`<button type="button" class="fs-chip" data-spotfull="1">${en?'Show in chat':'Показати в чаті'} ›</button>`;
      return s;
    }).join('');
    if(aiBusy) h+=`<div class="fs-msg" id="fsStream">${aiBusyHTML()}</div>`;
    body.innerHTML=h;
    body.querySelectorAll('[data-spotfull]').forEach(b=>b.onclick=()=>{ const c=spotCtx(); flowSpotClose(); setTimeout(()=>spotOpenFull(c),120); });
    const ch=document.querySelector('#flowSpot #fsChips'); if(ch) ch.style.display=aiChatMsgs.length?'none':'';   // підказки — лише на порожньому чаті
    body.scrollTop=body.scrollHeight;
  }
  const AI_UI_SPOT={
    attach:false,   // у мінівікні вкладень нема (двигун: ui.attach)
    // c.label містить назву папки — це дані людини (могла прийти з імпорту): без переносів рядків і коротко, щоб не стала вказівкою моделі
    sysAddon(){ const c=spotCtx(); const lb=String(c.label||'').replace(/[\r\n]+/g,' ').slice(0,40); return 'МІНІ-ВІКНО: людина пише з маленького вікна поверх екрана «'+lb+'». Відповідай КОРОТКО: 1–3 речення.'; },
    beforeSend(){
      if(aiActionReceipt) aiActionReceipt.remove();
      aiActionReceipt=null;
      const inp=document.getElementById('fsInput'); if(inp) inp.value='';
    },
    render(){ spotRender(); },
    head(){},
    busy(on){ const cap=document.getElementById('flowCap'); if(cap) cap.classList.toggle('busy',!!on); },
    delta(){
      const el=document.getElementById('fsStream');
      if(el){ el.innerHTML=aiBusyHTML(); const b=document.getElementById('fsBody'); if(b) b.scrollTop=b.scrollHeight; }
      else spotRender();
    },
    toTop(){ const b=document.getElementById('fsBody'); if(b) b.scrollTop=b.scrollHeight; }   // у мінівікні завжди до кінця
  };
  async function flowSpotSend(q){
    q=String(q||'').trim(); if(!q) return;
    if(aiBusy){ try{ plToast(flowLang()==='en'?'Still answering — one moment':aiName()+' ще відповідає — за мить'); }catch(_){} return; }   // не мовчки: інакше людина не бачить реакції
    try{ await aiChatLoad(); }catch(_){}   // історія має бути прочитана до відповіді: інакше стара історія затре нову (як і у великому чаті)
    return aiEngineSend(q,AI_UI_SPOT);
  }
  async function spotMicToggle(){
    const btn=document.querySelector('#flowSpot .fs-mic');
    if(spotRec){ try{ spotRec.stop(); }catch(_){} return; }
    try{
      aiSpeakStop&&aiSpeakStop();
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const mime=MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':(MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':'');
      spotRec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
      const chunks=[];
      spotRec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
      spotRec.onstop=async()=>{
        stream.getTracks().forEach(t=>t.stop());
        if(btn) btn.classList.remove('rec');
        const blob=new Blob(chunks,{type:spotRec.mimeType||'audio/mp4'}); spotRec=null;
        if(blob.size<1200){ plToast('🎙 Закоротко'); return; }
        const t=await aiTranscribeBlob(blob);
        if(t) flowSpotSend(t);
      };
      spotRec.start(); if(btn) btn.classList.add('rec');
      plToast('🎙 Говори — тап ще раз, щоб зупинити');
    }catch(e){ plToast('⚠️ Нема доступу до мікрофона'); spotRec=null; }
  }
  /* safety-stop: запис спотлайту не має тихо писати у фоні, коли апку згорнули */
  document.addEventListener('visibilitychange',function(){
    if(document.hidden&&spotRec){
      try{ plToast('🎙 Запис зупинено — застосунок згорнуто'); }catch(_){}
      try{ spotRec.stop(); }catch(_){}
    }
  });
  window.flowCapRender=flowCapRender; window.petPickerSheet=petPickerSheet; window.petSVG=petSVG;
  window.flowSpotOpen=flowSpotOpen;

  /* ── повноекранний UI ── */
  function aiChatSheet(){
    setTimeout(()=>{ try{ if(aiMentorFk||aiThreadId) return; aiMorningMaybe(); aiWeeklyMaybe(); }catch(_){} }, 700);   // бриф — лише в загальному чаті
    aiBackPillOff();
    if(document.getElementById('aiScr')) return;
    const scr=document.createElement('div'); scr.id='aiScr'; scr.className='aiscr aid';   // aid — «щільний» вигляд (56-ai-dense.css, 13.12.2026, макет напрямок Б)
    scr.innerHTML=`
      <div class="ai-aurora"></div>
      <aside class="ai-chats" id="aiChats" aria-label="Чати" data-i18n-attr="aria-label:ai.chats"></aside>
      <div class="aiw-grip" id="aiwGrip" role="separator" aria-orientation="vertical" aria-label="Ширина панелі AI Core" title="Потягни, щоб змінити ширину" data-i18n-attr="aria-label:ai.gripAria;title:ai.gripTitle"></div>
      <aside class="ai-widgets" id="aiWidgets" aria-label="Віджети" data-i18n-attr="aria-label:ai.widgets"></aside>
      <div class="ai-head" id="aiHead"></div>
      <div class="ai-body" id="aiChatBody"></div>
      <div class="ai-dock">
        <div class="ai-views" id="aiViews"></div>
        <div class="ai-in">
          <button class="ai-mic ai-plusb" id="aiPlusBtn" title="Додати: промти, памʼять, фото, документ" aria-label="Додати: промти, памʼять, фото, документ" data-i18n-attr="title:ai.plus;aria-label:ai.plus">${aiIco('plus',17)}</button>
          <input id="aiInput" placeholder="${esc(aiInputPh())}" autocomplete="off">
          <button class="ai-mic" id="aiMic" title="Диктувати" aria-label="Диктувати" data-i18n-attr="title:ai.dictate;aria-label:ai.dictate">${AI_SVG.mic}</button>
          <button class="ai-send" id="aiSend" title="Надіслати" aria-label="Надіслати" data-i18n-attr="title:ai.send;aria-label:ai.send">${AI_SVG.send}</button>
        </div>
      </div>`;
    document.body.appendChild(scr);
    document.body.classList.add('ai-open');
    i18n.apply(scr);   // aria/title статичних елементів вікна — за мовою
    aiWinDot=false; aiWinApply(); aiWinGripBind();
    { const lk=document.getElementById('lkAside'); if(lk) lk.inert=true; }   // «Звʼязки» під Флоу — недосяжні для Tab і читалки (30.11.2026)
    scr.querySelector('#aiPlusBtn').onclick=e=>{ e.stopPropagation(); aiPlusSheet(); };
    scr.querySelector('#aiSend').onclick=()=>aiChatSend(document.getElementById('aiInput').value);
    scr.querySelector('#aiInput').addEventListener('keydown',e=>{ if(e.key==='Enter') aiChatSend(e.target.value); });
    scr.querySelector('#aiInput').addEventListener('input',e=>{
      const v=e.target.value;
      if(v[0]==='/') aiSlashShow(v.slice(1).split(/\s/)[0].toLowerCase());
      else aiSlashHide();
    });
    scr.querySelector('#aiMic').onclick=()=>aiMicToggle();
    scr.querySelector('#aiInput').placeholder=aiInputPh();
    aiRenderHead(); aiRenderViews(); aiRenderBody(); aiChatsRender();
    aiChatLoad().then(()=>{ aiRenderHead(); aiRenderViews(); aiRenderBody(); aiChatsRender(); });
    // список чатів: власні чати і чати папок читаються ліниво — лише коли сховище відповіло
    Promise.all([aiThreadsLoad(), aiMentorLoad()]).then(()=>aiChatsRender()).catch(()=>{});
    window.__aiHamAct=null; // нове заняття в гамачку при кожному відкритті
  }
  function aiClose(){
    if(aiDict){ try{ aiDict.cancel(); }catch(_){} aiDict=null; }   // закрили чат — мікрофон вимикаємо одразу (BUGP-2, рецензія 09.12)
    try{ aiTalkClose(); }catch(_){}   // і «Розмову голосом», якщо йшла
    try{ aiThreadExit(); }catch(e){ console.error('aiThreadExit',e); }   // чат зі списку — назад у сховище, загальна — на місце
    let wasMentor=''; try{ wasMentor=aiMentorFk; aiMentorExit(); }catch(e){ console.error('aiMentorExit',e); }   // історія папки — назад у схованку, загальна — на місце
    if(wasMentor) setTimeout(()=>{ try{ if(window.renderPgLinks) window.renderPgLinks(); }catch(_){}   // рядок «Ментор» у папці — свіжа кількість
      try{ if(wasMentor===AI_WALLET_FK&&typeof renderFinance==='function'&&document.getElementById('scr-finance')?.classList.contains('active')) renderFinance(); }catch(_){} },0);   // вкладка «Наставник» — свіжа розмова
    if(aiActionReview) aiActionReview.cancel();
    if(aiActionReceipt) aiActionReceipt.remove();
    aiActionReceipt=null;
    aiSpeakStop(); aiSlashHide();
    const ms=document.getElementById('aiMemSheet'); if(ms) ms.remove();
    const s=document.getElementById('aiScr'); if(s) s.remove();
    document.body.classList.remove('ai-open');
    aiWinDot=false; aiWinApply();   // без вікна — ні режиму, ні кружка
    { const lk=document.getElementById('lkAside'); if(lk) lk.inert=false; }
    try{ if(window.__fcJustWoke) setTimeout(flowCapRender,60); }catch(_){}
  }
  /* ══════════ РЕЖИМИ ВІКНА НА НОУТБУЦІ (05.12.2026, макет «згортання») ══════════
     ≥1024: весь екран · панель збоку (ширина тягнеться за лівий край) · міні-вікно в куті · кружок ✦ (згорнуто,
     розмова не закривається). Колонка чатів: розгорнута · лише іконки · прихована; у панелі й міні — іконки.
     Телефон завжди на весь екран. Лише вигляд: prefSet, як htabs_view; даних не торкається. */
  const AIW_MODES=['full','side','mini'];
  const AIW_SVG=d=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const AIW_BTNS=[
    ['full','aiw.full',AIW_SVG('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')],
    ['side','aiw.side',AIW_SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M13.5 4.5v15"/>')],
    ['mini','aiw.mini',AIW_SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><rect x="11.5" y="11.5" width="7" height="6" rx="1.2"/>')],
    ['dot','aiw.dot',AIW_SVG('<path d="M6 12h12"/>')]
  ];
  let aiWinMode='full', aiWinW=440, aiColPref='', aiWinDot=false;
  try{ const v=localStorage.getItem('ai_win_mode'); if(AIW_MODES.includes(v)) aiWinMode=v;
    const w=+localStorage.getItem('ai_win_w'); if(w>=340&&w<=900) aiWinW=w;
    const c=localStorage.getItem('ai_chats_col'); if(c==='ic'||c==='hid') aiColPref=c; }catch(_){}
  const aiWide=()=>window.innerWidth>=1024;
  // колонка насправді: у панелі й міні розгорнута не вміщається — там іконки (або прихована)
  const aiNavHd=()=>aiWide()&&aiWinMode==='full'&&!aiWinDot&&aiColEff()==='';   // колонка розгорнута: особистість у ній, у шапці — назва чату
  function aiColEff(){ return aiWinMode==='full'?aiColPref:(aiColPref==='hid'?'hid':'ic'); }
  function aiWinApply(){
    const scr=document.getElementById('aiScr'), b=document.body;
    ['aiw-full','aiw-side','aiw-mini','aiw-dot'].forEach(c=>b.classList.remove(c));
    if(!scr){ aiDotShow(false); return; }
    b.classList.add('aiw-'+(aiWinDot?'dot':aiWinMode));
    b.style.setProperty('--aiw', aiWinW+'px');
    scr.classList.remove('aicol-ic','aicol-hid'); const c=aiColEff(); if(c) scr.classList.add('aicol-'+c);
    // кружок: застосунок знову весь твій — без «ai-open» (нижня панель, котик, «Звʼязки» повертаються)
    b.classList.toggle('ai-open', !(aiWinDot&&aiWide()));
    const covers=!aiWide()||(!aiWinDot&&aiWinMode==='full');
    { const lk=document.getElementById('lkAside'); if(lk) lk.inert=covers; }
    aiDotShow(aiWinDot&&aiWide());
    if(aiWinDot&&aiWide()) aiDotPlace();   // ширина вікна змінилась — котик міг посунутись
    try{ aiWdSync(); }catch(e){ console.error('aiWdSync',e); }   // режим чи ширина змінились — права панель могла з'явитись чи зникнути
  }
  function aiWinSet(m,tmp){   // tmp — лише на цей сеанс: вибір людини в налаштуваннях не перезаписуємо
    if(!AIW_MODES.includes(m)) return;
    aiWinDot=false; aiWinMode=m; if(!tmp){ try{ prefSet('ai_win_mode',m); }catch(_){} }
    aiWinApply(); try{ aiRenderHead(); }catch(_){} aiChatsRender();
    try{ window.platform.haptic('select'); }catch(_){}
  }
  /* Перехід з картки (День → Планер, Цілі, Гаманець, папка). Ноутбук: AI Core стискається в «панель збоку» і лишається
     поруч, розмова не зникає, а розділ відкривається ліворуч. Телефон і вузьке вікно — як було: вікно закривається. */
  function aiLeaveForSection(){
    if(aiWide()&&document.getElementById('aiScr')&&!aiWinDot){ if(aiWinMode==='full') aiWinSet('side',true); return; }
    aiClose();
  }
  /* «Зайди в …»: перехід, замовлений інструментами open і diary, виконується тут — після того, як відповідь дописана.
     Ноутбук: AI Core стискається в «панель збоку» (aiLeaveForSection), розмова лишається поруч. Телефон: вікно закривається
     і зʼявляється плашка «До розмови». Щоденник після запису — ще й «друкує» новий запис (22-diary.js, diaTypeIn). */
  function aiBackPillOff(){ const p=document.getElementById('aiBackPill'); if(p) p.remove(); }
  function aiBackPill(){
    aiBackPillOff();
    const p=document.createElement('button'); p.id='aiBackPill'; p.type='button'; p.className='ai-backpill';
    p.innerHTML=AI_SVG.back+'<span>До розмови</span>';
    p.onclick=()=>{ aiBackPillOff(); try{ aiChatSheet(); }catch(err){ console.error('aiBackPill',err); } };
    document.body.appendChild(p);
    setTimeout(()=>{ if(p.isConnected) p.remove(); },60000);
  }
  function aiNavRun(){ const n=aiTurnNav; aiTurnNav=null; if(n) aiNavGo(n); }
  function aiNavGo(n){
    const wide=aiWide();
    try{ aiChatsToggle(false); }catch(_){}
    aiLeaveForSection();
    const go=()=>{ try{
      if(!wide&&document.body.classList.contains('ai-open')) return;   // за ці 180 мс вікно відкрили знову — не перебиваємо
      if(n.where==='diary'){ if(window.goDiary) window.goDiary(n.ds); if(n.typed&&window.diaTypeIn) setTimeout(()=>window.diaTypeIn(n.ds,n.typed),260); }
      else if(n.where==='folder'){ if(typeof goFolder==='function'&&folders&&folders[n.key]) goFolder(n.key); }
      else if(n.where==='book'){ if(window.goDiaryBook) window.goDiaryBook(n.id); }
      else if(n.where==='goals'){ if(typeof goGoals==='function') goGoals(); }
      else if(n.where==='planner'){ if(typeof goPlanner==='function') goPlanner(); }
      else if(n.where==='wishes'){ if(typeof goWishes==='function') goWishes(); }
      else if(n.where==='journal'){ if(typeof goJournal==='function') goJournal(); }
      else if(n.where==='wallet'){ if(typeof goFinance==='function') goFinance(); }
      else if(n.where==='more'){ if(typeof goMore==='function') goMore(); }
      else if(n.where==='home'){ if(typeof goHome==='function') goHome(); }
      if(!wide) aiBackPill();
    }catch(err){ console.error('aiNavRun',err); } };
    if(wide) go(); else setTimeout(go,180);
  }
  function aiWinMinimize(){ aiWinDot=true; aiChatsToggle(false); aiWinApply(); }
  function aiDotShow(on){
    let d=document.getElementById('aiDot');
    if(!on){ if(d) d.remove(); return; }
    if(d) return;
    d=document.createElement('button'); d.id='aiDot'; d.type='button'; d.className='ai-dot-fab';
    d.setAttribute('aria-label','Повернути AI Core · '+aiConvTitle()); d.title='Повернути AI Core';
    d.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 6c.6 3.6 2.2 5.2 5.8 5.8.4.07.4.63 0 .7-3.6.6-5.2 2.2-5.8 5.8-.07.4-.63.4-.7 0-.6-3.6-2.2-5.2-5.8-5.8-.4-.07-.4-.63 0-.7 3.6-.6 5.2-2.2 5.8-5.8.07-.4.63-.4.7 0z"/></svg>';
    d.onclick=()=>{ aiWinDot=false; aiWinApply(); try{ aiRenderHead(); }catch(_){} const i=document.getElementById('aiInput'); if(i) i.focus(); };
    document.body.appendChild(d);
    aiDotPlace(d);
  }
  /* кружок ✦ і котик стоять в одному куті (right/bottom 22px) — кружок накривав котика (знайшов Ярослав 13.12.2026).
     Котик видно — кружок стає ліворуч від нього з проміжком 12px; котика сховано — кружок лишається в куті. */
  function aiDotPlace(d){
    d=d||document.getElementById('aiDot'); if(!d) return;
    d.style.right='';
    const c=document.getElementById('flowCap'); if(!c||getComputedStyle(c).display==='none') return;
    const cr=c.getBoundingClientRect(), dr=d.getBoundingClientRect(); if(!cr.width) return;
    const hit=dr.left<cr.right&&dr.right>cr.left&&dr.top<cr.bottom&&dr.bottom>cr.top;
    if(hit) d.style.right=Math.round(window.innerWidth-cr.left+12)+'px';
  }
  // колонка: у весь екран — розгорнута → іконки → прихована; у панелі й міні — іконки ⇄ прихована
  function aiColCycle(){
    if(aiWinMode==='full') aiColPref=aiColPref===''?'ic':(aiColPref==='ic'?'hid':'');
    else aiColPref=aiColEff()==='hid'?'ic':'hid';
    try{ prefSet('ai_chats_col',aiColPref); }catch(_){}
    aiChatsToggle(false); aiWinApply(); aiChatsRender(); try{ aiRenderHead(); }catch(_){}
  }
  // ширина панелі збоку — тягнути за лівий край
  function aiWinGripBind(){
    const g=document.getElementById('aiwGrip'); if(!g||g.__b) return; g.__b=1;
    g.onpointerdown=e=>{
      if(aiWinMode!=='side'||aiWinDot) return;
      e.preventDefault(); const id=e.pointerId;
      const max=()=>Math.min(900,window.innerWidth-360);
      const mv=ev=>{ if(ev.pointerId!==id) return; aiWinW=Math.round(Math.max(340,Math.min(max(),window.innerWidth-ev.clientX))); document.body.style.setProperty('--aiw',aiWinW+'px'); };
      const up=ev=>{ if(ev&&ev.pointerId!==id) return; window.removeEventListener('pointermove',mv); window.removeEventListener('pointerup',up); window.removeEventListener('pointercancel',up);
        document.body.classList.remove('aiw-drag'); try{ prefSet('ai_win_w',String(aiWinW)); }catch(_){} };
      document.body.classList.add('aiw-drag');
      window.addEventListener('pointermove',mv); window.addEventListener('pointerup',up); window.addEventListener('pointercancel',up);
    };
  }
  /* ── Права панель віджетів (пакет 3 «віджети в AI Core», 13.12.2026) ──
     Лише ноутбук (≥1024) і режим «на весь екран»: розмова посередині, картки, які показала модель (m.widgets, інструмент show),
     — праворуч, вкладками. Панелі нема, доки нічого не показано: порожнього вікна не буває.
     Два вигляди: «Текст + віджети» (за замовчуванням) і «Лише текст» (✕ в панелі): тоді картки лишаються в розмові,
     а під ними зʼявляється «Показувати справа». Вигляд — на цьому пристрої (localStorage ai_wd_pane), у хмару не йде;
     даних панель не чіпає: картки живі й лише читають, як і в розмові. */
  const AIWD_NAMES={day:['День','Day'],wallet:['Гаманець','Wallet'],goals:['Цілі','Goals'],path:['Шлях','Path']};
  let aiWdOn=true, aiWdActive='', aiWdSig='', aiWdLastOk=null;
  try{ aiWdOn=localStorage.getItem('ai_wd_pane')!=='off'; }catch(_){}
  function aiWdSave(){ try{ localStorage.setItem('ai_wd_pane',aiWdOn?'on':'off'); }catch(_){} }
  const aiWdFull=()=>aiWide()&&!aiWinDot&&aiWinMode==='full';   // де панель взагалі можлива
  const aiWdPaneOK=()=>aiWdFull()&&aiWdOn;
  function aiWidgetHTML(w){
    try{
      if(w.kind==='folder'&&typeof window.tdFolderCardHTML==='function') return window.tdFolderCardHTML(w.key);
      if(w.kind==='goals'&&typeof window.tdGoalsCardHTML==='function') return window.tdGoalsCardHTML();
      if(w.kind==='day'&&typeof window.tdDayCardHTML==='function') return window.tdDayCardHTML();
      if(w.kind==='wallet'&&typeof window.tdWalletCardHTML==='function') return window.tdWalletCardHTML();
      if(w.kind==='path'&&typeof window.tdPathCardHTML==='function') return window.tdPathCardHTML();
    }catch(e){ console.error('widget',e); }
    return '';
  }
  // унікальні картки розмови; показана знову стає найновішою
  function aiWdList(){
    const order=[], map={};
    aiChatMsgs.forEach(m=>(m.widgets||[]).forEach(w=>{
      const id=w.kind+(w.key?':'+w.key:''), i=order.indexOf(id); if(i>=0) order.splice(i,1);
      order.push(id); map[id]=Object.assign({id},w);
    }));
    return order.map(id=>map[id]);
  }
  const aiWdOpenNow=()=>aiWdPaneOK()&&aiWdList().length>0;
  function aiWdName(w){
    const en=(typeof flowLang==='function'&&flowLang()==='en');
    if(w.kind==='folder'){ try{ return String(folders[w.key].name||'').slice(0,18)||'…'; }catch(_){ return '…'; } }
    return (AIWD_NAMES[w.kind]||[w.kind,w.kind])[en?1:0];
  }
  function aiWdRender(){
    const scr=document.getElementById('aiScr'), el=document.getElementById('aiWidgets'); if(!scr||!el) return;
    const list=aiWdList(), open=aiWdPaneOK()&&list.length>0;
    /* Поки модель нічого не показала, правий стовпець — компактна «Сьогодні» (82-start-core.js): лише ноутбук, режим «на весь екран» */
    let scsOn=false; try{ scsOn=!open&&!aiMentorFk&&!aiThreadId&&aiWdPaneOK()&&typeof window.scsPaneOn==='function'&&window.scsPaneOn(); }catch(_){}
    if(scsOn){ scr.classList.add('aiwd-on','scs-pane'); aiWdSig=''; el.innerHTML=window.scsPaneHTML(); return; }
    scr.classList.remove('scs-pane');
    scr.classList.toggle('aiwd-on',open);
    if(!open){ el.innerHTML=''; aiWdSig=''; return; }
    const sig=list.map(w=>w.id).join('|');
    if(sig!==aiWdSig){ aiWdSig=sig; aiWdActive=list[list.length-1].id; }   // зʼявилась нова картка — одразу її вкладка
    if(!list.some(w=>w.id===aiWdActive)) aiWdActive=list[list.length-1].id;
    const cur=list.find(w=>w.id===aiWdActive), en=(typeof flowLang==='function'&&flowLang()==='en');
    const keep=el.querySelector('.aiwd-b'), top=keep?keep.scrollTop:0;
    el.innerHTML=`<div class="aiwd-h"><div class="aiwd-tabs" role="tablist" aria-label="${en?'Widgets':'Віджети'}">${list.map(w=>`<button type="button" role="tab" class="${w.id===aiWdActive?'on':''}" aria-selected="${w.id===aiWdActive}" data-aiwd="${esc(w.id)}">${esc(aiWdName(w))}</button>`).join('')}</div>`+
      `<button type="button" class="aiwd-x" data-aiwd-x="1" title="${en?'Text only':'Лише текст'}" aria-label="${en?'Text only: hide the side panel':'Лише текст: сховати панель справа'}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`+
      `<div class="aiwd-b" role="tabpanel">${cur?aiWidgetHTML(cur):''}</div>`;
    const nb=el.querySelector('.aiwd-b'); if(nb&&top) nb.scrollTop=top;
  }
  // режим чи ширина вікна змінились: панель могла з'явитись чи зникнути — картки переїжджають між розмовою й панеллю
  function aiWdSync(){
    const ok=aiWdPaneOK();
    aiWdRender();
    if(aiWdLastOk!==null&&ok!==aiWdLastOk&&aiChatMsgs.length&&document.getElementById('aiChatBody')) aiRenderBody();
    aiWdLastOk=ok;
  }
  /* Чіпси «Показати» під текстовою відповіддю (пакет 4, 13.12.2026): слід відповіді каже, що модель читала день, цілі чи гаманець
     (m.trace.shelf), а картки в ній нема — тоді одна кнопка на кожну. Тап додає картку до цього повідомлення (лише сесія).
     Гаманець — лише коли розділ «Фінанси» відкритий для AI, як і в інструменті show. */
  const AI_SHOW_SHELF={day:['day','День','Day'],goals:['goals','Цілі','Goals'],fin:['wallet','Гаманець','Wallet']};
  function aiShowChipsHTML(m,mi){
    if(m.streaming||m.folderPrivate||!m.trace||!Array.isArray(m.trace.shelf)) return '';
    const en=(typeof flowLang==='function'&&flowLang()==='en'), have=(m.widgets||[]).map(w=>w.kind), seen={};
    const chips=m.trace.shelf.map(x=>AI_SHOW_SHELF[x.k]).filter(c=>{
      if(!c||seen[c[0]]||have.includes(c[0])) return false; seen[c[0]]=1;
      return !(c[0]==='wallet'&&aiSectionOff('finance'));
    });
    if(!chips.length) return '';
    return `<div class="aiwd-chips">${chips.map(c=>`<button type="button" class="aiwd-chip" data-aiwd-show="${c[0]}" data-mi="${mi}">▦ ${en?'Show: ':'Показати: '}${c[en?2:1]}</button>`).join('')}</div>`;
  }
  // дія через ядро змінила дані: картки в розмові й у панелі показують живі дані — оновлюємо їх на місці, без стрибка прокрутки
  let aiWdFreshT=0;
  document.addEventListener('flowcorechange',()=>{
    if(!document.getElementById('aiScr')) return;
    clearTimeout(aiWdFreshT);
    aiWdFreshT=setTimeout(()=>{ try{
      aiWdRender();
      const B={'td-dcard':'tdDayCardHTML','td-gcard':'tdGoalsCardHTML','td-pcard':'tdPathCardHTML','td-wcard':'tdWalletCardHTML'};
      document.querySelectorAll('#aiChatBody .td-fcard').forEach(c=>{
        const k=Object.keys(B).find(x=>c.classList.contains(x)); if(!k||typeof window[B[k]]!=='function') return;
        c.outerHTML=window[B[k]]();
      });
    }catch(e){ console.error('aiWdFresh',e); } },80);
  });
  document.addEventListener('click',e=>{
    const t=e.target&&e.target.closest?e.target:null; if(!t) return;
    const sh=t.closest('[data-aiwd-show]');
    if(sh){ const m=aiChatMsgs[+sh.getAttribute('data-mi')]; if(m){ (m.widgets=m.widgets||[]).push({kind:sh.getAttribute('data-aiwd-show')}); aiRenderBody(); } return; }
    const tab=t.closest('[data-aiwd]');
    if(tab){ aiWdActive=tab.getAttribute('data-aiwd'); aiWdRender(); return; }
    if(t.closest('[data-aiwd-x]')){ aiWdOn=false; aiWdSave(); aiRenderBody(); return; }
    if(t.closest('[data-aiwd-on]')){ aiWdOn=true; aiWdSave(); aiRenderBody(); }
  });
  try{ window.addEventListener('resize',()=>{ if(document.getElementById('aiScr')) aiWinApply(); }); }catch(_){}
  /* клавіші (ноутбук): ⌘K / Ctrl+K — пошук у чатах, ⌘⇧O / Ctrl+Shift+O — новий чат, Esc — закрити розгорнутий список.
     За e.code, а не e.key: на українській розкладці K — це «л» */
  try{ document.addEventListener('keydown',e=>{
    if(!document.getElementById('aiScr')||!aiWide()||aiWinDot) return;   // згорнуто в кружок — ⌘K лишається загальному пошуку
    const mod=e.metaKey||e.ctrlKey;
    /* загальний пошук (32-global-search.js) теж ловить ⌘K і відкрився б поверх, забравши фокус. Цей слухач
       підписаний раніше (файл 15 < 32), тож stopImmediatePropagation його зупиняє (рецензія безпеки 05.12) */
    if(mod&&!e.shiftKey&&!e.altKey&&e.code==='KeyK'){ e.preventDefault(); e.stopImmediatePropagation(); aiChatsFocusSearch(); return; }
    if(mod&&e.shiftKey&&!e.altKey&&e.code==='KeyO'){ e.preventDefault(); if(aiWinDot){ aiWinDot=false; aiWinApply(); } aiChatsNew(); return; }
    if(e.key==='Escape'){ const a=document.getElementById('aiChats'); if(a&&a.classList.contains('open')){ e.preventDefault(); aiChatsToggle(false); } }
  }); }catch(_){}
  function aiChatsFocusSearch(){
    if(aiWinDot){ aiWinDot=false; aiWinApply(); try{ aiRenderHead(); }catch(_){} }
    if(aiColEff()!=='') aiChatsToggle(true);   // іконки чи прихована — список розгортається поверх розмови
    setTimeout(()=>{ const q=document.getElementById('aicQ'); if(q){ q.focus(); q.select(); } },60);
  }

  /* ══════════ ТЕЛЕФОН: ШАПКА ЗАМІСТЬ НИЖНЬОЇ СМУГИ (13.12.2026, варіант «Б · Скло») ══════════
     Рішення Ярослава 13.12 скасовує смугу «Меню · Новий чат · Щоденники · Чати» від 09.12:
     «‹ назад» і ☰ чати — зліва в шапці, ✎ новий чат і «⋯» — справа; «Щоденники» й «Питати/Авто» — у «⋯». */
  const aiIsPhone=()=>window.innerWidth<1024;
  // «Щоденники» — одразу вкладка окремих щоденників (вдячність, ідеї, сни), а не «Запис» дня
  function aiDiaryOpen(){
    aiClose();
    setTimeout(()=>{ try{ if(document.body.classList.contains('ai-open')) return;   // за ці 180 мс вікно відкрили знову — не перебиваємо
      if(window.goDiary) window.goDiary(); if(typeof diaShowTab==='function') diaShowTab('books'); }catch(err){ console.error('aiDiaryOpen',err); } },180);
  }

  /* ══════════ СПИСОК ЧАТІВ (05.12.2026, крок 5) ══════════
     Ноутбук (≥1024) — колонка зліва, завжди видна; телефон — ☰ у шапці, шторка знизу.
     Пункти: «＋ Новий чат» · пошук · 📌 закріплені (першим — «Загальний») · чати · чати папок (ментори). */
  let aiChatsQ='', aiChatsArchOpen=false;
  const aiChatsGrpClosed=new Set();   // згорнуті групи — лише на цей сеанс
  const aiChatsFoldOpen=new Set();    // розгорнуті папки в списку чатів (09.12.2026) — лише на цей сеанс
  function aiConvTitle(){
    if(aiThreadId){ const e=aiThreads[aiThreadId]; return (e&&e.name)||i18n.t('ai.newChat'); }
    if(aiMentorFk) return aiMentorFk===AI_WALLET_FK?i18n.t('nav.wallet'):((folders[aiMentorFk]&&folders[aiMentorFk].name)||i18n.t('aic.folderDflt'));
    return i18n.t('aic.general');
  }
  function aiChatsToggle(open){
    const a=document.getElementById('aiChats'); if(!a) return;
    a.classList.toggle('open',!!open);
    if(open){ aiChatsRender(); setTimeout(()=>{ const b=a.querySelector('.aic-new'); if(b) b.focus(); },50); }
  }
  // перемкнути розмову: 'g' загальна · 't:<id>' чат · 'm:<папка>' ментор
  /* «go:…» у колонці ліворуч — не чат, а перехід: go:plan · go:goals · go:wallet · go:diary · go:f:<папка> · go:b:<зошит> */
  function aiNavFromList(k){
    const p=String(k).split(':');
    if(p[0]==='f') aiNavGo({where:'folder',key:p.slice(1).join(':')});
    else if(p[0]==='b') aiNavGo({where:'book',id:p.slice(1).join(':')});
    else if(p[0]==='app') aiClose();
    else aiNavGo({where:{plan:'planner',goals:'goals',wallet:'wallet',diary:'diary'}[p[0]]||'home', ds:plTodayStr()});
  }
  async function aiChatsOpen(key){
    if(String(key).startsWith('go:')){ aiNavFromList(String(key).slice(3)); return; }
    if(aiBusy){ try{ plToast(i18n.t('acm.wait',{name:aiName()})); }catch(_){} return; }
    if(key===(aiConvKey()||'g')){ aiChatsToggle(false); return; }
    let ok=true;
    if(key==='g'){ aiThreadExit(); aiMentorExit(); }
    else if(key.startsWith('t:')) ok=await aiThreadEnter(key.slice(2));
    else if(key.startsWith('m:')){ aiThreadExit(); ok=await aiMentorEnter(key.slice(2)); }
    if(!ok){ try{ plToast('Звіряюсь із хмарою — спробуй за мить'); }catch(_){} return; }
    aiChatsAfterSwitch();
  }
  function aiChatsAfterSwitch(){
    aiChatsToggle(false);
    try{ aiRenderHead(); aiRenderViews(); aiRenderBody(); }catch(e){ console.error('aiChatsSwitch',e); }
    aiChatsRender(); aiChatsMark();
    try{ window.platform.haptic('select'); }catch(_){}
    if(window.innerWidth>=1024){ const i=document.getElementById('aiInput'); if(i) i.focus(); }
  }
  // ↪ головне з поточної розмови: її резюме + останні репліки (приватне з папки не переносимо)
  async function aiChatsContinue(){
    if(aiBusy){ plToast(i18n.t('acm.wait',{name:aiName()})); return; }
    const from=aiConvTitle();
    const lines=aiChatMsgs.filter(m=>m&&!m.streaming&&!m.folderPrivate).slice(-8)
      .map(m=>(m.role==='user'?'Я: ':aiName()+': ')+aiStreamText(m.content).replace(/\s+/g,' ').trim().slice(0,220));
    const carry=(aiSum?aiSum+'\n':'')+'Останнє з чату «'+from+'»:\n'+lines.join('\n');
    const id=await aiThreadContinue(from, carry);
    if(id==='max'){ plToast('Вже '+AI_THREADS_MAX+' чатів — видали непотрібні'); return; }
    if(!id){ plToast('Звіряюсь із хмарою — спробуй за мить'); return; }
    aiChatsAfterSwitch();
    plToast('Новий чат — '+aiName()+' памʼятає головне з «'+from+'»');
  }
  async function aiChatsNew(){
    const id=await aiThreadNew();
    if(id==='max'){ try{ plToast('Вже '+AI_THREADS_MAX+' чатів — видали непотрібні'); }catch(_){} return; }
    if(!id){ try{ plToast(aiBusy?'Зачекай — '+aiName()+' ще відповідає':'Звіряюсь із хмарою — спробуй за мить'); }catch(_){} return; }
    aiChatsAfterSwitch();
  }
  function aiChatsRow(key,ic,name,sub,on,menu,drag){
    const unread=key.startsWith('t:')&&aiThreadUnread.has(key.slice(2))&&!on;
    return `<div class="aic-row${on?' on':''}" role="listitem" data-aicrow="${esc(key)}">${drag?`<button type="button" class="aic-drag" aria-label="${i18n.t('aic.drag',{name:esc(name)})}" title="${i18n.t('aic.dragT')}">⠿</button>`:''}<button type="button" class="aic-open" data-aic="${esc(key)}" aria-current="${on?'true':'false'}" title="${esc(name)}">
        <span class="aic-ic" aria-hidden="true">${ic}</span><span class="aic-tx"><span class="aic-n" data-i18n-skip="1">${esc(name)}</span>${sub?`<small>${esc(sub)}</small>`:''}</span>${unread?`<span class="aic-dot" aria-label="${i18n.t('aic.newReply')}"></span>`:''}</button>
        ${menu?`<button type="button" class="aic-more" data-aicm="${esc(key)}" aria-label="${i18n.t('aic.menuAria',{name:esc(name)})}"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button>`:''}</div>`;
  }
  function aiChatsAgo(t){
    if(!t) return ''; const d=Math.floor((Date.now()-t)/864e5);
    if(d<=0) return i18n.t('aic.today'); if(d===1) return i18n.t('aic.yesterday'); if(d<7) return i18n.t('aic.daysAgo',{n:d}); return i18n.fmtDate(t,{day:'numeric',month:'short'});
  }
  const AIC_IC={
    pin:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 16v5"/></svg>',
    chat:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4.5 5.5h15v10H9.5l-5 4z"/></svg>',
    folder:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg>',
    box:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="4.5" rx="1.2"/><path d="M5.5 9v9.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9M10 13h4"/></svg>',
    home:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v9h12v-9"/></svg>'
  };
  // значок чату: емодзі на кольоровій плитці, якщо задано; інакше лінійна іконка
  function aiChatsIc(t,fallback){
    if(!t.emoji) return fallback;
    const c=/^#[0-9a-f]{6}$/i.test(t.c||'')?t.c:'';
    return `<span class="aic-em"${c?` style="--cc:${c}"`:''}>${esc(t.emoji)}</span>`;
  }
  // уривок навколо знайденого — щоб було видно, ЧОМУ чат знайшовся
  function aiChatsSnip(text,q){
    const i=String(text||'').toLowerCase().indexOf(q); if(i<0) return '';
    const a=Math.max(0,i-14), s=String(text).slice(a,i+q.length+22).replace(/\s+/g,' ').trim();
    return (a?'…':'')+s+'…';
  }
  // підсвітити знайдене в розмові: лише текстові вузли повідомлень, без innerHTML
  function aiChatsMark(){
    const el=document.getElementById('aiChatBody'); if(!el) return;
    el.querySelectorAll('mark.aic-hl').forEach(m=>{ const p=m.parentNode; m.replaceWith(document.createTextNode(m.textContent)); if(p) p.normalize(); });
    const q=aiChatsQ.trim().toLowerCase(); if(q.length<2) return;
    let first=null;
    el.querySelectorAll('.ai-msg').forEach(msg=>{
      const w=document.createTreeWalker(msg,NodeFilter.SHOW_TEXT), nodes=[]; let n; while((n=w.nextNode())) nodes.push(n);
      nodes.forEach(t=>{ let node=t, i;
        while(node&&(i=node.nodeValue.toLowerCase().indexOf(q))>=0){
          const hit=node.splitText(i), rest=hit.splitText(q.length);
          const mk=document.createElement('mark'); mk.className='aic-hl'; mk.textContent=hit.nodeValue; hit.replaceWith(mk);
          if(!first) first=mk; node=rest; } });
    });
    if(first) try{ first.scrollIntoView({block:'center'}); }catch(_){}
  }
  function aiChatsRender(){
    const a=document.getElementById('aiChats'); if(!a) return;
    const q=aiChatsQ.trim().toLowerCase(), hit=(...t)=>!q||t.some(x=>String(x||'').toLowerCase().includes(q));
    const cur=aiConvKey()||'g';
    const all=aiThreadList().filter(t=>!(t.fresh&&t.id!==aiThreadId)).filter(t=>hit(t.name,t.text));
    // архів — окремо внизу, згорнутий; під час пошуку — розгорнутий, щоб знайдене було видно
    const arch=all.filter(t=>t.arch).sort((x,y)=>y.at-x.at), list=all.filter(t=>!t.arch);
    // закріплені — у своєму порядку (⠿, поле ord), без порядку — за свіжістю; решта — без групи, потім групи
    const pins=list.filter(t=>t.pin).sort((x,y)=>((x.ord==null?1e9:x.ord)-(y.ord==null?1e9:y.ord))||(y.at-x.at));
    const unp=list.filter(t=>!t.pin).sort((x,y)=>y.at-x.at);
    /* «Папки» (09.12.2026, рішення Ярослава): чат самої папки + звичайні чати, привʼязані до неї, — під однією
       папкою, що розгортається. Лише вигляд: привʼязку (e.link) і чати папок (aiMentors) не чіпаємо.
       Закріплені лишаються вгорі, власні групи (grp) — як були; привʼязане до цілі — у «Нещодавніх». */
    const linkF=t=>{ const L=t.id?aiThreadLinkInfo(aiThreads[t.id]):null; return L&&L.t==='f'?L:null; };
    const rest=unp.filter(t=>!t.grp&&!linkF(t));
    const grps={}; unp.filter(t=>t.grp).forEach(t=>{ (grps[t.grp]=grps[t.grp]||[]).push(t); });
    const canDrag=!q&&pins.length>1;
    let ments=[];
    // чат папки — лише для живої видимої папки (не fin/work, не видалена, не прихована) — як aiThreadLinkInfo (рецензія 09.12)
    const mentOk=fk=>fk===AI_WALLET_FK||(fk!=='fin'&&fk!=='work'&&Object.prototype.hasOwnProperty.call(folders,fk)&&folders[fk]&&!folders[fk].deleted&&(typeof folderVisible!=='function'||folderVisible(fk)));
    try{ ments=Object.keys(aiMentors).filter(fk=>mentOk(fk)&&((fk===aiMentorFk?aiChatMsgs:aiMentors[fk].msgs)||[]).length)
      .map(fk=>{ const arr=(fk===aiMentorFk?aiChatMsgs:aiMentors[fk].msgs)||[];
        return {fk, name:fk===AI_WALLET_FK?i18n.t('nav.wallet'):(folders[fk].name||i18n.t('aic.folderDflt')), text:arr.map(m=>String(m&&m.content||'')).join(' ').slice(0,4000)}; })
      .filter(m=>hit(m.name,m.text)); }catch(_){}
    const linkSub=t=>{ const L=t.id?aiThreadLinkInfo(aiThreads[t.id]):null; return L?L.emoji+' '+L.name:''; };
    const sub=(t,dflt)=>(q&&!String(t.name).toLowerCase().includes(q))?aiChatsSnip(t.text,q):(t.id&&linkSub(t))||dflt;
    const whoPet=(()=>{ try{ return petSleeping()?petSVGSleep(petCur(),52):petSVG(petCur(),52); }catch(_){ return ''; } })();
    let h=`<div class="aic-sheet" role="dialog" aria-label="${i18n.t('ai.chats')}"><div class="aic-grip" aria-hidden="true"></div>
      <div class="aic-who"><button type="button" class="aic-wback" data-aicgo="app" aria-label="${i18n.t('aic.back')}">${AI_SVG.back}<span>${i18n.t('aic.back')}</span></button><div class="aic-wp" aria-hidden="true">${whoPet}</div><b>${esc(aiName())}</b><small><i class="ai-dot"></i>${i18n.t('ai.online')}</small></div>
      <div class="aic-top"><button type="button" class="aic-new"><span aria-hidden="true">＋</span> ${i18n.t('ai.newChat')}</button>
        <button type="button" class="aic-x" aria-label="${i18n.t('aic.close')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <label class="aic-search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>
        <input type="search" id="aicQ" placeholder="${i18n.t('aic.search')}" aria-label="${i18n.t('aic.search')}" value="${esc(aiChatsQ)}" autocomplete="off"></label>
      <div class="aic-list" role="list">`;
    // «Розділи»: те, що відкриває застосунок (не чат). Прихований, якщо розділ закрито від AI? — ні: це навігація людини, не доступ ШІ.
    const NAV=[['plan','cal',i18n.t('nav.planner')],['goals','target',i18n.t('aic.goals')],['wallet','cash',i18n.t('nav.wallet')],['diary','book',i18n.t('nav.diary')]].filter(x=>hit(x[2]));
    if(NAV.length) h+=`<div class="aic-gl">${i18n.t('aic.sections')}</div>`+NAV.map(x=>aiChatsRow('go:'+x[0],aiIco(x[1],16),x[2],'',false,false)).join('');
    const general=hit(i18n.t('aic.general'))?aiChatsRow('g',AIC_IC.home,i18n.t('aic.general'),'',cur==='g',false):'';
    h+=`<div class="aic-gl">${i18n.t('fold.secPinned')}</div>`+general+`<div class="aic-pins">`+pins.map(t=>aiChatsRow('t:'+t.id,aiChatsIc(t,AIC_IC.pin),t.name,sub(t,aiChatsAgo(t.at)),cur==='t:'+t.id,true,canDrag)).join('')+`</div>`;
    // папки: чат папки + привʼязані чати; порядок — як папки на Огляді, Гаманець — останнім
    const fg={};
    const fgOf=(fk,name,emoji)=>fg[fk]||(fg[fk]={fk,name,emoji,ment:null,threads:[]});
    ments.forEach(m=>{ const f=folders[m.fk]; fgOf(m.fk,m.name,m.fk===AI_WALLET_FK?'💰':String((f&&f.emoji)||'📁').trim()||'📁').ment=m; });
    unp.filter(t=>!t.grp).forEach(t=>{ const L=linkF(t); if(L) fgOf(L.id,L.name,L.emoji||'📁').threads.push(t); });
    let order=[]; try{ order=orderedFolderKeys(); }catch(_){}
    const fks=Object.keys(fg).sort((a,b)=>{ const ia=a===AI_WALLET_FK?1e6:(order.indexOf(a)<0?9e5:order.indexOf(a)), ib=b===AI_WALLET_FK?1e6:(order.indexOf(b)<0?9e5:order.indexOf(b)); return ia-ib; });
    const curFk=cur.startsWith('m:')?cur.slice(2):(cur.startsWith('t:')&&aiThreads[cur.slice(2)]?((linkF({id:cur.slice(2)})||{}).id||''):'');
    // усі видимі папки, навіть без чатів: рядок-перехід (раніше тут були лише папки з чатами)
    let allF=[]; try{ allF=order.filter(k=>folders[k]&&!folders[k].deleted&&k!=='fin'&&k!=='work'&&(typeof folderVisible!=='function'||folderVisible(k))&&!fg[k]&&hit(folders[k].name)); }catch(_){ allF=[]; }
    if(fks.length||allF.length){
      h+=`<div class="aic-gl">${i18n.t('nav.folders')}</div>`;
      allF.forEach(k=>{ h+=aiChatsRow('go:f:'+k,aiIco('folder',16),String(folders[k].name||i18n.t('aic.folderDflt')),'',false,false); });
      fks.forEach(fk=>{ const g=fg[fk], n=(g.ment?1:0)+g.threads.length;
        const open=!!q||aiChatsFoldOpen.has(fk)||fk===curFk;
        h+=`<button type="button" class="aic-gl aic-grp aic-fold" data-aicfold="${esc(fk)}" aria-expanded="${open}" aria-label="${esc(fk===AI_WALLET_FK?i18n.t('aic.walletAria',{n:n}):i18n.t('aic.foldAria',{name:g.name,n:n}))}">${open?'▾':'▸'} <span aria-hidden="true">${esc(g.emoji)}</span> <span data-i18n-skip="1">${esc(g.name)}</span> · ${n}</button>`;
        if(!open) return;
        h+=`<div class="aic-fold-in">`;
        if(fk!==AI_WALLET_FK) h+=aiChatsRow('go:f:'+fk,aiIco('folder',16),i18n.t('aic.openFolder'),'',false,false);
        if(g.ment) h+=aiChatsRow('m:'+fk,AIC_IC.folder,i18n.t(fk===AI_WALLET_FK?'aic.walletChat':'aic.folderChat'),sub(g.ment,''),cur==='m:'+fk,false);
        h+=g.threads.map(t=>aiChatsRow('t:'+t.id,aiChatsIc(t,AIC_IC.chat),t.name,(q&&!String(t.name).toLowerCase().includes(q))?aiChatsSnip(t.text,q):aiChatsAgo(t.at),cur==='t:'+t.id,true)).join('');
        h+=`</div>`;
      });
    }
    // «Щоденники»: зошити (діаріуми) — перехід у зошит
    let books=[]; try{ books=((diaBooks&&diaBooks.books)||[]).filter(b=>b&&hit(b.name)); }catch(_){ books=[]; }
    if(books.length) h+=`<div class="aic-gl">${i18n.t('aic.diaries')}</div>`+books.map(b=>aiChatsRow('go:b:'+b.id,aiIco('book',16),String(b.name||i18n.t('aic.notebook')),((diaBooks.entries[b.id]||[]).length||'')+'',false,false)).join('');
    if(rest.length) h+=`<div class="aic-gl">${i18n.t('aic.recent')}</div>`+rest.map(t=>aiChatsRow('t:'+t.id,aiChatsIc(t,AIC_IC.chat),t.name,sub(t,aiChatsAgo(t.at)),cur==='t:'+t.id,true)).join('');
    Object.keys(grps).sort((a,b)=>a.localeCompare(b,'uk')).forEach(g=>{
      const open=!!q||!aiChatsGrpClosed.has(g);
      h+=`<button type="button" class="aic-gl aic-grp" data-aicgrp="${esc(g)}" aria-expanded="${open}">${open?'▾':'▸'} <span data-i18n-skip="1">${esc(g)}</span> · ${grps[g].length}</button>`;
      if(open) h+=grps[g].map(t=>aiChatsRow('t:'+t.id,aiChatsIc(t,AIC_IC.chat),t.name,sub(t,aiChatsAgo(t.at)),cur==='t:'+t.id,true)).join('');
    });
    if(arch.length){ const openA=aiChatsArchOpen||!!q;
      h+=`<button type="button" class="aic-gl aic-arch" aria-expanded="${openA}">${openA?'▾':'▸'} ${i18n.t('aic.archive')} · ${arch.length}</button>`;
      if(openA) h+=arch.map(t=>aiChatsRow('t:'+t.id,aiChatsIc(t,AIC_IC.chat),t.name,sub(t,aiChatsAgo(t.at)),cur==='t:'+t.id,true)).join(''); }
    if(q&&!general&&!pins.length&&!rest.length&&!fks.length&&!Object.keys(grps).length) h+=`<p class="aic-empty">${i18n.t('aic.nothing')}</p>`;
    h+=`</div></div>`;
    a.innerHTML=h;
    a.onclick=e=>{ if(e.target===a) aiChatsToggle(false); };   // тап повз шторку (телефон)
    a.querySelector('.aic-new').onclick=aiChatsNew;
    a.querySelectorAll('[data-aicgo]').forEach(b=>b.onclick=()=>aiNavFromList(b.dataset.aicgo));
    const ar=a.querySelector('.aic-arch'); if(ar) ar.onclick=()=>{ aiChatsArchOpen=!aiChatsArchOpen; aiChatsRender(); };
    a.querySelectorAll('[data-aicfold]').forEach(b=>b.onclick=()=>{ const fk=b.dataset.aicfold; if(aiChatsFoldOpen.has(fk)) aiChatsFoldOpen.delete(fk); else aiChatsFoldOpen.add(fk); aiChatsRender(); });
    a.querySelectorAll('[data-aicgrp]').forEach(b=>b.onclick=()=>{ const g=b.dataset.aicgrp; if(aiChatsGrpClosed.has(g)) aiChatsGrpClosed.delete(g); else aiChatsGrpClosed.add(g); aiChatsRender(); });
    a.querySelectorAll('.aic-drag').forEach(g=>aiChatsDragBind(g));
    a.querySelector('.aic-x').onclick=()=>aiChatsToggle(false);
    const qi=a.querySelector('#aicQ');
    qi.oninput=()=>{ aiChatsQ=qi.value; const pos=qi.selectionStart; aiChatsRender(); aiChatsMark(); const n=document.getElementById('aicQ'); if(n){ n.focus(); try{ n.setSelectionRange(pos,pos); }catch(_){} } };
    // у вигляді «лише іконки» значок пошуку розгортає список поверх розмови
    a.querySelector('.aic-search').onclick=()=>{ if(aiColEff()!==''&&!a.classList.contains('open')) aiChatsFocusSearch(); };
    a.querySelectorAll('[data-aic]').forEach(b=>{ b.onclick=()=>aiChatsOpen(b.dataset.aic);
      if(b.dataset.aic.startsWith('t:')) b.oncontextmenu=e=>{ e.preventDefault(); aiChatsMenu(b.dataset.aic.slice(2)); }; });
    a.querySelectorAll('[data-aicm]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); aiChatsMenu(b.dataset.aicm.slice(2)); });
  }
  window.aiChatsRender=aiChatsRender;
  /* ⠿ порядок закріплених (набір В): рядок їде за пальцем чи мишею, пише один раз — коли відпустили */
  function aiChatsDragBind(grip){
    grip.onpointerdown=e=>{
      const row=grip.closest('.aic-row'), list=row&&row.parentElement; if(!row||!list) return;
      e.preventDefault(); e.stopPropagation(); const pid=e.pointerId;
      let lastY=e.clientY, shift=0, moved=false; row.classList.add('dragging');
      const startIdx=[...list.children].indexOf(row);
      const move=ev=>{ if(ev.pointerId!==pid) return; shift+=ev.clientY-lastY; lastY=ev.clientY; row.style.transform=`translateY(${shift}px)`;
        const prev=row.previousElementSibling, next=row.nextElementSibling;
        if(next&&shift>next.offsetHeight/2){ const h=next.offsetHeight; list.insertBefore(next,row); shift-=h; row.style.transform=`translateY(${shift}px)`; }
        else if(prev&&shift<-prev.offsetHeight/2){ const h=prev.offsetHeight; list.insertBefore(row,prev); shift+=h; row.style.transform=`translateY(${shift}px)`; } };
      const up=ev=>{ if(ev&&ev.pointerId!==pid) return;
        window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',up); window.removeEventListener('pointercancel',up);
        row.classList.remove('dragging'); row.style.transform='';
        // не зрушив — нічого не пишемо (тап по ⠿ не має чіпати жодного чату)
        moved=[...list.children].indexOf(row)!==startIdx;
        if(moved){ const ids=[...list.querySelectorAll('[data-aicrow^="t:"]')].map(r=>r.dataset.aicrow.slice(2));
          if(aiThreadPinOrder(ids,row.dataset.aicrow.slice(2))) try{ window.platform.haptic('success'); }catch(_){} }
        aiChatsRender(); };
      window.addEventListener('pointermove',move); window.addEventListener('pointerup',up); window.addEventListener('pointercancel',up);
    };
  }
  /* привʼязка чату (набір Б, 06.12.2026): папка — з окремою згодою, бо її записи підуть до Claude з кожним повідомленням;
     ціль — без згоди (цілі Спарк і так бачить). Вимкнений розділ «Папки» в «AI і приватність» — привʼязати не дає. */
  function aiChatsLinkSheet(id){
    const e=aiThreads[id]; if(!e) return;
    const cur=aiThreadLinkInfo(e), items=[];
    const done=()=>{ aiChatsRender(); if(id===aiThreadId) aiRenderHead(); };
    if(cur) items.push({ic:'trash', label:i18n.t('acm.unlink'), sub:i18n.t('acm.nowL',{v:cur.emoji+' '+cur.name}), onClick:()=>{ if(aiThreadLink(id,null)){ done(); plToast(i18n.t('acm.unlinked')); } }});
    let fks=[]; try{ fks=orderedFolderKeys().filter(k=>k!=='fin'&&k!=='work'&&folders[k]&&folderVisible(k)); }catch(_){}
    let gs=[]; try{ gs=(goalsData.goals||[]).filter(g=>g&&g.id&&(typeof jnStatus!=='function'||jnStatus(g)!=='archive')); }catch(_){}
    const foldersOff=typeof aiSectionOff==='function'&&aiSectionOff('folders');
    gs.slice(0,15).forEach(g=>items.push({ic:esc(String(g.emoji||'🎯')), label:String(g.name||i18n.t('aip.goal')), sub:i18n.t('acm.goal')+(cur&&cur.t==='g'&&cur.id===String(g.id)?i18n.t('acm.nowSuffix'):''),
      onClick:()=>{ if(aiThreadLink(id,{t:'g',id:String(g.id)})){ done(); plToast(i18n.t('acm.linkedGoal',{name:g.name})); } }}));
    fks.slice(0,20).forEach(k=>items.push({ic:esc(String(folders[k].emoji||'📁')), label:String(folders[k].name||i18n.t('aic.folderDflt')), sub:foldersOff?i18n.t('acm.folderOff'):i18n.t('acm.folder')+(cur&&cur.t==='f'&&cur.id===k?i18n.t('acm.nowSuffix'):''),
      onClick:()=>{
        if(foldersOff){ plToast(i18n.t('acm.foldersOff')); return; }
        actionSheet({ title:i18n.t('acm.linkTitle',{name:folders[k].name||i18n.t('acm.folderGen')}),
          sub:i18n.t('acm.linkSub',{name:aiName()}),
          items:[{ic:AIC_IC.folder, label:i18n.t('acm.linkOk'), primary:true, onClick:()=>{ if(aiThreadLink(id,{t:'f',id:k})){ done(); plToast(i18n.t('acm.linked',{name:folders[k].name})); } }}] });
      }}));
    if(!items.length){ plToast(i18n.t('acm.noTargets')); return; }
    actionSheet({ title:i18n.t('acm.linkChat'), sub:i18n.t('acm.linkChatSub',{name:aiName()}), items });
  }
  function aiChatsGroupSheet(id){
    const e=aiThreads[id]; if(!e) return;
    const done=g=>{ if(aiThreadGroup(id,g)){ aiChatsGrpClosed.delete(g); aiChatsRender(); plToast(i18n.t(g?'acm.inGroup':'acm.noGroup',{g:g})); } };
    const items=aiThreadGroups().filter(g=>g!==e.grp).map(g=>({ic:AIC_IC.folder, label:g, sub:i18n.t('acm.group'), onClick:()=>done(g)}));
    items.push({ic:'plus', label:i18n.t('acm.newGroup'), onClick:()=>inputModal({ title:i18n.t('acm.newGroupT'), placeholder:i18n.t('acm.newGroupPh'), onOk:v=>{ if(String(v||'').trim()) done(v); } })});
    if(e.grp) items.push({ic:'trash', label:i18n.t('acm.removeGroup'), sub:i18n.t('acm.nowG',{v:e.grp}), onClick:()=>done('')});
    actionSheet({ title:i18n.t('acm.groupTitle'), items });
  }
  const AIC_COLORS_V=[['','acm.c0'],['#5b54e0','acm.c1'],['#1d9e75','acm.c2'],['#e0882b','acm.c3'],['#d4537e','acm.c4'],['#378add','acm.c5']];
  const aicColors=()=>AIC_COLORS_V.map(c=>({v:c[0],label:i18n.t(c[1])}));
  function aiChatsMenu(id){
    const e=aiThreads[id]; if(!e) return;
    const nm=e.name||'Новий чат';
    actionSheet({ title:nm, items:[
      {ic:'edit', label:i18n.t('acm.rename'), onClick:()=>inputModal({ title:i18n.t('acm.chat'), value:e.name||'', placeholder:i18n.t('acm.chatPh'),
        emoji:true, emojiVal:e.emoji||'', emojiPh:'💬', emojiPicks:['🎯','💰','📅','💡','📚','💪','🏡','❤️'],
        pick:{label:i18n.t('acm.color'), value:e.c||'', items:aicColors()},
        onOk:(v,em,pc)=>{ const a=String(v||'').trim()?aiThreadRename(id,v):false, b=aiThreadLook(id,em,pc); if(a||b){ aiChatsRender(); aiRenderHead(); } }})},
      {ic:AIC_IC.folder, label:i18n.t('acm.linkRow'), sub:(()=>{ const L=aiThreadLinkInfo(e); return L?i18n.t('acm.nowL',{v:L.emoji+' '+L.name}):i18n.t('acm.ctxSub',{name:aiName()}); })(), onClick:()=>aiChatsLinkSheet(id)},
      {ic:AIC_IC.pin, label:i18n.t(e.pin?'acm.unpin':'acm.pin'), sub:e.pin?'':i18n.t('acm.pinSub'), onClick:()=>{ if(aiThreadPin(id)) aiChatsRender(); }},
      {ic:AIC_IC.folder, label:i18n.t('acm.groupRow'), sub:e.grp?i18n.t('acm.nowG',{v:e.grp}):i18n.t('acm.groupSub'), onClick:()=>aiChatsGroupSheet(id)},
      {ic:AIC_IC.box, label:i18n.t(e.arch?'acm.unarch':'acm.arch'), sub:i18n.t(e.arch?'acm.unarchSub':'acm.archSub'), onClick:()=>{
        if(aiThreadArchive(id,!e.arch)){ aiChatsRender(); plToast(i18n.t(e.arch?'acm.inArch':'acm.unarched')); } }},
      {ic:'trash', label:i18n.t('acm.del'), sub:i18n.t('acm.delSub'), danger:true, onClick:()=>confirmSheet({
        title:i18n.t('acm.delTitle',{name:nm}), sub:i18n.t('acm.delConfirm',{name:aiName()}), okLabel:i18n.t('acm.del'),
        onOk:()=>{ const was=id===aiThreadId; if(aiThreadDelete(id)){ if(was){ try{ aiRenderHead(); aiRenderViews(); aiRenderBody(); }catch(_){} } aiChatsRender(); try{ plToast(i18n.t('acm.deleted')); }catch(_){} }
          else { try{ plToast(i18n.t('acm.wait',{name:aiName()})); }catch(_){} } } })}
    ]});
  }
  function aiDayPct(){
    const l=plBlocksFor(plTodayStr())||[];
    if(!l.length) return {pct:0,done:0,tot:0};
    const d=l.filter(b=>b.done).length;
    return {pct:Math.round(d/l.length*100),done:d,tot:l.length};
  }
  /* ── голос Флоу: озвучка відповідей через системний TTS (iOS/Android, укр. голос) ── */
  let aiVoiceOn=false;
  try{ aiVoiceOn = localStorage.getItem('ai_voice')==='1'; }catch(_){}
  // голос з іншого пристрою (02.12.2026): значення кешоване у змінній — оновити її і шапку
  try{ prefCatchup('ai_voice', v=>{ aiVoiceOn = v==='1'; if(!aiVoiceOn) aiSpeakStop(); try{ aiRenderHead(); }catch(_){} }); }catch(_){}
  function aiSpeakStop(){ try{ window.speechSynthesis&&speechSynthesis.cancel(); }catch(_){} }
  function aiSpeak(text){
    if(!aiVoiceOn) return;
    try{
      if(!('speechSynthesis' in window)) return;
      // емодзі не читаємо вголос (09.12.2026): «усміхнене обличчя» посеред фрази звучить як робот
      let t=String(text||'').replace(/[*_`#>]+/g,'').replace(/https?:\/\/\S+/g,'')
        .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\u20E3]/gu,' ').replace(/\s{2,}/g,' ').replace(/\s+([,.!?])/g,'$1').trim();
      if(!t) return;
      if(t.length>600) t=t.slice(0,600)+'…';
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(t);
      u.lang='uk-UA'; u.rate=1.04; u.pitch=1;

      /* Голоси в браузері зʼявляються не одразу. Раніше тут стояв
         speak() ОДРАЗУ, а український голос підставлявся потім — тобто
         першу фразу після відкриття читав голос за замовчуванням,
         зазвичай англійський. Українською це звучало жахливо.
         Тепер спершу дочекуємось списку, потім говоримо. */
      const pickUk = () => (speechSynthesis.getVoices()||[])
        .find(x => (x.lang||'').toLowerCase().startsWith('uk'));

      const say = () => {
        const v = pickUk();
        if (v) u.voice = v;          // немає української — хай читає системний
        speechSynthesis.speak(u);
      };

      if (pickUk() || (speechSynthesis.getVoices()||[]).length) { say(); }
      else {
        /* чекаємо появи голосів, але не вічно: якщо за 800 мс їх так
           і не буде — говоримо тим, що є, аби не мовчати зовсім */
        let said = false;
        const once = () => { if (said) return; said = true; say(); };
        const prev = speechSynthesis.onvoiceschanged;
        speechSynthesis.onvoiceschanged = function(e){
          try{ if (typeof prev === 'function') prev.call(this, e); }catch(_){}
          once();
        };
        setTimeout(once, 800);
      }
    }catch(e){ console.error('aiSpeak',e); }
  }
  // для Core.prefs (57-core.js): прочитати / поставити голос тим самим шляхом, що й кнопка
  try{ window.aiVoiceIsOn=()=>aiVoiceOn; window.aiVoiceSet=(on)=>{ if(!!on!==aiVoiceOn) aiVoiceToggle(); }; }catch(_){}
  /* для шторки «Налаштування помічника» (37-ai-privacy.js, 09.12.2026): режим, памʼять, очищення — тими самими шляхами */
  try{
    window.aiModeGet=()=>!!aiAuto;
    window.aiModeSet=(on)=>{ const was=aiAuto; aiAuto=!!on; if(was===aiAuto) return; aiChatSave(); try{ aiRenderHead(); }catch(_){}
      try{ plToast(i18n.t(aiAuto?'acm.autoToast':'acm.askToast',{name:aiName()})); }catch(_){} };
    window.aiMemCount=()=>(Array.isArray(aiMem)?aiMem.length:0);
    window.aiMemSheetOpen=()=>aiMemSheet();
    window.aiClearAskOpen=()=>aiClearAsk();
  }catch(_){}
  function aiVoiceToggle(){
    aiVoiceOn=!aiVoiceOn;
    try{ prefSet('ai_voice', aiVoiceOn?'1':'0'); }catch(_){}
    if(!aiVoiceOn) aiSpeakStop();
    else aiSpeak(i18n.t('acm.voiceOn'));
    aiRenderHead();
  }
  function aiRenderHead(){
    const h=document.getElementById('aiHead'); if(!h) return;
    const d=aiDayPct(); const stk=plStreak();
    const en=(typeof flowLang==='function'&&flowLang()==='en');
    h.innerHTML=`
      <button class="ai-back" id="aiBack" title="${i18n.t('common.back')}" aria-label="${i18n.t('common.back')}">${AI_SVG.back}</button>
      <button class="ai-back aiw-colb" id="aiColBtn" title="${i18n.t('ai.colList')}" aria-label="${i18n.t('ai.colListAria')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15"/></svg></button>
      <button class="ai-back ai-chatsb" id="aiChatsBtn" title="${i18n.t('ai.chats')}" aria-label="${i18n.t('ai.chats')} · ${esc(aiConvTitle())}" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
      <div class="ai-cap ai-glass" id="aiCapPet" role="button" aria-label="${i18n.t(petSleeping()?'ai.wake':'ai.pickFriend')}" title="${i18n.t(petSleeping()?'ai.wake':'ai.pickFriend')}" style="min-width:0;cursor:pointer;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none">
        <div class="cap-pet" style="width:36px;height:36px;flex:none">${petSleeping()?petSVGSleep(petCur(),36):petSVG(petCur(),36)}</div>
        ${petSleeping()?'<span class="cap-z">💤</span><span class="cap-z2">💤</span>':''}
        <div class="ai-ht" style="min-width:0"><b style="white-space:nowrap">${esc(aiNavHd()?aiConvTitle():aiName())}</b><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block">${petSleeping()?i18n.t('ai.restTap'):`${(aiConvKey()&&!aiNavHd())?`<span data-i18n-skip="1">${esc(aiConvTitle())}${(()=>{ const L=aiThreadId?aiThreadLinkInfo(aiThreads[aiThreadId]):null; return L?' · '+esc(L.emoji)+' '+esc(L.name):''; })()}</span>`:`<span class="ai-dot"></span>${i18n.t('ai.online')}${d.tot?`<span class="ai-st-x"> · ${i18n.t('ai.today')} ${d.done}/${d.tot}</span>`:''}${stk?`<span class="ai-st-x"> · ${AI_EMO_ICO.flame} ${stk}</span>`:''}`}`}</small></div>
      </div>
      <div class="ai-trust" id="aiTrust" role="group" aria-label="${i18n.t('ai.modeAria')}" title="${i18n.t('ai.modeTitle')}"><span class="ai-trust-l" aria-hidden="true">${i18n.t('ai.modeLabel')}</span><i class="${aiAuto?'':'on'}" data-a="0" role="button" tabindex="0" aria-pressed="${!aiAuto}">${i18n.t('ai.ask')}</i><i class="${aiAuto?'on':''}" data-a="1" role="button" tabindex="0" aria-pressed="${!!aiAuto}">${i18n.t('ai.auto')}</i></div>
      <div class="aiw-btns" role="group" aria-label="${i18n.t('ai.window')}">${AIW_BTNS.map(b=>`<button type="button" data-aiw="${b[0]}" class="${(b[0]===(aiWinDot?'dot':aiWinMode))?'on':''}" title="${i18n.t(b[1])}" aria-label="${i18n.t(b[1])}" aria-pressed="${b[0]===aiWinMode?'true':'false'}">${b[2]}</button>`).join('')}</div>
      <button class="ai-back ai-newb" id="aiNewBtn" title="${i18n.t('ai.newChat')}" aria-label="${i18n.t('ai.newChat')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h8"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></button>
      <button class="ai-clear" id="aiMore" title="${i18n.t('ai.chatMenu')}" aria-label="${i18n.t('ai.chatMenu')}" aria-haspopup="menu"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button>`;
    h.querySelector('#aiBack').onclick=aiClose;
    h.querySelector('#aiChatsBtn').onclick=()=>aiChatsToggle(true);
    h.querySelector('#aiNewBtn').onclick=()=>{ const m=document.getElementById('aiMoreMenu'); if(m&&m._close) m._close(); aiChatsNew(); };
    h.querySelector('#aiColBtn').onclick=aiColCycle;
    h.querySelectorAll('[data-aiw]').forEach(b=>b.onclick=()=>{ if(b.dataset.aiw==='dot') aiWinMinimize(); else aiWinSet(b.dataset.aiw); });
    (function(){
      const cap=h.querySelector('#aiCapPet'); if(!cap) return;
      let lp=false, tm=null;
      /* @dev-only:start */
      // довгий натиск — вхід у dev лише для власника у веб-версії; іншим жесту нема (APP-5)
      if(aiDevOwner()){
      const start=e=>{ lp=false; tm=setTimeout(()=>{ lp=true; try{ window.platform.haptic('medium'); }catch(_){} aiDevToggleSheet(); }, 550); };
      const stop=()=>{ if(tm){ clearTimeout(tm); tm=null; } };
      cap.addEventListener('pointerdown',start);
      cap.addEventListener('touchstart',e=>{ if(!tm) start(e); },{passive:true});
      ['pointerup','pointercancel','touchend','touchcancel'].forEach(ev=>cap.addEventListener(ev,stop));
      cap.addEventListener('contextmenu',e=>{ try{ e.preventDefault(); }catch(_){} });
      }
      /* @dev-only:end */
      cap.onclick=()=>{
        if(lp){ lp=false; return; }
        /* @dev-only:start */
        if(aiDevOn()){ aiDevToggleSheet(); return; }   // у dev персонажа не міняємо
        /* @dev-only:end */
        if(petSleeping()){ aiWakeInChat(); } else petPickerSheet();
      };
    })();
    h.querySelectorAll('#aiTrust i').forEach(t=>{
      /* вузький екран (05.12.2026, кнопка ☰ чатів): видно лише поточний режим — тап по ньому перемикає на інший */
      t.onclick=()=>{ const other=t.parentElement.querySelector('i:not([data-a="'+t.dataset.a+'"])');
        const compact=t.classList.contains('on')&&other&&getComputedStyle(other).display==='none';
        const was=aiAuto; aiAuto=compact?!aiAuto:t.dataset.a==='1'; aiChatSave(); aiRenderHead();
        // на телефоні title не видно — кажемо словами, що змінилось
        if(was!==aiAuto) try{ const en=(typeof flowLang==='function'&&flowLang()==='en');
          plToast(aiAuto?(en?'Auto: '+aiName()+' makes changes right away':'Авто: '+aiName()+' робить зміни одразу'):(en?'Ask: '+aiName()+' shows changes and waits for your yes':'Питати: '+aiName()+' покаже зміни й чекатиме твого «так»')); }catch(_){} };
      t.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); t.onclick(); } };   // перемикач досяжний з клавіатури
    });
    h.querySelector('#aiMore').onclick=e=>{ e.stopPropagation(); aiMoreSheet(); };
  }
  /* ── «⋯» меню чату (новий вигляд, пакет 1.4, 05.12.2026) ──
     Памʼять, озвучення, голосовий режим і очищення історії раніше стояли в шапці іконками
     без підписів, а кошик — поруч з основними кнопками. Через них імені помічника на
     телефоні лишалось 8 px із 43. Тепер у шапці головне, решта — тут, словами. */
  function aiClearAsk(){
    confirmSheet({title:'Очистити історію чатів AI Core?', sub:'Розмови, резюме і журнал змін зітруться. Довготривала памʼять (🧠) залишиться.', okLabel:'Очистити', onOk:()=>{
      aiChatMsgs=[]; if(!aiMentorFk&&!aiThreadId) aiLog=[]; aiSum=''; aiChatSave(); aiRenderBody();   // у менторі журнал змін спільний — не чіпаємо
    }});
  }
  function aiMoreSheet(o){
    o=o||{};
    const tab=document.getElementById('aiMore');
    const old=document.getElementById('aiMoreMenu'); if(old){ if(old._close) old._close(); else old.remove(); if(tab) tab.setAttribute('aria-expanded','false'); return; }
    const phone=aiIsPhone();
    const en=(typeof flowLang==='function'&&flowLang()==='en');
    const wake=document.getElementById('fdvWakeAi');          // кнопка «виклик голосом» з 42-voice-island.js (у рядку вводу схована)
    const wakeOn=!!(wake&&wake.classList.contains('on'));
    const onOff=v=>v?(en?'on':'увімкнено'):(en?'off':'вимкнено');
    const s=document.createElement('div'); s.id='aiMoreMenu'; s.className='ai-plus ai-more'; s.setAttribute('role','menu');
    // телефон: «Питати / Авто» і «Мої промти» переїхали сюди з шапки й «＋» (09.12.2026)
    const modeRow=phone?`<div class="ai-mode" role="group" aria-label="${esc(en?'How '+aiName()+' changes your data':'Як '+aiName()+' змінює дані')}">
        <button type="button" data-m="ask" aria-pressed="${!aiAuto}" class="${aiAuto?'':'on'}">${i18n.t('ai.ask')}</button>
        <button type="button" data-m="auto" aria-pressed="${!!aiAuto}" class="${aiAuto?'on':''}">${i18n.t('ai.auto')}</button>
        <small>${aiAuto?(en?'Changes are made right away, with Undo':'Зміни робить одразу, з «Скасувати»'):(en?'Shows each change and waits for your yes':'Перед кожною зміною покаже, що зміниться')}</small></div>`:'';
    s.innerHTML=`${modeRow}
      ${phone?`<button data-m="diary" role="menuitem"><span class="ic t3" aria-hidden="true">📔</span><div>${en?'Diaries':'Щоденники'}<small>${en?'gratitude, ideas, dreams':'вдячність, ідеї, сни'}</small></div></button>`:''}
      ${phone?`<button data-m="prompts" role="menuitem"><span class="ic t1">${aiIco('slashsq',17)}</span><div>${en?'My prompts':'Мої промти'}<small>${aiPrompts.length?aiPrompts.length+(en?' saved':' збережено'):(en?'ready requests in one tap':'готові запити одним тапом')}</small></div></button>`:''}
      <button data-m="mem" role="menuitem"><span class="ic t2">${aiIco('chip',17)}</span><div>${en?'Memory':'Памʼять'}<small>${aiMem.length} ${en?'facts':'фактів'}</small></div></button>
      <button data-m="voice" role="menuitem"><span class="ic t3">${aiIco(aiVoiceOn?'spk':'spkoff',17)}</span><div>${en?'Read answers aloud':'Озвучувати відповіді'}<small>${onOff(aiVoiceOn)}</small></div></button>
      ${wake?`<button data-m="call" role="menuitem"><span class="ic t1">${aiIco('orb',17)}</span><div>${en?'Voice call':'Виклик голосом'}<small>${onOff(wakeOn)}</small></div></button>`:''}
      ${(!aiMentorFk&&!petSleeping())?`<button data-m="sleep" role="menuitem"><span class="ic t2" aria-hidden="true">💤</span><div>${en?'Rest':'Сон'}<small>${en?'the helper rests until you wake it':'помічник відпочиває, доки не розбудиш'}</small></div></button>`:''}
      ${(aiChatMsgs.length>=2&&!aiBusy)?`<button data-m="sum" role="menuitem"><span class="ic t1">${aiIco('target',17)}</span><div>${en?'Summarize chat':'Підсумок чату'}<small>${en?'main points and what is left':'головне, рішення, що лишилось'}</small></div></button>
      <button data-m="cont" role="menuitem"><span class="ic t3" aria-hidden="true">↪</span><div>${en?'Continue in a new chat':'Продовжити в новому чаті'}<small>${en?'the helper keeps the gist':esc(aiName())+' памʼятає головне'}</small></div></button>`:''}
      <button data-m="talk" role="menuitem"><span class="ic t1" aria-hidden="true">🎙</span><div>${en?'Voice conversation':'Розмова голосом'}<small>${en?'talk, it answers aloud':'говориш — відповідає голосом'}</small></div></button>
      <button data-m="settings" role="menuitem"><span class="ic t2" aria-hidden="true">⚙︎</span><div>${en?'Settings':'Налаштування'}<small>${en?'what it sees, mode, voice':'що бачить, режим, голос'}</small></div></button>
      <button data-m="clear" role="menuitem"><span class="ic t4">${aiIco('trash',17)}</span><div>${en?'Clear history…':'Очистити історію…'}<small>${en?'asks first':'спершу спитає'}</small></div></button>`;
    const onDoc=e=>{ if(!s.contains(e.target)&&!(e.target.closest&&e.target.closest('#aiMore'))) close(); };
    function close(){ s.remove(); document.removeEventListener('click',onDoc,{capture:true}); if(tab) tab.setAttribute('aria-expanded','false'); }
    s._close=close;   // закрити ззовні (повторний тап «Меню», «Новий чат») — разом зі слухачем кліків (рецензія 09.12)
    s.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      close();
      const m=b.dataset.m;
      if(m==='ask'||m==='auto'){
        const was=aiAuto; aiAuto=m==='auto'; aiChatSave(); aiRenderHead();
        if(was!==aiAuto) try{ plToast(aiAuto?(en?'Auto: '+aiName()+' makes changes right away':'Авто: '+aiName()+' робить зміни одразу'):(en?'Ask: '+aiName()+' shows changes and waits for your yes':'Питати: '+aiName()+' покаже зміни й чекатиме твого «так»')); }catch(_){}
      }
      else if(m==='prompts') aiPromptsSheet();
      else if(m==='diary') aiDiaryOpen();
      else if(m==='settings'){ if(window.aiPrivacySheet) window.aiPrivacySheet(); }
      else if(m==='talk') aiTalkOpen();
      else if(m==='mem') aiMemSheet();
      else if(m==='voice') aiVoiceToggle();
      else if(m==='call'){ const w=document.getElementById('fdvWakeAi'); if(w) w.click(); }
      else if(m==='sum') aiChatSend('Підсумуй цю розмову коротко: головне, рішення і що лишилось зробити — 3–6 пунктів.');
      else if(m==='cont') aiChatsContinue();
      else if(m==='sleep'){ aiClose(); setTimeout(()=>{ try{ petSleepNow(); }catch(e){ console.error('sleep',e); } },150); }   // раніше — кнопка 💤 у віконці звірка
      else aiClearAsk();
    });
    const scr=document.getElementById('aiScr'); if(!scr) return;
    scr.appendChild(s);
    if(tab) tab.setAttribute('aria-expanded','true');
    document.addEventListener('click',onDoc,{capture:true});
  }
  /* ── 🧠 памʼять: перегляд і видалення фактів ── */
  function aiMemSheet(){
    const old=document.getElementById('aiMemSheet'); if(old) old.remove();
    const s=document.createElement('div'); s.id='aiMemSheet'; s.className='ai-memsheet';
    const rows=aiMem.length
      ? aiMem.map((f,i)=>`<div class="ai-memrow"><span>${esc(f)}</span><button data-mdel="${i}">${aiIco('x',12)}</button></div>`).join('')
      : '<div class="ai-memempty">Поки порожньо. '+esc(aiName())+' запамʼятовує важливе з розмов — імʼя, обставини, рішення.</div>';
    s.innerHTML=`<div class="ai-memcard"><div class="grab"></div>
      <div class="ai-memh"><b><span class="mi">${aiIco('chip',15)}</span>Памʼять AI Core</b><small>${aiMem.length} фактів · живе між розмовами</small></div>
      <div class="ai-memlist">${rows}</div>
      <div class="ai-memf">
        <button class="ai-memadd" id="aiMemAddBtn">+ Додати факт</button>
        ${aiMem.length?'<button class="ai-memwipe" id="aiMemWipe">Стерти все</button>':''}
      </div></div>`;
    s.onclick=e=>{ if(e.target===s) s.remove(); };
    s.querySelectorAll('[data-mdel]').forEach(b=>b.onclick=()=>{ aiMem.splice(+b.dataset.mdel,1); aiMemSave(); aiRenderHead(); aiMemSheet(); });
    s.querySelector('#aiMemAddBtn').onclick=()=>{
      inputModal({title:'Що '+aiName()+' має памʼятати?', value:'', onOk:v=>{ if(aiMemAdd([v])) aiMemSheet(); }});
    };
    const w=s.querySelector('#aiMemWipe');
    if(w) w.onclick=()=>confirmSheet({title:'Стерти всю памʼять?', okLabel:'Стерти', onOk:()=>{ aiMem=[]; aiMemSave(); aiRenderHead(); s.remove(); }});
    document.body.appendChild(s);
  }
  // мову змінили при відкритому вікні AI Core — перемальовуємо шапку, колонки й розмову
  i18n.onChange(()=>{
    if(!document.getElementById('aiScr')) return;
    try{ aiRenderHead(); }catch(_){}
    try{ aiChatsRender(); }catch(_){}
    try{ aiWdRender(); }catch(_){}
    try{ aiRenderBody(); }catch(_){}
    try{ const inp=document.getElementById('aiInput'); if(inp) inp.placeholder=aiInputPh(); }catch(_){}
  });
  function aiRenderViews(){
    // єдиний розумний режим: перемикач більше не потрібен
    const v=document.getElementById('aiViews'); if(!v) return;
    v.innerHTML=''; v.style.display='none';
  }
  /* Журнал змін Флоу — «Що зроблено» з кнопкою «Скасувати» (05.12.2026).
     Зміни ПОТОЧНОГО ходу (після останнього повідомлення людини) стоять під відповіддю — fresh;
     старіші — рядком над розмовою. aiTurnTs живе лише в памʼяті: після перезавантаження все — «старіші».
     what — підпис дії від ядра (Core.run → msg); приходить зі сховища, тож лише через esc(). */
  let aiTurnTs=0;
  function aiLogHTML(fresh){
    if(!aiLog.length) return '';
    const en=flowLang()==='en';
    const list=aiLog.filter(l=>l&&(!!(aiTurnTs&&+l.ts>=aiTurnTs))===!!fresh).slice(0,6);
    if(!list.length) return '';
    const fmtT=ts=>{ const d=new Date(+ts||0); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
    return `<div class="ai-chlog${fresh?' fresh':''}" role="group" aria-label="${en?'What was done':'Що зроблено'}">${list.map(l=>{
      const n=[l.nb,l.ns,l.nf,l.nop,l.np,l.nt].reduce((s,x)=>s+(+x||0),0);
      const what=(typeof l.what==='string'&&l.what.trim())?l.what.trim().slice(0,90):(en?'Changes: ':'Змін: ')+n;
      return `<span class="ai-chp" data-i18n-skip="1"><span class="ai-chw">${esc(what)}</span><span class="ai-cht">${fmtT(l.ts)}</span><button type="button" class="ai-chu" data-undo="${+l.ts||0}">${en?'Undo':'Скасувати'}</button></span>`;
    }).join('')}</div>`;
  }
  /* ── міні-таймлайн дня 6:00–24:00: наявне · нове · перенесене ── */
  function aiTlHTML(pr){
    const td=plTodayStr();
    const movedIds=new Set();
    const seg=(h,e,cls)=>{
      h=Math.max(6,Math.min(24,+h||6)); e=Math.max(h+0.15,Math.min(24,+e||h+0.5));
      const l=(h-6)/18*100, w=(e-h)/18*100;
      return `<i class="${cls}" style="left:${l.toFixed(1)}%;width:${Math.max(1.4,w).toFixed(1)}%"></i>`;
    };
    let segs='';
    (pr.move||[]).forEach(mv=>{
      const ds=/^\d{4}-\d{2}-\d{2}$/.test(mv.ds||'')?mv.ds:td;
      if(ds!==td) return;
      const b=aiFindBlockByT(ds,mv.t);
      if(b) movedIds.add(b.id);
      segs+=seg(mv.h,mv.endH,'mv');
    });
    (plBlocksFor(td)||[]).forEach(b=>{ if(!movedIds.has(b.id)) segs+=seg(b.h,plBlockEnd(b),b.done?'f dn':'f'); });
    (pr.blocks||[]).forEach(b=>{ const ds=/^\d{4}-\d{2}-\d{2}$/.test(b.ds||'')?b.ds:td; if(ds===td) segs+=seg(b.h,b.endH,'nw'); });
    if(!segs) return '';
    const n=new Date(), nowL=((n.getHours()+n.getMinutes()/60-6)/18*100);
    const now=(nowL>0&&nowL<100)?`<em style="left:${nowL.toFixed(1)}%"></em>`:'';
    return `<div class="ai-tl">${segs}${now}<span style="left:0">6</span><span style="left:33.3%">12</span><span style="left:66.6%">18</span><span style="right:0">24</span></div>`;
  }
  function aiActsHTML(pr,mi){
    const rows=[];
    (pr.blocks||[]).forEach(b=>{
      const gl=b.goal?aiFindGoal(b.goal):null;
      rows.push(`<div class="ai-act new"><span class="ic">${aiIco('plus',13)}</span><span class="tx">${esc(b.t||i18n.t('aip.block'))}<small>${esc(b.ds||plTodayStr())} · ${plHM(+b.h||0)}–${plHM(+b.endH||0)}${gl?' · 🎯 '+esc(gl.name):''}</small></span></div>`);
    });
    (pr.steps||[]).forEach(s=>{
      rows.push(`<div class="ai-act goal"><span class="ic">${aiIco('target',13)}</span><span class="tx">${esc(s.t||i18n.t('aip.step'))}<small>${i18n.t('aip.intoGoal',{goal:esc(s.goal||'')})}</small></span></div>`);
    });
    (pr.folders||[]).forEach(f=>{
      const isP=f.role==='project';
      // віджетів папка ніде не показує — прев'ю їх і не рахує, щоб не обіцяти порожнечу (UX-4)
      const meta=[i18n.t(isP?'aip.project':'aip.folder'), f.due?i18n.t('aip.until',{d:esc(f.due)}):''].filter(Boolean).join(' · ');
      rows.push(`<div class="ai-act goal"><span class="ic">${aiIco(isP?'target':'folder',13)}</span><span class="tx">${i18n.t(isP?'aip.projectCap':'aip.folderCap',{name:esc(f.name||'')})}<small>${meta}</small></span></div>`);
    });
    (pr.move||[]).forEach(mv=>{
      const b=aiOpBlock(mv);
      rows.push(`<div class="ai-act mv"><span class="ic">${aiIco('move',13)}</span><span class="tx">${esc(b?b.t:mv.t||i18n.t('aip.block'))}<small>${b?plHM(b.h)+'–'+plHM(plBlockEnd(b))+' → ':''}${plHM(+mv.h||0)}–${plHM(+mv.endH||0)}${b?'':aiOpWarn(mv)}</small></span></div>`);
    });
    (pr.done||[]).forEach(dn=>{
      const b=aiOpBlock(dn);
      rows.push(`<div class="ai-act dn"><span class="ic">${aiIco('check',13)}</span><span class="tx">${esc(b?b.t:dn.t||i18n.t('aip.block'))}<small>${i18n.t('aip.markDone')}${b?'':aiOpWarn(dn)}</small></span></div>`);
    });
    (pr.del||[]).forEach(dl=>{
      const b=aiOpBlock(dl);
      rows.push(`<div class="ai-act rm"><span class="ic">${aiIco('x',13)}</span><span class="tx">${esc(b?b.t:dl.t||i18n.t('aip.block'))}<small>${i18n.t('aip.removeDay')}${b?'':aiOpWarn(dl)}</small></span></div>`);
    });
    (pr.pages||[]).forEach(pg=>{
      const fk=aiFindFolderKey(pg.folder);
      const bc=Array.isArray(pg.blocks)?pg.blocks.length:0;
      rows.push(`<div class="ai-act pg"><span class="ic">${aiIco('doc',13)}</span><span class="tx">${i18n.t('aip.page',{title:esc(pg.title||'')})}<small>${bc?i18n.tp('aip.nBlocks',bc)+' · ':''}${i18n.t('aip.inFolder',{folder:esc(pg.folder||'')})}${fk?'':i18n.t('aip.noFolder')}</small></span></div>`);
    });
    return `<div class="ai-acts">${aiTlHTML(pr)}${rows.join('')}
      <div class="ai-apply">
        <button class="ok" data-commit="${mi}">✓ ${i18n.t('aip.apply')} ${rows.length}</button>
        <button class="no" data-decline="${mi}">${i18n.t('aip.decline')}</button>
      </div></div>`;
  }
  /* ── слід агента: жива картка кроків (поки думає), згорнутий рядок у
     відповіді (тап розгортає), полиця розділів і цифри ── */
  function aiTraceLiveHTML(){
    if(!aiTrace||!aiTrace.steps.length) return '';
    return `<div class="ai-trace"><div class="tr-h">${i18n.t('aip.working',{name:esc(aiName())})}<i>${aiTrace.steps.filter(s=>!s.run).length}/${aiTrace.steps.length}</i></div>`
      +aiTrace.steps.map(s=>`<div class="tr-st${s.run?' run':''}"><span class="tx${s.run?' ai-think':''}">${esc(s.t)}</span>${s.n?`<span class="n">${esc(s.n)}</span>`:''}${s.run?'<span class="spin"></span>':s.cancelled?'':'<span class="ok ai-pop">✓</span>'}</div>`).join('')
      +`</div>`;
  }
  /* лінійні іконки AI Core замість емодзі й текстових символів (13.12.2026): колір бере з тексту */
  const AI_EMO_ICO={
    bolt:'<svg class="ai-ico" data-ico="bolt" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    flame:'<svg class="ai-ico" data-ico="flame" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 2 2 2 0-3-1-5 1-8z"/></svg>',
    warn:'<svg class="ai-ico" data-ico="warn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18z"/><path d="M12 10v4.5M12 17.2v.1"/></svg>',
    retry:'<svg class="ai-ico" data-ico="retry" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>',
    tofolder:'<svg class="ai-ico" data-ico="tofolder" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10v5m-2.5-2.5L12 15l2.5-2.5"/></svg>'
  };
  /* рядок сліду: «2 кроки», тап — розгорнути кроки */
  function aiTraceRowHTML(tr){
    return `<div class="ai-tracerow"><button type="button" class="ai-trx" data-trx="1" aria-expanded="false">${AI_EMO_ICO.bolt} <b>${i18n.tp('aip.steps',tr.steps.length)}</b></button>
      <div class="tr-full">${tr.steps.map(s=>`<div class="tr-st"><span class="tx">${esc(s.t)}</span>${s.n?`<span class="n">${esc(s.n)}</span>`:''}${s.cancelled?'':'<span class="ok">✓</span>'}</div>`).join('')}</div></div>`;
  }
  /* ── живі картки розділів (варіант А, 06.12.2026): замість темних мініатюр «Флоу переглянув»
     і лічильників «день / стрік» — по картці на розділ, який Флоу прочитав, з його справжніми цифрами.
     live=false (старі відповіді) — лише назва й що прочитано тоді: теперішні цифри під давньою відповіддю брехали б ── */
  const AI_SHELF_GO={day:'navPlanner',backlog:'navPlanner',fin:'navFinance',goals:'@goals',journal:'@journal'};   // @journal — goJournal(): кнопку navJournal 65-plan.js перевів на «План»
  function aiShelfMainGoal(){
    const gs=((goalsData||{}).goals||[]).filter(g=>g&&(!g.status||g.status==='active'));
    if(!gs.length) return null;
    const pc=g=>{ try{ return goalPct(g); }catch(_){ return 0; } };
    const open=gs.filter(g=>pc(g)<100);
    const g=(open.length?open:gs).slice().sort((a,b)=>pc(b)-pc(a))[0];
    return {name:String(g.name||i18n.t('aip.goal')), pct:pc(g), n:gs.length};
  }
  function aiShelfCardData(x,live){
    const c={main:x.meta||i18n.t('aip.viewed'), bar:null, sub:''};
    if(!live) return c;
    try{
      if(x.k==='day'){
        const d=aiDayPct(), st=plStreak();
        c.main=d.tot?i18n.tp('aip.doneOf',d.tot,{done:d.done}):i18n.t('aip.planEmpty');
        c.bar=d.tot?d.pct:0;
        c.sub=st?i18n.tp('aip.streak',st):i18n.t('aip.streakNone'); if(st) c.ico='flame';   // значок окремо: esc(c.sub) показував <svg …> текстом
      } else if(x.k==='goals'||x.k==='journal'){
        const g=aiShelfMainGoal();
        if(g){ c.main=`${g.name} · ${g.pct}%`; c.bar=g.pct; c.sub=g.n>1?i18n.tp('aip.moreGoals',g.n-1):i18n.t('aip.mainGoal'); }
      } else if(x.k==='fin'&&typeof aiFinMonthNet==='function'){
        const n=aiFinMonthNet();
        if(n!==null){ c.main=(n>0?'+':'')+fmt(n); c.sub=i18n.t('aip.perMonth'); c.neg=n<0; }
      }
    }catch(_){}
    return c;
  }
  function aiShelfCardsHTML(tr,live){
    if(!tr.shelf||!tr.shelf.length) return '';
    return `<div class="ai-shcards">`+tr.shelf.slice(0,4).map(x=>{
      const go=AI_SHELF_GO[x.k], c=aiShelfCardData(x,live), tag=go?'button':'div';
      return `<${tag}${go?` type="button" data-shgo="${go}" aria-label="${i18n.t('aip.openName',{name:esc(x.name)})}"`:''} class="ai-shcard">
        <span class="sc-l">${esc(x.e||'📄')} ${esc(x.name)}</span>
        <b class="sc-v${c.neg?' neg':''}" data-i18n-skip="1">${esc(c.main)}</b>
        ${c.bar!==null?`<span class="sc-bar" aria-hidden="true"><i style="width:${Math.max(0,Math.min(100,+c.bar||0))}%"></i></span>`:''}
        ${c.sub?`<span class="sc-s">${c.ico?AI_EMO_ICO[c.ico]+' ':''}${esc(c.sub)}</span>`:''}</${tag}>`;
    }).join('')+`</div>`;
  }
  function aiWireBody(el){
    if(aiMentorFk) aiMentorBind(el);   // смуга ментора над розмовою: «Підсумок тижня», «Роль»
    el.querySelectorAll('[data-trx]').forEach(b=>b.onclick=()=>{ const r=b.closest('.ai-tracerow'); r.classList.toggle('open'); b.setAttribute('aria-expanded',r.classList.contains('open')); });
    el.querySelectorAll('[data-shgo]').forEach(c=>c.onclick=()=>{
      const go=c.dataset.shgo;
      if(go==='@goals'){ aiClose(); if(window.goYearPlan) window.goYearPlan(); else if(typeof goJournal==='function') goJournal(); return; }
      if(go==='@journal'){ aiClose(); if(typeof goJournal==='function') goJournal(); return; }
      const n=document.getElementById(go);
      aiClose(); if(n) n.click();
    });
    el.querySelectorAll('[data-undo]').forEach(b=>b.onclick=()=>aiUndo(+b.dataset.undo));
    el.querySelectorAll('[data-commit]').forEach(b=>b.onclick=()=>{
      const m=aiChatMsgs[+b.dataset.commit]; if(!m||m.applied||m.folderPrivate) return;
      // applied — ДО aiCommit: повторний тап, поки пакет застосовується, не застосує його вдруге
      m.applied=true; aiCommit(aiParseBlocks(m.content)); aiChatSave(); aiRenderHead(); aiRenderBody();
    });
    el.querySelectorAll('[data-decline]').forEach(b=>b.onclick=()=>{
      const m=aiChatMsgs[+b.dataset.decline]; if(!m) return;
      m.declined=true; aiChatSave(); aiRenderBody();
    });
    el.querySelectorAll('[data-aierr-retry]').forEach(b=>b.onclick=()=>aiErrRetry(+b.dataset.aierrRetry));
    el.querySelectorAll('[data-aierr-login]').forEach(b=>b.onclick=()=>{ try{ aiLeaveForSection(); if(typeof goMore==='function') goMore(); }catch(err){ console.error('aiErrLogin',err); } });
    el.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>aiChatSend(b.dataset.chip));
    el.querySelectorAll('[data-tpl]').forEach(b=>b.onclick=()=>aiTplStart(+b.dataset.tpl));
    // саме повідомлення беремо зараз, при малюванні: між показом і тапом історія могла стиснутись і номери зсунутись (рецензія безпеки)
    el.querySelectorAll('[data-tofold]').forEach(b=>{ const msg=aiChatMsgs[+b.dataset.tofold]; b.onclick=()=>aiToFolderPick(msg); });
    el.querySelectorAll('[data-tofoldk]').forEach(b=>{ const msg=aiChatMsgs[+b.dataset.tofoldk], k=b.dataset.k; b.onclick=()=>aiSaveTo(msg,k,b); });
    el.querySelectorAll('[data-unsave]').forEach(b=>{ const msg=aiChatMsgs[+b.dataset.unsave]; b.onclick=()=>aiUnsave(msg); });
    const hs=el.querySelector('#aiHamStagePet');
    if(hs){ hs.onclick=()=>aiHamWakeFrom(hs); aiHamRotStart(); }
  }
  /* ── «↧ В папку» (набір Б, 06.12.2026) ──
     Текст відповіді — простим текстом (без **, #) у записи «Нотатка», по абзацах до 2000 знаків, не більше 12.
     Пише ядро: Core.run('block.add') від імені людини — без шторки, але з «Скасувати» (60-core-actions.js). */
  function aiNoteChunks(content){
    // [текст](адреса) → «текст (адреса)»: у нотатці адресу видно, посилання не маскується під своє (рецензія безпеки)
    const t=aiStreamText(content).replace(/\[([^\]\n]{1,200})\]\((\S{1,500}?)\)/g,'$1 ($2)').replace(/\*\*(.+?)\*\*/g,'$1').replace(/^#{1,6}\s+/gm,'').replace(/^\s*[-*]\s+/gm,'• ').replace(/\n{3,}/g,'\n\n').trim();
    const out=[]; let cur='';
    t.split(/\n\n/).forEach(p=>{
      while(p.length>2000){ if(cur){ out.push(cur); cur=''; } out.push(p.slice(0,2000)); p=p.slice(2000); }
      if((cur?cur.length+2:0)+p.length>2000){ out.push(cur); cur=p; } else cur=cur?cur+'\n\n'+p:p;
    });
    if(cur) out.push(cur);
    return out.filter(Boolean).slice(0,12);
  }
  function aiToFolderPick(m){
    if(!m||m.role!=='assistant'||m.folderPrivate) return;
    if(!(window.Core&&typeof window.Core.run==='function')){ plToast(i18n.t('aiv.fail')); return; }
    let keys=[]; try{ keys=orderedFolderKeys().filter(k=>k!=='fin'&&k!=='work'&&folders[k]&&folderVisible(k)); }catch(_){}
    if(aiMentorFk&&keys.includes(aiMentorFk)) keys=[aiMentorFk].concat(keys.filter(k=>k!==aiMentorFk));   // чат папки — його папка першою
    if(!keys.length){ plToast(i18n.t('aiv.noFolders')); return; }
    actionSheet({ title:i18n.t('aiv.saveAria'), sub:i18n.t('aiv.saveSub'), items:keys.slice(0,30).map(k=>({
      ic:esc((folders[k].emoji||'📁').trim()||'📁'), label:folders[k].name||i18n.t('aic.folderDflt'), sub:k===aiMentorFk?i18n.t('aiv.thisChat'):'',
      onClick:()=>aiSaveTo(m,k,null)}))});
  }
  /* ── здогадка папки й «✓ У «…» · Скасувати» (пакет 2 «Ефекти», 09.12.2026) ──
     Без запиту до ШІ: папка цього чату → папка, яку названо у відповіді чи в питанні перед нею.
     Лише пропонує — «інша…» поруч відкриває повний список. Запис — те саме ядро (block.add від людини);
     «Скасувати» тут, на місці кнопки, тому загальний тост ядра не дублюємо (undo:false, wantUndo:true).
     Що вже збережено — памʼятаємо лише на цей сеанс (WeakMap): у сховище нічого нового не пишемо. */
  const AI_SAVE_MIN=80;
  const aiSaved=new WeakMap();
  function aiSaveKeys(){ let keys=[]; try{ keys=orderedFolderKeys().filter(k=>k!=='fin'&&k!=='work'&&folders[k]&&folderVisible(k)); }catch(_){} return keys; }
  const aiNameNorm=t=>String(t||'').toLowerCase().replace(/[ʼ'’`]/g,"'");
  function aiFolderGuess(m,mi){
    const keys=aiSaveKeys(); if(!keys.length) return '';
    if(aiMentorFk&&keys.includes(aiMentorFk)) return aiMentorFk;
    let q=''; for(let i=mi-1;i>=0;i--){ const x=aiChatMsgs[i]; if(x&&x.role==='user'){ q=String(x.content||''); break; } }
    const hay=aiNameNorm(aiStreamText(m.content)+' '+q);
    let best='', bestN=0;
    keys.forEach(k=>{
      const nm=aiNameNorm(folders[k].name).trim(); if(nm.length<3) return;
      const stem=nm.length>5?nm.slice(0,-1):nm;   // «здоровʼя» ловить і «здоровʼю», «навчання» — «навчанні»
      let n=0, i=0; while((i=hay.indexOf(stem,i))>=0){ n++; i+=stem.length; }
      if(n>bestN){ best=k; bestN=n; }
    });
    return best;
  }
  function aiSaveRowHTML(m,mi){
    const sv=aiSaved.get(m);
    if(sv&&sv.pending) return `<div class="ai-msgact"><span class="ai-dots ai-think">${i18n.t('aiv.saving')}</span></div>`;
    if(sv) return `<div class="ai-msgact ai-saved" role="status"><span class="ai-savedchip"><i class="ai-pop" aria-hidden="true">✓</i> ${i18n.t('aiv.intoFolder',{name:esc(sv.name)})}</span>${sv.undo?`<button type="button" data-unsave="${mi}">${i18n.t('common.undo')}</button>`:''}</div>`;
    const g=aiFolderGuess(m,mi);
    if(!g) return `<div class="ai-msgact"><button type="button" data-tofold="${mi}" aria-label="${i18n.t('aiv.saveAria')}">${AI_EMO_ICO.tofolder} ${i18n.t('aiv.toFolder')}</button></div>`;
    const nm=folders[g].name||i18n.t('aic.folderDflt');
    return `<div class="ai-msgact"><button type="button" class="ai-tofk" data-tofoldk="${mi}" data-k="${esc(g)}" aria-label="${i18n.t('aiv.saveToAria',{name:esc(nm)})}">${AI_EMO_ICO.tofolder} ${i18n.t('aiv.intoFolder',{name:esc(nm)})}</button><button type="button" data-tofold="${mi}" aria-label="${i18n.t('aiv.saveOtherAria')}">${i18n.t('aiv.other')}</button></div>`;
  }
  function aiRenderKeepScroll(){
    const b=document.getElementById('aiChatBody'), top=b?b.scrollTop:0;
    aiRenderBody();
    const b2=document.getElementById('aiChatBody'); if(b2) b2.scrollTop=top;
  }
  async function aiSaveTo(m,k,btn){
    if(!m||m.role!=='assistant'||m.folderPrivate||aiSaved.has(m)) return;
    if(!(window.Core&&typeof window.Core.run==='function')){ plToast(i18n.t('aiv.fail')); return; }
    if(!(folders[k]&&aiSaveKeys().includes(k))){ aiToFolderPick(m); return; }   // папку тим часом прибрали — даємо вибрати
    const blocks=aiNoteChunks(m.content).map(text=>({k:'note',text}));
    if(!blocks.length) return;
    if(btn) btn.disabled=true;
    // позначка «зберігаю» на самому повідомленні: другий швидкий тап («інша…») не запише копію в іншу папку (рецензія 09.12)
    aiSaved.set(m,{pending:true});
    let r=null; try{ r=await window.Core.run('block.add',{folderKey:k, blocks},{by:'human', undo:false, wantUndo:true}); }catch(err){ console.error('aiSaveTo',err); }
    if(!(r&&r.ok)){ aiSaved.delete(m); if(btn) btn.disabled=false; return; }
    try{ window.platform.haptic('success'); }catch(_){}
    aiSaved.set(m,{k, name:folders[k]?folders[k].name||i18n.t('aic.folderDflt'):i18n.t('aic.folderDflt'), undo:r.undo||null});
    // «пірнання»: відповідь на мить стискається й тьмяніє, далі кнопка стає «✓ У «…» · Скасувати»
    const mi=aiChatMsgs.indexOf(m);
    const el=mi>=0?document.querySelector('#aiChatBody .ai-msg.a[data-mi="'+mi+'"]'):null;
    let still=false; try{ still=matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(_){}
    if(el&&!still){ el.classList.add('ai-dive'); setTimeout(aiRenderKeepScroll,600); }
    else aiRenderKeepScroll();
  }
  function aiUnsave(m){
    const sv=m&&aiSaved.get(m); if(!sv||sv.pending) return;
    aiSaved.delete(m);
    if(sv.undo){ try{ sv.undo(); }catch(err){ console.error('aiUnsave',err); } try{ plToast(i18n.t('aiv.unsaved',{name:sv.name})); }catch(_){} }
    aiRenderKeepScroll();
  }
  /* шаблони чатів (05.12.2026, набір А): тап — новий чат із назвою й емодзі шаблону і першим питанням */
  const AI_TPL=[
    {e:'📅', ico:'cal', n:'aitpl.day.n', q:'aitpl.day.q'},
    {e:'💰', ico:'cash', n:'aitpl.money.n', q:'aitpl.money.q'},
    {e:'🎯', ico:'target', n:'aitpl.goal.n', q:'aitpl.goal.q'}
  ];
  function aiTplHTML(){
    if(aiMentorFk) return '';
    return `<div class="ai-tpls" role="group" aria-label="${i18n.t('aiv.tplAria')}">${AI_TPL.map((t,i)=>`<button type="button" data-tpl="${i}">${aiIco(t.ico,14)}<span>${esc(i18n.t(t.n))}</span></button>`).join('')}</div>`;
  }
  async function aiTplStart(i){
    const t=AI_TPL[i]; if(!t||aiBusy) return;
    const cur=aiThreadId&&aiThreads[aiThreadId];
    if(!(cur&&cur.fresh&&!aiChatMsgs.length)){ const id=await aiThreadNew();
      if(id==='max'){ plToast(i18n.t('aiv.max',{n:AI_THREADS_MAX})); return; }
      if(!id){ plToast(i18n.t('aiv.syncing')); return; } }
    const e=aiThreads[aiThreadId]; if(!e) return;
    const d=new Date(); e.name=i18n.t(t.n)+' · '+i18n.fmtDate(d,{day:'numeric',month:'short'}); e.emoji=t.e;
    aiChatsAfterSwitch();
    aiChatSend(i18n.t(t.q));
  }
  /* «Повторити» під збоєм: забираємо питання й помилку з розмови і шлемо те саме питання ще раз (вкладення, якщо були, треба прикріпити знову) */
  function aiErrRetry(i){
    const m=aiChatMsgs[i]; if(!m||!m.err||aiBusy||i!==aiChatMsgs.length-1) return;
    let u=i-1; while(u>=0&&aiChatMsgs[u].role!=='user') u--;
    if(u<0) return;
    const q=aiChatMsgs[u].content;
    aiChatMsgs.splice(u,i-u+1); aiChatSave(); aiRenderBody();
    aiChatSend(q);
  }
  function aiChipsHTML(){
    return aiTplHTML()+`<div class="ai-chips">
      ${Object.keys(AI_SKILLS).map(k=>`<button data-chip="/${k}">${aiIco(AI_SKILLS[k].ico,14)}<span>${esc(i18n.t('aiskill.'+AI_SKILLS[k].ico))}</span></button>`).join('')}
      <button data-chip="${esc(i18n.t('aiv.chipNowQ'))}">${aiIco('target',14)}<span>${i18n.t('aiv.chipNow')}</span></button>
    </div>`;
  }
  const AI_SVG={
    back:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    mic:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    send:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    trash:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13"/></svg>',
    bolt:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z"/></svg>'
  };
  /* ── іконки Флоу: stroke, як у решті Flow ── */
  const AI_ICO={
    plus:'<path d="M12 5v14M5 12h14"/>',
    chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3"/>',
    slashsq:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9.5 15l5-6"/>',
    image:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9.2" cy="9.2" r="1.5"/><path d="M20 15.5l-4.5-4.5L6 20"/>',
    doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    cal:'<rect x="4" y="5" width="16" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M4 10h16"/>',
    trend:'<path d="M4 19h16M6 15l4-5 3 3 5-7"/>',
    scan:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>',
    cash:'<rect x="3" y="7" width="18" height="11" rx="2.5"/><circle cx="12" cy="12.5" r="2.4"/><path d="M6.6 10.6h.01M17.4 14.4h.01"/>',
    target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.6"/><circle cx="12" cy="12" r=".5"/>',
    move:'<path d="M7 8h13M17 5l3 3-3 3M17 16H4M7 13l-3 3 3 3"/>',
    check:'<path d="M5 13l4.2 4.2L19 7"/>',
    x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    folder:'<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    play:'<path d="M9 6.5v11l9-5.5z"/>',
    spk:'<path d="M11 5.5L6.5 9H4v6h2.5L11 18.5z"/><path d="M15 9.5a3.6 3.6 0 0 1 0 5"/><path d="M17.5 7.5a7 7 0 0 1 0 9"/>',
    spkoff:'<path d="M11 5.5L6.5 9H4v6h2.5L11 18.5z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    orb:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/>',
    rows:'<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    layout:'<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M4 14h16M10 14v6"/>',
    trash:'<path d="M4 7h16M9 7V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5V7M6.5 7l1 13h9l1-13"/>'
  };
  function aiIco(n,s){
    s=s||16;
    return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" data-ico="'+(AI_ICO[n]?n:'plus')+'">'+(AI_ICO[n]||AI_ICO.plus)+'</svg>';   // data-ico — щоб «щільний» вигляд (56-ai-dense.css) заливав лише замкнені форми
  }
  /* ── markdown-lite (етап 4 оболонки, 28.11.2026): текст як у застосунках Apple ──
     Спершу esc() — усе, що прийшло від моделі, стає звичайним текстом; лише потім
     наші власні теги. Прибрано сирі розділювачі «---» і рамки коду ```, які
     модель ставила для «картки» — на телефоні вони виглядали як сміття.
     **жирне**, # заголовок, списки «- • 1.», `код`, порожній рядок = абзац. */
  function aiMD(t){
    t=esc(String(t||''));
    const out=[];
    t.split('\n').forEach(l=>{
      if(/^\s*(-{3,}|\*{3,}|_{3,}|—{2,})\s*$/.test(l)) return;        // розділювачі — геть
      if(/^\s*```/.test(l)) return;                                   // рамки коду — геть, вміст лишається
      let m;
      if((m=l.match(/^\s*#{1,4}\s+(.*)$/))){ out.push('<b class="ai-h">'+m[1]+'</b>'); return; }
      if((m=l.match(/^\s*[-•*]\s+(.*)$/))){ out.push('<span class="ai-li">'+m[1]+'</span>'); return; }
      if((m=l.match(/^\s*(\d{1,2})[.)]\s+(.*)$/))){ out.push('<span class="ai-li ai-ol" data-n="'+m[1]+'.">'+m[2]+'</span>'); return; }
      out.push(l);
    });
    t=out.join('\n').replace(/^\n+|\n+$/g,'');
    t=t.replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'<code class="ai-code">$1</code>');
    t=t.replace(/ +\| +/g,' · ').replace(/(\d) [–-] (\d)/g,'$1–$2');   // «20:00 – 20:45 | Англ.» → «20:00–20:45 · Англ.»
    return t.replace(/\n{2,}/g,'<span class="ai-gap"></span>').replace(/\n/g,'<br>');
  }
  function aiBusyHTML(){
    const m=aiChatMsgs[aiChatMsgs.length-1];
    const t=(m&&m.role==='assistant'&&m.streaming)?aiStreamText(m.content):'';
    const st=(typeof aiAgentStatus!=='undefined'&&aiAgentStatus)?'<div class="ai-dots ai-think">'+aiAgentStatus+'</div>':'';
    if(t) return aiMD(t)+(st||'<i class="ai-cursor"></i>');
    // до першого слова й кроку — «Спарк думає…» з мерехтінням, а не порожнеча (пакет 2 «Ефекти», 09.12.2026)
    if(st) return st;
    if(aiTrace&&aiTrace.steps&&aiTrace.steps.length) return '';   // кроки вже видно в картці над — «думає…» не дублюємо
    return '<span class="ai-dots ai-think">'+esc(aiName())+' думає…</span>';
  }
  /* ── слеш-меню скілів над полем вводу ── */
  function aiSlashHide(){ const s=document.getElementById('aiSlash'); if(s) s.remove(); }
  function aiSlashShow(filter){
    let s=document.getElementById('aiSlash');
    const keys=Object.keys(AI_SKILLS).filter(k=>!filter||k.startsWith(filter));
    const cust=aiPrompts.map((p,i)=>({i:i,p:p})).filter(x=>!filter||x.p.name.toLowerCase().startsWith(filter));
    if(!keys.length&&!cust.length){ aiSlashHide(); return; }
    if(!s){
      s=document.createElement('div'); s.id='aiSlash'; s.className='ai-slash';
      const dock=document.querySelector('#aiScr .ai-dock'); if(dock) dock.prepend(s); else return;
    }
    s.innerHTML=keys.map(k=>`<button data-sk="${k}"><span class="si">${aiIco(AI_SKILLS[k].ico,15)}</span><b>/${k}</b><small>${esc(AI_SKILLS[k].t)}</small></button>`).join('')
      +cust.map(x=>`<button data-pr="${x.i}"><span class="si">${aiIco('slashsq',15)}</span><b>/${esc(x.p.name.toLowerCase())}</b><small>мій промт</small></button>`).join('');
    s.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>aiChatSend('/'+b.dataset.sk));
    s.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{ const p=aiPrompts[+b.dataset.pr]; aiSlashHide(); const f=document.getElementById('aiInput'); if(f) f.value=''; if(p) aiChatSend(p.text); });
  }
  /* ── вкладення: фото (стискається), PDF, текстові файли ── */
  function aiAttachRender(){
    let row=document.getElementById('aiAttRow');
    if(!aiAttach.length){ if(row) row.remove(); return; }
    if(!row){
      row=document.createElement('div'); row.id='aiAttRow'; row.className='ai-attrow';
      const dock=document.querySelector('#aiScr .ai-dock'); if(dock) dock.prepend(row); else return;
    }
    row.innerHTML=aiAttach.map((a,i)=>a.kind==='image'
      ?`<span class="ai-attc img"><img src="data:${a.media};base64,${a.data}"><b data-adel="${i}">${aiIco('x',11)}</b></span>`
      :`<span class="ai-attc">${aiIco('doc',13)} ${esc(a.name).slice(0,18)}<b data-adel="${i}">${aiIco('x',11)}</b></span>`).join('');
    row.querySelectorAll('[data-adel]').forEach(b=>b.onclick=()=>{ aiAttach.splice(+b.dataset.adel,1); aiAttachRender(); });
  }
  function aiImgShrink(file){
    return new Promise((res,rej)=>{
      const img=new Image();
      img.onload=()=>{
        try{
          const MAX=1280; let w=img.width,h=img.height;
          if(Math.max(w,h)>MAX){ const k=MAX/Math.max(w,h); w=Math.round(w*k); h=Math.round(h*k); }
          const c=document.createElement('canvas'); c.width=w; c.height=h;
          c.getContext('2d').drawImage(img,0,0,w,h);
          const du=c.toDataURL('image/jpeg',.82);
          res(du.slice(du.indexOf(',')+1));
        }catch(e){ rej(e); }
      };
      img.onerror=()=>rej(new Error('img'));
      img.src=URL.createObjectURL(file);
    });
  }
  function aiFileB64(file){
    return new Promise((res,rej)=>{
      const r=new FileReader();
      r.onload=()=>res(String(r.result).slice(String(r.result).indexOf(',')+1));
      r.onerror=()=>rej(new Error('read'));
      r.readAsDataURL(file);
    });
  }
  function aiPickFile(kind){
    const inp=document.createElement('input'); inp.type='file';
    inp.accept=kind==='photo'?'image/*':'.pdf,.txt,.md,.csv,application/pdf,text/plain';
    inp.onchange=async()=>{
      const f=inp.files&&inp.files[0]; if(!f) return;
      try{
        if(/^image\//.test(f.type)){
          if(aiSectionOff('photos')){ plToast('🔒 Фото закрито від AI — Ще → AI і приватність'); return; }
          plToast('⏳ Стискаю фото…');
          const data=await aiImgShrink(f);
          aiAttach.push({kind:'image',media:'image/jpeg',data:data,name:f.name});
        } else if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
          if(f.size>4.5*1024*1024){ plToast('📄 PDF завеликий (макс ~4.5 МБ)'); return; }
          aiAttach.push({kind:'pdf',media:'application/pdf',data:await aiFileB64(f),name:f.name});
        } else {
          const txt=await f.text();
          aiAttach.push({kind:'text',text:txt.slice(0,24000),name:f.name});
        }
        aiAttachRender();
        try{ window.platform.haptic('light'); }catch(_){}
        const fld=document.getElementById('aiInput'); if(fld&&!fld.value) fld.placeholder='Що зробити з файлом?';
      }catch(e){ console.error('aiPick',e); plToast('⚠️ Не вдалось прочитати файл'); }
    };
    inp.click();
  }
  /* ── «＋»: промти · памʼять · файли ── */
  function aiPlusSheet(){
    const old=document.getElementById('aiPlus'); if(old){ old.remove(); return; }
    const s=document.createElement('div'); s.id='aiPlus'; s.className='ai-plus';
    // на телефоні промти й памʼять — у «Меню» нижньої панелі (09.12.2026), тут лише вкладення
    s.innerHTML=`${aiIsPhone()?'':`
      <button data-p="prompts"><span class="ic t1">${aiIco('slashsq',17)}</span><div>${i18n.t('apl.prompts')}<small>${aiPrompts.length?i18n.t('apl.saved',{n:aiPrompts.length}):i18n.t('apl.makeSkills')}</small></div></button>
      <button data-p="mem"><span class="ic t2">${aiIco('chip',17)}</span><div>${i18n.t('apl.mem')}<small>${i18n.tp('apl.facts',aiMem.length)}</small></div></button>`}
      <button data-p="photo"><span class="ic t3">${aiIco('image',17)}</span><div>${i18n.t('apl.photo')}<small>${i18n.t('apl.photoSub',{name:esc(aiName())})}</small></div></button>
      <button data-p="doc"><span class="ic t4">${aiIco('doc',17)}</span><div>${i18n.t('apl.doc')}<small>PDF · TXT · MD · CSV</small></div></button>`;
    s.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      s.remove();
      const p=b.dataset.p;
      if(p==='prompts') aiPromptsSheet();
      else if(p==='mem') aiMemSheet();
      else aiPickFile(p);
    });
    const dock=document.querySelector('#aiScr .ai-dock');
    if(dock) dock.prepend(s);
    document.addEventListener('click',function h(e){ if(!s.contains(e.target)&&e.target.id!=='aiPlusBtn'){ s.remove(); document.removeEventListener('click',h); } },{capture:true});
  }
  /* ── 🧩 мої промти: редактор ── */
  function aiPromptsSheet(){
    const old=document.getElementById('aiMemSheet'); if(old) old.remove();
    const s=document.createElement('div'); s.id='aiMemSheet'; s.className='ai-memsheet';
    const rows=aiPrompts.length
      ? aiPrompts.map((p,i)=>`<div class="ai-memrow ai-prow">
          <span class="pe">${aiIco('slashsq',15)}</span>
          <span><b>${esc(p.name)}</b><small>${esc(p.text).slice(0,60)}…</small></span>
          <button data-prun="${i}" class="prun">${aiIco('play',14)}</button><button data-pdel="${i}">${aiIco('x',12)}</button></div>`).join('')
      : '<div class="ai-memempty">'+i18n.t('apl.promptsEmpty')+'</div>';
    s.innerHTML=`<div class="ai-memcard"><div class="grab"></div>
      <div class="ai-memh"><b><span class="mi">${aiIco('slashsq',15)}</span>${i18n.t('apl.prompts')}</b><small>${i18n.t('apl.promptsSub',{n:aiPrompts.length})}</small></div>
      <div class="ai-memlist">${rows}</div>
      <div class="ai-memf"><button class="ai-memadd" id="aiPrAdd">${i18n.t('apl.newPrompt')}</button></div></div>`;
    s.onclick=e=>{ if(e.target===s) s.remove(); };
    s.querySelectorAll('[data-prun]').forEach(b=>b.onclick=()=>{ s.remove(); aiChatSend(aiPrompts[+b.dataset.prun].text); });
    s.querySelectorAll('[data-pdel]').forEach(b=>b.onclick=()=>{ aiPrompts.splice(+b.dataset.pdel,1); aiPromptsSave(); aiPromptsSheet(); });
    s.querySelector('#aiPrAdd').onclick=()=>{ s.remove(); aiPromptEdit(); };
    document.body.appendChild(s);
  }
  function aiPromptEdit(){
    const s=document.createElement('div'); s.className='ai-memsheet';
    s.innerHTML=`<div class="ai-memcard"><div class="grab"></div>
      <div class="ai-memh"><b>${i18n.t('apl.newPromptT')}</b><small>${i18n.t('apl.newPromptSub')}</small></div>
      <input class="ai-pin" id="aiPrName" placeholder="${i18n.t('apl.prName')}" maxlength="40">
      <textarea class="ai-pta" id="aiPrText" placeholder="${i18n.t('apl.prText')}"></textarea>
      <div class="ai-memf"><button class="ai-memadd" id="aiPrSave">${i18n.t('apl.prSave')}</button></div></div>`;
    s.onclick=e=>{ if(e.target===s) s.remove(); };
    s.querySelector('#aiPrSave').onclick=()=>{
      const n=s.querySelector('#aiPrName').value.trim(), t=s.querySelector('#aiPrText').value.trim();
      if(!n||!t){ plToast(i18n.t('apl.fill')); return; }
      aiPrompts.unshift({name:n,text:t}); aiPromptsSave();
      s.remove(); aiPromptsSheet();
    };
    document.body.appendChild(s);
    setTimeout(()=>{ const f=s.querySelector('#aiPrName'); if(f) f.focus(); },60);
  }
  function aiEnvKpi(){
    try{
      const e=(envelopes||[]).find(x=>+x.goal>0);
      if(!e) return null;
      return {name:e.name, pct:Math.min(100,Math.round(envSaved(e)/(+e.goal)*100))};
    }catch(_){ return null; }
  }
  /* ── картка змін: «зроби/сплануй» → пропозиція або результат зі статами і блоками дня ── */
  function aiPlanCardHTML(pr,mi,m){
    const cnt=aiOpsCount(pr);
    const pendHere=!m.applied&&!m.declined;
    let s=`<div class="ai-plancard${pendHere?' pend':''}">
      <div class="pc-h"><span>${i18n.t(pendHere?'apl.pending':'apl.applied')}</span><b>${cnt}</b></div>`;
    if(pendHere) s+=aiActsHTML(pr,mi);
    else if(m.applied){
      const td=plTodayStr(); const d=aiDayPct(); const env=aiEnvKpi();
      const lastIds=aiLog.length?new Set((aiLog[0].undo.blocks||[]).map(x=>x.id)):new Set();
      const list=(plBlocksFor(td)||[]).slice().sort((a,b)=>a.h-b.h);
      s+=`<div class="ai-kpis">
        <div class="ai-kpi g"><b>${d.tot?d.pct+'%':'—'}</b><small>${i18n.t('apl.kDay')}</small></div>
        <div class="ai-kpi"><b>${plStreak()}</b><small>${i18n.t('apl.kStreak')}</small></div>
        ${env?`<div class="ai-kpi"><b>${env.pct}%</b><small>${esc(env.name).slice(0,10)}</small></div>`:''}
      </div>`;
      const blkRow=b=>`<div class="ai-blk${lastIds.has(b.id)?' fresh':''}${b.done?' dn':''}">
        <span class="tm">${plHM(b.h)}</span>
        <div class="tt"><b>${esc(b.t||'')}</b><small>${plHM(b.h)}–${plHM(plBlockEnd(b))}</small></div>
        ${b.link&&b.link.goalName?`<span class="ai-pill">${esc(b.link.goalName).slice(0,14)}</span>`:''}
      </div>`;
      const fresh=list.filter(b=>lastIds.has(b.id));
      if(fresh.length) s+=`<div class="ai-sect">${i18n.t('apl.newBlocks')}</div>`+fresh.map(blkRow).join('');
      else if(list.length) s+=`<div class="ai-sect">${i18n.t('lens.segDay')}</div>`+list.slice(0,5).map(blkRow).join('');
    }
    return s+`</div>`;
  }
  let aiActionReview=null, aiActionReceipt=null;
  function aiMountActionCard(){
    const body=document.getElementById('aiChatBody');
    const log=body?.querySelector('.ai-clog');
    if(!log) return;
    const card=aiActionReview?.card||aiActionReceipt;
    if(!card||card.parentNode===log) return;
    const live=log.querySelector('#aiTraceLive');
    log.insertBefore(card,live);
    card.scrollIntoView({block:'nearest'});
  }
  function aiReviewActions(rows,title){
    if(!document.querySelector('#aiChatBody .ai-clog')||aiActionReview) return Promise.resolve(null);
    const en=flowLang()==='en';
    return new Promise(resolve=>{
      const card=document.createElement('section');
      card.className='ai-action-card';
      card.setAttribute('aria-label',title);
      card.setAttribute('data-i18n-skip','1');
      const heading=document.createElement('h3');
      heading.textContent=title;
      card.append(heading);
      const list=document.createElement('div');
      list.className='ai-action-rows';
      const choices=rows.map(({label,detail})=>{
        const row=document.createElement('label');
        const check=document.createElement('input');
        check.type='checkbox';
        check.checked=true;
        const text=document.createElement('span');
        text.textContent=label;
        if(detail){
          const meta=document.createElement('small');
          meta.textContent=detail;
          text.append(meta);
        }
        row.append(check,text);
        list.append(row);
        return check;
      });
      const actions=document.createElement('div');
      actions.className='ai-action-buttons';
      const apply=document.createElement('button'), cancel=document.createElement('button');
      apply.type=cancel.type='button';
      apply.className='primary';
      cancel.textContent=en?'Cancel':'Скасувати';
      const selection=()=>choices.flatMap((check,i)=>check.checked&&!check.disabled?[i]:[]);
      const update=()=>{
        rows.forEach(({requires},i)=>{
          if(requires!==undefined) choices[i].disabled=!choices[requires].checked;
        });
        const n=selection().length;
        apply.disabled=!n;
        apply.textContent=en?(n?'Run '+n+(n===1?' action':' actions'):'Select actions')
          :n?'Виконати '+n+' '+pluralUk(n,'дію','дії','дій'):'Обери дії';
      };
      const finish=value=>{
        if(aiActionReview?.card!==card) return;
        clearTimeout(timer);
        aiActionReview=null;
        card.remove();
        if(!value) aiShowActionReceipt(0,0,true);
        resolve(value);
      };
      const timer=setTimeout(()=>finish(null),120000);
      aiActionReview={card,cancel:()=>finish(null)};
      if(aiActionReceipt) aiActionReceipt.remove();
      aiActionReceipt=null;
      list.onchange=update;
      apply.onclick=()=>{ const selected=selection(); if(selected.length) finish(selected); };
      cancel.onclick=aiActionReview.cancel;
      card.onkeydown=e=>{ if(e.key==='Escape'){ e.stopPropagation(); finish(null); } };
      actions.append(apply,cancel);
      card.append(list,actions);
      update();
      aiMountActionCard();
      choices[0]?.focus({preventScroll:true});
    });
  }
  function aiShowActionReceipt(done,selected,cancelled=false){
    if(!document.getElementById('aiChatBody')) return;
    if(aiActionReceipt) aiActionReceipt.remove();
    const en=flowLang()==='en';
    const card=document.createElement('div');
    card.className='ai-action-card ai-action-receipt';
    card.setAttribute('role','status');
    card.setAttribute('data-i18n-skip','1');
    card.textContent=cancelled?(en?'These actions were cancelled.':'Ці дії скасовано.')
      :en?'Completed '+done+' of '+selected:'Виконано '+done+' із '+selected;
    aiActionReceipt=card;
    aiMountActionCard();
  }
  function aiRenderBody(){
    const el=document.getElementById('aiChatBody'); if(!el) return;
    el.className='ai-body v-uni';
    aiWdRender();   // права панель віджетів (лише ноутбук) — разом із розмовою
    const wdSide=aiWdOpenNow();   // картки в панелі справа — тоді в розмові їх не дублюємо
    // перший запуск (82-start-core.js): порожній чат нової людини — «Що ти хочеш змінити?» замість лінз і гамака
    if(!aiMentorFk&&!aiThreadId&&typeof window.scsWelcome==='function'&&window.scsWelcome(el)) return;
    // ментор папки: смуга зверху; порожня розмова — привітання ментора, а не лінзи «Сьогодні»
    if(aiMentorFk){
      if(!aiChatMsgs.length&&!aiBusy){ el.innerHTML=aiMentorBarHTML()+aiMentorEmptyHTML(); aiMentorBind(el); return; }
    } else if(petSleeping()&&!aiChatMsgs.length&&!aiBusy){   // порожній день = він і є сцена
      el.innerHTML=aiHamSceneHTML(); aiHamBind(el); return;
    }
    let html=(aiMentorFk?aiMentorBarHTML():'')+aiLogHTML();
    // порожній чат, не спить → привітальний hero з чипсами
    if(!aiChatMsgs.length&&!aiBusy){
      const th=aiThreadId&&aiThreads[aiThreadId];
      if(th&&th.from) html+=`<div class="ai-cont-note">↪ Продовження «<span data-i18n-skip="1">${esc(th.from)}</span>» — ${esc(aiName())} памʼятає головне. Пиши далі.</div>`;
      html+=`<div class="ai-stage">
        <div class="td-flow-host"></div>
        ${aiChipsHTML()}
      </div>`;
      el.innerHTML=html; aiWireBody(el);
      // лінзи «Сьогодні» (71-lenses.js, 28.11.2026) — замість великого героя на порожньому екрані
      try{ if(typeof window.tdRender==='function') window.tdRender(el.querySelector('.td-flow-host')); }catch(e){ console.error('tdRender',e); }
      return;
    }
    // спить посеред розмови → компактний гамак над діалогом
    if(petSleeping()&&!aiBusy){
      html+=`<div class="ai-hamscene hm-stage act-${aiHamAct().k}" id="aiHamStagePet">${aiHamCoreHTML()}<div class="hm-sub">спить · тапни — розбудити</div></div>`;
    }
    // єдиний діалог: питання → текст; ops → текст + картка змін під останнім пакетом
    let lastOpsIdx=-1;
    for(let i=aiChatMsgs.length-1;i>=0;i--){
      const m=aiChatMsgs[i];
      if(m.role==='assistant'&&!m.streaming&&!m.folderPrivate&&aiOpsCount(aiParseBlocks(m.content))){ lastOpsIdx=i; break; }
    }
    // живі цифри — лише в картках найсвіжішого сліду: для старих вони б показували теперішнє, а не тодішнє
    let lastTraceIdx=-1;
    for(let i=aiChatMsgs.length-1;i>=0;i--){
      if(aiChatMsgs[i].role==='assistant'&&aiChatMsgs[i].trace){ lastTraceIdx=i; break; }
    }
    // лінзи «Сьогодні» завжди нагорі розмови — компактна смужка, тап розгортає (71-lenses.js, 28.11.2026)
    html+=`<div class="td-flow-bar"><div class="td-flow-host td-compact"></div></div>`;
    // «Сьогодні» (82-start-core.js): на телефоні — згортний блок над розмовою; на ноутбуці її місце — права панель
    try{ if(!aiMentorFk&&!aiThreadId&&typeof window.scsInlineHTML==='function') html+=window.scsInlineHTML(); }catch(e){ console.error('scsInline',e); }
    html+=`<div class="ai-clog">${aiChatMsgs.map((m,mi)=>{
      if(m.role==='user') return `<div class="ai-msg u" data-i18n-skip="1">${esc(m.content)}</div>`;
      if(m.streaming) return '';
      if(m.err){   // збій: рядок з іконкою + «Повторити» (лише під останнім) і «Увійти», якщо причина — вхід
        const last=mi===aiChatMsgs.length-1;
        return `<div class="ai-msg a ai-err" role="alert" data-mi="${mi}">${AI_EMO_ICO.warn}<span>${esc(m.content).replace(/\n/g,'<br>')}</span></div>`
          +(last?`<div class="ai-msgact ai-erract">${m.err==='auth'?`<button type="button" data-aierr-login="1">${i18n.t('aiv.login')}</button>`:''}<button type="button" data-aierr-retry="${mi}">${AI_EMO_ICO.retry} ${i18n.t('aiv.retry')}</button></div>`:'');
      }
      const pr=m.folderPrivate?{text:aiStreamText(m.content)}:aiParseBlocks(m.content);
      const cnt=aiOpsCount(pr);
      let s=m.trace?aiTraceRowHTML(m.trace):'';
      s+=`<div class="ai-msg a" data-mi="${mi}" data-i18n-skip="1">${aiMD(pr.text)}`;
      if(m.fcard&&typeof window.tdFolderCardHTML==='function') s+=window.tdFolderCardHTML(m.fcard);
      if(m.gcard&&typeof window.tdGoalsCardHTML==='function') s+=window.tdGoalsCardHTML();   // картка цілей — щоразу з поточних даних
      if(m.dcard&&typeof window.tdDayCardHTML==='function') s+=window.tdDayCardHTML();       // картка дня
      if(m.wcard&&typeof window.tdWalletCardHTML==='function') s+=window.tdWalletCardHTML(); // картка гаманця
      if(m.scs&&typeof window.scsActionsHTML==='function') s+=window.scsActionsHTML(m.scs);   // «Показати в Гаманці» / «Увійти для синхронізації» (82-start-core.js)
      // картки, які показала модель інструментом show (12-ai-agent.js) — ті самі жива-картки, лише за рішенням моделі
      if(m.widgets&&!wdSide){
        s+=m.widgets.map(aiWidgetHTML).join('');
        // «Лише текст» на ноутбуці: підказка, як повернути панель справа (лише під останньою відповіддю з картками)
        if(aiWdFull()&&!aiWdOn&&mi===aiChatMsgs.map(x=>x.widgets?1:0).lastIndexOf(1)) s+=`<button type="button" class="aiwd-on-chip" data-aiwd-on="1">⇥ ${(typeof flowLang==='function'&&flowLang()==='en')?'Show widgets on the right':'Показувати віджети справа'}</button>`;
      }
      if(cnt&&m.applied&&mi!==lastOpsIdx) s+=`<span class="ai-done">✓ застосовано (${cnt})</span>`;
      if(cnt&&m.declined) s+=`<span class="ai-done off">відхилено</span>`;
      s+=`</div>`;
      if(m.trace) s+=aiShelfCardsHTML(m.trace, mi===lastTraceIdx);
      // «Показати» (пакет 4): відповідь була текстом, але модель дивилась день/цілі/гаманець — пропонуємо картку, не нав'язуємо
      if(m.trace&&mi===lastTraceIdx) s+=aiShowChipsHTML(m,mi);
      // «↧ В папку» (набір Б, 06.12.2026): відповідь стає записом у папці — через ядро (block.add), зі «Скасувати»
      // 09.12.2026 (пакет 2): лише під змістовною відповіддю; є здогадка — «↧ У «…»» одним тапом і «інша…»
      if(!m.folderPrivate&&!m.scs&&String(pr.text||'').trim().length>=AI_SAVE_MIN) s+=aiSaveRowHTML(m,mi);   // без «↧ В папку» під нашими підказками й квитанціями (82-start-core.js)
      if(cnt&&mi===lastOpsIdx&&!m.declined) s+=aiPlanCardHTML(pr,mi,m);
      return s;
    }).join('')}${aiLogHTML(true)}${aiBusy?'<div id="aiTraceLive">'+aiTraceLiveHTML()+'</div><div class="ai-msg a"><span id="aiStreamTxt">'+aiBusyHTML()+'</span></div>':''}</div>`;
    el.innerHTML=html;
    aiWireBody(el);
    try{ if(typeof window.tdRender==='function') window.tdRender(el.querySelector('.td-flow-host')); }catch(e){ console.error('tdRender',e); }
    aiMountActionCard();
    el.scrollTop=el.scrollHeight;
    try{ if(window.aiuxAfterRender) window.aiuxAfterRender(el); }catch(e){ console.error('aiux',e); }   // «Копіювати», «Зупинити», «Вниз», озвучення (83-ai-chat-ux.js)
  }
  /* ── скіли: слеш-команди зі своїм промптом і СВОЇМ зрізом контексту ── */
  const AI_SKILLS={
    'день':{ico:'cal',t:'Сплануй день',ctx:['day','goals'],q:'Сплануй мій день реалістично з того, що є в контексті',
      sys:'СКІЛ /день: побудуй реальний план на сьогодні. Врахуй поточний час і наявні блоки, 3-5 блоків максимум, один головний. Обовʼязково додай FLOW_OPS.'},
    'тиждень':{ico:'trend',t:'Ретро тижня',ctx:['day','week','goals'],q:'Зроби ретро мого тижня: що працює, що зривається, один висновок',
      sys:'СКІЛ /тиждень: ретроспектива за 7 днів з контексту. Назви патерн зривів (день/тип блоків), одну сильну сторону і ОДНУ конкретну зміну на наступний тиждень.'},
    'розбір':{ico:'scan',t:'Чесний розбір',ctx:['day','week','goals'],q:'Зроби чесний розбір мого стану без лестощів',
      sys:'СКІЛ /розбір: чесний аналіз без пощади і без моралі. Де самообман, де реальний прогрес. Заверши одним питанням, яке людина уникає.'},
    'фінанси':{ico:'cash',t:'Фінанси',ctx:['fin','goals'],q:'Подивись на мої фінанси цього місяця і скажи, що не так і що зробити',
      sys:'СКІЛ /фінанси: аналіз грошей місяця з контексту. Головний витік, стан конвертів відносно цілей, одна конкретна дія з сумою.'},
    'проєкт':{ico:'folder',t:'Новий проєкт',ctx:['goals'],q:'Допоможи оформити новий проєкт: спитай одне-два уточнення, тоді створи папку-проєкт з дедлайном',
      sys:'СКІЛ /проєкт: людина хоче новий проєкт. Якщо ціль/тема ясна з контексту — одразу створи через folders з role:"project" і доречним due; за потреби додай сторінку з першими кроками. Якщо ні — постав одне коротке уточнення і зупинись. Віджетів у папці немає — не обіцяй їх.'}
  };
  function aiSkillFor(q){
    if(q[0]!=='/') return null;
    const w=q.slice(1).split(/\s/)[0].toLowerCase();
    const k=Object.keys(AI_SKILLS).find(x=>x.startsWith(w)&&w);
    return k?{key:k,rest:q.slice(1+w.length).trim()}:null;
  }
  /* ══════════ МЕНТОР ПАПКИ — вхід, смуга, роль (30.11.2026, етап 3, крок 2) ══════════
     Відкривається з папки (36-chats.js). Історія — окрема (11-ai-flow.js: aiMentorEnter/aiMentorExit),
     усе інше — звичайний Флоу: стрім, голос, дії через шторку підтвердження. */
  const AI_MENTOR_ROLES=[
    {t:'Тренер', d:'тіло, сили, звички руху'},
    {t:'Фінансист', d:'гроші, витрати, накопичення'},
    {t:'Наставник у навчанні', d:'навчання, практика, памʼять'},
    {t:'Карʼєрний коуч', d:'робота, проєкти, ріст'},
    {t:'Співрозмовник', d:'вислухати й допомогти розібратись'},
    {t:'Творчий партнер', d:'ідеї, тексти, творчість'}];
  // opt.send — одразу надіслати це питання (вкладка «Наставник» у Гаманці: поле вводу, «Зробити» на кроці)
  async function aiMentorOpen(fk,opt){
    const wallet=fk===AI_WALLET_FK;
    if(!wallet&&(typeof folders!=='object'||!folders[fk])) return false;
    if(document.getElementById('aiScr')) aiClose();
    const ok=await aiMentorEnter(fk);
    if(!ok){ plToast(aiBusy?aiName()+' ще відповідає — за мить':'Хмара ще звіряється — спробуй за мить'); return false; }
    aiChatSheet();
    const q=opt&&typeof opt.send==='string'?opt.send.trim().slice(0,600):'';
    if(q){ setTimeout(()=>{ try{ aiChatSend(q); }catch(e){ console.error('mentorSend',e); } },120); return true; }
    const m=window.aiMentorOf(fk);
    if(!wallet&&m&&!m.role) setTimeout(()=>aiMentorRoleSheet(fk),250);   // перший раз — одразу обрати роль (у Гаманця роль необовʼязкова)
    return true;
  }
  window.aiMentorOpen=aiMentorOpen;
  function aiMentorBarHTML(){
    const fk=aiMentorFk, f=folders[fk]||{}, m=window.aiMentorOf(fk)||{};
    if(fk===AI_WALLET_FK){   // наставник Гаманця: читає гроші, «Аналіз» щоденника не потрібен
      const off=typeof aiSectionOff==='function'&&aiSectionOff('finance');
      return `<div class="ai-mbar"><span class="ai-mbar-t">Наставник · <b>Гаманець</b>${m.role?' · <span data-i18n-skip="1">'+esc(m.role)+'</span>':''}<small class="ai-mbar-r">${off?'Фінанси закрито для ШІ (Ще → AI і приватність)':'Читає: витрати, доходи, конверти, борги, План місяця'}</small></span>`
        +`<span class="ai-mbar-bs"><button class="ai-mbar-b" data-mweek>Підсумок тижня</button><button class="ai-mbar-b" data-mrole>${m.role?'Роль':'Обрати роль'}</button></span></div>`;
    }
    const dg=window.aiMentorDigest?window.aiMentorDigest():{off:false,books:0,rows:[]};
    const reads=dg.off?'щоденник закрито для ШІ':dg.books?('щоденники · '+dg.rows.length+' '+pluralUk(dg.rows.length,'запис','записи','записів')+' за 28 днів'):'щоденника в папці ще нема';
    return `<div class="ai-mbar" data-i18n-skip="1"><span class="ai-mbar-t">Ментор · <b>${esc(f.name||'')}</b>${m.role?' · '+esc(m.role):''}<small class="ai-mbar-r">Читає: ${esc(reads)} + твій загальний контекст</small></span>`
      +`<span class="ai-mbar-bs"><button class="ai-mbar-b" data-mweek>Підсумок тижня</button><button class="ai-mbar-b" data-man>Аналіз</button><button class="ai-mbar-b" data-mrole>${m.role?'Роль':'Обрати роль'}</button></span></div>`;
  }
  function aiMentorEmptyHTML(){
    if(aiMentorFk===AI_WALLET_FK)
      return `<div class="ai-mempty"><p>Я бачу твої витрати, доходи, конверти й борги. Напиши витрату («кава 75») чи спитай, що змінити.</p>`
        +`<div class="ai-mchips"><button data-mq="Куди найбільше йдуть мої гроші цього місяця?">Куди йдуть гроші?</button>`
        +`<button data-mq="Яку одну зміну з грошима мені зробити цього тижня?">Одна зміна на тиждень</button>`
        +`<button data-mq="Як мені швидше закрити борги?">Як закрити борги?</button></div></div>`;
    const f=folders[aiMentorFk]||{};
    return `<div class="ai-mempty"><p>Я бачу записи папки «<span data-i18n-skip="1">${esc(f.name||'')}</span>». Спитай, що змінити, — чи просто розкажи, як справи.</p>`
      +`<div class="ai-mchips"><button data-mq="Що в мене виходить добре останнім часом?">Що виходить добре?</button>`
      +`<button data-mq="Яку одну зміну мені зробити цього тижня?">Одна зміна на тиждень</button>`
      +`<button data-mq="Що мені варто записувати, щоб ти краще бачив картину?">Що записувати?</button></div></div>`;
  }
  function aiMentorBind(el){
    const r=el.querySelector('[data-mrole]'); if(r) r.onclick=()=>aiMentorRoleSheet(aiMentorFk);
    const w=el.querySelector('[data-mweek]'); if(w) w.onclick=()=>aiMentorWeekly();
    const an=el.querySelector('[data-man]'); if(an) an.onclick=()=>{ try{ window.diaAnalysisOpen(aiMentorFk); }catch(e){ console.error('mentorAn',e); } };
    el.querySelectorAll('[data-mq]').forEach(b=>b.onclick=()=>aiChatSend(b.dataset.mq));
  }
  /* «Підсумок тижня» (крок 4): цифри рахуємо тут, без ШІ, з даних «Запис → дані» за 7 днів — і кладемо
     в розмову окремою карткою. Тоді Флоу пише 2–3 речення і одну зміну, спираючись на ці цифри.
     Замало записів із даними — чесно кажемо й ШІ не кличемо. Лише за натисканням людини. */
  function aiMentorWeekStats(){
    const dg=window.aiMentorDigest?window.aiMentorDigest():{off:true};
    if(dg.off) return {off:true};
    const st=window.diaFolderStats?window.diaFolderStats(aiMentorFk,7):null;   // спільний рахунок з екраном «Аналіз» (22-diary.js)
    if(!st) return {off:false, n:0, nd:0};
    const moods=Object.keys(st.moods).sort((a,b)=>st.moods[b]-st.moods[a]);
    return {off:false, n:st.n, nd:st.nd, avg:st.avg,
      up:st.effects.filter(x=>x.d>=0.5).slice(0,2), down:st.effects.filter(x=>x.d<=-0.5).slice(0,2),
      mood:moods[0]&&window.diaMoodLabel?window.diaMoodLabel(moods[0]):''};
  }
  function aiMentorWeekly(){
    if(aiBusy||!aiMentorFk) return;
    // Гаманець: цифри тижня вже є в контексті наставника (wlMentorDigest) — просимо підсумок
    if(aiMentorFk===AI_WALLET_FK){ aiChatSend('Підсумок мого тижня з грошима: що видно з цифр — 2–3 речення і одна конкретна зміна на наступний тиждень.'); return; }
    const f=folders[aiMentorFk]||{}, st=aiMentorWeekStats();
    const n1=x=>x.toFixed(1).replace('.',','), sg=x=>(x>=0?'+':'−')+n1(Math.abs(x));
    let txt;
    if(st.off) txt='Щоденник закрито для ШІ (Ще → AI і приватність), тож підсумок тижня порахувати не можу.';
    else if(st.nd<2) txt='📊 За 7 днів у «'+(f.name||'')+'» '+(st.nd===1?'лише 1 запис':'ще нема записів')+' з енергією й темами — для підсумку замало. Кілька речень щодня — і за тиждень буде картина.';
    else {
      txt='📊 Тиждень у «'+(f.name||'')+'»: '+st.n+' '+pluralUk(st.n,'запис','записи','записів')+', енергія в середньому '+n1(st.avg)+'/10.';
      if(st.up.length) txt+='\nПоруч із вищою енергією: '+st.up.map(x=>x.t+' ('+sg(x.d)+')').join(', ')+'.';
      if(st.down.length) txt+='\nПоруч із нижчою: '+st.down.map(x=>x.t+' ('+sg(x.d)+')').join(', ')+'.';
      if(st.mood) txt+='\nНайчастіший настрій: '+st.mood+'.';
      txt+='\nЦе збіги в записах, а не причини.';
    }
    aiChatMsgs.push({role:'assistant',content:txt});
    aiChatSave(); aiRenderBody();
    // ШІ — лише коли є що осмислювати
    if(!st.off&&st.nd>=2) aiChatSend('Що з цього тижня випливає? 2–3 речення і одна конкретна зміна на наступний тиждень.');
  }

  function aiMentorRoleSheet(fk){
    const m=window.aiMentorOf(fk); if(!m) return;
    let pick=m.role||'';
    const own=pick&&!AI_MENTOR_ROLES.some(r=>r.t===pick);
    chSheet(esc(fk===AI_WALLET_FK?'Наставник Гаманця':'Ментор папки'),
      `<div class="ai-mrole">`
      +AI_MENTOR_ROLES.map(r=>`<button class="ch-sheet-row${pick===r.t?' on':''}" data-mr="${esc(r.t)}" aria-pressed="${pick===r.t}"><span>${esc(r.t)}<small>${esc(r.d)}</small></span></button>`).join('')
      +`<label class="ai-mrole-l" for="aiMrOwn">Своя роль</label><input id="aiMrOwn" class="ai-mrole-in" maxlength="24" placeholder="напр. Кухар-наставник" value="${own?esc(pick):''}">`
      +`<label class="ai-mrole-l" for="aiMrKnow">${fk===AI_WALLET_FK?'Що AI Core варто знати про твої гроші':'Що AI Core варто знати в цій папці'}</label>`
      +`<textarea id="aiMrKnow" class="ai-mrole-in" rows="3" maxlength="600" placeholder="${fk===AI_WALLET_FK?'напр. Відкладаю на ноутбук до березня, кредитку хочу закрити першою':'напр. Готуюсь до напівмарафону у квітні, болить ліве коліно'}">${esc(m.know||'')}</textarea>`
      +`<button class="dds-save" id="aiMrSave">Готово</button></div>`,
      (ov,close)=>{
        ov.querySelectorAll('[data-mr]').forEach(b=>b.onclick=()=>{ pick=b.dataset.mr;
          ov.querySelectorAll('[data-mr]').forEach(x=>{ const on=x.dataset.mr===pick; x.classList.toggle('on',on); x.setAttribute('aria-pressed',String(on)); });
          const o=ov.querySelector('#aiMrOwn'); if(o) o.value=''; });
        ov.querySelector('#aiMrSave').onclick=()=>{
          const ownV=(ov.querySelector('#aiMrOwn').value||'').trim();
          const role=ownV||pick||'Співрозмовник';
          window.aiMentorSetRole(fk, role, (ov.querySelector('#aiMrKnow').value||'').trim());
          close(); aiRenderBody();
          try{ if(window.renderPgLinks) window.renderPgLinks(); }catch(_){}
        };
      });
  }

  /* ── rolling summary: стара історія стискається, а не викидається ── */
  let aiSumBusy=false;
  async function aiMaybeSummarize(){
    if(aiSumBusy||aiChatMsgs.length<28) return;
    if(!aiAllowed()) return;   // фонове стискання: після «Не зараз» не питаємо згоду вдруге
    aiSumBusy=true;
    // для ЯКОЇ історії стискаємо: поки модель думала, людина могла закрити ментора чи відкрити його (рецензія даних 30.11)
    const tgt=aiConvKey(), arrRef=aiChatMsgs;
    try{
      const old=aiChatMsgs.slice(0,aiChatMsgs.length-16).filter(m=>!m.folderPrivate&&!m.err);
      const dlg=old.map(m=>(m.role==='user'?'Я: ':aiName()+': ')+aiStreamText(m.content).slice(0,300)).join('\n');
      const s=await aiCall('Стисни діалог у резюме до 500 символів українською: факти про людину, рішення, домовленості, незакриті теми. Без води, без markdown. Якщо є попереднє резюме — обʼєднай.',
        [{role:'user',content:(aiSum?'ПОПЕРЕДНЄ РЕЗЮМЕ: '+aiSum+'\n\n':'')+'ДІАЛОГ:\n'+dlg}], null, {bg:true});
      // історія вже інша (перемкнулись між загальним і ментором чи її переписали) — резюме відкидаємо, стиснемо наступного разу
      if(s&&aiConvKey()===tgt&&aiChatMsgs===arrRef){ aiSum=s.slice(0,1600); aiChatMsgs=aiChatMsgs.slice(-16); aiChatSave(); }
    }catch(e){ if(!(e&&e.aiOff)) console.error('aiSum',e); }
    aiSumBusy=false;
  }
  /* ДВИГУН І ШКІРА (07.12.2026). aiEngineSend — двигун: історія aiChatMsgs, виклик моделі, розбір,
     шторки, ліміт змін, збереження. Усе, що торкається екрана, двигун робить через `ui` (шкіру):
       beforeSend() — прибрати стару квитанцію, очистити поле, сховати підказки «/»
       render() / head() — перемалювати повідомлення / шапку
       busy(on) — позначити, що Флоу відповідає
       delta() — домалювати потік відповіді
       toTop() — показати лінзу НАГОРІ розмови
     AI_UI_FULL — шкіра великого чату. Мінівікно звірка (flowSpot) отримає свою шкіру, а двигун той самий. */
  const AI_UI_FULL=(function(){
    let scrEl=null;   // той самий екран, що й на старті ходу: клас busy знімаємо саме з нього
    return {
      beforeSend(){
        if(aiActionReceipt) aiActionReceipt.remove();
        aiActionReceipt=null;
        const inp=document.getElementById('aiInput'); if(inp){ inp.value=''; inp.placeholder=aiInputPh(); }
        aiSlashHide();
      },
      render(){ aiRenderBody(); },
      head(){ aiRenderHead(); },
      busy(on){
        if(on){ scrEl=document.getElementById('aiScr'); if(scrEl) scrEl.classList.add('busy'); }
        else if(scrEl){ scrEl.classList.remove('busy'); scrEl=null; }
      },
      delta(){
        const el=document.getElementById('aiStreamTxt');
        if(el){ el.innerHTML=aiBusyHTML(); const b=document.getElementById('aiChatBody'); if(b) b.scrollTop=b.scrollHeight; }
        else aiRenderBody();
      },
      toTop(){ const cb=document.getElementById('aiChatBody'); if(cb) cb.scrollTop=0; }
    };
  })();
  function aiChatSend(q){ return aiEngineSend(q,AI_UI_FULL); }
  async function aiEngineSend(q,ui){
    /* ui.attach===false (мінівікно): вкладень у ньому нема і їх не видно — тож і чужі, прикріплені в
       великому чаті, не підхоплюємо: інакше фото з поля вводу пішло б у модель непомітно */
    const useAtt=ui.attach!==false;
    q=(q||'').trim(); if(!q&&!(useAtt&&aiAttach.length)) return; if(aiBusy) return;
    /* фото прикріпили ще до того, як закрили розділ «Фото»: не шлемо і кажемо
       про це — інакше AI отримав би «прочитай вкладення» без вкладення */
    if(useAtt && aiSectionOff('photos') && aiAttach.some(a=>a.kind==='image')){
      for(let i=aiAttach.length-1;i>=0;i--) if(aiAttach[i].kind==='image') aiAttach.splice(i,1);
      aiAttachRender();
      plToast('🔒 Фото закрито від AI — знімок не надіслано');
      if(!q&&!aiAttach.length) return;
    }
    ui.beforeSend();
    /* коротка команда («покажи мій день», «світла тема») — правилом, без ШІ (71-lenses.js) */
    if(!(useAtt&&aiAttach.length) && typeof window.tdIntent==='function'){
      const hit=window.tdIntent(q);
      if(hit){
        const am={role:'assistant',content:hit.reply}; if(hit.fcard) am.fcard=hit.fcard;   // картка папки — лише в пам'яті сесії
        if(hit.gcard) am.gcard=1;   // картка цілей — так само: у сховище не йде (aiMsgSer її не зберігає)
        if(hit.dcard) am.dcard=1;   // картка дня
        if(hit.wcard) am.wcard=1;   // картка гаманця
        aiChatMsgs.push({role:'user',content:q}, am);
        aiChatSave(); ui.render();
        // лінза відкрилась НАГОРІ розмови — показати її, а не кінець чату
        if(hit.top) ui.toTop();
        try{ window.platform.haptic('light'); }catch(_){}
        return;
      }
    }
    /* «4 євро за каву» — правилом, без мережі й ШІ (82-start-core.js): розбір суми й назви, далі ТА САМА дія
       flowToolFinance зі своєю карткою «Підтвердити / Скасувати». Запис — лише після «Підтвердити». */
    if(!(useAtt&&aiAttach.length) && typeof window.scsIntent==='function'){
      const job=window.scsIntent(q);
      if(job){
        aiChatMsgs.push({role:'user',content:q});
        aiBusy=true; ui.busy(true); ui.render();
        try{ window.platform.haptic('light'); }catch(_){}
        let say='';
        try{ say=await job(); }catch(e){ console.error('scsIntent',e); say={text:'Не вдалося. Нічого не записано.'}; }
        aiBusy=false; ui.busy(false);
        try{ window.scsAfter&&window.scsAfter(say); }catch(_){}   // перший успіх → «перший запуск» закрито ДО перемальовування, тож «Сьогодні» зʼявляється одразу
        const am={role:'assistant',content:say.text}; if(say.scs) am.scs=say.scs;   // scs — лише в памʼяті сесії, aiMsgSer його не зберігає
        aiChatMsgs.push(am);
        aiChatSave(); ui.render(); ui.head();
        return;
      }
    }
    let sk=aiSkillFor(q);
    if(!sk&&q[0]==='/'){ // мій промт через слеш
      const w=q.slice(1).split(/\s/)[0].toLowerCase();
      const cp=aiPrompts.find(p=>w&&p.name.toLowerCase().startsWith(w));
      if(cp){ q=cp.text; }
    }
    const att=useAtt?aiAttach.splice(0,aiAttach.length):[]; if(useAtt) aiAttachRender();
    const shown=(sk?(sk.rest||AI_SKILLS[sk.key].q):q)||'Прочитай вкладення і скажи головне';
    const histShown=att.length?shown+' 📎 '+att.map(a=>a.name||'файл').join(', '):shown;
    aiTurnTs=Date.now();   // усе, що Флоу змінить далі, — «зміни цього ходу» (aiLogHTML)
    aiChatMsgs.push({role:'user',content:histShown});
    aiBusy=true;
    ui.busy(true);
    ui.render();
    try{ window.platform.haptic('light'); }catch(_){}
    const m={role:'assistant',content:'',streaming:true};
    aiChatMsgs.push(m);
    let lastPaint=0, viaAgent=false;
    try{
      const addon=ui.sysAddon?ui.sysAddon():'';   // приписка шкіри: напр. «ти в мінівікні — відповідай коротко»
      let sys=AI_CHAT_SYS+'\n\n'+petPersona();
      if(addon) sys+='\n\n'+addon;
      if(sk) sys+='\n\n'+AI_SKILLS[sk.key].sys;
      sys+='\n\nКОНТЕКСТ:\n'+aiCtx(sk?AI_SKILLS[sk.key].ctx:null);
      const msgs=aiChatMsgs.slice(-13,-1).filter(x=>!x.err).map(x=>({role:x.role==='user'?'user':'assistant',
        content:x.folderPrivate?'[Попередня відповідь містила приватний вміст папки.]':x.content}));
      if(att.length){ // останнє user-повідомлення стає мультимодальним
        const blocks=[];
        att.forEach(a=>{
          // фото, прикріплене до того, як людина закрила розділ «Фото», теж не йде
          if(a.kind==='image'){ if(!aiSectionOff('photos')) blocks.push({type:'image',source:{type:'base64',media_type:a.media,data:a.data}}); }
          else if(a.kind==='pdf') blocks.push({type:'document',source:{type:'base64',media_type:'application/pdf',data:a.data}});
          else if(a.kind==='text') blocks.push({type:'text',text:'ФАЙЛ «'+(a.name||'txt')+'»:\n'+a.text});
        });
        blocks.push({type:'text',text:shown});
        msgs[msgs.length-1]={role:'user',content:blocks};
      }
      const onDelta=full=>{
        m.content=full;
        const now=Date.now(); if(now-lastPaint<90) return; lastPaint=now;
        ui.delta();
      };
      let txt, usedW=0;
      viaAgent=aiAgentOn();
      if(viaAgent){
        // стабільний шар (кешується) окремо від динамічного (персона+контекст)
        let sysStable, sysDyn;
        /* @dev-only:start replace="if(false){} else {" */
        if(aiDevOn()){
          sysStable=aiDevSys();
          sysDyn=aiDevCtx();
        } else {
        /* @dev-only:end */
          sysStable=AI_CORE_SYS+AI_AGENT_ADDON;   // без мертвого FLOW_OPS/FLOW_MEM (AI-5)
          sysDyn=petPersona();
          if(addon) sysDyn+='\n\n'+addon;
          if(sk) sysDyn+='\n\n'+AI_SKILLS[sk.key].sys;
          sysDyn+='\n\nКОНТЕКСТ:\n'+aiCtx(sk?AI_SKILLS[sk.key].ctx:null);
        }
        txt=await aiAgentTurn(sysStable,sysDyn,msgs,shown,onDelta,()=>{m.folderPrivate=true;});
        usedW=aiTurnWrites;
        const tr=aiTraceFinish(); if(tr) m.trace=tr;
        if(aiTurnShows.length) m.widgets=aiTurnShows.slice();   // картки show — у памʼяті сесії, у сховище не йдуть
      } else {
        txt=await aiCall(sys,msgs,onDelta);
      }
      m.content=m.folderPrivate?(aiStreamText(txt)||'…'):(txt||'…'); delete m.streaming;
      const pr=aiParseBlocks(m.content);
      // факти в памʼять — лише через шторку і в залишок ліміту змін цього повідомлення (SEC-5)
      if(!m.folderPrivate&&pr.mem.length) usedW+=await aiMemGate(pr.mem,AI_WRITE_LIMIT-usedW);
      if(!m.folderPrivate) aiSpeak(pr.text);
      /* «Авто» довіряє додаванню, але не знищенню: перенос/закриття/видалення наявного —
         через шторку і в залишок ліміту цього повідомлення (AI-3). Скасувала — пакет відхилено. */
      if(!m.folderPrivate&&aiAuto&&aiOpsCount(pr)){
        const g=await aiGateOps(pr,{room:AI_WRITE_LIMIT-usedW});
        // позначка ДО aiCommit: його aiChatSave одразу збереже її разом із пакетом
        if(g.pr){ m.applied=true; if(aiOpsCount(g.pr)) aiCommit(g.pr); } else m.declined=true;
        if(g.notes.length) try{ plToast('⚠️ '+g.notes[0]+(g.notes.length>1?' (+'+(g.notes.length-1)+')':'')); }catch(_){}
      }
    }catch(e){
      const partialTxt=m.content;   // що встигло прийти до «Зупинити» (83-ai-chat-ux.js)
      // обірваний хід не має лишати живу картку; компактний слід — у повідомлення, як і в удалому ході
      try{ const tr=aiTraceFinish(); if(tr) m.trace=tr; }catch(_){}
      if(!(e&&(e.aiOff||e.stopped))) console.error('aiChat',e);   // відмова від AI — не помилка
      /* Текст бачить людина, не розробник: aiHumanError (11-ai-flow.js) — без «HTTP 529» і
         «Перевір URL AI-проксі». Обрив звʼязку — і «офлайн», і «Wi-Fi без інтернету» (BUGS-5). */
      const off = aiNetDown(e);
      /* «Не зараз» чи AI вимкнено — вибір людини, не поломка. Стоїть ПЕРЕД
         перевіркою мережі: запит і не йшов, тож «немає зв’язку» було б неправдою.
         Вкладення повертаємо в рядок вводу — погодиться, і не треба чіпляти знову. */
      if(e && e.aiOff && att.length){
        att.forEach(a=>{ if(!(a.kind==='image'&&aiSectionOff('photos'))) aiAttach.push(a); });
        try{ aiAttachRender(); }catch(_){}
      }
      /* Обрив ПІСЛЯ змін (хоп 0 записав, хоп 1 завис): «спробуй ще раз» тут шкідливе — повтор
         запише витрату чи блок удруге. Кажемо, що вже збережено, і просимо не повторювати цілком. */
      const done = (viaAgent && !(e&&e.aiOff)) ? aiTurnDone.slice(0,6) : [];
      m.content = (e && e.aiOff) ? e.message
        : done.length
        ? '⚠️ Відповідь обірвалась'+(e&&e.timeout?' (зависла)':off?' (немає зв’язку)':'')+', але дещо я вже встиг зробити:\n'
          +done.map(x=>'• '+x).join('\n')
          +'\n\nЦе вже збережено. Не повторюй запит цілком — вийде дубль. Попроси лише те, чого тут нема.'
        : aiHumanError(e);
      if(!(e&&e.aiOff)){ m.err=(e&&e.auth)?'auth':1; m.content=String(m.content).replace(/^(⚠️|📡)\s*/,''); }   // помилка: свій вигляд, «Повторити», і в модель не йде
      delete m.streaming;
      if(e&&e.stopped){ delete m.err; m.content=(String(partialTxt||'').replace(/\s+$/,'')+'\n\n'+(window.aiuxStopNote?window.aiuxStopNote():'⏹')).trim(); }   // «Зупинити»: лишаємо отримане, без «помилки»
    }finally{
      // що б не сталось (зависання, шторка, виняток) — чат знову приймає повідомлення (AI-8)
      aiBusy=false;
      ui.busy(false);
    }
    aiChatSave(); ui.head(); ui.render();
    aiMaybeSummarize();
    aiNavRun();   // перехід, який замовили open чи diary, — вже ПІСЛЯ відповіді
  }
  /* ── голос у полі Спарка (09.12.2026, рішення Ярослава — варіант А) ──
     Диктовка через спільний модуль Voice (14a-voice.js): слова зʼявляються в полі, поки людина
     говорить; ✓ (та сама кнопка мікрофона) — кінець, ✕ — скасувати. Текст НЕ відправляється сам:
     людина бачить, виправляє і надсилає. Раніше: запис наосліп → 1,7 с тиші → Whisper → одразу в чат. */
  let aiDict=null, aiDictBase='';
  /* 09.12.2026 (капсула, макет екран 9): під час запису над полем — спільна капсула Voice.capsule
     (крапка · таймер · смужки · ✕ · ✓), поле показує живий текст, «＋» і мікрофон сховані. */
  function aiMicUI(st){
    const b=document.getElementById('aiMic'), row=b&&b.closest('.ai-in'), inp=document.getElementById('aiInput');
    if(!b||!row) return;
    const on=st==='listen'||st==='refine';
    row.classList.toggle('ai-dict-cap',on);
    if(inp){ inp.readOnly=on; if(on&&!inp.value) inp.placeholder='Говори…'; }
  }
  function aiMicToggle(){
    aiSpeakStop();
    if(aiDict){ aiDict.stop(); return; }
    if(!window.Voice||!window.Voice.capsule){ plToast('🎙 Мікрофон недоступний у цьому середовищі'); return; }
    const inp=document.getElementById('aiInput'), row=inp&&inp.closest('.ai-in'), dock=row&&row.parentElement;
    if(!dock) return;
    aiDictBase=inp?String(inp.value||'').trim():'';
    const put=t=>{ const i=document.getElementById('aiInput'); if(!i) return;
      i.value=(aiDictBase&&t?aiDictBase+' ':aiDictBase)+t;
      try{ i.scrollLeft=i.scrollWidth; }catch(_){} };
    const end=()=>{ aiDict=null; aiMicUI('idle');
      const i=document.getElementById('aiInput'); if(!i) return null;   // чат уже закрили
      i.placeholder=aiInputPh(); return i; };
    // без згоди на AI голос не йде ні до Apple/Google (живий розпізнавач), ні до Whisper:
    // живий шлях вимкнено, а запис піде через aiFetch — там і спитає згоду (рецензія 09.12)
    const liveOk=typeof window.aiAllowed==='function'&&window.aiAllowed();   // живий текст — лише коли згода точно є
    aiMicUI('listen');
    aiDict=window.Voice.capsule({
      mount:dock, before:row, live:liveOk,
      onText:put,
      onError:msg=>{ try{ plToast(msg); }catch(_){} },
      onCancel:()=>{ const i=end(); if(i) i.value=aiDictBase; },
      onDone:t=>{ const i=end(); if(!i) return;
        if(t) put(t);
        try{ i.focus({preventScroll:true}); const n=i.value.length; i.setSelectionRange(n,n); }catch(_){} }
    });
    if(!aiDict){ aiMicUI('idle'); }
  }
  /* ══════════ «РОЗМОВА ГОЛОСОМ» (09.12.2026, план Спарка, макет V9RuEHuxtar5487iUxZra7 екран 7) ══════════
     Екран поверх чату: слухаю → думаю → говорю → знову слухаю.
     Слухає спільна диктовка Voice (14a-voice.js); кінець фрази — 1,3 с без нових слів від розпізнавача
     (на Mac, де живого тексту нема, — кнопка ✓). Питання йде звичайним aiChatSend, тож розмова лягає
     в поточний чат, а шторки «Питати» й згода на AI діють як завжди. Відповідь читає той самий голос,
     що й кнопка «Озвучувати» (speechSynthesis → ElevenLabs через 42-voice-island.js), а коли договорив —
     знову слухаємо. «Перебити» — тиша й одразу слухати; «Мікрофон» — пауза; «Завершити» — назад у чат.
     Нічого нового не зберігає: усе в чаті, як звичайні повідомлення. */
  let aiTalk=null;
  const AI_TALK_IDLE=1300;
  const AI_TALK_HANDS_FREE=3;   // стільки ходів поспіль без дотику — далі пауза: телевізор поруч не говоритиме з моделлю сам (рецензія 09.12)
  function aiTalkT(uk,en){ try{ return (typeof flowLang==='function'&&flowLang()==='en')?en:uk; }catch(_){ return uk; } }
  function aiTalkSpeakText(content){
    return aiStreamText(content).replace(/```[\s\S]*?```/g,' ').replace(/\[([^\]\n]{1,200})\]\((\S{1,500}?)\)/g,'$1')
      .replace(/[*_`]+/g,'').replace(/[#>|]+/g,' ').replace(/https?:\/\/\S+/g,' ').replace(/\s+/g,' ').replace(/\s+([,.!?:;])/g,'$1').trim().slice(0,700);
  }
  function aiTalkPaint(){
    const t=aiTalk; if(!t||!t.el) return;
    const st={listen:aiTalkT('Слухаю','Listening'), think:aiTalkT('Думаю','Thinking'), speak:aiTalkT('Говорю','Speaking'), pause:aiTalkT('Пауза','Paused')}[t.state]||'';
    t.el.dataset.st=t.state;
    t.el.querySelector('[data-tk-st]').textContent=st;
    const cap=t.el.querySelector('[data-tk-cap]');
    cap.textContent=t.state==='listen'?(t.heard||aiTalkT('Говори — я слухаю…','Go ahead — I’m listening…'))
      :t.state==='think'?aiTalkT('Секунду…','One moment…')
      :t.state==='pause'?(t.rest?aiTalkT('Я на паузі після кількох відповідей поспіль. Натисни 🎙, щоб говорити далі.','Paused after a few answers in a row. Tap 🎙 to keep talking.'):aiTalkT('Мікрофон на паузі. Натисни 🎙, щоб продовжити.','Mic paused. Tap 🎙 to continue.'))
      :(t.reply||'');
    const you=t.el.querySelector('[data-tk-you]');
    you.hidden=!t.said; you.querySelector('span').textContent=t.said?'«'+t.said+'»':'';
    const mic=t.el.querySelector('[data-tk-mic]');
    mic.setAttribute('aria-pressed',String(t.state==='pause'));
    mic.setAttribute('aria-label',t.state==='pause'?aiTalkT('Увімкнути мікрофон','Turn mic on'):aiTalkT('Пауза мікрофона','Pause mic'));
    const go=t.el.querySelector('[data-tk-go]');
    go.hidden=!(t.state==='listen'&&!t.live);   // без живого тексту (Mac) кінець фрази — кнопкою
  }
  function aiTalkListen(){
    const t=aiTalk; if(!t||!t.el) return;
    try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(_){}
    if(t.dict){ try{ t.dict.cancel(); }catch(_){} t.dict=null; }
    if(!window.Voice){ plToast(aiTalkT('🎙 Мікрофон недоступний тут','🎙 Microphone is not available here')); aiTalkClose(); return; }
    t.state='listen'; t.heard=''; aiTalkPaint();
    let idle=null;
    const liveOk=!(typeof window.aiAllowed==='function'&&!window.aiAllowed());
    t.dict=window.Voice.dictate({
      live:liveOk,
      onText:txt=>{ if(aiTalk!==t) return; t.heard=txt; aiTalkPaint();
        clearTimeout(idle); if(txt) idle=setTimeout(()=>{ if(aiTalk===t&&t.dict) t.dict.stop(); },AI_TALK_IDLE); },
      onState:s=>{ if(aiTalk!==t) return; if(s==='refine'){ t.state='think'; aiTalkPaint(); } },
      onError:msg=>{ try{ plToast(msg); }catch(_){} },
      onDone:txt=>{ clearTimeout(idle); if(aiTalk!==t) return; t.dict=null;
        if(t.state==='pause') return;
        if(!txt){ t.state='pause'; aiTalkPaint(); return; }   // не розчув — пауза, а не нескінченне слухання
        aiTalkAsk(txt); }
    });
    t.live=!!(t.dict&&t.dict.live); aiTalkPaint();
  }
  async function aiTalkAsk(txt){
    const t=aiTalk; if(!t) return;
    if(aiBusy){ plToast(i18n.t('acm.wait',{name:aiName()})); t.state='pause'; aiTalkPaint(); return; }
    t.said=txt; t.state='think'; t.reply=''; t.hands++; const turn=++t.turn; aiTalkPaint();
    const before=aiChatMsgs.length;
    // «Обери дії» (режим «Питати») малюється в чаті під цим екраном — поки чекає рішення, ховаємо розмову (рецензія 09.12)
    const peek=setInterval(()=>{ if(aiTalk!==t||!t.el) return clearInterval(peek); t.el.hidden=!!(typeof aiActionReview!=='undefined'&&aiActionReview); },300);
    try{ await aiChatSend(txt); }catch(err){ console.error('aiTalk send',err); }
    clearInterval(peek); if(t.el) t.el.hidden=false;
    if(aiTalk!==t) return;   // поки думав — розмову завершили
    let m=null; for(let i=aiChatMsgs.length-1;i>=before;i--){ const x=aiChatMsgs[i]; if(x&&x.role==='assistant'&&!x.streaming){ m=x; break; } }
    const say=m&&!m.folderPrivate?aiTalkSpeakText(m.content):'';
    if(!say){ t.state='pause'; aiTalkPaint(); return; }
    t.reply=say; t.state='speak'; aiTalkPaint();
    aiTalkSay(say,()=>{ if(aiTalk!==t||t.turn!==turn||t.state!=='speak') return;   // старий таймер чи вже інша відповідь — не чіпаємо
      if(t.hands>=AI_TALK_HANDS_FREE){ t.state='pause'; t.rest=true; aiTalkPaint(); return; }
      aiTalkListen(); });
  }
  function aiTalkSay(text,done){
    let fired=false; const fin=()=>{ if(fired) return; fired=true; done(); };
    try{
      if(!('speechSynthesis' in window)){ setTimeout(fin,1500); return; }
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text);
      u.lang=aiTalkT('uk-UA','en-US'); u.rate=1.04;
      u.onend=fin; u.onerror=fin;
      speechSynthesis.speak(u);
      // запасний таймер: якщо жоден голос так і не скаже «кінець» — не зависаємо (≈ 14 символів на секунду)
      setTimeout(fin, 4000+Math.round(text.length/14*1000));
    }catch(err){ console.error('aiTalkSay',err); fin(); }
  }
  function aiTalkClose(){
    const t=aiTalk; if(!t) return; aiTalk=null;
    if(t.dict){ try{ t.dict.cancel(); }catch(_){} }
    try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(_){}
    if(t.el) t.el.remove();
    document.removeEventListener('visibilitychange',t.onVis);
    try{ aiRenderBody(); }catch(_){}
  }
  function aiTalkOpen(){
    const scr=document.getElementById('aiScr'); if(!scr) return;
    if(aiTalk) return;
    if(aiDict){ try{ aiDict.cancel(); }catch(_){} }
    const el=document.createElement('section'); el.className='ai-talk'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
    el.setAttribute('aria-label',aiTalkT('Розмова голосом','Voice conversation'));
    const I=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    el.innerHTML=`<div class="tk-head">
        <button type="button" class="tk-back" data-tk-x aria-label="${aiTalkT('Назад до чату','Back to chat')}">${I('<path d="M15 5l-7 7 7 7"/>')}</button>
        <div class="tk-ttl"><b>${aiTalkT('Розмова','Talk')} · ${esc(FLOW_PETS[petCur()].name)}</b><small>${esc(aiConvTitle())}</small></div>
      </div>
      <div class="tk-mid">
        <span class="tk-st" data-tk-st aria-live="polite"></span>
        <div class="tk-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <p class="tk-cap" data-tk-cap aria-live="polite"></p>
        <div class="tk-you" data-tk-you hidden><small>${aiTalkT('ТВОЇ СЛОВА','YOUR WORDS')}</small><span></span></div>
      </div>
      <div class="tk-foot">
        <button type="button" class="tk-go" data-tk-go hidden>${I('<path d="M5 12l5 5 9-10"/>')}<span>${aiTalkT('Готово','Done')}</span></button>
        <div class="tk-btns">
          <button type="button" class="tk-b" data-tk-mic aria-pressed="false">${I('<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>')}<small>${aiTalkT('мікрофон','mic')}</small></button>
          <button type="button" class="tk-b tk-main" data-tk-cut aria-label="${aiTalkT('Перебити й говорити','Interrupt and speak')}">${I('<rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/>')}<small>${aiTalkT('перебити','interrupt')}</small></button>
          <button type="button" class="tk-b tk-end" data-tk-x2 aria-label="${aiTalkT('Завершити розмову','End conversation')}">${I('<path d="M6 6l12 12M18 6L6 18"/>')}<small>${aiTalkT('завершити','end')}</small></button>
        </div>
      </div>`;
    scr.appendChild(el);
    aiTalk={el, state:'listen', heard:'', said:'', reply:'', dict:null, live:true, hands:0, turn:0, rest:false,
      onVis:()=>{ if(document.hidden) aiTalkClose(); }};   // згорнули застосунок — розмову завершуємо, мікрофон не лишаємо
    document.addEventListener('visibilitychange',aiTalk.onVis);
    el.querySelector('[data-tk-x]').onclick=aiTalkClose;
    el.querySelector('[data-tk-x2]').onclick=aiTalkClose;
    const touched=()=>{ if(aiTalk){ aiTalk.hands=0; aiTalk.rest=false; } };   // людина поруч — знову можна кілька ходів без рук
    el.querySelector('[data-tk-cut]').onclick=()=>{ if(!aiTalk) return; if(aiTalk.state==='think') return; touched(); aiTalkListen(); };
    el.querySelector('[data-tk-go]').onclick=()=>{ touched(); if(aiTalk&&aiTalk.dict) aiTalk.dict.stop(); };
    el.querySelector('[data-tk-mic]').onclick=()=>{ const t=aiTalk; if(!t) return; touched();
      if(t.state==='pause'){ aiTalkListen(); return; }
      if(t.state==='listen'){ t.state='pause'; if(t.dict){ try{ t.dict.cancel(); }catch(_){} t.dict=null; } aiTalkPaint(); } };
    aiTalkListen();
    try{ el.querySelector('[data-tk-cut]').focus({preventScroll:true}); }catch(_){}
  }
  try{ window.aiTalkOpen=aiTalkOpen; }catch(_){}
  // спільний розпізнавач: blob → текст (base64 JSON у воркер)
  try{ window.__flowTranscribe=aiTranscribeBlob; }catch(_){}
  // o.quiet — без підказок (тихе уточнення після живої диктовки); o.lang — 'uk' | 'en'
  async function aiTranscribeBlob(blob,o){
    o=o||{}; const say=m=>{ if(!o.quiet) plToast(m); };
    try{
      say('⏳ Розпізнаю…');
      const url=aiEndpoint().replace(/\/+$/,'')+'/transcribe';
      const b64=await new Promise((res,rej)=>{
        const r=new FileReader();
        r.onload=()=>{ const s=String(r.result); res(s.slice(s.indexOf(',')+1)); };
        r.onerror=()=>rej(new Error('read'));
        r.readAsDataURL(blob);
      });
      const res=await aiFetch(url,{method:'POST',headers:{'content-type':'application/json'},
        body:JSON.stringify({audio_b64:b64, mime:blob.type||'', lang:o.lang==='en'?'en':'uk'})});
      let j={}; try{ j=await res.json(); }catch(_){}
      if(!res.ok){ say('⚠️ Розпізнавання: '+((j&&j.error)||('HTTP '+res.status))+' — онови воркер'); return ''; }
      const t=(j&&j.text||'').trim();
      if(!t){ say('🎙 Не розчув — скажи чіткіше і трохи довше'); return ''; }
      return t;
    }catch(e){
      if(!(e&&e.aiOff)) console.error('aiTranscribeBlob',e);
      say(e&&e.aiOff ? e.message : '⚠️ Транскрипція не вдалась: '+String(e.message||e));
      return '';
    }
  }
  async function aiTranscribe(blob){
    const t=await aiTranscribeBlob(blob);
    if(t){ const inp=document.getElementById('aiInput'); if(inp) inp.value=''; aiChatSend('🎙 '+t); }
  }
  window.aiChatSheet=aiChatSheet;

  function plStreak(){
    const p=plData();
    const hasDone=ds=>Array.isArray(p.blocksByDay[ds])&&p.blocksByDay[ds].some(b=>b.done);
    let n=hasDone(plTodayStr())?1:0;
    for(let i=1;i<=365;i++){ const d=new Date(); d.setDate(d.getDate()-i);
      if(hasDone(ymdLocal(d))) n++; else break; }
    return n;
  }
  /* ── хіро-картка Огляду: тиждень присутності ──
     Було «Прогрес місяця — 10%»: частка днів місяця, що вже минули, коли був
     запис у Щоденнику або дотик до Карти бажань. Напис нічого не пояснював, а
     знаменник ріс щодня — тож число саме повзло вниз за кожен пропуск, і
     щопершого числа обнулялось. Рішення Ярослава 25.09.2026: показувати
     поточний тиждень — «скільки з семи» і сім крапок Пн→Нд, де видно і
     пропуски, і що вихідні ще попереду.

     Правило дня — dayInMotion() з 41-journal.js, спільне з серією Журналу.
     12.10.2026 (план за «тестовим місяцем», погоджено Ярославом) до Щоденника
     й Карти бажань додано закриту справу дня: інакше місяць роботи в Журналі
     виглядав тут як «за місяць поки жодного дня». */
  function heroWeekDays(){
    const labels=i18n.weekdays('short');   // Пн…Нд / Mon…Sun — за мовою
    const today=new Date(); today.setHours(0,0,0,0);
    // понеділок цього тижня: у JS неділя = 0, тому зсуваємо на (day+6)%7
    const monday=new Date(today); monday.setDate(today.getDate()-((today.getDay()+6)%7));
    const out=[]; let filled=0;
    for(let i=0;i<7;i++){
      const d=new Date(monday); d.setDate(monday.getDate()+i);
      const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      // майбутній день «у русі» не буває: справу можна закрити наперед у Планері, але тиждень рахує лише прожите
      const on=+d<=+today&&dayInMotion(ds); if(on) filled++;
      out.push({ l:labels[i], on, future:+d>+today, today:+d===+today });
    }
    return { days:out, filled };
  }
  /* Місяць — другий, тихіший показник під тижнем. Рахує те саме правило дня,
     але по днях місяця, що вже минули: 8 днів із 25 = 32%. */
  function heroMonthDays(){
    const now=new Date(), y=now.getFullYear(), m=now.getMonth(), total=now.getDate();
    let filled=0;
    for(let d=1; d<=total; d++){
      const ds=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
      if(dayInMotion(ds)) filled++;
    }
    return { pct: total?Math.round(filled/total*100):0, filled, total };
  }
  function renderHeroStreak(){
    try{
      const bigEl=document.getElementById('heroPctBig');
      const labEl=document.getElementById('heroLab');
      const weekEl=document.getElementById('heroWeek');
      const hintEl=document.getElementById('heroPctHint');
      const barEl=document.getElementById('heroBarFill');
      if(!bigEl) return;
      const w=heroWeekDays();
      bigEl.innerHTML=Math.round(w.filled/7*100)+'<small>%</small>';
      /* «3 з 7» тут не годиться: підпис іде у ВЕРХНЬОМУ регістрі, а там
         українське «з» не відрізнити від цифри 3 — виходило «3 З 7». */
      if(labEl) labEl.innerHTML=i18n.t('home.weekLabel',{n:w.filled+'/7'});
      if(weekEl) weekEl.innerHTML=w.days.map(d=>
        '<i class="'+(d.on?'on':'')+(d.future?' fut':'')+(d.today?' now':'')+'">'
        +'<span>'+d.l+'</span><b></b></i>').join('');
      const m=heroMonthDays();
      if(hintEl) hintEl.innerHTML = m.filled===0
        ? i18n.t('home.monthNone')
        : i18n.tp('home.monthDays', m.filled, {pct:m.pct, total:m.total});
      if(barEl) barEl.style.width=m.pct+'%';
    }catch(_){}
  }
  i18n.onChange(()=>renderHeroStreak());   // мову змінили — підписи тижня й місяця перемальовуємо
  // ═══ Віджети плану в папці (📅 день / 🗓 місяць) ═══
  // блоки дня для читання: збережені + повторювані без мутації сховища
  function plBlocksDisplay(ds){
    const p=plData();
    const saved=Array.isArray(p.blocksByDay[ds])?p.blocksByDay[ds]:[];
    const skip=p.recurSkip[ds]||[];
    const extra=[];
    p.recurring.forEach(tpl=>{
      if(skip.includes(tpl.id)) return;
      if(!plRecurMatchesDay(tpl,ds)) return;
      if(saved.some(b=>b.fromRecur===tpl.id)) return;
      extra.push({id:'disp_'+tpl.id, h:tpl.h, endH:tpl.endH, t:tpl.t, c:tpl.c, link:tpl.link, tag:tpl.tag, folder:tpl.folder||'', fromRecur:tpl.id, done:false});
    });
    return saved.concat(extra);
  }
  // виконання блоку з контексту папки (завжди сьогодні)
  function plFolderComplete(id){
    const p=plData(); const old=p.selDate;
    p.selDate=plTodayStr();
    try{ plCompleteBlock(id); } finally { p.selDate=old; saveGoals(); }
  }
  const DOW_UA=i18n.live([],()=>i18n.dows('short',{sunFirst:true}));   // за мовою, переписується при зміні мови
  function plRuleDowsLabel(tpl){
    const r=tpl.repeat||{};
    if(r.type==='daily') return 'щодня';
    if(r.type==='weekdays') return 'будні';
    if(r.type==='weekly') return 'щотижня · '+DOW_UA[new Date(tpl.startDate+'T12:00:00').getDay()];
    if(r.type==='custom') return (r.dows||[]).slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map(d=>DOW_UA[d]).join('·');
    return '';
  }
  // «＋ точка» папки: шторка нового блоку Планера на сьогодні з міткою папки (шторка «План на день» і віджет «Час папки»)
  function plFolderAddBlock(key){
    if(!key||!folders[key]) return;
    const p=plData(); p.selDate=plTodayStr(); saveGoals();
    plBlockSheet(null, null, {folder:key});
  }
  // ── шторка «План на день» у папці ──
  function plFolderDaySheet(key){
    const f=folders[key]; if(!f) return;
    const p=plData();
    if(!p.fdayAll || typeof p.fdayAll!=='object') p.fdayAll={};
    const ov=document.createElement('div'); ov.className='pl-sheet-ov';
    ov.innerHTML=`<div class="pl-sheet"><div class="pl-sheet-grab"></div><div id="fpsBody"></div></div>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();
    ov.addEventListener('click',(e)=>{ if(e.target===ov) close(); });
    function paint(){
      const td=plTodayStr();
      const showAll=!!p.fdayAll[key];
      const all=plBlocksFor(td).slice().sort((a,b)=>a.h-b.h);
      // свої — з міткою папки або справи місії цієї папки (inFolderBlock, 54-links.js); ритм нижче — лише власний папки
      const rows=all.filter(b=>showAll||inFolderBlock(b,key)).map(b=>{
        const mine=inFolderBlock(b,key);
        const cc=mine?safeColor(f.c,'#c77dff'):'var(--muted)';   // колір папки — з даних, у style
        return `<div class="fps-row ${b.done?'done':''} ${mine?'':'dim'}">
          <span class="fps-tm">${plHM(b.h)}</span>
          <div class="fps-tx"><b>${esc(b.t)}</b><span>${plHM(b.h)}–${plHM(Math.min(plBlockEnd(b),24))}${b.fromRecur?' · 🔁':''}</span></div>
          ${mine?`<button class="fps-ck" data-fpsck="${b.id}" style="color:${cc}">${b.done?'✓':''}</button>`:''}</div>`;
      }).join('')||`<div class="fps-empty">Сьогодні точок ${showAll?'':'проєкту '}нема. Додай першу ↓</div>`;
      const rules=p.recurring.filter(t=>t.folder===key);
      const rulesHtml=rules.length?rules.map(t=>`<div class="fps-rule ${t.active===false?'off':''}">
        <b>${plRuleDowsLabel(t)}</b><span>${plHM(t.h)}–${plHM(Math.min(t.endH,24))} · ${esc(t.t)}</span>
        <button class="fps-ract" data-fpsract="${t.id}">${t.active===false?'▶':'⏸'}</button>
        <button class="fps-rdel" data-fpsrdel="${t.id}">✕</button></div>`).join('')
        :`<div class="fps-empty">Нема ритму. Створи точку з повтором (напр. Вт·Чт 19:00) — і вона сама з'являтиметься щотижня.</div>`;
      ov.querySelector('#fpsBody').innerHTML=`
        <div class="pl-sheet-h">${esc(f.emoji||'📁')} ${esc(f.name)} · сьогодні</div>
        <div class="fps-toggle">
          <button class="${showAll?'':'on'}" data-fpsall="0">Тільки проєкт</button>
          <button class="${showAll?'on':''}" data-fpsall="1">Весь день</button>
        </div>
        ${rows}
        <button class="fps-add" data-fpsadd>＋ Точка проєкту (разова або з повтором)</button>
        <label class="pl-sheet-l" style="margin-top:14px">🔁 Ритм проєкту</label>
        ${rulesHtml}`;
      // bind
      ov.querySelectorAll('[data-fpsall]').forEach(b=>b.onclick=()=>{ p.fdayAll[key]=b.dataset.fpsall==='1'; saveGoals(); paint(); });
      ov.querySelectorAll('[data-fpsck]').forEach(b=>b.onclick=()=>{ plFolderComplete(b.dataset.fpsck); paint(); });
      ov.querySelectorAll('[data-fpsract]').forEach(b=>b.onclick=()=>{
        const t=p.recurring.find(x=>x.id===b.dataset.fpsract); if(t){ t.active=t.active===false?true:false; saveGoals(); paint(); } });
      ov.querySelectorAll('[data-fpsrdel]').forEach(b=>b.onclick=()=>{
        confirmSheet({title:'Видалити правило ритму?', sub:'Нові точки перестануть з\'являтись. Уже створені дні залишаться.', okLabel:'Видалити', onOk:()=>{
          const i=p.recurring.findIndex(x=>x.id===b.dataset.fpsrdel);
          if(i>=0) p.recurring.splice(i,1);
          saveGoals(); paint();
        }});
      });
      { const ad=ov.querySelector('[data-fpsadd]'); if(ad) ad.onclick=()=>{ close(); plFolderAddBlock(key); }; }
    }
    paint();
  }
  // ── шторка «План на місяць» у папці ──
  function plFolderMonthSheet(key){
    const f=folders[key]; if(!f) return;
    const p=plData();
    let ym=plTodayStr().slice(0,7);
    const ov=document.createElement('div'); ov.className='pl-sheet-ov';
    ov.innerHTML=`<div class="pl-sheet"><div class="pl-sheet-grab"></div><div id="fpmBody"></div></div>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();
    ov.addEventListener('click',(e)=>{ if(e.target===ov) close(); });
    function shift(d){ let [y,m]=ym.split('-').map(Number); m+=d; while(m<1){m+=12;y--;} while(m>12){m-=12;y++;} ym=y+'-'+String(m).padStart(2,'0'); }
    function paint(){
      const td=plTodayStr();
      const [y,m]=ym.split('-').map(Number);
      const weeks=plMonthWeeks(ym);
      let n=0, hrs=0;
      const byDs={};
      weeks.flat().filter(Boolean).forEach(ds=>{
        const bs=plBlocksDisplay(ds).filter(b=>b.folder===key);
        if(bs.length){ byDs[ds]=bs; bs.forEach(b=>{ n++; hrs+=Math.max(0,plBlockEnd(b)-b.h); }); }
      });
      const grid=weeks.map(w=>w.map(ds=>{
        if(!ds) return '<div></div>';
        const d=+ds.slice(8);
        return `<div class="fpm-dd ${byDs[ds]?'dot':''} ${ds===td?'today':''}" data-fpmday="${ds}" style="--fc:${safeColor(f.c,'#c77dff')}">${d}</div>`;
      }).join('')).join('');
      // найближчі точки: від сьогодні, до 10 шт, у межах 45 днів
      const up=[];
      for(let i=0;i<45 && up.length<10;i++){
        const dt=new Date(); dt.setDate(dt.getDate()+i);
        const ds=ymdLocal(dt);
        plBlocksDisplay(ds).filter(b=>b.folder===key && !b.done).sort((a,b)=>a.h-b.h).forEach(b=>{
          if(up.length<10) up.push({ds,b});
        });
      }
      const upHtml=up.length?up.map(({ds,b})=>{
        const d=new Date(ds+'T12:00:00');
        const dl=ds===td?'Сьогодні':DOW_UA[d.getDay()]+' '+d.getDate();
        return `<div class="fps-row" style="cursor:pointer" data-fpmgo="${ds}">
          <span class="fps-tm">${dl}</span>
          <div class="fps-tx"><b>${esc(b.t)}</b><span>${plHM(b.h)}–${plHM(Math.min(plBlockEnd(b),24))}${b.fromRecur?' · 🔁':''}</span></div></div>`;
      }).join(''):`<div class="fps-empty">Найближчих точок нема</div>`;
      ov.querySelector('#fpmBody').innerHTML=`
        <div class="pl-sheet-h">${esc(f.emoji||'📁')} ${esc(f.name)} · ${PL_MONTH_NAMES[m-1]} ${y}</div>
        <div class="fpm-sub">${n} точок · ${Math.round(hrs)} год за місяць</div>
        <div class="fpm-nav"><button data-fpmnav="-1">‹</button><button data-fpmnav="1">›</button></div>
        <div class="fpm-grid">${DOW_UA.slice(1).concat(DOW_UA[0]).map(l=>`<div class="fpm-dw">${l}</div>`).join('')}${grid}</div>
        <label class="pl-sheet-l" style="margin-top:12px">Найближчі точки</label>
        ${upHtml}
        <button class="fps-add" data-fpsadd>＋ Точка проєкту</button>`;
      ov.querySelectorAll('[data-fpmnav]').forEach(b=>b.onclick=()=>{ shift(+b.dataset.fpmnav); paint(); });
      ov.querySelectorAll('[data-fpmday]').forEach(b=>b.onclick=()=>{
        p.selDate=b.dataset.fpmday; p.scope='day'; saveGoals(); close(); goPlanner(true);
      });
      ov.querySelectorAll('[data-fpmgo]').forEach(b=>b.onclick=()=>{
        p.selDate=b.dataset.fpmgo; p.scope='day'; saveGoals(); close(); goPlanner(true);
      });
      { const ad=ov.querySelector('[data-fpsadd]'); if(ad) ad.onclick=()=>{ close(); plFolderAddBlock(key); }; }
    }
    paint();
  }

  // запис із квадрата → блок у розклад (з діалогом часу)
  function plMxSchedule(k,id){
    const p=plData();
    const it=(p.matrix[k]||[]).find(x=>x.id===id); if(!it) return;
    const ds=p.selDate||plTodayStr();
    const list=plBlocksFor(ds);
    const H0=p.dayStart, H1=p.dayEnd;
    const col=k==='q1'?'fin':(k==='q2'?'val':(k==='q3'?'gold':'skl'));
    const nb={id:'b_'+Date.now(), h:H0, endH:Math.min(H0+1,H1), t:it.t, c:col, tag:'', fromMx:k+'|'+id};
    list.push(nb); it.sch=true; saveGoals();
    plRerender();
    plBlockSheet(nb.id, null);
  }

  // задача бек-логу → блок розкладу (через повний діалог з-до)
  function plSlotTask(taskId){
    const p=plData();
    const t=p.tasks.find(x=>x.id===taskId); if(!t) return;
    const ds=p.selDate||plTodayStr();
    const list=plBlocksFor(ds);
    const H0=p.dayStart, H1=p.dayEnd;
    // створюємо блок з задачі й одразу відкриваємо його на редагування часу
    const nb={id:'b_'+Date.now(), h:H0, endH:Math.min(H0+1,H1), t:t.t, c:t.c||'val', tag:t.tag||t.goal||'', fromTask:t.id};
    list.push(nb); t.slotted=true; saveGoals();
    plRerender();
    plBlockSheet(nb.id, null);
  }

  // нормалізує блок: гарантує h та endH (мігрує старий span)
  function plBlockEnd(b){ if(typeof b.endH==='number') return b.endH; return (+b.h||0)+(+b.span||1); }   // h з хмари може бути рядком: "9"+1 дало б "91"
  function plTaskCard(t){
    const prio=t.p?`<span class="pl-prio" style="background:${PL_PRIO[t.p]}">P${t.p}</span>`:'';
    const cc=PL_COL[t.c]||'#5b8def';
    const meta=[];
    if(t.tag) meta.push(`<span class="pl-tag" style="background:rgba(${PL_RGB[t.c]||'91,141,239'},.18);color:${cc}">${esc(t.tag)}</span>`);
    if(t.ddl) meta.push(`<span class="pl-ddl">📅 ${esc(t.ddl)}</span>`);
    if(t.goal) meta.push(`<span class="pl-lk">🎯 ${esc(t.goal)}</span>`);
    const subs=t.subs||[]; const sd=subs.filter(s=>s.d).length;
    let subsHtml='';
    if(subs.length){
      subsHtml=`<div class="pl-subs"><div class="pl-subprog">Підзадачі · ${sd}/${subs.length}</div><div class="pl-subin">`+
        subs.map((s,i)=>`<div class="pl-sub ${s.d?'sdone':''}" data-plsub="${t.id}|${i}"><div class="pl-sc">${s.d?'✓':''}</div><span>${esc(s.t)}</span></div>`).join('')+
        `</div></div>`;
    }
    const exp=subs.length?`<span class="pl-exp" data-pltoggle="${t.id}">${t.open?'▾':'▸'}</span>`:`<span class="pl-exp" data-pldel="${t.id}" style="opacity:.4">×</span>`;
    return `<div class="pl-tcard ${t.done?'done':''} ${t.open?'open':''}">
      <div class="pl-trow">
        <div class="pl-tcheck" data-plcheck="${t.id}">${t.done?'✓':''}</div>
        <div class="pl-ttx"><h5>${prio}${esc(t.t)}</h5>${meta.length?`<div class="pl-meta">${meta.join('')}</div>`:''}</div>
        ${exp}
      </div>${subsHtml}</div>`;
  }

  function plAdd(){
    const p=plData();
    if(p.scope==='quarter'){
      // делегуємо на створення цілі
      const nb=document.getElementById('gNewGoal');
      inputModal({title:'Нова ціль', placeholder:'Назва цілі', emoji:true, emojiVal:'🎯', onOk:(name,emojiVal)=>{
        if(!name) return;
        const colors=['#5b8def','#34c77b','#e8843c','#c77dff','#f0b429','#4ecdc4'];
        goalsData.goals.push({ id:'g_'+Date.now(), name, emoji:(emojiVal!==undefined?emojiVal:'🎯'),
          color:colors[goalsData.goals.length%colors.length], steps:[], track:{}, open:true });
        saveGoals(); plRerender();
      }});
      return;
    }
    if(p.scope==='day'){
      plAddBlockAt(9);
      return;
    }
    inputModal({title:'Нова задача', placeholder:'Назва задачі', onOk:(v)=>{
      if(!v) return;
      const cols=['val','hab','fin','skl','cyan','gold'];
      p.tasks.push({id:'t_'+Date.now(), scope:p.scope, t:v, c:cols[p.tasks.length%cols.length], p:2, tag:'', done:false, open:false, subs:[]});
      saveGoals(); plRerender();
    }});
  }

  // додати блок часу — відкриває повний діалог з вибором з/до
  function plAddBlockAt(hour){
    const p=plData();
    plBlockSheet(null, hour);
  }
  // текст-чип зі структурованого зв'язку блоку
  function plLinkTag(link){
    if(!link||!link.type) return '';
    if(link.type==='fin') return '💰 +'+money(link.amount||0)+' → '+(link.envName||'конверт');
    if(link.type==='habit') return '✅ '+(link.goalName||'звичка');
    if(link.type==='goalstep') return '🎯 '+(link.goalName||'ціль');
    if(link.type==='tbl') return '📋 '+(link.fname||'таблиця');
    return '';
  }
  // ЛАНЦЮГ: крок цілі → блок сьогодні на першу вільну годину
  function plScheduleStep(gl,st){
    const p=plData(); const ds=plTodayStr();
    const list=plBlocksFor(ds);
    const dup=list.find(b=>!b.done && b.link && b.link.type==='goalstep' && b.link.stepId===st.id);
    if(dup){ plToast('📅 Уже в плані сьогодні о '+plHM(dup.h)); return; }
    const now=new Date();
    let h=Math.max(p.dayStart, now.getHours()+1);
    const busy=hh=>list.some(b=>!b.done && hh<plBlockEnd(b) && hh+1>b.h);
    while(h<p.dayEnd-1 && busy(h)) h++;
    h=Math.min(h, Math.max(p.dayStart, p.dayEnd-1));
    list.push({ id:'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), h:h, endH:h+1,
      t:st.name, done:false, tag:'', folder:(gl.folderKey&&folders[gl.folderKey])?gl.folderKey:(gl.folder||''),
      link:{type:'goalstep', goalId:(gl.id||gl.name), goalName:gl.name, stepId:st.id} });
    saveGoals(); try{ window.platform.haptic('light'); }catch(_){}
    plToast('📅 «'+st.name+'» → сьогодні '+plHM(h));
  }
  // АНТИ-НУЛЬ: пропущений блок стискається до 15 хв від «зараз»
  function plMicroBlock(blockId){
    const p=plData(); const ds=p.selDate||plTodayStr();
    const list=plBlocksFor(ds);
    const b=list.find(x=>x.id===blockId); if(!b||b.done) return;
    const now=new Date(); const nd=now.getHours()+now.getMinutes()/60;
    b.h=Math.max(0, Math.min(23.75, Math.round(nd*12)/12));
    b.endH=Math.min(24, b.h+0.25);
    b.micro=true;
    saveGoals(); try{ window.platform.haptic('light'); }catch(_){}
    plRerender();
    plToast('⚡ 15 хв зараз — виконай, і день не нуль');
  }
  // ЯДРО: завершення блоку пише в модуль (дохід/звичка/крок цілі)
  function plCompleteBlock(blockId){
    const p=plData();
    const ds=p.selDate||plTodayStr();
    const list=plBlocksFor(ds);
    const b=list.find(x=>x.id===blockId); if(!b) return;
    if(b.done){ // зняти виконання (ідемпотентно, без подвійного запису)
      b.done=false; plUncompleteEffects(b,ds); saveGoals(); plRerender(); plToast('↩ Виконання знято'); return;
    }
    b.done=true;
    if(b.fromMx){ try{ const sep=b.fromMx.indexOf('|'); const mk=b.fromMx.slice(0,sep), mid=b.fromMx.slice(sep+1);
      const mit=(p.matrix[mk]||[]).find(x=>x.id===mid); if(mit) mit.done=true; }catch(_){} }
    if(reminderTimers['pl_'+b.id]){ clearTimeout(reminderTimers['pl_'+b.id]); delete reminderTimers['pl_'+b.id]; }
    let msg='✓ Виконано';
    const link=b.link;
    try{
      if(link && link.type==='fin' && link.envId && link.amount>0){
        const e=(envelopes||[]).find(x=>x.id===link.envId);
        if(e&&typeof envCur==='function'&&envCur(e)) msg='✓ Виконано · «'+e.name+'» у іншій валюті — запиши суму в Гаманці';   // гривнева сума блоку не йде в €-конверт
        else if(e){ envAddOp(e,'in',link.amount, b.t||'Дохід із блоку'); msg='💰 +'+money(link.amount)+' у «'+e.name+'»'; }
      } else if(link && (link.type==='habit'||link.type==='goalstep') && link.goalId){
        const g=(goalsData.goals||[]).find(x=>(x.id||x.name)===link.goalId);
        if(g){
          if(link.type==='habit'){
            // відмітити день звички: додати виконаний пункт у days[ds] і синхронізувати
            if(!g.days) g.days={};
            if(!Array.isArray(g.days[ds])) g.days[ds]=[];
            g.days[ds].push({id:'dg_'+Date.now(), name:b.t||'Блок виконано', done:true, fromBlock:b.id});
            try{ if(typeof dgSync==='function') dgSync(g,ds,plTodayStr()); }catch(_){}
            msg='✅ Звичка «'+(g.name||'')+'» відмічена';
          } else {
            if(!g.steps) g.steps=[];
            const exSt=b.link.stepId ? g.steps.find(s=>s.id===b.link.stepId) : null;
            if(exSt){ exSt.done=true; msg='🎯 Крок «'+(exSt.name||'')+'» виконано'; }
            else {
              g.steps.push({id:'st_blk_'+Date.now(), name:'⏱ '+(b.t||'Блок')+' · '+ds, done:true, fromBlock:b.id});
              msg='🎯 +1 крок до «'+(g.name||'')+'»';
            }
          }
        }
      }
    }catch(err){ console.error('plCompleteBlock',err); }
    try{ if(typeof rlOnBlockDone==='function') rlOnBlockDone(b,ds,true); }catch(err){ console.error('rlOnBlockDone',err); }   // правила гри (47-rules.js)
    saveGoals(); try{ if(typeof saveEnvelopes==='function') saveEnvelopes(); }catch(_){}
    try{ window.platform.haptic('medium'); }catch(_){}
    plRerender();
    plToast(msg);
    // жива реакція по суті виконаного
    try{
      let rk='done';
      if(link&&link.type==='fin') rk='income';
      else if(link&&link.type==='goalstep') rk='goal';
      const stk=plStreak();
      if(stk>=3 && stk%3===0) rk='streak';   // кожні 3 дні серії — вогонь
      flowReact(rk,{sayChance:.5});
    }catch(_){}
  }
  // ефект скасування виконання блоку прибирає записані сліди
  function plUncompleteEffects(b,ds){
    try{ if(b&&typeof rlOnBlockDone==='function') rlOnBlockDone(b,ds,false); }catch(_){}   // правила: ✓ трекера і медаль серії знімаються разом зі справою
    if(!b||!b.link) return;
    const g=(goalsData.goals||[]).find(x=>(x.id||x.name)===b.link.goalId);
    if(g){
      if(b.link.type==='habit' && g.days && Array.isArray(g.days[ds])){
        g.days[ds]=g.days[ds].filter(it=>it.fromBlock!==b.id);
        try{ if(typeof dgSync==='function') dgSync(g,ds,plTodayStr()); }catch(_){}
      }
      if(b.link.type==='goalstep' && g.steps){
        if(b.link.stepId){ const exSt=g.steps.find(s=>s.id===b.link.stepId); if(exSt) exSt.done=false; }
        g.steps=g.steps.filter(s=>s.fromBlock!==b.id);
      }
    }
  }
  // легкий тост планера
  try{ window.__flowToast=plToast; }catch(_){}
  function plToast(msg){
    let t=document.getElementById('plToast');
    if(!t){ t=document.createElement('div'); t.id='plToast'; t.className='pl-toast'; document.body.appendChild(t); }
    t.textContent=msg; t.classList.add('show');
    clearTimeout(window.__plToastT); window.__plToastT=setTimeout(()=>t.classList.remove('show'),2400);
  }

  // повний діалог блоку: назва + з/до + зв'язок з ціллю
  function plBlockSheet(existingId, defaultHour, preset){
    const p=plData();
    const ds=p.selDate||plTodayStr();
    const list=plBlocksFor(ds);
    const b = existingId ? list.find(x=>x.id===existingId) : null;
    const H0=p.dayStart, H1=p.dayEnd;
    const startVal = b ? b.h : (typeof defaultHour==='number'?defaultHour:H0);
    const endVal = b ? plBlockEnd(b) : Math.min(startVal+1, H1);
    // список цілей для прив'язки
    const goals=(goalsData.goals||[]);
    // список папок (проєктів) для категоризації
    const folderKeys=(typeof folders!=='undefined')?Object.keys(folders).filter(k=>folders[k]):[];
    const ov=document.createElement('div'); ov.className='pl-sheet-ov';
    const remindSel=(b&&b.remindOffset!=null)?String(b.remindOffset):'';
    const remindOpt=(v,lbl)=>`<option value="${v}" ${remindSel===v?'selected':''}>${lbl}</option>`;
    ov.innerHTML=`
      <div class="pl-sheet">
        <div class="pl-sheet-grab"></div>
        <div class="pl-sheet-h">${b?'Редагувати блок':'Новий блок часу'}</div>
        <label class="pl-sheet-l">Що робитимеш?</label>
        <input class="pl-sheet-in" id="pbTitle" placeholder="Напр. Робота на зміні" value="${b?esc(b.t):''}">
        <div class="pl-sheet-row">
          <div class="pl-sheet-col"><label class="pl-sheet-l">З</label>
            <input type="time" step="300" class="pl-sheet-in" id="pbFrom" value="${plHM(startVal)}"></div>
          <div class="pl-sheet-col"><label class="pl-sheet-l">До</label>
            <input type="time" step="300" class="pl-sheet-in" id="pbTo" value="${plHM(endVal)}"></div>
        </div>
        <div id="pbOverlapWarn"></div>
        <label class="pl-sheet-l" id="pbWhoL">${tlL('Хто виконує','Who does it')}</label>
        <div class="pl-who" role="radiogroup" aria-labelledby="pbWhoL">${[['',tlL('Я','Me')],['ai','✦ Claude'],['team',tlL('👥 Команда','👥 Team')]].map(w=>`<button type="button" role="radio" data-pbwho="${w[0]}" aria-checked="${(plWho(b)||'')===w[0]}" class="${(plWho(b)||'')===w[0]?'on':''}">${w[1]}</button>`).join('')}</div>
        <small class="pl-who-hint">${tlL('Справа Claude чи команди не займає твій час — з нею нема перетину.','A task for Claude or the team does not take your time — no overlap with it.')}</small>
        <label class="pl-sheet-l">${plIco('remind',13)} Нагадати</label>
        <select class="pl-sheet-in" id="pbRemind">
          ${remindOpt('','— без нагадування —')}${remindOpt('0','У момент початку')}
          ${remindOpt('5','За 5 хв')}${remindOpt('10','За 10 хв')}${remindOpt('15','За 15 хв')}${remindOpt('30','За 30 хв')}
        </select>
        ${!b?`<label class="pl-sheet-l">${plIco('repeat',13)} Повторення</label>
        <select class="pl-sheet-in" id="pbRepeat">
          <option value="">— одноразово —</option>
          <option value="daily">Щодня</option>
          <option value="weekdays">Будні (Пн–Пт)</option>
          <option value="weekly">Щотижня, цей день</option>
          <option value="custom">Обрані дні тижня…</option>
        </select>
        <div id="pbCustomDows" style="display:none;margin-top:8px">
          <div class="pl-dow-chips">${['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map((l,i)=>`<button type="button" class="pl-dow-chip" data-dow="${i===6?0:i+1}">${l}</button>`).join('')}</div>
        </div>`:(b&&b.fromRecur?`<div class="pl-sheet-sub">${plIco('repeat',12)} частина повтору «${esc(b.repeatLabel||'')}» · зміни діють лише на цей день</div>`:'')}
        <label class="pl-sheet-l">🔗 Зв'язок з Флов (необов'язково)</label>
        <select class="pl-sheet-in" id="pbLinkType">
          <option value="">— без зв'язку —</option>
          <option value="goalstep">🎯 Крок до цілі</option>
          <option value="habit">✅ Звичка (ціль зі звичкою)</option>
          <option value="fin">💰 Дохід у конверт</option>
        </select>
        <div id="pbLinkExtra"></div>
        ${folderKeys.length?`<label class="pl-sheet-l">📁 Папка / проєкт (необов'язково)</label>
        <select class="pl-sheet-in" id="pbFolder">
          <option value="">— без папки —</option>
          ${folderKeys.map(k=>`<option value="${esc(k)}" ${(b&&b.folder===k)?'selected':''}>${esc(folders[k].emoji||'📁')} ${esc(folders[k].name||'Папка')}</option>`).join('')}
        </select>`:''}
        ${b?`<button type="button" class="pl-sheet-cal" id="pbCal">＋ В календар телефону</button>`:''}
        <div class="pl-sheet-btns">
          ${b?`<button class="pl-sheet-del" id="pbDel">Видалити</button>`:''}
          <button class="pl-sheet-cancel" id="pbCancel">Скасувати</button>
          <button class="pl-sheet-ok" id="pbOk">${b?'Зберегти':'Додати'}</button>
        </div>
        ${b?`<div style="margin-top:16px;border-top:1px solid var(--line);padding-top:14px">
          <div class="pl-sheet-l" style="margin-bottom:8px">📋 Підпункти</div>
          <div id="pbSubsList" style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">
            ${(Array.isArray(b.subtasks)&&b.subtasks.length)?b.subtasks.map((s,i)=>`
              <div style="display:flex;align-items:center;gap:8px;background:var(--field);border-radius:10px;padding:8px 10px">
                <div class="pl-blk-sub-cb${s.done?' on':''}" data-pbsubdone="${i}" style="cursor:pointer">${s.done?'✓':''}</div>
                <span style="flex:1;font-size:13px">${esc(s.text||s.t||'')}</span>
                <button style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:13px" data-pbsubdel="${i}">✕</button>
              </div>`).join(''):'<div style="font-size:12px;color:var(--muted);padding:4px 0">Підпунктів немає</div>'}
          </div>
          <div style="display:flex;gap:6px">
            <input class="pl-sheet-in" id="pbSubInput" placeholder="Новий підпункт..." style="flex:1;padding:9px 10px;font-size:13px">
            <button id="pbSubAdd" style="background:var(--accent);border:none;color:var(--on-accent,#fff);font:700 13px inherit;padding:9px 14px;border-radius:11px;cursor:pointer">+</button>
          </div>
        </div>`:''}
      </div>`;
    document.body.appendChild(ov);
    if(preset && preset.folder){ const fs=ov.querySelector('#pbFolder'); if(fs) fs.value=preset.folder; }
    // назва з тексту нотатки («Живий текст», 64-rich-text.js) — лише підставляємо в поле, пише людина кнопкою
    if(preset && preset.title && !b){ const ti=ov.querySelector('#pbTitle'); if(ti) ti.value=String(preset.title).slice(0,80); }
    const close=()=>ov.remove();
    ov.addEventListener('click',(e)=>{ if(e.target===ov) close(); });
    // ── підпункти у формі редагування ──
    if(b){
      ov.querySelectorAll('[data-pbsubdone]').forEach(el=>el.onclick=(e)=>{
        e.stopPropagation();
        const i=+el.dataset.pbsubdone;
        if(!Array.isArray(b.subtasks)) b.subtasks=[];
        b.subtasks[i].done=!b.subtasks[i].done;
        el.classList.toggle('on',b.subtasks[i].done);
        el.textContent=b.subtasks[i].done?'✓':'';
        saveGoals();
      });
      ov.querySelectorAll('[data-pbsubdel]').forEach(el=>el.onclick=(e)=>{
        e.stopPropagation();
        const i=+el.dataset.pbsubdel;
        if(!Array.isArray(b.subtasks)) return;
        b.subtasks.splice(i,1);
        saveGoals(); close(); plBlockSheet(existingId,null);
      });
      const subInput=ov.querySelector('#pbSubInput');
      const subAdd=ov.querySelector('#pbSubAdd');
      if(subAdd&&subInput){
        const doAdd=()=>{
          const txt=(subInput.value||'').trim(); if(!txt) return;
          if(!Array.isArray(b.subtasks)) b.subtasks=[];
          b.subtasks.push({text:txt,done:false});
          saveGoals(); subInput.value=''; close(); plBlockSheet(existingId,null);
        };
        subAdd.onclick=doAdd;
        subInput.onkeydown=(e)=>{ if(e.key==='Enter'){ e.preventDefault(); doAdd(); } };
      }
    }
    const fromSel=ov.querySelector('#pbFrom'), toSel=ov.querySelector('#pbTo');
    let whoVal=plWho(b);   // шкала часу 2в: хто виконує — '' я · 'ai' Claude · 'team' команда (лише мітка, нічого не запускає)
    ov.querySelectorAll('[data-pbwho]').forEach(x=>x.onclick=()=>{ whoVal=x.dataset.pbwho;
      ov.querySelectorAll('[data-pbwho]').forEach(y=>{ const on=y===x; y.classList.toggle('on',on); y.setAttribute('aria-checked',String(on)); }); checkOverlap(); });
    function checkOverlap(){
      const from=plHMtoDec(fromSel.value), to=plHMtoDec(toSel.value);
      const warnEl=ov.querySelector('#pbOverlapWarn'); if(!warnEl) return;
      if(from==null||to==null){ warnEl.innerHTML=''; return; }
      const conflict=plBusy(ds,from,to>from?to:to+24,{self:b?b.id:'', who:whoVal})[0];
      warnEl.innerHTML=conflict?`<div class="pl-sheet-sub" style="color:var(--owe)">${plIco('warn',12)} накладається з «${esc(conflict.t)}» (${plHM(conflict.h)}–${plHM(plBlockEnd(conflict))})</div>`:'';
    }
    fromSel.onchange=()=>{ checkOverlap(); };
    toSel.onchange=checkOverlap;
    checkOverlap();
    // ── повторення: показ чипів обраних днів тижня для типу "custom"
    let customDows=new Set([new Date(ds+'T12:00:00').getDay()]);
    const repeatSel=ov.querySelector('#pbRepeat');
    const customBox=ov.querySelector('#pbCustomDows');
    if(repeatSel){
      const paintDowChips=()=>{ customBox.querySelectorAll('[data-dow]').forEach(ch=>ch.classList.toggle('on', customDows.has(+ch.dataset.dow))); };
      repeatSel.onchange=()=>{ customBox.style.display = repeatSel.value==='custom' ? 'block' : 'none'; paintDowChips(); };
      customBox.querySelectorAll('[data-dow]').forEach(ch=>ch.onclick=()=>{
        const dv=+ch.dataset.dow;
        if(customDows.has(dv)){ if(customDows.size>1) customDows.delete(dv); } else customDows.add(dv);
        paintDowChips();
      });
      paintDowChips();
    }
    // ── зв'язок: тип → залежні поля
    const linkTypeSel=ov.querySelector('#pbLinkType');
    const linkExtra=ov.querySelector('#pbLinkExtra');
    const envs=(typeof envelopes!=='undefined'&&Array.isArray(envelopes))?envelopes.filter(e=>!(typeof envCur==='function'&&envCur(e))):[];   // лише головна валюта
    function renderLinkExtra(){
      const tp=linkTypeSel.value;
      const curLink=(b&&b.link)||{};
      if(tp==='goalstep' || tp==='habit'){
        linkExtra.innerHTML=`<label class="pl-sheet-l">Яка ціль?</label>
          <select class="pl-sheet-in" id="pbLinkGoal">${goals.map(g=>`<option value="${esc(g.id||g.name||'')}" ${curLink.goalId===(g.id||g.name)?'selected':''}>${esc(g.emoji||'🎯')} ${esc(g.name||'Ціль')}</option>`).join('')||'<option value="">(нема цілей — створи в Цілях)</option>'}</select>`;
      } else if(tp==='fin'){
        linkExtra.innerHTML=`<label class="pl-sheet-l">У який конверт</label>
          <select class="pl-sheet-in" id="pbLinkEnv">${envs.map(e=>`<option value="${esc(e.id)}" ${curLink.envId===e.id?'selected':''}>${esc(e.emoji||'✉️')} ${esc(e.name)}</option>`).join('')||'<option value="">(нема конвертів — створи в Грошах)</option>'}</select>
          <label class="pl-sheet-l">Сума доходу, ${curSym()}</label>
          <input class="pl-sheet-in" id="pbLinkAmt" inputmode="numeric" placeholder="напр. 1200" value="${curLink.amount||''}">`;
      } else { linkExtra.innerHTML=''; }
    }
    // початковий тип зі збереженого блоку
    if(b&&b.link&&b.link.type){ linkTypeSel.value=b.link.type; }
    renderLinkExtra();
    linkTypeSel.onchange=renderLinkExtra;
    ov.querySelector('#pbCancel').onclick=close;
    /* «＋ В календар» (28.11.2026, варіант А): одна подія файлом .ics з того, що зараз у полях.
       Нічого не зберігає — лише віддає файл календарю телефону чи Mac. */
    { const cb=ov.querySelector('#pbCal'); if(cb) cb.onclick=()=>{
        const t=(ov.querySelector('#pbTitle').value||'').trim()||(b&&b.t)||'Frequency';
        const hm=v=>{ const m=String(v||'').match(/^(\d{1,2}):(\d{2})/); return m?(+m[1]+(+m[2])/60):null; };
        const h0=hm(ov.querySelector('#pbFrom').value), h1=hm(ov.querySelector('#pbTo').value);
        const rv=ov.querySelector('#pbRemind').value;
        try{ if(typeof window.plIcsOpen==='function') window.plIcsOpen({ds, h:h0!=null?h0:(b?b.h:9), endH:h1!=null?h1:null, t, remind:rv===''?null:+rv, id:b&&b.id}); }
        catch(e){ console.error('plIcsOpen',e); }
      }; }
    /* over (шкала часу, етап 2б, 09.12.2026) — відповідь шторки конфлікту (81-timeline.js):
       {ok, h, endH, ds} — інше вільне вікно · {ok, mark:'side'|'merge'} — поруч / спільна картка. Без over — звичайне «Зберегти». */
    const doSave=(over)=>{
      over=over||{};
      const t=ov.querySelector('#pbTitle').value.trim();
      let from=plHMtoDec(fromSel.value); const to=plHMtoDec(toSel.value);
      if(!t){ ov.querySelector('#pbTitle').focus(); return; }
      if(from==null||to==null){ return; }
      // блок "через північ": якщо кінець < початок — додаємо 24 (наприклад Сон 23:00–05:00 → endH=29)
      let toNorm = (to<from) ? to+24 : to;
      if(toNorm<=from){ return; }
      if(over.h!=null){ from=over.h; toNorm=over.endH; }
      // перетин — одне правило (plBusy) і одна шторка; повтор із шаблону — без шторки (лишається попередження вище)
      const repeatOn=!b&&!!(ov.querySelector('#pbRepeat')&&ov.querySelector('#pbRepeat').value);
      const timeChanged=!b||from!==+b.h||toNorm!==plBlockEnd(b)||(plWho(b)&&!whoVal);   // «Claude» → «Я»: тепер це мій час — перевірити
      if(!over.ok&&!repeatOn&&timeChanged&&typeof tlConflict==='function'){
        const busy=plBusy(ds,from,toNorm,{self:b?b.id:'', who:whoVal});
        if(busy.length){
          tlConflict({t, ds, h:from, endH:toNorm, busy, self:b?b.id:''}).then(ch=>{
            if(!ch) return;
            if(ch.act==='move') doSave({ok:1, h:ch.h, endH:ch.endH, ds:ch.ds});
            else if(ch.act==='inbox'){   // шторку закриваємо лише після успіху — інакше введене не губиться (блок із доходом ядро не пустить)
              const r=b?window.Core.run('plan.to_inbox',{ds, blockId:String(b.id)}):window.Core.run('plan.add',{t, inbox:true});
              Promise.resolve(r).then(x=>{ if(x&&x.ok){ close(); plRerender(); } }).catch(()=>{}); }
            else doSave({ok:1, mark:ch.act});
          });
          return;
        }
      }
      // зібрати зв'язок
      let link=null; const tp=linkTypeSel.value;
      if(tp==='goalstep' || tp==='habit'){
        const gid=ov.querySelector('#pbLinkGoal') && ov.querySelector('#pbLinkGoal').value;
        if(gid){ const g=goals.find(x=>(x.id||x.name)===gid); link={type:tp, goalId:gid, goalName:g?g.name:''}; }
      } else if(tp==='fin'){
        const eid=ov.querySelector('#pbLinkEnv') && ov.querySelector('#pbLinkEnv').value;
        const amt=parseInt((ov.querySelector('#pbLinkAmt')&&ov.querySelector('#pbLinkAmt').value)||'0',10);
        if(eid){ const e=envs.find(x=>x.id===eid); link={type:'fin', envId:eid, envName:e?e.name:'', amount:amt||0}; }
      }
      // блок із рядка таблиці (link tbl, 04-table.js): у шторці такого типу нема — не губимо звʼязок, якщо іншого не вибрали
      if(!link && b && b.link && b.link.type==='tbl') link=b.link;
      const tag=plLinkTag(link);
      const folderKey=(ov.querySelector('#pbFolder') && ov.querySelector('#pbFolder').value)||'';
      const remindRaw=(ov.querySelector('#pbRemind')&&ov.querySelector('#pbRemind').value);
      const remindOffset=(remindRaw===''||remindRaw==null)?null:+remindRaw;
      const computeRemindAt=(offsetMin)=>{
        if(offsetMin==null) return null;
        const base=new Date(ds+'T00:00:00');
        return new Date(base.getTime()+Math.round(from*3600000)-offsetMin*60000).toISOString();
      };
      if(b){
        b.t=t; b.h=from; b.endH=toNorm; b.link=link; b.tag=tag; b.folder=folderKey; delete b.span;
        b.remindOffset=remindOffset; b.remindAt=computeRemindAt(remindOffset); b.remindFired=false;
        if(b.remindAt) plScheduleReminder(b); else if(reminderTimers['pl_'+b.id]){ clearTimeout(reminderTimers['pl_'+b.id]); delete reminderTimers['pl_'+b.id]; }
      } else {
        const cols=['val','hab','fin','skl','cyan'];
        const col=cols[list.length%cols.length];
        const repeatVal=(ov.querySelector('#pbRepeat')&&ov.querySelector('#pbRepeat').value)||'';
        let fromRecur=null, repeatLabel=null;
        if(repeatVal){
          const repeatObj = repeatVal==='custom' ? {type:'custom', dows:[...customDows]} : {type:repeatVal};
          const tpl={id:'rt_'+Date.now(), t, h:from, endH:toNorm, c:col, link, tag, folder:folderKey, repeat:repeatObj, startDate:ds, remindOffset};
          if(whoVal) tpl.who=whoVal;
          p.recurring.push(tpl); fromRecur=tpl.id;
          repeatLabel = repeatVal==='custom'
            ? [...customDows].sort().map(dv=>['Нд','Пн','Вт','Ср','Чт','Пт','Сб'][dv]).join(',')
            : PL_REPEAT_LABEL[repeatVal];
        }
        const nb={id:'b_'+Date.now(), h:from, endH:toNorm, t, c:col, link, tag, folder:folderKey, done:false, remindOffset};
        if(fromRecur){ nb.fromRecur=fromRecur; nb.repeatLabel=repeatLabel; }
        nb.remindAt=computeRemindAt(remindOffset);
        if(nb.remindAt) plScheduleReminder(nb);
        list.push(nb);
      }
      // шкала часу: новий час — блок виходить із пари й «поруч»; далі — вибір зі шторки конфлікту
      const saved=b||list[list.length-1];
      if(saved){
        if(whoVal) saved.who=whoVal; else if(plWho(saved)) delete saved.who;   // невідоме значення (новіша збірка) не стираємо
        if(b&&timeChanged) plUnpair(saved,ds);
        if(over.mark==='side') saved.side=true;
        if(over.mark==='merge'){ const bz=plBusy(ds,saved.h,plBlockEnd(saved),{self:saved.id});
          if(bz.length===1&&String(bz[0].id).indexOf('disp_')!==0&&!bz[0].fromRecur&&!plPairMate(ds,bz[0])){ const g='g_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); saved.pair=g; bz[0].pair=g; }
          else saved.side=true; }   // поки думали, день змінився — хоча б «поруч», а не тихий перетин
        if(over.ds&&over.ds!==ds){   // вільне вікно іншого дня — переносимо блок туди разом із нагадуванням
          const i=list.indexOf(saved); if(i>=0) list.splice(i,1);
          // повтор із шаблону — лише цей раз (як dyRemove): пропуск дня, щоб Планер не поставив його знову
          if(saved.fromRecur){ if(!Array.isArray(p.recurSkip[ds])) p.recurSkip[ds]=[]; if(!p.recurSkip[ds].includes(saved.fromRecur)) p.recurSkip[ds].push(saved.fromRecur); delete saved.fromRecur; delete saved.repeatLabel; }
          plBlocksFor(over.ds).push(saved);
          if(saved.remindOffset!=null){ saved.remindAt=new Date(new Date(over.ds+'T00:00:00').getTime()+Math.round(saved.h*3600000)-saved.remindOffset*60000).toISOString(); saved.remindFired=false; plScheduleReminder(saved); }
          plToast('→ «'+(saved.t||'Справа')+'» '+(typeof tlDayWord==='function'?tlDayWord(over.ds):over.ds)+' о '+plHM(saved.h)); }
      }
      saveGoals(); close(); plRerender();
      try{ window.platform.haptic('light'); }catch(_){}
    };
    ov.querySelector('#pbOk').onclick=()=>doSave(null);
    if(b){ const del=ov.querySelector('#pbDel'); if(del) del.onclick=()=>{
      const i=list.indexOf(b); if(i>=0)list.splice(i,1);
      if(b.fromTask){ const tt=p.tasks.find(x=>x.id===b.fromTask); if(tt) tt.slotted=false; }
      if(b.fromRecur){ if(!Array.isArray(p.recurSkip[ds])) p.recurSkip[ds]=[]; if(!p.recurSkip[ds].includes(b.fromRecur)) p.recurSkip[ds].push(b.fromRecur); }
      if(reminderTimers['pl_'+b.id]){ clearTimeout(reminderTimers['pl_'+b.id]); delete reminderTimers['pl_'+b.id]; }
      saveGoals(); close(); plRerender();
    }; }
    setTimeout(()=>{ const ti=ov.querySelector('#pbTitle'); if(ti && !b) ti.focus(); },100);
  }
  function plEditBlock(id){ plBlockSheet(id, null); }

  // налаштування діапазону годин розкладу
  function plRangeSheet(){
    const p=plData();
    const ov=document.createElement('div'); ov.className='pl-sheet-ov';
    const styleOpt=(v,lbl)=>`<button class="pl-icst-b ${plIconStyle()===v?'on':''}" data-icst="${v}">${lbl}</button>`;
    ov.innerHTML=`
      <div class="pl-sheet">
        <div class="pl-sheet-grab"></div>
        <div class="pl-sheet-h">Налаштування Планера</div>
        <p class="pl-sheet-sub">З якої до якої години показувати розклад. Наприклад, якщо прокидаєшся о 6 — став початок 06:00.</p>
        <div class="pl-sheet-row">
          <div class="pl-sheet-col"><label class="pl-sheet-l">Початок дня</label>
            <select class="pl-sheet-in" id="prFrom">${(()=>{let o='';for(let h=0;h<=23;h++)o+=`<option value="${h}" ${h===p.dayStart?'selected':''}>${(h<10?'0':'')+h}:00</option>`;return o;})()}</select></div>
          <div class="pl-sheet-col"><label class="pl-sheet-l">Кінець дня</label>
            <select class="pl-sheet-in" id="prTo">${(()=>{let o='';for(let h=1;h<=24;h++)o+=`<option value="${h}" ${h===p.dayEnd?'selected':''}>${(h<10?'0':'')+h}:00</option>`;return o;})()}</select></div>
        </div>
        <label class="pl-sheet-l">Стиль іконок</label>
        <div class="pl-icst-row" id="pbIconStyle">
          ${styleOpt('1','Лінія')}${styleOpt('3','Дуотон')}${styleOpt('5','Гео')}
        </div>
        <div class="pl-sheet-sub" id="pbIconPrev" style="display:flex;gap:8px;align-items:center;margin:8px 0 4px">
          ${plIco('remind',15)}${plIco('repeat',15)}${plIco('warn',15)}${plIco('done',15)}${plIco('calendar',15)}${plIco('goal',15)}
        </div>
        <div class="pl-sheet-btns" style="margin-bottom:10px">
          <button class="pl-sheet-cancel" id="prFocus" style="flex:1">${plIco('focus',13)} Запустити фокус-сесію</button>
        </div>
        <div class="pl-sheet-btns">
          <button class="pl-sheet-cancel" id="prCancel">Скасувати</button>
          <button class="pl-sheet-ok" id="prOk">Зберегти</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();
    ov.addEventListener('click',(e)=>{ if(e.target===ov) close(); });
    ov.querySelectorAll('[data-icst]').forEach(b=>b.onclick=()=>{
      p.iconStyle=b.dataset.icst; saveGoals();
      ov.querySelectorAll('[data-icst]').forEach(x=>x.classList.remove('on')); b.classList.add('on');
      const prev=ov.querySelector('#pbIconPrev');
      if(prev) prev.innerHTML=`${plIco('remind',15)}${plIco('repeat',15)}${plIco('warn',15)}${plIco('done',15)}${plIco('calendar',15)}${plIco('goal',15)}`;
      try{ window.platform.haptic('light'); }catch(_){}
      plRerender();
    });
    { const pf=ov.querySelector('#prFocus'); if(pf) pf.onclick=()=>{ close(); plStartFocus(); }; }
    ov.querySelector('#prCancel').onclick=close;
    ov.querySelector('#prOk').onclick=()=>{
      p.dayStart=+ov.querySelector('#prFrom').value;
      p.dayEnd=+ov.querySelector('#prTo').value;
      if(p.dayEnd<=p.dayStart) p.dayEnd=p.dayStart+1;
      saveGoals(); close(); plRerender();
    };
  }


