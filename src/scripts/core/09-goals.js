  /* ============ GOALS (План на рік) ============ */
  let goalsData={ year:new Date().getFullYear(), mission:'', pointA:'', pointB:'', pathMode:'flow', tab:'goals', goals:[],
    planner:{ scope:'week', tasks:[], blocks:[] } };
  const GKEY='goals_data';
  function saveGoals(){ try{ const p=window.storage.set(GKEY,JSON.stringify(goalsData),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }

  /* ═══════════ AI-СТАРТ: Точка А/Б → готова система (цілі+кроки+розклад+конверти) ═══════════
     Ключ API живе НЕ тут, а на проксі (Cloudflare Worker) — сюди вписується лише URL проксі. */
  const AI_EP_KEY='ai_endpoint';
  const AI_EP_DEFAULT='https://flowai.life-yaroslav-kril.workers.dev';
  function aiEndpoint(){ try{ return (localStorage.getItem(AI_EP_KEY)||'').trim() || AI_EP_DEFAULT; }catch(_){ return AI_EP_DEFAULT; } }
  /* Запит до AI-воркера з пропуском. Воркер може вимагати вхід (токен сесії
     Supabase), щоб чужі люди не ганяли платну модель за наш рахунок. Якщо
     людина увійшла — додаємо «Authorization: Bearer …».
     Старий воркер цього заголовка ще не знає, і браузер тоді відмовляє на
     CORS-перевірці (TypeError). На такий випадок повторюємо запит без токена
     і до перезапуску його не шлемо — AI не зникає, доки воркер не оновлено.
     Якщо ж після цього воркер відповів 401 (новий, з вимогою входу) — знову
     шлемо з токеном. */
  let aiAuthOff=false;
  async function aiFetch(url,opts){
    opts=opts||{};
    /* Згода на AI (37-ai-privacy.js): усі шляхи до моделі й голосу йдуть
       сюди, тож одна перевірка закриває всі. opts.ai = {bg, uses}: bg —
       фоновий запит (без згоди тихо не йде, шторки нема), uses — розділи,
       чиї дані несе запит (закритий — не йде). Без згоди на дію людини —
       шторка; «Не зараз» чи вимкнений AI — запит не виходить (помилка з
       human/aiOff). Винятків нема: Фото дня більше не ходить на воркер. */
    const ai=opts.ai; if(ai){ opts=Object.assign({},opts); delete opts.ai; }
    await aiConsentGate(ai);
    const folderPayload=!!ai?.uses?.includes('folders');
    /* 529 — Anthropic перевантажений, зазвичай на секунду-дві: один тихий повтор, і лише
       тоді людина бачить «AI зараз перевантажений» (GAP2-4). */
    let r=await aiFetchOnce(url,opts,folderPayload);
    if(r&&r.status===529){ await new Promise(res=>setTimeout(res,1500)); r=await aiFetchOnce(url,opts,folderPayload); }
    return r;
  }
  // мережева відмова fetch (не відповідь сервера) — позначка e.net: людина побачить «немає інтернету» (BUGS-5)
  function aiNetFetch(url,opts){
    return fetch(url,opts).catch(e=>{ if(e&&e.name!=='AbortError'){ try{ e.net=true; }catch(_){} } throw e; });
  }
  async function aiFetchOnce(url,opts,folderPayload){
    let tok='';
    try{ if(typeof window.sbAccessToken==='function') tok=await window.sbAccessToken(); }catch(_){}
    const send=(options,net=aiNetFetch)=>{
      if(folderPayload){
        if(aiSectionOff('folders')) throw aiSectionError('folders');
        if(!aiConsentOk()) throw aiOffError(aiPrivGet().off);
      }
      return net(url,options);
    };
    if(!tok) return send(opts);
    const withTok=Object.assign({},opts,{headers:Object.assign({},opts.headers||{},{Authorization:'Bearer '+tok})});
    if(aiAuthOff){
      const r=await send(opts);
      if(r.status!==401) return r;
      aiAuthOff=false; return send(withTok);
    }
    try{ return await send(withTok,fetch); }
    catch(e){
      if(e && (e.name==='AbortError'||e.aiOff)) throw e;
      const r=await send(opts);   // впаде й це — значить, справді нема мережі
      aiAuthOff=true; return r;
    }
  }
  try{ window.aiFetch=aiFetch; }catch(_){}
  /* Адреса AI мусить бути в connect-src політики безпеки (CSP у src/index.html),
     інакше чат, голос і розпізнавання тихо не відповідатимуть — а адреса ще й
     синхронізується на інші пристрої. Тому чужу адресу не зберігаємо і кажемо чому. */
  function aiEpAllowed(u){
    try{
      const m=document.querySelector('meta[http-equiv="Content-Security-Policy"]'); if(!m) return true;
      const cs=(String(m.content).match(/connect-src([^;]*)/)||[])[1]; if(!cs) return true;
      const o=new URL(u).origin;
      return cs.trim().split(/\s+/).some(x=>x.replace(/\/$/,'')===o);
    }catch(_){ return false; }
  }
  function aiConfig(cb){
    inputModal({title:'AI endpoint (URL твого Worker-проксі)', value:aiEndpoint(),
      placeholder:AI_EP_DEFAULT, onOk:(v)=>{
        const t=(v||'').trim();
        if(t && !aiEpAllowed(t)){
          try{ plToast('Цю адресу застосунок не пропустить (правила безпеки) — адресу AI не змінено'); }catch(_){}
          return;
        }
        prefSet(AI_EP_KEY,t); if(cb) cb();
      }});
  }
  /* Поле «адреса AI-проксі» — інструмент розробника: людині кнопка лише показує адресу воркера
     й підказує «перевір URL», якого вона не ставила (BUGP-3). Тому — лише власнику в dev-режимі
     (flow_dev=1 чи акаунт розробника, upDevOn у 30-upgrade.js) і ніколи на native. */
  function aiProxyUiOn(){ try{ return !window.FLOW_NATIVE && !!(window.upDevOn&&window.upDevOn()); }catch(_){ return false; } }
  function aiSheetClose(){ const ov=document.getElementById('aiOv'); if(ov) ov.remove(); }
  function aiStartSheet(){
    const g=goalsData;
    aiSheetClose();
    const ov=document.createElement('div'); ov.className='ai-ov'; ov.id='aiOv';
    const A=(g.pointA||'').trim(), B=(g.pointB||'').trim();
    const LT=ylLetter().text.trim();
    if(LT){
      // лист із точки Б — головне джерело плану; А/Б лишились лише для тих, хто листа ще не писав
      ov.innerHTML=`<div class="ai-sheet"><h3>✨ Розкласти лист на рік</h3>
        <div class="sub">З листа згенерується чернетка: цілі з реченням, до якого вони ведуть, віхи по місяцях до ${esc(ylDateTxt(ylDate(ylLetter())))}, розклад у Планері, конверти. Ти переглянеш і вибереш, що взяти.</div>
        <div class="ai-ab"><b style="color:var(--hab)">Лист</b><p>${esc(LT.length>320?LT.slice(0,320)+'…':LT)}</p></div>
        <div id="aiBody"></div>
        <div class="ai-actions" id="aiActs">
          <button class="pri" data-aigen>✨ Розкласти з AI</button>
          <button class="sec" data-ailocal>📝 Базова чернетка без AI</button>
          ${aiProxyUiOn()?'<button class="ghost" data-aicfg>⚙️ Проксі підключено · змінити</button>':''}
          <button class="ghost" data-aiclose>Закрити</button>
        </div></div>`;
    } else if(!A||!B){
      ov.innerHTML=`<div class="ai-sheet"><h3>✨ AI-старт</h3>
        <div class="sub">Спершу напиши лист із точки Б — від себе через рік: як минає день, що є, що змінилось. З нього збереться вся система.</div>
        <div class="ai-actions"><button class="pri" data-ailetter>Написати лист</button><button class="sec" data-aiclose>Пізніше</button></div></div>`;
    } else {
      ov.innerHTML=`<div class="ai-sheet"><h3>✨ Зібрати систему</h3>
        <div class="sub">З твоїх Точок А і Б згенерується чернетка: цілі з кроками, розклад у Планері, конверти в Грошах. Ти переглянеш і вибереш, що застосувати.</div>
        <div class="ai-ab"><b style="color:var(--owe,#e86e6e)">Точка А</b><p>${esc(A)}</p></div>
        <div class="ai-ab"><b style="color:var(--hab)">Точка Б</b><p>${esc(B)}</p></div>
        <div id="aiBody"></div>
        <div class="ai-actions" id="aiActs">
          <button class="pri" data-aigen>✨ Згенерувати з AI</button>
          <button class="sec" data-ailocal>📝 Базова чернетка без AI</button>
          ${aiProxyUiOn()?'<button class="ghost" data-aicfg>⚙️ Проксі підключено · змінити</button>':''}
          <button class="ghost" data-aiclose>Закрити</button>
        </div></div>`;
    }
    ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
    document.body.appendChild(ov);
    ov.querySelectorAll('[data-aiclose]').forEach(b=>b.onclick=()=>ov.remove());
    { const lb=ov.querySelector('[data-ailetter]'); if(lb) lb.onclick=()=>{ ov.remove(); ylEdit(); }; }
    const cfg=ov.querySelector('[data-aicfg]'); if(cfg) cfg.onclick=()=>aiConfig(()=>{ aiStartSheet(); });
    const loc=ov.querySelector('[data-ailocal]'); if(loc) loc.onclick=()=>aiPreview(aiLocalDraft(),'чернетка без AI');
    const gen=ov.querySelector('[data-aigen]'); if(gen) gen.onclick=()=>{
      aiGenerate();
    };
  }
  async function aiGenerate(){
    const body=document.getElementById('aiBody'), acts=document.getElementById('aiActs');
    if(!body) return;
    if(acts) acts.style.display='none';
    body.innerHTML=`<div class="ai-load"><div class="orb"></div>Збираю систему з твоїх Точок…</div>`;
    try{
      const g=goalsData;
      const sys='Ти — тренер застосунку Frequency. З опису Точки А (стан зараз) і Точки Б (бажаний стан) людини склади стартову систему. '
        +'Відповідай ВИКЛЮЧНО валідним JSON без markdown, без пояснень, українською. Схема: '
        +'{"goals":[{"emoji":"🎯","name":"назва цілі","steps":["крок 1","крок 2","крок 3"],"schedule":{"dows":[1,3,6],"h":19,"endH":20,"title":"назва блоку"}}],'
        +'"envelopes":[{"name":"назва конверта","emoji":"🛟","goal":1500}]}. '
        +'Правила: 3-5 цілей, у кожної 3-5 конкретних кроків (перший — виконуваний сьогодні). schedule додавай лише де доречний регулярний блок; dows: 0=неділя…6=субота; h/endH — години 0-24. '
        +'1-2 конверти. Реалістично, без води, кроки — дії, не побажання.';
      let usr='Точка А: '+(g.pointA||'')+'\nТочка Б: '+(g.pointB||'')+'\nВже є цілей: '+(g.goals||[]).length;
      let sysOut=sys;
      const L=ylLetter();
      if(L.text.trim()){
        // лист із точки Б: кожна ціль веде до речення листа і має віхи по місяцях
        const from=ymdLocal().slice(0,7), to=ylDate(L).slice(0,7);
        sysOut='Ти — тренер застосунку Frequency. Людина написала лист від себе з майбутнього (точка Б). '
          +'Знайди в листі речення, що описують бажані зміни, і для кожного склади ціль з віхами по місяцях. '
          +'Відповідай ВИКЛЮЧНО валідним JSON без markdown, без пояснень, українською. Схема: '
          +'{"goals":[{"emoji":"🎯","name":"назва цілі","sentence":"дослівний фрагмент листа","steps":["крок 1","крок 2","крок 3"],'
          +'"months":[{"ym":"'+from+'","t":"віха місяця"}],"schedule":{"dows":[1,3,6],"h":19,"endH":20,"title":"назва блоку"}}],'
          +'"envelopes":[{"name":"назва конверта","emoji":"🛟","goal":1500}]}. '
          +'Правила: 3-5 цілей; sentence — ДОСЛІВНО скопійований шматок листа (без змін, без лапок), до якого веде ціль; '
          +'months — від '+from+' до '+to+' у форматі РРРР-ММ, одна коротка вимірювана віха на місяць (до 50 символів), не обовʼязково кожен місяць, найважче — ближче до кінця; '
          +'кроки — 3-5 конкретних дій, перший виконуваний сьогодні; schedule лише де доречний регулярний блок (dows 0=нд..6=сб); '
          +'конверти 0-2, лише якщо в листі є гроші чи покупки. Реалістично, без води.';
        usr='Лист (дата точки Б '+ylDate(L)+'):\n'+L.text.slice(0,4000)+'\n\nЗараз: '+ymdLocal()+'. Вже є цілей: '+(g.goals||[]).length;
      }
      const res=await aiFetch(aiEndpoint(),{ method:'POST', headers:{'content-type':'application/json'},
        body:JSON.stringify({ system:sysOut, messages:[{role:'user',content:usr}] }) });
      if(!res.ok) throw await aiHttpError(res);   // 11-ai-flow.js: вхід, ліміт, «перевантажений» — людськими словами
      const data=await res.json();
      let txt='';
      if(Array.isArray(data.content)) txt=data.content.filter(x=>x&&x.type==='text').map(x=>x.text).join('\n');
      else if(typeof data.text==='string') txt=data.text;
      txt=(txt||'').replace(/```json|```/g,'').trim();
      const draft=JSON.parse(txt);
      if(!draft||!Array.isArray(draft.goals)||!draft.goals.length) throw new Error('порожня відповідь');
      aiPreview(draft,'AI-чернетка');
    }catch(e){
      if(!(e&&e.aiOff)) console.error('aiGenerate',e);
      // aiHumanError (11-ai-flow.js): «немає інтернету» / «перевантажений» / «не вдалося», без «перевір URL проксі»
      body.innerHTML=`<div class="ai-load">${esc(aiHumanError(e))}<br>Можна взяти базову чернетку без AI.</div>`;
      if(acts) acts.style.display='';
    }
  }
  // фолбек без AI: розумні дефолти з ключових слів Точок
  function aiLocalDraft(){
    const g=goalsData;
    const LT=ylLetter().text;
    const t=((g.pointA||'')+' '+(g.pointB||'')+' '+LT).toLowerCase();
    const sents=ylSentences(LT);
    // число біля слова: «5000 підписників», «10 продажів» (12.10.2026 — мета місії з листа, а не порожня)
    const numNear=re=>{ const m=t.match(new RegExp('(\\d[\\d\\s]{0,6})\\s*(?:'+re+')')); return m?String(+m[1].replace(/\s/g,'')):''; };
    const lvl=(t.match(/\b([abc][12])\b/i)||[])[1];
    // правило: слова-ключі → місія; реченням стає перше речення листа з таким словом; fold — як зветься папка цієї сфери
    const rules=[
      [/англ|english|b1|b2|c1/, {emoji:'🇬🇧',name:'Англійська'+(lvl?' — '+lvl.toUpperCase():' — стабільний ритм'), to:lvl?lvl.toUpperCase():'', fold:/англ|english/,
        steps:['Обрати курс або підручник','20 хв у перерві — 4 тижні поспіль','Пробний тест рівня'],
        schedule:{dows:[1,3,6],h:19,endH:20,title:'Англійська'}}],
      [/бренд|підписник|instagram|інстаграм|tiktok|тікток|аудитор/, {emoji:'✨',name:'Особистий бренд'+(numNear('підписник')?' — '+numNear('підписник')+' підписників':''), from:numNear('підписник')?'0':'', to:numNear('підписник'), fold:/бренд|блог|instagram|інстаграм/,
        steps:['Обрати формат і платформу','Перші 10 публікацій без оцінки якості','Ритм 3 публікації на тиждень'],
        schedule:{dows:[1,3,5],h:8,endH:8.5,title:'Публікація'}}],
      [/app store|appstore|застосун|додаток|програм|стартап/, {emoji:'📱',name:'Вихід в App Store', fold:/frequency|застосун|додаток|програм|app/,
        steps:['Бета для 10 друзів (TestFlight)','Подати на рев\'ю Apple','Перші платні користувачі'],
        schedule:{dows:[1,2,3,4,5],h:21,endH:22.5,title:'Розробка'}}],
      [/shopify|etsy|магазин|продаж|продаю|продаються/, {emoji:'🛍',name:'Продажі'+(numNear('продаж')?' — '+numNear('продаж')+' на місяць':''), from:numNear('продаж')?'0':'', to:numNear('продаж'), fold:/shopify|etsy|магазин|продаж/,
        steps:['Відкрити магазин і виставити перші роботи','Перші 3 продажі','Ритм нових робіт щотижня'],
        schedule:{dows:[6,0],h:11,endH:13,title:'Магазин'}}],
      [/борг|кредит|debt/, {emoji:'💶',name:'Вийти з боргів', fold:/борг|гроші|фінанс/,
        steps:['Зібрати всі борги в одному місці (Гроші → Борги)','Зафіксувати платіж/міс — тапни картку «Вільний від боргу»','Закрити найдорожчий борг першим']}],
      [/спорт|зал|біг|трену|тіло/, {emoji:'💪',name:'Тіло та енергія', fold:/спорт|здоров|тіло/,
        steps:['Обрати 2 фіксовані дні тренувань','4 тижні без пропусків (мікроверсія 15 хв рятує)','Сон 7+ годин'],
        schedule:{dows:[1,4],h:18,endH:19,title:'Спорт'}}],
      [/блог|контент|відео|youtube|reels|build|марафон/, {emoji:'📹',name:'Контент build-in-public', fold:/блог|контент/, skipIf:/бренд|підписник/,
        steps:['Зафіксувати формат і платформу','Перші 10 постів без оцінки якості','Ритм 3 пости/тиждень'],
        schedule:{dows:[2,4,0],h:20,endH:21,title:'Пост у блог'}}],
      [/сон|сплю|спати|00:00|недосип/, {emoji:'😴',name:'Сон 7+ годин',
        steps:['Лягати до 00:00','Вечірній блок «підготовка до сну» 23:15','14 днів поспіль'],
        schedule:{dows:[0,1,2,3,4,5,6],h:23,endH:23.5,title:'Підготовка до сну'}}],
      [/\bai\b|аі|ші|модел|нейро/, {emoji:'🤖',name:'Освоїти AI-інструменти',
        steps:['Обрати 1 інструмент на місяць','2 практики/тиждень по 45 хв','Перший реальний результат — у блог']}]
    ];
    const goals=[];
    rules.forEach(([re,gd])=>{ if(!re.test(t)||(gd.skipIf&&gd.skipIf.test(t))) return;
      const s=sents.find(x=>re.test(x.toLowerCase())); if(s) gd.sentence=s;
      // папка сфери з тією ж назвою — щоб місія одразу була в ній (як у редакторі місії)
      if(gd.fold){ try{ const k=Object.keys(folders).find(k=>aiDraftFolder(k)&&gd.fold.test(String(folders[k].name||'').toLowerCase())); if(k) gd.folderKey=k; }catch(_){} }
      goals.push(gd); });
    if(!goals.length) goals.push({emoji:'🎯',name:'Перша ціль на 90 днів',
      steps:['Сформулювати конкретний результат','Розбити на 3 кроки','Перший крок → 📅 у Планер сьогодні']});
    // подушка: «на N місяців» з листа × середні витрати (правило cushion, 49-finlit.js); витрат ще нема — без вигаданого числа
    const envs=[];
    if(/подушк|резерв|запас|доход|витрат|гроші|фінанс/.test(t)){
      const nm=+((t.match(/(\d+)\s*(?:міс|month)/)||[])[1])||3, avg=typeof flAvgSpend==='function'?flAvgSpend():0;
      envs.push({name:'Подушка безпеки',emoji:'🛟',goal:avg>0?Math.round(avg*nm/100)*100:0, note:nm+' '+pluralUk(nm,'місяць','місяці','місяців')+' витрат'});
    }
    return { goals:goals.slice(0,5), envelopes:envs };
  }
  const DOW_SHORT=i18n.live([],()=>i18n.dows('short',{sunFirst:true,lower:true}));   // за мовою, переписується при зміні мови
  function aiPreview(draft,label){
    const body=document.getElementById('aiBody'), acts=document.getElementById('aiActs');
    if(!body) return;
    if(acts) acts.style.display='none';
    window.__aiDraft=draft;
    const items=[];
    (draft.goals||[]).forEach((gd,i)=>{
      const sc=gd.schedule;
      const schTxt=(sc&&Array.isArray(sc.dows)&&sc.dows.length)?
        ' · 🗓 '+sc.dows.map(d=>DOW_SHORT[d]||'').filter(Boolean).join('·')+' о '+String(Math.floor(sc.h)).padStart(2,'0')+':00':'';
      const nMs=aiDraftMonths(gd).length;
      const sent=aiDraftSentence(gd);
      items.push(`<div class="ai-item on" data-aitem="g${i}"><div class="ck">✓</div>
        <div class="tx"><b>${safeEmoji(gd.emoji,'🎯')} ${esc(gd.name||'Ціль')}</b>
        ${sent?`<span class="ai-sent">«${esc(sent.length>90?sent.slice(0,90)+'…':sent)}»</span>`:''}
        <span>${(gd.steps||[]).length} ${pluralUk((gd.steps||[]).length,'крок','кроки','кроків')}${nMs?' · '+nMs+' '+pluralUk(nMs,'віха','віхи','віх'):''}${gd.to?' · мета '+esc(String(gd.to)):''}${schTxt}</span></div></div>`);
    });
    (draft.envelopes||[]).forEach((ed,i)=>{
      items.push(`<div class="ai-item on" data-aitem="e${i}"><div class="ck">✓</div>
        <div class="tx"><b>${safeEmoji(ed.emoji,'✉️')} ${esc(ed.name||'Конверт')}</b>
        <span>конверт у Грошах${ed.goal?' · ціль '+esc(money(parseInt(ed.goal)||0)):(ed.note?' · '+esc(ed.note):'')}</span></div></div>`);
    });
    body.innerHTML=`<div class="sub" style="margin:4px 0 10px">${esc(label||'Чернетка')} — тапни, щоб виключити зайве:</div>
      ${items.join('')}
      <div class="ai-actions">
        <button class="pri" data-aiapply>Застосувати вибране</button>
        <button class="ghost" data-aiback>‹ Назад</button>
      </div>`;
    body.querySelectorAll('[data-aitem]').forEach(el=>el.onclick=()=>{
      el.classList.toggle('on'); el.classList.toggle('off');
      const k=el.dataset.aitem, off=el.classList.contains('off');
      const idx=parseInt(k.slice(1),10);
      if(k[0]==='g'&&draft.goals[idx]) draft.goals[idx]._skip=off;
      if(k[0]==='e'&&draft.envelopes[idx]) draft.envelopes[idx]._skip=off;
    });
    const back=body.querySelector('[data-aiback]'); if(back) back.onclick=()=>aiStartSheet();
    const ap=body.querySelector('[data-aiapply]'); if(ap) ap.onclick=()=>{ aiApplyDraft(draft); };
  }
  /* Відповідь AI — чужі дані: речення беремо, лише якщо воно справді є в листі,
     віхи — лише формату РРРР-ММ у межах «зараз … точка Б», не більше 24. */
  function aiDraftSentence(gd){
    const s=typeof gd.sentence==='string'?gd.sentence.trim().replace(/^[«"']+|[»"']+$/g,''):'';
    return s && ylLetter().text.indexOf(s)>=0 ? s.slice(0,300) : '';
  }
  function aiDraftMonths(gd){
    const from=ymdLocal().slice(0,7), to=ylDate(ylLetter()).slice(0,7);
    return (Array.isArray(gd.months)?gd.months:[])
      .filter(m=>m&&typeof m.ym==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(m.ym)&&m.ym>=from&&m.ym<=to&&String(m.t||'').trim())
      .slice(0,24);
  }
  // папка з чернетки: лише власна видима папка (не «Робота», не службові ключі обʼєкта на кшталт constructor) — чернетку AI теж сюди
  function aiDraftFolder(k){ k=String(k||''); return k&&k!=='work'&&Object.prototype.hasOwnProperty.call(folders,k)&&folders[k]&&folderVisible(k)?k:null; }
  function aiApplyDraft(draft){
    const colors=['#5b8def','#34c77b','#e8843c','#c77dff','#f0b429','#4ecdc4'];
    const p=plData(); const today=plTodayStr();
    let nG=0,nS=0,nE=0;
    (draft.goals||[]).forEach(gd=>{
      if(gd._skip) return;
      const gid='g_ai_'+Date.now()+'_'+Math.random().toString(36).slice(2,5);
      goalsData.goals.push({ id:gid, name:String(gd.name||'Ціль').slice(0,80), emoji:safeEmoji(gd.emoji,'🎯'),
        color:colors[goalsData.goals.length%colors.length],
        steps:(gd.steps||[]).slice(0,7).map(s=>({ id:'st_ai_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
          name:String(s).slice(0,120), done:false })),
        track:{}, days:{}, folderKey:aiDraftFolder(gd.folderKey), open:true,
        ...(gd.from!=null&&String(gd.from)!==''?{from:String(gd.from).slice(0,30)}:{}), ...(gd.to?{to:String(gd.to).slice(0,30)}:{}),
        sentence:aiDraftSentence(gd),
        ms:aiDraftMonths(gd).map((m,mi)=>({ id:'ms_ai_'+Date.now()+'_'+nG+'_'+mi+'_'+Math.random().toString(36).slice(2,5),
          ym:m.ym, t:String(m.t).trim().slice(0,80), done:false })) });
      nG++;
      const sc=gd.schedule;
      if(sc && Array.isArray(sc.dows) && sc.dows.length && typeof sc.h==='number'){
        const h=Math.min(23,Math.max(0,sc.h));
        p.recurring.push({ id:'rt_ai_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
          h:h, endH:Math.min(24,Math.max(h+0.5,(typeof sc.endH==='number'?sc.endH:h+1))),
          t:String(sc.title||gd.name||'Блок').slice(0,60), c:'', tag:'', folder:'',
          link:{type:'habit', goalId:gid, goalName:String(gd.name||'')},
          repeat:{type:'custom', dows:sc.dows.map(Number).filter(d=>d>=0&&d<=6)},
          startDate:today, active:true });
        nS++;
      }
    });
    (draft.envelopes||[]).forEach(ed=>{
      if(ed._skip) return;
      envelopes.push({ id:'env_ai_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
        name:String(ed.name||'Конверт').slice(0,60), emoji:safeEmoji(ed.emoji,'✉️'),
        color:colors[envelopes.length%colors.length], goal:parseInt(ed.goal)||0,
        saved:0, ops:[], kind:'ціль', link:'main', linkLabel:'головна папка' });
      nE++;
    });
    saveGoals(); try{ saveEnvelopes(); }catch(_){}
    aiSheetClose();
    try{ renderGoals(); }catch(_){}
    try{ window.platform.haptic('medium'); }catch(_){}
       // Журнал одразу бачить нові місії (раніше — «Ще нема місій» до переходу на іншу вкладку)
    try{ plToast('✨ Створено: '+nG+' '+pluralUk(nG,'ціль','цілі','цілей')+' · '+nS+' '+pluralUk(nS,'розклад','розклади','розкладів')+' · '+nE+' '+pluralUk(nE,'конверт','конверти','конвертів')); }catch(_){}
    // прийшли з майстра «Старт гри» (крок 4) — повертаємось туди, а не губимо майстра; позначка живе 10 хв
    { const t=+window.__jnStartBack||0; window.__jnStartBack=0; if(t&&Date.now()-t<600000&&typeof jnStart==='function') setTimeout(()=>{ try{ jnStart(4); }catch(_){} },400); }
  }

  function renderGoals(){
    const body=document.getElementById('goalsBody');
    if(!body) return;
    const g=goalsData;
    const doneCount=g.goals.filter(x=>x.done).length;
    const avg = g.goals.length ? Math.round(g.goals.reduce((s,x)=>s+goalPct(x),0)/g.goals.length) : 0;
    document.getElementById('goalsSub').textContent = `${g.goals.length} ${pluralUk(g.goals.length,'ціль','цілі','цілей')} · ${doneCount} виконано · ${avg}% прогрес`;

    const tabs=[['goals','🎯 Цілі'],['path','🧭 Шлях'],['overview','📊 Огляд'],['q1','Q1'],['q2','Q2'],['q3','Q3'],['q4','Q4']];
    const tabsHtml=tabs.map(([k,l])=>`<button class="gtab ${g.tab===k?'on':''}" data-gtab="${k}">${l}</button>`).join('');

    body.innerHTML=`
      <div class="pl-toplvl"><button data-glvl>📅 Плани</button><button class="on">🎯 Горизонт</button></div>
      <div class="gyear">
        <button class="gyear-nav" data-yr="-1">‹</button>
        <div class="gyear-val">${g.year}</div>
        <button class="gyear-nav" data-yr="1">›</button>
      </div>
      ${ylBlockHtml()}
      <div class="gtabs">${tabsHtml}</div>
      <div id="gTabBody"></div>`;

    body.querySelectorAll('[data-gtab]').forEach(b=>b.onclick=()=>{ g.tab=b.dataset.gtab; saveGoals(); renderGoals(); });
    { const pb=body.querySelector('[data-glvl]'); if(pb) pb.onclick=()=>{ try{ goPlanner(); }catch(e){ console.error('goPlans',e); } }; }
    body.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>{ g.year+=parseInt(b.dataset.yr); saveGoals(); renderGoals(); });
    // лист із точки Б і дорога віх замість місії й Точок А/Б (40-year-letter.js)
    ylBind(body);

    renderGoalsTab();
  }

  /* ===== ЦІЛІ ДНЯ (денний чекліст усередині цілі, варіант 3) ===== */
  function dgDateStr(offset){ const d=new Date(); d.setDate(d.getDate()+(offset||0)); return ymdLocal(d); }
  function dgWeekDates(){ const out=[]; const now=new Date(); const dow=(now.getDay()+6)%7; // Mon=0
    const mon=new Date(now); mon.setDate(now.getDate()-dow);
    for(let i=0;i<7;i++){ const d=new Date(mon); d.setDate(mon.getDate()+i); out.push(ymdLocal(d)); } return out; }
  /* ═══ Карта звичок (07.12.2026) ═══
     Звичка = поле цілі habit:{name,start}. Відмітки — ті самі gl.track[ds]=true, що й у сітці картки цілі й у автозасвітці
     dgSync: одне джерело, тож дві сітки не розходяться, а Журнал далі рахує досвід за track. Пишемо лише після тапу. */
  let hmYm='';   // місяць, який показано (лише цього пристрою, у дані не пишеться)
  function hmStreak(gl,todayStr){
    const st=(gl.habit&&gl.habit.start)||''; let n=0, d=new Date(todayStr+'T12:00:00');
    for(let i=0;i<400;i++){ const ds=ymdLocal(d); if(st&&ds<st) break;
      if(gl.track&&gl.track[ds]) n++; else if(ds!==todayStr) break;   // сьогодні ще можна відмітити — серію не рве
      d.setDate(d.getDate()-1); }
    return n;
  }
  function hmHTML(goals,todayStr){
    const ym=hmYm||todayStr.slice(0,7), y=+ym.slice(0,4), m=+ym.slice(5,7), days=new Date(y,m,0).getDate();
    const names=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
    const rows=(goals||[]).filter(gl=>gl&&gl.habit&&String(gl.habit.name||'').trim()).map(gl=>{
      const st=gl.habit.start||todayStr, col=safeColor(gl.color,'#5b8def'); let on=0, tot=0, cells='', dn='';
      for(let d=1;d<=days;d++){
        const ds=ym+'-'+String(d).padStart(2,'0'), pre=ds<st, fut=ds>todayStr, done=!!(gl.track&&gl.track[ds]);
        if(!pre&&!fut){ tot++; if(done) on++; }
        dn+=`<span class="${ds===todayStr?'td':''}">${d}</span>`;
        const cls=pre?'pre':fut?'fut':done?'on':'';
        cells+=`<button type="button" class="hb-c ${cls}${ds===todayStr?' td':''}" ${pre||fut?'disabled':`data-hbm="${esc(gl.id)}|${ds}"`} aria-pressed="${done}" aria-label="${esc(gl.habit.name)}, ${d} ${names[m-1].toLowerCase()}"></button>`;
      }
      const isNow=ym===todayStr.slice(0,7), tdOn=!!(gl.track&&gl.track[todayStr]), canToday=isNow&&todayStr>=st;
      return `<div class="hb-card" style="--c:${col}">
        <div class="hb-top"><span class="hb-dot"></span><b>${esc(gl.habit.name)}</b><span class="hb-sum">${on} з ${tot}${ym===todayStr.slice(0,7)?' · серія '+hmStreak(gl,todayStr):''}</span></div>
        <small class="hb-goal">${esc(gl.name||'')}</small>
        <div class="hb-scr" data-hbscr="${isNow?'1':''}"><div class="hb-dn">${dn}</div><div class="hb-cells">${cells}</div></div>
        ${canToday?`<button type="button" class="hb-big${tdOn?' on':''}" data-hbm="${esc(gl.id)}|${todayStr}">${tdOn?'✓ Сьогодні зроблено':'Відмітити сьогодні'}</button>`:''}
      </div>`; }).join('');
    const empty=`<div class="hb-empty">Додай звичку до цілі — кнопка «+ Звичка» в її картці — і тут зʼявиться карта місяця.</div>`;
    return `<div class="hb-wrap"><div class="hb-head"><b>Карта звичок</b>
      <div class="hb-mo"><button type="button" data-hbstep="-1" aria-label="Попередній місяць">‹</button><span>${names[m-1]}${y!==+todayStr.slice(0,4)?' '+y:''}</span><button type="button" data-hbstep="1" aria-label="Наступний місяць">›</button></div></div>
      ${rows||empty}</div>`;
  }
  function dgListFor(gl,ds){ if(!gl.days) gl.days={}; if(!Array.isArray(gl.days[ds])) gl.days[ds]=[]; return gl.days[ds]; }
  // синхронізація: коли ВСІ денні цілі дня виконані → засвітити трекер today + 1 авто-крок (раз)
  function dgSync(gl,ds,todayStr){
    if(ds!==todayStr) return;            // авто-перенос лише за фактичний сьогоднішній день
    const list=dgListFor(gl,ds);
    if(!gl.track) gl.track={};
    const allDone = list.length>0 && list.every(it=>it.done);
    if(allDone){
      // день закрито → лише клітинка трекера. Авто-кроків «✅ День закрито» більше не пишемо (12.10.2026):
      // перевірка if(!gl._autoStep) пускала їх раз за життя цілі, а один такий «крок» давав місії без кроків 100%.
      // Ритм днів видно з трекера й з jnRhythm (41-journal.js); старі авто-кроки лишаються в даних, але не рахуються.
      gl.track[ds]=true;
      gl._autoStep=ds;   // мітка «цю клітинку засвітив dgSync» — щоб гілка нижче гасила лише її, а не ручні позначки
    } else {
      // якщо день розкрили назад (додали нову ціль) — гасимо клітинку й прибираємо авто-крок цього дня
      if(gl._autoStep===ds){
        gl.steps=(gl.steps||[]).filter(s=>!(s.auto && s.name.includes(ds)));
        gl._autoStep=null;
        delete gl.track[ds];
      }
    }
  }
  function dayGoalsBlock(gl,todayStr){
    const view=gl._dayView||'today';
    const ds = view==='tom' ? dgDateStr(1) : todayStr;
    const segs=[['today','Сьогодні'],['tom','Завтра'],['week','Тиждень']];
    const segHtml=segs.map(([k,l])=>`<button class="${view===k?'on':''}" data-dgview="${esc(gl.id)}|${k}">${l}</button>`).join('');

    if(view==='week'){
      const week=dgWeekDates(); const dowS=['Пн','Вт','Ср','Чт','Пт','Сб','Нд'];
      let total=0, done=0;
      const rows=week.map((wd,i)=>{
        const list=dgListFor(gl,wd); total+=list.length; done+=list.filter(x=>x.done).length;
        const cnt=list.length; const dn=list.filter(x=>x.done).length;
        const isToday=wd===todayStr;
        return `<div class="dg-item">
          <span class="dg-tx" style="${isToday?'font-weight:800':''}">${dowS[i]} · ${wd.slice(8)}.${wd.slice(5,7)}</span>
          <span class="dg-push ${cnt&&dn===cnt?'on':''}">${dn}/${cnt}</span></div>`;
      }).join('');
      const pct=total?Math.round(done/total*100):0;
      return `<div class="dgoals">
        <div class="dgoals-h"><span>🎯</span><span class="dh-t">Цілі дня</span><span class="dh-c">${done}/${total} за тиждень</span></div>
        <div class="dg-seg">${segHtml}</div>
        <div class="dg-prog"><i style="width:${pct}%"></i></div>
        ${rows||'<div class="dg-empty">Порожньо</div>'}
        <div class="dg-note">Тиждень — лише огляд. Додавай цілі у «Сьогодні» / «Завтра».</div>
      </div>`;
    }

    const list=dgListFor(gl,ds);
    const done=list.filter(x=>x.done).length;
    const pct=list.length?Math.round(done/list.length*100):0;
    const itemsHtml = list.length ? list.map(it=>`
      <div class="dg-item ${it.done?'done':''}" data-dgitem="${esc(gl.id)}|${ds}|${esc(it.id)}">
        <span class="dg-ck">✓</span>
        <span class="dg-tx">${esc(it.text)}</span>
        ${ds===todayStr?`<button class="dg-push ${it.done?'on':''}" data-dgpush="${esc(gl.id)}|${ds}|${esc(it.id)}" title="Занести в трекер вручну">↑</button>`:''}
        <span class="dg-del" data-dgdel="${esc(gl.id)}|${ds}|${esc(it.id)}">×</span>
      </div>`).join('') : `<div class="dg-empty">Цілей на ${view==='tom'?'завтра':'сьогодні'} ще нема</div>`;

    return `<div class="dgoals">
      <div class="dgoals-h"><span>🎯</span><span class="dh-t">Цілі дня</span><span class="dh-c">${done}/${list.length}</span></div>
      <div class="dg-seg">${segHtml}</div>
      <div class="dg-prog"><i style="width:${pct}%"></i></div>
      ${itemsHtml}
      <div class="dg-add">
        <input type="text" placeholder="Додати ціль на ${view==='tom'?'завтра':'сьогодні'}…" data-dgadd="${esc(gl.id)}|${ds}">
        <button data-dgaddbtn="${esc(gl.id)}|${ds}">+</button>
      </div>
      ${ds===todayStr?'<div class="dg-note">Закриєш усі — трекер засвітить сьогодні + додасть крок. «↑» — вручну.</div>':''}
    </div>`;
  }

  // ── вибір папки для цілі: список існуючих + нова + без папки ──
  function pickFolderForGoal(onPick,title){   // title — для інших кличів (щоденник 22-diary.js)
    const existing=document.getElementById('goalFolderSheet'); if(existing) existing.remove();
    const sheet=document.createElement('div');
    sheet.className='fmenu-sheet on-top'; sheet.id='goalFolderSheet';   // кличуть і з вікна місії — мусить лягти над ним
    // службову «Роботу» (на Огляді її не видно) не пропонуємо — як і у виборі блоку «Папка»
    const keys=(typeof order!=='undefined'?order:Object.keys(folders)).filter(k=>k!=='work' && folders[k] && folderVisible(k));
    const rows=keys.map(k=>{
      const f=folders[k];
      return `<button class="gfp-row" data-gfk="${esc(k)}">
        <span class="gfp-em">${safeEmoji(f.emoji,'📁')}</span>
        <span class="gfp-nm">${esc(f.name||'Папка')}</span>
        <span class="gfp-chev">›</span></button>`;
    }).join('');
    sheet.innerHTML=`<div class="fmenu-in">
      <div class="fmenu-grip"></div>
      <div class="fmenu-title">${esc(title||'Куди привʼязати місію?')}</div>
      <button class="gfp-row gfp-new" data-gfnew="1"><span class="gfp-em">➕</span><span class="gfp-nm">Нова папка</span></button>
      ${rows?`<div class="gfp-sec">Існуючі папки</div>${rows}`:''}
      <button class="gfp-row gfp-none" data-gfnone="1"><span class="gfp-em">○</span><span class="gfp-nm">Без папки</span></button>
    </div>`;
    document.body.appendChild(sheet);
    const close=()=>sheet.remove();
    sheet.onclick=(e)=>{ if(e.target===sheet) close(); };
    sheet.querySelectorAll('[data-gfk]').forEach(b=>b.onclick=()=>{ close(); onPick(b.dataset.gfk); });
    sheet.querySelector('[data-gfnone]').onclick=()=>{ close(); onPick(null); };
    sheet.querySelector('[data-gfnew]').onclick=()=>{
      close();
      inputModal({ title:'Нова папка', placeholder:'Назва папки', emoji:true, emojiVal:'📁',
        onOk:(nm,emojiVal)=>{
          // папки ще не прочитано — інакше saveFolders запише заглушку з однією новою папкою (як 16-dashboard.js:1190)
          if(foldersLoaded!==true){ try{ plToast('Папки ще завантажуються — спробуй за мить'); }catch(_){} return; }
          const used=order.length;
          const key='f_'+Date.now();
          const em=(emojiVal!==undefined?emojiVal:'📁');
          folders[key]={ key, c:FOLDER_COLORS[used%FOLDER_COLORS.length],
            emoji:em, icon:folderIconFor(em),
            name:(nm||('Папка '+(used+1))), pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[] };
          order.push(key); saveFolders();
          try{ renderDashboard(); }catch(_){}
          onPick(key);
        }});
    };
  }

  function renderGoalsTab(){
    const c=document.getElementById('gTabBody'); if(!c) return;
    const g=goalsData;
    if(g.tab==='planner'){ g.tab='goals'; }
    if(g.tab==='path'){ renderPath(c); return; }
    const rootHtml=`<div class="groot"><div class="groot-info">
      <div class="groot-h">🌱 Корінь екосистеми</div>
      <div class="groot-d">Цілі — основа. Кожна ціль породжує кроки та зʼєднує папки в єдину систему.</div></div>
      <div class="groot-flow">
        <div class="grf"><div class="grf-n">${g.goals.length}</div><div class="grf-l">🎯 Цілі</div></div>
        <span class="grf-arr">→</span>
        <div class="grf"><div class="grf-n">${g.goals.reduce((s,x)=>s+((x.steps||[]).length),0)}</div><div class="grf-l">📋 Кроки</div></div>
        <span class="grf-arr">→</span>
        <div class="grf"><div class="grf-n">${Object.keys(folders).length}</div><div class="grf-l">📁 Папки</div></div>
      </div></div>`;

    const monthShort=['Січ','Лют','Бер','Кві','Тра','Чер','Лип','Сер','Вер','Жов','Лис','Гру'];
    const dowShort=['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
    const now=new Date(); const todayStr=ymdLocal(now);
    const my=now.getFullYear(), mm=now.getMonth();
    const daysInMonth=new Date(my,mm+1,0).getDate();
    const mo=[];
    for(let d=1;d<=daysInMonth;d++){
      const dt=new Date(my,mm,d);
      // ymdLocal, а не toISOString: dt — місцева північ, у Києві це ще вчорашній день за UTC,
      // і вся сітка з'їжджала на день (галочка «сьогодні» стояла на завтрашній клітинці)
      mo.push({ day:d, dow:dowShort[dt.getDay()], ds:ymdLocal(dt) });
    }

    const goalsHtml=g.goals.map(gl=>{
      const steps=(gl.steps||[]).filter(s=>s&&!s.auto);   // старі «✅ День закрито» — журнал днів, не кроки
      const doneSteps=steps.filter(s=>s.done).length;
      const pct=goalPct(gl);   // одне правило відсотка з Журналом (41-journal.js)
      const open=!!gl.open;
      const stepsHtml=steps.map(s=>`
        <div class="b-item ${s.done?'done':''}" data-step="${esc(gl.id)}|${esc(s.id)}">
          <span class="b-check">${s.done?'✓':'○'}</span><span class="b-tx">${esc(s.name)}</span>
          ${s.done?'':`<span class="b-plan" data-planstep="${esc(gl.id)}|${esc(s.id)}" title="У Планер сьогодні">📅</span>`}
          <span class="b-del" data-delstep="${esc(gl.id)}|${esc(s.id)}">×</span>
        </div>`).join('') || `<div class="b-empty">Кроків ще нема</div>`;
      const totalDays=mo.length;
      const trackedCount=gl.track?Object.keys(gl.track).filter(k=>k.startsWith(`${my}-${String(mm+1).padStart(2,'0')}`)).length:0;
      const gridHead=`<div class="gtrack-head">${mo.map(d=>`<span class="${d.ds===todayStr?'td-on':''}">${d.dow}<br>${d.day}</span>`).join('')}</div>`;
      const gridRow=`<div class="gtrack-row">${mo.map(d=>{
          const on=gl.track&&gl.track[d.ds];
          const todayCls=d.ds===todayStr?'today':'';
          return `<button class="gtd ${on?'on':''} ${todayCls}" data-track="${esc(gl.id)}|${d.ds}" style="--c:${safeColor(gl.color,'#5b8def')}">${on?'✓':''}</button>`;
        }).join('')}</div>`;
      const dayGoalsHtml = dayGoalsBlock(gl, todayStr);
      const wishCover = gl.wishImg ? `<div class="gnode-cover" data-gwish="${esc(gl.id)}" style="background-image:url('${safeImg(gl.wishImg)}')"><div class="gnode-cover-ov"></div><span class="gnode-cover-tag">✨ з Карти бажань</span></div>` : '';
      return `<div class="gnode ${gl.wishImg?'has-cover':''}" data-goal="${esc(gl.id)}">
        ${wishCover}
        <div class="grow">
          <div class="grow-left">
            <span class="grow-car" data-toggle="${esc(gl.id)}">${open?'▾':'▸'}</span>
            <span class="grow-emoji">${safeEmoji(gl.emoji,'🎯')}</span>
            <div class="grow-info" data-toggle="${esc(gl.id)}">
              <div class="grow-name${gl.folderKey&&folders[gl.folderKey]?' has-folder':''}"${gl.folderKey&&folders[gl.folderKey]?` data-goalfolder="${esc(gl.folderKey)}"`:''}>${esc(gl.name)}${gl.folderKey&&folders[gl.folderKey]?`<span class="gfolder-tag">${safeEmoji(folders[gl.folderKey].emoji,'📁')}</span>`:''}</div>
              <div class="grow-meta">${trackedCount}/${totalDays} · ${pct}%</div>
            </div>
            <span class="grow-del" data-delgoal="${esc(gl.id)}">×</span>
          </div>
          <div class="gtrack" data-scrollme="1">
            ${gridHead}
            ${gridRow}
          </div>
        </div>
        <div class="branch ${open?'open':''}">
          ${dayGoalsHtml}
          ${stepsHtml}
          <button class="b-add" data-addstep="${esc(gl.id)}">+ Крок</button>
          <button class="b-add" data-weekh="${esc(gl.id)}">${(+gl.weekH>0)?'⏱ '+gl.weekH+' год на тиждень'+(window.Capacity?' · зараз '+(Math.round(window.Capacity.weekPlanned(todayStr,gl.id||gl.name)*2)/2)+' год':''):'⏱ Годин на тиждень'}</button>
          <button class="b-add" data-habit="${esc(gl.id)}">${gl.habit&&gl.habit.name?'✎ Звичка: '+esc(gl.habit.name):'+ Звичка'}</button>
        </div>
      </div>`;
    }).join('');

    // ── Стрічка «Карта бажань»: цілі з фото-обкладинкою ──
    const wishGoals=(g.goals||[]).filter(x=>x.wishImg);
    let wishStripHtml='';
    if(wishGoals.length){
      const cards=wishGoals.map(gl=>{
        const pct=goalPct(gl);
        return `<div class="wgs-card" data-wgoal="${esc(gl.id)}" style="background-image:url('${safeImg(gl.wishImg)}')">
          <div class="wgs-ov"></div>
          ${pct>=100?'<div class="wgs-done">✓</div>':''}
          <div class="wgs-foot">
            <div class="wgs-cap">${esc(gl.name)}</div>
            <div class="wgs-bar"><i style="width:${pct}%"></i></div>
          </div>
        </div>`;
      }).join('');
      wishStripHtml=`<div class="wgs-wrap">
        <div class="wgs-head"><span>✨ Карта бажань</span><span class="wgs-cnt">${wishGoals.length} цілей-мрій</span></div>
        <div class="wgs-row">${cards}<button class="wgs-add" data-wgadd="1"><span>＋</span><small>З карти</small></button></div>
      </div>`;
    } else {
      wishStripHtml=`<div class="wgs-wrap">
        <div class="wgs-head"><span>✨ Карта бажань</span></div>
        <button class="wgs-empty" data-wgadd="1">Перетвори мрію на ціль → обери фото з Карти бажань</button>
      </div>`;
    }

    c.innerHTML = rootHtml + wishStripHtml + hmHTML(g.goals,todayStr) + `<div class="gnodes">${goalsHtml}</div>
      <button class="newbtn" id="gNewGoal">+ Нова ціль</button>`;

    // стрічка бажань: тап по картці → відкрити карту (там видно фото+прогрес), кнопка → теж карта
    c.querySelectorAll('[data-wgoal]').forEach(el=>el.onclick=()=>{ try{ goWishes(); }catch(_){} });
    const wgadd=c.querySelector('[data-wgadd]');
    if(wgadd) wgadd.onclick=()=>{ try{ goWishes(); }catch(_){} };
    c.querySelectorAll('[data-gwish]').forEach(el=>el.onclick=(e)=>{ e.stopPropagation(); try{ goWishes(); }catch(_){} });

    // toggle open/close
    c.querySelectorAll('[data-toggle]').forEach(el=>el.onclick=()=>{
      const gl=g.goals.find(x=>x.id===el.dataset.toggle); if(!gl) return;
      gl.open=!gl.open; saveGoals(); renderGoalsTab();
    });
    // ── тап по назві цілі з папкою → відкрити папку + денний трекер ──
    c.querySelectorAll('[data-goalfolder]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      const fk=el.dataset.goalfolder;
      if(folders[fk]){ window.__openDayTrackerInFolder=fk; goFolder(fk); }
    });
    // step check toggle
    c.querySelectorAll('[data-step]').forEach(el=>el.onclick=(e)=>{
      if(e.target.closest('[data-delstep]')) return;
      const [gid,sid]=el.dataset.step.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const st=(gl.steps||[]).find(s=>s.id===sid); if(!st) return;
      st.done=!st.done; saveGoals(); renderGoalsTab();
    });
    c.querySelectorAll('[data-delstep]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      const [gid,sid]=el.dataset.delstep.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const arr=gl.steps||[], i=arr.findIndex(s=>s.id===sid); if(i<0) return;
      const gone=arr[i];
      gl.steps=arr.filter(s=>s!==gone); saveGoals(); renderGoalsTab();
      // «×» біля чекбокса кроку — без підтвердження, тож 5 с на «Повернути»
      flowUndoToast('Крок видалено',()=>{ const a=gl.steps||(gl.steps=[]); a.splice(Math.min(i,a.length),0,gone); saveGoals(); renderGoalsTab(); });
    });
    // ЛАНЦЮГ: крок → блок у Планері
    c.querySelectorAll('[data-planstep]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      const [gid,sid]=el.dataset.planstep.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const st=(gl.steps||[]).find(s=>s.id===sid); if(!st||st.done) return;
      if(typeof plScheduleStep==='function') plScheduleStep(gl,st);
    });
    c.querySelectorAll('[data-addstep]').forEach(el=>el.onclick=()=>{
      const gid=el.dataset.addstep;
      inputModal({title:'Новий крок', placeholder:'Назва кроку', onOk:(v)=>{
        if(!v) return;
        const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
        if(!gl.steps) gl.steps=[];
        gl.steps.push({id:'st_'+Date.now(), name:v, done:false});
        gl.open=true; saveGoals(); renderGoalsTab();
      }});
    });
    // Карта звичок: місяць, відмітка дня, назва звички
    c.querySelectorAll('[data-hbstep]').forEach(el=>el.onclick=()=>{
      const ym=hmYm||todayStr.slice(0,7), d=new Date(+ym.slice(0,4), +ym.slice(5,7)-1+(+el.dataset.hbstep), 1);
      hmYm=ymdLocal(d).slice(0,7); renderGoalsTab(); });
    c.querySelectorAll('[data-hbm]').forEach(el=>el.onclick=()=>{
      const [gid,ds]=el.dataset.hbm.split('|'); const gl=g.goals.find(x=>x.id===gid); if(!gl||!gl.habit||ds>todayStr||ds<(gl.habit.start||'')) return;
      if(!gl.track) gl.track={};
      if(gl.track[ds]) delete gl.track[ds]; else gl.track[ds]=true;
      saveGoals(); renderGoalsTab(); });
    c.querySelectorAll('[data-hbscr="1"]').forEach(el=>{ const t=el.querySelector('.hb-c.td'); if(t) el.scrollLeft=Math.max(0,t.offsetLeft-el.clientWidth/2); });   // сьогодні — посередині
    c.querySelectorAll('[data-weekh]').forEach(el=>el.onclick=()=>{
      const gl=g.goals.find(x=>x.id===el.dataset.weekh); if(!gl) return;
      inputModal({title:'Годин на тиждень для «'+gl.name+'»', value:(+gl.weekH>0)?String(gl.weekH):'', placeholder:'Напр. 5 (порожньо — без бюджету)', onOk:(v)=>{
        const n=parseFloat(String(v||'').replace(',','.'));
        if(!(n>0)) delete gl.weekH; else gl.weekH=Math.min(80,Math.round(n*2)/2);
        saveGoals(); renderGoalsTab();
      }});
    });
    c.querySelectorAll('[data-habit]').forEach(el=>el.onclick=()=>{
      const gl=g.goals.find(x=>x.id===el.dataset.habit); if(!gl) return;
      inputModal({title:'Звичка до цілі «'+gl.name+'»', value:(gl.habit&&gl.habit.name)||'', placeholder:'Напр. 15 хв англійська (порожньо — прибрати звичку)', onOk:(v)=>{
        v=String(v||'').trim().slice(0,60);
        if(!v){ delete gl.habit; }   // відмітки в track не чіпаємо — вони й у сітці цілі
        else gl.habit={ name:v, start:(gl.habit&&gl.habit.start)||todayStr };
        saveGoals(); renderGoalsTab();
      }});
    });
    // weekly track toggle
    c.querySelectorAll('[data-track]').forEach(el=>el.onclick=()=>{
      const [gid,ds]=el.dataset.track.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      if(!gl.track) gl.track={};
      if(gl.track[ds]) delete gl.track[ds]; else gl.track[ds]=true;
      saveGoals(); renderGoalsTab();
    });
    // ── цілі дня: перемикач Сьогодні/Завтра/Тиждень ──
    c.querySelectorAll('[data-dgview]').forEach(el=>el.onclick=()=>{
      const [gid,view]=el.dataset.dgview.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      gl._dayView=view; gl.open=true; saveGoals(); renderGoalsTab();
    });
    // ── цілі дня: чек/розчек ──
    c.querySelectorAll('[data-dgitem]').forEach(el=>el.onclick=(e)=>{
      if(e.target.closest('[data-dgpush]')||e.target.closest('[data-dgdel]')) return;
      const [gid,ds,iid]=el.dataset.dgitem.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const it=dgListFor(gl,ds).find(x=>x.id===iid); if(!it) return;
      it.done=!it.done; dgSync(gl,ds,todayStr); saveGoals(); renderGoalsTab();
    });
    // ── цілі дня: ручний перенос «↑» (позначає виконаною й синхронізує) ──
    c.querySelectorAll('[data-dgpush]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      const [gid,ds,iid]=el.dataset.dgpush.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const it=dgListFor(gl,ds).find(x=>x.id===iid); if(!it) return;
      it.done=true; dgSync(gl,ds,todayStr); saveGoals(); renderGoalsTab();
    });
    // ── цілі дня: видалити пункт ──
    c.querySelectorAll('[data-dgdel]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      const [gid,ds,iid]=el.dataset.dgdel.split('|');
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      const before=dgListFor(gl,ds).slice();
      gl.days[ds]=before.filter(x=>x.id!==iid);
      dgSync(gl,ds,todayStr); saveGoals(); renderGoalsTab();
      if(before.length!==gl.days[ds].length)
        flowUndoToast('Пункт видалено',()=>{ gl.days[ds]=before; dgSync(gl,ds,todayStr); saveGoals(); renderGoalsTab(); });
    });
    // ── цілі дня: додати пункт ──
    function dgAdd(gid,ds,val){
      const gl=g.goals.find(x=>x.id===gid); if(!gl||!val.trim()) return;
      dgListFor(gl,ds).push({ id:'dg_'+Date.now(), text:val.trim(), done:false });
      gl.open=true; dgSync(gl,ds,todayStr); saveGoals(); renderGoalsTab();
    }
    c.querySelectorAll('[data-dgaddbtn]').forEach(el=>el.onclick=()=>{
      const [gid,ds]=el.dataset.dgaddbtn.split('|');
      const inp=c.querySelector(`[data-dgadd="${gid}|${ds}"]`);
      if(inp) dgAdd(gid,ds,inp.value);
    });
    c.querySelectorAll('[data-dgadd]').forEach(el=>el.onkeydown=(e)=>{
      if(e.key==='Enter'){ const [gid,ds]=el.dataset.dgadd.split('|'); dgAdd(gid,ds,el.value); }
    });
    c.querySelectorAll('[data-delgoal]').forEach(el=>el.onclick=()=>{
      const gid=el.dataset.delgoal;
      const gl=g.goals.find(x=>x.id===gid); if(!gl) return;
      // гроші в конверті цілі («Мій рік», 57-my-plan.js) чи скарбничці призу (44-prizes.js) — спершу повернути, як у Журналі
      const held=(typeof mrSaved==='function'?mrSaved(gl):0)+(typeof pzSaved==='function'?pzSaved(gl):0);
      if(held>0){ flowAlert('У конверті цієї цілі лежить '+money(held)+'. Спершу поверни гроші в Гаманець (сторінка цілі в Журналі → «Мій рік») — тоді ціль можна видалити.', 'Ціль із грошима'); return; }
      confirmSheet({
        title:'Видалити ціль?',
        sub:'«'+gl.name+'»'+(gl.wishId?' · бажання залишиться в Карті.':''),
        okLabel:'Видалити',
        onOk:()=>{
          if(typeof mrUnlinkWishes==='function') mrUnlinkWishes(gl);   // усі фото цілі лишаються в Карті, але знову «вільні»
          else if(gl.wishId){ const w=wishes.find(x=>x.id===gl.wishId); if(w){ delete w.goalId; saveWishes(); } }
          g.goals=g.goals.filter(x=>x.id!==gid); saveGoals(); renderGoalsTab();
        }
      });
    });
    const nb=document.getElementById('gNewGoal');
    if(nb) nb.onclick=()=>{
      inputModal({title:'Нова ціль', placeholder:'Назва цілі', emoji:true, emojiVal:'🎯', onOk:(name,emojiVal)=>{
        if(!name) return;
        const colors=['#5b8def','#34c77b','#e8843c','#c77dff','#f0b429','#4ecdc4'];
        const idx=g.goals.length;
        pickFolderForGoal((folderKey)=>{
          g.goals.push({ id:'g_'+Date.now(), name, emoji:(emojiVal!==undefined?emojiVal:'🎯'),
            color:colors[idx%colors.length], steps:[], track:{}, days:{}, folderKey:folderKey||null, open:true });
          saveGoals(); renderGoalsTab();
        });
      }});
    };
    // auto-scroll month tracks to today
    c.querySelectorAll('[data-scrollme]').forEach(el=>{
      const todayBtn=el.querySelector('.gtd.today');
      if(todayBtn){ try{ el.scrollLeft = Math.max(0, todayBtn.offsetLeft - 60); }catch(_){} }
    });
  }


