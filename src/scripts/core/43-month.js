  /* ════════ Журнал · Місяць (43-month.js, етап 7, 09.10.2026) ════════
     Вкладка «Місяць» у Журналі: картки місій (рік по кварталах + рівні місяця), гроші місяця
     (дві цілі людини проти факту з Гаманця), календар днів. Тап по картці — сторінка місії
     (Шлях · Папка · Чати). Цілі грошей — goalsData.hero.money['YYYY-MM']={earn,spend}, лише після «Зберегти».
     Новий ключ сховища не потрібен; рендер нічого не пише. */

  const moState={ym:''};
  const MO_NAMES=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
  const MO_SHORT=['Січ','Лют','Бер','Кві','Тра','Чер','Лип','Сер','Вер','Жов','Лис','Гру'];
  const MO_Q=['I','II','III','IV'];

  function moYm(){ if(!/^\d{4}-\d{2}$/.test(moState.ym)) moState.ym=ymdLocal().slice(0,7); return moState.ym; }
  function moShift(ym,n){ let y=+ym.slice(0,4), m=+ym.slice(5,7)+n; while(m<1){ m+=12; y--; } while(m>12){ m-=12; y++; } return y+'-'+String(m).padStart(2,'0'); }
  function moDim(ym){ return new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate(); }
  function moQ(ym){ return Math.floor((+ym.slice(5,7)-1)/3); }
  function moTitle(ym){ return MO_NAMES[+ym.slice(5,7)-1]+(ym.slice(0,4)!==ymdLocal().slice(0,4)?' '+ym.slice(0,4):''); }
  function moMoney(n){ return money(n); }
  // частка місяця, що минула: для риски на смужках грошей
  function moPassed(ym){ const td=ymdLocal(), cur=td.slice(0,7); if(ym<cur) return 1; if(ym>cur) return 0; return (+td.slice(8))/moDim(ym); }
  function moLate(m,ym){ if(m.done) return false; const td=ymdLocal(); if(m.due) return m.due<td; return ym<td.slice(0,7); }
  // віху взято ПІЗНІШЕ дати: скільки днів запізнення (0 — вчасно або дату взяття не знаємо — старі віхи без doneAt)
  function moLateDays(m){ if(!m||!m.done||!/^\d{4}-\d{2}-\d{2}$/.test(m.doneAt||'')||!/^\d{4}-\d{2}-\d{2}$/.test(m.due||'')||m.doneAt<=m.due) return 0;
    return Math.round((new Date(m.doneAt+'T12:00:00')-new Date(m.due+'T12:00:00'))/86400000); }
  function moMissions(){ return (goalsData.goals||[]).filter(g=>g&&g.id&&jnStatus(g)!=='archive'&&jnRole(g)!=='wait')
    .sort((a,b)=>(jnRole(a)==='main'?0:1)-(jnRole(b)==='main'?0:1)); }

  function moQuarters(gl,year){
    const lv=jnLevels(gl).filter(m=>m.ym.slice(0,4)===year);
    return [0,1,2,3].map(q=>{ const L=lv.filter(m=>moQ(m.ym)===q); return {n:L.length, done:L.filter(m=>m.done).length}; });
  }
  function moCard(gl,ym){
    const c=safeColor(gl.color,'#3ec7b4'), qs=moQuarters(gl,ym.slice(0,4)), cq=moQ(ym);
    const mlv=jnLevels(gl).filter(m=>m.ym===ym);
    const path=jnPathTxt(gl)?jnPathTxt(gl)+' · ':'';
    return `<button class="mo-c" data-mom="${esc(gl.id)}" style="--c:${c}">
      <span class="mo-c-t"><span class="mo-c-em">${safeEmoji(gl.emoji,'🎯')}</span>
        <span class="mo-c-n"><b>${esc(gl.name||'Місія')}</b><small>${path}${goalPct(gl)}%${jnRole(gl)==='main'?' · головна':''}</small></span><span class="mo-c-go" aria-hidden="true">›</span></span>
      <span class="mo-qs">${qs.map((q,i)=>`<span class="${i===cq?'cur':''}"><i style="width:${q.n?Math.round(q.done/q.n*100):0}%"></i></span>`).join('')}</span>
      <span class="mo-ql">${MO_Q.map((q,i)=>`<span class="${i===cq?'on':''}">${q} кв</span>`).join('')}</span>
      <span class="mo-lv">${mlv.length?mlv.map(m=>`<span class="${m.done?'ok':moLate(m,ym)?'late':''}">${m.done?'✓ ':''}${esc(m.t)}${!m.done&&m.due?' · '+jnDateTxt(m.due):''}</span>`).join('')
        :'<span class="none">рівнів на цей місяць нема</span>'}</span>
    </button>`;
  }
  function moMoneyHTML(ym){
    const h=jnHero(), g=(h.money&&typeof h.money==='object'&&h.money[ym])||null;
    // ті самі числа, що в Гаманці (46-wallet.js wlAgg): витрати з конвертів рахуються, поповнення й перекази — ні
    let inc=0, out=0, cats=[]; try{ const a=wlAgg(wlMonthOps(ym)); inc=a.inc; out=a.out; cats=wlMonthCats(ym); }catch(_){}
    const catsH=moCatsHTML(cats,out);
    const svd=Math.max(0,typeof pzMonthSaved==='function'?pzMonthSaved(ym):0);
    const mark=Math.round(moPassed(ym)*100);
    const bar=(val,goal,cls)=>`<span class="mo-bar ${cls}"><i style="width:${goal>0?Math.min(100,Math.round(val/goal*100)):0}%"></i>${goal>0&&mark>0&&mark<100?`<s style="left:${mark}%"></s>`:''}</span>`;
    if(!g||!(+g.earn>0||+g.spend>0||+g.save>0)) return `<div class="mo-card"><div class="mo-h"><span>Гроші · ${esc(MO_NAMES[+ym.slice(5,7)-1].toLowerCase())}</span></div>
      <div class="mo-fact"><span>Зароблено <b>${moMoney(inc)}</b></span><span>Витрачено <b>${moMoney(out)}</b></span></div>
      ${catsH}<button class="mo-set" data-moset>Задати цілі місяця</button></div>`;
    const earn=+g.earn||0, spend=+g.spend||0, save=+g.save||0;
    return `<div class="mo-card"><div class="mo-h"><span>Гроші · ${esc(MO_NAMES[+ym.slice(5,7)-1].toLowerCase())}</span><button data-moset>змінити</button></div>
      ${earn?`<div class="mo-m"><span class="mo-m-r"><span>Заробити</span><span>${moMoney(inc)} / ${moMoney(earn)}</span></span>${bar(inc,earn,'in')}</div>`:''}
      ${spend?`<div class="mo-m"><span class="mo-m-r"><span>Витратити не більше</span><span>${moMoney(out)} / ${moMoney(spend)}</span></span>${bar(out,spend,out>spend?'over':'out')}</div>`:''}
      ${save?`<div class="mo-m"><span class="mo-m-r"><span>🏆 Відкласти на призи</span><span>${moMoney(svd)} / ${moMoney(save)}</span></span>${bar(svd,save,'sv')}</div>`:''}
      ${mark>0&&mark<100?`<small class="mo-note">риска — скільки місяця минуло (${mark}%)</small>`:''}${catsH}</div>`;
  }
  /* куди пішли гроші: смужка з 5 найбільших категорій + «з конвертів / з вільних» (12.10.2026) */
  const MO_CAT_COLORS=['#7c93ff','#f6b04f','#5fd49c','#fb923c','#c48cff'];
  function moCatsHTML(cats,out){
    if(!(out>0)||!cats.length) return '';
    const top=cats.slice(0,4), rest=cats.slice(4).reduce((s,c)=>s+c.sum,0);
    if(rest>0) top.push({label:'Інше',sum:rest});
    const fromEnv=cats.reduce((s,c)=>s+(+c.envSum||0),0);   // лише справді з конверта (envSpend), не мітка категорії
    const pct=v=>Math.max(1,Math.round(v/out*100));
    return `<div class="mo-cats" role="img" aria-label="Витрати за категоріями: ${esc(top.map(c=>c.label+' '+money(c.sum)).join(', '))}">
        <span class="mo-seg">${top.map((c,i)=>`<i style="width:${pct(c.sum)}%;background:${MO_CAT_COLORS[i%MO_CAT_COLORS.length]}"></i>`).join('')}</span>
        <span class="mo-leg">${top.map((c,i)=>`<span><i style="background:${MO_CAT_COLORS[i%MO_CAT_COLORS.length]}"></i>${esc(c.label.length>18?c.label.slice(0,17)+'…':c.label)} <b>${moMoney(c.sum)}</b></span>`).join('')}</span>
      </div>${fromEnv>0?`<small class="mo-note">з конвертів ${moMoney(fromEnv)} · з вільних ${moMoney(out-fromEnv)}</small>`:''}`;
  }
  function moCalHTML(ym){
    const td=ymdLocal(), first=new Date(ym+'-01T12:00:00'), lead=(first.getDay()+6)%7, dim=moDim(ym);
    const days=[]; for(let d=1;d<=dim;d++) days.push(ym+'-'+String(d).padStart(2,'0'));
    const hrs=days.map(ds=>{ let bl=[]; try{ bl=plBlocksDisplay(ds); }catch(_){}
      // мітки календаря (49-calendar.js): кольори блоків з папками, ★ подія, • платіж Гаманця
      let m={cols:[],ev:false,pay:false}; try{ m=calMarks(ds,''); }catch(_){}
      return {ds, h:bl.reduce((s,b)=>s+dyHrs(b),0), cols:m.cols, ev:m.ev, pay:m.pay}; });
    const max=Math.max(1,...hrs.map(x=>x.h));
    return `<div class="mo-card"><div class="mo-h"><span>Дні</span><span class="mo-hint">тап — події, блоки, нотатка</span></div>
      <div class="mo-cal">${DY_DOW.map(d=>`<b>${d}</b>`).join('')}${'<span class="e"></span>'.repeat(lead)}
      ${hrs.map(x=>{ const lvl=x.h?Math.min(3,1+Math.floor(x.h/max*2.999)):0;
        return `<button class="mo-d${x.ds===td?' td':''}${x.ds>td?' fut':''} h${lvl}" data-moday="${x.ds}" aria-label="${+x.ds.slice(8)} ${JN_MON[+ym.slice(5,7)-1]}${x.h?', '+dyNum(x.h)+' год':''}${x.ev?', є подія':''}${x.pay?', платіж':''}">${x.ev?'<em class="mo-ev">★</em>':''}${x.pay?'<em class="mo-pay"></em>':''}${+x.ds.slice(8)}<i>${x.cols.map(c=>`<u style="background:${c}"></u>`).join('')}</i></button>`; }).join('')}</div></div>`;
  }
  function moMonthHTML(){
    const ym=moYm(), ms=moMissions(), cur=ymdLocal().slice(0,7);
    const lv=ms.reduce((a,g)=>a.concat(jnLevels(g).filter(m=>m.ym===ym)),[]);
    const dayTxt=ym===cur?'день '+(+ymdLocal().slice(8))+' з '+moDim(ym):(ym<cur?'минулий місяць':'наступний місяць');
    return `<div class="mo-nav"><button data-moshift="-1" aria-label="Попередній місяць">‹</button>
        <div><b>${esc(moTitle(ym))}</b><small>${dayTxt}${lv.length?' · '+lv.filter(m=>m.done).length+' з '+lv.length+' рівнів':''}</small>${ym!==cur?'<button class="mo-now" data-mothis>Цей місяць</button>':''}</div>
        <button data-moshift="1" aria-label="Наступний місяць">›</button></div>
      ${ms.length?ms.map(g=>moCard(g,ym)).join(''):`<div class="dy-empty"><b>Ще нема місій</b><span>Створи ціль у «Моїх цілях» — тут зʼявиться її шлях по кварталах і рівні місяця.</span></div>`}
      ${moMoneyHTML(ym)}
      ${moCalHTML(ym)}
      <div class="jn-pad"></div>`;
  }
  function moBind(c,opt){
    c.querySelectorAll('[data-moshift]').forEach(b=>b.onclick=()=>{ moState.ym=moShift(moYm(),+b.dataset.moshift); jnRender(); });
    { const t=c.querySelector('[data-mothis]'); if(t) t.onclick=()=>{ moState.ym=''; jnRender(); }; }
    c.querySelectorAll('[data-mom]').forEach(b=>b.onclick=()=>{ const g=(goalsData.goals||[]).find(x=>String(x.id)===b.dataset.mom); if(g) moMissionPage(g,'path'); });
    c.querySelectorAll('[data-moset]').forEach(b=>b.onclick=()=>moMoneySheet(moYm()));
    c.querySelectorAll('[data-moday]').forEach(b=>b.onclick=()=>{ try{ calDaySheet(b.dataset.moday,{onOpenDay:opt&&opt.onOpenDay}); }catch(_){ if(opt&&opt.onOpenDay) opt.onOpenDay(b.dataset.moday); } });   // шторка дня (49-calendar.js)
  }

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
        saveGoals(); ov.remove(); jnRender(); if(typeof after==='function') after();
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
    return tr+nt+vs+`<button class="mo-fl" data-mpfolder><span class="mo-fl-em">${safeEmoji(f.emoji,'📁')}</span><span><b>${esc(f.name||'Папка')}</b><small>відкрити всю папку</small></span><i>›</i></button>`;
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
