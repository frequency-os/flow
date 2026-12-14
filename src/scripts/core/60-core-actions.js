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
        doneFolder:n=>'Папку «'+n+'» створено', flowTitle:'AI Core хоче зробити дію',
        sayIn:(m,l)=>'Дохід '+m+' — «'+l+'»', sayOut:(m,l)=>'Витрата '+m+' — «'+l+'»', sayEnv:(m,n)=>'Покласти '+m+' у конверт «'+n+'»',
        sayStep:(s,g)=>'Відмітити зробленим крок «'+s+'» у цілі «'+g+'»', sayFolder:n=>'Створити папку «'+n+'»',
        noFolder:'Папку не знайдено', noBlocks:'Нема блоків, які можна додати', manyBlocks:n=>'Забагато блоків за раз — до '+n,
        sayBlocks:(f,L)=>'Додати в папку «'+f+'»: '+L, doneBlocks:(n,f)=>'Додано '+n+' в «'+f+'»',
        goalName:'Дай цілі назву', msText:'Напиши, що це за крок', msYm:'Місяць — у форматі РРРР-ММ', msPast:'Цей місяць уже минув',
        doneGoal:n=>'Ціль «'+n+'» створено', doneMs:t=>'Крок «'+t+'» додано',
        // шторка Флоу говорить словами екрана: на сторінці цілі віха називається «крок»
        sayGoal:(n,main,e)=>'Створити ціль '+e+' «'+n+'»'+(main?' — вона стане головною ціллю року':''),
        sayMs:(t,m,g)=>'Додати крок «'+t+'» на '+m+' у ціль «'+g+'»',
        sayMsDone:(t,m,g)=>'Відмітити зробленим крок «'+t+'» ('+m+') у цілі «'+g+'»',
        // етап 3 запису конектора (05.12.2026): зміни наявних блоків і папок
        badKey:'Свій ключ папки — f_c_ і латинські літери чи цифри (до 36)',
        manyCols:'У таблиці вже 20 колонок — більше не можна', lastCol:'Останню колонку не прибирають — прибери таблицю',
        colTypeKeep:(c,ty)=>'Колонку «'+c+'» не перевести в «'+ty+'»: є значення, що не підходять — спершу зміни їх',
        sayTblRename:(o,n)=>'Перейменувати таблицю «'+o+'» на «'+n+'»', sayColAdd:(n,f)=>'Додати колонку «'+n+'» у таблицю в «'+f+'»',
        sayColSet:(o,n,ty)=>'Колонка «'+o+'» → «'+n+'»'+(ty?' (тип '+ty+')':''), sayColDel:(n,f,k)=>'Прибрати колонку «'+n+'» у «'+f+'»'+(k?' разом із '+k+' значеннями':''), keyTaken:'Такий ключ папки вже зайнятий', badBlockId:'id блоку — pg і латинські літери чи цифри (до 40), і ще не зайнятий ніде у Frequency',
        badBlockField:(k,f)=>'Блок «'+k+'»: поле «'+f+'» не підходить',
        noBlock:'Блок не знайдено — можливо, його вже змінили чи прибрали', noText:'У цього блоку нема тексту, який можна замінити',
        notTask:'Це не задача — відмітити не можна', notTable:'Це не таблиця', daysTable:'Таблиця днів поки змінюється лише вручну',
        noCell:'Такої клітинки нема', noRow:'Такого рядка нема', badParent:'Папку не можна вкласти саму в себе чи в свою підпапку',
        builtin:'Вбудовану папку не можна прибрати', claudeTitle:'Claude хоче зробити дію',
        doneEdit:f=>'Текст змінено в «'+f+'»', doneDone:(d,t)=>(d?'Зроблено: «':'Знято відмітку: «')+t+'»', doneRemove:f=>'Блок прибрано з «'+f+'»',
        doneMove:f=>'Блок переміщено в «'+f+'»', doneCell:f=>'Таблицю змінено в «'+f+'»', doneRowAdd:f=>'Рядок додано в «'+f+'»',
        doneRowDel:f=>'Рядок прибрано в «'+f+'»', doneRename:n=>'Папка тепер «'+n+'»', doneFMove:n=>'Папку «'+n+'» переміщено',
        doneFRemove:n=>'Папку «'+n+'» прибрано',
        sayEdit:(f,t)=>'Замінити текст блоку в «'+f+'» на «'+t+'»', sayDone:(d,t,f)=>(d?'Відмітити зробленим «':'Зняти відмітку з «')+t+'» у «'+f+'»',
        sayRemove:(t,f)=>'Прибрати блок «'+t+'» з «'+f+'»', sayMove:(t,f)=>'Перемістити блок «'+t+'» в «'+f+'»',
        sayCell:(f,t)=>'Змінити таблицю в «'+f+'»: «'+t+'»', sayRowAdd:f=>'Додати рядок у таблицю в «'+f+'»', sayRowDel:f=>'Прибрати рядок таблиці в «'+f+'»',
        sayRename:(o,n)=>'Перейменувати папку «'+o+'» на «'+n+'»', sayFMove:(n,p)=>'Перемістити папку «'+n+'» '+(p?'в «'+p+'»':'на верхній рівень'),
        sayFRemove:(n,k)=>'Прибрати папку «'+n+'» і все, що на її сторінці'+(k?' (її підпапки — '+k+' — піднімуться на рівень вище)':''),
        badCell:(ty,ok)=>'Це значення не підходить колонці «'+ty+'»'+(ok?' — можна: '+ok:''), planCol:'Колонка «з Планера» рахується сама',
        sayRemoveKids:(t,f,n)=>'Прибрати блок «'+t+'» разом із '+n+' вкладеними з «'+f+'»'},
      en:{wait:'Still syncing with the cloud — try again in a minute', amount:'Enter an amount', noGoal:'Goal not found',
        noStep:'This step is already done or missing', noEnv:'Envelope not found', hasFolder:'This goal already has a folder',
        unknown:'Unknown action', cancelled:'Cancelled', in:'Income', out:'Expense', folder:n=>'Folder '+n, top:'Top-up',
        doneIn:(m)=>'Saved +'+m, doneOut:(m)=>'Saved −'+m, doneEnv:(m,n)=>'+'+m+' to “'+n+'”', doneStep:n=>'Step “'+n+'” done',
        doneFolder:n=>'Folder “'+n+'” created', flowTitle:'AI Core wants to act',
        sayIn:(m,l)=>'Income '+m+' — “'+l+'”', sayOut:(m,l)=>'Expense '+m+' — “'+l+'”', sayEnv:(m,n)=>'Put '+m+' into envelope “'+n+'”',
        sayStep:(s,g)=>'Mark step “'+s+'” done in goal “'+g+'”', sayFolder:n=>'Create folder “'+n+'”',
        noFolder:'Folder not found', noBlocks:'No blocks that can be added', manyBlocks:n=>'Too many blocks at once — up to '+n,
        sayBlocks:(f,L)=>'Add to folder “'+f+'”: '+L, doneBlocks:(n,f)=>'Added '+n+' to “'+f+'”',
        goalName:'Give the goal a name', msText:'Say what the step is', msYm:'Month must be YYYY-MM', msPast:'That month has already passed',
        doneGoal:n=>'Goal “'+n+'” created', doneMs:t=>'Step “'+t+'” added',
        sayGoal:(n,main,e)=>'Create goal '+e+' “'+n+'”'+(main?' — it becomes the main goal of the year':''),
        sayMs:(t,m,g)=>'Add step “'+t+'” for '+m+' to goal “'+g+'”',
        sayMsDone:(t,m,g)=>'Mark step “'+t+'” ('+m+') done in goal “'+g+'”',
        badKey:'Own folder key — f_c_ and Latin letters or digits (up to 36)',
        manyCols:'The table already has 20 columns', lastCol:'The last column cannot be removed — remove the table',
        colTypeKeep:(c,ty)=>'Column “'+c+'” cannot become “'+ty+'”: some values do not fit — change them first',
        sayTblRename:(o,n)=>'Rename table “'+o+'” to “'+n+'”', sayColAdd:(n,f)=>'Add column “'+n+'” to the table in “'+f+'”',
        sayColSet:(o,n,ty)=>'Column “'+o+'” → “'+n+'”'+(ty?' (type '+ty+')':''), sayColDel:(n,f,k)=>'Remove column “'+n+'” in “'+f+'”'+(k?' with '+k+' values':''), keyTaken:'This folder key is taken', badBlockId:'Block id — pg and Latin letters or digits (up to 40), not used anywhere in Frequency yet',
        badBlockField:(k,f)=>'Block “'+k+'”: field “'+f+'” does not fit',
        noBlock:'Block not found — it may have been changed or removed', noText:'This block has no text to replace',
        notTask:'This is not a task — it cannot be checked', notTable:'This is not a table', daysTable:'Day tables can only be changed by hand for now',
        noCell:'No such cell', noRow:'No such row', badParent:'A folder cannot go inside itself or its subfolder',
        builtin:'A built-in folder cannot be removed', claudeTitle:'Claude wants to act',
        doneEdit:f=>'Text changed in “'+f+'”', doneDone:(d,t)=>(d?'Done: “':'Unchecked: “')+t+'”', doneRemove:f=>'Block removed from “'+f+'”',
        doneMove:f=>'Block moved to “'+f+'”', doneCell:f=>'Table changed in “'+f+'”', doneRowAdd:f=>'Row added in “'+f+'”',
        doneRowDel:f=>'Row removed in “'+f+'”', doneRename:n=>'Folder is now “'+n+'”', doneFMove:n=>'Folder “'+n+'” moved',
        doneFRemove:n=>'Folder “'+n+'” removed',
        sayEdit:(f,t)=>'Replace block text in “'+f+'” with “'+t+'”', sayDone:(d,t,f)=>(d?'Mark done “':'Uncheck “')+t+'” in “'+f+'”',
        sayRemove:(t,f)=>'Remove block “'+t+'” from “'+f+'”', sayMove:(t,f)=>'Move block “'+t+'” to “'+f+'”',
        sayCell:(f,t)=>'Change the table in “'+f+'”: “'+t+'”', sayRowAdd:f=>'Add a row to the table in “'+f+'”', sayRowDel:f=>'Remove a table row in “'+f+'”',
        sayRename:(o,n)=>'Rename folder “'+o+'” to “'+n+'”', sayFMove:(n,p)=>'Move folder “'+n+'” '+(p?'into “'+p+'”':'to the top level'),
        sayFRemove:(n,k)=>'Remove folder “'+n+'” and everything on its page'+(k?' (its '+k+' subfolders move one level up)':''),
        badCell:(ty,ok)=>'This value does not fit the “'+ty+'” column'+(ok?' — allowed: '+ok:''), planCol:'The “from Planner” column fills itself',
        sayRemoveKids:(t,f,n)=>'Remove block “'+t+'” with '+n+' nested blocks from “'+f+'”'}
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
        fields:{amount:'number>0', label:'text≤80', goalId:'id?', folderKey:'id?', cur:'code?', src:'code?', env:'text?', cat:'code?', acc:'id?', date:'YYYY-MM-DD?'},
        keys:['fin_ops','envelopes'],
        check(inp,by){
          const amount=caAmt(inp.amount); if(!(amount>0&&amount<1e9)) return {why:caT('amount')};
          /* дата запису (етап 1 побажань Claude, 06.12.2026): за замовчуванням — сьогодні; майбутня — ні (як op_edit) */
          const td=ymdLocal(), date=(inp.date==null||inp.date==='')?td:String(inp.date);
          if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||ymdLocal(new Date(date+'T12:00:00'))!==date) return {why:caL('Дата — у форматі РРРР-ММ-ДД','Date must be YYYY-MM-DD')};
          if(date>td) return {why:caL('Дата не може бути в майбутньому','Date cannot be in the future')};
          if(date<'2000-01-01') return {why:caL('Дата — не раніше 2000 року','Date must be 2000 or later')};
          /* категорія витрати = назва наявного конверта витрат (як вибір у шторці Гаманця). Людина бере її зі списку,
             а Claude чи Флоу — пишуть словами: шукаємо конверт без різниці в регістрі, «Інше» — без категорії */
          if(by!=='human'&&inp.cur!=null&&inp.cur!==''&&!curOk(inp.cur))
            return {why:caL('Валюти «'+caFlowTxt(inp.cur,5)+'» нема. Є: '+Object.keys(CUR_LIST).join(', '),'No currency “'+caFlowTxt(inp.cur,5)+'”. Available: '+Object.keys(CUR_LIST).join(', '))};
          if(by!=='human'&&inp.acc!=null&&inp.acc!==''&&inp.acc!=='main'&&!(typeof accById==='function'&&accById(String(inp.acc))&&!accById(String(inp.acc)).ghost))
            return {why:caL('Рахунку «'+caFlowTxt(inp.acc,40)+'» нема. Є: ','No account “'+caFlowTxt(inp.acc,40)+'”. Available: ')+(typeof accList==='function'?accList().filter(a=>!a.ghost).map(a=>a.id+' «'+caFlowTxt(a.name,20)+'»').join(', '):'main')};
          if(by!=='human'&&inp.acc&&inp.acc!=='main'&&inp.cur&&inp.cur!==mainCur()) return {why:caL('Рахунок — лише для головної валюти','Accounts work only in the main currency')};
          let envIn=inp.env;
          if(by!=='human'&&envIn!=null&&String(envIn).trim()!==''){
            const w=String(envIn).trim().toLowerCase();
            if(/^(інше|other)$/.test(w)) envIn='';
            else{ const es=(typeof wlSpendEnvs==='function'?wlSpendEnvs():(envelopes||[])).filter(e=>e&&e.name);
              const hit=es.find(e=>String(e.name).toLowerCase()===w);
              if(!hit) return {why:caL('Категорії «'+caFlowTxt(envIn,40)+'» нема. Є: '+(es.map(e=>caFlowTxt(e.name,30)).join(', ')||'жодної')+' (або «Інше»)',
                'No category “'+caFlowTxt(envIn,40)+'”. Available: '+(es.map(e=>caFlowTxt(e.name,30)).join(', ')||'none')+' (or “Other”)')};
              envIn=hit.name; } }
          /* категорія витрати (06.12.2026, WL_CATS у 46-wallet.js): ключ або назва; невідома від Флоу чи Claude — помилка з переліком */
          let cat='';
          if(type==='out'&&inp.cat!=null&&String(inp.cat).trim()!==''&&typeof wlCatKey==='function'){
            const ck=wlCatKey(inp.cat);
            if(ck===null){ if(by!=='human') return {why:caL('Категорії «'+caFlowTxt(inp.cat,30)+'» нема. Є: '+caCatList(),'No category “'+caFlowTxt(inp.cat,30)+'”. Available: '+caCatList())}; }
            else cat=ck; }
          /* категорія обовʼязкова (08.12.2026): Флоу чи Claude без cat — здогадка з підпису, не вийшло — помилка з переліком */
          if(type==='out'&&!cat&&typeof wlCatGuess==='function'){
            cat=wlCatGuess(caStr(inp.label,80)||'');
            if(!cat&&by!=='human') return {why:caL('Вкажи категорію витрати (cat): '+caCatList(),'Set the expense category (cat): '+caCatList())}; }
          const label=caStr(inp.label,80)||caStr(inp.env,60)||(cat?wlCatName(cat):'')||caT(type);
          const cur=(inp.cur&&curOk(inp.cur)&&inp.cur!==mainCur())?String(inp.cur):'';
          const goalId=(!cur&&inp.goalId&&wlGoal(inp.goalId))?String(inp.goalId):'';
          const folderKey=(inp.folderKey&&wlFolderName(inp.folderKey))?String(inp.folderKey):'';
          const src=(type==='in'&&inp.src&&WL_SRC[inp.src]&&inp.src!=='main')?String(inp.src):'';
          // env — дослівно як назва конверта (без trim): за нею wlMonthCats збирає категорію місяця
          // рахунок (fin_accounts) — лише для головної валюти; невідомий чи основний — без поля
          const acc=(!cur&&inp.acc&&inp.acc!=='main'&&typeof accById==='function'&&accById(String(inp.acc)))?String(inp.acc):'';
          return {val:{amount, label, cur, goalId, folderKey, src, acc, date, cat, env:String(envIn==null?'':envIn).slice(0,60)}};
        },
        say(v){ const m=money(v.amount,v.cur||undefined), x=(v.env?' · '+caFlowTxt(v.env,30):'')+(v.cat&&v.label!==wlCatName(v.cat)?' · '+wlCatName(v.cat):'')+(v.date&&v.date!==ymdLocal()?' · '+v.date:'');
          return (type==='in'?caT('sayIn')(m,v.label):caT('sayOut')(m,v.label))+x; },
        run(v,by){
          // той самий обʼєкт, що й шторка Гаманця (46-wallet.js, wlOpSheet) — порядок полів теж
          const op={ id:Date.now()+'_'+Math.random().toString(36).slice(2,6), type, amount:v.amount, label:v.label, date:v.date||ymdLocal(), card:mainCard().id };
          if(v.env) op.env=v.env;
          if(v.cur) op.cur=v.cur; else if(v.goalId) op.goalId=v.goalId;
          if(v.folderKey) op.folderKey=v.folderKey;
          if(v.src) op.src=v.src;
          if(v.acc) op.acc=v.acc;
          if(v.cat) op.cat=v.cat;
          if(by==='flow') op._src='ai';
          // дохід закриває відкритий рядок «Зарплата»/ту саму назву в Плані — інакше прогноз додає суму вдруге (47-rules.js)
          if(type==='in'&&typeof rlPlanBindIncome==='function') rlPlanBindIncome(op);
          finOps.push(op); saveFinOps(); caFresh();
          try{ flowReact(type==='in'?'income':'spend',{amount:v.amount}); }catch(_){}
          try{ if(typeof rlOnOp==='function') rlOnOp(op); }catch(err){ console.error('rlOnOp',err); }   // правила: скарбничка / зарплата / бюджет
          try{ if(typeof wiLimitCheck==='function') wiLimitCheck(op); }catch(_){}   // ліміт категорії 80/100 % (80-wallet-insights.js)
          const m=money(v.amount,v.cur||undefined);
          return { msg: type==='in'?caT('doneIn')(m):caT('doneOut')(m), op,
            undo(){ const i=finOps.indexOf(op); if(i>=0){ finOps.splice(i,1); saveFinOps(); } caFresh(); } };   // саме цей обʼєкт
        }
      };
    }
    // перелік категорій для помилок: «food (Продукти), …» — з усіма своїми категоріями
    function caCatList(){ try{ return wlCatsAll().map(c=>c.k+' ('+caFlowTxt(c.uk,20)+')').join(', '); }catch(_){ return ''; } }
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

    /* ── habit.log (07.12.2026): відмітка звички цілі за день — «Карта звичок» у Цілях (09-goals.js) ──
       Пишемо у той самий gl.track[ds], що й тап по клітинці людини, тож сітка картки цілі, автозасвітка дня й досвід
       Журналу не розходяться. Звичка має бути задана (gl.habit.name); день — від старту звички до сьогодні. */
    ACTIONS['habit.log']={
      id:'habit.log', fields:{goalId:'id', ds:'YYYY-MM-DD', done:'bool'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const h=g.habit&&String(g.habit.name||'').trim()?g.habit:null;
        if(!h) return {why:caL('У цілі «'+caFlowTxt(g.name||'',60)+'» нема звички — її задає людина в картці цілі («+ Звичка»)','This goal has no habit — the person sets it in the goal card')};
        const ds=String(inp.ds||''); if(!caDayOk(ds)) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        if(ds>ymdLocal()) return {why:caL('Майбутній день відмітити не можна','A future day cannot be marked')};
        if(h.start&&ds<h.start) return {why:caL('Звичка почалась '+h.start+' — раніше дні не відмічають','The habit started '+h.start+' — earlier days are not marked')};
        if(typeof inp.done!=='boolean') return {why:caL('done — true або false','done must be true or false')};
        const was=!!(g.track&&g.track[ds]);
        if(was===inp.done) return {why:inp.done?caL('Цей день уже відмічено','Already marked'):caL('Відмітки й так нема','Not marked anyway')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), habit:String(h.name), ds, done:inp.done}};
      },
      say(v){ return (v.done?caL('Відмітити звичку «','Mark habit “'):caL('Зняти відмітку зі звички «','Unmark habit “'))+caFlowTxt(v.habit,60)+(caLang()==='en'?'”':'»')+' · '+v.ds; },
      run(v){
        const g=jnGoalById(v.gid); if(!g||!g.habit) throw new Error(caT('noGoal'));
        if(!g.track||typeof g.track!=='object') g.track={};
        if(!!g.track[v.ds]===v.done) throw new Error(v.done?caL('Цей день уже відмічено','Already marked'):caL('Відмітки й так нема','Not marked anyway'));
        if(v.done) g.track[v.ds]=true; else delete g.track[v.ds];
        saveGoals(); caGoalsFresh();
        return { msg:(v.done?caL('Звичку відмічено: «','Habit marked: “'):caL('Відмітку знято: «','Habit unmarked: “'))+caOne(v.habit)+(caLang()==='en'?'”':'»')+' · '+v.ds, key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid); if(!q) return; if(!q.track) q.track={};
            if(!!q.track[v.ds]!==v.done) return; if(v.done) delete q.track[v.ds]; else q.track[v.ds]=true; saveGoals(); caGoalsFresh(); } };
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
    const caGoalsFresh=()=>{ try{ renderGoals(); }catch(_){} 
      try{ if(typeof ypRefresh==='function') ypRefresh(); }catch(_){}
      // картка цілі під обкладинкою відкритої папки (66-year-planner.js): «Скасувати» кроку має перемалювати й її
      try{ const pg=document.getElementById('scr-page'); if(pg&&pg.classList.contains('active')&&typeof boardKey==='string'&&boardKey&&typeof fhBelowRender==='function') fhBelowRender(boardKey.split('__sp_')[0]); }catch(_){} };
    const caHasMain=()=>(goalsData.goals||[]).some(g=>g&&jnStatus(g)!=='archive'&&jnRole(g)==='main');

    ACTIONS['goal.create']={
      id:'goal.create', fields:{name:'text≤80', emoji:'emoji?', color:'color?', main:'bool?', key:'g_c_…?'}, keys:['goals_data'],
      check(inp,by){
        const name=by==='flow'?caFlowTxt(inp.name,80):caStr(inp.name,80); if(!name) return {why:caT('goalName')};
        const n=Array.isArray(goalsData.goals)?goalsData.goals.length:0;
        // головна ціль одна: не сказали — головною стає перша (як пропонує кнопка і як робить план року пакетом)
        const main=typeof inp.main==='boolean'?inp.main:!caHasMain();
        const emoji=(inp.emoji!==undefined&&inp.emoji!==null&&inp.emoji!=='')?safeEmoji(inp.emoji,'🎯'):'🎯';
        const color=safeColor(inp.color||JN_COLORS[n%JN_COLORS.length],JN_COLORS[0]);
        // свій ключ (як key у folder.create): тоді в тій самій пачці можна одразу додати кроки до цієї цілі
        let key='';
        if(inp.key!=null&&inp.key!==''){
          key=String(inp.key);
          if(!/^g_c_[A-Za-z0-9]{1,36}$/.test(key)) return {why:caL('Свій ключ цілі — g_c_ і латинські літери чи цифри (до 36)','Own goal key — g_c_ and Latin letters or digits (up to 36)')};
          if(jnGoalById(key)) return {why:caL('Такий ключ цілі вже зайнятий','This goal key is taken')};
        }
        return {val:{name, emoji, color, main, key}};
      },
      say(v){ return caT('sayGoal')(v.name, v.main, v.emoji); },
      run(v,by){
        if(!Array.isArray(goalsData.goals)) goalsData.goals=[];
        // Флоу ніколи не знімає «головну» з наявної цілі: якщо поки висіла шторка, головна зʼявилась
        // (синк з іншого пристрою) — нова стає побічною. Людина вибирає сама перемикачем у формі.
        const main=by==='flow'?(v.main&&!caHasMain()):v.main;
        if(v.key&&jnGoalById(v.key)) throw new Error(caL('Такий ключ цілі вже зайнятий','This goal key is taken'));
        const g={ id:v.key||('g_m_'+Date.now()+'_'+caRnd()), steps:[], track:{}, days:{}, open:true, ms:[],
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
      id:'folder.create', fields:{name:'text≤60', emoji:'emoji?', parent:'id?', goalId:'id?', tab:'id?', key:'f_…?'}, keys:['folders_cfg'],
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
        /* свій ключ (конектор Claude: створити папку й одразу додати в неї блоки однією пачкою).
           Лише f_ + прості символи, не зайнятий і не «надгробок» видаленої папки. */
        let key='';
        if(inp.key!=null&&inp.key!==''){
          /* лише власний префікс f_c_: ключі на кшталт f_space_*, f_agsk_*, f_vision_*, f_inbox — системні,
             їх стирають старі разові прибирання (27-canvas.js) на кожному новому пристрої (рецензент даних 06.12.2026) */
          if(typeof inp.key!=='string'||!/^f_c_[A-Za-z0-9]{1,36}$/.test(inp.key)) return {why:caT('badKey')};
          if(Object.prototype.hasOwnProperty.call(folders,inp.key)||ceOwn(boards,inp.key)||(typeof folderTombed==='function'&&folderTombed(inp.key))) return {why:caT('keyTaken')};
          key=inp.key;
        }
        return {val:{name, emoji, parent, g, used, tab, key}};
      },
      say(v){ return caT('sayFolder')(v.name); },
      run(v){
        // кілька папок поспіль (folder_build, 12-ai-agent.js) можуть потрапити в одну мілісекунду —
        // тоді друга затерла б першу; зайнятий ключ отримує випадковий хвіст (як 43-month.js)
        let key=v.key||('f_'+Date.now());
        if(v.key&&folders[key]) throw new Error(caT('keyTaken'));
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
        if(pg&&pg.classList.contains('active')&&typeof window.__pgRender==='function') window.__pgRender();
        // шапка папки (лічильник завдань «0/1», записи, фото — 36-chats.js) малюється окремо від сторінки
        if(pg&&pg.classList.contains('active')&&typeof fhRender==='function') fhRender(); } }catch(_){}
      try{ renderDashboard(); }catch(_){}
    };
    /* Поля виду блоку, які можна задати одразу при додаванні (конектор Claude, 06.12.2026): таблиця з
       назвою, колонками й рядками, задача з галочкою, мова коду, вкладення, вкладки, тогл, картка, «Папка».
       Кожне поле перевіряємо й приводимо до формату, який пише сам редактор; невідоме поле — відмова. */
    const BA_FIELDS={ tbl:['title','cols','rows'], task:['done'], code:['lang'], attach:['sub','url','title'],
      tabs:['title','tabs'], toggle:['open','children'], card:['title','bg','children'], fold:['folder'], page:['title','children'] };
    /* Вкладені блоки (children) у Тоглі, Сторінці й Картці (09.12.2026): один рівень, лише прості блоки з текстом
       (без віджетів, таблиць і власних children) — щоб доручення не будувало дерево, яке людина не побачить цілим у шторці.
       Задані children ЗАМІНЮЮТЬ порожню нотатку, яку кладе Blocks.make. */
    const BA_KID={note:1,h1:1,h2:1,h3:1,task:1,bullet:1,num:1,code:1,divider:1}, BA_KID_MAX=20;
    const BA_TY=['text','num','check','date','status'];
    const BA_URL=/^(https?:\/\/|mailto:)[^\s<>"'`]{1,800}$/i;
    function baExtra(k,x){
      const ok=BA_FIELDS[k]||[], out={};
      for(const f of Object.keys(x)){
        if(f==='k'||f==='text'||f==='id') continue;
        if(ok.indexOf(f)<0) return {why:caT('badBlockField')(k,f)};
      }
      const bad=f=>({why:caT('badBlockField')(k,f)});
      if(x.title!==undefined){ if(typeof x.title!=='string'||x.title.length>80) return bad('title'); out.title=caStr(x.title,80); }
      if(k==='task'&&x.done!==undefined){ if(typeof x.done!=='boolean') return bad('done'); out.done=x.done; }
      if(k==='toggle'&&x.open!==undefined){ if(typeof x.open!=='boolean') return bad('open'); out.open=x.open; }
      if(k==='code'&&x.lang!==undefined){ if(typeof x.lang!=='string'||!/^[A-Za-z0-9+#.-]{0,20}$/.test(x.lang)) return bad('lang'); out.lang=x.lang; }
      if(k==='card'&&x.bg!==undefined){ if(['plain','glass','color'].indexOf(x.bg)<0) return bad('bg'); out.bg=x.bg; }
      if(k==='attach'){
        if(x.sub!==undefined){ if(['link','video','audio','file'].indexOf(x.sub)<0) return bad('sub'); out.sub=x.sub; }
        if(x.url!==undefined){ if(typeof x.url!=='string'||!BA_URL.test(x.url)) return bad('url'); out.url=x.url; }
      }
      if(k==='fold'&&x.folder!==undefined){ if(typeof x.folder!=='string'||!ceOwn(folders,x.folder)||!folderVisible(x.folder)) return bad('folder'); out.folder=x.folder; }
      if(k==='tabs'&&x.tabs!==undefined){
        if(!Array.isArray(x.tabs)||!x.tabs.length||x.tabs.length>8||!x.tabs.every(t=>t&&typeof t==='object'&&typeof t.name==='string'&&t.name.length<=40&&(t.text===undefined||(typeof t.text==='string'&&t.text.length<=4000)))) return bad('tabs');
        out.tabs=x.tabs.map(t=>({name:caStr(t.name,40)||'—', text:String(t.text||'')}));
      }
      if(x.children!==undefined){
        if(!Array.isArray(x.children)||!x.children.length||x.children.length>BA_KID_MAX) return bad('children');
        if(k==='card'&&x.bg!==undefined&&x.bg!=='plain') return {why:caL('Вкладені блоки має лише Картка з простим фоном (bg plain)','Only a plain card (bg plain) holds nested blocks')};
        const kids=[];
        for(const c of x.children){
          if(!c||typeof c!=='object'||Array.isArray(c)) return bad('children');
          const ck=String(c.k||'');
          if(!BA_KID[ck]||!window.Blocks||!window.Blocks.get(ck)) return {why:caL('Усередині можна лише: '+Object.keys(BA_KID).join(', '),'Nested blocks can only be: '+Object.keys(BA_KID).join(', '))};
          if(Object.keys(c).some(f=>f!=='k'&&f!=='text'&&!(ck==='task'&&f==='done'))) return bad('children');
          if(c.text!==undefined&&(typeof c.text!=='string'||c.text.length>BA_TXT)) return bad('children');
          if(c.done!==undefined&&typeof c.done!=='boolean') return bad('children');
          const kid={k:ck, text:(ck!=='divider'&&c.text)?String(c.text):''}; if(ck==='task'&&c.done!==undefined) kid.done=c.done;
          kids.push(kid);
        }
        out.children=kids;
      }
      if(k==='tbl'){
        let cols=null;
        if(x.cols!==undefined){
          if(!Array.isArray(x.cols)||!x.cols.length||x.cols.length>12||!x.cols.every(c=>c&&typeof c==='object'&&typeof c.t==='string'&&c.t.length<=40&&(c.ty===undefined||BA_TY.indexOf(c.ty)>=0))) return bad('cols');
          cols=x.cols.map(c=>({id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,7), t:caStr(c.t,40)||'—', ty:c.ty||'text'}));
          out.cols=cols;
        }
        if(x.rows!==undefined){
          const cc=cols||[{t:'Назва',ty:'text'},{t:'Статус',ty:'status'},{t:'Дата',ty:'date'}];   // як створює blkMake
          if(!Array.isArray(x.rows)||x.rows.length>100||!x.rows.every(r=>Array.isArray(r)&&r.length<=cc.length&&r.every(v=>typeof v==='string'&&v.length<=500))) return bad('rows');
          out.rows=x.rows;   // значення приводимо до типу колонок у baApply (після того, як відомі колонки)
          for(const r of x.rows) for(let i=0;i<r.length&&i<cc.length;i++){ if(r[i]==='') continue; const c=ceCell(cc[i],r[i]); if(c.why) return {why:c.why}; }
        }
      }
      return {val:out};
    }
    function baApply(b,k,ex){
      ['title','done','open','lang','bg','sub','url','folder'].forEach(f=>{ if(ex[f]!==undefined) b[f]=ex[f]; });
      if(ex.tabs){ b.tabs=ex.tabs; b.ti=0; }
      if(ex.children){ b.children=ex.children.map(c=>{ const cb=window.Blocks.make(c.k, c.text?{text:c.text}:{}, {});
        if(cb&&c.done!==undefined) cb.done=c.done; return cb; }).filter(Boolean); }
      if(k==='tbl'){
        if(ex.cols) b.cols=ex.cols;
        if(ex.rows){ b.rows=ex.rows.map(r=>{ const row={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,7), c:{}};
          (b.cols||[]).forEach((col,i)=>{ if(i<r.length&&r[i]!==''){ const c=ceCell(col,r[i]); if(!c.why) row.c[col.id]=c.val; } }); return row; }); }
      }
    }
    ACTIONS['block.add']={
      id:'block.add', fields:{folderKey:'id', blocks:'list≤'+BA_MAX+' of {k:Blocks key, text?, id?, + поля виду (baExtra)}', at:'int?'}, keys:['board'],
      ready(){ return foldersLoaded===true; },
      check(inp){
        const fk=typeof inp.folderKey==='string'?inp.folderKey:'';
        if(!fk||fk==='fin'||fk==='work'||typeof folderVisible!=='function'||!folderVisible(fk)) return {why:caT('noFolder')};
        const list=Array.isArray(inp.blocks)?inp.blocks:[];
        if(list.length>BA_MAX) return {why:caT('manyBlocks')(BA_MAX)};
        try{ if(JSON.stringify(list).length>64000) return {why:caT('manyBlocks')(BA_MAX)+' (і до 64 тис. символів за раз)'}; }catch(_){ return {why:caT('noBlocks')}; }
        let subs=baHasSubs(boards[fk]);
        const items=[], seenId=new Set(), have=new Set();
        // свій id має бути унікальним на ВСІХ сторінках: нагадування й інше тримаються за id блоку глобально (24-reminders.js)
        (function walk(a){ (a||[]).forEach(b=>{ if(b&&b.id!=null){ have.add(String(b.id)); if(Array.isArray(b.children)) walk(b.children); } }); })
          ([].concat(...Object.keys(boards||{}).map(k=>Array.isArray(boards[k])?boards[k]:[])));
        for(const x of list){
          const k=String((x&&x.k)||'');
          if(!window.Blocks||!window.Blocks.get(k)||k==='ai') continue;   // лише блоки реєстру; «Флоу AI» — ні
          if(k==='subs'){ if(subs) continue; subs=true; }
          const text=BA_TEXT[k]?String((x&&x.text)==null?'':x.text).slice(0,BA_TXT):'';
          // свій id (щоб у тій самій пачці змінити таблицю чи текст цього блоку)
          let id='';
          if(x&&x.id!=null&&x.id!==''){
            if(typeof x.id!=='string'||!/^pg[A-Za-z0-9]{1,40}$/.test(x.id)||have.has(x.id)||seenId.has(x.id)) return {why:caT('badBlockId')};
            id=x.id; seenId.add(id);
          }
          const ex=baExtra(k,x||{}); if(ex.why) return {why:ex.why};
          items.push({k, text, id, ex:ex.val});
        }
        if(!items.length) return {why:caT('noBlocks')};
        const at=Number.isInteger(inp.at)&&inp.at>=0?inp.at:null;
        return {val:{fk, items, at, fname:(folders[fk]&&folders[fk].name)||fk}};
      },
      say(v){
        const L=v.items.map(it=>{ const n=window.Blocks.name(it.k); const nm=(n&&n.n)||it.k;
          // людина бачить текст повністю до 160 знаків; довший — з позначкою, скільки ще не показано
          const kids=it.ex&&it.ex.children?caL(' (+'+it.ex.children.length+' всередині)',' (+'+it.ex.children.length+' inside)'):'';
          if(!it.text) return nm+kids;
          const t=caStr(it.text,160), rest=it.text.length-t.length;
          return nm+' «'+t+(rest>0?'… (+'+rest+')':'')+'»'+kids; }).join(', ');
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
        let pos=v.at==null?null:Math.min(v.at,arr.length);   // вставити з позиції (з 0), а не в кінець
        v.items.forEach(it=>{
          const seed=it.text?{text:it.text}:{}; if(it.id) seed.id=it.id;
          const b=window.Blocks.make(it.k, seed, {folderKey:v.fk});
          if(!b) return;
          if(it.ex) baApply(b, it.k, it.ex);
          if(window.Blocks.inBoard(it.k)){
            if(!wb){ wb=wbNew={id:'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), type:'board', wboard:true, children:[]};
              if(pos==null) arr.push(wb); else arr.splice(pos++,0,wb); added.push(wb.id); }
            wb.children.push(b); inBoard.push(b.id);
          } else { if(pos==null) arr.push(b); else arr.splice(pos++,0,b); added.push(b.id); }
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


    /* ══ Етап 3 запису конектора Claude (05.12.2026): зміни НАЯВНИХ блоків і папок ══
       Ті самі правила, що в block.add: готовність (папки прочитано) — інакше «не знайшов
       блок» могло б означати «ще не прочитано»; запис — наявними saveBoard / saveFolders;
       кожна дія повертає undo («Скасувати»). Блок шукаємо за id на всій сторінці папки,
       разом із вкладеними (сторінка, тогл, картка, дошка віджетів) — і порівнюємо як
       рядки: у старих блоків id — дробові числа (Date.now()+Math.random()).
       Шукаємо лише у ВЛАСНИХ полях (Object.hasOwn) — id з конектора не може бути
       «__proto__» і не дістане службових властивостей. */
    const CE_TXT={note:1,h1:1,h2:1,h3:1,task:1,bullet:1,num:1,code:1,toggle:1,callout:1,quote:1,section:1,card:1};
    const ceOwn=(o,k)=>!!o&&typeof o==='object'&&Object.prototype.hasOwnProperty.call(o,String(k));
    const ceFolder=fk=>(typeof fk==='string'&&fk&&fk!=='fin'&&fk!=='work'&&ceOwn(folders,fk)&&!folders[fk].deleted&&typeof folderVisible==='function'&&folderVisible(fk))?fk:'';
    const ceFName=fk=>(ceOwn(folders,fk)&&folders[fk].name)||fk;
    // знайти блок: {arr — масив, де він лежить, i — місце, b — сам блок, pid — id батька (null — верх сторінки)}
    function ceFind(fk, bid){
      const want=String(bid==null?'':bid); if(!want) return null;
      const top=ceOwn(boards,fk)?boards[fk]:null; if(!Array.isArray(top)) return null;
      let hit=null;
      (function walk(arr,pid,depth){
        if(hit||depth>8) return;
        for(let i=0;i<arr.length&&!hit;i++){ const b=arr[i]; if(!b||typeof b!=='object') continue;
          // блок без id не «знаходиться» за рядком «undefined»/«null»
          if(b.id!=null&&b.id!==''&&String(b.id)===want){ hit={arr, i, b, pid}; return; }
          if(Array.isArray(b.children)) walk(b.children, b.id, depth+1); }
      })(top,null,0);
      return hit;
    }
    // масив батька за його id (після звірки з хмарою обʼєкти могли замінитись — шукаємо наново)
    function ceArr(fk,pid){
      if(pid==null) return ceOwn(boards,fk)&&Array.isArray(boards[fk])?boards[fk]:null;
      const h=ceFind(fk,pid); return h&&Array.isArray(h.b.children)?h.b.children:null;
    }
    const ceLabel=b=>{ const t=caStr(b&&(b.text!=null&&b.text!==''?b.text:(b.title||'')),60);
      if(t) return t; const n=window.Blocks&&window.Blocks.name?window.Blocks.name(b&&b.type):null; return (n&&n.n)||String(b&&b.type||'блок'); };
    const ceReady=()=>foldersLoaded===true;
    const ceSave=fk=>{ saveBoard(); baFresh(fk); };

    ACTIONS['block.edit']={
      id:'block.edit', fields:{folderKey:'id', blockId:'id', text:'text≤4000'}, keys:['board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const h=ceFind(fk,inp.blockId); if(!h) return {why:caT('noBlock')};
        if(!CE_TXT[h.b.type]) return {why:caT('noText')};
        return {val:{fk, bid:String(h.b.id), text:String(inp.text==null?'':inp.text).slice(0,4000), old:ceLabel(h.b)}};
      },
      say(v){ return caT('sayEdit')(ceFName(v.fk), caStr(v.text,160)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h) throw new Error(caT('noBlock'));
        /* Багатий текст (жирний, маркер…) блок малює з b.html (26-blocks-render.js), а не з text —
           тож замінюючи текст, прибираємо й html, інакше зміни не було б видно, а редактор
           переписав би text назад зі старого html. «Скасувати» повертає обидва. */
        const prev=h.b.text, prevH=h.b.html; h.b.text=v.text; delete h.b.html; ceSave(v.fk);
        return { msg:caT('doneEdit')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x) return; if(prev===undefined) delete x.b.text; else x.b.text=prev;
            if(prevH!==undefined) x.b.html=prevH; ceSave(v.fk); } };
      }
    };

    ACTIONS['block.done']={
      id:'block.done', fields:{folderKey:'id', blockId:'id', done:'bool'}, keys:['board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const h=ceFind(fk,inp.blockId); if(!h) return {why:caT('noBlock')};
        if(h.b.type!=='task') return {why:caT('notTask')};
        return {val:{fk, bid:String(h.b.id), done:inp.done===true, t:ceLabel(h.b)}};
      },
      say(v){ return caT('sayDone')(v.done, v.t, ceFName(v.fk)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h) throw new Error(caT('noBlock'));
        const prev=h.b.done; h.b.done=v.done; ceSave(v.fk);
        return { msg:caT('doneDone')(v.done, v.t), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x) return; x.b.done=prev; ceSave(v.fk); } };
      }
    };

    /* tracker.mark (14.12.2026): відмітка дня в трекері папки цілі — той самий calendar-блок, що й «Серія» в картці
       цілі під обкладинкою папки (66-year-planner.js) і віджет «Звичка папки». Це НЕ habit.log: той пише у власну
       звичку цілі (g.habit/g.track). Ключ board; готовність дошок перевіряє саме ядро (caReady). */
    ACTIONS['tracker.mark']={
      id:'tracker.mark', fields:{folderKey:'id', ds:'YYYY-MM-DD', done:'bool'}, keys:['board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const t=typeof moTracker==='function'?moTracker(fk):null;
        if(!t) return {why:caL('У папці нема трекера — його додає людина в картці цілі («＋ Трекер»)','The folder has no tracker — the person adds it on the goal card (“＋ Tracker”)')};
        const ds=String(inp.ds||''); if(!caDayOk(ds)) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        if(ds>ymdLocal()) return {why:caL('Майбутній день відмітити не можна','A future day cannot be marked')};
        if(typeof inp.done!=='boolean') return {why:caL('done — true або false','done must be true or false')};
        if(moMarked(t,ds)===inp.done) return {why:inp.done?caL('Цей день уже відмічено','Already marked'):caL('Відмітки й так нема','Not marked anyway')};
        return {val:{fk, ds, done:inp.done}};
      },
      say(v){ return (v.done?caL('Відмітити день ','Mark day '):caL('Зняти відмітку з дня ','Unmark day '))+v.ds+caL(' у трекері папки «',' in the tracker of “')+ceFName(v.fk)+(caLang()==='en'?'”':'»'); },
      run(v){
        const t=typeof moTracker==='function'?moTracker(v.fk):null; if(!t) throw new Error(caL('Трекера нема','No tracker'));
        if(moMarked(t,v.ds)===v.done) throw new Error(v.done?caL('Цей день уже відмічено','Already marked'):caL('Відмітки й так нема','Not marked anyway'));
        const set=on=>{ if(on) t.marks[v.ds]=t.type==='heatmap'?3:true; else delete t.marks[v.ds]; };
        const prev=t.marks[v.ds];   // heatmap зберігає рівень, а не true — повертаємо як було
        set(v.done); ceSave(v.fk);
        return { msg:(v.done?caL('День відмічено · ','Day marked · '):caL('Відмітку знято · ','Mark removed · '))+v.ds, key:v.fk,
          undo(){ if(!caReady(['board'])) return; const x=typeof moTracker==='function'?moTracker(v.fk):null; if(!x) return;
            if(prev===undefined) delete x.marks[v.ds]; else x.marks[v.ds]=prev; ceSave(v.fk); } };
      }
    };

    ACTIONS['block.remove']={
      id:'block.remove', fields:{folderKey:'id', blockId:'id'}, keys:['board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const h=ceFind(fk,inp.blockId); if(!h) return {why:caT('noBlock')};
        let kids=0; (function cnt(a){ (a||[]).forEach(x=>{ if(x&&typeof x==='object'){ kids++; cnt(x.children); } }); })(h.b.children);
        return {val:{fk, bid:String(h.b.id), t:ceLabel(h.b), kids}};
      },
      say(v){ return v.kids?caT('sayRemoveKids')(v.t, ceFName(v.fk), v.kids):caT('sayRemove')(v.t, ceFName(v.fk)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h) throw new Error(caT('noBlock'));
        const keep=JSON.parse(JSON.stringify(h.b)), pid=h.pid, at=h.i;
        h.arr.splice(h.i,1); ceSave(v.fk);
        return { msg:caT('doneRemove')(ceFName(v.fk)), key:v.fk,
          undo(){ if(ceFind(v.fk,v.bid)) return; const a=ceArr(v.fk,pid); if(!a) return;
            a.splice(Math.min(at,a.length),0,keep); ceSave(v.fk); } };
      }
    };

    ACTIONS['block.move']={
      id:'block.move', fields:{folderKey:'id', blockId:'id', to:'int?', toFolder:'id?'}, keys:['board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const h=ceFind(fk,inp.blockId); if(!h) return {why:caT('noBlock')};
        const tf=inp.toFolder==null||inp.toFolder===''?fk:ceFolder(inp.toFolder); if(!tf) return {why:caT('noFolder')};
        const to=Number.isInteger(inp.to)&&inp.to>=0?inp.to:null;
        return {val:{fk, tf, bid:String(h.b.id), to, t:ceLabel(h.b)}};
      },
      say(v){ return caT('sayMove')(v.t, ceFName(v.tf)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h) throw new Error(caT('noBlock'));
        const pid=h.pid, at=h.i;
        if(!ceOwn(boards,v.tf)||boards[v.tf]==null) boards[v.tf]=[];
        const dst=boards[v.tf]; if(!Array.isArray(dst)) throw new Error(caT('noFolder'));
        const [b]=h.arr.splice(h.i,1);
        dst.splice(v.to==null?dst.length:Math.min(v.to,dst.length),0,b);
        ceSave(v.fk); if(v.tf!==v.fk) baFresh(v.tf);
        return { msg:caT('doneMove')(ceFName(v.tf)), key:v.tf,
          undo(){ const x=ceFind(v.tf,v.bid); if(!x) return; const src=ceArr(v.fk,pid); if(!src) return;
            const [y]=x.arr.splice(x.i,1); src.splice(Math.min(at,src.length),0,y); ceSave(v.fk); if(v.tf!==v.fk) baFresh(v.tf); } };
      }
    };

    /* Таблиця (tbl, 04-table.js): b.cols=[{id,t,ty}], b.rows=[{id,c:{colId:значення}}].
       Значення приводимо до типу колонки так само, як його пише сама таблиця. */
    const TB_STATUS=['Заплановано','У роботі','Готово'];
    /* Значення, яке не підходить колонці, — ВІДМОВА з поясненням, а не порожня клітинка:
       інакше «Done» у колонці статусу мовчки стер би наявне «У роботі» (рецензент даних 05.12.2026).
       Порожній текст — явне «очистити клітинку». */
    function ceCell(col,text){
      const t=String(text==null?'':text).slice(0,500).trim();
      const ty=(col&&col.t)||'';
      if(col.ty==='plan') return {why:caT('planCol')};
      if(t==='') return {val:''};
      if(col.ty==='num'){ const n=parseFloat(t.replace(',','.').replace(/\s/g,'')); return /^-?[\d\s]+([.,]\d+)?$/.test(t)&&Number.isFinite(n)?{val:n}:{why:caT('badCell')(ty,'число')}; }
      if(col.ty==='check'){ if(/^(1|true|так|yes|✓|✔|✅|x)$/i.test(t)) return {val:true}; if(/^(0|false|ні|no|—|-)$/i.test(t)) return {val:false};
        return {why:caT('badCell')(ty,'так / ні')}; }
      if(col.ty==='status') return TB_STATUS.indexOf(t)>=0?{val:t}:{why:caT('badCell')(ty,TB_STATUS.join(' / '))};
      if(col.ty==='date') return /^\d{4}-\d{2}-\d{2}$/.test(t)?{val:t}:{why:caT('badCell')(ty,'РРРР-ММ-ДД')};
      return {val:t};
    }
    function ceTable(inp){
      const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
      const h=ceFind(fk,inp.blockId); if(!h) return {why:caT('noBlock')};
      if(h.b.type!=='tbl'||!Array.isArray(h.b.cols)) return {why:caT('notTable')};
      if(h.b.mode==='days') return {why:caT('daysTable')};
      return {fk, h, rows:Array.isArray(h.b.rows)?h.b.rows:[]};
    }
    ACTIONS['table.set']={
      id:'table.set', fields:{folderKey:'id', blockId:'id', row:'int (-1 = назва колонки)', col:'int', text:'text≤500'}, keys:['board'], ready:ceReady,
      check(inp){
        const t=ceTable(inp); if(t.why) return t;
        const {fk,h,rows}=t, row=inp.row, col=inp.col;
        if(!Number.isInteger(col)||col<0||col>=h.b.cols.length||!Number.isInteger(row)||row<-1||row>=rows.length) return {why:caT('noCell')};
        const text=String(inp.text==null?'':inp.text);
        if(row>=0){ const c=ceCell(h.b.cols[col],text); if(c.why) return {why:c.why}; }   // кривий тип — відмова ДО запису
        return {val:{fk, bid:String(h.b.id), row, colId:h.b.cols[col].id, rowId:row>=0?rows[row].id:null, text}};
      },
      say(v){ return caT('sayCell')(ceFName(v.fk), caStr(v.text,120)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const col=(h.b.cols||[]).find(c=>c&&c.id===v.colId); if(!col) throw new Error(caT('noCell'));
        let undo;
        if(v.row<0){ const prev=col.t; col.t=caStr(v.text,60)||col.t;
          undo=()=>{ const x=ceFind(v.fk,v.bid); const c=x&&(x.b.cols||[]).find(c=>c&&c.id===v.colId); if(c){ c.t=prev; ceSave(v.fk); } }; }
        else { const r=(h.b.rows||[]).find(r=>r&&r.id===v.rowId); if(!r) throw new Error(caT('noRow'));
          if(!r.c||typeof r.c!=='object') r.c={};
          const cv=ceCell(col,v.text); if(cv.why) throw new Error(cv.why);
          const had=ceOwn(r.c,v.colId), prev=r.c[v.colId]; r.c[v.colId]=cv.val;
          undo=()=>{ const x=ceFind(v.fk,v.bid); const rr=x&&(x.b.rows||[]).find(q=>q&&q.id===v.rowId); if(!rr||!rr.c) return;
            if(had) rr.c[v.colId]=prev; else delete rr.c[v.colId]; ceSave(v.fk); }; }
        ceSave(v.fk);
        return { msg:caT('doneCell')(ceFName(v.fk)), key:v.fk, undo };
      }
    };
    ACTIONS['table.row_add']={
      id:'table.row_add', fields:{folderKey:'id', blockId:'id', cells:'list≤20 of text≤500', at:'int?'}, keys:['board'], ready:ceReady,
      check(inp){
        const t=ceTable(inp); if(t.why) return t;
        if(t.rows.length>=500) return {why:caT('noRow')};   // межа самої таблиці (TB_MAXR, 04-table.js)
        const cells=Array.isArray(inp.cells)?inp.cells.slice(0,20).map(x=>String(x==null?'':x)):[];
        for(let i=0;i<cells.length&&i<t.h.b.cols.length;i++){ const col=t.h.b.cols[i];
          if(cells[i]!==''&&col.ty!=='plan'){ const c=ceCell(col,cells[i]); if(c.why) return {why:c.why}; } }
        const at=Number.isInteger(inp.at)&&inp.at>=0?inp.at:null;
        return {val:{fk:t.fk, bid:String(t.h.b.id), cells, at}};
      },
      say(v){ return caT('sayRowAdd')(ceFName(v.fk))+': '+caStr(v.cells.join(' · '),160); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        if(!Array.isArray(h.b.rows)) h.b.rows=[];
        const row={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), c:{}};
        (h.b.cols||[]).forEach((col,i)=>{ if(col&&col.ty!=='plan'&&i<v.cells.length&&v.cells[i]!==''){ const c=ceCell(col,v.cells[i]); if(!c.why) row.c[col.id]=c.val; } });
        h.b.rows.splice(v.at==null?h.b.rows.length:Math.min(v.at,h.b.rows.length),0,row); ceSave(v.fk);
        return { msg:caT('doneRowAdd')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x||!Array.isArray(x.b.rows)) return; const i=x.b.rows.findIndex(r=>r&&r.id===row.id);
            if(i>=0){ x.b.rows.splice(i,1); ceSave(v.fk); } } };
      }
    };
    ACTIONS['table.row_remove']={
      id:'table.row_remove', fields:{folderKey:'id', blockId:'id', row:'int'}, keys:['board'], ready:ceReady,
      check(inp){
        const t=ceTable(inp); if(t.why) return t;
        if(!Number.isInteger(inp.row)||inp.row<0||inp.row>=t.rows.length) return {why:caT('noRow')};
        return {val:{fk:t.fk, bid:String(t.h.b.id), rowId:t.rows[inp.row].id}};
      },
      say(v){ return caT('sayRowDel')(ceFName(v.fk)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const i=(h.b.rows||[]).findIndex(r=>r&&r.id===v.rowId); if(i<0) throw new Error(caT('noRow'));
        const [keep]=h.b.rows.splice(i,1); ceSave(v.fk);
        return { msg:caT('doneRowDel')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x||!Array.isArray(x.b.rows)||x.b.rows.some(r=>r&&r.id===v.rowId)) return;
            x.b.rows.splice(Math.min(i,x.b.rows.length),0,keep); ceSave(v.fk); } };
      }
    };

    /* Колонки таблиці й назва (етап Б, 06.12.2026). Тип колонки змінюємо, лише якщо всі наявні значення
       підходять новому типу (інакше відмова з поясненням — нічого не губимо). Колонку прибираємо разом
       зі значеннями; «Скасувати» повертає і колонку, і значення. Межа — 20 колонок (TB_MAXC, 04-table.js). */
    const TB_TYS=['text','num','check','date','status'];
    ACTIONS['table.rename']={
      id:'table.rename', fields:{folderKey:'id', blockId:'id', title:'text≤80'}, keys:['board'], ready:ceReady,
      check(inp){ const t=ceTable(inp); if(t.why) return t;
        const title=caStr(inp.title,80); if(!title) return {why:caT('badBlockField')('tbl','title')};
        return {val:{fk:t.fk, bid:String(t.h.b.id), title, old:String(t.h.b.title||'')}}; },
      say(v){ return caT('sayTblRename')(v.old,v.title); },
      run(v){ const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const prev=h.b.title; h.b.title=v.title; ceSave(v.fk);
        return { msg:caT('doneCell')(ceFName(v.fk)), key:v.fk, undo(){ const x=ceFind(v.fk,v.bid); if(x){ x.b.title=prev; ceSave(v.fk); } } }; }
    };
    ACTIONS['table.col_add']={
      id:'table.col_add', fields:{folderKey:'id', blockId:'id', t:'text≤40', ty:'text|num|check|date|status?', at:'int?'}, keys:['board'], ready:ceReady,
      check(inp){ const t=ceTable(inp); if(t.why) return t;
        if(t.h.b.cols.length>=20) return {why:caT('manyCols')};
        const name=caStr(inp.t,40); if(!name) return {why:caT('badBlockField')('tbl','t')};
        const ty=inp.ty==null||inp.ty===''?'text':inp.ty; if(TB_TYS.indexOf(ty)<0) return {why:caT('badBlockField')('tbl','ty')};
        const at=Number.isInteger(inp.at)&&inp.at>=0?inp.at:null;
        return {val:{fk:t.fk, bid:String(t.h.b.id), name, ty, at}}; },
      say(v){ return caT('sayColAdd')(v.name, ceFName(v.fk)); },
      run(v){ const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const col={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,7), t:v.name, ty:v.ty};
        h.b.cols.splice(v.at==null?h.b.cols.length:Math.min(v.at,h.b.cols.length),0,col); ceSave(v.fk);
        return { msg:caT('doneCell')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x||!Array.isArray(x.b.cols)) return; const i=x.b.cols.findIndex(c=>c&&c.id===col.id);
            if(i>=0){ x.b.cols.splice(i,1); (x.b.rows||[]).forEach(r=>{ if(r&&r.c) delete r.c[col.id]; }); ceSave(v.fk); } } }; }
    };
    ACTIONS['table.col_set']={
      id:'table.col_set', fields:{folderKey:'id', blockId:'id', col:'int', t:'text≤40?', ty:'text|num|check|date|status?'}, keys:['board'], ready:ceReady,
      check(inp){ const t=ceTable(inp); if(t.why) return t;
        const col=Number.isInteger(inp.col)?t.h.b.cols[inp.col]:null; if(!col) return {why:caT('noCell')};
        const name=inp.t==null||inp.t===''?null:caStr(inp.t,40);
        const ty=inp.ty==null||inp.ty===''?null:inp.ty;
        if(!name&&!ty) return {why:caT('badBlockField')('tbl','t / ty')};
        if(ty&&TB_TYS.indexOf(ty)<0) return {why:caT('badBlockField')('tbl','ty')};
        if(ty&&ty!==col.ty){
          /* Лише БЕЗ ВТРАТ (рецензент даних 06.12.2026): «0501234567» як число втратив би нуль, «1,50» → 1.5.
             Число — лише якщо запис числа дає той самий текст; галочка — лише з так/ні; дата й статус — точно.
             Таблиця, що була таблицею днів (b.days), — не чіпаємо: там свої значення. */
          if(t.h.b.days&&typeof t.h.b.days==='object'&&Object.keys(t.h.b.days).length) return {why:caT('colTypeKeep')(col.t||'', ty)};
          for(const r of t.rows){ const v=r&&r.c?r.c[col.id]:undefined; if(v===undefined||v===''||v===null) continue;
            const src=v===true?'так':v===false?'ні':String(v).trim();
            const c=ceCell({t:col.t,ty}, src); if(c.why) return {why:caT('colTypeKeep')(col.t||'', ty)};
            if(ty!=='check'&&String(c.val)!==src) return {why:caT('colTypeKeep')(col.t||'', ty)}; }
        }
        return {val:{fk:t.fk, bid:String(t.h.b.id), colId:col.id, name, ty, old:col.t||''}}; },
      say(v){ return caT('sayColSet')(v.old, v.name||v.old, v.ty); },
      run(v){ const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const col=(h.b.cols||[]).find(c=>c&&c.id===v.colId); if(!col) throw new Error(caT('noCell'));
        const prev={t:col.t, ty:col.ty}, vals=Object.create(null);   // без прототипу: рядок з id «__proto__» теж повернеться
        if(v.ty&&v.ty!==col.ty) (h.b.rows||[]).forEach(r=>{ if(!r||!r.c||!ceOwn(r.c,v.colId)) return; const old=r.c[v.colId];
          if(old===undefined||old===''||old===null) return; vals[r.id]=old;
          const c=ceCell({t:col.t,ty:v.ty}, old===true?'так':old===false?'ні':String(old).trim()); if(!c.why) r.c[v.colId]=c.val; });
        if(v.name) col.t=v.name; if(v.ty) col.ty=v.ty; ceSave(v.fk);
        return { msg:caT('doneCell')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); const c=x&&(x.b.cols||[]).find(q=>q&&q.id===v.colId); if(!c) return;
            c.t=prev.t; c.ty=prev.ty; (x.b.rows||[]).forEach(r=>{ if(r&&r.c&&ceOwn(vals,r.id)) r.c[v.colId]=vals[r.id]; }); ceSave(v.fk); } }; }
    };
    ACTIONS['table.col_remove']={
      id:'table.col_remove', fields:{folderKey:'id', blockId:'id', col:'int'}, keys:['board'], ready:ceReady,
      check(inp){ const t=ceTable(inp); if(t.why) return t;
        const col=Number.isInteger(inp.col)?t.h.b.cols[inp.col]:null; if(!col) return {why:caT('noCell')};
        if(t.h.b.cols.length<=1) return {why:caT('lastCol')};
        return {val:{fk:t.fk, bid:String(t.h.b.id), colId:col.id, name:col.t||'', filled:0}}; },
      say(v){ return caT('sayColDel')(v.name, ceFName(v.fk), v.filled); },
      run(v){ const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const i=(h.b.cols||[]).findIndex(c=>c&&c.id===v.colId); if(i<0) throw new Error(caT('noCell'));
        /* як ручне «Видалити колонку» (04-table.js): прибираємо лише опис колонки; значення лишаються
           в рядках невидимими, b.chart не чіпаємо — «Повернути» просто повертає колонку на місце */
        const [col]=h.b.cols.splice(i,1);
        ceSave(v.fk);
        return { msg:caT('doneCell')(ceFName(v.fk)), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid); if(!x||!Array.isArray(x.b.cols)||x.b.cols.some(c=>c&&c.id===v.colId)) return;
            x.b.cols.splice(Math.min(i,x.b.cols.length),0,col); ceSave(v.fk); } }; }
    };

    /* Папки. Перейменування — як «Перейменувати» в меню папки. Перемістити й прибрати — дії з
       ask:true: якщо їх доручив Claude, run() ще раз питає людину шторкою (рішення Ярослава
       05.12.2026: «усе як я, тільки папки погоджувати зі мною»). Прибирання — тим самим
       folderDeleteLater, що й меню: папка зникає одразу, а стирається за 5,6 с — «Скасувати» встигає. */
    ACTIONS['folder.rename']={
      id:'folder.rename', fields:{folderKey:'id', name:'text≤60', emoji:'emoji?'}, keys:['folders_cfg','folders_order'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const name=caStr(inp.name,60); if(!name) return {why:caT('noFolder')};
        const emoji=inp.emoji!==undefined&&inp.emoji!==''?safeEmoji(caStr(inp.emoji,16),folders[fk].emoji||'📁'):null;
        return {val:{fk, name, emoji, old:folders[fk].name||fk}};
      },
      say(v){ return caT('sayRename')(v.old, v.name); },
      run(v){
        const f=folders[v.fk]; if(!f) throw new Error(caT('noFolder'));
        const prev={name:f.name, emoji:f.emoji, icon:f.icon};
        f.name=v.name; if(v.emoji){ f.emoji=v.emoji; f.icon=folderIconFor(v.emoji); }
        saveFolders(); try{ renderDashboard(); }catch(_){}
        return { msg:caT('doneRename')(v.name), key:v.fk,
          undo(){ const g=folders[v.fk]; if(!g) return; g.name=prev.name; g.emoji=prev.emoji; g.icon=prev.icon; saveFolders(); try{ renderDashboard(); }catch(_){} } };
      }
    };
    const ceKids=fk=>Object.keys(folders).filter(k=>folders[k]&&folders[k].parent===fk);
    function ceUnder(root,k){ const seen={}; let x=k; while(x&&!seen[x]){ if(x===root) return true; seen[x]=1; x=ceOwn(folders,x)?folders[x].parent:''; } return false; }
    ACTIONS['folder.move']={
      id:'folder.move', ask:true, fields:{folderKey:'id', parent:'id?'}, keys:['folders_cfg','folders_order'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const par=inp.parent==null||inp.parent===''?'':ceFolder(inp.parent);
        if(inp.parent&&!par) return {why:caT('noFolder')};
        if(par&&ceUnder(fk,par)) return {why:caT('badParent')};
        return {val:{fk, par, name:folders[fk].name||fk, pname:par?(folders[par].name||par):''}};
      },
      say(v){ return caT('sayFMove')(v.name, v.pname); },
      run(v){
        const f=folders[v.fk]; if(!f) throw new Error(caT('noFolder'));
        if(v.par&&(!ceFolder(v.par)||ceUnder(v.fk,v.par))) throw new Error(caT('badParent'));
        const prev=f.parent;
        if(v.par) f.parent=v.par; else delete f.parent;
        saveFolders(); try{ renderDashboard(); }catch(_){}
        return { msg:caT('doneFMove')(v.name), key:v.fk,
          undo(){ const g=folders[v.fk]; if(!g) return; if(prev) g.parent=prev; else delete g.parent; saveFolders(); try{ renderDashboard(); }catch(_){} } };
      }
    };
    ACTIONS['folder.remove']={
      id:'folder.remove', ask:true, fields:{folderKey:'id'}, keys:['folders_cfg','folders_order','board'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        if(!folders[fk].custom) return {why:caT('builtin')};
        return {val:{fk, name:folders[fk].name||fk, kids:ceKids(fk).length}};
      },
      say(v){ return caT('sayFRemove')(v.name, v.kids); },
      run(v){
        if(!folderDeleteLater(v.fk, 5600)) throw new Error(caT('noFolder'));
        return { msg:caT('doneFRemove')(v.name), key:v.fk, undo(){ folderDeleteCancel(v.fk); } };
      }
    };

    /* ══ Видалення й порядок (06.12.2026, запит Ярослава: «щоб Claude міг усе видаляти… і сортувати») ══
       Кожна дія робить РІВНО те, що кнопка людини, з тими самими запобіжниками:
         • ціль — як «Видалити місію» в Журналі (41-journal.js): не з грошима в конверті чи скарбничці;
           мрії відвʼязуються; шаблони Планера цілі й її НЕвиконані блоки від сьогодні прибираються;
           ask:true — для Claude шторка в застосунку (рішення «В»: ціль — шторкою, дрібне — одразу з «Повернути»);
         • операція Гаманця — як «Видалити операцію» (46-wallet.js): рух конверта й переказ — лише вручну;
         • блок Плану — лише невиконаний і не з повтору (виконаний міг записати дохід; повтор зʼявиться знову);
         • запис щоденника за день — як очищення дня (22-diary.js).
       «Повернути» кладе на старе місце саме той обʼєкт, якщо його за цей час не повернули інакше. */
    const caL=(u,e)=>caLang()==='en'?e:u;
    const caPos=(arr,to)=>Number.isInteger(to)&&to>=0&&to<arr.length;
    const caYm=ym=>typeof ym==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(ym);
    const caDs=ds=>typeof ds==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(ds);
    const caSid=x=>(x&&x.id!=null&&x.id!=='')?String(x.id):'';
    // перемістити елемент масиву з i на j (j — місце в списку ПІСЛЯ вилучення)
    const caShift=(arr,i,j)=>{ const [x]=arr.splice(i,1); arr.splice(Math.min(j,arr.length),0,x); };
    const caPlanFresh=()=>{ try{ plRerender(); }catch(_){} try{ if(typeof pnRender==='function') pnRender(); }catch(_){} caGoalsFresh(); };

    ACTIONS['goal.remove']={
      id:'goal.remove', ask:true, fields:{goalId:'id'}, keys:['goals_data','envelopes','wishes_board'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g||g.id==null) return {why:caT('noGoal')};
        const held=(typeof mrSaved==='function'?mrSaved(g):0)+(typeof pzSaved==='function'?pzSaved(g):0);
        if(held>0) return {why:caL('У конверті цієї цілі лежить '+money(held)+' — спершу поверни гроші в Гаманець, тоді ціль можна видалити',
          'This goal’s envelope holds '+money(held)+' — move the money back to the Wallet first')};
        return {val:{gid:String(g.id), name:String(g.name||''), ms:(g.ms||[]).length, st:(g.steps||[]).length}};
      },
      say(v){ return caL('Видалити ціль «'+caFlowTxt(v.name,80)+'»: зникнуть її кроки ('+(v.ms+v.st)+'), трекер і невиконані блоки Плану від сьогодні. Виконані блоки Плану лишаться',
        'Delete goal “'+caFlowTxt(v.name,80)+'”: its steps ('+(v.ms+v.st)+'), tracker and undone Planner blocks from today go away. Done Planner blocks stay'); },
      run(v){
        const g=(goalsData.goals||[]).find(x=>x&&String(x.id)===v.gid); if(!g) throw new Error(caT('noGoal'));
        if(((typeof mrSaved==='function'?mrSaved(g):0)+(typeof pzSaved==='function'?pzSaved(g):0))>0) throw new Error(caL('У конверті цілі є гроші','The goal envelope holds money'));
        const gi=goalsData.goals.indexOf(g);
        // мрії, що були привʼязані (той самий відбір, що mrUnlinkWishes) — щоб «Повернути» привʼязало їх знову
        const ws=(Array.isArray(wishes)?wishes:[]).filter(w=>w&&(String(w.goalId||'')===String(g.id)||(g.wishId&&String(w.id)===String(g.wishId)&&w.goalId)))
          .map(w=>({id:String(w.id), goalId:w.goalId}));
        try{ if(typeof mrUnlinkWishes==='function') mrUnlinkWishes(g); }catch(_){}
        // шаблони Планера цієї цілі і їхні НЕвиконані блоки від сьогодні — як jnClearFuture (41-journal.js)
        const p=plData(), td=ymdLocal();
        const ids=['rt_m_'+g.id].concat((typeof jnOtherTpls==='function'?jnOtherTpls(g):[]).filter(t=>/^rt_ai_/.test(String(t.id))).map(t=>t.id));
        const tpls=[]; (p.recurring||[]).forEach((t,i)=>{ if(t&&ids.includes(t.id)) tpls.push({t,i}); });
        if(tpls.length) p.recurring=p.recurring.filter(t=>!(t&&ids.includes(t.id)));
        const blks=[];
        Object.keys(p.blocksByDay||{}).forEach(ds=>{ const L=p.blocksByDay[ds]; if(ds<td||!Array.isArray(L)) return;
          L.forEach((b,i)=>{ if(b&&ids.includes(b.fromRecur)&&!b.done) blks.push({ds,b,i}); });
          p.blocksByDay[ds]=L.filter(b=>!(b&&ids.includes(b.fromRecur)&&!b.done)); });
        goalsData.goals.splice(gi,1); saveGoals(); caPlanFresh();
        return { msg:caL('Ціль «'+caOne(v.name)+'» видалено','Goal “'+caOne(v.name)+'” deleted'), key:v.gid,
          undo(){ if(!caReady(['goals_data','wishes_board'])) return;
            if(!Array.isArray(goalsData.goals)) goalsData.goals=[];
            if(goalsData.goals.some(x=>x&&String(x.id)===v.gid)) return;   // уже повернули інакше
            goalsData.goals.splice(Math.min(gi,goalsData.goals.length),0,g);
            const q=plData(); if(!Array.isArray(q.recurring)) q.recurring=[];
            tpls.forEach(x=>{ if(!q.recurring.some(t=>t&&t.id===x.t.id)) q.recurring.splice(Math.min(x.i,q.recurring.length),0,x.t); });
            blks.forEach(x=>{ const L=Array.isArray(q.blocksByDay[x.ds])?q.blocksByDay[x.ds]:(q.blocksByDay[x.ds]=[]);
              if(!L.some(b=>b&&b.id===x.b.id)) L.splice(Math.min(x.i,L.length),0,x.b); });
            let wn=0; ws.forEach(x=>{ const w=(wishes||[]).find(y=>y&&String(y.id)===x.id); if(w&&!w.goalId){ w.goalId=x.goalId; wn++; } });
            if(wn){ try{ saveWishes(); renderWishes(); }catch(_){} }
            saveGoals(); caPlanFresh(); } };
      }
    };

    // віха (ms, «крок» на сторінці цілі) і крок (steps) — однаково: знайти за id, прибрати, «Повернути» — на те саме місце
    function caListRemove(kind){
      const isMs=kind==='ms', idF=isMs?'msId':'stepId';
      return {
        id:isMs?'milestone.remove':'step.remove', fields:{goalId:'id', [idF]:'id?', at:'int?', expect:'text?'}, keys:['goals_data'],
        check(inp){
          const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
          const x=caPick(g[kind],inp[idF],inp.at); if(!x) return {why:caL('Такого кроку нема','No such step')};
          const t=String(x.t||x.name||'');
          if(inp.expect!=null&&t!==String(inp.expect)) return {why:caL('Такого кроку нема','No such step')};
          return {val:{gid:String(g.id||g.name), gname:String(g.name||''), xid:caSid(x), at:g[kind].indexOf(x), t}};
        },
        say(v){ return caL('Прибрати крок «'+caFlowTxt(v.t,100)+'» з цілі «'+caFlowTxt(v.gname,60)+'»','Remove step “'+caFlowTxt(v.t,100)+'” from goal “'+caFlowTxt(v.gname,60)+'”'); },
        run(v){
          const g=jnGoalById(v.gid); if(!g||!Array.isArray(g[kind])) throw new Error(caT('noGoal'));
          const x=caPick(g[kind],v.xid,v.at); if(!x||String(x.t||x.name||'')!==v.t) throw new Error(caL('Такого кроку нема','No such step'));
          if(!caSid(x)) x.id=(isMs?'ms_':'st_')+Date.now()+'_'+caRnd();
          const xid=caSid(x), i=g[kind].indexOf(x); g[kind].splice(i,1); saveGoals(); caGoalsFresh();
          return { msg:caL('Крок «'+caOne(v.t)+'» прибрано','Step “'+caOne(v.t)+'” removed'), key:v.gid,
            undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid); if(!q) return;
              if(!Array.isArray(q[kind])) q[kind]=[]; if(q[kind].indexOf(x)>=0||q[kind].some(y=>caSid(y)===xid)) return;
              q[kind].splice(Math.min(i,q[kind].length),0,x); saveGoals(); caGoalsFresh(); } };
        }
      };
    }
    ACTIONS['milestone.remove']=caListRemove('ms');
    ACTIONS['step.remove']=caListRemove('steps');

    ACTIONS['plan.remove']={
      id:'plan.remove', fields:{ds:'YYYY-MM-DD', blockId:'id'}, keys:['goals_data'],
      check(inp){
        if(!caDs(inp.ds)) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const L=(plData().blocksByDay||{})[inp.ds];
        const b=Array.isArray(L)?L.find(x=>x&&caSid(x)&&caSid(x)===String(inp.blockId)):null;
        if(!b){   // справа «Плану» без часу (p.tasks) — як «Видалити» в її меню (65-plan.js): будь-яку, і зроблену теж
          const t=(plData().tasks||[]).find(x=>x&&caSid(x)&&caSid(x)===String(inp.blockId));
          if(t) return {val:{ds:inp.ds, bid:caSid(t), t:String(t.t||''), task:true}};
          return {why:caL('Такого блоку чи справи в Плані нема','No such Planner block or task')}; }
        if(b.done) return {why:caL('Блок уже виконано — спершу зніми відмітку в Плані (виконаний міг записати дохід)','The block is done — uncheck it in the Planner first')};
        if(b.fromRecur) return {why:caL('Це повтор із шаблону — його прибирають у Планері вручну, інакше він зʼявиться знову','This is a repeat from a template — remove it in the Planner by hand')};
        return {val:{ds:inp.ds, bid:caSid(b), t:String(b.t||'')}};
      },
      say(v){ return caL('Прибрати з Плану «'+caFlowTxt(v.t,80)+'» ('+v.ds+')','Remove “'+caFlowTxt(v.t,80)+'” from the Planner ('+v.ds+')'); },
      run(v){
        if(v.task){
          const p=plData(), i=(p.tasks||[]).findIndex(x=>x&&caSid(x)===v.bid); if(i<0) throw new Error(caL('Справи вже нема','The task is gone'));
          const [t]=p.tasks.splice(i,1); saveGoals(); caPlanFresh();
          return { msg:caL('Справу «'+caOne(v.t)+'» прибрано з Плану','Task “'+caOne(v.t)+'” removed'), key:v.bid,
            undo(){ if(!caReady(['goals_data'])) return; const q=plData(); if(!Array.isArray(q.tasks)) q.tasks=[];
              if(q.tasks.some(x=>x&&caSid(x)===v.bid)) return; q.tasks.splice(Math.min(i,q.tasks.length),0,t); saveGoals(); caPlanFresh(); } };
        }
        const p=plData(), L=p.blocksByDay[v.ds]; const i=Array.isArray(L)?L.findIndex(x=>x&&caSid(x)===v.bid):-1;
        if(i<0||L[i].done) throw new Error(caL('Блок змінився — нічого не прибрано','The block changed — nothing removed'));
        const [b]=L.splice(i,1); saveGoals(); caPlanFresh();
        return { msg:caL('«'+caOne(v.t)+'» прибрано з Плану','“'+caOne(v.t)+'” removed from the Planner'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return; const q=plData(); const M=Array.isArray(q.blocksByDay[v.ds])?q.blocksByDay[v.ds]:(q.blocksByDay[v.ds]=[]);
            if(M.some(x=>x&&caSid(x)===v.bid)) return; M.splice(Math.min(i,M.length),0,b); saveGoals(); caPlanFresh(); } };
      }
    };

    ACTIONS['money.remove']={
      id:'money.remove', fields:{opId:'id'}, keys:['fin_ops','envelopes'],
      check(inp){
        const hits=(finOps||[]).filter(o=>o&&o.id!=null&&String(o.id)===String(inp.opId));
        if(!hits.length) return {why:caL('Такої операції нема','No such entry')};
        if(hits.length>1) return {why:caL('Під цим id кілька записів — видали потрібний вручну','Several entries share this id — delete it by hand')};
        const o=hits[0], no=caOpLocked(o); if(no) return {why:no};
        return {val:{oid:String(o.id), type:o.type==='in'?'in':'out', amount:+o.amount||0, cur:o.cur||'', label:String(o.label||''), date:String(o.date||'')}};
      },
      say(v){ return caL('Видалити операцію «'+caFlowTxt(v.label,60)+'» '+(v.type==='in'?'+':'−')+money(v.amount,v.cur||undefined)+' ('+caFlowTxt(v.date,10)+')',
        'Delete entry “'+caFlowTxt(v.label,60)+'” '+(v.type==='in'?'+':'−')+money(v.amount,v.cur||undefined)+' ('+caFlowTxt(v.date,10)+')'); },
      run(v){
        const i=(finOps||[]).findIndex(o=>o&&String(o.id)===v.oid); if(i<0) throw new Error(caL('Такої операції нема','No such entry'));
        const no=caOpLocked(finOps[i]); if(no) throw new Error(no);
        const [o]=finOps.splice(i,1); saveFinOps(); caFresh();
        return { msg:caL('Операцію «'+caOne(v.label)+'» видалено','Entry “'+caOne(v.label)+'” deleted'), key:v.oid,
          undo(){ if(!caReady(['fin_ops'])||finOps.some(x=>x&&String(x.id)===v.oid)) return;
            finOps.splice(Math.min(i,finOps.length),0,o); saveFinOps(); caFresh(); } };
      }
    };
    // що видаляють лише вручну у своєму розділі — як «Видалити операцію» (46-wallet.js) і op_edit Флоу
    function caOpLocked(o){
        if(o._adj) return '';   // звірка балансу — просте коригування: прибрати можна (09.12.2026)
        if(o.envId) return caL('Це рух конверта — його видаляють у самому конверті, щоб суми не розійшлись','This is an envelope move — delete it in the envelope');
        if(o._tr) return caL('Це частина переказу — його видаляють вручну','This is part of a transfer — delete it by hand');
        // запис боргу, Роботи (зарплата), стартовий залишок чи обмін валют — живе у своєму розділі, як і для op_edit Флоу:
        // інакше Гаманець розійдеться з боргом чи зміною
        if(o._debtId||o._autoSal||o._salPart||o._xid||String(o.id||'').startsWith('start_')||(typeof wlLinkedNote==='function'&&wlLinkedNote(o)))
          return caL('Цей запис повʼязаний з боргом, Роботою чи обміном — його видаляють у своєму розділі вручну','This entry is linked to a debt, Work or exchange — delete it there by hand');
        return '';
    }

    ACTIONS['diary.remove']={
      id:'diary.remove', ask:true, fields:{ds:'YYYY-MM-DD'}, keys:['diary_entries_v1'],
      check(inp){
        if(!caDs(inp.ds)) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        if(!ceOwn(diaryEntries,inp.ds)||!diaryEntries[inp.ds]) return {why:caL('За цей день запису нема','No entry that day')};
        return {val:{ds:inp.ds, t:caStr(diaryEntries[inp.ds].text,60)}};
      },
      say(v){ return caL('Видалити запис щоденника за '+v.ds+(v.t?' («'+caFlowTxt(v.t,50)+'…»)':'')+' разом із голосовим записом і настроєм дня','Delete the diary entry for '+v.ds+(v.t?' (“'+caFlowTxt(v.t,50)+'…”)':'')+' with its voice note and mood'); },
      run(v){
        const e=ceOwn(diaryEntries,v.ds)?diaryEntries[v.ds]:null; if(!e) throw new Error(caL('За цей день запису нема','No entry that day'));
        delete diaryEntries[v.ds]; saveDiaryEntries(); try{ renderDiary(); }catch(_){}
        return { msg:caL('Запис за '+v.ds+' видалено','Entry for '+v.ds+' deleted'), key:v.ds,
          undo(){ if(!caReady(['diary_entries_v1'])||ceOwn(diaryEntries,v.ds)) return; diaryEntries[v.ds]=e; saveDiaryEntries(); try{ renderDiary(); }catch(_){} } };
      }
    };

    /* ── порядок ── to — нове місце з 0 у тому самому списку */
    ACTIONS['goal.move']={
      id:'goal.move', fields:{goalId:'id', to:'int'}, keys:['goals_data'],
      check(inp){
        const L=goalsData.goals||[], g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        if(!caPos(L,inp.to)) return {why:caL('Місце — від 0 до '+(L.length-1),'Position must be 0–'+(L.length-1))};
        return {val:{gid:String(g.id||g.name), name:String(g.name||''), to:inp.to}};
      },
      say(v){ return caL('Поставити ціль «'+caFlowTxt(v.name,60)+'» на місце '+(v.to+1),'Put goal “'+caFlowTxt(v.name,60)+'” at position '+(v.to+1)); },
      run(v){
        const L=goalsData.goals, g=jnGoalById(v.gid), i=L.indexOf(g); if(i<0) throw new Error(caT('noGoal'));
        caShift(L,i,v.to); saveGoals(); caGoalsFresh();
        return { msg:caL('Ціль «'+caOne(v.name)+'» тепер '+(v.to+1)+'-а','Goal “'+caOne(v.name)+'” is now #'+(v.to+1)), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const M=goalsData.goals||[], j=M.indexOf(g); if(j<0) return; caShift(M,j,i); saveGoals(); caGoalsFresh(); } };
      }
    };
    ACTIONS['step.move']={
      id:'step.move', fields:{goalId:'id', stepId:'id', to:'int'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const L=Array.isArray(g.steps)?g.steps:[], x=caPick(L,inp.stepId); if(!x) return {why:caL('Такого кроку нема','No such step')};
        if(!caPos(L,inp.to)) return {why:caL('Місце — від 0 до '+(L.length-1),'Position must be 0–'+(L.length-1))};
        return {val:{gid:String(g.id||g.name), sid:caSid(x), t:String(x.name||x.t||''), to:inp.to}};
      },
      say(v){ return caL('Поставити крок «'+caFlowTxt(v.t,80)+'» на місце '+(v.to+1),'Put step “'+caFlowTxt(v.t,80)+'” at position '+(v.to+1)); },
      run(v){
        const g=jnGoalById(v.gid), L=g&&g.steps, x=L?caPick(L,v.sid):null; if(!x) throw new Error(caL('Такого кроку нема','No such step'));
        const i=L.indexOf(x); caShift(L,i,v.to); saveGoals(); caGoalsFresh();
        return { msg:caL('Крок «'+caOne(v.t)+'» переставлено','Step “'+caOne(v.t)+'” moved'), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid), M=q&&q.steps, j=M?M.indexOf(x):-1; if(j<0) return; caShift(M,j,i); saveGoals(); caGoalsFresh(); } };
      }
    };
    // віхи стоять за місяцями — «перенести» = інший місяць (як «Відкласти» на сторінці цілі)
    ACTIONS['milestone.move']={
      id:'milestone.move', fields:{goalId:'id', msId:'id', ym:'YYYY-MM'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const m=caPick(g.ms,inp.msId); if(!m) return {why:caL('Такого кроку нема','No such step')};
        if(!caYm(inp.ym)) return {why:caT('msYm')};
        return {val:{gid:String(g.id||g.name), mid:caSid(m), t:String(m.t||''), ym:inp.ym, was:String(m.ym||'')}};
      },
      say(v){ return caL('Перенести крок «'+caFlowTxt(v.t,80)+'» на '+caMonth(v.ym),'Move step “'+caFlowTxt(v.t,80)+'” to '+caMonth(v.ym)); },
      run(v){
        const g=jnGoalById(v.gid), m=g?caPick(g.ms,v.mid):null; if(!m) throw new Error(caL('Такого кроку нема','No such step'));
        const was=m.ym; m.ym=v.ym; saveGoals(); caGoalsFresh();
        return { msg:caL('Крок «'+caOne(v.t)+'» тепер на '+caMonth(v.ym),'Step “'+caOne(v.t)+'” moved to '+caMonth(v.ym)), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid), x=q?caPick(q.ms,v.mid):null;
            if(!x||x.ym!==v.ym) return; x.ym=was; saveGoals(); caGoalsFresh(); } };
      }
    };
    // порядок папки серед сусідів (той самий батько) у списку папок
    const ceSibs=fk=>order.filter(k=>ceOwn(folders,k)&&!folders[k].deleted&&folderVisible(k)&&(folders[k].parent||'')===(folders[fk].parent||''));
    ACTIONS['folder.order']={
      id:'folder.order', fields:{folderKey:'id', to:'int'}, keys:['folders_cfg','folders_order'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk||order.indexOf(fk)<0) return {why:caT('noFolder')};
        const s=ceSibs(fk); if(!caPos(s,inp.to)) return {why:caL('Місце — від 0 до '+(s.length-1),'Position must be 0–'+(s.length-1))};
        return {val:{fk, name:ceFName(fk), to:inp.to}};
      },
      say(v){ return caL('Поставити папку «'+caFlowTxt(v.name,60)+'» на місце '+(v.to+1),'Put folder “'+caFlowTxt(v.name,60)+'” at position '+(v.to+1)); },
      run(v){
        const i=order.indexOf(v.fk); if(i<0) throw new Error(caT('noFolder'));
        const s=ceSibs(v.fk).filter(k=>k!==v.fk); order.splice(i,1);
        // стати перед тим, хто зараз на місці to; to — останнє — одразу за останнім сусідом
        const at=v.to<s.length?order.indexOf(s[v.to]):(s.length?order.indexOf(s[s.length-1])+1:order.length);
        order.splice(at<0?order.length:at,0,v.fk); saveFolders(); try{ renderDashboard(); }catch(_){}
        return { msg:caL('Папка «'+caOne(v.name)+'» тепер '+(v.to+1)+'-а','Folder “'+caOne(v.name)+'” is now #'+(v.to+1)), key:v.fk,
          undo(){ const j=order.indexOf(v.fk); if(j<0) return; caShift(order,j,i); saveFolders(); try{ renderDashboard(); }catch(_){} } };
      }
    };
    ACTIONS['table.row_move']={
      id:'table.row_move', fields:{folderKey:'id', blockId:'id', row:'int', to:'int'}, keys:['board'], ready:ceReady,
      check(inp){
        const t=ceTable(inp); if(t.why) return t;
        if(!caPos(t.rows,inp.row)||!caPos(t.rows,inp.to)) return {why:caT('noRow')};
        return {val:{fk:t.fk, bid:String(t.h.b.id), rowId:t.rows[inp.row].id, to:inp.to}};
      },
      say(v){ return caL('Переставити рядок таблиці в «'+ceFName(v.fk)+'» на місце '+(v.to+1),'Move a table row in “'+ceFName(v.fk)+'” to position '+(v.to+1)); },
      run(v){
        const h=ceFind(v.fk,v.bid); if(!h||h.b.type!=='tbl') throw new Error(caT('noBlock'));
        const L=h.b.rows||[], i=L.findIndex(r=>r&&r.id===v.rowId); if(i<0) throw new Error(caT('noRow'));
        caShift(L,i,v.to); ceSave(v.fk);
        return { msg:caL('Рядок переставлено в «'+ceFName(v.fk)+'»','Row moved in “'+ceFName(v.fk)+'”'), key:v.fk,
          undo(){ const x=ceFind(v.fk,v.bid), M=x&&x.b.rows, j=M?M.findIndex(r=>r&&r.id===v.rowId):-1; if(j<0) return; caShift(M,j,i); ceSave(v.fk); } };
      }
    };

    /* ══ Етап 1 побажань Claude (06.12.2026) ══ */
    /* diary.add — запис щоденника за день: як «запиши в щоденник» Флоу (12-ai-agent.js, add_entry) —
       є текст дня — дописуємо через порожній рядок, не затираємо. «Повернути» — попередній текст. */
    ACTIONS['diary.add']={
      id:'diary.add', fields:{ds:'YYYY-MM-DD?', text:'text≤4000'}, keys:['diary_entries_v1'],
      check(inp,by){
        if(by!=='human'&&typeof aiSectionOff==='function'&&aiSectionOff('diary')) return {why:caL('Щоденник закрито від ШІ (Ще → AI і приватність)','The diary is closed to AI (More → AI & privacy)')};
        const td=ymdLocal(), ds=(inp.ds==null||inp.ds==='')?td:String(inp.ds);
        if(!caDs(ds)||ymdLocal(new Date(ds+'T12:00:00'))!==ds) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        if(ds>td) return {why:caL('Запис за майбутній день — ні','No entries for future days')};
        const text=String(inp.text==null?'':inp.text).replace(/\r/g,'').trim().slice(0,4000);
        if(!text) return {why:caL('Порожній запис','Empty entry')};
        return {val:{ds, text}};
      },
      say(v){ return caL('Записати в щоденник за '+v.ds+': «'+caFlowTxt(v.text,600)+'»','Write to the diary for '+v.ds+': “'+caFlowTxt(v.text,600)+'”'); },
      run(v){
        const had=ceOwn(diaryEntries,v.ds)&&diaryEntries[v.ds]?diaryEntries[v.ds]:null;
        const prev=had?{text:had.text, ts:had.ts}:null;
        const e=had||{text:'', ts:Date.now()};
        e.text=(e.text&&e.text.trim())?(String(e.text).replace(/\s+$/,'')+'\n\n'+v.text):v.text;
        e.ts=Date.now(); diaryEntries[v.ds]=e; saveDiaryEntries(); const after=e.text;
        try{ if(diaInsights.mood&&diaInsights.mood[v.ds]){ delete diaInsights.mood[v.ds]; saveDiaInsights(); } }catch(_){}   // настрій ШІ рахувався зі старого тексту
        try{ renderDiary(); }catch(_){}
        return { msg:caL('Записано в щоденник за '+v.ds,'Saved to the diary for '+v.ds), key:v.ds,
          undo(){ if(!caReady(['diary_entries_v1'])) return; const cur=ceOwn(diaryEntries,v.ds)?diaryEntries[v.ds]:null; if(!cur||cur!==e||cur.text!==after) return;   // людина вже дописала своє — не чіпаємо
            if(prev){ cur.text=prev.text; cur.ts=prev.ts; } else delete diaryEntries[v.ds];
            saveDiaryEntries(); try{ renderDiary(); }catch(_){} } };
      }
    };
    /* money.start_set — стартовий залишок валюти (08.12.2026: поле рахунку fin_accounts[].start, 08-finance.js startSet).
       Один на валюту: є — міняємо суму (і дату), нема — записуємо. cur — валюта (без неї — головна); opId — старий id start_…
       (сумісність: з нього береться валюта). Скасувати — повернути як було (чи прибрати, якщо старту не було). */
    ACTIONS['money.start_set']={
      id:'money.start_set', fields:{amount:'number>0', opId:'id?', cur:'code?', date:'YYYY-MM-DD?'}, keys:['fin_ops','fin_accounts'],
      check(inp){
        if(typeof accTrusted==='function'&&!accTrusted()) return {why:caT('wait')};
        const amount=caAmt(inp.amount); if(!(amount>0&&amount<1e9)) return {why:caT('amount')};
        let cur=inp.cur?String(inp.cur).toUpperCase():'';
        if(!cur&&inp.opId!=null&&inp.opId!==''){ const o=(finOps||[]).find(x=>opIsStart(x)&&String(x.id)===String(inp.opId)); if(!o) return {why:caL('Стартового залишку нема','No starting balance')}; cur=o.cur&&curOk(o.cur)?o.cur:mainCur(); }
        cur=cur||mainCur(); if(!curOk(cur)) return {why:caL('Невідома валюта','Unknown currency')};
        const date=inp.date?String(inp.date):''; if(date&&!/^\d{4}-\d{2}-\d{2}$/.test(date)) return {why:caL('Дата — РРРР-ММ-ДД','Date is YYYY-MM-DD')}; if(date&&date>ymdLocal()) return {why:caL('Дата в майбутньому','Date is in the future')};
        const st=startOf(cur), had=startHas(cur);   // лише читання: переніс зробить сам startSet у run
        return {val:{cur, amount, date, was:had?startAmt(cur):0, wasD:st?st.d:'', had}};
      },
      say(v){ const c=v.cur===mainCur()?undefined:v.cur;
        return v.had?caL('Стартовий залишок: '+money(v.was,c)+' → '+money(v.amount,c)+(v.date?' · від '+v.date:''),'Starting balance: '+money(v.was,c)+' → '+money(v.amount,c)+(v.date?' · from '+v.date:''))
          :caL('Стартовий залишок: '+money(v.amount,c)+(v.date?' · від '+v.date:''),'Starting balance: '+money(v.amount,c)+(v.date?' · from '+v.date:'')); },
      run(v){
        const r=startSet(v.cur, v.amount, v.date); if(r.why) throw new Error(r.why); caFresh();
        return { msg:this.say(v), key:'start:'+v.cur,
          undo(){ if(!caReady(['fin_ops','fin_accounts'])) return; const now=startOf(v.cur); if(!now||Math.abs(now.a-v.amount)>0.004) return;
            if(v.had) startSet(v.cur, v.was, v.wasD); else startRemove(v.cur); caFresh(); } };
      }
    };
    /* money.start_remove — прибрати зайвий стартовий залишок валюти (поле й старі записи-тіні). Застосунок спитає людину;
       «Скасувати» повертає як було. */
    ACTIONS['money.start_remove']={
      id:'money.start_remove', ask:true, fields:{cur:'code?'}, keys:['fin_ops','fin_accounts'],
      check(inp){
        if(typeof accTrusted==='function'&&!accTrusted()) return {why:caT('wait')};
        const cur=inp.cur?String(inp.cur).toUpperCase():mainCur(); if(!curOk(cur)) return {why:caL('Невідома валюта','Unknown currency')};
        if(!startHas(cur)) return {why:caL('Стартового залишку нема','No starting balance')};
        return {val:{cur, was:startAmt(cur)}};
      },
      say(v){ const c=v.cur===mainCur()?undefined:v.cur; return caL('Видалити стартовий залишок '+money(v.was,c)+' — баланс зменшиться на цю суму','Remove starting balance '+money(v.was,c)); },
      run(v){
        startMigrate(); const r=startRemove(v.cur); if(r.why) throw new Error(r.why); caFresh();
        return { msg:caL('Стартовий залишок видалено','Starting balance removed'), key:'start:'+v.cur,
          undo(){ if(!caReady(['fin_ops','fin_accounts'])) return; startRestore(r.snap); caFresh(); } };
      }
    };

    /* ══ Етап 2 побажань Claude (06.12.2026): Планер — додати, виконати, змінити ══
       Два види записів, як на екрані: БЛОК з часом (blocksByDay[ds], сітка дня) і СПРАВА без часу
       (plData().tasks, список «Плану», 65-plan.js). plan.add з h — блок, без h — справа.
       «Виконано» для блоку — та сама plCompleteBlock, що галочка людини (15-flow-spot.js): прив'язаний
       дохід, звичка чи крок цілі запишуться й знімуться так само. */
    const caBEnd=b=>(typeof plBlockEnd==='function'?plBlockEnd(b):(+b.endH||(+b.h+1)));
    const caHour=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=24&&Math.round(v*4)===v*4;   // крок — 15 хв
    const caHM=h=>{ const m=Math.round(h*60); return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); };
    // зайняті НЕвиконані блоки дня, що перетинають [h, endH) — крім самого себе
    // одне правило зайнятості — plBusy (10-planner.js, шкала часу етап 2а): who ≠ я і своя пара «Обʼєднати» часу не займають
    const caBusy=(ds,h,endH,self,o)=>plBusy(ds,h,endH,Object.assign({self:self||''},o||{}));
    const caBusyWhy=L=>caL('Цей час зайнято: ','This time is taken: ')+L.slice(0,3).map(b=>'«'+caFlowTxt(b.t,40)+'» '+caHM(+b.h)+'–'+caHM(caBEnd(b))).join(', ');
    const caDayOk=ds=>caDs(ds)&&ymdLocal(new Date(ds+'T12:00:00'))===ds;
    // запис Плану за id: {kind:'b', ds, list, i, x} | {kind:'t', i, x} | null
    /* onConflict (етап 2а): перетин вирішує лише людина — 'side' свідомо поруч, 'merge' спільна картка з ОДНИМ блоком.
       Без onConflict — відмова з conflict {ds,h,endH,ids}: за нею Core.run людини відкриє шторку (пакет 2б). */
    function caConflict(inp,by,busy,ds,h,endH){
      const m=inp.onConflict;
      if(m==null||m==='') return {why:caBusyWhy(busy), conflict:{ds, h, endH, ids:busy.map(caSid)}};
      if(by!=='human') return {why:caL('Перетин у часі вирішує людина','Only a person resolves an overlap')};
      if(m==='side') return {mode:'side'};
      if(m!=='merge') return {why:caL('onConflict — side або merge','onConflict must be side or merge')};
      if(busy.length!==1) return {why:caL('Обʼєднати можна лише з одним блоком','Can merge with one block only')};
      const o=busy[0], oid=caSid(o);
      if(!oid||oid.indexOf('disp_')===0||o.fromRecur) return {why:caL('Повтор із шаблону не обʼєднують — перенеси чи постав поруч','A repeat cannot be merged')};
      if(plPairMate(ds,o)) return {why:caL('«'+caFlowTxt(o.t,40)+'» уже в спільній картці — у ній лише дві справи','“'+caFlowTxt(o.t,40)+'” is already merged')};
      return {mode:'merge', partner:oid};
    }
    /* позначки перетину на блоці x (у дні day): side чи пара з partner; повертає відкат.
       Відкати шукають блоки за id у СВІЖИХ даних (getDay(): у якому дні блок зараз) — синк міг замінити обʼєкти. */
    function caMark(x,day,c){
      if(!c||!c.mode) return ()=>{};
      const xid=caSid(x);
      const fx=()=>{ const P=plData().blocksByDay||{}; for(const d of Object.keys(P)){ const f=caPlanFind(d,xid); if(f&&f.kind==='b') return f.x; } return null; };
      if(c.mode==='side'){ x.side=true; return ()=>{ const y=fx(); if(y) delete y.side; }; }
      const q=caPlanFind(day,c.partner); if(!q||q.kind!=='b') throw new Error(caL('Блок для спільної картки зник — нічого не зроблено','The block to merge with is gone'));
      const g='g_'+Date.now().toString(36)+caRnd(); x.pair=g; q.x.pair=g;
      return ()=>{ const y=fx(); if(y&&y.pair===g) delete y.pair; const r=caPlanFind(day,c.partner); if(r&&r.x.pair===g) delete r.x.pair; };
    }
    // блок пішов зі свого часу — виходить із пари (партнер, що лишився сам, теж) і з «поруч»; повертає відкат (за id)
    function caUnmark(x,day){
      const xid=caSid(x), was={pair:x.pair, side:x.side}, mates=[];
      if(x.pair){ ((plData().blocksByDay||{})[day]||[]).forEach(b=>{ if(b&&b!==x&&b.pair===x.pair){ mates.push(caSid(b)); delete b.pair; } }); }
      delete x.pair; delete x.side;
      return ()=>{ const f=caPlanFind(day,xid), y=f&&f.kind==='b'?f.x:null; if(!y) return;
        if(was.pair){ y.pair=was.pair; mates.forEach(id=>{ const m=caPlanFind(day,id); if(m&&m.kind==='b') m.x.pair=was.pair; }); }
        if(was.side) y.side=true; };
    }
    function caPlanFind(ds,id){
      const L=(plData().blocksByDay||{})[ds]; const i=Array.isArray(L)?L.findIndex(x=>x&&caSid(x)&&caSid(x)===String(id)):-1;
      if(i>=0) return {kind:'b', ds, list:L, i, x:L[i]};
      const T=plData().tasks||[], j=T.findIndex(x=>x&&caSid(x)&&caSid(x)===String(id));
      return j>=0?{kind:'t', i:j, x:T[j]}:null;
    }

    /* нагадування блоку після зміни часу чи дня — як dyMoveTo (42-day.js): старий таймер геть; є remindOffset —
       рахуємо заново від нового початку; є лише remindAt — зсуваємо на ту саму різницю. restore — повернути як було. */
    function caRemind(x, ds, before, restore){
      try{ if(reminderTimers['pl_'+x.id]){ clearTimeout(reminderTimers['pl_'+x.id]); delete reminderTimers['pl_'+x.id]; } }catch(_){}
      if(restore){ if(restore.remindAt==null) delete x.remindAt; else x.remindAt=restore.remindAt;
        if(restore.remindFired==null) delete x.remindFired; else x.remindFired=restore.remindFired; }
      else if(x.remindOffset!=null){ x.remindAt=new Date(new Date(ds+'T00:00:00').getTime()+Math.round(x.h*3600000)-x.remindOffset*60000).toISOString(); x.remindFired=false; }
      else if(x.remindAt&&before){
        const was=new Date(x.remindAt).getTime(), oldStart=new Date(before.ds+'T00:00:00').getTime()+before.h*3600000, newStart=new Date(ds+'T00:00:00').getTime()+x.h*3600000;
        if(Number.isFinite(was)&&Number.isFinite(oldStart)){ x.remindAt=new Date(was+(newStart-oldStart)).toISOString(); x.remindFired=false; } }
      try{ if(x.remindAt&&typeof plScheduleReminder==='function') plScheduleReminder(x); }catch(_){}
    }
    ACTIONS['plan.add']={
      id:'plan.add', fields:{t:'text≤200', ds:'YYYY-MM-DD?', h:'hour?', endH:'hour?', goalId:'id?', size:'S|M|L?', row:'{fk,tid,rid}?', onConflict:'side|merge?', inbox:'bool?'}, keys:['goals_data'],
      check(inp,by){
        const t=caFlowTxt(inp.t,200); if(!t) return {why:caL('Напиши, що це за справа','Say what the task is')};
        const ds=(inp.ds==null||inp.ds==='')?ymdLocal():String(inp.ds);
        if(!caDayOk(ds)) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const g=(inp.goalId!=null&&inp.goalId!=='')?jnGoalById(inp.goalId):null;
        if(inp.goalId!=null&&inp.goalId!==''&&!g) return {why:caT('noGoal')};
        const size=['S','M','L'].indexOf(inp.size)>=0?inp.size:'';
        if(by==='claude'||by==='flow'){
          const P=plData(), low=((inp.h==null||inp.h==='')?t:t.slice(0,80)).toLowerCase();
          const day=[].concat(((P.blocksByDay||{})[ds]||[]).filter(Boolean), (P.tasks||[]).filter(x=>x&&x.date===ds));
          // той самий запис того ж дня (невиконаний) — дубль: ШІ часто повторює вже додане
          if(day.some(x=>!x.done&&String(x.t||'').trim().toLowerCase()===low)) return {why:caL('«'+t+'» уже є в Плані на '+ds+' — дубль не додаю','“'+t+'” is already in the Plan on '+ds)};
          // ліміт Ярослава (06.12.2026): не більше 3 нових задач від ШІ на день — на всі цілі разом
          // повтори з шаблону (fromRecur, plan.recur_add) у ліміт не рахуються — це розклад, а не нові задачі
          const mine=day.filter(x=>!x.fromRecur&&(x._src==='claude'||x._src==='ai')).length;
          if(mine>=3) return {why:caL('На '+ds+' уже 3 задачі від ШІ — більше не додаю (ліміт). Зміни чи прибери наявні','Already 3 AI tasks on '+ds+' (limit)')};
        }
        /* inbox (шкала часу 2б): «У Вхідні» зі шторки конфлікту — справа без дати й часу (inbox:true, як швидкий запис у Вхідні).
           Лише людина; з row — справа тримає звʼязок із рядком таблиці (link tbl), і таблиця показує «у Вхідних». */
        if(inp.inbox===true){
          if(by!=='human') return {why:caL('У Вхідні зі шторки кладе людина','Only a person sends to the Inbox here')};
          let rowI=null;
          if(inp.row!=null){ const R=inp.row, okId=x=>typeof x==='string'&&x.length>0&&x.length<=64&&x.indexOf('|')<0;
            if(!R||typeof R!=='object'||!okId(R.fk)||!okId(R.tid)||!okId(R.rid)||!Object.prototype.hasOwnProperty.call(folders,R.fk)) return {why:caL('Таблицю не знайдено','Table not found')};
            rowI={fk:R.fk, tid:R.tid, rid:R.rid, fname:String(folders[R.fk].name||'').slice(0,40)}; }
          return {val:{kind:'t', inbox:true, t:t.slice(0,200), ds, gid:g?String(g.id||g.name):'', gname:g?String(g.name||''):'', size, row:rowI}};
        }
        if(inp.h==null||inp.h===''){
          if(inp.endH!=null&&inp.endH!=='') return {why:caL('endH — лише разом із h','endH needs h')};
          return {val:{kind:'t', t, ds, gid:g?String(g.id||g.name):'', gname:g?String(g.name||''):'', size}};
        }
        const h=+inp.h, endH=(inp.endH==null||inp.endH==='')?Math.min(24,h+1):+inp.endH;
        if(!caHour(h)||h>=24||!caHour(endH)||endH<=h) return {why:caL('Час — години від 0 до 24 кроком 0.25 (19.5 = 19:30), endH більше за h','Hours 0–24 in 0.25 steps, endH after h')};
        /* row — рядок таблиці папки («🔗 У Планер», 04-table.js, 09.12.2026): лише палець людини, не ШІ й не конектор.
           Блок — джерело правди (варіант Б); рядок зберігає лише посилання plan:{ds, bid}. */
        let row=null;
        if(inp.row!=null){
          const R=inp.row, okId=s=>typeof s==='string'&&s.length>0&&s.length<=64&&s.indexOf('|')<0;
          if(by!=='human') return {why:caL('Рядок таблиці ставить у Планер лише людина','Only a person links a table row')};
          if(!R||typeof R!=='object'||!okId(R.fk)||!okId(R.tid)||!okId(R.rid)||!Object.prototype.hasOwnProperty.call(folders,R.fk)) return {why:caL('Таблицю не знайдено','Table not found')};
          if(g) return {why:caL('Блок із таблиці не привʼязують до цілі','A table block cannot be tied to a goal')};
          row={fk:R.fk, tid:R.tid, rid:R.rid, fname:String(folders[R.fk].name||'').slice(0,40)};
        }
        const busy=caBusy(ds,h,endH,''); let cf=null;
        if(busy.length){ cf=caConflict(inp,by,busy,ds,h,endH); if(cf.why) return cf; }
        return {val:{kind:'b', t:t.slice(0,80), ds, h, endH, gid:g?String(g.id||g.name):'', gname:g?String(g.name||''):'', row, cf}};
      },
      say(v){ return caL('Додати в План «'+v.t+'» на '+v.ds+(v.kind==='b'?' '+caHM(v.h)+'–'+caHM(v.endH):'')+(v.cf&&v.cf.mode?(v.cf.mode==='merge'?' · спільна картка':' · поруч'):'')+(v.gname?' · ціль «'+caFlowTxt(v.gname,40)+'»':''),
        'Add “'+v.t+'” to the Plan on '+v.ds+(v.kind==='b'?' '+caHM(v.h)+'–'+caHM(v.endH):'')+(v.gname?' · goal “'+caFlowTxt(v.gname,40)+'”':'')); },
      run(v,by){
        const p=plData(), src=by==='claude'?'claude':by==='flow'?'ai':'';
        const g=v.gid?jnGoalById(v.gid):null; if(v.gid&&!g) throw new Error(caT('noGoal'));
        let id, undoFn;
        if(v.kind==='t'){
          const x={ id:'t_'+Date.now()+'_'+caRnd(), scope:'day', t:v.t, date:v.ds, c:'val', p:2, tag:'', done:false, open:false, subs:[] };
          if(v.inbox){ delete x.date; x.inbox=true; }
          if(v.row){ x.link={type:'tbl', folderKey:v.row.fk, tblId:v.row.tid, rowId:v.row.rid, fname:v.row.fname}; x.folder=v.row.fk; }
          if(g){ x.goalId=String(g.id||g.name); try{ if(typeof ypSetSz==='function') ypSetSz(x,(v.size||'m').toLowerCase()); }catch(_){}
            try{ if(typeof moOwnFolder==='function'&&moOwnFolder(g.folderKey)) x.folder=g.folderKey; }catch(_){} }
          if(src) x._src=src;
          if(!Array.isArray(p.tasks)) p.tasks=[];
          p.tasks.push(x); id=x.id;
          undoFn=()=>{ const f=caPlanFind(v.ds,id); if(!f||f.kind!=='t'||f.x.done) return false; plData().tasks.splice(f.i,1); return true; };
        } else {
          const busyNow=caBusy(v.ds,v.h,v.endH,'');
          if(busyNow.length&&!v.cf) throw new Error(caBusyWhy(busyNow));
          if(v.cf&&v.cf.mode==='merge'&&(busyNow.length!==1||caSid(busyNow[0])!==v.cf.partner)) throw new Error(caL('День змінився — нічого не зроблено','The day changed — nothing done'));
          const b={ id:'b_'+Date.now()+'_'+caRnd(), h:v.h, endH:v.endH, t:v.t, c:'val', tag:'', done:false };
          if(src) b._src=src;
          if(g){ b.link={type:'goalstep', goalId:String(g.id||g.name), goalName:String(g.name||'')}; try{ b.tag=plLinkTag(b.link)||''; }catch(_){} }
          // folder — щоб колонка «🔗 з Планера» цієї папки рахувала хвилини блоку
          if(v.row){ b.link={type:'tbl', folderKey:v.row.fk, tblId:v.row.tid, rowId:v.row.rid, fname:v.row.fname}; b.folder=v.row.fk; try{ b.tag=plLinkTag(b.link)||''; }catch(_){} }
          const unmark=caMark(b,v.ds,v.cf);
          plBlocksFor(v.ds).push(b); id=b.id;
          undoFn=()=>{ const f=caPlanFind(v.ds,id); if(!f||f.kind!=='b'||f.x.done) return false; f.list.splice(f.i,1); unmark(); return true; };
        }
        saveGoals(); caPlanFresh();
        return { msg:v.inbox?caL('«'+caOne(v.t)+'» — у Вхідних','“'+caOne(v.t)+'” is in the Inbox'):caL('«'+caOne(v.t)+'» додано в План на '+v.ds+(v.kind==='b'?' '+caHM(v.h):''),'“'+caOne(v.t)+'” added to the Plan on '+v.ds+(v.kind==='b'?' '+caHM(v.h):'')), key:id, kind:v.kind,
          undo(){ if(!caReady(['goals_data'])) return; if(undoFn()){ saveGoals(); caPlanFresh(); } } };
      }
    };

    ACTIONS['plan.done']={
      id:'plan.done', fields:{ds:'YYYY-MM-DD', blockId:'id', done:'bool'}, keys:['goals_data','envelopes','board'],
      check(inp){
        if(!caDayOk(String(inp.ds||''))) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        if(typeof inp.done!=='boolean') return {why:caL('done — true або false','done must be true or false')};
        const f=caPlanFind(inp.ds,inp.blockId); if(!f) return {why:caL('Такого блоку чи справи в Плані нема','No such Planner block or task')};
        if(!!f.x.done===inp.done) return {why:inp.done?caL('Уже виконано','Already done'):caL('Відмітки й так нема','Not done anyway')};
        /* блок із доходом (link fin): галочка пише гроші в конверт, а зняття галочки їх НЕ прибирає (plUncompleteEffects) —
           «Повернути» чи повтор дали б дохід двічі (рецензент даних 06.12.2026). Такий блок відмічає людина. */
        if(f.kind==='b'&&f.x.link&&f.x.link.type==='fin') return {why:caL('Цей блок записує дохід — його відмічає людина в Планері','This block records income — the person checks it in the Planner')};
        if(f.kind==='b'&&typeof f.x.id!=='string') return {why:caL('Старий блок — відміть його в Планері','Old block — check it in the Planner')};   // plCompleteBlock шукає суворо за рядком
        return {val:{ds:inp.ds, bid:caSid(f.x), kind:f.kind, done:inp.done, t:String(f.x.t||'')}};
      },
      say(v){ return (v.done?caL('Відмітити виконаним «','Mark done “'):caL('Зняти відмітку з «','Uncheck “'))+caFlowTxt(v.t,80)+(caLang()==='en'?'”':'»')+' ('+v.ds+')'; },
      run(v){
        const f=caPlanFind(v.ds,v.bid); if(!f||f.kind!==v.kind) throw new Error(caL('Запис змінився — нічого не зроблено','The entry changed — nothing done'));
        if(f.kind==='b'&&f.x.link&&f.x.link.type==='fin') throw new Error(caL('Цей блок записує дохід — його відмічає людина','This block records income'));
        if(!!f.x.done===v.done) throw new Error(v.done?caL('Уже виконано','Already done'):caL('Відмітки й так нема','Not done anyway'));
        // блок — той самий перемикач, що галочка людини: він сам пише й знімає наслідки (дохід, звичка, крок цілі)
        // selDate підміняємо лише на час перемикача і зберігаємо ще раз — інакше в хмару пішов би «вибраний день» Claude
        const flip=()=>{ const p=plData(), old=p.selDate; p.selDate=v.ds; try{ plCompleteBlock(v.bid); }finally{ p.selDate=old; saveGoals(); } };
        if(v.kind==='b') flip(); else { f.x.done=v.done; saveGoals(); }
        caPlanFresh();
        return { msg:(v.done?caL('Виконано: «','Done: “'):caL('Відмітку знято: «','Unchecked: “'))+caOne(v.t)+(caLang()==='en'?'”':'»'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return; const q=caPlanFind(v.ds,v.bid); if(!q||!!q.x.done!==v.done) return;
            if(q.kind==='b') flip(); else { q.x.done=!v.done; saveGoals(); } caPlanFresh(); } };
      }
    };

    /* plan.to_inbox (шкала часу 2б): «У Вхідні» зі шторки конфлікту для НАЯВНОГО блоку — блок прибрати, справа без часу у Вхідні.
       Лише людина. Звʼязок із ціллю (goalstep) і з таблицею (tbl) переходить на справу; блок із доходом чи звичкою — ні (їх наслідки живуть у блоці).
       Блок, поставлений із задачі (fromTask), просто знімається — задача повертається в список. «Скасувати» повертає як було. */
    ACTIONS['plan.to_inbox']={
      id:'plan.to_inbox', fields:{ds:'YYYY-MM-DD', blockId:'id'}, keys:['goals_data'],
      check(inp,by){
        if(by!=='human') return {why:caL('У Вхідні зі шторки кладе людина','Only a person sends to the Inbox here')};
        if(!caDayOk(String(inp.ds||''))) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const f=caPlanFind(inp.ds,inp.blockId); if(!f||f.kind!=='b') return {why:caL('Такого блоку нема','No such block')};
        if(f.x.done) return {why:caL('Виконане у Вхідні не кладуть','Done entries stay put')};
        if(f.x.fromRecur) return {why:caL('Повтор із шаблону у Вхідні не кладуть — пропусти цей день у Планері','A repeat cannot go to the Inbox')};
        const L=f.x.link; if(L&&(L.type==='fin'||L.type==='habit')) return {why:caL('Цей блок записує дохід чи звичку — його переносять у Планері','This block records income or a habit')};
        return {val:{ds:inp.ds, bid:caSid(f.x), t:String(f.x.t||'')}};
      },
      say(v){ return caL('Перенести «'+caFlowTxt(v.t,60)+'» у Вхідні (без часу)','Move “'+caFlowTxt(v.t,60)+'” to the Inbox'); },
      run(v){
        const f=caPlanFind(v.ds,v.bid); if(!f||f.kind!=='b') throw new Error(caL('Запис змінився — нічого не зроблено','The entry changed — nothing done'));
        const b=f.x, at=f.i, P=plData(); if(!Array.isArray(P.tasks)) P.tasks=[];
        const reUn=caUnmark(b,v.ds);
        f.list.splice(at,1);
        try{ if(typeof reminderTimers!=='undefined'&&reminderTimers['pl_'+b.id]){ clearTimeout(reminderTimers['pl_'+b.id]); delete reminderTimers['pl_'+b.id]; } }catch(_){}
        let tid='', origin=null;
        if(b.fromTask){ origin=P.tasks.find(x=>x&&x.id===b.fromTask)||null; if(origin) origin.slotted=false; }
        if(!origin){
          const x={ id:'t_'+Date.now()+'_'+caRnd(), scope:'day', t:String(b.t||'').slice(0,200), c:b.c||'val', p:2, tag:'', done:false, open:false, subs:[], inbox:true };
          if(b.folder) x.folder=b.folder;
          if(b.link&&b.link.type==='tbl') x.link=Object.assign({},b.link);
          if(b.link&&b.link.type==='goalstep'&&b.link.goalId) x.goalId=b.link.goalId;
          if(b._src) x._src=b._src;
          P.tasks.push(x); tid=x.id;
        }
        saveGoals(); caPlanFresh();
        return { msg:caL('«'+caOne(b.t)+'» — у Вхідних','“'+caOne(b.t)+'” is in the Inbox'), key:tid||String(b.fromTask||''), kind:'t',
          undo(){ if(!caReady(['goals_data'])) return; const Q=plData();
            if(tid){ const j=(Q.tasks||[]).findIndex(x=>x&&x.id===tid); if(j<0||Q.tasks[j].done||Q.tasks[j].slotted) return; Q.tasks.splice(j,1); }   // уже поставлена на годину — не чіпаємо
            else if(b.fromTask){ const o=(Q.tasks||[]).find(x=>x&&x.id===b.fromTask); if(o) o.slotted=true; }
            const L=plBlocksFor(v.ds); if(!L.some(x=>x&&String(x.id)===v.bid)){ L.splice(Math.min(at,L.length),0,b); try{ if(b.remindAt&&!b.remindFired) plScheduleReminder(b); }catch(_){} }
            reUn(); saveGoals(); caPlanFresh(); } };
      }
    };

    ACTIONS['plan.edit']={
      id:'plan.edit', fields:{ds:'YYYY-MM-DD', blockId:'id', t:'text≤200?', h:'hour?', endH:'hour?', toDs:'YYYY-MM-DD?', onConflict:'side|merge?'}, keys:['goals_data'],
      check(inp,by){
        if(!caDayOk(String(inp.ds||''))) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const f=caPlanFind(inp.ds,inp.blockId); if(!f) return {why:caL('Такого блоку чи справи в Плані нема','No such Planner block or task')};
        const has=k=>inp[k]!=null&&inp[k]!=='';
        if(!has('t')&&!has('h')&&!has('endH')&&!has('toDs')) return {why:caL('Нічого не змінюється: дай t, h/endH чи toDs','Nothing to change: give t, h/endH or toDs')};
        const t=has('t')?caFlowTxt(inp.t,f.kind==='b'?80:200):null; if(has('t')&&!t) return {why:caL('Порожня назва','Empty name')};
        const toDs=has('toDs')?String(inp.toDs):null; if(toDs!==null&&!caDayOk(toDs)) return {why:caL('toDs — день РРРР-ММ-ДД','toDs must be YYYY-MM-DD')};
        if(toDs!==null&&toDs!==inp.ds&&(f.x._src==='claude'||f.x._src==='ai')&&by!=='human'){
          const P=plData(), day=[].concat(((P.blocksByDay||{})[toDs]||[]).filter(Boolean),(P.tasks||[]).filter(x=>x&&x.date===toDs));
          if(day.filter(x=>!x.fromRecur&&(x._src==='claude'||x._src==='ai')).length>=3) return {why:caL('На '+toDs+' уже 3 задачі від ШІ — не переношу (ліміт)','Already 3 AI tasks on '+toDs+' (limit)')}; }
        if(f.x.done&&(toDs!==null||has('h')||has('endH'))) return {why:caL('Виконане не переносять — спершу зніми відмітку','Done entries are not moved — uncheck first')};
        if(f.kind==='t'){
          if(has('h')||has('endH')) return {why:caL('Це справа без часу — щоб поставити на годину, додай блок через plan.add з h і прибери справу','This task has no time — add a block with plan.add h and remove the task')};
          /* Дубль (аудит «місяць» 09.12.2026, п.1.4): прострочену «15 хв англійська» з 7-го переносили «на сьогодні»,
             де вже стояла своя така сама, — на 8-ме ставало дві. Та сама назва й та сама ціль на цільовому дні — не переносимо,
             а кажемо чому; у Вхідних поруч лишається «Відпустити». Однаково для людини, Спарка й Claude. */
          if(toDs!==null&&toDs!==inp.ds){
            const nm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim(), me=nm(t!==null?t:f.x.t), sid=caSid(f.x);
            const twin=(plData().tasks||[]).find(x=>x&&x.date===toDs&&caSid(x)!==sid&&nm(x.t)===me&&(x.goalId||'')===(f.x.goalId||''));
            if(twin) return {why:caL('На '+toDs+' вже є «'+caFlowTxt(twin.t,60)+'» — не дублюю. Цю можна відпустити','“'+caFlowTxt(twin.t,60)+'” is already on '+toDs+' — not duplicating. You can let this one go'), dup:true};
          }
          return {val:{kind:'t', ds:inp.ds, bid:caSid(f.x), t, toDs, was:String(f.x.t||'')}};
        }
        if(f.x.fromRecur&&(toDs!==null&&toDs!==inp.ds)) return {why:caL('Повтор із шаблону не переносять на інший день — він зʼявиться знову; зміни шаблон у Планері','A repeat cannot move to another day — edit its template in the Planner')};
        const h=has('h')?+inp.h:+f.x.h, endH=has('endH')?+inp.endH:(has('h')?Math.min(24,h+(caBEnd(f.x)-(+f.x.h))):caBEnd(f.x));
        if(!caHour(h)||h>=24||!caHour(endH)||endH<=h) return {why:caL('Час — години від 0 до 24 кроком 0.25, endH більше за h','Hours 0–24 in 0.25 steps, endH after h')};
        /* час і день ті самі (лише назва) — перетин не перевіряємо: блок «поруч» чи в парі інакше не перейменувати */
        const day=toDs||inp.ds, same=day===inp.ds&&h===+f.x.h&&endH===caBEnd(f.x);
        let cf=null;
        if(!same){ const busy=caBusy(day,h,endH,caSid(f.x),{who:f.x.who}); if(busy.length){ cf=caConflict(inp,by,busy,day,h,endH); if(cf.why) return cf; } }
        return {val:{kind:'b', ds:inp.ds, bid:caSid(f.x), t, toDs, h, endH, was:String(f.x.t||''), same, cf}};
      },
      say(v){ const parts=[]; if(v.t!==null&&v.t!==v.was) parts.push('«'+caFlowTxt(v.was,60)+'» → «'+v.t+'»');
        if(v.kind==='b') parts.push(caHM(v.h)+'–'+caHM(v.endH)); if(v.toDs&&v.toDs!==v.ds) parts.push(caL('на ','to ')+v.toDs);
        return caL('Змінити в Плані «'+caFlowTxt(v.was,60)+'»: ','Change “'+caFlowTxt(v.was,60)+'” in the Plan: ')+parts.join(', '); },
      run(v){
        const f=caPlanFind(v.ds,v.bid); if(!f||f.kind!==v.kind) throw new Error(caL('Запис змінився — нічого не зроблено','The entry changed — nothing done'));
        const x=f.x, before={t:x.t, h:x.h, endH:x.endH, date:x.date, ds:v.ds, remindAt:x.remindAt, remindFired:x.remindFired};
        if(v.t!==null) x.t=v.t;
        let moved=false; const undoMarks=[];
        if(v.kind==='t'){ if(v.toDs) x.date=v.toDs; }
        else {
          if(!v.same){
            const busyNow=caBusy(v.toDs||v.ds,v.h,v.endH,v.bid,{who:x.who});
            if(busyNow.length&&!v.cf) throw new Error(caBusyWhy(busyNow));
            if(v.cf&&v.cf.mode==='merge'&&(busyNow.length!==1||caSid(busyNow[0])!==v.cf.partner)) throw new Error(caL('День змінився — нічого не зроблено','The day changed — nothing done'));
          }
          if(!v.same){ const reUn=caUnmark(x,v.ds); undoMarks.push(reUn); x.h=v.h; x.endH=v.endH; }   // лише назва — час не чіпаємо (міг прийти новий із синку)
          if(v.toDs&&v.toDs!==v.ds){ f.list.splice(f.i,1); plBlocksFor(v.toDs).push(x); moved=true; }
          if(!v.same&&v.cf){ undoMarks.push(caMark(x,v.toDs||v.ds,v.cf)); }
          if(x.h!==before.h||moved) caRemind(x, moved?v.toDs:v.ds, before);
        }
        saveGoals(); caPlanFresh();
        return { msg:caL('Змінено в Плані: «'+caOne(x.t)+'»','Changed in the Plan: “'+caOne(x.t)+'”'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return;
            // за id у свіжих даних (після синку обʼєкт міг замінитись); змінили вже інакше — не чіпаємо
            const day=moved?v.toDs:v.ds, q=caPlanFind(day,v.bid); if(!q||q.kind!==v.kind) return;
            const y=q.x;
            if(y.t!==x.t||(v.kind==='b'&&(y.h!==x.h||y.endH!==x.endH))||(v.kind==='t'&&y.date!==x.date)) return;
            y.t=before.t; if(v.kind==='t'){ if(before.date===undefined) delete y.date; else y.date=before.date; }
            else { y.h=before.h; y.endH=before.endH;
              if(moved){ q.list.splice(q.i,1); const L=plBlocksFor(v.ds); L.splice(Math.min(f.i,L.length),0,y); }
              undoMarks.slice().reverse().forEach(fn=>{ try{ fn(); }catch(_){} });   // спершу зняти нові позначки, потім повернути старі пару й «поруч»
              caRemind(y, v.ds, null, before); }
            saveGoals(); caPlanFresh(); } };
      }
    };

    /* ══ Вхідні, пакет 2 (09.12.2026): «Ціль» для справи + архів «Відпущені» на 7 днів ══
       plan.link — привʼязати справу чи блок до цілі (або прибрати ціль). plan.release — відпустити: справа
       не видаляється, а лягає в planner.released на 7 днів; plan.unrelease — повернути. Нове поле planner.released
       необовʼязкове; чистимо його лише тоді, коли людина сама щось відпускає (не при старті). */
    const caRelDays=7;
    const caRelCut=()=>ymdLocal(new Date(Date.now()-caRelDays*864e5));
    function caReinsert(q,r){   // повернути запис на його місце; false — такий id уже є
      const id=caSid(r.x);
      if(r.k==='t'){ if(!Array.isArray(q.tasks)) q.tasks=[]; if(q.tasks.some(x=>x&&caSid(x)===id)) return false; q.tasks.splice(Math.min(+r.i||0,q.tasks.length),0,r.x); return true; }
      if(Object.keys(q.blocksByDay||{}).some(d=>Array.isArray(q.blocksByDay[d])&&q.blocksByDay[d].some(x=>x&&caSid(x)===id))) return false;   // такий id уже є в якомусь дні
      const L=plBlocksFor(r.ds); L.splice(Math.min(+r.i||0,L.length),0,r.x); return true;
    }
    ACTIONS['plan.link']={
      id:'plan.link', fields:{ds:'YYYY-MM-DD', blockId:'id', goalId:'id|""'}, keys:['goals_data'],
      check(inp){
        if(!caDayOk(String(inp.ds||''))) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const f=caPlanFind(inp.ds,inp.blockId); if(!f) return {why:caL('Такого блоку чи справи в Плані нема','No such Planner block or task')};
        const gid=(inp.goalId==null||inp.goalId==='')?'':String(inp.goalId); let g=null;
        if(gid){ g=jnGoalById(gid); if(!g) return {why:caT('noGoal')}; }
        if(f.kind==='b'&&f.x.link){   // блок привʼязаний до кроку цілі, конверта чи звички: його звʼязок має додаткові поля (stepId, envId, amount…) — не чіпаємо
          const L=f.x.link, extra=Object.keys(L).filter(k=>k!=='type'&&k!=='goalId'&&k!=='goalName');
          if(L.type==='habit'||L.type==='fin'||extra.length) return {why:caL('Цю справу привʼязано до кроку цілі чи до грошей — ціль змінюють там, а не тут','This entry is tied to a goal step or to money — change the goal there, not here')};
        }
        return {val:{kind:f.kind, ds:inp.ds, bid:caSid(f.x), t:String(f.x.t||''), gid:g?String(g.id||g.name):'', gname:g?String(g.name||''):''}};
      },
      say(v){ return v.gid?caL('Привʼязати «'+caFlowTxt(v.t,60)+'» до цілі «'+caFlowTxt(v.gname,40)+'»','Link “'+caFlowTxt(v.t,60)+'” to goal “'+caFlowTxt(v.gname,40)+'”')
                          :caL('Прибрати ціль зі справи «'+caFlowTxt(v.t,60)+'»','Remove the goal from “'+caFlowTxt(v.t,60)+'”'); },
      run(v){
        const f=caPlanFind(v.ds,v.bid); if(!f||f.kind!==v.kind) throw new Error(caL('Запис змінився — нічого не зроблено','The entry changed — nothing done'));
        const x=f.x; let was;
        if(v.kind==='t'){ was={goalId:x.goalId}; if(v.gid) x.goalId=v.gid; else delete x.goalId; }
        else {
          was={link:x.link?JSON.parse(JSON.stringify(x.link)):undefined, tag:x.tag};
          if(v.gid){ const type=(x.link&&x.link.type&&x.link.type!=='habit')?x.link.type:'goalstep';
            x.link={type, goalId:v.gid, goalName:v.gname}; try{ x.tag=plLinkTag(x.link)||''; }catch(_){} }
          else { delete x.link; x.tag=''; }
        }
        saveGoals(); caPlanFresh();
        return { msg:v.gid?caL('«'+caOne(v.t)+'» — ціль «'+caOne(v.gname)+'»','“'+caOne(v.t)+'” — goal “'+caOne(v.gname)+'”'):caL('Ціль прибрано зі справи «'+caOne(v.t)+'»','Goal removed from “'+caOne(v.t)+'”'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return; const q=caPlanFind(v.ds,v.bid); if(!q||q.kind!==v.kind) return; const y=q.x;
            if(v.kind==='t'){ if(was.goalId===undefined) delete y.goalId; else y.goalId=was.goalId; }
            else { if(was.link===undefined) delete y.link; else y.link=was.link; y.tag=was.tag===undefined?'':was.tag; }
            saveGoals(); caPlanFresh(); } };
      }
    };
    ACTIONS['plan.release']={
      id:'plan.release', fields:{ds:'YYYY-MM-DD', blockId:'id'}, keys:['goals_data'],
      check(inp){
        if(!caDayOk(String(inp.ds||''))) return {why:caL('День — у форматі РРРР-ММ-ДД','Day must be YYYY-MM-DD')};
        const f=caPlanFind(inp.ds,inp.blockId); if(!f) return {why:caL('Такого блоку чи справи в Плані нема','No such Planner block or task')};
        if(f.x.done) return {why:caL('Виконане не відпускають','A done entry cannot be released')};
        if(f.kind==='b'&&f.x.fromRecur) return {why:caL('Це повтор із шаблону — його прибирають у Планері вручну, інакше він зʼявиться знову','This repeats from a template — remove it in the Planner by hand, or it comes back')};
        return {val:{kind:f.kind, ds:inp.ds, bid:caSid(f.x), t:String(f.x.t||'')}};
      },
      say(v){ return caL('Відпустити «'+caFlowTxt(v.t,80)+'» (на '+caRelDays+' днів у «Відпущених»)','Let go of “'+caFlowTxt(v.t,80)+'” (kept '+caRelDays+' days in “Let go”)'); },
      run(v){
        const f=caPlanFind(v.ds,v.bid); if(!f||f.kind!==v.kind||f.x.done) throw new Error(caL('Запис змінився — нічого не відпущено','The entry changed — nothing released'));
        const p=plData(), x=f.x, i=f.i;
        if(!Array.isArray(p.released)) p.released=[];
        if(v.kind==='b') f.list.splice(f.i,1); else p.tasks.splice(f.i,1);
        const cut=caRelCut(), td=ymdLocal();
        p.released=p.released.filter(r=>!(r&&typeof r.at==='string'&&r.at<cut));   // зникають лише явно старіші за 7 днів, і лише тут, коли людина сама відпускає; записи іншої форми не чіпаємо
        p.released.push({k:v.kind, ds:v.ds, at:td, i, x});
        saveGoals(); caPlanFresh();
        return { msg:caL('Відпущено «'+caOne(v.t)+'» — 7 днів можна повернути','Let go of “'+caOne(v.t)+'” — you can bring it back for 7 days'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return; const q=plData(), ri=(q.released||[]).findIndex(r=>r&&r.x&&caSid(r.x)===v.bid); if(ri<0) return;
            const [r]=q.released.splice(ri,1); if(!caReinsert(q,r)) q.released.splice(ri,0,r); saveGoals(); caPlanFresh(); } };
      }
    };
    ACTIONS['plan.unrelease']={
      id:'plan.unrelease', fields:{blockId:'id'}, keys:['goals_data'],
      check(inp){
        const id=String(inp.blockId==null?'':inp.blockId), r=(plData().released||[]).find(x=>x&&x.x&&caSid(x.x)===id);
        if(!id||!r) return {why:caL('Цього вже нема серед відпущених','It is no longer among the released')};
        if(typeof r.at!=='string'||r.at<caRelCut()) return {why:caL('Минуло понад '+caRelDays+' днів — повернути вже не можна','More than '+caRelDays+' days passed — it cannot be brought back')};
        if(r.k==='b'){ const x=r.x, busy=(+x.endH>+x.h)?caBusy(r.ds,+x.h,+x.endH,''):[]; if(busy.length) return {why:caBusyWhy(busy)}; }
        return {val:{bid:id, t:String(r.x.t||'')}};
      },
      say(v){ return caL('Повернути «'+caFlowTxt(v.t,80)+'» із відпущених','Bring “'+caFlowTxt(v.t,80)+'” back from released'); },
      run(v){
        const q=plData(), ri=(q.released||[]).findIndex(r=>r&&r.x&&caSid(r.x)===v.bid); if(ri<0) throw new Error(caL('Цього вже нема серед відпущених','It is no longer among the released'));
        const [r]=q.released.splice(ri,1); if(!caReinsert(q,r)){ q.released.splice(ri,0,r); throw new Error(caL('Такий запис уже є в Плані','That entry is already in the Planner')); }
        saveGoals(); caPlanFresh();
        return { msg:caL('Повернено «'+caOne(v.t)+'»','Brought back “'+caOne(v.t)+'”'), key:v.bid,
          undo(){ if(!caReady(['goals_data'])) return; const w=plData(); const L=r.k==='t'?(w.tasks||[]):((w.blocksByDay||{})[r.ds]||[]);
            const j=L.findIndex(x=>x&&caSid(x)===v.bid); if(j<0) return; L.splice(j,1); if(!Array.isArray(w.released)) w.released=[]; w.released.splice(Math.min(ri,w.released.length),0,r); saveGoals(); caPlanFresh(); } };
      }
    };

    /* ══ Етап 3 побажань Claude (06.12.2026): конверти, рахунки, переказ ══
       Ті самі обʼєкти, що пишуть кнопки Гаманця: newEnvelope і шторка конверта (08-finance.js), wlAccAdd (46-wallet.js),
       accTransfer (08-finance.js), конверт цілі mrEnv/mrDeposit (57-my-plan.js). */
    const caWalletOk=()=>!(typeof window.sbDataTrusted==='function'&&!window.sbDataTrusted());
    const caEnv=id=>(envelopes||[]).find(e=>e&&e.id!=null&&String(e.id)===String(id))||null;
    const caEnvName=(v,n)=>String(v==null?'':v).replace(/[\r\n\t]+/g,' ').trim().slice(0,n||60);
    const caEnvCurs=()=>[mainCur()].concat(typeof wlCurList==='function'?wlCurList():[]);

    ACTIONS['envelope.create']={
      id:'envelope.create', fields:{name:'text≤60', emoji:'emoji?', goal:'number?', cur:'code?'}, keys:['envelopes','fin_ops'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const name=caEnvName(inp.name,60); if(!name) return {why:caL('Дай конверту назву','Name the envelope')};
        if((envelopes||[]).some(e=>e&&String(e.name||'').trim().toLowerCase()===name.toLowerCase())) return {why:caL('Конверт «'+caFlowTxt(name,40)+'» уже є','Envelope “'+caFlowTxt(name,40)+'” already exists')};
        const goal=(inp.goal==null||inp.goal==='')?0:Math.round(+inp.goal);
        if(!(goal>=0&&goal<1e9)) return {why:caL('Ціль конверта — сума від 0','Goal must be 0 or more')};
        let cur='';
        if(inp.cur!=null&&inp.cur!==''){ if(caEnvCurs().indexOf(inp.cur)<0) return {why:caL('Валюта конверта — одна з: '+caEnvCurs().join(', '),'Envelope currency — one of: '+caEnvCurs().join(', '))};
          if(inp.cur!==mainCur()) cur=String(inp.cur); }
        const emoji=(inp.emoji!=null&&inp.emoji!=='')?safeEmoji(inp.emoji,'✉️'):'✉️';
        return {val:{name, emoji, goal, cur}};
      },
      say(v){ return caL('Створити конверт '+v.emoji+' «'+caFlowTxt(v.name,40)+'»'+(v.goal?' · ціль '+money(v.goal,v.cur||undefined):''),'Create envelope '+v.emoji+' “'+caFlowTxt(v.name,40)+'”'+(v.goal?' · goal '+money(v.goal,v.cur||undefined):'')); },
      run(v){
        const colors=['#5b8def','#34c77b','#e8843c','#c77dff','#f0b429','#4ecdc4'];
        const e={ id:'env_'+Date.now()+'_'+caRnd(), name:v.name, emoji:v.emoji, color:colors[(envelopes||[]).length%colors.length], goal:v.goal, saved:0, ops:[], kind:'ціль',
          link:'main', linkLabel:'головна папка' };
        if(v.cur) e.cur=v.cur;
        envelopes.push(e); saveEnvelopes(); caFresh();
        return { msg:caL('Конверт «'+caOne(v.name)+'» створено','Envelope “'+caOne(v.name)+'” created'), key:e.id,
          undo(){ if(!caReady(['envelopes'])) return; const x=caEnv(e.id); if(!x||(x.ops||[]).length) return;   // уже поклали гроші — лишаємо
            envelopes=envelopes.filter(y=>y!==x); saveEnvelopes(); caFresh(); } };
      }
    };

    ACTIONS['envelope.edit']={
      id:'envelope.edit', fields:{envId:'id', name:'text≤60?', emoji:'emoji?', goal:'number?'}, keys:['envelopes'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const e=caEnv(inp.envId); if(!e) return {why:caT('noEnv')};
        if(e.kind==='приз') return {why:caL('Це скарбничка призу — її змінюють у призі','This is a prize piggy bank — edit it in the prize')};
        const has=k=>inp[k]!=null&&inp[k]!=='';
        if(!has('name')&&!has('emoji')&&!has('goal')) return {why:caL('Нічого не змінюється: дай name, emoji чи goal','Nothing to change: give name, emoji or goal')};
        const name=has('name')?caEnvName(inp.name,60):null; if(has('name')&&!name) return {why:caL('Порожня назва','Empty name')};
        if(name&&(envelopes||[]).some(x=>x&&x!==e&&String(x.name||'').trim().toLowerCase()===name.toLowerCase())) return {why:caL('Конверт «'+caFlowTxt(name,40)+'» уже є','Envelope “'+caFlowTxt(name,40)+'” already exists')};
        const goal=has('goal')?Math.round(+inp.goal):null; if(goal!==null&&!(goal>=0&&goal<1e9)) return {why:caL('Ціль — сума від 0','Goal must be 0 or more')};
        return {val:{eid:String(e.id), was:String(e.name||''), name, emoji:has('emoji')?safeEmoji(inp.emoji,'✉️'):null, goal}};
      },
      say(v){ const p=[]; if(v.name&&v.name!==v.was) p.push('«'+caFlowTxt(v.was,40)+'» → «'+caFlowTxt(v.name,40)+'»'); if(v.emoji) p.push(v.emoji); if(v.goal!==null) p.push(caL('ціль ','goal ')+v.goal);
        return caL('Змінити конверт «'+caFlowTxt(v.was,40)+'»: ','Change envelope “'+caFlowTxt(v.was,40)+'”: ')+p.join(', '); },
      run(v){
        const e=caEnv(v.eid); if(!e) throw new Error(caT('noEnv'));
        const before={name:e.name, emoji:e.emoji, goal:e.goal};
        if(v.name) e.name=v.name; if(v.emoji) e.emoji=v.emoji; if(v.goal!==null) e.goal=v.goal;
        const after={name:e.name, emoji:e.emoji, goal:e.goal};
        saveEnvelopes(); caFresh();
        return { msg:caL('Конверт «'+caOne(e.name)+'» змінено','Envelope “'+caOne(e.name)+'” changed'), key:v.eid,
          undo(){ if(!caReady(['envelopes'])) return; const x=caEnv(v.eid); if(!x||x.name!==after.name||x.emoji!==after.emoji||x.goal!==after.goal) return;
            x.name=before.name; x.emoji=before.emoji; x.goal=before.goal; saveEnvelopes(); caFresh(); } };
      }
    };

    /* прибрати конверт — як «Видалити» в шторці конверта: залишок повертається у вільні переказом (_tr, envBack),
       історія витрат лишається. Шторка в застосунку для Claude (ask), бо це гроші. Скарбничка призу — ні. */
    ACTIONS['envelope.remove']={
      id:'envelope.remove', ask:true, fields:{envId:'id'}, keys:['envelopes','fin_ops'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const e=caEnv(inp.envId); if(!e) return {why:caT('noEnv')};
        if(e.kind==='приз') return {why:caL('Це скарбничка призу — її прибирають у призі','This is a prize piggy bank')};
        return {val:{eid:String(e.id), name:String(e.name||''), sv:Math.round(envSaved(e)*100)/100, cur:envCur(e)}};
      },
      say(v){ return caL('Видалити конверт «'+caFlowTxt(v.name,40)+'»'+(v.sv>0?' — '+money(v.sv,v.cur||undefined)+' повернуться у вільні гроші':' (він порожній)')+'. Історія витрат лишиться',
        'Delete envelope “'+caFlowTxt(v.name,40)+'”'+(v.sv>0?' — '+money(v.sv,v.cur||undefined)+' go back to free money':' (it is empty)')+'. Spending history stays'); },
      run(v){
        const e=caEnv(v.eid); if(!e) throw new Error(caT('noEnv'));
        const sv=Math.round(envSaved(e)*100)/100, i=envelopes.indexOf(e); let bo=null;
        if(sv>0){ let card; try{ card=mainCard().id; }catch(_){}
          bo={id:'fin_'+Date.now()+Math.random().toString(36).slice(2,6), type:'in', amount:sv, label:'З конверта: '+e.name, date:ymdLocal(), env:e.name, card, _tr:true, envBack:true};
          if(envCur(e)) bo.cur=envCur(e); finOps.push(bo); saveFinOps(); }
        envelopes.splice(i,1); saveEnvelopes(); caFresh();
        return { msg:caL('Конверт «'+caOne(v.name)+'» видалено'+(sv>0?' · '+money(sv,v.cur||undefined)+' у вільних':''),'Envelope “'+caOne(v.name)+'” deleted'), key:v.eid,
          undo(){ if(!caReady(['envelopes','fin_ops'])||caEnv(v.eid)) return;
            if(bo){ const j=finOps.findIndex(o=>o&&o.id===bo.id); if(j<0) return; finOps.splice(j,1); saveFinOps(); }
            envelopes.splice(Math.min(i,envelopes.length),0,e); saveEnvelopes(); caFresh(); } };
      }
    };

    // привʼязати конверт до цілі — як конверт «Мого року» (mrEnv): тоді гроші в ньому — гроші цілі
    ACTIONS['envelope.link_goal']={
      id:'envelope.link_goal', fields:{envId:'id', goalId:'id'}, keys:['envelopes','goals_data'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const e=caEnv(inp.envId); if(!e) return {why:caT('noEnv')};
        if(e.kind==='приз') return {why:caL('Скарбничку призу не привʼязують до іншої цілі','A prize piggy bank cannot be linked')};
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g||g.id==null) return {why:caT('noGoal')};
        // конверт уже гроші ІНШОЇ цілі — відмова: mrEnv шукає спершу за money.envId, і сума рахувалась би обом (рецензент даних 06.12.2026)
        const owner=(goalsData.goals||[]).find(x=>x&&x!==g&&((x.money&&String(x.money.envId||'')===String(e.id))||String(e.goalId||'')===String(x.id)));
        if(owner) return {why:caL('Конверт «'+caFlowTxt(e.name,40)+'» уже належить цілі «'+caFlowTxt(owner.name,40)+'»','Envelope “'+caFlowTxt(e.name,40)+'” already belongs to goal “'+caFlowTxt(owner.name,40)+'”')};
        const cur=typeof mrEnv==='function'?mrEnv(g):null;
        if(cur&&cur!==e&&envSaved(cur)>0) return {why:caL('У цілі вже є конверт «'+caFlowTxt(cur.name,40)+'» з грошима — спершу поверни їх','The goal already has envelope “'+caFlowTxt(cur.name,40)+'” with money')};
        return {val:{eid:String(e.id), gid:String(g.id), en:String(e.name||''), gn:String(g.name||'')}};
      },
      say(v){ return caL('Привʼязати конверт «'+caFlowTxt(v.en,40)+'» до цілі «'+caFlowTxt(v.gn,40)+'»','Link envelope “'+caFlowTxt(v.en,40)+'” to goal “'+caFlowTxt(v.gn,40)+'”'); },
      run(v){
        const e=caEnv(v.eid), g=jnGoalById(v.gid); if(!e) throw new Error(caT('noEnv')); if(!g) throw new Error(caT('noGoal'));
        const be={kind:e.kind, goalId:e.goalId}, hadMoney=!!(g.money&&typeof g.money==='object'), bm=hadMoney?JSON.parse(JSON.stringify(g.money)):null;
        // попередній ПОРОЖНІЙ конверт цілі більше не її: інакше запасний пошук за goalId (mrEnv) міг би знайти його
        const old=typeof mrEnv==='function'?mrEnv(g):null, oldGid=(old&&old!==e)?old.goalId:undefined;
        if(old&&old!==e&&String(old.goalId||'')===String(g.id)) delete old.goalId;
        e.kind='ціль'; e.goalId=String(g.id);
        if(!hadMoney) g.money={}; g.money.envId=e.id;
        if(!(+g.money.sum>0)&&+e.goal>0) g.money.sum=+e.goal;   // сума-мета конверта стає метою цілі (як навпаки робить «Мій рік»)
        saveEnvelopes(); saveGoals(); caFresh(); caGoalsFresh();
        return { msg:caL('Конверт «'+caOne(v.en)+'» тепер гроші цілі «'+caOne(v.gn)+'»','Envelope “'+caOne(v.en)+'” now belongs to goal “'+caOne(v.gn)+'”'), key:v.eid,
          undo(){ if(!caReady(['envelopes','goals_data'])) return; const x=caEnv(v.eid), q=jnGoalById(v.gid);
            if(x&&x.goalId===String(v.gid)){ if(be.kind===undefined) delete x.kind; else x.kind=be.kind; if(be.goalId===undefined) delete x.goalId; else x.goalId=be.goalId; }
            if(q&&q.money&&String(q.money.envId)===String(v.eid)){ if(bm) q.money=bm; else delete q.money; }
            if(old&&old!==e&&oldGid!==undefined&&!old.goalId) old.goalId=oldGid;
            saveEnvelopes(); saveGoals(); caFresh(); caGoalsFresh(); } };
      }
    };

    ACTIONS['account.create']={
      id:'account.create', fields:{name:'text≤30', kind:'spend|save?'}, keys:['fin_accounts','fin_ops'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const name=caEnvName(inp.name,30); if(!name) return {why:caL('Дай рахунку назву','Name the account')};
        if(accounts.filter(a=>a.id!=='main'&&!a.hidden).length>=15) return {why:caL('Рахунків уже 15 — більше не треба','Already 15 accounts')};
        if(accList().some(a=>String(a.name||'').trim().toLowerCase()===name.toLowerCase())) return {why:caL('Рахунок «'+caFlowTxt(name,30)+'» уже є','Account “'+caFlowTxt(name,30)+'” already exists')};
        return {val:{name, kind:inp.kind==='save'?'save':'spend'}};
      },
      say(v){ return caL('Додати рахунок «'+caFlowTxt(v.name,30)+'» ('+(v.kind==='save'?'накопичення':'на витрати')+')','Add account “'+caFlowTxt(v.name,30)+'” ('+(v.kind==='save'?'savings':'spending')+')'); },
      run(v){
        const na={id:'acc_'+Date.now().toString(36)+caRnd().slice(0,3), name:v.name, kind:v.kind, emoji:''};
        try{ const nb=bookActive(); if(booksOn()&&nb!=='personal') na.book=nb; }catch(_){}
        accounts.push(na); saveAccounts(); caFresh();
        return { msg:caL('Рахунок «'+caOne(v.name)+'» додано','Account “'+caOne(v.name)+'” added'), key:na.id,
          undo(){ if(!caReady(['fin_accounts','fin_ops'])) return;
            if((finOps||[]).some(o=>o&&accOf(o)===na.id)) return;   // на нього вже переказали — лишаємо
            const x=accounts.find(a=>a&&a.id===na.id); if(!x||x.hidden) return; x.hidden=true; saveAccounts(); caFresh(); } };   // як «Видалити» рахунку: сховати, id живий
      }
    };

    /* переказ між рахунками — пара _tr-записів, як accTransfer (не дохід і не витрата);
       fee — комісія: окрема ВИТРАТА з рахунку «звідки» (вона справді зменшує гроші) */
    ACTIONS['money.transfer']={
      id:'money.transfer', fields:{from:'id', to:'id', amount:'number>0', fee:'number?', date:'YYYY-MM-DD?'}, keys:['fin_ops','fin_accounts'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const a=accById(String(inp.from)), b=accById(String(inp.to));
        if(!a||!b||a.id===b.id||a.ghost||b.ghost) return {why:caL('Обери два різні рахунки. Є: ','Pick two different accounts. Available: ')+accList().filter(x=>!x.ghost).map(x=>x.id+' «'+caFlowTxt(x.name,20)+'»').join(', ')};
        const amount=caAmt(inp.amount); if(!(amount>0&&amount<1e9)) return {why:caT('amount')};
        const fee=(inp.fee==null||inp.fee==='')?0:caAmt(inp.fee); if(!(fee>=0&&fee<1e9)) return {why:caL('Комісія — сума від 0','Fee must be 0 or more')};
        const td=ymdLocal(), date=(inp.date==null||inp.date==='')?td:String(inp.date);
        if(!caDayOk(date)||date>td||date<'2000-01-01') return {why:caL('Дата — минулий день РРРР-ММ-ДД','Date must be a past day YYYY-MM-DD')};
        return {val:{from:a.id, to:b.id, fn:String(a.name||''), tn:String(b.name||''), amount, fee, date}};
      },
      say(v){ return caL('Переказ '+money(v.amount)+' «'+caFlowTxt(v.fn,20)+'» → «'+caFlowTxt(v.tn,20)+'»'+(v.fee?' + комісія '+money(v.fee):''),'Transfer '+money(v.amount)+' “'+caFlowTxt(v.fn,20)+'” → “'+caFlowTxt(v.tn,20)+'”'+(v.fee?' + fee '+money(v.fee):'')); },
      run(v){
        const id='xf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
        const out={id:id+'o', type:'out', amount:v.amount, label:'→ '+v.tn, date:v.date, card:WALLET_ID, _tr:true, _xfer:id};
        const inn={id:id+'i', type:'in', amount:v.amount, label:'← '+v.fn, date:v.date, card:WALLET_ID, _tr:true, _xfer:id};
        if(v.from!=='main') out.acc=v.from; if(v.to!=='main') inn.acc=v.to;
        const ops=[out,inn];
        if(v.fee>0){ const fo={id:id+'f', type:'out', amount:v.fee, label:'Комісія: '+v.fn+' → '+v.tn, date:v.date, card:WALLET_ID, cat:'fee'};   // комісія — витрата з категорією «Комісія»
          if(v.from!=='main') fo.acc=v.from; ops.push(fo); }
        ops.forEach(o=>finOps.push(o)); saveFinOps(); caFresh();
        return { msg:caL('Переказано '+money(v.amount)+' «'+caOne(v.fn)+'» → «'+caOne(v.tn)+'»'+(v.fee?' · комісія '+money(v.fee):''),'Transferred '+money(v.amount)), key:id,
          undo(){ if(!caReady(['fin_ops'])) return; const ids=new Set(ops.map(o=>o.id)); const n0=finOps.length;
            finOps=finOps.filter(o=>!(o&&ids.has(o.id))); if(finOps.length!==n0){ saveFinOps(); caFresh(); } } };
      }
    };

    /* money.reconcile — «Звірити баланс» (08.12.2026): людина каже, скільки насправді на рахунку (acc) чи в балансі валюти (cur),
       застосунок пише різницю одним записом-коригуванням (_adj, _tr: не дохід і не витрата місяця — лише вирівнює баланс).
       Різниці нема — нічого не пише. «Скасувати» прибирає коригування. */
    ACTIONS['money.reconcile']={
      id:'money.reconcile', fields:{real:'number', acc:'id?', cur:'code?'}, keys:['fin_ops','fin_accounts'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const real=Math.round((+inp.real)*100)/100; if(!Number.isFinite(real)||Math.abs(real)>=1e9) return {why:caL('Вкажи реальну суму','Enter the real amount')};
        const cur=inp.cur?String(inp.cur).toUpperCase():'';
        if(cur&&cur!==mainCur()){
          if(typeof wlCurList!=='function'||!wlCurList().includes(cur)) return {why:caL('Такого балансу нема','No such balance')};
          const was=Math.round(curBalance(cur)*100)/100;
          return {val:{real, was, diff:Math.round((real-was)*100)/100, acc:'', cur, name:curSym(cur)+' '+((CUR_LIST[cur]||{}).n||cur)}};
        }
        const a=accById(String(inp.acc||'main')); if(!a||a.ghost) return {why:caL('Рахунку нема. Є: ','No such account. Available: ')+accList().filter(x=>!x.ghost).map(x=>x.id+' «'+caFlowTxt(x.name,20)+'»').join(', ')};
        const was=Math.round(accBalance(a.id)*100)/100;
        return {val:{real, was, diff:Math.round((real-was)*100)/100, acc:a.id, cur:'', name:String(a.name||'')}};
      },
      say(v){ const c=v.cur||undefined;
        return v.diff===0?caL('«'+caFlowTxt(v.name,20)+'»: '+money(v.real,c)+' — уже збігається','“'+caFlowTxt(v.name,20)+'” already matches')
          :caL('Звірка «'+caFlowTxt(v.name,20)+'»: було '+money(v.was,c)+', насправді '+money(v.real,c)+' → коригування '+(v.diff>0?'+':'−')+money(Math.abs(v.diff),c),
            'Reconcile “'+caFlowTxt(v.name,20)+'”: '+money(v.was,c)+' → '+money(v.real,c)); },
      run(v){
        if(v.diff===0){ return {msg:this.say(v), key:''}; }
        const op={id:'adj_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), type:v.diff>0?'in':'out', amount:Math.abs(v.diff),
          label:'Звірка балансу', date:ymdLocal(), card:WALLET_ID, _tr:true, _adj:true};
        if(v.acc&&v.acc!=='main') op.acc=v.acc; if(v.cur) op.cur=v.cur;
        finOps.push(op); saveFinOps(); caFresh();
        return { msg:this.say(v), key:op.id,
          undo(){ if(!caReady(['fin_ops'])) return; const n0=finOps.length; finOps=finOps.filter(o=>!(o&&o.id===op.id)); if(finOps.length!==n0){ saveFinOps(); caFresh(); } } };
      }
    };

    /* ══ Конектор: Claude виправляє й прибирає сам (09.12.2026, пакет 3 огляду Гаманця) ══
       Усе — через ті самі правила, що й руки людини, з «Скасувати». Записи Боргів/Роботи, обмін, старт, конверт — не тут. */
    // money.edit — виправити звичайну операцію: сума, підпис, категорія (лише витрата), дата, рахунок (лише головна валюта)
    ACTIONS['money.edit']={
      id:'money.edit', fields:{opId:'id', amount:'number>0?', label:'text≤80?', cat:'code?', date:'YYYY-MM-DD?', acc:'id?'}, keys:['fin_ops','fin_accounts'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const hits=(finOps||[]).filter(o=>o&&o.id!=null&&String(o.id)===String(inp.opId));
        if(!hits.length) return {why:caL('Такої операції нема','No such entry')};
        if(hits.length>1) return {why:caL('Під цим id кілька записів — виправ вручну','Several entries share this id')};
        const o=hits[0]; if(o._tr||o._adj||o._xfer) return {why:caL('Це переказ чи звірка — їх не правлять, а прибирають (transfer.remove / money.remove)','Transfers and reconciliations are removed, not edited')};
        const no=caOpLocked(o); if(no) return {why:no};
        const ch={};
        if(inp.amount!=null&&inp.amount!==''){ const a=caAmt(inp.amount); if(!(a>0&&a<1e9)) return {why:caT('amount')}; if(a!==+o.amount) ch.amount=a; }
        if(inp.label!=null&&inp.label!==''){ const l=caStr(inp.label,80); if(l&&l!==o.label) ch.label=l; }
        if(inp.cat!=null&&inp.cat!==''){ if(o.type!=='out') return {why:caL('Категорія — лише у витрати','Only expenses have a category')};
          const ck=wlCatKey(inp.cat); if(!ck) return {why:caL('Категорії «'+caFlowTxt(inp.cat,30)+'» нема. Є: '+caCatList(),'No such category. Available: '+caCatList())}; if(ck!==o.cat) ch.cat=ck; }
        if(inp.date!=null&&inp.date!==''){ const d=String(inp.date); if(!caDayOk(d)||d>ymdLocal()||d<'2000-01-01') return {why:caL('Дата — минулий день РРРР-ММ-ДД','Date must be a past day YYYY-MM-DD')}; if(d!==o.date) ch.date=d; }
        if(inp.acc!=null&&inp.acc!==''){ if(!opMain(o)) return {why:caL('Рахунок — лише для головної валюти','Accounts are for the main currency only')};
          const a=accById(String(inp.acc)); if(!a||a.ghost) return {why:caL('Рахунку нема. Є: ','No such account. Available: ')+accList().filter(x=>!x.ghost).map(x=>x.id+' «'+caFlowTxt(x.name,20)+'»').join(', ')};
          if(a.id!==accOf(o)) ch.acc=a.id; }
        if(!Object.keys(ch).length) return {why:caL('Нічого не змінюється — значення ті самі','Nothing to change')};
        const was={}; Object.keys(ch).forEach(k=>{ was[k]=Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined; });
        return {val:{oid:String(o.id), ch, was, label:String(o.label||''), type:o.type==='in'?'in':'out', cur:o.cur||''}};
      },
      say(v){ const c=v.cur||undefined, parts=[];
        if('amount' in v.ch) parts.push(money(v.was.amount,c)+' → '+money(v.ch.amount,c));
        if('label' in v.ch) parts.push('«'+caFlowTxt(v.ch.label,40)+'»');
        if('cat' in v.ch) parts.push(caL('категорія ','category ')+(wlCatName(v.ch.cat)||v.ch.cat));
        if('date' in v.ch) parts.push(caFlowTxt(v.was.date||'',10)+' → '+v.ch.date);
        if('acc' in v.ch) parts.push(caL('рахунок ','account ')+caFlowTxt((accById(v.ch.acc)||{}).name||v.ch.acc,20));
        return caL('Виправити «'+caFlowTxt(v.label,40)+'»: ','Fix “'+caFlowTxt(v.label,40)+'”: ')+parts.join(' · '); },
      run(v){
        const o=(finOps||[]).find(x=>x&&String(x.id)===v.oid); if(!o) throw new Error(caL('Такої операції нема','No such entry'));
        const no=caOpLocked(o); if(no) throw new Error(no);
        Object.keys(v.ch).forEach(k=>{ if(k==='acc'){ if(v.ch.acc==='main') delete o.acc; else o.acc=v.ch.acc; } else o[k]=v.ch[k]; });
        saveFinOps(); caFresh();
        try{ if(o.type==='out'&&('amount' in v.ch||'cat' in v.ch)&&typeof wiLimitCheck==='function') wiLimitCheck(o); }catch(_){}
        return { msg:caL('Виправлено «'+caOne(o.label||v.label)+'»','Fixed “'+caOne(o.label||v.label)+'”'), key:v.oid,
          undo(){ if(!caReady(['fin_ops'])) return; const q=(finOps||[]).find(x=>x&&String(x.id)===v.oid); if(!q) return;
            // інший пристрій уже правив те саме поле — не перетираємо
            if(Object.keys(v.ch).some(k=>k==='acc'?accOf(q)!==v.ch.acc:q[k]!==v.ch[k])) return;
            Object.keys(v.was).forEach(k=>{ if(v.was[k]===undefined) delete q[k]; else q[k]=v.was[k]; }); saveFinOps(); caFresh(); } };
      }
    };
    // transfer.remove — скасувати переказ між рахунками: обидва записи й комісію (id переказу _xfer чи id будь-якого його запису)
    ACTIONS['transfer.remove']={
      id:'transfer.remove', fields:{xferId:'id'}, keys:['fin_ops'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const key=String(inp.xferId||''), o=(finOps||[]).find(x=>x&&(String(x._xfer||'')===key||String(x.id)===key)&&x._xfer);
        if(!o) return {why:caL('Такого переказу нема (потрібен _xfer чи id запису переказу)','No such transfer')};
        // рівно дві половини переказу (_tr) і, можливо, одна комісія — інакше дані дивні, і мовчки прибрати більше, ніж видно в шторці, не можна
        const xid=String(o._xfer), halves=(finOps||[]).filter(x=>x&&String(x._xfer||'')===xid&&x._tr), feeOps=(finOps||[]).filter(x=>x&&String(x.id)===xid+'f'&&x.type==='out'&&!x._tr&&!x._xfer);   // комісія — і старі, ще без cat:'fee'
        if(halves.length!==2||feeOps.length>1) return {why:caL('Переказ виглядає незвично — скасуй його вручну в застосунку','This transfer looks unusual — cancel it by hand')};
        const legs=halves.concat(feeOps);
        return {val:{xid, ids:legs.map(x=>String(x.id)), amount:+o.amount||0, fee:+((legs.find(x=>String(x.id)===xid+'f')||{}).amount)||0,
          from:String(((legs.find(x=>x.type==='out'&&x._xfer)||{}).label)||''), to:String(((legs.find(x=>x.type==='in'&&x._xfer)||{}).label)||'')}};
      },
      say(v){ return caL('Скасувати переказ '+money(v.amount)+(v.fee?' і комісію '+money(v.fee):'')+' ('+caFlowTxt(v.to,30)+') — обидва рахунки повернуться як були','Cancel the transfer of '+money(v.amount)+(v.fee?' and fee '+money(v.fee):'')); },
      run(v){
        const ids=new Set(v.ids), gone=(finOps||[]).filter(o=>o&&ids.has(String(o.id)));
        if(!gone.length) throw new Error(caL('Такого переказу нема','No such transfer'));
        finOps=finOps.filter(o=>!(o&&ids.has(String(o.id)))); saveFinOps(); caFresh();
        return { msg:caL('Переказ скасовано','Transfer cancelled'), key:v.xid,
          undo(){ if(!caReady(['fin_ops'])) return; const have=new Set((finOps||[]).map(o=>o&&String(o.id))); const back=gone.filter(o=>!have.has(String(o.id)));
            if(back.length){ finOps.push(...back); saveFinOps(); caFresh(); } } };
      }
    };
    // envelope.op_remove — прибрати рух конверта (поповнення чи витрату з нього) разом із його віддзеркаленням у fin_ops
    ACTIONS['envelope.op_remove']={
      id:'envelope.op_remove', fields:{envId:'id', eopId:'id'}, keys:['envelopes','fin_ops'],
      check(inp){
        if(!caWalletOk()) return {why:caT('wait')};
        const e=caEnv(inp.envId); if(!e) return {why:caT('noEnv')};
        if(e.kind==='приз') return {why:caL('Скарбничку призу правлять лише в самому призі','A prize piggy bank is edited in the prize itself')};
        envMigrate(e); const op=(e.ops||[]).find(o=>o&&String(o.id)===String(inp.eopId));
        if(!op) return {why:caL('Такого руху в конверті нема. Є: ','No such move. Available: ')+(e.ops||[]).slice(0,10).map(o=>o.id+' ('+(o.t==='in'?'+':'−')+money(o.amount,envCur(e)||undefined)+')').join(', ')};
        if(op.t!=='in'&&op.t!=='out') return {why:caL('Це службовий рух (повернення) — його не прибирають','This is a service move — it cannot be removed')};
        if(op.t==='out'&&envSaved(e)<0) return {why:caL('Конверт уже в мінусі — розбери вручну','Envelope is negative — fix it by hand')};
        if(op.t==='in'&&envSaved(e)-op.amount<-0.004) return {why:caL('Після цього конверт піде в мінус — спершу прибери витрати з нього','This would make the envelope negative')};
        return {val:{eid:String(e.id), oid:String(op.id), en:String(e.name||''), t:op.t, amount:+op.amount||0, label:String(op.label||''), cur:envCur(e)}};
      },
      say(v){ const c=v.cur||undefined; return caL('Прибрати з конверта «'+caFlowTxt(v.en,40)+'» рух '+(v.t==='in'?'+':'−')+money(v.amount,c)+' «'+caFlowTxt(v.label,40)+'»'+(v.t==='in'?' — гроші повернуться у вільні':' — витрата зникне з місяця'),
        'Remove '+(v.t==='in'?'+':'−')+money(v.amount,c)+' from “'+caFlowTxt(v.en,40)+'”'); },
      run(v){
        const e=caEnv(v.eid); if(!e) throw new Error(caT('noEnv'));
        const op=(e.ops||[]).find(o=>o&&String(o.id)===v.oid); if(!op) throw new Error(caL('Такого руху нема','No such move'));
        const at=e.ops.indexOf(op), fo=op.finOpId?(finOps||[]).find(o=>o&&String(o.id)===String(op.finOpId)):null, fi=fo?finOps.indexOf(fo):-1;
        const keepOp=JSON.parse(JSON.stringify(op)), keepFo=fo?JSON.parse(JSON.stringify(fo)):null;
        envDelOp(e, op.id); caFresh();
        return { msg:caL('Рух прибрано з «'+caOne(v.en)+'»','Move removed from “'+caOne(v.en)+'”'), key:v.oid,
          undo(){ if(!caReady(['envelopes','fin_ops'])) return; const x=caEnv(v.eid); if(!x||(x.ops||[]).some(o=>o&&String(o.id)===v.oid)) return;
            x.ops.splice(Math.min(at,x.ops.length),0,keepOp); x.saved=x.ops.reduce((s,o)=>s+(o.t==='in'?o.amount:-o.amount),0);
            if(keepFo&&!(finOps||[]).some(o=>o&&String(o.id)===String(keepFo.id))) finOps.splice(Math.min(fi<0?finOps.length:fi,finOps.length),0,keepFo);
            saveEnvelopes(); saveFinOps(); caFresh(); } };
      }
    };
    /* budget.set — місячний ліміт категорії (wl_prefs.lim; 80-wallet-insights.js попереджає на 80 і 100 %). Ліміт діє щомісяця,
       доки не змінять; month — лише поточний чи пропущений (окремих лімітів на інші місяці нема). limit 0 — прибрати. */
    ACTIONS['budget.set']={
      id:'budget.set', fields:{cat:'code', limit:'number', month:'YYYY-MM?'}, keys:[],
      check(inp){
        if(typeof window.prefsCaught==='function'&&!window.prefsCaught()) return {why:caT('wait')};
        const ck=wlCatKey(inp.cat); if(!ck) return {why:caL('Категорії «'+caFlowTxt(inp.cat,30)+'» нема. Є: '+caCatList(),'No such category. Available: '+caCatList())};
        const lim=Math.round(+inp.limit); if(!(lim>=0&&lim<1e7)) return {why:caL('Ліміт — сума від 0 (0 — прибрати)','Limit must be 0 or more')};
        const m=inp.month?String(inp.month):''; if(m&&m!==ymdLocal().slice(0,7)) return {why:caL('Ліміт діє щомісяця від поточного — month лише '+ymdLocal().slice(0,7)+' або без нього','Limits are monthly from now — month must be '+ymdLocal().slice(0,7))};
        const L=Object.assign({},wlPrefs().lim||{}); if(lim>0) L[ck]=lim; else delete L[ck];
        if(Object.keys(L).length>12) return {why:caL('Лімітів уже 12 — прибери якийсь','Too many limits')};
        return {val:{ck, lim, was:+((wlPrefs().lim||{})[ck])||0}};
      },
      say(v){ const n=wlCatName(v.ck)||v.ck; return v.lim?caL('Ліміт «'+n+'» на місяць: '+(v.was?money(v.was)+' → ':'')+money(v.lim),'Monthly limit “'+n+'”: '+money(v.lim)):caL('Прибрати ліміт «'+n+'»','Remove limit “'+n+'”'); },
      run(v){
        const L=Object.assign({},wlPrefs().lim||{}); if(v.lim>0) L[v.ck]=v.lim; else delete L[v.ck];
        if(wlPrefSave({lim:L})===false) throw new Error(caT('wait')); caFresh();
        return { msg:this.say(v), key:v.ck,
          undo(){ const N=Object.assign({},wlPrefs().lim||{}); if((+N[v.ck]||0)!==v.lim) return; if(v.was>0) N[v.ck]=v.was; else delete N[v.ck]; wlPrefSave({lim:N}); caFresh(); } };
      }
    };
    // category.create — своя категорія витрат (до 5, назва ≤12); risk — позначити ризиковою («старий патерн»)
    ACTIONS['category.create']={
      id:'category.create', fields:{name:'text≤12', emoji:'emoji?', risk:'bool?'}, keys:[],
      check(inp){
        if(typeof window.prefsCaught==='function'&&!window.prefsCaught()) return {why:caT('wait')};
        const n=caStr(inp.name,12); if(!n) return {why:caL('Дай категорії назву (до 12 літер)','Name the category')};
        if(wlCatKey(n)) return {why:caL('Категорія «'+caFlowTxt(n,12)+'» уже є (ключ '+wlCatKey(n)+')','Category already exists: '+wlCatKey(n))};
        if((wlPrefs().cats||[]).length>=5) return {why:caL('Своїх категорій уже 5 — більше не влазить','Already 5 own categories')};
        const em=typeof inp.emoji==='string'&&inp.emoji?inp.emoji.slice(0,4):'🏷';
        return {val:{n, em, risk:inp.risk===true, k:'c_'+Date.now().toString(36).slice(-6)+Math.random().toString(36).slice(2,4)}};
      },
      say(v){ return caL('Нова категорія «'+caFlowTxt(v.n,12)+'»'+(v.risk?' (ризикова)':''),'New category “'+caFlowTxt(v.n,12)+'”'+(v.risk?' (risky)':'')); },
      run(v){
        const P=wlPrefs(), patch={cats:(P.cats||[]).concat({k:v.k, e:v.em, n:v.n})};
        if(v.risk){ const keys=wlCatsAll().filter(c=>wlCatRisk(c.k)).map(c=>c.k); patch.risk=keys.concat(v.k); }
        if(wlPrefSave(patch)===false) throw new Error(caT('wait')); caFresh();
        return { msg:caL('Категорію «'+caOne(v.n)+'» додано · ключ '+v.k,'Category “'+caOne(v.n)+'” added · key '+v.k), key:v.k,
          undo(){ const Q=wlPrefs(); if(!(Q.cats||[]).some(c=>c.k===v.k)) return;
            const p2={cats:(Q.cats||[]).filter(c=>c.k!==v.k)}; if(Array.isArray(Q.risk)) p2.risk=Q.risk.filter(k=>k!==v.k); wlPrefSave(p2); caFresh(); } };
      }
    };

    /* ══ Побажання Claude, 09.12.2026: вкладки Огляду, звичка, повтори Плану, правки цілі, вигляд папки ══
       Ті самі правила: готовність ключів, check → say → run, «Повернути». Вкладки пишемо НАЯВНОЮ saveUTabs
       (36-chats.js): вона спершу зводить список із хмарою, а надгробки (home_tabs_del) не дають видаленому воскреснути.
       Тому «Повернути» видалення вкладки не знімає надгробок, а ставить вкладку наново з новим id. */
    const caTabsOk=()=>{ try{ return typeof window.sbDataTrusted!=='function'||window.sbDataTrusted()===true; }catch(_){ return false; } };
    const caTabNm=t=>caFlowTxt(t&&t.name||'',40);
    const caTabFresh=()=>{ try{ renderDashboard(); }catch(_){} };
    const caTabGone=id=>{ try{ if(homeTab===id) homeTab='folders'; if(homeStart===id){ homeStart=''; prefSet(HSTART_KEY,''); } }catch(_){} };
    function caTabPut(t,pin){   // нова вкладка в кінець; pin — останньою серед закріплених (як 📌 у меню вкладки)
      userTabs.push(t);
      if(pin){ const pins=userTabs.filter(x=>x.pin&&x!==t), rest=userTabs.filter(x=>!x.pin&&x!==t);
        if(!utApplyOrder(pins.concat([t],rest).map(x=>x.id),{[t.id]:true})) saveUTabs(); }
      else saveUTabs();
    }
    const caTabNewId=()=>{ let id; do{ id='t'+Date.now().toString(36)+caRnd().slice(0,3); }while(utById(id)||utDel[id]); return id; };
    function caTabKill(id){ userTabs=userTabs.filter(x=>x.id!==id); utDel[id]=Date.now(); caTabGone(id); saveUTabs(); }

    ACTIONS['tab.create']={
      id:'tab.create', fields:{name:'text≤40', emoji:'emoji?', pin:'bool?', key:'tc…?'}, keys:[], ready:caTabsOk,
      check(inp){
        const name=caFlowTxt(inp.name,40); if(!name) return {why:caL('Дай вкладці назву','Name the tab')};
        if(userTabs.length>=UTAB_MAX) return {why:caL('Вже '+UTAB_MAX+' вкладок — це максимум','Already '+UTAB_MAX+' tabs — the maximum')};
        let key='';
        if(inp.key!=null&&inp.key!==''){
          if(typeof inp.key!=='string'||!/^tc[a-z0-9]{1,21}$/.test(inp.key)) return {why:caL('Свій ключ вкладки — tc і малі латинські літери чи цифри (до 21)','Own tab key — tc and lowercase Latin letters or digits')};
          if(utById(inp.key)||ceOwn(utDel,inp.key)) return {why:caL('Такий ключ вкладки вже зайнятий','This tab key is taken')};
          key=inp.key;
        }
        const emoji=(inp.emoji!=null&&inp.emoji!=='')?safeEmoji(caStr(inp.emoji,16),''):'';
        return {val:{name, emoji, pin:inp.pin===true, key}};
      },
      say(v){ return caL('Нова вкладка Огляду '+(v.emoji?v.emoji+' ':'')+'«'+v.name+'»'+(v.pin?' — закріплена, перед «Папками»':''),'New Overview tab '+(v.emoji?v.emoji+' ':'')+'“'+v.name+'”'+(v.pin?' — pinned':'')); },
      run(v){
        if(userTabs.length>=UTAB_MAX) throw new Error(caL('Вже '+UTAB_MAX+' вкладок','Already '+UTAB_MAX+' tabs'));
        if(v.key&&(utById(v.key)||ceOwn(utDel,v.key))) throw new Error(caL('Такий ключ вкладки вже зайнятий','This tab key is taken'));
        const t={id:v.key||caTabNewId(), name:v.name, emoji:v.emoji, at:Date.now()};
        caTabPut(t,v.pin); caTabFresh();
        return { msg:caL('Вкладку «'+caOne(v.name)+'» додано на Огляд','Tab “'+caOne(v.name)+'” added'), key:t.id,
          undo(){ if(!caTabsOk()||!utById(t.id)) return; caTabKill(t.id); caTabFresh(); } };
      }
    };
    ACTIONS['tab.rename']={
      id:'tab.rename', fields:{tabId:'id', name:'text≤40', emoji:'emoji?'}, keys:[], ready:caTabsOk,
      check(inp){
        const t=utById(inp.tabId); if(!t) return {why:caL('Такої вкладки нема','No such tab')};
        const name=caFlowTxt(inp.name,40); if(!name) return {why:caL('Дай вкладці назву','Name the tab')};
        const emoji=(inp.emoji!=null&&inp.emoji!=='')?safeEmoji(caStr(inp.emoji,16),t.emoji||''):null;
        if(name===t.name&&(emoji==null||emoji===t.emoji)) return {why:caL('Вкладка вже так називається','The tab already has this name')};
        return {val:{id:t.id, old:t.name, name, emoji}};
      },
      say(v){ return caL('Перейменувати вкладку «'+caFlowTxt(v.old,40)+'» на «'+v.name+'»','Rename tab “'+caFlowTxt(v.old,40)+'” to “'+v.name+'”'); },
      run(v){
        const t=utById(v.id); if(!t) throw new Error(caL('Такої вкладки нема','No such tab'));
        const prev={name:t.name, emoji:t.emoji};
        t.name=v.name; if(v.emoji!=null) t.emoji=v.emoji; t.at=Date.now(); saveUTabs(); caTabFresh();
        return { msg:caL('Вкладка тепер «'+caOne(v.name)+'»','Tab is now “'+caOne(v.name)+'”'), key:v.id,
          undo(){ if(!caTabsOk()) return; const q=utById(v.id); if(!q||q.name!==v.name) return; q.name=prev.name; q.emoji=prev.emoji; q.at=Date.now(); saveUTabs(); caTabFresh(); } };
      }
    };
    ACTIONS['tab.order']={
      id:'tab.order', fields:{tabId:'id', to:'int'}, keys:[], ready:caTabsOk,
      check(inp){
        const t=utById(inp.tabId); if(!t) return {why:caL('Такої вкладки нема','No such tab')};
        // закріплені 📌 завжди стоять першими: місце — лише в межах своєї групи (як ‹ / › у меню вкладки)
        const P=userTabs.filter(x=>x.pin).length, lo=t.pin?0:P, hi=t.pin?P-1:userTabs.length-1;
        if(!Number.isInteger(inp.to)||inp.to<lo||inp.to>hi) return {why:caL((t.pin?'Закріплена':'Незакріплена')+' вкладка може стояти на місці від '+lo+' до '+hi+' (закріплені 📌 — першими)','Position must be '+lo+'–'+hi+' (pinned tabs come first)')};
        if(userTabs.indexOf(t)===inp.to) return {why:caL('Вкладка вже на цьому місці','The tab is already there')};
        return {val:{id:t.id, name:t.name, to:inp.to}};
      },
      say(v){ return caL('Поставити вкладку «'+caFlowTxt(v.name,40)+'» на місце '+(v.to+1),'Put tab “'+caFlowTxt(v.name,40)+'” at position '+(v.to+1)); },
      run(v){
        const ids=userTabs.map(x=>x.id), i=ids.indexOf(v.id); if(i<0) throw new Error(caL('Такої вкладки нема','No such tab'));
        const was=ids.slice(); ids.splice(i,1); ids.splice(v.to,0,v.id);
        if(!utApplyOrder(ids)) throw new Error(caT('wait')); caTabFresh();
        const set=userTabs.map(x=>x.id).join();
        return { msg:caL('Вкладка «'+caOne(v.name)+'» тепер '+(v.to+1)+'-а','Tab “'+caOne(v.name)+'” is now #'+(v.to+1)), key:v.id,
          // відкочуємо, лише якщо відтоді порядок ніхто не міняв (людина, інший пристрій) і хмара на звʼязку
          undo(){ if(!caTabsOk()||userTabs.map(x=>x.id).join()!==set) return; utApplyOrder(was.filter(id=>utById(id))); caTabFresh(); } };
      }
    };
    ACTIONS['tab.remove']={
      id:'tab.remove', ask:true, fields:{tabId:'id'}, keys:['folders_cfg','chats_v1'], ready:()=>caTabsOk()&&foldersLoaded===true,
      check(inp){
        const t=utById(inp.tabId); if(!t) return {why:caL('Такої вкладки нема','No such tab')};
        const nf=Object.keys(folders).filter(k=>folders[k]&&folders[k].tab===t.id).length, nc=chats.filter(c=>c&&c.tab===t.id).length;
        return {val:{id:t.id, name:t.name, nf, nc}};
      },
      say(v){ const pu=(n,a,b,c,e)=>n+' '+(caLang()==='en'?e:(typeof pluralUk==='function'?pluralUk(n,a,b,c):c));
        const what=[v.nf?pu(v.nf,'папка','папки','папок','folder(s)'):'', v.nc?pu(v.nc,'чат','чати','чатів','chat(s)'):''].filter(Boolean).join(caL(' і ',' and '));
        return caL('Видалити вкладку Огляду «'+caFlowTxt(v.name,40)+'»'+(what?' — '+what+' без вкладки опиняться в загальних «Папках» і «Чатах», нічого не зникне':' (порожня)'),
          'Delete Overview tab “'+caFlowTxt(v.name,40)+'”'+(what?' — '+what+' go back to Folders and Chats':' (empty)')); },
      run(v){
        const t=utById(v.id); if(!t) throw new Error(caL('Такої вкладки нема','No such tab'));
        const keep={name:t.name, emoji:t.emoji, pin:!!t.pin, at:userTabs.indexOf(t), start:homeStart===v.id};
        const fk=Object.keys(folders).filter(k=>folders[k]&&folders[k].tab===v.id), ck=chats.filter(c=>c&&c.tab===v.id).map(c=>c.id);
        fk.forEach(k=>{ delete folders[k].tab; }); chats.forEach(c=>{ if(c&&c.tab===v.id) delete c.tab; });
        if(fk.length) saveFolders(); if(ck.length) saveChats();
        caTabKill(v.id); caTabFresh();
        return { msg:caL('Вкладку «'+caOne(v.name)+'» видалено — вміст у «Папках»','Tab “'+caOne(v.name)+'” deleted'), key:v.id,
          undo(){
            if(!caTabsOk()||!caReady(['folders_cfg','chats_v1'])||userTabs.length>=UTAB_MAX) return;
            // надгробок старої лишається (інакше злиття з хмарою все одно прибрало б її) — ставимо таку саму з новим id
            const n={id:caTabNewId(), name:keep.name, emoji:keep.emoji, at:Date.now()};
            if(keep.pin) n.pin=1;
            userTabs.splice(Math.min(keep.at,userTabs.length),0,n);
            if(!utApplyOrder(userTabs.map(x=>x.id))){ userTabs=userTabs.filter(x=>x!==n); return; }
            if(keep.start){ try{ homeStart=n.id; prefSet(HSTART_KEY,n.id); }catch(_){} }
            let f=0, c=0;
            fk.forEach(k=>{ if(ceOwn(folders,k)&&!folders[k].parent&&!folders[k].tab){ folders[k].tab=n.id; f++; } });
            chats.forEach(x=>{ if(x&&ck.indexOf(x.id)>=0&&!x.tab){ x.tab=n.id; c++; } });
            if(f) saveFolders(); if(c) saveChats(); caTabFresh(); } };
      }
    };
    ACTIONS['folder.tab']={
      id:'folder.tab', fields:{folderKey:'id', tabId:'id?'}, keys:['folders_cfg','folders_order'], ready:()=>ceReady()&&caTabsOk(),
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        if(folders[fk].parent) return {why:caL('Це підпапка — вона йде за своєю батьківською папкою; переносити у вкладку треба батька','A subfolder follows its parent — move the parent')};
        const tid=(inp.tabId==null||inp.tabId==='')?'':String(inp.tabId);
        if(tid&&!utById(tid)) return {why:caL('Такої вкладки нема','No such tab')};
        const cur=itemTab(folders[fk]);
        if(cur===tid) return {why:tid?caL('Папка вже в цій вкладці','Already in this tab'):caL('Папка й так у загальних «Папках»','Already in Folders')};
        return {val:{fk, tid, name:ceFName(fk), tname:tid?utById(tid).name:''}};
      },
      say(v){ return v.tid?caL('Перенести папку «'+caFlowTxt(v.name,60)+'» у вкладку «'+caFlowTxt(v.tname,40)+'»','Move folder “'+caFlowTxt(v.name,60)+'” to tab “'+caFlowTxt(v.tname,40)+'”')
        :caL('Повернути папку «'+caFlowTxt(v.name,60)+'» у загальні «Папки»','Move folder “'+caFlowTxt(v.name,60)+'” back to Folders'); },
      run(v){
        const f=folders[v.fk]; if(!f||f.parent) throw new Error(caT('noFolder'));
        if(v.tid&&!utById(v.tid)) throw new Error(caL('Такої вкладки нема','No such tab'));
        const prev=ceOwn(f,'tab')?f.tab:undefined;
        if(v.tid) f.tab=v.tid; else delete f.tab;
        saveFolders(); caTabFresh();
        return { msg:v.tid?caL('Папка «'+caOne(v.name)+'» тепер у «'+caOne(v.tname)+'»','Folder moved to “'+caOne(v.tname)+'”'):caL('Папка «'+caOne(v.name)+'» — у «Папках»','Folder back in Folders'), key:v.fk,
          undo(){ const g=folders[v.fk]; if(!g||(g.tab||'')!==v.tid) return; if(prev===undefined) delete g.tab; else g.tab=prev; saveFolders(); caTabFresh(); } };
      }
    };

    ACTIONS['habit.set']={
      id:'habit.set', fields:{goalId:'id', name:'text≤60', start:'YYYY-MM-DD?'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const name=caFlowTxt(inp.name,60); if(!name) return {why:caL('Напиши, що за звичка (напр. «15 хв англійська»)','Say what the habit is')};
        const td=ymdLocal(), old=g.habit&&typeof g.habit==='object'?g.habit:null;
        let start=(inp.start==null||inp.start==='')?((old&&caDs(old.start))?old.start:td):String(inp.start);
        if(!caDayOk(start)) return {why:caL('start — день РРРР-ММ-ДД','start must be YYYY-MM-DD')};
        if(start>td) return {why:caL('Звичка не може починатись у майбутньому','A habit cannot start in the future')};
        if(old&&old.name===name&&old.start===start) return {why:caL('У цілі вже така звичка','The goal already has this habit')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), name, start, old:old?old.name:''}};
      },
      say(v){ return caL((v.old?'Замінити звичку «'+caFlowTxt(v.old,60)+'» на «':'Задати звичку «')+v.name+'» цілі «'+caFlowTxt(v.gname,60)+'» з '+v.start,
        (v.old?'Replace habit “'+caFlowTxt(v.old,60)+'” with “':'Set habit “')+v.name+'” for goal “'+caFlowTxt(v.gname,60)+'” from '+v.start); },
      run(v){
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        const prev=g.habit&&typeof g.habit==='object'?Object.assign({},g.habit):null;
        g.habit={name:v.name, start:v.start}; saveGoals(); caGoalsFresh();   // відмітки (track) не чіпаємо — як кнопка «Звичка»
        return { msg:caL('Звичка «'+caOne(v.name)+'» — у цілі «'+caOne(v.gname)+'»','Habit “'+caOne(v.name)+'” set'), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid); if(!q||!q.habit||q.habit.name!==v.name) return;
            if(prev) q.habit=prev; else delete q.habit; saveGoals(); caGoalsFresh(); } };
      }
    };

    /* ── повтори Плану (planner.recurring): шаблон на дні тижня, блоки дня Планер розставляє сам (plMaterializeRecurring) ──
       Блоки з шаблону мають fromRecur і без _src — у ліміт «3 задачі від ШІ на день» не входять. Розклад цілі (rt_m_…)
       веде картка цілі (jnSyncRecur, 41-journal.js) — його тут не чіпаємо. */
    const CA_DOW_UK=['нд','пн','вт','ср','чт','пт','сб'], CA_DOW_EN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const caDows=L=>{ const o=[1,2,3,4,5,6,0].filter(d=>L.indexOf(d)>=0); return o.map(d=>(caLang()==='en'?CA_DOW_EN:CA_DOW_UK)[d]).join(', '); };
    const caRecurList=()=>{ const p=plData(); if(!Array.isArray(p.recurring)) p.recurring=[]; return p.recurring; };
    const CA_RECUR_DOW=3;    // повторів від ШІ на один день тижня
    const CA_RECUR_MAX=20;   // своїх повторів від Claude — не більше (щоб помилкова пачка не засмітила кожен день)
    ACTIONS['plan.recur_add']={
      id:'plan.recur_add', fields:{t:'text≤60', h:'hour', endH:'hour', dows:'0–6[]', goalId:'id?'}, keys:['goals_data'],
      check(inp,by){
        const t=caFlowTxt(inp.t,60); if(!t) return {why:caL('Напиши, що це за блок','Say what the block is')};
        const h=inp.h, endH=inp.endH;
        if(!caHour(h)||h>=24||!caHour(endH)||endH<=h) return {why:caL('Час — години від 0 до 24 кроком 0.25 (19.5 = 19:30), endH більше за h','Hours 0–24 in 0.25 steps, endH after h')};
        const D=inp.dows;
        if(!Array.isArray(D)||!D.length||D.length>7||!D.every(d=>Number.isInteger(d)&&d>=0&&d<=6)||new Set(D).size!==D.length)
          return {why:caL('dows — дні тижня числами 0–6 без повторів (0 — неділя, 1 — понеділок … 6 — субота)','dows — weekdays 0–6 (0 = Sunday)')};
        const g=(inp.goalId!=null&&inp.goalId!=='')?jnGoalById(inp.goalId):null;
        if(inp.goalId!=null&&inp.goalId!==''&&!g) return {why:caT('noGoal')};
        const R=caRecurList(), dows=D.slice().sort((a,b)=>a-b), sig=dows.join(',');
        if(R.some(x=>x&&x.active!==false&&String(x.t||'').trim().toLowerCase()===t.toLowerCase()&&+x.h===h&&((x.repeat&&x.repeat.dows)||[]).slice().sort((a,b)=>a-b).join(',')===sig))
          return {why:caL('Такий повтор уже є в Плані — дубль не додаю','This repeat already exists')};
        if(by==='claude'&&R.filter(x=>x&&x._src==='claude').length>=CA_RECUR_MAX) return {why:caL('Повторів від Claude уже '+CA_RECUR_MAX+' — прибери зайві','Already '+CA_RECUR_MAX+' repeats from Claude')};
        /* стеля Ярослава (09.12.2026): не більше 3 повторів від ШІ (Claude і Флоу разом) на один день тижня —
           повтори не входять у денний ліміт «3 задачі від ШІ», тож без стелі одне «так» засипало б кожен день */
        if(by==='claude'||by==='flow'){
          const full=dows.filter(d=>R.filter(x=>x&&x.active!==false&&(x._src==='claude'||x._src==='ai')&&((x.repeat&&x.repeat.dows)||[]).indexOf(d)>=0).length>=CA_RECUR_DOW);
          if(full.length) return {why:caL('На '+caDows(full)+' уже '+CA_RECUR_DOW+' повтори від ШІ — більше не додаю (стеля). Прибери чи зміни наявні','Already '+CA_RECUR_DOW+' AI repeats on '+caDows(full)+' (limit)')};
        }
        return {val:{t, h, endH, dows, gid:g?String(g.id||g.name):'', gname:g?String(g.name||''):''}};
      },
      say(v){ return caL('Повтор у Плані: «'+v.t+'» '+caHM(v.h)+'–'+caHM(v.endH)+' · '+caDows(v.dows)+' · з сьогодні'+(v.gname?' · ціль «'+caFlowTxt(v.gname,40)+'»':''),
        'Repeat in the Planner: “'+v.t+'” '+caHM(v.h)+'–'+caHM(v.endH)+' · '+caDows(v.dows)+' · from today'+(v.gname?' · goal “'+caFlowTxt(v.gname,40)+'”':'')); },
      run(v,by){
        const g=v.gid?jnGoalById(v.gid):null; if(v.gid&&!g) throw new Error(caT('noGoal'));
        const tpl={ id:'rt_c_'+Date.now()+'_'+caRnd(), h:v.h, endH:v.endH, t:v.t, c:g?String(g.color||''):'', tag:'', folder:g&&g.folderKey?String(g.folderKey):'',
          link:g?{type:'habit', goalId:String(g.id||g.name), goalName:String(g.name||'')}:null,
          repeat:{type:'custom', dows:v.dows.slice()}, startDate:ymdLocal(), active:true };
        if(by==='claude') tpl._src='claude'; else if(by==='flow') tpl._src='ai';
        caRecurList().push(tpl); saveGoals(); caPlanFresh();
        return { msg:caL('Повтор «'+caOne(v.t)+'» додано · '+caDows(v.dows),'Repeat “'+caOne(v.t)+'” added · '+caDows(v.dows)), key:tpl.id,
          undo(){ if(!caReady(['goals_data'])) return; const p=plData(), i=(p.recurring||[]).findIndex(x=>x&&x.id===tpl.id); if(i<0) return;
            p.recurring.splice(i,1); try{ jnClearFuture(tpl.id); }catch(_){} saveGoals(); caPlanFresh(); } };
      }
    };
    ACTIONS['plan.recur_remove']={
      id:'plan.recur_remove', ask:true, fields:{recurId:'id'}, keys:['goals_data'],
      check(inp){
        const x=caRecurList().find(r=>r&&r.id!=null&&String(r.id)===String(inp.recurId));
        if(!x) return {why:caL('Такого повтору нема (id — з goals_data → planner.recurring)','No such repeat')};
        if(/^rt_m_/.test(String(x.id))) return {why:caL('Це розклад цілі — його змінюють у картці цілі («Розклад»)','This is a goal schedule — change it in the goal card')};
        return {val:{rid:String(x.id), t:String(x.t||''), dows:((x.repeat&&x.repeat.dows)||[]).slice()}};
      },
      say(v){ return caL('Прибрати повтор «'+caFlowTxt(v.t,60)+'» з Плану: зникнуть його невиконані блоки від сьогодні; минулі й виконані лишаться',
        'Remove repeat “'+caFlowTxt(v.t,60)+'”: its unfinished blocks from today disappear; past and done ones stay'); },
      run(v){
        const p=plData(), i=(p.recurring||[]).findIndex(x=>x&&String(x.id)===v.rid); if(i<0) throw new Error(caL('Повтору вже нема','The repeat is gone'));
        const [tpl]=p.recurring.splice(i,1), td=ymdLocal(), gone=[];
        Object.keys(p.blocksByDay||{}).forEach(ds=>{ const L=p.blocksByDay[ds]; if(ds<td||!Array.isArray(L)) return;
          for(let j=L.length-1;j>=0;j--){ const b=L[j]; if(b&&b.fromRecur===v.rid&&!b.done){ gone.push({ds, j, b}); L.splice(j,1); } } });
        saveGoals(); caPlanFresh();
        return { msg:caL('Повтор «'+caOne(v.t)+'» прибрано','Repeat “'+caOne(v.t)+'” removed'), key:v.rid,
          undo(){ if(!caReady(['goals_data'])) return; const q=plData(); if(!Array.isArray(q.recurring)) q.recurring=[];
            if(q.recurring.some(x=>x&&String(x.id)===v.rid)) return;
            q.recurring.splice(Math.min(i,q.recurring.length),0,tpl);
            gone.slice().reverse().forEach(g=>{ const L=Array.isArray(q.blocksByDay[g.ds])?q.blocksByDay[g.ds]:(q.blocksByDay[g.ds]=[]);
              if(!L.some(b=>b&&b.fromRecur===v.rid)) L.splice(Math.min(g.j,L.length),0,g.b); });
            saveGoals(); caPlanFresh(); } };
      }
    };

    /* ── правки цілі: назва, емодзі, фініш (due — як «Задати дату» на сторінці цілі, 57-my-plan.js), головна ── */
    ACTIONS['goal.edit']={
      id:'goal.edit', fields:{goalId:'id', name:'text≤80?', emoji:'emoji?', due:'YYYY-MM-DD?', main:'bool?'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const ch={};
        if(inp.name!=null&&inp.name!==''){ const n=caFlowTxt(inp.name,80); if(!n) return {why:caT('goalName')}; if(n!==g.name) ch.name=n; }
        if(inp.emoji!=null&&inp.emoji!==''){ const e=safeEmoji(caStr(inp.emoji,16),g.emoji||'🎯'); if(e!==g.emoji) ch.emoji=e; }
        if(inp.due!=null&&inp.due!==''){ const d=String(inp.due);
          if(!caDayOk(d)) return {why:caL('due — день РРРР-ММ-ДД','due must be YYYY-MM-DD')};
          if(d<ymdLocal()) return {why:caL('Фініш цілі не може бути в минулому','The finish date cannot be in the past')};
          if(d!==g.due) ch.due=d; }
        if(typeof inp.main==='boolean'){ const isMain=jnRole(g)==='main';
          if(inp.main!==isMain) ch.main=inp.main; }
        if(!Object.keys(ch).length) return {why:caL('Нічого не змінюється — у цілі вже так','Nothing changes')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), ch}};
      },
      say(v){ const c=v.ch, L=[];
        if(c.name) L.push(caL('назва «'+c.name+'»','name “'+c.name+'”'));
        if(c.emoji) L.push(caL('емодзі ','emoji ')+c.emoji);
        if(c.due) L.push(caL('фініш ','finish ')+c.due);
        if(c.main===true) L.push(caL('стане головною ціллю року (інша головна — побічною)','becomes the main goal of the year'));
        if(c.main===false) L.push(caL('більше не головна','no longer the main goal'));
        return caL('Змінити ціль «'+caFlowTxt(v.gname,60)+'»: ','Change goal “'+caFlowTxt(v.gname,60)+'”: ')+L.join(', '); },
      run(v){
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        const c=v.ch, prev={name:g.name, emoji:g.emoji, due:g.due, role:g.role}, demoted=[];
        if(c.name) g.name=c.name;
        if(c.emoji) g.emoji=c.emoji;
        if(c.due) g.due=c.due;
        if(c.main===true){ (goalsData.goals||[]).forEach(x=>{ if(x&&x!==g&&jnRole(x)==='main'){ x.role='side'; demoted.push(x); } }); g.role='main'; }
        if(c.main===false) g.role='side';
        saveGoals(); caGoalsFresh();
        return { msg:caL('Ціль «'+caOne(g.name)+'» змінено','Goal “'+caOne(g.name)+'” changed'), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid); if(!q) return;
            if(c.name&&q.name===c.name) q.name=prev.name;
            if(c.emoji&&q.emoji===c.emoji) q.emoji=prev.emoji;
            if(c.due&&q.due===c.due){ if(prev.due===undefined) delete q.due; else q.due=prev.due; }
            // роль — лише якщо її відтоді не міняли; понижену головну повертаємо, лише коли головної зараз нема (одна головна)
            if(c.main!==undefined&&jnRole(q)===(c.main?'main':'side')){ q.role=prev.role;
              if(c.main===true&&!caHasMain()) demoted.forEach(x=>{ if((goalsData.goals||[]).indexOf(x)>=0&&jnRole(x)==='side') x.role='main'; }); }
            saveGoals(); caGoalsFresh(); } };
      }
    };
    ACTIONS['goal.folder']={
      id:'goal.folder', fields:{goalId:'id', folderKey:'id?'}, keys:['goals_data','folders_cfg'], ready:()=>foldersLoaded===true,
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const fk=(inp.folderKey==null||inp.folderKey==='')?'':ceFolder(inp.folderKey);
        if(inp.folderKey!=null&&inp.folderKey!==''&&!fk) return {why:caT('noFolder')};
        if((g.folderKey||'')===fk) return {why:fk?caL('Ціль уже привʼязана до цієї папки','Already linked'):caL('У цілі й так нема папки','The goal has no folder anyway')};
        const other=fk?(goalsData.goals||[]).find(x=>x&&x!==g&&x.folderKey===fk):null;
        if(other) return {why:caL('Папка вже привʼязана до цілі «'+caFlowTxt(other.name,60)+'»','The folder is already linked to another goal')};
        return {val:{gid:String(g.id||g.name), gname:String(g.name||''), fk, fname:fk?ceFName(fk):''}};
      },
      say(v){ return v.fk?caL('Привʼязати ціль «'+caFlowTxt(v.gname,60)+'» до папки «'+caFlowTxt(v.fname,60)+'»','Link goal “'+caFlowTxt(v.gname,60)+'” to folder “'+caFlowTxt(v.fname,60)+'”')
        :caL('Відвʼязати ціль «'+caFlowTxt(v.gname,60)+'» від папки (сама папка лишається)','Unlink goal “'+caFlowTxt(v.gname,60)+'” from its folder'); },
      run(v){
        const g=jnGoalById(v.gid); if(!g) throw new Error(caT('noGoal'));
        if(v.fk&&!ceFolder(v.fk)) throw new Error(caT('noFolder'));
        const prev=g.folderKey;
        if(v.fk) g.folderKey=v.fk; else g.folderKey=null;   // null — як у нової цілі (goal.create)
        saveGoals(); caGoalsFresh(); try{ renderDashboard(); }catch(_){}
        return { msg:v.fk?caL('Ціль «'+caOne(v.gname)+'» — у папці «'+caOne(v.fname)+'»','Goal linked to “'+caOne(v.fname)+'”'):caL('Ціль «'+caOne(v.gname)+'» відвʼязано','Goal unlinked'), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid); if(!q||(q.folderKey||'')!==v.fk) return;
            q.folderKey=prev===undefined?null:prev; saveGoals(); caGoalsFresh(); try{ renderDashboard(); }catch(_){} } };
      }
    };
    ACTIONS['milestone.edit']={
      id:'milestone.edit', fields:{goalId:'id', msId:'id', t:'text≤80'}, keys:['goals_data'],
      check(inp){
        const g=inp.goalId?jnGoalById(inp.goalId):null; if(!g) return {why:caT('noGoal')};
        const m=caPick(g.ms,inp.msId); if(!m) return {why:caL('Такого кроку нема','No such step')};
        const t=caFlowTxt(inp.t,80); if(!t) return {why:caT('msText')};
        if(t===m.t) return {why:caL('Крок уже так називається','The step already has this text')};
        return {val:{gid:String(g.id||g.name), mid:caSid(m), old:String(m.t||''), t}};
      },
      say(v){ return caL('Перейменувати крок «'+caFlowTxt(v.old,80)+'» на «'+v.t+'»','Rename step “'+caFlowTxt(v.old,80)+'” to “'+v.t+'”'); },
      run(v){
        const g=jnGoalById(v.gid), m=g?caPick(g.ms,v.mid):null; if(!m) throw new Error(caL('Такого кроку нема','No such step'));
        const was=m.t; m.t=v.t; saveGoals(); caGoalsFresh();
        return { msg:caL('Крок тепер «'+caOne(v.t)+'»','Step is now “'+caOne(v.t)+'”'), key:v.gid,
          undo(){ if(!caReady(['goals_data'])) return; const q=jnGoalById(v.gid), x=q?caPick(q.ms,v.mid):null; if(!x||x.t!==v.t) return; x.t=was; saveGoals(); caGoalsFresh(); } };
      }
    };

    /* ── вигляд папки: колір лише з палітри папок (FOLDER_COLORS), іконка лише зі спрайта (ICON_ALL) — як у шторці папки ── */
    ACTIONS['folder.style']={
      id:'folder.style', fields:{folderKey:'id', color:'#hex?', icon:'fo-…?'}, keys:['folders_cfg','folders_order'], ready:ceReady,
      check(inp){
        const fk=ceFolder(inp.folderKey); if(!fk) return {why:caT('noFolder')};
        const f=folders[fk], ch={};
        if(inp.color!=null&&inp.color!==''){ const c=String(inp.color).toLowerCase();
          if(FOLDER_COLORS.indexOf(c)<0) return {why:caL('color — один із кольорів папок: ','color must be one of: ')+FOLDER_COLORS.join(', ')};
          if(c!==String(f.c||'').toLowerCase()) ch.c=c; }
        if(inp.icon!=null&&inp.icon!==''){ const ids=ICON_ALL.map(x=>x[0]);
          if(ids.indexOf(inp.icon)<0) return {why:caL('icon — одна з іконок папок: ','icon must be one of: ')+ids.join(', ')};
          if(inp.icon!==folderIcon(f)||!f.iconSet) ch.icon=inp.icon; }
        if(!Object.keys(ch).length) return {why:caL('Нічого не змінюється — у папки вже такий вигляд','Nothing changes')};
        return {val:{fk, name:ceFName(fk), ch}};
      },
      say(v){ return caL('Змінити вигляд папки «'+caFlowTxt(v.name,60)+'»: ','Restyle folder “'+caFlowTxt(v.name,60)+'”: ')+
        [v.ch.c?caL('колір ','color ')+v.ch.c:'', v.ch.icon?caL('іконка ','icon ')+v.ch.icon:''].filter(Boolean).join(', '); },
      run(v){
        const f=folders[v.fk]; if(!f) throw new Error(caT('noFolder'));
        const prev={c:f.c, icon:f.icon, iconSet:f.iconSet};
        if(v.ch.c) f.c=v.ch.c;
        if(v.ch.icon){ f.icon=v.ch.icon; f.iconSet=1; }   // iconSet — людина (тут Claude) вибрала сама: зміна емодзі іконку вже не перебʼє
        saveFolders(); try{ renderDashboard(); }catch(_){}
        return { msg:caL('Папку «'+caOne(v.name)+'» оновлено','Folder “'+caOne(v.name)+'” restyled'), key:v.fk,
          undo(){ const g=folders[v.fk]; if(!g) return;
            if(v.ch.c&&g.c===v.ch.c) g.c=prev.c;
            if(v.ch.icon&&g.icon===v.ch.icon){ g.icon=prev.icon; if(prev.iconSet===undefined) delete g.iconSet; else g.iconSet=prev.iconSet; }
            saveFolders(); try{ renderDashboard(); }catch(_){} } };
      }
    };

    /* ── один шлях для всіх ── */
    const listeners=[];
    // і подія на document (як flowsync): файли з меншим номером не можуть кликати Core.onChange при старті
    const notify=()=>{ listeners.slice().forEach(fn=>{ try{ fn(); }catch(_){} });
      try{ document.dispatchEvent(new CustomEvent('flowcorechange')); }catch(_){} };
    async function run(id, inp, opts){
      opts=opts||{}; inp=inp||{};
      // claude — доручення з конектора (скринька mcp_inbox, етап 4): людина вже погодила їх у розмові з Claude,
      // тож шторка — лише для дій з ask:true (папки: прибрати / перемістити)
      const by=opts.by==='flow'?'flow':opts.by==='claude'?'claude':'human';
      const a=Object.prototype.hasOwnProperty.call(ACTIONS,id)?ACTIONS[id]:null; if(!a) return {ok:false, why:caT('unknown')};
      const ready=a.ready?a.ready(inp):true;
      if(!ready||!caReady(a.keys)){ if(!opts.quiet) try{ plToast(caT('wait')); }catch(_){} return {ok:false, why:caT('wait')}; }
      const c=a.check(inp,by);
      /* шкала часу 2б: людина поставила чи перенесла блок на зайнятий час — замість відмови одна шторка (81-timeline.js):
         інше вільне вікно · обʼєднати · поруч · у Вхідні. Тихі виклики (пачки, opts.quiet) і ШІ шторки не бачать — лише відмову. */
      if(c&&c.conflict&&by==='human'&&!opts.quiet&&!opts.noConflict&&(id==='plan.add'||id==='plan.edit')&&typeof window.tlConflict==='function'){
        const K=c.conflict, all=(()=>{ try{ return plBlocksDisplay(K.ds); }catch(_){ return []; } })();
        const busy=K.ids.map(x=>all.find(b=>b&&caSid(b)===x)).filter(Boolean);
        const me=id==='plan.edit'?caPlanFind(inp.ds,inp.blockId):null;
        const t=id==='plan.add'?String(inp.t||''):String(me&&me.x&&me.x.t||'');
        const ch=await window.tlConflict({t, ds:K.ds, h:K.h, endH:K.endH, busy, self:id==='plan.edit'?String(inp.blockId):''});
        if(!ch) return {ok:false, why:caT('cancelled'), cancelled:true};
        const o2=Object.assign({},opts,{noConflict:true});
        if(ch.act==='move') return run(id, id==='plan.add'?Object.assign({},inp,{ds:ch.ds, h:ch.h, endH:ch.endH}):Object.assign({},inp,{toDs:ch.ds, h:ch.h, endH:ch.endH}), o2);
        if(ch.act==='inbox') return id==='plan.add'
          ? run('plan.add',{t:inp.t, inbox:true, row:inp.row, goalId:inp.goalId}, o2)
          : run('plan.to_inbox',{ds:inp.ds, blockId:inp.blockId}, o2);
        return run(id, Object.assign({},inp,{onConflict:ch.act}), o2);
      }
      if(!c||!c.val){ const why=(c&&c.why)||caT('unknown'); if(!opts.quiet) try{ plToast(why); }catch(_){} return {ok:false, why}; }
      if(by==='flow'||(by==='claude'&&a.ask)){
        // без «Так» людини Флоу нічого не пише (етап 3 підключить сюди інструменти агента)
        let ok=false; try{ ok=await aiToolConfirm(a.say(c.val),{title:caT(by==='claude'?'claudeTitle':'flowTitle')}); }catch(_){ ok=false; }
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
      // wantUndo — віддати «відкат» тому, хто кликав (скринька Claude, 77-mcp-inbox.js, відкочує всю пачку одним тостом)
      const out={ok:true, msg:r.msg||'', key:r.key, op:r.op, ids:r.ids, kind:r.kind};
      if(opts.wantUndo&&typeof r.undo==='function') out.undo=()=>{ r.undo(); notify(); };
      return out;
    }
    const C=window.Core||(window.Core={});
    C.run=run;
    C.actions={ list:()=>Object.keys(ACTIONS), get:id=>Object.prototype.hasOwnProperty.call(ACTIONS,id)?{id, fields:ACTIONS[id].fields, keys:ACTIONS[id].keys.slice(), ask:!!ACTIONS[id].ask}:null };
    C.onChange=fn=>{ if(typeof fn==='function') listeners.push(fn); };
    /* Що зробить дія — без запису (для однієї шторки на пачку змін Флоу, folder_edit у 12-ai-agent.js).
       Ті самі ready / check / say, що й у run(); нічого не пише й не показує. */
    C.preview=(id,inp)=>{
      const a=Object.prototype.hasOwnProperty.call(ACTIONS,id)?ACTIONS[id]:null; inp=inp||{};
      if(!a) return {ok:false, why:caT('unknown')};
      if(!(a.ready?a.ready(inp):true)||!caReady(a.keys)) return {ok:false, why:caT('wait')};
      let c; try{ c=a.check(inp,'flow'); }catch(err){ return {ok:false, why:String(err&&err.message||err)}; }
      if(!c||!c.val) return {ok:false, why:(c&&c.why)||caT('unknown')};
      return {ok:true, say:a.say(c.val), ask:!!a.ask};
    };
  })();
