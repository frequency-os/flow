  /* ════════ Frequency Core — реєстр дій (60-core-actions.js, 17.11.2026) ════════
     Етап 2 задуму (prompts/frequency-core.md). Кожна дія, що ЗАПИСУЄ дані, описана
     тут один раз, і її однаково кличе кнопка людини і (з етапу 3) агент Флоу:
         Core.run('money.expense', {amount:300, label:'Кава', goalId:'g1'}, {by:'human'})
     Один шлях для всіх:
       1. ready  — ключі дії справді прочитано зі сховища (storeKeyReady). Ні → нічого не пишемо,
                   кажемо «ще звіряється». «Не прочитано» ≠ «порожньо» (урок 24.09).
       2. check  — поля перевірено й приведено до формату, який пишуть наявні екрани.
       3. by:'flow' → шторка «Так / Ні» (aiToolConfirm, 12-ai-agent.js) — без «Так» запису нема.
       4. run    — запис НАЯВНИМИ save-функціями (saveFinOps, saveFolders, saveGoals, envAddOp, saveBoard):
                   формат даних той самий, нових ключів сховища нема.
       5. undo   — «Скасувати» 5 с (flowUndoToast, 23-board.js); журнал у сховищі — етап 3 (рішення А).
     Усі записи — з дії людини (тап) або після її «Так»: автоматичних записів тут нема,
     тож saveFolders() без {auto:true} — правильно. 57-core.js лишається «лише читає». */
  (function(){
    const caLang=()=>{ try{ return (window.flowLang&&window.flowLang())==='en'?'en':'uk'; }catch(_){ return 'uk'; } };
    const CA_T={
      uk:{wait:'Дані ще звіряються з хмарою — спробуй за хвилину', amount:'Вкажи суму', noGoal:'Ціль не знайдено',
        noStep:'Цей крок уже зроблено або його нема', noEnv:'Конверт не знайдено', hasFolder:'У мети вже є папка',
        unknown:'Невідома дія', cancelled:'Скасовано', in:'Дохід', out:'Витрата', folder:n=>'Папка '+n, top:'Поповнення',
        doneIn:(m)=>'Записано +'+m, doneOut:(m)=>'Записано −'+m, doneEnv:(m,n)=>'+'+m+' у «'+n+'»', doneStep:n=>'Крок «'+n+'» зроблено',
        doneFolder:n=>'Папку «'+n+'» створено', flowTitle:'Флоу хоче зробити дію',
        sayIn:(m,l)=>'Дохід '+m+' — «'+l+'»', sayOut:(m,l)=>'Витрата '+m+' — «'+l+'»', sayEnv:(m,n)=>'Покласти '+m+' у конверт «'+n+'»',
        sayStep:(s,g)=>'Відмітити зробленим крок «'+s+'» у цілі «'+g+'»', sayFolder:n=>'Створити папку «'+n+'»',
        noFolder:'Папку не знайдено', noBlocks:'Нема блоків, які можна додати', manyBlocks:n=>'Забагато блоків за раз — до '+n,
        sayBlocks:(f,L)=>'Додати в папку «'+f+'»: '+L, doneBlocks:(n,f)=>'Додано '+n+' в «'+f+'»',
        goalName:'Дай цілі назву', msText:'Напиши, що це за крок', msYm:'Місяць — у форматі РРРР-ММ', msPast:'Цей місяць уже минув',
        doneGoal:n=>'Ціль «'+n+'» створено', doneMs:t=>'Крок «'+t+'» додано',
        // шторка Флоу говорить словами екрана: на сторінці цілі віха називається «крок»
        sayGoal:(n,main,e)=>'Створити ціль '+e+' «'+n+'»'+(main?' — вона стане головною ціллю року':''),
        sayMs:(t,m,g)=>'Додати крок «'+t+'» на '+m+' у ціль «'+g+'»',
        sayMsDone:(t,m,g)=>'Відмітити зробленим крок «'+t+'» ('+m+') у цілі «'+g+'»'},
      en:{wait:'Still syncing with the cloud — try again in a minute', amount:'Enter an amount', noGoal:'Goal not found',
        noStep:'This step is already done or missing', noEnv:'Envelope not found', hasFolder:'This goal already has a folder',
        unknown:'Unknown action', cancelled:'Cancelled', in:'Income', out:'Expense', folder:n=>'Folder '+n, top:'Top-up',
        doneIn:(m)=>'Saved +'+m, doneOut:(m)=>'Saved −'+m, doneEnv:(m,n)=>'+'+m+' to “'+n+'”', doneStep:n=>'Step “'+n+'” done',
        doneFolder:n=>'Folder “'+n+'” created', flowTitle:'Flow wants to act',
        sayIn:(m,l)=>'Income '+m+' — “'+l+'”', sayOut:(m,l)=>'Expense '+m+' — “'+l+'”', sayEnv:(m,n)=>'Put '+m+' into envelope “'+n+'”',
        sayStep:(s,g)=>'Mark step “'+s+'” done in goal “'+g+'”', sayFolder:n=>'Create folder “'+n+'”',
        noFolder:'Folder not found', noBlocks:'No blocks that can be added', manyBlocks:n=>'Too many blocks at once — up to '+n,
        sayBlocks:(f,L)=>'Add to folder “'+f+'”: '+L, doneBlocks:(n,f)=>'Added '+n+' to “'+f+'”',
        goalName:'Give the goal a name', msText:'Say what the step is', msYm:'Month must be YYYY-MM', msPast:'That month has already passed',
        doneGoal:n=>'Goal “'+n+'” created', doneMs:t=>'Step “'+t+'” added',
        sayGoal:(n,main,e)=>'Create goal '+e+' “'+n+'”'+(main?' — it becomes the main goal of the year':''),
        sayMs:(t,m,g)=>'Add step “'+t+'” for '+m+' to goal “'+g+'”',
        sayMsDone:(t,m,g)=>'Mark step “'+t+'” ('+m+') done in goal “'+g+'”'}
    };
    const caT=k=>CA_T[caLang()][k];
    function caReady(keys){ try{ return typeof window.storeKeyReady!=='function'||keys.every(k=>window.storeKeyReady(k)===true); }catch(_){ return false; } }
    const caStr=(v,n)=>String(v==null?'':v).replace(/[\r\n]+/g,' ').trim().slice(0,n);
    const caAmt=v=>Math.round(parseFloat(String(v==null?'':v).replace(',','.'))*100)/100;
    const caGoal=id=>id?(goalsData.goals||[]).find(g=>g&&String(g.id)===String(id))||null:null;
    /* Крок цілі (steps) і віха (ms) шукаємо за id. У записів зі старих версій id могло не бути — тоді дію
       кличуть із місцем у списку (at), а run перед записом дає запису id, щоб «Повернути» знайшло саме його. */
    const caPick=(arr,id,at)=>{
      if(!Array.isArray(arr)) return null;
      if(id!=null&&id!=='') return arr.find(x=>x&&typeof x==='object'&&x.id!=null&&String(x.id)===String(id))||null;
      const i=(at==null||at==='')?-1:+at;
      return (Number.isInteger(i)&&i>=0&&arr[i]&&typeof arr[i]==='object'&&(arr[i].id==null||arr[i].id===''))?arr[i]:null;
    };
    const caOne=v=>String(v==null?'':v).replace(/[\r\n]+/g,' ').replace(/\s+/g,' ').trim();   // у шторку — одним рядком
    const caFresh=()=>{ try{ renderFinance(); }catch(_){} try{ if(typeof wgRefresh==='function') wgRefresh(); }catch(_){} };

    /* ── дії ── поля описані й тут (fields), щоб на етапі 3 з них вийшов опис інструмента для Флоу */
    const ACTIONS={};
    function caMoney(type){
      return {
        id: type==='in'?'money.income':'money.expense',
        fields:{amount:'number>0', label:'text≤80', goalId:'id?', folderKey:'id?', cur:'code?', src:'code?', env:'text?', acc:'id?'},
        keys:['fin_ops','envelopes'],
        check(inp){
          const amount=caAmt(inp.amount); if(!(amount>0&&amount<1e9)) return {why:caT('amount')};
          const label=caStr(inp.label,80)||caStr(inp.env,60)||caT(type);
          const cur=(inp.cur&&curOk(inp.cur)&&inp.cur!==mainCur())?String(inp.cur):'';
          const goalId=(!cur&&inp.goalId&&wlGoal(inp.goalId))?String(inp.goalId):'';
          const folderKey=(inp.folderKey&&wlFolderName(inp.folderKey))?String(inp.folderKey):'';
          const src=(type==='in'&&inp.src&&WL_SRC[inp.src]&&inp.src!=='main')?String(inp.src):'';
          // env — дослівно як назва конверта (без trim): за нею wlMonthCats збирає категорію місяця
          // рахунок (fin_accounts) — лише для головної валюти; невідомий чи основний — без поля
          const acc=(!cur&&inp.acc&&inp.acc!=='main'&&typeof accById==='function'&&accById(String(inp.acc)))?String(inp.acc):'';
          return {val:{amount, label, cur, goalId, folderKey, src, acc, env:String(inp.env==null?'':inp.env).slice(0,60)}};
        },
        say(v){ const m=money(v.amount,v.cur||undefined); return type==='in'?caT('sayIn')(m,v.label):caT('sayOut')(m,v.label); },
        run(v,by){
          // той самий обʼєкт, що й шторка Гаманця (46-wallet.js, wlOpSheet) — порядок полів теж
          const op={ id:Date.now()+'_'+Math.random().toString(36).slice(2,6), type, amount:v.amount, label:v.label, date:ymdLocal(), card:mainCard().id };
          if(v.env) op.env=v.env;
          if(v.cur) op.cur=v.cur; else if(v.goalId) op.goalId=v.goalId;
          if(v.folderKey) op.folderKey=v.folderKey;
          if(v.src) op.src=v.src;
          if(v.acc) op.acc=v.acc;
          if(by==='flow') op._src='ai';
          // дохід закриває відкритий рядок «Зарплата»/ту саму назву в Плані — інакше прогноз додає суму вдруге (47-rules.js)
          if(type==='in'&&typeof rlPlanBindIncome==='function') rlPlanBindIncome(op);
          finOps.push(op); saveFinOps(); caFresh();
          try{ flowReact(type==='in'?'income':'spend',{amount:v.amount}); }catch(_){}
          try{ if(typeof rlOnOp==='function') rlOnOp(op); }catch(err){ console.error('rlOnOp',err); }   // правила: скарбничка / зарплата / бюджет
          const m=money(v.amount,v.cur||undefined);
          return { msg: type==='in'?caT('doneIn')(m):caT('doneOut')(m), op,
            undo(){ const i=finOps.indexOf(op); if(i>=0){ finOps.splice(i,1); saveFinOps(); } caFresh(); } };   // саме цей обʼєкт
        }
      };
    }
    ACTIONS['money.income']=caMoney('in');
    ACTIONS['money.expense']=caMoney('out');

    ACTIONS['envelope.add']={
      id:'envelope.add', fields:{envId:'id', amount:'number>0', label:'text≤60'}, keys:['fin_ops','envelopes'],
      check(inp){
        const e=(envelopes||[]).find(x=>x&&String(x.id)===String(inp.envId)); if(!e) return {why:caT('noEnv')};
        const amount=caAmt(inp.amount); if(!(amount>0&&amount<1e9)) return {why:caT('amount')};
        return {val:{e, amount, label:caStr(inp.label,60)||caT('top')}};
      },
      say(v){ return caT('sayEnv')(money(v.amount,envCur(v.e)||undefined),v.e.name||''); },
      run(v){
        envAddOp(v.e,'in',v.amount,v.label); caFresh();   // envAddOp сам пише конверт і finOps (08-finance.js:27)
        const eop=v.e.ops[0];
        return { msg:caT('doneEnv')(money(v.amount,envCur(v.e)||undefined),v.e.name||''),
          undo(){ if(eop&&eop.id) envDelOp(v.e,eop.id); caFresh(); } };
      }
    };

    /* step.done (переписано 05.12.2026, коли на неї перейшов Флоу — check_step, 12-ai-agent.js).
       check запамʼятовує id, а не сам обʼєкт: поки висить шторка «Так / Ні», цілі можуть перечитатись
       із хмари, і старий обʼєкт уже не той, що піде в сховище. run шукає крок заново і звіряє текст. */
    ACTIONS['step.done']={
      id:'step.done', fields:{goalId:'id', stepId:'id?', at:'int?', expect:'text?'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const st=caPick(g.steps,inp.stepId,inp.at); if(!st||st.done) return {why:caT('noStep')};
        // expect — текст, який бачив той, хто кличе: два записи з однаковим id (старі дані) не дадуть відмітити «сусіда»
        if(inp.expect!=null&&String(st.name||st.t||'')!==String(inp.expect)) return {why:caT('noStep')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), sid:(st.id==null?'':String(st.id)),
          at:g.steps.indexOf(st), name:String(st.name||st.t||'')}};
      },
      say(v){ return caT('sayStep')(caFlowTxt(v.name,120),caFlowTxt(v.gname,80)); },   // крок міг колись створити сам Флоу — у шторку без лапок і невидимих символів
      run(v){
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        const st=caPick(g.steps,v.sid,v.at);
        if(!st||st.done||String(st.name||st.t||'')!==v.name) throw new Error(caT('noStep'));
        if(st.id==null||st.id==='') st.id='st_'+Date.now()+'_'+caRnd();
        const sid=String(st.id);
        st.done=true; saveGoals(); caGoalsFresh();
        return { msg:caT('doneStep')(caOne(v.name)), key:v.gid, ids:{step:sid},
          undo(){ if(!caReady(['goals_data'])) return;   // цілі саме перечитуються — стару копію не пишемо
            const q=jnGoalById(v.gid), x=q?caPick(q.steps,sid):null; if(!x||!x.done) return;
            x.done=false; saveGoals(); caGoalsFresh(); } };
      }
    };

    /* ── goal.create і milestone.add (ядро, етап 3 — «Мої цілі», 04.12.2026) ──
       До цього ціль складали у восьми місцях, і кожне по-своєму: кнопка «＋ Нова ціль» писала роль, статус,
       розклад і бюджет, а Флоу — лише назву й колір. Тепер склад цілі описано тут один раз, і його кличуть
       і кнопка (57-my-plan.js, mrNewGoal), і Флоу (12-ai-agent.js, flowToolGoals). Обʼєкт — поле в поле той,
       що писала кнопка; порядок полів теж. Віха («крок» на сторінці цілі) = {id, ym, t, done} у goal.ms.
       Текст від Флоу (by:'flow') додатково чиститься від лапок і переносів: він іде в шторку «Так / Ні»,
       і модель не повинна «дописати» її іншою ціллю. Нових ключів сховища нема, міграції нема. */
    const caRnd=()=>Math.random().toString(36).slice(2,8);
    // лапки всіх видів і невидимі керівні символи (напрям тексту, нульова ширина) → пробіл; апостроф лишається («пʼять», «п’ять»)
    const caFlowTxt=(v,n)=>String(v==null?'':v)
      .replace(/[\u0000-\u001F\u007F\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF«»"“”„‟‹›《》≪≫＂]+/g,' ')
      .replace(/\s+/g,' ').trim().slice(0,n);
    // місяць для шторки: рік видно завжди, коли він не поточний («грудень 2027», а не просто «грудень»)
    const caMonth=ym=>{ const m=mrMonth(ym,true), y=String(ym).slice(0,4); return (y!==ymdLocal().slice(0,4)&&m.indexOf(y)<0)?m+' '+y:m; };
    const caGoalsFresh=()=>{ try{ renderGoals(); }catch(_){} try{ if(typeof jnRender==='function') jnRender(); }catch(_){}
      try{ if(typeof ypRefresh==='function') ypRefresh(); }catch(_){} };
    const caHasMain=()=>(goalsData.goals||[]).some(g=>g&&jnStatus(g)!=='archive'&&jnRole(g)==='main');

    ACTIONS['goal.create']={
      id:'goal.create', fields:{name:'text≤80', emoji:'emoji?', color:'color?', main:'bool?'}, keys:['goals_data'],
      check(inp,by){
        const name=by==='flow'?caFlowTxt(inp.name,80):caStr(inp.name,80); if(!name) return {why:caT('goalName')};
        const n=Array.isArray(goalsData.goals)?goalsData.goals.length:0;
        // головна ціль одна: не сказали — головною стає перша (як пропонує кнопка і як робить план року пакетом)
        const main=typeof inp.main==='boolean'?inp.main:!caHasMain();
        const emoji=(inp.emoji!==undefined&&inp.emoji!==null&&inp.emoji!=='')?safeEmoji(inp.emoji,'🎯'):'🎯';
        const color=safeColor(inp.color||JN_COLORS[n%JN_COLORS.length],JN_COLORS[0]);
        return {val:{name, emoji, color, main}};
      },
      say(v){ return caT('sayGoal')(v.name, v.main, v.emoji); },
      run(v,by){
        if(!Array.isArray(goalsData.goals)) goalsData.goals=[];
        // Флоу ніколи не знімає «головну» з наявної цілі: якщо поки висіла шторка, головна зʼявилась
        // (синк з іншого пристрою) — нова стає побічною. Людина вибирає сама перемикачем у формі.
        const main=by==='flow'?(v.main&&!caHasMain()):v.main;
        const g={ id:'g_m_'+Date.now()+'_'+caRnd(), steps:[], track:{}, days:{}, open:true, ms:[],
          name:v.name, emoji:v.emoji, color:v.color, role:main?'main':'side', status:'active', from:'', to:'',
          sched:{dows:[], min:45, h:18, start:ymdLocal(), end:'', plan:false}, budget:{hWeek:0, money:0}, reward:null, folderKey:null };
        if(by==='flow') g._src='ai';
        const demoted=[];
        if(main) goalsData.goals.forEach(x=>{ if(x&&jnRole(x)==='main'){ x.role='side'; demoted.push(x); } });
        goalsData.goals.push(g); saveGoals(); caGoalsFresh();
        return { msg:caT('doneGoal')(v.name), key:g.id,
          undo(){
            const i=(goalsData.goals||[]).indexOf(g); if(i<0) return;
            goalsData.goals.splice(i,1);
            // попередня головна знову головна — якщо за цей час головною не зробили іншу
            if(!caHasMain()) demoted.forEach(x=>{ if(goalsData.goals.indexOf(x)>=0) x.role='main'; });
            saveGoals(); caGoalsFresh();
          } };
      }
    };

    ACTIONS['milestone.add']={
      id:'milestone.add', fields:{goalId:'id', t:'text≤80', ym:'YYYY-MM?'}, keys:['goals_data'],
      check(inp,by){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const t=by==='flow'?caFlowTxt(inp.t,80):caStr(inp.t,80); if(!t) return {why:caT('msText')};
        const cur=ymdLocal().slice(0,7), ym=(inp.ym==null||inp.ym==='')?cur:String(inp.ym).trim();
        if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(ym)) return {why:caT('msYm')};
        if(by==='flow'&&ym<cur) return {why:caT('msPast')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), t, ym}};
      },
      say(v){ return caT('sayMs')(v.t, caMonth(v.ym), v.gname); },
      run(v,by){
        // поки людина думала над шторкою, ціль могли видалити
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        if(!Array.isArray(g.ms)) g.ms=[];
        const m={ id:(by==='flow'?'ms_ai_':'ms_m_')+Date.now()+'_'+caRnd(), ym:v.ym, t:v.t, done:false };
        g.ms.push(m); saveGoals(); caGoalsFresh();
        return { msg:caT('doneMs')(v.t), key:v.gid, ids:{ms:m.id},
          undo(){ const q=jnGoalById(v.gid); if(!q||!Array.isArray(q.ms)) return;
            const i=q.ms.indexOf(m); if(i<0) return;
            q.ms.splice(i,1); saveGoals(); caGoalsFresh(); } };
      }
    };

    /* milestone.done (05.12.2026): «крок цілі зроблено» — те саме, що галочка на сторінці цілі
       (jnMsSetDone, 41-journal.js: разом із датою «взято», за нею «Рік» рахує «+N днів»).
       До цього Флоу (check_milestone) писав це сам, повз ядро, і зняти відмітку можна було лише руками. */
    ACTIONS['milestone.done']={
      id:'milestone.done', fields:{goalId:'id', msId:'id?', at:'int?', expect:'text?'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const m=caPick(g.ms,inp.msId,inp.at);
        if(!m||m.done||!/^\d{4}-(0[1-9]|1[0-2])$/.test(m.ym||'')) return {why:caT('noStep')};
        if(inp.expect!=null&&String(m.t||'')!==String(inp.expect)) return {why:caT('noStep')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), mid:(m.id==null?'':String(m.id)),
          at:g.ms.indexOf(m), t:String(m.t||''), ym:String(m.ym)}};
      },
      say(v){ return caT('sayMsDone')(caFlowTxt(v.t,120), caMonth(v.ym), caFlowTxt(v.gname,80)); },
      run(v){
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        const m=caPick(g.ms,v.mid,v.at);
        if(!m||m.done||String(m.t||'')!==v.t) throw new Error(caT('noStep'));
        if(m.id==null||m.id==='') m.id='ms_'+Date.now()+'_'+caRnd();
        const mid=String(m.id);
        jnMsSetDone(m,true); saveGoals(); caGoalsFresh();
        return { msg:caT('doneStep')(caOne(v.t)), key:v.gid, ids:{ms:mid, doneAt:String(m.doneAt||'')},
          undo(){ if(!caReady(['goals_data'])) return;
            const q=jnGoalById(v.gid), x=q?caPick(q.ms,mid):null; if(!x||!x.done) return;
            jnMsSetDone(x,false); saveGoals(); caGoalsFresh(); } };
      }
    };

    ACTIONS['folder.create']={
      id:'folder.create', fields:{name:'text≤60', emoji:'emoji?', parent:'id?', goalId:'id?', tab:'id?'}, keys:['folders_cfg'],
      ready(inp){ return foldersLoaded===true&&(!inp.goalId||caReady(['goals_data'])); },   // папки цієї сесії прочитано
      check(inp){
        const used=order.length;
        const parent=(typeof inp.parent==='string'&&folders[inp.parent])?inp.parent:'';
        const g=inp.goalId?caGoal(inp.goalId):null;
        if(inp.goalId&&!g) return {why:caT('noGoal')};
        if(g&&g.folderKey&&folders[g.folderKey]) return {why:caT('hasFolder')};
        const name=caStr(inp.name,120)||caT('folder')(used+1);
        // як «＋ Папка» (16-dashboard.js, createFolder): порожнє поле — 📁, не передали — по колу;
        // 16 — як maxlength поля емодзі в inputModal (прапор чи «родина» — кілька символів)
        const emoji=inp.emoji!==undefined?(caStr(inp.emoji,16)||'📁'):FOLDER_EMOJIS[used%FOLDER_EMOJIS.length];
        // своя вкладка Огляду (36-chats.js) — лише для папки верхнього рівня; підпапка йде за батьком
        const tab=(!parent&&typeof inp.tab==='string'&&utById(inp.tab))?inp.tab:'';
        return {val:{name, emoji, parent, g, used, tab}};
      },
      say(v){ return caT('sayFolder')(v.name); },
      run(v){
        // кілька папок поспіль (folder_build, 12-ai-agent.js) можуть потрапити в одну мілісекунду —
        // тоді друга затерла б першу; зайнятий ключ отримує випадковий хвіст (як 43-month.js)
        let key='f_'+Date.now();
        while(folders[key]) key='f_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
        folders[key]={ key, c:FOLDER_COLORS[v.used%FOLDER_COLORS.length], emoji:v.emoji, icon:folderIconFor(v.emoji),
          name:v.name, pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[] };
        if(v.parent) folders[key].parent=v.parent;
        if(v.tab) folders[key].tab=v.tab;
        order.push(key);
        saveFolders();
        let prev;
        if(v.g){ prev=v.g.folderKey; v.g.folderKey=key; saveGoals(); }   // «привʼязати місію» = folderKey (54-links.js)
        try{ renderDashboard(); }catch(_){}
        return { msg:caT('doneFolder')(v.name), key,
          undo(){
            if(v.g&&v.g.folderKey===key){ if(prev) v.g.folderKey=prev; else delete v.g.folderKey; saveGoals(); }
            folderDelete(key);   // надгробок + прибирання + запис — як видалення з меню папки
            try{ renderDashboard(); }catch(_){}
          } };
      }
    };

    /* ── block.add (етап 4б реєстру блоків, 03.12.2026) ──
       Додає блоки в кінець сторінки папки: boards[ключ папки] — те, що відкриває goFolder → goSpaceFor.
       Склад кожного блоку — з майстерні Blocks.make (22a-blocks.js), тієї самої, що в меню «＋ Блок».
       Блоки з даними (Blocks.inBoard) — у дошку віджетів сторінки, як робить меню (pgDataInsert):
       наявну, або одну нову. «Флоу AI» не створюється (це питання до Флоу, а не блок); стрічка
       «Підпапки» — одна на сторінку. Запис — наявним saveBoard (звірка з хмарою S2 у 02-storage.js).
       Готовність: папки прочитано (foldersLoaded) і ключ 'board' прочитано — інакше «порожньо»
       тут могло б означати «хмара ще не відповіла», і запис затер би справжню сторінку (урок 24.09). */
    const BA_MAX=12, BA_TXT=2000;
    // у яких блоків текст — їхній зміст (решта тексту не мають: таблиця, віджети, роздільник…)
    // card сюди не входить: нова Картка показує заголовок, а не text — текст лежав би невидимим
    const BA_TEXT={note:1,h1:1,h2:1,h3:1,task:1,bullet:1,num:1,code:1,toggle:1};
    const baWboard=arr=>arr.find(x=>x&&x.type==='board'&&x.wboard&&Array.isArray(x.children))||null;
    const baHasSubs=arr=>JSON.stringify(arr||[]).indexOf('"type":"subs"')>=0;
    const baFresh=fk=>{
      try{ if(boardKey===fk){ syncBlocks(); const pg=document.getElementById('scr-page');
        if(pg&&pg.classList.contains('active')&&typeof window.__pgRender==='function') window.__pgRender(); } }catch(_){}
      try{ renderDashboard(); }catch(_){}
    };
    ACTIONS['block.add']={
      id:'block.add', fields:{folderKey:'id', blocks:'list≤'+BA_MAX+' of {k:Blocks key, text?:text≤'+BA_TXT+'}'}, keys:['board'],
      ready(){ return foldersLoaded===true; },
      check(inp){
        const fk=typeof inp.folderKey==='string'?inp.folderKey:'';
        if(!fk||fk==='fin'||fk==='work'||typeof folderVisible!=='function'||!folderVisible(fk)) return {why:caT('noFolder')};
        const list=Array.isArray(inp.blocks)?inp.blocks:[];
        if(list.length>BA_MAX) return {why:caT('manyBlocks')(BA_MAX)};
        let subs=baHasSubs(boards[fk]);
        const items=[];
        list.forEach(x=>{
          const k=String((x&&x.k)||'');
          if(!window.Blocks||!window.Blocks.get(k)||k==='ai') return;   // лише блоки реєстру; «Флоу AI» — ні
          if(k==='subs'){ if(subs) return; subs=true; }
          const text=BA_TEXT[k]?String((x&&x.text)==null?'':x.text).slice(0,BA_TXT):'';
          items.push({k, text});
        });
        if(!items.length) return {why:caT('noBlocks')};
        return {val:{fk, items, fname:(folders[fk]&&folders[fk].name)||fk}};
      },
      say(v){
        const L=v.items.map(it=>{ const n=window.Blocks.name(it.k); const nm=(n&&n.n)||it.k;
          // людина бачить текст повністю до 160 знаків; довший — з позначкою, скільки ще не показано
          if(!it.text) return nm;
          const t=caStr(it.text,160), rest=it.text.length-t.length;
          return nm+' «'+t+(rest>0?'… (+'+rest+')':'')+'»'; }).join(', ');
        return caT('sayBlocks')(v.fname, L);
      },
      run(v){
        // поки людина думала над шторкою, папку могли видалити
        if(!folderVisible(v.fk)) throw new Error(caT('noFolder'));
        // нема сторінки — створюємо порожню (як curBoard/goSpaceFor); щось дивне — не чіпаємо
        if(boards[v.fk]==null) boards[v.fk]=[];
        else if(!Array.isArray(boards[v.fk])) throw new Error(caT('noFolder'));
        const arr=boards[v.fk], added=[], inBoard=[];
        let wb=baWboard(arr), wbNew=null;
        v.items.forEach(it=>{
          const b=window.Blocks.make(it.k, it.text?{text:it.text}:{}, {folderKey:v.fk});
          if(!b) return;
          if(window.Blocks.inBoard(it.k)){
            if(!wb){ wb=wbNew={id:'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), type:'board', wboard:true, children:[]}; arr.push(wb); added.push(wb.id); }
            wb.children.push(b); inBoard.push(b.id);
          } else { arr.push(b); added.push(b.id); }
        });
        saveBoard(); baFresh(v.fk);
        const n=added.length-(wbNew?1:0)+inBoard.length;
        // ids — для журналу Флоу (folder_build, 12-ai-agent.js): що саме додано, щоб відкотити за id
        return { msg:caT('doneBlocks')(n, v.fname), key:v.fk, ids:{top:added.slice(), inBoard:inBoard.slice(), n},
          undo(){
            /* прибираємо НА МІСЦІ (splice з кінця), а не новим масивом: редактор може тримати
               посилання на цей масив. Порівнюємо за id, бо undo редактора чи звірка з хмарою
               кладуть копії обʼєктів. Нову дошку віджетів прибираємо, лише якщо вона порожня. */
            const a=boards[v.fk]; if(!Array.isArray(a)) return;
            const wbId=wbNew?wbNew.id:null;
            a.forEach(x=>{ if(x&&x.type==='board'&&Array.isArray(x.children))
              for(let i=x.children.length-1;i>=0;i--){ const c=x.children[i]; if(c&&inBoard.indexOf(c.id)>=0) x.children.splice(i,1); } });
            for(let i=a.length-1;i>=0;i--){ const x=a[i]; if(!x||added.indexOf(x.id)<0) continue;
              if(x.id===wbId&&Array.isArray(x.children)&&x.children.length) continue;
              a.splice(i,1); }
            saveBoard(); baFresh(v.fk);
          } };
      }
    };

    /* ── один шлях для всіх ── */
    const listeners=[];
    // і подія на document (як flowsync): файли з меншим номером не можуть кликати Core.onChange при старті
    const notify=()=>{ listeners.slice().forEach(fn=>{ try{ fn(); }catch(_){} });
      try{ document.dispatchEvent(new CustomEvent('flowcorechange')); }catch(_){} };
    async function run(id, inp, opts){
      opts=opts||{}; inp=inp||{};
      const by=opts.by==='flow'?'flow':'human';
      const a=ACTIONS[id]; if(!a) return {ok:false, why:caT('unknown')};
      const ready=a.ready?a.ready(inp):true;
      if(!ready||!caReady(a.keys)){ if(!opts.quiet) try{ plToast(caT('wait')); }catch(_){} return {ok:false, why:caT('wait')}; }
      const c=a.check(inp,by);
      if(!c||!c.val){ const why=(c&&c.why)||caT('unknown'); if(!opts.quiet) try{ plToast(why); }catch(_){} return {ok:false, why}; }
      if(by==='flow'){
        // без «Так» людини Флоу нічого не пише (етап 3 підключить сюди інструменти агента)
        let ok=false; try{ ok=await aiToolConfirm(a.say(c.val),{title:caT('flowTitle')}); }catch(_){ ok=false; }
        if(!ok) return {ok:false, why:caT('cancelled'), cancelled:true};
        if(!(a.ready?a.ready(inp):true)||!caReady(a.keys)) return {ok:false, why:caT('wait')};   // поки людина думала — дані могли перечитатись
      }
      let r;
      try{ r=a.run(c.val,by)||{}; }catch(err){ console.error('Core.run '+id,err); return {ok:false, why:String(err&&err.message||err)}; }
      notify();
      if(opts.undo!==false&&typeof r.undo==='function'&&typeof flowUndoToast==='function'){
        flowUndoToast(r.msg||'', ()=>{ r.undo(); notify(); }, 5000);
      }
      try{ window.platform.haptic('light'); }catch(_){}
      return {ok:true, msg:r.msg||'', key:r.key, op:r.op, ids:r.ids};
    }
    const C=window.Core||(window.Core={});
    C.run=run;
    C.actions={ list:()=>Object.keys(ACTIONS), get:id=>ACTIONS[id]?{id, fields:ACTIONS[id].fields, keys:ACTIONS[id].keys.slice()}:null };
    C.onChange=fn=>{ if(typeof fn==='function') listeners.push(fn); };
  })();
