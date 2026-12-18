  /* ════════ Чат «Офіс» (84-office-chat.js, 18.12.2026 — варіант A, рішення Ярослава) ════════
     Головна вкладка: пункт «Офіс» у нижній панелі (телефон) і в бічній (компʼютер), екран #scr-office.
     Лише для власника (upDevOn; у збірці для App Store вирізано разом із ним): доручення
     Claude Code на Mac Ярослава. Пишеш тут → рядок хмари office_inbox → офіс на Mac
     (репозиторій «Офіс AI», office-frequency.mjs) раз на 15 с забирає нове, Claude робить
     у папці офісу або в коді Frequency → відповідь у рядку office_done → показуємо тут.

     Хто що пише (два записувачі — два різні рядки, як mcp_inbox / mcp_done у 77-mcp-inbox.js):
       office_inbox — ЛИШЕ цей файл, напряму в хмару і з умовою «якщо ніхто не змінив»
                      (телефон і Mac-застосунок не затирають повідомлень один одного);
       office_done  — ЛИШЕ офіс на Mac; тут тільки читаємо. Там же стан Mac (mac.at, mac.wake)
                      і адреса екрана офісу через Tailscale (mac.url) для кнопки «Відкрити офіс».
     Обидва ключі службові (isSvc у 02-storage.js): не в бекап і не з бекапу.

     Друга хвиля (18.12, «так» Ярослава): голос (спільна диктовка Voice, 14a-voice.js — у поле йде текст),
     фото (до 3, стиснуті до 1600 px; кожне — рядок `photo:office_<id>_<n>`, як знімки папок: префікс photo:
     не тягнеться звичайною синхронізацією, а sbPhotoList їх пропускає; Mac забирає фото й стирає рядки),
     кнопка «Відкрити офіс», підказки, копіювання відповіді, «Надіслати ще раз», скасування ще не взятого,
     чернетка поля і крапка на пункті панелі, коли прийшла відповідь.
     Третя хвиля (18.12): «Код Frequency» Claude правит в окремій копії коду, офіс сам комітить. Під відповіддю з
     правкою (done.ship) — картка «Викласти»: повідомлення {kind:'ship', ref}; викладає офіс (npm run deploy з усіма
     перевірками), не Claude. Після викладання (done.pub = тег) — «Відкотити»: {kind:'rollback', tag}.
     Нічого в даних Frequency (папки, цілі, щоденник) цей файл не змінює. */
  (function(){
    const IN='office_inbox', DONE='office_done';
    const KEEP=30;                 // скільки повідомлень тримати в office_inbox
    const POLL_MS=4000;            // як часто перечитувати відповіді, поки чат відкритий
    const PEEK_MS=60000;           // поза екраном: раз на хвилину, лише поки є доручення без відповіді
    const ALIVE_MS=10*60*1000;     // Mac відзначається раз на 5 хв — довша тиша = не на звʼязку
    const MAX_PICS=3;
    const TO={office:'Офіс AI', frequency:'Код Frequency'};
    const HINTS={
      office:['Що зараз на дошці?','Що чекає мого рішення?','Підсумок дня офісу'],
      frequency:['Що змінилось у коді сьогодні?','Запусти npm run check','Поясни, як працює '],
    };
    const ID_RE=/^[A-Za-z0-9_-]{1,40}$/;
    const SEEN_KEY='office_seen_v1', DRAFT_KEY='office_draft_v1';
    let to='office', fresh=false;
    let pics=[];                   // [{full, thumb}] — ще не надіслані
    const sentThumbs=new Map();    // id повідомлення → мініатюри (лише в памʼяті цього запуску)

    const h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const own=(o,k)=>!!o&&typeof o==='object'&&Object.prototype.hasOwnProperty.call(o,k);
    const ls=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k)||''; if(v==='') localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(_){ return ''; } };
    function on(){ try{ return !!(window.upDevOn&&window.upDevOn()); }catch(_){ return false; } }
    function toast(m){ try{ if(typeof plToast==='function') return plToast(m); if(window.__flowToast) return window.__flowToast(m); }catch(_){} }
    function buzz(k){ try{ window.platform.haptic(k||'light'); }catch(_){} }

    /* ── значки (лінійні, 24×24, колір від тексту) ── */
    const I=(d,w)=>`<svg viewBox="0 0 24 24" width="${w||20}" height="${w||20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const IC={
      office:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-3.5h4V21"/>',
      frequency:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
      photo:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-4.6-4.6a1.6 1.6 0 0 0-2.3 0L6 19.5"/>',
      mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M18.5 11a6.5 6.5 0 0 1-13 0M12 17.5V21"/>',
      send:'<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
      open:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
      fresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
      copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',
      retry:'<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 3.5v5h5"/>',
      x:'<path d="M18 6 6 18M6 6l12 12"/>',
      ship:'<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
      undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    };

    /* ── хмара: прямий запит із пропуском людини (як mcRest у 77-mcp-inbox.js) ── */
    async function rest(method, query, body){
      const info=typeof window.sbRestInfo==='function'?window.sbRestInfo():null;
      const tok=typeof window.sbAccessToken==='function'?await window.sbAccessToken():'';
      if(!info||!tok) return null;
      const hd={apikey:info.key, authorization:'Bearer '+tok, accept:'application/json'};
      if(body){ hd['content-type']='application/json'; hd.prefer='return=representation'; }
      let r; try{ r=await fetch(info.url+'/rest/v1/user_data'+query,{method, headers:hd, body:body?JSON.stringify(body):undefined}); }catch(_){ return null; }
      let j=null; try{ j=await r.json(); }catch(_){}
      return {ok:r.ok, status:r.status, rows:Array.isArray(j)?j:[]};
    }
    const where=key=>{ const info=window.sbRestInfo&&window.sbRestInfo(); return info?'?user_id=eq.'+encodeURIComponent(info.uid)+'&key=eq.'+encodeURIComponent(key):''; };
    const picKey=(id,n)=>'photo:office_'+id+'_'+n;
    async function read(key){
      const q=where(key); if(!q) return null;
      const r=await rest('GET', q+'&select=value,updated_at&limit=1');
      return r&&r.ok?{row:r.rows[0]||null}:null;      // null — хмара не відповіла (≠ «рядка нема»)
    }
    function inboxList(row){
      const src=row&&row.value&&Array.isArray(row.value.items)?row.value.items:[];
      return src.filter(it=>it&&ID_RE.test(String(it.id))&&typeof it.text==='string'&&own(TO,it.to)&&Number.isFinite(it.at)
        &&(it.kind===undefined||it.kind==='ship'||it.kind==='rollback'));
    }
    function doneMap(row){
      const src=row&&row.value&&row.value.items&&typeof row.value.items==='object'&&!Array.isArray(row.value.items)?row.value.items:null;
      const m=Object.create(null);
      if(src) Object.keys(src).forEach(k=>{ if(ID_RE.test(k)&&src[k]&&typeof src[k]==='object') m[k]=src[k]; });
      return m;
    }
    // змінити office_inbox з умовою «якщо ніхто не змінив», до 4 спроб: true | false
    async function changeInbox(fn){
      const info=window.sbRestInfo&&window.sbRestInfo(); if(!info) return false;
      for(let i=0;i<4;i++){
        const d=await read(IN); if(!d) return false;
        const value={v:1, items:fn(inboxList(d.row)).slice(-KEEP)}, now=new Date().toISOString();
        const r=d.row
          ? await rest('PATCH', where(IN)+'&updated_at=eq.'+encodeURIComponent(d.row.updated_at), {value, updated_at:now})
          : await rest('POST', '', {user_id:info.uid, key:IN, value, updated_at:now});
        if(!r) return false;
        if(r.ok&&r.rows.length===1) return true;
        if(!r.ok&&r.status!==409) return false;       // 409 / 0 рядків — хтось записав між читанням і записом: читаємо знову
      }
      return false;
    }
    async function dropPics(id, n){ for(let k=1;k<=n;k++) await rest('DELETE', where(picKey(id,k))); }
    // фото спершу (кожне окремим рядком), потім саме повідомлення; не вдалось — прибираємо за собою
    async function send(text, target, isFresh, list, extra){
      const info=window.sbRestInfo&&window.sbRestInfo(); if(!info) return false;
      const item={id:'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), text, to:target, at:Date.now()};
      if(isFresh) item.fresh=true;
      if(list.length) item.pics=list.length;
      if(extra) Object.assign(item, extra);                 // {kind:'ship', ref} | {kind:'rollback', tag}
      for(let n=1;n<=list.length;n++){
        const r=await rest('POST', '', {user_id:info.uid, key:picKey(item.id,n), value:list[n-1].full, updated_at:new Date().toISOString()});
        if(!r||!r.ok){ await dropPics(item.id, n); return false; }
      }
      const ok=await changeInbox(items=>items.concat([item]));
      if(!ok){ if(list.length) await dropPics(item.id, list.length); return false; }
      if(list.length) sentThumbs.set(item.id, list.map(p=>p.thumb));
      return true;
    }

    /* ── фото: стиснути на телефоні, до хмари йде JPEG ── */
    function shrink(file, max, q){
      return new Promise((res,rej)=>{
        const url=URL.createObjectURL(file), img=new Image();
        img.onload=()=>{
          try{
            const k=Math.min(1, max/Math.max(img.naturalWidth||1, img.naturalHeight||1));
            const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(img.naturalWidth*k)); c.height=Math.max(1,Math.round(img.naturalHeight*k));
            const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(img,0,0,c.width,c.height);
            res(c.toDataURL('image/jpeg', q));
          }catch(e){ rej(e); } finally{ URL.revokeObjectURL(url); }
        };
        img.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error('bad image')); };
        img.src=url;
      });
    }
    async function addFiles(files){
      const free=MAX_PICS-pics.length;
      const list=[...files].filter(f=>/^image\//.test(f.type)||/\.(heic|heif|jpe?g|png|webp)$/i.test(f.name||''));
      if(list.length>free) toast('До одного повідомлення — до '+MAX_PICS+' фото.');
      for(const f of list.slice(0, Math.max(0,free))){
        try{
          let full=await shrink(f, 1600, 0.8);
          if(full.length>2600000) full=await shrink(f, 1280, 0.65);
          pics.push({full, thumb:await shrink(f, 240, 0.7)});
        }catch(_){ toast('Це фото не вдалося відкрити.'); }
      }
      paintPics(); paintComposer();
    }

    /* ── вигляд ── */
    function when(ms){
      const d=new Date(ms); if(isNaN(d)) return '';
      const t=d.toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'});
      return d.toDateString()===new Date().toDateString()?t:d.toLocaleDateString('uk-UA',{day:'2-digit',month:'2-digit'})+' '+t;
    }
    function mins(ms){ const m=Math.floor((Date.now()-ms)/60000); return m<1?'щойно':m+' хв'; }
    function macOf(doneRow){ const mac=doneRow&&doneRow.value&&doneRow.value.mac; return mac&&Number.isFinite(mac.at)?mac:null; }
    function statusText(doneRow, busyNow){
      const mac=macOf(doneRow);
      if(!mac) return {t:'Mac ще не підключено. На Mac відкрий 127.0.0.1:4180/frequency-link і увійди. Повідомлення почекають у хмарі.', cls:'off'};
      if(Date.now()-mac.at>ALIVE_MS) return {t:'Mac не на звʼязку з '+when(mac.at)+'. Повідомлення почекають, доки він прокинеться.', cls:'off'};
      if(!mac.wake) return {t:'Mac на звʼязку, але Будильник вимкнено. Повідомлення почекають.', cls:'warn'};
      return {t:busyNow?'Claude працює на Mac':'Mac на звʼязку', cls:busyNow?'busy':'ok'};
    }
    function officeUrl(doneRow){
      const mac=macOf(doneRow);
      return mac&&typeof mac.url==='string'&&/^https:\/\/[a-z0-9.-]+\/$/.test(mac.url)&&Date.now()-mac.at<=ALIVE_MS?mac.url:'';
    }
    const isFinal=d=>!!d&&(d.st==='done'||d.st==='error');
    function shipCard(it, d, ctx){
      const sh=d.ship;
      if(!sh||typeof sh.branch!=='string') return '';
      if(sh.shipped) return ctx.lastOfBranch[sh.branch]===it.id?`<span class="ofc-shipped">${I(IC.ship,14)}Викладено${typeof sh.shipped==='string'&&sh.shipped!=='так'?' · '+h(sh.shipped):''}</span>`:'';
      if(ctx.lastOfBranch[sh.branch]!==it.id) return '';
      const files=(Array.isArray(sh.files)?sh.files:[]).slice(0,3).map(f=>String(f).split('/').pop());
      const more=(Number(sh.total)||files.length)-files.length;
      const busyNow=ctx.shipping.has(sh.branch);
      return `<div class="ofc-ship"><div class="ofc-ship-t"><b>${busyNow?'Викладаю…':'Готово до викладання'}</b>
          <span>${h(files.join(', '))}${more>0?' і ще '+more:''}</span></div>
        <button type="button" class="ofc-ship-b" data-ofc-ship="${h(it.id)}"${busyNow?' disabled':''}>${I(IC.ship,16)}<span>Викласти</span></button></div>`;
    }
    function bubbles(inbox, done){
      // для карток: остання відповідь кожної правки, правки, що саме викладаються, остання публікація
      const ctx={lastOfBranch:{}, shipping:new Set(), lastPub:'', rolled:new Set()};
      inbox.forEach(it=>{ const d=done[it.id];
        if(d&&d.ship&&typeof d.ship.branch==='string') ctx.lastOfBranch[d.ship.branch]=it.id;
        if(it.kind==='ship'&&!isFinal(d)){ const r=done[it.ref]; if(r&&r.ship) ctx.shipping.add(r.ship.branch); }
        if(d&&d.st==='done'&&typeof d.pub==='string') ctx.lastPub=it.id;
        if(it.kind==='rollback') ctx.rolled.add(it.tag); });
      return inbox.map(it=>{
        if(it.kind){
          const d=done[it.id], ship=it.kind==='ship';
          const me=`<div class="ofc-msg ofc-me ofc-sys">${I(ship?IC.ship:IC.undo,16)}<span>${ship?'Викласти на сайт':'Відкотити сайт'}</span><small>${h(when(it.at))}</small></div>`;
          let ai;
          if(!d) ai=`<div class="ofc-msg ofc-ai ofc-wait"><span>Чекає на Mac</span><button type="button" class="ofc-link" data-ofc-cancel="${h(it.id)}">Скасувати</button></div>`;
          else if(d.st==='taken') ai=`<div class="ofc-msg ofc-ai ofc-wait ofc-typing"><span class="ofc-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${ship?'Викладаю: перевірки й публікація':'Відкочую'} · ${h(mins(d.at))}</span></div>`;
          else ai=`<div class="ofc-msg ofc-ai${d.st==='error'?' ofc-err':''}" data-i18n-skip="1"><span class="ofc-tx">${h(d.text)}</span>
            <span class="ofc-foot"><small>${h(when(d.at))}</small>
              ${ctx.lastPub===it.id&&!ctx.rolled.has(d.pub)?`<button type="button" class="ofc-mini ofc-mini-t" data-ofc-rollback="${h(d.pub)}">${I(IC.undo,15)}<span>Відкотити</span></button>`:''}
            </span></div>`;
          return me+ai;
        }
        const d=done[it.id], thumbs=sentThumbs.get(it.id);
        const picsHtml=!it.pics?'':thumbs
          ? `<span class="ofc-thumbs">${thumbs.map(t=>`<img src="${h(t)}" alt="Фото" loading="lazy">`).join('')}</span>`
          : `<span class="ofc-picnote">${I(IC.photo,14)}${it.pics} фото</span>`;
        const me=`<div class="ofc-msg ofc-me" data-i18n-skip="1">${picsHtml}${it.text?`<span class="ofc-tx">${h(it.text)}</span>`:''}
          <small>${I(IC[it.to],12)} ${h(TO[it.to])} · ${h(when(it.at))}${it.fresh?' · нова розмова':''}</small></div>`;
        let ai;
        if(!d) ai=`<div class="ofc-msg ofc-ai ofc-wait"><span>Чекає на Mac</span><button type="button" class="ofc-link" data-ofc-cancel="${h(it.id)}">Скасувати</button></div>`;
        else if(d.st==='taken') ai=`<div class="ofc-msg ofc-ai ofc-wait ofc-typing"><span class="ofc-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Claude працює · ${h(mins(d.at))}</span></div>`;
        else ai=`<div class="ofc-msg ofc-ai${d.st==='error'?' ofc-err':''}" data-i18n-skip="1"><span class="ofc-tx">${h(d.text)}</span>
          <span class="ofc-foot"><small>${h(when(d.at))}</small>
            <button type="button" class="ofc-mini" data-ofc-copy="${h(it.id)}" aria-label="Скопіювати відповідь" title="Скопіювати">${I(IC.copy,15)}</button>
            ${d.st==='error'?`<button type="button" class="ofc-mini ofc-mini-t" data-ofc-retry="${h(it.id)}">${I(IC.retry,15)}<span>Ще раз</span></button>`:''}
          </span>${shipCard(it, d, ctx)}</div>`;
        return me+ai;
      }).join('');
    }
    let last={inbox:[], done:Object.create(null), html:''};
    function render(el, inbox, done, doneRow){
      const busyNow=inbox.some(it=>done[it.id]&&done[it.id].st==='taken');
      const st=statusText(doneRow, busyNow);
      const sEl=el.querySelector('#ofcStatus'); sEl.className='ofc-status '+st.cls; sEl.querySelector('span').textContent=st.t;
      const url=officeUrl(doneRow), open=el.querySelector('#ofcOpen');
      open.hidden=!url; if(url) open.href=url;
      const list=el.querySelector('#ofcList');
      const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<80;
      const prevFinal=last.inbox.filter(it=>isFinal(last.done[it.id])).length;
      const html=inbox.length?bubbles(inbox, done)
        :`<div class="ofc-empty"><span class="ofc-empty-ic">${I(IC.office,30)}</span><b>Що зробити?</b>
           <p>Напиши правку для коду Frequency чи задачу для офісу. Можна надиктувати голосом або додати фото. Claude на Mac візьме її сам і відповість тут.</p></div>`;
      if(html!==last.html){ list.innerHTML=html; if(nearBottom) list.scrollTop=list.scrollHeight; }
      if(last.html&&inbox.filter(it=>isFinal(done[it.id])).length>prevFinal) buzz('success');   // нова відповідь, поки дивишся
      last={inbox, done, html};
      markSeen(inbox, done);
    }

    /* ── крапка «є нова відповідь» на пункті панелі ── */
    function finalsAfter(inbox, done, t){ return inbox.some(it=>isFinal(done[it.id])&&(Number(done[it.id].at)||0)>t); }
    function markSeen(inbox, done){
      let mx=Number(ls(SEEN_KEY))||0;
      inbox.forEach(it=>{ const d=done[it.id]; if(isFinal(d)) mx=Math.max(mx, Number(d.at)||0); });
      ls(SEEN_KEY, String(mx)); setDot(false);
    }
    function setDot(v){
      [document.getElementById('navOffice'), document.querySelector('.dsb-i[data-dnav="office"]')].forEach(b=>{ if(b) b.classList.toggle('ofc-new', !!v); });
    }
    let peekTimer=null;
    async function peek(){
      clearTimeout(peekTimer); peekTimer=null;
      if(!on()||active()||document.visibilityState!=='visible'||!(window.sbRestInfo&&window.sbRestInfo())) return;
      const [a,b]=await Promise.all([read(IN), read(DONE)]);
      if(!a||!b) return;
      const inbox=inboxList(a.row), done=doneMap(b.row);
      if(!ls(SEEN_KEY)){ markSeen(inbox, done); }                    // перший запуск: старе не вважаємо новим
      else if(finalsAfter(inbox, done, Number(ls(SEEN_KEY))||0)) setDot(true);
      if(inbox.some(it=>!isFinal(done[it.id]))) peekTimer=setTimeout(peek, PEEK_MS);   // чекаємо ще — дивимось далі
    }

    /* ── екран «Офіс» (головна вкладка з 18.12.2026: нижня панель на телефоні, бічна на компʼютері) ── */
    let timer=null, busy=false, dict=null;
    const scr=()=>document.getElementById('scr-office');
    const active=()=>{ const el=scr(); return !!(el&&el.classList.contains('active')); };
    function setStatus(t, cls){ const s=document.getElementById('ofcStatus'); if(s){ s.className='ofc-status '+cls; s.querySelector('span').textContent=t; } }
    function paintPics(){
      const box=document.getElementById('ofcPics'); if(!box) return;
      box.hidden=!pics.length;
      box.innerHTML=pics.map((p,i)=>`<span class="ofc-pic"><img src="${h(p.thumb)}" alt="Фото ${i+1}"><button type="button" data-ofc-unpic="${i}" aria-label="Прибрати фото ${i+1}">${I(IC.x,13)}</button></span>`).join('');
    }
    function paintComposer(){
      const el=scr(); if(!el) return;
      const txt=el.querySelector('#ofcText'), empty=!txt.value.trim();
      el.querySelector('#ofcSend').disabled=empty&&!pics.length;
      el.querySelector('#ofcPic').disabled=pics.length>=MAX_PICS;
      const hints=el.querySelector('#ofcHints'); hints.hidden=!empty||!!pics.length||!!dict;
      el.querySelector('#ofcFreshBar').hidden=!fresh;
      el.querySelector('#ofcNew').setAttribute('aria-pressed', String(fresh));
    }
    function paintHints(){
      const box=document.getElementById('ofcHints'); if(!box) return;
      box.innerHTML=HINTS[to].map(t=>`<button type="button" class="ofc-chip" data-ofc-hint="${h(t)}">${h(t.trim())}${/ $/.test(t)?'…':''}</button>`).join('');
    }
    function grow(t){ t.style.height='auto'; t.style.height=Math.min(t.scrollHeight, 150)+'px'; }
    function build(){
      const el=scr(); if(!el||el.dataset.built) return;
      el.dataset.built='1';
      el.innerHTML=`<div class="ofc-head">
          <div class="ofc-title"><h1>Офіс</h1><p class="ofc-status" id="ofcStatus" role="status"><i class="ofc-led" aria-hidden="true"></i><span>Звіряюсь із хмарою…</span></p></div>
          <div class="ofc-acts">
            <button type="button" class="ofc-icb" id="ofcNew" aria-pressed="false" aria-label="Нова розмова" title="Нова розмова">${I(IC.fresh,19)}</button>
            <a class="ofc-open" id="ofcOpen" target="_blank" rel="noopener" hidden>${I(IC.office,17)}<span>Відкрити офіс</span>${I(IC.open,14)}</a>
          </div>
        </div>
        <div class="ofc-to" role="group" aria-label="Куди надіслати">
          ${Object.keys(TO).map(k=>`<button type="button" data-ofc-to="${k}" aria-pressed="${k===to}">${I(IC[k],17)}<span>${TO[k]}</span></button>`).join('')}
        </div>
        <div class="ofc-list" id="ofcList" aria-live="polite"></div>
        <div class="ofc-dock">
          <div class="ofc-freshbar" id="ofcFreshBar" hidden>${I(IC.fresh,15)}<span>Нова розмова: Claude почне з чистого аркуша</span><button type="button" id="ofcFreshX" aria-label="Скасувати нову розмову">${I(IC.x,14)}</button></div>
          <div class="ofc-hints" id="ofcHints"></div>
          <div class="ofc-pics" id="ofcPics" hidden></div>
          <div class="ofc-in">
            <button type="button" class="ofc-ib" id="ofcPic" aria-label="Додати фото" title="Фото">${I(IC.photo,21)}</button>
            <textarea id="ofcText" rows="1" maxlength="4000" placeholder="Що зробити?" aria-label="Повідомлення офісу" enterkeyhint="send"></textarea>
            <button type="button" class="ofc-ib" id="ofcMic" aria-label="Надиктувати" title="Голос">${I(IC.mic,21)}</button>
            <button type="button" class="ofc-send" id="ofcSend" aria-label="Надіслати" disabled>${I(IC.send,20)}</button>
          </div>
          <input type="file" id="ofcFile" accept="image/*" multiple hidden>
        </div>`;
      const txt=el.querySelector('#ofcText'), btn=el.querySelector('#ofcSend'), file=el.querySelector('#ofcFile');
      txt.value=ls(DRAFT_KEY); grow(txt);
      paintHints(); paintComposer();
      el.querySelectorAll('[data-ofc-to]').forEach(b=>b.onclick=()=>{
        to=b.dataset.ofcTo; buzz();
        el.querySelectorAll('[data-ofc-to]').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
        paintHints();
      });
      el.querySelector('#ofcNew').onclick=()=>{ fresh=!fresh; buzz(); paintComposer(); };
      el.querySelector('#ofcFreshX').onclick=()=>{ fresh=false; paintComposer(); };
      el.querySelector('#ofcPic').onclick=()=>{ if(pics.length<MAX_PICS) file.click(); };
      file.onchange=()=>{ const f=file.files; if(f&&f.length) addFiles(f); file.value=''; };
      el.querySelector('#ofcPics').onclick=e=>{ const b=e.target.closest('[data-ofc-unpic]'); if(!b) return; pics.splice(Number(b.dataset.ofcUnpic),1); paintPics(); paintComposer(); };
      el.querySelector('#ofcHints').onclick=e=>{ const b=e.target.closest('[data-ofc-hint]'); if(!b) return;
        txt.value=b.dataset.ofcHint; ls(DRAFT_KEY, txt.value); grow(txt); paintComposer();
        try{ txt.focus(); const n=txt.value.length; txt.setSelectionRange(n,n); }catch(_){} };
      txt.addEventListener('input', ()=>{ ls(DRAFT_KEY, txt.value); grow(txt); paintComposer(); });
      txt.addEventListener('keydown', e=>{ if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){ e.preventDefault(); go(); } });
      // вставити знімок екрана з буфера (компʼютер)
      txt.addEventListener('paste', e=>{ const f=[...((e.clipboardData&&e.clipboardData.files)||[])].filter(x=>/^image\//.test(x.type)); if(f.length){ e.preventDefault(); addFiles(f); } });
      el.querySelector('#ofcMic').onclick=mic;
      el.querySelector('#ofcList').onclick=onListClick;
      async function go(){
        const text=txt.value.trim(); if((!text&&!pics.length)||btn.disabled) return;
        if(dict){ dict.stop(); return; }
        btn.disabled=true; btn.classList.add('ofc-sending');
        const ok=await send(text||'Глянь на фото.', to, fresh, pics.slice());
        btn.classList.remove('ofc-sending');
        if(!ok){ paintComposer(); toast('Не вдалося надіслати. Перевір інтернет і спробуй ще раз.'); return; }
        txt.value=''; ls(DRAFT_KEY,''); grow(txt); fresh=false; pics=[]; paintPics(); paintComposer();
        buzz();
        await refresh(); const list=el.querySelector('#ofcList'); list.scrollTop=list.scrollHeight;
      }
      btn.onclick=go;
    }
    // голос: та сама диктовка, що в чаті Спарка — капсула над рядком вводу, текст лягає в поле
    function mic(){
      const el=scr(); if(!el) return;
      if(dict){ dict.stop(); return; }
      if(!window.Voice||!window.Voice.capsule){ toast('Мікрофон недоступний у цьому середовищі'); return; }
      const txt=el.querySelector('#ofcText'), row=el.querySelector('.ofc-in'), base=txt.value.trim();
      const put=t=>{ txt.value=(base&&t?base+' ':base)+t; grow(txt); };
      const end=()=>{ dict=null; el.classList.remove('ofc-dictating'); ls(DRAFT_KEY, txt.value); paintComposer(); };
      el.classList.add('ofc-dictating'); buzz();
      dict=window.Voice.capsule({ mount:row.parentElement, before:row, live:true, onText:put,
        onError:m=>toast(m),
        onCancel:()=>{ txt.value=base; grow(txt); end(); },
        onDone:t=>{ if(t) put(t); end(); try{ txt.focus({preventScroll:true}); const n=txt.value.length; txt.setSelectionRange(n,n); }catch(_){} } });
      if(!dict){ el.classList.remove('ofc-dictating'); return; }
      paintComposer();
    }
    async function onListClick(e){
      const c=e.target.closest('[data-ofc-copy]'), r=e.target.closest('[data-ofc-retry]'), x=e.target.closest('[data-ofc-cancel]');
      const sp=e.target.closest('[data-ofc-ship]'), rb=e.target.closest('[data-ofc-rollback]');
      // «Викласти» / «Відкотити» — дія назовні (сайт для всіх), тому ще одне явне «так»
      if(sp&&!sp.disabled){
        if(!confirm('Викласти зміни на сайт?\n\nОфіс прожене всі перевірки й опублікує нову версію. Її одразу отримають усі, хто відкриває Frequency.')) return;
        sp.disabled=true;
        const ok=await send('Викласти на сайт', 'frequency', false, [], {kind:'ship', ref:sp.dataset.ofcShip});
        if(!ok){ sp.disabled=false; toast('Не вдалося надіслати. Перевір інтернет.'); return; }
        buzz('medium'); await refresh(); const list=document.getElementById('ofcList'); if(list) list.scrollTop=list.scrollHeight; return;
      }
      if(rb&&!rb.disabled){
        if(!confirm('Повернути сайт до попередньої версії?\n\nКод у main лишиться новим: наступне «Викласти» знову покладе ці зміни.')) return;
        rb.disabled=true;
        const ok=await send('Відкотити сайт', 'frequency', false, [], {kind:'rollback', tag:rb.dataset.ofcRollback});
        if(!ok){ rb.disabled=false; toast('Не вдалося надіслати. Перевір інтернет.'); return; }
        buzz('medium'); await refresh(); const list=document.getElementById('ofcList'); if(list) list.scrollTop=list.scrollHeight; return;
      }
      if(c){ const d=last.done[c.dataset.ofcCopy]; if(!d) return;
        try{ await navigator.clipboard.writeText(String(d.text||'')); buzz(); toast('Відповідь скопійовано'); }catch(_){ toast('Не вдалося скопіювати'); } }
      if(r){ const it=last.inbox.find(i=>i.id===r.dataset.ofcRetry); if(!it||r.disabled) return;
        r.disabled=true;
        const ok=await send(it.text, it.to, false, []);
        if(!ok){ r.disabled=false; toast('Не вдалося надіслати. Перевір інтернет.'); return; }
        buzz(); await refresh(); const list=document.getElementById('ofcList'); if(list) list.scrollTop=list.scrollHeight; }
      if(x){ const it=last.inbox.find(i=>i.id===x.dataset.ofcCancel); if(!it||x.disabled) return;
        x.disabled=true;
        const ok=await changeInbox(items=>items.filter(i=>i.id!==it.id));
        if(!ok){ x.disabled=false; toast('Не вдалося скасувати. Перевір інтернет.'); return; }
        if(it.pics) await dropPics(it.id, it.pics);
        sentThumbs.delete(it.id); buzz(); await refresh(); }
    }
    async function refresh(){
      const el=scr(); if(busy||!el||!el.dataset.built) return; busy=true;
      try{
        if(!(window.sbRestInfo&&window.sbRestInfo())){ setStatus('Увійди в акаунт, щоб писати офісу.','off'); return; }
        const [a,b]=await Promise.all([read(IN), read(DONE)]);
        if(!a||!b){ setStatus('Хмара не відповідає. Перевір інтернет.','off'); return; }
        render(el, inboxList(a.row), doneMap(b.row), b.row);
      }finally{ busy=false; }
    }
    function loop(){
      clearTimeout(timer); timer=null;
      if(!active()){ if(dict){ dict.cancel(); } peek(); return; }      // пішли з екрана — перестаємо часто питати хмару
      if(document.visibilityState==='visible') refresh();
      timer=setTimeout(loop, POLL_MS);
    }
    function goOffice(){
      if(!on()||typeof window.__show!=='function') return;
      buzz();
      window.__show('scr-office');
      build(); setDot(false);
      refresh().then(()=>{ const list=document.getElementById('ofcList'); if(list) list.scrollTop=list.scrollHeight; });
      clearTimeout(timer); timer=setTimeout(loop, POLL_MS);
    }
    document.addEventListener('visibilitychange', ()=>{
      if(document.visibilityState!=='visible') return;
      if(active()){ if(!timer) loop(); } else peek();
    });

    /* пункти «Офіс» у нижній і бічній панелях — лише власнику. upDevOn рахує хеш пошти асинхронно:
       перший виклик часто каже «ні», тому перепитуємо кілька разів і після кожного синку (вхід, вихід) */
    let peeked=false;
    function reveal(){
      const ok=on();
      const nav=document.getElementById('navOffice'), side=document.querySelector('.dsb-i[data-dnav="office"]');
      if(nav){ nav.hidden=!ok; nav.onclick=goOffice; }
      if(side){ side.hidden=!ok; side.onclick=goOffice; }
      if(!ok&&active()&&typeof goHome==='function') goHome();   // вийшов з акаунта, стоячи на екрані «Офіс»
      if(ok&&!peeked){ peeked=true; setTimeout(peek, 2500); }    // раз після старту: чи не прийшла відповідь, поки застосунок був закритий
      return ok;
    }
    reveal();
    [400,1500,4000].forEach(ms=>setTimeout(reveal, ms));
    document.addEventListener('flowsync', ()=>{ reveal(); setTimeout(reveal, 400); });
    window.goOffice=goOffice;
  })();
