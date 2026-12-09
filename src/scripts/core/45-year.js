  /* ════════ База цілей · вкладка «Рік» Журналу (45-year.js, 09.10.2026) ════════
     Широкий екран (≥900px, Mac/комп'ютер): «Таблиця року» — рядок = місія, стовпці = квартали з рівнями,
     приз, папка й години; рівень можна перетягнути в інший квартал. Телефон: матриця «місії × квартали»
     (згортається/розгортається — вибір памʼятає цей пристрій) + картки місій вибраного кварталу.
     Рівні — ті самі gl.ms {id, ym, t, done, due?}; записи (взято, інший квартал, новий рівень) — лише після дії людини, saveGoals(). */

  const yrState={y:'', q:-1, filter:'all'};
  const YR_MX_KEY='flow_yr_mx_open';   // вигляд на цьому пристрої (не дані) — як згорнуті блоки Планера
  function yrWide(){ try{ return window.innerWidth>=900; }catch(_){ return false; } }



  // ── дії з рівнями (лише після натискання) ──
  function yrFind(key){ const [gid,mid]=String(key).split('|'); const g=(goalsData.goals||[]).find(x=>String(x.id)===gid); const m=g&&(g.ms||[]).find(x=>x&&String(x.id)===mid); return {g,m}; }
  function yrMove(g,m,q){
    const y=m.ym.slice(0,4), cur=+m.ym.slice(5,7)-1, nm=q*3+(cur%3)+1, ym=y+'-'+String(nm).padStart(2,'0');   // рік — із самого рівня
    if(ym===m.ym) return;
    m.ym=ym;
    if(typeof m.due==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(m.due)){ const d=Math.min(+m.due.slice(8)||1, moDim(ym)); m.due=ym+'-'+String(d).padStart(2,'0'); }
    else if(m.due) delete m.due;   // зіпсована дата з хмари/бекапу не має зупинити перенесення
    saveGoals(); jnRender(); plToast('→ «'+m.t+'» у '+MO_Q[q]+' квартал');
  }
  function yrLvMenu(key){
    const {g,m}=yrFind(key); if(!g||!m) return;
    actionSheet({title:m.t, sub:(g.name||'Місія')+' · '+MO_NAMES[+m.ym.slice(5,7)-1].toLowerCase()+(m.due?' · до '+jnDateTxt(m.due):''), items:[
      {ic:'target', label:m.done?'Зняти «взято»':'Рівень взято ✓', primary:!m.done, onClick:()=>{ jnMsSetDone(m,!m.done); saveGoals(); jnRender(); }},
      {ic:'calendar', label:'В інший квартал', onClick:()=>actionSheet({title:'У який квартал?', sub:m.t, items:[0,1,2,3].filter(i=>i!==moQ(m.ym)).map(i=>({ic:'calendar', label:MO_Q[i]+' квартал', onClick:()=>yrMove(g,m,i)}))})},
      {ic:'edit', label:'Змінити в редакторі місії', onClick:()=>jnEditor(g)} ]});
  }
  // перемалювати при зміні ширини вікна (Mac: таблиця ↔ вузьке вікно: телефонний вигляд)
  try{ let yrW=yrWide(); window.addEventListener('resize',()=>{ const w=yrWide(); if(w!==yrW){ yrW=w; const s=document.getElementById('scr-journal'); if(s&&s.classList.contains('active')&&jnTab==='year') jnRender(); } }); }catch(_){}
