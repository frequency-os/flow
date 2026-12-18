  /* ════════ «Звʼязки папки» (10.10.2026; з 18.12.2026 — розділ панелі «Про папку», див. нижче) ════════
     Одне місце, де видно все, що привʼязано до папки: Ціль · Звичка · Час · Календар · Гроші · Чати.
     Лише читає те, що вже позначено папкою (goal.folderKey, трекер місії в папці, блок Планера .folder,
     подія календаря .folder, op.folderKey, chat.folders). Формат даних не змінюється.
     Перемикач «показати в папці» додає / прибирає віджет цього звʼязку в дошці віджетів папки (boards[fk]) —
     лише тапом людини, зі «Скасувати». Привʼязати місію = поставити їй folderKey (як у редакторі місії). */
  const LK_W={mission:'dmission', habit:'dhabit', time:'dtime', cal:'dcal'};   // звʼязок → віджет у папці
  /* «Що належить папці» — ОДНЕ правило (12.10.2026): власна мітка папки АБО місія, привʼязана до папки (goal.folderKey).
     Раніше папка бачила лише свою мітку: місія бренду в папці «Особистий бренд», а Гроші «—», Час «—».
     Блоки й записи місії мітки папки не несуть — папка питає «що в моєї місії», дані не копіюються. */
  function lkGoalFolder(gid){ if(!gid) return ''; const g=(goalsData.goals||[]).find(x=>x&&String(x.id)===String(gid)); return g&&g.folderKey?String(g.folderKey):''; }
  function inFolderOp(o,fk){ return !!o&&!!fk&&(String(o.folderKey||'')===String(fk)||(!!o.goalId&&lkGoalFolder(o.goalId)===String(fk))); }
  function inFolderBlock(b,fk){ return !!b&&!!fk&&(b.folder===fk||(!!b.link&&!!b.link.goalId&&lkGoalFolder(b.link.goalId)===String(fk))); }
  // дошка, яку зараз видно: сторінка теми папки (fk__sp_x) має свою — інакше boards[fk]
  function lkKey(fk){ try{ if(typeof boardKey==='string'&&boardKey.split('__sp_')[0]===fk) return boardKey; }catch(_){} return fk; }
  function lkBoard(fk){ const k=lkKey(fk); return Array.isArray(boards[k])?boards[k]:[]; }
  function lkWboard(fk){ return lkBoard(fk).find(x=>x&&x.type==='board'&&x.wboard&&Array.isArray(x.children))||null; }
  function lkShown(fk,k){ const t=LK_W[k]; if(!t) return false;
    // лише сама сторінка і її дошки — вкладені сторінки й групи не чіпаємо
    return lkBoard(fk).some(x=>x&&(x.type===t||(x.type==='board'&&Array.isArray(x.children)&&x.children.some(y=>y&&y.type===t)))); }
  /* ════════ «Про папку» (18.12.2026, вибір Ярослава «Б з низькою обкладинкою»; макет «папка: шапка, меню і звʼязки») ════════
     Одна панель замість трьох місць: Звʼязки · Вигляд · Властивості. Телефон — шторка (fgSheet, як меню «⋯»),
     ноутбук ≥1180px — панель праворуч від документа (#lkAside). Відкривають: кнопка ⓘ у шапці папки,
     пігулка під обкладинкою і рядок «Про папку» в меню «⋯».
     Звʼязки лише читають те, що вже позначено папкою. Порожній звʼязок не займає картку — стає кнопкою в рядку «Додати».
     Текст людини (назви цілі, блоків, подій, чатів) потрапляє в HTML лише через esc(). */
  const LK_I={
    goal:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
    habit:'<path d="M12 3c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.3 1.6 1 2.4 2 2.7C10.5 8.5 11 5.5 12 3z"/>',
    time:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cal:'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    money:'<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10.5h17M15.5 15h2"/>',
    chats:'<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15a2.5 2.5 0 0 1-2-2.5z"/>',
    info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".7"/>',
    chev:'<path d="M6 9l6 6 6-6"/>', go:'<path d="M9 6l6 6-6 6"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>',
    cover:'<rect x="4" y="4.5" width="16" height="15" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M5 17l4.5-4 3.5 3 2.5-2 3.5 3"/>',
    widget:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'
  };
  // лінійна іконка: свої (LK_I), а для властивостей — ті самі, що в меню папки (FM_IC, 16-dashboard.js)
  function lkI(n){ let p=LK_I[n]; if(!p){ try{ p=FM_IC[n]; }catch(_){} }
    return '<svg class="lk-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(p||'')+'</svg>'; }
  // усе, що привʼязано до папки, одним обʼєктом: нема звʼязку — null. Читають і пігулки, і картки — числа завжди ті самі
  function lkData(fk){
    const td=ymdLocal(), d={goal:null,habit:null,habitCan:false,time:null,cal:null,money:null,chats:null};
    let g=null; try{ g=wgFolderMission(fk); }catch(_){}
    if(g){ let nx=null; try{ nx=wdNext(g); }catch(_){} d.goal={g,pct:Math.max(0,Math.min(100,Math.round(+goalPct(g)||0))),nx}; }
    let tr=null, own=false; try{ own=!!(g&&moOwnFolder(g.folderKey)); tr=own?moTracker(g.folderKey):null; }catch(_){}
    if(tr){ let st=0; try{ st=moStreak(tr); }catch(_){} d.habit={st}; }   // та сама серія, що й у віджеті (вихідні не рвуть)
    d.habitCan=own&&!tr;
    let bl=[]; try{ bl=plBlocksDisplay(td).filter(b=>inFolderBlock(b,fk)).sort((a,c)=>(+a.h||0)-(+c.h||0)); }catch(_){ bl=[]; }
    if(bl.length){ let h=0; try{ h=bl.reduce((s,b)=>s+Math.max(0,Math.min(plBlockEnd(b),24)-(+b.h||0)),0); }catch(_){}
      const now=new Date(), nh=now.getHours()+now.getMinutes()/60;
      d.time={bl,h,next:bl.find(b=>!b.done&&(+b.h||0)>=nh)||bl.find(b=>!b.done)||bl[0]}; }
    const evs=[]; let evN=0;
    try{ for(let i=0;i<31;i++){ const x=new Date(); x.setDate(x.getDate()+i); const ds=ymdLocal(x);
      calEventsOn(ds,fk).forEach(e=>{ evN++; if(evs.length<3) evs.push({ds,e}); }); } }catch(_){}
    if(evN) d.cal={evs,n:evN};
    let inc=0,out=0,has=false;
    try{ wlMonthOps(wlYm()).filter(o=>inFolderOp(o,fk)).filter(opMain).forEach(o=>{ has=true; if(_isRealIncome(o)) inc+=(+o.amount||0); else if(_isRealExpense(o)) out+=(+o.amount||0); }); }catch(_){}
    if(has) d.money={inc,out,net:inc-out};
    let chs=[]; try{ chs=chatsForFolder(fk)||[]; }catch(_){ chs=[]; }
    if(chs.length) d.chats={chs};
    return d;
  }
  function lkNet(n){ return (n>0?'+':n<0?'−':'')+moneyK(Math.abs(n)); }
  function lkDay(ds){ return ds===ymdLocal()?i18n.t('ab.today'):jnDateTxt(ds); }
  function lkHours(h){ const v=Math.round(h*10)/10; let s=String(v); try{ if(i18n.lang()!=='en') s=s.replace('.',','); }catch(_){} return i18n.t('ab.hours',{h:s}); }
  /* Пігулки під обкладинкою (36-chats.js, fhBelowRender): лише заповнені звʼязки. Тап — «Про папку» на розділі «Звʼязки».
     o.noGoal — під обкладинкою вже стоїть картка цілі (66-year-planner.js), другу позначку цілі не малюємо. */
  function lkPillsHTML(fk,o){
    o=o||{}; if(!moOwnFolder(fk)) return '';
    const d=lkData(fk), p=[];
    const pill=(k,tx,aria)=>p.push(`<button type="button" class="lkp" data-lkp="${k}" aria-label="${esc(aria)}">${lkI(k)}<span data-i18n-skip="1">${esc(tx)}</span></button>`);
    if(d.goal&&!o.noGoal) pill('goal',i18n.t('ab.goal')+' '+d.goal.pct+'%',i18n.t('ab.goal')+': '+String(d.goal.g.name||'').slice(0,40)+', '+d.goal.pct+'%');
    if(d.time){ const b=d.time.next, hm=plHM(+b.h||0); pill('time',hm,i18n.t('ab.time')+': '+hm+' '+String(b.t||'').slice(0,40)); }
    if(d.cal){ const x=d.cal.evs[0], dt=lkDay(x.ds); pill('cal',dt,i18n.t('ab.cal')+': '+dt+', '+String(x.e.t||'').slice(0,40)); }
    if(d.money){ const v=lkNet(d.money.net); pill('money',v,i18n.t('ab.money')+': '+i18n.t('ab.monthNet',{v})); }
    if(d.chats){ const n=d.chats.chs.length; pill('chats',String(n),i18n.tp('ab.chatsN',n)); }
    return p.join('');
  }
  const abSt={sec:'links',w:false,from:''};   // відкритий розділ, «Показувати в папці» і «звідки прийшли в підшторку» — у памʼяті, не в сховищі
  function abOnPage(fk){ const s=document.getElementById('scr-page'); let cur=''; try{ cur=pgFolderKey(); }catch(_){} return !!(fk&&s&&s.classList.contains('active')&&cur===fk); }
  function abAsideOn(fk){ const a=document.getElementById('lkAside'); return !!(a&&a.dataset.fk===String(fk)); }
  function abRow(attr,ic,t,sub){ return `<button type="button" class="ab-row" ${attr}>${lkI(ic)}<span class="ab-rt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span>${lkI('go')}</button>`; }
  function abSw(attr,ic,t,sub,on,aria){ return `<button type="button" class="ab-row ab-sw" ${attr} role="switch" aria-checked="${on?'true':'false'}"${aria?` aria-label="${aria}"`:''}>${lkI(ic)}<span class="ab-rt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span><span class="ab-tg" aria-hidden="true"></span></button>`; }
  function abSec(id,title,sub,body){
    const open=abSt.sec===id;
    return `<section class="ab-sec${open?' open':''}"><button type="button" class="ab-sh" data-absec="${id}" aria-expanded="${open}"><span class="ab-st"><b>${title}</b><small>${sub}</small></span>${lkI(open?'chev':'go')}</button>${open?`<div class="ab-body">${body()}</div>`:''}</section>`;
  }
  function abLinksHTML(fk,d){
    const card=(k,ic,head,act,inner)=>`<button type="button" class="abc" data-lk="${k}"><span class="abc-h">${lkI(ic)}<span>${head}</span><em>${act}</em></span>${inner}</button>`;
    const list=rows=>`<span class="abc-list">${rows.join('')}</span>`;
    let h='';
    if(d.goal){ const g=d.goal.g, nx=d.goal.nx;
      h+=card('mission','goal',i18n.t('ab.goal'),i18n.t('ab.openAct'),
        `<b data-i18n-skip="1">${esc(String(g.name||i18n.t('ab.goal')).slice(0,40))} · ${d.goal.pct}%</b>`
        +`<small data-i18n-skip="1">${nx&&nx.t?esc(i18n.t('ab.next',{t:String(nx.t).slice(0,60)})):i18n.t(d.goal.pct>=100?'ab.allDone':'ab.noSteps')}</small>`
        +`<span class="abc-bar"><i style="width:${d.goal.pct}%"></i></span>`); }
    if(d.habit) h+=card('habit','habit',i18n.t('ab.habit'),i18n.t('ab.openAct'),`<b>${esc(i18n.tp('ab.days',d.habit.st))}</b><small>${i18n.t('ab.habitSub')}</small>`);
    if(d.time) h+=card('time','time',i18n.t('ab.time'),i18n.t('ab.addBlock'),
      list(d.time.bl.slice(0,4).map(b=>`<span class="${b.done?'done':''}"><em>${plHM(+b.h||0)}</em><span data-i18n-skip="1">${esc(String(b.t||'').slice(0,40))}</span></span>`))
      +`<small>${esc(i18n.tp('ab.blocks',d.time.bl.length))} · ${esc(lkHours(d.time.h))}</small>`);
    if(d.cal) h+=card('cal','cal',i18n.t('ab.cal'),i18n.t('ab.addEvent'),
      list(d.cal.evs.map(x=>`<span><em data-i18n-skip="1">${esc(lkDay(x.ds))}</em><span data-i18n-skip="1">${esc(String(x.e.t||'').slice(0,40))}</span></span>`))
      +`<small>${esc(i18n.tp('ab.events',d.cal.n))}</small>`);
    if(d.money) h+=card('money','money',i18n.t('ab.money'),i18n.t('ab.openAct'),
      `<b data-i18n-skip="1">${esc(i18n.t('ab.monthNet',{v:lkNet(d.money.net)}))}</b><small data-i18n-skip="1">${esc(i18n.t('ab.monthSplit',{i:'+'+moneyK(d.money.inc),o:'−'+moneyK(d.money.out)}))}</small>`);
    if(d.chats) h+=card('chats','chats',i18n.t('ab.chats'),i18n.t('ab.openAct'),
      list(d.chats.chs.slice(0,3).map(c=>{ let p=''; try{ const l=chatLast(c); p=l?chatPreview(l.b):''; }catch(_){}
        return `<span><span data-i18n-skip="1">${esc(String(c.name||i18n.t('ab.chat')).slice(0,30))}</span>${p?`<small data-i18n-skip="1">${esc(String(p).slice(0,40))}</small>`:''}</span>`; }))
      +`<small>${esc(i18n.tp('ab.chatsN',d.chats.chs.length))}</small>`);
    if(!h) h=`<p class="ab-none">${i18n.t('ab.linksEmpty')}</p>`;
    // порожні звʼязки — не картки, а короткі кнопки «Додати»
    const add=[], chip=(k,ic,t)=>add.push(`<button type="button" class="ab-add" data-lk="${k}">${lkI('plus')}<span>${t}</span></button>`);
    if(!d.goal) chip('mission','goal',i18n.t('ab.goal'));
    if(!d.habit&&d.habitCan) chip('habit','habit',i18n.t('ab.habit'));
    if(!d.time) chip('time','time',i18n.t('ab.timeShort'));
    if(!d.cal) chip('cal','cal',i18n.t('ab.cal'));
    if(!d.money) chip('money','money',i18n.t('ab.money'));
    if(!d.chats) chip('chats','chats',i18n.t('ab.chat'));
    if(add.length) h+=`<div class="ab-addrow"><span>${i18n.t('ab.add')}</span>${add.join('')}</div>`;
    // «Показувати в папці»: ті самі віджети цілі, звички, часу й календаря, що й раніше, — згорнуто в один рядок
    h+=`<button type="button" class="ab-row ab-wh" data-abw aria-expanded="${abSt.w}">${lkI('widget')}<span class="ab-rt"><b>${i18n.t('ab.widgets')}</b><small>${i18n.t('ab.widgetsSub')}</small></span>${lkI(abSt.w?'chev':'go')}</button>`;
    if(abSt.w) h+=`<div class="ab-wsub">`+[['mission','goal','ab.goal'],['habit','habit','ab.habit'],['time','time','ab.timeShort'],['cal','cal','ab.cal']]
      .map(([k,ic,t])=>abSw(`data-lktg="${k}"`,ic,i18n.t(t),'',lkShown(fk,k),esc(i18n.t('ab.wAria',{t:i18n.t(t)})))).join('')+`</div>`;
    return h;
  }
  function abLookHTML(fk){
    return abRow('data-abl="look"','pen',i18n.t('ab.lookName'),i18n.t('ab.lookNameSub'))
      +(abOnPage(fk)?abRow('data-abl="cover"','cover',i18n.t('ab.cover'),i18n.t('ab.coverSub')):'');
  }
  function abPropsSub(fk){
    const f=folders[fk], a=[]; if(!f) return '';
    if(f.pinned) a.push(i18n.t('ab.pPinned'));
    const p=folderPrio(fk); if(p) a.push(i18n.t('ab.pPrio',{p:i18n.t('prio.'+p)}));
    if(f.role==='project') a.push(i18n.t('fmn.t.project').toLowerCase());
    if(f.group) a.push(i18n.t('ab.pGroup'));
    return a.length?a.join(' · '):i18n.t('ab.pPlain');
  }
  // ті самі властивості й ті самі дії, що були в меню «⋯» (16-dashboard.js): лише переїхали сюди
  function abPropsHTML(fk){
    const f=folders[fk]; if(!f) return '';
    let kids=[]; try{ kids=groupKids(fk); }catch(_){}
    const proj=f.role==='project', grp=(()=>{ try{ return isFolderGroup(fk); }catch(_){ return false; } })();
    const onPage=abOnPage(fk), feed=onPage&&lkView[fk]==='feed', pr=folderPrio(fk);
    let h=abSw('data-abp="pin"','pin',i18n.t('fmn.pinTop'),'',!!f.pinned)
      +abRow('data-abp="prio"','flag',i18n.t('fsh.prioTitle')+' · '+(pr?i18n.t('prio.'+pr):i18n.t('fmn.none')),i18n.t('fmn.prioSub'))
      +abSw('data-abp="project"','proj',i18n.t('fmn.t.project'),i18n.t('fmn.projSub'),proj);
    if(proj) h+=`<div class="fstatus-pick ab-status">${PROJECT_STATUSES.map(([s,n,c])=>`<button type="button" class="fst-opt ${(f.status||'active')===s?'on':''}" data-abstatus="${s}" style="--stc:${safeColor(c,'#5b8def')}">${i18n.has('ab.st.'+s)?i18n.t('ab.st.'+s):esc(n)}</button>`).join('')}</div>`
      +abRow('data-abp="due"','cal',f.due?i18n.t('fmn.dueIs',{d:esc(f.due)}):i18n.t('fmn.setDue'),'')
      +(f.due?abRow('data-abp="rmdue"','del',i18n.t('fmn.rmDue'),''):'');
    if(kids.length) h+=abSw('data-abp="asgroup"','group',i18n.t('fmn.asGroup'),i18n.t(f.group?'fmn.asGroupOn':'fmn.asGroupOff'),!!f.group);
    if(grp) h+=abRow('data-abp="gview"','type',i18n.t('fsh.gviewTitle')+' · '+i18n.t(GVIEW[gviewOf(fk)][0]),i18n.t('fmn.gviewSub'))
      +abRow('data-abp="ungroup"','ungroup',i18n.t('fmn.ungroup'),i18n.t('fmn.ungroupSub'));
    if(onPage) h+=abSw('data-abp="feed"','media',i18n.t('fmn.feed'),i18n.t('fmn.feedSub'),feed);
    if(window.upDevOn&&window.upDevOn()) h+=abRow('data-abp="sphere"','bld','Сфера · будівля в грі',f.sphere?'повʼязано · змінити чи прибрати':'не повʼязано');
    return h;
  }
  function abHTML(fk){
    const f=folders[fk]; if(!f) return '';
    const d=lkData(fk), have=['goal','habit','time','cal','money','chats'].filter(k=>d[k]).map(k=>i18n.t('ab.s.'+k));
    return `<div class="ab"><div class="ab-h"><span class="ab-ht"><b>${i18n.t('ab.title')}</b><small data-i18n-skip="1">${esc(String(f.name||'').slice(0,32))}</small></span>`
      +`<button type="button" class="ab-x" data-abx aria-label="${i18n.t('ab.close')}">${lkI('x')}</button></div>`
      +abSec('links',i18n.t('ab.links'),have.length?have.join(', '):i18n.t('ab.linksNone'),()=>abLinksHTML(fk,d))
      +abSec('look',i18n.t('ab.look'),i18n.t('ab.lookSub'),()=>abLookHTML(fk))
      +abSec('props',i18n.t('ab.props'),esc(abPropsSub(fk)),()=>abPropsHTML(fk))+`</div>`;
  }
  function lkRefresh(fk){
    try{ if(typeof window.__pgRender==='function') window.__pgRender(); }catch(_){}
    try{ renderPgLinks(); }catch(_){} try{ wgRefresh(); }catch(_){} try{ lkAsideSync(); }catch(_){}
    try{ if(abOnPage(fk)) fhBelowRender(fk); }catch(_){}   // пігулки під обкладинкою
  }
  // дія рядка: відкрити те місце, де цим керують (ті самі шторки, що й хаб)
  function lkOpen(fk,k,after){
    const g=(()=>{ try{ return wgFolderMission(fk); }catch(_){ return null; } })();
    if(k==='mission'){ if(g) moMissionPage(g,'path'); else lkPickMission(fk,after); }
    else if(k==='habit'){ if(g&&moOwnFolder(g.folderKey)&&!moTracker(g.folderKey)){ if(moAddTracker(g.folderKey,g)){ plToast(i18n.t('ab.trackerOn')); if(after) after(); } } else if(g) moMissionPage(g,'folder'); }
    else if(k==='time') plFolderAddBlock(fk);
    else if(k==='cal') calEventSheet(ymdLocal(),'',after,fk);
    else if(k==='money') wlFolderSheet(fk);
    else if(k==='chats') folderAddSheet(fk);
  }
  // привʼязати ціль без папки до цієї папки — так само, як «Папка цілі» в редакторі цілі
  function lkPickMission(fk,after){
    // лише місії зовсім без папки: folderKey на ще не завантажену папку — теж звʼязок, його не затираємо
    const free=(goalsData.goals||[]).filter(g=>g&&g.id&&jnStatus(g)!=='archive'&&!g.folderKey);
    if(!free.length){ plToast(i18n.t('ab.pickNone')); return; }
    jnOverlay(`<div class="jn-ed-h"><b>${i18n.t('ab.pickT')}</b><button data-jnx aria-label="${i18n.t('ab.close')}">✕</button></div>
      <small class="dy-fm-sub">${i18n.t('ab.pickSub')}</small>
      <div class="wd-pick">${free.map(g=>`<button data-lkg="${esc(g.id)}" style="--fc:${safeColor(g.color,'#7c8cff')}"><span>${safeEmoji(g.emoji,'🎯')}</span><b data-i18n-skip="1">${esc(String(g.name||i18n.t('ab.goal')).slice(0,40))}</b><small>${goalPct(g)}%</small></button>`).join('')}</div>`, ov=>{
      ov.querySelectorAll('[data-lkg]').forEach(b=>b.onclick=()=>{
        const g=(goalsData.goals||[]).find(x=>x&&String(x.id)===String(b.dataset.lkg)); if(!g||!moOwnFolder(fk)) return;
        if(g.folderKey){ ov.remove(); return; }   // поки шторка була відкрита, місія вже отримала папку
        g.folderKey=fk; saveGoals(); ov.remove(); plToast(i18n.t('ab.picked')); lkRefresh(fk); if(after) after();
      });
    });
  }
  // перемикач «показати в папці»: увімкнути — віджет у дошку віджетів (нема — нова дошка зверху); вимкнути — прибрати зі «Скасувати»
  function lkToggle(fk,k){
    const t=LK_W[k]; if(!t||!moOwnFolder(fk)) return;
    const key=lkKey(fk); if(!Array.isArray(boards[key])) boards[key]=[];
    const top=boards[key];
    if(lkShown(fk,k)){
      const removed=[];
      const strip=(arr,deep)=>{ for(let i=arr.length-1;i>=0;i--){ const x=arr[i]; if(!x) continue; if(x.type===t){ removed.push({arr,i,x}); arr.splice(i,1); } else if(deep&&x.type==='board'&&Array.isArray(x.children)) strip(x.children,false); } };
      strip(top,true); saveBoard(); lkRefresh(fk);
      try{ flowUndoToast(i18n.t('ab.wOff'),()=>{ removed.reverse().forEach(r=>{ if(!r.arr.some(y=>y&&y.id===r.x.id)) r.arr.splice(Math.min(r.i,r.arr.length),0,r.x); }); saveBoard(); lkRefresh(fk); }); }catch(_){}
    } else {
      let wb=lkWboard(fk);
      if(!wb){ wb={id:'wb'+Date.now().toString(36), type:'board', wboard:true, children:[]}; top.unshift(wb); }
      wb.children.push(wdInit({id:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)},t));
      saveBoard(); lkRefresh(fk); plToast(i18n.t('ab.wOn'));
    }
  }
  /* ── «Про папку»: відкрити, перемалювати, дії ── */
  const AB_ATTR=['data-absec','data-abp','data-lk','data-lktg','data-abl','data-abw','data-abstatus','data-abx'];
  // після перемальовування повертаємо фокус на ту саму кнопку — клавіатура й читач екрана не губляться
  function abSel(el){ for(const a of AB_ATTR){ if(el.hasAttribute(a)){ const v=el.getAttribute(a)||''; return '['+a+(v?'="'+v.replace(/[^\w-]/g,'')+'"':'')+']'; } } return ''; }
  function abPaint(host,fk,mode,scroller){
    const ae=document.activeElement, sel=(ae&&host.contains(ae))?abSel(ae):'', y=scroller?scroller.scrollTop:0;
    host.innerHTML=abHTML(fk); abBind(host,fk,mode);
    if(scroller) scroller.scrollTop=y;
    if(sel){ const el=host.querySelector(sel); if(el){ try{ el.focus({preventScroll:true}); }catch(_){} } }
  }
  function abBind(root,fk,mode){
    const q=(s,fn)=>root.querySelectorAll(s).forEach(b=>b.onclick=()=>fn(b));
    const sheet=mode==='sheet';
    q('[data-abx]',()=>abClose(fk));
    q('[data-absec]',b=>{ abSt.sec=abSt.sec===b.dataset.absec?'':b.dataset.absec; abSync(); });
    q('[data-abw]',()=>{ abSt.w=!abSt.w; abSync(); });
    // у шторці спершу закриваємо її: місце, куди веде звʼязок, відкривається на чистому екрані, а не під шторкою
    q('[data-lk]',b=>{ if(sheet) closeFolderMenu(); lkOpen(fk,b.dataset.lk,abSync); });
    q('[data-lktg]',b=>{ lkToggle(fk,b.dataset.lktg); abSync(); });
    q('[data-abl]',b=>{ if(sheet) closeFolderMenu();
      if(b.dataset.abl==='cover'){ try{ window.fhCoverSheet(fk); }catch(e){ console.error('cover',e); } }
      else { try{ window.fhLookSheet(fk,{after:()=>{ try{ renderDashboard(); }catch(_){} }}); }catch(e){ console.error('look',e); } } });
    q('[data-abp]',b=>abProp(fk,b.dataset.abp));
    q('[data-abstatus]',b=>{ const f=folders[fk]; if(!f) return; f.status=b.dataset.abstatus; saveFolders(); renderDashboard(); abSync(); try{ window.platform.haptic('select'); }catch(_){} });
  }
  function abProp(fk,a){
    const f=folders[fk]; if(!f) return;
    const hap=()=>{ try{ window.platform.haptic('select'); }catch(_){} };
    if(a==='pin'){ f.pinned=!f.pinned; saveFolders(); renderDashboard(); abSync(); hap(); return; }
    if(a==='project'){ f.role=(f.role==='project')?'area':'project'; if(f.role==='project'&&!f.status) f.status='active';
      saveFolders(); renderDashboard(); abSync(); hap(); return; }
    if(a==='asgroup'){ if(f.group) delete f.group; else f.group=true; saveFolders(); renderDashboard(); abSync(); hap(); return; }
    if(a==='rmdue'){ f.due=''; saveFolders(); renderDashboard(); abSync(); return; }
    if(a==='feed'){ const fv=(typeof fhView==='function')?fhView(fk):'doc'; fmSetView(fk,lkView[fk]==='feed'?fv:'feed'); abSync(); hap(); return; }
    abSt.from=fk;   // пріоритет і вигляд групи — підшторки; їхнє «‹ Назад» повертає сюди, а не в меню «⋯» (fmReturn, 16-dashboard.js)
    folderAction(fk,a);
  }
  // «‹ Назад» із підшторки: true — повернулись у «Про папку»
  function abBack(fk){
    if(!fk||abSt.from!==fk) return false;
    if(abOnPage(fk)&&window.innerWidth>=1180&&abAsideOn(fk)){ closeFolderMenu(); abSync(); }
    else { abSt.sec='props'; abSheet(fk); }
    return true;
  }
  function abForget(){ abSt.from=''; }
  function abSheet(fk){
    if(!folders[fk]) return;
    fgSheet(`<div class="fmenu-grip"></div><div data-abbody>${abHTML(fk)}</div>`, m=>{ m.classList.add('ab-ov'); m.dataset.ab=fk; abBind(m,fk,'sheet'); });
  }
  // відкрити «Про папку»: на ноутбуці у відкритій папці — панель праворуч, інакше шторка
  function abOpen(fk,sec){
    if(!fk||!folders[fk]) return;
    if(sec) abSt.sec=sec;
    if(abOnPage(fk)&&window.innerWidth>=1180){ try{ localStorage.setItem('lkAsideHidden','0'); }catch(_){} closeFolderMenu(); lkAsideSync();
      const a=document.getElementById('lkAside'), h=a&&a.querySelector('.ab-sec.open .ab-sh,.ab-x'); if(h){ try{ h.focus({preventScroll:true}); }catch(_){} }
      return; }
    abSheet(fk);
  }
  // кнопка ⓘ у шапці: на ноутбуці ховає й показує панель, на телефоні відкриває шторку
  function abToggle(fk){
    if(abOnPage(fk)&&window.innerWidth>=1180&&abAsideOn(fk)){ abClose(fk); return; }
    abOpen(fk);
  }
  function abClose(fk){
    abSt.from='';
    const m=document.getElementById('fmenuSheet'); if(m&&m.dataset.ab) closeFolderMenu();
    if(abAsideOn(fk)){ try{ localStorage.setItem('lkAsideHidden','1'); }catch(_){} lkAsideSync();
      const b=document.querySelector('#pgHero [data-fh="about"]'); if(b){ try{ b.focus({preventScroll:true}); }catch(_){} } }
  }
  // перемалювати все, що показує «Про папку»: шторку, панель і пігулки під обкладинкою
  function abSync(){
    const m=document.getElementById('fmenuSheet');
    if(m&&m.dataset.ab){ const fk=m.dataset.ab, body=m.querySelector('[data-abbody]');
      if(!folders[fk]||!body) closeFolderMenu(); else abPaint(body,fk,'sheet',m.querySelector('.fmenu-in')); }
    try{ lkAsideSync(); }catch(_){}
    try{ const fk=pgFolderKey(); if(fk&&typeof fhBelowRender==='function'){ fhBelowRender(fk); lkSig=fk+'|'+lkPillsHTML(fk); } }catch(_){}
  }
  /* Звʼязки міняються не лише тут: блок додають у Планері, подію — в календарі, запис — у Гаманці. Усі ті шторки —
     прямі діти body, тож стежимо лише за ними: шторка закрилась → звіряємо «підпис» пігулок і перемальовуємо, якщо він інший.
     Нічого не пише; за всім документом не стежимо (це було б дорого на кожну літеру в нотатці). */
  let lkSig='', lkWt=0;
  function lkWatch(){
    let fk=''; try{ const sp=document.getElementById('scr-page'); fk=(sp&&sp.classList.contains('active'))?pgFolderKey():''; }catch(_){}
    if(!fk) return;
    let sig=''; try{ sig=fk+'|'+lkPillsHTML(fk); }catch(_){ return; }
    if(sig!==lkSig) abSync();
  }
  try{ new MutationObserver(recs=>{ if(recs.some(r=>r.removedNodes&&r.removedNodes.length)){ clearTimeout(lkWt); lkWt=setTimeout(lkWatch,80); } }).observe(document.body,{childList:true}); }catch(_){}
  // renderDashboard кличе це після кожної зміни папок: панель не показує застарілого (підшторка могла закритись без «Назад»)
  let abT=0;
  function abSoon(){ clearTimeout(abT); abT=setTimeout(()=>{ try{ if(document.getElementById('lkAside')||document.querySelector('#fmenuSheet[data-ab]')) abSync(); }catch(_){} },0); }
  function lkSheet(fk){ abOpen(fk,'links'); }   // стара назва: «Звʼязки» тепер розділ «Про папку»
  /* ноутбук (≥1180px): «Про папку» панеллю праворуч від документа. Типово схована (18.12.2026): відкриває кнопка ⓘ
     у шапці папки чи пігулка, ховає ✕ або та сама ⓘ. Памʼятає цей пристрій (lkAsideHidden: '0' — показувати). */
  function lkAsideSync(){
    const scr=document.getElementById('scr-page'); if(!scr) return;
    let fk=''; try{ fk=pgFolderKey(); }catch(_){}
    let a=document.getElementById('lkAside');
    const old=document.getElementById('lkShowBtn'); if(old) old.remove();   // кнопку «‹ Звʼязки» біля ⋯ замінила ⓘ у шапці
    const wide=window.innerWidth>=1180&&scr.classList.contains('active')&&!!fk&&moOwnFolder(fk);
    let open=false; try{ open=localStorage.getItem('lkAsideHidden')==='0'; }catch(_){}
    const on=!!(wide&&open);
    document.querySelectorAll('#pgHero [data-fh="about"],#fhBar [data-fhb="about"]').forEach(b=>b.setAttribute('aria-expanded',on?'true':'false'));
    if(!on){ if(a) a.remove(); scr.classList.remove('lk-has'); return; }
    if(!a){ a=document.createElement('aside'); a.id='lkAside'; scr.appendChild(a); }
    a.setAttribute('aria-label',i18n.t('ab.title'));
    scr.classList.add('lk-has'); a.dataset.fk=fk;
    a.inert=document.body.classList.contains('ai-open')&&!document.body.matches('.aiw-side,.aiw-mini');   // під вікном AI Core не ловить Tab і не читається вголос; панель збоку й міні-вікно застосунок не закривають
    abPaint(a,fk,'aside',a);
  }
  try{ window.addEventListener('resize',()=>{ clearTimeout(window.__lkRz); window.__lkRz=setTimeout(lkAsideSync,150); }); }catch(_){}

  /* ════════ «Стрічка папки» (нічний макет №3, 10.10.2026): вибір «Документ · Стрічка» у меню ⋯ документа (16-dashboard.js).
     Стрічка — усе, що сталось у папці за 30 днів, по днях: записи Гаманця, виконані блоки Планера, позначки звички,
     події календаря, повідомлення привʼязаних чатів, нові записи документа. Лише читання; режим — у памʼяті. ── */
  const lkView={};   // fk → 'doc' | 'feed' (не зберігається)
  function lkFeedItems(fk){
    const out=[], td=ymdLocal(), from=(()=>{ const d=new Date(); d.setDate(d.getDate()-30); return ymdLocal(d); })();
    const add=(ds,t,ic,title,sub,cls)=>{ if(/^\d{4}-\d{2}-\d{2}$/.test(ds||'')&&ds>=from&&ds<=td) out.push({ds,t:+t||0,ic,title,sub:sub||'',cls:cls||''}); };
    const dsOf=ms=>{ const d=new Date(ms); return isNaN(d)?'':ymdLocal(d); };
    try{ (finOps||[]).forEach(o=>{ if(!o||String(o.folderKey||'')!==String(fk)) return; const inc=o.type==='in';
      add(String(o.date||''),0,inc?'＋':'−',(inc?'+':'−')+money(+o.amount||0,o.cur||undefined),o.label||(inc?'Дохід':'Витрата'),inc?'in':'out'); }); }catch(_){}
    try{ for(let i=0;i<=30;i++){ const d=new Date(); d.setDate(d.getDate()-i); const ds=ymdLocal(d);
      plBlocksDisplay(ds).forEach(b=>{ if(b&&b.done&&inFolderBlock(b,fk)){ const h=Math.max(0,Math.min(plBlockEnd(b),24)-(+b.h||0));
        add(ds,(+b.h||0)*3600e3,'⏱','Блок виконано · '+String(b.t||'Блок'),plHM(+b.h||0)+' · '+String(Math.round(h*10)/10).replace('.',',')+' год','done'); } });
      calEventsOn(ds,fk).forEach(e=>add(ds,1,'★',String(e.t||'Подія'),'подія календаря','ev')); } }catch(_){}
    try{ const g=wgFolderMission(fk), tr=g&&moOwnFolder(g.folderKey)?moTracker(g.folderKey):null;
      if(tr) Object.keys(tr.marks||{}).forEach(ds=>{ if(moMarked(tr,ds)) add(ds,2,'🔥','Звичку відмічено',String(g.name||i18n.t('ab.goal')),'hab'); }); }catch(_){}
    try{ chatsForFolder(fk).forEach(c=>{ (boards[chatBk(c.id)]||[]).forEach(b=>{ if(!b||b.type==='divider') return; const t=chTimeOf(b); if(!t) return;
      add(dsOf(t),t,'💬',String(c.name||'Чат'),chatPreview(b),'chat'); }); }); }catch(_){}
    try{ (Array.isArray(boards[fk])?boards[fk]:[]).forEach(b=>{ if(!b||!/^(note|task|h1|h2|h3|bullet|num)$/.test(b.type)) return; const t=chTimeOf(b), tx=String(txtPlain(b)).trim(); if(!t||!tx) return;
      add(dsOf(t),t,b.type==='task'?(b.done?'☑':'☐'):'📝',b.type==='task'?(b.done?'Завдання виконано':'Нове завдання'):'Запис у документі',tx,'doc'); }); }catch(_){}
    return out.sort((a,b)=>a.ds<b.ds?1:a.ds>b.ds?-1:b.t-a.t).slice(0,80);
  }
  function txtPlain(b){ try{ return chTxt(b); }catch(_){ return String(b.text||b.title||''); } }
  function lkFeedHTML(fk){
    const items=lkFeedItems(fk), td=ymdLocal();
    if(!items.length) return `<div class="lkf"><div class="dy-empty"><b>Стрічка поки порожня</b><span>Тут зʼявиться все, що відбувається з папкою: блоки Планера, гроші, звичка, події, чати й нові записи.</span></div></div>`;
    let h='<div class="lkf">', cur='';
    items.forEach(x=>{ if(x.ds!==cur){ cur=x.ds; h+=`<div class="lkf-day">${x.ds===td?'Сьогодні':esc(dyDayTitle(x.ds))}</div>`; }
      h+=`<div class="lkf-it ${x.cls}"><span class="lkf-ic">${esc(x.ic)}</span><span class="lkf-tx"><b data-i18n-skip="1">${esc(String(x.title).slice(0,80))}</b>${x.sub?`<small data-i18n-skip="1">${esc(String(x.sub).slice(0,120))}</small>`:''}</span></div>`; });
    return h+'</div>';
  }
  // показати / сховати документ і стрічку; викликається з renderPgLinks
  function lkViewApply(fk){
    const scr=document.getElementById('scr-page'); if(!scr) return;
    const ed=document.getElementById('pgEditor'), host=document.getElementById('pgLinks');
    let feed=document.getElementById('lkFeed');
    const on=!!fk&&lkView[fk]==='feed';
    scr.classList.toggle('lk-feedmode',on);
    if(!on){ if(feed) feed.remove(); if(ed) ed.hidden=false; return; }
    if(!feed){ feed=document.createElement('div'); feed.id='lkFeed'; if(host&&host.parentNode) host.parentNode.insertBefore(feed,host.nextSibling); else scr.appendChild(feed); }
    feed.innerHTML=lkFeedHTML(fk); if(ed) ed.hidden=true;
  }

  /* ════════ Дерево папок у бічному меню ноутбука (нічний макет №8) ════════
     Під пунктом «Папки»: папки верхнього рівня, групи розгортаються (Фінанси → YouTube…), відкрита папка підсвічена.
     Лише читає folders/order; тап — та сама навігація, що й на Огляді. Розгорнуті групи — у памʼяті. */
  const dsbOpen=Object.create(null);
  // дерево під «Папки» можна згорнути (стрілка ˅); вибір — на пристрої (зручність вигляду, не дані)
  let dsbTreeHidden=false; try{ dsbTreeHidden=localStorage.getItem('dsbTreeHidden')==='1'; }catch(_){}   // без прототипу: ключ папки «constructor» не вдаватиме розгорнуту групу
  function dsbTreeHTML(){
    let cur=''; try{ const s=document.getElementById('scr-page'); if(s&&s.classList.contains('active')) cur=pgFolderKey()||''; }catch(_){}
    const vis=k=>folders[k]&&(typeof folderVisible!=='function'||folderVisible(k));
    const oldWorkOff=typeof rfInstalled==='function'&&!!rfInstalled('robota');   // є готова «Робота» — заводську не показуємо
    let tops=[]; try{ tops=topFolderKeys().filter(vis).filter(k=>!(oldWorkOff&&k==='work')); }catch(_){ return ''; }
    if(!tops.length) return '';
    const row=(k,lvl)=>{ const f=folders[k], kids=childFolderKeys(k).filter(vis), open=!!dsbOpen[k]||(cur&&kids.includes(cur));
      return `<div class="dsbt-r${k===cur?' on':''}" style="--lvl:${lvl}">
        ${kids.length?`<button class="dsbt-tw${open?' open':''}" data-dsbtw="${esc(k)}" aria-label="${i18n.t(open?'tree.collapse':'tree.expand',{n:esc(String(f.name||i18n.t('aic.folderDflt')).slice(0,30))})}" aria-expanded="${open}">›</button>`:'<span class="dsbt-tw sp"></span>'}
        <button class="dsbt-b" data-dsbt="${esc(k)}" style="--c:${safeColor(f.c,'#6a7dff')}"><span class="dsbt-ic"><svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></span><span class="dsbt-n" data-i18n-skip="1">${prioDot(k)}${esc(String(f.name||'Папка').slice(0,40))}</span></button>
        <button class="dsbt-more" data-dsbtmore="${esc(k)}" aria-label="${i18n.t('tree.cfg',{n:esc(String(f.name||i18n.t('aic.folderDflt')).slice(0,30))})}" title="${i18n.t('tree.cfgT')}">⋯</button></div>`
        +(kids.length&&open&&lvl<2?kids.map(ck=>row(ck,lvl+1)).join(''):''); };
    tops=tops.slice(0,40);
    // є пріоритети — верхній рівень розкладаємо секціями «Високий / Середній / Низький / Без пріоритету»
    if(!tops.some(k=>folderPrio(k))) return tops.map(k=>row(k,0)).join('');
    return FPRIO_ORDER.concat(['']).map(p=>{ const ks=tops.filter(k=>folderPrio(k)===p); if(!ks.length) return '';
      return `<div class="dsbt-sec"${p?` style="--pc:${FPRIO[p][1]}"`:''}>${p?FPRIO[p][0]:'Без пріоритету'}</div>`+ks.map(k=>row(k,0)).join(''); }).join('');
  }
  i18n.onChange(()=>{ try{ dsbTreeSync(); }catch(_){} });   // мову змінили — дерево папок у бічній панелі
  function dsbTreeSync(){
    if(window.innerWidth<1024) return;
    const nav=document.querySelector('#desktopSidebar .dsb-nav'), fb=nav&&nav.querySelector('.dsb-i[data-dnav="folders"]'); if(!fb) return;
    let t=document.getElementById('dsbTree');
    // «Папки» і стрілка — сусіди в одній обгортці: кнопка всередині кнопки ламає клавіатуру й читач екрана (аудит 14.12.2026)
    let fw=fb.parentElement; if(!fw.classList.contains('dsb-fw')){ fw=document.createElement('div'); fw.className='dsb-fw'; fb.insertAdjacentElement('beforebegin',fw); fw.appendChild(fb); }
    if(!t){ t=document.createElement('div'); t.id='dsbTree'; t.className='dsb-tree'; t.setAttribute('role','group'); t.setAttribute('aria-label',i18n.t('nav.folders')); fw.insertAdjacentElement('afterend',t); }
    // стрілка біля «Папки»: згорнути / розгорнути дерево
    let tw=fw.querySelector('.dsb-tw');
    if(!tw){ tw=document.createElement('button'); tw.type='button'; tw.className='dsb-tw';
      tw.onclick=e=>{ e.stopPropagation(); dsbTreeHidden=!dsbTreeHidden; try{ localStorage.setItem('dsbTreeHidden',dsbTreeHidden?'1':'0'); }catch(_){} dsbTreeSync(); };
      fw.appendChild(tw); }
    tw.textContent='˅'; tw.classList.toggle('shut',dsbTreeHidden);
    tw.setAttribute('aria-label',i18n.t(dsbTreeHidden?'tree.show':'tree.hide')); tw.setAttribute('aria-expanded',String(!dsbTreeHidden));
    // згорнуто: лишається лише відкрита папка (щоб було видно, де ти)
    let curK=''; try{ const sp=document.getElementById('scr-page'); if(sp&&sp.classList.contains('active')) curK=pgFolderKey()||''; }catch(_){}
    if(dsbTreeHidden){ const f=curK&&folders[curK];
      t.innerHTML=f?`<div class="dsbt-r on" style="--lvl:0"><span class="dsbt-tw sp"></span><button class="dsbt-b" data-dsbt="${esc(curK)}" style="--c:${safeColor(f.c,'#6a7dff')}"><span class="dsbt-ic"><svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></span><span class="dsbt-n" data-i18n-skip="1">${esc(String(f.name||'Папка').slice(0,40))}</span></button></div>`:'';
    } else t.innerHTML=dsbTreeHTML();
    t.querySelectorAll('[data-dsbtw]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.dsbtw; dsbOpen[k]=!(b.classList.contains('open')); dsbTreeSync(); });
    // «⋯» біля папки — те саме меню, що й усередині: пріоритет, колір, назва, група, видалення (16.10.2026)
    t.querySelectorAll('[data-dsbtmore]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.dsbtmore; if(folders[k]) openFolderMenu(k); });
    t.querySelectorAll('[data-dsbt]').forEach(b=>b.onclick=()=>{ const k=b.dataset.dsbt; if(!folders[k]) return;
      try{ if(typeof isFolderGroup==='function'&&isFolderGroup(k)&&typeof openGroupAsChosen==='function'){ dsbOpen[k]=true; openGroupAsChosen(k); dsbTreeSync(); return; } }catch(_){}
      try{ goFolder(k); }catch(_){} });
    if(!dsbTreeHidden) dsbDragBind(t,fb);
  }
  /* Перетягування в дереві (ноутбук, мишка): на папку — лягає всередину; на «Папки» — виходить на головну.
     Ті самі правила, що й на головній (16-dashboard.js): не в себе, не у власну підпапку; «Робота» й проєкти не рухаються. */
  let dsbDragKey='';
  function dsbCanDrop(src,dst){
    if(!src||!folders[src]||src==='work') return false;
    if(dst==='') return !!(folders[src].parent&&folders[folders[src].parent]);
    if(!folders[dst]||dst===src||dst==='work') return false;
    if((folders[src].parent||'')===dst) return false;
    return !isDescendantFolder(dst,src);
  }
  function dsbMove(src,dst){
    const prev=(folders[src]&&folders[src].parent)||'';
    moveFolderTo(src,dst); if(dst) dsbOpen[dst]=true; dsbTreeSync();
    try{ window.platform.haptic('success'); }catch(_){}
    try{ if(window.flowUndoToast&&folders[src]) window.flowUndoToast(dst&&folders[dst]?('Покладено в «'+folders[dst].name+'»'):'Винесено на головну', ()=>{ moveFolderTo(src,prev); dsbTreeSync(); }); }catch(_){}
  }
  function dsbDragBind(t,fb){
    const clear=()=>{ document.querySelectorAll('.dsbt-into').forEach(e=>e.classList.remove('dsbt-into')); };
    t.querySelectorAll('[data-dsbt]').forEach(b=>{ const k=b.dataset.dsbt; if(!folders[k]||k==='work') return;
      b.draggable=true;
      b.ondragstart=e=>{ dsbDragKey=k; try{ e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain',String(folders[k].name||'')); }catch(_){} document.body.classList.add('dsbt-dragging'); };
      b.ondragend=()=>{ dsbDragKey=''; clear(); document.body.classList.remove('dsbt-dragging'); };
    });
    t.querySelectorAll('.dsbt-r').forEach(r=>{ const b=r.querySelector('[data-dsbt]'); if(!b) return; const k=b.dataset.dsbt;
      r.ondragover=e=>{ if(!dsbCanDrop(dsbDragKey,k)) return; e.preventDefault(); try{ e.dataTransfer.dropEffect='move'; }catch(_){} if(!r.classList.contains('dsbt-into')){ clear(); r.classList.add('dsbt-into'); } };
      r.ondragleave=e=>{ if(!r.contains(e.relatedTarget)) r.classList.remove('dsbt-into'); };
      r.ondrop=e=>{ e.preventDefault(); const src=dsbDragKey; clear(); if(dsbCanDrop(src,k)) dsbMove(src,k); };
    });
    if(fb&&!fb.__dsbDrop){ fb.__dsbDrop=1;
      fb.addEventListener('dragover',e=>{ if(!dsbCanDrop(dsbDragKey,'')) return; e.preventDefault(); clear(); fb.classList.add('dsbt-into'); });
      fb.addEventListener('dragleave',e=>{ if(!fb.contains(e.relatedTarget)) fb.classList.remove('dsbt-into'); });
      fb.addEventListener('drop',e=>{ const src=dsbDragKey; if(!dsbCanDrop(src,'')) return; e.preventDefault(); clear(); dsbMove(src,''); });
    }
  }
  try{ window.addEventListener('resize',()=>{ clearTimeout(window.__dsbRz); window.__dsbRz=setTimeout(dsbTreeSync,200); }); }catch(_){}
  try{ document.addEventListener('flowsync',()=>{ try{ dsbTreeSync(); }catch(_){} }); }catch(_){}

