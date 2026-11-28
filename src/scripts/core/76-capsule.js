  /* ════════ Капсула часу + Шпалери мрії (Z5, 28.11.2026) ════════
     Капсула — лист собі в майбутнє: пишеш зараз, обираєш, коли відкриється (1 · 3 · 6 · 12 місяців),
     і до того дня прочитати не вийде (лише прибрати). Ключ time_capsule_v1 — масив
       [{id, t:'текст до 3000', at:'день написання', open:'день відкриття', read?:1}], до 50 листів.
     Правило сховища: пишемо ЛИШЕ з дії людини і ЛИШЕ після того, як сховище відповіло на читання.
     Не відповіло (помилка) — не зберігаємо, кажемо «спробуй ще раз»: «порожньо» ≠ «не відповіло»,
     інакше один новий лист затер би всі старі в хмарі.
     Шпалери — фото «мрії дня» на весь екран 9:16 з назвою і твоїм реченням; показуємо так само,
     як шпалери колажу (.clg-ov у 06-wishes.js): затиснути → зберегти → поставити на локскрін. */
  const TC_KEY='time_capsule_v1';
  try{ if(Array.isArray(window.FLOW_KEYS)&&window.FLOW_KEYS.indexOf(TC_KEY)<0) window.FLOW_KEYS.push(TC_KEY); }catch(_){}
  let TC=[], tcOk=false, tcBusy=null;
  // невідомі поля лишаються (майбутня версія капсули не втратить своїх), нічого не обрізаємо мовчки
  function tcClean(a){ return (Array.isArray(a)?a:[]).filter(x=>x&&typeof x.id==='string'&&typeof x.t==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.open||'')); }
  const TC_MAX=50;
  // у акаунті читанню віримо, лише коли хмара справді відповіла (sbDataTrusted, 02-storage.js):
  // інакше «нема копії на пристрої» виглядало б як «листів нема», і новий лист затер би хмару
  // sbDataTrusted: сесія ще перевіряється — ні; гість — так; акаунт — лише коли хмара відповіла
  function tcTrusted(){ try{ return window.sbDataTrusted()===true; }catch(_){ return false; } }
  function tcLoad(){
    if(tcBusy) return tcBusy;
    tcBusy=(async()=>{ try{ const r=await window.storage.get(TC_KEY,false);
        TC=tcClean(r&&r.value?JSON.parse(r.value):[]); tcOk=tcTrusted(); }
      // «not found» — ключа ще нема на цьому пристрої (02-storage.js): порожньо, якщо хмара відповіла
      catch(e){ if(e&&e.message==='not found'){ TC=[]; tcOk=tcTrusted(); } else tcOk=false; }
      finally{ tcBusy=null; } })();
    return tcBusy;
  }
  window.tcLoad=tcLoad;   // load() у 27-canvas.js читає ключ разом з іншими і позначає прочитаним (SYNC-2)
  // запис — лише після свіжого вдалого читання (хмара могла підтягнути листи з іншого пристрою); true — збережено
  async function tcCommit(fn){
    // у акаунті спершу свіжа звірка з хмарою: кеш оновлюється лише раз на 30 с – 2 хв, а лист могли запечатати на іншому пристрої
    if(window.sbUser&&window.sbUser()){ let ok=false; try{ ok=await window.sbPullAndLoad(); }catch(_){}
      if(!ok){ try{ plToast(tcT().noStore); }catch(_){} return false; } }
    await tcLoad();
    if(!tcOk){ try{ plToast(tcT().noStore); }catch(_){} return false; }
    if(fn(TC)===false) return false; TC=tcClean(TC);
    try{ const p=window.storage.set(TC_KEY,JSON.stringify(TC),false); if(p&&p.catch)p.catch(()=>{}); }catch(_){}
    return true;
  }
  const TC_TX={
    uk:{title:'Капсула часу', sub:'Лист собі в майбутнє. До дня відкриття його не прочитати — навіть тобі.',
      write:'Написати лист', ph:'Привіт, я з майбутнього… Що зараз для тебе важливо? Чого боїшся? Що хочеш, щоб уже сталося?',
      when:'Відкриється через', m:[[1,'1 міс'],[3,'3 міс'],[6,'6 міс'],[12,'рік']], seal:'Запечатати', cancel:'Скасувати', close:'Закрити',
      locked:d=>'🔒 відкриється '+d, opened:'✉ Відкрився', written:d=>'написано '+d, del:'Прибрати лист', delQ:'Прибрати лист?',
      delSub:'Його не буде на жодному пристрої. Повернути не вийде.', empty:'Листів ще нема. Напиши перший — і забудь про нього до дня відкриття.',
      noStore:'Сховище ще не відповіло — спробуй за хвилину, щоб не затерти старі листи.', full:'У капсулі вже 50 листів — прибери один зі старих.', sealed:'✉ Лист запечатано', tile:'✉ Капсула часу',
      tileSub:'лист собі в майбутнє', tileNext:d=>'наступний — '+d, tileNew:'лист відкрився — прочитай',
      wall:'▢ Шпалери', wallSub:'мрія + твоє речення на локскрін', wallHint:'Затисни картинку → «Зберегти зображення» → постав на локскрін',
      wallFail:'Не вдалося зібрати шпалери з цього фото', wallNone:'Додай фото мрії — тоді будуть шпалери', iam:'Я — людина, яка '},
    en:{title:'Time capsule', sub:'A letter to your future self. You can’t read it before the opening day — not even you.',
      write:'Write a letter', ph:'Hi, it’s me from the past… What matters to you right now? What are you afraid of? What do you hope has happened?',
      when:'Opens in', m:[[1,'1 mo'],[3,'3 mo'],[6,'6 mo'],[12,'a year']], seal:'Seal it', cancel:'Cancel', close:'Close',
      locked:d=>'🔒 opens '+d, opened:'✉ Opened', written:d=>'written '+d, del:'Remove letter', delQ:'Remove this letter?',
      delSub:'It will be gone on every device. This can’t be undone.', empty:'No letters yet. Write the first one — and forget about it until it opens.',
      noStore:'Storage hasn’t answered yet — try in a minute so old letters aren’t overwritten.', full:'The capsule already holds 50 letters — remove an old one first.', sealed:'✉ Letter sealed', tile:'✉ Time capsule',
      tileSub:'a letter to your future self', tileNext:d=>'next — '+d, tileNew:'a letter opened — read it',
      wall:'▢ Wallpaper', wallSub:'your dream + your sentence on the lock screen', wallHint:'Press and hold the image → “Save image” → set it as your lock screen',
      wallFail:'Could not build a wallpaper from this photo', wallNone:'Add a dream photo — then you get a wallpaper', iam:'I am a person who '}
  };
  function tcT(){ return TC_TX[(typeof ritEn==='function'&&ritEn())?'en':'uk']; }
  function tcFmt(ds){ try{ return new Date(ds+'T12:00:00').toLocaleDateString(ritEn()?'en-GB':'uk-UA',{day:'numeric',month:'long',year:'numeric'}); }catch(_){ return ds; } }
  function tcIsOpen(x){ return x.open<=ymdLocal(); }

  function capsuleTileInfo(){
    const T=tcT(), now=ymdLocal();
    if(TC.some(x=>tcIsOpen(x)&&!x.read)) return {sub:T.tileNew, hot:true};
    const next=TC.filter(x=>x.open>now).map(x=>x.open).sort()[0];
    return {sub:next?T.tileNext(tcFmt(next)):T.tileSub, hot:false};
  }

  function capsuleSheet(){
    const T=tcT();
    const old=document.getElementById('tcSheet'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='asheet tcs'; ov.id='tcSheet';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label',T.title);
    ov.innerHTML='<div class="asheet-in"></div>'; document.body.appendChild(ov);
    const box=ov.firstChild;
    const close=()=>{ ov.remove(); try{ if(typeof renderWishes==='function'&&document.getElementById('scr-wishes').classList.contains('active')) renderWishes(); }catch(_){} };
    ov.addEventListener('click',e=>{ if(e.target===ov) close(); });
    let mode='list', months=12, draft='', openId='';
    const draw=()=>{
      let body='';
      if(mode==='write'){
        body=`<textarea class="tcs-ta" maxlength="3000" placeholder="${esc(T.ph)}" aria-label="${esc(T.write)}">${esc(draft)}</textarea>
          <div class="tcs-lbl">${esc(T.when)}</div>
          <div class="tcs-m" role="group">${T.m.map(([v,l])=>`<button type="button" class="tcs-c ${v===months?'on':''}" data-tcm="${v}" aria-pressed="${v===months?'true':'false'}">${esc(l)}</button>`).join('')}</div>
          <div class="tcs-row"><button type="button" class="tcs-go" data-tc="seal">${esc(T.seal)}</button><button type="button" class="tcs-sk" data-tc="list">${esc(T.cancel)}</button></div>`;
      } else {
        const list=TC.slice().sort((a,b)=>a.open<b.open?-1:1).map(x=>{ const op=tcIsOpen(x), sh=op&&openId===x.id;
          return `<div class="tcs-l ${op?'op':''}">
            <button type="button" class="tcs-lb" data-tco="${esc(x.id)}" ${op?'':'aria-disabled="true"'}>
              <b>${esc(op?T.opened:T.locked(tcFmt(x.open)))}${op&&!x.read?' <i class="tcs-dot" aria-hidden="true"></i>':''}</b><small>${esc(T.written(tcFmt(x.at||x.open)))}</small></button>
            <button type="button" class="tcs-x" data-tcd="${esc(x.id)}" aria-label="${esc(T.del)}">⋯</button>
            ${sh?`<p class="tcs-txt">${esc(x.t)}</p>`:''}
          </div>`; }).join('');
        body=`<p class="tcs-sub">${esc(T.sub)}</p>${list||`<p class="tcs-empty">${esc(T.empty)}</p>`}
          <button type="button" class="tcs-go wide" data-tc="write">${esc(T.write)}</button>`;
      }
      box.innerHTML=`<div class="asheet-grip"></div>
        <div class="tcs-h"><b>${esc(T.title)}</b><button type="button" class="rsh-x" data-tc="close" aria-label="${esc(T.close)}">✕</button></div>${body}`;
      const ta=box.querySelector('.tcs-ta'); if(ta){ ta.oninput=()=>{ draft=ta.value; }; setTimeout(()=>{ try{ ta.focus({preventScroll:true}); }catch(_){} },60); }
      box.querySelectorAll('[data-tcm]').forEach(b=>b.onclick=()=>{ months=+b.dataset.tcm; draw(); });
      box.querySelectorAll('[data-tco]').forEach(b=>b.onclick=async()=>{
        const x=TC.find(y=>y.id===b.dataset.tco); if(!x||!tcIsOpen(x)) return;
        openId=openId===x.id?'':x.id; draw();
        if(!x.read&&openId&&await tcCommit(a=>{ const y=a.find(z=>z.id===x.id); if(y) y.read=1; })) draw();   // прибрати крапку «нове»
      });
      box.querySelectorAll('[data-tcd]').forEach(b=>b.onclick=()=>{ const id=b.dataset.tcd;
        confirmSheet({title:T.delQ, sub:T.delSub, okLabel:T.del, onOk:async()=>{ if(await tcCommit(a=>{ const i=a.findIndex(z=>z.id===id); if(i>=0) a.splice(i,1); })) draw(); }}); });
      box.querySelectorAll('[data-tc]').forEach(b=>b.onclick=async()=>{
        const k=b.dataset.tc;
        if(k==='close') close();
        else if(k==='write'){ mode='write'; draw(); }
        else if(k==='list'){ mode='list'; draw(); }
        else if(k==='seal'){
          const t=String(draft||'').trim().slice(0,3000); if(!t) return;
          const d=new Date(); d.setMonth(d.getMonth()+months);
          const ok=await tcCommit(a=>{ if(a.length>=TC_MAX){ try{ plToast(tcT().full); }catch(_){} return false; } a.unshift({id:'tc'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), t, at:ymdLocal(), open:ymdLocal(d)}); });
          if(ok){ draft=''; mode='list'; draw(); try{ plToast(T.sealed); window.platform.haptic('medium'); }catch(_){} }
        }
      });
    };
    draw();
    tcLoad().then(()=>{ if(document.getElementById('tcSheet')&&mode==='list') draw(); });   // свіжі листи з інших пристроїв
  }

  // ── Шпалери мрії: фото на весь екран + назва + речення ──
  function wishWallpaper(){
    const T=tcT(), w=(typeof visFocusWish==='function')?visFocusWish():null;
    const src=w?(w.type==='video'?w.thumb:w.img):'';
    if(!w||!src){ try{ plToast(T.wallNone); }catch(_){} return; }
    const d=ritWithCtx('m',()=>ritDay(ritDs(0)));
    let line=String((d&&d.j1)||'').trim(); if(line&&!/^(я|i)\b/i.test(line)) line=T.iam+line.replace(/^…\s*/,'');
    if(!line) line=String(w.desc||(w.woop&&w.woop.res)||'').trim();
    const im=new Image();
    im.onload=()=>{ try{
      const W=1080,H=1920, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d');
      const k=Math.max(W/im.width,H/im.height), dw=im.width*k, dh=im.height*k;
      x.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);
      const g=x.createLinearGradient(0,H*.45,0,H); g.addColorStop(0,'rgba(6,4,14,0)'); g.addColorStop(1,'rgba(6,4,14,.85)');
      x.fillStyle=g; x.fillRect(0,0,W,H);
      x.fillStyle='#fff'; x.textAlign='center';
      // верх лишаємо порожнім — там на локскріні годинник
      x.font='800 64px Manrope,sans-serif';
      const capL=clgWrap(x,w.cap||'',W-160).slice(0,3);
      x.font='600 44px Manrope,sans-serif';
      const lnL=line?clgWrap(x,'«'+line+'»',W-180).slice(0,5):[];
      let y=H-200-lnL.length*60-capL.length*76;
      x.font='800 64px Manrope,sans-serif'; capL.forEach(s=>{ x.fillText(s,W/2,y); y+=76; });
      y+=24; x.font='600 44px Manrope,sans-serif'; x.fillStyle='rgba(255,255,255,.92)'; lnL.forEach(s=>{ x.fillText(s,W/2,y); y+=60; });
      const url=cv.toDataURL('image/jpeg',.92);
      const ov=document.createElement('div'); ov.className='clg-ov';
      ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
      ov.innerHTML=`<div class="in"><img src="${url}" alt="${esc(T.wall)}"><div class="hint">${esc(T.wallHint)}</div><button class="cls">${esc(T.close)}</button></div>`;
      document.body.appendChild(ov);
      ov.querySelector('.cls').onclick=()=>ov.remove();
      ov.onclick=e=>{ if(e.target===ov) ov.remove(); };
    }catch(e){ console.error('wishWallpaper',e); try{ plToast(T.wallFail); }catch(_){} } };   // чуже фото без CORS «бруднить» полотно
    im.onerror=()=>{ try{ plToast(T.wallFail); }catch(_){} };
    im.src=safeImg(src);
  }
  window.capsuleSheet=capsuleSheet; window.capsuleTileInfo=capsuleTileInfo; window.wishWallpaper=wishWallpaper;
