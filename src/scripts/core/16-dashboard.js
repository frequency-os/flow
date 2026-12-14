  /* ============ DASHBOARD RENDER ============ */
  /* Вигляд папок на Огляді (06.10.2026): Галерея (за замовчуванням) · Секції ·
     Бенто — обкладинки на всю плитку (.fc3); Список і Журнал — колишні .fc2.
     Вибір — у шторці ⚙ (openFolderViewSheet). Старе 'grid' (і ще давніші
     cover/compact/deck) читаємо як «Галерею» лише в памʼяті: при старті нічого
     не переписуємо, ключ зміниться, коли людина сама вибере вигляд. */
  const FV_ORDER=['gallery','sections','bento','rows','list','mag'];
  const FV_NAME={gallery:'Галерея', sections:'Секції', bento:'Бенто', rows:'Рядки', list:'Список', mag:'Журнал'};   // rows — нічний макет №4 (10.10.2026)
  const FV_COVER=['gallery','sections','bento'];
  function fvNorm(v){ return FV_ORDER.includes(v) ? v : (v==='grid'||v==='cover'||v==='compact'||v==='deck') ? 'gallery' : null; }
  let homeFolderView='gallery';
  try{ const sv=fvNorm(localStorage.getItem('folderview')); if(sv) homeFolderView=sv; }catch(_){}
  prefCatchup('folderview', v=>{ const n=fvNorm(v); if(n){ homeFolderView=n; try{ renderDashboard(); }catch(_){} } });
  /* розмір плиток (s/m/l), порядок (вручну/за назвою), фото на всю плитку —
     одним легким налаштуванням 'folderopts' (prefSet: сирий ключ + копія в хмарі) */
  const FOPT_DEF={size:'m', sort:'manual', covers:1};
  function foptParse(raw){
    let o={}; try{ o=JSON.parse(raw||'{}')||{}; }catch(_){}
    return { size:['s','m','l'].includes(o.size)?o.size:'m',
             sort:(o.sort==='name'||o.sort==='prio')?o.sort:'manual',
             covers:o.covers===0?0:1 };
  }
  let folderOpts=Object.assign({},FOPT_DEF);
  try{ folderOpts=foptParse(localStorage.getItem('folderopts')); }catch(_){}
  prefCatchup('folderopts', v=>{ folderOpts=foptParse(v); try{ renderDashboard(); }catch(_){} });
  function setFolderOpt(k,v){
    folderOpts[k]=v;
    try{ prefSet('folderopts', JSON.stringify(folderOpts)); }catch(_){}
    renderDashboard();
    try{ window.platform.haptic('select'); }catch(_){}
  }
  function applyFolderViewIcon(){
    const b=document.getElementById('folderLookBtn');
    if(b) b.setAttribute('aria-label',i18n.t('fold.viewAria',{name:i18n.t('fold.v.'+homeFolderView)}));
  }
  i18n.onChange(()=>{ try{ renderDashboard(); }catch(_){} });   // мову змінено — плитки й підписи папок перемальовуємо
  function setFolderView(v){
    if(!FV_ORDER.includes(v)||v===homeFolderView){ applyFolderViewIcon(); return; }
    homeFolderView=v;
    try{ prefSet('folderview', homeFolderView); }catch(_){}
    applyFolderViewIcon(); renderDashboard();
    try{ window.platform.haptic('select'); }catch(_){}
  }

  const R=20, C=2*Math.PI*R;

  /* ===== Перетягування папок (long-press → reorder / вкласти) ===== */
  function moveOrderItem(key, beforeKey){
    const arr=order.filter(x=>x!==key);
    if(beforeKey==null){ arr.push(key); }
    else { const i=arr.indexOf(beforeKey); if(i<0) arr.push(key); else arr.splice(i,0,key); }
    order=arr;
  }

  function enableFolderDrag(grid){
    let st=null, holdTimer=null, startedKey=null, startCard=null;
    let startX=0, startY=0, armed=false, pid=null;
    let rafId=0, lastX=0, lastY=0, cardRects=null;
    const LONG=300, JITTER=10;
    /* «покласти всередину» — лише після утримання над папкою (21.11.2026): раніше вся середина
       плитки (28–72%) одразу клала папку всередину, і при перестановці папки «зникали» */
    const INTO_HOLD=600;

    function cancelPending(){ if(holdTimer){ clearTimeout(holdTimer); holdTimer=null; } startedKey=null; startCard=null; armed=false; }

    // кешуємо прямокутники карток один раз на старті drag (не на кожен рух)
    function snapshotRects(){
      cardRects=[];
      grid.querySelectorAll('.fcard[data-fkey]').forEach(c=>{
        cardRects.push({ key:c.dataset.fkey, el:c, r:c.getBoundingClientRect() });
      });
    }
    function cardAt(x,y){
      if(!cardRects) return null;
      for(const it of cardRects){ const r=it.r;
        if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom) return it; }
      return null;
    }
    // підказка один раз за сеанс: що робить перетягування
    let hinted=false;
    function dragHint(){ if(hinted) return; hinted=true; try{ (window.__flowToast||function(){})(i18n.t('fold.dragHint')); }catch(_){} }
    // напис угорі екрана, поки палець тримає папку над іншою: плитку-ціль закриває «привид»
    function intoPill(name){
      let p=document.getElementById('fdropPill');
      if(name==null){ if(p) p.remove(); return; }
      if(!p){ p=document.createElement('div'); p.id='fdropPill'; p.className='fdrop-pill'; p.setAttribute('role','status'); document.body.appendChild(p); }
      p.textContent=i18n.t('fold.dropInto',{name:name});
    }
    function begin(card,x,y){
      const key=card.dataset.fkey; if(!key) return;
      const rect=card.getBoundingClientRect();
      const ghost=card.cloneNode(true); ghost.classList.add('fdrag-ghost');
      ghost.style.width=rect.width+'px'; ghost.style.height=rect.height+'px';
      ghost.style.willChange='transform';
      document.body.appendChild(ghost);
      const line=document.createElement('div'); line.className='fdrop-line'; line.style.display='none'; grid.appendChild(line);
      st={ key, card, ghost, line, offX:x-rect.left, offY:y-rect.top, mode:null, targetKey:null, lift:false, hoverKey:null, hoverAt:0, dwellT:0 };
      card.classList.add('fdrag-src'); grid.classList.add('fdragging');
      snapshotRects();
      try{ window.platform.haptic('medium'); }catch(_){}
      lastX=x; lastY=y; scheduleFrame();
    }
    function scheduleFrame(){ if(!rafId) rafId=requestAnimationFrame(frame); }
    function frame(){
      rafId=0; if(!st) return;
      // 1) рух ghost — лише трансформ (GPU)
      const tx=lastX-st.offX, ty=lastY-st.offY;
      st.ghost.style.transform=`translate3d(${tx}px,${ty}px,0) scale(1.06) rotate(-1.5deg)`;
      // 2) визначення цілі — з кешу прямокутників
      const it=cardAt(lastX,lastY);
      const prevTarget=st.targetKey, prevMode=st.mode;
      st.mode=null; st.targetKey=null;
      let intoEl=null, lineStyle=null;
      let centerKey=null;
      if(it && it.key!==st.key){
        const okey=it.key, r=it.r, relX=(lastX-r.left)/r.width;
        const forbidden=isDescendantFolder(okey, st.key);
        if(!forbidden && relX>0.28 && relX<0.72){
          centerKey=okey;
          // щойно наїхали на середину — засікаємо час і будимо кадр, коли мине INTO_HOLD (палець може стояти)
          if(st.hoverKey!==okey){ st.hoverKey=okey; st.hoverAt=Date.now(); clearTimeout(st.dwellT); st.dwellT=setTimeout(scheduleFrame, INTO_HOLD+20); }
          if(Date.now()-st.hoverAt>=INTO_HOLD){ st.mode='into'; st.targetKey=okey; intoEl=it.el; }
        }
        // «За назвою» порядок задає абетка — переставляти нема чого (вкласти в папку можна)
        if(st.mode!=='into' && folderOpts.sort==='manual' && (folders[okey].parent||'')===(folders[st.key].parent||'')){
          const before=relX<0.5; st.mode='reorder'; st.targetKey=before?okey:nextAfterCached(okey);
          const gr=grid.getBoundingClientRect();
          lineStyle={ top:(r.top-gr.top+r.height*0.15), height:(r.height*0.7),
                      left:((before?r.left:r.right)-gr.left-1.5) };
        }
      }
      if(!centerKey && st.hoverKey){ st.hoverKey=null; clearTimeout(st.dwellT); }
      // оновлюємо підсвітку лише коли вона змінилась
      if(prevTarget!==st.targetKey || prevMode!==st.mode){
        grid.querySelectorAll('.fdrop-into').forEach(e=>e.classList.remove('fdrop-into'));
        if(intoEl) intoEl.classList.add('fdrop-into');
        st.ghost.classList.toggle('fdrag-into', st.mode==='into');
        intoPill(st.mode==='into' && folders[st.targetKey] ? String(folders[st.targetKey].name||'') : null);
        if(st.mode==='into'){ try{ window.platform.haptic('select'); }catch(_){} }
      }
      if(lineStyle){ st.line.style.display='block'; st.line.style.width='3px';
        st.line.style.top=lineStyle.top+'px'; st.line.style.height=lineStyle.height+'px'; st.line.style.left=lineStyle.left+'px'; }
      else { st.line.style.display='none'; }
    }
    function nextAfterCached(okey){
      const i=cardRects.findIndex(c=>c.key===okey);
      return (i>=0&&i+1<cardRects.length)?cardRects[i+1].key:null;
    }
    function finish(commit){
      if(!st){ cancelPending(); return; }
      if(rafId){ cancelAnimationFrame(rafId); rafId=0; }
      const {key,card,ghost,line,mode,targetKey}=st;
      clearTimeout(st.dwellT); intoPill(null);
      try{ghost.remove();}catch(_){} try{line.remove();}catch(_){}
      card.classList.remove('fdrag-src'); grid.classList.remove('fdragging');
      grid.querySelectorAll('.fdrop-into').forEach(e=>e.classList.remove('fdrop-into'));
      st=null; cardRects=null; window.__folderDragJustEnded=Date.now();
      if(commit && mode==='into' && targetKey){ try{window.platform.haptic('success');}catch(_){}
        /* відпустили посередині іншої плитки — папка лягає всередину; без «Скасувати» це було мовчки (10.10.2026) */
        const prevParent=(folders[key]&&folders[key].parent)||'';
        const prevGroup=!!(folders[targetKey]&&folders[targetKey].group);
        if(folders[targetKey]) folders[targetKey].group=true;   // зібрали дві папки з Огляду — це група (21.11.2026)
        moveFolderTo(key,targetKey);
        try{ hideFolderHint(); if(window.flowUndoToast&&folders[key]&&folders[targetKey]) window.flowUndoToast(i18n.t('fold.putInto',{name:folders[targetKey].name}), ()=>{ if(folders[targetKey]&&!prevGroup) delete folders[targetKey].group; moveFolderTo(key,prevParent); }, 7000); }catch(_){}
        return; }
      if(commit && mode==='reorder'){ try{window.platform.haptic('light');}catch(_){} moveOrderItem(key,targetKey); saveFolders(); renderDashboard(); return; }
      renderDashboard();
    }

    grid.addEventListener('pointerdown',e=>{
      if(e.target.closest('.fmenu')||e.target.closest('.fadd')||e.target.closest('.fc3-photo')) return;
      // ручка перетягування — миттєвий старт без утримання
      const handle=e.target.closest('.fdrag-handle');
      const card=e.target.closest('.fcard[data-fkey]'); if(!card||!grid.contains(card)) return;
      startedKey=card.dataset.fkey; startCard=card; startX=e.clientX; startY=e.clientY; pid=e.pointerId;
      if(handle){
        armed=true;
        try{grid.setPointerCapture(pid);}catch(_){}
        begin(card,e.clientX,e.clientY);
        e.preventDefault(); e.stopPropagation();
        return;
      }
      armed=false;
      holdTimer=setTimeout(()=>{ holdTimer=null; if(startedKey){ armed=true; try{window.platform.haptic('light');}catch(_){} dragHint(); } }, LONG);
    });
    grid.addEventListener('pointermove',e=>{
      if(st){ e.preventDefault(); lastX=e.clientX; lastY=e.clientY; scheduleFrame(); return; }
      if(!startedKey) return;
      const dx=Math.abs(e.clientX-startX), dy=Math.abs(e.clientY-startY);
      if(armed){ if(dx>3||dy>3){ try{grid.setPointerCapture(pid);}catch(_){} begin(startCard,e.clientX,e.clientY); } }
      else if(dx>JITTER||dy>JITTER){ cancelPending(); }
    },{passive:false});
    /* iPhone вирішує «гортати сторінку» ще на дотику, і touch-action, увімкнений пізніше, не діє — жест забирала прокрутка
       (папки «не перетягувались»). Після довгого натиску гасимо прокрутку самі: touchmove не пасивний (12.10.2026). */
    grid.addEventListener('touchmove',e=>{ if(st||armed) e.preventDefault(); },{passive:false});
    grid.addEventListener('contextmenu',e=>{ if(e.target.closest('.fcard[data-fkey]')) e.preventDefault(); });
    grid.addEventListener('pointerup',()=>{ if(st) finish(true); else cancelPending(); });
    grid.addEventListener('pointercancel',()=>{ if(st) finish(false); else cancelPending(); });
  }

  /* ════════ ОБКЛАДИНКИ: Галерея · Секції · Бенто (06.10.2026) ════════
     Фото на всю плитку, назва на матовому склі. Папка без фото — кольорова
     обкладинка з великою іконкою і кнопкою «фото» (одразу вибір знімка).
     Ліву колонку проєктів прибрано: проєкти — «Ще → Проєкти» і шторка ⚙. */
  const FC3_IC={
    pin:'<path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 13v7"/>',
    cam:'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'
  };
  function fc3Svg(n){ return '<svg class="fc3-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(FC3_IC[n]||'')+'</svg>'; }
  // підпис під назвою: лише те, що справді щось каже («0 активних» — шум)
  function fc3Meta(k,f){
    const n=isFolderGroup(k)?groupKids(k).length:0;
    // вкладені глибше теж рахуємо: інакше папка, покладена в підпапку, «зникала» — підпис не мінявся (15.11.2026)
    if(n){ let all=0; const seen={}; const walk=(x,d)=>{ if(d>20) return; groupKids(x).forEach(c=>{ if(seen[c]) return; seen[c]=1; all++; walk(c,d+1); }); }; walk(k,0);   // запобіжник від циклу parent
      const names=groupKids(k).slice(0,3).map(c=>String(folders[c].name||'').trim()).filter(Boolean).join(' · ');
      return (names||i18n.tp('fold.groupLead',n))+(n>3?i18n.t('fold.more',{n:n-3}):'')+(all>n?i18n.t('fold.deeper',{n:all-n}):''); }
    if(f.role==='page') return i18n.t('fold.page');
    // папка-сфера з місією (12.10.2026): відсоток місії і справи цього тижня — щоб з Огляду було видно рух
    try{ const g=wgFolderMission(k); if(g){ let done=0, plan=0;
      jnWeek().forEach(ds=>jnDayBlocks(ds).forEach(b=>{ if(jnBlockGoal(b)===String(g.id)){ plan++; if(b.done) done++; } }));
      return goalPct(g)+'%'+(plan?i18n.t('fold.weekOf',{done:done,plan:plan}):''); } }catch(_){}
    const active=(f.widgets||[]).filter(w=>w.ready).length;
    return active ? i18n.tp('fold.active',active) : '';
  }
  /* кільце тижня на картці папки (22.11.2026, крок 4 «Трекера цілі»): тап — позначка за сьогодні в трекері місії
     (moToggleMark, як у віджеті), решта картки відкриває папку. Сховати — шторка віджета, «Кільце на Огляді» (t.ov=false). */
  function fc3Ring(k){
    try{
      const g=wgFolderMission(k); if(!g||!moOwnFolder(g.folderKey)) return '';
      const t=moTracker(g.folderKey); if(!t||t.ov===false) return '';
      const td=ymdLocal(), on=moMarked(t,td), r=moRhythm(t), gl=r.k==='week'?r.n:Math.max(1,7-moRest(t).length);
      const n=jnWeek().filter(ds=>ds<=td&&moMarked(t,ds)).length, p=Math.min(100,Math.round(n/gl*100));
      return `<button class="fc3-ring${on?' on':''}" data-fring="${esc(k)}" aria-pressed="${on}" aria-label="${i18n.t(on?'fold.ringOff':'fold.ringOn')}${i18n.t('fold.ringTail',{name:escAttr(g.name||''),n:n,gl:gl})}">`
        +`<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="tr"/><circle cx="18" cy="18" r="15" class="vl" pathLength="100" stroke-dasharray="${p} 100"/>`
        +`${on?'<path class="ck" d="M12 18.5l4 4 8-9"/>':''}</svg>${on?'':`<b>${n}</b>`}</button>`;
    }catch(_){ return ''; }   // трекер ще не готовий (порядок файлів) — картка без кільця
  }
  function fc3RingBind(el,k){
    const rb=el.querySelector('[data-fring]'); if(!rb) return;
    rb.onclick=e=>{ e.stopPropagation();
      // дошки ще не звірились із хмарою — не пишемо, як у Фокусі (55-focus.js) (23.11.2026)
      if(typeof window.storeKeyReady==='function'&&window.storeKeyReady('board')!==true){ plToast(i18n.t('fold.cloudWait')); return; }
      let g=null; try{ g=wgFolderMission(k); }catch(_){}
      const r=g?moToggleMark(g.folderKey,ymdLocal()):null;   // той самий запис, що й у віджеті трекера
      if(r===null){ plToast(i18n.t('fold.markFail')); return; }
      try{ window.platform.haptic('light'); }catch(_){}
      plToast(i18n.t(r?'fold.marked':'fold.unmarked'));
      const nh=fc3Ring(k); if(nh){ rb.outerHTML=nh; fc3RingBind(el,k); } else rb.remove();
      try{ wgRefresh(); }catch(_){}
    };
  }
  // плитка-обкладинка; shape: '' | 'wide' (карусель секцій) | 'big' | 'tall' (бенто)
  function fc3Tile(k, shape){
    const f=folders[k];
    const isGroup=isFolderGroup(k);
    const photo=!!(f.photo && folderOpts.covers);
    const el=document.createElement('div');
    el.className='fcard fc3 '+(photo?'fc3-has-photo':'fc3-color')+(isGroup?' fc3-group':'')+(shape?' fc3-'+shape:'');
    const kids=isGroup?groupKids(k):[];
    { const sc=safeColor(f.c,''); if(sc) el.style.setProperty('--c', sc); }   // порожній/чужий колір не ставимо — спрацює запасний у CSS
    el.dataset.fkey=k;
    const meta=fc3Meta(k,f);
    const emojiShow=(f.emoji&&f.emoji.trim())?esc(f.emoji.trim()):esc((f.name||'?').trim().charAt(0).toUpperCase());
    let h='';
    // група — «Вкладка без вушка» (21.11.2026): рамка кольору групи + кружечки її папок угорі;
    // нічого не визирає з-за плитки (стос прибрано — на компʼютері виглядав як помилка верстки)
    if(isGroup){
      const av=kids.slice(0,3).map(ck=>{ const cf=folders[ck]; let u='';
        try{ u=(cf.photo&&folderOpts.covers)?safeImg(window.photoSrc(cf.photo)):''; }catch(_){ u=''; }
        return `<i class="fc3-gav" style="--uc:${safeColor(cf.c,'#6a7dff')};${u?`background-image:url('${esc(u)}')`:''}"></i>`; }).join('');
      h+=`<span class="fc3-gavs" aria-hidden="true">${av}<b>${kids.length}</b></span>`;
    }
    if(photo){
      const pp=f.photoPos;
      const xf=pp?`transform:translate(${+pp.x||0}%,${+pp.y||0}%) scale(${+pp.scale||1});`:'';
      h+=`<div class="fc3-bg" style="background-image:url('${esc(safeImg(window.photoSrc(f.photo)))}');${xf}"></div><div class="fc3-veil"></div>`;
    } else {
      h+=`<svg class="ico fc3-wm" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg>`;
      // емодзі й лінійна іконка — обидва; яку показати, вирішує тема (як у .fc2)
      h+=`<span class="fc3-ic"><span class="fc2-emj">${emojiShow}</span><svg class="ico fc2-ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></span>`;
      // камера — лише коли фото справді нема: при вимкненому «Фото на всю плитку»
      // знімок у папки є, і новий тихо затер би його (той самий id 'ph_'+key, і в хмарі)
      if(!f.photo) h+=`<button class="fc3-photo" data-fphoto="${esc(k)}" aria-label="${i18n.t('fold.addPhoto')}">${fc3Svg('cam')}</button>`;
    }
    const ring=isGroup?'':fc3Ring(k); if(ring){ h+=ring; el.classList.add('fc3-hasring'); }
    h+=`<div class="fc3-label"><div class="fc3-name" data-i18n-skip="1">${prioDot(k)}${f.pinned?`<span class="fc3-pin" title="${i18n.t('fold.pinned')}">${fc3Svg('pin')}</span>`:''}${esc(f.name)}</div>${meta?`<div class="fc3-meta">${esc(meta)}</div>`:''}</div>`;
    h+=`<button class="fmenu fc3-menu" data-fmenu="${esc(k)}" aria-label="${i18n.t('fold.menuAria',{name:escAttr(f.name)})}" title="${i18n.t('nav.settings')}">⋯</button>`;
    // ручка для мишки (15.11.2026): видно лише при наведенні на комп'ютері; на телефоні — затиснути плитку
    h+=`<span class="fdrag-handle fc3-grip" aria-hidden="true" title="${i18n.t('fold.gripTitle')}">⠿</span>`;
    el.innerHTML=h;
    fc3RingBind(el,k);
    el.onclick=(e)=>{ if(e.target.closest('.fmenu')||e.target.closest('.fc3-photo')||e.target.closest('.fdrag-handle')||e.target.closest('.fc3-ring')) return;
      if(window.__folderDragJustEnded && Date.now()-window.__folderDragJustEnded<400) return;
      if(isGroup){ openGroupAsChosen(k); return; }
      goFolder(k); };
    return el;
  }
  // група в «Секціях»: рядок зі стосом мініатюр (сама група + до двох її папок)
  function fc3GroupRow(k){
    const f=folders[k], kids=groupKids(k);
    const el=document.createElement('div');
    el.className='fcard fc3-grow'; el.dataset.fkey=k;
    { const sc=safeColor(f.c,''); if(sc) el.style.setProperty('--c', sc); }
    const th=[k].concat(kids).slice(0,3).map((ck,i)=>{
      const cf=folders[ck], ph=!!(cf.photo&&folderOpts.covers);
      return `<span class="fc3-th" style="--i:${i};--c:${safeColor(cf.c,'#6a7dff')};${ph?`background-image:url('${esc(safeImg(window.photoSrc(cf.photo)))}')`:''}"></span>`;
    }).reverse().join('');
    el.innerHTML=`<span class="fc3-stack" aria-hidden="true">${th}</span>`+
      `<span class="fc3-gt"><b data-i18n-skip="1">${esc(f.name)}</b><small>${i18n.tp('fold.inside',kids.length)}</small></span>`+
      `<button class="fmenu fc3-menu" data-fmenu="${esc(k)}" aria-label="${i18n.t('fold.groupMenuAria',{name:escAttr(f.name)})}" title="${i18n.t('nav.settings')}">⋯</button>`;
    el.onclick=(e)=>{ if(e.target.closest('.fmenu')) return;
      if(window.__folderDragJustEnded && Date.now()-window.__folderDragJustEnded<400) return;
      openGroupAsChosen(k); };
    return el;
  }
  function fc3Add(){
    const a=document.createElement('button'); a.type='button'; a.className='fc3-add';
    a.innerHTML='<span class="fc3-plus" aria-hidden="true">＋</span><span>'+i18n.t('fold.new')+'</span>';
    a.onclick=()=>openNewFolderChoice();
    return a;
  }
  /* заголовки-розділи між папками при порядку «За пріоритетом» (лише коли хоч в одної папки є пріоритет) */
  let prioHeadLast=null, prioHeadOn=false;
  function prioHeadReset(keys){ prioHeadLast=null; prioHeadOn=folderOpts.sort==='prio' && keys.some(k=>folderPrio(k)); }
  function prioHeadMaybe(box,k){
    if(!prioHeadOn) return; const p=folderPrio(k); if(p===prioHeadLast) return; prioHeadLast=p;
    const h=document.createElement('div'); h.className='fprio-h'; if(p) h.style.setProperty('--pc',FPRIO[p][1]);
    h.innerHTML=`<span class="prio-dot"${p?'':' style="--pc:transparent"'}></span>${p?i18n.t('prio.'+p):i18n.t('prio.none')}`;
    box.appendChild(h);
  }
  function renderFolderCovers(grid, keys){
    const v=homeFolderView;
    grid.classList.add('fsz-'+folderOpts.size);
    if(v==='sections'){
      const pinned=keys.filter(k=>folders[k].pinned);
      const groups=keys.filter(k=>!folders[k].pinned && isFolderGroup(k));
      const rest=keys.filter(k=>!folders[k].pinned && !isFolderGroup(k));
      const sec=(title,n,cls)=>{
        const s=document.createElement('div'); s.className='fsec';
        s.innerHTML=`<div class="fsec-h"><span>${title}</span>${n?`<small>${n}</small>`:''}</div><div class="${cls}"></div>`;
        grid.appendChild(s); return s.lastElementChild;
      };
      if(pinned.length){ const row=sec(i18n.t('fold.secPinned'),pinned.length,'fsec-row'); pinned.forEach(k=>row.appendChild(fc3Tile(k,'wide'))); }
      if(groups.length){ const box=sec(i18n.t('fold.secGroups'),groups.length,'fsec-groups'); groups.forEach(k=>box.appendChild(fc3GroupRow(k))); }
      const all=sec((pinned.length||groups.length)?i18n.t('fold.secAll'):i18n.t('nav.folders'),0,'fsec-grid');
      prioHeadReset(rest);   /* у «Секціях» групи окремо — розділи рахуємо лише по решті папок */
      rest.forEach(k=>{ prioHeadMaybe(all,k); all.appendChild(fc3Tile(k,'')); });
      all.appendChild(fc3Add());
      return;
    }
    // Бенто: перша закріплена — велика, групи — високі, решта — квадрати
    let bigUsed=false;
    keys.forEach(k=>{
      let shape='';
      if(v==='bento'){
        if(!bigUsed && folders[k].pinned){ shape='big'; bigUsed=true; }
        else if(isFolderGroup(k)) shape='tall';
      }
      prioHeadMaybe(grid,k); grid.appendChild(fc3Tile(k,shape));
    });
    grid.appendChild(fc3Add());
  }
  function openFolderFromList(key){
    if(!folderVisible(key)) return;
    if(isFolderGroup(key)) openGroupAsChosen(key);
    else goFolder(key);
  }

  function addFolderOpenButton(card, key){
    const button=document.createElement('button');
    button.type='button';
    button.className='folder-card-open';
    button.setAttribute('aria-label',folders[key].name);
    button.setAttribute('data-i18n-skip','1');
    card.prepend(button);
  }

  function renderFolderTools(){
    const tools=document.getElementById('folderTools');
    const input=document.getElementById('folderFind');
    const matches=document.getElementById('folderMatches');
    const empty=document.getElementById('folderFindEmpty');
    const attention=document.getElementById('folderAttention');
    const deadlines=document.getElementById('folderDeadlines');
    const grid=document.getElementById('folderGrid');
    tools.hidden=homeTab!=='folders';
    grid.classList.remove('folder-searching');
    if(tools.hidden){ input.value=''; return; }

    const keys=orderedFolderKeys().filter(key=>key!=='work'&&folderVisible(key));
    function addResult(list,key,detail){
      const button=document.createElement('button');
      button.type='button';
      button.className='folder-tool-result';
      const title=document.createElement('span');
      title.dataset.i18nSkip='1';
      title.textContent=folders[key].name;
      button.append(title);
      if(detail) button.append(detail);
      button.onclick=()=>{
        input.value='';
        updateSearch();
        openFolderFromList(key);
      };
      list.append(button);
    }

    const english=flowLang()==='en';
    input.placeholder=i18n.t('fold.namePh');
    const today=Date.parse(ymdLocal());
    const weekEnd=today+7*86400000;
    const projects=keys.filter(key=>folderTabOf(key)===''&&folders[key].role==='project'&&folders[key].status!=='done')
      .map(key=>({key,date:Date.parse(folders[key].due+'T00:00:00Z')}))
      .filter(project=>project.date<=weekEnd)
      .sort((a,b)=>a.date-b.date).slice(0,3);
    const format=new Intl.DateTimeFormat(english?'en':'uk',{day:'numeric',month:'short',timeZone:'UTC'});
    deadlines.replaceChildren();
    projects.forEach(({key,date})=>{
      const detail=document.createElement('small');
      if(date<today){
        const overdue=document.createElement('span');
        overdue.textContent=i18n.t('fold.overdue');
        detail.append(overdue,' · ');
      }
      detail.append(format.format(date));
      addResult(deadlines,key,detail);
    });

    function updateSearch(){
      const query=input.value.trim().toLocaleLowerCase();
      matches.replaceChildren();
      if(query){
        keys.filter(key=>String(folders[key].name||'').toLocaleLowerCase().includes(query)).forEach(key=>{
          const parent=folders[key].parent;
          const path=parent&&folders[parent]?document.createElement('small'):null;
          if(path){ path.dataset.i18nSkip='1'; path.textContent=folderPathName(parent); }
          addResult(matches,key,path);
        });
      }
      empty.hidden=!query||matches.childElementCount>0;
      attention.hidden=!!query||!projects.length;
      grid.classList.toggle('folder-searching',!!query);
    }
    input.oninput=updateSearch;
    updateSearch();
  }
  document.addEventListener('flowlangchange',renderFolderTools);

  function renderDashboard(){
    try{ window.__renderDashboard=renderDashboard; }catch(_){}
    try{ renderHeroStreak(); }catch(_){}
    try{ if(typeof nwRender==='function') nwRender(); }catch(e){ console.error('nwRender',e); }   // «Зараз» над банером (78-now.js)
    const grid = document.getElementById('folderGrid');
    grid.innerHTML='';
    grid.classList.remove('fv-list','fv-grid','fv-cover','fv-compact','fv2-list','fv2-grid','fv2-deck','fv2-mag',
      'fv2-gallery','fv2-sections','fv2-bento','fv2-rows','fsz-s','fsz-m','fsz-l','st-on');
    grid.classList.add('fv2-'+homeFolderView);
    applyFolderViewIcon();
    // вкладка «Чати» на Огляді (36-chats.js): замість сітки папок — список чатів
    let showingChats=false;
    try{ showingChats=chatsHomeSync(); }catch(e){ console.error('chatsHomeSync',e); }
    renderFolderTools();
    if(showingChats) return;
    // 🚀 проєкти переїхали на вкладку «Проєкти»: Робота + папки-проєкти не показуємо в Огляді
    let keys=topFolderKeys().filter(folderVisible).filter(k=>k!=='work');   // проєкти — звичайні папки зі статусом (14.10.2026)
    // своя вкладка Огляду — лише її папки, «Папки» — без вкладки (36-chats.js, 21.11.2026)
    keys=homeKeysForTab(keys);
    // порожній акаунт — «Стартовий набір» замість голого «＋ Нова папка» (53-starter.js); у своїй вкладці — ні
    try{ if(!homeUserTab() && starterActive()){ starterRender(grid); return; } stHeroOff(); }catch(e){ console.error('starter',e); }
    // «за назвою»: закріплені однаково зверху, решта — за абеткою
    if(folderOpts.sort==='name') keys=keys.slice().sort((a,b)=>
      ((folders[b].pinned?1:0)-(folders[a].pinned?1:0)) || String(folders[a].name||'').localeCompare(String(folders[b].name||''),'uk'));
    // «за пріоритетом»: Високий → Середній → Низький → без; усередині — ручний порядок (sort стабільний)
    if(folderOpts.sort==='prio'){ const rk=k=>{ const p=folderPrio(k); return p?FPRIO_ORDER.indexOf(p):3; }; keys=keys.slice().sort((a,b)=>rk(a)-rk(b)); }
    prioHeadReset(keys);
    if(FV_COVER.includes(homeFolderView)) renderFolderCovers(grid, keys);
    else {
    keys.forEach((k,idx)=>{
      const f=folders[k]; if(!f) return;
      const active = (f.widgets||[]).filter(w=>w.ready).length;
      const subCount = childFolderKeys(k).length;
      // група: у папці лежать інші папки (проєкти не рахуємо — вони живуть на вкладці «Проєкти»)
      const kids = groupKids(k), isGroup = isFolderGroup(k);
      const emojiShow = (f.emoji && f.emoji.trim()) ? esc(f.emoji.trim()) : esc((f.name||'?').trim().charAt(0).toUpperCase());
      const pinDot = f.pinned ? `<span class="fpin">📌</span>` : '';
      const subBadge = '';   // підпапки звичайної папки на Огляді не показуємо (21.11.2026) — лише всередині; subCount лишився для сумісності
      // метарядок залежно від ролі папки
      let metaHtml;
      if(isGroup){
        metaHtml=`<div class="fstat fgrp-stat"><span class="fgrp-mini" aria-hidden="true">${kids.slice(0,3).map(ck=>fgIcon(folders[ck],'fgrp-mi')).join('')}</span>${i18n.tp('fold.groupN',kids.length)}</div>`;
      } else if(f.role==='project'){
        const st=projStatusMeta(f.status||'active');
        const pr=folderProgress(k);
        const dl=dueLabel(f.due);
        metaHtml=`<div class="fproj">
            <span class="fchip" style="--stc:${st[2]}">${st[1]}</span>
            ${pr.total?`<span class="fprg"><i style="width:${pr.pct}%"></i></span><span class="fprg-t">${pr.done}/${pr.total}</span>`:''}
            ${dl?`<span class="fdue ${dl.late?'late':''}">${dl.t}</span>`:''}
          </div>`;
      } else if(f.role==='page'){
        metaHtml=`<div class="fstat">📄 ${i18n.t('fold.page')}</div>`;
      } else {
        metaHtml=f.pct?`<div class="fstat">${f.pct}%</div>`:'';
      }
      // ── «Рядки» (макет №4): компактний рядок — кольорова іконка, назва, підпис, тонкий прогрес, одна ⋯ ──
      if(homeFolderView==='rows'){
        const pr=folderProgress(k), sub=isGroup?i18n.tp('fold.groupPlain',kids.length):fgSub(k);
        const r=document.createElement('div'); r.className='fcard fr'+(isGroup?' fr-group':''); r.dataset.fkey=k;
        r.style.setProperty('--c',safeColor(f.c,'#6a7dff'));
        r.innerHTML=`<span class="fr-ic"><svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></span>
          <span class="fr-b"><b data-i18n-skip="1">${prioDot(k)}${esc(f.name)}</b><small>${f.pinned?'📌 ':''}${esc(sub)}</small>${!isGroup&&pr.total?`<span class="fr-bar"><i style="width:${Math.max(0,Math.min(100,+pr.pct||0))}%"></i></span>`:''}</span>
          <button class="fmenu" data-fmenu="${esc(k)}" title="${i18n.t('nav.settings')}" aria-label="${i18n.t('fold.settingsAria',{name:esc(String(f.name||'').slice(0,30))})}">⋯</button>`;
        r.onclick=(e)=>{ if(e.target.closest('.fmenu')) return;
          if(window.__folderDragJustEnded && Date.now()-window.__folderDragJustEnded<400) return;
          if(isGroup){ openGroupAsChosen(k); return; } goFolder(k); };
        prioHeadMaybe(grid,k); grid.appendChild(r); return;
      }
      // ── v2 (Список · Журнал): єдина розмітка, режим вирішує лише клас-обгортку ──
      const modeClass = homeFolderView==='mag' ? 'fc2-mag' : 'fc2-row';
      const el=document.createElement('div');
      el.className='fcard fc2 '+modeClass+(isGroup?' fc2-group':'');
      // Порожній колір НЕ виставляємо: інакше в --c потрапляє сміття,
      // color-mix() у стилях ламається і картка лишається без фону.
      // Краще не задати нічого — тоді спрацює запасне значення в CSS.
      if(f.c) el.style.setProperty('--c', f.c);
      el.dataset.fkey=k;
      let inner='';
      if(f.photo){
        const pp=f.photoPos;
        const xf=pp?`transform:translate(${+pp.x||0}%,${+pp.y||0}%) scale(${+pp.scale||1});`:'';
        inner+=`<div class="fc2-bg" style="background-image:url('${safeImg(window.photoSrc(f.photo))}');${xf}"></div>`;
      }
      else { el.classList.add('nocover'); }
      inner+=`<div class="fc2-veil"></div>`+pinDot+subBadge;
      // Емодзі й іконка малюються обидва, показує CSS лише одне: у старих
      // темах — емодзі, у нових (desk-*/studio-*) — лінійну іконку. Так
      // перемикання теми міняє вигляд миттєво, без перемальовування списку.
      inner+=`<div class="fc2-em"><span class="fc2-emj">${emojiShow}</span>`+
             `<svg class="ico fc2-ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></div>`;
      inner+=`<div class="fc2-body"><div class="fc2-name" data-i18n-skip="1">${prioDot(k)}${esc(f.name)}</div>${metaHtml}</div>`;
      inner+=`<button class="fmenu" data-fmenu="${esc(k)}" title="${i18n.t('nav.settings')}" aria-label="${i18n.t('fold.settingsAria0')}">⋯</button>`+
             `<button class="fdrag-handle" title="${i18n.t('fold.drag')}" aria-label="${i18n.t('fold.drag')}">⠿</button>`;
      el.innerHTML=inner;
      el.onclick=(e)=>{ if(e.target.closest('.fmenu')) return;
        if(window.__folderDragJustEnded && Date.now()-window.__folderDragJustEnded<400) return;
        if(isGroup){ openGroupAsChosen(k); return; }
        goFolder(k); };
      prioHeadMaybe(grid,k); grid.appendChild(el);
    });
    // add-folder card — під поточний режим
    const add=document.createElement('button');
    add.type='button';
    add.className=homeFolderView==='rows'?'fr fr-add':'fc2 fc2-add '+(homeFolderView==='mag'?'fc2-mag-add':'fc2-row-add');
    add.innerHTML=homeFolderView==='rows'?`<span class="fr-ic" style="background:transparent;box-shadow:none;color:var(--accent);font-size:22px">＋</span><span>${i18n.t('fold.new')}</span>`:`<div class="fc2-plus">＋</div><div class="fc2-addt">${i18n.t('fold.new')}</div>`;
    add.onclick=()=>openNewFolderChoice();
    grid.appendChild(add);
    }
    grid.querySelectorAll('.fcard[data-fkey]').forEach(card=>addFolderOpenButton(card,card.dataset.fkey));
    // bind menus
    grid.querySelectorAll('[data-fmenu]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); openFolderMenu(b.dataset.fmenu); });
    // «фото» на кольоровій обкладинці — одразу вибір знімка
    grid.querySelectorAll('[data-fphoto]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); pickFolderPhoto(b.dataset.fphoto); });
    try{ const cb=document.getElementById('folderCountBadge'); if(cb) cb.textContent=homeFolderCount(''); }catch(_){}
    if(!grid.__dragInit){ grid.__dragInit=true; enableFolderDrag(grid); }
    try{ requestAnimationFrame(()=>{ if(typeof fcCheckOverlap==='function') fcCheckOverlap(); }); }catch(_){}
  }

  /* ===== folder actions ===== */
  // in-app input modal (replaces blocked prompt)
  function inputModal(opts){
    // opts: {title, value, placeholder, emoji (bool), pick, onOk(val, emojiVal, pickVal)}
    // pick (28.11.2026, розмір кроку): {label, value, items:[{v,label}]} — ряд фішок «одне з кількох» під полем
    const o=opts||{};
    const ov=document.createElement('div'); ov.className='imodal';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');   // шторка модальна для VoiceOver
    const emojiRow = o.emoji ? `
      <div class="im-label">${i18n.t('im.emoji')}</div>
      <div class="im-emoji-row">
        <input class="im-emoji" maxlength="16" value="${escAttr(o.emojiVal||'')}" placeholder="${escAttr(o.emojiPh||i18n.t('im.emojiPh'))}" aria-label="${i18n.t('im.emojiAria')}">
        <button type="button" class="im-noemoji">${i18n.t('im.noEmoji')}</button>
      </div>${Array.isArray(o.emojiPicks)&&o.emojiPicks.length?`<div class="im-picks" role="group" aria-label="${i18n.t('im.picks')}">${o.emojiPicks.map(e=>`<button type="button" data-impick="${escAttr(e)}">${esc(e)}</button>`).join('')}</div>`:''}` : '';
    const pk=o.pick&&Array.isArray(o.pick.items)&&o.pick.items.length?o.pick:null;
    let pickVal=pk?String(pk.value!=null?pk.value:pk.items[0].v):undefined;
    const pickRow = pk ? `
      <div class="im-label">${esc(pk.label||'')}</div>
      <div class="im-seg" role="radiogroup" aria-label="${escAttr(pk.label||'')}">${pk.items.map(it=>`<button type="button" role="radio" data-imseg="${escAttr(it.v)}" aria-checked="${String(it.v)===pickVal}"${String(it.v)===pickVal?' class="on"':''}>${esc(it.label)}</button>`).join('')}</div>` : '';
    ov.innerHTML=`<div class="im-in">
      <div class="im-grip"></div>
      <div class="im-title">${esc(o.title||i18n.t('im.title'))}</div>
      <input class="im-input" value="${escAttr(o.value||'')}" placeholder="${escAttr(o.placeholder||i18n.t('im.ph'))}">
      ${pickRow}${emojiRow}
      <div class="im-btns">
        <button type="button" class="im-cancel">${i18n.t('common.cancel')}</button>
        <button type="button" class="im-ok">${i18n.t('im.ok')}</button>
      </div>
    </div>`;
    document.body.appendChild(ov);
    const inp=ov.querySelector('.im-input');
    const emo=ov.querySelector('.im-emoji');
    setTimeout(()=>{ try{ inp.focus(); inp.select&&inp.select(); }catch(_){} },60);
    const close=()=>ov.remove();
    ov.querySelector('.im-cancel').onclick=close;
    ov.onclick=e=>{ if(e.target===ov) close(); };
    if(o.emoji){ ov.querySelector('.im-noemoji').onclick=()=>{ emo.value=''; };
      // поле могло прийти з 📁 — фокус виділяє, тож введене ЗАМІНЮЄ, а не дописується поруч (було «🇬📁»)
      emo.onfocus=()=>{ try{ emo.select(); }catch(_){} };
      ov.querySelectorAll('[data-impick]').forEach(b=>b.onclick=()=>{ emo.value=b.dataset.impick; ov.querySelectorAll('[data-impick]').forEach(x=>x.classList.toggle('on',x===b)); }); }
    if(pk) ov.querySelectorAll('[data-imseg]').forEach(btn=>btn.onclick=()=>{ pickVal=btn.dataset.imseg;
      ov.querySelectorAll('[data-imseg]').forEach(x=>{ const on=x===btn; x.classList.toggle('on',on); x.setAttribute('aria-checked',String(on)); }); });
    // один символ, як його бачить людина: прапорець 🇬🇧 — це 4 «літери» JS, але один знак (раніше maxlength=4 різав його)
    const oneEmoji=s=>{ s=String(s||'').trim(); if(!s) return '';
      try{ const it=new Intl.Segmenter('uk',{granularity:'grapheme'}).segment(s)[Symbol.iterator]().next(); return it.done?'':it.value.segment; }catch(_){ return [...s].slice(0,2).join(''); } };
    const ok=()=>{ const v=inp.value.trim(); const ev=o.emoji?oneEmoji(emo.value):undefined; close(); if(o.onOk) o.onOk(v, ev, pickVal); };
    ov.querySelector('.im-ok').onclick=ok;
    inp.onkeydown=e=>{ if(e.key==='Enter') ok(); };
  }

  // parent — ключ групи, якщо папку створюють зі шторки групи (з картки «＋» приходить подія — її ігноруємо)
  // opts.onCreated(key) — хто викликав, той сам вирішує, що далі (напр. блок «Папка» в документі); без навігації
  function createFolder(parent,opts){
    const par=(typeof parent==='string' && folders[parent]) ? parent : '';
    inputModal({ title:par?i18n.t('fsh.newIn',{name:folders[par].name}):i18n.t('fold.new'), placeholder:i18n.t('fold.namePh'), emoji:true, emojiVal:'', emojiPh:'📁',
      emojiPicks:['📁','🇬🇧','✨','📱','🛍','💰','🎨','📚','💪','🎯','🏡','🎬'],
      onOk:async (name, emojiVal)=>{
        // створення — через реєстр дій Ядра (60-core-actions.js, 17.11.2026): та сама папка (назва за замовч.,
        // 📁 для порожнього поля, колір по колу), плюс перевірка «папки цієї сесії прочитано»
        const r=await window.Core.run('folder.create',{name, emoji:emojiVal, parent:par, tab:(!par&&opts&&opts.tab)||undefined},{undo:false});
        if(!r.ok) return;
        const key=r.key;
        if(opts&&typeof opts.onCreated==='function'){ try{ opts.onCreated(key); }catch(_){} return; }
        if(par){ const act=document.querySelector('.screen.active');
          if(act&&act.id==='scr-page'&&pgBarFolder()===par){ try{ renderPgLinks(); }catch(_){} }
          // «простір» — лише для групи, яку людина зібрала сама (21.11.2026); звичайна папка з підпапками — її сторінка
          else if(isFolderGroup(par)) openGroupAsChosen(par);
          else { window.__fgNext=folders[par].parent||''; try{ goFolder(par); }finally{ window.__fgNext=null; } } }
      }});
  }

  /* ════════ ГРУПИ ПАПОК (варіант A «Стос», 03.10.2026) ════════
     Група — звичайна папка, в якій лежать інші (поле parent). На головній вона
     стосом карток, тап відкриває шторку зі списком її папок. Формат даних той
     самий, що й у «Перемістити в папку»; усе пишеться лише з дії людини. */
  function groupKids(key){
    return childFolderKeys(key).filter(folderVisible);
  }
  // прибрати підказку перетягування, щоб не лежала поверх «Повернути» (той самий низ екрана)
  function hideFolderHint(){ try{ const t=document.getElementById('plToast'); if(t) t.classList.remove('show'); }catch(_){} }
  /* Група ≠ папка з підпапками (21.11.2026, Ярослав): групою (рамка, кружечки, «простір»)
     показуємо лише те, що людина сама зібрала — «Обʼєднати», перетягування на Огляді,
     «Додати наявну» (поле group:true). Папка, в якій підпапки створено зсередини, —
     звичайна плитка й одразу сторінка, підпапки живуть у ній. */
  function isFolderGroup(key){ return !!(folders[key]&&folders[key].group===true) && groupKids(key).length>0; }
  window.isFolderGroup=isFolderGroup;
  function fgIcon(f, cls){
    return `<span class="${cls||'fgs-ic'}" style="--c:${safeColor(f.c,'#6a7dff')}"><svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg></span>`;
  }
  function fgSub(ck){
    const n=isFolderGroup(ck)?groupKids(ck).length:0;
    if(n) return i18n.tp('fold.groupPlain',n);
    const pr=folderProgress(ck), open=pr.total-pr.done;
    if(!pr.total) return i18n.t('fold.empty');
    return open ? i18n.tp('fold.openTasks',open) : i18n.t('fold.allDone');
  }
  function fgToast(m){ try{ (window.__flowToast||function(){})(m); }catch(_){} }
  function fgSheet(html, bind){
    closeFolderMenu();
    const m=document.createElement('div');
    m.className='fmenu-sheet'; m.id='fmenuSheet';
    m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true');
    m.innerHTML=`<div class="fmenu-in fgs">${html}</div>`;
    m.onclick=e=>{ if(e.target===m) closeFolderMenu(); };
    document.body.appendChild(m);
    bind(m);
    return m;
  }
  // шторка групи: нотатки самої папки + її папки + додати
  function openFolderGroup(key){
    const g=folders[key]; if(!g) return;
    const kids=groupKids(key);
    const go=(k)=>{ closeFolderMenu(); window.__fgNext=key; goFolder(k); window.__fgNext=null; };   // goSpaceFor читає мітку одразу
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fgs-head">${fgIcon(g,'fgs-ic fgs-ic-lg')}
        <div class="fgs-ht"><b data-i18n-skip="1">${esc(g.name)}</b><small>${i18n.tp('fsh.groupN',kids.length)}</small></div>
        <button class="fgs-more" data-gmore aria-label="${i18n.t('fsh.groupSettings')}">⋯</button></div>
      <button class="fgs-row" data-gnotes><span class="fgs-ic fgs-doc" style="--c:${safeColor(g.c,'#6a7dff')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12.5h6M9 16h4"/></svg></span>
        <span class="fgs-t"><b>${i18n.t('fsh.groupNotes')}</b><small data-i18n-skip="1">${i18n.t('fsh.docOf',{name:esc(g.name)})}</small></span><span class="fgs-go">›</span></button>
      ${kids.map(ck=>`<button class="fgs-row" data-gkid="${esc(ck)}">${fgIcon(folders[ck])}
        <span class="fgs-t"><b data-i18n-skip="1">${esc(folders[ck].name)}</b><small>${esc(fgSub(ck))}</small></span><span class="fgs-go">›</span></button>`).join('')}
      <div class="fgs-add"><button data-gnew>＋ ${i18n.t('fold.new')}</button><button data-gadd>${i18n.t('fsh.addExisting')}</button></div>`,
    m=>{
      m.querySelector('[data-gmore]').onclick=()=>openFolderMenu(key);
      m.querySelector('[data-gnotes]').onclick=()=>go(key);
      m.querySelectorAll('[data-gkid]').forEach(b=>b.onclick=()=>{
        const ck=b.dataset.gkid;
        if(isFolderGroup(ck)){ closeFolderMenu(); openGroupAsChosen(ck,key); return; }   // група в групі — її спосіб показу
        go(ck);
      });
      m.querySelector('[data-gnew]').onclick=()=>{ closeFolderMenu(); createFolder(key); };
      m.querySelector('[data-gadd]').onclick=()=>openFolderGroupAdd(key);
    });
    try{ window.platform.haptic('light'); }catch(_){}
  }
  /* ── Як відкривається група (10.10.2026, вибір людини в налаштуваннях групи):
     «Як папка» — одразу нотатка папки, підпапки — блоком «Підпапки» (типово з 16.10.2026, «папка-нотатка»),
     «Стос» — шторка зі списком, «Як на iPhone» — вікно з іконками підпапок поверх Огляду.
     Поле folders[k].gview: з 15.11.2026 (вечір) типовий знову «Простір» — Ярослав: зверху сама папка, знизу перенесені
     фото-плитками. Тепер пишемо будь-який явний вибір ('folder' | 'space' | 'stack' | 'ios'); без поля — «Простір».
     15.11.2026: «Простір» (великі фото-плитки) був типовим кілька годин — Ярослав повернув «Як папка»:
     всередині групи підпапки мають лишатись маленькими картками, як було. «Простір» — на вибір. */
  const GVIEW={folder:['fsh.gv.folder','fsh.gv.folder.s'],space:['fsh.gv.space','fsh.gv.space.s'],stack:['fsh.gv.stack','fsh.gv.stack.s'],ios:['fsh.gv.ios','fsh.gv.ios.s']};   // ключі перекладу
  function gviewOf(k){ const v=folders[k]&&folders[k].gview; return (v==='folder'||v==='stack'||v==='ios')?v:'space'; }
  function openGroupAsChosen(key, from){
    const v=gviewOf(key);
    if(v==='space'){ openFolderGroupSpace(key); return; }
    if(v==='folder'){ closeFolderMenu(); window.__fgNext=from||(folders[key]&&folders[key].parent)||''; goFolder(key); window.__fgNext=null; return; }
    if(v==='ios'){ openFolderGroupIOS(key); return; }
    openFolderGroup(key);
  }
  window.openGroupAsChosen=openGroupAsChosen;
  /* «Простір» групи (15.11.2026, типовий спосіб): на весь екран — шапка з фото групи, ті самі
     фото-плитки вкладених папок (fc3Tile), «＋ Нова» і нотатки самої групи. Лише показ: нічого не пише. */
  function openFolderGroupSpace(key){
    const g=folders[key]; if(!g) return;
    closeFolderMenu(); document.querySelectorAll('.fsp-ov').forEach(x=>x.remove());
    const ov=document.createElement('div'); ov.className='fsp-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.setAttribute('aria-label',i18n.t('fsh.foldersIn',{name:String(g.name||'')}));
    const close=()=>{ ov.remove(); document.removeEventListener('keydown',onKey); };
    const onKey=e=>{ if(e.key==='Escape') close(); };
    const draw=()=>{
      if(!folders[key]){ close(); return; }
      const kids=groupKids(key);
      let u=''; try{ u=(g.photo&&folderOpts.covers)?safeImg(window.photoSrc(g.photo)):''; }catch(_){ u=''; }
      /* 15.11.2026 (вечір, Ярослав): зверху — САМА папка великою фото-карткою «Відкрити →» (тап — у її документ),
         нижче — «Папки всередині · N» плитками. Окремий рядок «Нотатки» внизу прибрано: його замінює картка. */
      ov.innerHTML=`<div class="fsp" style="--c:${safeColor(g.c,'#6a7dff')}">
        <div class="fsp-bar"><button class="ch-ghost" data-fsp="close" aria-label="${i18n.t('common.back')}">${chI('back')}</button>
          <b class="fsp-bt" data-i18n-skip="1">${esc(g.name)}</b>
          <button class="ch-ghost" data-fsp="more" aria-label="${i18n.t('fsh.groupSettings')}">${chI('dots')}</button></div>
        <button class="fsp-cov fsp-open" data-fsp="open"${u?` style="background-image:url('${esc(u)}')"`:''} aria-label="${i18n.t('fsh.openFolder',{name:esc(g.name)})}">
          <span class="fsp-t"><b data-i18n-skip="1">${esc(g.name)}</b><small>${i18n.t('fsh.openSub')}</small></span>
          <span class="fsp-go">${i18n.t('fsh.open')} ${chI('chev')}</span>
        </button>
        <div class="fsp-lbl">${i18n.t('fsh.inside',{n:kids.length})}</div>
        <div id="fspGrid" class="fv2-gallery"></div>
      </div>`;
      const grid=ov.querySelector('#fspGrid');
      kids.forEach(ck=>{ const t=fc3Tile(ck);
        // вкладена папка відкривається з міткою батька — «назад» веде в цю групу (goSpaceFor читає __fgNext)
        t.onclick=e=>{ if(e.target.closest('.fmenu')||e.target.closest('.fc3-photo')) return;
          if(isFolderGroup(ck)){ close(); openGroupAsChosen(ck,key); return; }
          close(); window.__fgNext=key; try{ goFolder(ck); }finally{ window.__fgNext=null; } };
        grid.appendChild(t); });
      const add=document.createElement('button'); add.type='button'; add.className='fc3-add'; add.textContent='＋ '+i18n.t('fsh.newShort'); add.setAttribute('aria-label',i18n.t('fsh.newInAria',{name:String(g.name||'')}));
      add.onclick=()=>{ close(); createFolder(key); };
      grid.appendChild(add);
      grid.querySelectorAll('[data-fmenu]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); openFolderMenu(b.dataset.fmenu); });
      grid.querySelectorAll('[data-fphoto]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); close(); pickFolderPhoto(b.dataset.fphoto); });
      ov.querySelector('[data-fsp="close"]').onclick=close;
      ov.querySelector('[data-fsp="more"]').onclick=()=>openFolderMenu(key);
      ov.querySelector('[data-fsp="open"]').onclick=()=>{ close(); window.__fgNext=g.parent||''; try{ goFolder(key); }finally{ window.__fgNext=null; } };
    };
    draw(); document.body.appendChild(ov); document.addEventListener('keydown',onKey);
    try{ ov.querySelector('[data-fsp="close"]').focus({preventScroll:true}); }catch(_){}
    try{ window.platform.haptic('light'); }catch(_){}
  }
  function openFolderGroupIOS(key){
    const g=folders[key]; if(!g) return;
    closeFolderMenu();
    const kids=groupKids(key);
    const m=document.createElement('div'); m.className='fmenu-sheet fios-ov'; m.id='fmenuSheet';
    m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-label',i18n.t('fsh.groupAria',{name:g.name}));
    const tile=(ck)=>{ const f=folders[ck];
      return `<button class="fios-t" data-iokid="${esc(ck)}"><span class="fios-ic" style="--c:${safeColor(f.c,'#6a7dff')}">${f.photo?`<img alt="" src="${esc(safeImg(window.photoSrc(f.photo)))}">`:`<svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg>`}</span><span class="fios-n" data-i18n-skip="1">${esc(f.name)}</span></button>`; };
    m.innerHTML=`<div class="fios-in">
      <div class="fios-h"><b data-i18n-skip="1">${esc(g.name)}</b><button class="fios-more" data-iomore aria-label="${i18n.t('fsh.groupSettings')}">⋯</button></div>
      <div class="fios-grid">${kids.map(tile).join('')}<button class="fios-t fios-add" data-ionew><span class="fios-ic">＋</span><span class="fios-n">${i18n.t('fsh.newShort')}</span></button></div>
      <button class="fios-notes" data-ionotes>${i18n.t('fsh.openNotes',{name:'<span data-i18n-skip="1">'+esc(g.name)+'</span>'})}</button></div>`;
    m.onclick=e=>{ if(e.target===m) closeFolderMenu(); };
    document.body.appendChild(m);
    const go=(k)=>{ closeFolderMenu(); window.__fgNext=key; goFolder(k); window.__fgNext=null; };
    m.querySelectorAll('[data-iokid]').forEach(b=>b.onclick=()=>{ const ck=b.dataset.iokid; if(isFolderGroup(ck)){ openGroupAsChosen(ck,key); return; } go(ck); });
    m.querySelector('[data-ionew]').onclick=()=>{ closeFolderMenu(); createFolder(key); };
    m.querySelector('[data-ionotes]').onclick=()=>go(key);
    m.querySelector('[data-iomore]').onclick=()=>openFolderMenu(key);
    try{ window.platform.haptic('light'); }catch(_){}
  }
  function openGroupViewSheet(key){
    const f=folders[key]; if(!f) return;
    const cur=gviewOf(key);
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.gviewTitle')} · <span data-i18n-skip="1">${esc(f.name)}</span></div>
      ${Object.keys(GVIEW).map(v=>`<button class="fgs-row${cur===v?' on':''}" data-gv="${v}" aria-pressed="${cur===v}">
        <span class="fgs-t"><b>${i18n.t(GVIEW[v][0])}</b><small>${i18n.t(GVIEW[v][1])}</small></span><span class="fgs-go">${cur===v?'✓':''}</span></button>`).join('')}
      <button class="fmi" data-back>${i18n.t('fsh.backMenu')}</button>`,
    m=>{
      m.querySelectorAll('[data-gv]').forEach(b=>b.onclick=()=>{
        const v=b.dataset.gv; if(v==='space') delete f.gview; else f.gview=v;   // типове («Простір») — не пишемо; «Як папка» пишемо
        saveFolders(); renderDashboard(); openGroupViewSheet(key);
        try{ window.platform.haptic('select'); }catch(_){}
      });
      m.querySelector('[data-back]').onclick=()=>openFolderMenu(key);
    });
  }
  function openFolderPrioSheet(key){
    const f=folders[key]; if(!f) return;
    const cur=folderPrio(key);
    const opts=FPRIO_ORDER.map(p=>[p,i18n.t('prio.'+p),FPRIO[p][1]]).concat([['',i18n.t('prio.none'),'']]);
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.prioTitle')} · <span data-i18n-skip="1">${esc(f.name)}</span></div>
      ${opts.map(([p,n,c])=>`<button class="fgs-row fgs-prio${cur===p?' on':''}" data-prio="${p}" aria-pressed="${cur===p}">
        <span class="prio-dot big" style="--pc:${c||'transparent'}"></span><span class="fgs-t"><b>${n}</b></span><span class="fgs-go">${cur===p?'✓':''}</span></button>`).join('')}
      <button class="fmi" data-back>${i18n.t('fsh.backMenu')}</button>`,
    m=>{
      m.querySelectorAll('[data-prio]').forEach(b=>b.onclick=()=>{
        const p=b.dataset.prio; if(folderPrioOk(p)) f.prio=p; else delete f.prio;
        saveFolders(); renderDashboard(); try{ dsbTreeSync(); }catch(_){}
        const now=folderPrio(key);   // оновити позначку на місці — шторка не їде вниз-вгору вдруге
        m.querySelectorAll('[data-prio]').forEach(x=>{ const on=x.dataset.prio===now; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on?'true':'false'); const g=x.querySelector('.fgs-go'); if(g) g.textContent=on?'✓':''; });
        try{ window.platform.haptic('select'); }catch(_){}
      });
      m.querySelector('[data-back]').onclick=()=>openFolderMenu(key);
    });
  }
  // додати в групу папку, що вже є на головній
  function openFolderGroupAdd(key){
    const cand=topFolderKeys().filter(folderVisible).filter(k=>k!==key && k!=='work' && !isDescendantFolder(key,k));
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.addTo',{name:'<span data-i18n-skip="1">'+esc(folders[key].name)+'</span>'})}</div>
      ${cand.map(k=>`<button class="fgs-row" data-gpick="${esc(k)}">${fgIcon(folders[k])}<span class="fgs-t"><b data-i18n-skip="1">${esc(folders[k].name)}</b></span><span class="fgs-go">＋</span></button>`).join('')
        || '<div class="fmi-label">'+i18n.t('fsh.noOther')+'</div>'}
      <button class="fmi" data-gback>${i18n.t('fsh.backGroup')}</button>`,
    m=>{
      m.querySelectorAll('[data-gpick]').forEach(b=>b.onclick=()=>{
        if(folders[key]) folders[key].group=true;   // додали в неї папку з Огляду — це група (moveFolderTo нижче збереже)
        moveFolderTo(b.dataset.gpick, key);
        try{ window.platform.haptic('success'); }catch(_){}
        openFolderGroup(key);
      });
      m.querySelector('[data-gback]').onclick=()=>openFolderGroup(key);
    });
  }
  // «＋ Нова папка» на головній: порожня папка чи група з кількох наявних (12.10.2026 — «Обʼєднати» було сховане в ⚙)
  function openNewFolderChoice(){
    // у своїй вкладці Огляду — її шторка: папка · група · чат (36-chats.js)
    if(homeUserTab()){ userTabAddSheet(homeUserTab()); return; }
    const n=homeFolderCount('');
    if(n<2){ createFolder(); return; }
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.whatCreate')}</div>
      ${fmRow('nf','plus',i18n.t('fold.new'),i18n.t('fsh.nfSub'))}
      ${fmRow('ng','group',i18n.t('fsh.ngT'),i18n.t('fsh.ngSub'))}`,
    m=>{
      m.querySelector('[data-act="nf"]').onclick=()=>{ closeFolderMenu(); createFolder(); };
      m.querySelector('[data-act="ng"]').onclick=()=>openFolderMerge();
    });
  }
  // «Обʼєднати»: кілька папок з головної → нова група; pre — папка, вже відмічена (з перемикача в документі)
  // tab — своя вкладка Огляду: кандидати лише з неї, і група ляже туди ж (з документа — вкладка відміченої папки)
  function openFolderMerge(pre, tab){
    if(typeof tab!=='string') tab=(typeof pre==='string'&&folders[pre])?itemTab(folders[pre]):homeUserTab();
    if(tab&&!utById(tab)) tab='';
    const cand=topFolderKeys().filter(folderVisible).filter(k=>k!=='work'&&itemTab(folders[k])===tab);
    const sel=new Set(typeof pre==='string'&&cand.includes(pre)?[pre]:[]);
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.mergeT')}</div>
      <label class="fgm-lbl" for="fgmName">${i18n.t('fsh.groupName')}</label>
      <input class="fgm-name" id="fgmName" maxlength="60" placeholder="${i18n.t('fsh.groupPh')}" autocomplete="off">
      <div class="fmi-label">${i18n.t('fsh.which')}</div>
      ${cand.map(k=>`<button class="fgs-row${sel.has(k)?' on':''}" data-gsel="${esc(k)}" aria-pressed="${sel.has(k)}">${fgIcon(folders[k])}<span class="fgs-t"><b data-i18n-skip="1">${esc(folders[k].name)}</b>${isFolderGroup(k)?'<small>'+i18n.t('acm.group')+'</small>':''}</span><span class="fgm-chk" aria-hidden="true"></span></button>`).join('')}
      <button class="fgm-ok" data-gok disabled>${i18n.t('fsh.pickTwo')}</button>`,
    m=>{
      const ok=m.querySelector('[data-gok]'), inp=m.querySelector('#fgmName');
      const sync=()=>{ ok.disabled=sel.size<2; ok.textContent=sel.size<2?i18n.t('fsh.pickTwo'):i18n.tp('fsh.mergeN',sel.size); };
      m.querySelectorAll('[data-gsel]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.gsel; if(sel.has(k)) sel.delete(k); else sel.add(k);
        b.classList.toggle('on',sel.has(k)); b.setAttribute('aria-pressed',sel.has(k)?'true':'false');
        try{ window.platform.haptic('select'); }catch(_){}
        sync();
      });
      sync();
      ok.onclick=()=>{
        if(sel.size<2) return;
        const picked=cand.filter(k=>sel.has(k));
        const nm=(inp.value||'').trim()||i18n.t('fsh.groupDflt');
        const key='f_'+Date.now(), used=order.length;
        folders[key]={ key, c:FOLDER_COLORS[used%FOLDER_COLORS.length], emoji:'🗂', icon:folderIconFor('🗂'),
          name:nm, pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[], group:true };
        if(tab) folders[key].tab=tab;
        // група стає на місце першої обраної папки
        const at=order.indexOf(picked[0]);
        if(at>=0) order.splice(at,0,key); else order.push(key);
        picked.forEach(k=>{ folders[k].parent=key; delete folders[k].tab; });   // мітка — на групі, папки йдуть за нею
        saveFolders(); renderDashboard();
        try{ window.platform.haptic('success'); }catch(_){}
        fgToast(i18n.t('fsh.groupDone',{name:nm,cnt:i18n.tp('fold.n',picked.length)}));
        openFolderGroup(key);
      };
      /* на телефоні не ставимо курсор одразу: клавіатура закрила б список і кнопку (назва необовʼязкова — «Група») */
      try{ if(!matchMedia('(pointer:coarse)').matches) setTimeout(()=>{ try{ inp.focus(); }catch(_){} },120); }catch(_){}
    });
  }
  /* ── шторка ⚙ «Вигляд папок» (06.10.2026): замість рядка «Список · Сітка ·
     Журнал · Обʼєднати» на головній. Кожен вибір застосовується одразу. ── */
  const FV_PREV={
    gallery:'<i></i><i></i><i></i><i></i>',
    sections:'<i class="w"></i><i class="r"></i><i></i><i></i>',
    bento:'<i class="w"></i><i class="t"></i><i></i><i></i>',
    rows:'<i class="n"></i><i class="n"></i><i class="n"></i><i class="n"></i>',
    list:'<i class="r"></i><i class="r"></i><i class="r"></i>',
    mag:'<i class="m"></i><i class="m"></i>'
  };
  function openFolderViewSheet(){
    const seg=(name,label,opts,cur)=>`<div class="fvs-lbl">${label}</div><div class="fvs-seg" role="group" aria-label="${label}">`+
      opts.map(([v,t])=>`<button type="button" data-fo="${name}" data-v="${v}" class="${cur===v?'on':''}" aria-pressed="${cur===v}">${t}</button>`).join('')+`</div>`;
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fvs-head"><b>${i18n.t('fsh.viewTitle')}</b><button type="button" class="fvs-done" data-fvdone>${i18n.t('im.ok')}</button></div>
      <div class="fvs-views">${FV_ORDER.map(v=>`<button type="button" class="fvs-view${v===homeFolderView?' on':''}" data-fv="${v}" aria-pressed="${v===homeFolderView}"><span class="fvs-prev fvs-prev-${v}" aria-hidden="true">${FV_PREV[v]}</span><span class="fvs-vn">${i18n.t('fold.v.'+v)}</span></button>`).join('')}</div>
      <div class="fvs-lbl">${i18n.t('fsh.tabs')}</div><div class="fvs-seg" role="group" aria-label="${i18n.t('fsh.tabs')}">${[['drop',i18n.t('fsh.tabDrop')],['swipe',i18n.t('fsh.tabSwipe')]].map(([v,t])=>`<button type="button" data-htv="${v}" class="${htabsView===v?'on':''}" aria-pressed="${htabsView===v}">${t}</button>`).join('')}</div>
      ${seg('size',i18n.t('fsh.size'),[['l',i18n.t('fsh.sizeL')],['m',i18n.t('fsh.sizeM')],['s',i18n.t('fsh.sizeS')]],folderOpts.size)}
      ${seg('sort',i18n.t('fsh.sort'),[['manual',i18n.t('fsh.sortManual')],['name',i18n.t('fsh.sortName')],['prio',i18n.t('fsh.sortPrio')]],folderOpts.sort)}
      <button type="button" class="fvs-tog" data-fotog role="switch" aria-checked="${folderOpts.covers?'true':'false'}"><span class="fvs-tt">${i18n.t('fsh.covers')}<small>${i18n.t('fsh.coversSub')}</small></span><i class="fvs-sw" aria-hidden="true"></i></button>
      <div class="fvs-acts">
        ${fmRow('merge','group',i18n.t('fsh.mergeRow'),'')}
        ${fmRow('newf','plus',i18n.t('fold.new'),'')}
      </div>`,
    m=>{
      m.querySelectorAll('[data-fv]').forEach(b=>b.onclick=()=>{
        setFolderView(b.dataset.fv);
        m.querySelectorAll('[data-fv]').forEach(x=>{ const on=x.dataset.fv===homeFolderView; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on?'true':'false'); });
      });
      m.querySelectorAll('[data-fo]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.fo; setFolderOpt(k,b.dataset.v);
        m.querySelectorAll('[data-fo="'+k+'"]').forEach(x=>{ const on=x.dataset.v===folderOpts[k]; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on?'true':'false'); });
      });
      // вигляд вкладок Огляду (36-chats.js setHtabsView)
      m.querySelectorAll('[data-htv]').forEach(b=>b.onclick=()=>{
        setHtabsView(b.dataset.htv);
        m.querySelectorAll('[data-htv]').forEach(x=>{ const on=x.dataset.htv===htabsView; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on?'true':'false'); });
      });
      const tg=m.querySelector('[data-fotog]');
      tg.onclick=()=>{ setFolderOpt('covers', folderOpts.covers?0:1); tg.setAttribute('aria-checked',folderOpts.covers?'true':'false'); };
      m.querySelector('[data-fvdone]').onclick=closeFolderMenu;
      m.querySelectorAll('.fvs-acts [data-act]').forEach(b=>b.onclick=()=>{
        const a=b.dataset.act;
        if(a==='merge'){ openFolderMerge(); return; }
        closeFolderMenu();
        if(a==='newf') createFolder();
        else if(a==='projects'){ try{ goProjects(); }catch(e){ console.error('goProjects',e); } }
      });
    });
    try{ window.platform.haptic('light'); }catch(_){}
  }
  { const b=document.getElementById('folderLookBtn'); if(b) b.onclick=openFolderViewSheet; }
  try{ window.openFolderGroup=openFolderGroup; }catch(_){}

  /* ════════ ВЕРХНІЙ БАР ДОКУМЕНТА (крок 2, 03.10.2026) ════════
     Було: 6 значків без підписів (Темна, Світла, Скасувати, Сховані, Мікрофон,
     На весь екран) і синій «+» (додати чат). Стало: «‹ · шлях групи · Назва ▾ · ⋯».
     Старі кнопки лишаються в DOM прихованими (їхні обробники в page-editor),
     «⋯» просто натискає їх. Мікрофон під час запису видно в барі (клас live). */
  function pgBarFolder(){ try{ const base=String(boardKey||'').split('__sp_')[0]; return folders[base]?base:''; }catch(_){ return ''; } }
  // група, між папками якої можна перемикатись: батько папки або вона сама, якщо це група
  function pgBarSwitchGroup(fk){
    const f=folders[fk]; if(!f) return '';
    if(f.parent && folders[f.parent] && groupKids(f.parent).includes(fk)) return f.parent;
    return groupKids(fk).length ? fk : '';
  }
  function pgBarSync(){
    const crumb=document.getElementById('pgCrumb'), up=document.getElementById('pgCrumbUp'), nm=document.getElementById('pgCrumbName');
    if(!crumb||!up||!nm) return;
    const fk=pgBarFolder(), f=fk?folders[fk]:null;
    if(!f){ crumb.hidden=true; return; }
    crumb.hidden=false;
    const par=(f.parent && folders[f.parent] && groupKids(f.parent).includes(fk)) ? f.parent : '';
    up.hidden=!par;
    if(par){ up.textContent=folders[par].name+' ›'; up.setAttribute('aria-label',i18n.t('fsh.toGroup',{name:folders[par].name})); }
    nm.querySelector('.pgb-nm').textContent=f.name||'';
    const sw=pgBarSwitchGroup(fk);
    nm.classList.toggle('sw',!!sw); nm.disabled=!sw;
    nm.setAttribute('aria-label', sw ? i18n.t('fsh.switchInGroup',{name:f.name||''}) : (f.name||''));
  }
  function pgBarHasCond(){
    let any=false;
    const walk=a=>(Array.isArray(a)?a:[]).forEach(b=>{ if(any||!b) return; if(b.cond&&b.cond.on){ any=true; return; } if(Array.isArray(b.children)) walk(b.children); });
    try{ walk(boards[boardKey]); }catch(_){}
    return any;
  }
  // ▾ — інші папки цієї групи
  function pgBarSwitchSheet(){
    const fk=pgBarFolder(), g=pgBarSwitchGroup(fk); if(!g) return;
    const kids=groupKids(g);
    const row=(k,label,sub)=>`<button class="fgs-row${k===fk?' on':''}" data-pgsw="${esc(k)}"${k===fk?' aria-current="page"':''}>${fgIcon(folders[k])}
      <span class="fgs-t"><b data-i18n-skip="1">${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><span class="fgs-go">${k===fk?'✓':'›'}</span></button>`;
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fsh.goTo',{name:'<span data-i18n-skip="1">'+esc(folders[g].name)+'</span>'})}</div>
      ${row(g,i18n.t('fsh.groupNotes'),i18n.t('fsh.docOf',{name:folders[g].name}))}
      ${kids.map(k=>row(k,folders[k].name,'')).join('')}`,
    m=>{
      m.querySelectorAll('[data-pgsw]').forEach(b=>b.onclick=()=>{
        const k=b.dataset.pgsw; closeFolderMenu();
        if(k===fk) return;
        if(k!==g && isFolderGroup(k)){ goHome(); setTimeout(()=>openFolderGroup(k),60); return; }   // група в групі — її шторка
        window.__fgNext=g; goFolder(k); window.__fgNext=null;
      });
    });
  }
  /* Диктування живе в нижньому полі (🎙 замість ↑, поки поле порожнє) — у меню його більше нема (21.11.2026). */
  /* ⋯ документа (21.11.2026, «А2 · полички»): у папці — те саме меню, що й на плитці Огляду, а зверху
     рядок дій самого документа. Раніше тут було друге меню з повторами (Звʼязки, Чати, обкладинка, вигляд). */
  function pgDocStripHTML(){
    const undo=document.getElementById('pgUndoBtn'), hid=document.getElementById('pgShowHiddenBtn');
    const wideOn=document.getElementById('scr-page').classList.contains('pg-wide');
    const hasCond=pgBarHasCond(), hidOn=!!(hid&&hid.classList.contains('on'));
    const d=(act,ic,t,dis,on)=>`<button class="fm-dact${on?' on':''}" data-pgm="${act}"${dis?' disabled':''}><span aria-hidden="true">${ic}</span>${t}</button>`;
    return `<div class="fm-docbar" role="group" aria-label="${i18n.t('fmn.docbar')}">
      ${d('undo','↶',i18n.t('common.undo'),!(undo&&!undo.disabled))}
      ${d('wide','⛶',wideOn?i18n.t('fmn.wideOff'):i18n.t('aiw.full'),false,wideOn)}
      ${hasCond?d('hid','◌',hidOn?i18n.t('fmn.hide'):i18n.t('fmn.hidden'),false,hidOn):''}</div>`;
  }
  function pgDocStripBind(m){
    const run=(fn)=>{ closeFolderMenu(); setTimeout(fn,60); };
    const btn=id=>document.getElementById(id);
    m.querySelectorAll('[data-pgm]').forEach(b=>b.onclick=()=>{
      const a=b.dataset.pgm, id={undo:'pgUndoBtn',wide:'pgWideBtn',hid:'pgShowHiddenBtn'}[a];
      if(id) run(()=>{ const e=btn(id); if(e) e.click(); });
    });
  }
  function pgBarMoreSheet(){
    const fk=pgBarFolder();
    if(fk&&folders[fk]){ openFolderMenu(fk,{doc:true}); return; }
    // документ без папки — лише дії документа
    const hasCov=document.getElementById('scr-page').classList.contains('pg-hascov');
    fgSheet(`<div class="fmenu-grip"></div>${pgDocStripHTML()}
      ${fmRow('cover','photo',i18n.t(hasCov?'fmn.cover':'fmn.addCover'),i18n.t(hasCov?'fmn.coverSub1':'fmn.coverSub0'))}`,
    m=>{ pgDocStripBind(m);
      m.querySelector('[data-act="cover"]').onclick=()=>{ closeFolderMenu();
        setTimeout(()=>{ const c=document.querySelector('#pgCover [data-covopen]'); if(c) c.click(); },60); }; });
  }
  function pgBarInit(){
    const top=document.querySelector('#scr-page .pg-top'); if(!top||top.__pgb) return;
    top.__pgb=true; top.classList.add('pgb-v2');
    const up=document.getElementById('pgCrumbUp'), nm=document.getElementById('pgCrumbName'), more=document.getElementById('pgMoreBtn');
    if(up) up.onclick=()=>{ const f=folders[pgBarFolder()]; const p=f&&f.parent;
      // вгору — туди, звідки прийшли: простір групи (типово з 15.11.2026) або документ папки-батька
      if(p&&folders[p]){ if(gviewOf(p)==='space'&&isFolderGroup(p)){ goHome(); openFolderGroupSpace(p); return; } goFolder(p); return; }
      goHome(); };
    if(nm) nm.onclick=pgBarSwitchSheet;
    if(more) more.onclick=pgBarMoreSheet;
    // шлях і назва оновлюються при кожному відкритті документа
    if(typeof window.openFlowPage==='function' && !window.openFlowPage.__pgb){
      const orig=window.openFlowPage;
      const wrapped=function(opts){ orig(opts); try{ pgBarSync(); }catch(e){ console.error('pgBar',e); } };
      wrapped.__pgb=true; ['__chats','__sph'].forEach(k=>{ if(orig[k]) wrapped[k]=true; });
      window.openFlowPage=wrapped;
    }
  }
  // openFlowPage зʼявляється в page-editor — пізніше за core, тож чекаємо кінця розбору сторінки
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>{ try{ pgBarInit(); }catch(e){ console.error('pgBarInit',e); } });
  else { try{ pgBarInit(); }catch(e){ console.error('pgBarInit',e); } }
  try{ window.pgBarSync=pgBarSync; }catch(_){}
  // 🚀 створити папку-проєкт зі шторки «＋»: якщо ми всередині папки — вкладаємо в неї
  function createProjectFolder(){
    inputModal({ title:i18n.t('fmn.newProj'), placeholder:i18n.t('fmn.projName'), emoji:true, emojiVal:'🚀',
      onOk:(name, emojiVal)=>{
        const nm=(name||'').trim(); if(!nm) return;
        const used=order.length;
        const key='f_'+Date.now();
        // контекст: якщо активна дошка належить папці — робимо проєкт її дочірньою папкою
        let parent='';
        try{ const act=document.querySelector('.screen.active'); const base=String(boardKey||'').split('__sp_')[0];
          if(act && act.id==='scr-page' && base && base!=='__root__' && base!=='all' && folders[base]) parent=base; }catch(_){}
        const em=(emojiVal!==undefined&&emojiVal!==''?emojiVal:'🚀');
        folders[key]={ key, c:FOLDER_COLORS[used%FOLDER_COLORS.length],
          emoji:em, icon:folderIconFor(em),
          name:nm, pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[],
          parent, role:'project', status:'active', due:'' };
        order.push(key);
        saveFolders();
        try{ renderDashboard(); }catch(_){}
        try{ if(typeof renderBoard==='function') renderBoard(); }catch(_){}
        try{ if(typeof renderProjects==='function') renderProjects(); }catch(_){}
        flowAlert(i18n.t('fmn.projDone',{name:nm,where:(parent&&folders[parent]?i18n.t('fmn.inFolder',{name:folders[parent].name}):i18n.t('fmn.onHome'))}));
        try{ flowReact('folder',{say:true}); }catch(_){}
      }});
  }
  /* ══ Кадрування фото: щипок = масштаб, перетягування = зсув, колесо миші = масштаб (ноут) ══
     Повертає {x,y,scale} — x/y у відсотках зсуву, scale 1..3. Застосовується як
     CSS transform: translate(x%,y%) scale(scale) на елементі з background-size:cover
     або <img style="object-fit:cover"> у контейнері з overflow:hidden. */
  function openPhotoCropEditor(opts){
    var st = Object.assign({x:0,y:0,scale:1}, opts.pos||{});
    var ov=document.createElement('div'); ov.className='pce-ov';
    ov.innerHTML='<div class="pce-top"><button class="pce-x" data-pcex>✕ '+i18n.t('common.cancel')+'</button>'
      +'<span class="pce-t">'+esc(opts.title||i18n.t('fmn.cropT'))+'</span>'
      +'<button class="pce-ok" data-pceok>'+i18n.t('im.ok')+'</button></div>'
      +'<div class="pce-stage" data-pcestage><div class="pce-img" data-pceimg></div></div>'
      +'<div class="pce-hint">'+i18n.t('fmn.cropHint')+'</div>'
      +'<button class="pce-reset" data-pcereset>'+i18n.t('fmn.reset')+'</button>';
    document.body.appendChild(ov);
    var stage=ov.querySelector('[data-pcestage]');
    var im=ov.querySelector('[data-pceimg]');
    /* Через safeImg: фото тут може прийти з імпортованого бекапу, де тип у
       data-URL підроблено ("image/jpeg'),url('https://…") — без фільтра
       редактор підвантажив би чужу адресу. Звичайний показ фото це вже
       відкидав; тепер і кадрування мрій, папок і документів. */
    im.style.backgroundImage="url('"+safeImg(opts.img)+"')";
    function clampScale(s){ return Math.max(1,Math.min(3,s)); }
    function clampOff(v,scale){ var m=(scale-1)*50; return Math.max(-m,Math.min(m,v)); }
    function apply(){
      st.scale=clampScale(st.scale);
      st.x=clampOff(st.x,st.scale); st.y=clampOff(st.y,st.scale);
      im.style.transform='translate('+st.x+'%,'+st.y+'%) scale('+st.scale+')';
    }
    apply();
    var pts={}, gest=null;
    function dist(a,b){ return Math.hypot(a.x-b.x,a.y-b.y); }
    function mid(a,b){ return {x:(a.x+b.x)/2,y:(a.y+b.y)/2}; }
    stage.addEventListener('pointerdown',function(e){
      try{ stage.setPointerCapture(e.pointerId); }catch(_){}
      pts[e.pointerId]={x:e.clientX,y:e.clientY};
      var ids=Object.keys(pts);
      if(ids.length===1){ gest={type:'pan',x:st.x,y:st.y,p:pts[ids[0]]}; }
      else if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; gest={type:'pinch',scale:st.scale,d0:dist(a,b)}; }
    });
    stage.addEventListener('pointermove',function(e){
      if(!pts[e.pointerId])return;
      pts[e.pointerId]={x:e.clientX,y:e.clientY};
      var ids=Object.keys(pts), r=stage.getBoundingClientRect();
      if(ids.length===1&&gest&&gest.type==='pan'){
        var p=pts[ids[0]];
        st.x=gest.x+(p.x-gest.p.x)/r.width*100;
        st.y=gest.y+(p.y-gest.p.y)/r.height*100;
        apply();
      }else if(ids.length===2&&gest&&gest.type==='pinch'){
        var a=pts[ids[0]],b=pts[ids[1]], d1=dist(a,b);
        st.scale=gest.scale*(d1/(gest.d0||1));
        apply();
      }
    });
    function release(e){ delete pts[e.pointerId]; var ids=Object.keys(pts);
      if(ids.length===1){ gest={type:'pan',x:st.x,y:st.y,p:pts[ids[0]]}; } else gest=null;
    }
    stage.addEventListener('pointerup',release);
    stage.addEventListener('pointercancel',release);
    stage.addEventListener('wheel',function(e){
      e.preventDefault();
      st.scale=st.scale*(1-e.deltaY/500);
      apply();
    },{passive:false});
    ov.addEventListener('click',function(e){
      if(e.target.closest('[data-pcex]')){ ov.remove(); return; }
      if(e.target.closest('[data-pceok]')){ ov.remove(); if(opts.onSave) opts.onSave({x:st.x,y:st.y,scale:st.scale}); return; }
      if(e.target.closest('[data-pcereset]')){ st={x:0,y:0,scale:1}; apply(); return; }
    });
  }

  /* ════════ МЕНЮ ПАПКИ (крок 3, 03.10.2026) ════════
     Було 13 рядків упереміш: фото, роль, розкладка, сфера, колір, іконка, емодзі…
     Стало: шапка → «Папка» (назва, Вигляд ›, Тип ›, Група ›, закріпити) →
     «Звʼязки» (чат, будівля в грі) → Видалити. Дії ті самі (folderAction),
     формат даних не змінено. Документні дії — у «⋯» самого документа. */
  const FM_IC={
    flag:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    look:'<circle cx="12" cy="12" r="8.5"/><circle cx="8.5" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="15.5" cy="10" r="1"/><path d="M12 20.5a2.5 2.5 0 0 1 0-5h2"/>',
    type:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    group:'<rect x="3.5" y="8" width="13" height="12" rx="2.5"/><path d="M7.5 5h10a3 3 0 0 1 3 3v9"/>',
    ungroup:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M13.5 7h4M7 13.5v4"/>',
    copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
    pin:'<path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 13v7"/>',
    chat:'<path d="M4 5.5h16v10H9l-5 4z"/>',
    bld:'<path d="M4 20.5h16M6 20.5V8l6-4 6 4v12.5"/><path d="M10 20.5v-4h4v4"/>',
    del:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="10" r="1.6"/><path d="M21 15.5l-4.2-4.2a1.5 1.5 0 0 0-2.1 0L7 19"/>',
    cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    folder:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    money:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    media:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    proj:'<path d="M12 3.5c3 3 5 5.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2.5-5 .3 1.6 1 2.5 2 3 0-3 .2-5 .5-7z"/>'
  };
  function fmIc(n){ return '<span class="pgb-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(FM_IC[n]||'')+'</svg></span>'; }
  function fmRow(act,ic,t,sub,cls){ return `<button class="fmi pgb-row${cls?' '+cls:''}" data-act="${act}">${fmIc(ic)}<span class="pgb-tx">${t}${sub?`<small class="fmi-sub">${sub}</small>`:''}</span></button>`; }
  const FM_TYPE={area:'fmn.t.area',project:'fmn.t.project',page:'fmn.t.page'};   // ключі перекладу
  /* Меню папки «А2 · полички» (21.11.2026, вибір Ярослава): одне меню на обидва ⋯ — плитки на Огляді й документа.
     Було два меню з повторами (Звʼязки/Чати двічі, обкладинка двічі, «Тип» сперечався з «Документ/Чат/Фото»).
     Шапка (тап) — «Вигляд»: назва, фото, іконка, колір · Відкривати як · Місце · Всередині · Звʼязки · Видалити.
     o.doc — відкрито з документа: зверху рядок дій самого документа (скасувати, диктувати, на весь екран). */
  function fmSwRow(act,ic,t,sub,on){ return `<button class="fmi pgb-row fm-swrow" data-act="${act}" role="switch" aria-checked="${on?'true':'false'}">${fmIc(ic)}<span class="pgb-tx">${t}${sub?`<small class="fmi-sub">${sub}</small>`:''}</span><span class="fm-sw" aria-hidden="true"></span></button>`; }
  const FM_VIEW=[['doc','fmn.v.doc'],['chat','fmn.v.chat'],['photo','fmn.v.photo'],['canvas','fmn.v.canvas']];
  function openFolderMenu(key,o){
    const f=folders[key]; if(!f) return;
    o=o||{};
    const kids=groupKids(key);
    const par=(f.parent&&folders[f.parent])?f.parent:'';
    const role=f.role==='project'?'project':'area';   // «Сторінка» відкривалась так само, як «Документ» — окремим вибором не показуємо
    const dev=!!(window.upDevOn&&window.upDevOn());
    const onPage=(()=>{ const a=document.querySelector('.screen.active'); return !!(a&&a.id==='scr-page'&&pgBarFolder()===key); })();
    // відкрите над документом цієї ж папки — з рядком дій документа; так і «‹ Назад до меню» з Пріоритету повертає повне меню
    if(onPage&&!document.querySelector('.fsp-ov')) o={...o,doc:true};
    const fv=(typeof fhView==='function')?fhView(key):'doc';
    const feed=onPage&&lkView[key]==='feed';
    const ph=!!f.photo, pp=f.photoPos;
    const xf=(ph&&pp)?`transform:translate(${+pp.x||0}%,${+pp.y||0}%) scale(${+pp.scale||1});`:'';
    const path=par?folderPathName(key):'';
    fgSheet(`<div class="fmenu-grip"></div>
      ${o.doc?pgDocStripHTML():''}
      <button type="button" class="fmc fmc-tap${ph?' fmc-photo':''}" data-act="appearance" style="--c:${safeColor(f.c,'#6a7dff')}" aria-label="${i18n.t('fmn.looksAria')}">
        ${ph?`<div class="fmc-bg" style="background-image:url('${esc(safeImg(window.photoSrc(f.photo)))}');${xf}"></div>`
            :`<svg class="ico fmc-wm" aria-hidden="true"><use href="#${esc(folderIcon(f))}"/></svg>`}
        <div class="fmc-t"><small>${f.sphere?i18n.t('fmn.sphere'):i18n.t('aic.folderDflt')}</small><b data-i18n-skip="1">${esc(f.name)}</b>
          <span>${path?'<span data-i18n-skip="1">'+esc(path)+'</span> · ':''}${i18n.t('fmn.looksSub')}</span></div>
      </button>
      <div class="fmi-label">${i18n.t('fmn.openAs')}</div>
      <div class="pgb-seg fm-seg" role="group" aria-label="${i18n.t('fmn.openAsAria')}">${FM_VIEW.map(([v,t])=>`<button data-fv="${v}" class="${!feed&&fv===v?'on':''}" aria-pressed="${!feed&&fv===v}">${i18n.t(t)}</button>`).join('')}</div>
      <div class="fmi-label">${i18n.t('fmn.place')}</div>
      ${fmSwRow('pin','pin',i18n.t('fmn.pinTop'),'',!!f.pinned)}
      ${fmRow('prio','flag',i18n.t('fsh.prioTitle')+' · '+(folderPrio(key)?i18n.t('prio.'+folderPrio(key)):i18n.t('fmn.none')),i18n.t('fmn.prioSub'))}
      ${fmRow('move','folder',i18n.t('fmn.moveCopy'),par?i18n.t('fmn.nowIn',{name:'<span data-i18n-skip="1">'+esc(folders[par].name)+'</span>'}):i18n.t('fmn.nowHome'))}
      <div class="fmi-label">${i18n.t('fmn.insideL')}</div>
      ${fmRow('subnew','plus',i18n.t('fmn.newSub'),'')}
      ${kids.length?fmSwRow('asgroup','group',i18n.t('fmn.asGroup'),i18n.t(f.group?'fmn.asGroupOn':'fmn.asGroupOff'),!!f.group):''}
      ${isFolderGroup(key)?fmRow('gview','type',i18n.t('fsh.gviewTitle')+' · '+i18n.t(GVIEW[gviewOf(key)][0]),i18n.t('fmn.gviewSub')):''}
      ${isFolderGroup(key)?fmRow('ungroup','ungroup',i18n.t('fmn.ungroup'),i18n.t('fmn.ungroupSub')):''}
      ${fmSwRow('project','proj',i18n.t('fmn.t.project'),i18n.t('fmn.projSub'),role==='project')}
      ${role==='project'?`
      <div class="fstatus-pick">
        ${PROJECT_STATUSES.map(([s,n,c])=>`<button class="fst-opt ${(f.status||'active')===s?'on':''}" data-status="${s}" style="--stc:${c}">${n}</button>`).join('')}
      </div>
      ${fmRow('due','cal',f.due?i18n.t('fmn.dueIs',{d:esc(f.due)}):i18n.t('fmn.setDue'),'')}
      ${f.due?fmRow('rmdue','del',i18n.t('fmn.rmDue'),''):''}`:''}
      <div class="fmi-label">${i18n.t('fmn.links')}</div>
      ${fmRow('links','chat',i18n.t('fmn.links'),i18n.t('fmn.linksSub'))}
      ${onPage?fmSwRow('feed','media',i18n.t('fmn.feed'),i18n.t('fmn.feedSub'),feed):''}
      ${dev?fmRow('sphere','bld','Сфера · будівля в грі',f.sphere?'повʼязано · змінити чи прибрати':'не повʼязано'):''}
      <div class="fmi-label">${i18n.t('fmn.share')}</div>
      ${fmRow('dup','folder',i18n.t('fmn.dup'),i18n.t('fmn.dupSub'))}
      ${fmRow('copytext','copy',i18n.t('fmn.copyText'),i18n.t('fmn.copyTextSub'))}
      ${f.custom?`<div class="fm-gap"></div>`+fmRow('delete','del',i18n.t('fmn.delete'),'','danger'):''}`,
    m=>{
      if(o.doc) pgDocStripBind(m);
      m.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
        const a=b.dataset.act;
        // перемикачі — на місці, без закриття й повторного виїзду шторки
        if(a==='pin'){ f.pinned=!f.pinned; saveFolders(); renderDashboard(); fmSwSet(b,f.pinned); return; }
        if(a==='project'){ f.role=(role==='project')?'area':'project'; if(f.role==='project'&&!f.status) f.status='active';
          saveFolders(); renderDashboard(); openFolderMenu(key,o); try{ window.platform.haptic('select'); }catch(_){} return; }
        if(a==='asgroup'){ if(f.group) delete f.group; else f.group=true;   // рядки групи (як відкривати, розгрупувати) зʼявляються/зникають — перемалювати
          saveFolders(); renderDashboard(); openFolderMenu(key,o); try{ window.platform.haptic('select'); }catch(_){} return; }
        if(a==='feed'){ fmSetView(key, feed?fv:'feed'); closeFolderMenu(); return; }
        if(a==='copytext'){ closeFolderMenu(); fmCopyText(key); return; }
        if(a==='dup'){ closeFolderMenu(); fmDuplicate(key); return; }
        folderAction(key,a);
      });
      m.querySelectorAll('[data-fv]').forEach(b=>b.onclick=()=>{
        fmSetView(key,b.dataset.fv);
        m.querySelectorAll('[data-fv]').forEach(x=>{ const on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); });
        const fs=m.querySelector('[data-act="feed"]'); if(fs) fmSwSet(fs,false);
      });
      m.querySelectorAll('[data-status]').forEach(b=>b.onclick=()=>{
        folders[key].status=b.dataset.status; saveFolders(); renderDashboard(); openFolderMenu(key,o);
        try{ window.platform.haptic('select'); }catch(_){}
      });
    });
  }
  function fmSwSet(b,on){ b.setAttribute('aria-checked',on?'true':'false'); try{ window.platform.haptic('select'); }catch(_){} }
  /* «Скопіювати як текст» (21.11.2026): документ папки (boards[key]) — простим текстом у буфер обміну.
     Лише читає: нічого не пише ні в папку, ні в хмару. Заголовки — #, завдання — ☐/☑, список — •, вкладене — з відступом. */
  function fmDocText(key){
    const out=[]; let num=0;
    const tx=b=>String(b&&(b.text!=null?b.text:(b.title!=null?b.title:''))||'').trim();
    const walk=(arr,d)=>{ (Array.isArray(arr)?arr:[]).forEach(b=>{ if(!b||typeof b!=='object') return;
      const s=tx(b), pad='  '.repeat(d), ty=b.type;
      if(ty!=='num') num=0;
      let line='';
      if(ty==='h1') line='# '+s; else if(ty==='h2') line='## '+s; else if(ty==='h3') line='### '+s;
      else if(ty==='task') line=(b.done?'☑ ':'☐ ')+s;
      else if(ty==='bullet') line='• '+s;
      else if(ty==='num') line=(++num)+'. '+s;
      else if(ty==='quote') line='> '+s;
      else if(ty==='toggle') line='▸ '+s;
      else line=s;
      if(s) out.push(pad+line);
      if(Array.isArray(b.children)&&b.children.length) walk(b.children, (ty==='col'||ty==='row'||ty==='board')?d:d+1);
    }); };
    walk(typeof boards!=='undefined'?boards[key]:[],0);
    return out;
  }
  async function fmCopyText(key){
    const f=folders[key]; if(!f) return;
    const lines=fmDocText(key);
    if(!lines.length){ fgToast(i18n.t('fmn.noText',{name:f.name})); return; }
    const text=[f.name||i18n.t('aic.folderDflt'),''].concat(lines).join('\n');
    let ok=false;
    try{ if(navigator.clipboard&&navigator.clipboard.writeText){ await navigator.clipboard.writeText(text); ok=true; } }catch(_){}
    if(!ok){ try{ const ta=document.createElement('textarea'); ta.value=text; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;left:-9999px;top:0;';
      document.body.appendChild(ta); ta.select(); ok=document.execCommand('copy'); ta.remove(); }catch(_){} }
    fgToast(ok?i18n.tp('fmn.copiedLines',lines.length):i18n.t('fmn.copyFail'));
    try{ window.platform.haptic(ok?'success':'error'); }catch(_){}
  }
  /* «Копія папки» (21.11.2026, Ярослав: «копіювати і фото»). Дія людини — звичайний saveFolders, не {auto:true}.
     Копіюється: налаштування папки, документ і його теми (boards key і key__sp_*), фото обкладинки — ОКРЕМИМ знімком
     (своє посилання ph_<новий ключ>): інакше «Прибрати фото» в одній папці стерло б його і з другої, і з хмари.
     Не копіюється: підпапки, звʼязки (місія, чати), закріплення, позначка групи, сфера в грі — копія незалежна.
     Id блоків лишаються ті самі: блоки шукаються в парі «дошка + id», а посилання всередині документа не ламаються. */
  async function fmPhotoData(ref){
    if(!ref) return '';
    const r=String(ref);
    if(!window.photoIsRef||!window.photoIsRef(r)) return r;            // старий формат — сам data-URL
    const id=r.slice(4);
    try{ if(window.__photoCache&&window.__photoCache[id]) return window.__photoCache[id]; }catch(_){}
    try{ if(window.PhotoDB&&window.PhotoDB.available()){ const v=await window.PhotoDB.get(id); if(v) return v; } }catch(_){}
    try{ if(window.sbPhotoFetch){ const v=await window.sbPhotoFetch(id); if(v) return v; } }catch(_){}
    return '';
  }
  let fmDupBusy=false;
  async function fmDuplicate(key){
    const f=folders[key]; if(!f||fmDupBusy) return;
    if(foldersLoaded!==true){ fgToast(i18n.t('fmn.loading')); return; }   // як folder.create у Ядрі
    fmDupBusy=true;
    try{
      const nk='f_'+Date.now();
      if(folders[nk]){ fgToast(i18n.t('fmn.tryAgain')); return; }
      const c=JSON.parse(JSON.stringify(f));
      ['group','sphere','pinned','gview'].forEach(x=>{ delete c[x]; });
      c.key=nk; c.custom=true; c.photo='';
      c.name=String(f.name||i18n.t('aic.folderDflt')).slice(0,54)+i18n.t('fmn.copySfx');
      if(c.parent&&!folders[c.parent]) delete c.parent;
      // фото — окремим знімком; не вдалося дістати — копія без фото, а не спільне посилання
      let photoLost=false;
      if(f.photo){ const data=await fmPhotoData(f.photo);
        if(data){ try{ c.photo=await window.photoPut('ph_'+nk, data); }catch(_){ c.photo=''; } }
        if(!c.photo){ photoLost=true; delete c.photoPos; } }
      folders[nk]=c;
      const i=order.indexOf(key); if(i>=0) order.splice(i+1,0,nk); else order.push(nk);   // поруч з оригіналом
      // документ і його теми
      let nb=0;
      Object.keys(boards||{}).forEach(bk=>{
        if(bk!==key&&bk.indexOf(key+'__sp_')!==0) return;
        if(!Array.isArray(boards[bk])) return;
        boards[nk+bk.slice(key.length)]=JSON.parse(JSON.stringify(boards[bk])); nb++;
      });
      saveFolders();
      if(nb) saveBoard();
      try{ renderDashboard(); }catch(_){}
      try{ dsbTreeSync(); }catch(_){}
      fgToast(i18n.t('fmn.created',{name:c.name})+(photoLost?i18n.t('fmn.photoLost1'):''));
      try{ window.platform.haptic('success'); }catch(_){}
    }catch(e){ console.error('fmDuplicate',e); fgToast(i18n.t('fmn.dupFail')); }
    finally{ fmDupBusy=false; }
  }
  /* «Копіювати в…» (21.11.2026, Ярослав: «не тільки переміщати, а й копіювати», обрав «з усіма підпапками»).
     Копія папки РАЗОМ З ДЕРЕВОМ підпапок у вибране місце: dest={parent:'ключ папки'} або {parent:'', tab:'t…'|''}.
     Правила ті самі, що в «Копії папки» вище: документ і теми (key, key__sp_*), фото — окремим знімком;
     не копіюються звʼязки (місія, чати), закріплення, сфера. Позначка групи й «як відкривати» лишаються —
     підпапки ж копіюються разом. Дія людини — звичайний saveFolders; «↩ Повернути» видаляє копії (з надгробками). */
  async function fmCopyTree(key, dest){
    const f=folders[key]; if(!f||fmDupBusy) return;
    if(foldersLoaded!==true){ fgToast(i18n.t('fmn.loading')); return; }
    dest=dest||{};
    const par=(typeof dest.parent==='string'&&folders[dest.parent])?dest.parent:'';
    if(par&&(par===key||isDescendantFolder(par,key))){ fgToast(i18n.t('fmn.selfCopy')); return; }
    const tab=(!par&&utById(dest.tab))?dest.tab:'';
    fmDupBusy=true;
    try{
      // дерево: сама папка, далі підпапки вглиб (батько завжди раніше за дитину)
      const src=[]; const walk=k=>{ src.push(k); childFolderKeys(k).filter(folderVisible).forEach(walk); }; walk(key);
      const base=Date.now(), map={};
      src.forEach((k,i)=>{ map[k]='f_'+base+(i?'_'+i:''); });
      if(src.some(k=>folders[map[k]])){ fgToast(i18n.t('fmn.tryAgain')); return; }
      let photoLost=0, nb=0, ns=0;
      const made=[];
      /* крок 1 — лише фото (тут є очікування). Лише посилання на фотосховище (idb:…): якщо воно не спрацювало,
         photoPut віддає сам base64 — а кілька таких у folders_cfg переповнили б квоту; тоді копія без фото */
      const ph={};
      for(const k of src){ const o=folders[k]; if(!o||!o.photo) continue;
        let ref='';
        try{ const data=await fmPhotoData(o.photo); if(data) ref=await window.photoPut('ph_'+map[k], data); }catch(_){ ref=''; }
        ph[k]=(window.photoIsRef&&window.photoIsRef(ref))?ref:''; }
      /* крок 2 — без жодного очікування: папки, документи, теми. Якщо між фото підтягнулись дані з хмари
         (load() замінює boards), ми вже беремо свіжі — і нічого з копії не губиться */
      if(foldersLoaded!==true||!folders[key]){ fgToast(i18n.t('fmn.updated')); return; }
      for(const k of src){
        const o=folders[k], nk=map[k]; if(!o) continue;
        const c=JSON.parse(JSON.stringify(o));
        ['sphere','pinned'].forEach(x=>{ delete c[x]; });
        c.key=nk; c.custom=true; c.photo=ph[k]||'';
        if(o.photo&&!c.photo){ photoLost++; delete c.photoPos; }
        if(k===key){
          c.name=String(o.name||i18n.t('aic.folderDflt')).slice(0,54)+i18n.t('fmn.copySfx');
          if(par) c.parent=par; else delete c.parent;
          if(tab) c.tab=tab; else delete c.tab;
        } else { c.parent=map[o.parent]; delete c.tab; }   // підпапка йде за своєю копією-батьком
        folders[nk]=c; made.push(nk);
        Object.keys(boards||{}).forEach(bk=>{
          if(bk!==k&&bk.indexOf(k+'__sp_')!==0) return;
          if(!Array.isArray(boards[bk])) return;
          boards[nk+bk.slice(k.length)]=JSON.parse(JSON.stringify(boards[bk])); nb++;
        });
        // список тем документа (05-spaces.js): без нього скопійовані теми лежали б невидимо
        try{ if(Array.isArray(spacesMap[k])&&spacesMap[k].length){ spacesMap[nk]=JSON.parse(JSON.stringify(spacesMap[k])); ns++; } }catch(_){}
      }
      // порядок: копія — одразу за оригіналом, її підпапки — за нею
      const at=order.indexOf(key);
      if(at>=0) order.splice(at+1,0,...made); else order.push(...made);
      saveFolders();
      if(nb) saveBoard();
      if(ns) try{ saveSpacesMeta(); }catch(_){}
      try{ renderDashboard(); }catch(_){}
      try{ dsbTreeSync(); }catch(_){}
      try{ window.platform.haptic('success'); }catch(_){}
      const where=par?('«'+folderPathName(par)+'»'):(tab?i18n.t('fmn.toTab',{name:tabLabel(tab,i18n.t('nav.folders'))}):i18n.t('fmn.toHome'));
      const n=made.length-1;
      const msg=i18n.t('fmn.copiedTo',{where:where})+(n?(' · +'+i18n.tp('fmn.subs',n)):'')+(photoLost?i18n.t('fmn.withoutPhotos',{n:photoLost}):'');
      try{ if(window.flowUndoToast) window.flowUndoToast(msg, ()=>{
        made.slice().reverse().forEach(k=>{ try{ folderDelete(k); }catch(_){} });
        try{ renderDashboard(); }catch(_){} try{ dsbTreeSync(); }catch(_){} }, 7000); else fgToast(msg); }catch(_){}
    }catch(e){ console.error('fmCopyTree',e); fgToast(i18n.t('fmn.copyFail2')); }
    finally{ fmDupBusy=false; }
  }
  // вигляд папки: Документ · Чат · Фото · Полотно зберігаються в папці; «Стрічка» — лише поки відкрита сторінка
  function fmSetView(fk,v){
    if(typeof lkView!=='undefined') lkView[fk]=(v==='feed')?'feed':'doc';
    try{ if(typeof fhPeekEnd==='function') fhPeekEnd(); }catch(_){}   // свідомий вибір вигляду закінчує «Відкрити в документі»
    if(v!=='feed'&&typeof fhView==='function'&&fhView(fk)!==v){ try{ fhSetView(fk,v); }catch(_){} }
    try{ renderPgLinks(); }catch(_){} try{ if(typeof fhApplyView==='function') fhApplyView(); }catch(_){}
  }
  /* «Значок»: колір і фото — нагорі меню папки (обкладинка). Вибір «Картка на
     головній» (flayout) прибрано 06.10.2026: жоден рендер його не читав, кнопки
     нічого не змінювали. Поле в даних лишається як було. */
  function openFolderLook(key){
    const f=folders[key]; if(!f) return;
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fmn.iconT')} · <span data-i18n-skip="1">${esc(f.name)}</span></div>
      <button class="fmi pgb-row" data-act="icon"><span class="pgb-ic" aria-hidden="true" style="color:${safeColor(f.c,'var(--accent)')}"><svg class="ico" width="16" height="16"><use href="#${esc(folderIcon(f))}"/></svg></span><span class="pgb-tx">${i18n.t('fmn.iconT')}<small class="fmi-sub">${i18n.t(f.iconSet?'fmn.iconManual':'fmn.iconByEmoji')}</small></span></button>
      ${fmRow('emoji','pen',i18n.t('im.emojiAria'),f.emoji?esc(f.emoji):i18n.t('fmn.nothing'))}
      <button class="fmi" data-back>${i18n.t('fsh.backMenu')}</button>`,
    m=>{
      m.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
        const a=b.dataset.act;
        folderAction(key,a);
      });
      m.querySelector('[data-back]').onclick=()=>openFolderMenu(key);
    });
  }
  // «Тип»: звичайна / проєкт / сторінка (раніше «Роль папки»)
  function openFolderType(key){
    const f=folders[key]; if(!f) return;
    const cur=f.role||'area';
    const D={area:'fmn.d.area',project:'fmn.d.project',page:'fmn.d.page'};
    fgSheet(`<div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fmn.typeT')} · <span data-i18n-skip="1">${esc(f.name)}</span></div>
      ${Object.keys(FM_TYPE).map(r=>`<button class="fgs-row${cur===r?' on':''}" data-role="${r}" aria-pressed="${cur===r}">
        <span class="fgs-t"><b>${i18n.t(FM_TYPE[r])}</b><small>${i18n.t(D[r])}</small></span><span class="fgs-go">${cur===r?'✓':''}</span></button>`).join('')}
      <button class="fmi" data-back>${i18n.t('fsh.backMenu')}</button>`,
    m=>{
      m.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{
        const apply=()=>{
          f.role=b.dataset.role;
          if(f.role==='project'&&!f.status) f.status='active';
          saveFolders(); renderDashboard(); openFolderMenu(key);
          try{ window.platform.haptic('select'); }catch(_){}
        };
        apply();
      });
      m.querySelector('[data-back]').onclick=()=>openFolderMenu(key);
    });
  }
  function closeFolderMenu(){ const e=document.getElementById('fmenuSheet'); if(e) e.remove(); }
  // на ноуті шторки папки й «⋯» документа закриваються клавішею Escape (10.10.2026)
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && document.getElementById('fmenuSheet')){ e.preventDefault(); closeFolderMenu(); } });

  /* ── вибір іконки папки вручну ──
     Доти іконка виводилась з емодзі автоматично. Тут її можна задати самому;
     обраний вручну варіант позначається прапорцем iconSet, і відтоді зміна
     емодзі його вже не перезаписує — інакше вибір мовчки губився б.
     Кнопка «За емодзі» повертає автоматичний режим. */
  function openFolderIconPicker(key){
    const f=folders[key]; if(!f) return;
    closeFolderMenu();
    const cur=folderIcon(f);
    const m=document.createElement('div');
    m.className='fmenu-sheet'; m.id='fmenuSheet';
    m.innerHTML=`<div class="fmenu-in">
      <div class="fmenu-grip"></div>
      <div class="fmenu-title">${i18n.t('fmn.iconPick')} · ${esc(f.name)}</div>
      <div class="fic-grid">
        ${ICON_ALL.map(([id,nm])=>`<button class="fic-opt ${cur===id?'on':''}" data-fic="${id}" title="${i18n.t('icon.'+id)}" aria-label="${i18n.t('icon.'+id)}" style="--c:${safeColor(f.c,'var(--accent)')}">
          <svg class="ico" aria-hidden="true"><use href="#${id}"/></svg></button>`).join('')}
      </div>
      <button class="fmi" data-ficauto="1">↺ ${i18n.t('fmn.byEmoji')}${f.emoji?' ('+esc(f.emoji)+')':''}</button>
      <button class="fmi" data-ficback="1">${i18n.t('fmn.backLook')}</button>
    </div>`;
    m.onclick=e=>{ if(e.target===m) closeFolderMenu(); };
    document.body.appendChild(m);
    m.querySelectorAll('[data-fic]').forEach(b=>b.onclick=()=>{
      f.icon=b.dataset.fic; f.iconSet=1;
      saveFolders(); renderDashboard(); closeFolderMenu();
      try{ window.platform.haptic('select'); }catch(_){}
    });
    const auto=m.querySelector('[data-ficauto]');
    if(auto) auto.onclick=()=>{
      f.icon=folderIconFor(f.emoji); f.iconSet=0;
      saveFolders(); renderDashboard(); closeFolderMenu();
      try{ window.platform.haptic('select'); }catch(_){}
    };
    const back=m.querySelector('[data-ficback]');
    if(back) back.onclick=()=>openFolderLook(key);
  }

  /* «Перемістити в папку» (15.11.2026): список ДЕРЕВОМ — вкладені з відступом і шляхом «Здоров'я › Гроші».
     Раніше всі папки йшли одним рівнем, і папка, покладена у вкладену, «зникала» з Огляду без сліду. */
  function folderPathName(k){ const a=[]; let cur=k, g=0; while(cur&&folders[cur]&&g++<20){ a.unshift(folders[cur].name||'Папка'); cur=folders[cur].parent||''; } return a.join(' › '); }
  // mode: 'move' (типово) або 'copy' — той самий список місць, але створюється копія з підпапками (fmCopyTree)
  function openFolderMovePicker(key, mode){
    const f=folders[key]; if(!f) return;
    const copy=mode==='copy';
    closeFolderMenu();
    const ok=k=>k!==key && k!=='work' && folders[k] && !isDescendantFolder(k,key) && folderVisible(k);
    const rows=[]; const walk=(k,d)=>{ if(!ok(k)) return; rows.push([k,d]); childFolderKeys(k).forEach(c=>walk(c,d+1)); };
    topFolderKeys().forEach(k=>walk(k,0));
    const thumb=tf=>{ let u=''; try{ u=tf.photo?safeImg(window.photoSrc(tf.photo)):''; }catch(_){ u=''; }
      return `<span class="fmv-th" style="--c:${safeColor(tf.c,'#6a7dff')}${u?`;background-image:url('${esc(u)}')`:''}">${u?'':`<svg class="ico" aria-hidden="true"><use href="#${esc(folderIcon(tf))}"/></svg>`}</span>`; };
    const m=document.createElement('div'); m.className='fmenu-sheet'; m.id='fmenuSheet';
    const rootRow=((f.parent||'')||(copy&&!userTabs.length))?`<button class="fmi fmv" data-mv=""><span class="fmv-th home">⌂</span><span class="fmv-t"><b>${i18n.t('fmn.toOverview')}</b><small>${i18n.t('fmn.noFolder')}</small></span></button>`:'';
    const list=rows.map(([k,d])=>{ const tf=folders[k], cur=!copy&&(f.parent||'')===k;
      return `<button class="fmi fmv${cur?' on':''}" data-mv="${esc(k)}" style="--d:${d}">${thumb(tf)}<span class="fmv-t"><b data-i18n-skip="1">${esc(tf.name)}</b>${d?`<small data-i18n-skip="1">${i18n.t('fmn.inPath',{name:esc(folderPathName(tf.parent))})}</small>`:''}</span>${cur?'<span class="fmv-ok">'+i18n.t('fmn.here')+'</span>':''}</button>`; }).join('');
    // своя вкладка Огляду (36-chats.js, 21.11.2026): зверху — у яку вкладку; «тут» лише для папки верхнього рівня
    const tabsHtml=userTabs.length?`<div class="fmi-label">${i18n.t('fmn.tabOfHome')}</div>${tabPickRows((copy||(f.parent||''))?null:itemTab(f),'Папки')}<div class="fmi-label">${i18n.t('fmn.intoFolder')}</div>`:'';
    const nKids=(()=>{ let n=0; const w=k=>childFolderKeys(k).filter(folderVisible).forEach(c=>{ n++; w(c); }); w(key); return n; })();
    m.innerHTML=`<div class="fmenu-in"><div class="fmenu-grip"></div>
      <div class="pgb-seg fm-seg fmv-mode" role="group" aria-label="${i18n.t('fmn.mvAria')}"><button type="button" data-mvmode="move" class="${copy?'':'on'}" aria-pressed="${!copy}">${i18n.t('fmn.move')}</button><button type="button" data-mvmode="copy" class="${copy?'on':''}" aria-pressed="${copy}">${i18n.t('fmn.copy')}</button></div>
      <div class="fmenu-title">${i18n.t(copy?'fmn.copyTitle':'fmn.moveTitle',{name:'<span data-i18n-skip="1">'+esc(f.name)+'</span>'})}</div>
      ${copy?`<div class="fmi-label fmv-note">${i18n.t('fmn.origStays')}${nKids?i18n.t('fmn.withSubs',{cnt:i18n.tp('fmn.subsWith',nKids)}):''}</div>`:''}
      <div class="fmv-list">${tabsHtml}${rootRow}${list||'<div class="fmi-label">'+i18n.t('fmn.noOthers')+'</div>'}</div></div>`;
    m.onclick=e=>{ if(e.target===m) closeFolderMenu(); };
    document.body.appendChild(m);
    m.querySelectorAll('[data-mvmode]').forEach(b=>b.onclick=()=>{ if((b.dataset.mvmode==='copy')!==copy){ try{ window.platform.haptic('select'); }catch(_){} openFolderMovePicker(key, b.dataset.mvmode); } });
    if(copy){
      // своя вкладка: верхній рівень цієї вкладки; без вкладок — «На Огляд» туди ж, де оригінал
      m.querySelectorAll('[data-mvtab]').forEach(b=>b.onclick=()=>{ closeFolderMenu(); fmCopyTree(key,{parent:'', tab:b.dataset.mvtab}); });
      m.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{ const to=b.dataset.mv; closeFolderMenu();
        fmCopyTree(key, to?{parent:to}:{parent:'', tab:folderTabOf(key)}); });
      return;
    }
    m.querySelectorAll('[data-mvtab]').forEach(b=>b.onclick=()=>{ closeFolderMenu(); moveFolderToTab(key, b.dataset.mvtab); });
    m.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{
      const to=b.dataset.mv, prev=f.parent||''; closeFolderMenu();
      if(to===prev) return;
      moveFolderTo(key,to);
      try{ window.platform.haptic('success'); }catch(_){}
      // куди саме лягла — повним шляхом, і «Скасувати» повертає на старе місце
      try{ if(window.flowUndoToast) window.flowUndoToast(to?i18n.t('fold.putInto',{name:folderPathName(to)}):i18n.t('fmn.movedHome'), ()=>moveFolderTo(key,prev), 7000); }catch(_){}
    });
  }
  function folderAction(key,act){
    const f=folders[key]; if(!f) return;
    if(act==='due'){ closeFolderMenu(); inputModal({title:i18n.t('fmn.dueT'), value:f.due||'', placeholder:i18n.t('fmn.duePh'), onOk:(v)=>{ const m=(v||'').match(/^\d{4}-\d{2}-\d{2}$/); if(m){ f.due=v; saveFolders(); renderDashboard(); } else if(v){ flowAlert(i18n.t('fmn.dueFmt')); } }}); return; }
    if(act==='look'){ openFolderLook(key); return; }
    // єдине місце для фото, іконки, емодзі й кольору (15.11.2026); після вибору — знову меню папки
    if(act==='appearance'){ closeFolderMenu(); if(window.fhLookSheet) window.fhLookSheet(key,{after:()=>{ try{ renderDashboard(); }catch(_){} }}); return; }
    if(act==='type'){ openFolderType(key); return; }
    if(act==='links'){ closeFolderMenu(); try{ lkSheet(key); }catch(e){ console.error('links',e); } return; }
    if(act==='chat'){ closeFolderMenu(); try{ if(typeof window.folderAddSheet==='function') window.folderAddSheet(key); }catch(e){ console.error('chat',e); } return; }
    if(act==='sphere'){ closeFolderMenu(); try{ sphTemplateSheet(key); }catch(e){ console.error('sphere',e); } return; }
    if(act==='rmdue'){ f.due=''; saveFolders(); renderDashboard(); openFolderMenu(key); return; }
    if(act==='photo'){ pickFolderPhoto(key); return; }
    if(act==='cropphoto'){
      closeFolderMenu();
      if(!f.photo) return;
      openPhotoCropEditor({ img:window.photoSrc(f.photo), pos:f.photoPos, title:i18n.t('fmn.cropOf',{name:f.name}),
        onSave:(pos)=>{ f.photoPos=pos; saveFolders(); renderDashboard(); } });
      return;
    }
    // кошик стоїть поруч із «Кадрувати» — промах стер би фото і з хмари, тож спершу питаємо
    if(act==='rmphoto'){ closeFolderMenu();
      confirmSheet({ title:i18n.t('fmn.rmPhotoT'), sub:i18n.t('fmn.rmPhotoSub'), okLabel:i18n.t('fmn.rmPhoto'),
        onOk:()=>{ const prev=f.photo; f.photo=''; f.photoPos=null;
          window.photoDel(prev); saveFolders(); renderDashboard(); } });
      return; }
    if(act==='asgroup'){
      if(f.group) delete f.group; else f.group=true;
      saveFolders(); renderDashboard(); openFolderMenu(key);
      try{ window.platform.haptic('select'); }catch(_){}
      return; }
    if(act==='ungroup'){
      const kids=groupKids(key), up=(f.parent&&folders[f.parent])?f.parent:'';   // батька вже нема — на головну
      const tb=up?'':folderTabOf(key);   // група жила у своїй вкладці Огляду — папки лишаються там же
      kids.forEach(ck=>{ folders[ck].parent=up; if(tb) folders[ck].tab=tb; });
      delete f.group;
      saveFolders(); renderDashboard(); closeFolderMenu();
      fgToast(i18n.t('fmn.ungrouped',{name:f.name,cnt:i18n.tp('fold.n',kids.length)}));
      return;
    }
    if(act==='pin'){ f.pinned=!f.pinned; saveFolders(); renderDashboard(); closeFolderMenu(); return; }
    if(act==='rename'){ closeFolderMenu(); inputModal({title:i18n.t('fmn.renameT'),value:f.name,placeholder:i18n.t('fold.namePh'),onOk:(v)=>{ if(v){f.name=v;saveFolders();renderDashboard();} }}); return; }
    if(act==='move'){ closeFolderMenu(); openFolderMovePicker(key); return; }
    if(act==='subnew'){ closeFolderMenu(); createFolder(key); return; }
    if(act==='gview'){ openGroupViewSheet(key); return; }
    if(act==='prio'){ openFolderPrioSheet(key); return; }
    if(act==='icon'){ openFolderIconPicker(key); return; }
    // Іконку, обрану вручну (iconSet), зміна емодзі не чіпає — інакше вибір
    // губився б мовчки. Автоматичну — переобираємо під нове емодзі.
    if(act==='emoji'){ closeFolderMenu(); inputModal({title:i18n.t('fmn.emojiT'),value:f.emoji,placeholder:i18n.t('fmn.emojiPh'),emoji:false,onOk:(v)=>{ f.emoji=v; if(!f.iconSet) f.icon=folderIconFor(v); saveFolders(); renderDashboard(); }}); return; }
    if(act==='delete'){ const nm=f.name;
      closeFolderMenu();   // 21.11.2026: у групі меню (1350) лежало над «Видалити?» (1300) — підтвердження було не видно
      confirmSheet({title:i18n.t('fmn.delT',{name:nm}),
      sub:i18n.t('fmn.delSub'),
      onOk:()=>{ closeFolderMenu(); folderDeleteLater(key,10600);   // трохи довше за тост — «Повернути» на самому краю ще спрацює
        try{ window.flowUndoToast(i18n.t('fmn.deleted',{name:nm}), ()=>folderDeleteCancel(key), 10000); }catch(_){} }}); return; }   // з документом, темами, фото й посиланнями чатів — і надгробком для інших пристроїв
  }
  function pickFolderPhoto(key){
    const inp=document.createElement('input'); inp.type='file'; inp.accept='image/*';
    inp.onchange=()=>{
      const file=inp.files&&inp.files[0]; if(!file) return;
      const reader=new FileReader();
      reader.onload=()=>{
        const img=new Image();
        img.onload=()=>{
          // 1400px / 0.82 (30.08.2026): 900px на Retina розтягувалось удвічі.
          const maxW=1400; const scale=Math.min(1,maxW/img.width);
          const cv=document.createElement('canvas');
          cv.width=Math.round(img.width*scale); cv.height=Math.round(img.height*scale);
          cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
          let du; try{ du=cv.toDataURL('image/jpeg',0.82); }catch(_){ du=reader.result; }
          folders[key].photoPos=null;
          // старий знімок цієї папки більше не потрібен
          const prev=folders[key].photo;
          Promise.resolve(window.photoPut('ph_'+key, du)).then(ref=>{
            folders[key].photo=ref;
            if(prev && prev!==ref) window.photoDel(prev);
            saveFolders(); renderDashboard(); closeFolderMenu();
          });
        };
        img.onerror=()=>{ folders[key].photo=reader.result; saveFolders(); renderDashboard(); closeFolderMenu(); };
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    };
    inp.click();
  }

