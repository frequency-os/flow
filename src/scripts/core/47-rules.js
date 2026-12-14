  /* ════════ Правила гри (47-rules.js, 09.10.2026) ════════
     Готові звʼязки «коли → тоді» між Журналом, папками, Гаманцем і призами. Кожне правило вмикається
     й має число (n). Налаштування — goalsData.hero.rules[id]={on,n} (пишуться лише з «Книги правил»).
     Лічильник — hero.ruleStats[id]={n,sum}, журнал дисципліни — hero.ruleLog=[{ds,id,ok}] (до 300).
     Гроші правила лише ПРОПОНУЮТЬ (картка «Відкласти? / Не зараз»), записують — після тапу людини.
     Автоматично діє лише «Трекер сам» (✓ у трекері папки місії) — це наслідок «Зроблено», знімається разом із ним. */

  const RL=[
    {id:'trk',    grp:'Справи й місії', em:'✅', t:'rl.trk.t',          flow:['rl.trk.f0','rl.trk.f1'], on:true},
    {id:'easy',   grp:'Справи й місії', em:'🪶', t:'rl.easy.t',         flow:['rl.easy.f0','rl.easy.f1'], on:true, n:3, unit:'днів', min:1, max:30},
    {id:'streak', grp:'Справи й місії', em:'🔥', t:'rl.streak.t',               flow:['rl.streak.f0','rl.streak.f1'], on:true, n:7, unit:'днів', min:2, max:60},
    {id:'jar',    grp:'Гроші',          em:'🏆', t:'rl.jar.t',          flow:['rl.jar.f0','rl.jar.f1'], on:true, n:10, unit:'%', min:1, max:100},
    {id:'salary', grp:'Гроші',          em:'💼', t:'rl.salary.t',flow:['rl.salary.f0','rl.salary.f1'], on:true, n:10000, unit:'cur', min:100, max:10000000},
    {id:'budget', grp:'Гроші',          em:'⚠️', t:'rl.budget.t',         flow:['rl.budget.f0','rl.budget.f1'], on:true},
    {id:'quest',  grp:'Гроші',          em:'💰', t:'rl.quest.t',         flow:['rl.quest.f0','rl.quest.f1'], on:true},
  ];
  function rlDef(id){ return RL.find(r=>r.id===id)||null; }
  function rlCfg(id){ const d=rlDef(id)||{}, h=jnHero(), c=(h.rules&&typeof h.rules==='object'&&h.rules[id])||{};
    return {on:typeof c.on==='boolean'?c.on:!!d.on, n:(typeof c.n==='number'&&isFinite(c.n))?c.n:d.n}; }
  function rlOn(id){ return rlCfg(id).on; }
  function rlN(id){ return rlCfg(id).n; }
  function rlUnit(r,n){ return r.unit==='днів'?i18n.tp('rl.uDays',n):r.unit==='разів'?i18n.tp('rl.uTimes',n):(r.unit||''); }
  const rlT=r=>i18n.t(r.t);   // назва правила за мовою
  function rlFlow(r){ const n=rlN(r.id); return r.flow.map(k=>i18n.t(k,{n:(r.unit==='cur'?money(n):String(n)),d:rlUnit(r,n)})); }
  // лічильник і журнал — лише разом із дією людини (прийняла / відхилила / зробила)
  function rlMark(id,ok,sum){
    const h=jnHero();
    if(!h.ruleStats||typeof h.ruleStats!=='object'||Array.isArray(h.ruleStats)) h.ruleStats={};
    let st=h.ruleStats[id]; if(!st||typeof st!=='object'||Array.isArray(st)) st={n:0,sum:0}; if(ok){ st.n=(+st.n||0)+1; if(sum) st.sum=(+st.sum||0)+Math.round(sum); } else st.miss=(+st.miss||0)+1; h.ruleStats[id]=st;
    if(!Array.isArray(h.ruleLog)) h.ruleLog=[];
    h.ruleLog.push({ds:ymdLocal(), id, ok:!!ok}); if(h.ruleLog.length>300) h.ruleLog=h.ruleLog.slice(-300);
  }
  function rlDiscipline(){
    const h=jnHero(), log=Array.isArray(h.ruleLog)?h.ruleLog:[], from=dyAddDays(ymdLocal(),-6);
    const w=log.filter(x=>x&&typeof x.ds==='string'&&x.ds>=from); return {ok:w.filter(x=>x.ok).length, all:w.length};
  }

  // ── картка-пропозиція внизу екрана (одна за раз) ──
  function rlOffer(em,title,text,yes,no,onYes,onNo){
    const old=document.querySelector('.rl-offer'); if(old) old.remove();
    const el=document.createElement('div'); el.className='rl-offer'; el.setAttribute('role','dialog');
    el.innerHTML=`<div class="rl-offer-h"><span>${safeEmoji(em,'✨')}</span><b>${i18n.t('rl.rule',{t:esc(title)})}</b><button data-rlx aria-label="${i18n.t('ms.close')}">✕</button></div><p>${esc(text)}</p>
      <div class="rl-offer-b"><button class="y" data-rly>${esc(yes)}</button><button data-rln>${esc(no)}</button></div>`;
    document.body.appendChild(el);
    const close=()=>el.remove();
    el.querySelector('[data-rly]').onclick=()=>{ close(); onYes(); };
    el.querySelector('[data-rln]').onclick=()=>{ close(); if(onNo) onNo(); };
    el.querySelector('[data-rlx]').onclick=()=>{ close(); if(onNo) onNo(); };
  }

  // ── 1) «Трекер сам» + 2) «Серія»: після «Зроблено» / зняття (хук у plCompleteBlock) ──
  function rlOnBlockDone(b,ds,done){
    const gid=b&&b.link&&b.link.goalId; const g=gid?(goalsData.goals||[]).find(x=>String(x.id||x.name)===String(gid)):null;
    // board пишеться цілком (усі папки) — лише коли сховище довірене, інакше стара копія перетре правки з інших пристроїв
    const trusted=!(window.sbDataTrusted&&!window.sbDataTrusted());
    if(g&&trusted&&rlOn('trk')&&typeof moOwnFolder==='function'&&moOwnFolder(g.folderKey)){
      const t=moTracker(g.folderKey);
      if(t){
        if(done&&!t.marks[ds]){ t.marks[ds]=true; b.rlTrk=true; rlMark('trk',true); saveBoard(); saveGoals(); }
        else if(done){ delete b.rlTrk; }   // ✓ уже стояла (руками) — не наша, не знімаємо
        else if(!done&&b.rlTrk){
          // знімаємо лише позначку, яку поставило правило, і лише якщо цього дня інших зроблених справ місії нема
          const other=plBlocksFor(ds).find(x=>x!==b&&x.done&&x.link&&String(x.link.goalId)===String(gid));
          if(other) other.rlTrk=true;   // ✓ лишається — тепер вона «належить» іншій зробленій справі
          else { delete t.marks[ds]; saveBoard(); }
          delete b.rlTrk; saveGoals();
        }
      }
    }
    // зняли «Зроблено» (руками, відкатом Флоу чи видаленням) — медаль, яку дала ця справа, теж знімається
    if(!done&&b&&b.rlMedal){ const h=jnHero(), n0=Array.isArray(h.medals)?h.medals.length:0;
      if(n0){ h.medals=h.medals.filter(m=>!(m&&m.id===b.rlMedal)); if(h.medals.length<n0) h.bonusXp=Math.max(0,(+h.bonusXp||0)-100); }
      delete b.rlMedal; saveGoals(); }
    if(done&&rlOn('streak')){
      const s=jnStreak(), N=Math.max(2,Math.round(rlN('streak')||7)), h=jnHero();
      if(s>0&&s%N===0){
        if(!Array.isArray(h.medals)) h.medals=[];
        const mid='streak'+s+'_'+ymdLocal();   // одна медаль на серію за сьогодні, хоч би який день відмічали
        if(!h.medals.some(m=>m&&m.id===mid)){
          h.medals.push({id:mid, t:'Серія '+s+' '+pluralUk(s,'день','дні','днів'), ds}); h.bonusXp=(+h.bonusXp||0)+100; b.rlMedal=mid;
          rlMark('streak',true); saveGoals();
          setTimeout(()=>{ try{ plToast(i18n.t('rl.streakToast',{v:i18n.tp('rl.streakN',s)})); }catch(_){} },900);
        }
      }
    }
  }

  // ── 3) «Скарбничка» і 4) «Зарплата» (дохід), 5) «Бюджет» (витрата): після запису операції в Гаманці ──
  function rlOnOp(op){
    if(!op) return;
    // етап 3 валют: зарплата й скарбничка — у валюті доходу (конверти/приз тієї ж валюти); бюджет місії — лише головна
    const oc=opMain(op)?'':op.cur, inCur=e=>(envCur(e)||'')===oc;
    if(op.type==='in'){
      const amtMain=oc?(+op.amount||0)*(finLastRate(oc)||0):+op.amount;   // поріг правила — у головній валюті
      const sal=rlOn('salary')&&(amtMain>=Math.max(1,+rlN('salary')||10000)||/зарплат|salary|зп\b/i.test(String(op.label||'')));
      if(sal&&(envelopes||[]).some(e=>e&&e.id&&inCur(e))){ setTimeout(()=>rlSalarySheet(+op.amount,oc),250); return; }
      const g=op.goalId?(goalsData.goals||[]).find(x=>String(x.id)===String(op.goalId)):null;
      let jarOffered=false;
      if(rlOn('jar')&&g&&g.reward&&String(g.reward.t||'').trim()&&!g.reward.claimed&&typeof pzSaved==='function'&&pzCur(g)===oc){
        const rest=Math.max(0,Math.round(+g.reward.sum||0)-pzSaved(g)); let free=0; try{ free=curFree(oc); }catch(_){}
        const amt=Math.min(rest, Math.round(+op.amount*(+rlN('jar')||10)/100), Math.floor(free));
        if(amt>0) jarOffered=true;
        if(amt>0) setTimeout(()=>rlOffer('🏆',i18n.t('rl.jar.t'), i18n.t('rl.jarQ',{l:(op.label||i18n.t('wl.income')),a:money(op.amount,oc),g:(g.name||''),p:rlN('jar'),m:money(amt,oc),r:g.reward.t}), i18n.t('rl.putAside',{m:money(amt,oc)}),i18n.t('rl.notNow'),()=>{ let f2=0; try{ f2=curFree(oc); }catch(_){} const a2=Math.min(amt,Math.floor(f2)); if(!(a2>0)){ plToast(i18n.t('rl.noFree')); return; } pzDeposit(g,a2); rlMark('jar',true,a2); saveGoals(); try{ renderFinance(); }catch(_){} }, ()=>{ rlMark('jar',false); saveGoals(); }),250);
      }
      if(!jarOffered&&typeof flOnIncome==='function') flOnIncome(op);   // «Спершу собі» (49-finlit.js)
    } else if(op.type==='out'&&!oc&&rlOn('budget')&&op.goalId){
      const g=(goalsData.goals||[]).find(x=>String(x.id)===String(op.goalId)), bud=g&&g.budget&&+g.budget.money>0?+g.budget.money:0;
      if(bud){ const a=wlAgg(wlMonthOps(wlYm()),g.id);
        if(a.out>bud&&a.out-(+op.amount||0)<=bud){ rlMark('budget',false); saveGoals(); setTimeout(()=>{ try{ plToast(i18n.t('rl.overBudget',{n:(g.name||i18n.t('wl.mission')),a:wlMoney(a.out),b:wlMoney(bud)})); }catch(_){} },250); } }
    }
  }

  // ── «Зарплата по конвертах»: розподіл за шаблоном hero.salarySplit=[{envId,pct}] ──
  function rlSalarySheet(total,c){
    c=c||''; const M=n=>money(n,c);
    const envs=(envelopes||[]).filter(e=>e&&e.id&&(envCur(e)||'')===c), h=jnHero(), tpl=Array.isArray(h.salarySplit)?h.salarySplit:[];
    const pctOf=e=>{ const r=tpl.find(x=>x&&String(x.envId)===String(e.id)); return r?Math.max(0,Math.min(100,+r.pct||0)):0; };
    jnOverlay(`<div class="jn-ed-h"><b>${i18n.t('rl.allocT',{v:M(total)})}</b><button data-jnx aria-label="${i18n.t('ms.close')}">✕</button></div>
      <small class="dy-fm-sub">${i18n.t('rl.allocSub')}</small>
      <div class="rl-split">${envs.map(e=>`<label class="rl-sp"><span>${safeEmoji(e.emoji,'✉️')}</span><span class="rl-sp-n">${esc(e.name)}</span>
        <input type="number" inputmode="numeric" min="0" max="100" step="5" data-rlpct="${esc(e.id)}" value="${pctOf(e)||''}" placeholder="0" aria-label="${i18n.t('rl.pctFor',{n:esc(e.name)})}"><i>%</i><b data-rlamt="${esc(e.id)}"></b></label>`).join('')}</div>
      <div class="rl-split-tot" id="rlTot"></div>
      ${typeof fl503020==='function'&&envs.length?`<button class="mo-set" data-rl532>${i18n.t('rl.fill532')}</button>`:''}
      <div class="jn-ed-foot"><button class="jn-btn" data-rlgo>${i18n.t('rl.split')}</button></div>`, ov=>{
      { const b=ov.querySelector('[data-rl532]'); if(b) b.onclick=()=>flApply503020(ov,envs); }
      const upd=()=>{ let sum=0; ov.querySelectorAll('[data-rlpct]').forEach(i=>{ const p=Math.max(0,Math.min(100,+i.value||0)); sum+=p;
          const b=ov.querySelector('[data-rlamt="'+CSS.escape(i.dataset.rlpct)+'"]'); if(b) b.textContent=p?M(Math.round(total*p/100)):''; });
        const t=ov.querySelector('#rlTot'); t.textContent=sum>100?i18n.t('rl.over100',{n:sum}):i18n.t('rl.splitSum',{n:sum,a:M(Math.round(total*sum/100)),f:M(total-Math.round(total*sum/100))});
        t.classList.toggle('bad',sum>100); return sum; };
      ov.querySelectorAll('[data-rlpct]').forEach(i=>i.oninput=upd); upd();
      ov.querySelector('[data-rlgo]').onclick=()=>{
        const sum=upd(); if(sum>100){ plToast(i18n.t('rl.over100b')); return; }
        const rows=[...ov.querySelectorAll('[data-rlpct]')].map(i=>({envId:i.dataset.rlpct, pct:Math.max(0,Math.min(100,Math.round(+i.value||0)))})).filter(r=>r.pct>0);
        let free=0; try{ free=curFree(c); }catch(_){}
        const need=rows.reduce((s,r)=>s+Math.round(total*r.pct/100),0);
        if(need>free){ plToast(i18n.t('rl.onlyFree',{v:M(free)})); return; }
        rows.forEach(r=>{ const e=envelopes.find(x=>String(x.id)===String(r.envId)); const a=Math.round(total*r.pct/100); if(e&&a>0) envAddOp(e,'in',a,'Розподіл зарплати'); });
        // шаблон — спільний для всіх валют: міняємо лише рядки конвертів цієї валюти, інші лишаються
        const shown=new Set(envs.map(e=>String(e.id)));
        h.salarySplit=tpl.filter(x=>x&&!shown.has(String(x.envId))).concat(rows); rlMark('salary',true,need); saveGoals();
        ov.remove(); try{ renderFinance(); }catch(_){} plToast(i18n.t('rl.splitDone',{m:M(need),n:i18n.tp('rl.nEnv',rows.length)}));
      };
    });
  }


  // ── «Книга правил»: картки «подія → наслідок», лічильник, перемикач, число ──
  function rlBook(){
    const old=document.querySelector('.rl-book'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='rl-book mo-mp'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    document.body.appendChild(ov);
    const draw=()=>{
      const h=jnHero(), st=(h.ruleStats&&typeof h.ruleStats==='object')?h.ruleStats:{}, d=rlDiscipline();
      const grps=[...new Set(RL.map(r=>r.grp))];
      ov.innerHTML=`<div class="mo-mp-in"><div class="mo-mp-top"><button data-rlbx>${i18n.t('back.back')}</button></div>
        <div class="pz-h"><b>${i18n.t('rl.book')}</b><small>${i18n.t('rl.bookSub',{a:RL.filter(r=>rlOn(r.id)).length,b:RL.length})}</small></div>
        ${d.all?`<div class="rl-disc"><span class="rl-ring" style="--p:${Math.round(d.ok/d.all*100)}"><em>${Math.round(d.ok/d.all*100)}%</em></span><span><b>${i18n.t('rl.disc')}</b><small>${i18n.t('rl.discSub',{a:d.ok,b:d.all})}</small></span></div>`:''}
        ${grps.map(gr=>`<div class="mo-h" style="margin-top:6px"><span>${esc(i18n.t(gr==='Гроші'?'rl.gMoney':'rl.gTasks'))}</span></div><div class="rl-grid">${RL.filter(r=>r.grp===gr).map(r=>{ const on=rlOn(r.id), s=st[r.id]||{};
          const stat=r.id==='budget'?(s.miss?i18n.t('rl.warns',{n:s.miss}):i18n.t('rl.budgetOk')):r.id==='jar'||r.id==='salary'?(s.sum?i18n.t('rl.setAside',{v:wlMoney(s.sum)}):i18n.t('rl.notYet')):(s.n?i18n.t('rl.fired',{n:s.n}):i18n.t('rl.notYet'));
          return `<div class="rl-bk${on?'':' off'}"><div class="rl-bk-t"><span>${r.em}</span><b>${esc(rlT(r))}</b></div>
            <div class="rl-bk-f">${rlFlow(r).map(x=>`<span>${esc(x)}</span>`).join('<i>→</i>')}</div>
            <div class="rl-bk-s"><small>${esc(stat)}</small>${r.n!==undefined?`<button class="rl-n" data-rln2="${r.id}">${r.unit==='cur'?money(rlN(r.id)):rlN(r.id)+(r.unit==='%'?'%':' '+esc(rlUnit(r,rlN(r.id))))}</button>`:''}
            <button class="rl-tg${on?' on':''}" data-rltg="${r.id}" role="switch" aria-checked="${on}" aria-label="${esc(rlT(r))}"></button></div></div>`; }).join('')}</div>`).join('')}
        ${typeof flSchoolHTML==='function'?flSchoolHTML():''}
        <small class="mo-note">${i18n.t('rl.note')}</small></div>`;
      ov.querySelector('[data-rlbx]').onclick=()=>{ ov.remove();  };
      try{ if(typeof flSchoolBind==='function') flSchoolBind(ov,draw); }catch(_){}
      ov.querySelectorAll('[data-rltg]').forEach(b=>b.onclick=()=>{ const id=b.dataset.rltg, hh=jnHero(); if(!hh.rules||typeof hh.rules!=='object'||Array.isArray(hh.rules)) hh.rules={};
        hh.rules[id]=Object.assign({},hh.rules[id]||{},{on:!rlOn(id)}); saveGoals(); draw(); });
      ov.querySelectorAll('[data-rln2]').forEach(b=>b.onclick=()=>{ const r=rlDef(b.dataset.rln2); if(!r) return;
        inputModal({title:rlT(r)+' — '+(r.unit==='cur'?i18n.t('rl.sumC',{c:curSym()}):rlUnit(r,2)), value:String(rlN(r.id)), placeholder:String(r.n), onOk:v=>{
          const n=Math.round(parseFloat(String(v||'').replace(',','.'))); if(!isFinite(n)) return;
          const hh=jnHero(); if(!hh.rules||typeof hh.rules!=='object'||Array.isArray(hh.rules)) hh.rules={};
          hh.rules[r.id]=Object.assign({},hh.rules[r.id]||{},{n:Math.max(r.min||0,Math.min(r.max||1e9,n))}); saveGoals(); draw(); }}); });
    };
    draw();
  }

  // ── шаблон зарплати без доходу (з Налаштувань гри / Плану): ті самі відсотки, лише зберегти ──
  function rlSalaryTpl(){
    const envs=(envelopes||[]).filter(e=>e&&e.id), h=jnHero(), tpl=Array.isArray(h.salarySplit)?h.salarySplit:[];
    if(!envs.length){ plToast(i18n.t('rl.needEnv')); return; }
    const pctOf=e=>{ const r=tpl.find(x=>x&&String(x.envId)===String(e.id)); return r?Math.max(0,Math.min(100,+r.pct||0)):0; };
    jnOverlay(`<div class="jn-ed-h"><b>${i18n.t('rl.tplT')}</b><button data-jnx aria-label="${i18n.t('ms.close')}">✕</button></div>
      <small class="dy-fm-sub">${i18n.t('rl.tplSub')}</small>
      <div class="rl-split">${envs.map(e=>`<label class="rl-sp"><span>${safeEmoji(e.emoji,'✉️')}</span><span class="rl-sp-n">${esc(e.name)}</span>
        <input type="number" inputmode="numeric" min="0" max="100" step="5" data-rlpct="${esc(e.id)}" value="${pctOf(e)||''}" placeholder="0" aria-label="${i18n.t('rl.pctFor',{n:esc(e.name)})}"><i>%</i></label>`).join('')}</div>
      <div class="rl-split-tot" id="rlTot"></div>
      ${typeof fl503020==='function'&&envs.length?`<button class="mo-set" data-rl532>${i18n.t('rl.fill532')}</button>`:''}
      <div class="jn-ed-foot"><button class="jn-btn" data-rlsave>${i18n.t('rl.saveTpl')}</button></div>`, ov=>{
      { const b=ov.querySelector('[data-rl532]'); if(b) b.onclick=()=>flApply503020(ov,envs); }
      const upd=()=>{ let s=0; ov.querySelectorAll('[data-rlpct]').forEach(i=>s+=Math.max(0,Math.min(100,+i.value||0)));
        const t=ov.querySelector('#rlTot'); t.textContent=s>100?i18n.t('rl.over100',{n:s}):i18n.t('rl.tplSum',{n:s,f:100-s}); t.classList.toggle('bad',s>100); return s; };
      ov.querySelectorAll('[data-rlpct]').forEach(i=>i.oninput=upd); upd();
      ov.querySelector('[data-rlsave]').onclick=()=>{ if(upd()>100){ plToast(i18n.t('rl.over100b')); return; }
        h.salarySplit=[...ov.querySelectorAll('[data-rlpct]')].map(i=>({envId:i.dataset.rlpct, pct:Math.max(0,Math.min(100,Math.round(+i.value||0)))})).filter(r=>r.pct>0);
        saveGoals(); ov.remove(); plToast(i18n.t('rl.tplSaved')); try{ if(document.querySelector('.wl-card')) renderFinance(); }catch(_){} };
    });
  }

  /* ════ План місяця (вкладка Гаманця): hero.plan[ym]={in:[{id,t,amt,day}],out:[…]} ════
     Факт рядка = операції з planId цього рядка за місяць. Регулярні платежі (fin_recurring) — у витратах, лише читання.
     Прогноз на кінець місяця = вільно зараз + ще не отримані доходи плану − ще не сплачені витрати плану й регулярні. */
  function rlPlan(ym,create){
    const h=jnHero(); if(!h.plan||typeof h.plan!=='object'||Array.isArray(h.plan)){ if(!create) return null; h.plan={}; }
    let p=h.plan[ym];
    if(!p||typeof p!=='object'||Array.isArray(p)){ if(!create) return null; p=h.plan[ym]={in:[],out:[]}; }
    // пошкоджені рядки (null, не-обʼєкт) не валять вкладку
    p.in=Array.isArray(p.in)?p.in.filter(r=>r&&typeof r==='object'&&!Array.isArray(r)):[]; p.out=Array.isArray(p.out)?p.out.filter(r=>r&&typeof r==='object'&&!Array.isArray(r)):[];
    return p;
  }
  // валюта рядка Плану (етап 3 валют): r.cur — неголовна; без нього — головна ('')
  function rlRowCur(r){ const c=r&&r.cur; return c&&curOk(c)&&c!==mainCur()?c:''; }
  function rlPlanFact(ym,id){
    // рядок-конверт (r.envId, майстер «Новий старт», 52-fresh-start.js) закривається ПОПОВНЕННЯМ конверта цього місяця:
    // витрати з конверта planId не мають, і без цього рядок висів би відкритим, а прогноз віднімав би його вічно
    let env=''; try{ const p=rlPlan(ym,false); const r=p&&p.out.find(x=>x.id===id); env=r&&r.envId?String(r.envId):''; }catch(_){}
    return (finOps||[]).filter(o=>o&&String(o.date||'').slice(0,7)===ym&&(o.planId===id||(env&&String(o.envId||'')===env&&o.type==='out'&&!o.envSpend))).reduce((s,o)=>s+(+o.amount||0),0); }
  function rlPrevYm(ym){ const y=+ym.slice(0,4), m=+ym.slice(5,7); return m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0'); }
  // прогноз на кінець місяця — той самий і для вкладки «План», і для віджета Гаманця (48-widgets.js)
  // лише платежі головної валюти: прогноз, План, календар і наставник рахують у головній (гривневі після зміни валюти — у своєму балансі)
  function rlRecurring(){ return (typeof recurring!=='undefined'&&Array.isArray(recurring)?recurring:[]).filter(r=>r&&+r.amount>0&&!(typeof recCur==='function'&&recCur(r))); }
  function rlForecast(ym){
    const p=rlPlan(ym,false)||{in:[],out:[]}; let free=0; try{ free=(typeof booksOn==='function'&&booksOn())?bookSpendable('personal'):(typeof walletSpendable==='function'?walletSpendable():walletBalance()); }catch(_){}   // накопичення («Скарбничка») — не на витрати
    // лише головна валюта: рядки в € не змішуємо з гривнями
    const left=(rows)=>rows.filter(r=>!rlRowCur(r)).reduce((s,r)=>s+Math.max(0,(+r.amt||0)-rlPlanFact(ym,r.id)),0);
    // регулярні без дня не списуються самі й ніколи не отримують lastYM — віднімались би з прогнозу щомісяця назавжди (13.10.2026)
    const recLeft=rlRecurring().filter(r=>r.lastYM!==ym&&(typeof recDayOf!=='function'||recDayOf(r))).reduce((s,r)=>s+(+r.amount||0),0);
    let wk=0; try{ if(typeof wkExpectedMain==='function') wk=wkExpectedMain(ym); }catch(_){}   // очікувана зарплата з Роботи (51-money-reset.js)
    return Math.round(free+left(p.in)+wk-left(p.out)-recLeft);
  }
  /* дохід, записаний вручну, закриває відкритий рядок «Доходів» Плану (13.10.2026): та сама назва або обидва — «зарплата/зп/salary».
     Без цього рядок «Зарплата» висів відкритим, і прогноз додавав ту саму суму вдруге. Лише головна валюта, лише рядок без фактів. */
  const RL_SAL_RE=/зарплат|(^|[^а-яіїєґ])зп([^а-яіїєґ]|$)|salary/i;
  function rlPlanBindIncome(op){
    try{ if(!op||op.type!=='in'||op.planId||op.cur||op._tr) return;
      const ym=String(op.date||'').slice(0,7), p=rlPlan(ym,false); if(!p) return;
      const norm=x=>String(x||'').trim().toLowerCase().replace(/\s+/g,' '), lab=norm(op.label);
      const row=p.in.find(r=>!rlRowCur(r)&&!rlPlanFact(ym,r.id)&&(norm(r.t)===lab||(RL_SAL_RE.test(String(r.t||''))&&RL_SAL_RE.test(String(op.label||'')))));
      if(row) op.planId=row.id; }catch(_){}
  }
  // ще не закриті рядки плану (дохід і витрати), від найближчого дня
  function rlPlanOpen(ym){
    const p=rlPlan(ym,false)||{in:[],out:[]}, out=[];
    ['in','out'].forEach(k=>p[k].forEach(r=>{ const rest=Math.max(0,(+r.amt||0)-rlPlanFact(ym,r.id)); if(rest>0) out.push({k,r,rest}); }));
    return out.sort((a,b)=>(+a.r.day||99)-(+b.r.day||99));   // прострочені (день уже минув) — першими
  }
  function rlPlanHTML(ym){
    const p=rlPlan(ym,false)||{in:[],out:[]}, all=wlAgg(wlMonthOps(ym));
    const recs=rlRecurring();
    const pIn=p.in.filter(r=>!rlRowCur(r)).reduce((s,r)=>s+(+r.amt||0),0), pOut=p.out.filter(r=>!rlRowCur(r)).reduce((s,r)=>s+(+r.amt||0),0)+recs.reduce((s,r)=>s+(+r.amount||0),0);
    const fc=rlForecast(ym);
    const row=(r,k)=>{ const rc=rlRowCur(r), f=rlPlanFact(ym,r.id), ok=f>=(+r.amt||0)&&f>0;
      return `<button class="rl-pr${ok?' ok':''}" data-rlpr="${k}|${esc(r.id)}"><span class="rl-pr-d">${r.day?esc(String(r.day)):'—'}</span><span class="rl-pr-n"><b>${esc(r.t||i18n.t('rl.untitled'))}</b><small>${ok?'✓ '+i18n.t('rl.recorded',{v:esc(money(f,rc))}):f?i18n.t('rl.partly',{v:esc(money(f,rc))}):i18n.t(k==='in'?'rl.tapIn':'rl.tapOut')}</small></span><b class="${k}">${k==='in'?'+':'−'}${esc(money(r.amt,rc))}</b></button>`; };
    const prev=rlPlan(rlPrevYm(ym),false), canCopy=!p.in.length&&!p.out.length&&prev&&(prev.in.length||prev.out.length);
    return `<div class="rl-fc"><small>${i18n.t('rl.forecast')}</small><b class="${fc<0?'neg':''}">${fc<0?'−':''}${wlMoney(Math.abs(fc))}</b>
        <span class="wl-sp"><span>${i18n.t('rl.planIn')} <b>${wlMoney(pIn)}</b> · ${i18n.t('rl.have',{v:wlMoney(all.inc)})}</span><span>${i18n.t('rl.planOut')} <b>${wlMoney(pOut)}</b> · ${i18n.t('rl.have',{v:wlMoney(all.out)})}</span></span></div>
      ${canCopy?`<button class="mo-set" data-rlcopy>${i18n.t('rl.copyPlan')}</button>`:''}
      <div class="wl-sec"><span>${i18n.t('rl.incomes')}</span><button data-rladd="in">${i18n.t('rl.addIn')}</button></div>
      ${typeof wkPlanRowHTML==='function'?wkPlanRowHTML(ym):''}
      ${p.in.length?p.in.slice().sort((a,b)=>(+a.day||99)-(+b.day||99)).map(r=>row(r,'in')).join(''):'<div class="dy-empty"><span>'+i18n.t('rl.emptyIn')+'</span></div>'}
      <div class="wl-sec"><span>${i18n.t('rl.spending')}</span><button data-rladd="out">${i18n.t('rl.addOut')}</button></div>
      ${p.out.slice().sort((a,b)=>(+a.day||99)-(+b.day||99)).map(r=>row(r,'out')).join('')}
      ${recs.map(r=>`<div class="rl-pr rec${r.lastYM===ym?' ok':''}"><span class="rl-pr-d">${r.day?esc(String(r.day)):'🔁'}</span><span class="rl-pr-n"><b>${safeEmoji(r.emoji,'🔁')} ${esc(r.name||i18n.t('rl.recurring'))}</b><small>${i18n.t('rl.recurring')}${r.lastYM===ym?' · '+i18n.t('rl.charged'):''}</small></span><b class="out">−${wlMoney(r.amount)}</b></div>`).join('')}
      ${!p.out.length&&!recs.length?'<div class="dy-empty"><span>'+i18n.t('rl.emptyOut')+'</span></div>':''}
      <button class="mo-set" data-rlsal>${i18n.t('rl.tplBtn')}</button>`;
  }
  function rlPlanBind(c,ym){
    c.querySelectorAll('[data-rladd]').forEach(b=>b.onclick=()=>rlPlanEdit(ym,b.dataset.rladd,null));
    try{ if(typeof wkPlanBind==='function') wkPlanBind(c); }catch(_){}
    c.querySelectorAll('[data-rlpr]').forEach(b=>b.onclick=()=>{ const [k,id]=b.dataset.rlpr.split('|'); rlPlanRowMenu(ym,k,id); });
    { const s=c.querySelector('[data-rlsal]'); if(s) s.onclick=rlSalaryTpl; }
    { const cp=c.querySelector('[data-rlcopy]'); if(cp) cp.onclick=()=>{ const prev=rlPlan(rlPrevYm(ym),false); if(!prev) return; const p=rlPlan(ym,true);
      const cl=r=>({id:'pl'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), t:String(r.t||'').slice(0,60), amt:Math.max(0,Math.round(+r.amt||0)), day:r.day||null, ...(rlRowCur(r)?{cur:rlRowCur(r)}:{})});
      p.in=prev.in.map(cl); p.out=prev.out.map(cl); saveGoals(); renderFinance(); plToast(i18n.t('rl.copied')); }; }
  }
  function rlPlanEdit(ym,k,id){
    const p=rlPlan(ym,true), r=id?p[k].find(x=>x.id===id):null, curs=[mainCur()].concat(typeof wlCurList==='function'?wlCurList():[]);
    let rc=(r&&rlRowCur(r))||mainCur();
    const locked=!!(r&&rlPlanFact(ym,r.id)>0);   // уже є записи — валюту рядка не міняємо (суми змішались би)
    jnOverlay(`<div class="jn-ed-h"><b>${r?i18n.t('rl.edit'):i18n.t(k==='in'?'rl.incPlan':'rl.outPlan')}</b><button data-jnx aria-label="${i18n.t('ms.close')}">✕</button></div>
      <label class="jn-f"><span>${i18n.t('rl.what')}</span><input id="rlT" maxlength="60" value="${esc(r?r.t:'')}" placeholder="${i18n.t(k==='in'?'rl.phIn':'rl.phOut')}"></label>
      ${curs.length>1&&!locked?`<div class="jn-f"><span>${i18n.t('db.currency')}</span><div class="wl-chips">${curs.map(c=>`<button data-rlc="${c}"${c===rc?' class="on"':''}>${esc(curSym(c))} ${esc((CUR_LIST[c]||{}).n||c)}</button>`).join('')}</div></div>`:''}
      <label class="jn-f"><span id="rlAl">${i18n.t('rl.amt',{c:esc(curSym(rc))})}</span><input id="rlA" type="number" inputmode="decimal" min="0" step="1" value="${r?esc(String(r.amt)):''}" placeholder="${i18n.t('rl.ph20000')}"></label>
      <label class="jn-f"><span>${i18n.t('rl.dayOfMonth')}</span><input id="rlD" type="number" inputmode="numeric" min="1" max="31" value="${r&&r.day?esc(String(r.day)):''}" placeholder="${i18n.t('rl.ph5')}"></label>
      <div class="jn-ed-foot"><button class="jn-btn" data-rlok>${i18n.t('common.save')}</button></div>`, ov=>{
      ov.querySelectorAll('[data-rlc]').forEach(b=>b.onclick=()=>{ rc=b.dataset.rlc; ov.querySelectorAll('[data-rlc]').forEach(x=>x.classList.toggle('on',x===b)); ov.querySelector('#rlAl').textContent=i18n.t('rl.amt',{c:curSym(rc)}); });
      ov.querySelector('[data-rlok]').onclick=()=>{
        const t=String(ov.querySelector('#rlT').value||'').trim().slice(0,60), amt=Math.round(parseFloat(String(ov.querySelector('#rlA').value||'').replace(',','.'))||0);
        const dd=parseInt(ov.querySelector('#rlD').value,10), day=dd>=1&&dd<=31?dd:null;
        if(!t){ plToast(i18n.t('rl.tWrite')); return; } if(!(amt>0)){ plToast(i18n.t('rl.tAmt')); return; }
        const row=r||{id:'pl'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}; Object.assign(row,{t,amt,day});
        if(rc!==mainCur()) row.cur=rc; else delete row.cur;
        if(!r) p[k].push(row);
        saveGoals(); ov.remove(); renderFinance(); };
    });
  }
  function rlPlanRowMenu(ym,k,id){
    const p=rlPlan(ym,false); const r=p&&Array.isArray(p[k])?p[k].find(x=>x.id===id):null; if(!r) return;
    const f=rlPlanFact(ym,id), rest=Math.max(0,(+r.amt||0)-f), items=[], rc=rlRowCur(r);
    const re=r.envId?(envelopes||[]).find(e=>e&&e.id===r.envId):null;
    if(rest>0&&re) items.push({ic:'plus', label:'Покласти в конверт · '+money(rest,rc), sub:'з вільних грошей у «'+String(re.name||'конверт')+'»', onClick:()=>{
      inputModal({title:'Скільки покласти, '+curSym(rc), value:String(rest), placeholder:String(rest), onOk:v=>{
        const amount=Math.round(parseFloat(String(v||'').replace(',','.'))*100)/100; if(!(amount>0&&amount<1e9)) return;
        if(typeof fsTrusted==='function'&&!fsTrusted(['fin_ops',ENVKEY])){ plToast('Гаманець ще звіряється з хмарою — спробуй за хвилину'); return; }
        if(amount>curFree(envCur(re))){ plToast('Вільних грошей менше — є '+money(curFree(envCur(re)),envCur(re))); return; }
        envAddOp(re,'in',amount,'План місяця'); renderFinance(); }}); }});
    else if(rest>0) items.push({ic:'plus', label:(k==='in'?'Прийшло':'Сплатив')+' · '+money(rest,rc), sub:'запише '+(k==='in'?'дохід':'витрату')+' в Гаманець сьогодні', onClick:()=>{
      inputModal({title:(k==='in'?'Скільки прийшло':'Скільки сплатив')+', '+curSym(rc), value:String(rest), placeholder:String(rest), onOk:v=>{
        const amount=Math.round(parseFloat(String(v||'').replace(',','.'))*100)/100; if(!(amount>0)) return;
        const op={id:Date.now()+'_'+Math.random().toString(36).slice(2,6), type:k, amount, label:String(r.t||'').slice(0,80), date:ymdLocal(), card:mainCard().id, planId:r.id};
        if(rc){ op.cur=rc; try{ const l=wlCurList(); if(!l.includes(rc)){ l.push(rc); wlCurSave(l); } }catch(_){} }   // у баланс валюти рядка
        finOps.push(op); saveFinOps(); renderFinance();
        try{ flowReact(k==='in'?'income':'spend',{amount}); }catch(_){}
        rlOnOp(op); }}); }});
    items.push({ic:'edit', label:'Змінити', onClick:()=>rlPlanEdit(ym,k,id)});
    items.push({ic:'trash', label:'Прибрати з плану', sub:f?'записані операції лишаться в Гаманці':'', danger:true, onClick:()=>{ const pp=rlPlan(ym,false); if(!pp) return; pp[k]=pp[k].filter(x=>x.id!==id); saveGoals(); renderFinance(); }});
    actionSheet({title:r.t||'План', sub:(k==='in'?'+':'−')+money(r.amt,rc)+(f?' · записано '+money(f,rc):''), items});
  }
