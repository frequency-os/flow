  /* ============ AI І ПРИВАТНІСТЬ: згода + що бачить AI ============
     Вимога Apple 5.1.2(i): перш ніж дані людини підуть до стороннього AI,
     вона має побачити, ЩО саме піде, КОМУ і НАВІЩО, і погодитись.
     Тому жоден запит до AI-воркера не виходить без згоди — перевірка стоїть
     у aiFetch (09-goals.js), через який ідуть усі шляхи: чат, спот, голос,
     аналіз щоденника, Апгрейд, тренер тижня, AI-старт.
     Там же — друга половина: запит, що несе дані закритого розділу
     (opts.ai.uses), не виходить, навіть якщо шлях забув перевірити сам.

     Шторку згоди показує ЛИШЕ дія людини. Фоновий запит (opts.ai.bg —
     авто-зведення, оцінка настрою, озвучення) без згоди тихо не йде:
     без шторки і без тосту-помилки (помилка з quiet=true).

     Ключ ai_privacy_v1 (у FLOW_KEYS — синкається між пристроями: load() читає
     його через storage.get, тобто хмарне значення, якщо воно новіше):
       { consent: <версія тексту, на яку людина погодилась>, at: ISO-дата,
         off: true — AI вимкнено повністю,
         deny: { diary, finance, photos, folders } — розділи, які агент НЕ читає }
     Змінився перелік даних чи сервісів — піднімаємо AI_CONSENT_VER, і
     людину спитають знову: стара згода була на інший текст. */
  const AI_PRIV_KEY='ai_privacy_v1';
  const AI_CONSENT_VER=2;
  const AI_PRIV_SECTIONS=[
    {k:'diary',   emo:'📓', t:'Щоденник',  d:'Записи, зошити, аналіз тижня і настрою'},
    {k:'finance', emo:'💶', t:'Фінанси',   d:'Гаманець, конверти, борги, витрати'},
    {k:'photos',  emo:'🖼️', t:'Фото',      d:'Знімки, які прикріплюєш у чаті'},
    {k:'folders', emo:'📁', t:'Папки в чаті: читання й справи', d:'Читати нотатки й справи вибраної папки — після окремої згоди; додавати справи — через шторку з галочками'},
  ];
  /* Останнє відоме значення. getLocal — лише копія цього пристрою, тож після
     load() тут лежить те, що віддав storage.get (хмара, якщо там новіше):
     вимкнула людина AI на iPhone — Mac після звірки з хмарою теж не шле. */
  var aiPrivMem=null;   // var, а не let: ранній виклик aiPrivGet не впаде на «ще не оголошено»
  function aiPrivNorm(o){
    o=(o&&typeof o==='object')?o:{};
    o.deny=(o.deny&&typeof o.deny==='object')?o.deny:{};
    return o;
  }
  function aiPrivGet(){
    if(aiPrivMem) return aiPrivNorm(JSON.parse(JSON.stringify(aiPrivMem)));   // копія: виклики її змінюють
    let o=null;
    try{ const raw=window.storage.getLocal(AI_PRIV_KEY); if(raw) o=JSON.parse(raw); }catch(_){}
    return aiPrivNorm(o);
  }
  function aiPrivSet(o){
    aiPrivMem=aiPrivNorm(JSON.parse(JSON.stringify(o)));
    try{ const p=window.storage.set(AI_PRIV_KEY,JSON.stringify(o)); if(p&&p.catch) p.catch(()=>{}); }catch(_){}
    aiPrivWakeCheck();
  }
  /* Згоду забрали чи AI вимкнули — «виклик голосом» (42-voice-island.js) має замовкнути
     одразу, а не слухати до кінця поточного сеансу розпізнавання (APP-7, 18.12.2026). */
  function aiPrivWakeCheck(){ try{ const w=window.__fdWake; if(w&&w.check) w.check(); }catch(_){} }
  /* Кличе load() (27-canvas.js): на старті й після кожної звірки з хмарою, що
     принесла новіше. Назад у сховище НЕ пишемо — інакше пристрої перекидались
     би тим самим значенням зі свіжою міткою без кінця. */
  async function aiPrivLoad(){
    try{
      const r=await window.storage.get(AI_PRIV_KEY);
      if(r&&typeof r.value==='string'&&r.value) aiPrivMem=aiPrivNorm(JSON.parse(r.value));
    }catch(_){ /* ключа ще нема ні тут, ні в хмарі — лишаємо як є */ }
    aiPrivWakeCheck();   // згоду могли забрати на іншому пристрої
  }
  function aiConsentOk(){ const o=aiPrivGet(); return !o.off && (+o.consent||0)>=AI_CONSENT_VER; }
  /* Чи можна зараз ТИХО (без шторки) піти в AI — для фонових запитів,
     яких людина не просила: вони не мають вискакувати шторкою згоди.
     section — розділ, дані якого піде в запит (diary/finance/photos). */
  function aiAllowed(section){ return aiConsentOk() && !(section && aiSectionOff(section)); }
  function aiSectionOff(k){ return !!aiPrivGet().deny[k]; }
  function aiSectionOffMsg(k){
    const s=AI_PRIV_SECTIONS.find(x=>x.k===k);
    return 'розділ «'+(s?s.t:k)+'» вимкнено людиною (Ще → AI і приватність) — не читай і не змінюй його, не вигадуй вміст; якщо треба, чесно скажи, що доступ закрито.';
  }
  /* Помилка, яку бачить людина: human=true — без «перевір URL проксі»,
     aiOff=true — чат показує її без ⚠️, це не поломка. */
  function aiOffError(off,quiet){
    const e=new Error(off
      ? i18n.t('aip.off')
      : i18n.t('aip.noConsent'));
    e.human=true; e.aiOff=true; e.quiet=!!quiet;   // quiet — фоновий запит: людині нічого не кажемо
    return e;
  }
  function aiSectionError(k,quiet){
    const s=AI_PRIV_SECTIONS.find(x=>x.k===k);
    const e=new Error(i18n.t('aip.secClosed',{name:s?i18n.t('aip.s.'+s.k):k}));
    e.human=true; e.aiOff=true; e.quiet=!!quiet;
    return e;
  }
  /* Тиха підказка для віджета, що сам ходить до AI у фоні: чому він зараз
     мовчить. '' — усе дозволено. act — назва кнопки, якою людина може
     попросити сама (тоді й спитаємо згоду). */
  function aiQuietHint(section,act){
    const o=aiPrivGet();
    if(o.off) return i18n.t('aip.quietOff');
    if(section&&o.deny[section]){
      const s=AI_PRIV_SECTIONS.find(x=>x.k===section);
      return i18n.t('aip.secClosed',{name:s?i18n.t('aip.s.'+s.k):section});
    }
    if((+o.consent||0)<AI_CONSENT_VER) return i18n.t('aip.quietWait')+(act?i18n.t('aip.quietAct',{act}):'');
    return '';
  }

  /* ── «Що бачить AI»: один текст і для шторки згоди, і для налаштувань ── */
  function aiPrivWhatHTML(){
    return '<div class="aip-what">'
      +'<p><b>Що йде до AI.</b> Те, що ти пишеш або надиктовуєш помічнику, і файли чи фото, які прикріплюєш. '
      +'А ще — те, що агент читає, щоб відповісти по суті: планер і беклог, цілі й Точку Б, щоденник і зошити, '
      +'фінанси (гаманець, конверти, борги), назви папок і проєктів, Візію, підписи Карти бажань, памʼять про тебе. '
      +'Коли AI Core у чаті хоче прочитати папку, він окремо питає дозвіл на передачу тексту нотаток, списків і справ. Ментор папки читає до 40 записів щоденників цієї папки за 28 днів — з назвою щоденника, енергією, настроєм і темами. Команда AI в редакторі надсилає текст відкритої сторінки. '
      +'Після згоди дещо йде й без окремого прохання: ранковий бриф і тижневий огляд, коли відкриваєш чат, '
      +'оцінка настрою за записами, коли відкриваєш щоденник, і текст нового запису в зошиті щоденника — щоб AI Core заповнював енергію, настрій і теми (лише цей запис, без назви зошита), а раз на день, коли відкриваєш вкладку «Наставник» у Гаманці, — підсумок твоїх грошей за місяць (суми, категорії, конверти, борги, останні витрати), щоб наставник написав, що бачить.</p>'
      +'<p><b>Кому.</b> Моделі Claude від Anthropic — через наш сервер-посередник на Cloudflare '
      +'(ключ доступу до моделі лежить там, а не в застосунку). Голос: розпізнавання мови — модель Whisper на Cloudflare Workers AI, а слова, поки ти говориш у чаті AI Core, розпізнає вбудована диктовка браузера (у Safari — Apple, у Chrome — Google); '
      +'озвучення відповідей — ElevenLabs, запасний — Microsoft Azure Speech. Якщо вони недоступні, говорить системний голос телефона, без мережі.</p>'
      +'<p><b>Навіщо.</b> Тільки щоб відповісти на твоє прохання і зробити дію, яку ти просиш: запис у планер, витрату, запис у щоденник. '
      +'Не для реклами і не на продаж.</p>'
      +'<p><b>Що ти контролюєш.</b> Вимкнути AI повністю, закрити від агента щоденник, фінанси, фото чи читання папок із чату, '
      +'відкликати згоду — у «Ще → AI і приватність».</p>'
      +'</div>';
  }

  /* ── шторка згоди перед ПЕРШИМ запитом ──
     Кілька запитів одночасно (напр., голос + чат) — одна шторка на всіх. */
  let aiConsentPending=null;
  function aiConsentSheet(){
    if(aiConsentPending) return aiConsentPending;
    aiConsentPending=new Promise(res=>{
      let done=false;
      const ov=document.createElement('div'); ov.className='asheet aip-sheet';
      const fin=v=>{ if(done) return; done=true; aiConsentPending=null; try{ ov.remove(); }catch(_){} res(v); };
      try{
        /* aip-ask: текст гортається, а кнопки завжди видно — на iPhone SE
           «Погоджуюсь» не має ховатися під краєм екрана */
        ov.innerHTML='<div class="asheet-in aip-in aip-ask" role="dialog" aria-modal="true" aria-labelledby="aipT">'
          +'<div class="asheet-grip"></div>'
          +'<div class="asheet-title" id="aipT">'+i18n.t('aip.askT')+'</div>'
          +'<div class="asheet-sub">'+i18n.t('aip.askSub')+'</div>'
          +'<div class="aip-scroll">'+aiPrivWhatHTML()+'</div>'
          +(window.FLOW_LEGAL&&window.flowLegalUrl?'<button type="button" class="aip-pol" data-aip-pol>'+i18n.t('aip.policy')+'</button>':'')
          +'<button class="asheet-item primary aip-yes" data-aip-yes><span class="tx"><span class="lab2">'+i18n.t('aip.yes')+'</span></span></button>'
          +'<button class="asheet-cancel" data-aip-no>'+i18n.t('aip.no')+'</button>'
          +'</div>';
        ov.onclick=e=>{ if(e.target===ov) fin(false); };
        ov.querySelector('[data-aip-no]').onclick=()=>fin(false);
        // повний текст — на сайті; шторка лишається відкритою, рішення людина ухвалює після читання
        const pol=ov.querySelector('[data-aip-pol]');
        if(pol) pol.onclick=()=>{ try{ window.platform.openLink(window.flowLegalUrl('privacy')); }catch(_){} };
        ov.querySelector('[data-aip-yes]').onclick=()=>{
          const o=aiPrivGet(); o.consent=AI_CONSENT_VER; o.at=new Date().toISOString(); o.off=false;
          aiPrivSet(o);
          try{ window.platform.haptic('light'); }catch(_){}
          fin(true);
        };
        document.body.appendChild(ov);
      }catch(e){ console.error('aiConsentSheet',e); fin(false); }
    });
    return aiConsentPending;
  }
  /* Ворота для aiFetch: true — можна слати. ai = {bg, uses} з opts.ai.
     Вимкнено — без шторки (людина сама так вирішила). Запит несе закритий
     розділ (uses) — не йде. Згоди нема: дія людини — питаємо шторкою,
     фоновий запит (bg) — тихо не йде. */
  async function aiConsentGate(ai){
    ai=ai||{};
    const o=aiPrivGet(), bg=!!ai.bg;
    if(o.off) throw aiOffError(true,bg);
    const closed=(Array.isArray(ai.uses)?ai.uses:[]).find(k=>o.deny[k]);
    if(closed) throw aiSectionError(closed,bg);
    if((+o.consent||0)>=AI_CONSENT_VER) return true;
    if(bg) throw aiOffError(false,true);
    if(await aiConsentSheet()) return true;
    throw aiOffError(false);
  }

  /* ── «Ще → AI і приватність» ── */
  /* ══════════ НАЛАШТУВАННЯ СПАРКА — одна шторка (09.12.2026, рішення Ярослава) ══════════
     Раніше: «Ще → AI і приватність» (згода й розділи), «⋯/Меню» чату (режим, голос, памʼять, сон),
     утримання кнопки «голос» (диктор). Тепер усе про помічника — тут, а «Ще → AI і приватність»
     і «Меню → Налаштування» відкривають цю саму шторку. Дані ті самі: ai_privacy_v1, режим чату
     (aiChatSave), ai_voice (prefSet) — нових ключів і сховищ нема. Режим, голос, памʼять і
     напарника питаємо у 15-flow-spot.js / 13-pets.js через window.* — якщо їх нема, рядок не малюємо. */
  function aiPrivacySheet(){
    const old=document.querySelector('.aip-sheet'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='asheet aip-sheet';
    const fn=n=>typeof window[n]==='function'?window[n]:null;
    const sw=(k,on,emo,t,d)=>'<button class="aip-tg" data-aip-tg="'+k+'" role="switch" aria-checked="'+(on?'true':'false')+'">'
      +'<span class="aip-ic">'+emo+'</span><span class="aip-tx"><b>'+t+'</b><small>'+d+'</small></span><span class="aip-sw"></span></button>';
    const row=(k,emo,t,d,cls)=>'<button class="aip-tg aip-row'+(cls?' '+cls:'')+'" data-aip-go="'+k+'">'
      +'<span class="aip-ic">'+emo+'</span><span class="aip-tx"><b>'+t+'</b><small>'+d+'</small></span><span class="aip-chev" aria-hidden="true">›</span></button>';
    const pet=(()=>{ try{ return esc(aiName()); }catch(_){ return 'AI Core'; } })();
    const L=(uk,en)=>{ try{ return (window.flowLang&&window.flowLang()==='en')?en:uk; }catch(_){ return uk; } };   // uk/en парами (09.12.2026)
    const paint=()=>{
      const o=aiPrivGet(), ok=(+o.consent||0)>=AI_CONSENT_VER;
      let at=''; try{ if(o.at) at=i18n.fmtDate(new Date(o.at),{day:'numeric',month:'numeric',year:'numeric'}); }catch(_){}
      const status=o.off ? i18n.t('aip.stOff')
        : ok ? i18n.t('aip.stOk',{at:at?' '+at:''})
        : i18n.t('aip.stNo');
      const auto=fn('aiModeGet')?!!window.aiModeGet():null;
      const voice=fn('aiVoiceIsOn')?!!window.aiVoiceIsOn():null;
      const wakeBtn=document.getElementById('fdvWakeAi');
      const mem=fn('aiMemCount')?window.aiMemCount():null;
      const chatOpen=!!document.getElementById('aiScr');
      ov.innerHTML='<div class="asheet-in aip-in" role="dialog" aria-label="'+L('Налаштування помічника','Assistant settings')+'">'
        +'<div class="asheet-grip"></div>'
        +'<div class="asheet-title">'+L('Налаштування','Settings')+' · '+pet+'</div>'
        +'<div class="asheet-sub">'+status+'</div>'
        +(auto===null?'':'<div class="aip-lbl">'+L('Як змінює дані','How it changes data')+'</div>'
          +'<div class="aip-mode" role="group" aria-label="'+L('Як помічник змінює дані','How the assistant changes data')+'">'
          +'<button type="button" data-aip-mode="ask" aria-pressed="'+(!auto)+'" class="'+(auto?'':'on')+'">'+L('Питати','Ask')+'</button>'
          +'<button type="button" data-aip-mode="auto" aria-pressed="'+auto+'" class="'+(auto?'on':'')+'">'+L('Авто','Auto')+'</button></div>'
          +'<small class="aip-hint">'+(auto?L('Зміни робить одразу — кожну можна скасувати.','Makes changes right away — each one can be undone.'):L('Перед кожною зміною покаже, що саме зміниться, і чекатиме твого «так».','Shows each change first and waits for your yes.'))+'</small>')
        +'<div class="aip-lbl">'+L('Що бачить','What it sees')+'</div>'
        +sw('ai',!o.off,'✨',i18n.t('aip.helper'),o.off?i18n.t('aip.helperOff'):i18n.t('aip.helperOn'))
        +AI_PRIV_SECTIONS.map(s=>sw(s.k,!o.deny[s.k],s.emo,i18n.t('aip.s.'+s.k),i18n.t('aip.sd.'+s.k))).join('')
        +'<details class="aip-det"><summary>'+i18n.t('aip.what')+'</summary>'+aiPrivWhatHTML()+'</details>'
        +(voice===null&&!wakeBtn?'':'<div class="aip-lbl">'+L('Голос','Voice')+'</div>'
          +(voice===null?'':sw('voice',voice,'🔊',L('Озвучувати відповіді','Read answers aloud'),voice?L('Увімкнено — відповіді читає голос','On — answers are read aloud'):L('Вимкнено','Off')))
          +(wakeBtn?sw('wake',wakeBtn.classList.contains('on'),'🎙',L('Виклик голосом','Voice call'),L('Скажи імʼя помічника — і він слухає','Say the assistant’s name and it listens')):''))
        +'<div class="aip-lbl">'+L('Памʼять і AI Core','Memory and AI Core')+'</div>'
        +(fn('aiMemSheetOpen')?row('mem','🧠',L('Памʼять','Memory'),(mem==null?'':mem+L(' фактів · ',' facts · '))+L('що помічник знає про тебе','what the assistant knows about you')):'')
        +(fn('petPickerSheet')?row('pet','🐾',pet,L('обрати котика','choose a cat')):'')
        +(chatOpen&&fn('aiClearAskOpen')?'<div class="aip-lbl">'+L('Історія','History')+'</div>'+row('clear','🗑',L('Очистити цей чат…','Clear this chat…'),L('спершу спитає','asks first'),'aip-danger'):'')
        +(ok ? '<button class="asheet-item danger" data-aip-revoke><span class="tx"><span class="lab2">'+i18n.t('aip.revoke')+'</span>'
                +'<span class="sub2">'+i18n.t('aip.revokeSub')+'</span></span></button>'
             : '')
        +'<button class="asheet-cancel">'+i18n.t('ut.done')+'</button>'
        +'</div>';
      ov.querySelectorAll('[data-aip-tg]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.aipTg;
        if(k==='voice'){ if(fn('aiVoiceSet')) window.aiVoiceSet(!window.aiVoiceIsOn()); }
        else if(k==='wake'){
          const w=document.getElementById('fdvWakeAi'); if(w) w.click();
          // без згоди вмикання спершу питає шторкою: перемикач домальовуємо, коли людина відповіла
          const a=window.__fdWake&&window.__fdWake.asking&&window.__fdWake.asking();
          if(a&&a.then) a.then(paint,paint);
        }
        else { const o2=aiPrivGet(); if(k==='ai') o2.off=!o2.off; else o2.deny[k]=!o2.deny[k]; aiPrivSet(o2); }
        try{ window.platform.haptic('light'); }catch(_){}
        paint();
      });
      ov.querySelectorAll('[data-aip-mode]').forEach(b=>b.onclick=()=>{ if(fn('aiModeSet')) window.aiModeSet(b.dataset.aipMode==='auto'); paint(); });
      ov.querySelectorAll('[data-aip-go]').forEach(b=>b.onclick=()=>{
        const g=b.dataset.aipGo; ov.remove();
        if(g==='mem') window.aiMemSheetOpen();
        else if(g==='pet') window.petPickerSheet();
        else if(g==='clear') window.aiClearAskOpen();
      });
      const rv=ov.querySelector('[data-aip-revoke]');
      if(rv) rv.onclick=()=>{ const o2=aiPrivGet(); o2.consent=0; o2.at=''; aiPrivSet(o2); paint(); };
      ov.querySelector('.asheet-cancel').onclick=()=>ov.remove();
    };
    paint();
    ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
    document.body.appendChild(ov);
  }
  try{ window.aiPrivacySheet=aiPrivacySheet; window.aiAllowed=aiAllowed; window.aiQuietHint=aiQuietHint; }catch(_){}
