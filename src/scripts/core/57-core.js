  /* ════════ Frequency Core (57-core.js, 16.11.2026) — «знімок життя» ════════
     Задум погоджено 16.11.2026, варіант В, етап 0 (схема — у чаті сесії):
       модулі (Гаманець, Цілі, Фокус, Журнал, Папки) → Core.snapshot() → відчуття
       «відстань до мети» (етап 1), «ранок з Коучем» (етап 2), «записав → розійшлося» (етап 3).
     Правила ядра:
       • Лише ЧИТАЄ. Жодного storage.set, save*() чи зміни глобальних масивів — тому
         нових ключів у FLOW_KEYS нема і даним нічого не загрожує.
       • «Не прочитано» ≠ «порожньо» (урок зникання папок 24.09): кожен розділ має
         ready — чи справді його ключ прочитано зі сховища (storeKeyReady). Поки
         ready:false, числам розділу вірити не можна — показуй «ще звіряється».
       • Розділ, що впав із помилкою, стає null, а не нулями: нуль — це відповідь,
         null — «не знаю».
       • Правило грошей те саме, що в Гаманці й Журналі (wlAgg / wlMonthOps), щоб
         ядро й екрани ніколи не показували різні суми.
     Файл останній за номером, хоча його читатимуть інші: Core.snapshot() кличуть
     уже після завантаження всіх файлів, тож порядок виконання не ламається. */
  (function(){
    const CORE_VERSION=1;
    function coreReady(key){ try{ return typeof window.storeKeyReady!=='function'||window.storeKeyReady(key)===true; }catch(_){ return false; } }
    function corePart(fn){ try{ return fn(); }catch(err){ try{ console.warn('Core: розділ не зібрано', err); }catch(_){} return null; } }

    /* Сума конверта без побічних дій. envSaved() (08-finance.js:18) не годиться:
       вона мігрує старий конверт (додає запис «Старт» з новим id) і пише e.saved. */
    function coreEnvSaved(e){
      if(!Array.isArray(e.ops)) return +e.saved||0;
      return e.ops.reduce((s,o)=>s+(o&&o.t==='in'?+o.amount||0:-(+(o&&o.amount)||0)),0);
    }
    function coreMoney(){
      const ym=ymLocal(), m=wlAgg(wlMonthOps(ym)), d=wlDebtTotals();
      return {
        ready: coreReady('fin_ops'),
        cur: mainCur(),
        month: {ym, inc:m.inc, out:m.out, net:m.inc-m.out},
        balance: walletBalance(),
        debts: {owe:d.owe, owed:d.owed, otherCur:d.other},
        envelopes: (envelopes||[]).filter(Boolean).map(e=>({name:String(e.name||''), saved:coreEnvSaved(e), goal:+e.goal||0}))
      };
    }
    function coreGoals(){
      const list=(goalsData.goals||[]).filter(g=>g&&jnStatus(g)!=='archive').map(g=>{
        const st=(g.steps||[]).filter(Boolean);
        return {id:String(g.id||''), name:String(g.name||''), emoji:g.emoji||'🎯', role:jnRole(g), status:jnStatus(g),
          steps:st.length, done:st.filter(s=>s.done).length, pct:corePart(()=>goalPct(g))||0};
      });
      let pointB=false;
      try{ pointB=!!(ylLetter().text||'').trim(); }catch(_){}
      if(!pointB) pointB=!!String(goalsData.pointB||'').trim();
      return {ready: coreReady('goals_data'), pointB, list};
    }
    function coreDay(){
      const ds=ymdLocal(), bl=jnDayBlocks(ds);
      return {ready: coreReady('goals_data'), ds, blocks:bl.length, done:bl.filter(b=>b&&b.done).length,
        streak: plStreak(), focusToday: fcHadToday()};
    }
    function coreWeek(){
      const p=plData(); let blocks=0, done=0;
      for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()-i);
        const l=Array.isArray(p.blocksByDay[ymdLocal(d)])?p.blocksByDay[ymdLocal(d)]:[];
        blocks+=l.length; done+=l.filter(b=>b&&b.done).length; }
      return {ready: coreReady('goals_data'), blocks, done};
    }
    function coreDiary(){
      const st=diaStreakCalc();
      return {ready: coreReady('diary_entries_v1'), today: diaHasEntry(ymdLocal()), streak: st.s};
    }
    function coreNotes(){
      return {ready: coreReady('folders_cfg')&&coreReady('chats_v1'),
        folders: Object.keys(folders||{}).length, chats: (chats||[]).length};
    }

    /* ── Граф (етап 1, 17.11.2026): ціль — центр, до неї привʼязане все інше ──
       Звʼязки беруться з наявних полів, формат даних не змінюється:
         кроки — goal.steps (без авто-кроків, як jnPct); гроші — op.goalId (wlAgg з gid);
         час — block.link.goalId за 7 днів; папка — goal.folderKey (moOwnFolder); чати — chat.folders. */
    function coreGoalLinks(g){
      const gid=String(g.id||''), ym=ymLocal();
      const st=(g.steps||[]).filter(s=>s&&!s.auto);
      const next=st.find(s=>!s.done&&s.name);
      const m=wlAgg(wlMonthOps(ym), gid);
      const p=plData(); let blocks=0, done=0;
      for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()-i);
        const l=Array.isArray(p.blocksByDay[ymdLocal(d)])?p.blocksByDay[ymdLocal(d)]:[];
        l.forEach(b=>{ if(b&&b.link&&String(b.link.goalId||'')===gid){ blocks++; if(b.done) done++; } }); }
      const fk=(g.folderKey&&moOwnFolder(g.folderKey))?String(g.folderKey):'';
      let ch=[]; try{ if(fk) ch=chatsForFolder(fk).map(c=>({id:String(c.id), name:String(c.name||'')})); }catch(_){}
      return {
        steps:{done:st.filter(s=>s.done).length, total:st.length, next:next?String(next.name):'', nextId:next&&next.id!=null?String(next.id):''},
        money:{ready:coreReady('fin_ops'), ym, inc:m.inc, out:m.out, net:m.inc-m.out},
        time:{blocks, done},
        folder:fk?{key:fk, name:String((folders[fk]&&folders[fk].name)||''), emoji:String((folders[fk]&&folders[fk].emoji)||'')}:null,
        chats:ch
      };
    }
    function graph(){
      const goals=(goalsData.goals||[]).filter(g=>g&&g.id&&jnStatus(g)!=='archive')
        .sort((a,b)=>(jnRole(a)==='main'?0:1)-(jnRole(b)==='main'?0:1)||(jnStatus(a)==='active'?0:1)-(jnStatus(b)==='active'?0:1))
        .map(g=>({id:String(g.id), name:String(g.name||''), emoji:g.emoji||'', color:safeColor(g.color,''),
          role:jnRole(g), status:jnStatus(g), pct:corePart(()=>goalPct(g))||0, links:corePart(()=>coreGoalLinks(g))}));
      return {v:CORE_VERSION, ready:coreReady('goals_data'), goals};
    }

    /* Один знімок на зараз. Нічого не кешує: дешевий, кличте коли треба. */
    function snapshot(){
      return {
        v: CORE_VERSION,
        at: new Date().toISOString(),
        money: corePart(coreMoney),
        goals: corePart(coreGoals),
        day:   corePart(coreDay),
        week:  corePart(coreWeek),
        diary: corePart(coreDiary),
        notes: corePart(coreNotes)
      };
    }
    window.Core={ version:CORE_VERSION, snapshot, graph, goalPct:(g)=>goalPct(g) };   // goalPct — єдине правило % цілі

    /* ── Core.prefs (оболонка, етап 2, 28.11.2026) — один список налаштувань ──
       Не нове сховище, а ОПИС наявних налаштувань: де кожне живе, як його
       прочитати і чиєю ж функцією змінити. Нових ключів у FLOW_KEYS нема;
       set() кличе ті самі setTheme / petHiddenSet / setUiMode / flowSetLang, що
       й кнопки в «Ще», — тож шлях запису один і синк не змінюється.
       Хто читає: пошук у «Ще» (kw — слова, за якими рядок знаходиться),
       а далі Флоу («зроби світлу тему») і лінзи Огляду.
       Додаєш налаштування в «Ще» — опиши його тут і постав рядку data-pref. */
    const PREFS=[
      { id:'theme', title:'Тема', sec:'look', sync:true, kw:['тема','світла','темна','нічна','кольори','dark','light','theme'],
        get:()=> (window.flowThemeIsDark&&window.flowThemeIsDark()) ? 'dark' : 'light',
        label:v=> v==='dark'?'Темна':'Світла',
        set:v=>{ if(v!=='dark'&&v!=='light') return false; window.flowThemeSetDark(v==='dark'); return true; } },
      /* 14.12.2026: колір акценту. Лише цей пристрій (сирий fq_accent, у хмару не їде); '' — без кольору (інверсія 13.12, типово). */
      { id:'accent', title:'Колір акценту', sec:'look', sync:false, kw:['колір','акцент','кольори','синій','фіолетовий','бурштиновий','без кольору','color','accent','blue','violet','amber'],
        get:()=> (window.flowAccent&&window.flowAccent())||'',
        label:v=> ({blue:'Синій', violet:'Фіолетовий', amber:'Бурштиновий'})[v]||'Без кольору',
        set:v=>{ if(typeof v!=='string'||typeof window.flowAccentSet!=='function') return false; return window.flowAccentSet(v); } },
      { id:'game', title:'Гра', sec:'look', sync:true, kw:['гра','герой','режим','lite','pro','сховати гру'],
        get:()=> window.uiMode==='lite' ? 'lite' : 'pro',
        label:v=> v==='lite'?'Сховано':'На виду',
        set:v=>{ if(v!=='lite'&&v!=='pro') return false; window.setUiMode(v); return true; } },
      { id:'pet', title:'Показувати котика', sec:'look', sync:true, kw:['котик','напарник','кіт','пет','pet'],
        get:()=> !(typeof window.petHidden==='function' && window.petHidden()),
        label:v=> v?'Увімкнено':'Вимкнено',
        set:v=>{ if(typeof v!=='boolean') return false; window.petHiddenSet(!v); return true; } },
      { id:'folderview', title:'Папки на Огляді', sec:'look', sync:true, kw:['папки','огляд','галерея','секції','бенто','плитки','обкладинка'],
        get:()=>{ try{ return localStorage.getItem('folderview')||''; }catch(_){ return ''; } },
        label:v=> ({gallery:'Галерея', sections:'Секції', bento:'Бенто', rows:'Рядки', list:'Список', mag:'Журнал'})[v]||'Галерея' },
      /* мова — сирий lang_pref, у хмару САМЕ не їде (див. коментар реєстру в 01-base.js) */
      { id:'lang', title:'Мова', sec:'look', sync:false, kw:['мова','англійська','українська','language','english'],
        get:()=> (window.flowLang&&window.flowLang())||'uk',
        label:v=> v==='en'?'English':'Українська',
        set:v=>{ if(v!=='uk'&&v!=='en') return false; window.flowSetLang(v); return true; } },
      /* 14.12.2026: з якого екрана відкривається застосунок. Лише цей пристрій (сирий sc_start, у хмару не їде): 'home' — Огляд, інакше — AI Core
         (82-start-core.js). Вкладка Огляду «при запуску» (hometab_start) сильніша: якщо вона обрана, стартує Огляд незалежно від цього. */
      { id:'start', title:'Відкривати застосунок у', sec:'look', sync:false, kw:['старт','запуск','відкривати','початковий екран','огляд','ai core','головний екран','start','launch','home'],
        get:()=>{ try{ return localStorage.getItem('sc_start')==='home'?'home':'ai'; }catch(_){ return 'ai'; } },
        label:v=> v==='home'?'Огляд':'AI Core',
        set:v=>{ if(v!=='ai'&&v!=='home') return false; try{ if(v==='home') localStorage.setItem('sc_start','home'); else localStorage.removeItem('sc_start'); }catch(_){ return false; } return true; } },
      /* 02.12.2026: три налаштування зі шторки «Твій напарник» і шапки Флоу. Синк — prefCatchup
         у 14-react.js / 15-flow-spot.js; set() кличе ті самі функції, що й кнопки. */
      { id:'fx', title:'Ефекти дій', sec:'pet', sync:true, kw:['ефекти','анімація','реакції','емодзі','вібрація','effects'],
        get:()=> frMode(),
        label:v=> ({full:'Усі', subtle:'Тихі', off:'Вимкнено'})[v]||'Усі',
        set:v=>{ if(v!=='full'&&v!=='subtle'&&v!=='off') return false; frModeSet(v); return true; } },
      { id:'fxsay', title:'Фрази котика', sec:'pet', sync:true, kw:['фрази','підказки','котик говорить','репліки'],
        get:()=> frSayOn(),
        label:v=> v?'Увімкнено':'Вимкнено',
        set:v=>{ if(typeof v!=='boolean') return false; frSaySet(v); return true; } },
      { id:'voice', title:'Голос AI Core', sec:'ai', sync:true, kw:['голос','озвучка','читати вголос','tts','voice'],
        get:()=> !!(window.aiVoiceIsOn && window.aiVoiceIsOn()),
        label:v=> v?'Увімкнено':'Вимкнено',
        set:v=>{ if(typeof v!=='boolean' || !window.aiVoiceSet) return false; window.aiVoiceSet(v); return true; } }
    ];
    function prefFind(id){ return PREFS.find(p=>p.id===id)||null; }
    // sync — чи їде налаштування на інші пристрої (false = лише цей пристрій)
    function prefRead(p){ try{ const v=p.get(); return {id:p.id, title:p.title, sec:p.sec, sync:p.sync!==false, value:v, label:p.label?p.label(v):String(v), canSet:!!p.set}; }
                          catch(err){ return {id:p.id, title:p.title, sec:p.sec, sync:p.sync!==false, value:null, label:'—', canSet:!!p.set}; } }
    window.Core.prefs={
      list: ()=> PREFS.map(prefRead),
      get:  (id)=>{ const p=prefFind(id); return p?prefRead(p):null; },
      kw:   (id)=>{ const p=prefFind(id); return p?p.kw.slice():[]; },
      set:  (id,v)=>{
        const p=prefFind(id);
        if(!p) return {ok:false, why:'нема такого налаштування'};
        if(!p.set) return {ok:false, why:'це налаштування змінюють у його шторці'};
        try{ if(p.set(v)===false) return {ok:false, why:'недопустиме значення'}; }
        catch(err){ return {ok:false, why:String(err&&err.message||err)}; }
        try{ if(typeof window.renderSettingsCard==='function') window.renderSettingsCard(); }catch(_){}
        return {ok:true, value:prefRead(p).value};
      }
    };
  })();
