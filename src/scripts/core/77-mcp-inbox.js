  /* ════════ Скринька доручень Claude (77-mcp-inbox.js, 05.12.2026 — етап 4 запису конектора) ════════
     Конектор Claude (worker/frequency-mcp-worker.js, інструмент frequency_do) НЕ змінює дані сам:
     він кладе доручення {id, op, args} у рядок хмари mcp_inbox. Цей файл, коли застосунок
     відкритий, бере їх і виконує тими самими діями ядра, що й дотик людини (Core.run, by:'claude'),
     а результат пише в mcp_done — Claude читає його й бачить, що вийшло.

     Хто що пише (два записувачі — два різні рядки, ніхто нікого не затирає):
       mcp_inbox — ЛИШЕ воркер (база пускає туди пропуск Claude, 02-oauth-lock.sql);
       mcp_done  — ЛИШЕ цей файл, напряму в хмару і ЗАВЖДИ з умовою «якщо ніхто не змінив»
                   (updated_at=eq.…). Не через window.storage і не в FLOW_KEYS: там «останній
                   перемагає», і телефон з Mac затирали б записи один одного → подвійне виконання.
     Обидва ключі — поза бекапом (isSvc у 02-storage.js): відновлення старої копії не виконає
     давні доручення вдруге.

     Без подвійного виконання: спершу «займаємо» пачку (у mcp_done → taken з цим пристроєм,
     умовний запис), і лише тоді виконуємо. Два пристрої одночасно — один програє умову, перечитує
     й бачить, що вже взято.

     Коли: людина увійшла, хмара справді відповіла (sbDataTrusted), папки прочитано, вкладка видима.
     «Ще звіряється» (Core.run → wait) — доручення відпускаємо, виконаємо наступного разу.
     Кожне доручення перевіряємо ЗАНОВО тим самим білим списком, що й воркер: у базу можна
     писати й повз воркер, тож «воркер уже перевірив» — не аргумент.
     Погодження: людина погоджує зміни в розмові з Claude (рішення Ярослава 05.12.2026); шторку
     застосунок показує лише для цілої папки (дії з ask:true). Тост на всю пачку — «Повернути»
     відкочує всі її зміни, а не лише останню. */
  (function(){
    const IN='mcp_inbox', DONE='mcp_done';
    const MAX=20;              // доручень за один прохід (як ліміт запису агента)
    const DONE_KEEP=300;       // скільки записів результату тримати (скринька — до 100 доручень)
    const STALE_MS=10*60*1000; // «взято» понад 10 хв тому і без результату — пристрій зник посеред роботи
    const GAP_MS=15*1000;      // не частіше за раз на 15 с (крім повернення у вкладку)

    /* Ті самі дії й поля, що OPS у воркері. tools/mcp-blocks.mjs (крок 13 npm run check) звіряє назви. */
    const ID='id', IDQ='id?';
    const BLOCK_KEYS=new Set(['k','text','id','title','done','open','lang','bg','sub','url','folder','tabs','cols','rows','children']);
    // вкладені блоки (toggle, page, card): один рівень, лише k / text / done — глибше перевіряє ядро (baExtra)
    const kidsOk=c=>c===undefined||(Array.isArray(c)&&c.length>=1&&c.length<=20&&c.every(x=>x&&typeof x==='object'&&!Array.isArray(x)
      &&typeof x.k==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(x.k)&&Object.keys(x).every(f=>f==='k'||f==='text'||f==='done')
      &&(x.text===undefined||(typeof x.text==='string'&&x.text.length<=2000))&&(x.done===undefined||typeof x.done==='boolean')));
    const MCP_OPS={
      'folder.create':{name:'text≤60', emoji:'emoji?', parent:IDQ, key:'fkey?'},
      'folder.rename':{folderKey:ID, name:'text≤60', emoji:'emoji?'},
      'folder.move':{folderKey:ID, parent:IDQ},
      'folder.remove':{folderKey:ID},
      'block.add':{folderKey:ID, blocks:'blocks', at:'int?'},
      'block.edit':{folderKey:ID, blockId:ID, text:'text≤4000'},
      'block.done':{folderKey:ID, blockId:ID, done:'bool'},
      'block.remove':{folderKey:ID, blockId:ID},
      'block.move':{folderKey:ID, blockId:ID, to:'int?', toFolder:IDQ},
      'table.set':{folderKey:ID, blockId:ID, row:'int', col:'int', text:'text≤500'},
      'table.row_add':{folderKey:ID, blockId:ID, cells:'cells', at:'int?'},
      'table.row_remove':{folderKey:ID, blockId:ID, row:'int'},
      'table.rename':{folderKey:ID, blockId:ID, title:'text≤80'},
      'table.col_add':{folderKey:ID, blockId:ID, t:'text≤40', ty:'colty?', at:'int?'},
      'table.col_set':{folderKey:ID, blockId:ID, col:'int', t:'text≤40?', ty:'colty?'},
      'table.col_remove':{folderKey:ID, blockId:ID, col:'int'},
      'goal.create':{name:'text≤80', emoji:'emoji?', main:'bool?', key:'gkey?'},
      'milestone.add':{goalId:ID, t:'text≤80', ym:'ym?'},
      'milestone.done':{goalId:ID, msId:ID},
      'step.done':{goalId:ID, stepId:ID},
      'habit.log':{goalId:ID, ds:'ds', done:'bool'},
      'tracker.mark':{folderKey:ID, ds:'ds', done:'bool'},
      'money.expense':{amount:'num>0', label:'text≤80', goalId:IDQ, folderKey:IDQ, cur:'cur?', env:'text≤60?', cat:'text≤30?', date:'ds?', acc:IDQ},
      'money.income':{amount:'num>0', label:'text≤80', goalId:IDQ, folderKey:IDQ, cur:'cur?', date:'ds?', acc:IDQ},
      'envelope.add':{envId:ID, amount:'num>0', label:'text≤60'},
      // видалення й порядок (06.12.2026); goal.remove ядро питає шторкою (ask:true)
      'goal.remove':{goalId:ID},
      'milestone.remove':{goalId:ID, msId:ID},
      'step.remove':{goalId:ID, stepId:ID},
      'plan.remove':{ds:'ds', blockId:ID},
      'money.remove':{opId:ID},
      'diary.remove':{ds:'ds'},
      'goal.move':{goalId:ID, to:'int'},
      'step.move':{goalId:ID, stepId:ID, to:'int'},
      'milestone.move':{goalId:ID, msId:ID, ym:'ym'},
      'folder.order':{folderKey:ID, to:'int'},
      'table.row_move':{folderKey:ID, blockId:ID, row:'int', to:'int'},
      // етап 1 побажань Claude (06.12.2026)
      'diary.add':{ds:'ds?', text:'text≤4000'},
      'money.start_set':{amount:'num>0', opId:IDQ, cur:'cur?', date:'ds?'},
      // етап 2: Планер
      'plan.add':{t:'text≤200', ds:'ds?', h:'hour?', endH:'hour?', goalId:IDQ, size:'size?'},
      'plan.done':{ds:'ds', blockId:ID, done:'bool'},
      'plan.edit':{ds:'ds', blockId:ID, t:'text≤200?', h:'hour?', endH:'hour?', toDs:'ds?'},
      // етап 3: конверти, рахунки, переказ (envelope.remove ядро питає шторкою)
      'envelope.create':{name:'text≤60', emoji:'emoji?', goal:'num0?', cur:'cur?'},
      'envelope.edit':{envId:ID, name:'text≤60?', emoji:'emoji?', goal:'num0?'},
      'envelope.remove':{envId:ID},
      'envelope.link_goal':{envId:ID, goalId:ID},
      'account.create':{name:'text≤30', kind:'acckind?'},
      'money.transfer':{from:ID, to:ID, amount:'num>0', fee:'num0?', date:'ds?'},
      // пакет 3 огляду Гаманця (09.12.2026): Claude виправляє й прибирає сам
      'money.edit':{opId:ID, amount:'num>0?', label:'text≤80?', cat:'text≤30?', date:'ds?', acc:IDQ},
      'money.start_remove':{cur:'cur?'},
      'transfer.remove':{xferId:ID},
      'envelope.op_remove':{envId:ID, eopId:ID},
      'budget.set':{cat:'text≤30', limit:'num0', month:'ym?'},
      'category.create':{name:'text≤12', emoji:'emoji?', risk:'bool?'},
      // побажання Claude 09.12.2026: вкладки Огляду (tab.remove ядро питає шторкою), звичка, повтори Плану, правки цілі, вигляд папки
      'tab.create':{name:'text≤40', emoji:'emoji?', pin:'bool?', key:'tkey?'},
      'tab.rename':{tabId:ID, name:'text≤40', emoji:'emoji?'},
      'tab.order':{tabId:ID, to:'int'},
      'tab.remove':{tabId:ID},
      'folder.tab':{folderKey:ID, tabId:IDQ},
      'habit.set':{goalId:ID, name:'text≤60', start:'ds?'},
      'plan.recur_add':{t:'text≤60', h:'hour', endH:'hour', dows:'dows', goalId:IDQ},
      'plan.recur_remove':{recurId:ID},
      'goal.edit':{goalId:ID, name:'text≤80?', emoji:'emoji?', due:'ds?', main:'bool?'},
      'goal.folder':{goalId:ID, folderKey:IDQ},
      'milestone.edit':{goalId:ID, msId:ID, t:'text≤80'},
      'folder.style':{folderKey:ID, color:'fcolor?', icon:'ficon?'}
    };
    const own=(o,k)=>!!o&&typeof o==='object'&&Object.prototype.hasOwnProperty.call(o,k);
    const BAD_ID=new Set(['__proto__','constructor','prototype','toString','valueOf','hasOwnProperty']);
    const MID_RE=/^[A-Za-z0-9_-]{1,40}$/;   // id доручення (воркер дає «c…» з латиниці й цифр)
    const isId=v=>(typeof v==='string'&&/^[A-Za-z0-9_.:-]{1,80}$/.test(v)&&!BAD_ID.has(v))||(typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<1e16);
    function mcField(type,v){
      const opt=type.endsWith('?'), t=opt?type.slice(0,-1):type;
      if(v===undefined||v===null||v==='') return opt?'':'потрібне поле';
      if(t==='id') return isId(v)?'':'невірний id';
      if(t.startsWith('text≤')) return typeof v==='string'&&v.length<=+t.slice(5)?'':'задовгий текст';
      if(t==='int') return Number.isInteger(v)&&v>=-1&&v<=100000?'':'не ціле число';
      if(t==='bool') return typeof v==='boolean'?'':'не так/ні';
      if(t==='num>0') return typeof v==='number'&&Number.isFinite(v)&&v>0&&v<1e9?'':'не сума';
      if(t==='emoji') return typeof v==='string'&&v.length<=16&&!/[\u0000- <>&"'`\\A-Za-z0-9]/.test(v)?'':'не емодзі';
      if(t==='ym') return typeof v==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v)?'':'не місяць';
      if(t==='ds') return typeof v==='string'&&/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v)?'':'не день';
      if(t==='cells') return Array.isArray(v)&&v.length>=1&&v.length<=20&&v.every(x=>typeof x==='string'&&x.length<=500)?'':'не клітинки';
      if(t==='colty') return ['text','num','check','date','status'].indexOf(v)>=0?'':'тип колонки';
      if(t==='num0') return typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<1e9?'':'не сума';
      if(t==='acckind') return v==='spend'||v==='save'?'':'вид рахунку spend чи save';
      if(t==='hour') return typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=24?'':'година 0–24';
      if(t==='size') return ['S','M','L'].indexOf(v)>=0?'':'розмір S, M чи L';
      if(t==='gkey') return typeof v==='string'&&/^g_c_[A-Za-z0-9]{1,36}$/.test(v)?'':'свій ключ цілі g_c_…';
      if(t==='cur') return typeof v==='string'&&/^[A-Z]{3}$/.test(v)?'':'валюта — три великі літери';
      if(t==='fkey') return typeof v==='string'&&/^f_c_[A-Za-z0-9]{1,36}$/.test(v)?'':'свій ключ папки f_c_…';
      // блоки: лише відомі поля з простими значеннями; глибоку перевірку кожного поля робить ядро (baExtra)
      if(t==='blocks') return Array.isArray(v)&&v.length>=1&&v.length<=12&&v.every(b=>b&&typeof b==='object'&&!Array.isArray(b)
        &&typeof b.k==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(b.k)&&(b.text===undefined||(typeof b.text==='string'&&b.text.length<=2000))
        &&Object.keys(b).every(x=>BLOCK_KEYS.has(x))&&kidsOk(b.children)&&JSON.stringify(b).length<=60000)?'':'не блоки';
      if(t==='tkey') return typeof v==='string'&&/^tc[a-z0-9]{1,21}$/.test(v)?'':'свій ключ вкладки tc…';
      if(t==='dows') return Array.isArray(v)&&v.length>=1&&v.length<=7&&v.every(d=>Number.isInteger(d)&&d>=0&&d<=6)&&new Set(v).size===v.length?'':'дні тижня 0–6';
      if(t==='fcolor') return typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v)?'':'колір #rrggbb';
      if(t==='ficon') return typeof v==='string'&&/^fo-[a-z]{1,20}$/.test(v)?'':'іконка fo-…';
      return 'невідомий тип';
    }
    // {op, args} — чисті, скопійовані наново; або {why}
    /* Розділи, закриті людиною в «Ще → AI і приватність» (37-ai-privacy.js), закриті й для Claude — і на читання
       (воркер), і на запис (тут). Дія → розділ: гроші й конверти — finance, щоденник — diary. */
    const MC_SECTION=op=>/^(money|envelope|account|transfer|budget|category)\./.test(op)?'finance':/^diary\./.test(op)?'diary':'';
    function mcCheck(it){
      if(!it||typeof it!=='object'||typeof it.op!=='string'||!own(MCP_OPS,it.op)) return {why:'невідома дія'};
      // ШІ вимкнено повністю (Ще → AI і приватність) — і конектор Claude теж (рішення Ярослава 06.12.2026)
      try{ if(typeof aiPrivGet==='function'&&aiPrivGet().off) return {why:'людина вимкнула ШІ у Frequency повністю (Ще → AI і приватність) — нічого не змінено'}; }catch(_){}
      { const sec=MC_SECTION(it.op); if(sec&&typeof aiSectionOff==='function'&&aiSectionOff(sec)) return {why:'розділ «'+(sec==='finance'?'Фінанси':'Щоденник')+'» закрито від ШІ (Ще → AI і приватність)'}; }
      const spec=MCP_OPS[it.op], a=it.args&&typeof it.args==='object'&&!Array.isArray(it.args)?it.args:{};
      for(const k of Object.keys(a)) if(!own(spec,k)) return {why:'зайве поле «'+String(k).slice(0,30)+'»'};
      const args={};
      for(const k of Object.keys(spec)){ const e=mcField(spec[k],a[k]); if(e) return {why:k+': '+e};
        if(a[k]!==undefined&&a[k]!==null&&a[k]!=='') args[k]=JSON.parse(JSON.stringify(a[k])); }
      return {op:it.op, args};
    }

    /* ── хмара: прямий запит із пропуском людини ── */
    function mcDev(){   // мітка цього пристрою; службовий ключ (__) — не в бекап і не в хмару
      try{ let d=localStorage.getItem('flowapp___mcpdev'); if(!d){ d='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); localStorage.setItem('flowapp___mcpdev',d); } return d; }
      catch(_){ return 'd?'; }
    }
    async function mcRest(method, query, body){
      const info=typeof window.sbRestInfo==='function'?window.sbRestInfo():null;
      const tok=typeof window.sbAccessToken==='function'?await window.sbAccessToken():'';
      if(!info||!tok) return null;
      const h={apikey:info.key, authorization:'Bearer '+tok, accept:'application/json'};
      if(body){ h['content-type']='application/json'; h.prefer='return=representation'; }
      let r; try{ r=await fetch(info.url+'/rest/v1/user_data'+query,{method, headers:h, body:body?JSON.stringify(body):undefined}); }catch(_){ return null; }
      let j=null; try{ j=await r.json(); }catch(_){}
      return {ok:r.ok, status:r.status, rows:Array.isArray(j)?j:[], uid:info.uid};
    }
    async function mcRead(key){
      const info=window.sbRestInfo&&window.sbRestInfo(); if(!info) return null;
      const r=await mcRest('GET','?user_id=eq.'+encodeURIComponent(info.uid)+'&key=eq.'+key+'&select=value,updated_at&limit=1');
      return r&&r.ok?{row:r.rows[0]||null}:null;    // null — хмара не відповіла (≠ «рядка нема»)
    }
    // 'ok' | 'conflict' (хтось змінив між читанням і записом) | 'fail'
    async function mcWriteDone(items, prev){
      const info=window.sbRestInfo&&window.sbRestInfo(); if(!info) return 'fail';
      const value={v:1, items}, now=new Date().toISOString();
      const r=prev
        ? await mcRest('PATCH','?user_id=eq.'+encodeURIComponent(info.uid)+'&key=eq.'+DONE+'&updated_at=eq.'+encodeURIComponent(prev),{value, updated_at:now})
        : await mcRest('POST','',{user_id:info.uid, key:DONE, value, updated_at:now});
      if(!r) return 'fail';
      if(r.status===409) return 'conflict';
      if(!r.ok) return 'fail';
      return r.rows.length===1?'ok':'conflict';
    }
    /* Карти результатів — без прототипу (Object.create(null)) і лише з власних полів: ключ «__proto__»
       у звичайному обʼєкті не стає ключем, а міняє прототип — запис губився б, і доручення виконувалось
       би на кожному проході (рецензент безпеки 05.12.2026). */
    const blank=()=>Object.create(null);
    function doneMap(row){
      const src=(row&&row.value&&row.value.items&&typeof row.value.items==='object'&&!Array.isArray(row.value.items))?row.value.items:null;
      const m=blank(); if(src) Object.keys(src).forEach(k=>{ if(MID_RE.test(k)&&!BAD_ID.has(k)) m[k]=src[k]; }); return m;
    }
    // лишаємо записи про доручення, що ще лежать у скриньці (інакше їх виконали б удруге), і найсвіжіші
    function mcTrim(m, inboxIds){
      const keep=blank(); const ks=Object.keys(m);
      ks.filter(k=>inboxIds.has(k)).forEach(k=>{ keep[k]=m[k]; });
      ks.filter(k=>!inboxIds.has(k)).sort((a,b)=>String((m[b]||{}).at||'').localeCompare(String((m[a]||{}).at||'')))
        .slice(0,Math.max(0,DONE_KEEP-Object.keys(keep).length)).forEach(k=>{ keep[k]=m[k]; });
      return keep;
    }
    // змінити записи mcp_done з умовою, до 4 спроб: fn(m) правує копію наявного
    async function mcUpdateDone(fn, inboxIds){
      for(let i=0;i<4;i++){
        const d=await mcRead(DONE); if(!d) return false;
        const m=doneMap(d.row);
        if(fn(m)===false) return false;
        const w=await mcWriteDone(mcTrim(m, inboxIds), d.row?d.row.updated_at:null);
        if(w==='ok') return true;
        if(w==='fail') return false;
      }
      return false;
    }

    /* ── прохід ── */
    let busy=false, last=0;
    function mcReady(){
      try{
        return !!(window.Core&&typeof window.Core.run==='function'
          &&typeof window.sbUser==='function'&&window.sbUser()
          &&typeof window.sbDataTrusted==='function'&&window.sbDataTrusted()===true
          &&foldersLoaded===true&&!window.__flowWriteLock
          // перемикачі «AI і приватність» уже прочитано (новий пристрій: інакше пропустили б закритий розділ)
          &&(typeof window.storeKeyReady!=='function'||window.storeKeyReady('ai_privacy_v1')===true)
          &&document.visibilityState==='visible');
      }catch(_){ return false; }
    }
    async function mcTick(force){
      if(busy||!mcReady()) return;
      if(!force&&Date.now()-last<GAP_MS) return;
      busy=true; last=Date.now();
      try{ await mcPass(); }catch(err){ try{ console.warn('Скринька Claude:', err); }catch(_){} }
      finally{ busy=false; }
    }
    async function mcPass(){
      const inb=await mcRead(IN); if(!inb||!inb.row) return;
      // лише доручення з правильним id і кожне id один раз (двійники виконались би, а результат — один)
      const seen=new Set();
      const list=(inb.row.value&&Array.isArray(inb.row.value.items)?inb.row.value.items:[]).filter(x=>{
        if(!x||typeof x.id!=='string'||!MID_RE.test(x.id)||BAD_ID.has(x.id)||seen.has(x.id)) return false; seen.add(x.id); return true; });
      if(!list.length) return;
      const ids=new Set(list.map(x=>x.id)), dev=mcDev();
      const pend=mcPendGet();   // результати минулого проходу, які тоді не вдалося записати
      let mine=[];
      // 1) займаємо пачку. Зависле «взято» зниклого проходу — «невідомо, чи виконано»: не виконуємо вдруге
      //    і не кажемо «не вийшло» (зміни могли вже лягти — Claude має звірити дані, а не повторити).
      //    Прибрати папку — щонайбільше одну за прохід і останньою: її стирання стоїть на таймері,
      //    і «Повернути» мусить встигнути (рецензент даних 05.12.2026).
      const ok=await mcUpdateDone(m=>{
        const now=Date.now(); mine=[]; let dirty=false;
        Object.keys(pend).forEach(k=>{ m[k]=pend[k]; dirty=true; });
        Object.keys(m).forEach(k=>{ const e=m[k]; if(e&&e.st==='taken'&&now-Date.parse(e.at||0)>STALE_MS){ dirty=true;
          m[k]={st:'unknown', msg:'невідомо, чи виконано: пристрій закрили посеред роботи — звір дані перед повтором', at:new Date().toISOString()}; } });
        let rm=null;
        list.forEach(it=>{ if(own(m,it.id)) return;
          if(it.op==='folder.remove'){ if(!rm) rm=it; return; }
          if(mine.length<MAX-1) mine.push(it); });
        if(rm) mine.push(rm);
        if(!mine.length&&!dirty) return false;   // нічого нового і нічого зависле — не пишемо
        const at=new Date().toISOString(); mine.forEach(it=>{ m[it.id]={st:'taken', dev, at}; });
      }, ids);
      if(ok) mcPendSet(null);
      if(!ok||!mine.length) return;
      // свіжі дані перед зміною: папки й цілі пишуться цілим ключем — правка з іншого пристрою
      // хвилину тому не має програти памʼяті цього
      try{ if(typeof window.sbPullAndLoad==='function') await window.sbPullAndLoad(); }catch(_){}
      if(!mcReady()){ await mcUpdateDone(m=>{ mine.forEach(it=>{ if(m[it.id]&&m[it.id].st==='taken'&&m[it.id].dev===dev) delete m[it.id]; }); }, ids); return; }
      // Claude міг скасувати доручення (frequency_queue cancel) саме тоді, коли ми їх займали: перечитуємо скриньку
      const again=await mcRead(IN); if(!again) return;
      const still=new Set(((again.row&&again.row.value&&Array.isArray(again.row.value.items))?again.row.value.items:[]).map(x=>x&&x.id));
      const gone=mine.filter(it=>!still.has(it.id));
      // 2) виконуємо — кожне доручення перевіряємо заново
      const res=blank(), undos=[], removed=[]; let fails=0;
      const failed=[];   // що саме не вийшло і чому — для шторки після пачки (аудит 09.12, п.1.5)
      gone.forEach(it=>{ res[it.id]={st:'cancelled', msg:'скасовано через frequency_queue — не виконано'}; });
      const deadKeys=new Set();   // папки зі своїм key, які НЕ створились: не дописувати блоки в чужу наявну папку з таким ключем
      /* Багато видалень одразу — одна шторка зі списком (рецензент безпеки 06.12.2026): без неї пачка могла б
         тихо стерти 19 записів (а наступні пачки — ще), і людина побачила б лише тост «Claude: 19 змін».
         До 3 дрібних видалень — як вирішено («В»): одразу, з «Повернути». Дії з ask:true питає саме ядро. */
      const DEL=new Set(['block.remove','table.row_remove','table.col_remove','milestone.remove','step.remove','plan.remove','money.remove']);
      const dels=mine.filter(it=>!own(res,it.id)&&DEL.has(it.op));
      if(dels.length>3){
        const lines=dels.map(it=>{ const c=mcCheck(it); if(c.why) return '';
          const pv=window.Core&&typeof window.Core.preview==='function'?window.Core.preview(c.op,c.args):null;
          return pv&&pv.ok?'• '+String(pv.say).replace(/\s+/g,' ').slice(0,140):''; }).filter(Boolean);
        let yes=false;
        try{ yes=lines.length>0&&await aiToolConfirm(lines.join('\n'),{title:'Claude хоче видалити '+lines.length+' '+(lines.length<5?'записи':'записів')}); }catch(_){ yes=false; }
        if(!yes) dels.forEach(it=>{ res[it.id]={st:'fail', msg:'людина відхилила видалення'}; fails++; });
      }
      for(const it of mine){
        if(own(res,it.id)) continue;   // скасоване
        const c=mcCheck(it);
        if(c.why){ res[it.id]={st:'fail', msg:c.why}; fails++; failed.push({op:c.op||it.op, args:c.args||it.args, why:c.why, noAdd:true}); if(it&&(it.op==='folder.create'||it.op==='goal.create')&&it.args&&typeof it.args.key==='string') deadKeys.add(it.args.key); continue; }
        const refs=['folderKey','toFolder','parent','goalId'].map(f=>c.args[f]).filter(v=>typeof v==='string');
        if(refs.some(v=>deadKeys.has(v))){ res[it.id]={st:'fail', msg:'папку чи ціль з цим key не створено в цій пачці — нічого не змінено'}; fails++; continue; }
        let r;
        try{ r=await window.Core.run(c.op, c.args, {by:'claude', undo:false, quiet:true, wantUndo:true}); }
        catch(err){ r={ok:false, why:String(err&&err.message||err)}; }
        if(r&&r.ok){ res[it.id]={st:'ok', msg:String(r.msg||'').slice(0,200)};
          if(typeof r.key==='string') res[it.id].key=r.key;   // ключ папки — Claude продовжить з ним
          if(r.ids&&Array.isArray(r.ids.top)) res[it.id].ids=r.ids.top.concat(r.ids.inBoard||[]).map(String).slice(0,20);
          if(r.undo) undos.push({id:it.id, u:r.undo});
          if(c.op==='folder.remove') removed.push({id:it.id, fk:c.args.folderKey}); }
        else if(r&&r.cancelled){ res[it.id]={st:'fail', msg:'людина відхилила'}; fails++; }
        else if(r&&/звіряються|syncing/i.test(String(r.why||''))){ res[it.id]={st:'wait'}; }
        else { res[it.id]={st:'fail', msg:String((r&&r.why)||'не вийшло').slice(0,200)}; fails++; failed.push({op:c.op, args:c.args, why:res[it.id].msg}); }
        if(!(r&&r.ok)&&(c.op==='folder.create'||c.op==='goal.create')&&c.args.key) deadKeys.add(c.args.key);   // окремо від ланцюжка вище
      }
      // 3) тост на всю пачку: «Повернути» відкочує все (у зворотному порядку).
      //    Є прибрана папка — тост 5 с: її стирання за 5,6 с від запуску, «Повернути» мусить встигнути.
      const n=undos.length, note=mine.map(x=>x&&typeof x.note==='string'?x.note:'').find(Boolean)||'';
      const said='Claude: '+(n?n+' '+(n===1?'зміна':n<5?'зміни':'змін'):'нічого не змінено')+(fails?' · '+fails+' не вийшло':'')+(note?' — '+note.slice(0,60):'');
      const isGone=fk=>!own(folders,fk)||(typeof folderVisible==='function'&&!folderVisible(fk));
      let undone=false;
      let dropJournal=()=>{};
      const restoreAll=()=>{ if(undone) return; undone=true; dropJournal(); undos.slice().reverse().forEach(x=>{ try{ x.u(); }catch(_){} });
          const late=new Set(removed.filter(x=>isGone(x.fk)).map(x=>x.id));   // таймер уже стер — повернути не вдалося
          const at=new Date().toISOString();
          const rr=blank(); Object.keys(res).forEach(k=>{ rr[k]=res[k].st!=='ok'?res[k]:late.has(k)
            ?{st:'ok', msg:res[k].msg+' (повернути не встигли — папку вже стерто)'}:{st:'undone', msg:'людина натиснула «Повернути»'}; });
          mcSaveResults(rr, dev, ids); };
      if(n){
        // журнал дій ШІ (вкладка AI Core): той самий відкат, що й тост — і після того, як тост зник
        try{ if(typeof window.aiJournalAdd==='function') dropJournal=window.aiJournalAdd(said, restoreAll)||dropJournal; }catch(_){}
        if(typeof window.flowUndoToast==='function') window.flowUndoToast(said, restoreAll, removed.length?5000:8000);
      } else if(fails){ try{ plToast(said); }catch(_){} }
      if(failed.length) setTimeout(()=>mcFailSheet(failed), 600);   // після тосту: людина бачить, ЩО не вийшло, а не лише число
      // прибрана папка стирається за 5,6 с — «зроблено» лише коли справді стерта
      if(removed.length){ await new Promise(r=>setTimeout(r,6200));
        removed.forEach(x=>{ if(!isGone(x.fk)) res[x.id]={st:'undone', msg:'людина натиснула «Повернути»'}; }); }
      if(undone) return;   // «Повернути» вже записало свої результати
      // 4) результат; «ще звіряється» — відпускаємо, виконаємо наступного разу
      await mcSaveResults(res, dev, ids);
    }
    /* «Що не вийшло» (аудит «місяць» 09.12.2026, п.1.5). Досі відмову було видно лише як «· 5 не вийшло» на 8 с
       і в службовому mcp_done — людина думала, що погоджений план на місці. Тепер — шторка зі списком: що і чому.
       Ліміт «3 задачі від ШІ на день» лишається (правило Ярослава 06.12): «Додати самому» — це ДІЯ ЛЮДИНИ
       (Core.run by:'human', як ＋ у Планері), ліміт ШІ на неї не діє; сам ШІ його так і не обходить.
       Тексти — з доручень Claude: лише як текст (actionSheet екранує esc), обрізані. */
    function mcFailSheet(list){
      if(typeof actionSheet!=='function'||!Array.isArray(list)||!list.length) return;
      const en=(()=>{ try{ return window.flowLang&&window.flowLang()==='en'; }catch(_){ return false; } })();
      const L=(uk,e)=>en?e:uk;
      // «Додати самому» — лише коли відмовило САМЕ ЯДРО (args уже пройшли mcCheck); відмови mcCheck — без кнопки (рецензія 09.12)
      const isLimit=x=>!x.noAdd&&x.op==='plan.add'&&/задачі від ШІ|AI tasks/.test(String(x.why||''));
      const name=x=>{ const a=x.args||{}; const s=String(a.t||a.label||a.name||a.text||x.op||'').replace(/\s+/g,' ').trim();
        return (s.length>70?s.slice(0,69)+'…':s)+(a.ds&&x.op==='plan.add'?' · '+String(a.ds).slice(0,10):''); };
      const rest=list.slice(0,12);
      const items=rest.map((x,i)=>({ ic:isLimit(x)?'plus':'x', label:(isLimit(x)?L('Додати самому: ','Add myself: '):'')+name(x),
        sub:String(x.why||'').replace(/\s+/g,' ').slice(0,160),
        onClick:isLimit(x)?async()=>{
          let r=null; try{ r=await window.Core.run('plan.add', x.args, {by:'human'}); }catch(_){}
          const left=rest.filter((_,j)=>j!==i);
          if(r&&r.ok){ if(left.length) setTimeout(()=>mcFailSheet(left),400); }
          else if(left.length) setTimeout(()=>mcFailSheet(rest),400);
        }:()=>{ const left=rest.filter((_,j)=>j!==i); if(left.length) setTimeout(()=>mcFailSheet(left),300); } }));
      const n=list.length;
      actionSheet({ title:L('Від Claude не вийшло: ','Not done from Claude: ')+n,
        sub:L('Решта змін на місці. Задачі понад ліміт ШІ можна додати самому — тапом.','The rest is in place. Tasks over the AI limit can be added by you — tap them.'),
        items, cancel:L('Зрозуміло','Got it') });
    }
    // записати результати; не вийшло (мережа, закрили) — тримаємо локально й допишемо наступним проходом
    async function mcSaveResults(res, dev, ids){
      const at=new Date().toISOString(), out=blank();
      Object.keys(res).forEach(k=>{ if(res[k].st!=='wait') out[k]=Object.assign({at, dev}, res[k]); });
      const ok=await mcUpdateDone(m=>{ Object.keys(res).forEach(k=>{ if(res[k].st==='wait') delete m[k]; else m[k]=out[k]; }); }, ids);
      if(!ok) mcPendSet(Object.assign(mcPendGet(), out));
      return ok;
    }
    const PEND='flowapp___mcppend';   // службовий (__): не в бекап, не в хмару
    function mcPendGet(){ const m=blank(); try{ const o=JSON.parse(localStorage.getItem(PEND)||'{}');
      if(o&&typeof o==='object') Object.keys(o).forEach(k=>{ if(MID_RE.test(k)&&!BAD_ID.has(k)) m[k]=o[k]; }); }catch(_){} return m; }
    function mcPendSet(m){ try{ if(m&&Object.keys(m).length) localStorage.setItem(PEND, JSON.stringify(m)); else localStorage.removeItem(PEND); }catch(_){} }

    // коли перевіряти: старт, повернення у вкладку, підтягнута правка з хмари
    try{
      document.addEventListener('flowsbready', ()=>setTimeout(()=>mcTick(true), 1500));
      document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') setTimeout(()=>mcTick(true), 800); });
      document.addEventListener('flowsync', ()=>{ const s=window.__flowSync&&window.__flowSync.state; if(s==='ok'||s==='idle'||s==='synced') mcTick(false); });
      setTimeout(()=>mcTick(true), 4000);
      setInterval(()=>mcTick(false), 60*1000);
    }catch(_){}
    window.__mcpInbox={ tick:()=>mcTick(true), check:mcCheck, ops:()=>Object.keys(MCP_OPS) };   // для перевірок
  })();
