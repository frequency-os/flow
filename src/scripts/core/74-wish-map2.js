  /* ════════ Карта бажань 2.0 (Z5, 28.11.2026) ════════
     Карта — місце щоденної практики: фото дня → мій ранок → візуалізація → голос і відео.
     Тут лише блоки, які renderWishDeck (06-wishes.js) вставляє під колодою:
       • «Мій ранок» — тиждень смужками, скільки кроків зроблено, «Почати / Продовжити» (moodFocus, 58-moods.js)
         і «Блоки» (ritEditor). Решта настроїв лишається нижче, у «Мої настрої».
       • «Візуалізація по фото» — та сама тиха пауза, що після ранку (ritFinishVis, 72-rit-finish.js).
       • Плитки «Мій голос» і «Відео» — шторка «Медіа ранку» (73-rit-media.js).
       • Банка мрії — смужка на фото мрії, якщо до неї привʼязано конверт Гаманця (w.envId).
         Конверт лише ЧИТАЄМО: суму рахуємо самі з e.ops, а не через envSaved (вона дописує поля конверта). */
  const WM2_T={
    uk:{morning:'Мій ранок', of:' з ', start:'Почати ранок', cont:'Продовжити', again:'✓ Зараховано · відкрити', blocks:'Блоки', hist:'Історія',
      streak:n=>'🔥 '+n+' '+(n===1?'день':(n>=2&&n<=4?'дні':'днів')),
      vis:'Візуалізація по фото', visSub:'тиха · з твоїм голосом · 2 хв', voice:'♪ Мій голос', video:'▶ Відео',
      rec:n=>n?(n+' '+(n===1?'запис':(n>=2&&n<=4?'записи':'записів'))):'запиши себе з майбутнього',
      vids:n=>n?(n+' відео'):'полиця посилань',
      jar:'Банка мрії', jarPick:'Банка мрії', jarSub:'Конверт із Гаманця, який наповнює цю мрію', jarNone:'привʼязати конверт',
      jarOff:'Відвʼязати конверт', jarEmpty:'У Гаманці ще нема конвертів — створи там конверт-ціль.', weekAria:'Ранки за тиждень'},
    en:{morning:'My morning', of:' of ', start:'Start the morning', cont:'Continue', again:'✓ Counted · open', blocks:'Blocks', hist:'History',
      streak:n=>'🔥 '+n+(n===1?' day':' days'),
      vis:'Photo visualization', visSub:'quiet · with your voice · 2 min', voice:'♪ My voice', video:'▶ Video',
      rec:n=>n?(n+(n===1?' recording':' recordings')):'record your future self',
      vids:n=>n?(n+' videos'):'a shelf of links',
      jar:'Dream jar', jarPick:'Dream jar', jarSub:'A Wallet envelope that fills this dream', jarNone:'link an envelope',
      jarOff:'Unlink the envelope', jarEmpty:'No envelopes in your Wallet yet — create a goal envelope there.', weekAria:'Mornings this week'}
  };
  function wm2T(){ return WM2_T[(typeof ritEn==='function'&&ritEn())?'en':'uk']; }

  // ── Банка мрії: лише читання конверта ──
  function wm2Env(w){ try{ return (w&&w.envId&&Array.isArray(envelopes))?envelopes.find(e=>e&&e.id===w.envId)||null:null; }catch(_){ return null; } }
  function wm2EnvSum(e){ return Array.isArray(e.ops)?e.ops.reduce((s,o)=>s+(o&&o.t==='in'?(+o.amount||0):-(+o.amount||0)),0):(+e.saved||0); }
  function wishJarHTML(w){
    const e=wm2Env(w); if(!e) return '';
    const T=wm2T(), s=Math.max(0,wm2EnvSum(e)), g=+e.goal||0, pct=g?Math.min(100,Math.round(s/g*100)):0;
    const m=v=>(typeof money==='function')?money(v,e.cur):String(Math.round(v));
    return `<div class="wm2-jar"><small>${esc(T.jar)}</small><span class="wm2-jbar" aria-hidden="true"><i style="width:${pct}%"></i></span><small class="n">${esc(g?m(s)+' / '+m(g):m(s))}</small></div>`;
  }
  // пункт меню мрії (openWishMenu): привʼязати / змінити / відвʼязати конверт
  function wishJarMenuItem(w){
    const T=wm2T(), e=wm2Env(w);
    return {ic:'wallet', label:T.jarPick, sub:e?((e.emoji?e.emoji+' ':'')+(e.name||'')):T.jarNone, onClick:()=>{
      const list=(Array.isArray(envelopes)?envelopes:[]).filter(x=>x&&x.id);
      if(!list.length){ try{ flowAlert(T.jarEmpty); }catch(_){ try{ plToast(T.jarEmpty); }catch(__){} } return; }
      const items=list.map(x=>({ic:'wallet', label:(x.emoji?x.emoji+' ':'')+(x.name||'…'), primary:x.id===w.envId,
        sub:(typeof money==='function')?money(Math.max(0,wm2EnvSum(x)),x.cur)+(x.goal?' / '+money(x.goal,x.cur):''):'',
        onClick:()=>{ w.envId=x.id; saveWishes(); renderWishes(); }}));
      if(e) items.push({ic:'trash', label:T.jarOff, danger:true, onClick:()=>{ delete w.envId; saveWishes(); renderWishes(); }});
      actionSheet({title:T.jarPick, sub:T.jarSub, items});
    }};
  }

  // ── «Мій ранок», візуалізація, плитки ──
  function wm2BlocksHTML(){
    const T=wm2T();
    const r=ritWithCtx('m',()=>{ const D=ritDaysObj(), d=ritDay(ritDs(0)), st=ritSteps();
      const n=st.filter(s=>ritStepDone(s,d)).length;
      const week=[]; for(let i=-6;i<=0;i++){ const ds=ritDs(i), rec=D[ds]; const k=i===0?n:((rec&&rec.n)||0);
        week.push(rec&&rec.done?'done':(k>0?'part':'')); }
      return {n, of:st.length, done:!!d.done, week, streak:ritStreak().s}; });
    const mix=(RIT.mix||[]).filter(m=>m&&m.a), links=RIT.links||[];
    const mixDur=mix.reduce((s,m)=>s+(m.dur||0),0);
    const go=r.done?T.again:(r.n?T.cont:T.start);
    return `<section class="wm2-m" aria-label="${esc(T.morning)}">
        <div class="wm2-mh"><b>${esc(T.morning)} · ${r.n}${esc(T.of)}${r.of}</b>${r.streak?`<span class="wm2-st">${esc(T.streak(r.streak))}</span>`:''}</div>
        <div class="wm2-wk" role="img" aria-label="${esc(T.weekAria)}">${r.week.map(c=>`<i class="${c}"></i>`).join('')}</div>
        <div class="wm2-mb"><button type="button" class="wm2-go" data-wm2="go">${esc(go)}</button>
          <button type="button" class="wm2-sec" data-wm2="blocks">${esc(T.blocks)}</button>
          ${(typeof ritHistory==='function')?`<button type="button" class="wm2-sec" data-wm2="hist">${esc(T.hist)}</button>`:''}</div>
      </section>
      ${(typeof ritFinishVis==='function')?`<button type="button" class="wm2-vis" data-wm2="vis">
        <span class="wm2-vr" aria-hidden="true">2:00</span>
        <span class="wm2-vt"><b>${esc(T.vis)}</b><small>${esc(T.visSub)}</small></span><span class="wm2-ar" aria-hidden="true">›</span></button>`:''}
      ${(typeof ritMediaSheet==='function')?`<div class="wm2-tiles">
        <button type="button" class="wm2-tile" data-wm2="voice"><b>${esc(T.voice)}</b><small>${esc(T.rec(mix.length))}${mix.length?' · '+esc(fmtDur(mixDur)):''}</small></button>
        <button type="button" class="wm2-tile" data-wm2="video"><b>${esc(T.video)}</b><small>${esc(T.vids(links.length))}</small></button>
        ${(typeof capsuleSheet==='function')?(()=>{ const c=capsuleTileInfo(), X=tcT();
          return `<button type="button" class="wm2-tile ${c.hot?'hot':''}" data-wm2="caps"><b>${esc(X.tile)}</b><small>${esc(c.sub)}</small></button>
          <button type="button" class="wm2-tile" data-wm2="wall"><b>${esc(X.wall)}</b><small>${esc(X.wallSub)}</small></button>`; })():''}
      </div>`:''}`;
  }
  function wm2Bind(root){
    root.querySelectorAll('[data-wm2]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.wm2;
      if(k==='go'){ if(typeof moodFocus==='function') moodFocus('m'); }
      else if(k==='blocks') ritWithCtx('m',ritEditor);
      else if(k==='vis') ritFinishVis();
      else if(k==='hist') ritHistory();
      else if(k==='caps') capsuleSheet();
      else if(k==='wall') wishWallpaper();
      else if(k==='voice'||k==='video') ritMediaSheet(k);
    });
  }
  window.wishJarHTML=wishJarHTML; window.wishJarMenuItem=wishJarMenuItem;
  window.wm2BlocksHTML=wm2BlocksHTML; window.wm2Bind=wm2Bind;
