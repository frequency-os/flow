  /* ============ WISHES / Карта бажань ============ */
  // мінімалістичні лінійні SVG-іконки (stroke=currentColor)
  const WICONS={
    play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></svg>',
    image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.6" fill="currentColor" stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>',
    // 12.10.2026: «book» і «wallet» уже кличуть шторки («Налаштування гри», конверти) — без них показувалось саме слово
    book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1.2" fill="currentColor"/></svg>',
    edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    resize:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
    up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
    down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M19 12l-7 7-7-7"/></svg>',
    trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    photo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    crop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>',
    target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v3.5M16 3v3.5"/></svg>',
    refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 21v-5h5"/></svg>'
  };
  function icoHtml(name){ return WICONS[name] || (name||'') ; }

  // універсальне нижнє меню дій (працює там, де confirm/alert заблоковані, напр. у WebView)
  function actionSheet(opts){
    const o=opts||{}; const items=o.items||[];
    const ov=document.createElement('div'); ov.className='asheet';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');   // шторка модальна для VoiceOver
    const rowCls = o.row ? 'asheet-row' : '';
    const itemsHtml=items.map((it,i)=>`
      <button class="asheet-item ${it.danger?'danger':''} ${it.primary?'primary':''}" data-ai="${i}">
        <span class="ic">${icoHtml(it.ic||it.icon)}</span>
        <span class="tx"><span class="lab2">${esc(it.label||'')}</span>${it.sub?`<span class="sub2">${esc(it.sub)}</span>`:''}</span>
      </button>`).join('');
    ov.innerHTML=`<div class="asheet-in">
      <div class="asheet-grip"></div>
      ${o.title?`<div class="asheet-title">${esc(o.title)}</div>`:''}
      ${o.sub?`<div class="asheet-sub">${esc(o.sub)}</div>`:''}
      <div class="${rowCls}">${itemsHtml}</div>
      <button class="asheet-cancel">${esc(o.cancel||'Скасувати')}</button>
    </div>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();
    ov.onclick=e=>{ if(e.target===ov) close(); };
    ov.querySelector('.asheet-cancel').onclick=close;
    ov.querySelectorAll('[data-ai]').forEach(b=>b.onclick=()=>{
      const it=items[+b.dataset.ai]; close(); if(it&&it.onClick) it.onClick();
    });
  }
  function confirmSheet(opts){
    const o=opts||{};
    actionSheet({
      title:o.title||'Підтвердити дію',
      sub:o.sub||'',
      items:[{ic:o.ic||'trash', label:o.okLabel||'Видалити', danger:true, onClick:o.onOk||(()=>{})}],
      cancel:o.cancelLabel||'Скасувати'
    });
  }

  // проста заміна нативного alert (ламається в деяких WebView)
  function flowAlert(msg, title){
    actionSheet({
      title:title||i18n.t('common.notice'),
      sub:String(msg==null?'':msg),
      items:[],
      cancel:i18n.t('common.gotIt')
    });
  }

  const WISH_KEY='wishes_board';
  const WISH_ACT_KEY='wish_active_days_v1';
  let wishes=[]; // [{id, img, cap, size:'tall'|'wide'|'sq'}]
  let wishActiveDays={}; // {'YYYY-MM-DD': true} — дні, коли щось мінялось у Карті бажань
  try{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(WISH_ACT_KEY)<0) window.FLOW_KEYS.push(WISH_ACT_KEY); }catch(_){}
  async function loadWishes(){
    try{ const r=await window.storage.get(WISH_KEY,false); if(r&&r.value){ const d=JSON.parse(r.value); if(Array.isArray(d)) wishes=d; } }catch(_){}
    try{ const r2=await window.storage.get(WISH_ACT_KEY,false); if(r2&&r2.value){ const d2=JSON.parse(r2.value); if(d2&&typeof d2==='object') wishActiveDays=d2; } }catch(_){}
    // переїзд фото в PhotoDB кличе реєстр міграцій (27-canvas.js) — лише після довіреного читання
  }
  /* Переїзд знімків Карти бажань у PhotoDB. Тут вони найважчі: до шести
     кадрів по 1400px, і всі лежали одним рядком у wishes_board — тобто
     будь-яка зміна підпису переписувала мегабайти. Формат посилання той
     самий, що й у папок: `idb:wi_<id>` для фото, `idb:wt_<id>` для
     обкладинки відео. Якщо IndexedDB нема — нічого не стається. */
  async function migrateWishPhotosOnce(){
    if(!window.PhotoDB || !window.PhotoDB.available()) return;
    const isData=v=>!!v && String(v).slice(0,5)==='data:';
    const todo=wishes.filter(w=>isData(w.img)||isData(w.thumb));
    if(!todo.length) return;
    for(const w of todo){
      if(isData(w.img)){ const ref=await window.photoPut('wi_'+w.id, w.img);
        if(String(ref).slice(0,4)==='idb:') w.img=ref; }
      if(isData(w.thumb)){ const ref=await window.photoPut('wt_'+w.id, w.thumb);
        if(String(ref).slice(0,4)==='idb:') w.thumb=ref; }
    }
    saveWishes();
    try{ renderWishes(); }catch(_){}
    try{ updateSummaryBg(); }catch(_){}
    console.log('[Flow] знімків Карти бажань перенесено:', todo.length);
  }
  function saveWishActiveDays(){ try{ const p=window.storage.set(WISH_ACT_KEY,JSON.stringify(wishActiveDays),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }
  function saveWishes(){
    try{ const p=window.storage.set(WISH_KEY,JSON.stringify(wishes),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){}
    try{
      const d=new Date(), ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      if(!wishActiveDays[ds]){ wishActiveDays[ds]=true; saveWishActiveDays(); }
    }catch(_){}
    try{ if(typeof renderHeroStreak==='function') renderHeroStreak(); }catch(_){}
  }

  // ── Живе скло: перемикач нового вигляду головного екрана (Налаштування) ──
  const HOMEGLASS_KEY='home_glass_on';
  let homeGlass=false;
  try{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(HOMEGLASS_KEY)<0) window.FLOW_KEYS.push(HOMEGLASS_KEY); }catch(_){}
  async function loadHomeGlass(){ try{ const r=await window.storage.get(HOMEGLASS_KEY,false); homeGlass = !!(r && r.value==='1'); }catch(_){} }
  function applyHomeGlass(){ try{ document.documentElement.classList.toggle('home-glass', !!homeGlass); }catch(_){} }

  // ── Ціна мрії: одноразова обіцянка (завжди видна вгорі Карти бажань, редагується будь-коли) ──
  const WPRICE_KEY='wish_price';
  let wishPrice='';
  try{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(WPRICE_KEY)<0) window.FLOW_KEYS.push(WPRICE_KEY); }catch(_){}
  async function loadWishPrice(){ try{ const r=await window.storage.get(WPRICE_KEY,false); if(r&&typeof r.value==='string') wishPrice=r.value; }catch(_){} }
  function saveWishPrice(){ try{ const p=window.storage.set(WPRICE_KEY,wishPrice,false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }
  function wishPriceHTML(){
    return `<div class="wprice ${wishPrice?'':'empty'}" id="wpriceCard">
      <div class="wp-ic">💎</div>
      <span class="tx"><b>${i18n.t('wsh.price')}</b><small>${wishPrice?esc(wishPrice):i18n.t('wsh.priceEmpty')}</small></span>
      <span class="wp-edit">✎</span>
    </div>`;
  }
  function bindWishPrice(body){
    const el=(body||document).querySelector('#wpriceCard'); if(!el) return;
    el.onclick=()=>{
      inputModal({title:i18n.t('wsh.price'), value:wishPrice||'', placeholder:i18n.t('wsh.pricePh'),
        onOk:(v)=>{ wishPrice=(v||'').trim(); saveWishPrice(); renderWishes(); }});
    };
  }

  // слайдшоу з фото Карти бажань на блоці «Загальний прогрес»
  const WISH_SLIDE_MS=5000;          // скільки показується одне фото
  let wishSlideTimer=null, wishSlideIdx=0;
  /* ════════ Точка фокусу фото мрії (24.11.2026) ════════
     Старий кадр w.pos={x,y,scale} — зсув рамки банера: без збільшення він дорівнює 0 (рухати нічого),
     і інші форми (висока картка стіни, широкий герой, квадрат папки) його не розуміють.
     Нове поле w.focus={x,y} — відсотки 0..100: «що має бути видно». Кожне місце обрізає фото cover
     довкола цієї точки через background-position / object-position. Пишеться лише кнопкою «Готово»;
     w.pos не видаляємо (його й далі розуміє банер, якщо точки ще нема). */
  function wishFocusXY(w){
    const f=w&&w.focus; if(!f||typeof f!=='object') return null;
    const x=+f.x, y=+f.y;
    return (isFinite(x)&&isFinite(y)&&x>=0&&x<=100&&y>=0&&y<=100)?{x:Math.round(x),y:Math.round(y)}:null;
  }
  function wishFocusBg(w){ const f=wishFocusXY(w); return f?`background-position:${f.x}% ${f.y}%;`:''; }
  function wishFocusObj(w){ const f=wishFocusXY(w); return f?`object-position:${f.x}% ${f.y}%;`:''; }
  function wishFocusEditor(id, after){
    const w0=wishes.find(x=>x&&x.id===id); if(!w0) return;
    const src0=window.photoSrc?window.photoSrc(w0.type==='video'?w0.thumb:w0.img):(w0.type==='video'?w0.thumb:w0.img);
    const src=safeImg(src0); if(!src){ flowAlert(mrT('Фото не вдалося відкрити.','The photo could not be opened.')); return; }
    const f0=wishFocusXY(w0)||{x:50,y:50}; let fx=f0.x, fy=f0.y;
    const T=(uk,en)=>mrT(uk,en);
    const ov=document.createElement('div'); ov.className='wfe-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    const pv=(cls,lab)=>`<div class="wfe-pv"><i class="wfe-p ${cls}" style="background-image:url('${esc(src)}')"></i><span>${lab}</span></div>`;
    ov.innerHTML=`<div class="wfe-box">
      <div class="wfe-top"><button class="wfe-x" data-wfex>${T('Скасувати','Cancel')}</button><b>${T('Кадр фото','Photo focus')}</b><button class="wfe-ok" data-wfeok>${T('Готово','Done')}</button></div>
      <div class="wfe-main">
        <div class="wfe-stage" data-wfestage tabindex="0" aria-label="${T('Точка фокусу: стрілки — зсунути','Focus point: arrows move it')}">
          <img src="${esc(src)}" alt="" draggable="false" data-wfeimg><span class="wfe-ring" data-wfering aria-hidden="true"></span>
          <span class="wfe-hint">${T('Тапни або тягни кружечок туди, що має бути видно завжди','Tap or drag the circle to what must always stay visible')}</span>
        </div>
        <div class="wfe-side">
          <small>${T('ТАК ВИГЛЯДАТИМЕ','HOW IT WILL LOOK')}</small>
          <div class="wfe-pvs">${pv('tall',T('Стіна','Wall'))}${pv('wide',T('Герой','Hero'))}${pv('band',T('Огляд','Overview'))}${pv('sq',T('Папка','Folder'))}</div>
          <button class="wfe-c" data-wfecenter>${T('На центр','Center')}</button>
        </div>
      </div></div>`;
    document.body.appendChild(ov);
    const stage=ov.querySelector('[data-wfestage]'), img=ov.querySelector('[data-wfeimg]'), ring=ov.querySelector('[data-wfering]');
    // де саме лежить фото всередині сцени (object-fit:contain лишає поля)
    const box=()=>{ const r=stage.getBoundingClientRect(), nw=img.naturalWidth||1, nh=img.naturalHeight||1, k=Math.min(r.width/nw,r.height/nh), w=nw*k, h=nh*k;
      return {x:r.left+(r.width-w)/2, y:r.top+(r.height-h)/2, w, h, ox:(r.width-w)/2, oy:(r.height-h)/2}; };
    const paint=()=>{ const b=box(); ring.style.left=(b.ox+b.w*fx/100)+'px'; ring.style.top=(b.oy+b.h*fy/100)+'px';
      ov.querySelectorAll('.wfe-p').forEach(el=>el.style.backgroundPosition=fx+'% '+fy+'%'); };
    const setFrom=e=>{ const b=box(); fx=Math.round(Math.max(0,Math.min(100,(e.clientX-b.x)/b.w*100))); fy=Math.round(Math.max(0,Math.min(100,(e.clientY-b.y)/b.h*100))); paint(); };
    img.onload=paint; if(img.complete) paint();
    let drag=false;
    stage.addEventListener('pointerdown',e=>{ drag=true; try{ stage.setPointerCapture(e.pointerId); }catch(_){} setFrom(e); });
    stage.addEventListener('pointermove',e=>{ if(drag) setFrom(e); });
    const up=()=>{ drag=false; }; stage.addEventListener('pointerup',up); stage.addEventListener('pointercancel',up);
    const onResize=()=>paint(); window.addEventListener('resize',onResize);
    const close=()=>{ window.removeEventListener('resize',onResize); document.removeEventListener('keydown',onKey,true); ov.remove(); };
    const save=()=>{
      // Карту бажань ще не прочитано (старт без мережі) — не пишемо, щоб не затерти справжню
      try{ if(window.storeKeyReady&&window.storeKeyReady('wishes_board')!==true){ plToast(T('Карта бажань ще завантажується — спробуй за мить','The Vision board is still loading — try again in a moment')); return; } }catch(_){}
      const w=wishes.find(x=>x&&x.id===id); close(); if(!w) return;
      w.focus={x:fx,y:fy}; saveWishes();
      try{ renderWishes(); }catch(_){} try{ updateSummaryBg(); }catch(_){} try{ if(typeof ypRefresh==='function') ypRefresh(); }catch(_){}
      if(typeof after==='function') after();
    };
    const onKey=e=>{
      if(e.key==='Escape'){ e.preventDefault(); close(); return; }
      if(e.key==='Enter'){ if(e.target&&e.target.closest&&e.target.closest('button')) return;   // Enter на кнопці — її власна дія («Скасувати» не зберігає)
        e.preventDefault(); save(); return; }
      const d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key]; if(!d) return;
      e.preventDefault(); fx=Math.max(0,Math.min(100,fx+d[0])); fy=Math.max(0,Math.min(100,fy+d[1])); paint();
    };
    document.addEventListener('keydown',onKey,true);
    ov.addEventListener('click',e=>{
      if(e.target===ov||e.target.closest('[data-wfex]')){ close(); return; }
      if(e.target.closest('[data-wfeok]')){ save(); return; }
      if(e.target.closest('[data-wfecenter]')){ fx=50; fy=50; paint(); }
    });
    setTimeout(()=>{ try{ stage.focus(); }catch(_){} },30);
  }
  window.wishFocusEditor=wishFocusEditor;

  function updateSummaryBg(){
    try{ renderHeroStreak(); }catch(_){}
    const card=document.getElementById('summaryCard');
    const slides=document.getElementById('wishSlides');
    const ov=document.getElementById('wishBgOv');
    const dots=document.getElementById('wishDots');
    const topBar=document.querySelector('#scr-home .top');
    if(!card||!slides||!ov||!dots) return;
    if(wishSlideTimer){ clearInterval(wishSlideTimer); wishSlideTimer=null; }
    // порожній акаунт — колаж «Стартового набору» замість «0%» (53-starter.js)
    try{ if(starterActive()){ stHero(); return; } stHeroOff(); }catch(e){ console.error('starter',e); }

    // у тло беремо лише те, що має картинку (фото або відео з прев'ю)
    const withImg=wishes.filter(w=> (w.type==='video') ? !!w.thumb : !!w.img );
    if(!withImg.length){
      slides.style.display='none'; ov.style.display='none';
      slides.innerHTML=''; dots.innerHTML=''; dots.classList.remove('on');
      card.classList.remove('has-wish');
      if(topBar) topBar.classList.add('top-photobleed');
      const fl0=document.getElementById('wishFlink');
      if(fl0) fl0.textContent='＋';
      return;
    }
    card.classList.add('has-wish');
    if(topBar) topBar.classList.add('top-photobleed');
    const fl1=document.getElementById('wishFlink');
    if(fl1) fl1.textContent='🎯';
    slides.style.display='block'; ov.style.display='block';
    // разом із картинкою несемо збережений кадр (w.pos) — той самий формат
    // {x,y,scale}, що й photoPos у папок
    const shown=withImg.slice(-6);
    // нова точка фокусу (w.focus) важливіша за старий кадр — тоді без transform, лише background-position
    const imgs=shown.map(w=> ({ src:(w.type==='video'?w.thumb:w.img), pos:w.pos||null, fp:wishFocusBg(w) }) );
    slides.innerHTML=imgs.map((it,i)=>{
      const xf=it.fp?it.fp:(it.pos?`transform:translate(${+it.pos.x||0}%,${+it.pos.y||0}%) scale(${+it.pos.scale||1});`:'');
      return `<div class="wishslide ${i===0?'on':''}" style="background-image:url('${safeImg(it.src)}');${xf}"></div>`;
    }).join('');
    if(imgs.length>1){
      /* Смужка як у сторіз: сегмент поточного фото наливається білим,
         пройдені лишаються повними, наступні — порожні. Тривалість
         віддаємо в CSS однією змінною, щоб анімація і таймер не розійшлися. */
      dots.style.setProperty('--wish-dur', WISH_SLIDE_MS+'ms');
      dots.innerHTML=imgs.map(()=>'<i><b></b></i>').join('');
      dots.classList.add('on');
      const slideEls=slides.querySelectorAll('.wishslide');
      const dotEls=dots.querySelectorAll('i');
      wishSlideIdx=0;
      dotEls[0].classList.add('now');
      wishSlideTimer=setInterval(()=>{
        slideEls[wishSlideIdx].classList.remove('on');
        dotEls[wishSlideIdx].classList.remove('now');
        dotEls[wishSlideIdx].classList.add('done');
        const wrapped = wishSlideIdx === slideEls.length-1;
        wishSlideIdx=(wishSlideIdx+1)%slideEls.length;
        // новий круг — гасимо всі пройдені, щоб смужка почалася з нуля
        if(wrapped) dotEls.forEach(d=>d.classList.remove('done'));
        slideEls[wishSlideIdx].classList.add('on');
        const cur=dotEls[wishSlideIdx];
        // перезапуск анімації: без цього сегмент на другому колі лишиться порожнім
        const fill=cur.querySelector('b');
        if(fill){ fill.style.animation='none'; void fill.offsetWidth; fill.style.animation=''; }
        cur.classList.add('now');
      },WISH_SLIDE_MS);
    }else{
      dots.innerHTML=''; dots.classList.remove('on');
    }
  }

  // стискаємо фото перед збереженням (макс ~900px, jpeg) — щоб влізало у сховище
  function compressImage(file, cb){
    const reader=new FileReader();
    reader.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        // 1400px / 0.82 замість 900 / 0.72 (30.08.2026): на Retina 900px
        // розтягувалось удвічі й давало «мило». Файл більшає приблизно втричі.
        const max=1400; let{width:w,height:h}=img;
        if(w>h && w>max){ h=Math.round(h*max/w); w=max; }
        else if(h>=w && h>max){ w=Math.round(w*max/h); h=max; }
        const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
        cv.getContext('2d').drawImage(img,0,0,w,h);
        try{ cb(cv.toDataURL('image/jpeg',0.82)); }
        catch(_){ cb(reader.result); }
      };
      img.onerror=()=>cb(reader.result);
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  }

  function pickWishPhoto(){
    const inp=document.createElement('input');
    inp.type='file'; inp.accept='image/*'; inp.multiple=true; inp.style.display='none';
    document.body.appendChild(inp);
    inp.onchange=()=>{
      const files=Array.from(inp.files||[]); inp.remove();
      if(!files.length) return;
      const sizes=['tall','sq','sq','wide','sq'];
      let done=0, firstNewId=null;
      files.forEach((f,fi)=>{
        compressImage(f,(dataUrl)=>{
          const id='w'+Date.now()+'_'+fi;
          if(firstNewId===null) firstNewId=id;
          const size=sizes[(wishes.length)%sizes.length];
          const w={id,img:dataUrl,cap:'',size};
          wishes.push(w);
          // важке — в IndexedDB, у wishes_board лишиться посилання
          Promise.resolve(window.photoPut('wi_'+id, dataUrl)).then(ref=>{ w.img=ref; saveWishes(); });
          done++;
          if(done===files.length){
            saveWishes(); renderWishes();
            // якщо додали одне фото — одразу спитати підпис
            if(files.length===1 && firstNewId) setTimeout(()=>askWishCap(firstNewId),150);
          }
        });
      });
    };
    inp.click();
  }
  /* Замінити фото мрії, не чіпаючи підпис, дату, ціль і кроки (03.10.2026).
     Порядок важливий (рецензія безпеки даних):
     1) спершу переконуємось, що браузер узагалі може показати картинку —
        compressImage, якщо не розкрив файл (HEIC у Chrome), віддає оригінал,
        і замість старого фото лишилась би порожня плитка;
     2) кладемо знімок у PhotoDB під НОВИМ ключем — під старим інші пристрої
        мають свою копію і показували б старе фото; а на idb:wi_<id> ще
        посилаються обкладинки цілей і конвертів (09-goals, 08-finance);
     3) лише тоді — один запис посилання в мрію. Великий base64 у wishes_board
        не потрапляє: на майже повній пам'яті він викликав би банер і чистку,
        а якби лишився там, migrateWishPhotosOnce при наступному старті
        переписала б ним старе фото під старим ключем.
     Старий знімок не видаляємо — заміна не повинна нічого стирати. Кадр (w.pos)
     скидаємо: він підбирався під попереднє фото. */
  function replaceWishPhoto(id){
    if(!wishes.find(x=>x.id===id)) return;
    const inp=document.createElement('input');
    inp.type='file'; inp.accept='image/*'; inp.style.display='none';
    document.body.appendChild(inp);
    inp.onchange=()=>{
      const f=inp.files&&inp.files[0]; inp.remove();
      if(!f) return;
      compressImage(f, async (dataUrl)=>{
        const shows=await new Promise(res=>{ const im=new Image();
          im.onload=()=>res(im.naturalWidth>0); im.onerror=()=>res(false); im.src=dataUrl; });
        if(!shows){ flowAlert('Це фото не вдалося відкрити — старе лишилось на місці. Спробуй JPG або PNG.'); return; }
        const usePdb=!!(window.PhotoDB && window.PhotoDB.available());
        let ref=dataUrl;
        try{ ref=await window.photoPut('wi_'+id+'_'+Date.now().toString(36), dataUrl); }catch(_){}
        const stored=String(ref).slice(0,4)==='idb:';
        if(usePdb && !stored){ flowAlert('Не вдалося зберегти нове фото — старе лишилось на місці.'); return; }
        const w=wishes.find(x=>x.id===id); if(!w) return;   // мрію могли прибрати, поки йшов запис
        w.img=stored?ref:dataUrl; w.pos=null;
        saveWishes(); renderWishes();
      });
    };
    inp.click();
  }
  function askWishCap(id){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    inputModal({title:'Підпис до образу', value:w.cap||'', placeholder:'Напр. Свій дім, Свобода…',
      onOk:(v)=>{ w.cap=v; saveWishes(); renderWishes(); }});
  }
  // ── Картка деталей бажання (опис, дата-ціль, кроки, фото-доказ) ──
  function openWishCard(id){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    const cover = w.type==='video' ? (w.thumb||'') : (w.img||'');
    const linkedGoal = w.goalId ? (goalsData.goals||[]).find(x=>x.id===w.goalId) : null;
    // кроки: якщо є зв'язана ціль — її steps; інакше власні wishSteps
    if(!Array.isArray(w.wishSteps)) w.wishSteps=[];
    const steps = linkedGoal ? (linkedGoal.steps||[]) : w.wishSteps;
    const sd = steps.filter(s=>s.done).length;
    // звʼязана ціль — те саме єдине правило, що на всіх екранах (goalPct); власні кроки мрії — як було
    const pct = linkedGoal ? goalPct(linkedGoal) : (steps.length ? Math.round(sd/steps.length*100) : 0);
    const done = pct>=100;

    const stepsHtml = steps.length ? steps.map(s=>`
      <div class="wc-li ${s.done?'done':''}" data-wcstep="${s.id}">
        <span class="wc-ck">${s.done?'✓':''}</span><span class="wc-tx">${esc(s.name)}</span>
        ${!linkedGoal?`<span class="wc-del" data-wcdel="${s.id}">×</span>`:''}
      </div>`).join('') : `<div class="wc-empty">Кроків ще нема${linkedGoal?'':' — додай нижче'}</div>`;

    const proofHtml = w.proofImg
      ? `<div class="wc-proof done" data-wcproof="1"><img class="wc-pimg" src="${safeImg(w.proofImg)}"><div><div class="wc-pt">✅ Мрія стала реальністю</div><div class="wc-ps">Тап щоб змінити фото</div></div></div>`
      : `<div class="wc-proof" data-wcproof="1"><div class="wc-pimg ph"></div><div><div class="wc-pt">Замінити мрію на реальність</div><div class="wc-ps">Завантаж своє фото, коли досягнеш</div></div></div>`;

    const ov=document.createElement('div'); ov.className='wcard';
    ov.innerHTML=`<div class="wcard-in">
      <div class="wcard-hero" style="background-image:url('${safeImg(cover)}');${wishFocusBg(w)}">
        <button class="wcard-x" data-wcx="1">✕</button>
        <span class="wcard-badge ${done?'done':''}">${done?'✓ Досягнуто':(linkedGoal?'🎯 Ціль':'✨ Образ')}</span>
        <div class="wcard-cap">${esc(w.cap||'Образ майбутнього')}</div>
      </div>
      <div class="wcard-body">
        <div class="wcard-stats">
          <div class="wcard-stat" data-wcdate="1"><div class="k">Дата-ціль</div><div class="v">${w.targetDate?esc(w.targetDate):'— тап —'}</div></div>
          <div class="wcard-stat"><div class="k">Прогрес</div><div class="v g">${pct}%</div></div>
        </div>
        ${wishPathHTML(w)}
        <div class="wcard-field">
          <div class="wcard-fl">✅ Кроки до мрії${linkedGoal?' <span class="wcard-link">· з цілі</span>':''}</div>
          <div class="wcard-list">${stepsHtml}</div>
          ${!linkedGoal?`<button class="wcard-addstep" data-wcaddstep="1">＋ Крок</button>`:''}
        </div>
        <div class="wcard-field">
          <div class="wcard-fl">📸 Фото-доказ</div>
          ${proofHtml}
        </div>
        ${!linkedGoal?`<button class="wcard-cta" data-wcmakegoal="1">🎯 Зробити повноцінною ціллю</button>`:`<button class="wcard-cta ghost" data-wcopengoal="1">Відкрити в Цілях →</button>`}
      </div>
    </div>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();
    const rerender=()=>{ close(); openWishCard(id); };
    ov.onclick=e=>{ if(e.target===ov) close(); };
    ov.querySelector('[data-wcx]').onclick=close;
    // шлях мрії: тап по кроку чи прикладу — шторка з полем і шаблонами (70-wish-path.js)
    const pathOpen=(k,at)=>{
      if(typeof wishPathSheet==='function'){ wishPathSheet(w,k,{open:at, onSave:rerender}); return; }
      const f=WISH_PATH.find(x=>x[0]===k); if(!f) return; const en=ritEn();
      inputModal({title:en?f[2]:f[1], value:wishPathVal(w,k), placeholder:en?f[4]:f[3], onOk:(v)=>{
        if(v===null||v===undefined) return; wishPathSet(w,k,v); rerender(); }});
    };
    ov.querySelectorAll('[data-wcpath]').forEach(el=>el.onclick=()=>pathOpen(el.dataset.wcpath));
    ov.querySelectorAll('[data-wcex]').forEach(el=>el.onclick=e=>{ e.stopPropagation();
      pathOpen(el.dataset.wcex, el.dataset.wcexi==null?undefined:+el.dataset.wcexi); });
    ov.querySelectorAll('[data-wclog]').forEach(el=>el.onclick=()=>{ wishLogSet(w,+el.dataset.wclog); rerender(); });
    // дата-ціль
    ov.querySelector('[data-wcdate]').onclick=()=>inputModal({title:'Дата-ціль', value:w.targetDate||'', placeholder:'Напр. Літо 2027', onOk:(v)=>{ w.targetDate=v; saveWishes(); rerender(); }});
    // кроки (тільки якщо власні, без зв'язаної цілі)
    if(!linkedGoal){
      ov.querySelectorAll('[data-wcstep]').forEach(el=>el.onclick=(e)=>{
        if(e.target.classList.contains('wc-del')) return;
        const sid=el.dataset.wcstep; const st=w.wishSteps.find(s=>s.id===sid); if(st){ st.done=!st.done; saveWishes(); rerender(); }
      });
      ov.querySelectorAll('[data-wcdel]').forEach(el=>el.onclick=(e)=>{ e.stopPropagation(); w.wishSteps=w.wishSteps.filter(s=>s.id!==el.dataset.wcdel); saveWishes(); rerender(); });
      const addb=ov.querySelector('[data-wcaddstep]');
      if(addb) addb.onclick=()=>inputModal({title:'Новий крок', placeholder:'Що наблизить до мрії…', onOk:(v)=>{ if((v||'').trim()){ w.wishSteps.push({id:'ws'+Date.now(),name:v.trim(),done:false}); saveWishes(); rerender(); } }});
    }
    // фото-доказ
    ov.querySelector('[data-wcproof]').onclick=()=>pickProofPhoto(id, rerender);
    // зробити ціллю / відкрити ціль
    const mg=ov.querySelector('[data-wcmakegoal]'); if(mg) mg.onclick=()=>{ close(); wishToGoal(id); };
    const og=ov.querySelector('[data-wcopengoal]'); if(og) og.onclick=()=>{ close(); goalsData.tab='goals'; saveGoals(); goGoals(); };
  }
  /* ── В1 «Мрія + перешкода» (метод WOOP, Gabriele Oettingen; 28.11.2026) ──
     Сама приємна мрія знижує зусилля; мрія + перешкода в собі + план «якщо — то» — підвищує.
     Дані — w.woop={res, obs, plan}: необовʼязкові рядки, зʼявляються лише після дії людини. */
  const WISH_WOOP=[ // ключ · назва uk · назва en · підказка uk · підказка en
    ['res', 'Найкращий результат', 'Best outcome', 'Що найкраще станеться, коли мрія здійсниться? Як це відчувається?', 'What is the best thing that happens when it comes true? How does it feel?'],
    ['obs', 'Перешкода в мені', 'Inner obstacle', 'Що в тобі самому може завадити? Звичка, страх, втома…', 'What in you could get in the way? A habit, a fear, tiredness…'],
    ['plan','Якщо — то', 'If — then', 'Якщо [перешкода], то я [дія]', 'If [obstacle], then I will [action]']
  ];
  // одне поле WOOP → у мрію і в сховище (лише з дії людини: «Готово» у вікні)
  function wishWoopSet(w,k,v){
    if(!w||!WISH_WOOP.some(f=>f[0]===k)) return;
    w.woop=Object.assign({}, (w.woop&&typeof w.woop==='object')?w.woop:{}, {[k]:String(v==null?'':v).trim().slice(0,300)});
    saveWishes();
  }
  /* ── В1+ «Шлях мрії» (28.11.2026): Сенс → Результат → Перешкода → План ──
     Сенс — це давнє поле w.desc («Чому я цього хочу»), решта — w.woop. Порожній крок не сірий:
     під ним два приклади з шаблонів (70-wish-path.js) і «Написати своє».
     Під планом — «Спрацювало сьогодні?»: w.woopLog={'РРРР-ММ-ДД':1|0}, лише з тапу. */
  const WISH_PATH=[ // ключ · назва uk · назва en · підказка uk · підказка en · колір
    ['why', 'Сенс · навіщо мені це', 'Meaning · why it matters', 'Що ця мрія дасть тобі по-справжньому?', 'What will this dream really give you?', '#34c77b'],
    ['res', 'Результат · як це відчувається', 'Outcome · how it feels', WISH_WOOP[0][3], WISH_WOOP[0][4], '#5b8def'],
    ['obs', 'Перешкода в мені', 'Inner obstacle', WISH_WOOP[1][3], WISH_WOOP[1][4], '#e0607e'],
    ['plan','План · якщо — то', 'Plan · if — then', WISH_WOOP[2][3], WISH_WOOP[2][4], '#e8a33c']
  ];
  function wishPathVal(w,k){
    if(!w) return '';
    if(k==='why') return typeof w.desc==='string'?w.desc:'';
    const wo=(w.woop&&typeof w.woop==='object')?w.woop:{};
    return typeof wo[k]==='string'?wo[k]:'';
  }
  // obsK — ключ перешкоди з бібліотеки (щоб показати плани саме під неї); своє слово — без ключа
  function wishPathSet(w,k,v,obsK){
    if(!w) return;
    if(k==='why'){ w.desc=String(v==null?'':v).trim().slice(0,500); saveWishes(); return; }
    if(k==='obs'){
      const wo=Object.assign({}, (w.woop&&typeof w.woop==='object')?w.woop:{});
      if(obsK) wo.obsK=String(obsK).slice(0,24); else delete wo.obsK;
      w.woop=wo;
    }
    wishWoopSet(w,k,v);
  }
  function wishLogSet(w,val){
    if(!w) return;
    const ds=ymdLocal(), log=Object.assign({}, (w.woopLog&&typeof w.woopLog==='object')?w.woopLog:{});
    if(log[ds]===val) delete log[ds]; else log[ds]=val?1:0;
    const old=new Date(); old.setDate(old.getDate()-60); const cut=ymdLocal(old);
    Object.keys(log).forEach(d=>{ if(d<cut) delete log[d]; });   // журнал не росте безкінечно
    w.woopLog=log; saveWishes();
  }
  function wishPathHTML(w){
    const en=ritEn(), log=(w.woopLog&&typeof w.woopLog==='object')?w.woopLog:{};
    const tpl=k=>(typeof wishPathTpl==='function')?wishPathTpl(k,w):[];
    const done=WISH_PATH.filter(f=>wishPathVal(w,f[0]).trim()).length;
    const steps=WISH_PATH.map((f,i)=>{
      const k=f[0], v=wishPathVal(w,k).trim(), last=i===WISH_PATH.length-1;
      let lbl=en?f[2]:f[1];
      if(k==='obs'&&v&&typeof wishObsName==='function'){ const nm=wishObsName(w); if(nm) lbl+=' · '+nm; }
      let body;
      if(v){
        body=`<button type="button" class="wp-val" data-wcpath="${k}"><small class="wp-k">${esc(lbl)}</small><span class="wp-v">${esc(v)}</span></button>`;
      } else {
        const ex=tpl(k).slice(0,2).map(x=>`<button type="button" class="wp-ex" data-wcex="${k}" data-wcexi="${x.i}">${esc(x.t)}</button>`).join('');
        body=`<div class="wp-empty"><small class="wp-k">${esc(lbl)}</small>
          <span class="wp-hint">${en?'Empty for now. Take an example or write your own:':'Ще порожньо. Візьми приклад або напиши своє:'}</span>
          <div class="wp-exs">${ex}<button type="button" class="wp-ex own" data-wcex="${k}">${en?'Write my own':'Написати своє'}</button></div></div>`;
      }
      if(k==='plan'&&v){
        const ds=ymdLocal(), today=log[ds];
        const days=[]; for(let j=6;j>=0;j--){ const d=new Date(); d.setDate(d.getDate()-j); const x=log[ymdLocal(d)];
          days.push(`<i class="${x===1?'on':(x===0?'off':'')}"></i>`); }
        const n=Object.keys(log).filter(d=>{ const lim=new Date(); lim.setDate(lim.getDate()-6); return d>=ymdLocal(lim)&&log[d]===1; }).length;
        body=`<div class="wp-plan">${body}
          <div class="wp-log"><span>${en?'Did it work today?':'Спрацювало сьогодні?'}</span>
            <button type="button" class="wp-yes ${today===1?'on':''}" data-wclog="1" aria-pressed="${today===1}">${en?'Yes':'Так'}</button>
            <button type="button" class="wp-no ${today===0?'on':''}" data-wclog="0" aria-pressed="${today===0}">${en?'Not yet':'Ще ні'}</button></div>
          <div class="wp-week" role="img" aria-label="${en?`Worked ${n} of 7 days`:`Спрацювало ${n} з 7 днів`}">${days.join('')}</div></div>`;
      }
      return `<div class="wp-step ${v?'has':'is-empty'} ${last?'last':''}" style="--wpc:${f[5]}">
        <div class="wp-rail"><span class="wp-dot">${i+1}</span>${last?'':'<i></i>'}</div>
        <div class="wp-body">${body}</div></div>`;
    }).join('');
    return `<div class="wcard-field">
      <div class="wcard-fl">🧭 ${en?'Dream path':'Шлях мрії'} · ${done}/${WISH_PATH.length}</div>
      <div class="wp">${steps}</div></div>`;
  }
  function pickProofPhoto(id, cb){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    const inp=document.createElement('input'); inp.type='file'; inp.accept='image/*';
    inp.onchange=()=>{ const f=(inp.files||[])[0]; inp.remove(); if(!f) return;
      compressImage(f,(dataUrl)=>{ w.proofImg=dataUrl; saveWishes(); if(cb)cb(); }); };
    inp.click();
  }
  function delWish(id){
    const w=wishes.find(x=>x.id===id);
    confirmSheet({
      title:'Прибрати з карти?',
      sub:w&&w.cap?('«'+w.cap+'» зникне з Карти бажань.'):'Цей образ зникне з Карти бажань.',
      okLabel:'Прибрати',
      onOk:()=>{
        // знімок цього образу більше нікому не потрібен
        try{ if(w){ window.photoDel(w.img); window.photoDel(w.thumb); } }catch(_){}
        wishes=wishes.filter(x=>x.id!==id); saveWishes(); renderWishes(); }
    });
  }

  // розпізнаємо відео-посилання → {url, thumb, app, kind}
  // app — посилання, яке iOS/Android краще відкриває в самому застосунку
  function parseVideo(url){
    if(!url) return null;
    const u=url.trim();
    // YouTube
    let m=u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if(m) return {url:u, thumb:`https://i.ytimg.com/vi/${m[1]}/mqdefault.jpg`, kind:'youtube'};
    // Vimeo
    if(/vimeo\.com\/\d+/.test(u)) return {url:u, thumb:'', kind:'vimeo'};
    // Instagram (Reel/Post) → схема instagram:// відкриває застосунок
    m=u.match(/instagram\.com\/(?:reel|reels|p|tv)\/([\w-]+)/);
    if(m) return {url:u, thumb:'', kind:'instagram'};
    if(/instagram\.com/.test(u)) return {url:u, thumb:'', kind:'instagram'};
    // TikTok
    if(/tiktok\.com/.test(u)) return {url:u, thumb:'', kind:'tiktok'};
    if(/fb\.watch|facebook\.com/.test(u)) return {url:u, thumb:'', kind:'social'};
    if(/^https?:\/\//.test(u)) return {url:u, thumb:'', kind:'link'};
    return null;
  }
  function addWishVideo(){
    inputModal({title:'Відео за посиланням', placeholder:'Встав лінк (YouTube, Reels, TikTok…)',
      onOk:(v)=>{
        const info=parseVideo(v);
        if(!info){ actionSheet({title:'Не схоже на посилання',sub:'Встав повний лінк, що починається з https://',items:[]}); return; }
        const id='v'+Date.now();
        wishes.push({id, type:'video', url:info.url, thumb:info.thumb||'', vkind:info.kind, cap:'', size:'wide'});
        saveWishes(); renderWishes();
        if(!info.thumb){
          setTimeout(()=>{
            actionSheet({
              title:'Поставити обкладинку?',
              sub:'Це відео не дає прев\u2019ю-кадр. Обери фото з галереї, щоб плитка не була чорною.',
              items:[
                {ic:'image', label:'Обрати обкладинку', primary:true, onClick:()=>setWishCover(id)},
                {ic:'edit', label:'Лишити без обкладинки', onClick:()=>askWishCap(id)}
              ]
            });
          },220);
        }else{
          setTimeout(()=>askWishCap(id),150);
        }
      }});
  }
  // поставити/змінити обкладинку відео-плитки фото з галереї
  function setWishCover(id){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    const inp=document.createElement('input');
    inp.type='file'; inp.accept='image/*'; inp.style.display='none';
    document.body.appendChild(inp);
    inp.onchange=()=>{
      const f=inp.files&&inp.files[0]; inp.remove();
      if(!f){ askWishCap(id); return; }
      compressImage(f,(dataUrl)=>{
        const prev=w.thumb; w.thumb=dataUrl; renderWishes();
        Promise.resolve(window.photoPut('wt_'+w.id, dataUrl)).then(ref=>{
          w.thumb=ref; if(prev&&prev!==ref) window.photoDel(prev); saveWishes(); });
      });
    };
    inp.click();
  }
  // відкрити відео — пробуємо застосунок, інакше браузер
  function openWishVideo(w){
    if(!w||!w.url) return;
    // адреса приходить і з хмари та бекапу — лише http(s) (safeHref, 18-debts.js):
    // «javascript:…» у location.href виконався б усередині застосунку
    const u=(typeof safeHref==='function')?safeHref(w.url):'';
    if(!u){ try{ plToast('⚠️ Це посилання не відкривається — воно пошкоджене або небезпечне'); }catch(_){} return; }
    // намагаємось відкрити напряму (iOS universal links самі перехоплять застосунок, якщо він є)
    try{ window.open(u,'_blank','noopener'); }
    catch(_){ try{ location.href=u; }catch(__){} }
  }

  // меню дій для плитки карти бажань
  function openWishMenu(id){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    const isVid=w.type==='video';
    const idx=wishes.findIndex(x=>x.id===id);
    const items=[];
    if(isVid){
      items.push({ic:'play', label:'Відкрити відео', sub:w.url, primary:true, onClick:()=>openWishVideo(w)});
      items.push({ic:'image', label:w.thumb?'Змінити обкладинку':'Додати обкладинку', sub:'Фото з галереї', onClick:()=>setWishCover(id)});
    }
    items.push({ic:'edit', label:'Підпис', sub:w.cap||'без підпису', onClick:()=>askWishCap(id)});
    if(typeof wishJarMenuItem==='function') items.push(wishJarMenuItem(w));
    items.push({ic:'calendar', label:'Дата', sub:w.targetDate||'без дати', onClick:()=>inputModal({title:'Дата образу', value:w.targetDate||'', placeholder:'Напр. січ 2027, 09.2026 або 2029', onOk:v=>{ w.targetDate=(v||'').trim(); saveWishes(); renderWishes(); }})});
    if(w.goalId && (goalsData.goals||[]).some(g=>g.id===w.goalId)){
      items.push({ic:'target', label:'Відкрити ціль', sub:'Це бажання вже ціль', primary:true, onClick:()=>{ goalsData.tab='goals'; saveGoals(); show('scr-goals'); try{renderGoals();}catch(_){} }});
    } else {
      items.push({ic:'target', label:'Зробити ціллю', sub:'Додати в Цілі з цим фото', primary:true, onClick:()=>wishToGoal(id)});
    }
    if(!isVid) items.push({ic:'photo', label:'Замінити фото', sub:'підпис, дата й ціль лишаються', onClick:()=>replaceWishPhoto(id)});
    /* Кадр фото (24.11.2026): точка фокусу w.focus — для ВСІХ місць, де видно цю мрію (Огляд, стіна «Моїх цілей»,
       герой «Мого року», папка цілі). Старий «Кадрувати для Огляду» (openPhotoCropEditor) без збільшення не рухався. */
    { const src = (w.type==='video') ? w.thumb : w.img;
      if(src) items.push({ic:'crop', label:'Кадр фото',
        sub: wishFocusXY(w) ? 'Точку вибрано · тап, щоб змінити' : 'Що має бути видно на всіх картках',
        onClick:()=>wishFocusEditor(id) });
    }
    if(idx>0) items.push({ic:'up', label:'Перемістити вперед', onClick:()=>moveWish(id,-1)});
    if(idx<wishes.length-1) items.push({ic:'down', label:'Перемістити назад', onClick:()=>moveWish(id,1)});
    items.push({ic:'trash', label:'Прибрати з карти', danger:true, onClick:()=>delWish(id)});
    actionSheet({ title:w.cap||(isVid?'Відео':'Образ'), items });
  }
  function moveWish(id,dir){
    const i=wishes.findIndex(x=>x.id===id); if(i<0) return;
    const j=i+dir; if(j<0||j>=wishes.length) return;
    const t=wishes[i]; wishes[i]=wishes[j]; wishes[j]=t;
    saveWishes(); renderWishes();
  }
  // Перетворити бажання на ціль (одне джерело правди: зв'язок через id)
  // after(gid) — хто відкрив (екран «Мій рік») сам покаже нову ціль; без нього — як раніше, питання «Відкрити Цілі?»
  function wishToGoal(id, after){
    const w=wishes.find(x=>x.id===id); if(!w) return;
    const cover = w.type==='video' ? (w.thumb||'') : (w.img||'');
    inputModal({ title:'Зробити ціллю', value:w.cap||'', placeholder:'Напр. Поїздка в Париж, 2027',
      onOk:(name)=>{
        const nm=(name||'').trim(); if(!nm) return;
        if(!Array.isArray(goalsData.goals)) goalsData.goals=[];
        const colors=['#5b8def','#34c77b','#e8843c','#c77dff','#f0b429','#4ecdc4'];
        const gid='g_'+Date.now();
        goalsData.goals.push({ id:gid, name:nm, emoji:'⭐',
          color:colors[goalsData.goals.length%colors.length], steps:[], track:{}, days:{},
          folderKey:null, open:true, wishId:w.id, wishImg:cover });
        w.goalId=gid;
        saveWishes(); saveGoals();
        if(typeof after==='function'){ after(gid); return; }
        confirmSheet({
          title:'Бажання стало ціллю ⭐',
          sub:'«'+nm+'» тепер у Цілях з цим фото. Відкрити зараз?',
          ic:'🎯', okLabel:'Відкрити Цілі',
          onOk:()=>{ goalsData.tab='goals'; saveGoals(); show('scr-goals'); try{renderGoals();}catch(_){} }
        });
      }});
  }




  // ═══ FD26T · РАНКОВИЙ РИТУАЛ «Стрічка дня» — ефір + щоденник + відео-полиця ═══
  const RIT_KEY='ritual_board';
  let RIT={days:{},mix:[],links:[]};
  /* Набір кроків ранку (06.10.2026) — окремим ключем: стара збірка (Mac, старий кеш)
     переписує ritual_board цілком і не знає про кроки, тож у тому ключі вона б їх стерла.
     Порожньо — діє шаблон «Мій теперішній ранок». */
  const RIT_STEPS_KEY='ritual_steps';
  let RIT_STEPS=null;
  try{ [RIT_KEY,RIT_STEPS_KEY].forEach(k=>{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(k)<0) window.FLOW_KEYS.push(k); }); }catch(_){}
  /* Читається двічі: одразу при старті (локальна копія — щоб ранок відкрився вранці без очікування)
     і в load() (27-canvas.js) разом з усім — тоді ключі позначені прочитаними (storeMarkRead),
     і перша правка зливається з хмарою, а не затирає її. Після читання ранок на екрані
     перемальовується, щоб тап не пішов у старий обʼєкт дня. */
  async function loadRitual(){
    try{ const r=await window.storage.get(RIT_KEY,false);
      if(r&&r.value){ const d=JSON.parse(r.value); if(d&&typeof d==='object'){ RIT={days:d.days||{},mix:d.mix||[],links:d.links||[]}; } } }catch(_){}
    try{ const r2=await window.storage.get(RIT_STEPS_KEY,false);
      if(r2&&r2.value){ const a=JSON.parse(r2.value); if(Array.isArray(a)) RIT_STEPS=a; } }catch(_){}
    try{ ritualRerender(); }catch(_){}
  }
  function saveRitual(){ try{ const p=window.storage.set(RIT_KEY,JSON.stringify(RIT),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }
  function saveRitSteps(){ try{ const p=window.storage.set(RIT_STEPS_KEY,JSON.stringify(RIT_STEPS||[]),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }
  let __ritLoad=null; try{ __ritLoad=loadRitual(); }catch(_){}

  function ritualRerender(){ try{
    // ранок у шторці (відкрита з «Мого світу») — перемальовуємо і її
    const sh=document.getElementById('ritSheetBody');
    // шторка з гри — завжди Ранок, хоч би який настрій зараз на Карті
    if(sh) ritWithCtx('m',()=>{ sh.innerHTML=ritualInnerHTML(); ritualBind(sh); });
    if(typeof moodFocusRerender==='function') moodFocusRerender();
    const s=document.getElementById('scr-wishes');
    if(s&&s.classList.contains('active')) renderWishes();
    if(typeof window.__rmsRedraw==='function') window.__rmsRedraw(); }catch(_){} }   // шторка «Медіа ранку» (73-rit-media.js)
  // ранок шторкою поверх будь-якого екрана (вхід із гри); записує, як і завжди, сам Frequency
  function ritualSheet(opts){ try{
    opts=opts||{};
    const old=document.getElementById('ritSheet'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='asheet rit-sheet'; ov.id='ritSheet';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Ранковий ритуал');
    const dt=new Date().toLocaleDateString('uk-UA',{weekday:'long',day:'numeric',month:'long'});
    ov.innerHTML=`<div class="asheet-in"><div class="asheet-grip"></div>
      <div class="rsh-h"><span><b>Ранок</b><small>${esc(dt)}</small></span><button type="button" class="rsh-x" aria-label="Закрити">✕</button></div>
      <div class="rit-wrap rsh-body" id="ritSheetBody"></div></div>`;
    document.body.appendChild(ov);
    const close=()=>{ ritStopAll(); ov.remove(); if(opts.onClose) try{ opts.onClose(); }catch(_){} };
    ov.querySelector('.rsh-x').onclick=close;
    ov.onclick=e=>{ if(e.target===ov) close(); };
    (__ritLoad||Promise.resolve()).then(()=>ritualRerender());
  }catch(e){ console.error('ritualSheet',e); } }
  try{ window.ritualSheet=ritualSheet; }catch(_){}
  /* Для «Мого світу» (міст 38-world.js) — лише читання. Гра отримує копії простих значень,
     не самі обʼєкти RIT, тож змінити дані ранку звідти не може. */
  function ritForWorld(){ return ritWithCtx('m',ritForWorldM); }
  function ritForWorldM(){
    const today=ritDs(0), steps=ritSteps(), td=RIT.days[today]||{}, days={};
    for(let i=0;i<70;i++){ const ds=ritDs(-i), r=RIT.days[ds]; if(!r) continue;
      days[ds]=i===0?{done:!!r.done, n:steps.filter(s=>ritStepDone(s,r)).length, of:steps.length}
                    :{done:!!r.done, n:Math.max(0,+r.n||0), of:Math.max(0,+r.of||0)}; }
    const st=ritStreak();
    return {today, done:!!td.done, n:steps.filter(s=>ritStepDone(s,td)).length, of:steps.length,
      streak:st.s, best:st.best, tpl:ritTplName(), wishes:wishes.length, days};
  }
  function ritDayForWorld(ds){ return ritWithCtx('m',()=>ritDayForWorldM(ds)); }
  function ritDayForWorldM(ds){
    if(typeof ds!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(ds)) return null;
    const r=RIT.days[ds]; if(!r) return null;
    const own={}; ritSteps().forEach(s=>{ own[s.id]=s; });
    const texts=[], marks=[];
    Object.keys(r).forEach(k=>{
      const c=ritCat(k), m=c||(Object.prototype.hasOwnProperty.call(own,k)?own[k]:null); if(!m) return;
      const meta=ritMeta(c?{id:k}:m);
      if(meta.ty==="text" && typeof r[k]==="string" && r[k].trim()) texts.push({t:String(meta.t), v:r[k].trim().slice(0,300)});
      else if((meta.ty==="check"||meta.ty==="timer"||meta.ty==="mix"||meta.ty==="link") && r[k]) marks.push(String(meta.t));
    });
    let photo="";
    try{ if(r.photo&&r.photo.url){ const u=window.photoSrc?window.photoSrc(r.photo.url):r.photo.url;
      // гра (CSP misto.html) показує лише вбудовані картинки; фото з хмари — тільки позначкою hasPhoto
      if(typeof u==="string"&&/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u)) photo=u; } }catch(_){}
    return {ds, done:!!r.done, n:Math.max(0,+r.n||0), of:Math.max(0,+r.of||0), texts:texts.slice(0,6), marks:marks.slice(0,8), photo, hasPhoto:!!r.photo};
  }
  function goRitual(){ try{ renderWishes(); show('scr-wishes');
    setTimeout(()=>{ try{ const el=document.getElementById('ritInline');
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(_){}} ,180);
  }catch(e){ console.error('goRitual',e); } }

  // ── вранці ритуал уже відкритий: без тапів по «Відкрити» ──
  try{
    if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf('rit_auto')<0) window.FLOW_KEYS.push('rit_auto');
    (__ritLoad||Promise.resolve()).then(function(){ setTimeout(function(){ try{
      var h=new Date().getHours(), ds=ritDs(0);
      var done=RIT.days[ds]&&RIT.days[ds].done;
      var home=document.getElementById('scr-home');
      if(h>=4 && h<12 && !done
        && localStorage.getItem('rit_auto')!==ds
        && home && home.classList.contains('active')){
        localStorage.setItem('rit_auto',ds);
        goRitual();
      }
    }catch(_){} },1200); });
  }catch(_){}

  /* ── «Мої настрої» (16.11.2026): ранок — лише один із настроїв ──
     ritCtx каже, чий набір зараз у роботі: 'm' — Ранок (ключі ritual_board / ritual_steps, як і було),
     інакше id настрою з moods_v1 (58-moods.js). Усі функції нижче питають дні й кроки через нього,
     тож картки кроків, конструктор і «День зараховано» однакові для всіх настроїв. */
  let ritCtx='m';
  function ritWithCtx(ctx,fn){ const was=ritCtx; ritCtx=ctx||'m'; try{ return fn(); }finally{ ritCtx=was; } }
  /* Настрою вже нема (видалили на іншому пристрої, поки він був відкритий тут) — віддаємо
     порожній тимчасовий обʼєкт, а НЕ дні Ранку: інакше відповідь настрою лягла б у ранок. */
  function ritDaysObj(){
    if(ritCtx==='m') return RIT.days;
    const o=(typeof moodDaysOf==='function')?moodDaysOf(ritCtx):null;
    return o||{};
  }
  function ritDay(ds){ const D=ritDaysObj(); if(!D[ds]) D[ds]={}; return D[ds]; }
  function ritDs(off){ const d=new Date(); d.setDate(d.getDate()+off); return ymdLocal(d); }
  function ritStreak(){
    const D=ritDaysObj();
    let s=0; for(let i=0;i<400;i++){ const ds=ritDs(-i);
      if(D[ds]&&D[ds].done) s++;
      else if(i===0) continue; else break; }
    let best=0,cur=0;
    Object.keys(D).sort().forEach((ds,i,arr)=>{
      if(!D[ds].done){ cur=0; return; }
      if(i>0){ const prev=new Date(arr[i-1]), me=new Date(ds);
        cur=(D[arr[i-1]].done && (me-prev)<=90000000)?cur+1:1;
      } else cur=1;
      if(cur>best) best=cur;
    });
    return {s,best:Math.max(best,s)};
  }
  function ytId(u){ try{ const m=String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m?m[1]:null; }catch(_){ return null; } }
  function fmtDur(sec){ sec=Math.max(0,sec|0); return (sec/60|0)+':'+String(sec%60).padStart(2,'0'); }

  // ── запис аудіо: slot='mix' або 'a1'|'a2'|'a3' (поле щоденника) ──
  let ritRec=null, ritRecT=null, ritRecSec=0, ritAudio=null, ritMixQ=[], ritMixOn=false;
  function ritStopAll(){ try{ if(ritRec) ritRec.stop(); }catch(_){}
    try{ if(ritAudio){ ritAudio.pause(); ritAudio=null; } }catch(_){} ritMixOn=false; }
  async function ritRecord(slot){
    if(ritRec){ try{ ritRec.stop(); }catch(_){} return; }
    const ctx0=ritCtx;   // голос пишеться лише в Ранку; поки йде запис, людина може тапнути інший настрій
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const mime=MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':(MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':'');
      ritRec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
      const chunks=[]; ritRecSec=0;
      ritRec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
      ritRec.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop());
        clearInterval(ritRecT); const sec=ritRecSec; const mt=ritRec.mimeType||'audio/mp4'; ritRec=null;
        const blob=new Blob(chunks,{type:mt});
        if(blob.size<1200){ try{plToast('🎙 Закоротко');}catch(_){}; ritualRerender(); return; }
        const fr=new FileReader();
        fr.onload=()=>{ const a=fr.result; ritCtx=ctx0;
          if(slot==='mix') RIT.mix.push({id:'m'+Date.now(),label:'Запис · '+ritDs(0).slice(5),a,dur:sec});
          else { const d=ritDay(ritDs(0)); d[slot]={a,dur:sec}; }
          if(slot==='mix') ritDay(ritDs(0)).mix=1;
          ritSaveToday(); ritualRerender();
          try{ window.platform.haptic('medium'); }catch(_){}
        };
        fr.readAsDataURL(blob);
      };
      ritRec.start(); ritRecT=setInterval(()=>{ ritRecSec++;
        // голос лягає в ritual_board цілим base64 — більше хвилини швидко з'їсть памʼять і синк
        if(ritRecSec>=60 && ritRec){ try{ ritRec.stop(); plToast('🎙 Хвилина — запис збережено'); }catch(_){} }
        document.querySelectorAll('.rit-rectm').forEach(t=>{ t.textContent='● '+fmtDur(ritRecSec); }); },1000);
      ritualRerender(); // покаже стан запису
      try{ plToast('🎙 Говори — тап ще раз, щоб зупинити'); }catch(_){}
    }catch(e){ ritRec=null; try{ plToast('⚠️ Нема доступу до мікрофона'); }catch(_){} }
  }
  /* safety-stop: запис ритуалу не має тихо писати у фоні, коли апку згорнули */
  document.addEventListener('visibilitychange',function(){
    if(document.hidden&&ritRec){
      try{ plToast('🎙 Запис зупинено — застосунок згорнуто'); }catch(_){}
      try{ ritRec.stop(); }catch(_){}
    }
  });
  function ritPlay(a){ ritStopAll(); try{ ritAudio=new Audio(a); ritAudio.play().catch(()=>{}); }catch(_){} }
  function ritMixPlay(btn){
    if(ritMixOn){ ritStopAll(); ritualRerender(); return; }
    ritMixQ=RIT.mix.map(m=>m.a); if(!ritMixQ.length){ try{plToast('Спершу запиши себе 🎙');}catch(_){} return; }
    ritMixOn=true; let i=0;
    { const dd=ritDay(ritDs(0)); if(!dd.mix){ dd.mix=1; ritSaveToday(); } }
    const next=()=>{ if(!ritMixOn||i>=ritMixQ.length){ ritMixOn=false; ritualRerender(); return; }
      try{ ritAudio=new Audio(ritMixQ[i++]); ritAudio.onended=next; ritAudio.play().catch(()=>{ next(); }); }catch(_){ next(); } };
    next(); ritualRerender();
  }
  function ritFieldMic(slot){
    const d=ritDay(ritDs(0)), cur=d[slot];
    if(ritRec){ ritRecord(slot); return; }
    if(!cur){ ritRecord(slot); return; }
    actionSheet({title:'Аудіо · '+fmtDur(cur.dur||0), items:[
      {ic:WICONS.play, label:'Прослухати', onClick:()=>ritPlay(cur.a)},
      {ic:'edit', label:'Перезаписати', onClick:()=>{ delete d[slot]; ritSaveToday(); ritRecord(slot); }},
      {ic:'trash', label:'Прибрати', danger:true, onClick:()=>{ delete d[slot]; ritSaveToday(); ritualRerender(); }}
    ]});
  }
  function ritMixMenu(){
    if(typeof ritMediaSheet==='function'){ ritMediaSheet('voice'); return; }
    if(!RIT.mix.length){ ritRecord('mix'); return; }
    const items=RIT.mix.map(m=>({ic:WICONS.play, label:m.label, sub:fmtDur(m.dur||0),
      onClick:()=>ritPlay(m.a)}));
    items.push({ic:'trash', label:'Видалити останній запис', danger:true,
      onClick:()=>{ RIT.mix.pop(); saveRitual(); ritualRerender(); }});
    actionSheet({title:'Мікс · '+RIT.mix.length+' зап.', items});
  }
  function ritAddLink(){
    inputModal({title:'Посилання на відео', placeholder:'https://youtube.com/…', onOk:u=>{
      u=(u||'').trim(); if(!u) return;
      if(!/^https?:\/\//i.test(u)) u='https://'+u;
      inputModal({title:'Назва (як тобі зручно)', placeholder:'Напр. Goggins · човни', onOk:t=>{
        RIT.links.push({id:'l'+Date.now(), url:u, title:(t||'').trim()||u.replace(/^https?:\/\/(www\.)?/,'').slice(0,40)});
        saveRitual(); ritualRerender();
      }});
    }});
  }
  function ritLinkMenu(id){
    const l=RIT.links.find(x=>x.id===id); if(!l) return;
    actionSheet({title:l.title, items:[
      {ic:'edit', label:'Перейменувати', onClick:()=>inputModal({title:'Назва', value:l.title,
        onOk:v=>{ l.title=(v||'').trim()||l.title; saveRitual(); ritualRerender(); }})},
      {ic:'trash', label:'Прибрати з полиці', danger:true,
        onClick:()=>{ RIT.links=RIT.links.filter(x=>x.id!==id); saveRitual(); ritualRerender(); }}
    ]});
  }

  // ── Ранок із кроків (05.10.2026): ритуал = набір кроків каталогу, а не три сталі записи ──
  // Значення кроку лежить у дні під його id (d.j1, d.grat, d.water…), голос — під a1..a3 або 'a_'+id.
  // Поки людина не змінила набір, діє шаблон «Мій теперішній ранок» — це рівно те, що було раніше.
  const RIT_CAT={
    mix:{t:'Голос із майбутнього', ty:'mix', ic:'🎙'},
    j1:{t:'Я — людина, яка…', ty:'text', ph:'…дописуй речення про свою ідентичність', a:'a1', ic:'🪞'},
    j2:{t:'Вчорашній доказ', ty:'text', ph:'Що вчора підтвердило, що ти вже ця людина?', a:'a2', ic:'🧾'},
    j3:{t:'Намір на сьогодні', ty:'text', ph:'Одна дія, яка наближає твою дату', a:'a3', ic:'🎯'},
    grat:{t:'Вдячність', ty:'text', ph:'За що сьогодні відчуваєш вдячність?', ic:'💛'},
    photo:{t:'Фото дня', ty:'photo', ic:'📸'},
    video:{t:'Відео-полиця', ty:'link', ic:'▶️'},
    vis:{t:'Візуалізація', te:'Visualization', ty:'timer', sec:160, sub:'сеанс: результат · процес · перешкода · план', sube:'session: outcome · process · obstacle · plan', ic:'✨'},
    breath:{t:'Дихання 4·7·8', ty:'timer', sec:120, sub:'вдих 4 · затримка 7 · видих 8', ic:'🌬'},
    med:{t:'Медитація', ty:'timer', sec:300, sub:'тиша і дихання', ic:'🧘'},
    water:{t:'Склянка води', ty:'check', ic:'💧'},
    move:{t:'Рух / зарядка', ty:'check', ic:'🏃'},
    // ── кроки з каталогу методик (28.11.2026); te/phe/sube — англійською ──
    light:{t:'Денне світло', te:'Daylight', ty:'timer', sec:600, sub:'вийти надвір, без сонцезахисних окулярів', sube:'go outside, no sunglasses', ic:'☀️'},
    coffee:{t:'Кава — через 90 хв', te:'Coffee after 90 min', ty:'check', sub:'після пробудження', sube:'after waking up', ic:'☕'},
    aff:{t:'Афірмація', te:'Affirmation', ty:'text', ph:'Одне речення в теперішньому часі: «Я…»', phe:'One sentence in the present tense: “I am…”', ic:'💬'},
    great:{t:'Що зробить сьогодні чудовим?', te:'What would make today great?', ty:'text', ph:'Три маленькі речі', phe:'Three small things', ic:'🌤'},
    read:{t:'Читання', te:'Reading', ty:'timer', sec:600, sub:'10 сторінок книжки, що веде до мрії', sube:'10 pages of a book that moves you forward', ic:'📖'},
    pages:{t:'Ранкові сторінки', te:'Morning pages', ty:'text', ph:'Пиши все, що в голові, без зупинок і правок', phe:'Write whatever is in your head, no stopping, no editing', ic:'📝'},
    stoic:{t:'Що в моїй владі сьогодні?', te:'What is in my control today?', ty:'text', ph:'А що — ні, і це можна відпустити', phe:'And what is not — let it go', ic:'🏛'},
    premed:{t:'Що може піти не так?', te:'What could go wrong?', ty:'text', ph:'І як я на це відповім', phe:'And how I will respond', ic:'🛡'},
    frog:{t:'Головна справа — першою', te:'Most important task first', ty:'text', ph:'Одна найважча справа, до пошти і стрічки', phe:'One hardest task, before email and feeds', ic:'🐸'},
    reflect:{t:'Роздуми і запис', te:'Reflect and write', ty:'timer', sec:1200, sub:'план, щоденник, тиша', sube:'plan, journal, silence', ic:'🧭'},
    learn:{t:'Навчання', te:'Learning', ty:'timer', sec:1200, sub:'книжка, курс, подкаст', sube:'book, course, podcast', ic:'🎓'}
  };
  /* Каталог ранків (Р1, 28.11.2026): методики з автором і хвилинами. Перші чотири — ті, що були
     раніше, «Мій теперішній ранок» — першим, тож ранок, який людина вже має, лишається як був. */
  const RIT_TPL=[
    {k:'now',   t:'Мій теперішній ранок', te:'My current morning', who:'голос, щоденник, фото, відео', whoe:'voice, journal, photo, video', min:10, s:['mix','j1','j2','j3','photo','video']},
    {k:'m5',    t:'5 хвилин',             te:'5 minutes',          who:'вода, намір, мрія', whoe:'water, intention, dream', min:5, s:['water','j3','vis']},
    {k:'calm',  t:'Тиха голова',          te:'Quiet mind',         who:'дихання і тиша', whoe:'breathing and silence', min:10, s:['breath','grat','med','j3']},
    {k:'sport', t:'Спорт зранку',         te:'Morning sport',      who:'вода і рух', whoe:'water and movement', min:10, s:['water','move','j3']},
    {k:'fmj',   t:'5-Minute Journal',     te:'5-Minute Journal',   who:'Intelligent Change', min:5, s:['grat','great','aff']},
    {k:'frog',  t:'З’їж жабу',       te:'Eat the frog',       who:'Brian Tracy', min:5, s:['water','frog']},
    {k:'stoic', t:'Стоїчний ранок',       te:'Stoic morning',      who:'Марк Аврелій, Сенека', whoe:'Marcus Aurelius, Seneca', min:5, s:['stoic','premed','j3']},
    {k:'prime', t:'Праймінг',             te:'Priming',            who:'Tony Robbins', min:10, s:['breath','grat','vis']},
    {k:'savers',t:'Miracle Morning · SAVERS', te:'Miracle Morning · SAVERS', who:'Hal Elrod', min:20, s:['med','aff','vis','move','read','grat']},
    {k:'light', t:'Світло і рух',         te:'Light and movement', who:'Andrew Huberman', min:15, s:['water','light','move','coffee']},
    {k:'pages', t:'Ранкові сторінки',     te:'Morning pages',      who:'Julia Cameron', min:25, s:['water','pages','j3']},
    {k:'club',  t:'20 / 20 / 20',         te:'20 / 20 / 20',       who:'Robin Sharma · Клуб 5 ранку', whoe:'Robin Sharma · The 5AM Club', min:60, s:['move','reflect','learn']}
  ];
  // мова кроків і шаблонів: англійська — лише там, де є переклад (te/phe/sube/whoe)
  function ritEn(){ try{ return (window.flowLang&&window.flowLang())==='en'; }catch(_){ return false; } }
  function ritLoc(o){ if(!o||!ritEn()) return o;
    return Object.assign({},o,{t:o.te||o.t, ph:o.phe||o.ph, sub:o.sube||o.sub, who:o.whoe||o.who}); }
  const RIT_TY={text:'текст', check:'галочка', timer:'таймер', mix:'аудіо', photo:'фото', link:'посилання'};
  // крок із даних → безпечний обʼєкт; чуже/зіпсоване відкидаємо
  function ritCleanStep(s){
    if(!s||typeof s!=='object'||typeof s.id!=='string') return null;
    if(Object.prototype.hasOwnProperty.call(RIT_CAT,s.id)) return {id:s.id};
    if(!/^c_[a-z0-9]{2,16}$/.test(s.id)) return null;
    const ty=['text','check','timer'].indexOf(s.ty)>=0?s.ty:'check';
    const t=String(s.t||'').trim().slice(0,80); if(!t) return null;
    const o={id:s.id, ty, t};
    if(ty==='timer') o.sec=Math.max(30,Math.min(3600,(+s.sec|0)||180));
    return o;
  }
  // кроки, що зберігають великі файли чи спільні полиці ранку — лише в Ранку
  const RIT_MORNING_ONLY=['mix','photo','video'];
  function ritSteps(){
    if(ritCtx!=='m' && typeof moodStepsOf==='function')
      return (moodStepsOf(ritCtx)||[]).map(ritCleanStep).filter(s=>s&&RIT_MORNING_ONLY.indexOf(s.id)<0);
    const arr=Array.isArray(RIT_STEPS)?RIT_STEPS.map(ritCleanStep).filter(Boolean):[];
    return arr.length?arr:RIT_TPL[0].s.map(id=>({id}));
  }
  const RIT_OWN_IC={text:'✍️', check:'☑️', timer:'⏱'};
  function ritCat(id){ return Object.prototype.hasOwnProperty.call(RIT_CAT,id)?ritLoc(RIT_CAT[id]):null; }
  function ritMeta(s){ const c=ritCat(s.id); return c?Object.assign({id:s.id},c):Object.assign({ic:RIT_OWN_IC[s.ty]||'•'},s); }
  /* Голос — лише в трьох старих записах (a1..a3). Аудіо лягає в ritual_board цілим base64,
     тож голос у кожному новому кроці швидко з'їв би памʼять браузера. */
  function ritAudioKey(s){ if(ritCtx!=='m') return null; const c=ritCat(s.id); return (c&&c.a)||null; }
  function ritStepDone(s,d){
    const m=ritMeta(s);
    if(m.ty==='text'){ const ak=ritAudioKey(s); return !!((d[s.id]&&String(d[s.id]).trim())||(ak&&d[ak])); }
    if(m.ty==='photo') return !!d.photo;
    return !!d[s.id]; // mix / link / timer / check — позначка 1 у дні
  }
  // день знає, скільки кроків тоді було і скільки зроблено (для календаря, навіть коли набір зміниться)
  function ritTouch(d){ try{ const st=ritSteps(); d.of=st.length; d.n=st.filter(s=>ritStepDone(s,d)).length; }catch(_){} }
  function ritSaveToday(){
    if(ritCtx!=='m'){   // настрій: пишемо лише moods_v1 і лише якщо настрій ще існує
      if(typeof moodGet==='function' && moodGet(ritCtx)){ ritTouch(ritDay(ritDs(0))); saveMoods(); }
      return; }
    ritTouch(ritDay(ritDs(0))); saveRitual(); }
  function ritTplName(){
    if(ritCtx!=='m' && typeof moodName==='function') return moodName(ritCtx);
    const ids=ritSteps().map(s=>s.id).join(',');
    const t=RIT_TPL.find(x=>x.s.join(',')===ids);
    return t?ritLoc(t).t:(ritEn()?'my own set':'свій набір');
  }
  // кроки, у яких своя картка (мікс, фото, відео); решта — однаковий рядок
  function ritStepHTML(s,d){
    const m=ritMeta(s);
    if(m.ty==='mix') return ritMixHTML();
    if(m.ty==='photo') return ritPhotoCardHTML(d);
    if(m.ty==='link') return ritLinksHTML();
    if(m.ty==='text'){
      const val=d[s.id]||'', ak=ritAudioKey(s), au=ak?d[ak]:null;
      const ph=m.ph||'Тап — написати';
      return `<div class="glass jr">
        <div class="lb">${esc(m.t)}</div>
        <div class="tx ${val?'':'ph'}" data-rjr="${esc(s.id)}">${val?esc(val):esc(ph)}</div>
        ${ak?`<span class="mic ${au?'has':''}" data-rmic="${esc(ak)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg></span>`:''}
        ${au?`<span class="adur">${fmtDur(au.dur||0)}</span>`:''}
      </div>`;
    }
    const done=ritStepDone(s,d);
    const sub=m.ty==='timer'?(fmtDur(m.sec||180)+(m.sub?' · '+m.sub:'')):(m.sub||RIT_TY[m.ty]);
    const right=m.ty==='timer'
      ? (done?'<span class="rst-ok">✓</span>':`<span class="rst-go">Почати</span>`)
      : `<span class="rst-chk ${done?'on':''}">${done?'✓':''}</span>`;
    return `<button type="button" class="glass rstep ${done?'done':''}" data-rstep="${esc(s.id)}">
      <span class="rst-ic">${esc(m.ic||'•')}</span>
      <span class="rst-tx"><b>${esc(m.t)}</b><small>${esc(sub)}</small></span>${right}</button>`;
  }
  function ritMixHTML(){
    const mixDur=RIT.mix.reduce((s,m)=>s+(m.dur||0),0), recLive=!!ritRec;
    return `<div class="glass mix">
        <button class="pl" data-rmixpl="1">${ritMixOn?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6v12M15 6v12"/></svg>':WICONS.play}</button>
        <span class="tx"><b>Ранковий мікс · ${fmtDur(mixDur)}</b>
          <small>${RIT.mix.length?('твій голос · '+RIT.mix.length+' зап. · тап ▸ слухати'):'запиши себе з майбутнього — 30–60 с'}</small></span>
        <span class="tm rit-rectm">${recLive?'● '+fmtDur(ritRecSec):''}</span>
        <button class="rec ${recLive?'live':''}" data-rmixrec="1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg></button>
      </div>`;
  }
  function ritLinksHTML(){
    const links=RIT.links.map(l=>{ const id=ytId(l.url);
      const th=id?`background-image:url('https://img.youtube.com/vi/${id}/hqdefault.jpg')`:'';
      const dom=String(l.url||'').replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
      return `<div class="vcard" data-rlk="${esc(l.id)}">
        <div class="vth ${id?'':'vempty'}" style="${th}">
          <span class="pb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="8 5 18 12 8 19" fill="currentColor" stroke="none"/></svg></span>
          <button class="vmn" data-rlmenu="${esc(l.id)}">⋯</button></div>
        <div class="vin"><b>${esc(l.title)}</b><small><span class="src">▶</span>${esc(dom)}</small></div>
      </div>`; }).join('');
    return `<div class="rit-sec"><span>Візія · відео</span><span><button type="button" class="add" data-rmedia="video">Полиця</button> <span class="add" data-raddlk="1">＋ посилання</span></span></div>
      <div class="vrail">${links||'<div class="vhint">Додай відео, які повертають тебе в стан «я вже там»</div>'}</div>`;
  }
  function ritualInnerHTML(){
    const today=ritDs(0), d=ritDay(today), st=ritStreak(), steps=ritSteps(), D=ritDaysObj();
    const DW=['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
    // місячний %
    const now=new Date(); let mDone=0,mDays=now.getDate();
    for(let i=1;i<=mDays;i++){ const ds=ymdLocal(new Date(now.getFullYear(),now.getMonth(),i));
      if(D[ds]&&D[ds].done) mDone++; }
    const nDone=steps.filter(s=>ritStepDone(s,d)).length;
    const cal=[]; for(let i=-10;i<=2;i++){ const dd=new Date(); dd.setDate(dd.getDate()+i);
      const ds=ymdLocal(dd), rec=D[ds];
      // сьогодні рахуємо наживо за поточним набором, минулі дні — за тим, що збереглось того дня
      const n=i===0?nDone:(rec&&rec.n)||0;
      const cls=rec&&rec.done?'done':(n>0?'part':(i<0?'miss':''));
      cal.push(`<div class="cd ${i===0?'today':''} ${cls}"${i===0?' data-rtoday="1"':''}>
        <s>${DW[dd.getDay()]}</s><b>${dd.getDate()}</b><i></i></div>`); }
    return `
      <div class="rit-cal">${cal.join('')}</div>
      <div class="rit-streak">🔥 <b>стрік ${st.s} ${st.s===1?'день':(st.s>=2&&st.s<=4?'дні':'днів')}</b> · найкращий — ${st.best} · ${mDays?Math.round(mDone/mDays*100):0}% місяця</div>
      <button type="button" class="rit-set" data-rset="1">
        <span class="rs-t"><b>${ritCtx==='m'?'Мій ранок · ':''}${esc(ritTplName())}</b><small>${nDone} з ${steps.length} кроків</small></span>
        <span class="rs-e">Змінити</span>
        <span class="rs-bar"><i style="width:${steps.length?Math.round(nDone/steps.length*100):0}%"></i></span></button>
      ${steps.map(s=>ritStepHTML(s,d)).join('')}
      <button class="rit-done ${d.done?'ok':''}" data-rdone="1">${d.done?'✓ День зараховано':'🔥 День зараховано'}</button>`;
  }
  // root — контейнер ранку (у Карті бажань або в шторці поверх гри); id не вживаємо, бо ранок буває на екрані двічі
  function ritualBind(root){
    root=root||document.getElementById('ritInline'); if(!root) return;
    /* Чий набір намальовано в цьому контейнері — того й торкаються тапи: перед будь-яким
       обробником усередині (фаза захоплення) повертаємо ritCtx до настрою контейнера. */
    const ctx=ritCtx;
    if(root.__ritCap) root.removeEventListener('click',root.__ritCap,true);
    root.__ritCap=()=>{ ritCtx=ctx; }; root.addEventListener('click',root.__ritCap,true);
    const today=ritDs(0), d=ritDay(today);
    const $q=sel=>root.querySelector(sel), $a=sel=>root.querySelectorAll(sel);
    // календар одразу відкритий на сьогодні (без анімації, щоб не смикалось)
    requestAnimationFrame(()=>{ try{
      const t=$q('[data-rtoday]'), c=t&&t.parentElement;
      if(c) c.scrollLeft=Math.max(0, t.offsetLeft-(c.clientWidth-t.offsetWidth)/2);
    }catch(_){}});
    const pl=$q('[data-rmixpl]'); if(pl) pl.onclick=e=>ritMixPlay(e.currentTarget);
    const rc=$q('[data-rmixrec]'); if(rc) rc.onclick=()=>ritRec?ritRecord('mix'):ritMixRecTap();
    const al=$q('[data-raddlk]'); if(al) al.onclick=ritAddLink;
    $a('[data-rmedia]').forEach(el=>el.onclick=()=>{ if(typeof ritMediaSheet==='function') ritMediaSheet(el.dataset.rmedia); });
    const rs=$q('[data-rset]'); if(rs) rs.onclick=ritEditor;
    $a('[data-rjr]').forEach(el=>el.onclick=()=>{
      const id=el.dataset.rjr, m=ritMeta(ritSteps().find(s=>s.id===id)||{id});
      inputModal({title:m.t, value:d[id]||'', placeholder:m.ph||'',
        // день беремо наново: поки відкрите вікно, дані могли перечитатись із хмари (новий обʼєкт)
        onOk:v=>{ ritCtx=ctx; ritDay(today)[id]=(v||'').trim().slice(0,2000); ritSaveToday(); ritualRerender(); }}); });
    $a('[data-rmic]').forEach(el=>el.onclick=e=>{ e.stopPropagation(); ritFieldMic(el.dataset.rmic); });
    $a('[data-rstep]').forEach(el=>el.onclick=()=>{
      const s=ritSteps().find(x=>x.id===el.dataset.rstep); if(!s) return;
      const m=ritMeta(s);
      if(m.ty==='check'){ const dc=ritDay(today); if(dc[s.id]) delete dc[s.id]; else dc[s.id]=1; ritSaveToday(); ritualRerender();
        try{ window.platform.haptic('light'); }catch(_){} return; }
      if(m.ty!=='timer') return;
      const mark=()=>{ const d2=ritDay(today); d2[s.id]=1; ritSaveToday(); ritualRerender(); try{ window.platform.haptic('medium'); }catch(_){} };
      if(s.id==='vis' && typeof visSession==='function' && wishes.length){
        const ctx=ritCtx;
        visSession({onDone:feel=>{ ritCtx=ctx; const d2=ritDay(today); d2[s.id]=1; if(feel) d2.visFeel=feel;
          ritSaveToday(); ritualRerender(); try{ window.platform.haptic('medium'); }catch(_){} }});
      }
      else if(s.id==='vis') ritEnterMoment({seconds:m.sec, label:'Візуалізація', doneLabel:'Готово', onDone:mark,
        emptyMsg:'Додай фото в Карту бажань — тоді візуалізація йтиме на твоїх мріях'});
      else ritEnterMoment({seconds:m.sec, plain:true, label:'Крок ранку', cap:m.t, hint:m.sub||'Побудь у цьому кілька хвилин', doneLabel:'Готово', onDone:mark});
    });
    { const pc=$q('#ritPhotoCard'); if(pc) pc.onclick=(e)=>{
        if(e.target.closest('[data-rphomenu]')) return;
        const dd=ritDay(today); if(dd.photo) ritEnterMoment(); else ritPhotoTap();
      }; }
    $a('[data-rphomenu]').forEach(el=>el.onclick=e=>{ e.stopPropagation(); ritPhotoMenu(); });
    $a('[data-rlk]').forEach(el=>el.onclick=()=>{
      const l=RIT.links.find(x=>x.id===el.dataset.rlk); if(!l) return;
      // запасний шлях теж лише з http(s): openLink фільтрує, а голий window.open — ні
      const u=(typeof safeHref==='function')?safeHref(l.url):'';
      if(!u){ try{ plToast('⚠️ Це посилання не відкривається — воно пошкоджене або небезпечне'); }catch(_){} return; }
      const dd=ritDay(today); if(!dd.video){ dd.video=1; ritSaveToday(); }
      try{ window.platform.openLink(u); }catch(_){ try{ window.open(u,'_blank','noopener'); }catch(__){} } });
    $a('[data-rlmenu]').forEach(el=>el.onclick=e=>{ e.stopPropagation(); ritLinkMenu(el.dataset.rlmenu); });
    const dn=$q('[data-rdone]'); if(dn) dn.onclick=()=>{
      const dd=ritDay(today);
      if(dd.done){ delete dd.done; ritSaveToday(); ritualRerender(); return; }
      const finish=()=>{ const d2=ritDay(today); d2.done=1; ritSaveToday(); ritualRerender();
        try{ window.platform.haptic('medium'); plToast('🔥 День у стріку'); }catch(_){} };
      if(ritCtx!=='m'){ finish(); return; }
      // Ранок: день зараховуємо одразу, далі — екран «Ранок зараховано» і 2 хвилини з мрією (72-rit-finish.js)
      const d2=ritDay(today); d2.done=1; ritSaveToday(); ritualRerender();
      try{ window.platform.haptic('medium'); }catch(_){}
      if(typeof ritFinishScreen==='function') ritFinishScreen(); else try{ plToast('🔥 День у стріку'); }catch(_){}
    };
  }
  // ── Конструктор ранку: шаблон, порядок, додати/прибрати крок, своє питання ──
  function ritEditor(){
    const ctx=ritCtx, isM=ctx==='m';
    let work=ritSteps().map(s=>Object.assign({},s));
    // для настроїв — свої шаблони і без кроків, що живуть лише в Ранку
    const TPLS=isM?RIT_TPL:((typeof moodTemplates==='function')?moodTemplates():[]);
    const ov=document.createElement('div'); ov.className='asheet rit-ed';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="asheet-in"></div>';
    document.body.appendChild(ov);
    const box=ov.firstChild;   // шторка зʼявляється один раз, далі міняємо лише вміст (без повторної анімації)
    const close=()=>ov.remove();
    const en=ritEn();
    let flt='all';   // фільтр каталогу за хвилинами: all · s (до 5) · m (6–15) · l (більше)
    const grp=m=>!m?'':(m<=5?'s':(m<=15?'m':'l'));
    const FLT=[['all','Усі','All'],['s','до 5 хв','up to 5 min'],['m','10–15 хв','10–15 min'],['l','20+ хв','20+ min']];
    const draw=()=>{
      const ids=work.map(s=>s.id).join(',');
      // картка методики: назва, автор, хвилини і кроки — щоб вибирати, знаючи, що всередині
      const tpls=TPLS.filter(t=>!isM||flt==='all'||grp(t.min)===flt).map(t0=>{
        const t=ritLoc(t0), on=t.s.map(x=>x.id||x).join(',')===ids;
        const steps=t.s.map(x=>{ const id=(typeof x==='string')?x:x.id, m=ritCat(id); return m?m.t:(x&&x.t)||''; }).filter(Boolean).join(' · ');
        return `<button type="button" class="red-card ${on?'on':''}" data-rtpl="${esc(t.k)}" aria-pressed="${on?'true':'false'}">
          <span class="rc-top"><b>${esc(t.t)}</b>${t.min?`<span class="rc-min">${t.min} ${en?'min':'хв'}</span>`:''}</span>
          ${t.who?`<small class="rc-who">${esc(t.who)}</small>`:''}
          <span class="rc-steps">${esc(steps)}</span></button>`; }).join('');
      const flts=isM?`<div class="red-flt" role="group" aria-label="${en?'Duration':'Тривалість'}">${FLT.map(f=>
        `<button type="button" class="red-tpl ${f[0]===flt?'on':''}" data-rflt="${f[0]}" aria-pressed="${f[0]===flt?'true':'false'}">${esc(en?f[2]:f[1])}</button>`).join('')}</div>`:'';
      const rows=work.map((s,i)=>{ const m=ritMeta(s);
        return `<div class="red-row"><span class="rst-ic">${esc(m.ic||'•')}</span>
          <span class="rst-tx"><b>${esc(m.t)}</b><small>${esc(m.ty==='text'&&m.a?'текст · голос':(RIT_TY[m.ty]||''))}${m.ty==='timer'?' · '+fmtDur(m.sec||180):''}</small></span>
          <button type="button" class="red-b" data-rup="${i}" aria-label="Вище" ${i?'':'disabled'}>↑</button>
          <button type="button" class="red-b" data-rdn="${i}" aria-label="Нижче" ${i<work.length-1?'':'disabled'}>↓</button>
          <button type="button" class="red-b x" data-rdel="${i}" aria-label="Прибрати">✕</button></div>`; }).join('');
      const add=Object.keys(RIT_CAT).filter(k=>!work.some(s=>s.id===k)&&(isM||RIT_MORNING_ONLY.indexOf(k)<0)).map(k=>
        `<button type="button" class="red-add" data-radd="${k}">${esc(RIT_CAT[k].ic)} ${esc(ritCat(k).t)}</button>`).join('');
      box.innerHTML=`<div class="asheet-grip"></div>
        <div class="asheet-title">${isM?'Мій ранок':esc(ritWithCtx(ctx,ritTplName))}</div>
        <div class="asheet-sub">${en?'Pick a method or build your own set. Your past entries stay.':'Обери методику або збери свій набір. Твої записи за минулі дні лишаються.'}</div>
        ${isM?`<div class="red-lbl">${en?'Methods':'Методики'}</div>`:''}
        ${flts}
        <div class="red-cards">${tpls}</div>
        <div class="red-lbl">${en?'My steps':'Мої кроки'}</div>
        <div class="red-list">${rows||'<div class="vhint">Додай хоча б один крок</div>'}</div>
        <div class="red-lbl">Додати крок</div>
        <div class="red-adds">${add}<button type="button" class="red-add own" data-rown="1">＋ Своє питання</button></div>
        <button type="button" class="red-ok" data-rok="1" ${work.length?'':'disabled'}>Готово</button>
        <button type="button" class="asheet-cancel">Скасувати</button>`;
      ov.querySelector('.asheet-cancel').onclick=close;
      ov.querySelectorAll('[data-rflt]').forEach(b=>b.onclick=()=>{ flt=b.dataset.rflt; draw(); });
      ov.querySelectorAll('[data-rtpl]').forEach(b=>b.onclick=()=>{ const t=TPLS.find(x=>x.k===b.dataset.rtpl); if(t){ work=t.s.map(x=>(typeof x==='string')?{id:x}:Object.assign({},x)); draw(); } });
      ov.querySelectorAll('[data-rup]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.rup; if(i>0){ const x=work[i]; work[i]=work[i-1]; work[i-1]=x; draw(); } });
      ov.querySelectorAll('[data-rdn]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.rdn; if(i<work.length-1){ const x=work[i]; work[i]=work[i+1]; work[i+1]=x; draw(); } });
      ov.querySelectorAll('[data-rdel]').forEach(b=>b.onclick=()=>{ work.splice(+b.dataset.rdel,1); draw(); });
      ov.querySelectorAll('[data-radd]').forEach(b=>b.onclick=()=>{ work.push({id:b.dataset.radd}); draw(); });
      const own=ov.querySelector('[data-rown]'); if(own) own.onclick=()=>{
        inputModal({title:'Своє питання чи дія', placeholder:'Напр. Що я сьогодні не робитиму?', onOk:t=>{
          t=(t||'').trim().slice(0,80); if(!t) return;
          const id='c_'+Date.now().toString(36);
          const put=(ty,sec)=>{ const s=ritCleanStep({id,ty,t,sec}); if(s){ work.push(s); draw(); } };
          actionSheet({title:'Як відповідати?', items:[
            {ic:'edit', label:'Текст', sub:'запис у кілька рядків', onClick:()=>put('text')},
            {ic:'✓', label:'Галочка', sub:'зробив / не зробив', onClick:()=>put('check')},
            {ic:'⏱', label:'Таймер', sub:'скільки хвилин', onClick:()=>inputModal({title:'Скільки хвилин?', value:'3', placeholder:'3',
              onOk:v=>put('timer', Math.round((parseFloat(String(v||'').replace(',','.'))||3)*60))})}
          ]});
        }});
      };
      const ok=ov.querySelector('[data-rok]'); if(ok) ok.onclick=()=>{
        if(!work.length) return;
        const clean=work.map(ritCleanStep).filter(Boolean);
        ritWithCtx(ctx,()=>{
          if(isM){ RIT_STEPS=clean; saveRitSteps(); }
          else if(typeof moodSetSteps==='function') moodSetSteps(ctx,clean);
          ritSaveToday();
        });
        close(); ritualRerender();
        try{ plToast((isM?'Ранок оновлено · ':'Кроки оновлено · ')+clean.length+' кр.'); }catch(_){}
      };
    };
    draw();
    ov.onclick=e=>{ if(e.target===ov) close(); };
  }
  // ── Фото дня: запис живого зображення (з зошита/телефону) + пауза «Момент» ──
  const RPH_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  function ritPhotoCardHTML(d){
    if(d.photo){
      return `<div class="glass rphoto has" id="ritPhotoCard">
        <div class="rph-img" style="background-image:url('${safeImg(d.photo.url)}')"></div>
        <div class="rph-ov"><b>📸 Фото дня збережено</b><small>тап — знову зайти в момент</small></div>
        <button class="rph-menu" data-rphomenu="1">⋯</button>
      </div>`;
    }
    return `<div class="glass rphoto" id="ritPhotoCard">
      <div class="rph-ic">${RPH_ICON}</div>
      <span class="tx"><b>Фото дня</b><small>сфотографуй запис із зошита чи телефону — щоб він був під рукою</small></span>
      <span class="rph-arrow">›</span>
    </div>`;
  }
  function ritPhotoTap(){
    const inp=document.createElement('input');
    inp.type='file'; inp.accept='image/*'; inp.style.display='none';
    document.body.appendChild(inp);
    inp.onchange=()=>{
      const f=(inp.files||[])[0]; inp.remove(); if(!f) return;
      compressImage(f,(dataUrl)=>ritSavePhoto(dataUrl));
    };
    inp.click();
  }
  /* Фото дня лежить так само, як решта знімків: у PhotoDB на пристрої, у дні —
     лише посилання idb:rp_…, а в хмару його несе наявний фото-синк (рядок
     photo:<id>, лише після входу). Раніше знімок ішов на воркер /upload-photo
     без входу й без згоди на AI (SEC-4, PRV-4, BUGS-1). Новий id на кожен
     знімок — як у мрій: під старим інші пристрої тримають свою копію.
     Старі записи з адресою воркера чи data: малює safeImg як і раніше. */
  async function ritSavePhoto(dataUrl){
    const today=ritDs(0), d=ritDay(today);
    const usePdb=!!(window.PhotoDB && window.PhotoDB.available());
    let ref=dataUrl;
    try{ ref=await window.photoPut('rp_'+today+'_'+Date.now().toString(36), dataUrl); }catch(_){}
    // PhotoDB є, а запис не вдався (памʼять повна) — не кладемо base64 у синхронізований ключ, як у мрій
    if(usePdb && String(ref).slice(0,4)!=='idb:'){ flowAlert('Не вдалося зберегти фото — памʼять пристрою заповнена.'); return; }
    d.photo={ts:Date.now(),url:ref,local:true};
    ritSaveToday(); ritualRerender();
    // старий знімок при «Перезняти» не стираємо (як у мрій): інший пристрій зі старою копією дня ще може на нього посилатись
    try{ window.platform.haptic('medium'); }catch(_){}
    ritEnterMoment();
  }
  function ritPhotoMenu(){
    const d=ritDay(ritDs(0)); if(!d.photo) return;
    actionSheet({title:'Фото дня', items:[
      {ic:WICONS.play, label:'Зайти в момент', onClick:()=>ritEnterMoment()},
      {ic:'edit', label:'Перезняти', onClick:()=>ritPhotoTap()},
      {ic:'trash', label:'Прибрати', danger:true, onClick:()=>{ const u=d.photo&&d.photo.url; delete d.photo; ritSaveToday(); ritualRerender(); if(String(u||'').indexOf('idb:rp_')===0){ try{ window.photoDel(u); }catch(_){} } }}   // стираємо лише знімок фото дня, не чуже фото
    ]});
  }
  // ── Повноекранна пауза «Момент»: рандомне фото з Карти бажань, щоб пару хвилин пожити в ньому ──
  let rmomTimer=null;
  // opts: seconds, label, cap, hint, doneLabel, emptyMsg, plain (без фото — для дихання/медитації),
  //       onDone — людина завершила (кнопка або ✕ після кінця таймера), onClose — будь-яке закриття
  //       startId — з якої мрії почати (а не навмання); quoteOf(w) — твоє речення під назвою мрії;
  //       voice — записи «Мій голос» тихо грають фоном (кнопка ♪ вимикає)
  function ritEnterMoment(opts){
    opts=opts||{};
    const pool=opts.plain?[]:wishes.filter(w=> (w.type==='video') ? !!w.thumb : !!w.img);
    if(!opts.plain && !pool.length){
      try{ plToast(opts.emptyMsg||'📸 Фото дня збережено — додай образи в Карту бажань, щоб бачити тут миті'); }catch(_){}
      if(opts.onClose) opts.onClose();
      return;
    }
    if(rmomTimer){ clearInterval(rmomTimer); rmomTimer=null; }
    { const o=document.getElementById('rmomOv'); if(o) o.remove(); }
    let wi=pool.length?Math.floor(Math.random()*pool.length):0;
    if(opts.startId){ const k=pool.findIndex(w=>w.id===opts.startId); if(k>=0) wi=k; }
    // голос фоном: свій плеєр, а не спільний ritAudio — щоб не обірвати чужий запис і не плутати кнопку «Мікс»
    // лише власні записи (data:audio): синхронізований ключ не має змушувати телефон ходити на чужі адреси
    const vq=opts.voice?RIT.mix.filter(m=>m&&/^data:audio\//.test(String(m.a||''))&&m.vis!==false).map(m=>m.a):[];
    let vAud=null, vOn=vq.length>0, vi=0;
    const vStop=()=>{ try{ if(vAud){ vAud.onended=null; vAud.pause(); } }catch(_){} vAud=null; };
    const vNext=()=>{ if(!vOn||!vq.length) return; vStop();
      try{ vAud=new Audio(vq[vi++%vq.length]); vAud.volume=.8; vAud.onended=vNext; vAud.play().catch(()=>{ vOn=false; vPaint(); }); }catch(_){ vOn=false; } };
    let vPaint=()=>{};
    const secTotal=opts.seconds||75, R=54, C=2*Math.PI*R;
    const ov=document.createElement('div'); ov.className='rmom-ov'+(opts.plain?' plain':''); ov.id='rmomOv';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML=`
      <div class="rmom-bg"></div>
      <div class="rmom-top">${pool.length>1?'<span class="rmom-n"></span>':'<span></span>'}${vq.length?'<button type="button" class="rmom-v" aria-pressed="true"></button>':''}<button class="rmom-x" aria-label="Закрити">✕</button></div>
      <div class="rmom-mid">
        <div class="rmom-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${R}" class="rr-bg"/><circle cx="60" cy="60" r="${R}" class="rr-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 60 60)"/></svg><b class="rmom-tm">${fmtDur(secTotal)}</b></div>
        <div class="rmom-lb">${esc(opts.label||'Проживи цю мить')}</div>
        <div class="rmom-cap"></div>
        <div class="rmom-q" hidden></div>
        <div class="rmom-hint">${esc(opts.hint||'Кілька хвилин уяви, що ти вже тут — як це відчувається, що бачиш, що чуєш')}</div>
      </div>
      <div class="rmom-bot">${pool.length>1?'<button class="rmom-next">Наступна мрія ›</button>':''}<button class="rmom-done">${esc(opts.doneLabel||'Завершити')}</button></div>`;
    document.body.appendChild(ov);
    const bg=ov.querySelector('.rmom-bg'), cap=ov.querySelector('.rmom-cap'), num=ov.querySelector('.rmom-n');
    const show=()=>{
      if(opts.plain){ cap.textContent=opts.cap||''; return; }
      const w=pool[wi], img=w.type==='video'?w.thumb:w.img;
      bg.style.backgroundImage="url('"+safeImg(img)+"')";
      cap.textContent=opts.cap||w.cap||'Це вже твоє сьогодні';
      if(num) num.textContent='Мрія '+(wi+1)+' з '+pool.length;
      const qe=ov.querySelector('.rmom-q'), q=opts.quoteOf?String(opts.quoteOf(w)||'').trim():'';
      if(qe){ qe.textContent=q?'«'+q+'»':''; qe.hidden=!q; }
    };
    show();
    { const vb=ov.querySelector('.rmom-v'); if(vb){
        vPaint=()=>{ vb.textContent=vOn?'♪ твій голос':'♪ вимкнено'; vb.setAttribute('aria-pressed',vOn?'true':'false'); vb.classList.toggle('off',!vOn); };
        vb.onclick=()=>{ vOn=!vOn; if(vOn) vNext(); else vStop(); vPaint(); };
        vPaint(); vNext(); } }
    let sec=secTotal; const tm=ov.querySelector('.rmom-tm'), fg=ov.querySelector('.rr-fg'), btn=ov.querySelector('.rmom-done');
    const tick=()=>{ if(tm) tm.textContent=fmtDur(Math.max(0,sec));
      if(fg) fg.setAttribute('stroke-dashoffset',(C*(1-Math.max(0,sec)/secTotal)).toFixed(1));
      if(sec<=0){ clearInterval(rmomTimer); rmomTimer=null; if(btn) btn.textContent='✓ '+(opts.doneLabel||'Готово');
        try{ window.platform.haptic('medium'); }catch(_){} }
      sec--; };
    tick(); rmomTimer=setInterval(tick,1000);
    const close=(finished)=>{ if(rmomTimer){ clearInterval(rmomTimer); rmomTimer=null; } vOn=false; vStop(); ov.remove();
      if(finished&&opts.onDone) opts.onDone();
      if(opts.onClose) opts.onClose(); };
    ov.querySelector('.rmom-x').onclick=()=>close(sec<0);
    btn.onclick=()=>close(true);
    const nx=ov.querySelector('.rmom-next'); if(nx) nx.onclick=()=>{ wi=(wi+1)%pool.length; show(); };
  }
  function ritMixRecTap(){ if(RIT.mix.length) ritMixLongOrRec(); else ritRecord('mix'); }
  function ritMixLongOrRec(){
    actionSheet({title:'Мікс', items:[
      {ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>', label:'Дозаписати', primary:true, onClick:()=>ritRecord('mix')},
      {ic:WICONS.play, label:'Список записів', sub:RIT.mix.length+' зап.', onClick:ritMixMenu}
    ]});
  }

  // ═══ FD26T · КОЛАЖ «Мудборд» — дошка мрій: фото, афірмації, наліпки, шпалери ═══
  const CLG_KEY='collage_board';
  let collage=[]; // [{id, kind:'photo'|'quote'|'stick', img?, text?, cap?, size:''|'S'|'L', wishId?}]
  try{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(CLG_KEY)<0) window.FLOW_KEYS.push(CLG_KEY); }catch(_){}
  async function loadCollage(){ try{ const r=await window.storage.get(CLG_KEY,false);
    if(r&&r.value){ const d=JSON.parse(r.value); if(Array.isArray(d)) collage=d; } }catch(_){} }
  function saveCollage(){ try{ const p=window.storage.set(CLG_KEY,JSON.stringify(collage),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){} }
  try{ loadCollage(); }catch(_){}

  function goCollage(){ try{ renderCollage(); show('scr-collage'); }catch(e){ console.error('goCollage',e); } }
  { const b=document.getElementById('clgBack'); if(b) b.onclick=()=>{ try{ renderWishes(); }catch(_){} show('scr-wishes'); }; }

  function clgPickPhotos(){
    const inp=document.createElement('input');
    inp.type='file'; inp.accept='image/*'; inp.multiple=true; inp.style.display='none';
    document.body.appendChild(inp);
    inp.onchange=()=>{
      const files=Array.from(inp.files||[]); inp.remove();
      if(!files.length) return;
      let done=0;
      files.forEach((f,fi)=>compressImage(f,(dataUrl)=>{
        collage.push({id:'c'+Date.now()+'_'+fi, kind:'photo', img:dataUrl, cap:'', size:''});
        if(++done===files.length){ saveCollage(); renderCollage(); }
      }));
    };
    inp.click();
  }
  function clgImportWishes(){
    let n=0;
    wishes.forEach(w=>{
      const img=w.type==='video'?(w.thumb||''):(w.img||'');
      if(!img) return;
      if(collage.some(c=>c.wishId===w.id)) return;
      collage.push({id:'c'+Date.now()+'_'+(n++), kind:'photo', img, cap:w.cap||'', size:n===1?'L':'', wishId:w.id});
    });
    saveCollage(); renderCollage();
    try{ if(typeof plToast==='function') plToast(n?('＋ '+n+' з карти бажань'):'Все вже на дошці'); }catch(_){}
  }
  function clgMenu(id){
    const c=collage.find(x=>x.id===id); if(!c) return;
    const items=[];
    if(c.kind==='photo') items.push({ic:'edit', label:'Підпис', sub:c.cap||'без підпису',
      onClick:()=>inputModal({title:'Підпис', value:c.cap||'', placeholder:'Напр. Балі · січ 2027',
        onOk:v=>{ c.cap=(v||'').trim(); saveCollage(); renderCollage(); }})});
    if(c.kind==='quote') items.push({ic:'edit', label:'Редагувати текст', sub:c.text||'',
      onClick:()=>inputModal({title:'Афірмація', value:c.text||'',
        onOk:v=>{ c.text=(v||'').trim(); saveCollage(); renderCollage(); }})});
    items.push({ic:'trash', label:'Прибрати з дошки', danger:true,
      onClick:()=>{ collage=collage.filter(x=>x.id!==id); saveCollage(); renderCollage(); }});
    actionSheet({title:c.kind==='photo'?(c.cap||'Фото'):(c.kind==='quote'?'Афірмація':'Наліпка'), items});
  }
  function renderCollage(){
    const body=document.getElementById('collageBody'); if(!body) return;
    const head=`<div class="wish-head">
      <div class="e">${i18n.t('wsh.board')}</div><h2>${i18n.t('wsh.collage')}</h2>
      <div class="sub">Фото, афірмації й наліпки — все впереміш. Тап по фото змінює розмір.</div>
    </div>`;
    if(!collage.length){
      body.innerHTML=head+`<div class="wish-empty"><div class="big">🎨</div>
        Дошка порожня. Додай фото або забери образи з карти бажань.
        <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="v-btn" id="clgFirst" style="background:var(--accent);max-width:180px">＋ Фото</button>
          <button class="v-btn ghost" id="clgFromW" style="max-width:200px">З карти бажань</button>
        </div></div>`;
      const b=document.getElementById('clgFirst'); if(b) b.onclick=clgPickPhotos;
      const w=document.getElementById('clgFromW'); if(w) w.onclick=clgImportWishes;
      return;
    }
    const tiles=collage.map(c=>{
      if(c.kind==='quote') return `<div class="clg-quote" data-cid="${c.id}">
        <p>${esc(c.text||'')}</p><small>афірмація</small>
        <button class="clg-mn" data-cmenu="${c.id}">⋯</button></div>`;
      if(c.kind==='stick') return `<div class="clg-stick" data-cid="${c.id}">
        <span>${esc(c.text||'🔥')}</span><button class="clg-mn" data-cmenu="${c.id}">⋯</button></div>`;
      const sz=c.size==='S'?'S':(c.size==='L'?'L':'');
      return `<div class="clg-tile ${sz}" data-cid="${c.id}">
        <div class="clg-ph" style="background-image:url('${safeImg(c.img)}')"></div>
        <span class="clg-sz">${sz||'M'}</span>
        ${c.cap?`<span class="clg-cap">${esc(c.cap)}</span>`:''}
        <button class="clg-mn" data-cmenu="${c.id}">⋯</button></div>`;
    }).join('');
    body.innerHTML=head+`<div class="clg-board" id="clgBoard">${tiles}</div>
      <div class="clg-bar">
        <button id="clgPh" class="hot">${WICONS.photo}<span>Фото</span></button>
        <button id="clgTx"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7V5h16v2M12 5v14M9 19h6"/></svg><span>Текст</span></button>
        <button id="clgSt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.7 14.2a4.4 4.4 0 0 0 6.6 0"/><path d="M9.3 9.8h.01M14.7 9.8h.01" stroke-width="2.4"/></svg><span>Наліпка</span></button>
        <button id="clgWp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 15l4-4 4 4 4-5 4 5"/></svg><span>Шпалери</span></button>
      </div>
      <div class="wish-note">${collage.length} на дошці · тап по фото — розмір · ⋯ — дії</div>`;
    const board=document.getElementById('clgBoard');
    board.addEventListener('click',e=>{
      const mn=e.target.closest('[data-cmenu]');
      if(mn){ e.stopPropagation(); clgMenu(mn.dataset.cmenu); return; }
      const t=e.target.closest('.clg-tile'); if(!t) return;
      const c=collage.find(x=>x.id===t.dataset.cid); if(!c) return;
      const ord=['','L','S']; c.size=ord[(ord.indexOf(c.size||'')+1)%3];
      saveCollage(); renderCollage();
      try{ window.platform.haptic('light'); }catch(_){}
    });
    document.getElementById('clgPh').onclick=clgPickPhotos;
    document.getElementById('clgTx').onclick=()=>inputModal({title:'Афірмація', placeholder:'Я будую систему, яка працює на мене',
      onOk:v=>{ v=(v||'').trim(); if(!v) return; collage.push({id:'c'+Date.now(),kind:'quote',text:v}); saveCollage(); renderCollage(); }});
    document.getElementById('clgSt').onclick=()=>inputModal({title:'Наліпка', placeholder:'🔥 ⚡ 🌊 ⭐ — встав емодзі',
      onOk:v=>{ v=(v||'').trim(); if(!v) return; collage.push({id:'c'+Date.now(),kind:'stick',text:v.slice(0,4)}); saveCollage(); renderCollage(); }});
    document.getElementById('clgWp').onclick=clgWallpaper;
  }

  // ── Шпалери 9:16: дошка → картинка на локскрін ──
  function clgWrap(ctx,text,maxW){
    const words=String(text).split(/\s+/), lines=[]; let ln='';
    words.forEach(w=>{ const t=ln?ln+' '+w:w;
      if(ctx.measureText(t).width>maxW && ln){ lines.push(ln); ln=w; } else ln=t; });
    if(ln) lines.push(ln); return lines;
  }
  function clgWallpaper(){
    try{
      const W=1080,H=1920,pad=54,gap=24,colW=(W-pad*2-gap)/2;
      const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
      const x=cv.getContext('2d');
      // ніч
      const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#0d0a1c'); g.addColorStop(1,'#07060e');
      x.fillStyle=g; x.fillRect(0,0,W,H);
      for(let i=0;i<90;i++){ x.fillStyle='rgba(255,255,255,'+(Math.random()*.5+.15)+')';
        x.beginPath(); x.arc(Math.random()*W,Math.random()*H,Math.random()*1.6+.4,0,7); x.fill(); }
      const imgs={};
      const photoItems=collage.filter(c=>c.kind==='photo');
      Promise.all(photoItems.map(c=>new Promise(res=>{
        const im=new Image(); im.onload=()=>{ imgs[c.id]=im; res(); }; im.onerror=()=>res(); im.src=c.img;
      }))).then(()=>{
        // контент малюємо на проміжному полотні, потім вписуємо в 9:16
        const hFor=c=>{ if(c.kind==='photo') return c.size==='S'?300:(c.size==='L'?640:430);
          if(c.kind==='stick') return 150;
          x.font='800 34px Manrope,sans-serif';
          return clgWrap(x,c.text||'',colW-72).length*46+118; };
        const colY=[0,0], place=[];
        collage.forEach(c=>{ const ci=colY[0]<=colY[1]?0:1; const h=hFor(c);
          place.push({c,ci,y:colY[ci],h}); colY[ci]+=h+gap; });
        const contentH=Math.max(colY[0],colY[1]),
              s=Math.min(1,(H-pad*2)/Math.max(contentH,1));
        const scale=s, boardW=(colW*2+gap)*scale, startX=(W-boardW)/2, startY=pad+Math.max(0,(H-pad*2-contentH*scale)/2);
        const rr=(px,py,pw,ph,r)=>{ x.beginPath(); x.moveTo(px+r,py);
          x.arcTo(px+pw,py,px+pw,py+ph,r); x.arcTo(px+pw,py+ph,px,py+ph,r);
          x.arcTo(px,py+ph,px,py,r); x.arcTo(px,py,px+pw,py,r); x.closePath(); };
        place.forEach(p=>{
          const px=startX+p.ci*(colW+gap)*scale, py=startY+p.y*scale,
                pw=colW*scale, ph=p.h*scale, c=p.c;
          if(c.kind==='photo'){
            rr(px,py,pw,ph,16*scale); x.save(); x.clip();
            const im=imgs[c.id];
            if(im&&im.width){ const k=Math.max(pw/im.width,ph/im.height),
              dw=im.width*k, dh=im.height*k;
              x.drawImage(im,px-(dw-pw)/2,py-(dh-ph)/2,dw,dh);
            }else{ x.fillStyle='#1c1436'; x.fillRect(px,py,pw,ph); }
            if(c.cap){ const gg=x.createLinearGradient(0,py+ph*.55,0,py+ph);
              gg.addColorStop(0,'rgba(0,0,0,0)'); gg.addColorStop(1,'rgba(0,0,0,.72)');
              x.fillStyle=gg; x.fillRect(px,py+ph*.5,pw,ph*.5);
              x.fillStyle='#fff'; x.font='800 '+(26*scale|0)+'px Manrope,sans-serif';
              x.fillText(c.cap,px+18*scale,py+ph-22*scale,pw-36*scale); }
            x.restore();
            x.strokeStyle='rgba(255,255,255,.12)'; x.lineWidth=2; rr(px,py,pw,ph,16*scale); x.stroke();
          }else if(c.kind==='quote'){
            rr(px,py,pw,ph,16*scale);
            x.fillStyle='rgba(139,124,255,.14)'; x.fill();
            x.strokeStyle='rgba(139,124,255,.4)'; x.lineWidth=2; x.stroke();
            x.fillStyle='#eceaf6'; x.font='800 '+(34*scale|0)+'px Manrope,sans-serif';
            const lines=clgWrap(x,c.text||'',pw-72*scale);
            lines.forEach((ln,i)=>x.fillText(ln,px+34*scale,py+(64+i*46)*scale));
            x.fillStyle='#c4a8ff'; x.font='700 '+(20*scale|0)+'px Manrope,sans-serif';
            x.fillText('АФІРМАЦІЯ',px+34*scale,py+ph-28*scale);
          }else{
            x.font=(96*scale|0)+'px sans-serif'; x.textAlign='center';
            x.fillText(c.text||'🔥',px+pw/2,py+ph*.72); x.textAlign='left';
          }
        });
        const url=cv.toDataURL('image/jpeg',.92);
        const ov=document.createElement('div'); ov.className='clg-ov';
        ov.innerHTML=`<div class="in"><img src="${url}" alt="Шпалери">
          <div class="hint">Затисни картинку → «Зберегти зображення» → постав на локскрін</div>
          <button class="cls">Закрити</button></div>`;
        document.body.appendChild(ov);
        ov.querySelector('.cls').onclick=()=>ov.remove();
        ov.onclick=e=>{ if(e.target===ov) ov.remove(); };
      });
    }catch(e){ console.error('clgWallpaper',e);
      try{ if(typeof plToast==='function') plToast('Не вдалось зібрати шпалери'); }catch(_){} }
  }

  // ── FD26T · Тема «Вітрина»: фокус-колода з датами, відліком і ритуалом ──
  function wishDateInfo(t){
    // вільний текст targetDate → дата: «2029», «січ 2027», «літо 2027», «09.2026», «2026-09»
    try{
      if(!t) return null;
      const s=String(t).toLowerCase().trim();
      let y=null,m=0;
      const ym=s.match(/(\d{4})[-./](\d{1,2})/)||s.match(/(\d{1,2})[-./](\d{4})/);
      if(ym){ if(ym[1].length===4){y=+ym[1];m=+ym[2];} else {y=+ym[2];m=+ym[1];} }
      else{
        const yy=s.match(/(\d{4})/); if(!yy) return null; y=+yy[1];
        const MN=[['січ',1],['лют',2],['бер',3],['кві',4],['тра',5],['чер',6],['лип',7],['сер',8],['вер',9],['жов',10],['лис',11],['гру',12],['зим',12],['весн',4],['літ',7],['осін',10],['осен',10]];
        for(let i=0;i<MN.length;i++){ if(s.indexOf(MN[i][0])>=0){ m=MN[i][1]; break; } }
      }
      if(!y||y<2000||y>2100) return null;
      m=Math.min(12,Math.max(1,m||1));
      const days=Math.ceil((new Date(y,m-1,1) - new Date())/86400000);
      return {days};
    }catch(_){ return null; }
  }
  function renderWishDeck(body, head, price){
    const goals=(goalsData.goals||[]);
    let seed=0; try{ const s=ymdLocal(); for(let i=0;i<s.length;i++) seed=(seed*31+s.charCodeAt(i))>>>0; }catch(_){}
    const focusId=wishes.length?wishes[seed%wishes.length].id:null;
    const ordered=wishes.slice().sort((a,b)=>(a.id===focusId?-1:0)-(b.id===focusId?-1:0));
    const C=113.1;
    const slides=ordered.map(w=>{
      const isVid=w.type==='video';
      const bg=isVid?(w.thumb?`background-image:url('${safeImg(w.thumb)}')`:`background:linear-gradient(135deg,#241b3e,#0e0a20)`):`background-image:url('${safeImg(w.img)}');${wishFocusBg(w)}`;
      const gl=w.goalId?goals.find(x=>x.id===w.goalId):null;
      let pct=null;
      if(gl) pct=goalPct(gl);
      const di=wishDateInfo(w.targetDate);
      const cnt=di?(di.days>0
        ?`<div class="wdk-cnt"><b>${di.days}</b><span>${di.days%10===1&&di.days%100!==11?'день':(di.days%10>=2&&di.days%10<=4&&(di.days%100<10||di.days%100>=20)?'дні':'днів')} до дати</span></div>`
        :`<div class="wdk-cnt"><b>✓</b><span>час настав</span></div>`):'';
      const ring=pct!==null?`<div class="wdk-ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" class="pv" stroke-dasharray="${C}" stroke-dashoffset="${(C*(1-pct/100)).toFixed(1)}"/></svg><span>${pct}%</span></div>`:'';
      return `<div class="wdk-slide ${w.id===focusId?'focus':''}" data-wid="${w.id}" style="${bg}">
        <div class="wdk-veil"></div>
        ${w.id===focusId?'<span class="wdk-fl">'+i18n.t('wsh.focusDay')+'</span>':''}
        ${isVid?'<div class="wish-play">▶</div>':''}
        ${ring}
        <button class="wdk-menu" data-menu="${w.id}">⋯</button>
        <div class="wdk-in">
          <div class="wdk-cap">${esc(w.cap||'Образ майбутнього')}</div>
          <div class="wdk-meta">
            <span class="wdk-chip date" data-wdate="${w.id}">${esc(w.targetDate||i18n.t('wsh.addDate'))}</span>
            ${gl?`<span class="wdk-chip goal">${esc(gl.name||'ціль')}</span>`:''}
          </div>
          ${cnt}
          ${(typeof wishJarHTML==='function')?wishJarHTML(w):''}
          ${w.woop&&w.woop.plan?`<div class="wdk-plan"><span>${esc(w.woop.plan)}</span></div>`:''}
        </div>
      </div>`;
    }).join('');
    const clgTh=(collage.filter(c=>c.kind==='photo').slice(0,3).map(c=>c.img));
    const clgThumbs=(clgTh.length?clgTh:wishes.filter(w=>w.img||w.thumb).slice(0,3).map(w=>w.img||w.thumb))
      .map(u=>`<i style="background-image:url('${safeImg(u)}')"></i>`).join('');
    // Карта 2.0 (74-wish-map2.js): фото дня → мій ранок → візуалізація → голос і відео; колаж і «Ціна мрії» — нижче
    const clgBanner=`<div class="clg-banner" id="clgOpen">
        <span class="stack">${clgThumbs||'<i></i>'}</span>
        <span class="t"><b>${i18n.t('wsh.collage')}</b><small>${i18n.t('wsh.collageSub')}</small></span>
        <span class="ar">›</span>
      </div>`;
    body.innerHTML=head+`
      <div class="wdk" id="wdkDeck">
        <div class="wdk-add" id="wdkAdd">${WICONS.photo}<span>Фото</span></div>${slides}
      </div>
      <div class="wdk-dots" id="wdkDots">${ordered.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>
      ${(typeof wm2BlocksHTML==='function')?wm2BlocksHTML():''}
      ${(typeof visSession==='function')?`<button type="button" class="vs-open" id="vsOpen">
        <span class="vs-open-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>
        <span class="vs-open-tx"><b>${ritEn()?'Visualization · 3 min':'Сеанс візуалізації · 3 хв'}</b>
          <small>${ritEn()?'outcome · process · obstacle · plan':'результат · процес · перешкода · план'}</small></span>
        <span class="vs-open-ar" aria-hidden="true">›</span></button>`:''}
      ${clgBanner}${price||''}
      ${(typeof moodsBlockHTML==='function')?moodsBlockHTML():`<div class="rit-sec" style="margin-top:18px"><span>🔥 Ранковий ритуал</span></div>
      <div id="ritInline" class="rit-wrap">${ritualInnerHTML()}</div>`}
      <div class="wish-note">${i18n.tp('wsh.imgsNote',wishes.length)}</div>`;
    body.querySelectorAll('[data-wtheme]').forEach(b=>b.onclick=()=>{ goalsData.wishTheme=b.dataset.wtheme; saveGoals(); renderWishes(); });
    const deck=body.querySelector('#wdkDeck');
    const dots=Array.prototype.slice.call(body.querySelectorAll('#wdkDots i'));
    if(deck) deck.addEventListener('scroll',()=>{
      const sl=deck.querySelectorAll('.wdk-slide'); if(!sl.length) return;
      const mid=deck.scrollLeft+deck.clientWidth/2;
      let best=0,bd=1e9;
      sl.forEach((el,i)=>{ const d=Math.abs(el.offsetLeft+el.offsetWidth/2-mid); if(d<bd){bd=d;best=i;} });
      dots.forEach((d,j)=>d.classList.toggle('on',j===best));
    },{passive:true});
    // відкривати колоду одразу на фокусі дня (плитка Фото лишається на відстані свайпа вліво)
    requestAnimationFrame(()=>{ try{ const f=deck&&deck.querySelector('.wdk-slide');
      if(f) deck.scrollLeft=Math.max(0,f.offsetLeft-18); }catch(_){}});
    body.querySelectorAll('[data-menu]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); openWishMenu(b.dataset.menu); });
    body.querySelectorAll('[data-wdate]').forEach(b=>b.onclick=e=>{ e.stopPropagation();
      const w=wishes.find(x=>x.id===b.dataset.wdate); if(!w) return;
      inputModal({title:'Дата образу', value:w.targetDate||'', placeholder:'Напр. січ 2027, 09.2026 або 2029',
        onOk:v=>{ w.targetDate=(v||'').trim(); saveWishes(); renderWishes(); }}); });
    body.querySelectorAll('.wdk-slide').forEach(c=>c.onclick=()=>{
      const w=wishes.find(x=>x.id===c.dataset.wid);
      if(w&&w.type==='video'&&w.url) openWishVideo(w); else openWishCard(c.dataset.wid); });
    const add=body.querySelector('#wdkAdd'); if(add) add.onclick=()=>pickWishPhoto();
    const clg=body.querySelector('#clgOpen'); if(clg) clg.onclick=goCollage;
    // сеанс із Карти теж зараховує крок «Візуалізація» сьогоднішнього ранку
    const vso=body.querySelector('#vsOpen'); if(vso) vso.onclick=()=>visSession({onDone:feel=>{
      ritWithCtx('m',()=>{ const d=ritDay(ritDs(0)); d.vis=1; if(feel) d.visFeel=feel; ritSaveToday(); });
      ritualRerender(); try{ window.platform.haptic('medium'); }catch(_){} }});
    bindWishPrice(body);
    try{ if(typeof wm2Bind==='function') wm2Bind(body); }catch(e){ console.error('wm2',e); }
    try{ if(typeof moodsBlockBind==='function') moodsBlockBind(body); else ritualBind(); }catch(e){ console.error('ritual inline',e); }
  }

  i18n.onChange(()=>{ try{ const sc=document.getElementById('scr-wishes'); if(sc&&sc.classList.contains('active')) renderWishes(); }catch(_){} });   // мову змінили — Карту бажань перемальовуємо
  function renderWishes(){
    const body=document.getElementById('wishesBody'); if(!body) return;
    updateSummaryBg();
    const wtheme='deck'; // Класична/AI прибрані — карта бажань = Вітрина
    const head=`
      <div class="wish-head">
        <div class="e">${i18n.t('wsh.where')}</div>
        <h2>Карта бажань</h2>
        <div class="sub">${i18n.t('wsh.sub')}</div>

      </div>
      ${wishPriceHTML()}`;
    if(!wishes.length){
      body.innerHTML=head+`
        <div class="wish-empty">
          <div class="big">✨</div>
          Поки порожньо. Додай перше фото — місце, людину, річ, стан, до якого хочеш прийти.
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="v-btn" id="wishFirst" style="background:var(--val);max-width:180px">＋ Фото</button>
            <button class="v-btn ghost" id="wishFirstVid" style="max-width:180px">▶ Відео</button>
          </div>
        </div>`;
      const b=document.getElementById('wishFirst'); if(b) b.onclick=()=>pickWishPhoto();
      const bv=document.getElementById('wishFirstVid'); if(bv) bv.onclick=()=>addWishVideo();
      bindWishPrice(body);
      return;
    }
    if(wtheme==='deck'){ try{ renderWishDeck(body, head.replace(wishPriceHTML(),''), wishPriceHTML()); return; }catch(e){ console.error('wishDeck',e); } }
    const cells=wishes.map(w=>{
      const cls=w.size==='tall'?'tall':(w.size==='wide'?'wide':'');
      const isVid=w.type==='video';
      const bgStyle = isVid
        ? (w.thumb?`background-image:url('${safeImg(w.thumb)}')`:`background:linear-gradient(135deg,#1b2335,#0e1320)`)
        : `background-image:url('${safeImg(w.img)}');${wishFocusBg(w)}`;
      const playIcon = isVid?`<div class="wish-play">▶</div>`:'';
      // AI-тема: HUD-панель із прогресом зв'язаної цілі (якщо є)
      let hud='';
      if(wtheme==='ai'){
        const gl = w.goalId ? (goalsData.goals||[]).find(x=>x.id===w.goalId) : null;
        let pct=null;
        if(gl) pct=goalPct(gl);
        hud=`<div class="wish-hud">
          <div class="wh-top"><span class="wh-cap">${esc(w.cap||'образ')}</span>${pct!==null?`<span class="wh-pct">${pct}%</span>`:'<span class="wh-dot"></span>'}</div>
          ${pct!==null?`<div class="wh-track"><i style="width:${pct}%"></i></div>`:''}
          <div class="wh-scan">// ${gl?'goal.active':'dream.idle'}</div>
        </div>`;
      }
      return `<div class="wish-cell ${cls}" style="${bgStyle}" data-wid="${w.id}">
        <div class="sh"></div>
        ${playIcon}
        <button class="wmenu" data-menu="${w.id}">⋯</button>
        ${wtheme==='ai' ? hud : (w.cap?`<div class="cap">${esc(w.cap)}</div>`:'')}
      </div>`;
    }).join('');
    body.innerHTML=head+`<div class="wish-collage wm-theme-${wtheme}">${cells}
      <div class="wish-add" id="wishAdd"><div class="pl">${WICONS.photo}</div><div class="tx">Фото</div></div>
      <div class="wish-add" id="wishAddVid"><div class="pl">${WICONS.play}</div><div class="tx">Відео</div></div>
      </div>
      <div class="wish-note">${wishes.length} ${wishes.length===1?'образ':'образів'} · тапни ⋯ для дій, або плитку — щоб відкрити</div>`;
    body.querySelector('#wishAdd').onclick=()=>pickWishPhoto();
    body.querySelector('#wishAddVid').onclick=()=>addWishVideo();
    bindWishPrice(body);
    body.querySelectorAll('[data-wtheme]').forEach(b=>b.onclick=()=>{ goalsData.wishTheme=b.dataset.wtheme; saveGoals(); renderWishes(); });
    body.querySelectorAll('[data-menu]').forEach(b=>b.onclick=(e)=>{ e.stopPropagation(); openWishMenu(b.dataset.menu); });
    body.querySelectorAll('.wish-cell').forEach(c=>c.onclick=()=>{
      const w=wishes.find(x=>x.id===c.dataset.wid);
      if(w&&w.type==='video'&&w.url){ openWishVideo(w); }
      else openWishCard(c.dataset.wid);
    });
  }

