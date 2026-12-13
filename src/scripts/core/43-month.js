  /* ════════ Журнал · Місяць (43-month.js, етап 7, 09.10.2026) ════════
     Вкладка «Місяць» у Журналі: картки місій (рік по кварталах + рівні місяця), гроші місяця
     (дві цілі людини проти факту з Гаманця), календар днів. Тап по картці — сторінка місії
     (Шлях · Папка · Чати). Цілі грошей — goalsData.hero.money['YYYY-MM']={earn,spend}, лише після «Зберегти».
     Новий ключ сховища не потрібен; рендер нічого не пише. */

  const MO_NAMES=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
  const MO_SHORT=['Січ','Лют','Бер','Кві','Тра','Чер','Лип','Сер','Вер','Жов','Лис','Гру'];
  const MO_Q=['I','II','III','IV'];

  function moShift(ym,n){ let y=+ym.slice(0,4), m=+ym.slice(5,7)+n; while(m<1){ m+=12; y--; } while(m>12){ m-=12; y++; } return y+'-'+String(m).padStart(2,'0'); }
  function moDim(ym){ return new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate(); }
  function moQ(ym){ return Math.floor((+ym.slice(5,7)-1)/3); }
  function moTitle(ym){ return MO_NAMES[+ym.slice(5,7)-1]+(ym.slice(0,4)!==ymdLocal().slice(0,4)?' '+ym.slice(0,4):''); }
  function moLate(m,ym){ if(m.done) return false; const td=ymdLocal(); if(m.due) return m.due<td; return ym<td.slice(0,7); }

  /* куди пішли гроші: смужка з 5 найбільших категорій + «з конвертів / з вільних» (12.10.2026) */
  const MO_CAT_COLORS=['#7c93ff','#f6b04f','#5fd49c','#fb923c','#c48cff'];

  // цілі грошей місяця — пишуться лише кнопкою «Зберегти»; порожні поля = ціль не задано
  function moMoneySheet(ym,after){
    const h=jnHero(), g=(h.money&&h.money[ym])||{};
    jnOverlay(`<div class="jn-ed-h"><b>Гроші · ${esc(moTitle(ym).toLowerCase())}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <small class="dy-fm-sub">Скільки хочеш заробити і скільки готовий витратити цього місяця. Факт рахується із записів Гаманця.</small>
      <label class="jn-f"><span>Заробити, ${curSym()}</span><input id="moEarn" type="number" inputmode="numeric" min="0" step="100" value="${+g.earn>0?+g.earn:''}" placeholder="Напр. 30000"></label>
      <label class="jn-f"><span>Витратити не більше, ${curSym()}</span><input id="moSpend" type="number" inputmode="numeric" min="0" step="100" value="${+g.spend>0?+g.spend:''}" placeholder="Напр. 15000"></label>
      <label class="jn-f"><span>🏆 Відкласти на призи, ${curSym()}</span><input id="moSave" type="number" inputmode="numeric" min="0" step="100" value="${+g.save>0?+g.save:''}" placeholder="Напр. 5000"></label>
      <div class="jn-ed-foot"><button class="jn-btn" data-mosave>Зберегти</button></div>`, ov=>{
      ov.querySelector('[data-mosave]').onclick=()=>{
        const e=Math.max(0,Math.round(+ov.querySelector('#moEarn').value||0)), s=Math.max(0,Math.round(+ov.querySelector('#moSpend').value||0)), sv=Math.max(0,Math.round(+ov.querySelector('#moSave').value||0));
        const hh=jnHero(); if(!hh.money||typeof hh.money!=='object'||Array.isArray(hh.money)) hh.money={};   // масив із хмари мовчки загубив би ключ місяця
        if(e||s||sv) hh.money[ym]={earn:e, spend:s, save:sv}; else delete hh.money[ym];
        saveGoals(); ov.remove(); if(typeof after==='function') after();
      };
    });
  }

  /* ── Сторінка місії: шапка в кольорі місії, вкладки Шлях · Папка · Чати ── */
  function moMissionPage(gl,tab){
    const old=document.querySelector('.mo-mp'); if(old) old.remove();
    const ov=document.createElement('div'); ov.className='mo-mp'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    document.body.appendChild(ov);
    const draw=()=>{
      const g=(goalsData.goals||[]).find(x=>String(x.id)===String(gl.id)); if(!g){ ov.remove(); return; }
      const c=safeColor(g.color,'#3ec7b4'), pct=goalPct(g), fk=moOwnFolder(g.folderKey)?g.folderKey:'';
      let chats=[]; try{ if(fk&&window.chatsForFolder) chats=window.chatsForFolder(fk); }catch(_){}
      ov.style.setProperty('--c',c);
      ov.innerHTML=`<div class="mo-mp-in">
        <div class="mo-mp-top"><button data-mpx>‹ Назад</button><button data-mped>Редагувати</button></div>
        <div class="mo-mp-hero"><span class="mo-mp-em">${safeEmoji(g.emoji,'🎯')}</span>
          <small>${jnRole(g)==='main'?'головна місія':'місія'}${g.to?' · мета: '+esc(g.to):''}</small><b>${esc(g.name||'Місія')}</b>
          <span class="mo-mp-p"><span>${pct}%</span><i><u style="width:${pct}%"></u></i><span>${jnPathTxt(g)}${jnNum(g)&&!jnNumIncome(g)?' <button class="mo-mp-num" data-mpnum>＋ оновити</button>':''}</span></span></div>
        <div class="mo-tabs" role="tablist">${[['path','Шлях'],['folder','Папка'],['chats','Чати'+(chats.length?' · '+chats.length:'')]].map(([k,l])=>`<button role="tab" data-mptab="${k}"${tab===k?' class="on" aria-selected="true"':''}>${l}</button>`).join('')}</div>
        <div class="mo-mp-body">${tab==='folder'?moFolderTab(g,fk):tab==='chats'?moChatsTab(g,fk,chats):moPathTab(g)}</div>
      </div>`;
      ov.querySelector('[data-mpx]').onclick=()=>ov.remove();
      ov.querySelector('[data-mped]').onclick=()=>{ ov.remove(); jnEditor(g); };
      { const nb=ov.querySelector('[data-mpnum]'); if(nb) nb.onclick=()=>jnNumSheet(g,draw); }
      ov.querySelectorAll('[data-mptab]').forEach(b=>b.onclick=()=>{ tab=b.dataset.mptab; draw(); });
      ov.querySelectorAll('[data-mpfolder]').forEach(b=>b.onclick=()=>{ ov.remove(); try{ goFolder(fk); }catch(_){} });
      ov.querySelectorAll('[data-mpchat]').forEach(b=>b.onclick=()=>{ ov.remove(); try{ goChat(b.dataset.mpchat,fk?{from:'page',key:fk}:undefined); }catch(_){} });
      moBindMission(ov,g,draw);
      ov.querySelectorAll('[data-mplv]').forEach(b=>b.onclick=()=>{ ov.remove(); jnEditor(g); });
    };
    draw();
  }
  // Шлях: роки рівнів → квартали; поточний квартал розкладено по місяцях
  function moPathTab(g){
    const lv=jnLevels(g), cur=ymdLocal().slice(0,7);
    if(!lv.length) return `<div class="dy-empty"><b>Рівнів ще нема</b><span>Розбий місію на рівні з датами — вони стануть шляхом по кварталах і місяцях.</span></div>
      <button class="mo-set" data-mplv>＋ Додати рівні</button>`;
    const years=[...new Set(lv.map(m=>m.ym.slice(0,4)).concat([cur.slice(0,4)]))].sort();
    let h='<div class="mo-tl">';
    years.forEach(y=>{
      h+=`<div class="mo-y">${y}</div>`;
      [0,1,2,3].forEach(q=>{
        const L=lv.filter(m=>m.ym.slice(0,4)===y&&moQ(m.ym)===q);
        const isCur=y===cur.slice(0,4)&&q===moQ(cur), past=(y+'-'+String(q*3+3).padStart(2,'0'))<cur;
        if(!L.length&&!isCur) return;
        const done=L.length&&L.every(m=>m.done);
        h+=`<div class="mo-tq${done?' done':''}${isCur?' cur':''}"><div class="mo-tq-h"><b>${MO_Q[q]} квартал</b><small>${L.length?L.filter(m=>m.done).length+' з '+L.length:'рівнів нема'}${isCur?' · зараз':past&&!done&&L.length?' · не завершено':''}</small></div>`;
        if(isCur){
          h+='<div class="mo-tm">'+[0,1,2].map(i=>{ const ym=y+'-'+String(q*3+1+i).padStart(2,'0'), ML=L.filter(m=>m.ym===ym);
            return `<div class="mo-tm-r${ym===cur?' now':''}"><span>${MO_SHORT[q*3+i]}</span><span class="mo-lv">${ML.length?ML.map(m=>`<span class="${m.done?'ok':moLate(m,ym)?'late':''}">${m.done?'✓ ':''}${esc(m.t)}</span>`).join(''):'<span class="none">—</span>'}</span></div>`; }).join('')+'</div>';
        } else if(L.length){
          h+=`<div class="mo-lv">${L.map(m=>`<span class="${m.done?'ok':moLate(m,m.ym)?'late':''}">${m.done?'✓ ':''}${esc(m.t)}</span>`).join('')}</div>`;
        }
        h+='</div>';
      });
    });
    return h+`</div><button class="mo-set" data-mplv>＋ Рівень або змінити шлях</button>`;
  }
  /* ── Папка місії (крок Б): звичайна папка Frequency, привʼязана полем g.folderKey.
     Трекер (блок calendar/heatmap), нотатки (type note) і бачення (note з vision:true) лежать у boards[fk].
     Усі записи — лише після натискання людини: saveFolders()/saveBoard()/saveGoals()/chatCreate(). ── */
  // лише власні ключі folders (не __proto__ із зіпсованих даних)
  function moOwnFolder(k){ return !!k&&typeof folders!=='undefined'&&Object.prototype.hasOwnProperty.call(folders,k)&&!!folders[k]; }
  function moBoard(fk){ return Array.isArray(boards[fk])?boards[fk]:[]; }
  // лише календар-трекер: звички з рівнями (heatmap) у привʼязаній папці — чужі, їх тут не чіпаємо
  function moTracker(fk){ return moBoard(fk).find(b=>b&&b.type==='calendar'&&b.marks&&typeof b.marks==='object'&&!Array.isArray(b.marks))||null; }
  function moNotes(fk){ return moBoard(fk).filter(b=>b&&b.type==='note'&&!b.vision&&String(b.text||'').trim()).sort((a,b)=>(+a.at||0)-(+b.at||0)).slice(-3).reverse(); }
  function moVision(fk){ return moBoard(fk).find(b=>b&&b.type==='note'&&b.vision)||null; }
  function moMarked(t,ds){ const v=t.marks[ds]; return t.type==='heatmap'?(+v>0):!!v; }
  /* ритм і вихідні трекера (22.11.2026, крок 2 «Трекера цілі»): поля t.rest=[0..6] (0 = Пн) і t.rhythm={k:'week',n}|{k:'days',n}.
     Нема полів — щодня і без вихідних, як було. Пишуться лише зі шторки віджета (63-widget-sheet.js) після «Готово». */
  // var, а не const: Огляд (16-dashboard.js, кільце на картці) може намалюватись раніше, ніж виконався цей файл
  var MO_DAYS_N=[21,30,66,100];
  function moRest(t){ return Array.isArray(t&&t.rest)?[...new Set(t.rest.map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<=6))].sort():[]; }
  function moIsRest(t,ds){
    if(!Array.isArray(t&&t.rest)) return false;   // у старих трекерів списку нема зовсім — тоді вихідних нема
    const den=(new Date(ds+'T12:00:00').getDay()+6)%7;
    return moRest(t).includes(den);
  }
  function moRhythm(t){
    const r=t&&t.rhythm, n=Math.round(+(r&&r.n)||0);
    if(r&&r.k==='week'&&n>=1&&n<=7) return {k:'week',n};
    if(r&&r.k==='days'&&MO_DAYS_N.includes(n)) return {k:'days',n};
    return {k:'day'};
  }
  // серія: дні поспіль до сьогодні (або до вчора, якщо сьогодні ще не позначено); непозначений вихідний серію не рве і не рахується
  function moStreak(t,mk){
    mk=mk||(ds=>moMarked(t,ds)); let st=0; const d=new Date();
    if(!mk(ymdLocal(d))) d.setDate(d.getDate()-1);
    for(let i=0;i<400;i++){ const ds=ymdLocal(d);
      if(mk(ds)) st++; else if(!moIsRest(t,ds)) break;
      d.setDate(d.getDate()-1); }
    return st;
  }
  /* позначка дня в трекері місії — одна функція для сторінки місії і віджета «Звичка папки» (48-widgets.js).
     Лише з дії людини; майбутні дні не позначаються. Повертає новий стан (true/false) або null, якщо не вийшло. */
  function moToggleMark(fk,ds){
    const t=fk&&moOwnFolder(fk)?moTracker(fk):null; if(!t) return null;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(ds||'')||ds>ymdLocal()) return null;
    const on=!moMarked(t,ds);
    if(on) t.marks[ds]=t.type==='heatmap'?3:true; else delete t.marks[ds];
    saveBoard(); return on;
  }
  // трекер місії (календар) у її папці — створюється лише кнопкою людини і лише якщо його ще нема
  function moAddTracker(fk,g){
    if(!fk||!g||!moOwnFolder(fk)||moTracker(fk)) return false;
    if(!Array.isArray(boards[fk])) boards[fk]=[];
    const t=buildBlock('calendar'); t.title='Трекер · '+String(g.name||'місія').slice(0,30); boards[fk].push(t); saveBoard(); return true;
  }
  function moFolderTab(g,fk){
    // папку вже привʼязано, але її ще нема в памʼяті (не завантажилась / щойно створена на іншому пристрої) — не пропонуємо створювати нову
    if(!fk&&g.folderKey) return `<div class="dy-empty"><b>Папка місії ще завантажується</b><span>Якщо вона не зʼявиться, перевір звʼязок або привʼяжи іншу папку.</span></div><button class="mo-set" data-mplink>Привʼязати наявну папку</button>`;
    if(!fk) return `<div class="dy-empty"><b>Папки місії ще нема</b><span>У папці житимуть трекер, нотатки й бачення цієї місії. Вона створюється порожньою — наповнюєш сам.</span></div>
      <button class="mo-set solid" data-mpcreate>＋ Створити папку місії</button><button class="mo-set" data-mplink>Привʼязати наявну папку</button>`;
    const f=folders[fk], t=moTracker(fk), ym=ymdLocal().slice(0,7), td=ymdLocal(), notes=moNotes(fk), vis=moVision(fk);
    let tr;
    if(t){
      const first=new Date(ym+'-01T12:00:00'), lead=(first.getDay()+6)%7, dim=moDim(ym);
      let n=0; let cells=DY_DOW.map(d=>`<b>${d}</b>`).join('')+'<span class="e"></span>'.repeat(lead);
      for(let d=1;d<=dim;d++){ const ds=ym+'-'+String(d).padStart(2,'0'), on=moMarked(t,ds); if(on) n++;
        cells+=`<button class="mo-tk${on?' on':''}${ds===td?' td':''}${ds>td?' fut':''}" data-mptk="${ds}"${ds>td?' disabled':''} aria-pressed="${on}" aria-label="${d} ${JN_MON[+ym.slice(5,7)-1]}${on?', відмічено':''}">${d}</button>`; }
      tr=`<div class="mo-card"><div class="mo-h"><span>${esc(t.title||'Трекер')} · ${esc(MO_NAMES[+ym.slice(5,7)-1].toLowerCase())}</span><span class="mo-hint">${n} з ${+td.slice(8)}</span></div><div class="mo-cal">${cells}</div></div>`;
    } else tr=`<div class="mo-card"><div class="mo-h"><span>Трекер</span></div><span class="mo-note">Відмічай дні, коли рухав місію. Трекер ляже в папку.</span><button class="mo-set" data-mpaddtk>＋ Трекер</button></div>`;
    const nt=`<div class="mo-card"><div class="mo-h"><span>Нотатки</span><button data-mpnote>＋ нотатка</button></div>
      ${notes.length?notes.map(b=>`<div class="mo-nt"><small>${b.at?jnDateTxt(ymdLocal(new Date(+b.at))):''}</small>${esc(String(b.text).slice(0,280))}</div>`).join(''):'<span class="mo-note">Ще нема нотаток. Записуй сюди думки, слова, висновки.</span>'}</div>`;
    const vs=`<div class="mo-card mo-vis"><div class="mo-h"><span>Бачення</span><button data-mpvis>${vis?'змінити':'записати'}</button></div>
      ${vis?`<p>${esc(String(vis.text||'').slice(0,600))}</p>`:'<span class="mo-note">Як виглядає результат, коли місію пройдено? Одним-двома реченнями.</span>'}</div>`;
    return tr+nt+vs+moFolderCard(g,fk,{quick:false});
  }
  /* ── Картка папки цілі/місії (одна на сторінку цілі 57-my-plan.js і вкладку «Папка» місії).
     Показує папку з лічильниками, дає швидкі «＋» і меню «⋯»: змінити, перейменувати, відв’язати.
     Усі записи — лише після тапу людини; «відв’язати» чіпає тільки g.folderKey, сама папка лишається. ── */
  function moT(uk,en){ try{ return flowLang()==='en'?en:uk; }catch(_){ return uk; } }
  function moFolderCard(g,fk,o){
    o=o||{};
    if(!fk) return `<div class="gfc gfc-empty"><p class="gfc-mut">${esc(moT('Без папки. У ній житимуть нотатки, трекер і чати цієї цілі.','No folder yet. Notes, a tracker and chats for this goal will live in it.'))}</p>
      <div class="gfc-btns"><button class="pri" data-fccreate>${esc(moT('＋ Створити з назвою цілі','＋ Create from goal name'))}</button><button data-fclink>${esc(moT('Привʼязати наявну','Link existing'))}</button></div></div>`;
    const f=folders[fk], t=moTracker(fk), notes=moBoard(fk).filter(b=>b&&b.type==='note'&&!b.vision).length;
    let nch=0; try{ nch=chatsForFolder(fk).length; }catch(_){}
    let st=0; try{ if(t) st=moStreak(t); }catch(_){}
    const en=moT('',1)===1;
    const bits=[ notes+' '+(en?(notes===1?'note':'notes'):pluralUk(notes,'нотатка','нотатки','нотаток')),
      nch+' '+(en?(nch===1?'chat':'chats'):pluralUk(nch,'чат','чати','чатів')) ];
    if(t&&st>0) bits.push('🔥 '+st);
    const c=safeColor(g&&g.color,'#3ec7b4');
    return `<div class="gfc" style="--c:${c}"><button class="gfc-main" data-fcopen aria-label="${esc(moT('Відкрити папку','Open folder'))}: ${esc(f.name||'')}">
        <span class="gfc-em">${safeEmoji(f.emoji,'📁')}</span><span class="gfc-tx"><b>${esc(f.name||moT('Папка','Folder'))}</b><small>${esc(bits.join(' · '))}</small></span><i aria-hidden="true">›</i></button>
      <div class="gfc-acts">${o.quick===false?'':`<button data-fcadd="note">${esc(moT('＋ Нотатка','＋ Note'))}</button>${t?'':`<button data-fcadd="tk">${esc(moT('＋ Трекер','＋ Tracker'))}</button>`}<button data-fcadd="chat">${esc(moT('＋ Чат','＋ Chat'))}</button>`}
        <button class="gfc-more" data-fcmore aria-label="${esc(moT('Налаштування папки','Folder settings'))}">⋯</button></div></div>`;
  }
  // root — елемент сторінки; cb: {redraw(), close()} — як перемалювати й закрити сторінку-власника
  function moFolderBind(root,gid,cb){
    const goal=()=>(goalsData.goals||[]).find(x=>x&&String(x.id)===String(gid));
    const fk=()=>{ const q=goal(); return q&&moOwnFolder(q.folderKey)?q.folderKey:''; };
    const q=s=>root.querySelectorAll(s);
    q('[data-fcopen]').forEach(b=>b.onclick=()=>{ const k=fk(); if(!k) return; cb.close(); try{ goFolder(k); }catch(_){} });
    q('[data-fccreate]').forEach(b=>b.onclick=()=>{
      const g=goal(); if(!g||g.folderKey) return;
      if(foldersLoaded!==true){ try{ plToast(moT('Папки ще завантажуються — спробуй за мить','Folders are still loading — try again in a moment')); }catch(_){} return; }
      const key='f_'+Date.now()+'_'+Math.random().toString(36).slice(2,4), used=order.length, em=safeEmoji(g.emoji,'🎯');
      folders[key]={key, c:safeColor(g.color,FOLDER_COLORS[used%FOLDER_COLORS.length]), emoji:em, icon:(typeof folderIconFor==='function'?folderIconFor(em):''),
        name:String(g.name||moT('Ціль','Goal')).slice(0,40), pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[]};
      order.push(key); saveFolders(); g.folderKey=key; saveGoals();
      try{ renderDashboard(); }catch(_){}
      plToast('📁 '+moT('Папку створено','Folder created')); cb.redraw();
    });
    q('[data-fclink]').forEach(b=>b.onclick=()=>pickFolderForGoal(k=>{ const g=goal(); if(g&&moOwnFolder(k)){ g.folderKey=k; saveGoals(); } cb.redraw(); }, moT('Куди привʼязати?','Link to which folder?')));
    q('[data-fcadd]').forEach(b=>b.onclick=()=>{
      const k=fk(), g=goal(); if(!k||!g) return;
      if(b.dataset.fcadd==='tk'){ if(moAddTracker(k,g)){ plToast(moT('Трекер додано в папку','Tracker added to the folder')); cb.redraw(); } }
      else if(b.dataset.fcadd==='note') moTextSheet(moT('Нотатка','Note'),'',moT('Що хочеш запамʼятати?','What do you want to remember?'),v=>{ const k2=fk(); if(!k2||!v) return;
        if(!Array.isArray(boards[k2])) boards[k2]=[];
        boards[k2].push({id:'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), type:'note', text:v, title:'', at:Date.now(), by:'me'}); saveBoard(); cb.redraw(); });
      else { const c=chatCreate({name:String(g.name||moT('Ціль','Goal')).slice(0,30)+' · '+moT('чат','chat'), emoji:'💬', folders:[k]});
        try{ renderDashboard(); }catch(_){}
        if(c&&c.id){ cb.close(); goChat(c.id,{from:'page',key:k}); } else cb.redraw(); }
    });
    q('[data-fcmore]').forEach(b=>b.onclick=()=>{
      const k=fk(); if(!k) return; const f=folders[k];
      actionSheet({title:String(f.name||moT('Папка','Folder')), items:[
        {ic:'refresh', label:moT('Змінити папку','Change folder'), sub:moT('привʼязати іншу або створити нову','link another or create a new one'),
          onClick:()=>pickFolderForGoal(k2=>{ const g=goal(); if(g){ g.folderKey=(k2&&moOwnFolder(k2))?k2:null; saveGoals(); } cb.redraw(); }, moT('Куди привʼязати?','Link to which folder?'))},
        {ic:'edit', label:moT('Перейменувати','Rename'), sub:moT('назва й емодзі папки','folder name and emoji'),
          onClick:()=>inputModal({title:moT('Назва папки','Folder name'), value:f.name||'', emoji:true, emojiVal:f.emoji||'📁', onOk:(nm,emo)=>{
            if(foldersLoaded!==true||!moOwnFolder(k)) return;
            const n=String(nm||'').trim().slice(0,40); if(n) folders[k].name=n;
            if(emo!==undefined){ folders[k].emoji=emo||'📁'; try{ folders[k].icon=folderIconFor(folders[k].emoji); }catch(_){} }
            saveFolders(); try{ renderDashboard(); }catch(_){} cb.redraw(); }})},
        {ic:'trash', label:moT('Відвʼязати від цілі','Unlink from goal'), sub:moT('папка й усе в ній лишаються','the folder and its contents stay'), danger:true,
          onClick:()=>confirmSheet({title:moT('Відвʼязати папку?','Unlink folder?'), sub:moT('Нічого не видалиться — просто ціль більше не вказуватиме на цю папку.','Nothing is deleted — the goal just stops pointing at this folder.'),
            okLabel:moT('Відвʼязати','Unlink'), onOk:()=>{ const g=goal(); if(g){ g.folderKey=null; saveGoals(); } try{ renderDashboard(); }catch(_){} cb.redraw(); }})}
      ]});
    });
  }
  function moChatsTab(g,fk,chats){
    if(!fk&&g.folderKey) return `<div class="dy-empty"><b>Папка місії ще завантажується</b><span>Чати зʼявляться, коли папка підтягнеться.</span></div>`;
    if(!fk) return `<div class="dy-empty"><b>Чати живуть у папці місії</b><span>Створи або привʼяжи папку — тоді тут можна вести чати цієї місії.</span></div>
      <button class="mo-set solid" data-mpcreate>＋ Створити папку місії</button>`;
    return (chats.length?chats.map(ch=>`<button class="mo-fl" data-mpchat="${esc(ch.id)}"><span class="mo-fl-em">${safeEmoji(ch.emoji,'💬')}</span><span><b>${esc(ch.name||'Чат')}</b><small>чат папки місії</small></span><i>›</i></button>`).join('')
      :'<div class="dy-empty"><span>Чатів місії ще нема.</span></div>')+`<button class="mo-set" data-mpnewchat>＋ Новий чат місії</button>`;
  }
  // поле для довшого тексту (нотатка, бачення) у спільній шторці Журналу
  function moTextSheet(title,val,ph,onSave){
    jnOverlay(`<div class="jn-ed-h"><b>${esc(title)}</b><button data-jnx aria-label="Закрити">✕</button></div>
      <textarea class="mo-ta" id="moTa" maxlength="2000" placeholder="${esc(ph)}">${esc(val||'')}</textarea>
      <div class="jn-ed-foot"><button class="jn-btn" data-mosv>Зберегти</button></div>`, ov=>{
      const ta=ov.querySelector('#moTa'); setTimeout(()=>{ try{ ta.focus(); }catch(_){} },80);
      ov.querySelector('[data-mosv]').onclick=()=>{ const v=String(ta.value||'').trim().slice(0,2000); ov.remove(); onSave(v); };
    });
  }
  function moBindMission(ov,g,redraw){
    const fk=()=>{ const q=(goalsData.goals||[]).find(x=>String(x.id)===String(g.id)); return q&&moOwnFolder(q.folderKey)?q.folderKey:''; };
    const goal=()=>(goalsData.goals||[]).find(x=>String(x.id)===String(g.id));
    ov.querySelectorAll('[data-mpcreate]').forEach(b=>b.onclick=()=>{
      const q=goal(); if(!q||fk()||q.folderKey) return;   // не перезаписуємо наявну привʼязку
      const key='f_'+Date.now()+'_'+Math.random().toString(36).slice(2,4), used=order.length, em=safeEmoji(q.emoji,'🎯');
      folders[key]={key, c:safeColor(q.color,FOLDER_COLORS[used%FOLDER_COLORS.length]), emoji:em, icon:(typeof folderIconFor==='function'?folderIconFor(em):''),
        name:String(q.name||'Місія').slice(0,40), pct:0, photo:'', flayout:'a', pinned:false, custom:true, widgets:[]};
      order.push(key); saveFolders();
      q.folderKey=key; saveGoals();
      try{ renderDashboard(); }catch(_){}
      plToast('📁 Папку «'+folders[key].name+'» створено'); redraw();
    });
    // шторка вибору папки живе нижче сторінки місії (z-index) — ховаємо сторінку на час вибору й відкриваємо знову
    ov.querySelectorAll('[data-mplink]').forEach(b=>b.onclick=()=>{ ov.remove(); pickFolderForGoal(k=>{ const q=goal(); if(!q) return; if(moOwnFolder(k)){ q.folderKey=k; saveGoals(); } moMissionPage(q,'folder'); }); });
    moFolderBind(ov,g.id,{redraw,close:()=>ov.remove()});   // картка папки: відкрити / змінити / перейменувати / відвʼязати
    ov.querySelectorAll('[data-mpaddtk]').forEach(b=>b.onclick=()=>{ if(moAddTracker(fk(),goal())) redraw(); });
    ov.querySelectorAll('[data-mptk]').forEach(b=>b.onclick=()=>{ if(moToggleMark(fk(),b.dataset.mptk)!==null) redraw(); });
    ov.querySelectorAll('[data-mpnote]').forEach(b=>b.onclick=()=>moTextSheet('Нотатка місії','','Що хочеш запамʼятати?',v=>{ const k=fk(); if(!k||!v) return;
      if(!Array.isArray(boards[k])) boards[k]=[];
      boards[k].push({id:'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), type:'note', text:v, title:'', at:Date.now(), by:'me'}); saveBoard(); redraw(); }));
    ov.querySelectorAll('[data-mpvis]').forEach(b=>b.onclick=()=>{ const k=fk(); if(!k) return; const cur=moVision(k);
      moTextSheet('Бачення місії',cur?cur.text:'','Напр. Говорю з клієнтами англійською без підготовки.',v=>{
        const k2=fk(); if(!k2) return; if(!Array.isArray(boards[k2])) boards[k2]=[];
        const ex=moVision(k2);
        if(ex){ if(v) ex.text=v; else boards[k2]=boards[k2].filter(x=>x!==ex); }
        else if(v) boards[k2].push({id:'pg'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), type:'note', title:'Бачення', text:v, vision:true, at:Date.now(), by:'me'});
        saveBoard(); redraw(); }); });
    ov.querySelectorAll('[data-mpnewchat]').forEach(b=>b.onclick=()=>{ const k=fk(), q=goal(); if(!k||!q) return;
      const c=chatCreate({name:String(q.name||'Місія').slice(0,30)+' · чат', emoji:'💬', folders:[k]});
      try{ renderDashboard(); }catch(_){}
      if(c&&c.id){ ov.remove(); goChat(c.id,{from:'page',key:k}); } else redraw(); });
  }
