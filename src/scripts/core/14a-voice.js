  /* ═══════════ Голос: одна диктовка на весь застосунок (14a-voice.js, 09.12.2026) ═══════════
     Рішення Ярослава 09.12 (варіант А): живий текст дає розпізнавач самого телефона —
     у Safari це диктовка Apple (webkitSpeechRecognition, uk-UA / en-US). Слова видно, поки
     людина говорить; кінець — кнопка ✓, а НЕ «1,7 с тиші», як у старому острівці.
     Якщо паралельно вдалось записати аудіо — після ✓ Whisper (воркер /transcribe) тихо
     уточнює текст; не вдалось чи Whisper мовчить — лишається текст Safari.
     Запасний шлях (Mac-застосунок на Electron, де розпізнавач Chromium без ключа Google
     не працює; старі браузери; помилка розпізнавача): запис → ✓ → Whisper.
     Модуль нічого не пише в сховище — лише повертає текст тому, хто покликав.
     Перший користувач — поле чату Спарка (15-flow-spot.js, aiMicToggle).

     Voice.dictate({onText, onState, onDone, onError}) → {stop(), cancel()}
       onText(text)   — живий текст (уся фраза від початку запису), кожне оновлення;
       onState(s)     — 'listen' | 'refine' | 'idle';
       onDone(text)   — остаточний текст (може бути порожній);
       onError(msg)   — зрозуміле людині пояснення. */

  (function(){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const IS_DESKTOP = !!window.flowDesktop || /Electron/i.test(navigator.userAgent || '');
    const LIVE_OK = !!SR && !IS_DESKTOP;
    // чи дозволяє пристрій писати аудіо паралельно з розпізнаванням: '0' — ні (запамʼятали з минулого разу)
    const PAR_KEY = 'voice_par';

    function vLang(){ try{ return (window.flowLang && window.flowLang()) === 'en' ? 'en' : 'uk'; }catch(_){ return 'uk'; } }
    function vLS(k, v){ try{ if(v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); }catch(_){ return ''; } }
    function denyMsg(){ try{ return typeof micDenyMsg === 'function' ? micDenyMsg() : '🎙 Немає доступу до мікрофона'; }catch(_){ return '🎙 Немає доступу до мікрофона'; } }

    let cur = null;   // одна диктовка за раз

    function dictate(o){
      o = o || {};
      if(cur) cur.cancel();
      const S = {
        live: LIVE_OK && o.live !== false && !o.noAI,
        noAI: !!o.noAI,   // лише записати звук: AI для цього розділу вимкнено (Щоденник, рецензія 09.12)
        text: '',            // підтверджені шматки фраз (Safari після паузи починає нову)
        interim: '',
        rec: null, stream: null, mrec: null, chunks: [], mime: '',
        stopping: false, done: false, restarts: 0
      };
      const emit = (fn, ...a) => { try{ if(typeof o[fn] === 'function') o[fn](...a); }catch(err){ console.error('voice '+fn, err); } };
      const full = () => (S.text + (S.interim ? (S.text ? ' ' : '') + S.interim : '')).replace(/\s+/g, ' ').trim();

      function releaseMic(){
        try{ if(S.stream) S.stream.getTracks().forEach(t => t.stop()); }catch(_){}
        S.stream = null;
      }
      function wakeResume(){ try{ if(window.__fdWake) window.__fdWake.resume(); }catch(_){} }
      function finish(text, blob){
        if(S.done) return; S.done = true;
        releaseMic(); if(cur === api) cur = null;
        emit('onState', 'idle'); emit('onDone', String(text || '').trim(), blob || null);   // blob — записаний звук, якщо був (для «Зберегти й голос» у Щоденнику)
        wakeResume();
      }

      /* ── аудіо для Whisper (у живому режимі — лише якщо пристрій дозволяє) ── */
      async function startRecorder(){
        if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') return false;
        S.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        S.mime = MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4'
          : (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '');
        S.mrec = new MediaRecorder(S.stream, S.mime ? { mimeType: S.mime } : undefined);
        S.mrec.ondataavailable = e => { if(e.data && e.data.size) S.chunks.push(e.data); };
        S.mrec.start();
        return true;
      }
      function stopRecorder(){
        return new Promise(res => {
          const m = S.mrec; S.mrec = null;
          if(!m || m.state === 'inactive'){ res(null); return; }
          m.onstop = () => res(new Blob(S.chunks, { type: m.mimeType || S.mime || 'audio/mp4' }));
          try{ m.stop(); }catch(_){ res(null); }
        });
      }
      async function whisper(blob, quiet){
        if(!blob || blob.size < 1200 || typeof window.__flowTranscribe !== 'function') return '';
        // тихе уточнення не відкриває шторку згоди: нема згоди на AI — лишається текст розпізнавача телефона
        if(quiet && typeof window.aiAllowed === 'function' && !window.aiAllowed()) return '';
        try{ return String(await window.__flowTranscribe(blob, { quiet, lang: vLang() }) || '').trim(); }catch(_){ return ''; }
      }

      /* ── живий розпізнавач Safari ── */
      function startLive(){
        if(S.done) return;   // скасували, поки iOS питав дозвіл на мікрофон
        const r = new SR();
        S.rec = r;
        r.lang = vLang() === 'en' ? 'en-US' : 'uk-UA';
        r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
        r.onresult = e => {
          let fin = '', inter = '';
          for(let i = e.resultIndex; i < e.results.length; i++){
            const t = e.results[i][0] ? e.results[i][0].transcript : '';
            if(e.results[i].isFinal) fin += t; else inter += t;
          }
          if(fin) S.text = (S.text + ' ' + fin).trim();
          S.interim = inter.trim();
          emit('onText', full());
        };
        r.onerror = e => {
          const er = e && e.error;
          if(er === 'no-speech' || er === 'aborted') return;   // тиша — не помилка: чекаємо ✓
          if(er === 'not-allowed'){ S.stopping = true; emit('onError', denyMsg()); cancel(); return; }
          // мікрофон зайнятий паралельним записом — більше не пробуємо писати разом
          if(er === 'audio-capture' && S.mrec){ vLS(PAR_KEY, '0'); stopRecorder(); releaseMic(); return; }
          // розпізнавач недоступний (мережа, сервіс) і ще нічого не почули → запасний шлях
          if(!full() && !S.stopping){ S.live = false; try{ r.onend = null; r.abort(); }catch(_){}
            if(S.mrec) emit('onState', 'listen');   // паралельний запис уже йде — він і стане запасним
            else startFallback().catch(() => { emit('onError', denyMsg()); cancel(); }); }
        };
        r.onend = () => {
          if(S.done || !S.live) return;
          if(S.stopping){ afterLiveStop(); return; }
          // Safari сам закінчує після паузи — продовжуємо слухати, доки людина не натисне ✓
          if(S.interim){ S.text = (S.text + ' ' + S.interim).trim(); S.interim = ''; }
          if(++S.restarts > 60){ stop(); return; }
          try{ r.start(); }catch(_){ setTimeout(() => { try{ if(!S.done && !S.stopping) r.start(); }catch(_){} }, 250); }
        };
        r.start();
      }
      async function afterLiveStop(){
        if(S.after) return; S.after = true;
        if(S.interim){ S.text = (S.text + ' ' + S.interim).trim(); S.interim = ''; }
        const live = full();
        const blob = await stopRecorder(); releaseMic();
        if(!blob){ finish(live); return; }
        emit('onState', 'refine');
        const w = await whisper(blob, true);
        finish(w || live, blob);
      }

      /* ── запасний шлях: лише запис, текст після ✓ ── */
      async function startFallback(){
        if(!(await startRecorder())) throw new Error('no recorder');
        if(S.done){ abandon(); return; }   // скасували, поки iOS питав дозвіл
        emit('onState', 'listen');
      }

      // запис, що встиг стартувати вже після скасування — гасимо і відпускаємо мікрофон
      function abandon(){
        try{ if(S.mrec && S.mrec.state !== 'inactive') S.mrec.stop(); }catch(_){}
        S.mrec = null; releaseMic();
      }
      function stop(){
        if(S.done || S.stopping) return;
        S.stopping = true;
        if(S.live && S.rec){
          try{ S.rec.stop(); }catch(_){ afterLiveStop(); return; }
          setTimeout(() => { if(!S.done) afterLiveStop(); }, 1500);   // Safari інколи не кличе onend — не зависаємо
          return;
        }
        (async () => {
          const blob = await stopRecorder(); releaseMic();
          if(!blob || blob.size < 1200){ emit('onError', '🎙 Занадто коротко — спробуй ще'); finish(''); return; }
          if(S.noAI){ finish('', blob); return; }   // без AI — лише звук, текст не розпізнаємо
          emit('onState', 'refine');
          const t = await whisper(blob, false);
          if(!t) emit('onError', '🎙 Не розчув — скажи ще раз');
          finish(t, blob);
        })();
      }
      function cancel(){
        if(S.done) return;
        S.stopping = true;
        try{ if(S.rec){ S.rec.onend = null; S.rec.abort(); } }catch(_){}
        try{ if(S.mrec && S.mrec.state !== 'inactive') S.mrec.stop(); }catch(_){}
        S.mrec = null;
        finish('');
      }
      const api = { stop, cancel, get live(){ return S.live; }, get text(){ return full(); } };
      cur = api;

      try{ if(window.__fdWake) window.__fdWake.pause(); }catch(_){}   // «виклик голосом» не слухає разом із диктовкою
      (async () => {
        try{
          if(S.live){
            if(vLS(PAR_KEY) !== '0'){ try{ await startRecorder(); }catch(_){ releaseMic(); S.mrec = null; } }
            if(S.done){ abandon(); return; }   // скасували, поки iOS питав дозвіл на мікрофон — нічого не вмикаємо
            startLive();
            emit('onState', 'listen');
          } else await startFallback();
        }catch(err){
          console.error('voice start', err);
          emit('onError', denyMsg()); cancel();
        }
      })();
      return api;
    }

    // диктовка не пише у фоні: згорнули застосунок — зупиняємо, текст, що вже почули, лишається
    document.addEventListener('visibilitychange', () => { if(document.hidden && cur) cur.stop(); });


    /* ══════ Капсула запису — одна для всіх екранів (09.12.2026, макет V9RuEHuxtar5487iUxZra7, екран 9) ══════
       Темна смужка: червона крапка · таймер · смужки голосу · ✕ · ✓. Екран кладе її, куди треба (o.mount),
       і отримує текст: onText — живий, поки говорять; onDone(text, blob) — після ✓; onCancel — після ✕.
       Смужки — лише знак «я слухаю», а не справжня гучність. Капсула сама прибирається після кінця. */
    function capsule(o){
      o = o || {};
      const T = (uk, en) => vLang() === 'en' ? en : uk;
      const el = document.createElement('div');
      el.className = 'vcap'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', T('Запис голосу', 'Voice recording'));
      const I = d => '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
      el.innerHTML = '<span class="vcap-dot" aria-hidden="true"></span><span class="vcap-tm">0:00</span>'
        + '<span class="vcap-bars" aria-hidden="true">' + '<i></i>'.repeat(12) + '</span>'
        + '<span class="vcap-st" aria-live="polite"></span>'
        + '<button type="button" class="vcap-x" aria-label="' + T('Скасувати запис', 'Cancel recording') + '">' + I('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>'
        + '<button type="button" class="vcap-ok" aria-label="' + T('Готово — зупинити запис', 'Done — stop recording') + '">' + I('<path d="M5 12l5 5 9-10"/>') + '</button>';
      const host = o.mount; if(!host){ return null; }
      if(o.before && o.before.parentNode === host) host.insertBefore(el, o.before); else host.appendChild(el);
      let sec = 0, gone = false;
      const tm = el.querySelector('.vcap-tm'), st = el.querySelector('.vcap-st');
      const tick = setInterval(() => { sec++; tm.textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
        // екран сховали чи прибрали (перейшли деінде) — запис не має тривати за кадром: скасовуємо, мікрофон відпускаємо
        if(!el.isConnected || !el.getClientRects().length){ el.dataset.cancel = '1'; d.cancel(); } }, 1000);
      const drop = () => { if(gone) return; gone = true; clearInterval(tick); el.remove(); };
      const call = (fn, ...a) => { try{ if(typeof o[fn] === 'function') o[fn](...a); }catch(err){ console.error('vcap ' + fn, err); } };
      const d = dictate({
        live: o.live, noAI: o.noAI,
        onText: t => call('onText', t),
        onState: s => { el.dataset.st = s; if(s === 'refine'){ st.textContent = T('Уточнюю…', 'Refining…'); el.querySelector('.vcap-ok').disabled = true; } call('onState', s); },
        onError: m => call('onError', m),
        onDone: (t, blob) => { const cancelled = el.dataset.cancel === '1'; drop(); if(cancelled) call('onCancel'); else call('onDone', t, blob, sec); }
      });
      el.querySelector('.vcap-x').onclick = e => { e.stopPropagation(); el.dataset.cancel = '1'; d.cancel(); };
      el.querySelector('.vcap-ok').onclick = e => { e.stopPropagation(); d.stop(); };
      try{ el.querySelector('.vcap-ok').focus({ preventScroll: true }); }catch(_){}
      return { el, stop: () => d.stop(), cancel: () => { el.dataset.cancel = '1'; d.cancel(); }, get live(){ return d.live; } };
    }

    window.Voice = { dictate, capsule, liveSupported: LIVE_OK, active: () => !!cur };
  })();
