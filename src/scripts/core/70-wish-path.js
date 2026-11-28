  /* ════════ Шлях мрії: шаблони і шторка поля (В1+, 28.11.2026) ════════
     Картка мрії (06-wishes.js, wishPathHTML) показує 4 кроки: Сенс → Результат → Перешкода → План.
     Тап по кроку відкриває шторку: питання, поле «своїми словами» і шаблони під ним.
     Шаблон спершу розгортається почитати («Чому так буває», «Як звучить»), і лише «Взяти в поле»
     кладе текст у поле — далі його можна дописати. Пишемо в мрію тільки по «Готово» (wishPathSet).
     Перешкода з шаблону запамʼятовує свій ключ (w.woop.obsK) — тоді на кроці «План» видно плани саме під неї. */

  // ── шаблони: [uk, en] ──
  const WP_WHY=[
    {t:['Свобода','Freedom'], x:['Свобода обирати, де жити й працювати','Freedom to choose where to live and work']},
    {t:['Спокій за близьких','Peace for my people'], x:['Спокій за близьких — знати, що їм добре','Peace of mind that my loved ones are okay']},
    {t:['Довести собі','Prove it to myself'], x:['Довести собі, що можу','Prove to myself that I can']},
    {t:['Час із рідними','Time with loved ones'], x:['Більше часу з людьми, яких люблю','More time with the people I love']},
    {t:['Здоровʼя','Health'], x:['Здоровʼя й сили на роки вперед','Health and energy for years ahead']},
    {t:['Творити','Create'], x:['Творити й ділитися тим, що вмію','Create and share what I can do']},
    {t:['Безпека','Security'], x:['Подушка безпеки — і спокійний сон','A safety cushion — and calm sleep']}
  ];
  const WP_RES=[
    {t:['Без тривоги','No anxiety'], x:['Прокидаюсь без тривоги про гроші','I wake up without money anxiety']},
    {t:['Гордість','Pride'], x:['Відчуваю гордість, коли розповідаю про це','I feel proud when I talk about it']},
    {t:['Час на себе','Time for me'], x:['Маю час і сили на себе','I have time and energy for myself']},
    {t:['Легкість','Lightness'], x:['Легкість у тілі й ясна голова','A light body and a clear head']},
    {t:['Близькі поруч','My people near'], x:['Близькі поруч, і їм добре','My people are close, and they are well']}
  ];
  const WP_OBS=[
    {k:'tired', t:['Втома ввечері','Evening tiredness'], sub:['«нема сил — потім»','“no energy — later”'],
      why:['Сила волі витрачається за день. Ввечері мозок обирає найлегше — це не лінь, а механіка.','Willpower gets used up during the day. In the evening the brain picks the easiest option — not laziness, just mechanics.'],
      x:['Ввечері нема сил, і я обираю легке замість важливого','In the evening I have no energy and pick the easy thing over the important one'],
      plans:[['Якщо о 20:00 нема сил — то роблю лише 5 хвилин','If I have no energy at 8 pm — then I do just 5 minutes'],
             ['Якщо втома — то спершу душ, потім вирішую','If I am tired — then shower first, decide after']]},
    {k:'phone', t:['Телефон і стрічка','Phone and feeds'], sub:['«ще хвилинку погортаю»','“just one more minute”'],
      why:['Стрічка дає швидку нагороду, мрія — повільну. Коли телефон під рукою, швидка перемагає майже завжди.','Feeds give a fast reward, a dream a slow one. With the phone at hand, the fast one almost always wins.'],
      x:['Рука сама тягнеться до телефону, і час зникає','My hand reaches for the phone and time disappears'],
      plans:[['Якщо сідаю працювати — то телефон іде в іншу кімнату на 25 хв','If I sit down to work — then the phone goes to another room for 25 min'],
             ['Якщо відкрито стрічку без мети — то закриваю і роблю один крок до мрії','If I open a feed with no purpose — then I close it and take one step toward the dream'],
             ['Якщо 22:00 — то телефон на зарядку поза спальнею','If it is 10 pm — then the phone charges outside the bedroom']]},
    {k:'later', t:['«Потім»','“Later”'], sub:['крок здається завеликим','the step feels too big'],
      why:['Великий крок лякає, і мозок відкладає його, щоб не відчувати дискомфорт.','A big step feels scary, so the brain postpones it to avoid discomfort.'],
      x:['Відкладаю на потім, бо крок здається завеликим','I put it off because the step feels too big'],
      plans:[['Якщо думаю «потім» — то починаю з 2 хвилин прямо зараз','If I think “later” — then I start with 2 minutes right now'],
             ['Якщо крок великий — то ділю його на найменший перший рух','If the step is big — then I cut it down to the smallest first move']]},
    {k:'fear', t:['Страх оцінки','Fear of judgement'], sub:['«а що скажуть»','“what will they say”'],
      why:['Показати незавершене — ризик почути критику. Простіше не показувати зовсім.','Showing unfinished work risks criticism. It feels easier not to show it at all.'],
      x:['Боюсь, що скажуть інші, і не показую свою роботу','I fear what others will say, so I do not show my work'],
      plans:[['Якщо страшно показати — то показую одній людині, якій довіряю','If I am scared to show it — then I show it to one person I trust']]},
    {k:'money', t:['Імпульсивні витрати','Impulse spending'], sub:['купую, коли сумно','buying when sad'],
      why:['Покупка радує одразу, заощадження — колись. Утома й смуток підсилюють тягу.','A purchase pleases now, savings someday. Tiredness and sadness make the pull stronger.'],
      x:['Купую не за списком, коли сумно чи втомлено','I buy things off my list when I am sad or tired'],
      plans:[['Якщо хочеться купити не за списком — то чекаю 24 години','If I want to buy something off my list — then I wait 24 hours'],
             ['Якщо тягне до доставки — то готую просте і кидаю суму в скарбничку мрії','If I crave delivery — then I cook something simple and put the money in the dream jar']]},
    {k:'perfect', t:['Перфекціонізм','Perfectionism'], sub:['«ще не ідеально»','“not perfect yet”'],
      why:['Ідеал недосяжний, тож робота ніколи не «готова» — і не виходить у світ.','Perfect is unreachable, so the work is never “ready” — and never goes out.'],
      x:['Не віддаю роботу, доки вона не ідеальна','I do not let work go until it is perfect'],
      plans:[['Якщо не ідеально — то віддаю на 80% і покращую потім','If it is not perfect — then I ship at 80% and improve later']]},
    {k:'doubt', t:['«У мене не вийде»','“I can’t do it”'], sub:['сумнів у собі','self-doubt'],
      why:['Мозок памʼятає невдачі яскравіше за успіхи, тому сумнів здається правдою.','The brain remembers failures more vividly than wins, so doubt feels true.'],
      x:['Думаю, що в мене не вийде, і не починаю','I think I will fail, so I do not start'],
      plans:[['Якщо думаю «не вийде» — то згадую один доказ з минулого тижня','If I think “it won’t work” — then I recall one proof from last week']]}
  ];
  const WP_PLAN_GEN=[
    ['Якщо пропущено день — то завтра роблю найменшу версію, але роблю','If I miss a day — then tomorrow I do the smallest version, but I do it'],
    ['Якщо сумнів — то роблю 2 хвилини і дивлюсь, як піде','If I doubt — then I do 2 minutes and see how it goes']
  ];
  const WP_Q={
    why:{q:['Навіщо тобі ця мрія?','Why do you want this dream?'],
         d:['Сенс — паливо на важкі дні. Пиши не про річ, а про те, що вона змінить у житті.','Meaning is fuel for hard days. Write not about the thing, but about what it changes in your life.']},
    res:{q:['Як це відчувається, коли вже здійснилось?','How does it feel once it has come true?'],
         d:['Опиши один момент, ніби він уже є: що бачиш, чуєш, відчуваєш.','Describe one moment as if it is already here: what you see, hear, feel.']},
    obs:{q:['Що в тобі самому може завадити?','What in you could get in the way?'],
         d:['Не обставини, а звичка, страх чи втома. Чесна перешкода — половина плану.','Not circumstances — a habit, a fear, tiredness. An honest obstacle is half the plan.']},
    plan:{q:['Якщо перешкода прийде — що ти зробиш?','If the obstacle shows up — what will you do?'],
         d:['«Якщо — то» обирає дію наперед: у важкий момент не треба думати.','“If — then” picks the action in advance: no thinking needed in the hard moment.']}
  };
  const wpEn=()=>(typeof ritEn==='function'&&ritEn());
  const wpL=a=>Array.isArray(a)?(wpEn()?a[1]:a[0]):'';
  function wpObsByKey(k){ return WP_OBS.find(o=>o.k===k)||null; }
  function wishObsName(w){ const k=w&&w.woop&&w.woop.obsK; const o=k?wpObsByKey(k):null; return o?wpL(o.t):''; }

  /* Шаблони кроку → [{i, t (назва), x (текст), why?, sub?, obsK?}] — мовою застосунку.
     План: спершу плани під обрану перешкоду, потім загальні. */
  function wishPathTpl(k,w){
    if(k==='why') return WP_WHY.map((o,i)=>({i, t:wpL(o.t), x:wpL(o.x)}));
    if(k==='res') return WP_RES.map((o,i)=>({i, t:wpL(o.t), x:wpL(o.x)}));
    if(k==='obs') return WP_OBS.map((o,i)=>({i, t:wpL(o.t), x:wpL(o.x), why:wpL(o.why), sub:wpL(o.sub), obsK:o.k}));
    if(k==='plan'){
      const o=wpObsByKey(w&&w.woop&&w.woop.obsK);
      const list=(o?o.plans:[]).concat(WP_PLAN_GEN);
      return list.map((p,i)=>({i, t:wpL(p), x:wpL(p)}));
    }
    return [];
  }

  /* Шторка кроку. opts.open — номер шаблону, який розгорнути одразу (тап по прикладу в картці);
     opts.onSave — перемалювати картку після «Готово». */
  function wishPathSheet(w,k,opts){
    opts=opts||{};
    const f=(typeof WISH_PATH!=='undefined')?WISH_PATH.find(x=>x[0]===k):null; if(!w||!f||!WP_Q[k]) return;
    const en=wpEn(), idx=WISH_PATH.indexOf(f);
    const orig=wishPathVal(w,k), origKey=(k==='obs'&&w.woop&&w.woop.obsK)||'';
    const st={text:orig, open:(typeof opts.open==='number')?opts.open:-1, taken:''};
    const ov=document.createElement('div'); ov.className='asheet wps';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="asheet-in"></div>';
    document.body.appendChild(ov);
    const box=ov.firstChild, close=()=>ov.remove();
    const draw=()=>{
      const tpls=wishPathTpl(k,w), cur=tpls.find(x=>x.i===st.open);
      const obsNm=k==='plan'?wishObsName(w):'';
      const chips=tpls.map(x=>`<button type="button" class="wps-chip ${x.i===st.open?'on':''}" data-wpsopen="${x.i}" aria-expanded="${x.i===st.open}">${esc(x.t)}</button>`).join('');
      const prev=cur?`<div class="wps-prev">
          ${k==='plan'?'':`<b>${esc(cur.t)}</b>`}
          ${cur.why?`<p><b>${en?'Why it happens:':'Чому так буває:'}</b> ${esc(cur.why)}</p>`:''}
          <p>${k==='plan'?'':`<b>${en?'How it sounds:':'Як звучить:'}</b> `}«${esc(cur.x)}»</p>
          <button type="button" class="wps-take" data-wpstake="1">${en?'Put in the field — and edit':'Взяти в поле — і дописати'}</button></div>`:'';
      box.innerHTML=`<div class="asheet-grip"></div>
        <div class="wps-step" style="--wpc:${f[5]}">${en?'Step':'Крок'} ${idx+1}/${WISH_PATH.length} · ${esc(en?f[2]:f[1])}</div>
        <div class="asheet-title wps-q">${esc(wpL(WP_Q[k].q))}</div>
        <div class="asheet-sub wps-d">${esc(wpL(WP_Q[k].d))}</div>
        <label class="wps-lbl" for="wpsTa">${en?'In your own words':'Своїми словами'}</label>
        <textarea class="wps-ta" id="wpsTa" rows="3" maxlength="${k==='why'?500:300}" placeholder="${esc(en?f[4]:f[3])}">${esc(st.text)}</textarea>
        <div class="wps-h"><span>${k==='plan'&&obsNm?(en?'Plans for «':'Плани під «')+esc(obsNm)+'»':(en?'Or pick a template':'Або обери шаблон')}</span>
          ${k==='obs'&&typeof wishObsLibrary==='function'?`<button type="button" class="wps-lib" data-wpslib="1">${en?'Whole library':'Уся бібліотека'}</button>`:''}</div>
        <div class="wps-chips">${chips}</div>
        ${prev}
        <button type="button" class="red-ok" data-wpsok="1">${en?'Done':'Готово'}</button>
        <button type="button" class="asheet-cancel">${en?'Cancel':'Скасувати'}</button>`;
      const ta=box.querySelector('#wpsTa'); ta.oninput=()=>{ st.text=ta.value; };
      box.querySelector('.asheet-cancel').onclick=close;
      box.querySelectorAll('[data-wpsopen]').forEach(b=>b.onclick=()=>{ st.text=ta.value; const i=+b.dataset.wpsopen; st.open=st.open===i?-1:i; draw(); });
      const tk=box.querySelector('[data-wpstake]'); if(tk) tk.onclick=()=>{
        const c=wishPathTpl(k,w).find(x=>x.i===st.open); if(!c) return;
        st.text=c.x; st.taken=c.obsK||''; st.open=-1; draw();
        const t2=box.querySelector('#wpsTa'); if(t2){ t2.focus(); try{ t2.setSelectionRange(t2.value.length,t2.value.length); }catch(_){} } };
      const lb=box.querySelector('[data-wpslib]'); if(lb) lb.onclick=()=>{ close(); wishObsLibrary(w,{onSave:opts.onSave}); };
      box.querySelector('[data-wpsok]').onclick=()=>{
        const v=String(ta.value||'').trim();
        if(v!==orig.trim()||st.taken){
          // ключ перешкоди: узятий шаблон; або старий, якщо текст не чіпали; своє слово — без ключа
          const key=k==='obs'?(st.taken||(v===orig.trim()?origKey:'')):'';
          wishPathSet(w,k,v,key);
        }
        close(); try{ if(typeof opts.onSave==='function') opts.onSave(); }catch(e){ console.error('wishPathSheet',e); }
      };
    };
    draw();
    ov.onclick=e=>{ if(e.target===ov) close(); };
  }
  window.wishPathSheet=wishPathSheet;

  /* ── Бібліотека перешкод (28.11.2026) ──
     Сім типових перешкод: розгорни — прочитай «чому так буває» — візьми готовий план.
     «Взяти» пише перешкоду (з ключем obsK) і план разом. Якщо в мрії вже є своя перешкода
     чи план з іншим текстом — спершу питаємо, бо це заміна написаного людиною. */
  function wishObsLibrary(w,opts){
    opts=opts||{}; if(!w) return;
    const en=wpEn(), st={open:(w.woop&&w.woop.obsK)||''};
    const ov=document.createElement('div'); ov.className='asheet wps wpl';
    ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="asheet-in"></div>';
    document.body.appendChild(ov);
    const box=ov.firstChild, close=()=>ov.remove();
    const done=()=>{ close(); try{ if(typeof opts.onSave==='function') opts.onSave(); }catch(e){ console.error('wishObsLibrary',e); } };
    const take=(o,pi)=>{
      const obsT=wpL(o.x), planT=wpL(o.plans[pi]);
      const put=()=>{ wishPathSet(w,'obs',obsT,o.k); wishPathSet(w,'plan',planT); done(); };
      const curO=wishPathVal(w,'obs').trim(), curP=wishPathVal(w,'plan').trim();
      if((curO&&curO!==obsT)||(curP&&curP!==planT)) confirmSheet({
        title:en?'Replace your obstacle and plan?':'Замінити твою перешкоду і план?',
        sub:en?'What you wrote will be replaced by the template. You can edit it afterwards.':'Написане тобою заміниться шаблоном. Потім його можна дописати.',
        ic:'edit', okLabel:en?'Replace':'Замінити', onOk:put});
      else put();
    };
    const draw=()=>{
      const rows=WP_OBS.map(o=>{ const op=o.k===st.open;
        const plans=op?o.plans.map((p,i)=>`<div class="wpl-plan"><span>${esc(wpL(p))}</span>
            <button type="button" class="wpl-take" data-wpltake="${esc(o.k)}" data-wplp="${i}">${en?'Take':'Взяти'}</button></div>`).join(''):'';
        return `<div class="wpl-item ${op?'open':''}">
          <button type="button" class="wpl-head" data-wplopen="${esc(o.k)}" aria-expanded="${op}">
            <span class="wpl-dot" aria-hidden="true"></span>
            <span class="wpl-tx"><b>${esc(wpL(o.t))}</b><small>${esc(wpL(o.sub))}</small></span>
            <span class="wpl-ar" aria-hidden="true">${op?'−':'+'}</span></button>
          ${op?`<div class="wpl-body"><p><b>${en?'Why it happens.':'Чому так буває.'}</b> ${esc(wpL(o.why))}</p>
            <div class="wpl-ph">${en?'Ready “if — then” plans':'Готові плани «якщо — то»'}</div>${plans}</div>`:''}
        </div>`; }).join('');
      box.innerHTML=`<div class="asheet-grip"></div>
        <div class="asheet-title">${en?'Obstacles and plans':'Перешкоди і плани'}</div>
        <div class="asheet-sub">${en?'Read, recognise yourself — take a plan.':'Прочитай, впізнай себе — візьми план.'}</div>
        <div class="wpl-list">${rows}</div>
        <button type="button" class="wpl-own" data-wplown="1">${en?'＋ My obstacle — write my own':'＋ Моя перешкода — написати своє'}</button>
        <button type="button" class="asheet-cancel">${en?'Close':'Закрити'}</button>`;
      box.querySelector('.asheet-cancel').onclick=close;
      box.querySelectorAll('[data-wplopen]').forEach(b=>b.onclick=()=>{ const k=b.dataset.wplopen; st.open=st.open===k?'':k; draw(); });
      box.querySelectorAll('[data-wpltake]').forEach(b=>b.onclick=()=>{ const o=wpObsByKey(b.dataset.wpltake); if(o) take(o,+b.dataset.wplp); });
      box.querySelector('[data-wplown]').onclick=()=>{ close(); wishPathSheet(w,'obs',{onSave:opts.onSave}); };
    };
    draw();
    ov.onclick=e=>{ if(e.target===ov) close(); };
  }
  window.wishObsLibrary=wishObsLibrary;
