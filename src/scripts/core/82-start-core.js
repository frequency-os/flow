  /* ════════ Старт з AI Core (82-start-core.js, 13.12.2026) ════════
     Застосунок відкривається в AI Core, а не в «Огляді». Новий файл не будує другого чату, гаманця чи входу:
       • вікно — те саме aiChatSheet() (15-flow-spot.js), розмова — той самий aiEngineSend;
       • «4 євро за каву» — правило ПЕРЕД ШІ (як tdIntent у 71-lenses.js): розбираємо суму й назву, далі кличемо
         ТУ САМУ flowToolFinance('add_expense') — вона показує картку «Кава · 4 €» з «Підтвердити / Скасувати» і
         сама пише у Гаманець. Тут нічого не записується; успіх показуємо лише коли запис справді лежить у сховищі;
       • режим «Питати» не чіпаємо (aiAuto лишається як є); без акаунта все працює — це гостьовий запис, як і досі;
       • «Увійти для синхронізації» — існуючий window.sbSignInGoogle; про перенесення гостьових даних не обіцяємо.
     Стани: перший запуск (порожньо, перша дія ще не зроблена) → привітання «Що ти хочеш змінити?»; після першої
     успішної дії, а також для всіх, у кого вже є дані, — звичайний AI Core + «Сьогодні» (справа на ноутбуці, згортний
     блок над розмовою на телефоні). Позначка «перший крок зроблено» — лише на цьому пристрої (localStorage sc_start_done),
     у дані й хмару не йде. Для людей із даними вона ставиться сама, онбординг їм не показується.
     Не відкриваємо AI Core самі, якщо: прямe посилання (?add=…, #…, вхід), вкладка Огляду «при запуску», у рамці,
     або людина вимкнула (localStorage sc_start='home'). Огляд лишається: «‹» у шапці AI Core і нижня панель. */
  const SCS_DONE='sc_start_done', SCS_SIGN='sc_signin_hide';
  const scsT=(uk,en)=>{ try{ return (window.flowLang&&window.flowLang())==='en'?en:uk; }catch(_){ return uk; } };
  const scsLS=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(_){} return null; };
  function scsDone(){ return !!scsLS(SCS_DONE); }

  /* ── чи дані справді прочитані: «порожньо в памʼяті» ≠ «порожній акаунт» (як starterActive, 53-starter.js) ── */
  function scsTrusted(){
    try{
      if(!foldersLoaded) return false;
      if(typeof window.sbDataTrusted==='function'&&!window.sbDataTrusted()) return false;
      return !(window.storeKeyReady&&!['folders_cfg','wishes_board','fin_ops','goals_data'].every(k=>window.storeKeyReady(k)));
    }catch(_){ return false; }
  }
  // людина вже користувалась: є папки, мрії, справжні записи Гаманця, цілі чи свій вибір «чистий аркуш»
  function scsHasData(){
    try{
      if(scsLS('flow_starter')) return true;
      if(topFolderKeys().filter(folderVisible).filter(k=>k!=='work').length) return true;
      if((wishes||[]).length) return true;
      if((finOps||[]).some(o=>o&&!String(o.id||'').startsWith('start_'))) return true;
      if(((goalsData&&goalsData.goals)||[]).some(g=>g&&g.id)) return true;
    }catch(_){ return true; }   // не змогли перевірити — вважаємо, що дані є: онбординг не нав'язуємо
    return false;
  }
  function scsFirstRun(){ return !scsDone()&&scsTrusted()&&!scsHasData(); }
  let scsGaveUp=false;   // дані так і не підтвердились (~24 с) — звичайний AI Core, без очікування
  function scsWaiting(){ return !scsDone()&&!scsGaveUp&&!scsTrusted(); }
  window.scsFirstRun=scsFirstRun;

  /* ── привітання: порожній чат нової людини ── */
  const SCS_DLG={
    spend:{chip:['Записати витрату','Log an expense']},
    plan: {chip:['Спланувати день','Plan my day'],
           ask:['Що найважливіше зробити сьогодні? Напиши головну справу — решту допоможу скласти. Нічого не створю, доки ти не підтвердиш.',
                'What matters most today? Write your main task and I will help shape the rest. Nothing is created until you confirm.']},
    goal: {chip:['Поставити ціль','Set a goal'],
           ask:['Чого ти хочеш досягти? Напиши ціль одним реченням — запропоную перші кроки. Нічого не створю, доки ти не підтвердиш.',
                'What do you want to achieve? Write the goal in one sentence and I will suggest first steps. Nothing is created until you confirm.']}
  };
  function scsExample(){   // приклад — у валюті Гаманця, щоб не підказувати те, що відхилимо
    const k=(typeof mainCur==='function')?mainCur():'EUR';
    const w=({EUR:['євро','euro'],UAH:['грн','UAH'],USD:['доларів','dollars'],PLN:['злотих','zloty'],GBP:['фунтів','pounds']})[k]||['євро','euro'];
    return scsT('4 '+w[0]+' за каву','4 '+w[1]+' for coffee');
  }
  function scsStartDialog(kind){
    if(aiBusy) return;
    const d=SCS_DLG[kind]; if(!d) return;
    const ask=kind==='spend'
      ?scsT('Що і скільки? Напиши, наприклад: «'+scsExample()+'». Покажу, що запишу, — і запишу лише після «Підтвердити».',
            'What and how much? For example: “'+scsExample()+'”. I will show what I would log and save it only after you confirm.')
      :scsT(d.ask[0],d.ask[1]);
    aiChatMsgs.push({role:'user',content:scsT(d.chip[0],d.chip[1])},{role:'assistant',content:ask,scs:{}});   // scs лише в памʼяті сесії
    aiChatSave(); aiRenderBody(); try{ aiRenderHead(); }catch(_){}
    setTimeout(()=>{ try{ if(window.innerWidth>=768) document.getElementById('aiInput').focus(); }catch(_){} },60);
  }
  function scsChipsHTML(){
    return ['spend','plan','goal'].map(k=>`<button type="button" class="scs-chip" data-scs-start="${k}">${esc(scsT(SCS_DLG[k].chip[0],SCS_DLG[k].chip[1]))}</button>`).join('');
  }
  /* Викликається з aiRenderBody щоразу. true — привітання намальовано (розмову не малюємо); false — прибрали наше й малюємо як завжди. */
  function scsWelcome(el){
    const scr=document.getElementById('aiScr'); if(!scr) return false;
    const dock=scr.querySelector('.ai-dock'), inp=document.getElementById('aiInput');
    const empty=!aiChatMsgs.length&&!aiBusy;
    const on=empty&&(scsFirstRun()||scsWaiting());
    if(!on){
      if(scr.classList.contains('scs-first')){
        scr.classList.remove('scs-first');
        const c=dock&&dock.querySelector('.scs-chips'); if(c) c.remove();
        try{ if(inp) inp.placeholder=aiInputPh(); }catch(_){}
      }
      return false;
    }
    scr.classList.add('scs-first');
    el.className='ai-body scs-body';
    if(scsWaiting()){ el.innerHTML=''; const c=dock&&dock.querySelector('.scs-chips'); if(c) c.remove(); return true; }   // дані ще звіряються — без блимання
    el.innerHTML=`<div class="scs-wel"><h1 class="scs-q">${esc(scsT('Що ти хочеш змінити?','What do you want to change?'))}</h1></div>`;
    if(inp) inp.placeholder=scsT('Напиши або скажи голосом','Type or say it out loud');
    if(dock&&!dock.querySelector('.scs-chips')){
      const c=document.createElement('div'); c.className='scs-chips'; c.innerHTML=scsChipsHTML(); dock.appendChild(c);
    }
    return true;
  }
  window.scsWelcome=scsWelcome;

  /* ── «4 євро за каву» → сума, назва, валюта ── */
  const SCS_CUR=[
    ['EUR',/^(євро|€|eur|euros?)$/i], ['UAH',/^(грн|гривень|гривні|гривня|гривню|₴|uah|hryvnias?)$/i],
    ['USD',/^(\$|долар(?:ів|а|и)?|usd|dollars?|bucks)$/i], ['PLN',/^(zł|zl|злот(?:их|ий|ого|і)|pln)$/i], ['GBP',/^(£|gbp|pounds?|фунт(?:ів|и|а)?)$/i]
  ];
  const scsCurCode=w=>{ const f=SCS_CUR.find(c=>c[1].test(w)); return f?f[0]:''; };
  // «каву» → «Кава»: однослівна назва в знахідному відмінку після «за/на» повертається в називний (вузько, найчастіші закінчення)
  function scsLabel(raw){
    let s=String(raw||'').replace(/[«»"“”]/g,'').replace(/[.!…]+$/,'').replace(/\s+/g,' ').trim();
    if(!s) return '';
    if(/^[а-яіїєґ]+$/i.test(s)&&s.length<=18){
      const l=s.toLowerCase();
      if(/(ву|ку|цу|ту|ду|му|ну|ру|су|лу|бу|пу|жу|чу|шу)$/.test(l)&&!/(ресторану|бензину|проїзду|інтернету)$/.test(l)) s=s.slice(0,-1)+'а';
      else if(/(ю)$/.test(l)&&l.length>3) s=s.slice(0,-1)+'я';
    }
    return (s.charAt(0).toUpperCase()+s.slice(1)).slice(0,60);
  }
  function scsParse(raw){
    const q=String(raw||'').trim().replace(/\s+/g,' ');
    if(!q||q.length>70||q.indexOf('?')>=0||q[0]==='/') return null;
    const NUM='(\\d{1,6}(?:[.,]\\d{1,2})?)';
    const VERB='(?:(?:витратив(?:ла)?|купив(?:ла)?|заплатив(?:ла)?|spent|paid|bought)\\s+)?';
    // сума першою: «4 євро за каву», «€4 за каву», «витратив 4 на каву»
    let m=q.match(new RegExp('^'+VERB+'(€|\\$|₴|£)?\\s*'+NUM+'\\s*(€|\\$|₴|£|zł|[a-zа-яіїєґ]+\\.?)?\\s+(?:за|на|for|on)\\s+(.{2,40})$','i'));
    let amt,cw,name;
    if(m){ amt=m[2]; cw=m[1]||m[3]||''; name=m[4]; }
    else{   // назва першою — лише з явною валютою: «кава 4 євро», щоб не хапати зайве
      m=q.match(new RegExp('^(.{2,30}?)\\s+'+NUM+'\\s*(€|\\$|₴|£|zł|[a-zа-яіїєґ]+\\.?)$','i'));
      if(!m||!scsCurCode(m[3].replace(/\.$/,''))) return null;
      name=m[1]; amt=m[2]; cw=m[3];
    }
    if(/^\d/.test(name)||/\d/.test(name)&&name.length<4) return null;   // «5 за 10 хвилин» — не гроші
    cw=cw.replace(/\.$/,'');
    const code=cw?scsCurCode(cw):'';
    if(cw&&!code) return null;   // «4 години на проєкт»: слово після числа — не валюта
    const amount=Math.round(parseFloat(String(amt).replace(',','.'))*100)/100;
    const label=scsLabel(name);
    if(!(amount>0)||!label) return null;
    return {amount,label,cur:code};
  }
  const scsFmt=n=>{ const v=Math.round((+n||0)*100)/100; return v.toLocaleString('uk-UA',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2})+' '+curSym(); };
  const scsGuest=()=>!window.FLOW_NATIVE&&typeof window.sbSignInGoogle==='function'&&!(window.sbUser&&window.sbUser());

  /* Валюта першого запису. Лише коли Гаманець порожній (ні справжніх записів, ні грошей у конвертах) і людина ще не вибирала.
     true/'guest' — тепер головна = code ('guest': гість у вебі, вибір лише в localStorage без prefSet, бо хмарну валюту акаунта
     гість перебити не вправі); false — не можна (відмова); null — людина скасувала. */
  async function scsPickCur(code){
    try{
      if(!CUR_LIST[code]) return false;
      const guest=scsGuest();
      if(!guest&&curLocked()) return false;
      if((finOps||[]).some(o=>o&&!String(o.id||'').startsWith('start_'))||(envelopes||[]).some(e=>e&&envSaved(e)>0)) return false;
      if(scsLS('main_cur')) return false;   // валюту вже обрано свідомо
      const sy=CUR_LIST[code].s;
      const ok=await aiToolConfirm(scsT('Гаманець ще порожній. Вести його в '+sy+'?','The wallet is still empty. Keep it in '+sy+'?'),
        {title:scsT('💶 Валюта Гаманця','💶 Wallet currency'), okLabel:scsT('Так, у '+sy,'Yes, '+sy), cancelLabel:scsT('Скасувати','Cancel')});
      if(!ok) return null;
      if(guest){ scsLS('main_cur',code); return mainCur()===code?'guest':false; }
      setMainCur(code); return mainCur()===code;
    }catch(e){ console.error('scsPickCur',e); return false; }
  }
  /* Повертає null (не наше) або async-роботу → {text, ok?, scs?}. Нічого не пише сама: пише flowToolFinance після «Підтвердити». */
  function scsIntent(q){
    const p=scsParse(q); if(!p) return null;
    return async()=>{
      if((typeof window.sbDataTrusted==='function'&&!window.sbDataTrusted())||(window.storeKeyReady&&!window.storeKeyReady('fin_ops')))
        return {text:scsT('Гаманець ще звіряється з хмарою — нічого не записано. Спробуй за хвилину.','The wallet is still syncing — nothing was saved. Try again in a minute.')};
      let main=mainCur(), stamp='';
      if(p.cur&&p.cur!==main){
        const sy=curSym(main);
        const pick=await scsPickCur(p.cur);   // порожній Гаманець: питаємо один раз, чи вести його в цій валюті
        if(pick===null) return {text:scsT('Скасовано. Валюту Гаманця не змінено, нічого не записано.','Cancelled. The wallet currency is unchanged, nothing was saved.')};
        if(pick===false) return {text:scsT('Гаманець зараз веде облік у '+sy+', тож суму в іншій валюті не записую. Напиши її в '+sy+' — наприклад: «'+scsExample()+'». Нічого не записано.',
                          'The wallet is kept in '+sy+', so I do not save an amount in another currency. Write it in '+sy+' — for example: “'+scsExample()+'”. Nothing was saved.')};
        stamp=pick;   // 'guest' — вибір лише на пристрої: запис позначимо валютою явно
        main=mainCur();
      }
      const before=new Set((finOps||[]).map(o=>o&&o.id));
      const r=await flowToolFinance({action:'add_expense',amount:p.amount,label:p.label});   // картка «Кава · 4 €»; запис — лише після «Підтвердити»
      if(/^людина скасувала/.test(String(r))) return {text:scsT('Скасовано. Нічого не записано.','Cancelled. Nothing was saved.')};
      const op=(finOps||[]).find(o=>o&&!before.has(o.id)&&o.type==='out'&&Math.abs((+o.amount||0)-p.amount)<0.005);
      if(!op) return {text:scsT('Не вдалося записати. Нічого не змінено.','Could not save. Nothing was changed.')+(String(r).startsWith('⚠️')?' '+String(r).replace(/^⚠️\s*/,''):'')};
      /* Гостьовий вибір валюти живе лише на цьому пристрої (у хмару не пишемо). Після входу валюту акаунта поверне prefCatchup,
         тож запис несе свою валюту явно: у валюті акаунта він збігається, в іншій — стає окремим балансом, а не мовчки «4 ₴» */
      if(stamp==='guest'&&!op.cur){ op.cur=p.cur; try{ saveFinOps(); }catch(_){} }
      // «записано» лише коли запис справді лежить у сховищі, а не тільки в памʼяті
      let stored=false;
      try{ const g=await window.storage.get('fin_ops'); stored=!!(g&&g.value&&String(g.value).indexOf(String(op.id))>=0); }catch(_){ stored=false; }
      if(!stored) return {text:scsT('Запис не потрапив у сховище. Перевір Гаманець і спробуй ще раз.','The entry did not reach storage. Check the wallet and try again.')};
      return {ok:true, text:scsT('Витрату записано: '+op.label+' · '+scsFmt(op.amount),'Expense saved: '+op.label+' · '+scsFmt(op.amount)),
              scs:{wallet:1, sign:scsGuest()&&!scsLS(SCS_SIGN)?1:0}};
    };
  }
  window.scsIntent=scsIntent;
  // перша успішна дія: «перший запуск» закінчено; права панель з'являється одразу
  window.scsAfter=function(say){
    if(!say||!say.ok) return;
    scsMarkDone();
    try{ aiWdRender(); }catch(_){}
  };
  function scsMarkDone(){ scsLS(SCS_DONE,'1'); }

  /* ── кнопки під відповіддю ── */
  window.scsActionsHTML=function(s){
    if(!s) return '';
    let h='';
    if(s.wallet) h+=`<button type="button" class="scs-btn" data-scs-wallet="1">${esc(scsT('Показати в Гаманці','Show in Wallet'))}</button>`;
    if(s.sign&&scsGuest()&&!scsLS(SCS_SIGN)) h+=`<span class="scs-sign"><button type="button" class="scs-link" data-scs-signin="1">${esc(scsT('Увійти для синхронізації','Sign in to sync'))}</button><button type="button" class="scs-x" data-scs-hide-sign="1" aria-label="${esc(scsT('Не показувати','Dismiss'))}">✕</button></span>`;
    return h?`<div class="scs-acts">${h}</div>`:'';
  };

  /* ── «Сьогодні»: лише справжні дані ── */
  function scsToday(){
    let main=null, spent=0;
    try{
      const items=(typeof window.tdDayItems==='function'?window.tdDayItems():[]).filter(x=>x&&!x.done);
      const it=items.find(x=>x.live)||items[0]; if(it) main={t:it.t, time:it.time};
    }catch(_){}
    try{ spent=wlAgg(wlDayOps(ymdLocal())).out||0; }catch(_){}
    return {main, spent};
  }
  function scsRowsHTML(){
    const d=scsToday();
    const mainRow=d.main
      ?`<button type="button" class="scs-row" data-scs-plan="1"><small>${esc(scsT('Головна справа','Main task'))}</small><b>${d.main.time?esc(d.main.time)+' · ':''}${esc(d.main.t)}</b></button>`
      :`<div class="scs-row"><small>${esc(scsT('Головна справа','Main task'))}</small><b class="scs-none">${esc(scsT('Поки нема','None yet'))}</b><button type="button" class="scs-link" data-scs-start="plan">${esc(scsT('Спланувати день','Plan my day'))}</button></div>`;
    const spendRow=`<button type="button" class="scs-row" data-scs-wallet="1"><small>${esc(scsT('Витрати за день','Spent today'))}</small><b>${d.spent>0?esc(scsFmt(d.spent)):esc(scsT('Ще нічого','Nothing yet'))}</b></button>`;
    return mainRow+spendRow;
  }
  // права панель (ноутбук, AI Core на весь екран, модель нічого не показала) — рисує aiWdRender
  window.scsPaneOn=()=>scsDone()&&!document.getElementById('aiScr')?.classList.contains('scs-first');
  window.scsPaneHTML=function(){
    let dt=''; try{ dt=new Date().toLocaleDateString(scsT('uk-UA','en'),{day:'numeric',month:'long'}); }catch(_){}
    return `<div class="scs-today"><div class="scs-th"><b>${esc(scsT('Сьогодні','Today'))}</b><span>${esc(dt)}</span></div>${scsRowsHTML()}</div>`;
  };
  // телефон і вузьке вікно: згортний блок над розмовою, не поверх поля вводу
  let scsInOpen=false;
  window.scsInlineHTML=function(){
    if(!scsDone()) return '';
    const d=scsToday();
    return `<details class="scs-in"${scsInOpen?' open':''}><summary><b>${esc(scsT('Сьогодні','Today'))}</b><span>${d.spent>0?esc(scsFmt(d.spent)):''}</span></summary>${scsRowsHTML()}</details>`;
  };

  /* ── кліки: одна делегація на документ (картки й панель перемальовуються) ── */
  document.addEventListener('click',e=>{
    const t=e.target.closest&&e.target.closest('[data-scs-start],[data-scs-wallet],[data-scs-plan],[data-scs-signin],[data-scs-hide-sign]');
    if(!t) return;
    if(t.dataset.scsStart){ e.preventDefault(); scsStartDialog(t.dataset.scsStart); return; }
    if(t.dataset.scsWallet){ e.preventDefault(); try{ aiLeaveForSection(); goFinance(); }catch(err){ console.error('scs wallet',err); } return; }
    if(t.dataset.scsPlan){ e.preventDefault(); try{ aiLeaveForSection(); goPlanner(); }catch(err){ console.error('scs plan',err); } return; }
    if(t.dataset.scsSignin){ e.preventDefault(); try{ window.sbSignInGoogle(); }catch(err){ console.error('scs signin',err); } return; }
    if(t.dataset.scsHideSign){ e.preventDefault(); scsLS(SCS_SIGN,'1'); const w=t.closest('.scs-sign'); if(w) w.remove(); }
  });
  document.addEventListener('toggle',e=>{ if(e.target&&e.target.classList&&e.target.classList.contains('scs-in')) scsInOpen=e.target.open; },true);

  /* ── запуск ── */
  function scsDeepLink(){
    try{
      const s=location.search||'', h=location.hash||'';
      if(h&&h!=='#') return true;                                   // #… — вхід, прямий розділ
      if(/[?&](add|code|error|error_description|state|screen|go)=/.test(s)) return true;   // ?add= (Apple Pay), вхід, посилання
      if(window.top!==window.self) return true;                     // у чужій рамці нічого не відкриваємо
    }catch(_){ return true; }
    return false;
  }
  function scsAutoOpen(){
    if(scsLS('sc_start')==='home') return;                          // людина сама лишила Огляд
    if(scsLS('hometab_start')) return;                              // обрана вкладка Огляду «при запуску» — її вибір важливіший
    if(scsDeepLink()) return;
    if(document.getElementById('aiScr')) return;
    try{ aiChatSheet(); }catch(e){ console.error('scs open',e); }
  }
  function scsBoot(){
    scsAutoOpen();
    // дані прочитано → хто вже користувався, не проходить «перший запуск»; решта — привітання замість очікування
    let tries=0;
    const t=setInterval(()=>{
      tries++;
      if(scsTrusted()){
        clearInterval(t);
        if(!scsDone()&&scsHasData()) scsMarkDone();
        try{ if(document.getElementById('aiScr')) aiRenderBody(); }catch(_){}
      }else if(tries>60){ clearInterval(t); scsGaveUp=true; try{ if(document.getElementById('aiScr')) aiRenderBody(); }catch(_){} }   // ~24 с; далі — без привітання, звичайний AI Core
    },400);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(scsBoot,0)); else setTimeout(scsBoot,0);
