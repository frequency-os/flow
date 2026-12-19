  /* ════════ «Сьогодні»: лінзи й острівець (оболонка, етап 3, 28.11.2026) ════════
     Задум — полотно «нова оболонка», прототип H2: один екран, три лінзи
       День (що робити зараз) · Баланс (як я живу) · Курс (куди я йду),
     і острівець, що з'являється лише коли є що показати.
     Правила:
       • Лише ЧИТАЄ — дані з Core.snapshot() (57-core.js), нічого не пише.
         Ручний вибір лінзи живе в пам'яті сесії, нового ключа сховища нема.
       • Хто обирає лінзу: людина → час доби (ранок — Курс, вечір — Баланс, день — День).
         Рядок «чому» під перемикачем завжди пояснює вибір.
       • Острівець: справа Планера почнеться за ≤30 хв або йде зараз. Інакше його нема.
       • Розділ Core ще не прочитано зі сховища (ready:false) — пишемо «звіряється»,
         а не нулі: «не знаю» ≠ «порожньо».
     28.11.2026 рішення Ярослава: лінзи живуть у ФЛОУ (порожній екран чату, 15-flow-spot.js
     ставить .td-flow-host), а Огляд з «Картою бажань» лишається як був. */
  (function(){
    let tdManual=null;                       // вибір людини в цій сесії: 'day' | 'res' | 'plan'
    let tdOpen=false;                        // у розмові Флоу: смужку розгорнуто (лише пам'ять сесії)
    const tdName=k=>i18n.t('lens.nm.'+k);   // «Мій день / Мій баланс / Мій курс» за мовою
    const TD_DAYS=['неділя','понеділок','вівторок','середа','четвер','пʼятниця','субота'];
    const TD_MON=['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];

    function tdNowH(){ const d=new Date(); return d.getHours()+d.getMinutes()/60; }
    function tdHM(h){ h=+h||0; const H=Math.floor(h), M=Math.round((h-H)*60); return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0'); }
    function tdAuto(){
      const h=new Date().getHours();
      if(h<9) return {lens:'plan', why:i18n.t('lens.whyMorning')};
      if(h>=21) return {lens:'res', why:i18n.t('lens.whyEvening')};
      return {lens:'day', why:i18n.t('lens.whyDay')};
    }
    function tdBlocks(){
      try{ return (typeof jnDayBlocks==='function' ? jnDayBlocks(ymdLocal()) : []).filter(b=>b&&String(b.t||'').trim()); }
      catch(_){ return []; }
    }
    /* острівець: найближча справа (≤30 хв) або та, що йде зараз */
    function tdIsland(blocks){
      const now=tdNowH();
      const cur=blocks.find(b=>!b.done && +b.h<=now && (+b.endH||+b.h+1)>now);
      if(cur) return {t:cur.t, right:i18n.t('lens.live',{t:tdHM(+cur.endH||+cur.h+1)}), live:true};
      const next=blocks.find(b=>!b.done && +b.h>now && (+b.h-now)*60<=30);
      if(next) return {t:next.t, right:i18n.t('lens.in',{n:Math.max(1,Math.round((+next.h-now)*60))}), live:false};
      return null;
    }
    function tdRing(r, pct, col){
      const C=2*Math.PI*r, d=Math.max(0,Math.min(1,pct||0))*C;
      return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--card-2)" stroke-width="11"/>`+
        `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${d.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/>`;
    }
    function tdPart(ok, html){ return ok ? html : '<span class="td-wait">'+i18n.t('lens.sync')+'</span>'; }

    function tdDay(s, blocks){
      const now=tdNowH();
      const open=blocks.filter(b=>!b.done && (+b.endH||+b.h+1)>now);
      const main=open[0];
      const back=open.slice(1,2);            // одна картка позаду — її підпис видно повністю
      // 16.12.2026: попереду нема блоків із часом, але є невиконана справа без часу — показуємо її, а не «День вільний»
      const items=main?[]:tdDayItems(), task=items.find(x=>!x.done&&!x.time);
      const stack=main
        ? back.map((b,i)=>`<div class="td-back td-back${back.length-i}"><span>${esc(tdHM(b.h))} · ${esc(b.t)}</span></div>`).join('')+
          `<div class="td-main"><span class="td-cap">${esc(i18n.t('lens.capMain',{t:tdHM(main.h)}))}</span><b class="td-big">${esc(main.t)}</b>`+
          `<button class="td-btn" data-td-go="planner">${i18n.t('lens.openPlanner')}</button></div>`
        : task
        ? `<div class="td-main"><span class="td-cap">${i18n.t('lens.capToday')}</span><b class="td-big">${esc(task.t)}</b>`+
          `<button class="td-btn" data-td-go="planner">${i18n.t('lens.openPlanner')}</button></div>`
        : `<div class="td-main td-free"><span class="td-cap">${i18n.t('lens.capToday')}</span><b class="td-big">${i18n.t('lens.free')}</b>`+
          `<button class="td-btn" data-td-go="planner">${i18n.t('lens.planDay')}</button></div>`;
      const list=task ? items.filter(x=>x!==task) : blocks.map(b=>({time:tdHM(b.h), t:b.t, done:b.done}));
      const rows=list.slice(0,5).map(x=>`<div class="td-row${x.done?' done':''}"><span class="td-time">${esc(x.time||'·')}</span><span class="td-rt">${esc(x.t)}</span></div>`).join('');
      return `<div class="td-stack${main&&back.length?' has-back':''}">${stack}</div>`+
        (rows?`<div class="td-list">${rows}</div>`:'');
    }
    function tdRes(s){
      const w=s.week||{}, d=s.day||{}, g=s.goals||{}, m=s.money||{}, di=s.diary||{};
      const gl=(g.list||[]), gs=gl.reduce((a,x)=>a+x.steps,0), gd=gl.reduce((a,x)=>a+x.done,0);
      const pw=w.blocks?w.done/w.blocks:0, pg=gs?gd/gs:0, pd=d.blocks?d.done/d.blocks:0;
      const net=m.month?m.month.net:0;
      const fm=v=>{ try{ return money(v, m.cur); }catch(_){ return String(Math.round(v)); } };
      return `<div class="td-rings"><svg viewBox="0 0 120 120" role="img" aria-label="${i18n.t('lens.ringAria',{w:Math.round(pw*100),g:Math.round(pg*100),d:Math.round(pd*100)})}">`+
        tdRing(52,pw,'var(--accent)')+tdRing(38,pg,'var(--hab)')+tdRing(24,pd,'var(--fin)')+`</svg>`+
        `<div class="td-legend">`+
          `<span><i style="background:var(--accent)"></i>${i18n.t('lens.week')} <b>${tdPart(w.ready,i18n.t('lens.xOfY',{a:w.done||0,b:w.blocks||0}))}</b></span>`+
          `<span><i style="background:var(--hab)"></i>${i18n.t('aic.goals')} <b>${tdPart(g.ready,gs?Math.round(pg*100)+' %':i18n.t('lens.noSteps'))}</b></span>`+
          `<span><i style="background:var(--fin)"></i>${i18n.t('lens.today')} <b>${tdPart(d.ready,i18n.t('lens.xOfY',{a:d.done||0,b:d.blocks||0}))}</b></span>`+
        `</div></div>`+
        `<div class="td-list">`+
          `<div class="td-row"><span class="td-rt">${i18n.t('lens.money')}</span><b class="${net<0?'neg':''}">${tdPart(m.ready, (net>0?'+':'')+fm(net))}</b></div>`+
          `<div class="td-row"><span class="td-rt">${i18n.t('nav.diary')}</span><b>${tdPart(di.ready, i18n.t(di.today?'lens.diaryYes':'lens.diaryNo'))}</b></div>`+
          `<div class="td-row"><span class="td-rt">${i18n.t('lens.streak')}</span><b>${tdPart(d.ready, i18n.t('lens.daysShort',{n:(d.streak&&d.streak.s!=null?d.streak.s:(+d.streak||0))}))}</b></div>`+
        `</div>`;
    }
    function tdPlan(s){
      const g=s.goals||{}, wd=(new Date().getDay()+6)%7;
      const goals=(g.list||[]).filter(x=>x.status!=='done').slice(0,3).map(x=>{
        const p=x.steps?Math.round(x.done/x.steps*100):0;
        return `<div class="td-goal"><span class="td-rt">${esc(x.name)}</span><span class="td-bar"><i style="width:${p}%"></i></span><b>${x.steps?p+' %':'—'}</b></div>`;
      }).join('');
      return `<div class="td-week"><div class="td-wl"><span>${i18n.t('lens.week')}</span><span>${i18n.fmtDate(new Date(),{weekday:'long'})}</span></div>`+
        `<div class="td-wbar"><i style="width:${((wd+1)/7*100).toFixed(1)}%"></i></div></div>`+
        `<div class="td-list">${g.ready? (goals||`<div class="td-row"><span class="td-rt">${i18n.t('lens.noGoals')}</span><button class="td-link" data-td-go="goals">${i18n.t('lens.add')}</button></div>`) : `<div class="td-row"><span class="td-wait">${i18n.t('lens.sync')}</span></div>`}</div>`+
        `<div class="td-doors"><button class="td-btn2" data-td-go="wishes">${i18n.t('nav.wishes')}</button><button class="td-btn2" data-td-go="diary">${i18n.t('nav.diary')}</button></div>`;
    }

    i18n.onChange(()=>{ try{ tdRender(); }catch(_){} });   // мову змінили — лінзу перемальовуємо
    function tdRender(target){
      const host=target||document.querySelector('.td-flow-host');
      if(!host||!window.Core||typeof window.Core.snapshot!=='function') return;
      host.classList.add('td-lens'); host.setAttribute('aria-label',i18n.t('lens.today'));
      let s={}; try{ s=window.Core.snapshot()||{}; }catch(_){ s={}; }
      const a=tdAuto(), lens=tdManual||a.lens;
      const why=tdManual ? i18n.t('lens.whyManual') : a.why;
      const blocks=tdBlocks(), isl=tdIsland(blocks);
      const d=new Date();
      const seg=(k,l)=>`<button data-td-lens="${k}" class="${lens===k?'on':''}" aria-pressed="${lens===k}">${l}</button>`;
      const body= lens==='res'?tdRes(s) : lens==='plan'?tdPlan(s) : tdDay(s, blocks);
      /* у розмові — компактна смужка: острівець + перемикач; тап по лінзі розгортає */
      const compact=host.classList.contains('td-compact') && !tdOpen;
      host.classList.toggle('is-open', host.classList.contains('td-compact') && tdOpen);
      if(compact){
        host.innerHTML=
          (isl?`<button class="td-island${isl.live?' live':''}" data-td-go="planner" aria-label="${esc(isl.t+', '+isl.right)}"><i></i><span class="td-it">${esc(isl.t)}</span><span class="td-ir">${esc(isl.right)}</span></button>`:'')+
          `<div class="td-seg" role="group" aria-label="${i18n.t('lens.segAriaOpen')}">${seg('day',i18n.t('lens.segDay'))}${seg('res',i18n.t('lens.segRes'))}${seg('plan',i18n.t('lens.segPlan'))}</div>`;
      } else host.innerHTML=
        (isl?`<button class="td-island${isl.live?' live':''}" data-td-go="planner" aria-label="${esc(isl.t+', '+isl.right)}"><i></i><span class="td-it">${esc(isl.t)}</span><span class="td-ir">${esc(isl.right)}</span></button>`:'')+
        `<div class="td-head"><span class="td-date">${i18n.fmtDate(d,{weekday:'long',day:'numeric',month:'long'})}</span><h2>${tdName(lens)}</h2></div>`+
        `<div class="td-seg" role="group" aria-label="${i18n.t('lens.segAria')}">${seg('day',i18n.t('lens.segDay'))}${seg('res',i18n.t('lens.segRes'))}${seg('plan',i18n.t('lens.segPlan'))}</div>`+
        `<p class="td-why">${esc(why)}</p>`+
        `<div class="td-body">${body}</div>`+
        (host.classList.contains('td-compact')?`<button class="td-fold" data-td-fold="1">${i18n.t('lens.fold')}</button>`:'');
      host.querySelectorAll('[data-td-lens]').forEach(b=>b.onclick=()=>{ tdManual=b.dataset.tdLens; if(host.classList.contains('td-compact')) tdOpen=true; try{ window.platform.haptic('light'); }catch(_){} tdRender(host); });
      host.querySelectorAll('[data-td-fold]').forEach(b=>b.onclick=()=>{ tdOpen=false; tdRender(host); });
      host.querySelectorAll('[data-td-go]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.tdGo;
        try{
          try{ if(typeof aiClose==='function') aiClose(); }catch(_){}   // зі Флоу — спершу закрити чат
          if(k==='planner'&&typeof goPlanner==='function') goPlanner();
          else if(k==='goals'&&typeof goGoals==='function') goGoals();
          else if(k==='wishes'&&window.goWishes) window.goWishes();
          else if(k==='diary'&&window.goDiary) window.goDiary();
        }catch(e){ console.error('td go '+k, e); }
      });
    }
    window.tdRender=tdRender;

    /* ── Фрази → лінзи й тема (етап 4, 28.11.2026) ──
       Правила ПЕРЕД ШІ: коротка команда («покажи мій день», «світла тема») виконується
       одразу й безкоштовно. Довше за 40 символів — це вже питання, його читає Флоу.
       Тема змінюється через Core.prefs — тим самим шляхом, що й кнопка в «Ще». */
    function tdIntent(raw){
      const q=String(raw||'').trim().toLowerCase().replace(/[!?.…]+$/,'');
      if(!q||q.length>40||q[0]==='/') return null;
      /* Картка папки стоїть ПЕРШОЮ: своя папка «Гроші», «Фінанси» чи «День» важить більше за загальну картку
         («покажи гроші» → папка, якщо така є; рецензія 05.12.2026). */
      /* «що в Ремонті», «покажи папку Ремонт» → картка папки в чаті (K1 з полотна, 29.11.2026).
         Лише показ: читає дошку папки тут, на пристрої; нічого не шле в ШІ й нічого не пише. */
      const fm=q.match(/^(?:що\s+(?:в|у)|покажи(?:\s+папку)?|відкрий\s+папку)\s+(?:папці\s+)?«?(.+?)»?$/);
      if(fm){
        const key=tdFolderFind(fm[1]);
        if(key) return {reply:i18n.t('lens.here',{name:String(folders[key].name||'')}), fcard:key};
      }
      /* «мій день», «що в мене сьогодні», «план на сьогодні», «що далі» → картка дня просто у відповіді
         (05.12.2026). Раніше це відкривало лінзу «День» нагорі, а в довгій розмові верх далеко. */
      /* 13.12.2026 (пакет 4 «віджети в AI Core»): картку дня миттєво показує лише ПРОХАННЯ показати («покажи мій день», «мій день»).
         Просте питання («що в мене сьогодні?», «що далі?», «який план на сьогодні?») — це розмова: відповідає AI Core текстом,
         а картку сам додає інструментом show, коли вона справді допомагає (рішення Ярослава: «просто питає — просто розкажи»). */
      if(/^(покажи|відкрий)\s+(мій\s+)?(день|сьогодні)$|^мій день$|^(show my day|my day)$/.test(q))
        return {reply: tdEn()?'Here is your day.':'Ось твій день.', dcard:1};
      if(/^(покажи|відкрий)\s+план\s+(на\s+)?(сьогодні|дня|день)$|^show (today'?s plan|plan for today)$/.test(q) && tdDayItems().length)
        return {reply: tdEn()?'Here is your day.':'Ось твій день.', dcard:1};
      /* «що по грошах», «скільки грошей», «мій гаманець», «скільки витрачено» → картка гаманця (05.12.2026).
         «Баланс» лишається за лінзою (там баланс життя, а не рахунку). */
      if(/^(що|як)(\s+там)?\s+(по|з|із)\s+(грошах|грошима|фінансах|фінансами|гаманцю|гаманцем)$|^скільки(\s+(в|у)\s+мене)?\s+(грошей|коштів)$|^скільки\s+(я\s+)?витра(тив|тила|тили|чено|т)(\s+(за|цього)\s+(місяць|місяця))?$|^((покажи|відкрий)\s+)?(мій\s+)?(гаманець|гроші|фінанси)$|^(витрати|доходи)(\s+за\s+місяць)?$|^(wallet|my wallet|my money|how much money( do i have)?)$/.test(q))
        return {reply: tdEn()?'Here is your wallet.':'Ось твій гаманець.', wcard:1};
      let lens=null;
      if(/^((покажи|відкрий)\s+)?(мої\s+)?(результати|підсумки|баланс)$|^мій баланс$/.test(q)) lens='res';
      else if(/^((покажи|відкрий)\s+)?(мої\s+)?(плани|цілі|курс)$|^мій курс$/.test(q)) lens='plan';
      if(lens){
        tdManual=lens; tdOpen=true; tdSoon();
        return {reply:i18n.t('lens.opened',{name:tdName(lens)}), top:1};   // top — чат прокрутити до лінзи (15-flow-spot.js)
      }
      /* «що по цілях», «як мої цілі», «прогрес» → картка цілей у чаті (новий вигляд, 05.12.2026).
         Як і картка папки: лише показ. Читає Core.snapshot() тут, на пристрої; у ШІ нічого не йде
         і нічого не пишеться. «Покажи цілі» / «мої цілі» лишаються за лінзою «Курс» (правило вище). */
      if(/^(що|як)(\s+там)?(\s+(по|з|із))?(\s+мо(їх|їм|їми|ї))?\s+ціл(і|ях|ям|ями|ей)$|^прогрес(\s+(по\s+)?ціл(ей|ях|ям))?$|^(how are my goals|goals? progress)$/.test(q))
        return {reply: tdEn()?'Here are your goals.':'Ось твої цілі.', gcard:1};
      const th=q.match(/^((зроби|увімкни|постав)\s+)?(світл|темн)\S*\s+тем\S*$/);
      if(th && window.Core && window.Core.prefs){
        const want=th[3]==='світл'?'light':'dark';
        const r=window.Core.prefs.set('theme', want);
        return {reply: r&&r.ok ? i18n.t(want==='light'?'lens.themeLight':'lens.themeDark') : i18n.t('lens.themeFail')};
      }
      return null;
    }
    window.tdIntent=tdIntent;

    /* ── Картка папки в чаті Флоу (K1) ── */
    function tdFolderFind(raw){
      if(typeof folders!=='object'||!folders) return null;
      const n=v=>String(v||'').trim().toLowerCase().normalize('NFC');
      const want=n(raw);
      const ok=k=>k!=='fin'&&k!=='work'&&folders[k]&&!folders[k].deleted&&(typeof folderVisible!=='function'||folderVisible(k));
      const keys=Object.keys(folders).filter(ok);
      // точна назва, потім «Ремонті» → «Ремонт» (відмінок: збіг перших літер)
      return keys.find(k=>n(folders[k].name)===want)
        || keys.find(k=>{ const f=n(folders[k].name); return f.length>=4 && want.startsWith(f.slice(0,Math.max(4,f.length-1))); })
        || null;
    }
    function tdFolderCardHTML(key){
      const f=(typeof folders==='object'&&folders)?folders[key]:null;
      if(!f) return '';
      let rows=[];
      try{ rows=(typeof aiFolderDocRows==='function'&&typeof boards==='object')?aiFolderDocRows(boards[key],Infinity,true):[]; }catch(_){ rows=[]; }
      const total=rows.length, done=rows.filter(r=>r.done).length, pct=total?Math.round(done/total*100):0;
      const open=rows.filter(r=>!r.done).slice(0,4);
      const col=/^#[0-9a-f]{3,8}$/i.test(String(f.color||''))?f.color:'var(--accent)';
      return `<div class="td-fcard" style="--fc:${col}">`+
        `<div class="td-fc-head"><b>${esc(String(f.emoji||''))} ${esc(String(f.name||'Папка'))}</b><span>${total?done+' з '+total+' · '+pct+'%':'справ ще нема'}</span></div>`+
        `<div class="td-fc-bar"><i style="width:${pct}%"></i></div>`+
        (open.length?`<div class="td-fc-list">${open.map(r=>`<div class="td-fc-row"><span class="td-fc-dot"></span><span>${esc(r.text.length>80?r.text.slice(0,79)+'…':r.text)}</span></div>`).join('')}</div>`
          :(total?'<div class="td-fc-empty">Усе зроблено ✓</div>':''))+
        `<button class="td-fc-open" data-td-folder="${esc(key)}">Відкрити папку</button></div>`;
    }
    window.tdFolderCardHTML=tdFolderCardHTML;
    window.tdFolderFind=tdFolderFind;   // для інструмента show (12-ai-agent.js): знайти папку за назвою

    /* ── Картка цілей у чаті (новий вигляд, 05.12.2026) ──
       Дані — з Core.snapshot().goals (57-core.js): ті самі цифри, що бачать інші екрани.
       Розділ ще не прочитано зі сховища → «звіряється», а не нулі («не знаю» ≠ «порожньо»).
       Головна ціль року — першою; показуємо до пʼяти, решту — рядком «і ще N». */
    function tdEn(){ try{ return (window.flowLang&&window.flowLang())==='en'; }catch(_){ return false; } }
    function tdGoalsCardHTML(){
      const en=tdEn();
      let g=null; try{ g=(window.Core.snapshot()||{}).goals||null; }catch(_){ g=null; }
      if(!g||!g.ready) return `<div class="td-fcard td-gcard"><div class="td-fc-empty">${en?'Goals are still syncing — try again in a minute.':'Цілі ще звіряються — спробуй за хвилину.'}</div></div>`;
      const all=(g.list||[]).slice().sort((a,b)=>(b.role==='main'?1:0)-(a.role==='main'?1:0));
      const list=all.slice(0,5), more=all.length-list.length;
      const pctOf=x=>Math.max(0,Math.min(100,Math.round(+x.pct||0)));
      const rows=list.map(x=>`<div class="td-gc-row"><span class="td-gc-e" aria-hidden="true">${esc(typeof safeEmoji==='function'?safeEmoji(x.emoji,'🎯'):'🎯')}</span>`+
        `<div class="td-gc-m"><div class="td-gc-t"><b>${esc(String(x.name||''))}</b><span>${pctOf(x)}%</span></div>`+
        `<div class="td-gc-bar"><i style="width:${pctOf(x)}%"></i></div></div></div>`).join('');
      return `<div class="td-fcard td-gcard">`+
        `<div class="td-fc-head"><b>${en?'My goals':'Мої цілі'}</b><span>${all.length?(en?'Active: ':'Активних: ')+all.length:''}</span></div>`+
        (all.length
          ? `<div class="td-gc-list">${rows}</div>`+(more>0?`<div class="td-gc-more">${en?'and '+more+' more':'і ще '+more}</div>`:'')
          : `<div class="td-fc-empty">${en?'No goals yet. Start with one.':'Цілей ще нема. Почни з однієї.'}</div>`)+
        `<button class="td-fc-open" data-td-goals="1">${all.length?(en?'Open goals':'Відкрити цілі'):(en?'Create a goal':'Створити ціль')}</button></div>`;
    }
    window.tdGoalsCardHTML=tdGoalsCardHTML;

    /* ── Картка дня й картка гаманця в чаті (новий вигляд, 05.12.2026) ──
       Той самий спосіб, що картка цілей: правило перед ШІ, лише показ, усе рахується тут, на пристрої —
       у ШІ не йде нічого й нічого не пишеться. Картка живе в памʼяті сесії (aiMsgSer її не зберігає).
       День: блоки Планера на сьогодні (jnDayBlocks — як лінза «День») + справи без часу за правилом
       Плану (pnTaskOn, 65-plan.js). Спершу те, що попереду, потім зроблене; до пʼяти рядків.
       Гаманець: Core.snapshot().money — ті самі суми, що на екрані Гаманця (wlAgg / walletBalance). */
    function tdWaitCard(cls,uk,en){ return `<div class="td-fcard ${cls}"><div class="td-fc-empty">${tdEn()?en:uk}</div></div>`; }
    // усе, що в людини на сьогодні: блоки за часом, далі справи без часу (лише читання)
    function tdDayItems(){
      const now=tdNowH(), ds=ymdLocal();
      const blocks=tdBlocks().slice().sort((a,b)=>(+a.h||0)-(+b.h||0));
      let tasks=[]; try{ tasks=(typeof pnTaskOn==='function'?(plData().tasks||[]):[]).filter(t=>t&&String(t.t||'').trim()&&pnTaskOn(t,ds)).sort((a,b)=>(b.star?1:0)-(a.star?1:0)); }catch(_){ tasks=[]; }   // ☆ першою — як «Зараз» у Планері
      // id і ds — щоб галочку в картці можна було поставити через ядро (plan.done); без них рядок лише читається
      return blocks.map(b=>({id:b.id!=null?String(b.id):'', ds, time:tdHM(b.h), h:+b.h||0, endH:+b.endH||(+b.h||0)+1, t:String(b.t||''), done:!!b.done, live:!b.done&&+b.h<=now&&(+b.endH||+b.h+1)>now}))
        .concat(tasks.map(t=>({id:t.id!=null?String(t.id):'', ds:(typeof pnTaskDate==='function'&&pnTaskDate(t))||ds, time:'', t:String(t.t||''), done:!!t.done, live:false})));
    }
    /* Дії в картці дня (13.12.2026): конфлікт і «⋯» — усе через ядро (plan.edit / plan.to_inbox) зі «Повернути».
       Конфлікт — два невиконані блоки з часом, що перетинаються; вільне місце бере plFreeSlots із Планера (та сама логіка, що в шторці «Цей час зайнято»). */
    const TD_ICO={
      warn:'<svg class="td-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18z"/><path d="M12 10v4.5M12 17.2v.1"/></svg>',
      more:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>'
    };
    function tdDayConflict(items){
      try{
        if(typeof plFreeSlots!=='function') return null;
        const L=items.filter(x=>x.id&&x.time&&!x.done).sort((a,b)=>a.h-b.h);
        for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){
          const a=L[i], b=L[j];
          if(!(a.h<b.endH&&b.h<a.endH)) continue;
          const sl=plFreeSlots(b.ds,b.endH-b.h,b.h,{self:b.id,n:1})[0];
          if(!sl||sl.ds!==b.ds) return null;
          return {a, b, h:sl.h, endH:sl.endH};
        }
      }catch(err){ console.error('tdDayConflict',err); }
      return null;
    }
    function tdDayCardHTML(){
      const en=tdEn();
      let d=null; try{ d=(window.Core.snapshot()||{}).day||null; }catch(_){ d=null; }
      if(!d||!d.ready) return tdWaitCard('td-dcard','План ще звіряється — спробуй за хвилину.','The plan is still syncing — try again in a minute.');
      const items=tdDayItems();
      const total=items.length, done=items.filter(x=>x.done).length, pct=total?Math.round(done/total*100):0;
      const show=items.filter(x=>!x.done).concat(items.filter(x=>x.done)).slice(0,5), more=total-show.length;
      const cut=s=>s.length>80?s.slice(0,79)+'…':s;
      const rows=show.map(x=>`<div class="td-fc-row${x.done?' done':''}">`+
        (x.id?`<button type="button" class="td-fc-dot td-fc-tick" data-td-tick="1" data-id="${esc(x.id)}" data-ds="${esc(x.ds)}" data-done="${x.done?1:0}" aria-pressed="${x.done}" aria-label="${esc((x.done?(en?'Uncheck: ':'Зняти відмітку: '):(en?'Done: ':'Виконано: '))+x.t)}"></button>`:`<span class="td-fc-dot"></span>`)+
        `<span class="td-dc-time">${x.time?esc(x.time):'·'}</span><span class="td-dc-t">${esc(cut(x.t))}</span>`+
        (x.live?`<span class="td-dc-now">${en?'now':'зараз'}</span>`:'')+
        (x.id&&!x.done?`<button type="button" class="td-fc-more" data-td-more="1" aria-expanded="false" aria-label="${en?'Actions: ':'Дії: '}${esc(cut(x.t))}">${TD_ICO.more}</button>`:'')+`</div>`+
        (x.id&&!x.done?`<div class="td-fc-acts" role="group" data-id="${esc(x.id)}" data-ds="${esc(x.ds)}" data-h="${x.time?x.h:''}" data-endh="${x.time?x.endH:''}">`+
          (x.time&&x.endH+1<=24?`<button type="button" data-td-act="later">${en?'1 h later':'На годину пізніше'}</button>`:'')+
          `<button type="button" data-td-act="tomorrow">${en?'To tomorrow':'На завтра'}</button>`+
          (x.time?`<button type="button" data-td-act="drop">${en?'Take off the day':'Прибрати з дня'}</button>`:'')+`</div>`:'')).join('');
      const cf=tdDayConflict(items);
      const warn=cf?`<div class="td-fc-warn">${TD_ICO.warn}<span>«${esc(cut(cf.b.t))}» ${en?'overlaps':'накладається на'} «${esc(cut(cf.a.t))}»</span>`+
        `<button type="button" data-td-fix="1" data-id="${esc(cf.b.id)}" data-ds="${esc(cf.b.ds)}" data-h="${cf.h}" data-endh="${cf.endH}">${en?'Move to ':'Перенести на '}${tdHM(cf.h)}</button></div>`:'';
      const dt=new Date();
      return `<div class="td-fcard td-dcard">`+
        `<div class="td-fc-head"><b>${en?'Today':'Сьогодні'}</b><span>${total?(en?done+' of '+total:done+' з '+total)+' · '+pct+'%':esc(en?dt.toLocaleDateString('en',{weekday:'long'}):TD_DAYS[dt.getDay()])}</span></div>`+
        `<div class="td-fc-bar"><i style="width:${pct}%"></i></div>`+warn+
        (total
          ? `<div class="td-fc-list">${rows}</div>`+(more>0?`<div class="td-gc-more">${en?'and '+more+' more':'і ще '+more}</div>`:'')
          : `<div class="td-fc-empty">${en?'The day is free.':'День вільний.'}</div>`)+
        `<button class="td-fc-open" data-td-open="planner">${total?(en?'Open Planner':'Відкрити Планер'):(en?'Plan the day':'Спланувати день')}</button></div>`;
    }
    window.tdDayCardHTML=tdDayCardHTML;
    window.tdDayItems=tdDayItems;   // для «Сьогодні» на старті (82-start-core.js): та сама вибірка справ дня, що й у картці

    function tdWalletCardHTML(){
      const en=tdEn();
      let m=null; try{ m=(window.Core.snapshot()||{}).money||null; }catch(_){ m=null; }
      if(!m||!m.ready) return tdWaitCard('td-wcard','Гаманець ще звіряється — спробуй за хвилину.','The wallet is still syncing — try again in a minute.');
      const fm=v=>{ try{ return money(v, m.cur); }catch(_){ return String(Math.round(+v||0)); } };
      const mo=m.month||{}, inc=+mo.inc||0, out=+mo.out||0, net=+mo.net||0, db=m.debts||{};
      let mon=''; try{ mon=new Date().toLocaleDateString(en?'en':'uk-UA',{month:'long'}); }catch(_){ mon=''; }
      const row=(l,v,neg)=>`<div class="td-fc-row td-wc-row"><span>${l}</span><b${neg?' class="neg"':''}>${esc(v)}</b></div>`;
      return `<div class="td-fcard td-wcard">`+
        `<div class="td-fc-head"><b>${en?'Wallet':'Гаманець'}</b><span>${esc(mon)}</span></div>`+
        `<div class="td-wc-big${(+m.balance||0)<0?' neg':''}">${esc(fm(m.balance))}</div>`+
        `<div class="td-wc-cap">${en?'in the wallet now':'у Гаманці зараз'}</div>`+
        `<div class="td-fc-list">`+
          row(en?'Income this month':'Дохід за місяць', (inc>0?'+':'')+fm(inc))+
          row(en?'Spent this month':'Витрати за місяць', fm(-out))+
          row(en?'Difference':'Різниця', (net>0?'+':'')+fm(net), net<0)+
          (+db.owe>0?row(en?'You owe':'Твої борги', fm(-db.owe), true):'')+
          (+db.owed>0?row(en?'Owed to you':'Тобі винні', '+'+fm(db.owed)):'')+
        `</div>`+
        `<button class="td-fc-open" data-td-open="wallet">${en?'Open Wallet':'Відкрити Гаманець'}</button></div>`;
    }
    window.tdWalletCardHTML=tdWalletCardHTML;

    /* ── Картка «Шлях» (пакет 2 «віджети в AI Core», 13.12.2026) ──
       Шість кроків продукту: Мрія → Перешкода → Крок на сьогодні → Звірка ввечері → Корекція щотижня → Прогрес.
       ЛИШЕ ЗІ СПРАВЖНІХ СИГНАЛІВ: «✓» стоїть, коли дані це підтверджують; крок без сигналу лишається порожнім,
       а не вигаданим. Кільце — прогрес головної цілі (кроки), а не «день N з 90»: дати старту цілі в даних нема.
       Лише читання: Core.snapshot() + мрії (woop.obs) тут, на пристрої; у ШІ нічого не йде, нічого не пишеться. */
    const TD_PATH_NAMES=[['Мрія','Dream'],['Перешкода','Obstacle'],['Крок на сьогодні','Step for today'],['Звірка ввечері','Evening check'],['Корекція щотижня','Weekly tune-up'],['Прогрес','Progress']];
    function tdPathState(){
      let s={}; try{ s=window.Core.snapshot()||{}; }catch(_){ s={}; }
      const g=s.goals||{}, d=s.day||{}, di=s.diary||{}, w=s.week||{};
      const list=g.list||[], main=list.find(x=>x.role==='main')||list[0]||null;
      let wl=[]; try{ wl=Array.isArray(wishes)?wishes:[]; }catch(_){ wl=[]; }
      const hasObs=wl.some(x=>x&&x.woop&&typeof x.woop==='object'&&String(x.woop.obs||'').trim());
      const pct=main?Math.max(0,Math.min(100,Math.round(+main.pct||0))):0;
      return {ready:!!g.ready, main, pct, steps:[
        {ok:wl.length>0||list.length>0, note:''},
        {ok:hasObs, note:''},
        {ok:d.blocks>0&&d.done>=d.blocks, note:d.blocks>0?d.done+'/'+d.blocks:''},
        {ok:!!di.today, note:''},
        {ok:false, note:w.blocks>0?w.done+'/'+w.blocks:''},   // сигналу «корекцію зроблено» в даних нема — лише лічильник тижня
        {ok:pct>=100, note:main?pct+'%':''}
      ]};
    }
    function tdPathCardHTML(){
      const en=tdEn(), st=tdPathState();
      if(!st.ready) return tdWaitCard('td-pcard','Шлях ще звіряється — спробуй за хвилину.','The path is still syncing — try again in a minute.');
      // «зараз» — перший із чотирьох щоденних кроків, що ще не зроблений
      const cur=st.steps.slice(0,4).findIndex(x=>!x.ok);
      const R=30, C=2*Math.PI*R, off=C*(1-st.pct/100);
      const ring=`<svg class="td-pc-ring" width="76" height="76" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="${R}" fill="none" stroke-width="7" class="td-pc-trk"/>`+
        `<circle cx="38" cy="38" r="${R}" fill="none" stroke-width="7" stroke-linecap="round" class="td-pc-arc" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 38 38)"/>`+
        `<text x="38" y="43" text-anchor="middle" class="td-pc-pct">${st.pct}%</text></svg>`;
      const rows=TD_PATH_NAMES.map((n,i)=>{
        const x=st.steps[i], cls=x.ok?'ok':(i===cur?'cur':'');
        return `<div class="td-pc-st ${cls}"><span class="td-pc-dot">${x.ok?'✓':(i+1)}</span><span class="td-pc-n">${esc(n[en?1:0])}</span>`+
          (x.note?`<span class="td-pc-note">${esc(x.note)}</span>`:'')+`</div>`;
      }).join('');
      const m=st.main;
      return `<div class="td-fcard td-pcard">`+
        `<div class="td-fc-head"><b>${en?'Path':'Шлях'}</b><span>${m?esc(String(m.name||'')).slice(0,40):''}</span></div>`+
        `<div class="td-pc-top">${ring}<div class="td-pc-info"><b>${m?(en?'Main goal':'Головна ціль'):(en?'No goal yet':'Цілі ще нема')}</b>`+
          `<span>${m?(m.steps?(en?m.done+' of '+m.steps+' steps':m.done+' з '+m.steps+' кроків'):(en?'no steps yet':'кроків ще нема')):(en?'Start with one dream':'Почни з однієї мрії')}</span></div></div>`+
        `<div class="td-pc-steps">${rows}</div>`+
        `<button class="td-fc-open" data-td-goals="1">${en?'Open goals':'Відкрити цілі'}</button></div>`;
    }
    window.tdPathCardHTML=tdPathCardHTML;
    document.addEventListener('click',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('[data-td-open]'); if(!b) return;
      const k=b.getAttribute('data-td-open');
      try{
        tdLeaveAI();
        if(k==='planner'&&typeof goPlanner==='function') goPlanner();
        else if(k==='wallet'&&typeof goFinance==='function') goFinance();
      }catch(err){ console.error('td open '+k,err); }
    });
    document.addEventListener('click',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('[data-td-goals]'); if(!b) return;
      try{ tdLeaveAI(); if(typeof goGoals==='function') goGoals(); }catch(err){ console.error('td goals',err); }
    });
    /* Галочка в картці дня (пакет 4): та сама дія ядра plan.done, що в «Зараз» і в Планері, зі «Скасувати».
       Ядро саме відмовить зрозумілим тостом, якщо блок старий чи записує дохід — тоді людина відмічає його в Планері. */
    document.addEventListener('click',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('[data-td-tick]'); if(!b||b.disabled) return;
      e.preventDefault(); b.disabled=true;
      const done=b.getAttribute('data-done')!=='1';
      Promise.resolve(window.Core.run('plan.done',{ds:b.getAttribute('data-ds'), blockId:b.getAttribute('data-id'), done}))
        .catch(err=>{ console.error('td tick',err); }).then(()=>{ b.disabled=false; });
    });
    document.addEventListener('click',e=>{
      const m=e.target&&e.target.closest&&e.target.closest('[data-td-more]');
      if(m){ e.preventDefault(); const row=m.closest('.td-fc-row'), open=!row.classList.contains('open');
        row.classList.toggle('open',open); m.setAttribute('aria-expanded',open?'true':'false'); return; }
      const f=e.target&&e.target.closest&&e.target.closest('[data-td-fix]');
      const a=e.target&&e.target.closest&&e.target.closest('[data-td-act]');
      const b=f||a; if(!b||b.disabled) return;
      e.preventDefault();
      const box=f?b:b.closest('.td-fc-acts'); if(!box) return;
      const ds=box.getAttribute('data-ds'), id=box.getAttribute('data-id'), h=parseFloat(box.getAttribute('data-h')), eh=parseFloat(box.getAttribute('data-endh'));
      let run=null;
      if(f) run=window.Core.run('plan.edit',{ds, blockId:id, h:parseFloat(f.getAttribute('data-h')), endH:parseFloat(f.getAttribute('data-endh'))});
      else{
        const k=a.getAttribute('data-td-act');
        if(k==='later'&&isFinite(h)&&isFinite(eh)) run=window.Core.run('plan.edit',{ds, blockId:id, h:h+1, endH:eh+1});
        else if(k==='tomorrow') run=window.Core.run('plan.edit',{ds, blockId:id, toDs:(typeof plNextDs==='function'?plNextDs(ds):ds)});
        else if(k==='drop') run=window.Core.run('plan.to_inbox',{ds, blockId:id});
      }
      if(!run) return; b.disabled=true;
      Promise.resolve(run).catch(err=>{ console.error('td act',err); }).then(()=>{ b.disabled=false; });
    });
    document.addEventListener('click',e=>{
      const b=e.target&&e.target.closest&&e.target.closest('[data-td-folder]'); if(!b) return;
      const k=b.getAttribute('data-td-folder');
      try{ tdLeaveAI(); if(typeof goFolder==='function'&&folders&&folders[k]) goFolder(k); }catch(err){ console.error('td folder',err); }
    });
    // вихід з розмови в розділ: на ноутбуці AI Core лишається поруч (15-flow-spot.js), на телефоні вікно закривається
    function tdLeaveAI(){
      if(typeof aiLeaveForSection==='function') aiLeaveForSection();
      else if(typeof aiClose==='function') aiClose();
    }
    /* Коли перемальовувати: старт, синк зі сховищем, дія через Core.run, повернення
       на вкладку і раз на хвилину (острівець рахує хвилини). */
    function tdSoon(){ clearTimeout(tdSoon.t); tdSoon.t=setTimeout(()=>{ try{ tdRender(); }catch(e){ console.error('tdRender',e); } },60); }
    document.addEventListener('flowsync', tdSoon);
    document.addEventListener('flowcorechange', tdSoon);
    document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) tdSoon(); });
    setInterval(()=>{ if(document.querySelector('.td-flow-host')&&!document.hidden) tdSoon(); }, 60000);
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tdSoon); else tdSoon();
  })();
