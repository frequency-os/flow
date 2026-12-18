  /* ════════ Чат «Офіс» (84-office-chat.js, 18.12.2026 — варіант A, рішення Ярослава) ════════
     Головна вкладка: пункт «Офіс» у нижній панелі (телефон) і в бічній (компʼютер), екран #scr-office.
     Лише для власника (upDevOn; у збірці для App Store вирізано разом із ним): доручення
     Claude Code на Mac Ярослава. Пишеш тут → рядок хмари office_inbox → офіс на Mac
     (репозиторій «Офіс AI», office-frequency.mjs) раз на 15 с забирає нове, Claude робить
     у папці офісу або в коді Frequency → відповідь у рядку office_done → показуємо тут.

     Хто що пише (два записувачі — два різні рядки, як mcp_inbox / mcp_done у 77-mcp-inbox.js):
       office_inbox — ЛИШЕ цей файл, напряму в хмару і з умовою «якщо ніхто не змінив»
                      (телефон і Mac-застосунок не затирають повідомлень один одного);
       office_done  — ЛИШЕ офіс на Mac; тут тільки читаємо.
     Обидва ключі службові (isSvc у 02-storage.js): не в бекап і не з бекапу.
     Нічого в даних Frequency (папки, цілі, щоденник) цей файл не змінює. */
  (function(){
    const IN='office_inbox', DONE='office_done';
    const KEEP=30;                 // скільки повідомлень тримати в office_inbox
    const POLL_MS=4000;            // як часто перечитувати відповіді, поки чат відкритий
    const ALIVE_MS=10*60*1000;     // Mac відзначається раз на 5 хв — довша тиша = не на звʼязку
    const TO={office:'Офіс AI', frequency:'Код Frequency'};
    const ID_RE=/^[A-Za-z0-9_-]{1,40}$/;
    let to='office';

    const h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const own=(o,k)=>!!o&&typeof o==='object'&&Object.prototype.hasOwnProperty.call(o,k);
    function on(){ try{ return !!(window.upDevOn&&window.upDevOn()); }catch(_){ return false; } }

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
    const where=key=>{ const info=window.sbRestInfo&&window.sbRestInfo(); return info?'?user_id=eq.'+encodeURIComponent(info.uid)+'&key=eq.'+key:''; };
    async function read(key){
      const q=where(key); if(!q) return null;
      const r=await rest('GET', q+'&select=value,updated_at&limit=1');
      return r&&r.ok?{row:r.rows[0]||null}:null;      // null — хмара не відповіла (≠ «рядка нема»)
    }
    function inboxList(row){
      const src=row&&row.value&&Array.isArray(row.value.items)?row.value.items:[];
      return src.filter(it=>it&&ID_RE.test(String(it.id))&&typeof it.text==='string'&&own(TO,it.to)&&Number.isFinite(it.at));
    }
    function doneMap(row){
      const src=row&&row.value&&row.value.items&&typeof row.value.items==='object'&&!Array.isArray(row.value.items)?row.value.items:null;
      const m=Object.create(null);
      if(src) Object.keys(src).forEach(k=>{ if(ID_RE.test(k)&&src[k]&&typeof src[k]==='object') m[k]=src[k]; });
      return m;
    }
    // дописати повідомлення з умовою, до 4 спроб: true | false
    async function send(text, fresh){
      const info=window.sbRestInfo&&window.sbRestInfo(); if(!info) return false;
      const item={id:'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), text, to, at:Date.now()};
      if(fresh) item.fresh=true;
      for(let i=0;i<4;i++){
        const d=await read(IN); if(!d) return false;
        const value={v:1, items:inboxList(d.row).concat([item]).slice(-KEEP)}, now=new Date().toISOString();
        const r=d.row
          ? await rest('PATCH', where(IN)+'&updated_at=eq.'+encodeURIComponent(d.row.updated_at), {value, updated_at:now})
          : await rest('POST', '', {user_id:info.uid, key:IN, value, updated_at:now});
        if(!r) return false;
        if(r.ok&&r.rows.length===1) return true;
        if(!r.ok&&r.status!==409) return false;       // 409 / 0 рядків — хтось записав між читанням і записом: читаємо знову
      }
      return false;
    }

    /* ── вигляд ── */
    function when(ms){
      const d=new Date(ms); if(isNaN(d)) return '';
      const t=d.toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'});
      return d.toDateString()===new Date().toDateString()?t:d.toLocaleDateString('uk-UA',{day:'2-digit',month:'2-digit'})+' '+t;
    }
    function statusText(doneRow){
      const mac=doneRow&&doneRow.value&&doneRow.value.mac;
      if(!mac||!Number.isFinite(mac.at)) return {t:'Mac ще не підключено. На Mac відкрий 127.0.0.1:4180/frequency-link і увійди. Повідомлення почекають у хмарі.', cls:'off'};
      if(Date.now()-mac.at>ALIVE_MS) return {t:'Mac не на звʼязку з '+when(mac.at)+'. Повідомлення почекають, доки він прокинеться.', cls:'off'};
      if(!mac.wake) return {t:'Mac на звʼязку, але Будильник вимкнено. Повідомлення почекають.', cls:'off'};
      return {t:'Mac на звʼязку', cls:'ok'};
    }
    function render(ov, inbox, done, doneRow){
      const st=statusText(doneRow);
      const sEl=ov.querySelector('#ofcStatus'); sEl.textContent=st.t; sEl.className='ofc-status '+st.cls;
      const list=ov.querySelector('#ofcList');
      const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<60;
      if(!inbox.length){ list.innerHTML='<p class="ofc-empty">Напиши, що зробити: правку в коді Frequency чи задачу для офісу. Claude на Mac візьме її сам і відповість тут.</p>'; return; }
      list.innerHTML=inbox.map(it=>{
        const d=done[it.id];
        const ans=!d?'<div class="ofc-msg ofc-ai ofc-wait">Чекає на Mac…</div>'
          :d.st==='taken'?'<div class="ofc-msg ofc-ai ofc-wait">Claude працює…</div>'
          :`<div class="ofc-msg ofc-ai${d.st==='error'?' ofc-err':''}" data-i18n-skip="1">${h(d.text)}<small>${h(when(d.at))}</small></div>`;
        return `<div class="ofc-msg ofc-me" data-i18n-skip="1">${h(it.text)}<small>${h(TO[it.to])} · ${h(when(it.at))}${it.fresh?' · нова розмова':''}</small></div>${ans}`;
      }).join('');
      if(nearBottom) list.scrollTop=list.scrollHeight;
    }

    /* ── екран «Офіс» (головна вкладка з 18.12.2026: нижня панель на телефоні, бічна на компʼютері) ── */
    let timer=null, busy=false;
    const scr=()=>document.getElementById('scr-office');
    const active=()=>{ const el=scr(); return !!(el&&el.classList.contains('active')); };
    function setStatus(t, cls){ const s=document.getElementById('ofcStatus'); if(s){ s.textContent=t; s.className='ofc-status '+cls; } }
    function build(){
      const el=scr(); if(!el||el.dataset.built) return;
      el.dataset.built='1';
      el.innerHTML=`<div class="ofc-head"><h1>Офіс</h1><p class="ofc-status" id="ofcStatus" role="status">Звіряюсь із хмарою…</p></div>
        <div class="ofc-to" role="group" aria-label="Куди надіслати">
          ${Object.keys(TO).map(k=>`<button type="button" data-ofc-to="${k}" aria-pressed="${k===to}">${TO[k]}</button>`).join('')}
        </div>
        <div class="ofc-list" id="ofcList" aria-live="polite"></div>
        <label class="ofc-fresh"><input type="checkbox" id="ofcFresh"> Нова розмова (Claude не памʼятає попереднього)</label>
        <div class="ofc-in">
          <textarea id="ofcText" rows="2" maxlength="4000" placeholder="Що зробити?" aria-label="Повідомлення офісу"></textarea>
          <button type="button" id="ofcSend" aria-label="Надіслати"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
        </div>`;
      const txt=el.querySelector('#ofcText'), btn=el.querySelector('#ofcSend'), fresh=el.querySelector('#ofcFresh');
      el.querySelectorAll('[data-ofc-to]').forEach(b=>b.onclick=()=>{
        to=b.dataset.ofcTo;
        el.querySelectorAll('[data-ofc-to]').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
      });
      async function go(){
        const text=txt.value.trim(); if(!text||btn.disabled) return;
        btn.disabled=true;
        const ok=await send(text, fresh.checked);
        btn.disabled=false;
        if(!ok){ try{ (window.__flowToast||alert)('Не вдалося надіслати. Перевір інтернет і спробуй ще раз.'); }catch(_){} return; }
        txt.value=''; fresh.checked=false;
        try{ window.platform.haptic('light'); }catch(_){}
        await refresh(); const list=el.querySelector('#ofcList'); list.scrollTop=list.scrollHeight;
      }
      btn.onclick=go;
      txt.addEventListener('keydown', e=>{ if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){ e.preventDefault(); go(); } });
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
      if(!active()) return;                              // пішли з екрана — перестаємо питати хмару
      if(document.visibilityState==='visible') refresh();
      timer=setTimeout(loop, POLL_MS);
    }
    function goOffice(){
      if(!on()||typeof window.__show!=='function') return;
      try{ window.platform.haptic('light'); }catch(_){}
      window.__show('scr-office');
      build();
      refresh().then(()=>{ const list=document.getElementById('ofcList'); if(list) list.scrollTop=list.scrollHeight; });
      clearTimeout(timer); timer=setTimeout(loop, POLL_MS);
    }
    document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible'&&active()&&!timer) loop(); });

    /* пункти «Офіс» у нижній і бічній панелях — лише власнику. upDevOn рахує хеш пошти асинхронно:
       перший виклик часто каже «ні», тому перепитуємо кілька разів і після кожного синку (вхід, вихід) */
    function reveal(){
      const ok=on();
      const nav=document.getElementById('navOffice'), side=document.querySelector('.dsb-i[data-dnav="office"]');
      if(nav){ nav.hidden=!ok; nav.onclick=goOffice; }
      if(side){ side.hidden=!ok; side.onclick=goOffice; }
      if(!ok&&active()&&typeof goHome==='function') goHome();   // вийшов з акаунта, стоячи на екрані «Офіс»
      return ok;
    }
    reveal();
    [400,1500,4000].forEach(ms=>setTimeout(reveal, ms));
    document.addEventListener('flowsync', ()=>{ reveal(); setTimeout(reveal, 400); });
    window.goOffice=goOffice;
  })();
